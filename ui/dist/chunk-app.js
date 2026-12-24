import { m as bm, n as Sd, c as jo, u as ut, a as zl, b as wm, d as sx, O as Xi, g as Sr, F as ax, e as ix, f as xm, A as jm, P as nn, i as lx, h as Fl, j as Pu, C as Sm, k as km, l as Cm, R as Em, o as Nm, s as Pm, p as cx, q as dx, r as ux, t as fx, v as px, w as hx, x as mx, y as gx, z as vx, B as yx, D as pp, E as bx, G as Vc, H as wx, I as xx, J as jx, K as hp, L as mp, M as Sx, N as Ji, Q as Ce, S as kx, T as Me, U as Zi, V as Cx, W as pr, X as gp, Y as Tm, Z as Ma, _ as kd, $ as Ex, a0 as Qi, a1 as _l, a2 as Cd, a3 as Nx, a4 as Rm, a5 as Px, a6 as vp, a7 as Tx, a8 as Rx, a9 as Ix, aa as yp, ab as Im, ac as bp, ad as Mm, ae as kr, af as Aa, ag as Am, ah as Bl, ai as La, aj as Mx, ak as Tu, al as Ru, am as wp, an as Lm, ao as Ti, ap as Cn, aq as Ax, ar as Lx, as as $m, at as $x, au as Iu, av as Dx, aw as Ox, ax as zx, ay as Fx, az as Dm, aA as oa, aB as xp, aC as ze, aD as Pe, aE as ca, aF as el, aG as _x, aH as Bx, aI as jp, aJ as Vx, aK as Mu, aL as Hx, aM as Om, aN as ra, aO as Ed, aP as Vl, aQ as tl, aR as Qn, aS as qx, aT as Js, aU as Rs, aV as zm, aW as Ux, aX as Wx, aY as Nd, aZ as Pd, a_ as Kx, a$ as Gx, b0 as Yx, b1 as Fm, b2 as hr, b3 as _m, b4 as Xx, b5 as Sp, b6 as Jx, b7 as Zx, b8 as Qx, b9 as e0, ba as kp, bb as t0, bc as n0, bd as $a, be as o0, bf as Bm, bg as ht, bh as Cr, bi as Vm, bj as Da, bk as Hm, bl as r0, bm as s0, bn as a0, bo as qm, bp as i0, bq as l0, br as Au, bs as c0, bt as Er, bu as Lu, bv as d0, bw as u0, bx as Um, by as f0, bz as Wm, bA as $u, bB as p0, bC as Du, bD as h0, bE as m0, bF as Cp, bG as g0, bH as v0, bI as Km, bJ as y0, bK as b0, bL as Gm, bM as w0, bN as Ym, bO as x0, bP as Ou, bQ as Xm, bR as j0, bS as zu, bT as S0, bU as Oa, bV as k0, bW as Jm, bX as Zm, bY as C0, bZ as E0, b_ as Fu, b$ as N0, c0 as Hl, c1 as P0, c2 as T0, c3 as R0, c4 as Qm, c5 as I0, c6 as M0, c7 as A0, c8 as Ep, c9 as eg, ca as tg, cb as L0, cc as $0, cd as D0, ce as O0, cf as z0, cg as F0, ch as _0, ci as B0, cj as V0, ck as H0, cl as q0, cm as U0, cn as W0, co as K0, cp as G0, cq as Y0, cr as Td, cs as X0, ct as J0, cu as Z0, cv as Q0, cw as ej, cx as tj } from "./chunk-main.js";
import { K as nl, r as g, M as nj, z as ql, p as is, t as Bn, N as oj, O as rj, f as be, u as ie, C as ng, F as Nr, Q as _u, j as l, B as re, a as Ve, c as We, x as Qe, b as hn, S as tn, E as sj, i as mo, V as Ul, D as ol, P as Ut, v as Bu, W as og, X as aj, Y as ij, Z as lj, _ as Vu, $ as Hu, U as Hn, a0 as Yo, d as It, w as Bt, g as jt, k as Ye, I as dn, a1 as rl, l as cj, H as Wl, a2 as Is, h as rg, a3 as dj, e as Kl, A as Tn, R as Ur, a4 as Np, a5 as Ri, L as sg, m as He, n as Le, T as G, o as ee, G as we, a6 as uj, J as sl } from "./chunk-mantine-root.js";
import { u as fj, I as an, T as Pp, S as he } from "./chunk-Title.js";
import { t as f, formatCount as Be, formatNumber as le, formatTime as pj, getLocale as qo, readNumber as ag, numberText as hj, setLocale as mj } from "./i18n.js";
function al(e, t) {
  return (n) => {
    if (typeof n != "string" || n.trim().length === 0) throw new Error(t);
    return `${e}-${n}`;
  };
}
function gj(e, t) {
  return e in t ? nl(t[e]) : nl(e);
}
function vj(e, t) {
  const n = e.map((o) => ({
    value: o,
    px: gj(o, t)
  }));
  return n.sort((o, r) => o.px - r.px), n;
}
function Qr(e) {
  return typeof e == "object" && e !== null ? "base" in e ? e.base : void 0 : e;
}
function zo(e, t, n) {
  return t === void 0 && n === void 0 ? e : t !== void 0 && n === void 0 ? Math.max(e, t) : Math.min(t === void 0 && n !== void 0 ? e : Math.max(e, t), n);
}
function yj(e, t) {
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
function Gl(e, t) {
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
function bj(e, t) {
  return nj("(prefers-color-scheme: dark)", e === "dark", t) ? "dark" : "light";
}
const wj = (e) => (e + 1) % 1e6;
function xj() {
  const [, e] = g.useReducer(wj, 0);
  return e;
}
function jj(e, t, n) {
  const o = g.useEffectEvent(t);
  g.useEffect(() => (window.addEventListener(e, o, n), () => window.removeEventListener(e, o, n)), [e]);
}
function ig(e) {
  return {
    x: zo(e.x, 0, 1),
    y: zo(e.y, 0, 1)
  };
}
function lg(e, t, n = "ltr") {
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
              const M = zo((j - E.left) / E.width, 0, 1);
              e({
                x: n === "ltr" ? M : 1 - M,
                y: zo((k - E.top) / E.height, 0, 1)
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
function Sj(e, t) {
  if (!e || !t) return !1;
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n += 1) if (!yj(e[n], t[n])) return !1;
  return !0;
}
function kj(e) {
  const t = g.useRef([]), n = g.useRef(0);
  return Sj(t.current, e) || (t.current = e, n.current += 1), [n.current];
}
function Tp(e, t) {
  g.useEffect(e, kj(t));
}
function Cj(e, t, n = { autoInvoke: !1 }) {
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
function Ej(e) {
  const t = g.useRef(void 0);
  return g.useEffect(() => {
    t.current = e;
  }, [e]), t.current;
}
function Nj() {
  const [e, t] = g.useState(!1);
  return ql(() => {
    t(typeof window < "u" && !Pj() && "EyeDropper" in window);
  }, []), {
    supported: e,
    open: g.useCallback((n = {}) => e ? new window.EyeDropper().open(n) : Promise.resolve(void 0), [e])
  };
}
function Pj() {
  return navigator.userAgent.includes("OPR");
}
function Tj(e, t, n) {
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
function Rj() {
  const [e, t] = g.useState(!1);
  return g.useEffect(() => t(!0), []), e;
}
function Ij(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function Hc(e) {
  return e.current ? e.current.scrollHeight : "auto";
}
function il(e) {
  return typeof e == "number" && e > 0;
}
function Mj({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    height: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = g.useEffectEvent(() => o?.()), c = g.useEffectEvent(() => n?.()), d = g.useRef(null), [u, p] = g.useState(r ? {} : a), [h, m] = g.useState(r ? "entered" : "exited"), v = (j) => {
    Bn.flushSync(() => p(j));
  }, y = (j) => {
    v((k) => ({
      ...k,
      ...j
    }));
  }, x = (j) => {
    const k = e ?? Ij(j);
    return { transition: `height ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, w = g.useRef(0);
  is(() => {
    w.current += 1;
    const j = w.current, k = () => w.current === j;
    e !== 0 && i(), r ? window.requestAnimationFrame(() => {
      !k() || !d.current || (Bn.flushSync(() => m("entering")), y({
        willChange: "height",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !d.current) return;
        const E = Hc(d);
        if (!il(E)) {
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
      Bn.flushSync(() => m("exiting"));
      const E = Hc(d);
      if (!il(E)) {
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
        const k = Hc(d);
        k === u.height ? v({}) : y({ height: k }), m("entered"), c();
      } else u.height === 0 && (v(a), m("exited"), c());
  };
  return {
    state: h,
    getCollapseProps: (j) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: bm(d, j?.ref),
      onTransitionEnd: C,
      style: {
        boxSizing: "border-box",
        ...j?.style,
        ...u
      }
    })
  };
}
function Aj(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function qc(e) {
  return e.current ? e.current.scrollWidth : "auto";
}
function Lj({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    width: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = g.useEffectEvent(() => o?.()), c = g.useEffectEvent(() => n?.()), d = g.useRef(null), [u, p] = g.useState(r ? {} : a), [h, m] = g.useState(r ? "entered" : "exited"), v = (j) => {
    Bn.flushSync(() => p(j));
  }, y = (j) => {
    v((k) => ({
      ...k,
      ...j
    }));
  }, x = (j) => {
    const k = e ?? Aj(j);
    return { transition: `width ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, w = g.useRef(0);
  is(() => {
    w.current += 1;
    const j = w.current, k = () => w.current === j;
    e !== 0 && i(), r ? window.requestAnimationFrame(() => {
      !k() || !d.current || (Bn.flushSync(() => m("entering")), y({
        willChange: "width",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !d.current) return;
        const E = qc(d);
        if (!il(E)) {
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
      Bn.flushSync(() => m("exiting"));
      const E = qc(d);
      if (!il(E)) {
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
        const k = qc(d);
        k === u.width ? v({}) : y({ width: k }), m("entered"), c();
      } else u.width === 0 && (v(a), m("exited"), c());
  };
  return {
    state: h,
    getCollapseProps: (j) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: bm(d, j?.ref),
      onTransitionEnd: C,
      style: {
        boxSizing: "border-box",
        ...j?.style,
        ...u
      }
    })
  };
}
function cg() {
  return typeof process < "u" && process.env, "development";
}
function dg(e) {
  const t = /* @__PURE__ */ new Map();
  return (...n) => {
    const o = JSON.stringify(n);
    if (t.has(o)) return t.get(o);
    const r = e(...n);
    return t.set(o, r), r;
  };
}
function $j(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
function Ii(e, t = document) {
  const n = t.querySelector(e);
  if (n) return n;
  const o = t.querySelectorAll("*");
  for (let r = 0; r < o.length; r += 1) {
    const s = o[r];
    if (s.shadowRoot) {
      const a = Ii(e, s.shadowRoot);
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
function Dn(e) {
  if (!e) return document;
  const t = e.getRootNode();
  return t instanceof ShadowRoot || t instanceof Document ? t : document;
}
function za(e, t) {
  return typeof e == "boolean" ? e : t.autoContrast;
}
function Rp(e) {
  const t = document.createElement("style");
  return t.setAttribute("data-mantine-styles", "inline"), t.innerHTML = "*, *::before, *::after {transition: none !important;}", t.setAttribute("data-mantine-disable-transition", "true"), e && t.setAttribute("nonce", e), document.head.appendChild(t), () => document.querySelectorAll("[data-mantine-disable-transition]").forEach((o) => o.remove());
}
function Dj({ keepTransitions: e } = {}) {
  const t = g.useRef(Sd), n = g.useRef(-1), o = g.use(oj), r = rj(), s = g.useRef(r?.());
  if (!o) throw new Error("[@mantine/core] MantineProvider was not found in tree");
  const a = (p) => {
    o.setColorScheme(p), t.current = e ? () => {
    } : Rp(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, i = () => {
    o.clearColorScheme(), t.current = e ? () => {
    } : Rp(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, c = bj("light", { getInitialValueInEffect: !1 }), d = o.colorScheme === "auto" ? c : o.colorScheme, u = g.useCallback(() => a(d === "light" ? "dark" : "light"), [a, d]);
  return g.useEffect(() => () => {
    t.current?.(), window.clearTimeout(n.current);
  }, []), {
    colorScheme: o.colorScheme,
    setColorScheme: a,
    clearColorScheme: i,
    toggleColorScheme: u
  };
}
function ll(e, t) {
  return Array.isArray(e) ? [...e].reduce((n, o) => ({
    ...n,
    ...ll(o, t)
  }), {}) : typeof e == "function" ? e(t) : e ?? {};
}
const Oj = {
  transitionDuration: 200,
  transitionTimingFunction: "ease",
  animateOpacity: !0,
  orientation: "vertical",
  keepMounted: !0,
  keepMountedMode: "activity"
}, ug = be((e) => {
  const { children: t, expanded: n, transitionDuration: o, transitionTimingFunction: r, style: s, onTransitionEnd: a, onTransitionStart: i, animateOpacity: c, keepMounted: d, keepMountedMode: u, ref: p, orientation: h, ...m } = ie("Collapse", Oj, e), v = ng(), y = Nr(), x = _u(), w = y.respectReducedMotion && x ? 0 : o, C = (h === "horizontal" ? Lj : Mj)({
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
        ...ll(s, y),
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
        ...ll(s, y),
        ...d && u === "display-none" && j ? { display: "none" } : {}
      },
      ref: p
    }),
    children: k
  });
});
ug.displayName = "@mantine/core/Collapse";
const [zj, mn] = jo("ScrollArea.Root component was not found in tree");
function Uo(e, t) {
  const n = g.useEffectEvent(t);
  ql(() => {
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
function Fj(e) {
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
function _j(e) {
  const t = mn(), n = !!(t.scrollbarX && t.scrollbarY);
  return t.type !== "scroll" && n ? /* @__PURE__ */ l.jsx(Fj, { ...e }) : null;
}
const Bj = {
  scrollHideDelay: 1e3,
  type: "hover"
};
function fg(e) {
  const { type: t, scrollHideDelay: n, scrollbars: o, getStyles: r, ref: s, ...a } = ie("ScrollAreaRoot", Bj, e), [i, c] = g.useState(null), [d, u] = g.useState(null), [p, h] = g.useState(null), [m, v] = g.useState(null), [y, x] = g.useState(null), [w, C] = g.useState(0), [j, k] = g.useState(0), [E, M] = g.useState(!1), [L, R] = g.useState(!1), $ = ut(s, c);
  return /* @__PURE__ */ l.jsx(zj, {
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
fg.displayName = "@mantine/core/ScrollAreaRoot";
function pg(e, t) {
  const n = e / t;
  return Number.isNaN(n) ? 0 : n;
}
function Yl(e) {
  const t = pg(e.viewport, e.content), n = e.scrollbar.paddingStart + e.scrollbar.paddingEnd, o = (e.scrollbar.size - n) * t;
  return Math.max(o, 18);
}
function hg(e, t) {
  return (n) => {
    if (e[0] === e[1] || t[0] === t[1]) return t[0];
    const o = (t[1] - t[0]) / (e[1] - e[0]);
    return t[0] + o * (n - e[0]);
  };
}
function Vj(e, [t, n]) {
  return Math.min(n, Math.max(t, e));
}
function Ip(e, t, n = "ltr") {
  const o = Yl(t), r = t.scrollbar.paddingStart + t.scrollbar.paddingEnd, s = t.scrollbar.size - r, a = t.content - t.viewport, i = s - o, c = Vj(e, n === "ltr" ? [0, a] : [a * -1, 0]);
  return hg([0, a], [0, i])(c);
}
function Hj(e, t, n, o = "ltr") {
  const r = Yl(n), s = r / 2, a = t || s, i = r - a, c = n.scrollbar.paddingStart + a, d = n.scrollbar.size - n.scrollbar.paddingEnd - i, u = n.content - n.viewport, p = o === "ltr" ? [0, u] : [u * -1, 0];
  return hg([c, d], p)(e);
}
function mg(e, t) {
  return e > 0 && e < t;
}
function Ao(e) {
  return e ? parseInt(e, 10) : 0;
}
function ar(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return (o) => {
    e?.(o), (n === !1 || !o.defaultPrevented) && t?.(o);
  };
}
const [qj, gg] = jo("ScrollAreaScrollbar was not found in tree");
function vg(e) {
  const { sizes: t, hasThumb: n, onThumbChange: o, onThumbPointerUp: r, onThumbPointerDown: s, onThumbPositionChange: a, onDragScroll: i, onWheelScroll: c, onResize: d, ref: u, ...p } = e, h = mn(), [m, v] = g.useState(null), y = ut(u, v), x = g.useRef(null), w = g.useRef(""), { viewport: C } = h, j = t.content - t.viewport, k = g.useEffectEvent(c), E = Yr(a), M = Gl(d, 10), L = (R) => {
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
  ]), g.useEffect(E, [t, E]), Uo(m, M), Uo(h.content, M), /* @__PURE__ */ l.jsx(qj, {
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
const yg = (e) => {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = mn(), [i, c] = g.useState(), d = g.useRef(null), u = ut(r, d, a.onScrollbarXChange);
  return g.useEffect(() => {
    d.current && c(getComputedStyle(d.current));
  }, [d]), /* @__PURE__ */ l.jsx(vg, {
    "data-orientation": "horizontal",
    ...s,
    ref: u,
    sizes: t,
    style: {
      ...o,
      "--sa-thumb-width": `${Yl(t)}px`
    },
    onThumbPointerDown: (p) => e.onThumbPointerDown(p.x),
    onDragScroll: (p) => e.onDragScroll(p.x),
    onWheelScroll: (p, h) => {
      if (a.viewport) {
        const m = a.viewport.scrollLeft + p.deltaX;
        e.onWheelScroll(m), mg(m, h) && p.preventDefault();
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
yg.displayName = "@mantine/core/ScrollAreaScrollbarX";
function bg(e) {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = mn(), [i, c] = g.useState(), d = g.useRef(null), u = ut(r, d, a.onScrollbarYChange);
  return g.useEffect(() => {
    d.current && c(window.getComputedStyle(d.current));
  }, []), /* @__PURE__ */ l.jsx(vg, {
    ...s,
    "data-orientation": "vertical",
    ref: u,
    sizes: t,
    style: {
      "--sa-thumb-height": `${Yl(t)}px`,
      ...o
    },
    onThumbPointerDown: (p) => e.onThumbPointerDown(p.y),
    onDragScroll: (p) => e.onDragScroll(p.y),
    onWheelScroll: (p, h) => {
      if (a.viewport) {
        const m = a.viewport.scrollTop + p.deltaY;
        e.onWheelScroll(m), mg(m, h) && p.preventDefault();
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
bg.displayName = "@mantine/core/ScrollAreaScrollbarY";
function Xl(e) {
  const { orientation: t = "vertical", ...n } = e, { dir: o } = zl(), r = mn(), s = g.useRef(null), a = g.useRef(0), [i, c] = g.useState({
    content: 0,
    viewport: 0,
    scrollbar: {
      size: 0,
      paddingStart: 0,
      paddingEnd: 0
    }
  }), d = pg(i.viewport, i.content), u = {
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
  }, p = (h, m) => Hj(h, a.current, i, m);
  return t === "horizontal" ? /* @__PURE__ */ l.jsx(yg, {
    ...u,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const h = r.viewport.scrollLeft, m = Ip(h, i, o);
        s.current.style.transform = `translate3d(${m}px, 0, 0)`;
      }
    },
    onWheelScroll: (h) => {
      r.viewport && (r.viewport.scrollLeft = h);
    },
    onDragScroll: (h) => {
      r.viewport && (r.viewport.scrollLeft = p(h, o));
    }
  }) : t === "vertical" ? /* @__PURE__ */ l.jsx(bg, {
    ...u,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const h = r.viewport.scrollTop, m = Ip(h, i);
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
Xl.displayName = "@mantine/core/ScrollAreaScrollbarVisible";
function qu(e) {
  const t = mn(), { forceMount: n, ...o } = e, [r, s] = g.useState(!1), a = e.orientation === "horizontal", i = Gl(() => {
    if (t.viewport) {
      const c = t.viewport.offsetWidth < t.viewport.scrollWidth, d = t.viewport.offsetHeight < t.viewport.scrollHeight;
      s(a ? c : d);
    }
  }, 10);
  return Uo(t.viewport, i), Uo(t.content, i), n || r ? /* @__PURE__ */ l.jsx(Xl, {
    "data-state": r ? "visible" : "hidden",
    ...o
  }) : null;
}
qu.displayName = "@mantine/core/ScrollAreaScrollbarAuto";
function wg(e) {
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
  }, [o.scrollArea, o.scrollHideDelay]), t || r ? /* @__PURE__ */ l.jsx(qu, {
    "data-state": r ? "visible" : "hidden",
    ...n
  }) : null;
}
wg.displayName = "@mantine/core/ScrollAreaScrollbarHover";
function Uj(e) {
  const { forceMount: t, ...n } = e, o = mn(), r = e.orientation === "horizontal", [s, a] = g.useState("hidden"), i = Gl(() => a("idle"), 100);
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
  ]), t || s !== "hidden" ? /* @__PURE__ */ l.jsx(Xl, {
    "data-state": s === "hidden" ? "hidden" : "visible",
    ...n,
    onPointerEnter: ar(e.onPointerEnter, () => a("interacting")),
    onPointerLeave: ar(e.onPointerLeave, () => a("idle"))
  }) : null;
}
function Rd(e) {
  const { forceMount: t, ...n } = e, o = mn(), { onScrollbarXEnabledChange: r, onScrollbarYEnabledChange: s } = o, a = e.orientation === "horizontal";
  return g.useEffect(() => (a ? r(!0) : s(!0), () => {
    a ? r(!1) : s(!1);
  }), [
    a,
    r,
    s
  ]), o.type === "hover" ? /* @__PURE__ */ l.jsx(wg, {
    ...n,
    forceMount: t
  }) : o.type === "scroll" ? /* @__PURE__ */ l.jsx(Uj, {
    ...n,
    forceMount: t
  }) : o.type === "auto" ? /* @__PURE__ */ l.jsx(qu, {
    ...n,
    forceMount: t
  }) : o.type === "always" ? /* @__PURE__ */ l.jsx(Xl, { ...n }) : null;
}
Rd.displayName = "@mantine/core/ScrollAreaScrollbar";
function Wj(e, t = () => {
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
function xg(e) {
  const { style: t, ref: n, ...o } = e, r = mn(), s = gg(), { onThumbPositionChange: a } = s, i = ut(n, s.onThumbChange), c = g.useRef(void 0), d = Gl(() => {
    c.current && (c.current(), c.current = void 0);
  }, 100);
  return g.useEffect(() => {
    const { viewport: u } = r;
    if (u) {
      const p = () => {
        if (d(), !c.current) {
          const h = Wj(u, a);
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
xg.displayName = "@mantine/core/ScrollAreaThumb";
function Id(e) {
  const { forceMount: t, ...n } = e, o = gg();
  return t || o.hasThumb ? /* @__PURE__ */ l.jsx(xg, { ...n }) : null;
}
Id.displayName = "@mantine/core/ScrollAreaThumb";
function jg({ children: e, style: t, ref: n, onWheel: o, ...r }) {
  const s = mn(), a = ut(n, s.onViewportChange), i = (c) => {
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
jg.displayName = "@mantine/core/ScrollAreaViewport";
var Uu = {
  root: "m_d57069b5",
  content: "m_b1336c6",
  viewport: "m_c0783ff9",
  viewportInner: "m_f8f631dd",
  scrollbar: "m_c44ba933",
  thumb: "m_d8b5e363",
  corner: "m_21657268"
};
const Sg = {
  scrollHideDelay: 1e3,
  type: "hover",
  scrollbars: "xy"
}, kg = We((e, { scrollbarSize: t, overscrollBehavior: n, scrollbars: o }) => {
  let r = n;
  return n && o && (o === "x" ? r = `${n} auto` : o === "y" && (r = `auto ${n}`)), { root: {
    "--scrollarea-scrollbar-size": Qe(t),
    "--scrollarea-over-scroll-behavior": r
  } };
}), Kn = be((e) => {
  const t = ie("ScrollArea", Sg, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, scrollbarSize: i, vars: c, type: d, scrollHideDelay: u, viewportProps: p, viewportRef: h, onScrollPositionChange: m, children: v, offsetScrollbars: y, scrollbars: x, onBottomReached: w, onTopReached: C, onLeftReached: j, onRightReached: k, overscrollBehavior: E, startScrollPosition: M, verticalScrollbarPosition: L, attributes: R, ...$ } = t, [T, B] = g.useState(!1), [z, F] = g.useState(!1), [D, H] = g.useState(!1), _ = g.useRef(!0), I = g.useRef(!1), N = g.useRef(!0), P = g.useRef(!1), O = Ve({
    name: "ScrollArea",
    props: t,
    classes: Uu,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: R,
    vars: c,
    varsResolver: kg
  }), q = g.useRef(null), [A, V] = g.useState(null), U = g.useCallback((te) => {
    V((de) => de === te ? de : te);
  }, []), Q = wm([
    h,
    q,
    U
  ]);
  return Uo(y === "present" ? A : null, () => {
    const te = q.current;
    te && (F(te.scrollHeight > te.clientHeight), H(te.scrollWidth > te.clientWidth));
  }), ql(() => {
    M && q.current && q.current.scrollTo({
      left: M.x ?? 0,
      top: M.y ?? 0
    });
  }, []), /* @__PURE__ */ l.jsxs(fg, {
    getStyles: O,
    type: d === "never" ? "always" : d,
    scrollHideDelay: u,
    scrollbars: x,
    ...O("root"),
    ...$,
    children: [
      /* @__PURE__ */ l.jsx(jg, {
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
          pe && !I.current && w?.(), Ne && !_.current && C?.(), I.current = pe, _.current = Ne;
          const ne = se - (X - ae) >= -0.8, Y = se === 0;
          ne && !P.current && k?.(), Y && !N.current && j?.(), P.current = ne, N.current = Y;
        },
        children: v
      }),
      (x === "xy" || x === "x") && /* @__PURE__ */ l.jsx(Rd, {
        ...O("scrollbar"),
        orientation: "horizontal",
        "data-vertical-scrollbar-position": L || void 0,
        "data-hidden": d === "never" || y === "present" && !D ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => B(!0),
        onMouseLeave: () => B(!1),
        children: /* @__PURE__ */ l.jsx(Id, { ...O("thumb") })
      }),
      (x === "xy" || x === "y") && /* @__PURE__ */ l.jsx(Rd, {
        ...O("scrollbar"),
        orientation: "vertical",
        "data-vertical-scrollbar-position": L || void 0,
        "data-hidden": d === "never" || y === "present" && !z ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => B(!0),
        onMouseLeave: () => B(!1),
        children: /* @__PURE__ */ l.jsx(Id, { ...O("thumb") })
      }),
      /* @__PURE__ */ l.jsx(_j, {
        ...O("corner"),
        "data-vertical-scrollbar-position": L || void 0,
        "data-hovered": T || void 0,
        "data-hidden": d === "never" || void 0
      })
    ]
  });
});
Kn.displayName = "@mantine/core/ScrollArea";
const Wu = be((e) => {
  const { children: t, classNames: n, styles: o, scrollbarSize: r, scrollHideDelay: s, type: a, dir: i, offsetScrollbars: c, overscrollBehavior: d, viewportRef: u, onScrollPositionChange: p, unstyled: h, variant: m, viewportProps: v, scrollbars: y, style: x, vars: w, onBottomReached: C, onTopReached: j, startScrollPosition: k, verticalScrollbarPosition: E, onOverflowChange: M, ...L } = ie("ScrollAreaAutosize", Sg, e), R = g.useRef(null), [$, T] = g.useState(null), B = g.useCallback((_) => {
    T((I) => I === _ ? I : _);
  }, []), z = wm([
    u,
    R,
    B
  ]), F = g.useRef(!1), D = g.useRef(!1), H = g.useEffectEvent(() => {
    const _ = R.current;
    if (!_ || !M) return;
    const I = _.scrollHeight > _.clientHeight;
    I !== F.current && (D.current ? M(I) : (D.current = !0, I && M(!0)), F.current = I);
  });
  return Uo(M ? $ : null, H), /* @__PURE__ */ l.jsx(re, {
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
      children: /* @__PURE__ */ l.jsx(Kn, {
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
Kn.classes = Uu;
Kn.varsResolver = kg;
Wu.displayName = "@mantine/core/ScrollAreaAutosize";
Wu.classes = Uu;
Kn.Autosize = Wu;
const Kj = {
  duration: 100,
  transition: "fade"
};
function Mp(e, t) {
  return {
    ...Kj,
    ...t,
    ...e
  };
}
const [Gj, So] = jo("ModalBase component was not found in tree");
function Yj({ opened: e, transitionDuration: t }) {
  const [n, o] = g.useState(e), r = g.useRef(-1), s = _u() ? 0 : t;
  return g.useEffect(() => (e ? (o(!0), window.clearTimeout(r.current)) : s === 0 ? o(!1) : r.current = window.setTimeout(() => o(!1), s), () => window.clearTimeout(r.current)), [e, s]), n;
}
function Xj({ id: e, transitionProps: t, opened: n, trapFocus: o, closeOnEscape: r, onClose: s, returnFocus: a, handledEscapeEvents: i }) {
  const c = hn(e), [d, u] = g.useState(!1), [p, h] = g.useState(!1), m = typeof t?.duration == "number" ? t?.duration : 200, v = Yj({
    opened: n,
    transitionDuration: m
  });
  return jj("keydown", (y) => {
    y.key === "Escape" && r && !y.isComposing && n && !i?.has(y) && y.target?.getAttribute("data-mantine-stop-propagation") !== "true" && (i?.add(y), s());
  }, { capture: !0 }), sx({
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
function Cg(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
function Jj(e, t, n) {
  if (n || arguments.length === 2) for (var o = 0, r = t.length, s; o < r; o++)
    (s || !(o in t)) && (s || (s = Array.prototype.slice.call(t, 0, o)), s[o] = t[o]);
  return e.concat(s || Array.prototype.slice.call(t));
}
var Mi = "right-scroll-bar-position", Ai = "width-before-scroll-bar", Zj = "with-scroll-bars-hidden", Qj = "--removed-body-scroll-bar-size";
function Uc(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function eS(e, t) {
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
var tS = typeof window < "u" ? g.useLayoutEffect : g.useEffect, Ap = /* @__PURE__ */ new WeakMap();
function nS(e, t) {
  var n = eS(null, function(o) {
    return e.forEach(function(r) {
      return Uc(r, o);
    });
  });
  return tS(function() {
    var o = Ap.get(n);
    if (o) {
      var r = new Set(o), s = new Set(e), a = n.current;
      r.forEach(function(i) {
        s.has(i) || Uc(i, null);
      }), s.forEach(function(i) {
        r.has(i) || Uc(i, a);
      });
    }
    Ap.set(n, e);
  }, [e]), n;
}
function oS(e) {
  return e;
}
function rS(e, t) {
  t === void 0 && (t = oS);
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
function sS(e) {
  e === void 0 && (e = {});
  var t = rS(null);
  return t.options = zn({ async: !0, ssr: !1 }, e), t;
}
var Eg = function(e) {
  var t = e.sideCar, n = Cg(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var o = t.read();
  if (!o)
    throw new Error("Sidecar medium not found");
  return g.createElement(o, zn({}, n));
};
Eg.isSideCarExport = !0;
function aS(e, t) {
  return e.useMedium(t), Eg;
}
var Ng = sS(), Wc = function() {
}, Jl = g.forwardRef(function(e, t) {
  var n = g.useRef(null), o = g.useState({
    onScrollCapture: Wc,
    onWheelCapture: Wc,
    onTouchMoveCapture: Wc
  }), r = o[0], s = o[1], a = e.forwardProps, i = e.children, c = e.className, d = e.removeScrollBar, u = e.enabled, p = e.shards, h = e.sideCar, m = e.noRelative, v = e.noIsolation, y = e.inert, x = e.allowPinchZoom, w = e.as, C = w === void 0 ? "div" : w, j = e.gapMode, k = Cg(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), E = h, M = nS([n, t]), L = zn(zn({}, k), r);
  return g.createElement(
    g.Fragment,
    null,
    u && g.createElement(E, { sideCar: Ng, removeScrollBar: d, shards: p, noRelative: m, noIsolation: v, inert: y, setCallbacks: s, allowPinchZoom: !!x, lockRef: n, gapMode: j }),
    a ? g.cloneElement(g.Children.only(i), zn(zn({}, L), { ref: M })) : g.createElement(C, zn({}, L, { className: c, ref: M }), i)
  );
});
Jl.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
Jl.classNames = {
  fullWidth: Ai,
  zeroRight: Mi
};
var iS = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function lS() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = iS();
  return t && e.setAttribute("nonce", t), e;
}
function cS(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function dS(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var uS = function() {
  var e = 0, t = null;
  return {
    add: function(n) {
      e == 0 && (t = lS()) && (cS(t, n), dS(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, fS = function() {
  var e = uS();
  return function(t, n) {
    g.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && n]);
  };
}, Pg = function() {
  var e = fS(), t = function(n) {
    var o = n.styles, r = n.dynamic;
    return e(o, r), null;
  };
  return t;
}, pS = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, Kc = function(e) {
  return parseInt(e || "", 10) || 0;
}, hS = function(e) {
  var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], o = t[e === "padding" ? "paddingTop" : "marginTop"], r = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [Kc(n), Kc(o), Kc(r)];
}, mS = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return pS;
  var t = hS(e), n = document.documentElement.clientWidth, o = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, o - n + t[2] - t[0])
  };
}, gS = Pg(), es = "data-scroll-locked", vS = function(e, t, n, o) {
  var r = e.left, s = e.top, a = e.right, i = e.gap;
  return n === void 0 && (n = "margin"), `
  .`.concat(Zj, ` {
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
  
  .`).concat(Mi, ` {
    right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(Ai, ` {
    margin-right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(Mi, " .").concat(Mi, ` {
    right: 0 `).concat(o, `;
  }
  
  .`).concat(Ai, " .").concat(Ai, ` {
    margin-right: 0 `).concat(o, `;
  }
  
  body[`).concat(es, `] {
    `).concat(Qj, ": ").concat(i, `px;
  }
`);
}, Lp = function() {
  var e = parseInt(document.body.getAttribute(es) || "0", 10);
  return isFinite(e) ? e : 0;
}, yS = function() {
  g.useEffect(function() {
    return document.body.setAttribute(es, (Lp() + 1).toString()), function() {
      var e = Lp() - 1;
      e <= 0 ? document.body.removeAttribute(es) : document.body.setAttribute(es, e.toString());
    };
  }, []);
}, bS = function(e) {
  var t = e.noRelative, n = e.noImportant, o = e.gapMode, r = o === void 0 ? "margin" : o;
  yS();
  var s = g.useMemo(function() {
    return mS(r);
  }, [r]);
  return g.createElement(gS, { styles: vS(s, !t, r, n ? "" : "!important") });
}, Md = !1;
if (typeof window < "u")
  try {
    var ui = Object.defineProperty({}, "passive", {
      get: function() {
        return Md = !0, !0;
      }
    });
    window.addEventListener("test", ui, ui), window.removeEventListener("test", ui, ui);
  } catch {
    Md = !1;
  }
var zr = Md ? { passive: !1 } : !1, wS = function(e) {
  return e.tagName === "TEXTAREA";
}, Tg = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var n = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    n[t] !== "hidden" && // contains scroll inside self
    !(n.overflowY === n.overflowX && !wS(e) && n[t] === "visible")
  );
}, xS = function(e) {
  return Tg(e, "overflowY");
}, jS = function(e) {
  return Tg(e, "overflowX");
}, $p = function(e, t) {
  var n = t.ownerDocument, o = t;
  do {
    typeof ShadowRoot < "u" && o instanceof ShadowRoot && (o = o.host);
    var r = Rg(e, o);
    if (r) {
      var s = Ig(e, o), a = s[1], i = s[2];
      if (a > i)
        return !0;
    }
    o = o.parentNode;
  } while (o && o !== n.body);
  return !1;
}, SS = function(e) {
  var t = e.scrollTop, n = e.scrollHeight, o = e.clientHeight;
  return [
    t,
    n,
    o
  ];
}, kS = function(e) {
  var t = e.scrollLeft, n = e.scrollWidth, o = e.clientWidth;
  return [
    t,
    n,
    o
  ];
}, Rg = function(e, t) {
  return e === "v" ? xS(t) : jS(t);
}, Ig = function(e, t) {
  return e === "v" ? SS(t) : kS(t);
}, CS = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, ES = function(e, t, n, o, r) {
  var s = CS(e, window.getComputedStyle(t).direction), a = s * o, i = n.target, c = t.contains(i), d = !1, u = a > 0, p = 0, h = 0;
  do {
    if (!i)
      break;
    var m = Ig(e, i), v = m[0], y = m[1], x = m[2], w = y - x - s * v;
    (v || w) && Rg(e, i) && (p += w, h += v);
    var C = i.parentNode;
    i = C && C.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? C.host : C;
  } while (
    // portaled content
    !c && i !== document.body || // self content
    c && (t.contains(i) || t === i)
  );
  return (u && Math.abs(p) < 1 || !u && Math.abs(h) < 1) && (d = !0), d;
}, fi = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, Dp = function(e) {
  return [e.deltaX, e.deltaY];
}, Op = function(e) {
  return e && "current" in e ? e.current : e;
}, NS = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, PS = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, TS = 0, Fr = [];
function RS(e) {
  var t = g.useRef([]), n = g.useRef([0, 0]), o = g.useRef(), r = g.useState(TS++)[0], s = g.useState(Pg)[0], a = g.useRef(e);
  g.useEffect(function() {
    a.current = e;
  }, [e]), g.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(r));
      var y = Jj([e.lockRef.current], (e.shards || []).map(Op), !0).filter(Boolean);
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
    var w = fi(y), C = n.current, j = "deltaX" in y ? y.deltaX : C[0] - w[0], k = "deltaY" in y ? y.deltaY : C[1] - w[1], E, M = y.target, L = Math.abs(j) > Math.abs(k) ? "h" : "v";
    if ("touches" in y && L === "h" && M.type === "range")
      return !1;
    var R = window.getSelection(), $ = R && R.anchorNode, T = $ ? $ === M || $.contains(M) : !1;
    if (T)
      return !1;
    var B = $p(L, M);
    if (!B)
      return !0;
    if (B ? E = L : (E = L === "v" ? "h" : "v", B = $p(L, M)), !B)
      return !1;
    if (!o.current && "changedTouches" in y && (j || k) && (o.current = E), !E)
      return !0;
    var z = o.current || E;
    return ES(z, x, y, z === "h" ? j : k);
  }, []), c = g.useCallback(function(y) {
    var x = y;
    if (!(!Fr.length || Fr[Fr.length - 1] !== s)) {
      var w = "deltaY" in x ? Dp(x) : fi(x), C = t.current.filter(function(E) {
        return E.name === x.type && (E.target === x.target || x.target === E.shadowParent) && NS(E.delta, w);
      })[0];
      if (C && C.should) {
        x.cancelable && x.preventDefault();
        return;
      }
      if (!C) {
        var j = (a.current.shards || []).map(Op).filter(Boolean).filter(function(E) {
          return E.contains(x.target);
        }), k = j.length > 0 ? i(x, j[0]) : !a.current.noIsolation;
        k && x.cancelable && x.preventDefault();
      }
    }
  }, []), d = g.useCallback(function(y, x, w, C) {
    var j = { name: y, delta: x, target: w, should: C, shadowParent: IS(w) };
    t.current.push(j), setTimeout(function() {
      t.current = t.current.filter(function(k) {
        return k !== j;
      });
    }, 1);
  }, []), u = g.useCallback(function(y) {
    n.current = fi(y), o.current = void 0;
  }, []), p = g.useCallback(function(y) {
    d(y.type, Dp(y), y.target, i(y, e.lockRef.current));
  }, []), h = g.useCallback(function(y) {
    d(y.type, fi(y), y.target, i(y, e.lockRef.current));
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
    v ? g.createElement(s, { styles: PS(r) }) : null,
    m ? g.createElement(bS, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function IS(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const MS = aS(Ng, RS);
var Mg = g.forwardRef(function(e, t) {
  return g.createElement(Jl, zn({}, e, { ref: t, sideCar: MS }));
});
Mg.classNames = Jl.classNames;
function Ag({ keepMounted: e, keepMountedMode: t = "activity", opened: n, onClose: o, id: r, transitionProps: s, onExitTransitionEnd: a, onEnterTransitionEnd: i, trapFocus: c, closeOnEscape: d, returnFocus: u, closeOnClickOutside: p, withinPortal: h, portalProps: m, lockScroll: v, children: y, zIndex: x, shadow: w, padding: C, __vars: j, unstyled: k, removeScrollProps: E, __handledEscapeEvents: M, ...L }) {
  const { _id: R, titleMounted: $, bodyMounted: T, shouldLockScroll: B, setTitleMounted: z, setBodyMounted: F } = Xj({
    id: r,
    transitionProps: s,
    opened: n,
    trapFocus: c,
    closeOnEscape: d,
    onClose: o,
    returnFocus: u,
    handledEscapeEvents: M
  }), { key: D, ...H } = E || {};
  return /* @__PURE__ */ l.jsx(Xi, {
    ...m,
    withinPortal: h,
    children: /* @__PURE__ */ l.jsx(Gj, {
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
        setBodyMounted: F,
        trapFocus: c,
        closeOnEscape: d,
        zIndex: x,
        unstyled: k
      },
      children: /* @__PURE__ */ l.jsx(Mg, {
        enabled: B && v,
        ...H,
        children: /* @__PURE__ */ l.jsx(re, {
          ...L,
          id: R,
          __vars: {
            ...j,
            "--mb-z-index": (x || Sr("modal")).toString(),
            "--mb-shadow": sj(w),
            "--mb-padding": tn(C)
          },
          children: y
        })
      }, D)
    })
  });
}
Ag.displayName = "@mantine/core/ModalBase";
function AS() {
  const e = So();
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
function Lg({ className: e, ...t }) {
  const n = AS(), o = So();
  return /* @__PURE__ */ l.jsx(re, {
    id: n,
    className: mo({ [ls.body]: !o.unstyled }, e),
    ...t
  });
}
Lg.displayName = "@mantine/core/ModalBaseBody";
function $g({ className: e, onClick: t, ...n }) {
  const o = So();
  return /* @__PURE__ */ l.jsx(Ul, {
    ...n,
    onClick: (r) => {
      o.onClose(), t?.(r);
    },
    className: mo({ [ls.close]: !o.unstyled }, e),
    unstyled: o.unstyled
  });
}
$g.displayName = "@mantine/core/ModalBaseCloseButton";
function Dg({ transitionProps: e, className: t, innerProps: n, onKeyDown: o, style: r, ref: s, ...a }) {
  const i = So();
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
      className: mo({ [ls.inner]: !i.unstyled }, n.className),
      children: /* @__PURE__ */ l.jsx(ax, {
        active: i.opened && i.trapFocus,
        innerRef: s,
        children: /* @__PURE__ */ l.jsx(Ut, {
          ...a,
          component: "section",
          role: "dialog",
          tabIndex: -1,
          "aria-modal": !0,
          "aria-describedby": i.bodyMounted ? i.getBodyId() : void 0,
          "aria-labelledby": i.titleMounted ? i.getTitleId() : void 0,
          style: [r, c],
          className: mo({ [ls.content]: !i.unstyled }, t),
          unstyled: i.unstyled,
          children: a.children
        })
      })
    })
  });
}
Dg.displayName = "@mantine/core/ModalBaseContent";
function Og({ className: e, ...t }) {
  const n = So();
  return /* @__PURE__ */ l.jsx(re, {
    component: "header",
    className: mo({ [ls.header]: !n.unstyled }, e),
    ...t
  });
}
Og.displayName = "@mantine/core/ModalBaseHeader";
const LS = {
  duration: 200,
  timingFunction: "ease",
  transition: "fade"
};
function $S(e) {
  const t = So();
  return {
    ...LS,
    ...t.transitionProps,
    ...e
  };
}
function zg({ onClick: e, transitionProps: t, style: n, visible: o, ...r }) {
  const s = So(), a = $S(t);
  return /* @__PURE__ */ l.jsx(ol, {
    mounted: o !== void 0 ? o : s.opened,
    ...a,
    transition: "fade",
    children: (i) => /* @__PURE__ */ l.jsx(ix, {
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
zg.displayName = "@mantine/core/ModalBaseOverlay";
function DS() {
  const e = So();
  return g.useEffect(() => (e.setTitleMounted(!0), () => e.setTitleMounted(!1)), []), e.getTitleId();
}
function Fg({ className: e, ...t }) {
  const n = DS(), o = So();
  return /* @__PURE__ */ l.jsx(re, {
    component: "h2",
    className: mo({ [ls.title]: !o.unstyled }, e),
    id: n,
    ...t
  });
}
Fg.displayName = "@mantine/core/ModalBaseTitle";
function OS({ children: e }) {
  return /* @__PURE__ */ l.jsx(l.Fragment, { children: e });
}
const zS = {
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
var _g = { root: "m_8bffd616" };
const Rn = Bu((e) => {
  const t = ie("Flex", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, gap: c, rowGap: d, columnGap: u, align: p, justify: h, wrap: m, direction: v, attributes: y, ...x } = t, w = Ve({
    name: "Flex",
    classes: _g,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i
  }), C = Nr(), j = og(), k = aj({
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
    data: zS
  }), E = ij(), M = E && k.hasResponsiveStyles ? lj(k.styles, k.media) : j;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [k.hasResponsiveStyles && /* @__PURE__ */ l.jsx(Vu, {
    selector: `.${M}`,
    styles: k.styles,
    media: k.media,
    deduplicate: E
  }), /* @__PURE__ */ l.jsx(re, {
    ...w("root", {
      className: M,
      style: Hu(k.inlineStyles)
    }),
    ...x
  })] });
});
Rn.classes = _g;
Rn.displayName = "@mantine/core/Flex";
function FS(e, t) {
  if (!t || !e) return !1;
  let n = t.parentNode;
  for (; n != null; ) {
    if (n === e) return !0;
    n = n.parentNode;
  }
  return !1;
}
function _S({ target: e, parent: t, ref: n, displayAfterTransitionEnd: o, onTransitionStart: r, onTransitionEnd: s }) {
  const a = g.useRef(-1), i = g.useRef(e), [c, d] = g.useState(!1), [u, p] = g.useState(typeof o == "boolean" ? o : !1), h = () => {
    if (!e || !t || !n.current) return;
    const x = e.getBoundingClientRect(), w = t.getBoundingClientRect(), C = t.offsetWidth === 0 ? 1 : w.width / t.offsetWidth, j = t.offsetHeight === 0 ? 1 : w.height / t.offsetHeight, k = window.getComputedStyle(e), E = window.getComputedStyle(t), M = Ao(k.borderTopWidth) + Ao(E.borderTopWidth), L = Ao(k.borderLeftWidth) + Ao(E.borderLeftWidth), R = {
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
        FS(w.target, t) && (m(), p(!1));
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
  }, [s]), Cj(() => {
    cg() !== "test" && d(!0);
  }, 20, { autoInvoke: !0 }), Tj((x) => {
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
var Bg = { root: "m_96b553a6" };
const Vg = We((e, { transitionDuration: t }, { shouldReduceMotion: n }) => ({ root: { "--transition-duration": e.respectReducedMotion && n ? "0ms" : typeof t == "number" ? `${t}ms` : t || "150ms" } })), Zl = be((e) => {
  const t = ie("FloatingIndicator", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, target: c, parent: d, transitionDuration: u, mod: p, displayAfterTransitionEnd: h, onTransitionStart: m, onTransitionEnd: v, attributes: y, ref: x, ...w } = t, C = _u(), j = Ve({
    name: "FloatingIndicator",
    classes: Bg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i,
    varsResolver: Vg,
    stylesCtx: { shouldReduceMotion: C }
  }), k = g.useRef(null), { initialized: E, hidden: M } = _S({
    target: c,
    parent: d,
    ref: k,
    displayAfterTransitionEnd: h,
    onTransitionStart: m,
    onTransitionEnd: v
  }), L = ut(x, k);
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
Zl.displayName = "@mantine/core/FloatingIndicator";
Zl.classes = Bg;
Zl.varsResolver = Vg;
const [BS, Ku] = jo("Accordion component was not found in the tree"), [VS, Hg] = jo("Accordion.Item component was not found in the tree");
var Fa = {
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
const Gu = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, chevron: a, icon: i, onClick: c, onKeyDown: d, children: u, disabled: p, mod: h, ...m } = ie("AccordionControl", null, e), { value: v } = Hg(), y = Ku(), x = y.isItemActive(v), w = typeof y.order == "number", C = `h${y.order}`, j = /* @__PURE__ */ l.jsxs(Hn, {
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
    onKeyDown: xm({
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
Gu.displayName = "@mantine/core/AccordionControl";
Gu.classes = Fa;
const Yu = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, value: a, mod: i, ...c } = ie("AccordionItem", null, e), d = Ku();
  return /* @__PURE__ */ l.jsx(VS, {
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
Yu.displayName = "@mantine/core/AccordionItem";
Yu.classes = Fa;
const Xu = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, keepMounted: i, keepMountedMode: c, ...d } = ie("AccordionPanel", null, e), { value: u } = Hg(), p = Ku();
  return /* @__PURE__ */ l.jsx(ug, {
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
Xu.displayName = "@mantine/core/AccordionPanel";
Xu.classes = Fa;
const HS = {
  multiple: !1,
  loop: !0,
  disableChevronRotation: !1,
  disableCollapse: !1,
  chevronPosition: "right",
  variant: "default",
  chevronSize: "auto",
  chevronIconSize: 16,
  keepMountedMode: "activity"
}, qg = We((e, { transitionDuration: t, chevronSize: n, radius: o }) => ({ root: {
  "--accordion-transition-duration": t === void 0 ? void 0 : `${t}ms`,
  "--accordion-chevron-size": n === void 0 ? void 0 : Qe(n),
  "--accordion-radius": o === void 0 ? void 0 : Bt(o)
} })), _e = Yo((e) => {
  const t = ie("Accordion", HS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: c, multiple: d, value: u, defaultValue: p, onChange: h, id: m, loop: v, transitionDuration: y, disableChevronRotation: x, disableCollapse: w, chevronPosition: C, chevronSize: j, order: k, chevron: E, variant: M, radius: L, chevronIconSize: R, attributes: $, keepMounted: T, keepMountedMode: B, ...z } = t, F = hn(m), [D, H] = It({
    value: u,
    defaultValue: p,
    finalValue: d ? [] : null,
    onChange: h
  }), _ = (P) => Array.isArray(D) ? D.includes(P) : P === D, I = (P) => {
    if (!Array.isArray(D) && w && P === D) return;
    const O = Array.isArray(D) ? D.includes(P) ? D.filter((q) => q !== P) : [...D, P] : P === D ? null : P;
    H(O);
  }, N = Ve({
    name: "Accordion",
    classes: Fa,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: $,
    vars: i,
    varsResolver: qg
  });
  return /* @__PURE__ */ l.jsx(BS, {
    value: {
      isItemActive: _,
      onChange: I,
      getControlId: al(`${F}-control`, "Accordion.Item component was rendered with invalid value or without value"),
      getRegionId: al(`${F}-panel`, "Accordion.Item component was rendered with invalid value or without value"),
      chevron: E === null ? null : E || /* @__PURE__ */ l.jsx(jm, { size: R }),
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
      id: F,
      ...z,
      variant: M,
      "data-accordion": !0,
      children: c
    })
  });
});
_e.classes = Fa;
_e.varsResolver = qg;
_e.displayName = "@mantine/core/Accordion";
_e.Item = Yu;
_e.Panel = Xu;
_e.Control = Gu;
_e.Chevron = jm;
var Ug = {
  root: "m_66836ed3",
  wrapper: "m_a5d60502",
  body: "m_667c2793",
  title: "m_6a03f287",
  label: "m_698f4f23",
  icon: "m_667f2a6a",
  message: "m_7fa78076",
  closeButton: "m_87f54839"
};
const Wg = We((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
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
}), _a = be((e) => {
  const t = ie("Alert", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, radius: c, color: d, title: u, children: p, id: h, icon: m, withCloseButton: v, onClose: y, closeButtonLabel: x, variant: w, autoContrast: C, role: j, attributes: k, ...E } = t, M = Ve({
    name: "Alert",
    classes: Ug,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    vars: i,
    varsResolver: Wg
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
_a.classes = Ug;
_a.varsResolver = Wg;
_a.displayName = "@mantine/core/Alert";
function Kg(e) {
  return typeof e == "string" ? {
    value: e,
    label: e
  } : typeof e == "object" && "value" in e && !("label" in e) ? {
    value: e.value,
    label: `${e.value}`,
    disabled: e.disabled
  } : typeof e == "object" && "group" in e ? {
    group: e.group,
    items: e.items.map((t) => Kg(t))
  } : typeof e == "number" || typeof e == "bigint" || typeof e == "boolean" ? {
    value: e,
    label: `${e}`
  } : e;
}
function Gg(e) {
  return e ? e.map((t) => Kg(t)) : [];
}
function Yg(e) {
  return e.reduce((t, n) => "group" in n ? {
    ...t,
    ...Yg(n.items)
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
const qS = { error: null }, Xg = We((e, { size: t, color: n }) => ({ chevron: {
  "--combobox-chevron-size": Ye(t, "combobox-chevron-size"),
  "--combobox-chevron-color": n ? jt(n, e) : void 0
} })), Ba = be((e) => {
  const t = ie("ComboboxChevron", qS, e), { size: n, error: o, style: r, className: s, classNames: a, styles: i, unstyled: c, vars: d, attributes: u, mod: p, ...h } = t, m = Ve({
    name: "ComboboxChevron",
    classes: Ot,
    props: t,
    style: r,
    className: s,
    classNames: a,
    styles: i,
    unstyled: c,
    vars: d,
    varsResolver: Xg,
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
Ba.classes = Ot;
Ba.varsResolver = Xg;
Ba.displayName = "@mantine/core/ComboboxChevron";
const [US, ln] = jo("Combobox component was not found in tree");
function Jg({ onMouseDown: e, onClick: t, onClear: n, ...o }) {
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
Jg.displayName = "@mantine/core/ComboboxClearButton";
const Ju = be((e) => {
  const { classNames: t, styles: n, className: o, style: r, hidden: s, ...a } = ie("ComboboxDropdown", null, e), i = ln();
  return /* @__PURE__ */ l.jsx(nn.Dropdown, {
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
Ju.classes = Ot;
Ju.displayName = "@mantine/core/ComboboxDropdown";
const WS = { refProp: "ref" }, Zg = be((e) => {
  const { children: t, refProp: n, ref: o } = ie("ComboboxDropdownTarget", WS, e);
  if (ln(), !lx(t)) throw new Error("Combobox.DropdownTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return /* @__PURE__ */ l.jsx(nn.Target, {
    ref: o,
    refProp: n,
    children: t
  });
});
Zg.displayName = "@mantine/core/ComboboxDropdownTarget";
const Zu = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ComboboxEmpty", null, e), i = ln();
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
Zu.classes = Ot;
Zu.displayName = "@mantine/core/ComboboxEmpty";
function Qu({ onKeyDown: e, onClick: t, withKeyboardNavigation: n, withAriaAttributes: o, withExpandedAttribute: r, targetType: s, autoComplete: a }) {
  const i = ln(), [c, d] = g.useState(null), u = (m) => {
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
const KS = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, Qg = be((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: c, ...d } = ie("ComboboxEventsTarget", KS, e), u = Fl(t);
  if (!u) throw new Error("Combobox.EventsTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const p = ln(), h = Qu({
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
    [n]: ut(c, p.store.targetRef, Pu(u))
  });
});
Qg.displayName = "@mantine/core/ComboboxEventsTarget";
const ef = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ComboboxFooter", null, e), i = ln();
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
ef.classes = Ot;
ef.displayName = "@mantine/core/ComboboxFooter";
const tf = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, label: i, id: c, ...d } = ie("ComboboxGroup", null, e), u = ln(), p = hn(c), h = i != null && i !== !1 && i !== "";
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
tf.classes = Ot;
tf.displayName = "@mantine/core/ComboboxGroup";
const nf = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ComboboxHeader", null, e), i = ln();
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
nf.classes = Ot;
nf.displayName = "@mantine/core/ComboboxHeader";
function ev({ value: e, valuesDivider: t = ",", ...n }) {
  return /* @__PURE__ */ l.jsx("input", {
    type: "hidden",
    value: Array.isArray(e) ? e.join(t) : e ? `${e}` : "",
    ...n
  });
}
ev.displayName = "@mantine/core/ComboboxHiddenInput";
const of = be((e) => {
  const t = ie("ComboboxOption", null, e), { classNames: n, className: o, style: r, styles: s, vars: a, onClick: i, id: c, active: d, onMouseDown: u, onMouseOver: p, disabled: h, selected: m, mod: v, ...y } = t, x = ln(), w = g.useId(), C = c || w;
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
of.classes = Ot;
of.displayName = "@mantine/core/ComboboxOption";
const rf = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, id: s, onMouseDown: a, labelledBy: i, ...c } = ie("ComboboxOptions", null, e), d = ln(), u = hn(s);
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
rf.classes = Ot;
rf.displayName = "@mantine/core/ComboboxOptions";
const GS = {
  withAriaAttributes: !0,
  withKeyboardNavigation: !0
}, sf = be((e) => {
  const { classNames: t, styles: n, unstyled: o, vars: r, withAriaAttributes: s, onKeyDown: a, onClick: i, withKeyboardNavigation: c, size: d, ref: u, ...p } = ie("ComboboxSearch", GS, e), h = ln(), m = h.getStyles("search"), v = Qu({
    targetType: "input",
    withAriaAttributes: s,
    withKeyboardNavigation: c,
    withExpandedAttribute: !1,
    onKeyDown: a,
    onClick: i,
    autoComplete: "off"
  });
  return /* @__PURE__ */ l.jsx(dn, {
    ref: ut(u, h.store.searchRef),
    classNames: [{ input: m.className }, t],
    styles: [{ input: m.style }, n],
    size: d || h.size,
    ...v,
    ...p,
    __staticSelector: "Combobox"
  });
});
sf.classes = Ot;
sf.displayName = "@mantine/core/ComboboxSearch";
const YS = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, tv = be((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: c, ...d } = ie("ComboboxTarget", YS, e), u = Fl(t);
  if (!u) throw new Error("Combobox.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const p = ln(), h = Qu({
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
  return /* @__PURE__ */ l.jsx(nn.Target, {
    refProp: n,
    ref: ut(c, p.store.targetRef),
    children: m
  });
});
tv.displayName = "@mantine/core/ComboboxTarget";
function XS(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function JS(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function ZS(e) {
  for (let t = 0; t < e.length; t += 1) if (!e[t].hasAttribute("data-combobox-disabled")) return t;
  return -1;
}
function af({ defaultOpened: e, opened: t, onOpenedChange: n, onDropdownClose: o, onDropdownOpen: r, loop: s = !0, scrollBehavior: a = "instant" } = {}) {
  const [i, c] = It({
    value: t,
    defaultValue: e,
    finalValue: !1,
    onChange: n
  }), d = g.useRef(null), u = g.useRef(-1), p = g.useRef(null), h = g.useRef(null), m = g.useRef(-1), v = g.useRef(-1), y = g.useRef(-1), x = g.useCallback((_ = "unknown") => {
    i || (c(!0), r?.(_));
  }, [
    c,
    r,
    i
  ]), w = g.useCallback((_ = "unknown") => {
    i && (c(!1), o?.(_));
  }, [
    c,
    o,
    i
  ]), C = g.useCallback((_ = "unknown") => {
    i ? w(_) : x(_);
  }, [
    w,
    x,
    i
  ]), j = g.useCallback(() => {
    const _ = Dn(h.current);
    Ii(`#${d.current} [data-combobox-selected]`, _)?.removeAttribute("data-combobox-selected");
  }, []), k = g.useCallback((_) => {
    const I = Dn(h.current), N = Ii(`#${d.current}`, I), P = N ? eo("[data-combobox-option]", N) : null;
    if (!P) return null;
    const O = _ >= P.length ? 0 : _ < 0 ? P.length - 1 : _;
    return u.current = O, P?.[O] && !P[O].hasAttribute("data-combobox-disabled") ? (j(), P[O].setAttribute("data-combobox-selected", "true"), P[O].scrollIntoView({
      block: "nearest",
      behavior: a
    }), P[O].id) : null;
  }, [a, j]), E = g.useCallback(() => {
    const _ = Dn(h.current), I = Ii(`#${d.current} [data-combobox-active]`, _);
    if (I) {
      const N = eo(`#${d.current} [data-combobox-option]`, _).findIndex((P) => P === I);
      return k(N);
    }
    return k(0);
  }, [k]), M = g.useCallback(() => {
    const _ = Dn(h.current), I = eo(`#${d.current} [data-combobox-option]`, _);
    return k(JS(u.current, I, s));
  }, [k, s]), L = g.useCallback(() => {
    const _ = Dn(h.current), I = eo(`#${d.current} [data-combobox-option]`, _);
    return k(XS(u.current, I, s));
  }, [k, s]), R = g.useCallback(() => {
    const _ = Dn(h.current), I = eo(`#${d.current} [data-combobox-option]`, _);
    return k(ZS(I));
  }, [k]), $ = g.useCallback((_ = "selected", I) => {
    if (typeof _ == "number") {
      u.current = _;
      const N = Dn(h.current), P = eo(`#${d.current} [data-combobox-option]`, N);
      I?.scrollIntoView && P[_]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
      return;
    }
    y.current = window.setTimeout(() => {
      const N = Dn(h.current), P = eo(`#${d.current} [data-combobox-option]`, N), O = P.findIndex((q) => q.hasAttribute(`data-combobox-${_}`));
      u.current = O, I?.scrollIntoView && P[O]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
    }, 0);
  }, []), T = g.useCallback(() => {
    u.current = -1, j();
  }, [j]), B = g.useCallback(() => {
    const _ = Dn(h.current);
    eo(`#${d.current} [data-combobox-option]`, _)?.[u.current]?.click();
  }, []), z = g.useCallback((_) => {
    d.current = _;
  }, []), F = g.useCallback(() => {
    m.current = window.setTimeout(() => p.current?.focus(), 0);
  }, []), D = g.useCallback(() => {
    v.current = window.setTimeout(() => h.current?.focus(), 0);
  }, []), H = g.useCallback(() => u.current, []);
  return g.useEffect(() => () => {
    window.clearTimeout(m.current), window.clearTimeout(v.current), window.clearTimeout(y.current);
  }, []), {
    dropdownOpened: i,
    openDropdown: x,
    closeDropdown: w,
    toggleDropdown: C,
    selectedOptionIndex: u.current,
    getSelectedOptionIndex: H,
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
    focusSearchInput: F,
    targetRef: h,
    focusTarget: D
  };
}
const QS = {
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
}, nv = We((e, { size: t, dropdownPadding: n }) => ({
  options: {
    "--combobox-option-fz": rl(t),
    "--combobox-option-padding": Ye(t, "combobox-option-padding")
  },
  dropdown: {
    "--combobox-padding": n === void 0 ? void 0 : Qe(n),
    "--combobox-option-fz": rl(t),
    "--combobox-option-padding": Ye(t, "combobox-option-padding")
  }
})), De = (e) => {
  const t = ie("Combobox", QS, e), { classNames: n, styles: o, unstyled: r, children: s, store: a, vars: i, onOptionSubmit: c, onClose: d, size: u, dropdownPadding: p, resetSelectionOnOptionHover: h, __staticSelector: m, readOnly: v, attributes: y, floatingHeight: x, middlewares: w, ...C } = t, j = x === "viewport" ? {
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
  } : w, k = af(), E = a || k, M = Ve({
    name: m || "Combobox",
    classes: Ot,
    props: t,
    classNames: n,
    styles: o,
    unstyled: r,
    attributes: y,
    vars: i,
    varsResolver: nv
  }), L = () => {
    d?.(), E.closeDropdown();
  };
  return /* @__PURE__ */ l.jsx(US, {
    value: {
      getStyles: M,
      store: E,
      onOptionSubmit: c,
      size: u,
      resetSelectionOnOptionHover: h,
      readOnly: v,
      floatingHeight: x
    },
    children: /* @__PURE__ */ l.jsx(nn, {
      opened: E.dropdownOpened,
      ...C,
      middlewares: j,
      onChange: (R) => !R && L(),
      withRoles: !1,
      unstyled: r,
      children: s
    })
  });
}, ek = (e) => e;
De.extend = ek;
De.classes = Ot;
De.varsResolver = nv;
De.displayName = "@mantine/core/Combobox";
De.Target = tv;
De.Dropdown = Ju;
De.Options = rf;
De.Option = of;
De.Search = sf;
De.Empty = Zu;
De.Chevron = Ba;
De.Footer = ef;
De.Header = nf;
De.EventsTarget = Qg;
De.DropdownTarget = Zg;
De.Group = tf;
De.ClearButton = Jg;
De.HiddenInput = ev;
function ov({ children: e, role: t }) {
  const n = g.use(cj);
  return n ? /* @__PURE__ */ l.jsx("div", {
    role: t,
    "aria-labelledby": n.labelId,
    "aria-describedby": n.describedBy,
    children: e
  }) : /* @__PURE__ */ l.jsx(l.Fragment, { children: e });
}
const lf = g.createContext(null), tk = { hiddenInputValuesSeparator: "," }, cf = Yo(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, readOnly: i, name: c, hiddenInputValuesSeparator: d, hiddenInputProps: u, maxSelectedValues: p, disabled: h, ...m } = ie("CheckboxGroup", tk, e), [v, y] = It({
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
  return /* @__PURE__ */ l.jsx(lf, {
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
      children: [/* @__PURE__ */ l.jsx(ov, {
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
cf.classes = dn.Wrapper.classes;
cf.displayName = "@mantine/core/CheckboxGroup";
var rv = { card: "m_26775b0a" };
const sv = g.createContext(null), nk = { withBorder: !0 }, av = We((e, { radius: t }) => ({ card: { "--card-radius": Bt(t) } })), Ql = be((e) => {
  const t = ie("CheckboxCard", nk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: c, mod: d, withBorder: u, value: p, onClick: h, defaultChecked: m, onChange: v, indeterminate: y, attributes: x, ...w } = t, C = Ve({
    name: "CheckboxCard",
    classes: rv,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: x,
    vars: i,
    varsResolver: av,
    rootSelector: "card"
  }), j = g.use(lf), k = typeof c == "boolean" ? c : j ? j.value.includes(p || "") : void 0, [E, M] = It({
    value: k,
    defaultValue: m,
    finalValue: !1,
    onChange: v
  });
  return /* @__PURE__ */ l.jsx(sv, {
    value: {
      checked: E,
      indeterminate: y
    },
    children: /* @__PURE__ */ l.jsx(Hn, {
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
Ql.displayName = "@mantine/core/CheckboxCard";
Ql.classes = rv;
Ql.varsResolver = av;
var iv = {
  indicator: "m_5e5256ee",
  icon: "m_1b1c543a",
  "indicator--outline": "m_76e20374"
};
const ok = {
  icon: Sm,
  variant: "filled",
  radius: "sm"
}, lv = We((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = Wl({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--checkbox-size": Ye(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : Bt(t),
    "--checkbox-color": s === "outline" ? c : jt(n, e),
    "--checkbox-icon-color": r ? jt(r, e) : za(a, e) ? Is({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), ec = be((e) => {
  const t = ie("CheckboxIndicator", ok, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: c, indeterminate: d, radius: u, color: p, iconColor: h, autoContrast: m, checked: v, mod: y, variant: x, disabled: w, attributes: C, ...j } = t, k = Ve({
    name: "CheckboxIndicator",
    classes: iv,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: C,
    vars: i,
    varsResolver: lv,
    rootSelector: "indicator"
  }), E = g.use(sv), M = typeof d == "boolean" ? d : E?.indeterminate, L = typeof v == "boolean" || typeof d == "boolean" ? v || d : E?.checked || E?.indeterminate || !1;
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
ec.displayName = "@mantine/core/CheckboxIndicator";
ec.classes = iv;
ec.varsResolver = lv;
var cv = {
  root: "m_5f75b09e",
  body: "m_5f6e695e",
  labelWrapper: "m_d3ea56bb",
  label: "m_8ee546b8",
  description: "m_328f68c0",
  error: "m_8e8a99cc"
};
const rk = cv;
function df({ __staticSelector: e, __stylesApiProps: t, className: n, classNames: o, styles: r, unstyled: s, children: a, label: i, description: c, id: d, disabled: u, error: p, size: h, labelPosition: m = "left", bodyElement: v = "div", labelElement: y = "label", variant: x, style: w, vars: C, mod: j, attributes: k, ...E }) {
  const M = Ve({
    name: e,
    props: t,
    className: n,
    style: w,
    classes: cv,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: k
  }), L = c ? `${d}-description` : void 0, R = p && typeof p != "boolean" ? `${d}-error` : void 0;
  return /* @__PURE__ */ l.jsx(re, {
    ...M("root"),
    __vars: {
      "--label-fz": rl(h),
      "--label-lh": Ye(h, "label-lh")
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
df.displayName = "@mantine/core/InlineInput";
var dv = {
  root: "m_bf2d988c",
  inner: "m_26062bec",
  input: "m_26063560",
  icon: "m_bf295423",
  "input--outline": "m_215c4542"
};
const sk = {
  labelPosition: "right",
  icon: Sm,
  withErrorStyles: !0,
  variant: "filled",
  radius: "sm"
}, uv = We((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = Wl({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--checkbox-size": Ye(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : Bt(t),
    "--checkbox-color": s === "outline" ? c : jt(n, e),
    "--checkbox-icon-color": r ? jt(r, e) : za(a, e) ? Is({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), Ln = be((e) => {
  const t = ie("Checkbox", sk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, label: d, id: u, size: p, radius: h, wrapperProps: m, checked: v, labelPosition: y, description: x, error: w, disabled: C, variant: j, indeterminate: k, icon: E, rootRef: M, iconColor: L, onChange: R, autoContrast: $, mod: T, attributes: B, readOnly: z, onClick: F, withErrorStyles: D, ref: H, ..._ } = t, I = g.useRef(null), N = g.use(lf), P = p || N?.size, O = Ve({
    name: "Checkbox",
    props: t,
    classes: dv,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: B,
    vars: i,
    varsResolver: uv
  }), { styleProps: q, rest: A } = rg(_), V = hn(u), U = [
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
  }, [k]), /* @__PURE__ */ l.jsx(df, {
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
    ...q,
    ...m,
    children: /* @__PURE__ */ l.jsxs(re, {
      ...O("inner"),
      mod: { labelPosition: y },
      children: [/* @__PURE__ */ l.jsx(re, {
        component: "input",
        id: V,
        ref: ut(I, H),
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
        "aria-describedby": U,
        disabled: de,
        inert: A.inert,
        type: "checkbox",
        onClick: (ue) => {
          z && Q.checked === void 0 && ue.preventDefault(), F?.(ue);
        }
      }), /* @__PURE__ */ l.jsx(E, {
        indeterminate: k,
        ...O("icon")
      })]
    })
  });
});
Ln.classes = {
  ...dv,
  ...rk
};
Ln.varsResolver = uv;
Ln.displayName = "@mantine/core/Checkbox";
Ln.Group = cf;
Ln.Indicator = ec;
Ln.Card = Ql;
function da(e) {
  return "group" in e;
}
function fv({ options: e, search: t, limit: n }) {
  const o = t.trim().toLowerCase(), r = [];
  for (let s = 0; s < e.length; s += 1) {
    const a = e[s];
    if (r.length === n) return r;
    da(a) && r.push({
      group: a.group,
      items: fv({
        options: a.items,
        search: t,
        limit: n - r.length
      })
    }), da(a) || a.label.toLowerCase().includes(o) && r.push(a);
  }
  return r;
}
function ak(e) {
  if (e.length === 0) return !0;
  for (const t of e)
    if (!("group" in t) || t.items.length > 0) return !1;
  return !0;
}
function pv(e, t = /* @__PURE__ */ new Set()) {
  if (Array.isArray(e))
    for (const n of e) if (da(n)) pv(n.items, t);
    else {
      if (typeof n.value > "u") throw new Error("[@mantine/core] Each option must have value property");
      if (t.has(n.value)) throw new Error(`[@mantine/core] Duplicate options are not supported. Option with value "${n.value}" was provided more than once`);
      t.add(n.value);
    }
}
function ik(e, t) {
  return Array.isArray(e) ? e.includes(t) : e === t;
}
function hv({ data: e, withCheckIcon: t, withAlignedLabels: n, value: o, checkIconPosition: r, unstyled: s, renderOption: a }) {
  if (!da(e)) {
    const c = ik(o, e.value), d = t && (c ? /* @__PURE__ */ l.jsx(km, { className: Ot.optionsDropdownCheckIcon }) : n ? /* @__PURE__ */ l.jsx("div", { className: Ot.optionsDropdownCheckPlaceholder }) : null), u = /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      r === "left" && d,
      /* @__PURE__ */ l.jsx("span", { children: e.label }),
      r === "right" && d
    ] });
    return /* @__PURE__ */ l.jsx(De.Option, {
      value: e.value,
      disabled: e.disabled,
      className: mo({ [Ot.optionsDropdownOption]: !s }),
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
  const i = e.items.map((c) => /* @__PURE__ */ l.jsx(hv, {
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
function lk({ data: e, hidden: t, hiddenWhenEmpty: n, filter: o, search: r, limit: s, maxDropdownHeight: a, floatingHeight: i, withScrollArea: c = !0, filterOptions: d = !0, withCheckIcon: u = !1, withAlignedLabels: p = !1, value: h, checkIconPosition: m, nothingFoundMessage: v, unstyled: y, labelId: x, renderOption: w, scrollAreaProps: C, "aria-label": j }) {
  const k = ln();
  pv(e);
  const E = typeof r == "string" ? (o || fv)({
    options: e,
    search: d ? r : "",
    limit: s ?? 1 / 0
  }) : e, M = ak(E), L = E.map((R, $) => /* @__PURE__ */ l.jsx(hv, {
    data: R,
    withCheckIcon: u,
    withAlignedLabels: p,
    value: h,
    checkIconPosition: m,
    unstyled: y,
    renderOption: w
  }, da(R) ? `group-${typeof R.group == "string" ? R.group : $}` : `${R.value}`));
  return /* @__PURE__ */ l.jsx(De.Dropdown, {
    hidden: t || n && M,
    "data-composed": !0,
    children: /* @__PURE__ */ l.jsxs(De.Options, {
      labelledBy: x,
      "aria-label": j,
      children: [c ? /* @__PURE__ */ l.jsx(Kn.Autosize, {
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
var mv = {
  root: "m_347db0ec",
  "root--dot": "m_fbd81e3d",
  label: "m_5add502a",
  section: "m_91fdda9b"
};
const gv = We((e, { radius: t, color: n, gradient: o, variant: r, size: s, autoContrast: a, circle: i }) => {
  const c = e.variantColorResolver({
    color: n || e.primaryColor,
    theme: e,
    gradient: o,
    variant: r || "filled",
    autoContrast: a
  });
  return { root: {
    "--badge-height": Ye(s, "badge-height"),
    "--badge-padding-x": Ye(s, "badge-padding-x"),
    "--badge-fz": Ye(s, "badge-fz"),
    "--badge-radius": i || t === void 0 ? void 0 : Bt(t),
    "--badge-bg": n || r ? c.background : void 0,
    "--badge-color": n || r ? c.color : void 0,
    "--badge-bd": n || r ? c.border : void 0,
    "--badge-dot-color": r === "dot" ? jt(n, e) : void 0
  } };
}), tc = Bu((e) => {
  const t = ie("Badge", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, radius: c, color: d, gradient: u, leftSection: p, rightSection: h, children: m, variant: v, fullWidth: y, autoContrast: x, circle: w, mod: C, attributes: j, ...k } = t, E = Ve({
    name: "Badge",
    props: t,
    classes: mv,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: j,
    vars: i,
    varsResolver: gv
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
tc.classes = mv;
tc.varsResolver = gv;
tc.displayName = "@mantine/core/Badge";
function ck(e) {
  const t = e.currentTarget;
  return Dn(t).activeElement !== t;
}
var vv = {
  root: "m_de3d2490",
  colorOverlay: "m_862f3d1b",
  shadowOverlay: "m_98ae7f22",
  alphaOverlay: "m_95709ac0",
  childrenOverlay: "m_93e74e3"
};
const zp = { withShadow: !0 }, yv = We((e, { radius: t, size: n }) => ({ root: {
  "--cs-radius": t === void 0 ? void 0 : Bt(t),
  "--cs-size": Qe(n)
} })), Pr = Bu((e) => {
  const t = ie("ColorSwatch", zp, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, radius: d, withShadow: u, children: p, attributes: h, ...m } = ie("ColorSwatch", zp, t), v = Ve({
    name: "ColorSwatch",
    props: t,
    classes: vv,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: h,
    vars: i,
    varsResolver: yv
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
Pr.classes = vv;
Pr.varsResolver = yv;
Pr.displayName = "@mantine/core/ColorSwatch";
function cn(e, t = 0, n = 10 ** t) {
  return Math.round(n * e) / n;
}
function dk({ h: e, s: t, l: n, a: o }) {
  const r = t * ((n < 50 ? n : 100 - n) / 100);
  return {
    h: e,
    s: r > 0 ? 2 * r / (n + r) * 100 : 0,
    v: n + r,
    a: o
  };
}
const uk = {
  grad: 360 / 400,
  turn: 360,
  rad: 360 / (Math.PI * 2)
};
function fk(e, t = "deg") {
  return Number(e) * (uk[t] || 1);
}
const pk = /hsla?\(?\s*(-?\d*\.?\d+)(deg|rad|grad|turn)?[,\s]+(-?\d*\.?\d+)%?[,\s]+(-?\d*\.?\d+)%?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function Fp(e) {
  const t = pk.exec(e);
  return t ? dk({
    h: fk(t[1], t[2]),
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
function Ad({ r: e, g: t, b: n, a: o }) {
  const r = Math.max(e, t, n), s = r - Math.min(e, t, n), a = s ? r === e ? (t - n) / s : r === t ? 2 + (n - e) / s : 4 + (e - t) / s : 0;
  return {
    h: cn(60 * (a < 0 ? a + 6 : a), 3),
    s: cn(r ? s / r * 100 : 0, 3),
    v: cn(r / 255 * 100, 3),
    a: o
  };
}
function Ld(e) {
  const t = e[0] === "#" ? e.slice(1) : e;
  return t.length === 3 ? Ad({
    r: parseInt(t[0] + t[0], 16),
    g: parseInt(t[1] + t[1], 16),
    b: parseInt(t[2] + t[2], 16),
    a: 1
  }) : Ad({
    r: parseInt(t.slice(0, 2), 16),
    g: parseInt(t.slice(2, 4), 16),
    b: parseInt(t.slice(4, 6), 16),
    a: 1
  });
}
function hk(e) {
  const t = e[0] === "#" ? e.slice(1) : e, n = (s) => cn(parseInt(s, 16) / 255, 3);
  if (t.length === 4) {
    const s = t.slice(0, 3), a = n(t[3] + t[3]);
    return {
      ...Ld(s),
      a
    };
  }
  const o = t.slice(0, 6), r = n(t.slice(6, 8));
  return {
    ...Ld(o),
    a: r
  };
}
const mk = /rgba?\(?\s*(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function _p(e) {
  const t = mk.exec(e);
  return t ? Ad({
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
const bv = {
  hex: /^#?([0-9A-F]{3}){1,2}$/i,
  hexa: /^#?([0-9A-F]{4}){1,2}$/i,
  rgb: /^rgb\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  rgba: /^rgba\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  hsl: /hsl\(\s*(\d+)\s*,\s*(\d+(?:\.\d+)?%)\s*,\s*(\d+(?:\.\d+)?%)\)/i,
  hsla: /^hsla\((\d+),\s*([\d.]+)%,\s*([\d.]+)%,\s*(\d*(?:\.\d+)?)\)$/i
}, gk = {
  hex: Ld,
  hexa: hk,
  rgb: _p,
  rgba: _p,
  hsl: Fp,
  hsla: Fp
};
function Zs(e) {
  for (const [, t] of Object.entries(bv)) if (t.test(e)) return !0;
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
  for (const [n, o] of Object.entries(bv)) if (o.test(t)) return gk[n](t);
  return {
    h: 0,
    s: 0,
    v: 0,
    a: 1
  };
}
const nc = g.createContext(null);
function uf({ position: e, ...t }) {
  return /* @__PURE__ */ l.jsx(re, {
    __vars: {
      "--thumb-y-offset": `${e.y * 100}%`,
      "--thumb-x-offset": `${e.x * 100}%`
    },
    ...t
  });
}
uf.displayName = "@mantine/core/ColorPickerThumb";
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
const Ms = be((e) => {
  const t = ie("ColorSlider", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, onChange: c, onChangeEnd: d, maxValue: u, round: p, size: h = "md", focusable: m = !0, value: v, overlays: y, thumbColor: x = "transparent", onScrubStart: w, onScrubEnd: C, __staticSelector: j = "ColorPicker", attributes: k, ref: E, ...M } = t, L = Ve({
    name: j,
    classes: oc,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    rootSelector: "slider"
  }), R = g.use(nc)?.getStyles || L, $ = Nr(), [T, B] = g.useState({
    y: 0,
    x: v / u
  }), z = g.useRef(T), F = (N) => p ? Math.round(N * u) : N * u, { ref: D } = lg(({ x: N, y: P }) => {
    z.current = {
      x: N,
      y: P
    }, c?.(F(N));
  }, {
    onScrubEnd: () => {
      const { x: N } = z.current;
      d?.(F(N)), C?.();
    },
    onScrubStart: w
  });
  is(() => {
    B({
      y: 0,
      x: v / u
    });
  }, [v]);
  const H = (N, P) => {
    N.preventDefault();
    const O = ig(P);
    c?.(F(O.x)), d?.(F(O.x));
  }, _ = (N) => {
    switch (N.key) {
      case "ArrowRight":
        H(N, {
          x: T.x + 0.05,
          y: T.y
        });
        break;
      case "ArrowLeft":
        H(N, {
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
    ref: ut(D, E),
    ...R("slider"),
    size: h,
    role: "slider",
    "aria-valuenow": v,
    "aria-valuemax": u,
    "aria-valuemin": 0,
    tabIndex: m ? 0 : -1,
    onKeyDown: _,
    "data-focus-ring": $.focusRing,
    __vars: { "--cp-thumb-size": `var(--cp-thumb-size-${h})` },
    children: [I, /* @__PURE__ */ l.jsx(uf, {
      position: T,
      ...R("thumb", { style: {
        top: Qe(1),
        background: x
      } })
    })]
  });
});
Ms.displayName = "@mantine/core/ColorSlider";
Ms.classes = oc;
const vk = { __staticSelector: "AlphaSlider" }, ff = be((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = ie("AlphaSlider", vk, e);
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
ff.displayName = "@mantine/core/AlphaSlider";
ff.classes = Ms.classes;
function wv({ h: e, s: t, v: n, a: o }) {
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
function Bp(e, t) {
  const { r: n, g: o, b: r, a: s } = wv(e);
  return t ? `rgba(${n}, ${o}, ${r}, ${cn(s, 2)})` : `rgb(${n}, ${o}, ${r})`;
}
function Vp({ h: e, s: t, v: n, a: o }, r) {
  const s = (200 - t) * n / 100, a = {
    h: Math.round(e),
    s: Math.round(s > 0 && s < 200 ? t * n / 100 / (s <= 100 ? s : 200 - s) * 100 : 0),
    l: Math.round(s / 2)
  };
  return r ? `hsla(${a.h}, ${a.s}%, ${a.l}%, ${cn(o, 2)})` : `hsl(${a.h}, ${a.s}%, ${a.l}%)`;
}
function Li(e) {
  const t = e.toString(16);
  return t.length < 2 ? `0${t}` : t;
}
function xv(e) {
  const { r: t, g: n, b: o } = wv(e);
  return `#${Li(t)}${Li(n)}${Li(o)}`;
}
function yk(e) {
  const t = Math.round(e.a * 255);
  return `${xv(e)}${Li(t)}`;
}
const Gc = {
  hex: xv,
  hexa: (e) => yk(e),
  rgb: (e) => Bp(e, !1),
  rgba: (e) => Bp(e, !0),
  hsl: (e) => Vp(e, !1),
  hsla: (e) => Vp(e, !0)
};
function Sn(e, t) {
  return t ? e in Gc ? Gc[e](t) : Gc.hex(t) : "#000000";
}
const bk = { __staticSelector: "HueSlider" }, pf = be((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = ie("HueSlider", bk, e);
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
pf.displayName = "@mantine/core/HueSlider";
pf.classes = Ms.classes;
function jv({ className: e, onChange: t, onChangeEnd: n, value: o, saturationLabel: r, focusable: s = !0, size: a, color: i, onScrubStart: c, onScrubEnd: d, ...u }) {
  const { getStyles: p } = g.use(nc), [h, m] = g.useState({
    x: o.s / 100,
    y: 1 - o.v / 100
  }), v = g.useRef(h), { ref: y } = lg(({ x: C, y: j }) => {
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
    const k = ig(j);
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
    "aria-valuetext": Sn("rgba", o),
    tabIndex: s ? 0 : -1,
    onKeyDown: w,
    children: [
      /* @__PURE__ */ l.jsx("div", { ...p("saturationOverlay", { style: { backgroundColor: `hsl(${o.h}, 100%, 50%)` } }) }),
      /* @__PURE__ */ l.jsx("div", { ...p("saturationOverlay", { style: { backgroundImage: "linear-gradient(90deg, #fff, transparent)" } }) }),
      /* @__PURE__ */ l.jsx("div", { ...p("saturationOverlay", { style: { backgroundImage: "linear-gradient(0deg, #000, transparent)" } }) }),
      /* @__PURE__ */ l.jsx(uf, {
        position: h,
        ...p("thumb", { style: { backgroundColor: i } })
      })
    ]
  });
}
jv.displayName = "@mantine/core/Saturation";
function Sv({ className: e, datatype: t, setValue: n, onChangeEnd: o, size: r, focusable: s, data: a, swatchesPerRow: i, value: c, ...d }) {
  const u = g.use(nc), p = a.map((h, m) => /* @__PURE__ */ g.createElement(Pr, {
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
  }, c === h && /* @__PURE__ */ l.jsx(km, {
    size: "35%",
    color: dj(h) < 0.5 ? "white" : "black"
  })));
  return /* @__PURE__ */ l.jsx(re, {
    ...u.getStyles("swatches"),
    ...d,
    children: p
  });
}
Sv.displayName = "@mantine/core/Swatches";
const wk = {
  swatchesPerRow: 7,
  withPicker: !0,
  focusable: !0,
  size: "md",
  __staticSelector: "ColorPicker"
}, kv = We((e, { size: t, swatchesPerRow: n }) => ({ wrapper: {
  "--cp-preview-size": Ye(t, "cp-preview-size"),
  "--cp-width": Ye(t, "cp-width"),
  "--cp-body-spacing": tn(t),
  "--cp-swatch-size": `${100 / n}%`,
  "--cp-thumb-size": Ye(t, "cp-thumb-size"),
  "--cp-saturation-height": Ye(t, "cp-saturation-height")
} })), rc = be((e) => {
  const t = ie("ColorPicker", wk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, format: c = "hex", value: d, defaultValue: u, onChange: p, onChangeEnd: h, withPicker: m, size: v, saturationLabel: y, hueLabel: x, alphaLabel: w, focusable: C, swatches: j, swatchesPerRow: k, fullWidth: E, onColorSwatchClick: M, __staticSelector: L, mod: R, attributes: $, name: T, hiddenInputProps: B, ...z } = t, F = Ve({
    name: L,
    props: t,
    classes: oc,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: $,
    rootSelector: "wrapper",
    vars: i,
    varsResolver: kv
  }), D = g.useRef(c || "hex"), H = g.useRef(""), _ = g.useRef(-1), I = g.useRef(!1), N = c === "hexa" || c === "rgba" || c === "hsla", [P, O, q] = It({
    value: d,
    defaultValue: u,
    finalValue: "#FFFFFF",
    onChange: p
  }), [A, V] = g.useState(rr(P)), U = () => {
    window.clearTimeout(_.current), I.current = !0;
  }, Q = () => {
    window.clearTimeout(_.current), _.current = window.setTimeout(() => {
      I.current = !1;
    }, 200);
  }, te = (de) => {
    V((ue) => {
      const $e = {
        ...ue,
        ...de
      };
      return H.current = Sn(D.current, $e), $e;
    }), O(H.current);
  };
  return is(() => {
    typeof d == "string" && Zs(d) && !I.current && V(rr(d));
  }, [d]), is(() => {
    D.current = c || "hex", O(Sn(D.current, A));
  }, [c]), /* @__PURE__ */ l.jsx(nc, {
    value: {
      getStyles: F,
      unstyled: a
    },
    children: /* @__PURE__ */ l.jsxs(re, {
      ...F("wrapper"),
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
        m && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(jv, {
          value: A,
          onChange: te,
          onChangeEnd: ({ s: de, v: ue }) => h?.(Sn(D.current, {
            ...A,
            s: de,
            v: ue
          })),
          color: P,
          size: v,
          focusable: C,
          saturationLabel: y,
          onScrubStart: U,
          onScrubEnd: Q
        }), /* @__PURE__ */ l.jsxs("div", {
          ...F("body"),
          children: [/* @__PURE__ */ l.jsxs("div", {
            ...F("sliders"),
            children: [/* @__PURE__ */ l.jsx(pf, {
              value: A.h,
              onChange: (de) => te({ h: de }),
              onChangeEnd: (de) => h?.(Sn(D.current, {
                ...A,
                h: de
              })),
              size: v,
              focusable: C,
              "aria-label": x,
              onScrubStart: U,
              onScrubEnd: Q
            }), N && /* @__PURE__ */ l.jsx(ff, {
              value: A.a,
              onChange: (de) => te({ a: de }),
              onChangeEnd: (de) => {
                h?.(Sn(D.current, {
                  ...A,
                  a: de
                }));
              },
              size: v,
              color: Sn("hex", A),
              focusable: C,
              "aria-label": w,
              onScrubStart: U,
              onScrubEnd: Q
            })]
          }), N && /* @__PURE__ */ l.jsx(Pr, {
            color: P,
            radius: "sm",
            size: "var(--cp-preview-size)",
            ...F("preview")
          })]
        })] }),
        Array.isArray(j) && /* @__PURE__ */ l.jsx(Sv, {
          data: j,
          swatchesPerRow: k,
          focusable: C,
          setValue: O,
          value: P,
          onChangeEnd: (de) => {
            const ue = Sn(c, rr(de));
            M?.(ue), h?.(ue), q || V(rr(de));
          }
        })
      ]
    })
  });
});
rc.classes = oc;
rc.varsResolver = kv;
rc.displayName = "@mantine/core/ColorPicker";
function xk({ style: e, ...t }) {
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
var Hp = {
  eyeDropperIcon: "m_b077c2bc",
  eyeDropperButton: "m_66a028b5",
  colorPreview: "m_c5ccdcab",
  dropdown: "m_5ece2cd7"
};
const qp = {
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
}, Cv = We((e, { size: t }) => ({
  eyeDropperIcon: { "--ci-eye-dropper-icon-size": Ye(t, "ci-eye-dropper-icon-size") },
  eyeDropperButton: { "--ci-button-size": Ye(t, "ci-button-size") },
  colorPreview: { "--ci-preview-size": Ye(t, "ci-preview-size") }
})), Va = be((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "ColorInput"
  ], qp, e), { classNames: n, styles: o, unstyled: r, disallowInput: s, fixOnBlur: a, popoverProps: i, withPreview: c, withEyeDropper: d, eyeDropperIcon: u, closeOnColorSwatchClick: p, eyeDropperButtonProps: h, value: m, defaultValue: v, onChange: y, onChangeEnd: x, onClick: w, onFocus: C, onBlur: j, inputProps: k, format: E = "hex", wrapperProps: M, readOnly: L, withPicker: R, swatches: $, disabled: T, leftSection: B, rightSection: z, swatchesPerRow: F, fullWidth: D, ...H } = fj("ColorInput", qp, e), _ = Ve({
    name: "ColorInput",
    props: t,
    classes: Hp,
    classNames: n,
    styles: o,
    unstyled: r,
    rootSelector: "wrapper",
    vars: t.vars,
    varsResolver: Cv
  }), { resolvedClassNames: I, resolvedStyles: N } = Kl({
    classNames: n,
    styles: o,
    props: t
  }), [P, O] = g.useState(!1), [q, A] = g.useState(""), [V, U] = It({
    value: m,
    defaultValue: v,
    finalValue: "",
    onChange: y
  }), { supported: Q, open: te } = Nj(), de = /* @__PURE__ */ l.jsx(Tn, {
    ...h,
    ..._("eyeDropperButton", {
      className: h?.className,
      style: h?.style
    }),
    variant: "subtle",
    color: "gray",
    unstyled: r,
    onClick: () => te().then((X) => {
      if (X?.sRGBHex) {
        const ae = Sn(E, rr(X.sRGBHex));
        U(ae), x?.(ae);
      }
    }).catch(() => {
    }),
    children: u || /* @__PURE__ */ l.jsx(xk, { ..._("eyeDropperIcon") })
  }), ue = (X) => {
    C?.(X), O(!0);
  }, $e = (X) => {
    a && U(q), j?.(X), O(!1);
  }, se = (X) => {
    w?.(X), O(!0);
  };
  return g.useEffect(() => {
    (Zs(V) || V.trim() === "") && A(V);
  }, [V]), is(() => {
    Zs(V) && U(Sn(E, rr(V)));
  }, [E]), /* @__PURE__ */ l.jsx(dn.Wrapper, {
    ...M,
    classNames: I,
    styles: N,
    __staticSelector: "ColorInput",
    children: /* @__PURE__ */ l.jsxs(nn, {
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
      children: [/* @__PURE__ */ l.jsx(nn.Target, { children: /* @__PURE__ */ l.jsx(dn, {
        autoComplete: "off",
        ...H,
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
          U(ae), Zs(ae) && x?.(Sn(E, rr(ae)));
        },
        leftSection: B || (c ? /* @__PURE__ */ l.jsx(Pr, {
          color: Zs(V) ? V : "#fff",
          size: "var(--ci-preview-size)",
          ..._("colorPreview")
        }) : null),
        readOnly: s || L,
        pointer: s,
        unstyled: r,
        rightSection: z || (d && !T && !L && Q ? de : null)
      }) }), /* @__PURE__ */ l.jsx(nn.Dropdown, {
        onMouseDown: (X) => X.preventDefault(),
        className: Hp.dropdown,
        children: /* @__PURE__ */ l.jsx(rc, {
          __staticSelector: "ColorInput",
          value: V,
          onChange: U,
          onChangeEnd: x,
          format: E,
          swatches: $,
          swatchesPerRow: F,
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
Va.classes = an.classes;
Va.varsResolver = Cv;
Va.displayName = "@mantine/core/ColorInput";
var Ev = {
  root: "m_3eebeb36",
  label: "m_9e365f20"
};
const jk = { orientation: "horizontal" }, Nv = We((e, { color: t, variant: n, size: o }) => ({ root: {
  "--divider-color": t ? jt(t, e) : void 0,
  "--divider-border-style": n,
  "--divider-size": Ye(o, "divider-size")
} })), sc = be((e) => {
  const t = ie("Divider", jk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, orientation: d, label: u, labelPosition: p, mod: h, attributes: m, ...v } = t, y = Ve({
    name: "Divider",
    classes: Ev,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: m,
    vars: i,
    varsResolver: Nv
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
sc.classes = Ev;
sc.varsResolver = Nv;
sc.displayName = "@mantine/core/Divider";
const Pv = Yo((e) => {
  const { onChange: t, children: n, multiple: o, accept: r, name: s, form: a, resetRef: i, disabled: c, capture: d, inputProps: u, ref: p, ...h } = ie("FileButton", null, e), m = g.useRef(null), v = () => {
    !c && m.current?.click();
  }, y = (w) => {
    if (w.currentTarget.files === null) return t(o ? [] : null);
    t(o ? Array.from(w.currentTarget.files) : w.currentTarget.files[0] || null);
  };
  return Cm(i, () => {
    m.current && (m.current.value = "");
  }), /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx("input", {
    style: { display: "none" },
    type: "file",
    accept: r,
    multiple: o,
    onChange: y,
    ref: ut(p, m),
    name: s,
    form: a,
    capture: d,
    ...u
  }), n({
    onClick: v,
    ...h
  })] });
});
Pv.displayName = "@mantine/core/FileButton";
const Sk = ({ value: e }) => /* @__PURE__ */ l.jsx("div", {
  style: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },
  children: Array.isArray(e) ? e.map((t) => t.name).join(", ") : e?.name
}), kk = {
  valueComponent: Sk,
  size: "sm"
}, ac = Yo((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "FileInput"
  ], kk, e), { unstyled: n, vars: o, onChange: r, value: s, defaultValue: a, multiple: i, accept: c, name: d, form: u, valueComponent: p, clearable: h, clearSectionMode: m, clearButtonProps: v, readOnly: y, capture: x, fileInputProps: w, rightSection: C, size: j, placeholder: k, component: E, resetRef: M, classNames: L, styles: R, attributes: $, ...T } = t, B = g.useRef(null), { resolvedClassNames: z, resolvedStyles: F } = Kl({
    classNames: L,
    styles: R,
    props: t
  }), [D, H] = It({
    value: s,
    defaultValue: a,
    onChange: r,
    finalValue: i ? [] : null
  }), _ = Array.isArray(D) ? D.length !== 0 : D !== null, I = /* @__PURE__ */ l.jsx(Ul, {
    ...v,
    variant: "subtle",
    onClick: () => H(i ? [] : null),
    size: j,
    unstyled: n
  }), N = h && _ && !y;
  return g.useEffect(() => {
    (Array.isArray(D) && D.length === 0 || D === null) && B.current?.();
  }, [D]), /* @__PURE__ */ l.jsx(Pv, {
    onChange: H,
    multiple: i,
    accept: c,
    name: d,
    form: u,
    resetRef: ut(B, M),
    disabled: y,
    capture: x,
    inputProps: w,
    children: (P) => /* @__PURE__ */ l.jsx(an, {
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
      children: _ ? /* @__PURE__ */ l.jsx(p, { value: D }) : /* @__PURE__ */ l.jsx(dn.Placeholder, {
        __staticSelector: "FileInput",
        classNames: z,
        styles: F,
        attributes: $,
        children: k
      })
    })
  });
});
ac.classes = an.classes;
ac.displayName = "@mantine/core/FileInput";
const Ck = [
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
], Up = {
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
  Object.keys(Up).forEach((t) => {
    e.style.setProperty(t, Up[t], "important");
  });
}
function Ek(e) {
  const t = window.getComputedStyle(e);
  if (t === null) return null;
  const n = {};
  for (const o of Ck) n[o] = t[o];
  return n.boxSizing === "" ? null : {
    sizingStyle: n,
    paddingSize: parseFloat(n.paddingBottom) + parseFloat(n.paddingTop),
    borderSize: parseFloat(n.borderBottomWidth) + parseFloat(n.borderTopWidth)
  };
}
let yt = null;
function Nk(e, t, n = 1, o = 1 / 0) {
  yt || (yt = document.createElement("textarea"), yt.setAttribute("tabindex", "-1"), yt.setAttribute("aria-hidden", "true"), yt.setAttribute("aria-label", "autosize measurement"), Wp(yt)), yt.parentNode === null && document.body.appendChild(yt);
  const { paddingSize: r, borderSize: s, sizingStyle: a } = e, { boxSizing: i } = a;
  Object.keys(a).forEach((h) => {
    yt.style[h] = a[h];
  }), Wp(yt), yt.value = t;
  let c = i === "border-box" ? yt.scrollHeight + s : yt.scrollHeight - r;
  yt.value = t, c = i === "border-box" ? yt.scrollHeight + s : yt.scrollHeight - r, yt.value = "x";
  const d = yt.scrollHeight - r;
  let u = d * n;
  i === "border-box" && (u = u + r + s), c = Math.max(u, c);
  let p = d * o;
  return i === "border-box" && (p = p + r + s), c = Math.min(p, c), [c, d];
}
function Pk({ maxRows: e, minRows: t, onChange: n, ref: o, ...r }) {
  const s = r.value !== void 0, a = g.useRef(null), i = ut(a, o), c = g.useRef(0), d = g.useRef(0), u = () => {
    const m = a.current;
    if (!m) return;
    const v = Ek(m);
    if (!v) return;
    const [y] = Nk(v, m.value || m.placeholder || "x", t, e);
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
  ], null, e), d = t && cg() !== "test", u = d ? {
    maxRows: n,
    minRows: o
  } : {};
  return /* @__PURE__ */ l.jsx(an, {
    component: d ? Pk : "textarea",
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
mr.classes = an.classes;
mr.displayName = "@mantine/core/Textarea";
const [Tk, As] = jo("Modal component was not found in tree");
var ko = {
  root: "m_9df02822",
  content: "m_54c44539",
  inner: "m_1f958f16",
  header: "m_d0e2b9cd"
};
const ic = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalBody", null, e), i = As();
  return /* @__PURE__ */ l.jsx(Lg, {
    ...i.getStyles("body", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
ic.classes = ko;
ic.displayName = "@mantine/core/ModalBody";
const lc = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalCloseButton", null, e), i = As();
  return /* @__PURE__ */ l.jsx($g, {
    ...i.getStyles("close", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
lc.classes = ko;
lc.displayName = "@mantine/core/ModalCloseButton";
const cc = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, __hidden: i, ...c } = ie("ModalContent", null, e), d = As(), u = d.scrollAreaComponent || OS;
  return /* @__PURE__ */ l.jsx(Dg, {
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
cc.classes = ko;
cc.displayName = "@mantine/core/ModalContent";
const dc = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalHeader", null, e), i = As();
  return /* @__PURE__ */ l.jsx(Og, {
    ...i.getStyles("header", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
dc.classes = ko;
dc.displayName = "@mantine/core/ModalHeader";
const uc = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalOverlay", null, e), i = As();
  return /* @__PURE__ */ l.jsx(zg, {
    ...i.getStyles("overlay", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
uc.classes = ko;
uc.displayName = "@mantine/core/ModalOverlay";
const Rk = {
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
}, Tv = We((e, { radius: t, size: n, yOffset: o, xOffset: r }) => ({ root: {
  "--modal-radius": t === void 0 ? void 0 : Bt(t),
  "--modal-size": Ye(n, "modal-size"),
  "--modal-y-offset": Qe(o),
  "--modal-x-offset": Qe(r)
} })), Ha = be((e) => {
  const t = ie("ModalRoot", Rk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, yOffset: c, scrollAreaComponent: d, radius: u, fullScreen: p, centered: h, xOffset: m, __staticSelector: v, attributes: y, ...x } = t, w = Ve({
    name: v,
    classes: ko,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i,
    varsResolver: Tv
  });
  return /* @__PURE__ */ l.jsx(Tk, {
    value: {
      yOffset: c,
      scrollAreaComponent: d,
      getStyles: w,
      fullScreen: p
    },
    children: /* @__PURE__ */ l.jsx(Ag, {
      ...w("root"),
      "data-full-screen": p || void 0,
      "data-centered": h || void 0,
      "data-offset-scrollbars": d === Kn.Autosize || void 0,
      unstyled: a,
      ...x
    })
  });
});
Ha.classes = ko;
Ha.varsResolver = Tv;
Ha.displayName = "@mantine/core/ModalRoot";
const Rv = g.createContext(null);
function Iv({ children: e }) {
  const [t, n] = g.useState([]), [o, r] = g.useState(Sr("modal")), [s] = g.useState(() => /* @__PURE__ */ new WeakSet());
  return /* @__PURE__ */ l.jsx(Rv, {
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
Iv.displayName = "@mantine/core/ModalStack";
const fc = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalTitle", null, e), i = As();
  return /* @__PURE__ */ l.jsx(Fg, {
    ...i.getStyles("title", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
fc.classes = ko;
fc.displayName = "@mantine/core/ModalTitle";
const Ik = {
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
}, ft = be((e) => {
  const { title: t, withOverlay: n, overlayProps: o, withCloseButton: r, closeButtonProps: s, children: a, radius: i, opened: c, stackId: d, zIndex: u, ...p } = ie("Modal", Ik, e), h = g.use(Rv), m = !!t || r, v = h && d ? {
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
  ]), /* @__PURE__ */ l.jsxs(Ha, {
    radius: i,
    opened: c,
    zIndex: h && d ? h.getZIndex(d) : u,
    ...p,
    ...v,
    children: [n && /* @__PURE__ */ l.jsx(uc, {
      visible: y,
      transitionProps: h && d ? { duration: 0 } : void 0,
      ...o
    }), /* @__PURE__ */ l.jsxs(cc, {
      radius: i,
      __hidden: h && d && c ? d !== h.currentId : !1,
      children: [m && /* @__PURE__ */ l.jsxs(dc, { children: [t && /* @__PURE__ */ l.jsx(fc, { children: t }), r && /* @__PURE__ */ l.jsx(lc, { ...s })] }), /* @__PURE__ */ l.jsx(ic, { children: a })]
    })]
  });
});
ft.classes = ko;
ft.displayName = "@mantine/core/Modal";
ft.Root = Ha;
ft.Overlay = uc;
ft.Content = cc;
ft.Body = ic;
ft.Header = dc;
ft.Title = fc;
ft.CloseButton = lc;
ft.Stack = Iv;
function Mk(e, t) {
  const n = t.trim().toLowerCase();
  if (n === "") return;
  const o = Object.values(e).filter((r) => !r.disabled && r.label.trim().toLowerCase() === n);
  return o.length === 1 ? o[0] : void 0;
}
function Ak(e) {
  return "group" in e;
}
function hf({ data: e }) {
  if (Ak(e)) {
    const r = e.items.map((s) => /* @__PURE__ */ l.jsx(hf, { data: s }, s.value));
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
hf.displayName = "@mantine/core/NativeSelectOption";
const Lk = {
  size: "sm",
  rightSectionPointerEvents: "none"
}, Wo = be((e) => {
  const { data: t, children: n, size: o, error: r, rightSection: s, unstyled: a, ...i } = ie([
    "Input",
    "InputWrapper",
    "NativeSelect"
  ], Lk, e), c = Gg(t).map((d, u) => /* @__PURE__ */ l.jsx(hf, { data: d }, u));
  return /* @__PURE__ */ l.jsx(an, {
    component: "select",
    ...i,
    __staticSelector: "NativeSelect",
    size: o,
    pointer: !0,
    error: r,
    unstyled: a,
    rightSection: s || /* @__PURE__ */ l.jsx(Ba, {
      size: o,
      error: r,
      unstyled: a
    }),
    children: n || c
  });
});
Wo.classes = an.classes;
Wo.displayName = "@mantine/core/NativeSelect";
function Mv(e, t) {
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
function Io() {
}
function $k(e) {
  var t, n = void 0;
  return function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t && o.length === t.length && o.every(function(s, a) {
      return s === t[a];
    }) || (t = o, n = e.apply(void 0, o)), n;
  };
}
function ua(e) {
  return !!(e || "").match(/\d/);
}
function Lo(e) {
  return e == null;
}
function Dk(e) {
  return typeof e == "number" && isNaN(e);
}
function Av(e) {
  return Lo(e) || Dk(e) || typeof e == "number" && !isFinite(e);
}
function Lv(e) {
  return e.replace(/[-[\]/{}()*+?.\\^$|]/g, "\\$&");
}
function Ok(e) {
  switch (e) {
    case "lakh":
      return /(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g;
    case "wan":
      return /(\d)(?=(\d{4})+(?!\d))/g;
    default:
      return /(\d)(?=(\d{3})+(?!\d))/g;
  }
}
function zk(e, t, n) {
  var o = Ok(n), r = e.search(/[1-9]/);
  return r = r === -1 ? e.length : r, e.substring(0, r) + e.substring(r, e.length).replace(o, "$1" + t);
}
function Kp(e) {
  var t = g.useRef(e);
  t.current = e;
  var n = g.useRef(function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t.current.apply(t, o);
  });
  return n.current;
}
function mf(e, t) {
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
function Fk(e) {
  if (!e)
    return e;
  var t = e[0] === "-";
  t && (e = e.substring(1, e.length));
  var n = e.split("."), o = n[0].replace(/^0+/, "") || "0", r = n[1] || "";
  return (t ? "-" : "") + o + (r ? "." + r : "");
}
function $v(e, t, n) {
  for (var o = "", r = n ? "0" : "", s = 0; s <= t - 1; s++)
    o += e[s] || r;
  return o;
}
function Gp(e, t) {
  return Array(t + 1).join(e);
}
function Dv(e) {
  var t = e + "", n = t[0] === "-" ? "-" : "";
  n && (t = t.substring(1));
  var o = t.split(/[eE]/g), r = o[0], s = o[1];
  if (s = Number(s), !s)
    return n + r;
  r = r.replace(".", "");
  var a = 1 + s, i = r.length;
  return a < 0 ? r = "0." + Gp("0", Math.abs(a)) + r : a >= i ? r = r + Gp("0", a - i) : r = (r.substring(0, a) || "0") + "." + r.substring(a), n + r;
}
function Yp(e, t, n) {
  if (["", "-"].indexOf(e) !== -1)
    return e;
  var o = (e.indexOf(".") !== -1 || n) && t, r = mf(e), s = r.beforeDecimal, a = r.afterDecimal, i = r.hasNegation, c = parseFloat("0." + (a || "0")), d = a.length <= t ? "0." + a : c.toFixed(t), u = d.split("."), p = s;
  s && Number(u[0]) && (p = s.split("").reverse().reduce(function(y, x, w) {
    return y.length > w ? (Number(y[0]) + Number(x)).toString() + y.substring(1, y.length) : x + y;
  }, u[0]));
  var h = $v(u[1] || "", t, n), m = i ? "-" : "", v = o ? "." : "";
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
var Ov = $k(function(e, t) {
  for (var n = 0, o = 0, r = e.length, s = t.length; e[n] === t[n] && n < r; )
    n++;
  for (; e[r - 1 - o] === t[s - 1 - o] && s - o > n && r - o > n; )
    o++;
  return {
    from: { start: n, end: r - o },
    to: { start: n, end: s - o }
  };
}), _k = function(e, t) {
  var n = Math.min(e.selectionStart, t);
  return {
    from: { start: n, end: e.selectionEnd },
    to: { start: n, end: t }
  };
};
function Bk(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function Yc(e) {
  return Math.max(e.selectionStart, e.selectionEnd);
}
function Vk() {
  return typeof navigator < "u" && !(navigator.platform && /iPhone|iPod/.test(navigator.platform));
}
function Hk(e) {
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
function qk(e) {
  var t = e.currentValue, n = e.formattedValue, o = e.currentValueIndex, r = e.formattedValueIndex;
  return t[o] === n[r];
}
function Uk(e, t, n, o, r, s, a) {
  a === void 0 && (a = qk);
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
function Xp(e, t, n, o) {
  var r = e.length;
  if (t = Bk(t, 0, r), o === "left") {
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
function Wk(e) {
  for (var t = Array.from({ length: e.length + 1 }).map(function() {
    return !0;
  }), n = 0, o = t.length; n < o; n++)
    t[n] = !!(ua(e[n]) || ua(e[n - 1]));
  return t;
}
function zv(e, t, n, o, r, s) {
  s === void 0 && (s = Io);
  var a = Kp(function(v, y) {
    var x, w;
    return Av(v) ? (w = "", x = "") : typeof v == "number" || y ? (w = typeof v == "number" ? Dv(v) : v, x = o(w)) : (w = r(v, void 0), x = o(w)), { formattedValue: x, numAsString: w };
  }), i = g.useState(function() {
    return a(Lo(e) ? t : e, n);
  }), c = i[0], d = i[1], u = Kp(function(v, y) {
    v.formattedValue !== c.formattedValue && d({
      formattedValue: v.formattedValue,
      numAsString: v.value
    }), s(v, y);
  }), p = e, h = n;
  Lo(e) && (p = c.numAsString, h = !0);
  var m = a(p, h);
  return g.useMemo(function() {
    d(m);
  }, [m.formattedValue]), g.useEffect(function() {
    if (!Lo(t) && Lo(e) && c.formattedValue !== "") {
      var v = parseFloat(c.numAsString);
      u({
        formattedValue: c.formattedValue,
        value: c.numAsString,
        floatValue: isNaN(v) ? void 0 : v
      }, { event: void 0, source: cs.props });
    }
  }, []), [c, u];
}
function Kk(e) {
  return e.replace(/[^0-9]/g, "");
}
function Gk(e) {
  return e;
}
function Yk(e) {
  var t = e.type;
  t === void 0 && (t = "text");
  var n = e.displayType;
  n === void 0 && (n = "input");
  var o = e.customInput, r = e.renderText, s = e.getInputRef, a = e.format;
  a === void 0 && (a = Gk);
  var i = e.removeFormatting;
  i === void 0 && (i = Kk);
  var c = e.defaultValue, d = e.valueIsNumericString, u = e.onValueChange, p = e.isAllowed, h = e.onChange;
  h === void 0 && (h = Io);
  var m = e.onKeyDown;
  m === void 0 && (m = Io);
  var v = e.onMouseUp;
  v === void 0 && (v = Io);
  var y = e.onFocus;
  y === void 0 && (y = Io);
  var x = e.onBlur;
  x === void 0 && (x = Io);
  var w = e.value, C = e.getCaretBoundary;
  C === void 0 && (C = Wk);
  var j = e.isValidInputCharacter;
  j === void 0 && (j = ua);
  var k = e.isCharacterSame, E = Mv(e, ["type", "displayType", "customInput", "renderText", "getInputRef", "format", "removeFormatting", "defaultValue", "valueIsNumericString", "onValueChange", "isAllowed", "onChange", "onKeyDown", "onMouseUp", "onFocus", "onBlur", "value", "getCaretBoundary", "isValidInputCharacter", "isCharacterSame"]), M = zv(w, c, !!d, a, i, u), L = M[0], R = L.formattedValue, $ = L.numAsString, T = M[1], B = g.useRef(), z = g.useRef({ formattedValue: R, numAsString: $ }), F = function(K, J) {
    z.current = { formattedValue: K.formattedValue, numAsString: K.value }, T(K, J);
  }, D = g.useState(!1), H = D[0], _ = D[1], I = g.useRef(null), N = g.useRef({
    setCaretTimeout: null,
    focusTimeout: null
  });
  g.useEffect(function() {
    return _(!0), function() {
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
  }, q = function(K, J, fe) {
    K.selectionStart === 0 && K.selectionEnd === K.value.length || (nr(K, J), N.current.setCaretTimeout = setTimeout(function() {
      K.value === fe && K.selectionStart !== J && nr(K, J);
    }, 0));
  }, A = function(K, J, fe) {
    return Xp(K, J, C(K), fe);
  }, V = function(K, J, fe) {
    var Te = C(J), Re = Uk(J, R, K, fe, Te, j, k);
    return Re = Xp(J, Re, Te), Re;
  }, U = function(K) {
    var J = K.formattedValue;
    J === void 0 && (J = "");
    var fe = K.input, Te = K.source, Re = K.event, me = K.numAsString, je;
    if (fe) {
      var at = K.inputValue || fe.value, Se = Yc(fe);
      fe.value = J, je = V(at, J, Se), je !== void 0 && q(fe, je, J);
    }
    J !== R && F(O(J, me), { event: Re, source: Te });
  };
  g.useEffect(function() {
    var K = z.current, J = K.formattedValue, fe = K.numAsString;
    (R !== J || $ !== fe) && F(O(R, $), {
      event: void 0,
      source: cs.props
    });
  }, [R, $]);
  var Q = I.current ? Yc(I.current) : void 0, te = typeof window < "u" ? g.useLayoutEffect : g.useEffect;
  te(function() {
    var K = I.current;
    if (R !== z.current.formattedValue && K) {
      var J = V(z.current.formattedValue, R, Q);
      K.value = R, q(K, J, R);
    }
  }, [R]);
  var de = function(K, J, fe) {
    var Te = J.target, Re = B.current ? _k(B.current, Te.selectionEnd) : Ov(R, K), me = Object.assign(Object.assign({}, Re), { lastValue: R }), je = i(K, me), at = P(je);
    if (je = i(at, void 0), p && !p(O(at, je))) {
      var Se = J.target, xe = Yc(Se), it = V(K, R, xe);
      return Se.value = R, q(Se, it, R), !1;
    }
    return U({
      formattedValue: at,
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
    var at = 0;
    fe === "Delete" && Te === Re && (at = 1);
    var Se = fe === "ArrowLeft" || fe === "ArrowRight";
    if (je === void 0 || Te !== Re && !Se) {
      m(K), ue(J, at);
      return;
    }
    var xe = je;
    if (Se) {
      var it = fe === "ArrowLeft" ? "left" : "right";
      xe = A(me, je, it), xe !== je && K.preventDefault();
    } else fe === "Delete" && !j(me[je]) ? xe = A(me, je, "right") : fe === "Backspace" && !j(me[je]) && (xe = A(me, je, "left"));
    xe !== je && q(J, xe, me), m(K), ue(J, at);
  }, X = function(K) {
    var J = K.target, fe = function() {
      var Te = J.selectionStart, Re = J.selectionEnd, me = J.value;
      if (me === void 0 && (me = ""), Te === Re) {
        var je = A(me, Te);
        je !== Te && q(J, je, me);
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
      je !== Te && !(Te === 0 && Re === me.length) && q(J, je, me), y(Object.assign(Object.assign({}, K), { currentTarget: fe }));
    }, 0);
  }, pe = function(K) {
    I.current = null, clearTimeout(N.current.focusTimeout), clearTimeout(N.current.setCaretTimeout), x(K);
  }, Ne = H && Vk() ? "numeric" : void 0, ne = Object.assign({ inputMode: Ne }, E, {
    type: t,
    value: R,
    onChange: $e,
    onKeyDown: se,
    onMouseUp: X,
    onFocus: ae,
    onBlur: pe
  });
  if (n === "text")
    return r ? Ur.createElement(Ur.Fragment, null, r(R, E) || null) : Ur.createElement("span", Object.assign({}, E, { ref: s }), R);
  if (o) {
    var Y = o;
    return Ur.createElement(Y, Object.assign({}, ne, { ref: s }));
  }
  return Ur.createElement("input", Object.assign({}, ne, { ref: s }));
}
function Jp(e, t) {
  var n = t.decimalScale, o = t.fixedDecimalScale, r = t.prefix;
  r === void 0 && (r = "");
  var s = t.suffix;
  s === void 0 && (s = "");
  var a = t.allowNegative, i = t.thousandsGroupStyle;
  if (i === void 0 && (i = "thousand"), e === "" || e === "-")
    return e;
  var c = pc(t), d = c.thousandSeparator, u = c.decimalSeparator, p = n !== 0 && e.indexOf(".") !== -1 || n && o, h = mf(e, a), m = h.beforeDecimal, v = h.afterDecimal, y = h.addNegation;
  return n !== void 0 && (v = $v(v, n, !!o)), d && (m = zk(m, d, i)), r && (m = r + m), s && (v = v + s), y && (m = "-" + m), e = m + (p && u || "") + v, e;
}
function pc(e) {
  var t = e.decimalSeparator;
  t === void 0 && (t = ".");
  var n = e.thousandSeparator, o = e.allowedDecimalSeparators;
  return n === !0 && (n = ","), o || (o = [t, "."]), {
    decimalSeparator: t,
    thousandSeparator: n,
    allowedDecimalSeparators: o
  };
}
function Xk(e, t) {
  e === void 0 && (e = "");
  var n = new RegExp("(-)"), o = new RegExp("(-)(.)*(-)"), r = n.test(e), s = o.test(e);
  return e = e.replace(/-/g, ""), r && !s && t && (e = "-" + e), e;
}
function Jk(e, t) {
  return new RegExp("(^-)|[0-9]|" + Lv(e), "g");
}
function Zk(e, t, n) {
  return e === "" ? !0 : !t?.match(/\d/) && !n?.match(/\d/) && typeof e == "string" && !isNaN(Number(e));
}
function Qk(e, t, n) {
  var o;
  t === void 0 && (t = Hk(e));
  var r = n.allowNegative, s = n.prefix;
  s === void 0 && (s = "");
  var a = n.suffix;
  a === void 0 && (a = "");
  var i = n.decimalScale, c = t.from, d = t.to, u = d.start, p = d.end, h = pc(n), m = h.allowedDecimalSeparators, v = h.decimalSeparator, y = e[p] === v;
  if (ua(e) && (e === s || e === a) && t.lastValue === "")
    return e;
  if (p - u === 1 && m.indexOf(e[u]) !== -1) {
    var x = i === 0 ? "" : v;
    e = e.substring(0, u) + x + e.substring(u + 1, e.length);
  }
  var w = function(I, N, P) {
    var O = !1, q = !1;
    s.startsWith("-") ? O = !1 : I.startsWith("--") ? (O = !1, q = !0) : a.startsWith("-") && I.length === a.length ? O = !1 : I[0] === "-" && (O = !0);
    var A = O ? 1 : 0;
    return q && (A = 2), A && (I = I.substring(A), N -= A, P -= A), { value: I, start: N, end: P, hasNegation: O };
  }, C = w(e, u, p), j = C.hasNegation;
  o = C, e = o.value, u = o.start, p = o.end;
  var k = w(t.lastValue, c.start, c.end), E = k.start, M = k.end, L = k.value, R = e.substring(u, p);
  e.length && L.length && (E > L.length - a.length || M < s.length) && !(R && a.startsWith(R)) && (e = L);
  var $ = 0;
  e.startsWith(s) ? $ += s.length : u < s.length && ($ = u), e = e.substring($), p -= $;
  var T = e.length, B = e.length - a.length;
  e.endsWith(a) ? T = B : (p > B || p > e.length - a.length) && (T = p), e = e.substring(0, T), e = Xk(j ? "-" + e : e, r), e = (e.match(Jk(v)) || []).join("");
  var z = e.indexOf(v);
  e = e.replace(new RegExp(Lv(v), "g"), function(I, N) {
    return N === z ? "." : "";
  });
  var F = mf(e, r), D = F.beforeDecimal, H = F.afterDecimal, _ = F.addNegation;
  return d.end - d.start < c.end - c.start && D === "" && y && !parseFloat(H) && (e = _ ? "-" : ""), e;
}
function eC(e, t) {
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
function tC(e) {
  var t = pc(e), n = t.thousandSeparator, o = t.decimalSeparator, r = e.prefix;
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
function nC(e) {
  e = tC(e), e.decimalSeparator, e.allowedDecimalSeparators, e.thousandsGroupStyle;
  var t = e.suffix, n = e.allowNegative, o = e.allowLeadingZeros, r = e.onKeyDown;
  r === void 0 && (r = Io);
  var s = e.onBlur;
  s === void 0 && (s = Io);
  var a = e.thousandSeparator, i = e.decimalScale, c = e.fixedDecimalScale, d = e.prefix;
  d === void 0 && (d = "");
  var u = e.defaultValue, p = e.value, h = e.valueIsNumericString, m = e.onValueChange, v = Mv(e, ["decimalSeparator", "allowedDecimalSeparators", "thousandsGroupStyle", "suffix", "allowNegative", "allowLeadingZeros", "onKeyDown", "onBlur", "thousandSeparator", "decimalScale", "fixedDecimalScale", "prefix", "defaultValue", "value", "valueIsNumericString", "onValueChange"]), y = pc(e), x = y.decimalSeparator, w = y.allowedDecimalSeparators, C = function(_) {
    return Jp(_, e);
  }, j = function(_, I) {
    return Qk(_, I, e);
  }, k = Lo(p) ? u : p, E = h ?? Zk(k, d, t);
  Lo(p) ? Lo(u) || (E = E || typeof u == "number") : E = E || typeof p == "number";
  var M = function(_) {
    return Av(_) ? _ : (typeof _ == "number" && (_ = Dv(_)), E && typeof i == "number" ? Yp(_, i, !!c) : _);
  }, L = zv(M(p), M(u), !!E, C, j, m), R = L[0], $ = R.numAsString, T = R.formattedValue, B = L[1], z = function(_) {
    var I = _.target, N = _.key, P = I.selectionStart, O = I.selectionEnd, q = I.value;
    if (q === void 0 && (q = ""), (N === "Backspace" || N === "Delete") && O < d.length && q !== "-") {
      _.preventDefault();
      return;
    }
    if (P !== O) {
      r(_);
      return;
    }
    N === "Backspace" && q[0] === "-" && P === d.length + 1 && n && nr(I, 1), i && c && (N === "Backspace" && q[P - 1] === x ? (nr(I, P - 1), _.preventDefault()) : N === "Delete" && q[P] === x && _.preventDefault()), w?.includes(N) && q[P] === x && nr(I, P + 1);
    var A = a === !0 ? "," : a;
    N === "Backspace" && q[P - 1] === A && nr(I, P - 1), N === "Delete" && q[P] === A && nr(I, P + 1), r(_);
  }, F = function(_) {
    var I = $;
    if (I.match(/\d/g) || (I = ""), o || (I = Fk(I)), c && i && (I = Yp(I, i, c)), I !== $) {
      var N = Jp(I, e);
      B({
        formattedValue: N,
        value: I,
        floatValue: parseFloat(I)
      }, {
        event: _,
        source: cs.event
      });
    }
    s(_);
  }, D = function(_) {
    return _ === x ? !0 : ua(_);
  }, H = function(_) {
    var I = _.currentValue, N = _.lastValue, P = _.formattedValue, O = _.currentValueIndex, q = _.formattedValueIndex, A = I[O], V = P[q], U = Ov(N, I), Q = U.to, te = function(de) {
      return j(de).indexOf(".") + d.length;
    };
    return p === 0 && c && i && I[Q.start] === x && te(I) < O && te(P) > q ? !1 : O >= Q.start && O < Q.end && w && w.includes(A) && V === x ? !0 : A === V;
  };
  return Object.assign(Object.assign({}, v), {
    value: T,
    valueIsNumericString: !1,
    isValidInputCharacter: D,
    isCharacterSame: H,
    onValueChange: B,
    format: C,
    removeFormatting: j,
    getCaretBoundary: function(_) {
      return eC(_, e);
    },
    onKeyDown: z,
    onBlur: F
  });
}
function oC(e) {
  var t = nC(e);
  return Ur.createElement(Yk, Object.assign({}, t));
}
function Zp(e, t) {
  return /\d/.test(e) || e === t;
}
function rC(e, t, n, o) {
  let r = 0;
  for (let s = 0; s < t && s < e.length; s += 1) Zp(e[s], o) && (r += 1);
  if (r === 0) return Math.min(t, n.length);
  for (let s = 0; s < n.length; s += 1) if (Zp(n[s], o) && (r -= 1, r === 0))
    return s + 1;
  return n.length;
}
function sC(e, t) {
  let n = 0;
  for (; t + n < e.length && /\d/.test(e[t + n]); ) n += 1;
  return n;
}
function aC(e, { decimalSeparator: t, thousandSeparator: n, allowedDecimalSeparators: o, thousandsGroupStyle: r }) {
  const s = new Set([...o, t].filter((m) => m.length === 1)), a = e.split(""), i = a.reduce((m, v, y) => (s.has(v) && m.push(y), m), []);
  if (i.length === 0) return e;
  const c = i[i.length - 1], d = a[c], u = i.filter((m) => a[m] === d).length, p = r === "wan" ? 4 : 3;
  let h = -1;
  return u === 1 && (d === t ? h = c : d === n ? h = sC(e, c + 1) === p ? -1 : c : h = c), a.map((m, v) => v === h ? t : s.has(m) && m !== n ? "" : m).join("");
}
function Qp({ direction: e, style: t, ...n }) {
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
var $d = {
  root: "m_e2f5cd4e",
  controls: "m_95e17d22",
  control: "m_80b4b171"
};
const iC = /^(0\.0*|-0(\.0*)?)$/, eh = /^-?0\d+(\.\d+)?\.?$/, lC = /\.\d*0$/, Fv = /^-?\d+\.$/;
function Dd(e) {
  return typeof e == "string" && e !== "" && !Number.isNaN(Number(e));
}
function Xc(e) {
  return typeof e == "bigint";
}
function Jc(e) {
  return typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : e === "" || Dd(e) && Number(e) < Number.MAX_SAFE_INTEGER;
}
function _v(e, t) {
  return e === "" || e === "-" || !t && e.startsWith("-") ? !1 : /^-?\d+$/.test(e);
}
function Zc(e, t) {
  return typeof e == "bigint" ? !0 : e === "" || _v(e, t);
}
function Qs(e) {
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
function cC(e) {
  return e.toString().replace(".", "").length;
}
function dC(e, t) {
  return (typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : !Number.isNaN(Number(e))) && !Number.isNaN(e) && cC(t) < 14 && t !== "";
}
function uC(e, t, n) {
  return e === void 0 ? !0 : (t === void 0 || e >= t) && (n === void 0 || e <= n);
}
const Qc = {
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
}, Bv = We((e, { size: t }) => ({ controls: { "--ni-chevron-size": Ye(t, "ni-chevron-size") } }));
function th(e, t) {
  return t ? `${e}.` : e;
}
function fC(e, t) {
  const n = Fv.test(e), o = t.trim ? e.replace(/^0+(?=\d)/, "") : e, r = parseFloat(o);
  if (Number.isNaN(r)) return o;
  if (!t.clamp) return t.trim ? th(r, n) : e;
  const s = r > Number.MAX_SAFE_INTEGER && t.max !== void 0 ? t.max : zo(r, t.min, t.max);
  return !t.trim && s === r ? e : th(s, n);
}
function pC(e, t) {
  if (e === "" || e === "-") return e;
  const n = Qs(e);
  return n === null ? e : t.clampBehavior === "blur" ? $i(n, t.min, t.max) : n;
}
const ds = Yo((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "NumberInput"
  ], Qc, e), { className: n, classNames: o, styles: r, unstyled: s, vars: a, onChange: i, onValueChange: c, value: d, defaultValue: u, max: p, min: h, step: m, hideControls: v, rightSection: y, isAllowed: x, clampBehavior: w, onBlur: C, allowDecimal: j, decimalScale: k, onKeyDown: E, onKeyDownCapture: M, handlersRef: L, startValue: R, disabled: $, rightSectionPointerEvents: T, allowNegative: B, readOnly: z, size: F, rightSectionWidth: D, stepHoldInterval: H, stepHoldDelay: _, allowLeadingZeros: I, withKeyboardEvents: N, trimLeadingZeroesOnBlur: P, allowedDecimalSeparators: O, selectAllOnFocus: q, onMinReached: A, onMaxReached: V, onFocus: U, attributes: Q, ref: te, ...de } = t, ue = B ?? !0, $e = I ?? !0, se = Ve({
    name: "NumberInput",
    classes: $d,
    props: t,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: Q,
    vars: a,
    varsResolver: Bv
  }), { resolvedClassNames: X, resolvedStyles: ae } = Kl({
    classNames: o,
    styles: r,
    props: t
  }), pe = g.useRef(Xc(d) || Xc(u) ? "bigint" : "number");
  Xc(d) ? pe.current = "bigint" : typeof d == "number" && (pe.current = "number");
  const Ne = pe.current === "bigint", [ne, Y] = It({
    value: d,
    defaultValue: u,
    finalValue: "",
    onChange: i
  }), K = _ !== void 0 && H !== void 0, J = g.useRef(null), fe = g.useRef(null), Te = g.useRef(0), Re = typeof h == "number" ? h : void 0, me = typeof p == "number" ? p : void 0, je = typeof m == "number" ? m : Qc.step, at = typeof R == "number" ? R : Qc.startValue, Se = pi(h), xe = pi(p), it = pi(m) ?? BigInt(1), Oe = pi(R) ?? BigInt(0), vn = (oe) => !_v(oe, ue) || $e && eh.test(oe) ? oe : Qs(oe) ?? oe, Yn = (oe) => {
    const ve = Number(oe);
    return Number.isSafeInteger(ve) ? ve : void 0;
  }, Ie = (oe, ve) => {
    ve.source === "event" && Y(Ne ? vn(oe.value) : dC(oe.floatValue, oe.value) && !iC.test(oe.value) && !($e && eh.test(oe.value)) && !lC.test(oe.value) && !Fv.test(oe.value) ? oe.floatValue : oe.value), c?.(oe, ve);
  }, Ke = (oe) => {
    const ve = String(oe).match(/(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/);
    return ve ? Math.max(0, (ve[1] ? ve[1].length : 0) - (ve[2] ? +ve[2] : 0)) : 0;
  }, gt = (oe) => {
    J.current && typeof oe < "u" && J.current.setSelectionRange(oe, oe);
  }, Co = g.useRef(Sd);
  Co.current = () => {
    if (Ne) {
      if (!Zc(ne, ue)) return;
      let lt;
      const tt = ne;
      if (typeof tt == "bigint") {
        const St = tt + it;
        xe !== void 0 && St > xe && V?.(), lt = xe !== void 0 && St > xe ? xe : St;
      } else if (typeof tt == "string" && tt !== "") {
        const St = Qs(tt);
        if (St === null) return;
        const bn = St + it;
        xe !== void 0 && bn > xe && V?.(), lt = xe !== void 0 && bn > xe ? xe : bn;
      } else lt = $i(Oe, Se, xe);
      const ct = lt.toString();
      Y(lt), c?.({
        floatValue: Yn(lt),
        formattedValue: ct,
        value: ct
      }, { source: "increment" }), setTimeout(() => gt(J.current?.value.length), 0);
      return;
    }
    if (!Jc(ne)) return;
    let oe;
    const ve = Ke(ne), No = Ke(je), Zn = Math.max(ve, No), Lt = 10 ** Zn;
    if (!Dd(ne) && (typeof ne != "number" || Number.isNaN(ne))) oe = zo(at, Re, me);
    else if (me !== void 0) {
      const lt = (Math.round(Number(ne) * Lt) + Math.round(je * Lt)) / Lt;
      lt > me && V?.(), oe = lt <= me ? lt : me;
    } else oe = (Math.round(Number(ne) * Lt) + Math.round(je * Lt)) / Lt;
    const vt = oe.toFixed(Zn);
    Y(parseFloat(vt)), c?.({
      floatValue: parseFloat(vt),
      formattedValue: vt,
      value: vt
    }, { source: "increment" }), setTimeout(() => gt(J.current?.value.length), 0);
  };
  const Xn = g.useRef(Sd);
  Xn.current = () => {
    if (Ne) {
      if (!Zc(ne, ue)) return;
      let tt;
      const ct = Se !== void 0 ? Se : ue ? void 0 : BigInt(0), St = ne;
      if (typeof St == "bigint") {
        const Po = St - it;
        ct !== void 0 && Po < ct && A?.(), tt = ct !== void 0 && Po < ct ? ct : Po;
      } else if (typeof St == "string" && St !== "") {
        const Po = Qs(St);
        if (Po === null) return;
        const Qo = Po - it;
        ct !== void 0 && Qo < ct && A?.(), tt = ct !== void 0 && Qo < ct ? ct : Qo;
      } else tt = $i(Oe, ct, xe);
      const bn = tt.toString();
      Y(tt), c?.({
        floatValue: Yn(tt),
        formattedValue: bn,
        value: bn
      }, { source: "decrement" }), setTimeout(() => gt(J.current?.value.length), 0);
      return;
    }
    if (!Jc(ne)) return;
    let oe;
    const ve = Re !== void 0 ? Re : ue ? Number.MIN_SAFE_INTEGER : 0, No = Ke(ne), Zn = Ke(je), Lt = Math.max(No, Zn), vt = 10 ** Lt;
    if (!Dd(ne) && typeof ne != "number" || Number.isNaN(ne)) oe = zo(at, ve, me);
    else {
      const tt = (Math.round(Number(ne) * vt) - Math.round(je * vt)) / vt;
      ve !== void 0 && tt < ve && A?.(), oe = ve !== void 0 && tt < ve ? ve : tt;
    }
    const lt = oe.toFixed(Lt);
    Y(parseFloat(lt)), c?.({
      floatValue: parseFloat(lt),
      formattedValue: lt,
      value: lt
    }, { source: "decrement" }), setTimeout(() => gt(J.current?.value.length), 0);
  };
  const pt = (oe) => {
    const ve = oe.clipboardData.getData("text"), No = de.decimalSeparator || ".", Zn = de.thousandSeparator === !0 ? "," : de.thousandSeparator === !1 ? void 0 : de.thousandSeparator, Lt = aC(ve, {
      decimalSeparator: No,
      thousandSeparator: Zn,
      allowedDecimalSeparators: O || [".", ","],
      thousandsGroupStyle: de.thousandsGroupStyle
    });
    if (Lt !== ve) {
      oe.preventDefault();
      const vt = J.current;
      if (vt) {
        const lt = vt.selectionStart ?? 0, tt = vt.selectionEnd ?? 0, ct = vt.value, St = ct.substring(0, lt) + Lt + ct.substring(tt);
        Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set?.call(vt, St), vt.dispatchEvent(new Event("change", { bubbles: !0 }));
        const bn = lt + Lt.length;
        setTimeout(() => gt(rC(St, bn, vt.value, No)), 0);
      }
    }
    de.onPaste?.(oe);
  }, Xt = (oe) => {
    E?.(oe), !(z || !N) && (oe.key === "ArrowUp" && (oe.preventDefault(), Co.current?.()), oe.key === "ArrowDown" && (oe.preventDefault(), Xn.current?.()));
  }, Eo = (oe) => {
    if (M?.(oe), oe.key === "Backspace") {
      const ve = J.current;
      ve && ve.selectionStart === 0 && ve.selectionStart === ve.selectionEnd && (oe.preventDefault(), window.setTimeout(() => gt(0), 0));
    }
  }, Jn = (oe) => {
    q && window.setTimeout(() => J.current?.select(), 0), U?.(oe);
  }, Zo = (oe) => {
    let ve = ne;
    Ne ? (w === "blur" && typeof ve == "bigint" && (ve = $i(ve, Se, xe)), P && typeof ve == "string" && (ve = pC(ve, {
      min: Se,
      max: xe,
      clampBehavior: w
    }))) : typeof ve == "number" ? w === "blur" && (ve = zo(ve, Re, me)) : typeof ve == "string" && (ve = fC(ve, {
      min: Re,
      max: me,
      trim: !!P && Ke(ve) < 15,
      clamp: w === "blur"
    })), ne !== ve && Y(ve), C?.(oe);
  };
  Cm(L, {
    increment: Co.current,
    decrement: Xn.current
  });
  const Dr = (oe) => {
    oe ? Co.current?.() : Xn.current?.(), Te.current += 1;
  }, Ae = (oe) => {
    if (Dr(oe), K) {
      const ve = typeof H == "number" ? H : H(Te.current);
      fe.current = window.setTimeout(() => Ae(oe), ve);
    }
  }, Ze = (oe, ve) => {
    oe.preventDefault(), J.current?.focus(), Dr(ve), K && (fe.current = window.setTimeout(() => Ae(ve), _));
  }, yn = () => {
    fe.current && window.clearTimeout(fe.current), fe.current = null, Te.current = 0;
  }, ai = /* @__PURE__ */ l.jsxs("div", {
    ...se("controls"),
    children: [/* @__PURE__ */ l.jsx(Hn, {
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
      children: /* @__PURE__ */ l.jsx(Qp, { direction: "up" })
    }), /* @__PURE__ */ l.jsx(Hn, {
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
      children: /* @__PURE__ */ l.jsx(Qp, { direction: "down" })
    })]
  });
  return /* @__PURE__ */ l.jsx(an, {
    component: oC,
    allowNegative: B,
    className: mo($d.root, n),
    size: F,
    ...de,
    inputMode: Ne ? "numeric" : "decimal",
    readOnly: z,
    disabled: $,
    value: typeof ne == "bigint" ? ne.toString() : ne,
    getInputRef: ut(te, J),
    onValueChange: Ie,
    rightSection: v || z || !(Ne ? Zc(ne, ue) : Jc(ne)) ? y : y || ai,
    classNames: X,
    styles: ae,
    unstyled: s,
    __staticSelector: "NumberInput",
    decimalScale: Ne ? 0 : j ? k : 0,
    onPaste: pt,
    onFocus: Jn,
    onKeyDown: Xt,
    onKeyDownCapture: Eo,
    rightSectionPointerEvents: T ?? ($ ? "none" : void 0),
    rightSectionWidth: D ?? `var(--ni-right-section-width-${F || "sm"})`,
    allowLeadingZeros: I,
    allowedDecimalSeparators: O,
    onBlur: Zo,
    attributes: Q,
    isAllowed: (oe) => {
      if (!(!x || x(oe))) return !1;
      if (w !== "strict") return !0;
      if (!Ne) return uC(oe.floatValue, Re, me);
      if (oe.value === "" || oe.value === "-") return !0;
      const ve = Qs(oe.value);
      return ve === null ? !0 : (Se === void 0 || ve >= Se) && (xe === void 0 || ve <= xe);
    }
  });
});
ds.classes = {
  ...an.classes,
  ...$d
};
ds.varsResolver = Bv;
ds.displayName = "@mantine/core/NumberInput";
const gf = g.createContext(null), vf = Yo(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, name: i, readOnly: c, disabled: d, ...u } = ie("RadioGroup", null, e), p = hn(i), [h, m] = It({
    value: t,
    defaultValue: n,
    finalValue: "",
    onChange: o
  }), v = (y) => !c && m(typeof y == "string" ? y : y.currentTarget.value);
  return /* @__PURE__ */ l.jsx(gf, {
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
      children: /* @__PURE__ */ l.jsx(ov, {
        role: "radiogroup",
        children: a
      })
    })
  });
}));
vf.classes = dn.Wrapper.classes;
vf.displayName = "@mantine/core/RadioGroup";
var Vv = { card: "m_9dc8ae12" };
const Hv = g.createContext(null), hC = { withBorder: !0 }, qv = We((e, { radius: t }) => ({ card: { "--card-radius": Bt(t) } })), hc = be((e) => {
  const t = ie("RadioCard", hC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: c, mod: d, withBorder: u, value: p, onClick: h, name: m, onKeyDown: v, attributes: y, ...x } = t, w = Ve({
    name: "RadioCard",
    classes: Vv,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i,
    varsResolver: qv,
    rootSelector: "card"
  }), { dir: C } = zl(), j = g.use(gf), k = typeof c == "boolean" ? c : j?.value === p || !1, E = m || j?.name, M = (L) => {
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
  return /* @__PURE__ */ l.jsx(Hv, {
    value: { checked: k },
    children: /* @__PURE__ */ l.jsx(Hn, {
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
hc.displayName = "@mantine/core/RadioCard";
hc.classes = Vv;
hc.varsResolver = qv;
var Uv = {
  indicator: "m_717d7ff6",
  icon: "m_3e4da632",
  "indicator--outline": "m_2980836c"
};
const mC = { icon: Em }, Wv = We((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = Wl({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--radio-size": Ye(o, "radio-size"),
    "--radio-radius": t === void 0 ? void 0 : Bt(t),
    "--radio-color": s === "outline" ? c : jt(n, e),
    "--radio-icon-size": typeof o == "number" ? `calc(${Ye(o, "radio-size")} * 0.4)` : Ye(o, "radio-icon-size"),
    "--radio-icon-color": r ? jt(r, e) : za(a, e) ? Is({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), mc = be((e) => {
  const t = ie("RadioIndicator", mC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: c, radius: d, color: u, iconColor: p, autoContrast: h, checked: m, mod: v, variant: y, disabled: x, attributes: w, ...C } = t, j = Ve({
    name: "RadioIndicator",
    classes: Uv,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: w,
    vars: i,
    varsResolver: Wv,
    rootSelector: "indicator"
  }), k = g.use(Hv), E = typeof m == "boolean" ? m : k?.checked || !1;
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
mc.displayName = "@mantine/core/RadioIndicator";
mc.classes = Uv;
mc.varsResolver = Wv;
var Kv = {
  root: "m_f3f1af94",
  inner: "m_89c4f5e4",
  icon: "m_f3ed6b2b",
  radio: "m_8a3dbb89",
  "radio--outline": "m_1bfe9d39"
};
const gC = {
  labelPosition: "right",
  withErrorStyles: !0
}, Gv = We((e, { size: t, radius: n, color: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = Wl({
    color: o || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--radio-size": Ye(t, "radio-size"),
    "--radio-radius": n === void 0 ? void 0 : Bt(n),
    "--radio-color": s === "outline" ? c : jt(o, e),
    "--radio-icon-color": r ? jt(r, e) : za(a, e) ? Is({
      color: o,
      theme: e,
      autoContrast: a
    }) : void 0,
    "--radio-icon-size": Ye(t, "radio-icon-size")
  } };
}), Qt = be((e) => {
  const t = ie("Radio", gC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, id: c, size: d, label: u, labelPosition: p, description: h, error: m, radius: v, color: y, variant: x, disabled: w, wrapperProps: C, icon: j = Em, rootRef: k, iconColor: E, onChange: M, mod: L, attributes: R, withErrorStyles: $, checked: T, ...B } = t, z = Ve({
    name: "Radio",
    classes: Kv,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: R,
    vars: i,
    varsResolver: Gv
  }), F = g.use(gf), D = F?.size ?? d, H = t.size ? d : D, { styleProps: _, rest: I } = rg(B), N = hn(c), P = [
    h ? `${N}-description` : void 0,
    m && typeof m != "boolean" ? `${N}-error` : void 0,
    I["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, O = F ? F.value === I.value : void 0, q = {
    checked: O ?? T,
    name: I.name ?? F?.name,
    onChange: (A) => {
      F?.onChange(A), M?.(A);
    },
    disabled: F?.disabled ?? w
  };
  return /* @__PURE__ */ l.jsx(df, {
    ...z("root"),
    __staticSelector: "Radio",
    __stylesApiProps: t,
    id: N,
    size: H,
    labelPosition: p,
    label: u,
    description: h,
    error: m,
    disabled: q.disabled,
    classNames: n,
    styles: s,
    unstyled: a,
    "data-checked": (O ?? T) || void 0,
    variant: x,
    ref: k,
    mod: L,
    attributes: R,
    ..._,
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
        ...q,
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
Qt.classes = Kv;
Qt.varsResolver = Gv;
Qt.displayName = "@mantine/core/Radio";
Qt.Group = vf;
Qt.Card = hc;
Qt.Indicator = mc;
function vC({ offset: e, position: t, defaultOpened: n }) {
  const [o, r] = g.useState(n), s = g.useRef(null), { x: a, y: i, elements: c, refs: d, update: u, placement: p } = Nm({
    placement: t,
    middleware: [Pm({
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
      const x = cx(d.floating.current);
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
var gc = {
  tooltip: "m_1b3c8819",
  arrow: "m_f898399f"
};
const yC = {
  refProp: "ref",
  withinPortal: !0,
  offset: 10,
  position: "right",
  zIndex: Sr("popover")
}, Yv = We((e, { radius: t, color: n }) => ({ tooltip: {
  "--tooltip-radius": t === void 0 ? void 0 : Bt(t),
  "--tooltip-bg": n ? jt(n, e) : void 0,
  "--tooltip-color": n ? "var(--mantine-color-white)" : void 0
} })), vc = be((e) => {
  const t = ie("TooltipFloating", yC, e), { children: n, refProp: o, withinPortal: r, style: s, className: a, classNames: i, styles: c, unstyled: d, radius: u, color: p, label: h, offset: m, position: v, multiline: y, zIndex: x, disabled: w, defaultOpened: C, variant: j, vars: k, portalProps: E, attributes: M, ref: L, ...R } = t, $ = Nr(), T = Ve({
    name: "TooltipFloating",
    props: t,
    classes: gc,
    className: a,
    style: s,
    classNames: i,
    styles: c,
    unstyled: d,
    attributes: M,
    rootSelector: "tooltip",
    vars: k,
    varsResolver: Yv
  }), { handleMouseMove: B, x: z, y: F, opened: D, boundaryRef: H, floating: _, setOpened: I } = vC({
    offset: m,
    position: v,
    defaultOpened: C
  }), N = Fl(n);
  if (!N) throw new Error("[@mantine/core] Tooltip.Floating component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const P = ut(H, Pu(N), L), O = N.props, q = (V) => {
    O.onMouseEnter?.(V), B(V), I(!0);
  }, A = (V) => {
    O.onMouseLeave?.(V), I(!1);
  };
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(Xi, {
    ...E,
    withinPortal: r,
    children: /* @__PURE__ */ l.jsx(re, {
      ...R,
      ...T("tooltip", { style: {
        ...ll(s, $),
        zIndex: x,
        display: !w && D ? "block" : "none",
        top: Number.isFinite(F) ? Math.round(F) : "",
        left: Number.isFinite(z) ? Math.round(z) : ""
      } }),
      variant: j,
      ref: _,
      mod: { multiline: y },
      children: h
    })
  }), g.cloneElement(N, {
    ...O,
    [o]: P,
    onMouseEnter: q,
    onMouseLeave: A
  })] });
});
vc.classes = gc;
vc.varsResolver = Yv;
vc.displayName = "@mantine/core/TooltipFloating";
const Xv = g.createContext({ withinGroup: !1 }), bC = {
  openDelay: 0,
  closeDelay: 0
};
function yf(e) {
  const { openDelay: t, closeDelay: n, children: o } = ie("TooltipGroup", bC, e);
  return /* @__PURE__ */ l.jsx(Xv, {
    value: { withinGroup: !0 },
    children: /* @__PURE__ */ l.jsx(dx, {
      delay: {
        open: t,
        close: n
      },
      children: o
    })
  });
}
yf.displayName = "@mantine/core/TooltipGroup";
yf.extend = (e) => e;
function wC(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function xC(e) {
  const t = wC(e.middlewares), n = [yx(e.offset)];
  return t.shift && n.push(Pm(typeof t.shift == "boolean" ? { padding: 8 } : {
    padding: 8,
    ...t.shift
  })), t.flip && n.push(typeof t.flip == "boolean" ? pp() : pp(t.flip)), n.push(bx({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), t.inline ? n.push(typeof t.inline == "boolean" ? Vc() : Vc(t.inline)) : e.inline && n.push(Vc()), n;
}
function jC(e) {
  const [t, n] = g.useState(e.defaultOpened), o = typeof e.opened == "boolean" ? e.opened : t, r = g.use(Xv).withinGroup, s = hn(), a = g.useCallback((E) => {
    n(E), E && x(s);
  }, [s]), { x: i, y: c, context: d, refs: u, placement: p, middlewareData: { arrow: { x: h, y: m } = {} } } = Nm({
    strategy: e.strategy,
    placement: e.position,
    open: o,
    onOpenChange: a,
    middleware: xC(e),
    whileElementsMounted: wx
  }), { delay: v, currentId: y, setCurrentId: x } = ux(d, { id: s }), { getReferenceProps: w, getFloatingProps: C } = fx([
    px(d, {
      enabled: e.events?.hover,
      delay: r ? v : {
        open: e.openDelay,
        close: e.closeDelay
      },
      mouseOnly: !e.events?.touch,
      handleClose: e.interactive ? hx() : null
    }),
    mx(d, {
      enabled: e.events?.focus,
      visibleOnly: !0
    }),
    gx(d, { role: "tooltip" }),
    vx(d, { enabled: typeof e.opened > "u" })
  ]), j = g.useRef(p);
  ql(() => {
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
const SC = {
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
}, Jv = We((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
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
  const t = ie("Tooltip", SC, e), { children: n, position: o, refProp: r, label: s, openDelay: a, closeDelay: i, onPositionChange: c, opened: d, defaultOpened: u, withinPortal: p, radius: h, color: m, classNames: v, styles: y, unstyled: x, style: w, className: C, withArrow: j, arrowSize: k, arrowOffset: E, arrowRadius: M, arrowPosition: L, offset: R, transitionProps: $, multiline: T, events: B, interactive: z, zIndex: F, disabled: D, onClick: H, onMouseEnter: _, onMouseLeave: I, inline: N, variant: P, keepMounted: O, vars: q, portalProps: A, mod: V, floatingStrategy: U, middlewares: Q, autoContrast: te, attributes: de, target: ue, ref: $e, ...se } = t, { dir: X } = zl(), ae = g.useRef(null), pe = jC({
    position: xx(X, o),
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
    strategy: U,
    middlewares: Q
  });
  g.useEffect(() => {
    const me = ue instanceof HTMLElement ? ue : typeof ue == "string" ? document.querySelector(ue) : ue?.current || null;
    me && pe.reference(me);
  }, [ue, pe]);
  const Ne = Ve({
    name: "Tooltip",
    props: t,
    classes: gc,
    className: C,
    style: w,
    classNames: v,
    styles: y,
    unstyled: x,
    attributes: de,
    rootSelector: "tooltip",
    vars: q,
    varsResolver: Jv
  }), ne = Fl(n);
  if (!ue && !ne) throw new Error("[@mantine/core] Tooltip component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const Y = Ne("tooltip"), K = z && !D && !!pe.opened, J = L === "merge" && j ? jx({
    position: pe.placement,
    dir: X
  }) : void 0;
  if (ue) {
    const me = Mp($, {
      duration: 100,
      transition: "fade"
    });
    return /* @__PURE__ */ l.jsx(l.Fragment, { children: /* @__PURE__ */ l.jsx(Xi, {
      ...A,
      withinPortal: p,
      children: /* @__PURE__ */ l.jsx(ol, {
        ...me,
        keepMounted: O,
        mounted: !D && !!pe.opened,
        duration: pe.isGroupPhase ? 10 : me.duration,
        children: (je) => /* @__PURE__ */ l.jsxs(re, {
          ...se,
          "data-fixed": U === "fixed" || void 0,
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
              zIndex: F,
              top: pe.y ?? 0,
              left: pe.x ?? 0
            }
          }),
          children: [s, /* @__PURE__ */ l.jsx(hp, {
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
  const fe = ne.props, Te = ut(pe.reference, Pu(ne), $e), Re = Mp($, {
    duration: 100,
    transition: "fade"
  });
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(Xi, {
    ...A,
    withinPortal: p,
    children: /* @__PURE__ */ l.jsx(ol, {
      ...Re,
      keepMounted: O,
      mounted: !D && !!pe.opened,
      duration: pe.isGroupPhase ? 10 : Re.duration,
      children: (me) => /* @__PURE__ */ l.jsxs(re, {
        ...se,
        "data-fixed": U === "fixed" || void 0,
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
            zIndex: F,
            top: pe.y ?? 0,
            left: pe.x ?? 0
          }
        }),
        children: [s, /* @__PURE__ */ l.jsx(hp, {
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
    onClick: H,
    onMouseEnter: _,
    onMouseLeave: I,
    onMouseMove: t.onMouseMove,
    onPointerDown: t.onPointerDown,
    onPointerEnter: t.onPointerEnter,
    ...fe,
    className: mo(C, fe.className),
    [r]: Te
  }))] });
});
Tr.classes = gc;
Tr.varsResolver = Jv;
Tr.displayName = "@mantine/core/Tooltip";
Tr.Floating = vc;
Tr.Group = yf;
var Zv = {
  root: "m_cf365364",
  indicator: "m_9e182ccd",
  label: "m_1738fcb2",
  input: "m_1714d588",
  control: "m_69686b9b",
  innerLabel: "m_78882f40"
};
const kC = { withItemsBorders: !0 }, Qv = We((e, { radius: t, color: n, transitionDuration: o, size: r, transitionTimingFunction: s }) => ({ root: {
  "--sc-radius": t === void 0 ? void 0 : Bt(t),
  "--sc-color": n ? jt(n, e) : void 0,
  "--sc-shadow": n ? void 0 : "var(--mantine-shadow-xs)",
  "--sc-transition-duration": o === void 0 ? void 0 : `${o}ms`,
  "--sc-transition-timing-function": s,
  "--sc-padding": Ye(r, "sc-padding"),
  "--sc-font-size": rl(r)
} })), Ko = Yo((e) => {
  const t = ie("SegmentedControl", kC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: c, value: d, defaultValue: u, onChange: p, size: h, name: m, disabled: v, readOnly: y, fullWidth: x, orientation: w, radius: C, color: j, transitionDuration: k, transitionTimingFunction: E, variant: M, autoContrast: L, withItemsBorders: R, mod: $, attributes: T, ref: B, ...z } = t, F = Ve({
    name: "SegmentedControl",
    props: t,
    classes: Zv,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: T,
    vars: i,
    varsResolver: Qv
  }), D = Nr(), H = c.map((se) => $j(se) ? {
    label: `${se}`,
    value: se
  } : se), _ = Rj(), [I, N] = g.useState(Np()), [P, O] = g.useState(null), [q, A] = g.useState({}), V = (se, X) => {
    se === null || q[X] === se || (q[X] = se, A({ ...q }));
  }, [U, Q] = It({
    value: d,
    defaultValue: u,
    finalValue: Array.isArray(c) ? H.find((se) => !se.disabled)?.value ?? c[0]?.value ?? null : null,
    onChange: p
  }), te = hn(m), de = H.map((se) => `${se.value}`), ue = H.map((se) => /* @__PURE__ */ g.createElement(re, {
    ...F("control"),
    mod: {
      active: U === se.value,
      orientation: w
    },
    key: `${se.value}`
  }, /* @__PURE__ */ g.createElement("input", {
    ...F("input"),
    disabled: v || se.disabled,
    type: "radio",
    name: te,
    value: `${se.value}`,
    id: `${te}-${se.value}`,
    checked: U === se.value,
    onChange: () => !y && Q(se.value),
    "data-focus-ring": D.focusRing,
    key: `${se.value}-input`
  }), /* @__PURE__ */ g.createElement(re, {
    component: "label",
    ...F("label"),
    mod: {
      active: U === se.value && !(v || se.disabled),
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
    ...F("innerLabel"),
    children: se.label
  })))), $e = ut(B, O);
  return Tp(() => {
    N(Np());
  }, [c.length]), Tp(() => {
    A((se) => {
      const X = {};
      return de.forEach((ae) => {
        ae in se && (X[ae] = se[ae]);
      }), Object.keys(X).length === Object.keys(se).length ? se : X;
    });
  }, [de]), c.length === 0 ? null : /* @__PURE__ */ l.jsxs(re, {
    ...F("root"),
    variant: M,
    size: h,
    ref: $e,
    mod: [{
      "full-width": x,
      orientation: w,
      initialized: _,
      "with-items-borders": R
    }, $],
    ...z,
    role: "radiogroup",
    "data-disabled": v,
    children: [typeof U < "u" && /* @__PURE__ */ l.jsx(Zl, {
      target: q[`${U}`],
      parent: P,
      component: "span",
      transitionDuration: "var(--sc-transition-duration)",
      ...F("indicator")
    }, I), ue]
  });
});
Ko.classes = Zv;
Ko.varsResolver = Qv;
Ko.displayName = "@mantine/core/SegmentedControl";
const CC = {
  size: "sm",
  withCheckIcon: !0,
  allowDeselect: !0,
  checkIconPosition: "left",
  openOnFocus: !0
}, ts = Yo((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "Select"
  ], CC, e), { classNames: n, styles: o, unstyled: r, vars: s, dropdownOpened: a, defaultDropdownOpened: i, onDropdownClose: c, onDropdownOpen: d, onFocus: u, onBlur: p, onClick: h, onChange: m, data: v, value: y, defaultValue: x, selectFirstOptionOnChange: w, selectFirstOptionOnDropdownOpen: C, onOptionSubmit: j, comboboxProps: k, readOnly: E, disabled: M, filter: L, limit: R, withScrollArea: $, maxDropdownHeight: T, floatingHeight: B, size: z, searchable: F, rightSection: D, checkIconPosition: H, withCheckIcon: _, withAlignedLabels: I, nothingFoundMessage: N, name: P, form: O, searchValue: q, defaultSearchValue: A, onSearchChange: V, allowDeselect: U, error: Q, rightSectionPointerEvents: te, id: de, clearable: ue, clearSectionMode: $e, clearButtonProps: se, hiddenInputProps: X, renderOption: ae, onClear: pe, autoComplete: Ne, scrollAreaProps: ne, __defaultRightSection: Y, __clearSection: K, __clearable: J, chevronColor: fe, autoSelectOnBlur: Te, openOnFocus: Re, attributes: me, ...je } = t, at = g.useMemo(() => Gg(v), [v]), Se = g.useRef({}), xe = g.useMemo(() => Yg(at), [at]), it = hn(de), [Oe, vn, Yn] = It({
    value: y,
    defaultValue: x,
    finalValue: null,
    onChange: m
  }), Ie = Oe != null ? `${Oe}` in xe ? xe[`${Oe}`] : Se.current[`${Oe}`] : void 0, Ke = Ej(Ie), [gt, Co, Xn] = It({
    value: q,
    defaultValue: A,
    finalValue: Ie ? Ie.label : "",
    onChange: V
  }), pt = af({
    opened: a,
    defaultOpened: i,
    onDropdownOpen: () => {
      d?.(), C ? pt.selectFirstOption() : pt.updateSelectedOptionIndex("active", { scrollIntoView: !0 });
    },
    onDropdownClose: () => {
      c?.(), setTimeout(pt.resetSelectedOption, 0);
    }
  }), Xt = (Ae) => {
    Co(Ae), pt.resetSelectedOption();
  }, { resolvedClassNames: Eo, resolvedStyles: Jn } = Kl({
    props: t,
    styles: o,
    classNames: n
  });
  g.useEffect(() => {
    w && pt.selectFirstOption();
  }, [w, gt]), g.useEffect(() => {
    y === null && Xt(""), y != null && Ie && (Ke?.value !== Ie.value || Ke?.label !== Ie.label) && Xt(Ie.label);
  }, [y, Ie]), g.useEffect(() => {
    !Yn && !Xn && Xt(Oe != null ? `${Oe}` in xe ? xe[`${Oe}`]?.label : Se.current[`${Oe}`]?.label || "" : "");
  }, [xe, Oe]), g.useEffect(() => {
    Oe && `${Oe}` in xe && (Se.current[`${Oe}`] = xe[`${Oe}`]);
  }, [xe, Oe]);
  const Zo = /* @__PURE__ */ l.jsx(De.ClearButton, {
    ...se,
    onClear: () => {
      vn(null, null), Xt(""), pe?.();
    }
  }), Dr = ue && Oe != null && !M && !E;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsxs(De, {
    store: pt,
    __staticSelector: "Select",
    classNames: Eo,
    styles: Jn,
    unstyled: r,
    readOnly: E,
    size: z,
    attributes: me,
    floatingHeight: B,
    keepMounted: Te,
    onOptionSubmit: (Ae) => {
      j?.(Ae);
      const Ze = U && `${xe[Ae].value}` == `${Oe}` ? null : xe[Ae], yn = Ze ? Ze.value : null;
      yn !== Oe && vn(yn, Ze), !Yn && Xt(yn != null && Ze?.label || ""), pt.closeDropdown();
    },
    ...k,
    children: [/* @__PURE__ */ l.jsx(De.Target, {
      targetType: F ? "input" : "button",
      autoComplete: Ne,
      withExpandedAttribute: !0,
      children: /* @__PURE__ */ l.jsx(an, {
        id: it,
        __defaultRightSection: /* @__PURE__ */ l.jsx(De.Chevron, {
          size: z,
          error: Q,
          unstyled: r,
          color: fe
        }),
        __clearSection: Zo,
        __clearable: Dr,
        __clearSectionMode: $e,
        rightSection: D,
        rightSectionPointerEvents: te || "none",
        ...je,
        size: z,
        __staticSelector: "Select",
        disabled: M,
        readOnly: E || !F,
        value: gt,
        onChange: (Ae) => {
          if (ck(Ae)) {
            if (!E) {
              const Ze = Mk(xe, Ae.currentTarget.value);
              Ze && `${Ze.value}` != `${Oe}` && (vn(Ze.value, Ze), !Yn && Xt(Ze.label));
            }
            return;
          }
          Xt(Ae.currentTarget.value), pt.openDropdown(), w && pt.selectFirstOption();
        },
        onFocus: (Ae) => {
          Re && F && pt.openDropdown(), u?.(Ae);
        },
        onBlur: (Ae) => {
          Te && pt.clickSelectedOption(), pt.closeDropdown();
          const Ze = Oe != null && (`${Oe}` in xe ? xe[`${Oe}`] : Se.current[`${Oe}`]);
          Xt(Ze && Ze.label || ""), p?.(Ae);
        },
        onClick: (Ae) => {
          F ? pt.openDropdown() : pt.toggleDropdown(), h?.(Ae);
        },
        classNames: Eo,
        styles: Jn,
        unstyled: r,
        pointer: !F,
        error: Q,
        attributes: me
      })
    }), /* @__PURE__ */ l.jsx(lk, {
      data: at,
      hidden: E || M,
      filter: L,
      search: gt,
      limit: R,
      hiddenWhenEmpty: !N,
      withScrollArea: $,
      maxDropdownHeight: T,
      filterOptions: !!F && Ie?.label !== gt,
      value: Oe,
      checkIconPosition: H,
      withCheckIcon: _,
      withAlignedLabels: I,
      nothingFoundMessage: N,
      unstyled: r,
      labelId: je.label ? `${it}-label` : void 0,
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
  ...an.classes,
  ...De.classes
};
ts.displayName = "@mantine/core/Select";
function ey(e) {
  if (e !== void 0)
    return typeof e == "number" ? Qe(e) : e;
}
function EC({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = Nr(), i = t === void 0 ? e : t, c = o !== void 0, d = Hu({
    "--sg-spacing-x": tn(Qr(e)),
    "--sg-spacing-y": tn(Qr(i)),
    "--sg-auto-rows": r,
    ...c ? { "--sg-min-col-width": ey(o) } : { "--sg-cols": Qr(n)?.toString() }
  }), u = Ri(a.breakpoints).reduce((h, m) => (h[m] || (h[m] = {}), typeof e == "object" && e[m] !== void 0 && (h[m]["--sg-spacing-x"] = tn(e[m])), typeof i == "object" && i[m] !== void 0 && (h[m]["--sg-spacing-y"] = tn(i[m])), !c && typeof n == "object" && n[m] !== void 0 && (h[m]["--sg-cols"] = n[m]), h), {}), p = vj(Ri(u), a.breakpoints).filter((h) => Ri(u[h.value]).length > 0).map((h) => ({
    query: `(min-width: ${a.breakpoints[h.value]})`,
    styles: u[h.value]
  }));
  return /* @__PURE__ */ l.jsx(Vu, {
    styles: d,
    media: p,
    selector: s
  });
}
function ed(e) {
  return typeof e == "object" && e !== null ? Ri(e) : [];
}
function NC(e) {
  return e.sort((t, n) => nl(t) - nl(n));
}
function PC({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o }) {
  return NC(Array.from(/* @__PURE__ */ new Set([
    ...ed(e),
    ...ed(t),
    ...o !== void 0 ? [] : ed(n)
  ])));
}
function TC({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = t === void 0 ? e : t, i = o !== void 0, c = Hu({
    "--sg-spacing-x": tn(Qr(e)),
    "--sg-spacing-y": tn(Qr(a)),
    "--sg-auto-rows": r,
    ...i ? { "--sg-min-col-width": ey(o) } : { "--sg-cols": Qr(n)?.toString() }
  }), d = PC({
    spacing: e,
    verticalSpacing: t,
    cols: n,
    minColWidth: o
  }), u = d.reduce((h, m) => (h[m] || (h[m] = {}), typeof e == "object" && e[m] !== void 0 && (h[m]["--sg-spacing-x"] = tn(e[m])), typeof a == "object" && a[m] !== void 0 && (h[m]["--sg-spacing-y"] = tn(a[m])), !i && typeof n == "object" && n[m] !== void 0 && (h[m]["--sg-cols"] = n[m]), h), {}), p = d.map((h) => ({
    query: `simple-grid (min-width: ${h})`,
    styles: u[h]
  }));
  return /* @__PURE__ */ l.jsx(Vu, {
    styles: c,
    container: p,
    selector: s
  });
}
var ty = {
  container: "m_925c2d2c",
  root: "m_2415a157"
};
const RC = {
  cols: 1,
  spacing: "md",
  type: "media"
}, lo = be((e) => {
  const t = ie("SimpleGrid", RC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, cols: c, verticalSpacing: d, spacing: u, type: p, minColWidth: h, autoFlow: m, autoRows: v, attributes: y, ...x } = t, w = Ve({
    name: "SimpleGrid",
    classes: ty,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i
  }), C = og(), j = h !== void 0 ? m || "auto-fill" : void 0;
  return p === "container" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(TC, {
    ...t,
    selector: `.${C}`
  }), /* @__PURE__ */ l.jsx("div", {
    ...w("container"),
    children: /* @__PURE__ */ l.jsx(re, {
      ...w("root", { className: C }),
      ...x,
      "data-auto-cols": j
    })
  })] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(EC, {
    ...t,
    selector: `.${C}`
  }), /* @__PURE__ */ l.jsx(re, {
    ...w("root", { className: C }),
    ...x,
    "data-auto-cols": j
  })] });
});
lo.classes = ty;
lo.displayName = "@mantine/core/SimpleGrid";
const [IC, MC] = jo("Table component was not found in the tree");
var qa = {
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
function AC(e, t) {
  if (!t) return;
  const n = {};
  return t.columnBorder && e.withColumnBorders && (n["data-with-column-border"] = !0), t.rowBorder && e.withRowBorders && (n["data-with-row-border"] = !0), t.striped && e.striped && (n["data-striped"] = e.striped), t.highlightOnHover && e.highlightOnHover && (n["data-hover"] = !0), t.captionSide && e.captionSide && (n["data-side"] = e.captionSide), t.stickyHeader && e.stickyHeader && (n["data-sticky"] = !0), n;
}
function Rr(e, t) {
  const n = `Table${e.charAt(0).toUpperCase()}${e.slice(1)}`, o = be((r) => {
    const s = ie(n, {}, r), { classNames: a, className: i, style: c, styles: d, ...u } = s, p = MC();
    return /* @__PURE__ */ l.jsx(re, {
      component: e,
      ...AC(p, t),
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
  return o.displayName = `@mantine/core/${n}`, o.classes = qa, o;
}
const Od = Rr("th", { columnBorder: !0 }), ny = Rr("td", { columnBorder: !0 }), Di = Rr("tr", {
  rowBorder: !0,
  striped: !0,
  highlightOnHover: !0
}), oy = Rr("thead", { stickyHeader: !0 }), ry = Rr("tbody"), sy = Rr("tfoot"), ay = Rr("caption", { captionSide: !0 }), LC = { type: "scrollarea" }, iy = We((e, { minWidth: t, maxHeight: n, type: o }) => ({ scrollContainer: {
  "--table-min-width": Qe(t),
  "--table-max-height": Qe(n),
  "--table-overflow": o === "native" ? "auto" : void 0
} })), yc = be((e) => {
  const t = ie("TableScrollContainer", LC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: c, minWidth: d, maxHeight: u, type: p, scrollAreaProps: h, attributes: m, ...v } = t, y = Ve({
    name: "TableScrollContainer",
    classes: qa,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: m,
    vars: i,
    varsResolver: iy,
    rootSelector: "scrollContainer"
  });
  return /* @__PURE__ */ l.jsx(re, {
    component: p === "scrollarea" ? Kn : "div",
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
yc.classes = qa;
yc.varsResolver = iy;
yc.displayName = "@mantine/core/TableScrollContainer";
function bf({ data: e }) {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    e.caption && /* @__PURE__ */ l.jsx(ay, { children: e.caption }),
    e.head && /* @__PURE__ */ l.jsx(oy, { children: /* @__PURE__ */ l.jsx(Di, { children: e.head.map((t, n) => /* @__PURE__ */ l.jsx(Od, { children: t }, n)) }) }),
    e.body && /* @__PURE__ */ l.jsx(ry, { children: e.body.map((t, n) => /* @__PURE__ */ l.jsx(Di, { children: t.map((o, r) => /* @__PURE__ */ l.jsx(ny, { children: o }, r)) }, n)) }),
    e.foot && /* @__PURE__ */ l.jsx(sy, { children: /* @__PURE__ */ l.jsx(Di, { children: e.foot.map((t, n) => /* @__PURE__ */ l.jsx(Od, { children: t }, n)) }) })
  ] });
}
bf.displayName = "@mantine/core/TableDataRenderer";
const $C = {
  withRowBorders: !0,
  verticalSpacing: 7
}, ly = We((e, { layout: t, captionSide: n, horizontalSpacing: o, verticalSpacing: r, borderColor: s, stripedColor: a, highlightOnHoverColor: i, striped: c, highlightOnHover: d, stickyHeaderOffset: u, stickyHeader: p }) => ({ table: {
  "--table-layout": t,
  "--table-caption-side": n,
  "--table-horizontal-spacing": tn(o),
  "--table-vertical-spacing": tn(r),
  "--table-border-color": s ? jt(s, e) : void 0,
  "--table-striped-color": c && a ? jt(a, e) : void 0,
  "--table-highlight-on-hover-color": d && i ? jt(i, e) : void 0,
  "--table-sticky-header-offset": p ? Qe(u) : void 0
} })), Tt = be((e) => {
  const t = ie("Table", $C, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, horizontalSpacing: c, verticalSpacing: d, captionSide: u, stripedColor: p, highlightOnHoverColor: h, striped: m, highlightOnHover: v, withColumnBorders: y, withRowBorders: x, withTableBorder: w, borderColor: C, layout: j, data: k, children: E, stickyHeader: M, stickyHeaderOffset: L, mod: R, tabularNums: $, attributes: T, ...B } = t, z = Ve({
    name: "Table",
    props: t,
    className: o,
    style: r,
    classes: qa,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: T,
    rootSelector: "table",
    vars: i,
    varsResolver: ly,
    stable: !0
  }), F = m === !0 ? "odd" : m || void 0, D = u || "bottom", H = g.useMemo(() => ({
    getStyles: z,
    stickyHeader: M,
    striped: F,
    highlightOnHover: v,
    withColumnBorders: y,
    withRowBorders: x,
    captionSide: D
  }), [
    z,
    M,
    F,
    v,
    y,
    x,
    D
  ]);
  return /* @__PURE__ */ l.jsx(IC, {
    value: H,
    children: /* @__PURE__ */ l.jsx(re, {
      component: "table",
      mod: [{
        withTableBorder: w,
        tabularNums: $
      }, R],
      ...z("table"),
      ...B,
      children: E || !!k && /* @__PURE__ */ l.jsx(bf, { data: k })
    })
  });
});
Tt.classes = qa;
Tt.varsResolver = ly;
Tt.displayName = "@mantine/core/Table";
Tt.Td = ny;
Tt.Th = Od;
Tt.Tr = Di;
Tt.Thead = oy;
Tt.Tbody = ry;
Tt.Tfoot = sy;
Tt.Caption = ay;
Tt.ScrollContainer = yc;
Tt.DataRenderer = bf;
const [DC, wf] = jo("Tabs component was not found in the tree");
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
const xf = be((e) => {
  const t = ie("TabsList", null, e), { children: n, className: o, grow: r, justify: s, classNames: a, styles: i, style: c, mod: d, ...u } = t, p = wf();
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
xf.classes = Ua;
xf.displayName = "@mantine/core/TabsList";
const jf = be((e) => {
  const t = ie("TabsPanel", null, e), { children: n, className: o, value: r, classNames: s, styles: a, style: i, mod: c, keepMounted: d, ...u } = t, p = ng(), h = wf();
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
jf.classes = Ua;
jf.displayName = "@mantine/core/TabsPanel";
const Sf = be((e) => {
  const t = ie("TabsTab", null, e), { className: n, children: o, rightSection: r, leftSection: s, value: a, onClick: i, onKeyDown: c, disabled: d, color: u, style: p, classNames: h, styles: m, vars: v, mod: y, tabIndex: x, ...w } = t, C = Nr(), { dir: j } = zl(), k = wf(), E = a === k.value, M = (R) => {
    k.onChange(k.allowTabDeactivation && a === k.value ? null : a), i?.(R);
  }, L = {
    classNames: h,
    styles: m,
    props: t
  };
  return /* @__PURE__ */ l.jsxs(Hn, {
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
    __vars: { "--tabs-color": u ? jt(u, C) : void 0 },
    onKeyDown: xm({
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
Sf.classes = Ua;
Sf.displayName = "@mantine/core/TabsTab";
const nh = "Tabs.Tab or Tabs.Panel component was rendered with invalid value or without value", OC = {
  keepMounted: !0,
  keepMountedMode: "activity",
  orientation: "horizontal",
  loop: !0,
  activateTabWithKeyboard: !0,
  variant: "default",
  placement: "left"
}, cy = We((e, { radius: t, color: n, autoContrast: o }) => ({ root: {
  "--tabs-radius": Bt(t),
  "--tabs-color": jt(n, e),
  "--tabs-text-color": za(o, e) ? Is({
    color: n,
    theme: e,
    autoContrast: o
  }) : void 0
} })), Pt = be((e) => {
  const t = ie("Tabs", OC, e), { defaultValue: n, value: o, onChange: r, orientation: s, children: a, loop: i, id: c, activateTabWithKeyboard: d, allowTabDeactivation: u, variant: p, color: h, radius: m, inverted: v, placement: y, keepMounted: x, keepMountedMode: w, classNames: C, styles: j, unstyled: k, className: E, style: M, vars: L, autoContrast: R, mod: $, attributes: T, ...B } = t, z = hn(c), F = g.useRef(/* @__PURE__ */ new Set()), D = xj(), H = g.useCallback((P, O) => {
    const q = F.current;
    O && !q.has(P) ? (q.add(P), D()) : !O && q.has(P) && (q.delete(P), D());
  }, []), [_, I] = It({
    value: o,
    defaultValue: n,
    finalValue: null,
    onChange: r
  }), N = Ve({
    name: "Tabs",
    props: t,
    classes: Ua,
    className: E,
    style: M,
    classNames: C,
    styles: j,
    unstyled: k,
    attributes: T,
    vars: L,
    varsResolver: cy
  });
  return /* @__PURE__ */ l.jsx(DC, {
    value: {
      placement: y,
      value: _,
      orientation: s,
      id: z,
      loop: i,
      activateTabWithKeyboard: d,
      getTabId: al(`${z}-tab`, nh),
      getPanelId: al(`${z}-panel`, nh),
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
      mountedPanels: F,
      setMountedPanel: H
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
Pt.classes = Ua;
Pt.varsResolver = cy;
Pt.displayName = "@mantine/core/Tabs";
Pt.Tab = Sf;
Pt.Panel = jf;
Pt.List = xf;
const et = be((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "TextInput"
  ], null, e);
  return /* @__PURE__ */ l.jsx(an, {
    component: "input",
    ...t,
    __staticSelector: "TextInput"
  });
});
et.classes = an.classes;
et.displayName = "@mantine/core/TextInput";
function fa(e, t) {
  for (const n of t) {
    if (n.value === e) return n;
    if (Array.isArray(n.children)) {
      const o = fa(e, n.children);
      if (o) return o;
    }
  }
  return null;
}
function cl(e, t, n = []) {
  const o = fa(e, t);
  return o ? !Array.isArray(o.children) || o.children.length === 0 ? [o.value] : (o.children.forEach((r) => {
    Array.isArray(r.children) && r.children.length > 0 ? cl(r.value, t, n) : n.push(r.value);
  }), n) : n;
}
function dy(e) {
  return e.reduce((t, n) => (Array.isArray(n.children) && n.children.length > 0 ? t.push(...dy(n.children)) : t.push(n.value), t), []);
}
function bc(e, t, n = []) {
  const o = [];
  for (const r of e) if (Array.isArray(r.children) && r.children.length > 0) {
    const s = bc(r.children, t, n);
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
function zC(e, t, n) {
  return n.length === 0 ? !1 : n.includes(e) ? !0 : bc(t, n).result.some((o) => o.value === e && o.checked);
}
const FC = dg(zC);
function _C(e, t, n) {
  return n.length === 0 ? !1 : bc(t, n).result.some((o) => o.value === e && o.indeterminate);
}
const BC = dg(_C);
function uy(e, t, n, o = {}) {
  return t.forEach((r) => {
    o[r.value] = r.value in e ? e[r.value] : r.value === n, Array.isArray(r.children) && uy(e, r.children, n, o);
  }), o;
}
function VC(e, t, n) {
  if (n) return e;
  const o = [];
  return e.forEach((r) => o.push(...cl(r, t))), Array.from(new Set(o));
}
function fy(e) {
  const t = [];
  for (const n of e)
    t.push(n.value), Array.isArray(n.children) && n.children.length > 0 && t.push(...fy(n.children));
  return t;
}
function py({ initialSelectedState: e = [], expandedState: t, initialCheckedState: n = [], checkedState: o, initialExpandedState: r = {}, selectedState: s, multiple: a = !1, onNodeCollapse: i, onNodeExpand: c, onCheckedStateChange: d, onSelectedStateChange: u, onExpandedStateChange: p, onLoadChildren: h, checkStrictly: m = !1 } = {}) {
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
  }), [M, L] = g.useState(null), R = g.useRef(/* @__PURE__ */ new Set()), $ = g.useRef(/* @__PURE__ */ new Set()), [T, B] = g.useState([]), [z, F] = g.useState({}), D = g.useCallback((Y) => {
    w(uy(x, Y, C)), E(VC(k, Y, m)), y(Y);
  }, [
    C,
    k,
    x,
    m
  ]), H = g.useCallback(async (Y) => {
    if (h && !(R.current.has(Y) || $.current.has(Y))) {
      R.current.add(Y), B(Array.from(R.current)), F((K) => {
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
        R.current.delete(Y), B(Array.from(R.current));
      }
    }
  }, [h]), _ = g.useCallback((Y) => {
    if (!h) return;
    const K = fa(Y, v);
    K && K.hasChildren && !Array.isArray(K.children) && H(Y);
  }, [
    h,
    v,
    H
  ]), I = g.useCallback((Y) => {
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
  }, [i, x]), P = g.useCallback((Y) => {
    x[Y] !== !0 && c?.(Y), _(Y), w({
      ...x,
      [Y]: !0
    });
  }, [
    c,
    x,
    _
  ]), O = g.useCallback(() => {
    const Y = { ...x };
    Object.keys(Y).forEach((K) => {
      Y[K] = !0, _(K);
    }), w(Y);
  }, [x, _]), q = g.useCallback(() => {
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
  }, [C]), U = g.useCallback((Y) => {
    M === Y && L(null), j(C.filter((K) => K !== Y));
  }, [C]), Q = g.useCallback(() => {
    j([]), L(null);
  }, []), te = g.useCallback((Y) => {
    if (m)
      k.includes(Y) || E([...k, Y]);
    else {
      const K = cl(Y, v);
      E(Array.from(/* @__PURE__ */ new Set([...k, ...K])));
    }
  }, [
    v,
    k,
    m
  ]), de = g.useCallback((Y) => {
    if (m) E(k.filter((K) => K !== Y));
    else {
      const K = cl(Y, v);
      E(k.filter((J) => !K.includes(J)));
    }
  }, [
    v,
    k,
    m
  ]), ue = g.useCallback(() => {
    E(m ? fy(v) : dy(v));
  }, [v, m]), $e = g.useCallback(() => {
    E([]);
  }, []), se = g.useCallback(() => m ? k.map((Y) => {
    const K = fa(Y, v);
    return {
      checked: !0,
      indeterminate: !1,
      value: Y,
      hasChildren: K ? Array.isArray(K.children) && K.children.length > 0 || !!K.hasChildren : !1
    };
  }) : bc(v, k).result, [
    m,
    k,
    v
  ]), X = g.useCallback((Y) => m ? k.includes(Y) : FC(Y, v, k), [
    m,
    k,
    v
  ]), ae = g.useCallback((Y) => m ? !1 : BC(Y, v, k), [
    m,
    k,
    v
  ]), pe = g.useCallback((Y) => T.includes(Y), [T]), Ne = g.useCallback((Y) => z[Y] || null, [z]), ne = g.useCallback((Y) => {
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
    selectedState: C,
    checkedState: k,
    anchorNode: M,
    initialize: D,
    toggleExpanded: I,
    collapse: N,
    expand: P,
    expandAllNodes: O,
    collapseAllNodes: q,
    setExpandedState: w,
    checkNode: te,
    uncheckNode: de,
    checkAllNodes: ue,
    uncheckAllNodes: $e,
    setCheckedState: E,
    toggleSelected: A,
    select: V,
    deselect: U,
    clearSelected: Q,
    setSelectedState: j,
    getCheckedNodes: se,
    isNodeChecked: X,
    isNodeIndeterminate: ae,
    isNodeLoading: pe,
    getNodeLoadError: Ne,
    loadNode: H,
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
    q,
    w,
    te,
    de,
    ue,
    $e,
    E,
    A,
    V,
    U,
    Q,
    j,
    se,
    X,
    ae,
    pe,
    Ne,
    H,
    ne
  ]);
}
function HC(e, t, n) {
  const o = fa(t, e);
  if (!o || !o.children) return !1;
  function r(s) {
    for (const a of s)
      if (a.value === n || a.children && r(a.children)) return !0;
    return !1;
  }
  return r(o.children);
}
function qC(e, t, n, o) {
  const r = t.getBoundingClientRect(), s = e.clientY - r.top, a = r.height;
  return n ? o ? s < a * 0.5 ? "before" : "inside" : s < a * 0.25 ? "before" : s > a * 0.75 ? "after" : "inside" : s < a * 0.5 ? "before" : "after";
}
const UC = {
  elementProps: {},
  dragHandleProps: void 0
};
function WC({ nodeValue: e, hasChildren: t, isExpanded: n, data: o, onDragDrop: r, dragStateRef: s, allowDrop: a, withDragHandle: i }) {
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
        if (!x || x === e || HC(o, x, e)) return;
        const w = y.currentTarget, C = qC(y, w, t, n);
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
  } : UC;
}
function oh(e, t, n) {
  if (!e || !t) return [];
  const o = n.indexOf(e), r = n.indexOf(t), s = Math.min(o, r), a = Math.max(o, r);
  return n.slice(s, a + 1);
}
function KC(e, t) {
  for (let n = e; n && n !== t; ) {
    if (n.style.display === "none") return !1;
    n = n.parentElement;
  }
  return !0;
}
function kf({ node: e, getStyles: t, rootIndex: n, controller: o, expandOnClick: r, selectOnClick: s, isSubtree: a, level: i = 1, renderNode: c, flatValues: d, allowRangeSelection: u, expandOnSpace: p, checkOnSpace: h, keepMounted: m, onDragDrop: v, allowDrop: y, withDragHandle: x, dragStateRef: w, data: C }) {
  const j = g.useRef(null), k = Array.isArray(e.children) && e.children.length > 0, E = !!e.hasChildren && !k, M = k || E, L = o.isNodeLoading(e.value), R = o.getNodeLoadError(e.value), $ = o.expandedState[e.value] || !1, T = (e.children || []).map((N) => /* @__PURE__ */ l.jsx(kf, {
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
  }, N.value)), { elementProps: B, dragHandleProps: z } = WC({
    nodeValue: e.value,
    hasChildren: M,
    isExpanded: $,
    data: C,
    onDragDrop: v,
    dragStateRef: w,
    allowDrop: y,
    withDragHandle: x
  }), F = (N) => {
    if (N.nativeEvent.code === "ArrowRight")
      if (N.stopPropagation(), N.preventDefault(), $) {
        const P = N.currentTarget.querySelector("[role=treeitem]");
        P?.setAttribute("data-focus-ring", "true"), P?.focus();
      } else o.expand(e.value);
    if (N.nativeEvent.code === "ArrowLeft") {
      if (N.stopPropagation(), N.preventDefault(), $ && M) o.collapse(e.value);
      else if (a) {
        const P = mp(N.currentTarget, "[role=treeitem]");
        P?.setAttribute("data-focus-ring", "true"), P?.focus();
      }
    }
    if (N.nativeEvent.code === "ArrowDown" || N.nativeEvent.code === "ArrowUp") {
      const P = mp(N.currentTarget, "[data-tree-root]");
      if (!P) return;
      N.stopPropagation(), N.preventDefault();
      const O = Array.from(P.querySelectorAll("[role=treeitem]")).filter((U) => KC(U, P)), q = O.indexOf(N.currentTarget);
      if (q === -1) return;
      const A = N.nativeEvent.code === "ArrowDown" ? q + 1 : q - 1, V = O[A];
      if (V?.setAttribute("data-focus-ring", "true"), V?.focus(), N.shiftKey) {
        const U = O[A];
        U && o.setSelectedState(oh(o.anchorNode, U.dataset.value, d));
      }
    }
    N.nativeEvent.code === "Space" && (p && (N.stopPropagation(), N.preventDefault(), o.toggleExpanded(e.value)), h && (N.stopPropagation(), N.preventDefault(), o.isNodeChecked(e.value) ? o.uncheckNode(e.value) : o.checkNode(e.value)));
  }, D = (N) => {
    N.stopPropagation(), u && N.shiftKey && o.anchorNode ? (o.setSelectedState(oh(o.anchorNode, e.value, d)), j.current?.focus()) : (r && o.toggleExpanded(e.value), s && o.select(e.value), j.current?.focus());
  }, H = o.selectedState.includes(e.value), _ = {
    ...t("label"),
    onClick: D,
    "data-selected": H || void 0,
    "data-value": e.value,
    ...B
  }, I = $ && L && T.length === 0;
  return /* @__PURE__ */ l.jsxs("li", {
    ...t("node", { style: { "--label-offset": `calc(var(--level-offset) * ${i - 1})` } }),
    role: "treeitem",
    "aria-selected": H,
    "data-value": e.value,
    "data-selected": H || void 0,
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
        selected: H,
        isRoot: i === 1,
        tree: o,
        expanded: $,
        hasChildren: M,
        isLoading: L,
        loadError: R,
        elementProps: _,
        dragHandleProps: z
      }) : /* @__PURE__ */ l.jsx("div", {
        ..._,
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
            children: /* @__PURE__ */ l.jsx(sg, {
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
kf.displayName = "@mantine/core/TreeNode";
var hy = {
  root: "m_f698e191",
  subtree: "m_75f3ecf",
  node: "m_f6970eb1",
  label: "m_dc283425",
  flatLine: "m_c03b303c",
  flatLineClosing: "m_bf7448d9"
};
function my(e) {
  return e.reduce((t, n) => (t.push(n.value), n.children && t.push(...my(n.children)), t), []);
}
const GC = {
  expandOnClick: !0,
  allowRangeSelection: !0,
  expandOnSpace: !0
}, gy = We((e, { levelOffset: t }) => ({ root: { "--level-offset": tn(t) } })), wc = be((e) => {
  const t = ie("Tree", GC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: c, expandOnClick: d, tree: u, renderNode: p, selectOnClick: h, clearSelectionOnOutsideClick: m, allowRangeSelection: v, expandOnSpace: y, levelOffset: x, checkOnSpace: w, keepMounted: C, onDragDrop: j, allowDrop: k, withDragHandle: E, withLines: M, attributes: L, ref: R, ...$ } = t, T = py(), B = u || T, z = g.useRef({
    draggedValue: null,
    currentDropTarget: null
  }), F = Ve({
    name: "Tree",
    classes: hy,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: L,
    vars: i,
    varsResolver: gy
  }), D = Sx(() => m && B.clearSelected()), H = ut(R, D), _ = g.useMemo(() => my(c), [c]);
  g.useEffect(() => {
    B.initialize(c);
  }, [c]);
  const I = c.map((N, P) => /* @__PURE__ */ l.jsx(kf, {
    node: N,
    getStyles: F,
    rootIndex: P,
    expandOnClick: d,
    selectOnClick: h,
    controller: B,
    renderNode: p,
    flatValues: _,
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
    ref: H,
    ...F("root"),
    ...$,
    role: "tree",
    "aria-multiselectable": B.multiple,
    "data-tree-root": !0,
    "data-with-lines": M || void 0,
    children: I
  });
});
wc.displayName = "@mantine/core/Tree";
wc.classes = hy;
wc.varsResolver = gy;
function YC(e) {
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
function vy(e, t) {
  const { created: n = [], changed: o = [], removed: r = [] } = e ?? {}, s = (c) => t ? t.has(c) : !r.includes(c), a = n.find(s) ?? o.find(s), i = a ?? r[0] ?? n[0] ?? o[0];
  return { layerId: i, layerName: i && t?.get(i), canFocus: !!a };
}
function yy(e, t, n) {
  const { project: o, documentId: r, transaction: s, version: a, actor: i, source: c, recordedAt: d, operation: u } = e, p = YC(u);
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
    ...vy(e, n),
    canUndo: t && i.kind === "agent" && (p === "applied" || p === "batchApplied")
  };
}
function XC(e, t) {
  return [t, ...e.filter(
    (n) => n.transaction !== t.transaction || n.documentId !== t.documentId || n.project !== t.project
  ).slice(0, 49)];
}
function JC(e, t, n) {
  const o = e.slice().reverse();
  if (t === n) return o;
  const r = [];
  for (const s of n) {
    if (t.includes(s) || o.some((a) => a.project === s.project && a.documentId === s.documentId && a.transaction === s.transaction)) break;
    r.push(s);
  }
  return r.concat(o).slice(0, 50);
}
function ZC(e, t, n) {
  const o = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
  return e.map((a) => {
    const i = yy(a, !o.has(a.project), n?.(a));
    i.projectName = t.get(a.project), o.add(a.project);
    const c = r.get(a.project) ?? /* @__PURE__ */ new Set();
    if (i.layerId && c.has(i.layerId) && (i.canFocus = !1), (a.operation === "undo" || a.operation === "redo") && s.add(a.project), !s.has(a.project)) for (const d of a.removed) c.add(d);
    return r.set(a.project, c), i;
  });
}
function QC(e, t, n, o, r) {
  const s = e.filter((d) => d.project === t && d.documentId === n), a = new Map(s.map((d) => [d.transaction, d])), i = o?.sequence ?? 0, c = s.filter((d) => d.sequence > i).map((d, u) => yy(d, u === 0, r));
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
        ...vy(w ?? C, r),
        canUndo: j && o.sequence === void 0 ? void 0 : j && m.kind === "agent" && (v === "applied" || v === "batchApplied")
      });
    }
  return c;
}
function eE(e) {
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
function rh(e) {
  return !e.includes("'") && !/[\r\n]/.test(e) ? `'${e}'` : JSON.stringify(e);
}
function by(e) {
  const t = ["mcp", "--workspace", e.workspace], n = JSON.stringify(
    { mcpServers: { assemblash: { command: e.executable, args: t } } },
    null,
    2
  ), o = [
    "[mcp_servers.assemblash]",
    `command = ${rh(e.executable)}`,
    `args = [${t.map(rh).join(", ")}]`
  ].join(`
`);
  return [
    { id: "json", title: f("agents.jsonTitle"), hint: f("agents.jsonHint"), text: n },
    { id: "codex", title: f("agents.codexTitle"), hint: f("agents.codexHint"), text: o },
    { id: "url", title: f("agents.urlTitle"), hint: f("agents.urlHint"), text: e.mcpUrl }
  ];
}
async function wy(e) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(e);
    return;
  }
  const t = document.createElement("textarea");
  t.value = e, t.setAttribute("readonly", ""), t.style.position = "fixed", t.style.opacity = "0", document.body.append(t), t.select();
  const n = document.execCommand("copy");
  if (t.remove(), !n) throw new Error(f("agents.copyRefused"));
}
function tE({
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
  const i = n === null ? [] : by(n);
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
        /* @__PURE__ */ l.jsx(Rn, { align: "center", justify: "between", gap: "3", mb: "md", children: /* @__PURE__ */ l.jsxs("div", { children: [
          /* @__PURE__ */ l.jsx(G, { component: "p", size: "xs", fw: 600, mb: 4, style: { letterSpacing: "0.08em" }, children: f("agents.protocol") }),
          /* @__PURE__ */ l.jsx(Pp, { order: 2, size: "h2", m: 0, children: f("agents.dialogTitle") })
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
          /* @__PURE__ */ l.jsxs(Rn, { align: "center", justify: "between", gap: "md", my: "sm", children: [
            /* @__PURE__ */ l.jsx(Pp, { order: 3, size: "h4", m: 0, children: c.title }),
            /* @__PURE__ */ l.jsxs(
              ee,
              {
                size: "xs",
                variant: "light",
                className: "agent-copy",
                onClick: () => {
                  wy(c.text).then(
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
        /* @__PURE__ */ l.jsx(Rn, { justify: "flex-end", gap: "md", mt: "lg", children: /* @__PURE__ */ l.jsx(ee, { id: "agents-done", onClick: () => s(!1), children: f("common.done") }) })
      ]
    }
  );
}
function nE(e) {
  const t = document.createElement("div");
  t.dataset.island = "agents", document.body.append(t);
  const n = { current: null };
  He("agents", t, /* @__PURE__ */ l.jsx(tE, { host: e, controller: n }));
  async function o() {
    try {
      const s = await Ji();
      n.current?.(s);
    } catch (s) {
      const a = s instanceof Ce ? s.message : String(s);
      e.say(f("agents.openError", { error: a }), "error");
      return;
    }
  }
  async function r() {
    try {
      const a = by(await Ji()).find((i) => i.id === "json");
      await wy(a.text), e.say(f("agents.copied", { title: f("home.mcpConfig") }));
    } catch (s) {
      e.say(f("agents.copyError", { error: String(s) }), "error");
    }
  }
  return { open: o, copyConfig: r };
}
const xy = [
  { id: "png", label: "PNG", detail: "export.pngDetail", icon: "ph-image" },
  { id: "svg", label: "SVG", detail: "export.svgDetail", icon: "ph-file-svg" },
  { id: "pdf", label: "PDF", detail: "export.pdfDetail", icon: "ph-file-pdf" },
  { id: "jpeg", label: "JPEG", detail: "export.jpegDetail", icon: "ph-file-jpg" },
  { id: "webp", label: "WebP", detail: "export.webpDetail", icon: "ph-file-image" }
];
function jy(e) {
  return e === "jpeg" ? "jpg" : e;
}
const sh = "original", hi = 90, Oi = "raster", zi = "canvas", ah = 25.4 / 72, mi = 0.1, oE = [
  { id: "raster", label: "export.pdfModeRaster", detail: "export.pdfModeRasterDetail", icon: "ph-image" },
  { id: "vector", label: "export.pdfModeVector", detail: "export.pdfModeVectorDetail", icon: "ph-bezier-curve" }
], rE = [
  { id: "canvas", label: "export.pageSizeCanvas", icon: "ph-frame-corners" },
  { id: "a4", label: "export.pageSizeA4", icon: "ph-file" },
  { id: "a3", label: "export.pageSizeA3", icon: "ph-files" },
  { id: "letter", label: "export.pageSizeLetter", icon: "ph-file-text" }
], sE = {
  a4: [210, 297],
  a3: [297, 420],
  letter: [215.9, 279.4]
};
function td(e, t) {
  const n = e.canvas.width, o = e.canvas.height, r = n > o;
  if (t === "canvas") {
    const y = n * ah, x = o * ah;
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
  const [s, a] = sE[t], i = r ? a : s, c = r ? s : a;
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
  const d = Math.min(i / n, c / o), u = n * d, p = o * d, h = Math.max(0, (i - u) / 2), m = Math.max(0, (c - p) / 2), v = h >= mi || m >= mi;
  return {
    pageSize: t,
    pageWidthMm: i,
    pageHeightMm: c,
    artworkWidthMm: u,
    artworkHeightMm: p,
    padXMm: v && h >= mi ? h : 0,
    padYMm: v && m >= mi ? m : 0,
    hasPadding: v,
    landscape: r
  };
}
function aE(e) {
  return Math.round(e * 10) / 10;
}
const iE = /^page\s+(\d+)(?:,\s*layer\s+([^:]+))?:\s*rasterized effect\s*\((.+)\)$/;
function lE(e) {
  if (!e || e.length === 0) return [];
  const t = [];
  for (const n of e) {
    if (n.code !== "pdfVectorFallback") continue;
    const o = iE.exec(n.message.trim()), r = o ? Number(o[1]) : null, s = o?.[2]?.trim() || null, a = n.layerId ?? s, i = o?.[3]?.trim() || null, c = n.project ?? null;
    t.push({ page: r, layerId: a, project: c, reason: i, message: n.message });
  }
  return t;
}
function ih(e) {
  const t = e.canvas.bleed;
  return t ? [t.top, t.right, t.bottom, t.left].some((n) => typeof n == "number" && n > 0) : !1;
}
function cE(e, t) {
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
function dE(e, t, n, o, r = !1) {
  if (e === "svg" && !r)
    return {
      url: kx(t, Me(n)),
      filename: `${o}.svg`
    };
  const s = jy(e);
  return { url: Zi(t, o, s), filename: `${o}.${s}` };
}
const nd = [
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
], uE = 60;
function lh(e) {
  return !e || e.pages.length === 0 ? null : {
    named: Cx(e),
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
function fE(e, t) {
  return e.length === t.length && e.every((n, o) => n.id === t[o].id);
}
function pE(e, t) {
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
function gi(e) {
  const t = [...new Set(e)].sort((o, r) => o - r), n = [];
  for (let o = 0; o < t.length; o += 1) {
    const r = t[o];
    for (; t[o + 1] === t[o] + 1; ) o += 1;
    const s = t[o];
    n.push(r === s ? `${r}` : `${r}-${s}`);
  }
  return n.join(",");
}
function ch(e, t) {
  return e.filter((n) => t.has(n.id)).map((n) => n.number);
}
function hE(e, t, n) {
  return e === "auto" ? t ? "all" : "this" : e === "set" ? t && n ? "set" : t ? "all" : "this" : e;
}
function mE(e, t, n, o) {
  return t === "all" ? [...e] : t === "selected" ? e.filter((r) => o.has(r.id)) : e.filter((r) => r.id === n);
}
function gE(e, t) {
  return new Set(e.filter((n) => t.has(n.id)).map((n) => n.id));
}
function dh(e, t) {
  return t === null || e.length === 0 ? 1 : t / Math.max(...e.map((n) => Math.max(n.width, n.height)));
}
function vi(e, t) {
  return {
    width: Math.max(1, Math.round(e.width * t)),
    height: Math.max(1, Math.round(e.height * t))
  };
}
function vE(e) {
  return e.some((t) => t.width !== e[0].width || t.height !== e[0].height);
}
function Sy(e, t) {
  const n = String(t.at(-1)?.number ?? 0).length;
  return e.slice(0, uE - 1 - n);
}
function yE(e, t, n) {
  const o = String(t.at(-1)?.number ?? 0).length, r = Sy(e, t);
  return t.map((s) => `${r}-${String(s.number).padStart(o, "0")}.${n}`);
}
function bE(e, t, n) {
  const o = e.pages.map((r) => r.id);
  return e.named ? {
    pageIds: t.map((r) => r.id),
    expectedPages: o,
    ...!n && t.length > 1 ? { separateFiles: !0 } : {}
  } : { expectedPages: o };
}
const wE = 144;
function xE(e, t) {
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
function jE({ text: e, retry: t }) {
  return /* @__PURE__ */ l.jsx(_a, { id: "export-pages-error", color: "red", role: "alert", children: /* @__PURE__ */ l.jsxs(we, { justify: "space-between", gap: "sm", children: [
    /* @__PURE__ */ l.jsx(G, { size: "sm", children: e }),
    /* @__PURE__ */ l.jsx(ee, { type: "button", size: "compact-sm", variant: "default", onClick: t, children: f("export.pagesRetry") })
  ] }) });
}
function SE(e) {
  const { pages: t, scope: n, selected: o } = e;
  return /* @__PURE__ */ l.jsxs(he, { gap: "xs", children: [
    /* @__PURE__ */ l.jsx(G, { fw: 600, children: f("export.pages") }),
    /* @__PURE__ */ l.jsx(we, { id: "export-pages", role: "radiogroup", "aria-label": f("export.pages"), grow: !0, gap: "xs", onKeyDown: e.onKeyDown, children: e.options.map((r) => /* @__PURE__ */ l.jsx(
      Ut,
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
            error: e.problem ? xE(e.problem, t.length) : null,
            autoComplete: "off",
            onChange: (r) => e.onRange(r.currentTarget.value),
            style: { flex: "1 1 14rem" }
          }
        ),
        /* @__PURE__ */ l.jsx(G, { id: "export-selected-count", size: "sm", "aria-live": "polite", "data-count": o.size, children: Be("export.selectedCount", o.size, { total: le(t.length) }) })
      ] }),
      /* @__PURE__ */ l.jsx("div", { id: "export-page-list", role: "group", "aria-label": f("export.pagesSelected"), className: "export-page-list", children: t.map((r) => {
        const s = f("pages.pageName", { index: le(r.number) }), a = Math.min(1, wE / Math.max(r.width, r.height));
        return /* @__PURE__ */ l.jsxs("label", { className: "export-page", "data-page-id": r.id, "data-checked": o.has(r.id), children: [
          /* @__PURE__ */ l.jsx("span", { className: "export-page-image", children: /* @__PURE__ */ l.jsx("img", { loading: "lazy", decoding: "async", alt: "", src: pr(e.project, r.version, a, { pageId: r.id, encode: "fast" }) }) }),
          /* @__PURE__ */ l.jsx(
            Ln,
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
const kE = {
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
function zd(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function to(e, t = "?") {
  return typeof e == "string" && e.length > 0 ? e : t;
}
function uh(e) {
  return typeof e == "number" ? le(e) : "?";
}
const CE = /* @__PURE__ */ new Set([
  "unsupportedTextRuns",
  "textFontDataUnavailable",
  "invalidTextFontData",
  "incompatibleTextCluster",
  "invalidTextSpacing",
  "invalidTextGeometry",
  "textLayoutFailed",
  "textFilterBounds"
]);
function EE(e) {
  const t = zd(e.details);
  if (e.code === "missingFont") {
    const o = typeof t.weight == "number" ? ` ${t.weight}` : "", r = t.style === "italic" ? ` ${f("runs.italic")}` : "";
    return { text: f("review.missingFont", { font: `${to(t.family)}${o}${r}` }), engine: null };
  }
  if (e.code === "missingTextGlyph") return { text: f("review.missingGlyph"), engine: e.message };
  if (CE.has(e.code)) return { text: f("review.textFails"), engine: e.message };
  if (e.code === "assetChanged") return { text: f("review.pictureFails"), engine: e.message };
  const n = xc(e);
  return n ? { text: n, engine: null } : { text: f("review.pageFails"), engine: e.message };
}
function xc(e) {
  const t = kE[e.code];
  if (t) return f(t);
  const n = zd(e.details);
  switch (e.code) {
    case "pageSetNotFound":
      return f("refusals.pageSetNotFound", { set: to(n.name) });
    case "pageSetMalformed":
      return f("refusals.pageSetMalformed", { set: to(n.set) });
    case "pageSetMemberMissing": {
      const r = (Array.isArray(n.missing) ? n.missing : []).map((s) => to(zd(s).name)).join(", ");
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
      return f("refusals.exportPageLimit", { count: uh(n.pages), limit: uh(n.limit) });
    case "exportPixelLimitExceeded":
    case "pdfPixelLimitExceeded":
      return f("refusals.exportPixelLimit");
    default:
      return null;
  }
}
function NE(e, t, n) {
  const { quality: o, pageSize: r, ...s } = n;
  return JSON.stringify([e, t, s]);
}
function od(e, t, n) {
  return e.pages.every((o) => {
    if (o.project !== t) return !0;
    const r = n?.pages.find((s) => s.id === o.pageId);
    return !r || r.revision === null || r.revision === o.revision;
  });
}
function PE(e, t) {
  return e.page ? e.page.project !== t ? "other" : e.layerId ? "layer" : e.code === "marginsLeaveNoSafeArea" ? "canvas" : "page" : null;
}
function rd(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function On(e) {
  const t = typeof e == "string" && e !== "" ? Number(e) : typeof e == "number" ? e : NaN;
  return Number.isFinite(t) ? le(t) : "?";
}
function TE(e) {
  const t = Number(e);
  return On(Number.isFinite(t) ? Math.ceil(Number(t.toFixed(3))) : e);
}
function Fd(e) {
  return typeof e == "string" && e !== "" ? f("review.layer", { name: e }) : f("review.layerWithoutName");
}
const fh = {
  top: "review.top",
  right: "review.right",
  bottom: "review.bottom",
  left: "review.left"
}, RE = {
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
function sd(e, t) {
  return (Array.isArray(e) ? e : []).map((o) => {
    const r = t[String(o)];
    return r ? f(r) : String(o);
  }).join(", ") || "?";
}
function IE(e, t, n, o) {
  const r = rd(o), s = Fd(t), a = (i) => ({ text: i, engine: null });
  switch (e) {
    case "contentOutsideMargins":
      return a(f("review.contentOutsideMargins", { layer: s, sides: sd(r.sides, fh) }));
    case "contentInsideBleed":
      return a(f("review.contentInsideBleed", { layer: s, sides: sd(r.sides, fh) }));
    case "marginsLeaveNoSafeArea": {
      const i = (c, d) => c === void 0 ? [] : [f(d, {
        margins: On(rd(c).margins),
        canvas: On(rd(c).canvas)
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
      return a(f("review.wordBrokenMidWord", { layer: s, width: On(r.width) }));
    case "textOverflowsBox":
      return a(f("review.textOverflowsBox", {
        layer: s,
        needed: TE(r.needed),
        height: On(r.height)
      }));
    case "textCoveredByLayer":
      return a(f("review.textCoveredByLayer", {
        layer: s,
        above: Fd(r.coveredByName),
        percent: On(r.percent)
      }));
    case "assetBelowTargetResolution":
      return a(f("review.assetBelowTargetResolution", {
        layer: s,
        source: `${On(r.sourceWidth)} × ${On(r.sourceHeight)}`,
        output: `${On(r.outputWidth)} × ${On(r.outputHeight)}`
      }));
    case "pdfVectorFallback":
      return a(f("review.pdfVectorFallback", { layer: s, effects: sd(r.effects, RE) }));
    case "cannotMeasureText":
      return { text: f("review.cannotMeasureText", { layer: s }), engine: n };
    default:
      return a(n);
  }
}
function ME(e) {
  const t = [], n = /* @__PURE__ */ new Map(), o = (s) => {
    const a = JSON.stringify([s.page?.project, s.page?.pageId, s.code, s.layerId]), i = n.get(a) ?? 0;
    n.set(a, i + 1), t.push({ key: `${a}${i}`, ...s });
  }, r = (s, a, i, c) => o({
    code: s.code,
    refused: !0,
    page: a,
    layerId: s.layerId ?? null,
    engine: c,
    text: s.layerId ? f("review.refusedLayer", { layer: Fd(s.layerName), text: i }) : i
  });
  if (e.refusal) {
    const s = xc(e.refusal);
    r(e.refusal, null, s ?? e.refusal.message, null);
  }
  for (const s of e.pages) {
    if (s.refusal) {
      const { text: a, engine: i } = EE(s.refusal);
      r(s.refusal, s, a, i);
    }
    for (const a of s.warnings)
      o({
        code: a.code,
        refused: !1,
        page: s,
        layerId: a.layerId ?? null,
        ...IE(a.code, a.layerName, a.message, a.details)
      });
  }
  return t;
}
const AE = 500, LE = 3e3, $E = {
  now: () => performance.now(),
  start: (e, t) => setTimeout(e, t),
  stop: (e) => clearTimeout(e)
};
class ky {
  constructor(t, n = $E) {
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
  hint(t = AE) {
    const n = this.clock.now();
    this.due !== null && this.firstHint === null || (this.firstHint ??= n, this.due = Math.max(this.notBefore, Math.min(n + t, this.firstHint + LE)), this.plan());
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
function DE(e) {
  const t = g.useRef(e);
  t.current = e;
  const [n, o] = g.useState(!1), [r, s] = g.useState(!1), [a, i] = g.useState(null), [c, d] = g.useState(null), [u, p] = g.useState(0), h = g.useRef(0), [m, v] = g.useState(0), y = g.useRef(0), x = g.useRef(null), w = g.useRef(null), C = g.useRef(!1), j = g.useRef(!1), k = g.useRef(null);
  k.current ??= new ky(async () => {
    const B = y.current, z = () => B !== y.current;
    s(!0);
    try {
      await t.current.settled();
      const F = t.current.request;
      if (z() || !F) return;
      x.current = F.key;
      const D = h.current;
      try {
        if (w.current = await gp(), z()) return;
        const H = await Tm(F.project, F.name, F.scale, F.options);
        if (z()) return;
        if (C.current = !1, j.current = !1, H === null) {
          i(null), d(f("export.reviewUnavailable"));
          return;
        }
        d(null), i({ answer: H, key: F.key, doubts: D, at: /* @__PURE__ */ new Date() });
        const _ = t.current;
        _.project && !od(H, _.project, _.list) && _.readList();
      } catch (H) {
        if (z()) return;
        if (j.current = !(H instanceof Ce), H instanceof Ce && (H.code === "pageListChanged" || H.code === "noSuchPage")) {
          C.current = !0, t.current.readList();
          return;
        }
        H instanceof Ce && i(null), d(H instanceof Ma ? f("export.reviewNoConnection") : t.current.explain(H));
      }
    } finally {
      z() || s(!1);
    }
  });
  const E = k.current, M = (B) => {
    h.current += 1, p(h.current), E.hint(B);
  }, { request: L, project: R, list: $ } = e, T = L?.key ?? null;
  return g.useEffect(() => {
    !n || T === null || T === x.current || (x.current = T, E.now());
  }, [n, T, E]), g.useEffect(() => {
    !n || T === null || !R || E.active || (C.current ? (C.current = !1, E.hint()) : a && a.key === T && !od(a.answer, R, $) && E.hint(0));
  }, [n, T, R, $, a, E]), g.useEffect(() => () => {
    y.current += 1, E.cancel();
  }, [E]), {
    on: n,
    checking: r,
    held: a,
    failure: c,
    asks: m,
    current: a !== null && c === null && a.key === T && a.doubts === u && R !== null && od(a.answer, R, $),
    press() {
      r || T === null || (x.current = T, v(m + 1), o(!0), E.now());
    },
    reset(B) {
      y.current += 1, x.current = null, C.current = !1, j.current = !1, w.current = null, E.cancel(), B && v(m + 1), o(B), s(!1), i(null), d(null);
    },
    changed(B, z) {
      if (!n) return;
      (t.current.request?.options.pages !== void 0 && (B === null || a === null || a.answer.pages.some((H) => H.project === B)) || z && B === t.current.project) && M();
    },
    async recheckFonts() {
      if (n && j.current) return M(0);
      const B = w.current, z = y.current;
      if (!n || B === null) return;
      const F = await gp().catch(() => null);
      z === y.current && w.current === B && F !== B && M(0);
    },
    unread() {
      n && M();
    }
  };
}
const ph = 200;
function OE({ review: e, project: t, set: n, onShow: o }) {
  const [r, s] = g.useState(ph), a = g.useRef(null), i = g.useRef(null), c = g.useRef(null), d = g.useRef(0), u = g.useRef(null), p = g.useRef(null), h = g.useRef(null), m = e.held ? ME(e.held.answer) : [], v = m.slice(0, r);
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
  const x = e.held?.answer.pages.length ?? 0, w = e.held ? m.length === 0 ? Be("export.reviewNone", x) : Be("export.reviewCount", m.length) : "", C = e.checking ? f("export.reviewChecking") : e.held && !e.current ? f("export.reviewOld") : e.held && n ? f("export.reviewAt", { time: pj(e.held.at) }) : "", j = [];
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
    const M = PE(E, t);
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
    Ut,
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
                        M.refused ? /* @__PURE__ */ l.jsx(tc, { size: "xs", color: "red", variant: "light", children: f("export.reviewRefused") }) : null,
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
                p.current = m[r]?.key ?? null, s(r + ph);
              }, children: f("export.reviewMore", { count: le(m.length - v.length) }) }) : null
            ]
          }
        ) : null
      ] })
    }
  );
}
const zE = 4294967295, FE = 65535, _E = 33, _d = 30, Bd = 46, BE = Uint32Array.from({ length: 256 }, (e, t) => {
  let n = t;
  for (let o = 0; o < 8; o += 1) n = n & 1 ? n >>> 1 ^ 3988292384 : n >>> 1;
  return n >>> 0;
});
function VE(e) {
  let t = 4294967295;
  for (let n = 0; n < e.length; n += 1)
    t = BE[(t ^ e[n]) & 255] ^ t >>> 8;
  return (t ^ 4294967295) >>> 0;
}
function HE(e) {
  return e.reduce(
    (t, n) => t + _d + Bd + 2 * n.name.length + n.data.size,
    22
  );
}
async function qE(e) {
  if (HE(e) > zE || e.length > FE)
    throw new RangeError("the files are too large for one ZIP");
  const t = [], n = [];
  let o = 0, r = 0;
  for (const a of e) {
    const i = new TextEncoder().encode(a.name), c = VE(new Uint8Array(await a.data.arrayBuffer())), d = (h, m) => {
      h.setUint16(m, 20, !0), h.setUint16(m + 8, _E, !0), h.setUint32(m + 10, c, !0), h.setUint32(m + 14, a.data.size, !0), h.setUint32(m + 18, a.data.size, !0), h.setUint16(m + 22, i.length, !0);
    }, u = new DataView(new ArrayBuffer(_d));
    u.setUint32(0, 67324752, !0), d(u, 4), t.push(u.buffer, i, a.data);
    const p = new DataView(new ArrayBuffer(Bd));
    p.setUint32(0, 33639248, !0), p.setUint16(4, 20, !0), d(p, 6), p.setUint32(42, o, !0), n.push(p.buffer, i), o += _d + i.length + a.data.size, r += Bd + i.length;
  }
  const s = new DataView(new ArrayBuffer(22));
  return s.setUint32(0, 101010256, !0), s.setUint16(8, e.length, !0), s.setUint16(10, e.length, !0), s.setUint32(12, r, !0), s.setUint32(16, o, !0), new Blob([...t, ...n, s.buffer], { type: "application/zip" });
}
const UE = 0.5;
function Hs(e, t = !1) {
  return {
    textAlign: "left",
    cursor: t ? "not-allowed" : "pointer",
    // A disabled choice must look disabled, not only act disabled (1.17.0).
    // The same factor applies in both themes: it dims the label and the box.
    opacity: t ? UE : 1,
    ...e ? {
      backgroundColor: "var(--color-accent-soft)",
      color: "var(--color-ink)",
      borderColor: "var(--color-accent)",
      boxShadow: "inset 3px 0 var(--color-accent)"
    } : {}
  };
}
function WE(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function yi(e) {
  return e.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "assemblash-export";
}
function KE(e) {
  return e < 1024 ? f("export.bytes", { count: le(e) }) : e < 1024 * 1024 ? `${le(Math.round(e / 102.4) / 10)} KB` : `${le(Math.round(e / (1024 * 1024) * 10) / 10)} MB`;
}
function qs(e) {
  return xy.find((t) => t.id === e)?.label ?? e.toUpperCase();
}
function ad(e) {
  return e instanceof Ce ? xc(e) ?? `${e.message} (${e.code})` : f("errors.unexpected", { message: String(e) });
}
function qt(e) {
  return le(aE(e));
}
function GE(e) {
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
const hh = 3;
function YE({ layout: e, page: t, note: n }) {
  const i = e.pageWidthMm > 0 && e.pageHeightMm > 0 ? Math.min(44 / e.pageWidthMm, 36 / e.pageHeightMm) : 1, c = Math.max(4, e.pageWidthMm * i), d = Math.max(4, e.pageHeightMm * i), u = (52 - c) / 2, p = (44 - d) / 2, h = Math.max(2, e.artworkWidthMm * i), m = Math.max(2, e.artworkHeightMm * i), v = (52 - h) / 2, y = (44 - m) / 2, x = e.pageSize === "canvas" ? f("export.pagePreviewCanvasSize", {
    width: qt(e.pageWidthMm),
    height: qt(e.pageHeightMm),
    ptWidth: le(t.width),
    ptHeight: le(t.height)
  }) : f("export.pagePreviewSize", {
    width: qt(e.pageWidthMm),
    height: qt(e.pageHeightMm)
  }), w = e.hasPadding ? e.padYMm > 0 ? f("export.pagePreviewPadVertical", {
    width: qt(e.artworkWidthMm),
    height: qt(e.artworkHeightMm),
    pad: qt(e.padYMm)
  }) : f("export.pagePreviewPadHorizontal", {
    width: qt(e.artworkWidthMm),
    height: qt(e.artworkHeightMm),
    pad: qt(e.padXMm)
  }) : f("export.pagePreviewExact");
  return /* @__PURE__ */ l.jsx(Ut, { id: "export-page-preview", "data-has-padding": e.hasPadding ? "true" : "false", withBorder: !0, p: "xs", style: {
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
function XE({ host: e, controller: t }) {
  const [n, o] = g.useState("png"), [r, s] = g.useState(sh), [a, i] = g.useState(hi), [c, d] = g.useState(!1), [u, p] = g.useState("auto"), [h, m] = g.useState({ status: "loading" }), [v, y] = g.useState(null), [x, w] = g.useState(/* @__PURE__ */ new Set()), [C, j] = g.useState(""), [k, E] = g.useState(null), [M, L] = g.useState(Oi), [R, $] = g.useState(zi), [T, B] = g.useState("assemblash-export"), [z, F] = g.useState(null), [D, H] = g.useState([]), [_, I] = g.useState(0), [N, P] = g.useState(null), [O, q] = g.useState(!1), [A, V] = g.useState(!1), [U, Q] = g.useState(null), [te, de] = g.useState(null), [ue, $e] = g.useState(null);
  Le();
  const se = g.useRef(null), X = g.useRef(0), ae = g.useRef(null), pe = g.useRef(0), [Ne, ne] = g.useState(!1), [Y, K] = g.useState(!1), J = g.useRef(null), fe = g.useRef(null), Te = g.useRef(null);
  Te.current ??= new ky(() => oe.current());
  const Re = e.document(), me = n === "pdf", je = n === "svg" || me && M === "vector", at = nd.find((W) => W.id === r) ?? nd[0], Se = h.status === "ready" ? h.list : null, xe = Se !== null && Se.pages.length > 1, it = hE(u, me, te !== null), Oe = it === "set" && te !== null;
  fe.current = Se;
  const vn = Se !== null && v === null, Yn = vn && it === "this", Ie = Oe || !Se ? null : Yn ? [] : xe ? mE(Se.pages, it === "set" ? "all" : it, v, x) : [...Se.pages], Ke = Ie?.[0] ?? (Re ? { width: Re.canvas.width, height: Re.canvas.height } : null), gt = Ke ? { canvas: { width: Ke.width, height: Ke.height } } : null, Co = Ie !== null && vE(Ie), Xn = Ie ? Ie.some((W) => W.bleed) || !xe && Re !== null && ih(Re) : Re !== null && ih(Re), pt = !me && Ie !== null && Ie.length > 1, Xt = me && gt ? td(gt, R) : null, Eo = xe && it === "selected" ? k ?? (x.size === 0 ? { kind: "empty", value: "" } : null) : null, Jn = h.status !== "ready" || Eo !== null || Ie !== null && Ie.length === 0;
  function Zo(W) {
    const ke = Ie?.length ? Ie : Ke ? [Ke] : [];
    return je ? 1 : dh(ke, W);
  }
  function Dr() {
    se.current && URL.revokeObjectURL(se.current), se.current = null, $e(null), P(null), F(null), H([]), I(0);
  }
  function Ae() {
    X.current += 1, q(!1), Dr();
  }
  async function Ze(W, ke, Fe, { again: Ge = !1, pick: wn = !0 } = {}) {
    pe.current += 1;
    const er = pe.current;
    m({ status: "loading", again: Ge }), ne(!1);
    try {
      const Nt = lh(await kd(W));
      if (er !== pe.current) return;
      const Ht = Nt?.pages ?? [], Jt = e.document()?.id, Bs = Ht.find((qe) => qe.id === ke) ?? (wn ? Ht.find((qe) => qe.id === Jt) ?? Ht[0] : null) ?? null, xn = gE(Ht, Fe);
      y(Bs?.id ?? null), w(xn), j(gi(ch(Ht, xn))), E(null), m({ status: "ready", list: Nt });
    } catch (Nt) {
      er === pe.current && m({ status: "failed", text: ad(Nt) });
    }
  }
  const yn = g.useRef(async () => {
  }), ai = g.useRef(() => {
  }), oe = g.useRef(async () => {
  });
  oe.current = async () => {
    const W = ae.current, ke = pe.current;
    if (W === null) return;
    const Fe = await kd(W).then(lh, () => null), Ge = fe.current;
    if (ke !== pe.current || !Ge) return;
    if (!Fe) {
      ai.current();
      return;
    }
    const wn = fE(Ge.pages, Fe.pages);
    wn && m({ status: "ready", list: Fe }), ne(!wn), wn && await yn.current();
  };
  function ve() {
    U && (Ae(), Ze(U, v, x, { again: !0, pick: !1 }), window.document.getElementById("export-confirm")?.focus());
  }
  function No(W) {
    W !== it && (Ae(), p(W), W === "selected" && Se && x.size === 0 && v && Zn(/* @__PURE__ */ new Set([v])));
  }
  function Zn(W) {
    w(W), j(Se ? gi(ch(Se.pages, W)) : ""), E(null);
  }
  function Lt(W, ke) {
    Ae();
    const Fe = new Set(x);
    ke ? Fe.add(W) : Fe.delete(W), Zn(Fe);
  }
  function vt(W) {
    if (Ae(), j(W), !Se) return;
    const ke = pE(W, Se.pages.length);
    E(ke.ok ? null : ke.problem), ke.ok ? w(new Set(ke.numbers.map((Fe) => Se.pages[Fe - 1].id))) : ke.problem.kind === "empty" && w(/* @__PURE__ */ new Set());
  }
  function lt() {
    if (!Ke || !gt) return f("export.noProject");
    if (h.status === "loading") return f("export.pagesLoading");
    if (h.status === "failed") return "";
    if (Oe && te)
      return M === "vector" ? f("export.pageSetVectorSummary", { count: le(te.count), set: te.set }) : f("export.pageSetSummary", { count: le(te.count), set: te.set });
    if (Yn) return f("export.pageRemoved");
    if (Eo || Ie && Ie.length === 0) return f("export.noPages");
    if (pt && Ie) {
      const Jt = yE(yi(T), Ie, jy(n)), Bs = Jt.length > hh ? `${Jt.slice(0, hh - 1).join(", ")} … ${Jt.at(-1)}` : Jt.join(", ");
      return `${Be("export.batchSummary", Jt.length, { format: qs(n), pages: gi(Ie.map((xn) => xn.number)) })} ${Bs}`;
    }
    const W = vi(Ke, Zo(at.longEdge)), ke = `${le(W.width)} × ${le(W.height)}`;
    if (n === "svg") return `${ke} · ${f("export.svgSummary")}`;
    if (!me) return `${ke} · ${f("export.imageSummary", { format: qs(n) })}`;
    const Fe = td(gt, R), Ge = qt(Fe.pageWidthMm), wn = qt(Fe.pageHeightMm), er = M === "vector" ? f("export.vectorPdfSummary", { width: Ge, height: wn }) : f("export.rasterPdfSummary", { pixels: ke, width: Ge, height: wn }), Nt = Ie ?? null;
    return Nt ? `${xe ? Be("export.pdfPagesNumbered", Nt.length, { pages: gi(Nt.map((Jt) => Jt.number)) }) : Be("export.pdfPages", Nt.length)} · ${er}` : er;
  }
  g.useEffect(() => {
    const W = () => {
      const ke = e.document(), Fe = e.project();
      if (!ke || !Fe) {
        e.say(f("export.projectRequired"), "error");
        return;
      }
      Ae();
      const Ge = J.current?.project === Fe ? J.current : null;
      J.current = null, B(Ge?.name ?? yi(ke.name ?? Fe)), o(Ge?.format ?? "png"), s(Ge?.resolution ?? sh), i(Ge?.quality ?? hi), d(Ge?.print ?? !1), p(Ge?.scope ?? "auto"), L(Ge?.pdfMode ?? Oi), $(Ge?.pageSize ?? zi), Q(Fe), de(e.pageSet()), ae.current = Fe, Te.current.cancel(), Vt.reset(Ge !== null), K(!1), V(!0), Ge ? Ze(Fe, Ge.current, Ge.selected, { pick: !1 }) : Ze(Fe, ke.id, /* @__PURE__ */ new Set());
    };
    return t.open = W, window.addEventListener("assemblash:export-open", W), () => {
      window.removeEventListener("assemblash:export-open", W), delete t.open, se.current && URL.revokeObjectURL(se.current);
    };
  }, [t, e]);
  function tt(W) {
    W !== n && (Ae(), o(W), W === "pdf" && s("original"));
  }
  function ct(W) {
    const ke = yi(T), Fe = {
      ...cE({
        format: n,
        quality: a,
        pageSet: Oe && te ? te.set : null,
        pdfMode: M,
        pageSize: R
      }),
      ...me && c && Xn ? { print: !0 } : {},
      ...Se && Ie ? bE(Se, Ie, me) : {}
    };
    return n === "svg" && (Fe.format = "svg"), {
      scale: Zo(at.longEdge),
      name: pt && Ie ? Sy(ke, Ie) : ke,
      options: Fe
    };
  }
  async function St(W) {
    if (W.preventDefault(), O || Jn || !W.currentTarget.reportValidity()) return;
    const ke = e.document();
    if (!U || !ke || !Ke) return;
    if (e.project() !== U) {
      Or();
      return;
    }
    const { scale: Fe, name: Ge, options: wn } = ct(), er = vi(Ke, Fe), Nt = qs(n);
    B(yi(T));
    const Ht = n === "svg" && !Se?.named, Jt = dE(n, U, ke, Ge, !Ht);
    Ae();
    const Bs = X.current, xn = () => Bs !== X.current;
    q(!0), await e.guard(f("export.openButton"), async () => {
      if (!xn())
        try {
          const qe = Ht ? { path: "", ...er, bytes: 0 } : await Ex(U, Ge, Fe, wn), tr = qe.files && qe.files.length > 1 ? qe.files : null, li = tr ? tr.length : me && qe.pages !== void 0 ? qe.pages : null;
          if (li !== null ? e.say(Be("export.exportedCount", li, { format: Nt })) : Ht || e.say(f("export.exported", { width: le(qe.width), height: le(qe.height), format: Nt })), xn()) return;
          let ci, up = Jt.filename;
          if (tr) {
            const jn = [];
            for (const Vs of tr) {
              const di = Vs.path.slice(Vs.path.lastIndexOf("/") + 1), fp = di.lastIndexOf(".");
              if (jn.push({ name: di, data: await Qi(Zi(U, di.slice(0, fp), di.slice(fp + 1)), Vs) }), xn()) return;
            }
            ci = await qE(jn), up = `${Ge}.zip`;
          } else
            ci = Ht ? await _l(Jt.url) : await Qi(Jt.url, qe);
          const rx = !Ht || Vt.on ? qe.warnings ?? [] : await Tm(U, Ge, Fe, wn).then((jn) => jn?.pages.flatMap((Vs) => Vs.warnings) ?? [], () => []);
          if (xn()) return;
          se.current = URL.createObjectURL(ci), $e({ url: se.current, filename: up }), H(lE(qe.warnings).map((jn) => (
            // Only a page set has pages of more than one project.
            Oe || jn.project !== U ? jn : { ...jn, project: null }
          ))), I(rx.filter((jn) => jn.code !== "pdfVectorFallback" && jn.code !== "lockReclaimed").length);
          const Bc = KE(Ht || tr ? ci.size : qe.bytes);
          P(tr ? Be("export.readyFiles", tr.length, { format: Nt, size: Bc }) : li !== null ? Be("export.readyCount", li, { format: Nt, size: Bc }) : `${le(qe.width)} × ${le(qe.height)} ${f("export.ready", { format: Nt, size: Bc })}`), Ht && e.say(f("export.exported", { width: le(qe.width), height: le(qe.height), format: Nt }));
        } catch (qe) {
          throw xn() || (F({ code: qe instanceof Ce ? qe.code : "unexpected", text: ad(qe) }), qe instanceof Ce && (qe.code === "pageListChanged" || qe.code === "noSuchPage") && await Ze(U, v, x, { again: !0, pick: !1 })), qe;
        }
    }), xn() || q(!1);
  }
  const bn = Oe && te ? te.count : Ie?.length ?? 1, Po = O ? bn > 1 ? f("export.renderingPages", { count: le(bn) }) : f("export.renderingSize", (() => {
    const W = Ke ? vi(Ke, Zo(at.longEdge)) : { width: 0, height: 0 };
    return { width: le(W.width), height: le(W.height) };
  })()) : N ?? lt(), Qo = xe && Se ? [
    { id: "this", icon: "ph-file", label: vn ? f("export.pagesCurrentRemoved") : f("export.pagesCurrent", { page: le(Se.pages.find((W) => W.id === v)?.number ?? 1) }) },
    { id: "selected", icon: "ph-check-square", label: f("export.pagesSelected") },
    { id: "all", icon: "ph-files", label: Be("export.pagesAll", Se.pages.length) }
  ] : [
    { id: "this", icon: "ph-file", label: f(vn ? "export.pagesCurrentRemoved" : "export.pagesThis") },
    ...vn && Se ? [{ id: "all", icon: "ph-files", label: Be("export.pagesAll", Se.pages.length) }] : []
  ];
  me && te && Qo.push({ id: "set", icon: "ph-stack", label: f("export.pagesSet", { count: le(te.count), set: te.set }) });
  const ii = A && U && Re && !Jn && !Ne ? ct() : null, dp = ii && U ? { project: U, ...ii, key: NE(U, ii.scale, ii.options) } : null, Vt = DE({
    request: dp,
    project: U,
    list: Se,
    settled: e.settled,
    explain: ad,
    readList: () => Te.current.now()
  });
  yn.current = Vt.recheckFonts, ai.current = Vt.unread;
  const Or = () => {
    pe.current += 1, ae.current = null, J.current = null, Te.current.cancel(), Vt.reset(!1), V(!1), Ae();
  };
  t.close = (W) => {
    J.current && (W === void 0 || W === J.current.project) && (J.current = null), ae.current !== null && (W === void 0 || W === ae.current) && Or();
  }, t.changed = (W, ke = !1) => {
    ae.current !== null && ((W === null || W === ae.current) && Te.current.hint(), Vt.changed(W, ke));
  };
  function ox(W) {
    if (!U || !W.page || W.page.project !== U || ae.current === null) return;
    const ke = { project: U, format: n, resolution: r, quality: a, print: c, scope: u, current: v, selected: x, pdfMode: M, pageSize: R, name: T };
    K(!0), Or(), J.current = ke, e.show({
      project: U,
      pageId: W.page.pageId,
      revision: W.page.revision,
      layerId: W.layerId,
      canvas: W.code === "marginsLeaveNoSafeArea"
    });
  }
  return /* @__PURE__ */ l.jsx(ft, { id: "export-dialog", "data-state": A ? "open" : "closed", opened: A, onClose: Or, title: null, withCloseButton: !1, returnFocus: !Y, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, children: /* @__PURE__ */ l.jsx("div", { className: "export-mantine-root", children: /* @__PURE__ */ l.jsx("form", { id: "export-form", onSubmit: (W) => {
    St(W);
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
        ].map(([W, ke, Fe]) => /* @__PURE__ */ l.jsxs(
          ee,
          {
            "data-preset": W + "-" + ke,
            type: "button",
            size: "compact-xs",
            disabled: O,
            variant: "light",
            onClick: () => {
              tt(W), s(ke), i(hi), d(!1), u === "set" && p("auto"), L(Oi), $(zi), Ae();
            },
            children: [
              qs(W),
              " · ",
              Fe
            ]
          },
          W + ke
        ))
      ] }),
      /* @__PURE__ */ l.jsx(G, { fw: 600, children: f("export.format") }),
      /* @__PURE__ */ l.jsx(lo, { id: "export-formats", role: "radiogroup", "aria-label": f("export.format"), cols: { base: 2, xs: 3, md: 5 }, spacing: "xs", onKeyDown: Us, children: xy.map((W) => /* @__PURE__ */ l.jsx(Ut, { component: "button", type: "button", "data-format": W.id, role: "radio", "aria-checked": n === W.id, withBorder: !0, p: "xs", style: Hs(n === W.id), onClick: () => tt(W.id), children: /* @__PURE__ */ l.jsxs(he, { gap: 4, children: [
        /* @__PURE__ */ l.jsxs(we, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx("b", { children: W.label })
        ] }),
        /* @__PURE__ */ l.jsx(G, { size: "xs", children: f(W.detail) })
      ] }) }, W.id)) })
    ] }),
    A && h.status === "failed" && U ? /* @__PURE__ */ l.jsx(jE, { text: h.text, retry: () => {
      Ae(), Ze(U, v ?? Re?.id ?? null, x);
    } }) : null,
    A && U && Qo.length > 1 ? /* @__PURE__ */ l.jsx(
      SE,
      {
        project: U,
        pages: Se?.pages ?? [],
        options: Qo,
        scope: xe || vn || it === "set" ? it : "this",
        selected: x,
        range: C,
        problem: Eo,
        choiceStyle: Hs,
        onKeyDown: Us,
        onScope: No,
        onToggle: Lt,
        onRange: vt
      }
    ) : null,
    A && Ne ? /* @__PURE__ */ l.jsx(Ut, { id: "export-pages-changed", role: "alert", withBorder: !0, p: "xs", children: /* @__PURE__ */ l.jsxs(we, { justify: "space-between", gap: "sm", children: [
      /* @__PURE__ */ l.jsx(G, { size: "sm", children: f("export.pagesChanged") }),
      /* @__PURE__ */ l.jsx(ee, { id: "export-pages-show", type: "button", size: "compact-sm", variant: "default", disabled: O, onClick: ve, children: f("export.pagesShowNew") })
    ] }) }) : null,
    n === "pdf" ? /* @__PURE__ */ l.jsxs(he, { gap: "xs", children: [
      /* @__PURE__ */ l.jsx(G, { fw: 600, children: f("export.pdfMode") }),
      /* @__PURE__ */ l.jsx(lo, { id: "export-pdf-mode", role: "radiogroup", "aria-label": f("export.pdfMode"), cols: 2, spacing: "xs", onKeyDown: Us, children: oE.map((W) => /* @__PURE__ */ l.jsx(Ut, { component: "button", type: "button", "data-pdf-mode": W.id, role: "radio", "aria-checked": M === W.id, withBorder: !0, p: "xs", style: Hs(M === W.id), onClick: () => {
        Ae(), L(W.id);
      }, children: /* @__PURE__ */ l.jsxs(he, { gap: 4, children: [
        /* @__PURE__ */ l.jsxs(we, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx("b", { children: f(W.label) })
        ] }),
        /* @__PURE__ */ l.jsx(G, { size: "xs", children: f(W.detail) })
      ] }) }, W.id)) })
    ] }) : null,
    n === "pdf" ? /* @__PURE__ */ l.jsxs(he, { gap: "xs", children: [
      /* @__PURE__ */ l.jsx(G, { fw: 600, children: f("export.pageSize") }),
      /* @__PURE__ */ l.jsx(lo, { id: "export-page-size", role: "radiogroup", "aria-label": f("export.pageSize"), cols: { base: 2, xs: 4 }, spacing: "xs", onKeyDown: Us, children: rE.map((W) => {
        const ke = gt ? td(gt, W.id) : null;
        return /* @__PURE__ */ l.jsx(Ut, { component: "button", type: "button", "data-page-size": W.id, role: "radio", "aria-checked": R === W.id, withBorder: !0, p: "xs", style: Hs(R === W.id), onClick: () => {
          Ae(), $(W.id);
        }, children: /* @__PURE__ */ l.jsxs(he, { gap: 4, children: [
          /* @__PURE__ */ l.jsxs(we, { gap: "xs", wrap: "nowrap", children: [
            /* @__PURE__ */ l.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ l.jsx("b", { children: f(W.label) })
          ] }),
          /* @__PURE__ */ l.jsx(G, { size: "xs", children: ke ? f("export.pageSizeMm", { width: qt(ke.pageWidthMm), height: qt(ke.pageHeightMm) }) : "" })
        ] }) }, W.id);
      }) }),
      Xt && Ke ? /* @__PURE__ */ l.jsx(
        YE,
        {
          layout: Xt,
          page: Ke,
          note: Co && Ie ? f("export.pagesMixed", { page: le(Ie[0].number) }) : null
        }
      ) : null
    ] }) : null,
    /* @__PURE__ */ l.jsxs(he, { id: "export-resolution-row", "aria-disabled": je, gap: "xs", children: [
      /* @__PURE__ */ l.jsx(G, { fw: 600, children: f("export.resolution") }),
      /* @__PURE__ */ l.jsx(we, { id: "export-options", role: "radiogroup", "aria-label": f("export.resolution"), "aria-disabled": je, grow: !0, onKeyDown: Us, children: nd.map((W) => {
        const ke = Ke ? vi(Ke, dh(Ie?.length ? Ie : [Ke], W.longEdge)) : null;
        return /* @__PURE__ */ l.jsx(Ut, { component: "button", type: "button", "data-resolution": W.id, disabled: je, role: "radio", "aria-checked": r === W.id && !je, withBorder: !0, p: "xs", style: Hs(r === W.id && !je, je), onClick: () => {
          s(W.id), Ae();
        }, children: /* @__PURE__ */ l.jsxs(he, { gap: 4, children: [
          /* @__PURE__ */ l.jsxs(we, { gap: "xs", children: [
            /* @__PURE__ */ l.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ l.jsx("b", { children: W.id === "original" ? f("export.original") : W.id === "8k" ? f("export.resolution8k") : W.label })
          ] }),
          /* @__PURE__ */ l.jsx(G, { size: "sm", children: ke ? `${le(ke.width)} × ${le(ke.height)}` : f(W.id === "original" ? "export.documentSize" : `export.longEdge${W.id}`) })
        ] }) }, W.id);
      }) })
    ] }),
    n === "jpeg" ? /* @__PURE__ */ l.jsx(ds, { id: "export-quality", label: f("export.quality"), description: f("export.qualityHint"), value: a, min: 1, max: 100, step: 1, clampBehavior: "strict", allowDecimal: !1, required: !0, onChange: (W) => {
      Ae(), i(typeof W == "number" ? W : Number(W) || hi);
    } }) : null,
    n === "pdf" && Xn ? /* @__PURE__ */ l.jsx(Ln, { id: "export-print", label: f("export.print"), description: f("export.printHint"), checked: c, onChange: (W) => {
      Ae(), d(W.currentTarget.checked);
    } }) : null,
    /* @__PURE__ */ l.jsx(et, { id: "export-name", label: f("export.fileName"), value: T, onChange: (W) => {
      Ae(), B(W.currentTarget.value);
    }, pattern: "[A-Za-z0-9_-]+", maxLength: 60, required: !0 }),
    D.length > 0 && !Vt.on ? /* @__PURE__ */ l.jsx(Ut, { id: "export-warnings", role: "status", "aria-label": f("export.warningsLabel"), withBorder: !0, p: "sm", style: {
      backgroundColor: "var(--color-surface-subtle)",
      color: "var(--color-ink)",
      borderColor: "var(--color-line)",
      borderLeft: "3px solid var(--color-accent)"
    }, children: /* @__PURE__ */ l.jsxs(he, { gap: 6, children: [
      /* @__PURE__ */ l.jsxs(we, { gap: "xs", wrap: "nowrap", children: [
        /* @__PURE__ */ l.jsx("i", { className: "ph ph-warning", "aria-hidden": "true", style: { color: "var(--color-accent)" } }),
        /* @__PURE__ */ l.jsx(G, { size: "sm", fw: 600, children: Be("export.vectorFallbackHeading", D.length) })
      ] }),
      /* @__PURE__ */ l.jsx("ul", { style: { margin: 0, paddingLeft: "1.25rem", fontSize: "var(--text-sm)" }, children: D.map((W, ke) => /* @__PURE__ */ l.jsx(
        "li",
        {
          "data-warning-code": "pdfVectorFallback",
          "data-warning-page": W.page ?? "",
          "data-warning-layer": W.layerId ?? "",
          "data-warning-project": W.project ?? "",
          children: GE(W)
        },
        `${W.page ?? ""}-${W.project ?? ""}-${W.layerId ?? ""}-${ke}`
      )) })
    ] }) }) : null,
    _ > 0 && !Vt.on ? /* @__PURE__ */ l.jsx(G, { id: "export-other-warnings", size: "sm", children: Be("export.otherWarnings", _) }) : null,
    Vt.on && U ? /* @__PURE__ */ l.jsx(OE, { review: Vt, project: U, set: Oe, onShow: ox }) : null,
    z ? /* @__PURE__ */ l.jsx(G, { id: "export-error", role: "alert", c: "red", fw: 500, "data-error-code": z.code, children: z.text }) : null,
    /* @__PURE__ */ l.jsxs("div", { className: "export-footer", children: [
      /* @__PURE__ */ l.jsx(G, { id: "export-summary", "aria-live": "polite", size: "sm", fw: 500, children: Po }),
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
            "aria-disabled": dp === null || Vt.checking,
            "aria-busy": Vt.checking,
            onClick: Vt.press,
            children: [
              /* @__PURE__ */ l.jsx("i", { className: "ph ph-list-checks", "aria-hidden": "true" }),
              " ",
              f(Vt.on ? "export.reviewAgain" : "export.review")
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
            "aria-disabled": O || Jn,
            disabled: Jn && !(h.status === "loading" && h.again),
            value: "default",
            children: [
              /* @__PURE__ */ l.jsx("i", { className: `ph ${O ? "ph-circle-notch" : "ph-export"}`, "aria-hidden": "true" }),
              " ",
              O ? f("export.rendering") : f("export.confirm", { format: qs(n) })
            ]
          }
        )
      ] })
    ] })
  ] }) }) }) });
}
function JE(e) {
  const t = WE("export-dialog-mount"), n = {};
  return He("export", t, /* @__PURE__ */ l.jsx(XE, { host: e, controller: n })), {
    open: () => {
      n.open ? n.open() : queueMicrotask(() => n.open?.());
    },
    close: (o) => n.close?.(o),
    changed: (o, r) => n.changed?.(o, r)
  };
}
function mh(e, t, n) {
  const o = n * Math.PI / 180, r = Math.sin(o), s = Math.cos(o);
  return { x: e * s - t * r, y: e * r + t * s };
}
function Cf(e) {
  const t = e.rotation * Math.PI / 180, n = Math.abs(Math.sin(t)), o = Math.abs(Math.cos(t)), r = e.width * o + e.height * n, s = e.width * n + e.height * o, a = e.x + e.width / 2, i = e.y + e.height / 2;
  return {
    x: a - r / 2,
    y: i - s / 2,
    width: r,
    height: s
  };
}
function jc(e) {
  if (e.length === 0) return { x: 0, y: 0, width: 0, height: 0 };
  const t = e.map(Cf), n = Math.min(...t.map((a) => a.x)), o = Math.min(...t.map((a) => a.y)), r = Math.max(...t.map((a) => a.x + a.width)), s = Math.max(...t.map((a) => a.y + a.height));
  return { x: n, y: o, width: r - n, height: s - o };
}
function ZE(e, t) {
  const n = e.width ?? 0, o = e.height ?? 0;
  if (!(n > 0) || !(o > 0)) return { width: 300, height: 200 };
  const r = Math.min(t.width / n, t.height / o, 1);
  return {
    width: Math.max(1, Math.round(n * r)),
    height: Math.max(1, Math.round(o * r))
  };
}
function Cy(e, t, n, o = !1) {
  const r = n.width / (o ? t.width : Math.max(1, t.width)), s = n.height / (o ? t.height : Math.max(1, t.height)), a = n.x + (e.x + e.width / 2 - t.x) * r, i = n.y + (e.y + e.height / 2 - t.y) * s, c = o ? e.width * r : Math.max(1, e.width * r), d = o ? e.height * s : Math.max(1, e.height * s);
  return {
    x: a - c / 2,
    y: i - d / 2,
    width: c,
    height: d
  };
}
function id(e) {
  const t = new DataView(new ArrayBuffer(8));
  return t.setFloat64(0, e), t.setBigUint64(0, t.getBigUint64(0) + 1n), t.getFloat64(0);
}
function QE(e, t, n, o, r, s, a = [e]) {
  if (![e.x, e.y, e.width, e.height, t, o, r].every(Number.isFinite)) return null;
  const i = n.includes("e") ? 1 : n.includes("w") ? -1 : 0, c = n.includes("s") ? 1 : n.includes("n") ? -1 : 0, d = mh(o, r, -t), u = i * d.x * (s.centre ? 2 : 1), p = c * d.y * (s.centre ? 2 : 1);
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
    s.ratio ? x = w = id(x) : ($ && (x = id(x)), T && (w = id(w)));
  }
  if (x === 1 && w === 1) return { ...e };
  const C = e.width * x, j = e.height * w, k = mh(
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
function e1(e, t) {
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
function t1(e, t, n) {
  const o = (e.transform.rotation ?? 0) * Math.PI / 180, r = Math.cos(o), s = Math.sin(o), a = e.transform.flipHorizontal ? -1 : 1, i = e.transform.flipVertical ? -1 : 1, c = (n.width - t.width) / 2, d = (n.height - t.height) / 2, u = n.x - t.x, p = n.y - t.y;
  if (e.type === "text" || e.type === "group") {
    const k = r * a * c - s * i * d, E = s * a * c + r * i * d, M = e.type === "group" && (a < 0 || i < 0), L = [1, 0, 0, 1, u + (M ? 0 : c) - k, p + (M ? 0 : d) - E];
    return L.every(Number.isFinite) ? L : null;
  }
  const h = n.width / t.width, m = n.height / t.height, v = r * r * h + s * s * m, y = r * s * (h - m), x = s * s * h + r * r * m, w = t.x + t.width / 2, C = t.y + t.height / 2, j = [v, y, y, x, n.x + n.width / 2 - v * w - y * C, n.y + n.height / 2 - y * w - x * C];
  return j.every(Number.isFinite) ? j : null;
}
class Ey {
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
function n1(e, t, n, o) {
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
const ld = ["context.duplicate", "context.lock", "context.unlock", "context.bringForward", "context.sendBackward", "context.delete"];
function o1({ commands: e, protectedLayer: t, presses: n }) {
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
          Tn,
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
function r1(e, t, n, o) {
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
      const u = c.filter((p) => p.kind === "item" && ld.includes(p.key));
      u.sort((p, h) => ld.indexOf(p.key) - ld.indexOf(h.key)), i = He("selection-tools", e, /* @__PURE__ */ l.jsx(o1, { commands: u, protectedLayer: d, presses: o })), a();
    }
  };
}
function s1(e, t, n) {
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
const a1 = 0.1, i1 = 8, l1 = [0.125, 0.1768, 0.25, 0.3536, 0.5, 0.7071, 1], c1 = 2048, d1 = 4096, u1 = 32;
function dl(e) {
  return Number.isFinite(e) ? Math.min(i1, Math.max(a1, e)) : 1;
}
function Ny(e, t, n = c1) {
  const o = Math.max(e.width, e.height), r = l1, s = Number.isFinite(t) && t > 0 ? Math.min(1, t) : 1;
  let a = r.find((i) => i >= s - 1e-9) ?? 1;
  if (Number.isFinite(o) && o > 0 && o * a > n) {
    const i = r.filter((c) => o * c <= n);
    a = i.length > 0 ? i[i.length - 1] : Math.max(1e-4, Math.floor(n / o * 1e4) / 1e4);
  }
  return a;
}
function Py(e, t) {
  return Number.isFinite(t) && t > e * 1.001;
}
function Ty(e, t, n) {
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
function Ry(e, t, n, o = 0, r = d1) {
  if (![e.width, e.height, t.x, t.y, t.width, t.height, n].every(Number.isFinite) || e.width <= 0 || e.height <= 0 || t.width <= 0 || t.height <= 0 || n <= 0) return null;
  let s = Math.fround(Math.min(n, u1));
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
function Iy(e, t, n, o = 0) {
  const r = Math.max(0, t.x), s = Math.max(0, t.y), a = Math.min(n.width, t.x + t.width), i = Math.min(n.height, t.y + t.height);
  return e.x <= r + o && e.y <= s + o && e.x + e.w >= a - o && e.y + e.h >= i - o;
}
function Ef(e, t) {
  const n = e.width >= e.height, o = n ? e.width : e.height, r = Math.max(1, Math.round(o * t)), s = r / o;
  return {
    width: n ? r : e.width * s,
    height: n ? e.height * s : r,
    scale: s
  };
}
function My(e, t, n, o) {
  const r = Number.isFinite(o) && o > 0 ? o : 1, s = (d) => Math.floor(d * r + 1e-6) / r, a = (d, u, p, h) => {
    const m = Math.max(0, u - p - h), v = Math.max(0, m - Math.max(0, Math.min(n, m / 2))), y = d + p;
    return { before: Math.max(0, s(y + v) - y), after: s(v) };
  }, i = a(e.left, e.width, t.left, t.right), c = a(e.top, e.height, t.top, t.bottom);
  return { left: i.before, right: i.after, top: c.before, bottom: c.after };
}
function f1(e, t, n, o) {
  const r = (s, a, i, c, d) => {
    const u = s + c;
    return { min: Math.min(u, s + a - d - i), max: u };
  };
  return {
    left: r(e.left, e.width, t.width, n.left + o.left, n.right + o.right),
    top: r(e.top, e.height, t.height, n.top + o.top, n.bottom + o.bottom)
  };
}
function p1(e) {
  if (typeof e != "string") return !1;
  const t = /^v?(\d+)\.(\d+)\.(\d+)(?![\d.])/.exec(e.trim());
  if (!t) return !1;
  const [n, o, r] = [Number(t[1]), Number(t[2]), Number(t[3])];
  return n !== 1 ? n > 1 : o !== 16 ? o > 16 : r >= 1;
}
function h1(e) {
  const t = [137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82];
  if (e.length < 24 || t.some((o, r) => e[r] !== o)) return null;
  const n = (o) => (e[o] << 24 | e[o + 1] << 16 | e[o + 2] << 8 | e[o + 3]) >>> 0;
  return { width: n(16), height: n(20) };
}
function gh(e, t) {
  return Math.abs(e.width - t.width) <= 1 && Math.abs(e.height - t.height) <= 1;
}
const m1 = "Aa Bb 0123", _r = /* @__PURE__ */ new Map(), Vd = /* @__PURE__ */ new WeakMap(), Hd = /* @__PURE__ */ new WeakSet();
function g1(e) {
  let t = _r.get(e);
  if (!t && (t = _l(e).catch((n) => {
    throw _r.delete(e), n;
  }), _r.set(e, t), _r.size > 64)) {
    const n = _r.keys().next().value;
    n && _r.delete(n);
  }
  return t;
}
function qd(e) {
  for (const t of e.querySelectorAll("img[data-font-specimen]")) {
    const n = Vd.get(t);
    n && URL.revokeObjectURL(n), Vd.delete(t), Hd.add(t), t.removeAttribute("src");
  }
}
function v1(e, t, n) {
  const o = window.document.createElement("span");
  o.className = "font-specimen";
  const r = window.document.createElement("img");
  r.className = "font-specimen-image", r.dataset.fontSpecimen = "", r.alt = "", r.setAttribute("aria-hidden", "true");
  const s = window.document.createElement("span");
  s.className = "font-specimen-status", s.hidden = !0, o.append(r, s), e.append(o), g1(t).then((a) => {
    if (!r.isConnected || Hd.has(r)) return;
    const i = URL.createObjectURL(a);
    Vd.set(r, i), r.src = i, s.hidden = !0;
  }).catch(() => {
    !r.isConnected || Hd.has(r) || (s.textContent = f(n), s.hidden = !1);
  });
}
function y1(e) {
  return e.find((t) => t.weight === 400 && t.style === "normal") ?? e.find((t) => t.style === "normal") ?? e[0] ?? null;
}
function Ay(e, t, n = m1) {
  v1(e, Cd(t, n), "fonts.previewUnavailable");
}
function Ly(e, t) {
  return t.filter((n) => n.family === e).sort((n, o) => n.weight - o.weight);
}
let b1 = 0;
function w1({ host: e, value: t, disabled: n, label: o, onCommit: r }) {
  const s = g.useMemo(() => ({ initialFamily: t, initialDisabled: n }), []);
  return g.useEffect(() => {
    s.setFamily?.(t), s.setDisabled?.(n);
  }, [s, t, n]), s.label = o, /* @__PURE__ */ l.jsx("span", { className: "font-selector", children: /* @__PURE__ */ l.jsx($y, { host: e, actions: s, onCommit: r }) });
}
let x1 = 0;
function j1(e, t) {
  const n = e.trim().toLowerCase();
  return n ? t.families.find((o) => o.toLowerCase() === n) ?? null : null;
}
function S1({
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
      return t && Ay(i, t), () => qd(i);
  }, [t]), /* @__PURE__ */ l.jsx("li", { ref: a, id: r, "data-family": e, className: n ? "active" : void 0, "aria-selected": o, onMouseDown: s, children: /* @__PURE__ */ l.jsxs(De.Option, { value: e, active: n, selected: o, children: [
    /* @__PURE__ */ l.jsx("span", { className: "font-selector-family", children: e }),
    /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", c: "dimmed", className: "font-selector-faces", children: t ? `${t.style === "italic" ? f("fonts.styleItalic") : f("fonts.styleNormal")} ${le(t.weight)}` : f("fonts.facesUnknown") }),
    !t && /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", children: f("fonts.previewUnavailable") })
  ] }) });
}
function $y({
  host: e,
  onCommit: t,
  actions: n
}) {
  Le();
  const [o, r] = g.useState(n.initialFamily), [s, a] = g.useState(!1), [i, c] = g.useState(n.initialDisabled), [d, u] = g.useState(-1), p = g.useRef(null), h = g.useRef(""), m = g.useMemo(() => `font-selector-options-${++x1}`, []), v = af({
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
    const $ = j1(R, e.store());
    if (!$) {
      a(!0);
      return;
    }
    h.current = $, r($), a(!1), t($);
  }, [C, e, t]), E = g.useCallback(() => {
    r(p.current?.value ?? ""), a(!1), u(-1), v.openDropdown();
  }, [v]), M = g.useCallback((R) => {
    p.current = R, R && (R.onfocus = () => Bn.flushSync(() => E()), R.onblur = k, R.oninput = () => {
      Bn.flushSync(() => {
        r(R.value), a(!1), u(-1), v.openDropdown();
      });
    }, R.onkeydown = ($) => Bn.flushSync(() => L($)));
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
                    const T = Ly(R, y.faces);
                    return /* @__PURE__ */ l.jsx(
                      S1,
                      {
                        id: `${m}-${$}`,
                        family: R,
                        face: y1(T),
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
function k1(e, t) {
  const n = window.document.createElement("span");
  n.className = "font-selector";
  const o = {
    initialFamily: "",
    initialDisabled: !1
  }, r = He(
    `font-selector-${++b1}`,
    n,
    /* @__PURE__ */ l.jsx($y, { host: e, onCommit: t, actions: o })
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
const vh = "Aa Bb 0123";
function Ws(e) {
  if (e.length <= 1) return e[0] ?? "";
  const t = qo();
  return new Intl.ListFormat(t === "pseudo" ? "en" : t, {
    style: "long",
    type: "conjunction"
  }).format(e);
}
function yh(e) {
  const t = e / 1048576;
  return t >= 10 ? `${le(Math.round(t))} MB` : `${le(Math.max(0.1, Math.round(t * 10) / 10))} MB`;
}
const Br = /* @__PURE__ */ new Map();
function C1(e) {
  let t = Br.get(e);
  if (!t && (t = _l(e).catch((n) => {
    throw Br.delete(e), n;
  }), Br.set(e, t), Br.size > 64)) {
    const n = Br.keys().next().value;
    n && Br.delete(n);
  }
  return t;
}
function bh({
  url: e,
  unavailable: t,
  generation: n
}) {
  const [o, r] = g.useState(""), [s, a] = g.useState(!1);
  return g.useEffect(() => {
    let i = !0, c = "";
    return r(""), a(!1), C1(e).then((d) => {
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
function E1({ host: e, controller: t }) {
  const [n, o] = g.useState([]), [r, s] = g.useState([]), [a, i] = g.useState(vh), [c, d] = g.useState(vh), [u, p] = g.useState([]), [h, m] = g.useState(null), [v, y] = g.useState(null), [x, w] = g.useState(!1), [C, j] = g.useState(""), [k, E] = g.useState(!1), [M, L] = g.useState(0), [R, $] = g.useState(null), T = Le(), [B, z] = g.useState(!1), F = g.useRef(n), D = g.useRef(null), H = g.useRef(null), _ = g.useRef(void 0);
  F.current = n;
  const I = g.useCallback((X, ae) => {
    F.current = X, o(X), s(ae), e.fontsChanged({ families: X, faces: ae });
  }, [e]), N = g.useCallback(async () => {
    const X = await Nx();
    I([...X.families], [...X.faces]);
  }, [I]);
  g.useLayoutEffect(() => (t.reload = N, t.focusInstall = () => D.current?.focus(), t.hasFamilies = () => F.current.length > 0, t.setVisible = z, () => {
    window.clearTimeout(_.current), t.reload = async () => {
    }, t.focusInstall = () => {
    }, t.hasFamilies = () => !1, t.setVisible = () => {
    };
  }), [t, N]);
  const P = g.useRef(null), O = g.useCallback(() => (P.current ??= Rm().then((X) => (m(X), X)).catch((X) => {
    throw P.current = null, X;
  }), P.current), []);
  g.useEffect(() => {
    O().catch(() => m(null));
  }, [O]);
  const q = g.useCallback(async () => {
    try {
      const X = await O(), ae = X.packs.default ?? [], pe = X.families.filter((Ne) => ae.includes(Ne.family)).reduce((Ne, ne) => Ne + ne.bytes, 0);
      j(ae.length ? f("fonts.defaultPackDescription", { names: Ws(ae), bytes: yh(pe) }) : f("fonts.noDefaultPack")), E(!1);
    } catch (X) {
      j(X instanceof Ce ? f("fonts.packDescribeErrorCode", { error: X.message, code: X.code }) : f("fonts.packDescribeError")), E(!0);
    }
  }, [O]);
  g.useEffect(() => {
    n.length || q();
  }, [n.length, q, T]), g.useEffect(() => {
    if (!B || v) return;
    let X = !0;
    return Px().then((ae) => {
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
        const X = await vp("default");
        await N(), await A(), e.say(f("fonts.installedFamilies", { names: Ws(X.families) }));
      } finally {
        w(!1);
      }
    });
  }, [e, A, N]), U = x || h !== null && (h.packs.default ?? []).length === 0;
  if (g.useEffect(() => {
    Tx({
      description: C,
      error: k,
      disabled: U,
      installing: x,
      install: V
    });
  }, [C, k, U, x, V]), !B) return null;
  const Q = (X) => {
    e.guard(f("fonts.installNamedPack", { pack: X }), async () => {
      try {
        await vp(X), await N(), await A(), e.say(f("fonts.installedNamedPack", { pack: X }));
      } finally {
        L((ae) => ae + 1);
      }
    });
  }, te = (X) => {
    const ae = [...X ?? []];
    H.current && (H.current.value = ""), ae.length && e.guard(f("fonts.importFont"), async () => {
      p([]);
      let pe = 0;
      const Ne = [];
      for (const Y of ae)
        try {
          const K = await Ix(Y);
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
      const ae = await Rx(X);
      p([Be("fonts.removedFiles", ae.removed, { family: X })]), await N(), await A(), e.say(f("fonts.removedFromStore", { family: X }));
    });
  }, ue = (X) => {
    d(X), window.clearTimeout(_.current), _.current = window.setTimeout(() => {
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
          disabled: U,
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
          bh,
          {
            url: Cd(Ne, a),
            unavailable: "fonts.previewUnavailable",
            generation: M + T
          }
        ) : /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", children: f("fonts.previewUnavailable") })
      ] }, X);
    }) }),
    /* @__PURE__ */ l.jsx(
      _e,
      {
        id: "font-pack-section",
        "data-testid": "font-pack-section",
        className: "font-pack-section",
        hidden: $e.length === 0,
        value: R,
        onChange: $,
        keepMounted: !0,
        keepMountedMode: "display-none",
        children: /* @__PURE__ */ l.jsxs(_e.Item, { value: "packs", children: [
          /* @__PURE__ */ l.jsx(_e.Control, { children: f("fonts.morePacks") }),
          /* @__PURE__ */ l.jsx(_e.Panel, { children: /* @__PURE__ */ l.jsx(he, { id: "font-pack-options", "data-testid": "font-pack-options", className: "font-pack-options", gap: "sm", children: $e.map((X) => {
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
                  /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", c: "dimmed", children: pe.length ? f("fonts.namedPackDownload", { names: Ws(ae), bytes: yh(Ne) }) : f("fonts.namedPackInstalled", { names: Ws(ae) }) }),
                  /* @__PURE__ */ l.jsx(we, { gap: "xs", wrap: "wrap", className: "font-pack-samples", children: ae.map((ne) => {
                    const Y = r.filter((fe) => fe.family === ne).find((fe) => fe.weight === 400 && fe.style === "normal") ?? r.find((fe) => fe.family === ne), K = v?.[ne], J = Y ? Cd(Y) : K ? `/catalogue-specimens/${K.src.replace(/^\.\//u, "")}` : null;
                    return /* @__PURE__ */ l.jsxs("span", { className: "font-pack-family", children: [
                      /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", fw: 700, className: "font-pack-family-name", children: ne }),
                      J ? /* @__PURE__ */ l.jsx(
                        bh,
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
        onClick: () => H.current?.click(),
        children: f("fonts.importFile")
      }
    ),
    /* @__PURE__ */ l.jsx(
      "input",
      {
        id: "font-file",
        ref: H,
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
function N1(e, t) {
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
  return He("font-manager", t, /* @__PURE__ */ l.jsx(E1, { host: e, controller: n })), n;
}
class P1 {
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
const Dy = { size: "1080x1080", width: 1080, height: 1080, label: "common.square" }, Oy = { size: "1920x1080", width: 1920, height: 1080, label: "common.landscape" }, zy = { size: "2480x3508", width: 2480, height: 3508, label: "home.a4" }, Fy = { size: "1200x1800", width: 1200, height: 1800, label: "home.poster" }, T1 = [
  { id: "square", label: "home.instagram", preset: Dy },
  { id: "slide", label: "home.slide", preset: Oy },
  { id: "a4", label: "home.a4", preset: zy },
  { id: "poster", label: "home.poster", preset: Fy },
  { id: "custom", label: "home.custom", preset: null }
], wh = [
  Dy,
  Oy,
  { size: "1080x1350", width: 1080, height: 1350, label: "common.portrait" },
  { size: "1080x1920", width: 1080, height: 1920, label: "common.story" },
  zy,
  Fy
];
function R1({
  host: e,
  controller: t
}) {
  const [n, o] = g.useState(!1), [r, s] = g.useState(""), [a, i] = g.useState(1080), [c, d] = g.useState(1080), [u, p] = g.useState("#ffffff"), [h, m] = g.useState("1080x1080"), [v, y] = g.useState(!1);
  Le(), g.useEffect(() => (t.current = (w = wh[0]) => {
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
    ft,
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
          /* @__PURE__ */ l.jsx(lo, { id: "canvas-presets", cols: { base: 2, sm: 3 }, children: wh.map((w) => /* @__PURE__ */ l.jsx(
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
            Va,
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
function I1(e) {
  const t = document.getElementById("new-project-dialog-mount");
  if (!t) throw new Error("missing element #new-project-dialog-mount");
  const n = { current: null };
  return He("project-create", t, /* @__PURE__ */ l.jsx(R1, { host: e, controller: n })), { open: (o) => n.current?.(o) };
}
const pa = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" }), xh = {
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
function Nf({ kind: e, operation: t }) {
  return e === "undone" ? f("activity.undone") : e === "redone" ? f("activity.redone") : e === "batchApplied" ? f("activity.batch") : t && Object.hasOwn(xh, t) ? f(xh[t]) : f("activity.changed");
}
function M1(e) {
  const t = Nf({ kind: "applied", operation: e.operation ?? null });
  return e.operation === "batch" && e.label && e.actor.detail !== _y ? `${t}: ${e.label}` : t;
}
function A1({ actor: e }) {
  if (e.kind === "human" && e.detail === _y) return f("steps.studio");
  const t = e.kind === "human" ? f("steps.person") : Pf(e.kind);
  return e.detail ? `${t} (${e.detail})` : t;
}
const _y = "reference UI";
function Pf(e) {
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
function L1() {
  Le();
  const e = Im("agents");
  return e.length === 0 ? null : /* @__PURE__ */ l.jsxs("section", { className: "activity-presence", children: [
    /* @__PURE__ */ l.jsx("strong", { children: Be("agents.connected", e.length) }),
    /* @__PURE__ */ l.jsx("ul", { children: e.map(({ name: t, tool: n }, o) => /* @__PURE__ */ l.jsxs("li", { children: [
      pa(n ? "pulse" : "robot"),
      /* @__PURE__ */ l.jsx("bdi", { title: t, children: t || f("activity.agent") }),
      n && /* @__PURE__ */ l.jsx("bdi", { className: "activity-tool", title: n, children: n })
    ] }, o)) })
  ] });
}
function By(e) {
  const t = e === "pseudo" ? "en" : e;
  return {
    short: new Intl.DateTimeFormat(t, { timeStyle: "medium" }),
    full: new Intl.DateTimeFormat(t, { dateStyle: "medium", timeStyle: "medium" })
  };
}
const $1 = g.memo(function({ entry: t, workspace: n, dates: o, onAction: r }) {
  Le();
  const s = g.useId(), a = t.source === "cli" ? "cli" : t.actor.kind, i = Pf(a), c = a === "human" && t.actor.detail === "reference UI" ? null : t.actor.detail, d = t.recordedAt ? new Date(t.recordedAt) : null, u = t.layerName || t.layerId, p = t.actor.kind === "agent" && (t.kind === "applied" || t.kind === "batchApplied"), h = u && f("activity.focus", { layer: u });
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
        /* @__PURE__ */ l.jsx("strong", { className: "activity-operation", children: Nf(t) }),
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
            leftSection: pa("crosshair"),
            onClick: () => {
              r?.(), yp().focus(t);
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
              leftSection: pa("arrow-counter-clockwise"),
              onClick: () => {
                r?.(), yp().undo(t);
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
function Vy({ scope: e, onAction: t }) {
  Le();
  const n = Im(e), o = qo(), r = g.useMemo(() => By(o), [o]);
  return /* @__PURE__ */ l.jsxs("div", { className: "activity-view", children: [
    /* @__PURE__ */ l.jsx(L1, {}),
    n.length === 0 ? /* @__PURE__ */ l.jsxs("p", { className: "activity-empty", children: [
      pa("pulse"),
      f(e === "workspace" ? "activity.emptyWorkspace" : "activity.emptyProject")
    ] }) : /* @__PURE__ */ l.jsx("ol", { className: "activity-feed", "aria-label": f(e === "workspace" ? "activity.workspace" : "activity.tab"), children: n.map((s) => /* @__PURE__ */ l.jsx(
      $1,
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
function D1() {
  Le();
  const [e, t] = g.useState(!1), n = g.useCallback(() => t(!1), []);
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx(
      ee,
      {
        id: "home-activity-toggle",
        type: "button",
        variant: "default",
        leftSection: pa("pulse"),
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
        children: e && /* @__PURE__ */ l.jsx("div", { id: "home-activity", children: /* @__PURE__ */ l.jsx(Vy, { scope: "workspace", onAction: n }) })
      }
    )
  ] });
}
function O1({ controller: e }) {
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
              /* @__PURE__ */ l.jsxs(Rn, { justify: "flex-end", gap: "sm", mt: "lg", children: [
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
function z1() {
  const e = window.document.createElement("div");
  e.dataset.island = "name-prompt", window.document.body.append(e);
  const t = {};
  He("name-prompt", e, /* @__PURE__ */ l.jsx(O1, { controller: t }));
  const n = t.open;
  if (!n) throw new Error("Mantine name prompt failed to mount");
  return {
    request(o, r, s, a) {
      n({ titleKey: o, labelKey: r, confirmKey: s, submit: a });
    }
  };
}
let Hy = null;
const Ud = /* @__PURE__ */ new Set();
function Wd(e) {
  Hy = e;
  for (const t of Ud) t();
}
function F1(e) {
  return Ud.add(e), () => {
    Ud.delete(e);
  };
}
function qy() {
  return g.useSyncExternalStore(F1, () => Hy);
}
function ul(e) {
  switch (e.fault) {
    case "duplicate":
      return f("guides.duplicate");
    case "outside":
      return f("guides.outside", { size: le(e.size) });
    case "tooMany":
      return f("guides.tooMany", { limit: le(bp) });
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
      return f("layouts.noRoom", { count: le(e.count), limit: le(bp) });
  }
}
const cd = (e) => f(e === "vertical" ? "guides.vertical" : "guides.horizontal");
function _1({ guide: e, outside: t, name: n, edit: o, refused: r, after: s }) {
  const a = hj(e.position), [i, c] = g.useState(a), [d, u] = g.useState(null), p = g.useRef(!1), h = (v, y) => {
    if (p.current) return;
    if (v === a) return u(null);
    const x = ag(v);
    if (x === e.position)
      return c(a), u(null);
    const w = x === null ? f("guides.notANumber") : o({ kind: "move", guide: e, position: x });
    if (w || x === null) {
      if (y) return u(w);
      c(a), u(null), w && r(w);
      return;
    }
    p.current = !0, y && s({ ...e, position: x });
  }, m = f("guides.position", { axis: cd(e.axis) });
  return /* @__PURE__ */ l.jsxs(we, { gap: "xs", wrap: "nowrap", align: "flex-start", className: "guide-row", "data-guide": n, "data-axis": e.axis, children: [
    /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", className: "guide-axis", children: cd(e.axis) }),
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
      Tn,
      {
        type: "button",
        size: 30,
        variant: "subtle",
        color: "gray",
        className: "guide-remove",
        title: f("guides.remove"),
        "aria-label": f("guides.removeOne", { axis: cd(e.axis), position: le(e.position) }),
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
function B1({ edit: e }) {
  const [t, n] = g.useState("vertical"), [o, r] = g.useState(""), [s, a] = g.useState(null);
  return /* @__PURE__ */ l.jsxs("form", { className: "guide-add", onSubmit: (i) => {
    i.preventDefault();
    const c = ag(o), d = c === null ? f("guides.notANumber") : e({ kind: "add", axis: t, position: c });
    a(d), d || r("");
  }, children: [
    /* @__PURE__ */ l.jsx(
      Ko,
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
function V1({ edit: e, refused: t, layout: n }) {
  Le();
  const o = qy(), { rulers: r } = g.useSyncExternalStore(Mm, kr), s = g.useRef(null), a = g.useRef(null);
  if (g.useEffect(() => {
    const h = a.current;
    if (!h || !s.current) return;
    a.current = null;
    const m = [...s.current.querySelectorAll(".guide-row")];
    (("row" in h ? m.find((x) => x.dataset.guide === h.row) : m[Math.min(h.index, m.length - 1)])?.querySelector("row" in h ? "input" : ".guide-remove") ?? s.current.querySelector("#guide-new-position"))?.focus();
  }), !o) return null;
  const { canvas: i } = o, c = Aa(i), d = /* @__PURE__ */ new Map(), u = [...c].sort((h, m) => h.axis === m.axis ? h.position - m.position : h.axis === "vertical" ? -1 : 1).map((h) => {
    const m = `${h.axis}:${h.position}`, v = d.get(m) ?? 0;
    return d.set(m, v + 1), { guide: h, name: `${m}:${v}` };
  }), p = Am(i);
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
        onClick: () => Bl("rulers"),
        children: f("view.rulers")
      }
    ),
    p ? /* @__PURE__ */ l.jsx(G, { size: "xs", role: "status", children: f("guides.unreadable") }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsx(B1, { edit: e }, qo()),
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
      _1,
      {
        name: m,
        guide: h,
        outside: !La(i, h),
        edit: e,
        refused: t,
        after: (y) => {
          a.current = y ? { row: `${y.axis}:${y.position}:0` } : { index: v };
        }
      },
      `${qo()}:${m}`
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
function H1(e, t, n, o) {
  return He("guide-panel", e, /* @__PURE__ */ l.jsx(V1, { edit: t, refused: n, layout: o }));
}
const jh = 1e3;
function q1(e) {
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
      m.ended !== null && p - m.ended <= jh && (!h || m.ended >= h.ended) && (h = m);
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
            (x.ended === null && p.isPrimary === !0 && x.pointerType === p.pointerType || x.ended !== null && h - x.ended > jh) && t.delete(y);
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
const U1 = 250, Fi = q1({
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
    }), window.setTimeout(n, U1);
  }
});
let Sh = !1;
function Uy() {
  if (!Sh) {
    Sh = !0;
    for (const e of ["pointerdown", "pointerup", "pointercancel", "keydown", "keyup", "click", "blur"])
      window.addEventListener(e, (t) => {
        e === "blur" && t.target !== window || Fi.counts(t) || (t.preventDefault(), t.stopImmediatePropagation());
      }, !0);
  }
}
function Wy(e, t, n = "") {
  g.useLayoutEffect(() => {
    if (e !== null)
      return Fi.changed(), () => Fi.changed(t.current);
  }, [e]), g.useLayoutEffect(() => {
    e !== null && Fi.changed(!0);
  }, [n]);
}
const Ky = () => ({ "aria-label": f("common.close"), "data-once": "" }), W1 = "guides-layout", K1 = { columns3: "layouts.columns3", columns12: "layouts.columns12", grid3: "layouts.grid3" }, G1 = 'dialog, [role="dialog"], [role="alertdialog"]', fl = (e) => e !== null && e.isConnected && e.closest(G1) !== null && !e.matches(":disabled");
function Y1(e, t) {
  const n = () => {
    fl(document.activeElement) || e();
  }, o = () => {
    window.setTimeout(() => {
      r && n();
    }, 0);
  };
  let r = !0;
  const s = (i) => {
    i.preventDefault(), i.stopImmediatePropagation();
  }, a = (i) => {
    r && (i.target instanceof Element && fl(i.target) || (s(i), i.key === "Escape" ? t() : n()));
  };
  return window.addEventListener("keydown", a, !0), document.addEventListener("focusin", o, !0), document.addEventListener("focusout", o, !0), () => {
    r = !1, window.removeEventListener("keydown", a, !0), document.removeEventListener("focusin", o, !0), document.removeEventListener("focusout", o, !0);
  };
}
function X1({ canvas: e, lines: t }) {
  const { width: n, height: o } = e, r = Tu(e), s = ({ axis: a, position: i }, c, d) => a === "vertical" ? /* @__PURE__ */ l.jsx("line", { className: d, x1: i, x2: i, y1: 0, y2: o }, c) : /* @__PURE__ */ l.jsx("line", { className: d, x1: 0, x2: n, y1: i, y2: i }, c);
  return /* @__PURE__ */ l.jsxs("svg", { className: "layout-preview", viewBox: `0 0 ${n} ${o}`, "aria-hidden": "true", children: [
    /* @__PURE__ */ l.jsx("rect", { className: "layout-page", width: n, height: o }),
    r && /* @__PURE__ */ l.jsx("rect", { className: "layout-safe", x: r.left, y: r.top, width: n - r.left - r.right, height: o - r.top - r.bottom }),
    Aa(e).filter((a) => La(e, a)).map((a, i) => s(a, i, "layout-old")),
    t.map((a, i) => s(a, i, "layout-new"))
  ] });
}
function J1({ view: e, opening: t, closing: n, waits: o, apply: r, close: s, focus: a }) {
  const { canvas: i } = e, c = g.useMemo(() => Mx(i), [i]), { key: d } = c, u = Tu(i), [p, h] = g.useState("columns3"), [m, v] = g.useState("page"), [y, x] = g.useState(d), [w, C] = g.useState(null), j = g.useRef(null), k = g.useRef(null);
  Wy(JSON.stringify([t, e.page, o, d]), n, `${p} ${m}`);
  const E = Aa(i), M = E.filter((D) => !La(i, D)).length, { layout: L, result: R } = c.of(p, m), $ = Am(i), T = R instanceof Ru ? ul(R) : null, B = y !== d, z = (D) => (H) => {
    D(H), x(d), C(null);
  };
  a.current = () => {
    (k.current ?? j.current?.querySelector("input[type=radio]:checked:not(:disabled)") ?? j.current?.closest("[role=dialog]"))?.focus({ preventScroll: !0 });
  }, g.useLayoutEffect(() => {
    fl(document.activeElement) || a.current();
  });
  const F = (D, H, _) => /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("dt", { children: H }),
    /* @__PURE__ */ l.jsx("dd", { "data-fact": D, children: _ })
  ] });
  return /* @__PURE__ */ l.jsxs(he, { ref: j, gap: "md", "data-layout-key": d, onKeyDownCapture: (D) => {
    D.repeat && (D.key === "Enter" || D.key === " ") && D.preventDefault();
  }, children: [
    /* @__PURE__ */ l.jsx(Qt.Group, { name: "layout-name", value: p, onChange: z(h), label: f("layouts.layout"), children: /* @__PURE__ */ l.jsx(Rn, { gap: "md", wrap: "wrap", mt: "xs", children: Object.keys(wp).map((D) => /* @__PURE__ */ l.jsx(Qt, { value: D, label: f(K1[D]), "data-autofocus": D === p ? "" : void 0 }, D)) }) }),
    /* @__PURE__ */ l.jsx(Qt.Group, { name: "layout-area", value: m, onChange: z(v), label: f("layouts.area"), children: /* @__PURE__ */ l.jsxs(Rn, { gap: "md", wrap: "wrap", mt: "xs", children: [
      /* @__PURE__ */ l.jsx(Qt, { value: "page", label: f("layouts.page") }),
      /* @__PURE__ */ l.jsx(Qt, { value: "safe", label: f("layouts.safe"), disabled: !u, description: u ? void 0 : f("layouts.noMargins") })
    ] }) }),
    !$ && /* @__PURE__ */ l.jsx(X1, { canvas: i, lines: L?.lines ?? [] }),
    /* @__PURE__ */ l.jsxs("dl", { className: "step-facts", children: [
      F("size", f("layouts.pageSize"), f("layouts.size", { width: le(i.width), height: le(i.height) })),
      L && F("lines", f("layouts.newLines"), le(L.lines.length)),
      L && (wp[p].y > 1 ? F("cell", f("layouts.cell"), f("layouts.size", { width: le(L.cell.width), height: le(L.cell.height) })) : F("cell", f("layouts.column"), f("guides.readout", { position: le(L.cell.width) })))
    ] }),
    E.length > 0 && T === null && /* @__PURE__ */ l.jsx(G, { size: "sm", "data-fact": "replaces", children: [Be("layouts.replaces", E.length), M ? Be("layouts.outside", M) : "", f("layouts.undo")].filter(Boolean).join(" ") }),
    o && /* @__PURE__ */ l.jsx(G, { size: "sm", role: "status", "data-fact": "waits", children: f("layouts.waits") }),
    (B || w) && /* @__PURE__ */ l.jsx(G, { ref: k, size: "sm", fw: 600, role: "alert", tabIndex: -1, "data-fact": "changed", children: w ? ul(w) : f("layouts.changed") }, `alert ${d}`),
    T && /* @__PURE__ */ l.jsx(G, { size: "sm", role: "status", "data-fact": "problem", children: T }),
    /* @__PURE__ */ l.jsxs(Rn, { justify: "flex-end", gap: "sm", wrap: "wrap", children: [
      /* @__PURE__ */ l.jsx(ee, { type: "button", variant: "default", "data-layout-cancel": !0, "data-once": !0, onClick: s, children: f("common.cancel") }),
      /* @__PURE__ */ l.jsx(ee, { type: "button", "data-layout-apply": !0, "data-once": !0, disabled: T !== null, onClick: () => {
        const D = r({ kind: "layout", name: p, area: m, seen: d });
        D ? C(D) : s();
      }, children: f(E.length ? "layouts.replace" : "layouts.add") })
    ] }, `buttons ${d}`)
  ] });
}
function Z1({ host: e, controller: t }) {
  Le();
  const n = qy(), [o, r] = g.useState(null), s = g.useRef(() => {
  });
  t.open = () => {
    const p = e.target();
    a.current = !1, p && r((h) => ({ ...p, count: (h?.count ?? 0) + 1 }));
  };
  const a = g.useRef(!1), i = () => {
    a.current = !0, r(null);
  }, c = g.useRef(!1);
  t.close = () => {
    c.current = !0, Bn.flushSync(() => r(null)), c.current = !1;
  };
  const d = o && n?.page === o.page ? n : null, u = o !== null && d !== null;
  return g.useEffect(() => {
    o && !d && r(null);
  }), g.useLayoutEffect(() => {
    if (!u) return;
    const p = Y1(() => s.current(), i);
    return () => {
      if (p(), fl(document.activeElement) && !document.activeElement.closest("#layout-guides")) return;
      const h = document.getElementById(W1);
      c.current || h?.focus({ preventScroll: !0 }), (!h || document.activeElement !== h) && e.canvas.focus({ preventScroll: !0 });
    };
  }, [u]), /* @__PURE__ */ l.jsx(
    ft,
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
      closeButtonProps: Ky(),
      children: o && d && /* @__PURE__ */ l.jsx(J1, { opening: o.count, closing: a, view: d, waits: e.waits(o.target), apply: (p) => e.apply(p, o.target), close: i, focus: s }, o.count)
    }
  );
}
function Q1(e) {
  const t = window.document.createElement("div");
  t.dataset.island = "layout-guides", window.document.body.append(t);
  const n = {};
  return Uy(), He("layout-guides", t, /* @__PURE__ */ l.jsx(Z1, { host: e, controller: n })), { open: () => n.open?.(), close: () => n.close?.() };
}
function eN({ controller: e }) {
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
  }, Wy(o && t ? JSON.stringify([t.number, t.project, t.direction, t.transaction]) : null, a);
  const d = t?.direction !== "redo", u = t?.text();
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
      closeButtonProps: Ky(),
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
            /* @__PURE__ */ l.jsxs(Rn, { justify: "flex-end", gap: "sm", wrap: "wrap", children: [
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
let Gy = () => !1;
typeof window < "u" && window.addEventListener("keydown", (e) => {
  e.key !== "Escape" || e.isComposing || !Gy() || (e.preventDefault(), e.stopImmediatePropagation());
}, !0);
function tN() {
  const e = window.document.createElement("div");
  e.dataset.island = "step-question", window.document.body.append(e);
  const t = {};
  He("step-question", e, /* @__PURE__ */ l.jsx(eN, { controller: t }));
  let n = 0, o = null;
  return t.closed = () => {
    o = null;
  }, Uy(), Gy = () => o ? (o = null, t.show?.(null, !0), !0) : !1, {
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
const Kd = "input, select, textarea, [contenteditable=true], [role=slider], [role=spinbutton]";
function ha(e, t) {
  if (t.some((n) => n.contains(e))) return e;
  for (let n = e; n; n = n.parentElement)
    if (n.id)
      for (const o of t) {
        const r = o.querySelector(`[aria-controls="${CSS.escape(n.id)}"]`);
        if (r) return r;
      }
  return null;
}
function kh(e) {
  const t = e.getAttribute("aria-controls");
  return t ? document.getElementById(t) : null;
}
function Ch(e, t) {
  const n = (r) => [
    r.tagName,
    r.getAttribute("aria-label"),
    r.getAttribute("type"),
    r.getAttribute("type") === "radio" ? r.getAttribute("value") : ""
  ].join(`
`), o = n(e);
  return [...t.querySelectorAll(e.tagName)].filter((r) => n(r) === o);
}
function Eh(e, t) {
  const n = t.find((s) => s.contains(e));
  if (!n) return () => null;
  const { id: o } = e, r = Ch(e, n).indexOf(e);
  return (s = n) => {
    const a = o ? document.getElementById(o) : null;
    return a && s.contains(a) ? a : Ch(e, s)[r] ?? null;
  };
}
class nN {
  control = null;
  constructor(t) {
    const n = (o) => ha(o, t()) !== null;
    document.addEventListener("focusin", (o) => {
      const { target: r } = o;
      r instanceof HTMLElement && (this.control && !r.matches(Kd) && n(r) || (this.control = r.matches(Kd) && (n(r) || !r.closest("[role=dialog]")) ? r : null));
    }, !0);
    for (const o of ["pointerdown", "click"]) window.addEventListener(o, (r) => {
      r.target instanceof Node && this.control?.contains(r.target) || (this.control = null);
    }, !0);
    window.addEventListener("keydown", (o) => {
      const { control: r } = this;
      if (!r || !["Tab", "Enter", "Escape"].includes(o.key)) return;
      const s = ha(r, t()) !== r;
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
function oN(e, t, n) {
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
const rN = {
  chart: "generated.kindChart",
  table: "generated.kindTable",
  qr: "generated.kindQr"
}, Yy = {
  bar: "generated.typeBar",
  column: "generated.typeColumn",
  line: "generated.typeLine",
  area: "generated.typeArea",
  pie: "generated.typePie",
  donut: "generated.typeDonut",
  scatter: "generated.typeScatter"
};
function Nh(e) {
  return e === "qr" ? "data" : "csv";
}
function sN({ controller: e }) {
  Le();
  const [t, n] = g.useState(null), [o, r] = g.useState(!1), [s, a] = g.useState("chart"), [i, c] = g.useState("csv"), [d, u] = g.useState("bar"), [p, h] = g.useState(""), [m, v] = g.useState(null), [y, x] = g.useState(""), [w, C] = g.useState(""), [j, k] = g.useState(null), [E, M] = g.useState(!1), L = g.useCallback(() => {
    r(!1), n(null), k(null), M(!1);
  }, []);
  e.open = (z) => {
    n(z), a(z.kind), c(z.mode === "replace" ? "json" : Nh(z.kind)), u("bar"), h(""), v(null), x(z.spec), C(""), k(null), M(!1), r(!0);
  };
  const R = async () => {
    if (i === "json") {
      let F;
      try {
        F = JSON.parse(y);
      } catch {
        throw new Error(f("generated.invalidJson"));
      }
      if (!F || typeof F != "object" || Array.isArray(F))
        throw new Error(f("generated.invalidJson"));
      return { spec: { ...F, kind: s } };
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
    let F;
    try {
      F = await R();
    } catch (D) {
      k(D instanceof Error ? D.message : String(D));
      return;
    }
    M(!0);
    try {
      await t.submit(F), L();
    } catch (D) {
      M(!1), k(D instanceof Error ? D.message : String(D));
    }
  }, T = t?.mode === "replace", B = s === "qr" ? [{ value: "data", label: f("generated.sourceData") }, { value: "json", label: f("generated.sourceJson") }] : [{ value: "csv", label: f("generated.sourceCsv") }, { value: "json", label: f("generated.sourceJson") }];
  return /* @__PURE__ */ l.jsx(
    ft,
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
          Ko,
          {
            id: "generated-kind",
            fullWidth: !0,
            value: s,
            onChange: (z) => {
              const F = z;
              a(F), c(Nh(F)), k(null);
            },
            data: ["chart", "table", "qr"].map((z) => ({ value: z, label: f(rN[z]) }))
          }
        ),
        T ? null : /* @__PURE__ */ l.jsx(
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
            ac,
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
              Wo,
              {
                id: "generated-chart-type",
                label: f("generated.chartType"),
                value: d,
                onChange: (z) => u(z.currentTarget.value),
                data: Lm.map((z) => ({ value: z, label: f(Yy[z]) }))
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
        j ? /* @__PURE__ */ l.jsx(_a, { id: "generated-error", color: "red", variant: "light", children: j }) : null,
        /* @__PURE__ */ l.jsxs(Rn, { justify: "flex-end", gap: "sm", mt: "sm", children: [
          /* @__PURE__ */ l.jsx(ee, { type: "button", variant: "default", onClick: L, children: f("common.cancel") }),
          /* @__PURE__ */ l.jsx(ee, { id: "generated-confirm", type: "submit", loading: E, children: f(T ? "generated.replaceConfirm" : "generated.insertConfirm") })
        ] })
      ] }) })
    }
  );
}
function aN() {
  const e = window.document.createElement("div");
  e.dataset.island = "generated-dialog", window.document.body.append(e);
  const t = {};
  He("generated-dialog", e, /* @__PURE__ */ l.jsx(sN, { controller: t }));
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
const Gd = /* @__PURE__ */ new Set();
let _i = null;
const Fn = {
  configure(e) {
    or = e;
  },
  subscribe(e) {
    return Gd.add(e), () => {
      Gd.delete(e);
    };
  },
  snapshot: () => us,
  busy: () => us.phase !== "idle",
  status(e) {
    kn({ status: e });
  },
  cancel() {
    _i?.abort();
  }
};
function kn(e) {
  us = { ...us, ...e };
  for (const t of Gd) t();
}
function Xy(e) {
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
async function iN() {
  if (!Fn.busy()) {
    kn({ phase: "checking", error: void 0, note: void 0 });
    try {
      const e = await Ti("check");
      or.status(e), kn({ phase: "idle", note: e.newer ? void 0 : "updates.current" });
    } catch (e) {
      kn({ phase: "idle", error: Xy(e) });
    }
  }
}
function Jy(e, t, n) {
  const o = t.studio?.restart;
  return !!o && e.requestId === o.requestId && t.current === (o.rolledBack ? e.current : e.target) && e.workspace === n.workspace && e.executable === n.executable && !n.tokenRequired;
}
async function lN(e) {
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
      if (Jy(e, o, r)) return !0;
    } catch {
    }
  }
  return !1;
}
async function cN() {
  const e = us.status;
  if (Fn.busy() || !e?.studio?.canInstall || !e.newer || !e.latest) return;
  if (or.canSave && !or.canSave()) {
    kn({ phase: "idle", error: "updates.saveFailed", note: void 0 });
    return;
  }
  const t = [...crypto.getRandomValues(new Uint8Array(16))].map((r) => r.toString(16).padStart(2, "0")).join(""), n = new AbortController(), o = or.failedWrites();
  _i = n, kn({ phase: "downloading", error: void 0, note: void 0 });
  try {
    const r = await Ji(), s = { requestId: t, current: e.current, target: e.latest, workspace: r.workspace, executable: r.executable };
    if ((await Ti("install", t, e.latest, n.signal)).phase !== "ready") throw new Error();
    n.signal.throwIfAborted(), _i = null, kn({ phase: "saving" }), await or.save(s, o), kn({ phase: "restarting" });
    try {
      await Ti("restart", t);
    } catch (i) {
      if (i instanceof Ce) throw i;
    }
    if (kn({ phase: "reconnecting" }), await lN(s)) {
      window.location.reload();
      return;
    }
    kn({ phase: "idle", error: "updates.reconnectFailed" });
  } catch (r) {
    await Ti("cancel", t).catch(() => {
    }), or.discard();
    const s = n.signal.aborted;
    kn({
      phase: "idle",
      error: s ? void 0 : us.phase === "saving" ? "updates.saveFailed" : Xy(r),
      note: s ? "updates.cancelled" : void 0
    });
  } finally {
    _i = null;
  }
}
function dN(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function uN({ controller: e }) {
  const { status: t, phase: n, error: o, note: r } = g.useSyncExternalStore(Fn.subscribe, Fn.snapshot), s = t?.studio, a = n !== "idle", { colorScheme: i, setColorScheme: c } = Dj(), [d, u] = g.useState(!1), [p, h] = g.useState("settings-agents");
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
  return /* @__PURE__ */ l.jsx(ft, { ref: y, id: "settings-dialog", "data-state": d ? "open" : "closed", opened: d, onClose: w, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, keepMountedMode: "display-none", children: /* @__PURE__ */ l.jsx("form", { id: "settings-form", onSubmit: C, children: /* @__PURE__ */ l.jsxs(he, { gap: "md", children: [
    /* @__PURE__ */ l.jsxs(we, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: f("settings.preferences") }),
        /* @__PURE__ */ l.jsx(G, { component: "h2", fw: 700, children: f("settings.openButton") })
      ] }),
      /* @__PURE__ */ l.jsx(ee, { id: "settings-close", type: "submit", value: "cancel", variant: "subtle", disabled: a, title: f("common.close"), "aria-label": f("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ l.jsxs(_e, { value: p, onChange: (j) => {
      a || h(j);
    }, variant: "separated", keepMounted: !0, keepMountedMode: "display-none", children: [
      /* @__PURE__ */ l.jsxs(_e.Item, { id: "settings-agents", className: "settings-section", value: "settings-agents", children: [
        /* @__PURE__ */ l.jsx(_e.Control, { children: /* @__PURE__ */ l.jsxs(we, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-robot", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(he, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: f("settings.collaboration") }),
            /* @__PURE__ */ l.jsx(G, { id: "settings-agents-heading", fw: 600, children: f("settings.aiAgents") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(_e.Panel, { children: /* @__PURE__ */ l.jsxs(he, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(ee, { id: "agents", type: "button", leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-plugs-connected", "aria-hidden": "true" }), children: f("agents.dialogTitle") }),
          /* @__PURE__ */ l.jsx(Ln, { id: "setting-follow", ref: m, defaultChecked: !0, label: f("agents.followChanges") }),
          /* @__PURE__ */ l.jsx(G, { size: "sm", c: "dimmed", children: f("agents.followHint") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs(_e.Item, { id: "settings-document", className: "settings-section", value: "settings-document", children: [
        /* @__PURE__ */ l.jsx(_e.Control, { children: /* @__PURE__ */ l.jsxs(we, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-file", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(he, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: f("settings.project") }),
            /* @__PURE__ */ l.jsx(G, { id: "settings-document-heading", fw: 600, children: f("settings.projectActions") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(_e.Panel, { children: /* @__PURE__ */ l.jsxs(he, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(ee, { id: "rename-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-pencil-simple", "aria-hidden": "true" }), children: f("projects.renameButton") }),
          /* @__PURE__ */ l.jsx(ee, { id: "duplicate-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-copy", "aria-hidden": "true" }), children: f("projects.duplicateButton") }),
          /* @__PURE__ */ l.jsx(ee, { id: "reload", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-arrows-clockwise", "aria-hidden": "true" }), children: f("projects.reloadButton") }),
          /* @__PURE__ */ l.jsx(ee, { id: "delete-project", type: "button", color: "red", variant: "light", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-trash", "aria-hidden": "true" }), children: f("projects.deleteButton") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs(_e.Item, { id: "settings-fonts", className: "settings-section", value: "settings-fonts", children: [
        /* @__PURE__ */ l.jsx(_e.Control, { children: /* @__PURE__ */ l.jsxs(we, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-text-aa", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(he, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: f("settings.workspace") }),
            /* @__PURE__ */ l.jsx(G, { id: "settings-fonts-heading", fw: 600, children: f("toolbar.fontsButton") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(_e.Panel, { children: /* @__PURE__ */ l.jsxs(he, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(G, { className: "hint", size: "sm", c: "dimmed", children: f("fonts.settingsHint") }),
          /* @__PURE__ */ l.jsx(ee, { id: "settings-fonts-open", type: "button", variant: "default", leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-arrow-square-out", "aria-hidden": "true" }), children: f("fonts.openTools") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs(_e.Item, { id: "settings-application", className: "settings-section", value: "settings-application", children: [
        /* @__PURE__ */ l.jsx(_e.Control, { children: /* @__PURE__ */ l.jsxs(we, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-gear-six", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(he, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: f("settings.application") }),
            /* @__PURE__ */ l.jsx(G, { id: "settings-application-heading", fw: 600, children: f("settings.updatesControl") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(_e.Panel, { children: /* @__PURE__ */ l.jsxs(he, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(Wo, { id: "setting-language", ref: v, label: /* @__PURE__ */ l.jsx("span", { "data-i18n": "settings.languageLabel", children: f("settings.languageLabel") }), defaultValue: "en", data: [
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
      /* @__PURE__ */ l.jsxs(_e.Item, { id: "settings-updates", className: "settings-section", value: "settings-updates", children: [
        /* @__PURE__ */ l.jsx(_e.Control, { children: /* @__PURE__ */ l.jsxs(we, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx(G, { fw: 600, children: f("updates.title") })
        ] }) }),
        /* @__PURE__ */ l.jsx(_e.Panel, { children: /* @__PURE__ */ l.jsxs(he, { gap: "sm", "aria-busy": a, children: [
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
                  iN();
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
                  cN();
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
            a && /* @__PURE__ */ l.jsx(sg, { size: "xs" }),
            /* @__PURE__ */ l.jsx(G, { id: "update-note", size: "sm", role: o ? "alert" : "status", c: o ? "red" : void 0, children: a ? f(`updates.phase.${n}`) : o ? f(o) : r ? f(r) : "" })
          ] }),
          /* @__PURE__ */ l.jsx(
            Ln,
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
function fN() {
  const e = dN("settings-dialog-mount"), t = { current: null };
  return He("settings", e, /* @__PURE__ */ l.jsx(uN, { controller: t })), {
    open: (n, o) => t.current?.open(n, o),
    close: () => t.current?.close(),
    isOpen: () => t.current?.isOpen() ?? !1
  };
}
const Wr = ["margins", "bleed"], pl = [
  "width",
  "height",
  ...Wr.flatMap((e) => Cn.map((t) => `${e}.${t}`))
], Yd = () => ({ texts: {} }), Zy = (e, t) => JSON.stringify(e) === JSON.stringify(t);
function fs(e, t) {
  if (t === "width" || t === "height") return String(e[t]);
  const [n, o] = t.split(".");
  return Ax(e[n])[o];
}
function ps(e, t, n) {
  return e.texts[n]?.text ?? fs(t, n);
}
function Qy(e, t) {
  if (e.bad) return !1;
  const n = e.text.trim();
  return n === t || n !== "" && t !== "" && Number(n) === Number(t);
}
function Ph(e, t, n, o, r) {
  const s = fs(t, n), a = { text: o, base: e.texts[n]?.base ?? s, ...r ? { bad: r } : {} };
  Qy(a, s) ? delete e.texts[n] : e.texts[n] = a;
}
function Xd(e, t, n, o) {
  const r = t.background ?? null;
  Zy(o ? null : n, r) ? delete e.background : e.background = { color: n, transparent: o, base: e.background ? e.background.base : r };
}
function eb(e, t) {
  for (const n of pl) {
    const o = e.texts[n];
    o && Qy(o, fs(t, n)) && delete e.texts[n];
  }
  e.background && Xd(e, t, e.background.color, e.background.transparent);
}
function dd(e) {
  return !e.background && e.badColor === void 0 && Object.keys(e.texts).length === 0;
}
function hl(e) {
  return !!(e.texts.width || e.texts.height);
}
function pN(e, t, n) {
  const o = Cn.map((r) => `${n}.${r}`);
  return {
    changed: o.some((r) => e.texts[r]),
    allEmpty: o.every((r) => !e.texts[r]?.bad && ps(e, t, r).trim() === "")
  };
}
function hN(e, t, n) {
  const o = e.texts[n];
  if (n !== "width" && n !== "height" && !o?.bad && ps(e, t, n).trim() === "") {
    const a = pN(e, t, n.split(".")[0]);
    return a.changed && !a.allEmpty ? "side" : null;
  }
  if (!o) return null;
  const r = o.text.trim(), s = Number(r);
  return n === "width" || n === "height" ? o.bad || r === "" || !Number.isFinite(s) || s <= 0 ? "dimension" : null : o.bad || !Number.isFinite(s) || s < 0 ? "inset" : null;
}
function mN(e, t) {
  const n = pl.filter((o) => {
    const r = e.texts[o];
    return r && r.base !== fs(t, o);
  });
  return e.background && !Zy(e.background.base, t.background ?? null) && n.push("background"), n;
}
function bi(e, t, n) {
  const o = Cn.filter((r) => !e.texts[`${n}.${r}`]?.bad).map((r) => ps(e, t, `${n}.${r}`).trim());
  return o.every((r) => r === o[0]);
}
function tb(e, t) {
  const n = (s) => {
    if (!Cn.some((c) => e.texts[`${s}.${c}`])) return {};
    const a = Object.fromEntries(Cn.map((c) => [c, ps(e, t, `${s}.${c}`)])), i = Lx(a);
    return { [s]: i && { ...t[s], ...i } };
  }, { width: o, height: r } = e.texts;
  return {
    op: "updateCanvas",
    ...o ? { width: Number(o.text) } : {},
    ...r ? { height: Number(r.text) } : {},
    ...hl(e) ? { anchor: e.anchor ?? "top-left" } : {},
    ...e.background ? { background: e.background.transparent ? null : e.background.color } : {},
    ...n("margins"),
    ...n("bleed")
  };
}
function gN(e, t) {
  const n = tb(e, t);
  if (!("margins" in n) && !hl(e)) return null;
  const o = "margins" in n ? n.margins : t.margins;
  if (!o) return null;
  const r = n.width ?? t.width, s = n.height ?? t.height, a = (o.left ?? 0) + (o.right ?? 0), i = (o.top ?? 0) + (o.bottom ?? 0);
  return a >= r ? { axis: "width", total: a, size: r } : i >= s ? { axis: "height", total: i, size: s } : null;
}
function vN(e, t) {
  return structuredClone({ ...e, ...t, texts: { ...e.texts, ...t?.texts } });
}
function yN(e, t) {
  const n = e ? structuredClone(e) : Yd();
  return eb(n, t), n;
}
function Th(e) {
  const t = e && typeof e == "object" ? e.texts : null;
  return typeof t == "object" && t !== null;
}
const ma = "assemblash-restart-v1";
function bN(e) {
  const t = JSON.stringify(e);
  if (sessionStorage.setItem(ma, t), sessionStorage.getItem(ma) !== t) throw new Error("could not save the view");
}
function wN() {
  const e = `${ma}.probe`;
  try {
    sessionStorage.setItem(e, "1");
    const t = sessionStorage.getItem(e) === "1";
    return sessionStorage.removeItem(e), t;
  } catch {
    return !1;
  }
}
function nb() {
  try {
    sessionStorage.removeItem(ma);
  } catch {
  }
}
async function xN() {
  try {
    const e = sessionStorage.getItem(ma);
    if (!e) return null;
    const t = JSON.parse(e);
    if (!t.identity || !Array.isArray(t.tabs) || !Array.isArray(t.runs)) return null;
    const [n, o] = await Promise.all([$m(), Ji()]);
    if (!Jy(t.identity, n, o)) return null;
    for (const s of t.tabs)
      if (!Array.isArray(s.selection) || !s.selection.every((a) => typeof a == "string") || typeof s.layerQuery != "string" || !["history", "properties", "activity", "layers"].includes(s.activeDock) || s.pageCanvases !== void 0 && !(Array.isArray(s.pageCanvases) && s.pageCanvases.every(Array.isArray)) || s.pan && (!Number.isFinite(s.pan.x) || !Number.isFinite(s.pan.y)) || s.zoom !== null && !Number.isFinite(s.zoom) || s.template && (!Array.isArray(s.template.batch) || !Array.isArray(s.template.values) || !s.template.values.every((a) => Array.isArray(a) && a.every((i) => typeof i == "string")))) return null;
    let r = !1;
    for (const s of t.tabs) {
      s.canvas && !Th(s.canvas) && (delete s.canvas, r = !0);
      const a = s.pageCanvases?.filter(([, i]) => Th(i));
      a && a.length !== s.pageCanvases.length && (s.pageCanvases = a, r = !0);
    }
    return { view: t, rolledBack: n.studio?.restart?.rolledBack ?? !1, canvasDropped: r };
  } catch {
    return null;
  }
}
function jN(e, t) {
  const n = new Set(t), o = e.filter((a) => !n.has(a)), r = e.findIndex((a) => n.has(a)), s = r < 0 ? o.length : e.slice(0, r).filter((a) => !n.has(a)).length;
  return [...o.slice(0, s), ...t, ...o.slice(s)];
}
const hs = 64;
class SN {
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
function Tf(e) {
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
function kN(e, t) {
  const n = t.trim().toLocaleLowerCase();
  return e.filter((o) => !n || o.toLocaleLowerCase().includes(n));
}
function CN(e, t, n = hs) {
  if (e.length === 0) return { kind: "empty" };
  const o = e.filter((r) => !t.includes(r));
  return t.length + o.length > n ? { kind: "tooMany", count: e.length, max: n } : { kind: "open", pages: [...e], toOpen: o, order: jN(t, e) };
}
const ud = {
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
function EN({ host: e, controller: t, boundary: n }) {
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
    const O = I ? N.projects.find((q) => q.id === I) : void 0;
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
  const $ = kN(v, s), T = o.projects.length + $.length, B = (I) => I < o.projects.length ? `project-option-${I}` : `page-set-option-${I - o.projects.length}`;
  function z(I) {
    if (u || E(!0), T === 0) return;
    const N = I > 0 ? 0 : T - 1, P = h < 0 ? N : Math.max(0, Math.min(T - 1, h + I));
    m(P), window.requestAnimationFrame(() => {
      document.getElementById(B(P))?.scrollIntoView({ block: "nearest" });
    });
  }
  const F = s.trim().toLocaleLowerCase(), D = o.unreadable.filter((I) => !F || I.id.toLocaleLowerCase().includes(F)), H = o.projects.length === 0 && $.length === 0 && D.length === 0 ? o.query ? f("projects.noMatching") : f("projects.none") : "", _ = u && h >= 0 && h < T ? B(h) : void 0;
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
        "aria-activedescendant": _,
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
          const O = o.projects[h], q = N.trim().toLocaleLowerCase(), V = o.projects.find(
            (U) => U.id.toLocaleLowerCase() === q || (U.name ?? U.id).toLocaleLowerCase() === q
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
              styles: ud,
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
              styles: ud,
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
              styles: ud,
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
          u && H ? /* @__PURE__ */ l.jsx("p", { className: "project-options-empty", children: H }) : null
        ]
      }
    )
  ] });
}
function NN(e, t) {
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
      EN,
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
function PN(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Rh(e) {
  return e.kind ?? "text";
}
const TN = 384;
function RN({ host: e, projectController: t }) {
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
    const q = await Promise.all(P.variants.map(async (A) => {
      const V = URL.createObjectURL(await Qi(Zi(N, A.name), A));
      return C.current.push(V), { variant: A, url: V };
    }));
    p(q);
  }
  async function B(N) {
    await e.guard(f("templates.downloadButton"), async (P) => {
      const O = URL.createObjectURL(await Qi(Zi(P, N.name), N)), q = document.createElement("a");
      q.href = O, q.download = `${N.name}.png`, q.click(), setTimeout(() => URL.revokeObjectURL(O), 1e3);
    });
  }
  async function z(N, P) {
    await e.guard(N, async (O) => {
      const q = await Dx(O, P, 1, TN);
      await T(O, q), e.say(Be("templates.renderedCount", q.variants.length, {
        what: N,
        version: le(q.templateVersion)
      }));
    });
  }
  async function F(N = null) {
    const P = e.project();
    if (s(/* @__PURE__ */ new Map()), i([]), d(""), L(), p([]), !P) {
      o([]), j.current = !1, m(!1);
      return;
    }
    const O = await $x(P), q = O.isTemplate ? O.slots : [];
    o(q), j.current = q.length > 0, m(q.length > 0);
    const A = /* @__PURE__ */ new Map();
    for (const V of q)
      Rh(V) === "color" && A.set(V.name, "#000000");
    if (N) {
      for (const [V, U] of N.values)
        q.some((Q) => Q.name === V) && A.set(V, U);
      i([...N.batch]), d(N.variantName);
    }
    s(A);
  }
  g.useLayoutEffect(() => {
    t.current = {
      projectChanged: F,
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
  async function H(N) {
    const P = N.currentTarget.files?.[0];
    N.currentTarget.value = "";
    const O = E.current;
    E.current = null, !(!P || !D(O)) && await e.guard(f("templates.loadValues"), async (q) => {
      if (P.name.toLowerCase().endsWith(".csv")) {
        const U = await Ox(q, await P.text());
        i(U), e.say(Be("templates.loadedVariants", U.length, { file: P.name }));
        return;
      }
      const A = JSON.parse(await P.text());
      if (!Array.isArray(A)) throw new Error(f("templates.expectedArray"));
      const V = [];
      for (const U of A) {
        const Q = U;
        if (typeof Q.name != "string") throw new Error(f("templates.missingName"));
        const te = {};
        for (const [de, ue] of Object.entries(Q.values ?? {})) te[de] = String(ue);
        V.push({ name: Q.name, values: te });
      }
      i(V), e.say(Be("templates.loadedVariants", V.length, { file: P.name }));
    });
  }
  async function _(N) {
    const P = N.currentTarget.files?.[0];
    N.currentTarget.value = "";
    const O = x;
    w(null);
    const q = E.current;
    E.current = null, !(!P || !O || !D(q)) && await e.guard(f("templates.importImage"), async (A) => {
      const V = await Iu(A, null, P);
      $(O, V.asset.id), await e.refresh(), s((U) => new Map(U)), e.say(f("templates.importedImage", { file: P.name, slot: O }));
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
          const P = Rh(N), O = r.get(N.name) ?? (P === "color" ? "#000000" : "");
          return /* @__PURE__ */ l.jsxs(he, { gap: 4, "data-slot": N.name, children: [
            P === "image" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
              /* @__PURE__ */ l.jsx(ts, { label: `${N.name}${N.required ? " *" : ""}`, title: N.description ?? void 0, "data-slot": N.name, value: r.get(N.name) ?? "", onChange: (q) => $(N.name, q ?? ""), data: [{ value: "", label: f(I.length ? "templates.leaveAsIs" : "templates.noImages") }, ...I.map((q) => ({ value: q.id, label: q.path }))] }),
              /* @__PURE__ */ l.jsx(ee, { type: "button", size: "xs", variant: "default", onClick: () => {
                w(N.name), E.current = e.project(), k.current?.click();
              }, children: f("templates.importButton") })
            ] }) : P === "color" ? /* @__PURE__ */ l.jsx(et, { type: "color", label: `${N.name}${N.required ? " *" : ""}`, title: N.description ?? void 0, "data-slot": N.name, value: O, onChange: (q) => $(N.name, q.currentTarget.value) }) : /* @__PURE__ */ l.jsx(et, { label: `${N.name}${N.required ? " *" : ""}`, title: N.description ?? void 0, "data-slot": N.name, value: O, onChange: (q) => $(N.name, q.currentTarget.value) }),
            N.description && /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: N.description })
          ] }, N.name);
        }) }),
        /* @__PURE__ */ l.jsx("input", { ref: k, id: "slot-image-file", type: "file", accept: "image/*,.svg", hidden: !0, onChange: (N) => {
          _(N);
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
        /* @__PURE__ */ l.jsx(he, { component: "ol", id: "variant-rows", gap: "xs", m: 0, p: 0, children: a.map((N, P) => /* @__PURE__ */ l.jsx(Ut, { component: "li", withBorder: !0, p: "xs", children: /* @__PURE__ */ l.jsxs(we, { justify: "space-between", align: "flex-start", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsxs(he, { gap: 2, style: { minWidth: 0 }, children: [
            /* @__PURE__ */ l.jsx(G, { fw: 600, children: N.name }),
            /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: Object.entries(N.values).map(([O, q]) => `${O}=${q}`).join("  ") })
          ] }),
          /* @__PURE__ */ l.jsx(ee, { type: "button", size: "xs", variant: "subtle", onClick: () => i((O) => O.filter((q, A) => A !== P)), children: f("templates.removeButton") })
        ] }) }, `${P}-${N.name}`)) }),
        /* @__PURE__ */ l.jsx("input", { ref: M, id: "values-file", type: "file", accept: "application/json,.json,text/csv,.csv", hidden: !0, onChange: (N) => {
          H(N);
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
        /* @__PURE__ */ l.jsx("div", { id: "gallery", style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(12rem, 1fr))", gap: "var(--mantine-spacing-sm)" }, children: u.map(({ variant: N, url: P }) => /* @__PURE__ */ l.jsxs(Ut, { component: "figure", withBorder: !0, p: "sm", m: 0, children: [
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
function IN(e) {
  const t = PN("templates-mantine-mount"), n = { current: null };
  return He("templates", t, /* @__PURE__ */ l.jsx(RN, { host: e, projectController: n })), {
    projectChanged: async (o) => {
      await n.current?.projectChanged(o);
    },
    draft: () => n.current?.draft() ?? { values: /* @__PURE__ */ new Map(), batch: [], variantName: "" },
    setOpen: (o) => n.current?.setOpen(o),
    isVisible: () => n.current?.isVisible() ?? !1
  };
}
function Ih(e, t) {
  return !!(e?.group && t?.group && e.group.set === t.group.set);
}
const fd = "application/x-assemblash-tab";
function MN({ images: e, id: t, revision: n }) {
  const o = g.useRef(null);
  return g.useEffect(() => {
    if (n !== null && o.current)
      return e.watch(o.current, t, `${zx(t)}?view=tab`);
  }, [e, t, n]), /* @__PURE__ */ l.jsx("span", { className: "project-tab-thumb", "aria-hidden": "true", children: /* @__PURE__ */ l.jsx("img", { ref: o, alt: "", "data-tab-thumbnail": t, draggable: !1 }) });
}
function AN({ host: e, bind: t }) {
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
        const x = v.group, w = !!x && !Ih(n[y - 1], v), C = !!x && !Ih(v, n[y + 1]), j = x ? f("tabs.page", { page: x.page, count: x.count, set: x.set }) : "", k = [v.name, j, v.changed ? f("tabs.changed") : ""].filter(Boolean).join(" — ");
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
              E.dataTransfer.setData(fd, v.id), E.dataTransfer.effectAllowed = "move";
            },
            onDragOver: (E) => {
              E.dataTransfer.types.includes(fd) && (E.preventDefault(), E.dataTransfer.dropEffect = "move", s(m(E, y)));
            },
            onDrop: (E) => {
              const M = E.dataTransfer.getData(fd);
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
                Hn,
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
                    /* @__PURE__ */ l.jsx(MN, { id: v.id, revision: v.revision, images: e.images }),
                    /* @__PURE__ */ l.jsx("span", { className: "project-tab-name", children: v.name }),
                    j ? /* @__PURE__ */ l.jsx("span", { className: "sr-only", children: `, ${j}` }) : null,
                    v.changed ? /* @__PURE__ */ l.jsx("span", { className: "project-tab-marker", "data-tab-marker": v.id, role: "img", "aria-label": f("tabs.changed") }) : null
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
function LN(e, t) {
  let n = [], o = null;
  const r = (s) => {
    o = s, s(n);
  };
  return He("project-tabs", t, /* @__PURE__ */ l.jsx(AN, { host: e, bind: r })), {
    setTabs(s) {
      n = s, o?.(s);
    }
  };
}
const $N = 3;
class DN {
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
    if (!r.moved && Math.hypot(t - this.start.x, n - this.start.y) <= $N) return;
    const s = this.stage.page(r.axis);
    if (!s) return this.cancel();
    r.moved = !0, r.pointer = { x: t, y: n }, r.position = this.stage.overRuler(r.axis, t, n) ? null : Fx(r.axis === "vertical" ? t : n, s.from, s.scale, s.size), o && (this.saidRemoval = r.position === null, this.stage.draw(r));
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
const Mh = 6, ON = 3, qn = 1e-6, ea = { guide: 0, margin: 1, page: 2, layer: 3 };
function ob(e, t, n, o, r) {
  for (const s of e) {
    if (s.visible === !1 || t.has(s.id)) continue;
    const { transform: a } = s, i = a.rotation ?? 0;
    r.push(Cf({ x: a.x + n, y: a.y + o, width: a.width, height: a.height, rotation: i })), s.type === "group" && i === 0 && !a.flipHorizontal && !a.flipVertical && ob(s.children ?? [], t, n + a.x, o + a.y, r);
  }
  return r;
}
function Ah(e) {
  const t = [];
  for (const n of e.filter(({ at: o }) => Number.isFinite(o)).sort((o, r) => o.at - r.at || o.rank - r.rank)) {
    const o = t[t.length - 1];
    !o || n.at - o.at > qn ? t.push(n) : n.rank < o.rank && (t[t.length - 1] = n);
  }
  return t;
}
function Lh(e, t) {
  const n = t.map(({ start: a }) => a), o = t.map(({ start: a, size: i }) => a + i), r = (a) => ({ at: a, rank: ea.layer }), s = (a) => a.filter(Number.isFinite).sort((i, c) => i - c);
  return {
    edges: Ah([...e, ...n.map(r), ...o.map(r)]),
    centres: Ah([...e, ...t.map(({ start: a, size: i }) => r(a + i / 2))]),
    starts: s(n),
    ends: s(o)
  };
}
function rb({ canvas: e, layers: t, moving: n, guides: o, margins: r, view: s }) {
  const { width: a, height: i } = e, c = (w) => [0, w / 2, w].map((C) => ({ at: C, rank: ea.page })), d = c(a), u = c(i);
  if (o)
    for (const w of Aa(e))
      La(e, w) && (w.axis === "vertical" ? d : u).push({ at: w.position, rank: ea.guide });
  const p = r ? Tu(e) : null;
  if (p) {
    for (const w of [p.left, a - p.right]) d.push({ at: w, rank: ea.margin });
    for (const w of [p.top, i - p.bottom]) u.push({ at: w, rank: ea.margin });
  }
  const h = Math.max(0, s?.x ?? 0), m = Math.min(a, s ? s.x + s.width : a), v = Math.max(0, s?.y ?? 0), y = Math.min(i, s ? s.y + s.height : i), x = ob(t, n, 0, 0, []).filter((w) => !s || w.x < m && w.x + w.width > h && w.y < y && w.y + w.height > v);
  return {
    x: Lh(d, x.map((w) => ({ start: w.x, size: w.width }))),
    y: Lh(u, x.map((w) => ({ start: w.y, size: w.height })))
  };
}
function ml(e, t, n) {
  let o = 0, r = e.length;
  for (; o < r; ) {
    const s = o + r >> 1;
    n(e[s]) < t ? o = s + 1 : r = s;
  }
  return o;
}
const $h = (e) => e;
function sb(e, t) {
  let n = null;
  for (const [o, { value: r, lines: s }] of e.entries()) {
    const a = ml(s, r, (i) => i.at);
    for (const i of [s[a - 1], s[a]]) {
      if (!i) continue;
      const c = Math.abs(i.at - r);
      c > t || (!n || c < n.distance - qn || c <= n.distance + qn && i.rank < n.rank) && (n = { edge: o, at: i.at, distance: c, rank: i.rank });
    }
  }
  return n;
}
function Jd(e, t) {
  const n = e[ml(e, t - qn, (o) => o.at)];
  return n && n.at <= t + qn ? n.at : void 0;
}
function zN(e, { axis: t, at: n }) {
  const { edges: o, centres: r } = t === "vertical" ? e.x : e.y;
  return Jd(o, n) !== void 0 || Jd(r, n) !== void 0;
}
function Dh(e, t, n, o, r) {
  const s = [0, t / 2, t], a = [o.edges, o.centres, o.edges], i = sb(s.map((p, h) => ({ value: e + p + n, lines: a[h] })), r);
  if (i) {
    const p = i.at - (e + s[i.edge]), h = s.flatMap((m, v) => Jd(a[v], e + m + p) ?? []);
    return { delta: p, at: [...new Set(h)] };
  }
  const c = e + n, d = o.ends[ml(o.ends, c + r + qn, $h) - 1], u = o.starts[ml(o.starts, c + t - r - qn, $h)];
  if (d !== void 0 && u !== void 0 && u - d >= t) {
    const p = d + (u - d - t) / 2;
    if (Math.abs(p - c) <= r) return { delta: p - e, at: [d, u] };
  }
  return { delta: Math.round(n) + 0, at: [] };
}
const Zd = (e, t) => [
  ...e.map((n) => ({ axis: "vertical", at: n })),
  ...t.map((n) => ({ axis: "horizontal", at: n }))
];
function FN(e, t, n, o, r) {
  if (!o) return { dx: Math.round(t) + 0, dy: Math.round(n) + 0, marks: [] };
  const s = Dh(e.x, e.width, t, o.x, r), a = Dh(e.y, e.height, n, o.y, r);
  return { dx: s.delta, dy: a.delta, marks: Zd(s.at, a.at) };
}
function _N(e, t, n, o, { ratio: r, centre: s }, a, i) {
  const c = (h, m, v, y, x) => {
    if (v === 0 || m <= 0) return null;
    const w = v > 0 ? h + m : h, C = v > 0 ? h : h + m, j = sb((s ? [w + y, C - y] : [w + y]).map((M) => ({ value: M, lines: x.edges })), i);
    if (!j) return null;
    const k = j.edge === 0 ? j.at - w : C - j.at, E = 1 + v * k * (s ? 2 : 1) / m;
    return E * m < Math.min(1, m) ? null : { delta: k, at: j.at, distance: j.distance, factor: E };
  }, d = { x: t.includes("e") ? 1 : t.includes("w") ? -1 : 0, y: t.includes("s") ? 1 : t.includes("n") ? -1 : 0 };
  if (r && d.x && d.y && e.width > 0 && e.height > 0) {
    const h = s ? 2 : 1, m = 1 + d.x * n * h / e.width, v = 1 + d.y * o * h / e.height, y = Math.abs(m - 1) >= Math.abs(v - 1) ? m : v, x = (k, E, M) => k * (M - 1) * E / h, w = c(e.x, e.width, d.x, x(d.x, e.width, y), a.x), C = c(e.y, e.height, d.y, x(d.y, e.height, y), a.y), j = w && (!C || w.distance <= C.distance + qn) ? w : C;
    return j ? {
      dx: x(d.x, e.width, j.factor),
      dy: x(d.y, e.height, j.factor),
      marks: Zd(j === w ? [j.at] : [], j === w ? [] : [j.at])
    } : { dx: n, dy: o, marks: [] };
  }
  const u = c(e.x, e.width, d.x, n, a.x), p = c(e.y, e.height, d.y, o, a.y);
  return { dx: u?.delta ?? n, dy: p?.delta ?? o, marks: Zd(u ? [u.at] : [], p ? [p.at] : []) };
}
function BN(e, t) {
  return t.filter(({ axis: n, at: o }) => {
    const [r, s] = n === "vertical" ? [e.x, e.width] : [e.y, e.height];
    return Math.abs(r - o) <= qn || Math.abs(r + s - o) <= qn;
  });
}
const Qd = (e) => e.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase();
function VN(e) {
  return e.map((t) => ({
    item: t,
    text: Qd(t.label),
    extra: Qd(`${t.group} ${t.keywords ?? ""}`)
  }));
}
function Oh(e, t) {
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
function HN(e, t, n = 60) {
  const o = Qd(t.trim()).split(/\s+/).filter(Boolean);
  if (!o.length) return e.slice(0, n).map((s) => s.item);
  const r = [];
  for (const { item: s, text: a, extra: i } of e) {
    let c = 0;
    for (const d of o)
      if (c += Math.min(Oh(a, d), 4 + Oh(i, d)), !Number.isFinite(c)) break;
    Number.isFinite(c) && r.push({ item: s, rank: c });
  }
  return r.sort((s, a) => s.rank - a.rank).slice(0, n).map((s) => s.item);
}
function qN(e) {
  return e === "canvas" ? f("shortcuts.canvasOnly") : e === "tabs" ? f("shortcuts.inTabs") : e === "tree" ? f("shortcuts.inTree") : e === "text" ? f("shortcuts.inText") : "";
}
function UN() {
  return /* @__PURE__ */ l.jsxs(he, { gap: "sm", id: "shortcut-list", children: [
    Dm.map(({ id: e, label: t, bindings: n }) => /* @__PURE__ */ l.jsxs(we, { gap: "xs", justify: "space-between", className: "shortcut-row", children: [
      /* @__PURE__ */ l.jsx(G, { size: "sm", children: f(t) }),
      /* @__PURE__ */ l.jsx(we, { gap: 4, children: n.map(({ keys: o, scope: r }) => /* @__PURE__ */ l.jsxs("span", { className: "shortcut-binding", children: [
        qN(r),
        " ",
        /* @__PURE__ */ l.jsx(oa, { size: "sm", children: xp(o) })
      ] }, o)) })
    ] }, e)),
    /* @__PURE__ */ l.jsx(G, { size: "sm", children: f("canvas.resizeHelp") }),
    /* @__PURE__ */ l.jsx(G, { size: "sm", children: f("properties.scrub") }),
    /* @__PURE__ */ l.jsxs(we, { justify: "space-between", children: [
      /* @__PURE__ */ l.jsx(G, { size: "sm", children: f("canvas.zoomLabel") }),
      /* @__PURE__ */ l.jsxs(oa, { size: "sm", children: [
        xp("Mod"),
        " + ",
        f("shortcuts.wheel")
      ] })
    ] })
  ] });
}
function WN({ commands: e, choose: t }) {
  const [n, o] = g.useState(""), [r, s] = g.useState(0), a = g.useRef(null), i = g.useMemo(() => VN(e), [e]), c = g.useMemo(() => HN(i, n), [i, n]);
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
      Hn,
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
          d.hint && /* @__PURE__ */ l.jsx(oa, { size: "xs", children: d.hint })
        ]
      },
      d.id
    )) }),
    !c.length && /* @__PURE__ */ l.jsx(G, { role: "status", size: "sm", c: "dimmed", children: f("commands.empty") }),
    /* @__PURE__ */ l.jsxs(we, { gap: "xs", justify: "flex-end", children: [
      /* @__PURE__ */ l.jsx(oa, { children: "↵" }),
      /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: f("commands.choose") }),
      /* @__PURE__ */ l.jsx(oa, { children: "Esc" }),
      /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: f("common.close") })
    ] })
  ] });
}
function KN(e) {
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
      ft,
      {
        opened: r !== null,
        onClose: a,
        size: "lg",
        id: "command-dialog",
        transitionProps: { duration: 0 },
        title: f(r === "shortcuts" ? "shortcuts.title" : "commands.title"),
        closeButtonProps: { "aria-label": f("common.close") },
        children: r === "shortcuts" ? /* @__PURE__ */ l.jsx(UN, {}) : r && /* @__PURE__ */ l.jsx(WN, { commands: r, choose: (i) => {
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
const Fo = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" });
function ga(e) {
  return e.name ?? (e.type === "text" ? e.text : e.type) ?? e.type;
}
function GN(e) {
  return e.type === "shape" ? { rect: "ph-square", ellipse: "ph-circle", line: "ph-line-segment", path: "ph-bezier-curve" }[Mu(e) ?? ""] ?? "ph-shapes" : { text: "ph-text-t", image: "ph-image", svg: "ph-pen-nib", group: "ph-stack" }[e.type] ?? "ph-square";
}
function YN({ layer: e, offset: t, source: n }) {
  const o = g.useRef(null), r = g.useRef(n);
  r.current = n;
  const s = n && _x(e) ? Bx(e, n, t) : null, [a, i] = g.useState(!1), [c, d] = g.useState(() => s ? jp(s) : null);
  return g.useEffect(() => {
    if (!o.current || typeof IntersectionObserver > "u") return;
    const u = new IntersectionObserver((p) => i(p.some((h) => h.isIntersecting)));
    return u.observe(o.current), () => u.disconnect();
  }, []), g.useEffect(() => {
    if (!s) {
      d(null);
      return;
    }
    const u = jp(s);
    if (u) {
      d(u);
      return;
    }
    if (!a) return;
    const p = n.project;
    return Vx(p, s, () => {
      const h = r.current;
      return h && h.project === p ? Hx(e, h, t) : null;
    }, d);
  }, [s, a]), /* @__PURE__ */ l.jsxs(re, { ref: o, className: "layer-icon", "data-thumbnail": c ? "" : void 0, children: [
    Fo(GN(e)),
    c ? /* @__PURE__ */ l.jsx("img", { className: "layer-thumb", src: c, alt: "", draggable: !1 }) : null
  ] });
}
function wi({ name: e, label: t }) {
  return /* @__PURE__ */ l.jsx("span", { className: "layer-mark", role: "img", title: f(t), "aria-label": f(t), children: Fo(e) });
}
function XN({ layer: e, finish: t }) {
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
      defaultValue: ga(e),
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
function JN({ layer: e, depth: t, parent: n, offset: o, inheritedGuard: r, snapshot: s, commands: a, elementProps: i, renaming: c, startRename: d, finishRename: u, expanded: p, hasChildren: h, toggleExpanded: m }) {
  const [v, y] = g.useState(!1), [x, w] = g.useState(!1), C = g.useRef(null);
  g.useEffect(() => () => {
    C.current && clearTimeout(C.current.timer);
  }, []);
  const j = s.selectedIds.includes(e.id), k = !r && ca(e), E = r || !!el(e), M = !r && !e.protected && !e.readOnly, L = ($, T) => {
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
        const B = ze(Pe(s.document)), z = n ? B.find((H) => H.layer.id === n)?.layer : null, D = (z?.type === "group" ? z.children ?? [] : Pe(s.document)).filter((H) => H.id !== T).findIndex((H) => H.id === e.id) + 1;
        a.reorder(T, e.id, e.type === "group" ? { at: "in", parent: e.id } : n ? { at: "in", parent: n, index: D } : { at: "root", index: D });
      },
      children: /* @__PURE__ */ l.jsxs(we, { gap: 6, wrap: "nowrap", children: [
        h ? /* @__PURE__ */ l.jsx(
          Tn,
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
            children: Fo(p ? "ph-caret-down" : "ph-caret-right")
          }
        ) : /* @__PURE__ */ l.jsx("span", { className: "layer-caret", "aria-hidden": "true" }),
        /* @__PURE__ */ l.jsx(YN, { layer: e, offset: o, source: s.thumbnails ?? null }),
        /* @__PURE__ */ l.jsx(re, { style: { flex: 1, minWidth: 0 }, children: c ? /* @__PURE__ */ l.jsx(XN, { layer: e, finish: ($) => {
          u(), $ !== null && $ !== (e.name ?? "") && a.rename(e.id, $);
        } }) : /* @__PURE__ */ l.jsx(
          G,
          {
            component: "span",
            className: "name",
            size: "sm",
            truncate: !0,
            title: el(e) ?? f("layers.renameHint"),
            onDoubleClick: ($) => {
              $.stopPropagation(), k && d();
            },
            children: ga(e)
          }
        ) }),
        /* @__PURE__ */ l.jsx("span", { className: "layer-slot", children: M ? /* @__PURE__ */ l.jsx(
          Tn,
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
            children: Fo(e.locked ? "ph-lock" : "ph-lock-open")
          }
        ) : e.protected ? /* @__PURE__ */ l.jsx(wi, { name: "ph-shield-check", label: "layers.protectedMark" }) : e.readOnly ? /* @__PURE__ */ l.jsx(wi, { name: "ph-shield", label: "layers.readOnlyMark" }) : e.locked ? /* @__PURE__ */ l.jsx(wi, { name: "ph-lock", label: "layers.lockedMark" }) : null }),
        /* @__PURE__ */ l.jsx("span", { className: "layer-slot", children: k ? /* @__PURE__ */ l.jsx(
          Tn,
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
            children: Fo(e.visible === !1 ? "ph-eye-slash" : "ph-eye")
          }
        ) : e.visible === !1 ? /* @__PURE__ */ l.jsx(wi, { name: "ph-eye-slash", label: "layers.hiddenMark" }) : null })
      ] })
    }
  );
}
function ZN({ snapshot: e, commands: t }) {
  Le();
  const [n, o] = g.useState(null), [r, s] = g.useState({}), a = e.document ? Pe(e.document) : [], i = g.useMemo(() => {
    const p = e.query.trim().toLowerCase(), h = (y) => ga(y).toLowerCase().includes(p) || y.type === "group" && (y.children ?? []).some(h), m = (y, x) => {
      const w = y.transform;
      return x && !w.rotation && !w.flipHorizontal && !w.flipVertical ? { x: x.x + w.x, y: x.y + w.y } : null;
    }, v = (y, x, w, C) => [...y].reverse().filter((j) => !p || h(j)).map((j) => ({
      value: j.id,
      label: ga(j),
      layer: j,
      parent: x,
      guarded: w,
      offset: C,
      ...j.type === "group" ? { children: v(j.children ?? [], j.id, w || !ca(j), m(j, C)) } : {}
    }));
    return v(e.document ? Pe(e.document) : [], null, !1, { x: 0, y: 0 });
  }, [e.document, e.query]), c = g.useMemo(() => {
    const p = /* @__PURE__ */ new Map(), h = (m) => {
      for (const v of m)
        p.set(v.value, v), v.children && h(v.children);
    };
    return h(i), p;
  }, [i]), d = g.useMemo(() => Object.fromEntries([...c.keys()].map((p) => [p, r[p] ?? !0])), [c, r]), u = py({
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
    wc,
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
        if (m && (p.key === "F2" && (p.preventDefault(), p.stopPropagation(), !m.guarded && ca(m.layer) && (t.renameStarts?.(m.value), o(m.value))), (p.key === "Enter" || p.key === " ") && (p.preventDefault(), p.stopPropagation(), t.select(m.value, p.shiftKey || p.ctrlKey || p.metaKey)), p.key === "F10" && p.shiftKey)) {
          p.preventDefault(), p.stopPropagation(), e.selectedIds.includes(m.value) || t.select(m.value, !1);
          const v = (h.classList.contains("layer") ? h : h.querySelector(".layer")).getBoundingClientRect();
          t.contextMenu?.(m.value, v.left + 24, v.top + 24);
        }
      },
      renderNode: ({ node: p, level: h, elementProps: m, expanded: v, hasChildren: y }) => {
        const { layer: x, parent: w, guarded: C, offset: j } = p;
        return /* @__PURE__ */ l.jsx(
          JN,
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
    /* @__PURE__ */ l.jsx(re, { children: Fo(a.length ? "ph-magnifying-glass" : "ph-stack-simple") }),
    /* @__PURE__ */ l.jsx(G, { fw: 600, children: f(a.length ? "layers.noMatching" : "layers.none") }),
    /* @__PURE__ */ l.jsx(G, { size: "sm", c: "dimmed", children: f(a.length ? "layers.trySearch" : "layers.emptyHint") })
  ] }) }) });
}
function QN({ snapshot: e }) {
  Le();
  const t = [...e.history?.entries ?? []].reverse(), n = e.history?.position ?? 0, o = t.find((i) => i.position === n), r = qo(), s = g.useMemo(() => By(r), [r]), a = new Map(e.document ? ze(Pe(e.document)).map(({ layer: i }) => [i.id, ga(i).slice(0, 100)]) : []);
  return /* @__PURE__ */ l.jsxs(re, { component: "ol", id: "history", m: 0, children: [
    t.length === 0 ? /* @__PURE__ */ l.jsx(re, { component: "li", className: "history-empty", children: /* @__PURE__ */ l.jsx(G, { size: "sm", c: "dimmed", children: f("history.empty") }) }) : null,
    t.map((i) => {
      const c = i.position > n, d = i === o, u = i.recordedAt ? new Date(i.recordedAt) : null, p = Nf({ kind: i.kind, operation: i.operation?.op }), h = i.outcome, m = [.../* @__PURE__ */ new Set([...h?.created ?? [], ...h?.changed ?? [], ...h?.removed ?? []])], v = m.length === 1 ? a.get(m[0]) : null, y = v ? `${p} · ${v}` : p, x = i.actor.detail === "reference UI" ? null : i.actor.detail, w = [Pf(i.actor.kind), x].filter(Boolean).join(" · ");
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
function eP({ snapshot: e, commands: t }) {
  Le();
  const [n, o] = g.useState(e.dock ?? "properties");
  g.useEffect(() => {
    e.dock && o(e.dock);
  }, [e.dock]);
  const r = e.document ? ze(Pe(e.document)) : [], s = r.filter((p) => e.selectedIds.includes(p.layer.id)), a = s.length > 0 && s.every((p) => {
    if (!ca(p.layer)) return !1;
    let h = p.parent;
    for (; h; ) {
      const m = r.find((v) => v.layer.id === h);
      if (!m || !ca(m.layer)) return !1;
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
              disabled: zh(e.document),
              placeholder: f(zh(e.document) ? "layers.noSearch" : "layers.searchPlaceholder"),
              "aria-label": f("layers.searchPlaceholder"),
              onChange: (p) => t.setQuery(p.currentTarget.value)
            }
          ),
          /* @__PURE__ */ l.jsx(ZN, { snapshot: e, commands: t }),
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
                    leftSection: Fo("ph-stack"),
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
                    leftSection: Fo("ph-trash"),
                    "data-selection-action": "context.delete",
                    onClick: (p) => t.presses.click(p.nativeEvent),
                    children: f("layers.deleteButton")
                  }
                )
              ]
            }
          )
        ] }) }),
        /* @__PURE__ */ l.jsx(Pt.Panel, { value: "history", id: "history-view", className: "dock-view", children: /* @__PURE__ */ l.jsx(QN, { snapshot: e }) }),
        /* @__PURE__ */ l.jsx(Pt.Panel, { value: "activity", id: "activity-view", "aria-labelledby": "activity-tab", className: "dock-view", children: n === "activity" && /* @__PURE__ */ l.jsx(Vy, { scope: "project" }) })
      ]
    }
  );
}
function zh(e) {
  return !e || Pe(e).length === 0;
}
function tP(e, t, n) {
  let o = (a) => {
  };
  function r() {
    const [a, i] = g.useState(t);
    return g.useEffect(() => (o = (c) => i({ ...c }), () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ l.jsx(eP, { snapshot: a, commands: n });
  }
  const s = He("structure", e, /* @__PURE__ */ l.jsx(r, {}));
  return { setSnapshot: (a) => o(a), destroy: s };
}
function ab(e) {
  return typeof e != "string" || !/^#[\da-f]{6}([\da-f]{2})?$/i.test(e) ? null : e.toLowerCase().replace(/^(#[\da-f]{6})ff$/, "$1");
}
function nP(e) {
  const t = /* @__PURE__ */ new Set(), n = (r) => {
    const s = ab(r);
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
function oP(e, t) {
  const n = ab(t);
  return n ? [n, ...e.filter((o) => o !== n)].slice(0, 8) : e;
}
let eu = [], gl = null, ib = null;
function lb(e) {
  gl !== e && (gl = e, ib = null);
}
function rP({ choose: e }) {
  const t = ib ??= gl ? nP(gl) : [];
  return /* @__PURE__ */ l.jsx(Kn.Autosize, { mah: 144, children: [["recent", eu], ["document", t]].map(([n, o]) => o.length > 0 && /* @__PURE__ */ l.jsxs(he, { gap: 4, mb: 4, "data-swatches": n, children: [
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
let cb = null;
function Fh(e) {
  cb = e;
}
let db = null;
function _h(e) {
  db = e;
}
const no = /* @__PURE__ */ new Map(), Bi = /* @__PURE__ */ new Set();
function sP() {
  no.clear(), Bi.clear();
}
function aP(e, t) {
  try {
    return ub(JSON.parse(e), t);
  } catch {
    return !1;
  }
}
function iP(e, t) {
  const n = no.get(e);
  return n?.sent && (Kr(t) !== n.from || aP(n.json, t)) && no.delete(e), no.get(e) ?? null;
}
const Bh = /^#[\da-f]{6}(?:[\da-f]{2})?$/i;
function Kr(e) {
  return typeof e == "string" ? e : JSON.stringify(e, null, 2);
}
function vl(e) {
  return Array.isArray(e) ? `[${e.map(vl).join(",")}]` : e && typeof e == "object" ? `{${Object.keys(e).sort().map(
    (t) => `${JSON.stringify(t)}:${vl(e[t])}`
  ).join(",")}}` : JSON.stringify(e);
}
function ub(e, t) {
  if (typeof e == "string" && typeof t == "string") {
    const n = (o) => {
      const r = /^#([\da-f]{6})([\da-f]{2})?$/i.exec(o);
      return r ? `${r[1].toLowerCase()}${(r[2] ?? "ff").toLowerCase()}` : o;
    };
    return n(e) === n(t);
  }
  return vl(e) === vl(t);
}
function fb({ id: e, label: t, value: n, className: o, compact: r = !1, disabled: s = !1, onCommit: a, badText: i, onBadText: c, clear: d }) {
  Le();
  const u = typeof n == "string" ? n : "#000000", [p] = g.useState(() => c ? null : iP(e, n)), [h, m] = g.useState(!p && !(Bi.has(e) && !c) && (typeof n == "string" || i !== void 0) ? "solid" : "json"), [v, y] = g.useState(i ?? u), [x, w] = g.useState(p?.json ?? Kr(n)), [C, j] = g.useState(i !== void 0 || p !== null), [k, E] = g.useState(p && !p.sent && p.from !== Kr(n) ? f("paint.jsonOlder") : ""), [M, L] = g.useState(r && db === e), [R, $] = g.useState(!1), [T, B] = g.useState(cb !== `${e}-solid`), z = g.useRef(!1), F = g.useRef(!1);
  g.useEffect(() => {
    const N = () => {
      F.current = !1;
    };
    return window.addEventListener("pointerdown", N, !0), () => window.removeEventListener("pointerdown", N, !0);
  }, []), g.useEffect(() => {
    c?.(h === "solid" && !Bh.test(v.trim()) ? v : void 0);
  }, [h, v]);
  function D(N) {
    let P = N.trim();
    if (!Bh.test(P)) {
      j(!0);
      return;
    }
    j(!1), typeof n == "string" && /^#[\da-f]{6}$/i.test(n) && /^#([\da-f]{6})ff$/i.test(P) && (P = P.slice(0, 7)), E(""), z.current && (z.current = !1, eu = oP(eu, P), a(P));
  }
  function H() {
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
  const _ = /* @__PURE__ */ l.jsxs(he, { gap: "xs", className: "paint-input", "data-paint-editor": e, "data-unapplied-paint": C || void 0, children: [
    /* @__PURE__ */ l.jsx(
      Ko,
      {
        "aria-label": t,
        value: h,
        onChange: (N) => {
          N === "solid" && no.delete(e), N === "json" ? Bi.add(e) : Bi.delete(e), m(N);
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
          Va,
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
              Tn,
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
      R && !s && /* @__PURE__ */ l.jsx(rP, { choose: (N) => {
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
          /* @__PURE__ */ l.jsx(ee, { id: `${e}-apply-json`, type: "button", size: "xs", variant: "light", disabled: s, onClick: H, children: f("paint.applyJson") }),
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
  if (!r) return _;
  const I = typeof n == "string" ? { backgroundColor: n } : { background: "linear-gradient(135deg, var(--color-accent) 0 50%, var(--color-surface-subtle) 50% 100%)" };
  return /* @__PURE__ */ l.jsxs(
    nn,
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
        /* @__PURE__ */ l.jsx(nn.Target, { children: /* @__PURE__ */ l.jsx(
          Tn,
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
        /* @__PURE__ */ l.jsx(nn.Dropdown, { className: "paint-popover", "data-paint-popover": e, children: _ })
      ]
    }
  );
}
let lP = 0;
function pb(e, t) {
  return He(`paint-${++lP}`, e, /* @__PURE__ */ l.jsx(fb, { ...t }));
}
let hb = 0;
function Sc(e) {
  return JSON.stringify([e.project, e.document, e.layer]);
}
function mb(e) {
  const t = e.runs.every(nu) && e.runs.map((n) => n.text).join("") === e.text;
  return { capture: structuredClone(e), rows: e.runs.map((n) => ({ key: ++hb, raw: structuredClone(n), legacy: !t || !nu(n) })), error: "", pending: !1 };
}
function tu(e = "") {
  return { key: ++hb, raw: { text: e } };
}
function Vi(e) {
  return !e.legacy && !!e.raw && typeof e.raw == "object" && !Array.isArray(e.raw) && typeof e.raw.text == "string";
}
function nu(e) {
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
  return !(n != null && !cP(n));
}
function cP(e) {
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
function dP(e, t, n) {
  const o = structuredClone(e);
  return n === void 0 ? delete o[t] : o[t] = structuredClone(n), o;
}
function Gr(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function pd(e, t) {
  return Object.fromEntries(Object.entries(structuredClone(e)).filter(([n]) => !t.includes(n)));
}
function Vh(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  for (const o of e) {
    if (!Gr(o) || typeof o.offset != "number" || !Number.isFinite(o.offset)) continue;
    const r = o.offset;
    t.has(r) && n.add(r), t.set(r, o);
  }
  for (const o of n) t.delete(o);
  return t;
}
function uP(e, t) {
  if (!Gr(e) || !Gr(t) || e.kind !== t.kind || !["linear", "radial"].includes(String(t.kind))) return structuredClone(t);
  const n = t.kind === "radial", o = {
    ...pd(e, n ? ["kind", "center", "radius", "stops"] : ["kind", "angle", "stops"]),
    ...structuredClone(t)
  };
  if (Array.isArray(e.stops) && Array.isArray(t.stops)) {
    const r = Vh(e.stops), s = Vh(t.stops);
    o.stops = t.stops.map((a) => {
      if (!Gr(a) || typeof a.offset != "number" || !s.has(a.offset)) return structuredClone(a);
      const i = r.get(a.offset);
      return { ...i ? pd(i, ["offset", "color", "alpha"]) : {}, ...structuredClone(a) };
    });
  }
  if (n && Gr(e.center)) {
    const r = pd(e.center, ["x", "y"]);
    Gr(t.center) ? o.center = { ...r, ...structuredClone(t.center) } : !Object.hasOwn(t, "center") && Object.keys(r).length && (o.center = { ...r, x: 0.5, y: 0.5 });
  }
  return o;
}
function ou(e) {
  return JSON.stringify(e.rows.map((t) => t.raw)) !== JSON.stringify(e.capture.runs);
}
function fP(e) {
  if (!ou(e)) return null;
  const t = e.rows.map((o) => structuredClone(o.raw)), n = { op: "update", id: e.capture.layer, runs: t };
  if (t.length && e.rows.every(Vi) && t.every(nu)) {
    const o = t.map((r) => r.text).join("");
    o !== e.capture.text && Object.assign(n, { text: o });
  }
  return n;
}
const hd = /* @__PURE__ */ new Set();
function pP(e) {
  Le();
  const [, t] = g.useState(0);
  g.useEffect(() => {
    const v = () => t((y) => y + 1);
    return hd.add(v), v(), () => {
      hd.delete(v);
    };
  }, []);
  const n = g.useRef(null), o = Sc(e.capture), r = e.drafts.get(o), s = e.disabled || !!r?.pending || !!r?.reconcile, a = () => {
    for (const v of hd) v();
  }, i = (v, y = !1) => requestAnimationFrame(() => {
    const x = n.current ?? [...document.querySelectorAll("[data-runs-editor]")].find((C) => C.dataset.runsIdentity === o), w = document.activeElement;
    y && w && w !== document.body && !x?.contains(w) || x?.querySelector(v)?.focus();
  }), c = (v) => {
    e.drafts.set(o, v), a();
  }, d = () => {
    c(mb(e.capture)), i("#runs-add");
  }, u = (v, y, x) => {
    if (!r || s) return;
    const w = r.rows[v];
    Vi(w) && (w.raw = dP(w.raw, y, x), r.error = "", c(r));
  };
  async function p() {
    if (!r || s || !ou(r)) return;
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
      x === "fontFamily" ? /* @__PURE__ */ l.jsx(w1, { host: e.fonts, label: M, value: String(k ? j : C), disabled: s || !k, onCommit: (L) => u(y, x, L) }) : x === "fontStyle" ? /* @__PURE__ */ l.jsx(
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
        Vi(v) ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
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
          /* @__PURE__ */ l.jsxs(lo, { cols: 2, spacing: "xs", children: [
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
            fb,
            {
              id: `run-${v.key}-paint`,
              label: `${f("properties.colour")}: ${y + 1}`,
              value: v.raw.color,
              disabled: s,
              onCommit: (x) => u(y, "color", uP(r.rows[y].raw.color, x))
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
          const v = tu(r.rows.length === 0 && r.capture.runs.length === 0 ? r.capture.text : "");
          r.rows.push(v), c(r), i(`[data-run-row="${v.key}"] textarea`);
        }, children: f("runs.add") }),
        /* @__PURE__ */ l.jsx(ee, { id: "runs-clear", size: "xs", variant: "light", disabled: s || !r.rows.length, onClick: () => {
          r.rows = [], c(r), i("#runs-add");
        }, children: f("runs.clear") }),
        r.rows.some((v) => !Vi(v)) && /* @__PURE__ */ l.jsx(ee, { id: "runs-replace", size: "xs", variant: "light", disabled: s, onClick: () => {
          const v = tu(r.capture.text);
          r.rows = [v], c(r), i(`[data-run-row="${v.key}"] textarea`);
        }, children: f("runs.replace") })
      ] }),
      r.error && /* @__PURE__ */ l.jsx(G, { id: "runs-error", role: "alert", tabIndex: -1, size: "xs", c: "red", children: r.error }),
      (r.error || r.capture.version !== e.capture.version) && /* @__PURE__ */ l.jsx(ee, { id: "runs-reload", size: "xs", variant: "light", disabled: r.pending, onClick: () => {
        h();
      }, children: f("runs.reload") }),
      /* @__PURE__ */ l.jsxs(we, { gap: "xs", children: [
        /* @__PURE__ */ l.jsx(ee, { id: "runs-apply", size: "xs", disabled: s || !ou(r), loading: r.pending, onClick: () => {
          p();
        }, children: f("runs.apply") }),
        /* @__PURE__ */ l.jsx(ee, { id: "runs-cancel", size: "xs", variant: "default", disabled: r.pending, onClick: () => {
          e.drafts.delete(o), a(), i("#runs-edit");
        }, children: f("runs.cancel") })
      ] })
    ] }) : /* @__PURE__ */ l.jsx(ee, { id: "runs-edit", size: "xs", variant: "light", disabled: e.disabled, onClick: d, children: f("runs.edit") })
  ] }) });
}
let hP = 0;
function mP(e, t) {
  return He(`text-runs-${++hP}`, e, /* @__PURE__ */ l.jsx(pP, { ...t }));
}
function gP({ assets: e, value: t, disabled: n = !1, onChange: o, onUpload: r }) {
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
      Wo,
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
      Wo,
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
        ac,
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
let vP = 0;
function yP(e, t) {
  return He(
    `canvas-image-${++vP}`,
    e,
    /* @__PURE__ */ l.jsx(gP, { ...t })
  );
}
const bP = [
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
function wP({ value: e, disabled: t, onChange: n }) {
  return Le(), /* @__PURE__ */ l.jsx(
    Qt.Group,
    {
      id: "canvas-anchor-group",
      name: "canvas-anchor",
      value: e,
      onChange: (o) => n(o),
      children: /* @__PURE__ */ l.jsx(lo, { cols: 3, className: "canvas-size-anchor-grid", children: bP.map((o) => /* @__PURE__ */ l.jsx(
        Qt,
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
function xP(e, t, n, o) {
  let r = (i, c) => {
  };
  function s() {
    const [i, c] = g.useState(t), [d, u] = g.useState(n);
    return g.useEffect(() => (r = (p, h) => {
      c(p), u(h);
    }, () => {
      r = () => {
      };
    }), []), /* @__PURE__ */ l.jsx(wP, { value: i, disabled: d, onChange: o });
  }
  const a = He("canvas-anchor-picker", e, /* @__PURE__ */ l.jsx(s, {}));
  return { setState: (i, c) => r(i, c), destroy: a };
}
function jP(e, t, n, o) {
  const r = o.altKey ? 0.1 : o.shiftKey ? 10 : 1, s = e + Math.trunc(t / 3) * (n.step ?? 1) * r;
  return Math.max(n.min ?? -1 / 0, Math.min(n.max ?? 1 / 0, Number(s.toFixed(6))));
}
function SP(e, t, n, o, r) {
  const s = n.value, a = n.valueAsNumber;
  if (!Number.isFinite(a) || n.disabled || e.button !== 0 || !e.isPrimary) return () => {
  };
  e.preventDefault();
  const i = new AbortController(), c = { signal: i.signal }, d = (h) => {
    i.signal.aborted || (i.abort(), delete t.dataset.scrubbing, t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), !h || !n.isConnected || n.disabled || n.valueAsNumber === a ? n.value = s : r(n.value));
  }, u = () => d(!1), p = (h) => {
    if (h.pointerId !== e.pointerId) return;
    const m = h.clientX - e.clientX;
    n.value = Math.abs(m) < 3 ? s : String(jP(a, m, o, h));
  };
  return t.dataset.scrubbing = "", t.setPointerCapture(e.pointerId), t.addEventListener("pointermove", p, c), t.addEventListener("pointerup", (h) => {
    h.pointerId === e.pointerId && (p(h), d(!0));
  }, c), t.addEventListener("lostpointercapture", u, c), t.addEventListener("pointercancel", u, c), window.addEventListener("blur", u, c), window.addEventListener("keydown", (h) => {
    h.key === "Escape" && (h.preventDefault(), h.stopImmediatePropagation(), u());
  }, { ...c, capture: !0 }), u;
}
const ns = (e) => typeof e == "function" ? e() : e;
function kP(e) {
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
      Wo,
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
        !r.current || !e.scrub || (s.current?.(), s.current = SP(u.nativeEvent, u.currentTarget, r.current, e.scrub, a));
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
function CP(e) {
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
let Rf = 0;
function EP(e) {
  Le();
  const [t, n] = g.useState(e.checked);
  return g.useEffect(() => {
    n(e.checked);
  }, [e.checked]), /* @__PURE__ */ l.jsx(
    Ln,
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
function sa(e, t) {
  return He(`inspector-checkbox-${++Rf}`, e, /* @__PURE__ */ l.jsx(EP, { ...t }));
}
function Wt(e, t) {
  return He(`inspector-field-${++Rf}`, e, /* @__PURE__ */ l.jsx(kP, { ...t }));
}
function bt(e, t) {
  return He(`inspector-button-${++Rf}`, e, /* @__PURE__ */ l.jsx(CP, { ...t }));
}
const Hh = {
  brightness: "brightness(1.45)",
  contrast: "contrast(2)",
  saturation: "saturate(0.1)",
  blur: "blur(2px)",
  dropShadow: "drop-shadow(3px 4px 2px #172033aa)",
  hueRotate: "hue-rotate(135deg)",
  invert: "invert(1)",
  grain: "none"
};
function qh({ blend: e = "normal", effect: t }) {
  return /* @__PURE__ */ l.jsxs("div", { "aria-hidden": "true", style: {
    width: "100%",
    height: 38,
    position: "relative",
    isolation: "isolate",
    borderRadius: 4,
    background: "linear-gradient(115deg,#273760 0%,#488bc5 52%,#c9e6d7 100%)",
    filter: t && t !== "dropShadow" ? Hh[t] : void 0
  }, children: [
    /* @__PURE__ */ l.jsx("div", { style: {
      position: "absolute",
      inset: "10% 18%",
      borderRadius: "100% 20% 85% 20%",
      background: "linear-gradient(135deg,#ffd25c,#dc3952)",
      mixBlendMode: e,
      filter: t === "dropShadow" ? Hh.dropShadow : void 0
    } }),
    t === "grain" && /* @__PURE__ */ l.jsx("div", { style: {
      position: "absolute",
      inset: 0,
      background: "radial-gradient(#fff9 15%, transparent 36%) 0 0/3px 3px, radial-gradient(#0008 12%, transparent 35%) 0 0/5px 5px"
    } })
  ] });
}
function NP(e) {
  Le();
  const [t, n] = g.useState(!1), o = f(e.kind === "blend" ? "blend.preview" : "effects.preview");
  return /* @__PURE__ */ l.jsxs(
    nn,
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
        /* @__PURE__ */ l.jsx(nn.Target, { children: /* @__PURE__ */ l.jsx(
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
        /* @__PURE__ */ l.jsx(nn.Dropdown, { "aria-label": o, children: /* @__PURE__ */ l.jsxs(Kn.Autosize, { mah: "min(25rem, 65dvh)", children: [
          e.kind === "effects" && /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", mb: "xs", children: f("effects.sampleHint") }),
          /* @__PURE__ */ l.jsx(lo, { cols: 3, spacing: 4, children: (e.kind === "blend" ? Om : ra).map((r) => {
            const s = e.kind === "blend" ? f(`blend.${r}`) : f(`effects.${r}`);
            return /* @__PURE__ */ l.jsx(
              Ut,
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
                  e.kind === "blend" ? /* @__PURE__ */ l.jsx(qh, { blend: r }) : /* @__PURE__ */ l.jsx(qh, { effect: r }),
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
let PP = 0;
function gb(e, t) {
  const n = document.createElement("div");
  return e.append(n), He(`appearance-${++PP}`, n, /* @__PURE__ */ l.jsx(NP, { ...t }));
}
function TP({ state: e, onClose: t }) {
  Le(), g.useEffect(() => {
    e.open && document.querySelector("#context-menu button[role=menuitem]:not(:disabled)")?.focus();
  }, [e.open, e.items]);
  const n = g.useRef(null);
  return g.useLayoutEffect(() => {
    const o = n.current;
    o && (o.style.top = `${Math.max(8, Math.min(e.y, window.innerHeight - o.offsetHeight - 8))}px`, o.style.left = `${Math.max(8, Math.min(e.x, window.innerWidth - o.offsetWidth - 8))}px`);
  }, [e]), /* @__PURE__ */ l.jsx(
    Ut,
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
      children: /* @__PURE__ */ l.jsx(he, { gap: 4, children: e.items.map((o, r) => o.kind === "separator" ? /* @__PURE__ */ l.jsx(sc, { role: "separator" }, `separator-${r}`) : /* @__PURE__ */ l.jsx(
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
function RP(e) {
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
    }), []), /* @__PURE__ */ l.jsx(TP, { state: a, onClose: () => o({ ...n, open: !1 }) });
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
const Mo = 200, vb = "assemblash-home-v1";
function IP() {
  try {
    const e = JSON.parse(localStorage.getItem(vb) ?? "null");
    return { sort: e?.sort === "name" ? "name" : "modified", templatesOnly: e?.templatesOnly === !0 };
  } catch {
    return { sort: "modified", templatesOnly: !1 };
  }
}
function If(e) {
  return JSON.stringify([e.projects, e.unreadable]);
}
class MP {
  state = {
    visible: !1,
    ...IP(),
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
    const n = t?.projects.some((o) => Ed(o) === null);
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
        localStorage.setItem(vb, JSON.stringify({ sort: n, templatesOnly: o }));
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
      const d = c ? t : await Vl(r.trim(), i + 1, {
        sort: s,
        templatesOnly: a,
        signal: o.signal
      });
      if (o.signal.aborted) return;
      const u = If(d), p = d.projects.length > i;
      if (u === this.key && p === this.state.more && this.state.list?.projects.length === Math.min(i, d.projects.length)) {
        (this.state.loading || this.state.error) && this.update({ loading: !1, error: null });
        return;
      }
      this.key = u;
      const h = d.projects.length > 0 ? d.projects.some((m) => Ed(m) === null) : this.state.legacy;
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
class yb {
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
        const o = tl(t.source, n.signal).then((r) => {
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
const dt = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" });
function AP(e) {
  return e ? e.consent === null ? f("home.ask") : e.consent === "off" ? f("home.off") : e.latest ? e.newer ? f("home.newer", { version: e.latest }) : f("home.current") : f("home.unchecked") : f("home.unavailable");
}
function LP({ host: e, first: t }) {
  Le();
  const { agents: n, update: o, fontCount: r, defaultPack: s } = qx(), a = (i) => i === null ? f("home.unavailable") : le(i);
  return /* @__PURE__ */ l.jsxs("aside", { className: "home-workspace", "aria-labelledby": "home-workspace-title", children: [
    /* @__PURE__ */ l.jsx("h2", { id: "home-workspace-title", children: f("home.workspace") }),
    /* @__PURE__ */ l.jsxs("dl", { children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsxs("dt", { children: [
          dt("robot"),
          f("home.agents")
        ] }),
        /* @__PURE__ */ l.jsx("dd", { id: "home-agents", children: a(n) })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsxs("dt", { children: [
          dt("text-aa"),
          f("home.families")
        ] }),
        /* @__PURE__ */ l.jsx("dd", { id: "home-fonts", children: a(r) })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsxs("dt", { children: [
          dt("arrows-clockwise"),
          f("home.updates")
        ] }),
        /* @__PURE__ */ l.jsx("dd", { id: "home-updates", children: AP(o) })
      ] })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-connect", children: [
      t && /* @__PURE__ */ l.jsx("p", { children: f("home.mcpHelp") }),
      /* @__PURE__ */ l.jsx(ee, { id: "home-copy", type: "button", variant: "default", leftSection: dt("copy"), onClick: e.copyConfig, children: f("home.copy") }),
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
            leftSection: dt("download-simple"),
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
function $P({ host: e }) {
  return /* @__PURE__ */ l.jsxs("section", { className: "home-start", "aria-labelledby": "home-start-title", children: [
    /* @__PURE__ */ l.jsx("h2", { id: "home-start-title", children: f("home.quickStart") }),
    /* @__PURE__ */ l.jsx("div", { className: "home-presets", children: T1.map(({ id: t, preset: n, label: o }) => /* @__PURE__ */ l.jsxs(
      Hn,
      {
        type: "button",
        className: "home-preset",
        "data-preset": t,
        onClick: () => e.create(n),
        children: [
          /* @__PURE__ */ l.jsx("span", { className: "home-format", "aria-hidden": "true", children: n ? /* @__PURE__ */ l.jsx("span", { style: { aspectRatio: `${n.width} / ${n.height}` } }) : dt("sliders-horizontal") }),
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
const DP = g.memo(function({ project: t, host: n, thumbnails: o, date: r, disambiguate: s }) {
  Le();
  const { id: a, width: i, height: c, layers: d, modifiedMs: u, version: p, documentId: h } = t, m = t.name || a, v = u == null ? null : new Date(u), y = s && m !== a ? `${m} (${a})` : m, x = g.useRef(null), [w, C] = g.useState(!1), [j, k] = g.useState(!1);
  g.useEffect(() => {
    w && k(!0);
  }, [w]);
  const [E, M] = g.useState(!1), L = f("home.actions", { name: y }), R = Ed(t);
  g.useLayoutEffect(() => {
    if (x.current && R) return o.watch(x.current, a, R);
  }, [o, R, a, h, p, u, i, c]);
  const $ = () => n.duplicate(a, t.name ?? null), T = () => n.export(a), B = () => n.open(a), z = () => n.remove(a, t.name ?? null), F = /* @__PURE__ */ l.jsx(
    Tn,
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
      children: dt("dots-three")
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
        /* @__PURE__ */ l.jsxs(Hn, { type: "button", className: "home-open", title: y, "aria-label": f("home.open", { name: y }), onClick: B, children: [
          /* @__PURE__ */ l.jsxs("span", { className: "home-preview", children: [
            dt("image-square"),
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
        E && /* @__PURE__ */ l.jsx("div", { className: "home-quick", children: /* @__PURE__ */ l.jsx(Tn.Group, { "aria-label": L, children: [
          ["open", "folder-open", f("projects.openLabel"), B],
          ["duplicate", "copy", f("home.duplicate"), $],
          ["export", "export", f("export.openButton"), T],
          ["delete", "trash", f("common.delete"), z]
        ].map(([D, H, _, I]) => /* @__PURE__ */ l.jsx(
          Tn,
          {
            "data-home-quick": D,
            type: "button",
            tabIndex: -1,
            title: _,
            "aria-label": _,
            variant: "default",
            size: 32,
            onClick: I,
            children: dt(H)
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
            leftSection: dt("copy"),
            children: f("home.useTemplate")
          }
        ),
        /* @__PURE__ */ l.jsx("div", { className: "home-actions", children: w ? /* @__PURE__ */ l.jsxs(Qn, { position: "bottom-end", shadow: "md", opened: j, onChange: k, withinPortal: !0, returnFocus: !0, children: [
          /* @__PURE__ */ l.jsx(Qn.Target, { children: F }),
          /* @__PURE__ */ l.jsxs(Qn.Dropdown, { children: [
            /* @__PURE__ */ l.jsx(Qn.Item, { "data-home-action": "open", leftSection: dt("folder-open"), onClick: B, children: f("projects.openLabel") }),
            /* @__PURE__ */ l.jsx(Qn.Item, { "data-home-action": "duplicate", leftSection: dt("copy"), onClick: $, children: f("home.duplicate") }),
            /* @__PURE__ */ l.jsx(Qn.Item, { "data-home-action": "rename", leftSection: dt("pencil-simple"), onClick: () => n.rename(a, t.name ?? null), children: f("projects.rename") }),
            /* @__PURE__ */ l.jsx(Qn.Item, { "data-home-action": "export", leftSection: dt("export"), onClick: T, children: f("export.openButton") }),
            /* @__PURE__ */ l.jsx(Qn.Divider, {}),
            /* @__PURE__ */ l.jsx(Qn.Item, { "data-home-action": "delete", leftSection: dt("trash"), color: "red", onClick: z, children: f("common.delete") })
          ] })
        ] }) : F })
      ]
    }
  );
});
function OP({ model: e, host: t, thumbnails: n, root: o }) {
  Le();
  const r = g.useSyncExternalStore(e.subscribe, e.snapshot), { visible: s, query: a, sort: i, templatesOnly: c, list: d, more: u, loading: p, error: h, legacy: m } = r, v = g.useRef(!0), y = qo(), x = g.useMemo(() => new Intl.DateTimeFormat(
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
        /* @__PURE__ */ l.jsx(D1, {}),
        /* @__PURE__ */ l.jsx(
          ee,
          {
            id: "empty-create",
            type: "button",
            className: "button button-primary",
            variant: "filled",
            leftSection: dt("plus"),
            onClick: () => t.create(null),
            children: f("editor.createProject")
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ l.jsx($P, { host: t }),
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
              leftSection: dt("magnifying-glass"),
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
                leftSection: dt(c ? "check" : "squares-four"),
                onClick: () => e.setQuery({ templatesOnly: !c }),
                children: f("home.filter")
              }
            ),
            /* @__PURE__ */ l.jsx(
              Wo,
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
          dt(k ? "magnifying-glass" : "folder-open"),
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
            dt("warning-circle"),
            /* @__PURE__ */ l.jsx("strong", { children: E }),
            /* @__PURE__ */ l.jsx("span", { children: f("projects.unreadable") }),
            /* @__PURE__ */ l.jsx("small", { children: M })
          ] }, E)),
          d?.projects.map((E) => /* @__PURE__ */ l.jsx(
            DP,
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
      /* @__PURE__ */ l.jsx(LP, { host: t, first: j })
    ] })
  ] });
}
function zP(e) {
  He("studio-home", e.root, /* @__PURE__ */ l.jsx(OP, { ...e }));
}
function Uh(e, t, n) {
  let o = -1, r = -1;
  for (const s of e) {
    if (s.y >= n) break;
    s.y + s.height <= t || (o < 0 && (o = s.index), r = s.index);
  }
  return o < 0 ? null : { first: o, last: r };
}
function FP(e, t) {
  if (!e.length) return null;
  const n = t.y, o = t.y + t.height, r = Uh(e, n, o), s = (p) => {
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
  const i = e.length - 1, c = e.findIndex((p) => p.y >= o), d = r ? { first: Math.max(0, r.first - 1), last: Math.min(i, r.last + 1) } : c < 0 ? { first: i, last: i } : { first: Math.max(0, c - 1), last: c }, u = Uh(e, n - t.height, o + t.height) ?? d;
  return {
    visible: a,
    near: d,
    mounted: { first: Math.min(d.first, u.first), last: Math.max(d.last, u.last) }
  };
}
function bb(e, t, n) {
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
function _P(e) {
  const { view: t, window: n, density: o } = e, r = e.zoom * o, s = t.y + t.height / 2, a = ({ slot: u }) => Math.max(0, u.y - s, s - u.y - u.height), i = (u, p) => p !== null && u.index >= p.first && u.index <= p.last, c = [...e.pages].sort((u, p) => a(u) - a(p) || u.slot.index - p.slot.index), d = [[], [], [], []];
  for (const u of c) {
    const { slot: p, shown: h } = u, m = i(p, n.visible);
    if (!m && !i(p, n.near)) continue;
    const v = Ny(u, r), y = { pageId: u.pageId, scale: v, region: null, idle: !m && !e.moving }, x = h.current && h.scale !== null;
    if (e.moving) {
      h.scale === null && d[m ? 0 : 3].push(y);
      continue;
    }
    if (!m) {
      (!x || h.scale !== v) && d[3].push(y);
      continue;
    }
    if (x || d[0].push(y), e.regions && Py(v, r)) {
      const w = bb(u, p, t), C = w && Ry(u, w, r, Math.round(e.margin * o));
      w && C && !h.sharp(C, w) && d[1].push({ pageId: u.pageId, scale: C.scale, region: C, idle: !1 });
    }
    x && h.scale !== v && d[h.scale < v ? 1 : 2].push(y);
  }
  return d.flat();
}
const BP = 2;
class VP {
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
      if (t.idle ? this.running.size > 0 || !this.quiet() : this.running.size >= BP) break;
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
const va = [500, 1e3, 2e3, 4e3, 8e3], HP = 100;
class qP {
  failures = /* @__PURE__ */ new Map();
  /** Records a failed request. Returns the time of the next try, or null for none. */
  failed(t, n, o, r) {
    const s = (this.failures.get(t)?.count ?? 0) + 1;
    this.failures.delete(t), this.failures.set(t, { page: n, count: s, at: o + (va[s - 1] ?? 0), final: r });
    for (const a of this.failures.keys()) {
      if (this.failures.size <= HP) break;
      this.failures.delete(a);
    }
    return this.next(t);
  }
  /** When a request can be sent: 0 for one that has not failed, null for never. */
  next(t) {
    const n = this.failures.get(t);
    return n ? n.final || n.count > va.length ? null : n.at : 0;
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
const UP = 64 * 1024 * 1024;
class WP {
  entries = /* @__PURE__ */ new Map();
  pages = /* @__PURE__ */ new Map();
  limit;
  createUrl;
  revokeUrl;
  total = 0;
  names = 0;
  constructor(t = {}) {
    this.limit = t.limit ?? UP, this.createUrl = t.createUrl ?? ((n) => URL.createObjectURL(n)), this.revokeUrl = t.revokeUrl ?? ((n) => URL.revokeObjectURL(n));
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
const KP = 132, GP = 96;
function xi(e, t, n, o) {
  const r = document.createElement("button");
  r.type = "button", r.className = `page-stack-button ${e}`;
  const s = document.createElement("i");
  return s.className = `ph ${t}`, s.setAttribute("aria-hidden", "true"), r.append(s), o && r.append(o), r.addEventListener("click", (a) => {
    a.stopPropagation(), n();
  }), r;
}
function Ks(e, t) {
  e.title !== t && (e.title = t, e.setAttribute("aria-label", t));
}
function ji(e, t, n, o, r) {
  e.style.left = `${t}px`, e.style.top = `${n}px`, o !== void 0 && (e.style.width = `${o}px`), r !== void 0 && (e.style.height = `${r}px`);
}
class En {
  constructor(t, n) {
    this.root = t, this.host = n, this.queue = new VP({
      quiet: () => !n.loading() && this.viewNow?.moving === !1,
      onIdle: () => this.drawState()
    }), this.add = xi("page-add-below", "ph-plus", () => n.addAt(this.layoutNow?.stack.slots.length ?? 0), " ");
  }
  root;
  host;
  store = new WP();
  queue;
  mounted = /* @__PURE__ */ new Map();
  add;
  layoutNow = null;
  viewNow = null;
  retries = new qP();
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
    Ks(this.add, this.host.text("addTitle", 0));
    const r = this.host.text("add", 0);
    this.add.lastChild.textContent !== r && (this.add.lastChild.textContent = r);
    const s = t.stack.slots[t.stack.slots.length - 1], a = Math.max(140, s?.width ?? t.width);
    ji(this.add, (t.width - a) / 2, t.stack.addY, a);
  }
  /**
   * States the pages that a project has now. With `listed` they are its page
   * list: each other page of the project is gone and gives its pictures back.
   */
  note(t, n, o, r) {
    const s = /* @__PURE__ */ new Set();
    for (const i of n) {
      const c = En.key(t, i.pageId);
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
    const r = FP(o, t.rect);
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
      d && !c.inView && this.retries.seen(En.key(n.project, c.pageId)), c.inView = d;
    }
    (i || [...this.mounted.values()].some((c) => this.hasActions(c) && !c.actions.parentElement)) && this.order(), this.request(n, t, r);
  }
  /** The stored pixels of a page as it is now, or newer than its page list: the URL and the scale, or null. */
  held(t, n, o) {
    const r = En.key(t, n), s = this.store.best(r, o), a = this.store.content(r);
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
    return t.name === null || t.slot.width >= KP;
  }
  mount(t, n) {
    const { pageId: o } = t, r = () => this.mounted.get(o)?.slot.index ?? t.index, s = n.stack.slots.length, a = o === n.active;
    let i = null;
    s > 1 && (i = document.createElement("div"), i.className = a ? "page-name active" : "page-name");
    const c = document.createElement("div");
    c.className = "page-actions";
    const d = xi("page-duplicate", "ph-copy", () => this.host.duplicate(o)), u = xi("page-add-after", "ph-plus", () => this.host.addAt(r() + 1));
    c.append(d, u);
    const p = t.index < s - 1 ? xi("page-insert", "ph-plus", () => this.host.addAt(r() + 1)) : null;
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
      t.name.textContent !== a && (t.name.textContent = a), ji(t.name, n.x, r);
    }
    this.hasActions(t) || t.actions.remove(), Ks(t.duplicate, this.host.text("duplicate", s)), Ks(t.addAfter, this.host.text("addAfter", s)), t.actions.style.top = `${r}px`, t.actions.style.right = `${o.width - n.x - n.width}px`, t.insert && (Ks(t.insert, this.host.text("insert", s)), ji(t.insert, o.width / 2 - 12, n.y + n.height + 8)), t.ghost && (Ks(t.ghost, this.host.text("show", s)), ji(t.ghost, n.x, n.y, n.width, n.height));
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
      const h = En.key(r, u.pageId);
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
          sharp: (y, x) => v(u.region) && Math.abs(u.region.scale - y.scale) <= y.scale * 1e-9 && Iy(u.region.region, x, p, 0.5 / y.scale)
        }
      }), u.region && !n.moving && !bb(p, u.slot, n.rect) && this.dropRegion(u);
    }
    const i = _P({
      pages: s,
      window: o,
      view: n.rect,
      zoom: n.zoom,
      density: n.density,
      moving: n.moving,
      regions: this.host.regions(),
      margin: GP
    }), c = [], d = Date.now();
    for (const u of i) {
      const p = a.get(u.pageId), h = En.key(r, u.pageId), m = this.store.content(h);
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
    o?.ghost && this.viewNow && this.layoutNow && n === En.key(this.layoutNow.project, t) && this.showStored(o, n, this.viewNow);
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
const YP = {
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
}, XP = {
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
function JP({ title: e, initiallyOpen: t, bodyElement: n }) {
  Le();
  const o = `section-${e}`, [r, s] = g.useState(() => {
    const c = Js(o);
    return c === "open" || c !== "closed" && t ? e : null;
  }), a = YP[e], i = a ? f(a) : e;
  return /* @__PURE__ */ l.jsx(
    _e,
    {
      value: r,
      onChange: (c) => {
        s(c), Rs(o, c ? "open" : "closed");
      },
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "dock-accordion",
      classNames: { item: "dock-section", control: "dock-section-control", panel: "dock-section-panel", content: "dock-section-content" },
      children: /* @__PURE__ */ l.jsxs(_e.Item, { value: e, children: [
        /* @__PURE__ */ l.jsx(_e.Control, { children: /* @__PURE__ */ l.jsxs(we, { gap: "xs", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsx("span", { className: "dock-section-icon", children: /* @__PURE__ */ l.jsx("i", { className: `ph ${XP[e] ?? "ph-sliders-horizontal"}`, "aria-hidden": "true" }) }),
          /* @__PURE__ */ l.jsx(G, { component: "span", className: "dock-section-heading", children: i })
        ] }) }),
        /* @__PURE__ */ l.jsx(_e.Panel, { children: /* @__PURE__ */ l.jsx("div", { ref: (c) => {
          c && n.parentElement !== c && c.append(n);
        } }) })
      ] })
    }
  );
}
let ZP = 0;
function QP(e, t, n) {
  const o = document.createElement("div");
  o.className = "dock-section-host", e.append(o);
  const r = document.createElement("div");
  r.className = "dock-section-body";
  const s = `inspector-section-${++ZP}`, a = He(
    s,
    o,
    /* @__PURE__ */ l.jsx(JP, { title: t, initiallyOpen: n, bodyElement: r })
  );
  return {
    body: r,
    destroy() {
      a(), o.remove();
    }
  };
}
const eT = Dl().catch((e) => ({ error: e })), tT = zm().catch(() => null), nT = Ux();
function Mf(e) {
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
let b = Mf(null);
function Af(e) {
  return {
    state: Mf(e),
    layerQuery: "",
    historySnapshot: null,
    activeDock: "layers",
    templateDraft: null,
    canvasDrafts: /* @__PURE__ */ new Map(),
    thumbnailRevision: 0
  };
}
const ce = new SN(), Ct = new P1(), ms = /* @__PURE__ */ new Map(), co = [];
let ru = 0;
Ct.onSettled = (e) => {
  !e.ok && !e.superseded && ru++, co.push({
    label: e.label,
    ok: e.ok,
    superseded: e.superseded,
    at: performance.now() - e.waitedMs,
    waitedMs: e.waitedMs,
    ranMs: e.ranMs,
    previewSettledAt: null
  }), co.length > 50 && co.shift(), Sb();
};
function su(e, t) {
  Zx(e, t);
}
let au = !1, ya = !1, wb = 0, xb = 0;
function jb() {
  ya = !0, xb = wb;
}
let Si = null;
Ct.onActiveChange = (e, t) => {
  e && !au && (ya = !1, t || (Si = Nd() === "error" ? Pd() : null)), au = e, !t && (e ? (ya || Wx("info"), su("ph-circle-notch", "save.working")) : Nd() !== "error" && (Si !== null && Pd() === Si && ge(""), Si = null, su("ph-check-circle", "save.allChangesSaved")));
};
function oT() {
  for (let e = co.length - 1; e >= 0; e--) {
    const t = co[e];
    if (t && t.previewSettledAt === null) {
      t.previewSettledAt = performance.now();
      break;
    }
  }
  Sb();
}
const rT = new URLSearchParams(window.location.search).has("perf");
window.__assemblashPerf = co;
function Sb() {
  if (!rT) return;
  let e = document.getElementById("assemblash-perf");
  e || (e = document.createElement("div"), e.id = "assemblash-perf", e.setAttribute(
    "style",
    "position:fixed;bottom:8px;left:8px;z-index:9999;font:11px/1.5 ui-monospace,monospace;background:rgba(0,0,0,.82);color:#eee;padding:6px 9px;border-radius:6px;pointer-events:none;white-space:pre"
  ), document.body.append(e));
  const t = co[co.length - 1], n = t && t.previewSettledAt !== null ? `${Math.round(t.previewSettledAt - t.at)}ms` : "…";
  e.textContent = t ? `${t.label}: waited ${t.waitedMs}ms, ran ${t.ranMs ?? "–"}ms, settled ${n}
queue ${Ct.size}, records ${co.length}` : "no interactions yet";
}
const Lf = "#3366cc";
function sT(e) {
  return typeof e == "string" ? e : null;
}
const kb = "#111111", Cb = 2, aT = ["rect", "ellipse"];
function iT(e) {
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
function Kh(e) {
  if (e.type !== "image") return null;
  const t = e.crop;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t, o = n.x, r = n.y, s = n.width, a = n.height;
    if (typeof o == "number" && typeof r == "number" && typeof s == "number" && typeof a == "number")
      return { x: o, y: r, width: s, height: a };
  }
  return null;
}
function lT(e) {
  return e.type !== "image" && e.type !== "svg" ? null : (b.document?.assets ?? []).find((t) => t.id === e.asset) ?? null;
}
let Zt = null, $f = 0, Rt = null, ir = [], In = null, ba = null;
function Z(e) {
  const t = document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Gh(e) {
  const t = document.createElement("span");
  return t.dataset.i18n = e, t.textContent = f(e), t;
}
const wt = fN(), lr = KN(Z("command-palette-root"));
let wa = "", Pn = null, gs = "layers", Vr = null;
const cT = tP(Z("structure-panel"), {
  document: null,
  selectedIds: [],
  query: wa,
  history: Pn,
  dock: gs
}, {
  setQuery(e) {
    wa = e, _t();
  },
  select(e, t) {
    b.selection = t ? b.selection.includes(e) ? b.selection.filter((n) => n !== e) : [...b.selection, e] : [e], _t(), mt(), rt(), window.matchMedia("(max-width: 720px)").matches && Ff()?.type !== "text" && Gn(!1);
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
    yo("rename", [e]);
  },
  rename(e, t) {
    bo(Yt.get("rename") ?? null, () => {
      ye("rename layer", { op: "rename", id: e, name: t || void 0 });
    });
  },
  dragStarts() {
    const e = b.document;
    Vr = e && yo("drag", ze(Pe(e)).map(({ layer: t }) => t.id));
  },
  dragEnds() {
    Vr && un.delete(Vr), Vr = null;
  },
  reorder(e, t, n) {
    const o = Vr;
    if (Vr = null, !o) return;
    un.delete(o);
    const r = { ...o, ids: [e, t], seen: new Map([e, t].map((a) => [a, o.seen.get(a) ?? ""])), checked: null }, s = n.at === "root" ? { at: "root", index: n.index } : { at: "in", parent: n.parent, index: n.index };
    bo(r, () => {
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
    Jo(e);
  },
  contextMenu(e, t, n) {
    mt(), rt(), Ta(t, n);
  }
});
function Eb() {
  return S.canvas.dataset.view !== "moving" && S.canvas.dataset.view !== "loading" && !b.drag && !Rt && !b.editingText && !S.overlay.querySelector(".selection-marquee");
}
C0(Eb);
E0(() => Ct.active);
const Kt = RP(Z("context-menu-root")), S = {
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
}, vs = s1(
  (e) => e instanceof Element ? e.closest("[data-selection-action]") : null,
  KT,
  () => {
    Pc(), _t();
  }
), yl = r1(Z("selection-tools-root"), S.stageViewport, Os, vs);
Kx(
  S.statusChromeRoot,
  (e) => {
    $b(e);
  },
  (e) => {
    Fm(Ab, e), qm(null);
  }
);
Gx(Z("agents-indicator-root"));
const Xo = NN({
  openProject: (e) => Ll(e),
  search: () => {
    Ue("search", async () => {
      await Fc(void 0, !0);
    }, "read");
  },
  openPageSet: (e) => {
    sn(), Ue("open page set", () => hR(e), "read");
  },
  openChanged: (e) => {
    const t = S.projectMenu.parentElement, n = S.projectMenu.contains(document.activeElement);
    t.toggleAttribute("data-open", e), S.projectAdd.setAttribute("aria-expanded", String(e)), !e && n && S.projectAdd.focus();
  }
}, document.querySelector(".project-combobox"));
S.projectAdd.addEventListener("click", () => Xo.setOpen());
S.projectMenu.addEventListener("keydown", (e) => {
  e.key !== "Escape" || !S.projectMenu.parentElement.hasAttribute("data-open") || (e.preventDefault(), e.stopPropagation(), Xo.setOpen(!1), S.projectAdd.focus());
});
S.projectMenu.addEventListener("focusout", (e) => {
  if (!S.projectMenu.parentElement.hasAttribute("data-open")) return;
  const t = e.relatedTarget;
  !(t instanceof Node) || S.projectMenu.contains(t) || S.projectAdd.contains(t) || Xo.setOpen(!1);
});
const dT = z1(), ro = tN(), Nb = aN(), Df = Q1({
  target() {
    if (ro.isOpen()) return null;
    const e = st();
    return e && { target: e, page: qb(e) };
  },
  apply: Vf,
  waits(e) {
    Dt?.form.isConnected && Dt.keep();
    const t = ce.active?.record.canvasDrafts.get(e.document)?.texts ?? {};
    return Object.keys(t).some((n) => !n.startsWith("bleed."));
  },
  canvas: S.canvas
});
function Wa(e, t, n, o) {
  dT.request(e, t, n, o);
}
function ge(e, t = "info") {
  Yx(e, t);
}
const $o = { families: [], faces: [] };
let Hi = null;
const To = /* @__PURE__ */ new Map();
let Yh = "";
async function Ue(e, t, n = "write", o) {
  await Ct.enqueue({
    label: e,
    coalesceKey: null,
    background: n === "background",
    reads: n !== "write",
    edits: o,
    run: async () => {
      const r = st();
      try {
        await t();
      } catch (s) {
        const a = s instanceof Ma;
        throw r && Xe(r) && (a || s instanceof Ce && s.code === "versionConflict") && await Et().then(() => {
          a && (s.pageRead = !0);
        }, () => {
        }), s;
      }
    },
    onError: (r) => Ft(e, r)
  });
}
function st() {
  return b.project && b.document ? { project: b.project, document: b.document.id } : null;
}
function Xe(e) {
  return b.project === e.project && b.document?.id === e.document;
}
function ot(e) {
  const t = nt.get(e.project);
  return t ? f0(t, e.document) : Er(e.project) === e.document ? e.document : null;
}
function Pb(e) {
  if (b.project !== e) throw new Ce("editNotSent", "edit not sent", null);
}
function uT(e) {
  if (Pb(e.project), b.document && Xe(e)) return b.document;
  throw new Ce("editNotSentPage", "edit not sent", null);
}
function gr(e, t, n = st(), o) {
  return n ? Za(e, ks(n, []), t, { done: o }) : Promise.resolve(!1);
}
const fT = {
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
  const t = xc(e);
  if (t) return t;
  const n = fT[e.code];
  return n ? f(n) : `${e.message} (${e.code})`;
}
function Tb(e) {
  return f(e.pageRead ? "errors.connectionCut" : "errors.connectionCutUnknown");
}
function Ft(e, t) {
  jb(), su("ph-warning-circle", "save.needsAttention"), ge(Rb(t), "error");
}
class Of extends Error {
}
function Rb(e) {
  return e instanceof Of ? e.message : e instanceof Ce ? Ls(e) : e instanceof op ? f("fonts.noneInstalled") : e instanceof Ru ? ul(e) : e instanceof Ma ? Tb(e) : f("errors.unexpected", { message: String(e) });
}
Z("add-template-section").append(Z("templates-mantine-mount"));
const go = IN({
  project: () => b.project,
  document: () => b.document,
  say: ge,
  guard: Ir,
  refresh: () => Et()
}), Mn = new MP(), aa = new yb(S.canvasEmpty), ys = N1({
  project: () => b.project,
  document: () => b.document,
  say: ge,
  guard: Ue,
  refresh: () => Et(),
  fontsChanged: (e) => {
    Qx(e.families.length);
    const t = JSON.stringify(e);
    Hi !== null && Hi !== t && (aa.invalidate(), ur.invalidate()), Hi = t, $o.families = [...e.families], $o.faces = [...e.faces], rt();
  }
}, Z("fonts-mantine-mount")), pT = ys.reload().catch(() => {
  Hi = "";
}), _n = JE({
  project: () => b.project,
  document: () => b.document,
  pageSet: () => {
    const e = ce.active?.group;
    return e ? { set: e.set, count: e.count } : null;
  },
  say: ge,
  // An export writes a file and does not change the project.
  guard: (e, t) => Ue(e, t, "read"),
  async settled() {
    await Ct.outcome("review", async () => {
    }, { background: !0, reads: !0 });
  },
  show: $R
}), Ib = I1({
  create: async (e, t, n, o) => {
    let r = !1;
    return await Ue("create", async () => {
      sp() && (await n0(e, t, n, o, e), r = !0, await Gw(e) && ge(f("projects.created", { id: e })));
    }), r;
  }
}), iu = nE({ say: ge });
zP({
  root: S.canvasEmpty,
  model: Mn,
  thumbnails: aa,
  host: {
    create: (e) => Ib.open(e),
    open: Ll,
    duplicate: ap,
    rename: Xw,
    remove: Jw,
    export: (e) => {
      Ue("export project", async () => {
        await oi(e), ce.active?.id === e && b.project === e && b.document && _n.open();
      }, "read");
    },
    fonts: () => {
      Ue("fonts", () => jr(), "read");
    },
    agents: () => {
      iu.open();
    },
    copyConfig: () => {
      iu.copyConfig();
    }
  }
});
S.agents.addEventListener("click", () => {
  wt.isOpen() && wt.close();
}, { capture: !0 });
const Mb = "assemblash-follow-v1";
function xa() {
  return Vm(Mb) !== "off";
}
function hT(e = "settings-agents") {
  S.settingFollow.checked = xa();
  const t = qo(), n = t === "pseudo" ? "en" : t;
  S.settingLanguage.value = n, wt.open(e, { follow: xa(), language: n });
}
S.settings.addEventListener("click", () => hT());
S.settingLanguage.value = qo();
S.settingLanguage.addEventListener("change", () => {
  mj(S.settingLanguage.value);
});
uj(() => {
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
  e && (S.canvasImage.alt = f("canvas.previewAlt", { name: e })), b.document && (S.version.textContent = le(Me(b.document)), $u(
    `${le(Math.round(b.document.canvas.width))} × ${le(Math.round(b.document.canvas.height))}`
  ), Ns());
});
S.settingFollow.addEventListener("change", () => {
  Fm(Mb, S.settingFollow.checked ? "on" : "off"), S.settingFollow.checked && io(!0);
});
S.settingsFontsOpen.addEventListener("click", () => {
  wt.close(), Ue("fonts", () => jr(!0), "read");
});
const Ab = "assemblash-update-banner-v1";
async function Lb() {
  let e;
  try {
    e = await $m();
  } catch {
    return;
  }
  zf(e);
}
function zf(e) {
  Fn.status(e), s0(e), S.settingUpdateCheck.checked = e.consent === "notify", a0(e.consent === null);
  const t = Vm(Ab), n = e.newer && !!e.latest && t !== e.latest;
  qm(n && e.latest ? {
    version: e.latest,
    text: f("updates.versionAvailable", { latest: e.latest, current: e.current }),
    notesUrl: e.notesUrl ?? null
  } : null);
}
async function $b(e) {
  try {
    const t = await e0(e);
    zf(t), ge(t.consent === "notify" ? f("updates.checkOn") : f("updates.checkOff"));
  } catch (t) {
    Ft(f("updates.saveChoiceFailed"), t), Lb();
  }
}
S.settingUpdateCheck.addEventListener("change", () => {
  $b(S.settingUpdateCheck.checked ? "notify" : "off");
});
S.settingsForm.addEventListener("submit", (e) => {
  e.submitter?.value === "cancel" && wt.close();
});
function An() {
  return Vo?.ids ?? b.selection;
}
function Ff() {
  if (!b.document || An().length !== 1) return null;
  const e = An()[0];
  return ze(Pe(b.document)).find(({ layer: t }) => t.id === e)?.layer ?? null;
}
function xt() {
  if (!b.document) return [];
  const e = new Set(An());
  return ze(Pe(b.document)).map(({ layer: t }) => t).filter((t) => e.has(t.id));
}
function bs(e, t = !1) {
  const n = el(e);
  if (n && (!t || e.protected || e.readOnly)) return n;
  if (!b.document) return null;
  const o = ze(Pe(b.document));
  let r = o.find((s) => s.layer.id === e.id)?.parent;
  for (; r; ) {
    const s = o.find((i) => i.layer.id === r);
    if (!s) break;
    const a = el(s.layer);
    if (a) return a;
    r = s.parent;
  }
  return null;
}
function kt(e) {
  return bs(e) === null;
}
function lu() {
  if (!b.document || b.selection.length === 0) return !1;
  const e = ze(Pe(b.document)), t = new Set(b.selection);
  return b.selection.every((n) => {
    const o = e.find((s) => s.layer.id === n);
    if (!o || !kt(o.layer) || !Kf(e, o.parent) || o.layer.transform.width <= 0 || o.layer.transform.height <= 0) return !1;
    let r = o.parent;
    for (; r; ) {
      if (t.has(r)) return !1;
      r = e.find((s) => s.layer.id === r)?.parent ?? null;
    }
    return !0;
  });
}
function mT(e, t) {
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
      i(), Ta(o.x, o.y), navigator.vibrate?.(20);
    }, 550));
  });
}
let Xh = null, cu;
const Db = "assemblash-pan-hint-v1";
function gT() {
  try {
    return window.sessionStorage.getItem(Db) !== null;
  } catch {
    return !1;
  }
}
function vT() {
  window.clearTimeout(cu), S.canvasHints.hidden = !0;
  try {
    window.sessionStorage.setItem(Db, "panned");
  } catch {
  }
}
function yT() {
  !b.project || Xh === b.project || gT() || (Xh = b.project, S.canvasHints.hidden = !1, window.clearTimeout(cu), cu = window.setTimeout(() => {
    S.canvasHints.hidden = !0;
  }, 5e3));
}
let qi = 0;
async function Et(e = null, t = !1) {
  const n = b.project;
  if (!n) return;
  const o = ++qi, r = await kc(n, e);
  if (o !== qi || b.project !== n) return;
  const s = await (t ? Da : Fu)(n, r);
  o !== qi || b.project !== n || wT(n, s);
}
const nt = /* @__PURE__ */ new Map(), Gt = /* @__PURE__ */ new Map();
N0({
  wrote(e, t) {
    Gt.get(e)?.wrote(t), ro.close(e);
  },
  took: (e, t, n, o) => Gt.get(e)?.took(t, n, o),
  lostWrite: (e, t) => Gt.get(e)?.lostWrite(t),
  looksFor: (e) => Gt.get(e)?.looksFor() ?? [],
  lostStep: (e, t, n) => Gt.get(e)?.lost(t, n)
});
const Ob = new i0();
let ja = !1;
function ki(e, t) {
  return JSON.stringify(e?.pages.map((n) => n.pageId === t ? [n.pageId] : [n.pageId, n.width, n.height, n.revision ?? n.version]) ?? null);
}
async function kc(e, t = null) {
  const n = Ob.start(e);
  let o;
  try {
    o = await kd(e, !Gt.has(e));
  } catch (u) {
    throw n(!1), u;
  }
  const r = e === b.project ? b.document?.id ?? null : null, s = ki(nt.get(e), r), a = ki(nt.get(e), null);
  n(!0) && (nt.set(e, o), o?.allSteps && !Gt.has(e) && Gt.set(e, new l0(o, o.allSteps)), Au(e, o?.root ?? null), o && r && zt.note(e, o.pages, r, !0));
  const i = nt.get(e) ?? null, c = t !== null && i?.pages.some((u) => u.pageId === t), d = c0(i, c ? t : Er(e) ?? Lu(e));
  return e === b.project && (r && Oa(e, ot({ project: e, document: r })), wl(), bl(), r && !S.canvas.hidden && !Mt && ki(i, r) !== s && Ns(), ki(i, null) !== a && _n.changed(e)), d;
}
function $s(e, t = 0) {
  kc(e).then((n) => {
    e !== b.project || !b.document || (n !== Er(e) ? Ue("follow pages", () => Et(), "background") : ri && bT(e, b.document.id));
  }).catch((n) => {
    t === 0 && Ft("pages", n);
    const o = hr(n) ? void 0 : va[t];
    o !== void 0 && window.setTimeout(() => {
      e === b.project && $s(e, t + 1);
    }, o);
  });
}
let Jh = null;
function bT(e, t) {
  const n = nt.get(e)?.pages.find((r) => r.pageId === t)?.revision, o = `${e}
${t}
${n}`;
  n === void 0 || Jh === o || (Jh = o, io(!1, { project: e, documentId: t }));
}
function ia() {
  zt.doubt(), b.project && nt.get(b.project) && $s(b.project);
}
function _f(e) {
  _n.close(e), zt.forget(e), nt.delete(e), Gt.delete(e), ro.close(e), Ob.release(e), Au(e, null), Oa(e, null);
}
function wT(e, t) {
  b.document && b.document.id !== t.id && (jT(t.id), Dt?.keep(), b.drag && Pa(b.drag), b.drag = null, b.selection = [], on());
  const n = ot({ project: e, document: t.id });
  Oa(e, n), Lu(e) !== n && Hl(e, n), Mr(t, !0), wl();
}
const Ui = /* @__PURE__ */ new Set();
function bl() {
  if (!b.project) return;
  const e = nt.get(b.project), t = document.activeElement, n = (o) => [...Ui].some((r) => r.project === b.project && r.direction === o);
  if (e ? (Xr(S.undo, e.canUndo || n("redo")), Xr(S.redo, e.canRedo || n("undo"))) : Pn && (Xr(S.undo, Pn.position !== 0), Xr(S.redo, Pn.position < Pn.head)), t && (t === S.undo || t === S.redo) && t.disabled) {
    const o = S.undo.parentElement;
    o.tabIndex = -1, o.addEventListener("blur", () => o.removeAttribute("tabindex"), { once: !0 }), o.focus({ preventScroll: !0 });
  }
}
function Xr(e, t) {
  e.disabled = !t, e.toggleAttribute("data-disabled", !t);
}
function xT(e, t) {
  const n = nt.get(e) ?? null;
  nt.set(t, n);
  const o = Gt.get(e);
  o && Gt.set(t, o), Au(t, n?.root ?? null), Oa(t, Er(e)), Hl(t, Lu(e));
}
function _o() {
  const e = b.project ? nt.get(b.project) : null;
  return e ? e.pages.map((t) => t.pageId) : b.document ? [b.document.id] : [];
}
function vr() {
  return b.project ? Er(b.project) ?? nt.get(b.project)?.root ?? b.document?.id ?? null : null;
}
function wl() {
  const e = b.project ? nt.get(b.project) ?? null : null, t = b.project ? Er(b.project) : null;
  u0({
    index: P0(e, t),
    count: e ? Math.max(e.pages.length, 1) : 1,
    busy: ja,
    open: !!(b.project && b.document)
  });
}
function Cc() {
  const e = b.project ? nt.get(b.project) : null, t = b.document;
  return e?.pages.some((n) => n.pageId === t?.id) ? e.pages : t ? [{ pageId: t.id, width: t.canvas.width, height: t.canvas.height, version: Me(t) }] : [];
}
function zb(e) {
  if (!b.document) return { left: 0, right: 0, top: 0, bottom: 0 };
  const t = window.devicePixelRatio || 1, { extents: n } = zu(Cc(), b.document.id, e, e.scale, t), o = (r) => Math.ceil(r * t - 1e-6) / t;
  return { left: o(n.side), right: o(n.side), top: o(n.top), bottom: o(n.bottom) };
}
function Fb(e, t) {
  return { left: e.left + t.left, right: e.right + t.right, top: e.top + t.top, bottom: e.bottom + t.bottom };
}
function jT(e) {
  const t = vr();
  if (!b.document || !t || t === e || S.canvas.hidden) return;
  if (Un(), Qa(), b.zoom === null || !b.pan || !cr) {
    b.pan = null;
    return;
  }
  const n = zu(Cc(), t, cr, cr.scale, window.devicePixelRatio || 1).slots.find((o) => o.pageId === e);
  n && (b.pan = { x: b.pan.x + n.x, y: b.pan.y + n.y });
}
const zt = new En(S.pageStack, {
  fetch: (e, t, n, o, r) => _m(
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
    Ir("show page", () => Ec(e), !1);
  },
  duplicate: (e) => {
    ja || Gb(e);
  },
  addAt: (e) => {
    ja || Kb(e > 0 ? _o()[e - 1] ?? null : null);
  },
  regions: () => ws,
  loading: () => Ga.pendingKey !== null || oo.pendingKey !== null
});
function _b(e) {
  const t = b.document;
  if (!b.project || !t) {
    zt.layout(null);
    return;
  }
  const n = Cc(), o = zu(n, t.id, e, e.scale, window.devicePixelRatio || 1), r = n === nt.get(b.project)?.pages, s = kr().bleed ? (S0(t.canvas)?.top ?? 0) * e.scale : 0, a = s >= 4 && s <= 36 ? s : 0;
  zt.layout({ project: b.project, pages: n, listed: r, active: t.id, stack: o, width: e.width, labelRise: a });
}
function Ds(e = Mt !== null || Bo !== 0) {
  if (!b.document || S.canvas.hidden || !so) return;
  const t = Mt, n = t ? t.zoom / t.from : 1, o = t ? {
    x: (t.view.left - t.left - t.x) / n,
    y: (t.view.top - t.top - t.y) / n,
    width: t.view.width / n,
    height: t.view.height / n
  } : { x: so.left - yr.x, y: so.top - yr.y, width: fu.width, height: fu.height };
  Bb.draw(b.document.canvas, {
    x: -o.x * n,
    y: -o.y * n,
    scale: jl * n,
    width: o.width * n,
    height: o.height * n
  }), zt.look({ rect: o, zoom: jl * n, density: window.devicePixelRatio || 1, moving: e }), vo.viewChanged(), b.drag?.moved && Cs(b.drag);
}
const Bb = new Xx(Z("rulers"), Z("page-marks"));
function Vb() {
  S.workspace.classList.toggle("show-rulers", kr().rulers);
}
Vb();
Mm(() => {
  Vb(), cr && _b(cr), Ds(), Sa();
});
let du = null, sr = null;
const Do = document.createElement("div");
Do.id = "guide-readout";
Do.setAttribute("aria-hidden", "true");
Do.hidden = !0;
document.body.append(Do);
function Bf(e) {
  return sr && Xe(sr.target) ? { ...e.canvas, guides: sr.list } : e.canvas;
}
function Hb(e, t) {
  return document.elementsFromPoint(e, t).find((n) => n instanceof HTMLElement && n.matches(".layer-hitbox, #overlay")) ?? null;
}
const vo = new DN({
  target: st,
  isShown: (e) => Xe(e) && !S.canvas.hidden,
  page(e) {
    const t = S.canvas.getBoundingClientRect();
    if (!b.document || t.width === 0) return null;
    const { width: n, height: o } = b.document.canvas;
    return e === "vertical" ? { from: t.left, scale: t.width / n, size: n } : { from: t.top, scale: t.height / o, size: o };
  },
  overRuler(e, t, n) {
    if (!kr().rulers) return !1;
    const o = Z("rulers").getBoundingClientRect();
    return e === "vertical" ? t < o.left + kp : n < o.top + kp;
  },
  capture(e, t) {
    try {
      t ? S.canvas.setPointerCapture(e) : S.canvas.hasPointerCapture(e) && S.canvas.releasePointerCapture(e);
    } catch {
    }
  },
  draw(e) {
    du = e, Sa();
  },
  commit(e, t) {
    const n = Vf(e, t);
    n && Ft("edit guides", n);
  },
  click(e) {
    const t = Hb(e.clientX, e.clientY);
    if (t?.matches(".layer-hitbox")) {
      const { clientX: n, clientY: o, shiftKey: r, ctrlKey: s, metaKey: a } = e;
      t.dispatchEvent(new PointerEvent("pointerdown", { bubbles: !0, cancelable: !0, clientX: n, clientY: o, shiftKey: r, ctrlKey: s, metaKey: a }));
    } else b.selection.length && !e.shiftKey && !e.ctrlKey && !e.metaKey && (b.selection = [], _t(), rt(), mt());
  }
});
function Vf(e, t) {
  if (b.document && Xe(t))
    try {
      const o = T0(e, Bf(b.document));
      sr = { target: t, list: o };
    } catch (o) {
      if (o instanceof Ru) return o;
      throw o;
    }
  const n = sr;
  return (e.kind === "add" || e.kind === "layout") && !kr().guides && Bl("guides"), Sa(), ye("edit guides", (o) => d0(e, o.canvas), void 0, t).finally(() => {
    sr === n && (sr = null, Sa());
  }), null;
}
function qb({ project: e, document: t }) {
  return `${e}:${t}`;
}
function Sa() {
  S.overlay.querySelectorAll(".guide-grip").forEach((c) => c.remove());
  const e = b.document, t = st();
  if (Do.hidden = !du, !e || !t) return Wd(null);
  const n = Bf(e), o = Aa(n), r = du, s = r?.guide ? o.filter((c) => JSON.stringify(c) !== JSON.stringify(r.guide)) : o;
  Bb.drawGuides(n, s, r && r.position !== null ? { axis: r.axis, position: r.position } : null), r && (Do.textContent = r.position !== null ? f("guides.readout", { position: le(r.position) }) : f(r.guide ? "guides.releaseRemoves" : "guides.releaseCancels"), Do.style.left = `${r.pointer.x + 14}px`, Do.style.top = `${r.pointer.y + 14}px`);
  const { rulers: a, guides: i } = kr();
  if (a && i) {
    const c = S.overlay.querySelector(".handle-box");
    for (const d of s.filter((u) => La(n, u))) {
      const u = document.createElement("div");
      u.className = `guide-grip guide-grip-${d.axis}`, u.dataset.position = String(d.position), u.style.setProperty("--at", Jm(n, d)), u.append(document.createElement("span")), u.addEventListener("pointerdown", (p) => vo.begin(p, d.axis, d));
      for (const p of ["dblclick", "contextmenu"])
        u.addEventListener(p, (h) => {
          if (!(h instanceof MouseEvent)) return;
          h.preventDefault(), h.stopPropagation();
          const { clientX: m, clientY: v } = h;
          Hb(m, v)?.dispatchEvent(new MouseEvent(p, { bubbles: !0, cancelable: !0, clientX: m, clientY: v }));
        });
      S.overlay.insertBefore(u, c);
    }
  }
  Wd({ page: qb(t), canvas: n });
}
Z("rulers").addEventListener("pointerdown", (e) => {
  const t = e.target instanceof Element ? e.target.closest(".ruler") : null;
  t && vo.begin(e, t.classList.contains("ruler-top") ? "horizontal" : "vertical", null);
});
async function Ir(e, t, n = !0, o = !1) {
  const r = b.project;
  r && await Ue(e, async () => {
    Pb(r), await t(r);
  }, n ? "write" : "read", o ? r : void 0);
}
const ka = /* @__PURE__ */ new Set();
function Ub(e, t, n) {
  for (const o of ka)
    o.project === e && o.pages.join() === t.join() && (o.pages = n);
}
function Wb() {
  return b.project ? { project: b.project, pages: _o() } : null;
}
let $t = null, xl = null;
function Ka(e, t, n = Wb()) {
  if (n) {
    if (ka.add(n), n.project !== b.project) return Ft(e, new Ce("editNotSent", "edit not sent", null));
    Ir(e, async (o) => {
      try {
        const r = t(n.pages, o);
        if (!r) return;
        ja = !0, wl();
        const s = n.pages, a = await t0(o, await r.change, s);
        Ub(o, s, a.pages), await Et(r.show(a)), ge(r.message(a));
      } finally {
        ka.delete(n), ja = !1, wl();
      }
    }, !0, !0);
  }
}
function Kb(e) {
  Ka("add page", (t) => ({
    change: { action: "insert", at: e === null ? 0 : t.indexOf(e) + 1 },
    show: (n) => n.pageIds[0] ?? null,
    message: (n) => f("pages.added", { index: Yb(n, n.pageIds[0]) })
  }));
}
function Gb(e, t) {
  Ka("duplicate page", () => ({
    change: { action: "duplicate", pageId: e },
    show: (n) => n.pageIds[0] ?? null,
    message: (n) => f("pages.duplicated", { index: Yb(n, n.pageIds[0]) })
  }), t);
}
async function Ec(e) {
  if (!b.project) return;
  await Et(e, !0);
  const n = _o();
  ge(f("pages.shown", { index: n.indexOf(vr() ?? "") + 1, count: n.length }));
}
function Yb(e, t) {
  return t ? e.pages.indexOf(t) + 1 : 0;
}
const uo = document.createElement("input");
uo.type = "file";
uo.multiple = !0;
uo.accept = "image/png,image/jpeg,image/webp,image/gif";
uo.hidden = !0;
document.body.append(uo);
uo.addEventListener("change", () => {
  const e = [...uo.files ?? []];
  uo.value = "";
  const t = xl ?? $t;
  if (xl = null, !e.length || !t) return;
  const { page: n, basis: o } = t;
  Ka("add images as pages", (r, s) => ({
    change: (async () => {
      const a = [];
      for (const i of e) a.push((await Iu(s, ot({ project: s, document: n }), i)).asset.id);
      return { action: "insertImages", assets: a, at: r.indexOf(n) + 1 };
    })(),
    show: (a) => a.pageIds[0] ?? null,
    message: (a) => Be("pages.imagesAdded", a.pageIds.length)
  }), o);
});
R0({
  previous: () => Qh(-1),
  next: () => Qh(1),
  // These name the page that the person saw, also when the action waits.
  add: () => Kb(vr()),
  menuOpens: () => {
    $t && ($t !== xl && ka.delete($t.basis), $t.content && un.delete($t.content));
    const e = vr(), t = Wb(), n = Lr(st());
    $t = e && t ? { page: e, basis: t, content: n } : null, t && ka.add(t), n && un.add(n);
  },
  duplicate: () => {
    $t && Gb($t.page, $t.basis);
  },
  addImages: () => {
    xl = $t, uo.click();
  },
  moveUp: () => Zh(-1),
  moveDown: () => Zh(1),
  remove: () => {
    $t && ST($t);
  }
});
function ST({ page: e, basis: t, content: n }) {
  const o = n && { ...n, seen: new Map(n.seen) };
  o && un.add(o), Ka("remove page", (r, s) => {
    o && un.delete(o);
    const a = r.indexOf(e), i = nt.get(s);
    if (!i || a < 0) throw new Ce("pageListChanged", "the page is not in the list", null);
    if (!window.confirm(f("pages.removeConfirm", { index: a + 1 }))) return null;
    const c = e === vr() ? Z0(i, e) : null, d = o && !o.broken ? o.seen.get("page") : void 0;
    if (!d) throw new Ce("versionConflict", "the page is not known", null);
    return { change: (async () => (await Q0([1, 17, 7]), { action: "removeUnchanged", pageId: e, expectedRevision: d }))(), show: () => c, message: () => f("pages.removed") };
  }, t);
}
function Zh(e) {
  if (!$t) return;
  const { page: t, basis: n } = $t;
  Ka("move page", (o) => {
    const r = o.indexOf(t), s = r + e;
    return r < 0 || s < 0 || s >= o.length ? null : { change: { action: "move", pageId: t, to: s }, show: () => t, message: () => f("pages.moved", { index: s + 1 }) };
  }, n);
}
function Qh(e) {
  Ir("show page", async () => {
    const t = _o()[_o().indexOf(vr() ?? "") + e];
    t && await Ec(t);
  }, !1);
}
function Mr(e, t = !1) {
  b.document && e.id !== b.document.id && (br(), Il?.());
  const n = Jr !== null && Me(e) === Jr.version && (Jr.revision ?? ht(e)) === ht(e), o = document.activeElement, r = Ca.held() !== null && o instanceof Element && o.matches("button, summary, input[type=checkbox], input[type=radio]");
  let s = sw(e);
  if (!(s && n) && !r && b.selection.length && o instanceof HTMLElement && ha(o, Ea())) {
    const h = Je === o && Nc(o);
    o.blur(), s && (s = { ...s, waits: !1, all: s.all || h });
  }
  n && cw(Jr.from, At(e)), e !== em && (em = e, Vn += 1, Qm());
  const a = b.document;
  b.document = e, Gf(e), vo.pageChanged(), lb(e);
  const i = a !== e && (!a || Me(a) !== Me(e) || JSON.stringify(a) !== JSON.stringify(e));
  b.project && nt.get(b.project)?.pages.find((h) => h.pageId === e.id)?.revision === void 0 && zt.store.note(En.key(b.project, e.id), { version: Me(e) }, i && a?.id === e.id), ce.active && i && (ce.active.record.thumbnailRevision++, gn()), Wm(b.project, e);
  const c = new Set(ze(Pe(e)).map(({ layer: h }) => h.id));
  b.selection.every((h) => c.has(h)) || (b.selection = b.selection.filter((h) => c.has(h))), S.version.textContent = le(Me(e)), S.canvasEmpty.hidden = !0, S.canvas.hidden = !1, S.canvasControlsRoot.hidden = !1, wu && (wu = !1, Go(!0, !1)), yT(), $u(
    `${le(Math.round(e.canvas.width))} × ${le(Math.round(e.canvas.height))}`
  ), b.slots = e.slots ?? [];
  const { drag: d } = b;
  (In !== null || d && i) && Me(e) !== In && (on(), d && (d.previewActive = !1, d.adoptedDelta = void 0));
  const u = `${b.project ?? ""}
${e.canvas.width}
${e.canvas.height}`, p = u !== pu;
  pu = u, NT(e), Ns(), qf(), p ? wo() : Uf(), _t(), mt(), yw(), Dt?.form.isConnected && !b.selection.length && Dt.target.project === b.project && Dt.target.document === e.id ? Dt.follow(e) : rt(s), Xb(t);
}
function Xb(e = !1) {
  !e && b.project && nt.get(b.project) && $s(b.project), kT().catch((t) => Ft("presets", t)), UT().catch((t) => Ft("history", t));
}
let uu = 0;
async function kT() {
  if (!b.project) return;
  const e = ++uu, t = await g0(b.project);
  e === uu && (b.presets = t);
}
const CT = 110, Jb = 96, ET = 96;
let Mt = null, fo = 0, Bo = 0, jl = 1, yr = { x: 0, y: 0 }, Hf = null, fu = { width: 0, height: 0 }, cr = null, so = null, pu = null;
function Nn() {
  S.canvas.dataset.view = Mt !== null || Bo !== 0 ? "moving" : Ga.pendingKey !== null || oo.pendingKey !== null ? "loading" : "settled";
}
function Zb() {
  Nn(), zt.pump();
}
const Ga = new Ey({ onIdle: Zb }), oo = new Ey({ onIdle: Zb });
let Gs = 0, Sl = null, Vn = 0, em = null, ws = !1, tm = null, ta = null, po = null, dr = null, Wi = null;
async function Qb() {
  await Promise.all([Ga.idle(), oo.idle(), zt.idle()]);
}
function NT(e) {
  if (!b.project) return;
  const t = En.key(b.project, e.id);
  if (Wi === t) return;
  const n = Wi !== null;
  if (Wi = t, !n) return;
  xs(), kl(null), po = null;
  const o = zt.held(b.project, e.id, Ar());
  o && (kl(o.url), po = { project: b.project, revision: Vn, scale: o.scale });
}
function kl(e) {
  const t = S.canvasImage.src;
  e === null ? S.canvasImage.removeAttribute("src") : S.canvasImage.src = e, t.startsWith("blob:") && t !== e && !zt.store.owns(t) && URL.revokeObjectURL(t);
}
function qf(e = 0) {
  if (!b.project || !b.document) return;
  const t = b.project, n = Me(b.document), o = Vn, r = Ar(), s = Cc().length > 1 ? En.key(t, b.document.id) : null, a = s === null ? null : zt.store.content(s);
  Sl = r, Gs += 1;
  const i = Gs;
  Ga.request(`${t}
${n}
${r}
${Gs}`, async (c) => {
    let d;
    try {
      d = await _m(pr(t, n, r, { encode: "fast" }), c);
    } catch (v) {
      if (c.aborted || Km(v)) return;
      e === 0 && Ft("preview", v);
      const y = hr(v) ? void 0 : va[e];
      if (y === void 0) {
        Gs === i && !hr(v) && (Sl = null);
        return;
      }
      window.setTimeout(() => {
        Gs === i && b.project === t && Vn === o && qf(e + 1);
      }, y);
      return;
    }
    const u = b.document;
    if (c.aborted || b.project !== t || !u || Vn !== o)
      return;
    const { blob: p, revision: h } = d, m = s !== null && a !== null ? zt.store.answered(s, a, h) : null;
    kl((s !== null && m !== null ? zt.store.put(s, m, r, p) : null) ?? URL.createObjectURL(p)), po = { project: t, revision: o, scale: r }, !b.drag && (In === null || n >= In) && on(), S.canvasImage.dataset.previewName = u.name ?? t, S.canvasImage.alt = f("canvas.previewAlt", { name: u.name ?? t }), dr && !tw() && xs(), nw(), oT();
  }), Nn();
}
function PT() {
  !b.document || Ar() === Sl || qf();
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
function Ya(e = Os()) {
  if (!b.document) return 1;
  const t = Math.max(1, S.stageViewport.clientWidth - e.left - e.right), n = Math.max(1, S.stageViewport.clientHeight - e.top - e.bottom);
  return Math.min(
    t / b.document.canvas.width,
    n / b.document.canvas.height,
    1
  );
}
function Xa() {
  return b.zoom ?? Ya();
}
function Ar() {
  if (!b.document) return 1;
  const e = Math.max(1, window.devicePixelRatio || 1);
  return Ny(b.document.canvas, Xa() * e);
}
function ew() {
  return jl * (window.devicePixelRatio || 1);
}
function tw() {
  return !ws || !b.document || S.canvas.hidden ? !1 : Py(Ar(), ew());
}
function xs() {
  const e = dr;
  dr = null, e && (e.image.remove(), URL.revokeObjectURL(e.url));
}
function nw() {
  const e = dr;
  if (!e) return;
  const t = b.document !== null && e.project === b.project && e.revision === Vn, n = po !== null && po.project === e.project && po.revision === e.revision;
  e.image.hidden = !(t || n);
}
function nm() {
  ws && (ws = !1, console.warn("the engine does not render preview regions; the editor shows the whole-canvas preview only"), xs());
}
function Uf() {
  if (!b.project || !b.document || S.canvas.hidden || !tw()) {
    oo.cancel();
    const u = b.document ? Ar() : 0;
    (!ws || !b.document || S.canvas.hidden || po !== null && po.scale >= u) && xs(), Nn();
    return;
  }
  const e = b.project, t = { width: b.document.canvas.width, height: b.document.canvas.height }, n = Me(b.document), o = Vn, r = window.devicePixelRatio || 1, s = ew(), a = Ty(t, Qf(S.canvas), wr()), i = a && Ry(t, a, s, Math.round(ET * r));
  if (!a || !i) {
    oo.cancel(), xs(), Nn();
    return;
  }
  const c = dr;
  if (c && c.project === e && c.revision === o && Math.abs(c.region.scale - i.scale) <= i.scale * 1e-9 && Iy(c.region, a, t, 0.5 / i.scale)) {
    oo.cancel(), Nn();
    return;
  }
  const d = [e, o, i.scale, i.x, i.y, i.w, i.h].join(`
`);
  if (d === tm) {
    oo.cancel(), Nn();
    return;
  }
  oo.request(d, async (u) => {
    let p;
    try {
      const w = await _l(
        pr(e, n, i.scale, { region: i, encode: "fast" }),
        u
      ), C = h1(new Uint8Array(await w.slice(0, 24).arrayBuffer()));
      if (C && !gh(C, i.pixels)) {
        nm();
        return;
      }
      p = URL.createObjectURL(w);
    } catch (w) {
      if (u.aborted || Km(w)) return;
      w instanceof Ce && w.code === "previewTooLarge" ? tm = d : hr(w) ? Ft("preview", w) : TT(d, w);
      return;
    }
    const h = document.createElement("img");
    h.id = "canvas-region", h.alt = "", h.draggable = !1, h.src = p;
    const m = await h.decode().then(() => !0, () => !1), v = u.aborted || b.project !== e || !b.document || Vn !== o, y = m && gh({ width: h.naturalWidth, height: h.naturalHeight }, i.pixels);
    if (m && !y && nm(), v || !y) {
      URL.revokeObjectURL(p);
      return;
    }
    h.style.left = `${i.x / t.width * 100}%`, h.style.top = `${i.y / t.height * 100}%`, h.style.width = `${i.w / t.width * 100}%`, h.style.height = `${i.h / t.height * 100}%`, h.dataset.version = String(n), h.dataset.scale = String(i.scale), h.dataset.region = [i.x, i.y, i.w, i.h].join(",");
    const x = dr;
    dr = { project: e, revision: o, region: i, url: p, image: h }, ta = null, nw(), S.canvasImage.after(h), x && (x.image.remove(), URL.revokeObjectURL(x.url));
  }), Nn();
}
function TT(e, t) {
  const n = { key: e, count: ta?.key === e ? ta.count + 1 : 1 };
  n.count === 1 && Ft("preview", t);
  const o = va[n.count - 1];
  ta = o === void 0 ? null : n, o !== void 0 && window.setTimeout(() => {
    ta === n && Bo === 0 && Uf();
  }, o);
}
function RT() {
  b.document && Ty(b.document.canvas, Qf(S.canvas), wr()) && PT(), Uf();
}
function _t() {
  cT.setSnapshot({
    document: b.document,
    selectedIds: b.selection,
    pressed: vs.held(),
    query: wa,
    history: Pn,
    dock: gs,
    thumbnails: IT()
  });
}
let om = null, rm = null;
function IT() {
  return b.project !== om && (om = b.project, I0(b.project)), !b.project || !b.document || (b.document !== rm && (rm = b.document, Qm()), ze(Pe(b.document)).length > M0) ? null : {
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
function Kf(e, t) {
  let n = t;
  for (; n; ) {
    const o = e.find((r) => r.layer.id === n);
    if (!o || o.layer.transform.flipHorizontal || o.layer.transform.flipVertical) return null;
    n = o.parent;
  }
  return Wf(e, t);
}
function mt() {
  yl.reposition();
  for (const c of [...S.overlay.children])
    (!b.editingText || !c.matches(".inline-text-editor, .inline-text-warning")) && c.remove();
  if (Sa(), !b.document) return;
  const { width: e, height: t } = b.document.canvas, n = ze(Pe(b.document)), o = n.flatMap(({ layer: c, parent: d }) => {
    const u = Kf(n, d);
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
      u.shiftKey || u.ctrlKey || u.metaKey ? b.selection = b.selection.includes(c.layer.id) ? b.selection.filter((p) => p !== c.layer.id) : [...b.selection, c.layer.id] : b.selection.includes(c.layer.id) || (b.selection = [c.layer.id]), _t(), rt(), mt();
    }), d.addEventListener("dblclick", (u) => {
      u.stopPropagation(), xr(c.layer.id);
    }), d.addEventListener("contextmenu", (u) => {
      u.preventDefault(), b.selection.includes(c.layer.id) || (b.selection = [c.layer.id]), _t(), rt(), mt(), Ta(u.clientX, u.clientY);
    }), mT(d), S.overlay.append(d);
  }
  const r = o.filter(({ layer: c }) => b.selection.includes(c.id));
  if (r.length === 0) return;
  Xf(r.map(({ layer: c }) => c.id));
  const s = r.length === 1 ? {
    x: r[0].x,
    y: r[0].y,
    width: r[0].width,
    height: r[0].height
  } : jc(r.map((c) => ({
    x: c.x,
    y: c.y,
    width: c.width,
    height: c.height,
    rotation: c.layer.transform.rotation ?? 0
  }))), a = document.createElement("div");
  if (a.className = "handle-box", a.style.left = `${s.x / e * 100}%`, a.style.top = `${s.y / t * 100}%`, a.style.width = `${s.width / e * 100}%`, a.style.height = `${s.height / t * 100}%`, a.style.transformOrigin = "center", r.length === 1 && (a.style.transform = `rotate(${r[0]?.layer.transform.rotation ?? 0}deg)`), a.dataset.ids = b.selection.join(","), a.addEventListener("contextmenu", (c) => {
    c.preventDefault(), c.stopPropagation(), Ta(c.clientX, c.clientY);
  }), r.every(({ layer: c }) => kt(c))) {
    a.addEventListener("pointerdown", (d) => yd(d, r, "move")), a.addEventListener("dblclick", (d) => {
      d.stopPropagation();
      const u = r.length === 1 && r[0]?.layer.type === "text" ? r[0].layer : null;
      u && xr(u.id);
    }), lu() || (a.title = f("canvas.resizeUnavailable"));
    for (const d of lu() ? ["nw", "n", "ne", "e", "se", "s", "sw", "w"] : []) {
      const u = document.createElement("button");
      u.type = "button", u.className = `resize-handle handle-${d}`, u.dataset.handle = d, u.dataset.resizeHandle = d, u.setAttribute("aria-label", f("canvas.resizeHandle", { handle: d })), u.title = f("canvas.resizeHelp"), u.setAttribute("aria-description", u.title), u.dataset.i18nAttr = "title:canvas.resizeHelp;aria-description:canvas.resizeHelp", u.addEventListener("pointerdown", (p) => {
        p.stopPropagation(), yd(p, r, "resize", d);
      }), a.append(u);
    }
    const c = document.createElement("button");
    c.type = "button", c.className = "rotation-handle", c.setAttribute("aria-label", f("canvas.rotateSelection")), c.dataset.i18nAttr = "aria-label:canvas.rotateSelection", c.innerHTML = '<i class="ph ph-arrow-clockwise" aria-hidden="true"></i>', c.addEventListener("pointerdown", (d) => {
      d.stopPropagation(), yd(d, r, "rotate");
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
let Dt = null, Ci = null;
const MT = {
  dimension: "canvas.invalidDimension",
  inset: "canvas.invalidInset",
  side: "canvas.emptySide"
}, Ei = {
  margins: { label: "canvas.margins", hint: "canvas.marginsHint", clear: "canvas.clearMargins" },
  bleed: { label: "canvas.bleed", hint: "canvas.bleedHint", clear: "canvas.clearBleed" }
};
function AT(e) {
  const t = st();
  if (!b.document || !t) return;
  let n = b.document.canvas, o = b.document.assets ?? [];
  const r = ce.active?.record.canvasDrafts;
  let s = yN(r?.get(t.document), n);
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
    ...Wr.map((P) => `<fieldset class="canvas-insets" id="canvas-${P}" aria-describedby="canvas-${P}-hint"><legend data-i18n="${Ei[P].label}"></legend><p id="canvas-${P}-hint" class="hint" data-i18n="${Ei[P].hint}"></p><div id="canvas-${P}-linked-mount"></div><div class="property-grid">${Cn.map((O) => `<div class="field" id="canvas-${P}-${O}-mount"></div>`).join("")}</div><div id="canvas-${P}-clear-mount"></div></fieldset>`),
    '<p id="canvas-overtaken" class="hint" role="status" hidden></p>',
    '<p id="canvas-error" class="control-error" role="alert" hidden></p>',
    '<div class="canvas-actions"><div id="canvas-reset-mount"></div><div id="canvas-apply-mount"></div></div>'
  ].join("");
  for (const P of a.querySelectorAll(".canvas-insets [data-i18n]"))
    P.textContent = f(P.dataset.i18n);
  const i = (P) => a.querySelector(`#${P}`), c = (P) => {
    let O = P();
    return Ee.push(() => O()), () => sl(() => {
      O(), O = P();
    });
  }, d = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
  let p = null, h = null;
  const m = (P, O) => {
    P.disabled = !O, O ? P.removeAttribute("data-disabled") : P.setAttribute("data-disabled", "true");
  }, v = (P) => P === "width" ? f("canvas.widthPx") : P === "height" ? f("canvas.heightPx") : f(`canvas.side.${P.split(".")[1]}`);
  for (const P of pl) {
    const O = `canvas-${P.replace(".", "-")}`;
    Ee.push(Wt(i(`${O}-mount`), {
      id: O,
      label: () => v(P),
      value: ps(s, n, P),
      type: "number",
      step: "any",
      ...P.includes(".") ? {} : { min: 0 },
      onMount(q) {
        if (d.get(P) === q) return;
        const A = q;
        d.set(P, A), u.set(A, P), D();
      },
      onCommit: () => {
      }
    }));
  }
  const y = { margins: bi(s, n, "margins"), bleed: bi(s, n, "bleed") }, x = {}, w = Object.fromEntries(Wr.map((P) => [P, c(() => sa(i(`canvas-${P}-linked-mount`), {
    id: `canvas-${P}-linked`,
    label: () => f("canvas.sidesLinked"),
    checked: y[P],
    onChange(O) {
      if (y[P] = O, !O || bi(s, n, P)) return;
      const q = Cn.filter((U) => !s.texts[`${P}.${U}`]?.bad), A = [x[P], ...q].find((U) => U && q.includes(U));
      if (!A) return;
      const V = ps(s, n, `${P}.${A}`);
      for (const U of Cn) C(`${P}.${U}`, V);
      H();
    }
  }))]));
  for (const P of Wr)
    Ee.push(bt(i(`canvas-${P}-clear-mount`), {
      id: `canvas-${P}-clear`,
      label: () => f(Ei[P].clear),
      variant: "subtle",
      onClick() {
        for (const O of Cn) C(`${P}.${O}`, "");
        H();
      }
    }));
  function C(P, O) {
    const q = d.get(P);
    q && (q.value = O), Ph(s, n, P, O, !1);
  }
  let j = "#ffffff", k = !1;
  const E = () => {
    j = s.background?.color ?? n.background ?? "#ffffff", k = s.background?.transparent ?? n.background == null;
  };
  E();
  const M = c(() => pb(i("canvas-background-paint"), {
    id: "canvas-background",
    label: f("common.background"),
    value: j,
    disabled: !1,
    badText: s.badColor,
    onBadText(P) {
      P === void 0 ? delete s.badColor : s.badColor = P, D();
    },
    onCommit(P) {
      j = P, k && (k = !1, L()), Xd(s, n, j, k), D();
    }
  })), L = c(() => sa(i("canvas-transparent-mount"), {
    id: "canvas-transparent",
    label: () => f("canvas.transparentBackground"),
    checked: k,
    onChange(P) {
      k = P, P && s.badColor !== void 0 && (delete s.badColor, M()), Xd(s, n, j, k), D();
    }
  }));
  let R = n.backgroundImage ?? null;
  const $ = c(() => yP(i("canvas-background-image-mount"), {
    assets: o,
    value: R,
    onChange(P) {
      R = P, ye(P ? "set canvas background image" : "clear canvas background image", P ? { op: "updateCanvas", backgroundImage: P } : { op: "updateCanvas", clearBackgroundImage: !0 }, void 0, t);
    },
    onUpload(P) {
      const O = R?.fit ?? "fill";
      gr("upload canvas background image", async (q, A) => {
        const { asset: V, revision: U } = await Bw(q, A, P);
        return Cr(q.project, ot(q), { op: "updateCanvas", backgroundImage: { asset: V.id, fit: O } }, Me(A), !1, U);
      }, t);
    }
  })), T = xP(i("canvas-size-anchor-grid"), s.anchor ?? "top-left", !0, (P) => {
    s.anchor = P, D();
  });
  Ee.push(T.destroy);
  const B = a.querySelector(".canvas-anchor-fieldset"), z = i("canvas-overtaken"), F = i("canvas-error");
  Ci?.document === t.document && (F.textContent = Ci.message, F.hidden = !1), Ci = null, Ee.push(bt(i("canvas-reset-mount"), {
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
  })), Ee.push(bt(i("canvas-apply-mount"), {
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
    if (!p || !h || d.size < pl.length) return;
    for (const [q, A] of d) {
      const V = hN(s, n, q);
      A.setCustomValidity(V ? f(MT[V]) : "");
    }
    a.querySelector("input[data-paint-solid]")?.setCustomValidity(s.badColor === void 0 ? "" : f("canvas.invalidColor")), B.disabled = !hl(s), T.setState(s.anchor ?? "top-left", !hl(s));
    const P = mN(s, n).map((q) => {
      if (q === "background") {
        const V = n.background ?? null, U = V === null ? f("canvas.transparentBackground") : typeof V == "string" ? V : f("paint.gradient");
        return `${f("common.background")}: ${U}`;
      }
      return `${q.includes(".") ? `${f(Ei[q.split(".")[0]].label)} ` : ""}${v(q)}: ${fs(n, q) || "–"}`;
    }), O = P.length ? f("canvas.overtaken", { fields: P.join(", ") }) : "";
    z.textContent !== O && (z.textContent = O), z.hidden = !O, m(p, !dd(s)), m(h, !dd(s));
  }
  function H() {
    F.hidden = !0, F.textContent = "", D();
  }
  const _ = (P) => {
    const O = P.target, q = O instanceof HTMLInputElement ? u.get(O) : void 0;
    if (q && O instanceof HTMLInputElement) {
      (P.type === "input" || !s.texts[q]?.bad) && Ph(s, n, q, O.value, O.validity.badInput);
      const A = Wr.find((V) => q.startsWith(`${V}.`));
      if (A && P.type === "input" && (x[A] = q.split(".")[1]), A && y[A] && P.type === "input" && !O.validity.badInput)
        for (const V of Cn) `${A}.${V}` !== q && C(`${A}.${V}`, O.value);
    }
    H();
  };
  a.addEventListener("input", _), a.addEventListener("change", _), a.addEventListener("reset", (P) => {
    P.preventDefault();
    const O = s.badColor !== void 0;
    s = Yd(), F.hidden = !0, O && M(), b.document?.id === t.document && N(b.document), d.get("width")?.focus();
  }), a.addEventListener("submit", (P) => {
    if (P.preventDefault(), D(), !p || p.disabled || !a.reportValidity()) return;
    const O = gN(s, n);
    if (O) {
      F.textContent = f(
        O.axis === "width" ? "canvas.noSafeWidth" : "canvas.noSafeHeight",
        { total: le(O.total), size: le(O.size) }
      ), F.hidden = !1;
      return;
    }
    const q = s, A = Object.keys(q.texts).length > 0;
    s = Yd(), H(), I(), ye("update canvas", (V) => tb(q, V.canvas), (V) => {
      const Q = Xe(t) && Dt?.target.document === t.document;
      Q && Dt.keep(), r?.set(t.document, vN(q, r.get(t.document))), Q && (A && V instanceof Ce && hr(V) && (Ci = { document: t.document, message: Ls(V) }), Dt = null, rt());
    }, t);
  });
  function I() {
    dd(s) ? r?.delete(t.document) : r?.set(t.document, structuredClone(s));
  }
  function N(P) {
    const O = { color: j, transparent: k }, q = n;
    n = P.canvas, eb(s, n);
    for (const [V, U] of d) {
      const Q = fs(n, V);
      !s.texts[V] && (U.value !== Q || U.validity.badInput) && (U.value = Q);
    }
    for (const V of Wr) {
      const U = bi(s, n, V), Q = Cn.some((te) => s.texts[`${V}.${te}`]);
      U === y[V] || U && (Q || JSON.stringify(q[V]) === JSON.stringify(n[V])) || (y[V] = U, w[V]());
    }
    E(), !gd(O.color, j) && !a.querySelector("[data-unapplied-paint]") && M(), O.transparent !== k && L();
    const A = n.backgroundImage ?? null;
    (!gd(A, R) || !gd(o, P.assets ?? [])) && (R = A, o = P.assets ?? [], $()), D();
  }
  Dt = { target: t, form: a, follow: N, keep: I }, D(), e.append(a);
}
function os(e, t) {
  const n = QP(
    e,
    t,
    !["Clip and mirror", "Appearance", "Effects", "Presets", "Slots"].includes(t)
  );
  return rw.push(n.destroy), n.body;
}
const ow = [], Ee = [], rw = [];
let Oo = 0;
function md(e, t, n, o, r, s, a, i, c = !1) {
  Ee.push(pb(e, { id: t, label: n, value: o, disabled: r, onCommit: s, className: a, clear: i, compact: c }));
}
function gd(e, t) {
  return JSON.stringify(e) === JSON.stringify(t);
}
function sm(e, t) {
  const n = k1({ store: () => $o }, (o) => {
    ye("change font", { op: "update", id: e.id, fontFamily: o });
  });
  return ow.push(n), n.setFamily(e.fontFamily), n.setDisabled(t), n;
}
let am = "";
function LT(e) {
  const t = e.map((n) => n.id).join(",");
  t !== am && e.length === 1 && e[0]?.type === "text" && (Jo("properties"), window.matchMedia("(max-width: 720px)").matches && !rs() && Gn(!0)), am = t;
}
let Cl = !1;
const Ca = oN(
  (e) => e instanceof Element && [S.inspector, S.advancedInspector].some((t) => t.contains(e)) ? e.closest("button, summary, label, input[type=checkbox], input[type=radio]") : null,
  () => {
    const e = Lr(st());
    return e && b.document ? { basis: e, doc: At(b.document) } : null;
  },
  () => {
    Cl && (Cl = !1, rt());
  }
);
function $T(e, t) {
  const n = Ca.clicking();
  if (!n || n.basis.target.project !== e.project || n.basis.target.document !== e.document) return Lr(e);
  const o = { ...n.basis, seen: new Map(n.basis.seen) }, r = b.document && Xe(e) ? js(At(b.document)) : /* @__PURE__ */ new Map(), s = js(n.doc);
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
let El = "", Nl = null;
const Pl = (e = b.document) => `${b.project}
${e?.id}
${b.selection.join()}`, DT = "[data-inspector-field], [data-paint-solid]", Nc = (e) => e instanceof HTMLElement && e.matches(DT) && !e.closest("form, .slot-row"), Ea = () => [S.inspector, S.advancedInspector, S.positionFields], OT = new nN(Ea);
function sw(e = b.document) {
  const t = document.activeElement;
  if (!(t instanceof HTMLElement) || !b.selection.length || El !== Pl(e)) return null;
  const n = ha(t, Ea());
  if (!n || n === t && !t.matches(Kd)) return null;
  const o = Je === t || n !== t || t.closest("[data-draft]") !== null, r = t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement ? t : null, s = !!r?.value && document.getSelection()?.toString() === r.value, a = r && r.type !== "checkbox" && r.type !== "radio" ? r : null, i = Eh(n, Ea()), c = n === t ? null : kh(n), d = c && Eh(t, [c]);
  return {
    field: t,
    home: n,
    waits: o,
    all: s,
    start: a?.selectionStart ?? null,
    end: a?.selectionEnd ?? null,
    find: () => {
      const u = i(), p = d && u ? kh(u) : null;
      return d ? p && d(p) : u;
    }
  };
}
const zT = ["text", "search", "url", "tel", "password", "textarea"];
function aw(e, t = 20) {
  const { all: n, start: o, end: r, home: s, find: a } = e, i = a();
  if (s !== e.field && t > 0) {
    const u = document.activeElement;
    if (!i?.closest("[data-paint-popover]")?.contains(u)) {
      (!u || u === document.body || u.matches("[data-paint-trigger]")) && requestAnimationFrame(() => aw(e, t - 1));
      return;
    }
  }
  if (!i || i.matches(":disabled") || (i.focus({ preventScroll: !0 }), !(i instanceof HTMLInputElement || i instanceof HTMLTextAreaElement))) return;
  const { type: c } = i, d = i instanceof HTMLInputElement && c === "number";
  if (!(!d && !zT.includes(c))) {
    if (n) return i.select();
    d && (i.type = "text"), i.setSelectionRange(o ?? i.value.length, r ?? i.value.length), d && (i.type = c);
  }
}
function rt(e = sw()) {
  Nl = null;
  const t = e?.field;
  if (t && t === document.activeElement) {
    if (e.waits) {
      Nl = t, Pc(), S.positionFields.contains(t) || ei(xt());
      return;
    }
    t.addEventListener("focusout", (r) => r.stopPropagation()), t.matches("[data-paint-solid]") && Fh(t.id);
  }
  const n = [];
  for (let r = t?.parentElement; r; r = r.parentElement) r.scrollHeight > r.clientHeight && n.push([r, r.scrollTop]);
  if (e && e.home !== t && _h(e.home.dataset.paintTrigger ?? null), FT(), Fh(null), _h(null), !e || El !== Pl()) return;
  aw(e);
  const o = () => {
    for (const [r, s] of n) r.scrollTop !== s && (r.scrollTop = s);
  };
  o(), requestAnimationFrame(o);
}
document.addEventListener("focusout", (e) => {
  e.target === Nl && window.setTimeout(() => {
    Nl && rt();
  }, 0);
});
function FT() {
  const e = Ca.held();
  if (e && Xe(e.basis.target)) {
    Cl = !0, Pc(), ei(xt());
    return;
  }
  Ca.drop(), Cl = !1, sl(_T);
}
function _T() {
  El !== Pl() && sP(), El = Pl(), Dt?.keep(), Dt = null;
  for (const T of ow.splice(0)) T.destroy();
  for (const T of Ee.splice(0)) T();
  for (const T of rw.splice(0)) T();
  qd(S.inspector), qd(S.advancedInspector), S.inspector.replaceChildren(), S.advancedInspector.replaceChildren();
  let e = S.advancedInspector;
  const t = (T) => (e = os(S.advancedInspector, T), e), n = xt(), o = n.length === 1 ? n[0] ?? null : null;
  LT(n);
  const r = n.map((T) => T.id).join(",");
  if (r !== Yh && (To.clear(), Yh = r), ei(n), S.inspector.hidden = n.length === 0, Pc(), n.length === 0) {
    const T = document.createElement("p");
    if (T.className = "empty-panel-copy", T.dataset.i18n = b.document ? "editor.setCanvasHint" : "editor.openProjectHint", T.textContent = f(b.document ? "editor.setCanvasHint" : "editor.openProjectHint"), e.append(T), b.document) {
      const B = os(S.advancedInspector, "Canvas");
      AT(B);
      const z = st();
      z && Ee.push(H1(os(S.advancedInspector, "Guides"), (F) => {
        const D = Vf(F, z);
        return D && ul(D);
      }, (F) => ge(F, "error"), Df.open));
    }
    return;
  }
  const s = n.some((T) => !kt(T));
  let a = 0;
  const i = (T, B, z, F = s, D = "toolbar-action", H, _ = !1) => {
    const I = document.createElement("span");
    return I.className = "inspector-button-host", I.style.display = "contents", Ee.push(bt(I, {
      id: `inspector-action-${++a}`,
      label: () => f(T),
      icon: B,
      className: D,
      iconOnly: _,
      tooltip: !0,
      disabled: F,
      onMount(N) {
        H?.(N);
      },
      onClick: z
    })), I;
  };
  if (o?.type === "text") {
    const T = document.createElement("label");
    T.className = "toolbar-field toolbar-font", T.append(Gh("editor.fontFamily")), T.firstElementChild?.classList.add("sr-only");
    const B = sm(o, s);
    T.append(B.root), S.inspector.append(T);
    const z = document.createElement("span");
    z.className = "toolbar-field toolbar-number", Ee.push(Wt(z, {
      id: "toolbar-font-size",
      label: () => f("editor.fontSize"),
      title: () => f("editor.fontSize"),
      value: String(o.fontSize),
      type: "number",
      size: "xs",
      min: 1,
      disabled: s,
      className: "toolbar-font-size",
      onCommit: (H) => {
        ye("change font size", {
          op: "update",
          id: o.id,
          fontSize: Number(H)
        });
      }
    })), S.inspector.append(z);
    const F = document.createElement("div");
    F.className = "toolbar-paint", md(
      F,
      "text-color",
      f("editor.textColour"),
      o.color ?? "#000000",
      s,
      (H) => {
        ye("change colour", { op: "update", id: o.id, color: H });
      },
      "toolbar-colour",
      void 0,
      !0
    ), S.inspector.append(F);
    for (const [H, _] of [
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
      }[H], N = i(I, _, () => {
        ye(`align text ${H}`, { op: "update", id: o.id, align: H });
      }, s, "icon-button toolbar-icon", (P) => {
        const O = (o.align ?? "left") === H;
        P.dataset.textAlign = H, P.classList.toggle("selected", O), P.setAttribute("aria-pressed", String(O));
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
    i("position.title", "ph-bounding-box", () => xo(), !1, "toolbar-action position-button")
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
    const B = n.filter((F) => F.type === "text"), z = B.length > 1 && new Set(B.map((F) => F.fontFamily)).size > 1;
    T.dataset.i18n = z ? "properties.mixedFonts" : "editor.selectionCountHint", T.textContent = z ? f("properties.mixedFonts") : f("editor.selectionCountHint", { count: n.length }), e.append(T);
    return;
  }
  const d = bs(o);
  if (d) {
    const T = document.createElement("p");
    T.className = "guarded-note", T.textContent = d, e.append(T);
  }
  const u = (T, B, z, F = "number", D, H, _ = !1) => {
    const I = document.createElement("div");
    I.className = "field", Ee.push(Wt(I, {
      id: H ?? `field-${T.replaceAll(".", "-")}`,
      label: () => f(T),
      value: B,
      type: F,
      className: H,
      disabled: d !== null || _,
      list: D,
      scrub: T === "properties.fontSize" ? { min: 1 } : T === "properties.cornerRadius" || T === "properties.clipRadius" ? { min: 0 } : void 0,
      onCommit(N) {
        const P = z(N);
        P && ye(`change ${f(T)}`, P);
      }
    })), e.append(I);
  }, p = (T, B, z, F, D, H = !1) => {
    const _ = document.createElement("div");
    _.className = "field", Ee.push(Wt(_, {
      id: B,
      label: () => f(T),
      value: z,
      className: B,
      disabled: d !== null || H,
      options: F,
      onCommit: D
    })), e.append(_);
  }, h = (T, B, z, F, D) => {
    const H = document.createElement("div");
    H.className = "field paint-field", md(
      H,
      B,
      f(T),
      z,
      d !== null,
      (_) => {
        const I = F(_);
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
    ), e.append(H);
  };
  if (o.type === "text") {
    e = t("Typography");
    const T = document.createElement("span");
    T.style.display = "contents", Ee.push(bt(T, {
      id: "edit-layer-text",
      label: () => f("canvas.editText"),
      icon: "ph-pencil-simple",
      className: "wide-action edit-text-button",
      disabled: d !== null,
      onClick: () => xr(o.id)
    })), e.append(T);
    const B = $o.families.includes(o.fontFamily), z = document.createElement("div");
    z.className = "current-font-summary";
    const F = document.createElement("strong");
    F.className = "current-font-family", F.textContent = o.fontFamily;
    const D = document.createElement("span");
    if (D.className = "current-font-face", D.textContent = `${o.fontWeight ?? 400} · ${o.fontStyle ?? "normal"} · ${o.fontSize} px`, z.append(F, D), B) {
      const A = document.createElement("span");
      A.className = "current-font-specimen";
      const V = $o.faces.find(
        (U) => U.family === o.fontFamily && U.weight === (o.fontWeight ?? 400) && U.style === (o.fontStyle ?? "normal")
      );
      if (V)
        Ay(A, V);
      else {
        const U = document.createElement("span");
        U.className = "font-specimen-status", U.textContent = f("fonts.previewUnavailable"), A.append(U);
      }
      z.append(A);
    } else {
      const A = document.createElement("p");
      A.className = "current-font-status", A.dataset.i18n = "properties.fontMissing", A.textContent = f("properties.fontMissing");
      const V = document.createElement("span");
      V.style.display = "contents", Ee.push(bt(V, {
        id: "install-fonts",
        label: () => f("fonts.installFonts"),
        className: "small",
        onClick: () => {
          Ue("fonts", () => jr(!0), "read");
        }
      })), z.append(A, V);
    }
    e.append(z);
    const H = document.createElement("label");
    H.className = "field", H.append(Gh("properties.font"));
    const _ = sm(o, d !== null);
    H.append(_.root), e.append(H), u("properties.fontSize", String(o.fontSize), (A) => ({ op: "update", id: o.id, fontSize: Number(A) })), u("properties.lineHeight", String(o.lineHeight ?? 1.2), (A) => ({ op: "update", id: o.id, lineHeight: Number(A) })), u("properties.paragraphSpacing", String(o.paragraphSpacing ?? 0), (A) => ({ op: "update", id: o.id, paragraphSpacing: Number(A) }));
    const I = Ly(o.fontFamily, $o.faces);
    if (I.length) {
      const A = o.fontWeight ?? 400, V = o.fontStyle ?? "normal", U = [.../* @__PURE__ */ new Set([
        ...I.filter((Q) => Q.style === V).map((Q) => Q.weight),
        A
      ])].sort((Q, te) => Q - te);
      p(
        "properties.weight",
        "font-weight",
        String(A),
        U.map((Q) => ({ value: String(Q), label: String(Q) })),
        (Q) => {
          ye("change Weight", { op: "update", id: o.id, fontWeight: Number(Q) });
        }
      );
    } else
      u("properties.weight", String(o.fontWeight ?? 400), (A) => ({ op: "update", id: o.id, fontWeight: Number(A) }));
    u("properties.letterSpacing", String(o.letterSpacing ?? 0), (A) => ({ op: "update", id: o.id, letterSpacing: Number(A) }));
    const N = o.fontStyle ?? "normal", P = o.fontWeight ?? 400, O = I.filter((A) => A.weight === P).map((A) => A.style === "oblique" ? "italic" : A.style), q = I.length ? [.../* @__PURE__ */ new Set([...O, N])] : [N];
    if (p(
      "properties.style",
      "font-style",
      o.fontStyle ?? "normal",
      q.map((A) => ({ value: A, label: A })),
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
      (A) => Ro(`change ${f("properties.strokeColour")}`, o.id, (V) => ({ stroke: { width: 1, ...Hr(V), color: A } })),
      { className: "text-stroke-none", disabled: !o.stroke, onClear: () => {
        ye("clear text stroke", { op: "update", id: o.id, stroke: null });
      } }
    ), u("properties.strokeWidth", String(o.stroke?.width ?? 1), (A) => Ro(`change ${f("properties.strokeWidth")}`, o.id, (V) => ({ stroke: { color: "#000000", ...Hr(V), width: Number(A) } }))), b.project && b.document) {
      const A = cm(b.project, b.document, o), V = document.createElement("div");
      e.append(V), Ee.push(mP(V, {
        capture: A,
        layer: o,
        drafts: ms,
        disabled: d !== null,
        fonts: { store: () => $o },
        submit: ZT,
        reload: async () => {
          const U = await Ct.outcome("reload runs", async () => {
            if (b.project !== A.project || b.document?.id !== A.document) throw new Error(f("runs.notSent"));
            const Q = await Da(A.project, ot(A));
            if (b.project !== A.project || b.document?.id !== A.document) throw new Error(f("runs.notSent"));
            const te = ze(Pe(Q)).find((de) => de.layer.id === A.layer)?.layer;
            if (!te || te.type !== "text") throw new Error(f("runs.notSent"));
            ms.set(Sc(A), mb(cm(A.project, Q, te))), Mr(Q);
          }, { reads: !0 });
          return U.status === "refused" ? String(U.error) : null;
        }
      }));
    }
  }
  t("Transform");
  const m = document.createElement("div");
  m.className = "property-grid";
  const v = (T, B, z) => {
    const F = `transform-${T.split(".").at(-1)}`, D = document.createElement("div");
    D.className = "field", Ee.push(Wt(D, {
      id: F,
      label: () => f(T),
      value: B,
      type: "number",
      scrub: T === "properties.opacity" ? { min: 0, max: 1, step: 0.01 } : T === "properties.width" || T === "properties.height" ? { min: 1 } : {},
      className: F,
      disabled: d !== null,
      onCommit(H) {
        const _ = z(H);
        _ && ye(`change ${f(T)}`, _);
      }
    })), m.append(D);
  }, y = o.transform;
  if (v("properties.x", String(y.x), (T) => im(o, { x: Number(T) })), v("properties.y", String(y.y), (T) => im(o, { y: Number(T) })), v("properties.width", String(y.width), (T) => lm(o, { width: Number(T) })), v("properties.height", String(y.height), (T) => lm(o, { height: Number(T) })), v("properties.rotation", String(y.rotation ?? 0), (T) => ({ op: "rotate", id: o.id, degrees: Number(T) })), v("properties.opacity", String(o.opacity ?? 1), (T) => ({ op: "update", id: o.id, opacity: Number(T) })), e.append(m), (o.type === "image" || o.type === "svg") && (e = t("Media"), p(
    "properties.fit",
    "layer-fit",
    o.fit ?? "fill",
    A0.map((T) => ({ value: T, label: T })),
    (T) => {
      ye("change fit", { op: "update", id: o.id, fit: T });
    }
  ), o.type === "image")) {
    const T = Kh(o), B = lT(o), z = B?.width ?? null, F = B?.height ?? null, D = typeof z == "number" && z > 0 && typeof F == "number" && F > 0, H = document.createElement("p");
    H.className = "hint";
    const _ = D ? "canvas.cropAvailableHint" : "canvas.cropUnavailableHint";
    H.dataset.i18n = _, H.textContent = f(_), e.append(H);
    const I = T ?? { x: 0, y: 0, width: z ?? 0, height: F ?? 0 }, N = (A, V, U, Q) => {
      u(A, String(U), (te) => Q(Number(te)), "number", void 0, V, !D);
    }, P = (A) => (V) => {
      !Number.isFinite(V) || (A === "width" || A === "height") && V <= 0 || ye(`change ${f("canvas.cropX")}`, (U) => {
        const Q = js(U).get(o.id);
        if (Q?.type !== "image") return null;
        const te = { ...I, ...Kh(Q) ?? {}, [A]: V };
        return te.width > 0 && te.height > 0 ? { op: "update", id: o.id, crop: te } : null;
      });
    };
    N("canvas.cropX", "crop-x", I.x, P("x")), N("canvas.cropY", "crop-y", I.y, P("y")), N("canvas.cropWidth", "crop-width", I.width, P("width")), N("canvas.cropHeight", "crop-height", I.height, P("height"));
    const O = document.createElement("div");
    O.className = "field";
    const q = document.createElement("span");
    q.style.display = "contents", Ee.push(bt(q, {
      id: "clear-image-crop",
      label: () => f("canvas.clearCrop"),
      title: () => f("canvas.wholeImage"),
      className: "small crop-clear",
      disabled: d !== null || T === null,
      onClick: () => {
        ye("clear crop", { op: "update", id: o.id, crop: null });
      }
    })), O.append(q), e.append(O);
  }
  const x = h0(o);
  if (x) {
    e = t("Generated");
    const T = document.createElement("p");
    if (T.className = "hint", T.dataset.i18n = "generated.inspectorHint", T.textContent = f("generated.inspectorHint"), e.append(T), x.kind === "chart") {
      const F = typeof x.spec.type == "string" ? x.spec.type : "bar";
      p(
        "generated.chartType",
        "generated-layer-chart-type",
        F,
        Lm.map((D) => ({ value: D, label: f(Yy[D]) })),
        (D) => {
          D !== F && gr(
            "change chart type",
            (H, _) => Ep(
              H.project,
              ot(H),
              o.id,
              { chartType: D },
              Me(_),
              ht(_)
            ),
            void 0,
            (H) => ge(f("generated.regeneratedVersion", { version: H.version }))
          );
        }
      );
    }
    const B = document.createElement("div");
    B.className = "field";
    const z = document.createElement("span");
    z.style.display = "contents", Ee.push(bt(z, {
      id: "generated-layer-replace-spec",
      label: () => f("generated.replaceSpec"),
      title: () => f("generated.replaceSpecTitle"),
      className: "small",
      disabled: d !== null,
      onClick: () => {
        const F = st(), D = yo("dialog", [o.id]);
        !F || !D || Nb.replace(x.kind, x.spec, (H) => "spec" in H ? Vw(
          "replace generated spec",
          F,
          D,
          (_, I) => Ep(
            _.project,
            ot(_),
            o.id,
            { spec: H.spec },
            Me(I),
            ht(I)
          ),
          (_) => ge(f("generated.regeneratedVersion", { version: _.version }))
        ) : Promise.resolve());
      }
    })), B.append(z), e.append(B);
  }
  if (o.type === "shape") {
    e = t("Shape");
    const T = Mu(o), B = o.stroke?.color ?? kb, z = o.stroke?.width ?? Cb, F = (A, V, U, Q, te, de) => {
      const ue = document.createElement("div");
      ue.className = "field shape-field";
      const $e = document.createElement("span");
      $e.dataset.i18n = A, $e.textContent = f(A);
      const se = document.createElement("span");
      se.className = "shape-paint", md(
        se,
        V,
        f(A),
        U,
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
    F(
      "properties.fill",
      "shape-fill",
      o.fill ?? Lf,
      !!o.fill,
      (A) => ({ op: "update", id: o.id, fill: A }),
      () => ({ op: "update", id: o.id, fill: null })
    ), F(
      "properties.stroke",
      "shape-stroke",
      B,
      !!o.stroke,
      (A) => Ro(`change ${f("properties.stroke")}`, o.id, (V) => ({ stroke: { width: z, ...Hr(V), color: A } })),
      () => ({ op: "update", id: o.id, stroke: null })
    ), u(
      "properties.strokeWidth",
      String(z),
      (A) => Ro(`change ${f("properties.strokeWidth")}`, o.id, (V) => ({ stroke: { color: B, ...Hr(V), width: Number(A) } })),
      "number",
      void 0,
      "shape-stroke-width"
    ), T === "rect" && u(
      "properties.cornerRadius",
      String(m0(o)),
      (A) => ({ op: "update", id: o.id, cornerRadius: Number(A) }),
      "number",
      void 0,
      "shape-corner-radius"
    );
    const D = (A, V) => {
      const U = To.get(V);
      if (!U) return;
      const Q = document.createElement("span");
      Q.className = `control-error ${V}-note`, Q.textContent = U, A.append(Q);
    }, H = (A) => (V) => {
      To.set(
        A,
        V instanceof Ce ? Ls(V) : String(V)
      ), rt();
    }, _ = document.createElement("div");
    _.className = "field shape-field shape-path";
    const I = o.shape, N = T === "path" && typeof I.d == "string" ? I.d : "";
    Ee.push(Wt(_, {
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
        V && (To.delete("path-d"), ye("set path data", {
          op: "update",
          id: o.id,
          shape: { kind: "path", d: V }
        }, H("path-d")));
      }
    })), D(_, "path-d"), e.append(_);
    const P = document.createElement("div");
    P.className = "field shape-field shape-dash-row";
    const O = (o.stroke?.dashArray ?? []).join(", ");
    Ee.push(Wt(P, {
      id: "shape-dash",
      label: () => f("canvas.dashPattern"),
      type: "text",
      value: O,
      className: "shape-dash",
      placeholder: f("canvas.dashExample"),
      disabled: d !== null,
      onCommit: (A) => {
        const V = A.trim();
        To.delete("dash");
        const U = V ? V.split(",").map((Q) => Number(Q.trim())) : [];
        if (U.some((Q) => !Number.isFinite(Q) || Q <= 0)) {
          To.set("dash", f("canvas.dashPositiveError")), rt();
          return;
        }
        if (U.length > Cp) {
          To.set("dash", f("canvas.dashMaxError", { count: Cp })), rt();
          return;
        }
        Ro("change dash pattern", o.id, (Q) => ({
          stroke: { color: B, width: z, ...Hr(Q), dashArray: U.length ? U : null }
        }), H("dash"));
      }
    })), D(P, "dash"), e.append(P);
    const q = (A, V, U, Q) => {
      const te = o.stroke?.[U], de = typeof te == "string" ? te : null, ue = de && !Q.includes(de) ? [...Q, de] : [...Q];
      p(A, V, de ?? Q[0] ?? "", ue.map(($e) => ({ value: $e, label: $e })), ($e) => {
        Ro(`change ${f(A).toLowerCase()}`, o.id, (se) => ({
          stroke: { color: B, width: z, ...Hr(se), [U]: $e }
        }));
      });
    };
    if (q("properties.lineCap", "shape-stroke-cap", "lineCap", ["butt", "round", "square"]), q("properties.lineJoin", "shape-stroke-join", "lineJoin", ["miter", "round", "bevel"]), T === "line") {
      const A = (V, U, Q) => {
        const te = I[Q], de = typeof te == "string" && te !== "none" && !["arrow", "circle"].includes(te) ? ["none", "arrow", "circle", te] : ["none", "arrow", "circle"];
        p(
          V,
          U,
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
  const w = iT(o), C = [...aT];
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
  const k = (T, B, z, F) => {
    const D = document.createElement("div");
    D.className = "field checkbox", Ee.push(sa(D, {
      id: B,
      label: () => f(T),
      checked: F,
      disabled: d !== null,
      className: B,
      onChange: (H) => {
        ye(f(T).toLowerCase(), { op: "update", id: o.id, [z]: H });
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
    Om.map((T) => ({ value: T, label: () => f(`blend.${T}`) })),
    M
  ), Ee.push(gb(e, {
    kind: "blend",
    current: E,
    disabled: d !== null,
    choose: M
  })), BT(S.advancedInspector, o, d !== null), VT(S.advancedInspector, o, d !== null), HT(S.advancedInspector, o);
  const L = document.createElement("div");
  L.className = "property-flags";
  const R = document.createElement("div");
  R.className = "field checkbox", Ee.push(sa(R, {
    id: "layer-visible",
    label: () => f("properties.visible"),
    checked: o.visible ?? !0,
    disabled: d !== null,
    onChange: (T) => {
      ye("show/hide", { op: "setVisible", id: o.id, visible: T });
    }
  }));
  const $ = document.createElement("div");
  $.className = "field checkbox", Ee.push(sa($, {
    id: "layer-locked",
    label: () => f("properties.locked"),
    checked: o.locked ?? !1,
    disabled: bs(o, !0) !== null,
    onChange: (T) => {
      ye(T ? "lock layer" : "unlock layer", { op: "setLocked", id: o.id, locked: T });
    }
  })), L.append(R, $), e.append(L);
}
function vd(e) {
  const t = ra.find((n) => n === e);
  return t ? f(`effects.${t}`) : e.replace(/([A-Z])/g, " $1").replace(/^./, (n) => n.toUpperCase());
}
function Hr(e) {
  return "stroke" in e && e.stroke ? { ...e.stroke } : {};
}
function Ro(e, t, n, o) {
  ye(e, (r) => {
    const s = js(r).get(t);
    return s ? { op: "update", id: t, ...n(s) } : null;
  }, o);
}
function BT(e, t, n) {
  const o = t.effects ?? [], r = os(e, "Effects"), s = (p) => {
    Ro("effects", t.id, (h) => {
      const m = h.effects ?? [];
      if (m.map(({ type: v }) => v).join() !== o.map(({ type: v }) => v).join()) throw new Ce("versionConflict", "edit not made", null);
      return { effects: p(m) };
    });
  };
  for (const [p, h] of o.entries()) {
    const m = document.createElement("div");
    m.className = "effect-row", m.dataset.effect = h.type;
    const v = document.createElement("span");
    v.className = "effect-name", v.textContent = vd(h.type), ra.some((j) => j === h.type) && (v.dataset.i18n = `effects.${h.type}`), m.append(v);
    const y = x0(h);
    y.length > 1 && m.classList.add("multi");
    const x = (j) => {
      const k = document.createElement("span");
      k.className = "effect-input-host";
      const E = `effect-${t.id}-${p}-${j.name}`;
      return Ee.push(Wt(k, {
        id: E,
        label: () => `${vd(h.type)} ${j.name === "degrees" ? f("effects.degrees") : h.type === "invert" && j.name === "amount" ? f("effects.amount") : j.name}`,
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
      return R.style.display = "contents", Ee.push(bt(R, {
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
  const i = (p) => Ro("effects", t.id, (h) => ({ effects: [...h.effects ?? [], j0(p)] }));
  let c = ra[0] ?? "brightness";
  const d = document.createElement("span");
  Ee.push(Wt(d, {
    id: `effect-chooser-${t.id}`,
    label: () => f("effects.choose"),
    value: c,
    className: "effect-chooser",
    disabled: n,
    options: ra.map((p) => ({ value: p, label: () => vd(p) })),
    onCommit: (p) => {
      c = p;
    }
  }));
  const u = document.createElement("span");
  u.style.display = "contents", Ee.push(bt(u, {
    id: `effect-add-${t.id}`,
    className: "effect-add",
    icon: "ph-plus",
    label: () => f("effects.add"),
    disabled: n,
    onClick: () => {
      const p = S.advancedInspector.querySelector(".effect-chooser");
      p && (c = p.value), i(c);
    }
  })), a.append(d, u), r.append(a), Ee.push(gb(r, { kind: "effects", disabled: n, choose: i }));
}
function VT(e, t, n) {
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
    d.style.display = "contents", Ee.push(bt(d, {
      id: `preset-apply-${++Oo}`,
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
    u.style.display = "contents", Ee.push(bt(u, {
      id: `preset-remove-${++Oo}`,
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
  s.style.display = "contents", Ee.push(bt(s, {
    id: `preset-save-${++Oo}`,
    label: () => f("presets.saveStyle"),
    onClick: () => {
      const a = yo("dialog", [t.id]);
      Wa("presets.saveTitle", "presets.name", "presets.saveButton", (i) => {
        bo(a, () => {
          ye(`define ${i}`, {
            op: "definePreset",
            preset: { name: i, properties: ej(t) }
          });
        });
      });
    }
  })), r.append(s), o.append(r);
}
function HT(e, t) {
  const n = os(e, "Slots");
  for (const i of b.slots) {
    const c = document.createElement("div");
    c.className = "slot-row";
    const d = document.createElement("span");
    d.className = "effect-name", d.textContent = `${i.name}${i.required ? " *" : ""}`, d.title = i.description ?? `${i.kind ?? "text"} → ${i.layer}`, i.layer === t.id && d.classList.add("slot-on-this-layer"), c.append(d);
    const u = document.createElement("span");
    u.style.display = "contents", Ee.push(bt(u, {
      id: `slot-edit-${++Oo}`,
      label: () => f("common.edit"),
      className: "small slot-edit",
      title: () => f("slots.editHint", { name: i.name }),
      onMount(h) {
        h.dataset.slot = i.name, h.dataset.slotName = i.name;
      },
      onClick: () => qT(c, i)
    })), c.append(u);
    const p = document.createElement("span");
    p.style.display = "contents", Ee.push(bt(p, {
      id: `slot-remove-${++Oo}`,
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
  s.style.display = "contents", Ee.push(Wt(s, {
    id: `slot-kind-${++Oo}`,
    label: () => f("slots.kind"),
    value: r,
    className: "slot-kind-select",
    options: ["text", "image", "color"].map((i) => ({ value: i, label: i })),
    onCommit: (i) => {
      r = i;
    }
  }));
  const a = document.createElement("span");
  a.style.display = "contents", Ee.push(bt(a, {
    id: `slot-offer-${++Oo}`,
    label: () => f("slots.offer"),
    onClick: () => {
      const i = yo("dialog", [t.id]), c = r;
      Wa("slots.createTitle", "slots.name", "slots.createButton", (d) => {
        bo(i, () => {
          ye(`offer ${d}`, {
            op: "defineSlot",
            slot: { name: d, layer: t.id, kind: c }
          });
        });
      });
    }
  })), o.append(s, a), n.append(o);
}
function qT(e, t) {
  e.replaceChildren(), e.dataset.draft = "";
  const n = document.createElement("span"), o = document.createElement("span"), r = document.createElement("span"), s = document.createElement("span"), a = document.createElement("span");
  for (const d of [n, o, r, s, a]) d.style.display = "contents";
  e.append(n, o, r, s, a);
  const i = ++Oo;
  Ee.push(Wt(n, {
    id: `slot-edit-name-${i}`,
    label: () => f("slots.name"),
    value: t.name,
    className: "slot-edit-name",
    onCommit: () => {
    }
  })), Ee.push(Wt(o, {
    id: `slot-edit-kind-${i}`,
    label: () => f("slots.kind"),
    value: t.kind ?? "text",
    className: "slot-edit-kind",
    options: ["text", "image", "color"].map((d) => ({ value: d, label: d })),
    onCommit: () => {
    }
  })), Ee.push(Wt(r, {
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
        rt();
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
  Ee.push(bt(s, {
    id: `slot-edit-save-${i}`,
    label: () => f("common.save"),
    className: "small slot-edit-save",
    onClick: () => c(!0)
  })), Ee.push(bt(a, {
    id: `slot-edit-cancel-${i}`,
    label: () => f("common.cancel"),
    className: "small",
    onClick: () => c(!1)
  })), e.addEventListener("keydown", (d) => {
    d.key === "Enter" && (d.preventDefault(), c(!0)), d.key === "Escape" && (d.preventDefault(), d.stopPropagation(), c(!1));
  }), e.querySelector(".slot-edit-name")?.focus();
}
let hu = 0;
async function UT() {
  if (!b.project) return;
  const e = ++hu, t = await v0(b.project);
  e === hu && (Pn = t, $r(), _t(), bl());
}
function iw(e) {
  return b.document ? js(b.document).get(e.id) ?? e : e;
}
function im(e, t) {
  const { x: n, y: o } = iw(e).transform, r = (t.x ?? n) - n, s = (t.y ?? o) - o;
  return r === 0 && s === 0 ? null : { op: "move", id: e.id, dx: r, dy: s };
}
function lm(e, t) {
  const n = iw(e).transform, { width: o, height: r } = { width: n.width, height: n.height, ...t };
  return o === n.width && r === n.height ? null : { op: "resize", id: e.id, width: o, height: r };
}
function WT(e) {
  if (!("id" in e) || e.op !== "update") return null;
  const t = e.id;
  if (typeof t != "string") return null;
  const n = Object.keys(e).filter((o) => o !== "op" && o !== "id" && o !== "expectedVersion").sort();
  return n.length > 0 ? `update:${t}:${n.join(",")}` : null;
}
const $n = /* @__PURE__ */ new Set(), un = /* @__PURE__ */ new Set(), Ki = /* @__PURE__ */ new WeakMap();
function At(e) {
  let t = Ki.get(e);
  return t || (t = structuredClone(e), Hm(t, ht(e)), Ki.set(e, t), Ki.set(t, t)), t;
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
  if (!e || !b.document || !Xe(e)) return null;
  const o = At(b.document);
  return { target: e, ids: t, content: n, seen: Ss(o, { ids: t, content: n }), broken: !1, checked: o };
}
function zs(e, t) {
  if (e.broken) return !1;
  if (e.checked === t) return !0;
  const n = Ss(t, e);
  return [...e.seen].every(([o, r]) => r && n.get(o) === r) ? (e.checked = t, !0) : !1;
}
function lw() {
  return [...[...$n].map(({ basis: e }) => e), ...un, ...vs.commands().map(({ basis: e }) => e), Ca.held()?.basis, b.drag?.basis, Rt?.basis].filter((e) => e != null);
}
function cw(e, t) {
  if (e.id === t.id)
    for (const n of lw()) {
      if (n.broken || n.target.project !== b.project || n.target.document !== t.id) continue;
      const o = Ss(e, n), r = Ss(t, n);
      for (const s of n.seen.keys()) n.seen.get(s) === o.get(s) && n.seen.set(s, r.get(s));
      n.checked = null;
    }
}
const Yt = /* @__PURE__ */ new Map();
let Vo = null;
function yo(e, t = b.selection) {
  const n = Yt.get(e);
  n && un.delete(n), Yt.delete(e);
  const o = Lr(st(), [...t], !0);
  return o && (Yt.set(e, o), un.add(o)), o;
}
function bo(e, t, n = "content") {
  if (!e) return !1;
  const o = b.document && Xe(e.target) ? At(b.document) : null, r = o && Ss(o, e);
  if (!(o && r && (n === "page" || (n === "layers" ? [...r.values()].every(Boolean) : zs(e, o)))))
    return Tl(e), Ft("command", new Ce(o ? "versionConflict" : b.project === e.target.project ? "editNotSentPage" : "editNotSent", "not done", null)), !1;
  const a = Vo;
  Vo = e;
  try {
    t();
  } finally {
    Vo = a;
  }
  return !0;
}
function Tl(e) {
  if (e === Yt.get("dialog") || e === Yt.get("rename") || !b.document || !Xe(e.target)) return;
  Object.assign(e, { seen: Ss(At(b.document), e), broken: !1, checked: null });
  const t = Yt.get("tools");
  t && t !== e && t.ids?.join() === e.ids?.join() && Tl(t);
}
function Pc() {
  const e = xt(), t = vs.held();
  t || (S.deleteLayer.disabled = e.length === 0 || e.some((s) => !kt(s)), S.groupLayers.disabled = e.length < 2 || e.some((s) => !kt(s)));
  const n = Yt.get("tools");
  if (!e.length) {
    n && un.delete(n), Yt.delete("tools"), t || yl.set([], !1);
    return;
  }
  const r = n && n.ids?.join() === b.selection.join() && Xe(n.target) ? n : yo("tools");
  t || yl.set(Lc(e, r), e.some((s) => !!s.protected));
}
function KT(e) {
  const t = Yt.get("tools");
  if (!t) return null;
  const n = { ...t, seen: new Map(t.seen) }, o = Lc(xt(), n).find((r) => r.kind === "item" && r.key === e.dataset.selectionAction);
  return o?.kind === "item" && !o.disabled ? { basis: n, run: o.run } : null;
}
let Jr = null;
async function mu(e, t, n) {
  Jr = e && { from: e, version: t.version, revision: t.revision ?? null };
  try {
    await n();
  } finally {
    Jr = null;
  }
}
function Ja(e) {
  return e.operations.some(({ op: t }) => t === "move" || t === "resize" || t === "rotate");
}
function gu(e) {
  if ($n.delete(e), e.dropped = !0, !Ja(e) || !e.basis) return;
  const t = new Map(b.document && Xe(e.target) ? ze(Pe(b.document)).map(({ layer: r, parent: s }) => [r.id, s]) : []), n = (r, s) => {
    for (let a = r; a; a = t.get(a)) if (a === s) return !0;
    return !1;
  }, o = [...$n];
  for (const r of lw()) {
    if (r.broken || r.target.project !== e.target.project || r.target.document !== e.target.document) continue;
    const s = o.find((a) => a.basis === r);
    (s?.layers ?? r.ids ?? []).some((a) => e.layers.some((i) => n(a, i) || n(i, a))) && (r.broken = !0, s && gu(s));
  }
}
function Gf(e) {
  const t = [...$n].filter((o) => o.target.project === b.project && o.target.document === e.id && Ja(o));
  if (!t.length && !Ki.has(e)) return !1;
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
function ks(e, t, n = $T(e, t)) {
  const o = { target: e, operations: t, layers: GT(t), basis: n, dropped: !1, started: ++wb, selection: b.selection, opened: Vo };
  return $n.add(o), b.document && Xe(e) && Ja(o) && Gf(b.document) && mt(), o;
}
function GT(e) {
  return [...new Set(e.flatMap((t) => {
    const { id: n, ids: o } = t;
    return [n, ...Array.isArray(o) ? o : []].filter((r) => typeof r == "string");
  }))];
}
async function YT(e, t) {
  const n = $n.has(e) && Ja(e);
  if (gu(e), !b.document || !Xe(e.target) || (n && (on(), Gf(b.document), _t(), mt(), b.drag && (b.drag.previewActive = !1), yw()), rt(), hr(t) && !Ym(t) && !(t instanceof Ce && t.code === "versionConflict"))) return;
  let o;
  try {
    o = await dw(e.target);
  } catch {
    return;
  }
  if (t instanceof Ma) {
    t.pageRead = !0;
    for (const r of [...$n])
      r.target.project === e.target.project && r.target.document === e.target.document && r.basis && !zs(r.basis, o) && gu(r);
  }
}
async function dw(e) {
  const t = await Da(e.project, ot(e));
  return Xe(e) && Mr(t), At(t);
}
async function XT(e, t, n = () => !0) {
  if (e.dropped) throw new Ce("editDropped", "an edit before this one was not saved", null);
  const { target: o, basis: r } = e, s = !!r?.ids;
  let a, i;
  try {
    i = At(uT(o));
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
        i = await dw(o), c(i);
      }
  } catch (c) {
    throw await YT(e, c), c;
  }
  if ($n.delete(e), a.created?.length && Xe(o) && JT(e) && (b.selection = uw = a.created), !a.document) await mu(i, a, () => Et());
  else if (Xe(o)) {
    const { document: c } = a;
    await mu(i, a, async () => Mr(c));
  }
  return a;
}
let uw = null;
function JT(e) {
  if (Kt.isOpen() || $a() || lr.isOpen() || b.editingText) return !1;
  if (b.selection === uw) return !0;
  const t = new Set(ze(b.document ? Pe(b.document) : []).map(({ layer: n }) => n.id));
  return b.selection.join() === e.selection.filter((n) => t.has(n)).join();
}
async function Za(e, t, n, { key: o = null, needs: r, done: s, onRefusal: a, silent: i = !1 } = {}) {
  let c = !1;
  return await Ct.enqueue({
    label: e,
    coalesceKey: o,
    edits: t.target.project,
    run: async () => {
      const d = await XT(t, n, r);
      c = !0, (s || !ya || t.started > xb) && (ya = !1, s ? s(d) : ge(f("status.editDone", { version: d.version })));
    },
    onError: (d) => {
      !(t.dropped && d instanceof Ce && d.code === "editDropped") && !i && Ft(e, d), t.opened && Tl(t.opened);
      const p = Yt.get("tools");
      p && t.layers.some((h) => p.ids?.includes(h)) && Tl(p), a?.(d);
    },
    onSuperseded: () => {
      $n.delete(t);
    }
  }), c;
}
function cm(e, t, n) {
  return { project: e, document: t.id, layer: n.id, version: Me(t), revision: ht(At(t)) ?? void 0, text: n.text, runs: n.runs ?? [] };
}
async function ZT(e) {
  const t = fP(e);
  if (!t) return { status: "applied" };
  let n = !1;
  const o = await Ct.outcome("apply runs", async () => {
    const r = e.capture;
    if (b.project !== r.project || b.document?.id !== r.document) throw new Error(f("runs.notSent"));
    const s = ze(Pe(b.document)).find((d) => d.layer.id === r.layer)?.layer;
    if (!s || bs(s)) throw new Error(f("runs.notSent"));
    const a = At(b.document), i = await Cr(r.project, ot(r), t, r.version, !1, r.revision ?? null);
    n = !0;
    const c = i.document ?? await Da(r.project, ot(r));
    if (b.project !== r.project || b.document?.id !== r.document) throw new Error(f("runs.notSent"));
    ms.delete(Sc(r)), cw(a, c), Mr(c), ge(f("status.editDone", { version: i.version }));
  }, { edits: e.capture.project });
  return o.status === "applied" ? { status: "applied" } : (Ft("apply runs", o.error), { status: n ? "committed" : o.error instanceof Ce && !Ym(o.error) ? "refused" : "unknown", error: n ? f("runs.committed") : o.error instanceof Ce ? Ls(o.error) : `${f("runs.failed")} ${String(o.error)}` });
}
function QT(e, t) {
  if (t.op !== "update" && t.op !== "rotate") return !1;
  const n = js(e).get(t.id);
  return n ? t.op === "rotate" ? (n.transform.rotation ?? 0) === t.degrees : Object.entries(t).every(([o, r]) => o === "op" || (o === "fill" || o === "color" ? ub(n[o], r) : JSON.stringify(n[o]) === JSON.stringify(r))) : !1;
}
async function ye(e, t, n, o = st(), r) {
  if (!o) return;
  const s = typeof t == "function";
  await Za(
    e,
    ks(o, s ? [] : [t], r),
    async (a, i) => {
      const c = s ? t(i) : t;
      return !c || QT(i, c) ? { version: Me(i), revision: ht(i) ?? void 0 } : Cr(a.project, ot(a), c, Me(i), !1, ht(i));
    },
    { key: s || r ? null : WT(t), onRefusal: n }
  );
}
async function eR(e, t) {
  await fn(e, t);
}
async function fn(e, t, n = st(), o, r) {
  !n || t.length === 0 || await Za(
    e,
    ks(n, t, o),
    (s, a) => eg(s.project, ot(s), e, t, Me(a), ht(a)),
    { needs: r }
  );
}
function fw(e) {
  const t = jc(e.map(({ layer: o, x: r, y: s, width: a, height: i }) => ({ x: r, y: s, width: a, height: i, rotation: o.transform.rotation ?? 0 }))), n = e.length === 1 ? e[0] : null;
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
function yd(e, t, n, o) {
  if (e.button !== 0 || (e.preventDefault(), !b.document || S.canvas.getBoundingClientRect().width === 0) || b.drag && b.drag.pointerId !== e.pointerId || n === "resize" && !lu()) return;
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
    basis: Lr(st(), t.map(({ layer: a }) => a.id)),
    generation: ++$f,
    shift: e.shiftKey,
    alt: e.altKey,
    epoch: 0,
    moved: !1,
    pointer: { x: e.clientX, y: e.clientY },
    start: { left: s.left, top: s.top, scale: Jf() },
    free: e.ctrlKey || e.metaKey,
    marks: [],
    turn: 0,
    ...fw(t),
    preserveSelectionScale: n === "resize" && t.length === 1 && t[0]?.layer.type === "text"
  }, !tR(b.drag)) {
    In !== null && on(), vu(b.drag);
    const a = Zt;
    !b.drag.previewActive && a && a.pending.then(() => {
      b.drag && Zt === a && vu(b.drag);
    });
  }
  try {
    r.setPointerCapture?.(e.pointerId);
  } catch {
    e.isTrusted && sn();
  }
}
function tR(e) {
  return e.mode !== "move" || !b.document || ba === null || In !== Me(b.document) ? !1 : (e.adoptedDelta = ba, e.previewActive = !0, Ic(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0), !0);
}
function Yf(e) {
  return !b.project || !b.document ? null : `${b.project}:${Vn}:${[...e].sort().join(",")}`;
}
function pw() {
  const e = Zt;
  if (Zt = null, !!e) {
    e.baseUrl && !ir.includes(e.baseUrl) && URL.revokeObjectURL(e.baseUrl), e.selectionUrl && !ir.includes(e.selectionUrl) && URL.revokeObjectURL(e.selectionUrl);
    for (const t of e.items ?? []) ir.includes(t.url) || URL.revokeObjectURL(t.url);
  }
}
async function Xf(e) {
  const t = Yf(e);
  if (!t || !b.project || !b.document) return;
  if (Zt?.key === t) return Zt.pending;
  pw();
  const n = b.project, o = Me(b.document), r = Ar(), s = {
    key: t,
    pending: Promise.resolve()
  };
  return Zt = s, s.pending = Promise.all([
    tl(pr(n, o, r, { exclude: e, encode: "fast" })),
    tl(pr(n, o, r, { only: e, encode: "fast" }))
  ]).then(([a, i]) => {
    if (Zt !== s) {
      URL.revokeObjectURL(a), URL.revokeObjectURL(i);
      return;
    }
    s.baseUrl = a, s.selectionUrl = i;
  }).catch(() => {
    Zt === s && (Zt = null);
  }), s.pending;
}
function vu(e) {
  if (e.mode === "resize") {
    Rl(e);
    return;
  }
  const t = Zt;
  if (e.previewActive || t?.key !== Yf(e.ids) || !t.baseUrl || !t.selectionUrl) return;
  const n = document.createElement("img");
  n.id = "drag-preview-base", n.className = "drag-preview-image", n.alt = "", n.src = t.baseUrl;
  const o = document.createElement("img");
  o.id = "drag-preview-selection", o.className = "drag-preview-image drag-preview-selection", o.alt = "", o.src = t.selectionUrl, S.overlay.before(n, o), S.canvasImage.classList.add("drag-preview-hidden"), ir = [t.baseUrl, t.selectionUrl], e.previewActive = !0, Ic(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
}
function on() {
  document.getElementById("drag-preview-base")?.remove(), document.getElementById("drag-preview-selection")?.remove(), document.querySelectorAll("[data-resize-preview-item]").forEach((e) => e.remove()), S.canvasImage.classList.remove("drag-preview-hidden");
  for (const e of ir) URL.revokeObjectURL(e);
  ir = [], In = null, ba = null, pw();
}
function Na(e) {
  return e.handle?.length === 2 && e.origins.length === 1 && e.origins[0]?.layer.type === "image" ? !e.shift : e.shift;
}
function Tc(e) {
  return !e.cancelled && e.generation === $f && Xe(e) && b.document !== null && e.basis !== null && zs(e.basis, At(b.document));
}
function Pa(e) {
  e.capture.hasPointerCapture?.(e.pointerId) && e.capture.releasePointerCapture(e.pointerId);
}
function br() {
  const e = b.drag?.mode === "resize" ? b.drag : Rt;
  e && (e.cancelled = !0, $f += 1, b.drag === e && (b.drag = null), Rt = null, Pa(e), on(), delete S.canvas.dataset.resizePreview, mt());
}
function sn() {
  const e = b.drag;
  if (!e || e.mode === "resize") return br();
  e.cancelled = !0, b.drag = null, Pa(e), e.adoptedDelta ? Ic(e, 0, 0) : on(), mt();
}
function hw(e, t, n) {
  const o = QE(
    e.bounds,
    e.origins.length === 1 ? e.origins[0].rotation : 0,
    e.handle ?? "se",
    t,
    n,
    { ratio: Na(e), centre: e.alt },
    e.origins
  ), r = e.measurement;
  return o && r?.height !== void 0 && r.width === o.width && r.epoch === e.epoch && !Na(e) && (o.y += (o.height - r.height) / 2, o.height = r.height), o && Object.values(o).every(Number.isFinite) ? o : null;
}
function mw(e, t) {
  return e.origins.map((n) => ({ origin: n, next: e.origins.length === 1 ? t : Cy(
    { x: n.absoluteX, y: n.absoluteY, width: n.width, height: n.height },
    e.bounds,
    t,
    !0
  ) }));
}
function nR(e, t) {
  const n = e.origins[0];
  if (e.origins.length !== 1 || n?.layer.type !== "text" || Na(e) || e.handle !== "e" && e.handle !== "w" || t.width === e.bounds.width || e.measurement?.width === t.width && e.measurement.epoch === e.epoch) return;
  const o = { width: t.width, epoch: e.epoch, pending: Promise.resolve(), height: void 0 };
  e.measurement = o, o.pending = Zm(e.project, n.id, t.width).then((r) => {
    if (!Tc(e) || e.measurement !== o || e.epoch !== o.epoch || Na(e)) return;
    const s = Math.max(1, Math.ceil(r.height));
    Number.isFinite(s) && (o.height = s, b.drag === e && Rc(e));
  }).catch(() => {
  });
}
function na(e) {
  (e.previewActive || In !== null || document.querySelector(".drag-preview-image")) && on(), e.previewActive = !1, S.canvas.dataset.resizePreview = "handles-only";
}
function Rl(e) {
  if (!b.document || e.cancelled || !Tc(e)) return;
  const t = e.next, n = e1(b.document, e.ids), o = t ? mw(e, t) : [], r = o.some(({ origin: u, next: p }) => [
    { x: u.absoluteX, y: u.absoluteY, width: u.width, height: u.height },
    p
  ].some((h) => {
    const m = Cf({ ...h, rotation: u.rotation });
    return m.x < 0 || m.y < 0 || m.x + m.width > b.document.canvas.width || m.y + m.height > b.document.canvas.height;
  })), s = S.canvasImage.getBoundingClientRect(), a = s.width === b.document.canvas.width && s.height === b.document.canvas.height, i = [...$n].some((u) => Xe(u.target) && Ja(u));
  if (!t || !n || r || !a || i) {
    na(e);
    return;
  }
  const c = Zt;
  if (!c || c.key !== Yf(e.ids) || !c.baseUrl) {
    na(e), Xf(e.ids).then(() => {
      b.drag === e && Rl(e);
    });
    return;
  }
  if (!c.items) {
    na(e), c.itemsPending ??= (async () => {
      const u = [];
      try {
        for (const p of n) u.push({ id: p.id, url: await tl(pr(e.project, e.version, Ar(), { only: [p.id], encode: "fast" })) });
        if (Zt !== c) {
          for (const p of u) URL.revokeObjectURL(p.url);
          return;
        }
        c.items = u, b.drag === e && Rl(e);
      } catch {
        for (const p of u) URL.revokeObjectURL(p.url);
      }
    })();
    return;
  }
  const d = c.items.map((u) => {
    const p = o.find(({ origin: h }) => h.id === u.id);
    return t1(
      p.origin.layer,
      { x: p.origin.absoluteX, y: p.origin.absoluteY, width: p.origin.width, height: p.origin.height },
      p.next
    );
  });
  if (d.some((u) => !u)) {
    na(e);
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
function Rc(e) {
  if (!Tc(e)) {
    Zf(e);
    return;
  }
  const t = hw(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
  if (e.invalid = t === null, e.next = t ?? void 0, !t) {
    na(e);
    return;
  }
  nR(e, t);
  const n = S.overlay.querySelector(".handle-box");
  n && b.document && (n.style.left = `${t.x / b.document.canvas.width * 100}%`, n.style.top = `${t.y / b.document.canvas.height * 100}%`, n.style.width = `${t.width / b.document.canvas.width * 100}%`, n.style.height = `${t.height / b.document.canvas.height * 100}%`), Rl(e);
}
function Ic(e, t, n) {
  if (e.mode === "resize") {
    Rc(e);
    return;
  }
  if (!b.document || !e.previewActive) return;
  const o = document.getElementById("drag-preview-selection");
  if (!o) return;
  const r = b.document.canvas;
  o.style.transformOrigin = "0 0", e.mode === "move" ? o.style.transform = `translate(${((e.adoptedDelta?.x ?? 0) + t) / r.width * 100}%, ${((e.adoptedDelta?.y ?? 0) + n) / r.height * 100}%)` : (o.style.transformOrigin = `${(e.bounds.x + e.bounds.width / 2) / r.width * 100}% ${(e.bounds.y + e.bounds.height / 2) / r.height * 100}%`, o.style.transform = `rotate(${e.turn}deg)`);
}
function Jf() {
  const e = S.canvas.getBoundingClientRect();
  return b.document && e.width !== 0 ? b.document.canvas.width / e.width : 1;
}
function gw(e) {
  const t = b.drag;
  if (!t) return !1;
  const n = e.type === "keydown";
  if (e.key === "Escape")
    return n && (e.preventDefault(), sn()), !0;
  if (e.key === "Control" || e.key === "Meta") {
    const o = n || e.ctrlKey || e.metaKey;
    return o !== t.free && (t.free = o, Cs(t)), !0;
  }
  return e.key !== "Shift" && e.key !== "Alt" ? !1 : (vw(t, e.key === "Shift" ? n : e.shiftKey, e.key === "Alt" ? n : e.altKey), Cs(t), !0);
}
function vw(e, t, n) {
  e.shift === t && e.alt === n || (e.shift = t, e.alt = n, e.epoch += 1, e.measurement = void 0);
}
function oR() {
  const e = wr(), t = Os(), n = S.canvas.getBoundingClientRect(), o = Jf(), r = Math.floor((e.left + t.left - n.left) * o), s = Math.floor((e.top + t.top - n.top) * o);
  return {
    x: r,
    y: s,
    width: Math.ceil((e.left + e.width - t.right - n.left) * o) - r,
    height: Math.ceil((e.top + e.height - t.bottom - n.top) * o) - s
  };
}
function dm(e) {
  const { snap: t, guides: n, margins: o } = kr();
  if (!b.document || e.free || !t || e.mode === "resize" && e.origins.some(({ rotation: i }) => i % 360 !== 0)) return null;
  const r = Bf(b.document), s = oR(), a = `${Vn}:${n}:${o}:${Object.values(s).join()}:${r === b.document.canvas ? "" : JSON.stringify(r.guides)}`;
  return e.snap?.key !== a && (e.snap = { key: a, lines: rb({ canvas: r, layers: Pe(b.document), moving: new Set(e.ids), guides: n, margins: o, view: s }) }), e.snap.lines;
}
function um({ marks: e, ids: t }) {
  return (n) => {
    if (!e.length) return !0;
    const o = rb({ canvas: n.canvas, layers: Pe(n), moving: new Set(t), guides: !0, margins: !0 });
    return e.every((r) => zN(o, r));
  };
}
function rR(e) {
  if (!b.document || !Xe(e)) return !1;
  const t = ze(Pe(b.document)), n = e.ids.flatMap((o) => {
    const r = t.find(({ layer: u }) => u.id === o), s = r ? Kf(t, r.parent) : null;
    if (!r || !s || !kt(r.layer)) return [];
    const { x: a, y: i, width: c, height: d } = r.layer.transform;
    return [{ layer: r.layer, x: a + s.x, y: i + s.y, width: c, height: d }];
  });
  return n.length !== e.ids.length ? !1 : (Object.assign(e, fw(n)), !0);
}
function Zf(e) {
  const t = e.cancelled || e.basis?.broken || !Xe(e);
  b.drag ? sn() : br(), !t && (jb(), ge(f("status.layersChanged"), "error"));
}
function yw() {
  const e = b.drag ?? Rt;
  if (!(!e || !b.document)) {
    if (!e.basis || !zs(e.basis, At(b.document)) || !rR(e)) {
      Zf(e);
      return;
    }
    if (e.version = Me(b.document), e.snap = void 0, b.drag !== e) return Rc(e);
    !e.previewActive && e.mode !== "resize" && Xf(e.ids).then(() => {
      b.drag === e && vu(e);
    }), e.moved && Cs(e);
  }
}
let Ys = { key: "", nodes: [] };
function bw(e) {
  if (!b.document) return;
  const { canvas: t } = b.document, n = e.map(({ axis: o, at: r }) => `${o}${r}`).join();
  if (!(n === Ys.key && Ys.nodes.every((o) => o.isConnected))) {
    for (const o of Ys.nodes) o.remove();
    Ys = { key: n, nodes: e.map(({ axis: o, at: r }) => {
      const s = document.createElement("div");
      return s.className = `smart-guide ${o}`, s.dataset.position = String(r), s.dataset.paper = k0(t.background) ? "dark" : "light", s.style[o === "vertical" ? "left" : "top"] = Jm(t, { axis: o, position: r }), s;
    }) }, S.overlay.append(...Ys.nodes);
  }
}
function Cs(e, t) {
  if (!b.document || (t && (e.pointer = { x: t.clientX, y: t.clientY }, e.free = t.ctrlKey || t.metaKey, e.mode === "resize" && vw(e, t.shiftKey, t.altKey)), !e.moved && Math.hypot(e.pointer.x - e.startX, e.pointer.y - e.startY) <= ON)) return;
  const n = S.canvas.getBoundingClientRect();
  if (n.width === 0) return;
  e.moved = !0;
  const o = Jf(), { start: r } = e, s = (d, u, p, h) => o === r.scale ? (d - u - (p - h)) * o : (d - p) * o - (u - h) * r.scale;
  let a = s(e.pointer.x, e.startX, n.left, r.left), i = s(e.pointer.y, e.startY, n.top, r.top);
  if (e.marks = [], e.mode === "move")
    ({ dx: a, dy: i, marks: e.marks } = FN(e.box, a, i, dm(e), Mh * o));
  else if (e.mode === "resize") {
    const d = dm(e);
    d && ({ dx: a, dy: i, marks: e.marks } = _N(e.box, e.handle ?? "se", a, i, { ratio: Na(e), centre: e.alt }, d, Mh * o));
  } else {
    const d = { x: e.bounds.x + e.bounds.width / 2, y: e.bounds.y + e.bounds.height / 2 }, u = { x: (e.startX - r.left) * r.scale - d.x, y: (e.startY - r.top) * r.scale - d.y };
    e.turn = (Math.atan2(u.y + i, u.x + a) - Math.atan2(u.y, u.x)) * 180 / Math.PI;
  }
  if (e.lastDelta = { x: a, y: i }, Ic(e, a, i), e.mode === "resize") {
    if (b.drag !== e) return;
    e.marks = e.next ? BN(e.next, e.marks) : [];
  }
  bw(e.marks);
  const c = S.overlay.querySelector(".handle-box");
  c && (e.mode === "move" ? (c.style.left = `${(e.bounds.x + a) / b.document.canvas.width * 100}%`, c.style.top = `${(e.bounds.y + i) / b.document.canvas.height * 100}%`) : e.mode === "rotate" && (c.style.transform = `rotate(${(e.origins.length === 1 ? e.origins[0].rotation : 0) + e.turn}deg)`));
}
function ww(e) {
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
  if (bw([]), t.mode === "resize") {
    if (t.lastDelta ??= { x: 0, y: 0 }, Rc(t), b.drag = null, Rt = t, Pa(t), await t.measurement?.pending, Rt !== t) return;
    if (!Tc(t)) {
      Zf(t);
      return;
    }
    if (t.invalid) {
      br();
      return;
    }
    const s = hw(t, t.lastDelta.x, t.lastDelta.y);
    if (!s) {
      br();
      return;
    }
    if (s.x === t.bounds.x && s.y === t.bounds.y && s.width === t.bounds.width && s.height === t.bounds.height) {
      Rt = null, on(), mt();
      return;
    }
    const a = [];
    for (const { origin: i, next: c } of mw(t, s)) {
      const d = c.x - i.absoluteX, u = c.y - i.absoluteY;
      (d !== 0 || u !== 0) && a.push({ op: "move", id: i.id, dx: d, dy: u }), (c.width !== i.width || c.height !== i.height) && a.push({ op: "resize", id: i.id, width: c.width, height: c.height });
    }
    if (Rt = null, !a.length) {
      on(), mt();
      return;
    }
    In = t.previewActive ? t.version + 1 : null, ba = null, await fn("resize selection", a, t, t.basis, um(t)), delete S.canvas.dataset.resizePreview;
    return;
  }
  b.drag = null, Pa(t);
  const { x: n, y: o } = t.lastDelta ?? { x: 0, y: 0 }, r = t.mode === "move" ? n === 0 && o === 0 ? [] : ww(t.ids).map((s) => ({ op: "move", id: s, dx: n, dy: o })) : t.turn ? t.origins.map((s) => ({ op: "rotate", id: s.id, degrees: Math.round((s.rotation + t.turn) * 10) / 10 })) : [];
  if (!r.length) {
    In === null && on();
    return;
  }
  In = Me(b.document) + 1, ba = t.mode === "move" ? { x: (t.adoptedDelta?.x ?? 0) + n, y: (t.adoptedDelta?.y ?? 0) + o } : null, fn(t.mode === "move" ? "move selection" : "rotate selection", r, t, t.basis, um(t));
});
window.addEventListener("pointercancel", (e) => {
  b.drag?.pointerId === e.pointerId && sn();
});
window.addEventListener("lostpointercapture", (e) => {
  b.drag?.pointerId === e.pointerId && sn();
}, !0);
window.addEventListener("blur", sn);
function Es() {
  if (!b.document) return [];
  const e = ze(Pe(b.document));
  return e.flatMap(({ layer: t, parent: n }) => {
    if (!An().includes(t.id)) return [];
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
function fm(e = Es()) {
  if (e.length === 0) return null;
  if (e.length === 1) {
    const t = e[0];
    return { x: t.x, y: t.y, width: t.width, height: t.height };
  }
  return jc(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function xw(e = Es()) {
  return e.length === 0 ? null : jc(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function Qf(e) {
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
function sR() {
  const e = wr();
  return { x: e.left + e.width / 2, y: e.top + e.height / 2 };
}
function jw() {
  if (!b.document) return;
  yl.reposition(), S.stageViewport.classList.add("has-canvas"), S.stageViewport.classList.toggle("at-fit", b.zoom === null), S.stage.classList.add("has-canvas");
  const e = Os(), t = Ef(b.document.canvas, b.zoom ?? Ya(e)), n = wr();
  fu = { width: n.width, height: n.height };
  const o = My(n, e, Jb, window.devicePixelRatio || 1), r = Fb(o, zb(t));
  Hf = { insets: e, margins: r, pasteboard: o }, jl = t.scale, cr = t, yr = { x: e.left + r.left, y: e.top + r.top }, S.canvas.style.width = `${t.width}px`, S.canvas.style.height = `${t.height}px`, S.canvas.style.margin = `${r.top}px ${r.right}px ${r.bottom}px ${r.left}px`, S.canvas.style.setProperty("--canvas-scale", String(t.scale)), S.stage.style.width = `${e.left + r.left + t.width + r.right + e.right}px`, S.stage.style.height = `${e.top + r.top + t.height + r.bottom + e.bottom}px`, _b(t);
}
function aR() {
  S.stageViewport.classList.remove("has-canvas", "at-fit"), S.stage.classList.remove("has-canvas"), S.stage.style.width = "", S.stage.style.height = "", S.canvas.style.margin = "";
}
let bd = null;
function iR() {
  const e = window.devicePixelRatio || 1;
  if (bd?.density !== e) {
    const t = document.createElement("div");
    t.className = "stage-scroll-probe", t.style.cssText = "position:absolute;top:0;left:0;width:100px;height:100px;overflow:scroll;visibility:hidden;contain:strict", document.body.append(t), bd = { density: e, x: t.offsetWidth - t.clientWidth, y: t.offsetHeight - t.clientHeight }, t.remove();
  }
  return bd;
}
function lR() {
  if (!b.document) return { x: 0, y: 0 };
  const e = Os(), t = Ef(b.document.canvas, b.zoom ?? Ya(e));
  return {
    x: e.left + (S.stageViewport.clientWidth - e.left - e.right - t.width) / 2,
    y: e.top + (S.stageViewport.clientHeight - e.top - e.bottom - t.height) / 2
  };
}
function ep(e) {
  const t = window.devicePixelRatio || 1, n = (o) => Math.round(o * t) / t;
  S.stageViewport.scrollLeft = n(yr.x - e.x), S.stageViewport.scrollTop = n(yr.y - e.y), so = { left: S.stageViewport.scrollLeft, top: S.stageViewport.scrollTop }, Ds(!0);
}
function Qa() {
  if (!b.document || !so) return !1;
  const e = S.stageViewport.scrollLeft, t = S.stageViewport.scrollTop;
  return Math.abs(e - so.left) < 0.75 && Math.abs(t - so.top) < 0.75 ? !1 : (so = { left: e, top: t }, b.pan = { x: yr.x - e, y: yr.y - t }, !0);
}
function tp(e) {
  const t = e === null ? f("canvas.zoomFit") : `${le(Math.round(e * 100))}%`;
  S.zoomValue.textContent !== t && (S.zoomValue.textContent = t);
}
function Ns() {
  b.document && (Un(), Qa(), jw(), ep(b.pan ?? lR()), tp(b.zoom), S.zoomValue.title = b.zoom === null ? f("canvas.zoomFitPercent", { percent: le(Math.round(Ya() * 100)) }) : f("canvas.zoomResetFit"), Ds());
}
function Mc() {
  !b.document || S.canvas.hidden || (b.zoom === null && (b.pan = null), Ns(), wo());
}
function Sw() {
  fo !== 0 && window.cancelAnimationFrame(fo), fo = 0, Mt = null, S.canvas.style.transform = "", S.canvas.classList.remove("camera-moving"), window.clearTimeout(Bo), Bo = 0, Ga.clearWaiting(), oo.clearWaiting(), pu = null, so = null, Hf = null, cr = null, zt.layout(null), Nn();
}
function wo() {
  window.clearTimeout(Bo), Bo = window.setTimeout(() => {
    Bo = 0, Un(), RT(), Ds(), Nn();
  }, CT), Nn();
}
function Ac() {
  if (!b.document || S.canvas.hidden) return null;
  const e = Mt;
  if (e) {
    if (e.stale) {
      const o = S.canvas.getBoundingClientRect();
      e.left = o.left - e.painted.x, e.top = o.top - e.painted.y, e.view = wr(), e.stale = !1;
    }
    return e;
  }
  const t = Qf(S.canvas);
  if (t.width <= 0 || t.height <= 0) return null;
  const n = Xa();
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
function kw(e) {
  const t = Hf;
  if (!t || !b.document) return;
  const n = e.zoomed ? Ef(b.document.canvas, e.zoom) : { width: e.width, height: e.height };
  let o = e.view, r = t.margins;
  if (e.zoomed && b.zoom === null) {
    const i = iR();
    o = { ...o, width: Math.max(1, o.width - i.x), height: Math.max(1, o.height - i.y) }, r = My(o, t.insets, Jb, window.devicePixelRatio || 1);
  } else e.zoomed && (r = t.pasteboard);
  e.zoomed && "scale" in n && (r = Fb(r, zb(n)));
  const s = f1(o, n, t.insets, r), a = (i, c) => Math.min(c.max, Math.max(c.min, i));
  e.x = a(e.left + e.x, s.left) - e.left, e.y = a(e.top + e.y, s.top) - e.top;
}
function Cw() {
  fo === 0 && (fo = window.requestAnimationFrame(() => {
    fo = 0, cR();
  }));
}
function cR() {
  const e = Mt;
  e && (S.canvas.style.transform = `translate3d(${e.x}px, ${e.y}px, 0) scale(${e.zoom / e.from})`, e.painted = { x: e.x, y: e.y }, e.zoomed && tp(e.zoom), Ds(!0));
}
function dR(e, t, n) {
  const o = Ac();
  o && (Ew(o, o.zoom * e, t, n), Cw(), wo());
}
function Ew(e, t, n, o) {
  const r = dl(t), s = r / e.zoom;
  s !== 1 && (e.x = n - e.left - (n - e.left - e.x) * s, e.y = o - e.top - (o - e.top - e.y) * s, e.zoom = r, e.zoomed = !0), kw(e);
}
function uR(e, t) {
  const n = Ac();
  if (!n) {
    S.stageViewport.scrollLeft -= e, S.stageViewport.scrollTop -= t;
    return;
  }
  (e !== 0 || t !== 0) && vT(), n.x += e, n.y += t, kw(n), Cw(), wo();
}
function Un() {
  const e = Mt;
  e && (e.stale && Ac(), Mt = null, fo !== 0 && window.cancelAnimationFrame(fo), fo = 0, S.canvas.style.transform = "", S.canvas.classList.remove("camera-moving"), b.document && (e.zoomed && (b.zoom = e.zoom), b.pan = {
    x: e.left + e.x - e.view.left,
    y: e.top + e.y - e.view.top
  }, jw(), ep(b.pan), tp(b.zoom), S.zoomValue.title = b.zoom === null ? f("canvas.zoomFitPercent", { percent: le(Math.round(Ya() * 100)) }) : f("canvas.zoomResetFit"), Nn()));
}
function Fs(e, t = sR()) {
  if (!b.document) return;
  if (Un(), e === null) {
    b.zoom = null, b.pan = null, Ns(), wo();
    return;
  }
  const n = Ac();
  n ? (Ew(n, e, t.x, t.y), n.zoomed = !0, n.zoom = dl(n.zoom), Un()) : (b.zoom = dl(e), Ns()), wo();
}
function xr(e) {
  const t = st();
  if (!b.document || !t) return;
  const n = ze(Pe(b.document)), o = n.find(({ layer: y }) => y.id === e), r = o?.layer;
  if (r?.type !== "text" || !kt(r)) return;
  const s = Wf(n, o?.parent ?? null), a = Lr(t);
  if (!s || !a) return;
  S.overlay.querySelector(".inline-text-editor")?.remove();
  const i = fR(t, r.id), c = Ni.get(i), d = c !== void 0 && c.from !== r.text, u = document.createElement("textarea");
  u.className = "inline-text-editor", u.value = c?.text ?? r.text, u.setAttribute("aria-label", f("canvas.editText")), u.dataset.i18nAttr = "aria-label:canvas.editText", u.style.left = `${(r.transform.x + s.x) / b.document.canvas.width * 100}%`, u.style.top = `${(r.transform.y + s.y) / b.document.canvas.height * 100}%`, u.style.width = `${r.transform.width / b.document.canvas.width * 100}%`, u.style.height = `${r.transform.height / b.document.canvas.height * 100}%`, u.style.transformOrigin = "center", u.style.transform = `rotate(${r.transform.rotation ?? 0}deg)`, u.style.fontFamily = r.fontFamily, u.style.fontSize = `max(12px, calc(${r.fontSize}px * var(--canvas-scale, 1)))`, u.style.lineHeight = String(r.lineHeight ?? 1.2), u.style.textAlign = r.align ?? "left", u.style.color = sT(r.color) ?? "#000000", S.overlay.append(u);
  const p = document.createElement("p");
  d && (p.id = "text-draft-warning", p.className = "inline-text-warning", p.setAttribute("role", "alert"), p.dataset.i18n = "status.textDraftOld", p.textContent = f("status.textDraftOld"), p.style.left = u.style.left, p.style.top = u.style.top, u.setAttribute("aria-describedby", p.id), S.overlay.append(p));
  const h = b;
  h.editingText = { id: r.id, original: r.text }, un.add(a), u.focus(), u.select();
  let m = !1;
  const v = (y) => {
    if (m) return;
    m = !0;
    const x = u.value;
    if (u.remove(), p.remove(), h.editingText = null, Il = null, un.delete(a), y === "leave" && d && x !== r.text) {
      Ni.set(i, { text: x, from: c.from }), ge(f("status.textKept"), "error"), mt();
      return;
    }
    if (Ni.delete(i), y === "discard" || x === r.text) return mt();
    ye("edit text", { op: "update", id: r.id, text: x }, (w) => {
      const C = b.document && Xe(t) ? b.document : null, j = C && ze(Pe(C)).find((k) => k.layer.id === r.id)?.layer;
      if (!(j?.type === "text" && j.text === x)) {
        if (C && !j) {
          ge(f("status.textLayerGone", { text: x }), "error");
          return;
        }
        Ni.set(i, { text: x, from: r.text }), j?.type === "text" && !b.drag && !Rt && !b.editingText && !Ct.size && xr(j.id), b.editingText?.id !== r.id ? ge(f("status.textKept"), "error") : w instanceof Ce && w.code === "versionConflict" && ge(f("status.textKeptOpen"), "error");
      }
    }, t, a);
  };
  Il = () => v("leave"), u.addEventListener("keydown", (y) => {
    y.key === "Escape" ? (y.preventDefault(), v("discard")) : y.key === "Enter" && (y.ctrlKey || y.metaKey) && (y.preventDefault(), v("save"));
  }), u.addEventListener("blur", () => v("leave"));
}
let Il = null;
const Ni = /* @__PURE__ */ new Map(), fR = (e, t) => `${e.project}
${e.document}
${t}`;
function ei(e) {
  let t = $a() ? Yt.get("popover") : void 0;
  const n = b.document;
  if (t && !(n && Xe(t.target) && ze(Pe(n)).some(({ layer: r }) => t.ids.includes(r.id))) && (tg(!1), t = void 0), !t) return sl(() => pm(e, null));
  const o = Vo;
  Vo = t;
  try {
    sl(() => pm(xt(), t));
  } finally {
    Vo = o;
  }
}
function pm(e, t) {
  for (const s of wd) s();
  wd = [];
  const n = Es(), o = fm(n);
  if (!o || e.length === 0) return;
  const r = [
    ["X", o.x, "x"],
    ["Y", o.y, "y"],
    ["W", o.width, "width"],
    ["H", o.height, "height"],
    ["°", e.length === 1 ? e[0]?.transform.rotation ?? 0 : 0, "rotation"]
  ];
  for (const [s, a, i] of r) {
    const c = Wt(S.positionFields, {
      id: `position-${i}`,
      label: s,
      type: "number",
      scrub: i === "width" || i === "height" ? { min: 1 } : {},
      value: String(Math.round(a * 10) / 10),
      className: "position-field-input",
      disabled: e.some((u) => !kt(u)) || i === "rotation" && e.length > 1,
      onCommit: (u) => {
        const p = Number(u);
        Number.isFinite(p) && !bo(t, () => d(p)) && rt();
      }
    }), d = (u) => {
      const p = Es(), h = fm(p), m = xt();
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
              const M = await Zm(k.project, w, u).then((L) => Math.max(1, Math.ceil(L.height)), () => C);
              return eg(
                k.project,
                ot(k),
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
            } : Cy(w, h, y), j = C.x - w.x, k = C.y - w.y;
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
    wd.push(c);
  }
}
let wd = [];
function xo(e) {
  const t = e ?? !$a();
  if (tg(t), !t) return;
  yo("popover"), ei(xt());
  const o = S.inspector.querySelector(".position-button")?.getBoundingClientRect(), r = S.inspector.getBoundingClientRect().left + 8, s = S.structure.getBoundingClientRect().left, a = (o?.right ?? r + 320) - 320;
  S.positionPopover.style.left = `${Math.max(r, Math.min(s - 332, a))}px`, S.positionPopover.style.top = `${Math.min(window.innerHeight - 520, (o?.bottom ?? 100) + 8)}px`, S.positionPopover.querySelector("[data-canvas-anchor]")?.focus();
}
const Nw = "assemblash-layer-clipboard-v1";
function Ml() {
  if (!b.project || !b.document || An().length === 0) return !1;
  const e = ze(Pe(b.document)), t = new Set(An()), n = e.filter(({ layer: o, parent: r }) => t.has(o.id) && (!r || !t.has(r))).map(({ layer: o }) => structuredClone(o));
  return sessionStorage.setItem(Nw, JSON.stringify({ project: b.project, layers: n })), ge(Be("editor.copiedLayers", n.length)), n.length > 0;
}
function Pw() {
  if (!b.project) return null;
  try {
    const e = JSON.parse(sessionStorage.getItem(Nw) ?? "null");
    return e?.project === b.project && Array.isArray(e.layers) ? e.layers : null;
  } catch {
    return null;
  }
}
function Tw() {
  const e = Pw();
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
function Al(e = "delete selection") {
  const t = xt();
  t.length === 0 || t.some((n) => !kt(n)) || fn(e, t.map((n) => ({ op: "delete", id: n.id })));
}
function Pi(e) {
  const t = An()[0];
  if (!b.document || !t || An().length !== 1) return;
  const n = (o) => {
    const r = ze(Pe(o)), s = r.find(({ layer: p }) => p.id === t);
    if (!s || !kt(s.layer)) return null;
    const a = s.parent ? r.find(({ layer: p }) => p.id === s.parent)?.layer : null, i = a?.type === "group" ? a.children ?? [] : Pe(o), c = i.findIndex((p) => p.id === t), d = i.length - 1, u = { front: d, forward: Math.min(d, c + 1), backward: Math.max(0, c - 1), back: 0 }[e];
    return u === c ? null : { op: "reorder", id: t, to: s.parent ? { at: "in", parent: s.parent, index: u } : { at: "root", index: u } };
  };
  !$n.size && !n(b.document) || ye(`send ${e}`, n);
}
function Ta(e, t) {
  Kt.open(Lc(xt(), yo("menu")), e, t);
}
function Lc(e, t) {
  const n = e.length > 0 && e.every(kt), o = e.length === 1 ? e[0] : null, r = [], s = (c, d, u, p = !1, h) => {
    r.push({ kind: "item", key: c, icon: d, disabled: p, run: () => {
      bo(t, u, h);
    } });
  }, a = () => {
    r.push({ kind: "separator" });
  };
  o?.type === "text" && (s("context.editText", "ph-pencil-simple", () => xr(o.id), !n, "layers"), a()), s("context.cut", "ph-scissors", () => {
    Ml() && Al("cut layers");
  }, !n), s("context.copy", "ph-copy", () => {
    Ml();
  }, e.length === 0, "layers"), s("context.paste", "ph-clipboard-text", Tw, !Pw(), "page"), s("context.duplicate", "ph-copy-simple", () => {
    fn("duplicate", e.map((c) => ({ op: "duplicate", id: c.id })));
  }, !n), s("context.delete", "ph-trash", () => Al(), !n), a(), s("context.bringFront", "ph-arrow-line-up", () => Pi("front"), !o || !n), s("context.bringForward", "ph-arrow-up", () => Pi("forward"), !o || !n), s("context.sendBackward", "ph-arrow-down", () => Pi("backward"), !o || !n), s("context.sendBack", "ph-arrow-line-down", () => Pi("back"), !o || !n), a(), s("context.group", "ph-stack", () => {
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
    Jo("layers");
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
  const t = xt(), n = t.map((a) => a.id);
  if (t.length !== 1) {
    ye("align selection", { op: "align", ids: n, edge: e });
    return;
  }
  const o = xw(Es());
  if (!o) return;
  let r = 0, s = 0;
  e === "left" && (r = -o.x), e === "centerHorizontal" && (r = b.document.canvas.width / 2 - (o.x + o.width / 2)), e === "right" && (r = b.document.canvas.width - (o.x + o.width)), e === "top" && (s = -o.y), e === "centerVertical" && (s = b.document.canvas.height / 2 - (o.y + o.height / 2)), e === "bottom" && (s = b.document.canvas.height - (o.y + o.height)), (r !== 0 || s !== 0) && ye("align layer to canvas", { op: "move", id: t[0].id, dx: r, dy: s });
}
function Ll(e) {
  sn(), Ue("open", () => oi(e), "read");
}
const ti = /* @__PURE__ */ new Map();
let Rw = [];
function $c(e) {
  return e.record.state.document?.name ?? ti.get(e.id) ?? e.id;
}
const Iw = Z("project-tabs-root"), ur = new yb(Iw, () => !Ct.active && Eb()), pR = LN({
  images: ur,
  activate: (e) => {
    ce.active?.id !== e && (sn(), Ue("switch tab", () => oi(e), "read"));
  },
  close: (e) => {
    sn(), Ue("close tab", () => mR(e));
  },
  move: (e, t) => {
    ce.move(e, t) && (gn(), ho());
  }
}, Iw);
function gn() {
  pR.setTabs(ce.all.map((e) => ({
    id: e.id,
    name: $c(e),
    active: e === ce.active,
    changed: e.changed,
    group: e.group,
    revision: e.record.state.document ? e.record.thumbnailRevision : null
  }))), S.home.setAttribute("aria-pressed", String(ce.active === null));
}
async function hR(e) {
  const n = (await L0(e)).pages.map((s) => s.project), o = CN(n, ce.all.map((s) => s.id));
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
    for (const s of o.toOpen) r.push([s, await Fu(s, Er(s))]);
  } catch (s) {
    for (const [a] of r) await Xm(a).catch(() => !1);
    throw s;
  }
  ni();
  for (const [s, a] of r) {
    const { entry: i } = ce.open(s, () => Af(s));
    i.record.state.document = a, i.record.thumbnailRevision++;
  }
  ce.arrange(o.order), ce.setGroup(e, o.pages), await Ps(ce.find(o.pages[0])), ho(), ge(f("pageSets.opened", { set: e, count: o.pages.length }));
}
let yu = Promise.resolve();
function Mw(e) {
  e.layerQuery = wa, e.historySnapshot = Pn, e.activeDock = gs, e.addSection = S.addPanel.classList.contains("collapsed") ? null : Ia, e.templateDraft = go.draft(), e.templateOpen = e.addSection === "add-template-section" && S.openTemplates.hidden, Dt?.keep();
}
Fn.configure({
  status: zf,
  discard: nb,
  canSave: wN,
  failedWrites: () => ru,
  async save(e, t) {
    const n = await Ct.outcome("save tabs", async () => {
      if (ru !== t || b.drag || Rt || b.editingText || document.querySelector("[data-scrubbing], [data-unapplied-paint]") || [...ms.values()].some((s) => s.pending))
        throw new Error("unfinished edit");
      Un(), Qa(), ce.active && Mw(ce.active.record);
      const o = Aw();
      await yu, await Gm(o);
      const r = Tf(await zm());
      if (r.active !== o.active || JSON.stringify(r.projects) !== JSON.stringify(o.projects))
        throw new Error("the workspace did not confirm the open tabs");
      bN({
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
function Aw() {
  const e = ce.serialize();
  return e.active === null && rn !== null && ce.has(rn) && (e.active = rn), e;
}
function ho() {
  const e = Aw();
  yu = yu.then(() => Gm(e)).catch((t) => {
    console.error("could not save the open tabs", t);
  });
}
function ni() {
  _n.close(), IR(), Il?.();
  const e = ce.active;
  if (!e) return;
  const t = e.record;
  sn(), vo.cancel(), Un(), Qa(), Sw(), Mw(t), b.drag = null, Kt.close(), xo(!1), on(), Lw(), qi++, uu++, hu++, To.clear();
}
function Lw() {
  kl(null), Wi = null, delete S.canvasImage.dataset.previewName, Sl = null, po = null, xs();
}
function fr(e) {
  e?.id !== b.project && ro.close(), ce.activate(e?.id ?? null), e && (Du(e.id), Mn.snapshot().visible && (Mn.hide(), Ia === "add-fonts-section" && Wn()), S.canvasEmpty.hidden = !0), rn = null;
  const t = e?.record;
  if (b = t?.state ?? Mf(null), Wd(null), lb(b.document), Wm(b.project, b.document), wa = t?.layerQuery ?? "", Pn = t?.historySnapshot ?? null, gs = t?.activeDock ?? "layers", t && !hm) {
    hm = !0;
    const n = Js("view");
    if ((n === "history" || n === "activity" || n === "properties") && (gs = n), !pn()) {
      const o = Js("drawer");
      o === "closed" ? t.addSection = null : o && Ra.some(([r]) => r === o) && (t.addSection = o);
    }
    S.structure.classList.toggle("dock-closed", Js("dock") === "closed"), S.dockToggle.setAttribute("aria-expanded", String(Oc())), wu = Js("panels") === "hidden";
  }
  if ($r(), Xo.setCurrentProject(e?.id ?? null), t && t.addSection !== void 0) {
    if (t.addSection === null) Wn();
    else if (t.addSection !== Ia || S.addPanel.classList.contains("collapsed")) {
      const n = Ra.find(([o]) => o === t.addSection);
      n && _s(n[0], n[2]);
    }
  }
  gn();
}
async function oi(e) {
  const t = ce.active, n = rn;
  if (e && !ce.has(e) && !sp()) return;
  if (t && t.id === e) {
    b.selection = [], on(), await bu();
    return;
  }
  if (ni(), e === null) {
    fr(null), as(), ho();
    return;
  }
  const o = ce.find(e);
  if (o) {
    await Ps(o), ho();
    return;
  }
  const { entry: r } = ce.open(e, () => Af(e));
  try {
    fr(r), await bu();
  } catch (s) {
    throw ce.close(r.id), fr(null), rn = n, t && ce.has(t.id) ? await Ps(t).catch(() => as()) : as(), s;
  }
  gn(), ho();
}
async function Ps(e) {
  fr(e);
  const t = e.record;
  if (!b.document) {
    await bu(t.templateDraft);
    return;
  }
  try {
    await Et();
  } catch (n) {
    throw Mr(b.document), n;
  }
  await go.projectChanged(t.templateDraft), t.addSection === "add-template-section" && zc(t.templateOpen), Dc(), gn(), ge(f("projects.opened", { name: $c(e) }));
}
async function mR(e) {
  const t = ce.find(e);
  if (!t) return;
  const n = $c(t), o = ce.active === t;
  o && ni();
  const { next: r } = ce.close(e);
  rn === e && (rn = ce.all[0]?.id ?? null), ur.forget(e), gn();
  const s = Ou(e);
  o && await Qb(), await s, _f(e), await Xm(e), o && (r ? await Ps(r) : (fr(null), as())), ho(), ge(f("tabs.closed", { name: n }));
}
async function gR(e) {
  const t = ce.find(e);
  if (!t) return;
  const n = ce.active === t;
  n && ni();
  const { next: o } = ce.close(e);
  rn === e && (rn = ce.all[0]?.id ?? null), ur.forget(e), Ou(e), _f(e), Hl(e, null), n && (o ? await Ps(o) : (fr(null), as())), gn(), ho();
}
async function vR(e, t, n) {
  const o = n ? { projects: n.tabs.map((s) => s.id), active: n.active } : Tf(t);
  for (const s of o.projects)
    if (!(ce.has(s) || e && e.size <= Mo && !e.has(s)))
      try {
        const a = await Fu(s, await kc(s));
        Oa(s, ot({ project: s, document: a.id }));
        const { entry: i } = ce.open(s, () => Af(s));
        i.record.state.document = a;
        const c = n?.tabs.find((d) => d.id === s && d.document === a.id);
        if (c && n) {
          i.changed = c.changed, i.group = c.group, i.record.state.selection = c.selection, i.record.state.pan = c.pan, i.record.state.zoom = c.zoom === null ? null : dl(c.zoom), i.record.layerQuery = c.layerQuery, i.record.activeDock = c.activeDock, i.record.addSection = c.addSection, i.record.templateOpen = c.templateOpen, i.record.canvasDrafts = new Map(c.pageCanvases ?? []), c.canvas && i.record.canvasDrafts.set(a.id, c.canvas), c.template && (i.record.templateDraft = { ...c.template, values: new Map(c.template.values) });
          for (const d of n.runs)
            d.capture?.project !== s || d.capture.document !== a.id || !Array.isArray(d.rows) || (d.rows = d.rows.map((u) => ({ ...u, key: tu().key })), ms.set(Sc(d.capture), d));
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
  gn(), ho();
}
function Dc() {
  S.renameProject.disabled = !b.project, S.duplicateProject.disabled = !b.project, S.deleteProject.disabled = !b.project, S.reload.disabled = !b.project;
}
async function bu(e = null) {
  try {
    await Et();
  } catch (t) {
    const n = t instanceof Ce ? t.details : null, o = n && typeof n.pid == "number" ? n.pid : null;
    if (!(t instanceof Ce) || t.code !== "projectLocked" || o === null || !b.project)
      throw t;
    const r = ti.get(b.project) ?? b.project;
    if (!window.confirm(f("projects.recoverLockConfirm", { pid: o, tab: r }))) throw t;
    await y0(b.project, o), await Et(), ge(f("projects.recovered"));
  }
  if (await go.projectChanged(e), Dc(), gn(), ge(f("projects.opened", { name: b.document?.name ?? b.project ?? "" })), b.project)
    try {
      const t = await b0(b.project);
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
  Ue("reload", async () => {
    await Et(), ge(f("projects.refreshed"));
  }, "read");
});
S.newProject.addEventListener("click", () => {
  Xo.setOpen(!1), Ib.open();
});
let rn = null;
async function $w() {
  const e = ce.active;
  e && (ni(), fr(null), rn = e.id, as());
}
function np() {
  if (!ce.active) {
    S.canvasEmpty.scrollTop = 0;
    return;
  }
  sn(), Ue("home", $w, "read");
}
S.home.addEventListener("click", np);
Z("home-logo").addEventListener("click", np);
S.agents.addEventListener("click", () => {
  iu.open();
});
const Ra = [
  ["add-text-section", "toolbar.textButton", S.addText],
  ["add-shape-section", "toolbar.elementsButton", S.addShape],
  ["add-upload-section", "toolbar.uploadsButton", S.addImage],
  ["add-template-section", "toolbar.templatesButton", S.templatesToggle],
  ["add-fonts-section", "toolbar.fontsButton", S.addFonts]
];
function Dw(e) {
  for (const t of [S.selectTool, S.addText, S.addShape, S.addImage, S.templatesToggle, S.addFonts]) {
    const n = t === e;
    t.classList.toggle("active", n), t.setAttribute("aria-pressed", String(n));
  }
}
let Ia = "add-text-section", hm = !1, wu = !1;
function pn() {
  return window.matchMedia("(max-width: 900px)").matches;
}
function Oc() {
  return pn() ? S.structure.classList.contains("mobile-open") : !S.structure.classList.contains("dock-closed");
}
function Gn(e) {
  e && Go(!1, !1), pn() ? S.structure.classList.toggle("mobile-open", e) : (S.structure.classList.toggle("dock-closed", !e), b.project && Rs("dock", e ? "open" : "closed")), S.dockToggle.setAttribute("aria-expanded", String(Oc()));
}
function rs() {
  return S.workspace.classList.contains("panels-hidden");
}
function Go(e, t = !0) {
  if (e === rs() || e && S.canvas.hidden) return;
  const n = document.activeElement, o = S.templatesPanel, r = n instanceof HTMLElement && [S.addPanel, S.structure, S.inspector, document.getElementById("selection-tools-root"), S.selectTool.closest(".toolrail"), S.positionPopover, o].some((s) => s?.contains(n));
  S.workspace.classList.toggle("panels-hidden", e), b.project && Rs("panels", e ? "hidden" : "shown"), o0(e), e && (xo(!1), o.classList.contains("open") && (go.setOpen(!1), S.openTemplates.hidden = !1), r && (S.canvas.hidden ? S.panelsToggle.getClientRects().length > 0 ? S.panelsToggle : S.home : S.canvas).focus()), t && ge(e ? f("panels.hiddenStatus", { keys: Bm("panels.toggle") }) : f("panels.shownStatus"));
}
let la = null;
function _s(e = "add-text-section", t = S.addText) {
  Go(!1, !1), Ia = e, b.project && !pn() && Rs("drawer", e), ys.setVisible(e === "add-fonts-section");
  const n = document.activeElement;
  n instanceof HTMLButtonElement && !S.addPanel.contains(n) ? la = n : (S.addPanel.classList.contains("collapsed") || !la) && (la = t), S.addPanel.classList.remove("collapsed"), pn() && Gn(!1);
  const o = Ra.find(([r]) => r === e)?.[1] ?? "toolbar.textButton";
  S.addPanelTitle.dataset.i18n = o, S.addPanelTitle.textContent = f(o);
  for (const [r] of Ra) {
    const s = document.getElementById(r);
    s && (s.hidden = r !== e);
  }
  zc(e === "add-template-section"), S.addPanel.scrollTop = 0, Dw(t);
}
function zc(e = !0) {
  const t = e && go.isVisible();
  go.setOpen(t), S.openTemplates.hidden = t;
}
function Wn() {
  b.project && !pn() && Rs("drawer", "closed"), ys.setVisible(!1), S.addPanel.classList.add("collapsed"), Dw(S.selectTool);
}
function yR() {
  const e = la;
  Wn(), la = null, e && e.isConnected && e.getClientRects().length > 0 ? e.focus() : S.canvas.hidden || S.canvas.focus();
}
S.addPanelClose.addEventListener("click", Wn);
S.addText.addEventListener("click", () => _s("add-text-section", S.addText));
S.addShape.addEventListener("click", () => _s("add-shape-section", S.addShape));
S.addImage.addEventListener("click", () => _s("add-upload-section", S.addImage));
S.templatesToggle.addEventListener("click", () => _s("add-template-section", S.templatesToggle));
S.addFonts.addEventListener("click", () => {
  Ue("fonts", () => jr(), "read");
});
async function jr(e = !1) {
  _s("add-fonts-section", S.addFonts), await ys.reload(), e && ys.focusInstall();
}
async function bR(e) {
  try {
    return ((await Rm()).packs.mono ?? []).find((n) => e.includes(n));
  } catch {
    return;
  }
}
class op extends Error {
}
async function wR(e) {
  const t = st();
  t && await Za(`add ${e}`, ks(t, []), (n, o) => xR(e, n, o), {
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
      n instanceof op && jr(!0).catch((o) => Ft("fonts", o));
    }
  });
}
async function xR(e, t, n) {
  const o = await $0(), r = (e === "caption" ? await bR(o) : void 0) ?? o[0];
  if (!r) throw new op();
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
    ot(t),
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
async function jR(e, t, n) {
  const o = {
    rect: { width: 320, height: 240 },
    ellipse: { width: 320, height: 240 },
    line: { width: 400, height: 24 }
  }[e], r = {
    x: Math.round((n.canvas.width - o.width) / 2),
    y: Math.round((n.canvas.height - o.height) / 2),
    width: o.width,
    height: o.height
  }, s = e === "line" ? { stroke: { color: kb, width: Cb } } : { fill: Lf }, a = e === "rect" ? { kind: "rect", cornerRadius: 0 } : { kind: e };
  return Cr(
    t.project,
    ot(t),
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
async function SR(e, t, n) {
  const s = {
    x: Math.round((n.canvas.width - 320) / 2),
    y: Math.round((n.canvas.height - 240) / 2),
    width: 320,
    height: 240
  };
  return Cr(
    t.project,
    ot(t),
    {
      op: "create",
      position: { at: "root" },
      transform: s,
      type: "shape",
      shape: { kind: "path", d: e },
      fill: Lf
    },
    Me(n),
    !1,
    ht(n)
  );
}
S.addPanel.addEventListener("click", (e) => {
  const t = e.target, o = t.closest("[data-text-preset]")?.dataset.textPreset, r = st();
  o && wR(o);
  const s = t.closest("[data-shape]")?.dataset.shape;
  if (s === "rect" || s === "ellipse" || s === "line") {
    const a = { rect: "shapes.rectangle", ellipse: "shapes.ellipse", line: "shapes.line" }[s];
    gr(
      `add ${s}`,
      (i, c) => jR(s, i, c),
      r,
      () => ge(f("editor.addedShape", { kind: f(a) }))
    );
  }
  s === "path" && r && Wa("editor.addPathTitle", "editor.pathDataLabel", "editor.addPathButton", (a) => {
    gr("add path", (i, c) => SR(a, i, c), r, () => ge(f("editor.addedPath")));
  });
});
S.undo.addEventListener("click", () => Ow("undo"));
S.redo.addEventListener("click", () => Ow("redo"));
let mm = !1;
window.addEventListener("click", (e) => {
  const t = e.target instanceof Element && e.target.closest("[data-once]") !== null;
  e.detail <= 1 ? mm = t : (t || mm) && (e.preventDefault(), e.stopImmediatePropagation());
}, !0);
function Ow(e) {
  if (ro.isOpen() || !b.project) return;
  const t = Ct.lastWrite, n = ro.count(), o = [...Ui].filter((a) => a.project === b.project).at(-1), r = o && o.direction !== e ? o : null, s = { project: b.project, direction: e, done: !1 };
  Ui.add(s), bl(), Ir(e, async (a) => {
    t?.failed || ro.count() !== n || r && !r.done || (await kR(a, e), s.done = ro.count() === n);
  }, !0, !0).finally(() => {
    Ui.delete(s), bl();
  });
}
async function kR(e, t) {
  const n = Gt.get(e);
  for (let o = 0; o < 2; o++) {
    const r = n?.next(t);
    if (r && "take" in r)
      try {
        return await Fw(e, t, r.take);
      } catch (a) {
        if (!zw(a)) throw a;
      }
    const s = await xu(e);
    if (!n?.find(s)) return ju(e, t, s);
  }
  ju(e, t, await xu(e));
}
function zw(e) {
  return e instanceof Ce && e.code === "historyStepChanged";
}
async function xu(e) {
  const t = await D0(e);
  if (!t || t.undoStep === void 0) throw new Ce("editorTooOld", "no steps", null);
  return t;
}
function ju(e, t, n, o = !1) {
  if (b.project !== e) return;
  const r = t === "undo" ? n.undoStep : n.redoStep;
  if (!r) {
    Gt.get(e)?.none(t), ge(f(t === "undo" ? "steps.nothingToUndo" : "steps.nothingToRedo"));
    return;
  }
  const s = n.pages.findIndex((a) => a.pageId === r.pageId);
  Df.close(), ro.ask({
    direction: t,
    project: e,
    changed: o,
    transaction: r.transaction,
    text: () => ({
      change: M1(r),
      page: r.pageId === void 0 ? f("steps.pageList") : s < 0 ? f("steps.otherPage") : f("pages.pageName", { index: s + 1 }),
      by: Gt.get(e)?.isOwn(r.transaction) ? f("activity.you") : A1(r)
    }),
    confirm: () => {
      Ir(t, async (a) => {
        if (a === e)
          try {
            await Fw(e, t, r.transaction);
          } catch (i) {
            if (!zw(i)) throw i;
            ju(e, t, await xu(e), !0);
          }
      }, !0, !0);
    }
  }), Ue("follow", () => Et(), "background");
}
async function Fw(e, t, n) {
  const o = _o(), r = vr(), s = b.document && At(b.document), a = await O0(e, t, n);
  if (await kc(e), b.project !== e) return;
  const i = nt.get(e)?.root, c = i && r ? z0(i, o, _o(), r, a.pageId ?? null) : null;
  if (c?.list) {
    Ub(e, o, _o()), await Et(c.page), ge(f(t === "undo" ? "status.undoPagesDone" : "status.redoPagesDone"));
    return;
  }
  if (ge(f(t === "undo" ? "status.undoDone" : "status.redoDone", { version: a.version })), c && c.page !== r) await Ec(c.page);
  else {
    const d = s && a.version === Me(s) + (t === "undo" ? -1 : 1);
    await mu(d ? s : null, a, () => Et());
  }
}
S.exportButton.addEventListener("click", () => _n.open());
F0((e, t) => Su(
  e,
  e.type === "image/svg+xml" || e.name.toLowerCase().endsWith(".svg") ? "svg" : "image",
  void 0,
  t || void 0
), st);
_0(CR);
function CR(e) {
  gr(
    "add asset",
    (t, n) => _w(t, n, e, ht(n)),
    void 0,
    (t) => ge(f("uploads.addedVersion", { name: tj(e), version: t.version }))
  );
}
function _w(e, t, n, o, r = n.mediaType === "image/svg+xml", s) {
  const { width: a, height: i } = ZE(n, t.canvas), c = {
    x: Math.round(s?.x ?? (t.canvas.width - a) / 2),
    y: Math.round(s?.y ?? (t.canvas.height - i) / 2),
    width: a,
    height: i
  };
  return Cr(e.project, ot(e), {
    op: "create",
    position: { at: "root" },
    transform: c,
    asset: n.id,
    ...r ? { type: "svg" } : { type: "image", fit: "contain" }
  }, Me(t), !1, o);
}
async function Bw(e, t, n) {
  const { asset: o, version: r, previousRevision: s, revision: a } = await Iu(e.project, ot(e), n);
  if (!s || !a) throw new Ce("editorTooOld", "no revision", null);
  if (r !== Me(t) || s !== ht(t)) throw new Ce("versionConflict", "edit not made", null);
  return { asset: o, revision: a };
}
function Vw(e, t, n, o, r) {
  return new Promise((s, a) => {
    const i = () => !!(n && b.document && Xe(t) && !zs(n, At(b.document)));
    let c = n ? null : ks(t, []);
    if (n && !bo(n, () => {
      c = ks(t, []);
    })) return a(new Error(f(i() ? "status.dialogOld" : b.project === t.project ? "status.editNotSentPage" : "status.editNotSent")));
    Za(e, c, o, {
      done: r,
      silent: !0,
      onRefusal: (d) => a(new Error(i() ? f("status.dialogOld") : d instanceof Ce ? d.code === "malformedRequest" ? d.message : Ls(d) : d instanceof Ma ? Tb(d) : String(d)))
    }).then((d) => {
      d && s();
    });
  });
}
Z("open-generated").addEventListener("click", () => {
  const e = st();
  if (!e) {
    ge(f("generated.needsProject"), "error");
    return;
  }
  Nb.insert((t) => Vw("insert generated layer", e, null, async (n, o) => {
    const r = await B0(n.project, ot(n), t, Me(o), ht(o));
    return { ...r, created: [r.layer] };
  }, (n) => ge(f("generated.addedVersion", { version: n.version }))));
});
function Su(e, t, n, o = st()) {
  e && gr(t === "svg" ? "add vector" : "add image", async (r, s) => {
    S.uploadFeedback.textContent = f("uploads.uploading", { name: e.name });
    const { asset: a, revision: i } = await Bw(r, s, e);
    return _w(r, s, a, i, a.mediaType === "image/svg+xml" || t === "svg", n);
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
    Su(t, t.type === "image/svg+xml" ? "svg" : "image");
    return;
  }
  const o = {
    x: (e.clientX - n.left) / n.width * b.document.canvas.width - 150,
    y: (e.clientY - n.top) / n.height * b.document.canvas.height - 100
  };
  Su(t, t.type === "image/svg+xml" ? "svg" : "image", o);
});
function Jo(e) {
  gs = e, b.project && Rs("view", e), _t();
}
S.historyShortcut.addEventListener("click", () => Jo("history"));
S.dockToggle.addEventListener("click", () => {
  const e = !Oc();
  Gn(e), e && (pn() && Wn(), S.layersTab.focus());
});
S.selectTool.addEventListener("click", () => {
  b.document && (Wn(), go.setOpen(!1), pn() && Gn(!1), S.canvas.focus());
});
S.positionClose.addEventListener("click", () => xo(!1));
S.positionPopover.addEventListener("click", (e) => {
  const t = Yt.get("popover");
  !t || !e.target.closest("[data-canvas-anchor], [data-layout]") || bo(t, () => ER(e)) || ei(xt());
});
function ER(e) {
  const t = e.target.closest(
    "[data-canvas-anchor], [data-layout]"
  ), n = t?.dataset.canvasAnchor;
  if (n && !t.disabled && An().length > 0 && b.document) {
    const a = Es(), i = xw(a);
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
    for (const m of xt())
      u.push({ op: "move", id: m.id, dx: p - i.x, dy: h - i.y });
    xo(!1), eR(`place layer ${t.title.toLowerCase()}`, u);
    return;
  }
  const o = t?.dataset.layout;
  if (!o || t.disabled || An().length === 0) return;
  const r = [...An()];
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
  s && (xo(!1), ye("arrange layers", s));
}
document.addEventListener("pointerdown", (e) => {
  const t = e.target;
  $a() && !S.positionPopover.contains(t) && !S.inspector.contains(t) && xo(!1), Kt.isOpen() && !S.contextMenu.contains(t) && Kt.close();
});
S.openTemplates.addEventListener("click", () => {
  if (!go.isVisible()) {
    ge(f("editor.noSlotsHint")), Wn(), Jo("properties"), Gn(!0);
    return;
  }
  zc(!0), S.templatesPanel.scrollIntoView({ block: "nearest" });
});
S.templatesClose.addEventListener("click", () => zc(!1));
S.zoomOut.addEventListener("click", () => Fs(Xa() / 1.2));
S.zoomIn.addEventListener("click", () => Fs(Xa() * 1.2));
S.zoomValue.addEventListener("click", () => Fs(null));
S.zoom100.addEventListener("click", () => Fs(1));
S.zoomFit.addEventListener("click", () => Fs(null));
S.panelsToggle.addEventListener("click", () => Go(!rs()));
S.editCanvas.addEventListener("click", () => {
  Kt.close(), b.selection = [], _t(), mt(), rt(), Jo("properties"), Go(!1, !1), Gn(!0);
});
function Hw(e) {
  if (!(e.ctrlKey || e.metaKey) || (e.preventDefault(), b.drag || vo.active || S.overlay.querySelector(".selection-marquee"))) return;
  const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? e.deltaY * 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? e.deltaY * S.stageViewport.clientHeight : e.deltaY, n = Math.exp(-t * Math.log(1.1) / 100);
  dR(n, e.clientX, e.clientY);
}
S.stageViewport.addEventListener("wheel", Hw, { passive: !1 });
Z("rulers").addEventListener("wheel", (e) => {
  if (e.ctrlKey || e.metaKey) Hw(e);
  else {
    const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? S.stageViewport.clientHeight : 1, [n, o] = e.shiftKey && e.deltaX === 0 ? [e.deltaY, 0] : [e.deltaX, e.deltaY];
    S.stageViewport.scrollBy(n * t, o * t);
  }
}, { passive: !1 });
S.stageViewport.addEventListener("scroll", () => {
  !b.document || S.canvas.hidden || !Qa() || (Mt && (Mt.stale = !0), wo(), Mt || Ds(!0));
}, { passive: !0 });
function qw() {
  S.structure.classList.remove("mobile-open"), pn() && (ys.setVisible(!1), S.addPanel.classList.add("collapsed")), S.dockToggle.setAttribute("aria-expanded", String(Oc()));
}
const NR = new MutationObserver(Mc);
for (const e of [S.workspace, S.addPanel, S.structure])
  NR.observe(e, { attributes: !0, attributeFilter: ["class"] });
const xd = S.statusChromeRoot.querySelector(".notice-stack");
xd && new ResizeObserver(() => {
  const e = xd.offsetHeight;
  S.workspace.style.setProperty("--notice-height", `${e}px`), S.workspace.toggleAttribute("data-notice", e > 0), Mc();
}).observe(xd);
window.addEventListener("resize", () => {
  Mc(), qw();
});
const PR = new ResizeObserver(Mc);
PR.observe(S.stageViewport);
qw();
let Ts = !1, Zr = null, rp = !1, Uw = !1, ss = null;
window.addEventListener("keydown", (e) => {
  ["Shift", "Control", "Alt", "Meta"].includes(e.key) || (rp = !0);
}, { capture: !0 });
window.addEventListener("pointerdown", () => {
  rp = !1;
}, { capture: !0 });
window.addEventListener("focusin", () => {
  Uw = rp;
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
function TR() {
  if (!ss) return !1;
  const e = document.elementFromPoint(ss.x, ss.y);
  return e !== null && S.stageViewport.contains(e);
}
function RR(e) {
  e.pointerType !== "touch" && (ss = { x: e.clientX, y: e.clientY }), !(!b.document || S.canvas.hidden) && ($l(e.target) || (S.canvas.dataset.pointerFocus = "", document.activeElement !== S.canvas && S.canvas.focus({ preventScroll: !0 })));
}
window.addEventListener("keyup", (e) => {
  gw(e) || e.code === "Space" && (Ts && e.preventDefault(), Ts = !1, S.stageViewport.classList.remove("pan-ready"));
});
window.addEventListener("blur", () => {
  Ts = !1, S.stageViewport.classList.remove("pan-ready"), Zr?.();
});
S.stageViewport.addEventListener("pointerdown", (e) => {
  if (RR(e), e.button !== 1 && !(Ts && e.button === 0)) {
    Un();
    return;
  }
  e.preventDefault(), e.stopPropagation(), Zr?.();
  let t = { x: e.clientX, y: e.clientY };
  S.stageViewport.classList.add("panning");
  const n = (s) => {
    s.pointerId === e.pointerId && (uR(s.clientX - t.x, s.clientY - t.y), t = { x: s.clientX, y: s.clientY });
  }, o = () => {
    window.removeEventListener("pointermove", n), window.removeEventListener("pointerup", r), window.removeEventListener("pointercancel", r), window.removeEventListener("blur", o), S.stageViewport.classList.remove("panning"), Zr === o && (Zr = null), Mt && (Un(), wo());
  }, r = (s) => {
    if (s.pointerId !== e.pointerId || (o(), e.button !== 0 || s.type !== "pointerup")) return;
    const a = (i) => {
      i.preventDefault(), i.stopPropagation();
    };
    window.addEventListener("click", a, { capture: !0, once: !0 }), window.setTimeout(() => window.removeEventListener("click", a, { capture: !0 }), 0);
  };
  Zr = o, window.addEventListener("pointermove", n), window.addEventListener("pointerup", r), window.addEventListener("pointercancel", r), window.addEventListener("blur", o, { once: !0 });
}, { capture: !0 });
const IR = n1(
  S.stage,
  S.overlay,
  () => !!(b.document && !b.drag && !Rt && !vo.active && !b.editingText && !Ts && !Zr && !Kt.isOpen() && !$a()),
  (e, t) => {
    !e.length && !b.selection.length || (b.selection = t ? [.../* @__PURE__ */ new Set([...b.selection, ...e])] : e, _t(), rt(), mt());
  }
), MR = 'button, a[href], summary, [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="tab"], [role="treeitem"]', Ww = 'dialog, [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]';
function AR() {
  return document.activeElement && document.activeElement !== document.body ? !1 : [...document.querySelectorAll('[role="dialog"][aria-modal="true"], #project-menu')].some((e) => e.getClientRects().length > 0);
}
function LR(e) {
  if (!b.document || S.canvas.hidden || b.editingText || wt.isOpen() || Kt.isOpen()) return !1;
  const t = e instanceof Element ? e : null;
  return !t || t === document.body || t === document.documentElement ? !0 : $l(t) || t.closest(Ww) ? !1 : t === S.canvas || !Uw && TR() ? !0 : S.stageViewport.contains(t) && !t.closest(MR);
}
function $l(e) {
  const t = e;
  return t ? t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable : !1;
}
function Kw() {
  if (b.drag || Rt || b.editingText || wt.isOpen() || lr.isOpen()) return;
  const e = [], t = (a, i, c, d = "commands.actions", u) => {
    const p = Dm.find((h) => h.label === a);
    e.push({
      id: a,
      label: f(a),
      group: f(d),
      icon: i,
      run: c,
      keywords: u,
      hint: p ? Bm(p.id) : void 0
    });
  };
  t("projects.newButton", "ph-plus", () => S.newProject.click()), t("settings.openButton", "ph-gear-six", () => S.settings.click()), t("shortcuts.title", "ph-keyboard", lr.shortcuts), t("agents.dialogTitle", "ph-plugs-connected", () => S.agents.click()), t("fonts.openTools", "ph-text-aa", () => {
    Ue("fonts", () => jr(), "read");
  });
  const n = b.document;
  if (n) {
    t("home.button", "ph-house", np), t("export.openButton", "ph-export", () => S.exportButton.click()), t("projects.reloadButton", "ph-arrows-clockwise", () => S.reload.click()), S.undo.disabled || t("history.undo", "ph-arrow-counter-clockwise", () => S.undo.click()), S.redo.disabled || t("history.redo", "ph-arrow-clockwise", () => S.redo.click()), t("shortcuts.panelsToggle", "ph-sidebar", () => S.panelsToggle.click());
    const a = `guide ${f("guides.section")}`;
    t("editor.canvasSizeBackground", "ph-frame-corners", () => S.editCanvas.click(), void 0, a), t("guides.add", "ph-line-segments", () => {
      S.editCanvas.click();
      const i = document.querySelector("#guide-new-position");
      i?.focus(), i?.scrollIntoView({ block: "center" });
    }, void 0, a), t("layouts.open", "ph-columns", Df.open, void 0, `${a} grid columns layout ${f("layouts.words")}`);
    for (const { name: i, label: c, icon: d } of V0)
      t(c, d, () => Bl(i), "view.menu", i === "guides" ? a : void 0);
    for (const [i, c] of [
      ["properties", "properties.tab"],
      ["layers", "layers.tab"],
      ["history", "history.tab"],
      ["activity", "activity.tab"]
    ])
      t(c, "ph-sidebar-simple", () => {
        pn() && Wn(), Gn(!0), Jo(i);
      });
    for (const [, i, c] of Ra)
      c !== S.addFonts && t(i, "ph-plus", () => c.click());
    for (const i of Lc(xt(), yo("palette")))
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
      label: $c(a),
      icon: "ph-tabs",
      keywords: a.id,
      run: () => {
        a !== ce.active && Ll(a.id);
      }
    });
  for (const a of Rw) {
    const i = a.name || a.id;
    ce.has(a.id) || e.push({
      id: `project-${a.id}`,
      group: f("projects.recentLabel"),
      label: i,
      keywords: a.id,
      icon: "ph-folder-open",
      run: () => Ll(a.id)
    }), a.isTemplate && e.push({
      id: `template-${a.id}`,
      group: f("home.useTemplate"),
      label: i,
      keywords: a.id,
      icon: "ph-copy",
      run: () => ap(a.id, i)
    });
  }
  if (n)
    for (const [a, { layer: i }] of ze(Pe(n)).entries())
      e.push({
        id: `layer-${i.id}`,
        group: f("layers.tab"),
        icon: "ph-stack",
        label: Qw(i, a),
        keywords: i.type === "text" ? i.text.slice(0, 160) : i.type,
        run: () => {
          b.document?.id === n.id && lp(i.id);
        }
      });
  const o = Ff(), r = o?.type === "text" && kt(o), s = Yt.get("palette") ?? null;
  for (const a of $o.families)
    e.push({
      id: `font-${a}`,
      group: f(r ? "commands.font" : "commands.browseFont"),
      label: a,
      icon: "ph-text-aa",
      run: () => {
        r ? o.fontFamily !== a && bo(s, () => {
          ye("change font", { op: "update", id: o.id, fontFamily: a });
        }) : Ue("fonts", async () => {
          await jr();
          const i = document.querySelector(`#font-list [data-family="${CSS.escape(a)}"]`);
          i && (i.tabIndex = -1, i.focus());
        }, "read");
      }
    });
  Kt.close(), xo(!1), lr.open(e);
}
Z("command-palette").addEventListener("click", Kw);
window.addEventListener("keydown", (e) => {
  if (lr.isOpen() || Fn.busy() || e.isComposing || e.defaultPrevented) return;
  if (vo.active) {
    e.preventDefault(), e.key === "Escape" && vo.cancel();
    return;
  }
  if (b.drag) {
    gw(e) || e.preventDefault();
    return;
  }
  if (e.key !== "Escape" && AR()) return;
  const t = (h) => Sp(h, e).length > 0, n = e.target instanceof Element && e.target.closest(Ww);
  if (!n && !wt.isOpen() && !b.editingText && !b.drag && !Rt && (t("commands") || t("shortcuts") && !$l(e.target))) {
    e.preventDefault(), t("commands") ? Kw() : lr.shortcuts();
    return;
  }
  if (!b.project && e.key !== "Escape" || n && !wt.isOpen() && !Kt.isOpen()) return;
  if (e.key === "Escape" && Rt) {
    e.preventDefault(), br();
    return;
  }
  const o = Sp("panels.toggle", e);
  if (o.includes("global")) {
    e.preventDefault(), Go(!rs());
    return;
  }
  const s = e.target instanceof HTMLElement && e.target.matches("select, input[type=checkbox], input[type=radio]") && ha(e.target, Ea()) !== null && !e.target.closest("form, .slot-row") || Nc(e.target) && e.target !== Je, a = (t("undo") || t("redo")) && e.target instanceof Element && (s || e.target.matches("[data-untouched]"));
  if (e.key === "Escape" && s && S.structure.contains(e.target) && !S.canvas.hidden) {
    e.preventDefault(), S.canvas.focus({ preventScroll: !0 });
    return;
  }
  if ($l(e.target) && !a || OT.isGone() && e.key !== "Escape" && !t("undo") && !t("redo")) return;
  if (o.includes("canvas") && e.target === S.canvas && !S.canvas.hidden && !b.editingText && !wt.isOpen() && !Kt.isOpen() && !S.templatesPanel.classList.contains("open") && !(document.activeElement instanceof Element && document.activeElement.closest("[data-resize-handle], .rotation-handle"))) {
    e.preventDefault(), Go(!rs());
    return;
  }
  if (e.target instanceof Element && e.target.closest("button[data-text-align]") && (e.key === "Enter" || e.code === "Space")) return;
  if (e.code === "Space") {
    if (!LR(e.target)) return;
    Ts = !0, S.stageViewport.classList.add("pan-ready"), e.preventDefault();
    return;
  }
  if (t("rulers")) {
    if (S.canvas.hidden) return;
    e.preventDefault(), Bl("rulers");
    return;
  }
  if (t("undo") || t("redo")) {
    e.preventDefault(), (e.shiftKey ? S.redo : S.undo).click();
    return;
  }
  if (t("copy")) {
    e.preventDefault(), Ml();
    return;
  }
  if (t("cut")) {
    e.preventDefault(), xt().every(kt) && Ml() && Al("cut layers");
    return;
  }
  if (t("paste")) {
    e.preventDefault(), Tw();
    return;
  }
  if (t("duplicate")) {
    e.preventDefault();
    const h = xt();
    h.length && h.every(kt) && fn("duplicate", h.map((m) => ({ op: "duplicate", id: m.id })));
    return;
  }
  if (t("group") || t("ungroup")) {
    e.preventDefault();
    const h = xt();
    if (e.shiftKey) {
      const m = h.length === 1 && h[0]?.type === "group" ? h[0] : null;
      m && ye("ungroup", { op: "ungroup", id: m.id });
    } else h.length > 1 && h.every(kt) && ye("group", { op: "group", ids: h.map((m) => m.id) });
    return;
  }
  if (t("context")) {
    e.preventDefault();
    const h = S.canvas.getBoundingClientRect();
    Ta(h.left + h.width / 2, h.top + h.height / 2);
    return;
  }
  if (e.key === "Escape") {
    if (Kt.isOpen()) {
      Kt.close(), S.canvas.focus();
      return;
    }
    if (wt.isOpen()) {
      wt.close();
      return;
    }
    if (!S.addPanel.classList.contains("collapsed") && !rs()) {
      e.preventDefault(), yR();
      return;
    }
    b.selection = [], Kt.close(), xo(!1), _t(), mt(), rt();
    return;
  }
  const i = Ff(), c = xt();
  if (t("edit") && i?.type === "text" && kt(i)) {
    e.preventDefault(), xr(i.id);
    return;
  }
  if (c.length === 0 || c.some((h) => !kt(h))) return;
  if (t("delete")) {
    e.preventDefault(), Al();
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
    const h = ww(c.map((v) => v.id)), m = st();
    fn("nudge selection", h.map((v) => ({ op: "move", id: v, dx: p[0], dy: p[1] })), m, Lr(m, h));
  }
});
function as() {
  sn(), Go(!1, !1), $u(null), S.canvas.hidden = !0, S.canvasControlsRoot.hidden = !0, S.canvasHints.hidden = !0, Sw(), aR(), Lw(), Ia === "add-fonts-section" && Wn(), go.setOpen(!1), S.canvasEmpty.hidden = !1, Mn.show(), Dc(), Xr(S.undo, !1), Xr(S.redo, !1), S.version.textContent = "–", _t(), mt(), rt();
}
function sp() {
  return ce.size < hs ? !0 : (ge(f("home.tabLimit", { max: hs }), "error"), !1);
}
async function Gw(e) {
  try {
    return await Fc(e), !0;
  } catch (t) {
    const n = t instanceof Ce ? Ls(t) : String(t);
    return ge(f("home.createdClosed", { id: e, error: n }), "error"), Mn.refresh(), !1;
  }
}
async function Yw(e, t) {
  try {
    await Promise.all([aa.pause(e), ur.pause(e), Ou(e), Qb()]);
    const n = await t();
    return aa.forget(e), ur.forget(e), Mn.forget(e), ti.delete(e), n;
  } catch (n) {
    throw Du(e), aa.resume(e), ur.resume(e), n;
  }
}
function Xw(e, t) {
  Wa("projects.renameTitle", "common.name", "projects.rename", (n) => {
    Ue("rename project", async () => {
      const o = await Yw(e, () => H0(e, n));
      ge(f("projects.renamed", { oldName: t ?? e, newName: n }));
      const r = ce.find(e);
      r && ce.rename(e, o.project) && (r.record.state.project = o.project, xT(e, o.project), _f(e), Hl(e, null), rn === e && (rn = o.project), Du(o.project), ho()), await Fc(), r && ce.active === r && (Xo.setCurrentProject(o.project), await Et()), gn();
    });
  });
}
let jd = null;
function ap(e, t) {
  jd?.stop();
  const n = jd = Ct.watchEdits(e);
  Wa("projects.duplicateTitle", "common.name", "projects.duplicate", (o) => {
    jd = null, Ue("copy project", async () => {
      if (n.refused) throw new Of(f("projects.notDuplicated", { reason: Rb(n.refused.error) }));
      if (!sp()) return;
      const r = await q0(e, o);
      await Gw(r.id) && ge(f("projects.duplicated", { name: t ?? e, newName: r.id }));
    }).finally(n.stop);
  });
}
function Jw(e, t) {
  const n = t && t !== e ? `${t} (${e})` : e, o = f("projects.deleteConfirm", { name: n });
  window.confirm(o) && Ue("delete project", async () => {
    await Yw(e, () => U0(e)), await gR(e), ge(f("projects.deleted", { name: n })), await Fc();
  });
}
S.renameProject.addEventListener("click", () => {
  const e = b.project;
  e && (wt.isOpen() && wt.close(), Xw(e, b.document?.name ?? null));
});
S.duplicateProject.addEventListener("click", () => {
  const e = b.project;
  e && (wt.isOpen() && wt.close(), ap(e, b.document?.name ?? null));
});
S.deleteProject.addEventListener("click", () => {
  const e = b.project;
  e && (wt.isOpen() && wt.close(), Jw(e, b.document?.name ?? null));
});
function Dl(e = Mo + 1) {
  return Vl("", e, { sort: "modified" });
}
async function Zw() {
  try {
    Xo.setPageSets(await w0());
  } catch (e) {
    console.error("could not read the page sets", e);
  }
}
async function Fc(e, t = !1) {
  e && (S.search.value = "");
  const n = S.search.value.trim(), o = await (n ? Vl(n) : Dl());
  ip(o.projects, n, o.unreadable), t || (Zw(), e ? await oi(e) : await Mn.refresh(n ? void 0 : o));
}
function ip(e, t, n = []) {
  ex = If({ projects: [...e], unreadable: [...n] }), t || (Rw = e);
  for (const o of e) o.name && ti.set(o.id, o.name);
  Xo.setProjects(e, t, b.project, n);
}
let Ol = [], ao = [], ri = !1, Gi = 0, Yi = !1;
function Qw(e, t) {
  if (e.name) return e.name;
  const n = Mu(e), o = n === "rect" ? "shapes.rectangle" : n === "ellipse" ? "shapes.ellipse" : n === "path" ? "shapes.path" : n === "line" ? "shapes.line" : e.type === "text" ? "toolbar.textButton" : "editor.layerGeneric";
  return `${f(o)} ${le(t + 1)}`;
}
function gm(e) {
  const t = /* @__PURE__ */ new Map();
  for (const [n, { layer: o }] of ze(Pe(e)).entries())
    t.set(o.id, Qw(o, n));
  return t;
}
function $r() {
  const e = b.document, t = /* @__PURE__ */ new Map();
  function n(o) {
    const r = ce.find(o.project)?.record.state.document;
    if (!(!r || r.id !== o.documentId))
      return t.has(r) || t.set(r, gm(r)), t.get(r);
  }
  p0({
    agents: Ol,
    polling: ri,
    workspace: ZC(ao, ti, e ? void 0 : n),
    project: e && b.project ? QC(ao, b.project, e.id, Pn, gm(e)) : []
  });
}
function ku(e) {
  Ol = e, Td(e.length);
}
async function vm(e) {
  return b.project !== e.project && await oi(e.project), b.project !== e.project ? !1 : !b.document || b.document.id !== e.documentId ? (ge(f("activity.layerMissing"), "error"), !1) : !0;
}
function lp(e) {
  const t = b.document && Um(b.document, e);
  if (!t) {
    ge(f("activity.layerMissing"), "error");
    return;
  }
  b.selection = [e], mt(), rt(), _t(), pn() && Gn(!1), Un();
  const n = Xa(), o = Os();
  b.pan = {
    x: (S.stageViewport.clientWidth + o.left - o.right) / 2 - (t.x + t.width / 2) * n,
    y: (S.stageViewport.clientHeight + o.top - o.bottom) / 2 - (t.y + t.height / 2) * n
  }, ep(b.pan), wo(), S.canvas.focus({ preventScroll: !0 });
}
function $R(e) {
  Ir("show page", async (t) => {
    if ((b.document?.id !== e.pageId || ht(b.document) !== e.revision) && await Ec(e.pageId), t !== e.project || b.project !== e.project || b.document?.id !== e.pageId || e.layerId !== null && !Um(b.document, e.layerId)) {
      ge(f("activity.layerMissing"), "error");
      return;
    }
    if (e.layerId !== null) lp(e.layerId);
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
Jx({
  open() {
    if (!b.project) {
      K0();
      return;
    }
    pn() && Wn(), Gn(!0), Jo("activity"), document.getElementById("activity-tab")?.focus();
  },
  focus(e) {
    Ue("focus layer", async () => {
      !e.canFocus || !e.layerId || !await vm(e) || lp(e.layerId);
    }, "read");
  },
  undo(e) {
    Ue("undo agent step", async () => {
      if (e.canUndo) {
        if (!await vm(e)) throw new Of(Nd() === "error" ? Pd() : f("activity.layerMissing"));
        try {
          const t = await W0(e.project, e.transaction, e.version);
          ge(f("status.undoDone", { version: t.version }));
        } catch (t) {
          throw t instanceof Ce && (t.code === "agentStepChanged" || t.code === "versionConflict") ? (await Et(), cp(), new Ce("agentStepChanged", "step not undone", null)) : t;
        }
        await Et();
      }
    }, "write", e.project);
  }
});
async function cp() {
  const e = ++Gi, t = ao, n = Ol;
  try {
    const o = await G0();
    if (e !== Gi || o.type !== "snapshot") return;
    n === Ol && ku(o.agents);
    const r = ao;
    ao = JC(o.activity, t, r);
    for (const { id: s, record: a } of ce.all) {
      const i = ao.find((c) => c.project === s && c.documentId === a.state.document?.id);
      i && !r.some((c) => c.transaction === i.transaction && c.project === s) && io(!1, { project: s, documentId: i.documentId, edit: i });
    }
    $r();
  } catch {
    e === Gi && ri && tx();
  }
}
function DR(e) {
  switch (e.type) {
    case "agents":
      ku(e.agents), J0(e.agents);
      return;
    case "snapshot":
      Gi++, ku(e.agents), ao = e.activity.slice().reverse(), io(Yi), Yi && (ia(), _n.changed(null)), Yi = !0;
      break;
    case "project": {
      const t = e.activity;
      ao = XC(ao, t), _n.changed(t.project);
      const n = b.project === t.project && Ho();
      if (io(!1, { project: t.project, documentId: t.documentId, edit: t }), t.project === b.project && b.document && t.documentId !== b.document.id && ia(), n) return;
      break;
    }
    case "assets":
      io(!1, e), _n.changed(e.project, !0);
      break;
    case "workspace":
      ia(), _n.changed(null), cp(), io(!0);
      return;
  }
  $r();
}
let ex = "", ym = !0;
async function tx() {
  if (ym)
    try {
      const { count: e } = await Y0();
      (!Yi || ri) && Td(e);
    } catch (e) {
      e instanceof Ce && e.code.startsWith("http4") && (ym = !1, Td(null));
    }
}
let Je = null;
function OR(e) {
  return e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || e instanceof HTMLElement && e.isContentEditable;
}
document.addEventListener("input", (e) => {
  e.target === S.search || e.target instanceof Node && S.canvasEmpty.contains(e.target) || OR(e.target) && (Je = e.target);
}, !0);
document.addEventListener("change", (e) => {
  e.target === Je && !(Nc(Je) && Je.matches("textarea, input:not([type=checkbox], [type=radio], [type=range])")) && (Je = null);
}, !0);
document.addEventListener("focusout", (e) => {
  e.target === Je && (Je = null);
}, !0);
window.addEventListener("keydown", (e) => {
  e.key !== "Enter" || e.isComposing || e.target !== Je || !Nc(Je) || Je instanceof HTMLTextAreaElement && !(e.ctrlKey || e.metaKey) || (Je = null);
}, !0);
function zR() {
  return Je !== document.activeElement && (Je = null), document.activeElement?.closest("[data-draft]") ? !0 : Je instanceof HTMLInputElement && Je.type === "number" && Dt?.form.contains(Je) || Je instanceof Element && Je.closest("#guides-panel") ? !1 : Je !== null;
}
function nx() {
  return document.visibilityState === "visible" && !Fn.busy() && !lr.isOpen() && !document.querySelector("[data-scrubbing]") && !b.drag && !Rt && !Mt && !b.editingText && !zR() && xa() && !document.body.classList.contains("stopped");
}
function Ho() {
  return !au && nx();
}
const en = /* @__PURE__ */ new Map();
let si = !1, Cu = 0, Eu, Nu = !1, Xs = 0;
function io(e, t) {
  if (xa()) {
    if (e)
      for (const { id: n, record: o } of ce.all) {
        const r = o.state.document;
        r && !en.has(n) && en.set(n, { project: n, documentId: r.id });
      }
    t && ce.has(t.project) && en.set(t.project, t), (!t || t.project !== b.project) && (si = !0, Cu++), _c();
  }
}
function _c(e = 0) {
  Nu || document.visibilityState !== "visible" || !xa() || !si && !en.size || (window.clearTimeout(Eu), !e && Ho() ? BR() : Eu = window.setTimeout(() => _c(), e || 100));
}
document.addEventListener("visibilitychange", () => {
  !b.project && document.visibilityState === "visible" ? io(!1) : _c(), b.project && document.visibilityState === "visible" && ia();
});
async function FR(e) {
  const { project: t, documentId: n, edit: o } = e, r = ce.find(t), s = r?.record.state.document;
  if (!r || !s || n !== s.id) return;
  const a = r === ce.active, i = a ? Pn : r.record.historySnapshot;
  if (o && o.transaction === i?.entries.at(-1)?.transaction && o.version === Me(s)) return;
  const c = await Ct.outcome(a ? "follow" : "follow tab", async () => {
    const d = await Da(t, ot({ project: t, document: n }));
    if (ce.find(t) !== r || d.id !== n) return;
    if (!nx() || Ct.size) {
      en.get(t) === e && en.set(t, { ...e });
      return;
    }
    const u = Me(s) === Me(d) && JSON.stringify(s) === JSON.stringify(d);
    if (u) for (const p of [s, At(s)]) Hm(p, ht(d));
    if (r === ce.active)
      u ? Xb() : Mr(d), o?.actor.kind === "agent" && o.version === Me(d) && r0([...o.created, ...o.changed], o.actor.detail ?? null, u ? s : d);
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
      si = !0;
      return;
    }
    if (d instanceof Ce && d.code === "noSuchPage") {
      r === ce.active && $s(t);
      return;
    }
    throw d;
  }
}
async function _R() {
  const e = Cu, t = S.search.value.trim(), n = await Dl();
  if (!Ho()) return;
  if (Mn.refresh(n, !0), !S.projectMenu.parentElement.hasAttribute("data-open")) {
    const s = t ? await Vl(t) : n;
    if (!Ho() || t !== S.search.value.trim()) return;
    If(s) !== ex && ip(s.projects, t, s.unreadable);
  }
  let o = n.projects, r = Mo + 1;
  for (; o.length === r && ce.all.some((s) => !o.some((a) => a.id === s.id)); )
    if (r *= 2, o = (await Dl(r)).projects, !Ho()) return;
  for (const { id: s, record: a } of ce.all) {
    const i = a.state.document, c = o.find((d) => d.id === s);
    i && c && c.documentId === i.id && c.version !== Me(i) && !en.has(s) && en.set(s, { project: s, documentId: i.id });
  }
  e === Cu && (si = !1);
}
async function BR() {
  Nu = !0;
  try {
    const e = b.project && en.get(b.project), t = [...en.values()];
    e && t.sort((n, o) => +(o === e) - +(n === e));
    for (const n of t) {
      if (!Ho()) break;
      en.get(n.project) === n && (await FR(n), en.get(n.project) === n && Ho() && en.delete(n.project));
    }
    si && Ho() && await _R(), Xs = 0;
  } catch {
    Xs = Math.min(5e3, Xs ? Xs * 2 : 300);
  } finally {
    Nu = !1, _c(Xs);
  }
}
const VR = eE({
  receive: DR,
  polling(e) {
    ri = e, $r(), ia(), _n.changed(null);
  },
  poll() {
    document.visibilityState === "visible" && (cp(), io(!1), b.project && nt.get(b.project) && $s(b.project));
  }
});
S.shutdown.addEventListener("click", () => {
  window.confirm(f("projects.stopConfirm")) && Ue("stop", async () => {
    await X0(), VR(), window.clearTimeout(Eu), S.shutdown.disabled = !0, document.body.classList.add("stopped"), ge(f("app.stopped"));
  });
});
Ue("start", async () => {
  const [e, t] = await Promise.all([nT, tT]), n = Tf(t).projects.length === 0 ? requestAnimationFrame(() => Mn.showLoading()) : null, o = await eT;
  n !== null && cancelAnimationFrame(n), S.shutdown.hidden = !e.canShutdown, ws = p1(e.version), Z("setting-version").textContent = e.version, Z("setting-executable").textContent = e.executable ?? "—";
  const r = Zw();
  tx(), Lb();
  const s = "error" in o ? null : o;
  s && ip(s.projects, "", s.unreadable);
  const a = await xN();
  if (await vR(s ? new Set(s.projects.map((i) => i.id)) : null, t, a?.view), a?.view.home && ce.active && await $w(), ce.active || (gn(), Dc(), "error" in o ? Mn.showError(o.error) : Mn.show(o)), await Promise.all([r, pT]), a) {
    const i = a.canvasDropped ? ` ${f("updates.canvasDropped")}` : "";
    a.view.tabs.some((c) => ce.find(c.id)?.record.state.document?.id !== c.document) ? ge(`${f("updates.partial")}${i}`, "error") : (nb(), ge(
      `${f(a.rolledBack ? "updates.restored" : "updates.completed", { version: e.version })}${i}`,
      a.rolledBack ? "error" : "info"
    ));
  } else ge(f("status.ready", { version: e.version }));
}, "read");
