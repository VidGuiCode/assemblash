import { m as ym, n as jd, c as So, u as dt, a as $l, b as bm, d as nx, O as Ki, g as Sr, F as ox, e as rx, f as wm, A as xm, P as tn, i as sx, h as Dl, j as Nu, C as jm, k as Sm, l as km, R as Cm, o as Em, s as Nm, p as ax, q as ix, r as lx, t as cx, v as dx, w as ux, x as fx, y as px, z as hx, B as mx, D as fp, E as gx, G as Bc, H as vx, I as yx, J as bx, K as pp, L as hp, M as wx, N as Gi, Q as Ce, S as xx, T as Me, U as Yi, V as jx, W as pr, X as mp, Y as Sx, Z as Sd, _ as kx, $ as Xi, a0 as Ol, a1 as kd, a2 as Cx, a3 as Pm, a4 as Ex, a5 as gp, a6 as Nx, a7 as Px, a8 as Tx, a9 as vp, aa as Tm, ab as yp, ac as Rm, ad as kr, ae as Ia, af as Im, ag as zl, ah as Ma, ai as Rx, aj as Pu, ak as Tu, al as bp, am as Mm, an as Ei, ao as jn, ap as Ix, aq as Mx, ar as Am, as as Ax, at as Ru, au as Lx, av as $x, aw as Dx, ax as Ox, ay as Lm, az as na, aA as wp, aB as ze, aC as Pe, aD as la, aE as Ji, aF as zx, aG as Fx, aH as xp, aI as _x, aJ as Iu, aK as Bx, aL as $m, aM as oa, aN as Cd, aO as Fl, aP as Zi, aQ as Qn, aR as Vx, aS as Xs, aT as Rs, aU as Dm, aV as Hx, aW as qx, aX as Ed, aY as Nd, aZ as Wx, a_ as Ux, a$ as Kx, b0 as Om, b1 as hr, b2 as zm, b3 as Gx, b4 as jp, b5 as Yx, b6 as Xx, b7 as Jx, b8 as Zx, b9 as Sp, ba as Qx, bb as e0, bc as Aa, bd as t0, be as Fm, bf as ht, bg as Cr, bh as _m, bi as La, bj as Bm, bk as n0, bl as o0, bm as r0, bn as Vm, bo as s0, bp as a0, bq as Mu, br as i0, bs as Er, bt as Au, bu as l0, bv as c0, bw as Hm, bx as d0, by as qm, bz as Lu, bA as u0, bB as _l, bC as $u, bD as f0, bE as p0, bF as kp, bG as h0, bH as m0, bI as Wm, bJ as g0, bK as v0, bL as Um, bM as y0, bN as Km, bO as b0, bP as Du, bQ as Gm, bR as w0, bS as Ou, bT as x0, bU as $a, bV as j0, bW as Ym, bX as Xm, bY as S0, bZ as k0, b_ as zu, b$ as C0, c0 as Bl, c1 as E0, c2 as N0, c3 as P0, c4 as Jm, c5 as T0, c6 as R0, c7 as I0, c8 as Cp, c9 as Zm, ca as Qm, cb as M0, cc as A0, cd as L0, ce as $0, cf as D0, cg as O0, ch as z0, ci as F0, cj as _0, ck as B0, cl as V0, cm as H0, cn as q0, co as W0, cp as U0, cq as K0, cr as Pd, cs as G0, ct as Y0, cu as X0, cv as J0, cw as Z0, cx as Q0 } from "./chunk-main.js";
import { K as Qi, r as g, M as ej, z as Vl, p as is, t as _n, N as tj, O as nj, f as be, u as ie, C as eg, F as Nr, Q as Fu, j as l, B as re, a as Ve, c as Ue, x as Qe, b as hn, S as en, E as oj, i as go, V as Hl, D as el, P as Ht, v as _u, W as tg, X as rj, Y as sj, Z as aj, _ as Bu, $ as Vu, U as Vn, a0 as Xo, d as It, w as Bt, g as St, k as Ge, I as dn, a1 as tl, l as ij, H as ql, a2 as Is, h as ng, a3 as lj, e as Wl, A as En, R as Wr, a4 as Ep, a5 as Ni, L as og, m as He, n as Le, T as G, o as ee, G as we, a6 as cj, J as nl } from "./chunk-mantine-root.js";
import { u as dj, I as sn, T as Np, S as he } from "./chunk-Title.js";
import { t as f, formatCount as Be, formatNumber as le, formatTime as uj, getLocale as Wo, readNumber as rg, numberText as fj, setLocale as pj } from "./i18n.js";
function ol(e, t) {
  return (n) => {
    if (typeof n != "string" || n.trim().length === 0) throw new Error(t);
    return `${e}-${n}`;
  };
}
function hj(e, t) {
  return e in t ? Qi(t[e]) : Qi(e);
}
function mj(e, t) {
  const n = e.map((o) => ({
    value: o,
    px: hj(o, t)
  }));
  return n.sort((o, r) => o.px - r.px), n;
}
function Qr(e) {
  return typeof e == "object" && e !== null ? "base" in e ? e.base : void 0 : e;
}
function Fo(e, t, n) {
  return t === void 0 && n === void 0 ? e : t !== void 0 && n === void 0 ? Math.max(e, t) : Math.min(t === void 0 && n !== void 0 ? e : Math.max(e, t), n);
}
function gj(e, t) {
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
function Yr(e) {
  const t = g.useRef(e);
  return g.useEffect(() => {
    t.current = e;
  }), g.useMemo(() => ((...n) => t.current?.(...n)), []);
}
function Ul(e, t) {
  const { delay: n, flushOnUnmount: o, leading: r, maxWait: s } = typeof t == "number" ? {
    delay: t,
    flushOnUnmount: !1,
    leading: !1,
    maxWait: void 0
  } : t, a = Yr(e), i = g.useRef(0), c = g.useRef(0), d = g.useRef(null), u = g.useMemo(() => {
    const p = Object.assign((...h) => {
      window.clearTimeout(i.current), d.current = h;
      const m = p._isFirstCall;
      p._isFirstCall = !1;
      function v() {
        window.clearTimeout(i.current), window.clearTimeout(c.current), i.current = 0, c.current = 0, p._isFirstCall = !0, p._hasPendingCallback = !1;
      }
      function y() {
        s !== void 0 && c.current === 0 && (c.current = window.setTimeout(() => {
          if (i.current !== 0) {
            const C = d.current;
            v(), a(...C);
          }
        }, s));
      }
      if (r && m) {
        a(...h);
        const C = () => {
          v();
        }, j = () => {
          i.current !== 0 && (v(), a(...h));
        }, k = () => {
          v();
        };
        p.flush = j, p.cancel = k, i.current = window.setTimeout(C, n), y();
        return;
      }
      if (r && !m) {
        p._hasPendingCallback = !0;
        const C = () => {
          i.current !== 0 && (v(), a(...h));
        }, j = () => {
          v();
        };
        p.flush = C, p.cancel = j;
        const k = () => {
          v();
        };
        i.current = window.setTimeout(k, n), y();
        return;
      }
      p._hasPendingCallback = !0;
      const x = () => {
        i.current !== 0 && (v(), a(...h));
      }, w = () => {
        v();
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
  return g.useEffect(() => () => {
    o ? u.flush() : u.cancel();
  }, [u, o]), u;
}
function vj(e, t) {
  return ej("(prefers-color-scheme: dark)", e === "dark", t) ? "dark" : "light";
}
const yj = (e) => (e + 1) % 1e6;
function bj() {
  const [, e] = g.useReducer(yj, 0);
  return e;
}
function wj(e, t, n) {
  const o = g.useEffectEvent(t);
  g.useEffect(() => (window.addEventListener(e, o, n), () => window.removeEventListener(e, o, n)), [e]);
}
function sg(e) {
  return {
    x: Fo(e.x, 0, 1),
    y: Fo(e.y, 0, 1)
  };
}
function ag(e, t, n = "ltr") {
  const o = g.useRef(!1), r = g.useRef(!1), s = g.useRef(0), a = g.useRef(null), [i, c] = g.useState(!1);
  return g.useEffect(() => (o.current = !0, () => {
    a.current?.();
  }), []), {
    ref: g.useCallback((d) => {
      const u = ({ x: j, y: k }) => {
        cancelAnimationFrame(s.current), s.current = requestAnimationFrame(() => {
          if (o.current && d) {
            d.style.userSelect = "none";
            const E = d.getBoundingClientRect();
            if (E.width && E.height) {
              const M = Fo((j - E.left) / E.width, 0, 1);
              e({
                x: n === "ltr" ? M : 1 - M,
                y: Fo((k - E.top) / E.height, 0, 1)
              });
            }
          }
        });
      }, p = () => {
        document.addEventListener("mousemove", x), document.addEventListener("mouseup", v), document.addEventListener("touchmove", C, { passive: !1 }), document.addEventListener("touchend", v);
      }, h = () => {
        document.removeEventListener("mousemove", x), document.removeEventListener("mouseup", v), document.removeEventListener("touchmove", C), document.removeEventListener("touchend", v);
      }, m = () => {
        !r.current && o.current && (r.current = !0, typeof t?.onScrubStart == "function" && t.onScrubStart(), c(!0), p());
      }, v = () => {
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
function xj(e, t) {
  if (!e || !t) return !1;
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n += 1) if (!gj(e[n], t[n])) return !1;
  return !0;
}
function jj(e) {
  const t = g.useRef([]), n = g.useRef(0);
  return xj(t.current, e) || (t.current = e, n.current += 1), [n.current];
}
function Pp(e, t) {
  g.useEffect(e, jj(t));
}
function Sj(e, t, n = { autoInvoke: !1 }) {
  const o = g.useRef(null), r = Yr(e), s = g.useCallback((...i) => {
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
function kj(e) {
  const t = g.useRef(void 0);
  return g.useEffect(() => {
    t.current = e;
  }, [e]), t.current;
}
function Cj() {
  const [e, t] = g.useState(!1);
  return Vl(() => {
    t(typeof window < "u" && !Ej() && "EyeDropper" in window);
  }, []), {
    supported: e,
    open: g.useCallback((n = {}) => e ? new window.EyeDropper().open(n) : Promise.resolve(void 0), [e])
  };
}
function Ej() {
  return navigator.userAgent.includes("OPR");
}
function Nj(e, t, n) {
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
function Pj() {
  const [e, t] = g.useState(!1);
  return g.useEffect(() => t(!0), []), e;
}
function Tj(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function Vc(e) {
  return e.current ? e.current.scrollHeight : "auto";
}
function rl(e) {
  return typeof e == "number" && e > 0;
}
function Rj({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    height: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = g.useEffectEvent(() => o?.()), c = g.useEffectEvent(() => n?.()), d = g.useRef(null), [u, p] = g.useState(r ? {} : a), [h, m] = g.useState(r ? "entered" : "exited"), v = (j) => {
    _n.flushSync(() => p(j));
  }, y = (j) => {
    v((k) => ({
      ...k,
      ...j
    }));
  }, x = (j) => {
    const k = e ?? Tj(j);
    return { transition: `height ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, w = g.useRef(0);
  is(() => {
    w.current += 1;
    const j = w.current, k = () => w.current === j;
    e !== 0 && i(), r ? window.requestAnimationFrame(() => {
      !k() || !d.current || (_n.flushSync(() => m("entering")), y({
        willChange: "height",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !d.current) return;
        const E = Vc(d);
        if (!rl(E)) {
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
      _n.flushSync(() => m("exiting"));
      const E = Vc(d);
      if (!rl(E)) {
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
  }, [r]);
  const C = (j) => {
    if (!(j.target !== d.current || j.propertyName !== "height"))
      if (r) {
        const k = Vc(d);
        k === u.height ? v({}) : y({ height: k }), m("entered"), c();
      } else u.height === 0 && (v(a), m("exited"), c());
  };
  return {
    state: h,
    getCollapseProps: (j) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: ym(d, j?.ref),
      onTransitionEnd: C,
      style: {
        boxSizing: "border-box",
        ...j?.style,
        ...u
      }
    })
  };
}
function Ij(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function Hc(e) {
  return e.current ? e.current.scrollWidth : "auto";
}
function Mj({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    width: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = g.useEffectEvent(() => o?.()), c = g.useEffectEvent(() => n?.()), d = g.useRef(null), [u, p] = g.useState(r ? {} : a), [h, m] = g.useState(r ? "entered" : "exited"), v = (j) => {
    _n.flushSync(() => p(j));
  }, y = (j) => {
    v((k) => ({
      ...k,
      ...j
    }));
  }, x = (j) => {
    const k = e ?? Ij(j);
    return { transition: `width ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, w = g.useRef(0);
  is(() => {
    w.current += 1;
    const j = w.current, k = () => w.current === j;
    e !== 0 && i(), r ? window.requestAnimationFrame(() => {
      !k() || !d.current || (_n.flushSync(() => m("entering")), y({
        willChange: "width",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !d.current) return;
        const E = Hc(d);
        if (!rl(E)) {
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
      _n.flushSync(() => m("exiting"));
      const E = Hc(d);
      if (!rl(E)) {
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
  }, [r]);
  const C = (j) => {
    if (!(j.target !== d.current || j.propertyName !== "width"))
      if (r) {
        const k = Hc(d);
        k === u.width ? v({}) : y({ width: k }), m("entered"), c();
      } else u.width === 0 && (v(a), m("exited"), c());
  };
  return {
    state: h,
    getCollapseProps: (j) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: ym(d, j?.ref),
      onTransitionEnd: C,
      style: {
        boxSizing: "border-box",
        ...j?.style,
        ...u
      }
    })
  };
}
function ig() {
  return typeof process < "u" && process.env, "development";
}
function lg(e) {
  const t = /* @__PURE__ */ new Map();
  return (...n) => {
    const o = JSON.stringify(n);
    if (t.has(o)) return t.get(o);
    const r = e(...n);
    return t.set(o, r), r;
  };
}
function Aj(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
function Pi(e, t = document) {
  const n = t.querySelector(e);
  if (n) return n;
  const o = t.querySelectorAll("*");
  for (let r = 0; r < o.length; r += 1) {
    const s = o[r];
    if (s.shadowRoot) {
      const a = Pi(e, s.shadowRoot);
      if (a) return a;
    }
  }
  return null;
}
function eo(e, t = document) {
  const n = [], o = t.querySelectorAll(e);
  n.push(...Array.from(o));
  const r = t.querySelectorAll("*");
  for (let s = 0; s < r.length; s += 1) {
    const a = r[s];
    if (a.shadowRoot) {
      const i = eo(e, a.shadowRoot);
      n.push(...i);
    }
  }
  return n;
}
function On(e) {
  if (!e) return document;
  const t = e.getRootNode();
  return t instanceof ShadowRoot || t instanceof Document ? t : document;
}
function Da(e, t) {
  return typeof e == "boolean" ? e : t.autoContrast;
}
function Tp(e) {
  const t = document.createElement("style");
  return t.setAttribute("data-mantine-styles", "inline"), t.innerHTML = "*, *::before, *::after {transition: none !important;}", t.setAttribute("data-mantine-disable-transition", "true"), e && t.setAttribute("nonce", e), document.head.appendChild(t), () => document.querySelectorAll("[data-mantine-disable-transition]").forEach((o) => o.remove());
}
function Lj({ keepTransitions: e } = {}) {
  const t = g.useRef(jd), n = g.useRef(-1), o = g.use(tj), r = nj(), s = g.useRef(r?.());
  if (!o) throw new Error("[@mantine/core] MantineProvider was not found in tree");
  const a = (p) => {
    o.setColorScheme(p), t.current = e ? () => {
    } : Tp(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, i = () => {
    o.clearColorScheme(), t.current = e ? () => {
    } : Tp(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, c = vj("light", { getInitialValueInEffect: !1 }), d = o.colorScheme === "auto" ? c : o.colorScheme, u = g.useCallback(() => a(d === "light" ? "dark" : "light"), [a, d]);
  return g.useEffect(() => () => {
    t.current?.(), window.clearTimeout(n.current);
  }, []), {
    colorScheme: o.colorScheme,
    setColorScheme: a,
    clearColorScheme: i,
    toggleColorScheme: u
  };
}
function sl(e, t) {
  return Array.isArray(e) ? [...e].reduce((n, o) => ({
    ...n,
    ...sl(o, t)
  }), {}) : typeof e == "function" ? e(t) : e ?? {};
}
const $j = {
  transitionDuration: 200,
  transitionTimingFunction: "ease",
  animateOpacity: !0,
  orientation: "vertical",
  keepMounted: !0,
  keepMountedMode: "activity"
}, cg = be((e) => {
  const { children: t, expanded: n, transitionDuration: o, transitionTimingFunction: r, style: s, onTransitionEnd: a, onTransitionStart: i, animateOpacity: c, keepMounted: d, keepMountedMode: u, ref: p, orientation: h, ...m } = ie("Collapse", $j, e), v = eg(), y = Nr(), x = Fu(), w = y.respectReducedMotion && x ? 0 : o, C = (h === "horizontal" ? Mj : Rj)({
    expanded: n,
    transitionDuration: w,
    transitionTimingFunction: r,
    onTransitionEnd: a,
    onTransitionStart: i,
    keepMounted: !1
  });
  if (w === 0)
    return d === !0 && (u === "display-none" || v !== "test") ? u === "display-none" ? /* @__PURE__ */ l.jsx(re, {
      ...m,
      style: {
        ...sl(s, y),
        ...n ? {} : { display: "none" }
      },
      ref: p,
      children: t
    }) : /* @__PURE__ */ l.jsx(g.Activity, {
      mode: n ? "visible" : "hidden",
      children: /* @__PURE__ */ l.jsx(re, {
        ...m,
        style: s,
        ref: p,
        children: t
      })
    }) : n ? /* @__PURE__ */ l.jsx(re, {
      ...m,
      style: s,
      ref: p,
      children: t
    }) : null;
  const j = C.state === "exited";
  let k;
  return d === !1 ? k = j ? null : t : d === !0 ? k = u === "display-none" ? t : /* @__PURE__ */ l.jsx(g.Activity, {
    mode: j ? "hidden" : "visible",
    children: t
  }) : k = t, /* @__PURE__ */ l.jsx(re, {
    ...m,
    ...C.getCollapseProps({
      style: {
        opacity: n || !c ? 1 : 0,
        transition: c ? `opacity ${w}ms ${r}` : "none",
        ...sl(s, y),
        ...d && u === "display-none" && j ? { display: "none" } : {}
      },
      ref: p
    }),
    children: k
  });
});
cg.displayName = "@mantine/core/Collapse";
const [Dj, mn] = So("ScrollArea.Root component was not found in tree");
function Uo(e, t) {
  const n = g.useEffectEvent(t);
  Vl(() => {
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
function Oj(e) {
  const { style: t, ...n } = e, o = mn(), [r, s] = g.useState(0), [a, i] = g.useState(0), c = !!(r && a);
  return Uo(o.scrollbarX, () => {
    const d = o.scrollbarX?.offsetHeight || 0;
    o.onCornerHeightChange(d), i(d);
  }), Uo(o.scrollbarY, () => {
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
function zj(e) {
  const t = mn(), n = !!(t.scrollbarX && t.scrollbarY);
  return t.type !== "scroll" && n ? /* @__PURE__ */ l.jsx(Oj, { ...e }) : null;
}
const Fj = {
  scrollHideDelay: 1e3,
  type: "hover"
};
function dg(e) {
  const { type: t, scrollHideDelay: n, scrollbars: o, getStyles: r, ref: s, ...a } = ie("ScrollAreaRoot", Fj, e), [i, c] = g.useState(null), [d, u] = g.useState(null), [p, h] = g.useState(null), [m, v] = g.useState(null), [y, x] = g.useState(null), [w, C] = g.useState(0), [j, k] = g.useState(0), [E, M] = g.useState(!1), [L, R] = g.useState(!1), $ = dt(s, c);
  return /* @__PURE__ */ l.jsx(Dj, {
    value: {
      type: t,
      scrollHideDelay: n,
      scrollArea: i,
      viewport: d,
      onViewportChange: u,
      content: p,
      onContentChange: h,
      scrollbarX: m,
      onScrollbarXChange: v,
      scrollbarXEnabled: E,
      onScrollbarXEnabledChange: M,
      scrollbarY: y,
      onScrollbarYChange: x,
      scrollbarYEnabled: L,
      onScrollbarYEnabledChange: R,
      onCornerWidthChange: C,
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
dg.displayName = "@mantine/core/ScrollAreaRoot";
function ug(e, t) {
  const n = e / t;
  return Number.isNaN(n) ? 0 : n;
}
function Kl(e) {
  const t = ug(e.viewport, e.content), n = e.scrollbar.paddingStart + e.scrollbar.paddingEnd, o = (e.scrollbar.size - n) * t;
  return Math.max(o, 18);
}
function fg(e, t) {
  return (n) => {
    if (e[0] === e[1] || t[0] === t[1]) return t[0];
    const o = (t[1] - t[0]) / (e[1] - e[0]);
    return t[0] + o * (n - e[0]);
  };
}
function _j(e, [t, n]) {
  return Math.min(n, Math.max(t, e));
}
function Rp(e, t, n = "ltr") {
  const o = Kl(t), r = t.scrollbar.paddingStart + t.scrollbar.paddingEnd, s = t.scrollbar.size - r, a = t.content - t.viewport, i = s - o, c = _j(e, n === "ltr" ? [0, a] : [a * -1, 0]);
  return fg([0, a], [0, i])(c);
}
function Bj(e, t, n, o = "ltr") {
  const r = Kl(n), s = r / 2, a = t || s, i = r - a, c = n.scrollbar.paddingStart + a, d = n.scrollbar.size - n.scrollbar.paddingEnd - i, u = n.content - n.viewport, p = o === "ltr" ? [0, u] : [u * -1, 0];
  return fg([c, d], p)(e);
}
function pg(e, t) {
  return e > 0 && e < t;
}
function Lo(e) {
  return e ? parseInt(e, 10) : 0;
}
function ar(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return (o) => {
    e?.(o), (n === !1 || !o.defaultPrevented) && t?.(o);
  };
}
const [Vj, hg] = So("ScrollAreaScrollbar was not found in tree");
function mg(e) {
  const { sizes: t, hasThumb: n, onThumbChange: o, onThumbPointerUp: r, onThumbPointerDown: s, onThumbPositionChange: a, onDragScroll: i, onWheelScroll: c, onResize: d, ref: u, ...p } = e, h = mn(), [m, v] = g.useState(null), y = dt(u, v), x = g.useRef(null), w = g.useRef(""), { viewport: C } = h, j = t.content - t.viewport, k = g.useEffectEvent(c), E = Yr(a), M = Ul(d, 10), L = (R) => {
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
      m?.contains(T) && k($, j);
    };
    return document.addEventListener("wheel", R, { passive: !1 }), () => document.removeEventListener("wheel", R, { passive: !1 });
  }, [
    C,
    m,
    j
  ]), g.useEffect(E, [t, E]), Uo(m, M), Uo(h.content, M), /* @__PURE__ */ l.jsx(Vj, {
    value: {
      scrollbar: m,
      hasThumb: n,
      onThumbChange: Yr(o),
      onThumbPointerUp: Yr(r),
      onThumbPositionChange: E,
      onThumbPointerDown: Yr(s)
    },
    children: /* @__PURE__ */ l.jsx("div", {
      ...p,
      ref: y,
      "data-mantine-scrollbar": !0,
      style: {
        position: "absolute",
        ...p.style
      },
      onPointerDown: ar(e.onPointerDown, (R) => {
        R.preventDefault(), R.button === 0 && (R.target.setPointerCapture(R.pointerId), x.current = m.getBoundingClientRect(), w.current = document.body.style.webkitUserSelect, document.body.style.webkitUserSelect = "none", L(R));
      }),
      onPointerMove: ar(e.onPointerMove, L),
      onPointerUp: ar(e.onPointerUp, (R) => {
        const $ = R.target;
        $.hasPointerCapture(R.pointerId) && (R.preventDefault(), $.releasePointerCapture(R.pointerId));
      }),
      onLostPointerCapture: () => {
        document.body.style.webkitUserSelect = w.current, x.current = null;
      }
    })
  });
}
const gg = (e) => {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = mn(), [i, c] = g.useState(), d = g.useRef(null), u = dt(r, d, a.onScrollbarXChange);
  return g.useEffect(() => {
    d.current && c(getComputedStyle(d.current));
  }, [d]), /* @__PURE__ */ l.jsx(mg, {
    "data-orientation": "horizontal",
    ...s,
    ref: u,
    sizes: t,
    style: {
      ...o,
      "--sa-thumb-width": `${Kl(t)}px`
    },
    onThumbPointerDown: (p) => e.onThumbPointerDown(p.x),
    onDragScroll: (p) => e.onDragScroll(p.x),
    onWheelScroll: (p, h) => {
      if (a.viewport) {
        const m = a.viewport.scrollLeft + p.deltaX;
        e.onWheelScroll(m), pg(m, h) && p.preventDefault();
      }
    },
    onResize: () => {
      d.current && a.viewport && i && n({
        content: a.viewport.scrollWidth,
        viewport: a.viewport.offsetWidth,
        scrollbar: {
          size: d.current.clientWidth,
          paddingStart: Lo(i.paddingLeft),
          paddingEnd: Lo(i.paddingRight)
        }
      });
    }
  });
};
gg.displayName = "@mantine/core/ScrollAreaScrollbarX";
function vg(e) {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = mn(), [i, c] = g.useState(), d = g.useRef(null), u = dt(r, d, a.onScrollbarYChange);
  return g.useEffect(() => {
    d.current && c(window.getComputedStyle(d.current));
  }, []), /* @__PURE__ */ l.jsx(mg, {
    ...s,
    "data-orientation": "vertical",
    ref: u,
    sizes: t,
    style: {
      "--sa-thumb-height": `${Kl(t)}px`,
      ...o
    },
    onThumbPointerDown: (p) => e.onThumbPointerDown(p.y),
    onDragScroll: (p) => e.onDragScroll(p.y),
    onWheelScroll: (p, h) => {
      if (a.viewport) {
        const m = a.viewport.scrollTop + p.deltaY;
        e.onWheelScroll(m), pg(m, h) && p.preventDefault();
      }
    },
    onResize: () => {
      d.current && a.viewport && i && n({
        content: a.viewport.scrollHeight,
        viewport: a.viewport.offsetHeight,
        scrollbar: {
          size: d.current.clientHeight,
          paddingStart: Lo(i.paddingTop),
          paddingEnd: Lo(i.paddingBottom)
        }
      });
    }
  });
}
vg.displayName = "@mantine/core/ScrollAreaScrollbarY";
function Gl(e) {
  const { orientation: t = "vertical", ...n } = e, { dir: o } = $l(), r = mn(), s = g.useRef(null), a = g.useRef(0), [i, c] = g.useState({
    content: 0,
    viewport: 0,
    scrollbar: {
      size: 0,
      paddingStart: 0,
      paddingEnd: 0
    }
  }), d = ug(i.viewport, i.content), u = {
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
  }, p = (h, m) => Bj(h, a.current, i, m);
  return t === "horizontal" ? /* @__PURE__ */ l.jsx(gg, {
    ...u,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const h = r.viewport.scrollLeft, m = Rp(h, i, o);
        s.current.style.transform = `translate3d(${m}px, 0, 0)`;
      }
    },
    onWheelScroll: (h) => {
      r.viewport && (r.viewport.scrollLeft = h);
    },
    onDragScroll: (h) => {
      r.viewport && (r.viewport.scrollLeft = p(h, o));
    }
  }) : t === "vertical" ? /* @__PURE__ */ l.jsx(vg, {
    ...u,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const h = r.viewport.scrollTop, m = Rp(h, i);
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
Gl.displayName = "@mantine/core/ScrollAreaScrollbarVisible";
function Hu(e) {
  const t = mn(), { forceMount: n, ...o } = e, [r, s] = g.useState(!1), a = e.orientation === "horizontal", i = Ul(() => {
    if (t.viewport) {
      const c = t.viewport.offsetWidth < t.viewport.scrollWidth, d = t.viewport.offsetHeight < t.viewport.scrollHeight;
      s(a ? c : d);
    }
  }, 10);
  return Uo(t.viewport, i), Uo(t.content, i), n || r ? /* @__PURE__ */ l.jsx(Gl, {
    "data-state": r ? "visible" : "hidden",
    ...o
  }) : null;
}
Hu.displayName = "@mantine/core/ScrollAreaScrollbarAuto";
function yg(e) {
  const { forceMount: t, ...n } = e, o = mn(), [r, s] = g.useState(!1);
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
  }, [o.scrollArea, o.scrollHideDelay]), t || r ? /* @__PURE__ */ l.jsx(Hu, {
    "data-state": r ? "visible" : "hidden",
    ...n
  }) : null;
}
yg.displayName = "@mantine/core/ScrollAreaScrollbarHover";
function Hj(e) {
  const { forceMount: t, ...n } = e, o = mn(), r = e.orientation === "horizontal", [s, a] = g.useState("hidden"), i = Ul(() => a("idle"), 100);
  return g.useEffect(() => {
    if (s === "idle") {
      const c = window.setTimeout(() => a("hidden"), o.scrollHideDelay);
      return () => window.clearTimeout(c);
    }
  }, [s, o.scrollHideDelay]), g.useEffect(() => {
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
  ]), t || s !== "hidden" ? /* @__PURE__ */ l.jsx(Gl, {
    "data-state": s === "hidden" ? "hidden" : "visible",
    ...n,
    onPointerEnter: ar(e.onPointerEnter, () => a("interacting")),
    onPointerLeave: ar(e.onPointerLeave, () => a("idle"))
  }) : null;
}
function Td(e) {
  const { forceMount: t, ...n } = e, o = mn(), { onScrollbarXEnabledChange: r, onScrollbarYEnabledChange: s } = o, a = e.orientation === "horizontal";
  return g.useEffect(() => (a ? r(!0) : s(!0), () => {
    a ? r(!1) : s(!1);
  }), [
    a,
    r,
    s
  ]), o.type === "hover" ? /* @__PURE__ */ l.jsx(yg, {
    ...n,
    forceMount: t
  }) : o.type === "scroll" ? /* @__PURE__ */ l.jsx(Hj, {
    ...n,
    forceMount: t
  }) : o.type === "auto" ? /* @__PURE__ */ l.jsx(Hu, {
    ...n,
    forceMount: t
  }) : o.type === "always" ? /* @__PURE__ */ l.jsx(Gl, { ...n }) : null;
}
Td.displayName = "@mantine/core/ScrollAreaScrollbar";
function qj(e, t = () => {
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
function bg(e) {
  const { style: t, ref: n, ...o } = e, r = mn(), s = hg(), { onThumbPositionChange: a } = s, i = dt(n, s.onThumbChange), c = g.useRef(void 0), d = Ul(() => {
    c.current && (c.current(), c.current = void 0);
  }, 100);
  return g.useEffect(() => {
    const { viewport: u } = r;
    if (u) {
      const p = () => {
        if (d(), !c.current) {
          const h = qj(u, a);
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
    onPointerDownCapture: ar(e.onPointerDownCapture, (u) => {
      const p = u.target.getBoundingClientRect(), h = u.clientX - p.left, m = u.clientY - p.top;
      s.onThumbPointerDown({
        x: h,
        y: m
      });
    }),
    onPointerUp: ar(e.onPointerUp, s.onThumbPointerUp)
  });
}
bg.displayName = "@mantine/core/ScrollAreaThumb";
function Rd(e) {
  const { forceMount: t, ...n } = e, o = hg();
  return t || o.hasThumb ? /* @__PURE__ */ l.jsx(bg, { ...n }) : null;
}
Rd.displayName = "@mantine/core/ScrollAreaThumb";
function wg({ children: e, style: t, ref: n, onWheel: o, ...r }) {
  const s = mn(), a = dt(n, s.onViewportChange), i = (c) => {
    if (o?.(c), s.scrollbarXEnabled && s.viewport && c.shiftKey) {
      const { scrollTop: d, scrollHeight: u, clientHeight: p, scrollWidth: h, clientWidth: m } = s.viewport, v = d < 1, y = d >= u - p - 1;
      h > m && (v || y) && c.stopPropagation();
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
wg.displayName = "@mantine/core/ScrollAreaViewport";
var qu = {
  root: "m_d57069b5",
  content: "m_b1336c6",
  viewport: "m_c0783ff9",
  viewportInner: "m_f8f631dd",
  scrollbar: "m_c44ba933",
  thumb: "m_d8b5e363",
  corner: "m_21657268"
};
const xg = {
  scrollHideDelay: 1e3,
  type: "hover",
  scrollbars: "xy"
}, jg = Ue((e, { scrollbarSize: t, overscrollBehavior: n, scrollbars: o }) => {
  let r = n;
  return n && o && (o === "x" ? r = `${n} auto` : o === "y" && (r = `auto ${n}`)), { root: {
    "--scrollarea-scrollbar-size": Qe(t),
    "--scrollarea-over-scroll-behavior": r
  } };
}), Un = be((e) => {
  const t = ie("ScrollArea", xg, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, scrollbarSize: i, vars: c, type: d, scrollHideDelay: u, viewportProps: p, viewportRef: h, onScrollPositionChange: m, children: v, offsetScrollbars: y, scrollbars: x, onBottomReached: w, onTopReached: C, onLeftReached: j, onRightReached: k, overscrollBehavior: E, startScrollPosition: M, verticalScrollbarPosition: L, attributes: R, ...$ } = t, [T, B] = g.useState(!1), [z, _] = g.useState(!1), [D, q] = g.useState(!1), F = g.useRef(!0), I = g.useRef(!1), N = g.useRef(!0), P = g.useRef(!1), O = Ve({
    name: "ScrollArea",
    props: t,
    classes: qu,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: R,
    vars: c,
    varsResolver: jg
  }), H = g.useRef(null), [A, V] = g.useState(null), W = g.useCallback((te) => {
    V((de) => de === te ? de : te);
  }, []), Q = bm([
    h,
    H,
    W
  ]);
  return Uo(y === "present" ? A : null, () => {
    const te = H.current;
    te && (_(te.scrollHeight > te.clientHeight), q(te.scrollWidth > te.clientWidth));
  }), Vl(() => {
    M && H.current && H.current.scrollTo({
      left: M.x ?? 0,
      top: M.y ?? 0
    });
  }, []), /* @__PURE__ */ l.jsxs(dg, {
    getStyles: O,
    type: d === "never" ? "always" : d,
    scrollHideDelay: u,
    scrollbars: x,
    ...O("root"),
    ...$,
    children: [
      /* @__PURE__ */ l.jsx(wg, {
        ...p,
        ...O("viewport", { style: p?.style }),
        ref: Q,
        "data-offset-scrollbars": y === !0 ? "xy" : y || void 0,
        "data-scrollbars": x || void 0,
        "data-vertical-scrollbar-position": L || void 0,
        "data-horizontal-hidden": y === "present" && !D ? "true" : void 0,
        "data-vertical-hidden": y === "present" && !z ? "true" : void 0,
        onScroll: (te) => {
          p?.onScroll?.(te), m?.({
            x: te.currentTarget.scrollLeft,
            y: te.currentTarget.scrollTop
          });
          const { scrollTop: de, scrollHeight: ue, clientHeight: $e, scrollLeft: se, scrollWidth: X, clientWidth: ae } = te.currentTarget, pe = de - (ue - $e) >= -0.8, Ne = de === 0;
          pe && !I.current && w?.(), Ne && !F.current && C?.(), I.current = pe, F.current = Ne;
          const ne = se - (X - ae) >= -0.8, Y = se === 0;
          ne && !P.current && k?.(), Y && !N.current && j?.(), P.current = ne, N.current = Y;
        },
        children: v
      }),
      (x === "xy" || x === "x") && /* @__PURE__ */ l.jsx(Td, {
        ...O("scrollbar"),
        orientation: "horizontal",
        "data-vertical-scrollbar-position": L || void 0,
        "data-hidden": d === "never" || y === "present" && !D ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => B(!0),
        onMouseLeave: () => B(!1),
        children: /* @__PURE__ */ l.jsx(Rd, { ...O("thumb") })
      }),
      (x === "xy" || x === "y") && /* @__PURE__ */ l.jsx(Td, {
        ...O("scrollbar"),
        orientation: "vertical",
        "data-vertical-scrollbar-position": L || void 0,
        "data-hidden": d === "never" || y === "present" && !z ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => B(!0),
        onMouseLeave: () => B(!1),
        children: /* @__PURE__ */ l.jsx(Rd, { ...O("thumb") })
      }),
      /* @__PURE__ */ l.jsx(zj, {
        ...O("corner"),
        "data-vertical-scrollbar-position": L || void 0,
        "data-hovered": T || void 0,
        "data-hidden": d === "never" || void 0
      })
    ]
  });
});
Un.displayName = "@mantine/core/ScrollArea";
const Wu = be((e) => {
  const { children: t, classNames: n, styles: o, scrollbarSize: r, scrollHideDelay: s, type: a, dir: i, offsetScrollbars: c, overscrollBehavior: d, viewportRef: u, onScrollPositionChange: p, unstyled: h, variant: m, viewportProps: v, scrollbars: y, style: x, vars: w, onBottomReached: C, onTopReached: j, startScrollPosition: k, verticalScrollbarPosition: E, onOverflowChange: M, ...L } = ie("ScrollAreaAutosize", xg, e), R = g.useRef(null), [$, T] = g.useState(null), B = g.useCallback((F) => {
    T((I) => I === F ? I : F);
  }, []), z = bm([
    u,
    R,
    B
  ]), _ = g.useRef(!1), D = g.useRef(!1), q = g.useEffectEvent(() => {
    const F = R.current;
    if (!F || !M) return;
    const I = F.scrollHeight > F.clientHeight;
    I !== _.current && (D.current ? M(I) : (D.current = !0, I && M(!0)), _.current = I);
  });
  return Uo(M ? $ : null, q), /* @__PURE__ */ l.jsx(re, {
    ...L,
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
      children: /* @__PURE__ */ l.jsx(Un, {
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
Un.classes = qu;
Un.varsResolver = jg;
Wu.displayName = "@mantine/core/ScrollAreaAutosize";
Wu.classes = qu;
Un.Autosize = Wu;
const Wj = {
  duration: 100,
  transition: "fade"
};
function Ip(e, t) {
  return {
    ...Wj,
    ...t,
    ...e
  };
}
const [Uj, ko] = So("ModalBase component was not found in tree");
function Kj({ opened: e, transitionDuration: t }) {
  const [n, o] = g.useState(e), r = g.useRef(-1), s = Fu() ? 0 : t;
  return g.useEffect(() => (e ? (o(!0), window.clearTimeout(r.current)) : s === 0 ? o(!1) : r.current = window.setTimeout(() => o(!1), s), () => window.clearTimeout(r.current)), [e, s]), n;
}
function Gj({ id: e, transitionProps: t, opened: n, trapFocus: o, closeOnEscape: r, onClose: s, returnFocus: a, handledEscapeEvents: i }) {
  const c = hn(e), [d, u] = g.useState(!1), [p, h] = g.useState(!1), m = typeof t?.duration == "number" ? t?.duration : 200, v = Kj({
    opened: n,
    transitionDuration: m
  });
  return wj("keydown", (y) => {
    y.key === "Escape" && r && !y.isComposing && n && !i?.has(y) && y.target?.getAttribute("data-mantine-stop-propagation") !== "true" && (i?.add(y), s());
  }, { capture: !0 }), nx({
    opened: n,
    shouldReturnFocus: o && a
  }), {
    _id: c,
    titleMounted: d,
    bodyMounted: p,
    shouldLockScroll: v,
    setTitleMounted: u,
    setBodyMounted: h
  };
}
var zn = function() {
  return zn = Object.assign || function(t) {
    for (var n, o = 1, r = arguments.length; o < r; o++) {
      n = arguments[o];
      for (var s in n) Object.prototype.hasOwnProperty.call(n, s) && (t[s] = n[s]);
    }
    return t;
  }, zn.apply(this, arguments);
};
function Sg(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
function Yj(e, t, n) {
  if (n || arguments.length === 2) for (var o = 0, r = t.length, s; o < r; o++)
    (s || !(o in t)) && (s || (s = Array.prototype.slice.call(t, 0, o)), s[o] = t[o]);
  return e.concat(s || Array.prototype.slice.call(t));
}
var Ti = "right-scroll-bar-position", Ri = "width-before-scroll-bar", Xj = "with-scroll-bars-hidden", Jj = "--removed-body-scroll-bar-size";
function qc(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function Zj(e, t) {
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
var Qj = typeof window < "u" ? g.useLayoutEffect : g.useEffect, Mp = /* @__PURE__ */ new WeakMap();
function eS(e, t) {
  var n = Zj(null, function(o) {
    return e.forEach(function(r) {
      return qc(r, o);
    });
  });
  return Qj(function() {
    var o = Mp.get(n);
    if (o) {
      var r = new Set(o), s = new Set(e), a = n.current;
      r.forEach(function(i) {
        s.has(i) || qc(i, null);
      }), s.forEach(function(i) {
        r.has(i) || qc(i, a);
      });
    }
    Mp.set(n, e);
  }, [e]), n;
}
function tS(e) {
  return e;
}
function nS(e, t) {
  t === void 0 && (t = tS);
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
function oS(e) {
  e === void 0 && (e = {});
  var t = nS(null);
  return t.options = zn({ async: !0, ssr: !1 }, e), t;
}
var kg = function(e) {
  var t = e.sideCar, n = Sg(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var o = t.read();
  if (!o)
    throw new Error("Sidecar medium not found");
  return g.createElement(o, zn({}, n));
};
kg.isSideCarExport = !0;
function rS(e, t) {
  return e.useMedium(t), kg;
}
var Cg = oS(), Wc = function() {
}, Yl = g.forwardRef(function(e, t) {
  var n = g.useRef(null), o = g.useState({
    onScrollCapture: Wc,
    onWheelCapture: Wc,
    onTouchMoveCapture: Wc
  }), r = o[0], s = o[1], a = e.forwardProps, i = e.children, c = e.className, d = e.removeScrollBar, u = e.enabled, p = e.shards, h = e.sideCar, m = e.noRelative, v = e.noIsolation, y = e.inert, x = e.allowPinchZoom, w = e.as, C = w === void 0 ? "div" : w, j = e.gapMode, k = Sg(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), E = h, M = eS([n, t]), L = zn(zn({}, k), r);
  return g.createElement(
    g.Fragment,
    null,
    u && g.createElement(E, { sideCar: Cg, removeScrollBar: d, shards: p, noRelative: m, noIsolation: v, inert: y, setCallbacks: s, allowPinchZoom: !!x, lockRef: n, gapMode: j }),
    a ? g.cloneElement(g.Children.only(i), zn(zn({}, L), { ref: M })) : g.createElement(C, zn({}, L, { className: c, ref: M }), i)
  );
});
Yl.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
Yl.classNames = {
  fullWidth: Ri,
  zeroRight: Ti
};
var sS = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function aS() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = sS();
  return t && e.setAttribute("nonce", t), e;
}
function iS(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function lS(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var cS = function() {
  var e = 0, t = null;
  return {
    add: function(n) {
      e == 0 && (t = aS()) && (iS(t, n), lS(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, dS = function() {
  var e = cS();
  return function(t, n) {
    g.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && n]);
  };
}, Eg = function() {
  var e = dS(), t = function(n) {
    var o = n.styles, r = n.dynamic;
    return e(o, r), null;
  };
  return t;
}, uS = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, Uc = function(e) {
  return parseInt(e || "", 10) || 0;
}, fS = function(e) {
  var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], o = t[e === "padding" ? "paddingTop" : "marginTop"], r = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [Uc(n), Uc(o), Uc(r)];
}, pS = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return uS;
  var t = fS(e), n = document.documentElement.clientWidth, o = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, o - n + t[2] - t[0])
  };
}, hS = Eg(), es = "data-scroll-locked", mS = function(e, t, n, o) {
  var r = e.left, s = e.top, a = e.right, i = e.gap;
  return n === void 0 && (n = "margin"), `
  .`.concat(Xj, ` {
   overflow: hidden `).concat(o, `;
   padding-right: `).concat(i, "px ").concat(o, `;
  }
  body[`).concat(es, `] {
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
  
  .`).concat(Ti, ` {
    right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(Ri, ` {
    margin-right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(Ti, " .").concat(Ti, ` {
    right: 0 `).concat(o, `;
  }
  
  .`).concat(Ri, " .").concat(Ri, ` {
    margin-right: 0 `).concat(o, `;
  }
  
  body[`).concat(es, `] {
    `).concat(Jj, ": ").concat(i, `px;
  }
`);
}, Ap = function() {
  var e = parseInt(document.body.getAttribute(es) || "0", 10);
  return isFinite(e) ? e : 0;
}, gS = function() {
  g.useEffect(function() {
    return document.body.setAttribute(es, (Ap() + 1).toString()), function() {
      var e = Ap() - 1;
      e <= 0 ? document.body.removeAttribute(es) : document.body.setAttribute(es, e.toString());
    };
  }, []);
}, vS = function(e) {
  var t = e.noRelative, n = e.noImportant, o = e.gapMode, r = o === void 0 ? "margin" : o;
  gS();
  var s = g.useMemo(function() {
    return pS(r);
  }, [r]);
  return g.createElement(hS, { styles: mS(s, !t, r, n ? "" : "!important") });
}, Id = !1;
if (typeof window < "u")
  try {
    var li = Object.defineProperty({}, "passive", {
      get: function() {
        return Id = !0, !0;
      }
    });
    window.addEventListener("test", li, li), window.removeEventListener("test", li, li);
  } catch {
    Id = !1;
  }
var zr = Id ? { passive: !1 } : !1, yS = function(e) {
  return e.tagName === "TEXTAREA";
}, Ng = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var n = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    n[t] !== "hidden" && // contains scroll inside self
    !(n.overflowY === n.overflowX && !yS(e) && n[t] === "visible")
  );
}, bS = function(e) {
  return Ng(e, "overflowY");
}, wS = function(e) {
  return Ng(e, "overflowX");
}, Lp = function(e, t) {
  var n = t.ownerDocument, o = t;
  do {
    typeof ShadowRoot < "u" && o instanceof ShadowRoot && (o = o.host);
    var r = Pg(e, o);
    if (r) {
      var s = Tg(e, o), a = s[1], i = s[2];
      if (a > i)
        return !0;
    }
    o = o.parentNode;
  } while (o && o !== n.body);
  return !1;
}, xS = function(e) {
  var t = e.scrollTop, n = e.scrollHeight, o = e.clientHeight;
  return [
    t,
    n,
    o
  ];
}, jS = function(e) {
  var t = e.scrollLeft, n = e.scrollWidth, o = e.clientWidth;
  return [
    t,
    n,
    o
  ];
}, Pg = function(e, t) {
  return e === "v" ? bS(t) : wS(t);
}, Tg = function(e, t) {
  return e === "v" ? xS(t) : jS(t);
}, SS = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, kS = function(e, t, n, o, r) {
  var s = SS(e, window.getComputedStyle(t).direction), a = s * o, i = n.target, c = t.contains(i), d = !1, u = a > 0, p = 0, h = 0;
  do {
    if (!i)
      break;
    var m = Tg(e, i), v = m[0], y = m[1], x = m[2], w = y - x - s * v;
    (v || w) && Pg(e, i) && (p += w, h += v);
    var C = i.parentNode;
    i = C && C.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? C.host : C;
  } while (
    // portaled content
    !c && i !== document.body || // self content
    c && (t.contains(i) || t === i)
  );
  return (u && Math.abs(p) < 1 || !u && Math.abs(h) < 1) && (d = !0), d;
}, ci = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, $p = function(e) {
  return [e.deltaX, e.deltaY];
}, Dp = function(e) {
  return e && "current" in e ? e.current : e;
}, CS = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, ES = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, NS = 0, Fr = [];
function PS(e) {
  var t = g.useRef([]), n = g.useRef([0, 0]), o = g.useRef(), r = g.useState(NS++)[0], s = g.useState(Eg)[0], a = g.useRef(e);
  g.useEffect(function() {
    a.current = e;
  }, [e]), g.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(r));
      var y = Yj([e.lockRef.current], (e.shards || []).map(Dp), !0).filter(Boolean);
      return y.forEach(function(x) {
        return x.classList.add("allow-interactivity-".concat(r));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(r)), y.forEach(function(x) {
          return x.classList.remove("allow-interactivity-".concat(r));
        });
      };
    }
  }, [e.inert, e.lockRef.current, e.shards]);
  var i = g.useCallback(function(y, x) {
    if ("touches" in y && y.touches.length === 2 || y.type === "wheel" && y.ctrlKey)
      return !a.current.allowPinchZoom;
    var w = ci(y), C = n.current, j = "deltaX" in y ? y.deltaX : C[0] - w[0], k = "deltaY" in y ? y.deltaY : C[1] - w[1], E, M = y.target, L = Math.abs(j) > Math.abs(k) ? "h" : "v";
    if ("touches" in y && L === "h" && M.type === "range")
      return !1;
    var R = window.getSelection(), $ = R && R.anchorNode, T = $ ? $ === M || $.contains(M) : !1;
    if (T)
      return !1;
    var B = Lp(L, M);
    if (!B)
      return !0;
    if (B ? E = L : (E = L === "v" ? "h" : "v", B = Lp(L, M)), !B)
      return !1;
    if (!o.current && "changedTouches" in y && (j || k) && (o.current = E), !E)
      return !0;
    var z = o.current || E;
    return kS(z, x, y, z === "h" ? j : k);
  }, []), c = g.useCallback(function(y) {
    var x = y;
    if (!(!Fr.length || Fr[Fr.length - 1] !== s)) {
      var w = "deltaY" in x ? $p(x) : ci(x), C = t.current.filter(function(E) {
        return E.name === x.type && (E.target === x.target || x.target === E.shadowParent) && CS(E.delta, w);
      })[0];
      if (C && C.should) {
        x.cancelable && x.preventDefault();
        return;
      }
      if (!C) {
        var j = (a.current.shards || []).map(Dp).filter(Boolean).filter(function(E) {
          return E.contains(x.target);
        }), k = j.length > 0 ? i(x, j[0]) : !a.current.noIsolation;
        k && x.cancelable && x.preventDefault();
      }
    }
  }, []), d = g.useCallback(function(y, x, w, C) {
    var j = { name: y, delta: x, target: w, should: C, shadowParent: TS(w) };
    t.current.push(j), setTimeout(function() {
      t.current = t.current.filter(function(k) {
        return k !== j;
      });
    }, 1);
  }, []), u = g.useCallback(function(y) {
    n.current = ci(y), o.current = void 0;
  }, []), p = g.useCallback(function(y) {
    d(y.type, $p(y), y.target, i(y, e.lockRef.current));
  }, []), h = g.useCallback(function(y) {
    d(y.type, ci(y), y.target, i(y, e.lockRef.current));
  }, []);
  g.useEffect(function() {
    return Fr.push(s), e.setCallbacks({
      onScrollCapture: p,
      onWheelCapture: p,
      onTouchMoveCapture: h
    }), document.addEventListener("wheel", c, zr), document.addEventListener("touchmove", c, zr), document.addEventListener("touchstart", u, zr), function() {
      Fr = Fr.filter(function(y) {
        return y !== s;
      }), document.removeEventListener("wheel", c, zr), document.removeEventListener("touchmove", c, zr), document.removeEventListener("touchstart", u, zr);
    };
  }, []);
  var m = e.removeScrollBar, v = e.inert;
  return g.createElement(
    g.Fragment,
    null,
    v ? g.createElement(s, { styles: ES(r) }) : null,
    m ? g.createElement(vS, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function TS(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const RS = rS(Cg, PS);
var Rg = g.forwardRef(function(e, t) {
  return g.createElement(Yl, zn({}, e, { ref: t, sideCar: RS }));
});
Rg.classNames = Yl.classNames;
function Ig({ keepMounted: e, keepMountedMode: t = "activity", opened: n, onClose: o, id: r, transitionProps: s, onExitTransitionEnd: a, onEnterTransitionEnd: i, trapFocus: c, closeOnEscape: d, returnFocus: u, closeOnClickOutside: p, withinPortal: h, portalProps: m, lockScroll: v, children: y, zIndex: x, shadow: w, padding: C, __vars: j, unstyled: k, removeScrollProps: E, __handledEscapeEvents: M, ...L }) {
  const { _id: R, titleMounted: $, bodyMounted: T, shouldLockScroll: B, setTitleMounted: z, setBodyMounted: _ } = Gj({
    id: r,
    transitionProps: s,
    opened: n,
    trapFocus: c,
    closeOnEscape: d,
    onClose: o,
    returnFocus: u,
    handledEscapeEvents: M
  }), { key: D, ...q } = E || {};
  return /* @__PURE__ */ l.jsx(Ki, {
    ...m,
    withinPortal: h,
    children: /* @__PURE__ */ l.jsx(Uj, {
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
        unstyled: k
      },
      children: /* @__PURE__ */ l.jsx(Rg, {
        enabled: B && v,
        ...q,
        children: /* @__PURE__ */ l.jsx(re, {
          ...L,
          id: R,
          __vars: {
            ...j,
            "--mb-z-index": (x || Sr("modal")).toString(),
            "--mb-shadow": oj(w),
            "--mb-padding": en(C)
          },
          children: y
        })
      }, D)
    })
  });
}
Ig.displayName = "@mantine/core/ModalBase";
function IS() {
  const e = ko();
  return g.useEffect(() => (e.setBodyMounted(!0), () => e.setBodyMounted(!1)), []), e.getBodyId();
}
var ls = {
  title: "m_615af6c9",
  header: "m_b5489c3c",
  inner: "m_60c222c7",
  content: "m_fd1ab0aa",
  close: "m_606cb269",
  body: "m_5df29311"
};
function Mg({ className: e, ...t }) {
  const n = IS(), o = ko();
  return /* @__PURE__ */ l.jsx(re, {
    id: n,
    className: go({ [ls.body]: !o.unstyled }, e),
    ...t
  });
}
Mg.displayName = "@mantine/core/ModalBaseBody";
function Ag({ className: e, onClick: t, ...n }) {
  const o = ko();
  return /* @__PURE__ */ l.jsx(Hl, {
    ...n,
    onClick: (r) => {
      o.onClose(), t?.(r);
    },
    className: go({ [ls.close]: !o.unstyled }, e),
    unstyled: o.unstyled
  });
}
Ag.displayName = "@mantine/core/ModalBaseCloseButton";
function Lg({ transitionProps: e, className: t, innerProps: n, onKeyDown: o, style: r, ref: s, ...a }) {
  const i = ko();
  return /* @__PURE__ */ l.jsx(el, {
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
      className: go({ [ls.inner]: !i.unstyled }, n.className),
      children: /* @__PURE__ */ l.jsx(ox, {
        active: i.opened && i.trapFocus,
        innerRef: s,
        children: /* @__PURE__ */ l.jsx(Ht, {
          ...a,
          component: "section",
          role: "dialog",
          tabIndex: -1,
          "aria-modal": !0,
          "aria-describedby": i.bodyMounted ? i.getBodyId() : void 0,
          "aria-labelledby": i.titleMounted ? i.getTitleId() : void 0,
          style: [r, c],
          className: go({ [ls.content]: !i.unstyled }, t),
          unstyled: i.unstyled,
          children: a.children
        })
      })
    })
  });
}
Lg.displayName = "@mantine/core/ModalBaseContent";
function $g({ className: e, ...t }) {
  const n = ko();
  return /* @__PURE__ */ l.jsx(re, {
    component: "header",
    className: go({ [ls.header]: !n.unstyled }, e),
    ...t
  });
}
$g.displayName = "@mantine/core/ModalBaseHeader";
const MS = {
  duration: 200,
  timingFunction: "ease",
  transition: "fade"
};
function AS(e) {
  const t = ko();
  return {
    ...MS,
    ...t.transitionProps,
    ...e
  };
}
function Dg({ onClick: e, transitionProps: t, style: n, visible: o, ...r }) {
  const s = ko(), a = AS(t);
  return /* @__PURE__ */ l.jsx(el, {
    mounted: o !== void 0 ? o : s.opened,
    ...a,
    transition: "fade",
    children: (i) => /* @__PURE__ */ l.jsx(rx, {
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
Dg.displayName = "@mantine/core/ModalBaseOverlay";
function LS() {
  const e = ko();
  return g.useEffect(() => (e.setTitleMounted(!0), () => e.setTitleMounted(!1)), []), e.getTitleId();
}
function Og({ className: e, ...t }) {
  const n = LS(), o = ko();
  return /* @__PURE__ */ l.jsx(re, {
    component: "h2",
    className: go({ [ls.title]: !o.unstyled }, e),
    id: n,
    ...t
  });
}
Og.displayName = "@mantine/core/ModalBaseTitle";
function $S({ children: e }) {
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
var zg = { root: "m_8bffd616" };
const Nn = _u((e) => {
  const t = ie("Flex", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, gap: c, rowGap: d, columnGap: u, align: p, justify: h, wrap: m, direction: v, attributes: y, ...x } = t, w = Ve({
    name: "Flex",
    classes: zg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i
  }), C = Nr(), j = tg(), k = rj({
    styleProps: {
      gap: c,
      rowGap: d,
      columnGap: u,
      align: p,
      justify: h,
      wrap: m,
      direction: v
    },
    theme: C,
    data: DS
  }), E = sj(), M = E && k.hasResponsiveStyles ? aj(k.styles, k.media) : j;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [k.hasResponsiveStyles && /* @__PURE__ */ l.jsx(Bu, {
    selector: `.${M}`,
    styles: k.styles,
    media: k.media,
    deduplicate: E
  }), /* @__PURE__ */ l.jsx(re, {
    ...w("root", {
      className: M,
      style: Vu(k.inlineStyles)
    }),
    ...x
  })] });
});
Nn.classes = zg;
Nn.displayName = "@mantine/core/Flex";
function OS(e, t) {
  if (!t || !e) return !1;
  let n = t.parentNode;
  for (; n != null; ) {
    if (n === e) return !0;
    n = n.parentNode;
  }
  return !1;
}
function zS({ target: e, parent: t, ref: n, displayAfterTransitionEnd: o, onTransitionStart: r, onTransitionEnd: s }) {
  const a = g.useRef(-1), i = g.useRef(e), [c, d] = g.useState(!1), [u, p] = g.useState(typeof o == "boolean" ? o : !1), h = () => {
    if (!e || !t || !n.current) return;
    const x = e.getBoundingClientRect(), w = t.getBoundingClientRect(), C = t.offsetWidth === 0 ? 1 : w.width / t.offsetWidth, j = t.offsetHeight === 0 ? 1 : w.height / t.offsetHeight, k = window.getComputedStyle(e), E = window.getComputedStyle(t), M = Lo(k.borderTopWidth) + Lo(E.borderTopWidth), L = Lo(k.borderLeftWidth) + Lo(E.borderLeftWidth), R = {
      top: (x.top - w.top) / j - M,
      left: (x.left - w.left) / C - L,
      width: x.width / C,
      height: x.height / j
    };
    n.current.style.transform = `translateY(${R.top}px) translateX(${R.left}px)`, n.current.style.width = `${R.width}px`, n.current.style.height = `${R.height}px`;
  }, m = () => {
    window.clearTimeout(a.current), n.current && (n.current.style.transitionDuration = "0ms"), h(), a.current = window.setTimeout(() => {
      n.current && (n.current.style.transitionDuration = "");
    }, 30);
  }, v = g.useRef(null), y = g.useRef(null);
  return g.useEffect(() => {
    if (c && i.current !== e && r && r(), i.current = e, h(), e)
      return v.current = new ResizeObserver(m), v.current.observe(e), t && (y.current = new ResizeObserver(m), y.current.observe(t)), () => {
        v.current?.disconnect(), y.current?.disconnect();
      };
  }, [t, e]), g.useEffect(() => {
    if (t) {
      const x = (w) => {
        OS(w.target, t) && (m(), p(!1));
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
  }, [s]), Sj(() => {
    ig() !== "test" && d(!0);
  }, 20, { autoInvoke: !0 }), Nj((x) => {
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
var Fg = { root: "m_96b553a6" };
const _g = Ue((e, { transitionDuration: t }, { shouldReduceMotion: n }) => ({ root: { "--transition-duration": e.respectReducedMotion && n ? "0ms" : typeof t == "number" ? `${t}ms` : t || "150ms" } })), Xl = be((e) => {
  const t = ie("FloatingIndicator", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, target: c, parent: d, transitionDuration: u, mod: p, displayAfterTransitionEnd: h, onTransitionStart: m, onTransitionEnd: v, attributes: y, ref: x, ...w } = t, C = Fu(), j = Ve({
    name: "FloatingIndicator",
    classes: Fg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i,
    varsResolver: _g,
    stylesCtx: { shouldReduceMotion: C }
  }), k = g.useRef(null), { initialized: E, hidden: M } = zS({
    target: c,
    parent: d,
    ref: k,
    displayAfterTransitionEnd: h,
    onTransitionStart: m,
    onTransitionEnd: v
  }), L = dt(x, k);
  return !c || !d ? null : /* @__PURE__ */ l.jsx(re, {
    ref: L,
    mod: [{
      initialized: E,
      hidden: M
    }, p],
    ...j("root"),
    ...w
  });
});
Xl.displayName = "@mantine/core/FloatingIndicator";
Xl.classes = Fg;
Xl.varsResolver = _g;
const [FS, Uu] = So("Accordion component was not found in the tree"), [_S, Bg] = So("Accordion.Item component was not found in the tree");
var Oa = {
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
const Ku = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, chevron: a, icon: i, onClick: c, onKeyDown: d, children: u, disabled: p, mod: h, ...m } = ie("AccordionControl", null, e), { value: v } = Bg(), y = Uu(), x = y.isItemActive(v), w = typeof y.order == "number", C = `h${y.order}`, j = /* @__PURE__ */ l.jsxs(Vn, {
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
      c?.(k), y.onChange(v);
    },
    type: "button",
    disabled: p,
    "aria-expanded": x,
    "aria-controls": y.getRegionId(v),
    id: y.getControlId(v),
    onKeyDown: wm({
      siblingSelector: "[data-accordion-control]",
      parentSelector: "[data-accordion]",
      activateOnFocus: !1,
      loop: y.loop,
      orientation: "vertical",
      onKeyDown: d
    }),
    ...m,
    children: [
      /* @__PURE__ */ l.jsx(re, {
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
      i && /* @__PURE__ */ l.jsx(re, {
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
Ku.displayName = "@mantine/core/AccordionControl";
Ku.classes = Oa;
const Gu = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, value: a, mod: i, ...c } = ie("AccordionItem", null, e), d = Uu();
  return /* @__PURE__ */ l.jsx(_S, {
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
Gu.displayName = "@mantine/core/AccordionItem";
Gu.classes = Oa;
const Yu = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, keepMounted: i, keepMountedMode: c, ...d } = ie("AccordionPanel", null, e), { value: u } = Bg(), p = Uu();
  return /* @__PURE__ */ l.jsx(cg, {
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
Yu.displayName = "@mantine/core/AccordionPanel";
Yu.classes = Oa;
const BS = {
  multiple: !1,
  loop: !0,
  disableChevronRotation: !1,
  disableCollapse: !1,
  chevronPosition: "right",
  variant: "default",
  chevronSize: "auto",
  chevronIconSize: 16,
  keepMountedMode: "activity"
}, Vg = Ue((e, { transitionDuration: t, chevronSize: n, radius: o }) => ({ root: {
  "--accordion-transition-duration": t === void 0 ? void 0 : `${t}ms`,
  "--accordion-chevron-size": n === void 0 ? void 0 : Qe(n),
  "--accordion-radius": o === void 0 ? void 0 : Bt(o)
} })), Fe = Xo((e) => {
  const t = ie("Accordion", BS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: c, multiple: d, value: u, defaultValue: p, onChange: h, id: m, loop: v, transitionDuration: y, disableChevronRotation: x, disableCollapse: w, chevronPosition: C, chevronSize: j, order: k, chevron: E, variant: M, radius: L, chevronIconSize: R, attributes: $, keepMounted: T, keepMountedMode: B, ...z } = t, _ = hn(m), [D, q] = It({
    value: u,
    defaultValue: p,
    finalValue: d ? [] : null,
    onChange: h
  }), F = (P) => Array.isArray(D) ? D.includes(P) : P === D, I = (P) => {
    if (!Array.isArray(D) && w && P === D) return;
    const O = Array.isArray(D) ? D.includes(P) ? D.filter((H) => H !== P) : [...D, P] : P === D ? null : P;
    q(O);
  }, N = Ve({
    name: "Accordion",
    classes: Oa,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: $,
    vars: i,
    varsResolver: Vg
  });
  return /* @__PURE__ */ l.jsx(FS, {
    value: {
      isItemActive: F,
      onChange: I,
      getControlId: ol(`${_}-control`, "Accordion.Item component was rendered with invalid value or without value"),
      getRegionId: ol(`${_}-panel`, "Accordion.Item component was rendered with invalid value or without value"),
      chevron: E === null ? null : E || /* @__PURE__ */ l.jsx(xm, { size: R }),
      transitionDuration: y,
      disableChevronRotation: x,
      chevronPosition: C,
      order: k,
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
Fe.classes = Oa;
Fe.varsResolver = Vg;
Fe.displayName = "@mantine/core/Accordion";
Fe.Item = Gu;
Fe.Panel = Yu;
Fe.Control = Ku;
Fe.Chevron = xm;
var Hg = {
  root: "m_66836ed3",
  wrapper: "m_a5d60502",
  body: "m_667c2793",
  title: "m_6a03f287",
  label: "m_698f4f23",
  icon: "m_667f2a6a",
  message: "m_7fa78076",
  closeButton: "m_87f54839"
};
const qg = Ue((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
  const s = e.variantColorResolver({
    color: n || e.primaryColor,
    theme: e,
    variant: o || "light",
    autoContrast: r
  });
  return { root: {
    "--alert-radius": t === void 0 ? void 0 : Bt(t),
    "--alert-bg": n || o ? s.background : void 0,
    "--alert-color": s.color,
    "--alert-bd": n || o ? s.border : void 0
  } };
}), za = be((e) => {
  const t = ie("Alert", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, radius: c, color: d, title: u, children: p, id: h, icon: m, withCloseButton: v, onClose: y, closeButtonLabel: x, variant: w, autoContrast: C, role: j, attributes: k, ...E } = t, M = Ve({
    name: "Alert",
    classes: Hg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    vars: i,
    varsResolver: qg
  }), L = hn(h), R = u && `${L}-title` || void 0, $ = `${L}-body`;
  return /* @__PURE__ */ l.jsx(re, {
    id: L,
    ...M("root", { variant: w }),
    variant: w,
    ...E,
    role: j || "alert",
    "aria-describedby": p ? $ : void 0,
    "aria-labelledby": u ? R : void 0,
    children: /* @__PURE__ */ l.jsxs("div", {
      ...M("wrapper"),
      children: [
        m && /* @__PURE__ */ l.jsx("div", {
          ...M("icon"),
          children: m
        }),
        /* @__PURE__ */ l.jsxs("div", {
          ...M("body"),
          children: [u && /* @__PURE__ */ l.jsx("div", {
            ...M("title"),
            "data-with-close-button": v || void 0,
            children: /* @__PURE__ */ l.jsx("span", {
              id: R,
              ...M("label"),
              children: u
            })
          }), p && /* @__PURE__ */ l.jsx("div", {
            id: $,
            ...M("message"),
            "data-variant": w,
            children: p
          })]
        }),
        v && /* @__PURE__ */ l.jsx(Hl, {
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
za.classes = Hg;
za.varsResolver = qg;
za.displayName = "@mantine/core/Alert";
function Wg(e) {
  return typeof e == "string" ? {
    value: e,
    label: e
  } : typeof e == "object" && "value" in e && !("label" in e) ? {
    value: e.value,
    label: `${e.value}`,
    disabled: e.disabled
  } : typeof e == "object" && "group" in e ? {
    group: e.group,
    items: e.items.map((t) => Wg(t))
  } : typeof e == "number" || typeof e == "bigint" || typeof e == "boolean" ? {
    value: e,
    label: `${e}`
  } : e;
}
function Ug(e) {
  return e ? e.map((t) => Wg(t)) : [];
}
function Kg(e) {
  return e.reduce((t, n) => "group" in n ? {
    ...t,
    ...Kg(n.items)
  } : (t[`${n.value}`] = n, t), {});
}
var Ot = {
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
const VS = { error: null }, Gg = Ue((e, { size: t, color: n }) => ({ chevron: {
  "--combobox-chevron-size": Ge(t, "combobox-chevron-size"),
  "--combobox-chevron-color": n ? St(n, e) : void 0
} })), Fa = be((e) => {
  const t = ie("ComboboxChevron", VS, e), { size: n, error: o, style: r, className: s, classNames: a, styles: i, unstyled: c, vars: d, attributes: u, mod: p, ...h } = t, m = Ve({
    name: "ComboboxChevron",
    classes: Ot,
    props: t,
    style: r,
    className: s,
    classNames: a,
    styles: i,
    unstyled: c,
    vars: d,
    varsResolver: Gg,
    attributes: u,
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
Fa.classes = Ot;
Fa.varsResolver = Gg;
Fa.displayName = "@mantine/core/ComboboxChevron";
const [HS, an] = So("Combobox component was not found in tree");
function Yg({ onMouseDown: e, onClick: t, onClear: n, ...o }) {
  return /* @__PURE__ */ l.jsx(dn.ClearButton, {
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
Yg.displayName = "@mantine/core/ComboboxClearButton";
const Xu = be((e) => {
  const { classNames: t, styles: n, className: o, style: r, hidden: s, ...a } = ie("ComboboxDropdown", null, e), i = an();
  return /* @__PURE__ */ l.jsx(tn.Dropdown, {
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
Xu.classes = Ot;
Xu.displayName = "@mantine/core/ComboboxDropdown";
const qS = { refProp: "ref" }, Xg = be((e) => {
  const { children: t, refProp: n, ref: o } = ie("ComboboxDropdownTarget", qS, e);
  if (an(), !sx(t)) throw new Error("Combobox.DropdownTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return /* @__PURE__ */ l.jsx(tn.Target, {
    ref: o,
    refProp: n,
    children: t
  });
});
Xg.displayName = "@mantine/core/ComboboxDropdownTarget";
const Ju = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ComboboxEmpty", null, e), i = an();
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
Ju.classes = Ot;
Ju.displayName = "@mantine/core/ComboboxEmpty";
function Zu({ onKeyDown: e, onClick: t, withKeyboardNavigation: n, withAriaAttributes: o, withExpandedAttribute: r, targetType: s, autoComplete: a }) {
  const i = an(), [c, d] = g.useState(null), u = (m) => {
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
    onKeyDown: u,
    onClick: (m) => {
      s === "button" && m.currentTarget.focus(), t?.(m);
    }
  };
}
const WS = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, Jg = be((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: c, ...d } = ie("ComboboxEventsTarget", WS, e), u = Dl(t);
  if (!u) throw new Error("Combobox.EventsTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const p = an(), h = Zu({
    targetType: a,
    withAriaAttributes: r,
    withKeyboardNavigation: o,
    withExpandedAttribute: s,
    onKeyDown: u.props.onKeyDown,
    onClick: u.props.onClick,
    autoComplete: i
  });
  return g.cloneElement(u, {
    ...h,
    ...d,
    [n]: dt(c, p.store.targetRef, Nu(u))
  });
});
Jg.displayName = "@mantine/core/ComboboxEventsTarget";
const Qu = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ComboboxFooter", null, e), i = an();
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
Qu.classes = Ot;
Qu.displayName = "@mantine/core/ComboboxFooter";
const ef = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, label: i, id: c, ...d } = ie("ComboboxGroup", null, e), u = an(), p = hn(c), h = i != null && i !== !1 && i !== "";
  return /* @__PURE__ */ l.jsxs(re, {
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
ef.classes = Ot;
ef.displayName = "@mantine/core/ComboboxGroup";
const tf = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ComboboxHeader", null, e), i = an();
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
tf.classes = Ot;
tf.displayName = "@mantine/core/ComboboxHeader";
function Zg({ value: e, valuesDivider: t = ",", ...n }) {
  return /* @__PURE__ */ l.jsx("input", {
    type: "hidden",
    value: Array.isArray(e) ? e.join(t) : e ? `${e}` : "",
    ...n
  });
}
Zg.displayName = "@mantine/core/ComboboxHiddenInput";
const nf = be((e) => {
  const t = ie("ComboboxOption", null, e), { classNames: n, className: o, style: r, styles: s, vars: a, onClick: i, id: c, active: d, onMouseDown: u, onMouseOver: p, disabled: h, selected: m, mod: v, ...y } = t, x = an(), w = g.useId(), C = c || w;
  return /* @__PURE__ */ l.jsx(re, {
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
      v
    ],
    role: "option",
    onClick: (j) => {
      h ? j.preventDefault() : (x.onOptionSubmit?.(t.value, t), i?.(j));
    },
    onMouseDown: (j) => {
      j.preventDefault(), u?.(j);
    },
    onMouseOver: (j) => {
      x.resetSelectionOnOptionHover && x.store.resetSelectedOption(), p?.(j);
    }
  });
});
nf.classes = Ot;
nf.displayName = "@mantine/core/ComboboxOption";
const of = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, id: s, onMouseDown: a, labelledBy: i, ...c } = ie("ComboboxOptions", null, e), d = an(), u = hn(s);
  return g.useEffect(() => {
    d.store.setListId(u);
  }, [u]), /* @__PURE__ */ l.jsx(re, {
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
of.classes = Ot;
of.displayName = "@mantine/core/ComboboxOptions";
const US = {
  withAriaAttributes: !0,
  withKeyboardNavigation: !0
}, rf = be((e) => {
  const { classNames: t, styles: n, unstyled: o, vars: r, withAriaAttributes: s, onKeyDown: a, onClick: i, withKeyboardNavigation: c, size: d, ref: u, ...p } = ie("ComboboxSearch", US, e), h = an(), m = h.getStyles("search"), v = Zu({
    targetType: "input",
    withAriaAttributes: s,
    withKeyboardNavigation: c,
    withExpandedAttribute: !1,
    onKeyDown: a,
    onClick: i,
    autoComplete: "off"
  });
  return /* @__PURE__ */ l.jsx(dn, {
    ref: dt(u, h.store.searchRef),
    classNames: [{ input: m.className }, t],
    styles: [{ input: m.style }, n],
    size: d || h.size,
    ...v,
    ...p,
    __staticSelector: "Combobox"
  });
});
rf.classes = Ot;
rf.displayName = "@mantine/core/ComboboxSearch";
const KS = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, Qg = be((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: c, ...d } = ie("ComboboxTarget", KS, e), u = Dl(t);
  if (!u) throw new Error("Combobox.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const p = an(), h = Zu({
    targetType: a,
    withAriaAttributes: r,
    withKeyboardNavigation: o,
    withExpandedAttribute: s,
    onKeyDown: u.props.onKeyDown,
    onClick: u.props.onClick,
    autoComplete: i
  }), m = g.cloneElement(u, {
    ...h,
    ...d
  });
  return /* @__PURE__ */ l.jsx(tn.Target, {
    refProp: n,
    ref: dt(c, p.store.targetRef),
    children: m
  });
});
Qg.displayName = "@mantine/core/ComboboxTarget";
function GS(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function YS(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function XS(e) {
  for (let t = 0; t < e.length; t += 1) if (!e[t].hasAttribute("data-combobox-disabled")) return t;
  return -1;
}
function sf({ defaultOpened: e, opened: t, onOpenedChange: n, onDropdownClose: o, onDropdownOpen: r, loop: s = !0, scrollBehavior: a = "instant" } = {}) {
  const [i, c] = It({
    value: t,
    defaultValue: e,
    finalValue: !1,
    onChange: n
  }), d = g.useRef(null), u = g.useRef(-1), p = g.useRef(null), h = g.useRef(null), m = g.useRef(-1), v = g.useRef(-1), y = g.useRef(-1), x = g.useCallback((F = "unknown") => {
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
  ]), C = g.useCallback((F = "unknown") => {
    i ? w(F) : x(F);
  }, [
    w,
    x,
    i
  ]), j = g.useCallback(() => {
    const F = On(h.current);
    Pi(`#${d.current} [data-combobox-selected]`, F)?.removeAttribute("data-combobox-selected");
  }, []), k = g.useCallback((F) => {
    const I = On(h.current), N = Pi(`#${d.current}`, I), P = N ? eo("[data-combobox-option]", N) : null;
    if (!P) return null;
    const O = F >= P.length ? 0 : F < 0 ? P.length - 1 : F;
    return u.current = O, P?.[O] && !P[O].hasAttribute("data-combobox-disabled") ? (j(), P[O].setAttribute("data-combobox-selected", "true"), P[O].scrollIntoView({
      block: "nearest",
      behavior: a
    }), P[O].id) : null;
  }, [a, j]), E = g.useCallback(() => {
    const F = On(h.current), I = Pi(`#${d.current} [data-combobox-active]`, F);
    if (I) {
      const N = eo(`#${d.current} [data-combobox-option]`, F).findIndex((P) => P === I);
      return k(N);
    }
    return k(0);
  }, [k]), M = g.useCallback(() => {
    const F = On(h.current), I = eo(`#${d.current} [data-combobox-option]`, F);
    return k(YS(u.current, I, s));
  }, [k, s]), L = g.useCallback(() => {
    const F = On(h.current), I = eo(`#${d.current} [data-combobox-option]`, F);
    return k(GS(u.current, I, s));
  }, [k, s]), R = g.useCallback(() => {
    const F = On(h.current), I = eo(`#${d.current} [data-combobox-option]`, F);
    return k(XS(I));
  }, [k]), $ = g.useCallback((F = "selected", I) => {
    if (typeof F == "number") {
      u.current = F;
      const N = On(h.current), P = eo(`#${d.current} [data-combobox-option]`, N);
      I?.scrollIntoView && P[F]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
      return;
    }
    y.current = window.setTimeout(() => {
      const N = On(h.current), P = eo(`#${d.current} [data-combobox-option]`, N), O = P.findIndex((H) => H.hasAttribute(`data-combobox-${F}`));
      u.current = O, I?.scrollIntoView && P[O]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
    }, 0);
  }, []), T = g.useCallback(() => {
    u.current = -1, j();
  }, [j]), B = g.useCallback(() => {
    const F = On(h.current);
    eo(`#${d.current} [data-combobox-option]`, F)?.[u.current]?.click();
  }, []), z = g.useCallback((F) => {
    d.current = F;
  }, []), _ = g.useCallback(() => {
    m.current = window.setTimeout(() => p.current?.focus(), 0);
  }, []), D = g.useCallback(() => {
    v.current = window.setTimeout(() => h.current?.focus(), 0);
  }, []), q = g.useCallback(() => u.current, []);
  return g.useEffect(() => () => {
    window.clearTimeout(m.current), window.clearTimeout(v.current), window.clearTimeout(y.current);
  }, []), {
    dropdownOpened: i,
    openDropdown: x,
    closeDropdown: w,
    toggleDropdown: C,
    selectedOptionIndex: u.current,
    getSelectedOptionIndex: q,
    selectOption: k,
    selectFirstOption: R,
    selectActiveOption: E,
    selectNextOption: M,
    selectPreviousOption: L,
    resetSelectedOption: T,
    updateSelectedOptionIndex: $,
    listId: d.current,
    setListId: z,
    clickSelectedOption: B,
    searchRef: p,
    focusSearchInput: _,
    targetRef: h,
    focusTarget: D
  };
}
const JS = {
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
}, ev = Ue((e, { size: t, dropdownPadding: n }) => ({
  options: {
    "--combobox-option-fz": tl(t),
    "--combobox-option-padding": Ge(t, "combobox-option-padding")
  },
  dropdown: {
    "--combobox-padding": n === void 0 ? void 0 : Qe(n),
    "--combobox-option-fz": tl(t),
    "--combobox-option-padding": Ge(t, "combobox-option-padding")
  }
})), De = (e) => {
  const t = ie("Combobox", JS, e), { classNames: n, styles: o, unstyled: r, children: s, store: a, vars: i, onOptionSubmit: c, onClose: d, size: u, dropdownPadding: p, resetSelectionOnOptionHover: h, __staticSelector: m, readOnly: v, attributes: y, floatingHeight: x, middlewares: w, ...C } = t, j = x === "viewport" ? {
    ...w,
    flip: !1,
    size: {
      ...typeof w?.size == "object" ? w.size : {},
      padding: typeof w?.size == "object" && w.size.padding !== void 0 ? w.size.padding : 10,
      apply: ({ availableHeight: R, availableWidth: $, elements: T, ...B }) => {
        T.floating.style.setProperty("--combobox-floating-max-height", `${R}px`);
        const z = w?.size;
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
  } : w, k = sf(), E = a || k, M = Ve({
    name: m || "Combobox",
    classes: Ot,
    props: t,
    classNames: n,
    styles: o,
    unstyled: r,
    attributes: y,
    vars: i,
    varsResolver: ev
  }), L = () => {
    d?.(), E.closeDropdown();
  };
  return /* @__PURE__ */ l.jsx(HS, {
    value: {
      getStyles: M,
      store: E,
      onOptionSubmit: c,
      size: u,
      resetSelectionOnOptionHover: h,
      readOnly: v,
      floatingHeight: x
    },
    children: /* @__PURE__ */ l.jsx(tn, {
      opened: E.dropdownOpened,
      ...C,
      middlewares: j,
      onChange: (R) => !R && L(),
      withRoles: !1,
      unstyled: r,
      children: s
    })
  });
}, ZS = (e) => e;
De.extend = ZS;
De.classes = Ot;
De.varsResolver = ev;
De.displayName = "@mantine/core/Combobox";
De.Target = Qg;
De.Dropdown = Xu;
De.Options = of;
De.Option = nf;
De.Search = rf;
De.Empty = Ju;
De.Chevron = Fa;
De.Footer = Qu;
De.Header = tf;
De.EventsTarget = Jg;
De.DropdownTarget = Xg;
De.Group = ef;
De.ClearButton = Yg;
De.HiddenInput = Zg;
function tv({ children: e, role: t }) {
  const n = g.use(ij);
  return n ? /* @__PURE__ */ l.jsx("div", {
    role: t,
    "aria-labelledby": n.labelId,
    "aria-describedby": n.describedBy,
    children: e
  }) : /* @__PURE__ */ l.jsx(l.Fragment, { children: e });
}
const af = g.createContext(null), QS = { hiddenInputValuesSeparator: "," }, lf = Xo(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, readOnly: i, name: c, hiddenInputValuesSeparator: d, hiddenInputProps: u, maxSelectedValues: p, disabled: h, ...m } = ie("CheckboxGroup", QS, e), [v, y] = It({
    value: t,
    defaultValue: n,
    finalValue: [],
    onChange: o
  }), x = (j) => {
    const k = typeof j == "string" ? j : j.currentTarget.value;
    if (i) return;
    const E = v.includes(k);
    !E && p && v.length >= p || y(E ? v.filter((M) => M !== k) : [...v, k]);
  }, w = (j) => {
    if (h) return !0;
    if (!p) return !1;
    const k = v.includes(j), E = v.length >= p;
    return !k && E;
  }, C = v.join(d);
  return /* @__PURE__ */ l.jsx(af, {
    value: {
      value: v,
      onChange: x,
      size: r,
      isDisabled: w
    },
    children: /* @__PURE__ */ l.jsxs(dn.Wrapper, {
      size: r,
      ...s,
      ...m,
      labelElement: "div",
      __staticSelector: "CheckboxGroup",
      children: [/* @__PURE__ */ l.jsx(tv, {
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
lf.classes = dn.Wrapper.classes;
lf.displayName = "@mantine/core/CheckboxGroup";
var nv = { card: "m_26775b0a" };
const ov = g.createContext(null), ek = { withBorder: !0 }, rv = Ue((e, { radius: t }) => ({ card: { "--card-radius": Bt(t) } })), Jl = be((e) => {
  const t = ie("CheckboxCard", ek, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: c, mod: d, withBorder: u, value: p, onClick: h, defaultChecked: m, onChange: v, indeterminate: y, attributes: x, ...w } = t, C = Ve({
    name: "CheckboxCard",
    classes: nv,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: x,
    vars: i,
    varsResolver: rv,
    rootSelector: "card"
  }), j = g.use(af), k = typeof c == "boolean" ? c : j ? j.value.includes(p || "") : void 0, [E, M] = It({
    value: k,
    defaultValue: m,
    finalValue: !1,
    onChange: v
  });
  return /* @__PURE__ */ l.jsx(ov, {
    value: {
      checked: E,
      indeterminate: y
    },
    children: /* @__PURE__ */ l.jsx(Vn, {
      mod: [{
        "with-border": u,
        checked: E,
        indeterminate: y
      }, d],
      ...C("card"),
      ...w,
      role: "checkbox",
      "aria-checked": y ? "mixed" : E,
      onClick: (L) => {
        h?.(L), j?.onChange(p || ""), M(!E);
      }
    })
  });
});
Jl.displayName = "@mantine/core/CheckboxCard";
Jl.classes = nv;
Jl.varsResolver = rv;
var sv = {
  indicator: "m_5e5256ee",
  icon: "m_1b1c543a",
  "indicator--outline": "m_76e20374"
};
const tk = {
  icon: jm,
  variant: "filled",
  radius: "sm"
}, av = Ue((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = ql({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--checkbox-size": Ge(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : Bt(t),
    "--checkbox-color": s === "outline" ? c : St(n, e),
    "--checkbox-icon-color": r ? St(r, e) : Da(a, e) ? Is({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), Zl = be((e) => {
  const t = ie("CheckboxIndicator", tk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: c, indeterminate: d, radius: u, color: p, iconColor: h, autoContrast: m, checked: v, mod: y, variant: x, disabled: w, attributes: C, ...j } = t, k = Ve({
    name: "CheckboxIndicator",
    classes: sv,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: C,
    vars: i,
    varsResolver: av,
    rootSelector: "indicator"
  }), E = g.use(ov), M = typeof d == "boolean" ? d : E?.indeterminate, L = typeof v == "boolean" || typeof d == "boolean" ? v || d : E?.checked || E?.indeterminate || !1;
  return /* @__PURE__ */ l.jsx(re, {
    ...k("indicator", { variant: x }),
    variant: x,
    mod: [{
      checked: L,
      disabled: w
    }, y],
    ...j,
    children: /* @__PURE__ */ l.jsx(c, {
      indeterminate: M,
      ...k("icon")
    })
  });
});
Zl.displayName = "@mantine/core/CheckboxIndicator";
Zl.classes = sv;
Zl.varsResolver = av;
var iv = {
  root: "m_5f75b09e",
  body: "m_5f6e695e",
  labelWrapper: "m_d3ea56bb",
  label: "m_8ee546b8",
  description: "m_328f68c0",
  error: "m_8e8a99cc"
};
const nk = iv;
function cf({ __staticSelector: e, __stylesApiProps: t, className: n, classNames: o, styles: r, unstyled: s, children: a, label: i, description: c, id: d, disabled: u, error: p, size: h, labelPosition: m = "left", bodyElement: v = "div", labelElement: y = "label", variant: x, style: w, vars: C, mod: j, attributes: k, ...E }) {
  const M = Ve({
    name: e,
    props: t,
    className: n,
    style: w,
    classes: iv,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: k
  }), L = c ? `${d}-description` : void 0, R = p && typeof p != "boolean" ? `${d}-error` : void 0;
  return /* @__PURE__ */ l.jsx(re, {
    ...M("root"),
    __vars: {
      "--label-fz": tl(h),
      "--label-lh": Ge(h, "label-lh")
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
        "data-disabled": u || void 0,
        children: [
          i && /* @__PURE__ */ l.jsx(re, {
            component: y,
            htmlFor: y === "label" ? d : void 0,
            ...M("label"),
            "data-disabled": u || void 0,
            children: i
          }),
          c && /* @__PURE__ */ l.jsx(dn.Description, {
            id: L,
            size: h,
            __inheritStyles: !1,
            ...M("description"),
            children: c
          }),
          p && typeof p != "boolean" && /* @__PURE__ */ l.jsx(dn.Error, {
            id: R,
            size: h,
            __inheritStyles: !1,
            ...M("error"),
            children: p
          })
        ]
      })]
    })
  });
}
cf.displayName = "@mantine/core/InlineInput";
var lv = {
  root: "m_bf2d988c",
  inner: "m_26062bec",
  input: "m_26063560",
  icon: "m_bf295423",
  "input--outline": "m_215c4542"
};
const ok = {
  labelPosition: "right",
  icon: jm,
  withErrorStyles: !0,
  variant: "filled",
  radius: "sm"
}, cv = Ue((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = ql({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--checkbox-size": Ge(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : Bt(t),
    "--checkbox-color": s === "outline" ? c : St(n, e),
    "--checkbox-icon-color": r ? St(r, e) : Da(a, e) ? Is({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), In = be((e) => {
  const t = ie("Checkbox", ok, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, label: d, id: u, size: p, radius: h, wrapperProps: m, checked: v, labelPosition: y, description: x, error: w, disabled: C, variant: j, indeterminate: k, icon: E, rootRef: M, iconColor: L, onChange: R, autoContrast: $, mod: T, attributes: B, readOnly: z, onClick: _, withErrorStyles: D, ref: q, ...F } = t, I = g.useRef(null), N = g.use(af), P = p || N?.size, O = Ve({
    name: "Checkbox",
    props: t,
    classes: lv,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: B,
    vars: i,
    varsResolver: cv
  }), { styleProps: H, rest: A } = ng(F), V = hn(u), W = [
    x ? `${V}-description` : void 0,
    w && typeof w != "boolean" ? `${V}-error` : void 0,
    A["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, Q = {
    checked: N?.value.includes(A.value) ?? v,
    onChange: (ue) => {
      z || (N?.onChange(ue), R?.(ue));
    }
  }, te = N?.isDisabled?.(A.value) ?? !1, de = C || te;
  return g.useEffect(() => {
    I.current && (I.current.indeterminate = k || !1, k ? I.current.setAttribute("data-indeterminate", "true") : I.current.removeAttribute("data-indeterminate"));
  }, [k]), /* @__PURE__ */ l.jsx(cf, {
    ...O("root"),
    __staticSelector: "Checkbox",
    __stylesApiProps: t,
    id: V,
    size: P,
    labelPosition: y,
    label: d,
    description: x,
    error: w,
    disabled: de,
    classNames: n,
    styles: s,
    unstyled: a,
    "data-checked": Q.checked || v || void 0,
    variant: j,
    ref: M,
    mod: T,
    attributes: B,
    inert: A.inert,
    ...H,
    ...m,
    children: /* @__PURE__ */ l.jsxs(re, {
      ...O("inner"),
      mod: { labelPosition: y },
      children: [/* @__PURE__ */ l.jsx(re, {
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
        ...A,
        ...Q,
        "aria-describedby": W,
        disabled: de,
        inert: A.inert,
        type: "checkbox",
        onClick: (ue) => {
          z && Q.checked === void 0 && ue.preventDefault(), _?.(ue);
        }
      }), /* @__PURE__ */ l.jsx(E, {
        indeterminate: k,
        ...O("icon")
      })]
    })
  });
});
In.classes = {
  ...lv,
  ...nk
};
In.varsResolver = cv;
In.displayName = "@mantine/core/Checkbox";
In.Group = lf;
In.Indicator = Zl;
In.Card = Jl;
function ca(e) {
  return "group" in e;
}
function dv({ options: e, search: t, limit: n }) {
  const o = t.trim().toLowerCase(), r = [];
  for (let s = 0; s < e.length; s += 1) {
    const a = e[s];
    if (r.length === n) return r;
    ca(a) && r.push({
      group: a.group,
      items: dv({
        options: a.items,
        search: t,
        limit: n - r.length
      })
    }), ca(a) || a.label.toLowerCase().includes(o) && r.push(a);
  }
  return r;
}
function rk(e) {
  if (e.length === 0) return !0;
  for (const t of e)
    if (!("group" in t) || t.items.length > 0) return !1;
  return !0;
}
function uv(e, t = /* @__PURE__ */ new Set()) {
  if (Array.isArray(e))
    for (const n of e) if (ca(n)) uv(n.items, t);
    else {
      if (typeof n.value > "u") throw new Error("[@mantine/core] Each option must have value property");
      if (t.has(n.value)) throw new Error(`[@mantine/core] Duplicate options are not supported. Option with value "${n.value}" was provided more than once`);
      t.add(n.value);
    }
}
function sk(e, t) {
  return Array.isArray(e) ? e.includes(t) : e === t;
}
function fv({ data: e, withCheckIcon: t, withAlignedLabels: n, value: o, checkIconPosition: r, unstyled: s, renderOption: a }) {
  if (!ca(e)) {
    const c = sk(o, e.value), d = t && (c ? /* @__PURE__ */ l.jsx(Sm, { className: Ot.optionsDropdownCheckIcon }) : n ? /* @__PURE__ */ l.jsx("div", { className: Ot.optionsDropdownCheckPlaceholder }) : null), u = /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      r === "left" && d,
      /* @__PURE__ */ l.jsx("span", { children: e.label }),
      r === "right" && d
    ] });
    return /* @__PURE__ */ l.jsx(De.Option, {
      value: e.value,
      disabled: e.disabled,
      className: go({ [Ot.optionsDropdownOption]: !s }),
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
  const i = e.items.map((c) => /* @__PURE__ */ l.jsx(fv, {
    data: c,
    value: o,
    unstyled: s,
    withCheckIcon: t,
    withAlignedLabels: n,
    checkIconPosition: r,
    renderOption: a
  }, `${c.value}`));
  return /* @__PURE__ */ l.jsx(De.Group, {
    label: e.group,
    children: i
  });
}
function ak({ data: e, hidden: t, hiddenWhenEmpty: n, filter: o, search: r, limit: s, maxDropdownHeight: a, floatingHeight: i, withScrollArea: c = !0, filterOptions: d = !0, withCheckIcon: u = !1, withAlignedLabels: p = !1, value: h, checkIconPosition: m, nothingFoundMessage: v, unstyled: y, labelId: x, renderOption: w, scrollAreaProps: C, "aria-label": j }) {
  const k = an();
  uv(e);
  const E = typeof r == "string" ? (o || dv)({
    options: e,
    search: d ? r : "",
    limit: s ?? 1 / 0
  }) : e, M = rk(E), L = E.map((R, $) => /* @__PURE__ */ l.jsx(fv, {
    data: R,
    withCheckIcon: u,
    withAlignedLabels: p,
    value: h,
    checkIconPosition: m,
    unstyled: y,
    renderOption: w
  }, ca(R) ? `group-${typeof R.group == "string" ? R.group : $}` : `${R.value}`));
  return /* @__PURE__ */ l.jsx(De.Dropdown, {
    hidden: t || n && M,
    "data-composed": !0,
    children: /* @__PURE__ */ l.jsxs(De.Options, {
      labelledBy: x,
      "aria-label": j,
      children: [c ? /* @__PURE__ */ l.jsx(Un.Autosize, {
        mah: (i ?? k.floatingHeight) === "viewport" ? "var(--combobox-floating-options-max-height)" : a ?? 220,
        type: "scroll",
        scrollbarSize: "var(--combobox-padding)",
        offsetScrollbars: "y",
        ...C,
        children: L
      }) : L, M && v && /* @__PURE__ */ l.jsx(De.Empty, { children: v })]
    })
  });
}
var pv = {
  root: "m_347db0ec",
  "root--dot": "m_fbd81e3d",
  label: "m_5add502a",
  section: "m_91fdda9b"
};
const hv = Ue((e, { radius: t, color: n, gradient: o, variant: r, size: s, autoContrast: a, circle: i }) => {
  const c = e.variantColorResolver({
    color: n || e.primaryColor,
    theme: e,
    gradient: o,
    variant: r || "filled",
    autoContrast: a
  });
  return { root: {
    "--badge-height": Ge(s, "badge-height"),
    "--badge-padding-x": Ge(s, "badge-padding-x"),
    "--badge-fz": Ge(s, "badge-fz"),
    "--badge-radius": i || t === void 0 ? void 0 : Bt(t),
    "--badge-bg": n || r ? c.background : void 0,
    "--badge-color": n || r ? c.color : void 0,
    "--badge-bd": n || r ? c.border : void 0,
    "--badge-dot-color": r === "dot" ? St(n, e) : void 0
  } };
}), Ql = _u((e) => {
  const t = ie("Badge", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, radius: c, color: d, gradient: u, leftSection: p, rightSection: h, children: m, variant: v, fullWidth: y, autoContrast: x, circle: w, mod: C, attributes: j, ...k } = t, E = Ve({
    name: "Badge",
    props: t,
    classes: pv,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: j,
    vars: i,
    varsResolver: hv
  });
  return /* @__PURE__ */ l.jsxs(re, {
    variant: v,
    mod: [{
      block: y,
      circle: w,
      "with-right-section": !!h,
      "with-left-section": !!p
    }, C],
    ...E("root", { variant: v }),
    ...k,
    children: [
      p && /* @__PURE__ */ l.jsx("span", {
        ...E("section"),
        "data-position": "left",
        children: p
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
Ql.classes = pv;
Ql.varsResolver = hv;
Ql.displayName = "@mantine/core/Badge";
function ik(e) {
  const t = e.currentTarget;
  return On(t).activeElement !== t;
}
var mv = {
  root: "m_de3d2490",
  colorOverlay: "m_862f3d1b",
  shadowOverlay: "m_98ae7f22",
  alphaOverlay: "m_95709ac0",
  childrenOverlay: "m_93e74e3"
};
const Op = { withShadow: !0 }, gv = Ue((e, { radius: t, size: n }) => ({ root: {
  "--cs-radius": t === void 0 ? void 0 : Bt(t),
  "--cs-size": Qe(n)
} })), Pr = _u((e) => {
  const t = ie("ColorSwatch", Op, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, radius: d, withShadow: u, children: p, attributes: h, ...m } = ie("ColorSwatch", Op, t), v = Ve({
    name: "ColorSwatch",
    props: t,
    classes: mv,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: h,
    vars: i,
    varsResolver: gv
  });
  return /* @__PURE__ */ l.jsxs(re, {
    ...v("root", { focusable: !0 }),
    ...m,
    children: [
      /* @__PURE__ */ l.jsx("span", { ...v("alphaOverlay") }),
      u && /* @__PURE__ */ l.jsx("span", { ...v("shadowOverlay") }),
      /* @__PURE__ */ l.jsx("span", { ...v("colorOverlay", { style: { backgroundColor: c } }) }),
      /* @__PURE__ */ l.jsx("span", {
        ...v("childrenOverlay"),
        children: p
      })
    ]
  });
});
Pr.classes = mv;
Pr.varsResolver = gv;
Pr.displayName = "@mantine/core/ColorSwatch";
function cn(e, t = 0, n = 10 ** t) {
  return Math.round(n * e) / n;
}
function lk({ h: e, s: t, l: n, a: o }) {
  const r = t * ((n < 50 ? n : 100 - n) / 100);
  return {
    h: e,
    s: r > 0 ? 2 * r / (n + r) * 100 : 0,
    v: n + r,
    a: o
  };
}
const ck = {
  grad: 360 / 400,
  turn: 360,
  rad: 360 / (Math.PI * 2)
};
function dk(e, t = "deg") {
  return Number(e) * (ck[t] || 1);
}
const uk = /hsla?\(?\s*(-?\d*\.?\d+)(deg|rad|grad|turn)?[,\s]+(-?\d*\.?\d+)%?[,\s]+(-?\d*\.?\d+)%?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function zp(e) {
  const t = uk.exec(e);
  return t ? lk({
    h: dk(t[1], t[2]),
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
function Md({ r: e, g: t, b: n, a: o }) {
  const r = Math.max(e, t, n), s = r - Math.min(e, t, n), a = s ? r === e ? (t - n) / s : r === t ? 2 + (n - e) / s : 4 + (e - t) / s : 0;
  return {
    h: cn(60 * (a < 0 ? a + 6 : a), 3),
    s: cn(r ? s / r * 100 : 0, 3),
    v: cn(r / 255 * 100, 3),
    a: o
  };
}
function Ad(e) {
  const t = e[0] === "#" ? e.slice(1) : e;
  return t.length === 3 ? Md({
    r: parseInt(t[0] + t[0], 16),
    g: parseInt(t[1] + t[1], 16),
    b: parseInt(t[2] + t[2], 16),
    a: 1
  }) : Md({
    r: parseInt(t.slice(0, 2), 16),
    g: parseInt(t.slice(2, 4), 16),
    b: parseInt(t.slice(4, 6), 16),
    a: 1
  });
}
function fk(e) {
  const t = e[0] === "#" ? e.slice(1) : e, n = (s) => cn(parseInt(s, 16) / 255, 3);
  if (t.length === 4) {
    const s = t.slice(0, 3), a = n(t[3] + t[3]);
    return {
      ...Ad(s),
      a
    };
  }
  const o = t.slice(0, 6), r = n(t.slice(6, 8));
  return {
    ...Ad(o),
    a: r
  };
}
const pk = /rgba?\(?\s*(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function Fp(e) {
  const t = pk.exec(e);
  return t ? Md({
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
const vv = {
  hex: /^#?([0-9A-F]{3}){1,2}$/i,
  hexa: /^#?([0-9A-F]{4}){1,2}$/i,
  rgb: /^rgb\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  rgba: /^rgba\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  hsl: /hsl\(\s*(\d+)\s*,\s*(\d+(?:\.\d+)?%)\s*,\s*(\d+(?:\.\d+)?%)\)/i,
  hsla: /^hsla\((\d+),\s*([\d.]+)%,\s*([\d.]+)%,\s*(\d*(?:\.\d+)?)\)$/i
}, hk = {
  hex: Ad,
  hexa: fk,
  rgb: Fp,
  rgba: Fp,
  hsl: zp,
  hsla: zp
};
function Js(e) {
  for (const [, t] of Object.entries(vv)) if (t.test(e)) return !0;
  return !1;
}
function rr(e) {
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
  for (const [n, o] of Object.entries(vv)) if (o.test(t)) return hk[n](t);
  return {
    h: 0,
    s: 0,
    v: 0,
    a: 1
  };
}
const ec = g.createContext(null);
function df({ position: e, ...t }) {
  return /* @__PURE__ */ l.jsx(re, {
    __vars: {
      "--thumb-y-offset": `${e.y * 100}%`,
      "--thumb-x-offset": `${e.x * 100}%`
    },
    ...t
  });
}
df.displayName = "@mantine/core/ColorPickerThumb";
var tc = {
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
const Ms = be((e) => {
  const t = ie("ColorSlider", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, onChange: c, onChangeEnd: d, maxValue: u, round: p, size: h = "md", focusable: m = !0, value: v, overlays: y, thumbColor: x = "transparent", onScrubStart: w, onScrubEnd: C, __staticSelector: j = "ColorPicker", attributes: k, ref: E, ...M } = t, L = Ve({
    name: j,
    classes: tc,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    rootSelector: "slider"
  }), R = g.use(ec)?.getStyles || L, $ = Nr(), [T, B] = g.useState({
    y: 0,
    x: v / u
  }), z = g.useRef(T), _ = (N) => p ? Math.round(N * u) : N * u, { ref: D } = ag(({ x: N, y: P }) => {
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
  is(() => {
    B({
      y: 0,
      x: v / u
    });
  }, [v]);
  const q = (N, P) => {
    N.preventDefault();
    const O = sg(P);
    c?.(_(O.x)), d?.(_(O.x));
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
  }, I = y.map((N, P) => /* @__PURE__ */ g.createElement("div", {
    ...R("sliderOverlay"),
    style: N,
    key: P
  }));
  return /* @__PURE__ */ l.jsxs(re, {
    ...M,
    ref: dt(D, E),
    ...R("slider"),
    size: h,
    role: "slider",
    "aria-valuenow": v,
    "aria-valuemax": u,
    "aria-valuemin": 0,
    tabIndex: m ? 0 : -1,
    onKeyDown: F,
    "data-focus-ring": $.focusRing,
    __vars: { "--cp-thumb-size": `var(--cp-thumb-size-${h})` },
    children: [I, /* @__PURE__ */ l.jsx(df, {
      position: T,
      ...R("thumb", { style: {
        top: Qe(1),
        background: x
      } })
    })]
  });
});
Ms.displayName = "@mantine/core/ColorSlider";
Ms.classes = tc;
const mk = { __staticSelector: "AlphaSlider" }, uf = be((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = ie("AlphaSlider", mk, e);
  return /* @__PURE__ */ l.jsx(Ms, {
    ...s,
    value: t,
    onChange: (a) => n?.(cn(a, 2)),
    onChangeEnd: (a) => o?.(cn(a, 2)),
    maxValue: 1,
    round: !1,
    "data-alpha": !0,
    overlays: [
      {
        backgroundImage: "linear-gradient(45deg, var(--slider-checkers) 25%, transparent 25%), linear-gradient(-45deg, var(--slider-checkers) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, var(--slider-checkers) 75%), linear-gradient(-45deg, var(--mantine-color-body) 75%, var(--slider-checkers) 75%)",
        backgroundSize: `${Qe(8)} ${Qe(8)}`,
        backgroundPosition: `0 0, 0 ${Qe(4)}, ${Qe(4)} ${Qe(-4)}, ${Qe(-4)} 0`
      },
      { backgroundImage: `linear-gradient(90deg, transparent, ${r})` },
      { boxShadow: `rgba(0, 0, 0, .1) 0 0 0 ${Qe(1)} inset, rgb(0, 0, 0, .15) 0 0 ${Qe(4)} inset` }
    ]
  });
});
uf.displayName = "@mantine/core/AlphaSlider";
uf.classes = Ms.classes;
function yv({ h: e, s: t, v: n, a: o }) {
  const r = e / 360 * 6, s = t / 100, a = n / 100, i = Math.floor(r), c = a * (1 - s), d = a * (1 - (r - i) * s), u = a * (1 - (1 - r + i) * s), p = i % 6;
  return {
    r: cn([
      a,
      d,
      c,
      c,
      u,
      a
    ][p] * 255),
    g: cn([
      u,
      a,
      a,
      d,
      c,
      c
    ][p] * 255),
    b: cn([
      c,
      c,
      u,
      a,
      a,
      d
    ][p] * 255),
    a: cn(o, 2)
  };
}
function _p(e, t) {
  const { r: n, g: o, b: r, a: s } = yv(e);
  return t ? `rgba(${n}, ${o}, ${r}, ${cn(s, 2)})` : `rgb(${n}, ${o}, ${r})`;
}
function Bp({ h: e, s: t, v: n, a: o }, r) {
  const s = (200 - t) * n / 100, a = {
    h: Math.round(e),
    s: Math.round(s > 0 && s < 200 ? t * n / 100 / (s <= 100 ? s : 200 - s) * 100 : 0),
    l: Math.round(s / 2)
  };
  return r ? `hsla(${a.h}, ${a.s}%, ${a.l}%, ${cn(o, 2)})` : `hsl(${a.h}, ${a.s}%, ${a.l}%)`;
}
function Ii(e) {
  const t = e.toString(16);
  return t.length < 2 ? `0${t}` : t;
}
function bv(e) {
  const { r: t, g: n, b: o } = yv(e);
  return `#${Ii(t)}${Ii(n)}${Ii(o)}`;
}
function gk(e) {
  const t = Math.round(e.a * 255);
  return `${bv(e)}${Ii(t)}`;
}
const Kc = {
  hex: bv,
  hexa: (e) => gk(e),
  rgb: (e) => _p(e, !1),
  rgba: (e) => _p(e, !0),
  hsl: (e) => Bp(e, !1),
  hsla: (e) => Bp(e, !0)
};
function wn(e, t) {
  return t ? e in Kc ? Kc[e](t) : Kc.hex(t) : "#000000";
}
const vk = { __staticSelector: "HueSlider" }, ff = be((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = ie("HueSlider", vk, e);
  return /* @__PURE__ */ l.jsx(Ms, {
    ...s,
    value: t,
    onChange: n,
    onChangeEnd: o,
    maxValue: 360,
    thumbColor: `hsl(${t}, 100%, 50%)`,
    round: !0,
    "data-hue": !0,
    overlays: [{ backgroundImage: "linear-gradient(to right,hsl(0,100%,50%),hsl(60,100%,50%),hsl(120,100%,50%),hsl(170,100%,50%),hsl(240,100%,50%),hsl(300,100%,50%),hsl(360,100%,50%))" }, { boxShadow: `rgba(0, 0, 0, .1) 0 0 0 ${Qe(1)} inset, rgb(0, 0, 0, .15) 0 0 ${Qe(4)} inset` }]
  });
});
ff.displayName = "@mantine/core/HueSlider";
ff.classes = Ms.classes;
function wv({ className: e, onChange: t, onChangeEnd: n, value: o, saturationLabel: r, focusable: s = !0, size: a, color: i, onScrubStart: c, onScrubEnd: d, ...u }) {
  const { getStyles: p } = g.use(ec), [h, m] = g.useState({
    x: o.s / 100,
    y: 1 - o.v / 100
  }), v = g.useRef(h), { ref: y } = ag(({ x: C, y: j }) => {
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
      x: o.s / 100,
      y: 1 - o.v / 100
    });
  }, [o.s, o.v]);
  const x = (C, j) => {
    C.preventDefault();
    const k = sg(j);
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
  return /* @__PURE__ */ l.jsxs(re, {
    ...p("saturation"),
    ref: y,
    ...u,
    role: "slider",
    "aria-label": r,
    "aria-valuenow": h.x,
    "aria-valuetext": wn("rgba", o),
    tabIndex: s ? 0 : -1,
    onKeyDown: w,
    children: [
      /* @__PURE__ */ l.jsx("div", { ...p("saturationOverlay", { style: { backgroundColor: `hsl(${o.h}, 100%, 50%)` } }) }),
      /* @__PURE__ */ l.jsx("div", { ...p("saturationOverlay", { style: { backgroundImage: "linear-gradient(90deg, #fff, transparent)" } }) }),
      /* @__PURE__ */ l.jsx("div", { ...p("saturationOverlay", { style: { backgroundImage: "linear-gradient(0deg, #000, transparent)" } }) }),
      /* @__PURE__ */ l.jsx(df, {
        position: h,
        ...p("thumb", { style: { backgroundColor: i } })
      })
    ]
  });
}
wv.displayName = "@mantine/core/Saturation";
function xv({ className: e, datatype: t, setValue: n, onChangeEnd: o, size: r, focusable: s, data: a, swatchesPerRow: i, value: c, ...d }) {
  const u = g.use(ec), p = a.map((h, m) => /* @__PURE__ */ g.createElement(Pr, {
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
  }, c === h && /* @__PURE__ */ l.jsx(Sm, {
    size: "35%",
    color: lj(h) < 0.5 ? "white" : "black"
  })));
  return /* @__PURE__ */ l.jsx(re, {
    ...u.getStyles("swatches"),
    ...d,
    children: p
  });
}
xv.displayName = "@mantine/core/Swatches";
const yk = {
  swatchesPerRow: 7,
  withPicker: !0,
  focusable: !0,
  size: "md",
  __staticSelector: "ColorPicker"
}, jv = Ue((e, { size: t, swatchesPerRow: n }) => ({ wrapper: {
  "--cp-preview-size": Ge(t, "cp-preview-size"),
  "--cp-width": Ge(t, "cp-width"),
  "--cp-body-spacing": en(t),
  "--cp-swatch-size": `${100 / n}%`,
  "--cp-thumb-size": Ge(t, "cp-thumb-size"),
  "--cp-saturation-height": Ge(t, "cp-saturation-height")
} })), nc = be((e) => {
  const t = ie("ColorPicker", yk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, format: c = "hex", value: d, defaultValue: u, onChange: p, onChangeEnd: h, withPicker: m, size: v, saturationLabel: y, hueLabel: x, alphaLabel: w, focusable: C, swatches: j, swatchesPerRow: k, fullWidth: E, onColorSwatchClick: M, __staticSelector: L, mod: R, attributes: $, name: T, hiddenInputProps: B, ...z } = t, _ = Ve({
    name: L,
    props: t,
    classes: tc,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: $,
    rootSelector: "wrapper",
    vars: i,
    varsResolver: jv
  }), D = g.useRef(c || "hex"), q = g.useRef(""), F = g.useRef(-1), I = g.useRef(!1), N = c === "hexa" || c === "rgba" || c === "hsla", [P, O, H] = It({
    value: d,
    defaultValue: u,
    finalValue: "#FFFFFF",
    onChange: p
  }), [A, V] = g.useState(rr(P)), W = () => {
    window.clearTimeout(F.current), I.current = !0;
  }, Q = () => {
    window.clearTimeout(F.current), F.current = window.setTimeout(() => {
      I.current = !1;
    }, 200);
  }, te = (de) => {
    V((ue) => {
      const $e = {
        ...ue,
        ...de
      };
      return q.current = wn(D.current, $e), $e;
    }), O(q.current);
  };
  return is(() => {
    typeof d == "string" && Js(d) && !I.current && V(rr(d));
  }, [d]), is(() => {
    D.current = c || "hex", O(wn(D.current, A));
  }, [c]), /* @__PURE__ */ l.jsx(ec, {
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
        m && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(wv, {
          value: A,
          onChange: te,
          onChangeEnd: ({ s: de, v: ue }) => h?.(wn(D.current, {
            ...A,
            s: de,
            v: ue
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
            children: [/* @__PURE__ */ l.jsx(ff, {
              value: A.h,
              onChange: (de) => te({ h: de }),
              onChangeEnd: (de) => h?.(wn(D.current, {
                ...A,
                h: de
              })),
              size: v,
              focusable: C,
              "aria-label": x,
              onScrubStart: W,
              onScrubEnd: Q
            }), N && /* @__PURE__ */ l.jsx(uf, {
              value: A.a,
              onChange: (de) => te({ a: de }),
              onChangeEnd: (de) => {
                h?.(wn(D.current, {
                  ...A,
                  a: de
                }));
              },
              size: v,
              color: wn("hex", A),
              focusable: C,
              "aria-label": w,
              onScrubStart: W,
              onScrubEnd: Q
            })]
          }), N && /* @__PURE__ */ l.jsx(Pr, {
            color: P,
            radius: "sm",
            size: "var(--cp-preview-size)",
            ..._("preview")
          })]
        })] }),
        Array.isArray(j) && /* @__PURE__ */ l.jsx(xv, {
          data: j,
          swatchesPerRow: k,
          focusable: C,
          setValue: O,
          value: P,
          onChangeEnd: (de) => {
            const ue = wn(c, rr(de));
            M?.(ue), h?.(ue), H || V(rr(de));
          }
        })
      ]
    })
  });
});
nc.classes = tc;
nc.varsResolver = jv;
nc.displayName = "@mantine/core/ColorPicker";
function bk({ style: e, ...t }) {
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
var Vp = {
  eyeDropperIcon: "m_b077c2bc",
  eyeDropperButton: "m_66a028b5",
  colorPreview: "m_c5ccdcab",
  dropdown: "m_5ece2cd7"
};
const Hp = {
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
}, Sv = Ue((e, { size: t }) => ({
  eyeDropperIcon: { "--ci-eye-dropper-icon-size": Ge(t, "ci-eye-dropper-icon-size") },
  eyeDropperButton: { "--ci-button-size": Ge(t, "ci-button-size") },
  colorPreview: { "--ci-preview-size": Ge(t, "ci-preview-size") }
})), _a = be((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "ColorInput"
  ], Hp, e), { classNames: n, styles: o, unstyled: r, disallowInput: s, fixOnBlur: a, popoverProps: i, withPreview: c, withEyeDropper: d, eyeDropperIcon: u, closeOnColorSwatchClick: p, eyeDropperButtonProps: h, value: m, defaultValue: v, onChange: y, onChangeEnd: x, onClick: w, onFocus: C, onBlur: j, inputProps: k, format: E = "hex", wrapperProps: M, readOnly: L, withPicker: R, swatches: $, disabled: T, leftSection: B, rightSection: z, swatchesPerRow: _, fullWidth: D, ...q } = dj("ColorInput", Hp, e), F = Ve({
    name: "ColorInput",
    props: t,
    classes: Vp,
    classNames: n,
    styles: o,
    unstyled: r,
    rootSelector: "wrapper",
    vars: t.vars,
    varsResolver: Sv
  }), { resolvedClassNames: I, resolvedStyles: N } = Wl({
    classNames: n,
    styles: o,
    props: t
  }), [P, O] = g.useState(!1), [H, A] = g.useState(""), [V, W] = It({
    value: m,
    defaultValue: v,
    finalValue: "",
    onChange: y
  }), { supported: Q, open: te } = Cj(), de = /* @__PURE__ */ l.jsx(En, {
    ...h,
    ...F("eyeDropperButton", {
      className: h?.className,
      style: h?.style
    }),
    variant: "subtle",
    color: "gray",
    unstyled: r,
    onClick: () => te().then((X) => {
      if (X?.sRGBHex) {
        const ae = wn(E, rr(X.sRGBHex));
        W(ae), x?.(ae);
      }
    }).catch(() => {
    }),
    children: u || /* @__PURE__ */ l.jsx(bk, { ...F("eyeDropperIcon") })
  }), ue = (X) => {
    C?.(X), O(!0);
  }, $e = (X) => {
    a && W(H), j?.(X), O(!1);
  }, se = (X) => {
    w?.(X), O(!0);
  };
  return g.useEffect(() => {
    (Js(V) || V.trim() === "") && A(V);
  }, [V]), is(() => {
    Js(V) && W(wn(E, rr(V)));
  }, [E]), /* @__PURE__ */ l.jsx(dn.Wrapper, {
    ...M,
    classNames: I,
    styles: N,
    __staticSelector: "ColorInput",
    children: /* @__PURE__ */ l.jsxs(tn, {
      __staticSelector: "ColorInput",
      position: "bottom-start",
      offset: 5,
      opened: P,
      width: D ? "target" : void 0,
      ...i,
      classNames: I,
      styles: N,
      unstyled: r,
      withRoles: !1,
      disabled: L || R === !1 && (!Array.isArray($) || $.length === 0),
      children: [/* @__PURE__ */ l.jsx(tn.Target, { children: /* @__PURE__ */ l.jsx(dn, {
        autoComplete: "off",
        ...q,
        ...k,
        classNames: I,
        styles: N,
        disabled: T,
        __staticSelector: "ColorInput",
        onFocus: ue,
        onBlur: $e,
        onClick: se,
        spellCheck: !1,
        value: V,
        onChange: (X) => {
          const ae = X.currentTarget.value;
          W(ae), Js(ae) && x?.(wn(E, rr(ae)));
        },
        leftSection: B || (c ? /* @__PURE__ */ l.jsx(Pr, {
          color: Js(V) ? V : "#fff",
          size: "var(--ci-preview-size)",
          ...F("colorPreview")
        }) : null),
        readOnly: s || L,
        pointer: s,
        unstyled: r,
        rightSection: z || (d && !T && !L && Q ? de : null)
      }) }), /* @__PURE__ */ l.jsx(tn.Dropdown, {
        onMouseDown: (X) => X.preventDefault(),
        className: Vp.dropdown,
        children: /* @__PURE__ */ l.jsx(nc, {
          __staticSelector: "ColorInput",
          value: V,
          onChange: W,
          onChangeEnd: x,
          format: E,
          swatches: $,
          swatchesPerRow: _,
          withPicker: R,
          size: k.size,
          focusable: !1,
          unstyled: r,
          styles: N,
          classNames: I,
          onColorSwatchClick: () => p && O(!1),
          attributes: M.attributes,
          fullWidth: D
        })
      })]
    })
  });
});
_a.classes = sn.classes;
_a.varsResolver = Sv;
_a.displayName = "@mantine/core/ColorInput";
var kv = {
  root: "m_3eebeb36",
  label: "m_9e365f20"
};
const wk = { orientation: "horizontal" }, Cv = Ue((e, { color: t, variant: n, size: o }) => ({ root: {
  "--divider-color": t ? St(t, e) : void 0,
  "--divider-border-style": n,
  "--divider-size": Ge(o, "divider-size")
} })), oc = be((e) => {
  const t = ie("Divider", wk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, orientation: d, label: u, labelPosition: p, mod: h, attributes: m, ...v } = t, y = Ve({
    name: "Divider",
    classes: kv,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: m,
    vars: i,
    varsResolver: Cv
  });
  return /* @__PURE__ */ l.jsx(re, {
    mod: [{
      orientation: d,
      withLabel: !!u
    }, h],
    role: "separator",
    ...y("root"),
    ...v,
    children: u && /* @__PURE__ */ l.jsx(re, {
      component: "span",
      mod: { position: p },
      ...y("label"),
      children: u
    })
  });
});
oc.classes = kv;
oc.varsResolver = Cv;
oc.displayName = "@mantine/core/Divider";
const Ev = Xo((e) => {
  const { onChange: t, children: n, multiple: o, accept: r, name: s, form: a, resetRef: i, disabled: c, capture: d, inputProps: u, ref: p, ...h } = ie("FileButton", null, e), m = g.useRef(null), v = () => {
    !c && m.current?.click();
  }, y = (w) => {
    if (w.currentTarget.files === null) return t(o ? [] : null);
    t(o ? Array.from(w.currentTarget.files) : w.currentTarget.files[0] || null);
  };
  return km(i, () => {
    m.current && (m.current.value = "");
  }), /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx("input", {
    style: { display: "none" },
    type: "file",
    accept: r,
    multiple: o,
    onChange: y,
    ref: dt(p, m),
    name: s,
    form: a,
    capture: d,
    ...u
  }), n({
    onClick: v,
    ...h
  })] });
});
Ev.displayName = "@mantine/core/FileButton";
const xk = ({ value: e }) => /* @__PURE__ */ l.jsx("div", {
  style: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },
  children: Array.isArray(e) ? e.map((t) => t.name).join(", ") : e?.name
}), jk = {
  valueComponent: xk,
  size: "sm"
}, rc = Xo((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "FileInput"
  ], jk, e), { unstyled: n, vars: o, onChange: r, value: s, defaultValue: a, multiple: i, accept: c, name: d, form: u, valueComponent: p, clearable: h, clearSectionMode: m, clearButtonProps: v, readOnly: y, capture: x, fileInputProps: w, rightSection: C, size: j, placeholder: k, component: E, resetRef: M, classNames: L, styles: R, attributes: $, ...T } = t, B = g.useRef(null), { resolvedClassNames: z, resolvedStyles: _ } = Wl({
    classNames: L,
    styles: R,
    props: t
  }), [D, q] = It({
    value: s,
    defaultValue: a,
    onChange: r,
    finalValue: i ? [] : null
  }), F = Array.isArray(D) ? D.length !== 0 : D !== null, I = /* @__PURE__ */ l.jsx(Hl, {
    ...v,
    variant: "subtle",
    onClick: () => q(i ? [] : null),
    size: j,
    unstyled: n
  }), N = h && F && !y;
  return g.useEffect(() => {
    (Array.isArray(D) && D.length === 0 || D === null) && B.current?.();
  }, [D]), /* @__PURE__ */ l.jsx(Ev, {
    onChange: q,
    multiple: i,
    accept: c,
    name: d,
    form: u,
    resetRef: dt(B, M),
    disabled: y,
    capture: x,
    inputProps: w,
    children: (P) => /* @__PURE__ */ l.jsx(sn, {
      component: E || "button",
      rightSection: C,
      __clearSection: I,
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
      classNames: L,
      styles: R,
      attributes: $,
      children: F ? /* @__PURE__ */ l.jsx(p, { value: D }) : /* @__PURE__ */ l.jsx(dn.Placeholder, {
        __staticSelector: "FileInput",
        classNames: z,
        styles: _,
        attributes: $,
        children: k
      })
    })
  });
});
rc.classes = sn.classes;
rc.displayName = "@mantine/core/FileInput";
const Sk = [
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
], qp = {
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
function Wp(e) {
  Object.keys(qp).forEach((t) => {
    e.style.setProperty(t, qp[t], "important");
  });
}
function kk(e) {
  const t = window.getComputedStyle(e);
  if (t === null) return null;
  const n = {};
  for (const o of Sk) n[o] = t[o];
  return n.boxSizing === "" ? null : {
    sizingStyle: n,
    paddingSize: parseFloat(n.paddingBottom) + parseFloat(n.paddingTop),
    borderSize: parseFloat(n.borderBottomWidth) + parseFloat(n.borderTopWidth)
  };
}
let bt = null;
function Ck(e, t, n = 1, o = 1 / 0) {
  bt || (bt = document.createElement("textarea"), bt.setAttribute("tabindex", "-1"), bt.setAttribute("aria-hidden", "true"), bt.setAttribute("aria-label", "autosize measurement"), Wp(bt)), bt.parentNode === null && document.body.appendChild(bt);
  const { paddingSize: r, borderSize: s, sizingStyle: a } = e, { boxSizing: i } = a;
  Object.keys(a).forEach((h) => {
    bt.style[h] = a[h];
  }), Wp(bt), bt.value = t;
  let c = i === "border-box" ? bt.scrollHeight + s : bt.scrollHeight - r;
  bt.value = t, c = i === "border-box" ? bt.scrollHeight + s : bt.scrollHeight - r, bt.value = "x";
  const d = bt.scrollHeight - r;
  let u = d * n;
  i === "border-box" && (u = u + r + s), c = Math.max(u, c);
  let p = d * o;
  return i === "border-box" && (p = p + r + s), c = Math.min(p, c), [c, d];
}
function Ek({ maxRows: e, minRows: t, onChange: n, ref: o, ...r }) {
  const s = r.value !== void 0, a = g.useRef(null), i = dt(a, o), c = g.useRef(0), d = g.useRef(0), u = () => {
    const m = a.current;
    if (!m) return;
    const v = kk(m);
    if (!v) return;
    const [y] = Ck(v, m.value || m.placeholder || "x", t, e);
    c.current !== y && (c.current = y, m.style.setProperty("height", `${y}px`, "important"));
  }, p = g.useEffectEvent(u), h = (m) => {
    s || u(), n?.(m);
  };
  return g.useLayoutEffect(u), g.useEffect(() => {
    const m = () => u();
    return window.addEventListener("resize", m), () => window.removeEventListener("resize", m);
  }, []), g.useEffect(() => {
    const m = a.current;
    if (!m || typeof ResizeObserver > "u") return;
    d.current = m.offsetWidth;
    let v = 0;
    const y = new ResizeObserver(() => {
      a.current && a.current.offsetWidth !== d.current && (d.current = a.current.offsetWidth, cancelAnimationFrame(v), v = requestAnimationFrame(p));
    });
    return y.observe(m), () => {
      cancelAnimationFrame(v), y.disconnect();
    };
  }, []), g.useEffect(() => {
    const m = () => u();
    return document.fonts.addEventListener("loadingdone", m), () => document.fonts.removeEventListener("loadingdone", m);
  }, []), g.useEffect(() => {
    const m = (v) => {
      if (a.current?.form === v.target && !s) {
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
const mr = be((e) => {
  const { autosize: t, maxRows: n, minRows: o, __staticSelector: r, resize: s, bottomSection: a, bottomSectionProps: i, ...c } = ie([
    "Input",
    "InputWrapper",
    "Textarea"
  ], null, e), d = t && ig() !== "test", u = d ? {
    maxRows: n,
    minRows: o
  } : {};
  return /* @__PURE__ */ l.jsx(sn, {
    component: d ? Ek : "textarea",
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
mr.classes = sn.classes;
mr.displayName = "@mantine/core/Textarea";
const [Nk, As] = So("Modal component was not found in tree");
var Co = {
  root: "m_9df02822",
  content: "m_54c44539",
  inner: "m_1f958f16",
  header: "m_d0e2b9cd"
};
const sc = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalBody", null, e), i = As();
  return /* @__PURE__ */ l.jsx(Mg, {
    ...i.getStyles("body", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
sc.classes = Co;
sc.displayName = "@mantine/core/ModalBody";
const ac = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalCloseButton", null, e), i = As();
  return /* @__PURE__ */ l.jsx(Ag, {
    ...i.getStyles("close", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
ac.classes = Co;
ac.displayName = "@mantine/core/ModalCloseButton";
const ic = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, __hidden: i, ...c } = ie("ModalContent", null, e), d = As(), u = d.scrollAreaComponent || $S;
  return /* @__PURE__ */ l.jsx(Lg, {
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
      style: { maxHeight: d.fullScreen ? "100dvh" : `calc(100dvh - (${Qe(d.yOffset)} * 2))` },
      children: a
    })
  });
});
ic.classes = Co;
ic.displayName = "@mantine/core/ModalContent";
const lc = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalHeader", null, e), i = As();
  return /* @__PURE__ */ l.jsx($g, {
    ...i.getStyles("header", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
lc.classes = Co;
lc.displayName = "@mantine/core/ModalHeader";
const cc = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalOverlay", null, e), i = As();
  return /* @__PURE__ */ l.jsx(Dg, {
    ...i.getStyles("overlay", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
cc.classes = Co;
cc.displayName = "@mantine/core/ModalOverlay";
const Pk = {
  __staticSelector: "Modal",
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: Sr("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  yOffset: "5dvh"
}, Nv = Ue((e, { radius: t, size: n, yOffset: o, xOffset: r }) => ({ root: {
  "--modal-radius": t === void 0 ? void 0 : Bt(t),
  "--modal-size": Ge(n, "modal-size"),
  "--modal-y-offset": Qe(o),
  "--modal-x-offset": Qe(r)
} })), Ba = be((e) => {
  const t = ie("ModalRoot", Pk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, yOffset: c, scrollAreaComponent: d, radius: u, fullScreen: p, centered: h, xOffset: m, __staticSelector: v, attributes: y, ...x } = t, w = Ve({
    name: v,
    classes: Co,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i,
    varsResolver: Nv
  });
  return /* @__PURE__ */ l.jsx(Nk, {
    value: {
      yOffset: c,
      scrollAreaComponent: d,
      getStyles: w,
      fullScreen: p
    },
    children: /* @__PURE__ */ l.jsx(Ig, {
      ...w("root"),
      "data-full-screen": p || void 0,
      "data-centered": h || void 0,
      "data-offset-scrollbars": d === Un.Autosize || void 0,
      unstyled: a,
      ...x
    })
  });
});
Ba.classes = Co;
Ba.varsResolver = Nv;
Ba.displayName = "@mantine/core/ModalRoot";
const Pv = g.createContext(null);
function Tv({ children: e }) {
  const [t, n] = g.useState([]), [o, r] = g.useState(Sr("modal")), [s] = g.useState(() => /* @__PURE__ */ new WeakSet());
  return /* @__PURE__ */ l.jsx(Pv, {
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
Tv.displayName = "@mantine/core/ModalStack";
const dc = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalTitle", null, e), i = As();
  return /* @__PURE__ */ l.jsx(Og, {
    ...i.getStyles("title", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
dc.classes = Co;
dc.displayName = "@mantine/core/ModalTitle";
const Tk = {
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: Sr("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  withOverlay: !0,
  withCloseButton: !0
}, ut = be((e) => {
  const { title: t, withOverlay: n, overlayProps: o, withCloseButton: r, closeButtonProps: s, children: a, radius: i, opened: c, stackId: d, zIndex: u, ...p } = ie("Modal", Tk, e), h = g.use(Pv), m = !!t || r, v = h && d ? {
    closeOnEscape: h.currentId === d,
    trapFocus: h.currentId === d,
    zIndex: h.getZIndex(d),
    __handledEscapeEvents: h.handledEscapeEvents
  } : {}, y = n === !1 ? !1 : d && h ? h.currentId === d : c;
  return g.useEffect(() => {
    h && d && (c ? h.addModal(d, u || Sr("modal")) : h.removeModal(d));
  }, [
    c,
    d,
    u
  ]), /* @__PURE__ */ l.jsxs(Ba, {
    radius: i,
    opened: c,
    zIndex: h && d ? h.getZIndex(d) : u,
    ...p,
    ...v,
    children: [n && /* @__PURE__ */ l.jsx(cc, {
      visible: y,
      transitionProps: h && d ? { duration: 0 } : void 0,
      ...o
    }), /* @__PURE__ */ l.jsxs(ic, {
      radius: i,
      __hidden: h && d && c ? d !== h.currentId : !1,
      children: [m && /* @__PURE__ */ l.jsxs(lc, { children: [t && /* @__PURE__ */ l.jsx(dc, { children: t }), r && /* @__PURE__ */ l.jsx(ac, { ...s })] }), /* @__PURE__ */ l.jsx(sc, { children: a })]
    })]
  });
});
ut.classes = Co;
ut.displayName = "@mantine/core/Modal";
ut.Root = Ba;
ut.Overlay = cc;
ut.Content = ic;
ut.Body = sc;
ut.Header = lc;
ut.Title = dc;
ut.CloseButton = ac;
ut.Stack = Tv;
function Rk(e, t) {
  const n = t.trim().toLowerCase();
  if (n === "") return;
  const o = Object.values(e).filter((r) => !r.disabled && r.label.trim().toLowerCase() === n);
  return o.length === 1 ? o[0] : void 0;
}
function Ik(e) {
  return "group" in e;
}
function pf({ data: e }) {
  if (Ik(e)) {
    const r = e.items.map((s) => /* @__PURE__ */ l.jsx(pf, { data: s }, s.value));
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
pf.displayName = "@mantine/core/NativeSelectOption";
const Mk = {
  size: "sm",
  rightSectionPointerEvents: "none"
}, Ko = be((e) => {
  const { data: t, children: n, size: o, error: r, rightSection: s, unstyled: a, ...i } = ie([
    "Input",
    "InputWrapper",
    "NativeSelect"
  ], Mk, e), c = Ug(t).map((d, u) => /* @__PURE__ */ l.jsx(pf, { data: d }, u));
  return /* @__PURE__ */ l.jsx(sn, {
    component: "select",
    ...i,
    __staticSelector: "NativeSelect",
    size: o,
    pointer: !0,
    error: r,
    unstyled: a,
    rightSection: s || /* @__PURE__ */ l.jsx(Fa, {
      size: o,
      error: r,
      unstyled: a
    }),
    children: n || c
  });
});
Ko.classes = sn.classes;
Ko.displayName = "@mantine/core/NativeSelect";
function Rv(e, t) {
  var n = {};
  for (var o in e)
    Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
var cs;
(function(e) {
  e.event = "event", e.props = "prop";
})(cs || (cs = {}));
function Mo() {
}
function Ak(e) {
  var t, n = void 0;
  return function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t && o.length === t.length && o.every(function(s, a) {
      return s === t[a];
    }) || (t = o, n = e.apply(void 0, o)), n;
  };
}
function da(e) {
  return !!(e || "").match(/\d/);
}
function $o(e) {
  return e == null;
}
function Lk(e) {
  return typeof e == "number" && isNaN(e);
}
function Iv(e) {
  return $o(e) || Lk(e) || typeof e == "number" && !isFinite(e);
}
function Mv(e) {
  return e.replace(/[-[\]/{}()*+?.\\^$|]/g, "\\$&");
}
function $k(e) {
  switch (e) {
    case "lakh":
      return /(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g;
    case "wan":
      return /(\d)(?=(\d{4})+(?!\d))/g;
    default:
      return /(\d)(?=(\d{3})+(?!\d))/g;
  }
}
function Dk(e, t, n) {
  var o = $k(n), r = e.search(/[1-9]/);
  return r = r === -1 ? e.length : r, e.substring(0, r) + e.substring(r, e.length).replace(o, "$1" + t);
}
function Up(e) {
  var t = g.useRef(e);
  t.current = e;
  var n = g.useRef(function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t.current.apply(t, o);
  });
  return n.current;
}
function hf(e, t) {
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
function Ok(e) {
  if (!e)
    return e;
  var t = e[0] === "-";
  t && (e = e.substring(1, e.length));
  var n = e.split("."), o = n[0].replace(/^0+/, "") || "0", r = n[1] || "";
  return (t ? "-" : "") + o + (r ? "." + r : "");
}
function Av(e, t, n) {
  for (var o = "", r = n ? "0" : "", s = 0; s <= t - 1; s++)
    o += e[s] || r;
  return o;
}
function Kp(e, t) {
  return Array(t + 1).join(e);
}
function Lv(e) {
  var t = e + "", n = t[0] === "-" ? "-" : "";
  n && (t = t.substring(1));
  var o = t.split(/[eE]/g), r = o[0], s = o[1];
  if (s = Number(s), !s)
    return n + r;
  r = r.replace(".", "");
  var a = 1 + s, i = r.length;
  return a < 0 ? r = "0." + Kp("0", Math.abs(a)) + r : a >= i ? r = r + Kp("0", a - i) : r = (r.substring(0, a) || "0") + "." + r.substring(a), n + r;
}
function Gp(e, t, n) {
  if (["", "-"].indexOf(e) !== -1)
    return e;
  var o = (e.indexOf(".") !== -1 || n) && t, r = hf(e), s = r.beforeDecimal, a = r.afterDecimal, i = r.hasNegation, c = parseFloat("0." + (a || "0")), d = a.length <= t ? "0." + a : c.toFixed(t), u = d.split("."), p = s;
  s && Number(u[0]) && (p = s.split("").reverse().reduce(function(y, x, w) {
    return y.length > w ? (Number(y[0]) + Number(x)).toString() + y.substring(1, y.length) : x + y;
  }, u[0]));
  var h = Av(u[1] || "", t, n), m = i ? "-" : "", v = o ? "." : "";
  return "" + m + p + v + h;
}
function nr(e, t) {
  if (e.value = e.value, e !== null) {
    if (e.createTextRange) {
      var n = e.createTextRange();
      return n.move("character", t), n.select(), !0;
    }
    return e.selectionStart || e.selectionStart === 0 ? (e.focus(), e.setSelectionRange(t, t), !0) : (e.focus(), !1);
  }
}
var $v = Ak(function(e, t) {
  for (var n = 0, o = 0, r = e.length, s = t.length; e[n] === t[n] && n < r; )
    n++;
  for (; e[r - 1 - o] === t[s - 1 - o] && s - o > n && r - o > n; )
    o++;
  return {
    from: { start: n, end: r - o },
    to: { start: n, end: s - o }
  };
}), zk = function(e, t) {
  var n = Math.min(e.selectionStart, t);
  return {
    from: { start: n, end: e.selectionEnd },
    to: { start: n, end: t }
  };
};
function Fk(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function Gc(e) {
  return Math.max(e.selectionStart, e.selectionEnd);
}
function _k() {
  return typeof navigator < "u" && !(navigator.platform && /iPhone|iPod/.test(navigator.platform));
}
function Bk(e) {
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
function Vk(e) {
  var t = e.currentValue, n = e.formattedValue, o = e.currentValueIndex, r = e.formattedValueIndex;
  return t[o] === n[r];
}
function Hk(e, t, n, o, r, s, a) {
  a === void 0 && (a = Vk);
  var i = r.findIndex(function(k) {
    return k;
  }), c = e.slice(0, i);
  !t && !n.startsWith(c) && (t = c, n = c + n, o = o + c.length);
  for (var d = n.length, u = e.length, p = {}, h = new Array(d), m = 0; m < d; m++) {
    h[m] = -1;
    for (var v = 0, y = u; v < y; v++) {
      var x = a({
        currentValue: n,
        lastValue: t,
        formattedValue: e,
        currentValueIndex: m,
        formattedValueIndex: v
      });
      if (x && p[v] !== !0) {
        h[m] = v, p[v] = !0;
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
function Yp(e, t, n, o) {
  var r = e.length;
  if (t = Fk(t, 0, r), o === "left") {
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
function qk(e) {
  for (var t = Array.from({ length: e.length + 1 }).map(function() {
    return !0;
  }), n = 0, o = t.length; n < o; n++)
    t[n] = !!(da(e[n]) || da(e[n - 1]));
  return t;
}
function Dv(e, t, n, o, r, s) {
  s === void 0 && (s = Mo);
  var a = Up(function(v, y) {
    var x, w;
    return Iv(v) ? (w = "", x = "") : typeof v == "number" || y ? (w = typeof v == "number" ? Lv(v) : v, x = o(w)) : (w = r(v, void 0), x = o(w)), { formattedValue: x, numAsString: w };
  }), i = g.useState(function() {
    return a($o(e) ? t : e, n);
  }), c = i[0], d = i[1], u = Up(function(v, y) {
    v.formattedValue !== c.formattedValue && d({
      formattedValue: v.formattedValue,
      numAsString: v.value
    }), s(v, y);
  }), p = e, h = n;
  $o(e) && (p = c.numAsString, h = !0);
  var m = a(p, h);
  return g.useMemo(function() {
    d(m);
  }, [m.formattedValue]), g.useEffect(function() {
    if (!$o(t) && $o(e) && c.formattedValue !== "") {
      var v = parseFloat(c.numAsString);
      u({
        formattedValue: c.formattedValue,
        value: c.numAsString,
        floatValue: isNaN(v) ? void 0 : v
      }, { event: void 0, source: cs.props });
    }
  }, []), [c, u];
}
function Wk(e) {
  return e.replace(/[^0-9]/g, "");
}
function Uk(e) {
  return e;
}
function Kk(e) {
  var t = e.type;
  t === void 0 && (t = "text");
  var n = e.displayType;
  n === void 0 && (n = "input");
  var o = e.customInput, r = e.renderText, s = e.getInputRef, a = e.format;
  a === void 0 && (a = Uk);
  var i = e.removeFormatting;
  i === void 0 && (i = Wk);
  var c = e.defaultValue, d = e.valueIsNumericString, u = e.onValueChange, p = e.isAllowed, h = e.onChange;
  h === void 0 && (h = Mo);
  var m = e.onKeyDown;
  m === void 0 && (m = Mo);
  var v = e.onMouseUp;
  v === void 0 && (v = Mo);
  var y = e.onFocus;
  y === void 0 && (y = Mo);
  var x = e.onBlur;
  x === void 0 && (x = Mo);
  var w = e.value, C = e.getCaretBoundary;
  C === void 0 && (C = qk);
  var j = e.isValidInputCharacter;
  j === void 0 && (j = da);
  var k = e.isCharacterSame, E = Rv(e, ["type", "displayType", "customInput", "renderText", "getInputRef", "format", "removeFormatting", "defaultValue", "valueIsNumericString", "onValueChange", "isAllowed", "onChange", "onKeyDown", "onMouseUp", "onFocus", "onBlur", "value", "getCaretBoundary", "isValidInputCharacter", "isCharacterSame"]), M = Dv(w, c, !!d, a, i, u), L = M[0], R = L.formattedValue, $ = L.numAsString, T = M[1], B = g.useRef(), z = g.useRef({ formattedValue: R, numAsString: $ }), _ = function(K, J) {
    z.current = { formattedValue: K.formattedValue, numAsString: K.value }, T(K, J);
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
    K.selectionStart === 0 && K.selectionEnd === K.value.length || (nr(K, J), N.current.setCaretTimeout = setTimeout(function() {
      K.value === fe && K.selectionStart !== J && nr(K, J);
    }, 0));
  }, A = function(K, J, fe) {
    return Yp(K, J, C(K), fe);
  }, V = function(K, J, fe) {
    var Te = C(J), Re = Hk(J, R, K, fe, Te, j, k);
    return Re = Yp(J, Re, Te), Re;
  }, W = function(K) {
    var J = K.formattedValue;
    J === void 0 && (J = "");
    var fe = K.input, Te = K.source, Re = K.event, me = K.numAsString, je;
    if (fe) {
      var it = K.inputValue || fe.value, Se = Gc(fe);
      fe.value = J, je = V(it, J, Se), je !== void 0 && H(fe, je, J);
    }
    J !== R && _(O(J, me), { event: Re, source: Te });
  };
  g.useEffect(function() {
    var K = z.current, J = K.formattedValue, fe = K.numAsString;
    (R !== J || $ !== fe) && _(O(R, $), {
      event: void 0,
      source: cs.props
    });
  }, [R, $]);
  var Q = I.current ? Gc(I.current) : void 0, te = typeof window < "u" ? g.useLayoutEffect : g.useEffect;
  te(function() {
    var K = I.current;
    if (R !== z.current.formattedValue && K) {
      var J = V(z.current.formattedValue, R, Q);
      K.value = R, H(K, J, R);
    }
  }, [R]);
  var de = function(K, J, fe) {
    var Te = J.target, Re = B.current ? zk(B.current, Te.selectionEnd) : $v(R, K), me = Object.assign(Object.assign({}, Re), { lastValue: R }), je = i(K, me), it = P(je);
    if (je = i(it, void 0), p && !p(O(it, je))) {
      var Se = J.target, xe = Gc(Se), lt = V(K, R, xe);
      return Se.value = R, H(Se, lt, R), !1;
    }
    return W({
      formattedValue: it,
      numAsString: je,
      inputValue: K,
      event: J,
      source: fe,
      input: J.target
    }), !0;
  }, ue = function(K, J) {
    J === void 0 && (J = 0);
    var fe = K.selectionStart, Te = K.selectionEnd;
    B.current = { selectionStart: fe, selectionEnd: Te + J };
  }, $e = function(K) {
    var J = K.target, fe = J.value, Te = de(fe, K, cs.event);
    Te && h(K), B.current = void 0;
  }, se = function(K) {
    var J = K.target, fe = K.key, Te = J.selectionStart, Re = J.selectionEnd, me = J.value;
    me === void 0 && (me = "");
    var je;
    fe === "ArrowLeft" || fe === "Backspace" ? je = Math.max(Te - 1, 0) : fe === "ArrowRight" ? je = Math.min(Te + 1, me.length) : fe === "Delete" && (je = Te);
    var it = 0;
    fe === "Delete" && Te === Re && (it = 1);
    var Se = fe === "ArrowLeft" || fe === "ArrowRight";
    if (je === void 0 || Te !== Re && !Se) {
      m(K), ue(J, it);
      return;
    }
    var xe = je;
    if (Se) {
      var lt = fe === "ArrowLeft" ? "left" : "right";
      xe = A(me, je, lt), xe !== je && K.preventDefault();
    } else fe === "Delete" && !j(me[je]) ? xe = A(me, je, "right") : fe === "Backspace" && !j(me[je]) && (xe = A(me, je, "left"));
    xe !== je && H(J, xe, me), m(K), ue(J, it);
  }, X = function(K) {
    var J = K.target, fe = function() {
      var Te = J.selectionStart, Re = J.selectionEnd, me = J.value;
      if (me === void 0 && (me = ""), Te === Re) {
        var je = A(me, Te);
        je !== Te && H(J, je, me);
      }
    };
    fe(), requestAnimationFrame(function() {
      fe();
    }), v(K), ue(J);
  }, ae = function(K) {
    K.persist && K.persist();
    var J = K.target, fe = K.currentTarget;
    I.current = J, N.current.focusTimeout = setTimeout(function() {
      var Te = J.selectionStart, Re = J.selectionEnd, me = J.value;
      me === void 0 && (me = "");
      var je = A(me, Te);
      je !== Te && !(Te === 0 && Re === me.length) && H(J, je, me), y(Object.assign(Object.assign({}, K), { currentTarget: fe }));
    }, 0);
  }, pe = function(K) {
    I.current = null, clearTimeout(N.current.focusTimeout), clearTimeout(N.current.setCaretTimeout), x(K);
  }, Ne = q && _k() ? "numeric" : void 0, ne = Object.assign({ inputMode: Ne }, E, {
    type: t,
    value: R,
    onChange: $e,
    onKeyDown: se,
    onMouseUp: X,
    onFocus: ae,
    onBlur: pe
  });
  if (n === "text")
    return r ? Wr.createElement(Wr.Fragment, null, r(R, E) || null) : Wr.createElement("span", Object.assign({}, E, { ref: s }), R);
  if (o) {
    var Y = o;
    return Wr.createElement(Y, Object.assign({}, ne, { ref: s }));
  }
  return Wr.createElement("input", Object.assign({}, ne, { ref: s }));
}
function Xp(e, t) {
  var n = t.decimalScale, o = t.fixedDecimalScale, r = t.prefix;
  r === void 0 && (r = "");
  var s = t.suffix;
  s === void 0 && (s = "");
  var a = t.allowNegative, i = t.thousandsGroupStyle;
  if (i === void 0 && (i = "thousand"), e === "" || e === "-")
    return e;
  var c = uc(t), d = c.thousandSeparator, u = c.decimalSeparator, p = n !== 0 && e.indexOf(".") !== -1 || n && o, h = hf(e, a), m = h.beforeDecimal, v = h.afterDecimal, y = h.addNegation;
  return n !== void 0 && (v = Av(v, n, !!o)), d && (m = Dk(m, d, i)), r && (m = r + m), s && (v = v + s), y && (m = "-" + m), e = m + (p && u || "") + v, e;
}
function uc(e) {
  var t = e.decimalSeparator;
  t === void 0 && (t = ".");
  var n = e.thousandSeparator, o = e.allowedDecimalSeparators;
  return n === !0 && (n = ","), o || (o = [t, "."]), {
    decimalSeparator: t,
    thousandSeparator: n,
    allowedDecimalSeparators: o
  };
}
function Gk(e, t) {
  e === void 0 && (e = "");
  var n = new RegExp("(-)"), o = new RegExp("(-)(.)*(-)"), r = n.test(e), s = o.test(e);
  return e = e.replace(/-/g, ""), r && !s && t && (e = "-" + e), e;
}
function Yk(e, t) {
  return new RegExp("(^-)|[0-9]|" + Mv(e), "g");
}
function Xk(e, t, n) {
  return e === "" ? !0 : !t?.match(/\d/) && !n?.match(/\d/) && typeof e == "string" && !isNaN(Number(e));
}
function Jk(e, t, n) {
  var o;
  t === void 0 && (t = Bk(e));
  var r = n.allowNegative, s = n.prefix;
  s === void 0 && (s = "");
  var a = n.suffix;
  a === void 0 && (a = "");
  var i = n.decimalScale, c = t.from, d = t.to, u = d.start, p = d.end, h = uc(n), m = h.allowedDecimalSeparators, v = h.decimalSeparator, y = e[p] === v;
  if (da(e) && (e === s || e === a) && t.lastValue === "")
    return e;
  if (p - u === 1 && m.indexOf(e[u]) !== -1) {
    var x = i === 0 ? "" : v;
    e = e.substring(0, u) + x + e.substring(u + 1, e.length);
  }
  var w = function(I, N, P) {
    var O = !1, H = !1;
    s.startsWith("-") ? O = !1 : I.startsWith("--") ? (O = !1, H = !0) : a.startsWith("-") && I.length === a.length ? O = !1 : I[0] === "-" && (O = !0);
    var A = O ? 1 : 0;
    return H && (A = 2), A && (I = I.substring(A), N -= A, P -= A), { value: I, start: N, end: P, hasNegation: O };
  }, C = w(e, u, p), j = C.hasNegation;
  o = C, e = o.value, u = o.start, p = o.end;
  var k = w(t.lastValue, c.start, c.end), E = k.start, M = k.end, L = k.value, R = e.substring(u, p);
  e.length && L.length && (E > L.length - a.length || M < s.length) && !(R && a.startsWith(R)) && (e = L);
  var $ = 0;
  e.startsWith(s) ? $ += s.length : u < s.length && ($ = u), e = e.substring($), p -= $;
  var T = e.length, B = e.length - a.length;
  e.endsWith(a) ? T = B : (p > B || p > e.length - a.length) && (T = p), e = e.substring(0, T), e = Gk(j ? "-" + e : e, r), e = (e.match(Yk(v)) || []).join("");
  var z = e.indexOf(v);
  e = e.replace(new RegExp(Mv(v), "g"), function(I, N) {
    return N === z ? "." : "";
  });
  var _ = hf(e, r), D = _.beforeDecimal, q = _.afterDecimal, F = _.addNegation;
  return d.end - d.start < c.end - c.start && D === "" && y && !parseFloat(q) && (e = F ? "-" : ""), e;
}
function Zk(e, t) {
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
function Qk(e) {
  var t = uc(e), n = t.thousandSeparator, o = t.decimalSeparator, r = e.prefix;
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
function eC(e) {
  e = Qk(e), e.decimalSeparator, e.allowedDecimalSeparators, e.thousandsGroupStyle;
  var t = e.suffix, n = e.allowNegative, o = e.allowLeadingZeros, r = e.onKeyDown;
  r === void 0 && (r = Mo);
  var s = e.onBlur;
  s === void 0 && (s = Mo);
  var a = e.thousandSeparator, i = e.decimalScale, c = e.fixedDecimalScale, d = e.prefix;
  d === void 0 && (d = "");
  var u = e.defaultValue, p = e.value, h = e.valueIsNumericString, m = e.onValueChange, v = Rv(e, ["decimalSeparator", "allowedDecimalSeparators", "thousandsGroupStyle", "suffix", "allowNegative", "allowLeadingZeros", "onKeyDown", "onBlur", "thousandSeparator", "decimalScale", "fixedDecimalScale", "prefix", "defaultValue", "value", "valueIsNumericString", "onValueChange"]), y = uc(e), x = y.decimalSeparator, w = y.allowedDecimalSeparators, C = function(F) {
    return Xp(F, e);
  }, j = function(F, I) {
    return Jk(F, I, e);
  }, k = $o(p) ? u : p, E = h ?? Xk(k, d, t);
  $o(p) ? $o(u) || (E = E || typeof u == "number") : E = E || typeof p == "number";
  var M = function(F) {
    return Iv(F) ? F : (typeof F == "number" && (F = Lv(F)), E && typeof i == "number" ? Gp(F, i, !!c) : F);
  }, L = Dv(M(p), M(u), !!E, C, j, m), R = L[0], $ = R.numAsString, T = R.formattedValue, B = L[1], z = function(F) {
    var I = F.target, N = F.key, P = I.selectionStart, O = I.selectionEnd, H = I.value;
    if (H === void 0 && (H = ""), (N === "Backspace" || N === "Delete") && O < d.length && H !== "-") {
      F.preventDefault();
      return;
    }
    if (P !== O) {
      r(F);
      return;
    }
    N === "Backspace" && H[0] === "-" && P === d.length + 1 && n && nr(I, 1), i && c && (N === "Backspace" && H[P - 1] === x ? (nr(I, P - 1), F.preventDefault()) : N === "Delete" && H[P] === x && F.preventDefault()), w?.includes(N) && H[P] === x && nr(I, P + 1);
    var A = a === !0 ? "," : a;
    N === "Backspace" && H[P - 1] === A && nr(I, P - 1), N === "Delete" && H[P] === A && nr(I, P + 1), r(F);
  }, _ = function(F) {
    var I = $;
    if (I.match(/\d/g) || (I = ""), o || (I = Ok(I)), c && i && (I = Gp(I, i, c)), I !== $) {
      var N = Xp(I, e);
      B({
        formattedValue: N,
        value: I,
        floatValue: parseFloat(I)
      }, {
        event: F,
        source: cs.event
      });
    }
    s(F);
  }, D = function(F) {
    return F === x ? !0 : da(F);
  }, q = function(F) {
    var I = F.currentValue, N = F.lastValue, P = F.formattedValue, O = F.currentValueIndex, H = F.formattedValueIndex, A = I[O], V = P[H], W = $v(N, I), Q = W.to, te = function(de) {
      return j(de).indexOf(".") + d.length;
    };
    return p === 0 && c && i && I[Q.start] === x && te(I) < O && te(P) > H ? !1 : O >= Q.start && O < Q.end && w && w.includes(A) && V === x ? !0 : A === V;
  };
  return Object.assign(Object.assign({}, v), {
    value: T,
    valueIsNumericString: !1,
    isValidInputCharacter: D,
    isCharacterSame: q,
    onValueChange: B,
    format: C,
    removeFormatting: j,
    getCaretBoundary: function(F) {
      return Zk(F, e);
    },
    onKeyDown: z,
    onBlur: _
  });
}
function tC(e) {
  var t = eC(e);
  return Wr.createElement(Kk, Object.assign({}, t));
}
function Jp(e, t) {
  return /\d/.test(e) || e === t;
}
function nC(e, t, n, o) {
  let r = 0;
  for (let s = 0; s < t && s < e.length; s += 1) Jp(e[s], o) && (r += 1);
  if (r === 0) return Math.min(t, n.length);
  for (let s = 0; s < n.length; s += 1) if (Jp(n[s], o) && (r -= 1, r === 0))
    return s + 1;
  return n.length;
}
function oC(e, t) {
  let n = 0;
  for (; t + n < e.length && /\d/.test(e[t + n]); ) n += 1;
  return n;
}
function rC(e, { decimalSeparator: t, thousandSeparator: n, allowedDecimalSeparators: o, thousandsGroupStyle: r }) {
  const s = new Set([...o, t].filter((m) => m.length === 1)), a = e.split(""), i = a.reduce((m, v, y) => (s.has(v) && m.push(y), m), []);
  if (i.length === 0) return e;
  const c = i[i.length - 1], d = a[c], u = i.filter((m) => a[m] === d).length, p = r === "wan" ? 4 : 3;
  let h = -1;
  return u === 1 && (d === t ? h = c : d === n ? h = oC(e, c + 1) === p ? -1 : c : h = c), a.map((m, v) => v === h ? t : s.has(m) && m !== n ? "" : m).join("");
}
function Zp({ direction: e, style: t, ...n }) {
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
var Ld = {
  root: "m_e2f5cd4e",
  controls: "m_95e17d22",
  control: "m_80b4b171"
};
const sC = /^(0\.0*|-0(\.0*)?)$/, Qp = /^-?0\d+(\.\d+)?\.?$/, aC = /\.\d*0$/, Ov = /^-?\d+\.$/;
function $d(e) {
  return typeof e == "string" && e !== "" && !Number.isNaN(Number(e));
}
function Yc(e) {
  return typeof e == "bigint";
}
function Xc(e) {
  return typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : e === "" || $d(e) && Number(e) < Number.MAX_SAFE_INTEGER;
}
function zv(e, t) {
  return e === "" || e === "-" || !t && e.startsWith("-") ? !1 : /^-?\d+$/.test(e);
}
function Jc(e, t) {
  return typeof e == "bigint" ? !0 : e === "" || zv(e, t);
}
function Zs(e) {
  if (!/^-?\d+$/.test(e)) return null;
  try {
    return BigInt(e);
  } catch {
    return null;
  }
}
function di(e) {
  if (typeof e == "bigint") return e;
  if (typeof e == "number" && Number.isFinite(e) && Number.isInteger(e)) return BigInt(e);
}
function Mi(e, t, n) {
  return t !== void 0 && e < t ? t : n !== void 0 && e > n ? n : e;
}
function iC(e) {
  return e.toString().replace(".", "").length;
}
function lC(e, t) {
  return (typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : !Number.isNaN(Number(e))) && !Number.isNaN(e) && iC(t) < 14 && t !== "";
}
function cC(e, t, n) {
  return e === void 0 ? !0 : (t === void 0 || e >= t) && (n === void 0 || e <= n);
}
const Zc = {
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
}, Fv = Ue((e, { size: t }) => ({ controls: { "--ni-chevron-size": Ge(t, "ni-chevron-size") } }));
function eh(e, t) {
  return t ? `${e}.` : e;
}
function dC(e, t) {
  const n = Ov.test(e), o = t.trim ? e.replace(/^0+(?=\d)/, "") : e, r = parseFloat(o);
  if (Number.isNaN(r)) return o;
  if (!t.clamp) return t.trim ? eh(r, n) : e;
  const s = r > Number.MAX_SAFE_INTEGER && t.max !== void 0 ? t.max : Fo(r, t.min, t.max);
  return !t.trim && s === r ? e : eh(s, n);
}
function uC(e, t) {
  if (e === "" || e === "-") return e;
  const n = Zs(e);
  return n === null ? e : t.clampBehavior === "blur" ? Mi(n, t.min, t.max) : n;
}
const ds = Xo((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "NumberInput"
  ], Zc, e), { className: n, classNames: o, styles: r, unstyled: s, vars: a, onChange: i, onValueChange: c, value: d, defaultValue: u, max: p, min: h, step: m, hideControls: v, rightSection: y, isAllowed: x, clampBehavior: w, onBlur: C, allowDecimal: j, decimalScale: k, onKeyDown: E, onKeyDownCapture: M, handlersRef: L, startValue: R, disabled: $, rightSectionPointerEvents: T, allowNegative: B, readOnly: z, size: _, rightSectionWidth: D, stepHoldInterval: q, stepHoldDelay: F, allowLeadingZeros: I, withKeyboardEvents: N, trimLeadingZeroesOnBlur: P, allowedDecimalSeparators: O, selectAllOnFocus: H, onMinReached: A, onMaxReached: V, onFocus: W, attributes: Q, ref: te, ...de } = t, ue = B ?? !0, $e = I ?? !0, se = Ve({
    name: "NumberInput",
    classes: Ld,
    props: t,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: Q,
    vars: a,
    varsResolver: Fv
  }), { resolvedClassNames: X, resolvedStyles: ae } = Wl({
    classNames: o,
    styles: r,
    props: t
  }), pe = g.useRef(Yc(d) || Yc(u) ? "bigint" : "number");
  Yc(d) ? pe.current = "bigint" : typeof d == "number" && (pe.current = "number");
  const Ne = pe.current === "bigint", [ne, Y] = It({
    value: d,
    defaultValue: u,
    finalValue: "",
    onChange: i
  }), K = F !== void 0 && q !== void 0, J = g.useRef(null), fe = g.useRef(null), Te = g.useRef(0), Re = typeof h == "number" ? h : void 0, me = typeof p == "number" ? p : void 0, je = typeof m == "number" ? m : Zc.step, it = typeof R == "number" ? R : Zc.startValue, Se = di(h), xe = di(p), lt = di(m) ?? BigInt(1), Oe = di(R) ?? BigInt(0), vn = (oe) => !zv(oe, ue) || $e && Qp.test(oe) ? oe : Zs(oe) ?? oe, Gn = (oe) => {
    const ve = Number(oe);
    return Number.isSafeInteger(ve) ? ve : void 0;
  }, Ie = (oe, ve) => {
    ve.source === "event" && Y(Ne ? vn(oe.value) : lC(oe.floatValue, oe.value) && !sC.test(oe.value) && !($e && Qp.test(oe.value)) && !aC.test(oe.value) && !Ov.test(oe.value) ? oe.floatValue : oe.value), c?.(oe, ve);
  }, Ke = (oe) => {
    const ve = String(oe).match(/(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/);
    return ve ? Math.max(0, (ve[1] ? ve[1].length : 0) - (ve[2] ? +ve[2] : 0)) : 0;
  }, gt = (oe) => {
    J.current && typeof oe < "u" && J.current.setSelectionRange(oe, oe);
  }, Eo = g.useRef(jd);
  Eo.current = () => {
    if (Ne) {
      if (!Jc(ne, ue)) return;
      let tt;
      const nt = ne;
      if (typeof nt == "bigint") {
        const yt = nt + lt;
        xe !== void 0 && yt > xe && V?.(), tt = xe !== void 0 && yt > xe ? xe : yt;
      } else if (typeof nt == "string" && nt !== "") {
        const yt = Zs(nt);
        if (yt === null) return;
        const An = yt + lt;
        xe !== void 0 && An > xe && V?.(), tt = xe !== void 0 && An > xe ? xe : An;
      } else tt = Mi(Oe, Se, xe);
      const pt = tt.toString();
      Y(tt), c?.({
        floatValue: Gn(tt),
        formattedValue: pt,
        value: pt
      }, { source: "increment" }), setTimeout(() => gt(J.current?.value.length), 0);
      return;
    }
    if (!Xc(ne)) return;
    let oe;
    const ve = Ke(ne), Jn = Ke(je), Po = Math.max(ve, Jn), Lt = 10 ** Po;
    if (!$d(ne) && (typeof ne != "number" || Number.isNaN(ne))) oe = Fo(it, Re, me);
    else if (me !== void 0) {
      const tt = (Math.round(Number(ne) * Lt) + Math.round(je * Lt)) / Lt;
      tt > me && V?.(), oe = tt <= me ? tt : me;
    } else oe = (Math.round(Number(ne) * Lt) + Math.round(je * Lt)) / Lt;
    const vt = oe.toFixed(Po);
    Y(parseFloat(vt)), c?.({
      floatValue: parseFloat(vt),
      formattedValue: vt,
      value: vt
    }, { source: "increment" }), setTimeout(() => gt(J.current?.value.length), 0);
  };
  const Yn = g.useRef(jd);
  Yn.current = () => {
    if (Ne) {
      if (!Jc(ne, ue)) return;
      let nt;
      const pt = Se !== void 0 ? Se : ue ? void 0 : BigInt(0), yt = ne;
      if (typeof yt == "bigint") {
        const Ln = yt - lt;
        pt !== void 0 && Ln < pt && A?.(), nt = pt !== void 0 && Ln < pt ? pt : Ln;
      } else if (typeof yt == "string" && yt !== "") {
        const Ln = Zs(yt);
        if (Ln === null) return;
        const To = Ln - lt;
        pt !== void 0 && To < pt && A?.(), nt = pt !== void 0 && To < pt ? pt : To;
      } else nt = Mi(Oe, pt, xe);
      const An = nt.toString();
      Y(nt), c?.({
        floatValue: Gn(nt),
        formattedValue: An,
        value: An
      }, { source: "decrement" }), setTimeout(() => gt(J.current?.value.length), 0);
      return;
    }
    if (!Xc(ne)) return;
    let oe;
    const ve = Re !== void 0 ? Re : ue ? Number.MIN_SAFE_INTEGER : 0, Jn = Ke(ne), Po = Ke(je), Lt = Math.max(Jn, Po), vt = 10 ** Lt;
    if (!$d(ne) && typeof ne != "number" || Number.isNaN(ne)) oe = Fo(it, ve, me);
    else {
      const nt = (Math.round(Number(ne) * vt) - Math.round(je * vt)) / vt;
      ve !== void 0 && nt < ve && A?.(), oe = ve !== void 0 && nt < ve ? ve : nt;
    }
    const tt = oe.toFixed(Lt);
    Y(parseFloat(tt)), c?.({
      floatValue: parseFloat(tt),
      formattedValue: tt,
      value: tt
    }, { source: "decrement" }), setTimeout(() => gt(J.current?.value.length), 0);
  };
  const ft = (oe) => {
    const ve = oe.clipboardData.getData("text"), Jn = de.decimalSeparator || ".", Po = de.thousandSeparator === !0 ? "," : de.thousandSeparator === !1 ? void 0 : de.thousandSeparator, Lt = rC(ve, {
      decimalSeparator: Jn,
      thousandSeparator: Po,
      allowedDecimalSeparators: O || [".", ","],
      thousandsGroupStyle: de.thousandsGroupStyle
    });
    if (Lt !== ve) {
      oe.preventDefault();
      const vt = J.current;
      if (vt) {
        const tt = vt.selectionStart ?? 0, nt = vt.selectionEnd ?? 0, pt = vt.value, yt = pt.substring(0, tt) + Lt + pt.substring(nt);
        Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set?.call(vt, yt), vt.dispatchEvent(new Event("change", { bubbles: !0 }));
        const An = tt + Lt.length;
        setTimeout(() => gt(nC(yt, An, vt.value, Jn)), 0);
      }
    }
    de.onPaste?.(oe);
  }, Gt = (oe) => {
    E?.(oe), !(z || !N) && (oe.key === "ArrowUp" && (oe.preventDefault(), Eo.current?.()), oe.key === "ArrowDown" && (oe.preventDefault(), Yn.current?.()));
  }, No = (oe) => {
    if (M?.(oe), oe.key === "Backspace") {
      const ve = J.current;
      ve && ve.selectionStart === 0 && ve.selectionStart === ve.selectionEnd && (oe.preventDefault(), window.setTimeout(() => gt(0), 0));
    }
  }, Xn = (oe) => {
    H && window.setTimeout(() => J.current?.select(), 0), W?.(oe);
  }, Qo = (oe) => {
    let ve = ne;
    Ne ? (w === "blur" && typeof ve == "bigint" && (ve = Mi(ve, Se, xe)), P && typeof ve == "string" && (ve = uC(ve, {
      min: Se,
      max: xe,
      clampBehavior: w
    }))) : typeof ve == "number" ? w === "blur" && (ve = Fo(ve, Re, me)) : typeof ve == "string" && (ve = dC(ve, {
      min: Re,
      max: me,
      trim: !!P && Ke(ve) < 15,
      clamp: w === "blur"
    })), ne !== ve && Y(ve), C?.(oe);
  };
  km(L, {
    increment: Eo.current,
    decrement: Yn.current
  });
  const Dr = (oe) => {
    oe ? Eo.current?.() : Yn.current?.(), Te.current += 1;
  }, Ae = (oe) => {
    if (Dr(oe), K) {
      const ve = typeof q == "number" ? q : q(Te.current);
      fe.current = window.setTimeout(() => Ae(oe), ve);
    }
  }, Ze = (oe, ve) => {
    oe.preventDefault(), J.current?.focus(), Dr(ve), K && (fe.current = window.setTimeout(() => Ae(ve), F));
  }, yn = () => {
    fe.current && window.clearTimeout(fe.current), fe.current = null, Te.current = 0;
  }, ri = /* @__PURE__ */ l.jsxs("div", {
    ...se("controls"),
    children: [/* @__PURE__ */ l.jsx(Vn, {
      ...se("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: $ || typeof ne == "number" && me !== void 0 && ne >= me || typeof ne == "bigint" && xe !== void 0 && ne >= xe,
      mod: { direction: "up" },
      onMouseDown: (oe) => oe.preventDefault(),
      onPointerDown: (oe) => {
        Ze(oe, !0);
      },
      onPointerUp: yn,
      onPointerLeave: yn,
      children: /* @__PURE__ */ l.jsx(Zp, { direction: "up" })
    }), /* @__PURE__ */ l.jsx(Vn, {
      ...se("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: $ || typeof ne == "number" && Re !== void 0 && ne <= Re || typeof ne == "bigint" && Se !== void 0 && ne <= Se,
      mod: { direction: "down" },
      onMouseDown: (oe) => oe.preventDefault(),
      onPointerDown: (oe) => {
        Ze(oe, !1);
      },
      onPointerUp: yn,
      onPointerLeave: yn,
      children: /* @__PURE__ */ l.jsx(Zp, { direction: "down" })
    })]
  });
  return /* @__PURE__ */ l.jsx(sn, {
    component: tC,
    allowNegative: B,
    className: go(Ld.root, n),
    size: _,
    ...de,
    inputMode: Ne ? "numeric" : "decimal",
    readOnly: z,
    disabled: $,
    value: typeof ne == "bigint" ? ne.toString() : ne,
    getInputRef: dt(te, J),
    onValueChange: Ie,
    rightSection: v || z || !(Ne ? Jc(ne, ue) : Xc(ne)) ? y : y || ri,
    classNames: X,
    styles: ae,
    unstyled: s,
    __staticSelector: "NumberInput",
    decimalScale: Ne ? 0 : j ? k : 0,
    onPaste: ft,
    onFocus: Xn,
    onKeyDown: Gt,
    onKeyDownCapture: No,
    rightSectionPointerEvents: T ?? ($ ? "none" : void 0),
    rightSectionWidth: D ?? `var(--ni-right-section-width-${_ || "sm"})`,
    allowLeadingZeros: I,
    allowedDecimalSeparators: O,
    onBlur: Qo,
    attributes: Q,
    isAllowed: (oe) => {
      if (!(!x || x(oe))) return !1;
      if (w !== "strict") return !0;
      if (!Ne) return cC(oe.floatValue, Re, me);
      if (oe.value === "" || oe.value === "-") return !0;
      const ve = Zs(oe.value);
      return ve === null ? !0 : (Se === void 0 || ve >= Se) && (xe === void 0 || ve <= xe);
    }
  });
});
ds.classes = {
  ...sn.classes,
  ...Ld
};
ds.varsResolver = Fv;
ds.displayName = "@mantine/core/NumberInput";
const mf = g.createContext(null), gf = Xo(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, name: i, readOnly: c, disabled: d, ...u } = ie("RadioGroup", null, e), p = hn(i), [h, m] = It({
    value: t,
    defaultValue: n,
    finalValue: "",
    onChange: o
  }), v = (y) => !c && m(typeof y == "string" ? y : y.currentTarget.value);
  return /* @__PURE__ */ l.jsx(mf, {
    value: {
      value: h,
      onChange: v,
      size: r,
      name: p,
      disabled: d
    },
    children: /* @__PURE__ */ l.jsx(dn.Wrapper, {
      size: r,
      ...s,
      ...u,
      labelElement: "div",
      __staticSelector: "RadioGroup",
      children: /* @__PURE__ */ l.jsx(tv, {
        role: "radiogroup",
        children: a
      })
    })
  });
}));
gf.classes = dn.Wrapper.classes;
gf.displayName = "@mantine/core/RadioGroup";
var _v = { card: "m_9dc8ae12" };
const Bv = g.createContext(null), fC = { withBorder: !0 }, Vv = Ue((e, { radius: t }) => ({ card: { "--card-radius": Bt(t) } })), fc = be((e) => {
  const t = ie("RadioCard", fC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: c, mod: d, withBorder: u, value: p, onClick: h, name: m, onKeyDown: v, attributes: y, ...x } = t, w = Ve({
    name: "RadioCard",
    classes: _v,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i,
    varsResolver: Vv,
    rootSelector: "card"
  }), { dir: C } = $l(), j = g.use(mf), k = typeof c == "boolean" ? c : j?.value === p || !1, E = m || j?.name, M = (L) => {
    if (v?.(L), !!E && [
      "ArrowDown",
      "ArrowUp",
      "ArrowLeft",
      "ArrowRight"
    ].includes(L.nativeEvent.code)) {
      L.preventDefault();
      const R = Array.from(document.querySelectorAll(`[role="radio"][name="${E}"]`)), $ = R.findIndex((z) => z === L.target), T = $ + 1 >= R.length ? 0 : $ + 1, B = $ - 1 < 0 ? R.length - 1 : $ - 1;
      L.nativeEvent.code === "ArrowDown" && (R[T].focus(), R[T].click()), L.nativeEvent.code === "ArrowUp" && (R[B].focus(), R[B].click()), L.nativeEvent.code === "ArrowLeft" && (R[C === "ltr" ? B : T].focus(), R[C === "ltr" ? B : T].click()), L.nativeEvent.code === "ArrowRight" && (R[C === "ltr" ? T : B].focus(), R[C === "ltr" ? T : B].click());
    }
  };
  return /* @__PURE__ */ l.jsx(Bv, {
    value: { checked: k },
    children: /* @__PURE__ */ l.jsx(Vn, {
      mod: [{
        "with-border": u,
        checked: k
      }, d],
      ...w("card"),
      ...x,
      role: "radio",
      "aria-checked": k,
      name: E,
      onClick: (L) => {
        h?.(L), j?.onChange(p || "");
      },
      onKeyDown: M
    })
  });
});
fc.displayName = "@mantine/core/RadioCard";
fc.classes = _v;
fc.varsResolver = Vv;
var Hv = {
  indicator: "m_717d7ff6",
  icon: "m_3e4da632",
  "indicator--outline": "m_2980836c"
};
const pC = { icon: Cm }, qv = Ue((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = ql({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--radio-size": Ge(o, "radio-size"),
    "--radio-radius": t === void 0 ? void 0 : Bt(t),
    "--radio-color": s === "outline" ? c : St(n, e),
    "--radio-icon-size": typeof o == "number" ? `calc(${Ge(o, "radio-size")} * 0.4)` : Ge(o, "radio-icon-size"),
    "--radio-icon-color": r ? St(r, e) : Da(a, e) ? Is({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), pc = be((e) => {
  const t = ie("RadioIndicator", pC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: c, radius: d, color: u, iconColor: p, autoContrast: h, checked: m, mod: v, variant: y, disabled: x, attributes: w, ...C } = t, j = Ve({
    name: "RadioIndicator",
    classes: Hv,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: w,
    vars: i,
    varsResolver: qv,
    rootSelector: "indicator"
  }), k = g.use(Bv), E = typeof m == "boolean" ? m : k?.checked || !1;
  return /* @__PURE__ */ l.jsx(re, {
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
pc.displayName = "@mantine/core/RadioIndicator";
pc.classes = Hv;
pc.varsResolver = qv;
var Wv = {
  root: "m_f3f1af94",
  inner: "m_89c4f5e4",
  icon: "m_f3ed6b2b",
  radio: "m_8a3dbb89",
  "radio--outline": "m_1bfe9d39"
};
const hC = {
  labelPosition: "right",
  withErrorStyles: !0
}, Uv = Ue((e, { size: t, radius: n, color: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = ql({
    color: o || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--radio-size": Ge(t, "radio-size"),
    "--radio-radius": n === void 0 ? void 0 : Bt(n),
    "--radio-color": s === "outline" ? c : St(o, e),
    "--radio-icon-color": r ? St(r, e) : Da(a, e) ? Is({
      color: o,
      theme: e,
      autoContrast: a
    }) : void 0,
    "--radio-icon-size": Ge(t, "radio-icon-size")
  } };
}), Zt = be((e) => {
  const t = ie("Radio", hC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, id: c, size: d, label: u, labelPosition: p, description: h, error: m, radius: v, color: y, variant: x, disabled: w, wrapperProps: C, icon: j = Cm, rootRef: k, iconColor: E, onChange: M, mod: L, attributes: R, withErrorStyles: $, checked: T, ...B } = t, z = Ve({
    name: "Radio",
    classes: Wv,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: R,
    vars: i,
    varsResolver: Uv
  }), _ = g.use(mf), D = _?.size ?? d, q = t.size ? d : D, { styleProps: F, rest: I } = ng(B), N = hn(c), P = [
    h ? `${N}-description` : void 0,
    m && typeof m != "boolean" ? `${N}-error` : void 0,
    I["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, O = _ ? _.value === I.value : void 0, H = {
    checked: O ?? T,
    name: I.name ?? _?.name,
    onChange: (A) => {
      _?.onChange(A), M?.(A);
    },
    disabled: _?.disabled ?? w
  };
  return /* @__PURE__ */ l.jsx(cf, {
    ...z("root"),
    __staticSelector: "Radio",
    __stylesApiProps: t,
    id: N,
    size: q,
    labelPosition: p,
    label: u,
    description: h,
    error: m,
    disabled: H.disabled,
    classNames: n,
    styles: s,
    unstyled: a,
    "data-checked": (O ?? T) || void 0,
    variant: x,
    ref: k,
    mod: L,
    attributes: R,
    ...F,
    ...C,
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
Zt.classes = Wv;
Zt.varsResolver = Uv;
Zt.displayName = "@mantine/core/Radio";
Zt.Group = gf;
Zt.Card = fc;
Zt.Indicator = pc;
function mC({ offset: e, position: t, defaultOpened: n }) {
  const [o, r] = g.useState(n), s = g.useRef(null), { x: a, y: i, elements: c, refs: d, update: u, placement: p } = Em({
    placement: t,
    middleware: [Nm({
      crossAxis: !0,
      padding: 5,
      rootBoundary: "document"
    })]
  }), h = p.includes("right") ? e : t.includes("left") ? e * -1 : 0, m = p.includes("bottom") ? e : t.includes("top") ? e * -1 : 0, v = g.useCallback(({ clientX: y, clientY: x }) => {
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
      const x = ax(d.floating.current);
      return x.forEach((w) => {
        w.addEventListener("scroll", u);
      }), () => {
        y.removeEventListener("mousemove", v), x.forEach((w) => {
          w.removeEventListener("scroll", u);
        });
      };
    }
  }, [
    c.reference,
    d.floating.current,
    u,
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
var hc = {
  tooltip: "m_1b3c8819",
  arrow: "m_f898399f"
};
const gC = {
  refProp: "ref",
  withinPortal: !0,
  offset: 10,
  position: "right",
  zIndex: Sr("popover")
}, Kv = Ue((e, { radius: t, color: n }) => ({ tooltip: {
  "--tooltip-radius": t === void 0 ? void 0 : Bt(t),
  "--tooltip-bg": n ? St(n, e) : void 0,
  "--tooltip-color": n ? "var(--mantine-color-white)" : void 0
} })), mc = be((e) => {
  const t = ie("TooltipFloating", gC, e), { children: n, refProp: o, withinPortal: r, style: s, className: a, classNames: i, styles: c, unstyled: d, radius: u, color: p, label: h, offset: m, position: v, multiline: y, zIndex: x, disabled: w, defaultOpened: C, variant: j, vars: k, portalProps: E, attributes: M, ref: L, ...R } = t, $ = Nr(), T = Ve({
    name: "TooltipFloating",
    props: t,
    classes: hc,
    className: a,
    style: s,
    classNames: i,
    styles: c,
    unstyled: d,
    attributes: M,
    rootSelector: "tooltip",
    vars: k,
    varsResolver: Kv
  }), { handleMouseMove: B, x: z, y: _, opened: D, boundaryRef: q, floating: F, setOpened: I } = mC({
    offset: m,
    position: v,
    defaultOpened: C
  }), N = Dl(n);
  if (!N) throw new Error("[@mantine/core] Tooltip.Floating component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const P = dt(q, Nu(N), L), O = N.props, H = (V) => {
    O.onMouseEnter?.(V), B(V), I(!0);
  }, A = (V) => {
    O.onMouseLeave?.(V), I(!1);
  };
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(Ki, {
    ...E,
    withinPortal: r,
    children: /* @__PURE__ */ l.jsx(re, {
      ...R,
      ...T("tooltip", { style: {
        ...sl(s, $),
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
    [o]: P,
    onMouseEnter: H,
    onMouseLeave: A
  })] });
});
mc.classes = hc;
mc.varsResolver = Kv;
mc.displayName = "@mantine/core/TooltipFloating";
const Gv = g.createContext({ withinGroup: !1 }), vC = {
  openDelay: 0,
  closeDelay: 0
};
function vf(e) {
  const { openDelay: t, closeDelay: n, children: o } = ie("TooltipGroup", vC, e);
  return /* @__PURE__ */ l.jsx(Gv, {
    value: { withinGroup: !0 },
    children: /* @__PURE__ */ l.jsx(ix, {
      delay: {
        open: t,
        close: n
      },
      children: o
    })
  });
}
vf.displayName = "@mantine/core/TooltipGroup";
vf.extend = (e) => e;
function yC(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function bC(e) {
  const t = yC(e.middlewares), n = [mx(e.offset)];
  return t.shift && n.push(Nm(typeof t.shift == "boolean" ? { padding: 8 } : {
    padding: 8,
    ...t.shift
  })), t.flip && n.push(typeof t.flip == "boolean" ? fp() : fp(t.flip)), n.push(gx({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), t.inline ? n.push(typeof t.inline == "boolean" ? Bc() : Bc(t.inline)) : e.inline && n.push(Bc()), n;
}
function wC(e) {
  const [t, n] = g.useState(e.defaultOpened), o = typeof e.opened == "boolean" ? e.opened : t, r = g.use(Gv).withinGroup, s = hn(), a = g.useCallback((E) => {
    n(E), E && x(s);
  }, [s]), { x: i, y: c, context: d, refs: u, placement: p, middlewareData: { arrow: { x: h, y: m } = {} } } = Em({
    strategy: e.strategy,
    placement: e.position,
    open: o,
    onOpenChange: a,
    middleware: bC(e),
    whileElementsMounted: vx
  }), { delay: v, currentId: y, setCurrentId: x } = lx(d, { id: s }), { getReferenceProps: w, getFloatingProps: C } = cx([
    dx(d, {
      enabled: e.events?.hover,
      delay: r ? v : {
        open: e.openDelay,
        close: e.closeDelay
      },
      mouseOnly: !e.events?.touch,
      handleClose: e.interactive ? ux() : null
    }),
    fx(d, {
      enabled: e.events?.focus,
      visibleOnly: !0
    }),
    px(d, { role: "tooltip" }),
    hx(d, { enabled: typeof e.opened > "u" })
  ]), j = g.useRef(p);
  Vl(() => {
    j.current !== p && (j.current = p, e.onPositionChange?.(p));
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
const xC = {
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
  zIndex: Sr("popover"),
  middlewares: {
    flip: !0,
    shift: !0,
    inline: !1
  }
}, Yv = Ue((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
  const s = e.variantColorResolver({
    theme: e,
    color: n || e.primaryColor,
    autoContrast: r,
    variant: o || "filled"
  });
  return { tooltip: {
    "--tooltip-radius": t === void 0 ? void 0 : Bt(t),
    "--tooltip-bg": n ? s.background : void 0,
    "--tooltip-color": n ? s.color : void 0
  } };
}), Tr = be((e) => {
  const t = ie("Tooltip", xC, e), { children: n, position: o, refProp: r, label: s, openDelay: a, closeDelay: i, onPositionChange: c, opened: d, defaultOpened: u, withinPortal: p, radius: h, color: m, classNames: v, styles: y, unstyled: x, style: w, className: C, withArrow: j, arrowSize: k, arrowOffset: E, arrowRadius: M, arrowPosition: L, offset: R, transitionProps: $, multiline: T, events: B, interactive: z, zIndex: _, disabled: D, onClick: q, onMouseEnter: F, onMouseLeave: I, inline: N, variant: P, keepMounted: O, vars: H, portalProps: A, mod: V, floatingStrategy: W, middlewares: Q, autoContrast: te, attributes: de, target: ue, ref: $e, ...se } = t, { dir: X } = $l(), ae = g.useRef(null), pe = wC({
    position: yx(X, o),
    closeDelay: i,
    openDelay: a,
    onPositionChange: c,
    opened: d,
    defaultOpened: u,
    events: B,
    interactive: z,
    arrowRef: ae,
    arrowOffset: E,
    offset: typeof R == "number" ? R + (j ? k / 2 : 0) : R,
    inline: N,
    strategy: W,
    middlewares: Q
  });
  g.useEffect(() => {
    const me = ue instanceof HTMLElement ? ue : typeof ue == "string" ? document.querySelector(ue) : ue?.current || null;
    me && pe.reference(me);
  }, [ue, pe]);
  const Ne = Ve({
    name: "Tooltip",
    props: t,
    classes: hc,
    className: C,
    style: w,
    classNames: v,
    styles: y,
    unstyled: x,
    attributes: de,
    rootSelector: "tooltip",
    vars: H,
    varsResolver: Yv
  }), ne = Dl(n);
  if (!ue && !ne) throw new Error("[@mantine/core] Tooltip component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const Y = Ne("tooltip"), K = z && !D && !!pe.opened, J = L === "merge" && j ? bx({
    position: pe.placement,
    dir: X
  }) : void 0;
  if (ue) {
    const me = Ip($, {
      duration: 100,
      transition: "fade"
    });
    return /* @__PURE__ */ l.jsx(l.Fragment, { children: /* @__PURE__ */ l.jsx(Ki, {
      ...A,
      withinPortal: p,
      children: /* @__PURE__ */ l.jsx(el, {
        ...me,
        keepMounted: O,
        mounted: !D && !!pe.opened,
        duration: pe.isGroupPhase ? 10 : me.duration,
        children: (je) => /* @__PURE__ */ l.jsxs(re, {
          ...se,
          "data-fixed": W === "fixed" || void 0,
          variant: P,
          mod: [{
            multiline: T,
            interactive: K
          }, V],
          ...Y,
          ...pe.getFloatingProps({
            ref: pe.floating,
            className: Y.className,
            style: {
              ...Y.style,
              ...je,
              ...J,
              zIndex: _,
              top: pe.y ?? 0,
              left: pe.x ?? 0
            }
          }),
          children: [s, /* @__PURE__ */ l.jsx(pp, {
            ref: ae,
            arrowX: pe.arrowX,
            arrowY: pe.arrowY,
            visible: j,
            position: pe.placement,
            arrowSize: k,
            arrowOffset: E,
            arrowRadius: M,
            arrowPosition: L,
            ...Ne("arrow")
          })]
        })
      })
    }) });
  }
  const fe = ne.props, Te = dt(pe.reference, Nu(ne), $e), Re = Ip($, {
    duration: 100,
    transition: "fade"
  });
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(Ki, {
    ...A,
    withinPortal: p,
    children: /* @__PURE__ */ l.jsx(el, {
      ...Re,
      keepMounted: O,
      mounted: !D && !!pe.opened,
      duration: pe.isGroupPhase ? 10 : Re.duration,
      children: (me) => /* @__PURE__ */ l.jsxs(re, {
        ...se,
        "data-fixed": W === "fixed" || void 0,
        variant: P,
        mod: [{
          multiline: T,
          interactive: K
        }, V],
        ...pe.getFloatingProps({
          ref: pe.floating,
          className: Ne("tooltip").className,
          style: {
            ...Ne("tooltip").style,
            ...me,
            ...J,
            zIndex: _,
            top: pe.y ?? 0,
            left: pe.x ?? 0
          }
        }),
        children: [s, /* @__PURE__ */ l.jsx(pp, {
          ref: ae,
          arrowX: pe.arrowX,
          arrowY: pe.arrowY,
          visible: j,
          position: pe.placement,
          arrowSize: k,
          arrowOffset: E,
          arrowRadius: M,
          arrowPosition: L,
          ...Ne("arrow")
        })]
      })
    })
  }), g.cloneElement(ne, pe.getReferenceProps({
    onClick: q,
    onMouseEnter: F,
    onMouseLeave: I,
    onMouseMove: t.onMouseMove,
    onPointerDown: t.onPointerDown,
    onPointerEnter: t.onPointerEnter,
    ...fe,
    className: go(C, fe.className),
    [r]: Te
  }))] });
});
Tr.classes = hc;
Tr.varsResolver = Yv;
Tr.displayName = "@mantine/core/Tooltip";
Tr.Floating = mc;
Tr.Group = vf;
var Xv = {
  root: "m_cf365364",
  indicator: "m_9e182ccd",
  label: "m_1738fcb2",
  input: "m_1714d588",
  control: "m_69686b9b",
  innerLabel: "m_78882f40"
};
const jC = { withItemsBorders: !0 }, Jv = Ue((e, { radius: t, color: n, transitionDuration: o, size: r, transitionTimingFunction: s }) => ({ root: {
  "--sc-radius": t === void 0 ? void 0 : Bt(t),
  "--sc-color": n ? St(n, e) : void 0,
  "--sc-shadow": n ? void 0 : "var(--mantine-shadow-xs)",
  "--sc-transition-duration": o === void 0 ? void 0 : `${o}ms`,
  "--sc-transition-timing-function": s,
  "--sc-padding": Ge(r, "sc-padding"),
  "--sc-font-size": tl(r)
} })), Go = Xo((e) => {
  const t = ie("SegmentedControl", jC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: c, value: d, defaultValue: u, onChange: p, size: h, name: m, disabled: v, readOnly: y, fullWidth: x, orientation: w, radius: C, color: j, transitionDuration: k, transitionTimingFunction: E, variant: M, autoContrast: L, withItemsBorders: R, mod: $, attributes: T, ref: B, ...z } = t, _ = Ve({
    name: "SegmentedControl",
    props: t,
    classes: Xv,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: T,
    vars: i,
    varsResolver: Jv
  }), D = Nr(), q = c.map((se) => Aj(se) ? {
    label: `${se}`,
    value: se
  } : se), F = Pj(), [I, N] = g.useState(Ep()), [P, O] = g.useState(null), [H, A] = g.useState({}), V = (se, X) => {
    se === null || H[X] === se || (H[X] = se, A({ ...H }));
  }, [W, Q] = It({
    value: d,
    defaultValue: u,
    finalValue: Array.isArray(c) ? q.find((se) => !se.disabled)?.value ?? c[0]?.value ?? null : null,
    onChange: p
  }), te = hn(m), de = q.map((se) => `${se.value}`), ue = q.map((se) => /* @__PURE__ */ g.createElement(re, {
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
    name: te,
    value: `${se.value}`,
    id: `${te}-${se.value}`,
    checked: W === se.value,
    onChange: () => !y && Q(se.value),
    "data-focus-ring": D.focusRing,
    key: `${se.value}-input`
  }), /* @__PURE__ */ g.createElement(re, {
    component: "label",
    ..._("label"),
    mod: {
      active: W === se.value && !(v || se.disabled),
      disabled: v || se.disabled,
      "read-only": y
    },
    htmlFor: `${te}-${se.value}`,
    ref: (X) => V(X, `${se.value}`),
    __vars: { "--sc-label-color": j !== void 0 ? Is({
      color: j,
      theme: D,
      autoContrast: L
    }) : void 0 },
    key: `${se.value}-label`
  }, /* @__PURE__ */ l.jsx("span", {
    ..._("innerLabel"),
    children: se.label
  })))), $e = dt(B, O);
  return Pp(() => {
    N(Ep());
  }, [c.length]), Pp(() => {
    A((se) => {
      const X = {};
      return de.forEach((ae) => {
        ae in se && (X[ae] = se[ae]);
      }), Object.keys(X).length === Object.keys(se).length ? se : X;
    });
  }, [de]), c.length === 0 ? null : /* @__PURE__ */ l.jsxs(re, {
    ..._("root"),
    variant: M,
    size: h,
    ref: $e,
    mod: [{
      "full-width": x,
      orientation: w,
      initialized: F,
      "with-items-borders": R
    }, $],
    ...z,
    role: "radiogroup",
    "data-disabled": v,
    children: [typeof W < "u" && /* @__PURE__ */ l.jsx(Xl, {
      target: H[`${W}`],
      parent: P,
      component: "span",
      transitionDuration: "var(--sc-transition-duration)",
      ..._("indicator")
    }, I), ue]
  });
});
Go.classes = Xv;
Go.varsResolver = Jv;
Go.displayName = "@mantine/core/SegmentedControl";
const SC = {
  size: "sm",
  withCheckIcon: !0,
  allowDeselect: !0,
  checkIconPosition: "left",
  openOnFocus: !0
}, ts = Xo((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "Select"
  ], SC, e), { classNames: n, styles: o, unstyled: r, vars: s, dropdownOpened: a, defaultDropdownOpened: i, onDropdownClose: c, onDropdownOpen: d, onFocus: u, onBlur: p, onClick: h, onChange: m, data: v, value: y, defaultValue: x, selectFirstOptionOnChange: w, selectFirstOptionOnDropdownOpen: C, onOptionSubmit: j, comboboxProps: k, readOnly: E, disabled: M, filter: L, limit: R, withScrollArea: $, maxDropdownHeight: T, floatingHeight: B, size: z, searchable: _, rightSection: D, checkIconPosition: q, withCheckIcon: F, withAlignedLabels: I, nothingFoundMessage: N, name: P, form: O, searchValue: H, defaultSearchValue: A, onSearchChange: V, allowDeselect: W, error: Q, rightSectionPointerEvents: te, id: de, clearable: ue, clearSectionMode: $e, clearButtonProps: se, hiddenInputProps: X, renderOption: ae, onClear: pe, autoComplete: Ne, scrollAreaProps: ne, __defaultRightSection: Y, __clearSection: K, __clearable: J, chevronColor: fe, autoSelectOnBlur: Te, openOnFocus: Re, attributes: me, ...je } = t, it = g.useMemo(() => Ug(v), [v]), Se = g.useRef({}), xe = g.useMemo(() => Kg(it), [it]), lt = hn(de), [Oe, vn, Gn] = It({
    value: y,
    defaultValue: x,
    finalValue: null,
    onChange: m
  }), Ie = Oe != null ? `${Oe}` in xe ? xe[`${Oe}`] : Se.current[`${Oe}`] : void 0, Ke = kj(Ie), [gt, Eo, Yn] = It({
    value: H,
    defaultValue: A,
    finalValue: Ie ? Ie.label : "",
    onChange: V
  }), ft = sf({
    opened: a,
    defaultOpened: i,
    onDropdownOpen: () => {
      d?.(), C ? ft.selectFirstOption() : ft.updateSelectedOptionIndex("active", { scrollIntoView: !0 });
    },
    onDropdownClose: () => {
      c?.(), setTimeout(ft.resetSelectedOption, 0);
    }
  }), Gt = (Ae) => {
    Eo(Ae), ft.resetSelectedOption();
  }, { resolvedClassNames: No, resolvedStyles: Xn } = Wl({
    props: t,
    styles: o,
    classNames: n
  });
  g.useEffect(() => {
    w && ft.selectFirstOption();
  }, [w, gt]), g.useEffect(() => {
    y === null && Gt(""), y != null && Ie && (Ke?.value !== Ie.value || Ke?.label !== Ie.label) && Gt(Ie.label);
  }, [y, Ie]), g.useEffect(() => {
    !Gn && !Yn && Gt(Oe != null ? `${Oe}` in xe ? xe[`${Oe}`]?.label : Se.current[`${Oe}`]?.label || "" : "");
  }, [xe, Oe]), g.useEffect(() => {
    Oe && `${Oe}` in xe && (Se.current[`${Oe}`] = xe[`${Oe}`]);
  }, [xe, Oe]);
  const Qo = /* @__PURE__ */ l.jsx(De.ClearButton, {
    ...se,
    onClear: () => {
      vn(null, null), Gt(""), pe?.();
    }
  }), Dr = ue && Oe != null && !M && !E;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsxs(De, {
    store: ft,
    __staticSelector: "Select",
    classNames: No,
    styles: Xn,
    unstyled: r,
    readOnly: E,
    size: z,
    attributes: me,
    floatingHeight: B,
    keepMounted: Te,
    onOptionSubmit: (Ae) => {
      j?.(Ae);
      const Ze = W && `${xe[Ae].value}` == `${Oe}` ? null : xe[Ae], yn = Ze ? Ze.value : null;
      yn !== Oe && vn(yn, Ze), !Gn && Gt(yn != null && Ze?.label || ""), ft.closeDropdown();
    },
    ...k,
    children: [/* @__PURE__ */ l.jsx(De.Target, {
      targetType: _ ? "input" : "button",
      autoComplete: Ne,
      withExpandedAttribute: !0,
      children: /* @__PURE__ */ l.jsx(sn, {
        id: lt,
        __defaultRightSection: /* @__PURE__ */ l.jsx(De.Chevron, {
          size: z,
          error: Q,
          unstyled: r,
          color: fe
        }),
        __clearSection: Qo,
        __clearable: Dr,
        __clearSectionMode: $e,
        rightSection: D,
        rightSectionPointerEvents: te || "none",
        ...je,
        size: z,
        __staticSelector: "Select",
        disabled: M,
        readOnly: E || !_,
        value: gt,
        onChange: (Ae) => {
          if (ik(Ae)) {
            if (!E) {
              const Ze = Rk(xe, Ae.currentTarget.value);
              Ze && `${Ze.value}` != `${Oe}` && (vn(Ze.value, Ze), !Gn && Gt(Ze.label));
            }
            return;
          }
          Gt(Ae.currentTarget.value), ft.openDropdown(), w && ft.selectFirstOption();
        },
        onFocus: (Ae) => {
          Re && _ && ft.openDropdown(), u?.(Ae);
        },
        onBlur: (Ae) => {
          Te && ft.clickSelectedOption(), ft.closeDropdown();
          const Ze = Oe != null && (`${Oe}` in xe ? xe[`${Oe}`] : Se.current[`${Oe}`]);
          Gt(Ze && Ze.label || ""), p?.(Ae);
        },
        onClick: (Ae) => {
          _ ? ft.openDropdown() : ft.toggleDropdown(), h?.(Ae);
        },
        classNames: No,
        styles: Xn,
        unstyled: r,
        pointer: !_,
        error: Q,
        attributes: me
      })
    }), /* @__PURE__ */ l.jsx(ak, {
      data: it,
      hidden: E || M,
      filter: L,
      search: gt,
      limit: R,
      hiddenWhenEmpty: !N,
      withScrollArea: $,
      maxDropdownHeight: T,
      filterOptions: !!_ && Ie?.label !== gt,
      value: Oe,
      checkIconPosition: q,
      withCheckIcon: F,
      withAlignedLabels: I,
      nothingFoundMessage: N,
      unstyled: r,
      labelId: je.label ? `${lt}-label` : void 0,
      "aria-label": je.label ? void 0 : je["aria-label"],
      renderOption: ae,
      scrollAreaProps: ne
    })]
  }), /* @__PURE__ */ l.jsx(De.HiddenInput, {
    value: Oe,
    name: P,
    form: O,
    disabled: M,
    ...X
  })] });
});
ts.classes = {
  ...sn.classes,
  ...De.classes
};
ts.displayName = "@mantine/core/Select";
function Zv(e) {
  if (e !== void 0)
    return typeof e == "number" ? Qe(e) : e;
}
function kC({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = Nr(), i = t === void 0 ? e : t, c = o !== void 0, d = Vu({
    "--sg-spacing-x": en(Qr(e)),
    "--sg-spacing-y": en(Qr(i)),
    "--sg-auto-rows": r,
    ...c ? { "--sg-min-col-width": Zv(o) } : { "--sg-cols": Qr(n)?.toString() }
  }), u = Ni(a.breakpoints).reduce((h, m) => (h[m] || (h[m] = {}), typeof e == "object" && e[m] !== void 0 && (h[m]["--sg-spacing-x"] = en(e[m])), typeof i == "object" && i[m] !== void 0 && (h[m]["--sg-spacing-y"] = en(i[m])), !c && typeof n == "object" && n[m] !== void 0 && (h[m]["--sg-cols"] = n[m]), h), {}), p = mj(Ni(u), a.breakpoints).filter((h) => Ni(u[h.value]).length > 0).map((h) => ({
    query: `(min-width: ${a.breakpoints[h.value]})`,
    styles: u[h.value]
  }));
  return /* @__PURE__ */ l.jsx(Bu, {
    styles: d,
    media: p,
    selector: s
  });
}
function Qc(e) {
  return typeof e == "object" && e !== null ? Ni(e) : [];
}
function CC(e) {
  return e.sort((t, n) => Qi(t) - Qi(n));
}
function EC({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o }) {
  return CC(Array.from(/* @__PURE__ */ new Set([
    ...Qc(e),
    ...Qc(t),
    ...o !== void 0 ? [] : Qc(n)
  ])));
}
function NC({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = t === void 0 ? e : t, i = o !== void 0, c = Vu({
    "--sg-spacing-x": en(Qr(e)),
    "--sg-spacing-y": en(Qr(a)),
    "--sg-auto-rows": r,
    ...i ? { "--sg-min-col-width": Zv(o) } : { "--sg-cols": Qr(n)?.toString() }
  }), d = EC({
    spacing: e,
    verticalSpacing: t,
    cols: n,
    minColWidth: o
  }), u = d.reduce((h, m) => (h[m] || (h[m] = {}), typeof e == "object" && e[m] !== void 0 && (h[m]["--sg-spacing-x"] = en(e[m])), typeof a == "object" && a[m] !== void 0 && (h[m]["--sg-spacing-y"] = en(a[m])), !i && typeof n == "object" && n[m] !== void 0 && (h[m]["--sg-cols"] = n[m]), h), {}), p = d.map((h) => ({
    query: `simple-grid (min-width: ${h})`,
    styles: u[h]
  }));
  return /* @__PURE__ */ l.jsx(Bu, {
    styles: c,
    container: p,
    selector: s
  });
}
var Qv = {
  container: "m_925c2d2c",
  root: "m_2415a157"
};
const PC = {
  cols: 1,
  spacing: "md",
  type: "media"
}, co = be((e) => {
  const t = ie("SimpleGrid", PC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, cols: c, verticalSpacing: d, spacing: u, type: p, minColWidth: h, autoFlow: m, autoRows: v, attributes: y, ...x } = t, w = Ve({
    name: "SimpleGrid",
    classes: Qv,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i
  }), C = tg(), j = h !== void 0 ? m || "auto-fill" : void 0;
  return p === "container" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(NC, {
    ...t,
    selector: `.${C}`
  }), /* @__PURE__ */ l.jsx("div", {
    ...w("container"),
    children: /* @__PURE__ */ l.jsx(re, {
      ...w("root", { className: C }),
      ...x,
      "data-auto-cols": j
    })
  })] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(kC, {
    ...t,
    selector: `.${C}`
  }), /* @__PURE__ */ l.jsx(re, {
    ...w("root", { className: C }),
    ...x,
    "data-auto-cols": j
  })] });
});
co.classes = Qv;
co.displayName = "@mantine/core/SimpleGrid";
const [TC, RC] = So("Table component was not found in the tree");
var Va = {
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
function IC(e, t) {
  if (!t) return;
  const n = {};
  return t.columnBorder && e.withColumnBorders && (n["data-with-column-border"] = !0), t.rowBorder && e.withRowBorders && (n["data-with-row-border"] = !0), t.striped && e.striped && (n["data-striped"] = e.striped), t.highlightOnHover && e.highlightOnHover && (n["data-hover"] = !0), t.captionSide && e.captionSide && (n["data-side"] = e.captionSide), t.stickyHeader && e.stickyHeader && (n["data-sticky"] = !0), n;
}
function Rr(e, t) {
  const n = `Table${e.charAt(0).toUpperCase()}${e.slice(1)}`, o = be((r) => {
    const s = ie(n, {}, r), { classNames: a, className: i, style: c, styles: d, ...u } = s, p = RC();
    return /* @__PURE__ */ l.jsx(re, {
      component: e,
      ...IC(p, t),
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
  return o.displayName = `@mantine/core/${n}`, o.classes = Va, o;
}
const Dd = Rr("th", { columnBorder: !0 }), ey = Rr("td", { columnBorder: !0 }), Ai = Rr("tr", {
  rowBorder: !0,
  striped: !0,
  highlightOnHover: !0
}), ty = Rr("thead", { stickyHeader: !0 }), ny = Rr("tbody"), oy = Rr("tfoot"), ry = Rr("caption", { captionSide: !0 }), MC = { type: "scrollarea" }, sy = Ue((e, { minWidth: t, maxHeight: n, type: o }) => ({ scrollContainer: {
  "--table-min-width": Qe(t),
  "--table-max-height": Qe(n),
  "--table-overflow": o === "native" ? "auto" : void 0
} })), gc = be((e) => {
  const t = ie("TableScrollContainer", MC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: c, minWidth: d, maxHeight: u, type: p, scrollAreaProps: h, attributes: m, ...v } = t, y = Ve({
    name: "TableScrollContainer",
    classes: Va,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: m,
    vars: i,
    varsResolver: sy,
    rootSelector: "scrollContainer"
  });
  return /* @__PURE__ */ l.jsx(re, {
    component: p === "scrollarea" ? Un : "div",
    ...p === "scrollarea" ? u ? {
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
gc.classes = Va;
gc.varsResolver = sy;
gc.displayName = "@mantine/core/TableScrollContainer";
function yf({ data: e }) {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    e.caption && /* @__PURE__ */ l.jsx(ry, { children: e.caption }),
    e.head && /* @__PURE__ */ l.jsx(ty, { children: /* @__PURE__ */ l.jsx(Ai, { children: e.head.map((t, n) => /* @__PURE__ */ l.jsx(Dd, { children: t }, n)) }) }),
    e.body && /* @__PURE__ */ l.jsx(ny, { children: e.body.map((t, n) => /* @__PURE__ */ l.jsx(Ai, { children: t.map((o, r) => /* @__PURE__ */ l.jsx(ey, { children: o }, r)) }, n)) }),
    e.foot && /* @__PURE__ */ l.jsx(oy, { children: /* @__PURE__ */ l.jsx(Ai, { children: e.foot.map((t, n) => /* @__PURE__ */ l.jsx(Dd, { children: t }, n)) }) })
  ] });
}
yf.displayName = "@mantine/core/TableDataRenderer";
const AC = {
  withRowBorders: !0,
  verticalSpacing: 7
}, ay = Ue((e, { layout: t, captionSide: n, horizontalSpacing: o, verticalSpacing: r, borderColor: s, stripedColor: a, highlightOnHoverColor: i, striped: c, highlightOnHover: d, stickyHeaderOffset: u, stickyHeader: p }) => ({ table: {
  "--table-layout": t,
  "--table-caption-side": n,
  "--table-horizontal-spacing": en(o),
  "--table-vertical-spacing": en(r),
  "--table-border-color": s ? St(s, e) : void 0,
  "--table-striped-color": c && a ? St(a, e) : void 0,
  "--table-highlight-on-hover-color": d && i ? St(i, e) : void 0,
  "--table-sticky-header-offset": p ? Qe(u) : void 0
} })), Tt = be((e) => {
  const t = ie("Table", AC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, horizontalSpacing: c, verticalSpacing: d, captionSide: u, stripedColor: p, highlightOnHoverColor: h, striped: m, highlightOnHover: v, withColumnBorders: y, withRowBorders: x, withTableBorder: w, borderColor: C, layout: j, data: k, children: E, stickyHeader: M, stickyHeaderOffset: L, mod: R, tabularNums: $, attributes: T, ...B } = t, z = Ve({
    name: "Table",
    props: t,
    className: o,
    style: r,
    classes: Va,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: T,
    rootSelector: "table",
    vars: i,
    varsResolver: ay,
    stable: !0
  }), _ = m === !0 ? "odd" : m || void 0, D = u || "bottom", q = g.useMemo(() => ({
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
  return /* @__PURE__ */ l.jsx(TC, {
    value: q,
    children: /* @__PURE__ */ l.jsx(re, {
      component: "table",
      mod: [{
        withTableBorder: w,
        tabularNums: $
      }, R],
      ...z("table"),
      ...B,
      children: E || !!k && /* @__PURE__ */ l.jsx(yf, { data: k })
    })
  });
});
Tt.classes = Va;
Tt.varsResolver = ay;
Tt.displayName = "@mantine/core/Table";
Tt.Td = ey;
Tt.Th = Dd;
Tt.Tr = Ai;
Tt.Thead = ty;
Tt.Tbody = ny;
Tt.Tfoot = oy;
Tt.Caption = ry;
Tt.ScrollContainer = gc;
Tt.DataRenderer = yf;
const [LC, bf] = So("Tabs component was not found in the tree");
var Ha = {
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
const wf = be((e) => {
  const t = ie("TabsList", null, e), { children: n, className: o, grow: r, justify: s, classNames: a, styles: i, style: c, mod: d, ...u } = t, p = bf();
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
    ...u,
    children: n
  });
});
wf.classes = Ha;
wf.displayName = "@mantine/core/TabsList";
const xf = be((e) => {
  const t = ie("TabsPanel", null, e), { children: n, className: o, value: r, classNames: s, styles: a, style: i, mod: c, keepMounted: d, ...u } = t, p = eg(), h = bf();
  g.useEffect(() => (h.setMountedPanel(r, !0), () => {
    h.setMountedPanel(r, !1);
  }), [r]);
  const m = h.value === r, v = h.keepMounted || d, y = h.keepMountedMode !== "display-none", x = v && y && p !== "test" ? /* @__PURE__ */ l.jsx(g.Activity, {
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
    ...u,
    children: x
  });
});
xf.classes = Ha;
xf.displayName = "@mantine/core/TabsPanel";
const jf = be((e) => {
  const t = ie("TabsTab", null, e), { className: n, children: o, rightSection: r, leftSection: s, value: a, onClick: i, onKeyDown: c, disabled: d, color: u, style: p, classNames: h, styles: m, vars: v, mod: y, tabIndex: x, ...w } = t, C = Nr(), { dir: j } = $l(), k = bf(), E = a === k.value, M = (R) => {
    k.onChange(k.allowTabDeactivation && a === k.value ? null : a), i?.(R);
  }, L = {
    classNames: h,
    styles: m,
    props: t
  };
  return /* @__PURE__ */ l.jsxs(Vn, {
    ...k.getStyles("tab", {
      className: n,
      style: p,
      variant: k.variant,
      ...L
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
    __vars: { "--tabs-color": u ? St(u, C) : void 0 },
    onKeyDown: wm({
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
        ...k.getStyles("tabSection", L),
        "data-position": "left",
        children: s
      }),
      o && /* @__PURE__ */ l.jsx("span", {
        ...k.getStyles("tabLabel", L),
        children: o
      }),
      r && /* @__PURE__ */ l.jsx("span", {
        ...k.getStyles("tabSection", L),
        "data-position": "right",
        children: r
      })
    ]
  });
});
jf.classes = Ha;
jf.displayName = "@mantine/core/TabsTab";
const th = "Tabs.Tab or Tabs.Panel component was rendered with invalid value or without value", $C = {
  keepMounted: !0,
  keepMountedMode: "activity",
  orientation: "horizontal",
  loop: !0,
  activateTabWithKeyboard: !0,
  variant: "default",
  placement: "left"
}, iy = Ue((e, { radius: t, color: n, autoContrast: o }) => ({ root: {
  "--tabs-radius": Bt(t),
  "--tabs-color": St(n, e),
  "--tabs-text-color": Da(o, e) ? Is({
    color: n,
    theme: e,
    autoContrast: o
  }) : void 0
} })), Pt = be((e) => {
  const t = ie("Tabs", $C, e), { defaultValue: n, value: o, onChange: r, orientation: s, children: a, loop: i, id: c, activateTabWithKeyboard: d, allowTabDeactivation: u, variant: p, color: h, radius: m, inverted: v, placement: y, keepMounted: x, keepMountedMode: w, classNames: C, styles: j, unstyled: k, className: E, style: M, vars: L, autoContrast: R, mod: $, attributes: T, ...B } = t, z = hn(c), _ = g.useRef(/* @__PURE__ */ new Set()), D = bj(), q = g.useCallback((P, O) => {
    const H = _.current;
    O && !H.has(P) ? (H.add(P), D()) : !O && H.has(P) && (H.delete(P), D());
  }, []), [F, I] = It({
    value: o,
    defaultValue: n,
    finalValue: null,
    onChange: r
  }), N = Ve({
    name: "Tabs",
    props: t,
    classes: Ha,
    className: E,
    style: M,
    classNames: C,
    styles: j,
    unstyled: k,
    attributes: T,
    vars: L,
    varsResolver: iy
  });
  return /* @__PURE__ */ l.jsx(LC, {
    value: {
      placement: y,
      value: F,
      orientation: s,
      id: z,
      loop: i,
      activateTabWithKeyboard: d,
      getTabId: ol(`${z}-tab`, th),
      getPanelId: ol(`${z}-panel`, th),
      onChange: I,
      allowTabDeactivation: u,
      variant: p,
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
      variant: p,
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
Pt.classes = Ha;
Pt.varsResolver = iy;
Pt.displayName = "@mantine/core/Tabs";
Pt.Tab = jf;
Pt.Panel = xf;
Pt.List = wf;
const et = be((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "TextInput"
  ], null, e);
  return /* @__PURE__ */ l.jsx(sn, {
    component: "input",
    ...t,
    __staticSelector: "TextInput"
  });
});
et.classes = sn.classes;
et.displayName = "@mantine/core/TextInput";
function ua(e, t) {
  for (const n of t) {
    if (n.value === e) return n;
    if (Array.isArray(n.children)) {
      const o = ua(e, n.children);
      if (o) return o;
    }
  }
  return null;
}
function al(e, t, n = []) {
  const o = ua(e, t);
  return o ? !Array.isArray(o.children) || o.children.length === 0 ? [o.value] : (o.children.forEach((r) => {
    Array.isArray(r.children) && r.children.length > 0 ? al(r.value, t, n) : n.push(r.value);
  }), n) : n;
}
function ly(e) {
  return e.reduce((t, n) => (Array.isArray(n.children) && n.children.length > 0 ? t.push(...ly(n.children)) : t.push(n.value), t), []);
}
function vc(e, t, n = []) {
  const o = [];
  for (const r of e) if (Array.isArray(r.children) && r.children.length > 0) {
    const s = vc(r.children, t, n);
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
function DC(e, t, n) {
  return n.length === 0 ? !1 : n.includes(e) ? !0 : vc(t, n).result.some((o) => o.value === e && o.checked);
}
const OC = lg(DC);
function zC(e, t, n) {
  return n.length === 0 ? !1 : vc(t, n).result.some((o) => o.value === e && o.indeterminate);
}
const FC = lg(zC);
function cy(e, t, n, o = {}) {
  return t.forEach((r) => {
    o[r.value] = r.value in e ? e[r.value] : r.value === n, Array.isArray(r.children) && cy(e, r.children, n, o);
  }), o;
}
function _C(e, t, n) {
  if (n) return e;
  const o = [];
  return e.forEach((r) => o.push(...al(r, t))), Array.from(new Set(o));
}
function dy(e) {
  const t = [];
  for (const n of e)
    t.push(n.value), Array.isArray(n.children) && n.children.length > 0 && t.push(...dy(n.children));
  return t;
}
function uy({ initialSelectedState: e = [], expandedState: t, initialCheckedState: n = [], checkedState: o, initialExpandedState: r = {}, selectedState: s, multiple: a = !1, onNodeCollapse: i, onNodeExpand: c, onCheckedStateChange: d, onSelectedStateChange: u, onExpandedStateChange: p, onLoadChildren: h, checkStrictly: m = !1 } = {}) {
  const [v, y] = g.useState([]), [x, w] = It({
    value: t,
    defaultValue: r,
    finalValue: {},
    onChange: p
  }), [C, j] = It({
    value: s,
    defaultValue: e,
    finalValue: [],
    onChange: u
  }), [k, E] = It({
    value: o,
    defaultValue: n,
    finalValue: [],
    onChange: d
  }), [M, L] = g.useState(null), R = g.useRef(/* @__PURE__ */ new Set()), $ = g.useRef(/* @__PURE__ */ new Set()), [T, B] = g.useState([]), [z, _] = g.useState({}), D = g.useCallback((Y) => {
    w(cy(x, Y, C)), E(_C(k, Y, m)), y(Y);
  }, [
    C,
    k,
    x,
    m
  ]), q = g.useCallback(async (Y) => {
    if (h && !(R.current.has(Y) || $.current.has(Y))) {
      R.current.add(Y), B(Array.from(R.current)), _((K) => {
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
        R.current.delete(Y), B(Array.from(R.current));
      }
    }
  }, [h]), F = g.useCallback((Y) => {
    if (!h) return;
    const K = ua(Y, v);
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
  }, [x]), A = g.useCallback((Y) => {
    if (!a)
      return C.includes(Y) ? (L(null), []) : (L(Y), [Y]);
    if (C.includes(Y))
      return L(null), C.filter((K) => K !== Y);
    L(Y), j([...C, Y]);
  }, [C]), V = g.useCallback((Y) => {
    L(Y), j(a ? C.includes(Y) ? C : [...C, Y] : [Y]);
  }, [C]), W = g.useCallback((Y) => {
    M === Y && L(null), j(C.filter((K) => K !== Y));
  }, [C]), Q = g.useCallback(() => {
    j([]), L(null);
  }, []), te = g.useCallback((Y) => {
    if (m)
      k.includes(Y) || E([...k, Y]);
    else {
      const K = al(Y, v);
      E(Array.from(/* @__PURE__ */ new Set([...k, ...K])));
    }
  }, [
    v,
    k,
    m
  ]), de = g.useCallback((Y) => {
    if (m) E(k.filter((K) => K !== Y));
    else {
      const K = al(Y, v);
      E(k.filter((J) => !K.includes(J)));
    }
  }, [
    v,
    k,
    m
  ]), ue = g.useCallback(() => {
    E(m ? dy(v) : ly(v));
  }, [v, m]), $e = g.useCallback(() => {
    E([]);
  }, []), se = g.useCallback(() => m ? k.map((Y) => {
    const K = ua(Y, v);
    return {
      checked: !0,
      indeterminate: !1,
      value: Y,
      hasChildren: K ? Array.isArray(K.children) && K.children.length > 0 || !!K.hasChildren : !1
    };
  }) : vc(v, k).result, [
    m,
    k,
    v
  ]), X = g.useCallback((Y) => m ? k.includes(Y) : OC(Y, v, k), [
    m,
    k,
    v
  ]), ae = g.useCallback((Y) => m ? !1 : FC(Y, v, k), [
    m,
    k,
    v
  ]), pe = g.useCallback((Y) => T.includes(Y), [T]), Ne = g.useCallback((Y) => z[Y] || null, [z]), ne = g.useCallback((Y) => {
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
    checkNode: te,
    uncheckNode: de,
    checkAllNodes: ue,
    uncheckAllNodes: $e,
    setCheckedState: E,
    toggleSelected: A,
    select: V,
    deselect: W,
    clearSelected: Q,
    setSelectedState: j,
    getCheckedNodes: se,
    isNodeChecked: X,
    isNodeIndeterminate: ae,
    isNodeLoading: pe,
    getNodeLoadError: Ne,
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
    te,
    de,
    ue,
    $e,
    E,
    A,
    V,
    W,
    Q,
    j,
    se,
    X,
    ae,
    pe,
    Ne,
    q,
    ne
  ]);
}
function BC(e, t, n) {
  const o = ua(t, e);
  if (!o || !o.children) return !1;
  function r(s) {
    for (const a of s)
      if (a.value === n || a.children && r(a.children)) return !0;
    return !1;
  }
  return r(o.children);
}
function VC(e, t, n, o) {
  const r = t.getBoundingClientRect(), s = e.clientY - r.top, a = r.height;
  return n ? o ? s < a * 0.5 ? "before" : "inside" : s < a * 0.25 ? "before" : s > a * 0.75 ? "after" : "inside" : s < a * 0.5 ? "before" : "after";
}
const HC = {
  elementProps: {},
  dragHandleProps: void 0
};
function qC({ nodeValue: e, hasChildren: t, isExpanded: n, data: o, onDragDrop: r, dragStateRef: s, allowDrop: a, withDragHandle: i }) {
  const [c, d] = g.useState(!1);
  return g.useEffect(() => {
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
        if (!x || x === e || BC(o, x, e)) return;
        const w = y.currentTarget, C = VC(y, w, t, n);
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
  } : HC;
}
function nh(e, t, n) {
  if (!e || !t) return [];
  const o = n.indexOf(e), r = n.indexOf(t), s = Math.min(o, r), a = Math.max(o, r);
  return n.slice(s, a + 1);
}
function WC(e, t) {
  for (let n = e; n && n !== t; ) {
    if (n.style.display === "none") return !1;
    n = n.parentElement;
  }
  return !0;
}
function Sf({ node: e, getStyles: t, rootIndex: n, controller: o, expandOnClick: r, selectOnClick: s, isSubtree: a, level: i = 1, renderNode: c, flatValues: d, allowRangeSelection: u, expandOnSpace: p, checkOnSpace: h, keepMounted: m, onDragDrop: v, allowDrop: y, withDragHandle: x, dragStateRef: w, data: C }) {
  const j = g.useRef(null), k = Array.isArray(e.children) && e.children.length > 0, E = !!e.hasChildren && !k, M = k || E, L = o.isNodeLoading(e.value), R = o.getNodeLoadError(e.value), $ = o.expandedState[e.value] || !1, T = (e.children || []).map((N) => /* @__PURE__ */ l.jsx(Sf, {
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
    allowRangeSelection: u,
    expandOnSpace: p,
    checkOnSpace: h,
    keepMounted: m,
    onDragDrop: v,
    allowDrop: y,
    withDragHandle: x,
    dragStateRef: w,
    data: C
  }, N.value)), { elementProps: B, dragHandleProps: z } = qC({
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
      } else o.expand(e.value);
    if (N.nativeEvent.code === "ArrowLeft") {
      if (N.stopPropagation(), N.preventDefault(), $ && M) o.collapse(e.value);
      else if (a) {
        const P = hp(N.currentTarget, "[role=treeitem]");
        P?.setAttribute("data-focus-ring", "true"), P?.focus();
      }
    }
    if (N.nativeEvent.code === "ArrowDown" || N.nativeEvent.code === "ArrowUp") {
      const P = hp(N.currentTarget, "[data-tree-root]");
      if (!P) return;
      N.stopPropagation(), N.preventDefault();
      const O = Array.from(P.querySelectorAll("[role=treeitem]")).filter((W) => WC(W, P)), H = O.indexOf(N.currentTarget);
      if (H === -1) return;
      const A = N.nativeEvent.code === "ArrowDown" ? H + 1 : H - 1, V = O[A];
      if (V?.setAttribute("data-focus-ring", "true"), V?.focus(), N.shiftKey) {
        const W = O[A];
        W && o.setSelectedState(nh(o.anchorNode, W.dataset.value, d));
      }
    }
    N.nativeEvent.code === "Space" && (p && (N.stopPropagation(), N.preventDefault(), o.toggleExpanded(e.value)), h && (N.stopPropagation(), N.preventDefault(), o.isNodeChecked(e.value) ? o.uncheckNode(e.value) : o.checkNode(e.value)));
  }, D = (N) => {
    N.stopPropagation(), u && N.shiftKey && o.anchorNode ? (o.setSelectedState(nh(o.anchorNode, e.value, d)), j.current?.focus()) : (r && o.toggleExpanded(e.value), s && o.select(e.value), j.current?.focus());
  }, q = o.selectedState.includes(e.value), F = {
    ...t("label"),
    onClick: D,
    "data-selected": q || void 0,
    "data-value": e.value,
    ...B
  }, I = $ && L && T.length === 0;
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
        isLoading: L,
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
            children: /* @__PURE__ */ l.jsx(og, {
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
Sf.displayName = "@mantine/core/TreeNode";
var fy = {
  root: "m_f698e191",
  subtree: "m_75f3ecf",
  node: "m_f6970eb1",
  label: "m_dc283425",
  flatLine: "m_c03b303c",
  flatLineClosing: "m_bf7448d9"
};
function py(e) {
  return e.reduce((t, n) => (t.push(n.value), n.children && t.push(...py(n.children)), t), []);
}
const UC = {
  expandOnClick: !0,
  allowRangeSelection: !0,
  expandOnSpace: !0
}, hy = Ue((e, { levelOffset: t }) => ({ root: { "--level-offset": en(t) } })), yc = be((e) => {
  const t = ie("Tree", UC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: c, expandOnClick: d, tree: u, renderNode: p, selectOnClick: h, clearSelectionOnOutsideClick: m, allowRangeSelection: v, expandOnSpace: y, levelOffset: x, checkOnSpace: w, keepMounted: C, onDragDrop: j, allowDrop: k, withDragHandle: E, withLines: M, attributes: L, ref: R, ...$ } = t, T = uy(), B = u || T, z = g.useRef({
    draggedValue: null,
    currentDropTarget: null
  }), _ = Ve({
    name: "Tree",
    classes: fy,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: L,
    vars: i,
    varsResolver: hy
  }), D = wx(() => m && B.clearSelected()), q = dt(R, D), F = g.useMemo(() => py(c), [c]);
  g.useEffect(() => {
    B.initialize(c);
  }, [c]);
  const I = c.map((N, P) => /* @__PURE__ */ l.jsx(Sf, {
    node: N,
    getStyles: _,
    rootIndex: P,
    expandOnClick: d,
    selectOnClick: h,
    controller: B,
    renderNode: p,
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
yc.displayName = "@mantine/core/Tree";
yc.classes = fy;
yc.varsResolver = hy;
function KC(e) {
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
function my(e, t) {
  const { created: n = [], changed: o = [], removed: r = [] } = e ?? {}, s = (c) => t ? t.has(c) : !r.includes(c), a = n.find(s) ?? o.find(s), i = a ?? r[0] ?? n[0] ?? o[0];
  return { layerId: i, layerName: i && t?.get(i), canFocus: !!a };
}
function gy(e, t, n) {
  const { project: o, documentId: r, transaction: s, version: a, actor: i, source: c, recordedAt: d, operation: u } = e, p = KC(u);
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
    ...my(e, n),
    canUndo: t && i.kind === "agent" && (p === "applied" || p === "batchApplied")
  };
}
function GC(e, t) {
  return [t, ...e.filter(
    (n) => n.transaction !== t.transaction || n.documentId !== t.documentId || n.project !== t.project
  ).slice(0, 49)];
}
function YC(e, t, n) {
  const o = e.slice().reverse();
  if (t === n) return o;
  const r = [];
  for (const s of n) {
    if (t.includes(s) || o.some((a) => a.project === s.project && a.documentId === s.documentId && a.transaction === s.transaction)) break;
    r.push(s);
  }
  return r.concat(o).slice(0, 50);
}
function XC(e, t, n) {
  const o = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
  return e.map((a) => {
    const i = gy(a, !o.has(a.project), n?.(a));
    i.projectName = t.get(a.project), o.add(a.project);
    const c = r.get(a.project) ?? /* @__PURE__ */ new Set();
    if (i.layerId && c.has(i.layerId) && (i.canFocus = !1), (a.operation === "undo" || a.operation === "redo") && s.add(a.project), !s.has(a.project)) for (const d of a.removed) c.add(d);
    return r.set(a.project, c), i;
  });
}
function JC(e, t, n, o, r) {
  const s = e.filter((d) => d.project === t && d.documentId === n), a = new Map(s.map((d) => [d.transaction, d])), i = o?.sequence ?? 0, c = s.filter((d) => d.sequence > i).map((d, u) => gy(d, u === 0, r));
  if (o)
    for (let d = o.entries.length - 1; d >= 0 && c.length < 50; d--) {
      const u = o.entries[d], { transaction: p, position: h, actor: m, kind: v, recordedAt: y, operation: x, outcome: w } = u, C = a.get(p), j = c.length === 0;
      c.push({
        project: t,
        documentId: n,
        transaction: p,
        version: h,
        actor: m,
        kind: v,
        recordedAt: y,
        operation: C?.operation ?? x?.op,
        source: C?.source,
        ...my(w ?? C, r),
        canUndo: j && o.sequence === void 0 ? void 0 : j && m.kind === "agent" && (v === "applied" || v === "batchApplied")
      });
    }
  return c;
}
function ZC(e) {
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
function oh(e) {
  return !e.includes("'") && !/[\r\n]/.test(e) ? `'${e}'` : JSON.stringify(e);
}
function vy(e) {
  const t = ["mcp", "--workspace", e.workspace], n = JSON.stringify(
    { mcpServers: { assemblash: { command: e.executable, args: t } } },
    null,
    2
  ), o = [
    "[mcp_servers.assemblash]",
    `command = ${oh(e.executable)}`,
    `args = [${t.map(oh).join(", ")}]`
  ].join(`
`);
  return [
    { id: "json", title: f("agents.jsonTitle"), hint: f("agents.jsonHint"), text: n },
    { id: "codex", title: f("agents.codexTitle"), hint: f("agents.codexHint"), text: o },
    { id: "url", title: f("agents.urlTitle"), hint: f("agents.urlHint"), text: e.mcpUrl }
  ];
}
async function yy(e) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(e);
    return;
  }
  const t = document.createElement("textarea");
  t.value = e, t.setAttribute("readonly", ""), t.style.position = "fixed", t.style.opacity = "0", document.body.append(t), t.select();
  const n = document.execCommand("copy");
  if (t.remove(), !n) throw new Error(f("agents.copyRefused"));
}
function QC({
  host: e,
  controller: t
}) {
  Le();
  const [n, o] = g.useState(null), [r, s] = g.useState(!1), a = g.useRef(e);
  a.current = e, g.useEffect(() => (t.current = (c) => {
    o(c), s(!0);
  }, () => {
    t.current = null;
  }), [t]);
  const i = n === null ? [] : vy(n);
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
        /* @__PURE__ */ l.jsx(Nn, { align: "center", justify: "between", gap: "3", mb: "md", children: /* @__PURE__ */ l.jsxs("div", { children: [
          /* @__PURE__ */ l.jsx(G, { component: "p", size: "xs", fw: 600, mb: 4, style: { letterSpacing: "0.08em" }, children: f("agents.protocol") }),
          /* @__PURE__ */ l.jsx(Np, { order: 2, size: "h2", m: 0, children: f("agents.dialogTitle") })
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
        /* @__PURE__ */ l.jsx(he, { id: "agents-blocks", gap: "md", children: i.map((c) => /* @__PURE__ */ l.jsxs(he, { component: "section", className: "agent-block", "data-block": c.id, gap: "xs", children: [
          /* @__PURE__ */ l.jsxs(Nn, { align: "center", justify: "between", gap: "md", my: "sm", children: [
            /* @__PURE__ */ l.jsx(Np, { order: 3, size: "h4", m: 0, children: c.title }),
            /* @__PURE__ */ l.jsxs(
              ee,
              {
                size: "xs",
                variant: "light",
                className: "agent-copy",
                onClick: () => {
                  yy(c.text).then(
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
        /* @__PURE__ */ l.jsx(Nn, { justify: "flex-end", gap: "md", mt: "lg", children: /* @__PURE__ */ l.jsx(ee, { id: "agents-done", onClick: () => s(!1), children: f("common.done") }) })
      ]
    }
  );
}
function eE(e) {
  const t = document.createElement("div");
  t.dataset.island = "agents", document.body.append(t);
  const n = { current: null };
  He("agents", t, /* @__PURE__ */ l.jsx(QC, { host: e, controller: n }));
  async function o() {
    try {
      const s = await Gi();
      n.current?.(s);
    } catch (s) {
      const a = s instanceof Ce ? s.message : String(s);
      e.say(f("agents.openError", { error: a }), "error");
      return;
    }
  }
  async function r() {
    try {
      const a = vy(await Gi()).find((i) => i.id === "json");
      await yy(a.text), e.say(f("agents.copied", { title: f("home.mcpConfig") }));
    } catch (s) {
      e.say(f("agents.copyError", { error: String(s) }), "error");
    }
  }
  return { open: o, copyConfig: r };
}
const by = [
  { id: "png", label: "PNG", detail: "export.pngDetail", icon: "ph-image" },
  { id: "svg", label: "SVG", detail: "export.svgDetail", icon: "ph-file-svg" },
  { id: "pdf", label: "PDF", detail: "export.pdfDetail", icon: "ph-file-pdf" },
  { id: "jpeg", label: "JPEG", detail: "export.jpegDetail", icon: "ph-file-jpg" },
  { id: "webp", label: "WebP", detail: "export.webpDetail", icon: "ph-file-image" }
];
function wy(e) {
  return e === "jpeg" ? "jpg" : e;
}
const rh = "original", ui = 90, Li = "raster", $i = "canvas", sh = 25.4 / 72, fi = 0.1, tE = [
  { id: "raster", label: "export.pdfModeRaster", detail: "export.pdfModeRasterDetail", icon: "ph-image" },
  { id: "vector", label: "export.pdfModeVector", detail: "export.pdfModeVectorDetail", icon: "ph-bezier-curve" }
], nE = [
  { id: "canvas", label: "export.pageSizeCanvas", icon: "ph-frame-corners" },
  { id: "a4", label: "export.pageSizeA4", icon: "ph-file" },
  { id: "a3", label: "export.pageSizeA3", icon: "ph-files" },
  { id: "letter", label: "export.pageSizeLetter", icon: "ph-file-text" }
], oE = {
  a4: [210, 297],
  a3: [297, 420],
  letter: [215.9, 279.4]
};
function ed(e, t) {
  const n = e.canvas.width, o = e.canvas.height, r = n > o;
  if (t === "canvas") {
    const y = n * sh, x = o * sh;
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
  const [s, a] = oE[t], i = r ? a : s, c = r ? s : a;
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
  const d = Math.min(i / n, c / o), u = n * d, p = o * d, h = Math.max(0, (i - u) / 2), m = Math.max(0, (c - p) / 2), v = h >= fi || m >= fi;
  return {
    pageSize: t,
    pageWidthMm: i,
    pageHeightMm: c,
    artworkWidthMm: u,
    artworkHeightMm: p,
    padXMm: v && h >= fi ? h : 0,
    padYMm: v && m >= fi ? m : 0,
    hasPadding: v,
    landscape: r
  };
}
function rE(e) {
  return Math.round(e * 10) / 10;
}
const sE = /^page\s+(\d+)(?:,\s*layer\s+([^:]+))?:\s*rasterized effect\s*\((.+)\)$/;
function aE(e) {
  if (!e || e.length === 0) return [];
  const t = [];
  for (const n of e) {
    if (n.code !== "pdfVectorFallback") continue;
    const o = sE.exec(n.message.trim()), r = o ? Number(o[1]) : null, s = o?.[2]?.trim() || null, a = n.layerId ?? s, i = o?.[3]?.trim() || null, c = n.project ?? null;
    t.push({ page: r, layerId: a, project: c, reason: i, message: n.message });
  }
  return t;
}
function ah(e) {
  const t = e.canvas.bleed;
  return t ? [t.top, t.right, t.bottom, t.left].some((n) => typeof n == "number" && n > 0) : !1;
}
function iE(e, t) {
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
        pdfMode: e.pdfMode ?? Li,
        pageSize: e.pageSize ?? $i
      };
      return e.pageSet && (n.pages = e.pageSet), n;
    }
  }
}
function lE(e, t, n, o, r = !1) {
  if (e === "svg" && !r)
    return {
      url: xx(t, Me(n)),
      filename: `${o}.svg`
    };
  const s = wy(e);
  return { url: Yi(t, o, s), filename: `${o}.${s}` };
}
const td = [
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
], cE = 60;
function ih(e) {
  return !e || e.pages.length === 0 ? null : {
    named: jx(e),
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
function dE(e, t) {
  return e.length === t.length && e.every((n, o) => n.id === t[o].id);
}
function uE(e, t) {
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
function pi(e) {
  const t = [...new Set(e)].sort((o, r) => o - r), n = [];
  for (let o = 0; o < t.length; o += 1) {
    const r = t[o];
    for (; t[o + 1] === t[o] + 1; ) o += 1;
    const s = t[o];
    n.push(r === s ? `${r}` : `${r}-${s}`);
  }
  return n.join(",");
}
function lh(e, t) {
  return e.filter((n) => t.has(n.id)).map((n) => n.number);
}
function fE(e, t, n) {
  return e === "auto" ? t ? "all" : "this" : e === "set" ? t && n ? "set" : t ? "all" : "this" : e;
}
function pE(e, t, n, o) {
  return t === "all" ? [...e] : t === "selected" ? e.filter((r) => o.has(r.id)) : e.filter((r) => r.id === n);
}
function hE(e, t) {
  return new Set(e.filter((n) => t.has(n.id)).map((n) => n.id));
}
function ch(e, t) {
  return t === null || e.length === 0 ? 1 : t / Math.max(...e.map((n) => Math.max(n.width, n.height)));
}
function hi(e, t) {
  return {
    width: Math.max(1, Math.round(e.width * t)),
    height: Math.max(1, Math.round(e.height * t))
  };
}
function mE(e) {
  return e.some((t) => t.width !== e[0].width || t.height !== e[0].height);
}
function xy(e, t) {
  const n = String(t.at(-1)?.number ?? 0).length;
  return e.slice(0, cE - 1 - n);
}
function gE(e, t, n) {
  const o = String(t.at(-1)?.number ?? 0).length, r = xy(e, t);
  return t.map((s) => `${r}-${String(s.number).padStart(o, "0")}.${n}`);
}
function vE(e, t, n) {
  const o = e.pages.map((r) => r.id);
  return e.named ? {
    pageIds: t.map((r) => r.id),
    expectedPages: o,
    ...!n && t.length > 1 ? { separateFiles: !0 } : {}
  } : { expectedPages: o };
}
const yE = 144;
function bE(e, t) {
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
function wE({ text: e, retry: t }) {
  return /* @__PURE__ */ l.jsx(za, { id: "export-pages-error", color: "red", role: "alert", children: /* @__PURE__ */ l.jsxs(we, { justify: "space-between", gap: "sm", children: [
    /* @__PURE__ */ l.jsx(G, { size: "sm", children: e }),
    /* @__PURE__ */ l.jsx(ee, { type: "button", size: "compact-sm", variant: "default", onClick: t, children: f("export.pagesRetry") })
  ] }) });
}
function xE(e) {
  const { pages: t, scope: n, selected: o } = e;
  return /* @__PURE__ */ l.jsxs(he, { gap: "xs", children: [
    /* @__PURE__ */ l.jsx(G, { fw: 600, children: f("export.pages") }),
    /* @__PURE__ */ l.jsx(we, { id: "export-pages", role: "radiogroup", "aria-label": f("export.pages"), grow: !0, gap: "xs", onKeyDown: e.onKeyDown, children: e.options.map((r) => /* @__PURE__ */ l.jsx(
      Ht,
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
        children: /* @__PURE__ */ l.jsxs(we, { gap: "xs", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${r.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx("b", { children: r.label })
        ] })
      },
      r.id
    )) }),
    n === "selected" ? /* @__PURE__ */ l.jsxs(he, { gap: "xs", children: [
      /* @__PURE__ */ l.jsxs(we, { align: "flex-end", justify: "space-between", gap: "sm", children: [
        /* @__PURE__ */ l.jsx(
          et,
          {
            id: "export-range",
            label: f("export.range"),
            placeholder: `1-${t.length}`,
            value: e.range,
            error: e.problem ? bE(e.problem, t.length) : null,
            autoComplete: "off",
            onChange: (r) => e.onRange(r.currentTarget.value),
            style: { flex: "1 1 14rem" }
          }
        ),
        /* @__PURE__ */ l.jsx(G, { id: "export-selected-count", size: "sm", "aria-live": "polite", "data-count": o.size, children: Be("export.selectedCount", o.size, { total: le(t.length) }) })
      ] }),
      /* @__PURE__ */ l.jsx("div", { id: "export-page-list", role: "group", "aria-label": f("export.pagesSelected"), className: "export-page-list", children: t.map((r) => {
        const s = f("pages.pageName", { index: le(r.number) }), a = Math.min(1, yE / Math.max(r.width, r.height));
        return /* @__PURE__ */ l.jsxs("label", { className: "export-page", "data-page-id": r.id, "data-checked": o.has(r.id), children: [
          /* @__PURE__ */ l.jsx("span", { className: "export-page-image", children: /* @__PURE__ */ l.jsx("img", { loading: "lazy", decoding: "async", alt: "", src: pr(e.project, r.version, a, { pageId: r.id, encode: "fast" }) }) }),
          /* @__PURE__ */ l.jsx(
            In,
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
const jE = {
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
function Od(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function to(e, t = "?") {
  return typeof e == "string" && e.length > 0 ? e : t;
}
function dh(e) {
  return typeof e == "number" ? le(e) : "?";
}
const SE = /* @__PURE__ */ new Set([
  "unsupportedTextRuns",
  "textFontDataUnavailable",
  "invalidTextFontData",
  "incompatibleTextCluster",
  "invalidTextSpacing",
  "invalidTextGeometry",
  "textLayoutFailed",
  "textFilterBounds"
]);
function kE(e) {
  const t = Od(e.details);
  if (e.code === "missingFont") {
    const o = typeof t.weight == "number" ? ` ${t.weight}` : "", r = t.style === "italic" ? ` ${f("runs.italic")}` : "";
    return { text: f("review.missingFont", { font: `${to(t.family)}${o}${r}` }), engine: null };
  }
  if (e.code === "missingTextGlyph") return { text: f("review.missingGlyph"), engine: e.message };
  if (SE.has(e.code)) return { text: f("review.textFails"), engine: e.message };
  if (e.code === "assetChanged") return { text: f("review.pictureFails"), engine: e.message };
  const n = bc(e);
  return n ? { text: n, engine: null } : { text: f("review.pageFails"), engine: e.message };
}
function bc(e) {
  const t = jE[e.code];
  if (t) return f(t);
  const n = Od(e.details);
  switch (e.code) {
    case "pageSetNotFound":
      return f("refusals.pageSetNotFound", { set: to(n.name) });
    case "pageSetMalformed":
      return f("refusals.pageSetMalformed", { set: to(n.set) });
    case "pageSetMemberMissing": {
      const r = (Array.isArray(n.missing) ? n.missing : []).map((s) => to(Od(s).name)).join(", ");
      return f("refusals.pageSetMemberMissing", { set: to(n.set), names: r || "?" });
    }
    case "pageSetLoop": {
      const o = Array.isArray(n.chain) ? n.chain.map((r) => to(r)) : [];
      return f("refusals.pageSetLoop", { set: o[0] ?? "?", chain: o.join(" → ") || "?" });
    }
    case "pageSetDuplicatePage": {
      const o = (r) => typeof r == "number" ? String(r + 1) : "?";
      return f("refusals.pageSetDuplicatePage", {
        set: to(n.set),
        project: to(n.project),
        first: o(n.first),
        second: o(n.second)
      });
    }
    case "projectNameNotFree":
      return f(
        n.reason === "unfinishedCopy" ? "refusals.projectNameUnfinishedCopy" : n.reason === "claimed" ? "refusals.projectNameClaimed" : "refusals.projectNameLeftovers",
        { project: to(n.id) }
      );
    case "exportPageLimitExceeded":
    case "pdfPageLimitExceeded":
      return f("refusals.exportPageLimit", { count: dh(n.pages), limit: dh(n.limit) });
    case "exportPixelLimitExceeded":
    case "pdfPixelLimitExceeded":
      return f("refusals.exportPixelLimit");
    default:
      return null;
  }
}
function CE(e, t, n) {
  const { quality: o, pageSize: r, ...s } = n;
  return JSON.stringify([e, t, s]);
}
function nd(e, t, n) {
  return e.pages.every((o) => {
    if (o.project !== t) return !0;
    const r = n?.pages.find((s) => s.id === o.pageId);
    return !r || r.revision === null || r.revision === o.revision;
  });
}
function EE(e, t) {
  return e.page ? e.page.project !== t ? "other" : e.layerId ? "layer" : e.code === "marginsLeaveNoSafeArea" ? "canvas" : "page" : null;
}
function od(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function Dn(e) {
  const t = typeof e == "string" && e !== "" ? Number(e) : typeof e == "number" ? e : NaN;
  return Number.isFinite(t) ? le(t) : "?";
}
function zd(e) {
  return typeof e == "string" && e !== "" ? f("review.layer", { name: e }) : f("review.layerWithoutName");
}
const uh = {
  top: "review.top",
  right: "review.right",
  bottom: "review.bottom",
  left: "review.left"
}, NE = {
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
function rd(e, t) {
  return (Array.isArray(e) ? e : []).map((o) => {
    const r = t[String(o)];
    return r ? f(r) : String(o);
  }).join(", ") || "?";
}
function PE(e, t, n, o) {
  const r = od(o), s = zd(t), a = (i) => ({ text: i, engine: null });
  switch (e) {
    case "contentOutsideMargins":
      return a(f("review.contentOutsideMargins", { layer: s, sides: rd(r.sides, uh) }));
    case "contentInsideBleed":
      return a(f("review.contentInsideBleed", { layer: s, sides: rd(r.sides, uh) }));
    case "marginsLeaveNoSafeArea": {
      const i = (c, d) => c === void 0 ? [] : [f(d, {
        margins: Dn(od(c).margins),
        canvas: Dn(od(c).canvas)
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
      return a(f("review.wordBrokenMidWord", { layer: s, width: Dn(r.width) }));
    case "textOverflowsBox":
      return a(f("review.textOverflowsBox", {
        layer: s,
        needed: Dn(r.needed),
        height: Dn(r.height)
      }));
    case "textCoveredByLayer":
      return a(f("review.textCoveredByLayer", {
        layer: s,
        above: zd(r.coveredByName),
        percent: Dn(r.percent)
      }));
    case "assetBelowTargetResolution":
      return a(f("review.assetBelowTargetResolution", {
        layer: s,
        source: `${Dn(r.sourceWidth)} × ${Dn(r.sourceHeight)}`,
        output: `${Dn(r.outputWidth)} × ${Dn(r.outputHeight)}`
      }));
    case "pdfVectorFallback":
      return a(f("review.pdfVectorFallback", { layer: s, effects: rd(r.effects, NE) }));
    case "cannotMeasureText":
      return { text: f("review.cannotMeasureText", { layer: s }), engine: n };
    default:
      return a(n);
  }
}
function TE(e) {
  const t = [], n = /* @__PURE__ */ new Map(), o = (s) => {
    const a = JSON.stringify([s.page?.project, s.page?.pageId, s.code, s.layerId]), i = n.get(a) ?? 0;
    n.set(a, i + 1), t.push({ key: `${a}${i}`, ...s });
  }, r = (s, a, i, c) => o({
    code: s.code,
    refused: !0,
    page: a,
    layerId: s.layerId ?? null,
    engine: c,
    text: s.layerId ? `${zd(s.layerName)}: ${i}` : i
  });
  if (e.refusal) {
    const s = bc(e.refusal);
    r(e.refusal, null, s ?? e.refusal.message, null);
  }
  for (const s of e.pages) {
    if (s.refusal) {
      const { text: a, engine: i } = kE(s.refusal);
      r(s.refusal, s, a, i);
    }
    for (const a of s.warnings)
      o({
        code: a.code,
        refused: !1,
        page: s,
        layerId: a.layerId ?? null,
        ...PE(a.code, a.layerName, a.message, a.details)
      });
  }
  return t;
}
const RE = 500, IE = 3e3, ME = {
  now: () => performance.now(),
  start: (e, t) => setTimeout(e, t),
  stop: (e) => clearTimeout(e)
};
class jy {
  constructor(t, n = ME) {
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
  hint(t = RE) {
    const n = this.clock.now();
    this.due !== null && this.firstHint === null || (this.firstHint ??= n, this.due = Math.max(this.notBefore, Math.min(n + t, this.firstHint + IE)), this.plan());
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
function AE(e) {
  const t = g.useRef(e);
  t.current = e;
  const [n, o] = g.useState(!1), [r, s] = g.useState(!1), [a, i] = g.useState(null), [c, d] = g.useState(null), [u, p] = g.useState(0), h = g.useRef(0), [m, v] = g.useState(0), y = g.useRef(0), x = g.useRef(null), w = g.useRef(null), C = g.useRef(!1), j = g.useRef(null);
  j.current ??= new jy(async () => {
    const T = y.current, B = () => T !== y.current;
    s(!0);
    try {
      await t.current.settled();
      const z = t.current.request;
      if (B() || !z) return;
      x.current = z.key;
      const _ = h.current;
      try {
        if (w.current = await mp(), B()) return;
        const D = await Sx(z.project, z.name, z.scale, z.options);
        if (B()) return;
        if (C.current = !1, D === null) {
          i(null), d(f("export.reviewUnavailable"));
          return;
        }
        d(null), i({ answer: D, key: z.key, doubts: _, at: /* @__PURE__ */ new Date() });
        const q = t.current;
        q.project && !nd(D, q.project, q.list) && q.readList();
      } catch (D) {
        if (B()) return;
        if (D instanceof Ce && (D.code === "pageListChanged" || D.code === "noSuchPage")) {
          C.current = !0, t.current.readList();
          return;
        }
        D instanceof Ce && i(null), d(t.current.explain(D));
      }
    } finally {
      B() || s(!1);
    }
  });
  const k = j.current, E = (T) => {
    h.current += 1, p(h.current), k.hint(T);
  }, { request: M, project: L, list: R } = e, $ = M?.key ?? null;
  return g.useEffect(() => {
    !n || $ === null || $ === x.current || (x.current = $, k.now());
  }, [n, $, k]), g.useEffect(() => {
    !n || $ === null || !L || k.active || (C.current ? (C.current = !1, k.hint()) : a && a.key === $ && !nd(a.answer, L, R) && k.hint(0));
  }, [n, $, L, R, a, k]), g.useEffect(() => () => {
    y.current += 1, k.cancel();
  }, [k]), {
    on: n,
    checking: r,
    held: a,
    failure: c,
    asks: m,
    current: a !== null && c === null && a.key === $ && a.doubts === u && L !== null && nd(a.answer, L, R),
    press() {
      r || $ === null || (x.current = $, v(m + 1), o(!0), k.now());
    },
    reset(T) {
      y.current += 1, x.current = null, C.current = !1, w.current = null, k.cancel(), T && v(m + 1), o(T), s(!1), i(null), d(null);
    },
    changed(T, B) {
      if (!n) return;
      (t.current.request?.options.pages !== void 0 && (T === null || a === null || a.answer.pages.some((D) => D.project === T)) || B && T === t.current.project) && E();
    },
    async recheckFonts() {
      const T = w.current, B = y.current;
      if (!n || T === null) return;
      const z = await mp().catch(() => null);
      B === y.current && w.current === T && z !== T && E(0);
    }
  };
}
const fh = 200;
function LE({ review: e, project: t, set: n, onShow: o }) {
  const [r, s] = g.useState(fh), a = g.useRef(null), i = g.useRef(null), c = g.useRef(null), d = g.useRef(0), u = g.useRef(null), p = g.useRef(null), h = g.useRef(null), m = e.held ? TE(e.held.answer) : [], v = m.slice(0, r);
  g.useEffect(() => {
    if (p.current !== null) {
      const E = [...i.current?.querySelectorAll("[data-review-row]") ?? []].find((M) => M.dataset.reviewRow === p.current);
      p.current = null, (E?.querySelector("button") ?? E)?.focus();
      return;
    }
    !u.current || u.current.isConnected || (u.current = null, (!document.activeElement || document.activeElement === document.body) && a.current?.focus());
  });
  const y = !e.checking && (e.held !== null || e.failure !== null);
  g.useEffect(() => {
    d.current !== e.asks && (y && (d.current = e.asks), c.current?.scrollIntoView({ block: "nearest" }));
  }, [e.asks, y]);
  const x = e.held?.answer.pages.length ?? 0, w = e.held ? m.length === 0 ? Be("export.reviewNone", x) : Be("export.reviewCount", m.length) : "", C = e.checking ? f("export.reviewChecking") : e.held && !e.current ? f("export.reviewOld") : e.held && n ? f("export.reviewAt", { time: uj(e.held.at) }) : "", j = [];
  for (const E of v) {
    const M = E.page ? `${E.page.project}
${E.page.pageId}` : "";
    if (j.at(-1)?.key !== M) {
      const L = E.page && le(E.page.number);
      j.push({
        key: M,
        heading: !E.page || !L ? f("export.reviewAllPages") : n ? f("export.reviewPageOf", { page: L, project: E.page.project }) : f("pages.pageName", { index: L }),
        rows: []
      });
    }
    j.at(-1).rows.push(E);
  }
  function k(E) {
    const M = EE(E, t);
    return M === null ? null : M === "other" ? /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: f("export.reviewOther", { project: E.page.project }) }) : /* @__PURE__ */ l.jsx(
      ee,
      {
        type: "button",
        size: "compact-xs",
        variant: "default",
        "aria-describedby": `review-${m.indexOf(E)}`,
        onClick: (L) => {
          L.detail < 2 && o(E);
        },
        onKeyDown: (L) => {
          L.key === "Enter" && (L.preventDefault(), L.repeat || (h.current = E.key));
        },
        onKeyUp: (L) => {
          L.key !== "Enter" || h.current !== E.key || (h.current = null, o(E));
        },
        children: f(M === "layer" ? "export.reviewShowLayer" : M === "canvas" ? "export.reviewCanvas" : "export.reviewShowPage")
      }
    );
  }
  return /* @__PURE__ */ l.jsx(
    Ht,
    {
      id: "export-review",
      ref: c,
      component: "section",
      "aria-labelledby": "export-review-title",
      withBorder: !0,
      p: "sm",
      "data-current": e.current,
      "data-checking": e.checking,
      children: /* @__PURE__ */ l.jsxs(he, { gap: "xs", children: [
        /* @__PURE__ */ l.jsxs(we, { justify: "space-between", gap: "sm", children: [
          /* @__PURE__ */ l.jsx(G, { id: "export-review-title", component: "h3", ref: a, tabIndex: -1, size: "sm", fw: 600, children: f("export.reviewTitle") }),
          /* @__PURE__ */ l.jsx(G, { id: "export-review-state", size: "xs", children: C })
        ] }),
        /* @__PURE__ */ l.jsx(G, { id: "export-review-count", size: "sm", "aria-live": "polite", "data-count": m.length, children: w }),
        e.failure ? /* @__PURE__ */ l.jsx(G, { id: "export-review-error", role: "alert", size: "sm", c: "red", children: e.failure }) : null,
        m.length > 0 ? /* @__PURE__ */ l.jsxs(
          "div",
          {
            id: "export-review-list",
            ref: i,
            onFocus: (E) => {
              u.current = E.target;
            },
            onBlur: (E) => {
              E.relatedTarget && (u.current = null);
            },
            children: [
              j.map((E) => /* @__PURE__ */ l.jsxs("section", { children: [
                /* @__PURE__ */ l.jsx(G, { component: "h4", size: "xs", fw: 600, c: "dimmed", children: E.heading }),
                /* @__PURE__ */ l.jsx("ul", { children: E.rows.map((M) => /* @__PURE__ */ l.jsxs(
                  "li",
                  {
                    tabIndex: -1,
                    "data-review-row": M.key,
                    "data-code": M.code,
                    "data-page": M.page?.number ?? "",
                    "data-project": M.page?.project ?? "",
                    "data-layer": M.layerId ?? "",
                    children: [
                      /* @__PURE__ */ l.jsxs("div", { id: `review-${m.indexOf(M)}`, children: [
                        M.refused ? /* @__PURE__ */ l.jsx(Ql, { size: "xs", color: "red", variant: "light", children: f("export.reviewRefused") }) : null,
                        /* @__PURE__ */ l.jsx(G, { size: "sm", children: M.text }),
                        M.engine ? /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", lang: "en", children: M.engine }) : null
                      ] }),
                      k(M)
                    ]
                  },
                  M.key
                )) })
              ] }, E.key)),
              m.length > v.length ? /* @__PURE__ */ l.jsx(ee, { id: "export-review-more", type: "button", size: "compact-sm", variant: "default", onClick: () => {
                p.current = m[r]?.key ?? null, s(r + fh);
              }, children: f("export.reviewMore", { count: le(m.length - v.length) }) }) : null
            ]
          }
        ) : null
      ] })
    }
  );
}
const $E = 4294967295, DE = 65535, OE = 33, Fd = 30, _d = 46, zE = Uint32Array.from({ length: 256 }, (e, t) => {
  let n = t;
  for (let o = 0; o < 8; o += 1) n = n & 1 ? n >>> 1 ^ 3988292384 : n >>> 1;
  return n >>> 0;
});
function FE(e) {
  let t = 4294967295;
  for (let n = 0; n < e.length; n += 1)
    t = zE[(t ^ e[n]) & 255] ^ t >>> 8;
  return (t ^ 4294967295) >>> 0;
}
function _E(e) {
  return e.reduce(
    (t, n) => t + Fd + _d + 2 * n.name.length + n.data.size,
    22
  );
}
async function BE(e) {
  if (_E(e) > $E || e.length > DE)
    throw new RangeError("the files are too large for one ZIP");
  const t = [], n = [];
  let o = 0, r = 0;
  for (const a of e) {
    const i = new TextEncoder().encode(a.name), c = FE(new Uint8Array(await a.data.arrayBuffer())), d = (h, m) => {
      h.setUint16(m, 20, !0), h.setUint16(m + 8, OE, !0), h.setUint32(m + 10, c, !0), h.setUint32(m + 14, a.data.size, !0), h.setUint32(m + 18, a.data.size, !0), h.setUint16(m + 22, i.length, !0);
    }, u = new DataView(new ArrayBuffer(Fd));
    u.setUint32(0, 67324752, !0), d(u, 4), t.push(u.buffer, i, a.data);
    const p = new DataView(new ArrayBuffer(_d));
    p.setUint32(0, 33639248, !0), p.setUint16(4, 20, !0), d(p, 6), p.setUint32(42, o, !0), n.push(p.buffer, i), o += Fd + i.length + a.data.size, r += _d + i.length;
  }
  const s = new DataView(new ArrayBuffer(22));
  return s.setUint32(0, 101010256, !0), s.setUint16(8, e.length, !0), s.setUint16(10, e.length, !0), s.setUint32(12, r, !0), s.setUint32(16, o, !0), new Blob([...t, ...n, s.buffer], { type: "application/zip" });
}
const VE = 0.5;
function Vs(e, t = !1) {
  return {
    textAlign: "left",
    cursor: t ? "not-allowed" : "pointer",
    // A disabled choice must look disabled, not only act disabled (1.17.0).
    // The same factor applies in both themes: it dims the label and the box.
    opacity: t ? VE : 1,
    ...e ? {
      backgroundColor: "var(--color-accent-soft)",
      color: "var(--color-ink)",
      borderColor: "var(--color-accent)",
      boxShadow: "inset 3px 0 var(--color-accent)"
    } : {}
  };
}
function HE(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function mi(e) {
  return e.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "assemblash-export";
}
function qE(e) {
  return e < 1024 ? f("export.bytes", { count: le(e) }) : e < 1024 * 1024 ? `${le(Math.round(e / 102.4) / 10)} KB` : `${le(Math.round(e / (1024 * 1024) * 10) / 10)} MB`;
}
function Hs(e) {
  return by.find((t) => t.id === e)?.label ?? e.toUpperCase();
}
function sd(e) {
  return e instanceof Ce ? bc(e) ?? `${e.message} (${e.code})` : f("errors.unexpected", { message: String(e) });
}
function Vt(e) {
  return le(rE(e));
}
function WE(e) {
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
function qs(e) {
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
const ph = 3;
function UE({ layout: e, page: t, note: n }) {
  const i = e.pageWidthMm > 0 && e.pageHeightMm > 0 ? Math.min(44 / e.pageWidthMm, 36 / e.pageHeightMm) : 1, c = Math.max(4, e.pageWidthMm * i), d = Math.max(4, e.pageHeightMm * i), u = (52 - c) / 2, p = (44 - d) / 2, h = Math.max(2, e.artworkWidthMm * i), m = Math.max(2, e.artworkHeightMm * i), v = (52 - h) / 2, y = (44 - m) / 2, x = e.pageSize === "canvas" ? f("export.pagePreviewCanvasSize", {
    width: Vt(e.pageWidthMm),
    height: Vt(e.pageHeightMm),
    ptWidth: le(t.width),
    ptHeight: le(t.height)
  }) : f("export.pagePreviewSize", {
    width: Vt(e.pageWidthMm),
    height: Vt(e.pageHeightMm)
  }), w = e.hasPadding ? e.padYMm > 0 ? f("export.pagePreviewPadVertical", {
    width: Vt(e.artworkWidthMm),
    height: Vt(e.artworkHeightMm),
    pad: Vt(e.padYMm)
  }) : f("export.pagePreviewPadHorizontal", {
    width: Vt(e.artworkWidthMm),
    height: Vt(e.artworkHeightMm),
    pad: Vt(e.padXMm)
  }) : f("export.pagePreviewExact");
  return /* @__PURE__ */ l.jsx(Ht, { id: "export-page-preview", "data-has-padding": e.hasPadding ? "true" : "false", withBorder: !0, p: "xs", style: {
    backgroundColor: "var(--color-surface-subtle)",
    color: "var(--color-ink)",
    borderColor: "var(--color-line)"
  }, children: /* @__PURE__ */ l.jsxs(we, { gap: "sm", align: "center", wrap: "nowrap", children: [
    /* @__PURE__ */ l.jsxs("svg", { width: 52, height: 44, viewBox: "0 0 52 44", role: "img", "aria-label": f("export.pagePreviewAlt"), style: { flexShrink: 0 }, children: [
      /* @__PURE__ */ l.jsx("rect", { x: u, y: p, width: c, height: d, fill: "#ffffff", stroke: "var(--color-line-strong)", strokeWidth: 1, rx: 1 }),
      /* @__PURE__ */ l.jsx("rect", { x: v, y, width: h, height: m, fill: "var(--color-accent-soft)", stroke: "var(--color-accent)", strokeWidth: 1 })
    ] }),
    /* @__PURE__ */ l.jsxs(he, { gap: 2, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ l.jsx(G, { id: "export-page-size-mm", size: "sm", fw: 600, children: x }),
      /* @__PURE__ */ l.jsx(G, { id: "export-page-padding", size: "xs", children: w }),
      n ? /* @__PURE__ */ l.jsx(G, { id: "export-page-mixed", size: "xs", children: n }) : null
    ] })
  ] }) });
}
function KE({ host: e, controller: t }) {
  const [n, o] = g.useState("png"), [r, s] = g.useState(rh), [a, i] = g.useState(ui), [c, d] = g.useState(!1), [u, p] = g.useState("auto"), [h, m] = g.useState({ status: "loading" }), [v, y] = g.useState(null), [x, w] = g.useState(/* @__PURE__ */ new Set()), [C, j] = g.useState(""), [k, E] = g.useState(null), [M, L] = g.useState(Li), [R, $] = g.useState($i), [T, B] = g.useState("assemblash-export"), [z, _] = g.useState(null), [D, q] = g.useState([]), [F, I] = g.useState(0), [N, P] = g.useState(null), [O, H] = g.useState(!1), [A, V] = g.useState(!1), [W, Q] = g.useState(null), [te, de] = g.useState(null), [ue, $e] = g.useState(null);
  Le();
  const se = g.useRef(null), X = g.useRef(0), ae = g.useRef(null), pe = g.useRef(0), [Ne, ne] = g.useState(!1), [Y, K] = g.useState(!1), J = g.useRef(null), fe = g.useRef(null), Te = g.useRef(null);
  Te.current ??= new jy(() => ri.current());
  const Re = e.document(), me = n === "pdf", je = n === "svg" || me && M === "vector", it = td.find((U) => U.id === r) ?? td[0], Se = h.status === "ready" ? h.list : null, xe = Se !== null && Se.pages.length > 1, lt = fE(u, me, te !== null), Oe = lt === "set" && te !== null;
  fe.current = Se;
  const vn = Se !== null && v === null, Gn = vn && lt === "this", Ie = Oe || !Se ? null : Gn ? [] : xe ? pE(Se.pages, lt === "set" ? "all" : lt, v, x) : [...Se.pages], Ke = Ie?.[0] ?? (Re ? { width: Re.canvas.width, height: Re.canvas.height } : null), gt = Ke ? { canvas: { width: Ke.width, height: Ke.height } } : null, Eo = Ie !== null && mE(Ie), Yn = Ie ? Ie.some((U) => U.bleed) || !xe && Re !== null && ah(Re) : Re !== null && ah(Re), ft = !me && Ie !== null && Ie.length > 1, Gt = me && gt ? ed(gt, R) : null, No = xe && lt === "selected" ? k ?? (x.size === 0 ? { kind: "empty", value: "" } : null) : null, Xn = h.status !== "ready" || No !== null || Ie !== null && Ie.length === 0;
  function Qo(U) {
    const ke = Ie?.length ? Ie : Ke ? [Ke] : [];
    return je ? 1 : ch(ke, U);
  }
  function Dr() {
    se.current && URL.revokeObjectURL(se.current), se.current = null, $e(null), P(null), _(null), q([]), I(0);
  }
  function Ae() {
    X.current += 1, H(!1), Dr();
  }
  async function Ze(U, ke, _e, { again: Xe = !1, pick: $n = !0 } = {}) {
    pe.current += 1;
    const er = pe.current;
    m({ status: "loading", again: Xe }), ne(!1);
    try {
      const Nt = ih(await Sd(U));
      if (er !== pe.current) return;
      const Yt = Nt?.pages ?? [], Xt = e.document()?.id, Bs = Yt.find((qe) => qe.id === ke) ?? ($n ? Yt.find((qe) => qe.id === Xt) ?? Yt[0] : null) ?? null, bn = hE(Yt, _e);
      y(Bs?.id ?? null), w(bn), j(pi(lh(Yt, bn))), E(null), m({ status: "ready", list: Nt });
    } catch (Nt) {
      er === pe.current && m({ status: "failed", text: sd(Nt) });
    }
  }
  const yn = g.useRef(async () => {
  }), ri = g.useRef(async () => {
  });
  ri.current = async () => {
    const U = ae.current, ke = pe.current;
    if (U === null) return;
    const _e = ih(await Sd(U)), Xe = fe.current;
    if (ke !== pe.current || !_e || !Xe) return;
    const $n = dE(Xe.pages, _e.pages);
    $n && m({ status: "ready", list: _e }), ne(!$n), $n && await yn.current();
  };
  function oe() {
    W && (Ae(), Ze(W, v, x, { again: !0, pick: !1 }), window.document.getElementById("export-confirm")?.focus());
  }
  function ve(U) {
    U !== lt && (Ae(), p(U), U === "selected" && Se && x.size === 0 && v && Jn(/* @__PURE__ */ new Set([v])));
  }
  function Jn(U) {
    w(U), j(Se ? pi(lh(Se.pages, U)) : ""), E(null);
  }
  function Po(U, ke) {
    Ae();
    const _e = new Set(x);
    ke ? _e.add(U) : _e.delete(U), Jn(_e);
  }
  function Lt(U) {
    if (Ae(), j(U), !Se) return;
    const ke = uE(U, Se.pages.length);
    E(ke.ok ? null : ke.problem), ke.ok ? w(new Set(ke.numbers.map((_e) => Se.pages[_e - 1].id))) : ke.problem.kind === "empty" && w(/* @__PURE__ */ new Set());
  }
  function vt() {
    if (!Ke || !gt) return f("export.noProject");
    if (h.status === "loading") return f("export.pagesLoading");
    if (h.status === "failed") return "";
    if (Oe && te)
      return M === "vector" ? f("export.pageSetVectorSummary", { count: le(te.count), set: te.set }) : f("export.pageSetSummary", { count: le(te.count), set: te.set });
    if (Gn) return f("export.pageRemoved");
    if (No || Ie && Ie.length === 0) return f("export.noPages");
    if (ft && Ie) {
      const Xt = gE(mi(T), Ie, wy(n)), Bs = Xt.length > ph ? `${Xt.slice(0, ph - 1).join(", ")} … ${Xt.at(-1)}` : Xt.join(", ");
      return `${Be("export.batchSummary", Xt.length, { format: Hs(n), pages: pi(Ie.map((bn) => bn.number)) })} ${Bs}`;
    }
    const U = hi(Ke, Qo(it.longEdge)), ke = `${le(U.width)} × ${le(U.height)}`;
    if (n === "svg") return `${ke} · ${f("export.svgSummary")}`;
    if (!me) return `${ke} · ${f("export.imageSummary", { format: Hs(n) })}`;
    const _e = ed(gt, R), Xe = Vt(_e.pageWidthMm), $n = Vt(_e.pageHeightMm), er = M === "vector" ? f("export.vectorPdfSummary", { width: Xe, height: $n }) : f("export.rasterPdfSummary", { pixels: ke, width: Xe, height: $n }), Nt = Ie ?? null;
    return Nt ? `${xe ? Be("export.pdfPagesNumbered", Nt.length, { pages: pi(Nt.map((Xt) => Xt.number)) }) : Be("export.pdfPages", Nt.length)} · ${er}` : er;
  }
  g.useEffect(() => {
    const U = () => {
      const ke = e.document(), _e = e.project();
      if (!ke || !_e) {
        e.say(f("export.projectRequired"), "error");
        return;
      }
      Ae();
      const Xe = J.current?.project === _e ? J.current : null;
      J.current = null, B(Xe?.name ?? mi(ke.name ?? _e)), o(Xe?.format ?? "png"), s(Xe?.resolution ?? rh), i(Xe?.quality ?? ui), d(Xe?.print ?? !1), p(Xe?.scope ?? "auto"), L(Xe?.pdfMode ?? Li), $(Xe?.pageSize ?? $i), Q(_e), de(e.pageSet()), ae.current = _e, Te.current.cancel(), ln.reset(Xe !== null), K(!1), V(!0), Xe ? Ze(_e, Xe.current, Xe.selected, { pick: !1 }) : Ze(_e, ke.id, /* @__PURE__ */ new Set());
    };
    return t.open = U, window.addEventListener("assemblash:export-open", U), () => {
      window.removeEventListener("assemblash:export-open", U), delete t.open, se.current && URL.revokeObjectURL(se.current);
    };
  }, [t, e]);
  function tt(U) {
    U !== n && (Ae(), o(U), U === "pdf" && s("original"));
  }
  function nt(U) {
    const ke = mi(T), _e = {
      ...iE({
        format: n,
        quality: a,
        pageSet: Oe && te ? te.set : null,
        pdfMode: M,
        pageSize: R
      }),
      ...me && c && Yn ? { print: !0 } : {},
      ...Se && Ie ? vE(Se, Ie, me) : {}
    };
    return n === "svg" && (_e.format = "svg"), {
      scale: Qo(it.longEdge),
      name: ft && Ie ? xy(ke, Ie) : ke,
      options: _e
    };
  }
  async function pt(U) {
    if (U.preventDefault(), O || Xn || !U.currentTarget.reportValidity()) return;
    const ke = e.document();
    if (!W || !ke || !Ke) return;
    if (e.project() !== W) {
      Or();
      return;
    }
    const { scale: _e, name: Xe, options: $n } = nt(), er = hi(Ke, _e), Nt = Hs(n);
    B(mi(T));
    const Yt = n === "svg" && !Se?.named, Xt = lE(n, W, ke, Xe, !Yt);
    Ae();
    const Bs = X.current, bn = () => Bs !== X.current;
    H(!0), await e.guard(f("export.openButton"), async () => {
      if (!bn())
        try {
          const qe = Yt ? { path: "", ...er, bytes: 0 } : await kx(W, Xe, _e, $n), tr = qe.files && qe.files.length > 1 ? qe.files : null, si = tr ? tr.length : me && qe.pages !== void 0 ? qe.pages : null;
          if (si !== null ? e.say(Be("export.exportedCount", si, { format: Nt })) : Yt || e.say(f("export.exported", { width: le(qe.width), height: le(qe.height), format: Nt })), bn()) return;
          let ai, dp = Xt.filename;
          if (tr) {
            const Zn = [];
            for (const _c of tr) {
              const ii = _c.path.slice(_c.path.lastIndexOf("/") + 1), up = ii.lastIndexOf(".");
              if (Zn.push({ name: ii, data: await Xi(Yi(W, ii.slice(0, up), ii.slice(up + 1)), _c) }), bn()) return;
            }
            ai = await BE(Zn), dp = `${Xe}.zip`;
          } else
            ai = Yt ? await Ol(Xt.url) : await Xi(Xt.url, qe);
          if (bn()) return;
          se.current = URL.createObjectURL(ai), $e({ url: se.current, filename: dp }), q(aE(qe.warnings).map((Zn) => (
            // Only a page set has pages of more than one project.
            Oe || Zn.project !== W ? Zn : { ...Zn, project: null }
          ))), I((qe.warnings ?? []).filter((Zn) => Zn.code !== "pdfVectorFallback" && Zn.code !== "lockReclaimed").length);
          const Fc = qE(Yt || tr ? ai.size : qe.bytes);
          P(tr ? Be("export.readyFiles", tr.length, { format: Nt, size: Fc }) : si !== null ? Be("export.readyCount", si, { format: Nt, size: Fc }) : `${le(qe.width)} × ${le(qe.height)} ${f("export.ready", { format: Nt, size: Fc })}`), Yt && e.say(f("export.exported", { width: le(qe.width), height: le(qe.height), format: Nt }));
        } catch (qe) {
          throw bn() || (_({ code: qe instanceof Ce ? qe.code : "unexpected", text: sd(qe) }), qe instanceof Ce && (qe.code === "pageListChanged" || qe.code === "noSuchPage") && await Ze(W, v, x, { again: !0, pick: !1 })), qe;
        }
    }), bn() || H(!1);
  }
  const yt = Oe && te ? te.count : Ie?.length ?? 1, An = O ? yt > 1 ? f("export.renderingPages", { count: le(yt) }) : f("export.renderingSize", (() => {
    const U = Ke ? hi(Ke, Qo(it.longEdge)) : { width: 0, height: 0 };
    return { width: le(U.width), height: le(U.height) };
  })()) : N ?? vt(), Ln = xe && Se ? [
    { id: "this", icon: "ph-file", label: vn ? f("export.pagesCurrentRemoved") : f("export.pagesCurrent", { page: le(Se.pages.find((U) => U.id === v)?.number ?? 1) }) },
    { id: "selected", icon: "ph-check-square", label: f("export.pagesSelected") },
    { id: "all", icon: "ph-files", label: Be("export.pagesAll", Se.pages.length) }
  ] : [
    { id: "this", icon: "ph-file", label: f(vn ? "export.pagesCurrentRemoved" : "export.pagesThis") },
    ...vn && Se ? [{ id: "all", icon: "ph-files", label: Be("export.pagesAll", Se.pages.length) }] : []
  ];
  me && te && Ln.push({ id: "set", icon: "ph-stack", label: f("export.pagesSet", { count: le(te.count), set: te.set }) });
  const To = A && W && Re && !Xn && !Ne ? nt() : null, cp = To && W ? { project: W, ...To, key: CE(W, To.scale, To.options) } : null, ln = AE({
    request: cp,
    project: W,
    list: Se,
    settled: e.settled,
    explain: sd,
    readList: () => Te.current.now()
  });
  yn.current = ln.recheckFonts;
  const Or = () => {
    pe.current += 1, ae.current = null, J.current = null, Te.current.cancel(), ln.reset(!1), V(!1), Ae();
  };
  t.close = (U) => {
    J.current && (U === void 0 || U === J.current.project) && (J.current = null), ae.current !== null && (U === void 0 || U === ae.current) && Or();
  }, t.changed = (U, ke = !1) => {
    ae.current !== null && ((U === null || U === ae.current) && Te.current.hint(), ln.changed(U, ke));
  };
  function tx(U) {
    if (!W || !U.page || U.page.project !== W || ae.current === null) return;
    const ke = { project: W, format: n, resolution: r, quality: a, print: c, scope: u, current: v, selected: x, pdfMode: M, pageSize: R, name: T };
    K(!0), Or(), J.current = ke, e.show({
      project: W,
      pageId: U.page.pageId,
      revision: U.page.revision,
      layerId: U.layerId,
      canvas: U.code === "marginsLeaveNoSafeArea"
    });
  }
  return /* @__PURE__ */ l.jsx(ut, { id: "export-dialog", "data-state": A ? "open" : "closed", opened: A, onClose: Or, title: null, withCloseButton: !1, returnFocus: !Y, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, children: /* @__PURE__ */ l.jsx("div", { className: "export-mantine-root", children: /* @__PURE__ */ l.jsx("form", { id: "export-form", onSubmit: (U) => {
    pt(U);
  }, children: /* @__PURE__ */ l.jsxs(he, { gap: "sm", children: [
    /* @__PURE__ */ l.jsxs(we, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: f("export.eyebrow") }),
        /* @__PURE__ */ l.jsx(G, { component: "h2", fw: 700, size: "lg", children: f("export.title") })
      ] }),
      /* @__PURE__ */ l.jsx(ee, { type: "button", variant: "subtle", "aria-label": f("common.close"), onClick: Or, children: "×" })
    ] }),
    /* @__PURE__ */ l.jsxs(he, { gap: "xs", children: [
      /* @__PURE__ */ l.jsxs(we, { gap: "xs", role: "group", "aria-label": f("export.presets"), id: "export-presets", children: [
        /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: f("export.presets") }),
        [
          ["png", "original", f("export.original")],
          ["jpeg", "2k", "2K"],
          ["png", "4k", "4K"],
          ["pdf", "original", f("export.original")]
        ].map(([U, ke, _e]) => /* @__PURE__ */ l.jsxs(
          ee,
          {
            "data-preset": U + "-" + ke,
            type: "button",
            size: "compact-xs",
            disabled: O,
            variant: "light",
            onClick: () => {
              tt(U), s(ke), i(ui), d(!1), u === "set" && p("auto"), L(Li), $($i), Ae();
            },
            children: [
              Hs(U),
              " · ",
              _e
            ]
          },
          U + ke
        ))
      ] }),
      /* @__PURE__ */ l.jsx(G, { fw: 600, children: f("export.format") }),
      /* @__PURE__ */ l.jsx(co, { id: "export-formats", role: "radiogroup", "aria-label": f("export.format"), cols: { base: 2, xs: 3, md: 5 }, spacing: "xs", onKeyDown: qs, children: by.map((U) => /* @__PURE__ */ l.jsx(Ht, { component: "button", type: "button", "data-format": U.id, role: "radio", "aria-checked": n === U.id, withBorder: !0, p: "xs", style: Vs(n === U.id), onClick: () => tt(U.id), children: /* @__PURE__ */ l.jsxs(he, { gap: 4, children: [
        /* @__PURE__ */ l.jsxs(we, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${U.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx("b", { children: U.label })
        ] }),
        /* @__PURE__ */ l.jsx(G, { size: "xs", children: f(U.detail) })
      ] }) }, U.id)) })
    ] }),
    A && h.status === "failed" && W ? /* @__PURE__ */ l.jsx(wE, { text: h.text, retry: () => {
      Ae(), Ze(W, v ?? Re?.id ?? null, x);
    } }) : null,
    A && W && Ln.length > 1 ? /* @__PURE__ */ l.jsx(
      xE,
      {
        project: W,
        pages: Se?.pages ?? [],
        options: Ln,
        scope: xe || vn || lt === "set" ? lt : "this",
        selected: x,
        range: C,
        problem: No,
        choiceStyle: Vs,
        onKeyDown: qs,
        onScope: ve,
        onToggle: Po,
        onRange: Lt
      }
    ) : null,
    A && Ne ? /* @__PURE__ */ l.jsx(Ht, { id: "export-pages-changed", role: "alert", withBorder: !0, p: "xs", children: /* @__PURE__ */ l.jsxs(we, { justify: "space-between", gap: "sm", children: [
      /* @__PURE__ */ l.jsx(G, { size: "sm", children: f("export.pagesChanged") }),
      /* @__PURE__ */ l.jsx(ee, { id: "export-pages-show", type: "button", size: "compact-sm", variant: "default", disabled: O, onClick: oe, children: f("export.pagesShowNew") })
    ] }) }) : null,
    n === "pdf" ? /* @__PURE__ */ l.jsxs(he, { gap: "xs", children: [
      /* @__PURE__ */ l.jsx(G, { fw: 600, children: f("export.pdfMode") }),
      /* @__PURE__ */ l.jsx(co, { id: "export-pdf-mode", role: "radiogroup", "aria-label": f("export.pdfMode"), cols: 2, spacing: "xs", onKeyDown: qs, children: tE.map((U) => /* @__PURE__ */ l.jsx(Ht, { component: "button", type: "button", "data-pdf-mode": U.id, role: "radio", "aria-checked": M === U.id, withBorder: !0, p: "xs", style: Vs(M === U.id), onClick: () => {
        Ae(), L(U.id);
      }, children: /* @__PURE__ */ l.jsxs(he, { gap: 4, children: [
        /* @__PURE__ */ l.jsxs(we, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${U.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx("b", { children: f(U.label) })
        ] }),
        /* @__PURE__ */ l.jsx(G, { size: "xs", children: f(U.detail) })
      ] }) }, U.id)) })
    ] }) : null,
    n === "pdf" ? /* @__PURE__ */ l.jsxs(he, { gap: "xs", children: [
      /* @__PURE__ */ l.jsx(G, { fw: 600, children: f("export.pageSize") }),
      /* @__PURE__ */ l.jsx(co, { id: "export-page-size", role: "radiogroup", "aria-label": f("export.pageSize"), cols: { base: 2, xs: 4 }, spacing: "xs", onKeyDown: qs, children: nE.map((U) => {
        const ke = gt ? ed(gt, U.id) : null;
        return /* @__PURE__ */ l.jsx(Ht, { component: "button", type: "button", "data-page-size": U.id, role: "radio", "aria-checked": R === U.id, withBorder: !0, p: "xs", style: Vs(R === U.id), onClick: () => {
          Ae(), $(U.id);
        }, children: /* @__PURE__ */ l.jsxs(he, { gap: 4, children: [
          /* @__PURE__ */ l.jsxs(we, { gap: "xs", wrap: "nowrap", children: [
            /* @__PURE__ */ l.jsx("i", { className: `ph ${U.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ l.jsx("b", { children: f(U.label) })
          ] }),
          /* @__PURE__ */ l.jsx(G, { size: "xs", children: ke ? f("export.pageSizeMm", { width: Vt(ke.pageWidthMm), height: Vt(ke.pageHeightMm) }) : "" })
        ] }) }, U.id);
      }) }),
      Gt && Ke ? /* @__PURE__ */ l.jsx(
        UE,
        {
          layout: Gt,
          page: Ke,
          note: Eo && Ie ? f("export.pagesMixed", { page: le(Ie[0].number) }) : null
        }
      ) : null
    ] }) : null,
    /* @__PURE__ */ l.jsxs(he, { id: "export-resolution-row", "aria-disabled": je, gap: "xs", children: [
      /* @__PURE__ */ l.jsx(G, { fw: 600, children: f("export.resolution") }),
      /* @__PURE__ */ l.jsx(we, { id: "export-options", role: "radiogroup", "aria-label": f("export.resolution"), "aria-disabled": je, grow: !0, onKeyDown: qs, children: td.map((U) => {
        const ke = Ke ? hi(Ke, ch(Ie?.length ? Ie : [Ke], U.longEdge)) : null;
        return /* @__PURE__ */ l.jsx(Ht, { component: "button", type: "button", "data-resolution": U.id, disabled: je, role: "radio", "aria-checked": r === U.id && !je, withBorder: !0, p: "xs", style: Vs(r === U.id && !je, je), onClick: () => {
          s(U.id), Ae();
        }, children: /* @__PURE__ */ l.jsxs(he, { gap: 4, children: [
          /* @__PURE__ */ l.jsxs(we, { gap: "xs", children: [
            /* @__PURE__ */ l.jsx("i", { className: `ph ${U.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ l.jsx("b", { children: U.id === "original" ? f("export.original") : U.id === "8k" ? f("export.resolution8k") : U.label })
          ] }),
          /* @__PURE__ */ l.jsx(G, { size: "sm", children: ke ? `${le(ke.width)} × ${le(ke.height)}` : f(U.id === "original" ? "export.documentSize" : `export.longEdge${U.id}`) })
        ] }) }, U.id);
      }) })
    ] }),
    n === "jpeg" ? /* @__PURE__ */ l.jsx(ds, { id: "export-quality", label: f("export.quality"), description: f("export.qualityHint"), value: a, min: 1, max: 100, step: 1, clampBehavior: "strict", allowDecimal: !1, required: !0, onChange: (U) => {
      Ae(), i(typeof U == "number" ? U : Number(U) || ui);
    } }) : null,
    n === "pdf" && Yn ? /* @__PURE__ */ l.jsx(In, { id: "export-print", label: f("export.print"), description: f("export.printHint"), checked: c, onChange: (U) => {
      Ae(), d(U.currentTarget.checked);
    } }) : null,
    /* @__PURE__ */ l.jsx(et, { id: "export-name", label: f("export.fileName"), value: T, onChange: (U) => {
      Ae(), B(U.currentTarget.value);
    }, pattern: "[A-Za-z0-9_-]+", maxLength: 60, required: !0 }),
    D.length > 0 && !ln.on ? /* @__PURE__ */ l.jsx(Ht, { id: "export-warnings", role: "status", "aria-label": f("export.warningsLabel"), withBorder: !0, p: "sm", style: {
      backgroundColor: "var(--color-surface-subtle)",
      color: "var(--color-ink)",
      borderColor: "var(--color-line)",
      borderLeft: "3px solid var(--color-accent)"
    }, children: /* @__PURE__ */ l.jsxs(he, { gap: 6, children: [
      /* @__PURE__ */ l.jsxs(we, { gap: "xs", wrap: "nowrap", children: [
        /* @__PURE__ */ l.jsx("i", { className: "ph ph-warning", "aria-hidden": "true", style: { color: "var(--color-accent)" } }),
        /* @__PURE__ */ l.jsx(G, { size: "sm", fw: 600, children: Be("export.vectorFallbackHeading", D.length) })
      ] }),
      /* @__PURE__ */ l.jsx("ul", { style: { margin: 0, paddingLeft: "1.25rem", fontSize: "var(--text-sm)" }, children: D.map((U, ke) => /* @__PURE__ */ l.jsx(
        "li",
        {
          "data-warning-code": "pdfVectorFallback",
          "data-warning-page": U.page ?? "",
          "data-warning-layer": U.layerId ?? "",
          "data-warning-project": U.project ?? "",
          children: WE(U)
        },
        `${U.page ?? ""}-${U.project ?? ""}-${U.layerId ?? ""}-${ke}`
      )) })
    ] }) }) : null,
    F > 0 && !ln.on ? /* @__PURE__ */ l.jsx(G, { id: "export-other-warnings", size: "sm", children: Be("export.otherWarnings", F) }) : null,
    ln.on && W ? /* @__PURE__ */ l.jsx(LE, { review: ln, project: W, set: Oe, onShow: tx }) : null,
    z ? /* @__PURE__ */ l.jsx(G, { id: "export-error", role: "alert", c: "red", fw: 500, "data-error-code": z.code, children: z.text }) : null,
    /* @__PURE__ */ l.jsxs("div", { className: "export-footer", children: [
      /* @__PURE__ */ l.jsx(G, { id: "export-summary", "aria-live": "polite", size: "sm", fw: 500, children: An }),
      /* @__PURE__ */ l.jsxs(we, { justify: "flex-end", gap: "xs", children: [
        /* @__PURE__ */ l.jsxs(ee, { id: "export-download", component: "a", href: ue?.url ?? "#", download: ue?.filename, hidden: !ue, variant: "default", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
          " ",
          f("common.download")
        ] }),
        /* @__PURE__ */ l.jsxs(
          ee,
          {
            id: "export-review-run",
            type: "button",
            variant: "default",
            "aria-disabled": cp === null || ln.checking,
            "aria-busy": ln.checking,
            onClick: ln.press,
            children: [
              /* @__PURE__ */ l.jsx("i", { className: "ph ph-list-checks", "aria-hidden": "true" }),
              " ",
              f(ln.on ? "export.reviewAgain" : "export.review")
            ]
          }
        ),
        /* @__PURE__ */ l.jsx(ee, { id: "export-cancel", type: "button", variant: "default", onClick: Or, children: f("common.cancel") }),
        /* @__PURE__ */ l.jsxs(
          ee,
          {
            id: "export-confirm",
            type: "submit",
            "aria-busy": O,
            "aria-disabled": O || Xn,
            disabled: Xn && !(h.status === "loading" && h.again),
            value: "default",
            children: [
              /* @__PURE__ */ l.jsx("i", { className: `ph ${O ? "ph-circle-notch" : "ph-export"}`, "aria-hidden": "true" }),
              " ",
              O ? f("export.rendering") : f("export.confirm", { format: Hs(n) })
            ]
          }
        )
      ] })
    ] })
  ] }) }) }) });
}
function GE(e) {
  const t = HE("export-dialog-mount"), n = {};
  return He("export", t, /* @__PURE__ */ l.jsx(KE, { host: e, controller: n })), {
    open: () => {
      n.open ? n.open() : queueMicrotask(() => n.open?.());
    },
    close: (o) => n.close?.(o),
    changed: (o, r) => n.changed?.(o, r)
  };
}
function hh(e, t, n) {
  const o = n * Math.PI / 180, r = Math.sin(o), s = Math.cos(o);
  return { x: e * s - t * r, y: e * r + t * s };
}
function kf(e) {
  const t = e.rotation * Math.PI / 180, n = Math.abs(Math.sin(t)), o = Math.abs(Math.cos(t)), r = e.width * o + e.height * n, s = e.width * n + e.height * o, a = e.x + e.width / 2, i = e.y + e.height / 2;
  return {
    x: a - r / 2,
    y: i - s / 2,
    width: r,
    height: s
  };
}
function wc(e) {
  if (e.length === 0) return { x: 0, y: 0, width: 0, height: 0 };
  const t = e.map(kf), n = Math.min(...t.map((a) => a.x)), o = Math.min(...t.map((a) => a.y)), r = Math.max(...t.map((a) => a.x + a.width)), s = Math.max(...t.map((a) => a.y + a.height));
  return { x: n, y: o, width: r - n, height: s - o };
}
function YE(e, t) {
  const n = e.width ?? 0, o = e.height ?? 0;
  if (!(n > 0) || !(o > 0)) return { width: 300, height: 200 };
  const r = Math.min(t.width / n, t.height / o, 1);
  return {
    width: Math.max(1, Math.round(n * r)),
    height: Math.max(1, Math.round(o * r))
  };
}
function Sy(e, t, n, o = !1) {
  const r = n.width / (o ? t.width : Math.max(1, t.width)), s = n.height / (o ? t.height : Math.max(1, t.height)), a = n.x + (e.x + e.width / 2 - t.x) * r, i = n.y + (e.y + e.height / 2 - t.y) * s, c = o ? e.width * r : Math.max(1, e.width * r), d = o ? e.height * s : Math.max(1, e.height * s);
  return {
    x: a - c / 2,
    y: i - d / 2,
    width: c,
    height: d
  };
}
function ad(e) {
  const t = new DataView(new ArrayBuffer(8));
  return t.setFloat64(0, e), t.setBigUint64(0, t.getBigUint64(0) + 1n), t.getFloat64(0);
}
function XE(e, t, n, o, r, s, a = [e]) {
  if (![e.x, e.y, e.width, e.height, t, o, r].every(Number.isFinite)) return null;
  const i = n.includes("e") ? 1 : n.includes("w") ? -1 : 0, c = n.includes("s") ? 1 : n.includes("n") ? -1 : 0, d = hh(o, r, -t), u = i * d.x * (s.centre ? 2 : 1), p = c * d.y * (s.centre ? 2 : 1);
  if (u === 0 && p === 0) return { ...e };
  if (!(e.width > 0 && e.height > 0) || a.length === 0 || a.some((R) => !Number.isFinite(R.width) || !Number.isFinite(R.height) || R.width <= 0 || R.height <= 0)) return null;
  const h = 1 + u / e.width, m = 1 + p / e.height;
  if (![h, m].every(Number.isFinite)) return null;
  const v = Math.max(...a.map((R) => Math.min(1, R.width) / R.width)), y = Math.max(...a.map((R) => Math.min(1, R.height) / R.height));
  let x, w;
  if (s.ratio) {
    const R = i && c ? Math.abs(h - 1) >= Math.abs(m - 1) ? h : m : i ? h : m;
    x = w = Math.max(R, v, y);
  } else
    x = i ? Math.max(h, v) : 1, w = c ? Math.max(m, y) : 1;
  for (let R = 0; R < 4; R += 1) {
    const $ = a.some((B) => B.width * x < Math.min(1, B.width)), T = a.some((B) => B.height * w < Math.min(1, B.height));
    if (!$ && !T) break;
    s.ratio ? x = w = ad(x) : ($ && (x = ad(x)), T && (w = ad(w)));
  }
  if (x === 1 && w === 1) return { ...e };
  const C = e.width * x, j = e.height * w, k = hh(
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
  const M = E.width / e.width, L = E.height / e.height;
  return a.some((R) => {
    const $ = R.width * M, T = R.height * L;
    return !Number.isFinite($) || !Number.isFinite(T) || $ < Math.min(1, R.width) || T < Math.min(1, R.height);
  }) ? null : E;
}
function JE(e, t) {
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
function ZE(e, t, n) {
  const o = (e.transform.rotation ?? 0) * Math.PI / 180, r = Math.cos(o), s = Math.sin(o), a = e.transform.flipHorizontal ? -1 : 1, i = e.transform.flipVertical ? -1 : 1, c = (n.width - t.width) / 2, d = (n.height - t.height) / 2, u = n.x - t.x, p = n.y - t.y;
  if (e.type === "text" || e.type === "group") {
    const k = r * a * c - s * i * d, E = s * a * c + r * i * d, M = e.type === "group" && (a < 0 || i < 0), L = [1, 0, 0, 1, u + (M ? 0 : c) - k, p + (M ? 0 : d) - E];
    return L.every(Number.isFinite) ? L : null;
  }
  const h = n.width / t.width, m = n.height / t.height, v = r * r * h + s * s * m, y = r * s * (h - m), x = s * s * h + r * r * m, w = t.x + t.width / 2, C = t.y + t.height / 2, j = [v, y, y, x, n.x + n.width / 2 - v * w - y * C, n.y + n.height / 2 - y * w - x * C];
  return j.every(Number.isFinite) ? j : null;
}
class ky {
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
function QE(e, t, n, o) {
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
    }, p), window.addEventListener("pointerup", (x) => {
      if (x.pointerId !== a.pointerId || (m(), x.button !== 0 || !n())) return;
      if (!h && !v(x)) {
        s(document.elementFromPoint(x.clientX, x.clientY)) && o([], !1);
        return;
      }
      if (!i) return;
      const w = y(x), C = [...t.querySelectorAll(".layer-hitbox")].filter((j) => {
        const k = j.getBoundingClientRect();
        return k.right >= w.left && k.left <= w.right && k.bottom >= w.top && k.top <= w.bottom;
      }).map((j) => j.dataset.id).filter((j) => !!j);
      o(C, a.shiftKey);
    }, p), window.addEventListener("pointercancel", m, p), window.addEventListener("blur", m, p), window.addEventListener("wheel", m, { ...p, capture: !0, passive: !0 }), window.addEventListener("pointerdown", m, { ...p, capture: !0 });
  }), () => r?.();
}
const id = ["context.duplicate", "context.lock", "context.unlock", "context.bringForward", "context.sendBackward", "context.delete"];
function e1({ commands: e, protectedLayer: t, presses: n }) {
  return Le(), /* @__PURE__ */ l.jsx(
    "div",
    {
      role: "group",
      "aria-label": f("editor.selectionTools"),
      className: "selection-tools float-surface",
      onPointerDown: (o) => n.down(o.nativeEvent),
      onKeyDown: (o) => n.down(o.nativeEvent),
      children: e.map((o) => {
        const r = t && (o.key === "context.lock" || o.key === "context.unlock"), s = f(r ? "layers.protectedMark" : o.key);
        return /* @__PURE__ */ l.jsx(Tr, { label: s, openDelay: 350, withArrow: !0, children: /* @__PURE__ */ l.jsx(
          En,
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
function t1(e, t, n, o) {
  let r = 0;
  const s = () => {
    r = 0, e.style.pointerEvents = "";
    const c = t.querySelector(".handle-box")?.getBoundingClientRect(), d = e.firstElementChild;
    if (!c || !d) {
      e.hidden = !0;
      return;
    }
    e.hidden = !1;
    const u = t.getBoundingClientRect(), p = n(), h = u.left + p.left, m = u.left + t.clientWidth - p.right, v = u.top + p.top, y = u.top + t.clientHeight - p.bottom, { width: x, height: w } = d.getBoundingClientRect(), C = c.top - w - 46, j = c.bottom + 14, k = C >= v ? C : j;
    if (c.right <= h || c.left >= m || c.bottom <= v || c.top >= y || x > m - h || k + w > y) {
      e.hidden = !0;
      return;
    }
    const E = Math.max(h, Math.min(m - x, (c.left + c.right - x) / 2));
    e.style.left = `${Math.round(E - u.left)}px`, e.style.top = `${Math.round(k - u.top)}px`;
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
      const u = c.filter((p) => p.kind === "item" && id.includes(p.key));
      u.sort((p, h) => id.indexOf(p.key) - id.indexOf(h.key)), i = He("selection-tools", e, /* @__PURE__ */ l.jsx(e1, { commands: u, protectedLayer: d, presses: o })), a();
    }
  };
}
function n1(e, t, n) {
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
  }), u = (m, v, y) => {
    v.up = !0, y || requestAnimationFrame(() => {
      o.get(m) === v && c(m);
    });
  }, p = (m) => m.key === " " || m.code === "Space" ? "Space" : m.key === "Enter" ? "Enter" : null, h = (m, v) => {
    o.set(m, { button: v, command: t(v), held: !0, up: !1 });
  };
  return window.addEventListener("pointerdown", (m) => {
    r = null, d(), c(m.pointerId);
  }, !0), window.addEventListener("pointerup", (m) => {
    const v = o.get(m.pointerId);
    v && (v.button.contains(document.elementFromPoint(m.clientX, m.clientY)) ? u(m.pointerId, v, m.pointerType !== "mouse") : c(m.pointerId));
  }, !0), window.addEventListener("pointercancel", (m) => c(m.pointerId), !0), window.addEventListener("pointermove", (m) => {
    m.pointerType === "mouse" && m.buttons === 0 && c(m.pointerId);
  }, !0), window.addEventListener("keydown", (m) => {
    const v = p(m);
    r = null, !m.repeat && (d(), v && c(v));
  }, !0), window.addEventListener("keyup", (m) => {
    const v = p(m);
    if (v === "Enter" && c(v), v !== "Space") return;
    const y = e(m.target), x = o.get(v);
    y ? s(v) : r = null, x && x.button === y ? u(v, x, !1) : c(v);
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
      const y = p(m);
      y === "Enter" && s(y), y && !m.repeat && h(y, v);
    },
    click(m) {
      const v = e(m.target);
      if (!v) return;
      if (!m.isTrusted) {
        t(v)?.run();
        return;
      }
      const y = m instanceof PointerEvent && m.pointerId >= 0 ? m.pointerId : null, x = y === null && m.detail > 0 ? [...o].filter(([j, k]) => typeof j == "number" && k.button === v).at(-1)?.[0] : void 0, w = y ?? x ?? r;
      if (r = null, w === null) {
        t(v)?.run();
        return;
      }
      const C = o.get(w);
      if (C)
        try {
          C.button === v && C.command?.run();
        } finally {
          c(w);
        }
    },
    held: a,
    commands: () => [...o.values()].flatMap(({ command: m }) => m ? [m] : [])
  };
}
const o1 = 0.1, r1 = 8, s1 = [0.125, 0.1768, 0.25, 0.3536, 0.5, 0.7071, 1], a1 = 2048, i1 = 4096, l1 = 32;
function il(e) {
  return Number.isFinite(e) ? Math.min(r1, Math.max(o1, e)) : 1;
}
function Cy(e, t, n = a1) {
  const o = Math.max(e.width, e.height), r = s1, s = Number.isFinite(t) && t > 0 ? Math.min(1, t) : 1;
  let a = r.find((i) => i >= s - 1e-9) ?? 1;
  if (Number.isFinite(o) && o > 0 && o * a > n) {
    const i = r.filter((c) => o * c <= n);
    a = i.length > 0 ? i[i.length - 1] : Math.max(1e-4, Math.floor(n / o * 1e4) / 1e4);
  }
  return a;
}
function Ey(e, t) {
  return Number.isFinite(t) && t > e * 1.001;
}
function Ny(e, t, n) {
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
function Py(e, t, n, o = 0, r = i1) {
  if (![e.width, e.height, t.x, t.y, t.width, t.height, n].every(Number.isFinite) || e.width <= 0 || e.height <= 0 || t.width <= 0 || t.height <= 0 || n <= 0) return null;
  let s = Math.fround(Math.min(n, l1));
  const a = Math.min(e.width, t.x + t.width) - Math.max(0, t.x), i = Math.min(e.height, t.y + t.height) - Math.max(0, t.y);
  if (a <= 0 || i <= 0) return null;
  const c = Math.max(a, i) * s;
  if (c > r - 2 && (s = Math.fround(s * ((r - 2) / c))), !(s > 0)) return null;
  const d = (y, x, w) => {
    const C = Math.floor(w * s + 1e-9);
    if (C < 1) return null;
    const j = Math.min(C, Math.max(0, Math.floor(y * s + 1e-9))), k = Math.min(C, Math.max(0, Math.ceil((y + x) * s - 1e-9)));
    if (k <= j) return null;
    const E = Math.max(0, Math.floor((r - (k - j)) / 2)), M = Math.max(0, Math.min(Math.round(o), E));
    return { from: Math.max(0, j - M), to: Math.min(C, k + M) };
  }, u = d(t.x, t.width, e.width), p = d(t.y, t.height, e.height);
  if (!u || !p) return null;
  const h = (y, x, w) => {
    const C = y / s;
    let j = (x - y) / s;
    for (let k = 0; k < 8 && C + j > w; k += 1) j *= 1 - 2 ** -52;
    return C + j > w && (j = Math.max(0, w - C) * (1 - 2 ** -40)), { start: C, length: j };
  }, m = h(u.from, u.to, e.width), v = h(p.from, p.to, e.height);
  return m.length <= 0 || v.length <= 0 ? null : {
    x: m.start,
    y: v.start,
    w: m.length,
    h: v.length,
    scale: s,
    pixels: {
      x: u.from,
      y: p.from,
      width: u.to - u.from,
      height: p.to - p.from
    }
  };
}
function Ty(e, t, n, o = 0) {
  const r = Math.max(0, t.x), s = Math.max(0, t.y), a = Math.min(n.width, t.x + t.width), i = Math.min(n.height, t.y + t.height);
  return e.x <= r + o && e.y <= s + o && e.x + e.w >= a - o && e.y + e.h >= i - o;
}
function Cf(e, t) {
  const n = e.width >= e.height, o = n ? e.width : e.height, r = Math.max(1, Math.round(o * t)), s = r / o;
  return {
    width: n ? r : e.width * s,
    height: n ? e.height * s : r,
    scale: s
  };
}
function Ry(e, t, n, o) {
  const r = Number.isFinite(o) && o > 0 ? o : 1, s = (d) => Math.floor(d * r + 1e-6) / r, a = (d, u, p, h) => {
    const m = Math.max(0, u - p - h), v = Math.max(0, m - Math.max(0, Math.min(n, m / 2))), y = d + p;
    return { before: Math.max(0, s(y + v) - y), after: s(v) };
  }, i = a(e.left, e.width, t.left, t.right), c = a(e.top, e.height, t.top, t.bottom);
  return { left: i.before, right: i.after, top: c.before, bottom: c.after };
}
function c1(e, t, n, o) {
  const r = (s, a, i, c, d) => {
    const u = s + c;
    return { min: Math.min(u, s + a - d - i), max: u };
  };
  return {
    left: r(e.left, e.width, t.width, n.left + o.left, n.right + o.right),
    top: r(e.top, e.height, t.height, n.top + o.top, n.bottom + o.bottom)
  };
}
function d1(e) {
  if (typeof e != "string") return !1;
  const t = /^v?(\d+)\.(\d+)\.(\d+)(?![\d.])/.exec(e.trim());
  if (!t) return !1;
  const [n, o, r] = [Number(t[1]), Number(t[2]), Number(t[3])];
  return n !== 1 ? n > 1 : o !== 16 ? o > 16 : r >= 1;
}
function u1(e) {
  const t = [137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82];
  if (e.length < 24 || t.some((o, r) => e[r] !== o)) return null;
  const n = (o) => (e[o] << 24 | e[o + 1] << 16 | e[o + 2] << 8 | e[o + 3]) >>> 0;
  return { width: n(16), height: n(20) };
}
function mh(e, t) {
  return Math.abs(e.width - t.width) <= 1 && Math.abs(e.height - t.height) <= 1;
}
const f1 = "Aa Bb 0123", _r = /* @__PURE__ */ new Map(), Bd = /* @__PURE__ */ new WeakMap(), Vd = /* @__PURE__ */ new WeakSet();
function p1(e) {
  let t = _r.get(e);
  if (!t && (t = Ol(e).catch((n) => {
    throw _r.delete(e), n;
  }), _r.set(e, t), _r.size > 64)) {
    const n = _r.keys().next().value;
    n && _r.delete(n);
  }
  return t;
}
function Hd(e) {
  for (const t of e.querySelectorAll("img[data-font-specimen]")) {
    const n = Bd.get(t);
    n && URL.revokeObjectURL(n), Bd.delete(t), Vd.add(t), t.removeAttribute("src");
  }
}
function h1(e, t, n) {
  const o = window.document.createElement("span");
  o.className = "font-specimen";
  const r = window.document.createElement("img");
  r.className = "font-specimen-image", r.dataset.fontSpecimen = "", r.alt = "", r.setAttribute("aria-hidden", "true");
  const s = window.document.createElement("span");
  s.className = "font-specimen-status", s.hidden = !0, o.append(r, s), e.append(o), p1(t).then((a) => {
    if (!r.isConnected || Vd.has(r)) return;
    const i = URL.createObjectURL(a);
    Bd.set(r, i), r.src = i, s.hidden = !0;
  }).catch(() => {
    !r.isConnected || Vd.has(r) || (s.textContent = f(n), s.hidden = !1);
  });
}
function m1(e) {
  return e.find((t) => t.weight === 400 && t.style === "normal") ?? e.find((t) => t.style === "normal") ?? e[0] ?? null;
}
function Iy(e, t, n = f1) {
  h1(e, kd(t, n), "fonts.previewUnavailable");
}
function My(e, t) {
  return t.filter((n) => n.family === e).sort((n, o) => n.weight - o.weight);
}
let g1 = 0;
function v1({ host: e, value: t, disabled: n, label: o, onCommit: r }) {
  const s = g.useMemo(() => ({ initialFamily: t, initialDisabled: n }), []);
  return g.useEffect(() => {
    s.setFamily?.(t), s.setDisabled?.(n);
  }, [s, t, n]), s.label = o, /* @__PURE__ */ l.jsx("span", { className: "font-selector", children: /* @__PURE__ */ l.jsx(Ay, { host: e, actions: s, onCommit: r }) });
}
let y1 = 0;
function b1(e, t) {
  const n = e.trim().toLowerCase();
  return n ? t.families.find((o) => o.toLowerCase() === n) ?? null : null;
}
function w1({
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
      return t && Iy(i, t), () => Hd(i);
  }, [t]), /* @__PURE__ */ l.jsx("li", { ref: a, id: r, "data-family": e, className: n ? "active" : void 0, "aria-selected": o, onMouseDown: s, children: /* @__PURE__ */ l.jsxs(De.Option, { value: e, active: n, selected: o, children: [
    /* @__PURE__ */ l.jsx("span", { className: "font-selector-family", children: e }),
    /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", c: "dimmed", className: "font-selector-faces", children: t ? `${t.style === "italic" ? f("fonts.styleItalic") : f("fonts.styleNormal")} ${le(t.weight)}` : f("fonts.facesUnknown") }),
    !t && /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", children: f("fonts.previewUnavailable") })
  ] }) });
}
function Ay({
  host: e,
  onCommit: t,
  actions: n
}) {
  Le();
  const [o, r] = g.useState(n.initialFamily), [s, a] = g.useState(!1), [i, c] = g.useState(n.initialDisabled), [d, u] = g.useState(-1), p = g.useRef(null), h = g.useRef(""), m = g.useMemo(() => `font-selector-options-${++y1}`, []), v = sf({
    loop: !0,
    onDropdownClose: () => u(-1)
  }), y = e.store(), x = o.trim().toLowerCase(), w = x ? y.families.filter((R) => R.toLowerCase().includes(x)) : y.families, C = g.useCallback(() => {
    v.closeDropdown(), u(-1);
  }, [v]), j = g.useCallback((R) => {
    h.current = R, r(R), a(!1), C(), p.current?.blur(), t(R);
  }, [C, t]), k = g.useCallback(() => {
    C();
    const R = p.current?.value.trim() ?? "";
    if (!R || R.toLowerCase() === h.current.toLowerCase()) return;
    const $ = b1(R, e.store());
    if (!$) {
      a(!0);
      return;
    }
    h.current = $, r($), a(!1), t($);
  }, [C, e, t]), E = g.useCallback(() => {
    r(p.current?.value ?? ""), a(!1), u(-1), v.openDropdown();
  }, [v]), M = g.useCallback((R) => {
    p.current = R, R && (R.onfocus = () => _n.flushSync(() => E()), R.onblur = k, R.oninput = () => {
      _n.flushSync(() => {
        r(R.value), a(!1), u(-1), v.openDropdown();
      });
    }, R.onkeydown = ($) => _n.flushSync(() => L($)));
  }, [n, k, E, L]);
  n.setFamily = (R) => {
    h.current = R, r(R), a(!1);
  }, n.setDisabled = (R) => {
    c(R), R && C();
  };
  function L(R) {
    if (R.key === "ArrowDown" || R.key === "ArrowUp") {
      R.preventDefault(), v.dropdownOpened || v.openDropdown(), w.length && u(($) => {
        const T = R.key === "ArrowDown" ? 1 : -1;
        return ($ + T + w.length) % w.length;
      });
      return;
    }
    if (R.key === "Enter" && v.dropdownOpened && d >= 0) {
      const $ = w[d];
      $ && (R.preventDefault(), j($));
      return;
    }
    R.key === "Escape" && v.dropdownOpened && (R.preventDefault(), R.stopPropagation(), C());
  }
  return g.useLayoutEffect(() => {
    d < 0 || document.getElementById(`${m}-${d}`)?.scrollIntoView({ block: "nearest" });
  }, [d, m]), /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs(
      De,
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
          /* @__PURE__ */ l.jsx(De.Target, { withKeyboardNavigation: !1, withAriaAttributes: !1, children: /* @__PURE__ */ l.jsx(
            et,
            {
              ref: M,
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
                r(R.currentTarget.value), a(!1), u(-1), v.openDropdown();
              }
            }
          ) }),
          /* @__PURE__ */ l.jsxs(
            De.Dropdown,
            {
              className: "font-selector-list",
              hidden: !v.dropdownOpened,
              "aria-labelledby": `${m}-heading`,
              children: [
                /* @__PURE__ */ l.jsx(G, { component: "p", size: "xs", fw: 700, c: "dimmed", id: `${m}-heading`, className: "font-selector-heading", "data-i18n": "fonts.selectorHeading", children: f("fonts.selectorHeading") }),
                /* @__PURE__ */ l.jsxs(De.Options, { id: m, role: "listbox", children: [
                  w.map((R, $) => {
                    const T = My(R, y.faces);
                    return /* @__PURE__ */ l.jsx(
                      w1,
                      {
                        id: `${m}-${$}`,
                        family: R,
                        face: m1(T),
                        active: $ === d,
                        selected: $ === d,
                        onMouseDown: (B) => {
                          B.preventDefault(), j(R);
                        }
                      },
                      R
                    );
                  }),
                  w.length === 0 && /* @__PURE__ */ l.jsx(De.Empty, { className: "font-selector-none", children: /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", c: "dimmed", "data-i18n": "fonts.noFamilyMatches", children: f("fonts.noFamilyMatches") }) })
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
function x1(e, t) {
  const n = window.document.createElement("span");
  n.className = "font-selector";
  const o = {
    initialFamily: "",
    initialDisabled: !1
  }, r = He(
    `font-selector-${++g1}`,
    n,
    /* @__PURE__ */ l.jsx(Ay, { host: e, onCommit: t, actions: o })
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
const gh = "Aa Bb 0123";
function Ws(e) {
  if (e.length <= 1) return e[0] ?? "";
  const t = Wo();
  return new Intl.ListFormat(t === "pseudo" ? "en" : t, {
    style: "long",
    type: "conjunction"
  }).format(e);
}
function vh(e) {
  const t = e / 1048576;
  return t >= 10 ? `${le(Math.round(t))} MB` : `${le(Math.max(0.1, Math.round(t * 10) / 10))} MB`;
}
const Br = /* @__PURE__ */ new Map();
function j1(e) {
  let t = Br.get(e);
  if (!t && (t = Ol(e).catch((n) => {
    throw Br.delete(e), n;
  }), Br.set(e, t), Br.size > 64)) {
    const n = Br.keys().next().value;
    n && Br.delete(n);
  }
  return t;
}
function yh({
  url: e,
  unavailable: t,
  generation: n
}) {
  const [o, r] = g.useState(""), [s, a] = g.useState(!1);
  return g.useEffect(() => {
    let i = !0, c = "";
    return r(""), a(!1), j1(e).then((d) => {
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
function S1({ host: e, controller: t }) {
  const [n, o] = g.useState([]), [r, s] = g.useState([]), [a, i] = g.useState(gh), [c, d] = g.useState(gh), [u, p] = g.useState([]), [h, m] = g.useState(null), [v, y] = g.useState(null), [x, w] = g.useState(!1), [C, j] = g.useState(""), [k, E] = g.useState(!1), [M, L] = g.useState(0), [R, $] = g.useState(null), T = Le(), [B, z] = g.useState(!1), _ = g.useRef(n), D = g.useRef(null), q = g.useRef(null), F = g.useRef(void 0);
  _.current = n;
  const I = g.useCallback((X, ae) => {
    _.current = X, o(X), s(ae), e.fontsChanged({ families: X, faces: ae });
  }, [e]), N = g.useCallback(async () => {
    const X = await Cx();
    I([...X.families], [...X.faces]);
  }, [I]);
  g.useLayoutEffect(() => (t.reload = N, t.focusInstall = () => D.current?.focus(), t.hasFamilies = () => _.current.length > 0, t.setVisible = z, () => {
    window.clearTimeout(F.current), t.reload = async () => {
    }, t.focusInstall = () => {
    }, t.hasFamilies = () => !1, t.setVisible = () => {
    };
  }), [t, N]);
  const P = g.useRef(null), O = g.useCallback(() => (P.current ??= Pm().then((X) => (m(X), X)).catch((X) => {
    throw P.current = null, X;
  }), P.current), []);
  g.useEffect(() => {
    O().catch(() => m(null));
  }, [O]);
  const H = g.useCallback(async () => {
    try {
      const X = await O(), ae = X.packs.default ?? [], pe = X.families.filter((Ne) => ae.includes(Ne.family)).reduce((Ne, ne) => Ne + ne.bytes, 0);
      j(ae.length ? f("fonts.defaultPackDescription", { names: Ws(ae), bytes: vh(pe) }) : f("fonts.noDefaultPack")), E(!1);
    } catch (X) {
      j(X instanceof Ce ? f("fonts.packDescribeErrorCode", { error: X.message, code: X.code }) : f("fonts.packDescribeError")), E(!0);
    }
  }, [O]);
  g.useEffect(() => {
    n.length || H();
  }, [n.length, H, T]), g.useEffect(() => {
    if (!B || v) return;
    let X = !0;
    return Ex().then((ae) => {
      X && y(ae);
    }).catch(() => {
      X && y({});
    }), () => {
      X = !1;
    };
  }, [B, v]);
  const A = g.useCallback(async () => {
    e.project() && await e.refresh();
  }, [e]), V = g.useCallback(async () => {
    await e.guard(f("fonts.installFonts"), async () => {
      w(!0), e.say(f("fonts.downloadingDefault"));
      try {
        const X = await gp("default");
        await N(), await A(), e.say(f("fonts.installedFamilies", { names: Ws(X.families) }));
      } finally {
        w(!1);
      }
    });
  }, [e, A, N]), W = x || h !== null && (h.packs.default ?? []).length === 0;
  if (g.useEffect(() => {
    Nx({
      description: C,
      error: k,
      disabled: W,
      installing: x,
      install: V
    });
  }, [C, k, W, x, V]), !B) return null;
  const Q = (X) => {
    e.guard(f("fonts.installNamedPack", { pack: X }), async () => {
      try {
        await gp(X), await N(), await A(), e.say(f("fonts.installedNamedPack", { pack: X }));
      } finally {
        L((ae) => ae + 1);
      }
    });
  }, te = (X) => {
    const ae = [...X ?? []];
    q.current && (q.current.value = ""), ae.length && e.guard(f("fonts.importFont"), async () => {
      p([]);
      let pe = 0;
      const Ne = [];
      for (const Y of ae)
        try {
          const K = await Tx(Y);
          pe += 1;
          const J = [...new Set(K.imported.map((fe) => fe.family))];
          Ne.push(J.length ? `${Y.name} → ${Ws(J)}` : f("fonts.importedFile", { file: Y.name }));
        } catch (K) {
          Ne.push(K instanceof Ce ? `${Y.name}: ${K.message} (${K.code})` : `${Y.name}: ${String(K)}`);
        }
      p(Ne), await N(), pe && await A();
      const ne = ae.length - pe;
      pe ? e.say(Be("fonts.importResult", pe, {
        refused: ne ? Be("fonts.refusedCount", ne) : ""
      })) : e.say(f("fonts.noneImported", { refused: Be("fonts.refusedCount", ne) }), "error");
    });
  }, de = (X) => {
    window.confirm(f("fonts.confirmRemove", { family: X })) && e.guard(f("fonts.removeAction", { family: X }), async () => {
      p([]);
      const ae = await Px(X);
      p([Be("fonts.removedFiles", ae.removed, { family: X })]), await N(), await A(), e.say(f("fonts.removedFromStore", { family: X }));
    });
  }, ue = (X) => {
    d(X), window.clearTimeout(F.current), F.current = window.setTimeout(() => {
      const ae = X.trim();
      !ae || [...ae].some((pe) => /[\u0000-\u001f\u007f]/u.test(pe)) || i(ae);
    }, 180);
  }, $e = h ? ["text", "display", "mono", ...Object.keys(h.packs).filter((X) => !["default", "text", "display", "mono"].includes(X)).sort()] : [], se = n.length === 0;
  return /* @__PURE__ */ l.jsxs(he, { gap: "md", "data-testid": "font-manager", children: [
    /* @__PURE__ */ l.jsx(re, { id: "font-empty", "data-testid": "font-empty", hidden: !se, children: /* @__PURE__ */ l.jsxs(he, { gap: "sm", children: [
      /* @__PURE__ */ l.jsx(G, { component: "p", size: "sm", children: f("fonts.noneInstalled") }),
      /* @__PURE__ */ l.jsx(G, { component: "p", className: "font-install-copy", size: "sm", c: "dimmed", children: f("fonts.defaultPackCopy") }),
      /* @__PURE__ */ l.jsx(
        ee,
        {
          id: "install-default",
          "data-testid": "install-default",
          ref: D,
          disabled: W,
          onClick: () => {
            V();
          },
          children: /* @__PURE__ */ l.jsxs(he, { gap: 2, children: [
            /* @__PURE__ */ l.jsx("span", { id: "install-default-label", children: x ? f("fonts.installingDefault") : f("fonts.installDefaultPack") }),
            /* @__PURE__ */ l.jsx(G, { id: "install-default-detail", component: "span", size: "xs", c: k ? "red" : void 0, children: C })
          ] })
        }
      )
    ] }) }),
    /* @__PURE__ */ l.jsx(
      et,
      {
        className: "font-sample-field",
        ref: (X) => {
          X && (X.oninput = () => ue(X.value));
        },
        "data-testid": "font-sample",
        label: f("fonts.customSample"),
        "aria-label": f("fonts.customSample"),
        value: c,
        maxLength: 64,
        hidden: se,
        onChange: (X) => ue(X.currentTarget.value)
      }
    ),
    /* @__PURE__ */ l.jsx("ul", { id: "font-list", "data-testid": "font-list", className: "font-list", hidden: se, children: n.map((X) => {
      const ae = r.filter((ne) => ne.family === X), pe = ae.map(
        (ne) => `${ne.style === "italic" ? f("fonts.styleItalic") : f("fonts.styleNormal")} ${le(ne.weight)}`
      ).join(", "), Ne = ae.find((ne) => ne.weight === 400 && ne.style === "normal") ?? ae.find((ne) => ne.style === "normal") ?? ae[0];
      return /* @__PURE__ */ l.jsxs("li", { className: "font-family", "data-family": X, children: [
        /* @__PURE__ */ l.jsxs(we, { className: "font-family-head", justify: "space-between", align: "flex-start", gap: "sm", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsxs("div", { className: "font-family-text", children: [
            /* @__PURE__ */ l.jsx("strong", { children: X }),
            /* @__PURE__ */ l.jsx("span", { className: "font-faces", children: Be("fonts.faceCount", ae.length, { described: pe }) })
          ] }),
          /* @__PURE__ */ l.jsx(
            ee,
            {
              size: "xs",
              color: "red",
              variant: "subtle",
              className: "small danger-action",
              "data-remove-family": X,
              "data-testid": `remove-font-${X}`,
              "aria-label": f("fonts.removeFamily", { family: X }),
              onClick: () => de(X),
              children: f("fonts.removeButton")
            }
          )
        ] }),
        Ne ? /* @__PURE__ */ l.jsx(
          yh,
          {
            url: kd(Ne, a),
            unavailable: "fonts.previewUnavailable",
            generation: M + T
          }
        ) : /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", children: f("fonts.previewUnavailable") })
      ] }, X);
    }) }),
    /* @__PURE__ */ l.jsx(
      Fe,
      {
        id: "font-pack-section",
        "data-testid": "font-pack-section",
        className: "font-pack-section",
        hidden: $e.length === 0,
        value: R,
        onChange: $,
        keepMounted: !0,
        keepMountedMode: "display-none",
        children: /* @__PURE__ */ l.jsxs(Fe.Item, { value: "packs", children: [
          /* @__PURE__ */ l.jsx(Fe.Control, { children: f("fonts.morePacks") }),
          /* @__PURE__ */ l.jsx(Fe.Panel, { children: /* @__PURE__ */ l.jsx(he, { id: "font-pack-options", "data-testid": "font-pack-options", className: "font-pack-options", gap: "sm", children: $e.map((X) => {
            const ae = h?.packs[X] ?? [], pe = ae.filter((ne) => !n.includes(ne)), Ne = h?.families.filter((ne) => pe.includes(ne.family)).reduce((ne, Y) => ne + Y.bytes, 0) ?? 0;
            return /* @__PURE__ */ l.jsx(
              ee,
              {
                "data-pack": X,
                "data-testid": `font-pack-${X}`,
                className: "font-pack-button",
                variant: "default",
                disabled: pe.length === 0,
                onClick: () => Q(X),
                children: /* @__PURE__ */ l.jsxs(he, { gap: "xs", align: "stretch", children: [
                  /* @__PURE__ */ l.jsx("strong", { children: f("fonts.namedPackTitle", { pack: X }) }),
                  /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", c: "dimmed", children: pe.length ? f("fonts.namedPackDownload", { names: Ws(ae), bytes: vh(Ne) }) : f("fonts.namedPackInstalled", { names: Ws(ae) }) }),
                  /* @__PURE__ */ l.jsx(we, { gap: "xs", wrap: "wrap", className: "font-pack-samples", children: ae.map((ne) => {
                    const Y = r.filter((fe) => fe.family === ne).find((fe) => fe.weight === 400 && fe.style === "normal") ?? r.find((fe) => fe.family === ne), K = v?.[ne], J = Y ? kd(Y) : K ? `/catalogue-specimens/${K.src.replace(/^\.\//u, "")}` : null;
                    return /* @__PURE__ */ l.jsxs("span", { className: "font-pack-family", children: [
                      /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", fw: 700, className: "font-pack-family-name", children: ne }),
                      J ? /* @__PURE__ */ l.jsx(
                        yh,
                        {
                          url: J,
                          unavailable: Y ? "fonts.previewUnavailable" : "fonts.cataloguePreviewUnavailable",
                          generation: M + T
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
      ee,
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
        onChange: (X) => te(X.currentTarget.files)
      }
    ),
    /* @__PURE__ */ l.jsx("div", { id: "font-feedback", "data-testid": "font-feedback", className: "font-feedback", "aria-live": "polite", children: u.map((X, ae) => /* @__PURE__ */ l.jsx("p", { children: X }, `${ae}-${X}`)) })
  ] });
}
function k1(e, t) {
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
  return He("font-manager", t, /* @__PURE__ */ l.jsx(S1, { host: e, controller: n })), n;
}
class C1 {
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
const Ly = { size: "1080x1080", width: 1080, height: 1080, label: "common.square" }, $y = { size: "1920x1080", width: 1920, height: 1080, label: "common.landscape" }, Dy = { size: "2480x3508", width: 2480, height: 3508, label: "home.a4" }, Oy = { size: "1200x1800", width: 1200, height: 1800, label: "home.poster" }, E1 = [
  { id: "square", label: "home.instagram", preset: Ly },
  { id: "slide", label: "home.slide", preset: $y },
  { id: "a4", label: "home.a4", preset: Dy },
  { id: "poster", label: "home.poster", preset: Oy },
  { id: "custom", label: "home.custom", preset: null }
], bh = [
  Ly,
  $y,
  { size: "1080x1350", width: 1080, height: 1350, label: "common.portrait" },
  { size: "1080x1920", width: 1080, height: 1920, label: "common.story" },
  Dy,
  Oy
];
function N1({
  host: e,
  controller: t
}) {
  const [n, o] = g.useState(!1), [r, s] = g.useState(""), [a, i] = g.useState(1080), [c, d] = g.useState(1080), [u, p] = g.useState("#ffffff"), [h, m] = g.useState("1080x1080"), [v, y] = g.useState(!1);
  Le(), g.useEffect(() => (t.current = (w = bh[0]) => {
    s(""), i(w?.width ?? 1080), d(w?.height ?? 1080), p("#ffffff"), m(w?.size ?? ""), o(!0);
  }, () => {
    t.current = null;
  }), [t]);
  async function x(w) {
    w.preventDefault();
    const C = r.trim(), j = Number(a), k = Number(c);
    if (!(!C || !Number.isFinite(j) || !Number.isFinite(k)) && !(j <= 0 || k <= 0 || v)) {
      y(!0);
      try {
        await e.create(C, j, k, u) && o(!1);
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
      onClose: () => o(!1),
      title: f("dialogs.newProjectTitle"),
      centered: !0,
      size: "lg",
      children: /* @__PURE__ */ l.jsx("form", { id: "new-project-form", onSubmit: (w) => {
        x(w);
      }, children: /* @__PURE__ */ l.jsxs(he, { gap: "md", children: [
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
        /* @__PURE__ */ l.jsxs(he, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx(G, { fw: 600, children: f("canvas.label") }),
          /* @__PURE__ */ l.jsx(co, { id: "canvas-presets", cols: { base: 2, sm: 3 }, children: bh.map((w) => /* @__PURE__ */ l.jsx(
            ee,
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
        /* @__PURE__ */ l.jsxs(we, { grow: !0, align: "start", children: [
          /* @__PURE__ */ l.jsx(
            ds,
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
            ds,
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
            _a,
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
        /* @__PURE__ */ l.jsxs(we, { justify: "flex-end", children: [
          /* @__PURE__ */ l.jsx(ee, { id: "new-project-cancel", type: "button", variant: "default", onClick: () => o(!1), children: f("common.cancel") }),
          /* @__PURE__ */ l.jsx(ee, { id: "create-project-confirm", type: "submit", loading: v, children: f("dialogs.createProject") })
        ] })
      ] }) })
    }
  );
}
function P1(e) {
  const t = document.getElementById("new-project-dialog-mount");
  if (!t) throw new Error("missing element #new-project-dialog-mount");
  const n = { current: null };
  return He("project-create", t, /* @__PURE__ */ l.jsx(N1, { host: e, controller: n })), { open: (o) => n.current?.(o) };
}
const fa = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" }), wh = {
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
function Ef({ kind: e, operation: t }) {
  return e === "undone" ? f("activity.undone") : e === "redone" ? f("activity.redone") : e === "batchApplied" ? f("activity.batch") : t && Object.hasOwn(wh, t) ? f(wh[t]) : f("activity.changed");
}
function T1(e) {
  const t = Ef({ kind: "applied", operation: e.operation ?? null });
  return e.operation === "batch" && e.label && e.actor.detail !== zy ? `${t}: ${e.label}` : t;
}
function R1({ actor: e }) {
  if (e.kind === "human" && e.detail === zy) return f("steps.studio");
  const t = e.kind === "human" ? f("steps.person") : Nf(e.kind);
  return e.detail ? `${t} (${e.detail})` : t;
}
const zy = "reference UI";
function Nf(e) {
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
function I1() {
  Le();
  const e = Tm("agents");
  return e.length === 0 ? null : /* @__PURE__ */ l.jsxs("section", { className: "activity-presence", children: [
    /* @__PURE__ */ l.jsx("strong", { children: Be("agents.connected", e.length) }),
    /* @__PURE__ */ l.jsx("ul", { children: e.map(({ name: t, tool: n }, o) => /* @__PURE__ */ l.jsxs("li", { children: [
      fa(n ? "pulse" : "robot"),
      /* @__PURE__ */ l.jsx("bdi", { title: t, children: t || f("activity.agent") }),
      n && /* @__PURE__ */ l.jsx("bdi", { className: "activity-tool", title: n, children: n })
    ] }, o)) })
  ] });
}
function Fy(e) {
  const t = e === "pseudo" ? "en" : e;
  return {
    short: new Intl.DateTimeFormat(t, { timeStyle: "medium" }),
    full: new Intl.DateTimeFormat(t, { dateStyle: "medium", timeStyle: "medium" })
  };
}
const M1 = g.memo(function({ entry: t, workspace: n, dates: o, onAction: r }) {
  Le();
  const s = g.useId(), a = t.source === "cli" ? "cli" : t.actor.kind, i = Nf(a), c = a === "human" && t.actor.detail === "reference UI" ? null : t.actor.detail, d = t.recordedAt ? new Date(t.recordedAt) : null, u = t.layerName || t.layerId, p = t.actor.kind === "agent" && (t.kind === "applied" || t.kind === "batchApplied"), h = u && f("activity.focus", { layer: u });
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
        /* @__PURE__ */ l.jsx("strong", { className: "activity-operation", children: Ef(t) }),
        t.layerId && h && /* @__PURE__ */ l.jsx(
          ee,
          {
            className: "activity-focus",
            type: "button",
            size: "compact-xs",
            color: "gray",
            variant: "subtle",
            title: t.canFocus ? h : f("activity.layerMissing"),
            "aria-label": h,
            disabled: !t.canFocus,
            leftSection: fa("crosshair"),
            onClick: () => {
              r?.(), vp().focus(t);
            },
            children: /* @__PURE__ */ l.jsx("bdi", { children: u })
          }
        ),
        p && /* @__PURE__ */ l.jsxs("div", { className: "activity-revert", children: [
          /* @__PURE__ */ l.jsx(
            ee,
            {
              className: "activity-undo",
              type: "button",
              size: "compact-xs",
              variant: "default",
              disabled: !t.canUndo,
              "aria-describedby": t.canUndo ? void 0 : s,
              leftSection: fa("arrow-counter-clockwise"),
              onClick: () => {
                r?.(), vp().undo(t);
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
function _y({ scope: e, onAction: t }) {
  Le();
  const n = Tm(e), o = Wo(), r = g.useMemo(() => Fy(o), [o]);
  return /* @__PURE__ */ l.jsxs("div", { className: "activity-view", children: [
    /* @__PURE__ */ l.jsx(I1, {}),
    n.length === 0 ? /* @__PURE__ */ l.jsxs("p", { className: "activity-empty", children: [
      fa("pulse"),
      f(e === "workspace" ? "activity.emptyWorkspace" : "activity.emptyProject")
    ] }) : /* @__PURE__ */ l.jsx("ol", { className: "activity-feed", "aria-label": f(e === "workspace" ? "activity.workspace" : "activity.tab"), children: n.map((s) => /* @__PURE__ */ l.jsx(
      M1,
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
function A1() {
  Le();
  const [e, t] = g.useState(!1), n = g.useCallback(() => t(!1), []);
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx(
      ee,
      {
        id: "home-activity-toggle",
        type: "button",
        variant: "default",
        leftSection: fa("pulse"),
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
        children: e && /* @__PURE__ */ l.jsx("div", { id: "home-activity", children: /* @__PURE__ */ l.jsx(_y, { scope: "workspace", onAction: n }) })
      }
    )
  ] });
}
function L1({ controller: e }) {
  const [t, n] = g.useState(null), [o, r] = g.useState(!1);
  Le();
  const [s, a] = g.useState(""), i = g.useRef(null), c = g.useRef(null), d = g.useRef(null), u = g.useCallback(() => {
    r(!1), n(null), a("");
  }, []), p = g.useCallback((m) => {
    m.preventDefault();
    const v = i.current;
    if (!v?.reportValidity()) return;
    const y = v.value.trim();
    if (!y) return;
    const x = t?.submit;
    u(), x?.(y);
  }, [u, t]), h = g.useCallback((m) => {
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
        /* @__PURE__ */ l.jsx(G, { component: "p", size: "xs", fw: 600, mb: "xs", style: { letterSpacing: "0.08em" }, children: f("dialogs.documentSetup") }),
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
              /* @__PURE__ */ l.jsxs(Nn, { justify: "flex-end", gap: "sm", mt: "lg", children: [
                /* @__PURE__ */ l.jsx(ee, { type: "button", variant: "default", onClick: u, children: f("common.cancel") }),
                /* @__PURE__ */ l.jsx(ee, { id: "name-dialog-confirm", ref: d, type: "submit", children: t ? f(t.confirmKey) : f("common.save") })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function $1() {
  const e = window.document.createElement("div");
  e.dataset.island = "name-prompt", window.document.body.append(e);
  const t = {};
  He("name-prompt", e, /* @__PURE__ */ l.jsx(L1, { controller: t }));
  const n = t.open;
  if (!n) throw new Error("Mantine name prompt failed to mount");
  return {
    request(o, r, s, a) {
      n({ titleKey: o, labelKey: r, confirmKey: s, submit: a });
    }
  };
}
let By = null;
const qd = /* @__PURE__ */ new Set();
function Wd(e) {
  By = e;
  for (const t of qd) t();
}
function D1(e) {
  return qd.add(e), () => {
    qd.delete(e);
  };
}
function Vy() {
  return g.useSyncExternalStore(D1, () => By);
}
function ll(e) {
  switch (e.fault) {
    case "duplicate":
      return f("guides.duplicate");
    case "outside":
      return f("guides.outside", { size: le(e.size) });
    case "tooMany":
      return f("guides.tooMany", { limit: le(yp) });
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
      return f("layouts.noRoom", { count: le(e.count), limit: le(yp) });
  }
}
const ld = (e) => f(e === "vertical" ? "guides.vertical" : "guides.horizontal");
function O1({ guide: e, outside: t, name: n, edit: o, refused: r, after: s }) {
  const a = fj(e.position), [i, c] = g.useState(a), [d, u] = g.useState(null), p = g.useRef(!1), h = (v, y) => {
    if (p.current) return;
    if (v === a) return u(null);
    const x = rg(v);
    if (x === e.position)
      return c(a), u(null);
    const w = x === null ? f("guides.notANumber") : o({ kind: "move", guide: e, position: x });
    if (w || x === null) {
      if (y) return u(w);
      c(a), u(null), w && r(w);
      return;
    }
    p.current = !0, y && s({ ...e, position: x });
  }, m = f("guides.position", { axis: ld(e.axis) });
  return /* @__PURE__ */ l.jsxs(we, { gap: "xs", wrap: "nowrap", align: "flex-start", className: "guide-row", "data-guide": n, "data-axis": e.axis, children: [
    /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", className: "guide-axis", children: ld(e.axis) }),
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
        onChange: (v) => {
          c(v.currentTarget.value), u(null);
        },
        onBlur: (v) => h(v.currentTarget.value, !1),
        onKeyDown: (v) => {
          v.key === "Enter" ? (v.preventDefault(), h(v.currentTarget.value, !0)) : v.key === "Escape" && (v.preventDefault(), v.stopPropagation(), c(a), u(null));
        }
      }
    ),
    /* @__PURE__ */ l.jsx(
      En,
      {
        type: "button",
        size: 30,
        variant: "subtle",
        color: "gray",
        className: "guide-remove",
        title: f("guides.remove"),
        "aria-label": f("guides.removeOne", { axis: ld(e.axis), position: le(e.position) }),
        onClick: () => {
          p.current = !0;
          const v = o({ kind: "remove", guide: e });
          v ? (p.current = !1, u(v)) : s(null);
        },
        children: /* @__PURE__ */ l.jsx("i", { className: "ph ph-trash", "aria-hidden": "true" })
      }
    )
  ] });
}
function z1({ edit: e }) {
  const [t, n] = g.useState("vertical"), [o, r] = g.useState(""), [s, a] = g.useState(null);
  return /* @__PURE__ */ l.jsxs("form", { className: "guide-add", onSubmit: (i) => {
    i.preventDefault();
    const c = rg(o), d = c === null ? f("guides.notANumber") : e({ kind: "add", axis: t, position: c });
    a(d), d || r("");
  }, children: [
    /* @__PURE__ */ l.jsx(
      Go,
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
    /* @__PURE__ */ l.jsx(ee, { id: "guide-add", type: "submit", size: "xs", variant: "default", fullWidth: !0, children: f("guides.add") })
  ] });
}
function F1({ edit: e, refused: t, layout: n }) {
  Le();
  const o = Vy(), { rulers: r } = g.useSyncExternalStore(Rm, kr), s = g.useRef(null), a = g.useRef(null);
  if (g.useEffect(() => {
    const h = a.current;
    if (!h || !s.current) return;
    a.current = null;
    const m = [...s.current.querySelectorAll(".guide-row")];
    (("row" in h ? m.find((x) => x.dataset.guide === h.row) : m[Math.min(h.index, m.length - 1)])?.querySelector("row" in h ? "input" : ".guide-remove") ?? s.current.querySelector("#guide-new-position"))?.focus();
  }), !o) return null;
  const { canvas: i } = o, c = Ia(i), d = /* @__PURE__ */ new Map(), u = [...c].sort((h, m) => h.axis === m.axis ? h.position - m.position : h.axis === "vertical" ? -1 : 1).map((h) => {
    const m = `${h.axis}:${h.position}`, v = d.get(m) ?? 0;
    return d.set(m, v + 1), { guide: h, name: `${m}:${v}` };
  }), p = Im(i);
  return /* @__PURE__ */ l.jsxs(he, { ref: s, gap: "xs", id: "guides-panel", children: [
    /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: f("guides.hint") }),
    !r && /* @__PURE__ */ l.jsx(
      ee,
      {
        id: "guides-show-rulers",
        type: "button",
        size: "xs",
        variant: "subtle",
        leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-ruler", "aria-hidden": "true" }),
        onClick: () => zl("rulers"),
        children: f("view.rulers")
      }
    ),
    p ? /* @__PURE__ */ l.jsx(G, { size: "xs", role: "status", children: f("guides.unreadable") }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsx(z1, { edit: e }, Wo()),
      /* @__PURE__ */ l.jsx(
        ee,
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
    u.length > 0 && /* @__PURE__ */ l.jsx("div", { role: "group", "aria-label": f("guides.section"), className: "guide-list", children: u.map(({ guide: h, name: m }, v) => /* @__PURE__ */ l.jsx(
      O1,
      {
        name: m,
        guide: h,
        outside: !Ma(i, h),
        edit: e,
        refused: t,
        after: (y) => {
          a.current = y ? { row: `${y.axis}:${y.position}:0` } : { index: v };
        }
      },
      `${Wo()}:${m}`
    )) }),
    (u.length > 0 || p) && /* @__PURE__ */ l.jsx(
      ee,
      {
        id: "guides-clear",
        type: "button",
        size: "xs",
        variant: "subtle",
        onClick: () => {
          const h = e({ kind: "clear", guides: c });
          h ? t(h) : a.current = { index: 0 };
        },
        children: f("guides.clear")
      }
    )
  ] }, o.page);
}
function _1(e, t, n, o) {
  return He("guide-panel", e, /* @__PURE__ */ l.jsx(F1, { edit: t, refused: n, layout: o }));
}
const xh = 1e3;
function B1(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
  let o = -1 / 0, r = !1, s = 0, a = null;
  const i = (p, h = !1) => {
    const m = a = { began: p };
    h || e.later(() => {
      a === m && (a = null);
    });
  }, c = (p) => o !== -1 / 0 && (r || p <= o), d = ({ timeStamp: p }) => {
    const h = e.now();
    return p > 0 && p <= h ? p : h;
  }, u = (p) => {
    let h;
    for (const m of t.values())
      m.ended !== null && p - m.ended <= xh && (!h || m.ended >= h.ended) && (h = m);
    return h;
  };
  return {
    get size() {
      return t.size + n.size;
    },
    changed(p = !1) {
      const h = ++s;
      o = e.now(), !(p && !r) && (r = !0, e.shown(() => {
        h === s && (r = !1, o = e.now());
      }));
    },
    counts(p) {
      if (p.isTrusted === !1) return !0;
      const h = d(p), m = p.pointerId ?? -1, v = p.code || p.key || "";
      switch (p.type) {
        case "pointerdown":
          a = null;
          for (const [y, x] of t)
            (x.ended === null && p.isPrimary === !0 && x.pointerType === p.pointerType || x.ended !== null && h - x.ended > xh) && t.delete(y);
          return t.set(m, { began: h, pointerType: p.pointerType, ended: null }), !0;
        case "pointerup": {
          const y = t.get(m);
          return y && (y.ended = h), !0;
        }
        case "pointercancel":
          return t.delete(m), !0;
        case "blur":
          return n.clear(), a = null, !0;
        case "keydown": {
          p.repeat || n.set(v, h);
          const y = n.get(v) ?? -1 / 0;
          return i(y, (p.key ?? p.code) === "Enter" && !p.ctrlKey && !p.metaKey), !(p.repeat && c(y));
        }
        case "keyup":
          return i(n.get(v) ?? -1 / 0), n.delete(v), !0;
        case "click": {
          if ((p.detail ?? 0) > 0) {
            const x = p.pointerId === void 0 ? u(h) : t.get(p.pointerId);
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
const V1 = 250, Di = B1({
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
    }), window.setTimeout(n, V1);
  }
});
let jh = !1;
function Hy() {
  if (!jh) {
    jh = !0;
    for (const e of ["pointerdown", "pointerup", "pointercancel", "keydown", "keyup", "click", "blur"])
      window.addEventListener(e, (t) => {
        e === "blur" && t.target !== window || Di.counts(t) || (t.preventDefault(), t.stopImmediatePropagation());
      }, !0);
  }
}
function qy(e, t, n = "") {
  g.useLayoutEffect(() => {
    if (e !== null)
      return Di.changed(), () => Di.changed(t.current);
  }, [e]), g.useLayoutEffect(() => {
    e !== null && Di.changed(!0);
  }, [n]);
}
const Wy = () => ({ "aria-label": f("common.close"), "data-once": "" }), H1 = "guides-layout", q1 = { columns3: "layouts.columns3", columns12: "layouts.columns12", grid3: "layouts.grid3" }, W1 = 'dialog, [role="dialog"], [role="alertdialog"]', cl = (e) => e !== null && e.isConnected && e.closest(W1) !== null && !e.matches(":disabled");
function U1(e, t) {
  const n = () => {
    cl(document.activeElement) || e();
  }, o = () => {
    window.setTimeout(() => {
      r && n();
    }, 0);
  };
  let r = !0;
  const s = (i) => {
    i.preventDefault(), i.stopImmediatePropagation();
  }, a = (i) => {
    r && (i.target instanceof Element && cl(i.target) || (s(i), i.key === "Escape" ? t() : n()));
  };
  return window.addEventListener("keydown", a, !0), document.addEventListener("focusin", o, !0), document.addEventListener("focusout", o, !0), () => {
    r = !1, window.removeEventListener("keydown", a, !0), document.removeEventListener("focusin", o, !0), document.removeEventListener("focusout", o, !0);
  };
}
function K1({ canvas: e, lines: t }) {
  const { width: n, height: o } = e, r = Pu(e), s = ({ axis: a, position: i }, c, d) => a === "vertical" ? /* @__PURE__ */ l.jsx("line", { className: d, x1: i, x2: i, y1: 0, y2: o }, c) : /* @__PURE__ */ l.jsx("line", { className: d, x1: 0, x2: n, y1: i, y2: i }, c);
  return /* @__PURE__ */ l.jsxs("svg", { className: "layout-preview", viewBox: `0 0 ${n} ${o}`, "aria-hidden": "true", children: [
    /* @__PURE__ */ l.jsx("rect", { className: "layout-page", width: n, height: o }),
    r && /* @__PURE__ */ l.jsx("rect", { className: "layout-safe", x: r.left, y: r.top, width: n - r.left - r.right, height: o - r.top - r.bottom }),
    Ia(e).filter((a) => Ma(e, a)).map((a, i) => s(a, i, "layout-old")),
    t.map((a, i) => s(a, i, "layout-new"))
  ] });
}
function G1({ view: e, opening: t, closing: n, waits: o, apply: r, close: s, focus: a }) {
  const { canvas: i } = e, c = g.useMemo(() => Rx(i), [i]), { key: d } = c, u = Pu(i), [p, h] = g.useState("columns3"), [m, v] = g.useState("page"), [y, x] = g.useState(d), [w, C] = g.useState(null), j = g.useRef(null), k = g.useRef(null);
  qy(JSON.stringify([t, e.page, o, d]), n, `${p} ${m}`);
  const E = Ia(i), M = E.filter((D) => !Ma(i, D)).length, { layout: L, result: R } = c.of(p, m), $ = Im(i), T = R instanceof Tu ? ll(R) : null, B = y !== d, z = (D) => (q) => {
    D(q), x(d), C(null);
  };
  a.current = () => {
    (k.current ?? j.current?.querySelector("input[type=radio]:checked:not(:disabled)") ?? j.current?.closest("[role=dialog]"))?.focus({ preventScroll: !0 });
  }, g.useLayoutEffect(() => {
    cl(document.activeElement) || a.current();
  });
  const _ = (D, q, F) => /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("dt", { children: q }),
    /* @__PURE__ */ l.jsx("dd", { "data-fact": D, children: F })
  ] });
  return /* @__PURE__ */ l.jsxs(he, { ref: j, gap: "md", "data-layout-key": d, onKeyDownCapture: (D) => {
    D.repeat && (D.key === "Enter" || D.key === " ") && D.preventDefault();
  }, children: [
    /* @__PURE__ */ l.jsx(Zt.Group, { name: "layout-name", value: p, onChange: z(h), label: f("layouts.layout"), children: /* @__PURE__ */ l.jsx(Nn, { gap: "md", wrap: "wrap", mt: "xs", children: Object.keys(bp).map((D) => /* @__PURE__ */ l.jsx(Zt, { value: D, label: f(q1[D]), "data-autofocus": D === p ? "" : void 0 }, D)) }) }),
    /* @__PURE__ */ l.jsx(Zt.Group, { name: "layout-area", value: m, onChange: z(v), label: f("layouts.area"), children: /* @__PURE__ */ l.jsxs(Nn, { gap: "md", wrap: "wrap", mt: "xs", children: [
      /* @__PURE__ */ l.jsx(Zt, { value: "page", label: f("layouts.page") }),
      /* @__PURE__ */ l.jsx(Zt, { value: "safe", label: f("layouts.safe"), disabled: !u, description: u ? void 0 : f("layouts.noMargins") })
    ] }) }),
    !$ && /* @__PURE__ */ l.jsx(K1, { canvas: i, lines: L?.lines ?? [] }),
    /* @__PURE__ */ l.jsxs("dl", { className: "step-facts", children: [
      _("size", f("layouts.pageSize"), f("layouts.size", { width: le(i.width), height: le(i.height) })),
      L && _("lines", f("layouts.newLines"), le(L.lines.length)),
      L && (bp[p].y > 1 ? _("cell", f("layouts.cell"), f("layouts.size", { width: le(L.cell.width), height: le(L.cell.height) })) : _("cell", f("layouts.column"), f("guides.readout", { position: le(L.cell.width) })))
    ] }),
    E.length > 0 && T === null && /* @__PURE__ */ l.jsx(G, { size: "sm", "data-fact": "replaces", children: [Be("layouts.replaces", E.length), M ? Be("layouts.outside", M) : "", f("layouts.undo")].filter(Boolean).join(" ") }),
    o && /* @__PURE__ */ l.jsx(G, { size: "sm", role: "status", "data-fact": "waits", children: f("layouts.waits") }),
    (B || w) && /* @__PURE__ */ l.jsx(G, { ref: k, size: "sm", fw: 600, role: "alert", tabIndex: -1, "data-fact": "changed", children: w ? ll(w) : f("layouts.changed") }, `alert ${d}`),
    T && /* @__PURE__ */ l.jsx(G, { size: "sm", role: "status", "data-fact": "problem", children: T }),
    /* @__PURE__ */ l.jsxs(Nn, { justify: "flex-end", gap: "sm", wrap: "wrap", children: [
      /* @__PURE__ */ l.jsx(ee, { type: "button", variant: "default", "data-layout-cancel": !0, "data-once": !0, onClick: s, children: f("common.cancel") }),
      /* @__PURE__ */ l.jsx(ee, { type: "button", "data-layout-apply": !0, "data-once": !0, disabled: T !== null, onClick: () => {
        const D = r({ kind: "layout", name: p, area: m, seen: d });
        D ? C(D) : s();
      }, children: f(E.length ? "layouts.replace" : "layouts.add") })
    ] }, `buttons ${d}`)
  ] });
}
function Y1({ host: e, controller: t }) {
  Le();
  const n = Vy(), [o, r] = g.useState(null), s = g.useRef(() => {
  });
  t.open = () => {
    const p = e.target();
    a.current = !1, p && r((h) => ({ ...p, count: (h?.count ?? 0) + 1 }));
  };
  const a = g.useRef(!1), i = () => {
    a.current = !0, r(null);
  }, c = g.useRef(!1);
  t.close = () => {
    c.current = !0, _n.flushSync(() => r(null)), c.current = !1;
  };
  const d = o && n?.page === o.page ? n : null, u = o !== null && d !== null;
  return g.useEffect(() => {
    o && !d && r(null);
  }), g.useLayoutEffect(() => {
    if (!u) return;
    const p = U1(() => s.current(), i);
    return () => {
      if (p(), cl(document.activeElement) && !document.activeElement.closest("#layout-guides")) return;
      const h = document.getElementById(H1);
      c.current || h?.focus({ preventScroll: !0 }), (!h || document.activeElement !== h) && e.canvas.focus({ preventScroll: !0 });
    };
  }, [u]), /* @__PURE__ */ l.jsx(
    ut,
    {
      id: "layout-guides",
      "data-state": u ? "open" : "closed",
      opened: u,
      onClose: i,
      title: f("layouts.title"),
      centered: !0,
      size: "min(34rem, calc(100vw - 2rem))",
      padding: "lg",
      closeOnClickOutside: !1,
      returnFocus: !1,
      transitionProps: { duration: 0 },
      closeButtonProps: Wy(),
      children: o && d && /* @__PURE__ */ l.jsx(G1, { opening: o.count, closing: a, view: d, waits: e.waits(o.target), apply: (p) => e.apply(p, o.target), close: i, focus: s }, o.count)
    }
  );
}
function X1(e) {
  const t = window.document.createElement("div");
  t.dataset.island = "layout-guides", window.document.body.append(t);
  const n = {};
  return Hy(), He("layout-guides", t, /* @__PURE__ */ l.jsx(Y1, { host: e, controller: n })), { open: () => n.open?.(), close: () => n.close?.() };
}
function J1({ controller: e }) {
  Le();
  const [t, n] = g.useState(null), [o, r] = g.useState(!1), s = g.useRef(null), a = g.useRef(!1), i = g.useCallback(() => {
    e.closed?.(), a.current = !0, r(!1);
  }, [e]), c = g.useRef(null);
  g.useLayoutEffect(() => {
    if (o)
      return () => {
        const p = document.activeElement;
        if (!(p && p !== document.body && !p.closest("#step-question"))) {
          for (const h of [c.current, document.getElementById("canvas")])
            if (!(!(h instanceof HTMLElement) || h === document.body) && (h.focus({ preventScroll: !0 }), document.activeElement === h))
              return;
        }
      };
  }, [o]), e.show = (p, h = !1) => {
    a.current = h, p && !o && (c.current = document.activeElement), p && n(p), r(p !== null);
  }, qy(o && t ? JSON.stringify([t.number, t.project, t.direction, t.transaction]) : null, a);
  const d = t?.direction !== "redo", u = t?.text();
  return /* @__PURE__ */ l.jsx(
    ut,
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
      closeButtonProps: Wy(),
      children: t && u && // A new step gets new buttons: a press on an old one does not reach it.
      /* @__PURE__ */ l.jsxs(
        he,
        {
          gap: "md",
          "data-step": t.transaction,
          onKeyDownCapture: (p) => {
            p.repeat && (p.key === "Enter" || p.key === " ") && p.preventDefault();
          },
          children: [
            /* @__PURE__ */ l.jsx(G, { size: "sm", role: t.changed ? "alert" : void 0, children: f(t.changed ? "steps.changed" : d ? "steps.undoLead" : "steps.redoLead") }),
            /* @__PURE__ */ l.jsxs("dl", { className: "step-facts", children: [
              /* @__PURE__ */ l.jsx("dt", { children: f("steps.change") }),
              /* @__PURE__ */ l.jsx("dd", { "data-fact": "change", children: /* @__PURE__ */ l.jsx("bdi", { children: u.change }) }),
              /* @__PURE__ */ l.jsx("dt", { children: f("steps.page") }),
              /* @__PURE__ */ l.jsx("dd", { "data-fact": "page", children: u.page }),
              /* @__PURE__ */ l.jsx("dt", { children: f("steps.by") }),
              /* @__PURE__ */ l.jsx("dd", { "data-fact": "by", children: /* @__PURE__ */ l.jsx("bdi", { children: u.by }) })
            ] }),
            /* @__PURE__ */ l.jsxs(Nn, { justify: "flex-end", gap: "sm", wrap: "wrap", children: [
              /* @__PURE__ */ l.jsx(ee, { ref: s, type: "button", variant: "default", "data-autofocus": !0, "data-step-cancel": !0, "data-once": !0, onClick: i, children: f("common.cancel") }),
              /* @__PURE__ */ l.jsx(ee, { type: "button", "data-step-confirm": !0, "data-once": !0, onClick: () => {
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
let Uy = () => !1;
typeof window < "u" && window.addEventListener("keydown", (e) => {
  e.key !== "Escape" || e.isComposing || !Uy() || (e.preventDefault(), e.stopImmediatePropagation());
}, !0);
function Z1() {
  const e = window.document.createElement("div");
  e.dataset.island = "step-question", window.document.body.append(e);
  const t = {};
  He("step-question", e, /* @__PURE__ */ l.jsx(J1, { controller: t }));
  let n = 0, o = null;
  return t.closed = () => {
    o = null;
  }, Hy(), Uy = () => o ? (o = null, t.show?.(null, !0), !0) : !1, {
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
const Ud = "input, select, textarea, [contenteditable=true], [role=slider], [role=spinbutton]";
function pa(e, t) {
  if (t.some((n) => n.contains(e))) return e;
  for (let n = e; n; n = n.parentElement)
    if (n.id)
      for (const o of t) {
        const r = o.querySelector(`[aria-controls="${CSS.escape(n.id)}"]`);
        if (r) return r;
      }
  return null;
}
function Sh(e) {
  const t = e.getAttribute("aria-controls");
  return t ? document.getElementById(t) : null;
}
function kh(e, t) {
  const n = (r) => [
    r.tagName,
    r.getAttribute("aria-label"),
    r.getAttribute("type"),
    r.getAttribute("type") === "radio" ? r.getAttribute("value") : ""
  ].join(`
`), o = n(e);
  return [...t.querySelectorAll(e.tagName)].filter((r) => n(r) === o);
}
function Ch(e, t) {
  const n = t.find((s) => s.contains(e));
  if (!n) return () => null;
  const { id: o } = e, r = kh(e, n).indexOf(e);
  return (s = n) => {
    const a = o ? document.getElementById(o) : null;
    return a && s.contains(a) ? a : kh(e, s)[r] ?? null;
  };
}
class Q1 {
  control = null;
  constructor(t) {
    const n = (o) => pa(o, t()) !== null;
    document.addEventListener("focusin", (o) => {
      const { target: r } = o;
      r instanceof HTMLElement && (this.control && !r.matches(Ud) && n(r) || (this.control = r.matches(Ud) && (n(r) || !r.closest("[role=dialog]")) ? r : null));
    }, !0);
    for (const o of ["pointerdown", "click"]) window.addEventListener(o, (r) => {
      r.target instanceof Node && this.control?.contains(r.target) || (this.control = null);
    }, !0);
    window.addEventListener("keydown", (o) => {
      const { control: r } = this;
      if (!r || !["Tab", "Enter", "Escape"].includes(o.key)) return;
      const s = pa(r, t()) !== r;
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
function eN(e, t, n) {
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
const tN = {
  chart: "generated.kindChart",
  table: "generated.kindTable",
  qr: "generated.kindQr"
}, Ky = {
  bar: "generated.typeBar",
  column: "generated.typeColumn",
  line: "generated.typeLine",
  area: "generated.typeArea",
  pie: "generated.typePie",
  donut: "generated.typeDonut",
  scatter: "generated.typeScatter"
};
function Eh(e) {
  return e === "qr" ? "data" : "csv";
}
function nN({ controller: e }) {
  Le();
  const [t, n] = g.useState(null), [o, r] = g.useState(!1), [s, a] = g.useState("chart"), [i, c] = g.useState("csv"), [d, u] = g.useState("bar"), [p, h] = g.useState(""), [m, v] = g.useState(null), [y, x] = g.useState(""), [w, C] = g.useState(""), [j, k] = g.useState(null), [E, M] = g.useState(!1), L = g.useCallback(() => {
    r(!1), n(null), k(null), M(!1);
  }, []);
  e.open = (z) => {
    n(z), a(z.kind), c(z.mode === "replace" ? "json" : Eh(z.kind)), u("bar"), h(""), v(null), x(z.spec), C(""), k(null), M(!1), r(!0);
  };
  const R = async () => {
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
  }, $ = async (z) => {
    if (z.preventDefault(), !t || E) return;
    k(null);
    let _;
    try {
      _ = await R();
    } catch (D) {
      k(D instanceof Error ? D.message : String(D));
      return;
    }
    M(!0);
    try {
      await t.submit(_), L();
    } catch (D) {
      M(!1), k(D instanceof Error ? D.message : String(D));
    }
  }, T = t?.mode === "replace", B = s === "qr" ? [{ value: "data", label: f("generated.sourceData") }, { value: "json", label: f("generated.sourceJson") }] : [{ value: "csv", label: f("generated.sourceCsv") }, { value: "json", label: f("generated.sourceJson") }];
  return /* @__PURE__ */ l.jsx(
    ut,
    {
      id: "generated-dialog",
      "data-state": o ? "open" : "closed",
      opened: o,
      onClose: L,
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
      }, children: /* @__PURE__ */ l.jsxs(he, { gap: "sm", children: [
        T ? null : /* @__PURE__ */ l.jsx(
          Go,
          {
            id: "generated-kind",
            fullWidth: !0,
            value: s,
            onChange: (z) => {
              const _ = z;
              a(_), c(Eh(_)), k(null);
            },
            data: ["chart", "table", "qr"].map((z) => ({ value: z, label: f(tN[z]) }))
          }
        ),
        T ? null : /* @__PURE__ */ l.jsx(
          Go,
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
            rc,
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
              Ko,
              {
                id: "generated-chart-type",
                label: f("generated.chartType"),
                value: d,
                onChange: (z) => u(z.currentTarget.value),
                data: Mm.map((z) => ({ value: z, label: f(Ky[z]) }))
              }
            ),
            /* @__PURE__ */ l.jsx(
              et,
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
          et,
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
          mr,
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
        j ? /* @__PURE__ */ l.jsx(za, { id: "generated-error", color: "red", variant: "light", children: j }) : null,
        /* @__PURE__ */ l.jsxs(Nn, { justify: "flex-end", gap: "sm", mt: "sm", children: [
          /* @__PURE__ */ l.jsx(ee, { type: "button", variant: "default", onClick: L, children: f("common.cancel") }),
          /* @__PURE__ */ l.jsx(ee, { id: "generated-confirm", type: "submit", loading: E, children: f(T ? "generated.replaceConfirm" : "generated.insertConfirm") })
        ] })
      ] }) })
    }
  );
}
function oN() {
  const e = window.document.createElement("div");
  e.dataset.island = "generated-dialog", window.document.body.append(e);
  const t = {};
  He("generated-dialog", e, /* @__PURE__ */ l.jsx(nN, { controller: t }));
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
let or, us = { phase: "idle" };
const Kd = /* @__PURE__ */ new Set();
let Oi = null;
const Fn = {
  configure(e) {
    or = e;
  },
  subscribe(e) {
    return Kd.add(e), () => {
      Kd.delete(e);
    };
  },
  snapshot: () => us,
  busy: () => us.phase !== "idle",
  status(e) {
    xn({ status: e });
  },
  cancel() {
    Oi?.abort();
  }
};
function xn(e) {
  us = { ...us, ...e };
  for (const t of Kd) t();
}
function Gy(e) {
  switch (e instanceof Ce ? e.code : "") {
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
async function rN() {
  if (!Fn.busy()) {
    xn({ phase: "checking", error: void 0, note: void 0 });
    try {
      const e = await Ei("check");
      or.status(e), xn({ phase: "idle", note: e.newer ? void 0 : "updates.current" });
    } catch (e) {
      xn({ phase: "idle", error: Gy(e) });
    }
  }
}
function Yy(e, t, n) {
  const o = t.studio?.restart;
  return !!o && e.requestId === o.requestId && t.current === (o.rolledBack ? e.current : e.target) && e.workspace === n.workspace && e.executable === n.executable && !n.tokenRequired;
}
async function sN(e) {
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
      if (Yy(e, o, r)) return !0;
    } catch {
    }
  }
  return !1;
}
async function aN() {
  const e = us.status;
  if (Fn.busy() || !e?.studio?.canInstall || !e.newer || !e.latest) return;
  if (or.canSave && !or.canSave()) {
    xn({ phase: "idle", error: "updates.saveFailed", note: void 0 });
    return;
  }
  const t = [...crypto.getRandomValues(new Uint8Array(16))].map((r) => r.toString(16).padStart(2, "0")).join(""), n = new AbortController(), o = or.failedWrites();
  Oi = n, xn({ phase: "downloading", error: void 0, note: void 0 });
  try {
    const r = await Gi(), s = { requestId: t, current: e.current, target: e.latest, workspace: r.workspace, executable: r.executable };
    if ((await Ei("install", t, e.latest, n.signal)).phase !== "ready") throw new Error();
    n.signal.throwIfAborted(), Oi = null, xn({ phase: "saving" }), await or.save(s, o), xn({ phase: "restarting" });
    try {
      await Ei("restart", t);
    } catch (i) {
      if (i instanceof Ce) throw i;
    }
    if (xn({ phase: "reconnecting" }), await sN(s)) {
      window.location.reload();
      return;
    }
    xn({ phase: "idle", error: "updates.reconnectFailed" });
  } catch (r) {
    await Ei("cancel", t).catch(() => {
    }), or.discard();
    const s = n.signal.aborted;
    xn({
      phase: "idle",
      error: s ? void 0 : us.phase === "saving" ? "updates.saveFailed" : Gy(r),
      note: s ? "updates.cancelled" : void 0
    });
  } finally {
    Oi = null;
  }
}
function iN(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function lN({ controller: e }) {
  const { status: t, phase: n, error: o, note: r } = g.useSyncExternalStore(Fn.subscribe, Fn.snapshot), s = t?.studio, a = n !== "idle", { colorScheme: i, setColorScheme: c } = Lj(), [d, u] = g.useState(!1), [p, h] = g.useState("settings-agents");
  Le();
  const m = g.useRef(null), v = g.useRef(null), y = g.useRef(null);
  function x(j = "settings-agents", k) {
    h(j), k && (m.current && (m.current.checked = k.follow), v.current && (v.current.value = k.language)), u(!0);
  }
  function w() {
    Fn.busy() || u(!1);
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
  return /* @__PURE__ */ l.jsx(ut, { ref: y, id: "settings-dialog", "data-state": d ? "open" : "closed", opened: d, onClose: w, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, keepMountedMode: "display-none", children: /* @__PURE__ */ l.jsx("form", { id: "settings-form", onSubmit: C, children: /* @__PURE__ */ l.jsxs(he, { gap: "md", children: [
    /* @__PURE__ */ l.jsxs(we, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: f("settings.preferences") }),
        /* @__PURE__ */ l.jsx(G, { component: "h2", fw: 700, children: f("settings.openButton") })
      ] }),
      /* @__PURE__ */ l.jsx(ee, { id: "settings-close", type: "submit", value: "cancel", variant: "subtle", disabled: a, title: f("common.close"), "aria-label": f("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ l.jsxs(Fe, { value: p, onChange: (j) => {
      a || h(j);
    }, variant: "separated", keepMounted: !0, keepMountedMode: "display-none", children: [
      /* @__PURE__ */ l.jsxs(Fe.Item, { id: "settings-agents", className: "settings-section", value: "settings-agents", children: [
        /* @__PURE__ */ l.jsx(Fe.Control, { children: /* @__PURE__ */ l.jsxs(we, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-robot", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(he, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: f("settings.collaboration") }),
            /* @__PURE__ */ l.jsx(G, { id: "settings-agents-heading", fw: 600, children: f("settings.aiAgents") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(Fe.Panel, { children: /* @__PURE__ */ l.jsxs(he, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(ee, { id: "agents", type: "button", leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-plugs-connected", "aria-hidden": "true" }), children: f("agents.dialogTitle") }),
          /* @__PURE__ */ l.jsx(In, { id: "setting-follow", ref: m, defaultChecked: !0, label: f("agents.followChanges") }),
          /* @__PURE__ */ l.jsx(G, { size: "sm", c: "dimmed", children: f("agents.followHint") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs(Fe.Item, { id: "settings-document", className: "settings-section", value: "settings-document", children: [
        /* @__PURE__ */ l.jsx(Fe.Control, { children: /* @__PURE__ */ l.jsxs(we, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-file", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(he, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: f("settings.project") }),
            /* @__PURE__ */ l.jsx(G, { id: "settings-document-heading", fw: 600, children: f("settings.projectActions") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(Fe.Panel, { children: /* @__PURE__ */ l.jsxs(he, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(ee, { id: "rename-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-pencil-simple", "aria-hidden": "true" }), children: f("projects.renameButton") }),
          /* @__PURE__ */ l.jsx(ee, { id: "duplicate-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-copy", "aria-hidden": "true" }), children: f("projects.duplicateButton") }),
          /* @__PURE__ */ l.jsx(ee, { id: "reload", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-arrows-clockwise", "aria-hidden": "true" }), children: f("projects.reloadButton") }),
          /* @__PURE__ */ l.jsx(ee, { id: "delete-project", type: "button", color: "red", variant: "light", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-trash", "aria-hidden": "true" }), children: f("projects.deleteButton") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs(Fe.Item, { id: "settings-fonts", className: "settings-section", value: "settings-fonts", children: [
        /* @__PURE__ */ l.jsx(Fe.Control, { children: /* @__PURE__ */ l.jsxs(we, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-text-aa", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(he, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: f("settings.workspace") }),
            /* @__PURE__ */ l.jsx(G, { id: "settings-fonts-heading", fw: 600, children: f("toolbar.fontsButton") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(Fe.Panel, { children: /* @__PURE__ */ l.jsxs(he, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(G, { className: "hint", size: "sm", c: "dimmed", children: f("fonts.settingsHint") }),
          /* @__PURE__ */ l.jsx(ee, { id: "settings-fonts-open", type: "button", variant: "default", leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-arrow-square-out", "aria-hidden": "true" }), children: f("fonts.openTools") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs(Fe.Item, { id: "settings-application", className: "settings-section", value: "settings-application", children: [
        /* @__PURE__ */ l.jsx(Fe.Control, { children: /* @__PURE__ */ l.jsxs(we, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-gear-six", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(he, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: f("settings.application") }),
            /* @__PURE__ */ l.jsx(G, { id: "settings-application-heading", fw: 600, children: f("settings.updatesControl") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(Fe.Panel, { children: /* @__PURE__ */ l.jsxs(he, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(Ko, { id: "setting-language", ref: v, label: /* @__PURE__ */ l.jsx("span", { "data-i18n": "settings.languageLabel", children: f("settings.languageLabel") }), defaultValue: "en", data: [
            { value: "en", label: f("settings.languageEnglish") },
            { value: "fr", label: f("settings.languageFrench") },
            { value: "de", label: f("settings.languageGerman") }
          ] }),
          /* @__PURE__ */ l.jsx(
            dn.Wrapper,
            {
              id: "setting-appearance-wrapper",
              label: f("settings.appearance"),
              labelElement: "div",
              labelProps: { id: "setting-appearance-label" },
              children: /* @__PURE__ */ l.jsx(
                Go,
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
          /* @__PURE__ */ l.jsxs(he, { id: "setting-program", gap: 2, children: [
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
          /* @__PURE__ */ l.jsx(ee, { id: "shutdown", type: "button", color: "red", variant: "light", hidden: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-power", "aria-hidden": "true" }), children: f("app.stop") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs(Fe.Item, { id: "settings-updates", className: "settings-section", value: "settings-updates", children: [
        /* @__PURE__ */ l.jsx(Fe.Control, { children: /* @__PURE__ */ l.jsxs(we, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx(G, { fw: 600, children: f("updates.title") })
        ] }) }),
        /* @__PURE__ */ l.jsx(Fe.Panel, { children: /* @__PURE__ */ l.jsxs(he, { gap: "sm", "aria-busy": a, children: [
          /* @__PURE__ */ l.jsxs(we, { gap: "lg", children: [
            /* @__PURE__ */ l.jsxs(he, { gap: 0, children: [
              /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: f("updates.installed") }),
              /* @__PURE__ */ l.jsx(G, { fw: 600, id: "update-installed", children: t?.current ?? "—" })
            ] }),
            /* @__PURE__ */ l.jsxs(he, { gap: 0, children: [
              /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: f("updates.available") }),
              /* @__PURE__ */ l.jsx(G, { fw: 600, id: "update-available", children: t?.latest ?? f("updates.unknown") })
            ] }),
            /* @__PURE__ */ l.jsxs(he, { gap: 0, children: [
              /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: f("updates.installation") }),
              /* @__PURE__ */ l.jsx(G, { fw: 600, id: "update-owner", children: s ? f(`updates.owner.${s.owner}`) : f("updates.owner.hosted") })
            ] })
          ] }),
          s?.owner === "managed" && /* @__PURE__ */ l.jsx(G, { size: "sm", children: f("updates.managed", { manager: s.manager ?? "" }) }),
          s?.owner === "repair" && /* @__PURE__ */ l.jsx(G, { size: "sm", children: f("updates.repair") }),
          !s && /* @__PURE__ */ l.jsx(G, { size: "sm", children: f("updates.unavailable") }),
          s?.canInstall && t?.newer && /* @__PURE__ */ l.jsx(G, { size: "sm", children: f("updates.explain") }),
          /* @__PURE__ */ l.jsxs(we, { gap: "xs", children: [
            /* @__PURE__ */ l.jsx(
              ee,
              {
                id: "update-check-now",
                type: "button",
                variant: "default",
                disabled: !s || a,
                onClick: () => {
                  rN();
                },
                children: f("updates.checkNow")
              }
            ),
            s?.canInstall && t?.newer && /* @__PURE__ */ l.jsx(
              ee,
              {
                id: "update-restart",
                type: "button",
                disabled: a,
                onClick: () => {
                  aN();
                },
                children: f("updates.install")
              }
            ),
            n === "downloading" && /* @__PURE__ */ l.jsx(
              ee,
              {
                type: "button",
                variant: "subtle",
                id: "update-cancel",
                onClick: Fn.cancel,
                children: f("common.cancel")
              }
            )
          ] }),
          /* @__PURE__ */ l.jsxs(we, { gap: "xs", "aria-live": "polite", hidden: !a && !o && !r, children: [
            a && /* @__PURE__ */ l.jsx(og, { size: "xs" }),
            /* @__PURE__ */ l.jsx(G, { id: "update-note", size: "sm", role: o ? "alert" : "status", c: o ? "red" : void 0, children: a ? f(`updates.phase.${n}`) : o ? f(o) : r ? f(r) : "" })
          ] }),
          /* @__PURE__ */ l.jsx(
            In,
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
function cN() {
  const e = iN("settings-dialog-mount"), t = { current: null };
  return He("settings", e, /* @__PURE__ */ l.jsx(lN, { controller: t })), {
    open: (n, o) => t.current?.open(n, o),
    close: () => t.current?.close(),
    isOpen: () => t.current?.isOpen() ?? !1
  };
}
const Ur = ["margins", "bleed"], dl = [
  "width",
  "height",
  ...Ur.flatMap((e) => jn.map((t) => `${e}.${t}`))
], Gd = () => ({ texts: {} }), Xy = (e, t) => JSON.stringify(e) === JSON.stringify(t);
function fs(e, t) {
  if (t === "width" || t === "height") return String(e[t]);
  const [n, o] = t.split(".");
  return Ix(e[n])[o];
}
function ps(e, t, n) {
  return e.texts[n]?.text ?? fs(t, n);
}
function Jy(e, t) {
  if (e.bad) return !1;
  const n = e.text.trim();
  return n === t || n !== "" && t !== "" && Number(n) === Number(t);
}
function Nh(e, t, n, o, r) {
  const s = fs(t, n), a = { text: o, base: e.texts[n]?.base ?? s, ...r ? { bad: r } : {} };
  Jy(a, s) ? delete e.texts[n] : e.texts[n] = a;
}
function Yd(e, t, n, o) {
  const r = t.background ?? null;
  Xy(o ? null : n, r) ? delete e.background : e.background = { color: n, transparent: o, base: e.background ? e.background.base : r };
}
function Zy(e, t) {
  for (const n of dl) {
    const o = e.texts[n];
    o && Jy(o, fs(t, n)) && delete e.texts[n];
  }
  e.background && Yd(e, t, e.background.color, e.background.transparent);
}
function cd(e) {
  return !e.background && e.badColor === void 0 && Object.keys(e.texts).length === 0;
}
function ul(e) {
  return !!(e.texts.width || e.texts.height);
}
function dN(e, t, n) {
  const o = jn.map((r) => `${n}.${r}`);
  return {
    changed: o.some((r) => e.texts[r]),
    allEmpty: o.every((r) => !e.texts[r]?.bad && ps(e, t, r).trim() === "")
  };
}
function uN(e, t, n) {
  const o = e.texts[n];
  if (n !== "width" && n !== "height" && !o?.bad && ps(e, t, n).trim() === "") {
    const a = dN(e, t, n.split(".")[0]);
    return a.changed && !a.allEmpty ? "side" : null;
  }
  if (!o) return null;
  const r = o.text.trim(), s = Number(r);
  return n === "width" || n === "height" ? o.bad || r === "" || !Number.isFinite(s) || s <= 0 ? "dimension" : null : o.bad || !Number.isFinite(s) || s < 0 ? "inset" : null;
}
function fN(e, t) {
  const n = dl.filter((o) => {
    const r = e.texts[o];
    return r && r.base !== fs(t, o);
  });
  return e.background && !Xy(e.background.base, t.background ?? null) && n.push("background"), n;
}
function gi(e, t, n) {
  const o = jn.filter((r) => !e.texts[`${n}.${r}`]?.bad).map((r) => ps(e, t, `${n}.${r}`).trim());
  return o.every((r) => r === o[0]);
}
function Qy(e, t) {
  const n = (s) => {
    if (!jn.some((c) => e.texts[`${s}.${c}`])) return {};
    const a = Object.fromEntries(jn.map((c) => [c, ps(e, t, `${s}.${c}`)])), i = Mx(a);
    return { [s]: i && { ...t[s], ...i } };
  }, { width: o, height: r } = e.texts;
  return {
    op: "updateCanvas",
    ...o ? { width: Number(o.text) } : {},
    ...r ? { height: Number(r.text) } : {},
    ...ul(e) ? { anchor: e.anchor ?? "top-left" } : {},
    ...e.background ? { background: e.background.transparent ? null : e.background.color } : {},
    ...n("margins"),
    ...n("bleed")
  };
}
function pN(e, t) {
  const n = Qy(e, t);
  if (!("margins" in n) && !ul(e)) return null;
  const o = "margins" in n ? n.margins : t.margins;
  if (!o) return null;
  const r = n.width ?? t.width, s = n.height ?? t.height, a = (o.left ?? 0) + (o.right ?? 0), i = (o.top ?? 0) + (o.bottom ?? 0);
  return a >= r ? { axis: "width", total: a, size: r } : i >= s ? { axis: "height", total: i, size: s } : null;
}
function hN(e, t) {
  return structuredClone({ ...e, ...t, texts: { ...e.texts, ...t?.texts } });
}
function mN(e, t) {
  const n = e ? structuredClone(e) : Gd();
  return Zy(n, t), n;
}
function Ph(e) {
  const t = e && typeof e == "object" ? e.texts : null;
  return typeof t == "object" && t !== null;
}
const ha = "assemblash-restart-v1";
function gN(e) {
  const t = JSON.stringify(e);
  if (sessionStorage.setItem(ha, t), sessionStorage.getItem(ha) !== t) throw new Error("could not save the view");
}
function vN() {
  const e = `${ha}.probe`;
  try {
    sessionStorage.setItem(e, "1");
    const t = sessionStorage.getItem(e) === "1";
    return sessionStorage.removeItem(e), t;
  } catch {
    return !1;
  }
}
function eb() {
  try {
    sessionStorage.removeItem(ha);
  } catch {
  }
}
async function yN() {
  try {
    const e = sessionStorage.getItem(ha);
    if (!e) return null;
    const t = JSON.parse(e);
    if (!t.identity || !Array.isArray(t.tabs) || !Array.isArray(t.runs)) return null;
    const [n, o] = await Promise.all([Am(), Gi()]);
    if (!Yy(t.identity, n, o)) return null;
    for (const s of t.tabs)
      if (!Array.isArray(s.selection) || !s.selection.every((a) => typeof a == "string") || typeof s.layerQuery != "string" || !["history", "properties", "activity", "layers"].includes(s.activeDock) || s.pageCanvases !== void 0 && !(Array.isArray(s.pageCanvases) && s.pageCanvases.every(Array.isArray)) || s.pan && (!Number.isFinite(s.pan.x) || !Number.isFinite(s.pan.y)) || s.zoom !== null && !Number.isFinite(s.zoom) || s.template && (!Array.isArray(s.template.batch) || !Array.isArray(s.template.values) || !s.template.values.every((a) => Array.isArray(a) && a.every((i) => typeof i == "string")))) return null;
    let r = !1;
    for (const s of t.tabs) {
      s.canvas && !Ph(s.canvas) && (delete s.canvas, r = !0);
      const a = s.pageCanvases?.filter(([, i]) => Ph(i));
      a && a.length !== s.pageCanvases.length && (s.pageCanvases = a, r = !0);
    }
    return { view: t, rolledBack: n.studio?.restart?.rolledBack ?? !1, canvasDropped: r };
  } catch {
    return null;
  }
}
function bN(e, t) {
  const n = new Set(t), o = e.filter((a) => !n.has(a)), r = e.findIndex((a) => n.has(a)), s = r < 0 ? o.length : e.slice(0, r).filter((a) => !n.has(a)).length;
  return [...o.slice(0, s), ...t, ...o.slice(s)];
}
const hs = 64;
class wN {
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
    if (this.entries.length >= hs) throw new RangeError(`at most ${hs} tabs`);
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
function Pf(e) {
  const t = { projects: [], active: null };
  if (!e || typeof e != "object" || Array.isArray(e)) return t;
  const n = e.projects;
  if (!Array.isArray(n)) return t;
  const o = [];
  for (const s of n)
    if (!(typeof s != "string" || s.length === 0 || o.includes(s)) && (o.push(s), o.length === hs))
      break;
  const r = e.active;
  return {
    projects: o,
    active: typeof r == "string" && o.includes(r) ? r : o[0] ?? null
  };
}
function xN(e, t) {
  const n = t.trim().toLocaleLowerCase();
  return e.filter((o) => !n || o.toLocaleLowerCase().includes(n));
}
function jN(e, t, n = hs) {
  if (e.length === 0) return { kind: "empty" };
  const o = e.filter((r) => !t.includes(r));
  return t.length + o.length > n ? { kind: "tooMany", count: e.length, max: n } : { kind: "open", pages: [...e], toOpen: o, order: bN(t, e) };
}
const dd = {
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
function SN({ host: e, controller: t, boundary: n }) {
  const [o, r] = g.useState({
    projects: [],
    query: "",
    currentProject: null,
    unreadable: []
  }), [s, a] = g.useState(""), i = g.useRef(""), [c, d] = g.useState(f("projects.searchPlaceholder")), [u, p] = g.useState(!1), [h, m] = g.useState(-1), [v, y] = g.useState(t.pageSets), x = Le(), w = g.useRef(null), C = g.useRef(!1), j = g.useRef(void 0), k = g.useRef(o);
  k.current = o, g.useEffect(() => (t.setProjects = (I) => {
    if (k.current = I, r(I), m(-1), !I.query) {
      const N = I.currentProject ? I.projects.find((P) => P.id === I.currentProject) : void 0;
      d(N?.name ?? N?.id ?? (I.projects.length ? f("projects.searchPlaceholder") : f("projects.none")));
    }
  }, t.setCurrentProject = (I) => {
    const N = k.current, P = { ...N, currentProject: I };
    k.current = P, r(P);
    const O = I ? N.projects.find((H) => H.id === I) : void 0;
    d(O?.name ?? O?.id ?? (N.projects.length ? f("projects.searchPlaceholder") : f("projects.none")));
  }, t.setPageSets = (I) => y(I), y(t.pageSets), t.focus = () => w.current?.focus(), t.setOpen = (I) => {
    p((N) => {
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
    e.openChanged?.(u), u && C.current && w.current?.focus(), C.current = !1;
  }, [u]), g.useEffect(() => {
    if (s) return;
    const I = o.currentProject ? o.projects.find((N) => N.id === o.currentProject) : void 0;
    d(I?.name ?? I?.id ?? (o.projects.length ? f("projects.searchPlaceholder") : f("projects.none")));
  }, [x]), g.useEffect(() => {
    const I = (N) => {
      (!(N.target instanceof Node) || !n.contains(N.target)) && (p(!1), m(-1));
    };
    return document.addEventListener("pointerdown", I), () => document.removeEventListener("pointerdown", I);
  }, [n]);
  function E(I) {
    p(I), I || m(-1);
  }
  function M(I) {
    const N = { ...k.current, currentProject: I.id };
    k.current = N, r(N), d(I.name ?? I.id), i.current = "", a(""), w.current && (w.current.value = ""), w.current?.blur(), E(!1), e.openProject(I.id);
  }
  function L(I) {
    i.current = I, a(I), window.clearTimeout(j.current), j.current = window.setTimeout(() => e.search(I.trim()), 150);
  }
  function R(I) {
    i.current = "", a(""), w.current && (w.current.value = ""), w.current?.blur(), E(!1), e.openPageSet(I);
  }
  const $ = xN(v, s), T = o.projects.length + $.length, B = (I) => I < o.projects.length ? `project-option-${I}` : `page-set-option-${I - o.projects.length}`;
  function z(I) {
    if (u || E(!0), T === 0) return;
    const N = I > 0 ? 0 : T - 1, P = h < 0 ? N : Math.max(0, Math.min(T - 1, h + I));
    m(P), window.requestAnimationFrame(() => {
      document.getElementById(B(P))?.scrollIntoView({ block: "nearest" });
    });
  }
  const _ = s.trim().toLocaleLowerCase(), D = o.unreadable.filter((I) => !_ || I.id.toLocaleLowerCase().includes(_)), q = o.projects.length === 0 && $.length === 0 && D.length === 0 ? o.query ? f("projects.noMatching") : f("projects.none") : "", F = u && h >= 0 && h < T ? B(h) : void 0;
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
        "aria-activedescendant": F,
        role: "combobox",
        onChange: (I) => L(I.currentTarget.value),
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
          const P = h >= o.projects.length ? $[h - o.projects.length] : void 0;
          if (P) {
            I.preventDefault(), R(P);
            return;
          }
          const O = o.projects[h], H = N.trim().toLocaleLowerCase(), V = o.projects.find(
            (W) => W.id.toLocaleLowerCase() === H || (W.name ?? W.id).toLocaleLowerCase() === H
          ) ?? O;
          V && (I.preventDefault(), M(V));
        }
      }
    ),
    /* @__PURE__ */ l.jsx(
      ee,
      {
        id: "project-picker-toggle",
        className: "project-picker-toggle",
        type: "button",
        variant: "subtle",
        "aria-label": f("projects.showButton"),
        "aria-controls": "project-options",
        "aria-expanded": u,
        onClick: () => {
          const I = !u;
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
        "aria-label": f("projects.optionsLabel"),
        hidden: !u,
        children: [
          u && o.projects.map((I, N) => /* @__PURE__ */ l.jsxs(
            ee,
            {
              id: `project-option-${N}`,
              className: `project-option${N === h ? " active" : ""}`,
              styles: dd,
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
                    children: Be("projects.layerCount", I.layers)
                  }
                )
              ]
            },
            I.id
          )),
          u && D.map((I) => /* @__PURE__ */ l.jsxs(
            ee,
            {
              className: "project-option project-option-unreadable",
              styles: dd,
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
                /* @__PURE__ */ l.jsx("span", { className: "project-option-count", children: f("projects.unreadable") })
              ]
            },
            `unreadable:${I.id}`
          )),
          u && $.length > 0 ? /* @__PURE__ */ l.jsx("p", { className: "project-options-heading", role: "presentation", children: f("pageSets.heading") }) : null,
          u && $.map((I, N) => /* @__PURE__ */ l.jsxs(
            ee,
            {
              id: `page-set-option-${N}`,
              className: `project-option page-set-option${o.projects.length + N === h ? " active" : ""}`,
              styles: dd,
              type: "button",
              variant: "subtle",
              title: f("pageSets.openLabel", { set: I }),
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
                /* @__PURE__ */ l.jsx("span", { className: "project-option-count", children: f("pageSets.option") })
              ]
            },
            `set:${I}`
          )),
          u && q ? /* @__PURE__ */ l.jsx("p", { className: "project-options-empty", children: q }) : null
        ]
      }
    )
  ] });
}
function kN(e, t) {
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
      SN,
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
function CN(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Th(e) {
  return e.kind ?? "text";
}
const EN = 384;
function NN({ host: e, projectController: t }) {
  const [n, o] = g.useState([]), [r, s] = g.useState(() => /* @__PURE__ */ new Map()), [a, i] = g.useState([]), [c, d] = g.useState(""), [u, p] = g.useState([]), [h, m] = g.useState(!1), [v, y] = g.useState(!1);
  Le();
  const [x, w] = g.useState(null), C = g.useRef([]), j = g.useRef(h);
  j.current = h;
  const k = g.useRef(null), E = g.useRef(null), M = g.useRef(null);
  function L() {
    for (const N of C.current) URL.revokeObjectURL(N);
    C.current = [];
  }
  function R() {
    const N = {};
    for (const P of n) {
      const O = r.get(P.name);
      O && (N[P.name] = O);
    }
    return N;
  }
  function $(N, P) {
    s((O) => new Map(O).set(N, P));
  }
  async function T(N, P) {
    L(), p([]);
    const O = P.previews;
    if (O && O.length === P.variants.length) {
      p(P.variants.map((A, V) => ({ variant: A, url: O[V] ?? "" })));
      return;
    }
    const H = await Promise.all(P.variants.map(async (A) => {
      const V = URL.createObjectURL(await Xi(Yi(N, A.name), A));
      return C.current.push(V), { variant: A, url: V };
    }));
    p(H);
  }
  async function B(N) {
    await e.guard(f("templates.downloadButton"), async (P) => {
      const O = URL.createObjectURL(await Xi(Yi(P, N.name), N)), H = document.createElement("a");
      H.href = O, H.download = `${N.name}.png`, H.click(), setTimeout(() => URL.revokeObjectURL(O), 1e3);
    });
  }
  async function z(N, P) {
    await e.guard(N, async (O) => {
      const H = await Lx(O, P, 1, EN);
      await T(O, H), e.say(Be("templates.renderedCount", H.variants.length, {
        what: N,
        version: le(H.templateVersion)
      }));
    });
  }
  async function _(N = null) {
    const P = e.project();
    if (s(/* @__PURE__ */ new Map()), i([]), d(""), L(), p([]), !P) {
      o([]), j.current = !1, m(!1);
      return;
    }
    const O = await Ax(P), H = O.isTemplate ? O.slots : [];
    o(H), j.current = H.length > 0, m(H.length > 0);
    const A = /* @__PURE__ */ new Map();
    for (const V of H)
      Th(V) === "color" && A.set(V.name, "#000000");
    if (N) {
      for (const [V, W] of N.values)
        H.some((Q) => Q.name === V) && A.set(V, W);
      i([...N.batch]), d(N.variantName);
    }
    s(A);
  }
  g.useLayoutEffect(() => {
    t.current = {
      projectChanged: _,
      draft: () => ({ values: new Map(r), batch: [...a], variantName: c }),
      setOpen: y,
      isVisible: () => j.current
    };
  }), g.useEffect(() => () => {
    t.current = null, L();
  }, [t]);
  function D(N) {
    return N === null || N === e.project() ? !0 : (e.say(f("status.editNotSent"), "error"), !1);
  }
  async function q(N) {
    const P = N.currentTarget.files?.[0];
    N.currentTarget.value = "";
    const O = E.current;
    E.current = null, !(!P || !D(O)) && await e.guard(f("templates.loadValues"), async (H) => {
      if (P.name.toLowerCase().endsWith(".csv")) {
        const W = await $x(H, await P.text());
        i(W), e.say(Be("templates.loadedVariants", W.length, { file: P.name }));
        return;
      }
      const A = JSON.parse(await P.text());
      if (!Array.isArray(A)) throw new Error(f("templates.expectedArray"));
      const V = [];
      for (const W of A) {
        const Q = W;
        if (typeof Q.name != "string") throw new Error(f("templates.missingName"));
        const te = {};
        for (const [de, ue] of Object.entries(Q.values ?? {})) te[de] = String(ue);
        V.push({ name: Q.name, values: te });
      }
      i(V), e.say(Be("templates.loadedVariants", V.length, { file: P.name }));
    });
  }
  async function F(N) {
    const P = N.currentTarget.files?.[0];
    N.currentTarget.value = "";
    const O = x;
    w(null);
    const H = E.current;
    E.current = null, !(!P || !O || !D(H)) && await e.guard(f("templates.importImage"), async (A) => {
      const V = await Ru(A, null, P);
      $(O, V.asset.id), await e.refresh(), s((W) => new Map(W)), e.say(f("templates.importedImage", { file: P.name, slot: O }));
    });
  }
  const I = e.document()?.assets ?? [];
  return /* @__PURE__ */ l.jsxs(he, { component: "section", id: "templates", className: v ? "templates open" : "templates", hidden: !h, gap: "md", "aria-label": f("templates.drawerLabel"), children: [
    /* @__PURE__ */ l.jsxs(we, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: f("templates.workspace") }),
        /* @__PURE__ */ l.jsx(G, { component: "h2", fw: 700, children: f("templates.buildVariants") })
      ] }),
      /* @__PURE__ */ l.jsx(ee, { id: "templates-close", type: "button", variant: "subtle", title: f("templates.close"), "aria-label": f("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 18rem), 1fr))", gap: "var(--mantine-spacing-md)" }, children: [
      /* @__PURE__ */ l.jsxs(he, { gap: "sm", children: [
        /* @__PURE__ */ l.jsx(G, { component: "h3", fw: 600, children: f("templates.fillSlots") }),
        /* @__PURE__ */ l.jsx(he, { id: "slot-form", gap: "sm", children: n.map((N) => {
          const P = Th(N), O = r.get(N.name) ?? (P === "color" ? "#000000" : "");
          return /* @__PURE__ */ l.jsxs(he, { gap: 4, "data-slot": N.name, children: [
            P === "image" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
              /* @__PURE__ */ l.jsx(ts, { label: `${N.name}${N.required ? " *" : ""}`, title: N.description ?? void 0, "data-slot": N.name, value: r.get(N.name) ?? "", onChange: (H) => $(N.name, H ?? ""), data: [{ value: "", label: f(I.length ? "templates.leaveAsIs" : "templates.noImages") }, ...I.map((H) => ({ value: H.id, label: H.path }))] }),
              /* @__PURE__ */ l.jsx(ee, { type: "button", size: "xs", variant: "default", onClick: () => {
                w(N.name), E.current = e.project(), k.current?.click();
              }, children: f("templates.importButton") })
            ] }) : P === "color" ? /* @__PURE__ */ l.jsx(et, { type: "color", label: `${N.name}${N.required ? " *" : ""}`, title: N.description ?? void 0, "data-slot": N.name, value: O, onChange: (H) => $(N.name, H.currentTarget.value) }) : /* @__PURE__ */ l.jsx(et, { label: `${N.name}${N.required ? " *" : ""}`, title: N.description ?? void 0, "data-slot": N.name, value: O, onChange: (H) => $(N.name, H.currentTarget.value) }),
            N.description && /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: N.description })
          ] }, N.name);
        }) }),
        /* @__PURE__ */ l.jsx("input", { ref: k, id: "slot-image-file", type: "file", accept: "image/*,.svg", hidden: !0, onChange: (N) => {
          F(N);
        } }),
        /* @__PURE__ */ l.jsxs(we, { align: "end", wrap: "wrap", children: [
          /* @__PURE__ */ l.jsx(ee, { id: "preview-variant", type: "button", onClick: () => {
            z(f("templates.preview"), [{ name: "preview", values: R() }]);
          }, children: f("templates.preview") }),
          /* @__PURE__ */ l.jsx(et, { id: "variant-name", label: f("templates.variantName"), value: c, onChange: (N) => d(N.currentTarget.value) }),
          /* @__PURE__ */ l.jsx(ee, { id: "add-variant", type: "button", variant: "default", onClick: () => {
            const N = c.trim();
            if (!N) {
              e.say(f("templates.variantNameRequired"), "error");
              return;
            }
            i((P) => [...P, { name: N, values: R() }]), d(""), e.say(f("templates.addedToBatch", { name: N }));
          }, children: f("templates.addToBatch") })
        ] })
      ] }),
      /* @__PURE__ */ l.jsxs(he, { gap: "sm", children: [
        /* @__PURE__ */ l.jsx(G, { component: "h3", fw: 600, children: f("templates.batch") }),
        /* @__PURE__ */ l.jsx(he, { component: "ol", id: "variant-rows", gap: "xs", m: 0, p: 0, children: a.map((N, P) => /* @__PURE__ */ l.jsx(Ht, { component: "li", withBorder: !0, p: "xs", children: /* @__PURE__ */ l.jsxs(we, { justify: "space-between", align: "flex-start", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsxs(he, { gap: 2, style: { minWidth: 0 }, children: [
            /* @__PURE__ */ l.jsx(G, { fw: 600, children: N.name }),
            /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: Object.entries(N.values).map(([O, H]) => `${O}=${H}`).join("  ") })
          ] }),
          /* @__PURE__ */ l.jsx(ee, { type: "button", size: "xs", variant: "subtle", onClick: () => i((O) => O.filter((H, A) => A !== P)), children: f("templates.removeButton") })
        ] }) }, `${P}-${N.name}`)) }),
        /* @__PURE__ */ l.jsx("input", { ref: M, id: "values-file", type: "file", accept: "application/json,.json,text/csv,.csv", hidden: !0, onChange: (N) => {
          q(N);
        } }),
        /* @__PURE__ */ l.jsxs(we, { wrap: "wrap", children: [
          /* @__PURE__ */ l.jsx(ee, { id: "load-values", type: "button", variant: "default", onClick: () => {
            E.current = e.project(), M.current?.click();
          }, children: f("templates.loadJson") }),
          /* @__PURE__ */ l.jsx(ee, { id: "render-batch", type: "button", disabled: !a.length, onClick: () => {
            z(f("templates.renderBatch"), a);
          }, children: a.length ? Be("templates.renderVariants", a.length) : f("templates.renderBatch") }),
          /* @__PURE__ */ l.jsx(ee, { id: "clear-batch", type: "button", variant: "default", disabled: !a.length, onClick: () => i([]), children: f("templates.clear") })
        ] })
      ] }),
      /* @__PURE__ */ l.jsxs(he, { gap: "sm", children: [
        /* @__PURE__ */ l.jsx(G, { component: "h3", fw: 600, children: f("templates.renderedVariants") }),
        /* @__PURE__ */ l.jsx("div", { id: "gallery", style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(12rem, 1fr))", gap: "var(--mantine-spacing-sm)" }, children: u.map(({ variant: N, url: P }) => /* @__PURE__ */ l.jsxs(Ht, { component: "figure", withBorder: !0, p: "sm", m: 0, children: [
          /* @__PURE__ */ l.jsx("img", { src: P, alt: f("templates.variantAlt", { name: N.name }), decoding: "async", style: { display: "block", width: "100%", height: "auto" } }),
          /* @__PURE__ */ l.jsxs(he, { component: "figcaption", gap: 4, mt: "sm", children: [
            /* @__PURE__ */ l.jsx(G, { component: "strong", children: N.name }),
            /* @__PURE__ */ l.jsx(G, { size: "xs", children: f("templates.bytesSize", { width: le(N.width), height: le(N.height), bytes: le(N.bytes) }) }),
            /* @__PURE__ */ l.jsx(G, { component: "code", size: "xs", title: N.hash, children: N.hash.replace(/^sha256:/, "").slice(0, 12) }),
            /* @__PURE__ */ l.jsx(ee, { type: "button", variant: "default", size: "xs", onClick: () => {
              B(N);
            }, children: f("templates.downloadButton") })
          ] })
        ] }, `${N.name}-${N.hash}`)) })
      ] })
    ] })
  ] });
}
function PN(e) {
  const t = CN("templates-mantine-mount"), n = { current: null };
  return He("templates", t, /* @__PURE__ */ l.jsx(NN, { host: e, projectController: n })), {
    projectChanged: async (o) => {
      await n.current?.projectChanged(o);
    },
    draft: () => n.current?.draft() ?? { values: /* @__PURE__ */ new Map(), batch: [], variantName: "" },
    setOpen: (o) => n.current?.setOpen(o),
    isVisible: () => n.current?.isVisible() ?? !1
  };
}
function Rh(e, t) {
  return !!(e?.group && t?.group && e.group.set === t.group.set);
}
const ud = "application/x-assemblash-tab";
function TN({ images: e, id: t, revision: n }) {
  const o = g.useRef(null);
  return g.useEffect(() => {
    if (n !== null && o.current)
      return e.watch(o.current, t, `${Dx(t)}?view=tab`);
  }, [e, t, n]), /* @__PURE__ */ l.jsx("span", { className: "project-tab-thumb", "aria-hidden": "true", children: /* @__PURE__ */ l.jsx("img", { ref: o, alt: "", "data-tab-thumbnail": t, draggable: !1 }) });
}
function RN({ host: e, bind: t }) {
  Le();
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
  const d = n.some((v) => v.active), u = (v) => {
    const y = n[(v + n.length) % n.length];
    y && i.current?.querySelector(`[data-tab-id="${CSS.escape(y.id)}"]`)?.focus();
  }, p = (v, y, x) => {
    const w = v.key === "ArrowLeft" ? -1 : v.key === "ArrowRight" ? 1 : 0;
    if ((w !== 0 || ["Home", "End", "Delete"].includes(v.key)) && v.stopPropagation(), w !== 0 && v.altKey && v.shiftKey) {
      v.preventDefault(), a.current = x.id, e.move(x.id, y + w);
      return;
    }
    w !== 0 ? (v.preventDefault(), u(y + w)) : v.key === "Home" || v.key === "End" ? (v.preventDefault(), u(v.key === "Home" ? 0 : n.length - 1)) : v.key === "Delete" && (v.preventDefault(), e.close(x.id));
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
      "aria-label": f("tabs.label"),
      title: f("tabs.reorderHint"),
      onDragLeave: (v) => {
        v.currentTarget.contains(v.relatedTarget) || s(null);
      },
      children: n.map((v, y) => {
        const x = v.group, w = !!x && !Rh(n[y - 1], v), C = !!x && !Rh(v, n[y + 1]), j = x ? f("tabs.page", { page: x.page, count: x.count, set: x.set }) : "", k = [v.name, j, v.changed ? f("tabs.changed") : ""].filter(Boolean).join(" — ");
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
            "data-drop": r === y ? "before" : r === y + 1 && y === n.length - 1 ? "after" : void 0,
            draggable: !0,
            onDragStart: (E) => {
              E.dataTransfer.setData(ud, v.id), E.dataTransfer.effectAllowed = "move";
            },
            onDragOver: (E) => {
              E.dataTransfer.types.includes(ud) && (E.preventDefault(), E.dataTransfer.dropEffect = "move", s(m(E, y)));
            },
            onDrop: (E) => {
              const M = E.dataTransfer.getData(ud);
              if (s(null), !M) return;
              E.preventDefault();
              const L = n.findIndex(($) => $.id === M);
              let R = m(E, y);
              L >= 0 && L < R && (R -= 1), e.move(M, R);
            },
            onDragEnd: () => s(null),
            children: [
              w && x ? /* @__PURE__ */ l.jsxs("span", { className: "project-tab-group-label", "data-group-label": x.set, title: f("tabs.groupLabel", { set: x.set }), children: [
                /* @__PURE__ */ l.jsx("i", { className: "ph ph-files", "aria-hidden": "true" }),
                x.set
              ] }) : null,
              /* @__PURE__ */ l.jsxs(
                Vn,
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
                  onKeyDown: (E) => p(E, y, v),
                  children: [
                    x && /* @__PURE__ */ l.jsx("span", { className: "project-tab-page", "data-tab-page": x.page, "aria-hidden": "true", children: x.page }),
                    /* @__PURE__ */ l.jsx(TN, { id: v.id, revision: v.revision, images: e.images }),
                    /* @__PURE__ */ l.jsx("span", { className: "project-tab-name", children: v.name }),
                    j ? /* @__PURE__ */ l.jsx("span", { className: "sr-only", children: `, ${j}` }) : null,
                    v.changed ? /* @__PURE__ */ l.jsx("span", { className: "project-tab-marker", "data-tab-marker": v.id, role: "img", "aria-label": f("tabs.changed") }) : null
                  ]
                }
              ),
              /* @__PURE__ */ l.jsx(
                Hl,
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
function IN(e, t) {
  let n = [], o = null;
  const r = (s) => {
    o = s, s(n);
  };
  return He("project-tabs", t, /* @__PURE__ */ l.jsx(RN, { host: e, bind: r })), {
    setTabs(s) {
      n = s, o?.(s);
    }
  };
}
const MN = 3;
class AN {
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
    if (!r.moved && Math.hypot(t - this.start.x, n - this.start.y) <= MN) return;
    const s = this.stage.page(r.axis);
    if (!s) return this.cancel();
    r.moved = !0, r.pointer = { x: t, y: n }, r.position = this.stage.overRuler(r.axis, t, n) ? null : Ox(r.axis === "vertical" ? t : n, s.from, s.scale, s.size), o && (this.saidRemoval = r.position === null, this.stage.draw(r));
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
const Ih = 6, LN = 3, Hn = 1e-6, Qs = { guide: 0, margin: 1, page: 2, layer: 3 };
function tb(e, t, n, o, r) {
  for (const s of e) {
    if (s.visible === !1 || t.has(s.id)) continue;
    const { transform: a } = s, i = a.rotation ?? 0;
    r.push(kf({ x: a.x + n, y: a.y + o, width: a.width, height: a.height, rotation: i })), s.type === "group" && i === 0 && !a.flipHorizontal && !a.flipVertical && tb(s.children ?? [], t, n + a.x, o + a.y, r);
  }
  return r;
}
function Mh(e) {
  const t = [];
  for (const n of e.filter(({ at: o }) => Number.isFinite(o)).sort((o, r) => o.at - r.at || o.rank - r.rank)) {
    const o = t[t.length - 1];
    !o || n.at - o.at > Hn ? t.push(n) : n.rank < o.rank && (t[t.length - 1] = n);
  }
  return t;
}
function Ah(e, t) {
  const n = t.map(({ start: a }) => a), o = t.map(({ start: a, size: i }) => a + i), r = (a) => ({ at: a, rank: Qs.layer }), s = (a) => a.filter(Number.isFinite).sort((i, c) => i - c);
  return {
    edges: Mh([...e, ...n.map(r), ...o.map(r)]),
    centres: Mh([...e, ...t.map(({ start: a, size: i }) => r(a + i / 2))]),
    starts: s(n),
    ends: s(o)
  };
}
function nb({ canvas: e, layers: t, moving: n, guides: o, margins: r, view: s }) {
  const { width: a, height: i } = e, c = (w) => [0, w / 2, w].map((C) => ({ at: C, rank: Qs.page })), d = c(a), u = c(i);
  if (o)
    for (const w of Ia(e))
      Ma(e, w) && (w.axis === "vertical" ? d : u).push({ at: w.position, rank: Qs.guide });
  const p = r ? Pu(e) : null;
  if (p) {
    for (const w of [p.left, a - p.right]) d.push({ at: w, rank: Qs.margin });
    for (const w of [p.top, i - p.bottom]) u.push({ at: w, rank: Qs.margin });
  }
  const h = Math.max(0, s?.x ?? 0), m = Math.min(a, s ? s.x + s.width : a), v = Math.max(0, s?.y ?? 0), y = Math.min(i, s ? s.y + s.height : i), x = tb(t, n, 0, 0, []).filter((w) => !s || w.x < m && w.x + w.width > h && w.y < y && w.y + w.height > v);
  return {
    x: Ah(d, x.map((w) => ({ start: w.x, size: w.width }))),
    y: Ah(u, x.map((w) => ({ start: w.y, size: w.height })))
  };
}
function fl(e, t, n) {
  let o = 0, r = e.length;
  for (; o < r; ) {
    const s = o + r >> 1;
    n(e[s]) < t ? o = s + 1 : r = s;
  }
  return o;
}
const Lh = (e) => e;
function ob(e, t) {
  let n = null;
  for (const [o, { value: r, lines: s }] of e.entries()) {
    const a = fl(s, r, (i) => i.at);
    for (const i of [s[a - 1], s[a]]) {
      if (!i) continue;
      const c = Math.abs(i.at - r);
      c > t || (!n || c < n.distance - Hn || c <= n.distance + Hn && i.rank < n.rank) && (n = { edge: o, at: i.at, distance: c, rank: i.rank });
    }
  }
  return n;
}
function Xd(e, t) {
  const n = e[fl(e, t - Hn, (o) => o.at)];
  return n && n.at <= t + Hn ? n.at : void 0;
}
function $N(e, { axis: t, at: n }) {
  const { edges: o, centres: r } = t === "vertical" ? e.x : e.y;
  return Xd(o, n) !== void 0 || Xd(r, n) !== void 0;
}
function $h(e, t, n, o, r) {
  const s = [0, t / 2, t], a = [o.edges, o.centres, o.edges], i = ob(s.map((p, h) => ({ value: e + p + n, lines: a[h] })), r);
  if (i) {
    const p = i.at - (e + s[i.edge]), h = s.flatMap((m, v) => Xd(a[v], e + m + p) ?? []);
    return { delta: p, at: [...new Set(h)] };
  }
  const c = e + n, d = o.ends[fl(o.ends, c + r + Hn, Lh) - 1], u = o.starts[fl(o.starts, c + t - r - Hn, Lh)];
  if (d !== void 0 && u !== void 0 && u - d >= t) {
    const p = d + (u - d - t) / 2;
    if (Math.abs(p - c) <= r) return { delta: p - e, at: [d, u] };
  }
  return { delta: Math.round(n) + 0, at: [] };
}
const Jd = (e, t) => [
  ...e.map((n) => ({ axis: "vertical", at: n })),
  ...t.map((n) => ({ axis: "horizontal", at: n }))
];
function DN(e, t, n, o, r) {
  if (!o) return { dx: Math.round(t) + 0, dy: Math.round(n) + 0, marks: [] };
  const s = $h(e.x, e.width, t, o.x, r), a = $h(e.y, e.height, n, o.y, r);
  return { dx: s.delta, dy: a.delta, marks: Jd(s.at, a.at) };
}
function ON(e, t, n, o, { ratio: r, centre: s }, a, i) {
  const c = (h, m, v, y, x) => {
    if (v === 0 || m <= 0) return null;
    const w = v > 0 ? h + m : h, C = v > 0 ? h : h + m, j = ob((s ? [w + y, C - y] : [w + y]).map((M) => ({ value: M, lines: x.edges })), i);
    if (!j) return null;
    const k = j.edge === 0 ? j.at - w : C - j.at, E = 1 + v * k * (s ? 2 : 1) / m;
    return E * m < Math.min(1, m) ? null : { delta: k, at: j.at, distance: j.distance, factor: E };
  }, d = { x: t.includes("e") ? 1 : t.includes("w") ? -1 : 0, y: t.includes("s") ? 1 : t.includes("n") ? -1 : 0 };
  if (r && d.x && d.y && e.width > 0 && e.height > 0) {
    const h = s ? 2 : 1, m = 1 + d.x * n * h / e.width, v = 1 + d.y * o * h / e.height, y = Math.abs(m - 1) >= Math.abs(v - 1) ? m : v, x = (k, E, M) => k * (M - 1) * E / h, w = c(e.x, e.width, d.x, x(d.x, e.width, y), a.x), C = c(e.y, e.height, d.y, x(d.y, e.height, y), a.y), j = w && (!C || w.distance <= C.distance + Hn) ? w : C;
    return j ? {
      dx: x(d.x, e.width, j.factor),
      dy: x(d.y, e.height, j.factor),
      marks: Jd(j === w ? [j.at] : [], j === w ? [] : [j.at])
    } : { dx: n, dy: o, marks: [] };
  }
  const u = c(e.x, e.width, d.x, n, a.x), p = c(e.y, e.height, d.y, o, a.y);
  return { dx: u?.delta ?? n, dy: p?.delta ?? o, marks: Jd(u ? [u.at] : [], p ? [p.at] : []) };
}
function zN(e, t) {
  return t.filter(({ axis: n, at: o }) => {
    const [r, s] = n === "vertical" ? [e.x, e.width] : [e.y, e.height];
    return Math.abs(r - o) <= Hn || Math.abs(r + s - o) <= Hn;
  });
}
const Zd = (e) => e.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase();
function FN(e) {
  return e.map((t) => ({
    item: t,
    text: Zd(t.label),
    extra: Zd(`${t.group} ${t.keywords ?? ""}`)
  }));
}
function Dh(e, t) {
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
function _N(e, t, n = 60) {
  const o = Zd(t.trim()).split(/\s+/).filter(Boolean);
  if (!o.length) return e.slice(0, n).map((s) => s.item);
  const r = [];
  for (const { item: s, text: a, extra: i } of e) {
    let c = 0;
    for (const d of o)
      if (c += Math.min(Dh(a, d), 4 + Dh(i, d)), !Number.isFinite(c)) break;
    Number.isFinite(c) && r.push({ item: s, rank: c });
  }
  return r.sort((s, a) => s.rank - a.rank).slice(0, n).map((s) => s.item);
}
function BN(e) {
  return e === "canvas" ? f("shortcuts.canvasOnly") : e === "tabs" ? f("shortcuts.inTabs") : e === "tree" ? f("shortcuts.inTree") : e === "text" ? f("shortcuts.inText") : "";
}
function VN() {
  return /* @__PURE__ */ l.jsxs(he, { gap: "sm", id: "shortcut-list", children: [
    Lm.map(({ id: e, label: t, bindings: n }) => /* @__PURE__ */ l.jsxs(we, { gap: "xs", justify: "space-between", className: "shortcut-row", children: [
      /* @__PURE__ */ l.jsx(G, { size: "sm", children: f(t) }),
      /* @__PURE__ */ l.jsx(we, { gap: 4, children: n.map(({ keys: o, scope: r }) => /* @__PURE__ */ l.jsxs("span", { className: "shortcut-binding", children: [
        BN(r),
        " ",
        /* @__PURE__ */ l.jsx(na, { size: "sm", children: wp(o) })
      ] }, o)) })
    ] }, e)),
    /* @__PURE__ */ l.jsx(G, { size: "sm", children: f("canvas.resizeHelp") }),
    /* @__PURE__ */ l.jsx(G, { size: "sm", children: f("properties.scrub") }),
    /* @__PURE__ */ l.jsxs(we, { justify: "space-between", children: [
      /* @__PURE__ */ l.jsx(G, { size: "sm", children: f("canvas.zoomLabel") }),
      /* @__PURE__ */ l.jsxs(na, { size: "sm", children: [
        wp("Mod"),
        " + ",
        f("shortcuts.wheel")
      ] })
    ] })
  ] });
}
function HN({ commands: e, choose: t }) {
  const [n, o] = g.useState(""), [r, s] = g.useState(0), a = g.useRef(null), i = g.useMemo(() => FN(e), [e]), c = g.useMemo(() => _N(i, n), [i, n]);
  return g.useLayoutEffect(() => {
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
      Vn,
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
          /* @__PURE__ */ l.jsx(G, { component: "span", size: "sm", truncate: !0, title: d.label, children: d.label }),
          /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", c: "dimmed", truncate: !0, children: d.group }),
          d.hint && /* @__PURE__ */ l.jsx(na, { size: "xs", children: d.hint })
        ]
      },
      d.id
    )) }),
    !c.length && /* @__PURE__ */ l.jsx(G, { role: "status", size: "sm", c: "dimmed", children: f("commands.empty") }),
    /* @__PURE__ */ l.jsxs(we, { gap: "xs", justify: "flex-end", children: [
      /* @__PURE__ */ l.jsx(na, { children: "↵" }),
      /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: f("commands.choose") }),
      /* @__PURE__ */ l.jsx(na, { children: "Esc" }),
      /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: f("common.close") })
    ] })
  ] });
}
function qN(e) {
  let t = !1, n = () => {
  };
  function o() {
    Le();
    const [r, s] = g.useState(null);
    g.useLayoutEffect(() => {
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
        children: r === "shortcuts" ? /* @__PURE__ */ l.jsx(VN, {}) : r && /* @__PURE__ */ l.jsx(HN, { commands: r, choose: (i) => {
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
const _o = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" });
function ma(e) {
  return e.name ?? (e.type === "text" ? e.text : e.type) ?? e.type;
}
function WN(e) {
  return e.type === "shape" ? { rect: "ph-square", ellipse: "ph-circle", line: "ph-line-segment", path: "ph-bezier-curve" }[Iu(e) ?? ""] ?? "ph-shapes" : { text: "ph-text-t", image: "ph-image", svg: "ph-pen-nib", group: "ph-stack" }[e.type] ?? "ph-square";
}
function UN({ layer: e, offset: t, source: n }) {
  const o = g.useRef(null), r = g.useRef(n);
  r.current = n;
  const s = n && zx(e) ? Fx(e, n, t) : null, [a, i] = g.useState(!1), [c, d] = g.useState(() => s ? xp(s) : null);
  return g.useEffect(() => {
    if (!o.current || typeof IntersectionObserver > "u") return;
    const u = new IntersectionObserver((p) => i(p.some((h) => h.isIntersecting)));
    return u.observe(o.current), () => u.disconnect();
  }, []), g.useEffect(() => {
    if (!s) {
      d(null);
      return;
    }
    const u = xp(s);
    if (u) {
      d(u);
      return;
    }
    if (!a) return;
    const p = n.project;
    return _x(p, s, () => {
      const h = r.current;
      return h && h.project === p ? Bx(e, h, t) : null;
    }, d);
  }, [s, a]), /* @__PURE__ */ l.jsxs(re, { ref: o, className: "layer-icon", "data-thumbnail": c ? "" : void 0, children: [
    _o(WN(e)),
    c ? /* @__PURE__ */ l.jsx("img", { className: "layer-thumb", src: c, alt: "", draggable: !1 }) : null
  ] });
}
function vi({ name: e, label: t }) {
  return /* @__PURE__ */ l.jsx("span", { className: "layer-mark", role: "img", title: f(t), "aria-label": f(t), children: _o(e) });
}
function KN({ layer: e, finish: t }) {
  const n = g.useRef(null), o = g.useRef(!1);
  g.useEffect(() => {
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
      defaultValue: ma(e),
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
function GN({ layer: e, depth: t, parent: n, offset: o, inheritedGuard: r, snapshot: s, commands: a, elementProps: i, renaming: c, startRename: d, finishRename: u, expanded: p, hasChildren: h, toggleExpanded: m }) {
  const [v, y] = g.useState(!1), [x, w] = g.useState(!1), C = g.useRef(null);
  g.useEffect(() => () => {
    C.current && clearTimeout(C.current.timer);
  }, []);
  const j = s.selectedIds.includes(e.id), k = !r && la(e), E = r || !!Ji(e), M = !r && !e.protected && !e.readOnly, L = ($, T) => {
    j || a.select(e.id, !1), a.contextMenu?.(e.id, $, T);
  }, R = () => {
    C.current && clearTimeout(C.current.timer);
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
        if (C.current?.fired) {
          C.current = null;
          return;
        }
        i.onClick($), a.select(e.id, $.shiftKey || $.ctrlKey || $.metaKey);
      },
      onContextMenu: ($) => {
        $.preventDefault(), L($.clientX, $.clientY);
      },
      onPointerDown: ($) => {
        if ($.pointerType !== "touch" || !a.contextMenu) return;
        R();
        const T = $.clientX, B = $.clientY;
        C.current = { x: T, y: B, fired: !1, timer: setTimeout(() => {
          C.current && (C.current.fired = !0), L(T, B);
        }, 450) };
      },
      onPointerMove: ($) => {
        C.current && Math.hypot($.clientX - C.current.x, $.clientY - C.current.y) > 8 && R();
      },
      onPointerUp: R,
      onPointerCancel: R,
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
        const T = $.dataTransfer.getData("text/plain");
        if (!T || T === e.id || !s.document) return;
        const B = ze(Pe(s.document)), z = n ? B.find((q) => q.layer.id === n)?.layer : null, D = (z?.type === "group" ? z.children ?? [] : Pe(s.document)).filter((q) => q.id !== T).findIndex((q) => q.id === e.id) + 1;
        a.reorder(T, e.id, e.type === "group" ? { at: "in", parent: e.id } : n ? { at: "in", parent: n, index: D } : { at: "root", index: D });
      },
      children: /* @__PURE__ */ l.jsxs(we, { gap: 6, wrap: "nowrap", children: [
        h ? /* @__PURE__ */ l.jsx(
          En,
          {
            className: "layer-control layer-caret",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-layer-toggle": e.id,
            title: f(p ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-label": f(p ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-expanded": p,
            onClick: ($) => {
              $.stopPropagation(), m();
            },
            children: _o(p ? "ph-caret-down" : "ph-caret-right")
          }
        ) : /* @__PURE__ */ l.jsx("span", { className: "layer-caret", "aria-hidden": "true" }),
        /* @__PURE__ */ l.jsx(UN, { layer: e, offset: o, source: s.thumbnails ?? null }),
        /* @__PURE__ */ l.jsx(re, { style: { flex: 1, minWidth: 0 }, children: c ? /* @__PURE__ */ l.jsx(KN, { layer: e, finish: ($) => {
          u(), $ !== null && $ !== (e.name ?? "") && a.rename(e.id, $);
        } }) : /* @__PURE__ */ l.jsx(
          G,
          {
            component: "span",
            className: "name",
            size: "sm",
            truncate: !0,
            title: Ji(e) ?? f("layers.renameHint"),
            onDoubleClick: ($) => {
              $.stopPropagation(), k && d();
            },
            children: ma(e)
          }
        ) }),
        /* @__PURE__ */ l.jsx("span", { className: "layer-slot", children: M ? /* @__PURE__ */ l.jsx(
          En,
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
            children: _o(e.locked ? "ph-lock" : "ph-lock-open")
          }
        ) : e.protected ? /* @__PURE__ */ l.jsx(vi, { name: "ph-shield-check", label: "layers.protectedMark" }) : e.readOnly ? /* @__PURE__ */ l.jsx(vi, { name: "ph-shield", label: "layers.readOnlyMark" }) : e.locked ? /* @__PURE__ */ l.jsx(vi, { name: "ph-lock", label: "layers.lockedMark" }) : null }),
        /* @__PURE__ */ l.jsx("span", { className: "layer-slot", children: k ? /* @__PURE__ */ l.jsx(
          En,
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
            children: _o(e.visible === !1 ? "ph-eye-slash" : "ph-eye")
          }
        ) : e.visible === !1 ? /* @__PURE__ */ l.jsx(vi, { name: "ph-eye-slash", label: "layers.hiddenMark" }) : null })
      ] })
    }
  );
}
function YN({ snapshot: e, commands: t }) {
  Le();
  const [n, o] = g.useState(null), [r, s] = g.useState({}), a = e.document ? Pe(e.document) : [], i = g.useMemo(() => {
    const p = e.query.trim().toLowerCase(), h = (y) => ma(y).toLowerCase().includes(p) || y.type === "group" && (y.children ?? []).some(h), m = (y, x) => {
      const w = y.transform;
      return x && !w.rotation && !w.flipHorizontal && !w.flipVertical ? { x: x.x + w.x, y: x.y + w.y } : null;
    }, v = (y, x, w, C) => [...y].reverse().filter((j) => !p || h(j)).map((j) => ({
      value: j.id,
      label: ma(j),
      layer: j,
      parent: x,
      guarded: w,
      offset: C,
      ...j.type === "group" ? { children: v(j.children ?? [], j.id, w || !la(j), m(j, C)) } : {}
    }));
    return v(e.document ? Pe(e.document) : [], null, !1, { x: 0, y: 0 });
  }, [e.document, e.query]), c = g.useMemo(() => {
    const p = /* @__PURE__ */ new Map(), h = (m) => {
      for (const v of m)
        p.set(v.value, v), v.children && h(v.children);
    };
    return h(i), p;
  }, [i]), d = g.useMemo(() => Object.fromEntries([...c.keys()].map((p) => [p, r[p] ?? !0])), [c, r]), u = uy({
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
    yc,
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
        if (m && (p.key === "F2" && (p.preventDefault(), p.stopPropagation(), !m.guarded && la(m.layer) && (t.renameStarts?.(m.value), o(m.value))), (p.key === "Enter" || p.key === " ") && (p.preventDefault(), p.stopPropagation(), t.select(m.value, p.shiftKey || p.ctrlKey || p.metaKey)), p.key === "F10" && p.shiftKey)) {
          p.preventDefault(), p.stopPropagation(), e.selectedIds.includes(m.value) || t.select(m.value, !1);
          const v = (h.classList.contains("layer") ? h : h.querySelector(".layer")).getBoundingClientRect();
          t.contextMenu?.(m.value, v.left + 24, v.top + 24);
        }
      },
      renderNode: ({ node: p, level: h, elementProps: m, expanded: v, hasChildren: y }) => {
        const { layer: x, parent: w, guarded: C, offset: j } = p;
        return /* @__PURE__ */ l.jsx(
          GN,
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
            expanded: v,
            hasChildren: y,
            toggleExpanded: () => u.toggleExpanded(x.id)
          }
        );
      }
    }
  ) : /* @__PURE__ */ l.jsx(re, { component: "ul", id: "layers", role: "tree", "aria-label": f("layers.tab"), m: 0, p: 0, style: { listStyle: "none" }, children: /* @__PURE__ */ l.jsx(re, { component: "li", className: `layers-empty${a.length ? " compact" : ""}`, p: "md", children: /* @__PURE__ */ l.jsxs(he, { gap: "xs", align: "center", children: [
    /* @__PURE__ */ l.jsx(re, { children: _o(a.length ? "ph-magnifying-glass" : "ph-stack-simple") }),
    /* @__PURE__ */ l.jsx(G, { fw: 600, children: f(a.length ? "layers.noMatching" : "layers.none") }),
    /* @__PURE__ */ l.jsx(G, { size: "sm", c: "dimmed", children: f(a.length ? "layers.trySearch" : "layers.emptyHint") })
  ] }) }) });
}
function XN({ snapshot: e }) {
  Le();
  const t = [...e.history?.entries ?? []].reverse(), n = e.history?.position ?? 0, o = t.find((i) => i.position === n), r = Wo(), s = g.useMemo(() => Fy(r), [r]), a = new Map(e.document ? ze(Pe(e.document)).map(({ layer: i }) => [i.id, ma(i).slice(0, 100)]) : []);
  return /* @__PURE__ */ l.jsxs(re, { component: "ol", id: "history", m: 0, children: [
    t.length === 0 ? /* @__PURE__ */ l.jsx(re, { component: "li", className: "history-empty", children: /* @__PURE__ */ l.jsx(G, { size: "sm", c: "dimmed", children: f("history.empty") }) }) : null,
    t.map((i) => {
      const c = i.position > n, d = i === o, u = i.recordedAt ? new Date(i.recordedAt) : null, p = Ef({ kind: i.kind, operation: i.operation?.op }), h = i.outcome, m = [.../* @__PURE__ */ new Set([...h?.created ?? [], ...h?.changed ?? [], ...h?.removed ?? []])], v = m.length === 1 ? a.get(m[0]) : null, y = v ? `${p} · ${v}` : p, x = i.actor.detail === "reference UI" ? null : i.actor.detail, w = [Nf(i.actor.kind), x].filter(Boolean).join(" · ");
      return /* @__PURE__ */ l.jsxs(
        re,
        {
          component: "li",
          "aria-current": d ? "step" : void 0,
          className: `history-entry${c ? " undone" : ""}${d ? " current" : ""}`,
          children: [
            /* @__PURE__ */ l.jsx("span", { className: "history-position", children: i.position }),
            /* @__PURE__ */ l.jsxs("span", { className: "history-text", children: [
              /* @__PURE__ */ l.jsx(G, { component: "span", className: "history-kind", size: "sm", truncate: !0, title: y, children: p }),
              v && /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", truncate: !0, title: v, children: v }),
              /* @__PURE__ */ l.jsxs(G, { component: "span", className: "history-actor", size: "xs", truncate: !0, title: w, children: [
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
function JN({ snapshot: e, commands: t }) {
  Le();
  const [n, o] = g.useState(e.dock ?? "properties");
  g.useEffect(() => {
    e.dock && o(e.dock);
  }, [e.dock]);
  const r = e.document ? ze(Pe(e.document)) : [], s = r.filter((p) => e.selectedIds.includes(p.layer.id)), a = s.length > 0 && s.every((p) => {
    if (!la(p.layer)) return !1;
    let h = p.parent;
    for (; h; ) {
      const m = r.find((v) => v.layer.id === h);
      if (!m || !la(m.layer)) return !1;
      h = m.parent;
    }
    return !0;
  }), i = g.useRef({ editable: !1, canGroup: !1 });
  e.pressed || (i.current = { editable: a, canGroup: a && s.length > 1 });
  const { editable: c, canGroup: d } = i.current, u = (p) => {
    (p === "properties" || p === "layers" || p === "history" || p === "activity") && (o(p), t.showDock(p));
  };
  return /* @__PURE__ */ l.jsxs(
    Pt,
    {
      value: n,
      onChange: u,
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "structure-tabs",
      classNames: { root: "structure-tabs-root", list: "structure-tab-list", tab: "structure-tab", panel: "structure-tab-panel" },
      children: [
        /* @__PURE__ */ l.jsxs(Pt.List, { "aria-label": f("structure.tabsLabel"), children: [
          /* @__PURE__ */ l.jsx(Pt.Tab, { id: "properties-tab", value: "properties", children: f("properties.tab") }),
          /* @__PURE__ */ l.jsx(Pt.Tab, { id: "layers-tab", value: "layers", children: f("layers.tab") }),
          /* @__PURE__ */ l.jsx(Pt.Tab, { id: "history-tab", value: "history", children: f("history.tab") }),
          /* @__PURE__ */ l.jsx(Pt.Tab, { id: "activity-tab", value: "activity", "aria-controls": "activity-view", children: f("activity.tab") })
        ] }),
        /* @__PURE__ */ l.jsx(Pt.Panel, { value: "properties", id: "properties-panel", className: "dock-view", children: /* @__PURE__ */ l.jsx("div", { id: "advanced-inspector" }) }),
        /* @__PURE__ */ l.jsx(Pt.Panel, { value: "layers", id: "layers-view", className: "dock-view", children: /* @__PURE__ */ l.jsxs(he, { className: "layers-content", gap: "xs", children: [
          /* @__PURE__ */ l.jsx(
            et,
            {
              id: "layer-search",
              value: e.query,
              disabled: Oh(e.document),
              placeholder: f(Oh(e.document) ? "layers.noSearch" : "layers.searchPlaceholder"),
              "aria-label": f("layers.searchPlaceholder"),
              onChange: (p) => t.setQuery(p.currentTarget.value)
            }
          ),
          /* @__PURE__ */ l.jsx(YN, { snapshot: e, commands: t }),
          /* @__PURE__ */ l.jsxs(
            we,
            {
              className: "structure-actions",
              gap: "xs",
              wrap: "nowrap",
              hidden: !c,
              onPointerDown: (p) => t.presses.down(p.nativeEvent),
              onKeyDown: (p) => t.presses.down(p.nativeEvent),
              children: [
                /* @__PURE__ */ l.jsx(
                  ee,
                  {
                    id: "group-layers",
                    "data-once": !0,
                    variant: "default",
                    size: "xs",
                    hidden: !d,
                    disabled: !d,
                    leftSection: _o("ph-stack"),
                    "data-selection-action": "context.group",
                    onClick: (p) => t.presses.click(p.nativeEvent),
                    children: f("layers.groupButton")
                  }
                ),
                /* @__PURE__ */ l.jsx(
                  ee,
                  {
                    id: "delete-layer",
                    "data-once": !0,
                    variant: "subtle",
                    color: "red",
                    size: "xs",
                    hidden: !c,
                    disabled: !c,
                    leftSection: _o("ph-trash"),
                    "data-selection-action": "context.delete",
                    onClick: (p) => t.presses.click(p.nativeEvent),
                    children: f("layers.deleteButton")
                  }
                )
              ]
            }
          )
        ] }) }),
        /* @__PURE__ */ l.jsx(Pt.Panel, { value: "history", id: "history-view", className: "dock-view", children: /* @__PURE__ */ l.jsx(XN, { snapshot: e }) }),
        /* @__PURE__ */ l.jsx(Pt.Panel, { value: "activity", id: "activity-view", "aria-labelledby": "activity-tab", className: "dock-view", children: n === "activity" && /* @__PURE__ */ l.jsx(_y, { scope: "project" }) })
      ]
    }
  );
}
function Oh(e) {
  return !e || Pe(e).length === 0;
}
function ZN(e, t, n) {
  let o = (a) => {
  };
  function r() {
    const [a, i] = g.useState(t);
    return g.useEffect(() => (o = (c) => i({ ...c }), () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ l.jsx(JN, { snapshot: a, commands: n });
  }
  const s = He("structure", e, /* @__PURE__ */ l.jsx(r, {}));
  return { setSnapshot: (a) => o(a), destroy: s };
}
function rb(e) {
  return typeof e != "string" || !/^#[\da-f]{6}([\da-f]{2})?$/i.test(e) ? null : e.toLowerCase().replace(/^(#[\da-f]{6})ff$/, "$1");
}
function QN(e) {
  const t = /* @__PURE__ */ new Set(), n = (r) => {
    const s = rb(r);
    s && t.add(s);
  }, o = (r) => {
    if (typeof r == "string" && n(r), r && typeof r == "object" && "stops" in r && Array.isArray(r.stops))
      for (const s of r.stops) n(s?.color);
  };
  o(e.canvas.background);
  for (const { layer: r } of ze(Pe(e))) {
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
function eP(e, t) {
  const n = rb(t);
  return n ? [n, ...e.filter((o) => o !== n)].slice(0, 8) : e;
}
let Qd = [], pl = null, sb = null;
function ab(e) {
  pl !== e && (pl = e, sb = null);
}
function tP({ choose: e }) {
  const t = sb ??= pl ? QN(pl) : [];
  return /* @__PURE__ */ l.jsx(Un.Autosize, { mah: 144, children: [["recent", Qd], ["document", t]].map(([n, o]) => o.length > 0 && /* @__PURE__ */ l.jsxs(he, { gap: 4, mb: 4, "data-swatches": n, children: [
    /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: f(n === "recent" ? "paint.recent" : "paint.document") }),
    /* @__PURE__ */ l.jsx(we, { gap: 4, role: "group", "aria-label": f(n === "recent" ? "paint.recent" : "paint.document"), children: o.map((r) => /* @__PURE__ */ l.jsx(
      Pr,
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
let ib = null;
function zh(e) {
  ib = e;
}
let lb = null;
function Fh(e) {
  lb = e;
}
const no = /* @__PURE__ */ new Map(), zi = /* @__PURE__ */ new Set();
function nP() {
  no.clear(), zi.clear();
}
function oP(e, t) {
  try {
    return cb(JSON.parse(e), t);
  } catch {
    return !1;
  }
}
function rP(e, t) {
  const n = no.get(e);
  return n?.sent && (Kr(t) !== n.from || oP(n.json, t)) && no.delete(e), no.get(e) ?? null;
}
const _h = /^#[\da-f]{6}(?:[\da-f]{2})?$/i;
function Kr(e) {
  return typeof e == "string" ? e : JSON.stringify(e, null, 2);
}
function hl(e) {
  return Array.isArray(e) ? `[${e.map(hl).join(",")}]` : e && typeof e == "object" ? `{${Object.keys(e).sort().map(
    (t) => `${JSON.stringify(t)}:${hl(e[t])}`
  ).join(",")}}` : JSON.stringify(e);
}
function cb(e, t) {
  if (typeof e == "string" && typeof t == "string") {
    const n = (o) => {
      const r = /^#([\da-f]{6})([\da-f]{2})?$/i.exec(o);
      return r ? `${r[1].toLowerCase()}${(r[2] ?? "ff").toLowerCase()}` : o;
    };
    return n(e) === n(t);
  }
  return hl(e) === hl(t);
}
function db({ id: e, label: t, value: n, className: o, compact: r = !1, disabled: s = !1, onCommit: a, badText: i, onBadText: c, clear: d }) {
  Le();
  const u = typeof n == "string" ? n : "#000000", [p] = g.useState(() => c ? null : rP(e, n)), [h, m] = g.useState(!p && !(zi.has(e) && !c) && (typeof n == "string" || i !== void 0) ? "solid" : "json"), [v, y] = g.useState(i ?? u), [x, w] = g.useState(p?.json ?? Kr(n)), [C, j] = g.useState(i !== void 0 || p !== null), [k, E] = g.useState(p && !p.sent && p.from !== Kr(n) ? f("paint.jsonOlder") : ""), [M, L] = g.useState(r && lb === e), [R, $] = g.useState(!1), [T, B] = g.useState(ib !== `${e}-solid`), z = g.useRef(!1), _ = g.useRef(!1);
  g.useEffect(() => {
    const N = () => {
      _.current = !1;
    };
    return window.addEventListener("pointerdown", N, !0), () => window.removeEventListener("pointerdown", N, !0);
  }, []), g.useEffect(() => {
    c?.(h === "solid" && !_h.test(v.trim()) ? v : void 0);
  }, [h, v]);
  function D(N) {
    let P = N.trim();
    if (!_h.test(P)) {
      j(!0);
      return;
    }
    j(!1), typeof n == "string" && /^#[\da-f]{6}$/i.test(n) && /^#([\da-f]{6})ff$/i.test(P) && (P = P.slice(0, 7)), E(""), z.current && (z.current = !1, Qd = eP(Qd, P), a(P));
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
    const O = no.get(e);
    O && Object.assign(O, { sent: !0, from: Kr(n) }), a(P);
  }
  const F = /* @__PURE__ */ l.jsxs(he, { gap: "xs", className: "paint-input", "data-paint-editor": e, "data-unapplied-paint": C || void 0, children: [
    /* @__PURE__ */ l.jsx(
      Go,
      {
        "aria-label": t,
        value: h,
        onChange: (N) => {
          N === "solid" && no.delete(e), N === "json" ? zi.add(e) : zi.delete(e), m(N);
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
      /* @__PURE__ */ l.jsxs(we, { align: "end", wrap: "nowrap", gap: "xs", children: [
        /* @__PURE__ */ l.jsx(
          _a,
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
              En,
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
          ee,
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
      R && !s && /* @__PURE__ */ l.jsx(tP, { choose: (N) => {
        z.current = !0, y(N), D(N), $(!1);
      } })
    ] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsx(
        mr,
        {
          id: `${e}-json`,
          classNames: { input: o ? `${o} paint-json` : "paint-json" },
          label: t,
          value: x,
          onChange: (N) => {
            w(N.currentTarget.value);
            const P = N.currentTarget.value, O = P !== Kr(n);
            j(O), O && !c ? no.set(e, { json: P, from: no.get(e)?.from ?? Kr(n), sent: !1 }) : no.delete(e);
          },
          minRows: 4,
          autosize: !0,
          disabled: s,
          error: k || void 0,
          "aria-label": t,
          "data-paint-json": e
        }
      ),
      /* @__PURE__ */ l.jsxs(we, { justify: "space-between", align: "center", children: [
        /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: f("paint.jsonHint") }),
        /* @__PURE__ */ l.jsxs(we, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx(ee, { id: `${e}-apply-json`, type: "button", size: "xs", variant: "light", disabled: s, onClick: q, children: f("paint.applyJson") }),
          d ? /* @__PURE__ */ l.jsx(
            ee,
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
    tn,
    {
      id: e,
      opened: M,
      onChange: L,
      position: "bottom-start",
      offset: 6,
      width: "min(20rem, calc(100vw - 1rem))",
      withinPortal: !0,
      trapFocus: !0,
      returnFocus: !0,
      zIndex: 400,
      shadow: "md",
      children: [
        /* @__PURE__ */ l.jsx(tn.Target, { children: /* @__PURE__ */ l.jsx(
          En,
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
            onClick: () => L((N) => !N),
            children: /* @__PURE__ */ l.jsx("span", { className: "paint-swatch", "aria-hidden": "true", style: I })
          }
        ) }),
        /* @__PURE__ */ l.jsx(tn.Dropdown, { className: "paint-popover", "data-paint-popover": e, children: F })
      ]
    }
  );
}
let sP = 0;
function ub(e, t) {
  return He(`paint-${++sP}`, e, /* @__PURE__ */ l.jsx(db, { ...t }));
}
let fb = 0;
function xc(e) {
  return JSON.stringify([e.project, e.document, e.layer]);
}
function pb(e) {
  const t = e.runs.every(tu) && e.runs.map((n) => n.text).join("") === e.text;
  return { capture: structuredClone(e), rows: e.runs.map((n) => ({ key: ++fb, raw: structuredClone(n), legacy: !t || !tu(n) })), error: "", pending: !1 };
}
function eu(e = "") {
  return { key: ++fb, raw: { text: e } };
}
function Fi(e) {
  return !e.legacy && !!e.raw && typeof e.raw == "object" && !Array.isArray(e.raw) && typeof e.raw.text == "string";
}
function tu(e) {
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
  return !(n != null && !aP(n));
}
function aP(e) {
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
function iP(e, t, n) {
  const o = structuredClone(e);
  return n === void 0 ? delete o[t] : o[t] = structuredClone(n), o;
}
function Gr(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function fd(e, t) {
  return Object.fromEntries(Object.entries(structuredClone(e)).filter(([n]) => !t.includes(n)));
}
function Bh(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  for (const o of e) {
    if (!Gr(o) || typeof o.offset != "number" || !Number.isFinite(o.offset)) continue;
    const r = o.offset;
    t.has(r) && n.add(r), t.set(r, o);
  }
  for (const o of n) t.delete(o);
  return t;
}
function lP(e, t) {
  if (!Gr(e) || !Gr(t) || e.kind !== t.kind || !["linear", "radial"].includes(String(t.kind))) return structuredClone(t);
  const n = t.kind === "radial", o = {
    ...fd(e, n ? ["kind", "center", "radius", "stops"] : ["kind", "angle", "stops"]),
    ...structuredClone(t)
  };
  if (Array.isArray(e.stops) && Array.isArray(t.stops)) {
    const r = Bh(e.stops), s = Bh(t.stops);
    o.stops = t.stops.map((a) => {
      if (!Gr(a) || typeof a.offset != "number" || !s.has(a.offset)) return structuredClone(a);
      const i = r.get(a.offset);
      return { ...i ? fd(i, ["offset", "color", "alpha"]) : {}, ...structuredClone(a) };
    });
  }
  if (n && Gr(e.center)) {
    const r = fd(e.center, ["x", "y"]);
    Gr(t.center) ? o.center = { ...r, ...structuredClone(t.center) } : !Object.hasOwn(t, "center") && Object.keys(r).length && (o.center = { ...r, x: 0.5, y: 0.5 });
  }
  return o;
}
function nu(e) {
  return JSON.stringify(e.rows.map((t) => t.raw)) !== JSON.stringify(e.capture.runs);
}
function cP(e) {
  if (!nu(e)) return null;
  const t = e.rows.map((o) => structuredClone(o.raw)), n = { op: "update", id: e.capture.layer, runs: t };
  if (t.length && e.rows.every(Fi) && t.every(tu)) {
    const o = t.map((r) => r.text).join("");
    o !== e.capture.text && Object.assign(n, { text: o });
  }
  return n;
}
const pd = /* @__PURE__ */ new Set();
function dP(e) {
  Le();
  const [, t] = g.useState(0);
  g.useEffect(() => {
    const v = () => t((y) => y + 1);
    return pd.add(v), v(), () => {
      pd.delete(v);
    };
  }, []);
  const n = g.useRef(null), o = xc(e.capture), r = e.drafts.get(o), s = e.disabled || !!r?.pending || !!r?.reconcile, a = () => {
    for (const v of pd) v();
  }, i = (v, y = !1) => requestAnimationFrame(() => {
    const x = n.current ?? [...document.querySelectorAll("[data-runs-editor]")].find((C) => C.dataset.runsIdentity === o), w = document.activeElement;
    y && w && w !== document.body && !x?.contains(w) || x?.querySelector(v)?.focus();
  }), c = (v) => {
    e.drafts.set(o, v), a();
  }, d = () => {
    c(pb(e.capture)), i("#runs-add");
  }, u = (v, y, x) => {
    if (!r || s) return;
    const w = r.rows[v];
    Fi(w) && (w.raw = iP(w.raw, y, x), r.error = "", c(r));
  };
  async function p() {
    if (!r || s || !nu(r)) return;
    r.pending = !0, r.error = "", c(r);
    const v = await e.submit(r);
    r.pending = !1, v.status === "applied" ? e.drafts.delete(o) : (r.error = v.error, r.reconcile = v.status === "committed" || v.status === "unknown"), a(), i(v.status === "applied" ? "#runs-edit" : "#runs-error", !0);
  }
  async function h() {
    if (!r || r.pending) return;
    r.pending = !0, c(r);
    const v = await e.reload();
    v ? (r.pending = !1, r.error = v, c(r), i("#runs-error", !0)) : i("textarea[data-run-text], #runs-add", !0);
  }
  function m(v, y, x, w, C) {
    const j = v[x], k = j != null, E = `run-${r.rows[y].key}-${x}`, M = `${f("runs.row", { number: y + 1 })}: ${f(w)}`;
    return /* @__PURE__ */ l.jsxs(he, { gap: 4, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ l.jsx(
        ts,
        {
          "aria-label": `${M}: ${f("runs.mode")}`,
          label: f(w),
          size: "xs",
          value: k ? "value" : "inherit",
          data: [{ value: "inherit", label: f("runs.inherit") }, { value: "value", label: f("runs.override") }],
          disabled: s,
          onChange: (L) => u(y, x, L === "inherit" ? void 0 : C)
        }
      ),
      x === "fontFamily" ? /* @__PURE__ */ l.jsx(v1, { host: e.fonts, label: M, value: String(k ? j : C), disabled: s || !k, onCommit: (L) => u(y, x, L) }) : x === "fontStyle" ? /* @__PURE__ */ l.jsx(
        ts,
        {
          id: E,
          "aria-label": M,
          size: "xs",
          value: String(k ? j : C),
          disabled: s || !k,
          data: [{ value: "normal", label: f("runs.normal") }, { value: "italic", label: f("runs.italic") }],
          onChange: (L) => u(y, x, L)
        }
      ) : /* @__PURE__ */ l.jsx(
        et,
        {
          id: E,
          "aria-label": M,
          size: "xs",
          type: "number",
          value: String(k ? j : C),
          disabled: s || !k,
          onChange: (L) => {
            const R = L.currentTarget.value;
            u(y, x, R === "" ? "" : Number(R));
          }
        }
      )
    ] }, x);
  }
  return /* @__PURE__ */ l.jsx("div", { ref: n, className: "runs-editor", "data-runs-editor": !0, "data-runs-identity": o, onKeyDown: (v) => v.stopPropagation(), children: /* @__PURE__ */ l.jsxs(he, { gap: "xs", children: [
    /* @__PURE__ */ l.jsx(G, { fw: 600, children: f("runs.title") }),
    /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: f("runs.help") }),
    r ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      r.capture.version !== e.capture.version && /* @__PURE__ */ l.jsx(G, { size: "xs", c: "orange", role: "status", children: f("runs.conflict") }),
      /* @__PURE__ */ l.jsx(Tt, { "aria-label": f("runs.title"), style: { tableLayout: "fixed", width: "100%" }, children: /* @__PURE__ */ l.jsx(Tt.Tbody, { children: r.rows.map((v, y) => /* @__PURE__ */ l.jsx(Tt.Tr, { "data-run-row": v.key, children: /* @__PURE__ */ l.jsx(Tt.Td, { style: { padding: "8px 0" }, children: /* @__PURE__ */ l.jsxs(he, { gap: "xs", children: [
        /* @__PURE__ */ l.jsxs(we, { justify: "space-between", gap: 4, children: [
          /* @__PURE__ */ l.jsx(G, { size: "sm", fw: 600, children: f("runs.row", { number: y + 1 }) }),
          /* @__PURE__ */ l.jsxs(we, { gap: 4, wrap: "wrap", children: [
            [[-1, "runs.up"], [1, "runs.down"]].map(([x, w]) => /* @__PURE__ */ l.jsx(
              ee,
              {
                size: "compact-xs",
                variant: "subtle",
                "aria-label": `${f(w)}: ${y + 1}`,
                "data-run-move": x,
                disabled: s || y + x < 0 || y + x >= r.rows.length,
                onClick: () => {
                  [r.rows[y], r.rows[y + x]] = [r.rows[y + x], r.rows[y]], c(r), i(`[data-run-row="${v.key}"] textarea`);
                },
                children: f(w)
              },
              x
            )),
            /* @__PURE__ */ l.jsx(
              ee,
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
        Fi(v) ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(
            mr,
            {
              "data-run-text": !0,
              "aria-label": `${f("runs.text")}: ${y + 1}`,
              label: f("runs.text"),
              value: v.raw.text,
              autosize: !0,
              minRows: 2,
              disabled: s,
              onChange: (x) => u(y, "text", x.currentTarget.value)
            }
          ),
          /* @__PURE__ */ l.jsxs(co, { cols: 2, spacing: "xs", children: [
            m(v.raw, y, "fontFamily", "editor.fontFamily", e.layer.fontFamily),
            m(v.raw, y, "fontSize", "properties.fontSize", e.layer.fontSize),
            m(v.raw, y, "fontWeight", "properties.weight", e.layer.fontWeight ?? 400),
            m(v.raw, y, "fontStyle", "properties.style", e.layer.fontStyle ?? "normal"),
            m(v.raw, y, "letterSpacing", "properties.letterSpacing", e.layer.letterSpacing ?? 0)
          ] }),
          /* @__PURE__ */ l.jsx(
            ts,
            {
              size: "xs",
              label: f("properties.colour"),
              "aria-label": `${f("runs.fillMode")}: ${y + 1}`,
              "data-run-fill-mode": !0,
              value: Object.hasOwn(v.raw, "color") ? v.raw.color === null ? "none" : "value" : "inherit",
              disabled: s,
              data: [{ value: "inherit", label: f("runs.inherit") }, { value: "none", label: f("runs.noFill") }, { value: "value", label: f("runs.override") }],
              onChange: (x) => u(y, "color", x === "inherit" ? void 0 : x === "none" ? null : e.layer.color ?? "#000000")
            }
          ),
          Object.hasOwn(v.raw, "color") && v.raw.color !== null && /* @__PURE__ */ l.jsx(
            db,
            {
              id: `run-${v.key}-paint`,
              label: `${f("properties.colour")}: ${y + 1}`,
              value: v.raw.color,
              disabled: s,
              onCommit: (x) => u(y, "color", lP(r.rows[y].raw.color, x))
            },
            `${v.key}-${typeof v.raw.color}`
          )
        ] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(G, { size: "xs", c: "orange", children: f("runs.unsupported") }),
          /* @__PURE__ */ l.jsx(mr, { "aria-label": `${f("runs.raw")}: ${y + 1}`, value: JSON.stringify(v.raw, null, 2), readOnly: !0, autosize: !0, maxRows: 6 })
        ] })
      ] }) }) }, v.key)) }) }),
      /* @__PURE__ */ l.jsxs(we, { gap: "xs", children: [
        /* @__PURE__ */ l.jsx(ee, { id: "runs-add", size: "xs", variant: "light", disabled: s, onClick: () => {
          const v = eu(r.rows.length === 0 && r.capture.runs.length === 0 ? r.capture.text : "");
          r.rows.push(v), c(r), i(`[data-run-row="${v.key}"] textarea`);
        }, children: f("runs.add") }),
        /* @__PURE__ */ l.jsx(ee, { id: "runs-clear", size: "xs", variant: "light", disabled: s || !r.rows.length, onClick: () => {
          r.rows = [], c(r), i("#runs-add");
        }, children: f("runs.clear") }),
        r.rows.some((v) => !Fi(v)) && /* @__PURE__ */ l.jsx(ee, { id: "runs-replace", size: "xs", variant: "light", disabled: s, onClick: () => {
          const v = eu(r.capture.text);
          r.rows = [v], c(r), i(`[data-run-row="${v.key}"] textarea`);
        }, children: f("runs.replace") })
      ] }),
      r.error && /* @__PURE__ */ l.jsx(G, { id: "runs-error", role: "alert", tabIndex: -1, size: "xs", c: "red", children: r.error }),
      (r.error || r.capture.version !== e.capture.version) && /* @__PURE__ */ l.jsx(ee, { id: "runs-reload", size: "xs", variant: "light", disabled: r.pending, onClick: () => {
        h();
      }, children: f("runs.reload") }),
      /* @__PURE__ */ l.jsxs(we, { gap: "xs", children: [
        /* @__PURE__ */ l.jsx(ee, { id: "runs-apply", size: "xs", disabled: s || !nu(r), loading: r.pending, onClick: () => {
          p();
        }, children: f("runs.apply") }),
        /* @__PURE__ */ l.jsx(ee, { id: "runs-cancel", size: "xs", variant: "default", disabled: r.pending, onClick: () => {
          e.drafts.delete(o), a(), i("#runs-edit");
        }, children: f("runs.cancel") })
      ] })
    ] }) : /* @__PURE__ */ l.jsx(ee, { id: "runs-edit", size: "xs", variant: "light", disabled: e.disabled, onClick: d, children: f("runs.edit") })
  ] }) });
}
let uP = 0;
function fP(e, t) {
  return He(`text-runs-${++uP}`, e, /* @__PURE__ */ l.jsx(dP, { ...t }));
}
function pP({ assets: e, value: t, disabled: n = !1, onChange: o, onUpload: r }) {
  Le();
  const [s, a] = g.useState(null), [i, c] = g.useState(t);
  g.useEffect(() => c(t), [t]);
  const d = e.filter((p) => p.mediaType.startsWith("image/")), u = [
    { value: "", label: f("canvas.backgroundImageNone") },
    ...d.map((p) => ({
      value: p.id,
      label: `${p.path.split("/").at(-1) ?? p.path} (${p.mediaType})`
    }))
  ];
  return /* @__PURE__ */ l.jsxs(he, { gap: "xs", className: "canvas-image-input", children: [
    /* @__PURE__ */ l.jsx(
      Ko,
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
      Ko,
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
    /* @__PURE__ */ l.jsxs(we, { align: "end", gap: "xs", children: [
      /* @__PURE__ */ l.jsx(
        rc,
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
        ee,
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
let hP = 0;
function mP(e, t) {
  return He(
    `canvas-image-${++hP}`,
    e,
    /* @__PURE__ */ l.jsx(pP, { ...t })
  );
}
const gP = [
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
function vP({ value: e, disabled: t, onChange: n }) {
  return Le(), /* @__PURE__ */ l.jsx(
    Zt.Group,
    {
      id: "canvas-anchor-group",
      name: "canvas-anchor",
      value: e,
      onChange: (o) => n(o),
      children: /* @__PURE__ */ l.jsx(co, { cols: 3, className: "canvas-size-anchor-grid", children: gP.map((o) => /* @__PURE__ */ l.jsx(
        Zt,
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
function yP(e, t, n, o) {
  let r = (i, c) => {
  };
  function s() {
    const [i, c] = g.useState(t), [d, u] = g.useState(n);
    return g.useEffect(() => (r = (p, h) => {
      c(p), u(h);
    }, () => {
      r = () => {
      };
    }), []), /* @__PURE__ */ l.jsx(vP, { value: i, disabled: d, onChange: o });
  }
  const a = He("canvas-anchor-picker", e, /* @__PURE__ */ l.jsx(s, {}));
  return { setState: (i, c) => r(i, c), destroy: a };
}
function bP(e, t, n, o) {
  const r = o.altKey ? 0.1 : o.shiftKey ? 10 : 1, s = e + Math.trunc(t / 3) * (n.step ?? 1) * r;
  return Math.max(n.min ?? -1 / 0, Math.min(n.max ?? 1 / 0, Number(s.toFixed(6))));
}
function wP(e, t, n, o, r) {
  const s = n.value, a = n.valueAsNumber;
  if (!Number.isFinite(a) || n.disabled || e.button !== 0 || !e.isPrimary) return () => {
  };
  e.preventDefault();
  const i = new AbortController(), c = { signal: i.signal }, d = (h) => {
    i.signal.aborted || (i.abort(), delete t.dataset.scrubbing, t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), !h || !n.isConnected || n.disabled || n.valueAsNumber === a ? n.value = s : r(n.value));
  }, u = () => d(!1), p = (h) => {
    if (h.pointerId !== e.pointerId) return;
    const m = h.clientX - e.clientX;
    n.value = Math.abs(m) < 3 ? s : String(bP(a, m, o, h));
  };
  return t.dataset.scrubbing = "", t.setPointerCapture(e.pointerId), t.addEventListener("pointermove", p, c), t.addEventListener("pointerup", (h) => {
    h.pointerId === e.pointerId && (p(h), d(!0));
  }, c), t.addEventListener("lostpointercapture", u, c), t.addEventListener("pointercancel", u, c), window.addEventListener("blur", u, c), window.addEventListener("keydown", (h) => {
    h.key === "Escape" && (h.preventDefault(), h.stopImmediatePropagation(), u());
  }, { ...c, capture: !0 }), u;
}
const ns = (e) => typeof e == "function" ? e() : e;
function xP(e) {
  Le();
  const t = ns(e.label), n = e.title === void 0 ? void 0 : ns(e.title), o = g.useRef(!1), r = g.useRef(null), s = g.useRef(null);
  g.useEffect(() => () => s.current?.(), []);
  const a = (u) => {
    o.current = !1, e.onCommit(u);
  }, i = (u) => {
    o.current && a(u);
  }, c = (u) => {
    o.current = !0, u.nativeEvent.type === "change" && i(u.currentTarget.value);
  };
  if (e.options)
    return /* @__PURE__ */ l.jsx(
      Ko,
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
        data: e.options.map((u) => ({ value: u.value, label: ns(u.label) })),
        classNames: e.className ? { input: e.className } : void 0,
        onChange: (u) => a(u.currentTarget.value)
      }
    );
  if (e.type === "textarea")
    return /* @__PURE__ */ l.jsx(
      mr,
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
        !r.current || !e.scrub || (s.current?.(), s.current = wP(u.nativeEvent, u.currentTarget, r.current, e.scrub, a));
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
function jP(e) {
  Le();
  const t = ns(e.label), n = e.title === void 0 ? void 0 : ns(e.title), o = /* @__PURE__ */ l.jsx(
    ee,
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
  return e.tooltip ? /* @__PURE__ */ l.jsx(Tr, { label: t, openDelay: 350, position: "bottom", withArrow: !0, children: o }) : o;
}
let Tf = 0;
function SP(e) {
  Le();
  const [t, n] = g.useState(e.checked);
  return g.useEffect(() => {
    n(e.checked);
  }, [e.checked]), /* @__PURE__ */ l.jsx(
    In,
    {
      id: e.id,
      label: ns(e.label),
      checked: t,
      disabled: e.disabled,
      classNames: e.className ? { input: e.className } : void 0,
      onChange: (o) => {
        n(o.currentTarget.checked), e.onChange(o.currentTarget.checked);
      }
    }
  );
}
function ra(e, t) {
  return He(`inspector-checkbox-${++Tf}`, e, /* @__PURE__ */ l.jsx(SP, { ...t }));
}
function qt(e, t) {
  return He(`inspector-field-${++Tf}`, e, /* @__PURE__ */ l.jsx(xP, { ...t }));
}
function wt(e, t) {
  return He(`inspector-button-${++Tf}`, e, /* @__PURE__ */ l.jsx(jP, { ...t }));
}
const Vh = {
  brightness: "brightness(1.45)",
  contrast: "contrast(2)",
  saturation: "saturate(0.1)",
  blur: "blur(2px)",
  dropShadow: "drop-shadow(3px 4px 2px #172033aa)",
  hueRotate: "hue-rotate(135deg)",
  invert: "invert(1)",
  grain: "none"
};
function Hh({ blend: e = "normal", effect: t }) {
  return /* @__PURE__ */ l.jsxs("div", { "aria-hidden": "true", style: {
    width: "100%",
    height: 38,
    position: "relative",
    isolation: "isolate",
    borderRadius: 4,
    background: "linear-gradient(115deg,#273760 0%,#488bc5 52%,#c9e6d7 100%)",
    filter: t && t !== "dropShadow" ? Vh[t] : void 0
  }, children: [
    /* @__PURE__ */ l.jsx("div", { style: {
      position: "absolute",
      inset: "10% 18%",
      borderRadius: "100% 20% 85% 20%",
      background: "linear-gradient(135deg,#ffd25c,#dc3952)",
      mixBlendMode: e,
      filter: t === "dropShadow" ? Vh.dropShadow : void 0
    } }),
    t === "grain" && /* @__PURE__ */ l.jsx("div", { style: {
      position: "absolute",
      inset: 0,
      background: "radial-gradient(#fff9 15%, transparent 36%) 0 0/3px 3px, radial-gradient(#0008 12%, transparent 35%) 0 0/5px 5px"
    } })
  ] });
}
function kP(e) {
  Le();
  const [t, n] = g.useState(!1), o = f(e.kind === "blend" ? "blend.preview" : "effects.preview");
  return /* @__PURE__ */ l.jsxs(
    tn,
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
        /* @__PURE__ */ l.jsx(tn.Target, { children: /* @__PURE__ */ l.jsx(
          ee,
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
        /* @__PURE__ */ l.jsx(tn.Dropdown, { "aria-label": o, children: /* @__PURE__ */ l.jsxs(Un.Autosize, { mah: "min(25rem, 65dvh)", children: [
          e.kind === "effects" && /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", mb: "xs", children: f("effects.sampleHint") }),
          /* @__PURE__ */ l.jsx(co, { cols: 3, spacing: 4, children: (e.kind === "blend" ? $m : oa).map((r) => {
            const s = e.kind === "blend" ? f(`blend.${r}`) : f(`effects.${r}`);
            return /* @__PURE__ */ l.jsx(
              Ht,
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
                  e.kind === "blend" ? /* @__PURE__ */ l.jsx(Hh, { blend: r }) : /* @__PURE__ */ l.jsx(Hh, { effect: r }),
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
let CP = 0;
function hb(e, t) {
  const n = document.createElement("div");
  return e.append(n), He(`appearance-${++CP}`, n, /* @__PURE__ */ l.jsx(kP, { ...t }));
}
function EP({ state: e, onClose: t }) {
  Le(), g.useEffect(() => {
    e.open && document.querySelector("#context-menu button[role=menuitem]:not(:disabled)")?.focus();
  }, [e.open, e.items]);
  const n = g.useRef(null);
  return g.useLayoutEffect(() => {
    const o = n.current;
    o && (o.style.top = `${Math.max(8, Math.min(e.y, window.innerHeight - o.offsetHeight - 8))}px`, o.style.left = `${Math.max(8, Math.min(e.x, window.innerWidth - o.offsetWidth - 8))}px`);
  }, [e]), /* @__PURE__ */ l.jsx(
    Ht,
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
      children: /* @__PURE__ */ l.jsx(he, { gap: 4, children: e.items.map((o, r) => o.kind === "separator" ? /* @__PURE__ */ l.jsx(oc, { role: "separator" }, `separator-${r}`) : /* @__PURE__ */ l.jsx(
        ee,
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
function NP(e) {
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
    }), []), /* @__PURE__ */ l.jsx(EP, { state: a, onClose: () => o({ ...n, open: !1 }) });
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
const Ao = 200, mb = "assemblash-home-v1";
function PP() {
  try {
    const e = JSON.parse(localStorage.getItem(mb) ?? "null");
    return { sort: e?.sort === "name" ? "name" : "modified", templatesOnly: e?.templatesOnly === !0 };
  } catch {
    return { sort: "modified", templatesOnly: !1 };
  }
}
function Rf(e) {
  return JSON.stringify([e.projects, e.unreadable]);
}
class TP {
  state = {
    visible: !1,
    ...PP(),
    query: "",
    limit: Ao,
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
    const n = t?.projects.some((o) => Cd(o) === null);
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
    if (this.scrollTop = 0, this.update({ ...t, limit: Ao }), t.sort !== void 0 || t.templatesOnly !== void 0) {
      const { sort: n, templatesOnly: o } = this.state;
      try {
        localStorage.setItem(mb, JSON.stringify({ sort: n, templatesOnly: o }));
      } catch {
      }
    }
    this.refresh();
  }
  showMore() {
    this.update({ limit: this.state.limit + Ao }), this.refresh();
  }
  /** Reuse the unfiltered workspace list for the default view. It has one
   * extra row so Show more does not require a separate count request. */
  async refresh(t, n = !1) {
    if (!this.state.visible || n && this.request) return;
    this.request?.abort();
    const o = new AbortController();
    this.request = o, n || this.update({ loading: !0, error: null });
    const { query: r, sort: s, templatesOnly: a, limit: i } = this.state, c = t && !r.trim() && s === "modified" && !a && (i === Ao || t.projects.length < Ao + 1);
    try {
      const d = c ? t : await Fl(r.trim(), i + 1, {
        sort: s,
        templatesOnly: a,
        signal: o.signal
      });
      if (o.signal.aborted) return;
      const u = Rf(d), p = d.projects.length > i;
      if (u === this.key && p === this.state.more && this.state.list?.projects.length === Math.min(i, d.projects.length)) {
        (this.state.loading || this.state.error) && this.update({ loading: !1, error: null });
        return;
      }
      this.key = u;
      const h = d.projects.length > 0 ? d.projects.some((m) => Cd(m) === null) : this.state.legacy;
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
class gb {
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
        const o = Zi(t.source, n.signal).then((r) => {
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
function RP(e) {
  return e ? e.consent === null ? f("home.ask") : e.consent === "off" ? f("home.off") : e.latest ? e.newer ? f("home.newer", { version: e.latest }) : f("home.current") : f("home.unchecked") : f("home.unavailable");
}
function IP({ host: e, first: t }) {
  Le();
  const { agents: n, update: o, fontCount: r, defaultPack: s } = Vx(), a = (i) => i === null ? f("home.unavailable") : le(i);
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
        /* @__PURE__ */ l.jsx("dd", { id: "home-updates", children: RP(o) })
      ] })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-connect", children: [
      t && /* @__PURE__ */ l.jsx("p", { children: f("home.mcpHelp") }),
      /* @__PURE__ */ l.jsx(ee, { id: "home-copy", type: "button", variant: "default", leftSection: ct("copy"), onClick: e.copyConfig, children: f("home.copy") }),
      /* @__PURE__ */ l.jsx(ee, { id: "home-connect", type: "button", variant: "subtle", color: "gray", onClick: e.agents, children: f("home.connect") })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-font-actions", children: [
      r === 0 && s && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
        /* @__PURE__ */ l.jsx("p", { children: f("fonts.noneInstalled") }),
        /* @__PURE__ */ l.jsx(
          ee,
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
      /* @__PURE__ */ l.jsx(ee, { id: "home-manage-fonts", type: "button", color: "gray", variant: "subtle", onClick: e.fonts, children: f("home.manageFonts") })
    ] })
  ] });
}
function MP({ host: e }) {
  return /* @__PURE__ */ l.jsxs("section", { className: "home-start", "aria-labelledby": "home-start-title", children: [
    /* @__PURE__ */ l.jsx("h2", { id: "home-start-title", children: f("home.quickStart") }),
    /* @__PURE__ */ l.jsx("div", { className: "home-presets", children: E1.map(({ id: t, preset: n, label: o }) => /* @__PURE__ */ l.jsxs(
      Vn,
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
const AP = g.memo(function({ project: t, host: n, thumbnails: o, date: r, disambiguate: s }) {
  Le();
  const { id: a, width: i, height: c, layers: d, modifiedMs: u, version: p, documentId: h } = t, m = t.name || a, v = u == null ? null : new Date(u), y = s && m !== a ? `${m} (${a})` : m, x = g.useRef(null), [w, C] = g.useState(!1), [j, k] = g.useState(!1);
  g.useEffect(() => {
    w && k(!0);
  }, [w]);
  const [E, M] = g.useState(!1), L = f("home.actions", { name: y }), R = Cd(t);
  g.useLayoutEffect(() => {
    if (x.current && R) return o.watch(x.current, a, R);
  }, [o, R, a, h, p, u, i, c]);
  const $ = () => n.duplicate(a, t.name ?? null), T = () => n.export(a), B = () => n.open(a), z = () => n.remove(a, t.name ?? null), _ = /* @__PURE__ */ l.jsx(
    En,
    {
      type: "button",
      className: "home-menu",
      variant: "default",
      size: 30,
      title: L,
      "aria-label": L,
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
        /* @__PURE__ */ l.jsxs(Vn, { type: "button", className: "home-open", title: y, "aria-label": f("home.open", { name: y }), onClick: B, children: [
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
              /* @__PURE__ */ l.jsx("span", { children: Be("projects.layerCount", d) })
            ] }),
            v && Number.isFinite(v.valueOf()) && /* @__PURE__ */ l.jsx("time", { dateTime: v.toISOString(), children: r.format(v) })
          ] })
        ] }),
        E && /* @__PURE__ */ l.jsx("div", { className: "home-quick", children: /* @__PURE__ */ l.jsx(En.Group, { "aria-label": L, children: [
          ["open", "folder-open", f("projects.openLabel"), B],
          ["duplicate", "copy", f("home.duplicate"), $],
          ["export", "export", f("export.openButton"), T],
          ["delete", "trash", f("common.delete"), z]
        ].map(([D, q, F, I]) => /* @__PURE__ */ l.jsx(
          En,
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
          ee,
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
        /* @__PURE__ */ l.jsx("div", { className: "home-actions", children: w ? /* @__PURE__ */ l.jsxs(Qn, { position: "bottom-end", shadow: "md", opened: j, onChange: k, withinPortal: !0, returnFocus: !0, children: [
          /* @__PURE__ */ l.jsx(Qn.Target, { children: _ }),
          /* @__PURE__ */ l.jsxs(Qn.Dropdown, { children: [
            /* @__PURE__ */ l.jsx(Qn.Item, { "data-home-action": "open", leftSection: ct("folder-open"), onClick: B, children: f("projects.openLabel") }),
            /* @__PURE__ */ l.jsx(Qn.Item, { "data-home-action": "duplicate", leftSection: ct("copy"), onClick: $, children: f("home.duplicate") }),
            /* @__PURE__ */ l.jsx(Qn.Item, { "data-home-action": "rename", leftSection: ct("pencil-simple"), onClick: () => n.rename(a, t.name ?? null), children: f("projects.rename") }),
            /* @__PURE__ */ l.jsx(Qn.Item, { "data-home-action": "export", leftSection: ct("export"), onClick: T, children: f("export.openButton") }),
            /* @__PURE__ */ l.jsx(Qn.Divider, {}),
            /* @__PURE__ */ l.jsx(Qn.Item, { "data-home-action": "delete", leftSection: ct("trash"), color: "red", onClick: z, children: f("common.delete") })
          ] })
        ] }) : _ })
      ]
    }
  );
});
function LP({ model: e, host: t, thumbnails: n, root: o }) {
  Le();
  const r = g.useSyncExternalStore(e.subscribe, e.snapshot), { visible: s, query: a, sort: i, templatesOnly: c, list: d, more: u, loading: p, error: h, legacy: m } = r, v = g.useRef(!0), y = Wo(), x = g.useMemo(() => new Intl.DateTimeFormat(
    y === "pseudo" ? "en" : y,
    { dateStyle: "medium", timeStyle: "short" }
  ), [y]), w = g.useMemo(() => {
    const E = /* @__PURE__ */ new Set(), M = /* @__PURE__ */ new Set();
    for (const L of d?.projects ?? []) {
      const R = L.name || L.id;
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
  const C = d !== null && !d.projects.length && !d.unreadable.length && !h && !p, j = C && !a.trim() && !c, k = !!a.trim() || c;
  return /* @__PURE__ */ l.jsxs("div", { className: "home-content", "data-first-use": j || void 0, children: [
    /* @__PURE__ */ l.jsxs("header", { className: "home-heading", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx("h1", { children: j ? f("home.welcome") : f("home.title") }),
        j && /* @__PURE__ */ l.jsx("p", { children: f("home.welcomeHelp") })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "home-heading-actions", children: [
        /* @__PURE__ */ l.jsx(A1, {}),
        /* @__PURE__ */ l.jsx(
          ee,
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
    /* @__PURE__ */ l.jsx(MP, { host: t }),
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
              leftSection: ct("magnifying-glass"),
              placeholder: f("home.search"),
              "aria-label": f("home.search"),
              value: a,
              onChange: (E) => e.setQuery({ query: E.currentTarget.value })
            }
          ),
          !m && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
            /* @__PURE__ */ l.jsx(
              ee,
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
              Ko,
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
        p && /* @__PURE__ */ l.jsx("p", { className: "home-loading", role: "status", children: f("home.loading") }),
        h && /* @__PURE__ */ l.jsxs("div", { role: "alert", className: "home-message home-error", children: [
          /* @__PURE__ */ l.jsx("p", { children: f("home.failed", { reason: h }) }),
          /* @__PURE__ */ l.jsx(ee, { type: "button", variant: "default", onClick: () => {
            e.refresh();
          }, children: f("home.retry") })
        ] }),
        C && /* @__PURE__ */ l.jsxs("div", { className: "home-message", children: [
          ct(k ? "magnifying-glass" : "folder-open"),
          /* @__PURE__ */ l.jsx("p", { children: k ? f("home.noResults") : f("home.empty") }),
          k && /* @__PURE__ */ l.jsx(
            ee,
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
          d?.unreadable.map(({ id: E, reason: M }) => /* @__PURE__ */ l.jsxs("article", { className: "home-card home-unreadable", "data-home-unreadable": E, "aria-disabled": "true", children: [
            ct("warning-circle"),
            /* @__PURE__ */ l.jsx("strong", { children: E }),
            /* @__PURE__ */ l.jsx("span", { children: f("projects.unreadable") }),
            /* @__PURE__ */ l.jsx("small", { children: M })
          ] }, E)),
          d?.projects.map((E) => /* @__PURE__ */ l.jsx(
            AP,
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
        u && /* @__PURE__ */ l.jsx(
          ee,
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
      /* @__PURE__ */ l.jsx(IP, { host: t, first: j })
    ] })
  ] });
}
function $P(e) {
  He("studio-home", e.root, /* @__PURE__ */ l.jsx(LP, { ...e }));
}
function qh(e, t, n) {
  let o = -1, r = -1;
  for (const s of e) {
    if (s.y >= n) break;
    s.y + s.height <= t || (o < 0 && (o = s.index), r = s.index);
  }
  return o < 0 ? null : { first: o, last: r };
}
function DP(e, t) {
  if (!e.length) return null;
  const n = t.y, o = t.y + t.height, r = qh(e, n, o), s = (p) => {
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
  const i = e.length - 1, c = e.findIndex((p) => p.y >= o), d = r ? { first: Math.max(0, r.first - 1), last: Math.min(i, r.last + 1) } : c < 0 ? { first: i, last: i } : { first: Math.max(0, c - 1), last: c }, u = qh(e, n - t.height, o + t.height) ?? d;
  return {
    visible: a,
    near: d,
    mounted: { first: Math.min(d.first, u.first), last: Math.max(d.last, u.last) }
  };
}
function vb(e, t, n) {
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
function OP(e) {
  const { view: t, window: n, density: o } = e, r = e.zoom * o, s = t.y + t.height / 2, a = ({ slot: u }) => Math.max(0, u.y - s, s - u.y - u.height), i = (u, p) => p !== null && u.index >= p.first && u.index <= p.last, c = [...e.pages].sort((u, p) => a(u) - a(p) || u.slot.index - p.slot.index), d = [[], [], [], []];
  for (const u of c) {
    const { slot: p, shown: h } = u, m = i(p, n.visible);
    if (!m && !i(p, n.near)) continue;
    const v = Cy(u, r), y = { pageId: u.pageId, scale: v, region: null, idle: !m && !e.moving }, x = h.current && h.scale !== null;
    if (e.moving) {
      h.scale === null && d[m ? 0 : 3].push(y);
      continue;
    }
    if (!m) {
      (!x || h.scale !== v) && d[3].push(y);
      continue;
    }
    if (x || d[0].push(y), e.regions && Ey(v, r)) {
      const w = vb(u, p, t), C = w && Py(u, w, r, Math.round(e.margin * o));
      w && C && !h.sharp(C, w) && d[1].push({ pageId: u.pageId, scale: C.scale, region: C, idle: !1 });
    }
    x && h.scale !== v && d[h.scale < v ? 1 : 2].push(y);
  }
  return d.flat();
}
const zP = 2;
class FP {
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
      if (t.idle ? this.running.size > 0 || !this.quiet() : this.running.size >= zP) break;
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
const ga = [500, 1e3, 2e3, 4e3, 8e3], _P = 100;
class BP {
  failures = /* @__PURE__ */ new Map();
  /** Records a failed request. Returns the time of the next try, or null for none. */
  failed(t, n, o, r) {
    const s = (this.failures.get(t)?.count ?? 0) + 1;
    this.failures.delete(t), this.failures.set(t, { page: n, count: s, at: o + (ga[s - 1] ?? 0), final: r });
    for (const a of this.failures.keys()) {
      if (this.failures.size <= _P) break;
      this.failures.delete(a);
    }
    return this.next(t);
  }
  /** When a request can be sent: 0 for one that has not failed, null for never. */
  next(t) {
    const n = this.failures.get(t);
    return n ? n.final || n.count > ga.length ? null : n.at : 0;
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
const VP = 64 * 1024 * 1024;
class HP {
  entries = /* @__PURE__ */ new Map();
  pages = /* @__PURE__ */ new Map();
  limit;
  createUrl;
  revokeUrl;
  total = 0;
  names = 0;
  constructor(t = {}) {
    this.limit = t.limit ?? VP, this.createUrl = t.createUrl ?? ((n) => URL.createObjectURL(n)), this.revokeUrl = t.revokeUrl ?? ((n) => URL.revokeObjectURL(n));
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
const qP = 132, WP = 96;
function yi(e, t, n, o) {
  const r = document.createElement("button");
  r.type = "button", r.className = `page-stack-button ${e}`;
  const s = document.createElement("i");
  return s.className = `ph ${t}`, s.setAttribute("aria-hidden", "true"), r.append(s), o && r.append(o), r.addEventListener("click", (a) => {
    a.stopPropagation(), n();
  }), r;
}
function Us(e, t) {
  e.title !== t && (e.title = t, e.setAttribute("aria-label", t));
}
function bi(e, t, n, o, r) {
  e.style.left = `${t}px`, e.style.top = `${n}px`, o !== void 0 && (e.style.width = `${o}px`), r !== void 0 && (e.style.height = `${r}px`);
}
class Sn {
  constructor(t, n) {
    this.root = t, this.host = n, this.queue = new FP({
      quiet: () => !n.loading() && this.viewNow?.moving === !1,
      onIdle: () => this.drawState()
    }), this.add = yi("page-add-below", "ph-plus", () => n.addAt(this.layoutNow?.stack.slots.length ?? 0), " ");
  }
  root;
  host;
  store = new HP();
  queue;
  mounted = /* @__PURE__ */ new Map();
  add;
  layoutNow = null;
  viewNow = null;
  retries = new BP();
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
    Us(this.add, this.host.text("addTitle", 0));
    const r = this.host.text("add", 0);
    this.add.lastChild.textContent !== r && (this.add.lastChild.textContent = r);
    const s = t.stack.slots[t.stack.slots.length - 1], a = Math.max(140, s?.width ?? t.width);
    bi(this.add, (t.width - a) / 2, t.stack.addY, a);
  }
  /**
   * States the pages that a project has now. With `listed` they are its page
   * list: each other page of the project is gone and gives its pictures back.
   */
  note(t, n, o, r) {
    const s = /* @__PURE__ */ new Set();
    for (const i of n) {
      const c = Sn.key(t, i.pageId);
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
    const r = DP(o, t.rect);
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
      d && !c.inView && this.retries.seen(Sn.key(n.project, c.pageId)), c.inView = d;
    }
    (i || [...this.mounted.values()].some((c) => this.hasActions(c) && !c.actions.parentElement)) && this.order(), this.request(n, t, r);
  }
  /** The stored pixels of a page as it is now, or newer than its page list: the URL and the scale, or null. */
  held(t, n, o) {
    const r = Sn.key(t, n), s = this.store.best(r, o), a = this.store.content(r);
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
    return t.name === null || t.slot.width >= qP;
  }
  mount(t, n) {
    const { pageId: o } = t, r = () => this.mounted.get(o)?.slot.index ?? t.index, s = n.stack.slots.length, a = o === n.active;
    let i = null;
    s > 1 && (i = document.createElement("div"), i.className = a ? "page-name active" : "page-name");
    const c = document.createElement("div");
    c.className = "page-actions";
    const d = yi("page-duplicate", "ph-copy", () => this.host.duplicate(o)), u = yi("page-add-after", "ph-plus", () => this.host.addAt(r() + 1));
    c.append(d, u);
    const p = t.index < s - 1 ? yi("page-insert", "ph-plus", () => this.host.addAt(r() + 1)) : null;
    let h = null;
    a || (h = document.createElement("button"), h.type = "button", h.className = "page-ghost", h.dataset.pageId = o, h.addEventListener("click", (v) => {
      v.stopPropagation(), this.host.show(o);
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
      t.name.textContent !== a && (t.name.textContent = a), bi(t.name, n.x, r);
    }
    this.hasActions(t) || t.actions.remove(), Us(t.duplicate, this.host.text("duplicate", s)), Us(t.addAfter, this.host.text("addAfter", s)), t.actions.style.top = `${r}px`, t.actions.style.right = `${o.width - n.x - n.width}px`, t.insert && (Us(t.insert, this.host.text("insert", s)), bi(t.insert, o.width / 2 - 12, n.y + n.height + 8)), t.ghost && (Us(t.ghost, this.host.text("show", s)), bi(t.ghost, n.x, n.y, n.width, n.height));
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
      const h = Sn.key(r, u.pageId);
      this.showStored(u, h, n);
      const m = this.store.content(h), v = (y) => y !== null && y.content === m;
      s.push({
        pageId: u.pageId,
        width: p.width,
        height: p.height,
        slot: u.slot,
        shown: {
          scale: u.base?.scale ?? null,
          current: v(u.base),
          sharp: (y, x) => v(u.region) && Math.abs(u.region.scale - y.scale) <= y.scale * 1e-9 && Ty(u.region.region, x, p, 0.5 / y.scale)
        }
      }), u.region && !n.moving && !vb(p, u.slot, n.rect) && this.dropRegion(u);
    }
    const i = OP({
      pages: s,
      window: o,
      view: n.rect,
      zoom: n.zoom,
      density: n.density,
      moving: n.moving,
      regions: this.host.regions(),
      margin: WP
    }), c = [], d = Date.now();
    for (const u of i) {
      const p = a.get(u.pageId), h = Sn.key(r, u.pageId), m = this.store.content(h);
      if (m === null) continue;
      const { region: v, scale: y } = u, x = [h, m, y, ...v ? [v.x, v.y, v.w, v.h] : []].join(`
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
              j = await this.host.fetch(r, p, y, v, C);
            } catch (E) {
              if (C.aborted) return;
              const M = this.retries.failed(x, h, Date.now(), this.host.refused(E));
              M !== null && this.lookAgain(M);
              return;
            }
            if (C.aborted) return;
            const k = this.store.answered(h, m, j.revision);
            j.revision !== null && k !== null && k !== this.store.content(h) && this.host.outdated(r), k !== null && (v ? await this.showRegion(u.pageId, h, k, v, j.blob, C) : this.store.put(h, k, y, j.blob) !== null && this.arrived(u.pageId, h));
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
    o?.ghost && this.viewNow && this.layoutNow && n === Sn.key(this.layoutNow.project, t) && this.showStored(o, n, this.viewNow);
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
const UP = {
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
}, KP = {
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
function GP({ title: e, initiallyOpen: t, bodyElement: n }) {
  Le();
  const o = `section-${e}`, [r, s] = g.useState(() => {
    const c = Xs(o);
    return c === "open" || c !== "closed" && t ? e : null;
  }), a = UP[e], i = a ? f(a) : e;
  return /* @__PURE__ */ l.jsx(
    Fe,
    {
      value: r,
      onChange: (c) => {
        s(c), Rs(o, c ? "open" : "closed");
      },
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "dock-accordion",
      classNames: { item: "dock-section", control: "dock-section-control", panel: "dock-section-panel", content: "dock-section-content" },
      children: /* @__PURE__ */ l.jsxs(Fe.Item, { value: e, children: [
        /* @__PURE__ */ l.jsx(Fe.Control, { children: /* @__PURE__ */ l.jsxs(we, { gap: "xs", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsx("span", { className: "dock-section-icon", children: /* @__PURE__ */ l.jsx("i", { className: `ph ${KP[e] ?? "ph-sliders-horizontal"}`, "aria-hidden": "true" }) }),
          /* @__PURE__ */ l.jsx(G, { component: "span", className: "dock-section-heading", children: i })
        ] }) }),
        /* @__PURE__ */ l.jsx(Fe.Panel, { children: /* @__PURE__ */ l.jsx("div", { ref: (c) => {
          c && n.parentElement !== c && c.append(n);
        } }) })
      ] })
    }
  );
}
let YP = 0;
function XP(e, t, n) {
  const o = document.createElement("div");
  o.className = "dock-section-host", e.append(o);
  const r = document.createElement("div");
  r.className = "dock-section-body";
  const s = `inspector-section-${++YP}`, a = He(
    s,
    o,
    /* @__PURE__ */ l.jsx(GP, { title: t, initiallyOpen: n, bodyElement: r })
  );
  return {
    body: r,
    destroy() {
      a(), o.remove();
    }
  };
}
const JP = Al().catch((e) => ({ error: e })), ZP = Dm().catch(() => null), QP = Hx();
function If(e) {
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
let b = If(null);
function Mf(e) {
  return {
    state: If(e),
    layerQuery: "",
    historySnapshot: null,
    activeDock: "layers",
    templateDraft: null,
    canvasDrafts: /* @__PURE__ */ new Map(),
    thumbnailRevision: 0
  };
}
const ce = new wN(), Ct = new C1(), ms = /* @__PURE__ */ new Map(), uo = [];
let ou = 0;
Ct.onSettled = (e) => {
  !e.ok && !e.superseded && ou++, uo.push({
    label: e.label,
    ok: e.ok,
    superseded: e.superseded,
    at: performance.now() - e.waitedMs,
    waitedMs: e.waitedMs,
    ranMs: e.ranMs,
    previewSettledAt: null
  }), uo.length > 50 && uo.shift(), xb();
};
function ru(e, t) {
  Xx(e, t);
}
let su = !1, va = !1, yb = 0, bb = 0;
function wb() {
  va = !0, bb = yb;
}
let wi = null;
Ct.onActiveChange = (e, t) => {
  e && !su && (va = !1, t || (wi = Ed() === "error" ? Nd() : null)), su = e, !t && (e ? (va || qx("info"), ru("ph-circle-notch", "save.working")) : Ed() !== "error" && (wi !== null && Nd() === wi && ge(""), wi = null, ru("ph-check-circle", "save.allChangesSaved")));
};
function eT() {
  for (let e = uo.length - 1; e >= 0; e--) {
    const t = uo[e];
    if (t && t.previewSettledAt === null) {
      t.previewSettledAt = performance.now();
      break;
    }
  }
  xb();
}
const tT = new URLSearchParams(window.location.search).has("perf");
window.__assemblashPerf = uo;
function xb() {
  if (!tT) return;
  let e = document.getElementById("assemblash-perf");
  e || (e = document.createElement("div"), e.id = "assemblash-perf", e.setAttribute(
    "style",
    "position:fixed;bottom:8px;left:8px;z-index:9999;font:11px/1.5 ui-monospace,monospace;background:rgba(0,0,0,.82);color:#eee;padding:6px 9px;border-radius:6px;pointer-events:none;white-space:pre"
  ), document.body.append(e));
  const t = uo[uo.length - 1], n = t && t.previewSettledAt !== null ? `${Math.round(t.previewSettledAt - t.at)}ms` : "…";
  e.textContent = t ? `${t.label}: waited ${t.waitedMs}ms, ran ${t.ranMs ?? "–"}ms, settled ${n}
queue ${Ct.size}, records ${uo.length}` : "no interactions yet";
}
const Af = "#3366cc";
function nT(e) {
  return typeof e == "string" ? e : null;
}
const jb = "#111111", Sb = 2, oT = ["rect", "ellipse"];
function rT(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.shape;
    if (typeof n == "string") return n;
  }
  return null;
}
function Wh(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
function Uh(e) {
  if (e.type !== "image") return null;
  const t = e.crop;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t, o = n.x, r = n.y, s = n.width, a = n.height;
    if (typeof o == "number" && typeof r == "number" && typeof s == "number" && typeof a == "number")
      return { x: o, y: r, width: s, height: a };
  }
  return null;
}
function sT(e) {
  return e.type !== "image" && e.type !== "svg" ? null : (b.document?.assets ?? []).find((t) => t.id === e.asset) ?? null;
}
let Jt = null, Lf = 0, Rt = null, ir = [], Pn = null, ya = null;
function Z(e) {
  const t = document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Kh(e) {
  const t = document.createElement("span");
  return t.dataset.i18n = e, t.textContent = f(e), t;
}
const xt = cN(), lr = qN(Z("command-palette-root"));
let ba = "", Cn = null, gs = "layers", Vr = null;
const aT = ZN(Z("structure-panel"), {
  document: null,
  selectedIds: [],
  query: ba,
  history: Cn,
  dock: gs
}, {
  setQuery(e) {
    ba = e, _t();
  },
  select(e, t) {
    b.selection = t ? b.selection.includes(e) ? b.selection.filter((n) => n !== e) : [...b.selection, e] : [e], _t(), mt(), st(), window.matchMedia("(max-width: 720px)").matches && zf()?.type !== "text" && Kn(!1);
  },
  toggleVisibility(e) {
    const t = b.document && ze(Pe(b.document)).find((n) => n.layer.id === e)?.layer;
    t && ye(t.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: e, visible: t.visible === !1 });
  },
  toggleLocked(e) {
    const t = b.document && ze(Pe(b.document)).find((n) => n.layer.id === e)?.layer;
    t && ye(t.locked ? "unlock layer" : "lock layer", { op: "setLocked", id: e, locked: !t.locked });
  },
  renameStarts(e) {
    bo("rename", [e]);
  },
  rename(e, t) {
    wo(Kt.get("rename") ?? null, () => {
      ye("rename layer", { op: "rename", id: e, name: t || void 0 });
    });
  },
  dragStarts() {
    const e = b.document;
    Vr = e && bo("drag", ze(Pe(e)).map(({ layer: t }) => t.id));
  },
  dragEnds() {
    Vr && un.delete(Vr), Vr = null;
  },
  reorder(e, t, n) {
    const o = Vr;
    if (Vr = null, !o) return;
    un.delete(o);
    const r = { ...o, ids: [e, t], seen: new Map([e, t].map((a) => [a, o.seen.get(a) ?? ""])), checked: null }, s = n.at === "root" ? { at: "root", index: n.index } : { at: "in", parent: n.parent, index: n.index };
    wo(r, () => {
      ye("reorder layer", { op: "reorder", id: e, to: s });
    });
  },
  presses: {
    down: (e) => vs.down(e),
    click: (e) => vs.click(e)
  },
  undo() {
    S.undo.click();
  },
  redo() {
    S.redo.click();
  },
  showDock(e) {
    Zo(e);
  },
  contextMenu(e, t, n) {
    mt(), st(), Pa(t, n);
  }
});
function kb() {
  return S.canvas.dataset.view !== "moving" && S.canvas.dataset.view !== "loading" && !b.drag && !Rt && !b.editingText && !S.overlay.querySelector(".selection-marquee");
}
S0(kb);
k0(() => Ct.active);
const Wt = NP(Z("context-menu-root")), S = {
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
}, vs = n1(
  (e) => e instanceof Element ? e.closest("[data-selection-action]") : null,
  qT,
  () => {
    Ec(), _t();
  }
), ml = t1(Z("selection-tools-root"), S.stageViewport, Os, vs);
Wx(
  S.statusChromeRoot,
  (e) => {
    Ab(e);
  },
  (e) => {
    Om(Ib, e), Vm(null);
  }
);
Ux(Z("agents-indicator-root"));
const Jo = kN({
  openProject: (e) => Il(e),
  search: () => {
    We("search", async () => {
      await Oc(void 0, !0);
    }, "read");
  },
  openPageSet: (e) => {
    rn(), We("open page set", () => uR(e), "read");
  },
  openChanged: (e) => {
    const t = S.projectMenu.parentElement, n = S.projectMenu.contains(document.activeElement);
    t.toggleAttribute("data-open", e), S.projectAdd.setAttribute("aria-expanded", String(e)), !e && n && S.projectAdd.focus();
  }
}, document.querySelector(".project-combobox"));
S.projectAdd.addEventListener("click", () => Jo.setOpen());
S.projectMenu.addEventListener("keydown", (e) => {
  e.key !== "Escape" || !S.projectMenu.parentElement.hasAttribute("data-open") || (e.preventDefault(), e.stopPropagation(), Jo.setOpen(!1), S.projectAdd.focus());
});
S.projectMenu.addEventListener("focusout", (e) => {
  if (!S.projectMenu.parentElement.hasAttribute("data-open")) return;
  const t = e.relatedTarget;
  !(t instanceof Node) || S.projectMenu.contains(t) || S.projectAdd.contains(t) || Jo.setOpen(!1);
});
const iT = $1(), ro = Z1(), Cb = oN(), $f = X1({
  target() {
    if (ro.isOpen()) return null;
    const e = at();
    return e && { target: e, page: Vb(e) };
  },
  apply: Bf,
  waits(e) {
    Dt?.form.isConnected && Dt.keep();
    const t = ce.active?.record.canvasDrafts.get(e.document)?.texts ?? {};
    return Object.keys(t).some((n) => !n.startsWith("bleed."));
  },
  canvas: S.canvas
});
function qa(e, t, n, o) {
  iT.request(e, t, n, o);
}
function ge(e, t = "info") {
  Kx(e, t);
}
const Do = { families: [], faces: [] };
let _i = null;
const Ro = /* @__PURE__ */ new Map();
let Gh = "";
async function We(e, t, n = "write", o) {
  await Ct.enqueue({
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
        const a = s instanceof _l;
        throw r && Ye(r) && (a || s instanceof Ce && s.code === "versionConflict") && await Et().then(() => {
          a && (s.pageRead = !0);
        }, () => {
        }), s;
      }
    },
    onError: (r) => Ft(e, r)
  });
}
function at() {
  return b.project && b.document ? { project: b.project, document: b.document.id } : null;
}
function Ye(e) {
  return b.project === e.project && b.document?.id === e.document;
}
function rt(e) {
  const t = ot.get(e.project);
  return t ? d0(t, e.document) : Er(e.project) === e.document ? e.document : null;
}
function Eb(e) {
  if (b.project !== e) throw new Ce("editNotSent", "edit not sent", null);
}
function lT(e) {
  if (Eb(e.project), b.document && Ye(e)) return b.document;
  throw new Ce("editNotSentPage", "edit not sent", null);
}
function gr(e, t, n = at(), o) {
  return n ? Xa(e, ks(n, []), t, { done: o }) : Promise.resolve(!1);
}
const cT = {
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
function Ls(e) {
  const t = bc(e);
  if (t) return t;
  const n = cT[e.code];
  return n ? f(n) : `${e.message} (${e.code})`;
}
function Nb(e) {
  return f(e.pageRead ? "errors.connectionCut" : "errors.connectionCutUnknown");
}
function Ft(e, t) {
  wb(), ru("ph-warning-circle", "save.needsAttention"), ge(Pb(t), "error");
}
class Df extends Error {
}
function Pb(e) {
  return e instanceof Df ? e.message : e instanceof Ce ? Ls(e) : e instanceof np ? f("fonts.noneInstalled") : e instanceof Tu ? ll(e) : e instanceof _l ? Nb(e) : f("errors.unexpected", { message: String(e) });
}
Z("add-template-section").append(Z("templates-mantine-mount"));
const vo = PN({
  project: () => b.project,
  document: () => b.document,
  say: ge,
  guard: Ir,
  refresh: () => Et()
}), Tn = new TP(), sa = new gb(S.canvasEmpty), ys = k1({
  project: () => b.project,
  document: () => b.document,
  say: ge,
  guard: We,
  refresh: () => Et(),
  fontsChanged: (e) => {
    Jx(e.families.length);
    const t = JSON.stringify(e);
    _i !== null && _i !== t && (sa.invalidate(), ur.invalidate()), _i = t, Do.families = [...e.families], Do.faces = [...e.faces], st();
  }
}, Z("fonts-mantine-mount")), dT = ys.reload().catch(() => {
  _i = "";
}), so = GE({
  project: () => b.project,
  document: () => b.document,
  pageSet: () => {
    const e = ce.active?.group;
    return e ? { set: e.set, count: e.count } : null;
  },
  say: ge,
  // An export writes a file and does not change the project.
  guard: (e, t) => We(e, t, "read"),
  async settled() {
    await Ct.outcome("review", async () => {
    }, { background: !0, reads: !0 });
  },
  show: MR
}), Tb = P1({
  create: async (e, t, n, o) => {
    let r = !1;
    return await We("create", async () => {
      rp() && (await e0(e, t, n, o, e), r = !0, await Uw(e) && ge(f("projects.created", { id: e })));
    }), r;
  }
}), au = eE({ say: ge });
$P({
  root: S.canvasEmpty,
  model: Tn,
  thumbnails: sa,
  host: {
    create: (e) => Tb.open(e),
    open: Il,
    duplicate: sp,
    rename: Gw,
    remove: Yw,
    export: (e) => {
      We("export project", async () => {
        await ti(e), ce.active?.id === e && b.project === e && b.document && so.open();
      }, "read");
    },
    fonts: () => {
      We("fonts", () => jr(), "read");
    },
    agents: () => {
      au.open();
    },
    copyConfig: () => {
      au.copyConfig();
    }
  }
});
S.agents.addEventListener("click", () => {
  xt.isOpen() && xt.close();
}, { capture: !0 });
const Rb = "assemblash-follow-v1";
function wa() {
  return _m(Rb) !== "off";
}
function uT(e = "settings-agents") {
  S.settingFollow.checked = wa();
  const t = Wo(), n = t === "pseudo" ? "en" : t;
  S.settingLanguage.value = n, xt.open(e, { follow: wa(), language: n });
}
S.settings.addEventListener("click", () => uT());
S.settingLanguage.value = Wo();
S.settingLanguage.addEventListener("change", () => {
  pj(S.settingLanguage.value);
});
cj(() => {
  $r();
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
  const e = S.canvasImage.dataset.previewName;
  e && (S.canvasImage.alt = f("canvas.previewAlt", { name: e })), b.document && (S.version.textContent = le(Me(b.document)), Lu(
    `${le(Math.round(b.document.canvas.width))} × ${le(Math.round(b.document.canvas.height))}`
  ), Ns());
});
S.settingFollow.addEventListener("change", () => {
  Om(Rb, S.settingFollow.checked ? "on" : "off"), S.settingFollow.checked && lo(!0);
});
S.settingsFontsOpen.addEventListener("click", () => {
  xt.close(), We("fonts", () => jr(!0), "read");
});
const Ib = "assemblash-update-banner-v1";
async function Mb() {
  let e;
  try {
    e = await Am();
  } catch {
    return;
  }
  Of(e);
}
function Of(e) {
  Fn.status(e), o0(e), S.settingUpdateCheck.checked = e.consent === "notify", r0(e.consent === null);
  const t = _m(Ib), n = e.newer && !!e.latest && t !== e.latest;
  Vm(n && e.latest ? {
    version: e.latest,
    text: f("updates.versionAvailable", { latest: e.latest, current: e.current }),
    notesUrl: e.notesUrl ?? null
  } : null);
}
async function Ab(e) {
  try {
    const t = await Zx(e);
    Of(t), ge(t.consent === "notify" ? f("updates.checkOn") : f("updates.checkOff"));
  } catch (t) {
    Ft(f("updates.saveChoiceFailed"), t), Mb();
  }
}
S.settingUpdateCheck.addEventListener("change", () => {
  Ab(S.settingUpdateCheck.checked ? "notify" : "off");
});
S.settingsForm.addEventListener("submit", (e) => {
  e.submitter?.value === "cancel" && xt.close();
});
function Rn() {
  return Ho?.ids ?? b.selection;
}
function zf() {
  if (!b.document || Rn().length !== 1) return null;
  const e = Rn()[0];
  return ze(Pe(b.document)).find(({ layer: t }) => t.id === e)?.layer ?? null;
}
function jt() {
  if (!b.document) return [];
  const e = new Set(Rn());
  return ze(Pe(b.document)).map(({ layer: t }) => t).filter((t) => e.has(t.id));
}
function bs(e, t = !1) {
  const n = Ji(e);
  if (n && (!t || e.protected || e.readOnly)) return n;
  if (!b.document) return null;
  const o = ze(Pe(b.document));
  let r = o.find((s) => s.layer.id === e.id)?.parent;
  for (; r; ) {
    const s = o.find((i) => i.layer.id === r);
    if (!s) break;
    const a = Ji(s.layer);
    if (a) return a;
    r = s.parent;
  }
  return null;
}
function kt(e) {
  return bs(e) === null;
}
function iu() {
  if (!b.document || b.selection.length === 0) return !1;
  const e = ze(Pe(b.document)), t = new Set(b.selection);
  return b.selection.every((n) => {
    const o = e.find((s) => s.layer.id === n);
    if (!o || !kt(o.layer) || !Uf(e, o.parent) || o.layer.transform.width <= 0 || o.layer.transform.height <= 0) return !1;
    let r = o.parent;
    for (; r; ) {
      if (t.has(r)) return !1;
      r = e.find((s) => s.layer.id === r)?.parent ?? null;
    }
    return !0;
  });
}
function fT(e, t) {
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
      i(), Pa(o.x, o.y), navigator.vibrate?.(20);
    }, 550));
  });
}
let Yh = null, lu;
const Lb = "assemblash-pan-hint-v1";
function pT() {
  try {
    return window.sessionStorage.getItem(Lb) !== null;
  } catch {
    return !1;
  }
}
function hT() {
  window.clearTimeout(lu), S.canvasHints.hidden = !0;
  try {
    window.sessionStorage.setItem(Lb, "panned");
  } catch {
  }
}
function mT() {
  !b.project || Yh === b.project || pT() || (Yh = b.project, S.canvasHints.hidden = !1, window.clearTimeout(lu), lu = window.setTimeout(() => {
    S.canvasHints.hidden = !0;
  }, 5e3));
}
let Bi = 0;
async function Et(e = null, t = !1) {
  const n = b.project;
  if (!n) return;
  const o = ++Bi, r = await jc(n, e);
  if (o !== Bi || b.project !== n) return;
  const s = await (t ? La : zu)(n, r);
  o !== Bi || b.project !== n || vT(n, s);
}
const ot = /* @__PURE__ */ new Map(), Ut = /* @__PURE__ */ new Map();
C0({
  wrote(e, t) {
    Ut.get(e)?.wrote(t), ro.close(e);
  },
  took: (e, t, n, o) => Ut.get(e)?.took(t, n, o),
  lostWrite: (e, t) => Ut.get(e)?.lostWrite(t),
  looksFor: (e) => Ut.get(e)?.looksFor() ?? [],
  lostStep: (e, t, n) => Ut.get(e)?.lost(t, n)
});
const $b = new s0();
let xa = !1;
function xi(e, t) {
  return JSON.stringify(e?.pages.map((n) => n.pageId === t ? [n.pageId] : [n.pageId, n.width, n.height, n.revision ?? n.version]) ?? null);
}
async function jc(e, t = null) {
  const n = $b.start(e);
  let o;
  try {
    o = await Sd(e, !Ut.has(e));
  } catch (u) {
    throw n(!1), u;
  }
  const r = e === b.project ? b.document?.id ?? null : null, s = xi(ot.get(e), r), a = xi(ot.get(e), null);
  n(!0) && (ot.set(e, o), o?.allSteps && !Ut.has(e) && Ut.set(e, new a0(o, o.allSteps)), Mu(e, o?.root ?? null), o && r && zt.note(e, o.pages, r, !0));
  const i = ot.get(e) ?? null, c = t !== null && i?.pages.some((u) => u.pageId === t), d = i0(i, c ? t : Er(e) ?? Au(e));
  return e === b.project && (r && $a(e, rt({ project: e, document: r })), vl(), gl(), r && !S.canvas.hidden && !Mt && xi(i, r) !== s && Ns(), xi(i, null) !== a && so.changed(e)), d;
}
function $s(e, t = 0) {
  jc(e).then((n) => {
    e !== b.project || !b.document || (n !== Er(e) ? We("follow pages", () => Et(), "background") : ni && gT(e, b.document.id));
  }).catch((n) => {
    t === 0 && Ft("pages", n);
    const o = hr(n) ? void 0 : ga[t];
    o !== void 0 && window.setTimeout(() => {
      e === b.project && $s(e, t + 1);
    }, o);
  });
}
let Xh = null;
function gT(e, t) {
  const n = ot.get(e)?.pages.find((r) => r.pageId === t)?.revision, o = `${e}
${t}
${n}`;
  n === void 0 || Xh === o || (Xh = o, lo(!1, { project: e, documentId: t }));
}
function aa() {
  zt.doubt(), b.project && ot.get(b.project) && $s(b.project);
}
function Ff(e) {
  so.close(e), zt.forget(e), ot.delete(e), Ut.delete(e), ro.close(e), $b.release(e), Mu(e, null), $a(e, null);
}
function vT(e, t) {
  b.document && b.document.id !== t.id && (bT(t.id), Dt?.keep(), b.drag && Na(b.drag), b.drag = null, b.selection = [], nn());
  const n = rt({ project: e, document: t.id });
  $a(e, n), Au(e) !== n && Bl(e, n), Mr(t, !0), vl();
}
const Vi = /* @__PURE__ */ new Set();
function gl() {
  if (!b.project) return;
  const e = ot.get(b.project), t = document.activeElement, n = (o) => [...Vi].some((r) => r.project === b.project && r.direction === o);
  if (e ? (Xr(S.undo, e.canUndo || n("redo")), Xr(S.redo, e.canRedo || n("undo"))) : Cn && (Xr(S.undo, Cn.position !== 0), Xr(S.redo, Cn.position < Cn.head)), t && (t === S.undo || t === S.redo) && t.disabled) {
    const o = S.undo.parentElement;
    o.tabIndex = -1, o.addEventListener("blur", () => o.removeAttribute("tabindex"), { once: !0 }), o.focus({ preventScroll: !0 });
  }
}
function Xr(e, t) {
  e.disabled = !t, e.toggleAttribute("data-disabled", !t);
}
function yT(e, t) {
  const n = ot.get(e) ?? null;
  ot.set(t, n);
  const o = Ut.get(e);
  o && Ut.set(t, o), Mu(t, n?.root ?? null), $a(t, Er(e)), Bl(t, Au(e));
}
function Bo() {
  const e = b.project ? ot.get(b.project) : null;
  return e ? e.pages.map((t) => t.pageId) : b.document ? [b.document.id] : [];
}
function vr() {
  return b.project ? Er(b.project) ?? ot.get(b.project)?.root ?? b.document?.id ?? null : null;
}
function vl() {
  const e = b.project ? ot.get(b.project) ?? null : null, t = b.project ? Er(b.project) : null;
  c0({
    index: E0(e, t),
    count: e ? Math.max(e.pages.length, 1) : 1,
    busy: xa,
    open: !!(b.project && b.document)
  });
}
function Sc() {
  const e = b.project ? ot.get(b.project) : null, t = b.document;
  return e?.pages.some((n) => n.pageId === t?.id) ? e.pages : t ? [{ pageId: t.id, width: t.canvas.width, height: t.canvas.height, version: Me(t) }] : [];
}
function Db(e) {
  if (!b.document) return { left: 0, right: 0, top: 0, bottom: 0 };
  const t = window.devicePixelRatio || 1, { extents: n } = Ou(Sc(), b.document.id, e, e.scale, t), o = (r) => Math.ceil(r * t - 1e-6) / t;
  return { left: o(n.side), right: o(n.side), top: o(n.top), bottom: o(n.bottom) };
}
function Ob(e, t) {
  return { left: e.left + t.left, right: e.right + t.right, top: e.top + t.top, bottom: e.bottom + t.bottom };
}
function bT(e) {
  const t = vr();
  if (!b.document || !t || t === e || S.canvas.hidden) return;
  if (qn(), Ja(), b.zoom === null || !b.pan || !cr) {
    b.pan = null;
    return;
  }
  const n = Ou(Sc(), t, cr, cr.scale, window.devicePixelRatio || 1).slots.find((o) => o.pageId === e);
  n && (b.pan = { x: b.pan.x + n.x, y: b.pan.y + n.y });
}
const zt = new Sn(S.pageStack, {
  fetch: (e, t, n, o, r) => zm(
    pr(e, t.version, n, { pageId: t.pageId, encode: "fast", ...o ? { region: o } : {} }),
    r
  ),
  outdated: (e) => $s(e),
  refused: hr,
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
    Ir("show page", () => kc(e), !1);
  },
  duplicate: (e) => {
    xa || Ub(e);
  },
  addAt: (e) => {
    xa || Wb(e > 0 ? Bo()[e - 1] ?? null : null);
  },
  regions: () => ws,
  loading: () => Ua.pendingKey !== null || oo.pendingKey !== null
});
function zb(e) {
  const t = b.document;
  if (!b.project || !t) {
    zt.layout(null);
    return;
  }
  const n = Sc(), o = Ou(n, t.id, e, e.scale, window.devicePixelRatio || 1), r = n === ot.get(b.project)?.pages, s = kr().bleed ? (x0(t.canvas)?.top ?? 0) * e.scale : 0, a = s >= 4 && s <= 36 ? s : 0;
  zt.layout({ project: b.project, pages: n, listed: r, active: t.id, stack: o, width: e.width, labelRise: a });
}
function Ds(e = Mt !== null || Vo !== 0) {
  if (!b.document || S.canvas.hidden || !ao) return;
  const t = Mt, n = t ? t.zoom / t.from : 1, o = t ? {
    x: (t.view.left - t.left - t.x) / n,
    y: (t.view.top - t.top - t.y) / n,
    width: t.view.width / n,
    height: t.view.height / n
  } : { x: ao.left - yr.x, y: ao.top - yr.y, width: uu.width, height: uu.height };
  Fb.draw(b.document.canvas, {
    x: -o.x * n,
    y: -o.y * n,
    scale: bl * n,
    width: o.width * n,
    height: o.height * n
  }), zt.look({ rect: o, zoom: bl * n, density: window.devicePixelRatio || 1, moving: e }), yo.viewChanged(), b.drag?.moved && Cs(b.drag);
}
const Fb = new Gx(Z("rulers"), Z("page-marks"));
function _b() {
  S.workspace.classList.toggle("show-rulers", kr().rulers);
}
_b();
Rm(() => {
  _b(), cr && zb(cr), Ds(), ja();
});
let cu = null, sr = null;
const Oo = document.createElement("div");
Oo.id = "guide-readout";
Oo.setAttribute("aria-hidden", "true");
Oo.hidden = !0;
document.body.append(Oo);
function _f(e) {
  return sr && Ye(sr.target) ? { ...e.canvas, guides: sr.list } : e.canvas;
}
function Bb(e, t) {
  return document.elementsFromPoint(e, t).find((n) => n instanceof HTMLElement && n.matches(".layer-hitbox, #overlay")) ?? null;
}
const yo = new AN({
  target: at,
  isShown: (e) => Ye(e) && !S.canvas.hidden,
  page(e) {
    const t = S.canvas.getBoundingClientRect();
    if (!b.document || t.width === 0) return null;
    const { width: n, height: o } = b.document.canvas;
    return e === "vertical" ? { from: t.left, scale: t.width / n, size: n } : { from: t.top, scale: t.height / o, size: o };
  },
  overRuler(e, t, n) {
    if (!kr().rulers) return !1;
    const o = Z("rulers").getBoundingClientRect();
    return e === "vertical" ? t < o.left + Sp : n < o.top + Sp;
  },
  capture(e, t) {
    try {
      t ? S.canvas.setPointerCapture(e) : S.canvas.hasPointerCapture(e) && S.canvas.releasePointerCapture(e);
    } catch {
    }
  },
  draw(e) {
    cu = e, ja();
  },
  commit(e, t) {
    const n = Bf(e, t);
    n && Ft("edit guides", n);
  },
  click(e) {
    const t = Bb(e.clientX, e.clientY);
    if (t?.matches(".layer-hitbox")) {
      const { clientX: n, clientY: o, shiftKey: r, ctrlKey: s, metaKey: a } = e;
      t.dispatchEvent(new PointerEvent("pointerdown", { bubbles: !0, cancelable: !0, clientX: n, clientY: o, shiftKey: r, ctrlKey: s, metaKey: a }));
    } else b.selection.length && !e.shiftKey && !e.ctrlKey && !e.metaKey && (b.selection = [], _t(), st(), mt());
  }
});
function Bf(e, t) {
  if (b.document && Ye(t))
    try {
      const o = N0(e, _f(b.document));
      sr = { target: t, list: o };
    } catch (o) {
      if (o instanceof Tu) return o;
      throw o;
    }
  const n = sr;
  return (e.kind === "add" || e.kind === "layout") && !kr().guides && zl("guides"), ja(), ye("edit guides", (o) => l0(e, o.canvas), void 0, t).finally(() => {
    sr === n && (sr = null, ja());
  }), null;
}
function Vb({ project: e, document: t }) {
  return `${e}:${t}`;
}
function ja() {
  S.overlay.querySelectorAll(".guide-grip").forEach((c) => c.remove());
  const e = b.document, t = at();
  if (Oo.hidden = !cu, !e || !t) return Wd(null);
  const n = _f(e), o = Ia(n), r = cu, s = r?.guide ? o.filter((c) => JSON.stringify(c) !== JSON.stringify(r.guide)) : o;
  Fb.drawGuides(n, s, r && r.position !== null ? { axis: r.axis, position: r.position } : null), r && (Oo.textContent = r.position !== null ? f("guides.readout", { position: le(r.position) }) : f(r.guide ? "guides.releaseRemoves" : "guides.releaseCancels"), Oo.style.left = `${r.pointer.x + 14}px`, Oo.style.top = `${r.pointer.y + 14}px`);
  const { rulers: a, guides: i } = kr();
  if (a && i) {
    const c = S.overlay.querySelector(".handle-box");
    for (const d of s.filter((u) => Ma(n, u))) {
      const u = document.createElement("div");
      u.className = `guide-grip guide-grip-${d.axis}`, u.dataset.position = String(d.position), u.style.setProperty("--at", Ym(n, d)), u.append(document.createElement("span")), u.addEventListener("pointerdown", (p) => yo.begin(p, d.axis, d));
      for (const p of ["dblclick", "contextmenu"])
        u.addEventListener(p, (h) => {
          if (!(h instanceof MouseEvent)) return;
          h.preventDefault(), h.stopPropagation();
          const { clientX: m, clientY: v } = h;
          Bb(m, v)?.dispatchEvent(new MouseEvent(p, { bubbles: !0, cancelable: !0, clientX: m, clientY: v }));
        });
      S.overlay.insertBefore(u, c);
    }
  }
  Wd({ page: Vb(t), canvas: n });
}
Z("rulers").addEventListener("pointerdown", (e) => {
  const t = e.target instanceof Element ? e.target.closest(".ruler") : null;
  t && yo.begin(e, t.classList.contains("ruler-top") ? "horizontal" : "vertical", null);
});
async function Ir(e, t, n = !0, o = !1) {
  const r = b.project;
  r && await We(e, async () => {
    Eb(r), await t(r);
  }, n ? "write" : "read", o ? r : void 0);
}
const Sa = /* @__PURE__ */ new Set();
function Hb(e, t, n) {
  for (const o of Sa)
    o.project === e && o.pages.join() === t.join() && (o.pages = n);
}
function qb() {
  return b.project ? { project: b.project, pages: Bo() } : null;
}
let $t = null, yl = null;
function Wa(e, t, n = qb()) {
  if (n) {
    if (Sa.add(n), n.project !== b.project) return Ft(e, new Ce("editNotSent", "edit not sent", null));
    Ir(e, async (o) => {
      try {
        const r = t(n.pages, o);
        if (!r) return;
        xa = !0, vl();
        const s = n.pages, a = await Qx(o, await r.change, s);
        Hb(o, s, a.pages), await Et(r.show(a)), ge(r.message(a));
      } finally {
        Sa.delete(n), xa = !1, vl();
      }
    }, !0, !0);
  }
}
function Wb(e) {
  Wa("add page", (t) => ({
    change: { action: "insert", at: e === null ? 0 : t.indexOf(e) + 1 },
    show: (n) => n.pageIds[0] ?? null,
    message: (n) => f("pages.added", { index: Kb(n, n.pageIds[0]) })
  }));
}
function Ub(e, t) {
  Wa("duplicate page", () => ({
    change: { action: "duplicate", pageId: e },
    show: (n) => n.pageIds[0] ?? null,
    message: (n) => f("pages.duplicated", { index: Kb(n, n.pageIds[0]) })
  }), t);
}
async function kc(e) {
  if (!b.project) return;
  await Et(e, !0);
  const n = Bo();
  ge(f("pages.shown", { index: n.indexOf(vr() ?? "") + 1, count: n.length }));
}
function Kb(e, t) {
  return t ? e.pages.indexOf(t) + 1 : 0;
}
const fo = document.createElement("input");
fo.type = "file";
fo.multiple = !0;
fo.accept = "image/png,image/jpeg,image/webp,image/gif";
fo.hidden = !0;
document.body.append(fo);
fo.addEventListener("change", () => {
  const e = [...fo.files ?? []];
  fo.value = "";
  const t = yl ?? $t;
  if (yl = null, !e.length || !t) return;
  const { page: n, basis: o } = t;
  Wa("add images as pages", (r, s) => ({
    change: (async () => {
      const a = [];
      for (const i of e) a.push((await Ru(s, rt({ project: s, document: n }), i)).asset.id);
      return { action: "insertImages", assets: a, at: r.indexOf(n) + 1 };
    })(),
    show: (a) => a.pageIds[0] ?? null,
    message: (a) => Be("pages.imagesAdded", a.pageIds.length)
  }), o);
});
P0({
  previous: () => Zh(-1),
  next: () => Zh(1),
  // These name the page that the person saw, also when the action waits.
  add: () => Wb(vr()),
  menuOpens: () => {
    $t && ($t !== yl && Sa.delete($t.basis), $t.content && un.delete($t.content));
    const e = vr(), t = qb(), n = Lr(at());
    $t = e && t ? { page: e, basis: t, content: n } : null, t && Sa.add(t), n && un.add(n);
  },
  duplicate: () => {
    $t && Ub($t.page, $t.basis);
  },
  addImages: () => {
    yl = $t, fo.click();
  },
  moveUp: () => Jh(-1),
  moveDown: () => Jh(1),
  remove: () => {
    $t && wT($t);
  }
});
function wT({ page: e, basis: t, content: n }) {
  const o = n && { ...n, seen: new Map(n.seen) };
  o && un.add(o), Wa("remove page", (r, s) => {
    o && un.delete(o);
    const a = r.indexOf(e), i = ot.get(s);
    if (!i || a < 0) throw new Ce("pageListChanged", "the page is not in the list", null);
    if (!window.confirm(f("pages.removeConfirm", { index: a + 1 }))) return null;
    const c = e === vr() ? X0(i, e) : null, d = o && !o.broken ? o.seen.get("page") : void 0;
    if (!d) throw new Ce("versionConflict", "the page is not known", null);
    return { change: (async () => (await J0([1, 17, 7]), { action: "removeUnchanged", pageId: e, expectedRevision: d }))(), show: () => c, message: () => f("pages.removed") };
  }, t);
}
function Jh(e) {
  if (!$t) return;
  const { page: t, basis: n } = $t;
  Wa("move page", (o) => {
    const r = o.indexOf(t), s = r + e;
    return r < 0 || s < 0 || s >= o.length ? null : { change: { action: "move", pageId: t, to: s }, show: () => t, message: () => f("pages.moved", { index: s + 1 }) };
  }, n);
}
function Zh(e) {
  Ir("show page", async () => {
    const t = Bo()[Bo().indexOf(vr() ?? "") + e];
    t && await kc(t);
  }, !1);
}
function Mr(e, t = !1) {
  b.document && e.id !== b.document.id && (br(), Pl?.());
  const n = Jr !== null && Me(e) === Jr.version && (Jr.revision ?? ht(e)) === ht(e), o = document.activeElement, r = ka.held() !== null && o instanceof Element && o.matches("button, summary, input[type=checkbox], input[type=radio]");
  let s = ow(e);
  if (!(s && n) && !r && b.selection.length && o instanceof HTMLElement && pa(o, Ca())) {
    const h = Je === o && Cc(o);
    o.blur(), s && (s = { ...s, waits: !1, all: s.all || h });
  }
  n && iw(Jr.from, At(e)), e !== Qh && (Qh = e, Bn += 1, Jm());
  const a = b.document;
  b.document = e, Kf(e), yo.pageChanged(), ab(e);
  const i = a !== e && (!a || Me(a) !== Me(e) || JSON.stringify(a) !== JSON.stringify(e));
  b.project && ot.get(b.project)?.pages.find((h) => h.pageId === e.id)?.revision === void 0 && zt.store.note(Sn.key(b.project, e.id), { version: Me(e) }, i && a?.id === e.id), ce.active && i && (ce.active.record.thumbnailRevision++, gn()), qm(b.project, e);
  const c = new Set(ze(Pe(e)).map(({ layer: h }) => h.id));
  b.selection.every((h) => c.has(h)) || (b.selection = b.selection.filter((h) => c.has(h))), S.version.textContent = le(Me(e)), S.canvasEmpty.hidden = !0, S.canvas.hidden = !1, S.canvasControlsRoot.hidden = !1, bu && (bu = !1, Yo(!0, !1)), mT(), Lu(
    `${le(Math.round(e.canvas.width))} × ${le(Math.round(e.canvas.height))}`
  ), b.slots = e.slots ?? [];
  const { drag: d } = b;
  (Pn !== null || d && i) && Me(e) !== Pn && (nn(), d && (d.previewActive = !1, d.adoptedDelta = void 0));
  const u = `${b.project ?? ""}
${e.canvas.width}
${e.canvas.height}`, p = u !== fu;
  fu = u, kT(e), Ns(), Hf(), p ? xo() : qf(), _t(), mt(), gw(), Dt?.form.isConnected && !b.selection.length && Dt.target.project === b.project && Dt.target.document === e.id ? Dt.follow(e) : st(s), Gb(t);
}
function Gb(e = !1) {
  !e && b.project && ot.get(b.project) && $s(b.project), xT().catch((t) => Ft("presets", t)), VT().catch((t) => Ft("history", t));
}
let du = 0;
async function xT() {
  if (!b.project) return;
  const e = ++du, t = await h0(b.project);
  e === du && (b.presets = t);
}
const jT = 110, Yb = 96, ST = 96;
let Mt = null, po = 0, Vo = 0, bl = 1, yr = { x: 0, y: 0 }, Vf = null, uu = { width: 0, height: 0 }, cr = null, ao = null, fu = null;
function kn() {
  S.canvas.dataset.view = Mt !== null || Vo !== 0 ? "moving" : Ua.pendingKey !== null || oo.pendingKey !== null ? "loading" : "settled";
}
function Xb() {
  kn(), zt.pump();
}
const Ua = new ky({ onIdle: Xb }), oo = new ky({ onIdle: Xb });
let Ks = 0, wl = null, Bn = 0, Qh = null, ws = !1, em = null, ea = null, ho = null, dr = null, Hi = null;
async function Jb() {
  await Promise.all([Ua.idle(), oo.idle(), zt.idle()]);
}
function kT(e) {
  if (!b.project) return;
  const t = Sn.key(b.project, e.id);
  if (Hi === t) return;
  const n = Hi !== null;
  if (Hi = t, !n) return;
  xs(), xl(null), ho = null;
  const o = zt.held(b.project, e.id, Ar());
  o && (xl(o.url), ho = { project: b.project, revision: Bn, scale: o.scale });
}
function xl(e) {
  const t = S.canvasImage.src;
  e === null ? S.canvasImage.removeAttribute("src") : S.canvasImage.src = e, t.startsWith("blob:") && t !== e && !zt.store.owns(t) && URL.revokeObjectURL(t);
}
function Hf(e = 0) {
  if (!b.project || !b.document) return;
  const t = b.project, n = Me(b.document), o = Bn, r = Ar(), s = Sc().length > 1 ? Sn.key(t, b.document.id) : null, a = s === null ? null : zt.store.content(s);
  wl = r, Ks += 1;
  const i = Ks;
  Ua.request(`${t}
${n}
${r}
${Ks}`, async (c) => {
    let d;
    try {
      d = await zm(pr(t, n, r, { encode: "fast" }), c);
    } catch (v) {
      if (c.aborted || Wm(v)) return;
      e === 0 && Ft("preview", v);
      const y = hr(v) ? void 0 : ga[e];
      if (y === void 0) {
        Ks === i && !hr(v) && (wl = null);
        return;
      }
      window.setTimeout(() => {
        Ks === i && b.project === t && Bn === o && Hf(e + 1);
      }, y);
      return;
    }
    const u = b.document;
    if (c.aborted || b.project !== t || !u || Bn !== o)
      return;
    const { blob: p, revision: h } = d, m = s !== null && a !== null ? zt.store.answered(s, a, h) : null;
    xl((s !== null && m !== null ? zt.store.put(s, m, r, p) : null) ?? URL.createObjectURL(p)), ho = { project: t, revision: o, scale: r }, !b.drag && (Pn === null || n >= Pn) && nn(), S.canvasImage.dataset.previewName = u.name ?? t, S.canvasImage.alt = f("canvas.previewAlt", { name: u.name ?? t }), dr && !Qb() && xs(), ew(), eT();
  }), kn();
}
function CT() {
  !b.document || Ar() === wl || Hf();
}
function Os() {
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
function Ka(e = Os()) {
  if (!b.document) return 1;
  const t = Math.max(1, S.stageViewport.clientWidth - e.left - e.right), n = Math.max(1, S.stageViewport.clientHeight - e.top - e.bottom);
  return Math.min(
    t / b.document.canvas.width,
    n / b.document.canvas.height,
    1
  );
}
function Ga() {
  return b.zoom ?? Ka();
}
function Ar() {
  if (!b.document) return 1;
  const e = Math.max(1, window.devicePixelRatio || 1);
  return Cy(b.document.canvas, Ga() * e);
}
function Zb() {
  return bl * (window.devicePixelRatio || 1);
}
function Qb() {
  return !ws || !b.document || S.canvas.hidden ? !1 : Ey(Ar(), Zb());
}
function xs() {
  const e = dr;
  dr = null, e && (e.image.remove(), URL.revokeObjectURL(e.url));
}
function ew() {
  const e = dr;
  if (!e) return;
  const t = b.document !== null && e.project === b.project && e.revision === Bn, n = ho !== null && ho.project === e.project && ho.revision === e.revision;
  e.image.hidden = !(t || n);
}
function tm() {
  ws && (ws = !1, console.warn("the engine does not render preview regions; the editor shows the whole-canvas preview only"), xs());
}
function qf() {
  if (!b.project || !b.document || S.canvas.hidden || !Qb()) {
    oo.cancel();
    const u = b.document ? Ar() : 0;
    (!ws || !b.document || S.canvas.hidden || ho !== null && ho.scale >= u) && xs(), kn();
    return;
  }
  const e = b.project, t = { width: b.document.canvas.width, height: b.document.canvas.height }, n = Me(b.document), o = Bn, r = window.devicePixelRatio || 1, s = Zb(), a = Ny(t, Zf(S.canvas), wr()), i = a && Py(t, a, s, Math.round(ST * r));
  if (!a || !i) {
    oo.cancel(), xs(), kn();
    return;
  }
  const c = dr;
  if (c && c.project === e && c.revision === o && Math.abs(c.region.scale - i.scale) <= i.scale * 1e-9 && Ty(c.region, a, t, 0.5 / i.scale)) {
    oo.cancel(), kn();
    return;
  }
  const d = [e, o, i.scale, i.x, i.y, i.w, i.h].join(`
`);
  if (d === em) {
    oo.cancel(), kn();
    return;
  }
  oo.request(d, async (u) => {
    let p;
    try {
      const w = await Ol(
        pr(e, n, i.scale, { region: i, encode: "fast" }),
        u
      ), C = u1(new Uint8Array(await w.slice(0, 24).arrayBuffer()));
      if (C && !mh(C, i.pixels)) {
        tm();
        return;
      }
      p = URL.createObjectURL(w);
    } catch (w) {
      if (u.aborted || Wm(w)) return;
      w instanceof Ce && w.code === "previewTooLarge" ? em = d : hr(w) ? Ft("preview", w) : ET(d, w);
      return;
    }
    const h = document.createElement("img");
    h.id = "canvas-region", h.alt = "", h.draggable = !1, h.src = p;
    const m = await h.decode().then(() => !0, () => !1), v = u.aborted || b.project !== e || !b.document || Bn !== o, y = m && mh({ width: h.naturalWidth, height: h.naturalHeight }, i.pixels);
    if (m && !y && tm(), v || !y) {
      URL.revokeObjectURL(p);
      return;
    }
    h.style.left = `${i.x / t.width * 100}%`, h.style.top = `${i.y / t.height * 100}%`, h.style.width = `${i.w / t.width * 100}%`, h.style.height = `${i.h / t.height * 100}%`, h.dataset.version = String(n), h.dataset.scale = String(i.scale), h.dataset.region = [i.x, i.y, i.w, i.h].join(",");
    const x = dr;
    dr = { project: e, revision: o, region: i, url: p, image: h }, ea = null, ew(), S.canvasImage.after(h), x && (x.image.remove(), URL.revokeObjectURL(x.url));
  }), kn();
}
function ET(e, t) {
  const n = { key: e, count: ea?.key === e ? ea.count + 1 : 1 };
  n.count === 1 && Ft("preview", t);
  const o = ga[n.count - 1];
  ea = o === void 0 ? null : n, o !== void 0 && window.setTimeout(() => {
    ea === n && Vo === 0 && qf();
  }, o);
}
function NT() {
  b.document && Ny(b.document.canvas, Zf(S.canvas), wr()) && CT(), qf();
}
function _t() {
  aT.setSnapshot({
    document: b.document,
    selectedIds: b.selection,
    pressed: vs.held(),
    query: ba,
    history: Cn,
    dock: gs,
    thumbnails: PT()
  });
}
let nm = null, om = null;
function PT() {
  return b.project !== nm && (nm = b.project, T0(b.project)), !b.project || !b.document || (b.document !== om && (om = b.document, Jm()), ze(Pe(b.document)).length > R0) ? null : {
    project: b.project,
    version: Me(b.document),
    canvas: { width: b.document.canvas.width, height: b.document.canvas.height }
  };
}
function Wf(e, t) {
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
function Uf(e, t) {
  let n = t;
  for (; n; ) {
    const o = e.find((r) => r.layer.id === n);
    if (!o || o.layer.transform.flipHorizontal || o.layer.transform.flipVertical) return null;
    n = o.parent;
  }
  return Wf(e, t);
}
function mt() {
  ml.reposition();
  for (const c of [...S.overlay.children])
    (!b.editingText || !c.matches(".inline-text-editor, .inline-text-warning")) && c.remove();
  if (ja(), !b.document) return;
  const { width: e, height: t } = b.document.canvas, n = ze(Pe(b.document)), o = n.flatMap(({ layer: c, parent: d }) => {
    const u = Uf(n, d);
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
      u.shiftKey || u.ctrlKey || u.metaKey ? b.selection = b.selection.includes(c.layer.id) ? b.selection.filter((p) => p !== c.layer.id) : [...b.selection, c.layer.id] : b.selection.includes(c.layer.id) || (b.selection = [c.layer.id]), _t(), st(), mt();
    }), d.addEventListener("dblclick", (u) => {
      u.stopPropagation(), xr(c.layer.id);
    }), d.addEventListener("contextmenu", (u) => {
      u.preventDefault(), b.selection.includes(c.layer.id) || (b.selection = [c.layer.id]), _t(), st(), mt(), Pa(u.clientX, u.clientY);
    }), fT(d), S.overlay.append(d);
  }
  const r = o.filter(({ layer: c }) => b.selection.includes(c.id));
  if (r.length === 0) return;
  Yf(r.map(({ layer: c }) => c.id));
  const s = r.length === 1 ? {
    x: r[0].x,
    y: r[0].y,
    width: r[0].width,
    height: r[0].height
  } : wc(r.map((c) => ({
    x: c.x,
    y: c.y,
    width: c.width,
    height: c.height,
    rotation: c.layer.transform.rotation ?? 0
  }))), a = document.createElement("div");
  if (a.className = "handle-box", a.style.left = `${s.x / e * 100}%`, a.style.top = `${s.y / t * 100}%`, a.style.width = `${s.width / e * 100}%`, a.style.height = `${s.height / t * 100}%`, a.style.transformOrigin = "center", r.length === 1 && (a.style.transform = `rotate(${r[0]?.layer.transform.rotation ?? 0}deg)`), a.dataset.ids = b.selection.join(","), a.addEventListener("contextmenu", (c) => {
    c.preventDefault(), c.stopPropagation(), Pa(c.clientX, c.clientY);
  }), r.every(({ layer: c }) => kt(c))) {
    a.addEventListener("pointerdown", (d) => vd(d, r, "move")), a.addEventListener("dblclick", (d) => {
      d.stopPropagation();
      const u = r.length === 1 && r[0]?.layer.type === "text" ? r[0].layer : null;
      u && xr(u.id);
    }), iu() || (a.title = f("canvas.resizeUnavailable"));
    for (const d of iu() ? ["nw", "n", "ne", "e", "se", "s", "sw", "w"] : []) {
      const u = document.createElement("button");
      u.type = "button", u.className = `resize-handle handle-${d}`, u.dataset.handle = d, u.dataset.resizeHandle = d, u.setAttribute("aria-label", f("canvas.resizeHandle", { handle: d })), u.title = f("canvas.resizeHelp"), u.setAttribute("aria-description", u.title), u.dataset.i18nAttr = "title:canvas.resizeHelp;aria-description:canvas.resizeHelp", u.addEventListener("pointerdown", (p) => {
        p.stopPropagation(), vd(p, r, "resize", d);
      }), a.append(u);
    }
    const c = document.createElement("button");
    c.type = "button", c.className = "rotation-handle", c.setAttribute("aria-label", f("canvas.rotateSelection")), c.dataset.i18nAttr = "aria-label:canvas.rotateSelection", c.innerHTML = '<i class="ph ph-arrow-clockwise" aria-hidden="true"></i>', c.addEventListener("pointerdown", (d) => {
      d.stopPropagation(), vd(d, r, "rotate");
    }), a.append(c);
  } else
    a.classList.add("guarded"), a.title = r.map(({ layer: c }) => bs(c)).filter(Boolean).join("; ");
  S.overlay.append(a);
}
S.canvas.addEventListener("dblclick", (e) => {
  if (e.target !== S.canvas) return;
  const { clientX: t, clientY: n } = e;
  document.elementsFromPoint(t, n).find((o) => o.matches(".handle-box, .layer-hitbox"))?.dispatchEvent(new MouseEvent("dblclick", { cancelable: !0, clientX: t, clientY: n }));
});
let Dt = null, ji = null;
const TT = {
  dimension: "canvas.invalidDimension",
  inset: "canvas.invalidInset",
  side: "canvas.emptySide"
}, Si = {
  margins: { label: "canvas.margins", hint: "canvas.marginsHint", clear: "canvas.clearMargins" },
  bleed: { label: "canvas.bleed", hint: "canvas.bleedHint", clear: "canvas.clearBleed" }
};
function RT(e) {
  const t = at();
  if (!b.document || !t) return;
  let n = b.document.canvas, o = b.document.assets ?? [];
  const r = ce.active?.record.canvasDrafts;
  let s = mN(r?.get(t.document), n);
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
    ...Ur.map((P) => `<fieldset class="canvas-insets" id="canvas-${P}" aria-describedby="canvas-${P}-hint"><legend data-i18n="${Si[P].label}"></legend><p id="canvas-${P}-hint" class="hint" data-i18n="${Si[P].hint}"></p><div id="canvas-${P}-linked-mount"></div><div class="property-grid">${jn.map((O) => `<div class="field" id="canvas-${P}-${O}-mount"></div>`).join("")}</div><div id="canvas-${P}-clear-mount"></div></fieldset>`),
    '<p id="canvas-overtaken" class="hint" role="status" hidden></p>',
    '<p id="canvas-error" class="control-error" role="alert" hidden></p>',
    '<div class="canvas-actions"><div id="canvas-reset-mount"></div><div id="canvas-apply-mount"></div></div>'
  ].join("");
  for (const P of a.querySelectorAll(".canvas-insets [data-i18n]"))
    P.textContent = f(P.dataset.i18n);
  const i = (P) => a.querySelector(`#${P}`), c = (P) => {
    let O = P();
    return Ee.push(() => O()), () => nl(() => {
      O(), O = P();
    });
  }, d = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
  let p = null, h = null;
  const m = (P, O) => {
    P.disabled = !O, O ? P.removeAttribute("data-disabled") : P.setAttribute("data-disabled", "true");
  }, v = (P) => P === "width" ? f("canvas.widthPx") : P === "height" ? f("canvas.heightPx") : f(`canvas.side.${P.split(".")[1]}`);
  for (const P of dl) {
    const O = `canvas-${P.replace(".", "-")}`;
    Ee.push(qt(i(`${O}-mount`), {
      id: O,
      label: () => v(P),
      value: ps(s, n, P),
      type: "number",
      step: "any",
      ...P.includes(".") ? {} : { min: 0 },
      onMount(H) {
        if (d.get(P) === H) return;
        const A = H;
        d.set(P, A), u.set(A, P), D();
      },
      onCommit: () => {
      }
    }));
  }
  const y = { margins: gi(s, n, "margins"), bleed: gi(s, n, "bleed") }, x = {}, w = Object.fromEntries(Ur.map((P) => [P, c(() => ra(i(`canvas-${P}-linked-mount`), {
    id: `canvas-${P}-linked`,
    label: () => f("canvas.sidesLinked"),
    checked: y[P],
    onChange(O) {
      if (y[P] = O, !O || gi(s, n, P)) return;
      const H = jn.filter((W) => !s.texts[`${P}.${W}`]?.bad), A = [x[P], ...H].find((W) => W && H.includes(W));
      if (!A) return;
      const V = ps(s, n, `${P}.${A}`);
      for (const W of jn) C(`${P}.${W}`, V);
      q();
    }
  }))]));
  for (const P of Ur)
    Ee.push(wt(i(`canvas-${P}-clear-mount`), {
      id: `canvas-${P}-clear`,
      label: () => f(Si[P].clear),
      variant: "subtle",
      onClick() {
        for (const O of jn) C(`${P}.${O}`, "");
        q();
      }
    }));
  function C(P, O) {
    const H = d.get(P);
    H && (H.value = O), Nh(s, n, P, O, !1);
  }
  let j = "#ffffff", k = !1;
  const E = () => {
    j = s.background?.color ?? n.background ?? "#ffffff", k = s.background?.transparent ?? n.background == null;
  };
  E();
  const M = c(() => ub(i("canvas-background-paint"), {
    id: "canvas-background",
    label: f("common.background"),
    value: j,
    disabled: !1,
    badText: s.badColor,
    onBadText(P) {
      P === void 0 ? delete s.badColor : s.badColor = P, D();
    },
    onCommit(P) {
      j = P, k && (k = !1, L()), Yd(s, n, j, k), D();
    }
  })), L = c(() => ra(i("canvas-transparent-mount"), {
    id: "canvas-transparent",
    label: () => f("canvas.transparentBackground"),
    checked: k,
    onChange(P) {
      k = P, P && s.badColor !== void 0 && (delete s.badColor, M()), Yd(s, n, j, k), D();
    }
  }));
  let R = n.backgroundImage ?? null;
  const $ = c(() => mP(i("canvas-background-image-mount"), {
    assets: o,
    value: R,
    onChange(P) {
      R = P, ye(P ? "set canvas background image" : "clear canvas background image", P ? { op: "updateCanvas", backgroundImage: P } : { op: "updateCanvas", clearBackgroundImage: !0 }, void 0, t);
    },
    onUpload(P) {
      const O = R?.fit ?? "fill";
      gr("upload canvas background image", async (H, A) => {
        const { asset: V, revision: W } = await Fw(H, A, P);
        return Cr(H.project, rt(H), { op: "updateCanvas", backgroundImage: { asset: V.id, fit: O } }, Me(A), !1, W);
      }, t);
    }
  })), T = yP(i("canvas-size-anchor-grid"), s.anchor ?? "top-left", !0, (P) => {
    s.anchor = P, D();
  });
  Ee.push(T.destroy);
  const B = a.querySelector(".canvas-anchor-fieldset"), z = i("canvas-overtaken"), _ = i("canvas-error");
  ji?.document === t.document && (_.textContent = ji.message, _.hidden = !1), ji = null, Ee.push(wt(i("canvas-reset-mount"), {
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
  })), Ee.push(wt(i("canvas-apply-mount"), {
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
    if (!p || !h || d.size < dl.length) return;
    for (const [H, A] of d) {
      const V = uN(s, n, H);
      A.setCustomValidity(V ? f(TT[V]) : "");
    }
    a.querySelector("input[data-paint-solid]")?.setCustomValidity(s.badColor === void 0 ? "" : f("canvas.invalidColor")), B.disabled = !ul(s), T.setState(s.anchor ?? "top-left", !ul(s));
    const P = fN(s, n).map((H) => {
      if (H === "background") {
        const V = n.background ?? null, W = V === null ? f("canvas.transparentBackground") : typeof V == "string" ? V : f("paint.gradient");
        return `${f("common.background")}: ${W}`;
      }
      return `${H.includes(".") ? `${f(Si[H.split(".")[0]].label)} ` : ""}${v(H)}: ${fs(n, H) || "–"}`;
    }), O = P.length ? f("canvas.overtaken", { fields: P.join(", ") }) : "";
    z.textContent !== O && (z.textContent = O), z.hidden = !O, m(p, !cd(s)), m(h, !cd(s));
  }
  function q() {
    _.hidden = !0, _.textContent = "", D();
  }
  const F = (P) => {
    const O = P.target, H = O instanceof HTMLInputElement ? u.get(O) : void 0;
    if (H && O instanceof HTMLInputElement) {
      (P.type === "input" || !s.texts[H]?.bad) && Nh(s, n, H, O.value, O.validity.badInput);
      const A = Ur.find((V) => H.startsWith(`${V}.`));
      if (A && P.type === "input" && (x[A] = H.split(".")[1]), A && y[A] && P.type === "input" && !O.validity.badInput)
        for (const V of jn) `${A}.${V}` !== H && C(`${A}.${V}`, O.value);
    }
    q();
  };
  a.addEventListener("input", F), a.addEventListener("change", F), a.addEventListener("reset", (P) => {
    P.preventDefault();
    const O = s.badColor !== void 0;
    s = Gd(), _.hidden = !0, O && M(), b.document?.id === t.document && N(b.document), d.get("width")?.focus();
  }), a.addEventListener("submit", (P) => {
    if (P.preventDefault(), D(), !p || p.disabled || !a.reportValidity()) return;
    const O = pN(s, n);
    if (O) {
      _.textContent = f(
        O.axis === "width" ? "canvas.noSafeWidth" : "canvas.noSafeHeight",
        { total: le(O.total), size: le(O.size) }
      ), _.hidden = !1;
      return;
    }
    const H = s, A = Object.keys(H.texts).length > 0;
    s = Gd(), q(), I(), ye("update canvas", (V) => Qy(H, V.canvas), (V) => {
      const Q = Ye(t) && Dt?.target.document === t.document;
      Q && Dt.keep(), r?.set(t.document, hN(H, r.get(t.document))), Q && (A && V instanceof Ce && hr(V) && (ji = { document: t.document, message: Ls(V) }), Dt = null, st());
    }, t);
  });
  function I() {
    cd(s) ? r?.delete(t.document) : r?.set(t.document, structuredClone(s));
  }
  function N(P) {
    const O = { color: j, transparent: k }, H = n;
    n = P.canvas, Zy(s, n);
    for (const [V, W] of d) {
      const Q = fs(n, V);
      !s.texts[V] && (W.value !== Q || W.validity.badInput) && (W.value = Q);
    }
    for (const V of Ur) {
      const W = gi(s, n, V), Q = jn.some((te) => s.texts[`${V}.${te}`]);
      W === y[V] || W && (Q || JSON.stringify(H[V]) === JSON.stringify(n[V])) || (y[V] = W, w[V]());
    }
    E(), !md(O.color, j) && !a.querySelector("[data-unapplied-paint]") && M(), O.transparent !== k && L();
    const A = n.backgroundImage ?? null;
    (!md(A, R) || !md(o, P.assets ?? [])) && (R = A, o = P.assets ?? [], $()), D();
  }
  Dt = { target: t, form: a, follow: N, keep: I }, D(), e.append(a);
}
function os(e, t) {
  const n = XP(
    e,
    t,
    !["Clip and mirror", "Appearance", "Effects", "Presets", "Slots"].includes(t)
  );
  return nw.push(n.destroy), n.body;
}
const tw = [], Ee = [], nw = [];
let zo = 0;
function hd(e, t, n, o, r, s, a, i, c = !1) {
  Ee.push(ub(e, { id: t, label: n, value: o, disabled: r, onCommit: s, className: a, clear: i, compact: c }));
}
function md(e, t) {
  return JSON.stringify(e) === JSON.stringify(t);
}
function rm(e, t) {
  const n = x1({ store: () => Do }, (o) => {
    ye("change font", { op: "update", id: e.id, fontFamily: o });
  });
  return tw.push(n), n.setFamily(e.fontFamily), n.setDisabled(t), n;
}
let sm = "";
function IT(e) {
  const t = e.map((n) => n.id).join(",");
  t !== sm && e.length === 1 && e[0]?.type === "text" && (Zo("properties"), window.matchMedia("(max-width: 720px)").matches && !rs() && Kn(!0)), sm = t;
}
let jl = !1;
const ka = eN(
  (e) => e instanceof Element && [S.inspector, S.advancedInspector].some((t) => t.contains(e)) ? e.closest("button, summary, label, input[type=checkbox], input[type=radio]") : null,
  () => {
    const e = Lr(at());
    return e && b.document ? { basis: e, doc: At(b.document) } : null;
  },
  () => {
    jl && (jl = !1, st());
  }
);
function MT(e, t) {
  const n = ka.clicking();
  if (!n || n.basis.target.project !== e.project || n.basis.target.document !== e.document) return Lr(e);
  const o = { ...n.basis, seen: new Map(n.basis.seen) }, r = b.document && Ye(e) ? js(At(b.document)) : /* @__PURE__ */ new Map(), s = js(n.doc);
  for (const a of t) {
    const { id: i, op: c, ...d } = a, [u, p] = [s.get(i ?? ""), r.get(i ?? "")];
    if (!(!u || !p))
      for (const [h, m] of Object.entries(d))
        m !== null && typeof m == "object" && JSON.stringify(u[h]) !== JSON.stringify(p[h]) && (o.broken = !0);
  }
  return o;
}
function js(e) {
  return new Map(ze(Pe(e)).map(({ layer: t }) => [t.id, t]));
}
let Sl = "", kl = null;
const Cl = (e = b.document) => `${b.project}
${e?.id}
${b.selection.join()}`, AT = "[data-inspector-field], [data-paint-solid]", Cc = (e) => e instanceof HTMLElement && e.matches(AT) && !e.closest("form, .slot-row"), Ca = () => [S.inspector, S.advancedInspector, S.positionFields], LT = new Q1(Ca);
function ow(e = b.document) {
  const t = document.activeElement;
  if (!(t instanceof HTMLElement) || !b.selection.length || Sl !== Cl(e)) return null;
  const n = pa(t, Ca());
  if (!n || n === t && !t.matches(Ud)) return null;
  const o = Je === t || n !== t || t.closest("[data-draft]") !== null, r = t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement ? t : null, s = !!r?.value && document.getSelection()?.toString() === r.value, a = r && r.type !== "checkbox" && r.type !== "radio" ? r : null, i = Ch(n, Ca()), c = n === t ? null : Sh(n), d = c && Ch(t, [c]);
  return {
    field: t,
    home: n,
    waits: o,
    all: s,
    start: a?.selectionStart ?? null,
    end: a?.selectionEnd ?? null,
    find: () => {
      const u = i(), p = d && u ? Sh(u) : null;
      return d ? p && d(p) : u;
    }
  };
}
const $T = ["text", "search", "url", "tel", "password", "textarea"];
function rw(e, t = 20) {
  const { all: n, start: o, end: r, home: s, find: a } = e, i = a();
  if (s !== e.field && t > 0) {
    const u = document.activeElement;
    if (!i?.closest("[data-paint-popover]")?.contains(u)) {
      (!u || u === document.body || u.matches("[data-paint-trigger]")) && requestAnimationFrame(() => rw(e, t - 1));
      return;
    }
  }
  if (!i || i.matches(":disabled") || (i.focus({ preventScroll: !0 }), !(i instanceof HTMLInputElement || i instanceof HTMLTextAreaElement))) return;
  const { type: c } = i, d = i instanceof HTMLInputElement && c === "number";
  if (!(!d && !$T.includes(c))) {
    if (n) return i.select();
    d && (i.type = "text"), i.setSelectionRange(o ?? i.value.length, r ?? i.value.length), d && (i.type = c);
  }
}
function st(e = ow()) {
  kl = null;
  const t = e?.field;
  if (t && t === document.activeElement) {
    if (e.waits) {
      kl = t, Ec(), S.positionFields.contains(t) || Za(jt());
      return;
    }
    t.addEventListener("focusout", (r) => r.stopPropagation()), t.matches("[data-paint-solid]") && zh(t.id);
  }
  const n = [];
  for (let r = t?.parentElement; r; r = r.parentElement) r.scrollHeight > r.clientHeight && n.push([r, r.scrollTop]);
  if (e && e.home !== t && Fh(e.home.dataset.paintTrigger ?? null), DT(), zh(null), Fh(null), !e || Sl !== Cl()) return;
  rw(e);
  const o = () => {
    for (const [r, s] of n) r.scrollTop !== s && (r.scrollTop = s);
  };
  o(), requestAnimationFrame(o);
}
document.addEventListener("focusout", (e) => {
  e.target === kl && window.setTimeout(() => {
    kl && st();
  }, 0);
});
function DT() {
  const e = ka.held();
  if (e && Ye(e.basis.target)) {
    jl = !0, Ec(), Za(jt());
    return;
  }
  ka.drop(), jl = !1, nl(OT);
}
function OT() {
  Sl !== Cl() && nP(), Sl = Cl(), Dt?.keep(), Dt = null;
  for (const T of tw.splice(0)) T.destroy();
  for (const T of Ee.splice(0)) T();
  for (const T of nw.splice(0)) T();
  Hd(S.inspector), Hd(S.advancedInspector), S.inspector.replaceChildren(), S.advancedInspector.replaceChildren();
  let e = S.advancedInspector;
  const t = (T) => (e = os(S.advancedInspector, T), e), n = jt(), o = n.length === 1 ? n[0] ?? null : null;
  IT(n);
  const r = n.map((T) => T.id).join(",");
  if (r !== Gh && (Ro.clear(), Gh = r), Za(n), S.inspector.hidden = n.length === 0, Ec(), n.length === 0) {
    const T = document.createElement("p");
    if (T.className = "empty-panel-copy", T.dataset.i18n = b.document ? "editor.setCanvasHint" : "editor.openProjectHint", T.textContent = f(b.document ? "editor.setCanvasHint" : "editor.openProjectHint"), e.append(T), b.document) {
      const B = os(S.advancedInspector, "Canvas");
      RT(B);
      const z = at();
      z && Ee.push(_1(os(S.advancedInspector, "Guides"), (_) => {
        const D = Bf(_, z);
        return D && ll(D);
      }, (_) => ge(_, "error"), $f.open));
    }
    return;
  }
  const s = n.some((T) => !kt(T));
  let a = 0;
  const i = (T, B, z, _ = s, D = "toolbar-action", q, F = !1) => {
    const I = document.createElement("span");
    return I.className = "inspector-button-host", I.style.display = "contents", Ee.push(wt(I, {
      id: `inspector-action-${++a}`,
      label: () => f(T),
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
  if (o?.type === "text") {
    const T = document.createElement("label");
    T.className = "toolbar-field toolbar-font", T.append(Kh("editor.fontFamily")), T.firstElementChild?.classList.add("sr-only");
    const B = rm(o, s);
    T.append(B.root), S.inspector.append(T);
    const z = document.createElement("span");
    z.className = "toolbar-field toolbar-number", Ee.push(qt(z, {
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
    })), S.inspector.append(z);
    const _ = document.createElement("div");
    _.className = "toolbar-paint", hd(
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
        ye(`align text ${q}`, { op: "update", id: o.id, align: q });
      }, s, "icon-button toolbar-icon", (P) => {
        const O = (o.align ?? "left") === q;
        P.dataset.textAlign = q, P.classList.toggle("selected", O), P.setAttribute("aria-pressed", String(O));
      }, !0);
      S.inspector.append(N);
    }
    const D = document.createElement("span");
    D.className = "toolbar-divider", S.inspector.append(D);
  } else {
    const T = document.createElement("span");
    T.className = "selection-label", n.length === 1 ? T.textContent = o?.type ?? f("editor.layerGeneric") : (T.dataset.i18nCount = "editor.layerCount", T.dataset.count = String(n.length), T.textContent = Be("editor.layerCount", n.length)), S.inspector.append(T);
  }
  const c = n.map((T) => T.id);
  if (S.inspector.append(
    i("editor.centreHorizontally", "ph-align-center-horizontal", () => {
      ye("centre horizontally", { op: "centerOnCanvas", ids: c, axis: "horizontal" });
    }, s, "toolbar-action toolbar-compact"),
    i("editor.centreVertically", "ph-align-center-vertical", () => {
      ye("centre vertically", { op: "centerOnCanvas", ids: c, axis: "vertical" });
    }, s, "toolbar-action toolbar-compact"),
    i("position.title", "ph-bounding-box", () => jo(), !1, "toolbar-action position-button")
  ), c.length > 1) {
    const T = i("layers.groupButton", "ph-stack", () => {
      ye("group", { op: "group", ids: c });
    });
    T.toggleAttribute("data-once", !0), S.inspector.append(T);
  }
  if (S.inspector.append(i("editor.duplicate", "ph-copy", () => {
    fn("duplicate", c.map((T) => ({ op: "duplicate", id: T })));
  })), !o) {
    const T = document.createElement("p");
    T.className = "empty-panel-copy";
    const B = n.filter((_) => _.type === "text"), z = B.length > 1 && new Set(B.map((_) => _.fontFamily)).size > 1;
    T.dataset.i18n = z ? "properties.mixedFonts" : "editor.selectionCountHint", T.textContent = z ? f("properties.mixedFonts") : f("editor.selectionCountHint", { count: n.length }), e.append(T);
    return;
  }
  const d = bs(o);
  if (d) {
    const T = document.createElement("p");
    T.className = "guarded-note", T.textContent = d, e.append(T);
  }
  const u = (T, B, z, _ = "number", D, q, F = !1) => {
    const I = document.createElement("div");
    I.className = "field", Ee.push(qt(I, {
      id: q ?? `field-${T.replaceAll(".", "-")}`,
      label: () => f(T),
      value: B,
      type: _,
      className: q,
      disabled: d !== null || F,
      list: D,
      scrub: T === "properties.fontSize" ? { min: 1 } : T === "properties.cornerRadius" || T === "properties.clipRadius" ? { min: 0 } : void 0,
      onCommit(N) {
        const P = z(N);
        P && ye(`change ${f(T)}`, P);
      }
    })), e.append(I);
  }, p = (T, B, z, _, D, q = !1) => {
    const F = document.createElement("div");
    F.className = "field", Ee.push(qt(F, {
      id: B,
      label: () => f(T),
      value: z,
      className: B,
      disabled: d !== null || q,
      options: _,
      onCommit: D
    })), e.append(F);
  }, h = (T, B, z, _, D) => {
    const q = document.createElement("div");
    q.className = "field paint-field", hd(
      q,
      B,
      f(T),
      z,
      d !== null,
      (F) => {
        const I = _(F);
        I && ye(`change ${f(T)}`, I);
      },
      B,
      D ? {
        label: f("canvas.none"),
        className: D.className,
        title: f("canvas.removeColor", { label: f(T).toLowerCase() }),
        disabled: D.disabled,
        onClear: D.onClear
      } : void 0
    ), e.append(q);
  };
  if (o.type === "text") {
    e = t("Typography");
    const T = document.createElement("span");
    T.style.display = "contents", Ee.push(wt(T, {
      id: "edit-layer-text",
      label: () => f("canvas.editText"),
      icon: "ph-pencil-simple",
      className: "wide-action edit-text-button",
      disabled: d !== null,
      onClick: () => xr(o.id)
    })), e.append(T);
    const B = Do.families.includes(o.fontFamily), z = document.createElement("div");
    z.className = "current-font-summary";
    const _ = document.createElement("strong");
    _.className = "current-font-family", _.textContent = o.fontFamily;
    const D = document.createElement("span");
    if (D.className = "current-font-face", D.textContent = `${o.fontWeight ?? 400} · ${o.fontStyle ?? "normal"} · ${o.fontSize} px`, z.append(_, D), B) {
      const A = document.createElement("span");
      A.className = "current-font-specimen";
      const V = Do.faces.find(
        (W) => W.family === o.fontFamily && W.weight === (o.fontWeight ?? 400) && W.style === (o.fontStyle ?? "normal")
      );
      if (V)
        Iy(A, V);
      else {
        const W = document.createElement("span");
        W.className = "font-specimen-status", W.textContent = f("fonts.previewUnavailable"), A.append(W);
      }
      z.append(A);
    } else {
      const A = document.createElement("p");
      A.className = "current-font-status", A.dataset.i18n = "properties.fontMissing", A.textContent = f("properties.fontMissing");
      const V = document.createElement("span");
      V.style.display = "contents", Ee.push(wt(V, {
        id: "install-fonts",
        label: () => f("fonts.installFonts"),
        className: "small",
        onClick: () => {
          We("fonts", () => jr(!0), "read");
        }
      })), z.append(A, V);
    }
    e.append(z);
    const q = document.createElement("label");
    q.className = "field", q.append(Kh("properties.font"));
    const F = rm(o, d !== null);
    q.append(F.root), e.append(q), u("properties.fontSize", String(o.fontSize), (A) => ({ op: "update", id: o.id, fontSize: Number(A) })), u("properties.lineHeight", String(o.lineHeight ?? 1.2), (A) => ({ op: "update", id: o.id, lineHeight: Number(A) })), u("properties.paragraphSpacing", String(o.paragraphSpacing ?? 0), (A) => ({ op: "update", id: o.id, paragraphSpacing: Number(A) }));
    const I = My(o.fontFamily, Do.faces);
    if (I.length) {
      const A = o.fontWeight ?? 400, V = o.fontStyle ?? "normal", W = [.../* @__PURE__ */ new Set([
        ...I.filter((Q) => Q.style === V).map((Q) => Q.weight),
        A
      ])].sort((Q, te) => Q - te);
      p(
        "properties.weight",
        "font-weight",
        String(A),
        W.map((Q) => ({ value: String(Q), label: String(Q) })),
        (Q) => {
          ye("change Weight", { op: "update", id: o.id, fontWeight: Number(Q) });
        }
      );
    } else
      u("properties.weight", String(o.fontWeight ?? 400), (A) => ({ op: "update", id: o.id, fontWeight: Number(A) }));
    u("properties.letterSpacing", String(o.letterSpacing ?? 0), (A) => ({ op: "update", id: o.id, letterSpacing: Number(A) }));
    const N = o.fontStyle ?? "normal", P = o.fontWeight ?? 400, O = I.filter((A) => A.weight === P).map((A) => A.style === "oblique" ? "italic" : A.style), H = I.length ? [.../* @__PURE__ */ new Set([...O, N])] : [N];
    if (p(
      "properties.style",
      "font-style",
      o.fontStyle ?? "normal",
      H.map((A) => ({ value: A, label: A })),
      (A) => {
        ye("change font style", { op: "update", id: o.id, fontStyle: A });
      }
    ), p(
      "properties.verticalAlign",
      "vertical-align",
      o.verticalAlign ?? "top",
      ["top", "middle", "bottom"].map((A) => ({ value: A, label: A })),
      (A) => {
        ye("change vertical align", { op: "update", id: o.id, verticalAlign: A });
      }
    ), h(
      "properties.colour",
      "text-fill",
      o.color ?? "#000000",
      (A) => ({ op: "update", id: o.id, color: A })
    ), h(
      "properties.strokeColour",
      "text-stroke",
      o.stroke?.color ?? "#000000",
      (A) => Io(`change ${f("properties.strokeColour")}`, o.id, (V) => ({ stroke: { width: 1, ...Hr(V), color: A } })),
      { className: "text-stroke-none", disabled: !o.stroke, onClear: () => {
        ye("clear text stroke", { op: "update", id: o.id, stroke: null });
      } }
    ), u("properties.strokeWidth", String(o.stroke?.width ?? 1), (A) => Io(`change ${f("properties.strokeWidth")}`, o.id, (V) => ({ stroke: { color: "#000000", ...Hr(V), width: Number(A) } }))), b.project && b.document) {
      const A = lm(b.project, b.document, o), V = document.createElement("div");
      e.append(V), Ee.push(fP(V, {
        capture: A,
        layer: o,
        drafts: ms,
        disabled: d !== null,
        fonts: { store: () => Do },
        submit: YT,
        reload: async () => {
          const W = await Ct.outcome("reload runs", async () => {
            if (b.project !== A.project || b.document?.id !== A.document) throw new Error(f("runs.notSent"));
            const Q = await La(A.project, rt(A));
            if (b.project !== A.project || b.document?.id !== A.document) throw new Error(f("runs.notSent"));
            const te = ze(Pe(Q)).find((de) => de.layer.id === A.layer)?.layer;
            if (!te || te.type !== "text") throw new Error(f("runs.notSent"));
            ms.set(xc(A), pb(lm(A.project, Q, te))), Mr(Q);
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
    const _ = `transform-${T.split(".").at(-1)}`, D = document.createElement("div");
    D.className = "field", Ee.push(qt(D, {
      id: _,
      label: () => f(T),
      value: B,
      type: "number",
      scrub: T === "properties.opacity" ? { min: 0, max: 1, step: 0.01 } : T === "properties.width" || T === "properties.height" ? { min: 1 } : {},
      className: _,
      disabled: d !== null,
      onCommit(q) {
        const F = z(q);
        F && ye(`change ${f(T)}`, F);
      }
    })), m.append(D);
  }, y = o.transform;
  if (v("properties.x", String(y.x), (T) => am(o, { x: Number(T) })), v("properties.y", String(y.y), (T) => am(o, { y: Number(T) })), v("properties.width", String(y.width), (T) => im(o, { width: Number(T) })), v("properties.height", String(y.height), (T) => im(o, { height: Number(T) })), v("properties.rotation", String(y.rotation ?? 0), (T) => ({ op: "rotate", id: o.id, degrees: Number(T) })), v("properties.opacity", String(o.opacity ?? 1), (T) => ({ op: "update", id: o.id, opacity: Number(T) })), e.append(m), (o.type === "image" || o.type === "svg") && (e = t("Media"), p(
    "properties.fit",
    "layer-fit",
    o.fit ?? "fill",
    I0.map((T) => ({ value: T, label: T })),
    (T) => {
      ye("change fit", { op: "update", id: o.id, fit: T });
    }
  ), o.type === "image")) {
    const T = Uh(o), B = sT(o), z = B?.width ?? null, _ = B?.height ?? null, D = typeof z == "number" && z > 0 && typeof _ == "number" && _ > 0, q = document.createElement("p");
    q.className = "hint";
    const F = D ? "canvas.cropAvailableHint" : "canvas.cropUnavailableHint";
    q.dataset.i18n = F, q.textContent = f(F), e.append(q);
    const I = T ?? { x: 0, y: 0, width: z ?? 0, height: _ ?? 0 }, N = (A, V, W, Q) => {
      u(A, String(W), (te) => Q(Number(te)), "number", void 0, V, !D);
    }, P = (A) => (V) => {
      !Number.isFinite(V) || (A === "width" || A === "height") && V <= 0 || ye(`change ${f("canvas.cropX")}`, (W) => {
        const Q = js(W).get(o.id);
        if (Q?.type !== "image") return null;
        const te = { ...I, ...Uh(Q) ?? {}, [A]: V };
        return te.width > 0 && te.height > 0 ? { op: "update", id: o.id, crop: te } : null;
      });
    };
    N("canvas.cropX", "crop-x", I.x, P("x")), N("canvas.cropY", "crop-y", I.y, P("y")), N("canvas.cropWidth", "crop-width", I.width, P("width")), N("canvas.cropHeight", "crop-height", I.height, P("height"));
    const O = document.createElement("div");
    O.className = "field";
    const H = document.createElement("span");
    H.style.display = "contents", Ee.push(wt(H, {
      id: "clear-image-crop",
      label: () => f("canvas.clearCrop"),
      title: () => f("canvas.wholeImage"),
      className: "small crop-clear",
      disabled: d !== null || T === null,
      onClick: () => {
        ye("clear crop", { op: "update", id: o.id, crop: null });
      }
    })), O.append(H), e.append(O);
  }
  const x = f0(o);
  if (x) {
    e = t("Generated");
    const T = document.createElement("p");
    if (T.className = "hint", T.dataset.i18n = "generated.inspectorHint", T.textContent = f("generated.inspectorHint"), e.append(T), x.kind === "chart") {
      const _ = typeof x.spec.type == "string" ? x.spec.type : "bar";
      p(
        "generated.chartType",
        "generated-layer-chart-type",
        _,
        Mm.map((D) => ({ value: D, label: f(Ky[D]) })),
        (D) => {
          D !== _ && gr(
            "change chart type",
            (q, F) => Cp(
              q.project,
              rt(q),
              o.id,
              { chartType: D },
              Me(F),
              ht(F)
            ),
            void 0,
            (q) => ge(f("generated.regeneratedVersion", { version: q.version }))
          );
        }
      );
    }
    const B = document.createElement("div");
    B.className = "field";
    const z = document.createElement("span");
    z.style.display = "contents", Ee.push(wt(z, {
      id: "generated-layer-replace-spec",
      label: () => f("generated.replaceSpec"),
      title: () => f("generated.replaceSpecTitle"),
      className: "small",
      disabled: d !== null,
      onClick: () => {
        const _ = at(), D = bo("dialog", [o.id]);
        !_ || !D || Cb.replace(x.kind, x.spec, (q) => "spec" in q ? _w(
          "replace generated spec",
          _,
          D,
          (F, I) => Cp(
            F.project,
            rt(F),
            o.id,
            { spec: q.spec },
            Me(I),
            ht(I)
          ),
          (F) => ge(f("generated.regeneratedVersion", { version: F.version }))
        ) : Promise.resolve());
      }
    })), B.append(z), e.append(B);
  }
  if (o.type === "shape") {
    e = t("Shape");
    const T = Iu(o), B = o.stroke?.color ?? jb, z = o.stroke?.width ?? Sb, _ = (A, V, W, Q, te, de) => {
      const ue = document.createElement("div");
      ue.className = "field shape-field";
      const $e = document.createElement("span");
      $e.dataset.i18n = A, $e.textContent = f(A);
      const se = document.createElement("span");
      se.className = "shape-paint", hd(
        se,
        V,
        f(A),
        W,
        d !== null,
        (X) => {
          const ae = te(X);
          ae && ye(`change ${f(A)}`, ae);
        },
        V,
        {
          label: f("canvas.none"),
          className: `small ${V}-none`,
          title: f("canvas.removeColor", { label: f(A).toLowerCase() }),
          disabled: !Q,
          onClear: () => {
            ye(`clear ${f(A)}`, de());
          }
        }
      ), Q || (se.title = f("canvas.noColor", { label: f(A).toLowerCase() })), ue.append($e, se), e.append(ue);
    };
    _(
      "properties.fill",
      "shape-fill",
      o.fill ?? Af,
      !!o.fill,
      (A) => ({ op: "update", id: o.id, fill: A }),
      () => ({ op: "update", id: o.id, fill: null })
    ), _(
      "properties.stroke",
      "shape-stroke",
      B,
      !!o.stroke,
      (A) => Io(`change ${f("properties.stroke")}`, o.id, (V) => ({ stroke: { width: z, ...Hr(V), color: A } })),
      () => ({ op: "update", id: o.id, stroke: null })
    ), u(
      "properties.strokeWidth",
      String(z),
      (A) => Io(`change ${f("properties.strokeWidth")}`, o.id, (V) => ({ stroke: { color: B, ...Hr(V), width: Number(A) } })),
      "number",
      void 0,
      "shape-stroke-width"
    ), T === "rect" && u(
      "properties.cornerRadius",
      String(p0(o)),
      (A) => ({ op: "update", id: o.id, cornerRadius: Number(A) }),
      "number",
      void 0,
      "shape-corner-radius"
    );
    const D = (A, V) => {
      const W = Ro.get(V);
      if (!W) return;
      const Q = document.createElement("span");
      Q.className = `control-error ${V}-note`, Q.textContent = W, A.append(Q);
    }, q = (A) => (V) => {
      Ro.set(
        A,
        V instanceof Ce ? Ls(V) : String(V)
      ), st();
    }, F = document.createElement("div");
    F.className = "field shape-field shape-path";
    const I = o.shape, N = T === "path" && typeof I.d == "string" ? I.d : "";
    Ee.push(qt(F, {
      id: "shape-path-d",
      label: () => f("canvas.pathData"),
      type: "textarea",
      value: N,
      className: "shape-path-d",
      rows: 3,
      maxLength: 2048,
      disabled: d !== null,
      onCommit: (A) => {
        const V = A.trim();
        V && (Ro.delete("path-d"), ye("set path data", {
          op: "update",
          id: o.id,
          shape: { kind: "path", d: V }
        }, q("path-d")));
      }
    })), D(F, "path-d"), e.append(F);
    const P = document.createElement("div");
    P.className = "field shape-field shape-dash-row";
    const O = (o.stroke?.dashArray ?? []).join(", ");
    Ee.push(qt(P, {
      id: "shape-dash",
      label: () => f("canvas.dashPattern"),
      type: "text",
      value: O,
      className: "shape-dash",
      placeholder: f("canvas.dashExample"),
      disabled: d !== null,
      onCommit: (A) => {
        const V = A.trim();
        Ro.delete("dash");
        const W = V ? V.split(",").map((Q) => Number(Q.trim())) : [];
        if (W.some((Q) => !Number.isFinite(Q) || Q <= 0)) {
          Ro.set("dash", f("canvas.dashPositiveError")), st();
          return;
        }
        if (W.length > kp) {
          Ro.set("dash", f("canvas.dashMaxError", { count: kp })), st();
          return;
        }
        Io("change dash pattern", o.id, (Q) => ({
          stroke: { color: B, width: z, ...Hr(Q), dashArray: W.length ? W : null }
        }), q("dash"));
      }
    })), D(P, "dash"), e.append(P);
    const H = (A, V, W, Q) => {
      const te = o.stroke?.[W], de = typeof te == "string" ? te : null, ue = de && !Q.includes(de) ? [...Q, de] : [...Q];
      p(A, V, de ?? Q[0] ?? "", ue.map(($e) => ({ value: $e, label: $e })), ($e) => {
        Io(`change ${f(A).toLowerCase()}`, o.id, (se) => ({
          stroke: { color: B, width: z, ...Hr(se), [W]: $e }
        }));
      });
    };
    if (H("properties.lineCap", "shape-stroke-cap", "lineCap", ["butt", "round", "square"]), H("properties.lineJoin", "shape-stroke-join", "lineJoin", ["miter", "round", "bevel"]), T === "line") {
      const A = (V, W, Q) => {
        const te = I[Q], de = typeof te == "string" && te !== "none" && !["arrow", "circle"].includes(te) ? ["none", "arrow", "circle", te] : ["none", "arrow", "circle"];
        p(
          V,
          W,
          typeof te == "string" ? te : "none",
          de.map((ue) => ({ value: ue, label: ue })),
          (ue) => {
            ye(`change ${f(V).toLowerCase()}`, {
              op: "update",
              id: o.id,
              [Q]: ue
            });
          }
        );
      };
      A("properties.markerStart", "shape-marker-start", "markerStart"), A("properties.markerEnd", "shape-marker-end", "markerEnd");
    }
  }
  e = t("Clip and mirror");
  const w = rT(o), C = [...oT];
  w && !C.includes(w) && C.push(w), p("properties.clip", "clip-shape", w ?? "none", ["none", ...C].map((T) => ({ value: T, label: T })), (T) => {
    if (T === (w ?? "none")) return;
    const B = T === "none" ? null : T === "rect" ? { shape: "rect", cornerRadius: Wh(o) } : { shape: T };
    ye("change clip", { op: "update", id: o.id, clip: B });
  }), w === "rect" && u(
    "properties.clipRadius",
    String(Wh(o)),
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
  const k = (T, B, z, _) => {
    const D = document.createElement("div");
    D.className = "field checkbox", Ee.push(ra(D, {
      id: B,
      label: () => f(T),
      checked: _,
      disabled: d !== null,
      className: B,
      onChange: (q) => {
        ye(f(T).toLowerCase(), { op: "update", id: o.id, [z]: q });
      }
    })), j.append(D);
  };
  k("properties.flipHorizontal", "flip-horizontal", "flipHorizontal", o.transform.flipHorizontal ?? !1), k("properties.flipVertical", "flip-vertical", "flipVertical", o.transform.flipVertical ?? !1), e.append(j), e = t("Appearance");
  const E = o.blendMode ?? "normal", M = (T) => {
    ye("change blend mode", { op: "update", id: o.id, blendMode: T });
  };
  p(
    "properties.blendMode",
    "blend-mode",
    E,
    $m.map((T) => ({ value: T, label: () => f(`blend.${T}`) })),
    M
  ), Ee.push(hb(e, {
    kind: "blend",
    current: E,
    disabled: d !== null,
    choose: M
  })), zT(S.advancedInspector, o, d !== null), FT(S.advancedInspector, o, d !== null), _T(S.advancedInspector, o);
  const L = document.createElement("div");
  L.className = "property-flags";
  const R = document.createElement("div");
  R.className = "field checkbox", Ee.push(ra(R, {
    id: "layer-visible",
    label: () => f("properties.visible"),
    checked: o.visible ?? !0,
    disabled: d !== null,
    onChange: (T) => {
      ye("show/hide", { op: "setVisible", id: o.id, visible: T });
    }
  }));
  const $ = document.createElement("div");
  $.className = "field checkbox", Ee.push(ra($, {
    id: "layer-locked",
    label: () => f("properties.locked"),
    checked: o.locked ?? !1,
    disabled: bs(o, !0) !== null,
    onChange: (T) => {
      ye(T ? "lock layer" : "unlock layer", { op: "setLocked", id: o.id, locked: T });
    }
  })), L.append(R, $), e.append(L);
}
function gd(e) {
  const t = oa.find((n) => n === e);
  return t ? f(`effects.${t}`) : e.replace(/([A-Z])/g, " $1").replace(/^./, (n) => n.toUpperCase());
}
function Hr(e) {
  return "stroke" in e && e.stroke ? { ...e.stroke } : {};
}
function Io(e, t, n, o) {
  ye(e, (r) => {
    const s = js(r).get(t);
    return s ? { op: "update", id: t, ...n(s) } : null;
  }, o);
}
function zT(e, t, n) {
  const o = t.effects ?? [], r = os(e, "Effects"), s = (p) => {
    Io("effects", t.id, (h) => {
      const m = h.effects ?? [];
      if (m.map(({ type: v }) => v).join() !== o.map(({ type: v }) => v).join()) throw new Ce("versionConflict", "edit not made", null);
      return { effects: p(m) };
    });
  };
  for (const [p, h] of o.entries()) {
    const m = document.createElement("div");
    m.className = "effect-row", m.dataset.effect = h.type;
    const v = document.createElement("span");
    v.className = "effect-name", v.textContent = gd(h.type), oa.some((j) => j === h.type) && (v.dataset.i18n = `effects.${h.type}`), m.append(v);
    const y = b0(h);
    y.length > 1 && m.classList.add("multi");
    const x = (j) => {
      const k = document.createElement("span");
      k.className = "effect-input-host";
      const E = `effect-${t.id}-${p}-${j.name}`;
      return Ee.push(qt(k, {
        id: E,
        label: () => `${gd(h.type)} ${j.name === "degrees" ? f("effects.degrees") : h.type === "invert" && j.name === "amount" ? f("effects.amount") : j.name}`,
        value: String(j.value),
        type: j.kind === "color" ? "text" : "number",
        step: j.kind === "number" ? j.name === "degrees" ? "1" : "0.05" : void 0,
        disabled: n,
        onMount: (M) => {
          M.dataset.field = j.name;
        },
        onCommit: (M) => {
          const L = j.kind === "color" ? M.trim() : Number(M);
          typeof L == "number" && !Number.isFinite(L) || s((R) => R.map(($, T) => T === p ? { ...$, [j.name]: L } : $));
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
        const E = [...k], M = E[p], L = E[j];
        return !M || !L || (E[p] = L, E[j] = M), E;
      });
    }, C = (j, k, E, M, L) => {
      const R = document.createElement("span");
      return R.style.display = "contents", Ee.push(wt(R, {
        id: `effect-action-${t.id}-${p}-${j}`,
        className: j,
        label: k,
        title: k,
        icon: E,
        disabled: M,
        onClick: L
      })), R;
    };
    m.append(
      C("small effect-up", f("effects.moveUp", { effect: h.type }), "ph-arrow-up", n || p === 0, () => w(p - 1)),
      C("small effect-down", f("effects.moveDown", { effect: h.type }), "ph-arrow-down", n || p === o.length - 1, () => w(p + 1)),
      C("small effect-remove", f("effects.remove"), "ph-trash", n, () => s((j) => j.filter((k, E) => E !== p)))
    ), r.append(m);
  }
  const a = document.createElement("div");
  a.className = "effect-add-row";
  const i = (p) => Io("effects", t.id, (h) => ({ effects: [...h.effects ?? [], w0(p)] }));
  let c = oa[0] ?? "brightness";
  const d = document.createElement("span");
  Ee.push(qt(d, {
    id: `effect-chooser-${t.id}`,
    label: () => f("effects.choose"),
    value: c,
    className: "effect-chooser",
    disabled: n,
    options: oa.map((p) => ({ value: p, label: () => gd(p) })),
    onCommit: (p) => {
      c = p;
    }
  }));
  const u = document.createElement("span");
  u.style.display = "contents", Ee.push(wt(u, {
    id: `effect-add-${t.id}`,
    className: "effect-add",
    icon: "ph-plus",
    label: () => f("effects.add"),
    disabled: n,
    onClick: () => {
      const p = S.advancedInspector.querySelector(".effect-chooser");
      p && (c = p.value), i(c);
    }
  })), a.append(d, u), r.append(a), Ee.push(hb(r, { kind: "effects", disabled: n, choose: i }));
}
function FT(e, t, n) {
  const o = os(e, "Presets");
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
    d.style.display = "contents", Ee.push(wt(d, {
      id: `preset-apply-${++zo}`,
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
    u.style.display = "contents", Ee.push(wt(u, {
      id: `preset-remove-${++zo}`,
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
  s.style.display = "contents", Ee.push(wt(s, {
    id: `preset-save-${++zo}`,
    label: () => f("presets.saveStyle"),
    onClick: () => {
      const a = bo("dialog", [t.id]);
      qa("presets.saveTitle", "presets.name", "presets.saveButton", (i) => {
        wo(a, () => {
          ye(`define ${i}`, {
            op: "definePreset",
            preset: { name: i, properties: Z0(t) }
          });
        });
      });
    }
  })), r.append(s), o.append(r);
}
function _T(e, t) {
  const n = os(e, "Slots");
  for (const i of b.slots) {
    const c = document.createElement("div");
    c.className = "slot-row";
    const d = document.createElement("span");
    d.className = "effect-name", d.textContent = `${i.name}${i.required ? " *" : ""}`, d.title = i.description ?? `${i.kind ?? "text"} → ${i.layer}`, i.layer === t.id && d.classList.add("slot-on-this-layer"), c.append(d);
    const u = document.createElement("span");
    u.style.display = "contents", Ee.push(wt(u, {
      id: `slot-edit-${++zo}`,
      label: () => f("common.edit"),
      className: "small slot-edit",
      title: () => f("slots.editHint", { name: i.name }),
      onMount(h) {
        h.dataset.slot = i.name, h.dataset.slotName = i.name;
      },
      onClick: () => BT(c, i)
    })), c.append(u);
    const p = document.createElement("span");
    p.style.display = "contents", Ee.push(wt(p, {
      id: `slot-remove-${++zo}`,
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
  s.style.display = "contents", Ee.push(qt(s, {
    id: `slot-kind-${++zo}`,
    label: () => f("slots.kind"),
    value: r,
    className: "slot-kind-select",
    options: ["text", "image", "color"].map((i) => ({ value: i, label: i })),
    onCommit: (i) => {
      r = i;
    }
  }));
  const a = document.createElement("span");
  a.style.display = "contents", Ee.push(wt(a, {
    id: `slot-offer-${++zo}`,
    label: () => f("slots.offer"),
    onClick: () => {
      const i = bo("dialog", [t.id]), c = r;
      qa("slots.createTitle", "slots.name", "slots.createButton", (d) => {
        wo(i, () => {
          ye(`offer ${d}`, {
            op: "defineSlot",
            slot: { name: d, layer: t.id, kind: c }
          });
        });
      });
    }
  })), o.append(s, a), n.append(o);
}
function BT(e, t) {
  e.replaceChildren(), e.dataset.draft = "";
  const n = document.createElement("span"), o = document.createElement("span"), r = document.createElement("span"), s = document.createElement("span"), a = document.createElement("span");
  for (const d of [n, o, r, s, a]) d.style.display = "contents";
  e.append(n, o, r, s, a);
  const i = ++zo;
  Ee.push(qt(n, {
    id: `slot-edit-name-${i}`,
    label: () => f("slots.name"),
    value: t.name,
    className: "slot-edit-name",
    onCommit: () => {
    }
  })), Ee.push(qt(o, {
    id: `slot-edit-kind-${i}`,
    label: () => f("slots.kind"),
    value: t.kind ?? "text",
    className: "slot-edit-kind",
    options: ["text", "image", "color"].map((d) => ({ value: d, label: d })),
    onCommit: () => {
    }
  })), Ee.push(qt(r, {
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
      if (delete e.dataset.draft, Je = null, !d) {
        st();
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
  Ee.push(wt(s, {
    id: `slot-edit-save-${i}`,
    label: () => f("common.save"),
    className: "small slot-edit-save",
    onClick: () => c(!0)
  })), Ee.push(wt(a, {
    id: `slot-edit-cancel-${i}`,
    label: () => f("common.cancel"),
    className: "small",
    onClick: () => c(!1)
  })), e.addEventListener("keydown", (d) => {
    d.key === "Enter" && (d.preventDefault(), c(!0)), d.key === "Escape" && (d.preventDefault(), d.stopPropagation(), c(!1));
  }), e.querySelector(".slot-edit-name")?.focus();
}
let pu = 0;
async function VT() {
  if (!b.project) return;
  const e = ++pu, t = await m0(b.project);
  e === pu && (Cn = t, $r(), _t(), gl());
}
function sw(e) {
  return b.document ? js(b.document).get(e.id) ?? e : e;
}
function am(e, t) {
  const { x: n, y: o } = sw(e).transform, r = (t.x ?? n) - n, s = (t.y ?? o) - o;
  return r === 0 && s === 0 ? null : { op: "move", id: e.id, dx: r, dy: s };
}
function im(e, t) {
  const n = sw(e).transform, { width: o, height: r } = { width: n.width, height: n.height, ...t };
  return o === n.width && r === n.height ? null : { op: "resize", id: e.id, width: o, height: r };
}
function HT(e) {
  if (!("id" in e) || e.op !== "update") return null;
  const t = e.id;
  if (typeof t != "string") return null;
  const n = Object.keys(e).filter((o) => o !== "op" && o !== "id" && o !== "expectedVersion").sort();
  return n.length > 0 ? `update:${t}:${n.join(",")}` : null;
}
const Mn = /* @__PURE__ */ new Set(), un = /* @__PURE__ */ new Set(), qi = /* @__PURE__ */ new WeakMap();
function At(e) {
  let t = qi.get(e);
  return t || (t = structuredClone(e), Bm(t, ht(e)), qi.set(e, t), qi.set(t, t)), t;
}
window.addEventListener("beforeunload", (e) => {
  Ct.writing && e.preventDefault();
});
function Ss(e, { ids: t, content: n }) {
  if (!t) return /* @__PURE__ */ new Map([["page", ht(e) ?? String(Me(e))]]);
  const o = new Map(ze(Pe(e)).map((a) => [a.layer.id, a])), r = /* @__PURE__ */ new Map(), s = (a) => (r.has(a) || r.set(a, [...o.values()].filter((i) => (i.parent ?? null) === a).map((i) => i.layer.id).join()), r.get(a));
  return new Map(t.map((a) => {
    const i = [], c = o.get(a);
    n && c && i.push(c.layer, s(c.parent ?? null), e.canvas.width, e.canvas.height);
    for (let d = c; d; d = o.get(d.parent ?? "")) {
      const { id: u, transform: p, visible: h, locked: m, protected: v, readOnly: y } = d.layer;
      if (i.push([u, p, h, m, v, y]), d === c) continue;
      const { clip: x, opacity: w, blendMode: C, effects: j } = d.layer;
      i.push(n ? [x, w, C, j] : [x]);
    }
    return [a, i.length ? JSON.stringify(i) : ""];
  }));
}
function Lr(e, t = null, n = !1) {
  if (!e || !b.document || !Ye(e)) return null;
  const o = At(b.document);
  return { target: e, ids: t, content: n, seen: Ss(o, { ids: t, content: n }), broken: !1, checked: o };
}
function zs(e, t) {
  if (e.broken) return !1;
  if (e.checked === t) return !0;
  const n = Ss(t, e);
  return [...e.seen].every(([o, r]) => r && n.get(o) === r) ? (e.checked = t, !0) : !1;
}
function aw() {
  return [...[...Mn].map(({ basis: e }) => e), ...un, ...vs.commands().map(({ basis: e }) => e), ka.held()?.basis, b.drag?.basis, Rt?.basis].filter((e) => e != null);
}
function iw(e, t) {
  if (e.id === t.id)
    for (const n of aw()) {
      if (n.broken || n.target.project !== b.project || n.target.document !== t.id) continue;
      const o = Ss(e, n), r = Ss(t, n);
      for (const s of n.seen.keys()) n.seen.get(s) === o.get(s) && n.seen.set(s, r.get(s));
      n.checked = null;
    }
}
const Kt = /* @__PURE__ */ new Map();
let Ho = null;
function bo(e, t = b.selection) {
  const n = Kt.get(e);
  n && un.delete(n), Kt.delete(e);
  const o = Lr(at(), [...t], !0);
  return o && (Kt.set(e, o), un.add(o)), o;
}
function wo(e, t, n = "content") {
  if (!e) return !1;
  const o = b.document && Ye(e.target) ? At(b.document) : null, r = o && Ss(o, e);
  if (!(o && r && (n === "page" || (n === "layers" ? [...r.values()].every(Boolean) : zs(e, o)))))
    return El(e), Ft("command", new Ce(o ? "versionConflict" : b.project === e.target.project ? "editNotSentPage" : "editNotSent", "not done", null)), !1;
  const a = Ho;
  Ho = e;
  try {
    t();
  } finally {
    Ho = a;
  }
  return !0;
}
function El(e) {
  if (e === Kt.get("dialog") || e === Kt.get("rename") || !b.document || !Ye(e.target)) return;
  Object.assign(e, { seen: Ss(At(b.document), e), broken: !1, checked: null });
  const t = Kt.get("tools");
  t && t !== e && t.ids?.join() === e.ids?.join() && El(t);
}
function Ec() {
  const e = jt(), t = vs.held();
  t || (S.deleteLayer.disabled = e.length === 0 || e.some((s) => !kt(s)), S.groupLayers.disabled = e.length < 2 || e.some((s) => !kt(s)));
  const n = Kt.get("tools");
  if (!e.length) {
    n && un.delete(n), Kt.delete("tools"), t || ml.set([], !1);
    return;
  }
  const r = n && n.ids?.join() === b.selection.join() && Ye(n.target) ? n : bo("tools");
  t || ml.set(Mc(e, r), e.some((s) => !!s.protected));
}
function qT(e) {
  const t = Kt.get("tools");
  if (!t) return null;
  const n = { ...t, seen: new Map(t.seen) }, o = Mc(jt(), n).find((r) => r.kind === "item" && r.key === e.dataset.selectionAction);
  return o?.kind === "item" && !o.disabled ? { basis: n, run: o.run } : null;
}
let Jr = null;
async function hu(e, t, n) {
  Jr = e && { from: e, version: t.version, revision: t.revision ?? null };
  try {
    await n();
  } finally {
    Jr = null;
  }
}
function Ya(e) {
  return e.operations.some(({ op: t }) => t === "move" || t === "resize" || t === "rotate");
}
function mu(e) {
  if (Mn.delete(e), e.dropped = !0, !Ya(e) || !e.basis) return;
  const t = new Map(b.document && Ye(e.target) ? ze(Pe(b.document)).map(({ layer: r, parent: s }) => [r.id, s]) : []), n = (r, s) => {
    for (let a = r; a; a = t.get(a)) if (a === s) return !0;
    return !1;
  }, o = [...Mn];
  for (const r of aw()) {
    if (r.broken || r.target.project !== e.target.project || r.target.document !== e.target.document) continue;
    const s = o.find((a) => a.basis === r);
    (s?.layers ?? r.ids ?? []).some((a) => e.layers.some((i) => n(a, i) || n(i, a))) && (r.broken = !0, s && mu(s));
  }
}
function Kf(e) {
  const t = [...Mn].filter((o) => o.target.project === b.project && o.target.document === e.id && Ya(o));
  if (!t.length && !qi.has(e)) return !1;
  const n = new Map(ze(Pe(e)).map(({ layer: o }) => [o.id, o]));
  for (const { layer: o } of ze(Pe(At(e)))) {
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
function ks(e, t, n = MT(e, t)) {
  const o = { target: e, operations: t, layers: WT(t), basis: n, dropped: !1, started: ++yb, selection: b.selection, opened: Ho };
  return Mn.add(o), b.document && Ye(e) && Ya(o) && Kf(b.document) && mt(), o;
}
function WT(e) {
  return [...new Set(e.flatMap((t) => {
    const { id: n, ids: o } = t;
    return [n, ...Array.isArray(o) ? o : []].filter((r) => typeof r == "string");
  }))];
}
async function UT(e, t) {
  const n = Mn.has(e) && Ya(e);
  if (mu(e), !b.document || !Ye(e.target) || (n && (nn(), Kf(b.document), _t(), mt(), b.drag && (b.drag.previewActive = !1), gw()), st(), hr(t) && !Km(t) && !(t instanceof Ce && t.code === "versionConflict"))) return;
  let o;
  try {
    o = await lw(e.target);
  } catch {
    return;
  }
  if (t instanceof _l) {
    t.pageRead = !0;
    for (const r of [...Mn])
      r.target.project === e.target.project && r.target.document === e.target.document && r.basis && !zs(r.basis, o) && mu(r);
  }
}
async function lw(e) {
  const t = await La(e.project, rt(e));
  return Ye(e) && Mr(t), At(t);
}
async function KT(e, t, n = () => !0) {
  if (e.dropped) throw new Ce("editDropped", "an edit before this one was not saved", null);
  const { target: o, basis: r } = e, s = !!r?.ids;
  let a, i;
  try {
    i = At(lT(o));
    const c = (d) => {
      if (!r) throw new Ce("editNotSentPage", "edit not sent", null);
      if (!zs(r, d) || !n(d)) throw new Ce(s ? "layersChanged" : "versionConflict", "edit not made", null);
    };
    c(i);
    for (let d = 2; ; d--)
      try {
        a = await t(o, i);
        break;
      } catch (u) {
        if (!s || d === 0 || !(u instanceof Ce && u.code === "versionConflict")) throw u;
        i = await lw(o), c(i);
      }
  } catch (c) {
    throw await UT(e, c), c;
  }
  if (Mn.delete(e), a.created?.length && Ye(o) && GT(e) && (b.selection = cw = a.created), !a.document) await hu(i, a, () => Et());
  else if (Ye(o)) {
    const { document: c } = a;
    await hu(i, a, async () => Mr(c));
  }
  return a;
}
let cw = null;
function GT(e) {
  if (Wt.isOpen() || Aa() || lr.isOpen() || b.editingText) return !1;
  if (b.selection === cw) return !0;
  const t = new Set(ze(b.document ? Pe(b.document) : []).map(({ layer: n }) => n.id));
  return b.selection.join() === e.selection.filter((n) => t.has(n)).join();
}
async function Xa(e, t, n, { key: o = null, needs: r, done: s, onRefusal: a, silent: i = !1 } = {}) {
  let c = !1;
  return await Ct.enqueue({
    label: e,
    coalesceKey: o,
    edits: t.target.project,
    run: async () => {
      const d = await KT(t, n, r);
      c = !0, (s || !va || t.started > bb) && (va = !1, s ? s(d) : ge(f("status.editDone", { version: d.version })));
    },
    onError: (d) => {
      !(t.dropped && d instanceof Ce && d.code === "editDropped") && !i && Ft(e, d), t.opened && El(t.opened);
      const p = Kt.get("tools");
      p && t.layers.some((h) => p.ids?.includes(h)) && El(p), a?.(d);
    },
    onSuperseded: () => {
      Mn.delete(t);
    }
  }), c;
}
function lm(e, t, n) {
  return { project: e, document: t.id, layer: n.id, version: Me(t), revision: ht(At(t)) ?? void 0, text: n.text, runs: n.runs ?? [] };
}
async function YT(e) {
  const t = cP(e);
  if (!t) return { status: "applied" };
  let n = !1;
  const o = await Ct.outcome("apply runs", async () => {
    const r = e.capture;
    if (b.project !== r.project || b.document?.id !== r.document) throw new Error(f("runs.notSent"));
    const s = ze(Pe(b.document)).find((d) => d.layer.id === r.layer)?.layer;
    if (!s || bs(s)) throw new Error(f("runs.notSent"));
    const a = At(b.document), i = await Cr(r.project, rt(r), t, r.version, !1, r.revision ?? null);
    n = !0;
    const c = i.document ?? await La(r.project, rt(r));
    if (b.project !== r.project || b.document?.id !== r.document) throw new Error(f("runs.notSent"));
    ms.delete(xc(r)), iw(a, c), Mr(c), ge(f("status.editDone", { version: i.version }));
  }, { edits: e.capture.project });
  return o.status === "applied" ? { status: "applied" } : (Ft("apply runs", o.error), { status: n ? "committed" : o.error instanceof Ce && !Km(o.error) ? "refused" : "unknown", error: n ? f("runs.committed") : o.error instanceof Ce ? Ls(o.error) : `${f("runs.failed")} ${String(o.error)}` });
}
function XT(e, t) {
  if (t.op !== "update" && t.op !== "rotate") return !1;
  const n = js(e).get(t.id);
  return n ? t.op === "rotate" ? (n.transform.rotation ?? 0) === t.degrees : Object.entries(t).every(([o, r]) => o === "op" || (o === "fill" || o === "color" ? cb(n[o], r) : JSON.stringify(n[o]) === JSON.stringify(r))) : !1;
}
async function ye(e, t, n, o = at(), r) {
  if (!o) return;
  const s = typeof t == "function";
  await Xa(
    e,
    ks(o, s ? [] : [t], r),
    async (a, i) => {
      const c = s ? t(i) : t;
      return !c || XT(i, c) ? { version: Me(i), revision: ht(i) ?? void 0 } : Cr(a.project, rt(a), c, Me(i), !1, ht(i));
    },
    { key: s || r ? null : HT(t), onRefusal: n }
  );
}
async function JT(e, t) {
  await fn(e, t);
}
async function fn(e, t, n = at(), o, r) {
  !n || t.length === 0 || await Xa(
    e,
    ks(n, t, o),
    (s, a) => Zm(s.project, rt(s), e, t, Me(a), ht(a)),
    { needs: r }
  );
}
function dw(e) {
  const t = wc(e.map(({ layer: o, x: r, y: s, width: a, height: i }) => ({ x: r, y: s, width: a, height: i, rotation: o.transform.rotation ?? 0 }))), n = e.length === 1 ? e[0] : null;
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
function vd(e, t, n, o) {
  if (e.button !== 0 || (e.preventDefault(), !b.document || S.canvas.getBoundingClientRect().width === 0) || b.drag && b.drag.pointerId !== e.pointerId || n === "resize" && !iu()) return;
  br();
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
    version: Me(b.document),
    basis: Lr(at(), t.map(({ layer: a }) => a.id)),
    generation: ++Lf,
    shift: e.shiftKey,
    alt: e.altKey,
    epoch: 0,
    moved: !1,
    pointer: { x: e.clientX, y: e.clientY },
    start: { left: s.left, top: s.top, scale: Xf() },
    free: e.ctrlKey || e.metaKey,
    marks: [],
    turn: 0,
    ...dw(t),
    preserveSelectionScale: n === "resize" && t.length === 1 && t[0]?.layer.type === "text"
  }, !ZT(b.drag)) {
    Pn !== null && nn(), gu(b.drag);
    const a = Jt;
    !b.drag.previewActive && a && a.pending.then(() => {
      b.drag && Jt === a && gu(b.drag);
    });
  }
  try {
    r.setPointerCapture?.(e.pointerId);
  } catch {
    e.isTrusted && rn();
  }
}
function ZT(e) {
  return e.mode !== "move" || !b.document || ya === null || Pn !== Me(b.document) ? !1 : (e.adoptedDelta = ya, e.previewActive = !0, Tc(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0), !0);
}
function Gf(e) {
  return !b.project || !b.document ? null : `${b.project}:${Bn}:${[...e].sort().join(",")}`;
}
function uw() {
  const e = Jt;
  if (Jt = null, !!e) {
    e.baseUrl && !ir.includes(e.baseUrl) && URL.revokeObjectURL(e.baseUrl), e.selectionUrl && !ir.includes(e.selectionUrl) && URL.revokeObjectURL(e.selectionUrl);
    for (const t of e.items ?? []) ir.includes(t.url) || URL.revokeObjectURL(t.url);
  }
}
async function Yf(e) {
  const t = Gf(e);
  if (!t || !b.project || !b.document) return;
  if (Jt?.key === t) return Jt.pending;
  uw();
  const n = b.project, o = Me(b.document), r = Ar(), s = {
    key: t,
    pending: Promise.resolve()
  };
  return Jt = s, s.pending = Promise.all([
    Zi(pr(n, o, r, { exclude: e, encode: "fast" })),
    Zi(pr(n, o, r, { only: e, encode: "fast" }))
  ]).then(([a, i]) => {
    if (Jt !== s) {
      URL.revokeObjectURL(a), URL.revokeObjectURL(i);
      return;
    }
    s.baseUrl = a, s.selectionUrl = i;
  }).catch(() => {
    Jt === s && (Jt = null);
  }), s.pending;
}
function gu(e) {
  if (e.mode === "resize") {
    Nl(e);
    return;
  }
  const t = Jt;
  if (e.previewActive || t?.key !== Gf(e.ids) || !t.baseUrl || !t.selectionUrl) return;
  const n = document.createElement("img");
  n.id = "drag-preview-base", n.className = "drag-preview-image", n.alt = "", n.src = t.baseUrl;
  const o = document.createElement("img");
  o.id = "drag-preview-selection", o.className = "drag-preview-image drag-preview-selection", o.alt = "", o.src = t.selectionUrl, S.overlay.before(n, o), S.canvasImage.classList.add("drag-preview-hidden"), ir = [t.baseUrl, t.selectionUrl], e.previewActive = !0, Tc(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
}
function nn() {
  document.getElementById("drag-preview-base")?.remove(), document.getElementById("drag-preview-selection")?.remove(), document.querySelectorAll("[data-resize-preview-item]").forEach((e) => e.remove()), S.canvasImage.classList.remove("drag-preview-hidden");
  for (const e of ir) URL.revokeObjectURL(e);
  ir = [], Pn = null, ya = null, uw();
}
function Ea(e) {
  return e.handle?.length === 2 && e.origins.length === 1 && e.origins[0]?.layer.type === "image" ? !e.shift : e.shift;
}
function Nc(e) {
  return !e.cancelled && e.generation === Lf && Ye(e) && b.document !== null && e.basis !== null && zs(e.basis, At(b.document));
}
function Na(e) {
  e.capture.hasPointerCapture?.(e.pointerId) && e.capture.releasePointerCapture(e.pointerId);
}
function br() {
  const e = b.drag?.mode === "resize" ? b.drag : Rt;
  e && (e.cancelled = !0, Lf += 1, b.drag === e && (b.drag = null), Rt = null, Na(e), nn(), delete S.canvas.dataset.resizePreview, mt());
}
function rn() {
  const e = b.drag;
  if (!e || e.mode === "resize") return br();
  e.cancelled = !0, b.drag = null, Na(e), e.adoptedDelta ? Tc(e, 0, 0) : nn(), mt();
}
function fw(e, t, n) {
  const o = XE(
    e.bounds,
    e.origins.length === 1 ? e.origins[0].rotation : 0,
    e.handle ?? "se",
    t,
    n,
    { ratio: Ea(e), centre: e.alt },
    e.origins
  ), r = e.measurement;
  return o && r?.height !== void 0 && r.width === o.width && r.epoch === e.epoch && !Ea(e) && (o.y += (o.height - r.height) / 2, o.height = r.height), o && Object.values(o).every(Number.isFinite) ? o : null;
}
function pw(e, t) {
  return e.origins.map((n) => ({ origin: n, next: e.origins.length === 1 ? t : Sy(
    { x: n.absoluteX, y: n.absoluteY, width: n.width, height: n.height },
    e.bounds,
    t,
    !0
  ) }));
}
function QT(e, t) {
  const n = e.origins[0];
  if (e.origins.length !== 1 || n?.layer.type !== "text" || Ea(e) || e.handle !== "e" && e.handle !== "w" || t.width === e.bounds.width || e.measurement?.width === t.width && e.measurement.epoch === e.epoch) return;
  const o = { width: t.width, epoch: e.epoch, pending: Promise.resolve(), height: void 0 };
  e.measurement = o, o.pending = Xm(e.project, n.id, t.width).then((r) => {
    if (!Nc(e) || e.measurement !== o || e.epoch !== o.epoch || Ea(e)) return;
    const s = Math.max(1, Math.ceil(r.height));
    Number.isFinite(s) && (o.height = s, b.drag === e && Pc(e));
  }).catch(() => {
  });
}
function ta(e) {
  (e.previewActive || Pn !== null || document.querySelector(".drag-preview-image")) && nn(), e.previewActive = !1, S.canvas.dataset.resizePreview = "handles-only";
}
function Nl(e) {
  if (!b.document || e.cancelled || !Nc(e)) return;
  const t = e.next, n = JE(b.document, e.ids), o = t ? pw(e, t) : [], r = o.some(({ origin: u, next: p }) => [
    { x: u.absoluteX, y: u.absoluteY, width: u.width, height: u.height },
    p
  ].some((h) => {
    const m = kf({ ...h, rotation: u.rotation });
    return m.x < 0 || m.y < 0 || m.x + m.width > b.document.canvas.width || m.y + m.height > b.document.canvas.height;
  })), s = S.canvasImage.getBoundingClientRect(), a = s.width === b.document.canvas.width && s.height === b.document.canvas.height, i = [...Mn].some((u) => Ye(u.target) && Ya(u));
  if (!t || !n || r || !a || i) {
    ta(e);
    return;
  }
  const c = Jt;
  if (!c || c.key !== Gf(e.ids) || !c.baseUrl) {
    ta(e), Yf(e.ids).then(() => {
      b.drag === e && Nl(e);
    });
    return;
  }
  if (!c.items) {
    ta(e), c.itemsPending ??= (async () => {
      const u = [];
      try {
        for (const p of n) u.push({ id: p.id, url: await Zi(pr(e.project, e.version, Ar(), { only: [p.id], encode: "fast" })) });
        if (Jt !== c) {
          for (const p of u) URL.revokeObjectURL(p.url);
          return;
        }
        c.items = u, b.drag === e && Nl(e);
      } catch {
        for (const p of u) URL.revokeObjectURL(p.url);
      }
    })();
    return;
  }
  const d = c.items.map((u) => {
    const p = o.find(({ origin: h }) => h.id === u.id);
    return ZE(
      p.origin.layer,
      { x: p.origin.absoluteX, y: p.origin.absoluteY, width: p.origin.width, height: p.origin.height },
      p.next
    );
  });
  if (d.some((u) => !u)) {
    ta(e);
    return;
  }
  if (!e.previewActive) {
    const u = document.createElement("img");
    u.id = "drag-preview-base", u.className = "drag-preview-image", u.alt = "", u.src = c.baseUrl, u.style.objectFit = "contain", S.overlay.before(u);
    for (const p of c.items) {
      const h = document.createElement("img");
      h.className = "drag-preview-image drag-preview-selection", h.dataset.resizePreviewItem = p.id, h.alt = "", h.src = p.url, h.style.objectFit = "contain", S.overlay.before(h);
    }
    S.canvasImage.classList.add("drag-preview-hidden"), ir = [c.baseUrl, ...c.items.map((p) => p.url)], e.previewActive = !0;
  }
  for (let u = 0; u < c.items.length; u += 1) {
    const p = document.querySelector(`[data-resize-preview-item="${CSS.escape(c.items[u].id)}"]`), h = d[u];
    p.style.transformOrigin = "0 0", p.style.transform = `matrix(${h[0]},${h[1]},${h[2]},${h[3]},${h[4] * s.width / b.document.canvas.width},${h[5] * s.height / b.document.canvas.height})`;
  }
  S.canvas.dataset.resizePreview = "items";
}
function Pc(e) {
  if (!Nc(e)) {
    Jf(e);
    return;
  }
  const t = fw(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
  if (e.invalid = t === null, e.next = t ?? void 0, !t) {
    ta(e);
    return;
  }
  QT(e, t);
  const n = S.overlay.querySelector(".handle-box");
  n && b.document && (n.style.left = `${t.x / b.document.canvas.width * 100}%`, n.style.top = `${t.y / b.document.canvas.height * 100}%`, n.style.width = `${t.width / b.document.canvas.width * 100}%`, n.style.height = `${t.height / b.document.canvas.height * 100}%`), Nl(e);
}
function Tc(e, t, n) {
  if (e.mode === "resize") {
    Pc(e);
    return;
  }
  if (!b.document || !e.previewActive) return;
  const o = document.getElementById("drag-preview-selection");
  if (!o) return;
  const r = b.document.canvas;
  o.style.transformOrigin = "0 0", e.mode === "move" ? o.style.transform = `translate(${((e.adoptedDelta?.x ?? 0) + t) / r.width * 100}%, ${((e.adoptedDelta?.y ?? 0) + n) / r.height * 100}%)` : (o.style.transformOrigin = `${(e.bounds.x + e.bounds.width / 2) / r.width * 100}% ${(e.bounds.y + e.bounds.height / 2) / r.height * 100}%`, o.style.transform = `rotate(${e.turn}deg)`);
}
function Xf() {
  const e = S.canvas.getBoundingClientRect();
  return b.document && e.width !== 0 ? b.document.canvas.width / e.width : 1;
}
function hw(e) {
  const t = b.drag;
  if (!t) return !1;
  const n = e.type === "keydown";
  if (e.key === "Escape")
    return n && (e.preventDefault(), rn()), !0;
  if (e.key === "Control" || e.key === "Meta") {
    const o = n || e.ctrlKey || e.metaKey;
    return o !== t.free && (t.free = o, Cs(t)), !0;
  }
  return e.key !== "Shift" && e.key !== "Alt" ? !1 : (mw(t, e.key === "Shift" ? n : e.shiftKey, e.key === "Alt" ? n : e.altKey), Cs(t), !0);
}
function mw(e, t, n) {
  e.shift === t && e.alt === n || (e.shift = t, e.alt = n, e.epoch += 1, e.measurement = void 0);
}
function eR() {
  const e = wr(), t = Os(), n = S.canvas.getBoundingClientRect(), o = Xf(), r = Math.floor((e.left + t.left - n.left) * o), s = Math.floor((e.top + t.top - n.top) * o);
  return {
    x: r,
    y: s,
    width: Math.ceil((e.left + e.width - t.right - n.left) * o) - r,
    height: Math.ceil((e.top + e.height - t.bottom - n.top) * o) - s
  };
}
function cm(e) {
  const { snap: t, guides: n, margins: o } = kr();
  if (!b.document || e.free || !t || e.mode === "resize" && e.origins.some(({ rotation: i }) => i % 360 !== 0)) return null;
  const r = _f(b.document), s = eR(), a = `${Bn}:${n}:${o}:${Object.values(s).join()}:${r === b.document.canvas ? "" : JSON.stringify(r.guides)}`;
  return e.snap?.key !== a && (e.snap = { key: a, lines: nb({ canvas: r, layers: Pe(b.document), moving: new Set(e.ids), guides: n, margins: o, view: s }) }), e.snap.lines;
}
function dm({ marks: e, ids: t }) {
  return (n) => {
    if (!e.length) return !0;
    const o = nb({ canvas: n.canvas, layers: Pe(n), moving: new Set(t), guides: !0, margins: !0 });
    return e.every((r) => $N(o, r));
  };
}
function tR(e) {
  if (!b.document || !Ye(e)) return !1;
  const t = ze(Pe(b.document)), n = e.ids.flatMap((o) => {
    const r = t.find(({ layer: u }) => u.id === o), s = r ? Uf(t, r.parent) : null;
    if (!r || !s || !kt(r.layer)) return [];
    const { x: a, y: i, width: c, height: d } = r.layer.transform;
    return [{ layer: r.layer, x: a + s.x, y: i + s.y, width: c, height: d }];
  });
  return n.length !== e.ids.length ? !1 : (Object.assign(e, dw(n)), !0);
}
function Jf(e) {
  const t = e.cancelled || e.basis?.broken || !Ye(e);
  b.drag ? rn() : br(), !t && (wb(), ge(f("status.layersChanged"), "error"));
}
function gw() {
  const e = b.drag ?? Rt;
  if (!(!e || !b.document)) {
    if (!e.basis || !zs(e.basis, At(b.document)) || !tR(e)) {
      Jf(e);
      return;
    }
    if (e.version = Me(b.document), e.snap = void 0, b.drag !== e) return Pc(e);
    !e.previewActive && e.mode !== "resize" && Yf(e.ids).then(() => {
      b.drag === e && gu(e);
    }), e.moved && Cs(e);
  }
}
let Gs = { key: "", nodes: [] };
function vw(e) {
  if (!b.document) return;
  const { canvas: t } = b.document, n = e.map(({ axis: o, at: r }) => `${o}${r}`).join();
  if (!(n === Gs.key && Gs.nodes.every((o) => o.isConnected))) {
    for (const o of Gs.nodes) o.remove();
    Gs = { key: n, nodes: e.map(({ axis: o, at: r }) => {
      const s = document.createElement("div");
      return s.className = `smart-guide ${o}`, s.dataset.position = String(r), s.dataset.paper = j0(t.background) ? "dark" : "light", s.style[o === "vertical" ? "left" : "top"] = Ym(t, { axis: o, position: r }), s;
    }) }, S.overlay.append(...Gs.nodes);
  }
}
function Cs(e, t) {
  if (!b.document || (t && (e.pointer = { x: t.clientX, y: t.clientY }, e.free = t.ctrlKey || t.metaKey, e.mode === "resize" && mw(e, t.shiftKey, t.altKey)), !e.moved && Math.hypot(e.pointer.x - e.startX, e.pointer.y - e.startY) <= LN)) return;
  const n = S.canvas.getBoundingClientRect();
  if (n.width === 0) return;
  e.moved = !0;
  const o = Xf(), { start: r } = e, s = (d, u, p, h) => o === r.scale ? (d - u - (p - h)) * o : (d - p) * o - (u - h) * r.scale;
  let a = s(e.pointer.x, e.startX, n.left, r.left), i = s(e.pointer.y, e.startY, n.top, r.top);
  if (e.marks = [], e.mode === "move")
    ({ dx: a, dy: i, marks: e.marks } = DN(e.box, a, i, cm(e), Ih * o));
  else if (e.mode === "resize") {
    const d = cm(e);
    d && ({ dx: a, dy: i, marks: e.marks } = ON(e.box, e.handle ?? "se", a, i, { ratio: Ea(e), centre: e.alt }, d, Ih * o));
  } else {
    const d = { x: e.bounds.x + e.bounds.width / 2, y: e.bounds.y + e.bounds.height / 2 }, u = { x: (e.startX - r.left) * r.scale - d.x, y: (e.startY - r.top) * r.scale - d.y };
    e.turn = (Math.atan2(u.y + i, u.x + a) - Math.atan2(u.y, u.x)) * 180 / Math.PI;
  }
  if (e.lastDelta = { x: a, y: i }, Tc(e, a, i), e.mode === "resize") {
    if (b.drag !== e) return;
    e.marks = e.next ? zN(e.next, e.marks) : [];
  }
  vw(e.marks);
  const c = S.overlay.querySelector(".handle-box");
  c && (e.mode === "move" ? (c.style.left = `${(e.bounds.x + a) / b.document.canvas.width * 100}%`, c.style.top = `${(e.bounds.y + i) / b.document.canvas.height * 100}%`) : e.mode === "rotate" && (c.style.transform = `rotate(${(e.origins.length === 1 ? e.origins[0].rotation : 0) + e.turn}deg)`));
}
function yw(e) {
  if (!b.document || e.length < 2) return [...e];
  const t = new Map(ze(Pe(b.document)).map(({ layer: n, parent: o }) => [n.id, o]));
  return e.filter((n) => {
    for (let o = t.get(n); o; o = t.get(o)) if (e.includes(o)) return !1;
    return !0;
  });
}
window.addEventListener("pointermove", (e) => {
  b.drag && e.pointerId === b.drag.pointerId && Cs(b.drag, e);
});
window.addEventListener("pointerup", async (e) => {
  const t = b.drag;
  if (!t || e.pointerId !== t.pointerId || (Cs(t, e), b.drag !== t)) return;
  if (vw([]), t.mode === "resize") {
    if (t.lastDelta ??= { x: 0, y: 0 }, Pc(t), b.drag = null, Rt = t, Na(t), await t.measurement?.pending, Rt !== t) return;
    if (!Nc(t)) {
      Jf(t);
      return;
    }
    if (t.invalid) {
      br();
      return;
    }
    const s = fw(t, t.lastDelta.x, t.lastDelta.y);
    if (!s) {
      br();
      return;
    }
    if (s.x === t.bounds.x && s.y === t.bounds.y && s.width === t.bounds.width && s.height === t.bounds.height) {
      Rt = null, nn(), mt();
      return;
    }
    const a = [];
    for (const { origin: i, next: c } of pw(t, s)) {
      const d = c.x - i.absoluteX, u = c.y - i.absoluteY;
      (d !== 0 || u !== 0) && a.push({ op: "move", id: i.id, dx: d, dy: u }), (c.width !== i.width || c.height !== i.height) && a.push({ op: "resize", id: i.id, width: c.width, height: c.height });
    }
    if (Rt = null, !a.length) {
      nn(), mt();
      return;
    }
    Pn = t.previewActive ? t.version + 1 : null, ya = null, await fn("resize selection", a, t, t.basis, dm(t)), delete S.canvas.dataset.resizePreview;
    return;
  }
  b.drag = null, Na(t);
  const { x: n, y: o } = t.lastDelta ?? { x: 0, y: 0 }, r = t.mode === "move" ? n === 0 && o === 0 ? [] : yw(t.ids).map((s) => ({ op: "move", id: s, dx: n, dy: o })) : t.turn ? t.origins.map((s) => ({ op: "rotate", id: s.id, degrees: Math.round((s.rotation + t.turn) * 10) / 10 })) : [];
  if (!r.length) {
    Pn === null && nn();
    return;
  }
  Pn = Me(b.document) + 1, ya = t.mode === "move" ? { x: (t.adoptedDelta?.x ?? 0) + n, y: (t.adoptedDelta?.y ?? 0) + o } : null, fn(t.mode === "move" ? "move selection" : "rotate selection", r, t, t.basis, dm(t));
});
window.addEventListener("pointercancel", (e) => {
  b.drag?.pointerId === e.pointerId && rn();
});
window.addEventListener("lostpointercapture", (e) => {
  b.drag?.pointerId === e.pointerId && rn();
}, !0);
window.addEventListener("blur", rn);
function Es() {
  if (!b.document) return [];
  const e = ze(Pe(b.document));
  return e.flatMap(({ layer: t, parent: n }) => {
    if (!Rn().includes(t.id)) return [];
    const o = Wf(e, n);
    return o ? [{
      layer: t,
      x: t.transform.x + o.x,
      y: t.transform.y + o.y,
      width: t.transform.width,
      height: t.transform.height
    }] : [];
  });
}
function um(e = Es()) {
  if (e.length === 0) return null;
  if (e.length === 1) {
    const t = e[0];
    return { x: t.x, y: t.y, width: t.width, height: t.height };
  }
  return wc(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function bw(e = Es()) {
  return e.length === 0 ? null : wc(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function Zf(e) {
  const t = e.getBoundingClientRect();
  return { left: t.left, top: t.top, width: t.width, height: t.height };
}
function wr() {
  const e = S.stageViewport.getBoundingClientRect();
  return {
    left: e.left + S.stageViewport.clientLeft,
    top: e.top + S.stageViewport.clientTop,
    width: S.stageViewport.clientWidth,
    height: S.stageViewport.clientHeight
  };
}
function nR() {
  const e = wr();
  return { x: e.left + e.width / 2, y: e.top + e.height / 2 };
}
function ww() {
  if (!b.document) return;
  ml.reposition(), S.stageViewport.classList.add("has-canvas"), S.stageViewport.classList.toggle("at-fit", b.zoom === null), S.stage.classList.add("has-canvas");
  const e = Os(), t = Cf(b.document.canvas, b.zoom ?? Ka(e)), n = wr();
  uu = { width: n.width, height: n.height };
  const o = Ry(n, e, Yb, window.devicePixelRatio || 1), r = Ob(o, Db(t));
  Vf = { insets: e, margins: r, pasteboard: o }, bl = t.scale, cr = t, yr = { x: e.left + r.left, y: e.top + r.top }, S.canvas.style.width = `${t.width}px`, S.canvas.style.height = `${t.height}px`, S.canvas.style.margin = `${r.top}px ${r.right}px ${r.bottom}px ${r.left}px`, S.canvas.style.setProperty("--canvas-scale", String(t.scale)), S.stage.style.width = `${e.left + r.left + t.width + r.right + e.right}px`, S.stage.style.height = `${e.top + r.top + t.height + r.bottom + e.bottom}px`, zb(t);
}
function oR() {
  S.stageViewport.classList.remove("has-canvas", "at-fit"), S.stage.classList.remove("has-canvas"), S.stage.style.width = "", S.stage.style.height = "", S.canvas.style.margin = "";
}
let yd = null;
function rR() {
  const e = window.devicePixelRatio || 1;
  if (yd?.density !== e) {
    const t = document.createElement("div");
    t.className = "stage-scroll-probe", t.style.cssText = "position:absolute;top:0;left:0;width:100px;height:100px;overflow:scroll;visibility:hidden;contain:strict", document.body.append(t), yd = { density: e, x: t.offsetWidth - t.clientWidth, y: t.offsetHeight - t.clientHeight }, t.remove();
  }
  return yd;
}
function sR() {
  if (!b.document) return { x: 0, y: 0 };
  const e = Os(), t = Cf(b.document.canvas, b.zoom ?? Ka(e));
  return {
    x: e.left + (S.stageViewport.clientWidth - e.left - e.right - t.width) / 2,
    y: e.top + (S.stageViewport.clientHeight - e.top - e.bottom - t.height) / 2
  };
}
function Qf(e) {
  const t = window.devicePixelRatio || 1, n = (o) => Math.round(o * t) / t;
  S.stageViewport.scrollLeft = n(yr.x - e.x), S.stageViewport.scrollTop = n(yr.y - e.y), ao = { left: S.stageViewport.scrollLeft, top: S.stageViewport.scrollTop }, Ds(!0);
}
function Ja() {
  if (!b.document || !ao) return !1;
  const e = S.stageViewport.scrollLeft, t = S.stageViewport.scrollTop;
  return Math.abs(e - ao.left) < 0.75 && Math.abs(t - ao.top) < 0.75 ? !1 : (ao = { left: e, top: t }, b.pan = { x: yr.x - e, y: yr.y - t }, !0);
}
function ep(e) {
  const t = e === null ? f("canvas.zoomFit") : `${le(Math.round(e * 100))}%`;
  S.zoomValue.textContent !== t && (S.zoomValue.textContent = t);
}
function Ns() {
  b.document && (qn(), Ja(), ww(), Qf(b.pan ?? sR()), ep(b.zoom), S.zoomValue.title = b.zoom === null ? f("canvas.zoomFitPercent", { percent: le(Math.round(Ka() * 100)) }) : f("canvas.zoomResetFit"), Ds());
}
function Rc() {
  !b.document || S.canvas.hidden || (b.zoom === null && (b.pan = null), Ns(), xo());
}
function xw() {
  po !== 0 && window.cancelAnimationFrame(po), po = 0, Mt = null, S.canvas.style.transform = "", S.canvas.classList.remove("camera-moving"), window.clearTimeout(Vo), Vo = 0, Ua.clearWaiting(), oo.clearWaiting(), fu = null, ao = null, Vf = null, cr = null, zt.layout(null), kn();
}
function xo() {
  window.clearTimeout(Vo), Vo = window.setTimeout(() => {
    Vo = 0, qn(), NT(), Ds(), kn();
  }, jT), kn();
}
function Ic() {
  if (!b.document || S.canvas.hidden) return null;
  const e = Mt;
  if (e) {
    if (e.stale) {
      const o = S.canvas.getBoundingClientRect();
      e.left = o.left - e.painted.x, e.top = o.top - e.painted.y, e.view = wr(), e.stale = !1;
    }
    return e;
  }
  const t = Zf(S.canvas);
  if (t.width <= 0 || t.height <= 0) return null;
  const n = Ga();
  return Mt = {
    left: t.left,
    top: t.top,
    width: t.width,
    height: t.height,
    view: wr(),
    from: n,
    zoom: n,
    x: 0,
    y: 0,
    painted: { x: 0, y: 0 },
    zoomed: !1,
    stale: !1
  }, S.canvas.classList.add("camera-moving"), Mt;
}
function jw(e) {
  const t = Vf;
  if (!t || !b.document) return;
  const n = e.zoomed ? Cf(b.document.canvas, e.zoom) : { width: e.width, height: e.height };
  let o = e.view, r = t.margins;
  if (e.zoomed && b.zoom === null) {
    const i = rR();
    o = { ...o, width: Math.max(1, o.width - i.x), height: Math.max(1, o.height - i.y) }, r = Ry(o, t.insets, Yb, window.devicePixelRatio || 1);
  } else e.zoomed && (r = t.pasteboard);
  e.zoomed && "scale" in n && (r = Ob(r, Db(n)));
  const s = c1(o, n, t.insets, r), a = (i, c) => Math.min(c.max, Math.max(c.min, i));
  e.x = a(e.left + e.x, s.left) - e.left, e.y = a(e.top + e.y, s.top) - e.top;
}
function Sw() {
  po === 0 && (po = window.requestAnimationFrame(() => {
    po = 0, aR();
  }));
}
function aR() {
  const e = Mt;
  e && (S.canvas.style.transform = `translate3d(${e.x}px, ${e.y}px, 0) scale(${e.zoom / e.from})`, e.painted = { x: e.x, y: e.y }, e.zoomed && ep(e.zoom), Ds(!0));
}
function iR(e, t, n) {
  const o = Ic();
  o && (kw(o, o.zoom * e, t, n), Sw(), xo());
}
function kw(e, t, n, o) {
  const r = il(t), s = r / e.zoom;
  s !== 1 && (e.x = n - e.left - (n - e.left - e.x) * s, e.y = o - e.top - (o - e.top - e.y) * s, e.zoom = r, e.zoomed = !0), jw(e);
}
function lR(e, t) {
  const n = Ic();
  if (!n) {
    S.stageViewport.scrollLeft -= e, S.stageViewport.scrollTop -= t;
    return;
  }
  (e !== 0 || t !== 0) && hT(), n.x += e, n.y += t, jw(n), Sw(), xo();
}
function qn() {
  const e = Mt;
  e && (e.stale && Ic(), Mt = null, po !== 0 && window.cancelAnimationFrame(po), po = 0, S.canvas.style.transform = "", S.canvas.classList.remove("camera-moving"), b.document && (e.zoomed && (b.zoom = e.zoom), b.pan = {
    x: e.left + e.x - e.view.left,
    y: e.top + e.y - e.view.top
  }, ww(), Qf(b.pan), ep(b.zoom), S.zoomValue.title = b.zoom === null ? f("canvas.zoomFitPercent", { percent: le(Math.round(Ka() * 100)) }) : f("canvas.zoomResetFit"), kn()));
}
function Fs(e, t = nR()) {
  if (!b.document) return;
  if (qn(), e === null) {
    b.zoom = null, b.pan = null, Ns(), xo();
    return;
  }
  const n = Ic();
  n ? (kw(n, e, t.x, t.y), n.zoomed = !0, n.zoom = il(n.zoom), qn()) : (b.zoom = il(e), Ns()), xo();
}
function xr(e) {
  const t = at();
  if (!b.document || !t) return;
  const n = ze(Pe(b.document)), o = n.find(({ layer: y }) => y.id === e), r = o?.layer;
  if (r?.type !== "text" || !kt(r)) return;
  const s = Wf(n, o?.parent ?? null), a = Lr(t);
  if (!s || !a) return;
  S.overlay.querySelector(".inline-text-editor")?.remove();
  const i = cR(t, r.id), c = ki.get(i), d = c !== void 0 && c.from !== r.text, u = document.createElement("textarea");
  u.className = "inline-text-editor", u.value = c?.text ?? r.text, u.setAttribute("aria-label", f("canvas.editText")), u.dataset.i18nAttr = "aria-label:canvas.editText", u.style.left = `${(r.transform.x + s.x) / b.document.canvas.width * 100}%`, u.style.top = `${(r.transform.y + s.y) / b.document.canvas.height * 100}%`, u.style.width = `${r.transform.width / b.document.canvas.width * 100}%`, u.style.height = `${r.transform.height / b.document.canvas.height * 100}%`, u.style.transformOrigin = "center", u.style.transform = `rotate(${r.transform.rotation ?? 0}deg)`, u.style.fontFamily = r.fontFamily, u.style.fontSize = `max(12px, calc(${r.fontSize}px * var(--canvas-scale, 1)))`, u.style.lineHeight = String(r.lineHeight ?? 1.2), u.style.textAlign = r.align ?? "left", u.style.color = nT(r.color) ?? "#000000", S.overlay.append(u);
  const p = document.createElement("p");
  d && (p.id = "text-draft-warning", p.className = "inline-text-warning", p.setAttribute("role", "alert"), p.dataset.i18n = "status.textDraftOld", p.textContent = f("status.textDraftOld"), p.style.left = u.style.left, p.style.top = u.style.top, u.setAttribute("aria-describedby", p.id), S.overlay.append(p));
  const h = b;
  h.editingText = { id: r.id, original: r.text }, un.add(a), u.focus(), u.select();
  let m = !1;
  const v = (y) => {
    if (m) return;
    m = !0;
    const x = u.value;
    if (u.remove(), p.remove(), h.editingText = null, Pl = null, un.delete(a), y === "leave" && d && x !== r.text) {
      ki.set(i, { text: x, from: c.from }), ge(f("status.textKept"), "error"), mt();
      return;
    }
    if (ki.delete(i), y === "discard" || x === r.text) return mt();
    ye("edit text", { op: "update", id: r.id, text: x }, (w) => {
      const C = b.document && Ye(t) ? b.document : null, j = C && ze(Pe(C)).find((k) => k.layer.id === r.id)?.layer;
      if (!(j?.type === "text" && j.text === x)) {
        if (C && !j) {
          ge(f("status.textLayerGone", { text: x }), "error");
          return;
        }
        ki.set(i, { text: x, from: r.text }), j?.type === "text" && !b.drag && !Rt && !b.editingText && !Ct.size && xr(j.id), b.editingText?.id !== r.id ? ge(f("status.textKept"), "error") : w instanceof Ce && w.code === "versionConflict" && ge(f("status.textKeptOpen"), "error");
      }
    }, t, a);
  };
  Pl = () => v("leave"), u.addEventListener("keydown", (y) => {
    y.key === "Escape" ? (y.preventDefault(), v("discard")) : y.key === "Enter" && (y.ctrlKey || y.metaKey) && (y.preventDefault(), v("save"));
  }), u.addEventListener("blur", () => v("leave"));
}
let Pl = null;
const ki = /* @__PURE__ */ new Map(), cR = (e, t) => `${e.project}
${e.document}
${t}`;
function Za(e) {
  let t = Aa() ? Kt.get("popover") : void 0;
  const n = b.document;
  if (t && !(n && Ye(t.target) && ze(Pe(n)).some(({ layer: r }) => t.ids.includes(r.id))) && (Qm(!1), t = void 0), !t) return nl(() => fm(e, null));
  const o = Ho;
  Ho = t;
  try {
    nl(() => fm(jt(), t));
  } finally {
    Ho = o;
  }
}
function fm(e, t) {
  for (const s of bd) s();
  bd = [];
  const n = Es(), o = um(n);
  if (!o || e.length === 0) return;
  const r = [
    ["X", o.x, "x"],
    ["Y", o.y, "y"],
    ["W", o.width, "width"],
    ["H", o.height, "height"],
    ["°", e.length === 1 ? e[0]?.transform.rotation ?? 0 : 0, "rotation"]
  ];
  for (const [s, a, i] of r) {
    const c = qt(S.positionFields, {
      id: `position-${i}`,
      label: s,
      type: "number",
      scrub: i === "width" || i === "height" ? { min: 1 } : {},
      value: String(Math.round(a * 10) / 10),
      className: "position-field-input",
      disabled: e.some((u) => !kt(u)) || i === "rotation" && e.length > 1,
      onCommit: (u) => {
        const p = Number(u);
        Number.isFinite(p) && !wo(t, () => d(p)) && st();
      }
    }), d = (u) => {
      const p = Es(), h = um(p), m = jt();
      if (!h) return;
      const v = i === "rotation" ? m[0]?.transform.rotation ?? 0 : h[i];
      if (Math.round(v * 10) / 10 !== u)
        if (i === "x" || i === "y") {
          const y = i === "x" ? u - h.x : 0, x = i === "y" ? u - h.y : 0;
          fn("position selection", m.map((w) => ({ op: "move", id: w.id, dx: y, dy: x })));
        } else if (i === "rotation" && m[0])
          ye("rotate layer", { op: "rotate", id: m[0].id, degrees: u });
        else {
          if (i === "width" && m.length === 1 && m[0]?.type === "text") {
            const { id: w, transform: { height: C } } = m[0], j = Math.max(1, u);
            gr("resize text box", async (k, E) => {
              const M = await Xm(k.project, w, u).then((L) => Math.max(1, Math.ceil(L.height)), () => C);
              return Zm(
                k.project,
                rt(k),
                "resize text box",
                [{ op: "resize", id: w, width: j, height: M }],
                Me(E),
                ht(E)
              );
            });
            return;
          }
          const y = {
            ...h,
            width: i === "width" ? Math.max(1, u) : h.width,
            height: i === "height" ? Math.max(1, u) : h.height
          }, x = [];
          for (const w of p) {
            const C = p.length === 1 ? {
              x: w.x,
              y: w.y,
              width: i === "width" ? y.width : w.width,
              height: i === "height" ? y.height : w.height
            } : Sy(w, h, y), j = C.x - w.x, k = C.y - w.y;
            (j || k) && x.push({ op: "move", id: w.layer.id, dx: j, dy: k }), x.push({
              op: "resize",
              id: w.layer.id,
              width: C.width,
              height: C.height
            });
          }
          fn("resize selection", x);
        }
    };
    bd.push(c);
  }
}
let bd = [];
function jo(e) {
  const t = e ?? !Aa();
  if (Qm(t), !t) return;
  bo("popover"), Za(jt());
  const o = S.inspector.querySelector(".position-button")?.getBoundingClientRect(), r = S.inspector.getBoundingClientRect().left + 8, s = S.structure.getBoundingClientRect().left, a = (o?.right ?? r + 320) - 320;
  S.positionPopover.style.left = `${Math.max(r, Math.min(s - 332, a))}px`, S.positionPopover.style.top = `${Math.min(window.innerHeight - 520, (o?.bottom ?? 100) + 8)}px`, S.positionPopover.querySelector("[data-canvas-anchor]")?.focus();
}
const Cw = "assemblash-layer-clipboard-v1";
function Tl() {
  if (!b.project || !b.document || Rn().length === 0) return !1;
  const e = ze(Pe(b.document)), t = new Set(Rn()), n = e.filter(({ layer: o, parent: r }) => t.has(o.id) && (!r || !t.has(r))).map(({ layer: o }) => structuredClone(o));
  return sessionStorage.setItem(Cw, JSON.stringify({ project: b.project, layers: n })), ge(Be("editor.copiedLayers", n.length)), n.length > 0;
}
function Ew() {
  if (!b.project) return null;
  try {
    const e = JSON.parse(sessionStorage.getItem(Cw) ?? "null");
    return e?.project === b.project && Array.isArray(e.layers) ? e.layers : null;
  } catch {
    return null;
  }
}
function Nw() {
  const e = Ew();
  if (!e || !b.project) {
    ge(f("editor.nothingToPaste"), "error");
    return;
  }
  fn("paste layers", [{
    op: "insertLayerTree",
    sourceProject: b.project,
    layers: e,
    position: { at: "root" },
    offsetX: 20,
    offsetY: 20
  }]);
}
function Rl(e = "delete selection") {
  const t = jt();
  t.length === 0 || t.some((n) => !kt(n)) || fn(e, t.map((n) => ({ op: "delete", id: n.id })));
}
function Ci(e) {
  const t = Rn()[0];
  if (!b.document || !t || Rn().length !== 1) return;
  const n = (o) => {
    const r = ze(Pe(o)), s = r.find(({ layer: p }) => p.id === t);
    if (!s || !kt(s.layer)) return null;
    const a = s.parent ? r.find(({ layer: p }) => p.id === s.parent)?.layer : null, i = a?.type === "group" ? a.children ?? [] : Pe(o), c = i.findIndex((p) => p.id === t), d = i.length - 1, u = { front: d, forward: Math.min(d, c + 1), backward: Math.max(0, c - 1), back: 0 }[e];
    return u === c ? null : { op: "reorder", id: t, to: s.parent ? { at: "in", parent: s.parent, index: u } : { at: "root", index: u } };
  };
  !Mn.size && !n(b.document) || ye(`send ${e}`, n);
}
function Pa(e, t) {
  Wt.open(Mc(jt(), bo("menu")), e, t);
}
function Mc(e, t) {
  const n = e.length > 0 && e.every(kt), o = e.length === 1 ? e[0] : null, r = [], s = (c, d, u, p = !1, h) => {
    r.push({ kind: "item", key: c, icon: d, disabled: p, run: () => {
      wo(t, u, h);
    } });
  }, a = () => {
    r.push({ kind: "separator" });
  };
  o?.type === "text" && (s("context.editText", "ph-pencil-simple", () => xr(o.id), !n, "layers"), a()), s("context.cut", "ph-scissors", () => {
    Tl() && Rl("cut layers");
  }, !n), s("context.copy", "ph-copy", () => {
    Tl();
  }, e.length === 0, "layers"), s("context.paste", "ph-clipboard-text", Nw, !Ew(), "page"), s("context.duplicate", "ph-copy-simple", () => {
    fn("duplicate", e.map((c) => ({ op: "duplicate", id: c.id })));
  }, !n), s("context.delete", "ph-trash", () => Rl(), !n), a(), s("context.bringFront", "ph-arrow-line-up", () => Ci("front"), !o || !n), s("context.bringForward", "ph-arrow-up", () => Ci("forward"), !o || !n), s("context.sendBackward", "ph-arrow-down", () => Ci("backward"), !o || !n), s("context.sendBack", "ph-arrow-line-down", () => Ci("back"), !o || !n), a(), s("context.group", "ph-stack", () => {
    ye("group", { op: "group", ids: e.map((c) => c.id) });
  }, e.length < 2 || !n), s("context.ungroup", "ph-stack-minus", () => {
    o && ye("ungroup", { op: "ungroup", id: o.id });
  }, o?.type !== "group" || !n);
  const i = e.length > 0 && e.every((c) => c.locked);
  return s(i ? "context.unlock" : "context.lock", i ? "ph-lock-open" : "ph-lock", () => {
    const c = e.filter((d) => !!d.locked === i).map((d) => ({ op: "setLocked", id: d.id, locked: !i }));
    o && c[0] ? ye(i ? "unlock layer" : "lock layer", c[0]) : c.length && fn(i ? "unlock layers" : "lock layers", c);
  }, !e.length || e.some((c) => bs(c, !0) !== null)), s(o?.visible === !1 ? "context.show" : "context.hide", o?.visible === !1 ? "ph-eye" : "ph-eye-slash", () => {
    o && ye(o.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: o.id, visible: o.visible === !1 });
  }, !o || !n), s("context.rename", "ph-pencil-simple", () => {
    if (!o) return;
    Zo("layers");
    const c = S.layers.querySelector(`[data-id="${CSS.escape(o.id)}"]`);
    c && (c.focus(), c.dispatchEvent(new KeyboardEvent("keydown", { key: "F2", bubbles: !0 })));
  }, !o || !n, "layers"), a(), s("context.alignLeft", "ph-align-left-simple", () => qr("left"), !n), s("context.alignHorizontalCenters", "ph-align-center-horizontal", () => qr("centerHorizontal"), !n), s("context.alignRight", "ph-align-right-simple", () => qr("right"), !n), s("context.alignTop", "ph-align-top-simple", () => qr("top"), !n), s("context.alignVerticalMiddles", "ph-align-center-vertical", () => qr("centerVertical"), !n), s("context.alignBottom", "ph-align-bottom-simple", () => qr("bottom"), !n), s("context.distributeHorizontally", "ph-columns", () => {
    ye("distribute horizontally", { op: "distribute", ids: e.map((c) => c.id), axis: "horizontal" });
  }, !n || e.length < 3), s("context.distributeVertically", "ph-rows", () => {
    ye("distribute vertically", { op: "distribute", ids: e.map((c) => c.id), axis: "vertical" });
  }, !n || e.length < 3), r;
}
function qr(e) {
  if (!b.document) return;
  const t = jt(), n = t.map((a) => a.id);
  if (t.length !== 1) {
    ye("align selection", { op: "align", ids: n, edge: e });
    return;
  }
  const o = bw(Es());
  if (!o) return;
  let r = 0, s = 0;
  e === "left" && (r = -o.x), e === "centerHorizontal" && (r = b.document.canvas.width / 2 - (o.x + o.width / 2)), e === "right" && (r = b.document.canvas.width - (o.x + o.width)), e === "top" && (s = -o.y), e === "centerVertical" && (s = b.document.canvas.height / 2 - (o.y + o.height / 2)), e === "bottom" && (s = b.document.canvas.height - (o.y + o.height)), (r !== 0 || s !== 0) && ye("align layer to canvas", { op: "move", id: t[0].id, dx: r, dy: s });
}
function Il(e) {
  rn(), We("open", () => ti(e), "read");
}
const Qa = /* @__PURE__ */ new Map();
let Pw = [];
function Ac(e) {
  return e.record.state.document?.name ?? Qa.get(e.id) ?? e.id;
}
const Tw = Z("project-tabs-root"), ur = new gb(Tw, () => !Ct.active && kb()), dR = IN({
  images: ur,
  activate: (e) => {
    ce.active?.id !== e && (rn(), We("switch tab", () => ti(e), "read"));
  },
  close: (e) => {
    rn(), We("close tab", () => fR(e));
  },
  move: (e, t) => {
    ce.move(e, t) && (gn(), mo());
  }
}, Tw);
function gn() {
  dR.setTabs(ce.all.map((e) => ({
    id: e.id,
    name: Ac(e),
    active: e === ce.active,
    changed: e.changed,
    group: e.group,
    revision: e.record.state.document ? e.record.thumbnailRevision : null
  }))), S.home.setAttribute("aria-pressed", String(ce.active === null));
}
async function uR(e) {
  const n = (await M0(e)).pages.map((s) => s.project), o = jN(n, ce.all.map((s) => s.id));
  if (o.kind === "empty") {
    ge(f("pageSets.empty", { set: e }), "error");
    return;
  }
  if (o.kind === "tooMany") {
    ge(f("pageSets.tooMany", { set: e, count: o.count, max: o.max }), "error");
    return;
  }
  const r = [];
  try {
    for (const s of o.toOpen) r.push([s, await zu(s, Er(s))]);
  } catch (s) {
    for (const [a] of r) await Gm(a).catch(() => !1);
    throw s;
  }
  ei();
  for (const [s, a] of r) {
    const { entry: i } = ce.open(s, () => Mf(s));
    i.record.state.document = a, i.record.thumbnailRevision++;
  }
  ce.arrange(o.order), ce.setGroup(e, o.pages), await Ps(ce.find(o.pages[0])), mo(), ge(f("pageSets.opened", { set: e, count: o.pages.length }));
}
let vu = Promise.resolve();
function Rw(e) {
  e.layerQuery = ba, e.historySnapshot = Cn, e.activeDock = gs, e.addSection = S.addPanel.classList.contains("collapsed") ? null : Ra, e.templateDraft = vo.draft(), e.templateOpen = e.addSection === "add-template-section" && S.openTemplates.hidden, Dt?.keep();
}
Fn.configure({
  status: Of,
  discard: eb,
  canSave: vN,
  failedWrites: () => ou,
  async save(e, t) {
    const n = await Ct.outcome("save tabs", async () => {
      if (ou !== t || b.drag || Rt || b.editingText || document.querySelector("[data-scrubbing], [data-unapplied-paint]") || [...ms.values()].some((s) => s.pending))
        throw new Error("unfinished edit");
      qn(), Ja(), ce.active && Rw(ce.active.record);
      const o = Iw();
      await vu, await Um(o);
      const r = Pf(await Dm());
      if (r.active !== o.active || JSON.stringify(r.projects) !== JSON.stringify(o.projects))
        throw new Error("the workspace did not confirm the open tabs");
      gN({
        identity: e,
        active: o.active,
        home: !ce.active,
        runs: [...ms.values()],
        tabs: ce.all.map(({ id: s, changed: a, group: i, record: c }) => {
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
            pageCanvases: [...c.canvasDrafts].filter(([v]) => v !== m),
            template: h ? { ...h, values: [...h.values] } : void 0
          };
        })
      });
    }, { background: !0 });
    if (n.status !== "applied") throw n.error;
  }
});
function Iw() {
  const e = ce.serialize();
  return e.active === null && on !== null && ce.has(on) && (e.active = on), e;
}
function mo() {
  const e = Iw();
  vu = vu.then(() => Um(e)).catch((t) => {
    console.error("could not save the open tabs", t);
  });
}
function ei() {
  so.close(), PR(), Pl?.();
  const e = ce.active;
  if (!e) return;
  const t = e.record;
  rn(), yo.cancel(), qn(), Ja(), xw(), Rw(t), b.drag = null, Wt.close(), jo(!1), nn(), Mw(), Bi++, du++, pu++, Ro.clear();
}
function Mw() {
  xl(null), Hi = null, delete S.canvasImage.dataset.previewName, wl = null, ho = null, xs();
}
function fr(e) {
  e?.id !== b.project && ro.close(), ce.activate(e?.id ?? null), e && ($u(e.id), Tn.snapshot().visible && (Tn.hide(), Ra === "add-fonts-section" && Wn()), S.canvasEmpty.hidden = !0), on = null;
  const t = e?.record;
  if (b = t?.state ?? If(null), Wd(null), ab(b.document), qm(b.project, b.document), ba = t?.layerQuery ?? "", Cn = t?.historySnapshot ?? null, gs = t?.activeDock ?? "layers", t && !pm) {
    pm = !0;
    const n = Xs("view");
    if ((n === "history" || n === "activity" || n === "properties") && (gs = n), !pn()) {
      const o = Xs("drawer");
      o === "closed" ? t.addSection = null : o && Ta.some(([r]) => r === o) && (t.addSection = o);
    }
    S.structure.classList.toggle("dock-closed", Xs("dock") === "closed"), S.dockToggle.setAttribute("aria-expanded", String($c())), bu = Xs("panels") === "hidden";
  }
  if ($r(), Jo.setCurrentProject(e?.id ?? null), t && t.addSection !== void 0) {
    if (t.addSection === null) Wn();
    else if (t.addSection !== Ra || S.addPanel.classList.contains("collapsed")) {
      const n = Ta.find(([o]) => o === t.addSection);
      n && _s(n[0], n[2]);
    }
  }
  gn();
}
async function ti(e) {
  const t = ce.active, n = on;
  if (e && !ce.has(e) && !rp()) return;
  if (t && t.id === e) {
    b.selection = [], nn(), await yu();
    return;
  }
  if (ei(), e === null) {
    fr(null), as(), mo();
    return;
  }
  const o = ce.find(e);
  if (o) {
    await Ps(o), mo();
    return;
  }
  const { entry: r } = ce.open(e, () => Mf(e));
  try {
    fr(r), await yu();
  } catch (s) {
    throw ce.close(r.id), fr(null), on = n, t && ce.has(t.id) ? await Ps(t).catch(() => as()) : as(), s;
  }
  gn(), mo();
}
async function Ps(e) {
  fr(e);
  const t = e.record;
  if (!b.document) {
    await yu(t.templateDraft);
    return;
  }
  try {
    await Et();
  } catch (n) {
    throw Mr(b.document), n;
  }
  await vo.projectChanged(t.templateDraft), t.addSection === "add-template-section" && Dc(t.templateOpen), Lc(), gn(), ge(f("projects.opened", { name: Ac(e) }));
}
async function fR(e) {
  const t = ce.find(e);
  if (!t) return;
  const n = Ac(t), o = ce.active === t;
  o && ei();
  const { next: r } = ce.close(e);
  on === e && (on = ce.all[0]?.id ?? null), ur.forget(e), gn();
  const s = Du(e);
  o && await Jb(), await s, Ff(e), await Gm(e), o && (r ? await Ps(r) : (fr(null), as())), mo(), ge(f("tabs.closed", { name: n }));
}
async function pR(e) {
  const t = ce.find(e);
  if (!t) return;
  const n = ce.active === t;
  n && ei();
  const { next: o } = ce.close(e);
  on === e && (on = ce.all[0]?.id ?? null), ur.forget(e), Du(e), Ff(e), Bl(e, null), n && (o ? await Ps(o) : (fr(null), as())), gn(), mo();
}
async function hR(e, t, n) {
  const o = n ? { projects: n.tabs.map((s) => s.id), active: n.active } : Pf(t);
  for (const s of o.projects)
    if (!(ce.has(s) || e && e.size <= Ao && !e.has(s)))
      try {
        const a = await zu(s, await jc(s));
        $a(s, rt({ project: s, document: a.id }));
        const { entry: i } = ce.open(s, () => Mf(s));
        i.record.state.document = a;
        const c = n?.tabs.find((d) => d.id === s && d.document === a.id);
        if (c && n) {
          i.changed = c.changed, i.group = c.group, i.record.state.selection = c.selection, i.record.state.pan = c.pan, i.record.state.zoom = c.zoom === null ? null : il(c.zoom), i.record.layerQuery = c.layerQuery, i.record.activeDock = c.activeDock, i.record.addSection = c.addSection, i.record.templateOpen = c.templateOpen, i.record.canvasDrafts = new Map(c.pageCanvases ?? []), c.canvas && i.record.canvasDrafts.set(a.id, c.canvas), c.template && (i.record.templateDraft = { ...c.template, values: new Map(c.template.values) });
          for (const d of n.runs)
            d.capture?.project !== s || d.capture.document !== a.id || !Array.isArray(d.rows) || (d.rows = d.rows.map((u) => ({ ...u, key: eu().key })), ms.set(xc(d.capture), d));
        }
      } catch (a) {
        console.error(`could not restore the tab of ${s}`, a);
      }
  if (ce.size === 0) return;
  const r = ce.find(o.active) ?? ce.all[0];
  try {
    await Ps(r);
  } catch (s) {
    Ft("open", s);
  }
  gn(), mo();
}
function Lc() {
  S.renameProject.disabled = !b.project, S.duplicateProject.disabled = !b.project, S.deleteProject.disabled = !b.project, S.reload.disabled = !b.project;
}
async function yu(e = null) {
  try {
    await Et();
  } catch (t) {
    const n = t instanceof Ce ? t.details : null, o = n && typeof n.pid == "number" ? n.pid : null;
    if (!(t instanceof Ce) || t.code !== "projectLocked" || o === null || !b.project)
      throw t;
    const r = Qa.get(b.project) ?? b.project;
    if (!window.confirm(f("projects.recoverLockConfirm", { pid: o, tab: r }))) throw t;
    await g0(b.project, o), await Et(), ge(f("projects.recovered"));
  }
  if (await vo.projectChanged(e), Lc(), gn(), ge(f("projects.opened", { name: b.document?.name ?? b.project ?? "" })), b.project)
    try {
      const t = await v0(b.project);
      if (t.reclaimedLock) {
        const { pid: n, host: o } = t.reclaimedLock;
        ge(
          f("projects.reclaimedLock", { pid: n, host: o })
        );
      }
    } catch (t) {
      console.error("could not check for an automatically reclaimed lock", t);
    }
}
S.reload.addEventListener("click", () => {
  We("reload", async () => {
    await Et(), ge(f("projects.refreshed"));
  }, "read");
});
S.newProject.addEventListener("click", () => {
  Jo.setOpen(!1), Tb.open();
});
let on = null;
async function Aw() {
  const e = ce.active;
  e && (ei(), fr(null), on = e.id, as());
}
function tp() {
  if (!ce.active) {
    S.canvasEmpty.scrollTop = 0;
    return;
  }
  rn(), We("home", Aw, "read");
}
S.home.addEventListener("click", tp);
Z("home-logo").addEventListener("click", tp);
S.agents.addEventListener("click", () => {
  au.open();
});
const Ta = [
  ["add-text-section", "toolbar.textButton", S.addText],
  ["add-shape-section", "toolbar.elementsButton", S.addShape],
  ["add-upload-section", "toolbar.uploadsButton", S.addImage],
  ["add-template-section", "toolbar.templatesButton", S.templatesToggle],
  ["add-fonts-section", "toolbar.fontsButton", S.addFonts]
];
function Lw(e) {
  for (const t of [S.selectTool, S.addText, S.addShape, S.addImage, S.templatesToggle, S.addFonts]) {
    const n = t === e;
    t.classList.toggle("active", n), t.setAttribute("aria-pressed", String(n));
  }
}
let Ra = "add-text-section", pm = !1, bu = !1;
function pn() {
  return window.matchMedia("(max-width: 900px)").matches;
}
function $c() {
  return pn() ? S.structure.classList.contains("mobile-open") : !S.structure.classList.contains("dock-closed");
}
function Kn(e) {
  e && Yo(!1, !1), pn() ? S.structure.classList.toggle("mobile-open", e) : (S.structure.classList.toggle("dock-closed", !e), b.project && Rs("dock", e ? "open" : "closed")), S.dockToggle.setAttribute("aria-expanded", String($c()));
}
function rs() {
  return S.workspace.classList.contains("panels-hidden");
}
function Yo(e, t = !0) {
  if (e === rs() || e && S.canvas.hidden) return;
  const n = document.activeElement, o = S.templatesPanel, r = n instanceof HTMLElement && [S.addPanel, S.structure, S.inspector, document.getElementById("selection-tools-root"), S.selectTool.closest(".toolrail"), S.positionPopover, o].some((s) => s?.contains(n));
  S.workspace.classList.toggle("panels-hidden", e), b.project && Rs("panels", e ? "hidden" : "shown"), t0(e), e && (jo(!1), o.classList.contains("open") && (vo.setOpen(!1), S.openTemplates.hidden = !1), r && (S.canvas.hidden ? S.panelsToggle.getClientRects().length > 0 ? S.panelsToggle : S.home : S.canvas).focus()), t && ge(e ? f("panels.hiddenStatus", { keys: Fm("panels.toggle") }) : f("panels.shownStatus"));
}
let ia = null;
function _s(e = "add-text-section", t = S.addText) {
  Yo(!1, !1), Ra = e, b.project && !pn() && Rs("drawer", e), ys.setVisible(e === "add-fonts-section");
  const n = document.activeElement;
  n instanceof HTMLButtonElement && !S.addPanel.contains(n) ? ia = n : (S.addPanel.classList.contains("collapsed") || !ia) && (ia = t), S.addPanel.classList.remove("collapsed"), pn() && Kn(!1);
  const o = Ta.find(([r]) => r === e)?.[1] ?? "toolbar.textButton";
  S.addPanelTitle.dataset.i18n = o, S.addPanelTitle.textContent = f(o);
  for (const [r] of Ta) {
    const s = document.getElementById(r);
    s && (s.hidden = r !== e);
  }
  Dc(e === "add-template-section"), S.addPanel.scrollTop = 0, Lw(t);
}
function Dc(e = !0) {
  const t = e && vo.isVisible();
  vo.setOpen(t), S.openTemplates.hidden = t;
}
function Wn() {
  b.project && !pn() && Rs("drawer", "closed"), ys.setVisible(!1), S.addPanel.classList.add("collapsed"), Lw(S.selectTool);
}
function mR() {
  const e = ia;
  Wn(), ia = null, e && e.isConnected && e.getClientRects().length > 0 ? e.focus() : S.canvas.hidden || S.canvas.focus();
}
S.addPanelClose.addEventListener("click", Wn);
S.addText.addEventListener("click", () => _s("add-text-section", S.addText));
S.addShape.addEventListener("click", () => _s("add-shape-section", S.addShape));
S.addImage.addEventListener("click", () => _s("add-upload-section", S.addImage));
S.templatesToggle.addEventListener("click", () => _s("add-template-section", S.templatesToggle));
S.addFonts.addEventListener("click", () => {
  We("fonts", () => jr(), "read");
});
async function jr(e = !1) {
  _s("add-fonts-section", S.addFonts), await ys.reload(), e && ys.focusInstall();
}
async function gR(e) {
  try {
    return ((await Pm()).packs.mono ?? []).find((n) => e.includes(n));
  } catch {
    return;
  }
}
class np extends Error {
}
async function vR(e) {
  const t = at();
  t && await Xa(`add ${e}`, ks(t, []), (n, o) => yR(e, n, o), {
    done: ({ created: n }) => {
      const o = { plain: "text.plain", heading: "text.heading", subheading: "text.subheading", body: "text.body", caption: "text.caption" }[e];
      ge(f("editor.addedText", { preset: f(o) }));
      const [r] = n ?? [];
      r && b.selection.join() === r && xr(r);
    },
    // Text needs a font, and this is a browser: sending somebody to a command
    // line for the one thing the page just refused to do is the defect, not
    // the fix. The panel that installs fonts opens instead, on the button,
    // where the full explanation of the install is written.
    onRefusal: (n) => {
      n instanceof np && jr(!0).catch((o) => Ft("fonts", o));
    }
  });
}
async function yR(e, t, n) {
  const o = await A0(), r = (e === "caption" ? await gR(o) : void 0) ?? o[0];
  if (!r) throw new np();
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
  return Cr(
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
    Me(n),
    !1,
    ht(n)
  );
}
async function bR(e, t, n) {
  const o = {
    rect: { width: 320, height: 240 },
    ellipse: { width: 320, height: 240 },
    line: { width: 400, height: 24 }
  }[e], r = {
    x: Math.round((n.canvas.width - o.width) / 2),
    y: Math.round((n.canvas.height - o.height) / 2),
    width: o.width,
    height: o.height
  }, s = e === "line" ? { stroke: { color: jb, width: Sb } } : { fill: Af }, a = e === "rect" ? { kind: "rect", cornerRadius: 0 } : { kind: e };
  return Cr(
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
    Me(n),
    !1,
    ht(n)
  );
}
async function wR(e, t, n) {
  const s = {
    x: Math.round((n.canvas.width - 320) / 2),
    y: Math.round((n.canvas.height - 240) / 2),
    width: 320,
    height: 240
  };
  return Cr(
    t.project,
    rt(t),
    {
      op: "create",
      position: { at: "root" },
      transform: s,
      type: "shape",
      shape: { kind: "path", d: e },
      fill: Af
    },
    Me(n),
    !1,
    ht(n)
  );
}
S.addPanel.addEventListener("click", (e) => {
  const t = e.target, o = t.closest("[data-text-preset]")?.dataset.textPreset, r = at();
  o && vR(o);
  const s = t.closest("[data-shape]")?.dataset.shape;
  if (s === "rect" || s === "ellipse" || s === "line") {
    const a = { rect: "shapes.rectangle", ellipse: "shapes.ellipse", line: "shapes.line" }[s];
    gr(
      `add ${s}`,
      (i, c) => bR(s, i, c),
      r,
      () => ge(f("editor.addedShape", { kind: f(a) }))
    );
  }
  s === "path" && r && qa("editor.addPathTitle", "editor.pathDataLabel", "editor.addPathButton", (a) => {
    gr("add path", (i, c) => wR(a, i, c), r, () => ge(f("editor.addedPath")));
  });
});
S.undo.addEventListener("click", () => $w("undo"));
S.redo.addEventListener("click", () => $w("redo"));
let hm = !1;
window.addEventListener("click", (e) => {
  const t = e.target instanceof Element && e.target.closest("[data-once]") !== null;
  e.detail <= 1 ? hm = t : (t || hm) && (e.preventDefault(), e.stopImmediatePropagation());
}, !0);
function $w(e) {
  if (ro.isOpen() || !b.project) return;
  const t = Ct.lastWrite, n = ro.count(), o = [...Vi].filter((a) => a.project === b.project).at(-1), r = o && o.direction !== e ? o : null, s = { project: b.project, direction: e, done: !1 };
  Vi.add(s), gl(), Ir(e, async (a) => {
    t?.failed || ro.count() !== n || r && !r.done || (await xR(a, e), s.done = ro.count() === n);
  }, !0, !0).finally(() => {
    Vi.delete(s), gl();
  });
}
async function xR(e, t) {
  const n = Ut.get(e);
  for (let o = 0; o < 2; o++) {
    const r = n?.next(t);
    if (r && "take" in r)
      try {
        return await Ow(e, t, r.take);
      } catch (a) {
        if (!Dw(a)) throw a;
      }
    const s = await wu(e);
    if (!n?.find(s)) return xu(e, t, s);
  }
  xu(e, t, await wu(e));
}
function Dw(e) {
  return e instanceof Ce && e.code === "historyStepChanged";
}
async function wu(e) {
  const t = await L0(e);
  if (!t || t.undoStep === void 0) throw new Ce("editorTooOld", "no steps", null);
  return t;
}
function xu(e, t, n, o = !1) {
  if (b.project !== e) return;
  const r = t === "undo" ? n.undoStep : n.redoStep;
  if (!r) {
    Ut.get(e)?.none(t), ge(f(t === "undo" ? "steps.nothingToUndo" : "steps.nothingToRedo"));
    return;
  }
  const s = n.pages.findIndex((a) => a.pageId === r.pageId);
  $f.close(), ro.ask({
    direction: t,
    project: e,
    changed: o,
    transaction: r.transaction,
    text: () => ({
      change: T1(r),
      page: r.pageId === void 0 ? f("steps.pageList") : s < 0 ? f("steps.otherPage") : f("pages.pageName", { index: s + 1 }),
      by: Ut.get(e)?.isOwn(r.transaction) ? f("activity.you") : R1(r)
    }),
    confirm: () => {
      Ir(t, async (a) => {
        if (a === e)
          try {
            await Ow(e, t, r.transaction);
          } catch (i) {
            if (!Dw(i)) throw i;
            xu(e, t, await wu(e), !0);
          }
      }, !0, !0);
    }
  }), We("follow", () => Et(), "background");
}
async function Ow(e, t, n) {
  const o = Bo(), r = vr(), s = b.document && At(b.document), a = await $0(e, t, n);
  if (await jc(e), b.project !== e) return;
  const i = ot.get(e)?.root, c = i && r ? D0(i, o, Bo(), r, a.pageId ?? null) : null;
  if (c?.list) {
    Hb(e, o, Bo()), await Et(c.page), ge(f(t === "undo" ? "status.undoPagesDone" : "status.redoPagesDone"));
    return;
  }
  if (ge(f(t === "undo" ? "status.undoDone" : "status.redoDone", { version: a.version })), c && c.page !== r) await kc(c.page);
  else {
    const d = s && a.version === Me(s) + (t === "undo" ? -1 : 1);
    await hu(d ? s : null, a, () => Et());
  }
}
S.exportButton.addEventListener("click", () => so.open());
O0((e, t) => ju(
  e,
  e.type === "image/svg+xml" || e.name.toLowerCase().endsWith(".svg") ? "svg" : "image",
  void 0,
  t || void 0
), at);
z0(jR);
function jR(e) {
  gr(
    "add asset",
    (t, n) => zw(t, n, e, ht(n)),
    void 0,
    (t) => ge(f("uploads.addedVersion", { name: Q0(e), version: t.version }))
  );
}
function zw(e, t, n, o, r = n.mediaType === "image/svg+xml", s) {
  const { width: a, height: i } = YE(n, t.canvas), c = {
    x: Math.round(s?.x ?? (t.canvas.width - a) / 2),
    y: Math.round(s?.y ?? (t.canvas.height - i) / 2),
    width: a,
    height: i
  };
  return Cr(e.project, rt(e), {
    op: "create",
    position: { at: "root" },
    transform: c,
    asset: n.id,
    ...r ? { type: "svg" } : { type: "image", fit: "contain" }
  }, Me(t), !1, o);
}
async function Fw(e, t, n) {
  const { asset: o, version: r, previousRevision: s, revision: a } = await Ru(e.project, rt(e), n);
  if (!s || !a) throw new Ce("editorTooOld", "no revision", null);
  if (r !== Me(t) || s !== ht(t)) throw new Ce("versionConflict", "edit not made", null);
  return { asset: o, revision: a };
}
function _w(e, t, n, o, r) {
  return new Promise((s, a) => {
    const i = () => !!(n && b.document && Ye(t) && !zs(n, At(b.document)));
    let c = n ? null : ks(t, []);
    if (n && !wo(n, () => {
      c = ks(t, []);
    })) return a(new Error(f(i() ? "status.dialogOld" : b.project === t.project ? "status.editNotSentPage" : "status.editNotSent")));
    Xa(e, c, o, {
      done: r,
      silent: !0,
      onRefusal: (d) => a(new Error(i() ? f("status.dialogOld") : d instanceof Ce ? d.code === "malformedRequest" ? d.message : Ls(d) : d instanceof _l ? Nb(d) : String(d)))
    }).then((d) => {
      d && s();
    });
  });
}
Z("open-generated").addEventListener("click", () => {
  const e = at();
  if (!e) {
    ge(f("generated.needsProject"), "error");
    return;
  }
  Cb.insert((t) => _w("insert generated layer", e, null, async (n, o) => {
    const r = await F0(n.project, rt(n), t, Me(o), ht(o));
    return { ...r, created: [r.layer] };
  }, (n) => ge(f("generated.addedVersion", { version: n.version }))));
});
function ju(e, t, n, o = at()) {
  e && gr(t === "svg" ? "add vector" : "add image", async (r, s) => {
    S.uploadFeedback.textContent = f("uploads.uploading", { name: e.name });
    const { asset: a, revision: i } = await Fw(r, s, e);
    return zw(r, s, a, i, a.mediaType === "image/svg+xml" || t === "svg", n);
  }, o, (r) => {
    ge(f("uploads.addedVersion", { name: e.name, version: r.version }));
  }).then((r) => {
    S.uploadFeedback.textContent = f(r ? "uploads.added" : "uploads.failed", { name: e.name });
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
    ju(t, t.type === "image/svg+xml" ? "svg" : "image");
    return;
  }
  const o = {
    x: (e.clientX - n.left) / n.width * b.document.canvas.width - 150,
    y: (e.clientY - n.top) / n.height * b.document.canvas.height - 100
  };
  ju(t, t.type === "image/svg+xml" ? "svg" : "image", o);
});
function Zo(e) {
  gs = e, b.project && Rs("view", e), _t();
}
S.historyShortcut.addEventListener("click", () => Zo("history"));
S.dockToggle.addEventListener("click", () => {
  const e = !$c();
  Kn(e), e && (pn() && Wn(), S.layersTab.focus());
});
S.selectTool.addEventListener("click", () => {
  b.document && (Wn(), vo.setOpen(!1), pn() && Kn(!1), S.canvas.focus());
});
S.positionClose.addEventListener("click", () => jo(!1));
S.positionPopover.addEventListener("click", (e) => {
  const t = Kt.get("popover");
  !t || !e.target.closest("[data-canvas-anchor], [data-layout]") || wo(t, () => SR(e)) || Za(jt());
});
function SR(e) {
  const t = e.target.closest(
    "[data-canvas-anchor], [data-layout]"
  ), n = t?.dataset.canvasAnchor;
  if (n && !t.disabled && Rn().length > 0 && b.document) {
    const a = Es(), i = bw(a);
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
    for (const m of jt())
      u.push({ op: "move", id: m.id, dx: p - i.x, dy: h - i.y });
    jo(!1), JT(`place layer ${t.title.toLowerCase()}`, u);
    return;
  }
  const o = t?.dataset.layout;
  if (!o || t.disabled || Rn().length === 0) return;
  const r = [...Rn()];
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
  s && (jo(!1), ye("arrange layers", s));
}
document.addEventListener("pointerdown", (e) => {
  const t = e.target;
  Aa() && !S.positionPopover.contains(t) && !S.inspector.contains(t) && jo(!1), Wt.isOpen() && !S.contextMenu.contains(t) && Wt.close();
});
S.openTemplates.addEventListener("click", () => {
  if (!vo.isVisible()) {
    ge(f("editor.noSlotsHint")), Wn(), Zo("properties"), Kn(!0);
    return;
  }
  Dc(!0), S.templatesPanel.scrollIntoView({ block: "nearest" });
});
S.templatesClose.addEventListener("click", () => Dc(!1));
S.zoomOut.addEventListener("click", () => Fs(Ga() / 1.2));
S.zoomIn.addEventListener("click", () => Fs(Ga() * 1.2));
S.zoomValue.addEventListener("click", () => Fs(null));
S.zoom100.addEventListener("click", () => Fs(1));
S.zoomFit.addEventListener("click", () => Fs(null));
S.panelsToggle.addEventListener("click", () => Yo(!rs()));
S.editCanvas.addEventListener("click", () => {
  Wt.close(), b.selection = [], _t(), mt(), st(), Zo("properties"), Yo(!1, !1), Kn(!0);
});
function Bw(e) {
  if (!(e.ctrlKey || e.metaKey) || (e.preventDefault(), b.drag || yo.active || S.overlay.querySelector(".selection-marquee"))) return;
  const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? e.deltaY * 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? e.deltaY * S.stageViewport.clientHeight : e.deltaY, n = Math.exp(-t * Math.log(1.1) / 100);
  iR(n, e.clientX, e.clientY);
}
S.stageViewport.addEventListener("wheel", Bw, { passive: !1 });
Z("rulers").addEventListener("wheel", (e) => {
  if (e.ctrlKey || e.metaKey) Bw(e);
  else {
    const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? S.stageViewport.clientHeight : 1, [n, o] = e.shiftKey && e.deltaX === 0 ? [e.deltaY, 0] : [e.deltaX, e.deltaY];
    S.stageViewport.scrollBy(n * t, o * t);
  }
}, { passive: !1 });
S.stageViewport.addEventListener("scroll", () => {
  !b.document || S.canvas.hidden || !Ja() || (Mt && (Mt.stale = !0), xo(), Mt || Ds(!0));
}, { passive: !0 });
function Vw() {
  S.structure.classList.remove("mobile-open"), pn() && (ys.setVisible(!1), S.addPanel.classList.add("collapsed")), S.dockToggle.setAttribute("aria-expanded", String($c()));
}
const kR = new MutationObserver(Rc);
for (const e of [S.workspace, S.addPanel, S.structure])
  kR.observe(e, { attributes: !0, attributeFilter: ["class"] });
const wd = S.statusChromeRoot.querySelector(".notice-stack");
wd && new ResizeObserver(() => {
  const e = wd.offsetHeight;
  S.workspace.style.setProperty("--notice-height", `${e}px`), S.workspace.toggleAttribute("data-notice", e > 0), Rc();
}).observe(wd);
window.addEventListener("resize", () => {
  Rc(), Vw();
});
const CR = new ResizeObserver(Rc);
CR.observe(S.stageViewport);
Vw();
let Ts = !1, Zr = null, op = !1, Hw = !1, ss = null;
window.addEventListener("keydown", (e) => {
  ["Shift", "Control", "Alt", "Meta"].includes(e.key) || (op = !0);
}, { capture: !0 });
window.addEventListener("pointerdown", () => {
  op = !1;
}, { capture: !0 });
window.addEventListener("focusin", () => {
  Hw = op;
}, { capture: !0 });
S.stageViewport.addEventListener("pointermove", (e) => {
  e.pointerType !== "touch" && (ss = { x: e.clientX, y: e.clientY });
}, { passive: !0 });
S.stageViewport.addEventListener("pointerleave", () => {
  ss = null;
});
S.canvas.addEventListener("blur", () => {
  delete S.canvas.dataset.pointerFocus;
});
function ER() {
  if (!ss) return !1;
  const e = document.elementFromPoint(ss.x, ss.y);
  return e !== null && S.stageViewport.contains(e);
}
function NR(e) {
  e.pointerType !== "touch" && (ss = { x: e.clientX, y: e.clientY }), !(!b.document || S.canvas.hidden) && (Ml(e.target) || (S.canvas.dataset.pointerFocus = "", document.activeElement !== S.canvas && S.canvas.focus({ preventScroll: !0 })));
}
window.addEventListener("keyup", (e) => {
  hw(e) || e.code === "Space" && (Ts && e.preventDefault(), Ts = !1, S.stageViewport.classList.remove("pan-ready"));
});
window.addEventListener("blur", () => {
  Ts = !1, S.stageViewport.classList.remove("pan-ready"), Zr?.();
});
S.stageViewport.addEventListener("pointerdown", (e) => {
  if (NR(e), e.button !== 1 && !(Ts && e.button === 0)) {
    qn();
    return;
  }
  e.preventDefault(), e.stopPropagation(), Zr?.();
  let t = { x: e.clientX, y: e.clientY };
  S.stageViewport.classList.add("panning");
  const n = (s) => {
    s.pointerId === e.pointerId && (lR(s.clientX - t.x, s.clientY - t.y), t = { x: s.clientX, y: s.clientY });
  }, o = () => {
    window.removeEventListener("pointermove", n), window.removeEventListener("pointerup", r), window.removeEventListener("pointercancel", r), window.removeEventListener("blur", o), S.stageViewport.classList.remove("panning"), Zr === o && (Zr = null), Mt && (qn(), xo());
  }, r = (s) => {
    if (s.pointerId !== e.pointerId || (o(), e.button !== 0 || s.type !== "pointerup")) return;
    const a = (i) => {
      i.preventDefault(), i.stopPropagation();
    };
    window.addEventListener("click", a, { capture: !0, once: !0 }), window.setTimeout(() => window.removeEventListener("click", a, { capture: !0 }), 0);
  };
  Zr = o, window.addEventListener("pointermove", n), window.addEventListener("pointerup", r), window.addEventListener("pointercancel", r), window.addEventListener("blur", o, { once: !0 });
}, { capture: !0 });
const PR = QE(
  S.stage,
  S.overlay,
  () => !!(b.document && !b.drag && !Rt && !yo.active && !b.editingText && !Ts && !Zr && !Wt.isOpen() && !Aa()),
  (e, t) => {
    !e.length && !b.selection.length || (b.selection = t ? [.../* @__PURE__ */ new Set([...b.selection, ...e])] : e, _t(), st(), mt());
  }
), TR = 'button, a[href], summary, [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="tab"], [role="treeitem"]', qw = 'dialog, [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]';
function RR() {
  return document.activeElement && document.activeElement !== document.body ? !1 : [...document.querySelectorAll('[role="dialog"][aria-modal="true"], #project-menu')].some((e) => e.getClientRects().length > 0);
}
function IR(e) {
  if (!b.document || S.canvas.hidden || b.editingText || xt.isOpen() || Wt.isOpen()) return !1;
  const t = e instanceof Element ? e : null;
  return !t || t === document.body || t === document.documentElement ? !0 : Ml(t) || t.closest(qw) ? !1 : t === S.canvas || !Hw && ER() ? !0 : S.stageViewport.contains(t) && !t.closest(TR);
}
function Ml(e) {
  const t = e;
  return t ? t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable : !1;
}
function Ww() {
  if (b.drag || Rt || b.editingText || xt.isOpen() || lr.isOpen()) return;
  const e = [], t = (a, i, c, d = "commands.actions", u) => {
    const p = Lm.find((h) => h.label === a);
    e.push({
      id: a,
      label: f(a),
      group: f(d),
      icon: i,
      run: c,
      keywords: u,
      hint: p ? Fm(p.id) : void 0
    });
  };
  t("projects.newButton", "ph-plus", () => S.newProject.click()), t("settings.openButton", "ph-gear-six", () => S.settings.click()), t("shortcuts.title", "ph-keyboard", lr.shortcuts), t("agents.dialogTitle", "ph-plugs-connected", () => S.agents.click()), t("fonts.openTools", "ph-text-aa", () => {
    We("fonts", () => jr(), "read");
  });
  const n = b.document;
  if (n) {
    t("home.button", "ph-house", tp), t("export.openButton", "ph-export", () => S.exportButton.click()), t("projects.reloadButton", "ph-arrows-clockwise", () => S.reload.click()), S.undo.disabled || t("history.undo", "ph-arrow-counter-clockwise", () => S.undo.click()), S.redo.disabled || t("history.redo", "ph-arrow-clockwise", () => S.redo.click()), t("shortcuts.panelsToggle", "ph-sidebar", () => S.panelsToggle.click());
    const a = `guide ${f("guides.section")}`;
    t("editor.canvasSizeBackground", "ph-frame-corners", () => S.editCanvas.click(), void 0, a), t("guides.add", "ph-line-segments", () => {
      S.editCanvas.click();
      const i = document.querySelector("#guide-new-position");
      i?.focus(), i?.scrollIntoView({ block: "center" });
    }, void 0, a), t("layouts.open", "ph-columns", $f.open, void 0, `${a} grid columns layout ${f("layouts.words")}`);
    for (const { name: i, label: c, icon: d } of _0)
      t(c, d, () => zl(i), "view.menu", i === "guides" ? a : void 0);
    for (const [i, c] of [
      ["properties", "properties.tab"],
      ["layers", "layers.tab"],
      ["history", "history.tab"],
      ["activity", "activity.tab"]
    ])
      t(c, "ph-sidebar-simple", () => {
        pn() && Wn(), Kn(!0), Zo(i);
      });
    for (const [, i, c] of Ta)
      c !== S.addFonts && t(i, "ph-plus", () => c.click());
    for (const i of Mc(jt(), bo("palette")))
      i.kind === "item" && !i.disabled && t(i.key, i.icon, i.run, "editor.selectionTools");
    t("canvas.zoomFitButton", "ph-corners-out", () => S.zoomFit.click(), "canvas.zoomLabel");
    for (const i of [25, 50, 100, 200, 400, 800])
      e.push({
        id: `zoom-${i}`,
        group: f("canvas.zoomLabel"),
        label: `${i}%`,
        icon: "ph-magnifying-glass",
        run: () => Fs(i / 100)
      });
  }
  for (const a of ce.all)
    e.push({
      id: `tab-${a.id}`,
      group: f("commands.open"),
      label: Ac(a),
      icon: "ph-tabs",
      keywords: a.id,
      run: () => {
        a !== ce.active && Il(a.id);
      }
    });
  for (const a of Pw) {
    const i = a.name || a.id;
    ce.has(a.id) || e.push({
      id: `project-${a.id}`,
      group: f("projects.recentLabel"),
      label: i,
      keywords: a.id,
      icon: "ph-folder-open",
      run: () => Il(a.id)
    }), a.isTemplate && e.push({
      id: `template-${a.id}`,
      group: f("home.useTemplate"),
      label: i,
      keywords: a.id,
      icon: "ph-copy",
      run: () => sp(a.id, i)
    });
  }
  if (n)
    for (const [a, { layer: i }] of ze(Pe(n)).entries())
      e.push({
        id: `layer-${i.id}`,
        group: f("layers.tab"),
        icon: "ph-stack",
        label: Jw(i, a),
        keywords: i.type === "text" ? i.text.slice(0, 160) : i.type,
        run: () => {
          b.document?.id === n.id && ip(i.id);
        }
      });
  const o = zf(), r = o?.type === "text" && kt(o), s = Kt.get("palette") ?? null;
  for (const a of Do.families)
    e.push({
      id: `font-${a}`,
      group: f(r ? "commands.font" : "commands.browseFont"),
      label: a,
      icon: "ph-text-aa",
      run: () => {
        r ? o.fontFamily !== a && wo(s, () => {
          ye("change font", { op: "update", id: o.id, fontFamily: a });
        }) : We("fonts", async () => {
          await jr();
          const i = document.querySelector(`#font-list [data-family="${CSS.escape(a)}"]`);
          i && (i.tabIndex = -1, i.focus());
        }, "read");
      }
    });
  Wt.close(), jo(!1), lr.open(e);
}
Z("command-palette").addEventListener("click", Ww);
window.addEventListener("keydown", (e) => {
  if (lr.isOpen() || Fn.busy() || e.isComposing || e.defaultPrevented) return;
  if (yo.active) {
    e.preventDefault(), e.key === "Escape" && yo.cancel();
    return;
  }
  if (b.drag) {
    hw(e) || e.preventDefault();
    return;
  }
  if (e.key !== "Escape" && RR()) return;
  const t = (h) => jp(h, e).length > 0, n = e.target instanceof Element && e.target.closest(qw);
  if (!n && !xt.isOpen() && !b.editingText && !b.drag && !Rt && (t("commands") || t("shortcuts") && !Ml(e.target))) {
    e.preventDefault(), t("commands") ? Ww() : lr.shortcuts();
    return;
  }
  if (!b.project && e.key !== "Escape" || n && !xt.isOpen() && !Wt.isOpen()) return;
  if (e.key === "Escape" && Rt) {
    e.preventDefault(), br();
    return;
  }
  const o = jp("panels.toggle", e);
  if (o.includes("global")) {
    e.preventDefault(), Yo(!rs());
    return;
  }
  const s = e.target instanceof HTMLElement && e.target.matches("select, input[type=checkbox], input[type=radio]") && pa(e.target, Ca()) !== null && !e.target.closest("form, .slot-row") || Cc(e.target) && e.target !== Je, a = (t("undo") || t("redo")) && e.target instanceof Element && (s || e.target.matches("[data-untouched]"));
  if (e.key === "Escape" && s && S.structure.contains(e.target) && !S.canvas.hidden) {
    e.preventDefault(), S.canvas.focus({ preventScroll: !0 });
    return;
  }
  if (Ml(e.target) && !a || LT.isGone() && e.key !== "Escape" && !t("undo") && !t("redo")) return;
  if (o.includes("canvas") && e.target === S.canvas && !S.canvas.hidden && !b.editingText && !xt.isOpen() && !Wt.isOpen() && !S.templatesPanel.classList.contains("open") && !(document.activeElement instanceof Element && document.activeElement.closest("[data-resize-handle], .rotation-handle"))) {
    e.preventDefault(), Yo(!rs());
    return;
  }
  if (e.target instanceof Element && e.target.closest("button[data-text-align]") && (e.key === "Enter" || e.code === "Space")) return;
  if (e.code === "Space") {
    if (!IR(e.target)) return;
    Ts = !0, S.stageViewport.classList.add("pan-ready"), e.preventDefault();
    return;
  }
  if (t("rulers")) {
    if (S.canvas.hidden) return;
    e.preventDefault(), zl("rulers");
    return;
  }
  if (t("undo") || t("redo")) {
    e.preventDefault(), (e.shiftKey ? S.redo : S.undo).click();
    return;
  }
  if (t("copy")) {
    e.preventDefault(), Tl();
    return;
  }
  if (t("cut")) {
    e.preventDefault(), jt().every(kt) && Tl() && Rl("cut layers");
    return;
  }
  if (t("paste")) {
    e.preventDefault(), Nw();
    return;
  }
  if (t("duplicate")) {
    e.preventDefault();
    const h = jt();
    h.length && h.every(kt) && fn("duplicate", h.map((m) => ({ op: "duplicate", id: m.id })));
    return;
  }
  if (t("group") || t("ungroup")) {
    e.preventDefault();
    const h = jt();
    if (e.shiftKey) {
      const m = h.length === 1 && h[0]?.type === "group" ? h[0] : null;
      m && ye("ungroup", { op: "ungroup", id: m.id });
    } else h.length > 1 && h.every(kt) && ye("group", { op: "group", ids: h.map((m) => m.id) });
    return;
  }
  if (t("context")) {
    e.preventDefault();
    const h = S.canvas.getBoundingClientRect();
    Pa(h.left + h.width / 2, h.top + h.height / 2);
    return;
  }
  if (e.key === "Escape") {
    if (Wt.isOpen()) {
      Wt.close(), S.canvas.focus();
      return;
    }
    if (xt.isOpen()) {
      xt.close();
      return;
    }
    if (!S.addPanel.classList.contains("collapsed") && !rs()) {
      e.preventDefault(), mR();
      return;
    }
    b.selection = [], Wt.close(), jo(!1), _t(), mt(), st();
    return;
  }
  const i = zf(), c = jt();
  if (t("edit") && i?.type === "text" && kt(i)) {
    e.preventDefault(), xr(i.id);
    return;
  }
  if (c.length === 0 || c.some((h) => !kt(h))) return;
  if (t("delete")) {
    e.preventDefault(), Rl();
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
    const h = yw(c.map((v) => v.id)), m = at();
    fn("nudge selection", h.map((v) => ({ op: "move", id: v, dx: p[0], dy: p[1] })), m, Lr(m, h));
  }
});
function as() {
  rn(), Yo(!1, !1), Lu(null), S.canvas.hidden = !0, S.canvasControlsRoot.hidden = !0, S.canvasHints.hidden = !0, xw(), oR(), Mw(), Ra === "add-fonts-section" && Wn(), vo.setOpen(!1), S.canvasEmpty.hidden = !1, Tn.show(), Lc(), Xr(S.undo, !1), Xr(S.redo, !1), S.version.textContent = "–", _t(), mt(), st();
}
function rp() {
  return ce.size < hs ? !0 : (ge(f("home.tabLimit", { max: hs }), "error"), !1);
}
async function Uw(e) {
  try {
    return await Oc(e), !0;
  } catch (t) {
    const n = t instanceof Ce ? Ls(t) : String(t);
    return ge(f("home.createdClosed", { id: e, error: n }), "error"), Tn.refresh(), !1;
  }
}
async function Kw(e, t) {
  try {
    await Promise.all([sa.pause(e), ur.pause(e), Du(e), Jb()]);
    const n = await t();
    return sa.forget(e), ur.forget(e), Tn.forget(e), Qa.delete(e), n;
  } catch (n) {
    throw $u(e), sa.resume(e), ur.resume(e), n;
  }
}
function Gw(e, t) {
  qa("projects.renameTitle", "common.name", "projects.rename", (n) => {
    We("rename project", async () => {
      const o = await Kw(e, () => B0(e, n));
      ge(f("projects.renamed", { oldName: t ?? e, newName: n }));
      const r = ce.find(e);
      r && ce.rename(e, o.project) && (r.record.state.project = o.project, yT(e, o.project), Ff(e), Bl(e, null), on === e && (on = o.project), $u(o.project), mo()), await Oc(), r && ce.active === r && (Jo.setCurrentProject(o.project), await Et()), gn();
    });
  });
}
let xd = null;
function sp(e, t) {
  xd?.stop();
  const n = xd = Ct.watchEdits(e);
  qa("projects.duplicateTitle", "common.name", "projects.duplicate", (o) => {
    xd = null, We("copy project", async () => {
      if (n.refused) throw new Df(f("projects.notDuplicated", { reason: Pb(n.refused.error) }));
      if (!rp()) return;
      const r = await V0(e, o);
      await Uw(r.id) && ge(f("projects.duplicated", { name: t ?? e, newName: r.id }));
    }).finally(n.stop);
  });
}
function Yw(e, t) {
  const n = t && t !== e ? `${t} (${e})` : e, o = f("projects.deleteConfirm", { name: n });
  window.confirm(o) && We("delete project", async () => {
    await Kw(e, () => H0(e)), await pR(e), ge(f("projects.deleted", { name: n })), await Oc();
  });
}
S.renameProject.addEventListener("click", () => {
  const e = b.project;
  e && (xt.isOpen() && xt.close(), Gw(e, b.document?.name ?? null));
});
S.duplicateProject.addEventListener("click", () => {
  const e = b.project;
  e && (xt.isOpen() && xt.close(), sp(e, b.document?.name ?? null));
});
S.deleteProject.addEventListener("click", () => {
  const e = b.project;
  e && (xt.isOpen() && xt.close(), Yw(e, b.document?.name ?? null));
});
function Al(e = Ao + 1) {
  return Fl("", e, { sort: "modified" });
}
async function Xw() {
  try {
    Jo.setPageSets(await y0());
  } catch (e) {
    console.error("could not read the page sets", e);
  }
}
async function Oc(e, t = !1) {
  e && (S.search.value = "");
  const n = S.search.value.trim(), o = await (n ? Fl(n) : Al());
  ap(o.projects, n, o.unreadable), t || (Xw(), e ? await ti(e) : await Tn.refresh(n ? void 0 : o));
}
function ap(e, t, n = []) {
  Zw = Rf({ projects: [...e], unreadable: [...n] }), t || (Pw = e);
  for (const o of e) o.name && Qa.set(o.id, o.name);
  Jo.setProjects(e, t, b.project, n);
}
let Ll = [], io = [], ni = !1, Wi = 0, Ui = !1;
function Jw(e, t) {
  if (e.name) return e.name;
  const n = Iu(e), o = n === "rect" ? "shapes.rectangle" : n === "ellipse" ? "shapes.ellipse" : n === "path" ? "shapes.path" : n === "line" ? "shapes.line" : e.type === "text" ? "toolbar.textButton" : "editor.layerGeneric";
  return `${f(o)} ${le(t + 1)}`;
}
function mm(e) {
  const t = /* @__PURE__ */ new Map();
  for (const [n, { layer: o }] of ze(Pe(e)).entries())
    t.set(o.id, Jw(o, n));
  return t;
}
function $r() {
  const e = b.document, t = /* @__PURE__ */ new Map();
  function n(o) {
    const r = ce.find(o.project)?.record.state.document;
    if (!(!r || r.id !== o.documentId))
      return t.has(r) || t.set(r, mm(r)), t.get(r);
  }
  u0({
    agents: Ll,
    polling: ni,
    workspace: XC(io, Qa, e ? void 0 : n),
    project: e && b.project ? JC(io, b.project, e.id, Cn, mm(e)) : []
  });
}
function Su(e) {
  Ll = e, Pd(e.length);
}
async function gm(e) {
  return b.project !== e.project && await ti(e.project), b.project !== e.project ? !1 : !b.document || b.document.id !== e.documentId ? (ge(f("activity.layerMissing"), "error"), !1) : !0;
}
function ip(e) {
  const t = b.document && Hm(b.document, e);
  if (!t) {
    ge(f("activity.layerMissing"), "error");
    return;
  }
  b.selection = [e], mt(), st(), _t(), pn() && Kn(!1), qn();
  const n = Ga(), o = Os();
  b.pan = {
    x: (S.stageViewport.clientWidth + o.left - o.right) / 2 - (t.x + t.width / 2) * n,
    y: (S.stageViewport.clientHeight + o.top - o.bottom) / 2 - (t.y + t.height / 2) * n
  }, Qf(b.pan), xo(), S.canvas.focus({ preventScroll: !0 });
}
function MR(e) {
  Ir("show page", async (t) => {
    if ((b.document?.id !== e.pageId || ht(b.document) !== e.revision) && await kc(e.pageId), t !== e.project || b.project !== e.project || b.document?.id !== e.pageId || e.layerId !== null && !Hm(b.document, e.layerId)) {
      ge(f("activity.layerMissing"), "error");
      return;
    }
    if (e.layerId !== null) ip(e.layerId);
    else if (e.canvas) {
      S.editCanvas.click();
      const n = () => document.querySelector("#canvas-margins-top");
      for (let o = 0; o < 60 && !n()?.getClientRects().length; o += 1)
        await new Promise((r) => requestAnimationFrame(r));
      n()?.focus(), n()?.scrollIntoView({ block: "center" });
    } else S.canvas.focus({ preventScroll: !0 });
    ge(f("export.reviewReturn"));
  }, !1);
}
Yx({
  open() {
    if (!b.project) {
      W0();
      return;
    }
    pn() && Wn(), Kn(!0), Zo("activity"), document.getElementById("activity-tab")?.focus();
  },
  focus(e) {
    We("focus layer", async () => {
      !e.canFocus || !e.layerId || !await gm(e) || ip(e.layerId);
    }, "read");
  },
  undo(e) {
    We("undo agent step", async () => {
      if (e.canUndo) {
        if (!await gm(e)) throw new Df(Ed() === "error" ? Nd() : f("activity.layerMissing"));
        try {
          const t = await q0(e.project, e.transaction, e.version);
          ge(f("status.undoDone", { version: t.version }));
        } catch (t) {
          throw t instanceof Ce && (t.code === "agentStepChanged" || t.code === "versionConflict") ? (await Et(), lp(), new Ce("agentStepChanged", "step not undone", null)) : t;
        }
        await Et();
      }
    }, "write", e.project);
  }
});
async function lp() {
  const e = ++Wi, t = io, n = Ll;
  try {
    const o = await U0();
    if (e !== Wi || o.type !== "snapshot") return;
    n === Ll && Su(o.agents);
    const r = io;
    io = YC(o.activity, t, r);
    for (const { id: s, record: a } of ce.all) {
      const i = io.find((c) => c.project === s && c.documentId === a.state.document?.id);
      i && !r.some((c) => c.transaction === i.transaction && c.project === s) && lo(!1, { project: s, documentId: i.documentId, edit: i });
    }
    $r();
  } catch {
    e === Wi && ni && Qw();
  }
}
function AR(e) {
  switch (e.type) {
    case "agents":
      Su(e.agents), Y0(e.agents);
      return;
    case "snapshot":
      Wi++, Su(e.agents), io = e.activity.slice().reverse(), lo(Ui), Ui && (aa(), so.changed(null)), Ui = !0;
      break;
    case "project": {
      const t = e.activity;
      io = GC(io, t), so.changed(t.project);
      const n = b.project === t.project && qo();
      if (lo(!1, { project: t.project, documentId: t.documentId, edit: t }), t.project === b.project && b.document && t.documentId !== b.document.id && aa(), n) return;
      break;
    }
    case "assets":
      lo(!1, e), so.changed(e.project, !0);
      break;
    case "workspace":
      aa(), so.changed(null), lp(), lo(!0);
      return;
  }
  $r();
}
let Zw = "", vm = !0;
async function Qw() {
  if (vm)
    try {
      const { count: e } = await K0();
      (!Ui || ni) && Pd(e);
    } catch (e) {
      e instanceof Ce && e.code.startsWith("http4") && (vm = !1, Pd(null));
    }
}
let Je = null;
function LR(e) {
  return e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || e instanceof HTMLElement && e.isContentEditable;
}
document.addEventListener("input", (e) => {
  e.target === S.search || e.target instanceof Node && S.canvasEmpty.contains(e.target) || LR(e.target) && (Je = e.target);
}, !0);
document.addEventListener("change", (e) => {
  e.target === Je && !(Cc(Je) && Je.matches("textarea, input:not([type=checkbox], [type=radio], [type=range])")) && (Je = null);
}, !0);
document.addEventListener("focusout", (e) => {
  e.target === Je && (Je = null);
}, !0);
window.addEventListener("keydown", (e) => {
  e.key !== "Enter" || e.isComposing || e.target !== Je || !Cc(Je) || Je instanceof HTMLTextAreaElement && !(e.ctrlKey || e.metaKey) || (Je = null);
}, !0);
function $R() {
  return Je !== document.activeElement && (Je = null), document.activeElement?.closest("[data-draft]") ? !0 : Je instanceof HTMLInputElement && Je.type === "number" && Dt?.form.contains(Je) || Je instanceof Element && Je.closest("#guides-panel") ? !1 : Je !== null;
}
function ex() {
  return document.visibilityState === "visible" && !Fn.busy() && !lr.isOpen() && !document.querySelector("[data-scrubbing]") && !b.drag && !Rt && !Mt && !b.editingText && !$R() && wa() && !document.body.classList.contains("stopped");
}
function qo() {
  return !su && ex();
}
const Qt = /* @__PURE__ */ new Map();
let oi = !1, ku = 0, Cu, Eu = !1, Ys = 0;
function lo(e, t) {
  if (wa()) {
    if (e)
      for (const { id: n, record: o } of ce.all) {
        const r = o.state.document;
        r && !Qt.has(n) && Qt.set(n, { project: n, documentId: r.id });
      }
    t && ce.has(t.project) && Qt.set(t.project, t), (!t || t.project !== b.project) && (oi = !0, ku++), zc();
  }
}
function zc(e = 0) {
  Eu || document.visibilityState !== "visible" || !wa() || !oi && !Qt.size || (window.clearTimeout(Cu), !e && qo() ? zR() : Cu = window.setTimeout(() => zc(), e || 100));
}
document.addEventListener("visibilitychange", () => {
  !b.project && document.visibilityState === "visible" ? lo(!1) : zc(), b.project && document.visibilityState === "visible" && aa();
});
async function DR(e) {
  const { project: t, documentId: n, edit: o } = e, r = ce.find(t), s = r?.record.state.document;
  if (!r || !s || n !== s.id) return;
  const a = r === ce.active, i = a ? Cn : r.record.historySnapshot;
  if (o && o.transaction === i?.entries.at(-1)?.transaction && o.version === Me(s)) return;
  const c = await Ct.outcome(a ? "follow" : "follow tab", async () => {
    const d = await La(t, rt({ project: t, document: n }));
    if (ce.find(t) !== r || d.id !== n) return;
    if (!ex() || Ct.size) {
      Qt.get(t) === e && Qt.set(t, { ...e });
      return;
    }
    const u = Me(s) === Me(d) && JSON.stringify(s) === JSON.stringify(d);
    if (u) for (const p of [s, At(s)]) Bm(p, ht(d));
    if (r === ce.active)
      u ? Gb() : Mr(d), o?.actor.kind === "agent" && o.version === Me(d) && n0([...o.created, ...o.changed], o.actor.detail ?? null, u ? s : d);
    else {
      if (u) return;
      const p = r.record;
      p.state.document = d, p.thumbnailRevision++;
      const h = new Set(ze(Pe(d)).map(({ layer: m }) => m.id));
      p.state.selection = p.state.selection.filter((m) => h.has(m)), p.historySnapshot = null, ce.markChanged(t), b.project || $r(), gn();
    }
  }, { background: !0 });
  if (c.status === "refused") {
    const d = c.error;
    if (d instanceof Ce && d.code === "noSuchProject") {
      oi = !0;
      return;
    }
    if (d instanceof Ce && d.code === "noSuchPage") {
      r === ce.active && $s(t);
      return;
    }
    throw d;
  }
}
async function OR() {
  const e = ku, t = S.search.value.trim(), n = await Al();
  if (!qo()) return;
  if (Tn.refresh(n, !0), !S.projectMenu.parentElement.hasAttribute("data-open")) {
    const s = t ? await Fl(t) : n;
    if (!qo() || t !== S.search.value.trim()) return;
    Rf(s) !== Zw && ap(s.projects, t, s.unreadable);
  }
  let o = n.projects, r = Ao + 1;
  for (; o.length === r && ce.all.some((s) => !o.some((a) => a.id === s.id)); )
    if (r *= 2, o = (await Al(r)).projects, !qo()) return;
  for (const { id: s, record: a } of ce.all) {
    const i = a.state.document, c = o.find((d) => d.id === s);
    i && c && c.documentId === i.id && c.version !== Me(i) && !Qt.has(s) && Qt.set(s, { project: s, documentId: i.id });
  }
  e === ku && (oi = !1);
}
async function zR() {
  Eu = !0;
  try {
    const e = b.project && Qt.get(b.project), t = [...Qt.values()];
    e && t.sort((n, o) => +(o === e) - +(n === e));
    for (const n of t) {
      if (!qo()) break;
      Qt.get(n.project) === n && (await DR(n), Qt.get(n.project) === n && qo() && Qt.delete(n.project));
    }
    oi && qo() && await OR(), Ys = 0;
  } catch {
    Ys = Math.min(5e3, Ys ? Ys * 2 : 300);
  } finally {
    Eu = !1, zc(Ys);
  }
}
const FR = ZC({
  receive: AR,
  polling(e) {
    ni = e, $r(), aa();
  },
  poll() {
    document.visibilityState === "visible" && (lp(), lo(!1), b.project && ot.get(b.project) && $s(b.project));
  }
});
S.shutdown.addEventListener("click", () => {
  window.confirm(f("projects.stopConfirm")) && We("stop", async () => {
    await G0(), FR(), window.clearTimeout(Cu), S.shutdown.disabled = !0, document.body.classList.add("stopped"), ge(f("app.stopped"));
  });
});
We("start", async () => {
  const [e, t] = await Promise.all([QP, ZP]), n = Pf(t).projects.length === 0 ? requestAnimationFrame(() => Tn.showLoading()) : null, o = await JP;
  n !== null && cancelAnimationFrame(n), S.shutdown.hidden = !e.canShutdown, ws = d1(e.version), Z("setting-version").textContent = e.version, Z("setting-executable").textContent = e.executable ?? "—";
  const r = Xw();
  Qw(), Mb();
  const s = "error" in o ? null : o;
  s && ap(s.projects, "", s.unreadable);
  const a = await yN();
  if (await hR(s ? new Set(s.projects.map((i) => i.id)) : null, t, a?.view), a?.view.home && ce.active && await Aw(), ce.active || (gn(), Lc(), "error" in o ? Tn.showError(o.error) : Tn.show(o)), await Promise.all([r, dT]), a) {
    const i = a.canvasDropped ? ` ${f("updates.canvasDropped")}` : "";
    a.view.tabs.some((c) => ce.find(c.id)?.record.state.document?.id !== c.document) ? ge(`${f("updates.partial")}${i}`, "error") : (eb(), ge(
      `${f(a.rolledBack ? "updates.restored" : "updates.completed", { version: e.version })}${i}`,
      a.rolledBack ? "error" : "info"
    ));
  } else ge(f("status.ready", { version: e.version }));
}, "read");
