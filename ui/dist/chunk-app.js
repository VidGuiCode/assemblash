import { m as yh, n as Oc, c as ro, u as it, a as sl, b as bh, d as Wb, O as bi, g as ir, F as Kb, e as Gb, f as wh, A as xh, P as Wt, i as Yb, h as al, j as $d, C as Sh, k as jh, l as kh, R as Ch, o as Eh, s as Nh, p as Xb, q as Jb, r as Zb, t as Qb, v as ew, w as tw, x as nw, y as ow, z as rw, B as sw, D as gf, E as aw, G as ic, H as iw, I as lw, J as cw, K as vf, L as yf, M as dw, N as wi, Q as Ne, S as uw, T as Ie, U as xi, V as fw, W as Jo, X as Dd, Y as pw, Z as Si, _ as il, $ as zc, a0 as hw, a1 as Ph, a2 as mw, a3 as bf, a4 as gw, a5 as vw, a6 as yw, a7 as wf, a8 as Th, a9 as Mh, aa as ei, ab as gn, ac as bw, ad as ww, ae as Ih, af as xw, ag as Od, ah as Sw, ai as jw, aj as kw, ak as Cw, al as Ew, am as Rh, an as lr, ao as zd, ap as Nw, aq as ll, ar as Fd, as as Pw, at as Ah, au as Fs, av as xf, aw as Le, ax as Me, ay as Us, az as ji, aA as Tw, aB as Mw, aC as Sf, aD as Iw, aE as _d, aF as Rw, aG as Lh, aH as _s, aI as Fc, aJ as cl, aK as ki, aL as zn, aM as Aw, aN as As, aO as fs, aP as $h, aQ as Lw, aR as $w, aS as jf, aT as kf, aU as Dw, aV as Ow, aW as zw, aX as Dh, aY as Zo, aZ as Oh, a_ as Fw, a$ as Cf, b0 as _w, b1 as Bw, b2 as Vw, b3 as Hw, b4 as Ef, b5 as qw, b6 as pa, b7 as Uw, b8 as zh, b9 as gt, ba as cr, bb as Fh, bc as ha, bd as _h, be as Ww, bf as Bh, bg as dl, bh as Kw, bi as Gw, bj as Vh, bk as Yw, bl as Bd, bm as Xw, bn as dr, bo as Vd, bp as Jw, bq as Zw, br as Hh, bs as Hd, bt as Qw, bu as ex, bv as tx, bw as qd, bx as nx, by as ox, bz as Nf, bA as rx, bB as sx, bC as qh, bD as ax, bE as ix, bF as Uh, bG as lx, bH as cx, bI as Ud, bJ as Wh, bK as Wd, bL as dx, bM as ma, bN as ux, bO as Kh, bP as Gh, bQ as fx, bR as px, bS as Kd, bT as hx, bU as ul, bV as mx, bW as gx, bX as vx, bY as Yh, bZ as yx, b_ as bx, b$ as wx, c0 as Pf, c1 as xx, c2 as Xh, c3 as Jh, c4 as Sx, c5 as jx, c6 as kx, c7 as Cx, c8 as Ex, c9 as Nx, ca as Px, cb as Tx, cc as Mx, cd as Ix, ce as Rx, cf as Ax, cg as Lx, ch as $x, ci as Dx, cj as Ox, ck as _c, cl as zx, cm as Fx, cn as _x, co as Bx, cp as Vx, cq as Hx } from "./chunk-main.js";
import { K as Ci, r as v, M as qx, z as fl, p as qr, t as qn, N as Ux, O as Wx, f as be, u as le, C as Zh, F as ur, Q as Gd, j as l, B as ae, a as _e, c as Ke, x as Je, b as cn, S as qt, E as Kx, i as Jn, V as pl, D as Ei, P as tn, v as Qh, W as em, X as Gx, Y as Yx, Z as Xx, _ as Yd, $ as Xd, U as Mn, a0 as Ao, d as kt, w as zt, g as bt, k as Ze, I as rn, a1 as Ni, l as Jx, H as hl, a2 as ps, h as tm, a3 as Zx, e as ml, A as wn, R as Tr, a4 as Tf, a5 as ti, L as nm, m as He, n as Ae, T as J, o as ne, G as Se, a6 as Qx, J as Pi } from "./chunk-mantine-root.js";
import { u as e0, I as Jt, T as Mf, S as pe } from "./chunk-Title.js";
import { t as u, formatCount as Ge, formatNumber as ge, getLocale as No, readNumber as om, numberText as t0, setLocale as n0 } from "./i18n.js";
function Ti(e, t) {
  return (n) => {
    if (typeof n != "string" || n.trim().length === 0) throw new Error(t);
    return `${e}-${n}`;
  };
}
function o0(e, t) {
  return e in t ? Ci(t[e]) : Ci(e);
}
function r0(e, t) {
  const n = e.map((o) => ({
    value: o,
    px: o0(o, t)
  }));
  return n.sort((o, r) => o.px - r.px), n;
}
function Dr(e) {
  return typeof e == "object" && e !== null ? "base" in e ? e.base : void 0 : e;
}
function wo(e, t, n) {
  return t === void 0 && n === void 0 ? e : t !== void 0 && n === void 0 ? Math.max(e, t) : Math.min(t === void 0 && n !== void 0 ? e : Math.max(e, t), n);
}
function s0(e, t) {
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
function Rr(e) {
  const t = v.useRef(e);
  return v.useEffect(() => {
    t.current = e;
  }), v.useMemo(() => ((...n) => t.current?.(...n)), []);
}
function gl(e, t) {
  const { delay: n, flushOnUnmount: o, leading: r, maxWait: s } = typeof t == "number" ? {
    delay: t,
    flushOnUnmount: !1,
    leading: !1,
    maxWait: void 0
  } : t, a = Rr(e), i = v.useRef(0), c = v.useRef(0), d = v.useRef(null), p = v.useMemo(() => {
    const f = Object.assign((...h) => {
      window.clearTimeout(i.current), d.current = h;
      const m = f._isFirstCall;
      f._isFirstCall = !1;
      function g() {
        window.clearTimeout(i.current), window.clearTimeout(c.current), i.current = 0, c.current = 0, f._isFirstCall = !0, f._hasPendingCallback = !1;
      }
      function b() {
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
        }, S = () => {
          i.current !== 0 && (g(), a(...h));
        }, k = () => {
          g();
        };
        f.flush = S, f.cancel = k, i.current = window.setTimeout(C, n), b();
        return;
      }
      if (r && !m) {
        f._hasPendingCallback = !0;
        const C = () => {
          i.current !== 0 && (g(), a(...h));
        }, S = () => {
          g();
        };
        f.flush = C, f.cancel = S;
        const k = () => {
          g();
        };
        i.current = window.setTimeout(k, n), b();
        return;
      }
      f._hasPendingCallback = !0;
      const w = () => {
        i.current !== 0 && (g(), a(...h));
      }, x = () => {
        g();
      };
      f.flush = w, f.cancel = x, i.current = window.setTimeout(w, n), b();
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
    o ? p.flush() : p.cancel();
  }, [p, o]), p;
}
function a0(e, t) {
  return qx("(prefers-color-scheme: dark)", e === "dark", t) ? "dark" : "light";
}
const i0 = (e) => (e + 1) % 1e6;
function l0() {
  const [, e] = v.useReducer(i0, 0);
  return e;
}
function c0(e, t, n) {
  const o = v.useEffectEvent(t);
  v.useEffect(() => (window.addEventListener(e, o, n), () => window.removeEventListener(e, o, n)), [e]);
}
function rm(e) {
  return {
    x: wo(e.x, 0, 1),
    y: wo(e.y, 0, 1)
  };
}
function sm(e, t, n = "ltr") {
  const o = v.useRef(!1), r = v.useRef(!1), s = v.useRef(0), a = v.useRef(null), [i, c] = v.useState(!1);
  return v.useEffect(() => (o.current = !0, () => {
    a.current?.();
  }), []), {
    ref: v.useCallback((d) => {
      const p = ({ x: S, y: k }) => {
        cancelAnimationFrame(s.current), s.current = requestAnimationFrame(() => {
          if (o.current && d) {
            d.style.userSelect = "none";
            const N = d.getBoundingClientRect();
            if (N.width && N.height) {
              const A = wo((S - N.left) / N.width, 0, 1);
              e({
                x: n === "ltr" ? A : 1 - A,
                y: wo((k - N.top) / N.height, 0, 1)
              });
            }
          }
        });
      }, f = () => {
        document.addEventListener("mousemove", w), document.addEventListener("mouseup", g), document.addEventListener("touchmove", C, { passive: !1 }), document.addEventListener("touchend", g);
      }, h = () => {
        document.removeEventListener("mousemove", w), document.removeEventListener("mouseup", g), document.removeEventListener("touchmove", C), document.removeEventListener("touchend", g);
      }, m = () => {
        !r.current && o.current && (r.current = !0, typeof t?.onScrubStart == "function" && t.onScrubStart(), c(!0), f());
      }, g = () => {
        r.current && o.current && (r.current = !1, c(!1), h(), setTimeout(() => {
          typeof t?.onScrubEnd == "function" && t.onScrubEnd();
        }, 0));
      }, b = (S) => {
        m(), S.preventDefault(), w(S);
      }, w = (S) => p({
        x: S.clientX,
        y: S.clientY
      }), x = (S) => {
        S.cancelable && S.preventDefault(), m(), C(S);
      }, C = (S) => {
        S.cancelable && S.preventDefault(), p({
          x: S.changedTouches[0].clientX,
          y: S.changedTouches[0].clientY
        });
      };
      return d?.addEventListener("mousedown", b), d?.addEventListener("touchstart", x, { passive: !1 }), a.current = () => {
        h(), cancelAnimationFrame(s.current);
      }, () => {
        d && (d.removeEventListener("mousedown", b), d.removeEventListener("touchstart", x));
      };
    }, [n, e]),
    active: i
  };
}
function d0(e, t) {
  if (!e || !t) return !1;
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n += 1) if (!s0(e[n], t[n])) return !1;
  return !0;
}
function u0(e) {
  const t = v.useRef([]), n = v.useRef(0);
  return d0(t.current, e) || (t.current = e, n.current += 1), [n.current];
}
function If(e, t) {
  v.useEffect(e, u0(t));
}
function f0(e, t, n = { autoInvoke: !1 }) {
  const o = v.useRef(null), r = Rr(e), s = v.useCallback((...i) => {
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
function p0(e) {
  const t = v.useRef(void 0);
  return v.useEffect(() => {
    t.current = e;
  }, [e]), t.current;
}
function h0() {
  const [e, t] = v.useState(!1);
  return fl(() => {
    t(typeof window < "u" && !m0() && "EyeDropper" in window);
  }, []), {
    supported: e,
    open: v.useCallback((n = {}) => e ? new window.EyeDropper().open(n) : Promise.resolve(void 0), [e])
  };
}
function m0() {
  return navigator.userAgent.includes("OPR");
}
function g0(e, t, n) {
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
function v0() {
  const [e, t] = v.useState(!1);
  return v.useEffect(() => t(!0), []), e;
}
function y0(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function lc(e) {
  return e.current ? e.current.scrollHeight : "auto";
}
function Mi(e) {
  return typeof e == "number" && e > 0;
}
function b0({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    height: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = v.useEffectEvent(() => o?.()), c = v.useEffectEvent(() => n?.()), d = v.useRef(null), [p, f] = v.useState(r ? {} : a), [h, m] = v.useState(r ? "entered" : "exited"), g = (S) => {
    qn.flushSync(() => f(S));
  }, b = (S) => {
    g((k) => ({
      ...k,
      ...S
    }));
  }, w = (S) => {
    const k = e ?? y0(S);
    return { transition: `height ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, x = v.useRef(0);
  qr(() => {
    x.current += 1;
    const S = x.current, k = () => x.current === S;
    e !== 0 && i(), r ? window.requestAnimationFrame(() => {
      !k() || !d.current || (qn.flushSync(() => m("entering")), b({
        willChange: "height",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !d.current) return;
        const N = lc(d);
        if (!Mi(N)) {
          g({}), m("entered"), c();
          return;
        }
        b({
          ...w(N),
          height: N
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!k() || !d.current) return;
      qn.flushSync(() => m("exiting"));
      const N = lc(d);
      if (!Mi(N)) {
        g(a), m("exited"), c();
        return;
      }
      b({
        ...w(N),
        willChange: "height",
        height: N
      }), window.requestAnimationFrame(() => {
        !k() || !d.current || b({
          height: 0,
          overflow: "hidden"
        });
      });
    });
  }, [r]);
  const C = (S) => {
    if (!(S.target !== d.current || S.propertyName !== "height"))
      if (r) {
        const k = lc(d);
        k === p.height ? g({}) : b({ height: k }), m("entered"), c();
      } else p.height === 0 && (g(a), m("exited"), c());
  };
  return {
    state: h,
    getCollapseProps: (S) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: yh(d, S?.ref),
      onTransitionEnd: C,
      style: {
        boxSizing: "border-box",
        ...S?.style,
        ...p
      }
    })
  };
}
function w0(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function cc(e) {
  return e.current ? e.current.scrollWidth : "auto";
}
function x0({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    width: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = v.useEffectEvent(() => o?.()), c = v.useEffectEvent(() => n?.()), d = v.useRef(null), [p, f] = v.useState(r ? {} : a), [h, m] = v.useState(r ? "entered" : "exited"), g = (S) => {
    qn.flushSync(() => f(S));
  }, b = (S) => {
    g((k) => ({
      ...k,
      ...S
    }));
  }, w = (S) => {
    const k = e ?? w0(S);
    return { transition: `width ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, x = v.useRef(0);
  qr(() => {
    x.current += 1;
    const S = x.current, k = () => x.current === S;
    e !== 0 && i(), r ? window.requestAnimationFrame(() => {
      !k() || !d.current || (qn.flushSync(() => m("entering")), b({
        willChange: "width",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !d.current) return;
        const N = cc(d);
        if (!Mi(N)) {
          g({}), m("entered"), c();
          return;
        }
        b({
          ...w(N),
          width: N
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!k() || !d.current) return;
      qn.flushSync(() => m("exiting"));
      const N = cc(d);
      if (!Mi(N)) {
        g(a), m("exited"), c();
        return;
      }
      b({
        ...w(N),
        willChange: "width",
        width: N
      }), window.requestAnimationFrame(() => {
        !k() || !d.current || b({
          width: 0,
          overflow: "hidden"
        });
      });
    });
  }, [r]);
  const C = (S) => {
    if (!(S.target !== d.current || S.propertyName !== "width"))
      if (r) {
        const k = cc(d);
        k === p.width ? g({}) : b({ width: k }), m("entered"), c();
      } else p.width === 0 && (g(a), m("exited"), c());
  };
  return {
    state: h,
    getCollapseProps: (S) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: yh(d, S?.ref),
      onTransitionEnd: C,
      style: {
        boxSizing: "border-box",
        ...S?.style,
        ...p
      }
    })
  };
}
function am() {
  return typeof process < "u" && process.env, "development";
}
function im(e) {
  const t = /* @__PURE__ */ new Map();
  return (...n) => {
    const o = JSON.stringify(n);
    if (t.has(o)) return t.get(o);
    const r = e(...n);
    return t.set(o, r), r;
  };
}
function S0(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
function ni(e, t = document) {
  const n = t.querySelector(e);
  if (n) return n;
  const o = t.querySelectorAll("*");
  for (let r = 0; r < o.length; r += 1) {
    const s = o[r];
    if (s.shadowRoot) {
      const a = ni(e, s.shadowRoot);
      if (a) return a;
    }
  }
  return null;
}
function Fn(e, t = document) {
  const n = [], o = t.querySelectorAll(e);
  n.push(...Array.from(o));
  const r = t.querySelectorAll("*");
  for (let s = 0; s < r.length; s += 1) {
    const a = r[s];
    if (a.shadowRoot) {
      const i = Fn(e, a.shadowRoot);
      n.push(...i);
    }
  }
  return n;
}
function En(e) {
  if (!e) return document;
  const t = e.getRootNode();
  return t instanceof ShadowRoot || t instanceof Document ? t : document;
}
function ga(e, t) {
  return typeof e == "boolean" ? e : t.autoContrast;
}
function Rf(e) {
  const t = document.createElement("style");
  return t.setAttribute("data-mantine-styles", "inline"), t.innerHTML = "*, *::before, *::after {transition: none !important;}", t.setAttribute("data-mantine-disable-transition", "true"), e && t.setAttribute("nonce", e), document.head.appendChild(t), () => document.querySelectorAll("[data-mantine-disable-transition]").forEach((o) => o.remove());
}
function j0({ keepTransitions: e } = {}) {
  const t = v.useRef(Oc), n = v.useRef(-1), o = v.use(Ux), r = Wx(), s = v.useRef(r?.());
  if (!o) throw new Error("[@mantine/core] MantineProvider was not found in tree");
  const a = (f) => {
    o.setColorScheme(f), t.current = e ? () => {
    } : Rf(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, i = () => {
    o.clearColorScheme(), t.current = e ? () => {
    } : Rf(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, c = a0("light", { getInitialValueInEffect: !1 }), d = o.colorScheme === "auto" ? c : o.colorScheme, p = v.useCallback(() => a(d === "light" ? "dark" : "light"), [a, d]);
  return v.useEffect(() => () => {
    t.current?.(), window.clearTimeout(n.current);
  }, []), {
    colorScheme: o.colorScheme,
    setColorScheme: a,
    clearColorScheme: i,
    toggleColorScheme: p
  };
}
function Ii(e, t) {
  return Array.isArray(e) ? [...e].reduce((n, o) => ({
    ...n,
    ...Ii(o, t)
  }), {}) : typeof e == "function" ? e(t) : e ?? {};
}
const k0 = {
  transitionDuration: 200,
  transitionTimingFunction: "ease",
  animateOpacity: !0,
  orientation: "vertical",
  keepMounted: !0,
  keepMountedMode: "activity"
}, lm = be((e) => {
  const { children: t, expanded: n, transitionDuration: o, transitionTimingFunction: r, style: s, onTransitionEnd: a, onTransitionStart: i, animateOpacity: c, keepMounted: d, keepMountedMode: p, ref: f, orientation: h, ...m } = le("Collapse", k0, e), g = Zh(), b = ur(), w = Gd(), x = b.respectReducedMotion && w ? 0 : o, C = (h === "horizontal" ? x0 : b0)({
    expanded: n,
    transitionDuration: x,
    transitionTimingFunction: r,
    onTransitionEnd: a,
    onTransitionStart: i,
    keepMounted: !1
  });
  if (x === 0)
    return d === !0 && (p === "display-none" || g !== "test") ? p === "display-none" ? /* @__PURE__ */ l.jsx(ae, {
      ...m,
      style: {
        ...Ii(s, b),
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
  const S = C.state === "exited";
  let k;
  return d === !1 ? k = S ? null : t : d === !0 ? k = p === "display-none" ? t : /* @__PURE__ */ l.jsx(v.Activity, {
    mode: S ? "hidden" : "visible",
    children: t
  }) : k = t, /* @__PURE__ */ l.jsx(ae, {
    ...m,
    ...C.getCollapseProps({
      style: {
        opacity: n || !c ? 1 : 0,
        transition: c ? `opacity ${x}ms ${r}` : "none",
        ...Ii(s, b),
        ...d && p === "display-none" && S ? { display: "none" } : {}
      },
      ref: f
    }),
    children: k
  });
});
lm.displayName = "@mantine/core/Collapse";
const [C0, dn] = ro("ScrollArea.Root component was not found in tree");
function Po(e, t) {
  const n = v.useEffectEvent(t);
  fl(() => {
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
function E0(e) {
  const { style: t, ...n } = e, o = dn(), [r, s] = v.useState(0), [a, i] = v.useState(0), c = !!(r && a);
  return Po(o.scrollbarX, () => {
    const d = o.scrollbarX?.offsetHeight || 0;
    o.onCornerHeightChange(d), i(d);
  }), Po(o.scrollbarY, () => {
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
function N0(e) {
  const t = dn(), n = !!(t.scrollbarX && t.scrollbarY);
  return t.type !== "scroll" && n ? /* @__PURE__ */ l.jsx(E0, { ...e }) : null;
}
const P0 = {
  scrollHideDelay: 1e3,
  type: "hover"
};
function cm(e) {
  const { type: t, scrollHideDelay: n, scrollbars: o, getStyles: r, ref: s, ...a } = le("ScrollAreaRoot", P0, e), [i, c] = v.useState(null), [d, p] = v.useState(null), [f, h] = v.useState(null), [m, g] = v.useState(null), [b, w] = v.useState(null), [x, C] = v.useState(0), [S, k] = v.useState(0), [N, A] = v.useState(!1), [D, M] = v.useState(!1), L = it(s, c);
  return /* @__PURE__ */ l.jsx(C0, {
    value: {
      type: t,
      scrollHideDelay: n,
      scrollArea: i,
      viewport: d,
      onViewportChange: p,
      content: f,
      onContentChange: h,
      scrollbarX: m,
      onScrollbarXChange: g,
      scrollbarXEnabled: N,
      onScrollbarXEnabledChange: A,
      scrollbarY: b,
      onScrollbarYChange: w,
      scrollbarYEnabled: D,
      onScrollbarYEnabledChange: M,
      onCornerWidthChange: C,
      onCornerHeightChange: k,
      getStyles: r
    },
    children: /* @__PURE__ */ l.jsx(ae, {
      ...a,
      ref: L,
      __vars: {
        "--sa-corner-width": o !== "xy" ? "0px" : `${x}px`,
        "--sa-corner-height": o !== "xy" ? "0px" : `${S}px`
      }
    })
  });
}
cm.displayName = "@mantine/core/ScrollAreaRoot";
function dm(e, t) {
  const n = e / t;
  return Number.isNaN(n) ? 0 : n;
}
function vl(e) {
  const t = dm(e.viewport, e.content), n = e.scrollbar.paddingStart + e.scrollbar.paddingEnd, o = (e.scrollbar.size - n) * t;
  return Math.max(o, 18);
}
function um(e, t) {
  return (n) => {
    if (e[0] === e[1] || t[0] === t[1]) return t[0];
    const o = (t[1] - t[0]) / (e[1] - e[0]);
    return t[0] + o * (n - e[0]);
  };
}
function T0(e, [t, n]) {
  return Math.min(n, Math.max(t, e));
}
function Af(e, t, n = "ltr") {
  const o = vl(t), r = t.scrollbar.paddingStart + t.scrollbar.paddingEnd, s = t.scrollbar.size - r, a = t.content - t.viewport, i = s - o, c = T0(e, n === "ltr" ? [0, a] : [a * -1, 0]);
  return um([0, a], [0, i])(c);
}
function M0(e, t, n, o = "ltr") {
  const r = vl(n), s = r / 2, a = t || s, i = r - a, c = n.scrollbar.paddingStart + a, d = n.scrollbar.size - n.scrollbar.paddingEnd - i, p = n.content - n.viewport, f = o === "ltr" ? [0, p] : [p * -1, 0];
  return um([c, d], f)(e);
}
function fm(e, t) {
  return e > 0 && e < t;
}
function ho(e) {
  return e ? parseInt(e, 10) : 0;
}
function qo(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return (o) => {
    e?.(o), (n === !1 || !o.defaultPrevented) && t?.(o);
  };
}
const [I0, pm] = ro("ScrollAreaScrollbar was not found in tree");
function hm(e) {
  const { sizes: t, hasThumb: n, onThumbChange: o, onThumbPointerUp: r, onThumbPointerDown: s, onThumbPositionChange: a, onDragScroll: i, onWheelScroll: c, onResize: d, ref: p, ...f } = e, h = dn(), [m, g] = v.useState(null), b = it(p, g), w = v.useRef(null), x = v.useRef(""), { viewport: C } = h, S = t.content - t.viewport, k = v.useEffectEvent(c), N = Rr(a), A = gl(d, 10), D = (M) => {
    if (w.current) {
      const L = M.clientX - w.current.left, I = M.clientY - w.current.top;
      i({
        x: L,
        y: I
      });
    }
  };
  return v.useEffect(() => {
    const M = (L) => {
      const I = L.target;
      m?.contains(I) && k(L, S);
    };
    return document.addEventListener("wheel", M, { passive: !1 }), () => document.removeEventListener("wheel", M, { passive: !1 });
  }, [
    C,
    m,
    S
  ]), v.useEffect(N, [t, N]), Po(m, A), Po(h.content, A), /* @__PURE__ */ l.jsx(I0, {
    value: {
      scrollbar: m,
      hasThumb: n,
      onThumbChange: Rr(o),
      onThumbPointerUp: Rr(r),
      onThumbPositionChange: N,
      onThumbPointerDown: Rr(s)
    },
    children: /* @__PURE__ */ l.jsx("div", {
      ...f,
      ref: b,
      "data-mantine-scrollbar": !0,
      style: {
        position: "absolute",
        ...f.style
      },
      onPointerDown: qo(e.onPointerDown, (M) => {
        M.preventDefault(), M.button === 0 && (M.target.setPointerCapture(M.pointerId), w.current = m.getBoundingClientRect(), x.current = document.body.style.webkitUserSelect, document.body.style.webkitUserSelect = "none", D(M));
      }),
      onPointerMove: qo(e.onPointerMove, D),
      onPointerUp: qo(e.onPointerUp, (M) => {
        const L = M.target;
        L.hasPointerCapture(M.pointerId) && (M.preventDefault(), L.releasePointerCapture(M.pointerId));
      }),
      onLostPointerCapture: () => {
        document.body.style.webkitUserSelect = x.current, w.current = null;
      }
    })
  });
}
const mm = (e) => {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = dn(), [i, c] = v.useState(), d = v.useRef(null), p = it(r, d, a.onScrollbarXChange);
  return v.useEffect(() => {
    d.current && c(getComputedStyle(d.current));
  }, [d]), /* @__PURE__ */ l.jsx(hm, {
    "data-orientation": "horizontal",
    ...s,
    ref: p,
    sizes: t,
    style: {
      ...o,
      "--sa-thumb-width": `${vl(t)}px`
    },
    onThumbPointerDown: (f) => e.onThumbPointerDown(f.x),
    onDragScroll: (f) => e.onDragScroll(f.x),
    onWheelScroll: (f, h) => {
      if (a.viewport) {
        const m = a.viewport.scrollLeft + f.deltaX;
        e.onWheelScroll(m), fm(m, h) && f.preventDefault();
      }
    },
    onResize: () => {
      d.current && a.viewport && i && n({
        content: a.viewport.scrollWidth,
        viewport: a.viewport.offsetWidth,
        scrollbar: {
          size: d.current.clientWidth,
          paddingStart: ho(i.paddingLeft),
          paddingEnd: ho(i.paddingRight)
        }
      });
    }
  });
};
mm.displayName = "@mantine/core/ScrollAreaScrollbarX";
function gm(e) {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = dn(), [i, c] = v.useState(), d = v.useRef(null), p = it(r, d, a.onScrollbarYChange);
  return v.useEffect(() => {
    d.current && c(window.getComputedStyle(d.current));
  }, []), /* @__PURE__ */ l.jsx(hm, {
    ...s,
    "data-orientation": "vertical",
    ref: p,
    sizes: t,
    style: {
      "--sa-thumb-height": `${vl(t)}px`,
      ...o
    },
    onThumbPointerDown: (f) => e.onThumbPointerDown(f.y),
    onDragScroll: (f) => e.onDragScroll(f.y),
    onWheelScroll: (f, h) => {
      if (a.viewport) {
        const m = a.viewport.scrollTop + f.deltaY;
        e.onWheelScroll(m), fm(m, h) && f.preventDefault();
      }
    },
    onResize: () => {
      d.current && a.viewport && i && n({
        content: a.viewport.scrollHeight,
        viewport: a.viewport.offsetHeight,
        scrollbar: {
          size: d.current.clientHeight,
          paddingStart: ho(i.paddingTop),
          paddingEnd: ho(i.paddingBottom)
        }
      });
    }
  });
}
gm.displayName = "@mantine/core/ScrollAreaScrollbarY";
function yl(e) {
  const { orientation: t = "vertical", ...n } = e, { dir: o } = sl(), r = dn(), s = v.useRef(null), a = v.useRef(0), [i, c] = v.useState({
    content: 0,
    viewport: 0,
    scrollbar: {
      size: 0,
      paddingStart: 0,
      paddingEnd: 0
    }
  }), d = dm(i.viewport, i.content), p = {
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
  }, f = (h, m) => M0(h, a.current, i, m);
  return t === "horizontal" ? /* @__PURE__ */ l.jsx(mm, {
    ...p,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const h = r.viewport.scrollLeft, m = Af(h, i, o);
        s.current.style.transform = `translate3d(${m}px, 0, 0)`;
      }
    },
    onWheelScroll: (h) => {
      r.viewport && (r.viewport.scrollLeft = h);
    },
    onDragScroll: (h) => {
      r.viewport && (r.viewport.scrollLeft = f(h, o));
    }
  }) : t === "vertical" ? /* @__PURE__ */ l.jsx(gm, {
    ...p,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const h = r.viewport.scrollTop, m = Af(h, i);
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
yl.displayName = "@mantine/core/ScrollAreaScrollbarVisible";
function Jd(e) {
  const t = dn(), { forceMount: n, ...o } = e, [r, s] = v.useState(!1), a = e.orientation === "horizontal", i = gl(() => {
    if (t.viewport) {
      const c = t.viewport.offsetWidth < t.viewport.scrollWidth, d = t.viewport.offsetHeight < t.viewport.scrollHeight;
      s(a ? c : d);
    }
  }, 10);
  return Po(t.viewport, i), Po(t.content, i), n || r ? /* @__PURE__ */ l.jsx(yl, {
    "data-state": r ? "visible" : "hidden",
    ...o
  }) : null;
}
Jd.displayName = "@mantine/core/ScrollAreaScrollbarAuto";
function vm(e) {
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
  }, [o.scrollArea, o.scrollHideDelay]), t || r ? /* @__PURE__ */ l.jsx(Jd, {
    "data-state": r ? "visible" : "hidden",
    ...n
  }) : null;
}
vm.displayName = "@mantine/core/ScrollAreaScrollbarHover";
function R0(e) {
  const { forceMount: t, ...n } = e, o = dn(), r = e.orientation === "horizontal", [s, a] = v.useState("hidden"), i = gl(() => a("idle"), 100);
  return v.useEffect(() => {
    if (s === "idle") {
      const c = window.setTimeout(() => a("hidden"), o.scrollHideDelay);
      return () => window.clearTimeout(c);
    }
  }, [s, o.scrollHideDelay]), v.useEffect(() => {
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
  ]), t || s !== "hidden" ? /* @__PURE__ */ l.jsx(yl, {
    "data-state": s === "hidden" ? "hidden" : "visible",
    ...n,
    onPointerEnter: qo(e.onPointerEnter, () => a("interacting")),
    onPointerLeave: qo(e.onPointerLeave, () => a("idle"))
  }) : null;
}
function Bc(e) {
  const { forceMount: t, ...n } = e, o = dn(), { onScrollbarXEnabledChange: r, onScrollbarYEnabledChange: s } = o, a = e.orientation === "horizontal";
  return v.useEffect(() => (a ? r(!0) : s(!0), () => {
    a ? r(!1) : s(!1);
  }), [
    a,
    r,
    s
  ]), o.type === "hover" ? /* @__PURE__ */ l.jsx(vm, {
    ...n,
    forceMount: t
  }) : o.type === "scroll" ? /* @__PURE__ */ l.jsx(R0, {
    ...n,
    forceMount: t
  }) : o.type === "auto" ? /* @__PURE__ */ l.jsx(Jd, {
    ...n,
    forceMount: t
  }) : o.type === "always" ? /* @__PURE__ */ l.jsx(yl, { ...n }) : null;
}
Bc.displayName = "@mantine/core/ScrollAreaScrollbar";
function A0(e, t = () => {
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
function ym(e) {
  const { style: t, ref: n, ...o } = e, r = dn(), s = pm(), { onThumbPositionChange: a } = s, i = it(n, s.onThumbChange), c = v.useRef(void 0), d = gl(() => {
    c.current && (c.current(), c.current = void 0);
  }, 100);
  return v.useEffect(() => {
    const { viewport: p } = r;
    if (p) {
      const f = () => {
        if (d(), !c.current) {
          const h = A0(p, a);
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
    onPointerDownCapture: qo(e.onPointerDownCapture, (p) => {
      const f = p.target.getBoundingClientRect(), h = p.clientX - f.left, m = p.clientY - f.top;
      s.onThumbPointerDown({
        x: h,
        y: m
      });
    }),
    onPointerUp: qo(e.onPointerUp, s.onThumbPointerUp)
  });
}
ym.displayName = "@mantine/core/ScrollAreaThumb";
function Vc(e) {
  const { forceMount: t, ...n } = e, o = pm();
  return t || o.hasThumb ? /* @__PURE__ */ l.jsx(ym, { ...n }) : null;
}
Vc.displayName = "@mantine/core/ScrollAreaThumb";
function bm({ children: e, style: t, ref: n, onWheel: o, ...r }) {
  const s = dn(), a = it(n, s.onViewportChange), i = (c) => {
    if (o?.(c), s.scrollbarXEnabled && s.viewport && c.shiftKey) {
      const { scrollTop: d, scrollHeight: p, clientHeight: f, scrollWidth: h, clientWidth: m } = s.viewport, g = d < 1, b = d >= p - f - 1;
      h > m && (g || b) && c.stopPropagation();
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
bm.displayName = "@mantine/core/ScrollAreaViewport";
var Zd = {
  root: "m_d57069b5",
  content: "m_b1336c6",
  viewport: "m_c0783ff9",
  viewportInner: "m_f8f631dd",
  scrollbar: "m_c44ba933",
  thumb: "m_d8b5e363",
  corner: "m_21657268"
};
const wm = {
  scrollHideDelay: 1e3,
  type: "hover",
  scrollbars: "xy"
}, xm = Ke((e, { scrollbarSize: t, overscrollBehavior: n, scrollbars: o }) => {
  let r = n;
  return n && o && (o === "x" ? r = `${n} auto` : o === "y" && (r = `auto ${n}`)), { root: {
    "--scrollarea-scrollbar-size": Je(t),
    "--scrollarea-over-scroll-behavior": r
  } };
}), Ln = be((e) => {
  const t = le("ScrollArea", wm, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, scrollbarSize: i, vars: c, type: d, scrollHideDelay: p, viewportProps: f, viewportRef: h, onScrollPositionChange: m, children: g, offsetScrollbars: b, scrollbars: w, onBottomReached: x, onTopReached: C, onLeftReached: S, onRightReached: k, overscrollBehavior: N, startScrollPosition: A, verticalScrollbarPosition: D, attributes: M, ...L } = t, [I, V] = v.useState(!1), [O, _] = v.useState(!1), [F, q] = v.useState(!1), z = v.useRef(!0), P = v.useRef(!1), E = v.useRef(!0), T = v.useRef(!1), $ = _e({
    name: "ScrollArea",
    props: t,
    classes: Zd,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: M,
    vars: c,
    varsResolver: xm
  }), H = v.useRef(null), [R, B] = v.useState(null), X = v.useCallback((re) => {
    B((ce) => ce === re ? ce : re);
  }, []), Q = bh([
    h,
    H,
    X
  ]);
  return Po(b === "present" ? R : null, () => {
    const re = H.current;
    re && (_(re.scrollHeight > re.clientHeight), q(re.scrollWidth > re.clientWidth));
  }), fl(() => {
    A && H.current && H.current.scrollTo({
      left: A.x ?? 0,
      top: A.y ?? 0
    });
  }, []), /* @__PURE__ */ l.jsxs(cm, {
    getStyles: $,
    type: d === "never" ? "always" : d,
    scrollHideDelay: p,
    scrollbars: w,
    ...$("root"),
    ...L,
    children: [
      /* @__PURE__ */ l.jsx(bm, {
        ...f,
        ...$("viewport", { style: f?.style }),
        ref: Q,
        "data-offset-scrollbars": b === !0 ? "xy" : b || void 0,
        "data-scrollbars": w || void 0,
        "data-vertical-scrollbar-position": D || void 0,
        "data-horizontal-hidden": b === "present" && !F ? "true" : void 0,
        "data-vertical-hidden": b === "present" && !O ? "true" : void 0,
        onScroll: (re) => {
          f?.onScroll?.(re), m?.({
            x: re.currentTarget.scrollLeft,
            y: re.currentTarget.scrollTop
          });
          const { scrollTop: ce, scrollHeight: fe, clientHeight: Ee, scrollLeft: oe, scrollWidth: G, clientWidth: ie } = re.currentTarget, me = ce - (fe - Ee) >= -0.8, ve = ce === 0;
          me && !P.current && x?.(), ve && !z.current && C?.(), P.current = me, z.current = ve;
          const te = oe - (G - ie) >= -0.8, K = oe === 0;
          te && !T.current && k?.(), K && !E.current && S?.(), T.current = te, E.current = K;
        },
        children: g
      }),
      (w === "xy" || w === "x") && /* @__PURE__ */ l.jsx(Bc, {
        ...$("scrollbar"),
        orientation: "horizontal",
        "data-vertical-scrollbar-position": D || void 0,
        "data-hidden": d === "never" || b === "present" && !F ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => V(!0),
        onMouseLeave: () => V(!1),
        children: /* @__PURE__ */ l.jsx(Vc, { ...$("thumb") })
      }),
      (w === "xy" || w === "y") && /* @__PURE__ */ l.jsx(Bc, {
        ...$("scrollbar"),
        orientation: "vertical",
        "data-vertical-scrollbar-position": D || void 0,
        "data-hidden": d === "never" || b === "present" && !O ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => V(!0),
        onMouseLeave: () => V(!1),
        children: /* @__PURE__ */ l.jsx(Vc, { ...$("thumb") })
      }),
      /* @__PURE__ */ l.jsx(N0, {
        ...$("corner"),
        "data-vertical-scrollbar-position": D || void 0,
        "data-hovered": I || void 0,
        "data-hidden": d === "never" || void 0
      })
    ]
  });
});
Ln.displayName = "@mantine/core/ScrollArea";
const Qd = be((e) => {
  const { children: t, classNames: n, styles: o, scrollbarSize: r, scrollHideDelay: s, type: a, dir: i, offsetScrollbars: c, overscrollBehavior: d, viewportRef: p, onScrollPositionChange: f, unstyled: h, variant: m, viewportProps: g, scrollbars: b, style: w, vars: x, onBottomReached: C, onTopReached: S, startScrollPosition: k, verticalScrollbarPosition: N, onOverflowChange: A, ...D } = le("ScrollAreaAutosize", wm, e), M = v.useRef(null), [L, I] = v.useState(null), V = v.useCallback((z) => {
    I((P) => P === z ? P : z);
  }, []), O = bh([
    p,
    M,
    V
  ]), _ = v.useRef(!1), F = v.useRef(!1), q = v.useEffectEvent(() => {
    const z = M.current;
    if (!z || !A) return;
    const P = z.scrollHeight > z.clientHeight;
    P !== _.current && (F.current ? A(P) : (F.current = !0, P && A(!0)), _.current = P);
  });
  return Po(A ? L : null, q), /* @__PURE__ */ l.jsx(ae, {
    ...D,
    variant: m,
    style: [{
      display: "flex",
      overflow: "hidden"
    }, w],
    children: /* @__PURE__ */ l.jsx(ae, {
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
      children: /* @__PURE__ */ l.jsx(Ln, {
        classNames: n,
        styles: o,
        scrollHideDelay: s,
        scrollbarSize: r,
        type: a,
        dir: i,
        offsetScrollbars: c,
        overscrollBehavior: d,
        viewportRef: O,
        onScrollPositionChange: f,
        unstyled: h,
        variant: m,
        viewportProps: g,
        vars: x,
        scrollbars: b,
        onBottomReached: C,
        onTopReached: S,
        startScrollPosition: k,
        verticalScrollbarPosition: N,
        "data-autosize": "true",
        children: t
      })
    })
  });
});
Ln.classes = Zd;
Ln.varsResolver = xm;
Qd.displayName = "@mantine/core/ScrollAreaAutosize";
Qd.classes = Zd;
Ln.Autosize = Qd;
const L0 = {
  duration: 100,
  transition: "fade"
};
function Lf(e, t) {
  return {
    ...L0,
    ...t,
    ...e
  };
}
const [$0, so] = ro("ModalBase component was not found in tree");
function D0({ opened: e, transitionDuration: t }) {
  const [n, o] = v.useState(e), r = v.useRef(-1), s = Gd() ? 0 : t;
  return v.useEffect(() => (e ? (o(!0), window.clearTimeout(r.current)) : s === 0 ? o(!1) : r.current = window.setTimeout(() => o(!1), s), () => window.clearTimeout(r.current)), [e, s]), n;
}
function O0({ id: e, transitionProps: t, opened: n, trapFocus: o, closeOnEscape: r, onClose: s, returnFocus: a, handledEscapeEvents: i }) {
  const c = cn(e), [d, p] = v.useState(!1), [f, h] = v.useState(!1), m = typeof t?.duration == "number" ? t?.duration : 200, g = D0({
    opened: n,
    transitionDuration: m
  });
  return c0("keydown", (b) => {
    b.key === "Escape" && r && !b.isComposing && n && !i?.has(b) && b.target?.getAttribute("data-mantine-stop-propagation") !== "true" && (i?.add(b), s());
  }, { capture: !0 }), Wb({
    opened: n,
    shouldReturnFocus: o && a
  }), {
    _id: c,
    titleMounted: d,
    bodyMounted: f,
    shouldLockScroll: g,
    setTitleMounted: p,
    setBodyMounted: h
  };
}
var Nn = function() {
  return Nn = Object.assign || function(t) {
    for (var n, o = 1, r = arguments.length; o < r; o++) {
      n = arguments[o];
      for (var s in n) Object.prototype.hasOwnProperty.call(n, s) && (t[s] = n[s]);
    }
    return t;
  }, Nn.apply(this, arguments);
};
function Sm(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
function z0(e, t, n) {
  if (n || arguments.length === 2) for (var o = 0, r = t.length, s; o < r; o++)
    (s || !(o in t)) && (s || (s = Array.prototype.slice.call(t, 0, o)), s[o] = t[o]);
  return e.concat(s || Array.prototype.slice.call(t));
}
var oi = "right-scroll-bar-position", ri = "width-before-scroll-bar", F0 = "with-scroll-bars-hidden", _0 = "--removed-body-scroll-bar-size";
function dc(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function B0(e, t) {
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
var V0 = typeof window < "u" ? v.useLayoutEffect : v.useEffect, $f = /* @__PURE__ */ new WeakMap();
function H0(e, t) {
  var n = B0(null, function(o) {
    return e.forEach(function(r) {
      return dc(r, o);
    });
  });
  return V0(function() {
    var o = $f.get(n);
    if (o) {
      var r = new Set(o), s = new Set(e), a = n.current;
      r.forEach(function(i) {
        s.has(i) || dc(i, null);
      }), s.forEach(function(i) {
        r.has(i) || dc(i, a);
      });
    }
    $f.set(n, e);
  }, [e]), n;
}
function q0(e) {
  return e;
}
function U0(e, t) {
  t === void 0 && (t = q0);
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
function W0(e) {
  e === void 0 && (e = {});
  var t = U0(null);
  return t.options = Nn({ async: !0, ssr: !1 }, e), t;
}
var jm = function(e) {
  var t = e.sideCar, n = Sm(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var o = t.read();
  if (!o)
    throw new Error("Sidecar medium not found");
  return v.createElement(o, Nn({}, n));
};
jm.isSideCarExport = !0;
function K0(e, t) {
  return e.useMedium(t), jm;
}
var km = W0(), uc = function() {
}, bl = v.forwardRef(function(e, t) {
  var n = v.useRef(null), o = v.useState({
    onScrollCapture: uc,
    onWheelCapture: uc,
    onTouchMoveCapture: uc
  }), r = o[0], s = o[1], a = e.forwardProps, i = e.children, c = e.className, d = e.removeScrollBar, p = e.enabled, f = e.shards, h = e.sideCar, m = e.noRelative, g = e.noIsolation, b = e.inert, w = e.allowPinchZoom, x = e.as, C = x === void 0 ? "div" : x, S = e.gapMode, k = Sm(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), N = h, A = H0([n, t]), D = Nn(Nn({}, k), r);
  return v.createElement(
    v.Fragment,
    null,
    p && v.createElement(N, { sideCar: km, removeScrollBar: d, shards: f, noRelative: m, noIsolation: g, inert: b, setCallbacks: s, allowPinchZoom: !!w, lockRef: n, gapMode: S }),
    a ? v.cloneElement(v.Children.only(i), Nn(Nn({}, D), { ref: A })) : v.createElement(C, Nn({}, D, { className: c, ref: A }), i)
  );
});
bl.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
bl.classNames = {
  fullWidth: ri,
  zeroRight: oi
};
var G0 = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function Y0() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = G0();
  return t && e.setAttribute("nonce", t), e;
}
function X0(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function J0(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var Z0 = function() {
  var e = 0, t = null;
  return {
    add: function(n) {
      e == 0 && (t = Y0()) && (X0(t, n), J0(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, Q0 = function() {
  var e = Z0();
  return function(t, n) {
    v.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && n]);
  };
}, Cm = function() {
  var e = Q0(), t = function(n) {
    var o = n.styles, r = n.dynamic;
    return e(o, r), null;
  };
  return t;
}, eS = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, fc = function(e) {
  return parseInt(e || "", 10) || 0;
}, tS = function(e) {
  var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], o = t[e === "padding" ? "paddingTop" : "marginTop"], r = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [fc(n), fc(o), fc(r)];
}, nS = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return eS;
  var t = tS(e), n = document.documentElement.clientWidth, o = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, o - n + t[2] - t[0])
  };
}, oS = Cm(), Or = "data-scroll-locked", rS = function(e, t, n, o) {
  var r = e.left, s = e.top, a = e.right, i = e.gap;
  return n === void 0 && (n = "margin"), `
  .`.concat(F0, ` {
   overflow: hidden `).concat(o, `;
   padding-right: `).concat(i, "px ").concat(o, `;
  }
  body[`).concat(Or, `] {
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
  
  .`).concat(oi, ` {
    right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(ri, ` {
    margin-right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(oi, " .").concat(oi, ` {
    right: 0 `).concat(o, `;
  }
  
  .`).concat(ri, " .").concat(ri, ` {
    margin-right: 0 `).concat(o, `;
  }
  
  body[`).concat(Or, `] {
    `).concat(_0, ": ").concat(i, `px;
  }
`);
}, Df = function() {
  var e = parseInt(document.body.getAttribute(Or) || "0", 10);
  return isFinite(e) ? e : 0;
}, sS = function() {
  v.useEffect(function() {
    return document.body.setAttribute(Or, (Df() + 1).toString()), function() {
      var e = Df() - 1;
      e <= 0 ? document.body.removeAttribute(Or) : document.body.setAttribute(Or, e.toString());
    };
  }, []);
}, aS = function(e) {
  var t = e.noRelative, n = e.noImportant, o = e.gapMode, r = o === void 0 ? "margin" : o;
  sS();
  var s = v.useMemo(function() {
    return nS(r);
  }, [r]);
  return v.createElement(oS, { styles: rS(s, !t, r, n ? "" : "!important") });
}, Hc = !1;
if (typeof window < "u")
  try {
    var za = Object.defineProperty({}, "passive", {
      get: function() {
        return Hc = !0, !0;
      }
    });
    window.addEventListener("test", za, za), window.removeEventListener("test", za, za);
  } catch {
    Hc = !1;
  }
var Sr = Hc ? { passive: !1 } : !1, iS = function(e) {
  return e.tagName === "TEXTAREA";
}, Em = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var n = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    n[t] !== "hidden" && // contains scroll inside self
    !(n.overflowY === n.overflowX && !iS(e) && n[t] === "visible")
  );
}, lS = function(e) {
  return Em(e, "overflowY");
}, cS = function(e) {
  return Em(e, "overflowX");
}, Of = function(e, t) {
  var n = t.ownerDocument, o = t;
  do {
    typeof ShadowRoot < "u" && o instanceof ShadowRoot && (o = o.host);
    var r = Nm(e, o);
    if (r) {
      var s = Pm(e, o), a = s[1], i = s[2];
      if (a > i)
        return !0;
    }
    o = o.parentNode;
  } while (o && o !== n.body);
  return !1;
}, dS = function(e) {
  var t = e.scrollTop, n = e.scrollHeight, o = e.clientHeight;
  return [
    t,
    n,
    o
  ];
}, uS = function(e) {
  var t = e.scrollLeft, n = e.scrollWidth, o = e.clientWidth;
  return [
    t,
    n,
    o
  ];
}, Nm = function(e, t) {
  return e === "v" ? lS(t) : cS(t);
}, Pm = function(e, t) {
  return e === "v" ? dS(t) : uS(t);
}, fS = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, pS = function(e, t, n, o, r) {
  var s = fS(e, window.getComputedStyle(t).direction), a = s * o, i = n.target, c = t.contains(i), d = !1, p = a > 0, f = 0, h = 0;
  do {
    if (!i)
      break;
    var m = Pm(e, i), g = m[0], b = m[1], w = m[2], x = b - w - s * g;
    (g || x) && Nm(e, i) && (f += x, h += g);
    var C = i.parentNode;
    i = C && C.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? C.host : C;
  } while (
    // portaled content
    !c && i !== document.body || // self content
    c && (t.contains(i) || t === i)
  );
  return (p && Math.abs(f) < 1 || !p && Math.abs(h) < 1) && (d = !0), d;
}, Fa = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, zf = function(e) {
  return [e.deltaX, e.deltaY];
}, Ff = function(e) {
  return e && "current" in e ? e.current : e;
}, hS = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, mS = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, gS = 0, jr = [];
function vS(e) {
  var t = v.useRef([]), n = v.useRef([0, 0]), o = v.useRef(), r = v.useState(gS++)[0], s = v.useState(Cm)[0], a = v.useRef(e);
  v.useEffect(function() {
    a.current = e;
  }, [e]), v.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(r));
      var b = z0([e.lockRef.current], (e.shards || []).map(Ff), !0).filter(Boolean);
      return b.forEach(function(w) {
        return w.classList.add("allow-interactivity-".concat(r));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(r)), b.forEach(function(w) {
          return w.classList.remove("allow-interactivity-".concat(r));
        });
      };
    }
  }, [e.inert, e.lockRef.current, e.shards]);
  var i = v.useCallback(function(b, w) {
    if ("touches" in b && b.touches.length === 2 || b.type === "wheel" && b.ctrlKey)
      return !a.current.allowPinchZoom;
    var x = Fa(b), C = n.current, S = "deltaX" in b ? b.deltaX : C[0] - x[0], k = "deltaY" in b ? b.deltaY : C[1] - x[1], N, A = b.target, D = Math.abs(S) > Math.abs(k) ? "h" : "v";
    if ("touches" in b && D === "h" && A.type === "range")
      return !1;
    var M = window.getSelection(), L = M && M.anchorNode, I = L ? L === A || L.contains(A) : !1;
    if (I)
      return !1;
    var V = Of(D, A);
    if (!V)
      return !0;
    if (V ? N = D : (N = D === "v" ? "h" : "v", V = Of(D, A)), !V)
      return !1;
    if (!o.current && "changedTouches" in b && (S || k) && (o.current = N), !N)
      return !0;
    var O = o.current || N;
    return pS(O, w, b, O === "h" ? S : k);
  }, []), c = v.useCallback(function(b) {
    var w = b;
    if (!(!jr.length || jr[jr.length - 1] !== s)) {
      var x = "deltaY" in w ? zf(w) : Fa(w), C = t.current.filter(function(N) {
        return N.name === w.type && (N.target === w.target || w.target === N.shadowParent) && hS(N.delta, x);
      })[0];
      if (C && C.should) {
        w.cancelable && w.preventDefault();
        return;
      }
      if (!C) {
        var S = (a.current.shards || []).map(Ff).filter(Boolean).filter(function(N) {
          return N.contains(w.target);
        }), k = S.length > 0 ? i(w, S[0]) : !a.current.noIsolation;
        k && w.cancelable && w.preventDefault();
      }
    }
  }, []), d = v.useCallback(function(b, w, x, C) {
    var S = { name: b, delta: w, target: x, should: C, shadowParent: yS(x) };
    t.current.push(S), setTimeout(function() {
      t.current = t.current.filter(function(k) {
        return k !== S;
      });
    }, 1);
  }, []), p = v.useCallback(function(b) {
    n.current = Fa(b), o.current = void 0;
  }, []), f = v.useCallback(function(b) {
    d(b.type, zf(b), b.target, i(b, e.lockRef.current));
  }, []), h = v.useCallback(function(b) {
    d(b.type, Fa(b), b.target, i(b, e.lockRef.current));
  }, []);
  v.useEffect(function() {
    return jr.push(s), e.setCallbacks({
      onScrollCapture: f,
      onWheelCapture: f,
      onTouchMoveCapture: h
    }), document.addEventListener("wheel", c, Sr), document.addEventListener("touchmove", c, Sr), document.addEventListener("touchstart", p, Sr), function() {
      jr = jr.filter(function(b) {
        return b !== s;
      }), document.removeEventListener("wheel", c, Sr), document.removeEventListener("touchmove", c, Sr), document.removeEventListener("touchstart", p, Sr);
    };
  }, []);
  var m = e.removeScrollBar, g = e.inert;
  return v.createElement(
    v.Fragment,
    null,
    g ? v.createElement(s, { styles: mS(r) }) : null,
    m ? v.createElement(aS, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function yS(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const bS = K0(km, vS);
var Tm = v.forwardRef(function(e, t) {
  return v.createElement(bl, Nn({}, e, { ref: t, sideCar: bS }));
});
Tm.classNames = bl.classNames;
function Mm({ keepMounted: e, keepMountedMode: t = "activity", opened: n, onClose: o, id: r, transitionProps: s, onExitTransitionEnd: a, onEnterTransitionEnd: i, trapFocus: c, closeOnEscape: d, returnFocus: p, closeOnClickOutside: f, withinPortal: h, portalProps: m, lockScroll: g, children: b, zIndex: w, shadow: x, padding: C, __vars: S, unstyled: k, removeScrollProps: N, __handledEscapeEvents: A, ...D }) {
  const { _id: M, titleMounted: L, bodyMounted: I, shouldLockScroll: V, setTitleMounted: O, setBodyMounted: _ } = O0({
    id: r,
    transitionProps: s,
    opened: n,
    trapFocus: c,
    closeOnEscape: d,
    onClose: o,
    returnFocus: p,
    handledEscapeEvents: A
  }), { key: F, ...q } = N || {};
  return /* @__PURE__ */ l.jsx(bi, {
    ...m,
    withinPortal: h,
    children: /* @__PURE__ */ l.jsx($0, {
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
        getTitleId: () => `${M}-title`,
        getBodyId: () => `${M}-body`,
        titleMounted: L,
        bodyMounted: I,
        setTitleMounted: O,
        setBodyMounted: _,
        trapFocus: c,
        closeOnEscape: d,
        zIndex: w,
        unstyled: k
      },
      children: /* @__PURE__ */ l.jsx(Tm, {
        enabled: V && g,
        ...q,
        children: /* @__PURE__ */ l.jsx(ae, {
          ...D,
          id: M,
          __vars: {
            ...S,
            "--mb-z-index": (w || ir("modal")).toString(),
            "--mb-shadow": Kx(x),
            "--mb-padding": qt(C)
          },
          children: b
        })
      }, F)
    })
  });
}
Mm.displayName = "@mantine/core/ModalBase";
function wS() {
  const e = so();
  return v.useEffect(() => (e.setBodyMounted(!0), () => e.setBodyMounted(!1)), []), e.getBodyId();
}
var Ur = {
  title: "m_615af6c9",
  header: "m_b5489c3c",
  inner: "m_60c222c7",
  content: "m_fd1ab0aa",
  close: "m_606cb269",
  body: "m_5df29311"
};
function Im({ className: e, ...t }) {
  const n = wS(), o = so();
  return /* @__PURE__ */ l.jsx(ae, {
    id: n,
    className: Jn({ [Ur.body]: !o.unstyled }, e),
    ...t
  });
}
Im.displayName = "@mantine/core/ModalBaseBody";
function Rm({ className: e, onClick: t, ...n }) {
  const o = so();
  return /* @__PURE__ */ l.jsx(pl, {
    ...n,
    onClick: (r) => {
      o.onClose(), t?.(r);
    },
    className: Jn({ [Ur.close]: !o.unstyled }, e),
    unstyled: o.unstyled
  });
}
Rm.displayName = "@mantine/core/ModalBaseCloseButton";
function Am({ transitionProps: e, className: t, innerProps: n, onKeyDown: o, style: r, ref: s, ...a }) {
  const i = so();
  return /* @__PURE__ */ l.jsx(Ei, {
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
      className: Jn({ [Ur.inner]: !i.unstyled }, n.className),
      children: /* @__PURE__ */ l.jsx(Kb, {
        active: i.opened && i.trapFocus,
        innerRef: s,
        children: /* @__PURE__ */ l.jsx(tn, {
          ...a,
          component: "section",
          role: "dialog",
          tabIndex: -1,
          "aria-modal": !0,
          "aria-describedby": i.bodyMounted ? i.getBodyId() : void 0,
          "aria-labelledby": i.titleMounted ? i.getTitleId() : void 0,
          style: [r, c],
          className: Jn({ [Ur.content]: !i.unstyled }, t),
          unstyled: i.unstyled,
          children: a.children
        })
      })
    })
  });
}
Am.displayName = "@mantine/core/ModalBaseContent";
function Lm({ className: e, ...t }) {
  const n = so();
  return /* @__PURE__ */ l.jsx(ae, {
    component: "header",
    className: Jn({ [Ur.header]: !n.unstyled }, e),
    ...t
  });
}
Lm.displayName = "@mantine/core/ModalBaseHeader";
const xS = {
  duration: 200,
  timingFunction: "ease",
  transition: "fade"
};
function SS(e) {
  const t = so();
  return {
    ...xS,
    ...t.transitionProps,
    ...e
  };
}
function $m({ onClick: e, transitionProps: t, style: n, visible: o, ...r }) {
  const s = so(), a = SS(t);
  return /* @__PURE__ */ l.jsx(Ei, {
    mounted: o !== void 0 ? o : s.opened,
    ...a,
    transition: "fade",
    children: (i) => /* @__PURE__ */ l.jsx(Gb, {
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
$m.displayName = "@mantine/core/ModalBaseOverlay";
function jS() {
  const e = so();
  return v.useEffect(() => (e.setTitleMounted(!0), () => e.setTitleMounted(!1)), []), e.getTitleId();
}
function Dm({ className: e, ...t }) {
  const n = jS(), o = so();
  return /* @__PURE__ */ l.jsx(ae, {
    component: "h2",
    className: Jn({ [Ur.title]: !o.unstyled }, e),
    id: n,
    ...t
  });
}
Dm.displayName = "@mantine/core/ModalBaseTitle";
function kS({ children: e }) {
  return /* @__PURE__ */ l.jsx(l.Fragment, { children: e });
}
const CS = {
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
var Om = { root: "m_8bffd616" };
const xo = Qh((e) => {
  const t = le("Flex", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, gap: c, rowGap: d, columnGap: p, align: f, justify: h, wrap: m, direction: g, attributes: b, ...w } = t, x = _e({
    name: "Flex",
    classes: Om,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: i
  }), C = ur(), S = em(), k = Gx({
    styleProps: {
      gap: c,
      rowGap: d,
      columnGap: p,
      align: f,
      justify: h,
      wrap: m,
      direction: g
    },
    theme: C,
    data: CS
  }), N = Yx(), A = N && k.hasResponsiveStyles ? Xx(k.styles, k.media) : S;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [k.hasResponsiveStyles && /* @__PURE__ */ l.jsx(Yd, {
    selector: `.${A}`,
    styles: k.styles,
    media: k.media,
    deduplicate: N
  }), /* @__PURE__ */ l.jsx(ae, {
    ...x("root", {
      className: A,
      style: Xd(k.inlineStyles)
    }),
    ...w
  })] });
});
xo.classes = Om;
xo.displayName = "@mantine/core/Flex";
function ES(e, t) {
  if (!t || !e) return !1;
  let n = t.parentNode;
  for (; n != null; ) {
    if (n === e) return !0;
    n = n.parentNode;
  }
  return !1;
}
function NS({ target: e, parent: t, ref: n, displayAfterTransitionEnd: o, onTransitionStart: r, onTransitionEnd: s }) {
  const a = v.useRef(-1), i = v.useRef(e), [c, d] = v.useState(!1), [p, f] = v.useState(typeof o == "boolean" ? o : !1), h = () => {
    if (!e || !t || !n.current) return;
    const w = e.getBoundingClientRect(), x = t.getBoundingClientRect(), C = t.offsetWidth === 0 ? 1 : x.width / t.offsetWidth, S = t.offsetHeight === 0 ? 1 : x.height / t.offsetHeight, k = window.getComputedStyle(e), N = window.getComputedStyle(t), A = ho(k.borderTopWidth) + ho(N.borderTopWidth), D = ho(k.borderLeftWidth) + ho(N.borderLeftWidth), M = {
      top: (w.top - x.top) / S - A,
      left: (w.left - x.left) / C - D,
      width: w.width / C,
      height: w.height / S
    };
    n.current.style.transform = `translateY(${M.top}px) translateX(${M.left}px)`, n.current.style.width = `${M.width}px`, n.current.style.height = `${M.height}px`;
  }, m = () => {
    window.clearTimeout(a.current), n.current && (n.current.style.transitionDuration = "0ms"), h(), a.current = window.setTimeout(() => {
      n.current && (n.current.style.transitionDuration = "");
    }, 30);
  }, g = v.useRef(null), b = v.useRef(null);
  return v.useEffect(() => {
    if (c && i.current !== e && r && r(), i.current = e, h(), e)
      return g.current = new ResizeObserver(m), g.current.observe(e), t && (b.current = new ResizeObserver(m), b.current.observe(t)), () => {
        g.current?.disconnect(), b.current?.disconnect();
      };
  }, [t, e]), v.useEffect(() => {
    if (t) {
      const w = (x) => {
        ES(x.target, t) && (m(), f(!1));
      };
      return t.addEventListener("transitionend", w), () => {
        t.removeEventListener("transitionend", w);
      };
    }
  }, [t]), v.useEffect(() => {
    if (n.current && s) {
      const w = (x) => {
        x.propertyName === "transform" && s();
      };
      return n.current.addEventListener("transitionend", w), () => {
        n.current?.removeEventListener("transitionend", w);
      };
    }
  }, [s]), f0(() => {
    am() !== "test" && d(!0);
  }, 20, { autoInvoke: !0 }), g0((w) => {
    w.forEach((x) => {
      x.type === "attributes" && x.attributeName === "dir" && m();
    });
  }, {
    attributes: !0,
    attributeFilter: ["dir"]
  }, () => document.documentElement), {
    initialized: c,
    hidden: p
  };
}
var zm = { root: "m_96b553a6" };
const Fm = Ke((e, { transitionDuration: t }, { shouldReduceMotion: n }) => ({ root: { "--transition-duration": e.respectReducedMotion && n ? "0ms" : typeof t == "number" ? `${t}ms` : t || "150ms" } })), wl = be((e) => {
  const t = le("FloatingIndicator", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, target: c, parent: d, transitionDuration: p, mod: f, displayAfterTransitionEnd: h, onTransitionStart: m, onTransitionEnd: g, attributes: b, ref: w, ...x } = t, C = Gd(), S = _e({
    name: "FloatingIndicator",
    classes: zm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: i,
    varsResolver: Fm,
    stylesCtx: { shouldReduceMotion: C }
  }), k = v.useRef(null), { initialized: N, hidden: A } = NS({
    target: c,
    parent: d,
    ref: k,
    displayAfterTransitionEnd: h,
    onTransitionStart: m,
    onTransitionEnd: g
  }), D = it(w, k);
  return !c || !d ? null : /* @__PURE__ */ l.jsx(ae, {
    ref: D,
    mod: [{
      initialized: N,
      hidden: A
    }, f],
    ...S("root"),
    ...x
  });
});
wl.displayName = "@mantine/core/FloatingIndicator";
wl.classes = zm;
wl.varsResolver = Fm;
const [PS, eu] = ro("Accordion component was not found in the tree"), [TS, _m] = ro("Accordion.Item component was not found in the tree");
var va = {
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
const tu = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, chevron: a, icon: i, onClick: c, onKeyDown: d, children: p, disabled: f, mod: h, ...m } = le("AccordionControl", null, e), { value: g } = _m(), b = eu(), w = b.isItemActive(g), x = typeof b.order == "number", C = `h${b.order}`, S = /* @__PURE__ */ l.jsxs(Mn, {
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
        active: w,
        "chevron-position": b.chevronPosition,
        disabled: f
      },
      h
    ],
    onClick: (k) => {
      c?.(k), b.onChange(g);
    },
    type: "button",
    disabled: f,
    "aria-expanded": w,
    "aria-controls": b.getRegionId(g),
    id: b.getControlId(g),
    onKeyDown: wh({
      siblingSelector: "[data-accordion-control]",
      parentSelector: "[data-accordion]",
      activateOnFocus: !1,
      loop: b.loop,
      orientation: "vertical",
      onKeyDown: d
    }),
    ...m,
    children: [
      /* @__PURE__ */ l.jsx(ae, {
        component: "span",
        mod: {
          rotate: !b.disableChevronRotation && w,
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
      i && /* @__PURE__ */ l.jsx(ae, {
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
  return x ? /* @__PURE__ */ l.jsx(C, {
    ...b.getStyles("itemTitle", {
      classNames: t,
      styles: r
    }),
    children: S
  }) : S;
});
tu.displayName = "@mantine/core/AccordionControl";
tu.classes = va;
const nu = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, value: a, mod: i, ...c } = le("AccordionItem", null, e), d = eu();
  return /* @__PURE__ */ l.jsx(TS, {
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
nu.displayName = "@mantine/core/AccordionItem";
nu.classes = va;
const ou = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, keepMounted: i, keepMountedMode: c, ...d } = le("AccordionPanel", null, e), { value: p } = _m(), f = eu();
  return /* @__PURE__ */ l.jsx(lm, {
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
ou.displayName = "@mantine/core/AccordionPanel";
ou.classes = va;
const MS = {
  multiple: !1,
  loop: !0,
  disableChevronRotation: !1,
  disableCollapse: !1,
  chevronPosition: "right",
  variant: "default",
  chevronSize: "auto",
  chevronIconSize: 16,
  keepMountedMode: "activity"
}, Bm = Ke((e, { transitionDuration: t, chevronSize: n, radius: o }) => ({ root: {
  "--accordion-transition-duration": t === void 0 ? void 0 : `${t}ms`,
  "--accordion-chevron-size": n === void 0 ? void 0 : Je(n),
  "--accordion-radius": o === void 0 ? void 0 : zt(o)
} })), De = Ao((e) => {
  const t = le("Accordion", MS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: c, multiple: d, value: p, defaultValue: f, onChange: h, id: m, loop: g, transitionDuration: b, disableChevronRotation: w, disableCollapse: x, chevronPosition: C, chevronSize: S, order: k, chevron: N, variant: A, radius: D, chevronIconSize: M, attributes: L, keepMounted: I, keepMountedMode: V, ...O } = t, _ = cn(m), [F, q] = kt({
    value: p,
    defaultValue: f,
    finalValue: d ? [] : null,
    onChange: h
  }), z = (T) => Array.isArray(F) ? F.includes(T) : T === F, P = (T) => {
    if (!Array.isArray(F) && x && T === F) return;
    const $ = Array.isArray(F) ? F.includes(T) ? F.filter((H) => H !== T) : [...F, T] : T === F ? null : T;
    q($);
  }, E = _e({
    name: "Accordion",
    classes: va,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: L,
    vars: i,
    varsResolver: Bm
  });
  return /* @__PURE__ */ l.jsx(PS, {
    value: {
      isItemActive: z,
      onChange: P,
      getControlId: Ti(`${_}-control`, "Accordion.Item component was rendered with invalid value or without value"),
      getRegionId: Ti(`${_}-panel`, "Accordion.Item component was rendered with invalid value or without value"),
      chevron: N === null ? null : N || /* @__PURE__ */ l.jsx(xh, { size: M }),
      transitionDuration: b,
      disableChevronRotation: w,
      chevronPosition: C,
      order: k,
      loop: g,
      getStyles: E,
      variant: A,
      unstyled: a,
      keepMounted: I,
      keepMountedMode: V
    },
    children: /* @__PURE__ */ l.jsx(ae, {
      ...E("root"),
      id: _,
      ...O,
      variant: A,
      "data-accordion": !0,
      children: c
    })
  });
});
De.classes = va;
De.varsResolver = Bm;
De.displayName = "@mantine/core/Accordion";
De.Item = nu;
De.Panel = ou;
De.Control = tu;
De.Chevron = xh;
var Vm = {
  root: "m_66836ed3",
  wrapper: "m_a5d60502",
  body: "m_667c2793",
  title: "m_6a03f287",
  label: "m_698f4f23",
  icon: "m_667f2a6a",
  message: "m_7fa78076",
  closeButton: "m_87f54839"
};
const Hm = Ke((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
  const s = e.variantColorResolver({
    color: n || e.primaryColor,
    theme: e,
    variant: o || "light",
    autoContrast: r
  });
  return { root: {
    "--alert-radius": t === void 0 ? void 0 : zt(t),
    "--alert-bg": n || o ? s.background : void 0,
    "--alert-color": s.color,
    "--alert-bd": n || o ? s.border : void 0
  } };
}), ya = be((e) => {
  const t = le("Alert", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, radius: c, color: d, title: p, children: f, id: h, icon: m, withCloseButton: g, onClose: b, closeButtonLabel: w, variant: x, autoContrast: C, role: S, attributes: k, ...N } = t, A = _e({
    name: "Alert",
    classes: Vm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    vars: i,
    varsResolver: Hm
  }), D = cn(h), M = p && `${D}-title` || void 0, L = `${D}-body`;
  return /* @__PURE__ */ l.jsx(ae, {
    id: D,
    ...A("root", { variant: x }),
    variant: x,
    ...N,
    role: S || "alert",
    "aria-describedby": f ? L : void 0,
    "aria-labelledby": p ? M : void 0,
    children: /* @__PURE__ */ l.jsxs("div", {
      ...A("wrapper"),
      children: [
        m && /* @__PURE__ */ l.jsx("div", {
          ...A("icon"),
          children: m
        }),
        /* @__PURE__ */ l.jsxs("div", {
          ...A("body"),
          children: [p && /* @__PURE__ */ l.jsx("div", {
            ...A("title"),
            "data-with-close-button": g || void 0,
            children: /* @__PURE__ */ l.jsx("span", {
              id: M,
              ...A("label"),
              children: p
            })
          }), f && /* @__PURE__ */ l.jsx("div", {
            id: L,
            ...A("message"),
            "data-variant": x,
            children: f
          })]
        }),
        g && /* @__PURE__ */ l.jsx(pl, {
          ...A("closeButton"),
          onClick: b,
          variant: "transparent",
          size: 16,
          iconSize: 16,
          "aria-label": w,
          unstyled: a
        })
      ]
    })
  });
});
ya.classes = Vm;
ya.varsResolver = Hm;
ya.displayName = "@mantine/core/Alert";
function qm(e) {
  return typeof e == "string" ? {
    value: e,
    label: e
  } : typeof e == "object" && "value" in e && !("label" in e) ? {
    value: e.value,
    label: `${e.value}`,
    disabled: e.disabled
  } : typeof e == "object" && "group" in e ? {
    group: e.group,
    items: e.items.map((t) => qm(t))
  } : typeof e == "number" || typeof e == "bigint" || typeof e == "boolean" ? {
    value: e,
    label: `${e}`
  } : e;
}
function Um(e) {
  return e ? e.map((t) => qm(t)) : [];
}
function Wm(e) {
  return e.reduce((t, n) => "group" in n ? {
    ...t,
    ...Wm(n.items)
  } : (t[`${n.value}`] = n, t), {});
}
var Tt = {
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
const IS = { error: null }, Km = Ke((e, { size: t, color: n }) => ({ chevron: {
  "--combobox-chevron-size": Ze(t, "combobox-chevron-size"),
  "--combobox-chevron-color": n ? bt(n, e) : void 0
} })), ba = be((e) => {
  const t = le("ComboboxChevron", IS, e), { size: n, error: o, style: r, className: s, classNames: a, styles: i, unstyled: c, vars: d, attributes: p, mod: f, ...h } = t, m = _e({
    name: "ComboboxChevron",
    classes: Tt,
    props: t,
    style: r,
    className: s,
    classNames: a,
    styles: i,
    unstyled: c,
    vars: d,
    varsResolver: Km,
    attributes: p,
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
ba.classes = Tt;
ba.varsResolver = Km;
ba.displayName = "@mantine/core/ComboboxChevron";
const [RS, Zt] = ro("Combobox component was not found in tree");
function Gm({ onMouseDown: e, onClick: t, onClear: n, ...o }) {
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
Gm.displayName = "@mantine/core/ComboboxClearButton";
const ru = be((e) => {
  const { classNames: t, styles: n, className: o, style: r, hidden: s, ...a } = le("ComboboxDropdown", null, e), i = Zt();
  return /* @__PURE__ */ l.jsx(Wt.Dropdown, {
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
ru.classes = Tt;
ru.displayName = "@mantine/core/ComboboxDropdown";
const AS = { refProp: "ref" }, Ym = be((e) => {
  const { children: t, refProp: n, ref: o } = le("ComboboxDropdownTarget", AS, e);
  if (Zt(), !Yb(t)) throw new Error("Combobox.DropdownTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return /* @__PURE__ */ l.jsx(Wt.Target, {
    ref: o,
    refProp: n,
    children: t
  });
});
Ym.displayName = "@mantine/core/ComboboxDropdownTarget";
const su = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = le("ComboboxEmpty", null, e), i = Zt();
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
su.classes = Tt;
su.displayName = "@mantine/core/ComboboxEmpty";
function au({ onKeyDown: e, onClick: t, withKeyboardNavigation: n, withAriaAttributes: o, withExpandedAttribute: r, targetType: s, autoComplete: a }) {
  const i = Zt(), [c, d] = v.useState(null), p = (m) => {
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
    onKeyDown: p,
    onClick: (m) => {
      s === "button" && m.currentTarget.focus(), t?.(m);
    }
  };
}
const LS = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, Xm = be((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: c, ...d } = le("ComboboxEventsTarget", LS, e), p = al(t);
  if (!p) throw new Error("Combobox.EventsTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const f = Zt(), h = au({
    targetType: a,
    withAriaAttributes: r,
    withKeyboardNavigation: o,
    withExpandedAttribute: s,
    onKeyDown: p.props.onKeyDown,
    onClick: p.props.onClick,
    autoComplete: i
  });
  return v.cloneElement(p, {
    ...h,
    ...d,
    [n]: it(c, f.store.targetRef, $d(p))
  });
});
Xm.displayName = "@mantine/core/ComboboxEventsTarget";
const iu = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = le("ComboboxFooter", null, e), i = Zt();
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
iu.classes = Tt;
iu.displayName = "@mantine/core/ComboboxFooter";
const lu = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, label: i, id: c, ...d } = le("ComboboxGroup", null, e), p = Zt(), f = cn(c), h = i != null && i !== !1 && i !== "";
  return /* @__PURE__ */ l.jsxs(ae, {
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
lu.classes = Tt;
lu.displayName = "@mantine/core/ComboboxGroup";
const cu = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = le("ComboboxHeader", null, e), i = Zt();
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
cu.classes = Tt;
cu.displayName = "@mantine/core/ComboboxHeader";
function Jm({ value: e, valuesDivider: t = ",", ...n }) {
  return /* @__PURE__ */ l.jsx("input", {
    type: "hidden",
    value: Array.isArray(e) ? e.join(t) : e ? `${e}` : "",
    ...n
  });
}
Jm.displayName = "@mantine/core/ComboboxHiddenInput";
const du = be((e) => {
  const t = le("ComboboxOption", null, e), { classNames: n, className: o, style: r, styles: s, vars: a, onClick: i, id: c, active: d, onMouseDown: p, onMouseOver: f, disabled: h, selected: m, mod: g, ...b } = t, w = Zt(), x = v.useId(), C = c || x;
  return /* @__PURE__ */ l.jsx(ae, {
    ...w.getStyles("option", {
      className: o,
      classNames: n,
      styles: s,
      style: r
    }),
    ...b,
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
    onClick: (S) => {
      h ? S.preventDefault() : (w.onOptionSubmit?.(t.value, t), i?.(S));
    },
    onMouseDown: (S) => {
      S.preventDefault(), p?.(S);
    },
    onMouseOver: (S) => {
      w.resetSelectionOnOptionHover && w.store.resetSelectedOption(), f?.(S);
    }
  });
});
du.classes = Tt;
du.displayName = "@mantine/core/ComboboxOption";
const uu = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, id: s, onMouseDown: a, labelledBy: i, ...c } = le("ComboboxOptions", null, e), d = Zt(), p = cn(s);
  return v.useEffect(() => {
    d.store.setListId(p);
  }, [p]), /* @__PURE__ */ l.jsx(ae, {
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
uu.classes = Tt;
uu.displayName = "@mantine/core/ComboboxOptions";
const $S = {
  withAriaAttributes: !0,
  withKeyboardNavigation: !0
}, fu = be((e) => {
  const { classNames: t, styles: n, unstyled: o, vars: r, withAriaAttributes: s, onKeyDown: a, onClick: i, withKeyboardNavigation: c, size: d, ref: p, ...f } = le("ComboboxSearch", $S, e), h = Zt(), m = h.getStyles("search"), g = au({
    targetType: "input",
    withAriaAttributes: s,
    withKeyboardNavigation: c,
    withExpandedAttribute: !1,
    onKeyDown: a,
    onClick: i,
    autoComplete: "off"
  });
  return /* @__PURE__ */ l.jsx(rn, {
    ref: it(p, h.store.searchRef),
    classNames: [{ input: m.className }, t],
    styles: [{ input: m.style }, n],
    size: d || h.size,
    ...g,
    ...f,
    __staticSelector: "Combobox"
  });
});
fu.classes = Tt;
fu.displayName = "@mantine/core/ComboboxSearch";
const DS = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, Zm = be((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: c, ...d } = le("ComboboxTarget", DS, e), p = al(t);
  if (!p) throw new Error("Combobox.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const f = Zt(), h = au({
    targetType: a,
    withAriaAttributes: r,
    withKeyboardNavigation: o,
    withExpandedAttribute: s,
    onKeyDown: p.props.onKeyDown,
    onClick: p.props.onClick,
    autoComplete: i
  }), m = v.cloneElement(p, {
    ...h,
    ...d
  });
  return /* @__PURE__ */ l.jsx(Wt.Target, {
    refProp: n,
    ref: it(c, f.store.targetRef),
    children: m
  });
});
Zm.displayName = "@mantine/core/ComboboxTarget";
function OS(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function zS(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function FS(e) {
  for (let t = 0; t < e.length; t += 1) if (!e[t].hasAttribute("data-combobox-disabled")) return t;
  return -1;
}
function pu({ defaultOpened: e, opened: t, onOpenedChange: n, onDropdownClose: o, onDropdownOpen: r, loop: s = !0, scrollBehavior: a = "instant" } = {}) {
  const [i, c] = kt({
    value: t,
    defaultValue: e,
    finalValue: !1,
    onChange: n
  }), d = v.useRef(null), p = v.useRef(-1), f = v.useRef(null), h = v.useRef(null), m = v.useRef(-1), g = v.useRef(-1), b = v.useRef(-1), w = v.useCallback((z = "unknown") => {
    i || (c(!0), r?.(z));
  }, [
    c,
    r,
    i
  ]), x = v.useCallback((z = "unknown") => {
    i && (c(!1), o?.(z));
  }, [
    c,
    o,
    i
  ]), C = v.useCallback((z = "unknown") => {
    i ? x(z) : w(z);
  }, [
    x,
    w,
    i
  ]), S = v.useCallback(() => {
    const z = En(h.current);
    ni(`#${d.current} [data-combobox-selected]`, z)?.removeAttribute("data-combobox-selected");
  }, []), k = v.useCallback((z) => {
    const P = En(h.current), E = ni(`#${d.current}`, P), T = E ? Fn("[data-combobox-option]", E) : null;
    if (!T) return null;
    const $ = z >= T.length ? 0 : z < 0 ? T.length - 1 : z;
    return p.current = $, T?.[$] && !T[$].hasAttribute("data-combobox-disabled") ? (S(), T[$].setAttribute("data-combobox-selected", "true"), T[$].scrollIntoView({
      block: "nearest",
      behavior: a
    }), T[$].id) : null;
  }, [a, S]), N = v.useCallback(() => {
    const z = En(h.current), P = ni(`#${d.current} [data-combobox-active]`, z);
    if (P) {
      const E = Fn(`#${d.current} [data-combobox-option]`, z).findIndex((T) => T === P);
      return k(E);
    }
    return k(0);
  }, [k]), A = v.useCallback(() => {
    const z = En(h.current), P = Fn(`#${d.current} [data-combobox-option]`, z);
    return k(zS(p.current, P, s));
  }, [k, s]), D = v.useCallback(() => {
    const z = En(h.current), P = Fn(`#${d.current} [data-combobox-option]`, z);
    return k(OS(p.current, P, s));
  }, [k, s]), M = v.useCallback(() => {
    const z = En(h.current), P = Fn(`#${d.current} [data-combobox-option]`, z);
    return k(FS(P));
  }, [k]), L = v.useCallback((z = "selected", P) => {
    if (typeof z == "number") {
      p.current = z;
      const E = En(h.current), T = Fn(`#${d.current} [data-combobox-option]`, E);
      P?.scrollIntoView && T[z]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
      return;
    }
    b.current = window.setTimeout(() => {
      const E = En(h.current), T = Fn(`#${d.current} [data-combobox-option]`, E), $ = T.findIndex((H) => H.hasAttribute(`data-combobox-${z}`));
      p.current = $, P?.scrollIntoView && T[$]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
    }, 0);
  }, []), I = v.useCallback(() => {
    p.current = -1, S();
  }, [S]), V = v.useCallback(() => {
    const z = En(h.current);
    Fn(`#${d.current} [data-combobox-option]`, z)?.[p.current]?.click();
  }, []), O = v.useCallback((z) => {
    d.current = z;
  }, []), _ = v.useCallback(() => {
    m.current = window.setTimeout(() => f.current?.focus(), 0);
  }, []), F = v.useCallback(() => {
    g.current = window.setTimeout(() => h.current?.focus(), 0);
  }, []), q = v.useCallback(() => p.current, []);
  return v.useEffect(() => () => {
    window.clearTimeout(m.current), window.clearTimeout(g.current), window.clearTimeout(b.current);
  }, []), {
    dropdownOpened: i,
    openDropdown: w,
    closeDropdown: x,
    toggleDropdown: C,
    selectedOptionIndex: p.current,
    getSelectedOptionIndex: q,
    selectOption: k,
    selectFirstOption: M,
    selectActiveOption: N,
    selectNextOption: A,
    selectPreviousOption: D,
    resetSelectedOption: I,
    updateSelectedOptionIndex: L,
    listId: d.current,
    setListId: O,
    clickSelectedOption: V,
    searchRef: f,
    focusSearchInput: _,
    targetRef: h,
    focusTarget: F
  };
}
const _S = {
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
}, Qm = Ke((e, { size: t, dropdownPadding: n }) => ({
  options: {
    "--combobox-option-fz": Ni(t),
    "--combobox-option-padding": Ze(t, "combobox-option-padding")
  },
  dropdown: {
    "--combobox-padding": n === void 0 ? void 0 : Je(n),
    "--combobox-option-fz": Ni(t),
    "--combobox-option-padding": Ze(t, "combobox-option-padding")
  }
})), Re = (e) => {
  const t = le("Combobox", _S, e), { classNames: n, styles: o, unstyled: r, children: s, store: a, vars: i, onOptionSubmit: c, onClose: d, size: p, dropdownPadding: f, resetSelectionOnOptionHover: h, __staticSelector: m, readOnly: g, attributes: b, floatingHeight: w, middlewares: x, ...C } = t, S = w === "viewport" ? {
    ...x,
    flip: !1,
    size: {
      ...typeof x?.size == "object" ? x.size : {},
      padding: typeof x?.size == "object" && x.size.padding !== void 0 ? x.size.padding : 10,
      apply: ({ availableHeight: M, availableWidth: L, elements: I, ...V }) => {
        I.floating.style.setProperty("--combobox-floating-max-height", `${M}px`);
        const O = x?.size;
        typeof O == "object" && O.apply ? O.apply({
          availableHeight: M,
          availableWidth: L,
          elements: I,
          ...V
        }) : O && Object.assign(I.floating.style, {
          maxWidth: `${L}px`,
          maxHeight: `${M}px`
        });
      }
    }
  } : x, k = pu(), N = a || k, A = _e({
    name: m || "Combobox",
    classes: Tt,
    props: t,
    classNames: n,
    styles: o,
    unstyled: r,
    attributes: b,
    vars: i,
    varsResolver: Qm
  }), D = () => {
    d?.(), N.closeDropdown();
  };
  return /* @__PURE__ */ l.jsx(RS, {
    value: {
      getStyles: A,
      store: N,
      onOptionSubmit: c,
      size: p,
      resetSelectionOnOptionHover: h,
      readOnly: g,
      floatingHeight: w
    },
    children: /* @__PURE__ */ l.jsx(Wt, {
      opened: N.dropdownOpened,
      ...C,
      middlewares: S,
      onChange: (M) => !M && D(),
      withRoles: !1,
      unstyled: r,
      children: s
    })
  });
}, BS = (e) => e;
Re.extend = BS;
Re.classes = Tt;
Re.varsResolver = Qm;
Re.displayName = "@mantine/core/Combobox";
Re.Target = Zm;
Re.Dropdown = ru;
Re.Options = uu;
Re.Option = du;
Re.Search = fu;
Re.Empty = su;
Re.Chevron = ba;
Re.Footer = iu;
Re.Header = cu;
Re.EventsTarget = Xm;
Re.DropdownTarget = Ym;
Re.Group = lu;
Re.ClearButton = Gm;
Re.HiddenInput = Jm;
function eg({ children: e, role: t }) {
  const n = v.use(Jx);
  return n ? /* @__PURE__ */ l.jsx("div", {
    role: t,
    "aria-labelledby": n.labelId,
    "aria-describedby": n.describedBy,
    children: e
  }) : /* @__PURE__ */ l.jsx(l.Fragment, { children: e });
}
const hu = v.createContext(null), VS = { hiddenInputValuesSeparator: "," }, mu = Ao(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, readOnly: i, name: c, hiddenInputValuesSeparator: d, hiddenInputProps: p, maxSelectedValues: f, disabled: h, ...m } = le("CheckboxGroup", VS, e), [g, b] = kt({
    value: t,
    defaultValue: n,
    finalValue: [],
    onChange: o
  }), w = (S) => {
    const k = typeof S == "string" ? S : S.currentTarget.value;
    if (i) return;
    const N = g.includes(k);
    !N && f && g.length >= f || b(N ? g.filter((A) => A !== k) : [...g, k]);
  }, x = (S) => {
    if (h) return !0;
    if (!f) return !1;
    const k = g.includes(S), N = g.length >= f;
    return !k && N;
  }, C = g.join(d);
  return /* @__PURE__ */ l.jsx(hu, {
    value: {
      value: g,
      onChange: w,
      size: r,
      isDisabled: x
    },
    children: /* @__PURE__ */ l.jsxs(rn.Wrapper, {
      size: r,
      ...s,
      ...m,
      labelElement: "div",
      __staticSelector: "CheckboxGroup",
      children: [/* @__PURE__ */ l.jsx(eg, {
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
mu.classes = rn.Wrapper.classes;
mu.displayName = "@mantine/core/CheckboxGroup";
var tg = { card: "m_26775b0a" };
const ng = v.createContext(null), HS = { withBorder: !0 }, og = Ke((e, { radius: t }) => ({ card: { "--card-radius": zt(t) } })), xl = be((e) => {
  const t = le("CheckboxCard", HS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: c, mod: d, withBorder: p, value: f, onClick: h, defaultChecked: m, onChange: g, indeterminate: b, attributes: w, ...x } = t, C = _e({
    name: "CheckboxCard",
    classes: tg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: w,
    vars: i,
    varsResolver: og,
    rootSelector: "card"
  }), S = v.use(hu), k = typeof c == "boolean" ? c : S ? S.value.includes(f || "") : void 0, [N, A] = kt({
    value: k,
    defaultValue: m,
    finalValue: !1,
    onChange: g
  });
  return /* @__PURE__ */ l.jsx(ng, {
    value: {
      checked: N,
      indeterminate: b
    },
    children: /* @__PURE__ */ l.jsx(Mn, {
      mod: [{
        "with-border": p,
        checked: N,
        indeterminate: b
      }, d],
      ...C("card"),
      ...x,
      role: "checkbox",
      "aria-checked": b ? "mixed" : N,
      onClick: (D) => {
        h?.(D), S?.onChange(f || ""), A(!N);
      }
    })
  });
});
xl.displayName = "@mantine/core/CheckboxCard";
xl.classes = tg;
xl.varsResolver = og;
var rg = {
  indicator: "m_5e5256ee",
  icon: "m_1b1c543a",
  "indicator--outline": "m_76e20374"
};
const qS = {
  icon: Sh,
  variant: "filled",
  radius: "sm"
}, sg = Ke((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = hl({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--checkbox-size": Ze(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : zt(t),
    "--checkbox-color": s === "outline" ? c : bt(n, e),
    "--checkbox-icon-color": r ? bt(r, e) : ga(a, e) ? ps({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), Sl = be((e) => {
  const t = le("CheckboxIndicator", qS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: c, indeterminate: d, radius: p, color: f, iconColor: h, autoContrast: m, checked: g, mod: b, variant: w, disabled: x, attributes: C, ...S } = t, k = _e({
    name: "CheckboxIndicator",
    classes: rg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: C,
    vars: i,
    varsResolver: sg,
    rootSelector: "indicator"
  }), N = v.use(ng), A = typeof d == "boolean" ? d : N?.indeterminate, D = typeof g == "boolean" || typeof d == "boolean" ? g || d : N?.checked || N?.indeterminate || !1;
  return /* @__PURE__ */ l.jsx(ae, {
    ...k("indicator", { variant: w }),
    variant: w,
    mod: [{
      checked: D,
      disabled: x
    }, b],
    ...S,
    children: /* @__PURE__ */ l.jsx(c, {
      indeterminate: A,
      ...k("icon")
    })
  });
});
Sl.displayName = "@mantine/core/CheckboxIndicator";
Sl.classes = rg;
Sl.varsResolver = sg;
var ag = {
  root: "m_5f75b09e",
  body: "m_5f6e695e",
  labelWrapper: "m_d3ea56bb",
  label: "m_8ee546b8",
  description: "m_328f68c0",
  error: "m_8e8a99cc"
};
const US = ag;
function gu({ __staticSelector: e, __stylesApiProps: t, className: n, classNames: o, styles: r, unstyled: s, children: a, label: i, description: c, id: d, disabled: p, error: f, size: h, labelPosition: m = "left", bodyElement: g = "div", labelElement: b = "label", variant: w, style: x, vars: C, mod: S, attributes: k, ...N }) {
  const A = _e({
    name: e,
    props: t,
    className: n,
    style: x,
    classes: ag,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: k
  }), D = c ? `${d}-description` : void 0, M = f && typeof f != "boolean" ? `${d}-error` : void 0;
  return /* @__PURE__ */ l.jsx(ae, {
    ...A("root"),
    __vars: {
      "--label-fz": Ni(h),
      "--label-lh": Ze(h, "label-lh")
    },
    mod: [{ "label-position": m }, S],
    variant: w,
    size: h,
    ...N,
    children: /* @__PURE__ */ l.jsxs(ae, {
      component: g,
      htmlFor: g === "label" ? d : void 0,
      ...A("body"),
      children: [a, /* @__PURE__ */ l.jsxs("div", {
        ...A("labelWrapper"),
        "data-disabled": p || void 0,
        children: [
          i && /* @__PURE__ */ l.jsx(ae, {
            component: b,
            htmlFor: b === "label" ? d : void 0,
            ...A("label"),
            "data-disabled": p || void 0,
            children: i
          }),
          c && /* @__PURE__ */ l.jsx(rn.Description, {
            id: D,
            size: h,
            __inheritStyles: !1,
            ...A("description"),
            children: c
          }),
          f && typeof f != "boolean" && /* @__PURE__ */ l.jsx(rn.Error, {
            id: M,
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
gu.displayName = "@mantine/core/InlineInput";
var ig = {
  root: "m_bf2d988c",
  inner: "m_26062bec",
  input: "m_26063560",
  icon: "m_bf295423",
  "input--outline": "m_215c4542"
};
const WS = {
  labelPosition: "right",
  icon: Sh,
  withErrorStyles: !0,
  variant: "filled",
  radius: "sm"
}, lg = Ke((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = hl({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--checkbox-size": Ze(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : zt(t),
    "--checkbox-color": s === "outline" ? c : bt(n, e),
    "--checkbox-icon-color": r ? bt(r, e) : ga(a, e) ? ps({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), kn = be((e) => {
  const t = le("Checkbox", WS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, label: d, id: p, size: f, radius: h, wrapperProps: m, checked: g, labelPosition: b, description: w, error: x, disabled: C, variant: S, indeterminate: k, icon: N, rootRef: A, iconColor: D, onChange: M, autoContrast: L, mod: I, attributes: V, readOnly: O, onClick: _, withErrorStyles: F, ref: q, ...z } = t, P = v.useRef(null), E = v.use(hu), T = f || E?.size, $ = _e({
    name: "Checkbox",
    props: t,
    classes: ig,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: V,
    vars: i,
    varsResolver: lg
  }), { styleProps: H, rest: R } = tm(z), B = cn(p), X = [
    w ? `${B}-description` : void 0,
    x && typeof x != "boolean" ? `${B}-error` : void 0,
    R["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, Q = {
    checked: E?.value.includes(R.value) ?? g,
    onChange: (fe) => {
      O || (E?.onChange(fe), M?.(fe));
    }
  }, re = E?.isDisabled?.(R.value) ?? !1, ce = C || re;
  return v.useEffect(() => {
    P.current && (P.current.indeterminate = k || !1, k ? P.current.setAttribute("data-indeterminate", "true") : P.current.removeAttribute("data-indeterminate"));
  }, [k]), /* @__PURE__ */ l.jsx(gu, {
    ...$("root"),
    __staticSelector: "Checkbox",
    __stylesApiProps: t,
    id: B,
    size: T,
    labelPosition: b,
    label: d,
    description: w,
    error: x,
    disabled: ce,
    classNames: n,
    styles: s,
    unstyled: a,
    "data-checked": Q.checked || g || void 0,
    variant: S,
    ref: A,
    mod: I,
    attributes: V,
    inert: R.inert,
    ...H,
    ...m,
    children: /* @__PURE__ */ l.jsxs(ae, {
      ...$("inner"),
      mod: { labelPosition: b },
      children: [/* @__PURE__ */ l.jsx(ae, {
        component: "input",
        id: B,
        ref: it(P, q),
        mod: {
          error: !!x,
          "with-error-styles": F
        },
        ...$("input", {
          focusable: !0,
          variant: S
        }),
        ...R,
        ...Q,
        "aria-describedby": X,
        disabled: ce,
        inert: R.inert,
        type: "checkbox",
        onClick: (fe) => {
          O && Q.checked === void 0 && fe.preventDefault(), _?.(fe);
        }
      }), /* @__PURE__ */ l.jsx(N, {
        indeterminate: k,
        ...$("icon")
      })]
    })
  });
});
kn.classes = {
  ...ig,
  ...US
};
kn.varsResolver = lg;
kn.displayName = "@mantine/core/Checkbox";
kn.Group = mu;
kn.Indicator = Sl;
kn.Card = xl;
function Ws(e) {
  return "group" in e;
}
function cg({ options: e, search: t, limit: n }) {
  const o = t.trim().toLowerCase(), r = [];
  for (let s = 0; s < e.length; s += 1) {
    const a = e[s];
    if (r.length === n) return r;
    Ws(a) && r.push({
      group: a.group,
      items: cg({
        options: a.items,
        search: t,
        limit: n - r.length
      })
    }), Ws(a) || a.label.toLowerCase().includes(o) && r.push(a);
  }
  return r;
}
function KS(e) {
  if (e.length === 0) return !0;
  for (const t of e)
    if (!("group" in t) || t.items.length > 0) return !1;
  return !0;
}
function dg(e, t = /* @__PURE__ */ new Set()) {
  if (Array.isArray(e))
    for (const n of e) if (Ws(n)) dg(n.items, t);
    else {
      if (typeof n.value > "u") throw new Error("[@mantine/core] Each option must have value property");
      if (t.has(n.value)) throw new Error(`[@mantine/core] Duplicate options are not supported. Option with value "${n.value}" was provided more than once`);
      t.add(n.value);
    }
}
function GS(e, t) {
  return Array.isArray(e) ? e.includes(t) : e === t;
}
function ug({ data: e, withCheckIcon: t, withAlignedLabels: n, value: o, checkIconPosition: r, unstyled: s, renderOption: a }) {
  if (!Ws(e)) {
    const c = GS(o, e.value), d = t && (c ? /* @__PURE__ */ l.jsx(jh, { className: Tt.optionsDropdownCheckIcon }) : n ? /* @__PURE__ */ l.jsx("div", { className: Tt.optionsDropdownCheckPlaceholder }) : null), p = /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      r === "left" && d,
      /* @__PURE__ */ l.jsx("span", { children: e.label }),
      r === "right" && d
    ] });
    return /* @__PURE__ */ l.jsx(Re.Option, {
      value: e.value,
      disabled: e.disabled,
      className: Jn({ [Tt.optionsDropdownOption]: !s }),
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
  const i = e.items.map((c) => /* @__PURE__ */ l.jsx(ug, {
    data: c,
    value: o,
    unstyled: s,
    withCheckIcon: t,
    withAlignedLabels: n,
    checkIconPosition: r,
    renderOption: a
  }, `${c.value}`));
  return /* @__PURE__ */ l.jsx(Re.Group, {
    label: e.group,
    children: i
  });
}
function YS({ data: e, hidden: t, hiddenWhenEmpty: n, filter: o, search: r, limit: s, maxDropdownHeight: a, floatingHeight: i, withScrollArea: c = !0, filterOptions: d = !0, withCheckIcon: p = !1, withAlignedLabels: f = !1, value: h, checkIconPosition: m, nothingFoundMessage: g, unstyled: b, labelId: w, renderOption: x, scrollAreaProps: C, "aria-label": S }) {
  const k = Zt();
  dg(e);
  const N = typeof r == "string" ? (o || cg)({
    options: e,
    search: d ? r : "",
    limit: s ?? 1 / 0
  }) : e, A = KS(N), D = N.map((M, L) => /* @__PURE__ */ l.jsx(ug, {
    data: M,
    withCheckIcon: p,
    withAlignedLabels: f,
    value: h,
    checkIconPosition: m,
    unstyled: b,
    renderOption: x
  }, Ws(M) ? `group-${typeof M.group == "string" ? M.group : L}` : `${M.value}`));
  return /* @__PURE__ */ l.jsx(Re.Dropdown, {
    hidden: t || n && A,
    "data-composed": !0,
    children: /* @__PURE__ */ l.jsxs(Re.Options, {
      labelledBy: w,
      "aria-label": S,
      children: [c ? /* @__PURE__ */ l.jsx(Ln.Autosize, {
        mah: (i ?? k.floatingHeight) === "viewport" ? "var(--combobox-floating-options-max-height)" : a ?? 220,
        type: "scroll",
        scrollbarSize: "var(--combobox-padding)",
        offsetScrollbars: "y",
        ...C,
        children: D
      }) : D, A && g && /* @__PURE__ */ l.jsx(Re.Empty, { children: g })]
    })
  });
}
function XS(e) {
  const t = e.currentTarget;
  return En(t).activeElement !== t;
}
var fg = {
  root: "m_de3d2490",
  colorOverlay: "m_862f3d1b",
  shadowOverlay: "m_98ae7f22",
  alphaOverlay: "m_95709ac0",
  childrenOverlay: "m_93e74e3"
};
const _f = { withShadow: !0 }, pg = Ke((e, { radius: t, size: n }) => ({ root: {
  "--cs-radius": t === void 0 ? void 0 : zt(t),
  "--cs-size": Je(n)
} })), fr = Qh((e) => {
  const t = le("ColorSwatch", _f, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, radius: d, withShadow: p, children: f, attributes: h, ...m } = le("ColorSwatch", _f, t), g = _e({
    name: "ColorSwatch",
    props: t,
    classes: fg,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: h,
    vars: i,
    varsResolver: pg
  });
  return /* @__PURE__ */ l.jsxs(ae, {
    ...g("root", { focusable: !0 }),
    ...m,
    children: [
      /* @__PURE__ */ l.jsx("span", { ...g("alphaOverlay") }),
      p && /* @__PURE__ */ l.jsx("span", { ...g("shadowOverlay") }),
      /* @__PURE__ */ l.jsx("span", { ...g("colorOverlay", { style: { backgroundColor: c } }) }),
      /* @__PURE__ */ l.jsx("span", {
        ...g("childrenOverlay"),
        children: f
      })
    ]
  });
});
fr.classes = fg;
fr.varsResolver = pg;
fr.displayName = "@mantine/core/ColorSwatch";
function nn(e, t = 0, n = 10 ** t) {
  return Math.round(n * e) / n;
}
function JS({ h: e, s: t, l: n, a: o }) {
  const r = t * ((n < 50 ? n : 100 - n) / 100);
  return {
    h: e,
    s: r > 0 ? 2 * r / (n + r) * 100 : 0,
    v: n + r,
    a: o
  };
}
const ZS = {
  grad: 360 / 400,
  turn: 360,
  rad: 360 / (Math.PI * 2)
};
function QS(e, t = "deg") {
  return Number(e) * (ZS[t] || 1);
}
const ej = /hsla?\(?\s*(-?\d*\.?\d+)(deg|rad|grad|turn)?[,\s]+(-?\d*\.?\d+)%?[,\s]+(-?\d*\.?\d+)%?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function Bf(e) {
  const t = ej.exec(e);
  return t ? JS({
    h: QS(t[1], t[2]),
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
function qc({ r: e, g: t, b: n, a: o }) {
  const r = Math.max(e, t, n), s = r - Math.min(e, t, n), a = s ? r === e ? (t - n) / s : r === t ? 2 + (n - e) / s : 4 + (e - t) / s : 0;
  return {
    h: nn(60 * (a < 0 ? a + 6 : a), 3),
    s: nn(r ? s / r * 100 : 0, 3),
    v: nn(r / 255 * 100, 3),
    a: o
  };
}
function Uc(e) {
  const t = e[0] === "#" ? e.slice(1) : e;
  return t.length === 3 ? qc({
    r: parseInt(t[0] + t[0], 16),
    g: parseInt(t[1] + t[1], 16),
    b: parseInt(t[2] + t[2], 16),
    a: 1
  }) : qc({
    r: parseInt(t.slice(0, 2), 16),
    g: parseInt(t.slice(2, 4), 16),
    b: parseInt(t.slice(4, 6), 16),
    a: 1
  });
}
function tj(e) {
  const t = e[0] === "#" ? e.slice(1) : e, n = (s) => nn(parseInt(s, 16) / 255, 3);
  if (t.length === 4) {
    const s = t.slice(0, 3), a = n(t[3] + t[3]);
    return {
      ...Uc(s),
      a
    };
  }
  const o = t.slice(0, 6), r = n(t.slice(6, 8));
  return {
    ...Uc(o),
    a: r
  };
}
const nj = /rgba?\(?\s*(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function Vf(e) {
  const t = nj.exec(e);
  return t ? qc({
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
const hg = {
  hex: /^#?([0-9A-F]{3}){1,2}$/i,
  hexa: /^#?([0-9A-F]{4}){1,2}$/i,
  rgb: /^rgb\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  rgba: /^rgba\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  hsl: /hsl\(\s*(\d+)\s*,\s*(\d+(?:\.\d+)?%)\s*,\s*(\d+(?:\.\d+)?%)\)/i,
  hsla: /^hsla\((\d+),\s*([\d.]+)%,\s*([\d.]+)%,\s*(\d*(?:\.\d+)?)\)$/i
}, oj = {
  hex: Uc,
  hexa: tj,
  rgb: Vf,
  rgba: Vf,
  hsl: Bf,
  hsla: Bf
};
function Ls(e) {
  for (const [, t] of Object.entries(hg)) if (t.test(e)) return !0;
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
  for (const [n, o] of Object.entries(hg)) if (o.test(t)) return oj[n](t);
  return {
    h: 0,
    s: 0,
    v: 0,
    a: 1
  };
}
const jl = v.createContext(null);
function vu({ position: e, ...t }) {
  return /* @__PURE__ */ l.jsx(ae, {
    __vars: {
      "--thumb-y-offset": `${e.y * 100}%`,
      "--thumb-x-offset": `${e.x * 100}%`
    },
    ...t
  });
}
vu.displayName = "@mantine/core/ColorPickerThumb";
var kl = {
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
const hs = be((e) => {
  const t = le("ColorSlider", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, onChange: c, onChangeEnd: d, maxValue: p, round: f, size: h = "md", focusable: m = !0, value: g, overlays: b, thumbColor: w = "transparent", onScrubStart: x, onScrubEnd: C, __staticSelector: S = "ColorPicker", attributes: k, ref: N, ...A } = t, D = _e({
    name: S,
    classes: kl,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    rootSelector: "slider"
  }), M = v.use(jl)?.getStyles || D, L = ur(), [I, V] = v.useState({
    y: 0,
    x: g / p
  }), O = v.useRef(I), _ = (E) => f ? Math.round(E * p) : E * p, { ref: F } = sm(({ x: E, y: T }) => {
    O.current = {
      x: E,
      y: T
    }, c?.(_(E));
  }, {
    onScrubEnd: () => {
      const { x: E } = O.current;
      d?.(_(E)), C?.();
    },
    onScrubStart: x
  });
  qr(() => {
    V({
      y: 0,
      x: g / p
    });
  }, [g]);
  const q = (E, T) => {
    E.preventDefault();
    const $ = rm(T);
    c?.(_($.x)), d?.(_($.x));
  }, z = (E) => {
    switch (E.key) {
      case "ArrowRight":
        q(E, {
          x: I.x + 0.05,
          y: I.y
        });
        break;
      case "ArrowLeft":
        q(E, {
          x: I.x - 0.05,
          y: I.y
        });
    }
  }, P = b.map((E, T) => /* @__PURE__ */ v.createElement("div", {
    ...M("sliderOverlay"),
    style: E,
    key: T
  }));
  return /* @__PURE__ */ l.jsxs(ae, {
    ...A,
    ref: it(F, N),
    ...M("slider"),
    size: h,
    role: "slider",
    "aria-valuenow": g,
    "aria-valuemax": p,
    "aria-valuemin": 0,
    tabIndex: m ? 0 : -1,
    onKeyDown: z,
    "data-focus-ring": L.focusRing,
    __vars: { "--cp-thumb-size": `var(--cp-thumb-size-${h})` },
    children: [P, /* @__PURE__ */ l.jsx(vu, {
      position: I,
      ...M("thumb", { style: {
        top: Je(1),
        background: w
      } })
    })]
  });
});
hs.displayName = "@mantine/core/ColorSlider";
hs.classes = kl;
const rj = { __staticSelector: "AlphaSlider" }, yu = be((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = le("AlphaSlider", rj, e);
  return /* @__PURE__ */ l.jsx(hs, {
    ...s,
    value: t,
    onChange: (a) => n?.(nn(a, 2)),
    onChangeEnd: (a) => o?.(nn(a, 2)),
    maxValue: 1,
    round: !1,
    "data-alpha": !0,
    overlays: [
      {
        backgroundImage: "linear-gradient(45deg, var(--slider-checkers) 25%, transparent 25%), linear-gradient(-45deg, var(--slider-checkers) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, var(--slider-checkers) 75%), linear-gradient(-45deg, var(--mantine-color-body) 75%, var(--slider-checkers) 75%)",
        backgroundSize: `${Je(8)} ${Je(8)}`,
        backgroundPosition: `0 0, 0 ${Je(4)}, ${Je(4)} ${Je(-4)}, ${Je(-4)} 0`
      },
      { backgroundImage: `linear-gradient(90deg, transparent, ${r})` },
      { boxShadow: `rgba(0, 0, 0, .1) 0 0 0 ${Je(1)} inset, rgb(0, 0, 0, .15) 0 0 ${Je(4)} inset` }
    ]
  });
});
yu.displayName = "@mantine/core/AlphaSlider";
yu.classes = hs.classes;
function mg({ h: e, s: t, v: n, a: o }) {
  const r = e / 360 * 6, s = t / 100, a = n / 100, i = Math.floor(r), c = a * (1 - s), d = a * (1 - (r - i) * s), p = a * (1 - (1 - r + i) * s), f = i % 6;
  return {
    r: nn([
      a,
      d,
      c,
      c,
      p,
      a
    ][f] * 255),
    g: nn([
      p,
      a,
      a,
      d,
      c,
      c
    ][f] * 255),
    b: nn([
      c,
      c,
      p,
      a,
      a,
      d
    ][f] * 255),
    a: nn(o, 2)
  };
}
function Hf(e, t) {
  const { r: n, g: o, b: r, a: s } = mg(e);
  return t ? `rgba(${n}, ${o}, ${r}, ${nn(s, 2)})` : `rgb(${n}, ${o}, ${r})`;
}
function qf({ h: e, s: t, v: n, a: o }, r) {
  const s = (200 - t) * n / 100, a = {
    h: Math.round(e),
    s: Math.round(s > 0 && s < 200 ? t * n / 100 / (s <= 100 ? s : 200 - s) * 100 : 0),
    l: Math.round(s / 2)
  };
  return r ? `hsla(${a.h}, ${a.s}%, ${a.l}%, ${nn(o, 2)})` : `hsl(${a.h}, ${a.s}%, ${a.l}%)`;
}
function si(e) {
  const t = e.toString(16);
  return t.length < 2 ? `0${t}` : t;
}
function gg(e) {
  const { r: t, g: n, b: o } = mg(e);
  return `#${si(t)}${si(n)}${si(o)}`;
}
function sj(e) {
  const t = Math.round(e.a * 255);
  return `${gg(e)}${si(t)}`;
}
const pc = {
  hex: gg,
  hexa: (e) => sj(e),
  rgb: (e) => Hf(e, !1),
  rgba: (e) => Hf(e, !0),
  hsl: (e) => qf(e, !1),
  hsla: (e) => qf(e, !0)
};
function hn(e, t) {
  return t ? e in pc ? pc[e](t) : pc.hex(t) : "#000000";
}
const aj = { __staticSelector: "HueSlider" }, bu = be((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = le("HueSlider", aj, e);
  return /* @__PURE__ */ l.jsx(hs, {
    ...s,
    value: t,
    onChange: n,
    onChangeEnd: o,
    maxValue: 360,
    thumbColor: `hsl(${t}, 100%, 50%)`,
    round: !0,
    "data-hue": !0,
    overlays: [{ backgroundImage: "linear-gradient(to right,hsl(0,100%,50%),hsl(60,100%,50%),hsl(120,100%,50%),hsl(170,100%,50%),hsl(240,100%,50%),hsl(300,100%,50%),hsl(360,100%,50%))" }, { boxShadow: `rgba(0, 0, 0, .1) 0 0 0 ${Je(1)} inset, rgb(0, 0, 0, .15) 0 0 ${Je(4)} inset` }]
  });
});
bu.displayName = "@mantine/core/HueSlider";
bu.classes = hs.classes;
function vg({ className: e, onChange: t, onChangeEnd: n, value: o, saturationLabel: r, focusable: s = !0, size: a, color: i, onScrubStart: c, onScrubEnd: d, ...p }) {
  const { getStyles: f } = v.use(jl), [h, m] = v.useState({
    x: o.s / 100,
    y: 1 - o.v / 100
  }), g = v.useRef(h), { ref: b } = sm(({ x: C, y: S }) => {
    g.current = {
      x: C,
      y: S
    }, t({
      s: Math.round(C * 100),
      v: Math.round((1 - S) * 100)
    });
  }, {
    onScrubEnd: () => {
      const { x: C, y: S } = g.current;
      n({
        s: Math.round(C * 100),
        v: Math.round((1 - S) * 100)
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
  const w = (C, S) => {
    C.preventDefault();
    const k = rm(S);
    t({
      s: Math.round(k.x * 100),
      v: Math.round((1 - k.y) * 100)
    }), n({
      s: Math.round(k.x * 100),
      v: Math.round((1 - k.y) * 100)
    });
  }, x = (C) => {
    switch (C.key) {
      case "ArrowUp":
        w(C, {
          y: h.y - 0.05,
          x: h.x
        });
        break;
      case "ArrowDown":
        w(C, {
          y: h.y + 0.05,
          x: h.x
        });
        break;
      case "ArrowRight":
        w(C, {
          x: h.x + 0.05,
          y: h.y
        });
        break;
      case "ArrowLeft":
        w(C, {
          x: h.x - 0.05,
          y: h.y
        });
    }
  };
  return /* @__PURE__ */ l.jsxs(ae, {
    ...f("saturation"),
    ref: b,
    ...p,
    role: "slider",
    "aria-label": r,
    "aria-valuenow": h.x,
    "aria-valuetext": hn("rgba", o),
    tabIndex: s ? 0 : -1,
    onKeyDown: x,
    children: [
      /* @__PURE__ */ l.jsx("div", { ...f("saturationOverlay", { style: { backgroundColor: `hsl(${o.h}, 100%, 50%)` } }) }),
      /* @__PURE__ */ l.jsx("div", { ...f("saturationOverlay", { style: { backgroundImage: "linear-gradient(90deg, #fff, transparent)" } }) }),
      /* @__PURE__ */ l.jsx("div", { ...f("saturationOverlay", { style: { backgroundImage: "linear-gradient(0deg, #000, transparent)" } }) }),
      /* @__PURE__ */ l.jsx(vu, {
        position: h,
        ...f("thumb", { style: { backgroundColor: i } })
      })
    ]
  });
}
vg.displayName = "@mantine/core/Saturation";
function yg({ className: e, datatype: t, setValue: n, onChangeEnd: o, size: r, focusable: s, data: a, swatchesPerRow: i, value: c, ...d }) {
  const p = v.use(jl), f = a.map((h, m) => /* @__PURE__ */ v.createElement(fr, {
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
  }, c === h && /* @__PURE__ */ l.jsx(jh, {
    size: "35%",
    color: Zx(h) < 0.5 ? "white" : "black"
  })));
  return /* @__PURE__ */ l.jsx(ae, {
    ...p.getStyles("swatches"),
    ...d,
    children: f
  });
}
yg.displayName = "@mantine/core/Swatches";
const ij = {
  swatchesPerRow: 7,
  withPicker: !0,
  focusable: !0,
  size: "md",
  __staticSelector: "ColorPicker"
}, bg = Ke((e, { size: t, swatchesPerRow: n }) => ({ wrapper: {
  "--cp-preview-size": Ze(t, "cp-preview-size"),
  "--cp-width": Ze(t, "cp-width"),
  "--cp-body-spacing": qt(t),
  "--cp-swatch-size": `${100 / n}%`,
  "--cp-thumb-size": Ze(t, "cp-thumb-size"),
  "--cp-saturation-height": Ze(t, "cp-saturation-height")
} })), Cl = be((e) => {
  const t = le("ColorPicker", ij, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, format: c = "hex", value: d, defaultValue: p, onChange: f, onChangeEnd: h, withPicker: m, size: g, saturationLabel: b, hueLabel: w, alphaLabel: x, focusable: C, swatches: S, swatchesPerRow: k, fullWidth: N, onColorSwatchClick: A, __staticSelector: D, mod: M, attributes: L, name: I, hiddenInputProps: V, ...O } = t, _ = _e({
    name: D,
    props: t,
    classes: kl,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: L,
    rootSelector: "wrapper",
    vars: i,
    varsResolver: bg
  }), F = v.useRef(c || "hex"), q = v.useRef(""), z = v.useRef(-1), P = v.useRef(!1), E = c === "hexa" || c === "rgba" || c === "hsla", [T, $, H] = kt({
    value: d,
    defaultValue: p,
    finalValue: "#FFFFFF",
    onChange: f
  }), [R, B] = v.useState(Bo(T)), X = () => {
    window.clearTimeout(z.current), P.current = !0;
  }, Q = () => {
    window.clearTimeout(z.current), z.current = window.setTimeout(() => {
      P.current = !1;
    }, 200);
  }, re = (ce) => {
    B((fe) => {
      const Ee = {
        ...fe,
        ...ce
      };
      return q.current = hn(F.current, Ee), Ee;
    }), $(q.current);
  };
  return qr(() => {
    typeof d == "string" && Ls(d) && !P.current && B(Bo(d));
  }, [d]), qr(() => {
    F.current = c || "hex", $(hn(F.current, R));
  }, [c]), /* @__PURE__ */ l.jsx(jl, {
    value: {
      getStyles: _,
      unstyled: a
    },
    children: /* @__PURE__ */ l.jsxs(ae, {
      ..._("wrapper"),
      size: g,
      mod: [{ "full-width": N }, M],
      ...O,
      children: [
        I && /* @__PURE__ */ l.jsx("input", {
          type: "hidden",
          name: I,
          value: T,
          ...V
        }),
        m && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(vg, {
          value: R,
          onChange: re,
          onChangeEnd: ({ s: ce, v: fe }) => h?.(hn(F.current, {
            ...R,
            s: ce,
            v: fe
          })),
          color: T,
          size: g,
          focusable: C,
          saturationLabel: b,
          onScrubStart: X,
          onScrubEnd: Q
        }), /* @__PURE__ */ l.jsxs("div", {
          ..._("body"),
          children: [/* @__PURE__ */ l.jsxs("div", {
            ..._("sliders"),
            children: [/* @__PURE__ */ l.jsx(bu, {
              value: R.h,
              onChange: (ce) => re({ h: ce }),
              onChangeEnd: (ce) => h?.(hn(F.current, {
                ...R,
                h: ce
              })),
              size: g,
              focusable: C,
              "aria-label": w,
              onScrubStart: X,
              onScrubEnd: Q
            }), E && /* @__PURE__ */ l.jsx(yu, {
              value: R.a,
              onChange: (ce) => re({ a: ce }),
              onChangeEnd: (ce) => {
                h?.(hn(F.current, {
                  ...R,
                  a: ce
                }));
              },
              size: g,
              color: hn("hex", R),
              focusable: C,
              "aria-label": x,
              onScrubStart: X,
              onScrubEnd: Q
            })]
          }), E && /* @__PURE__ */ l.jsx(fr, {
            color: T,
            radius: "sm",
            size: "var(--cp-preview-size)",
            ..._("preview")
          })]
        })] }),
        Array.isArray(S) && /* @__PURE__ */ l.jsx(yg, {
          data: S,
          swatchesPerRow: k,
          focusable: C,
          setValue: $,
          value: T,
          onChangeEnd: (ce) => {
            const fe = hn(c, Bo(ce));
            A?.(fe), h?.(fe), H || B(Bo(ce));
          }
        })
      ]
    })
  });
});
Cl.classes = kl;
Cl.varsResolver = bg;
Cl.displayName = "@mantine/core/ColorPicker";
function lj({ style: e, ...t }) {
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
var Uf = {
  eyeDropperIcon: "m_b077c2bc",
  eyeDropperButton: "m_66a028b5",
  colorPreview: "m_c5ccdcab",
  dropdown: "m_5ece2cd7"
};
const Wf = {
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
}, wg = Ke((e, { size: t }) => ({
  eyeDropperIcon: { "--ci-eye-dropper-icon-size": Ze(t, "ci-eye-dropper-icon-size") },
  eyeDropperButton: { "--ci-button-size": Ze(t, "ci-button-size") },
  colorPreview: { "--ci-preview-size": Ze(t, "ci-preview-size") }
})), wa = be((e) => {
  const t = le([
    "Input",
    "InputWrapper",
    "ColorInput"
  ], Wf, e), { classNames: n, styles: o, unstyled: r, disallowInput: s, fixOnBlur: a, popoverProps: i, withPreview: c, withEyeDropper: d, eyeDropperIcon: p, closeOnColorSwatchClick: f, eyeDropperButtonProps: h, value: m, defaultValue: g, onChange: b, onChangeEnd: w, onClick: x, onFocus: C, onBlur: S, inputProps: k, format: N = "hex", wrapperProps: A, readOnly: D, withPicker: M, swatches: L, disabled: I, leftSection: V, rightSection: O, swatchesPerRow: _, fullWidth: F, ...q } = e0("ColorInput", Wf, e), z = _e({
    name: "ColorInput",
    props: t,
    classes: Uf,
    classNames: n,
    styles: o,
    unstyled: r,
    rootSelector: "wrapper",
    vars: t.vars,
    varsResolver: wg
  }), { resolvedClassNames: P, resolvedStyles: E } = ml({
    classNames: n,
    styles: o,
    props: t
  }), [T, $] = v.useState(!1), [H, R] = v.useState(""), [B, X] = kt({
    value: m,
    defaultValue: g,
    finalValue: "",
    onChange: b
  }), { supported: Q, open: re } = h0(), ce = /* @__PURE__ */ l.jsx(wn, {
    ...h,
    ...z("eyeDropperButton", {
      className: h?.className,
      style: h?.style
    }),
    variant: "subtle",
    color: "gray",
    unstyled: r,
    onClick: () => re().then((G) => {
      if (G?.sRGBHex) {
        const ie = hn(N, Bo(G.sRGBHex));
        X(ie), w?.(ie);
      }
    }).catch(() => {
    }),
    children: p || /* @__PURE__ */ l.jsx(lj, { ...z("eyeDropperIcon") })
  }), fe = (G) => {
    C?.(G), $(!0);
  }, Ee = (G) => {
    a && X(H), S?.(G), $(!1);
  }, oe = (G) => {
    x?.(G), $(!0);
  };
  return v.useEffect(() => {
    (Ls(B) || B.trim() === "") && R(B);
  }, [B]), qr(() => {
    Ls(B) && X(hn(N, Bo(B)));
  }, [N]), /* @__PURE__ */ l.jsx(rn.Wrapper, {
    ...A,
    classNames: P,
    styles: E,
    __staticSelector: "ColorInput",
    children: /* @__PURE__ */ l.jsxs(Wt, {
      __staticSelector: "ColorInput",
      position: "bottom-start",
      offset: 5,
      opened: T,
      width: F ? "target" : void 0,
      ...i,
      classNames: P,
      styles: E,
      unstyled: r,
      withRoles: !1,
      disabled: D || M === !1 && (!Array.isArray(L) || L.length === 0),
      children: [/* @__PURE__ */ l.jsx(Wt.Target, { children: /* @__PURE__ */ l.jsx(rn, {
        autoComplete: "off",
        ...q,
        ...k,
        classNames: P,
        styles: E,
        disabled: I,
        __staticSelector: "ColorInput",
        onFocus: fe,
        onBlur: Ee,
        onClick: oe,
        spellCheck: !1,
        value: B,
        onChange: (G) => {
          const ie = G.currentTarget.value;
          X(ie), Ls(ie) && w?.(hn(N, Bo(ie)));
        },
        leftSection: V || (c ? /* @__PURE__ */ l.jsx(fr, {
          color: Ls(B) ? B : "#fff",
          size: "var(--ci-preview-size)",
          ...z("colorPreview")
        }) : null),
        readOnly: s || D,
        pointer: s,
        unstyled: r,
        rightSection: O || (d && !I && !D && Q ? ce : null)
      }) }), /* @__PURE__ */ l.jsx(Wt.Dropdown, {
        onMouseDown: (G) => G.preventDefault(),
        className: Uf.dropdown,
        children: /* @__PURE__ */ l.jsx(Cl, {
          __staticSelector: "ColorInput",
          value: B,
          onChange: X,
          onChangeEnd: w,
          format: N,
          swatches: L,
          swatchesPerRow: _,
          withPicker: M,
          size: k.size,
          focusable: !1,
          unstyled: r,
          styles: E,
          classNames: P,
          onColorSwatchClick: () => f && $(!1),
          attributes: A.attributes,
          fullWidth: F
        })
      })]
    })
  });
});
wa.classes = Jt.classes;
wa.varsResolver = wg;
wa.displayName = "@mantine/core/ColorInput";
var xg = {
  root: "m_3eebeb36",
  label: "m_9e365f20"
};
const cj = { orientation: "horizontal" }, Sg = Ke((e, { color: t, variant: n, size: o }) => ({ root: {
  "--divider-color": t ? bt(t, e) : void 0,
  "--divider-border-style": n,
  "--divider-size": Ze(o, "divider-size")
} })), El = be((e) => {
  const t = le("Divider", cj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, orientation: d, label: p, labelPosition: f, mod: h, attributes: m, ...g } = t, b = _e({
    name: "Divider",
    classes: xg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: m,
    vars: i,
    varsResolver: Sg
  });
  return /* @__PURE__ */ l.jsx(ae, {
    mod: [{
      orientation: d,
      withLabel: !!p
    }, h],
    role: "separator",
    ...b("root"),
    ...g,
    children: p && /* @__PURE__ */ l.jsx(ae, {
      component: "span",
      mod: { position: f },
      ...b("label"),
      children: p
    })
  });
});
El.classes = xg;
El.varsResolver = Sg;
El.displayName = "@mantine/core/Divider";
const jg = Ao((e) => {
  const { onChange: t, children: n, multiple: o, accept: r, name: s, form: a, resetRef: i, disabled: c, capture: d, inputProps: p, ref: f, ...h } = le("FileButton", null, e), m = v.useRef(null), g = () => {
    !c && m.current?.click();
  }, b = (x) => {
    if (x.currentTarget.files === null) return t(o ? [] : null);
    t(o ? Array.from(x.currentTarget.files) : x.currentTarget.files[0] || null);
  };
  return kh(i, () => {
    m.current && (m.current.value = "");
  }), /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx("input", {
    style: { display: "none" },
    type: "file",
    accept: r,
    multiple: o,
    onChange: b,
    ref: it(f, m),
    name: s,
    form: a,
    capture: d,
    ...p
  }), n({
    onClick: g,
    ...h
  })] });
});
jg.displayName = "@mantine/core/FileButton";
const dj = ({ value: e }) => /* @__PURE__ */ l.jsx("div", {
  style: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },
  children: Array.isArray(e) ? e.map((t) => t.name).join(", ") : e?.name
}), uj = {
  valueComponent: dj,
  size: "sm"
}, Nl = Ao((e) => {
  const t = le([
    "Input",
    "InputWrapper",
    "FileInput"
  ], uj, e), { unstyled: n, vars: o, onChange: r, value: s, defaultValue: a, multiple: i, accept: c, name: d, form: p, valueComponent: f, clearable: h, clearSectionMode: m, clearButtonProps: g, readOnly: b, capture: w, fileInputProps: x, rightSection: C, size: S, placeholder: k, component: N, resetRef: A, classNames: D, styles: M, attributes: L, ...I } = t, V = v.useRef(null), { resolvedClassNames: O, resolvedStyles: _ } = ml({
    classNames: D,
    styles: M,
    props: t
  }), [F, q] = kt({
    value: s,
    defaultValue: a,
    onChange: r,
    finalValue: i ? [] : null
  }), z = Array.isArray(F) ? F.length !== 0 : F !== null, P = /* @__PURE__ */ l.jsx(pl, {
    ...g,
    variant: "subtle",
    onClick: () => q(i ? [] : null),
    size: S,
    unstyled: n
  }), E = h && z && !b;
  return v.useEffect(() => {
    (Array.isArray(F) && F.length === 0 || F === null) && V.current?.();
  }, [F]), /* @__PURE__ */ l.jsx(jg, {
    onChange: q,
    multiple: i,
    accept: c,
    name: d,
    form: p,
    resetRef: it(V, A),
    disabled: b,
    capture: w,
    inputProps: x,
    children: (T) => /* @__PURE__ */ l.jsx(Jt, {
      component: N || "button",
      rightSection: C,
      __clearSection: P,
      __clearable: E,
      __clearSectionMode: m,
      ...T,
      ...I,
      __staticSelector: "FileInput",
      multiline: !0,
      type: "button",
      pointer: !0,
      __stylesApiProps: t,
      unstyled: n,
      size: S,
      classNames: D,
      styles: M,
      attributes: L,
      children: z ? /* @__PURE__ */ l.jsx(f, { value: F }) : /* @__PURE__ */ l.jsx(rn.Placeholder, {
        __staticSelector: "FileInput",
        classNames: O,
        styles: _,
        attributes: L,
        children: k
      })
    })
  });
});
Nl.classes = Jt.classes;
Nl.displayName = "@mantine/core/FileInput";
const fj = [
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
], Kf = {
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
function Gf(e) {
  Object.keys(Kf).forEach((t) => {
    e.style.setProperty(t, Kf[t], "important");
  });
}
function pj(e) {
  const t = window.getComputedStyle(e);
  if (t === null) return null;
  const n = {};
  for (const o of fj) n[o] = t[o];
  return n.boxSizing === "" ? null : {
    sizingStyle: n,
    paddingSize: parseFloat(n.paddingBottom) + parseFloat(n.paddingTop),
    borderSize: parseFloat(n.borderBottomWidth) + parseFloat(n.borderTopWidth)
  };
}
let pt = null;
function hj(e, t, n = 1, o = 1 / 0) {
  pt || (pt = document.createElement("textarea"), pt.setAttribute("tabindex", "-1"), pt.setAttribute("aria-hidden", "true"), pt.setAttribute("aria-label", "autosize measurement"), Gf(pt)), pt.parentNode === null && document.body.appendChild(pt);
  const { paddingSize: r, borderSize: s, sizingStyle: a } = e, { boxSizing: i } = a;
  Object.keys(a).forEach((h) => {
    pt.style[h] = a[h];
  }), Gf(pt), pt.value = t;
  let c = i === "border-box" ? pt.scrollHeight + s : pt.scrollHeight - r;
  pt.value = t, c = i === "border-box" ? pt.scrollHeight + s : pt.scrollHeight - r, pt.value = "x";
  const d = pt.scrollHeight - r;
  let p = d * n;
  i === "border-box" && (p = p + r + s), c = Math.max(p, c);
  let f = d * o;
  return i === "border-box" && (f = f + r + s), c = Math.min(f, c), [c, d];
}
function mj({ maxRows: e, minRows: t, onChange: n, ref: o, ...r }) {
  const s = r.value !== void 0, a = v.useRef(null), i = it(a, o), c = v.useRef(0), d = v.useRef(0), p = () => {
    const m = a.current;
    if (!m) return;
    const g = pj(m);
    if (!g) return;
    const [b] = hj(g, m.value || m.placeholder || "x", t, e);
    c.current !== b && (c.current = b, m.style.setProperty("height", `${b}px`, "important"));
  }, f = v.useEffectEvent(p), h = (m) => {
    s || p(), n?.(m);
  };
  return v.useLayoutEffect(p), v.useEffect(() => {
    const m = () => p();
    return window.addEventListener("resize", m), () => window.removeEventListener("resize", m);
  }, []), v.useEffect(() => {
    const m = a.current;
    if (!m || typeof ResizeObserver > "u") return;
    d.current = m.offsetWidth;
    let g = 0;
    const b = new ResizeObserver(() => {
      a.current && a.current.offsetWidth !== d.current && (d.current = a.current.offsetWidth, cancelAnimationFrame(g), g = requestAnimationFrame(f));
    });
    return b.observe(m), () => {
      cancelAnimationFrame(g), b.disconnect();
    };
  }, []), v.useEffect(() => {
    const m = () => p();
    return document.fonts.addEventListener("loadingdone", m), () => document.fonts.removeEventListener("loadingdone", m);
  }, []), v.useEffect(() => {
    const m = (g) => {
      if (a.current?.form === g.target && !s) {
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
const Qo = be((e) => {
  const { autosize: t, maxRows: n, minRows: o, __staticSelector: r, resize: s, bottomSection: a, bottomSectionProps: i, ...c } = le([
    "Input",
    "InputWrapper",
    "Textarea"
  ], null, e), d = t && am() !== "test", p = d ? {
    maxRows: n,
    minRows: o
  } : {};
  return /* @__PURE__ */ l.jsx(Jt, {
    component: d ? mj : "textarea",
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
Qo.classes = Jt.classes;
Qo.displayName = "@mantine/core/Textarea";
const [gj, ms] = ro("Modal component was not found in tree");
var ao = {
  root: "m_9df02822",
  content: "m_54c44539",
  inner: "m_1f958f16",
  header: "m_d0e2b9cd"
};
const Pl = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = le("ModalBody", null, e), i = ms();
  return /* @__PURE__ */ l.jsx(Im, {
    ...i.getStyles("body", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Pl.classes = ao;
Pl.displayName = "@mantine/core/ModalBody";
const Tl = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = le("ModalCloseButton", null, e), i = ms();
  return /* @__PURE__ */ l.jsx(Rm, {
    ...i.getStyles("close", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Tl.classes = ao;
Tl.displayName = "@mantine/core/ModalCloseButton";
const Ml = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, __hidden: i, ...c } = le("ModalContent", null, e), d = ms(), p = d.scrollAreaComponent || kS;
  return /* @__PURE__ */ l.jsx(Am, {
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
      style: { maxHeight: d.fullScreen ? "100dvh" : `calc(100dvh - (${Je(d.yOffset)} * 2))` },
      children: a
    })
  });
});
Ml.classes = ao;
Ml.displayName = "@mantine/core/ModalContent";
const Il = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = le("ModalHeader", null, e), i = ms();
  return /* @__PURE__ */ l.jsx(Lm, {
    ...i.getStyles("header", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Il.classes = ao;
Il.displayName = "@mantine/core/ModalHeader";
const Rl = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = le("ModalOverlay", null, e), i = ms();
  return /* @__PURE__ */ l.jsx($m, {
    ...i.getStyles("overlay", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Rl.classes = ao;
Rl.displayName = "@mantine/core/ModalOverlay";
const vj = {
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
}, kg = Ke((e, { radius: t, size: n, yOffset: o, xOffset: r }) => ({ root: {
  "--modal-radius": t === void 0 ? void 0 : zt(t),
  "--modal-size": Ze(n, "modal-size"),
  "--modal-y-offset": Je(o),
  "--modal-x-offset": Je(r)
} })), xa = be((e) => {
  const t = le("ModalRoot", vj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, yOffset: c, scrollAreaComponent: d, radius: p, fullScreen: f, centered: h, xOffset: m, __staticSelector: g, attributes: b, ...w } = t, x = _e({
    name: g,
    classes: ao,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: i,
    varsResolver: kg
  });
  return /* @__PURE__ */ l.jsx(gj, {
    value: {
      yOffset: c,
      scrollAreaComponent: d,
      getStyles: x,
      fullScreen: f
    },
    children: /* @__PURE__ */ l.jsx(Mm, {
      ...x("root"),
      "data-full-screen": f || void 0,
      "data-centered": h || void 0,
      "data-offset-scrollbars": d === Ln.Autosize || void 0,
      unstyled: a,
      ...w
    })
  });
});
xa.classes = ao;
xa.varsResolver = kg;
xa.displayName = "@mantine/core/ModalRoot";
const Cg = v.createContext(null);
function Eg({ children: e }) {
  const [t, n] = v.useState([]), [o, r] = v.useState(ir("modal")), [s] = v.useState(() => /* @__PURE__ */ new WeakSet());
  return /* @__PURE__ */ l.jsx(Cg, {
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
Eg.displayName = "@mantine/core/ModalStack";
const Al = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = le("ModalTitle", null, e), i = ms();
  return /* @__PURE__ */ l.jsx(Dm, {
    ...i.getStyles("title", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Al.classes = ao;
Al.displayName = "@mantine/core/ModalTitle";
const yj = {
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
}, ft = be((e) => {
  const { title: t, withOverlay: n, overlayProps: o, withCloseButton: r, closeButtonProps: s, children: a, radius: i, opened: c, stackId: d, zIndex: p, ...f } = le("Modal", yj, e), h = v.use(Cg), m = !!t || r, g = h && d ? {
    closeOnEscape: h.currentId === d,
    trapFocus: h.currentId === d,
    zIndex: h.getZIndex(d),
    __handledEscapeEvents: h.handledEscapeEvents
  } : {}, b = n === !1 ? !1 : d && h ? h.currentId === d : c;
  return v.useEffect(() => {
    h && d && (c ? h.addModal(d, p || ir("modal")) : h.removeModal(d));
  }, [
    c,
    d,
    p
  ]), /* @__PURE__ */ l.jsxs(xa, {
    radius: i,
    opened: c,
    zIndex: h && d ? h.getZIndex(d) : p,
    ...f,
    ...g,
    children: [n && /* @__PURE__ */ l.jsx(Rl, {
      visible: b,
      transitionProps: h && d ? { duration: 0 } : void 0,
      ...o
    }), /* @__PURE__ */ l.jsxs(Ml, {
      radius: i,
      __hidden: h && d && c ? d !== h.currentId : !1,
      children: [m && /* @__PURE__ */ l.jsxs(Il, { children: [t && /* @__PURE__ */ l.jsx(Al, { children: t }), r && /* @__PURE__ */ l.jsx(Tl, { ...s })] }), /* @__PURE__ */ l.jsx(Pl, { children: a })]
    })]
  });
});
ft.classes = ao;
ft.displayName = "@mantine/core/Modal";
ft.Root = xa;
ft.Overlay = Rl;
ft.Content = Ml;
ft.Body = Pl;
ft.Header = Il;
ft.Title = Al;
ft.CloseButton = Tl;
ft.Stack = Eg;
function bj(e, t) {
  const n = t.trim().toLowerCase();
  if (n === "") return;
  const o = Object.values(e).filter((r) => !r.disabled && r.label.trim().toLowerCase() === n);
  return o.length === 1 ? o[0] : void 0;
}
function wj(e) {
  return "group" in e;
}
function wu({ data: e }) {
  if (wj(e)) {
    const r = e.items.map((s) => /* @__PURE__ */ l.jsx(wu, { data: s }, s.value));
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
wu.displayName = "@mantine/core/NativeSelectOption";
const xj = {
  size: "sm",
  rightSectionPointerEvents: "none"
}, To = be((e) => {
  const { data: t, children: n, size: o, error: r, rightSection: s, unstyled: a, ...i } = le([
    "Input",
    "InputWrapper",
    "NativeSelect"
  ], xj, e), c = Um(t).map((d, p) => /* @__PURE__ */ l.jsx(wu, { data: d }, p));
  return /* @__PURE__ */ l.jsx(Jt, {
    component: "select",
    ...i,
    __staticSelector: "NativeSelect",
    size: o,
    pointer: !0,
    error: r,
    unstyled: a,
    rightSection: s || /* @__PURE__ */ l.jsx(ba, {
      size: o,
      error: r,
      unstyled: a
    }),
    children: n || c
  });
});
To.classes = Jt.classes;
To.displayName = "@mantine/core/NativeSelect";
function Ng(e, t) {
  var n = {};
  for (var o in e)
    Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
var Wr;
(function(e) {
  e.event = "event", e.props = "prop";
})(Wr || (Wr = {}));
function fo() {
}
function Sj(e) {
  var t, n = void 0;
  return function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t && o.length === t.length && o.every(function(s, a) {
      return s === t[a];
    }) || (t = o, n = e.apply(void 0, o)), n;
  };
}
function Ks(e) {
  return !!(e || "").match(/\d/);
}
function mo(e) {
  return e == null;
}
function jj(e) {
  return typeof e == "number" && isNaN(e);
}
function Pg(e) {
  return mo(e) || jj(e) || typeof e == "number" && !isFinite(e);
}
function Tg(e) {
  return e.replace(/[-[\]/{}()*+?.\\^$|]/g, "\\$&");
}
function kj(e) {
  switch (e) {
    case "lakh":
      return /(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g;
    case "wan":
      return /(\d)(?=(\d{4})+(?!\d))/g;
    default:
      return /(\d)(?=(\d{3})+(?!\d))/g;
  }
}
function Cj(e, t, n) {
  var o = kj(n), r = e.search(/[1-9]/);
  return r = r === -1 ? e.length : r, e.substring(0, r) + e.substring(r, e.length).replace(o, "$1" + t);
}
function Yf(e) {
  var t = v.useRef(e);
  t.current = e;
  var n = v.useRef(function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t.current.apply(t, o);
  });
  return n.current;
}
function xu(e, t) {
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
function Ej(e) {
  if (!e)
    return e;
  var t = e[0] === "-";
  t && (e = e.substring(1, e.length));
  var n = e.split("."), o = n[0].replace(/^0+/, "") || "0", r = n[1] || "";
  return (t ? "-" : "") + o + (r ? "." + r : "");
}
function Mg(e, t, n) {
  for (var o = "", r = n ? "0" : "", s = 0; s <= t - 1; s++)
    o += e[s] || r;
  return o;
}
function Xf(e, t) {
  return Array(t + 1).join(e);
}
function Ig(e) {
  var t = e + "", n = t[0] === "-" ? "-" : "";
  n && (t = t.substring(1));
  var o = t.split(/[eE]/g), r = o[0], s = o[1];
  if (s = Number(s), !s)
    return n + r;
  r = r.replace(".", "");
  var a = 1 + s, i = r.length;
  return a < 0 ? r = "0." + Xf("0", Math.abs(a)) + r : a >= i ? r = r + Xf("0", a - i) : r = (r.substring(0, a) || "0") + "." + r.substring(a), n + r;
}
function Jf(e, t, n) {
  if (["", "-"].indexOf(e) !== -1)
    return e;
  var o = (e.indexOf(".") !== -1 || n) && t, r = xu(e), s = r.beforeDecimal, a = r.afterDecimal, i = r.hasNegation, c = parseFloat("0." + (a || "0")), d = a.length <= t ? "0." + a : c.toFixed(t), p = d.split("."), f = s;
  s && Number(p[0]) && (f = s.split("").reverse().reduce(function(b, w, x) {
    return b.length > x ? (Number(b[0]) + Number(w)).toString() + b.substring(1, b.length) : w + b;
  }, p[0]));
  var h = Mg(p[1] || "", t, n), m = i ? "-" : "", g = o ? "." : "";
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
var Rg = Sj(function(e, t) {
  for (var n = 0, o = 0, r = e.length, s = t.length; e[n] === t[n] && n < r; )
    n++;
  for (; e[r - 1 - o] === t[s - 1 - o] && s - o > n && r - o > n; )
    o++;
  return {
    from: { start: n, end: r - o },
    to: { start: n, end: s - o }
  };
}), Nj = function(e, t) {
  var n = Math.min(e.selectionStart, t);
  return {
    from: { start: n, end: e.selectionEnd },
    to: { start: n, end: t }
  };
};
function Pj(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function hc(e) {
  return Math.max(e.selectionStart, e.selectionEnd);
}
function Tj() {
  return typeof navigator < "u" && !(navigator.platform && /iPhone|iPod/.test(navigator.platform));
}
function Mj(e) {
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
function Ij(e) {
  var t = e.currentValue, n = e.formattedValue, o = e.currentValueIndex, r = e.formattedValueIndex;
  return t[o] === n[r];
}
function Rj(e, t, n, o, r, s, a) {
  a === void 0 && (a = Ij);
  var i = r.findIndex(function(k) {
    return k;
  }), c = e.slice(0, i);
  !t && !n.startsWith(c) && (t = c, n = c + n, o = o + c.length);
  for (var d = n.length, p = e.length, f = {}, h = new Array(d), m = 0; m < d; m++) {
    h[m] = -1;
    for (var g = 0, b = p; g < b; g++) {
      var w = a({
        currentValue: n,
        lastValue: t,
        formattedValue: e,
        currentValueIndex: m,
        formattedValueIndex: g
      });
      if (w && f[g] !== !0) {
        h[m] = g, f[g] = !0;
        break;
      }
    }
  }
  for (var x = o; x < d && (h[x] === -1 || !s(n[x])); )
    x++;
  var C = x === d || h[x] === -1 ? p : h[x];
  for (x = o - 1; x > 0 && h[x] === -1; )
    x--;
  var S = x === -1 || h[x] === -1 ? 0 : h[x] + 1;
  return S > C ? C : o - S < C - o ? S : C;
}
function Zf(e, t, n, o) {
  var r = e.length;
  if (t = Pj(t, 0, r), o === "left") {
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
function Aj(e) {
  for (var t = Array.from({ length: e.length + 1 }).map(function() {
    return !0;
  }), n = 0, o = t.length; n < o; n++)
    t[n] = !!(Ks(e[n]) || Ks(e[n - 1]));
  return t;
}
function Ag(e, t, n, o, r, s) {
  s === void 0 && (s = fo);
  var a = Yf(function(g, b) {
    var w, x;
    return Pg(g) ? (x = "", w = "") : typeof g == "number" || b ? (x = typeof g == "number" ? Ig(g) : g, w = o(x)) : (x = r(g, void 0), w = o(x)), { formattedValue: w, numAsString: x };
  }), i = v.useState(function() {
    return a(mo(e) ? t : e, n);
  }), c = i[0], d = i[1], p = Yf(function(g, b) {
    g.formattedValue !== c.formattedValue && d({
      formattedValue: g.formattedValue,
      numAsString: g.value
    }), s(g, b);
  }), f = e, h = n;
  mo(e) && (f = c.numAsString, h = !0);
  var m = a(f, h);
  return v.useMemo(function() {
    d(m);
  }, [m.formattedValue]), v.useEffect(function() {
    if (!mo(t) && mo(e) && c.formattedValue !== "") {
      var g = parseFloat(c.numAsString);
      p({
        formattedValue: c.formattedValue,
        value: c.numAsString,
        floatValue: isNaN(g) ? void 0 : g
      }, { event: void 0, source: Wr.props });
    }
  }, []), [c, p];
}
function Lj(e) {
  return e.replace(/[^0-9]/g, "");
}
function $j(e) {
  return e;
}
function Dj(e) {
  var t = e.type;
  t === void 0 && (t = "text");
  var n = e.displayType;
  n === void 0 && (n = "input");
  var o = e.customInput, r = e.renderText, s = e.getInputRef, a = e.format;
  a === void 0 && (a = $j);
  var i = e.removeFormatting;
  i === void 0 && (i = Lj);
  var c = e.defaultValue, d = e.valueIsNumericString, p = e.onValueChange, f = e.isAllowed, h = e.onChange;
  h === void 0 && (h = fo);
  var m = e.onKeyDown;
  m === void 0 && (m = fo);
  var g = e.onMouseUp;
  g === void 0 && (g = fo);
  var b = e.onFocus;
  b === void 0 && (b = fo);
  var w = e.onBlur;
  w === void 0 && (w = fo);
  var x = e.value, C = e.getCaretBoundary;
  C === void 0 && (C = Aj);
  var S = e.isValidInputCharacter;
  S === void 0 && (S = Ks);
  var k = e.isCharacterSame, N = Ng(e, ["type", "displayType", "customInput", "renderText", "getInputRef", "format", "removeFormatting", "defaultValue", "valueIsNumericString", "onValueChange", "isAllowed", "onChange", "onKeyDown", "onMouseUp", "onFocus", "onBlur", "value", "getCaretBoundary", "isValidInputCharacter", "isCharacterSame"]), A = Ag(x, c, !!d, a, i, p), D = A[0], M = D.formattedValue, L = D.numAsString, I = A[1], V = v.useRef(), O = v.useRef({ formattedValue: M, numAsString: L }), _ = function(U, Y) {
    O.current = { formattedValue: U.formattedValue, numAsString: U.value }, I(U, Y);
  }, F = v.useState(!1), q = F[0], z = F[1], P = v.useRef(null), E = v.useRef({
    setCaretTimeout: null,
    focusTimeout: null
  });
  v.useEffect(function() {
    return z(!0), function() {
      clearTimeout(E.current.setCaretTimeout), clearTimeout(E.current.focusTimeout);
    };
  }, []);
  var T = a, $ = function(U, Y) {
    var se = parseFloat(Y);
    return {
      formattedValue: U,
      value: Y,
      floatValue: isNaN(se) ? void 0 : se
    };
  }, H = function(U, Y, se) {
    U.selectionStart === 0 && U.selectionEnd === U.value.length || (Fo(U, Y), E.current.setCaretTimeout = setTimeout(function() {
      U.value === se && U.selectionStart !== Y && Fo(U, Y);
    }, 0));
  }, R = function(U, Y, se) {
    return Zf(U, Y, C(U), se);
  }, B = function(U, Y, se) {
    var Pe = C(Y), Oe = Rj(Y, M, U, se, Pe, S, k);
    return Oe = Zf(Y, Oe, Pe), Oe;
  }, X = function(U) {
    var Y = U.formattedValue;
    Y === void 0 && (Y = "");
    var se = U.input, Pe = U.source, Oe = U.event, xe = U.numAsString, ke;
    if (se) {
      var lt = U.inputValue || se.value, Be = hc(se);
      se.value = Y, ke = B(lt, Y, Be), ke !== void 0 && H(se, ke, Y);
    }
    Y !== M && _($(Y, xe), { event: Oe, source: Pe });
  };
  v.useEffect(function() {
    var U = O.current, Y = U.formattedValue, se = U.numAsString;
    (M !== Y || L !== se) && _($(M, L), {
      event: void 0,
      source: Wr.props
    });
  }, [M, L]);
  var Q = P.current ? hc(P.current) : void 0, re = typeof window < "u" ? v.useLayoutEffect : v.useEffect;
  re(function() {
    var U = P.current;
    if (M !== O.current.formattedValue && U) {
      var Y = B(O.current.formattedValue, M, Q);
      U.value = M, H(U, Y, M);
    }
  }, [M]);
  var ce = function(U, Y, se) {
    var Pe = Y.target, Oe = V.current ? Nj(V.current, Pe.selectionEnd) : Rg(M, U), xe = Object.assign(Object.assign({}, Oe), { lastValue: M }), ke = i(U, xe), lt = T(ke);
    if (ke = i(lt, void 0), f && !f($(lt, ke))) {
      var Be = Y.target, je = hc(Be), Nt = B(U, M, je);
      return Be.value = M, H(Be, Nt, M), !1;
    }
    return X({
      formattedValue: lt,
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
  }, Ee = function(U) {
    var Y = U.target, se = Y.value, Pe = ce(se, U, Wr.event);
    Pe && h(U), V.current = void 0;
  }, oe = function(U) {
    var Y = U.target, se = U.key, Pe = Y.selectionStart, Oe = Y.selectionEnd, xe = Y.value;
    xe === void 0 && (xe = "");
    var ke;
    se === "ArrowLeft" || se === "Backspace" ? ke = Math.max(Pe - 1, 0) : se === "ArrowRight" ? ke = Math.min(Pe + 1, xe.length) : se === "Delete" && (ke = Pe);
    var lt = 0;
    se === "Delete" && Pe === Oe && (lt = 1);
    var Be = se === "ArrowLeft" || se === "ArrowRight";
    if (ke === void 0 || Pe !== Oe && !Be) {
      m(U), fe(Y, lt);
      return;
    }
    var je = ke;
    if (Be) {
      var Nt = se === "ArrowLeft" ? "left" : "right";
      je = R(xe, ke, Nt), je !== ke && U.preventDefault();
    } else se === "Delete" && !S(xe[ke]) ? je = R(xe, ke, "right") : se === "Backspace" && !S(xe[ke]) && (je = R(xe, ke, "left"));
    je !== ke && H(Y, je, xe), m(U), fe(Y, lt);
  }, G = function(U) {
    var Y = U.target, se = function() {
      var Pe = Y.selectionStart, Oe = Y.selectionEnd, xe = Y.value;
      if (xe === void 0 && (xe = ""), Pe === Oe) {
        var ke = R(xe, Pe);
        ke !== Pe && H(Y, ke, xe);
      }
    };
    se(), requestAnimationFrame(function() {
      se();
    }), g(U), fe(Y);
  }, ie = function(U) {
    U.persist && U.persist();
    var Y = U.target, se = U.currentTarget;
    P.current = Y, E.current.focusTimeout = setTimeout(function() {
      var Pe = Y.selectionStart, Oe = Y.selectionEnd, xe = Y.value;
      xe === void 0 && (xe = "");
      var ke = R(xe, Pe);
      ke !== Pe && !(Pe === 0 && Oe === xe.length) && H(Y, ke, xe), b(Object.assign(Object.assign({}, U), { currentTarget: se }));
    }, 0);
  }, me = function(U) {
    P.current = null, clearTimeout(E.current.focusTimeout), clearTimeout(E.current.setCaretTimeout), w(U);
  }, ve = q && Tj() ? "numeric" : void 0, te = Object.assign({ inputMode: ve }, N, {
    type: t,
    value: M,
    onChange: Ee,
    onKeyDown: oe,
    onMouseUp: G,
    onFocus: ie,
    onBlur: me
  });
  if (n === "text")
    return r ? Tr.createElement(Tr.Fragment, null, r(M, N) || null) : Tr.createElement("span", Object.assign({}, N, { ref: s }), M);
  if (o) {
    var K = o;
    return Tr.createElement(K, Object.assign({}, te, { ref: s }));
  }
  return Tr.createElement("input", Object.assign({}, te, { ref: s }));
}
function Qf(e, t) {
  var n = t.decimalScale, o = t.fixedDecimalScale, r = t.prefix;
  r === void 0 && (r = "");
  var s = t.suffix;
  s === void 0 && (s = "");
  var a = t.allowNegative, i = t.thousandsGroupStyle;
  if (i === void 0 && (i = "thousand"), e === "" || e === "-")
    return e;
  var c = Ll(t), d = c.thousandSeparator, p = c.decimalSeparator, f = n !== 0 && e.indexOf(".") !== -1 || n && o, h = xu(e, a), m = h.beforeDecimal, g = h.afterDecimal, b = h.addNegation;
  return n !== void 0 && (g = Mg(g, n, !!o)), d && (m = Cj(m, d, i)), r && (m = r + m), s && (g = g + s), b && (m = "-" + m), e = m + (f && p || "") + g, e;
}
function Ll(e) {
  var t = e.decimalSeparator;
  t === void 0 && (t = ".");
  var n = e.thousandSeparator, o = e.allowedDecimalSeparators;
  return n === !0 && (n = ","), o || (o = [t, "."]), {
    decimalSeparator: t,
    thousandSeparator: n,
    allowedDecimalSeparators: o
  };
}
function Oj(e, t) {
  e === void 0 && (e = "");
  var n = new RegExp("(-)"), o = new RegExp("(-)(.)*(-)"), r = n.test(e), s = o.test(e);
  return e = e.replace(/-/g, ""), r && !s && t && (e = "-" + e), e;
}
function zj(e, t) {
  return new RegExp("(^-)|[0-9]|" + Tg(e), "g");
}
function Fj(e, t, n) {
  return e === "" ? !0 : !t?.match(/\d/) && !n?.match(/\d/) && typeof e == "string" && !isNaN(Number(e));
}
function _j(e, t, n) {
  var o;
  t === void 0 && (t = Mj(e));
  var r = n.allowNegative, s = n.prefix;
  s === void 0 && (s = "");
  var a = n.suffix;
  a === void 0 && (a = "");
  var i = n.decimalScale, c = t.from, d = t.to, p = d.start, f = d.end, h = Ll(n), m = h.allowedDecimalSeparators, g = h.decimalSeparator, b = e[f] === g;
  if (Ks(e) && (e === s || e === a) && t.lastValue === "")
    return e;
  if (f - p === 1 && m.indexOf(e[p]) !== -1) {
    var w = i === 0 ? "" : g;
    e = e.substring(0, p) + w + e.substring(p + 1, e.length);
  }
  var x = function(P, E, T) {
    var $ = !1, H = !1;
    s.startsWith("-") ? $ = !1 : P.startsWith("--") ? ($ = !1, H = !0) : a.startsWith("-") && P.length === a.length ? $ = !1 : P[0] === "-" && ($ = !0);
    var R = $ ? 1 : 0;
    return H && (R = 2), R && (P = P.substring(R), E -= R, T -= R), { value: P, start: E, end: T, hasNegation: $ };
  }, C = x(e, p, f), S = C.hasNegation;
  o = C, e = o.value, p = o.start, f = o.end;
  var k = x(t.lastValue, c.start, c.end), N = k.start, A = k.end, D = k.value, M = e.substring(p, f);
  e.length && D.length && (N > D.length - a.length || A < s.length) && !(M && a.startsWith(M)) && (e = D);
  var L = 0;
  e.startsWith(s) ? L += s.length : p < s.length && (L = p), e = e.substring(L), f -= L;
  var I = e.length, V = e.length - a.length;
  e.endsWith(a) ? I = V : (f > V || f > e.length - a.length) && (I = f), e = e.substring(0, I), e = Oj(S ? "-" + e : e, r), e = (e.match(zj(g)) || []).join("");
  var O = e.indexOf(g);
  e = e.replace(new RegExp(Tg(g), "g"), function(P, E) {
    return E === O ? "." : "";
  });
  var _ = xu(e, r), F = _.beforeDecimal, q = _.afterDecimal, z = _.addNegation;
  return d.end - d.start < c.end - c.start && F === "" && b && !parseFloat(q) && (e = z ? "-" : ""), e;
}
function Bj(e, t) {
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
function Vj(e) {
  var t = Ll(e), n = t.thousandSeparator, o = t.decimalSeparator, r = e.prefix;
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
function Hj(e) {
  e = Vj(e), e.decimalSeparator, e.allowedDecimalSeparators, e.thousandsGroupStyle;
  var t = e.suffix, n = e.allowNegative, o = e.allowLeadingZeros, r = e.onKeyDown;
  r === void 0 && (r = fo);
  var s = e.onBlur;
  s === void 0 && (s = fo);
  var a = e.thousandSeparator, i = e.decimalScale, c = e.fixedDecimalScale, d = e.prefix;
  d === void 0 && (d = "");
  var p = e.defaultValue, f = e.value, h = e.valueIsNumericString, m = e.onValueChange, g = Ng(e, ["decimalSeparator", "allowedDecimalSeparators", "thousandsGroupStyle", "suffix", "allowNegative", "allowLeadingZeros", "onKeyDown", "onBlur", "thousandSeparator", "decimalScale", "fixedDecimalScale", "prefix", "defaultValue", "value", "valueIsNumericString", "onValueChange"]), b = Ll(e), w = b.decimalSeparator, x = b.allowedDecimalSeparators, C = function(z) {
    return Qf(z, e);
  }, S = function(z, P) {
    return _j(z, P, e);
  }, k = mo(f) ? p : f, N = h ?? Fj(k, d, t);
  mo(f) ? mo(p) || (N = N || typeof p == "number") : N = N || typeof f == "number";
  var A = function(z) {
    return Pg(z) ? z : (typeof z == "number" && (z = Ig(z)), N && typeof i == "number" ? Jf(z, i, !!c) : z);
  }, D = Ag(A(f), A(p), !!N, C, S, m), M = D[0], L = M.numAsString, I = M.formattedValue, V = D[1], O = function(z) {
    var P = z.target, E = z.key, T = P.selectionStart, $ = P.selectionEnd, H = P.value;
    if (H === void 0 && (H = ""), (E === "Backspace" || E === "Delete") && $ < d.length && H !== "-") {
      z.preventDefault();
      return;
    }
    if (T !== $) {
      r(z);
      return;
    }
    E === "Backspace" && H[0] === "-" && T === d.length + 1 && n && Fo(P, 1), i && c && (E === "Backspace" && H[T - 1] === w ? (Fo(P, T - 1), z.preventDefault()) : E === "Delete" && H[T] === w && z.preventDefault()), x?.includes(E) && H[T] === w && Fo(P, T + 1);
    var R = a === !0 ? "," : a;
    E === "Backspace" && H[T - 1] === R && Fo(P, T - 1), E === "Delete" && H[T] === R && Fo(P, T + 1), r(z);
  }, _ = function(z) {
    var P = L;
    if (P.match(/\d/g) || (P = ""), o || (P = Ej(P)), c && i && (P = Jf(P, i, c)), P !== L) {
      var E = Qf(P, e);
      V({
        formattedValue: E,
        value: P,
        floatValue: parseFloat(P)
      }, {
        event: z,
        source: Wr.event
      });
    }
    s(z);
  }, F = function(z) {
    return z === w ? !0 : Ks(z);
  }, q = function(z) {
    var P = z.currentValue, E = z.lastValue, T = z.formattedValue, $ = z.currentValueIndex, H = z.formattedValueIndex, R = P[$], B = T[H], X = Rg(E, P), Q = X.to, re = function(ce) {
      return S(ce).indexOf(".") + d.length;
    };
    return f === 0 && c && i && P[Q.start] === w && re(P) < $ && re(T) > H ? !1 : $ >= Q.start && $ < Q.end && x && x.includes(R) && B === w ? !0 : R === B;
  };
  return Object.assign(Object.assign({}, g), {
    value: I,
    valueIsNumericString: !1,
    isValidInputCharacter: F,
    isCharacterSame: q,
    onValueChange: V,
    format: C,
    removeFormatting: S,
    getCaretBoundary: function(z) {
      return Bj(z, e);
    },
    onKeyDown: O,
    onBlur: _
  });
}
function qj(e) {
  var t = Hj(e);
  return Tr.createElement(Dj, Object.assign({}, t));
}
function ep(e, t) {
  return /\d/.test(e) || e === t;
}
function Uj(e, t, n, o) {
  let r = 0;
  for (let s = 0; s < t && s < e.length; s += 1) ep(e[s], o) && (r += 1);
  if (r === 0) return Math.min(t, n.length);
  for (let s = 0; s < n.length; s += 1) if (ep(n[s], o) && (r -= 1, r === 0))
    return s + 1;
  return n.length;
}
function Wj(e, t) {
  let n = 0;
  for (; t + n < e.length && /\d/.test(e[t + n]); ) n += 1;
  return n;
}
function Kj(e, { decimalSeparator: t, thousandSeparator: n, allowedDecimalSeparators: o, thousandsGroupStyle: r }) {
  const s = new Set([...o, t].filter((m) => m.length === 1)), a = e.split(""), i = a.reduce((m, g, b) => (s.has(g) && m.push(b), m), []);
  if (i.length === 0) return e;
  const c = i[i.length - 1], d = a[c], p = i.filter((m) => a[m] === d).length, f = r === "wan" ? 4 : 3;
  let h = -1;
  return p === 1 && (d === t ? h = c : d === n ? h = Wj(e, c + 1) === f ? -1 : c : h = c), a.map((m, g) => g === h ? t : s.has(m) && m !== n ? "" : m).join("");
}
function tp({ direction: e, style: t, ...n }) {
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
var Wc = {
  root: "m_e2f5cd4e",
  controls: "m_95e17d22",
  control: "m_80b4b171"
};
const Gj = /^(0\.0*|-0(\.0*)?)$/, np = /^-?0\d+(\.\d+)?\.?$/, Yj = /\.\d*0$/, Lg = /^-?\d+\.$/;
function Kc(e) {
  return typeof e == "string" && e !== "" && !Number.isNaN(Number(e));
}
function mc(e) {
  return typeof e == "bigint";
}
function gc(e) {
  return typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : e === "" || Kc(e) && Number(e) < Number.MAX_SAFE_INTEGER;
}
function $g(e, t) {
  return e === "" || e === "-" || !t && e.startsWith("-") ? !1 : /^-?\d+$/.test(e);
}
function vc(e, t) {
  return typeof e == "bigint" ? !0 : e === "" || $g(e, t);
}
function $s(e) {
  if (!/^-?\d+$/.test(e)) return null;
  try {
    return BigInt(e);
  } catch {
    return null;
  }
}
function _a(e) {
  if (typeof e == "bigint") return e;
  if (typeof e == "number" && Number.isFinite(e) && Number.isInteger(e)) return BigInt(e);
}
function ai(e, t, n) {
  return t !== void 0 && e < t ? t : n !== void 0 && e > n ? n : e;
}
function Xj(e) {
  return e.toString().replace(".", "").length;
}
function Jj(e, t) {
  return (typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : !Number.isNaN(Number(e))) && !Number.isNaN(e) && Xj(t) < 14 && t !== "";
}
function Zj(e, t, n) {
  return e === void 0 ? !0 : (t === void 0 || e >= t) && (n === void 0 || e <= n);
}
const yc = {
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
}, Dg = Ke((e, { size: t }) => ({ controls: { "--ni-chevron-size": Ze(t, "ni-chevron-size") } }));
function op(e, t) {
  return t ? `${e}.` : e;
}
function Qj(e, t) {
  const n = Lg.test(e), o = t.trim ? e.replace(/^0+(?=\d)/, "") : e, r = parseFloat(o);
  if (Number.isNaN(r)) return o;
  if (!t.clamp) return t.trim ? op(r, n) : e;
  const s = r > Number.MAX_SAFE_INTEGER && t.max !== void 0 ? t.max : wo(r, t.min, t.max);
  return !t.trim && s === r ? e : op(s, n);
}
function ek(e, t) {
  if (e === "" || e === "-") return e;
  const n = $s(e);
  return n === null ? e : t.clampBehavior === "blur" ? ai(n, t.min, t.max) : n;
}
const Kr = Ao((e) => {
  const t = le([
    "Input",
    "InputWrapper",
    "NumberInput"
  ], yc, e), { className: n, classNames: o, styles: r, unstyled: s, vars: a, onChange: i, onValueChange: c, value: d, defaultValue: p, max: f, min: h, step: m, hideControls: g, rightSection: b, isAllowed: w, clampBehavior: x, onBlur: C, allowDecimal: S, decimalScale: k, onKeyDown: N, onKeyDownCapture: A, handlersRef: D, startValue: M, disabled: L, rightSectionPointerEvents: I, allowNegative: V, readOnly: O, size: _, rightSectionWidth: F, stepHoldInterval: q, stepHoldDelay: z, allowLeadingZeros: P, withKeyboardEvents: E, trimLeadingZeroesOnBlur: T, allowedDecimalSeparators: $, selectAllOnFocus: H, onMinReached: R, onMaxReached: B, onFocus: X, attributes: Q, ref: re, ...ce } = t, fe = V ?? !0, Ee = P ?? !0, oe = _e({
    name: "NumberInput",
    classes: Wc,
    props: t,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: Q,
    vars: a,
    varsResolver: Dg
  }), { resolvedClassNames: G, resolvedStyles: ie } = ml({
    classNames: o,
    styles: r,
    props: t
  }), me = v.useRef(mc(d) || mc(p) ? "bigint" : "number");
  mc(d) ? me.current = "bigint" : typeof d == "number" && (me.current = "number");
  const ve = me.current === "bigint", [te, K] = kt({
    value: d,
    defaultValue: p,
    finalValue: "",
    onChange: i
  }), U = z !== void 0 && q !== void 0, Y = v.useRef(null), se = v.useRef(null), Pe = v.useRef(0), Oe = typeof h == "number" ? h : void 0, xe = typeof f == "number" ? f : void 0, ke = typeof m == "number" ? m : yc.step, lt = typeof M == "number" ? M : yc.startValue, Be = _a(h), je = _a(f), Nt = _a(m) ?? BigInt(1), ze = _a(M) ?? BigInt(0), et = (ee) => !$g(ee, fe) || Ee && np.test(ee) ? ee : $s(ee) ?? ee, Cn = (ee) => {
    const de = Number(ee);
    return Number.isSafeInteger(de) ? de : void 0;
  }, Ft = (ee, de) => {
    de.source === "event" && K(ve ? et(ee.value) : Jj(ee.floatValue, ee.value) && !Gj.test(ee.value) && !(Ee && np.test(ee.value)) && !Yj.test(ee.value) && !Lg.test(ee.value) ? ee.floatValue : ee.value), c?.(ee, de);
  }, fn = (ee) => {
    const de = String(ee).match(/(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/);
    return de ? Math.max(0, (de[1] ? de[1].length : 0) - (de[2] ? +de[2] : 0)) : 0;
  }, _t = (ee) => {
    Y.current && typeof ee < "u" && Y.current.setSelectionRange(ee, ee);
  }, io = v.useRef(Oc);
  io.current = () => {
    if (ve) {
      if (!vc(te, fe)) return;
      let Xe;
      const Ue = te;
      if (typeof Ue == "bigint") {
        const Ye = Ue + Nt;
        je !== void 0 && Ye > je && B?.(), Xe = je !== void 0 && Ye > je ? je : Ye;
      } else if (typeof Ue == "string" && Ue !== "") {
        const Ye = $s(Ue);
        if (Ye === null) return;
        const Bt = Ye + Nt;
        je !== void 0 && Bt > je && B?.(), Xe = je !== void 0 && Bt > je ? je : Bt;
      } else Xe = ai(ze, Be, je);
      const Te = Xe.toString();
      K(Xe), c?.({
        floatValue: Cn(Xe),
        formattedValue: Te,
        value: Te
      }, { source: "increment" }), setTimeout(() => _t(Y.current?.value.length), 0);
      return;
    }
    if (!gc(te)) return;
    let ee;
    const de = fn(te), vt = fn(ke), en = Math.max(de, vt), $e = 10 ** en;
    if (!Kc(te) && (typeof te != "number" || Number.isNaN(te))) ee = wo(lt, Oe, xe);
    else if (xe !== void 0) {
      const Xe = (Math.round(Number(te) * $e) + Math.round(ke * $e)) / $e;
      Xe > xe && B?.(), ee = Xe <= xe ? Xe : xe;
    } else ee = (Math.round(Number(te) * $e) + Math.round(ke * $e)) / $e;
    const qe = ee.toFixed(en);
    K(parseFloat(qe)), c?.({
      floatValue: parseFloat(qe),
      formattedValue: qe,
      value: qe
    }, { source: "increment" }), setTimeout(() => _t(Y.current?.value.length), 0);
  };
  const lo = v.useRef(Oc);
  lo.current = () => {
    if (ve) {
      if (!vc(te, fe)) return;
      let Ue;
      const Te = Be !== void 0 ? Be : fe ? void 0 : BigInt(0), Ye = te;
      if (typeof Ye == "bigint") {
        const pn = Ye - Nt;
        Te !== void 0 && pn < Te && R?.(), Ue = Te !== void 0 && pn < Te ? Te : pn;
      } else if (typeof Ye == "string" && Ye !== "") {
        const pn = $s(Ye);
        if (pn === null) return;
        const wr = pn - Nt;
        Te !== void 0 && wr < Te && R?.(), Ue = Te !== void 0 && wr < Te ? Te : wr;
      } else Ue = ai(ze, Te, je);
      const Bt = Ue.toString();
      K(Ue), c?.({
        floatValue: Cn(Ue),
        formattedValue: Bt,
        value: Bt
      }, { source: "decrement" }), setTimeout(() => _t(Y.current?.value.length), 0);
      return;
    }
    if (!gc(te)) return;
    let ee;
    const de = Oe !== void 0 ? Oe : fe ? Number.MIN_SAFE_INTEGER : 0, vt = fn(te), en = fn(ke), $e = Math.max(vt, en), qe = 10 ** $e;
    if (!Kc(te) && typeof te != "number" || Number.isNaN(te)) ee = wo(lt, de, xe);
    else {
      const Ue = (Math.round(Number(te) * qe) - Math.round(ke * qe)) / qe;
      de !== void 0 && Ue < de && R?.(), ee = de !== void 0 && Ue < de ? de : Ue;
    }
    const Xe = ee.toFixed($e);
    K(parseFloat(Xe)), c?.({
      floatValue: parseFloat(Xe),
      formattedValue: Xe,
      value: Xe
    }, { source: "decrement" }), setTimeout(() => _t(Y.current?.value.length), 0);
  };
  const ct = (ee) => {
    const de = ee.clipboardData.getData("text"), vt = ce.decimalSeparator || ".", en = ce.thousandSeparator === !0 ? "," : ce.thousandSeparator === !1 ? void 0 : ce.thousandSeparator, $e = Kj(de, {
      decimalSeparator: vt,
      thousandSeparator: en,
      allowedDecimalSeparators: $ || [".", ","],
      thousandsGroupStyle: ce.thousandsGroupStyle
    });
    if ($e !== de) {
      ee.preventDefault();
      const qe = Y.current;
      if (qe) {
        const Xe = qe.selectionStart ?? 0, Ue = qe.selectionEnd ?? 0, Te = qe.value, Ye = Te.substring(0, Xe) + $e + Te.substring(Ue);
        Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set?.call(qe, Ye), qe.dispatchEvent(new Event("change", { bubbles: !0 }));
        const Bt = Xe + $e.length;
        setTimeout(() => _t(Uj(Ye, Bt, qe.value, vt)), 0);
      }
    }
    ce.onPaste?.(ee);
  }, Qt = (ee) => {
    N?.(ee), !(O || !E) && (ee.key === "ArrowUp" && (ee.preventDefault(), io.current?.()), ee.key === "ArrowDown" && (ee.preventDefault(), lo.current?.()));
  }, Do = (ee) => {
    if (A?.(ee), ee.key === "Backspace") {
      const de = Y.current;
      de && de.selectionStart === 0 && de.selectionStart === de.selectionEnd && (ee.preventDefault(), window.setTimeout(() => _t(0), 0));
    }
  }, br = (ee) => {
    H && window.setTimeout(() => Y.current?.select(), 0), X?.(ee);
  }, Oo = (ee) => {
    let de = te;
    ve ? (x === "blur" && typeof de == "bigint" && (de = ai(de, Be, je)), T && typeof de == "string" && (de = ek(de, {
      min: Be,
      max: je,
      clampBehavior: x
    }))) : typeof de == "number" ? x === "blur" && (de = wo(de, Oe, xe)) : typeof de == "string" && (de = Qj(de, {
      min: Oe,
      max: xe,
      trim: !!T && fn(de) < 15,
      clamp: x === "blur"
    })), te !== de && K(de), C?.(ee);
  };
  kh(D, {
    increment: io.current,
    decrement: lo.current
  });
  const Dn = (ee) => {
    ee ? io.current?.() : lo.current?.(), Pe.current += 1;
  }, W = (ee) => {
    if (Dn(ee), U) {
      const de = typeof q == "number" ? q : q(Pe.current);
      se.current = window.setTimeout(() => W(ee), de);
    }
  }, we = (ee, de) => {
    ee.preventDefault(), Y.current?.focus(), Dn(de), U && (se.current = window.setTimeout(() => W(de), z));
  }, Fe = () => {
    se.current && window.clearTimeout(se.current), se.current = null, Pe.current = 0;
  }, On = /* @__PURE__ */ l.jsxs("div", {
    ...oe("controls"),
    children: [/* @__PURE__ */ l.jsx(Mn, {
      ...oe("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: L || typeof te == "number" && xe !== void 0 && te >= xe || typeof te == "bigint" && je !== void 0 && te >= je,
      mod: { direction: "up" },
      onMouseDown: (ee) => ee.preventDefault(),
      onPointerDown: (ee) => {
        we(ee, !0);
      },
      onPointerUp: Fe,
      onPointerLeave: Fe,
      children: /* @__PURE__ */ l.jsx(tp, { direction: "up" })
    }), /* @__PURE__ */ l.jsx(Mn, {
      ...oe("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: L || typeof te == "number" && Oe !== void 0 && te <= Oe || typeof te == "bigint" && Be !== void 0 && te <= Be,
      mod: { direction: "down" },
      onMouseDown: (ee) => ee.preventDefault(),
      onPointerDown: (ee) => {
        we(ee, !1);
      },
      onPointerUp: Fe,
      onPointerLeave: Fe,
      children: /* @__PURE__ */ l.jsx(tp, { direction: "down" })
    })]
  });
  return /* @__PURE__ */ l.jsx(Jt, {
    component: qj,
    allowNegative: V,
    className: Jn(Wc.root, n),
    size: _,
    ...ce,
    inputMode: ve ? "numeric" : "decimal",
    readOnly: O,
    disabled: L,
    value: typeof te == "bigint" ? te.toString() : te,
    getInputRef: it(re, Y),
    onValueChange: Ft,
    rightSection: g || O || !(ve ? vc(te, fe) : gc(te)) ? b : b || On,
    classNames: G,
    styles: ie,
    unstyled: s,
    __staticSelector: "NumberInput",
    decimalScale: ve ? 0 : S ? k : 0,
    onPaste: ct,
    onFocus: br,
    onKeyDown: Qt,
    onKeyDownCapture: Do,
    rightSectionPointerEvents: I ?? (L ? "none" : void 0),
    rightSectionWidth: F ?? `var(--ni-right-section-width-${_ || "sm"})`,
    allowLeadingZeros: P,
    allowedDecimalSeparators: $,
    onBlur: Oo,
    attributes: Q,
    isAllowed: (ee) => {
      if (!(!w || w(ee))) return !1;
      if (x !== "strict") return !0;
      if (!ve) return Zj(ee.floatValue, Oe, xe);
      if (ee.value === "" || ee.value === "-") return !0;
      const de = $s(ee.value);
      return de === null ? !0 : (Be === void 0 || de >= Be) && (je === void 0 || de <= je);
    }
  });
});
Kr.classes = {
  ...Jt.classes,
  ...Wc
};
Kr.varsResolver = Dg;
Kr.displayName = "@mantine/core/NumberInput";
const Su = v.createContext(null), ju = Ao(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, name: i, readOnly: c, disabled: d, ...p } = le("RadioGroup", null, e), f = cn(i), [h, m] = kt({
    value: t,
    defaultValue: n,
    finalValue: "",
    onChange: o
  }), g = (b) => !c && m(typeof b == "string" ? b : b.currentTarget.value);
  return /* @__PURE__ */ l.jsx(Su, {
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
      ...p,
      labelElement: "div",
      __staticSelector: "RadioGroup",
      children: /* @__PURE__ */ l.jsx(eg, {
        role: "radiogroup",
        children: a
      })
    })
  });
}));
ju.classes = rn.Wrapper.classes;
ju.displayName = "@mantine/core/RadioGroup";
var Og = { card: "m_9dc8ae12" };
const zg = v.createContext(null), tk = { withBorder: !0 }, Fg = Ke((e, { radius: t }) => ({ card: { "--card-radius": zt(t) } })), $l = be((e) => {
  const t = le("RadioCard", tk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: c, mod: d, withBorder: p, value: f, onClick: h, name: m, onKeyDown: g, attributes: b, ...w } = t, x = _e({
    name: "RadioCard",
    classes: Og,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: i,
    varsResolver: Fg,
    rootSelector: "card"
  }), { dir: C } = sl(), S = v.use(Su), k = typeof c == "boolean" ? c : S?.value === f || !1, N = m || S?.name, A = (D) => {
    if (g?.(D), !!N && [
      "ArrowDown",
      "ArrowUp",
      "ArrowLeft",
      "ArrowRight"
    ].includes(D.nativeEvent.code)) {
      D.preventDefault();
      const M = Array.from(document.querySelectorAll(`[role="radio"][name="${N}"]`)), L = M.findIndex((O) => O === D.target), I = L + 1 >= M.length ? 0 : L + 1, V = L - 1 < 0 ? M.length - 1 : L - 1;
      D.nativeEvent.code === "ArrowDown" && (M[I].focus(), M[I].click()), D.nativeEvent.code === "ArrowUp" && (M[V].focus(), M[V].click()), D.nativeEvent.code === "ArrowLeft" && (M[C === "ltr" ? V : I].focus(), M[C === "ltr" ? V : I].click()), D.nativeEvent.code === "ArrowRight" && (M[C === "ltr" ? I : V].focus(), M[C === "ltr" ? I : V].click());
    }
  };
  return /* @__PURE__ */ l.jsx(zg, {
    value: { checked: k },
    children: /* @__PURE__ */ l.jsx(Mn, {
      mod: [{
        "with-border": p,
        checked: k
      }, d],
      ...x("card"),
      ...w,
      role: "radio",
      "aria-checked": k,
      name: N,
      onClick: (D) => {
        h?.(D), S?.onChange(f || "");
      },
      onKeyDown: A
    })
  });
});
$l.displayName = "@mantine/core/RadioCard";
$l.classes = Og;
$l.varsResolver = Fg;
var _g = {
  indicator: "m_717d7ff6",
  icon: "m_3e4da632",
  "indicator--outline": "m_2980836c"
};
const nk = { icon: Ch }, Bg = Ke((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = hl({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--radio-size": Ze(o, "radio-size"),
    "--radio-radius": t === void 0 ? void 0 : zt(t),
    "--radio-color": s === "outline" ? c : bt(n, e),
    "--radio-icon-size": typeof o == "number" ? `calc(${Ze(o, "radio-size")} * 0.4)` : Ze(o, "radio-icon-size"),
    "--radio-icon-color": r ? bt(r, e) : ga(a, e) ? ps({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), Dl = be((e) => {
  const t = le("RadioIndicator", nk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: c, radius: d, color: p, iconColor: f, autoContrast: h, checked: m, mod: g, variant: b, disabled: w, attributes: x, ...C } = t, S = _e({
    name: "RadioIndicator",
    classes: _g,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: x,
    vars: i,
    varsResolver: Bg,
    rootSelector: "indicator"
  }), k = v.use(zg), N = typeof m == "boolean" ? m : k?.checked || !1;
  return /* @__PURE__ */ l.jsx(ae, {
    ...S("indicator", { variant: b }),
    variant: b,
    mod: [{
      checked: N,
      disabled: w
    }, g],
    ...C,
    children: /* @__PURE__ */ l.jsx(c, { ...S("icon") })
  });
});
Dl.displayName = "@mantine/core/RadioIndicator";
Dl.classes = _g;
Dl.varsResolver = Bg;
var Vg = {
  root: "m_f3f1af94",
  inner: "m_89c4f5e4",
  icon: "m_f3ed6b2b",
  radio: "m_8a3dbb89",
  "radio--outline": "m_1bfe9d39"
};
const ok = {
  labelPosition: "right",
  withErrorStyles: !0
}, Hg = Ke((e, { size: t, radius: n, color: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = hl({
    color: o || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--radio-size": Ze(t, "radio-size"),
    "--radio-radius": n === void 0 ? void 0 : zt(n),
    "--radio-color": s === "outline" ? c : bt(o, e),
    "--radio-icon-color": r ? bt(r, e) : ga(a, e) ? ps({
      color: o,
      theme: e,
      autoContrast: a
    }) : void 0,
    "--radio-icon-size": Ze(t, "radio-icon-size")
  } };
}), Mo = be((e) => {
  const t = le("Radio", ok, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, id: c, size: d, label: p, labelPosition: f, description: h, error: m, radius: g, color: b, variant: w, disabled: x, wrapperProps: C, icon: S = Ch, rootRef: k, iconColor: N, onChange: A, mod: D, attributes: M, withErrorStyles: L, checked: I, ...V } = t, O = _e({
    name: "Radio",
    classes: Vg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: M,
    vars: i,
    varsResolver: Hg
  }), _ = v.use(Su), F = _?.size ?? d, q = t.size ? d : F, { styleProps: z, rest: P } = tm(V), E = cn(c), T = [
    h ? `${E}-description` : void 0,
    m && typeof m != "boolean" ? `${E}-error` : void 0,
    P["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, $ = _ ? _.value === P.value : void 0, H = {
    checked: $ ?? I,
    name: P.name ?? _?.name,
    onChange: (R) => {
      _?.onChange(R), A?.(R);
    },
    disabled: _?.disabled ?? x
  };
  return /* @__PURE__ */ l.jsx(gu, {
    ...O("root"),
    __staticSelector: "Radio",
    __stylesApiProps: t,
    id: E,
    size: q,
    labelPosition: f,
    label: p,
    description: h,
    error: m,
    disabled: H.disabled,
    classNames: n,
    styles: s,
    unstyled: a,
    "data-checked": ($ ?? I) || void 0,
    variant: w,
    ref: k,
    mod: D,
    attributes: M,
    ...z,
    ...C,
    children: /* @__PURE__ */ l.jsxs(ae, {
      ...O("inner"),
      mod: { "label-position": f },
      children: [/* @__PURE__ */ l.jsx(ae, {
        ...O("radio", {
          focusable: !0,
          variant: w
        }),
        ...P,
        ...H,
        component: "input",
        mod: {
          error: !!m,
          "with-error-styles": L
        },
        id: E,
        type: "radio",
        "aria-describedby": T
      }), /* @__PURE__ */ l.jsx(S, {
        ...O("icon"),
        "aria-hidden": !0
      })]
    })
  });
});
Mo.classes = Vg;
Mo.varsResolver = Hg;
Mo.displayName = "@mantine/core/Radio";
Mo.Group = ju;
Mo.Card = $l;
Mo.Indicator = Dl;
function rk({ offset: e, position: t, defaultOpened: n }) {
  const [o, r] = v.useState(n), s = v.useRef(null), { x: a, y: i, elements: c, refs: d, update: p, placement: f } = Eh({
    placement: t,
    middleware: [Nh({
      crossAxis: !0,
      padding: 5,
      rootBoundary: "document"
    })]
  }), h = f.includes("right") ? e : t.includes("left") ? e * -1 : 0, m = f.includes("bottom") ? e : t.includes("top") ? e * -1 : 0, g = v.useCallback(({ clientX: b, clientY: w }) => {
    !Number.isFinite(b) || !Number.isFinite(w) || d.setPositionReference({ getBoundingClientRect() {
      return {
        width: 0,
        height: 0,
        x: b,
        y: w,
        left: b + h,
        top: w + m,
        right: b,
        bottom: w
      };
    } });
  }, [c.reference]);
  return v.useEffect(() => {
    if (d.floating.current) {
      const b = s.current;
      b.addEventListener("mousemove", g);
      const w = Xb(d.floating.current);
      return w.forEach((x) => {
        x.addEventListener("scroll", p);
      }), () => {
        b.removeEventListener("mousemove", g), w.forEach((x) => {
          x.removeEventListener("scroll", p);
        });
      };
    }
  }, [
    c.reference,
    d.floating.current,
    p,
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
var Ol = {
  tooltip: "m_1b3c8819",
  arrow: "m_f898399f"
};
const sk = {
  refProp: "ref",
  withinPortal: !0,
  offset: 10,
  position: "right",
  zIndex: ir("popover")
}, qg = Ke((e, { radius: t, color: n }) => ({ tooltip: {
  "--tooltip-radius": t === void 0 ? void 0 : zt(t),
  "--tooltip-bg": n ? bt(n, e) : void 0,
  "--tooltip-color": n ? "var(--mantine-color-white)" : void 0
} })), zl = be((e) => {
  const t = le("TooltipFloating", sk, e), { children: n, refProp: o, withinPortal: r, style: s, className: a, classNames: i, styles: c, unstyled: d, radius: p, color: f, label: h, offset: m, position: g, multiline: b, zIndex: w, disabled: x, defaultOpened: C, variant: S, vars: k, portalProps: N, attributes: A, ref: D, ...M } = t, L = ur(), I = _e({
    name: "TooltipFloating",
    props: t,
    classes: Ol,
    className: a,
    style: s,
    classNames: i,
    styles: c,
    unstyled: d,
    attributes: A,
    rootSelector: "tooltip",
    vars: k,
    varsResolver: qg
  }), { handleMouseMove: V, x: O, y: _, opened: F, boundaryRef: q, floating: z, setOpened: P } = rk({
    offset: m,
    position: g,
    defaultOpened: C
  }), E = al(n);
  if (!E) throw new Error("[@mantine/core] Tooltip.Floating component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const T = it(q, $d(E), D), $ = E.props, H = (B) => {
    $.onMouseEnter?.(B), V(B), P(!0);
  }, R = (B) => {
    $.onMouseLeave?.(B), P(!1);
  };
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(bi, {
    ...N,
    withinPortal: r,
    children: /* @__PURE__ */ l.jsx(ae, {
      ...M,
      ...I("tooltip", { style: {
        ...Ii(s, L),
        zIndex: w,
        display: !x && F ? "block" : "none",
        top: Number.isFinite(_) ? Math.round(_) : "",
        left: Number.isFinite(O) ? Math.round(O) : ""
      } }),
      variant: S,
      ref: z,
      mod: { multiline: b },
      children: h
    })
  }), v.cloneElement(E, {
    ...$,
    [o]: T,
    onMouseEnter: H,
    onMouseLeave: R
  })] });
});
zl.classes = Ol;
zl.varsResolver = qg;
zl.displayName = "@mantine/core/TooltipFloating";
const Ug = v.createContext({ withinGroup: !1 }), ak = {
  openDelay: 0,
  closeDelay: 0
};
function ku(e) {
  const { openDelay: t, closeDelay: n, children: o } = le("TooltipGroup", ak, e);
  return /* @__PURE__ */ l.jsx(Ug, {
    value: { withinGroup: !0 },
    children: /* @__PURE__ */ l.jsx(Jb, {
      delay: {
        open: t,
        close: n
      },
      children: o
    })
  });
}
ku.displayName = "@mantine/core/TooltipGroup";
ku.extend = (e) => e;
function ik(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function lk(e) {
  const t = ik(e.middlewares), n = [sw(e.offset)];
  return t.shift && n.push(Nh(typeof t.shift == "boolean" ? { padding: 8 } : {
    padding: 8,
    ...t.shift
  })), t.flip && n.push(typeof t.flip == "boolean" ? gf() : gf(t.flip)), n.push(aw({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), t.inline ? n.push(typeof t.inline == "boolean" ? ic() : ic(t.inline)) : e.inline && n.push(ic()), n;
}
function ck(e) {
  const [t, n] = v.useState(e.defaultOpened), o = typeof e.opened == "boolean" ? e.opened : t, r = v.use(Ug).withinGroup, s = cn(), a = v.useCallback((N) => {
    n(N), N && w(s);
  }, [s]), { x: i, y: c, context: d, refs: p, placement: f, middlewareData: { arrow: { x: h, y: m } = {} } } = Eh({
    strategy: e.strategy,
    placement: e.position,
    open: o,
    onOpenChange: a,
    middleware: lk(e),
    whileElementsMounted: iw
  }), { delay: g, currentId: b, setCurrentId: w } = Zb(d, { id: s }), { getReferenceProps: x, getFloatingProps: C } = Qb([
    ew(d, {
      enabled: e.events?.hover,
      delay: r ? g : {
        open: e.openDelay,
        close: e.closeDelay
      },
      mouseOnly: !e.events?.touch,
      handleClose: e.interactive ? tw() : null
    }),
    nw(d, {
      enabled: e.events?.focus,
      visibleOnly: !0
    }),
    ow(d, { role: "tooltip" }),
    rw(d, { enabled: typeof e.opened > "u" })
  ]), S = v.useRef(f);
  fl(() => {
    S.current !== f && (S.current = f, e.onPositionChange?.(f));
  }, [f]);
  const k = o && b && b !== s;
  return {
    x: i,
    y: c,
    arrowX: h,
    arrowY: m,
    reference: p.setReference,
    floating: p.setFloating,
    getFloatingProps: C,
    getReferenceProps: x,
    isGroupPhase: k,
    opened: o,
    placement: f
  };
}
const dk = {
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
}, Wg = Ke((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
  const s = e.variantColorResolver({
    theme: e,
    color: n || e.primaryColor,
    autoContrast: r,
    variant: o || "filled"
  });
  return { tooltip: {
    "--tooltip-radius": t === void 0 ? void 0 : zt(t),
    "--tooltip-bg": n ? s.background : void 0,
    "--tooltip-color": n ? s.color : void 0
  } };
}), pr = be((e) => {
  const t = le("Tooltip", dk, e), { children: n, position: o, refProp: r, label: s, openDelay: a, closeDelay: i, onPositionChange: c, opened: d, defaultOpened: p, withinPortal: f, radius: h, color: m, classNames: g, styles: b, unstyled: w, style: x, className: C, withArrow: S, arrowSize: k, arrowOffset: N, arrowRadius: A, arrowPosition: D, offset: M, transitionProps: L, multiline: I, events: V, interactive: O, zIndex: _, disabled: F, onClick: q, onMouseEnter: z, onMouseLeave: P, inline: E, variant: T, keepMounted: $, vars: H, portalProps: R, mod: B, floatingStrategy: X, middlewares: Q, autoContrast: re, attributes: ce, target: fe, ref: Ee, ...oe } = t, { dir: G } = sl(), ie = v.useRef(null), me = ck({
    position: lw(G, o),
    closeDelay: i,
    openDelay: a,
    onPositionChange: c,
    opened: d,
    defaultOpened: p,
    events: V,
    interactive: O,
    arrowRef: ie,
    arrowOffset: N,
    offset: typeof M == "number" ? M + (S ? k / 2 : 0) : M,
    inline: E,
    strategy: X,
    middlewares: Q
  });
  v.useEffect(() => {
    const xe = fe instanceof HTMLElement ? fe : typeof fe == "string" ? document.querySelector(fe) : fe?.current || null;
    xe && me.reference(xe);
  }, [fe, me]);
  const ve = _e({
    name: "Tooltip",
    props: t,
    classes: Ol,
    className: C,
    style: x,
    classNames: g,
    styles: b,
    unstyled: w,
    attributes: ce,
    rootSelector: "tooltip",
    vars: H,
    varsResolver: Wg
  }), te = al(n);
  if (!fe && !te) throw new Error("[@mantine/core] Tooltip component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const K = ve("tooltip"), U = O && !F && !!me.opened, Y = D === "merge" && S ? cw({
    position: me.placement,
    dir: G
  }) : void 0;
  if (fe) {
    const xe = Lf(L, {
      duration: 100,
      transition: "fade"
    });
    return /* @__PURE__ */ l.jsx(l.Fragment, { children: /* @__PURE__ */ l.jsx(bi, {
      ...R,
      withinPortal: f,
      children: /* @__PURE__ */ l.jsx(Ei, {
        ...xe,
        keepMounted: $,
        mounted: !F && !!me.opened,
        duration: me.isGroupPhase ? 10 : xe.duration,
        children: (ke) => /* @__PURE__ */ l.jsxs(ae, {
          ...oe,
          "data-fixed": X === "fixed" || void 0,
          variant: T,
          mod: [{
            multiline: I,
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
          children: [s, /* @__PURE__ */ l.jsx(vf, {
            ref: ie,
            arrowX: me.arrowX,
            arrowY: me.arrowY,
            visible: S,
            position: me.placement,
            arrowSize: k,
            arrowOffset: N,
            arrowRadius: A,
            arrowPosition: D,
            ...ve("arrow")
          })]
        })
      })
    }) });
  }
  const se = te.props, Pe = it(me.reference, $d(te), Ee), Oe = Lf(L, {
    duration: 100,
    transition: "fade"
  });
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(bi, {
    ...R,
    withinPortal: f,
    children: /* @__PURE__ */ l.jsx(Ei, {
      ...Oe,
      keepMounted: $,
      mounted: !F && !!me.opened,
      duration: me.isGroupPhase ? 10 : Oe.duration,
      children: (xe) => /* @__PURE__ */ l.jsxs(ae, {
        ...oe,
        "data-fixed": X === "fixed" || void 0,
        variant: T,
        mod: [{
          multiline: I,
          interactive: U
        }, B],
        ...me.getFloatingProps({
          ref: me.floating,
          className: ve("tooltip").className,
          style: {
            ...ve("tooltip").style,
            ...xe,
            ...Y,
            zIndex: _,
            top: me.y ?? 0,
            left: me.x ?? 0
          }
        }),
        children: [s, /* @__PURE__ */ l.jsx(vf, {
          ref: ie,
          arrowX: me.arrowX,
          arrowY: me.arrowY,
          visible: S,
          position: me.placement,
          arrowSize: k,
          arrowOffset: N,
          arrowRadius: A,
          arrowPosition: D,
          ...ve("arrow")
        })]
      })
    })
  }), v.cloneElement(te, me.getReferenceProps({
    onClick: q,
    onMouseEnter: z,
    onMouseLeave: P,
    onMouseMove: t.onMouseMove,
    onPointerDown: t.onPointerDown,
    onPointerEnter: t.onPointerEnter,
    ...se,
    className: Jn(C, se.className),
    [r]: Pe
  }))] });
});
pr.classes = Ol;
pr.varsResolver = Wg;
pr.displayName = "@mantine/core/Tooltip";
pr.Floating = zl;
pr.Group = ku;
var Kg = {
  root: "m_cf365364",
  indicator: "m_9e182ccd",
  label: "m_1738fcb2",
  input: "m_1714d588",
  control: "m_69686b9b",
  innerLabel: "m_78882f40"
};
const uk = { withItemsBorders: !0 }, Gg = Ke((e, { radius: t, color: n, transitionDuration: o, size: r, transitionTimingFunction: s }) => ({ root: {
  "--sc-radius": t === void 0 ? void 0 : zt(t),
  "--sc-color": n ? bt(n, e) : void 0,
  "--sc-shadow": n ? void 0 : "var(--mantine-shadow-xs)",
  "--sc-transition-duration": o === void 0 ? void 0 : `${o}ms`,
  "--sc-transition-timing-function": s,
  "--sc-padding": Ze(r, "sc-padding"),
  "--sc-font-size": Ni(r)
} })), Io = Ao((e) => {
  const t = le("SegmentedControl", uk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: c, value: d, defaultValue: p, onChange: f, size: h, name: m, disabled: g, readOnly: b, fullWidth: w, orientation: x, radius: C, color: S, transitionDuration: k, transitionTimingFunction: N, variant: A, autoContrast: D, withItemsBorders: M, mod: L, attributes: I, ref: V, ...O } = t, _ = _e({
    name: "SegmentedControl",
    props: t,
    classes: Kg,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: I,
    vars: i,
    varsResolver: Gg
  }), F = ur(), q = c.map((oe) => S0(oe) ? {
    label: `${oe}`,
    value: oe
  } : oe), z = v0(), [P, E] = v.useState(Tf()), [T, $] = v.useState(null), [H, R] = v.useState({}), B = (oe, G) => {
    oe === null || H[G] === oe || (H[G] = oe, R({ ...H }));
  }, [X, Q] = kt({
    value: d,
    defaultValue: p,
    finalValue: Array.isArray(c) ? q.find((oe) => !oe.disabled)?.value ?? c[0]?.value ?? null : null,
    onChange: f
  }), re = cn(m), ce = q.map((oe) => `${oe.value}`), fe = q.map((oe) => /* @__PURE__ */ v.createElement(ae, {
    ..._("control"),
    mod: {
      active: X === oe.value,
      orientation: x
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
    onChange: () => !b && Q(oe.value),
    "data-focus-ring": F.focusRing,
    key: `${oe.value}-input`
  }), /* @__PURE__ */ v.createElement(ae, {
    component: "label",
    ..._("label"),
    mod: {
      active: X === oe.value && !(g || oe.disabled),
      disabled: g || oe.disabled,
      "read-only": b
    },
    htmlFor: `${re}-${oe.value}`,
    ref: (G) => B(G, `${oe.value}`),
    __vars: { "--sc-label-color": S !== void 0 ? ps({
      color: S,
      theme: F,
      autoContrast: D
    }) : void 0 },
    key: `${oe.value}-label`
  }, /* @__PURE__ */ l.jsx("span", {
    ..._("innerLabel"),
    children: oe.label
  })))), Ee = it(V, $);
  return If(() => {
    E(Tf());
  }, [c.length]), If(() => {
    R((oe) => {
      const G = {};
      return ce.forEach((ie) => {
        ie in oe && (G[ie] = oe[ie]);
      }), Object.keys(G).length === Object.keys(oe).length ? oe : G;
    });
  }, [ce]), c.length === 0 ? null : /* @__PURE__ */ l.jsxs(ae, {
    ..._("root"),
    variant: A,
    size: h,
    ref: Ee,
    mod: [{
      "full-width": w,
      orientation: x,
      initialized: z,
      "with-items-borders": M
    }, L],
    ...O,
    role: "radiogroup",
    "data-disabled": g,
    children: [typeof X < "u" && /* @__PURE__ */ l.jsx(wl, {
      target: H[`${X}`],
      parent: T,
      component: "span",
      transitionDuration: "var(--sc-transition-duration)",
      ..._("indicator")
    }, P), fe]
  });
});
Io.classes = Kg;
Io.varsResolver = Gg;
Io.displayName = "@mantine/core/SegmentedControl";
const fk = {
  size: "sm",
  withCheckIcon: !0,
  allowDeselect: !0,
  checkIconPosition: "left",
  openOnFocus: !0
}, zr = Ao((e) => {
  const t = le([
    "Input",
    "InputWrapper",
    "Select"
  ], fk, e), { classNames: n, styles: o, unstyled: r, vars: s, dropdownOpened: a, defaultDropdownOpened: i, onDropdownClose: c, onDropdownOpen: d, onFocus: p, onBlur: f, onClick: h, onChange: m, data: g, value: b, defaultValue: w, selectFirstOptionOnChange: x, selectFirstOptionOnDropdownOpen: C, onOptionSubmit: S, comboboxProps: k, readOnly: N, disabled: A, filter: D, limit: M, withScrollArea: L, maxDropdownHeight: I, floatingHeight: V, size: O, searchable: _, rightSection: F, checkIconPosition: q, withCheckIcon: z, withAlignedLabels: P, nothingFoundMessage: E, name: T, form: $, searchValue: H, defaultSearchValue: R, onSearchChange: B, allowDeselect: X, error: Q, rightSectionPointerEvents: re, id: ce, clearable: fe, clearSectionMode: Ee, clearButtonProps: oe, hiddenInputProps: G, renderOption: ie, onClear: me, autoComplete: ve, scrollAreaProps: te, __defaultRightSection: K, __clearSection: U, __clearable: Y, chevronColor: se, autoSelectOnBlur: Pe, openOnFocus: Oe, attributes: xe, ...ke } = t, lt = v.useMemo(() => Um(g), [g]), Be = v.useRef({}), je = v.useMemo(() => Wm(lt), [lt]), Nt = cn(ce), [ze, et, Cn] = kt({
    value: b,
    defaultValue: w,
    finalValue: null,
    onChange: m
  }), Ft = ze != null ? `${ze}` in je ? je[`${ze}`] : Be.current[`${ze}`] : void 0, fn = p0(Ft), [_t, io, lo] = kt({
    value: H,
    defaultValue: R,
    finalValue: Ft ? Ft.label : "",
    onChange: B
  }), ct = pu({
    opened: a,
    defaultOpened: i,
    onDropdownOpen: () => {
      d?.(), C ? ct.selectFirstOption() : ct.updateSelectedOptionIndex("active", { scrollIntoView: !0 });
    },
    onDropdownClose: () => {
      c?.(), setTimeout(ct.resetSelectedOption, 0);
    }
  }), Qt = (W) => {
    io(W), ct.resetSelectedOption();
  }, { resolvedClassNames: Do, resolvedStyles: br } = ml({
    props: t,
    styles: o,
    classNames: n
  });
  v.useEffect(() => {
    x && ct.selectFirstOption();
  }, [x, _t]), v.useEffect(() => {
    b === null && Qt(""), b != null && Ft && (fn?.value !== Ft.value || fn?.label !== Ft.label) && Qt(Ft.label);
  }, [b, Ft]), v.useEffect(() => {
    !Cn && !lo && Qt(ze != null ? `${ze}` in je ? je[`${ze}`]?.label : Be.current[`${ze}`]?.label || "" : "");
  }, [je, ze]), v.useEffect(() => {
    ze && `${ze}` in je && (Be.current[`${ze}`] = je[`${ze}`]);
  }, [je, ze]);
  const Oo = /* @__PURE__ */ l.jsx(Re.ClearButton, {
    ...oe,
    onClear: () => {
      et(null, null), Qt(""), me?.();
    }
  }), Dn = fe && ze != null && !A && !N;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsxs(Re, {
    store: ct,
    __staticSelector: "Select",
    classNames: Do,
    styles: br,
    unstyled: r,
    readOnly: N,
    size: O,
    attributes: xe,
    floatingHeight: V,
    keepMounted: Pe,
    onOptionSubmit: (W) => {
      S?.(W);
      const we = X && `${je[W].value}` == `${ze}` ? null : je[W], Fe = we ? we.value : null;
      Fe !== ze && et(Fe, we), !Cn && Qt(Fe != null && we?.label || ""), ct.closeDropdown();
    },
    ...k,
    children: [/* @__PURE__ */ l.jsx(Re.Target, {
      targetType: _ ? "input" : "button",
      autoComplete: ve,
      withExpandedAttribute: !0,
      children: /* @__PURE__ */ l.jsx(Jt, {
        id: Nt,
        __defaultRightSection: /* @__PURE__ */ l.jsx(Re.Chevron, {
          size: O,
          error: Q,
          unstyled: r,
          color: se
        }),
        __clearSection: Oo,
        __clearable: Dn,
        __clearSectionMode: Ee,
        rightSection: F,
        rightSectionPointerEvents: re || "none",
        ...ke,
        size: O,
        __staticSelector: "Select",
        disabled: A,
        readOnly: N || !_,
        value: _t,
        onChange: (W) => {
          if (XS(W)) {
            if (!N) {
              const we = bj(je, W.currentTarget.value);
              we && `${we.value}` != `${ze}` && (et(we.value, we), !Cn && Qt(we.label));
            }
            return;
          }
          Qt(W.currentTarget.value), ct.openDropdown(), x && ct.selectFirstOption();
        },
        onFocus: (W) => {
          Oe && _ && ct.openDropdown(), p?.(W);
        },
        onBlur: (W) => {
          Pe && ct.clickSelectedOption(), ct.closeDropdown();
          const we = ze != null && (`${ze}` in je ? je[`${ze}`] : Be.current[`${ze}`]);
          Qt(we && we.label || ""), f?.(W);
        },
        onClick: (W) => {
          _ ? ct.openDropdown() : ct.toggleDropdown(), h?.(W);
        },
        classNames: Do,
        styles: br,
        unstyled: r,
        pointer: !_,
        error: Q,
        attributes: xe
      })
    }), /* @__PURE__ */ l.jsx(YS, {
      data: lt,
      hidden: N || A,
      filter: D,
      search: _t,
      limit: M,
      hiddenWhenEmpty: !E,
      withScrollArea: L,
      maxDropdownHeight: I,
      filterOptions: !!_ && Ft?.label !== _t,
      value: ze,
      checkIconPosition: q,
      withCheckIcon: z,
      withAlignedLabels: P,
      nothingFoundMessage: E,
      unstyled: r,
      labelId: ke.label ? `${Nt}-label` : void 0,
      "aria-label": ke.label ? void 0 : ke["aria-label"],
      renderOption: ie,
      scrollAreaProps: te
    })]
  }), /* @__PURE__ */ l.jsx(Re.HiddenInput, {
    value: ze,
    name: T,
    form: $,
    disabled: A,
    ...G
  })] });
});
zr.classes = {
  ...Jt.classes,
  ...Re.classes
};
zr.displayName = "@mantine/core/Select";
function Yg(e) {
  if (e !== void 0)
    return typeof e == "number" ? Je(e) : e;
}
function pk({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = ur(), i = t === void 0 ? e : t, c = o !== void 0, d = Xd({
    "--sg-spacing-x": qt(Dr(e)),
    "--sg-spacing-y": qt(Dr(i)),
    "--sg-auto-rows": r,
    ...c ? { "--sg-min-col-width": Yg(o) } : { "--sg-cols": Dr(n)?.toString() }
  }), p = ti(a.breakpoints).reduce((h, m) => (h[m] || (h[m] = {}), typeof e == "object" && e[m] !== void 0 && (h[m]["--sg-spacing-x"] = qt(e[m])), typeof i == "object" && i[m] !== void 0 && (h[m]["--sg-spacing-y"] = qt(i[m])), !c && typeof n == "object" && n[m] !== void 0 && (h[m]["--sg-cols"] = n[m]), h), {}), f = r0(ti(p), a.breakpoints).filter((h) => ti(p[h.value]).length > 0).map((h) => ({
    query: `(min-width: ${a.breakpoints[h.value]})`,
    styles: p[h.value]
  }));
  return /* @__PURE__ */ l.jsx(Yd, {
    styles: d,
    media: f,
    selector: s
  });
}
function bc(e) {
  return typeof e == "object" && e !== null ? ti(e) : [];
}
function hk(e) {
  return e.sort((t, n) => Ci(t) - Ci(n));
}
function mk({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o }) {
  return hk(Array.from(/* @__PURE__ */ new Set([
    ...bc(e),
    ...bc(t),
    ...o !== void 0 ? [] : bc(n)
  ])));
}
function gk({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = t === void 0 ? e : t, i = o !== void 0, c = Xd({
    "--sg-spacing-x": qt(Dr(e)),
    "--sg-spacing-y": qt(Dr(a)),
    "--sg-auto-rows": r,
    ...i ? { "--sg-min-col-width": Yg(o) } : { "--sg-cols": Dr(n)?.toString() }
  }), d = mk({
    spacing: e,
    verticalSpacing: t,
    cols: n,
    minColWidth: o
  }), p = d.reduce((h, m) => (h[m] || (h[m] = {}), typeof e == "object" && e[m] !== void 0 && (h[m]["--sg-spacing-x"] = qt(e[m])), typeof a == "object" && a[m] !== void 0 && (h[m]["--sg-spacing-y"] = qt(a[m])), !i && typeof n == "object" && n[m] !== void 0 && (h[m]["--sg-cols"] = n[m]), h), {}), f = d.map((h) => ({
    query: `simple-grid (min-width: ${h})`,
    styles: p[h]
  }));
  return /* @__PURE__ */ l.jsx(Yd, {
    styles: c,
    container: f,
    selector: s
  });
}
var Xg = {
  container: "m_925c2d2c",
  root: "m_2415a157"
};
const vk = {
  cols: 1,
  spacing: "md",
  type: "media"
}, Un = be((e) => {
  const t = le("SimpleGrid", vk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, cols: c, verticalSpacing: d, spacing: p, type: f, minColWidth: h, autoFlow: m, autoRows: g, attributes: b, ...w } = t, x = _e({
    name: "SimpleGrid",
    classes: Xg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: i
  }), C = em(), S = h !== void 0 ? m || "auto-fill" : void 0;
  return f === "container" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(gk, {
    ...t,
    selector: `.${C}`
  }), /* @__PURE__ */ l.jsx("div", {
    ...x("container"),
    children: /* @__PURE__ */ l.jsx(ae, {
      ...x("root", { className: C }),
      ...w,
      "data-auto-cols": S
    })
  })] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(pk, {
    ...t,
    selector: `.${C}`
  }), /* @__PURE__ */ l.jsx(ae, {
    ...x("root", { className: C }),
    ...w,
    "data-auto-cols": S
  })] });
});
Un.classes = Xg;
Un.displayName = "@mantine/core/SimpleGrid";
const [yk, bk] = ro("Table component was not found in the tree");
var Sa = {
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
function wk(e, t) {
  if (!t) return;
  const n = {};
  return t.columnBorder && e.withColumnBorders && (n["data-with-column-border"] = !0), t.rowBorder && e.withRowBorders && (n["data-with-row-border"] = !0), t.striped && e.striped && (n["data-striped"] = e.striped), t.highlightOnHover && e.highlightOnHover && (n["data-hover"] = !0), t.captionSide && e.captionSide && (n["data-side"] = e.captionSide), t.stickyHeader && e.stickyHeader && (n["data-sticky"] = !0), n;
}
function hr(e, t) {
  const n = `Table${e.charAt(0).toUpperCase()}${e.slice(1)}`, o = be((r) => {
    const s = le(n, {}, r), { classNames: a, className: i, style: c, styles: d, ...p } = s, f = bk();
    return /* @__PURE__ */ l.jsx(ae, {
      component: e,
      ...wk(f, t),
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
  return o.displayName = `@mantine/core/${n}`, o.classes = Sa, o;
}
const Gc = hr("th", { columnBorder: !0 }), Jg = hr("td", { columnBorder: !0 }), ii = hr("tr", {
  rowBorder: !0,
  striped: !0,
  highlightOnHover: !0
}), Zg = hr("thead", { stickyHeader: !0 }), Qg = hr("tbody"), ev = hr("tfoot"), tv = hr("caption", { captionSide: !0 }), xk = { type: "scrollarea" }, nv = Ke((e, { minWidth: t, maxHeight: n, type: o }) => ({ scrollContainer: {
  "--table-min-width": Je(t),
  "--table-max-height": Je(n),
  "--table-overflow": o === "native" ? "auto" : void 0
} })), Fl = be((e) => {
  const t = le("TableScrollContainer", xk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: c, minWidth: d, maxHeight: p, type: f, scrollAreaProps: h, attributes: m, ...g } = t, b = _e({
    name: "TableScrollContainer",
    classes: Sa,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: m,
    vars: i,
    varsResolver: nv,
    rootSelector: "scrollContainer"
  });
  return /* @__PURE__ */ l.jsx(ae, {
    component: f === "scrollarea" ? Ln : "div",
    ...f === "scrollarea" ? p ? {
      offsetScrollbars: "xy",
      ...h
    } : {
      offsetScrollbars: "x",
      ...h
    } : {},
    ...b("scrollContainer"),
    ...g,
    children: /* @__PURE__ */ l.jsx("div", {
      ...b("scrollContainerInner"),
      children: c
    })
  });
});
Fl.classes = Sa;
Fl.varsResolver = nv;
Fl.displayName = "@mantine/core/TableScrollContainer";
function Cu({ data: e }) {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    e.caption && /* @__PURE__ */ l.jsx(tv, { children: e.caption }),
    e.head && /* @__PURE__ */ l.jsx(Zg, { children: /* @__PURE__ */ l.jsx(ii, { children: e.head.map((t, n) => /* @__PURE__ */ l.jsx(Gc, { children: t }, n)) }) }),
    e.body && /* @__PURE__ */ l.jsx(Qg, { children: e.body.map((t, n) => /* @__PURE__ */ l.jsx(ii, { children: t.map((o, r) => /* @__PURE__ */ l.jsx(Jg, { children: o }, r)) }, n)) }),
    e.foot && /* @__PURE__ */ l.jsx(ev, { children: /* @__PURE__ */ l.jsx(ii, { children: e.foot.map((t, n) => /* @__PURE__ */ l.jsx(Gc, { children: t }, n)) }) })
  ] });
}
Cu.displayName = "@mantine/core/TableDataRenderer";
const Sk = {
  withRowBorders: !0,
  verticalSpacing: 7
}, ov = Ke((e, { layout: t, captionSide: n, horizontalSpacing: o, verticalSpacing: r, borderColor: s, stripedColor: a, highlightOnHoverColor: i, striped: c, highlightOnHover: d, stickyHeaderOffset: p, stickyHeader: f }) => ({ table: {
  "--table-layout": t,
  "--table-caption-side": n,
  "--table-horizontal-spacing": qt(o),
  "--table-vertical-spacing": qt(r),
  "--table-border-color": s ? bt(s, e) : void 0,
  "--table-striped-color": c && a ? bt(a, e) : void 0,
  "--table-highlight-on-hover-color": d && i ? bt(i, e) : void 0,
  "--table-sticky-header-offset": f ? Je(p) : void 0
} })), St = be((e) => {
  const t = le("Table", Sk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, horizontalSpacing: c, verticalSpacing: d, captionSide: p, stripedColor: f, highlightOnHoverColor: h, striped: m, highlightOnHover: g, withColumnBorders: b, withRowBorders: w, withTableBorder: x, borderColor: C, layout: S, data: k, children: N, stickyHeader: A, stickyHeaderOffset: D, mod: M, tabularNums: L, attributes: I, ...V } = t, O = _e({
    name: "Table",
    props: t,
    className: o,
    style: r,
    classes: Sa,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: I,
    rootSelector: "table",
    vars: i,
    varsResolver: ov,
    stable: !0
  }), _ = m === !0 ? "odd" : m || void 0, F = p || "bottom", q = v.useMemo(() => ({
    getStyles: O,
    stickyHeader: A,
    striped: _,
    highlightOnHover: g,
    withColumnBorders: b,
    withRowBorders: w,
    captionSide: F
  }), [
    O,
    A,
    _,
    g,
    b,
    w,
    F
  ]);
  return /* @__PURE__ */ l.jsx(yk, {
    value: q,
    children: /* @__PURE__ */ l.jsx(ae, {
      component: "table",
      mod: [{
        withTableBorder: x,
        tabularNums: L
      }, M],
      ...O("table"),
      ...V,
      children: N || !!k && /* @__PURE__ */ l.jsx(Cu, { data: k })
    })
  });
});
St.classes = Sa;
St.varsResolver = ov;
St.displayName = "@mantine/core/Table";
St.Td = Jg;
St.Th = Gc;
St.Tr = ii;
St.Thead = Zg;
St.Tbody = Qg;
St.Tfoot = ev;
St.Caption = tv;
St.ScrollContainer = Fl;
St.DataRenderer = Cu;
const [jk, Eu] = ro("Tabs component was not found in the tree");
var ja = {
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
const Nu = be((e) => {
  const t = le("TabsList", null, e), { children: n, className: o, grow: r, justify: s, classNames: a, styles: i, style: c, mod: d, ...p } = t, f = Eu();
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
    ...p,
    children: n
  });
});
Nu.classes = ja;
Nu.displayName = "@mantine/core/TabsList";
const Pu = be((e) => {
  const t = le("TabsPanel", null, e), { children: n, className: o, value: r, classNames: s, styles: a, style: i, mod: c, keepMounted: d, ...p } = t, f = Zh(), h = Eu();
  v.useEffect(() => (h.setMountedPanel(r, !0), () => {
    h.setMountedPanel(r, !1);
  }), [r]);
  const m = h.value === r, g = h.keepMounted || d, b = h.keepMountedMode !== "display-none", w = g && b && f !== "test" ? /* @__PURE__ */ l.jsx(v.Activity, {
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
    ...p,
    children: w
  });
});
Pu.classes = ja;
Pu.displayName = "@mantine/core/TabsPanel";
const Tu = be((e) => {
  const t = le("TabsTab", null, e), { className: n, children: o, rightSection: r, leftSection: s, value: a, onClick: i, onKeyDown: c, disabled: d, color: p, style: f, classNames: h, styles: m, vars: g, mod: b, tabIndex: w, ...x } = t, C = ur(), { dir: S } = sl(), k = Eu(), N = a === k.value, A = (M) => {
    k.onChange(k.allowTabDeactivation && a === k.value ? null : a), i?.(M);
  }, D = {
    classNames: h,
    styles: m,
    props: t
  };
  return /* @__PURE__ */ l.jsxs(Mn, {
    ...k.getStyles("tab", {
      className: n,
      style: f,
      variant: k.variant,
      ...D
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
    }, b],
    role: "tab",
    id: k.getTabId(a),
    "aria-selected": N,
    tabIndex: w !== void 0 ? w : N || k.value === null ? 0 : -1,
    "aria-controls": k.mountedPanels.current.has(a) ? k.getPanelId(a) : void 0,
    onClick: A,
    __vars: { "--tabs-color": p ? bt(p, C) : void 0 },
    onKeyDown: wh({
      siblingSelector: '[role="tab"]',
      parentSelector: '[role="tablist"]',
      activateOnFocus: k.activateTabWithKeyboard,
      loop: k.loop,
      orientation: k.orientation || "horizontal",
      dir: S,
      onKeyDown: c
    }),
    ...x,
    children: [
      s && /* @__PURE__ */ l.jsx("span", {
        ...k.getStyles("tabSection", D),
        "data-position": "left",
        children: s
      }),
      o && /* @__PURE__ */ l.jsx("span", {
        ...k.getStyles("tabLabel", D),
        children: o
      }),
      r && /* @__PURE__ */ l.jsx("span", {
        ...k.getStyles("tabSection", D),
        "data-position": "right",
        children: r
      })
    ]
  });
});
Tu.classes = ja;
Tu.displayName = "@mantine/core/TabsTab";
const rp = "Tabs.Tab or Tabs.Panel component was rendered with invalid value or without value", kk = {
  keepMounted: !0,
  keepMountedMode: "activity",
  orientation: "horizontal",
  loop: !0,
  activateTabWithKeyboard: !0,
  variant: "default",
  placement: "left"
}, rv = Ke((e, { radius: t, color: n, autoContrast: o }) => ({ root: {
  "--tabs-radius": zt(t),
  "--tabs-color": bt(n, e),
  "--tabs-text-color": ga(o, e) ? ps({
    color: n,
    theme: e,
    autoContrast: o
  }) : void 0
} })), xt = be((e) => {
  const t = le("Tabs", kk, e), { defaultValue: n, value: o, onChange: r, orientation: s, children: a, loop: i, id: c, activateTabWithKeyboard: d, allowTabDeactivation: p, variant: f, color: h, radius: m, inverted: g, placement: b, keepMounted: w, keepMountedMode: x, classNames: C, styles: S, unstyled: k, className: N, style: A, vars: D, autoContrast: M, mod: L, attributes: I, ...V } = t, O = cn(c), _ = v.useRef(/* @__PURE__ */ new Set()), F = l0(), q = v.useCallback((T, $) => {
    const H = _.current;
    $ && !H.has(T) ? (H.add(T), F()) : !$ && H.has(T) && (H.delete(T), F());
  }, []), [z, P] = kt({
    value: o,
    defaultValue: n,
    finalValue: null,
    onChange: r
  }), E = _e({
    name: "Tabs",
    props: t,
    classes: ja,
    className: N,
    style: A,
    classNames: C,
    styles: S,
    unstyled: k,
    attributes: I,
    vars: D,
    varsResolver: rv
  });
  return /* @__PURE__ */ l.jsx(jk, {
    value: {
      placement: b,
      value: z,
      orientation: s,
      id: O,
      loop: i,
      activateTabWithKeyboard: d,
      getTabId: Ti(`${O}-tab`, rp),
      getPanelId: Ti(`${O}-panel`, rp),
      onChange: P,
      allowTabDeactivation: p,
      variant: f,
      color: h,
      radius: m,
      inverted: g,
      keepMounted: w,
      keepMountedMode: x,
      unstyled: k,
      getStyles: E,
      mountedPanels: _,
      setMountedPanel: q
    },
    children: /* @__PURE__ */ l.jsx(ae, {
      id: O,
      variant: f,
      mod: [{
        orientation: s,
        inverted: s === "horizontal" && g,
        placement: s === "vertical" && b
      }, L],
      ...E("root"),
      ...V,
      children: a
    })
  });
});
xt.classes = ja;
xt.varsResolver = rv;
xt.displayName = "@mantine/core/Tabs";
xt.Tab = Tu;
xt.Panel = Pu;
xt.List = Nu;
const Qe = be((e) => {
  const t = le([
    "Input",
    "InputWrapper",
    "TextInput"
  ], null, e);
  return /* @__PURE__ */ l.jsx(Jt, {
    component: "input",
    ...t,
    __staticSelector: "TextInput"
  });
});
Qe.classes = Jt.classes;
Qe.displayName = "@mantine/core/TextInput";
function Gs(e, t) {
  for (const n of t) {
    if (n.value === e) return n;
    if (Array.isArray(n.children)) {
      const o = Gs(e, n.children);
      if (o) return o;
    }
  }
  return null;
}
function Ri(e, t, n = []) {
  const o = Gs(e, t);
  return o ? !Array.isArray(o.children) || o.children.length === 0 ? [o.value] : (o.children.forEach((r) => {
    Array.isArray(r.children) && r.children.length > 0 ? Ri(r.value, t, n) : n.push(r.value);
  }), n) : n;
}
function sv(e) {
  return e.reduce((t, n) => (Array.isArray(n.children) && n.children.length > 0 ? t.push(...sv(n.children)) : t.push(n.value), t), []);
}
function _l(e, t, n = []) {
  const o = [];
  for (const r of e) if (Array.isArray(r.children) && r.children.length > 0) {
    const s = _l(r.children, t, n);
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
function Ck(e, t, n) {
  return n.length === 0 ? !1 : n.includes(e) ? !0 : _l(t, n).result.some((o) => o.value === e && o.checked);
}
const Ek = im(Ck);
function Nk(e, t, n) {
  return n.length === 0 ? !1 : _l(t, n).result.some((o) => o.value === e && o.indeterminate);
}
const Pk = im(Nk);
function av(e, t, n, o = {}) {
  return t.forEach((r) => {
    o[r.value] = r.value in e ? e[r.value] : r.value === n, Array.isArray(r.children) && av(e, r.children, n, o);
  }), o;
}
function Tk(e, t, n) {
  if (n) return e;
  const o = [];
  return e.forEach((r) => o.push(...Ri(r, t))), Array.from(new Set(o));
}
function iv(e) {
  const t = [];
  for (const n of e)
    t.push(n.value), Array.isArray(n.children) && n.children.length > 0 && t.push(...iv(n.children));
  return t;
}
function lv({ initialSelectedState: e = [], expandedState: t, initialCheckedState: n = [], checkedState: o, initialExpandedState: r = {}, selectedState: s, multiple: a = !1, onNodeCollapse: i, onNodeExpand: c, onCheckedStateChange: d, onSelectedStateChange: p, onExpandedStateChange: f, onLoadChildren: h, checkStrictly: m = !1 } = {}) {
  const [g, b] = v.useState([]), [w, x] = kt({
    value: t,
    defaultValue: r,
    finalValue: {},
    onChange: f
  }), [C, S] = kt({
    value: s,
    defaultValue: e,
    finalValue: [],
    onChange: p
  }), [k, N] = kt({
    value: o,
    defaultValue: n,
    finalValue: [],
    onChange: d
  }), [A, D] = v.useState(null), M = v.useRef(/* @__PURE__ */ new Set()), L = v.useRef(/* @__PURE__ */ new Set()), [I, V] = v.useState([]), [O, _] = v.useState({}), F = v.useCallback((K) => {
    x(av(w, K, C)), N(Tk(k, K, m)), b(K);
  }, [
    C,
    k,
    w,
    m
  ]), q = v.useCallback(async (K) => {
    if (h && !(M.current.has(K) || L.current.has(K))) {
      M.current.add(K), V(Array.from(M.current)), _((U) => {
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
        M.current.delete(K), V(Array.from(M.current));
      }
    }
  }, [h]), z = v.useCallback((K) => {
    if (!h) return;
    const U = Gs(K, g);
    U && U.hasChildren && !Array.isArray(U.children) && q(K);
  }, [
    h,
    g,
    q
  ]), P = v.useCallback((K) => {
    const U = {
      ...w,
      [K]: !w[K]
    };
    U[K] ? c?.(K) : i?.(K), U[K] && z(K), x(U);
  }, [
    i,
    c,
    w,
    z
  ]), E = v.useCallback((K) => {
    w[K] !== !1 && i?.(K), x({
      ...w,
      [K]: !1
    });
  }, [i, w]), T = v.useCallback((K) => {
    w[K] !== !0 && c?.(K), z(K), x({
      ...w,
      [K]: !0
    });
  }, [
    c,
    w,
    z
  ]), $ = v.useCallback(() => {
    const K = { ...w };
    Object.keys(K).forEach((U) => {
      K[U] = !0, z(U);
    }), x(K);
  }, [w, z]), H = v.useCallback(() => {
    const K = { ...w };
    Object.keys(K).forEach((U) => {
      K[U] = !1;
    }), x(K);
  }, [w]), R = v.useCallback((K) => {
    if (!a)
      return C.includes(K) ? (D(null), []) : (D(K), [K]);
    if (C.includes(K))
      return D(null), C.filter((U) => U !== K);
    D(K), S([...C, K]);
  }, [C]), B = v.useCallback((K) => {
    D(K), S(a ? C.includes(K) ? C : [...C, K] : [K]);
  }, [C]), X = v.useCallback((K) => {
    A === K && D(null), S(C.filter((U) => U !== K));
  }, [C]), Q = v.useCallback(() => {
    S([]), D(null);
  }, []), re = v.useCallback((K) => {
    if (m)
      k.includes(K) || N([...k, K]);
    else {
      const U = Ri(K, g);
      N(Array.from(/* @__PURE__ */ new Set([...k, ...U])));
    }
  }, [
    g,
    k,
    m
  ]), ce = v.useCallback((K) => {
    if (m) N(k.filter((U) => U !== K));
    else {
      const U = Ri(K, g);
      N(k.filter((Y) => !U.includes(Y)));
    }
  }, [
    g,
    k,
    m
  ]), fe = v.useCallback(() => {
    N(m ? iv(g) : sv(g));
  }, [g, m]), Ee = v.useCallback(() => {
    N([]);
  }, []), oe = v.useCallback(() => m ? k.map((K) => {
    const U = Gs(K, g);
    return {
      checked: !0,
      indeterminate: !1,
      value: K,
      hasChildren: U ? Array.isArray(U.children) && U.children.length > 0 || !!U.hasChildren : !1
    };
  }) : _l(g, k).result, [
    m,
    k,
    g
  ]), G = v.useCallback((K) => m ? k.includes(K) : Ek(K, g, k), [
    m,
    k,
    g
  ]), ie = v.useCallback((K) => m ? !1 : Pk(K, g, k), [
    m,
    k,
    g
  ]), me = v.useCallback((K) => I.includes(K), [I]), ve = v.useCallback((K) => O[K] || null, [O]), te = v.useCallback((K) => {
    L.current.delete(K), _((U) => {
      if (!(K in U)) return U;
      const Y = { ...U };
      return delete Y[K], Y;
    });
  }, []);
  return v.useMemo(() => ({
    checkStrictly: m,
    multiple: a,
    expandedState: w,
    selectedState: C,
    checkedState: k,
    anchorNode: A,
    initialize: F,
    toggleExpanded: P,
    collapse: E,
    expand: T,
    expandAllNodes: $,
    collapseAllNodes: H,
    setExpandedState: x,
    checkNode: re,
    uncheckNode: ce,
    checkAllNodes: fe,
    uncheckAllNodes: Ee,
    setCheckedState: N,
    toggleSelected: R,
    select: B,
    deselect: X,
    clearSelected: Q,
    setSelectedState: S,
    getCheckedNodes: oe,
    isNodeChecked: G,
    isNodeIndeterminate: ie,
    isNodeLoading: me,
    getNodeLoadError: ve,
    loadNode: q,
    invalidateNode: te
  }), [
    m,
    a,
    w,
    C,
    k,
    A,
    F,
    P,
    E,
    T,
    $,
    H,
    x,
    re,
    ce,
    fe,
    Ee,
    N,
    R,
    B,
    X,
    Q,
    S,
    oe,
    G,
    ie,
    me,
    ve,
    q,
    te
  ]);
}
function Mk(e, t, n) {
  const o = Gs(t, e);
  if (!o || !o.children) return !1;
  function r(s) {
    for (const a of s)
      if (a.value === n || a.children && r(a.children)) return !0;
    return !1;
  }
  return r(o.children);
}
function Ik(e, t, n, o) {
  const r = t.getBoundingClientRect(), s = e.clientY - r.top, a = r.height;
  return n ? o ? s < a * 0.5 ? "before" : "inside" : s < a * 0.25 ? "before" : s > a * 0.75 ? "after" : "inside" : s < a * 0.5 ? "before" : "after";
}
const Rk = {
  elementProps: {},
  dragHandleProps: void 0
};
function Ak({ nodeValue: e, hasChildren: t, isExpanded: n, data: o, onDragDrop: r, dragStateRef: s, allowDrop: a, withDragHandle: i }) {
  const [c, d] = v.useState(!1);
  return v.useEffect(() => {
    if (!i || !c) return;
    const b = () => d(!1);
    return window.addEventListener("mouseup", b), () => window.removeEventListener("mouseup", b);
  }, [i, c]), r ? {
    elementProps: {
      draggable: i ? c : !0,
      onDragStart: (b) => {
        if (i && !c) return;
        b.stopPropagation(), b.dataTransfer.effectAllowed = "move", b.dataTransfer.setData("text/plain", e), s.current.draggedValue = e;
        const w = b.currentTarget, x = w.closest("[role=treeitem]");
        x && x.setAttribute("data-dragging", "true"), requestAnimationFrame(() => {
          w.setAttribute("data-dragging", "true");
        });
      },
      onDragOver: (b) => {
        const w = s.current.draggedValue;
        if (!w || w === e || Mk(o, w, e)) return;
        const x = b.currentTarget, C = Ik(b, x, t, n);
        if (a && !a({
          draggedNode: w,
          targetNode: e,
          position: C
        })) {
          const k = s.current.currentDropTarget;
          k && k !== x && k.removeAttribute("data-drag-over"), x.removeAttribute("data-drag-over"), s.current.currentDropTarget = null;
          return;
        }
        b.preventDefault(), b.stopPropagation(), b.dataTransfer.dropEffect = "move";
        const S = s.current.currentDropTarget;
        S && S !== x && S.removeAttribute("data-drag-over"), x.setAttribute("data-drag-over", C), s.current.currentDropTarget = x;
      },
      onDragLeave: (b) => {
        const w = b.currentTarget, x = b.relatedTarget;
        x && w.contains(x) || (w.removeAttribute("data-drag-over"), s.current.currentDropTarget === w && (s.current.currentDropTarget = null));
      },
      onDrop: (b) => {
        b.preventDefault(), b.stopPropagation();
        const w = b.currentTarget, x = w.getAttribute("data-drag-over");
        w.removeAttribute("data-drag-over");
        const C = s.current.draggedValue;
        if (C && x && C !== e) {
          const S = {
            draggedNode: C,
            targetNode: e,
            position: x
          };
          (!a || a(S)) && r(S);
        }
        s.current.draggedValue = null, s.current.currentDropTarget = null;
      },
      onDragEnd: (b) => {
        const w = b.currentTarget;
        w.removeAttribute("data-dragging");
        const x = w.closest("[role=treeitem]");
        x && x.removeAttribute("data-dragging");
        const C = s.current.currentDropTarget;
        C && C.removeAttribute("data-drag-over"), s.current.draggedValue = null, s.current.currentDropTarget = null, i && d(!1);
      }
    },
    dragHandleProps: i ? { onMouseDown: () => d(!0) } : void 0
  } : Rk;
}
function sp(e, t, n) {
  if (!e || !t) return [];
  const o = n.indexOf(e), r = n.indexOf(t), s = Math.min(o, r), a = Math.max(o, r);
  return n.slice(s, a + 1);
}
function Lk(e, t) {
  for (let n = e; n && n !== t; ) {
    if (n.style.display === "none") return !1;
    n = n.parentElement;
  }
  return !0;
}
function Mu({ node: e, getStyles: t, rootIndex: n, controller: o, expandOnClick: r, selectOnClick: s, isSubtree: a, level: i = 1, renderNode: c, flatValues: d, allowRangeSelection: p, expandOnSpace: f, checkOnSpace: h, keepMounted: m, onDragDrop: g, allowDrop: b, withDragHandle: w, dragStateRef: x, data: C }) {
  const S = v.useRef(null), k = Array.isArray(e.children) && e.children.length > 0, N = !!e.hasChildren && !k, A = k || N, D = o.isNodeLoading(e.value), M = o.getNodeLoadError(e.value), L = o.expandedState[e.value] || !1, I = (e.children || []).map((E) => /* @__PURE__ */ l.jsx(Mu, {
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
    allowRangeSelection: p,
    expandOnSpace: f,
    checkOnSpace: h,
    keepMounted: m,
    onDragDrop: g,
    allowDrop: b,
    withDragHandle: w,
    dragStateRef: x,
    data: C
  }, E.value)), { elementProps: V, dragHandleProps: O } = Ak({
    nodeValue: e.value,
    hasChildren: A,
    isExpanded: L,
    data: C,
    onDragDrop: g,
    dragStateRef: x,
    allowDrop: b,
    withDragHandle: w
  }), _ = (E) => {
    if (E.nativeEvent.code === "ArrowRight")
      if (E.stopPropagation(), E.preventDefault(), L) {
        const T = E.currentTarget.querySelector("[role=treeitem]");
        T?.setAttribute("data-focus-ring", "true"), T?.focus();
      } else o.expand(e.value);
    if (E.nativeEvent.code === "ArrowLeft") {
      if (E.stopPropagation(), E.preventDefault(), L && A) o.collapse(e.value);
      else if (a) {
        const T = yf(E.currentTarget, "[role=treeitem]");
        T?.setAttribute("data-focus-ring", "true"), T?.focus();
      }
    }
    if (E.nativeEvent.code === "ArrowDown" || E.nativeEvent.code === "ArrowUp") {
      const T = yf(E.currentTarget, "[data-tree-root]");
      if (!T) return;
      E.stopPropagation(), E.preventDefault();
      const $ = Array.from(T.querySelectorAll("[role=treeitem]")).filter((X) => Lk(X, T)), H = $.indexOf(E.currentTarget);
      if (H === -1) return;
      const R = E.nativeEvent.code === "ArrowDown" ? H + 1 : H - 1, B = $[R];
      if (B?.setAttribute("data-focus-ring", "true"), B?.focus(), E.shiftKey) {
        const X = $[R];
        X && o.setSelectedState(sp(o.anchorNode, X.dataset.value, d));
      }
    }
    E.nativeEvent.code === "Space" && (f && (E.stopPropagation(), E.preventDefault(), o.toggleExpanded(e.value)), h && (E.stopPropagation(), E.preventDefault(), o.isNodeChecked(e.value) ? o.uncheckNode(e.value) : o.checkNode(e.value)));
  }, F = (E) => {
    E.stopPropagation(), p && E.shiftKey && o.anchorNode ? (o.setSelectedState(sp(o.anchorNode, e.value, d)), S.current?.focus()) : (r && o.toggleExpanded(e.value), s && o.select(e.value), S.current?.focus());
  }, q = o.selectedState.includes(e.value), z = {
    ...t("label"),
    onClick: F,
    "data-selected": q || void 0,
    "data-value": e.value,
    ...V
  }, P = L && D && I.length === 0;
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
    ref: S,
    children: [
      typeof c == "function" ? c({
        node: e,
        level: i,
        selected: q,
        isRoot: i === 1,
        tree: o,
        expanded: L,
        hasChildren: A,
        isLoading: D,
        loadError: M,
        elementProps: z,
        dragHandleProps: O
      }) : /* @__PURE__ */ l.jsx("div", {
        ...z,
        children: e.label
      }),
      P && /* @__PURE__ */ l.jsx(ae, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": i,
        children: /* @__PURE__ */ l.jsx("li", {
          ...t("node", { style: { "--label-offset": `calc(var(--level-offset) * ${i})` } }),
          children: /* @__PURE__ */ l.jsx("div", {
            ...t("label"),
            children: /* @__PURE__ */ l.jsx(nm, {
              size: 16,
              style: { marginInlineStart: 4 }
            })
          })
        })
      }),
      m && I.length > 0 ? /* @__PURE__ */ l.jsx(v.Activity, {
        mode: L ? "visible" : "hidden",
        children: /* @__PURE__ */ l.jsx(ae, {
          component: "ul",
          role: "group",
          ...t("subtree"),
          "data-level": i,
          children: I
        })
      }) : L && I.length > 0 && /* @__PURE__ */ l.jsx(ae, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": i,
        children: I
      })
    ]
  });
}
Mu.displayName = "@mantine/core/TreeNode";
var cv = {
  root: "m_f698e191",
  subtree: "m_75f3ecf",
  node: "m_f6970eb1",
  label: "m_dc283425",
  flatLine: "m_c03b303c",
  flatLineClosing: "m_bf7448d9"
};
function dv(e) {
  return e.reduce((t, n) => (t.push(n.value), n.children && t.push(...dv(n.children)), t), []);
}
const $k = {
  expandOnClick: !0,
  allowRangeSelection: !0,
  expandOnSpace: !0
}, uv = Ke((e, { levelOffset: t }) => ({ root: { "--level-offset": qt(t) } })), Bl = be((e) => {
  const t = le("Tree", $k, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: c, expandOnClick: d, tree: p, renderNode: f, selectOnClick: h, clearSelectionOnOutsideClick: m, allowRangeSelection: g, expandOnSpace: b, levelOffset: w, checkOnSpace: x, keepMounted: C, onDragDrop: S, allowDrop: k, withDragHandle: N, withLines: A, attributes: D, ref: M, ...L } = t, I = lv(), V = p || I, O = v.useRef({
    draggedValue: null,
    currentDropTarget: null
  }), _ = _e({
    name: "Tree",
    classes: cv,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: D,
    vars: i,
    varsResolver: uv
  }), F = dw(() => m && V.clearSelected()), q = it(M, F), z = v.useMemo(() => dv(c), [c]);
  v.useEffect(() => {
    V.initialize(c);
  }, [c]);
  const P = c.map((E, T) => /* @__PURE__ */ l.jsx(Mu, {
    node: E,
    getStyles: _,
    rootIndex: T,
    expandOnClick: d,
    selectOnClick: h,
    controller: V,
    renderNode: f,
    flatValues: z,
    allowRangeSelection: g,
    expandOnSpace: b,
    checkOnSpace: x,
    keepMounted: C,
    onDragDrop: S,
    allowDrop: k,
    withDragHandle: N,
    dragStateRef: O,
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
    children: P
  });
});
Bl.displayName = "@mantine/core/Tree";
Bl.classes = cv;
Bl.varsResolver = uv;
function Dk(e) {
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
function fv(e, t) {
  const { created: n = [], changed: o = [], removed: r = [] } = e ?? {}, s = (c) => t ? t.has(c) : !r.includes(c), a = n.find(s) ?? o.find(s), i = a ?? r[0] ?? n[0] ?? o[0];
  return { layerId: i, layerName: i && t?.get(i), canFocus: !!a };
}
function pv(e, t, n) {
  const { project: o, documentId: r, transaction: s, version: a, actor: i, source: c, recordedAt: d, operation: p } = e, f = Dk(p);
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
    ...fv(e, n),
    canUndo: t && i.kind === "agent" && (f === "applied" || f === "batchApplied")
  };
}
function Ok(e, t) {
  return [t, ...e.filter(
    (n) => n.transaction !== t.transaction || n.documentId !== t.documentId || n.project !== t.project
  ).slice(0, 49)];
}
function zk(e, t, n) {
  const o = e.slice().reverse();
  if (t === n) return o;
  const r = [];
  for (const s of n) {
    if (t.includes(s) || o.some((a) => a.project === s.project && a.documentId === s.documentId && a.transaction === s.transaction)) break;
    r.push(s);
  }
  return r.concat(o).slice(0, 50);
}
function Fk(e, t, n) {
  const o = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
  return e.map((a) => {
    const i = pv(a, !o.has(a.project), n?.(a));
    i.projectName = t.get(a.project), o.add(a.project);
    const c = r.get(a.project) ?? /* @__PURE__ */ new Set();
    if (i.layerId && c.has(i.layerId) && (i.canFocus = !1), (a.operation === "undo" || a.operation === "redo") && s.add(a.project), !s.has(a.project)) for (const d of a.removed) c.add(d);
    return r.set(a.project, c), i;
  });
}
function _k(e, t, n, o, r) {
  const s = e.filter((d) => d.project === t && d.documentId === n), a = new Map(s.map((d) => [d.transaction, d])), i = o?.sequence ?? 0, c = s.filter((d) => d.sequence > i).map((d, p) => pv(d, p === 0, r));
  if (o)
    for (let d = o.entries.length - 1; d >= 0 && c.length < 50; d--) {
      const p = o.entries[d], { transaction: f, position: h, actor: m, kind: g, recordedAt: b, operation: w, outcome: x } = p, C = a.get(f), S = c.length === 0;
      c.push({
        project: t,
        documentId: n,
        transaction: f,
        version: h,
        actor: m,
        kind: g,
        recordedAt: b,
        operation: C?.operation ?? w?.op,
        source: C?.source,
        ...fv(x ?? C, r),
        canUndo: S && o.sequence === void 0 ? void 0 : S && m.kind === "agent" && (g === "applied" || g === "batchApplied")
      });
    }
  return c;
}
function Bk(e) {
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
function ap(e) {
  return !e.includes("'") && !/[\r\n]/.test(e) ? `'${e}'` : JSON.stringify(e);
}
function hv(e) {
  const t = ["mcp", "--workspace", e.workspace], n = JSON.stringify(
    { mcpServers: { assemblash: { command: e.executable, args: t } } },
    null,
    2
  ), o = [
    "[mcp_servers.assemblash]",
    `command = ${ap(e.executable)}`,
    `args = [${t.map(ap).join(", ")}]`
  ].join(`
`);
  return [
    { id: "json", title: u("agents.jsonTitle"), hint: u("agents.jsonHint"), text: n },
    { id: "codex", title: u("agents.codexTitle"), hint: u("agents.codexHint"), text: o },
    { id: "url", title: u("agents.urlTitle"), hint: u("agents.urlHint"), text: e.mcpUrl }
  ];
}
async function mv(e) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(e);
    return;
  }
  const t = document.createElement("textarea");
  t.value = e, t.setAttribute("readonly", ""), t.style.position = "fixed", t.style.opacity = "0", document.body.append(t), t.select();
  const n = document.execCommand("copy");
  if (t.remove(), !n) throw new Error(u("agents.copyRefused"));
}
function Vk({
  host: e,
  controller: t
}) {
  Ae();
  const [n, o] = v.useState(null), [r, s] = v.useState(!1), a = v.useRef(e);
  a.current = e, v.useEffect(() => (t.current = (c) => {
    o(c), s(!0);
  }, () => {
    t.current = null;
  }), [t]);
  const i = n === null ? [] : hv(n);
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
        /* @__PURE__ */ l.jsx(xo, { align: "center", justify: "between", gap: "3", mb: "md", children: /* @__PURE__ */ l.jsxs("div", { children: [
          /* @__PURE__ */ l.jsx(J, { component: "p", size: "xs", fw: 600, mb: 4, style: { letterSpacing: "0.08em" }, children: u("agents.protocol") }),
          /* @__PURE__ */ l.jsx(Mf, { order: 2, size: "h2", m: 0, children: u("agents.dialogTitle") })
        ] }) }),
        /* @__PURE__ */ l.jsx(J, { component: "p", size: "sm", c: "dimmed", mb: "sm", children: u("agents.introLocal") }),
        /* @__PURE__ */ l.jsx(J, { component: "p", size: "sm", c: "dimmed", mb: "md", children: u("agents.introConfig") }),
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
        /* @__PURE__ */ l.jsx(pe, { id: "agents-blocks", gap: "md", children: i.map((c) => /* @__PURE__ */ l.jsxs(pe, { component: "section", className: "agent-block", "data-block": c.id, gap: "xs", children: [
          /* @__PURE__ */ l.jsxs(xo, { align: "center", justify: "between", gap: "md", my: "sm", children: [
            /* @__PURE__ */ l.jsx(Mf, { order: 3, size: "h4", m: 0, children: c.title }),
            /* @__PURE__ */ l.jsxs(
              ne,
              {
                size: "xs",
                variant: "light",
                className: "agent-copy",
                onClick: () => {
                  mv(c.text).then(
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
          /* @__PURE__ */ l.jsx(J, { component: "p", size: "xs", c: "dimmed", mb: "xs", children: c.hint }),
          /* @__PURE__ */ l.jsx("pre", { className: "agents-config", children: /* @__PURE__ */ l.jsx("code", { children: c.text }) })
        ] }, c.id)) }),
        /* @__PURE__ */ l.jsx(xo, { justify: "flex-end", gap: "md", mt: "lg", children: /* @__PURE__ */ l.jsx(ne, { id: "agents-done", onClick: () => s(!1), children: u("common.done") }) })
      ]
    }
  );
}
function Hk(e) {
  const t = document.createElement("div");
  t.dataset.island = "agents", document.body.append(t);
  const n = { current: null };
  He("agents", t, /* @__PURE__ */ l.jsx(Vk, { host: e, controller: n }));
  async function o() {
    try {
      const s = await wi();
      n.current?.(s);
    } catch (s) {
      const a = s instanceof Ne ? s.message : String(s);
      e.say(u("agents.openError", { error: a }), "error");
      return;
    }
  }
  async function r() {
    try {
      const a = hv(await wi()).find((i) => i.id === "json");
      await mv(a.text), e.say(u("agents.copied", { title: u("home.mcpConfig") }));
    } catch (s) {
      e.say(u("agents.copyError", { error: String(s) }), "error");
    }
  }
  return { open: o, copyConfig: r };
}
const gv = [
  { id: "png", label: "PNG", detail: "export.pngDetail", icon: "ph-image" },
  { id: "svg", label: "SVG", detail: "export.svgDetail", icon: "ph-file-svg" },
  { id: "pdf", label: "PDF", detail: "export.pdfDetail", icon: "ph-file-pdf" },
  { id: "jpeg", label: "JPEG", detail: "export.jpegDetail", icon: "ph-file-jpg" },
  { id: "webp", label: "WebP", detail: "export.webpDetail", icon: "ph-file-image" }
];
function vv(e) {
  return e === "jpeg" ? "jpg" : e;
}
const ip = "original", Ba = 90, li = "raster", ci = "canvas", lp = 25.4 / 72, Va = 0.1, qk = [
  { id: "raster", label: "export.pdfModeRaster", detail: "export.pdfModeRasterDetail", icon: "ph-image" },
  { id: "vector", label: "export.pdfModeVector", detail: "export.pdfModeVectorDetail", icon: "ph-bezier-curve" }
], Uk = [
  { id: "canvas", label: "export.pageSizeCanvas", icon: "ph-frame-corners" },
  { id: "a4", label: "export.pageSizeA4", icon: "ph-file" },
  { id: "a3", label: "export.pageSizeA3", icon: "ph-files" },
  { id: "letter", label: "export.pageSizeLetter", icon: "ph-file-text" }
], Wk = {
  a4: [210, 297],
  a3: [297, 420],
  letter: [215.9, 279.4]
};
function wc(e, t) {
  const n = e.canvas.width, o = e.canvas.height, r = n > o;
  if (t === "canvas") {
    const b = n * lp, w = o * lp;
    return {
      pageSize: t,
      pageWidthMm: b,
      pageHeightMm: w,
      artworkWidthMm: b,
      artworkHeightMm: w,
      padXMm: 0,
      padYMm: 0,
      hasPadding: !1,
      landscape: r
    };
  }
  const [s, a] = Wk[t], i = r ? a : s, c = r ? s : a;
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
  const d = Math.min(i / n, c / o), p = n * d, f = o * d, h = Math.max(0, (i - p) / 2), m = Math.max(0, (c - f) / 2), g = h >= Va || m >= Va;
  return {
    pageSize: t,
    pageWidthMm: i,
    pageHeightMm: c,
    artworkWidthMm: p,
    artworkHeightMm: f,
    padXMm: g && h >= Va ? h : 0,
    padYMm: g && m >= Va ? m : 0,
    hasPadding: g,
    landscape: r
  };
}
function Kk(e) {
  return Math.round(e * 10) / 10;
}
const Gk = /^page\s+(\d+)(?:,\s*layer\s+([^:]+))?:\s*rasterized effect\s*\((.+)\)$/;
function Yk(e) {
  if (!e || e.length === 0) return [];
  const t = [];
  for (const n of e) {
    if (n.code !== "pdfVectorFallback") continue;
    const o = Gk.exec(n.message.trim()), r = o ? Number(o[1]) : null, s = o?.[2]?.trim() || null, a = n.layerId ?? s, i = o?.[3]?.trim() || null, c = n.project ?? null;
    t.push({ page: r, layerId: a, project: c, reason: i, message: n.message });
  }
  return t;
}
function cp(e) {
  const t = e.canvas.bleed;
  return t ? [t.top, t.right, t.bottom, t.left].some((n) => typeof n == "number" && n > 0) : !1;
}
function Xk(e, t) {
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
        pdfMode: e.pdfMode ?? li,
        pageSize: e.pageSize ?? ci
      };
      return e.pageSet && (n.pages = e.pageSet), n;
    }
  }
}
function Jk(e, t, n, o, r = !1) {
  if (e === "svg" && !r)
    return {
      url: uw(t, Ie(n)),
      filename: `${o}.svg`
    };
  const s = vv(e);
  return { url: xi(t, o, s), filename: `${o}.${s}` };
}
const xc = [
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
], Zk = 60;
function Qk(e) {
  return !e || e.pages.length === 0 ? null : {
    named: fw(e),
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
function eC(e, t) {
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
function Ha(e) {
  const t = [...new Set(e)].sort((o, r) => o - r), n = [];
  for (let o = 0; o < t.length; o += 1) {
    const r = t[o];
    for (; t[o + 1] === t[o] + 1; ) o += 1;
    const s = t[o];
    n.push(r === s ? `${r}` : `${r}-${s}`);
  }
  return n.join(",");
}
function dp(e, t) {
  return e.filter((n) => t.has(n.id)).map((n) => n.number);
}
function tC(e, t, n) {
  return e === "auto" ? t ? "all" : "this" : e === "set" ? t && n ? "set" : t ? "all" : "this" : e;
}
function nC(e, t, n, o) {
  return t === "all" ? [...e] : t === "selected" ? e.filter((r) => o.has(r.id)) : e.filter((r) => r.id === n);
}
function oC(e, t) {
  return new Set(e.filter((n) => t.has(n.id)).map((n) => n.id));
}
function up(e, t) {
  return t === null || e.length === 0 ? 1 : t / Math.max(...e.map((n) => Math.max(n.width, n.height)));
}
function qa(e, t) {
  return {
    width: Math.max(1, Math.round(e.width * t)),
    height: Math.max(1, Math.round(e.height * t))
  };
}
function rC(e) {
  return e.some((t) => t.width !== e[0].width || t.height !== e[0].height);
}
function yv(e, t) {
  const n = String(t.at(-1)?.number ?? 0).length;
  return e.slice(0, Zk - 1 - n);
}
function sC(e, t, n) {
  const o = String(t.at(-1)?.number ?? 0).length, r = yv(e, t);
  return t.map((s) => `${r}-${String(s.number).padStart(o, "0")}.${n}`);
}
function aC(e, t, n) {
  const o = e.pages.map((r) => r.id);
  return e.named ? {
    pageIds: t.map((r) => r.id),
    expectedPages: o,
    ...!n && t.length > 1 ? { separateFiles: !0 } : {}
  } : { expectedPages: o };
}
const iC = 144;
function lC(e, t) {
  switch (e.kind) {
    case "empty":
      return u("export.rangeEmpty");
    case "notANumber":
      return u("export.rangeNotANumber", { value: e.value || "?" });
    case "reversed":
      return u("export.rangeReversed", { value: e.value });
    case "outOfRange":
      return u("export.rangeOutOfRange", { value: e.value, count: ge(t) });
  }
}
function cC({ text: e, retry: t }) {
  return /* @__PURE__ */ l.jsx(ya, { id: "export-pages-error", color: "red", role: "alert", children: /* @__PURE__ */ l.jsxs(Se, { justify: "space-between", gap: "sm", children: [
    /* @__PURE__ */ l.jsx(J, { size: "sm", children: e }),
    /* @__PURE__ */ l.jsx(ne, { type: "button", size: "compact-sm", variant: "default", onClick: t, children: u("export.pagesRetry") })
  ] }) });
}
function dC(e) {
  const { pages: t, scope: n, selected: o } = e;
  return /* @__PURE__ */ l.jsxs(pe, { gap: "xs", children: [
    /* @__PURE__ */ l.jsx(J, { fw: 600, children: u("export.pages") }),
    /* @__PURE__ */ l.jsx(Se, { id: "export-pages", role: "radiogroup", "aria-label": u("export.pages"), grow: !0, gap: "xs", onKeyDown: e.onKeyDown, children: e.options.map((r) => /* @__PURE__ */ l.jsx(
      tn,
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
        children: /* @__PURE__ */ l.jsxs(Se, { gap: "xs", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${r.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx("b", { children: r.label })
        ] })
      },
      r.id
    )) }),
    n === "selected" ? /* @__PURE__ */ l.jsxs(pe, { gap: "xs", children: [
      /* @__PURE__ */ l.jsxs(Se, { align: "flex-end", justify: "space-between", gap: "sm", children: [
        /* @__PURE__ */ l.jsx(
          Qe,
          {
            id: "export-range",
            label: u("export.range"),
            placeholder: `1-${t.length}`,
            value: e.range,
            error: e.problem ? lC(e.problem, t.length) : null,
            autoComplete: "off",
            onChange: (r) => e.onRange(r.currentTarget.value),
            style: { flex: "1 1 14rem" }
          }
        ),
        /* @__PURE__ */ l.jsx(J, { id: "export-selected-count", size: "sm", "aria-live": "polite", "data-count": o.size, children: Ge("export.selectedCount", o.size, { total: ge(t.length) }) })
      ] }),
      /* @__PURE__ */ l.jsx("div", { id: "export-page-list", role: "group", "aria-label": u("export.pagesSelected"), className: "export-page-list", children: t.map((r) => {
        const s = u("pages.pageName", { index: ge(r.number) }), a = Math.min(1, iC / Math.max(r.width, r.height));
        return /* @__PURE__ */ l.jsxs("label", { className: "export-page", "data-page-id": r.id, "data-checked": o.has(r.id), children: [
          /* @__PURE__ */ l.jsx("span", { className: "export-page-image", children: /* @__PURE__ */ l.jsx("img", { loading: "lazy", decoding: "async", alt: "", src: Jo(e.project, r.version, a, { pageId: r.id, encode: "fast" }) }) }),
          /* @__PURE__ */ l.jsx(
            kn,
            {
              size: "xs",
              checked: o.has(r.id),
              label: ge(r.number),
              "aria-label": s,
              onChange: (i) => e.onToggle(r.id, i.currentTarget.checked)
            }
          )
        ] }, r.id);
      }) })
    ] }) : null
  ] });
}
const uC = {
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
function fp(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function co(e, t = "?") {
  return typeof e == "string" && e.length > 0 ? e : t;
}
function pp(e) {
  return typeof e == "number" ? ge(e) : "?";
}
function bv(e) {
  const t = uC[e.code];
  if (t) return u(t);
  const n = fp(e.details);
  switch (e.code) {
    case "pageSetNotFound":
      return u("refusals.pageSetNotFound", { set: co(n.name) });
    case "pageSetMalformed":
      return u("refusals.pageSetMalformed", { set: co(n.set) });
    case "pageSetMemberMissing": {
      const r = (Array.isArray(n.missing) ? n.missing : []).map((s) => co(fp(s).name)).join(", ");
      return u("refusals.pageSetMemberMissing", { set: co(n.set), names: r || "?" });
    }
    case "pageSetLoop": {
      const o = Array.isArray(n.chain) ? n.chain.map((r) => co(r)) : [];
      return u("refusals.pageSetLoop", { set: o[0] ?? "?", chain: o.join(" → ") || "?" });
    }
    case "pageSetDuplicatePage": {
      const o = (r) => typeof r == "number" ? String(r + 1) : "?";
      return u("refusals.pageSetDuplicatePage", {
        set: co(n.set),
        project: co(n.project),
        first: o(n.first),
        second: o(n.second)
      });
    }
    case "projectNameNotFree":
      return u(
        n.reason === "unfinishedCopy" ? "refusals.projectNameUnfinishedCopy" : n.reason === "claimed" ? "refusals.projectNameClaimed" : "refusals.projectNameLeftovers",
        { project: co(n.id) }
      );
    case "exportPageLimitExceeded":
    case "pdfPageLimitExceeded":
      return u("refusals.exportPageLimit", { count: pp(n.pages), limit: pp(n.limit) });
    case "exportPixelLimitExceeded":
    case "pdfPixelLimitExceeded":
      return u("refusals.exportPixelLimit");
    default:
      return null;
  }
}
const fC = 4294967295, pC = 65535, hC = 33, Yc = 30, Xc = 46, mC = Uint32Array.from({ length: 256 }, (e, t) => {
  let n = t;
  for (let o = 0; o < 8; o += 1) n = n & 1 ? n >>> 1 ^ 3988292384 : n >>> 1;
  return n >>> 0;
});
function gC(e) {
  let t = 4294967295;
  for (let n = 0; n < e.length; n += 1)
    t = mC[(t ^ e[n]) & 255] ^ t >>> 8;
  return (t ^ 4294967295) >>> 0;
}
function vC(e) {
  return e.reduce(
    (t, n) => t + Yc + Xc + 2 * n.name.length + n.data.size,
    22
  );
}
async function yC(e) {
  if (vC(e) > fC || e.length > pC)
    throw new RangeError("the files are too large for one ZIP");
  const t = [], n = [];
  let o = 0, r = 0;
  for (const a of e) {
    const i = new TextEncoder().encode(a.name), c = gC(new Uint8Array(await a.data.arrayBuffer())), d = (h, m) => {
      h.setUint16(m, 20, !0), h.setUint16(m + 8, hC, !0), h.setUint32(m + 10, c, !0), h.setUint32(m + 14, a.data.size, !0), h.setUint32(m + 18, a.data.size, !0), h.setUint16(m + 22, i.length, !0);
    }, p = new DataView(new ArrayBuffer(Yc));
    p.setUint32(0, 67324752, !0), d(p, 4), t.push(p.buffer, i, a.data);
    const f = new DataView(new ArrayBuffer(Xc));
    f.setUint32(0, 33639248, !0), f.setUint16(4, 20, !0), d(f, 6), f.setUint32(42, o, !0), n.push(f.buffer, i), o += Yc + i.length + a.data.size, r += Xc + i.length;
  }
  const s = new DataView(new ArrayBuffer(22));
  return s.setUint32(0, 101010256, !0), s.setUint16(8, e.length, !0), s.setUint16(10, e.length, !0), s.setUint32(12, r, !0), s.setUint32(16, o, !0), new Blob([...t, ...n, s.buffer], { type: "application/zip" });
}
const bC = 0.5;
function Cs(e, t = !1) {
  return {
    textAlign: "left",
    cursor: t ? "not-allowed" : "pointer",
    // A disabled choice must look disabled, not only act disabled (1.17.0).
    // The same factor applies in both themes: it dims the label and the box.
    opacity: t ? bC : 1,
    ...e ? {
      backgroundColor: "var(--color-accent-soft)",
      color: "var(--color-ink)",
      borderColor: "var(--color-accent)",
      boxShadow: "inset 3px 0 var(--color-accent)"
    } : {}
  };
}
function wC(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Sc(e) {
  return e.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "assemblash-export";
}
function xC(e) {
  return e < 1024 ? u("export.bytes", { count: ge(e) }) : e < 1024 * 1024 ? `${ge(Math.round(e / 102.4) / 10)} KB` : `${ge(Math.round(e / (1024 * 1024) * 10) / 10)} MB`;
}
function Es(e) {
  return gv.find((t) => t.id === e)?.label ?? e.toUpperCase();
}
function hp(e) {
  return e instanceof Ne ? bv(e) ?? `${e.message} (${e.code})` : u("errors.unexpected", { message: String(e) });
}
function Lt(e) {
  return ge(Kk(e));
}
function SC(e) {
  if (e.page !== null && e.reason !== null) {
    const t = ge(e.page);
    return e.project && e.layerId ? u("export.vectorFallbackPageProjectLayer", {
      page: t,
      project: e.project,
      layer: e.layerId,
      reason: e.reason
    }) : e.layerId ? u("export.vectorFallbackPageLayer", { page: t, layer: e.layerId, reason: e.reason }) : e.project ? u("export.vectorFallbackPageProject", { page: t, project: e.project, reason: e.reason }) : u("export.vectorFallbackPage", { page: t, reason: e.reason });
  }
  return e.project ? `${e.project}: ${e.message}` : e.message;
}
function Ns(e) {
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
const mp = 3;
function jC({ layout: e, page: t, note: n }) {
  const i = e.pageWidthMm > 0 && e.pageHeightMm > 0 ? Math.min(44 / e.pageWidthMm, 36 / e.pageHeightMm) : 1, c = Math.max(4, e.pageWidthMm * i), d = Math.max(4, e.pageHeightMm * i), p = (52 - c) / 2, f = (44 - d) / 2, h = Math.max(2, e.artworkWidthMm * i), m = Math.max(2, e.artworkHeightMm * i), g = (52 - h) / 2, b = (44 - m) / 2, w = e.pageSize === "canvas" ? u("export.pagePreviewCanvasSize", {
    width: Lt(e.pageWidthMm),
    height: Lt(e.pageHeightMm),
    ptWidth: ge(t.width),
    ptHeight: ge(t.height)
  }) : u("export.pagePreviewSize", {
    width: Lt(e.pageWidthMm),
    height: Lt(e.pageHeightMm)
  }), x = e.hasPadding ? e.padYMm > 0 ? u("export.pagePreviewPadVertical", {
    width: Lt(e.artworkWidthMm),
    height: Lt(e.artworkHeightMm),
    pad: Lt(e.padYMm)
  }) : u("export.pagePreviewPadHorizontal", {
    width: Lt(e.artworkWidthMm),
    height: Lt(e.artworkHeightMm),
    pad: Lt(e.padXMm)
  }) : u("export.pagePreviewExact");
  return /* @__PURE__ */ l.jsx(tn, { id: "export-page-preview", "data-has-padding": e.hasPadding ? "true" : "false", withBorder: !0, p: "xs", style: {
    backgroundColor: "var(--color-surface-subtle)",
    color: "var(--color-ink)",
    borderColor: "var(--color-line)"
  }, children: /* @__PURE__ */ l.jsxs(Se, { gap: "sm", align: "center", wrap: "nowrap", children: [
    /* @__PURE__ */ l.jsxs("svg", { width: 52, height: 44, viewBox: "0 0 52 44", role: "img", "aria-label": u("export.pagePreviewAlt"), style: { flexShrink: 0 }, children: [
      /* @__PURE__ */ l.jsx("rect", { x: p, y: f, width: c, height: d, fill: "#ffffff", stroke: "var(--color-line-strong)", strokeWidth: 1, rx: 1 }),
      /* @__PURE__ */ l.jsx("rect", { x: g, y: b, width: h, height: m, fill: "var(--color-accent-soft)", stroke: "var(--color-accent)", strokeWidth: 1 })
    ] }),
    /* @__PURE__ */ l.jsxs(pe, { gap: 2, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ l.jsx(J, { id: "export-page-size-mm", size: "sm", fw: 600, children: w }),
      /* @__PURE__ */ l.jsx(J, { id: "export-page-padding", size: "xs", children: x }),
      n ? /* @__PURE__ */ l.jsx(J, { id: "export-page-mixed", size: "xs", children: n }) : null
    ] })
  ] }) });
}
function kC({ host: e, controller: t }) {
  const [n, o] = v.useState("png"), [r, s] = v.useState(ip), [a, i] = v.useState(Ba), [c, d] = v.useState(!1), [p, f] = v.useState("auto"), [h, m] = v.useState({ status: "loading" }), [g, b] = v.useState(null), [w, x] = v.useState(/* @__PURE__ */ new Set()), [C, S] = v.useState(""), [k, N] = v.useState(null), [A, D] = v.useState(li), [M, L] = v.useState(ci), [I, V] = v.useState("assemblash-export"), [O, _] = v.useState(null), [F, q] = v.useState([]), [z, P] = v.useState(null), [E, T] = v.useState(!1), [$, H] = v.useState(!1), [R, B] = v.useState(null), [X, Q] = v.useState(null);
  Ae();
  const re = v.useRef(null), ce = v.useRef(0), fe = v.useRef(0), Ee = e.document(), oe = e.pageSet(), G = n === "pdf", ie = n === "svg" || G && A === "vector", me = xc.find((W) => W.id === r) ?? xc[0], ve = h.status === "ready" ? h.list : null, te = ve !== null && ve.pages.length > 1, K = tC(p, G, oe !== null), U = K === "set" && oe !== null, Y = U || !ve ? null : te ? nC(ve.pages, K === "set" ? "all" : K, g, w) : [...ve.pages], se = Y?.[0] ?? (Ee ? { width: Ee.canvas.width, height: Ee.canvas.height } : null), Pe = se ? { canvas: { width: se.width, height: se.height } } : null, Oe = Y !== null && rC(Y), xe = Y ? Y.some((W) => W.bleed) || !te && Ee !== null && cp(Ee) : Ee !== null && cp(Ee), ke = !G && Y !== null && Y.length > 1, lt = G && Pe ? wc(Pe, M) : null, Be = te && K === "selected" ? k ?? (w.size === 0 ? { kind: "empty", value: "" } : null) : null, je = h.status !== "ready" || Be !== null || Y !== null && Y.length === 0;
  function Nt(W) {
    const we = Y?.length ? Y : se ? [se] : [];
    return ie ? 1 : up(we, W);
  }
  function ze() {
    re.current && URL.revokeObjectURL(re.current), re.current = null, Q(null), P(null), _(null), q([]);
  }
  function et() {
    ce.current += 1, T(!1), ze();
  }
  async function Cn(W, we, Fe) {
    fe.current += 1;
    const On = fe.current;
    m({ status: "loading" });
    try {
      const ee = Qk(await Dd(W));
      if (On !== fe.current) return;
      const de = ee?.pages ?? [], vt = e.document()?.id, en = de.find((qe) => qe.id === we) ?? de.find((qe) => qe.id === vt) ?? de[0] ?? null, $e = oC(de, Fe);
      b(en?.id ?? null), x($e), S(Ha(dp(de, $e))), N(null), m({ status: "ready", list: ee });
    } catch (ee) {
      On === fe.current && m({ status: "failed", text: hp(ee) });
    }
  }
  function Ft(W) {
    W !== K && (et(), f(W), W === "selected" && ve && w.size === 0 && g && fn(/* @__PURE__ */ new Set([g])));
  }
  function fn(W) {
    x(W), S(ve ? Ha(dp(ve.pages, W)) : ""), N(null);
  }
  function _t(W, we) {
    et();
    const Fe = new Set(w);
    we ? Fe.add(W) : Fe.delete(W), fn(Fe);
  }
  function io(W) {
    if (et(), S(W), !ve) return;
    const we = eC(W, ve.pages.length);
    N(we.ok ? null : we.problem), we.ok ? x(new Set(we.numbers.map((Fe) => ve.pages[Fe - 1].id))) : we.problem.kind === "empty" && x(/* @__PURE__ */ new Set());
  }
  function lo() {
    if (!se || !Pe) return u("export.noProject");
    if (h.status === "loading") return u("export.pagesLoading");
    if (h.status === "failed") return "";
    if (U && oe)
      return A === "vector" ? u("export.pageSetVectorSummary", { count: ge(oe.count), set: oe.set }) : u("export.pageSetSummary", { count: ge(oe.count), set: oe.set });
    if (Be || Y && Y.length === 0) return u("export.noPages");
    if (ke && Y) {
      const $e = sC(Sc(I), Y, vv(n)), qe = $e.length > mp ? `${$e.slice(0, mp - 1).join(", ")} … ${$e.at(-1)}` : $e.join(", ");
      return `${Ge("export.batchSummary", $e.length, { format: Es(n), pages: Ha(Y.map((Xe) => Xe.number)) })} ${qe}`;
    }
    const W = qa(se, Nt(me.longEdge)), we = `${ge(W.width)} × ${ge(W.height)}`;
    if (n === "svg") return `${we} · ${u("export.svgSummary")}`;
    if (!G) return `${we} · ${u("export.imageSummary", { format: Es(n) })}`;
    const Fe = wc(Pe, M), On = Lt(Fe.pageWidthMm), ee = Lt(Fe.pageHeightMm), de = A === "vector" ? u("export.vectorPdfSummary", { width: On, height: ee }) : u("export.rasterPdfSummary", { pixels: we, width: On, height: ee }), vt = Y ?? null;
    return vt ? `${te ? Ge("export.pdfPagesNumbered", vt.length, { pages: Ha(vt.map(($e) => $e.number)) }) : Ge("export.pdfPages", vt.length)} · ${de}` : de;
  }
  v.useEffect(() => {
    const W = () => {
      const we = e.document(), Fe = e.project();
      if (!we || !Fe) {
        e.say(u("export.projectRequired"), "error");
        return;
      }
      et(), V(Sc(we.name ?? Fe)), o("png"), s(ip), i(Ba), d(!1), f("auto"), D(li), L(ci), B(Fe), H(!0), Cn(Fe, we.id, /* @__PURE__ */ new Set());
    };
    return t.current = W, window.addEventListener("assemblash:export-open", W), () => {
      window.removeEventListener("assemblash:export-open", W), t.current = null, re.current && URL.revokeObjectURL(re.current);
    };
  }, [t, e]);
  function ct(W) {
    W !== n && (et(), o(W), W === "pdf" && s("original"));
  }
  async function Qt(W) {
    if (W.preventDefault(), E || je || !W.currentTarget.reportValidity()) return;
    const we = e.document();
    if (!R || !we || !se) return;
    if (e.project() !== R) {
      Dn();
      return;
    }
    const Fe = Nt(me.longEdge), On = qa(se, Fe), ee = Es(n), de = Sc(I);
    V(de);
    const vt = ke && Y ? yv(de, Y) : de, en = {
      ...Xk({
        format: n,
        quality: a,
        pageSet: U && oe ? oe.set : null,
        pdfMode: A,
        pageSize: M
      }),
      ...G && c && xe ? { print: !0 } : {},
      ...ve && Y ? aC(ve, Y, G) : {}
    }, $e = n === "svg" && !ve?.named;
    n === "svg" && (en.format = "svg");
    const qe = Jk(n, R, we, vt, !$e);
    et();
    const Xe = ce.current, Ue = () => Xe !== ce.current;
    T(!0), await e.guard(u("export.openButton"), async () => {
      if (!Ue())
        try {
          const Te = $e ? { path: "", ...On, bytes: 0 } : await pw(R, vt, Fe, en), Ye = Te.files && Te.files.length > 1 ? Te.files : null, Bt = Ye ? Ye.length : G && Te.pages !== void 0 ? Te.pages : null;
          if (Bt !== null ? e.say(Ge("export.exportedCount", Bt, { format: ee })) : $e || e.say(u("export.exported", { width: ge(Te.width), height: ge(Te.height), format: ee })), Ue()) return;
          let pn, wr = qe.filename;
          if (Ye) {
            const xr = [];
            for (const ac of Ye) {
              const Oa = ac.path.slice(ac.path.lastIndexOf("/") + 1), mf = Oa.lastIndexOf(".");
              if (xr.push({ name: Oa, data: await Si(xi(R, Oa.slice(0, mf), Oa.slice(mf + 1)), ac) }), Ue()) return;
            }
            pn = await yC(xr), wr = `${vt}.zip`;
          } else
            pn = $e ? await il(qe.url) : await Si(qe.url, Te);
          if (Ue()) return;
          re.current = URL.createObjectURL(pn), Q({ url: re.current, filename: wr }), q(Yk(Te.warnings).map((xr) => (
            // Only a page set has pages of more than one project.
            U || xr.project !== R ? xr : { ...xr, project: null }
          )));
          const sc = xC($e || Ye ? pn.size : Te.bytes);
          P(Ye ? Ge("export.readyFiles", Ye.length, { format: ee, size: sc }) : Bt !== null ? Ge("export.readyCount", Bt, { format: ee, size: sc }) : `${ge(Te.width)} × ${ge(Te.height)} ${u("export.ready", { format: ee, size: sc })}`), $e && e.say(u("export.exported", { width: ge(Te.width), height: ge(Te.height), format: ee }));
        } catch (Te) {
          throw Ue() || (_({ code: Te instanceof Ne ? Te.code : "unexpected", text: hp(Te) }), Te instanceof Ne && (Te.code === "pageListChanged" || Te.code === "noSuchPage") && await Cn(R, g, w)), Te;
        }
    }), Ue() || T(!1);
  }
  const Do = U && oe ? oe.count : Y?.length ?? 1, br = E ? Do > 1 ? u("export.renderingPages", { count: ge(Do) }) : u("export.renderingSize", (() => {
    const W = se ? qa(se, Nt(me.longEdge)) : { width: 0, height: 0 };
    return { width: ge(W.width), height: ge(W.height) };
  })()) : z ?? lo(), Oo = te && ve ? [
    { id: "this", icon: "ph-file", label: u("export.pagesCurrent", { page: ge(ve.pages.find((W) => W.id === g)?.number ?? 1) }) },
    { id: "selected", icon: "ph-check-square", label: u("export.pagesSelected") },
    { id: "all", icon: "ph-files", label: Ge("export.pagesAll", ve.pages.length) }
  ] : [{ id: "this", icon: "ph-file", label: u("export.pagesThis") }];
  G && oe && Oo.push({ id: "set", icon: "ph-stack", label: u("export.pagesSet", { count: ge(oe.count), set: oe.set }) });
  const Dn = () => {
    fe.current += 1, H(!1), et();
  };
  return /* @__PURE__ */ l.jsx(ft, { id: "export-dialog", "data-state": $ ? "open" : "closed", opened: $, onClose: Dn, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, children: /* @__PURE__ */ l.jsx("div", { className: "export-mantine-root", children: /* @__PURE__ */ l.jsx("form", { id: "export-form", onSubmit: (W) => {
    Qt(W);
  }, children: /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
    /* @__PURE__ */ l.jsxs(Se, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: u("export.eyebrow") }),
        /* @__PURE__ */ l.jsx(J, { component: "h2", fw: 700, size: "lg", children: u("export.title") })
      ] }),
      /* @__PURE__ */ l.jsx(ne, { type: "button", variant: "subtle", "aria-label": u("common.close"), onClick: Dn, children: "×" })
    ] }),
    /* @__PURE__ */ l.jsxs(pe, { gap: "xs", children: [
      /* @__PURE__ */ l.jsxs(Se, { gap: "xs", role: "group", "aria-label": u("export.presets"), id: "export-presets", children: [
        /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: u("export.presets") }),
        [
          ["png", "original", u("export.original")],
          ["jpeg", "2k", "2K"],
          ["png", "4k", "4K"],
          ["pdf", "original", u("export.original")]
        ].map(([W, we, Fe]) => /* @__PURE__ */ l.jsxs(
          ne,
          {
            "data-preset": W + "-" + we,
            type: "button",
            size: "compact-xs",
            disabled: E,
            variant: "light",
            onClick: () => {
              ct(W), s(we), i(Ba), d(!1), p === "set" && f("auto"), D(li), L(ci), et();
            },
            children: [
              Es(W),
              " · ",
              Fe
            ]
          },
          W + we
        ))
      ] }),
      /* @__PURE__ */ l.jsx(J, { fw: 600, children: u("export.format") }),
      /* @__PURE__ */ l.jsx(Un, { id: "export-formats", role: "radiogroup", "aria-label": u("export.format"), cols: { base: 2, xs: 3, md: 5 }, spacing: "xs", onKeyDown: Ns, children: gv.map((W) => /* @__PURE__ */ l.jsx(tn, { component: "button", type: "button", "data-format": W.id, role: "radio", "aria-checked": n === W.id, withBorder: !0, p: "xs", style: Cs(n === W.id), onClick: () => ct(W.id), children: /* @__PURE__ */ l.jsxs(pe, { gap: 4, children: [
        /* @__PURE__ */ l.jsxs(Se, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx("b", { children: W.label })
        ] }),
        /* @__PURE__ */ l.jsx(J, { size: "xs", children: u(W.detail) })
      ] }) }, W.id)) })
    ] }),
    $ && h.status === "failed" && R ? /* @__PURE__ */ l.jsx(cC, { text: h.text, retry: () => {
      et(), Cn(R, g ?? Ee?.id ?? null, w);
    } }) : null,
    $ && R && Oo.length > 1 ? /* @__PURE__ */ l.jsx(
      dC,
      {
        project: R,
        pages: ve?.pages ?? [],
        options: Oo,
        scope: te || K === "set" ? K : "this",
        selected: w,
        range: C,
        problem: Be,
        choiceStyle: Cs,
        onKeyDown: Ns,
        onScope: Ft,
        onToggle: _t,
        onRange: io
      }
    ) : null,
    n === "pdf" ? /* @__PURE__ */ l.jsxs(pe, { gap: "xs", children: [
      /* @__PURE__ */ l.jsx(J, { fw: 600, children: u("export.pdfMode") }),
      /* @__PURE__ */ l.jsx(Un, { id: "export-pdf-mode", role: "radiogroup", "aria-label": u("export.pdfMode"), cols: 2, spacing: "xs", onKeyDown: Ns, children: qk.map((W) => /* @__PURE__ */ l.jsx(tn, { component: "button", type: "button", "data-pdf-mode": W.id, role: "radio", "aria-checked": A === W.id, withBorder: !0, p: "xs", style: Cs(A === W.id), onClick: () => {
        et(), D(W.id);
      }, children: /* @__PURE__ */ l.jsxs(pe, { gap: 4, children: [
        /* @__PURE__ */ l.jsxs(Se, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx("b", { children: u(W.label) })
        ] }),
        /* @__PURE__ */ l.jsx(J, { size: "xs", children: u(W.detail) })
      ] }) }, W.id)) })
    ] }) : null,
    n === "pdf" ? /* @__PURE__ */ l.jsxs(pe, { gap: "xs", children: [
      /* @__PURE__ */ l.jsx(J, { fw: 600, children: u("export.pageSize") }),
      /* @__PURE__ */ l.jsx(Un, { id: "export-page-size", role: "radiogroup", "aria-label": u("export.pageSize"), cols: { base: 2, xs: 4 }, spacing: "xs", onKeyDown: Ns, children: Uk.map((W) => {
        const we = Pe ? wc(Pe, W.id) : null;
        return /* @__PURE__ */ l.jsx(tn, { component: "button", type: "button", "data-page-size": W.id, role: "radio", "aria-checked": M === W.id, withBorder: !0, p: "xs", style: Cs(M === W.id), onClick: () => {
          et(), L(W.id);
        }, children: /* @__PURE__ */ l.jsxs(pe, { gap: 4, children: [
          /* @__PURE__ */ l.jsxs(Se, { gap: "xs", wrap: "nowrap", children: [
            /* @__PURE__ */ l.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ l.jsx("b", { children: u(W.label) })
          ] }),
          /* @__PURE__ */ l.jsx(J, { size: "xs", children: we ? u("export.pageSizeMm", { width: Lt(we.pageWidthMm), height: Lt(we.pageHeightMm) }) : "" })
        ] }) }, W.id);
      }) }),
      lt && se ? /* @__PURE__ */ l.jsx(
        jC,
        {
          layout: lt,
          page: se,
          note: Oe && Y ? u("export.pagesMixed", { page: ge(Y[0].number) }) : null
        }
      ) : null
    ] }) : null,
    /* @__PURE__ */ l.jsxs(pe, { id: "export-resolution-row", "aria-disabled": ie, gap: "xs", children: [
      /* @__PURE__ */ l.jsx(J, { fw: 600, children: u("export.resolution") }),
      /* @__PURE__ */ l.jsx(Se, { id: "export-options", role: "radiogroup", "aria-label": u("export.resolution"), "aria-disabled": ie, grow: !0, onKeyDown: Ns, children: xc.map((W) => {
        const we = se ? qa(se, up(Y?.length ? Y : [se], W.longEdge)) : null;
        return /* @__PURE__ */ l.jsx(tn, { component: "button", type: "button", "data-resolution": W.id, disabled: ie, role: "radio", "aria-checked": r === W.id && !ie, withBorder: !0, p: "xs", style: Cs(r === W.id && !ie, ie), onClick: () => {
          s(W.id), et();
        }, children: /* @__PURE__ */ l.jsxs(pe, { gap: 4, children: [
          /* @__PURE__ */ l.jsxs(Se, { gap: "xs", children: [
            /* @__PURE__ */ l.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ l.jsx("b", { children: W.id === "original" ? u("export.original") : W.id === "8k" ? u("export.resolution8k") : W.label })
          ] }),
          /* @__PURE__ */ l.jsx(J, { size: "sm", children: we ? `${ge(we.width)} × ${ge(we.height)}` : u(W.id === "original" ? "export.documentSize" : `export.longEdge${W.id}`) })
        ] }) }, W.id);
      }) })
    ] }),
    n === "jpeg" ? /* @__PURE__ */ l.jsx(Kr, { id: "export-quality", label: u("export.quality"), description: u("export.qualityHint"), value: a, min: 1, max: 100, step: 1, clampBehavior: "strict", allowDecimal: !1, required: !0, onChange: (W) => {
      et(), i(typeof W == "number" ? W : Number(W) || Ba);
    } }) : null,
    n === "pdf" && xe ? /* @__PURE__ */ l.jsx(kn, { id: "export-print", label: u("export.print"), description: u("export.printHint"), checked: c, onChange: (W) => {
      et(), d(W.currentTarget.checked);
    } }) : null,
    /* @__PURE__ */ l.jsx(Qe, { id: "export-name", label: u("export.fileName"), value: I, onChange: (W) => {
      et(), V(W.currentTarget.value);
    }, pattern: "[A-Za-z0-9_-]+", maxLength: 60, required: !0 }),
    F.length > 0 ? /* @__PURE__ */ l.jsx(tn, { id: "export-warnings", role: "status", "aria-label": u("export.warningsLabel"), withBorder: !0, p: "sm", style: {
      backgroundColor: "var(--color-surface-subtle)",
      color: "var(--color-ink)",
      borderColor: "var(--color-line)",
      borderLeft: "3px solid var(--color-accent)"
    }, children: /* @__PURE__ */ l.jsxs(pe, { gap: 6, children: [
      /* @__PURE__ */ l.jsxs(Se, { gap: "xs", wrap: "nowrap", children: [
        /* @__PURE__ */ l.jsx("i", { className: "ph ph-warning", "aria-hidden": "true", style: { color: "var(--color-accent)" } }),
        /* @__PURE__ */ l.jsx(J, { size: "sm", fw: 600, children: Ge("export.vectorFallbackHeading", F.length) })
      ] }),
      /* @__PURE__ */ l.jsx("ul", { style: { margin: 0, paddingLeft: "1.25rem", fontSize: "var(--text-sm)" }, children: F.map((W, we) => /* @__PURE__ */ l.jsx(
        "li",
        {
          "data-warning-code": "pdfVectorFallback",
          "data-warning-page": W.page ?? "",
          "data-warning-layer": W.layerId ?? "",
          "data-warning-project": W.project ?? "",
          children: SC(W)
        },
        `${W.page ?? ""}-${W.project ?? ""}-${W.layerId ?? ""}-${we}`
      )) })
    ] }) }) : null,
    O ? /* @__PURE__ */ l.jsx(J, { id: "export-error", role: "alert", c: "red", fw: 500, "data-error-code": O.code, children: O.text }) : null,
    /* @__PURE__ */ l.jsxs("div", { className: "export-footer", children: [
      /* @__PURE__ */ l.jsx(J, { id: "export-summary", "aria-live": "polite", size: "sm", fw: 500, children: br }),
      /* @__PURE__ */ l.jsxs(Se, { justify: "flex-end", gap: "xs", children: [
        /* @__PURE__ */ l.jsxs(ne, { id: "export-download", component: "a", href: X?.url ?? "#", download: X?.filename, hidden: !X, variant: "default", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
          " ",
          u("common.download")
        ] }),
        /* @__PURE__ */ l.jsx(ne, { id: "export-cancel", type: "button", variant: "default", onClick: Dn, children: u("common.cancel") }),
        /* @__PURE__ */ l.jsxs(ne, { id: "export-confirm", type: "submit", loading: E, disabled: je, value: "default", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${E ? "ph-circle-notch" : "ph-export"}`, "aria-hidden": "true" }),
          " ",
          E ? u("export.rendering") : u("export.confirm", { format: Es(n) })
        ] })
      ] })
    ] })
  ] }) }) }) });
}
function CC(e) {
  const t = wC("export-dialog-mount"), n = { current: null };
  return He("export", t, /* @__PURE__ */ l.jsx(kC, { host: e, controller: n })), { open: () => {
    n.current ? n.current() : queueMicrotask(() => n.current?.());
  } };
}
function gp(e, t, n) {
  const o = n * Math.PI / 180, r = Math.sin(o), s = Math.cos(o);
  return { x: e * s - t * r, y: e * r + t * s };
}
function Iu(e) {
  const t = e.rotation * Math.PI / 180, n = Math.abs(Math.sin(t)), o = Math.abs(Math.cos(t)), r = e.width * o + e.height * n, s = e.width * n + e.height * o, a = e.x + e.width / 2, i = e.y + e.height / 2;
  return {
    x: a - r / 2,
    y: i - s / 2,
    width: r,
    height: s
  };
}
function Vl(e) {
  if (e.length === 0) return { x: 0, y: 0, width: 0, height: 0 };
  const t = e.map(Iu), n = Math.min(...t.map((a) => a.x)), o = Math.min(...t.map((a) => a.y)), r = Math.max(...t.map((a) => a.x + a.width)), s = Math.max(...t.map((a) => a.y + a.height));
  return { x: n, y: o, width: r - n, height: s - o };
}
function EC(e, t) {
  const n = e.width ?? 0, o = e.height ?? 0;
  if (!(n > 0) || !(o > 0)) return { width: 300, height: 200 };
  const r = Math.min(t.width / n, t.height / o, 1);
  return {
    width: Math.max(1, Math.round(n * r)),
    height: Math.max(1, Math.round(o * r))
  };
}
function wv(e, t, n, o = !1) {
  const r = n.width / (o ? t.width : Math.max(1, t.width)), s = n.height / (o ? t.height : Math.max(1, t.height)), a = n.x + (e.x + e.width / 2 - t.x) * r, i = n.y + (e.y + e.height / 2 - t.y) * s, c = o ? e.width * r : Math.max(1, e.width * r), d = o ? e.height * s : Math.max(1, e.height * s);
  return {
    x: a - c / 2,
    y: i - d / 2,
    width: c,
    height: d
  };
}
function jc(e) {
  const t = new DataView(new ArrayBuffer(8));
  return t.setFloat64(0, e), t.setBigUint64(0, t.getBigUint64(0) + 1n), t.getFloat64(0);
}
function NC(e, t, n, o, r, s, a = [e]) {
  if (![e.x, e.y, e.width, e.height, t, o, r].every(Number.isFinite)) return null;
  const i = n.includes("e") ? 1 : n.includes("w") ? -1 : 0, c = n.includes("s") ? 1 : n.includes("n") ? -1 : 0, d = gp(o, r, -t), p = i * d.x * (s.centre ? 2 : 1), f = c * d.y * (s.centre ? 2 : 1);
  if (p === 0 && f === 0) return { ...e };
  if (!(e.width > 0 && e.height > 0) || a.length === 0 || a.some((M) => !Number.isFinite(M.width) || !Number.isFinite(M.height) || M.width <= 0 || M.height <= 0)) return null;
  const h = 1 + p / e.width, m = 1 + f / e.height;
  if (![h, m].every(Number.isFinite)) return null;
  const g = Math.max(...a.map((M) => Math.min(1, M.width) / M.width)), b = Math.max(...a.map((M) => Math.min(1, M.height) / M.height));
  let w, x;
  if (s.ratio) {
    const M = i && c ? Math.abs(h - 1) >= Math.abs(m - 1) ? h : m : i ? h : m;
    w = x = Math.max(M, g, b);
  } else
    w = i ? Math.max(h, g) : 1, x = c ? Math.max(m, b) : 1;
  for (let M = 0; M < 4; M += 1) {
    const L = a.some((V) => V.width * w < Math.min(1, V.width)), I = a.some((V) => V.height * x < Math.min(1, V.height));
    if (!L && !I) break;
    s.ratio ? w = x = jc(w) : (L && (w = jc(w)), I && (x = jc(x)));
  }
  if (w === 1 && x === 1) return { ...e };
  const C = e.width * w, S = e.height * x, k = gp(
    s.centre ? 0 : i * (C - e.width) / 2,
    s.centre ? 0 : c * (S - e.height) / 2,
    t
  ), N = {
    x: e.x + e.width / 2 + k.x - C / 2,
    y: e.y + e.height / 2 + k.y - S / 2,
    width: C,
    height: S
  };
  if (t === 0 && (N.x = s.centre || i === 0 ? e.x + (e.width - C) / 2 : i > 0 ? e.x : e.x + e.width - C, N.y = s.centre || c === 0 ? e.y + (e.height - S) / 2 : c > 0 ? e.y : e.y + e.height - S), !Object.values(N).every(Number.isFinite) || C <= 0 || S <= 0) return null;
  const A = N.width / e.width, D = N.height / e.height;
  return a.some((M) => {
    const L = M.width * A, I = M.height * D;
    return !Number.isFinite(L) || !Number.isFinite(I) || L < Math.min(1, M.width) || I < Math.min(1, M.height);
  }) ? null : N;
}
function PC(e, t) {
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
function TC(e, t, n) {
  const o = (e.transform.rotation ?? 0) * Math.PI / 180, r = Math.cos(o), s = Math.sin(o), a = e.transform.flipHorizontal ? -1 : 1, i = e.transform.flipVertical ? -1 : 1, c = (n.width - t.width) / 2, d = (n.height - t.height) / 2, p = n.x - t.x, f = n.y - t.y;
  if (e.type === "text" || e.type === "group") {
    const k = r * a * c - s * i * d, N = s * a * c + r * i * d, A = e.type === "group" && (a < 0 || i < 0), D = [1, 0, 0, 1, p + (A ? 0 : c) - k, f + (A ? 0 : d) - N];
    return D.every(Number.isFinite) ? D : null;
  }
  const h = n.width / t.width, m = n.height / t.height, g = r * r * h + s * s * m, b = r * s * (h - m), w = s * s * h + r * r * m, x = t.x + t.width / 2, C = t.y + t.height / 2, S = [g, b, b, w, n.x + n.width / 2 - g * x - b * C, n.y + n.height / 2 - b * x - w * C];
  return S.every(Number.isFinite) ? S : null;
}
class xv {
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
function MC(e, t, n, o) {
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
    const g = (w) => Math.hypot(w.clientX - d.x, w.clientY - d.y) > 3, b = (w) => {
      const x = Math.min(c.right, Math.max(c.left, w.clientX)), C = Math.min(c.bottom, Math.max(c.top, w.clientY));
      return {
        left: Math.min(d.x, x),
        top: Math.min(d.y, C),
        right: Math.max(d.x, x),
        bottom: Math.max(d.y, C)
      };
    };
    window.addEventListener("pointermove", (w) => {
      if (w.pointerId !== a.pointerId || !h && !g(w)) return;
      if (!i || !n()) return m();
      h || (h = document.createElement("div"), h.className = "selection-marquee", t.append(h));
      const x = b(w);
      h.style.left = `${100 * (x.left - c.left) / c.width}%`, h.style.top = `${100 * (x.top - c.top) / c.height}%`, h.style.width = `${100 * (x.right - x.left) / c.width}%`, h.style.height = `${100 * (x.bottom - x.top) / c.height}%`;
    }, f), window.addEventListener("pointerup", (w) => {
      if (w.pointerId !== a.pointerId || (m(), w.button !== 0 || !n())) return;
      if (!h && !g(w)) {
        s(document.elementFromPoint(w.clientX, w.clientY)) && o([], !1);
        return;
      }
      if (!i) return;
      const x = b(w), C = [...t.querySelectorAll(".layer-hitbox")].filter((S) => {
        const k = S.getBoundingClientRect();
        return k.right >= x.left && k.left <= x.right && k.bottom >= x.top && k.top <= x.bottom;
      }).map((S) => S.dataset.id).filter((S) => !!S);
      o(C, a.shiftKey);
    }, f), window.addEventListener("pointercancel", m, f), window.addEventListener("blur", m, f), window.addEventListener("wheel", m, { ...f, capture: !0, passive: !0 }), window.addEventListener("pointerdown", m, { ...f, capture: !0 });
  }), () => r?.();
}
const kc = ["context.duplicate", "context.lock", "context.unlock", "context.bringForward", "context.sendBackward", "context.delete"];
function IC({ commands: e, protectedLayer: t, presses: n }) {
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
function RC(e, t, n, o) {
  let r = 0;
  const s = () => {
    r = 0, e.style.pointerEvents = "";
    const c = t.querySelector(".handle-box")?.getBoundingClientRect(), d = e.firstElementChild;
    if (!c || !d) {
      e.hidden = !0;
      return;
    }
    e.hidden = !1;
    const p = t.getBoundingClientRect(), f = n(), h = p.left + f.left, m = p.left + t.clientWidth - f.right, g = p.top + f.top, b = p.top + t.clientHeight - f.bottom, { width: w, height: x } = d.getBoundingClientRect(), C = c.top - x - 46, S = c.bottom + 14, k = C >= g ? C : S;
    if (c.right <= h || c.left >= m || c.bottom <= g || c.top >= b || w > m - h || k + x > b) {
      e.hidden = !0;
      return;
    }
    const N = Math.max(h, Math.min(m - w, (c.left + c.right - w) / 2));
    e.style.left = `${Math.round(N - p.left)}px`, e.style.top = `${Math.round(k - p.top)}px`;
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
      const p = c.filter((f) => f.kind === "item" && kc.includes(f.key));
      p.sort((f, h) => kc.indexOf(f.key) - kc.indexOf(h.key)), i = He("selection-tools", e, /* @__PURE__ */ l.jsx(IC, { commands: p, protectedLayer: d, presses: o })), a();
    }
  };
}
function AC(e, t, n) {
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
  }), p = (m, g, b) => {
    g.up = !0, b || requestAnimationFrame(() => {
      o.get(m) === g && c(m);
    });
  }, f = (m) => m.key === " " || m.code === "Space" ? "Space" : m.key === "Enter" ? "Enter" : null, h = (m, g) => {
    o.set(m, { button: g, command: t(g), held: !0, up: !1 });
  };
  return window.addEventListener("pointerdown", (m) => {
    r = null, d(), c(m.pointerId);
  }, !0), window.addEventListener("pointerup", (m) => {
    const g = o.get(m.pointerId);
    g && (g.button.contains(document.elementFromPoint(m.clientX, m.clientY)) ? p(m.pointerId, g, m.pointerType !== "mouse") : c(m.pointerId));
  }, !0), window.addEventListener("pointercancel", (m) => c(m.pointerId), !0), window.addEventListener("pointermove", (m) => {
    m.pointerType === "mouse" && m.buttons === 0 && c(m.pointerId);
  }, !0), window.addEventListener("keydown", (m) => {
    const g = f(m);
    r = null, !m.repeat && (d(), g && c(g));
  }, !0), window.addEventListener("keyup", (m) => {
    const g = f(m);
    if (g === "Enter" && c(g), g !== "Space") return;
    const b = e(m.target), w = o.get(g);
    b ? s(g) : r = null, w && w.button === b ? p(g, w, !1) : c(g);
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
      const b = f(m);
      b === "Enter" && s(b), b && !m.repeat && h(b, g);
    },
    click(m) {
      const g = e(m.target);
      if (!g) return;
      if (!m.isTrusted) {
        t(g)?.run();
        return;
      }
      const b = m instanceof PointerEvent && m.pointerId >= 0 ? m.pointerId : null, w = b === null && m.detail > 0 ? [...o].filter(([S, k]) => typeof S == "number" && k.button === g).at(-1)?.[0] : void 0, x = b ?? w ?? r;
      if (r = null, x === null) {
        t(g)?.run();
        return;
      }
      const C = o.get(x);
      if (C)
        try {
          C.button === g && C.command?.run();
        } finally {
          c(x);
        }
    },
    held: a,
    commands: () => [...o.values()].flatMap(({ command: m }) => m ? [m] : [])
  };
}
const LC = 0.1, $C = 8, DC = [0.125, 0.1768, 0.25, 0.3536, 0.5, 0.7071, 1], OC = 2048, zC = 4096, FC = 32;
function Ai(e) {
  return Number.isFinite(e) ? Math.min($C, Math.max(LC, e)) : 1;
}
function Sv(e, t, n = OC) {
  const o = Math.max(e.width, e.height), r = DC, s = Number.isFinite(t) && t > 0 ? Math.min(1, t) : 1;
  let a = r.find((i) => i >= s - 1e-9) ?? 1;
  if (Number.isFinite(o) && o > 0 && o * a > n) {
    const i = r.filter((c) => o * c <= n);
    a = i.length > 0 ? i[i.length - 1] : Math.max(1e-4, Math.floor(n / o * 1e4) / 1e4);
  }
  return a;
}
function jv(e, t) {
  return Number.isFinite(t) && t > e * 1.001;
}
function kv(e, t, n) {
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
function Cv(e, t, n, o = 0, r = zC) {
  if (![e.width, e.height, t.x, t.y, t.width, t.height, n].every(Number.isFinite) || e.width <= 0 || e.height <= 0 || t.width <= 0 || t.height <= 0 || n <= 0) return null;
  let s = Math.fround(Math.min(n, FC));
  const a = Math.min(e.width, t.x + t.width) - Math.max(0, t.x), i = Math.min(e.height, t.y + t.height) - Math.max(0, t.y);
  if (a <= 0 || i <= 0) return null;
  const c = Math.max(a, i) * s;
  if (c > r - 2 && (s = Math.fround(s * ((r - 2) / c))), !(s > 0)) return null;
  const d = (b, w, x) => {
    const C = Math.floor(x * s + 1e-9);
    if (C < 1) return null;
    const S = Math.min(C, Math.max(0, Math.floor(b * s + 1e-9))), k = Math.min(C, Math.max(0, Math.ceil((b + w) * s - 1e-9)));
    if (k <= S) return null;
    const N = Math.max(0, Math.floor((r - (k - S)) / 2)), A = Math.max(0, Math.min(Math.round(o), N));
    return { from: Math.max(0, S - A), to: Math.min(C, k + A) };
  }, p = d(t.x, t.width, e.width), f = d(t.y, t.height, e.height);
  if (!p || !f) return null;
  const h = (b, w, x) => {
    const C = b / s;
    let S = (w - b) / s;
    for (let k = 0; k < 8 && C + S > x; k += 1) S *= 1 - 2 ** -52;
    return C + S > x && (S = Math.max(0, x - C) * (1 - 2 ** -40)), { start: C, length: S };
  }, m = h(p.from, p.to, e.width), g = h(f.from, f.to, e.height);
  return m.length <= 0 || g.length <= 0 ? null : {
    x: m.start,
    y: g.start,
    w: m.length,
    h: g.length,
    scale: s,
    pixels: {
      x: p.from,
      y: f.from,
      width: p.to - p.from,
      height: f.to - f.from
    }
  };
}
function Ev(e, t, n, o = 0) {
  const r = Math.max(0, t.x), s = Math.max(0, t.y), a = Math.min(n.width, t.x + t.width), i = Math.min(n.height, t.y + t.height);
  return e.x <= r + o && e.y <= s + o && e.x + e.w >= a - o && e.y + e.h >= i - o;
}
function Ru(e, t) {
  const n = e.width >= e.height, o = n ? e.width : e.height, r = Math.max(1, Math.round(o * t)), s = r / o;
  return {
    width: n ? r : e.width * s,
    height: n ? e.height * s : r,
    scale: s
  };
}
function Nv(e, t, n, o) {
  const r = Number.isFinite(o) && o > 0 ? o : 1, s = (d) => Math.floor(d * r + 1e-6) / r, a = (d, p, f, h) => {
    const m = Math.max(0, p - f - h), g = Math.max(0, m - Math.max(0, Math.min(n, m / 2))), b = d + f;
    return { before: Math.max(0, s(b + g) - b), after: s(g) };
  }, i = a(e.left, e.width, t.left, t.right), c = a(e.top, e.height, t.top, t.bottom);
  return { left: i.before, right: i.after, top: c.before, bottom: c.after };
}
function _C(e, t, n, o) {
  const r = (s, a, i, c, d) => {
    const p = s + c;
    return { min: Math.min(p, s + a - d - i), max: p };
  };
  return {
    left: r(e.left, e.width, t.width, n.left + o.left, n.right + o.right),
    top: r(e.top, e.height, t.height, n.top + o.top, n.bottom + o.bottom)
  };
}
function BC(e) {
  if (typeof e != "string") return !1;
  const t = /^v?(\d+)\.(\d+)\.(\d+)(?![\d.])/.exec(e.trim());
  if (!t) return !1;
  const [n, o, r] = [Number(t[1]), Number(t[2]), Number(t[3])];
  return n !== 1 ? n > 1 : o !== 16 ? o > 16 : r >= 1;
}
function VC(e) {
  const t = [137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82];
  if (e.length < 24 || t.some((o, r) => e[r] !== o)) return null;
  const n = (o) => (e[o] << 24 | e[o + 1] << 16 | e[o + 2] << 8 | e[o + 3]) >>> 0;
  return { width: n(16), height: n(20) };
}
function vp(e, t) {
  return Math.abs(e.width - t.width) <= 1 && Math.abs(e.height - t.height) <= 1;
}
const HC = "Aa Bb 0123", kr = /* @__PURE__ */ new Map(), Jc = /* @__PURE__ */ new WeakMap(), Zc = /* @__PURE__ */ new WeakSet();
function qC(e) {
  let t = kr.get(e);
  if (!t && (t = il(e).catch((n) => {
    throw kr.delete(e), n;
  }), kr.set(e, t), kr.size > 64)) {
    const n = kr.keys().next().value;
    n && kr.delete(n);
  }
  return t;
}
function Qc(e) {
  for (const t of e.querySelectorAll("img[data-font-specimen]")) {
    const n = Jc.get(t);
    n && URL.revokeObjectURL(n), Jc.delete(t), Zc.add(t), t.removeAttribute("src");
  }
}
function UC(e, t, n) {
  const o = window.document.createElement("span");
  o.className = "font-specimen";
  const r = window.document.createElement("img");
  r.className = "font-specimen-image", r.dataset.fontSpecimen = "", r.alt = "", r.setAttribute("aria-hidden", "true");
  const s = window.document.createElement("span");
  s.className = "font-specimen-status", s.hidden = !0, o.append(r, s), e.append(o), qC(t).then((a) => {
    if (!r.isConnected || Zc.has(r)) return;
    const i = URL.createObjectURL(a);
    Jc.set(r, i), r.src = i, s.hidden = !0;
  }).catch(() => {
    !r.isConnected || Zc.has(r) || (s.textContent = u(n), s.hidden = !1);
  });
}
function WC(e) {
  return e.find((t) => t.weight === 400 && t.style === "normal") ?? e.find((t) => t.style === "normal") ?? e[0] ?? null;
}
function Pv(e, t, n = HC) {
  UC(e, zc(t, n), "fonts.previewUnavailable");
}
function Tv(e, t) {
  return t.filter((n) => n.family === e).sort((n, o) => n.weight - o.weight);
}
let KC = 0;
function GC({ host: e, value: t, disabled: n, label: o, onCommit: r }) {
  const s = v.useMemo(() => ({ initialFamily: t, initialDisabled: n }), []);
  return v.useEffect(() => {
    s.setFamily?.(t), s.setDisabled?.(n);
  }, [s, t, n]), s.label = o, /* @__PURE__ */ l.jsx("span", { className: "font-selector", children: /* @__PURE__ */ l.jsx(Mv, { host: e, actions: s, onCommit: r }) });
}
let YC = 0;
function XC(e, t) {
  const n = e.trim().toLowerCase();
  return n ? t.families.find((o) => o.toLowerCase() === n) ?? null : null;
}
function JC({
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
      return t && Pv(i, t), () => Qc(i);
  }, [t]), /* @__PURE__ */ l.jsx("li", { ref: a, id: r, "data-family": e, className: n ? "active" : void 0, "aria-selected": o, onMouseDown: s, children: /* @__PURE__ */ l.jsxs(Re.Option, { value: e, active: n, selected: o, children: [
    /* @__PURE__ */ l.jsx("span", { className: "font-selector-family", children: e }),
    /* @__PURE__ */ l.jsx(J, { component: "span", size: "xs", c: "dimmed", className: "font-selector-faces", children: t ? `${t.style === "italic" ? u("fonts.styleItalic") : u("fonts.styleNormal")} ${ge(t.weight)}` : u("fonts.facesUnknown") }),
    !t && /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", children: u("fonts.previewUnavailable") })
  ] }) });
}
function Mv({
  host: e,
  onCommit: t,
  actions: n
}) {
  Ae();
  const [o, r] = v.useState(n.initialFamily), [s, a] = v.useState(!1), [i, c] = v.useState(n.initialDisabled), [d, p] = v.useState(-1), f = v.useRef(null), h = v.useRef(""), m = v.useMemo(() => `font-selector-options-${++YC}`, []), g = pu({
    loop: !0,
    onDropdownClose: () => p(-1)
  }), b = e.store(), w = o.trim().toLowerCase(), x = w ? b.families.filter((M) => M.toLowerCase().includes(w)) : b.families, C = v.useCallback(() => {
    g.closeDropdown(), p(-1);
  }, [g]), S = v.useCallback((M) => {
    h.current = M, r(M), a(!1), C(), f.current?.blur(), t(M);
  }, [C, t]), k = v.useCallback(() => {
    C();
    const M = f.current?.value.trim() ?? "";
    if (!M || M.toLowerCase() === h.current.toLowerCase()) return;
    const L = XC(M, e.store());
    if (!L) {
      a(!0);
      return;
    }
    h.current = L, r(L), a(!1), t(L);
  }, [C, e, t]), N = v.useCallback(() => {
    r(f.current?.value ?? ""), a(!1), p(-1), g.openDropdown();
  }, [g]), A = v.useCallback((M) => {
    f.current = M, M && (M.onfocus = () => qn.flushSync(() => N()), M.onblur = k, M.oninput = () => {
      qn.flushSync(() => {
        r(M.value), a(!1), p(-1), g.openDropdown();
      });
    }, M.onkeydown = (L) => qn.flushSync(() => D(L)));
  }, [n, k, N, D]);
  n.setFamily = (M) => {
    h.current = M, r(M), a(!1);
  }, n.setDisabled = (M) => {
    c(M), M && C();
  };
  function D(M) {
    if (M.key === "ArrowDown" || M.key === "ArrowUp") {
      M.preventDefault(), g.dropdownOpened || g.openDropdown(), x.length && p((L) => {
        const I = M.key === "ArrowDown" ? 1 : -1;
        return (L + I + x.length) % x.length;
      });
      return;
    }
    if (M.key === "Enter" && g.dropdownOpened && d >= 0) {
      const L = x[d];
      L && (M.preventDefault(), S(L));
      return;
    }
    M.key === "Escape" && g.dropdownOpened && (M.preventDefault(), M.stopPropagation(), C());
  }
  return v.useLayoutEffect(() => {
    d < 0 || document.getElementById(`${m}-${d}`)?.scrollIntoView({ block: "nearest" });
  }, [d, m]), /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs(
      Re,
      {
        store: g,
        onOptionSubmit: S,
        position: "bottom-start",
        offset: 4,
        withinPortal: !1,
        floatingStrategy: "fixed",
        shadow: "md",
        onDismiss: () => C(),
        children: [
          /* @__PURE__ */ l.jsx(Re.Target, { withKeyboardNavigation: !1, withAriaAttributes: !1, children: /* @__PURE__ */ l.jsx(
            Qe,
            {
              ref: A,
              value: o,
              autoComplete: "off",
              disabled: i,
              role: "combobox",
              "aria-autocomplete": "list",
              "aria-label": n.label ?? u("editor.fontFamily"),
              "aria-expanded": g.dropdownOpened,
              "aria-controls": m,
              "aria-activedescendant": d >= 0 ? `${m}-${d}` : void 0,
              onChange: (M) => {
                r(M.currentTarget.value), a(!1), p(-1), g.openDropdown();
              }
            }
          ) }),
          /* @__PURE__ */ l.jsxs(
            Re.Dropdown,
            {
              className: "font-selector-list",
              hidden: !g.dropdownOpened,
              "aria-labelledby": `${m}-heading`,
              children: [
                /* @__PURE__ */ l.jsx(J, { component: "p", size: "xs", fw: 700, c: "dimmed", id: `${m}-heading`, className: "font-selector-heading", "data-i18n": "fonts.selectorHeading", children: u("fonts.selectorHeading") }),
                /* @__PURE__ */ l.jsxs(Re.Options, { id: m, role: "listbox", children: [
                  x.map((M, L) => {
                    const I = Tv(M, b.faces);
                    return /* @__PURE__ */ l.jsx(
                      JC,
                      {
                        id: `${m}-${L}`,
                        family: M,
                        face: WC(I),
                        active: L === d,
                        selected: L === d,
                        onMouseDown: (V) => {
                          V.preventDefault(), S(M);
                        }
                      },
                      M
                    );
                  }),
                  x.length === 0 && /* @__PURE__ */ l.jsx(Re.Empty, { className: "font-selector-none", children: /* @__PURE__ */ l.jsx(J, { component: "span", size: "xs", c: "dimmed", "data-i18n": "fonts.noFamilyMatches", children: u("fonts.noFamilyMatches") }) })
                ] })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ l.jsx(J, { component: "p", size: "xs", c: "dimmed", className: "font-selector-message", "data-i18n": "fonts.notInstalled", hidden: !s, children: u("fonts.notInstalled") })
  ] });
}
function ZC(e, t) {
  const n = window.document.createElement("span");
  n.className = "font-selector";
  const o = {
    initialFamily: "",
    initialDisabled: !1
  }, r = He(
    `font-selector-${++KC}`,
    n,
    /* @__PURE__ */ l.jsx(Mv, { host: e, onCommit: t, actions: o })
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
const yp = "Aa Bb 0123";
function Ps(e) {
  if (e.length <= 1) return e[0] ?? "";
  const t = No();
  return new Intl.ListFormat(t === "pseudo" ? "en" : t, {
    style: "long",
    type: "conjunction"
  }).format(e);
}
function bp(e) {
  const t = e / 1048576;
  return t >= 10 ? `${ge(Math.round(t))} MB` : `${ge(Math.max(0.1, Math.round(t * 10) / 10))} MB`;
}
const Cr = /* @__PURE__ */ new Map();
function QC(e) {
  let t = Cr.get(e);
  if (!t && (t = il(e).catch((n) => {
    throw Cr.delete(e), n;
  }), Cr.set(e, t), Cr.size > 64)) {
    const n = Cr.keys().next().value;
    n && Cr.delete(n);
  }
  return t;
}
function wp({
  url: e,
  unavailable: t,
  generation: n
}) {
  const [o, r] = v.useState(""), [s, a] = v.useState(!1);
  return v.useEffect(() => {
    let i = !0, c = "";
    return r(""), a(!1), QC(e).then((d) => {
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
function eE({ host: e, controller: t }) {
  const [n, o] = v.useState([]), [r, s] = v.useState([]), [a, i] = v.useState(yp), [c, d] = v.useState(yp), [p, f] = v.useState([]), [h, m] = v.useState(null), [g, b] = v.useState(null), [w, x] = v.useState(!1), [C, S] = v.useState(""), [k, N] = v.useState(!1), [A, D] = v.useState(0), [M, L] = v.useState(null), I = Ae(), [V, O] = v.useState(!1), _ = v.useRef(n), F = v.useRef(null), q = v.useRef(null), z = v.useRef(void 0);
  _.current = n;
  const P = v.useCallback((G, ie) => {
    _.current = G, o(G), s(ie), e.fontsChanged({ families: G, faces: ie });
  }, [e]), E = v.useCallback(async () => {
    const G = await hw();
    P([...G.families], [...G.faces]);
  }, [P]);
  v.useLayoutEffect(() => (t.reload = E, t.focusInstall = () => F.current?.focus(), t.hasFamilies = () => _.current.length > 0, t.setVisible = O, () => {
    window.clearTimeout(z.current), t.reload = async () => {
    }, t.focusInstall = () => {
    }, t.hasFamilies = () => !1, t.setVisible = () => {
    };
  }), [t, E]);
  const T = v.useRef(null), $ = v.useCallback(() => (T.current ??= Ph().then((G) => (m(G), G)).catch((G) => {
    throw T.current = null, G;
  }), T.current), []);
  v.useEffect(() => {
    $().catch(() => m(null));
  }, [$]);
  const H = v.useCallback(async () => {
    try {
      const G = await $(), ie = G.packs.default ?? [], me = G.families.filter((ve) => ie.includes(ve.family)).reduce((ve, te) => ve + te.bytes, 0);
      S(ie.length ? u("fonts.defaultPackDescription", { names: Ps(ie), bytes: bp(me) }) : u("fonts.noDefaultPack")), N(!1);
    } catch (G) {
      S(G instanceof Ne ? u("fonts.packDescribeErrorCode", { error: G.message, code: G.code }) : u("fonts.packDescribeError")), N(!0);
    }
  }, [$]);
  v.useEffect(() => {
    n.length || H();
  }, [n.length, H, I]), v.useEffect(() => {
    if (!V || g) return;
    let G = !0;
    return mw().then((ie) => {
      G && b(ie);
    }).catch(() => {
      G && b({});
    }), () => {
      G = !1;
    };
  }, [V, g]);
  const R = v.useCallback(async () => {
    e.project() && await e.refresh();
  }, [e]), B = v.useCallback(async () => {
    await e.guard(u("fonts.installFonts"), async () => {
      x(!0), e.say(u("fonts.downloadingDefault"));
      try {
        const G = await bf("default");
        await E(), await R(), e.say(u("fonts.installedFamilies", { names: Ps(G.families) }));
      } finally {
        x(!1);
      }
    });
  }, [e, R, E]), X = w || h !== null && (h.packs.default ?? []).length === 0;
  if (v.useEffect(() => {
    gw({
      description: C,
      error: k,
      disabled: X,
      installing: w,
      install: B
    });
  }, [C, k, X, w, B]), !V) return null;
  const Q = (G) => {
    e.guard(u("fonts.installNamedPack", { pack: G }), async () => {
      try {
        await bf(G), await E(), await R(), e.say(u("fonts.installedNamedPack", { pack: G }));
      } finally {
        D((ie) => ie + 1);
      }
    });
  }, re = (G) => {
    const ie = [...G ?? []];
    q.current && (q.current.value = ""), ie.length && e.guard(u("fonts.importFont"), async () => {
      f([]);
      let me = 0;
      const ve = [];
      for (const K of ie)
        try {
          const U = await yw(K);
          me += 1;
          const Y = [...new Set(U.imported.map((se) => se.family))];
          ve.push(Y.length ? `${K.name} → ${Ps(Y)}` : u("fonts.importedFile", { file: K.name }));
        } catch (U) {
          ve.push(U instanceof Ne ? `${K.name}: ${U.message} (${U.code})` : `${K.name}: ${String(U)}`);
        }
      f(ve), await E(), me && await R();
      const te = ie.length - me;
      me ? e.say(Ge("fonts.importResult", me, {
        refused: te ? Ge("fonts.refusedCount", te) : ""
      })) : e.say(u("fonts.noneImported", { refused: Ge("fonts.refusedCount", te) }), "error");
    });
  }, ce = (G) => {
    window.confirm(u("fonts.confirmRemove", { family: G })) && e.guard(u("fonts.removeAction", { family: G }), async () => {
      f([]);
      const ie = await vw(G);
      f([Ge("fonts.removedFiles", ie.removed, { family: G })]), await E(), await R(), e.say(u("fonts.removedFromStore", { family: G }));
    });
  }, fe = (G) => {
    d(G), window.clearTimeout(z.current), z.current = window.setTimeout(() => {
      const ie = G.trim();
      !ie || [...ie].some((me) => /[\u0000-\u001f\u007f]/u.test(me)) || i(ie);
    }, 180);
  }, Ee = h ? ["text", "display", "mono", ...Object.keys(h.packs).filter((G) => !["default", "text", "display", "mono"].includes(G)).sort()] : [], oe = n.length === 0;
  return /* @__PURE__ */ l.jsxs(pe, { gap: "md", "data-testid": "font-manager", children: [
    /* @__PURE__ */ l.jsx(ae, { id: "font-empty", "data-testid": "font-empty", hidden: !oe, children: /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
      /* @__PURE__ */ l.jsx(J, { component: "p", size: "sm", children: u("fonts.noneInstalled") }),
      /* @__PURE__ */ l.jsx(J, { component: "p", className: "font-install-copy", size: "sm", c: "dimmed", children: u("fonts.defaultPackCopy") }),
      /* @__PURE__ */ l.jsx(
        ne,
        {
          id: "install-default",
          "data-testid": "install-default",
          ref: F,
          disabled: X,
          onClick: () => {
            B();
          },
          children: /* @__PURE__ */ l.jsxs(pe, { gap: 2, children: [
            /* @__PURE__ */ l.jsx("span", { id: "install-default-label", children: w ? u("fonts.installingDefault") : u("fonts.installDefaultPack") }),
            /* @__PURE__ */ l.jsx(J, { id: "install-default-detail", component: "span", size: "xs", c: k ? "red" : void 0, children: C })
          ] })
        }
      )
    ] }) }),
    /* @__PURE__ */ l.jsx(
      Qe,
      {
        className: "font-sample-field",
        ref: (G) => {
          G && (G.oninput = () => fe(G.value));
        },
        "data-testid": "font-sample",
        label: u("fonts.customSample"),
        "aria-label": u("fonts.customSample"),
        value: c,
        maxLength: 64,
        hidden: oe,
        onChange: (G) => fe(G.currentTarget.value)
      }
    ),
    /* @__PURE__ */ l.jsx("ul", { id: "font-list", "data-testid": "font-list", className: "font-list", hidden: oe, children: n.map((G) => {
      const ie = r.filter((te) => te.family === G), me = ie.map(
        (te) => `${te.style === "italic" ? u("fonts.styleItalic") : u("fonts.styleNormal")} ${ge(te.weight)}`
      ).join(", "), ve = ie.find((te) => te.weight === 400 && te.style === "normal") ?? ie.find((te) => te.style === "normal") ?? ie[0];
      return /* @__PURE__ */ l.jsxs("li", { className: "font-family", "data-family": G, children: [
        /* @__PURE__ */ l.jsxs(Se, { className: "font-family-head", justify: "space-between", align: "flex-start", gap: "sm", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsxs("div", { className: "font-family-text", children: [
            /* @__PURE__ */ l.jsx("strong", { children: G }),
            /* @__PURE__ */ l.jsx("span", { className: "font-faces", children: Ge("fonts.faceCount", ie.length, { described: me }) })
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
              "aria-label": u("fonts.removeFamily", { family: G }),
              onClick: () => ce(G),
              children: u("fonts.removeButton")
            }
          )
        ] }),
        ve ? /* @__PURE__ */ l.jsx(
          wp,
          {
            url: zc(ve, a),
            unavailable: "fonts.previewUnavailable",
            generation: A + I
          }
        ) : /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", children: u("fonts.previewUnavailable") })
      ] }, G);
    }) }),
    /* @__PURE__ */ l.jsx(
      De,
      {
        id: "font-pack-section",
        "data-testid": "font-pack-section",
        className: "font-pack-section",
        hidden: Ee.length === 0,
        value: M,
        onChange: L,
        keepMounted: !0,
        keepMountedMode: "display-none",
        children: /* @__PURE__ */ l.jsxs(De.Item, { value: "packs", children: [
          /* @__PURE__ */ l.jsx(De.Control, { children: u("fonts.morePacks") }),
          /* @__PURE__ */ l.jsx(De.Panel, { children: /* @__PURE__ */ l.jsx(pe, { id: "font-pack-options", "data-testid": "font-pack-options", className: "font-pack-options", gap: "sm", children: Ee.map((G) => {
            const ie = h?.packs[G] ?? [], me = ie.filter((te) => !n.includes(te)), ve = h?.families.filter((te) => me.includes(te.family)).reduce((te, K) => te + K.bytes, 0) ?? 0;
            return /* @__PURE__ */ l.jsx(
              ne,
              {
                "data-pack": G,
                "data-testid": `font-pack-${G}`,
                className: "font-pack-button",
                variant: "default",
                disabled: me.length === 0,
                onClick: () => Q(G),
                children: /* @__PURE__ */ l.jsxs(pe, { gap: "xs", align: "stretch", children: [
                  /* @__PURE__ */ l.jsx("strong", { children: u("fonts.namedPackTitle", { pack: G }) }),
                  /* @__PURE__ */ l.jsx(J, { component: "span", size: "xs", c: "dimmed", children: me.length ? u("fonts.namedPackDownload", { names: Ps(ie), bytes: bp(ve) }) : u("fonts.namedPackInstalled", { names: Ps(ie) }) }),
                  /* @__PURE__ */ l.jsx(Se, { gap: "xs", wrap: "wrap", className: "font-pack-samples", children: ie.map((te) => {
                    const K = r.filter((se) => se.family === te).find((se) => se.weight === 400 && se.style === "normal") ?? r.find((se) => se.family === te), U = g?.[te], Y = K ? zc(K) : U ? `/catalogue-specimens/${U.src.replace(/^\.\//u, "")}` : null;
                    return /* @__PURE__ */ l.jsxs("span", { className: "font-pack-family", children: [
                      /* @__PURE__ */ l.jsx(J, { component: "span", size: "xs", fw: 700, className: "font-pack-family-name", children: te }),
                      Y ? /* @__PURE__ */ l.jsx(
                        wp,
                        {
                          url: Y,
                          unavailable: K ? "fonts.previewUnavailable" : "fonts.cataloguePreviewUnavailable",
                          generation: A + I
                        }
                      ) : g ? /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", children: u("fonts.cataloguePreviewUnavailable") }) : null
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
        onChange: (G) => re(G.currentTarget.files)
      }
    ),
    /* @__PURE__ */ l.jsx("div", { id: "font-feedback", "data-testid": "font-feedback", className: "font-feedback", "aria-live": "polite", children: p.map((G, ie) => /* @__PURE__ */ l.jsx("p", { children: G }, `${ie}-${G}`)) })
  ] });
}
function tE(e, t) {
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
  return He("font-manager", t, /* @__PURE__ */ l.jsx(eE, { host: e, controller: n })), n;
}
class nE {
  pending = [];
  running = null;
  runningFate = { failed: !1 };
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
const Iv = { size: "1080x1080", width: 1080, height: 1080, label: "common.square" }, Rv = { size: "1920x1080", width: 1920, height: 1080, label: "common.landscape" }, Av = { size: "2480x3508", width: 2480, height: 3508, label: "home.a4" }, Lv = { size: "1200x1800", width: 1200, height: 1800, label: "home.poster" }, oE = [
  { id: "square", label: "home.instagram", preset: Iv },
  { id: "slide", label: "home.slide", preset: Rv },
  { id: "a4", label: "home.a4", preset: Av },
  { id: "poster", label: "home.poster", preset: Lv },
  { id: "custom", label: "home.custom", preset: null }
], xp = [
  Iv,
  Rv,
  { size: "1080x1350", width: 1080, height: 1350, label: "common.portrait" },
  { size: "1080x1920", width: 1080, height: 1920, label: "common.story" },
  Av,
  Lv
];
function rE({
  host: e,
  controller: t
}) {
  const [n, o] = v.useState(!1), [r, s] = v.useState(""), [a, i] = v.useState(1080), [c, d] = v.useState(1080), [p, f] = v.useState("#ffffff"), [h, m] = v.useState("1080x1080"), [g, b] = v.useState(!1);
  Ae(), v.useEffect(() => (t.current = (x = xp[0]) => {
    s(""), i(x?.width ?? 1080), d(x?.height ?? 1080), f("#ffffff"), m(x?.size ?? ""), o(!0);
  }, () => {
    t.current = null;
  }), [t]);
  async function w(x) {
    x.preventDefault();
    const C = r.trim(), S = Number(a), k = Number(c);
    if (!(!C || !Number.isFinite(S) || !Number.isFinite(k)) && !(S <= 0 || k <= 0 || g)) {
      b(!0);
      try {
        await e.create(C, S, k, p) && o(!1);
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
      children: /* @__PURE__ */ l.jsx("form", { id: "new-project-form", onSubmit: (x) => {
        w(x);
      }, children: /* @__PURE__ */ l.jsxs(pe, { gap: "md", children: [
        /* @__PURE__ */ l.jsx(
          Qe,
          {
            id: "new-project-name",
            label: u("common.name"),
            placeholder: u("dialogs.projectNamePlaceholder"),
            value: r,
            onChange: (x) => s(x.currentTarget.value),
            autoComplete: "off",
            required: !0,
            "data-autofocus": !0
          }
        ),
        /* @__PURE__ */ l.jsxs(pe, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx(J, { fw: 600, children: u("canvas.label") }),
          /* @__PURE__ */ l.jsx(Un, { id: "canvas-presets", cols: { base: 2, sm: 3 }, children: xp.map((x) => /* @__PURE__ */ l.jsx(
            ne,
            {
              type: "button",
              "data-size": x.size,
              variant: h === x.size ? "light" : "default",
              onClick: () => {
                i(x.width), d(x.height), m(x.size);
              },
              children: u(x.label)
            },
            x.size
          )) })
        ] }),
        /* @__PURE__ */ l.jsxs(Se, { grow: !0, align: "start", children: [
          /* @__PURE__ */ l.jsx(
            Kr,
            {
              id: "new-project-width",
              label: u("common.width"),
              value: a,
              onChange: (x) => {
                i(x), m("");
              },
              min: 1,
              allowDecimal: !1,
              required: !0
            }
          ),
          /* @__PURE__ */ l.jsx(
            Kr,
            {
              id: "new-project-height",
              label: u("common.height"),
              value: c,
              onChange: (x) => {
                d(x), m("");
              },
              min: 1,
              allowDecimal: !1,
              required: !0
            }
          ),
          /* @__PURE__ */ l.jsx(
            wa,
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
        /* @__PURE__ */ l.jsxs(Se, { justify: "flex-end", children: [
          /* @__PURE__ */ l.jsx(ne, { id: "new-project-cancel", type: "button", variant: "default", onClick: () => o(!1), children: u("common.cancel") }),
          /* @__PURE__ */ l.jsx(ne, { id: "create-project-confirm", type: "submit", loading: g, children: u("dialogs.createProject") })
        ] })
      ] }) })
    }
  );
}
function sE(e) {
  const t = document.getElementById("new-project-dialog-mount");
  if (!t) throw new Error("missing element #new-project-dialog-mount");
  const n = { current: null };
  return He("project-create", t, /* @__PURE__ */ l.jsx(rE, { host: e, controller: n })), { open: (o) => n.current?.(o) };
}
const Ys = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" }), Sp = {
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
function Au({ kind: e, operation: t }) {
  return e === "undone" ? u("activity.undone") : e === "redone" ? u("activity.redone") : e === "batchApplied" ? u("activity.batch") : t && Object.hasOwn(Sp, t) ? u(Sp[t]) : u("activity.changed");
}
function aE(e) {
  const t = Au({ kind: "applied", operation: e.operation ?? null });
  return e.operation === "batch" && e.label && e.actor.detail !== $v ? `${t}: ${e.label}` : t;
}
function iE({ actor: e }) {
  if (e.kind === "human" && e.detail === $v) return u("steps.studio");
  const t = e.kind === "human" ? u("steps.person") : Lu(e.kind);
  return e.detail ? `${t} (${e.detail})` : t;
}
const $v = "reference UI";
function Lu(e) {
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
function lE() {
  Ae();
  const e = Th("agents");
  return e.length === 0 ? null : /* @__PURE__ */ l.jsxs("section", { className: "activity-presence", children: [
    /* @__PURE__ */ l.jsx("strong", { children: Ge("agents.connected", e.length) }),
    /* @__PURE__ */ l.jsx("ul", { children: e.map(({ name: t, tool: n }, o) => /* @__PURE__ */ l.jsxs("li", { children: [
      Ys(n ? "pulse" : "robot"),
      /* @__PURE__ */ l.jsx("bdi", { title: t, children: t || u("activity.agent") }),
      n && /* @__PURE__ */ l.jsx("bdi", { className: "activity-tool", title: n, children: n })
    ] }, o)) })
  ] });
}
function Dv(e) {
  const t = e === "pseudo" ? "en" : e;
  return {
    short: new Intl.DateTimeFormat(t, { timeStyle: "medium" }),
    full: new Intl.DateTimeFormat(t, { dateStyle: "medium", timeStyle: "medium" })
  };
}
const cE = v.memo(function({ entry: t, workspace: n, dates: o, onAction: r }) {
  Ae();
  const s = v.useId(), a = t.source === "cli" ? "cli" : t.actor.kind, i = Lu(a), c = a === "human" && t.actor.detail === "reference UI" ? null : t.actor.detail, d = t.recordedAt ? new Date(t.recordedAt) : null, p = t.layerName || t.layerId, f = t.actor.kind === "agent" && (t.kind === "applied" || t.kind === "batchApplied"), h = p && u("activity.focus", { layer: p });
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
        /* @__PURE__ */ l.jsx("strong", { className: "activity-operation", children: Au(t) }),
        t.layerId && h && /* @__PURE__ */ l.jsx(
          ne,
          {
            className: "activity-focus",
            type: "button",
            size: "compact-xs",
            color: "gray",
            variant: "subtle",
            title: t.canFocus ? h : u("activity.layerMissing"),
            "aria-label": h,
            disabled: !t.canFocus,
            leftSection: Ys("crosshair"),
            onClick: () => {
              r?.(), wf().focus(t);
            },
            children: /* @__PURE__ */ l.jsx("bdi", { children: p })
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
              leftSection: Ys("arrow-counter-clockwise"),
              onClick: () => {
                r?.(), wf().undo(t);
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
function Ov({ scope: e, onAction: t }) {
  Ae();
  const n = Th(e), o = No(), r = v.useMemo(() => Dv(o), [o]);
  return /* @__PURE__ */ l.jsxs("div", { className: "activity-view", children: [
    /* @__PURE__ */ l.jsx(lE, {}),
    n.length === 0 ? /* @__PURE__ */ l.jsxs("p", { className: "activity-empty", children: [
      Ys("pulse"),
      u(e === "workspace" ? "activity.emptyWorkspace" : "activity.emptyProject")
    ] }) : /* @__PURE__ */ l.jsx("ol", { className: "activity-feed", "aria-label": u(e === "workspace" ? "activity.workspace" : "activity.tab"), children: n.map((s) => /* @__PURE__ */ l.jsx(
      cE,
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
function dE() {
  Ae();
  const [e, t] = v.useState(!1), n = v.useCallback(() => t(!1), []);
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx(
      ne,
      {
        id: "home-activity-toggle",
        type: "button",
        variant: "default",
        leftSection: Ys("pulse"),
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
        children: e && /* @__PURE__ */ l.jsx("div", { id: "home-activity", children: /* @__PURE__ */ l.jsx(Ov, { scope: "workspace", onAction: n }) })
      }
    )
  ] });
}
function uE({ controller: e }) {
  const [t, n] = v.useState(null), [o, r] = v.useState(!1);
  Ae();
  const [s, a] = v.useState(""), i = v.useRef(null), c = v.useRef(null), d = v.useRef(null), p = v.useCallback(() => {
    r(!1), n(null), a("");
  }, []), f = v.useCallback((m) => {
    m.preventDefault();
    const g = i.current;
    if (!g?.reportValidity()) return;
    const b = g.value.trim();
    if (!b) return;
    const w = t?.submit;
    p(), w?.(b);
  }, [p, t]), h = v.useCallback((m) => {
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
        /* @__PURE__ */ l.jsx(J, { component: "p", size: "xs", fw: 600, mb: "xs", style: { letterSpacing: "0.08em" }, children: u("dialogs.documentSetup") }),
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
                Qe,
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
              /* @__PURE__ */ l.jsxs(xo, { justify: "flex-end", gap: "sm", mt: "lg", children: [
                /* @__PURE__ */ l.jsx(ne, { type: "button", variant: "default", onClick: p, children: u("common.cancel") }),
                /* @__PURE__ */ l.jsx(ne, { id: "name-dialog-confirm", ref: d, type: "submit", children: t ? u(t.confirmKey) : u("common.save") })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function fE() {
  const e = window.document.createElement("div");
  e.dataset.island = "name-prompt", window.document.body.append(e);
  const t = {};
  He("name-prompt", e, /* @__PURE__ */ l.jsx(uE, { controller: t }));
  const n = t.open;
  if (!n) throw new Error("Mantine name prompt failed to mount");
  return {
    request(o, r, s, a) {
      n({ titleKey: o, labelKey: r, confirmKey: s, submit: a });
    }
  };
}
function pE({ controller: e }) {
  Ae();
  const [t, n] = v.useState(null), [o, r] = v.useState(!1), s = v.useRef(null), a = v.useCallback(() => {
    e.closed?.(), r(!1);
  }, [e]);
  e.show = (d) => {
    d && n(d), r(d !== null);
  };
  const i = t?.direction !== "redo", c = t?.text();
  return /* @__PURE__ */ l.jsx(
    ft,
    {
      id: "step-question",
      "data-state": o ? "open" : "closed",
      opened: o,
      onClose: a,
      title: u(i ? "steps.undoTitle" : "steps.redoTitle"),
      centered: !0,
      size: "min(30rem, calc(100vw - 2rem))",
      padding: "lg",
      closeOnClickOutside: !1,
      transitionProps: { duration: 0 },
      closeButtonProps: { "aria-label": u("common.close") },
      children: t && c && // A new step gets new buttons: a press on an old one does not reach it.
      /* @__PURE__ */ l.jsxs(
        pe,
        {
          gap: "md",
          "data-step": t.transaction,
          onKeyDownCapture: (d) => {
            d.repeat && (d.key === "Enter" || d.key === " ") && d.preventDefault();
          },
          children: [
            /* @__PURE__ */ l.jsx(J, { size: "sm", role: t.changed ? "alert" : void 0, children: u(t.changed ? "steps.changed" : i ? "steps.undoLead" : "steps.redoLead") }),
            /* @__PURE__ */ l.jsxs("dl", { className: "step-facts", children: [
              /* @__PURE__ */ l.jsx("dt", { children: u("steps.change") }),
              /* @__PURE__ */ l.jsx("dd", { "data-fact": "change", children: /* @__PURE__ */ l.jsx("bdi", { children: c.change }) }),
              /* @__PURE__ */ l.jsx("dt", { children: u("steps.page") }),
              /* @__PURE__ */ l.jsx("dd", { "data-fact": "page", children: c.page }),
              /* @__PURE__ */ l.jsx("dt", { children: u("steps.by") }),
              /* @__PURE__ */ l.jsx("dd", { "data-fact": "by", children: /* @__PURE__ */ l.jsx("bdi", { children: c.by }) })
            ] }),
            /* @__PURE__ */ l.jsxs(xo, { justify: "flex-end", gap: "sm", wrap: "wrap", children: [
              /* @__PURE__ */ l.jsx(ne, { ref: s, type: "button", variant: "default", "data-autofocus": !0, "data-step-cancel": !0, onClick: a, children: u("common.cancel") }),
              /* @__PURE__ */ l.jsx(ne, { type: "button", "data-step-confirm": !0, "data-once": !0, onClick: () => {
                a(), t.confirm();
              }, children: u(i ? "steps.undoThis" : "steps.redoThis") })
            ] })
          ]
        },
        t.transaction
      )
    }
  );
}
function hE() {
  const e = window.document.createElement("div");
  e.dataset.island = "step-question", window.document.body.append(e);
  const t = {};
  He("step-question", e, /* @__PURE__ */ l.jsx(pE, { controller: t }));
  let n = 0, o = null;
  return t.closed = () => {
    o = null;
  }, {
    ask(r) {
      n++, o = { ...r, changed: r.changed ?? !1 }, t.show?.(o);
    },
    isOpen: () => o !== null,
    count: () => n,
    close(r) {
      !o || r !== void 0 && o.project !== r || (o = null, t.show?.(null));
    }
  };
}
class mE {
  undo;
  redo;
  known = /* @__PURE__ */ new Set();
  opening = /* @__PURE__ */ new Set();
  /** Request ids of writes without an answer. The server can have made them. */
  lostWrites = /* @__PURE__ */ new Set();
  /** An undo or a redo without an answer. */
  lostStep = null;
  /** `state` is what the server had before the page showed the project. */
  constructor(t) {
    this.undo = t.undoStep ?? null, this.redo = t.redoStep ?? null;
    for (const n of [this.undo, this.redo]) n && this.opening.add(n.transaction);
  }
  trusts(t) {
    return this.known.has(t.transaction) || t.request !== void 0 && this.lostWrites.has(t.request) || this.opening.has(t.transaction) && t.actor.kind === "human";
  }
  /** Whether the person made this step in this window, or confirmed it. */
  isOwn(t) {
    return this.known.has(t);
  }
  /** The step that the person expects, when it needs no question. */
  next(t) {
    const n = this[t];
    return n && this.trusts(n) ? { take: n.transaction } : { look: !0 };
  }
  /** The person's own change was saved. It ends the steps to redo. */
  wrote(t) {
    this.known.add(t), this.undo = { transaction: t, actor: { kind: "human" } }, this.redo = null, this.lostStep = null;
  }
  /** The person took a step. `state` is from the same answer. */
  took(t, n, o) {
    this.known.add(n), this.undo = o.undoStep ?? null, this.redo = o.redoStep ?? null, this.lostStep = null;
    const r = t === "undo" ? this.undo : this.redo;
    r && this.opening.has(n) && this.opening.add(r.transaction);
  }
  /** A change went out and no answer came. */
  lostWrite(t) {
    this.lostWrites.add(t);
  }
  /** An undo or a redo went out and no answer came. */
  lost(t, n) {
    const o = this[t];
    o?.transaction === n && (this.lostStep = { direction: t, step: o });
  }
  /**
   * Looks for the person's own work that got no answer in what the server has
   * now. Answers whether it found some: then the person's next step is known
   * again. The work of another client is never taken for it.
   */
  find(t) {
    const n = t.undoStep;
    if (n?.request !== void 0 && this.lostWrites.has(n.request) && this.undo?.transaction !== n.transaction)
      return this.wrote(n.transaction), !0;
    const o = this.lostStep;
    return !o || (o.direction === "undo" ? t.redoStep : t.undoStep)?.transaction !== o.step.transaction ? !1 : (this.took(o.direction, o.step.transaction, t), !0);
  }
  /** The server has no such step. */
  none(t) {
    this[t] = null;
  }
}
function gE(e, t, n) {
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
const vE = {
  chart: "generated.kindChart",
  table: "generated.kindTable",
  qr: "generated.kindQr"
}, zv = {
  bar: "generated.typeBar",
  column: "generated.typeColumn",
  line: "generated.typeLine",
  area: "generated.typeArea",
  pie: "generated.typePie",
  donut: "generated.typeDonut",
  scatter: "generated.typeScatter"
};
function jp(e) {
  return e === "qr" ? "data" : "csv";
}
function yE({ controller: e }) {
  Ae();
  const [t, n] = v.useState(null), [o, r] = v.useState(!1), [s, a] = v.useState("chart"), [i, c] = v.useState("csv"), [d, p] = v.useState("bar"), [f, h] = v.useState(""), [m, g] = v.useState(null), [b, w] = v.useState(""), [x, C] = v.useState(""), [S, k] = v.useState(null), [N, A] = v.useState(!1), D = v.useCallback(() => {
    r(!1), n(null), k(null), A(!1);
  }, []);
  e.open = (O) => {
    n(O), a(O.kind), c(O.mode === "replace" ? "json" : jp(O.kind)), p("bar"), h(""), g(null), w(O.spec), C(""), k(null), A(!1), r(!0);
  };
  const M = async () => {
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
      if (!x) throw new Error(u("generated.dataRequired"));
      return { spec: { kind: "qr", data: x } };
    }
    if (!m) throw new Error(u("generated.fileRequired"));
    const O = await m.text();
    return s === "chart" ? { csv: { kind: "chart", chartType: d, text: O, ...f.trim() ? { title: f.trim() } : {} } } : { csv: { kind: "table", text: O } };
  }, L = async (O) => {
    if (O.preventDefault(), !t || N) return;
    k(null);
    let _;
    try {
      _ = await M();
    } catch (F) {
      k(F instanceof Error ? F.message : String(F));
      return;
    }
    A(!0);
    try {
      await t.submit(_), D();
    } catch (F) {
      A(!1), k(F instanceof Error ? F.message : String(F));
    }
  }, I = t?.mode === "replace", V = s === "qr" ? [{ value: "data", label: u("generated.sourceData") }, { value: "json", label: u("generated.sourceJson") }] : [{ value: "csv", label: u("generated.sourceCsv") }, { value: "json", label: u("generated.sourceJson") }];
  return /* @__PURE__ */ l.jsx(
    ft,
    {
      id: "generated-dialog",
      "data-state": o ? "open" : "closed",
      opened: o,
      onClose: D,
      title: u(I ? "generated.replaceTitle" : "generated.insertTitle"),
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
        L(O);
      }, children: /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
        I ? null : /* @__PURE__ */ l.jsx(
          Io,
          {
            id: "generated-kind",
            fullWidth: !0,
            value: s,
            onChange: (O) => {
              const _ = O;
              a(_), c(jp(_)), k(null);
            },
            data: ["chart", "table", "qr"].map((O) => ({ value: O, label: u(vE[O]) }))
          }
        ),
        I ? null : /* @__PURE__ */ l.jsx(
          Io,
          {
            id: "generated-source",
            fullWidth: !0,
            size: "xs",
            value: i,
            onChange: (O) => {
              c(O), k(null);
            },
            data: V
          }
        ),
        i === "csv" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(
            Nl,
            {
              id: "generated-csv",
              label: u("generated.csvFile"),
              description: u(s === "chart" ? "generated.csvChartHint" : "generated.csvTableHint"),
              accept: ".csv,text/csv",
              value: m,
              onChange: g,
              clearable: !0
            }
          ),
          s === "chart" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
            /* @__PURE__ */ l.jsx(
              To,
              {
                id: "generated-chart-type",
                label: u("generated.chartType"),
                value: d,
                onChange: (O) => p(O.currentTarget.value),
                data: Mh.map((O) => ({ value: O, label: u(zv[O]) }))
              }
            ),
            /* @__PURE__ */ l.jsx(
              Qe,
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
          Qe,
          {
            id: "generated-qr-data",
            label: u("generated.qrData"),
            description: u("generated.qrDataHint"),
            value: x,
            onChange: (O) => C(O.currentTarget.value),
            autoComplete: "off"
          }
        ) : null,
        i === "json" ? /* @__PURE__ */ l.jsx(
          Qo,
          {
            id: "generated-spec",
            label: u("generated.specJson"),
            description: u("generated.specJsonHint"),
            value: b,
            onChange: (O) => w(O.currentTarget.value),
            autosize: !0,
            minRows: 8,
            maxRows: 18,
            styles: { input: { fontFamily: "var(--mantine-font-family-monospace)", fontSize: "0.8rem" } }
          }
        ) : null,
        S ? /* @__PURE__ */ l.jsx(ya, { id: "generated-error", color: "red", variant: "light", children: S }) : null,
        /* @__PURE__ */ l.jsxs(xo, { justify: "flex-end", gap: "sm", mt: "sm", children: [
          /* @__PURE__ */ l.jsx(ne, { type: "button", variant: "default", onClick: D, children: u("common.cancel") }),
          /* @__PURE__ */ l.jsx(ne, { id: "generated-confirm", type: "submit", loading: N, children: u(I ? "generated.replaceConfirm" : "generated.insertConfirm") })
        ] })
      ] }) })
    }
  );
}
function bE() {
  const e = window.document.createElement("div");
  e.dataset.island = "generated-dialog", window.document.body.append(e);
  const t = {};
  He("generated-dialog", e, /* @__PURE__ */ l.jsx(yE, { controller: t }));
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
let _o, Gr = { phase: "idle" };
const ed = /* @__PURE__ */ new Set();
let di = null;
const Pn = {
  configure(e) {
    _o = e;
  },
  subscribe(e) {
    return ed.add(e), () => {
      ed.delete(e);
    };
  },
  snapshot: () => Gr,
  busy: () => Gr.phase !== "idle",
  status(e) {
    mn({ status: e });
  },
  cancel() {
    di?.abort();
  }
};
function mn(e) {
  Gr = { ...Gr, ...e };
  for (const t of ed) t();
}
function Fv(e) {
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
async function wE() {
  if (!Pn.busy()) {
    mn({ phase: "checking", error: void 0, note: void 0 });
    try {
      const e = await ei("check");
      _o.status(e), mn({ phase: "idle", note: e.newer ? void 0 : "updates.current" });
    } catch (e) {
      mn({ phase: "idle", error: Fv(e) });
    }
  }
}
function _v(e, t, n) {
  const o = t.studio?.restart;
  return !!o && e.requestId === o.requestId && t.current === (o.rolledBack ? e.current : e.target) && e.workspace === n.workspace && e.executable === n.executable && !n.tokenRequired;
}
async function xE(e) {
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
      if (_v(e, o, r)) return !0;
    } catch {
    }
  }
  return !1;
}
async function SE() {
  const e = Gr.status;
  if (Pn.busy() || !e?.studio?.canInstall || !e.newer || !e.latest) return;
  if (_o.canSave && !_o.canSave()) {
    mn({ phase: "idle", error: "updates.saveFailed", note: void 0 });
    return;
  }
  const t = [...crypto.getRandomValues(new Uint8Array(16))].map((r) => r.toString(16).padStart(2, "0")).join(""), n = new AbortController(), o = _o.failedWrites();
  di = n, mn({ phase: "downloading", error: void 0, note: void 0 });
  try {
    const r = await wi(), s = { requestId: t, current: e.current, target: e.latest, workspace: r.workspace, executable: r.executable };
    if ((await ei("install", t, e.latest, n.signal)).phase !== "ready") throw new Error();
    n.signal.throwIfAborted(), di = null, mn({ phase: "saving" }), await _o.save(s, o), mn({ phase: "restarting" });
    try {
      await ei("restart", t);
    } catch (i) {
      if (i instanceof Ne) throw i;
    }
    if (mn({ phase: "reconnecting" }), await xE(s)) {
      window.location.reload();
      return;
    }
    mn({ phase: "idle", error: "updates.reconnectFailed" });
  } catch (r) {
    await ei("cancel", t).catch(() => {
    }), _o.discard();
    const s = n.signal.aborted;
    mn({
      phase: "idle",
      error: s ? void 0 : Gr.phase === "saving" ? "updates.saveFailed" : Fv(r),
      note: s ? "updates.cancelled" : void 0
    });
  } finally {
    di = null;
  }
}
function jE(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function kE({ controller: e }) {
  const { status: t, phase: n, error: o, note: r } = v.useSyncExternalStore(Pn.subscribe, Pn.snapshot), s = t?.studio, a = n !== "idle", { colorScheme: i, setColorScheme: c } = j0(), [d, p] = v.useState(!1), [f, h] = v.useState("settings-agents");
  Ae();
  const m = v.useRef(null), g = v.useRef(null), b = v.useRef(null);
  function w(S = "settings-agents", k) {
    h(S), k && (m.current && (m.current.checked = k.follow), g.current && (g.current.value = k.language)), p(!0);
  }
  function x() {
    Pn.busy() || p(!1);
  }
  v.useLayoutEffect(() => {
    e.current = { open: w, close: x, isOpen: () => d };
  }), v.useLayoutEffect(() => {
    const S = b.current;
    if (S)
      return Object.defineProperty(S, "open", {
        configurable: !0,
        get: () => d
      }), Object.defineProperty(S, "close", {
        configurable: !0,
        value: (k) => x()
      }), () => {
        delete S.open, delete S.close;
      };
  }, [d]), v.useEffect(() => () => {
    e.current = null;
  }, [e]);
  function C(S) {
    S.preventDefault(), S.nativeEvent.submitter?.value === "cancel" && x();
  }
  return /* @__PURE__ */ l.jsx(ft, { ref: b, id: "settings-dialog", "data-state": d ? "open" : "closed", opened: d, onClose: x, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, keepMountedMode: "display-none", children: /* @__PURE__ */ l.jsx("form", { id: "settings-form", onSubmit: C, children: /* @__PURE__ */ l.jsxs(pe, { gap: "md", children: [
    /* @__PURE__ */ l.jsxs(Se, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: u("settings.preferences") }),
        /* @__PURE__ */ l.jsx(J, { component: "h2", fw: 700, children: u("settings.openButton") })
      ] }),
      /* @__PURE__ */ l.jsx(ne, { id: "settings-close", type: "submit", value: "cancel", variant: "subtle", disabled: a, title: u("common.close"), "aria-label": u("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ l.jsxs(De, { value: f, onChange: (S) => {
      a || h(S);
    }, variant: "separated", keepMounted: !0, keepMountedMode: "display-none", children: [
      /* @__PURE__ */ l.jsxs(De.Item, { id: "settings-agents", className: "settings-section", value: "settings-agents", children: [
        /* @__PURE__ */ l.jsx(De.Control, { children: /* @__PURE__ */ l.jsxs(Se, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-robot", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(pe, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: u("settings.collaboration") }),
            /* @__PURE__ */ l.jsx(J, { id: "settings-agents-heading", fw: 600, children: u("settings.aiAgents") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(De.Panel, { children: /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(ne, { id: "agents", type: "button", leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-plugs-connected", "aria-hidden": "true" }), children: u("agents.dialogTitle") }),
          /* @__PURE__ */ l.jsx(kn, { id: "setting-follow", ref: m, defaultChecked: !0, label: u("agents.followChanges") }),
          /* @__PURE__ */ l.jsx(J, { size: "sm", c: "dimmed", children: u("agents.followHint") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs(De.Item, { id: "settings-document", className: "settings-section", value: "settings-document", children: [
        /* @__PURE__ */ l.jsx(De.Control, { children: /* @__PURE__ */ l.jsxs(Se, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-file", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(pe, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: u("settings.project") }),
            /* @__PURE__ */ l.jsx(J, { id: "settings-document-heading", fw: 600, children: u("settings.projectActions") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(De.Panel, { children: /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(ne, { id: "rename-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-pencil-simple", "aria-hidden": "true" }), children: u("projects.renameButton") }),
          /* @__PURE__ */ l.jsx(ne, { id: "duplicate-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-copy", "aria-hidden": "true" }), children: u("projects.duplicateButton") }),
          /* @__PURE__ */ l.jsx(ne, { id: "reload", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-arrows-clockwise", "aria-hidden": "true" }), children: u("projects.reloadButton") }),
          /* @__PURE__ */ l.jsx(ne, { id: "delete-project", type: "button", color: "red", variant: "light", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-trash", "aria-hidden": "true" }), children: u("projects.deleteButton") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs(De.Item, { id: "settings-fonts", className: "settings-section", value: "settings-fonts", children: [
        /* @__PURE__ */ l.jsx(De.Control, { children: /* @__PURE__ */ l.jsxs(Se, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-text-aa", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(pe, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: u("settings.workspace") }),
            /* @__PURE__ */ l.jsx(J, { id: "settings-fonts-heading", fw: 600, children: u("toolbar.fontsButton") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(De.Panel, { children: /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(J, { className: "hint", size: "sm", c: "dimmed", children: u("fonts.settingsHint") }),
          /* @__PURE__ */ l.jsx(ne, { id: "settings-fonts-open", type: "button", variant: "default", leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-arrow-square-out", "aria-hidden": "true" }), children: u("fonts.openTools") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs(De.Item, { id: "settings-application", className: "settings-section", value: "settings-application", children: [
        /* @__PURE__ */ l.jsx(De.Control, { children: /* @__PURE__ */ l.jsxs(Se, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-gear-six", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(pe, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: u("settings.application") }),
            /* @__PURE__ */ l.jsx(J, { id: "settings-application-heading", fw: 600, children: u("settings.updatesControl") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(De.Panel, { children: /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(To, { id: "setting-language", ref: g, label: /* @__PURE__ */ l.jsx("span", { "data-i18n": "settings.languageLabel", children: u("settings.languageLabel") }), defaultValue: "en", data: [
            { value: "en", label: u("settings.languageEnglish") },
            { value: "fr", label: u("settings.languageFrench") },
            { value: "de", label: u("settings.languageGerman") }
          ] }),
          /* @__PURE__ */ l.jsx(
            rn.Wrapper,
            {
              id: "setting-appearance-wrapper",
              label: u("settings.appearance"),
              labelElement: "div",
              labelProps: { id: "setting-appearance-label" },
              children: /* @__PURE__ */ l.jsx(
                Io,
                {
                  id: "setting-appearance",
                  name: "setting-appearance",
                  "aria-labelledby": "setting-appearance-label",
                  fullWidth: !0,
                  value: i === "auto" ? "system" : i,
                  onChange: (S) => {
                    S === "system" ? c("auto") : (S === "light" || S === "dark") && c(S);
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
          /* @__PURE__ */ l.jsxs(pe, { id: "setting-program", gap: 2, children: [
            /* @__PURE__ */ l.jsxs(J, { size: "sm", children: [
              /* @__PURE__ */ l.jsx("span", { "data-i18n": "settings.version", children: u("settings.version") }),
              " ",
              /* @__PURE__ */ l.jsx("code", { id: "setting-version" })
            ] }),
            /* @__PURE__ */ l.jsxs(J, { size: "sm", children: [
              /* @__PURE__ */ l.jsx("span", { "data-i18n": "settings.executable", children: u("settings.executable") }),
              " ",
              /* @__PURE__ */ l.jsx("code", { id: "setting-executable", style: { wordBreak: "break-all" } })
            ] })
          ] }),
          /* @__PURE__ */ l.jsx(ne, { id: "shutdown", type: "button", color: "red", variant: "light", hidden: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-power", "aria-hidden": "true" }), children: u("app.stop") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs(De.Item, { id: "settings-updates", className: "settings-section", value: "settings-updates", children: [
        /* @__PURE__ */ l.jsx(De.Control, { children: /* @__PURE__ */ l.jsxs(Se, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx(J, { fw: 600, children: u("updates.title") })
        ] }) }),
        /* @__PURE__ */ l.jsx(De.Panel, { children: /* @__PURE__ */ l.jsxs(pe, { gap: "sm", "aria-busy": a, children: [
          /* @__PURE__ */ l.jsxs(Se, { gap: "lg", children: [
            /* @__PURE__ */ l.jsxs(pe, { gap: 0, children: [
              /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: u("updates.installed") }),
              /* @__PURE__ */ l.jsx(J, { fw: 600, id: "update-installed", children: t?.current ?? "—" })
            ] }),
            /* @__PURE__ */ l.jsxs(pe, { gap: 0, children: [
              /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: u("updates.available") }),
              /* @__PURE__ */ l.jsx(J, { fw: 600, id: "update-available", children: t?.latest ?? u("updates.unknown") })
            ] }),
            /* @__PURE__ */ l.jsxs(pe, { gap: 0, children: [
              /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: u("updates.installation") }),
              /* @__PURE__ */ l.jsx(J, { fw: 600, id: "update-owner", children: s ? u(`updates.owner.${s.owner}`) : u("updates.owner.hosted") })
            ] })
          ] }),
          s?.owner === "managed" && /* @__PURE__ */ l.jsx(J, { size: "sm", children: u("updates.managed", { manager: s.manager ?? "" }) }),
          s?.owner === "repair" && /* @__PURE__ */ l.jsx(J, { size: "sm", children: u("updates.repair") }),
          !s && /* @__PURE__ */ l.jsx(J, { size: "sm", children: u("updates.unavailable") }),
          s?.canInstall && t?.newer && /* @__PURE__ */ l.jsx(J, { size: "sm", children: u("updates.explain") }),
          /* @__PURE__ */ l.jsxs(Se, { gap: "xs", children: [
            /* @__PURE__ */ l.jsx(
              ne,
              {
                id: "update-check-now",
                type: "button",
                variant: "default",
                disabled: !s || a,
                onClick: () => {
                  wE();
                },
                children: u("updates.checkNow")
              }
            ),
            s?.canInstall && t?.newer && /* @__PURE__ */ l.jsx(
              ne,
              {
                id: "update-restart",
                type: "button",
                disabled: a,
                onClick: () => {
                  SE();
                },
                children: u("updates.install")
              }
            ),
            n === "downloading" && /* @__PURE__ */ l.jsx(
              ne,
              {
                type: "button",
                variant: "subtle",
                id: "update-cancel",
                onClick: Pn.cancel,
                children: u("common.cancel")
              }
            )
          ] }),
          /* @__PURE__ */ l.jsxs(Se, { gap: "xs", "aria-live": "polite", hidden: !a && !o && !r, children: [
            a && /* @__PURE__ */ l.jsx(nm, { size: "xs" }),
            /* @__PURE__ */ l.jsx(J, { id: "update-note", size: "sm", role: o ? "alert" : "status", c: o ? "red" : void 0, children: a ? u(`updates.phase.${n}`) : o ? u(o) : r ? u(r) : "" })
          ] }),
          /* @__PURE__ */ l.jsx(
            kn,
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
function CE() {
  const e = jE("settings-dialog-mount"), t = { current: null };
  return He("settings", e, /* @__PURE__ */ l.jsx(kE, { controller: t })), {
    open: (n, o) => t.current?.open(n, o),
    close: () => t.current?.close(),
    isOpen: () => t.current?.isOpen() ?? !1
  };
}
const Mr = ["margins", "bleed"], Li = [
  "width",
  "height",
  ...Mr.flatMap((e) => gn.map((t) => `${e}.${t}`))
], td = () => ({ texts: {} }), Bv = (e, t) => JSON.stringify(e) === JSON.stringify(t);
function Yr(e, t) {
  if (t === "width" || t === "height") return String(e[t]);
  const [n, o] = t.split(".");
  return bw(e[n])[o];
}
function Xr(e, t, n) {
  return e.texts[n]?.text ?? Yr(t, n);
}
function Vv(e, t) {
  if (e.bad) return !1;
  const n = e.text.trim();
  return n === t || n !== "" && t !== "" && Number(n) === Number(t);
}
function kp(e, t, n, o, r) {
  const s = Yr(t, n), a = { text: o, base: e.texts[n]?.base ?? s, ...r ? { bad: r } : {} };
  Vv(a, s) ? delete e.texts[n] : e.texts[n] = a;
}
function nd(e, t, n, o) {
  const r = t.background ?? null;
  Bv(o ? null : n, r) ? delete e.background : e.background = { color: n, transparent: o, base: e.background ? e.background.base : r };
}
function Hv(e, t) {
  for (const n of Li) {
    const o = e.texts[n];
    o && Vv(o, Yr(t, n)) && delete e.texts[n];
  }
  e.background && nd(e, t, e.background.color, e.background.transparent);
}
function Cc(e) {
  return !e.background && e.badColor === void 0 && Object.keys(e.texts).length === 0;
}
function $i(e) {
  return !!(e.texts.width || e.texts.height);
}
function EE(e, t, n) {
  const o = gn.map((r) => `${n}.${r}`);
  return {
    changed: o.some((r) => e.texts[r]),
    allEmpty: o.every((r) => !e.texts[r]?.bad && Xr(e, t, r).trim() === "")
  };
}
function NE(e, t, n) {
  const o = e.texts[n];
  if (n !== "width" && n !== "height" && !o?.bad && Xr(e, t, n).trim() === "") {
    const a = EE(e, t, n.split(".")[0]);
    return a.changed && !a.allEmpty ? "side" : null;
  }
  if (!o) return null;
  const r = o.text.trim(), s = Number(r);
  return n === "width" || n === "height" ? o.bad || r === "" || !Number.isFinite(s) || s <= 0 ? "dimension" : null : o.bad || !Number.isFinite(s) || s < 0 ? "inset" : null;
}
function PE(e, t) {
  const n = Li.filter((o) => {
    const r = e.texts[o];
    return r && r.base !== Yr(t, o);
  });
  return e.background && !Bv(e.background.base, t.background ?? null) && n.push("background"), n;
}
function Ua(e, t, n) {
  const o = gn.filter((r) => !e.texts[`${n}.${r}`]?.bad).map((r) => Xr(e, t, `${n}.${r}`).trim());
  return o.every((r) => r === o[0]);
}
function qv(e, t) {
  const n = (s) => {
    if (!gn.some((c) => e.texts[`${s}.${c}`])) return {};
    const a = Object.fromEntries(gn.map((c) => [c, Xr(e, t, `${s}.${c}`)])), i = ww(a);
    return { [s]: i && { ...t[s], ...i } };
  }, { width: o, height: r } = e.texts;
  return {
    op: "updateCanvas",
    ...o ? { width: Number(o.text) } : {},
    ...r ? { height: Number(r.text) } : {},
    ...$i(e) ? { anchor: e.anchor ?? "top-left" } : {},
    ...e.background ? { background: e.background.transparent ? null : e.background.color } : {},
    ...n("margins"),
    ...n("bleed")
  };
}
function TE(e, t) {
  const n = qv(e, t);
  if (!("margins" in n) && !$i(e)) return null;
  const o = "margins" in n ? n.margins : t.margins;
  if (!o) return null;
  const r = n.width ?? t.width, s = n.height ?? t.height, a = (o.left ?? 0) + (o.right ?? 0), i = (o.top ?? 0) + (o.bottom ?? 0);
  return a >= r ? { axis: "width", total: a, size: r } : i >= s ? { axis: "height", total: i, size: s } : null;
}
function ME(e, t) {
  return structuredClone({ ...e, ...t, texts: { ...e.texts, ...t?.texts } });
}
function IE(e, t) {
  const n = e ? structuredClone(e) : td();
  return Hv(n, t), n;
}
function Cp(e) {
  const t = e && typeof e == "object" ? e.texts : null;
  return typeof t == "object" && t !== null;
}
const Xs = "assemblash-restart-v1";
function RE(e) {
  const t = JSON.stringify(e);
  if (sessionStorage.setItem(Xs, t), sessionStorage.getItem(Xs) !== t) throw new Error("could not save the view");
}
function AE() {
  const e = `${Xs}.probe`;
  try {
    sessionStorage.setItem(e, "1");
    const t = sessionStorage.getItem(e) === "1";
    return sessionStorage.removeItem(e), t;
  } catch {
    return !1;
  }
}
function Uv() {
  try {
    sessionStorage.removeItem(Xs);
  } catch {
  }
}
async function LE() {
  try {
    const e = sessionStorage.getItem(Xs);
    if (!e) return null;
    const t = JSON.parse(e);
    if (!t.identity || !Array.isArray(t.tabs) || !Array.isArray(t.runs)) return null;
    const [n, o] = await Promise.all([Ih(), wi()]);
    if (!_v(t.identity, n, o)) return null;
    for (const s of t.tabs)
      if (!Array.isArray(s.selection) || !s.selection.every((a) => typeof a == "string") || typeof s.layerQuery != "string" || !["history", "properties", "activity", "layers"].includes(s.activeDock) || s.pageCanvases !== void 0 && !(Array.isArray(s.pageCanvases) && s.pageCanvases.every(Array.isArray)) || s.pan && (!Number.isFinite(s.pan.x) || !Number.isFinite(s.pan.y)) || s.zoom !== null && !Number.isFinite(s.zoom) || s.template && (!Array.isArray(s.template.batch) || !Array.isArray(s.template.values) || !s.template.values.every((a) => Array.isArray(a) && a.every((i) => typeof i == "string")))) return null;
    let r = !1;
    for (const s of t.tabs) {
      s.canvas && !Cp(s.canvas) && (delete s.canvas, r = !0);
      const a = s.pageCanvases?.filter(([, i]) => Cp(i));
      a && a.length !== s.pageCanvases.length && (s.pageCanvases = a, r = !0);
    }
    return { view: t, rolledBack: n.studio?.restart?.rolledBack ?? !1, canvasDropped: r };
  } catch {
    return null;
  }
}
function $E(e, t) {
  const n = new Set(t), o = e.filter((a) => !n.has(a)), r = e.findIndex((a) => n.has(a)), s = r < 0 ? o.length : e.slice(0, r).filter((a) => !n.has(a)).length;
  return [...o.slice(0, s), ...t, ...o.slice(s)];
}
const Jr = 64;
class DE {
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
    if (this.entries.length >= Jr) throw new RangeError(`at most ${Jr} tabs`);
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
function $u(e) {
  const t = { projects: [], active: null };
  if (!e || typeof e != "object" || Array.isArray(e)) return t;
  const n = e.projects;
  if (!Array.isArray(n)) return t;
  const o = [];
  for (const s of n)
    if (!(typeof s != "string" || s.length === 0 || o.includes(s)) && (o.push(s), o.length === Jr))
      break;
  const r = e.active;
  return {
    projects: o,
    active: typeof r == "string" && o.includes(r) ? r : o[0] ?? null
  };
}
function OE(e, t) {
  const n = t.trim().toLocaleLowerCase();
  return e.filter((o) => !n || o.toLocaleLowerCase().includes(n));
}
function zE(e, t, n = Jr) {
  if (e.length === 0) return { kind: "empty" };
  const o = e.filter((r) => !t.includes(r));
  return t.length + o.length > n ? { kind: "tooMany", count: e.length, max: n } : { kind: "open", pages: [...e], toOpen: o, order: $E(t, e) };
}
const Ec = {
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
function FE({ host: e, controller: t, boundary: n }) {
  const [o, r] = v.useState({
    projects: [],
    query: "",
    currentProject: null,
    unreadable: []
  }), [s, a] = v.useState(""), i = v.useRef(""), [c, d] = v.useState(u("projects.searchPlaceholder")), [p, f] = v.useState(!1), [h, m] = v.useState(-1), [g, b] = v.useState(t.pageSets), w = Ae(), x = v.useRef(null), C = v.useRef(!1), S = v.useRef(void 0), k = v.useRef(o);
  k.current = o, v.useEffect(() => (t.setProjects = (P) => {
    if (k.current = P, r(P), m(-1), !P.query) {
      const E = P.currentProject ? P.projects.find((T) => T.id === P.currentProject) : void 0;
      d(E?.name ?? E?.id ?? (P.projects.length ? u("projects.searchPlaceholder") : u("projects.none")));
    }
  }, t.setCurrentProject = (P) => {
    const E = k.current, T = { ...E, currentProject: P };
    k.current = T, r(T);
    const $ = P ? E.projects.find((H) => H.id === P) : void 0;
    d($?.name ?? $?.id ?? (E.projects.length ? u("projects.searchPlaceholder") : u("projects.none")));
  }, t.setPageSets = (P) => b(P), b(t.pageSets), t.focus = () => x.current?.focus(), t.setOpen = (P) => {
    f((E) => {
      const T = P ?? !E;
      return T && !E && (C.current = !0), T;
    }), P === !1 && m(-1);
  }, () => {
    window.clearTimeout(S.current), t.setProjects = () => {
    }, t.setCurrentProject = () => {
    }, t.setPageSets = () => {
    }, t.focus = () => {
    }, t.setOpen = () => {
    };
  }), [t]), v.useEffect(() => {
    e.openChanged?.(p), p && C.current && x.current?.focus(), C.current = !1;
  }, [p]), v.useEffect(() => {
    if (s) return;
    const P = o.currentProject ? o.projects.find((E) => E.id === o.currentProject) : void 0;
    d(P?.name ?? P?.id ?? (o.projects.length ? u("projects.searchPlaceholder") : u("projects.none")));
  }, [w]), v.useEffect(() => {
    const P = (E) => {
      (!(E.target instanceof Node) || !n.contains(E.target)) && (f(!1), m(-1));
    };
    return document.addEventListener("pointerdown", P), () => document.removeEventListener("pointerdown", P);
  }, [n]);
  function N(P) {
    f(P), P || m(-1);
  }
  function A(P) {
    const E = { ...k.current, currentProject: P.id };
    k.current = E, r(E), d(P.name ?? P.id), i.current = "", a(""), x.current && (x.current.value = ""), x.current?.blur(), N(!1), e.openProject(P.id);
  }
  function D(P) {
    i.current = P, a(P), window.clearTimeout(S.current), S.current = window.setTimeout(() => e.search(P.trim()), 150);
  }
  function M(P) {
    i.current = "", a(""), x.current && (x.current.value = ""), x.current?.blur(), N(!1), e.openPageSet(P);
  }
  const L = OE(g, s), I = o.projects.length + L.length, V = (P) => P < o.projects.length ? `project-option-${P}` : `page-set-option-${P - o.projects.length}`;
  function O(P) {
    if (p || N(!0), I === 0) return;
    const E = P > 0 ? 0 : I - 1, T = h < 0 ? E : Math.max(0, Math.min(I - 1, h + P));
    m(T), window.requestAnimationFrame(() => {
      document.getElementById(V(T))?.scrollIntoView({ block: "nearest" });
    });
  }
  const _ = s.trim().toLocaleLowerCase(), F = o.unreadable.filter((P) => !_ || P.id.toLocaleLowerCase().includes(_)), q = o.projects.length === 0 && L.length === 0 && F.length === 0 ? o.query ? u("projects.noMatching") : u("projects.none") : "", z = p && h >= 0 && h < I ? V(h) : void 0;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("i", { className: "ph ph-magnifying-glass", "aria-hidden": "true" }),
    /* @__PURE__ */ l.jsx(
      Qe,
      {
        id: "project-search",
        "data-current-project": o.currentProject ?? "",
        ref: x,
        type: "search",
        autoComplete: "off",
        defaultValue: "",
        placeholder: c,
        "aria-label": u("projects.searchPlaceholder"),
        "aria-controls": "project-options",
        "aria-expanded": p,
        "aria-autocomplete": "list",
        "aria-activedescendant": z,
        role: "combobox",
        onChange: (P) => D(P.currentTarget.value),
        onFocus: () => N(!0),
        onKeyDown: (P) => {
          if (P.key === "ArrowDown" || P.key === "ArrowUp") {
            P.preventDefault(), O(P.key === "ArrowDown" ? 1 : -1);
            return;
          }
          if (P.key === "Escape") {
            N(!1);
            return;
          }
          if (P.key !== "Enter") return;
          const E = x.current?.value ?? i.current;
          E !== i.current && (i.current = E, a(E));
          const T = h >= o.projects.length ? L[h - o.projects.length] : void 0;
          if (T) {
            P.preventDefault(), M(T);
            return;
          }
          const $ = o.projects[h], H = E.trim().toLocaleLowerCase(), B = o.projects.find(
            (X) => X.id.toLocaleLowerCase() === H || (X.name ?? X.id).toLocaleLowerCase() === H
          ) ?? $;
          B && (P.preventDefault(), A(B));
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
        "aria-label": u("projects.showButton"),
        "aria-controls": "project-options",
        "aria-expanded": p,
        onClick: () => {
          const P = !p;
          P && (C.current = !0), N(P);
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
          p && o.projects.map((P, E) => /* @__PURE__ */ l.jsxs(
            ne,
            {
              id: `project-option-${E}`,
              className: `project-option${E === h ? " active" : ""}`,
              styles: Ec,
              type: "button",
              variant: "subtle",
              title: P.name ?? P.id,
              "data-project-id": P.id,
              role: "option",
              "aria-selected": P.id === o.currentProject,
              onClick: () => A(P),
              children: [
                /* @__PURE__ */ l.jsx("strong", { children: P.name ?? P.id }),
                /* @__PURE__ */ l.jsx(
                  "span",
                  {
                    className: "project-option-count",
                    "data-i18n-count": "projects.layerCount",
                    "data-count": String(P.layers),
                    children: Ge("projects.layerCount", P.layers)
                  }
                )
              ]
            },
            P.id
          )),
          p && F.map((P) => /* @__PURE__ */ l.jsxs(
            ne,
            {
              className: "project-option project-option-unreadable",
              styles: Ec,
              type: "button",
              variant: "subtle",
              disabled: !0,
              title: P.reason,
              "data-unreadable-project": P.id,
              role: "option",
              "aria-disabled": "true",
              "aria-selected": !1,
              children: [
                /* @__PURE__ */ l.jsx("strong", { children: P.id }),
                /* @__PURE__ */ l.jsx("span", { className: "project-option-count", children: u("projects.unreadable") })
              ]
            },
            `unreadable:${P.id}`
          )),
          p && L.length > 0 ? /* @__PURE__ */ l.jsx("p", { className: "project-options-heading", role: "presentation", children: u("pageSets.heading") }) : null,
          p && L.map((P, E) => /* @__PURE__ */ l.jsxs(
            ne,
            {
              id: `page-set-option-${E}`,
              className: `project-option page-set-option${o.projects.length + E === h ? " active" : ""}`,
              styles: Ec,
              type: "button",
              variant: "subtle",
              title: u("pageSets.openLabel", { set: P }),
              "data-page-set": P,
              role: "option",
              "aria-selected": !1,
              onClick: () => M(P),
              children: [
                /* @__PURE__ */ l.jsxs("strong", { children: [
                  /* @__PURE__ */ l.jsx("i", { className: "ph ph-files", "aria-hidden": "true" }),
                  " ",
                  P
                ] }),
                /* @__PURE__ */ l.jsx("span", { className: "project-option-count", children: u("pageSets.option") })
              ]
            },
            `set:${P}`
          )),
          p && q ? /* @__PURE__ */ l.jsx("p", { className: "project-options-empty", children: q }) : null
        ]
      }
    )
  ] });
}
function _E(e, t) {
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
      FE,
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
function BE(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Ep(e) {
  return e.kind ?? "text";
}
const VE = 384;
function HE({ host: e, projectController: t }) {
  const [n, o] = v.useState([]), [r, s] = v.useState(() => /* @__PURE__ */ new Map()), [a, i] = v.useState([]), [c, d] = v.useState(""), [p, f] = v.useState([]), [h, m] = v.useState(!1), [g, b] = v.useState(!1);
  Ae();
  const [w, x] = v.useState(null), C = v.useRef([]), S = v.useRef(h);
  S.current = h;
  const k = v.useRef(null), N = v.useRef(null), A = v.useRef(null);
  function D() {
    for (const E of C.current) URL.revokeObjectURL(E);
    C.current = [];
  }
  function M() {
    const E = {};
    for (const T of n) {
      const $ = r.get(T.name);
      $ && (E[T.name] = $);
    }
    return E;
  }
  function L(E, T) {
    s(($) => new Map($).set(E, T));
  }
  async function I(E, T) {
    D(), f([]);
    const $ = T.previews;
    if ($ && $.length === T.variants.length) {
      f(T.variants.map((R, B) => ({ variant: R, url: $[B] ?? "" })));
      return;
    }
    const H = await Promise.all(T.variants.map(async (R) => {
      const B = URL.createObjectURL(await Si(xi(E, R.name), R));
      return C.current.push(B), { variant: R, url: B };
    }));
    f(H);
  }
  async function V(E) {
    await e.guard(u("templates.downloadButton"), async (T) => {
      const $ = URL.createObjectURL(await Si(xi(T, E.name), E)), H = document.createElement("a");
      H.href = $, H.download = `${E.name}.png`, H.click(), setTimeout(() => URL.revokeObjectURL($), 1e3);
    });
  }
  async function O(E, T) {
    await e.guard(E, async ($) => {
      const H = await Sw($, T, 1, VE);
      await I($, H), e.say(Ge("templates.renderedCount", H.variants.length, {
        what: E,
        version: ge(H.templateVersion)
      }));
    });
  }
  async function _(E = null) {
    const T = e.project();
    if (s(/* @__PURE__ */ new Map()), i([]), d(""), D(), f([]), !T) {
      o([]), S.current = !1, m(!1);
      return;
    }
    const $ = await xw(T), H = $.isTemplate ? $.slots : [];
    o(H), S.current = H.length > 0, m(H.length > 0);
    const R = /* @__PURE__ */ new Map();
    for (const B of H)
      Ep(B) === "color" && R.set(B.name, "#000000");
    if (E) {
      for (const [B, X] of E.values)
        H.some((Q) => Q.name === B) && R.set(B, X);
      i([...E.batch]), d(E.variantName);
    }
    s(R);
  }
  v.useLayoutEffect(() => {
    t.current = {
      projectChanged: _,
      draft: () => ({ values: new Map(r), batch: [...a], variantName: c }),
      setOpen: b,
      isVisible: () => S.current
    };
  }), v.useEffect(() => () => {
    t.current = null, D();
  }, [t]);
  function F(E) {
    return E === null || E === e.project() ? !0 : (e.say(u("status.editNotSent"), "error"), !1);
  }
  async function q(E) {
    const T = E.currentTarget.files?.[0];
    E.currentTarget.value = "";
    const $ = N.current;
    N.current = null, !(!T || !F($)) && await e.guard(u("templates.loadValues"), async (H) => {
      if (T.name.toLowerCase().endsWith(".csv")) {
        const X = await jw(H, await T.text());
        i(X), e.say(Ge("templates.loadedVariants", X.length, { file: T.name }));
        return;
      }
      const R = JSON.parse(await T.text());
      if (!Array.isArray(R)) throw new Error(u("templates.expectedArray"));
      const B = [];
      for (const X of R) {
        const Q = X;
        if (typeof Q.name != "string") throw new Error(u("templates.missingName"));
        const re = {};
        for (const [ce, fe] of Object.entries(Q.values ?? {})) re[ce] = String(fe);
        B.push({ name: Q.name, values: re });
      }
      i(B), e.say(Ge("templates.loadedVariants", B.length, { file: T.name }));
    });
  }
  async function z(E) {
    const T = E.currentTarget.files?.[0];
    E.currentTarget.value = "";
    const $ = w;
    x(null);
    const H = N.current;
    N.current = null, !(!T || !$ || !F(H)) && await e.guard(u("templates.importImage"), async (R) => {
      const B = await Od(R, null, T);
      L($, B.asset.id), await e.refresh(), s((X) => new Map(X)), e.say(u("templates.importedImage", { file: T.name, slot: $ }));
    });
  }
  const P = e.document()?.assets ?? [];
  return /* @__PURE__ */ l.jsxs(pe, { component: "section", id: "templates", className: g ? "templates open" : "templates", hidden: !h, gap: "md", "aria-label": u("templates.drawerLabel"), children: [
    /* @__PURE__ */ l.jsxs(Se, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: u("templates.workspace") }),
        /* @__PURE__ */ l.jsx(J, { component: "h2", fw: 700, children: u("templates.buildVariants") })
      ] }),
      /* @__PURE__ */ l.jsx(ne, { id: "templates-close", type: "button", variant: "subtle", title: u("templates.close"), "aria-label": u("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 18rem), 1fr))", gap: "var(--mantine-spacing-md)" }, children: [
      /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
        /* @__PURE__ */ l.jsx(J, { component: "h3", fw: 600, children: u("templates.fillSlots") }),
        /* @__PURE__ */ l.jsx(pe, { id: "slot-form", gap: "sm", children: n.map((E) => {
          const T = Ep(E), $ = r.get(E.name) ?? (T === "color" ? "#000000" : "");
          return /* @__PURE__ */ l.jsxs(pe, { gap: 4, "data-slot": E.name, children: [
            T === "image" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
              /* @__PURE__ */ l.jsx(zr, { label: `${E.name}${E.required ? " *" : ""}`, title: E.description ?? void 0, "data-slot": E.name, value: r.get(E.name) ?? "", onChange: (H) => L(E.name, H ?? ""), data: [{ value: "", label: u(P.length ? "templates.leaveAsIs" : "templates.noImages") }, ...P.map((H) => ({ value: H.id, label: H.path }))] }),
              /* @__PURE__ */ l.jsx(ne, { type: "button", size: "xs", variant: "default", onClick: () => {
                x(E.name), N.current = e.project(), k.current?.click();
              }, children: u("templates.importButton") })
            ] }) : T === "color" ? /* @__PURE__ */ l.jsx(Qe, { type: "color", label: `${E.name}${E.required ? " *" : ""}`, title: E.description ?? void 0, "data-slot": E.name, value: $, onChange: (H) => L(E.name, H.currentTarget.value) }) : /* @__PURE__ */ l.jsx(Qe, { label: `${E.name}${E.required ? " *" : ""}`, title: E.description ?? void 0, "data-slot": E.name, value: $, onChange: (H) => L(E.name, H.currentTarget.value) }),
            E.description && /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: E.description })
          ] }, E.name);
        }) }),
        /* @__PURE__ */ l.jsx("input", { ref: k, id: "slot-image-file", type: "file", accept: "image/*,.svg", hidden: !0, onChange: (E) => {
          z(E);
        } }),
        /* @__PURE__ */ l.jsxs(Se, { align: "end", wrap: "wrap", children: [
          /* @__PURE__ */ l.jsx(ne, { id: "preview-variant", type: "button", onClick: () => {
            O(u("templates.preview"), [{ name: "preview", values: M() }]);
          }, children: u("templates.preview") }),
          /* @__PURE__ */ l.jsx(Qe, { id: "variant-name", label: u("templates.variantName"), value: c, onChange: (E) => d(E.currentTarget.value) }),
          /* @__PURE__ */ l.jsx(ne, { id: "add-variant", type: "button", variant: "default", onClick: () => {
            const E = c.trim();
            if (!E) {
              e.say(u("templates.variantNameRequired"), "error");
              return;
            }
            i((T) => [...T, { name: E, values: M() }]), d(""), e.say(u("templates.addedToBatch", { name: E }));
          }, children: u("templates.addToBatch") })
        ] })
      ] }),
      /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
        /* @__PURE__ */ l.jsx(J, { component: "h3", fw: 600, children: u("templates.batch") }),
        /* @__PURE__ */ l.jsx(pe, { component: "ol", id: "variant-rows", gap: "xs", m: 0, p: 0, children: a.map((E, T) => /* @__PURE__ */ l.jsx(tn, { component: "li", withBorder: !0, p: "xs", children: /* @__PURE__ */ l.jsxs(Se, { justify: "space-between", align: "flex-start", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsxs(pe, { gap: 2, style: { minWidth: 0 }, children: [
            /* @__PURE__ */ l.jsx(J, { fw: 600, children: E.name }),
            /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: Object.entries(E.values).map(([$, H]) => `${$}=${H}`).join("  ") })
          ] }),
          /* @__PURE__ */ l.jsx(ne, { type: "button", size: "xs", variant: "subtle", onClick: () => i(($) => $.filter((H, R) => R !== T)), children: u("templates.removeButton") })
        ] }) }, `${T}-${E.name}`)) }),
        /* @__PURE__ */ l.jsx("input", { ref: A, id: "values-file", type: "file", accept: "application/json,.json,text/csv,.csv", hidden: !0, onChange: (E) => {
          q(E);
        } }),
        /* @__PURE__ */ l.jsxs(Se, { wrap: "wrap", children: [
          /* @__PURE__ */ l.jsx(ne, { id: "load-values", type: "button", variant: "default", onClick: () => {
            N.current = e.project(), A.current?.click();
          }, children: u("templates.loadJson") }),
          /* @__PURE__ */ l.jsx(ne, { id: "render-batch", type: "button", disabled: !a.length, onClick: () => {
            O(u("templates.renderBatch"), a);
          }, children: a.length ? Ge("templates.renderVariants", a.length) : u("templates.renderBatch") }),
          /* @__PURE__ */ l.jsx(ne, { id: "clear-batch", type: "button", variant: "default", disabled: !a.length, onClick: () => i([]), children: u("templates.clear") })
        ] })
      ] }),
      /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
        /* @__PURE__ */ l.jsx(J, { component: "h3", fw: 600, children: u("templates.renderedVariants") }),
        /* @__PURE__ */ l.jsx("div", { id: "gallery", style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(12rem, 1fr))", gap: "var(--mantine-spacing-sm)" }, children: p.map(({ variant: E, url: T }) => /* @__PURE__ */ l.jsxs(tn, { component: "figure", withBorder: !0, p: "sm", m: 0, children: [
          /* @__PURE__ */ l.jsx("img", { src: T, alt: u("templates.variantAlt", { name: E.name }), decoding: "async", style: { display: "block", width: "100%", height: "auto" } }),
          /* @__PURE__ */ l.jsxs(pe, { component: "figcaption", gap: 4, mt: "sm", children: [
            /* @__PURE__ */ l.jsx(J, { component: "strong", children: E.name }),
            /* @__PURE__ */ l.jsx(J, { size: "xs", children: u("templates.bytesSize", { width: ge(E.width), height: ge(E.height), bytes: ge(E.bytes) }) }),
            /* @__PURE__ */ l.jsx(J, { component: "code", size: "xs", title: E.hash, children: E.hash.replace(/^sha256:/, "").slice(0, 12) }),
            /* @__PURE__ */ l.jsx(ne, { type: "button", variant: "default", size: "xs", onClick: () => {
              V(E);
            }, children: u("templates.downloadButton") })
          ] })
        ] }, `${E.name}-${E.hash}`)) })
      ] })
    ] })
  ] });
}
function qE(e) {
  const t = BE("templates-mantine-mount"), n = { current: null };
  return He("templates", t, /* @__PURE__ */ l.jsx(HE, { host: e, projectController: n })), {
    projectChanged: async (o) => {
      await n.current?.projectChanged(o);
    },
    draft: () => n.current?.draft() ?? { values: /* @__PURE__ */ new Map(), batch: [], variantName: "" },
    setOpen: (o) => n.current?.setOpen(o),
    isVisible: () => n.current?.isVisible() ?? !1
  };
}
function Np(e, t) {
  return !!(e?.group && t?.group && e.group.set === t.group.set);
}
const Nc = "application/x-assemblash-tab";
function UE({ images: e, id: t, revision: n }) {
  const o = v.useRef(null);
  return v.useEffect(() => {
    if (n !== null && o.current)
      return e.watch(o.current, t, `${kw(t)}?view=tab`);
  }, [e, t, n]), /* @__PURE__ */ l.jsx("span", { className: "project-tab-thumb", "aria-hidden": "true", children: /* @__PURE__ */ l.jsx("img", { ref: o, alt: "", "data-tab-thumbnail": t, draggable: !1 }) });
}
function WE({ host: e, bind: t }) {
  Ae();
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
  const d = n.some((g) => g.active), p = (g) => {
    const b = n[(g + n.length) % n.length];
    b && i.current?.querySelector(`[data-tab-id="${CSS.escape(b.id)}"]`)?.focus();
  }, f = (g, b, w) => {
    const x = g.key === "ArrowLeft" ? -1 : g.key === "ArrowRight" ? 1 : 0;
    if ((x !== 0 || ["Home", "End", "Delete"].includes(g.key)) && g.stopPropagation(), x !== 0 && g.altKey && g.shiftKey) {
      g.preventDefault(), a.current = w.id, e.move(w.id, b + x);
      return;
    }
    x !== 0 ? (g.preventDefault(), p(b + x)) : g.key === "Home" || g.key === "End" ? (g.preventDefault(), p(g.key === "Home" ? 0 : n.length - 1)) : g.key === "Delete" && (g.preventDefault(), e.close(w.id));
  }, h = (g, b) => {
    g.button === 1 && (g.preventDefault(), e.close(b));
  }, m = (g, b) => {
    const w = g.currentTarget.getBoundingClientRect();
    return g.clientX > w.left + w.width / 2 ? b + 1 : b;
  };
  return /* @__PURE__ */ l.jsx(
    "div",
    {
      ref: i,
      className: "project-tabs",
      role: "tablist",
      "aria-label": u("tabs.label"),
      title: u("tabs.reorderHint"),
      onDragLeave: (g) => {
        g.currentTarget.contains(g.relatedTarget) || s(null);
      },
      children: n.map((g, b) => {
        const w = g.group, x = !!w && !Np(n[b - 1], g), C = !!w && !Np(g, n[b + 1]), S = w ? u("tabs.page", { page: w.page, count: w.count, set: w.set }) : "", k = [g.name, S, g.changed ? u("tabs.changed") : ""].filter(Boolean).join(" — ");
        return /* @__PURE__ */ l.jsxs(
          "div",
          {
            className: "project-tab",
            "data-active": g.active || void 0,
            "data-changed": g.changed || void 0,
            "data-page-set": w?.set,
            "data-page-number": w?.page,
            "data-group-start": x || void 0,
            "data-group-end": C || void 0,
            "data-drop": r === b ? "before" : r === b + 1 && b === n.length - 1 ? "after" : void 0,
            draggable: !0,
            onDragStart: (N) => {
              N.dataTransfer.setData(Nc, g.id), N.dataTransfer.effectAllowed = "move";
            },
            onDragOver: (N) => {
              N.dataTransfer.types.includes(Nc) && (N.preventDefault(), N.dataTransfer.dropEffect = "move", s(m(N, b)));
            },
            onDrop: (N) => {
              const A = N.dataTransfer.getData(Nc);
              if (s(null), !A) return;
              N.preventDefault();
              const D = n.findIndex((L) => L.id === A);
              let M = m(N, b);
              D >= 0 && D < M && (M -= 1), e.move(A, M);
            },
            onDragEnd: () => s(null),
            children: [
              x && w ? /* @__PURE__ */ l.jsxs("span", { className: "project-tab-group-label", "data-group-label": w.set, title: u("tabs.groupLabel", { set: w.set }), children: [
                /* @__PURE__ */ l.jsx("i", { className: "ph ph-files", "aria-hidden": "true" }),
                w.set
              ] }) : null,
              /* @__PURE__ */ l.jsxs(
                Mn,
                {
                  className: "project-tab-button",
                  role: "tab",
                  id: `project-tab-${g.id}`,
                  "data-tab-id": g.id,
                  "aria-selected": g.active,
                  tabIndex: g.active || !d && b === 0 ? 0 : -1,
                  title: k,
                  onClick: () => e.activate(g.id),
                  onAuxClick: (N) => h(N, g.id),
                  onMouseDown: (N) => {
                    N.button === 1 && N.preventDefault();
                  },
                  onKeyDown: (N) => f(N, b, g),
                  children: [
                    w && /* @__PURE__ */ l.jsx("span", { className: "project-tab-page", "data-tab-page": w.page, "aria-hidden": "true", children: w.page }),
                    /* @__PURE__ */ l.jsx(UE, { id: g.id, revision: g.revision, images: e.images }),
                    /* @__PURE__ */ l.jsx("span", { className: "project-tab-name", children: g.name }),
                    S ? /* @__PURE__ */ l.jsx("span", { className: "sr-only", children: `, ${S}` }) : null,
                    g.changed ? /* @__PURE__ */ l.jsx("span", { className: "project-tab-marker", "data-tab-marker": g.id, role: "img", "aria-label": u("tabs.changed") }) : null
                  ]
                }
              ),
              /* @__PURE__ */ l.jsx(
                pl,
                {
                  size: "sm",
                  className: "project-tab-close",
                  "data-tab-close": g.id,
                  tabIndex: -1,
                  "aria-label": u("tabs.close", { name: g.name }),
                  title: u("tabs.close", { name: g.name }),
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
function KE(e, t) {
  let n = [], o = null;
  const r = (s) => {
    o = s, s(n);
  };
  return He("project-tabs", t, /* @__PURE__ */ l.jsx(WE, { host: e, bind: r })), {
    setTabs(s) {
      n = s, o?.(s);
    }
  };
}
const GE = 3;
class YE {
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
    if (!r.moved && Math.hypot(t - this.start.x, n - this.start.y) <= GE) return;
    const s = this.stage.page(r.axis);
    if (!s) return this.cancel();
    r.moved = !0, r.pointer = { x: t, y: n }, r.position = this.stage.overRuler(r.axis, t, n) ? null : Cw(r.axis === "vertical" ? t : n, s.from, s.scale, s.size), o && (this.saidRemoval = r.position === null, this.stage.draw(r));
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
let Wv = null;
const od = /* @__PURE__ */ new Set();
function Pp(e) {
  Wv = e;
  for (const t of od) t();
}
function XE(e) {
  return od.add(e), () => {
    od.delete(e);
  };
}
function Kv(e) {
  switch (e.fault) {
    case "duplicate":
      return u("guides.duplicate");
    case "outside":
      return u("guides.outside", { size: ge(e.size) });
    case "tooMany":
      return u("guides.tooMany", { limit: ge(Ew) });
    case "gone":
      return u("guides.gone");
    case "unreadable":
      return u("guides.unreadable");
  }
}
const Pc = (e) => u(e === "vertical" ? "guides.vertical" : "guides.horizontal");
function JE({ guide: e, outside: t, name: n, edit: o, refused: r, after: s }) {
  const a = t0(e.position), [i, c] = v.useState(a), [d, p] = v.useState(null), f = v.useRef(!1), h = (g, b) => {
    if (f.current) return;
    if (g === a) return p(null);
    const w = om(g);
    if (w === e.position)
      return c(a), p(null);
    const x = w === null ? u("guides.notANumber") : o({ kind: "move", guide: e, position: w });
    if (x || w === null) {
      if (b) return p(x);
      c(a), p(null), x && r(x);
      return;
    }
    f.current = !0, b && s({ ...e, position: w });
  }, m = u("guides.position", { axis: Pc(e.axis) });
  return /* @__PURE__ */ l.jsxs(Se, { gap: "xs", wrap: "nowrap", align: "flex-start", className: "guide-row", "data-guide": n, "data-axis": e.axis, children: [
    /* @__PURE__ */ l.jsx(J, { component: "span", size: "xs", className: "guide-axis", children: Pc(e.axis) }),
    /* @__PURE__ */ l.jsx(
      Qe,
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
        onChange: (g) => {
          c(g.currentTarget.value), p(null);
        },
        onBlur: (g) => h(g.currentTarget.value, !1),
        onKeyDown: (g) => {
          g.key === "Enter" ? (g.preventDefault(), h(g.currentTarget.value, !0)) : g.key === "Escape" && (g.preventDefault(), g.stopPropagation(), c(a), p(null));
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
        title: u("guides.remove"),
        "aria-label": u("guides.removeOne", { axis: Pc(e.axis), position: ge(e.position) }),
        onClick: () => {
          f.current = !0;
          const g = o({ kind: "remove", guide: e });
          g ? (f.current = !1, p(g)) : s(null);
        },
        children: /* @__PURE__ */ l.jsx("i", { className: "ph ph-trash", "aria-hidden": "true" })
      }
    )
  ] });
}
function ZE({ edit: e }) {
  const [t, n] = v.useState("vertical"), [o, r] = v.useState(""), [s, a] = v.useState(null);
  return /* @__PURE__ */ l.jsxs("form", { className: "guide-add", onSubmit: (i) => {
    i.preventDefault();
    const c = om(o), d = c === null ? u("guides.notANumber") : e({ kind: "add", axis: t, position: c });
    a(d), d || r("");
  }, children: [
    /* @__PURE__ */ l.jsx(
      Io,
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
      Qe,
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
    /* @__PURE__ */ l.jsx(ne, { id: "guide-add", type: "submit", size: "xs", variant: "default", fullWidth: !0, children: u("guides.add") })
  ] });
}
function QE({ edit: e, refused: t }) {
  Ae();
  const n = v.useSyncExternalStore(XE, () => Wv), { rulers: o } = v.useSyncExternalStore(Rh, lr), r = v.useRef(null), s = v.useRef(null);
  if (v.useEffect(() => {
    const f = s.current;
    if (!f || !r.current) return;
    s.current = null;
    const h = [...r.current.querySelectorAll(".guide-row")];
    (("row" in f ? h.find((b) => b.dataset.guide === f.row) : h[Math.min(f.index, h.length - 1)])?.querySelector("row" in f ? "input" : ".guide-remove") ?? r.current.querySelector("#guide-new-position"))?.focus();
  }), !n) return null;
  const { canvas: a } = n, i = zd(a), c = /* @__PURE__ */ new Map(), d = [...i].sort((f, h) => f.axis === h.axis ? f.position - h.position : f.axis === "vertical" ? -1 : 1).map((f) => {
    const h = `${f.axis}:${f.position}`, m = c.get(h) ?? 0;
    return c.set(h, m + 1), { guide: f, name: `${h}:${m}` };
  }), p = Nw(a);
  return /* @__PURE__ */ l.jsxs(pe, { ref: r, gap: "xs", id: "guides-panel", children: [
    /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: u("guides.hint") }),
    !o && /* @__PURE__ */ l.jsx(
      ne,
      {
        id: "guides-show-rulers",
        type: "button",
        size: "xs",
        variant: "subtle",
        leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-ruler", "aria-hidden": "true" }),
        onClick: () => ll("rulers"),
        children: u("view.rulers")
      }
    ),
    p ? /* @__PURE__ */ l.jsx(J, { size: "xs", role: "status", children: u("guides.unreadable") }) : /* @__PURE__ */ l.jsx(ZE, { edit: e }, No()),
    d.length > 0 && /* @__PURE__ */ l.jsx("div", { role: "group", "aria-label": u("guides.section"), className: "guide-list", children: d.map(({ guide: f, name: h }, m) => /* @__PURE__ */ l.jsx(
      JE,
      {
        name: h,
        guide: f,
        outside: !Fd(a, f),
        edit: e,
        refused: t,
        after: (g) => {
          s.current = g ? { row: `${g.axis}:${g.position}:0` } : { index: m };
        }
      },
      `${No()}:${h}`
    )) }),
    (d.length > 0 || p) && /* @__PURE__ */ l.jsx(
      ne,
      {
        id: "guides-clear",
        type: "button",
        size: "xs",
        variant: "subtle",
        onClick: () => {
          e({ kind: "clear", guides: i }), s.current = { index: 0 };
        },
        children: u("guides.clear")
      }
    )
  ] }, n.page);
}
function e1(e, t, n) {
  return He("guide-panel", e, /* @__PURE__ */ l.jsx(QE, { edit: t, refused: n }));
}
const Tp = 6, t1 = 3, In = 1e-6, Ds = { guide: 0, margin: 1, page: 2, layer: 3 };
function Gv(e, t, n, o, r) {
  for (const s of e) {
    if (s.visible === !1 || t.has(s.id)) continue;
    const { transform: a } = s, i = a.rotation ?? 0;
    r.push(Iu({ x: a.x + n, y: a.y + o, width: a.width, height: a.height, rotation: i })), s.type === "group" && i === 0 && !a.flipHorizontal && !a.flipVertical && Gv(s.children ?? [], t, n + a.x, o + a.y, r);
  }
  return r;
}
function Mp(e) {
  const t = [];
  for (const n of e.filter(({ at: o }) => Number.isFinite(o)).sort((o, r) => o.at - r.at || o.rank - r.rank)) {
    const o = t[t.length - 1];
    !o || n.at - o.at > In ? t.push(n) : n.rank < o.rank && (t[t.length - 1] = n);
  }
  return t;
}
function Ip(e, t) {
  const n = t.map(({ start: a }) => a), o = t.map(({ start: a, size: i }) => a + i), r = (a) => ({ at: a, rank: Ds.layer }), s = (a) => a.filter(Number.isFinite).sort((i, c) => i - c);
  return {
    edges: Mp([...e, ...n.map(r), ...o.map(r)]),
    centres: Mp([...e, ...t.map(({ start: a, size: i }) => r(a + i / 2))]),
    starts: s(n),
    ends: s(o)
  };
}
function Yv({ canvas: e, layers: t, moving: n, guides: o, margins: r, view: s }) {
  const { width: a, height: i } = e, c = (x) => [0, x / 2, x].map((C) => ({ at: C, rank: Ds.page })), d = c(a), p = c(i);
  if (o)
    for (const x of zd(e))
      Fd(e, x) && (x.axis === "vertical" ? d : p).push({ at: x.position, rank: Ds.guide });
  const f = r ? Pw(e) : null;
  if (f) {
    for (const x of [f.left, a - f.right]) d.push({ at: x, rank: Ds.margin });
    for (const x of [f.top, i - f.bottom]) p.push({ at: x, rank: Ds.margin });
  }
  const h = Math.max(0, s?.x ?? 0), m = Math.min(a, s ? s.x + s.width : a), g = Math.max(0, s?.y ?? 0), b = Math.min(i, s ? s.y + s.height : i), w = Gv(t, n, 0, 0, []).filter((x) => !s || x.x < m && x.x + x.width > h && x.y < b && x.y + x.height > g);
  return {
    x: Ip(d, w.map((x) => ({ start: x.x, size: x.width }))),
    y: Ip(p, w.map((x) => ({ start: x.y, size: x.height })))
  };
}
function Di(e, t, n) {
  let o = 0, r = e.length;
  for (; o < r; ) {
    const s = o + r >> 1;
    n(e[s]) < t ? o = s + 1 : r = s;
  }
  return o;
}
const Rp = (e) => e;
function Xv(e, t) {
  let n = null;
  for (const [o, { value: r, lines: s }] of e.entries()) {
    const a = Di(s, r, (i) => i.at);
    for (const i of [s[a - 1], s[a]]) {
      if (!i) continue;
      const c = Math.abs(i.at - r);
      c > t || (!n || c < n.distance - In || c <= n.distance + In && i.rank < n.rank) && (n = { edge: o, at: i.at, distance: c, rank: i.rank });
    }
  }
  return n;
}
function rd(e, t) {
  const n = e[Di(e, t - In, (o) => o.at)];
  return n && n.at <= t + In ? n.at : void 0;
}
function n1(e, { axis: t, at: n }) {
  const { edges: o, centres: r } = t === "vertical" ? e.x : e.y;
  return rd(o, n) !== void 0 || rd(r, n) !== void 0;
}
function Ap(e, t, n, o, r) {
  const s = [0, t / 2, t], a = [o.edges, o.centres, o.edges], i = Xv(s.map((f, h) => ({ value: e + f + n, lines: a[h] })), r);
  if (i) {
    const f = i.at - (e + s[i.edge]), h = s.flatMap((m, g) => rd(a[g], e + m + f) ?? []);
    return { delta: f, at: [...new Set(h)] };
  }
  const c = e + n, d = o.ends[Di(o.ends, c + r + In, Rp) - 1], p = o.starts[Di(o.starts, c + t - r - In, Rp)];
  if (d !== void 0 && p !== void 0 && p - d >= t) {
    const f = d + (p - d - t) / 2;
    if (Math.abs(f - c) <= r) return { delta: f - e, at: [d, p] };
  }
  return { delta: Math.round(n) + 0, at: [] };
}
const sd = (e, t) => [
  ...e.map((n) => ({ axis: "vertical", at: n })),
  ...t.map((n) => ({ axis: "horizontal", at: n }))
];
function o1(e, t, n, o, r) {
  if (!o) return { dx: Math.round(t) + 0, dy: Math.round(n) + 0, marks: [] };
  const s = Ap(e.x, e.width, t, o.x, r), a = Ap(e.y, e.height, n, o.y, r);
  return { dx: s.delta, dy: a.delta, marks: sd(s.at, a.at) };
}
function r1(e, t, n, o, { ratio: r, centre: s }, a, i) {
  const c = (h, m, g, b, w) => {
    if (g === 0 || m <= 0) return null;
    const x = g > 0 ? h + m : h, C = g > 0 ? h : h + m, S = Xv((s ? [x + b, C - b] : [x + b]).map((A) => ({ value: A, lines: w.edges })), i);
    if (!S) return null;
    const k = S.edge === 0 ? S.at - x : C - S.at, N = 1 + g * k * (s ? 2 : 1) / m;
    return N * m < Math.min(1, m) ? null : { delta: k, at: S.at, distance: S.distance, factor: N };
  }, d = { x: t.includes("e") ? 1 : t.includes("w") ? -1 : 0, y: t.includes("s") ? 1 : t.includes("n") ? -1 : 0 };
  if (r && d.x && d.y && e.width > 0 && e.height > 0) {
    const h = s ? 2 : 1, m = 1 + d.x * n * h / e.width, g = 1 + d.y * o * h / e.height, b = Math.abs(m - 1) >= Math.abs(g - 1) ? m : g, w = (k, N, A) => k * (A - 1) * N / h, x = c(e.x, e.width, d.x, w(d.x, e.width, b), a.x), C = c(e.y, e.height, d.y, w(d.y, e.height, b), a.y), S = x && (!C || x.distance <= C.distance + In) ? x : C;
    return S ? {
      dx: w(d.x, e.width, S.factor),
      dy: w(d.y, e.height, S.factor),
      marks: sd(S === x ? [S.at] : [], S === x ? [] : [S.at])
    } : { dx: n, dy: o, marks: [] };
  }
  const p = c(e.x, e.width, d.x, n, a.x), f = c(e.y, e.height, d.y, o, a.y);
  return { dx: p?.delta ?? n, dy: f?.delta ?? o, marks: sd(p ? [p.at] : [], f ? [f.at] : []) };
}
function s1(e, t) {
  return t.filter(({ axis: n, at: o }) => {
    const [r, s] = n === "vertical" ? [e.x, e.width] : [e.y, e.height];
    return Math.abs(r - o) <= In || Math.abs(r + s - o) <= In;
  });
}
const ad = (e) => e.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase();
function a1(e) {
  return e.map((t) => ({
    item: t,
    text: ad(t.label),
    extra: ad(`${t.group} ${t.keywords ?? ""}`)
  }));
}
function Lp(e, t) {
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
function i1(e, t, n = 60) {
  const o = ad(t.trim()).split(/\s+/).filter(Boolean);
  if (!o.length) return e.slice(0, n).map((s) => s.item);
  const r = [];
  for (const { item: s, text: a, extra: i } of e) {
    let c = 0;
    for (const d of o)
      if (c += Math.min(Lp(a, d), 4 + Lp(i, d)), !Number.isFinite(c)) break;
    Number.isFinite(c) && r.push({ item: s, rank: c });
  }
  return r.sort((s, a) => s.rank - a.rank).slice(0, n).map((s) => s.item);
}
function l1(e) {
  return e === "canvas" ? u("shortcuts.canvasOnly") : e === "tabs" ? u("shortcuts.inTabs") : e === "tree" ? u("shortcuts.inTree") : e === "text" ? u("shortcuts.inText") : "";
}
function c1() {
  return /* @__PURE__ */ l.jsxs(pe, { gap: "sm", id: "shortcut-list", children: [
    Ah.map(({ id: e, label: t, bindings: n }) => /* @__PURE__ */ l.jsxs(Se, { gap: "xs", justify: "space-between", className: "shortcut-row", children: [
      /* @__PURE__ */ l.jsx(J, { size: "sm", children: u(t) }),
      /* @__PURE__ */ l.jsx(Se, { gap: 4, children: n.map(({ keys: o, scope: r }) => /* @__PURE__ */ l.jsxs("span", { className: "shortcut-binding", children: [
        l1(r),
        " ",
        /* @__PURE__ */ l.jsx(Fs, { size: "sm", children: xf(o) })
      ] }, o)) })
    ] }, e)),
    /* @__PURE__ */ l.jsx(J, { size: "sm", children: u("canvas.resizeHelp") }),
    /* @__PURE__ */ l.jsx(J, { size: "sm", children: u("properties.scrub") }),
    /* @__PURE__ */ l.jsxs(Se, { justify: "space-between", children: [
      /* @__PURE__ */ l.jsx(J, { size: "sm", children: u("canvas.zoomLabel") }),
      /* @__PURE__ */ l.jsxs(Fs, { size: "sm", children: [
        xf("Mod"),
        " + ",
        u("shortcuts.wheel")
      ] })
    ] })
  ] });
}
function d1({ commands: e, choose: t }) {
  const [n, o] = v.useState(""), [r, s] = v.useState(0), a = v.useRef(null), i = v.useMemo(() => a1(e), [e]), c = v.useMemo(() => i1(i, n), [i, n]);
  return v.useLayoutEffect(() => {
    a.current?.children[r]?.scrollIntoView({ block: "nearest" });
  }, [r, c]), /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
    /* @__PURE__ */ l.jsx(
      Qe,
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
      Mn,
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
          /* @__PURE__ */ l.jsx(J, { component: "span", size: "sm", truncate: !0, title: d.label, children: d.label }),
          /* @__PURE__ */ l.jsx(J, { component: "span", size: "xs", c: "dimmed", truncate: !0, children: d.group }),
          d.hint && /* @__PURE__ */ l.jsx(Fs, { size: "xs", children: d.hint })
        ]
      },
      d.id
    )) }),
    !c.length && /* @__PURE__ */ l.jsx(J, { role: "status", size: "sm", c: "dimmed", children: u("commands.empty") }),
    /* @__PURE__ */ l.jsxs(Se, { gap: "xs", justify: "flex-end", children: [
      /* @__PURE__ */ l.jsx(Fs, { children: "↵" }),
      /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: u("commands.choose") }),
      /* @__PURE__ */ l.jsx(Fs, { children: "Esc" }),
      /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: u("common.close") })
    ] })
  ] });
}
function u1(e) {
  let t = !1, n = () => {
  };
  function o() {
    Ae();
    const [r, s] = v.useState(null);
    v.useLayoutEffect(() => {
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
        children: r === "shortcuts" ? /* @__PURE__ */ l.jsx(c1, {}) : r && /* @__PURE__ */ l.jsx(d1, { commands: r, choose: (i) => {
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
const So = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" });
function Js(e) {
  return e.name ?? (e.type === "text" ? e.text : e.type) ?? e.type;
}
function f1(e) {
  return e.type === "shape" ? { rect: "ph-square", ellipse: "ph-circle", line: "ph-line-segment", path: "ph-bezier-curve" }[_d(e) ?? ""] ?? "ph-shapes" : { text: "ph-text-t", image: "ph-image", svg: "ph-pen-nib", group: "ph-stack" }[e.type] ?? "ph-square";
}
function p1({ layer: e, offset: t, source: n }) {
  const o = v.useRef(null), r = v.useRef(n);
  r.current = n;
  const s = n && Tw(e) ? Mw(e, n, t) : null, [a, i] = v.useState(!1), [c, d] = v.useState(() => s ? Sf(s) : null);
  return v.useEffect(() => {
    if (!o.current || typeof IntersectionObserver > "u") return;
    const p = new IntersectionObserver((f) => i(f.some((h) => h.isIntersecting)));
    return p.observe(o.current), () => p.disconnect();
  }, []), v.useEffect(() => {
    if (!s) {
      d(null);
      return;
    }
    const p = Sf(s);
    if (p) {
      d(p);
      return;
    }
    if (!a) return;
    const f = n.project;
    return Iw(f, s, () => {
      const h = r.current;
      return h && h.project === f ? Rw(e, h, t) : null;
    }, d);
  }, [s, a]), /* @__PURE__ */ l.jsxs(ae, { ref: o, className: "layer-icon", "data-thumbnail": c ? "" : void 0, children: [
    So(f1(e)),
    c ? /* @__PURE__ */ l.jsx("img", { className: "layer-thumb", src: c, alt: "", draggable: !1 }) : null
  ] });
}
function Wa({ name: e, label: t }) {
  return /* @__PURE__ */ l.jsx("span", { className: "layer-mark", role: "img", title: u(t), "aria-label": u(t), children: So(e) });
}
function h1({ layer: e, finish: t }) {
  const n = v.useRef(null), o = v.useRef(!1);
  v.useEffect(() => {
    n.current?.focus(), n.current?.select();
  }, []);
  const r = (s) => {
    o.current || (o.current = !0, t(s ? n.current?.value.trim() ?? "" : null));
  };
  return /* @__PURE__ */ l.jsx(
    Qe,
    {
      ref: n,
      size: "xs",
      autoFocus: !0,
      defaultValue: Js(e),
      classNames: { input: "layer-rename" },
      "aria-label": u("layers.renameHint"),
      onClick: (s) => s.stopPropagation(),
      onBlur: () => r(!0),
      onKeyDown: (s) => {
        s.stopPropagation(), (s.key === "Enter" || s.key === "Escape") && (s.preventDefault(), r(s.key === "Enter"));
      }
    }
  );
}
function m1({ layer: e, depth: t, parent: n, offset: o, inheritedGuard: r, snapshot: s, commands: a, elementProps: i, renaming: c, startRename: d, finishRename: p, expanded: f, hasChildren: h, toggleExpanded: m }) {
  const [g, b] = v.useState(!1), [w, x] = v.useState(!1), C = v.useRef(null);
  v.useEffect(() => () => {
    C.current && clearTimeout(C.current.timer);
  }, []);
  const S = s.selectedIds.includes(e.id), k = !r && Us(e), N = r || !!ji(e), A = !r && !e.protected && !e.readOnly, D = (L, I) => {
    S || a.select(e.id, !1), a.contextMenu?.(e.id, L, I);
  }, M = () => {
    C.current && clearTimeout(C.current.timer);
  };
  return /* @__PURE__ */ l.jsx(
    ae,
    {
      ...i,
      className: `${i.className} layer${S ? " selected" : ""}${N ? " guarded" : ""}${e.visible === !1 ? " hidden-layer" : ""}${g ? " dragging" : ""}${w ? " drop-target" : ""}`,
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
        L.preventDefault(), D(L.clientX, L.clientY);
      },
      onPointerDown: (L) => {
        if (L.pointerType !== "touch" || !a.contextMenu) return;
        M();
        const I = L.clientX, V = L.clientY;
        C.current = { x: I, y: V, fired: !1, timer: setTimeout(() => {
          C.current && (C.current.fired = !0), D(I, V);
        }, 450) };
      },
      onPointerMove: (L) => {
        C.current && Math.hypot(L.clientX - C.current.x, L.clientY - C.current.y) > 8 && M();
      },
      onPointerUp: M,
      onPointerCancel: M,
      onDragStart: (L) => {
        L.dataTransfer.setData("text/plain", e.id), b(!0), a.dragStarts?.(e.id);
      },
      onDragEnd: () => {
        b(!1), x(!1), a.dragEnds?.();
      },
      onDragOver: (L) => {
        L.preventDefault(), x(!0);
      },
      onDragLeave: () => x(!1),
      onDrop: (L) => {
        L.preventDefault(), x(!1);
        const I = L.dataTransfer.getData("text/plain");
        if (!I || I === e.id || !s.document) return;
        const V = Le(Me(s.document)), O = n ? V.find((q) => q.layer.id === n)?.layer : null, F = (O?.type === "group" ? O.children ?? [] : Me(s.document)).filter((q) => q.id !== I).findIndex((q) => q.id === e.id) + 1;
        a.reorder(I, e.id, e.type === "group" ? { at: "in", parent: e.id } : n ? { at: "in", parent: n, index: F } : { at: "root", index: F });
      },
      children: /* @__PURE__ */ l.jsxs(Se, { gap: 6, wrap: "nowrap", children: [
        h ? /* @__PURE__ */ l.jsx(
          wn,
          {
            className: "layer-control layer-caret",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-layer-toggle": e.id,
            title: u(f ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-label": u(f ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-expanded": f,
            onClick: (L) => {
              L.stopPropagation(), m();
            },
            children: So(f ? "ph-caret-down" : "ph-caret-right")
          }
        ) : /* @__PURE__ */ l.jsx("span", { className: "layer-caret", "aria-hidden": "true" }),
        /* @__PURE__ */ l.jsx(p1, { layer: e, offset: o, source: s.thumbnails ?? null }),
        /* @__PURE__ */ l.jsx(ae, { style: { flex: 1, minWidth: 0 }, children: c ? /* @__PURE__ */ l.jsx(h1, { layer: e, finish: (L) => {
          p(), L !== null && L !== (e.name ?? "") && a.rename(e.id, L);
        } }) : /* @__PURE__ */ l.jsx(
          J,
          {
            component: "span",
            className: "name",
            size: "sm",
            truncate: !0,
            title: ji(e) ?? u("layers.renameHint"),
            onDoubleClick: (L) => {
              L.stopPropagation(), k && d();
            },
            children: Js(e)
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
            title: u(e.locked ? "layers.unlock" : "layers.lock"),
            "aria-label": u(e.locked ? "layers.unlock" : "layers.lock"),
            "aria-pressed": !!e.locked,
            onClick: (L) => {
              L.stopPropagation(), a.toggleLocked(e.id);
            },
            children: So(e.locked ? "ph-lock" : "ph-lock-open")
          }
        ) : e.protected ? /* @__PURE__ */ l.jsx(Wa, { name: "ph-shield-check", label: "layers.protectedMark" }) : e.readOnly ? /* @__PURE__ */ l.jsx(Wa, { name: "ph-shield", label: "layers.readOnlyMark" }) : e.locked ? /* @__PURE__ */ l.jsx(Wa, { name: "ph-lock", label: "layers.lockedMark" }) : null }),
        /* @__PURE__ */ l.jsx("span", { className: "layer-slot", children: k ? /* @__PURE__ */ l.jsx(
          wn,
          {
            className: "layer-control layer-eye",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-on": e.visible === !1 ? "" : void 0,
            title: u(e.visible === !1 ? "layers.show" : "layers.hide"),
            "aria-label": u(e.visible === !1 ? "layers.show" : "layers.hide"),
            onClick: (L) => {
              L.stopPropagation(), a.toggleVisibility(e.id);
            },
            children: So(e.visible === !1 ? "ph-eye-slash" : "ph-eye")
          }
        ) : e.visible === !1 ? /* @__PURE__ */ l.jsx(Wa, { name: "ph-eye-slash", label: "layers.hiddenMark" }) : null })
      ] })
    }
  );
}
function g1({ snapshot: e, commands: t }) {
  Ae();
  const [n, o] = v.useState(null), [r, s] = v.useState({}), a = e.document ? Me(e.document) : [], i = v.useMemo(() => {
    const f = e.query.trim().toLowerCase(), h = (b) => Js(b).toLowerCase().includes(f) || b.type === "group" && (b.children ?? []).some(h), m = (b, w) => {
      const x = b.transform;
      return w && !x.rotation && !x.flipHorizontal && !x.flipVertical ? { x: w.x + x.x, y: w.y + x.y } : null;
    }, g = (b, w, x, C) => [...b].reverse().filter((S) => !f || h(S)).map((S) => ({
      value: S.id,
      label: Js(S),
      layer: S,
      parent: w,
      guarded: x,
      offset: C,
      ...S.type === "group" ? { children: g(S.children ?? [], S.id, x || !Us(S), m(S, C)) } : {}
    }));
    return g(e.document ? Me(e.document) : [], null, !1, { x: 0, y: 0 });
  }, [e.document, e.query]), c = v.useMemo(() => {
    const f = /* @__PURE__ */ new Map(), h = (m) => {
      for (const g of m)
        f.set(g.value, g), g.children && h(g.children);
    };
    return h(i), f;
  }, [i]), d = v.useMemo(() => Object.fromEntries([...c.keys()].map((f) => [f, r[f] ?? !0])), [c, r]), p = lv({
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
    Bl,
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
        if (m && (f.key === "F2" && (f.preventDefault(), f.stopPropagation(), !m.guarded && Us(m.layer) && (t.renameStarts?.(m.value), o(m.value))), (f.key === "Enter" || f.key === " ") && (f.preventDefault(), f.stopPropagation(), t.select(m.value, f.shiftKey || f.ctrlKey || f.metaKey)), f.key === "F10" && f.shiftKey)) {
          f.preventDefault(), f.stopPropagation(), e.selectedIds.includes(m.value) || t.select(m.value, !1);
          const g = (h.classList.contains("layer") ? h : h.querySelector(".layer")).getBoundingClientRect();
          t.contextMenu?.(m.value, g.left + 24, g.top + 24);
        }
      },
      renderNode: ({ node: f, level: h, elementProps: m, expanded: g, hasChildren: b }) => {
        const { layer: w, parent: x, guarded: C, offset: S } = f;
        return /* @__PURE__ */ l.jsx(
          m1,
          {
            layer: w,
            depth: h - 1,
            parent: x,
            offset: S,
            inheritedGuard: C,
            snapshot: e,
            commands: t,
            elementProps: m,
            renaming: n === w.id,
            startRename: () => {
              t.renameStarts?.(w.id), o(w.id);
            },
            finishRename: () => o(null),
            expanded: g,
            hasChildren: b,
            toggleExpanded: () => p.toggleExpanded(w.id)
          }
        );
      }
    }
  ) : /* @__PURE__ */ l.jsx(ae, { component: "ul", id: "layers", role: "tree", "aria-label": u("layers.tab"), m: 0, p: 0, style: { listStyle: "none" }, children: /* @__PURE__ */ l.jsx(ae, { component: "li", className: `layers-empty${a.length ? " compact" : ""}`, p: "md", children: /* @__PURE__ */ l.jsxs(pe, { gap: "xs", align: "center", children: [
    /* @__PURE__ */ l.jsx(ae, { children: So(a.length ? "ph-magnifying-glass" : "ph-stack-simple") }),
    /* @__PURE__ */ l.jsx(J, { fw: 600, children: u(a.length ? "layers.noMatching" : "layers.none") }),
    /* @__PURE__ */ l.jsx(J, { size: "sm", c: "dimmed", children: u(a.length ? "layers.trySearch" : "layers.emptyHint") })
  ] }) }) });
}
function v1({ snapshot: e }) {
  Ae();
  const t = [...e.history?.entries ?? []].reverse(), n = e.history?.position ?? 0, o = t.find((i) => i.position === n), r = No(), s = v.useMemo(() => Dv(r), [r]), a = new Map(e.document ? Le(Me(e.document)).map(({ layer: i }) => [i.id, Js(i).slice(0, 100)]) : []);
  return /* @__PURE__ */ l.jsxs(ae, { component: "ol", id: "history", m: 0, children: [
    t.length === 0 ? /* @__PURE__ */ l.jsx(ae, { component: "li", className: "history-empty", children: /* @__PURE__ */ l.jsx(J, { size: "sm", c: "dimmed", children: u("history.empty") }) }) : null,
    t.map((i) => {
      const c = i.position > n, d = i === o, p = i.recordedAt ? new Date(i.recordedAt) : null, f = Au({ kind: i.kind, operation: i.operation?.op }), h = i.outcome, m = [.../* @__PURE__ */ new Set([...h?.created ?? [], ...h?.changed ?? [], ...h?.removed ?? []])], g = m.length === 1 ? a.get(m[0]) : null, b = g ? `${f} · ${g}` : f, w = i.actor.detail === "reference UI" ? null : i.actor.detail, x = [Lu(i.actor.kind), w].filter(Boolean).join(" · ");
      return /* @__PURE__ */ l.jsxs(
        ae,
        {
          component: "li",
          "aria-current": d ? "step" : void 0,
          className: `history-entry${c ? " undone" : ""}${d ? " current" : ""}`,
          children: [
            /* @__PURE__ */ l.jsx("span", { className: "history-position", children: i.position }),
            /* @__PURE__ */ l.jsxs("span", { className: "history-text", children: [
              /* @__PURE__ */ l.jsx(J, { component: "span", className: "history-kind", size: "sm", truncate: !0, title: b, children: f }),
              g && /* @__PURE__ */ l.jsx(J, { component: "span", size: "xs", truncate: !0, title: g, children: g }),
              /* @__PURE__ */ l.jsxs(J, { component: "span", className: "history-actor", size: "xs", truncate: !0, title: x, children: [
                x,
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
function y1({ snapshot: e, commands: t }) {
  Ae();
  const [n, o] = v.useState(e.dock ?? "properties");
  v.useEffect(() => {
    e.dock && o(e.dock);
  }, [e.dock]);
  const r = e.document ? Le(Me(e.document)) : [], s = r.filter((f) => e.selectedIds.includes(f.layer.id)), a = s.length > 0 && s.every((f) => {
    if (!Us(f.layer)) return !1;
    let h = f.parent;
    for (; h; ) {
      const m = r.find((g) => g.layer.id === h);
      if (!m || !Us(m.layer)) return !1;
      h = m.parent;
    }
    return !0;
  }), i = v.useRef({ editable: !1, canGroup: !1 });
  e.pressed || (i.current = { editable: a, canGroup: a && s.length > 1 });
  const { editable: c, canGroup: d } = i.current, p = (f) => {
    (f === "properties" || f === "layers" || f === "history" || f === "activity") && (o(f), t.showDock(f));
  };
  return /* @__PURE__ */ l.jsxs(
    xt,
    {
      value: n,
      onChange: p,
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "structure-tabs",
      classNames: { root: "structure-tabs-root", list: "structure-tab-list", tab: "structure-tab", panel: "structure-tab-panel" },
      children: [
        /* @__PURE__ */ l.jsxs(xt.List, { "aria-label": u("structure.tabsLabel"), children: [
          /* @__PURE__ */ l.jsx(xt.Tab, { id: "properties-tab", value: "properties", children: u("properties.tab") }),
          /* @__PURE__ */ l.jsx(xt.Tab, { id: "layers-tab", value: "layers", children: u("layers.tab") }),
          /* @__PURE__ */ l.jsx(xt.Tab, { id: "history-tab", value: "history", children: u("history.tab") }),
          /* @__PURE__ */ l.jsx(xt.Tab, { id: "activity-tab", value: "activity", "aria-controls": "activity-view", children: u("activity.tab") })
        ] }),
        /* @__PURE__ */ l.jsx(xt.Panel, { value: "properties", id: "properties-panel", className: "dock-view", children: /* @__PURE__ */ l.jsx("div", { id: "advanced-inspector" }) }),
        /* @__PURE__ */ l.jsx(xt.Panel, { value: "layers", id: "layers-view", className: "dock-view", children: /* @__PURE__ */ l.jsxs(pe, { className: "layers-content", gap: "xs", children: [
          /* @__PURE__ */ l.jsx(
            Qe,
            {
              id: "layer-search",
              value: e.query,
              disabled: $p(e.document),
              placeholder: u($p(e.document) ? "layers.noSearch" : "layers.searchPlaceholder"),
              "aria-label": u("layers.searchPlaceholder"),
              onChange: (f) => t.setQuery(f.currentTarget.value)
            }
          ),
          /* @__PURE__ */ l.jsx(g1, { snapshot: e, commands: t }),
          /* @__PURE__ */ l.jsxs(
            Se,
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
                    leftSection: So("ph-stack"),
                    "data-selection-action": "context.group",
                    onClick: (f) => t.presses.click(f.nativeEvent),
                    children: u("layers.groupButton")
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
                    leftSection: So("ph-trash"),
                    "data-selection-action": "context.delete",
                    onClick: (f) => t.presses.click(f.nativeEvent),
                    children: u("layers.deleteButton")
                  }
                )
              ]
            }
          )
        ] }) }),
        /* @__PURE__ */ l.jsx(xt.Panel, { value: "history", id: "history-view", className: "dock-view", children: /* @__PURE__ */ l.jsx(v1, { snapshot: e }) }),
        /* @__PURE__ */ l.jsx(xt.Panel, { value: "activity", id: "activity-view", "aria-labelledby": "activity-tab", className: "dock-view", children: n === "activity" && /* @__PURE__ */ l.jsx(Ov, { scope: "project" }) })
      ]
    }
  );
}
function $p(e) {
  return !e || Me(e).length === 0;
}
function b1(e, t, n) {
  let o = (a) => {
  };
  function r() {
    const [a, i] = v.useState(t);
    return v.useEffect(() => (o = (c) => i({ ...c }), () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ l.jsx(y1, { snapshot: a, commands: n });
  }
  const s = He("structure", e, /* @__PURE__ */ l.jsx(r, {}));
  return { setSnapshot: (a) => o(a), destroy: s };
}
function Jv(e) {
  return typeof e != "string" || !/^#[\da-f]{6}([\da-f]{2})?$/i.test(e) ? null : e.toLowerCase().replace(/^(#[\da-f]{6})ff$/, "$1");
}
function w1(e) {
  const t = /* @__PURE__ */ new Set(), n = (r) => {
    const s = Jv(r);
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
function x1(e, t) {
  const n = Jv(t);
  return n ? [n, ...e.filter((o) => o !== n)].slice(0, 8) : e;
}
function S1(e, t, n, o) {
  const r = o.altKey ? 0.1 : o.shiftKey ? 10 : 1, s = e + Math.trunc(t / 3) * (n.step ?? 1) * r;
  return Math.max(n.min ?? -1 / 0, Math.min(n.max ?? 1 / 0, Number(s.toFixed(6))));
}
function j1(e, t, n, o, r) {
  const s = n.value, a = n.valueAsNumber;
  if (!Number.isFinite(a) || n.disabled || e.button !== 0 || !e.isPrimary) return () => {
  };
  e.preventDefault();
  const i = new AbortController(), c = { signal: i.signal }, d = (h) => {
    i.signal.aborted || (i.abort(), delete t.dataset.scrubbing, t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), !h || !n.isConnected || n.disabled || n.valueAsNumber === a ? n.value = s : r(n.value));
  }, p = () => d(!1), f = (h) => {
    if (h.pointerId !== e.pointerId) return;
    const m = h.clientX - e.clientX;
    n.value = Math.abs(m) < 3 ? s : String(S1(a, m, o, h));
  };
  return t.dataset.scrubbing = "", t.setPointerCapture(e.pointerId), t.addEventListener("pointermove", f, c), t.addEventListener("pointerup", (h) => {
    h.pointerId === e.pointerId && (f(h), d(!0));
  }, c), t.addEventListener("lostpointercapture", p, c), t.addEventListener("pointercancel", p, c), window.addEventListener("blur", p, c), window.addEventListener("keydown", (h) => {
    h.key === "Escape" && (h.preventDefault(), h.stopImmediatePropagation(), p());
  }, { ...c, capture: !0 }), p;
}
const Fr = (e) => typeof e == "function" ? e() : e, go = /* @__PURE__ */ new Map();
function k1(e) {
  Ae();
  const t = Fr(e.label), n = e.title === void 0 ? void 0 : Fr(e.title), o = v.useRef(e.value), r = v.useRef(null), s = v.useRef(null);
  v.useEffect(() => () => s.current?.(), []);
  const a = (c) => {
    c !== (go.get(e.id) ?? o.current) && (o.current = c, go.set(e.id, c), e.onCommit(c));
  };
  if (e.options)
    return /* @__PURE__ */ l.jsx(
      To,
      {
        ref: (c) => {
          c && e.onMount?.(c);
        },
        id: e.id,
        label: t,
        "aria-label": t,
        title: n,
        size: e.size,
        defaultValue: e.value,
        disabled: e.disabled,
        data: e.options.map((c) => ({ value: c.value, label: Fr(c.label) })),
        classNames: e.className ? { input: e.className } : void 0,
        onChange: (c) => a(c.currentTarget.value)
      }
    );
  if (e.type === "textarea")
    return /* @__PURE__ */ l.jsx(
      Qo,
      {
        ref: (c) => {
          c && e.onMount?.(c);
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
        onChange: (c) => {
          c.nativeEvent.type === "change" && a(c.currentTarget.value);
        },
        onBlur: (c) => a(c.currentTarget.value),
        onKeyDown: (c) => {
          c.key !== "Enter" || !(c.ctrlKey || c.metaKey) || (c.preventDefault(), a(c.currentTarget.value));
        }
      }
    );
  const i = e.scrub && !e.disabled ? /* @__PURE__ */ l.jsx(
    "span",
    {
      className: "scrub-label",
      "data-scrub": e.id,
      title: u("properties.scrub"),
      onPointerDown: (c) => {
        !r.current || !e.scrub || (s.current?.(), s.current = j1(c.nativeEvent, c.currentTarget, r.current, e.scrub, a));
      },
      children: t
    }
  ) : t;
  return /* @__PURE__ */ l.jsx(
    Qe,
    {
      ref: (c) => {
        r.current = c, c && e.onMount?.(c);
      },
      id: e.id,
      "data-inspector-field": !0,
      label: i,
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
      onChange: (c) => {
        c.nativeEvent.type === "change" && a(c.currentTarget.value);
      },
      onBlur: (c) => a(c.currentTarget.value),
      onKeyDown: (c) => {
        c.key === "Enter" && (c.preventDefault(), a(c.currentTarget.value));
      }
    }
  );
}
function C1(e) {
  Ae();
  const t = Fr(e.label), n = e.title === void 0 ? void 0 : Fr(e.title), o = /* @__PURE__ */ l.jsx(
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
let Du = 0;
function E1(e) {
  Ae();
  const [t, n] = v.useState(e.checked);
  return v.useEffect(() => {
    n(e.checked);
  }, [e.checked]), /* @__PURE__ */ l.jsx(
    kn,
    {
      id: e.id,
      label: Fr(e.label),
      checked: t,
      disabled: e.disabled,
      classNames: e.className ? { input: e.className } : void 0,
      onChange: (o) => {
        n(o.currentTarget.checked), e.onChange(o.currentTarget.checked);
      }
    }
  );
}
function Bs(e, t) {
  return He(`inspector-checkbox-${++Du}`, e, /* @__PURE__ */ l.jsx(E1, { ...t }));
}
function $t(e, t) {
  return He(`inspector-field-${++Du}`, e, /* @__PURE__ */ l.jsx(k1, { ...t }));
}
function ht(e, t) {
  return He(`inspector-button-${++Du}`, e, /* @__PURE__ */ l.jsx(C1, { ...t }));
}
let id = [], Oi = null, Zv = null;
function Qv(e) {
  Oi !== e && (Oi = e, Zv = null);
}
function N1({ choose: e }) {
  const t = Zv ??= Oi ? w1(Oi) : [];
  return /* @__PURE__ */ l.jsx(Ln.Autosize, { mah: 144, children: [["recent", id], ["document", t]].map(([n, o]) => o.length > 0 && /* @__PURE__ */ l.jsxs(pe, { gap: 4, mb: 4, "data-swatches": n, children: [
    /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: u(n === "recent" ? "paint.recent" : "paint.document") }),
    /* @__PURE__ */ l.jsx(Se, { gap: 4, role: "group", "aria-label": u(n === "recent" ? "paint.recent" : "paint.document"), children: o.map((r) => /* @__PURE__ */ l.jsx(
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
let ey = null;
function Dp(e) {
  ey = e;
}
const Op = /^#[\da-f]{6}(?:[\da-f]{2})?$/i;
function zp(e) {
  return typeof e == "string" ? e : JSON.stringify(e, null, 2);
}
function zi(e) {
  return Array.isArray(e) ? `[${e.map(zi).join(",")}]` : e && typeof e == "object" ? `{${Object.keys(e).sort().map(
    (t) => `${JSON.stringify(t)}:${zi(e[t])}`
  ).join(",")}}` : JSON.stringify(e);
}
function Fp(e, t) {
  if (typeof e == "string" && typeof t == "string") {
    const n = (o) => {
      const r = /^#([\da-f]{6})([\da-f]{2})?$/i.exec(o);
      return r ? `${r[1].toLowerCase()}${(r[2] ?? "ff").toLowerCase()}` : o;
    };
    return n(e) === n(t);
  }
  return zi(e) === zi(t);
}
function ty({ id: e, label: t, value: n, className: o, compact: r = !1, disabled: s = !1, onCommit: a, badText: i, onBadText: c, clear: d }) {
  Ae();
  const p = typeof n == "string" ? n : "#000000", [f, h] = v.useState(typeof n == "string" || i !== void 0 ? "solid" : "json"), [m, g] = v.useState(i ?? p), [b, w] = v.useState(zp(n)), [x, C] = v.useState(i !== void 0), [S, k] = v.useState(""), [N, A] = v.useState(!1), [D, M] = v.useState(!1), [L, I] = v.useState(ey !== `${e}-solid`), V = v.useRef(n), O = v.useRef(!1);
  v.useEffect(() => {
    const P = () => {
      O.current = !1;
    };
    return window.addEventListener("pointerdown", P, !0), () => window.removeEventListener("pointerdown", P, !0);
  }, []), v.useEffect(() => {
    c?.(f === "solid" && !Op.test(m.trim()) ? m : void 0);
  }, [f, m]);
  function _(P) {
    let E = P.trim();
    if (!Op.test(E)) {
      C(!0);
      return;
    }
    C(!1), typeof V.current == "string" && /^#[\da-f]{6}$/i.test(V.current) && /^#([\da-f]{6})ff$/i.test(E) && (E = E.slice(0, 7)), k(""), !Fp(go.get(e) ?? V.current, E) && (go.set(e, E), id = x1(id, E), V.current = E, a(E));
  }
  function F() {
    let P;
    try {
      P = JSON.parse(b);
    } catch {
      k(u("paint.jsonSyntaxError"));
      return;
    }
    if (!P || typeof P != "object" || Array.isArray(P) || !("kind" in P)) {
      k(u("paint.jsonObjectError"));
      return;
    }
    k("");
    const E = P;
    C(!1), !Fp(go.get(e) ?? V.current, E) && (go.set(e, E), V.current = E, a(E));
  }
  const q = /* @__PURE__ */ l.jsxs(pe, { gap: "xs", className: "paint-input", "data-paint-editor": e, "data-unapplied-paint": x || void 0, children: [
    /* @__PURE__ */ l.jsx(
      Io,
      {
        "aria-label": t,
        value: f,
        onChange: (P) => h(P),
        data: [
          { value: "solid", label: u("paint.solid") },
          { value: "json", label: u("paint.json") }
        ],
        disabled: s,
        size: "xs"
      }
    ),
    f === "solid" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsxs(Se, { align: "end", wrap: "nowrap", gap: "xs", children: [
        /* @__PURE__ */ l.jsx(
          wa,
          {
            id: `${e}-solid`,
            classNames: o ? { input: o } : void 0,
            label: t,
            value: m,
            format: "hexa",
            fixOnBlur: !1,
            withPicker: L,
            onPointerDown: () => I(!0),
            disabled: s,
            onChange: (P) => g(P),
            onChangeEnd: (P) => {
              O.current || _(P);
            },
            onKeyDown: (P) => {
              O.current = P.key !== "Enter", P.key === "Enter" && !P.nativeEvent.isComposing && _(P.currentTarget.value);
            },
            onPaste: () => {
              O.current = !0;
            },
            onBlur: (P) => _(P.currentTarget.value),
            "aria-label": t,
            "data-paint-solid": e,
            rightSection: /* @__PURE__ */ l.jsx(
              wn,
              {
                variant: "subtle",
                size: "sm",
                type: "button",
                disabled: s,
                "aria-expanded": D,
                "data-swatches-trigger": e,
                "aria-label": u("paint.swatches"),
                title: u("paint.swatches"),
                onClick: () => M(!D),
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
      D && !s && /* @__PURE__ */ l.jsx(N1, { choose: (P) => {
        g(P), _(P), M(!1);
      } })
    ] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsx(
        Qo,
        {
          id: `${e}-json`,
          classNames: { input: o ? `${o} paint-json` : "paint-json" },
          label: t,
          value: b,
          onChange: (P) => {
            w(P.currentTarget.value), C(P.currentTarget.value !== zp(V.current));
          },
          minRows: 4,
          autosize: !0,
          disabled: s,
          error: S || void 0,
          "aria-label": t,
          "data-paint-json": e
        }
      ),
      /* @__PURE__ */ l.jsxs(Se, { justify: "space-between", align: "center", children: [
        /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: u("paint.jsonHint") }),
        /* @__PURE__ */ l.jsxs(Se, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx(ne, { id: `${e}-apply-json`, type: "button", size: "xs", variant: "light", disabled: s, onClick: F, children: u("paint.applyJson") }),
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
    S ? /* @__PURE__ */ l.jsx(J, { size: "xs", c: "red", role: "alert", children: S }) : null
  ] });
  if (!r) return q;
  const z = typeof n == "string" ? { backgroundColor: n } : { background: "linear-gradient(135deg, var(--color-accent) 0 50%, var(--color-surface-subtle) 50% 100%)" };
  return /* @__PURE__ */ l.jsxs(
    Wt,
    {
      id: e,
      opened: N,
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
        /* @__PURE__ */ l.jsx(Wt.Target, { children: /* @__PURE__ */ l.jsx(
          wn,
          {
            className: "paint-swatch-trigger",
            type: "button",
            variant: "default",
            "aria-label": t,
            title: t,
            "aria-haspopup": "dialog",
            "aria-expanded": N,
            "data-paint-trigger": e,
            disabled: s,
            "data-unapplied-paint": x || void 0,
            onClick: () => A((P) => !P),
            children: /* @__PURE__ */ l.jsx("span", { className: "paint-swatch", "aria-hidden": "true", style: z })
          }
        ) }),
        /* @__PURE__ */ l.jsx(Wt.Dropdown, { className: "paint-popover", "data-paint-popover": e, children: q })
      ]
    }
  );
}
let P1 = 0;
function ny(e, t) {
  return He(`paint-${++P1}`, e, /* @__PURE__ */ l.jsx(ty, { ...t }));
}
let oy = 0;
function Hl(e) {
  return JSON.stringify([e.project, e.document, e.layer]);
}
function ry(e) {
  const t = e.runs.every(cd) && e.runs.map((n) => n.text).join("") === e.text;
  return { capture: structuredClone(e), rows: e.runs.map((n) => ({ key: ++oy, raw: structuredClone(n), legacy: !t || !cd(n) })), error: "", pending: !1 };
}
function ld(e = "") {
  return { key: ++oy, raw: { text: e } };
}
function ui(e) {
  return !e.legacy && !!e.raw && typeof e.raw == "object" && !Array.isArray(e.raw) && typeof e.raw.text == "string";
}
function cd(e) {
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
  return !(n != null && !T1(n));
}
function T1(e) {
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
function M1(e, t, n) {
  const o = structuredClone(e);
  return n === void 0 ? delete o[t] : o[t] = structuredClone(n), o;
}
function Ir(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Tc(e, t) {
  return Object.fromEntries(Object.entries(structuredClone(e)).filter(([n]) => !t.includes(n)));
}
function _p(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  for (const o of e) {
    if (!Ir(o) || typeof o.offset != "number" || !Number.isFinite(o.offset)) continue;
    const r = o.offset;
    t.has(r) && n.add(r), t.set(r, o);
  }
  for (const o of n) t.delete(o);
  return t;
}
function I1(e, t) {
  if (!Ir(e) || !Ir(t) || e.kind !== t.kind || !["linear", "radial"].includes(String(t.kind))) return structuredClone(t);
  const n = t.kind === "radial", o = {
    ...Tc(e, n ? ["kind", "center", "radius", "stops"] : ["kind", "angle", "stops"]),
    ...structuredClone(t)
  };
  if (Array.isArray(e.stops) && Array.isArray(t.stops)) {
    const r = _p(e.stops), s = _p(t.stops);
    o.stops = t.stops.map((a) => {
      if (!Ir(a) || typeof a.offset != "number" || !s.has(a.offset)) return structuredClone(a);
      const i = r.get(a.offset);
      return { ...i ? Tc(i, ["offset", "color", "alpha"]) : {}, ...structuredClone(a) };
    });
  }
  if (n && Ir(e.center)) {
    const r = Tc(e.center, ["x", "y"]);
    Ir(t.center) ? o.center = { ...r, ...structuredClone(t.center) } : !Object.hasOwn(t, "center") && Object.keys(r).length && (o.center = { ...r, x: 0.5, y: 0.5 });
  }
  return o;
}
function dd(e) {
  return JSON.stringify(e.rows.map((t) => t.raw)) !== JSON.stringify(e.capture.runs);
}
function R1(e) {
  if (!dd(e)) return null;
  const t = e.rows.map((o) => structuredClone(o.raw)), n = { op: "update", id: e.capture.layer, runs: t };
  if (t.length && e.rows.every(ui) && t.every(cd)) {
    const o = t.map((r) => r.text).join("");
    o !== e.capture.text && Object.assign(n, { text: o });
  }
  return n;
}
function A1(e) {
  Ae();
  const [, t] = v.useState(0), n = v.useRef(null), o = Hl(e.capture), r = e.drafts.get(o), s = e.disabled || !!r?.pending || !!r?.reconcile, a = () => t((g) => g + 1), i = (g) => requestAnimationFrame(() => {
    (n.current ?? [...document.querySelectorAll("[data-runs-editor]")].find((w) => w.dataset.runsIdentity === o))?.querySelector(g)?.focus();
  }), c = (g) => {
    e.drafts.set(o, g), a();
  }, d = () => {
    c(ry(e.capture)), i("#runs-add");
  }, p = (g, b, w) => {
    if (!r || s) return;
    const x = r.rows[g];
    ui(x) && (x.raw = M1(x.raw, b, w), r.error = "", c(r));
  };
  async function f() {
    if (!r || s || !dd(r)) return;
    r.pending = !0, r.error = "", c(r);
    const g = await e.submit(r);
    r.pending = !1, g.status === "applied" ? e.drafts.delete(o) : (r.error = g.error, r.reconcile = g.status === "committed" || g.status === "unknown"), a(), i(g.status === "applied" ? "#runs-edit" : "#runs-error");
  }
  async function h() {
    if (!r || r.pending) return;
    r.pending = !0, c(r);
    const g = await e.reload();
    g ? (r.pending = !1, r.error = g, c(r), i("#runs-error")) : i("textarea[data-run-text], #runs-add");
  }
  function m(g, b, w, x, C) {
    const S = g[w], k = S != null, N = `run-${r.rows[b].key}-${w}`, A = `${u("runs.row", { number: b + 1 })}: ${u(x)}`;
    return /* @__PURE__ */ l.jsxs(pe, { gap: 4, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ l.jsx(
        zr,
        {
          "aria-label": `${A}: ${u("runs.mode")}`,
          label: u(x),
          size: "xs",
          value: k ? "value" : "inherit",
          data: [{ value: "inherit", label: u("runs.inherit") }, { value: "value", label: u("runs.override") }],
          disabled: s,
          onChange: (D) => p(b, w, D === "inherit" ? void 0 : C)
        }
      ),
      w === "fontFamily" ? /* @__PURE__ */ l.jsx(GC, { host: e.fonts, label: A, value: String(k ? S : C), disabled: s || !k, onCommit: (D) => p(b, w, D) }) : w === "fontStyle" ? /* @__PURE__ */ l.jsx(
        zr,
        {
          id: N,
          "aria-label": A,
          size: "xs",
          value: String(k ? S : C),
          disabled: s || !k,
          data: [{ value: "normal", label: u("runs.normal") }, { value: "italic", label: u("runs.italic") }],
          onChange: (D) => p(b, w, D)
        }
      ) : /* @__PURE__ */ l.jsx(
        Qe,
        {
          id: N,
          "aria-label": A,
          size: "xs",
          type: "number",
          value: String(k ? S : C),
          disabled: s || !k,
          onChange: (D) => {
            const M = D.currentTarget.value;
            p(b, w, M === "" ? "" : Number(M));
          }
        }
      )
    ] }, w);
  }
  return /* @__PURE__ */ l.jsx("div", { ref: n, className: "runs-editor", "data-runs-editor": !0, "data-runs-identity": o, onKeyDown: (g) => g.stopPropagation(), children: /* @__PURE__ */ l.jsxs(pe, { gap: "xs", children: [
    /* @__PURE__ */ l.jsx(J, { fw: 600, children: u("runs.title") }),
    /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: u("runs.help") }),
    r ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      r.capture.version !== e.capture.version && /* @__PURE__ */ l.jsx(J, { size: "xs", c: "orange", role: "status", children: u("runs.conflict") }),
      /* @__PURE__ */ l.jsx(St, { "aria-label": u("runs.title"), style: { tableLayout: "fixed", width: "100%" }, children: /* @__PURE__ */ l.jsx(St.Tbody, { children: r.rows.map((g, b) => /* @__PURE__ */ l.jsx(St.Tr, { "data-run-row": g.key, children: /* @__PURE__ */ l.jsx(St.Td, { style: { padding: "8px 0" }, children: /* @__PURE__ */ l.jsxs(pe, { gap: "xs", children: [
        /* @__PURE__ */ l.jsxs(Se, { justify: "space-between", gap: 4, children: [
          /* @__PURE__ */ l.jsx(J, { size: "sm", fw: 600, children: u("runs.row", { number: b + 1 }) }),
          /* @__PURE__ */ l.jsxs(Se, { gap: 4, wrap: "wrap", children: [
            [[-1, "runs.up"], [1, "runs.down"]].map(([w, x]) => /* @__PURE__ */ l.jsx(
              ne,
              {
                size: "compact-xs",
                variant: "subtle",
                "aria-label": `${u(x)}: ${b + 1}`,
                "data-run-move": w,
                disabled: s || b + w < 0 || b + w >= r.rows.length,
                onClick: () => {
                  [r.rows[b], r.rows[b + w]] = [r.rows[b + w], r.rows[b]], c(r), i(`[data-run-row="${g.key}"] textarea`);
                },
                children: u(x)
              },
              w
            )),
            /* @__PURE__ */ l.jsx(
              ne,
              {
                size: "compact-xs",
                variant: "subtle",
                color: "red",
                "aria-label": `${u("runs.delete")}: ${b + 1}`,
                "data-run-delete": !0,
                disabled: s,
                onClick: () => {
                  r.rows.splice(b, 1), c(r), i(r.rows.length ? `[data-run-row="${r.rows[Math.min(b, r.rows.length - 1)].key}"] textarea` : "#runs-add");
                },
                children: u("runs.delete")
              }
            )
          ] })
        ] }),
        ui(g) ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(
            Qo,
            {
              "data-run-text": !0,
              "aria-label": `${u("runs.text")}: ${b + 1}`,
              label: u("runs.text"),
              value: g.raw.text,
              autosize: !0,
              minRows: 2,
              disabled: s,
              onChange: (w) => p(b, "text", w.currentTarget.value)
            }
          ),
          /* @__PURE__ */ l.jsxs(Un, { cols: 2, spacing: "xs", children: [
            m(g.raw, b, "fontFamily", "editor.fontFamily", e.layer.fontFamily),
            m(g.raw, b, "fontSize", "properties.fontSize", e.layer.fontSize),
            m(g.raw, b, "fontWeight", "properties.weight", e.layer.fontWeight ?? 400),
            m(g.raw, b, "fontStyle", "properties.style", e.layer.fontStyle ?? "normal"),
            m(g.raw, b, "letterSpacing", "properties.letterSpacing", e.layer.letterSpacing ?? 0)
          ] }),
          /* @__PURE__ */ l.jsx(
            zr,
            {
              size: "xs",
              label: u("properties.colour"),
              "aria-label": `${u("runs.fillMode")}: ${b + 1}`,
              "data-run-fill-mode": !0,
              value: Object.hasOwn(g.raw, "color") ? g.raw.color === null ? "none" : "value" : "inherit",
              disabled: s,
              data: [{ value: "inherit", label: u("runs.inherit") }, { value: "none", label: u("runs.noFill") }, { value: "value", label: u("runs.override") }],
              onChange: (w) => p(b, "color", w === "inherit" ? void 0 : w === "none" ? null : e.layer.color ?? "#000000")
            }
          ),
          Object.hasOwn(g.raw, "color") && g.raw.color !== null && /* @__PURE__ */ l.jsx(
            ty,
            {
              id: `run-${g.key}-paint`,
              label: `${u("properties.colour")}: ${b + 1}`,
              value: g.raw.color,
              disabled: s,
              onCommit: (w) => p(b, "color", I1(r.rows[b].raw.color, w))
            },
            `${g.key}-${typeof g.raw.color}`
          )
        ] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(J, { size: "xs", c: "orange", children: u("runs.unsupported") }),
          /* @__PURE__ */ l.jsx(Qo, { "aria-label": `${u("runs.raw")}: ${b + 1}`, value: JSON.stringify(g.raw, null, 2), readOnly: !0, autosize: !0, maxRows: 6 })
        ] })
      ] }) }) }, g.key)) }) }),
      /* @__PURE__ */ l.jsxs(Se, { gap: "xs", children: [
        /* @__PURE__ */ l.jsx(ne, { id: "runs-add", size: "xs", variant: "light", disabled: s, onClick: () => {
          const g = ld(r.rows.length === 0 && r.capture.runs.length === 0 ? r.capture.text : "");
          r.rows.push(g), c(r), i(`[data-run-row="${g.key}"] textarea`);
        }, children: u("runs.add") }),
        /* @__PURE__ */ l.jsx(ne, { id: "runs-clear", size: "xs", variant: "light", disabled: s || !r.rows.length, onClick: () => {
          r.rows = [], c(r), i("#runs-add");
        }, children: u("runs.clear") }),
        r.rows.some((g) => !ui(g)) && /* @__PURE__ */ l.jsx(ne, { id: "runs-replace", size: "xs", variant: "light", disabled: s, onClick: () => {
          const g = ld(r.capture.text);
          r.rows = [g], c(r), i(`[data-run-row="${g.key}"] textarea`);
        }, children: u("runs.replace") })
      ] }),
      r.error && /* @__PURE__ */ l.jsx(J, { id: "runs-error", role: "alert", tabIndex: -1, size: "xs", c: "red", children: r.error }),
      (r.error || r.capture.version !== e.capture.version) && /* @__PURE__ */ l.jsx(ne, { id: "runs-reload", size: "xs", variant: "light", disabled: r.pending, onClick: () => {
        h();
      }, children: u("runs.reload") }),
      /* @__PURE__ */ l.jsxs(Se, { gap: "xs", children: [
        /* @__PURE__ */ l.jsx(ne, { id: "runs-apply", size: "xs", disabled: s || !dd(r), loading: r.pending, onClick: () => {
          f();
        }, children: u("runs.apply") }),
        /* @__PURE__ */ l.jsx(ne, { id: "runs-cancel", size: "xs", variant: "default", disabled: r.pending, onClick: () => {
          e.drafts.delete(o), a(), i("#runs-edit");
        }, children: u("runs.cancel") })
      ] })
    ] }) : /* @__PURE__ */ l.jsx(ne, { id: "runs-edit", size: "xs", variant: "light", disabled: e.disabled, onClick: d, children: u("runs.edit") })
  ] }) });
}
let L1 = 0;
function $1(e, t) {
  return He(`text-runs-${++L1}`, e, /* @__PURE__ */ l.jsx(A1, { ...t }));
}
function D1({ assets: e, value: t, disabled: n = !1, onChange: o, onUpload: r }) {
  Ae();
  const [s, a] = v.useState(null), [i, c] = v.useState(t);
  v.useEffect(() => c(t), [t]);
  const d = e.filter((f) => f.mediaType.startsWith("image/")), p = [
    { value: "", label: u("canvas.backgroundImageNone") },
    ...d.map((f) => ({
      value: f.id,
      label: `${f.path.split("/").at(-1) ?? f.path} (${f.mediaType})`
    }))
  ];
  return /* @__PURE__ */ l.jsxs(pe, { gap: "xs", className: "canvas-image-input", children: [
    /* @__PURE__ */ l.jsx(
      To,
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
      To,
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
    /* @__PURE__ */ l.jsxs(Se, { align: "end", gap: "xs", children: [
      /* @__PURE__ */ l.jsx(
        Nl,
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
          children: u("canvas.removeBackgroundImage")
        }
      ) : null
    ] })
  ] });
}
let O1 = 0;
function z1(e, t) {
  return He(
    `canvas-image-${++O1}`,
    e,
    /* @__PURE__ */ l.jsx(D1, { ...t })
  );
}
const F1 = [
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
function _1({ value: e, disabled: t, onChange: n }) {
  return Ae(), /* @__PURE__ */ l.jsx(
    Mo.Group,
    {
      id: "canvas-anchor-group",
      name: "canvas-anchor",
      value: e,
      onChange: (o) => n(o),
      children: /* @__PURE__ */ l.jsx(Un, { cols: 3, className: "canvas-size-anchor-grid", children: F1.map((o) => /* @__PURE__ */ l.jsx(
        Mo,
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
function B1(e, t, n, o) {
  let r = (i, c) => {
  };
  function s() {
    const [i, c] = v.useState(t), [d, p] = v.useState(n);
    return v.useEffect(() => (r = (f, h) => {
      c(f), p(h);
    }, () => {
      r = () => {
      };
    }), []), /* @__PURE__ */ l.jsx(_1, { value: i, disabled: d, onChange: o });
  }
  const a = He("canvas-anchor-picker", e, /* @__PURE__ */ l.jsx(s, {}));
  return { setState: (i, c) => r(i, c), destroy: a };
}
const Bp = {
  brightness: "brightness(1.45)",
  contrast: "contrast(2)",
  saturation: "saturate(0.1)",
  blur: "blur(2px)",
  dropShadow: "drop-shadow(3px 4px 2px #172033aa)",
  hueRotate: "hue-rotate(135deg)",
  invert: "invert(1)",
  grain: "none"
};
function Vp({ blend: e = "normal", effect: t }) {
  return /* @__PURE__ */ l.jsxs("div", { "aria-hidden": "true", style: {
    width: "100%",
    height: 38,
    position: "relative",
    isolation: "isolate",
    borderRadius: 4,
    background: "linear-gradient(115deg,#273760 0%,#488bc5 52%,#c9e6d7 100%)",
    filter: t && t !== "dropShadow" ? Bp[t] : void 0
  }, children: [
    /* @__PURE__ */ l.jsx("div", { style: {
      position: "absolute",
      inset: "10% 18%",
      borderRadius: "100% 20% 85% 20%",
      background: "linear-gradient(135deg,#ffd25c,#dc3952)",
      mixBlendMode: e,
      filter: t === "dropShadow" ? Bp.dropShadow : void 0
    } }),
    t === "grain" && /* @__PURE__ */ l.jsx("div", { style: {
      position: "absolute",
      inset: 0,
      background: "radial-gradient(#fff9 15%, transparent 36%) 0 0/3px 3px, radial-gradient(#0008 12%, transparent 35%) 0 0/5px 5px"
    } })
  ] });
}
function V1(e) {
  Ae();
  const [t, n] = v.useState(!1), o = u(e.kind === "blend" ? "blend.preview" : "effects.preview");
  return /* @__PURE__ */ l.jsxs(
    Wt,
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
        /* @__PURE__ */ l.jsx(Wt.Target, { children: /* @__PURE__ */ l.jsx(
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
        /* @__PURE__ */ l.jsx(Wt.Dropdown, { "aria-label": o, children: /* @__PURE__ */ l.jsxs(Ln.Autosize, { mah: "min(25rem, 65dvh)", children: [
          e.kind === "effects" && /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", mb: "xs", children: u("effects.sampleHint") }),
          /* @__PURE__ */ l.jsx(Un, { cols: 3, spacing: 4, children: (e.kind === "blend" ? Lh : _s).map((r) => {
            const s = e.kind === "blend" ? u(`blend.${r}`) : u(`effects.${r}`);
            return /* @__PURE__ */ l.jsx(
              tn,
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
                children: /* @__PURE__ */ l.jsxs(pe, { gap: 4, children: [
                  e.kind === "blend" ? /* @__PURE__ */ l.jsx(Vp, { blend: r }) : /* @__PURE__ */ l.jsx(Vp, { effect: r }),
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
let H1 = 0;
function sy(e, t) {
  const n = document.createElement("div");
  return e.append(n), He(`appearance-${++H1}`, n, /* @__PURE__ */ l.jsx(V1, { ...t }));
}
function q1({ state: e, onClose: t }) {
  Ae(), v.useEffect(() => {
    e.open && document.querySelector("#context-menu button[role=menuitem]:not(:disabled)")?.focus();
  }, [e.open, e.items]);
  const n = v.useRef(null);
  return v.useLayoutEffect(() => {
    const o = n.current;
    o && (o.style.top = `${Math.max(8, Math.min(e.y, window.innerHeight - o.offsetHeight - 8))}px`, o.style.left = `${Math.max(8, Math.min(e.x, window.innerWidth - o.offsetWidth - 8))}px`);
  }, [e]), /* @__PURE__ */ l.jsx(
    tn,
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
      children: /* @__PURE__ */ l.jsx(pe, { gap: 4, children: e.items.map((o, r) => o.kind === "separator" ? /* @__PURE__ */ l.jsx(El, { role: "separator" }, `separator-${r}`) : /* @__PURE__ */ l.jsx(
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
          children: u(o.key)
        },
        `${o.key}-${r}`
      )) })
    }
  );
}
function U1(e) {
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
    }), []), /* @__PURE__ */ l.jsx(q1, { state: a, onClose: () => o({ ...n, open: !1 }) });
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
const po = 200, ay = "assemblash-home-v1";
function W1() {
  try {
    const e = JSON.parse(localStorage.getItem(ay) ?? "null");
    return { sort: e?.sort === "name" ? "name" : "modified", templatesOnly: e?.templatesOnly === !0 };
  } catch {
    return { sort: "modified", templatesOnly: !1 };
  }
}
function Ou(e) {
  return JSON.stringify([e.projects, e.unreadable]);
}
class K1 {
  state = {
    visible: !1,
    ...W1(),
    query: "",
    limit: po,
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
    const n = t?.projects.some((o) => Fc(o) === null);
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
    if (this.scrollTop = 0, this.update({ ...t, limit: po }), t.sort !== void 0 || t.templatesOnly !== void 0) {
      const { sort: n, templatesOnly: o } = this.state;
      try {
        localStorage.setItem(ay, JSON.stringify({ sort: n, templatesOnly: o }));
      } catch {
      }
    }
    this.refresh();
  }
  showMore() {
    this.update({ limit: this.state.limit + po }), this.refresh();
  }
  /** Reuse the unfiltered workspace list for the default view. It has one
   * extra row so Show more does not require a separate count request. */
  async refresh(t, n = !1) {
    if (!this.state.visible || n && this.request) return;
    this.request?.abort();
    const o = new AbortController();
    this.request = o, n || this.update({ loading: !0, error: null });
    const { query: r, sort: s, templatesOnly: a, limit: i } = this.state, c = t && !r.trim() && s === "modified" && !a && (i === po || t.projects.length < po + 1);
    try {
      const d = c ? t : await cl(r.trim(), i + 1, {
        sort: s,
        templatesOnly: a,
        signal: o.signal
      });
      if (o.signal.aborted) return;
      const p = Ou(d), f = d.projects.length > i;
      if (p === this.key && f === this.state.more && this.state.list?.projects.length === Math.min(i, d.projects.length)) {
        (this.state.loading || this.state.error) && this.update({ loading: !1, error: null });
        return;
      }
      this.key = p;
      const h = d.projects.length > 0 ? d.projects.some((m) => Fc(m) === null) : this.state.legacy;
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
class iy {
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
        const o = ki(t.source, n.signal).then((r) => {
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
const nt = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" });
function G1(e) {
  return e ? e.consent === null ? u("home.ask") : e.consent === "off" ? u("home.off") : e.latest ? e.newer ? u("home.newer", { version: e.latest }) : u("home.current") : u("home.unchecked") : u("home.unavailable");
}
function Y1({ host: e, first: t }) {
  Ae();
  const { agents: n, update: o, fontCount: r, defaultPack: s } = Aw(), a = (i) => i === null ? u("home.unavailable") : ge(i);
  return /* @__PURE__ */ l.jsxs("aside", { className: "home-workspace", "aria-labelledby": "home-workspace-title", children: [
    /* @__PURE__ */ l.jsx("h2", { id: "home-workspace-title", children: u("home.workspace") }),
    /* @__PURE__ */ l.jsxs("dl", { children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsxs("dt", { children: [
          nt("robot"),
          u("home.agents")
        ] }),
        /* @__PURE__ */ l.jsx("dd", { id: "home-agents", children: a(n) })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsxs("dt", { children: [
          nt("text-aa"),
          u("home.families")
        ] }),
        /* @__PURE__ */ l.jsx("dd", { id: "home-fonts", children: a(r) })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsxs("dt", { children: [
          nt("arrows-clockwise"),
          u("home.updates")
        ] }),
        /* @__PURE__ */ l.jsx("dd", { id: "home-updates", children: G1(o) })
      ] })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-connect", children: [
      t && /* @__PURE__ */ l.jsx("p", { children: u("home.mcpHelp") }),
      /* @__PURE__ */ l.jsx(ne, { id: "home-copy", type: "button", variant: "default", leftSection: nt("copy"), onClick: e.copyConfig, children: u("home.copy") }),
      /* @__PURE__ */ l.jsx(ne, { id: "home-connect", type: "button", variant: "subtle", color: "gray", onClick: e.agents, children: u("home.connect") })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-font-actions", children: [
      r === 0 && s && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
        /* @__PURE__ */ l.jsx("p", { children: u("fonts.noneInstalled") }),
        /* @__PURE__ */ l.jsx(
          ne,
          {
            id: "home-install-default",
            type: "button",
            variant: "default",
            disabled: s.disabled,
            leftSection: nt("download-simple"),
            onClick: () => {
              s.install();
            },
            children: s.installing ? u("fonts.installingDefault") : u("fonts.installDefaultPack")
          }
        ),
        /* @__PURE__ */ l.jsx("small", { className: s.error ? "home-error" : "", children: s.description })
      ] }),
      /* @__PURE__ */ l.jsx(ne, { id: "home-manage-fonts", type: "button", color: "gray", variant: "subtle", onClick: e.fonts, children: u("home.manageFonts") })
    ] })
  ] });
}
function X1({ host: e }) {
  return /* @__PURE__ */ l.jsxs("section", { className: "home-start", "aria-labelledby": "home-start-title", children: [
    /* @__PURE__ */ l.jsx("h2", { id: "home-start-title", children: u("home.quickStart") }),
    /* @__PURE__ */ l.jsx("div", { className: "home-presets", children: oE.map(({ id: t, preset: n, label: o }) => /* @__PURE__ */ l.jsxs(
      Mn,
      {
        type: "button",
        className: "home-preset",
        "data-preset": t,
        onClick: () => e.create(n),
        children: [
          /* @__PURE__ */ l.jsx("span", { className: "home-format", "aria-hidden": "true", children: n ? /* @__PURE__ */ l.jsx("span", { style: { aspectRatio: `${n.width} / ${n.height}` } }) : nt("sliders-horizontal") }),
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
const J1 = v.memo(function({ project: t, host: n, thumbnails: o, date: r, disambiguate: s }) {
  Ae();
  const { id: a, width: i, height: c, layers: d, modifiedMs: p, version: f, documentId: h } = t, m = t.name || a, g = p == null ? null : new Date(p), b = s && m !== a ? `${m} (${a})` : m, w = v.useRef(null), [x, C] = v.useState(!1), [S, k] = v.useState(!1);
  v.useEffect(() => {
    x && k(!0);
  }, [x]);
  const [N, A] = v.useState(!1), D = u("home.actions", { name: b }), M = Fc(t);
  v.useLayoutEffect(() => {
    if (w.current && M) return o.watch(w.current, a, M);
  }, [o, M, a, h, f, p, i, c]);
  const L = () => n.duplicate(a, t.name ?? null), I = () => n.export(a), V = () => n.open(a), O = () => n.remove(a, t.name ?? null), _ = /* @__PURE__ */ l.jsx(
    wn,
    {
      type: "button",
      className: "home-menu",
      variant: "default",
      size: 30,
      title: D,
      "aria-label": D,
      "aria-haspopup": "menu",
      autoFocus: x,
      "aria-expanded": x ? void 0 : !1,
      onClick: x ? void 0 : () => C(!0),
      onKeyDown: (F) => {
        F.key === "ArrowDown" && !S && (F.preventDefault(), F.currentTarget.click());
      },
      children: nt("dots-three")
    }
  );
  return /* @__PURE__ */ l.jsxs(
    "article",
    {
      className: "home-card",
      "data-home-project": a,
      onPointerEnter: (F) => A(F.pointerType === "mouse"),
      onPointerLeave: () => A(!1),
      children: [
        /* @__PURE__ */ l.jsxs(Mn, { type: "button", className: "home-open", title: b, "aria-label": u("home.open", { name: b }), onClick: V, children: [
          /* @__PURE__ */ l.jsxs("span", { className: "home-preview", children: [
            nt("image-square"),
            /* @__PURE__ */ l.jsx("img", { ref: w, alt: "", decoding: "async" })
          ] }),
          /* @__PURE__ */ l.jsxs("span", { className: "home-caption", children: [
            /* @__PURE__ */ l.jsx("strong", { children: b }),
            /* @__PURE__ */ l.jsxs("span", { className: "home-meta", children: [
              i !== void 0 && c !== void 0 && /* @__PURE__ */ l.jsxs("span", { children: [
                ge(i),
                " × ",
                ge(c),
                " px"
              ] }),
              /* @__PURE__ */ l.jsx("span", { children: Ge("projects.layerCount", d) })
            ] }),
            g && Number.isFinite(g.valueOf()) && /* @__PURE__ */ l.jsx("time", { dateTime: g.toISOString(), children: r.format(g) })
          ] })
        ] }),
        N && /* @__PURE__ */ l.jsx("div", { className: "home-quick", children: /* @__PURE__ */ l.jsx(wn.Group, { "aria-label": D, children: [
          ["open", "folder-open", u("projects.openLabel"), V],
          ["duplicate", "copy", u("home.duplicate"), L],
          ["export", "export", u("export.openButton"), I],
          ["delete", "trash", u("common.delete"), O]
        ].map(([F, q, z, P]) => /* @__PURE__ */ l.jsx(
          wn,
          {
            "data-home-quick": F,
            type: "button",
            tabIndex: -1,
            title: z,
            "aria-label": z,
            variant: "default",
            size: 32,
            onClick: P,
            children: nt(q)
          },
          F
        )) }) }),
        t.isTemplate && /* @__PURE__ */ l.jsx(
          ne,
          {
            className: "home-use-template",
            type: "button",
            size: "compact-xs",
            variant: "default",
            onClick: L,
            leftSection: nt("copy"),
            children: u("home.useTemplate")
          }
        ),
        /* @__PURE__ */ l.jsx("div", { className: "home-actions", children: x ? /* @__PURE__ */ l.jsxs(zn, { position: "bottom-end", shadow: "md", opened: S, onChange: k, withinPortal: !0, returnFocus: !0, children: [
          /* @__PURE__ */ l.jsx(zn.Target, { children: _ }),
          /* @__PURE__ */ l.jsxs(zn.Dropdown, { children: [
            /* @__PURE__ */ l.jsx(zn.Item, { "data-home-action": "open", leftSection: nt("folder-open"), onClick: V, children: u("projects.openLabel") }),
            /* @__PURE__ */ l.jsx(zn.Item, { "data-home-action": "duplicate", leftSection: nt("copy"), onClick: L, children: u("home.duplicate") }),
            /* @__PURE__ */ l.jsx(zn.Item, { "data-home-action": "rename", leftSection: nt("pencil-simple"), onClick: () => n.rename(a, t.name ?? null), children: u("projects.rename") }),
            /* @__PURE__ */ l.jsx(zn.Item, { "data-home-action": "export", leftSection: nt("export"), onClick: I, children: u("export.openButton") }),
            /* @__PURE__ */ l.jsx(zn.Divider, {}),
            /* @__PURE__ */ l.jsx(zn.Item, { "data-home-action": "delete", leftSection: nt("trash"), color: "red", onClick: O, children: u("common.delete") })
          ] })
        ] }) : _ })
      ]
    }
  );
});
function Z1({ model: e, host: t, thumbnails: n, root: o }) {
  Ae();
  const r = v.useSyncExternalStore(e.subscribe, e.snapshot), { visible: s, query: a, sort: i, templatesOnly: c, list: d, more: p, loading: f, error: h, legacy: m } = r, g = v.useRef(!0), b = No(), w = v.useMemo(() => new Intl.DateTimeFormat(
    b === "pseudo" ? "en" : b,
    { dateStyle: "medium", timeStyle: "short" }
  ), [b]), x = v.useMemo(() => {
    const N = /* @__PURE__ */ new Set(), A = /* @__PURE__ */ new Set();
    for (const D of d?.projects ?? []) {
      const M = D.name || D.id;
      N.has(M) && A.add(M), N.add(M);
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
  const C = d !== null && !d.projects.length && !d.unreadable.length && !h && !f, S = C && !a.trim() && !c, k = !!a.trim() || c;
  return /* @__PURE__ */ l.jsxs("div", { className: "home-content", "data-first-use": S || void 0, children: [
    /* @__PURE__ */ l.jsxs("header", { className: "home-heading", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx("h1", { children: S ? u("home.welcome") : u("home.title") }),
        S && /* @__PURE__ */ l.jsx("p", { children: u("home.welcomeHelp") })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "home-heading-actions", children: [
        /* @__PURE__ */ l.jsx(dE, {}),
        /* @__PURE__ */ l.jsx(
          ne,
          {
            id: "empty-create",
            type: "button",
            className: "button button-primary",
            variant: "filled",
            leftSection: nt("plus"),
            onClick: () => t.create(null),
            children: u("editor.createProject")
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ l.jsx(X1, { host: t }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-columns", children: [
      /* @__PURE__ */ l.jsxs("section", { className: "home-gallery", "aria-labelledby": "home-projects-title", "aria-busy": f, children: [
        /* @__PURE__ */ l.jsxs("div", { className: "home-toolbar", children: [
          /* @__PURE__ */ l.jsx("h2", { id: "home-projects-title", children: u("home.projects") }),
          /* @__PURE__ */ l.jsx(
            Qe,
            {
              id: "home-search",
              type: "search",
              autoComplete: "off",
              leftSection: nt("magnifying-glass"),
              placeholder: u("home.search"),
              "aria-label": u("home.search"),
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
                leftSection: nt(c ? "check" : "squares-four"),
                onClick: () => e.setQuery({ templatesOnly: !c }),
                children: u("home.filter")
              }
            ),
            /* @__PURE__ */ l.jsx(
              To,
              {
                id: "home-sort",
                "aria-label": u("home.sort"),
                value: i,
                data: [{ value: "modified", label: u("home.modified") }, { value: "name", label: u("home.name") }],
                onChange: (N) => e.setQuery({ sort: N.currentTarget.value === "name" ? "name" : "modified" })
              }
            )
          ] })
        ] }),
        f && /* @__PURE__ */ l.jsx("p", { className: "home-loading", role: "status", children: u("home.loading") }),
        h && /* @__PURE__ */ l.jsxs("div", { role: "alert", className: "home-message home-error", children: [
          /* @__PURE__ */ l.jsx("p", { children: u("home.failed", { reason: h }) }),
          /* @__PURE__ */ l.jsx(ne, { type: "button", variant: "default", onClick: () => {
            e.refresh();
          }, children: u("home.retry") })
        ] }),
        C && /* @__PURE__ */ l.jsxs("div", { className: "home-message", children: [
          nt(k ? "magnifying-glass" : "folder-open"),
          /* @__PURE__ */ l.jsx("p", { children: k ? u("home.noResults") : u("home.empty") }),
          k && /* @__PURE__ */ l.jsx(
            ne,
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
          d?.unreadable.map(({ id: N, reason: A }) => /* @__PURE__ */ l.jsxs("article", { className: "home-card home-unreadable", "data-home-unreadable": N, "aria-disabled": "true", children: [
            nt("warning-circle"),
            /* @__PURE__ */ l.jsx("strong", { children: N }),
            /* @__PURE__ */ l.jsx("span", { children: u("projects.unreadable") }),
            /* @__PURE__ */ l.jsx("small", { children: A })
          ] }, N)),
          d?.projects.map((N) => /* @__PURE__ */ l.jsx(
            J1,
            {
              project: N,
              disambiguate: x.has(N.name || N.id),
              host: t,
              thumbnails: n,
              date: w
            },
            N.id
          ))
        ] }),
        p && /* @__PURE__ */ l.jsx(
          ne,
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
      /* @__PURE__ */ l.jsx(Y1, { host: t, first: S })
    ] })
  ] });
}
function Q1(e) {
  He("studio-home", e.root, /* @__PURE__ */ l.jsx(Z1, { ...e }));
}
function Hp(e, t, n) {
  let o = -1, r = -1;
  for (const s of e) {
    if (s.y >= n) break;
    s.y + s.height <= t || (o < 0 && (o = s.index), r = s.index);
  }
  return o < 0 ? null : { first: o, last: r };
}
function eN(e, t) {
  if (!e.length) return null;
  const n = t.y, o = t.y + t.height, r = Hp(e, n, o), s = (f) => {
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
  const i = e.length - 1, c = e.findIndex((f) => f.y >= o), d = r ? { first: Math.max(0, r.first - 1), last: Math.min(i, r.last + 1) } : c < 0 ? { first: i, last: i } : { first: Math.max(0, c - 1), last: c }, p = Hp(e, n - t.height, o + t.height) ?? d;
  return {
    visible: a,
    near: d,
    mounted: { first: Math.min(d.first, p.first), last: Math.max(d.last, p.last) }
  };
}
function ly(e, t, n) {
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
function tN(e) {
  const { view: t, window: n, density: o } = e, r = e.zoom * o, s = t.y + t.height / 2, a = ({ slot: p }) => Math.max(0, p.y - s, s - p.y - p.height), i = (p, f) => f !== null && p.index >= f.first && p.index <= f.last, c = [...e.pages].sort((p, f) => a(p) - a(f) || p.slot.index - f.slot.index), d = [[], [], [], []];
  for (const p of c) {
    const { slot: f, shown: h } = p, m = i(f, n.visible);
    if (!m && !i(f, n.near)) continue;
    const g = Sv(p, r), b = { pageId: p.pageId, scale: g, region: null, idle: !m && !e.moving }, w = h.current && h.scale !== null;
    if (e.moving) {
      h.scale === null && d[m ? 0 : 3].push(b);
      continue;
    }
    if (!m) {
      (!w || h.scale !== g) && d[3].push(b);
      continue;
    }
    if (w || d[0].push(b), e.regions && jv(g, r)) {
      const x = ly(p, f, t), C = x && Cv(p, x, r, Math.round(e.margin * o));
      x && C && !h.sharp(C, x) && d[1].push({ pageId: p.pageId, scale: C.scale, region: C, idle: !1 });
    }
    w && h.scale !== g && d[h.scale < g ? 1 : 2].push(b);
  }
  return d.flat();
}
const nN = 2;
class oN {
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
      if (t.idle ? this.running.size > 0 || !this.quiet() : this.running.size >= nN) break;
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
const Zs = [500, 1e3, 2e3, 4e3, 8e3], rN = 100;
class sN {
  failures = /* @__PURE__ */ new Map();
  /** Records a failed request. Returns the time of the next try, or null for none. */
  failed(t, n, o, r) {
    const s = (this.failures.get(t)?.count ?? 0) + 1;
    this.failures.delete(t), this.failures.set(t, { page: n, count: s, at: o + (Zs[s - 1] ?? 0), final: r });
    for (const a of this.failures.keys()) {
      if (this.failures.size <= rN) break;
      this.failures.delete(a);
    }
    return this.next(t);
  }
  /** When a request can be sent: 0 for one that has not failed, null for never. */
  next(t) {
    const n = this.failures.get(t);
    return n ? n.final || n.count > Zs.length ? null : n.at : 0;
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
const aN = 64 * 1024 * 1024;
class iN {
  entries = /* @__PURE__ */ new Map();
  pages = /* @__PURE__ */ new Map();
  limit;
  createUrl;
  revokeUrl;
  total = 0;
  names = 0;
  constructor(t = {}) {
    this.limit = t.limit ?? aN, this.createUrl = t.createUrl ?? ((n) => URL.createObjectURL(n)), this.revokeUrl = t.revokeUrl ?? ((n) => URL.revokeObjectURL(n));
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
const lN = 132, cN = 96;
function Ka(e, t, n, o) {
  const r = document.createElement("button");
  r.type = "button", r.className = `page-stack-button ${e}`;
  const s = document.createElement("i");
  return s.className = `ph ${t}`, s.setAttribute("aria-hidden", "true"), r.append(s), o && r.append(o), r.addEventListener("click", (a) => {
    a.stopPropagation(), n();
  }), r;
}
function Ts(e, t) {
  e.title !== t && (e.title = t, e.setAttribute("aria-label", t));
}
function Ga(e, t, n, o, r) {
  e.style.left = `${t}px`, e.style.top = `${n}px`, o !== void 0 && (e.style.width = `${o}px`), r !== void 0 && (e.style.height = `${r}px`);
}
class vn {
  constructor(t, n) {
    this.root = t, this.host = n, this.queue = new oN({
      quiet: () => !n.loading() && this.viewNow?.moving === !1,
      onIdle: () => this.drawState()
    }), this.add = Ka("page-add-below", "ph-plus", () => n.addAt(this.layoutNow?.stack.slots.length ?? 0), " ");
  }
  root;
  host;
  store = new iN();
  queue;
  mounted = /* @__PURE__ */ new Map();
  add;
  layoutNow = null;
  viewNow = null;
  retries = new sN();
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
    Ts(this.add, this.host.text("addTitle", 0));
    const r = this.host.text("add", 0);
    this.add.lastChild.textContent !== r && (this.add.lastChild.textContent = r);
    const s = t.stack.slots[t.stack.slots.length - 1], a = Math.max(140, s?.width ?? t.width);
    Ga(this.add, (t.width - a) / 2, t.stack.addY, a);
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
    const r = eN(o, t.rect);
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
    return t.name === null || t.slot.width >= lN;
  }
  mount(t, n) {
    const { pageId: o } = t, r = () => this.mounted.get(o)?.slot.index ?? t.index, s = n.stack.slots.length, a = o === n.active;
    let i = null;
    s > 1 && (i = document.createElement("div"), i.className = a ? "page-name active" : "page-name");
    const c = document.createElement("div");
    c.className = "page-actions";
    const d = Ka("page-duplicate", "ph-copy", () => this.host.duplicate(o)), p = Ka("page-add-after", "ph-plus", () => this.host.addAt(r() + 1));
    c.append(d, p);
    const f = t.index < s - 1 ? Ka("page-insert", "ph-plus", () => this.host.addAt(r() + 1)) : null;
    let h = null;
    a || (h = document.createElement("button"), h.type = "button", h.className = "page-ghost", h.dataset.pageId = o, h.addEventListener("click", (g) => {
      g.stopPropagation(), this.host.show(o);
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
      t.name.textContent !== a && (t.name.textContent = a), Ga(t.name, n.x, r);
    }
    this.hasActions(t) || t.actions.remove(), Ts(t.duplicate, this.host.text("duplicate", s)), Ts(t.addAfter, this.host.text("addAfter", s)), t.actions.style.top = `${r}px`, t.actions.style.right = `${o.width - n.x - n.width}px`, t.insert && (Ts(t.insert, this.host.text("insert", s)), Ga(t.insert, o.width / 2 - 12, n.y + n.height + 8)), t.ghost && (Ts(t.ghost, this.host.text("show", s)), Ga(t.ghost, n.x, n.y, n.width, n.height));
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
      const h = vn.key(r, p.pageId);
      this.showStored(p, h, n);
      const m = this.store.content(h), g = (b) => b !== null && b.content === m;
      s.push({
        pageId: p.pageId,
        width: f.width,
        height: f.height,
        slot: p.slot,
        shown: {
          scale: p.base?.scale ?? null,
          current: g(p.base),
          sharp: (b, w) => g(p.region) && Math.abs(p.region.scale - b.scale) <= b.scale * 1e-9 && Ev(p.region.region, w, f, 0.5 / b.scale)
        }
      }), p.region && !n.moving && !ly(f, p.slot, n.rect) && this.dropRegion(p);
    }
    const i = tN({
      pages: s,
      window: o,
      view: n.rect,
      zoom: n.zoom,
      density: n.density,
      moving: n.moving,
      regions: this.host.regions(),
      margin: cN
    }), c = [], d = Date.now();
    for (const p of i) {
      const f = a.get(p.pageId), h = vn.key(r, p.pageId), m = this.store.content(h);
      if (m === null) continue;
      const { region: g, scale: b } = p, w = [h, m, b, ...g ? [g.x, g.y, g.w, g.h] : []].join(`
`), x = this.retries.next(w);
      if (x !== null) {
        if (x > d) {
          this.lookAgain(x);
          continue;
        }
        c.push({
          key: w,
          idle: p.idle,
          run: async (C) => {
            let S;
            try {
              S = await this.host.fetch(r, f, b, g, C);
            } catch (N) {
              if (C.aborted) return;
              const A = this.retries.failed(w, h, Date.now(), this.host.refused(N));
              A !== null && this.lookAgain(A);
              return;
            }
            if (C.aborted) return;
            const k = this.store.answered(h, m, S.revision);
            S.revision !== null && k !== null && k !== this.store.content(h) && this.host.outdated(r), k !== null && (g ? await this.showRegion(p.pageId, h, k, g, S.blob, C) : this.store.put(h, k, b, S.blob) !== null && this.arrived(p.pageId, h));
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
const dN = {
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
}, uN = {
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
function fN({ title: e, initiallyOpen: t, bodyElement: n }) {
  Ae();
  const o = `section-${e}`, [r, s] = v.useState(() => {
    const c = As(o);
    return c === "open" || c !== "closed" && t ? e : null;
  }), a = dN[e], i = a ? u(a) : e;
  return /* @__PURE__ */ l.jsx(
    De,
    {
      value: r,
      onChange: (c) => {
        s(c), fs(o, c ? "open" : "closed");
      },
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "dock-accordion",
      classNames: { item: "dock-section", control: "dock-section-control", panel: "dock-section-panel", content: "dock-section-content" },
      children: /* @__PURE__ */ l.jsxs(De.Item, { value: e, children: [
        /* @__PURE__ */ l.jsx(De.Control, { children: /* @__PURE__ */ l.jsxs(Se, { gap: "xs", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsx("span", { className: "dock-section-icon", children: /* @__PURE__ */ l.jsx("i", { className: `ph ${uN[e] ?? "ph-sliders-horizontal"}`, "aria-hidden": "true" }) }),
          /* @__PURE__ */ l.jsx(J, { component: "span", className: "dock-section-heading", children: i })
        ] }) }),
        /* @__PURE__ */ l.jsx(De.Panel, { children: /* @__PURE__ */ l.jsx("div", { ref: (c) => {
          c && n.parentElement !== c && c.append(n);
        } }) })
      ] })
    }
  );
}
let pN = 0;
function hN(e, t, n) {
  const o = document.createElement("div");
  o.className = "dock-section-host", e.append(o);
  const r = document.createElement("div");
  r.className = "dock-section-body";
  const s = `inspector-section-${++pN}`, a = He(
    s,
    o,
    /* @__PURE__ */ l.jsx(fN, { title: t, initiallyOpen: n, bodyElement: r })
  );
  return {
    body: r,
    destroy() {
      a(), o.remove();
    }
  };
}
const mN = ol().catch((e) => ({ error: e })), gN = $h().catch(() => null), vN = Lw();
function zu(e) {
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
let y = zu(null);
function Fu(e) {
  return {
    state: zu(e),
    layerQuery: "",
    historySnapshot: null,
    activeDock: "layers",
    templateDraft: null,
    canvasDrafts: /* @__PURE__ */ new Map(),
    thumbnailRevision: 0
  };
}
const ue = new DE(), It = new nE(), Zr = /* @__PURE__ */ new Map(), Wn = [];
let ud = 0;
It.onSettled = (e) => {
  !e.ok && !e.superseded && ud++, Wn.push({
    label: e.label,
    ok: e.ok,
    superseded: e.superseded,
    at: performance.now() - e.waitedMs,
    waitedMs: e.waitedMs,
    ranMs: e.ranMs,
    previewSettledAt: null
  }), Wn.length > 50 && Wn.shift(), fy();
};
function fd(e, t) {
  Bw(e, t);
}
let pd = !1, Qs = !1, cy = 0, dy = 0;
function uy() {
  Qs = !0, dy = cy;
}
let Ya = null;
It.onActiveChange = (e, t) => {
  e && !pd && (Qs = !1, t || (Ya = jf() === "error" ? kf() : null)), pd = e, !t && (e ? (Qs || $w("info"), fd("ph-circle-notch", "save.working")) : jf() !== "error" && (Ya !== null && kf() === Ya && he(""), Ya = null, fd("ph-check-circle", "save.allChangesSaved")));
};
function yN() {
  for (let e = Wn.length - 1; e >= 0; e--) {
    const t = Wn[e];
    if (t && t.previewSettledAt === null) {
      t.previewSettledAt = performance.now();
      break;
    }
  }
  fy();
}
const bN = new URLSearchParams(window.location.search).has("perf");
window.__assemblashPerf = Wn;
function fy() {
  if (!bN) return;
  let e = document.getElementById("assemblash-perf");
  e || (e = document.createElement("div"), e.id = "assemblash-perf", e.setAttribute(
    "style",
    "position:fixed;bottom:8px;left:8px;z-index:9999;font:11px/1.5 ui-monospace,monospace;background:rgba(0,0,0,.82);color:#eee;padding:6px 9px;border-radius:6px;pointer-events:none;white-space:pre"
  ), document.body.append(e));
  const t = Wn[Wn.length - 1], n = t && t.previewSettledAt !== null ? `${Math.round(t.previewSettledAt - t.at)}ms` : "…";
  e.textContent = t ? `${t.label}: waited ${t.waitedMs}ms, ran ${t.ranMs ?? "–"}ms, settled ${n}
queue ${It.size}, records ${Wn.length}` : "no interactions yet";
}
const _u = "#3366cc";
function wN(e) {
  return typeof e == "string" ? e : null;
}
const py = "#111111", hy = 2, xN = ["rect", "ellipse"];
function SN(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.shape;
    if (typeof n == "string") return n;
  }
  return null;
}
function qp(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
function Up(e) {
  if (e.type !== "image") return null;
  const t = e.crop;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t, o = n.x, r = n.y, s = n.width, a = n.height;
    if (typeof o == "number" && typeof r == "number" && typeof s == "number" && typeof a == "number")
      return { x: o, y: r, width: s, height: a };
  }
  return null;
}
function jN(e) {
  return e.type !== "image" && e.type !== "svg" ? null : (y.document?.assets ?? []).find((t) => t.id === e.asset) ?? null;
}
let Vt = null, Bu = 0, jt = null, Uo = [], xn = null, ea = null;
function Z(e) {
  const t = document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Wp(e) {
  const t = document.createElement("span");
  return t.dataset.i18n = e, t.textContent = u(e), t;
}
const mt = CE(), Wo = u1(Z("command-palette-root"));
let ta = "", bn = null, Qr = "layers", Er = null;
const kN = b1(Z("structure-panel"), {
  document: null,
  selectedIds: [],
  query: ta,
  history: bn,
  dock: Qr
}, {
  setQuery(e) {
    ta = e, At();
  },
  select(e, t) {
    y.selection = t ? y.selection.includes(e) ? y.selection.filter((n) => n !== e) : [...y.selection, e] : [e], At(), ut(), st(), window.matchMedia("(max-width: 720px)").matches && Hu()?.type !== "text" && $n(!1);
  },
  toggleVisibility(e) {
    const t = y.document && Le(Me(y.document)).find((n) => n.layer.id === e)?.layer;
    t && ye(t.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: e, visible: t.visible === !1 });
  },
  toggleLocked(e) {
    const t = y.document && Le(Me(y.document)).find((n) => n.layer.id === e)?.layer;
    t && ye(t.locked ? "unlock layer" : "lock layer", { op: "setLocked", id: e, locked: !t.locked });
  },
  renameStarts(e) {
    eo("rename", [e]);
  },
  rename(e, t) {
    to(Ot.get("rename") ?? null, () => {
      ye("rename layer", { op: "rename", id: e, name: t || void 0 });
    });
  },
  dragStarts() {
    const e = y.document;
    Er = e && eo("drag", Le(Me(e)).map(({ layer: t }) => t.id));
  },
  dragEnds() {
    Er && sn.delete(Er), Er = null;
  },
  reorder(e, t, n) {
    const o = Er;
    if (Er = null, !o) return;
    sn.delete(o);
    const r = { ...o, ids: [e, t], seen: new Map([e, t].map((a) => [a, o.seen.get(a) ?? ""])), checked: null }, s = n.at === "root" ? { at: "root", index: n.index } : { at: "in", parent: n.parent, index: n.index };
    to(r, () => {
      ye("reorder layer", { op: "reorder", id: e, to: s });
    });
  },
  presses: {
    down: (e) => es.down(e),
    click: (e) => es.click(e)
  },
  undo() {
    j.undo.click();
  },
  redo() {
    j.redo.click();
  },
  showDock(e) {
    $o(e);
  },
  contextMenu(e, t, n) {
    ut(), st(), da(t, n);
  }
});
function my() {
  return j.canvas.dataset.view !== "moving" && j.canvas.dataset.view !== "loading" && !y.drag && !jt && !y.editingText && !j.overlay.querySelector(".selection-marquee");
}
fx(my);
px(() => It.active);
const Dt = U1(Z("context-menu-root")), j = {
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
}, es = AC(
  (e) => e instanceof Element ? e.closest("[data-selection-action]") : null,
  aP,
  () => {
    Wl(), At();
  }
), Fi = RC(Z("selection-tools-root"), j.stageViewport, ws, es);
Dw(
  j.statusChromeRoot,
  (e) => {
    ky(e);
  },
  (e) => {
    Dh(Sy, e), Vh(null);
  }
);
Ow(Z("agents-indicator-root"));
const Lo = _E({
  openProject: (e) => tl(e),
  search: () => {
    Ve("search", async () => {
      await oc(void 0, !0);
    }, "read");
  },
  openPageSet: (e) => {
    Xt(), Ve("open page set", () => EP(e), "read");
  },
  openChanged: (e) => {
    const t = j.projectMenu.parentElement, n = j.projectMenu.contains(document.activeElement);
    t.toggleAttribute("data-open", e), j.projectAdd.setAttribute("aria-expanded", String(e)), !e && n && j.projectAdd.focus();
  }
}, document.querySelector(".project-combobox"));
j.projectAdd.addEventListener("click", () => Lo.setOpen());
j.projectMenu.addEventListener("keydown", (e) => {
  e.key !== "Escape" || !j.projectMenu.parentElement.hasAttribute("data-open") || (e.preventDefault(), e.stopPropagation(), Lo.setOpen(!1), j.projectAdd.focus());
});
j.projectMenu.addEventListener("focusout", (e) => {
  if (!j.projectMenu.parentElement.hasAttribute("data-open")) return;
  const t = e.relatedTarget;
  !(t instanceof Node) || j.projectMenu.contains(t) || j.projectAdd.contains(t) || Lo.setOpen(!1);
});
const CN = fE(), Vo = hE(), gy = bE();
function ka(e, t, n, o) {
  CN.request(e, t, n, o);
}
function he(e, t = "info") {
  zw(e, t);
}
const vo = { families: [], faces: [] };
let fi = null;
const uo = /* @__PURE__ */ new Map();
let Kp = "";
async function Ve(e, t, n = "write") {
  await It.enqueue({
    label: e,
    coalesceKey: null,
    background: n === "background",
    reads: n !== "write",
    run: async () => {
      const o = at();
      try {
        await t();
      } catch (r) {
        const s = r instanceof dl;
        throw o && We(o) && (s || r instanceof Ne && r.code === "versionConflict") && await wt().then(() => {
          s && (r.pageRead = !0);
        }, () => {
        }), r;
      }
    },
    onError: (o) => Rt(e, o)
  });
}
function at() {
  return y.project && y.document ? { project: y.project, document: y.document.id } : null;
}
function We(e) {
  return y.project === e.project && y.document?.id === e.document;
}
function tt(e) {
  const t = rt.get(e.project);
  return t ? Zw(t, e.document) : dr(e.project) === e.document ? e.document : null;
}
function vy(e) {
  if (y.project !== e) throw new Ne("editNotSent", "edit not sent", null);
}
function EN(e) {
  if (vy(e.project), y.document && We(e)) return y.document;
  throw new Ne("editNotSentPage", "edit not sent", null);
}
function er(e, t, n = at(), o) {
  return n ? Ma(e, as(n, []), t, { done: o }) : Promise.resolve(!1);
}
const NN = {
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
  projectFilesChanged: "errors.projectFilesChanged",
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
function gs(e) {
  const t = bv(e);
  if (t) return t;
  const n = NN[e.code];
  return n ? u(n) : `${e.message} (${e.code})`;
}
function yy(e) {
  return u(e.pageRead ? "errors.connectionCut" : "errors.connectionCutUnknown");
}
function Rt(e, t) {
  uy(), fd("ph-warning-circle", "save.needsAttention"), t instanceof Ne ? he(gs(t), "error") : t instanceof cf ? he(u("fonts.noneInstalled"), "error") : t instanceof Bh ? he(Kv(t), "error") : t instanceof dl ? he(yy(t), "error") : he(u("errors.unexpected", { message: String(t) }), "error");
}
Z("add-template-section").append(Z("templates-mantine-mount"));
const Zn = qE({
  project: () => y.project,
  document: () => y.document,
  say: he,
  guard: bs,
  refresh: () => wt()
}), Sn = new K1(), Vs = new iy(j.canvasEmpty), ts = tE({
  project: () => y.project,
  document: () => y.document,
  say: he,
  guard: Ve,
  refresh: () => wt(),
  fontsChanged: (e) => {
    Vw(e.families.length);
    const t = JSON.stringify(e);
    fi !== null && fi !== t && (Vs.invalidate(), Yo.invalidate()), fi = t, vo.families = [...e.families], vo.faces = [...e.faces], st();
  }
}, Z("fonts-mantine-mount")), PN = ts.reload().catch(() => {
  fi = "";
}), by = CC({
  project: () => y.project,
  document: () => y.document,
  pageSet: () => {
    const e = ue.active?.group;
    return e ? { set: e.set, count: e.count } : null;
  },
  say: he,
  // An export writes a file and does not change the project.
  guard: (e, t) => Ve(e, t, "read")
}), wy = sE({
  create: async (e, t, n, o) => {
    let r = !1;
    return await Ve("create", async () => {
      uf() && (await qw(e, t, n, o, e), r = !0, await Db(e) && he(u("projects.created", { id: e })));
    }), r;
  }
}), hd = Hk({ say: he });
Q1({
  root: j.canvasEmpty,
  model: Sn,
  thumbnails: Vs,
  host: {
    create: (e) => wy.open(e),
    open: tl,
    duplicate: ff,
    rename: zb,
    remove: Fb,
    export: (e) => {
      Ve("export project", async () => {
        await La(e), ue.active?.id === e && y.project === e && y.document && by.open();
      }, "read");
    },
    fonts: () => {
      Ve("fonts", () => ar(), "read");
    },
    agents: () => {
      hd.open();
    },
    copyConfig: () => {
      hd.copyConfig();
    }
  }
});
j.agents.addEventListener("click", () => {
  mt.isOpen() && mt.close();
}, { capture: !0 });
const xy = "assemblash-follow-v1";
function na() {
  return Fh(xy) !== "off";
}
function TN(e = "settings-agents") {
  j.settingFollow.checked = na();
  const t = No(), n = t === "pseudo" ? "en" : t;
  j.settingLanguage.value = n, mt.open(e, { follow: na(), language: n });
}
j.settings.addEventListener("click", () => TN());
j.settingLanguage.value = No();
j.settingLanguage.addEventListener("change", () => {
  n0(j.settingLanguage.value);
});
Qx(() => {
  yr();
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
  const e = j.canvasImage.dataset.previewName;
  e && (j.canvasImage.alt = u("canvas.previewAlt", { name: e })), y.document && (j.version.textContent = ge(Ie(y.document)), Hd(
    `${ge(Math.round(y.document.canvas.width))} × ${ge(Math.round(y.document.canvas.height))}`
  ), cs());
});
j.settingFollow.addEventListener("change", () => {
  Dh(xy, j.settingFollow.checked ? "on" : "off"), j.settingFollow.checked && Hn(!0);
});
j.settingsFontsOpen.addEventListener("click", () => {
  mt.close(), Ve("fonts", () => ar(!0), "read");
});
const Sy = "assemblash-update-banner-v1";
async function jy() {
  let e;
  try {
    e = await Ih();
  } catch {
    return;
  }
  Vu(e);
}
function Vu(e) {
  Pn.status(e), Kw(e), j.settingUpdateCheck.checked = e.consent === "notify", Gw(e.consent === null);
  const t = Fh(Sy), n = e.newer && !!e.latest && t !== e.latest;
  Vh(n && e.latest ? {
    version: e.latest,
    text: u("updates.versionAvailable", { latest: e.latest, current: e.current }),
    notesUrl: e.notesUrl ?? null
  } : null);
}
async function ky(e) {
  try {
    const t = await Hw(e);
    Vu(t), he(t.consent === "notify" ? u("updates.checkOn") : u("updates.checkOff"));
  } catch (t) {
    Rt(u("updates.saveChoiceFailed"), t), jy();
  }
}
j.settingUpdateCheck.addEventListener("change", () => {
  ky(j.settingUpdateCheck.checked ? "notify" : "off");
});
j.settingsForm.addEventListener("submit", (e) => {
  e.submitter?.value === "cancel" && mt.close();
});
function jn() {
  return Co?.ids ?? y.selection;
}
function Hu() {
  if (!y.document || jn().length !== 1) return null;
  const e = jn()[0];
  return Le(Me(y.document)).find(({ layer: t }) => t.id === e)?.layer ?? null;
}
function dt() {
  if (!y.document) return [];
  const e = new Set(jn());
  return Le(Me(y.document)).map(({ layer: t }) => t).filter((t) => e.has(t.id));
}
function ns(e, t = !1) {
  const n = ji(e);
  if (n && (!t || e.protected || e.readOnly)) return n;
  if (!y.document) return null;
  const o = Le(Me(y.document));
  let r = o.find((s) => s.layer.id === e.id)?.parent;
  for (; r; ) {
    const s = o.find((i) => i.layer.id === r);
    if (!s) break;
    const a = ji(s.layer);
    if (a) return a;
    r = s.parent;
  }
  return null;
}
function yt(e) {
  return ns(e) === null;
}
function md() {
  if (!y.document || y.selection.length === 0) return !1;
  const e = Le(Me(y.document)), t = new Set(y.selection);
  return y.selection.every((n) => {
    const o = e.find((s) => s.layer.id === n);
    if (!o || !yt(o.layer) || !Ju(e, o.parent) || o.layer.transform.width <= 0 || o.layer.transform.height <= 0) return !1;
    let r = o.parent;
    for (; r; ) {
      if (t.has(r)) return !1;
      r = e.find((s) => s.layer.id === r)?.parent ?? null;
    }
    return !0;
  });
}
function MN(e, t) {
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
      i(), da(o.x, o.y), navigator.vibrate?.(20);
    }, 550));
  });
}
let Gp = null, gd;
const Cy = "assemblash-pan-hint-v1";
function IN() {
  try {
    return window.sessionStorage.getItem(Cy) !== null;
  } catch {
    return !1;
  }
}
function RN() {
  window.clearTimeout(gd), j.canvasHints.hidden = !0;
  try {
    window.sessionStorage.setItem(Cy, "panned");
  } catch {
  }
}
function AN() {
  !y.project || Gp === y.project || IN() || (Gp = y.project, j.canvasHints.hidden = !1, window.clearTimeout(gd), gd = window.setTimeout(() => {
    j.canvasHints.hidden = !0;
  }, 5e3));
}
let pi = 0;
async function wt(e = null, t = !1) {
  const n = y.project;
  if (!n) return;
  const o = ++pi, r = await ql(n, e);
  if (o !== pi || y.project !== n) return;
  const s = await (t ? ha : Kd)(n, r);
  o !== pi || y.project !== n || $N(n, s);
}
const rt = /* @__PURE__ */ new Map(), on = /* @__PURE__ */ new Map();
hx({
  wrote(e, t) {
    on.get(e)?.wrote(t), Vo.close(e);
  },
  took: (e, t, n, o) => on.get(e)?.took(t, n, o),
  lostWrite: (e, t) => on.get(e)?.lostWrite(t),
  lostStep: (e, t, n) => on.get(e)?.lost(t, n)
});
const Ey = new Yw();
let oa = !1;
function Yp(e, t) {
  return JSON.stringify(e?.pages.map((n) => n.pageId === t ? [n.pageId] : [n.pageId, n.width, n.height, n.revision ?? n.version]) ?? null);
}
async function ql(e, t = null) {
  const n = Ey.start(e);
  let o;
  try {
    o = await Dd(e);
  } catch (d) {
    throw n(!1), d;
  }
  const r = e === y.project ? y.document?.id ?? null : null, s = Yp(rt.get(e), r);
  n(!0) && (rt.set(e, o), o?.undoStep !== void 0 && !on.has(e) && on.set(e, new mE(o)), Bd(e, o?.root ?? null), o && r && Mt.note(e, o.pages, r, !0));
  const a = rt.get(e) ?? null, i = t !== null && a?.pages.some((d) => d.pageId === t), c = Xw(a, i ? t : dr(e) ?? Vd(e));
  return e === y.project && (r && ma(e, tt({ project: e, document: r })), Bi(), _i(), r && !j.canvas.hidden && !Ct && Yp(a, r) !== s && cs()), c;
}
function vs(e, t = 0) {
  ql(e).then((n) => {
    e !== y.project || !y.document || (n !== dr(e) ? Ve("follow pages", () => wt(), "background") : $a && LN(e, y.document.id));
  }).catch((n) => {
    t === 0 && Rt("pages", n);
    const o = Zo(n) ? void 0 : Zs[t];
    o !== void 0 && window.setTimeout(() => {
      e === y.project && vs(e, t + 1);
    }, o);
  });
}
let Xp = null;
function LN(e, t) {
  const n = rt.get(e)?.pages.find((r) => r.pageId === t)?.revision, o = `${e}
${t}
${n}`;
  n === void 0 || Xp === o || (Xp = o, Hn(!1, { project: e, documentId: t }));
}
function Hs() {
  Mt.doubt(), y.project && rt.get(y.project) && vs(y.project);
}
function qu(e) {
  Mt.forget(e), rt.delete(e), on.delete(e), Vo.close(e), Ey.release(e), Bd(e, null), ma(e, null);
}
function $N(e, t) {
  y.document && y.document.id !== t.id && (ON(t.id), Ut?.keep(), y.drag && ca(y.drag), y.drag = null, y.selection = [], Kt());
  const n = tt({ project: e, document: t.id });
  ma(e, n), Vd(e) !== n && ul(e, n), mr(t, !0), Bi();
}
const hi = /* @__PURE__ */ new Set();
function _i() {
  if (!y.project) return;
  const e = rt.get(y.project), t = (n) => [...hi].some((o) => o.project === y.project && o.direction === n);
  e ? (Ar(j.undo, e.canUndo || t("redo")), Ar(j.redo, e.canRedo || t("undo"))) : bn && (Ar(j.undo, bn.position !== 0), Ar(j.redo, bn.position < bn.head));
}
function Ar(e, t) {
  e.disabled = !t, e.toggleAttribute("data-disabled", !t);
}
function DN(e, t) {
  const n = rt.get(e) ?? null;
  rt.set(t, n);
  const o = on.get(e);
  o && on.set(t, o), Bd(t, n?.root ?? null), ma(t, dr(e)), ul(t, Vd(e));
}
function jo() {
  const e = y.project ? rt.get(y.project) : null;
  return e ? e.pages.map((t) => t.pageId) : y.document ? [y.document.id] : [];
}
function tr() {
  return y.project ? dr(y.project) ?? rt.get(y.project)?.root ?? y.document?.id ?? null : null;
}
function Bi() {
  const e = y.project ? rt.get(y.project) ?? null : null, t = y.project ? dr(y.project) : null;
  ex({
    index: tx(e, t),
    count: e ? Math.max(e.pages.length, 1) : 1,
    busy: oa,
    open: !!(y.project && y.document)
  });
}
function Ul() {
  const e = y.project ? rt.get(y.project) : null, t = y.document;
  return e?.pages.some((n) => n.pageId === t?.id) ? e.pages : t ? [{ pageId: t.id, width: t.canvas.width, height: t.canvas.height, version: Ie(t) }] : [];
}
function Ny(e) {
  if (!y.document) return { left: 0, right: 0, top: 0, bottom: 0 };
  const t = window.devicePixelRatio || 1, { extents: n } = Wd(Ul(), y.document.id, e, e.scale, t), o = (r) => Math.ceil(r * t - 1e-6) / t;
  return { left: o(n.side), right: o(n.side), top: o(n.top), bottom: o(n.bottom) };
}
function Py(e, t) {
  return { left: e.left + t.left, right: e.right + t.right, top: e.top + t.top, bottom: e.bottom + t.bottom };
}
function ON(e) {
  const t = tr();
  if (!y.document || !t || t === e || j.canvas.hidden) return;
  if (Rn(), Ia(), y.zoom === null || !y.pan || !Ko) {
    y.pan = null;
    return;
  }
  const n = Wd(Ul(), t, Ko, Ko.scale, window.devicePixelRatio || 1).slots.find((o) => o.pageId === e);
  n && (y.pan = { x: y.pan.x + n.x, y: y.pan.y + n.y });
}
const Mt = new vn(j.pageStack, {
  fetch: (e, t, n, o, r) => Oh(
    Jo(e, t.version, n, { pageId: t.pageId, encode: "fast", ...o ? { region: o } : {} }),
    r
  ),
  outdated: (e) => vs(e),
  refused: Zo,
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
    bs("show page", () => Wu(e), !1);
  },
  duplicate: (e) => {
    oa || Oy(e);
  },
  addAt: (e) => {
    oa || Dy(e > 0 ? jo()[e - 1] ?? null : null);
  },
  regions: () => os,
  loading: () => Ea.pendingKey !== null || _n.pendingKey !== null
});
function Ty(e) {
  const t = y.document;
  if (!y.project || !t) {
    Mt.layout(null);
    return;
  }
  const n = Ul(), o = Wd(n, t.id, e, e.scale, window.devicePixelRatio || 1), r = n === rt.get(y.project)?.pages, s = lr().bleed ? (dx(t.canvas)?.top ?? 0) * e.scale : 0, a = s >= 4 && s <= 36 ? s : 0;
  Mt.layout({ project: y.project, pages: n, listed: r, active: t.id, stack: o, width: e.width, labelRise: a });
}
function ys(e = Ct !== null || ko !== 0) {
  if (!y.document || j.canvas.hidden || !Bn) return;
  const t = Ct, n = t ? t.zoom / t.from : 1, o = t ? {
    x: (t.view.left - t.left - t.x) / n,
    y: (t.view.top - t.top - t.y) / n,
    width: t.view.width / n,
    height: t.view.height / n
  } : { x: Bn.left - nr.x, y: Bn.top - nr.y, width: bd.width, height: bd.height };
  My.draw(y.document.canvas, {
    x: -o.x * n,
    y: -o.y * n,
    scale: Hi * n,
    width: o.width * n,
    height: o.height * n
  }), Mt.look({ rect: o, zoom: Hi * n, density: window.devicePixelRatio || 1, moving: e }), Qn.viewChanged(), y.drag?.moved && is(y.drag);
}
const My = new Fw(Z("rulers"), Z("page-marks"));
function Iy() {
  j.workspace.classList.toggle("show-rulers", lr().rulers);
}
Iy();
Rh(() => {
  Iy(), Ko && Ty(Ko), ys(), ra();
});
let vd = null, Ho = null;
const yo = document.createElement("div");
yo.id = "guide-readout";
yo.setAttribute("aria-hidden", "true");
yo.hidden = !0;
document.body.append(yo);
function Uu(e) {
  return Ho && We(Ho.target) ? { ...e.canvas, guides: Ho.list } : e.canvas;
}
function Ry(e, t) {
  return document.elementsFromPoint(e, t).find((n) => n instanceof HTMLElement && n.matches(".layer-hitbox, #overlay")) ?? null;
}
const Qn = new YE({
  target: at,
  isShown: (e) => We(e) && !j.canvas.hidden,
  page(e) {
    const t = j.canvas.getBoundingClientRect();
    if (!y.document || t.width === 0) return null;
    const { width: n, height: o } = y.document.canvas;
    return e === "vertical" ? { from: t.left, scale: t.width / n, size: n } : { from: t.top, scale: t.height / o, size: o };
  },
  overRuler(e, t, n) {
    if (!lr().rulers) return !1;
    const o = Z("rulers").getBoundingClientRect();
    return e === "vertical" ? t < o.left + Ef : n < o.top + Ef;
  },
  capture(e, t) {
    try {
      t ? j.canvas.setPointerCapture(e) : j.canvas.hasPointerCapture(e) && j.canvas.releasePointerCapture(e);
    } catch {
    }
  },
  draw(e) {
    vd = e, ra();
  },
  commit(e, t) {
    const n = Ay(e, t);
    n && Rt("edit guides", n);
  },
  click(e) {
    const t = Ry(e.clientX, e.clientY);
    if (t?.matches(".layer-hitbox")) {
      const { clientX: n, clientY: o, shiftKey: r, ctrlKey: s, metaKey: a } = e;
      t.dispatchEvent(new PointerEvent("pointerdown", { bubbles: !0, cancelable: !0, clientX: n, clientY: o, shiftKey: r, ctrlKey: s, metaKey: a }));
    } else y.selection.length && !e.shiftKey && !e.ctrlKey && !e.metaKey && (y.selection = [], At(), st(), ut());
  }
});
function Ay(e, t) {
  if (y.document && We(t))
    try {
      const o = mx(e, Uu(y.document));
      Ho = { target: t, list: o };
    } catch (o) {
      if (o instanceof Bh) return o;
      throw o;
    }
  const n = Ho;
  return e.kind === "add" && !lr().guides && ll("guides"), ra(), ye("edit guides", (o) => Jw(e, o.canvas), void 0, t).finally(() => {
    Ho === n && (Ho = null, ra());
  }), null;
}
function ra() {
  j.overlay.querySelectorAll(".guide-grip").forEach((c) => c.remove());
  const e = y.document, t = at();
  if (yo.hidden = !vd, !e || !t) return Pp(null);
  const n = Uu(e), o = zd(n), r = vd, s = r?.guide ? o.filter((c) => JSON.stringify(c) !== JSON.stringify(r.guide)) : o;
  My.drawGuides(n, s, r && r.position !== null ? { axis: r.axis, position: r.position } : null), r && (yo.textContent = r.position !== null ? u("guides.readout", { position: ge(r.position) }) : u(r.guide ? "guides.releaseRemoves" : "guides.releaseCancels"), yo.style.left = `${r.pointer.x + 14}px`, yo.style.top = `${r.pointer.y + 14}px`);
  const { rulers: a, guides: i } = lr();
  if (a && i) {
    const c = j.overlay.querySelector(".handle-box");
    for (const d of s.filter((p) => Fd(n, p))) {
      const p = document.createElement("div");
      p.className = `guide-grip guide-grip-${d.axis}`, p.dataset.position = String(d.position), p.style.setProperty("--at", Kh(n, d)), p.append(document.createElement("span")), p.addEventListener("pointerdown", (f) => Qn.begin(f, d.axis, d));
      for (const f of ["dblclick", "contextmenu"])
        p.addEventListener(f, (h) => {
          if (!(h instanceof MouseEvent)) return;
          h.preventDefault(), h.stopPropagation();
          const { clientX: m, clientY: g } = h;
          Ry(m, g)?.dispatchEvent(new MouseEvent(f, { bubbles: !0, cancelable: !0, clientX: m, clientY: g }));
        });
      j.overlay.insertBefore(p, c);
    }
  }
  Pp({ page: `${t.project}:${t.document}`, canvas: n });
}
Z("rulers").addEventListener("pointerdown", (e) => {
  const t = e.target instanceof Element ? e.target.closest(".ruler") : null;
  t && Qn.begin(e, t.classList.contains("ruler-top") ? "horizontal" : "vertical", null);
});
async function bs(e, t, n = !0) {
  const o = y.project;
  o && await Ve(e, async () => {
    vy(o), await t(o);
  }, n ? "write" : "read");
}
const sa = /* @__PURE__ */ new Set();
function Ly(e, t, n) {
  for (const o of sa)
    o.project === e && o.pages.join() === t.join() && (o.pages = n);
}
function $y() {
  return y.project ? { project: y.project, pages: jo() } : null;
}
let Pt = null, Vi = null;
function Ca(e, t, n = $y()) {
  if (n) {
    if (sa.add(n), n.project !== y.project) return Rt(e, new Ne("editNotSent", "edit not sent", null));
    bs(e, async (o) => {
      try {
        const r = t(n.pages, o);
        if (!r) return;
        oa = !0, Bi();
        const s = n.pages, a = await gx(o, await r.change, s);
        Ly(o, s, a.pages), await wt(r.show(a)), he(r.message(a));
      } finally {
        sa.delete(n), oa = !1, Bi();
      }
    });
  }
}
function Dy(e) {
  Ca("add page", (t) => ({
    change: { action: "insert", at: e === null ? 0 : t.indexOf(e) + 1 },
    show: (n) => n.pageIds[0] ?? null,
    message: (n) => u("pages.added", { index: zy(n, n.pageIds[0]) })
  }));
}
function Oy(e, t) {
  Ca("duplicate page", () => ({
    change: { action: "duplicate", pageId: e },
    show: (n) => n.pageIds[0] ?? null,
    message: (n) => u("pages.duplicated", { index: zy(n, n.pageIds[0]) })
  }), t);
}
async function Wu(e) {
  if (!y.project) return;
  await wt(e, !0);
  const n = jo();
  he(u("pages.shown", { index: n.indexOf(tr() ?? "") + 1, count: n.length }));
}
function zy(e, t) {
  return t ? e.pages.indexOf(t) + 1 : 0;
}
const Kn = document.createElement("input");
Kn.type = "file";
Kn.multiple = !0;
Kn.accept = "image/png,image/jpeg,image/webp,image/gif";
Kn.hidden = !0;
document.body.append(Kn);
Kn.addEventListener("change", () => {
  const e = [...Kn.files ?? []];
  Kn.value = "";
  const t = Vi ?? Pt;
  if (Vi = null, !e.length || !t) return;
  const { page: n, basis: o } = t;
  Ca("add images as pages", (r, s) => ({
    change: (async () => {
      const a = [];
      for (const i of e) a.push((await Od(s, tt({ project: s, document: n }), i)).asset.id);
      return { action: "insertImages", assets: a, at: r.indexOf(n) + 1 };
    })(),
    show: (a) => a.pageIds[0] ?? null,
    message: (a) => Ge("pages.imagesAdded", a.pageIds.length)
  }), o);
});
vx({
  previous: () => Zp(-1),
  next: () => Zp(1),
  // These name the page that the person saw, also when the action waits.
  add: () => Dy(tr()),
  menuOpens: () => {
    Pt && (Pt !== Vi && sa.delete(Pt.basis), Pt.content && sn.delete(Pt.content));
    const e = tr(), t = $y(), n = vr(at());
    Pt = e && t ? { page: e, basis: t, content: n } : null, t && sa.add(t), n && sn.add(n);
  },
  duplicate: () => {
    Pt && Oy(Pt.page, Pt.basis);
  },
  addImages: () => {
    Vi = Pt, Kn.click();
  },
  moveUp: () => Jp(-1),
  moveDown: () => Jp(1),
  remove: () => {
    Pt && zN(Pt);
  }
});
function zN({ page: e, basis: t, content: n }) {
  const o = n && { ...n, seen: new Map(n.seen) };
  o && sn.add(o), Ca("remove page", (r, s) => {
    o && sn.delete(o);
    const a = r.indexOf(e), i = rt.get(s);
    if (!i || a < 0) throw new Ne("pageListChanged", "the page is not in the list", null);
    if (!window.confirm(u("pages.removeConfirm", { index: a + 1 }))) return null;
    const c = e === tr() ? _x(i, e) : null, d = o && !o.broken ? o.seen.get("page") : void 0;
    if (!d) throw new Ne("versionConflict", "the page is not known", null);
    return { change: (async () => (await Bx([1, 17, 7]), { action: "removeUnchanged", pageId: e, expectedRevision: d }))(), show: () => c, message: () => u("pages.removed") };
  }, t);
}
function Jp(e) {
  if (!Pt) return;
  const { page: t, basis: n } = Pt;
  Ca("move page", (o) => {
    const r = o.indexOf(t), s = r + e;
    return r < 0 || s < 0 || s >= o.length ? null : { change: { action: "move", pageId: t, to: s }, show: () => t, message: () => u("pages.moved", { index: s + 1 }) };
  }, n);
}
function Zp(e) {
  bs("show page", async () => {
    const t = jo()[jo().indexOf(tr() ?? "") + e];
    t && await Wu(t);
  }, !1);
}
function mr(e, t = !1) {
  y.document && e.id !== y.document.id && (or(), Zi?.());
  const n = Lr !== null && Ie(e) === Lr.version && (Lr.revision ?? gt(e)) === gt(e), o = document.activeElement, r = aa.held() !== null && o instanceof Element && o.matches("button, summary, input[type=checkbox], input[type=radio]");
  let s = Gy(e);
  !(s && n) && !r && y.selection.length && o instanceof HTMLElement && [j.inspector, j.advancedInspector, j.positionFields].some((h) => h.contains(o)) && (o.blur(), s && (s = { ...s, typed: !1, all: !0 })), Yt.size || go.clear(), n && Jy(Lr.from, Et(e)), e !== Qp && (Qp = e, Tn += 1, Yh());
  const a = y.document;
  y.document = e, Qu(e), Qn.pageChanged(), Qv(e);
  const i = a !== e && (!a || Ie(a) !== Ie(e) || JSON.stringify(a) !== JSON.stringify(e));
  y.project && rt.get(y.project)?.pages.find((h) => h.pageId === e.id)?.revision === void 0 && Mt.store.note(vn.key(y.project, e.id), { version: Ie(e) }, i && a?.id === e.id), ue.active && i && (ue.active.record.thumbnailRevision++, un()), Hh(y.project, e);
  const c = new Set(Le(Me(e)).map(({ layer: h }) => h.id));
  y.selection.every((h) => c.has(h)) || (y.selection = y.selection.filter((h) => c.has(h))), j.version.textContent = ge(Ie(e)), j.canvasEmpty.hidden = !0, j.canvas.hidden = !1, j.canvasControlsRoot.hidden = !1, Nd && (Nd = !1, Ro(!0, !1)), AN(), Hd(
    `${ge(Math.round(e.canvas.width))} × ${ge(Math.round(e.canvas.height))}`
  ), y.slots = e.slots ?? [];
  const { drag: d } = y;
  (xn !== null || d && i) && Ie(e) !== xn && (Kt(), d && (d.previewActive = !1, d.adoptedDelta = void 0));
  const p = `${y.project ?? ""}
${e.canvas.width}
${e.canvas.height}`, f = p !== wd;
  wd = p, VN(e), cs(), Gu(), f ? no() : Yu(), At(), ut(), ab(), Ut?.form.isConnected && !y.selection.length && Ut.target.project === y.project && Ut.target.document === e.id ? Ut.follow(e) : st(s), Fy(t);
}
function Fy(e = !1) {
  !e && y.project && rt.get(y.project) && vs(y.project), FN().catch((t) => Rt("presets", t)), rP().catch((t) => Rt("history", t));
}
let yd = 0;
async function FN() {
  if (!y.project) return;
  const e = ++yd, t = await rx(y.project);
  e === yd && (y.presets = t);
}
const _N = 110, _y = 96, BN = 96;
let Ct = null, Gn = 0, ko = 0, Hi = 1, nr = { x: 0, y: 0 }, Ku = null, bd = { width: 0, height: 0 }, Ko = null, Bn = null, wd = null;
function yn() {
  j.canvas.dataset.view = Ct !== null || ko !== 0 ? "moving" : Ea.pendingKey !== null || _n.pendingKey !== null ? "loading" : "settled";
}
function By() {
  yn(), Mt.pump();
}
const Ea = new xv({ onIdle: By }), _n = new xv({ onIdle: By });
let Ms = 0, qi = null, Tn = 0, Qp = null, os = !1, eh = null, Os = null, Yn = null, Go = null, mi = null;
async function Vy() {
  await Promise.all([Ea.idle(), _n.idle(), Mt.idle()]);
}
function VN(e) {
  if (!y.project) return;
  const t = vn.key(y.project, e.id);
  if (mi === t) return;
  const n = mi !== null;
  if (mi = t, !n) return;
  rs(), Ui(null), Yn = null;
  const o = Mt.held(y.project, e.id, gr());
  o && (Ui(o.url), Yn = { project: y.project, revision: Tn, scale: o.scale });
}
function Ui(e) {
  const t = j.canvasImage.src;
  e === null ? j.canvasImage.removeAttribute("src") : j.canvasImage.src = e, t.startsWith("blob:") && t !== e && !Mt.store.owns(t) && URL.revokeObjectURL(t);
}
function Gu(e = 0) {
  if (!y.project || !y.document) return;
  const t = y.project, n = Ie(y.document), o = Tn, r = gr(), s = Ul().length > 1 ? vn.key(t, y.document.id) : null, a = s === null ? null : Mt.store.content(s);
  qi = r, Ms += 1;
  const i = Ms;
  Ea.request(`${t}
${n}
${r}
${Ms}`, async (c) => {
    let d;
    try {
      d = await Oh(Jo(t, n, r, { encode: "fast" }), c);
    } catch (g) {
      if (c.aborted || qh(g)) return;
      e === 0 && Rt("preview", g);
      const b = Zo(g) ? void 0 : Zs[e];
      if (b === void 0) {
        Ms === i && !Zo(g) && (qi = null);
        return;
      }
      window.setTimeout(() => {
        Ms === i && y.project === t && Tn === o && Gu(e + 1);
      }, b);
      return;
    }
    const p = y.document;
    if (c.aborted || y.project !== t || !p || Tn !== o)
      return;
    const { blob: f, revision: h } = d, m = s !== null && a !== null ? Mt.store.answered(s, a, h) : null;
    Ui((s !== null && m !== null ? Mt.store.put(s, m, r, f) : null) ?? URL.createObjectURL(f)), Yn = { project: t, revision: o, scale: r }, !y.drag && (xn === null || n >= xn) && Kt(), j.canvasImage.dataset.previewName = p.name ?? t, j.canvasImage.alt = u("canvas.previewAlt", { name: p.name ?? t }), Go && !qy() && rs(), Uy(), yN();
  }), yn();
}
function HN() {
  !y.document || gr() === qi || Gu();
}
function ws() {
  const e = window.getComputedStyle(j.stage), t = (n) => {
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
function Na(e = ws()) {
  if (!y.document) return 1;
  const t = Math.max(1, j.stageViewport.clientWidth - e.left - e.right), n = Math.max(1, j.stageViewport.clientHeight - e.top - e.bottom);
  return Math.min(
    t / y.document.canvas.width,
    n / y.document.canvas.height,
    1
  );
}
function Pa() {
  return y.zoom ?? Na();
}
function gr() {
  if (!y.document) return 1;
  const e = Math.max(1, window.devicePixelRatio || 1);
  return Sv(y.document.canvas, Pa() * e);
}
function Hy() {
  return Hi * (window.devicePixelRatio || 1);
}
function qy() {
  return !os || !y.document || j.canvas.hidden ? !1 : jv(gr(), Hy());
}
function rs() {
  const e = Go;
  Go = null, e && (e.image.remove(), URL.revokeObjectURL(e.url));
}
function Uy() {
  const e = Go;
  if (!e) return;
  const t = y.document !== null && e.project === y.project && e.revision === Tn, n = Yn !== null && Yn.project === e.project && Yn.revision === e.revision;
  e.image.hidden = !(t || n);
}
function th() {
  os && (os = !1, console.warn("the engine does not render preview regions; the editor shows the whole-canvas preview only"), rs());
}
function Yu() {
  if (!y.project || !y.document || j.canvas.hidden || !qy()) {
    _n.cancel();
    const p = y.document ? gr() : 0;
    (!os || !y.document || j.canvas.hidden || Yn !== null && Yn.scale >= p) && rs(), yn();
    return;
  }
  const e = y.project, t = { width: y.document.canvas.width, height: y.document.canvas.height }, n = Ie(y.document), o = Tn, r = window.devicePixelRatio || 1, s = Hy(), a = kv(t, rf(j.canvas), rr()), i = a && Cv(t, a, s, Math.round(BN * r));
  if (!a || !i) {
    _n.cancel(), rs(), yn();
    return;
  }
  const c = Go;
  if (c && c.project === e && c.revision === o && Math.abs(c.region.scale - i.scale) <= i.scale * 1e-9 && Ev(c.region, a, t, 0.5 / i.scale)) {
    _n.cancel(), yn();
    return;
  }
  const d = [e, o, i.scale, i.x, i.y, i.w, i.h].join(`
`);
  if (d === eh) {
    _n.cancel(), yn();
    return;
  }
  _n.request(d, async (p) => {
    let f;
    try {
      const x = await il(
        Jo(e, n, i.scale, { region: i, encode: "fast" }),
        p
      ), C = VC(new Uint8Array(await x.slice(0, 24).arrayBuffer()));
      if (C && !vp(C, i.pixels)) {
        th();
        return;
      }
      f = URL.createObjectURL(x);
    } catch (x) {
      if (p.aborted || qh(x)) return;
      x instanceof Ne && x.code === "previewTooLarge" ? eh = d : Zo(x) ? Rt("preview", x) : qN(d, x);
      return;
    }
    const h = document.createElement("img");
    h.id = "canvas-region", h.alt = "", h.draggable = !1, h.src = f;
    const m = await h.decode().then(() => !0, () => !1), g = p.aborted || y.project !== e || !y.document || Tn !== o, b = m && vp({ width: h.naturalWidth, height: h.naturalHeight }, i.pixels);
    if (m && !b && th(), g || !b) {
      URL.revokeObjectURL(f);
      return;
    }
    h.style.left = `${i.x / t.width * 100}%`, h.style.top = `${i.y / t.height * 100}%`, h.style.width = `${i.w / t.width * 100}%`, h.style.height = `${i.h / t.height * 100}%`, h.dataset.version = String(n), h.dataset.scale = String(i.scale), h.dataset.region = [i.x, i.y, i.w, i.h].join(",");
    const w = Go;
    Go = { project: e, revision: o, region: i, url: f, image: h }, Os = null, Uy(), j.canvasImage.after(h), w && (w.image.remove(), URL.revokeObjectURL(w.url));
  }), yn();
}
function qN(e, t) {
  const n = { key: e, count: Os?.key === e ? Os.count + 1 : 1 };
  n.count === 1 && Rt("preview", t);
  const o = Zs[n.count - 1];
  Os = o === void 0 ? null : n, o !== void 0 && window.setTimeout(() => {
    Os === n && ko === 0 && Yu();
  }, o);
}
function UN() {
  y.document && kv(y.document.canvas, rf(j.canvas), rr()) && HN(), Yu();
}
function At() {
  kN.setSnapshot({
    document: y.document,
    selectedIds: y.selection,
    pressed: es.held(),
    query: ta,
    history: bn,
    dock: Qr,
    thumbnails: WN()
  });
}
let nh = null, oh = null;
function WN() {
  return y.project !== nh && (nh = y.project, yx(y.project)), !y.project || !y.document || (y.document !== oh && (oh = y.document, Yh()), Le(Me(y.document)).length > bx) ? null : {
    project: y.project,
    version: Ie(y.document),
    canvas: { width: y.document.canvas.width, height: y.document.canvas.height }
  };
}
function Xu(e, t) {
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
function Ju(e, t) {
  let n = t;
  for (; n; ) {
    const o = e.find((r) => r.layer.id === n);
    if (!o || o.layer.transform.flipHorizontal || o.layer.transform.flipVertical) return null;
    n = o.parent;
  }
  return Xu(e, t);
}
function ut() {
  Fi.reposition();
  for (const c of [...j.overlay.children])
    (!y.editingText || !c.matches(".inline-text-editor, .inline-text-warning")) && c.remove();
  if (ra(), !y.document) return;
  const { width: e, height: t } = y.document.canvas, n = Le(Me(y.document)), o = n.flatMap(({ layer: c, parent: d }) => {
    const p = Ju(n, d);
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
      p.shiftKey || p.ctrlKey || p.metaKey ? y.selection = y.selection.includes(c.layer.id) ? y.selection.filter((f) => f !== c.layer.id) : [...y.selection, c.layer.id] : y.selection.includes(c.layer.id) || (y.selection = [c.layer.id]), At(), st(), ut();
    }), d.addEventListener("dblclick", (p) => {
      p.stopPropagation(), sr(c.layer.id);
    }), d.addEventListener("contextmenu", (p) => {
      p.preventDefault(), y.selection.includes(c.layer.id) || (y.selection = [c.layer.id]), At(), st(), ut(), da(p.clientX, p.clientY);
    }), MN(d), j.overlay.append(d);
  }
  const r = o.filter(({ layer: c }) => y.selection.includes(c.id));
  if (r.length === 0) return;
  tf(r.map(({ layer: c }) => c.id));
  const s = r.length === 1 ? {
    x: r[0].x,
    y: r[0].y,
    width: r[0].width,
    height: r[0].height
  } : Vl(r.map((c) => ({
    x: c.x,
    y: c.y,
    width: c.width,
    height: c.height,
    rotation: c.layer.transform.rotation ?? 0
  }))), a = document.createElement("div");
  if (a.className = "handle-box", a.style.left = `${s.x / e * 100}%`, a.style.top = `${s.y / t * 100}%`, a.style.width = `${s.width / e * 100}%`, a.style.height = `${s.height / t * 100}%`, a.style.transformOrigin = "center", r.length === 1 && (a.style.transform = `rotate(${r[0]?.layer.transform.rotation ?? 0}deg)`), a.dataset.ids = y.selection.join(","), a.addEventListener("contextmenu", (c) => {
    c.preventDefault(), c.stopPropagation(), da(c.clientX, c.clientY);
  }), r.every(({ layer: c }) => yt(c))) {
    a.addEventListener("pointerdown", (d) => Ac(d, r, "move")), a.addEventListener("dblclick", (d) => {
      d.stopPropagation();
      const p = r.length === 1 && r[0]?.layer.type === "text" ? r[0].layer : null;
      p && sr(p.id);
    }), md() || (a.title = u("canvas.resizeUnavailable"));
    for (const d of md() ? ["nw", "n", "ne", "e", "se", "s", "sw", "w"] : []) {
      const p = document.createElement("button");
      p.type = "button", p.className = `resize-handle handle-${d}`, p.dataset.handle = d, p.dataset.resizeHandle = d, p.setAttribute("aria-label", u("canvas.resizeHandle", { handle: d })), p.title = u("canvas.resizeHelp"), p.setAttribute("aria-description", p.title), p.dataset.i18nAttr = "title:canvas.resizeHelp;aria-description:canvas.resizeHelp", p.addEventListener("pointerdown", (f) => {
        f.stopPropagation(), Ac(f, r, "resize", d);
      }), a.append(p);
    }
    const c = document.createElement("button");
    c.type = "button", c.className = "rotation-handle", c.setAttribute("aria-label", u("canvas.rotateSelection")), c.dataset.i18nAttr = "aria-label:canvas.rotateSelection", c.innerHTML = '<i class="ph ph-arrow-clockwise" aria-hidden="true"></i>', c.addEventListener("pointerdown", (d) => {
      d.stopPropagation(), Ac(d, r, "rotate");
    }), a.append(c);
  } else
    a.classList.add("guarded"), a.title = r.map(({ layer: c }) => ns(c)).filter(Boolean).join("; ");
  j.overlay.append(a);
}
j.canvas.addEventListener("dblclick", (e) => {
  if (e.target !== j.canvas) return;
  const { clientX: t, clientY: n } = e;
  document.elementsFromPoint(t, n).find((o) => o.matches(".handle-box, .layer-hitbox"))?.dispatchEvent(new MouseEvent("dblclick", { cancelable: !0, clientX: t, clientY: n }));
});
let Ut = null, Xa = null;
const KN = {
  dimension: "canvas.invalidDimension",
  inset: "canvas.invalidInset",
  side: "canvas.emptySide"
}, Ja = {
  margins: { label: "canvas.margins", hint: "canvas.marginsHint", clear: "canvas.clearMargins" },
  bleed: { label: "canvas.bleed", hint: "canvas.bleedHint", clear: "canvas.clearBleed" }
};
function GN(e) {
  const t = at();
  if (!y.document || !t) return;
  let n = y.document.canvas, o = y.document.assets ?? [];
  const r = ue.active?.record.canvasDrafts;
  let s = IE(r?.get(t.document), n);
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
    ...Mr.map((T) => `<fieldset class="canvas-insets" id="canvas-${T}" aria-describedby="canvas-${T}-hint"><legend data-i18n="${Ja[T].label}"></legend><p id="canvas-${T}-hint" class="hint" data-i18n="${Ja[T].hint}"></p><div id="canvas-${T}-linked-mount"></div><div class="property-grid">${gn.map(($) => `<div class="field" id="canvas-${T}-${$}-mount"></div>`).join("")}</div><div id="canvas-${T}-clear-mount"></div></fieldset>`),
    '<p id="canvas-overtaken" class="hint" role="status" hidden></p>',
    '<p id="canvas-error" class="control-error" role="alert" hidden></p>',
    '<div class="canvas-actions"><div id="canvas-reset-mount"></div><div id="canvas-apply-mount"></div></div>'
  ].join("");
  for (const T of a.querySelectorAll(".canvas-insets [data-i18n]"))
    T.textContent = u(T.dataset.i18n);
  const i = (T) => a.querySelector(`#${T}`), c = (T) => {
    let $ = T();
    return Ce.push(() => $()), () => Pi(() => {
      $(), $ = T();
    });
  }, d = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map();
  let f = null, h = null;
  const m = (T, $) => {
    T.disabled = !$, $ ? T.removeAttribute("data-disabled") : T.setAttribute("data-disabled", "true");
  }, g = (T) => T === "width" ? u("canvas.widthPx") : T === "height" ? u("canvas.heightPx") : u(`canvas.side.${T.split(".")[1]}`);
  for (const T of Li) {
    const $ = `canvas-${T.replace(".", "-")}`;
    Ce.push($t(i(`${$}-mount`), {
      id: $,
      label: () => g(T),
      value: Xr(s, n, T),
      type: "number",
      step: "any",
      ...T.includes(".") ? {} : { min: 0 },
      onMount(H) {
        if (d.get(T) === H) return;
        const R = H;
        d.set(T, R), p.set(R, T), F();
      },
      onCommit: () => {
      }
    }));
  }
  const b = { margins: Ua(s, n, "margins"), bleed: Ua(s, n, "bleed") }, w = {}, x = Object.fromEntries(Mr.map((T) => [T, c(() => Bs(i(`canvas-${T}-linked-mount`), {
    id: `canvas-${T}-linked`,
    label: () => u("canvas.sidesLinked"),
    checked: b[T],
    onChange($) {
      if (b[T] = $, !$ || Ua(s, n, T)) return;
      const H = gn.filter((X) => !s.texts[`${T}.${X}`]?.bad), R = [w[T], ...H].find((X) => X && H.includes(X));
      if (!R) return;
      const B = Xr(s, n, `${T}.${R}`);
      for (const X of gn) C(`${T}.${X}`, B);
      q();
    }
  }))]));
  for (const T of Mr)
    Ce.push(ht(i(`canvas-${T}-clear-mount`), {
      id: `canvas-${T}-clear`,
      label: () => u(Ja[T].clear),
      variant: "subtle",
      onClick() {
        for (const $ of gn) C(`${T}.${$}`, "");
        q();
      }
    }));
  function C(T, $) {
    const H = d.get(T);
    H && (H.value = $), kp(s, n, T, $, !1);
  }
  let S = "#ffffff", k = !1;
  const N = () => {
    S = s.background?.color ?? n.background ?? "#ffffff", k = s.background?.transparent ?? n.background == null;
  };
  N();
  const A = c(() => ny(i("canvas-background-paint"), {
    id: "canvas-background",
    label: u("common.background"),
    value: S,
    disabled: !1,
    badText: s.badColor,
    onBadText(T) {
      T === void 0 ? delete s.badColor : s.badColor = T, F();
    },
    onCommit(T) {
      S = T, k && (k = !1, D()), nd(s, n, S, k), F();
    }
  })), D = c(() => Bs(i("canvas-transparent-mount"), {
    id: "canvas-transparent",
    label: () => u("canvas.transparentBackground"),
    checked: k,
    onChange(T) {
      k = T, T && s.badColor !== void 0 && (delete s.badColor, A()), nd(s, n, S, k), F();
    }
  }));
  let M = n.backgroundImage ?? null;
  const L = c(() => z1(i("canvas-background-image-mount"), {
    assets: o,
    value: M,
    onChange(T) {
      M = T, ye(T ? "set canvas background image" : "clear canvas background image", T ? { op: "updateCanvas", backgroundImage: T } : { op: "updateCanvas", clearBackgroundImage: !0 }, void 0, t);
    },
    onUpload(T) {
      const $ = M?.fit ?? "fill";
      er("upload canvas background image", async (H, R) => {
        const { asset: B, revision: X } = await Tb(H, R, T);
        return cr(H.project, tt(H), { op: "updateCanvas", backgroundImage: { asset: B.id, fit: $ } }, Ie(R), !1, X);
      }, t);
    }
  })), I = B1(i("canvas-size-anchor-grid"), s.anchor ?? "top-left", !0, (T) => {
    s.anchor = T, F();
  });
  Ce.push(I.destroy);
  const V = a.querySelector(".canvas-anchor-fieldset"), O = i("canvas-overtaken"), _ = i("canvas-error");
  Xa?.document === t.document && (_.textContent = Xa.message, _.hidden = !1), Xa = null, Ce.push(ht(i("canvas-reset-mount"), {
    id: "canvas-reset",
    type: "reset",
    label: () => u("canvas.reset"),
    title: () => u("canvas.resetHint"),
    disabled: !0,
    onMount: (T) => {
      h = T, F();
    },
    onClick: () => {
    }
  })), Ce.push(ht(i("canvas-apply-mount"), {
    id: "canvas-apply",
    type: "submit",
    label: () => u("canvas.applyChanges"),
    className: "primary",
    disabled: !0,
    onMount: (T) => {
      f = T, F();
    },
    onClick: () => {
    }
  }));
  function F() {
    if (!f || !h || d.size < Li.length) return;
    for (const [H, R] of d) {
      const B = NE(s, n, H);
      R.setCustomValidity(B ? u(KN[B]) : "");
    }
    a.querySelector("input[data-paint-solid]")?.setCustomValidity(s.badColor === void 0 ? "" : u("canvas.invalidColor")), V.disabled = !$i(s), I.setState(s.anchor ?? "top-left", !$i(s));
    const T = PE(s, n).map((H) => {
      if (H === "background") {
        const B = n.background ?? null, X = B === null ? u("canvas.transparentBackground") : typeof B == "string" ? B : u("paint.gradient");
        return `${u("common.background")}: ${X}`;
      }
      return `${H.includes(".") ? `${u(Ja[H.split(".")[0]].label)} ` : ""}${g(H)}: ${Yr(n, H) || "–"}`;
    }), $ = T.length ? u("canvas.overtaken", { fields: T.join(", ") }) : "";
    O.textContent !== $ && (O.textContent = $), O.hidden = !$, m(f, !Cc(s)), m(h, !Cc(s));
  }
  function q() {
    _.hidden = !0, _.textContent = "", F();
  }
  const z = (T) => {
    const $ = T.target, H = $ instanceof HTMLInputElement ? p.get($) : void 0;
    if (H && $ instanceof HTMLInputElement) {
      (T.type === "input" || !s.texts[H]?.bad) && kp(s, n, H, $.value, $.validity.badInput);
      const R = Mr.find((B) => H.startsWith(`${B}.`));
      if (R && T.type === "input" && (w[R] = H.split(".")[1]), R && b[R] && T.type === "input" && !$.validity.badInput)
        for (const B of gn) `${R}.${B}` !== H && C(`${R}.${B}`, $.value);
    }
    q();
  };
  a.addEventListener("input", z), a.addEventListener("change", z), a.addEventListener("reset", (T) => {
    T.preventDefault();
    const $ = s.badColor !== void 0;
    s = td(), _.hidden = !0, $ && A(), y.document?.id === t.document && E(y.document), d.get("width")?.focus();
  }), a.addEventListener("submit", (T) => {
    if (T.preventDefault(), F(), !f || f.disabled || !a.reportValidity()) return;
    const $ = TE(s, n);
    if ($) {
      _.textContent = u(
        $.axis === "width" ? "canvas.noSafeWidth" : "canvas.noSafeHeight",
        { total: ge($.total), size: ge($.size) }
      ), _.hidden = !1;
      return;
    }
    const H = s, R = Object.keys(H.texts).length > 0;
    s = td(), q(), P(), ye("update canvas", (B) => qv(H, B.canvas), (B) => {
      const Q = We(t) && Ut?.target.document === t.document;
      Q && Ut.keep(), r?.set(t.document, ME(H, r.get(t.document))), Q && (R && B instanceof Ne && Zo(B) && (Xa = { document: t.document, message: gs(B) }), Ut = null, st());
    }, t);
  });
  function P() {
    Cc(s) ? r?.delete(t.document) : r?.set(t.document, structuredClone(s));
  }
  function E(T) {
    const $ = { color: S, transparent: k }, H = n;
    n = T.canvas, Hv(s, n);
    for (const [B, X] of d) {
      const Q = Yr(n, B);
      !s.texts[B] && (X.value !== Q || X.validity.badInput) && (X.value = Q);
    }
    for (const B of Mr) {
      const X = Ua(s, n, B), Q = gn.some((re) => s.texts[`${B}.${re}`]);
      X === b[B] || X && (Q || JSON.stringify(H[B]) === JSON.stringify(n[B])) || (b[B] = X, x[B]());
    }
    N(), !Ic($.color, S) && !a.querySelector("[data-unapplied-paint]") && A(), $.transparent !== k && D();
    const R = n.backgroundImage ?? null;
    (!Ic(R, M) || !Ic(o, T.assets ?? [])) && (M = R, o = T.assets ?? [], L()), F();
  }
  Ut = { target: t, form: a, follow: E, keep: P }, F(), e.append(a);
}
function _r(e, t) {
  const n = hN(
    e,
    t,
    !["Clip and mirror", "Appearance", "Effects", "Presets", "Slots"].includes(t)
  );
  return Ky.push(n.destroy), n.body;
}
const Wy = [], Ce = [], Ky = [];
let bo = 0;
function Mc(e, t, n, o, r, s, a, i, c = !1) {
  Ce.push(ny(e, { id: t, label: n, value: o, disabled: r, onCommit: s, className: a, clear: i, compact: c }));
}
function Ic(e, t) {
  return JSON.stringify(e) === JSON.stringify(t);
}
function rh(e, t) {
  const n = ZC({ store: () => vo }, (o) => {
    ye("change font", { op: "update", id: e.id, fontFamily: o });
  });
  return Wy.push(n), n.setFamily(e.fontFamily), n.setDisabled(t), n;
}
let sh = "";
function YN(e) {
  const t = e.map((n) => n.id).join(",");
  t !== sh && e.length === 1 && e[0]?.type === "text" && ($o("properties"), window.matchMedia("(max-width: 720px)").matches && !Br() && $n(!0)), sh = t;
}
let Wi = !1;
const aa = gE(
  (e) => e instanceof Element && [j.inspector, j.advancedInspector].some((t) => t.contains(e)) ? e.closest("button, summary, label, input[type=checkbox], input[type=radio]") : null,
  () => {
    const e = vr(at());
    return e && y.document ? { basis: e, doc: Et(y.document) } : null;
  },
  () => {
    Wi && (Wi = !1, st());
  }
);
function XN(e, t) {
  const n = aa.clicking();
  if (!n || n.basis.target.project !== e.project || n.basis.target.document !== e.document) return vr(e);
  const o = { ...n.basis, seen: new Map(n.basis.seen) }, r = y.document && We(e) ? ia(Et(y.document)) : /* @__PURE__ */ new Map(), s = ia(n.doc);
  for (const a of t) {
    const { id: i, op: c, ...d } = a, [p, f] = [s.get(i ?? ""), r.get(i ?? "")];
    if (!(!p || !f))
      for (const [h, m] of Object.entries(d))
        m !== null && typeof m == "object" && JSON.stringify(p[h]) !== JSON.stringify(f[h]) && (o.broken = !0);
  }
  return o;
}
function ia(e) {
  return new Map(Le(Me(e)).map(({ layer: t }) => [t.id, t]));
}
let Ki = "", Gi = null;
const Yi = (e = y.document) => `${y.project}
${e?.id}
${y.selection.join()}`, Zu = "[data-inspector-field], [data-paint-solid]";
function Gy(e = y.document) {
  const t = document.activeElement;
  if (!(t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement) || !t.id || !y.selection.length || !t.matches(Zu) || Ki !== Yi(e) || ![j.inspector, j.advancedInspector, j.positionFields].some((r) => r.contains(t))) return null;
  const { value: n } = t, o = n !== "" && document.getSelection()?.toString() === n;
  return { field: t, typed: ot === t, all: o, start: t.selectionStart, end: t.selectionEnd };
}
function JN({ field: { id: e }, all: t, start: n, end: o }) {
  const r = document.getElementById(e);
  if (!(r instanceof HTMLInputElement || r instanceof HTMLTextAreaElement) || r.disabled) return;
  if (r.focus({ preventScroll: !0 }), t) return r.select();
  const { type: s } = r, a = r instanceof HTMLInputElement && s === "number";
  a && (r.type = "text"), r.setSelectionRange(n ?? r.value.length, o ?? r.value.length), a && (r.type = s);
}
function st(e = Gy()) {
  Gi = null;
  const t = e?.field;
  if (t && t === document.activeElement) {
    if (e.typed) {
      Gi = t, Wl(), j.positionFields.contains(t) || js(dt());
      return;
    }
    t.addEventListener("focusout", (n) => n.stopPropagation()), t.matches("[data-paint-solid]") && Dp(t.id);
  }
  ZN(), Dp(null), e && Ki === Yi() && JN(e);
}
document.addEventListener("focusout", (e) => {
  e.target === Gi && window.setTimeout(() => {
    Gi && st();
  }, 0);
});
function ZN() {
  const e = aa.held();
  if (e && We(e.basis.target)) {
    Wi = !0, Wl(), js(dt());
    return;
  }
  aa.drop(), Wi = !1, Pi(QN);
}
function QN() {
  (Ki !== Yi() || !Yt.size) && go.clear(), Ki = Yi(), Ut?.keep(), Ut = null;
  for (const I of Wy.splice(0)) I.destroy();
  for (const I of Ce.splice(0)) I();
  for (const I of Ky.splice(0)) I();
  Qc(j.inspector), Qc(j.advancedInspector), j.inspector.replaceChildren(), j.advancedInspector.replaceChildren();
  let e = j.advancedInspector;
  const t = (I) => (e = _r(j.advancedInspector, I), e), n = dt(), o = n.length === 1 ? n[0] ?? null : null;
  YN(n);
  const r = n.map((I) => I.id).join(",");
  if (r !== Kp && (uo.clear(), Kp = r), js(n), j.inspector.hidden = n.length === 0, Wl(), n.length === 0) {
    const I = document.createElement("p");
    if (I.className = "empty-panel-copy", I.dataset.i18n = y.document ? "editor.setCanvasHint" : "editor.openProjectHint", I.textContent = u(y.document ? "editor.setCanvasHint" : "editor.openProjectHint"), e.append(I), y.document) {
      const V = _r(j.advancedInspector, "Canvas");
      GN(V);
      const O = at();
      O && Ce.push(e1(_r(j.advancedInspector, "Guides"), (_) => {
        const F = Ay(_, O);
        return F && Kv(F);
      }, (_) => he(_, "error")));
    }
    return;
  }
  const s = n.some((I) => !yt(I));
  let a = 0;
  const i = (I, V, O, _ = s, F = "toolbar-action", q, z = !1) => {
    const P = document.createElement("span");
    return P.className = "inspector-button-host", P.style.display = "contents", Ce.push(ht(P, {
      id: `inspector-action-${++a}`,
      label: () => u(I),
      icon: V,
      className: F,
      iconOnly: z,
      tooltip: !0,
      disabled: _,
      onMount(E) {
        q?.(E);
      },
      onClick: O
    })), P;
  };
  if (o?.type === "text") {
    const I = document.createElement("label");
    I.className = "toolbar-field toolbar-font", I.append(Wp("editor.fontFamily")), I.firstElementChild?.classList.add("sr-only");
    const V = rh(o, s);
    I.append(V.root), j.inspector.append(I);
    const O = document.createElement("span");
    O.className = "toolbar-field toolbar-number", Ce.push($t(O, {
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
        ye("change font size", {
          op: "update",
          id: o.id,
          fontSize: Number(q)
        });
      }
    })), j.inspector.append(O);
    const _ = document.createElement("div");
    _.className = "toolbar-paint", Mc(
      _,
      "text-color",
      u("editor.textColour"),
      o.color ?? "#000000",
      s,
      (q) => {
        ye("change colour", { op: "update", id: o.id, color: q });
      },
      "toolbar-colour",
      void 0,
      !0
    ), j.inspector.append(_);
    for (const [q, z] of [
      ["left", "ph-text-align-left"],
      ["center", "ph-text-align-center"],
      ["right", "ph-text-align-right"],
      ["justify", "ph-text-align-justify"]
    ]) {
      const P = {
        left: "editor.alignLeft",
        center: "editor.alignCenter",
        right: "editor.alignRight",
        justify: "editor.alignJustify"
      }[q], E = i(P, z, () => {
        ye(`align text ${q}`, { op: "update", id: o.id, align: q });
      }, s, "icon-button toolbar-icon", (T) => {
        const $ = (o.align ?? "left") === q;
        T.dataset.textAlign = q, T.classList.toggle("selected", $), T.setAttribute("aria-pressed", String($));
      }, !0);
      j.inspector.append(E);
    }
    const F = document.createElement("span");
    F.className = "toolbar-divider", j.inspector.append(F);
  } else {
    const I = document.createElement("span");
    I.className = "selection-label", n.length === 1 ? I.textContent = o?.type ?? u("editor.layerGeneric") : (I.dataset.i18nCount = "editor.layerCount", I.dataset.count = String(n.length), I.textContent = Ge("editor.layerCount", n.length)), j.inspector.append(I);
  }
  const c = n.map((I) => I.id);
  if (j.inspector.append(
    i("editor.centreHorizontally", "ph-align-center-horizontal", () => {
      ye("centre horizontally", { op: "centerOnCanvas", ids: c, axis: "horizontal" });
    }, s, "toolbar-action toolbar-compact"),
    i("editor.centreVertically", "ph-align-center-vertical", () => {
      ye("centre vertically", { op: "centerOnCanvas", ids: c, axis: "vertical" });
    }, s, "toolbar-action toolbar-compact"),
    i("position.title", "ph-bounding-box", () => oo(), !1, "toolbar-action position-button")
  ), c.length > 1) {
    const I = i("layers.groupButton", "ph-stack", () => {
      ye("group", { op: "group", ids: c });
    });
    I.toggleAttribute("data-once", !0), j.inspector.append(I);
  }
  if (j.inspector.append(i("editor.duplicate", "ph-copy", () => {
    an("duplicate", c.map((I) => ({ op: "duplicate", id: I })));
  })), !o) {
    const I = document.createElement("p");
    I.className = "empty-panel-copy";
    const V = n.filter((_) => _.type === "text"), O = V.length > 1 && new Set(V.map((_) => _.fontFamily)).size > 1;
    I.dataset.i18n = O ? "properties.mixedFonts" : "editor.selectionCountHint", I.textContent = O ? u("properties.mixedFonts") : u("editor.selectionCountHint", { count: n.length }), e.append(I);
    return;
  }
  const d = ns(o);
  if (d) {
    const I = document.createElement("p");
    I.className = "guarded-note", I.textContent = d, e.append(I);
  }
  const p = (I, V, O, _ = "number", F, q, z = !1) => {
    const P = document.createElement("div");
    P.className = "field", Ce.push($t(P, {
      id: q ?? `field-${I.replaceAll(".", "-")}`,
      label: () => u(I),
      value: V,
      type: _,
      className: q,
      disabled: d !== null || z,
      list: F,
      scrub: I === "properties.fontSize" ? { min: 1 } : I === "properties.cornerRadius" || I === "properties.clipRadius" ? { min: 0 } : void 0,
      onCommit(E) {
        const T = O(E);
        T && ye(`change ${u(I)}`, T);
      }
    })), e.append(P);
  }, f = (I, V, O, _, F, q = !1) => {
    const z = document.createElement("div");
    z.className = "field", Ce.push($t(z, {
      id: V,
      label: () => u(I),
      value: O,
      className: V,
      disabled: d !== null || q,
      options: _,
      onCommit: F
    })), e.append(z);
  }, h = (I, V, O, _, F) => {
    const q = document.createElement("div");
    q.className = "field paint-field", Mc(
      q,
      V,
      u(I),
      O,
      d !== null,
      (z) => {
        const P = _(z);
        P && ye(`change ${u(I)}`, P);
      },
      V,
      F ? {
        label: u("canvas.none"),
        className: F.className,
        title: u("canvas.removeColor", { label: u(I).toLowerCase() }),
        disabled: F.disabled,
        onClear: F.onClear
      } : void 0
    ), e.append(q);
  };
  if (o.type === "text") {
    e = t("Typography");
    const I = document.createElement("span");
    I.style.display = "contents", Ce.push(ht(I, {
      id: "edit-layer-text",
      label: () => u("canvas.editText"),
      icon: "ph-pencil-simple",
      className: "wide-action edit-text-button",
      disabled: d !== null,
      onClick: () => sr(o.id)
    })), e.append(I);
    const V = vo.families.includes(o.fontFamily), O = document.createElement("div");
    O.className = "current-font-summary";
    const _ = document.createElement("strong");
    _.className = "current-font-family", _.textContent = o.fontFamily;
    const F = document.createElement("span");
    if (F.className = "current-font-face", F.textContent = `${o.fontWeight ?? 400} · ${o.fontStyle ?? "normal"} · ${o.fontSize} px`, O.append(_, F), V) {
      const R = document.createElement("span");
      R.className = "current-font-specimen";
      const B = vo.faces.find(
        (X) => X.family === o.fontFamily && X.weight === (o.fontWeight ?? 400) && X.style === (o.fontStyle ?? "normal")
      );
      if (B)
        Pv(R, B);
      else {
        const X = document.createElement("span");
        X.className = "font-specimen-status", X.textContent = u("fonts.previewUnavailable"), R.append(X);
      }
      O.append(R);
    } else {
      const R = document.createElement("p");
      R.className = "current-font-status", R.dataset.i18n = "properties.fontMissing", R.textContent = u("properties.fontMissing");
      const B = document.createElement("span");
      B.style.display = "contents", Ce.push(ht(B, {
        id: "install-fonts",
        label: () => u("fonts.installFonts"),
        className: "small",
        onClick: () => {
          Ve("fonts", () => ar(!0), "read");
        }
      })), O.append(R, B);
    }
    e.append(O);
    const q = document.createElement("label");
    q.className = "field", q.append(Wp("properties.font"));
    const z = rh(o, d !== null);
    q.append(z.root), e.append(q), p("properties.fontSize", String(o.fontSize), (R) => ({ op: "update", id: o.id, fontSize: Number(R) })), p("properties.lineHeight", String(o.lineHeight ?? 1.2), (R) => ({ op: "update", id: o.id, lineHeight: Number(R) })), p("properties.paragraphSpacing", String(o.paragraphSpacing ?? 0), (R) => ({ op: "update", id: o.id, paragraphSpacing: Number(R) }));
    const P = Tv(o.fontFamily, vo.faces);
    if (P.length) {
      const R = o.fontWeight ?? 400, B = o.fontStyle ?? "normal", X = [.../* @__PURE__ */ new Set([
        ...P.filter((Q) => Q.style === B).map((Q) => Q.weight),
        R
      ])].sort((Q, re) => Q - re);
      f(
        "properties.weight",
        "font-weight",
        String(R),
        X.map((Q) => ({ value: String(Q), label: String(Q) })),
        (Q) => {
          ye("change Weight", { op: "update", id: o.id, fontWeight: Number(Q) });
        }
      );
    } else
      p("properties.weight", String(o.fontWeight ?? 400), (R) => ({ op: "update", id: o.id, fontWeight: Number(R) }));
    p("properties.letterSpacing", String(o.letterSpacing ?? 0), (R) => ({ op: "update", id: o.id, letterSpacing: Number(R) }));
    const E = o.fontStyle ?? "normal", T = o.fontWeight ?? 400, $ = P.filter((R) => R.weight === T).map((R) => R.style === "oblique" ? "italic" : R.style), H = P.length ? [.../* @__PURE__ */ new Set([...$, E])] : [E];
    if (f(
      "properties.style",
      "font-style",
      o.fontStyle ?? "normal",
      H.map((R) => ({ value: R, label: R })),
      (R) => {
        ye("change font style", { op: "update", id: o.id, fontStyle: R });
      }
    ), f(
      "properties.verticalAlign",
      "vertical-align",
      o.verticalAlign ?? "top",
      ["top", "middle", "bottom"].map((R) => ({ value: R, label: R })),
      (R) => {
        ye("change vertical align", { op: "update", id: o.id, verticalAlign: R });
      }
    ), h(
      "properties.colour",
      "text-fill",
      o.color ?? "#000000",
      (R) => ({ op: "update", id: o.id, color: R })
    ), h(
      "properties.strokeColour",
      "text-stroke",
      o.stroke?.color ?? "#000000",
      (R) => zo(`change ${u("properties.strokeColour")}`, o.id, (B) => ({ stroke: { width: 1, ...Nr(B), color: R } })),
      { className: "text-stroke-none", disabled: !o.stroke, onClear: () => {
        ye("clear text stroke", { op: "update", id: o.id, stroke: null });
      } }
    ), p("properties.strokeWidth", String(o.stroke?.width ?? 1), (R) => zo(`change ${u("properties.strokeWidth")}`, o.id, (B) => ({ stroke: { color: "#000000", ...Nr(B), width: Number(R) } }))), y.project && y.document) {
      const R = lh(y.project, y.document, o), B = document.createElement("div");
      e.append(B), Ce.push($1(B, {
        capture: R,
        layer: o,
        drafts: Zr,
        disabled: d !== null,
        fonts: { store: () => vo },
        submit: uP,
        reload: async () => {
          const X = await It.outcome("reload runs", async () => {
            if (y.project !== R.project || y.document?.id !== R.document) throw new Error(u("runs.notSent"));
            const Q = await ha(R.project, tt(R));
            if (y.project !== R.project || y.document?.id !== R.document) throw new Error(u("runs.notSent"));
            const re = Le(Me(Q)).find((ce) => ce.layer.id === R.layer)?.layer;
            if (!re || re.type !== "text") throw new Error(u("runs.notSent"));
            Zr.set(Hl(R), ry(lh(R.project, Q, re))), mr(Q);
          }, { reads: !0 });
          return X.status === "refused" ? String(X.error) : null;
        }
      }));
    }
  }
  t("Transform");
  const m = document.createElement("div");
  m.className = "property-grid";
  const g = (I, V, O) => {
    const _ = `transform-${I.split(".").at(-1)}`, F = document.createElement("div");
    F.className = "field", Ce.push($t(F, {
      id: _,
      label: () => u(I),
      value: V,
      type: "number",
      scrub: I === "properties.opacity" ? { min: 0, max: 1, step: 0.01 } : I === "properties.width" || I === "properties.height" ? { min: 1 } : {},
      className: _,
      disabled: d !== null,
      onCommit(q) {
        const z = O(q);
        z && ye(`change ${u(I)}`, z);
      }
    })), m.append(F);
  }, b = o.transform;
  if (g("properties.x", String(b.x), (I) => ah(o, { x: Number(I) })), g("properties.y", String(b.y), (I) => ah(o, { y: Number(I) })), g("properties.width", String(b.width), (I) => ih(o, { width: Number(I) })), g("properties.height", String(b.height), (I) => ih(o, { height: Number(I) })), g("properties.rotation", String(b.rotation ?? 0), (I) => ({ op: "rotate", id: o.id, degrees: Number(I) })), g("properties.opacity", String(o.opacity ?? 1), (I) => ({ op: "update", id: o.id, opacity: Number(I) })), e.append(m), (o.type === "image" || o.type === "svg") && (e = t("Media"), f(
    "properties.fit",
    "layer-fit",
    o.fit ?? "fill",
    wx.map((I) => ({ value: I, label: I })),
    (I) => {
      ye("change fit", { op: "update", id: o.id, fit: I });
    }
  ), o.type === "image")) {
    const I = Up(o), V = jN(o), O = V?.width ?? null, _ = V?.height ?? null, F = typeof O == "number" && O > 0 && typeof _ == "number" && _ > 0, q = document.createElement("p");
    q.className = "hint";
    const z = F ? "canvas.cropAvailableHint" : "canvas.cropUnavailableHint";
    q.dataset.i18n = z, q.textContent = u(z), e.append(q);
    const P = I ?? { x: 0, y: 0, width: O ?? 0, height: _ ?? 0 }, E = (R, B, X, Q) => {
      p(R, String(X), (re) => Q(Number(re)), "number", void 0, B, !F);
    }, T = (R) => (B) => {
      !Number.isFinite(B) || (R === "width" || R === "height") && B <= 0 || ye(`change ${u("canvas.cropX")}`, (X) => {
        const Q = ia(X).get(o.id);
        if (Q?.type !== "image") return null;
        const re = { ...P, ...Up(Q) ?? {}, [R]: B };
        return re.width > 0 && re.height > 0 ? { op: "update", id: o.id, crop: re } : null;
      });
    };
    E("canvas.cropX", "crop-x", P.x, T("x")), E("canvas.cropY", "crop-y", P.y, T("y")), E("canvas.cropWidth", "crop-width", P.width, T("width")), E("canvas.cropHeight", "crop-height", P.height, T("height"));
    const $ = document.createElement("div");
    $.className = "field";
    const H = document.createElement("span");
    H.style.display = "contents", Ce.push(ht(H, {
      id: "clear-image-crop",
      label: () => u("canvas.clearCrop"),
      title: () => u("canvas.wholeImage"),
      className: "small crop-clear",
      disabled: d !== null || I === null,
      onClick: () => {
        ye("clear crop", { op: "update", id: o.id, crop: null });
      }
    })), $.append(H), e.append($);
  }
  const w = nx(o);
  if (w) {
    e = t("Generated");
    const I = document.createElement("p");
    if (I.className = "hint", I.dataset.i18n = "generated.inspectorHint", I.textContent = u("generated.inspectorHint"), e.append(I), w.kind === "chart") {
      const _ = typeof w.spec.type == "string" ? w.spec.type : "bar";
      f(
        "generated.chartType",
        "generated-layer-chart-type",
        _,
        Mh.map((F) => ({ value: F, label: u(zv[F]) })),
        (F) => {
          F !== _ && er(
            "change chart type",
            (q, z) => Pf(
              q.project,
              tt(q),
              o.id,
              { chartType: F },
              Ie(z),
              gt(z)
            ),
            void 0,
            (q) => he(u("generated.regeneratedVersion", { version: q.version }))
          );
        }
      );
    }
    const V = document.createElement("div");
    V.className = "field";
    const O = document.createElement("span");
    O.style.display = "contents", Ce.push(ht(O, {
      id: "generated-layer-replace-spec",
      label: () => u("generated.replaceSpec"),
      title: () => u("generated.replaceSpecTitle"),
      className: "small",
      disabled: d !== null,
      onClick: () => {
        const _ = at(), F = eo("dialog", [o.id]);
        !_ || !F || gy.replace(w.kind, w.spec, (q) => "spec" in q ? Mb(
          "replace generated spec",
          _,
          F,
          (z, P) => Pf(
            z.project,
            tt(z),
            o.id,
            { spec: q.spec },
            Ie(P),
            gt(P)
          ),
          (z) => he(u("generated.regeneratedVersion", { version: z.version }))
        ) : Promise.resolve());
      }
    })), V.append(O), e.append(V);
  }
  if (o.type === "shape") {
    e = t("Shape");
    const I = _d(o), V = o.stroke?.color ?? py, O = o.stroke?.width ?? hy, _ = (R, B, X, Q, re, ce) => {
      const fe = document.createElement("div");
      fe.className = "field shape-field";
      const Ee = document.createElement("span");
      Ee.dataset.i18n = R, Ee.textContent = u(R);
      const oe = document.createElement("span");
      oe.className = "shape-paint", Mc(
        oe,
        B,
        u(R),
        X,
        d !== null,
        (G) => {
          const ie = re(G);
          ie && ye(`change ${u(R)}`, ie);
        },
        B,
        {
          label: u("canvas.none"),
          className: `small ${B}-none`,
          title: u("canvas.removeColor", { label: u(R).toLowerCase() }),
          disabled: !Q,
          onClear: () => {
            ye(`clear ${u(R)}`, ce());
          }
        }
      ), Q || (oe.title = u("canvas.noColor", { label: u(R).toLowerCase() })), fe.append(Ee, oe), e.append(fe);
    };
    _(
      "properties.fill",
      "shape-fill",
      o.fill ?? _u,
      !!o.fill,
      (R) => ({ op: "update", id: o.id, fill: R }),
      () => ({ op: "update", id: o.id, fill: null })
    ), _(
      "properties.stroke",
      "shape-stroke",
      V,
      !!o.stroke,
      (R) => zo(`change ${u("properties.stroke")}`, o.id, (B) => ({ stroke: { width: O, ...Nr(B), color: R } })),
      () => ({ op: "update", id: o.id, stroke: null })
    ), p(
      "properties.strokeWidth",
      String(O),
      (R) => zo(`change ${u("properties.strokeWidth")}`, o.id, (B) => ({ stroke: { color: V, ...Nr(B), width: Number(R) } })),
      "number",
      void 0,
      "shape-stroke-width"
    ), I === "rect" && p(
      "properties.cornerRadius",
      String(ox(o)),
      (R) => ({ op: "update", id: o.id, cornerRadius: Number(R) }),
      "number",
      void 0,
      "shape-corner-radius"
    );
    const F = (R, B) => {
      const X = uo.get(B);
      if (!X) return;
      const Q = document.createElement("span");
      Q.className = `control-error ${B}-note`, Q.textContent = X, R.append(Q);
    }, q = (R) => (B) => {
      uo.set(
        R,
        B instanceof Ne ? gs(B) : String(B)
      ), st();
    }, z = document.createElement("div");
    z.className = "field shape-field shape-path";
    const P = o.shape, E = I === "path" && typeof P.d == "string" ? P.d : "";
    Ce.push($t(z, {
      id: "shape-path-d",
      label: () => u("canvas.pathData"),
      type: "textarea",
      value: E,
      className: "shape-path-d",
      rows: 3,
      maxLength: 2048,
      disabled: d !== null,
      onCommit: (R) => {
        const B = R.trim();
        B && (uo.delete("path-d"), ye("set path data", {
          op: "update",
          id: o.id,
          shape: { kind: "path", d: B }
        }, q("path-d")));
      }
    })), F(z, "path-d"), e.append(z);
    const T = document.createElement("div");
    T.className = "field shape-field shape-dash-row";
    const $ = (o.stroke?.dashArray ?? []).join(", ");
    Ce.push($t(T, {
      id: "shape-dash",
      label: () => u("canvas.dashPattern"),
      type: "text",
      value: $,
      className: "shape-dash",
      placeholder: u("canvas.dashExample"),
      disabled: d !== null,
      onCommit: (R) => {
        const B = R.trim();
        uo.delete("dash");
        const X = B ? B.split(",").map((Q) => Number(Q.trim())) : [];
        if (X.some((Q) => !Number.isFinite(Q) || Q <= 0)) {
          uo.set("dash", u("canvas.dashPositiveError")), st();
          return;
        }
        if (X.length > Nf) {
          uo.set("dash", u("canvas.dashMaxError", { count: Nf })), st();
          return;
        }
        zo("change dash pattern", o.id, (Q) => ({
          stroke: { color: V, width: O, ...Nr(Q), dashArray: X.length ? X : null }
        }), q("dash"));
      }
    })), F(T, "dash"), e.append(T);
    const H = (R, B, X, Q) => {
      const re = o.stroke?.[X], ce = typeof re == "string" ? re : null, fe = ce && !Q.includes(ce) ? [...Q, ce] : [...Q];
      f(R, B, ce ?? Q[0] ?? "", fe.map((Ee) => ({ value: Ee, label: Ee })), (Ee) => {
        zo(`change ${u(R).toLowerCase()}`, o.id, (oe) => ({
          stroke: { color: V, width: O, ...Nr(oe), [X]: Ee }
        }));
      });
    };
    if (H("properties.lineCap", "shape-stroke-cap", "lineCap", ["butt", "round", "square"]), H("properties.lineJoin", "shape-stroke-join", "lineJoin", ["miter", "round", "bevel"]), I === "line") {
      const R = (B, X, Q) => {
        const re = P[Q], ce = typeof re == "string" && re !== "none" && !["arrow", "circle"].includes(re) ? ["none", "arrow", "circle", re] : ["none", "arrow", "circle"];
        f(
          B,
          X,
          typeof re == "string" ? re : "none",
          ce.map((fe) => ({ value: fe, label: fe })),
          (fe) => {
            ye(`change ${u(B).toLowerCase()}`, {
              op: "update",
              id: o.id,
              [Q]: fe
            });
          }
        );
      };
      R("properties.markerStart", "shape-marker-start", "markerStart"), R("properties.markerEnd", "shape-marker-end", "markerEnd");
    }
  }
  e = t("Clip and mirror");
  const x = SN(o), C = [...xN];
  x && !C.includes(x) && C.push(x), f("properties.clip", "clip-shape", x ?? "none", ["none", ...C].map((I) => ({ value: I, label: I })), (I) => {
    if (I === (x ?? "none")) return;
    const V = I === "none" ? null : I === "rect" ? { shape: "rect", cornerRadius: qp(o) } : { shape: I };
    ye("change clip", { op: "update", id: o.id, clip: V });
  }), x === "rect" && p(
    "properties.clipRadius",
    String(qp(o)),
    (I) => ({
      op: "update",
      id: o.id,
      clip: { shape: "rect", cornerRadius: Number(I) }
    }),
    "number",
    void 0,
    "clip-radius"
  );
  const S = document.createElement("div");
  S.className = "property-flags";
  const k = (I, V, O, _) => {
    const F = document.createElement("div");
    F.className = "field checkbox", Ce.push(Bs(F, {
      id: V,
      label: () => u(I),
      checked: _,
      disabled: d !== null,
      className: V,
      onChange: (q) => {
        ye(u(I).toLowerCase(), { op: "update", id: o.id, [O]: q });
      }
    })), S.append(F);
  };
  k("properties.flipHorizontal", "flip-horizontal", "flipHorizontal", o.transform.flipHorizontal ?? !1), k("properties.flipVertical", "flip-vertical", "flipVertical", o.transform.flipVertical ?? !1), e.append(S), e = t("Appearance");
  const N = o.blendMode ?? "normal", A = (I) => {
    ye("change blend mode", { op: "update", id: o.id, blendMode: I });
  };
  f(
    "properties.blendMode",
    "blend-mode",
    N,
    Lh.map((I) => ({ value: I, label: () => u(`blend.${I}`) })),
    A
  ), Ce.push(sy(e, {
    kind: "blend",
    current: N,
    disabled: d !== null,
    choose: A
  })), eP(j.advancedInspector, o, d !== null), tP(j.advancedInspector, o, d !== null), nP(j.advancedInspector, o);
  const D = document.createElement("div");
  D.className = "property-flags";
  const M = document.createElement("div");
  M.className = "field checkbox", Ce.push(Bs(M, {
    id: "layer-visible",
    label: () => u("properties.visible"),
    checked: o.visible ?? !0,
    disabled: d !== null,
    onChange: (I) => {
      ye("show/hide", { op: "setVisible", id: o.id, visible: I });
    }
  }));
  const L = document.createElement("div");
  L.className = "field checkbox", Ce.push(Bs(L, {
    id: "layer-locked",
    label: () => u("properties.locked"),
    checked: o.locked ?? !1,
    disabled: ns(o, !0) !== null,
    onChange: (I) => {
      ye(I ? "lock layer" : "unlock layer", { op: "setLocked", id: o.id, locked: I });
    }
  })), D.append(M, L), e.append(D);
}
function Rc(e) {
  const t = _s.find((n) => n === e);
  return t ? u(`effects.${t}`) : e.replace(/([A-Z])/g, " $1").replace(/^./, (n) => n.toUpperCase());
}
function Nr(e) {
  return "stroke" in e && e.stroke ? { ...e.stroke } : {};
}
function zo(e, t, n, o) {
  ye(e, (r) => {
    const s = ia(r).get(t);
    return s ? { op: "update", id: t, ...n(s) } : null;
  }, o);
}
function eP(e, t, n) {
  const o = t.effects ?? [], r = _r(e, "Effects"), s = (f) => {
    zo("effects", t.id, (h) => {
      const m = h.effects ?? [];
      if (m.map(({ type: g }) => g).join() !== o.map(({ type: g }) => g).join()) throw new Ne("versionConflict", "edit not made", null);
      return { effects: f(m) };
    });
  };
  for (const [f, h] of o.entries()) {
    const m = document.createElement("div");
    m.className = "effect-row", m.dataset.effect = h.type;
    const g = document.createElement("span");
    g.className = "effect-name", g.textContent = Rc(h.type), _s.some((S) => S === h.type) && (g.dataset.i18n = `effects.${h.type}`), m.append(g);
    const b = cx(h);
    b.length > 1 && m.classList.add("multi");
    const w = (S) => {
      const k = document.createElement("span");
      k.className = "effect-input-host";
      const N = `effect-${t.id}-${f}-${S.name}`;
      return Ce.push($t(k, {
        id: N,
        label: () => `${Rc(h.type)} ${S.name === "degrees" ? u("effects.degrees") : h.type === "invert" && S.name === "amount" ? u("effects.amount") : S.name}`,
        value: String(S.value),
        type: S.kind === "color" ? "text" : "number",
        step: S.kind === "number" ? S.name === "degrees" ? "1" : "0.05" : void 0,
        disabled: n,
        onMount: (A) => {
          A.dataset.field = S.name;
        },
        onCommit: (A) => {
          const D = S.kind === "color" ? A.trim() : Number(A);
          typeof D == "number" && !Number.isFinite(D) || s((M) => M.map((L, I) => I === f ? { ...L, [S.name]: D } : L));
        }
      })), k;
    };
    if (b.length === 1 && b[0])
      m.append(w(b[0]));
    else if (b.length > 1) {
      const S = document.createElement("span");
      S.className = "effect-fields";
      for (const k of b) {
        const N = document.createElement("label");
        N.className = "effect-field";
        const A = document.createElement("span");
        A.textContent = k.name, N.append(A, w(k)), S.append(N);
      }
      m.append(S);
    }
    const x = (S) => {
      s((k) => {
        const N = [...k], A = N[f], D = N[S];
        return !A || !D || (N[f] = D, N[S] = A), N;
      });
    }, C = (S, k, N, A, D) => {
      const M = document.createElement("span");
      return M.style.display = "contents", Ce.push(ht(M, {
        id: `effect-action-${t.id}-${f}-${S}`,
        className: S,
        label: k,
        title: k,
        icon: N,
        disabled: A,
        onClick: D
      })), M;
    };
    m.append(
      C("small effect-up", u("effects.moveUp", { effect: h.type }), "ph-arrow-up", n || f === 0, () => x(f - 1)),
      C("small effect-down", u("effects.moveDown", { effect: h.type }), "ph-arrow-down", n || f === o.length - 1, () => x(f + 1)),
      C("small effect-remove", u("effects.remove"), "ph-trash", n, () => s((S) => S.filter((k, N) => N !== f)))
    ), r.append(m);
  }
  const a = document.createElement("div");
  a.className = "effect-add-row";
  const i = (f) => s((h) => [...h, xx(f)]);
  let c = _s[0] ?? "brightness";
  const d = document.createElement("span");
  Ce.push($t(d, {
    id: `effect-chooser-${t.id}`,
    label: () => u("effects.choose"),
    value: c,
    className: "effect-chooser",
    disabled: n,
    options: _s.map((f) => ({ value: f, label: () => Rc(f) })),
    onCommit: (f) => {
      c = f;
    }
  }));
  const p = document.createElement("span");
  p.style.display = "contents", Ce.push(ht(p, {
    id: `effect-add-${t.id}`,
    className: "effect-add",
    icon: "ph-plus",
    label: () => u("effects.add"),
    disabled: n,
    onClick: () => {
      const f = j.advancedInspector.querySelector(".effect-chooser");
      f && (c = f.value), i(c);
    }
  })), a.append(d, p), r.append(a), Ce.push(sy(r, { kind: "effects", disabled: n, choose: i }));
}
function tP(e, t, n) {
  const o = _r(e, "Presets");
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
    d.style.display = "contents", Ce.push(ht(d, {
      id: `preset-apply-${++bo}`,
      label: () => u("common.apply"),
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
    const p = document.createElement("span");
    p.style.display = "contents", Ce.push(ht(p, {
      id: `preset-remove-${++bo}`,
      label: () => u("common.delete"),
      className: "small",
      onClick: () => {
        ye(`delete ${a.name}`, {
          op: "deletePreset",
          name: a.name
        });
      }
    })), i.append(p), o.append(i);
  }
  const r = document.createElement("div");
  r.className = "inspector-add-row";
  const s = document.createElement("span");
  s.style.display = "contents", Ce.push(ht(s, {
    id: `preset-save-${++bo}`,
    label: () => u("presets.saveStyle"),
    onClick: () => {
      const a = eo("dialog", [t.id]);
      ka("presets.saveTitle", "presets.name", "presets.saveButton", (i) => {
        to(a, () => {
          ye(`define ${i}`, {
            op: "definePreset",
            preset: { name: i, properties: Vx(t) }
          });
        });
      });
    }
  })), r.append(s), o.append(r);
}
function nP(e, t) {
  const n = _r(e, "Slots");
  for (const i of y.slots) {
    const c = document.createElement("div");
    c.className = "slot-row";
    const d = document.createElement("span");
    d.className = "effect-name", d.textContent = `${i.name}${i.required ? " *" : ""}`, d.title = i.description ?? `${i.kind ?? "text"} → ${i.layer}`, i.layer === t.id && d.classList.add("slot-on-this-layer"), c.append(d);
    const p = document.createElement("span");
    p.style.display = "contents", Ce.push(ht(p, {
      id: `slot-edit-${++bo}`,
      label: () => u("common.edit"),
      className: "small slot-edit",
      title: () => u("slots.editHint", { name: i.name }),
      onMount(h) {
        h.dataset.slot = i.name, h.dataset.slotName = i.name;
      },
      onClick: () => oP(c, i)
    })), c.append(p);
    const f = document.createElement("span");
    f.style.display = "contents", Ce.push(ht(f, {
      id: `slot-remove-${++bo}`,
      label: () => u("common.remove"),
      className: "small",
      onClick: () => {
        ye(`remove slot ${i.name}`, {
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
    id: `slot-kind-${++bo}`,
    label: () => u("slots.kind"),
    value: r,
    className: "slot-kind-select",
    options: ["text", "image", "color"].map((i) => ({ value: i, label: i })),
    onCommit: (i) => {
      r = i;
    }
  }));
  const a = document.createElement("span");
  a.style.display = "contents", Ce.push(ht(a, {
    id: `slot-offer-${++bo}`,
    label: () => u("slots.offer"),
    onClick: () => {
      const i = eo("dialog", [t.id]), c = r;
      ka("slots.createTitle", "slots.name", "slots.createButton", (d) => {
        to(i, () => {
          ye(`offer ${d}`, {
            op: "defineSlot",
            slot: { name: d, layer: t.id, kind: c }
          });
        });
      });
    }
  })), o.append(s, a), n.append(o);
}
function oP(e, t) {
  e.replaceChildren();
  const n = document.createElement("span"), o = document.createElement("span"), r = document.createElement("span"), s = document.createElement("span"), a = document.createElement("span");
  for (const d of [n, o, r, s, a]) d.style.display = "contents";
  e.append(n, o, r, s, a);
  const i = ++bo;
  Ce.push($t(n, {
    id: `slot-edit-name-${i}`,
    label: () => u("slots.name"),
    value: t.name,
    className: "slot-edit-name",
    onCommit: () => {
    }
  })), Ce.push($t(o, {
    id: `slot-edit-kind-${i}`,
    label: () => u("slots.kind"),
    value: t.kind ?? "text",
    className: "slot-edit-kind",
    options: ["text", "image", "color"].map((d) => ({ value: d, label: d })),
    onCommit: () => {
    }
  })), Ce.push($t(r, {
    id: `slot-edit-layer-${i}`,
    label: () => u("slots.layerId"),
    title: () => u("slots.layerIdHint"),
    value: t.layer,
    className: "slot-edit-layer",
    onCommit: () => {
    }
  }));
  const c = (d) => {
    if (!d) {
      st();
      return;
    }
    const p = e.querySelector(".slot-edit-name")?.value.trim() ?? "";
    p && ye(`update slot ${t.name}`, {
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
  };
  Ce.push(ht(s, {
    id: `slot-edit-save-${i}`,
    label: () => u("common.save"),
    className: "small slot-edit-save",
    onClick: () => c(!0)
  })), Ce.push(ht(a, {
    id: `slot-edit-cancel-${i}`,
    label: () => u("common.cancel"),
    className: "small",
    onClick: () => c(!1)
  })), e.addEventListener("keydown", (d) => {
    d.key === "Enter" && (d.preventDefault(), c(!0)), d.key === "Escape" && (d.preventDefault(), d.stopPropagation(), c(!1));
  }), e.querySelector(".slot-edit-name")?.focus();
}
let xd = 0;
async function rP() {
  if (!y.project) return;
  const e = ++xd, t = await sx(y.project);
  e === xd && (bn = t, yr(), At(), _i());
}
function Yy(e) {
  return y.document ? ia(y.document).get(e.id) ?? e : e;
}
function ah(e, t) {
  const { x: n, y: o } = Yy(e).transform, r = (t.x ?? n) - n, s = (t.y ?? o) - o;
  return r === 0 && s === 0 ? null : { op: "move", id: e.id, dx: r, dy: s };
}
function ih(e, t) {
  const n = Yy(e).transform, { width: o, height: r } = { width: n.width, height: n.height, ...t };
  return o === n.width && r === n.height ? null : { op: "resize", id: e.id, width: o, height: r };
}
function sP(e) {
  if (!("id" in e) || e.op !== "update") return null;
  const t = e.id;
  if (typeof t != "string") return null;
  const n = Object.keys(e).filter((o) => o !== "op" && o !== "id" && o !== "expectedVersion").sort();
  return n.length > 0 ? `update:${t}:${n.join(",")}` : null;
}
const Yt = /* @__PURE__ */ new Set(), sn = /* @__PURE__ */ new Set(), gi = /* @__PURE__ */ new WeakMap();
function Et(e) {
  let t = gi.get(e);
  return t || (t = structuredClone(e), _h(t, gt(e)), gi.set(e, t), gi.set(t, t)), t;
}
window.addEventListener("beforeunload", (e) => {
  It.writing && e.preventDefault();
});
function ss(e, { ids: t, content: n }) {
  if (!t) return /* @__PURE__ */ new Map([["page", gt(e) ?? String(Ie(e))]]);
  const o = new Map(Le(Me(e)).map((a) => [a.layer.id, a])), r = /* @__PURE__ */ new Map(), s = (a) => (r.has(a) || r.set(a, [...o.values()].filter((i) => (i.parent ?? null) === a).map((i) => i.layer.id).join()), r.get(a));
  return new Map(t.map((a) => {
    const i = [], c = o.get(a);
    n && c && i.push(c.layer, s(c.parent ?? null), e.canvas.width, e.canvas.height);
    for (let d = c; d; d = o.get(d.parent ?? "")) {
      const { id: p, transform: f, visible: h, locked: m, protected: g, readOnly: b } = d.layer;
      if (i.push([p, f, h, m, g, b]), d === c) continue;
      const { clip: w, opacity: x, blendMode: C, effects: S } = d.layer;
      i.push(n ? [w, x, C, S] : [w]);
    }
    return [a, i.length ? JSON.stringify(i) : ""];
  }));
}
function vr(e, t = null, n = !1) {
  if (!e || !y.document || !We(e)) return null;
  const o = Et(y.document);
  return { target: e, ids: t, content: n, seen: ss(o, { ids: t, content: n }), broken: !1, checked: o };
}
function xs(e, t) {
  if (e.broken) return !1;
  if (e.checked === t) return !0;
  const n = ss(t, e);
  return [...e.seen].every(([o, r]) => r && n.get(o) === r) ? (e.checked = t, !0) : !1;
}
function Xy() {
  return [...[...Yt].map(({ basis: e }) => e), ...sn, ...es.commands().map(({ basis: e }) => e), aa.held()?.basis, y.drag?.basis, jt?.basis].filter((e) => e != null);
}
function Jy(e, t) {
  if (e.id === t.id)
    for (const n of Xy()) {
      if (n.broken || n.target.project !== y.project || n.target.document !== t.id) continue;
      const o = ss(e, n), r = ss(t, n);
      for (const s of n.seen.keys()) n.seen.get(s) === o.get(s) && n.seen.set(s, r.get(s));
      n.checked = null;
    }
}
const Ot = /* @__PURE__ */ new Map();
let Co = null;
function eo(e, t = y.selection) {
  const n = Ot.get(e);
  n && sn.delete(n), Ot.delete(e);
  const o = vr(at(), [...t], !0);
  return o && (Ot.set(e, o), sn.add(o)), o;
}
function to(e, t, n = "content") {
  if (!e) return !1;
  const o = y.document && We(e.target) ? Et(y.document) : null, r = o && ss(o, e);
  if (!(o && r && (n === "page" || (n === "layers" ? [...r.values()].every(Boolean) : xs(e, o)))))
    return Xi(e), Rt("command", new Ne(o ? "versionConflict" : y.project === e.target.project ? "editNotSentPage" : "editNotSent", "not done", null)), !1;
  const a = Co;
  Co = e;
  try {
    t();
  } finally {
    Co = a;
  }
  return !0;
}
function Xi(e) {
  if (e === Ot.get("dialog") || e === Ot.get("rename") || !y.document || !We(e.target)) return;
  Object.assign(e, { seen: ss(Et(y.document), e), broken: !1, checked: null });
  const t = Ot.get("tools");
  t && t !== e && t.ids?.join() === e.ids?.join() && Xi(t);
}
function Wl() {
  const e = dt(), t = es.held();
  t || (j.deleteLayer.disabled = e.length === 0 || e.some((s) => !yt(s)), j.groupLayers.disabled = e.length < 2 || e.some((s) => !yt(s)));
  const n = Ot.get("tools");
  if (!e.length) {
    n && sn.delete(n), Ot.delete("tools"), t || Fi.set([], !1);
    return;
  }
  const r = n && n.ids?.join() === y.selection.join() && We(n.target) ? n : eo("tools");
  t || Fi.set(Zl(e, r), e.some((s) => !!s.protected));
}
function aP(e) {
  const t = Ot.get("tools");
  if (!t) return null;
  const n = { ...t, seen: new Map(t.seen) }, o = Zl(dt(), n).find((r) => r.kind === "item" && r.key === e.dataset.selectionAction);
  return o?.kind === "item" && !o.disabled ? { basis: n, run: o.run } : null;
}
let Lr = null;
async function Sd(e, t, n) {
  Lr = e && { from: e, version: t.version, revision: t.revision ?? null };
  try {
    await n();
  } finally {
    Lr = null;
  }
}
function Ta(e) {
  return e.operations.some(({ op: t }) => t === "move" || t === "resize" || t === "rotate");
}
function jd(e) {
  if (Yt.delete(e), e.dropped = !0, !Ta(e) || !e.basis) return;
  const t = new Map(y.document && We(e.target) ? Le(Me(y.document)).map(({ layer: r, parent: s }) => [r.id, s]) : []), n = (r, s) => {
    for (let a = r; a; a = t.get(a)) if (a === s) return !0;
    return !1;
  }, o = [...Yt];
  for (const r of Xy()) {
    if (r.broken || r.target.project !== e.target.project || r.target.document !== e.target.document) continue;
    const s = o.find((a) => a.basis === r);
    (s?.layers ?? r.ids ?? []).some((a) => e.layers.some((i) => n(a, i) || n(i, a))) && (r.broken = !0, s && jd(s));
  }
}
function Qu(e) {
  const t = [...Yt].filter((o) => o.target.project === y.project && o.target.document === e.id && Ta(o));
  if (!t.length && !gi.has(e)) return !1;
  const n = new Map(Le(Me(e)).map(({ layer: o }) => [o.id, o]));
  for (const { layer: o } of Le(Me(Et(e)))) {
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
function as(e, t, n = XN(e, t)) {
  const o = { target: e, operations: t, layers: iP(t), basis: n, dropped: !1, started: ++cy, selection: y.selection, opened: Co };
  return Yt.add(o), y.document && We(e) && Ta(o) && Qu(y.document) && ut(), o;
}
function iP(e) {
  return [...new Set(e.flatMap((t) => {
    const { id: n, ids: o } = t;
    return [n, ...Array.isArray(o) ? o : []].filter((r) => typeof r == "string");
  }))];
}
async function lP(e, t) {
  const n = Yt.has(e) && Ta(e);
  if (jd(e), !y.document || !We(e.target) || (n && (Kt(), Qu(y.document), At(), ut(), y.drag && (y.drag.previewActive = !1), ab()), st(), Zo(t) && !(t instanceof Ne && ["versionConflict", "saveUncertain"].includes(t.code)))) return;
  let o;
  try {
    o = await Zy(e.target);
  } catch {
    return;
  }
  if (t instanceof dl) {
    t.pageRead = !0;
    for (const r of [...Yt])
      r.target.project === e.target.project && r.target.document === e.target.document && r.basis && !xs(r.basis, o) && jd(r);
  }
}
async function Zy(e) {
  const t = await ha(e.project, tt(e));
  return We(e) && mr(t), Et(t);
}
async function cP(e, t, n = () => !0) {
  if (e.dropped) throw new Ne("editDropped", "an edit before this one was not saved", null);
  const { target: o, basis: r } = e, s = !!r?.ids;
  let a, i;
  try {
    i = Et(EN(o));
    const c = (d) => {
      if (!r) throw new Ne("editNotSentPage", "edit not sent", null);
      if (!xs(r, d) || !n(d)) throw new Ne(s ? "layersChanged" : "versionConflict", "edit not made", null);
    };
    c(i);
    for (let d = 2; ; d--)
      try {
        a = await t(o, i);
        break;
      } catch (p) {
        if (!s || d === 0 || !(p instanceof Ne && p.code === "versionConflict")) throw p;
        i = await Zy(o), c(i);
      }
  } catch (c) {
    throw await lP(e, c), c;
  }
  if (Yt.delete(e), a.created?.length && We(o) && dP(e) && (y.selection = Qy = a.created), !a.document) await Sd(i, a, () => wt());
  else if (We(o)) {
    const { document: c } = a;
    await Sd(i, a, async () => mr(c));
  }
  return a;
}
let Qy = null;
function dP(e) {
  if (Dt.isOpen() || pa() || Wo.isOpen() || y.editingText) return !1;
  if (y.selection === Qy) return !0;
  const t = new Set(Le(y.document ? Me(y.document) : []).map(({ layer: n }) => n.id));
  return y.selection.join() === e.selection.filter((n) => t.has(n)).join();
}
async function Ma(e, t, n, { key: o = null, needs: r, done: s, onRefusal: a, silent: i = !1 } = {}) {
  let c = !1;
  return await It.enqueue({
    label: e,
    coalesceKey: o,
    run: async () => {
      const d = await cP(t, n, r);
      c = !0, (s || !Qs || t.started > dy) && (Qs = !1, s ? s(d) : he(u("status.editDone", { version: d.version })));
    },
    onError: (d) => {
      !(t.dropped && d instanceof Ne && d.code === "editDropped") && !i && Rt(e, d), t.opened && Xi(t.opened);
      const f = Ot.get("tools");
      f && t.layers.some((h) => f.ids?.includes(h)) && Xi(f), a?.(d);
    },
    onSuperseded: () => {
      Yt.delete(t);
    }
  }), c;
}
function lh(e, t, n) {
  return { project: e, document: t.id, layer: n.id, version: Ie(t), revision: gt(Et(t)) ?? void 0, text: n.text, runs: n.runs ?? [] };
}
async function uP(e) {
  const t = R1(e);
  if (!t) return { status: "applied" };
  let n = !1;
  const o = await It.outcome("apply runs", async () => {
    const r = e.capture;
    if (y.project !== r.project || y.document?.id !== r.document) throw new Error(u("runs.notSent"));
    const s = Le(Me(y.document)).find((d) => d.layer.id === r.layer)?.layer;
    if (!s || ns(s)) throw new Error(u("runs.notSent"));
    const a = Et(y.document), i = await cr(r.project, tt(r), t, r.version, !1, r.revision ?? null);
    n = !0;
    const c = i.document ?? await ha(r.project, tt(r));
    if (y.project !== r.project || y.document?.id !== r.document) throw new Error(u("runs.notSent"));
    Zr.delete(Hl(r)), Jy(a, c), mr(c), he(u("status.editDone", { version: i.version }));
  });
  return o.status === "applied" ? { status: "applied" } : (Rt("apply runs", o.error), { status: n ? "committed" : o.error instanceof Ne ? "refused" : "unknown", error: n ? u("runs.committed") : o.error instanceof Ne ? gs(o.error) : `${u("runs.failed")} ${String(o.error)}` });
}
async function ye(e, t, n, o = at(), r) {
  if (!o) return;
  const s = typeof t == "function";
  await Ma(
    e,
    as(o, s ? [] : [t], r),
    async (a, i) => {
      const c = s ? t(i) : t;
      return c ? cr(a.project, tt(a), c, Ie(i), !1, gt(i)) : { version: Ie(i), revision: gt(i) ?? void 0 };
    },
    { key: s || r ? null : sP(t), onRefusal: n }
  );
}
async function fP(e, t) {
  await an(e, t);
}
async function an(e, t, n = at(), o, r) {
  !n || t.length === 0 || await Ma(
    e,
    as(n, t, o),
    (s, a) => Xh(s.project, tt(s), e, t, Ie(a), gt(a)),
    { needs: r }
  );
}
function eb(e) {
  const t = Vl(e.map(({ layer: o, x: r, y: s, width: a, height: i }) => ({ x: r, y: s, width: a, height: i, rotation: o.transform.rotation ?? 0 }))), n = e.length === 1 ? e[0] : null;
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
function Ac(e, t, n, o) {
  if (e.button !== 0 || (e.preventDefault(), !y.document || j.canvas.getBoundingClientRect().width === 0) || y.drag && y.drag.pointerId !== e.pointerId || n === "resize" && !md()) return;
  or();
  const r = j.canvas, s = j.canvas.getBoundingClientRect();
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
    version: Ie(y.document),
    basis: vr(at(), t.map(({ layer: a }) => a.id)),
    generation: ++Bu,
    shift: e.shiftKey,
    alt: e.altKey,
    epoch: 0,
    moved: !1,
    pointer: { x: e.clientX, y: e.clientY },
    start: { left: s.left, top: s.top, scale: nf() },
    free: e.ctrlKey || e.metaKey,
    marks: [],
    turn: 0,
    ...eb(t),
    preserveSelectionScale: n === "resize" && t.length === 1 && t[0]?.layer.type === "text"
  }, !pP(y.drag)) {
    xn !== null && Kt(), kd(y.drag);
    const a = Vt;
    !y.drag.previewActive && a && a.pending.then(() => {
      y.drag && Vt === a && kd(y.drag);
    });
  }
  try {
    r.setPointerCapture?.(e.pointerId);
  } catch {
    e.isTrusted && Xt();
  }
}
function pP(e) {
  return e.mode !== "move" || !y.document || ea === null || xn !== Ie(y.document) ? !1 : (e.adoptedDelta = ea, e.previewActive = !0, Yl(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0), !0);
}
function ef(e) {
  return !y.project || !y.document ? null : `${y.project}:${Tn}:${[...e].sort().join(",")}`;
}
function tb() {
  const e = Vt;
  if (Vt = null, !!e) {
    e.baseUrl && !Uo.includes(e.baseUrl) && URL.revokeObjectURL(e.baseUrl), e.selectionUrl && !Uo.includes(e.selectionUrl) && URL.revokeObjectURL(e.selectionUrl);
    for (const t of e.items ?? []) Uo.includes(t.url) || URL.revokeObjectURL(t.url);
  }
}
async function tf(e) {
  const t = ef(e);
  if (!t || !y.project || !y.document) return;
  if (Vt?.key === t) return Vt.pending;
  tb();
  const n = y.project, o = Ie(y.document), r = gr(), s = {
    key: t,
    pending: Promise.resolve()
  };
  return Vt = s, s.pending = Promise.all([
    ki(Jo(n, o, r, { exclude: e, encode: "fast" })),
    ki(Jo(n, o, r, { only: e, encode: "fast" }))
  ]).then(([a, i]) => {
    if (Vt !== s) {
      URL.revokeObjectURL(a), URL.revokeObjectURL(i);
      return;
    }
    s.baseUrl = a, s.selectionUrl = i;
  }).catch(() => {
    Vt === s && (Vt = null);
  }), s.pending;
}
function kd(e) {
  if (e.mode === "resize") {
    Ji(e);
    return;
  }
  const t = Vt;
  if (e.previewActive || t?.key !== ef(e.ids) || !t.baseUrl || !t.selectionUrl) return;
  const n = document.createElement("img");
  n.id = "drag-preview-base", n.className = "drag-preview-image", n.alt = "", n.src = t.baseUrl;
  const o = document.createElement("img");
  o.id = "drag-preview-selection", o.className = "drag-preview-image drag-preview-selection", o.alt = "", o.src = t.selectionUrl, j.overlay.before(n, o), j.canvasImage.classList.add("drag-preview-hidden"), Uo = [t.baseUrl, t.selectionUrl], e.previewActive = !0, Yl(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
}
function Kt() {
  document.getElementById("drag-preview-base")?.remove(), document.getElementById("drag-preview-selection")?.remove(), document.querySelectorAll("[data-resize-preview-item]").forEach((e) => e.remove()), j.canvasImage.classList.remove("drag-preview-hidden");
  for (const e of Uo) URL.revokeObjectURL(e);
  Uo = [], xn = null, ea = null, tb();
}
function la(e) {
  return e.handle?.length === 2 && e.origins.length === 1 && e.origins[0]?.layer.type === "image" ? !e.shift : e.shift;
}
function Kl(e) {
  return !e.cancelled && e.generation === Bu && We(e) && y.document !== null && e.basis !== null && xs(e.basis, Et(y.document));
}
function ca(e) {
  e.capture.hasPointerCapture?.(e.pointerId) && e.capture.releasePointerCapture(e.pointerId);
}
function or() {
  const e = y.drag?.mode === "resize" ? y.drag : jt;
  e && (e.cancelled = !0, Bu += 1, y.drag === e && (y.drag = null), jt = null, ca(e), Kt(), delete j.canvas.dataset.resizePreview, ut());
}
function Xt() {
  const e = y.drag;
  if (!e || e.mode === "resize") return or();
  e.cancelled = !0, y.drag = null, ca(e), e.adoptedDelta ? Yl(e, 0, 0) : Kt(), ut();
}
function nb(e, t, n) {
  const o = NC(
    e.bounds,
    e.origins.length === 1 ? e.origins[0].rotation : 0,
    e.handle ?? "se",
    t,
    n,
    { ratio: la(e), centre: e.alt },
    e.origins
  ), r = e.measurement;
  return o && r?.height !== void 0 && r.width === o.width && r.epoch === e.epoch && !la(e) && (o.y += (o.height - r.height) / 2, o.height = r.height), o && Object.values(o).every(Number.isFinite) ? o : null;
}
function ob(e, t) {
  return e.origins.map((n) => ({ origin: n, next: e.origins.length === 1 ? t : wv(
    { x: n.absoluteX, y: n.absoluteY, width: n.width, height: n.height },
    e.bounds,
    t,
    !0
  ) }));
}
function hP(e, t) {
  const n = e.origins[0];
  if (e.origins.length !== 1 || n?.layer.type !== "text" || la(e) || e.handle !== "e" && e.handle !== "w" || t.width === e.bounds.width || e.measurement?.width === t.width && e.measurement.epoch === e.epoch) return;
  const o = { width: t.width, epoch: e.epoch, pending: Promise.resolve(), height: void 0 };
  e.measurement = o, o.pending = Gh(e.project, n.id, t.width).then((r) => {
    if (!Kl(e) || e.measurement !== o || e.epoch !== o.epoch || la(e)) return;
    const s = Math.max(1, Math.ceil(r.height));
    Number.isFinite(s) && (o.height = s, y.drag === e && Gl(e));
  }).catch(() => {
  });
}
function zs(e) {
  (e.previewActive || xn !== null || document.querySelector(".drag-preview-image")) && Kt(), e.previewActive = !1, j.canvas.dataset.resizePreview = "handles-only";
}
function Ji(e) {
  if (!y.document || e.cancelled || !Kl(e)) return;
  const t = e.next, n = PC(y.document, e.ids), o = t ? ob(e, t) : [], r = o.some(({ origin: p, next: f }) => [
    { x: p.absoluteX, y: p.absoluteY, width: p.width, height: p.height },
    f
  ].some((h) => {
    const m = Iu({ ...h, rotation: p.rotation });
    return m.x < 0 || m.y < 0 || m.x + m.width > y.document.canvas.width || m.y + m.height > y.document.canvas.height;
  })), s = j.canvasImage.getBoundingClientRect(), a = s.width === y.document.canvas.width && s.height === y.document.canvas.height, i = [...Yt].some((p) => We(p.target) && Ta(p));
  if (!t || !n || r || !a || i) {
    zs(e);
    return;
  }
  const c = Vt;
  if (!c || c.key !== ef(e.ids) || !c.baseUrl) {
    zs(e), tf(e.ids).then(() => {
      y.drag === e && Ji(e);
    });
    return;
  }
  if (!c.items) {
    zs(e), c.itemsPending ??= (async () => {
      const p = [];
      try {
        for (const f of n) p.push({ id: f.id, url: await ki(Jo(e.project, e.version, gr(), { only: [f.id], encode: "fast" })) });
        if (Vt !== c) {
          for (const f of p) URL.revokeObjectURL(f.url);
          return;
        }
        c.items = p, y.drag === e && Ji(e);
      } catch {
        for (const f of p) URL.revokeObjectURL(f.url);
      }
    })();
    return;
  }
  const d = c.items.map((p) => {
    const f = o.find(({ origin: h }) => h.id === p.id);
    return TC(
      f.origin.layer,
      { x: f.origin.absoluteX, y: f.origin.absoluteY, width: f.origin.width, height: f.origin.height },
      f.next
    );
  });
  if (d.some((p) => !p)) {
    zs(e);
    return;
  }
  if (!e.previewActive) {
    const p = document.createElement("img");
    p.id = "drag-preview-base", p.className = "drag-preview-image", p.alt = "", p.src = c.baseUrl, p.style.objectFit = "contain", j.overlay.before(p);
    for (const f of c.items) {
      const h = document.createElement("img");
      h.className = "drag-preview-image drag-preview-selection", h.dataset.resizePreviewItem = f.id, h.alt = "", h.src = f.url, h.style.objectFit = "contain", j.overlay.before(h);
    }
    j.canvasImage.classList.add("drag-preview-hidden"), Uo = [c.baseUrl, ...c.items.map((f) => f.url)], e.previewActive = !0;
  }
  for (let p = 0; p < c.items.length; p += 1) {
    const f = document.querySelector(`[data-resize-preview-item="${CSS.escape(c.items[p].id)}"]`), h = d[p];
    f.style.transformOrigin = "0 0", f.style.transform = `matrix(${h[0]},${h[1]},${h[2]},${h[3]},${h[4] * s.width / y.document.canvas.width},${h[5] * s.height / y.document.canvas.height})`;
  }
  j.canvas.dataset.resizePreview = "items";
}
function Gl(e) {
  if (!Kl(e)) {
    of(e);
    return;
  }
  const t = nb(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
  if (e.invalid = t === null, e.next = t ?? void 0, !t) {
    zs(e);
    return;
  }
  hP(e, t);
  const n = j.overlay.querySelector(".handle-box");
  n && y.document && (n.style.left = `${t.x / y.document.canvas.width * 100}%`, n.style.top = `${t.y / y.document.canvas.height * 100}%`, n.style.width = `${t.width / y.document.canvas.width * 100}%`, n.style.height = `${t.height / y.document.canvas.height * 100}%`), Ji(e);
}
function Yl(e, t, n) {
  if (e.mode === "resize") {
    Gl(e);
    return;
  }
  if (!y.document || !e.previewActive) return;
  const o = document.getElementById("drag-preview-selection");
  if (!o) return;
  const r = y.document.canvas;
  o.style.transformOrigin = "0 0", e.mode === "move" ? o.style.transform = `translate(${((e.adoptedDelta?.x ?? 0) + t) / r.width * 100}%, ${((e.adoptedDelta?.y ?? 0) + n) / r.height * 100}%)` : (o.style.transformOrigin = `${(e.bounds.x + e.bounds.width / 2) / r.width * 100}% ${(e.bounds.y + e.bounds.height / 2) / r.height * 100}%`, o.style.transform = `rotate(${e.turn}deg)`);
}
function nf() {
  const e = j.canvas.getBoundingClientRect();
  return y.document && e.width !== 0 ? y.document.canvas.width / e.width : 1;
}
function rb(e) {
  const t = y.drag;
  if (!t) return !1;
  const n = e.type === "keydown";
  if (e.key === "Escape")
    return n && (e.preventDefault(), Xt()), !0;
  if (e.key === "Control" || e.key === "Meta") {
    const o = n || e.ctrlKey || e.metaKey;
    return o !== t.free && (t.free = o, is(t)), !0;
  }
  return e.key !== "Shift" && e.key !== "Alt" ? !1 : (sb(t, e.key === "Shift" ? n : e.shiftKey, e.key === "Alt" ? n : e.altKey), is(t), !0);
}
function sb(e, t, n) {
  e.shift === t && e.alt === n || (e.shift = t, e.alt = n, e.epoch += 1, e.measurement = void 0);
}
function mP() {
  const e = rr(), t = ws(), n = j.canvas.getBoundingClientRect(), o = nf(), r = Math.floor((e.left + t.left - n.left) * o), s = Math.floor((e.top + t.top - n.top) * o);
  return {
    x: r,
    y: s,
    width: Math.ceil((e.left + e.width - t.right - n.left) * o) - r,
    height: Math.ceil((e.top + e.height - t.bottom - n.top) * o) - s
  };
}
function ch(e) {
  const { snap: t, guides: n, margins: o } = lr();
  if (!y.document || e.free || !t || e.mode === "resize" && e.origins.some(({ rotation: i }) => i % 360 !== 0)) return null;
  const r = Uu(y.document), s = mP(), a = `${Tn}:${n}:${o}:${Object.values(s).join()}:${r === y.document.canvas ? "" : JSON.stringify(r.guides)}`;
  return e.snap?.key !== a && (e.snap = { key: a, lines: Yv({ canvas: r, layers: Me(y.document), moving: new Set(e.ids), guides: n, margins: o, view: s }) }), e.snap.lines;
}
function dh({ marks: e, ids: t }) {
  return (n) => {
    if (!e.length) return !0;
    const o = Yv({ canvas: n.canvas, layers: Me(n), moving: new Set(t), guides: !0, margins: !0 });
    return e.every((r) => n1(o, r));
  };
}
function gP(e) {
  if (!y.document || !We(e)) return !1;
  const t = Le(Me(y.document)), n = e.ids.flatMap((o) => {
    const r = t.find(({ layer: p }) => p.id === o), s = r ? Ju(t, r.parent) : null;
    if (!r || !s || !yt(r.layer)) return [];
    const { x: a, y: i, width: c, height: d } = r.layer.transform;
    return [{ layer: r.layer, x: a + s.x, y: i + s.y, width: c, height: d }];
  });
  return n.length !== e.ids.length ? !1 : (Object.assign(e, eb(n)), !0);
}
function of(e) {
  const t = e.cancelled || e.basis?.broken || !We(e);
  y.drag ? Xt() : or(), !t && (uy(), he(u("status.layersChanged"), "error"));
}
function ab() {
  const e = y.drag ?? jt;
  if (!(!e || !y.document)) {
    if (!e.basis || !xs(e.basis, Et(y.document)) || !gP(e)) {
      of(e);
      return;
    }
    if (e.version = Ie(y.document), e.snap = void 0, y.drag !== e) return Gl(e);
    !e.previewActive && e.mode !== "resize" && tf(e.ids).then(() => {
      y.drag === e && kd(e);
    }), e.moved && is(e);
  }
}
let Is = { key: "", nodes: [] };
function ib(e) {
  if (!y.document) return;
  const { canvas: t } = y.document, n = e.map(({ axis: o, at: r }) => `${o}${r}`).join();
  if (!(n === Is.key && Is.nodes.every((o) => o.isConnected))) {
    for (const o of Is.nodes) o.remove();
    Is = { key: n, nodes: e.map(({ axis: o, at: r }) => {
      const s = document.createElement("div");
      return s.className = `smart-guide ${o}`, s.dataset.position = String(r), s.dataset.paper = ux(t.background) ? "dark" : "light", s.style[o === "vertical" ? "left" : "top"] = Kh(t, { axis: o, position: r }), s;
    }) }, j.overlay.append(...Is.nodes);
  }
}
function is(e, t) {
  if (!y.document || (t && (e.pointer = { x: t.clientX, y: t.clientY }, e.free = t.ctrlKey || t.metaKey, e.mode === "resize" && sb(e, t.shiftKey, t.altKey)), !e.moved && Math.hypot(e.pointer.x - e.startX, e.pointer.y - e.startY) <= t1)) return;
  const n = j.canvas.getBoundingClientRect();
  if (n.width === 0) return;
  e.moved = !0;
  const o = nf(), { start: r } = e, s = (d, p, f, h) => o === r.scale ? (d - p - (f - h)) * o : (d - f) * o - (p - h) * r.scale;
  let a = s(e.pointer.x, e.startX, n.left, r.left), i = s(e.pointer.y, e.startY, n.top, r.top);
  if (e.marks = [], e.mode === "move")
    ({ dx: a, dy: i, marks: e.marks } = o1(e.box, a, i, ch(e), Tp * o));
  else if (e.mode === "resize") {
    const d = ch(e);
    d && ({ dx: a, dy: i, marks: e.marks } = r1(e.box, e.handle ?? "se", a, i, { ratio: la(e), centre: e.alt }, d, Tp * o));
  } else {
    const d = { x: e.bounds.x + e.bounds.width / 2, y: e.bounds.y + e.bounds.height / 2 }, p = { x: (e.startX - r.left) * r.scale - d.x, y: (e.startY - r.top) * r.scale - d.y };
    e.turn = (Math.atan2(p.y + i, p.x + a) - Math.atan2(p.y, p.x)) * 180 / Math.PI;
  }
  if (e.lastDelta = { x: a, y: i }, Yl(e, a, i), e.mode === "resize") {
    if (y.drag !== e) return;
    e.marks = e.next ? s1(e.next, e.marks) : [];
  }
  ib(e.marks);
  const c = j.overlay.querySelector(".handle-box");
  c && (e.mode === "move" ? (c.style.left = `${(e.bounds.x + a) / y.document.canvas.width * 100}%`, c.style.top = `${(e.bounds.y + i) / y.document.canvas.height * 100}%`) : e.mode === "rotate" && (c.style.transform = `rotate(${(e.origins.length === 1 ? e.origins[0].rotation : 0) + e.turn}deg)`));
}
function lb(e) {
  if (!y.document || e.length < 2) return [...e];
  const t = new Map(Le(Me(y.document)).map(({ layer: n, parent: o }) => [n.id, o]));
  return e.filter((n) => {
    for (let o = t.get(n); o; o = t.get(o)) if (e.includes(o)) return !1;
    return !0;
  });
}
window.addEventListener("pointermove", (e) => {
  y.drag && e.pointerId === y.drag.pointerId && is(y.drag, e);
});
window.addEventListener("pointerup", async (e) => {
  const t = y.drag;
  if (!t || e.pointerId !== t.pointerId || (is(t, e), y.drag !== t)) return;
  if (ib([]), t.mode === "resize") {
    if (t.lastDelta ??= { x: 0, y: 0 }, Gl(t), y.drag = null, jt = t, ca(t), await t.measurement?.pending, jt !== t) return;
    if (!Kl(t)) {
      of(t);
      return;
    }
    if (t.invalid) {
      or();
      return;
    }
    const s = nb(t, t.lastDelta.x, t.lastDelta.y);
    if (!s) {
      or();
      return;
    }
    if (s.x === t.bounds.x && s.y === t.bounds.y && s.width === t.bounds.width && s.height === t.bounds.height) {
      jt = null, Kt(), ut();
      return;
    }
    const a = [];
    for (const { origin: i, next: c } of ob(t, s)) {
      const d = c.x - i.absoluteX, p = c.y - i.absoluteY;
      (d !== 0 || p !== 0) && a.push({ op: "move", id: i.id, dx: d, dy: p }), (c.width !== i.width || c.height !== i.height) && a.push({ op: "resize", id: i.id, width: c.width, height: c.height });
    }
    if (jt = null, !a.length) {
      Kt(), ut();
      return;
    }
    xn = t.previewActive ? t.version + 1 : null, ea = null, await an("resize selection", a, t, t.basis, dh(t)), delete j.canvas.dataset.resizePreview;
    return;
  }
  y.drag = null, ca(t);
  const { x: n, y: o } = t.lastDelta ?? { x: 0, y: 0 }, r = t.mode === "move" ? n === 0 && o === 0 ? [] : lb(t.ids).map((s) => ({ op: "move", id: s, dx: n, dy: o })) : t.turn ? t.origins.map((s) => ({ op: "rotate", id: s.id, degrees: Math.round((s.rotation + t.turn) * 10) / 10 })) : [];
  if (!r.length) {
    xn === null && Kt();
    return;
  }
  xn = Ie(y.document) + 1, ea = t.mode === "move" ? { x: (t.adoptedDelta?.x ?? 0) + n, y: (t.adoptedDelta?.y ?? 0) + o } : null, an(t.mode === "move" ? "move selection" : "rotate selection", r, t, t.basis, dh(t));
});
window.addEventListener("pointercancel", (e) => {
  y.drag?.pointerId === e.pointerId && Xt();
});
window.addEventListener("lostpointercapture", (e) => {
  y.drag?.pointerId === e.pointerId && Xt();
}, !0);
window.addEventListener("blur", Xt);
function ls() {
  if (!y.document) return [];
  const e = Le(Me(y.document));
  return e.flatMap(({ layer: t, parent: n }) => {
    if (!jn().includes(t.id)) return [];
    const o = Xu(e, n);
    return o ? [{
      layer: t,
      x: t.transform.x + o.x,
      y: t.transform.y + o.y,
      width: t.transform.width,
      height: t.transform.height
    }] : [];
  });
}
function uh(e = ls()) {
  if (e.length === 0) return null;
  if (e.length === 1) {
    const t = e[0];
    return { x: t.x, y: t.y, width: t.width, height: t.height };
  }
  return Vl(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function cb(e = ls()) {
  return e.length === 0 ? null : Vl(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function rf(e) {
  const t = e.getBoundingClientRect();
  return { left: t.left, top: t.top, width: t.width, height: t.height };
}
function rr() {
  const e = j.stageViewport.getBoundingClientRect();
  return {
    left: e.left + j.stageViewport.clientLeft,
    top: e.top + j.stageViewport.clientTop,
    width: j.stageViewport.clientWidth,
    height: j.stageViewport.clientHeight
  };
}
function vP() {
  const e = rr();
  return { x: e.left + e.width / 2, y: e.top + e.height / 2 };
}
function db() {
  if (!y.document) return;
  Fi.reposition(), j.stageViewport.classList.add("has-canvas"), j.stageViewport.classList.toggle("at-fit", y.zoom === null), j.stage.classList.add("has-canvas");
  const e = ws(), t = Ru(y.document.canvas, y.zoom ?? Na(e)), n = rr();
  bd = { width: n.width, height: n.height };
  const o = Nv(n, e, _y, window.devicePixelRatio || 1), r = Py(o, Ny(t));
  Ku = { insets: e, margins: r, pasteboard: o }, Hi = t.scale, Ko = t, nr = { x: e.left + r.left, y: e.top + r.top }, j.canvas.style.width = `${t.width}px`, j.canvas.style.height = `${t.height}px`, j.canvas.style.margin = `${r.top}px ${r.right}px ${r.bottom}px ${r.left}px`, j.canvas.style.setProperty("--canvas-scale", String(t.scale)), j.stage.style.width = `${e.left + r.left + t.width + r.right + e.right}px`, j.stage.style.height = `${e.top + r.top + t.height + r.bottom + e.bottom}px`, Ty(t);
}
function yP() {
  j.stageViewport.classList.remove("has-canvas", "at-fit"), j.stage.classList.remove("has-canvas"), j.stage.style.width = "", j.stage.style.height = "", j.canvas.style.margin = "";
}
let Lc = null;
function bP() {
  const e = window.devicePixelRatio || 1;
  if (Lc?.density !== e) {
    const t = document.createElement("div");
    t.className = "stage-scroll-probe", t.style.cssText = "position:absolute;top:0;left:0;width:100px;height:100px;overflow:scroll;visibility:hidden;contain:strict", document.body.append(t), Lc = { density: e, x: t.offsetWidth - t.clientWidth, y: t.offsetHeight - t.clientHeight }, t.remove();
  }
  return Lc;
}
function wP() {
  if (!y.document) return { x: 0, y: 0 };
  const e = ws(), t = Ru(y.document.canvas, y.zoom ?? Na(e));
  return {
    x: e.left + (j.stageViewport.clientWidth - e.left - e.right - t.width) / 2,
    y: e.top + (j.stageViewport.clientHeight - e.top - e.bottom - t.height) / 2
  };
}
function sf(e) {
  const t = window.devicePixelRatio || 1, n = (o) => Math.round(o * t) / t;
  j.stageViewport.scrollLeft = n(nr.x - e.x), j.stageViewport.scrollTop = n(nr.y - e.y), Bn = { left: j.stageViewport.scrollLeft, top: j.stageViewport.scrollTop }, ys(!0);
}
function Ia() {
  if (!y.document || !Bn) return !1;
  const e = j.stageViewport.scrollLeft, t = j.stageViewport.scrollTop;
  return Math.abs(e - Bn.left) < 0.75 && Math.abs(t - Bn.top) < 0.75 ? !1 : (Bn = { left: e, top: t }, y.pan = { x: nr.x - e, y: nr.y - t }, !0);
}
function af(e) {
  const t = e === null ? u("canvas.zoomFit") : `${ge(Math.round(e * 100))}%`;
  j.zoomValue.textContent !== t && (j.zoomValue.textContent = t);
}
function cs() {
  y.document && (Rn(), Ia(), db(), sf(y.pan ?? wP()), af(y.zoom), j.zoomValue.title = y.zoom === null ? u("canvas.zoomFitPercent", { percent: ge(Math.round(Na() * 100)) }) : u("canvas.zoomResetFit"), ys());
}
function Xl() {
  !y.document || j.canvas.hidden || (y.zoom === null && (y.pan = null), cs(), no());
}
function ub() {
  Gn !== 0 && window.cancelAnimationFrame(Gn), Gn = 0, Ct = null, j.canvas.style.transform = "", j.canvas.classList.remove("camera-moving"), window.clearTimeout(ko), ko = 0, Ea.clearWaiting(), _n.clearWaiting(), wd = null, Bn = null, Ku = null, Ko = null, Mt.layout(null), yn();
}
function no() {
  window.clearTimeout(ko), ko = window.setTimeout(() => {
    ko = 0, Rn(), UN(), ys(), yn();
  }, _N), yn();
}
function Jl() {
  if (!y.document || j.canvas.hidden) return null;
  const e = Ct;
  if (e) {
    if (e.stale) {
      const o = j.canvas.getBoundingClientRect();
      e.left = o.left - e.painted.x, e.top = o.top - e.painted.y, e.view = rr(), e.stale = !1;
    }
    return e;
  }
  const t = rf(j.canvas);
  if (t.width <= 0 || t.height <= 0) return null;
  const n = Pa();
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
  }, j.canvas.classList.add("camera-moving"), Ct;
}
function fb(e) {
  const t = Ku;
  if (!t || !y.document) return;
  const n = e.zoomed ? Ru(y.document.canvas, e.zoom) : { width: e.width, height: e.height };
  let o = e.view, r = t.margins;
  if (e.zoomed && y.zoom === null) {
    const i = bP();
    o = { ...o, width: Math.max(1, o.width - i.x), height: Math.max(1, o.height - i.y) }, r = Nv(o, t.insets, _y, window.devicePixelRatio || 1);
  } else e.zoomed && (r = t.pasteboard);
  e.zoomed && "scale" in n && (r = Py(r, Ny(n)));
  const s = _C(o, n, t.insets, r), a = (i, c) => Math.min(c.max, Math.max(c.min, i));
  e.x = a(e.left + e.x, s.left) - e.left, e.y = a(e.top + e.y, s.top) - e.top;
}
function pb() {
  Gn === 0 && (Gn = window.requestAnimationFrame(() => {
    Gn = 0, xP();
  }));
}
function xP() {
  const e = Ct;
  e && (j.canvas.style.transform = `translate3d(${e.x}px, ${e.y}px, 0) scale(${e.zoom / e.from})`, e.painted = { x: e.x, y: e.y }, e.zoomed && af(e.zoom), ys(!0));
}
function SP(e, t, n) {
  const o = Jl();
  o && (hb(o, o.zoom * e, t, n), pb(), no());
}
function hb(e, t, n, o) {
  const r = Ai(t), s = r / e.zoom;
  s !== 1 && (e.x = n - e.left - (n - e.left - e.x) * s, e.y = o - e.top - (o - e.top - e.y) * s, e.zoom = r, e.zoomed = !0), fb(e);
}
function jP(e, t) {
  const n = Jl();
  if (!n) {
    j.stageViewport.scrollLeft -= e, j.stageViewport.scrollTop -= t;
    return;
  }
  (e !== 0 || t !== 0) && RN(), n.x += e, n.y += t, fb(n), pb(), no();
}
function Rn() {
  const e = Ct;
  e && (e.stale && Jl(), Ct = null, Gn !== 0 && window.cancelAnimationFrame(Gn), Gn = 0, j.canvas.style.transform = "", j.canvas.classList.remove("camera-moving"), y.document && (e.zoomed && (y.zoom = e.zoom), y.pan = {
    x: e.left + e.x - e.view.left,
    y: e.top + e.y - e.view.top
  }, db(), sf(y.pan), af(y.zoom), j.zoomValue.title = y.zoom === null ? u("canvas.zoomFitPercent", { percent: ge(Math.round(Na() * 100)) }) : u("canvas.zoomResetFit"), yn()));
}
function Ss(e, t = vP()) {
  if (!y.document) return;
  if (Rn(), e === null) {
    y.zoom = null, y.pan = null, cs(), no();
    return;
  }
  const n = Jl();
  n ? (hb(n, e, t.x, t.y), n.zoomed = !0, n.zoom = Ai(n.zoom), Rn()) : (y.zoom = Ai(e), cs()), no();
}
function sr(e) {
  const t = at();
  if (!y.document || !t) return;
  const n = Le(Me(y.document)), o = n.find(({ layer: b }) => b.id === e), r = o?.layer;
  if (r?.type !== "text" || !yt(r)) return;
  const s = Xu(n, o?.parent ?? null), a = vr(t);
  if (!s || !a) return;
  j.overlay.querySelector(".inline-text-editor")?.remove();
  const i = kP(t, r.id), c = Za.get(i), d = c !== void 0 && c.from !== r.text, p = document.createElement("textarea");
  p.className = "inline-text-editor", p.value = c?.text ?? r.text, p.setAttribute("aria-label", u("canvas.editText")), p.dataset.i18nAttr = "aria-label:canvas.editText", p.style.left = `${(r.transform.x + s.x) / y.document.canvas.width * 100}%`, p.style.top = `${(r.transform.y + s.y) / y.document.canvas.height * 100}%`, p.style.width = `${r.transform.width / y.document.canvas.width * 100}%`, p.style.height = `${r.transform.height / y.document.canvas.height * 100}%`, p.style.transformOrigin = "center", p.style.transform = `rotate(${r.transform.rotation ?? 0}deg)`, p.style.fontFamily = r.fontFamily, p.style.fontSize = `max(12px, calc(${r.fontSize}px * var(--canvas-scale, 1)))`, p.style.lineHeight = String(r.lineHeight ?? 1.2), p.style.textAlign = r.align ?? "left", p.style.color = wN(r.color) ?? "#000000", j.overlay.append(p);
  const f = document.createElement("p");
  d && (f.id = "text-draft-warning", f.className = "inline-text-warning", f.setAttribute("role", "alert"), f.dataset.i18n = "status.textDraftOld", f.textContent = u("status.textDraftOld"), f.style.left = p.style.left, f.style.top = p.style.top, p.setAttribute("aria-describedby", f.id), j.overlay.append(f));
  const h = y;
  h.editingText = { id: r.id, original: r.text }, sn.add(a), p.focus(), p.select();
  let m = !1;
  const g = (b) => {
    if (m) return;
    m = !0;
    const w = p.value;
    if (p.remove(), f.remove(), h.editingText = null, Zi = null, sn.delete(a), b === "leave" && d && w !== r.text) {
      Za.set(i, { text: w, from: c.from }), he(u("status.textKept"), "error"), ut();
      return;
    }
    if (Za.delete(i), b === "discard" || w === r.text) return ut();
    ye("edit text", { op: "update", id: r.id, text: w }, (x) => {
      const C = y.document && We(t) ? y.document : null, S = C && Le(Me(C)).find((k) => k.layer.id === r.id)?.layer;
      if (!(S?.type === "text" && S.text === w)) {
        if (C && !S) {
          he(u("status.textLayerGone", { text: w }), "error");
          return;
        }
        Za.set(i, { text: w, from: r.text }), S?.type === "text" && !y.drag && !jt && !y.editingText && !It.size && sr(S.id), y.editingText?.id !== r.id ? he(u("status.textKept"), "error") : x instanceof Ne && x.code === "versionConflict" && he(u("status.textKeptOpen"), "error");
      }
    }, t, a);
  };
  Zi = () => g("leave"), p.addEventListener("keydown", (b) => {
    b.key === "Escape" ? (b.preventDefault(), g("discard")) : b.key === "Enter" && (b.ctrlKey || b.metaKey) && (b.preventDefault(), g("save"));
  }), p.addEventListener("blur", () => g("leave"));
}
let Zi = null;
const Za = /* @__PURE__ */ new Map(), kP = (e, t) => `${e.project}
${e.document}
${t}`;
function js(e) {
  let t = pa() ? Ot.get("popover") : void 0;
  const n = y.document;
  if (t && !(n && We(t.target) && Le(Me(n)).some(({ layer: r }) => t.ids.includes(r.id))) && (Jh(!1), t = void 0), !t) return Pi(() => fh(e, null));
  const o = Co;
  Co = t;
  try {
    Pi(() => fh(dt(), t));
  } finally {
    Co = o;
  }
}
function fh(e, t) {
  for (const s of $c) s();
  $c = [];
  const n = ls(), o = uh(n);
  if (!o || e.length === 0) return;
  const r = [
    ["X", o.x, "x"],
    ["Y", o.y, "y"],
    ["W", o.width, "width"],
    ["H", o.height, "height"],
    ["°", e.length === 1 ? e[0]?.transform.rotation ?? 0 : 0, "rotation"]
  ];
  for (const [s, a, i] of r) {
    const c = $t(j.positionFields, {
      id: `position-${i}`,
      label: s,
      type: "number",
      scrub: i === "width" || i === "height" ? { min: 1 } : {},
      value: String(Math.round(a * 10) / 10),
      className: "position-field-input",
      disabled: e.some((p) => !yt(p)) || i === "rotation" && e.length > 1,
      onCommit: (p) => {
        const f = Number(p);
        Number.isFinite(f) && !to(t, () => d(f)) && js(dt());
      }
    }), d = (p) => {
      const f = ls(), h = uh(f), m = dt();
      if (h)
        if (i === "x" || i === "y") {
          const g = i === "x" ? p - h.x : 0, b = i === "y" ? p - h.y : 0;
          an("position selection", m.map((w) => ({ op: "move", id: w.id, dx: g, dy: b })));
        } else if (i === "rotation" && m[0])
          ye("rotate layer", { op: "rotate", id: m[0].id, degrees: p });
        else {
          if (i === "width" && m.length === 1 && m[0]?.type === "text") {
            const { id: w, transform: { height: x } } = m[0], C = Math.max(1, p);
            er("resize text box", async (S, k) => {
              const N = await Gh(S.project, w, p).then((A) => Math.max(1, Math.ceil(A.height)), () => x);
              return Xh(
                S.project,
                tt(S),
                "resize text box",
                [{ op: "resize", id: w, width: C, height: N }],
                Ie(k),
                gt(k)
              );
            });
            return;
          }
          const g = {
            ...h,
            width: i === "width" ? Math.max(1, p) : h.width,
            height: i === "height" ? Math.max(1, p) : h.height
          }, b = [];
          for (const w of f) {
            const x = f.length === 1 ? {
              x: w.x,
              y: w.y,
              width: i === "width" ? g.width : w.width,
              height: i === "height" ? g.height : w.height
            } : wv(w, h, g), C = x.x - w.x, S = x.y - w.y;
            (C || S) && b.push({ op: "move", id: w.layer.id, dx: C, dy: S }), b.push({
              op: "resize",
              id: w.layer.id,
              width: x.width,
              height: x.height
            });
          }
          an("resize selection", b);
        }
    };
    $c.push(c);
  }
}
let $c = [];
function oo(e) {
  const t = e ?? !pa();
  if (Jh(t), !t) return;
  eo("popover"), js(dt());
  const o = j.inspector.querySelector(".position-button")?.getBoundingClientRect(), r = j.inspector.getBoundingClientRect().left + 8, s = j.structure.getBoundingClientRect().left, a = (o?.right ?? r + 320) - 320;
  j.positionPopover.style.left = `${Math.max(r, Math.min(s - 332, a))}px`, j.positionPopover.style.top = `${Math.min(window.innerHeight - 520, (o?.bottom ?? 100) + 8)}px`, j.positionPopover.querySelector("[data-canvas-anchor]")?.focus();
}
const mb = "assemblash-layer-clipboard-v1";
function Qi() {
  if (!y.project || !y.document || jn().length === 0) return !1;
  const e = Le(Me(y.document)), t = new Set(jn()), n = e.filter(({ layer: o, parent: r }) => t.has(o.id) && (!r || !t.has(r))).map(({ layer: o }) => structuredClone(o));
  return sessionStorage.setItem(mb, JSON.stringify({ project: y.project, layers: n })), he(Ge("editor.copiedLayers", n.length)), n.length > 0;
}
function gb() {
  if (!y.project) return null;
  try {
    const e = JSON.parse(sessionStorage.getItem(mb) ?? "null");
    return e?.project === y.project && Array.isArray(e.layers) ? e.layers : null;
  } catch {
    return null;
  }
}
function vb() {
  const e = gb();
  if (!e || !y.project) {
    he(u("editor.nothingToPaste"), "error");
    return;
  }
  an("paste layers", [{
    op: "insertLayerTree",
    sourceProject: y.project,
    layers: e,
    position: { at: "root" },
    offsetX: 20,
    offsetY: 20
  }]);
}
function el(e = "delete selection") {
  const t = dt();
  t.length === 0 || t.some((n) => !yt(n)) || an(e, t.map((n) => ({ op: "delete", id: n.id })));
}
function Qa(e) {
  const t = jn()[0];
  if (!y.document || !t || jn().length !== 1) return;
  const n = (o) => {
    const r = Le(Me(o)), s = r.find(({ layer: f }) => f.id === t);
    if (!s || !yt(s.layer)) return null;
    const a = s.parent ? r.find(({ layer: f }) => f.id === s.parent)?.layer : null, i = a?.type === "group" ? a.children ?? [] : Me(o), c = i.findIndex((f) => f.id === t), d = i.length - 1, p = { front: d, forward: Math.min(d, c + 1), backward: Math.max(0, c - 1), back: 0 }[e];
    return p === c ? null : { op: "reorder", id: t, to: s.parent ? { at: "in", parent: s.parent, index: p } : { at: "root", index: p } };
  };
  !Yt.size && !n(y.document) || ye(`send ${e}`, n);
}
function da(e, t) {
  Dt.open(Zl(dt(), eo("menu")), e, t);
}
function Zl(e, t) {
  const n = e.length > 0 && e.every(yt), o = e.length === 1 ? e[0] : null, r = [], s = (c, d, p, f = !1, h) => {
    r.push({ kind: "item", key: c, icon: d, disabled: f, run: () => {
      to(t, p, h);
    } });
  }, a = () => {
    r.push({ kind: "separator" });
  };
  o?.type === "text" && (s("context.editText", "ph-pencil-simple", () => sr(o.id), !n, "layers"), a()), s("context.cut", "ph-scissors", () => {
    Qi() && el("cut layers");
  }, !n), s("context.copy", "ph-copy", () => {
    Qi();
  }, e.length === 0, "layers"), s("context.paste", "ph-clipboard-text", vb, !gb(), "page"), s("context.duplicate", "ph-copy-simple", () => {
    an("duplicate", e.map((c) => ({ op: "duplicate", id: c.id })));
  }, !n), s("context.delete", "ph-trash", () => el(), !n), a(), s("context.bringFront", "ph-arrow-line-up", () => Qa("front"), !o || !n), s("context.bringForward", "ph-arrow-up", () => Qa("forward"), !o || !n), s("context.sendBackward", "ph-arrow-down", () => Qa("backward"), !o || !n), s("context.sendBack", "ph-arrow-line-down", () => Qa("back"), !o || !n), a(), s("context.group", "ph-stack", () => {
    ye("group", { op: "group", ids: e.map((c) => c.id) });
  }, e.length < 2 || !n), s("context.ungroup", "ph-stack-minus", () => {
    o && ye("ungroup", { op: "ungroup", id: o.id });
  }, o?.type !== "group" || !n);
  const i = e.length > 0 && e.every((c) => c.locked);
  return s(i ? "context.unlock" : "context.lock", i ? "ph-lock-open" : "ph-lock", () => {
    const c = e.filter((d) => !!d.locked === i).map((d) => ({ op: "setLocked", id: d.id, locked: !i }));
    o && c[0] ? ye(i ? "unlock layer" : "lock layer", c[0]) : c.length && an(i ? "unlock layers" : "lock layers", c);
  }, !e.length || e.some((c) => ns(c, !0) !== null)), s(o?.visible === !1 ? "context.show" : "context.hide", o?.visible === !1 ? "ph-eye" : "ph-eye-slash", () => {
    o && ye(o.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: o.id, visible: o.visible === !1 });
  }, !o || !n), s("context.rename", "ph-pencil-simple", () => {
    if (!o) return;
    $o("layers");
    const c = j.layers.querySelector(`[data-id="${CSS.escape(o.id)}"]`);
    c && (c.focus(), c.dispatchEvent(new KeyboardEvent("keydown", { key: "F2", bubbles: !0 })));
  }, !o || !n, "layers"), a(), s("context.alignLeft", "ph-align-left-simple", () => Pr("left"), !n), s("context.alignHorizontalCenters", "ph-align-center-horizontal", () => Pr("centerHorizontal"), !n), s("context.alignRight", "ph-align-right-simple", () => Pr("right"), !n), s("context.alignTop", "ph-align-top-simple", () => Pr("top"), !n), s("context.alignVerticalMiddles", "ph-align-center-vertical", () => Pr("centerVertical"), !n), s("context.alignBottom", "ph-align-bottom-simple", () => Pr("bottom"), !n), s("context.distributeHorizontally", "ph-columns", () => {
    ye("distribute horizontally", { op: "distribute", ids: e.map((c) => c.id), axis: "horizontal" });
  }, !n || e.length < 3), s("context.distributeVertically", "ph-rows", () => {
    ye("distribute vertically", { op: "distribute", ids: e.map((c) => c.id), axis: "vertical" });
  }, !n || e.length < 3), r;
}
function Pr(e) {
  if (!y.document) return;
  const t = dt(), n = t.map((a) => a.id);
  if (t.length !== 1) {
    ye("align selection", { op: "align", ids: n, edge: e });
    return;
  }
  const o = cb(ls());
  if (!o) return;
  let r = 0, s = 0;
  e === "left" && (r = -o.x), e === "centerHorizontal" && (r = y.document.canvas.width / 2 - (o.x + o.width / 2)), e === "right" && (r = y.document.canvas.width - (o.x + o.width)), e === "top" && (s = -o.y), e === "centerVertical" && (s = y.document.canvas.height / 2 - (o.y + o.height / 2)), e === "bottom" && (s = y.document.canvas.height - (o.y + o.height)), (r !== 0 || s !== 0) && ye("align layer to canvas", { op: "move", id: t[0].id, dx: r, dy: s });
}
function tl(e) {
  Xt(), Ve("open", () => La(e), "read");
}
const Ra = /* @__PURE__ */ new Map();
let yb = [];
function Ql(e) {
  return e.record.state.document?.name ?? Ra.get(e.id) ?? e.id;
}
const bb = Z("project-tabs-root"), Yo = new iy(bb, () => !It.active && my()), CP = KE({
  images: Yo,
  activate: (e) => {
    ue.active?.id !== e && (Xt(), Ve("switch tab", () => La(e), "read"));
  },
  close: (e) => {
    Xt(), Ve("close tab", () => NP(e));
  },
  move: (e, t) => {
    ue.move(e, t) && (un(), Xn());
  }
}, bb);
function un() {
  CP.setTabs(ue.all.map((e) => ({
    id: e.id,
    name: Ql(e),
    active: e === ue.active,
    changed: e.changed,
    group: e.group,
    revision: e.record.state.document ? e.record.thumbnailRevision : null
  }))), j.home.setAttribute("aria-pressed", String(ue.active === null));
}
async function EP(e) {
  const n = (await Sx(e)).pages.map((s) => s.project), o = zE(n, ue.all.map((s) => s.id));
  if (o.kind === "empty") {
    he(u("pageSets.empty", { set: e }), "error");
    return;
  }
  if (o.kind === "tooMany") {
    he(u("pageSets.tooMany", { set: e, count: o.count, max: o.max }), "error");
    return;
  }
  const r = [];
  try {
    for (const s of o.toOpen) r.push([s, await Kd(s, dr(s))]);
  } catch (s) {
    for (const [a] of r) await Wh(a).catch(() => !1);
    throw s;
  }
  Aa();
  for (const [s, a] of r) {
    const { entry: i } = ue.open(s, () => Fu(s));
    i.record.state.document = a, i.record.thumbnailRevision++;
  }
  ue.arrange(o.order), ue.setGroup(e, o.pages), await ds(ue.find(o.pages[0])), Xn(), he(u("pageSets.opened", { set: e, count: o.pages.length }));
}
let Cd = Promise.resolve();
function wb(e) {
  e.layerQuery = ta, e.historySnapshot = bn, e.activeDock = Qr, e.addSection = j.addPanel.classList.contains("collapsed") ? null : fa, e.templateDraft = Zn.draft(), e.templateOpen = e.addSection === "add-template-section" && j.openTemplates.hidden, Ut?.keep();
}
Pn.configure({
  status: Vu,
  discard: Uv,
  canSave: AE,
  failedWrites: () => ud,
  async save(e, t) {
    const n = await It.outcome("save tabs", async () => {
      if (ud !== t || y.drag || jt || y.editingText || document.querySelector("[data-scrubbing], [data-unapplied-paint]") || [...Zr.values()].some((s) => s.pending))
        throw new Error("unfinished edit");
      Rn(), Ia(), ue.active && wb(ue.active.record);
      const o = xb();
      await Cd, await Uh(o);
      const r = $u(await $h());
      if (r.active !== o.active || JSON.stringify(r.projects) !== JSON.stringify(o.projects))
        throw new Error("the workspace did not confirm the open tabs");
      RE({
        identity: e,
        active: o.active,
        home: !ue.active,
        runs: [...Zr.values()],
        tabs: ue.all.map(({ id: s, changed: a, group: i, record: c }) => {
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
            pageCanvases: [...c.canvasDrafts].filter(([g]) => g !== m),
            template: h ? { ...h, values: [...h.values] } : void 0
          };
        })
      });
    }, { background: !0 });
    if (n.status !== "applied") throw n.error;
  }
});
function xb() {
  const e = ue.serialize();
  return e.active === null && Gt !== null && ue.has(Gt) && (e.active = Gt), e;
}
function Xn() {
  const e = xb();
  Cd = Cd.then(() => Uh(e)).catch((t) => {
    console.error("could not save the open tabs", t);
  });
}
function Aa() {
  HP(), Zi?.();
  const e = ue.active;
  if (!e) return;
  const t = e.record;
  Xt(), Qn.cancel(), Rn(), Ia(), ub(), wb(t), y.drag = null, Dt.close(), oo(!1), Kt(), Sb(), pi++, yd++, xd++, uo.clear();
}
function Sb() {
  Ui(null), mi = null, delete j.canvasImage.dataset.previewName, qi = null, Yn = null, rs();
}
function Xo(e) {
  ue.activate(e?.id ?? null), e && (qd(e.id), Sn.snapshot().visible && (Sn.hide(), fa === "add-fonts-section" && An()), j.canvasEmpty.hidden = !0), Gt = null;
  const t = e?.record;
  if (y = t?.state ?? zu(null), Qv(y.document), Hh(y.project, y.document), ta = t?.layerQuery ?? "", bn = t?.historySnapshot ?? null, Qr = t?.activeDock ?? "layers", t && !ph) {
    ph = !0;
    const n = As("view");
    if ((n === "history" || n === "activity" || n === "properties") && (Qr = n), !ln()) {
      const o = As("drawer");
      o === "closed" ? t.addSection = null : o && ua.some(([r]) => r === o) && (t.addSection = o);
    }
    j.structure.classList.toggle("dock-closed", As("dock") === "closed"), j.dockToggle.setAttribute("aria-expanded", String(tc())), Nd = As("panels") === "hidden";
  }
  if (yr(), Lo.setCurrentProject(e?.id ?? null), t && t.addSection !== void 0) {
    if (t.addSection === null) An();
    else if (t.addSection !== fa || j.addPanel.classList.contains("collapsed")) {
      const n = ua.find(([o]) => o === t.addSection);
      n && ks(n[0], n[2]);
    }
  }
  un();
}
async function La(e) {
  const t = ue.active, n = Gt;
  if (e && !ue.has(e) && !uf()) return;
  if (t && t.id === e) {
    y.selection = [], Kt(), await Ed();
    return;
  }
  if (Aa(), e === null) {
    Xo(null), Hr(), Xn();
    return;
  }
  const o = ue.find(e);
  if (o) {
    await ds(o), Xn();
    return;
  }
  const { entry: r } = ue.open(e, () => Fu(e));
  try {
    Xo(r), await Ed();
  } catch (s) {
    throw ue.close(r.id), Xo(null), Gt = n, t && ue.has(t.id) ? await ds(t).catch(() => Hr()) : Hr(), s;
  }
  un(), Xn();
}
async function ds(e) {
  Xo(e);
  const t = e.record;
  if (!y.document) {
    await Ed(t.templateDraft);
    return;
  }
  try {
    await wt();
  } catch (n) {
    throw mr(y.document), n;
  }
  await Zn.projectChanged(t.templateDraft), t.addSection === "add-template-section" && nc(t.templateOpen), ec(), un(), he(u("projects.opened", { name: Ql(e) }));
}
async function NP(e) {
  const t = ue.find(e);
  if (!t) return;
  const n = Ql(t), o = ue.active === t;
  o && Aa();
  const { next: r } = ue.close(e);
  Gt === e && (Gt = ue.all[0]?.id ?? null), Yo.forget(e), un();
  const s = Ud(e);
  o && await Vy(), await s, qu(e), await Wh(e), o && (r ? await ds(r) : (Xo(null), Hr())), Xn(), he(u("tabs.closed", { name: n }));
}
async function PP(e) {
  const t = ue.find(e);
  if (!t) return;
  const n = ue.active === t;
  n && Aa();
  const { next: o } = ue.close(e);
  Gt === e && (Gt = ue.all[0]?.id ?? null), Yo.forget(e), Ud(e), qu(e), ul(e, null), n && (o ? await ds(o) : (Xo(null), Hr())), un(), Xn();
}
async function TP(e, t, n) {
  const o = n ? { projects: n.tabs.map((s) => s.id), active: n.active } : $u(t);
  for (const s of o.projects)
    if (!(ue.has(s) || e && e.size <= po && !e.has(s)))
      try {
        const a = await Kd(s, await ql(s));
        ma(s, tt({ project: s, document: a.id }));
        const { entry: i } = ue.open(s, () => Fu(s));
        i.record.state.document = a;
        const c = n?.tabs.find((d) => d.id === s && d.document === a.id);
        if (c && n) {
          i.changed = c.changed, i.group = c.group, i.record.state.selection = c.selection, i.record.state.pan = c.pan, i.record.state.zoom = c.zoom === null ? null : Ai(c.zoom), i.record.layerQuery = c.layerQuery, i.record.activeDock = c.activeDock, i.record.addSection = c.addSection, i.record.templateOpen = c.templateOpen, i.record.canvasDrafts = new Map(c.pageCanvases ?? []), c.canvas && i.record.canvasDrafts.set(a.id, c.canvas), c.template && (i.record.templateDraft = { ...c.template, values: new Map(c.template.values) });
          for (const d of n.runs)
            d.capture?.project !== s || d.capture.document !== a.id || !Array.isArray(d.rows) || (d.rows = d.rows.map((p) => ({ ...p, key: ld().key })), Zr.set(Hl(d.capture), d));
        }
      } catch (a) {
        console.error(`could not restore the tab of ${s}`, a);
      }
  if (ue.size === 0) return;
  const r = ue.find(o.active) ?? ue.all[0];
  try {
    await ds(r);
  } catch (s) {
    Rt("open", s);
  }
  un(), Xn();
}
function ec() {
  j.renameProject.disabled = !y.project, j.duplicateProject.disabled = !y.project, j.deleteProject.disabled = !y.project, j.reload.disabled = !y.project;
}
async function Ed(e = null) {
  try {
    await wt();
  } catch (t) {
    const n = t instanceof Ne ? t.details : null, o = n && typeof n.pid == "number" ? n.pid : null;
    if (!(t instanceof Ne) || t.code !== "projectLocked" || o === null || !y.project)
      throw t;
    const r = Ra.get(y.project) ?? y.project;
    if (!window.confirm(u("projects.recoverLockConfirm", { pid: o, tab: r }))) throw t;
    await ax(y.project, o), await wt(), he(u("projects.recovered"));
  }
  if (await Zn.projectChanged(e), ec(), un(), he(u("projects.opened", { name: y.document?.name ?? y.project ?? "" })), y.project)
    try {
      const t = await ix(y.project);
      if (t.reclaimedLock) {
        const { pid: n, host: o } = t.reclaimedLock;
        he(
          u("projects.reclaimedLock", { pid: n, host: o })
        );
      }
    } catch (t) {
      console.error("could not check for an automatically reclaimed lock", t);
    }
}
j.reload.addEventListener("click", () => {
  Ve("reload", async () => {
    await wt(), he(u("projects.refreshed"));
  }, "read");
});
j.newProject.addEventListener("click", () => {
  Lo.setOpen(!1), wy.open();
});
let Gt = null;
async function jb() {
  const e = ue.active;
  e && (Aa(), Xo(null), Gt = e.id, Hr());
}
function lf() {
  if (!ue.active) {
    j.canvasEmpty.scrollTop = 0;
    return;
  }
  Xt(), Ve("home", jb, "read");
}
j.home.addEventListener("click", lf);
Z("home-logo").addEventListener("click", lf);
j.agents.addEventListener("click", () => {
  hd.open();
});
const ua = [
  ["add-text-section", "toolbar.textButton", j.addText],
  ["add-shape-section", "toolbar.elementsButton", j.addShape],
  ["add-upload-section", "toolbar.uploadsButton", j.addImage],
  ["add-template-section", "toolbar.templatesButton", j.templatesToggle],
  ["add-fonts-section", "toolbar.fontsButton", j.addFonts]
];
function kb(e) {
  for (const t of [j.selectTool, j.addText, j.addShape, j.addImage, j.templatesToggle, j.addFonts]) {
    const n = t === e;
    t.classList.toggle("active", n), t.setAttribute("aria-pressed", String(n));
  }
}
let fa = "add-text-section", ph = !1, Nd = !1;
function ln() {
  return window.matchMedia("(max-width: 900px)").matches;
}
function tc() {
  return ln() ? j.structure.classList.contains("mobile-open") : !j.structure.classList.contains("dock-closed");
}
function $n(e) {
  e && Ro(!1, !1), ln() ? j.structure.classList.toggle("mobile-open", e) : (j.structure.classList.toggle("dock-closed", !e), y.project && fs("dock", e ? "open" : "closed")), j.dockToggle.setAttribute("aria-expanded", String(tc()));
}
function Br() {
  return j.workspace.classList.contains("panels-hidden");
}
function Ro(e, t = !0) {
  if (e === Br() || e && j.canvas.hidden) return;
  const n = document.activeElement, o = j.templatesPanel, r = n instanceof HTMLElement && [j.addPanel, j.structure, j.inspector, document.getElementById("selection-tools-root"), j.selectTool.closest(".toolrail"), j.positionPopover, o].some((s) => s?.contains(n));
  j.workspace.classList.toggle("panels-hidden", e), y.project && fs("panels", e ? "hidden" : "shown"), Uw(e), e && (oo(!1), o.classList.contains("open") && (Zn.setOpen(!1), j.openTemplates.hidden = !1), r && (j.canvas.hidden ? j.panelsToggle.getClientRects().length > 0 ? j.panelsToggle : j.home : j.canvas).focus()), t && he(e ? u("panels.hiddenStatus", { keys: zh("panels.toggle") }) : u("panels.shownStatus"));
}
let qs = null;
function ks(e = "add-text-section", t = j.addText) {
  Ro(!1, !1), fa = e, y.project && !ln() && fs("drawer", e), ts.setVisible(e === "add-fonts-section");
  const n = document.activeElement;
  n instanceof HTMLButtonElement && !j.addPanel.contains(n) ? qs = n : (j.addPanel.classList.contains("collapsed") || !qs) && (qs = t), j.addPanel.classList.remove("collapsed"), ln() && $n(!1);
  const o = ua.find(([r]) => r === e)?.[1] ?? "toolbar.textButton";
  j.addPanelTitle.dataset.i18n = o, j.addPanelTitle.textContent = u(o);
  for (const [r] of ua) {
    const s = document.getElementById(r);
    s && (s.hidden = r !== e);
  }
  nc(e === "add-template-section"), j.addPanel.scrollTop = 0, kb(t);
}
function nc(e = !0) {
  const t = e && Zn.isVisible();
  Zn.setOpen(t), j.openTemplates.hidden = t;
}
function An() {
  y.project && !ln() && fs("drawer", "closed"), ts.setVisible(!1), j.addPanel.classList.add("collapsed"), kb(j.selectTool);
}
function MP() {
  const e = qs;
  An(), qs = null, e && e.isConnected && e.getClientRects().length > 0 ? e.focus() : j.canvas.hidden || j.canvas.focus();
}
j.addPanelClose.addEventListener("click", An);
j.addText.addEventListener("click", () => ks("add-text-section", j.addText));
j.addShape.addEventListener("click", () => ks("add-shape-section", j.addShape));
j.addImage.addEventListener("click", () => ks("add-upload-section", j.addImage));
j.templatesToggle.addEventListener("click", () => ks("add-template-section", j.templatesToggle));
j.addFonts.addEventListener("click", () => {
  Ve("fonts", () => ar(), "read");
});
async function ar(e = !1) {
  ks("add-fonts-section", j.addFonts), await ts.reload(), e && ts.focusInstall();
}
async function IP(e) {
  try {
    return ((await Ph()).packs.mono ?? []).find((n) => e.includes(n));
  } catch {
    return;
  }
}
class cf extends Error {
}
async function RP(e) {
  const t = at();
  t && await Ma(`add ${e}`, as(t, []), (n, o) => AP(e, n, o), {
    done: ({ created: n }) => {
      const o = { plain: "text.plain", heading: "text.heading", subheading: "text.subheading", body: "text.body", caption: "text.caption" }[e];
      he(u("editor.addedText", { preset: u(o) }));
      const [r] = n ?? [];
      r && y.selection.join() === r && sr(r);
    },
    // Text needs a font, and this is a browser: sending somebody to a command
    // line for the one thing the page just refused to do is the defect, not
    // the fix. The panel that installs fonts opens instead, on the button,
    // where the full explanation of the install is written.
    onRefusal: (n) => {
      n instanceof cf && ar(!0).catch((o) => Rt("fonts", o));
    }
  });
}
async function AP(e, t, n) {
  const o = await jx(), r = (e === "caption" ? await IP(o) : void 0) ?? o[0];
  if (!r) throw new cf();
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
    tt(t),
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
    Ie(n),
    !1,
    gt(n)
  );
}
async function LP(e, t, n) {
  const o = {
    rect: { width: 320, height: 240 },
    ellipse: { width: 320, height: 240 },
    line: { width: 400, height: 24 }
  }[e], r = {
    x: Math.round((n.canvas.width - o.width) / 2),
    y: Math.round((n.canvas.height - o.height) / 2),
    width: o.width,
    height: o.height
  }, s = e === "line" ? { stroke: { color: py, width: hy } } : { fill: _u }, a = e === "rect" ? { kind: "rect", cornerRadius: 0 } : { kind: e };
  return cr(
    t.project,
    tt(t),
    {
      op: "create",
      position: { at: "root" },
      transform: r,
      type: "shape",
      shape: a,
      ...s
    },
    Ie(n),
    !1,
    gt(n)
  );
}
async function $P(e, t, n) {
  const s = {
    x: Math.round((n.canvas.width - 320) / 2),
    y: Math.round((n.canvas.height - 240) / 2),
    width: 320,
    height: 240
  };
  return cr(
    t.project,
    tt(t),
    {
      op: "create",
      position: { at: "root" },
      transform: s,
      type: "shape",
      shape: { kind: "path", d: e },
      fill: _u
    },
    Ie(n),
    !1,
    gt(n)
  );
}
j.addPanel.addEventListener("click", (e) => {
  const t = e.target, o = t.closest("[data-text-preset]")?.dataset.textPreset, r = at();
  o && RP(o);
  const s = t.closest("[data-shape]")?.dataset.shape;
  if (s === "rect" || s === "ellipse" || s === "line") {
    const a = { rect: "shapes.rectangle", ellipse: "shapes.ellipse", line: "shapes.line" }[s];
    er(
      `add ${s}`,
      (i, c) => LP(s, i, c),
      r,
      () => he(u("editor.addedShape", { kind: u(a) }))
    );
  }
  s === "path" && r && ka("editor.addPathTitle", "editor.pathDataLabel", "editor.addPathButton", (a) => {
    er("add path", (i, c) => $P(a, i, c), r, () => he(u("editor.addedPath")));
  });
});
j.undo.addEventListener("click", () => Cb("undo"));
j.redo.addEventListener("click", () => Cb("redo"));
let hh = !1;
window.addEventListener("click", (e) => {
  const t = e.target instanceof Element && e.target.closest("[data-once]") !== null;
  e.detail <= 1 ? hh = t : (t || hh) && (e.preventDefault(), e.stopImmediatePropagation());
}, !0);
function Cb(e) {
  if (Vo.isOpen() || !y.project) return;
  const t = It.lastWrite, n = Vo.count(), o = [...hi].filter((a) => a.project === y.project).at(-1), r = o && o.direction !== e ? o : null, s = { project: y.project, direction: e, done: !1 };
  hi.add(s), _i(), bs(e, async (a) => {
    t?.failed || Vo.count() !== n || r && !r.done || (await DP(a, e), s.done = Vo.count() === n);
  }).finally(() => {
    hi.delete(s), _i();
  });
}
async function DP(e, t) {
  const n = on.get(e);
  for (let o = 0; o < 2; o++) {
    const r = n?.next(t);
    if (r && "take" in r)
      try {
        return await Nb(e, t, r.take);
      } catch (a) {
        if (!Eb(a)) throw a;
      }
    const s = await Pd(e);
    if (!n?.find(s)) return Td(e, t, s);
  }
  Td(e, t, await Pd(e));
}
function Eb(e) {
  return e instanceof Ne && e.code === "historyStepChanged";
}
async function Pd(e) {
  const t = await Dd(e);
  if (!t || t.undoStep === void 0) throw new Ne("editorTooOld", "no steps", null);
  return t;
}
function Td(e, t, n, o = !1) {
  if (y.project !== e) return;
  const r = t === "undo" ? n.undoStep : n.redoStep;
  if (!r) {
    on.get(e)?.none(t), he(u(t === "undo" ? "steps.nothingToUndo" : "steps.nothingToRedo"));
    return;
  }
  const s = n.pages.findIndex((a) => a.pageId === r.pageId);
  Vo.ask({
    direction: t,
    project: e,
    changed: o,
    transaction: r.transaction,
    text: () => ({
      change: aE(r),
      page: r.pageId === void 0 ? u("steps.pageList") : s < 0 ? u("steps.otherPage") : u("pages.pageName", { index: s + 1 }),
      by: on.get(e)?.isOwn(r.transaction) ? u("activity.you") : iE(r)
    }),
    confirm: () => {
      bs(t, async () => {
        try {
          await Nb(e, t, r.transaction);
        } catch (a) {
          if (!Eb(a)) throw a;
          Td(e, t, await Pd(e), !0);
        }
      });
    }
  }), Ve("follow", () => wt(), "background");
}
async function Nb(e, t, n) {
  const o = jo(), r = tr(), s = y.document && Et(y.document), a = await kx(e, t, n);
  if (await ql(e), y.project !== e) return;
  const i = rt.get(e)?.root, c = i && r ? Cx(i, o, jo(), r, a.pageId ?? null) : null;
  if (c?.list) {
    Ly(e, o, jo()), await wt(c.page), he(u(t === "undo" ? "status.undoPagesDone" : "status.redoPagesDone"));
    return;
  }
  if (he(u(t === "undo" ? "status.undoDone" : "status.redoDone", { version: a.version })), c && c.page !== r) await Wu(c.page);
  else {
    const d = s && a.version === Ie(s) + (t === "undo" ? -1 : 1);
    await Sd(d ? s : null, a, () => wt());
  }
}
j.exportButton.addEventListener("click", () => by.open());
Ex((e, t) => Md(
  e,
  e.type === "image/svg+xml" || e.name.toLowerCase().endsWith(".svg") ? "svg" : "image",
  void 0,
  t || void 0
), at);
Nx(OP);
function OP(e) {
  er(
    "add asset",
    (t, n) => Pb(t, n, e, gt(n)),
    void 0,
    (t) => he(u("uploads.addedVersion", { name: Hx(e), version: t.version }))
  );
}
function Pb(e, t, n, o, r = n.mediaType === "image/svg+xml", s) {
  const { width: a, height: i } = EC(n, t.canvas), c = {
    x: Math.round(s?.x ?? (t.canvas.width - a) / 2),
    y: Math.round(s?.y ?? (t.canvas.height - i) / 2),
    width: a,
    height: i
  };
  return cr(e.project, tt(e), {
    op: "create",
    position: { at: "root" },
    transform: c,
    asset: n.id,
    ...r ? { type: "svg" } : { type: "image", fit: "contain" }
  }, Ie(t), !1, o);
}
async function Tb(e, t, n) {
  const { asset: o, version: r, previousRevision: s, revision: a } = await Od(e.project, tt(e), n);
  if (!s || !a) throw new Ne("editorTooOld", "no revision", null);
  if (r !== Ie(t) || s !== gt(t)) throw new Ne("versionConflict", "edit not made", null);
  return { asset: o, revision: a };
}
function Mb(e, t, n, o, r) {
  return new Promise((s, a) => {
    const i = () => !!(n && y.document && We(t) && !xs(n, Et(y.document)));
    let c = n ? null : as(t, []);
    if (n && !to(n, () => {
      c = as(t, []);
    })) return a(new Error(u(i() ? "status.dialogOld" : y.project === t.project ? "status.editNotSentPage" : "status.editNotSent")));
    Ma(e, c, o, {
      done: r,
      silent: !0,
      onRefusal: (d) => a(new Error(i() ? u("status.dialogOld") : d instanceof Ne ? d.code === "malformedRequest" ? d.message : gs(d) : d instanceof dl ? yy(d) : String(d)))
    }).then((d) => {
      d && s();
    });
  });
}
Z("open-generated").addEventListener("click", () => {
  const e = at();
  if (!e) {
    he(u("generated.needsProject"), "error");
    return;
  }
  gy.insert((t) => Mb("insert generated layer", e, null, async (n, o) => {
    const r = await Px(n.project, tt(n), t, Ie(o), gt(o));
    return { ...r, created: [r.layer] };
  }, (n) => he(u("generated.addedVersion", { version: n.version }))));
});
function Md(e, t, n, o = at()) {
  e && er(t === "svg" ? "add vector" : "add image", async (r, s) => {
    j.uploadFeedback.textContent = u("uploads.uploading", { name: e.name });
    const { asset: a, revision: i } = await Tb(r, s, e);
    return Pb(r, s, a, i, a.mediaType === "image/svg+xml" || t === "svg", n);
  }, o, (r) => {
    he(u("uploads.addedVersion", { name: e.name, version: r.version }));
  }).then((r) => {
    j.uploadFeedback.textContent = u(r ? "uploads.added" : "uploads.failed", { name: e.name });
  });
}
for (const e of ["dragenter", "dragover"])
  j.stageViewport.addEventListener(e, (t) => t.preventDefault());
j.stageViewport.addEventListener("drop", (e) => {
  e.preventDefault();
  const t = e.dataTransfer?.files[0];
  if (!t || !y.document) return;
  const n = j.canvas.getBoundingClientRect();
  if (e.clientX < n.left || e.clientX > n.right || e.clientY < n.top || e.clientY > n.bottom) {
    Md(t, t.type === "image/svg+xml" ? "svg" : "image");
    return;
  }
  const o = {
    x: (e.clientX - n.left) / n.width * y.document.canvas.width - 150,
    y: (e.clientY - n.top) / n.height * y.document.canvas.height - 100
  };
  Md(t, t.type === "image/svg+xml" ? "svg" : "image", o);
});
function $o(e) {
  Qr = e, y.project && fs("view", e), At();
}
j.historyShortcut.addEventListener("click", () => $o("history"));
j.dockToggle.addEventListener("click", () => {
  const e = !tc();
  $n(e), e && (ln() && An(), j.layersTab.focus());
});
j.selectTool.addEventListener("click", () => {
  y.document && (An(), Zn.setOpen(!1), ln() && $n(!1), j.canvas.focus());
});
j.positionClose.addEventListener("click", () => oo(!1));
j.positionPopover.addEventListener("click", (e) => {
  const t = Ot.get("popover");
  !t || !e.target.closest("[data-canvas-anchor], [data-layout]") || to(t, () => zP(e)) || js(dt());
});
function zP(e) {
  const t = e.target.closest(
    "[data-canvas-anchor], [data-layout]"
  ), n = t?.dataset.canvasAnchor;
  if (n && !t.disabled && jn().length > 0 && y.document) {
    const a = ls(), i = cb(a);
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
    for (const m of dt())
      p.push({ op: "move", id: m.id, dx: f - i.x, dy: h - i.y });
    oo(!1), fP(`place layer ${t.title.toLowerCase()}`, p);
    return;
  }
  const o = t?.dataset.layout;
  if (!o || t.disabled || jn().length === 0) return;
  const r = [...jn()];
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
  s && (oo(!1), ye("arrange layers", s));
}
document.addEventListener("pointerdown", (e) => {
  const t = e.target;
  pa() && !j.positionPopover.contains(t) && !j.inspector.contains(t) && oo(!1), Dt.isOpen() && !j.contextMenu.contains(t) && Dt.close();
});
j.openTemplates.addEventListener("click", () => {
  if (!Zn.isVisible()) {
    he(u("editor.noSlotsHint")), An(), $o("properties"), $n(!0);
    return;
  }
  nc(!0), j.templatesPanel.scrollIntoView({ block: "nearest" });
});
j.templatesClose.addEventListener("click", () => nc(!1));
j.zoomOut.addEventListener("click", () => Ss(Pa() / 1.2));
j.zoomIn.addEventListener("click", () => Ss(Pa() * 1.2));
j.zoomValue.addEventListener("click", () => Ss(null));
j.zoom100.addEventListener("click", () => Ss(1));
j.zoomFit.addEventListener("click", () => Ss(null));
j.panelsToggle.addEventListener("click", () => Ro(!Br()));
j.editCanvas.addEventListener("click", () => {
  Dt.close(), y.selection = [], At(), ut(), st(), $o("properties"), Ro(!1, !1), $n(!0);
});
function Ib(e) {
  if (!(e.ctrlKey || e.metaKey) || (e.preventDefault(), y.drag || Qn.active || j.overlay.querySelector(".selection-marquee"))) return;
  const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? e.deltaY * 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? e.deltaY * j.stageViewport.clientHeight : e.deltaY, n = Math.exp(-t * Math.log(1.1) / 100);
  SP(n, e.clientX, e.clientY);
}
j.stageViewport.addEventListener("wheel", Ib, { passive: !1 });
Z("rulers").addEventListener("wheel", (e) => {
  if (e.ctrlKey || e.metaKey) Ib(e);
  else {
    const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? j.stageViewport.clientHeight : 1, [n, o] = e.shiftKey && e.deltaX === 0 ? [e.deltaY, 0] : [e.deltaX, e.deltaY];
    j.stageViewport.scrollBy(n * t, o * t);
  }
}, { passive: !1 });
j.stageViewport.addEventListener("scroll", () => {
  !y.document || j.canvas.hidden || !Ia() || (Ct && (Ct.stale = !0), no(), Ct || ys(!0));
}, { passive: !0 });
function Rb() {
  j.structure.classList.remove("mobile-open"), ln() && (ts.setVisible(!1), j.addPanel.classList.add("collapsed")), j.dockToggle.setAttribute("aria-expanded", String(tc()));
}
const FP = new MutationObserver(Xl);
for (const e of [j.workspace, j.addPanel, j.structure])
  FP.observe(e, { attributes: !0, attributeFilter: ["class"] });
const Dc = j.statusChromeRoot.querySelector(".notice-stack");
Dc && new ResizeObserver(() => {
  const e = Dc.offsetHeight;
  j.workspace.style.setProperty("--notice-height", `${e}px`), j.workspace.toggleAttribute("data-notice", e > 0), Xl();
}).observe(Dc);
window.addEventListener("resize", () => {
  Xl(), Rb();
});
const _P = new ResizeObserver(Xl);
_P.observe(j.stageViewport);
Rb();
let us = !1, $r = null, df = !1, Ab = !1, Vr = null;
window.addEventListener("keydown", (e) => {
  ["Shift", "Control", "Alt", "Meta"].includes(e.key) || (df = !0);
}, { capture: !0 });
window.addEventListener("pointerdown", () => {
  df = !1;
}, { capture: !0 });
window.addEventListener("focusin", () => {
  Ab = df;
}, { capture: !0 });
j.stageViewport.addEventListener("pointermove", (e) => {
  e.pointerType !== "touch" && (Vr = { x: e.clientX, y: e.clientY });
}, { passive: !0 });
j.stageViewport.addEventListener("pointerleave", () => {
  Vr = null;
});
j.canvas.addEventListener("blur", () => {
  delete j.canvas.dataset.pointerFocus;
});
function BP() {
  if (!Vr) return !1;
  const e = document.elementFromPoint(Vr.x, Vr.y);
  return e !== null && j.stageViewport.contains(e);
}
function VP(e) {
  e.pointerType !== "touch" && (Vr = { x: e.clientX, y: e.clientY }), !(!y.document || j.canvas.hidden) && (nl(e.target) || (j.canvas.dataset.pointerFocus = "", document.activeElement !== j.canvas && j.canvas.focus({ preventScroll: !0 })));
}
window.addEventListener("keyup", (e) => {
  rb(e) || e.code === "Space" && (us && e.preventDefault(), us = !1, j.stageViewport.classList.remove("pan-ready"));
});
window.addEventListener("blur", () => {
  us = !1, j.stageViewport.classList.remove("pan-ready"), $r?.();
});
j.stageViewport.addEventListener("pointerdown", (e) => {
  if (VP(e), e.button !== 1 && !(us && e.button === 0)) {
    Rn();
    return;
  }
  e.preventDefault(), e.stopPropagation(), $r?.();
  let t = { x: e.clientX, y: e.clientY };
  j.stageViewport.classList.add("panning");
  const n = (s) => {
    s.pointerId === e.pointerId && (jP(s.clientX - t.x, s.clientY - t.y), t = { x: s.clientX, y: s.clientY });
  }, o = () => {
    window.removeEventListener("pointermove", n), window.removeEventListener("pointerup", r), window.removeEventListener("pointercancel", r), window.removeEventListener("blur", o), j.stageViewport.classList.remove("panning"), $r === o && ($r = null), Ct && (Rn(), no());
  }, r = (s) => {
    if (s.pointerId !== e.pointerId || (o(), e.button !== 0 || s.type !== "pointerup")) return;
    const a = (i) => {
      i.preventDefault(), i.stopPropagation();
    };
    window.addEventListener("click", a, { capture: !0, once: !0 }), window.setTimeout(() => window.removeEventListener("click", a, { capture: !0 }), 0);
  };
  $r = o, window.addEventListener("pointermove", n), window.addEventListener("pointerup", r), window.addEventListener("pointercancel", r), window.addEventListener("blur", o, { once: !0 });
}, { capture: !0 });
const HP = MC(
  j.stage,
  j.overlay,
  () => !!(y.document && !y.drag && !jt && !Qn.active && !y.editingText && !us && !$r && !Dt.isOpen() && !pa()),
  (e, t) => {
    !e.length && !y.selection.length || (y.selection = t ? [.../* @__PURE__ */ new Set([...y.selection, ...e])] : e, At(), st(), ut());
  }
), qP = 'button, a[href], summary, [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="tab"], [role="treeitem"]', Lb = 'dialog, [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]';
function UP(e) {
  if (!y.document || j.canvas.hidden || y.editingText || mt.isOpen() || Dt.isOpen()) return !1;
  const t = e instanceof Element ? e : null;
  return !t || t === document.body || t === document.documentElement ? !0 : nl(t) || t.closest(Lb) ? !1 : t === j.canvas || !Ab && BP() ? !0 : j.stageViewport.contains(t) && !t.closest(qP);
}
function nl(e) {
  const t = e;
  return t ? t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable : !1;
}
function $b() {
  if (y.drag || jt || y.editingText || mt.isOpen() || Wo.isOpen()) return;
  const e = [], t = (a, i, c, d = "commands.actions", p) => {
    const f = Ah.find((h) => h.label === a);
    e.push({
      id: a,
      label: u(a),
      group: u(d),
      icon: i,
      run: c,
      keywords: p,
      hint: f ? zh(f.id) : void 0
    });
  };
  t("projects.newButton", "ph-plus", () => j.newProject.click()), t("settings.openButton", "ph-gear-six", () => j.settings.click()), t("shortcuts.title", "ph-keyboard", Wo.shortcuts), t("agents.dialogTitle", "ph-plugs-connected", () => j.agents.click()), t("fonts.openTools", "ph-text-aa", () => {
    Ve("fonts", () => ar(), "read");
  });
  const n = y.document;
  if (n) {
    t("home.button", "ph-house", lf), t("export.openButton", "ph-export", () => j.exportButton.click()), t("projects.reloadButton", "ph-arrows-clockwise", () => j.reload.click()), j.undo.disabled || t("history.undo", "ph-arrow-counter-clockwise", () => j.undo.click()), j.redo.disabled || t("history.redo", "ph-arrow-clockwise", () => j.redo.click()), t("shortcuts.panelsToggle", "ph-sidebar", () => j.panelsToggle.click());
    const a = `guide ${u("guides.section")}`;
    t("editor.canvasSizeBackground", "ph-frame-corners", () => j.editCanvas.click(), void 0, a), t("guides.add", "ph-line-segments", () => {
      j.editCanvas.click();
      const i = document.querySelector("#guide-new-position");
      i?.focus(), i?.scrollIntoView({ block: "center" });
    }, void 0, a);
    for (const { name: i, label: c, icon: d } of Tx)
      t(c, d, () => ll(i), "view.menu", i === "guides" ? a : void 0);
    for (const [i, c] of [
      ["properties", "properties.tab"],
      ["layers", "layers.tab"],
      ["history", "history.tab"],
      ["activity", "activity.tab"]
    ])
      t(c, "ph-sidebar-simple", () => {
        ln() && An(), $n(!0), $o(i);
      });
    for (const [, i, c] of ua)
      c !== j.addFonts && t(i, "ph-plus", () => c.click());
    for (const i of Zl(dt(), eo("palette")))
      i.kind === "item" && !i.disabled && t(i.key, i.icon, i.run, "editor.selectionTools");
    t("canvas.zoomFitButton", "ph-corners-out", () => j.zoomFit.click(), "canvas.zoomLabel");
    for (const i of [25, 50, 100, 200, 400, 800])
      e.push({
        id: `zoom-${i}`,
        group: u("canvas.zoomLabel"),
        label: `${i}%`,
        icon: "ph-magnifying-glass",
        run: () => Ss(i / 100)
      });
  }
  for (const a of ue.all)
    e.push({
      id: `tab-${a.id}`,
      group: u("commands.open"),
      label: Ql(a),
      icon: "ph-tabs",
      keywords: a.id,
      run: () => {
        a !== ue.active && tl(a.id);
      }
    });
  for (const a of yb) {
    const i = a.name || a.id;
    ue.has(a.id) || e.push({
      id: `project-${a.id}`,
      group: u("projects.recentLabel"),
      label: i,
      keywords: a.id,
      icon: "ph-folder-open",
      run: () => tl(a.id)
    }), a.isTemplate && e.push({
      id: `template-${a.id}`,
      group: u("home.useTemplate"),
      label: i,
      keywords: a.id,
      icon: "ph-copy",
      run: () => ff(a.id, i)
    });
  }
  if (n)
    for (const [a, { layer: i }] of Le(Me(n)).entries())
      e.push({
        id: `layer-${i.id}`,
        group: u("layers.tab"),
        icon: "ph-stack",
        label: Bb(i, a),
        keywords: i.type === "text" ? i.text.slice(0, 160) : i.type,
        run: () => {
          y.document?.id === n.id && Vb(i.id);
        }
      });
  const o = Hu(), r = o?.type === "text" && yt(o), s = Ot.get("palette") ?? null;
  for (const a of vo.families)
    e.push({
      id: `font-${a}`,
      group: u(r ? "commands.font" : "commands.browseFont"),
      label: a,
      icon: "ph-text-aa",
      run: () => {
        r ? o.fontFamily !== a && to(s, () => {
          ye("change font", { op: "update", id: o.id, fontFamily: a });
        }) : Ve("fonts", async () => {
          await ar();
          const i = document.querySelector(`#font-list [data-family="${CSS.escape(a)}"]`);
          i && (i.tabIndex = -1, i.focus());
        }, "read");
      }
    });
  Dt.close(), oo(!1), Wo.open(e);
}
Z("command-palette").addEventListener("click", $b);
window.addEventListener("keydown", (e) => {
  if (Wo.isOpen() || Pn.busy() || e.isComposing || e.defaultPrevented) return;
  if (Qn.active) {
    e.preventDefault(), e.key === "Escape" && Qn.cancel();
    return;
  }
  if (y.drag) {
    rb(e) || e.preventDefault();
    return;
  }
  const t = (f) => Cf(f, e).length > 0, n = e.target instanceof Element && e.target.closest(Lb);
  if (!n && !mt.isOpen() && !y.editingText && !y.drag && !jt && (t("commands") || t("shortcuts") && !nl(e.target))) {
    e.preventDefault(), t("commands") ? $b() : Wo.shortcuts();
    return;
  }
  if (!y.project && e.key !== "Escape" || n && !mt.isOpen() && !Dt.isOpen()) return;
  if (e.key === "Escape" && jt) {
    e.preventDefault(), or();
    return;
  }
  const o = Cf("panels.toggle", e);
  if (o.includes("global")) {
    e.preventDefault(), Ro(!Br());
    return;
  }
  const r = e.target instanceof Element && e.target.matches(Zu) && e.target !== ot, s = (t("undo") || t("redo")) && e.target instanceof Element && (r || e.target.matches("[data-untouched]"));
  if (e.key === "Escape" && r && j.structure.contains(e.target) && !j.canvas.hidden) {
    e.preventDefault(), j.canvas.focus({ preventScroll: !0 });
    return;
  }
  if (nl(e.target) && !s) return;
  if (o.includes("canvas") && e.target === j.canvas && !j.canvas.hidden && !y.editingText && !mt.isOpen() && !Dt.isOpen() && !j.templatesPanel.classList.contains("open") && !(document.activeElement instanceof Element && document.activeElement.closest("[data-resize-handle], .rotation-handle"))) {
    e.preventDefault(), Ro(!Br());
    return;
  }
  if (e.target instanceof Element && e.target.closest("button[data-text-align]") && (e.key === "Enter" || e.code === "Space")) return;
  if (e.code === "Space") {
    if (!UP(e.target)) return;
    us = !0, j.stageViewport.classList.add("pan-ready"), e.preventDefault();
    return;
  }
  if (t("rulers")) {
    if (j.canvas.hidden) return;
    e.preventDefault(), ll("rulers");
    return;
  }
  if (t("undo") || t("redo")) {
    e.preventDefault(), (e.shiftKey ? j.redo : j.undo).click();
    return;
  }
  if (t("copy")) {
    e.preventDefault(), Qi();
    return;
  }
  if (t("cut")) {
    e.preventDefault(), dt().every(yt) && Qi() && el("cut layers");
    return;
  }
  if (t("paste")) {
    e.preventDefault(), vb();
    return;
  }
  if (t("duplicate")) {
    e.preventDefault();
    const f = dt();
    f.length && f.every(yt) && an("duplicate", f.map((h) => ({ op: "duplicate", id: h.id })));
    return;
  }
  if (t("group") || t("ungroup")) {
    e.preventDefault();
    const f = dt();
    if (e.shiftKey) {
      const h = f.length === 1 && f[0]?.type === "group" ? f[0] : null;
      h && ye("ungroup", { op: "ungroup", id: h.id });
    } else f.length > 1 && f.every(yt) && ye("group", { op: "group", ids: f.map((h) => h.id) });
    return;
  }
  if (t("context")) {
    e.preventDefault();
    const f = j.canvas.getBoundingClientRect();
    da(f.left + f.width / 2, f.top + f.height / 2);
    return;
  }
  if (e.key === "Escape") {
    if (Dt.isOpen()) {
      Dt.close(), j.canvas.focus();
      return;
    }
    if (mt.isOpen()) {
      mt.close();
      return;
    }
    if (!j.addPanel.classList.contains("collapsed") && !Br()) {
      e.preventDefault(), MP();
      return;
    }
    y.selection = [], Dt.close(), oo(!1), At(), ut(), st();
    return;
  }
  const a = Hu(), i = dt();
  if (t("edit") && a?.type === "text" && yt(a)) {
    e.preventDefault(), sr(a.id);
    return;
  }
  if (i.length === 0 || i.some((f) => !yt(f))) return;
  if (t("delete")) {
    e.preventDefault(), el();
    return;
  }
  const c = e.shiftKey ? 10 : 1, p = {
    ArrowLeft: [-c, 0],
    ArrowRight: [c, 0],
    ArrowUp: [0, -c],
    ArrowDown: [0, c]
  }[e.key];
  if (p && (t("nudge") || t("nudgeLarge"))) {
    e.preventDefault();
    const f = lb(i.map((m) => m.id)), h = at();
    an("nudge selection", f.map((m) => ({ op: "move", id: m, dx: p[0], dy: p[1] })), h, vr(h, f));
  }
});
function Hr() {
  Xt(), Ro(!1, !1), Hd(null), j.canvas.hidden = !0, j.canvasControlsRoot.hidden = !0, j.canvasHints.hidden = !0, ub(), yP(), Sb(), fa === "add-fonts-section" && An(), Zn.setOpen(!1), j.canvasEmpty.hidden = !1, Sn.show(), ec(), Ar(j.undo, !1), Ar(j.redo, !1), j.version.textContent = "–", At(), ut(), st();
}
function uf() {
  return ue.size < Jr ? !0 : (he(u("home.tabLimit", { max: Jr }), "error"), !1);
}
async function Db(e) {
  try {
    return await oc(e), !0;
  } catch (t) {
    const n = t instanceof Ne ? gs(t) : String(t);
    return he(u("home.createdClosed", { id: e, error: n }), "error"), Sn.refresh(), !1;
  }
}
async function Ob(e, t) {
  try {
    await Promise.all([Vs.pause(e), Yo.pause(e), Ud(e), Vy()]);
    const n = await t();
    return Vs.forget(e), Yo.forget(e), Sn.forget(e), Ra.delete(e), n;
  } catch (n) {
    throw qd(e), Vs.resume(e), Yo.resume(e), n;
  }
}
function zb(e, t) {
  ka("projects.renameTitle", "common.name", "projects.rename", (n) => {
    Ve("rename project", async () => {
      const o = await Ob(e, () => Mx(e, n));
      he(u("projects.renamed", { oldName: t ?? e, newName: n }));
      const r = ue.find(e);
      r && ue.rename(e, o.project) && (r.record.state.project = o.project, DN(e, o.project), qu(e), ul(e, null), Gt === e && (Gt = o.project), qd(o.project), Xn()), await oc(), r && ue.active === r && (Lo.setCurrentProject(o.project), await wt()), un();
    });
  });
}
function ff(e, t) {
  ka("projects.duplicateTitle", "common.name", "projects.duplicate", (n) => {
    Ve("copy project", async () => {
      if (!uf()) return;
      const o = await Ix(e, n);
      await Db(o.id) && he(u("projects.duplicated", { name: t ?? e, newName: o.id }));
    });
  });
}
function Fb(e, t) {
  const n = t && t !== e ? `${t} (${e})` : e, o = u("projects.deleteConfirm", { name: n });
  window.confirm(o) && Ve("delete project", async () => {
    await Ob(e, () => Rx(e)), await PP(e), he(u("projects.deleted", { name: n })), await oc();
  });
}
j.renameProject.addEventListener("click", () => {
  const e = y.project;
  e && (mt.isOpen() && mt.close(), zb(e, y.document?.name ?? null));
});
j.duplicateProject.addEventListener("click", () => {
  const e = y.project;
  e && (mt.isOpen() && mt.close(), ff(e, y.document?.name ?? null));
});
j.deleteProject.addEventListener("click", () => {
  const e = y.project;
  e && (mt.isOpen() && mt.close(), Fb(e, y.document?.name ?? null));
});
function ol(e = po + 1) {
  return cl("", e, { sort: "modified" });
}
async function _b() {
  try {
    Lo.setPageSets(await lx());
  } catch (e) {
    console.error("could not read the page sets", e);
  }
}
async function oc(e, t = !1) {
  e && (j.search.value = "");
  const n = j.search.value.trim(), o = await (n ? cl(n) : ol());
  pf(o.projects, n, o.unreadable), t || (_b(), e ? await La(e) : await Sn.refresh(n ? void 0 : o));
}
function pf(e, t, n = []) {
  Hb = Ou({ projects: [...e], unreadable: [...n] }), t || (yb = e);
  for (const o of e) o.name && Ra.set(o.id, o.name);
  Lo.setProjects(e, t, y.project, n);
}
let rl = [], Vn = [], $a = !1, vi = 0, yi = !1;
function Bb(e, t) {
  if (e.name) return e.name;
  const n = _d(e), o = n === "rect" ? "shapes.rectangle" : n === "ellipse" ? "shapes.ellipse" : n === "path" ? "shapes.path" : n === "line" ? "shapes.line" : e.type === "text" ? "toolbar.textButton" : "editor.layerGeneric";
  return `${u(o)} ${ge(t + 1)}`;
}
function mh(e) {
  const t = /* @__PURE__ */ new Map();
  for (const [n, { layer: o }] of Le(Me(e)).entries())
    t.set(o.id, Bb(o, n));
  return t;
}
function yr() {
  const e = y.document, t = /* @__PURE__ */ new Map();
  function n(o) {
    const r = ue.find(o.project)?.record.state.document;
    if (!(!r || r.id !== o.documentId))
      return t.has(r) || t.set(r, mh(r)), t.get(r);
  }
  Qw({
    agents: rl,
    polling: $a,
    workspace: Fk(Vn, Ra, e ? void 0 : n),
    project: e && y.project ? _k(Vn, y.project, e.id, bn, mh(e)) : []
  });
}
function Id(e) {
  rl = e, _c(e.length);
}
async function gh(e) {
  return y.project !== e.project && await La(e.project), y.project !== e.project ? !1 : !y.document || y.document.id !== e.documentId ? (he(u("activity.layerMissing"), "error"), !1) : !0;
}
function Vb(e) {
  const t = y.document && Ax(y.document, e);
  if (!t) {
    he(u("activity.layerMissing"), "error");
    return;
  }
  y.selection = [e], ut(), st(), At(), ln() && $n(!1), Rn();
  const n = Pa(), o = ws();
  y.pan = {
    x: (j.stageViewport.clientWidth + o.left - o.right) / 2 - (t.x + t.width / 2) * n,
    y: (j.stageViewport.clientHeight + o.top - o.bottom) / 2 - (t.y + t.height / 2) * n
  }, sf(y.pan), no(), j.canvas.focus({ preventScroll: !0 });
}
_w({
  open() {
    if (!y.project) {
      $x();
      return;
    }
    ln() && An(), $n(!0), $o("activity"), document.getElementById("activity-tab")?.focus();
  },
  focus(e) {
    Ve("focus layer", async () => {
      !e.canFocus || !e.layerId || !await gh(e) || Vb(e.layerId);
    }, "read");
  },
  undo(e) {
    Ve("undo agent step", async () => {
      if (!(!e.canUndo || !await gh(e))) {
        try {
          const t = await Lx(e.project, e.transaction, e.version);
          he(u("status.undoDone", { version: t.version }));
        } catch (t) {
          if (t instanceof Ne && (t.code === "agentStepChanged" || t.code === "versionConflict")) {
            await wt(), hf(), he(u("activity.agentStepChanged"), "error");
            return;
          }
          throw t;
        }
        await wt();
      }
    });
  }
});
async function hf() {
  const e = ++vi, t = Vn, n = rl;
  try {
    const o = await Dx();
    if (e !== vi || o.type !== "snapshot") return;
    n === rl && Id(o.agents);
    const r = Vn;
    Vn = zk(o.activity, t, r);
    for (const { id: s, record: a } of ue.all) {
      const i = Vn.find((c) => c.project === s && c.documentId === a.state.document?.id);
      i && !r.some((c) => c.transaction === i.transaction && c.project === s) && Hn(!1, { project: s, documentId: i.documentId, edit: i });
    }
    yr();
  } catch {
    e === vi && $a && qb();
  }
}
function WP(e) {
  switch (e.type) {
    case "agents":
      Id(e.agents), Fx(e.agents);
      return;
    case "snapshot":
      vi++, Id(e.agents), Vn = e.activity.slice().reverse(), Hn(yi), yi && Hs(), yi = !0;
      break;
    case "project": {
      const t = e.activity;
      Vn = Ok(Vn, t);
      const n = y.project === t.project && Eo();
      if (Hn(!1, { project: t.project, documentId: t.documentId, edit: t }), t.project === y.project && y.document && t.documentId !== y.document.id && Hs(), n) return;
      break;
    }
    case "assets":
      Hn(!1, e);
      break;
    case "workspace":
      Hs(), hf(), Hn(!0);
      return;
  }
  yr();
}
let Hb = "", vh = !0;
async function qb() {
  if (vh)
    try {
      const { count: e } = await Ox();
      (!yi || $a) && _c(e);
    } catch (e) {
      e instanceof Ne && e.code.startsWith("http4") && (vh = !1, _c(null));
    }
}
let ot = null;
function KP(e) {
  return e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || e instanceof HTMLElement && e.isContentEditable;
}
document.addEventListener("input", (e) => {
  e.target === j.search || e.target instanceof Node && j.canvasEmpty.contains(e.target) || KP(e.target) && (ot = e.target);
}, !0);
document.addEventListener("change", (e) => {
  e.target === ot && (ot = null);
}, !0);
document.addEventListener("focusout", (e) => {
  e.target === ot && (ot = null);
}, !0);
window.addEventListener("keydown", (e) => {
  e.key !== "Enter" || e.isComposing || e.target !== ot || !(ot instanceof Element) || !ot.matches(Zu) || ot instanceof HTMLTextAreaElement && !(e.ctrlKey || e.metaKey) || (ot = null);
});
function GP() {
  return ot !== document.activeElement && (ot = null), ot instanceof HTMLInputElement && ot.type === "number" && Ut?.form.contains(ot) || ot instanceof Element && ot.closest("#guides-panel") ? !1 : ot !== null;
}
function Ub() {
  return document.visibilityState === "visible" && !Pn.busy() && !Wo.isOpen() && !document.querySelector("[data-scrubbing]") && !y.drag && !jt && !Ct && !y.editingText && !GP() && na() && !document.body.classList.contains("stopped");
}
function Eo() {
  return !pd && Ub();
}
const Ht = /* @__PURE__ */ new Map();
let Da = !1, Rd = 0, Ad, Ld = !1, Rs = 0;
function Hn(e, t) {
  if (na()) {
    if (e)
      for (const { id: n, record: o } of ue.all) {
        const r = o.state.document;
        r && !Ht.has(n) && Ht.set(n, { project: n, documentId: r.id });
      }
    t && ue.has(t.project) && Ht.set(t.project, t), (!t || t.project !== y.project) && (Da = !0, Rd++), rc();
  }
}
function rc(e = 0) {
  Ld || document.visibilityState !== "visible" || !na() || !Da && !Ht.size || (window.clearTimeout(Ad), !e && Eo() ? JP() : Ad = window.setTimeout(() => rc(), e || 100));
}
document.addEventListener("visibilitychange", () => {
  !y.project && document.visibilityState === "visible" ? Hn(!1) : rc(), y.project && document.visibilityState === "visible" && Hs();
});
async function YP(e) {
  const { project: t, documentId: n, edit: o } = e, r = ue.find(t), s = r?.record.state.document;
  if (!r || !s || n !== s.id) return;
  const a = r === ue.active, i = a ? bn : r.record.historySnapshot;
  if (o && o.transaction === i?.entries.at(-1)?.transaction && o.version === Ie(s)) return;
  const c = await It.outcome(a ? "follow" : "follow tab", async () => {
    const d = await ha(t, tt({ project: t, document: n }));
    if (ue.find(t) !== r || d.id !== n) return;
    if (!Ub() || It.size) {
      Ht.get(t) === e && Ht.set(t, { ...e });
      return;
    }
    const p = Ie(s) === Ie(d) && JSON.stringify(s) === JSON.stringify(d);
    if (p) for (const f of [s, Et(s)]) _h(f, gt(d));
    if (r === ue.active)
      p ? Fy() : mr(d), o?.actor.kind === "agent" && o.version === Ie(d) && Ww([...o.created, ...o.changed], o.actor.detail ?? null, p ? s : d);
    else {
      if (p) return;
      const f = r.record;
      f.state.document = d, f.thumbnailRevision++;
      const h = new Set(Le(Me(d)).map(({ layer: m }) => m.id));
      f.state.selection = f.state.selection.filter((m) => h.has(m)), f.historySnapshot = null, ue.markChanged(t), y.project || yr(), un();
    }
  }, { background: !0 });
  if (c.status === "refused") {
    const d = c.error;
    if (d instanceof Ne && d.code === "noSuchProject") {
      Da = !0;
      return;
    }
    if (d instanceof Ne && d.code === "noSuchPage") {
      r === ue.active && vs(t);
      return;
    }
    throw d;
  }
}
async function XP() {
  const e = Rd, t = j.search.value.trim(), n = await ol();
  if (!Eo()) return;
  if (Sn.refresh(n, !0), !j.projectMenu.parentElement.hasAttribute("data-open")) {
    const s = t ? await cl(t) : n;
    if (!Eo() || t !== j.search.value.trim()) return;
    Ou(s) !== Hb && pf(s.projects, t, s.unreadable);
  }
  let o = n.projects, r = po + 1;
  for (; o.length === r && ue.all.some((s) => !o.some((a) => a.id === s.id)); )
    if (r *= 2, o = (await ol(r)).projects, !Eo()) return;
  for (const { id: s, record: a } of ue.all) {
    const i = a.state.document, c = o.find((d) => d.id === s);
    i && c && c.documentId === i.id && c.version !== Ie(i) && !Ht.has(s) && Ht.set(s, { project: s, documentId: i.id });
  }
  e === Rd && (Da = !1);
}
async function JP() {
  Ld = !0;
  try {
    const e = y.project && Ht.get(y.project), t = [...Ht.values()];
    e && t.sort((n, o) => +(o === e) - +(n === e));
    for (const n of t) {
      if (!Eo()) break;
      Ht.get(n.project) === n && (await YP(n), Ht.get(n.project) === n && Eo() && Ht.delete(n.project));
    }
    Da && Eo() && await XP(), Rs = 0;
  } catch {
    Rs = Math.min(5e3, Rs ? Rs * 2 : 300);
  } finally {
    Ld = !1, rc(Rs);
  }
}
const ZP = Bk({
  receive: WP,
  polling(e) {
    $a = e, yr(), Hs();
  },
  poll() {
    document.visibilityState === "visible" && (hf(), Hn(!1), y.project && rt.get(y.project) && vs(y.project));
  }
});
j.shutdown.addEventListener("click", () => {
  window.confirm(u("projects.stopConfirm")) && Ve("stop", async () => {
    await zx(), ZP(), window.clearTimeout(Ad), j.shutdown.disabled = !0, document.body.classList.add("stopped"), he(u("app.stopped"));
  });
});
Ve("start", async () => {
  const [e, t] = await Promise.all([vN, gN]), n = $u(t).projects.length === 0 ? requestAnimationFrame(() => Sn.showLoading()) : null, o = await mN;
  n !== null && cancelAnimationFrame(n), j.shutdown.hidden = !e.canShutdown, os = BC(e.version), Z("setting-version").textContent = e.version, Z("setting-executable").textContent = e.executable ?? "—";
  const r = _b();
  qb(), jy();
  const s = "error" in o ? null : o;
  s && pf(s.projects, "", s.unreadable);
  const a = await LE();
  if (await TP(s ? new Set(s.projects.map((i) => i.id)) : null, t, a?.view), a?.view.home && ue.active && await jb(), ue.active || (un(), ec(), "error" in o ? Sn.showError(o.error) : Sn.show(o)), await Promise.all([r, PN]), a) {
    const i = a.canvasDropped ? ` ${u("updates.canvasDropped")}` : "";
    a.view.tabs.some((c) => ue.find(c.id)?.record.state.document?.id !== c.document) ? he(`${u("updates.partial")}${i}`, "error") : (Uv(), he(
      `${u(a.rolledBack ? "updates.restored" : "updates.completed", { version: e.version })}${i}`,
      a.rolledBack ? "error" : "info"
    ));
  } else he(u("status.ready", { version: e.version }));
}, "read");
