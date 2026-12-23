import { m as hh, n as Rc, c as ro, u as at, a as tl, b as mh, d as _b, O as vi, g as ar, F as Bb, e as Vb, f as gh, A as vh, P as Wt, i as Hb, h as nl, j as Md, C as yh, k as bh, l as wh, R as xh, o as Sh, s as jh, p as qb, q as Ub, r as Wb, t as Kb, v as Gb, w as Yb, x as Xb, y as Jb, z as Zb, B as Qb, D as pf, E as ew, G as nc, H as tw, I as nw, J as ow, K as hf, L as mf, M as rw, N as yi, Q as Ne, S as sw, T as Ie, U as bi, V as aw, W as Xo, X as Id, Y as iw, Z as wi, _ as ol, $ as Ac, a0 as lw, a1 as kh, a2 as cw, a3 as gf, a4 as dw, a5 as uw, a6 as fw, a7 as vf, a8 as Ch, a9 as Eh, aa as Za, ab as mn, ac as pw, ad as hw, ae as Nh, af as mw, ag as Rd, ah as gw, ai as vw, aj as yw, ak as bw, al as ww, am as Ph, an as ir, ao as Ad, ap as xw, aq as rl, ar as Ld, as as Sw, at as Th, au as Os, av as yf, aw as Le, ax as Me, ay as Hs, az as xi, aA as jw, aB as kw, aC as bf, aD as Cw, aE as $d, aF as Ew, aG as Mh, aH as zs, aI as Lc, aJ as sl, aK as Si, aL as zn, aM as Nw, aN as Is, aO as us, aP as Ih, aQ as Pw, aR as Tw, aS as wf, aT as xf, aU as Mw, aV as Iw, aW as Rw, aX as Rh, aY as Jo, aZ as Ah, a_ as Aw, a$ as Sf, b0 as Lw, b1 as $w, b2 as Dw, b3 as Ow, b4 as jf, b5 as zw, b6 as da, b7 as Fw, b8 as Lh, b9 as mt, ba as lr, bb as $h, bc as ua, bd as Dh, be as _w, bf as Oh, bg as al, bh as Bw, bi as Vw, bj as zh, bk as Hw, bl as Dd, bm as qw, bn as cr, bo as Od, bp as Uw, bq as Ww, br as Fh, bs as zd, bt as Kw, bu as Gw, bv as Yw, bw as Fd, bx as Xw, by as Jw, bz as kf, bA as Zw, bB as Qw, bC as _h, bD as ex, bE as tx, bF as Bh, bG as nx, bH as ox, bI as _d, bJ as Vh, bK as Bd, bL as rx, bM as fa, bN as sx, bO as Hh, bP as qh, bQ as ax, bR as ix, bS as Vd, bT as lx, bU as il, bV as cx, bW as dx, bX as ux, bY as Uh, bZ as fx, b_ as px, b$ as hx, c0 as Cf, c1 as mx, c2 as Wh, c3 as Kh, c4 as gx, c5 as vx, c6 as yx, c7 as bx, c8 as wx, c9 as xx, ca as Sx, cb as jx, cc as kx, cd as Cx, ce as Ex, cf as Nx, cg as Px, ch as Tx, ci as Mx, cj as Ix, ck as $c, cl as Rx, cm as Ax, cn as Lx, co as $x, cp as Dx, cq as Ox } from "./chunk-main.js";
import { K as ji, r as v, M as zx, z as ll, p as Hr, t as qn, N as Fx, O as _x, f as be, u as le, C as Gh, F as dr, Q as Hd, j as l, B as ae, a as _e, c as Ke, x as Je, b as ln, S as qt, E as Bx, i as Jn, V as cl, D as ki, P as en, v as Yh, W as Xh, X as Vx, Y as Hx, Z as qx, _ as qd, $ as Ud, U as Mn, a0 as Ro, d as jt, w as zt, g as yt, k as Ze, I as on, a1 as Ci, l as Ux, H as dl, a2 as fs, h as Jh, a3 as Wx, e as ul, A as bn, R as Pr, a4 as Ef, a5 as Qa, L as Zh, m as He, n as Ae, T as J, o as ne, G as Se, a6 as Kx, J as Ei } from "./chunk-mantine-root.js";
import { u as Gx, I as Xt, T as Nf, S as pe } from "./chunk-Title.js";
import { t as f, formatCount as Ge, formatNumber as ge, getLocale as Eo, readNumber as Qh, numberText as Yx, setLocale as Xx } from "./i18n.js";
function Ni(e, t) {
  return (n) => {
    if (typeof n != "string" || n.trim().length === 0) throw new Error(t);
    return `${e}-${n}`;
  };
}
function Jx(e, t) {
  return e in t ? ji(t[e]) : ji(e);
}
function Zx(e, t) {
  const n = e.map((o) => ({
    value: o,
    px: Jx(o, t)
  }));
  return n.sort((o, r) => o.px - r.px), n;
}
function $r(e) {
  return typeof e == "object" && e !== null ? "base" in e ? e.base : void 0 : e;
}
function bo(e, t, n) {
  return t === void 0 && n === void 0 ? e : t !== void 0 && n === void 0 ? Math.max(e, t) : Math.min(t === void 0 && n !== void 0 ? e : Math.max(e, t), n);
}
function Qx(e, t) {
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
function Ir(e) {
  const t = v.useRef(e);
  return v.useEffect(() => {
    t.current = e;
  }), v.useMemo(() => ((...n) => t.current?.(...n)), []);
}
function fl(e, t) {
  const { delay: n, flushOnUnmount: o, leading: r, maxWait: s } = typeof t == "number" ? {
    delay: t,
    flushOnUnmount: !1,
    leading: !1,
    maxWait: void 0
  } : t, a = Ir(e), i = v.useRef(0), c = v.useRef(0), d = v.useRef(null), u = v.useMemo(() => {
    const p = Object.assign((...h) => {
      window.clearTimeout(i.current), d.current = h;
      const m = p._isFirstCall;
      p._isFirstCall = !1;
      function g() {
        window.clearTimeout(i.current), window.clearTimeout(c.current), i.current = 0, c.current = 0, p._isFirstCall = !0, p._hasPendingCallback = !1;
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
        p.flush = S, p.cancel = k, i.current = window.setTimeout(C, n), b();
        return;
      }
      if (r && !m) {
        p._hasPendingCallback = !0;
        const C = () => {
          i.current !== 0 && (g(), a(...h));
        }, S = () => {
          g();
        };
        p.flush = C, p.cancel = S;
        const k = () => {
          g();
        };
        i.current = window.setTimeout(k, n), b();
        return;
      }
      p._hasPendingCallback = !0;
      const w = () => {
        i.current !== 0 && (g(), a(...h));
      }, x = () => {
        g();
      };
      p.flush = w, p.cancel = x, i.current = window.setTimeout(w, n), b();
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
  return v.useEffect(() => () => {
    o ? u.flush() : u.cancel();
  }, [u, o]), u;
}
function e0(e, t) {
  return zx("(prefers-color-scheme: dark)", e === "dark", t) ? "dark" : "light";
}
const t0 = (e) => (e + 1) % 1e6;
function n0() {
  const [, e] = v.useReducer(t0, 0);
  return e;
}
function o0(e, t, n) {
  const o = v.useEffectEvent(t);
  v.useEffect(() => (window.addEventListener(e, o, n), () => window.removeEventListener(e, o, n)), [e]);
}
function em(e) {
  return {
    x: bo(e.x, 0, 1),
    y: bo(e.y, 0, 1)
  };
}
function tm(e, t, n = "ltr") {
  const o = v.useRef(!1), r = v.useRef(!1), s = v.useRef(0), a = v.useRef(null), [i, c] = v.useState(!1);
  return v.useEffect(() => (o.current = !0, () => {
    a.current?.();
  }), []), {
    ref: v.useCallback((d) => {
      const u = ({ x: S, y: k }) => {
        cancelAnimationFrame(s.current), s.current = requestAnimationFrame(() => {
          if (o.current && d) {
            d.style.userSelect = "none";
            const E = d.getBoundingClientRect();
            if (E.width && E.height) {
              const A = bo((S - E.left) / E.width, 0, 1);
              e({
                x: n === "ltr" ? A : 1 - A,
                y: bo((k - E.top) / E.height, 0, 1)
              });
            }
          }
        });
      }, p = () => {
        document.addEventListener("mousemove", w), document.addEventListener("mouseup", g), document.addEventListener("touchmove", C, { passive: !1 }), document.addEventListener("touchend", g);
      }, h = () => {
        document.removeEventListener("mousemove", w), document.removeEventListener("mouseup", g), document.removeEventListener("touchmove", C), document.removeEventListener("touchend", g);
      }, m = () => {
        !r.current && o.current && (r.current = !0, typeof t?.onScrubStart == "function" && t.onScrubStart(), c(!0), p());
      }, g = () => {
        r.current && o.current && (r.current = !1, c(!1), h(), setTimeout(() => {
          typeof t?.onScrubEnd == "function" && t.onScrubEnd();
        }, 0));
      }, b = (S) => {
        m(), S.preventDefault(), w(S);
      }, w = (S) => u({
        x: S.clientX,
        y: S.clientY
      }), x = (S) => {
        S.cancelable && S.preventDefault(), m(), C(S);
      }, C = (S) => {
        S.cancelable && S.preventDefault(), u({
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
function r0(e, t) {
  if (!e || !t) return !1;
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n += 1) if (!Qx(e[n], t[n])) return !1;
  return !0;
}
function s0(e) {
  const t = v.useRef([]), n = v.useRef(0);
  return r0(t.current, e) || (t.current = e, n.current += 1), [n.current];
}
function Pf(e, t) {
  v.useEffect(e, s0(t));
}
function a0(e, t, n = { autoInvoke: !1 }) {
  const o = v.useRef(null), r = Ir(e), s = v.useCallback((...i) => {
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
function i0(e) {
  const t = v.useRef(void 0);
  return v.useEffect(() => {
    t.current = e;
  }, [e]), t.current;
}
function l0() {
  const [e, t] = v.useState(!1);
  return ll(() => {
    t(typeof window < "u" && !c0() && "EyeDropper" in window);
  }, []), {
    supported: e,
    open: v.useCallback((n = {}) => e ? new window.EyeDropper().open(n) : Promise.resolve(void 0), [e])
  };
}
function c0() {
  return navigator.userAgent.includes("OPR");
}
function d0(e, t, n) {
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
function u0() {
  const [e, t] = v.useState(!1);
  return v.useEffect(() => t(!0), []), e;
}
function f0(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function oc(e) {
  return e.current ? e.current.scrollHeight : "auto";
}
function Pi(e) {
  return typeof e == "number" && e > 0;
}
function p0({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    height: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = v.useEffectEvent(() => o?.()), c = v.useEffectEvent(() => n?.()), d = v.useRef(null), [u, p] = v.useState(r ? {} : a), [h, m] = v.useState(r ? "entered" : "exited"), g = (S) => {
    qn.flushSync(() => p(S));
  }, b = (S) => {
    g((k) => ({
      ...k,
      ...S
    }));
  }, w = (S) => {
    const k = e ?? f0(S);
    return { transition: `height ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, x = v.useRef(0);
  Hr(() => {
    x.current += 1;
    const S = x.current, k = () => x.current === S;
    e !== 0 && i(), r ? window.requestAnimationFrame(() => {
      !k() || !d.current || (qn.flushSync(() => m("entering")), b({
        willChange: "height",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !d.current) return;
        const E = oc(d);
        if (!Pi(E)) {
          g({}), m("entered"), c();
          return;
        }
        b({
          ...w(E),
          height: E
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!k() || !d.current) return;
      qn.flushSync(() => m("exiting"));
      const E = oc(d);
      if (!Pi(E)) {
        g(a), m("exited"), c();
        return;
      }
      b({
        ...w(E),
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
  const C = (S) => {
    if (!(S.target !== d.current || S.propertyName !== "height"))
      if (r) {
        const k = oc(d);
        k === u.height ? g({}) : b({ height: k }), m("entered"), c();
      } else u.height === 0 && (g(a), m("exited"), c());
  };
  return {
    state: h,
    getCollapseProps: (S) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: hh(d, S?.ref),
      onTransitionEnd: C,
      style: {
        boxSizing: "border-box",
        ...S?.style,
        ...u
      }
    })
  };
}
function h0(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function rc(e) {
  return e.current ? e.current.scrollWidth : "auto";
}
function m0({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    width: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = v.useEffectEvent(() => o?.()), c = v.useEffectEvent(() => n?.()), d = v.useRef(null), [u, p] = v.useState(r ? {} : a), [h, m] = v.useState(r ? "entered" : "exited"), g = (S) => {
    qn.flushSync(() => p(S));
  }, b = (S) => {
    g((k) => ({
      ...k,
      ...S
    }));
  }, w = (S) => {
    const k = e ?? h0(S);
    return { transition: `width ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, x = v.useRef(0);
  Hr(() => {
    x.current += 1;
    const S = x.current, k = () => x.current === S;
    e !== 0 && i(), r ? window.requestAnimationFrame(() => {
      !k() || !d.current || (qn.flushSync(() => m("entering")), b({
        willChange: "width",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !d.current) return;
        const E = rc(d);
        if (!Pi(E)) {
          g({}), m("entered"), c();
          return;
        }
        b({
          ...w(E),
          width: E
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!k() || !d.current) return;
      qn.flushSync(() => m("exiting"));
      const E = rc(d);
      if (!Pi(E)) {
        g(a), m("exited"), c();
        return;
      }
      b({
        ...w(E),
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
  const C = (S) => {
    if (!(S.target !== d.current || S.propertyName !== "width"))
      if (r) {
        const k = rc(d);
        k === u.width ? g({}) : b({ width: k }), m("entered"), c();
      } else u.width === 0 && (g(a), m("exited"), c());
  };
  return {
    state: h,
    getCollapseProps: (S) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: hh(d, S?.ref),
      onTransitionEnd: C,
      style: {
        boxSizing: "border-box",
        ...S?.style,
        ...u
      }
    })
  };
}
function nm() {
  return typeof process < "u" && process.env, "development";
}
function om(e) {
  const t = /* @__PURE__ */ new Map();
  return (...n) => {
    const o = JSON.stringify(n);
    if (t.has(o)) return t.get(o);
    const r = e(...n);
    return t.set(o, r), r;
  };
}
function g0(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
function ei(e, t = document) {
  const n = t.querySelector(e);
  if (n) return n;
  const o = t.querySelectorAll("*");
  for (let r = 0; r < o.length; r += 1) {
    const s = o[r];
    if (s.shadowRoot) {
      const a = ei(e, s.shadowRoot);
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
function pa(e, t) {
  return typeof e == "boolean" ? e : t.autoContrast;
}
function Tf(e) {
  const t = document.createElement("style");
  return t.setAttribute("data-mantine-styles", "inline"), t.innerHTML = "*, *::before, *::after {transition: none !important;}", t.setAttribute("data-mantine-disable-transition", "true"), e && t.setAttribute("nonce", e), document.head.appendChild(t), () => document.querySelectorAll("[data-mantine-disable-transition]").forEach((o) => o.remove());
}
function v0({ keepTransitions: e } = {}) {
  const t = v.useRef(Rc), n = v.useRef(-1), o = v.use(Fx), r = _x(), s = v.useRef(r?.());
  if (!o) throw new Error("[@mantine/core] MantineProvider was not found in tree");
  const a = (p) => {
    o.setColorScheme(p), t.current = e ? () => {
    } : Tf(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, i = () => {
    o.clearColorScheme(), t.current = e ? () => {
    } : Tf(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, c = e0("light", { getInitialValueInEffect: !1 }), d = o.colorScheme === "auto" ? c : o.colorScheme, u = v.useCallback(() => a(d === "light" ? "dark" : "light"), [a, d]);
  return v.useEffect(() => () => {
    t.current?.(), window.clearTimeout(n.current);
  }, []), {
    colorScheme: o.colorScheme,
    setColorScheme: a,
    clearColorScheme: i,
    toggleColorScheme: u
  };
}
function Ti(e, t) {
  return Array.isArray(e) ? [...e].reduce((n, o) => ({
    ...n,
    ...Ti(o, t)
  }), {}) : typeof e == "function" ? e(t) : e ?? {};
}
const y0 = {
  transitionDuration: 200,
  transitionTimingFunction: "ease",
  animateOpacity: !0,
  orientation: "vertical",
  keepMounted: !0,
  keepMountedMode: "activity"
}, rm = be((e) => {
  const { children: t, expanded: n, transitionDuration: o, transitionTimingFunction: r, style: s, onTransitionEnd: a, onTransitionStart: i, animateOpacity: c, keepMounted: d, keepMountedMode: u, ref: p, orientation: h, ...m } = le("Collapse", y0, e), g = Gh(), b = dr(), w = Hd(), x = b.respectReducedMotion && w ? 0 : o, C = (h === "horizontal" ? m0 : p0)({
    expanded: n,
    transitionDuration: x,
    transitionTimingFunction: r,
    onTransitionEnd: a,
    onTransitionStart: i,
    keepMounted: !1
  });
  if (x === 0)
    return d === !0 && (u === "display-none" || g !== "test") ? u === "display-none" ? /* @__PURE__ */ l.jsx(ae, {
      ...m,
      style: {
        ...Ti(s, b),
        ...n ? {} : { display: "none" }
      },
      ref: p,
      children: t
    }) : /* @__PURE__ */ l.jsx(v.Activity, {
      mode: n ? "visible" : "hidden",
      children: /* @__PURE__ */ l.jsx(ae, {
        ...m,
        style: s,
        ref: p,
        children: t
      })
    }) : n ? /* @__PURE__ */ l.jsx(ae, {
      ...m,
      style: s,
      ref: p,
      children: t
    }) : null;
  const S = C.state === "exited";
  let k;
  return d === !1 ? k = S ? null : t : d === !0 ? k = u === "display-none" ? t : /* @__PURE__ */ l.jsx(v.Activity, {
    mode: S ? "hidden" : "visible",
    children: t
  }) : k = t, /* @__PURE__ */ l.jsx(ae, {
    ...m,
    ...C.getCollapseProps({
      style: {
        opacity: n || !c ? 1 : 0,
        transition: c ? `opacity ${x}ms ${r}` : "none",
        ...Ti(s, b),
        ...d && u === "display-none" && S ? { display: "none" } : {}
      },
      ref: p
    }),
    children: k
  });
});
rm.displayName = "@mantine/core/Collapse";
const [b0, cn] = ro("ScrollArea.Root component was not found in tree");
function No(e, t) {
  const n = v.useEffectEvent(t);
  ll(() => {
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
function w0(e) {
  const { style: t, ...n } = e, o = cn(), [r, s] = v.useState(0), [a, i] = v.useState(0), c = !!(r && a);
  return No(o.scrollbarX, () => {
    const d = o.scrollbarX?.offsetHeight || 0;
    o.onCornerHeightChange(d), i(d);
  }), No(o.scrollbarY, () => {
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
function x0(e) {
  const t = cn(), n = !!(t.scrollbarX && t.scrollbarY);
  return t.type !== "scroll" && n ? /* @__PURE__ */ l.jsx(w0, { ...e }) : null;
}
const S0 = {
  scrollHideDelay: 1e3,
  type: "hover"
};
function sm(e) {
  const { type: t, scrollHideDelay: n, scrollbars: o, getStyles: r, ref: s, ...a } = le("ScrollAreaRoot", S0, e), [i, c] = v.useState(null), [d, u] = v.useState(null), [p, h] = v.useState(null), [m, g] = v.useState(null), [b, w] = v.useState(null), [x, C] = v.useState(0), [S, k] = v.useState(0), [E, A] = v.useState(!1), [O, T] = v.useState(!1), L = at(s, c);
  return /* @__PURE__ */ l.jsx(b0, {
    value: {
      type: t,
      scrollHideDelay: n,
      scrollArea: i,
      viewport: d,
      onViewportChange: u,
      content: p,
      onContentChange: h,
      scrollbarX: m,
      onScrollbarXChange: g,
      scrollbarXEnabled: E,
      onScrollbarXEnabledChange: A,
      scrollbarY: b,
      onScrollbarYChange: w,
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
        "--sa-corner-width": o !== "xy" ? "0px" : `${x}px`,
        "--sa-corner-height": o !== "xy" ? "0px" : `${S}px`
      }
    })
  });
}
sm.displayName = "@mantine/core/ScrollAreaRoot";
function am(e, t) {
  const n = e / t;
  return Number.isNaN(n) ? 0 : n;
}
function pl(e) {
  const t = am(e.viewport, e.content), n = e.scrollbar.paddingStart + e.scrollbar.paddingEnd, o = (e.scrollbar.size - n) * t;
  return Math.max(o, 18);
}
function im(e, t) {
  return (n) => {
    if (e[0] === e[1] || t[0] === t[1]) return t[0];
    const o = (t[1] - t[0]) / (e[1] - e[0]);
    return t[0] + o * (n - e[0]);
  };
}
function j0(e, [t, n]) {
  return Math.min(n, Math.max(t, e));
}
function Mf(e, t, n = "ltr") {
  const o = pl(t), r = t.scrollbar.paddingStart + t.scrollbar.paddingEnd, s = t.scrollbar.size - r, a = t.content - t.viewport, i = s - o, c = j0(e, n === "ltr" ? [0, a] : [a * -1, 0]);
  return im([0, a], [0, i])(c);
}
function k0(e, t, n, o = "ltr") {
  const r = pl(n), s = r / 2, a = t || s, i = r - a, c = n.scrollbar.paddingStart + a, d = n.scrollbar.size - n.scrollbar.paddingEnd - i, u = n.content - n.viewport, p = o === "ltr" ? [0, u] : [u * -1, 0];
  return im([c, d], p)(e);
}
function lm(e, t) {
  return e > 0 && e < t;
}
function ho(e) {
  return e ? parseInt(e, 10) : 0;
}
function Ho(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return (o) => {
    e?.(o), (n === !1 || !o.defaultPrevented) && t?.(o);
  };
}
const [C0, cm] = ro("ScrollAreaScrollbar was not found in tree");
function dm(e) {
  const { sizes: t, hasThumb: n, onThumbChange: o, onThumbPointerUp: r, onThumbPointerDown: s, onThumbPositionChange: a, onDragScroll: i, onWheelScroll: c, onResize: d, ref: u, ...p } = e, h = cn(), [m, g] = v.useState(null), b = at(u, g), w = v.useRef(null), x = v.useRef(""), { viewport: C } = h, S = t.content - t.viewport, k = v.useEffectEvent(c), E = Ir(a), A = fl(d, 10), O = (T) => {
    if (w.current) {
      const L = T.clientX - w.current.left, M = T.clientY - w.current.top;
      i({
        x: L,
        y: M
      });
    }
  };
  return v.useEffect(() => {
    const T = (L) => {
      const M = L.target;
      m?.contains(M) && k(L, S);
    };
    return document.addEventListener("wheel", T, { passive: !1 }), () => document.removeEventListener("wheel", T, { passive: !1 });
  }, [
    C,
    m,
    S
  ]), v.useEffect(E, [t, E]), No(m, A), No(h.content, A), /* @__PURE__ */ l.jsx(C0, {
    value: {
      scrollbar: m,
      hasThumb: n,
      onThumbChange: Ir(o),
      onThumbPointerUp: Ir(r),
      onThumbPositionChange: E,
      onThumbPointerDown: Ir(s)
    },
    children: /* @__PURE__ */ l.jsx("div", {
      ...p,
      ref: b,
      "data-mantine-scrollbar": !0,
      style: {
        position: "absolute",
        ...p.style
      },
      onPointerDown: Ho(e.onPointerDown, (T) => {
        T.preventDefault(), T.button === 0 && (T.target.setPointerCapture(T.pointerId), w.current = m.getBoundingClientRect(), x.current = document.body.style.webkitUserSelect, document.body.style.webkitUserSelect = "none", O(T));
      }),
      onPointerMove: Ho(e.onPointerMove, O),
      onPointerUp: Ho(e.onPointerUp, (T) => {
        const L = T.target;
        L.hasPointerCapture(T.pointerId) && (T.preventDefault(), L.releasePointerCapture(T.pointerId));
      }),
      onLostPointerCapture: () => {
        document.body.style.webkitUserSelect = x.current, w.current = null;
      }
    })
  });
}
const um = (e) => {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = cn(), [i, c] = v.useState(), d = v.useRef(null), u = at(r, d, a.onScrollbarXChange);
  return v.useEffect(() => {
    d.current && c(getComputedStyle(d.current));
  }, [d]), /* @__PURE__ */ l.jsx(dm, {
    "data-orientation": "horizontal",
    ...s,
    ref: u,
    sizes: t,
    style: {
      ...o,
      "--sa-thumb-width": `${pl(t)}px`
    },
    onThumbPointerDown: (p) => e.onThumbPointerDown(p.x),
    onDragScroll: (p) => e.onDragScroll(p.x),
    onWheelScroll: (p, h) => {
      if (a.viewport) {
        const m = a.viewport.scrollLeft + p.deltaX;
        e.onWheelScroll(m), lm(m, h) && p.preventDefault();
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
um.displayName = "@mantine/core/ScrollAreaScrollbarX";
function fm(e) {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = cn(), [i, c] = v.useState(), d = v.useRef(null), u = at(r, d, a.onScrollbarYChange);
  return v.useEffect(() => {
    d.current && c(window.getComputedStyle(d.current));
  }, []), /* @__PURE__ */ l.jsx(dm, {
    ...s,
    "data-orientation": "vertical",
    ref: u,
    sizes: t,
    style: {
      "--sa-thumb-height": `${pl(t)}px`,
      ...o
    },
    onThumbPointerDown: (p) => e.onThumbPointerDown(p.y),
    onDragScroll: (p) => e.onDragScroll(p.y),
    onWheelScroll: (p, h) => {
      if (a.viewport) {
        const m = a.viewport.scrollTop + p.deltaY;
        e.onWheelScroll(m), lm(m, h) && p.preventDefault();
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
fm.displayName = "@mantine/core/ScrollAreaScrollbarY";
function hl(e) {
  const { orientation: t = "vertical", ...n } = e, { dir: o } = tl(), r = cn(), s = v.useRef(null), a = v.useRef(0), [i, c] = v.useState({
    content: 0,
    viewport: 0,
    scrollbar: {
      size: 0,
      paddingStart: 0,
      paddingEnd: 0
    }
  }), d = am(i.viewport, i.content), u = {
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
  }, p = (h, m) => k0(h, a.current, i, m);
  return t === "horizontal" ? /* @__PURE__ */ l.jsx(um, {
    ...u,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const h = r.viewport.scrollLeft, m = Mf(h, i, o);
        s.current.style.transform = `translate3d(${m}px, 0, 0)`;
      }
    },
    onWheelScroll: (h) => {
      r.viewport && (r.viewport.scrollLeft = h);
    },
    onDragScroll: (h) => {
      r.viewport && (r.viewport.scrollLeft = p(h, o));
    }
  }) : t === "vertical" ? /* @__PURE__ */ l.jsx(fm, {
    ...u,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const h = r.viewport.scrollTop, m = Mf(h, i);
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
hl.displayName = "@mantine/core/ScrollAreaScrollbarVisible";
function Wd(e) {
  const t = cn(), { forceMount: n, ...o } = e, [r, s] = v.useState(!1), a = e.orientation === "horizontal", i = fl(() => {
    if (t.viewport) {
      const c = t.viewport.offsetWidth < t.viewport.scrollWidth, d = t.viewport.offsetHeight < t.viewport.scrollHeight;
      s(a ? c : d);
    }
  }, 10);
  return No(t.viewport, i), No(t.content, i), n || r ? /* @__PURE__ */ l.jsx(hl, {
    "data-state": r ? "visible" : "hidden",
    ...o
  }) : null;
}
Wd.displayName = "@mantine/core/ScrollAreaScrollbarAuto";
function pm(e) {
  const { forceMount: t, ...n } = e, o = cn(), [r, s] = v.useState(!1);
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
  }, [o.scrollArea, o.scrollHideDelay]), t || r ? /* @__PURE__ */ l.jsx(Wd, {
    "data-state": r ? "visible" : "hidden",
    ...n
  }) : null;
}
pm.displayName = "@mantine/core/ScrollAreaScrollbarHover";
function E0(e) {
  const { forceMount: t, ...n } = e, o = cn(), r = e.orientation === "horizontal", [s, a] = v.useState("hidden"), i = fl(() => a("idle"), 100);
  return v.useEffect(() => {
    if (s === "idle") {
      const c = window.setTimeout(() => a("hidden"), o.scrollHideDelay);
      return () => window.clearTimeout(c);
    }
  }, [s, o.scrollHideDelay]), v.useEffect(() => {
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
  ]), t || s !== "hidden" ? /* @__PURE__ */ l.jsx(hl, {
    "data-state": s === "hidden" ? "hidden" : "visible",
    ...n,
    onPointerEnter: Ho(e.onPointerEnter, () => a("interacting")),
    onPointerLeave: Ho(e.onPointerLeave, () => a("idle"))
  }) : null;
}
function Dc(e) {
  const { forceMount: t, ...n } = e, o = cn(), { onScrollbarXEnabledChange: r, onScrollbarYEnabledChange: s } = o, a = e.orientation === "horizontal";
  return v.useEffect(() => (a ? r(!0) : s(!0), () => {
    a ? r(!1) : s(!1);
  }), [
    a,
    r,
    s
  ]), o.type === "hover" ? /* @__PURE__ */ l.jsx(pm, {
    ...n,
    forceMount: t
  }) : o.type === "scroll" ? /* @__PURE__ */ l.jsx(E0, {
    ...n,
    forceMount: t
  }) : o.type === "auto" ? /* @__PURE__ */ l.jsx(Wd, {
    ...n,
    forceMount: t
  }) : o.type === "always" ? /* @__PURE__ */ l.jsx(hl, { ...n }) : null;
}
Dc.displayName = "@mantine/core/ScrollAreaScrollbar";
function N0(e, t = () => {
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
function hm(e) {
  const { style: t, ref: n, ...o } = e, r = cn(), s = cm(), { onThumbPositionChange: a } = s, i = at(n, s.onThumbChange), c = v.useRef(void 0), d = fl(() => {
    c.current && (c.current(), c.current = void 0);
  }, 100);
  return v.useEffect(() => {
    const { viewport: u } = r;
    if (u) {
      const p = () => {
        if (d(), !c.current) {
          const h = N0(u, a);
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
    onPointerDownCapture: Ho(e.onPointerDownCapture, (u) => {
      const p = u.target.getBoundingClientRect(), h = u.clientX - p.left, m = u.clientY - p.top;
      s.onThumbPointerDown({
        x: h,
        y: m
      });
    }),
    onPointerUp: Ho(e.onPointerUp, s.onThumbPointerUp)
  });
}
hm.displayName = "@mantine/core/ScrollAreaThumb";
function Oc(e) {
  const { forceMount: t, ...n } = e, o = cm();
  return t || o.hasThumb ? /* @__PURE__ */ l.jsx(hm, { ...n }) : null;
}
Oc.displayName = "@mantine/core/ScrollAreaThumb";
function mm({ children: e, style: t, ref: n, onWheel: o, ...r }) {
  const s = cn(), a = at(n, s.onViewportChange), i = (c) => {
    if (o?.(c), s.scrollbarXEnabled && s.viewport && c.shiftKey) {
      const { scrollTop: d, scrollHeight: u, clientHeight: p, scrollWidth: h, clientWidth: m } = s.viewport, g = d < 1, b = d >= u - p - 1;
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
mm.displayName = "@mantine/core/ScrollAreaViewport";
var Kd = {
  root: "m_d57069b5",
  content: "m_b1336c6",
  viewport: "m_c0783ff9",
  viewportInner: "m_f8f631dd",
  scrollbar: "m_c44ba933",
  thumb: "m_d8b5e363",
  corner: "m_21657268"
};
const gm = {
  scrollHideDelay: 1e3,
  type: "hover",
  scrollbars: "xy"
}, vm = Ke((e, { scrollbarSize: t, overscrollBehavior: n, scrollbars: o }) => {
  let r = n;
  return n && o && (o === "x" ? r = `${n} auto` : o === "y" && (r = `auto ${n}`)), { root: {
    "--scrollarea-scrollbar-size": Je(t),
    "--scrollarea-over-scroll-behavior": r
  } };
}), Ln = be((e) => {
  const t = le("ScrollArea", gm, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, scrollbarSize: i, vars: c, type: d, scrollHideDelay: u, viewportProps: p, viewportRef: h, onScrollPositionChange: m, children: g, offsetScrollbars: b, scrollbars: w, onBottomReached: x, onTopReached: C, onLeftReached: S, onRightReached: k, overscrollBehavior: E, startScrollPosition: A, verticalScrollbarPosition: O, attributes: T, ...L } = t, [M, H] = v.useState(!1), [z, _] = v.useState(!1), [$, q] = v.useState(!1), F = v.useRef(!0), I = v.useRef(!1), N = v.useRef(!0), P = v.useRef(!1), D = _e({
    name: "ScrollArea",
    props: t,
    classes: Kd,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: T,
    vars: c,
    varsResolver: vm
  }), V = v.useRef(null), [R, B] = v.useState(null), X = v.useCallback((re) => {
    B((ce) => ce === re ? ce : re);
  }, []), Q = mh([
    h,
    V,
    X
  ]);
  return No(b === "present" ? R : null, () => {
    const re = V.current;
    re && (_(re.scrollHeight > re.clientHeight), q(re.scrollWidth > re.clientWidth));
  }), ll(() => {
    A && V.current && V.current.scrollTo({
      left: A.x ?? 0,
      top: A.y ?? 0
    });
  }, []), /* @__PURE__ */ l.jsxs(sm, {
    getStyles: D,
    type: d === "never" ? "always" : d,
    scrollHideDelay: u,
    scrollbars: w,
    ...D("root"),
    ...L,
    children: [
      /* @__PURE__ */ l.jsx(mm, {
        ...p,
        ...D("viewport", { style: p?.style }),
        ref: Q,
        "data-offset-scrollbars": b === !0 ? "xy" : b || void 0,
        "data-scrollbars": w || void 0,
        "data-vertical-scrollbar-position": O || void 0,
        "data-horizontal-hidden": b === "present" && !$ ? "true" : void 0,
        "data-vertical-hidden": b === "present" && !z ? "true" : void 0,
        onScroll: (re) => {
          p?.onScroll?.(re), m?.({
            x: re.currentTarget.scrollLeft,
            y: re.currentTarget.scrollTop
          });
          const { scrollTop: ce, scrollHeight: fe, clientHeight: Ee, scrollLeft: oe, scrollWidth: G, clientWidth: ie } = re.currentTarget, me = ce - (fe - Ee) >= -0.8, ve = ce === 0;
          me && !I.current && x?.(), ve && !F.current && C?.(), I.current = me, F.current = ve;
          const te = oe - (G - ie) >= -0.8, K = oe === 0;
          te && !P.current && k?.(), K && !N.current && S?.(), P.current = te, N.current = K;
        },
        children: g
      }),
      (w === "xy" || w === "x") && /* @__PURE__ */ l.jsx(Dc, {
        ...D("scrollbar"),
        orientation: "horizontal",
        "data-vertical-scrollbar-position": O || void 0,
        "data-hidden": d === "never" || b === "present" && !$ ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => H(!0),
        onMouseLeave: () => H(!1),
        children: /* @__PURE__ */ l.jsx(Oc, { ...D("thumb") })
      }),
      (w === "xy" || w === "y") && /* @__PURE__ */ l.jsx(Dc, {
        ...D("scrollbar"),
        orientation: "vertical",
        "data-vertical-scrollbar-position": O || void 0,
        "data-hidden": d === "never" || b === "present" && !z ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => H(!0),
        onMouseLeave: () => H(!1),
        children: /* @__PURE__ */ l.jsx(Oc, { ...D("thumb") })
      }),
      /* @__PURE__ */ l.jsx(x0, {
        ...D("corner"),
        "data-vertical-scrollbar-position": O || void 0,
        "data-hovered": M || void 0,
        "data-hidden": d === "never" || void 0
      })
    ]
  });
});
Ln.displayName = "@mantine/core/ScrollArea";
const Gd = be((e) => {
  const { children: t, classNames: n, styles: o, scrollbarSize: r, scrollHideDelay: s, type: a, dir: i, offsetScrollbars: c, overscrollBehavior: d, viewportRef: u, onScrollPositionChange: p, unstyled: h, variant: m, viewportProps: g, scrollbars: b, style: w, vars: x, onBottomReached: C, onTopReached: S, startScrollPosition: k, verticalScrollbarPosition: E, onOverflowChange: A, ...O } = le("ScrollAreaAutosize", gm, e), T = v.useRef(null), [L, M] = v.useState(null), H = v.useCallback((F) => {
    M((I) => I === F ? I : F);
  }, []), z = mh([
    u,
    T,
    H
  ]), _ = v.useRef(!1), $ = v.useRef(!1), q = v.useEffectEvent(() => {
    const F = T.current;
    if (!F || !A) return;
    const I = F.scrollHeight > F.clientHeight;
    I !== _.current && ($.current ? A(I) : ($.current = !0, I && A(!0)), _.current = I);
  });
  return No(A ? L : null, q), /* @__PURE__ */ l.jsx(ae, {
    ...O,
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
        viewportRef: z,
        onScrollPositionChange: p,
        unstyled: h,
        variant: m,
        viewportProps: g,
        vars: x,
        scrollbars: b,
        onBottomReached: C,
        onTopReached: S,
        startScrollPosition: k,
        verticalScrollbarPosition: E,
        "data-autosize": "true",
        children: t
      })
    })
  });
});
Ln.classes = Kd;
Ln.varsResolver = vm;
Gd.displayName = "@mantine/core/ScrollAreaAutosize";
Gd.classes = Kd;
Ln.Autosize = Gd;
const P0 = {
  duration: 100,
  transition: "fade"
};
function If(e, t) {
  return {
    ...P0,
    ...t,
    ...e
  };
}
const [T0, so] = ro("ModalBase component was not found in tree");
function M0({ opened: e, transitionDuration: t }) {
  const [n, o] = v.useState(e), r = v.useRef(-1), s = Hd() ? 0 : t;
  return v.useEffect(() => (e ? (o(!0), window.clearTimeout(r.current)) : s === 0 ? o(!1) : r.current = window.setTimeout(() => o(!1), s), () => window.clearTimeout(r.current)), [e, s]), n;
}
function I0({ id: e, transitionProps: t, opened: n, trapFocus: o, closeOnEscape: r, onClose: s, returnFocus: a, handledEscapeEvents: i }) {
  const c = ln(e), [d, u] = v.useState(!1), [p, h] = v.useState(!1), m = typeof t?.duration == "number" ? t?.duration : 200, g = M0({
    opened: n,
    transitionDuration: m
  });
  return o0("keydown", (b) => {
    b.key === "Escape" && r && !b.isComposing && n && !i?.has(b) && b.target?.getAttribute("data-mantine-stop-propagation") !== "true" && (i?.add(b), s());
  }, { capture: !0 }), _b({
    opened: n,
    shouldReturnFocus: o && a
  }), {
    _id: c,
    titleMounted: d,
    bodyMounted: p,
    shouldLockScroll: g,
    setTitleMounted: u,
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
function ym(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
function R0(e, t, n) {
  if (n || arguments.length === 2) for (var o = 0, r = t.length, s; o < r; o++)
    (s || !(o in t)) && (s || (s = Array.prototype.slice.call(t, 0, o)), s[o] = t[o]);
  return e.concat(s || Array.prototype.slice.call(t));
}
var ti = "right-scroll-bar-position", ni = "width-before-scroll-bar", A0 = "with-scroll-bars-hidden", L0 = "--removed-body-scroll-bar-size";
function sc(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function $0(e, t) {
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
var D0 = typeof window < "u" ? v.useLayoutEffect : v.useEffect, Rf = /* @__PURE__ */ new WeakMap();
function O0(e, t) {
  var n = $0(null, function(o) {
    return e.forEach(function(r) {
      return sc(r, o);
    });
  });
  return D0(function() {
    var o = Rf.get(n);
    if (o) {
      var r = new Set(o), s = new Set(e), a = n.current;
      r.forEach(function(i) {
        s.has(i) || sc(i, null);
      }), s.forEach(function(i) {
        r.has(i) || sc(i, a);
      });
    }
    Rf.set(n, e);
  }, [e]), n;
}
function z0(e) {
  return e;
}
function F0(e, t) {
  t === void 0 && (t = z0);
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
function _0(e) {
  e === void 0 && (e = {});
  var t = F0(null);
  return t.options = Nn({ async: !0, ssr: !1 }, e), t;
}
var bm = function(e) {
  var t = e.sideCar, n = ym(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var o = t.read();
  if (!o)
    throw new Error("Sidecar medium not found");
  return v.createElement(o, Nn({}, n));
};
bm.isSideCarExport = !0;
function B0(e, t) {
  return e.useMedium(t), bm;
}
var wm = _0(), ac = function() {
}, ml = v.forwardRef(function(e, t) {
  var n = v.useRef(null), o = v.useState({
    onScrollCapture: ac,
    onWheelCapture: ac,
    onTouchMoveCapture: ac
  }), r = o[0], s = o[1], a = e.forwardProps, i = e.children, c = e.className, d = e.removeScrollBar, u = e.enabled, p = e.shards, h = e.sideCar, m = e.noRelative, g = e.noIsolation, b = e.inert, w = e.allowPinchZoom, x = e.as, C = x === void 0 ? "div" : x, S = e.gapMode, k = ym(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), E = h, A = O0([n, t]), O = Nn(Nn({}, k), r);
  return v.createElement(
    v.Fragment,
    null,
    u && v.createElement(E, { sideCar: wm, removeScrollBar: d, shards: p, noRelative: m, noIsolation: g, inert: b, setCallbacks: s, allowPinchZoom: !!w, lockRef: n, gapMode: S }),
    a ? v.cloneElement(v.Children.only(i), Nn(Nn({}, O), { ref: A })) : v.createElement(C, Nn({}, O, { className: c, ref: A }), i)
  );
});
ml.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
ml.classNames = {
  fullWidth: ni,
  zeroRight: ti
};
var V0 = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function H0() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = V0();
  return t && e.setAttribute("nonce", t), e;
}
function q0(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function U0(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var W0 = function() {
  var e = 0, t = null;
  return {
    add: function(n) {
      e == 0 && (t = H0()) && (q0(t, n), U0(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, K0 = function() {
  var e = W0();
  return function(t, n) {
    v.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && n]);
  };
}, xm = function() {
  var e = K0(), t = function(n) {
    var o = n.styles, r = n.dynamic;
    return e(o, r), null;
  };
  return t;
}, G0 = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, ic = function(e) {
  return parseInt(e || "", 10) || 0;
}, Y0 = function(e) {
  var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], o = t[e === "padding" ? "paddingTop" : "marginTop"], r = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [ic(n), ic(o), ic(r)];
}, X0 = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return G0;
  var t = Y0(e), n = document.documentElement.clientWidth, o = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, o - n + t[2] - t[0])
  };
}, J0 = xm(), Dr = "data-scroll-locked", Z0 = function(e, t, n, o) {
  var r = e.left, s = e.top, a = e.right, i = e.gap;
  return n === void 0 && (n = "margin"), `
  .`.concat(A0, ` {
   overflow: hidden `).concat(o, `;
   padding-right: `).concat(i, "px ").concat(o, `;
  }
  body[`).concat(Dr, `] {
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
  
  .`).concat(ti, ` {
    right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(ni, ` {
    margin-right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(ti, " .").concat(ti, ` {
    right: 0 `).concat(o, `;
  }
  
  .`).concat(ni, " .").concat(ni, ` {
    margin-right: 0 `).concat(o, `;
  }
  
  body[`).concat(Dr, `] {
    `).concat(L0, ": ").concat(i, `px;
  }
`);
}, Af = function() {
  var e = parseInt(document.body.getAttribute(Dr) || "0", 10);
  return isFinite(e) ? e : 0;
}, Q0 = function() {
  v.useEffect(function() {
    return document.body.setAttribute(Dr, (Af() + 1).toString()), function() {
      var e = Af() - 1;
      e <= 0 ? document.body.removeAttribute(Dr) : document.body.setAttribute(Dr, e.toString());
    };
  }, []);
}, eS = function(e) {
  var t = e.noRelative, n = e.noImportant, o = e.gapMode, r = o === void 0 ? "margin" : o;
  Q0();
  var s = v.useMemo(function() {
    return X0(r);
  }, [r]);
  return v.createElement(J0, { styles: Z0(s, !t, r, n ? "" : "!important") });
}, zc = !1;
if (typeof window < "u")
  try {
    var Da = Object.defineProperty({}, "passive", {
      get: function() {
        return zc = !0, !0;
      }
    });
    window.addEventListener("test", Da, Da), window.removeEventListener("test", Da, Da);
  } catch {
    zc = !1;
  }
var xr = zc ? { passive: !1 } : !1, tS = function(e) {
  return e.tagName === "TEXTAREA";
}, Sm = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var n = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    n[t] !== "hidden" && // contains scroll inside self
    !(n.overflowY === n.overflowX && !tS(e) && n[t] === "visible")
  );
}, nS = function(e) {
  return Sm(e, "overflowY");
}, oS = function(e) {
  return Sm(e, "overflowX");
}, Lf = function(e, t) {
  var n = t.ownerDocument, o = t;
  do {
    typeof ShadowRoot < "u" && o instanceof ShadowRoot && (o = o.host);
    var r = jm(e, o);
    if (r) {
      var s = km(e, o), a = s[1], i = s[2];
      if (a > i)
        return !0;
    }
    o = o.parentNode;
  } while (o && o !== n.body);
  return !1;
}, rS = function(e) {
  var t = e.scrollTop, n = e.scrollHeight, o = e.clientHeight;
  return [
    t,
    n,
    o
  ];
}, sS = function(e) {
  var t = e.scrollLeft, n = e.scrollWidth, o = e.clientWidth;
  return [
    t,
    n,
    o
  ];
}, jm = function(e, t) {
  return e === "v" ? nS(t) : oS(t);
}, km = function(e, t) {
  return e === "v" ? rS(t) : sS(t);
}, aS = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, iS = function(e, t, n, o, r) {
  var s = aS(e, window.getComputedStyle(t).direction), a = s * o, i = n.target, c = t.contains(i), d = !1, u = a > 0, p = 0, h = 0;
  do {
    if (!i)
      break;
    var m = km(e, i), g = m[0], b = m[1], w = m[2], x = b - w - s * g;
    (g || x) && jm(e, i) && (p += x, h += g);
    var C = i.parentNode;
    i = C && C.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? C.host : C;
  } while (
    // portaled content
    !c && i !== document.body || // self content
    c && (t.contains(i) || t === i)
  );
  return (u && Math.abs(p) < 1 || !u && Math.abs(h) < 1) && (d = !0), d;
}, Oa = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, $f = function(e) {
  return [e.deltaX, e.deltaY];
}, Df = function(e) {
  return e && "current" in e ? e.current : e;
}, lS = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, cS = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, dS = 0, Sr = [];
function uS(e) {
  var t = v.useRef([]), n = v.useRef([0, 0]), o = v.useRef(), r = v.useState(dS++)[0], s = v.useState(xm)[0], a = v.useRef(e);
  v.useEffect(function() {
    a.current = e;
  }, [e]), v.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(r));
      var b = R0([e.lockRef.current], (e.shards || []).map(Df), !0).filter(Boolean);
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
    var x = Oa(b), C = n.current, S = "deltaX" in b ? b.deltaX : C[0] - x[0], k = "deltaY" in b ? b.deltaY : C[1] - x[1], E, A = b.target, O = Math.abs(S) > Math.abs(k) ? "h" : "v";
    if ("touches" in b && O === "h" && A.type === "range")
      return !1;
    var T = window.getSelection(), L = T && T.anchorNode, M = L ? L === A || L.contains(A) : !1;
    if (M)
      return !1;
    var H = Lf(O, A);
    if (!H)
      return !0;
    if (H ? E = O : (E = O === "v" ? "h" : "v", H = Lf(O, A)), !H)
      return !1;
    if (!o.current && "changedTouches" in b && (S || k) && (o.current = E), !E)
      return !0;
    var z = o.current || E;
    return iS(z, w, b, z === "h" ? S : k);
  }, []), c = v.useCallback(function(b) {
    var w = b;
    if (!(!Sr.length || Sr[Sr.length - 1] !== s)) {
      var x = "deltaY" in w ? $f(w) : Oa(w), C = t.current.filter(function(E) {
        return E.name === w.type && (E.target === w.target || w.target === E.shadowParent) && lS(E.delta, x);
      })[0];
      if (C && C.should) {
        w.cancelable && w.preventDefault();
        return;
      }
      if (!C) {
        var S = (a.current.shards || []).map(Df).filter(Boolean).filter(function(E) {
          return E.contains(w.target);
        }), k = S.length > 0 ? i(w, S[0]) : !a.current.noIsolation;
        k && w.cancelable && w.preventDefault();
      }
    }
  }, []), d = v.useCallback(function(b, w, x, C) {
    var S = { name: b, delta: w, target: x, should: C, shadowParent: fS(x) };
    t.current.push(S), setTimeout(function() {
      t.current = t.current.filter(function(k) {
        return k !== S;
      });
    }, 1);
  }, []), u = v.useCallback(function(b) {
    n.current = Oa(b), o.current = void 0;
  }, []), p = v.useCallback(function(b) {
    d(b.type, $f(b), b.target, i(b, e.lockRef.current));
  }, []), h = v.useCallback(function(b) {
    d(b.type, Oa(b), b.target, i(b, e.lockRef.current));
  }, []);
  v.useEffect(function() {
    return Sr.push(s), e.setCallbacks({
      onScrollCapture: p,
      onWheelCapture: p,
      onTouchMoveCapture: h
    }), document.addEventListener("wheel", c, xr), document.addEventListener("touchmove", c, xr), document.addEventListener("touchstart", u, xr), function() {
      Sr = Sr.filter(function(b) {
        return b !== s;
      }), document.removeEventListener("wheel", c, xr), document.removeEventListener("touchmove", c, xr), document.removeEventListener("touchstart", u, xr);
    };
  }, []);
  var m = e.removeScrollBar, g = e.inert;
  return v.createElement(
    v.Fragment,
    null,
    g ? v.createElement(s, { styles: cS(r) }) : null,
    m ? v.createElement(eS, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function fS(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const pS = B0(wm, uS);
var Cm = v.forwardRef(function(e, t) {
  return v.createElement(ml, Nn({}, e, { ref: t, sideCar: pS }));
});
Cm.classNames = ml.classNames;
function Em({ keepMounted: e, keepMountedMode: t = "activity", opened: n, onClose: o, id: r, transitionProps: s, onExitTransitionEnd: a, onEnterTransitionEnd: i, trapFocus: c, closeOnEscape: d, returnFocus: u, closeOnClickOutside: p, withinPortal: h, portalProps: m, lockScroll: g, children: b, zIndex: w, shadow: x, padding: C, __vars: S, unstyled: k, removeScrollProps: E, __handledEscapeEvents: A, ...O }) {
  const { _id: T, titleMounted: L, bodyMounted: M, shouldLockScroll: H, setTitleMounted: z, setBodyMounted: _ } = I0({
    id: r,
    transitionProps: s,
    opened: n,
    trapFocus: c,
    closeOnEscape: d,
    onClose: o,
    returnFocus: u,
    handledEscapeEvents: A
  }), { key: $, ...q } = E || {};
  return /* @__PURE__ */ l.jsx(vi, {
    ...m,
    withinPortal: h,
    children: /* @__PURE__ */ l.jsx(T0, {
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
        getTitleId: () => `${T}-title`,
        getBodyId: () => `${T}-body`,
        titleMounted: L,
        bodyMounted: M,
        setTitleMounted: z,
        setBodyMounted: _,
        trapFocus: c,
        closeOnEscape: d,
        zIndex: w,
        unstyled: k
      },
      children: /* @__PURE__ */ l.jsx(Cm, {
        enabled: H && g,
        ...q,
        children: /* @__PURE__ */ l.jsx(ae, {
          ...O,
          id: T,
          __vars: {
            ...S,
            "--mb-z-index": (w || ar("modal")).toString(),
            "--mb-shadow": Bx(x),
            "--mb-padding": qt(C)
          },
          children: b
        })
      }, $)
    })
  });
}
Em.displayName = "@mantine/core/ModalBase";
function hS() {
  const e = so();
  return v.useEffect(() => (e.setBodyMounted(!0), () => e.setBodyMounted(!1)), []), e.getBodyId();
}
var qr = {
  title: "m_615af6c9",
  header: "m_b5489c3c",
  inner: "m_60c222c7",
  content: "m_fd1ab0aa",
  close: "m_606cb269",
  body: "m_5df29311"
};
function Nm({ className: e, ...t }) {
  const n = hS(), o = so();
  return /* @__PURE__ */ l.jsx(ae, {
    id: n,
    className: Jn({ [qr.body]: !o.unstyled }, e),
    ...t
  });
}
Nm.displayName = "@mantine/core/ModalBaseBody";
function Pm({ className: e, onClick: t, ...n }) {
  const o = so();
  return /* @__PURE__ */ l.jsx(cl, {
    ...n,
    onClick: (r) => {
      o.onClose(), t?.(r);
    },
    className: Jn({ [qr.close]: !o.unstyled }, e),
    unstyled: o.unstyled
  });
}
Pm.displayName = "@mantine/core/ModalBaseCloseButton";
function Tm({ transitionProps: e, className: t, innerProps: n, onKeyDown: o, style: r, ref: s, ...a }) {
  const i = so();
  return /* @__PURE__ */ l.jsx(ki, {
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
      className: Jn({ [qr.inner]: !i.unstyled }, n.className),
      children: /* @__PURE__ */ l.jsx(Bb, {
        active: i.opened && i.trapFocus,
        innerRef: s,
        children: /* @__PURE__ */ l.jsx(en, {
          ...a,
          component: "section",
          role: "dialog",
          tabIndex: -1,
          "aria-modal": !0,
          "aria-describedby": i.bodyMounted ? i.getBodyId() : void 0,
          "aria-labelledby": i.titleMounted ? i.getTitleId() : void 0,
          style: [r, c],
          className: Jn({ [qr.content]: !i.unstyled }, t),
          unstyled: i.unstyled,
          children: a.children
        })
      })
    })
  });
}
Tm.displayName = "@mantine/core/ModalBaseContent";
function Mm({ className: e, ...t }) {
  const n = so();
  return /* @__PURE__ */ l.jsx(ae, {
    component: "header",
    className: Jn({ [qr.header]: !n.unstyled }, e),
    ...t
  });
}
Mm.displayName = "@mantine/core/ModalBaseHeader";
const mS = {
  duration: 200,
  timingFunction: "ease",
  transition: "fade"
};
function gS(e) {
  const t = so();
  return {
    ...mS,
    ...t.transitionProps,
    ...e
  };
}
function Im({ onClick: e, transitionProps: t, style: n, visible: o, ...r }) {
  const s = so(), a = gS(t);
  return /* @__PURE__ */ l.jsx(ki, {
    mounted: o !== void 0 ? o : s.opened,
    ...a,
    transition: "fade",
    children: (i) => /* @__PURE__ */ l.jsx(Vb, {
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
Im.displayName = "@mantine/core/ModalBaseOverlay";
function vS() {
  const e = so();
  return v.useEffect(() => (e.setTitleMounted(!0), () => e.setTitleMounted(!1)), []), e.getTitleId();
}
function Rm({ className: e, ...t }) {
  const n = vS(), o = so();
  return /* @__PURE__ */ l.jsx(ae, {
    component: "h2",
    className: Jn({ [qr.title]: !o.unstyled }, e),
    id: n,
    ...t
  });
}
Rm.displayName = "@mantine/core/ModalBaseTitle";
function yS({ children: e }) {
  return /* @__PURE__ */ l.jsx(l.Fragment, { children: e });
}
const bS = {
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
var Am = { root: "m_8bffd616" };
const wo = Yh((e) => {
  const t = le("Flex", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, gap: c, rowGap: d, columnGap: u, align: p, justify: h, wrap: m, direction: g, attributes: b, ...w } = t, x = _e({
    name: "Flex",
    classes: Am,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: i
  }), C = dr(), S = Xh(), k = Vx({
    styleProps: {
      gap: c,
      rowGap: d,
      columnGap: u,
      align: p,
      justify: h,
      wrap: m,
      direction: g
    },
    theme: C,
    data: bS
  }), E = Hx(), A = E && k.hasResponsiveStyles ? qx(k.styles, k.media) : S;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [k.hasResponsiveStyles && /* @__PURE__ */ l.jsx(qd, {
    selector: `.${A}`,
    styles: k.styles,
    media: k.media,
    deduplicate: E
  }), /* @__PURE__ */ l.jsx(ae, {
    ...x("root", {
      className: A,
      style: Ud(k.inlineStyles)
    }),
    ...w
  })] });
});
wo.classes = Am;
wo.displayName = "@mantine/core/Flex";
function wS(e, t) {
  if (!t || !e) return !1;
  let n = t.parentNode;
  for (; n != null; ) {
    if (n === e) return !0;
    n = n.parentNode;
  }
  return !1;
}
function xS({ target: e, parent: t, ref: n, displayAfterTransitionEnd: o, onTransitionStart: r, onTransitionEnd: s }) {
  const a = v.useRef(-1), i = v.useRef(e), [c, d] = v.useState(!1), [u, p] = v.useState(typeof o == "boolean" ? o : !1), h = () => {
    if (!e || !t || !n.current) return;
    const w = e.getBoundingClientRect(), x = t.getBoundingClientRect(), C = t.offsetWidth === 0 ? 1 : x.width / t.offsetWidth, S = t.offsetHeight === 0 ? 1 : x.height / t.offsetHeight, k = window.getComputedStyle(e), E = window.getComputedStyle(t), A = ho(k.borderTopWidth) + ho(E.borderTopWidth), O = ho(k.borderLeftWidth) + ho(E.borderLeftWidth), T = {
      top: (w.top - x.top) / S - A,
      left: (w.left - x.left) / C - O,
      width: w.width / C,
      height: w.height / S
    };
    n.current.style.transform = `translateY(${T.top}px) translateX(${T.left}px)`, n.current.style.width = `${T.width}px`, n.current.style.height = `${T.height}px`;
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
        wS(x.target, t) && (m(), p(!1));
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
  }, [s]), a0(() => {
    nm() !== "test" && d(!0);
  }, 20, { autoInvoke: !0 }), d0((w) => {
    w.forEach((x) => {
      x.type === "attributes" && x.attributeName === "dir" && m();
    });
  }, {
    attributes: !0,
    attributeFilter: ["dir"]
  }, () => document.documentElement), {
    initialized: c,
    hidden: u
  };
}
var Lm = { root: "m_96b553a6" };
const $m = Ke((e, { transitionDuration: t }, { shouldReduceMotion: n }) => ({ root: { "--transition-duration": e.respectReducedMotion && n ? "0ms" : typeof t == "number" ? `${t}ms` : t || "150ms" } })), gl = be((e) => {
  const t = le("FloatingIndicator", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, target: c, parent: d, transitionDuration: u, mod: p, displayAfterTransitionEnd: h, onTransitionStart: m, onTransitionEnd: g, attributes: b, ref: w, ...x } = t, C = Hd(), S = _e({
    name: "FloatingIndicator",
    classes: Lm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: i,
    varsResolver: $m,
    stylesCtx: { shouldReduceMotion: C }
  }), k = v.useRef(null), { initialized: E, hidden: A } = xS({
    target: c,
    parent: d,
    ref: k,
    displayAfterTransitionEnd: h,
    onTransitionStart: m,
    onTransitionEnd: g
  }), O = at(w, k);
  return !c || !d ? null : /* @__PURE__ */ l.jsx(ae, {
    ref: O,
    mod: [{
      initialized: E,
      hidden: A
    }, p],
    ...S("root"),
    ...x
  });
});
gl.displayName = "@mantine/core/FloatingIndicator";
gl.classes = Lm;
gl.varsResolver = $m;
const [SS, Yd] = ro("Accordion component was not found in the tree"), [jS, Dm] = ro("Accordion.Item component was not found in the tree");
var ha = {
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
const Xd = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, chevron: a, icon: i, onClick: c, onKeyDown: d, children: u, disabled: p, mod: h, ...m } = le("AccordionControl", null, e), { value: g } = Dm(), b = Yd(), w = b.isItemActive(g), x = typeof b.order == "number", C = `h${b.order}`, S = /* @__PURE__ */ l.jsxs(Mn, {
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
        disabled: p
      },
      h
    ],
    onClick: (k) => {
      c?.(k), b.onChange(g);
    },
    type: "button",
    disabled: p,
    "aria-expanded": w,
    "aria-controls": b.getRegionId(g),
    id: b.getControlId(g),
    onKeyDown: gh({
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
        children: u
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
Xd.displayName = "@mantine/core/AccordionControl";
Xd.classes = ha;
const Jd = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, value: a, mod: i, ...c } = le("AccordionItem", null, e), d = Yd();
  return /* @__PURE__ */ l.jsx(jS, {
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
Jd.displayName = "@mantine/core/AccordionItem";
Jd.classes = ha;
const Zd = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, keepMounted: i, keepMountedMode: c, ...d } = le("AccordionPanel", null, e), { value: u } = Dm(), p = Yd();
  return /* @__PURE__ */ l.jsx(rm, {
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
Zd.displayName = "@mantine/core/AccordionPanel";
Zd.classes = ha;
const kS = {
  multiple: !1,
  loop: !0,
  disableChevronRotation: !1,
  disableCollapse: !1,
  chevronPosition: "right",
  variant: "default",
  chevronSize: "auto",
  chevronIconSize: 16,
  keepMountedMode: "activity"
}, Om = Ke((e, { transitionDuration: t, chevronSize: n, radius: o }) => ({ root: {
  "--accordion-transition-duration": t === void 0 ? void 0 : `${t}ms`,
  "--accordion-chevron-size": n === void 0 ? void 0 : Je(n),
  "--accordion-radius": o === void 0 ? void 0 : zt(o)
} })), De = Ro((e) => {
  const t = le("Accordion", kS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: c, multiple: d, value: u, defaultValue: p, onChange: h, id: m, loop: g, transitionDuration: b, disableChevronRotation: w, disableCollapse: x, chevronPosition: C, chevronSize: S, order: k, chevron: E, variant: A, radius: O, chevronIconSize: T, attributes: L, keepMounted: M, keepMountedMode: H, ...z } = t, _ = ln(m), [$, q] = jt({
    value: u,
    defaultValue: p,
    finalValue: d ? [] : null,
    onChange: h
  }), F = (P) => Array.isArray($) ? $.includes(P) : P === $, I = (P) => {
    if (!Array.isArray($) && x && P === $) return;
    const D = Array.isArray($) ? $.includes(P) ? $.filter((V) => V !== P) : [...$, P] : P === $ ? null : P;
    q(D);
  }, N = _e({
    name: "Accordion",
    classes: ha,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: L,
    vars: i,
    varsResolver: Om
  });
  return /* @__PURE__ */ l.jsx(SS, {
    value: {
      isItemActive: F,
      onChange: I,
      getControlId: Ni(`${_}-control`, "Accordion.Item component was rendered with invalid value or without value"),
      getRegionId: Ni(`${_}-panel`, "Accordion.Item component was rendered with invalid value or without value"),
      chevron: E === null ? null : E || /* @__PURE__ */ l.jsx(vh, { size: T }),
      transitionDuration: b,
      disableChevronRotation: w,
      chevronPosition: C,
      order: k,
      loop: g,
      getStyles: N,
      variant: A,
      unstyled: a,
      keepMounted: M,
      keepMountedMode: H
    },
    children: /* @__PURE__ */ l.jsx(ae, {
      ...N("root"),
      id: _,
      ...z,
      variant: A,
      "data-accordion": !0,
      children: c
    })
  });
});
De.classes = ha;
De.varsResolver = Om;
De.displayName = "@mantine/core/Accordion";
De.Item = Jd;
De.Panel = Zd;
De.Control = Xd;
De.Chevron = vh;
var zm = {
  root: "m_66836ed3",
  wrapper: "m_a5d60502",
  body: "m_667c2793",
  title: "m_6a03f287",
  label: "m_698f4f23",
  icon: "m_667f2a6a",
  message: "m_7fa78076",
  closeButton: "m_87f54839"
};
const Fm = Ke((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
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
}), ma = be((e) => {
  const t = le("Alert", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, radius: c, color: d, title: u, children: p, id: h, icon: m, withCloseButton: g, onClose: b, closeButtonLabel: w, variant: x, autoContrast: C, role: S, attributes: k, ...E } = t, A = _e({
    name: "Alert",
    classes: zm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    vars: i,
    varsResolver: Fm
  }), O = ln(h), T = u && `${O}-title` || void 0, L = `${O}-body`;
  return /* @__PURE__ */ l.jsx(ae, {
    id: O,
    ...A("root", { variant: x }),
    variant: x,
    ...E,
    role: S || "alert",
    "aria-describedby": p ? L : void 0,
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
          }), p && /* @__PURE__ */ l.jsx("div", {
            id: L,
            ...A("message"),
            "data-variant": x,
            children: p
          })]
        }),
        g && /* @__PURE__ */ l.jsx(cl, {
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
ma.classes = zm;
ma.varsResolver = Fm;
ma.displayName = "@mantine/core/Alert";
function _m(e) {
  return typeof e == "string" ? {
    value: e,
    label: e
  } : typeof e == "object" && "value" in e && !("label" in e) ? {
    value: e.value,
    label: `${e.value}`,
    disabled: e.disabled
  } : typeof e == "object" && "group" in e ? {
    group: e.group,
    items: e.items.map((t) => _m(t))
  } : typeof e == "number" || typeof e == "bigint" || typeof e == "boolean" ? {
    value: e,
    label: `${e}`
  } : e;
}
function Bm(e) {
  return e ? e.map((t) => _m(t)) : [];
}
function Vm(e) {
  return e.reduce((t, n) => "group" in n ? {
    ...t,
    ...Vm(n.items)
  } : (t[`${n.value}`] = n, t), {});
}
var Pt = {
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
const CS = { error: null }, Hm = Ke((e, { size: t, color: n }) => ({ chevron: {
  "--combobox-chevron-size": Ze(t, "combobox-chevron-size"),
  "--combobox-chevron-color": n ? yt(n, e) : void 0
} })), ga = be((e) => {
  const t = le("ComboboxChevron", CS, e), { size: n, error: o, style: r, className: s, classNames: a, styles: i, unstyled: c, vars: d, attributes: u, mod: p, ...h } = t, m = _e({
    name: "ComboboxChevron",
    classes: Pt,
    props: t,
    style: r,
    className: s,
    classNames: a,
    styles: i,
    unstyled: c,
    vars: d,
    varsResolver: Hm,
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
ga.classes = Pt;
ga.varsResolver = Hm;
ga.displayName = "@mantine/core/ComboboxChevron";
const [ES, Jt] = ro("Combobox component was not found in tree");
function qm({ onMouseDown: e, onClick: t, onClear: n, ...o }) {
  return /* @__PURE__ */ l.jsx(on.ClearButton, {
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
qm.displayName = "@mantine/core/ComboboxClearButton";
const Qd = be((e) => {
  const { classNames: t, styles: n, className: o, style: r, hidden: s, ...a } = le("ComboboxDropdown", null, e), i = Jt();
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
Qd.classes = Pt;
Qd.displayName = "@mantine/core/ComboboxDropdown";
const NS = { refProp: "ref" }, Um = be((e) => {
  const { children: t, refProp: n, ref: o } = le("ComboboxDropdownTarget", NS, e);
  if (Jt(), !Hb(t)) throw new Error("Combobox.DropdownTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return /* @__PURE__ */ l.jsx(Wt.Target, {
    ref: o,
    refProp: n,
    children: t
  });
});
Um.displayName = "@mantine/core/ComboboxDropdownTarget";
const eu = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = le("ComboboxEmpty", null, e), i = Jt();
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
eu.classes = Pt;
eu.displayName = "@mantine/core/ComboboxEmpty";
function tu({ onKeyDown: e, onClick: t, withKeyboardNavigation: n, withAriaAttributes: o, withExpandedAttribute: r, targetType: s, autoComplete: a }) {
  const i = Jt(), [c, d] = v.useState(null), u = (m) => {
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
const PS = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, Wm = be((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: c, ...d } = le("ComboboxEventsTarget", PS, e), u = nl(t);
  if (!u) throw new Error("Combobox.EventsTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const p = Jt(), h = tu({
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
    [n]: at(c, p.store.targetRef, Md(u))
  });
});
Wm.displayName = "@mantine/core/ComboboxEventsTarget";
const nu = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = le("ComboboxFooter", null, e), i = Jt();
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
nu.classes = Pt;
nu.displayName = "@mantine/core/ComboboxFooter";
const ou = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, label: i, id: c, ...d } = le("ComboboxGroup", null, e), u = Jt(), p = ln(c), h = i != null && i !== !1 && i !== "";
  return /* @__PURE__ */ l.jsxs(ae, {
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
ou.classes = Pt;
ou.displayName = "@mantine/core/ComboboxGroup";
const ru = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = le("ComboboxHeader", null, e), i = Jt();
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
ru.classes = Pt;
ru.displayName = "@mantine/core/ComboboxHeader";
function Km({ value: e, valuesDivider: t = ",", ...n }) {
  return /* @__PURE__ */ l.jsx("input", {
    type: "hidden",
    value: Array.isArray(e) ? e.join(t) : e ? `${e}` : "",
    ...n
  });
}
Km.displayName = "@mantine/core/ComboboxHiddenInput";
const su = be((e) => {
  const t = le("ComboboxOption", null, e), { classNames: n, className: o, style: r, styles: s, vars: a, onClick: i, id: c, active: d, onMouseDown: u, onMouseOver: p, disabled: h, selected: m, mod: g, ...b } = t, w = Jt(), x = v.useId(), C = c || x;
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
      S.preventDefault(), u?.(S);
    },
    onMouseOver: (S) => {
      w.resetSelectionOnOptionHover && w.store.resetSelectedOption(), p?.(S);
    }
  });
});
su.classes = Pt;
su.displayName = "@mantine/core/ComboboxOption";
const au = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, id: s, onMouseDown: a, labelledBy: i, ...c } = le("ComboboxOptions", null, e), d = Jt(), u = ln(s);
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
    onMouseDown: (p) => {
      p.preventDefault(), a?.(p);
    }
  });
});
au.classes = Pt;
au.displayName = "@mantine/core/ComboboxOptions";
const TS = {
  withAriaAttributes: !0,
  withKeyboardNavigation: !0
}, iu = be((e) => {
  const { classNames: t, styles: n, unstyled: o, vars: r, withAriaAttributes: s, onKeyDown: a, onClick: i, withKeyboardNavigation: c, size: d, ref: u, ...p } = le("ComboboxSearch", TS, e), h = Jt(), m = h.getStyles("search"), g = tu({
    targetType: "input",
    withAriaAttributes: s,
    withKeyboardNavigation: c,
    withExpandedAttribute: !1,
    onKeyDown: a,
    onClick: i,
    autoComplete: "off"
  });
  return /* @__PURE__ */ l.jsx(on, {
    ref: at(u, h.store.searchRef),
    classNames: [{ input: m.className }, t],
    styles: [{ input: m.style }, n],
    size: d || h.size,
    ...g,
    ...p,
    __staticSelector: "Combobox"
  });
});
iu.classes = Pt;
iu.displayName = "@mantine/core/ComboboxSearch";
const MS = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, Gm = be((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: c, ...d } = le("ComboboxTarget", MS, e), u = nl(t);
  if (!u) throw new Error("Combobox.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const p = Jt(), h = tu({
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
  return /* @__PURE__ */ l.jsx(Wt.Target, {
    refProp: n,
    ref: at(c, p.store.targetRef),
    children: m
  });
});
Gm.displayName = "@mantine/core/ComboboxTarget";
function IS(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function RS(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function AS(e) {
  for (let t = 0; t < e.length; t += 1) if (!e[t].hasAttribute("data-combobox-disabled")) return t;
  return -1;
}
function lu({ defaultOpened: e, opened: t, onOpenedChange: n, onDropdownClose: o, onDropdownOpen: r, loop: s = !0, scrollBehavior: a = "instant" } = {}) {
  const [i, c] = jt({
    value: t,
    defaultValue: e,
    finalValue: !1,
    onChange: n
  }), d = v.useRef(null), u = v.useRef(-1), p = v.useRef(null), h = v.useRef(null), m = v.useRef(-1), g = v.useRef(-1), b = v.useRef(-1), w = v.useCallback((F = "unknown") => {
    i || (c(!0), r?.(F));
  }, [
    c,
    r,
    i
  ]), x = v.useCallback((F = "unknown") => {
    i && (c(!1), o?.(F));
  }, [
    c,
    o,
    i
  ]), C = v.useCallback((F = "unknown") => {
    i ? x(F) : w(F);
  }, [
    x,
    w,
    i
  ]), S = v.useCallback(() => {
    const F = En(h.current);
    ei(`#${d.current} [data-combobox-selected]`, F)?.removeAttribute("data-combobox-selected");
  }, []), k = v.useCallback((F) => {
    const I = En(h.current), N = ei(`#${d.current}`, I), P = N ? Fn("[data-combobox-option]", N) : null;
    if (!P) return null;
    const D = F >= P.length ? 0 : F < 0 ? P.length - 1 : F;
    return u.current = D, P?.[D] && !P[D].hasAttribute("data-combobox-disabled") ? (S(), P[D].setAttribute("data-combobox-selected", "true"), P[D].scrollIntoView({
      block: "nearest",
      behavior: a
    }), P[D].id) : null;
  }, [a, S]), E = v.useCallback(() => {
    const F = En(h.current), I = ei(`#${d.current} [data-combobox-active]`, F);
    if (I) {
      const N = Fn(`#${d.current} [data-combobox-option]`, F).findIndex((P) => P === I);
      return k(N);
    }
    return k(0);
  }, [k]), A = v.useCallback(() => {
    const F = En(h.current), I = Fn(`#${d.current} [data-combobox-option]`, F);
    return k(RS(u.current, I, s));
  }, [k, s]), O = v.useCallback(() => {
    const F = En(h.current), I = Fn(`#${d.current} [data-combobox-option]`, F);
    return k(IS(u.current, I, s));
  }, [k, s]), T = v.useCallback(() => {
    const F = En(h.current), I = Fn(`#${d.current} [data-combobox-option]`, F);
    return k(AS(I));
  }, [k]), L = v.useCallback((F = "selected", I) => {
    if (typeof F == "number") {
      u.current = F;
      const N = En(h.current), P = Fn(`#${d.current} [data-combobox-option]`, N);
      I?.scrollIntoView && P[F]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
      return;
    }
    b.current = window.setTimeout(() => {
      const N = En(h.current), P = Fn(`#${d.current} [data-combobox-option]`, N), D = P.findIndex((V) => V.hasAttribute(`data-combobox-${F}`));
      u.current = D, I?.scrollIntoView && P[D]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
    }, 0);
  }, []), M = v.useCallback(() => {
    u.current = -1, S();
  }, [S]), H = v.useCallback(() => {
    const F = En(h.current);
    Fn(`#${d.current} [data-combobox-option]`, F)?.[u.current]?.click();
  }, []), z = v.useCallback((F) => {
    d.current = F;
  }, []), _ = v.useCallback(() => {
    m.current = window.setTimeout(() => p.current?.focus(), 0);
  }, []), $ = v.useCallback(() => {
    g.current = window.setTimeout(() => h.current?.focus(), 0);
  }, []), q = v.useCallback(() => u.current, []);
  return v.useEffect(() => () => {
    window.clearTimeout(m.current), window.clearTimeout(g.current), window.clearTimeout(b.current);
  }, []), {
    dropdownOpened: i,
    openDropdown: w,
    closeDropdown: x,
    toggleDropdown: C,
    selectedOptionIndex: u.current,
    getSelectedOptionIndex: q,
    selectOption: k,
    selectFirstOption: T,
    selectActiveOption: E,
    selectNextOption: A,
    selectPreviousOption: O,
    resetSelectedOption: M,
    updateSelectedOptionIndex: L,
    listId: d.current,
    setListId: z,
    clickSelectedOption: H,
    searchRef: p,
    focusSearchInput: _,
    targetRef: h,
    focusTarget: $
  };
}
const LS = {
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
}, Ym = Ke((e, { size: t, dropdownPadding: n }) => ({
  options: {
    "--combobox-option-fz": Ci(t),
    "--combobox-option-padding": Ze(t, "combobox-option-padding")
  },
  dropdown: {
    "--combobox-padding": n === void 0 ? void 0 : Je(n),
    "--combobox-option-fz": Ci(t),
    "--combobox-option-padding": Ze(t, "combobox-option-padding")
  }
})), Re = (e) => {
  const t = le("Combobox", LS, e), { classNames: n, styles: o, unstyled: r, children: s, store: a, vars: i, onOptionSubmit: c, onClose: d, size: u, dropdownPadding: p, resetSelectionOnOptionHover: h, __staticSelector: m, readOnly: g, attributes: b, floatingHeight: w, middlewares: x, ...C } = t, S = w === "viewport" ? {
    ...x,
    flip: !1,
    size: {
      ...typeof x?.size == "object" ? x.size : {},
      padding: typeof x?.size == "object" && x.size.padding !== void 0 ? x.size.padding : 10,
      apply: ({ availableHeight: T, availableWidth: L, elements: M, ...H }) => {
        M.floating.style.setProperty("--combobox-floating-max-height", `${T}px`);
        const z = x?.size;
        typeof z == "object" && z.apply ? z.apply({
          availableHeight: T,
          availableWidth: L,
          elements: M,
          ...H
        }) : z && Object.assign(M.floating.style, {
          maxWidth: `${L}px`,
          maxHeight: `${T}px`
        });
      }
    }
  } : x, k = lu(), E = a || k, A = _e({
    name: m || "Combobox",
    classes: Pt,
    props: t,
    classNames: n,
    styles: o,
    unstyled: r,
    attributes: b,
    vars: i,
    varsResolver: Ym
  }), O = () => {
    d?.(), E.closeDropdown();
  };
  return /* @__PURE__ */ l.jsx(ES, {
    value: {
      getStyles: A,
      store: E,
      onOptionSubmit: c,
      size: u,
      resetSelectionOnOptionHover: h,
      readOnly: g,
      floatingHeight: w
    },
    children: /* @__PURE__ */ l.jsx(Wt, {
      opened: E.dropdownOpened,
      ...C,
      middlewares: S,
      onChange: (T) => !T && O(),
      withRoles: !1,
      unstyled: r,
      children: s
    })
  });
}, $S = (e) => e;
Re.extend = $S;
Re.classes = Pt;
Re.varsResolver = Ym;
Re.displayName = "@mantine/core/Combobox";
Re.Target = Gm;
Re.Dropdown = Qd;
Re.Options = au;
Re.Option = su;
Re.Search = iu;
Re.Empty = eu;
Re.Chevron = ga;
Re.Footer = nu;
Re.Header = ru;
Re.EventsTarget = Wm;
Re.DropdownTarget = Um;
Re.Group = ou;
Re.ClearButton = qm;
Re.HiddenInput = Km;
function Xm({ children: e, role: t }) {
  const n = v.use(Ux);
  return n ? /* @__PURE__ */ l.jsx("div", {
    role: t,
    "aria-labelledby": n.labelId,
    "aria-describedby": n.describedBy,
    children: e
  }) : /* @__PURE__ */ l.jsx(l.Fragment, { children: e });
}
const cu = v.createContext(null), DS = { hiddenInputValuesSeparator: "," }, du = Ro(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, readOnly: i, name: c, hiddenInputValuesSeparator: d, hiddenInputProps: u, maxSelectedValues: p, disabled: h, ...m } = le("CheckboxGroup", DS, e), [g, b] = jt({
    value: t,
    defaultValue: n,
    finalValue: [],
    onChange: o
  }), w = (S) => {
    const k = typeof S == "string" ? S : S.currentTarget.value;
    if (i) return;
    const E = g.includes(k);
    !E && p && g.length >= p || b(E ? g.filter((A) => A !== k) : [...g, k]);
  }, x = (S) => {
    if (h) return !0;
    if (!p) return !1;
    const k = g.includes(S), E = g.length >= p;
    return !k && E;
  }, C = g.join(d);
  return /* @__PURE__ */ l.jsx(cu, {
    value: {
      value: g,
      onChange: w,
      size: r,
      isDisabled: x
    },
    children: /* @__PURE__ */ l.jsxs(on.Wrapper, {
      size: r,
      ...s,
      ...m,
      labelElement: "div",
      __staticSelector: "CheckboxGroup",
      children: [/* @__PURE__ */ l.jsx(Xm, {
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
du.classes = on.Wrapper.classes;
du.displayName = "@mantine/core/CheckboxGroup";
var Jm = { card: "m_26775b0a" };
const Zm = v.createContext(null), OS = { withBorder: !0 }, Qm = Ke((e, { radius: t }) => ({ card: { "--card-radius": zt(t) } })), vl = be((e) => {
  const t = le("CheckboxCard", OS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: c, mod: d, withBorder: u, value: p, onClick: h, defaultChecked: m, onChange: g, indeterminate: b, attributes: w, ...x } = t, C = _e({
    name: "CheckboxCard",
    classes: Jm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: w,
    vars: i,
    varsResolver: Qm,
    rootSelector: "card"
  }), S = v.use(cu), k = typeof c == "boolean" ? c : S ? S.value.includes(p || "") : void 0, [E, A] = jt({
    value: k,
    defaultValue: m,
    finalValue: !1,
    onChange: g
  });
  return /* @__PURE__ */ l.jsx(Zm, {
    value: {
      checked: E,
      indeterminate: b
    },
    children: /* @__PURE__ */ l.jsx(Mn, {
      mod: [{
        "with-border": u,
        checked: E,
        indeterminate: b
      }, d],
      ...C("card"),
      ...x,
      role: "checkbox",
      "aria-checked": b ? "mixed" : E,
      onClick: (O) => {
        h?.(O), S?.onChange(p || ""), A(!E);
      }
    })
  });
});
vl.displayName = "@mantine/core/CheckboxCard";
vl.classes = Jm;
vl.varsResolver = Qm;
var eg = {
  indicator: "m_5e5256ee",
  icon: "m_1b1c543a",
  "indicator--outline": "m_76e20374"
};
const zS = {
  icon: yh,
  variant: "filled",
  radius: "sm"
}, tg = Ke((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = dl({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--checkbox-size": Ze(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : zt(t),
    "--checkbox-color": s === "outline" ? c : yt(n, e),
    "--checkbox-icon-color": r ? yt(r, e) : pa(a, e) ? fs({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), yl = be((e) => {
  const t = le("CheckboxIndicator", zS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: c, indeterminate: d, radius: u, color: p, iconColor: h, autoContrast: m, checked: g, mod: b, variant: w, disabled: x, attributes: C, ...S } = t, k = _e({
    name: "CheckboxIndicator",
    classes: eg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: C,
    vars: i,
    varsResolver: tg,
    rootSelector: "indicator"
  }), E = v.use(Zm), A = typeof d == "boolean" ? d : E?.indeterminate, O = typeof g == "boolean" || typeof d == "boolean" ? g || d : E?.checked || E?.indeterminate || !1;
  return /* @__PURE__ */ l.jsx(ae, {
    ...k("indicator", { variant: w }),
    variant: w,
    mod: [{
      checked: O,
      disabled: x
    }, b],
    ...S,
    children: /* @__PURE__ */ l.jsx(c, {
      indeterminate: A,
      ...k("icon")
    })
  });
});
yl.displayName = "@mantine/core/CheckboxIndicator";
yl.classes = eg;
yl.varsResolver = tg;
var ng = {
  root: "m_5f75b09e",
  body: "m_5f6e695e",
  labelWrapper: "m_d3ea56bb",
  label: "m_8ee546b8",
  description: "m_328f68c0",
  error: "m_8e8a99cc"
};
const FS = ng;
function uu({ __staticSelector: e, __stylesApiProps: t, className: n, classNames: o, styles: r, unstyled: s, children: a, label: i, description: c, id: d, disabled: u, error: p, size: h, labelPosition: m = "left", bodyElement: g = "div", labelElement: b = "label", variant: w, style: x, vars: C, mod: S, attributes: k, ...E }) {
  const A = _e({
    name: e,
    props: t,
    className: n,
    style: x,
    classes: ng,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: k
  }), O = c ? `${d}-description` : void 0, T = p && typeof p != "boolean" ? `${d}-error` : void 0;
  return /* @__PURE__ */ l.jsx(ae, {
    ...A("root"),
    __vars: {
      "--label-fz": Ci(h),
      "--label-lh": Ze(h, "label-lh")
    },
    mod: [{ "label-position": m }, S],
    variant: w,
    size: h,
    ...E,
    children: /* @__PURE__ */ l.jsxs(ae, {
      component: g,
      htmlFor: g === "label" ? d : void 0,
      ...A("body"),
      children: [a, /* @__PURE__ */ l.jsxs("div", {
        ...A("labelWrapper"),
        "data-disabled": u || void 0,
        children: [
          i && /* @__PURE__ */ l.jsx(ae, {
            component: b,
            htmlFor: b === "label" ? d : void 0,
            ...A("label"),
            "data-disabled": u || void 0,
            children: i
          }),
          c && /* @__PURE__ */ l.jsx(on.Description, {
            id: O,
            size: h,
            __inheritStyles: !1,
            ...A("description"),
            children: c
          }),
          p && typeof p != "boolean" && /* @__PURE__ */ l.jsx(on.Error, {
            id: T,
            size: h,
            __inheritStyles: !1,
            ...A("error"),
            children: p
          })
        ]
      })]
    })
  });
}
uu.displayName = "@mantine/core/InlineInput";
var og = {
  root: "m_bf2d988c",
  inner: "m_26062bec",
  input: "m_26063560",
  icon: "m_bf295423",
  "input--outline": "m_215c4542"
};
const _S = {
  labelPosition: "right",
  icon: yh,
  withErrorStyles: !0,
  variant: "filled",
  radius: "sm"
}, rg = Ke((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = dl({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--checkbox-size": Ze(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : zt(t),
    "--checkbox-color": s === "outline" ? c : yt(n, e),
    "--checkbox-icon-color": r ? yt(r, e) : pa(a, e) ? fs({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), jn = be((e) => {
  const t = le("Checkbox", _S, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, label: d, id: u, size: p, radius: h, wrapperProps: m, checked: g, labelPosition: b, description: w, error: x, disabled: C, variant: S, indeterminate: k, icon: E, rootRef: A, iconColor: O, onChange: T, autoContrast: L, mod: M, attributes: H, readOnly: z, onClick: _, withErrorStyles: $, ref: q, ...F } = t, I = v.useRef(null), N = v.use(cu), P = p || N?.size, D = _e({
    name: "Checkbox",
    props: t,
    classes: og,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: H,
    vars: i,
    varsResolver: rg
  }), { styleProps: V, rest: R } = Jh(F), B = ln(u), X = [
    w ? `${B}-description` : void 0,
    x && typeof x != "boolean" ? `${B}-error` : void 0,
    R["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, Q = {
    checked: N?.value.includes(R.value) ?? g,
    onChange: (fe) => {
      z || (N?.onChange(fe), T?.(fe));
    }
  }, re = N?.isDisabled?.(R.value) ?? !1, ce = C || re;
  return v.useEffect(() => {
    I.current && (I.current.indeterminate = k || !1, k ? I.current.setAttribute("data-indeterminate", "true") : I.current.removeAttribute("data-indeterminate"));
  }, [k]), /* @__PURE__ */ l.jsx(uu, {
    ...D("root"),
    __staticSelector: "Checkbox",
    __stylesApiProps: t,
    id: B,
    size: P,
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
    mod: M,
    attributes: H,
    inert: R.inert,
    ...V,
    ...m,
    children: /* @__PURE__ */ l.jsxs(ae, {
      ...D("inner"),
      mod: { labelPosition: b },
      children: [/* @__PURE__ */ l.jsx(ae, {
        component: "input",
        id: B,
        ref: at(I, q),
        mod: {
          error: !!x,
          "with-error-styles": $
        },
        ...D("input", {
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
          z && Q.checked === void 0 && fe.preventDefault(), _?.(fe);
        }
      }), /* @__PURE__ */ l.jsx(E, {
        indeterminate: k,
        ...D("icon")
      })]
    })
  });
});
jn.classes = {
  ...og,
  ...FS
};
jn.varsResolver = rg;
jn.displayName = "@mantine/core/Checkbox";
jn.Group = du;
jn.Indicator = yl;
jn.Card = vl;
function qs(e) {
  return "group" in e;
}
function sg({ options: e, search: t, limit: n }) {
  const o = t.trim().toLowerCase(), r = [];
  for (let s = 0; s < e.length; s += 1) {
    const a = e[s];
    if (r.length === n) return r;
    qs(a) && r.push({
      group: a.group,
      items: sg({
        options: a.items,
        search: t,
        limit: n - r.length
      })
    }), qs(a) || a.label.toLowerCase().includes(o) && r.push(a);
  }
  return r;
}
function BS(e) {
  if (e.length === 0) return !0;
  for (const t of e)
    if (!("group" in t) || t.items.length > 0) return !1;
  return !0;
}
function ag(e, t = /* @__PURE__ */ new Set()) {
  if (Array.isArray(e))
    for (const n of e) if (qs(n)) ag(n.items, t);
    else {
      if (typeof n.value > "u") throw new Error("[@mantine/core] Each option must have value property");
      if (t.has(n.value)) throw new Error(`[@mantine/core] Duplicate options are not supported. Option with value "${n.value}" was provided more than once`);
      t.add(n.value);
    }
}
function VS(e, t) {
  return Array.isArray(e) ? e.includes(t) : e === t;
}
function ig({ data: e, withCheckIcon: t, withAlignedLabels: n, value: o, checkIconPosition: r, unstyled: s, renderOption: a }) {
  if (!qs(e)) {
    const c = VS(o, e.value), d = t && (c ? /* @__PURE__ */ l.jsx(bh, { className: Pt.optionsDropdownCheckIcon }) : n ? /* @__PURE__ */ l.jsx("div", { className: Pt.optionsDropdownCheckPlaceholder }) : null), u = /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      r === "left" && d,
      /* @__PURE__ */ l.jsx("span", { children: e.label }),
      r === "right" && d
    ] });
    return /* @__PURE__ */ l.jsx(Re.Option, {
      value: e.value,
      disabled: e.disabled,
      className: Jn({ [Pt.optionsDropdownOption]: !s }),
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
  const i = e.items.map((c) => /* @__PURE__ */ l.jsx(ig, {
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
function HS({ data: e, hidden: t, hiddenWhenEmpty: n, filter: o, search: r, limit: s, maxDropdownHeight: a, floatingHeight: i, withScrollArea: c = !0, filterOptions: d = !0, withCheckIcon: u = !1, withAlignedLabels: p = !1, value: h, checkIconPosition: m, nothingFoundMessage: g, unstyled: b, labelId: w, renderOption: x, scrollAreaProps: C, "aria-label": S }) {
  const k = Jt();
  ag(e);
  const E = typeof r == "string" ? (o || sg)({
    options: e,
    search: d ? r : "",
    limit: s ?? 1 / 0
  }) : e, A = BS(E), O = E.map((T, L) => /* @__PURE__ */ l.jsx(ig, {
    data: T,
    withCheckIcon: u,
    withAlignedLabels: p,
    value: h,
    checkIconPosition: m,
    unstyled: b,
    renderOption: x
  }, qs(T) ? `group-${typeof T.group == "string" ? T.group : L}` : `${T.value}`));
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
        children: O
      }) : O, A && g && /* @__PURE__ */ l.jsx(Re.Empty, { children: g })]
    })
  });
}
function qS(e) {
  const t = e.currentTarget;
  return En(t).activeElement !== t;
}
var lg = {
  root: "m_de3d2490",
  colorOverlay: "m_862f3d1b",
  shadowOverlay: "m_98ae7f22",
  alphaOverlay: "m_95709ac0",
  childrenOverlay: "m_93e74e3"
};
const Of = { withShadow: !0 }, cg = Ke((e, { radius: t, size: n }) => ({ root: {
  "--cs-radius": t === void 0 ? void 0 : zt(t),
  "--cs-size": Je(n)
} })), ur = Yh((e) => {
  const t = le("ColorSwatch", Of, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, radius: d, withShadow: u, children: p, attributes: h, ...m } = le("ColorSwatch", Of, t), g = _e({
    name: "ColorSwatch",
    props: t,
    classes: lg,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: h,
    vars: i,
    varsResolver: cg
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
        children: p
      })
    ]
  });
});
ur.classes = lg;
ur.varsResolver = cg;
ur.displayName = "@mantine/core/ColorSwatch";
function tn(e, t = 0, n = 10 ** t) {
  return Math.round(n * e) / n;
}
function US({ h: e, s: t, l: n, a: o }) {
  const r = t * ((n < 50 ? n : 100 - n) / 100);
  return {
    h: e,
    s: r > 0 ? 2 * r / (n + r) * 100 : 0,
    v: n + r,
    a: o
  };
}
const WS = {
  grad: 360 / 400,
  turn: 360,
  rad: 360 / (Math.PI * 2)
};
function KS(e, t = "deg") {
  return Number(e) * (WS[t] || 1);
}
const GS = /hsla?\(?\s*(-?\d*\.?\d+)(deg|rad|grad|turn)?[,\s]+(-?\d*\.?\d+)%?[,\s]+(-?\d*\.?\d+)%?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function zf(e) {
  const t = GS.exec(e);
  return t ? US({
    h: KS(t[1], t[2]),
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
function Fc({ r: e, g: t, b: n, a: o }) {
  const r = Math.max(e, t, n), s = r - Math.min(e, t, n), a = s ? r === e ? (t - n) / s : r === t ? 2 + (n - e) / s : 4 + (e - t) / s : 0;
  return {
    h: tn(60 * (a < 0 ? a + 6 : a), 3),
    s: tn(r ? s / r * 100 : 0, 3),
    v: tn(r / 255 * 100, 3),
    a: o
  };
}
function _c(e) {
  const t = e[0] === "#" ? e.slice(1) : e;
  return t.length === 3 ? Fc({
    r: parseInt(t[0] + t[0], 16),
    g: parseInt(t[1] + t[1], 16),
    b: parseInt(t[2] + t[2], 16),
    a: 1
  }) : Fc({
    r: parseInt(t.slice(0, 2), 16),
    g: parseInt(t.slice(2, 4), 16),
    b: parseInt(t.slice(4, 6), 16),
    a: 1
  });
}
function YS(e) {
  const t = e[0] === "#" ? e.slice(1) : e, n = (s) => tn(parseInt(s, 16) / 255, 3);
  if (t.length === 4) {
    const s = t.slice(0, 3), a = n(t[3] + t[3]);
    return {
      ..._c(s),
      a
    };
  }
  const o = t.slice(0, 6), r = n(t.slice(6, 8));
  return {
    ..._c(o),
    a: r
  };
}
const XS = /rgba?\(?\s*(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function Ff(e) {
  const t = XS.exec(e);
  return t ? Fc({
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
const dg = {
  hex: /^#?([0-9A-F]{3}){1,2}$/i,
  hexa: /^#?([0-9A-F]{4}){1,2}$/i,
  rgb: /^rgb\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  rgba: /^rgba\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  hsl: /hsl\(\s*(\d+)\s*,\s*(\d+(?:\.\d+)?%)\s*,\s*(\d+(?:\.\d+)?%)\)/i,
  hsla: /^hsla\((\d+),\s*([\d.]+)%,\s*([\d.]+)%,\s*(\d*(?:\.\d+)?)\)$/i
}, JS = {
  hex: _c,
  hexa: YS,
  rgb: Ff,
  rgba: Ff,
  hsl: zf,
  hsla: zf
};
function Rs(e) {
  for (const [, t] of Object.entries(dg)) if (t.test(e)) return !0;
  return !1;
}
function _o(e) {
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
  for (const [n, o] of Object.entries(dg)) if (o.test(t)) return JS[n](t);
  return {
    h: 0,
    s: 0,
    v: 0,
    a: 1
  };
}
const bl = v.createContext(null);
function fu({ position: e, ...t }) {
  return /* @__PURE__ */ l.jsx(ae, {
    __vars: {
      "--thumb-y-offset": `${e.y * 100}%`,
      "--thumb-x-offset": `${e.x * 100}%`
    },
    ...t
  });
}
fu.displayName = "@mantine/core/ColorPickerThumb";
var wl = {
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
const ps = be((e) => {
  const t = le("ColorSlider", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, onChange: c, onChangeEnd: d, maxValue: u, round: p, size: h = "md", focusable: m = !0, value: g, overlays: b, thumbColor: w = "transparent", onScrubStart: x, onScrubEnd: C, __staticSelector: S = "ColorPicker", attributes: k, ref: E, ...A } = t, O = _e({
    name: S,
    classes: wl,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    rootSelector: "slider"
  }), T = v.use(bl)?.getStyles || O, L = dr(), [M, H] = v.useState({
    y: 0,
    x: g / u
  }), z = v.useRef(M), _ = (N) => p ? Math.round(N * u) : N * u, { ref: $ } = tm(({ x: N, y: P }) => {
    z.current = {
      x: N,
      y: P
    }, c?.(_(N));
  }, {
    onScrubEnd: () => {
      const { x: N } = z.current;
      d?.(_(N)), C?.();
    },
    onScrubStart: x
  });
  Hr(() => {
    H({
      y: 0,
      x: g / u
    });
  }, [g]);
  const q = (N, P) => {
    N.preventDefault();
    const D = em(P);
    c?.(_(D.x)), d?.(_(D.x));
  }, F = (N) => {
    switch (N.key) {
      case "ArrowRight":
        q(N, {
          x: M.x + 0.05,
          y: M.y
        });
        break;
      case "ArrowLeft":
        q(N, {
          x: M.x - 0.05,
          y: M.y
        });
    }
  }, I = b.map((N, P) => /* @__PURE__ */ v.createElement("div", {
    ...T("sliderOverlay"),
    style: N,
    key: P
  }));
  return /* @__PURE__ */ l.jsxs(ae, {
    ...A,
    ref: at($, E),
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
    children: [I, /* @__PURE__ */ l.jsx(fu, {
      position: M,
      ...T("thumb", { style: {
        top: Je(1),
        background: w
      } })
    })]
  });
});
ps.displayName = "@mantine/core/ColorSlider";
ps.classes = wl;
const ZS = { __staticSelector: "AlphaSlider" }, pu = be((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = le("AlphaSlider", ZS, e);
  return /* @__PURE__ */ l.jsx(ps, {
    ...s,
    value: t,
    onChange: (a) => n?.(tn(a, 2)),
    onChangeEnd: (a) => o?.(tn(a, 2)),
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
pu.displayName = "@mantine/core/AlphaSlider";
pu.classes = ps.classes;
function ug({ h: e, s: t, v: n, a: o }) {
  const r = e / 360 * 6, s = t / 100, a = n / 100, i = Math.floor(r), c = a * (1 - s), d = a * (1 - (r - i) * s), u = a * (1 - (1 - r + i) * s), p = i % 6;
  return {
    r: tn([
      a,
      d,
      c,
      c,
      u,
      a
    ][p] * 255),
    g: tn([
      u,
      a,
      a,
      d,
      c,
      c
    ][p] * 255),
    b: tn([
      c,
      c,
      u,
      a,
      a,
      d
    ][p] * 255),
    a: tn(o, 2)
  };
}
function _f(e, t) {
  const { r: n, g: o, b: r, a: s } = ug(e);
  return t ? `rgba(${n}, ${o}, ${r}, ${tn(s, 2)})` : `rgb(${n}, ${o}, ${r})`;
}
function Bf({ h: e, s: t, v: n, a: o }, r) {
  const s = (200 - t) * n / 100, a = {
    h: Math.round(e),
    s: Math.round(s > 0 && s < 200 ? t * n / 100 / (s <= 100 ? s : 200 - s) * 100 : 0),
    l: Math.round(s / 2)
  };
  return r ? `hsla(${a.h}, ${a.s}%, ${a.l}%, ${tn(o, 2)})` : `hsl(${a.h}, ${a.s}%, ${a.l}%)`;
}
function oi(e) {
  const t = e.toString(16);
  return t.length < 2 ? `0${t}` : t;
}
function fg(e) {
  const { r: t, g: n, b: o } = ug(e);
  return `#${oi(t)}${oi(n)}${oi(o)}`;
}
function QS(e) {
  const t = Math.round(e.a * 255);
  return `${fg(e)}${oi(t)}`;
}
const lc = {
  hex: fg,
  hexa: (e) => QS(e),
  rgb: (e) => _f(e, !1),
  rgba: (e) => _f(e, !0),
  hsl: (e) => Bf(e, !1),
  hsla: (e) => Bf(e, !0)
};
function pn(e, t) {
  return t ? e in lc ? lc[e](t) : lc.hex(t) : "#000000";
}
const ej = { __staticSelector: "HueSlider" }, hu = be((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = le("HueSlider", ej, e);
  return /* @__PURE__ */ l.jsx(ps, {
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
hu.displayName = "@mantine/core/HueSlider";
hu.classes = ps.classes;
function pg({ className: e, onChange: t, onChangeEnd: n, value: o, saturationLabel: r, focusable: s = !0, size: a, color: i, onScrubStart: c, onScrubEnd: d, ...u }) {
  const { getStyles: p } = v.use(bl), [h, m] = v.useState({
    x: o.s / 100,
    y: 1 - o.v / 100
  }), g = v.useRef(h), { ref: b } = tm(({ x: C, y: S }) => {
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
    const k = em(S);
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
    ...p("saturation"),
    ref: b,
    ...u,
    role: "slider",
    "aria-label": r,
    "aria-valuenow": h.x,
    "aria-valuetext": pn("rgba", o),
    tabIndex: s ? 0 : -1,
    onKeyDown: x,
    children: [
      /* @__PURE__ */ l.jsx("div", { ...p("saturationOverlay", { style: { backgroundColor: `hsl(${o.h}, 100%, 50%)` } }) }),
      /* @__PURE__ */ l.jsx("div", { ...p("saturationOverlay", { style: { backgroundImage: "linear-gradient(90deg, #fff, transparent)" } }) }),
      /* @__PURE__ */ l.jsx("div", { ...p("saturationOverlay", { style: { backgroundImage: "linear-gradient(0deg, #000, transparent)" } }) }),
      /* @__PURE__ */ l.jsx(fu, {
        position: h,
        ...p("thumb", { style: { backgroundColor: i } })
      })
    ]
  });
}
pg.displayName = "@mantine/core/Saturation";
function hg({ className: e, datatype: t, setValue: n, onChangeEnd: o, size: r, focusable: s, data: a, swatchesPerRow: i, value: c, ...d }) {
  const u = v.use(bl), p = a.map((h, m) => /* @__PURE__ */ v.createElement(ur, {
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
  }, c === h && /* @__PURE__ */ l.jsx(bh, {
    size: "35%",
    color: Wx(h) < 0.5 ? "white" : "black"
  })));
  return /* @__PURE__ */ l.jsx(ae, {
    ...u.getStyles("swatches"),
    ...d,
    children: p
  });
}
hg.displayName = "@mantine/core/Swatches";
const tj = {
  swatchesPerRow: 7,
  withPicker: !0,
  focusable: !0,
  size: "md",
  __staticSelector: "ColorPicker"
}, mg = Ke((e, { size: t, swatchesPerRow: n }) => ({ wrapper: {
  "--cp-preview-size": Ze(t, "cp-preview-size"),
  "--cp-width": Ze(t, "cp-width"),
  "--cp-body-spacing": qt(t),
  "--cp-swatch-size": `${100 / n}%`,
  "--cp-thumb-size": Ze(t, "cp-thumb-size"),
  "--cp-saturation-height": Ze(t, "cp-saturation-height")
} })), xl = be((e) => {
  const t = le("ColorPicker", tj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, format: c = "hex", value: d, defaultValue: u, onChange: p, onChangeEnd: h, withPicker: m, size: g, saturationLabel: b, hueLabel: w, alphaLabel: x, focusable: C, swatches: S, swatchesPerRow: k, fullWidth: E, onColorSwatchClick: A, __staticSelector: O, mod: T, attributes: L, name: M, hiddenInputProps: H, ...z } = t, _ = _e({
    name: O,
    props: t,
    classes: wl,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: L,
    rootSelector: "wrapper",
    vars: i,
    varsResolver: mg
  }), $ = v.useRef(c || "hex"), q = v.useRef(""), F = v.useRef(-1), I = v.useRef(!1), N = c === "hexa" || c === "rgba" || c === "hsla", [P, D, V] = jt({
    value: d,
    defaultValue: u,
    finalValue: "#FFFFFF",
    onChange: p
  }), [R, B] = v.useState(_o(P)), X = () => {
    window.clearTimeout(F.current), I.current = !0;
  }, Q = () => {
    window.clearTimeout(F.current), F.current = window.setTimeout(() => {
      I.current = !1;
    }, 200);
  }, re = (ce) => {
    B((fe) => {
      const Ee = {
        ...fe,
        ...ce
      };
      return q.current = pn($.current, Ee), Ee;
    }), D(q.current);
  };
  return Hr(() => {
    typeof d == "string" && Rs(d) && !I.current && B(_o(d));
  }, [d]), Hr(() => {
    $.current = c || "hex", D(pn($.current, R));
  }, [c]), /* @__PURE__ */ l.jsx(bl, {
    value: {
      getStyles: _,
      unstyled: a
    },
    children: /* @__PURE__ */ l.jsxs(ae, {
      ..._("wrapper"),
      size: g,
      mod: [{ "full-width": E }, T],
      ...z,
      children: [
        M && /* @__PURE__ */ l.jsx("input", {
          type: "hidden",
          name: M,
          value: P,
          ...H
        }),
        m && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(pg, {
          value: R,
          onChange: re,
          onChangeEnd: ({ s: ce, v: fe }) => h?.(pn($.current, {
            ...R,
            s: ce,
            v: fe
          })),
          color: P,
          size: g,
          focusable: C,
          saturationLabel: b,
          onScrubStart: X,
          onScrubEnd: Q
        }), /* @__PURE__ */ l.jsxs("div", {
          ..._("body"),
          children: [/* @__PURE__ */ l.jsxs("div", {
            ..._("sliders"),
            children: [/* @__PURE__ */ l.jsx(hu, {
              value: R.h,
              onChange: (ce) => re({ h: ce }),
              onChangeEnd: (ce) => h?.(pn($.current, {
                ...R,
                h: ce
              })),
              size: g,
              focusable: C,
              "aria-label": w,
              onScrubStart: X,
              onScrubEnd: Q
            }), N && /* @__PURE__ */ l.jsx(pu, {
              value: R.a,
              onChange: (ce) => re({ a: ce }),
              onChangeEnd: (ce) => {
                h?.(pn($.current, {
                  ...R,
                  a: ce
                }));
              },
              size: g,
              color: pn("hex", R),
              focusable: C,
              "aria-label": x,
              onScrubStart: X,
              onScrubEnd: Q
            })]
          }), N && /* @__PURE__ */ l.jsx(ur, {
            color: P,
            radius: "sm",
            size: "var(--cp-preview-size)",
            ..._("preview")
          })]
        })] }),
        Array.isArray(S) && /* @__PURE__ */ l.jsx(hg, {
          data: S,
          swatchesPerRow: k,
          focusable: C,
          setValue: D,
          value: P,
          onChangeEnd: (ce) => {
            const fe = pn(c, _o(ce));
            A?.(fe), h?.(fe), V || B(_o(ce));
          }
        })
      ]
    })
  });
});
xl.classes = wl;
xl.varsResolver = mg;
xl.displayName = "@mantine/core/ColorPicker";
function nj({ style: e, ...t }) {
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
var Vf = {
  eyeDropperIcon: "m_b077c2bc",
  eyeDropperButton: "m_66a028b5",
  colorPreview: "m_c5ccdcab",
  dropdown: "m_5ece2cd7"
};
const Hf = {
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
}, gg = Ke((e, { size: t }) => ({
  eyeDropperIcon: { "--ci-eye-dropper-icon-size": Ze(t, "ci-eye-dropper-icon-size") },
  eyeDropperButton: { "--ci-button-size": Ze(t, "ci-button-size") },
  colorPreview: { "--ci-preview-size": Ze(t, "ci-preview-size") }
})), va = be((e) => {
  const t = le([
    "Input",
    "InputWrapper",
    "ColorInput"
  ], Hf, e), { classNames: n, styles: o, unstyled: r, disallowInput: s, fixOnBlur: a, popoverProps: i, withPreview: c, withEyeDropper: d, eyeDropperIcon: u, closeOnColorSwatchClick: p, eyeDropperButtonProps: h, value: m, defaultValue: g, onChange: b, onChangeEnd: w, onClick: x, onFocus: C, onBlur: S, inputProps: k, format: E = "hex", wrapperProps: A, readOnly: O, withPicker: T, swatches: L, disabled: M, leftSection: H, rightSection: z, swatchesPerRow: _, fullWidth: $, ...q } = Gx("ColorInput", Hf, e), F = _e({
    name: "ColorInput",
    props: t,
    classes: Vf,
    classNames: n,
    styles: o,
    unstyled: r,
    rootSelector: "wrapper",
    vars: t.vars,
    varsResolver: gg
  }), { resolvedClassNames: I, resolvedStyles: N } = ul({
    classNames: n,
    styles: o,
    props: t
  }), [P, D] = v.useState(!1), [V, R] = v.useState(""), [B, X] = jt({
    value: m,
    defaultValue: g,
    finalValue: "",
    onChange: b
  }), { supported: Q, open: re } = l0(), ce = /* @__PURE__ */ l.jsx(bn, {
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
        const ie = pn(E, _o(G.sRGBHex));
        X(ie), w?.(ie);
      }
    }).catch(() => {
    }),
    children: u || /* @__PURE__ */ l.jsx(nj, { ...F("eyeDropperIcon") })
  }), fe = (G) => {
    C?.(G), D(!0);
  }, Ee = (G) => {
    a && X(V), S?.(G), D(!1);
  }, oe = (G) => {
    x?.(G), D(!0);
  };
  return v.useEffect(() => {
    (Rs(B) || B.trim() === "") && R(B);
  }, [B]), Hr(() => {
    Rs(B) && X(pn(E, _o(B)));
  }, [E]), /* @__PURE__ */ l.jsx(on.Wrapper, {
    ...A,
    classNames: I,
    styles: N,
    __staticSelector: "ColorInput",
    children: /* @__PURE__ */ l.jsxs(Wt, {
      __staticSelector: "ColorInput",
      position: "bottom-start",
      offset: 5,
      opened: P,
      width: $ ? "target" : void 0,
      ...i,
      classNames: I,
      styles: N,
      unstyled: r,
      withRoles: !1,
      disabled: O || T === !1 && (!Array.isArray(L) || L.length === 0),
      children: [/* @__PURE__ */ l.jsx(Wt.Target, { children: /* @__PURE__ */ l.jsx(on, {
        autoComplete: "off",
        ...q,
        ...k,
        classNames: I,
        styles: N,
        disabled: M,
        __staticSelector: "ColorInput",
        onFocus: fe,
        onBlur: Ee,
        onClick: oe,
        spellCheck: !1,
        value: B,
        onChange: (G) => {
          const ie = G.currentTarget.value;
          X(ie), Rs(ie) && w?.(pn(E, _o(ie)));
        },
        leftSection: H || (c ? /* @__PURE__ */ l.jsx(ur, {
          color: Rs(B) ? B : "#fff",
          size: "var(--ci-preview-size)",
          ...F("colorPreview")
        }) : null),
        readOnly: s || O,
        pointer: s,
        unstyled: r,
        rightSection: z || (d && !M && !O && Q ? ce : null)
      }) }), /* @__PURE__ */ l.jsx(Wt.Dropdown, {
        onMouseDown: (G) => G.preventDefault(),
        className: Vf.dropdown,
        children: /* @__PURE__ */ l.jsx(xl, {
          __staticSelector: "ColorInput",
          value: B,
          onChange: X,
          onChangeEnd: w,
          format: E,
          swatches: L,
          swatchesPerRow: _,
          withPicker: T,
          size: k.size,
          focusable: !1,
          unstyled: r,
          styles: N,
          classNames: I,
          onColorSwatchClick: () => p && D(!1),
          attributes: A.attributes,
          fullWidth: $
        })
      })]
    })
  });
});
va.classes = Xt.classes;
va.varsResolver = gg;
va.displayName = "@mantine/core/ColorInput";
var vg = {
  root: "m_3eebeb36",
  label: "m_9e365f20"
};
const oj = { orientation: "horizontal" }, yg = Ke((e, { color: t, variant: n, size: o }) => ({ root: {
  "--divider-color": t ? yt(t, e) : void 0,
  "--divider-border-style": n,
  "--divider-size": Ze(o, "divider-size")
} })), Sl = be((e) => {
  const t = le("Divider", oj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, orientation: d, label: u, labelPosition: p, mod: h, attributes: m, ...g } = t, b = _e({
    name: "Divider",
    classes: vg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: m,
    vars: i,
    varsResolver: yg
  });
  return /* @__PURE__ */ l.jsx(ae, {
    mod: [{
      orientation: d,
      withLabel: !!u
    }, h],
    role: "separator",
    ...b("root"),
    ...g,
    children: u && /* @__PURE__ */ l.jsx(ae, {
      component: "span",
      mod: { position: p },
      ...b("label"),
      children: u
    })
  });
});
Sl.classes = vg;
Sl.varsResolver = yg;
Sl.displayName = "@mantine/core/Divider";
const bg = Ro((e) => {
  const { onChange: t, children: n, multiple: o, accept: r, name: s, form: a, resetRef: i, disabled: c, capture: d, inputProps: u, ref: p, ...h } = le("FileButton", null, e), m = v.useRef(null), g = () => {
    !c && m.current?.click();
  }, b = (x) => {
    if (x.currentTarget.files === null) return t(o ? [] : null);
    t(o ? Array.from(x.currentTarget.files) : x.currentTarget.files[0] || null);
  };
  return wh(i, () => {
    m.current && (m.current.value = "");
  }), /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx("input", {
    style: { display: "none" },
    type: "file",
    accept: r,
    multiple: o,
    onChange: b,
    ref: at(p, m),
    name: s,
    form: a,
    capture: d,
    ...u
  }), n({
    onClick: g,
    ...h
  })] });
});
bg.displayName = "@mantine/core/FileButton";
const rj = ({ value: e }) => /* @__PURE__ */ l.jsx("div", {
  style: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },
  children: Array.isArray(e) ? e.map((t) => t.name).join(", ") : e?.name
}), sj = {
  valueComponent: rj,
  size: "sm"
}, jl = Ro((e) => {
  const t = le([
    "Input",
    "InputWrapper",
    "FileInput"
  ], sj, e), { unstyled: n, vars: o, onChange: r, value: s, defaultValue: a, multiple: i, accept: c, name: d, form: u, valueComponent: p, clearable: h, clearSectionMode: m, clearButtonProps: g, readOnly: b, capture: w, fileInputProps: x, rightSection: C, size: S, placeholder: k, component: E, resetRef: A, classNames: O, styles: T, attributes: L, ...M } = t, H = v.useRef(null), { resolvedClassNames: z, resolvedStyles: _ } = ul({
    classNames: O,
    styles: T,
    props: t
  }), [$, q] = jt({
    value: s,
    defaultValue: a,
    onChange: r,
    finalValue: i ? [] : null
  }), F = Array.isArray($) ? $.length !== 0 : $ !== null, I = /* @__PURE__ */ l.jsx(cl, {
    ...g,
    variant: "subtle",
    onClick: () => q(i ? [] : null),
    size: S,
    unstyled: n
  }), N = h && F && !b;
  return v.useEffect(() => {
    (Array.isArray($) && $.length === 0 || $ === null) && H.current?.();
  }, [$]), /* @__PURE__ */ l.jsx(bg, {
    onChange: q,
    multiple: i,
    accept: c,
    name: d,
    form: u,
    resetRef: at(H, A),
    disabled: b,
    capture: w,
    inputProps: x,
    children: (P) => /* @__PURE__ */ l.jsx(Xt, {
      component: E || "button",
      rightSection: C,
      __clearSection: I,
      __clearable: N,
      __clearSectionMode: m,
      ...P,
      ...M,
      __staticSelector: "FileInput",
      multiline: !0,
      type: "button",
      pointer: !0,
      __stylesApiProps: t,
      unstyled: n,
      size: S,
      classNames: O,
      styles: T,
      attributes: L,
      children: F ? /* @__PURE__ */ l.jsx(p, { value: $ }) : /* @__PURE__ */ l.jsx(on.Placeholder, {
        __staticSelector: "FileInput",
        classNames: z,
        styles: _,
        attributes: L,
        children: k
      })
    })
  });
});
jl.classes = Xt.classes;
jl.displayName = "@mantine/core/FileInput";
const aj = [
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
], qf = {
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
function Uf(e) {
  Object.keys(qf).forEach((t) => {
    e.style.setProperty(t, qf[t], "important");
  });
}
function ij(e) {
  const t = window.getComputedStyle(e);
  if (t === null) return null;
  const n = {};
  for (const o of aj) n[o] = t[o];
  return n.boxSizing === "" ? null : {
    sizingStyle: n,
    paddingSize: parseFloat(n.paddingBottom) + parseFloat(n.paddingTop),
    borderSize: parseFloat(n.borderBottomWidth) + parseFloat(n.borderTopWidth)
  };
}
let ut = null;
function lj(e, t, n = 1, o = 1 / 0) {
  ut || (ut = document.createElement("textarea"), ut.setAttribute("tabindex", "-1"), ut.setAttribute("aria-hidden", "true"), ut.setAttribute("aria-label", "autosize measurement"), Uf(ut)), ut.parentNode === null && document.body.appendChild(ut);
  const { paddingSize: r, borderSize: s, sizingStyle: a } = e, { boxSizing: i } = a;
  Object.keys(a).forEach((h) => {
    ut.style[h] = a[h];
  }), Uf(ut), ut.value = t;
  let c = i === "border-box" ? ut.scrollHeight + s : ut.scrollHeight - r;
  ut.value = t, c = i === "border-box" ? ut.scrollHeight + s : ut.scrollHeight - r, ut.value = "x";
  const d = ut.scrollHeight - r;
  let u = d * n;
  i === "border-box" && (u = u + r + s), c = Math.max(u, c);
  let p = d * o;
  return i === "border-box" && (p = p + r + s), c = Math.min(p, c), [c, d];
}
function cj({ maxRows: e, minRows: t, onChange: n, ref: o, ...r }) {
  const s = r.value !== void 0, a = v.useRef(null), i = at(a, o), c = v.useRef(0), d = v.useRef(0), u = () => {
    const m = a.current;
    if (!m) return;
    const g = ij(m);
    if (!g) return;
    const [b] = lj(g, m.value || m.placeholder || "x", t, e);
    c.current !== b && (c.current = b, m.style.setProperty("height", `${b}px`, "important"));
  }, p = v.useEffectEvent(u), h = (m) => {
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
    const b = new ResizeObserver(() => {
      a.current && a.current.offsetWidth !== d.current && (d.current = a.current.offsetWidth, cancelAnimationFrame(g), g = requestAnimationFrame(p));
    });
    return b.observe(m), () => {
      cancelAnimationFrame(g), b.disconnect();
    };
  }, []), v.useEffect(() => {
    const m = () => u();
    return document.fonts.addEventListener("loadingdone", m), () => document.fonts.removeEventListener("loadingdone", m);
  }, []), v.useEffect(() => {
    const m = (g) => {
      if (a.current?.form === g.target && !s) {
        const b = a.current.value;
        requestAnimationFrame(() => {
          a.current && b !== a.current.value && u();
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
const Zo = be((e) => {
  const { autosize: t, maxRows: n, minRows: o, __staticSelector: r, resize: s, bottomSection: a, bottomSectionProps: i, ...c } = le([
    "Input",
    "InputWrapper",
    "Textarea"
  ], null, e), d = t && nm() !== "test", u = d ? {
    maxRows: n,
    minRows: o
  } : {};
  return /* @__PURE__ */ l.jsx(Xt, {
    component: d ? cj : "textarea",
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
Zo.classes = Xt.classes;
Zo.displayName = "@mantine/core/Textarea";
const [dj, hs] = ro("Modal component was not found in tree");
var ao = {
  root: "m_9df02822",
  content: "m_54c44539",
  inner: "m_1f958f16",
  header: "m_d0e2b9cd"
};
const kl = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = le("ModalBody", null, e), i = hs();
  return /* @__PURE__ */ l.jsx(Nm, {
    ...i.getStyles("body", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
kl.classes = ao;
kl.displayName = "@mantine/core/ModalBody";
const Cl = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = le("ModalCloseButton", null, e), i = hs();
  return /* @__PURE__ */ l.jsx(Pm, {
    ...i.getStyles("close", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Cl.classes = ao;
Cl.displayName = "@mantine/core/ModalCloseButton";
const El = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, __hidden: i, ...c } = le("ModalContent", null, e), d = hs(), u = d.scrollAreaComponent || yS;
  return /* @__PURE__ */ l.jsx(Tm, {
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
      style: { maxHeight: d.fullScreen ? "100dvh" : `calc(100dvh - (${Je(d.yOffset)} * 2))` },
      children: a
    })
  });
});
El.classes = ao;
El.displayName = "@mantine/core/ModalContent";
const Nl = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = le("ModalHeader", null, e), i = hs();
  return /* @__PURE__ */ l.jsx(Mm, {
    ...i.getStyles("header", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Nl.classes = ao;
Nl.displayName = "@mantine/core/ModalHeader";
const Pl = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = le("ModalOverlay", null, e), i = hs();
  return /* @__PURE__ */ l.jsx(Im, {
    ...i.getStyles("overlay", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Pl.classes = ao;
Pl.displayName = "@mantine/core/ModalOverlay";
const uj = {
  __staticSelector: "Modal",
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: ar("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  yOffset: "5dvh"
}, wg = Ke((e, { radius: t, size: n, yOffset: o, xOffset: r }) => ({ root: {
  "--modal-radius": t === void 0 ? void 0 : zt(t),
  "--modal-size": Ze(n, "modal-size"),
  "--modal-y-offset": Je(o),
  "--modal-x-offset": Je(r)
} })), ya = be((e) => {
  const t = le("ModalRoot", uj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, yOffset: c, scrollAreaComponent: d, radius: u, fullScreen: p, centered: h, xOffset: m, __staticSelector: g, attributes: b, ...w } = t, x = _e({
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
    varsResolver: wg
  });
  return /* @__PURE__ */ l.jsx(dj, {
    value: {
      yOffset: c,
      scrollAreaComponent: d,
      getStyles: x,
      fullScreen: p
    },
    children: /* @__PURE__ */ l.jsx(Em, {
      ...x("root"),
      "data-full-screen": p || void 0,
      "data-centered": h || void 0,
      "data-offset-scrollbars": d === Ln.Autosize || void 0,
      unstyled: a,
      ...w
    })
  });
});
ya.classes = ao;
ya.varsResolver = wg;
ya.displayName = "@mantine/core/ModalRoot";
const xg = v.createContext(null);
function Sg({ children: e }) {
  const [t, n] = v.useState([]), [o, r] = v.useState(ar("modal")), [s] = v.useState(() => /* @__PURE__ */ new WeakSet());
  return /* @__PURE__ */ l.jsx(xg, {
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
Sg.displayName = "@mantine/core/ModalStack";
const Tl = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = le("ModalTitle", null, e), i = hs();
  return /* @__PURE__ */ l.jsx(Rm, {
    ...i.getStyles("title", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Tl.classes = ao;
Tl.displayName = "@mantine/core/ModalTitle";
const fj = {
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: ar("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  withOverlay: !0,
  withCloseButton: !0
}, dt = be((e) => {
  const { title: t, withOverlay: n, overlayProps: o, withCloseButton: r, closeButtonProps: s, children: a, radius: i, opened: c, stackId: d, zIndex: u, ...p } = le("Modal", fj, e), h = v.use(xg), m = !!t || r, g = h && d ? {
    closeOnEscape: h.currentId === d,
    trapFocus: h.currentId === d,
    zIndex: h.getZIndex(d),
    __handledEscapeEvents: h.handledEscapeEvents
  } : {}, b = n === !1 ? !1 : d && h ? h.currentId === d : c;
  return v.useEffect(() => {
    h && d && (c ? h.addModal(d, u || ar("modal")) : h.removeModal(d));
  }, [
    c,
    d,
    u
  ]), /* @__PURE__ */ l.jsxs(ya, {
    radius: i,
    opened: c,
    zIndex: h && d ? h.getZIndex(d) : u,
    ...p,
    ...g,
    children: [n && /* @__PURE__ */ l.jsx(Pl, {
      visible: b,
      transitionProps: h && d ? { duration: 0 } : void 0,
      ...o
    }), /* @__PURE__ */ l.jsxs(El, {
      radius: i,
      __hidden: h && d && c ? d !== h.currentId : !1,
      children: [m && /* @__PURE__ */ l.jsxs(Nl, { children: [t && /* @__PURE__ */ l.jsx(Tl, { children: t }), r && /* @__PURE__ */ l.jsx(Cl, { ...s })] }), /* @__PURE__ */ l.jsx(kl, { children: a })]
    })]
  });
});
dt.classes = ao;
dt.displayName = "@mantine/core/Modal";
dt.Root = ya;
dt.Overlay = Pl;
dt.Content = El;
dt.Body = kl;
dt.Header = Nl;
dt.Title = Tl;
dt.CloseButton = Cl;
dt.Stack = Sg;
function pj(e, t) {
  const n = t.trim().toLowerCase();
  if (n === "") return;
  const o = Object.values(e).filter((r) => !r.disabled && r.label.trim().toLowerCase() === n);
  return o.length === 1 ? o[0] : void 0;
}
function hj(e) {
  return "group" in e;
}
function mu({ data: e }) {
  if (hj(e)) {
    const r = e.items.map((s) => /* @__PURE__ */ l.jsx(mu, { data: s }, s.value));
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
mu.displayName = "@mantine/core/NativeSelectOption";
const mj = {
  size: "sm",
  rightSectionPointerEvents: "none"
}, Po = be((e) => {
  const { data: t, children: n, size: o, error: r, rightSection: s, unstyled: a, ...i } = le([
    "Input",
    "InputWrapper",
    "NativeSelect"
  ], mj, e), c = Bm(t).map((d, u) => /* @__PURE__ */ l.jsx(mu, { data: d }, u));
  return /* @__PURE__ */ l.jsx(Xt, {
    component: "select",
    ...i,
    __staticSelector: "NativeSelect",
    size: o,
    pointer: !0,
    error: r,
    unstyled: a,
    rightSection: s || /* @__PURE__ */ l.jsx(ga, {
      size: o,
      error: r,
      unstyled: a
    }),
    children: n || c
  });
});
Po.classes = Xt.classes;
Po.displayName = "@mantine/core/NativeSelect";
function jg(e, t) {
  var n = {};
  for (var o in e)
    Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
var Ur;
(function(e) {
  e.event = "event", e.props = "prop";
})(Ur || (Ur = {}));
function fo() {
}
function gj(e) {
  var t, n = void 0;
  return function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t && o.length === t.length && o.every(function(s, a) {
      return s === t[a];
    }) || (t = o, n = e.apply(void 0, o)), n;
  };
}
function Us(e) {
  return !!(e || "").match(/\d/);
}
function mo(e) {
  return e == null;
}
function vj(e) {
  return typeof e == "number" && isNaN(e);
}
function kg(e) {
  return mo(e) || vj(e) || typeof e == "number" && !isFinite(e);
}
function Cg(e) {
  return e.replace(/[-[\]/{}()*+?.\\^$|]/g, "\\$&");
}
function yj(e) {
  switch (e) {
    case "lakh":
      return /(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g;
    case "wan":
      return /(\d)(?=(\d{4})+(?!\d))/g;
    default:
      return /(\d)(?=(\d{3})+(?!\d))/g;
  }
}
function bj(e, t, n) {
  var o = yj(n), r = e.search(/[1-9]/);
  return r = r === -1 ? e.length : r, e.substring(0, r) + e.substring(r, e.length).replace(o, "$1" + t);
}
function Wf(e) {
  var t = v.useRef(e);
  t.current = e;
  var n = v.useRef(function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t.current.apply(t, o);
  });
  return n.current;
}
function gu(e, t) {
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
function wj(e) {
  if (!e)
    return e;
  var t = e[0] === "-";
  t && (e = e.substring(1, e.length));
  var n = e.split("."), o = n[0].replace(/^0+/, "") || "0", r = n[1] || "";
  return (t ? "-" : "") + o + (r ? "." + r : "");
}
function Eg(e, t, n) {
  for (var o = "", r = n ? "0" : "", s = 0; s <= t - 1; s++)
    o += e[s] || r;
  return o;
}
function Kf(e, t) {
  return Array(t + 1).join(e);
}
function Ng(e) {
  var t = e + "", n = t[0] === "-" ? "-" : "";
  n && (t = t.substring(1));
  var o = t.split(/[eE]/g), r = o[0], s = o[1];
  if (s = Number(s), !s)
    return n + r;
  r = r.replace(".", "");
  var a = 1 + s, i = r.length;
  return a < 0 ? r = "0." + Kf("0", Math.abs(a)) + r : a >= i ? r = r + Kf("0", a - i) : r = (r.substring(0, a) || "0") + "." + r.substring(a), n + r;
}
function Gf(e, t, n) {
  if (["", "-"].indexOf(e) !== -1)
    return e;
  var o = (e.indexOf(".") !== -1 || n) && t, r = gu(e), s = r.beforeDecimal, a = r.afterDecimal, i = r.hasNegation, c = parseFloat("0." + (a || "0")), d = a.length <= t ? "0." + a : c.toFixed(t), u = d.split("."), p = s;
  s && Number(u[0]) && (p = s.split("").reverse().reduce(function(b, w, x) {
    return b.length > x ? (Number(b[0]) + Number(w)).toString() + b.substring(1, b.length) : w + b;
  }, u[0]));
  var h = Eg(u[1] || "", t, n), m = i ? "-" : "", g = o ? "." : "";
  return "" + m + p + g + h;
}
function zo(e, t) {
  if (e.value = e.value, e !== null) {
    if (e.createTextRange) {
      var n = e.createTextRange();
      return n.move("character", t), n.select(), !0;
    }
    return e.selectionStart || e.selectionStart === 0 ? (e.focus(), e.setSelectionRange(t, t), !0) : (e.focus(), !1);
  }
}
var Pg = gj(function(e, t) {
  for (var n = 0, o = 0, r = e.length, s = t.length; e[n] === t[n] && n < r; )
    n++;
  for (; e[r - 1 - o] === t[s - 1 - o] && s - o > n && r - o > n; )
    o++;
  return {
    from: { start: n, end: r - o },
    to: { start: n, end: s - o }
  };
}), xj = function(e, t) {
  var n = Math.min(e.selectionStart, t);
  return {
    from: { start: n, end: e.selectionEnd },
    to: { start: n, end: t }
  };
};
function Sj(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function cc(e) {
  return Math.max(e.selectionStart, e.selectionEnd);
}
function jj() {
  return typeof navigator < "u" && !(navigator.platform && /iPhone|iPod/.test(navigator.platform));
}
function kj(e) {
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
function Cj(e) {
  var t = e.currentValue, n = e.formattedValue, o = e.currentValueIndex, r = e.formattedValueIndex;
  return t[o] === n[r];
}
function Ej(e, t, n, o, r, s, a) {
  a === void 0 && (a = Cj);
  var i = r.findIndex(function(k) {
    return k;
  }), c = e.slice(0, i);
  !t && !n.startsWith(c) && (t = c, n = c + n, o = o + c.length);
  for (var d = n.length, u = e.length, p = {}, h = new Array(d), m = 0; m < d; m++) {
    h[m] = -1;
    for (var g = 0, b = u; g < b; g++) {
      var w = a({
        currentValue: n,
        lastValue: t,
        formattedValue: e,
        currentValueIndex: m,
        formattedValueIndex: g
      });
      if (w && p[g] !== !0) {
        h[m] = g, p[g] = !0;
        break;
      }
    }
  }
  for (var x = o; x < d && (h[x] === -1 || !s(n[x])); )
    x++;
  var C = x === d || h[x] === -1 ? u : h[x];
  for (x = o - 1; x > 0 && h[x] === -1; )
    x--;
  var S = x === -1 || h[x] === -1 ? 0 : h[x] + 1;
  return S > C ? C : o - S < C - o ? S : C;
}
function Yf(e, t, n, o) {
  var r = e.length;
  if (t = Sj(t, 0, r), o === "left") {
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
function Nj(e) {
  for (var t = Array.from({ length: e.length + 1 }).map(function() {
    return !0;
  }), n = 0, o = t.length; n < o; n++)
    t[n] = !!(Us(e[n]) || Us(e[n - 1]));
  return t;
}
function Tg(e, t, n, o, r, s) {
  s === void 0 && (s = fo);
  var a = Wf(function(g, b) {
    var w, x;
    return kg(g) ? (x = "", w = "") : typeof g == "number" || b ? (x = typeof g == "number" ? Ng(g) : g, w = o(x)) : (x = r(g, void 0), w = o(x)), { formattedValue: w, numAsString: x };
  }), i = v.useState(function() {
    return a(mo(e) ? t : e, n);
  }), c = i[0], d = i[1], u = Wf(function(g, b) {
    g.formattedValue !== c.formattedValue && d({
      formattedValue: g.formattedValue,
      numAsString: g.value
    }), s(g, b);
  }), p = e, h = n;
  mo(e) && (p = c.numAsString, h = !0);
  var m = a(p, h);
  return v.useMemo(function() {
    d(m);
  }, [m.formattedValue]), v.useEffect(function() {
    if (!mo(t) && mo(e) && c.formattedValue !== "") {
      var g = parseFloat(c.numAsString);
      u({
        formattedValue: c.formattedValue,
        value: c.numAsString,
        floatValue: isNaN(g) ? void 0 : g
      }, { event: void 0, source: Ur.props });
    }
  }, []), [c, u];
}
function Pj(e) {
  return e.replace(/[^0-9]/g, "");
}
function Tj(e) {
  return e;
}
function Mj(e) {
  var t = e.type;
  t === void 0 && (t = "text");
  var n = e.displayType;
  n === void 0 && (n = "input");
  var o = e.customInput, r = e.renderText, s = e.getInputRef, a = e.format;
  a === void 0 && (a = Tj);
  var i = e.removeFormatting;
  i === void 0 && (i = Pj);
  var c = e.defaultValue, d = e.valueIsNumericString, u = e.onValueChange, p = e.isAllowed, h = e.onChange;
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
  C === void 0 && (C = Nj);
  var S = e.isValidInputCharacter;
  S === void 0 && (S = Us);
  var k = e.isCharacterSame, E = jg(e, ["type", "displayType", "customInput", "renderText", "getInputRef", "format", "removeFormatting", "defaultValue", "valueIsNumericString", "onValueChange", "isAllowed", "onChange", "onKeyDown", "onMouseUp", "onFocus", "onBlur", "value", "getCaretBoundary", "isValidInputCharacter", "isCharacterSame"]), A = Tg(x, c, !!d, a, i, u), O = A[0], T = O.formattedValue, L = O.numAsString, M = A[1], H = v.useRef(), z = v.useRef({ formattedValue: T, numAsString: L }), _ = function(U, Y) {
    z.current = { formattedValue: U.formattedValue, numAsString: U.value }, M(U, Y);
  }, $ = v.useState(!1), q = $[0], F = $[1], I = v.useRef(null), N = v.useRef({
    setCaretTimeout: null,
    focusTimeout: null
  });
  v.useEffect(function() {
    return F(!0), function() {
      clearTimeout(N.current.setCaretTimeout), clearTimeout(N.current.focusTimeout);
    };
  }, []);
  var P = a, D = function(U, Y) {
    var se = parseFloat(Y);
    return {
      formattedValue: U,
      value: Y,
      floatValue: isNaN(se) ? void 0 : se
    };
  }, V = function(U, Y, se) {
    U.selectionStart === 0 && U.selectionEnd === U.value.length || (zo(U, Y), N.current.setCaretTimeout = setTimeout(function() {
      U.value === se && U.selectionStart !== Y && zo(U, Y);
    }, 0));
  }, R = function(U, Y, se) {
    return Yf(U, Y, C(U), se);
  }, B = function(U, Y, se) {
    var Pe = C(Y), Oe = Ej(Y, T, U, se, Pe, S, k);
    return Oe = Yf(Y, Oe, Pe), Oe;
  }, X = function(U) {
    var Y = U.formattedValue;
    Y === void 0 && (Y = "");
    var se = U.input, Pe = U.source, Oe = U.event, xe = U.numAsString, ke;
    if (se) {
      var it = U.inputValue || se.value, Be = cc(se);
      se.value = Y, ke = B(it, Y, Be), ke !== void 0 && V(se, ke, Y);
    }
    Y !== T && _(D(Y, xe), { event: Oe, source: Pe });
  };
  v.useEffect(function() {
    var U = z.current, Y = U.formattedValue, se = U.numAsString;
    (T !== Y || L !== se) && _(D(T, L), {
      event: void 0,
      source: Ur.props
    });
  }, [T, L]);
  var Q = I.current ? cc(I.current) : void 0, re = typeof window < "u" ? v.useLayoutEffect : v.useEffect;
  re(function() {
    var U = I.current;
    if (T !== z.current.formattedValue && U) {
      var Y = B(z.current.formattedValue, T, Q);
      U.value = T, V(U, Y, T);
    }
  }, [T]);
  var ce = function(U, Y, se) {
    var Pe = Y.target, Oe = H.current ? xj(H.current, Pe.selectionEnd) : Pg(T, U), xe = Object.assign(Object.assign({}, Oe), { lastValue: T }), ke = i(U, xe), it = P(ke);
    if (ke = i(it, void 0), p && !p(D(it, ke))) {
      var Be = Y.target, je = cc(Be), Et = B(U, T, je);
      return Be.value = T, V(Be, Et, T), !1;
    }
    return X({
      formattedValue: it,
      numAsString: ke,
      inputValue: U,
      event: Y,
      source: se,
      input: Y.target
    }), !0;
  }, fe = function(U, Y) {
    Y === void 0 && (Y = 0);
    var se = U.selectionStart, Pe = U.selectionEnd;
    H.current = { selectionStart: se, selectionEnd: Pe + Y };
  }, Ee = function(U) {
    var Y = U.target, se = Y.value, Pe = ce(se, U, Ur.event);
    Pe && h(U), H.current = void 0;
  }, oe = function(U) {
    var Y = U.target, se = U.key, Pe = Y.selectionStart, Oe = Y.selectionEnd, xe = Y.value;
    xe === void 0 && (xe = "");
    var ke;
    se === "ArrowLeft" || se === "Backspace" ? ke = Math.max(Pe - 1, 0) : se === "ArrowRight" ? ke = Math.min(Pe + 1, xe.length) : se === "Delete" && (ke = Pe);
    var it = 0;
    se === "Delete" && Pe === Oe && (it = 1);
    var Be = se === "ArrowLeft" || se === "ArrowRight";
    if (ke === void 0 || Pe !== Oe && !Be) {
      m(U), fe(Y, it);
      return;
    }
    var je = ke;
    if (Be) {
      var Et = se === "ArrowLeft" ? "left" : "right";
      je = R(xe, ke, Et), je !== ke && U.preventDefault();
    } else se === "Delete" && !S(xe[ke]) ? je = R(xe, ke, "right") : se === "Backspace" && !S(xe[ke]) && (je = R(xe, ke, "left"));
    je !== ke && V(Y, je, xe), m(U), fe(Y, it);
  }, G = function(U) {
    var Y = U.target, se = function() {
      var Pe = Y.selectionStart, Oe = Y.selectionEnd, xe = Y.value;
      if (xe === void 0 && (xe = ""), Pe === Oe) {
        var ke = R(xe, Pe);
        ke !== Pe && V(Y, ke, xe);
      }
    };
    se(), requestAnimationFrame(function() {
      se();
    }), g(U), fe(Y);
  }, ie = function(U) {
    U.persist && U.persist();
    var Y = U.target, se = U.currentTarget;
    I.current = Y, N.current.focusTimeout = setTimeout(function() {
      var Pe = Y.selectionStart, Oe = Y.selectionEnd, xe = Y.value;
      xe === void 0 && (xe = "");
      var ke = R(xe, Pe);
      ke !== Pe && !(Pe === 0 && Oe === xe.length) && V(Y, ke, xe), b(Object.assign(Object.assign({}, U), { currentTarget: se }));
    }, 0);
  }, me = function(U) {
    I.current = null, clearTimeout(N.current.focusTimeout), clearTimeout(N.current.setCaretTimeout), w(U);
  }, ve = q && jj() ? "numeric" : void 0, te = Object.assign({ inputMode: ve }, E, {
    type: t,
    value: T,
    onChange: Ee,
    onKeyDown: oe,
    onMouseUp: G,
    onFocus: ie,
    onBlur: me
  });
  if (n === "text")
    return r ? Pr.createElement(Pr.Fragment, null, r(T, E) || null) : Pr.createElement("span", Object.assign({}, E, { ref: s }), T);
  if (o) {
    var K = o;
    return Pr.createElement(K, Object.assign({}, te, { ref: s }));
  }
  return Pr.createElement("input", Object.assign({}, te, { ref: s }));
}
function Xf(e, t) {
  var n = t.decimalScale, o = t.fixedDecimalScale, r = t.prefix;
  r === void 0 && (r = "");
  var s = t.suffix;
  s === void 0 && (s = "");
  var a = t.allowNegative, i = t.thousandsGroupStyle;
  if (i === void 0 && (i = "thousand"), e === "" || e === "-")
    return e;
  var c = Ml(t), d = c.thousandSeparator, u = c.decimalSeparator, p = n !== 0 && e.indexOf(".") !== -1 || n && o, h = gu(e, a), m = h.beforeDecimal, g = h.afterDecimal, b = h.addNegation;
  return n !== void 0 && (g = Eg(g, n, !!o)), d && (m = bj(m, d, i)), r && (m = r + m), s && (g = g + s), b && (m = "-" + m), e = m + (p && u || "") + g, e;
}
function Ml(e) {
  var t = e.decimalSeparator;
  t === void 0 && (t = ".");
  var n = e.thousandSeparator, o = e.allowedDecimalSeparators;
  return n === !0 && (n = ","), o || (o = [t, "."]), {
    decimalSeparator: t,
    thousandSeparator: n,
    allowedDecimalSeparators: o
  };
}
function Ij(e, t) {
  e === void 0 && (e = "");
  var n = new RegExp("(-)"), o = new RegExp("(-)(.)*(-)"), r = n.test(e), s = o.test(e);
  return e = e.replace(/-/g, ""), r && !s && t && (e = "-" + e), e;
}
function Rj(e, t) {
  return new RegExp("(^-)|[0-9]|" + Cg(e), "g");
}
function Aj(e, t, n) {
  return e === "" ? !0 : !t?.match(/\d/) && !n?.match(/\d/) && typeof e == "string" && !isNaN(Number(e));
}
function Lj(e, t, n) {
  var o;
  t === void 0 && (t = kj(e));
  var r = n.allowNegative, s = n.prefix;
  s === void 0 && (s = "");
  var a = n.suffix;
  a === void 0 && (a = "");
  var i = n.decimalScale, c = t.from, d = t.to, u = d.start, p = d.end, h = Ml(n), m = h.allowedDecimalSeparators, g = h.decimalSeparator, b = e[p] === g;
  if (Us(e) && (e === s || e === a) && t.lastValue === "")
    return e;
  if (p - u === 1 && m.indexOf(e[u]) !== -1) {
    var w = i === 0 ? "" : g;
    e = e.substring(0, u) + w + e.substring(u + 1, e.length);
  }
  var x = function(I, N, P) {
    var D = !1, V = !1;
    s.startsWith("-") ? D = !1 : I.startsWith("--") ? (D = !1, V = !0) : a.startsWith("-") && I.length === a.length ? D = !1 : I[0] === "-" && (D = !0);
    var R = D ? 1 : 0;
    return V && (R = 2), R && (I = I.substring(R), N -= R, P -= R), { value: I, start: N, end: P, hasNegation: D };
  }, C = x(e, u, p), S = C.hasNegation;
  o = C, e = o.value, u = o.start, p = o.end;
  var k = x(t.lastValue, c.start, c.end), E = k.start, A = k.end, O = k.value, T = e.substring(u, p);
  e.length && O.length && (E > O.length - a.length || A < s.length) && !(T && a.startsWith(T)) && (e = O);
  var L = 0;
  e.startsWith(s) ? L += s.length : u < s.length && (L = u), e = e.substring(L), p -= L;
  var M = e.length, H = e.length - a.length;
  e.endsWith(a) ? M = H : (p > H || p > e.length - a.length) && (M = p), e = e.substring(0, M), e = Ij(S ? "-" + e : e, r), e = (e.match(Rj(g)) || []).join("");
  var z = e.indexOf(g);
  e = e.replace(new RegExp(Cg(g), "g"), function(I, N) {
    return N === z ? "." : "";
  });
  var _ = gu(e, r), $ = _.beforeDecimal, q = _.afterDecimal, F = _.addNegation;
  return d.end - d.start < c.end - c.start && $ === "" && b && !parseFloat(q) && (e = F ? "-" : ""), e;
}
function $j(e, t) {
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
function Dj(e) {
  var t = Ml(e), n = t.thousandSeparator, o = t.decimalSeparator, r = e.prefix;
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
function Oj(e) {
  e = Dj(e), e.decimalSeparator, e.allowedDecimalSeparators, e.thousandsGroupStyle;
  var t = e.suffix, n = e.allowNegative, o = e.allowLeadingZeros, r = e.onKeyDown;
  r === void 0 && (r = fo);
  var s = e.onBlur;
  s === void 0 && (s = fo);
  var a = e.thousandSeparator, i = e.decimalScale, c = e.fixedDecimalScale, d = e.prefix;
  d === void 0 && (d = "");
  var u = e.defaultValue, p = e.value, h = e.valueIsNumericString, m = e.onValueChange, g = jg(e, ["decimalSeparator", "allowedDecimalSeparators", "thousandsGroupStyle", "suffix", "allowNegative", "allowLeadingZeros", "onKeyDown", "onBlur", "thousandSeparator", "decimalScale", "fixedDecimalScale", "prefix", "defaultValue", "value", "valueIsNumericString", "onValueChange"]), b = Ml(e), w = b.decimalSeparator, x = b.allowedDecimalSeparators, C = function(F) {
    return Xf(F, e);
  }, S = function(F, I) {
    return Lj(F, I, e);
  }, k = mo(p) ? u : p, E = h ?? Aj(k, d, t);
  mo(p) ? mo(u) || (E = E || typeof u == "number") : E = E || typeof p == "number";
  var A = function(F) {
    return kg(F) ? F : (typeof F == "number" && (F = Ng(F)), E && typeof i == "number" ? Gf(F, i, !!c) : F);
  }, O = Tg(A(p), A(u), !!E, C, S, m), T = O[0], L = T.numAsString, M = T.formattedValue, H = O[1], z = function(F) {
    var I = F.target, N = F.key, P = I.selectionStart, D = I.selectionEnd, V = I.value;
    if (V === void 0 && (V = ""), (N === "Backspace" || N === "Delete") && D < d.length && V !== "-") {
      F.preventDefault();
      return;
    }
    if (P !== D) {
      r(F);
      return;
    }
    N === "Backspace" && V[0] === "-" && P === d.length + 1 && n && zo(I, 1), i && c && (N === "Backspace" && V[P - 1] === w ? (zo(I, P - 1), F.preventDefault()) : N === "Delete" && V[P] === w && F.preventDefault()), x?.includes(N) && V[P] === w && zo(I, P + 1);
    var R = a === !0 ? "," : a;
    N === "Backspace" && V[P - 1] === R && zo(I, P - 1), N === "Delete" && V[P] === R && zo(I, P + 1), r(F);
  }, _ = function(F) {
    var I = L;
    if (I.match(/\d/g) || (I = ""), o || (I = wj(I)), c && i && (I = Gf(I, i, c)), I !== L) {
      var N = Xf(I, e);
      H({
        formattedValue: N,
        value: I,
        floatValue: parseFloat(I)
      }, {
        event: F,
        source: Ur.event
      });
    }
    s(F);
  }, $ = function(F) {
    return F === w ? !0 : Us(F);
  }, q = function(F) {
    var I = F.currentValue, N = F.lastValue, P = F.formattedValue, D = F.currentValueIndex, V = F.formattedValueIndex, R = I[D], B = P[V], X = Pg(N, I), Q = X.to, re = function(ce) {
      return S(ce).indexOf(".") + d.length;
    };
    return p === 0 && c && i && I[Q.start] === w && re(I) < D && re(P) > V ? !1 : D >= Q.start && D < Q.end && x && x.includes(R) && B === w ? !0 : R === B;
  };
  return Object.assign(Object.assign({}, g), {
    value: M,
    valueIsNumericString: !1,
    isValidInputCharacter: $,
    isCharacterSame: q,
    onValueChange: H,
    format: C,
    removeFormatting: S,
    getCaretBoundary: function(F) {
      return $j(F, e);
    },
    onKeyDown: z,
    onBlur: _
  });
}
function zj(e) {
  var t = Oj(e);
  return Pr.createElement(Mj, Object.assign({}, t));
}
function Jf(e, t) {
  return /\d/.test(e) || e === t;
}
function Fj(e, t, n, o) {
  let r = 0;
  for (let s = 0; s < t && s < e.length; s += 1) Jf(e[s], o) && (r += 1);
  if (r === 0) return Math.min(t, n.length);
  for (let s = 0; s < n.length; s += 1) if (Jf(n[s], o) && (r -= 1, r === 0))
    return s + 1;
  return n.length;
}
function _j(e, t) {
  let n = 0;
  for (; t + n < e.length && /\d/.test(e[t + n]); ) n += 1;
  return n;
}
function Bj(e, { decimalSeparator: t, thousandSeparator: n, allowedDecimalSeparators: o, thousandsGroupStyle: r }) {
  const s = new Set([...o, t].filter((m) => m.length === 1)), a = e.split(""), i = a.reduce((m, g, b) => (s.has(g) && m.push(b), m), []);
  if (i.length === 0) return e;
  const c = i[i.length - 1], d = a[c], u = i.filter((m) => a[m] === d).length, p = r === "wan" ? 4 : 3;
  let h = -1;
  return u === 1 && (d === t ? h = c : d === n ? h = _j(e, c + 1) === p ? -1 : c : h = c), a.map((m, g) => g === h ? t : s.has(m) && m !== n ? "" : m).join("");
}
function Zf({ direction: e, style: t, ...n }) {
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
var Bc = {
  root: "m_e2f5cd4e",
  controls: "m_95e17d22",
  control: "m_80b4b171"
};
const Vj = /^(0\.0*|-0(\.0*)?)$/, Qf = /^-?0\d+(\.\d+)?\.?$/, Hj = /\.\d*0$/, Mg = /^-?\d+\.$/;
function Vc(e) {
  return typeof e == "string" && e !== "" && !Number.isNaN(Number(e));
}
function dc(e) {
  return typeof e == "bigint";
}
function uc(e) {
  return typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : e === "" || Vc(e) && Number(e) < Number.MAX_SAFE_INTEGER;
}
function Ig(e, t) {
  return e === "" || e === "-" || !t && e.startsWith("-") ? !1 : /^-?\d+$/.test(e);
}
function fc(e, t) {
  return typeof e == "bigint" ? !0 : e === "" || Ig(e, t);
}
function As(e) {
  if (!/^-?\d+$/.test(e)) return null;
  try {
    return BigInt(e);
  } catch {
    return null;
  }
}
function za(e) {
  if (typeof e == "bigint") return e;
  if (typeof e == "number" && Number.isFinite(e) && Number.isInteger(e)) return BigInt(e);
}
function ri(e, t, n) {
  return t !== void 0 && e < t ? t : n !== void 0 && e > n ? n : e;
}
function qj(e) {
  return e.toString().replace(".", "").length;
}
function Uj(e, t) {
  return (typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : !Number.isNaN(Number(e))) && !Number.isNaN(e) && qj(t) < 14 && t !== "";
}
function Wj(e, t, n) {
  return e === void 0 ? !0 : (t === void 0 || e >= t) && (n === void 0 || e <= n);
}
const pc = {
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
}, Rg = Ke((e, { size: t }) => ({ controls: { "--ni-chevron-size": Ze(t, "ni-chevron-size") } }));
function ep(e, t) {
  return t ? `${e}.` : e;
}
function Kj(e, t) {
  const n = Mg.test(e), o = t.trim ? e.replace(/^0+(?=\d)/, "") : e, r = parseFloat(o);
  if (Number.isNaN(r)) return o;
  if (!t.clamp) return t.trim ? ep(r, n) : e;
  const s = r > Number.MAX_SAFE_INTEGER && t.max !== void 0 ? t.max : bo(r, t.min, t.max);
  return !t.trim && s === r ? e : ep(s, n);
}
function Gj(e, t) {
  if (e === "" || e === "-") return e;
  const n = As(e);
  return n === null ? e : t.clampBehavior === "blur" ? ri(n, t.min, t.max) : n;
}
const Wr = Ro((e) => {
  const t = le([
    "Input",
    "InputWrapper",
    "NumberInput"
  ], pc, e), { className: n, classNames: o, styles: r, unstyled: s, vars: a, onChange: i, onValueChange: c, value: d, defaultValue: u, max: p, min: h, step: m, hideControls: g, rightSection: b, isAllowed: w, clampBehavior: x, onBlur: C, allowDecimal: S, decimalScale: k, onKeyDown: E, onKeyDownCapture: A, handlersRef: O, startValue: T, disabled: L, rightSectionPointerEvents: M, allowNegative: H, readOnly: z, size: _, rightSectionWidth: $, stepHoldInterval: q, stepHoldDelay: F, allowLeadingZeros: I, withKeyboardEvents: N, trimLeadingZeroesOnBlur: P, allowedDecimalSeparators: D, selectAllOnFocus: V, onMinReached: R, onMaxReached: B, onFocus: X, attributes: Q, ref: re, ...ce } = t, fe = H ?? !0, Ee = I ?? !0, oe = _e({
    name: "NumberInput",
    classes: Bc,
    props: t,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: Q,
    vars: a,
    varsResolver: Rg
  }), { resolvedClassNames: G, resolvedStyles: ie } = ul({
    classNames: o,
    styles: r,
    props: t
  }), me = v.useRef(dc(d) || dc(u) ? "bigint" : "number");
  dc(d) ? me.current = "bigint" : typeof d == "number" && (me.current = "number");
  const ve = me.current === "bigint", [te, K] = jt({
    value: d,
    defaultValue: u,
    finalValue: "",
    onChange: i
  }), U = F !== void 0 && q !== void 0, Y = v.useRef(null), se = v.useRef(null), Pe = v.useRef(0), Oe = typeof h == "number" ? h : void 0, xe = typeof p == "number" ? p : void 0, ke = typeof m == "number" ? m : pc.step, it = typeof T == "number" ? T : pc.startValue, Be = za(h), je = za(p), Et = za(m) ?? BigInt(1), ze = za(T) ?? BigInt(0), et = (ee) => !Ig(ee, fe) || Ee && Qf.test(ee) ? ee : As(ee) ?? ee, Cn = (ee) => {
    const de = Number(ee);
    return Number.isSafeInteger(de) ? de : void 0;
  }, Ft = (ee, de) => {
    de.source === "event" && K(ve ? et(ee.value) : Uj(ee.floatValue, ee.value) && !Vj.test(ee.value) && !(Ee && Qf.test(ee.value)) && !Hj.test(ee.value) && !Mg.test(ee.value) ? ee.floatValue : ee.value), c?.(ee, de);
  }, un = (ee) => {
    const de = String(ee).match(/(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/);
    return de ? Math.max(0, (de[1] ? de[1].length : 0) - (de[2] ? +de[2] : 0)) : 0;
  }, _t = (ee) => {
    Y.current && typeof ee < "u" && Y.current.setSelectionRange(ee, ee);
  }, io = v.useRef(Rc);
  io.current = () => {
    if (ve) {
      if (!fc(te, fe)) return;
      let Xe;
      const Ue = te;
      if (typeof Ue == "bigint") {
        const Ye = Ue + Et;
        je !== void 0 && Ye > je && B?.(), Xe = je !== void 0 && Ye > je ? je : Ye;
      } else if (typeof Ue == "string" && Ue !== "") {
        const Ye = As(Ue);
        if (Ye === null) return;
        const Bt = Ye + Et;
        je !== void 0 && Bt > je && B?.(), Xe = je !== void 0 && Bt > je ? je : Bt;
      } else Xe = ri(ze, Be, je);
      const Te = Xe.toString();
      K(Xe), c?.({
        floatValue: Cn(Xe),
        formattedValue: Te,
        value: Te
      }, { source: "increment" }), setTimeout(() => _t(Y.current?.value.length), 0);
      return;
    }
    if (!uc(te)) return;
    let ee;
    const de = un(te), gt = un(ke), Qt = Math.max(de, gt), $e = 10 ** Qt;
    if (!Vc(te) && (typeof te != "number" || Number.isNaN(te))) ee = bo(it, Oe, xe);
    else if (xe !== void 0) {
      const Xe = (Math.round(Number(te) * $e) + Math.round(ke * $e)) / $e;
      Xe > xe && B?.(), ee = Xe <= xe ? Xe : xe;
    } else ee = (Math.round(Number(te) * $e) + Math.round(ke * $e)) / $e;
    const qe = ee.toFixed(Qt);
    K(parseFloat(qe)), c?.({
      floatValue: parseFloat(qe),
      formattedValue: qe,
      value: qe
    }, { source: "increment" }), setTimeout(() => _t(Y.current?.value.length), 0);
  };
  const lo = v.useRef(Rc);
  lo.current = () => {
    if (ve) {
      if (!fc(te, fe)) return;
      let Ue;
      const Te = Be !== void 0 ? Be : fe ? void 0 : BigInt(0), Ye = te;
      if (typeof Ye == "bigint") {
        const fn = Ye - Et;
        Te !== void 0 && fn < Te && R?.(), Ue = Te !== void 0 && fn < Te ? Te : fn;
      } else if (typeof Ye == "string" && Ye !== "") {
        const fn = As(Ye);
        if (fn === null) return;
        const br = fn - Et;
        Te !== void 0 && br < Te && R?.(), Ue = Te !== void 0 && br < Te ? Te : br;
      } else Ue = ri(ze, Te, je);
      const Bt = Ue.toString();
      K(Ue), c?.({
        floatValue: Cn(Ue),
        formattedValue: Bt,
        value: Bt
      }, { source: "decrement" }), setTimeout(() => _t(Y.current?.value.length), 0);
      return;
    }
    if (!uc(te)) return;
    let ee;
    const de = Oe !== void 0 ? Oe : fe ? Number.MIN_SAFE_INTEGER : 0, gt = un(te), Qt = un(ke), $e = Math.max(gt, Qt), qe = 10 ** $e;
    if (!Vc(te) && typeof te != "number" || Number.isNaN(te)) ee = bo(it, de, xe);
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
  const lt = (ee) => {
    const de = ee.clipboardData.getData("text"), gt = ce.decimalSeparator || ".", Qt = ce.thousandSeparator === !0 ? "," : ce.thousandSeparator === !1 ? void 0 : ce.thousandSeparator, $e = Bj(de, {
      decimalSeparator: gt,
      thousandSeparator: Qt,
      allowedDecimalSeparators: D || [".", ","],
      thousandsGroupStyle: ce.thousandsGroupStyle
    });
    if ($e !== de) {
      ee.preventDefault();
      const qe = Y.current;
      if (qe) {
        const Xe = qe.selectionStart ?? 0, Ue = qe.selectionEnd ?? 0, Te = qe.value, Ye = Te.substring(0, Xe) + $e + Te.substring(Ue);
        Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set?.call(qe, Ye), qe.dispatchEvent(new Event("change", { bubbles: !0 }));
        const Bt = Xe + $e.length;
        setTimeout(() => _t(Fj(Ye, Bt, qe.value, gt)), 0);
      }
    }
    ce.onPaste?.(ee);
  }, Zt = (ee) => {
    E?.(ee), !(z || !N) && (ee.key === "ArrowUp" && (ee.preventDefault(), io.current?.()), ee.key === "ArrowDown" && (ee.preventDefault(), lo.current?.()));
  }, $o = (ee) => {
    if (A?.(ee), ee.key === "Backspace") {
      const de = Y.current;
      de && de.selectionStart === 0 && de.selectionStart === de.selectionEnd && (ee.preventDefault(), window.setTimeout(() => _t(0), 0));
    }
  }, yr = (ee) => {
    V && window.setTimeout(() => Y.current?.select(), 0), X?.(ee);
  }, Do = (ee) => {
    let de = te;
    ve ? (x === "blur" && typeof de == "bigint" && (de = ri(de, Be, je)), P && typeof de == "string" && (de = Gj(de, {
      min: Be,
      max: je,
      clampBehavior: x
    }))) : typeof de == "number" ? x === "blur" && (de = bo(de, Oe, xe)) : typeof de == "string" && (de = Kj(de, {
      min: Oe,
      max: xe,
      trim: !!P && un(de) < 15,
      clamp: x === "blur"
    })), te !== de && K(de), C?.(ee);
  };
  wh(O, {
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
    ee.preventDefault(), Y.current?.focus(), Dn(de), U && (se.current = window.setTimeout(() => W(de), F));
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
      children: /* @__PURE__ */ l.jsx(Zf, { direction: "up" })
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
      children: /* @__PURE__ */ l.jsx(Zf, { direction: "down" })
    })]
  });
  return /* @__PURE__ */ l.jsx(Xt, {
    component: zj,
    allowNegative: H,
    className: Jn(Bc.root, n),
    size: _,
    ...ce,
    inputMode: ve ? "numeric" : "decimal",
    readOnly: z,
    disabled: L,
    value: typeof te == "bigint" ? te.toString() : te,
    getInputRef: at(re, Y),
    onValueChange: Ft,
    rightSection: g || z || !(ve ? fc(te, fe) : uc(te)) ? b : b || On,
    classNames: G,
    styles: ie,
    unstyled: s,
    __staticSelector: "NumberInput",
    decimalScale: ve ? 0 : S ? k : 0,
    onPaste: lt,
    onFocus: yr,
    onKeyDown: Zt,
    onKeyDownCapture: $o,
    rightSectionPointerEvents: M ?? (L ? "none" : void 0),
    rightSectionWidth: $ ?? `var(--ni-right-section-width-${_ || "sm"})`,
    allowLeadingZeros: I,
    allowedDecimalSeparators: D,
    onBlur: Do,
    attributes: Q,
    isAllowed: (ee) => {
      if (!(!w || w(ee))) return !1;
      if (x !== "strict") return !0;
      if (!ve) return Wj(ee.floatValue, Oe, xe);
      if (ee.value === "" || ee.value === "-") return !0;
      const de = As(ee.value);
      return de === null ? !0 : (Be === void 0 || de >= Be) && (je === void 0 || de <= je);
    }
  });
});
Wr.classes = {
  ...Xt.classes,
  ...Bc
};
Wr.varsResolver = Rg;
Wr.displayName = "@mantine/core/NumberInput";
const vu = v.createContext(null), yu = Ro(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, name: i, readOnly: c, disabled: d, ...u } = le("RadioGroup", null, e), p = ln(i), [h, m] = jt({
    value: t,
    defaultValue: n,
    finalValue: "",
    onChange: o
  }), g = (b) => !c && m(typeof b == "string" ? b : b.currentTarget.value);
  return /* @__PURE__ */ l.jsx(vu, {
    value: {
      value: h,
      onChange: g,
      size: r,
      name: p,
      disabled: d
    },
    children: /* @__PURE__ */ l.jsx(on.Wrapper, {
      size: r,
      ...s,
      ...u,
      labelElement: "div",
      __staticSelector: "RadioGroup",
      children: /* @__PURE__ */ l.jsx(Xm, {
        role: "radiogroup",
        children: a
      })
    })
  });
}));
yu.classes = on.Wrapper.classes;
yu.displayName = "@mantine/core/RadioGroup";
var Ag = { card: "m_9dc8ae12" };
const Lg = v.createContext(null), Yj = { withBorder: !0 }, $g = Ke((e, { radius: t }) => ({ card: { "--card-radius": zt(t) } })), Il = be((e) => {
  const t = le("RadioCard", Yj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: c, mod: d, withBorder: u, value: p, onClick: h, name: m, onKeyDown: g, attributes: b, ...w } = t, x = _e({
    name: "RadioCard",
    classes: Ag,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: i,
    varsResolver: $g,
    rootSelector: "card"
  }), { dir: C } = tl(), S = v.use(vu), k = typeof c == "boolean" ? c : S?.value === p || !1, E = m || S?.name, A = (O) => {
    if (g?.(O), !!E && [
      "ArrowDown",
      "ArrowUp",
      "ArrowLeft",
      "ArrowRight"
    ].includes(O.nativeEvent.code)) {
      O.preventDefault();
      const T = Array.from(document.querySelectorAll(`[role="radio"][name="${E}"]`)), L = T.findIndex((z) => z === O.target), M = L + 1 >= T.length ? 0 : L + 1, H = L - 1 < 0 ? T.length - 1 : L - 1;
      O.nativeEvent.code === "ArrowDown" && (T[M].focus(), T[M].click()), O.nativeEvent.code === "ArrowUp" && (T[H].focus(), T[H].click()), O.nativeEvent.code === "ArrowLeft" && (T[C === "ltr" ? H : M].focus(), T[C === "ltr" ? H : M].click()), O.nativeEvent.code === "ArrowRight" && (T[C === "ltr" ? M : H].focus(), T[C === "ltr" ? M : H].click());
    }
  };
  return /* @__PURE__ */ l.jsx(Lg, {
    value: { checked: k },
    children: /* @__PURE__ */ l.jsx(Mn, {
      mod: [{
        "with-border": u,
        checked: k
      }, d],
      ...x("card"),
      ...w,
      role: "radio",
      "aria-checked": k,
      name: E,
      onClick: (O) => {
        h?.(O), S?.onChange(p || "");
      },
      onKeyDown: A
    })
  });
});
Il.displayName = "@mantine/core/RadioCard";
Il.classes = Ag;
Il.varsResolver = $g;
var Dg = {
  indicator: "m_717d7ff6",
  icon: "m_3e4da632",
  "indicator--outline": "m_2980836c"
};
const Xj = { icon: xh }, Og = Ke((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = dl({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--radio-size": Ze(o, "radio-size"),
    "--radio-radius": t === void 0 ? void 0 : zt(t),
    "--radio-color": s === "outline" ? c : yt(n, e),
    "--radio-icon-size": typeof o == "number" ? `calc(${Ze(o, "radio-size")} * 0.4)` : Ze(o, "radio-icon-size"),
    "--radio-icon-color": r ? yt(r, e) : pa(a, e) ? fs({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), Rl = be((e) => {
  const t = le("RadioIndicator", Xj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: c, radius: d, color: u, iconColor: p, autoContrast: h, checked: m, mod: g, variant: b, disabled: w, attributes: x, ...C } = t, S = _e({
    name: "RadioIndicator",
    classes: Dg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: x,
    vars: i,
    varsResolver: Og,
    rootSelector: "indicator"
  }), k = v.use(Lg), E = typeof m == "boolean" ? m : k?.checked || !1;
  return /* @__PURE__ */ l.jsx(ae, {
    ...S("indicator", { variant: b }),
    variant: b,
    mod: [{
      checked: E,
      disabled: w
    }, g],
    ...C,
    children: /* @__PURE__ */ l.jsx(c, { ...S("icon") })
  });
});
Rl.displayName = "@mantine/core/RadioIndicator";
Rl.classes = Dg;
Rl.varsResolver = Og;
var zg = {
  root: "m_f3f1af94",
  inner: "m_89c4f5e4",
  icon: "m_f3ed6b2b",
  radio: "m_8a3dbb89",
  "radio--outline": "m_1bfe9d39"
};
const Jj = {
  labelPosition: "right",
  withErrorStyles: !0
}, Fg = Ke((e, { size: t, radius: n, color: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = dl({
    color: o || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--radio-size": Ze(t, "radio-size"),
    "--radio-radius": n === void 0 ? void 0 : zt(n),
    "--radio-color": s === "outline" ? c : yt(o, e),
    "--radio-icon-color": r ? yt(r, e) : pa(a, e) ? fs({
      color: o,
      theme: e,
      autoContrast: a
    }) : void 0,
    "--radio-icon-size": Ze(t, "radio-icon-size")
  } };
}), To = be((e) => {
  const t = le("Radio", Jj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, id: c, size: d, label: u, labelPosition: p, description: h, error: m, radius: g, color: b, variant: w, disabled: x, wrapperProps: C, icon: S = xh, rootRef: k, iconColor: E, onChange: A, mod: O, attributes: T, withErrorStyles: L, checked: M, ...H } = t, z = _e({
    name: "Radio",
    classes: zg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: T,
    vars: i,
    varsResolver: Fg
  }), _ = v.use(vu), $ = _?.size ?? d, q = t.size ? d : $, { styleProps: F, rest: I } = Jh(H), N = ln(c), P = [
    h ? `${N}-description` : void 0,
    m && typeof m != "boolean" ? `${N}-error` : void 0,
    I["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, D = _ ? _.value === I.value : void 0, V = {
    checked: D ?? M,
    name: I.name ?? _?.name,
    onChange: (R) => {
      _?.onChange(R), A?.(R);
    },
    disabled: _?.disabled ?? x
  };
  return /* @__PURE__ */ l.jsx(uu, {
    ...z("root"),
    __staticSelector: "Radio",
    __stylesApiProps: t,
    id: N,
    size: q,
    labelPosition: p,
    label: u,
    description: h,
    error: m,
    disabled: V.disabled,
    classNames: n,
    styles: s,
    unstyled: a,
    "data-checked": (D ?? M) || void 0,
    variant: w,
    ref: k,
    mod: O,
    attributes: T,
    ...F,
    ...C,
    children: /* @__PURE__ */ l.jsxs(ae, {
      ...z("inner"),
      mod: { "label-position": p },
      children: [/* @__PURE__ */ l.jsx(ae, {
        ...z("radio", {
          focusable: !0,
          variant: w
        }),
        ...I,
        ...V,
        component: "input",
        mod: {
          error: !!m,
          "with-error-styles": L
        },
        id: N,
        type: "radio",
        "aria-describedby": P
      }), /* @__PURE__ */ l.jsx(S, {
        ...z("icon"),
        "aria-hidden": !0
      })]
    })
  });
});
To.classes = zg;
To.varsResolver = Fg;
To.displayName = "@mantine/core/Radio";
To.Group = yu;
To.Card = Il;
To.Indicator = Rl;
function Zj({ offset: e, position: t, defaultOpened: n }) {
  const [o, r] = v.useState(n), s = v.useRef(null), { x: a, y: i, elements: c, refs: d, update: u, placement: p } = Sh({
    placement: t,
    middleware: [jh({
      crossAxis: !0,
      padding: 5,
      rootBoundary: "document"
    })]
  }), h = p.includes("right") ? e : t.includes("left") ? e * -1 : 0, m = p.includes("bottom") ? e : t.includes("top") ? e * -1 : 0, g = v.useCallback(({ clientX: b, clientY: w }) => {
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
      const w = qb(d.floating.current);
      return w.forEach((x) => {
        x.addEventListener("scroll", u);
      }), () => {
        b.removeEventListener("mousemove", g), w.forEach((x) => {
          x.removeEventListener("scroll", u);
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
var Al = {
  tooltip: "m_1b3c8819",
  arrow: "m_f898399f"
};
const Qj = {
  refProp: "ref",
  withinPortal: !0,
  offset: 10,
  position: "right",
  zIndex: ar("popover")
}, _g = Ke((e, { radius: t, color: n }) => ({ tooltip: {
  "--tooltip-radius": t === void 0 ? void 0 : zt(t),
  "--tooltip-bg": n ? yt(n, e) : void 0,
  "--tooltip-color": n ? "var(--mantine-color-white)" : void 0
} })), Ll = be((e) => {
  const t = le("TooltipFloating", Qj, e), { children: n, refProp: o, withinPortal: r, style: s, className: a, classNames: i, styles: c, unstyled: d, radius: u, color: p, label: h, offset: m, position: g, multiline: b, zIndex: w, disabled: x, defaultOpened: C, variant: S, vars: k, portalProps: E, attributes: A, ref: O, ...T } = t, L = dr(), M = _e({
    name: "TooltipFloating",
    props: t,
    classes: Al,
    className: a,
    style: s,
    classNames: i,
    styles: c,
    unstyled: d,
    attributes: A,
    rootSelector: "tooltip",
    vars: k,
    varsResolver: _g
  }), { handleMouseMove: H, x: z, y: _, opened: $, boundaryRef: q, floating: F, setOpened: I } = Zj({
    offset: m,
    position: g,
    defaultOpened: C
  }), N = nl(n);
  if (!N) throw new Error("[@mantine/core] Tooltip.Floating component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const P = at(q, Md(N), O), D = N.props, V = (B) => {
    D.onMouseEnter?.(B), H(B), I(!0);
  }, R = (B) => {
    D.onMouseLeave?.(B), I(!1);
  };
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(vi, {
    ...E,
    withinPortal: r,
    children: /* @__PURE__ */ l.jsx(ae, {
      ...T,
      ...M("tooltip", { style: {
        ...Ti(s, L),
        zIndex: w,
        display: !x && $ ? "block" : "none",
        top: Number.isFinite(_) ? Math.round(_) : "",
        left: Number.isFinite(z) ? Math.round(z) : ""
      } }),
      variant: S,
      ref: F,
      mod: { multiline: b },
      children: h
    })
  }), v.cloneElement(N, {
    ...D,
    [o]: P,
    onMouseEnter: V,
    onMouseLeave: R
  })] });
});
Ll.classes = Al;
Ll.varsResolver = _g;
Ll.displayName = "@mantine/core/TooltipFloating";
const Bg = v.createContext({ withinGroup: !1 }), ek = {
  openDelay: 0,
  closeDelay: 0
};
function bu(e) {
  const { openDelay: t, closeDelay: n, children: o } = le("TooltipGroup", ek, e);
  return /* @__PURE__ */ l.jsx(Bg, {
    value: { withinGroup: !0 },
    children: /* @__PURE__ */ l.jsx(Ub, {
      delay: {
        open: t,
        close: n
      },
      children: o
    })
  });
}
bu.displayName = "@mantine/core/TooltipGroup";
bu.extend = (e) => e;
function tk(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function nk(e) {
  const t = tk(e.middlewares), n = [Qb(e.offset)];
  return t.shift && n.push(jh(typeof t.shift == "boolean" ? { padding: 8 } : {
    padding: 8,
    ...t.shift
  })), t.flip && n.push(typeof t.flip == "boolean" ? pf() : pf(t.flip)), n.push(ew({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), t.inline ? n.push(typeof t.inline == "boolean" ? nc() : nc(t.inline)) : e.inline && n.push(nc()), n;
}
function ok(e) {
  const [t, n] = v.useState(e.defaultOpened), o = typeof e.opened == "boolean" ? e.opened : t, r = v.use(Bg).withinGroup, s = ln(), a = v.useCallback((E) => {
    n(E), E && w(s);
  }, [s]), { x: i, y: c, context: d, refs: u, placement: p, middlewareData: { arrow: { x: h, y: m } = {} } } = Sh({
    strategy: e.strategy,
    placement: e.position,
    open: o,
    onOpenChange: a,
    middleware: nk(e),
    whileElementsMounted: tw
  }), { delay: g, currentId: b, setCurrentId: w } = Wb(d, { id: s }), { getReferenceProps: x, getFloatingProps: C } = Kb([
    Gb(d, {
      enabled: e.events?.hover,
      delay: r ? g : {
        open: e.openDelay,
        close: e.closeDelay
      },
      mouseOnly: !e.events?.touch,
      handleClose: e.interactive ? Yb() : null
    }),
    Xb(d, {
      enabled: e.events?.focus,
      visibleOnly: !0
    }),
    Jb(d, { role: "tooltip" }),
    Zb(d, { enabled: typeof e.opened > "u" })
  ]), S = v.useRef(p);
  ll(() => {
    S.current !== p && (S.current = p, e.onPositionChange?.(p));
  }, [p]);
  const k = o && b && b !== s;
  return {
    x: i,
    y: c,
    arrowX: h,
    arrowY: m,
    reference: u.setReference,
    floating: u.setFloating,
    getFloatingProps: C,
    getReferenceProps: x,
    isGroupPhase: k,
    opened: o,
    placement: p
  };
}
const rk = {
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
  zIndex: ar("popover"),
  middlewares: {
    flip: !0,
    shift: !0,
    inline: !1
  }
}, Vg = Ke((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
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
}), fr = be((e) => {
  const t = le("Tooltip", rk, e), { children: n, position: o, refProp: r, label: s, openDelay: a, closeDelay: i, onPositionChange: c, opened: d, defaultOpened: u, withinPortal: p, radius: h, color: m, classNames: g, styles: b, unstyled: w, style: x, className: C, withArrow: S, arrowSize: k, arrowOffset: E, arrowRadius: A, arrowPosition: O, offset: T, transitionProps: L, multiline: M, events: H, interactive: z, zIndex: _, disabled: $, onClick: q, onMouseEnter: F, onMouseLeave: I, inline: N, variant: P, keepMounted: D, vars: V, portalProps: R, mod: B, floatingStrategy: X, middlewares: Q, autoContrast: re, attributes: ce, target: fe, ref: Ee, ...oe } = t, { dir: G } = tl(), ie = v.useRef(null), me = ok({
    position: nw(G, o),
    closeDelay: i,
    openDelay: a,
    onPositionChange: c,
    opened: d,
    defaultOpened: u,
    events: H,
    interactive: z,
    arrowRef: ie,
    arrowOffset: E,
    offset: typeof T == "number" ? T + (S ? k / 2 : 0) : T,
    inline: N,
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
    classes: Al,
    className: C,
    style: x,
    classNames: g,
    styles: b,
    unstyled: w,
    attributes: ce,
    rootSelector: "tooltip",
    vars: V,
    varsResolver: Vg
  }), te = nl(n);
  if (!fe && !te) throw new Error("[@mantine/core] Tooltip component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const K = ve("tooltip"), U = z && !$ && !!me.opened, Y = O === "merge" && S ? ow({
    position: me.placement,
    dir: G
  }) : void 0;
  if (fe) {
    const xe = If(L, {
      duration: 100,
      transition: "fade"
    });
    return /* @__PURE__ */ l.jsx(l.Fragment, { children: /* @__PURE__ */ l.jsx(vi, {
      ...R,
      withinPortal: p,
      children: /* @__PURE__ */ l.jsx(ki, {
        ...xe,
        keepMounted: D,
        mounted: !$ && !!me.opened,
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
          children: [s, /* @__PURE__ */ l.jsx(hf, {
            ref: ie,
            arrowX: me.arrowX,
            arrowY: me.arrowY,
            visible: S,
            position: me.placement,
            arrowSize: k,
            arrowOffset: E,
            arrowRadius: A,
            arrowPosition: O,
            ...ve("arrow")
          })]
        })
      })
    }) });
  }
  const se = te.props, Pe = at(me.reference, Md(te), Ee), Oe = If(L, {
    duration: 100,
    transition: "fade"
  });
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(vi, {
    ...R,
    withinPortal: p,
    children: /* @__PURE__ */ l.jsx(ki, {
      ...Oe,
      keepMounted: D,
      mounted: !$ && !!me.opened,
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
        children: [s, /* @__PURE__ */ l.jsx(hf, {
          ref: ie,
          arrowX: me.arrowX,
          arrowY: me.arrowY,
          visible: S,
          position: me.placement,
          arrowSize: k,
          arrowOffset: E,
          arrowRadius: A,
          arrowPosition: O,
          ...ve("arrow")
        })]
      })
    })
  }), v.cloneElement(te, me.getReferenceProps({
    onClick: q,
    onMouseEnter: F,
    onMouseLeave: I,
    onMouseMove: t.onMouseMove,
    onPointerDown: t.onPointerDown,
    onPointerEnter: t.onPointerEnter,
    ...se,
    className: Jn(C, se.className),
    [r]: Pe
  }))] });
});
fr.classes = Al;
fr.varsResolver = Vg;
fr.displayName = "@mantine/core/Tooltip";
fr.Floating = Ll;
fr.Group = bu;
var Hg = {
  root: "m_cf365364",
  indicator: "m_9e182ccd",
  label: "m_1738fcb2",
  input: "m_1714d588",
  control: "m_69686b9b",
  innerLabel: "m_78882f40"
};
const sk = { withItemsBorders: !0 }, qg = Ke((e, { radius: t, color: n, transitionDuration: o, size: r, transitionTimingFunction: s }) => ({ root: {
  "--sc-radius": t === void 0 ? void 0 : zt(t),
  "--sc-color": n ? yt(n, e) : void 0,
  "--sc-shadow": n ? void 0 : "var(--mantine-shadow-xs)",
  "--sc-transition-duration": o === void 0 ? void 0 : `${o}ms`,
  "--sc-transition-timing-function": s,
  "--sc-padding": Ze(r, "sc-padding"),
  "--sc-font-size": Ci(r)
} })), Mo = Ro((e) => {
  const t = le("SegmentedControl", sk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: c, value: d, defaultValue: u, onChange: p, size: h, name: m, disabled: g, readOnly: b, fullWidth: w, orientation: x, radius: C, color: S, transitionDuration: k, transitionTimingFunction: E, variant: A, autoContrast: O, withItemsBorders: T, mod: L, attributes: M, ref: H, ...z } = t, _ = _e({
    name: "SegmentedControl",
    props: t,
    classes: Hg,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: M,
    vars: i,
    varsResolver: qg
  }), $ = dr(), q = c.map((oe) => g0(oe) ? {
    label: `${oe}`,
    value: oe
  } : oe), F = u0(), [I, N] = v.useState(Ef()), [P, D] = v.useState(null), [V, R] = v.useState({}), B = (oe, G) => {
    oe === null || V[G] === oe || (V[G] = oe, R({ ...V }));
  }, [X, Q] = jt({
    value: d,
    defaultValue: u,
    finalValue: Array.isArray(c) ? q.find((oe) => !oe.disabled)?.value ?? c[0]?.value ?? null : null,
    onChange: p
  }), re = ln(m), ce = q.map((oe) => `${oe.value}`), fe = q.map((oe) => /* @__PURE__ */ v.createElement(ae, {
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
    "data-focus-ring": $.focusRing,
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
    __vars: { "--sc-label-color": S !== void 0 ? fs({
      color: S,
      theme: $,
      autoContrast: O
    }) : void 0 },
    key: `${oe.value}-label`
  }, /* @__PURE__ */ l.jsx("span", {
    ..._("innerLabel"),
    children: oe.label
  })))), Ee = at(H, D);
  return Pf(() => {
    N(Ef());
  }, [c.length]), Pf(() => {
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
      initialized: F,
      "with-items-borders": T
    }, L],
    ...z,
    role: "radiogroup",
    "data-disabled": g,
    children: [typeof X < "u" && /* @__PURE__ */ l.jsx(gl, {
      target: V[`${X}`],
      parent: P,
      component: "span",
      transitionDuration: "var(--sc-transition-duration)",
      ..._("indicator")
    }, I), fe]
  });
});
Mo.classes = Hg;
Mo.varsResolver = qg;
Mo.displayName = "@mantine/core/SegmentedControl";
const ak = {
  size: "sm",
  withCheckIcon: !0,
  allowDeselect: !0,
  checkIconPosition: "left",
  openOnFocus: !0
}, Or = Ro((e) => {
  const t = le([
    "Input",
    "InputWrapper",
    "Select"
  ], ak, e), { classNames: n, styles: o, unstyled: r, vars: s, dropdownOpened: a, defaultDropdownOpened: i, onDropdownClose: c, onDropdownOpen: d, onFocus: u, onBlur: p, onClick: h, onChange: m, data: g, value: b, defaultValue: w, selectFirstOptionOnChange: x, selectFirstOptionOnDropdownOpen: C, onOptionSubmit: S, comboboxProps: k, readOnly: E, disabled: A, filter: O, limit: T, withScrollArea: L, maxDropdownHeight: M, floatingHeight: H, size: z, searchable: _, rightSection: $, checkIconPosition: q, withCheckIcon: F, withAlignedLabels: I, nothingFoundMessage: N, name: P, form: D, searchValue: V, defaultSearchValue: R, onSearchChange: B, allowDeselect: X, error: Q, rightSectionPointerEvents: re, id: ce, clearable: fe, clearSectionMode: Ee, clearButtonProps: oe, hiddenInputProps: G, renderOption: ie, onClear: me, autoComplete: ve, scrollAreaProps: te, __defaultRightSection: K, __clearSection: U, __clearable: Y, chevronColor: se, autoSelectOnBlur: Pe, openOnFocus: Oe, attributes: xe, ...ke } = t, it = v.useMemo(() => Bm(g), [g]), Be = v.useRef({}), je = v.useMemo(() => Vm(it), [it]), Et = ln(ce), [ze, et, Cn] = jt({
    value: b,
    defaultValue: w,
    finalValue: null,
    onChange: m
  }), Ft = ze != null ? `${ze}` in je ? je[`${ze}`] : Be.current[`${ze}`] : void 0, un = i0(Ft), [_t, io, lo] = jt({
    value: V,
    defaultValue: R,
    finalValue: Ft ? Ft.label : "",
    onChange: B
  }), lt = lu({
    opened: a,
    defaultOpened: i,
    onDropdownOpen: () => {
      d?.(), C ? lt.selectFirstOption() : lt.updateSelectedOptionIndex("active", { scrollIntoView: !0 });
    },
    onDropdownClose: () => {
      c?.(), setTimeout(lt.resetSelectedOption, 0);
    }
  }), Zt = (W) => {
    io(W), lt.resetSelectedOption();
  }, { resolvedClassNames: $o, resolvedStyles: yr } = ul({
    props: t,
    styles: o,
    classNames: n
  });
  v.useEffect(() => {
    x && lt.selectFirstOption();
  }, [x, _t]), v.useEffect(() => {
    b === null && Zt(""), b != null && Ft && (un?.value !== Ft.value || un?.label !== Ft.label) && Zt(Ft.label);
  }, [b, Ft]), v.useEffect(() => {
    !Cn && !lo && Zt(ze != null ? `${ze}` in je ? je[`${ze}`]?.label : Be.current[`${ze}`]?.label || "" : "");
  }, [je, ze]), v.useEffect(() => {
    ze && `${ze}` in je && (Be.current[`${ze}`] = je[`${ze}`]);
  }, [je, ze]);
  const Do = /* @__PURE__ */ l.jsx(Re.ClearButton, {
    ...oe,
    onClear: () => {
      et(null, null), Zt(""), me?.();
    }
  }), Dn = fe && ze != null && !A && !E;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsxs(Re, {
    store: lt,
    __staticSelector: "Select",
    classNames: $o,
    styles: yr,
    unstyled: r,
    readOnly: E,
    size: z,
    attributes: xe,
    floatingHeight: H,
    keepMounted: Pe,
    onOptionSubmit: (W) => {
      S?.(W);
      const we = X && `${je[W].value}` == `${ze}` ? null : je[W], Fe = we ? we.value : null;
      Fe !== ze && et(Fe, we), !Cn && Zt(Fe != null && we?.label || ""), lt.closeDropdown();
    },
    ...k,
    children: [/* @__PURE__ */ l.jsx(Re.Target, {
      targetType: _ ? "input" : "button",
      autoComplete: ve,
      withExpandedAttribute: !0,
      children: /* @__PURE__ */ l.jsx(Xt, {
        id: Et,
        __defaultRightSection: /* @__PURE__ */ l.jsx(Re.Chevron, {
          size: z,
          error: Q,
          unstyled: r,
          color: se
        }),
        __clearSection: Do,
        __clearable: Dn,
        __clearSectionMode: Ee,
        rightSection: $,
        rightSectionPointerEvents: re || "none",
        ...ke,
        size: z,
        __staticSelector: "Select",
        disabled: A,
        readOnly: E || !_,
        value: _t,
        onChange: (W) => {
          if (qS(W)) {
            if (!E) {
              const we = pj(je, W.currentTarget.value);
              we && `${we.value}` != `${ze}` && (et(we.value, we), !Cn && Zt(we.label));
            }
            return;
          }
          Zt(W.currentTarget.value), lt.openDropdown(), x && lt.selectFirstOption();
        },
        onFocus: (W) => {
          Oe && _ && lt.openDropdown(), u?.(W);
        },
        onBlur: (W) => {
          Pe && lt.clickSelectedOption(), lt.closeDropdown();
          const we = ze != null && (`${ze}` in je ? je[`${ze}`] : Be.current[`${ze}`]);
          Zt(we && we.label || ""), p?.(W);
        },
        onClick: (W) => {
          _ ? lt.openDropdown() : lt.toggleDropdown(), h?.(W);
        },
        classNames: $o,
        styles: yr,
        unstyled: r,
        pointer: !_,
        error: Q,
        attributes: xe
      })
    }), /* @__PURE__ */ l.jsx(HS, {
      data: it,
      hidden: E || A,
      filter: O,
      search: _t,
      limit: T,
      hiddenWhenEmpty: !N,
      withScrollArea: L,
      maxDropdownHeight: M,
      filterOptions: !!_ && Ft?.label !== _t,
      value: ze,
      checkIconPosition: q,
      withCheckIcon: F,
      withAlignedLabels: I,
      nothingFoundMessage: N,
      unstyled: r,
      labelId: ke.label ? `${Et}-label` : void 0,
      "aria-label": ke.label ? void 0 : ke["aria-label"],
      renderOption: ie,
      scrollAreaProps: te
    })]
  }), /* @__PURE__ */ l.jsx(Re.HiddenInput, {
    value: ze,
    name: P,
    form: D,
    disabled: A,
    ...G
  })] });
});
Or.classes = {
  ...Xt.classes,
  ...Re.classes
};
Or.displayName = "@mantine/core/Select";
function Ug(e) {
  if (e !== void 0)
    return typeof e == "number" ? Je(e) : e;
}
function ik({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = dr(), i = t === void 0 ? e : t, c = o !== void 0, d = Ud({
    "--sg-spacing-x": qt($r(e)),
    "--sg-spacing-y": qt($r(i)),
    "--sg-auto-rows": r,
    ...c ? { "--sg-min-col-width": Ug(o) } : { "--sg-cols": $r(n)?.toString() }
  }), u = Qa(a.breakpoints).reduce((h, m) => (h[m] || (h[m] = {}), typeof e == "object" && e[m] !== void 0 && (h[m]["--sg-spacing-x"] = qt(e[m])), typeof i == "object" && i[m] !== void 0 && (h[m]["--sg-spacing-y"] = qt(i[m])), !c && typeof n == "object" && n[m] !== void 0 && (h[m]["--sg-cols"] = n[m]), h), {}), p = Zx(Qa(u), a.breakpoints).filter((h) => Qa(u[h.value]).length > 0).map((h) => ({
    query: `(min-width: ${a.breakpoints[h.value]})`,
    styles: u[h.value]
  }));
  return /* @__PURE__ */ l.jsx(qd, {
    styles: d,
    media: p,
    selector: s
  });
}
function hc(e) {
  return typeof e == "object" && e !== null ? Qa(e) : [];
}
function lk(e) {
  return e.sort((t, n) => ji(t) - ji(n));
}
function ck({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o }) {
  return lk(Array.from(/* @__PURE__ */ new Set([
    ...hc(e),
    ...hc(t),
    ...o !== void 0 ? [] : hc(n)
  ])));
}
function dk({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = t === void 0 ? e : t, i = o !== void 0, c = Ud({
    "--sg-spacing-x": qt($r(e)),
    "--sg-spacing-y": qt($r(a)),
    "--sg-auto-rows": r,
    ...i ? { "--sg-min-col-width": Ug(o) } : { "--sg-cols": $r(n)?.toString() }
  }), d = ck({
    spacing: e,
    verticalSpacing: t,
    cols: n,
    minColWidth: o
  }), u = d.reduce((h, m) => (h[m] || (h[m] = {}), typeof e == "object" && e[m] !== void 0 && (h[m]["--sg-spacing-x"] = qt(e[m])), typeof a == "object" && a[m] !== void 0 && (h[m]["--sg-spacing-y"] = qt(a[m])), !i && typeof n == "object" && n[m] !== void 0 && (h[m]["--sg-cols"] = n[m]), h), {}), p = d.map((h) => ({
    query: `simple-grid (min-width: ${h})`,
    styles: u[h]
  }));
  return /* @__PURE__ */ l.jsx(qd, {
    styles: c,
    container: p,
    selector: s
  });
}
var Wg = {
  container: "m_925c2d2c",
  root: "m_2415a157"
};
const uk = {
  cols: 1,
  spacing: "md",
  type: "media"
}, Un = be((e) => {
  const t = le("SimpleGrid", uk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, cols: c, verticalSpacing: d, spacing: u, type: p, minColWidth: h, autoFlow: m, autoRows: g, attributes: b, ...w } = t, x = _e({
    name: "SimpleGrid",
    classes: Wg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: i
  }), C = Xh(), S = h !== void 0 ? m || "auto-fill" : void 0;
  return p === "container" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(dk, {
    ...t,
    selector: `.${C}`
  }), /* @__PURE__ */ l.jsx("div", {
    ...x("container"),
    children: /* @__PURE__ */ l.jsx(ae, {
      ...x("root", { className: C }),
      ...w,
      "data-auto-cols": S
    })
  })] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(ik, {
    ...t,
    selector: `.${C}`
  }), /* @__PURE__ */ l.jsx(ae, {
    ...x("root", { className: C }),
    ...w,
    "data-auto-cols": S
  })] });
});
Un.classes = Wg;
Un.displayName = "@mantine/core/SimpleGrid";
const [fk, pk] = ro("Table component was not found in the tree");
var ba = {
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
function hk(e, t) {
  if (!t) return;
  const n = {};
  return t.columnBorder && e.withColumnBorders && (n["data-with-column-border"] = !0), t.rowBorder && e.withRowBorders && (n["data-with-row-border"] = !0), t.striped && e.striped && (n["data-striped"] = e.striped), t.highlightOnHover && e.highlightOnHover && (n["data-hover"] = !0), t.captionSide && e.captionSide && (n["data-side"] = e.captionSide), t.stickyHeader && e.stickyHeader && (n["data-sticky"] = !0), n;
}
function pr(e, t) {
  const n = `Table${e.charAt(0).toUpperCase()}${e.slice(1)}`, o = be((r) => {
    const s = le(n, {}, r), { classNames: a, className: i, style: c, styles: d, ...u } = s, p = pk();
    return /* @__PURE__ */ l.jsx(ae, {
      component: e,
      ...hk(p, t),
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
  return o.displayName = `@mantine/core/${n}`, o.classes = ba, o;
}
const Hc = pr("th", { columnBorder: !0 }), Kg = pr("td", { columnBorder: !0 }), si = pr("tr", {
  rowBorder: !0,
  striped: !0,
  highlightOnHover: !0
}), Gg = pr("thead", { stickyHeader: !0 }), Yg = pr("tbody"), Xg = pr("tfoot"), Jg = pr("caption", { captionSide: !0 }), mk = { type: "scrollarea" }, Zg = Ke((e, { minWidth: t, maxHeight: n, type: o }) => ({ scrollContainer: {
  "--table-min-width": Je(t),
  "--table-max-height": Je(n),
  "--table-overflow": o === "native" ? "auto" : void 0
} })), $l = be((e) => {
  const t = le("TableScrollContainer", mk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: c, minWidth: d, maxHeight: u, type: p, scrollAreaProps: h, attributes: m, ...g } = t, b = _e({
    name: "TableScrollContainer",
    classes: ba,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: m,
    vars: i,
    varsResolver: Zg,
    rootSelector: "scrollContainer"
  });
  return /* @__PURE__ */ l.jsx(ae, {
    component: p === "scrollarea" ? Ln : "div",
    ...p === "scrollarea" ? u ? {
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
$l.classes = ba;
$l.varsResolver = Zg;
$l.displayName = "@mantine/core/TableScrollContainer";
function wu({ data: e }) {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    e.caption && /* @__PURE__ */ l.jsx(Jg, { children: e.caption }),
    e.head && /* @__PURE__ */ l.jsx(Gg, { children: /* @__PURE__ */ l.jsx(si, { children: e.head.map((t, n) => /* @__PURE__ */ l.jsx(Hc, { children: t }, n)) }) }),
    e.body && /* @__PURE__ */ l.jsx(Yg, { children: e.body.map((t, n) => /* @__PURE__ */ l.jsx(si, { children: t.map((o, r) => /* @__PURE__ */ l.jsx(Kg, { children: o }, r)) }, n)) }),
    e.foot && /* @__PURE__ */ l.jsx(Xg, { children: /* @__PURE__ */ l.jsx(si, { children: e.foot.map((t, n) => /* @__PURE__ */ l.jsx(Hc, { children: t }, n)) }) })
  ] });
}
wu.displayName = "@mantine/core/TableDataRenderer";
const gk = {
  withRowBorders: !0,
  verticalSpacing: 7
}, Qg = Ke((e, { layout: t, captionSide: n, horizontalSpacing: o, verticalSpacing: r, borderColor: s, stripedColor: a, highlightOnHoverColor: i, striped: c, highlightOnHover: d, stickyHeaderOffset: u, stickyHeader: p }) => ({ table: {
  "--table-layout": t,
  "--table-caption-side": n,
  "--table-horizontal-spacing": qt(o),
  "--table-vertical-spacing": qt(r),
  "--table-border-color": s ? yt(s, e) : void 0,
  "--table-striped-color": c && a ? yt(a, e) : void 0,
  "--table-highlight-on-hover-color": d && i ? yt(i, e) : void 0,
  "--table-sticky-header-offset": p ? Je(u) : void 0
} })), xt = be((e) => {
  const t = le("Table", gk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, horizontalSpacing: c, verticalSpacing: d, captionSide: u, stripedColor: p, highlightOnHoverColor: h, striped: m, highlightOnHover: g, withColumnBorders: b, withRowBorders: w, withTableBorder: x, borderColor: C, layout: S, data: k, children: E, stickyHeader: A, stickyHeaderOffset: O, mod: T, tabularNums: L, attributes: M, ...H } = t, z = _e({
    name: "Table",
    props: t,
    className: o,
    style: r,
    classes: ba,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: M,
    rootSelector: "table",
    vars: i,
    varsResolver: Qg,
    stable: !0
  }), _ = m === !0 ? "odd" : m || void 0, $ = u || "bottom", q = v.useMemo(() => ({
    getStyles: z,
    stickyHeader: A,
    striped: _,
    highlightOnHover: g,
    withColumnBorders: b,
    withRowBorders: w,
    captionSide: $
  }), [
    z,
    A,
    _,
    g,
    b,
    w,
    $
  ]);
  return /* @__PURE__ */ l.jsx(fk, {
    value: q,
    children: /* @__PURE__ */ l.jsx(ae, {
      component: "table",
      mod: [{
        withTableBorder: x,
        tabularNums: L
      }, T],
      ...z("table"),
      ...H,
      children: E || !!k && /* @__PURE__ */ l.jsx(wu, { data: k })
    })
  });
});
xt.classes = ba;
xt.varsResolver = Qg;
xt.displayName = "@mantine/core/Table";
xt.Td = Kg;
xt.Th = Hc;
xt.Tr = si;
xt.Thead = Gg;
xt.Tbody = Yg;
xt.Tfoot = Xg;
xt.Caption = Jg;
xt.ScrollContainer = $l;
xt.DataRenderer = wu;
const [vk, xu] = ro("Tabs component was not found in the tree");
var wa = {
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
const Su = be((e) => {
  const t = le("TabsList", null, e), { children: n, className: o, grow: r, justify: s, classNames: a, styles: i, style: c, mod: d, ...u } = t, p = xu();
  return /* @__PURE__ */ l.jsx(ae, {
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
Su.classes = wa;
Su.displayName = "@mantine/core/TabsList";
const ju = be((e) => {
  const t = le("TabsPanel", null, e), { children: n, className: o, value: r, classNames: s, styles: a, style: i, mod: c, keepMounted: d, ...u } = t, p = Gh(), h = xu();
  v.useEffect(() => (h.setMountedPanel(r, !0), () => {
    h.setMountedPanel(r, !1);
  }), [r]);
  const m = h.value === r, g = h.keepMounted || d, b = h.keepMountedMode !== "display-none", w = g && b && p !== "test" ? /* @__PURE__ */ l.jsx(v.Activity, {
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
    children: w
  });
});
ju.classes = wa;
ju.displayName = "@mantine/core/TabsPanel";
const ku = be((e) => {
  const t = le("TabsTab", null, e), { className: n, children: o, rightSection: r, leftSection: s, value: a, onClick: i, onKeyDown: c, disabled: d, color: u, style: p, classNames: h, styles: m, vars: g, mod: b, tabIndex: w, ...x } = t, C = dr(), { dir: S } = tl(), k = xu(), E = a === k.value, A = (T) => {
    k.onChange(k.allowTabDeactivation && a === k.value ? null : a), i?.(T);
  }, O = {
    classNames: h,
    styles: m,
    props: t
  };
  return /* @__PURE__ */ l.jsxs(Mn, {
    ...k.getStyles("tab", {
      className: n,
      style: p,
      variant: k.variant,
      ...O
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
    tabIndex: w !== void 0 ? w : E || k.value === null ? 0 : -1,
    "aria-controls": k.mountedPanels.current.has(a) ? k.getPanelId(a) : void 0,
    onClick: A,
    __vars: { "--tabs-color": u ? yt(u, C) : void 0 },
    onKeyDown: gh({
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
ku.classes = wa;
ku.displayName = "@mantine/core/TabsTab";
const tp = "Tabs.Tab or Tabs.Panel component was rendered with invalid value or without value", yk = {
  keepMounted: !0,
  keepMountedMode: "activity",
  orientation: "horizontal",
  loop: !0,
  activateTabWithKeyboard: !0,
  variant: "default",
  placement: "left"
}, ev = Ke((e, { radius: t, color: n, autoContrast: o }) => ({ root: {
  "--tabs-radius": zt(t),
  "--tabs-color": yt(n, e),
  "--tabs-text-color": pa(o, e) ? fs({
    color: n,
    theme: e,
    autoContrast: o
  }) : void 0
} })), wt = be((e) => {
  const t = le("Tabs", yk, e), { defaultValue: n, value: o, onChange: r, orientation: s, children: a, loop: i, id: c, activateTabWithKeyboard: d, allowTabDeactivation: u, variant: p, color: h, radius: m, inverted: g, placement: b, keepMounted: w, keepMountedMode: x, classNames: C, styles: S, unstyled: k, className: E, style: A, vars: O, autoContrast: T, mod: L, attributes: M, ...H } = t, z = ln(c), _ = v.useRef(/* @__PURE__ */ new Set()), $ = n0(), q = v.useCallback((P, D) => {
    const V = _.current;
    D && !V.has(P) ? (V.add(P), $()) : !D && V.has(P) && (V.delete(P), $());
  }, []), [F, I] = jt({
    value: o,
    defaultValue: n,
    finalValue: null,
    onChange: r
  }), N = _e({
    name: "Tabs",
    props: t,
    classes: wa,
    className: E,
    style: A,
    classNames: C,
    styles: S,
    unstyled: k,
    attributes: M,
    vars: O,
    varsResolver: ev
  });
  return /* @__PURE__ */ l.jsx(vk, {
    value: {
      placement: b,
      value: F,
      orientation: s,
      id: z,
      loop: i,
      activateTabWithKeyboard: d,
      getTabId: Ni(`${z}-tab`, tp),
      getPanelId: Ni(`${z}-panel`, tp),
      onChange: I,
      allowTabDeactivation: u,
      variant: p,
      color: h,
      radius: m,
      inverted: g,
      keepMounted: w,
      keepMountedMode: x,
      unstyled: k,
      getStyles: N,
      mountedPanels: _,
      setMountedPanel: q
    },
    children: /* @__PURE__ */ l.jsx(ae, {
      id: z,
      variant: p,
      mod: [{
        orientation: s,
        inverted: s === "horizontal" && g,
        placement: s === "vertical" && b
      }, L],
      ...N("root"),
      ...H,
      children: a
    })
  });
});
wt.classes = wa;
wt.varsResolver = ev;
wt.displayName = "@mantine/core/Tabs";
wt.Tab = ku;
wt.Panel = ju;
wt.List = Su;
const Qe = be((e) => {
  const t = le([
    "Input",
    "InputWrapper",
    "TextInput"
  ], null, e);
  return /* @__PURE__ */ l.jsx(Xt, {
    component: "input",
    ...t,
    __staticSelector: "TextInput"
  });
});
Qe.classes = Xt.classes;
Qe.displayName = "@mantine/core/TextInput";
function Ws(e, t) {
  for (const n of t) {
    if (n.value === e) return n;
    if (Array.isArray(n.children)) {
      const o = Ws(e, n.children);
      if (o) return o;
    }
  }
  return null;
}
function Mi(e, t, n = []) {
  const o = Ws(e, t);
  return o ? !Array.isArray(o.children) || o.children.length === 0 ? [o.value] : (o.children.forEach((r) => {
    Array.isArray(r.children) && r.children.length > 0 ? Mi(r.value, t, n) : n.push(r.value);
  }), n) : n;
}
function tv(e) {
  return e.reduce((t, n) => (Array.isArray(n.children) && n.children.length > 0 ? t.push(...tv(n.children)) : t.push(n.value), t), []);
}
function Dl(e, t, n = []) {
  const o = [];
  for (const r of e) if (Array.isArray(r.children) && r.children.length > 0) {
    const s = Dl(r.children, t, n);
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
function bk(e, t, n) {
  return n.length === 0 ? !1 : n.includes(e) ? !0 : Dl(t, n).result.some((o) => o.value === e && o.checked);
}
const wk = om(bk);
function xk(e, t, n) {
  return n.length === 0 ? !1 : Dl(t, n).result.some((o) => o.value === e && o.indeterminate);
}
const Sk = om(xk);
function nv(e, t, n, o = {}) {
  return t.forEach((r) => {
    o[r.value] = r.value in e ? e[r.value] : r.value === n, Array.isArray(r.children) && nv(e, r.children, n, o);
  }), o;
}
function jk(e, t, n) {
  if (n) return e;
  const o = [];
  return e.forEach((r) => o.push(...Mi(r, t))), Array.from(new Set(o));
}
function ov(e) {
  const t = [];
  for (const n of e)
    t.push(n.value), Array.isArray(n.children) && n.children.length > 0 && t.push(...ov(n.children));
  return t;
}
function rv({ initialSelectedState: e = [], expandedState: t, initialCheckedState: n = [], checkedState: o, initialExpandedState: r = {}, selectedState: s, multiple: a = !1, onNodeCollapse: i, onNodeExpand: c, onCheckedStateChange: d, onSelectedStateChange: u, onExpandedStateChange: p, onLoadChildren: h, checkStrictly: m = !1 } = {}) {
  const [g, b] = v.useState([]), [w, x] = jt({
    value: t,
    defaultValue: r,
    finalValue: {},
    onChange: p
  }), [C, S] = jt({
    value: s,
    defaultValue: e,
    finalValue: [],
    onChange: u
  }), [k, E] = jt({
    value: o,
    defaultValue: n,
    finalValue: [],
    onChange: d
  }), [A, O] = v.useState(null), T = v.useRef(/* @__PURE__ */ new Set()), L = v.useRef(/* @__PURE__ */ new Set()), [M, H] = v.useState([]), [z, _] = v.useState({}), $ = v.useCallback((K) => {
    x(nv(w, K, C)), E(jk(k, K, m)), b(K);
  }, [
    C,
    k,
    w,
    m
  ]), q = v.useCallback(async (K) => {
    if (h && !(T.current.has(K) || L.current.has(K))) {
      T.current.add(K), H(Array.from(T.current)), _((U) => {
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
        T.current.delete(K), H(Array.from(T.current));
      }
    }
  }, [h]), F = v.useCallback((K) => {
    if (!h) return;
    const U = Ws(K, g);
    U && U.hasChildren && !Array.isArray(U.children) && q(K);
  }, [
    h,
    g,
    q
  ]), I = v.useCallback((K) => {
    const U = {
      ...w,
      [K]: !w[K]
    };
    U[K] ? c?.(K) : i?.(K), U[K] && F(K), x(U);
  }, [
    i,
    c,
    w,
    F
  ]), N = v.useCallback((K) => {
    w[K] !== !1 && i?.(K), x({
      ...w,
      [K]: !1
    });
  }, [i, w]), P = v.useCallback((K) => {
    w[K] !== !0 && c?.(K), F(K), x({
      ...w,
      [K]: !0
    });
  }, [
    c,
    w,
    F
  ]), D = v.useCallback(() => {
    const K = { ...w };
    Object.keys(K).forEach((U) => {
      K[U] = !0, F(U);
    }), x(K);
  }, [w, F]), V = v.useCallback(() => {
    const K = { ...w };
    Object.keys(K).forEach((U) => {
      K[U] = !1;
    }), x(K);
  }, [w]), R = v.useCallback((K) => {
    if (!a)
      return C.includes(K) ? (O(null), []) : (O(K), [K]);
    if (C.includes(K))
      return O(null), C.filter((U) => U !== K);
    O(K), S([...C, K]);
  }, [C]), B = v.useCallback((K) => {
    O(K), S(a ? C.includes(K) ? C : [...C, K] : [K]);
  }, [C]), X = v.useCallback((K) => {
    A === K && O(null), S(C.filter((U) => U !== K));
  }, [C]), Q = v.useCallback(() => {
    S([]), O(null);
  }, []), re = v.useCallback((K) => {
    if (m)
      k.includes(K) || E([...k, K]);
    else {
      const U = Mi(K, g);
      E(Array.from(/* @__PURE__ */ new Set([...k, ...U])));
    }
  }, [
    g,
    k,
    m
  ]), ce = v.useCallback((K) => {
    if (m) E(k.filter((U) => U !== K));
    else {
      const U = Mi(K, g);
      E(k.filter((Y) => !U.includes(Y)));
    }
  }, [
    g,
    k,
    m
  ]), fe = v.useCallback(() => {
    E(m ? ov(g) : tv(g));
  }, [g, m]), Ee = v.useCallback(() => {
    E([]);
  }, []), oe = v.useCallback(() => m ? k.map((K) => {
    const U = Ws(K, g);
    return {
      checked: !0,
      indeterminate: !1,
      value: K,
      hasChildren: U ? Array.isArray(U.children) && U.children.length > 0 || !!U.hasChildren : !1
    };
  }) : Dl(g, k).result, [
    m,
    k,
    g
  ]), G = v.useCallback((K) => m ? k.includes(K) : wk(K, g, k), [
    m,
    k,
    g
  ]), ie = v.useCallback((K) => m ? !1 : Sk(K, g, k), [
    m,
    k,
    g
  ]), me = v.useCallback((K) => M.includes(K), [M]), ve = v.useCallback((K) => z[K] || null, [z]), te = v.useCallback((K) => {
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
    initialize: $,
    toggleExpanded: I,
    collapse: N,
    expand: P,
    expandAllNodes: D,
    collapseAllNodes: V,
    setExpandedState: x,
    checkNode: re,
    uncheckNode: ce,
    checkAllNodes: fe,
    uncheckAllNodes: Ee,
    setCheckedState: E,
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
    $,
    I,
    N,
    P,
    D,
    V,
    x,
    re,
    ce,
    fe,
    Ee,
    E,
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
function kk(e, t, n) {
  const o = Ws(t, e);
  if (!o || !o.children) return !1;
  function r(s) {
    for (const a of s)
      if (a.value === n || a.children && r(a.children)) return !0;
    return !1;
  }
  return r(o.children);
}
function Ck(e, t, n, o) {
  const r = t.getBoundingClientRect(), s = e.clientY - r.top, a = r.height;
  return n ? o ? s < a * 0.5 ? "before" : "inside" : s < a * 0.25 ? "before" : s > a * 0.75 ? "after" : "inside" : s < a * 0.5 ? "before" : "after";
}
const Ek = {
  elementProps: {},
  dragHandleProps: void 0
};
function Nk({ nodeValue: e, hasChildren: t, isExpanded: n, data: o, onDragDrop: r, dragStateRef: s, allowDrop: a, withDragHandle: i }) {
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
        if (!w || w === e || kk(o, w, e)) return;
        const x = b.currentTarget, C = Ck(b, x, t, n);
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
  } : Ek;
}
function np(e, t, n) {
  if (!e || !t) return [];
  const o = n.indexOf(e), r = n.indexOf(t), s = Math.min(o, r), a = Math.max(o, r);
  return n.slice(s, a + 1);
}
function Pk(e, t) {
  for (let n = e; n && n !== t; ) {
    if (n.style.display === "none") return !1;
    n = n.parentElement;
  }
  return !0;
}
function Cu({ node: e, getStyles: t, rootIndex: n, controller: o, expandOnClick: r, selectOnClick: s, isSubtree: a, level: i = 1, renderNode: c, flatValues: d, allowRangeSelection: u, expandOnSpace: p, checkOnSpace: h, keepMounted: m, onDragDrop: g, allowDrop: b, withDragHandle: w, dragStateRef: x, data: C }) {
  const S = v.useRef(null), k = Array.isArray(e.children) && e.children.length > 0, E = !!e.hasChildren && !k, A = k || E, O = o.isNodeLoading(e.value), T = o.getNodeLoadError(e.value), L = o.expandedState[e.value] || !1, M = (e.children || []).map((N) => /* @__PURE__ */ l.jsx(Cu, {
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
    onDragDrop: g,
    allowDrop: b,
    withDragHandle: w,
    dragStateRef: x,
    data: C
  }, N.value)), { elementProps: H, dragHandleProps: z } = Nk({
    nodeValue: e.value,
    hasChildren: A,
    isExpanded: L,
    data: C,
    onDragDrop: g,
    dragStateRef: x,
    allowDrop: b,
    withDragHandle: w
  }), _ = (N) => {
    if (N.nativeEvent.code === "ArrowRight")
      if (N.stopPropagation(), N.preventDefault(), L) {
        const P = N.currentTarget.querySelector("[role=treeitem]");
        P?.setAttribute("data-focus-ring", "true"), P?.focus();
      } else o.expand(e.value);
    if (N.nativeEvent.code === "ArrowLeft") {
      if (N.stopPropagation(), N.preventDefault(), L && A) o.collapse(e.value);
      else if (a) {
        const P = mf(N.currentTarget, "[role=treeitem]");
        P?.setAttribute("data-focus-ring", "true"), P?.focus();
      }
    }
    if (N.nativeEvent.code === "ArrowDown" || N.nativeEvent.code === "ArrowUp") {
      const P = mf(N.currentTarget, "[data-tree-root]");
      if (!P) return;
      N.stopPropagation(), N.preventDefault();
      const D = Array.from(P.querySelectorAll("[role=treeitem]")).filter((X) => Pk(X, P)), V = D.indexOf(N.currentTarget);
      if (V === -1) return;
      const R = N.nativeEvent.code === "ArrowDown" ? V + 1 : V - 1, B = D[R];
      if (B?.setAttribute("data-focus-ring", "true"), B?.focus(), N.shiftKey) {
        const X = D[R];
        X && o.setSelectedState(np(o.anchorNode, X.dataset.value, d));
      }
    }
    N.nativeEvent.code === "Space" && (p && (N.stopPropagation(), N.preventDefault(), o.toggleExpanded(e.value)), h && (N.stopPropagation(), N.preventDefault(), o.isNodeChecked(e.value) ? o.uncheckNode(e.value) : o.checkNode(e.value)));
  }, $ = (N) => {
    N.stopPropagation(), u && N.shiftKey && o.anchorNode ? (o.setSelectedState(np(o.anchorNode, e.value, d)), S.current?.focus()) : (r && o.toggleExpanded(e.value), s && o.select(e.value), S.current?.focus());
  }, q = o.selectedState.includes(e.value), F = {
    ...t("label"),
    onClick: $,
    "data-selected": q || void 0,
    "data-value": e.value,
    ...H
  }, I = L && O && M.length === 0;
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
        isLoading: O,
        loadError: T,
        elementProps: F,
        dragHandleProps: z
      }) : /* @__PURE__ */ l.jsx("div", {
        ...F,
        children: e.label
      }),
      I && /* @__PURE__ */ l.jsx(ae, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": i,
        children: /* @__PURE__ */ l.jsx("li", {
          ...t("node", { style: { "--label-offset": `calc(var(--level-offset) * ${i})` } }),
          children: /* @__PURE__ */ l.jsx("div", {
            ...t("label"),
            children: /* @__PURE__ */ l.jsx(Zh, {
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
Cu.displayName = "@mantine/core/TreeNode";
var sv = {
  root: "m_f698e191",
  subtree: "m_75f3ecf",
  node: "m_f6970eb1",
  label: "m_dc283425",
  flatLine: "m_c03b303c",
  flatLineClosing: "m_bf7448d9"
};
function av(e) {
  return e.reduce((t, n) => (t.push(n.value), n.children && t.push(...av(n.children)), t), []);
}
const Tk = {
  expandOnClick: !0,
  allowRangeSelection: !0,
  expandOnSpace: !0
}, iv = Ke((e, { levelOffset: t }) => ({ root: { "--level-offset": qt(t) } })), Ol = be((e) => {
  const t = le("Tree", Tk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: c, expandOnClick: d, tree: u, renderNode: p, selectOnClick: h, clearSelectionOnOutsideClick: m, allowRangeSelection: g, expandOnSpace: b, levelOffset: w, checkOnSpace: x, keepMounted: C, onDragDrop: S, allowDrop: k, withDragHandle: E, withLines: A, attributes: O, ref: T, ...L } = t, M = rv(), H = u || M, z = v.useRef({
    draggedValue: null,
    currentDropTarget: null
  }), _ = _e({
    name: "Tree",
    classes: sv,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: O,
    vars: i,
    varsResolver: iv
  }), $ = rw(() => m && H.clearSelected()), q = at(T, $), F = v.useMemo(() => av(c), [c]);
  v.useEffect(() => {
    H.initialize(c);
  }, [c]);
  const I = c.map((N, P) => /* @__PURE__ */ l.jsx(Cu, {
    node: N,
    getStyles: _,
    rootIndex: P,
    expandOnClick: d,
    selectOnClick: h,
    controller: H,
    renderNode: p,
    flatValues: F,
    allowRangeSelection: g,
    expandOnSpace: b,
    checkOnSpace: x,
    keepMounted: C,
    onDragDrop: S,
    allowDrop: k,
    withDragHandle: E,
    dragStateRef: z,
    data: c
  }, N.value));
  return /* @__PURE__ */ l.jsx(ae, {
    component: "ul",
    ref: q,
    ..._("root"),
    ...L,
    role: "tree",
    "aria-multiselectable": H.multiple,
    "data-tree-root": !0,
    "data-with-lines": A || void 0,
    children: I
  });
});
Ol.displayName = "@mantine/core/Tree";
Ol.classes = sv;
Ol.varsResolver = iv;
function Mk(e) {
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
function lv(e, t) {
  const { created: n = [], changed: o = [], removed: r = [] } = e ?? {}, s = (c) => t ? t.has(c) : !r.includes(c), a = n.find(s) ?? o.find(s), i = a ?? r[0] ?? n[0] ?? o[0];
  return { layerId: i, layerName: i && t?.get(i), canFocus: !!a };
}
function cv(e, t, n) {
  const { project: o, documentId: r, transaction: s, version: a, actor: i, source: c, recordedAt: d, operation: u } = e, p = Mk(u);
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
    ...lv(e, n),
    canUndo: t && i.kind === "agent" && (p === "applied" || p === "batchApplied")
  };
}
function Ik(e, t) {
  return [t, ...e.filter(
    (n) => n.transaction !== t.transaction || n.documentId !== t.documentId || n.project !== t.project
  ).slice(0, 49)];
}
function Rk(e, t, n) {
  const o = e.slice().reverse();
  if (t === n) return o;
  const r = [];
  for (const s of n) {
    if (t.includes(s) || o.some((a) => a.project === s.project && a.documentId === s.documentId && a.transaction === s.transaction)) break;
    r.push(s);
  }
  return r.concat(o).slice(0, 50);
}
function Ak(e, t, n) {
  const o = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
  return e.map((a) => {
    const i = cv(a, !o.has(a.project), n?.(a));
    i.projectName = t.get(a.project), o.add(a.project);
    const c = r.get(a.project) ?? /* @__PURE__ */ new Set();
    if (i.layerId && c.has(i.layerId) && (i.canFocus = !1), (a.operation === "undo" || a.operation === "redo") && s.add(a.project), !s.has(a.project)) for (const d of a.removed) c.add(d);
    return r.set(a.project, c), i;
  });
}
function Lk(e, t, n, o, r) {
  const s = e.filter((d) => d.project === t && d.documentId === n), a = new Map(s.map((d) => [d.transaction, d])), i = o?.sequence ?? 0, c = s.filter((d) => d.sequence > i).map((d, u) => cv(d, u === 0, r));
  if (o)
    for (let d = o.entries.length - 1; d >= 0 && c.length < 50; d--) {
      const u = o.entries[d], { transaction: p, position: h, actor: m, kind: g, recordedAt: b, operation: w, outcome: x } = u, C = a.get(p), S = c.length === 0;
      c.push({
        project: t,
        documentId: n,
        transaction: p,
        version: h,
        actor: m,
        kind: g,
        recordedAt: b,
        operation: C?.operation ?? w?.op,
        source: C?.source,
        ...lv(x ?? C, r),
        canUndo: S && o.sequence === void 0 ? void 0 : S && m.kind === "agent" && (g === "applied" || g === "batchApplied")
      });
    }
  return c;
}
function $k(e) {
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
function op(e) {
  return !e.includes("'") && !/[\r\n]/.test(e) ? `'${e}'` : JSON.stringify(e);
}
function dv(e) {
  const t = ["mcp", "--workspace", e.workspace], n = JSON.stringify(
    { mcpServers: { assemblash: { command: e.executable, args: t } } },
    null,
    2
  ), o = [
    "[mcp_servers.assemblash]",
    `command = ${op(e.executable)}`,
    `args = [${t.map(op).join(", ")}]`
  ].join(`
`);
  return [
    { id: "json", title: f("agents.jsonTitle"), hint: f("agents.jsonHint"), text: n },
    { id: "codex", title: f("agents.codexTitle"), hint: f("agents.codexHint"), text: o },
    { id: "url", title: f("agents.urlTitle"), hint: f("agents.urlHint"), text: e.mcpUrl }
  ];
}
async function uv(e) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(e);
    return;
  }
  const t = document.createElement("textarea");
  t.value = e, t.setAttribute("readonly", ""), t.style.position = "fixed", t.style.opacity = "0", document.body.append(t), t.select();
  const n = document.execCommand("copy");
  if (t.remove(), !n) throw new Error(f("agents.copyRefused"));
}
function Dk({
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
  const i = n === null ? [] : dv(n);
  return /* @__PURE__ */ l.jsxs(
    dt,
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
        /* @__PURE__ */ l.jsx(wo, { align: "center", justify: "between", gap: "3", mb: "md", children: /* @__PURE__ */ l.jsxs("div", { children: [
          /* @__PURE__ */ l.jsx(J, { component: "p", size: "xs", fw: 600, mb: 4, style: { letterSpacing: "0.08em" }, children: f("agents.protocol") }),
          /* @__PURE__ */ l.jsx(Nf, { order: 2, size: "h2", m: 0, children: f("agents.dialogTitle") })
        ] }) }),
        /* @__PURE__ */ l.jsx(J, { component: "p", size: "sm", c: "dimmed", mb: "sm", children: f("agents.introLocal") }),
        /* @__PURE__ */ l.jsx(J, { component: "p", size: "sm", c: "dimmed", mb: "md", children: f("agents.introConfig") }),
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
        /* @__PURE__ */ l.jsx(pe, { id: "agents-blocks", gap: "md", children: i.map((c) => /* @__PURE__ */ l.jsxs(pe, { component: "section", className: "agent-block", "data-block": c.id, gap: "xs", children: [
          /* @__PURE__ */ l.jsxs(wo, { align: "center", justify: "between", gap: "md", my: "sm", children: [
            /* @__PURE__ */ l.jsx(Nf, { order: 3, size: "h4", m: 0, children: c.title }),
            /* @__PURE__ */ l.jsxs(
              ne,
              {
                size: "xs",
                variant: "light",
                className: "agent-copy",
                onClick: () => {
                  uv(c.text).then(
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
          /* @__PURE__ */ l.jsx(J, { component: "p", size: "xs", c: "dimmed", mb: "xs", children: c.hint }),
          /* @__PURE__ */ l.jsx("pre", { className: "agents-config", children: /* @__PURE__ */ l.jsx("code", { children: c.text }) })
        ] }, c.id)) }),
        /* @__PURE__ */ l.jsx(wo, { justify: "flex-end", gap: "md", mt: "lg", children: /* @__PURE__ */ l.jsx(ne, { id: "agents-done", onClick: () => s(!1), children: f("common.done") }) })
      ]
    }
  );
}
function Ok(e) {
  const t = document.createElement("div");
  t.dataset.island = "agents", document.body.append(t);
  const n = { current: null };
  He("agents", t, /* @__PURE__ */ l.jsx(Dk, { host: e, controller: n }));
  async function o() {
    try {
      const s = await yi();
      n.current?.(s);
    } catch (s) {
      const a = s instanceof Ne ? s.message : String(s);
      e.say(f("agents.openError", { error: a }), "error");
      return;
    }
  }
  async function r() {
    try {
      const a = dv(await yi()).find((i) => i.id === "json");
      await uv(a.text), e.say(f("agents.copied", { title: f("home.mcpConfig") }));
    } catch (s) {
      e.say(f("agents.copyError", { error: String(s) }), "error");
    }
  }
  return { open: o, copyConfig: r };
}
const fv = [
  { id: "png", label: "PNG", detail: "export.pngDetail", icon: "ph-image" },
  { id: "svg", label: "SVG", detail: "export.svgDetail", icon: "ph-file-svg" },
  { id: "pdf", label: "PDF", detail: "export.pdfDetail", icon: "ph-file-pdf" },
  { id: "jpeg", label: "JPEG", detail: "export.jpegDetail", icon: "ph-file-jpg" },
  { id: "webp", label: "WebP", detail: "export.webpDetail", icon: "ph-file-image" }
];
function pv(e) {
  return e === "jpeg" ? "jpg" : e;
}
const rp = "original", Fa = 90, ai = "raster", ii = "canvas", sp = 25.4 / 72, _a = 0.1, zk = [
  { id: "raster", label: "export.pdfModeRaster", detail: "export.pdfModeRasterDetail", icon: "ph-image" },
  { id: "vector", label: "export.pdfModeVector", detail: "export.pdfModeVectorDetail", icon: "ph-bezier-curve" }
], Fk = [
  { id: "canvas", label: "export.pageSizeCanvas", icon: "ph-frame-corners" },
  { id: "a4", label: "export.pageSizeA4", icon: "ph-file" },
  { id: "a3", label: "export.pageSizeA3", icon: "ph-files" },
  { id: "letter", label: "export.pageSizeLetter", icon: "ph-file-text" }
], _k = {
  a4: [210, 297],
  a3: [297, 420],
  letter: [215.9, 279.4]
};
function mc(e, t) {
  const n = e.canvas.width, o = e.canvas.height, r = n > o;
  if (t === "canvas") {
    const b = n * sp, w = o * sp;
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
  const [s, a] = _k[t], i = r ? a : s, c = r ? s : a;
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
  const d = Math.min(i / n, c / o), u = n * d, p = o * d, h = Math.max(0, (i - u) / 2), m = Math.max(0, (c - p) / 2), g = h >= _a || m >= _a;
  return {
    pageSize: t,
    pageWidthMm: i,
    pageHeightMm: c,
    artworkWidthMm: u,
    artworkHeightMm: p,
    padXMm: g && h >= _a ? h : 0,
    padYMm: g && m >= _a ? m : 0,
    hasPadding: g,
    landscape: r
  };
}
function Bk(e) {
  return Math.round(e * 10) / 10;
}
const Vk = /^page\s+(\d+)(?:,\s*layer\s+([^:]+))?:\s*rasterized effect\s*\((.+)\)$/;
function Hk(e) {
  if (!e || e.length === 0) return [];
  const t = [];
  for (const n of e) {
    if (n.code !== "pdfVectorFallback") continue;
    const o = Vk.exec(n.message.trim()), r = o ? Number(o[1]) : null, s = o?.[2]?.trim() || null, a = n.layerId ?? s, i = o?.[3]?.trim() || null, c = n.project ?? null;
    t.push({ page: r, layerId: a, project: c, reason: i, message: n.message });
  }
  return t;
}
function ap(e) {
  const t = e.canvas.bleed;
  return t ? [t.top, t.right, t.bottom, t.left].some((n) => typeof n == "number" && n > 0) : !1;
}
function qk(e, t) {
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
        pdfMode: e.pdfMode ?? ai,
        pageSize: e.pageSize ?? ii
      };
      return e.pageSet && (n.pages = e.pageSet), n;
    }
  }
}
function Uk(e, t, n, o, r = !1) {
  if (e === "svg" && !r)
    return {
      url: sw(t, Ie(n)),
      filename: `${o}.svg`
    };
  const s = pv(e);
  return { url: bi(t, o, s), filename: `${o}.${s}` };
}
const gc = [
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
], Wk = 60;
function Kk(e) {
  return !e || e.pages.length === 0 ? null : {
    named: aw(e),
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
function Gk(e, t) {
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
function Ba(e) {
  const t = [...new Set(e)].sort((o, r) => o - r), n = [];
  for (let o = 0; o < t.length; o += 1) {
    const r = t[o];
    for (; t[o + 1] === t[o] + 1; ) o += 1;
    const s = t[o];
    n.push(r === s ? `${r}` : `${r}-${s}`);
  }
  return n.join(",");
}
function ip(e, t) {
  return e.filter((n) => t.has(n.id)).map((n) => n.number);
}
function Yk(e, t, n) {
  return e === "auto" ? t ? "all" : "this" : e === "set" ? t && n ? "set" : t ? "all" : "this" : e;
}
function Xk(e, t, n, o) {
  return t === "all" ? [...e] : t === "selected" ? e.filter((r) => o.has(r.id)) : e.filter((r) => r.id === n);
}
function Jk(e, t) {
  return new Set(e.filter((n) => t.has(n.id)).map((n) => n.id));
}
function lp(e, t) {
  return t === null || e.length === 0 ? 1 : t / Math.max(...e.map((n) => Math.max(n.width, n.height)));
}
function Va(e, t) {
  return {
    width: Math.max(1, Math.round(e.width * t)),
    height: Math.max(1, Math.round(e.height * t))
  };
}
function Zk(e) {
  return e.some((t) => t.width !== e[0].width || t.height !== e[0].height);
}
function hv(e, t) {
  const n = String(t.at(-1)?.number ?? 0).length;
  return e.slice(0, Wk - 1 - n);
}
function Qk(e, t, n) {
  const o = String(t.at(-1)?.number ?? 0).length, r = hv(e, t);
  return t.map((s) => `${r}-${String(s.number).padStart(o, "0")}.${n}`);
}
function eC(e, t, n) {
  const o = e.pages.map((r) => r.id);
  return e.named ? {
    pageIds: t.map((r) => r.id),
    expectedPages: o,
    ...!n && t.length > 1 ? { separateFiles: !0 } : {}
  } : { expectedPages: o };
}
const tC = 144;
function nC(e, t) {
  switch (e.kind) {
    case "empty":
      return f("export.rangeEmpty");
    case "notANumber":
      return f("export.rangeNotANumber", { value: e.value || "?" });
    case "reversed":
      return f("export.rangeReversed", { value: e.value });
    case "outOfRange":
      return f("export.rangeOutOfRange", { value: e.value, count: ge(t) });
  }
}
function oC({ text: e, retry: t }) {
  return /* @__PURE__ */ l.jsx(ma, { id: "export-pages-error", color: "red", role: "alert", children: /* @__PURE__ */ l.jsxs(Se, { justify: "space-between", gap: "sm", children: [
    /* @__PURE__ */ l.jsx(J, { size: "sm", children: e }),
    /* @__PURE__ */ l.jsx(ne, { type: "button", size: "compact-sm", variant: "default", onClick: t, children: f("export.pagesRetry") })
  ] }) });
}
function rC(e) {
  const { pages: t, scope: n, selected: o } = e;
  return /* @__PURE__ */ l.jsxs(pe, { gap: "xs", children: [
    /* @__PURE__ */ l.jsx(J, { fw: 600, children: f("export.pages") }),
    /* @__PURE__ */ l.jsx(Se, { id: "export-pages", role: "radiogroup", "aria-label": f("export.pages"), grow: !0, gap: "xs", onKeyDown: e.onKeyDown, children: e.options.map((r) => /* @__PURE__ */ l.jsx(
      en,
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
            label: f("export.range"),
            placeholder: `1-${t.length}`,
            value: e.range,
            error: e.problem ? nC(e.problem, t.length) : null,
            autoComplete: "off",
            onChange: (r) => e.onRange(r.currentTarget.value),
            style: { flex: "1 1 14rem" }
          }
        ),
        /* @__PURE__ */ l.jsx(J, { id: "export-selected-count", size: "sm", "aria-live": "polite", "data-count": o.size, children: Ge("export.selectedCount", o.size, { total: ge(t.length) }) })
      ] }),
      /* @__PURE__ */ l.jsx("div", { id: "export-page-list", role: "group", "aria-label": f("export.pagesSelected"), className: "export-page-list", children: t.map((r) => {
        const s = f("pages.pageName", { index: ge(r.number) }), a = Math.min(1, tC / Math.max(r.width, r.height));
        return /* @__PURE__ */ l.jsxs("label", { className: "export-page", "data-page-id": r.id, "data-checked": o.has(r.id), children: [
          /* @__PURE__ */ l.jsx("span", { className: "export-page-image", children: /* @__PURE__ */ l.jsx("img", { loading: "lazy", decoding: "async", alt: "", src: Xo(e.project, r.version, a, { pageId: r.id, encode: "fast" }) }) }),
          /* @__PURE__ */ l.jsx(
            jn,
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
const sC = {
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
function cp(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function co(e, t = "?") {
  return typeof e == "string" && e.length > 0 ? e : t;
}
function dp(e) {
  return typeof e == "number" ? ge(e) : "?";
}
function mv(e) {
  const t = sC[e.code];
  if (t) return f(t);
  const n = cp(e.details);
  switch (e.code) {
    case "pageSetNotFound":
      return f("refusals.pageSetNotFound", { set: co(n.name) });
    case "pageSetMalformed":
      return f("refusals.pageSetMalformed", { set: co(n.set) });
    case "pageSetMemberMissing": {
      const r = (Array.isArray(n.missing) ? n.missing : []).map((s) => co(cp(s).name)).join(", ");
      return f("refusals.pageSetMemberMissing", { set: co(n.set), names: r || "?" });
    }
    case "pageSetLoop": {
      const o = Array.isArray(n.chain) ? n.chain.map((r) => co(r)) : [];
      return f("refusals.pageSetLoop", { set: o[0] ?? "?", chain: o.join(" → ") || "?" });
    }
    case "pageSetDuplicatePage": {
      const o = (r) => typeof r == "number" ? String(r + 1) : "?";
      return f("refusals.pageSetDuplicatePage", {
        set: co(n.set),
        project: co(n.project),
        first: o(n.first),
        second: o(n.second)
      });
    }
    case "projectNameNotFree":
      return f(
        n.reason === "unfinishedCopy" ? "refusals.projectNameUnfinishedCopy" : n.reason === "claimed" ? "refusals.projectNameClaimed" : "refusals.projectNameLeftovers",
        { project: co(n.id) }
      );
    case "exportPageLimitExceeded":
    case "pdfPageLimitExceeded":
      return f("refusals.exportPageLimit", { count: dp(n.pages), limit: dp(n.limit) });
    case "exportPixelLimitExceeded":
    case "pdfPixelLimitExceeded":
      return f("refusals.exportPixelLimit");
    default:
      return null;
  }
}
const aC = 4294967295, iC = 65535, lC = 33, qc = 30, Uc = 46, cC = Uint32Array.from({ length: 256 }, (e, t) => {
  let n = t;
  for (let o = 0; o < 8; o += 1) n = n & 1 ? n >>> 1 ^ 3988292384 : n >>> 1;
  return n >>> 0;
});
function dC(e) {
  let t = 4294967295;
  for (let n = 0; n < e.length; n += 1)
    t = cC[(t ^ e[n]) & 255] ^ t >>> 8;
  return (t ^ 4294967295) >>> 0;
}
function uC(e) {
  return e.reduce(
    (t, n) => t + qc + Uc + 2 * n.name.length + n.data.size,
    22
  );
}
async function fC(e) {
  if (uC(e) > aC || e.length > iC)
    throw new RangeError("the files are too large for one ZIP");
  const t = [], n = [];
  let o = 0, r = 0;
  for (const a of e) {
    const i = new TextEncoder().encode(a.name), c = dC(new Uint8Array(await a.data.arrayBuffer())), d = (h, m) => {
      h.setUint16(m, 20, !0), h.setUint16(m + 8, lC, !0), h.setUint32(m + 10, c, !0), h.setUint32(m + 14, a.data.size, !0), h.setUint32(m + 18, a.data.size, !0), h.setUint16(m + 22, i.length, !0);
    }, u = new DataView(new ArrayBuffer(qc));
    u.setUint32(0, 67324752, !0), d(u, 4), t.push(u.buffer, i, a.data);
    const p = new DataView(new ArrayBuffer(Uc));
    p.setUint32(0, 33639248, !0), p.setUint16(4, 20, !0), d(p, 6), p.setUint32(42, o, !0), n.push(p.buffer, i), o += qc + i.length + a.data.size, r += Uc + i.length;
  }
  const s = new DataView(new ArrayBuffer(22));
  return s.setUint32(0, 101010256, !0), s.setUint16(8, e.length, !0), s.setUint16(10, e.length, !0), s.setUint32(12, r, !0), s.setUint32(16, o, !0), new Blob([...t, ...n, s.buffer], { type: "application/zip" });
}
const pC = 0.5;
function js(e, t = !1) {
  return {
    textAlign: "left",
    cursor: t ? "not-allowed" : "pointer",
    // A disabled choice must look disabled, not only act disabled (1.17.0).
    // The same factor applies in both themes: it dims the label and the box.
    opacity: t ? pC : 1,
    ...e ? {
      backgroundColor: "var(--color-accent-soft)",
      color: "var(--color-ink)",
      borderColor: "var(--color-accent)",
      boxShadow: "inset 3px 0 var(--color-accent)"
    } : {}
  };
}
function hC(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function vc(e) {
  return e.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "assemblash-export";
}
function mC(e) {
  return e < 1024 ? f("export.bytes", { count: ge(e) }) : e < 1024 * 1024 ? `${ge(Math.round(e / 102.4) / 10)} KB` : `${ge(Math.round(e / (1024 * 1024) * 10) / 10)} MB`;
}
function ks(e) {
  return fv.find((t) => t.id === e)?.label ?? e.toUpperCase();
}
function up(e) {
  return e instanceof Ne ? mv(e) ?? `${e.message} (${e.code})` : f("errors.unexpected", { message: String(e) });
}
function At(e) {
  return ge(Bk(e));
}
function gC(e) {
  if (e.page !== null && e.reason !== null) {
    const t = ge(e.page);
    return e.project && e.layerId ? f("export.vectorFallbackPageProjectLayer", {
      page: t,
      project: e.project,
      layer: e.layerId,
      reason: e.reason
    }) : e.layerId ? f("export.vectorFallbackPageLayer", { page: t, layer: e.layerId, reason: e.reason }) : e.project ? f("export.vectorFallbackPageProject", { page: t, project: e.project, reason: e.reason }) : f("export.vectorFallbackPage", { page: t, reason: e.reason });
  }
  return e.project ? `${e.project}: ${e.message}` : e.message;
}
function Cs(e) {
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
const fp = 3;
function vC({ layout: e, page: t, note: n }) {
  const i = e.pageWidthMm > 0 && e.pageHeightMm > 0 ? Math.min(44 / e.pageWidthMm, 36 / e.pageHeightMm) : 1, c = Math.max(4, e.pageWidthMm * i), d = Math.max(4, e.pageHeightMm * i), u = (52 - c) / 2, p = (44 - d) / 2, h = Math.max(2, e.artworkWidthMm * i), m = Math.max(2, e.artworkHeightMm * i), g = (52 - h) / 2, b = (44 - m) / 2, w = e.pageSize === "canvas" ? f("export.pagePreviewCanvasSize", {
    width: At(e.pageWidthMm),
    height: At(e.pageHeightMm),
    ptWidth: ge(t.width),
    ptHeight: ge(t.height)
  }) : f("export.pagePreviewSize", {
    width: At(e.pageWidthMm),
    height: At(e.pageHeightMm)
  }), x = e.hasPadding ? e.padYMm > 0 ? f("export.pagePreviewPadVertical", {
    width: At(e.artworkWidthMm),
    height: At(e.artworkHeightMm),
    pad: At(e.padYMm)
  }) : f("export.pagePreviewPadHorizontal", {
    width: At(e.artworkWidthMm),
    height: At(e.artworkHeightMm),
    pad: At(e.padXMm)
  }) : f("export.pagePreviewExact");
  return /* @__PURE__ */ l.jsx(en, { id: "export-page-preview", "data-has-padding": e.hasPadding ? "true" : "false", withBorder: !0, p: "xs", style: {
    backgroundColor: "var(--color-surface-subtle)",
    color: "var(--color-ink)",
    borderColor: "var(--color-line)"
  }, children: /* @__PURE__ */ l.jsxs(Se, { gap: "sm", align: "center", wrap: "nowrap", children: [
    /* @__PURE__ */ l.jsxs("svg", { width: 52, height: 44, viewBox: "0 0 52 44", role: "img", "aria-label": f("export.pagePreviewAlt"), style: { flexShrink: 0 }, children: [
      /* @__PURE__ */ l.jsx("rect", { x: u, y: p, width: c, height: d, fill: "#ffffff", stroke: "var(--color-line-strong)", strokeWidth: 1, rx: 1 }),
      /* @__PURE__ */ l.jsx("rect", { x: g, y: b, width: h, height: m, fill: "var(--color-accent-soft)", stroke: "var(--color-accent)", strokeWidth: 1 })
    ] }),
    /* @__PURE__ */ l.jsxs(pe, { gap: 2, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ l.jsx(J, { id: "export-page-size-mm", size: "sm", fw: 600, children: w }),
      /* @__PURE__ */ l.jsx(J, { id: "export-page-padding", size: "xs", children: x }),
      n ? /* @__PURE__ */ l.jsx(J, { id: "export-page-mixed", size: "xs", children: n }) : null
    ] })
  ] }) });
}
function yC({ host: e, controller: t }) {
  const [n, o] = v.useState("png"), [r, s] = v.useState(rp), [a, i] = v.useState(Fa), [c, d] = v.useState(!1), [u, p] = v.useState("auto"), [h, m] = v.useState({ status: "loading" }), [g, b] = v.useState(null), [w, x] = v.useState(/* @__PURE__ */ new Set()), [C, S] = v.useState(""), [k, E] = v.useState(null), [A, O] = v.useState(ai), [T, L] = v.useState(ii), [M, H] = v.useState("assemblash-export"), [z, _] = v.useState(null), [$, q] = v.useState([]), [F, I] = v.useState(null), [N, P] = v.useState(!1), [D, V] = v.useState(!1), [R, B] = v.useState(null), [X, Q] = v.useState(null);
  Ae();
  const re = v.useRef(null), ce = v.useRef(0), fe = v.useRef(0), Ee = e.document(), oe = e.pageSet(), G = n === "pdf", ie = n === "svg" || G && A === "vector", me = gc.find((W) => W.id === r) ?? gc[0], ve = h.status === "ready" ? h.list : null, te = ve !== null && ve.pages.length > 1, K = Yk(u, G, oe !== null), U = K === "set" && oe !== null, Y = U || !ve ? null : te ? Xk(ve.pages, K === "set" ? "all" : K, g, w) : [...ve.pages], se = Y?.[0] ?? (Ee ? { width: Ee.canvas.width, height: Ee.canvas.height } : null), Pe = se ? { canvas: { width: se.width, height: se.height } } : null, Oe = Y !== null && Zk(Y), xe = Y ? Y.some((W) => W.bleed) || !te && Ee !== null && ap(Ee) : Ee !== null && ap(Ee), ke = !G && Y !== null && Y.length > 1, it = G && Pe ? mc(Pe, T) : null, Be = te && K === "selected" ? k ?? (w.size === 0 ? { kind: "empty", value: "" } : null) : null, je = h.status !== "ready" || Be !== null || Y !== null && Y.length === 0;
  function Et(W) {
    const we = Y?.length ? Y : se ? [se] : [];
    return ie ? 1 : lp(we, W);
  }
  function ze() {
    re.current && URL.revokeObjectURL(re.current), re.current = null, Q(null), I(null), _(null), q([]);
  }
  function et() {
    ce.current += 1, P(!1), ze();
  }
  async function Cn(W, we, Fe) {
    fe.current += 1;
    const On = fe.current;
    m({ status: "loading" });
    try {
      const ee = Kk(await Id(W));
      if (On !== fe.current) return;
      const de = ee?.pages ?? [], gt = e.document()?.id, Qt = de.find((qe) => qe.id === we) ?? de.find((qe) => qe.id === gt) ?? de[0] ?? null, $e = Jk(de, Fe);
      b(Qt?.id ?? null), x($e), S(Ba(ip(de, $e))), E(null), m({ status: "ready", list: ee });
    } catch (ee) {
      On === fe.current && m({ status: "failed", text: up(ee) });
    }
  }
  function Ft(W) {
    W !== K && (et(), p(W), W === "selected" && ve && w.size === 0 && g && un(/* @__PURE__ */ new Set([g])));
  }
  function un(W) {
    x(W), S(ve ? Ba(ip(ve.pages, W)) : ""), E(null);
  }
  function _t(W, we) {
    et();
    const Fe = new Set(w);
    we ? Fe.add(W) : Fe.delete(W), un(Fe);
  }
  function io(W) {
    if (et(), S(W), !ve) return;
    const we = Gk(W, ve.pages.length);
    E(we.ok ? null : we.problem), we.ok ? x(new Set(we.numbers.map((Fe) => ve.pages[Fe - 1].id))) : we.problem.kind === "empty" && x(/* @__PURE__ */ new Set());
  }
  function lo() {
    if (!se || !Pe) return f("export.noProject");
    if (h.status === "loading") return f("export.pagesLoading");
    if (h.status === "failed") return "";
    if (U && oe)
      return A === "vector" ? f("export.pageSetVectorSummary", { count: ge(oe.count), set: oe.set }) : f("export.pageSetSummary", { count: ge(oe.count), set: oe.set });
    if (Be || Y && Y.length === 0) return f("export.noPages");
    if (ke && Y) {
      const $e = Qk(vc(M), Y, pv(n)), qe = $e.length > fp ? `${$e.slice(0, fp - 1).join(", ")} … ${$e.at(-1)}` : $e.join(", ");
      return `${Ge("export.batchSummary", $e.length, { format: ks(n), pages: Ba(Y.map((Xe) => Xe.number)) })} ${qe}`;
    }
    const W = Va(se, Et(me.longEdge)), we = `${ge(W.width)} × ${ge(W.height)}`;
    if (n === "svg") return `${we} · ${f("export.svgSummary")}`;
    if (!G) return `${we} · ${f("export.imageSummary", { format: ks(n) })}`;
    const Fe = mc(Pe, T), On = At(Fe.pageWidthMm), ee = At(Fe.pageHeightMm), de = A === "vector" ? f("export.vectorPdfSummary", { width: On, height: ee }) : f("export.rasterPdfSummary", { pixels: we, width: On, height: ee }), gt = Y ?? null;
    return gt ? `${te ? Ge("export.pdfPagesNumbered", gt.length, { pages: Ba(gt.map(($e) => $e.number)) }) : Ge("export.pdfPages", gt.length)} · ${de}` : de;
  }
  v.useEffect(() => {
    const W = () => {
      const we = e.document(), Fe = e.project();
      if (!we || !Fe) {
        e.say(f("export.projectRequired"), "error");
        return;
      }
      et(), H(vc(we.name ?? Fe)), o("png"), s(rp), i(Fa), d(!1), p("auto"), O(ai), L(ii), B(Fe), V(!0), Cn(Fe, we.id, /* @__PURE__ */ new Set());
    };
    return t.current = W, window.addEventListener("assemblash:export-open", W), () => {
      window.removeEventListener("assemblash:export-open", W), t.current = null, re.current && URL.revokeObjectURL(re.current);
    };
  }, [t, e]);
  function lt(W) {
    W !== n && (et(), o(W), W === "pdf" && s("original"));
  }
  async function Zt(W) {
    if (W.preventDefault(), N || je || !W.currentTarget.reportValidity()) return;
    const we = e.document();
    if (!R || !we || !se) return;
    if (e.project() !== R) {
      Dn();
      return;
    }
    const Fe = Et(me.longEdge), On = Va(se, Fe), ee = ks(n), de = vc(M);
    H(de);
    const gt = ke && Y ? hv(de, Y) : de, Qt = {
      ...qk({
        format: n,
        quality: a,
        pageSet: U && oe ? oe.set : null,
        pdfMode: A,
        pageSize: T
      }),
      ...G && c && xe ? { print: !0 } : {},
      ...ve && Y ? eC(ve, Y, G) : {}
    }, $e = n === "svg" && !ve?.named;
    n === "svg" && (Qt.format = "svg");
    const qe = Uk(n, R, we, gt, !$e);
    et();
    const Xe = ce.current, Ue = () => Xe !== ce.current;
    P(!0), await e.guard(f("export.openButton"), async () => {
      if (!Ue())
        try {
          const Te = $e ? { path: "", ...On, bytes: 0 } : await iw(R, gt, Fe, Qt), Ye = Te.files && Te.files.length > 1 ? Te.files : null, Bt = Ye ? Ye.length : G && Te.pages !== void 0 ? Te.pages : null;
          if (Bt !== null ? e.say(Ge("export.exportedCount", Bt, { format: ee })) : $e || e.say(f("export.exported", { width: ge(Te.width), height: ge(Te.height), format: ee })), Ue()) return;
          let fn, br = qe.filename;
          if (Ye) {
            const wr = [];
            for (const tc of Ye) {
              const $a = tc.path.slice(tc.path.lastIndexOf("/") + 1), ff = $a.lastIndexOf(".");
              if (wr.push({ name: $a, data: await wi(bi(R, $a.slice(0, ff), $a.slice(ff + 1)), tc) }), Ue()) return;
            }
            fn = await fC(wr), br = `${gt}.zip`;
          } else
            fn = $e ? await ol(qe.url) : await wi(qe.url, Te);
          if (Ue()) return;
          re.current = URL.createObjectURL(fn), Q({ url: re.current, filename: br }), q(Hk(Te.warnings).map((wr) => (
            // Only a page set has pages of more than one project.
            U || wr.project !== R ? wr : { ...wr, project: null }
          )));
          const ec = mC($e || Ye ? fn.size : Te.bytes);
          I(Ye ? Ge("export.readyFiles", Ye.length, { format: ee, size: ec }) : Bt !== null ? Ge("export.readyCount", Bt, { format: ee, size: ec }) : `${ge(Te.width)} × ${ge(Te.height)} ${f("export.ready", { format: ee, size: ec })}`), $e && e.say(f("export.exported", { width: ge(Te.width), height: ge(Te.height), format: ee }));
        } catch (Te) {
          throw Ue() || (_({ code: Te instanceof Ne ? Te.code : "unexpected", text: up(Te) }), Te instanceof Ne && (Te.code === "pageListChanged" || Te.code === "noSuchPage") && await Cn(R, g, w)), Te;
        }
    }), Ue() || P(!1);
  }
  const $o = U && oe ? oe.count : Y?.length ?? 1, yr = N ? $o > 1 ? f("export.renderingPages", { count: ge($o) }) : f("export.renderingSize", (() => {
    const W = se ? Va(se, Et(me.longEdge)) : { width: 0, height: 0 };
    return { width: ge(W.width), height: ge(W.height) };
  })()) : F ?? lo(), Do = te && ve ? [
    { id: "this", icon: "ph-file", label: f("export.pagesCurrent", { page: ge(ve.pages.find((W) => W.id === g)?.number ?? 1) }) },
    { id: "selected", icon: "ph-check-square", label: f("export.pagesSelected") },
    { id: "all", icon: "ph-files", label: Ge("export.pagesAll", ve.pages.length) }
  ] : [{ id: "this", icon: "ph-file", label: f("export.pagesThis") }];
  G && oe && Do.push({ id: "set", icon: "ph-stack", label: f("export.pagesSet", { count: ge(oe.count), set: oe.set }) });
  const Dn = () => {
    fe.current += 1, V(!1), et();
  };
  return /* @__PURE__ */ l.jsx(dt, { id: "export-dialog", "data-state": D ? "open" : "closed", opened: D, onClose: Dn, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, children: /* @__PURE__ */ l.jsx("div", { className: "export-mantine-root", children: /* @__PURE__ */ l.jsx("form", { id: "export-form", onSubmit: (W) => {
    Zt(W);
  }, children: /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
    /* @__PURE__ */ l.jsxs(Se, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: f("export.eyebrow") }),
        /* @__PURE__ */ l.jsx(J, { component: "h2", fw: 700, size: "lg", children: f("export.title") })
      ] }),
      /* @__PURE__ */ l.jsx(ne, { type: "button", variant: "subtle", "aria-label": f("common.close"), onClick: Dn, children: "×" })
    ] }),
    /* @__PURE__ */ l.jsxs(pe, { gap: "xs", children: [
      /* @__PURE__ */ l.jsxs(Se, { gap: "xs", role: "group", "aria-label": f("export.presets"), id: "export-presets", children: [
        /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: f("export.presets") }),
        [
          ["png", "original", f("export.original")],
          ["jpeg", "2k", "2K"],
          ["png", "4k", "4K"],
          ["pdf", "original", f("export.original")]
        ].map(([W, we, Fe]) => /* @__PURE__ */ l.jsxs(
          ne,
          {
            "data-preset": W + "-" + we,
            type: "button",
            size: "compact-xs",
            disabled: N,
            variant: "light",
            onClick: () => {
              lt(W), s(we), i(Fa), d(!1), u === "set" && p("auto"), O(ai), L(ii), et();
            },
            children: [
              ks(W),
              " · ",
              Fe
            ]
          },
          W + we
        ))
      ] }),
      /* @__PURE__ */ l.jsx(J, { fw: 600, children: f("export.format") }),
      /* @__PURE__ */ l.jsx(Un, { id: "export-formats", role: "radiogroup", "aria-label": f("export.format"), cols: { base: 2, xs: 3, md: 5 }, spacing: "xs", onKeyDown: Cs, children: fv.map((W) => /* @__PURE__ */ l.jsx(en, { component: "button", type: "button", "data-format": W.id, role: "radio", "aria-checked": n === W.id, withBorder: !0, p: "xs", style: js(n === W.id), onClick: () => lt(W.id), children: /* @__PURE__ */ l.jsxs(pe, { gap: 4, children: [
        /* @__PURE__ */ l.jsxs(Se, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx("b", { children: W.label })
        ] }),
        /* @__PURE__ */ l.jsx(J, { size: "xs", children: f(W.detail) })
      ] }) }, W.id)) })
    ] }),
    D && h.status === "failed" && R ? /* @__PURE__ */ l.jsx(oC, { text: h.text, retry: () => {
      et(), Cn(R, g ?? Ee?.id ?? null, w);
    } }) : null,
    D && R && Do.length > 1 ? /* @__PURE__ */ l.jsx(
      rC,
      {
        project: R,
        pages: ve?.pages ?? [],
        options: Do,
        scope: te || K === "set" ? K : "this",
        selected: w,
        range: C,
        problem: Be,
        choiceStyle: js,
        onKeyDown: Cs,
        onScope: Ft,
        onToggle: _t,
        onRange: io
      }
    ) : null,
    n === "pdf" ? /* @__PURE__ */ l.jsxs(pe, { gap: "xs", children: [
      /* @__PURE__ */ l.jsx(J, { fw: 600, children: f("export.pdfMode") }),
      /* @__PURE__ */ l.jsx(Un, { id: "export-pdf-mode", role: "radiogroup", "aria-label": f("export.pdfMode"), cols: 2, spacing: "xs", onKeyDown: Cs, children: zk.map((W) => /* @__PURE__ */ l.jsx(en, { component: "button", type: "button", "data-pdf-mode": W.id, role: "radio", "aria-checked": A === W.id, withBorder: !0, p: "xs", style: js(A === W.id), onClick: () => {
        et(), O(W.id);
      }, children: /* @__PURE__ */ l.jsxs(pe, { gap: 4, children: [
        /* @__PURE__ */ l.jsxs(Se, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx("b", { children: f(W.label) })
        ] }),
        /* @__PURE__ */ l.jsx(J, { size: "xs", children: f(W.detail) })
      ] }) }, W.id)) })
    ] }) : null,
    n === "pdf" ? /* @__PURE__ */ l.jsxs(pe, { gap: "xs", children: [
      /* @__PURE__ */ l.jsx(J, { fw: 600, children: f("export.pageSize") }),
      /* @__PURE__ */ l.jsx(Un, { id: "export-page-size", role: "radiogroup", "aria-label": f("export.pageSize"), cols: { base: 2, xs: 4 }, spacing: "xs", onKeyDown: Cs, children: Fk.map((W) => {
        const we = Pe ? mc(Pe, W.id) : null;
        return /* @__PURE__ */ l.jsx(en, { component: "button", type: "button", "data-page-size": W.id, role: "radio", "aria-checked": T === W.id, withBorder: !0, p: "xs", style: js(T === W.id), onClick: () => {
          et(), L(W.id);
        }, children: /* @__PURE__ */ l.jsxs(pe, { gap: 4, children: [
          /* @__PURE__ */ l.jsxs(Se, { gap: "xs", wrap: "nowrap", children: [
            /* @__PURE__ */ l.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ l.jsx("b", { children: f(W.label) })
          ] }),
          /* @__PURE__ */ l.jsx(J, { size: "xs", children: we ? f("export.pageSizeMm", { width: At(we.pageWidthMm), height: At(we.pageHeightMm) }) : "" })
        ] }) }, W.id);
      }) }),
      it && se ? /* @__PURE__ */ l.jsx(
        vC,
        {
          layout: it,
          page: se,
          note: Oe && Y ? f("export.pagesMixed", { page: ge(Y[0].number) }) : null
        }
      ) : null
    ] }) : null,
    /* @__PURE__ */ l.jsxs(pe, { id: "export-resolution-row", "aria-disabled": ie, gap: "xs", children: [
      /* @__PURE__ */ l.jsx(J, { fw: 600, children: f("export.resolution") }),
      /* @__PURE__ */ l.jsx(Se, { id: "export-options", role: "radiogroup", "aria-label": f("export.resolution"), "aria-disabled": ie, grow: !0, onKeyDown: Cs, children: gc.map((W) => {
        const we = se ? Va(se, lp(Y?.length ? Y : [se], W.longEdge)) : null;
        return /* @__PURE__ */ l.jsx(en, { component: "button", type: "button", "data-resolution": W.id, disabled: ie, role: "radio", "aria-checked": r === W.id && !ie, withBorder: !0, p: "xs", style: js(r === W.id && !ie, ie), onClick: () => {
          s(W.id), et();
        }, children: /* @__PURE__ */ l.jsxs(pe, { gap: 4, children: [
          /* @__PURE__ */ l.jsxs(Se, { gap: "xs", children: [
            /* @__PURE__ */ l.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ l.jsx("b", { children: W.id === "original" ? f("export.original") : W.id === "8k" ? f("export.resolution8k") : W.label })
          ] }),
          /* @__PURE__ */ l.jsx(J, { size: "sm", children: we ? `${ge(we.width)} × ${ge(we.height)}` : f(W.id === "original" ? "export.documentSize" : `export.longEdge${W.id}`) })
        ] }) }, W.id);
      }) })
    ] }),
    n === "jpeg" ? /* @__PURE__ */ l.jsx(Wr, { id: "export-quality", label: f("export.quality"), description: f("export.qualityHint"), value: a, min: 1, max: 100, step: 1, clampBehavior: "strict", allowDecimal: !1, required: !0, onChange: (W) => {
      et(), i(typeof W == "number" ? W : Number(W) || Fa);
    } }) : null,
    n === "pdf" && xe ? /* @__PURE__ */ l.jsx(jn, { id: "export-print", label: f("export.print"), description: f("export.printHint"), checked: c, onChange: (W) => {
      et(), d(W.currentTarget.checked);
    } }) : null,
    /* @__PURE__ */ l.jsx(Qe, { id: "export-name", label: f("export.fileName"), value: M, onChange: (W) => {
      et(), H(W.currentTarget.value);
    }, pattern: "[A-Za-z0-9_-]+", maxLength: 60, required: !0 }),
    $.length > 0 ? /* @__PURE__ */ l.jsx(en, { id: "export-warnings", role: "status", "aria-label": f("export.warningsLabel"), withBorder: !0, p: "sm", style: {
      backgroundColor: "var(--color-surface-subtle)",
      color: "var(--color-ink)",
      borderColor: "var(--color-line)",
      borderLeft: "3px solid var(--color-accent)"
    }, children: /* @__PURE__ */ l.jsxs(pe, { gap: 6, children: [
      /* @__PURE__ */ l.jsxs(Se, { gap: "xs", wrap: "nowrap", children: [
        /* @__PURE__ */ l.jsx("i", { className: "ph ph-warning", "aria-hidden": "true", style: { color: "var(--color-accent)" } }),
        /* @__PURE__ */ l.jsx(J, { size: "sm", fw: 600, children: Ge("export.vectorFallbackHeading", $.length) })
      ] }),
      /* @__PURE__ */ l.jsx("ul", { style: { margin: 0, paddingLeft: "1.25rem", fontSize: "var(--text-sm)" }, children: $.map((W, we) => /* @__PURE__ */ l.jsx(
        "li",
        {
          "data-warning-code": "pdfVectorFallback",
          "data-warning-page": W.page ?? "",
          "data-warning-layer": W.layerId ?? "",
          "data-warning-project": W.project ?? "",
          children: gC(W)
        },
        `${W.page ?? ""}-${W.project ?? ""}-${W.layerId ?? ""}-${we}`
      )) })
    ] }) }) : null,
    z ? /* @__PURE__ */ l.jsx(J, { id: "export-error", role: "alert", c: "red", fw: 500, "data-error-code": z.code, children: z.text }) : null,
    /* @__PURE__ */ l.jsxs("div", { className: "export-footer", children: [
      /* @__PURE__ */ l.jsx(J, { id: "export-summary", "aria-live": "polite", size: "sm", fw: 500, children: yr }),
      /* @__PURE__ */ l.jsxs(Se, { justify: "flex-end", gap: "xs", children: [
        /* @__PURE__ */ l.jsxs(ne, { id: "export-download", component: "a", href: X?.url ?? "#", download: X?.filename, hidden: !X, variant: "default", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
          " ",
          f("common.download")
        ] }),
        /* @__PURE__ */ l.jsx(ne, { id: "export-cancel", type: "button", variant: "default", onClick: Dn, children: f("common.cancel") }),
        /* @__PURE__ */ l.jsxs(ne, { id: "export-confirm", type: "submit", loading: N, disabled: je, value: "default", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${N ? "ph-circle-notch" : "ph-export"}`, "aria-hidden": "true" }),
          " ",
          N ? f("export.rendering") : f("export.confirm", { format: ks(n) })
        ] })
      ] })
    ] })
  ] }) }) }) });
}
function bC(e) {
  const t = hC("export-dialog-mount"), n = { current: null };
  return He("export", t, /* @__PURE__ */ l.jsx(yC, { host: e, controller: n })), { open: () => {
    n.current ? n.current() : queueMicrotask(() => n.current?.());
  } };
}
function pp(e, t, n) {
  const o = n * Math.PI / 180, r = Math.sin(o), s = Math.cos(o);
  return { x: e * s - t * r, y: e * r + t * s };
}
function Eu(e) {
  const t = e.rotation * Math.PI / 180, n = Math.abs(Math.sin(t)), o = Math.abs(Math.cos(t)), r = e.width * o + e.height * n, s = e.width * n + e.height * o, a = e.x + e.width / 2, i = e.y + e.height / 2;
  return {
    x: a - r / 2,
    y: i - s / 2,
    width: r,
    height: s
  };
}
function zl(e) {
  if (e.length === 0) return { x: 0, y: 0, width: 0, height: 0 };
  const t = e.map(Eu), n = Math.min(...t.map((a) => a.x)), o = Math.min(...t.map((a) => a.y)), r = Math.max(...t.map((a) => a.x + a.width)), s = Math.max(...t.map((a) => a.y + a.height));
  return { x: n, y: o, width: r - n, height: s - o };
}
function wC(e, t) {
  const n = e.width ?? 0, o = e.height ?? 0;
  if (!(n > 0) || !(o > 0)) return { width: 300, height: 200 };
  const r = Math.min(t.width / n, t.height / o, 1);
  return {
    width: Math.max(1, Math.round(n * r)),
    height: Math.max(1, Math.round(o * r))
  };
}
function gv(e, t, n, o = !1) {
  const r = n.width / (o ? t.width : Math.max(1, t.width)), s = n.height / (o ? t.height : Math.max(1, t.height)), a = n.x + (e.x + e.width / 2 - t.x) * r, i = n.y + (e.y + e.height / 2 - t.y) * s, c = o ? e.width * r : Math.max(1, e.width * r), d = o ? e.height * s : Math.max(1, e.height * s);
  return {
    x: a - c / 2,
    y: i - d / 2,
    width: c,
    height: d
  };
}
function yc(e) {
  const t = new DataView(new ArrayBuffer(8));
  return t.setFloat64(0, e), t.setBigUint64(0, t.getBigUint64(0) + 1n), t.getFloat64(0);
}
function xC(e, t, n, o, r, s, a = [e]) {
  if (![e.x, e.y, e.width, e.height, t, o, r].every(Number.isFinite)) return null;
  const i = n.includes("e") ? 1 : n.includes("w") ? -1 : 0, c = n.includes("s") ? 1 : n.includes("n") ? -1 : 0, d = pp(o, r, -t), u = i * d.x * (s.centre ? 2 : 1), p = c * d.y * (s.centre ? 2 : 1);
  if (u === 0 && p === 0) return { ...e };
  if (!(e.width > 0 && e.height > 0) || a.length === 0 || a.some((T) => !Number.isFinite(T.width) || !Number.isFinite(T.height) || T.width <= 0 || T.height <= 0)) return null;
  const h = 1 + u / e.width, m = 1 + p / e.height;
  if (![h, m].every(Number.isFinite)) return null;
  const g = Math.max(...a.map((T) => Math.min(1, T.width) / T.width)), b = Math.max(...a.map((T) => Math.min(1, T.height) / T.height));
  let w, x;
  if (s.ratio) {
    const T = i && c ? Math.abs(h - 1) >= Math.abs(m - 1) ? h : m : i ? h : m;
    w = x = Math.max(T, g, b);
  } else
    w = i ? Math.max(h, g) : 1, x = c ? Math.max(m, b) : 1;
  for (let T = 0; T < 4; T += 1) {
    const L = a.some((H) => H.width * w < Math.min(1, H.width)), M = a.some((H) => H.height * x < Math.min(1, H.height));
    if (!L && !M) break;
    s.ratio ? w = x = yc(w) : (L && (w = yc(w)), M && (x = yc(x)));
  }
  if (w === 1 && x === 1) return { ...e };
  const C = e.width * w, S = e.height * x, k = pp(
    s.centre ? 0 : i * (C - e.width) / 2,
    s.centre ? 0 : c * (S - e.height) / 2,
    t
  ), E = {
    x: e.x + e.width / 2 + k.x - C / 2,
    y: e.y + e.height / 2 + k.y - S / 2,
    width: C,
    height: S
  };
  if (t === 0 && (E.x = s.centre || i === 0 ? e.x + (e.width - C) / 2 : i > 0 ? e.x : e.x + e.width - C, E.y = s.centre || c === 0 ? e.y + (e.height - S) / 2 : c > 0 ? e.y : e.y + e.height - S), !Object.values(E).every(Number.isFinite) || C <= 0 || S <= 0) return null;
  const A = E.width / e.width, O = E.height / e.height;
  return a.some((T) => {
    const L = T.width * A, M = T.height * O;
    return !Number.isFinite(L) || !Number.isFinite(M) || L < Math.min(1, T.width) || M < Math.min(1, T.height);
  }) ? null : E;
}
function SC(e, t) {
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
function jC(e, t, n) {
  const o = (e.transform.rotation ?? 0) * Math.PI / 180, r = Math.cos(o), s = Math.sin(o), a = e.transform.flipHorizontal ? -1 : 1, i = e.transform.flipVertical ? -1 : 1, c = (n.width - t.width) / 2, d = (n.height - t.height) / 2, u = n.x - t.x, p = n.y - t.y;
  if (e.type === "text" || e.type === "group") {
    const k = r * a * c - s * i * d, E = s * a * c + r * i * d, A = e.type === "group" && (a < 0 || i < 0), O = [1, 0, 0, 1, u + (A ? 0 : c) - k, p + (A ? 0 : d) - E];
    return O.every(Number.isFinite) ? O : null;
  }
  const h = n.width / t.width, m = n.height / t.height, g = r * r * h + s * s * m, b = r * s * (h - m), w = s * s * h + r * r * m, x = t.x + t.width / 2, C = t.y + t.height / 2, S = [g, b, b, w, n.x + n.width / 2 - g * x - b * C, n.y + n.height / 2 - b * x - w * C];
  return S.every(Number.isFinite) ? S : null;
}
class vv {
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
function kC(e, t, n, o) {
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
    }, p), window.addEventListener("pointerup", (w) => {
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
    }, p), window.addEventListener("pointercancel", m, p), window.addEventListener("blur", m, p), window.addEventListener("wheel", m, { ...p, capture: !0, passive: !0 }), window.addEventListener("pointerdown", m, { ...p, capture: !0 });
  }), () => r?.();
}
const bc = ["context.duplicate", "context.lock", "context.unlock", "context.bringForward", "context.sendBackward", "context.delete"];
function CC({ commands: e, protectedLayer: t, presses: n }) {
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
        return /* @__PURE__ */ l.jsx(fr, { label: s, openDelay: 350, withArrow: !0, children: /* @__PURE__ */ l.jsx(
          bn,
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
function EC(e, t, n, o) {
  let r = 0;
  const s = () => {
    r = 0, e.style.pointerEvents = "";
    const c = t.querySelector(".handle-box")?.getBoundingClientRect(), d = e.firstElementChild;
    if (!c || !d) {
      e.hidden = !0;
      return;
    }
    e.hidden = !1;
    const u = t.getBoundingClientRect(), p = n(), h = u.left + p.left, m = u.left + t.clientWidth - p.right, g = u.top + p.top, b = u.top + t.clientHeight - p.bottom, { width: w, height: x } = d.getBoundingClientRect(), C = c.top - x - 46, S = c.bottom + 14, k = C >= g ? C : S;
    if (c.right <= h || c.left >= m || c.bottom <= g || c.top >= b || w > m - h || k + x > b) {
      e.hidden = !0;
      return;
    }
    const E = Math.max(h, Math.min(m - w, (c.left + c.right - w) / 2));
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
      const u = c.filter((p) => p.kind === "item" && bc.includes(p.key));
      u.sort((p, h) => bc.indexOf(p.key) - bc.indexOf(h.key)), i = He("selection-tools", e, /* @__PURE__ */ l.jsx(CC, { commands: u, protectedLayer: d, presses: o })), a();
    }
  };
}
function NC(e, t, n) {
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
  }), u = (m, g, b) => {
    g.up = !0, b || requestAnimationFrame(() => {
      o.get(m) === g && c(m);
    });
  }, p = (m) => m.key === " " || m.code === "Space" ? "Space" : m.key === "Enter" ? "Enter" : null, h = (m, g) => {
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
    const g = p(m);
    r = null, !m.repeat && (d(), g && c(g));
  }, !0), window.addEventListener("keyup", (m) => {
    const g = p(m);
    if (g === "Enter" && c(g), g !== "Space") return;
    const b = e(m.target), w = o.get(g);
    b ? s(g) : r = null, w && w.button === b ? u(g, w, !1) : c(g);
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
      const b = p(m);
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
const PC = 0.1, TC = 8, MC = [0.125, 0.1768, 0.25, 0.3536, 0.5, 0.7071, 1], IC = 2048, RC = 4096, AC = 32;
function Ii(e) {
  return Number.isFinite(e) ? Math.min(TC, Math.max(PC, e)) : 1;
}
function yv(e, t, n = IC) {
  const o = Math.max(e.width, e.height), r = MC, s = Number.isFinite(t) && t > 0 ? Math.min(1, t) : 1;
  let a = r.find((i) => i >= s - 1e-9) ?? 1;
  if (Number.isFinite(o) && o > 0 && o * a > n) {
    const i = r.filter((c) => o * c <= n);
    a = i.length > 0 ? i[i.length - 1] : Math.max(1e-4, Math.floor(n / o * 1e4) / 1e4);
  }
  return a;
}
function bv(e, t) {
  return Number.isFinite(t) && t > e * 1.001;
}
function wv(e, t, n) {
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
function xv(e, t, n, o = 0, r = RC) {
  if (![e.width, e.height, t.x, t.y, t.width, t.height, n].every(Number.isFinite) || e.width <= 0 || e.height <= 0 || t.width <= 0 || t.height <= 0 || n <= 0) return null;
  let s = Math.fround(Math.min(n, AC));
  const a = Math.min(e.width, t.x + t.width) - Math.max(0, t.x), i = Math.min(e.height, t.y + t.height) - Math.max(0, t.y);
  if (a <= 0 || i <= 0) return null;
  const c = Math.max(a, i) * s;
  if (c > r - 2 && (s = Math.fround(s * ((r - 2) / c))), !(s > 0)) return null;
  const d = (b, w, x) => {
    const C = Math.floor(x * s + 1e-9);
    if (C < 1) return null;
    const S = Math.min(C, Math.max(0, Math.floor(b * s + 1e-9))), k = Math.min(C, Math.max(0, Math.ceil((b + w) * s - 1e-9)));
    if (k <= S) return null;
    const E = Math.max(0, Math.floor((r - (k - S)) / 2)), A = Math.max(0, Math.min(Math.round(o), E));
    return { from: Math.max(0, S - A), to: Math.min(C, k + A) };
  }, u = d(t.x, t.width, e.width), p = d(t.y, t.height, e.height);
  if (!u || !p) return null;
  const h = (b, w, x) => {
    const C = b / s;
    let S = (w - b) / s;
    for (let k = 0; k < 8 && C + S > x; k += 1) S *= 1 - 2 ** -52;
    return C + S > x && (S = Math.max(0, x - C) * (1 - 2 ** -40)), { start: C, length: S };
  }, m = h(u.from, u.to, e.width), g = h(p.from, p.to, e.height);
  return m.length <= 0 || g.length <= 0 ? null : {
    x: m.start,
    y: g.start,
    w: m.length,
    h: g.length,
    scale: s,
    pixels: {
      x: u.from,
      y: p.from,
      width: u.to - u.from,
      height: p.to - p.from
    }
  };
}
function Sv(e, t, n, o = 0) {
  const r = Math.max(0, t.x), s = Math.max(0, t.y), a = Math.min(n.width, t.x + t.width), i = Math.min(n.height, t.y + t.height);
  return e.x <= r + o && e.y <= s + o && e.x + e.w >= a - o && e.y + e.h >= i - o;
}
function Nu(e, t) {
  const n = e.width >= e.height, o = n ? e.width : e.height, r = Math.max(1, Math.round(o * t)), s = r / o;
  return {
    width: n ? r : e.width * s,
    height: n ? e.height * s : r,
    scale: s
  };
}
function jv(e, t, n, o) {
  const r = Number.isFinite(o) && o > 0 ? o : 1, s = (d) => Math.floor(d * r + 1e-6) / r, a = (d, u, p, h) => {
    const m = Math.max(0, u - p - h), g = Math.max(0, m - Math.max(0, Math.min(n, m / 2))), b = d + p;
    return { before: Math.max(0, s(b + g) - b), after: s(g) };
  }, i = a(e.left, e.width, t.left, t.right), c = a(e.top, e.height, t.top, t.bottom);
  return { left: i.before, right: i.after, top: c.before, bottom: c.after };
}
function LC(e, t, n, o) {
  const r = (s, a, i, c, d) => {
    const u = s + c;
    return { min: Math.min(u, s + a - d - i), max: u };
  };
  return {
    left: r(e.left, e.width, t.width, n.left + o.left, n.right + o.right),
    top: r(e.top, e.height, t.height, n.top + o.top, n.bottom + o.bottom)
  };
}
function $C(e) {
  if (typeof e != "string") return !1;
  const t = /^v?(\d+)\.(\d+)\.(\d+)(?![\d.])/.exec(e.trim());
  if (!t) return !1;
  const [n, o, r] = [Number(t[1]), Number(t[2]), Number(t[3])];
  return n !== 1 ? n > 1 : o !== 16 ? o > 16 : r >= 1;
}
function DC(e) {
  const t = [137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82];
  if (e.length < 24 || t.some((o, r) => e[r] !== o)) return null;
  const n = (o) => (e[o] << 24 | e[o + 1] << 16 | e[o + 2] << 8 | e[o + 3]) >>> 0;
  return { width: n(16), height: n(20) };
}
function hp(e, t) {
  return Math.abs(e.width - t.width) <= 1 && Math.abs(e.height - t.height) <= 1;
}
const OC = "Aa Bb 0123", jr = /* @__PURE__ */ new Map(), Wc = /* @__PURE__ */ new WeakMap(), Kc = /* @__PURE__ */ new WeakSet();
function zC(e) {
  let t = jr.get(e);
  if (!t && (t = ol(e).catch((n) => {
    throw jr.delete(e), n;
  }), jr.set(e, t), jr.size > 64)) {
    const n = jr.keys().next().value;
    n && jr.delete(n);
  }
  return t;
}
function Gc(e) {
  for (const t of e.querySelectorAll("img[data-font-specimen]")) {
    const n = Wc.get(t);
    n && URL.revokeObjectURL(n), Wc.delete(t), Kc.add(t), t.removeAttribute("src");
  }
}
function FC(e, t, n) {
  const o = window.document.createElement("span");
  o.className = "font-specimen";
  const r = window.document.createElement("img");
  r.className = "font-specimen-image", r.dataset.fontSpecimen = "", r.alt = "", r.setAttribute("aria-hidden", "true");
  const s = window.document.createElement("span");
  s.className = "font-specimen-status", s.hidden = !0, o.append(r, s), e.append(o), zC(t).then((a) => {
    if (!r.isConnected || Kc.has(r)) return;
    const i = URL.createObjectURL(a);
    Wc.set(r, i), r.src = i, s.hidden = !0;
  }).catch(() => {
    !r.isConnected || Kc.has(r) || (s.textContent = f(n), s.hidden = !1);
  });
}
function _C(e) {
  return e.find((t) => t.weight === 400 && t.style === "normal") ?? e.find((t) => t.style === "normal") ?? e[0] ?? null;
}
function kv(e, t, n = OC) {
  FC(e, Ac(t, n), "fonts.previewUnavailable");
}
function Cv(e, t) {
  return t.filter((n) => n.family === e).sort((n, o) => n.weight - o.weight);
}
let BC = 0;
function VC({ host: e, value: t, disabled: n, label: o, onCommit: r }) {
  const s = v.useMemo(() => ({ initialFamily: t, initialDisabled: n }), []);
  return v.useEffect(() => {
    s.setFamily?.(t), s.setDisabled?.(n);
  }, [s, t, n]), s.label = o, /* @__PURE__ */ l.jsx("span", { className: "font-selector", children: /* @__PURE__ */ l.jsx(Ev, { host: e, actions: s, onCommit: r }) });
}
let HC = 0;
function qC(e, t) {
  const n = e.trim().toLowerCase();
  return n ? t.families.find((o) => o.toLowerCase() === n) ?? null : null;
}
function UC({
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
      return t && kv(i, t), () => Gc(i);
  }, [t]), /* @__PURE__ */ l.jsx("li", { ref: a, id: r, "data-family": e, className: n ? "active" : void 0, "aria-selected": o, onMouseDown: s, children: /* @__PURE__ */ l.jsxs(Re.Option, { value: e, active: n, selected: o, children: [
    /* @__PURE__ */ l.jsx("span", { className: "font-selector-family", children: e }),
    /* @__PURE__ */ l.jsx(J, { component: "span", size: "xs", c: "dimmed", className: "font-selector-faces", children: t ? `${t.style === "italic" ? f("fonts.styleItalic") : f("fonts.styleNormal")} ${ge(t.weight)}` : f("fonts.facesUnknown") }),
    !t && /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", children: f("fonts.previewUnavailable") })
  ] }) });
}
function Ev({
  host: e,
  onCommit: t,
  actions: n
}) {
  Ae();
  const [o, r] = v.useState(n.initialFamily), [s, a] = v.useState(!1), [i, c] = v.useState(n.initialDisabled), [d, u] = v.useState(-1), p = v.useRef(null), h = v.useRef(""), m = v.useMemo(() => `font-selector-options-${++HC}`, []), g = lu({
    loop: !0,
    onDropdownClose: () => u(-1)
  }), b = e.store(), w = o.trim().toLowerCase(), x = w ? b.families.filter((T) => T.toLowerCase().includes(w)) : b.families, C = v.useCallback(() => {
    g.closeDropdown(), u(-1);
  }, [g]), S = v.useCallback((T) => {
    h.current = T, r(T), a(!1), C(), p.current?.blur(), t(T);
  }, [C, t]), k = v.useCallback(() => {
    C();
    const T = p.current?.value.trim() ?? "";
    if (!T || T.toLowerCase() === h.current.toLowerCase()) return;
    const L = qC(T, e.store());
    if (!L) {
      a(!0);
      return;
    }
    h.current = L, r(L), a(!1), t(L);
  }, [C, e, t]), E = v.useCallback(() => {
    r(p.current?.value ?? ""), a(!1), u(-1), g.openDropdown();
  }, [g]), A = v.useCallback((T) => {
    p.current = T, T && (T.onfocus = () => qn.flushSync(() => E()), T.onblur = k, T.oninput = () => {
      qn.flushSync(() => {
        r(T.value), a(!1), u(-1), g.openDropdown();
      });
    }, T.onkeydown = (L) => qn.flushSync(() => O(L)));
  }, [n, k, E, O]);
  n.setFamily = (T) => {
    h.current = T, r(T), a(!1);
  }, n.setDisabled = (T) => {
    c(T), T && C();
  };
  function O(T) {
    if (T.key === "ArrowDown" || T.key === "ArrowUp") {
      T.preventDefault(), g.dropdownOpened || g.openDropdown(), x.length && u((L) => {
        const M = T.key === "ArrowDown" ? 1 : -1;
        return (L + M + x.length) % x.length;
      });
      return;
    }
    if (T.key === "Enter" && g.dropdownOpened && d >= 0) {
      const L = x[d];
      L && (T.preventDefault(), S(L));
      return;
    }
    T.key === "Escape" && g.dropdownOpened && (T.preventDefault(), T.stopPropagation(), C());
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
              "aria-label": n.label ?? f("editor.fontFamily"),
              "aria-expanded": g.dropdownOpened,
              "aria-controls": m,
              "aria-activedescendant": d >= 0 ? `${m}-${d}` : void 0,
              onChange: (T) => {
                r(T.currentTarget.value), a(!1), u(-1), g.openDropdown();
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
                /* @__PURE__ */ l.jsx(J, { component: "p", size: "xs", fw: 700, c: "dimmed", id: `${m}-heading`, className: "font-selector-heading", "data-i18n": "fonts.selectorHeading", children: f("fonts.selectorHeading") }),
                /* @__PURE__ */ l.jsxs(Re.Options, { id: m, role: "listbox", children: [
                  x.map((T, L) => {
                    const M = Cv(T, b.faces);
                    return /* @__PURE__ */ l.jsx(
                      UC,
                      {
                        id: `${m}-${L}`,
                        family: T,
                        face: _C(M),
                        active: L === d,
                        selected: L === d,
                        onMouseDown: (H) => {
                          H.preventDefault(), S(T);
                        }
                      },
                      T
                    );
                  }),
                  x.length === 0 && /* @__PURE__ */ l.jsx(Re.Empty, { className: "font-selector-none", children: /* @__PURE__ */ l.jsx(J, { component: "span", size: "xs", c: "dimmed", "data-i18n": "fonts.noFamilyMatches", children: f("fonts.noFamilyMatches") }) })
                ] })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ l.jsx(J, { component: "p", size: "xs", c: "dimmed", className: "font-selector-message", "data-i18n": "fonts.notInstalled", hidden: !s, children: f("fonts.notInstalled") })
  ] });
}
function WC(e, t) {
  const n = window.document.createElement("span");
  n.className = "font-selector";
  const o = {
    initialFamily: "",
    initialDisabled: !1
  }, r = He(
    `font-selector-${++BC}`,
    n,
    /* @__PURE__ */ l.jsx(Ev, { host: e, onCommit: t, actions: o })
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
const mp = "Aa Bb 0123";
function Es(e) {
  if (e.length <= 1) return e[0] ?? "";
  const t = Eo();
  return new Intl.ListFormat(t === "pseudo" ? "en" : t, {
    style: "long",
    type: "conjunction"
  }).format(e);
}
function gp(e) {
  const t = e / 1048576;
  return t >= 10 ? `${ge(Math.round(t))} MB` : `${ge(Math.max(0.1, Math.round(t * 10) / 10))} MB`;
}
const kr = /* @__PURE__ */ new Map();
function KC(e) {
  let t = kr.get(e);
  if (!t && (t = ol(e).catch((n) => {
    throw kr.delete(e), n;
  }), kr.set(e, t), kr.size > 64)) {
    const n = kr.keys().next().value;
    n && kr.delete(n);
  }
  return t;
}
function vp({
  url: e,
  unavailable: t,
  generation: n
}) {
  const [o, r] = v.useState(""), [s, a] = v.useState(!1);
  return v.useEffect(() => {
    let i = !0, c = "";
    return r(""), a(!1), KC(e).then((d) => {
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
function GC({ host: e, controller: t }) {
  const [n, o] = v.useState([]), [r, s] = v.useState([]), [a, i] = v.useState(mp), [c, d] = v.useState(mp), [u, p] = v.useState([]), [h, m] = v.useState(null), [g, b] = v.useState(null), [w, x] = v.useState(!1), [C, S] = v.useState(""), [k, E] = v.useState(!1), [A, O] = v.useState(0), [T, L] = v.useState(null), M = Ae(), [H, z] = v.useState(!1), _ = v.useRef(n), $ = v.useRef(null), q = v.useRef(null), F = v.useRef(void 0);
  _.current = n;
  const I = v.useCallback((G, ie) => {
    _.current = G, o(G), s(ie), e.fontsChanged({ families: G, faces: ie });
  }, [e]), N = v.useCallback(async () => {
    const G = await lw();
    I([...G.families], [...G.faces]);
  }, [I]);
  v.useLayoutEffect(() => (t.reload = N, t.focusInstall = () => $.current?.focus(), t.hasFamilies = () => _.current.length > 0, t.setVisible = z, () => {
    window.clearTimeout(F.current), t.reload = async () => {
    }, t.focusInstall = () => {
    }, t.hasFamilies = () => !1, t.setVisible = () => {
    };
  }), [t, N]);
  const P = v.useRef(null), D = v.useCallback(() => (P.current ??= kh().then((G) => (m(G), G)).catch((G) => {
    throw P.current = null, G;
  }), P.current), []);
  v.useEffect(() => {
    D().catch(() => m(null));
  }, [D]);
  const V = v.useCallback(async () => {
    try {
      const G = await D(), ie = G.packs.default ?? [], me = G.families.filter((ve) => ie.includes(ve.family)).reduce((ve, te) => ve + te.bytes, 0);
      S(ie.length ? f("fonts.defaultPackDescription", { names: Es(ie), bytes: gp(me) }) : f("fonts.noDefaultPack")), E(!1);
    } catch (G) {
      S(G instanceof Ne ? f("fonts.packDescribeErrorCode", { error: G.message, code: G.code }) : f("fonts.packDescribeError")), E(!0);
    }
  }, [D]);
  v.useEffect(() => {
    n.length || V();
  }, [n.length, V, M]), v.useEffect(() => {
    if (!H || g) return;
    let G = !0;
    return cw().then((ie) => {
      G && b(ie);
    }).catch(() => {
      G && b({});
    }), () => {
      G = !1;
    };
  }, [H, g]);
  const R = v.useCallback(async () => {
    e.project() && await e.refresh();
  }, [e]), B = v.useCallback(async () => {
    await e.guard(f("fonts.installFonts"), async () => {
      x(!0), e.say(f("fonts.downloadingDefault"));
      try {
        const G = await gf("default");
        await N(), await R(), e.say(f("fonts.installedFamilies", { names: Es(G.families) }));
      } finally {
        x(!1);
      }
    });
  }, [e, R, N]), X = w || h !== null && (h.packs.default ?? []).length === 0;
  if (v.useEffect(() => {
    dw({
      description: C,
      error: k,
      disabled: X,
      installing: w,
      install: B
    });
  }, [C, k, X, w, B]), !H) return null;
  const Q = (G) => {
    e.guard(f("fonts.installNamedPack", { pack: G }), async () => {
      try {
        await gf(G), await N(), await R(), e.say(f("fonts.installedNamedPack", { pack: G }));
      } finally {
        O((ie) => ie + 1);
      }
    });
  }, re = (G) => {
    const ie = [...G ?? []];
    q.current && (q.current.value = ""), ie.length && e.guard(f("fonts.importFont"), async () => {
      p([]);
      let me = 0;
      const ve = [];
      for (const K of ie)
        try {
          const U = await fw(K);
          me += 1;
          const Y = [...new Set(U.imported.map((se) => se.family))];
          ve.push(Y.length ? `${K.name} → ${Es(Y)}` : f("fonts.importedFile", { file: K.name }));
        } catch (U) {
          ve.push(U instanceof Ne ? `${K.name}: ${U.message} (${U.code})` : `${K.name}: ${String(U)}`);
        }
      p(ve), await N(), me && await R();
      const te = ie.length - me;
      me ? e.say(Ge("fonts.importResult", me, {
        refused: te ? Ge("fonts.refusedCount", te) : ""
      })) : e.say(f("fonts.noneImported", { refused: Ge("fonts.refusedCount", te) }), "error");
    });
  }, ce = (G) => {
    window.confirm(f("fonts.confirmRemove", { family: G })) && e.guard(f("fonts.removeAction", { family: G }), async () => {
      p([]);
      const ie = await uw(G);
      p([Ge("fonts.removedFiles", ie.removed, { family: G })]), await N(), await R(), e.say(f("fonts.removedFromStore", { family: G }));
    });
  }, fe = (G) => {
    d(G), window.clearTimeout(F.current), F.current = window.setTimeout(() => {
      const ie = G.trim();
      !ie || [...ie].some((me) => /[\u0000-\u001f\u007f]/u.test(me)) || i(ie);
    }, 180);
  }, Ee = h ? ["text", "display", "mono", ...Object.keys(h.packs).filter((G) => !["default", "text", "display", "mono"].includes(G)).sort()] : [], oe = n.length === 0;
  return /* @__PURE__ */ l.jsxs(pe, { gap: "md", "data-testid": "font-manager", children: [
    /* @__PURE__ */ l.jsx(ae, { id: "font-empty", "data-testid": "font-empty", hidden: !oe, children: /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
      /* @__PURE__ */ l.jsx(J, { component: "p", size: "sm", children: f("fonts.noneInstalled") }),
      /* @__PURE__ */ l.jsx(J, { component: "p", className: "font-install-copy", size: "sm", c: "dimmed", children: f("fonts.defaultPackCopy") }),
      /* @__PURE__ */ l.jsx(
        ne,
        {
          id: "install-default",
          "data-testid": "install-default",
          ref: $,
          disabled: X,
          onClick: () => {
            B();
          },
          children: /* @__PURE__ */ l.jsxs(pe, { gap: 2, children: [
            /* @__PURE__ */ l.jsx("span", { id: "install-default-label", children: w ? f("fonts.installingDefault") : f("fonts.installDefaultPack") }),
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
        label: f("fonts.customSample"),
        "aria-label": f("fonts.customSample"),
        value: c,
        maxLength: 64,
        hidden: oe,
        onChange: (G) => fe(G.currentTarget.value)
      }
    ),
    /* @__PURE__ */ l.jsx("ul", { id: "font-list", "data-testid": "font-list", className: "font-list", hidden: oe, children: n.map((G) => {
      const ie = r.filter((te) => te.family === G), me = ie.map(
        (te) => `${te.style === "italic" ? f("fonts.styleItalic") : f("fonts.styleNormal")} ${ge(te.weight)}`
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
              "aria-label": f("fonts.removeFamily", { family: G }),
              onClick: () => ce(G),
              children: f("fonts.removeButton")
            }
          )
        ] }),
        ve ? /* @__PURE__ */ l.jsx(
          vp,
          {
            url: Ac(ve, a),
            unavailable: "fonts.previewUnavailable",
            generation: A + M
          }
        ) : /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", children: f("fonts.previewUnavailable") })
      ] }, G);
    }) }),
    /* @__PURE__ */ l.jsx(
      De,
      {
        id: "font-pack-section",
        "data-testid": "font-pack-section",
        className: "font-pack-section",
        hidden: Ee.length === 0,
        value: T,
        onChange: L,
        keepMounted: !0,
        keepMountedMode: "display-none",
        children: /* @__PURE__ */ l.jsxs(De.Item, { value: "packs", children: [
          /* @__PURE__ */ l.jsx(De.Control, { children: f("fonts.morePacks") }),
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
                  /* @__PURE__ */ l.jsx("strong", { children: f("fonts.namedPackTitle", { pack: G }) }),
                  /* @__PURE__ */ l.jsx(J, { component: "span", size: "xs", c: "dimmed", children: me.length ? f("fonts.namedPackDownload", { names: Es(ie), bytes: gp(ve) }) : f("fonts.namedPackInstalled", { names: Es(ie) }) }),
                  /* @__PURE__ */ l.jsx(Se, { gap: "xs", wrap: "wrap", className: "font-pack-samples", children: ie.map((te) => {
                    const K = r.filter((se) => se.family === te).find((se) => se.weight === 400 && se.style === "normal") ?? r.find((se) => se.family === te), U = g?.[te], Y = K ? Ac(K) : U ? `/catalogue-specimens/${U.src.replace(/^\.\//u, "")}` : null;
                    return /* @__PURE__ */ l.jsxs("span", { className: "font-pack-family", children: [
                      /* @__PURE__ */ l.jsx(J, { component: "span", size: "xs", fw: 700, className: "font-pack-family-name", children: te }),
                      Y ? /* @__PURE__ */ l.jsx(
                        vp,
                        {
                          url: Y,
                          unavailable: K ? "fonts.previewUnavailable" : "fonts.cataloguePreviewUnavailable",
                          generation: A + M
                        }
                      ) : g ? /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", children: f("fonts.cataloguePreviewUnavailable") }) : null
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
        onChange: (G) => re(G.currentTarget.files)
      }
    ),
    /* @__PURE__ */ l.jsx("div", { id: "font-feedback", "data-testid": "font-feedback", className: "font-feedback", "aria-live": "polite", children: u.map((G, ie) => /* @__PURE__ */ l.jsx("p", { children: G }, `${ie}-${G}`)) })
  ] });
}
function YC(e, t) {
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
  return He("font-manager", t, /* @__PURE__ */ l.jsx(GC, { host: e, controller: n })), n;
}
class XC {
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
const Nv = { size: "1080x1080", width: 1080, height: 1080, label: "common.square" }, Pv = { size: "1920x1080", width: 1920, height: 1080, label: "common.landscape" }, Tv = { size: "2480x3508", width: 2480, height: 3508, label: "home.a4" }, Mv = { size: "1200x1800", width: 1200, height: 1800, label: "home.poster" }, JC = [
  { id: "square", label: "home.instagram", preset: Nv },
  { id: "slide", label: "home.slide", preset: Pv },
  { id: "a4", label: "home.a4", preset: Tv },
  { id: "poster", label: "home.poster", preset: Mv },
  { id: "custom", label: "home.custom", preset: null }
], yp = [
  Nv,
  Pv,
  { size: "1080x1350", width: 1080, height: 1350, label: "common.portrait" },
  { size: "1080x1920", width: 1080, height: 1920, label: "common.story" },
  Tv,
  Mv
];
function ZC({
  host: e,
  controller: t
}) {
  const [n, o] = v.useState(!1), [r, s] = v.useState(""), [a, i] = v.useState(1080), [c, d] = v.useState(1080), [u, p] = v.useState("#ffffff"), [h, m] = v.useState("1080x1080"), [g, b] = v.useState(!1);
  Ae(), v.useEffect(() => (t.current = (x = yp[0]) => {
    s(""), i(x?.width ?? 1080), d(x?.height ?? 1080), p("#ffffff"), m(x?.size ?? ""), o(!0);
  }, () => {
    t.current = null;
  }), [t]);
  async function w(x) {
    x.preventDefault();
    const C = r.trim(), S = Number(a), k = Number(c);
    if (!(!C || !Number.isFinite(S) || !Number.isFinite(k)) && !(S <= 0 || k <= 0 || g)) {
      b(!0);
      try {
        await e.create(C, S, k, u) && o(!1);
      } finally {
        b(!1);
      }
    }
  }
  return /* @__PURE__ */ l.jsx(
    dt,
    {
      id: "new-project-dialog",
      "data-state": n ? "open" : "closed",
      opened: n,
      onClose: () => o(!1),
      title: f("dialogs.newProjectTitle"),
      centered: !0,
      size: "lg",
      children: /* @__PURE__ */ l.jsx("form", { id: "new-project-form", onSubmit: (x) => {
        w(x);
      }, children: /* @__PURE__ */ l.jsxs(pe, { gap: "md", children: [
        /* @__PURE__ */ l.jsx(
          Qe,
          {
            id: "new-project-name",
            label: f("common.name"),
            placeholder: f("dialogs.projectNamePlaceholder"),
            value: r,
            onChange: (x) => s(x.currentTarget.value),
            autoComplete: "off",
            required: !0,
            "data-autofocus": !0
          }
        ),
        /* @__PURE__ */ l.jsxs(pe, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx(J, { fw: 600, children: f("canvas.label") }),
          /* @__PURE__ */ l.jsx(Un, { id: "canvas-presets", cols: { base: 2, sm: 3 }, children: yp.map((x) => /* @__PURE__ */ l.jsx(
            ne,
            {
              type: "button",
              "data-size": x.size,
              variant: h === x.size ? "light" : "default",
              onClick: () => {
                i(x.width), d(x.height), m(x.size);
              },
              children: f(x.label)
            },
            x.size
          )) })
        ] }),
        /* @__PURE__ */ l.jsxs(Se, { grow: !0, align: "start", children: [
          /* @__PURE__ */ l.jsx(
            Wr,
            {
              id: "new-project-width",
              label: f("common.width"),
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
            Wr,
            {
              id: "new-project-height",
              label: f("common.height"),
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
            va,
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
        /* @__PURE__ */ l.jsxs(Se, { justify: "flex-end", children: [
          /* @__PURE__ */ l.jsx(ne, { id: "new-project-cancel", type: "button", variant: "default", onClick: () => o(!1), children: f("common.cancel") }),
          /* @__PURE__ */ l.jsx(ne, { id: "create-project-confirm", type: "submit", loading: g, children: f("dialogs.createProject") })
        ] })
      ] }) })
    }
  );
}
function QC(e) {
  const t = document.getElementById("new-project-dialog-mount");
  if (!t) throw new Error("missing element #new-project-dialog-mount");
  const n = { current: null };
  return He("project-create", t, /* @__PURE__ */ l.jsx(ZC, { host: e, controller: n })), { open: (o) => n.current?.(o) };
}
const Ks = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" }), bp = {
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
function Pu({ kind: e, operation: t }) {
  return e === "undone" ? f("activity.undone") : e === "redone" ? f("activity.redone") : e === "batchApplied" ? f("activity.batch") : t && Object.hasOwn(bp, t) ? f(bp[t]) : f("activity.changed");
}
function eE(e) {
  const t = Pu({ kind: "applied", operation: e.operation ?? null });
  return e.operation === "batch" && e.label && e.actor.detail !== Iv ? `${t}: ${e.label}` : t;
}
function tE({ actor: e }) {
  if (e.kind === "human" && e.detail === Iv) return f("steps.studio");
  const t = e.kind === "human" ? f("steps.person") : Tu(e.kind);
  return e.detail ? `${t} (${e.detail})` : t;
}
const Iv = "reference UI";
function Tu(e) {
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
function nE() {
  Ae();
  const e = Ch("agents");
  return e.length === 0 ? null : /* @__PURE__ */ l.jsxs("section", { className: "activity-presence", children: [
    /* @__PURE__ */ l.jsx("strong", { children: Ge("agents.connected", e.length) }),
    /* @__PURE__ */ l.jsx("ul", { children: e.map(({ name: t, tool: n }, o) => /* @__PURE__ */ l.jsxs("li", { children: [
      Ks(n ? "pulse" : "robot"),
      /* @__PURE__ */ l.jsx("bdi", { title: t, children: t || f("activity.agent") }),
      n && /* @__PURE__ */ l.jsx("bdi", { className: "activity-tool", title: n, children: n })
    ] }, o)) })
  ] });
}
function Rv(e) {
  const t = e === "pseudo" ? "en" : e;
  return {
    short: new Intl.DateTimeFormat(t, { timeStyle: "medium" }),
    full: new Intl.DateTimeFormat(t, { dateStyle: "medium", timeStyle: "medium" })
  };
}
const oE = v.memo(function({ entry: t, workspace: n, dates: o, onAction: r }) {
  Ae();
  const s = v.useId(), a = t.source === "cli" ? "cli" : t.actor.kind, i = Tu(a), c = a === "human" && t.actor.detail === "reference UI" ? null : t.actor.detail, d = t.recordedAt ? new Date(t.recordedAt) : null, u = t.layerName || t.layerId, p = t.actor.kind === "agent" && (t.kind === "applied" || t.kind === "batchApplied"), h = u && f("activity.focus", { layer: u });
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
        /* @__PURE__ */ l.jsx("strong", { className: "activity-operation", children: Pu(t) }),
        t.layerId && h && /* @__PURE__ */ l.jsx(
          ne,
          {
            className: "activity-focus",
            type: "button",
            size: "compact-xs",
            color: "gray",
            variant: "subtle",
            title: t.canFocus ? h : f("activity.layerMissing"),
            "aria-label": h,
            disabled: !t.canFocus,
            leftSection: Ks("crosshair"),
            onClick: () => {
              r?.(), vf().focus(t);
            },
            children: /* @__PURE__ */ l.jsx("bdi", { children: u })
          }
        ),
        p && /* @__PURE__ */ l.jsxs("div", { className: "activity-revert", children: [
          /* @__PURE__ */ l.jsx(
            ne,
            {
              className: "activity-undo",
              type: "button",
              size: "compact-xs",
              variant: "default",
              disabled: !t.canUndo,
              "aria-describedby": t.canUndo ? void 0 : s,
              leftSection: Ks("arrow-counter-clockwise"),
              onClick: () => {
                r?.(), vf().undo(t);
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
function Av({ scope: e, onAction: t }) {
  Ae();
  const n = Ch(e), o = Eo(), r = v.useMemo(() => Rv(o), [o]);
  return /* @__PURE__ */ l.jsxs("div", { className: "activity-view", children: [
    /* @__PURE__ */ l.jsx(nE, {}),
    n.length === 0 ? /* @__PURE__ */ l.jsxs("p", { className: "activity-empty", children: [
      Ks("pulse"),
      f(e === "workspace" ? "activity.emptyWorkspace" : "activity.emptyProject")
    ] }) : /* @__PURE__ */ l.jsx("ol", { className: "activity-feed", "aria-label": f(e === "workspace" ? "activity.workspace" : "activity.tab"), children: n.map((s) => /* @__PURE__ */ l.jsx(
      oE,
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
function rE() {
  Ae();
  const [e, t] = v.useState(!1), n = v.useCallback(() => t(!1), []);
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx(
      ne,
      {
        id: "home-activity-toggle",
        type: "button",
        variant: "default",
        leftSection: Ks("pulse"),
        "aria-haspopup": "dialog",
        "aria-expanded": e,
        onClick: () => t(!0),
        children: f("activity.tab")
      }
    ),
    /* @__PURE__ */ l.jsx(
      dt,
      {
        opened: e,
        onClose: n,
        title: f("activity.workspace"),
        closeButtonProps: { "aria-label": f("common.close") },
        size: "sm",
        centered: !0,
        children: e && /* @__PURE__ */ l.jsx("div", { id: "home-activity", children: /* @__PURE__ */ l.jsx(Av, { scope: "workspace", onAction: n }) })
      }
    )
  ] });
}
function sE({ controller: e }) {
  const [t, n] = v.useState(null), [o, r] = v.useState(!1);
  Ae();
  const [s, a] = v.useState(""), i = v.useRef(null), c = v.useRef(null), d = v.useRef(null), u = v.useCallback(() => {
    r(!1), n(null), a("");
  }, []), p = v.useCallback((m) => {
    m.preventDefault();
    const g = i.current;
    if (!g?.reportValidity()) return;
    const b = g.value.trim();
    if (!b) return;
    const w = t?.submit;
    u(), w?.(b);
  }, [u, t]), h = v.useCallback((m) => {
    n(m), a(""), r(!0);
  }, []);
  return e.open = h, /* @__PURE__ */ l.jsxs(
    dt,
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
        /* @__PURE__ */ l.jsx(J, { component: "p", size: "xs", fw: 600, mb: "xs", style: { letterSpacing: "0.08em" }, children: f("dialogs.documentSetup") }),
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
                Qe,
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
              /* @__PURE__ */ l.jsxs(wo, { justify: "flex-end", gap: "sm", mt: "lg", children: [
                /* @__PURE__ */ l.jsx(ne, { type: "button", variant: "default", onClick: u, children: f("common.cancel") }),
                /* @__PURE__ */ l.jsx(ne, { id: "name-dialog-confirm", ref: d, type: "submit", children: t ? f(t.confirmKey) : f("common.save") })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function aE() {
  const e = window.document.createElement("div");
  e.dataset.island = "name-prompt", window.document.body.append(e);
  const t = {};
  He("name-prompt", e, /* @__PURE__ */ l.jsx(sE, { controller: t }));
  const n = t.open;
  if (!n) throw new Error("Mantine name prompt failed to mount");
  return {
    request(o, r, s, a) {
      n({ titleKey: o, labelKey: r, confirmKey: s, submit: a });
    }
  };
}
function iE({ controller: e }) {
  Ae();
  const [t, n] = v.useState(null), [o, r] = v.useState(!1), s = v.useRef(null), a = v.useCallback(() => {
    e.closed?.(), r(!1);
  }, [e]);
  e.show = (d) => {
    d && n(d), r(d !== null);
  };
  const i = t?.direction !== "redo", c = t?.text();
  return /* @__PURE__ */ l.jsx(
    dt,
    {
      id: "step-question",
      "data-state": o ? "open" : "closed",
      opened: o,
      onClose: a,
      title: f(i ? "steps.undoTitle" : "steps.redoTitle"),
      centered: !0,
      size: "min(30rem, calc(100vw - 2rem))",
      padding: "lg",
      closeOnClickOutside: !1,
      transitionProps: { duration: 0 },
      closeButtonProps: { "aria-label": f("common.close") },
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
            /* @__PURE__ */ l.jsx(J, { size: "sm", role: t.changed ? "alert" : void 0, children: f(t.changed ? "steps.changed" : i ? "steps.undoLead" : "steps.redoLead") }),
            /* @__PURE__ */ l.jsxs("dl", { className: "step-facts", children: [
              /* @__PURE__ */ l.jsx("dt", { children: f("steps.change") }),
              /* @__PURE__ */ l.jsx("dd", { "data-fact": "change", children: /* @__PURE__ */ l.jsx("bdi", { children: c.change }) }),
              /* @__PURE__ */ l.jsx("dt", { children: f("steps.page") }),
              /* @__PURE__ */ l.jsx("dd", { "data-fact": "page", children: c.page }),
              /* @__PURE__ */ l.jsx("dt", { children: f("steps.by") }),
              /* @__PURE__ */ l.jsx("dd", { "data-fact": "by", children: /* @__PURE__ */ l.jsx("bdi", { children: c.by }) })
            ] }),
            /* @__PURE__ */ l.jsxs(wo, { justify: "flex-end", gap: "sm", wrap: "wrap", children: [
              /* @__PURE__ */ l.jsx(ne, { ref: s, type: "button", variant: "default", "data-autofocus": !0, "data-step-cancel": !0, onClick: a, children: f("common.cancel") }),
              /* @__PURE__ */ l.jsx(ne, { type: "button", "data-step-confirm": !0, "data-once": !0, onClick: () => {
                a(), t.confirm();
              }, children: f(i ? "steps.undoThis" : "steps.redoThis") })
            ] })
          ]
        },
        t.transaction
      )
    }
  );
}
function lE() {
  const e = window.document.createElement("div");
  e.dataset.island = "step-question", window.document.body.append(e);
  const t = {};
  He("step-question", e, /* @__PURE__ */ l.jsx(iE, { controller: t }));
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
class cE {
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
function dE(e, t, n) {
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
const uE = {
  chart: "generated.kindChart",
  table: "generated.kindTable",
  qr: "generated.kindQr"
}, Lv = {
  bar: "generated.typeBar",
  column: "generated.typeColumn",
  line: "generated.typeLine",
  area: "generated.typeArea",
  pie: "generated.typePie",
  donut: "generated.typeDonut",
  scatter: "generated.typeScatter"
};
function wp(e) {
  return e === "qr" ? "data" : "csv";
}
function fE({ controller: e }) {
  Ae();
  const [t, n] = v.useState(null), [o, r] = v.useState(!1), [s, a] = v.useState("chart"), [i, c] = v.useState("csv"), [d, u] = v.useState("bar"), [p, h] = v.useState(""), [m, g] = v.useState(null), [b, w] = v.useState(""), [x, C] = v.useState(""), [S, k] = v.useState(null), [E, A] = v.useState(!1), O = v.useCallback(() => {
    r(!1), n(null), k(null), A(!1);
  }, []);
  e.open = (z) => {
    n(z), a(z.kind), c(z.mode === "replace" ? "json" : wp(z.kind)), u("bar"), h(""), g(null), w(z.spec), C(""), k(null), A(!1), r(!0);
  };
  const T = async () => {
    if (i === "json") {
      let _;
      try {
        _ = JSON.parse(b);
      } catch {
        throw new Error(f("generated.invalidJson"));
      }
      if (!_ || typeof _ != "object" || Array.isArray(_))
        throw new Error(f("generated.invalidJson"));
      return { spec: { ..._, kind: s } };
    }
    if (i === "data") {
      if (!x) throw new Error(f("generated.dataRequired"));
      return { spec: { kind: "qr", data: x } };
    }
    if (!m) throw new Error(f("generated.fileRequired"));
    const z = await m.text();
    return s === "chart" ? { csv: { kind: "chart", chartType: d, text: z, ...p.trim() ? { title: p.trim() } : {} } } : { csv: { kind: "table", text: z } };
  }, L = async (z) => {
    if (z.preventDefault(), !t || E) return;
    k(null);
    let _;
    try {
      _ = await T();
    } catch ($) {
      k($ instanceof Error ? $.message : String($));
      return;
    }
    A(!0);
    try {
      await t.submit(_), O();
    } catch ($) {
      A(!1), k($ instanceof Error ? $.message : String($));
    }
  }, M = t?.mode === "replace", H = s === "qr" ? [{ value: "data", label: f("generated.sourceData") }, { value: "json", label: f("generated.sourceJson") }] : [{ value: "csv", label: f("generated.sourceCsv") }, { value: "json", label: f("generated.sourceJson") }];
  return /* @__PURE__ */ l.jsx(
    dt,
    {
      id: "generated-dialog",
      "data-state": o ? "open" : "closed",
      opened: o,
      onClose: O,
      title: f(M ? "generated.replaceTitle" : "generated.insertTitle"),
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
        L(z);
      }, children: /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
        M ? null : /* @__PURE__ */ l.jsx(
          Mo,
          {
            id: "generated-kind",
            fullWidth: !0,
            value: s,
            onChange: (z) => {
              const _ = z;
              a(_), c(wp(_)), k(null);
            },
            data: ["chart", "table", "qr"].map((z) => ({ value: z, label: f(uE[z]) }))
          }
        ),
        M ? null : /* @__PURE__ */ l.jsx(
          Mo,
          {
            id: "generated-source",
            fullWidth: !0,
            size: "xs",
            value: i,
            onChange: (z) => {
              c(z), k(null);
            },
            data: H
          }
        ),
        i === "csv" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(
            jl,
            {
              id: "generated-csv",
              label: f("generated.csvFile"),
              description: f(s === "chart" ? "generated.csvChartHint" : "generated.csvTableHint"),
              accept: ".csv,text/csv",
              value: m,
              onChange: g,
              clearable: !0
            }
          ),
          s === "chart" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
            /* @__PURE__ */ l.jsx(
              Po,
              {
                id: "generated-chart-type",
                label: f("generated.chartType"),
                value: d,
                onChange: (z) => u(z.currentTarget.value),
                data: Eh.map((z) => ({ value: z, label: f(Lv[z]) }))
              }
            ),
            /* @__PURE__ */ l.jsx(
              Qe,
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
          Qe,
          {
            id: "generated-qr-data",
            label: f("generated.qrData"),
            description: f("generated.qrDataHint"),
            value: x,
            onChange: (z) => C(z.currentTarget.value),
            autoComplete: "off"
          }
        ) : null,
        i === "json" ? /* @__PURE__ */ l.jsx(
          Zo,
          {
            id: "generated-spec",
            label: f("generated.specJson"),
            description: f("generated.specJsonHint"),
            value: b,
            onChange: (z) => w(z.currentTarget.value),
            autosize: !0,
            minRows: 8,
            maxRows: 18,
            styles: { input: { fontFamily: "var(--mantine-font-family-monospace)", fontSize: "0.8rem" } }
          }
        ) : null,
        S ? /* @__PURE__ */ l.jsx(ma, { id: "generated-error", color: "red", variant: "light", children: S }) : null,
        /* @__PURE__ */ l.jsxs(wo, { justify: "flex-end", gap: "sm", mt: "sm", children: [
          /* @__PURE__ */ l.jsx(ne, { type: "button", variant: "default", onClick: O, children: f("common.cancel") }),
          /* @__PURE__ */ l.jsx(ne, { id: "generated-confirm", type: "submit", loading: E, children: f(M ? "generated.replaceConfirm" : "generated.insertConfirm") })
        ] })
      ] }) })
    }
  );
}
function pE() {
  const e = window.document.createElement("div");
  e.dataset.island = "generated-dialog", window.document.body.append(e);
  const t = {};
  He("generated-dialog", e, /* @__PURE__ */ l.jsx(fE, { controller: t }));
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
let Fo, Kr = { phase: "idle" };
const Yc = /* @__PURE__ */ new Set();
let li = null;
const Pn = {
  configure(e) {
    Fo = e;
  },
  subscribe(e) {
    return Yc.add(e), () => {
      Yc.delete(e);
    };
  },
  snapshot: () => Kr,
  busy: () => Kr.phase !== "idle",
  status(e) {
    hn({ status: e });
  },
  cancel() {
    li?.abort();
  }
};
function hn(e) {
  Kr = { ...Kr, ...e };
  for (const t of Yc) t();
}
function $v(e) {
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
async function hE() {
  if (!Pn.busy()) {
    hn({ phase: "checking", error: void 0, note: void 0 });
    try {
      const e = await Za("check");
      Fo.status(e), hn({ phase: "idle", note: e.newer ? void 0 : "updates.current" });
    } catch (e) {
      hn({ phase: "idle", error: $v(e) });
    }
  }
}
function Dv(e, t, n) {
  const o = t.studio?.restart;
  return !!o && e.requestId === o.requestId && t.current === (o.rolledBack ? e.current : e.target) && e.workspace === n.workspace && e.executable === n.executable && !n.tokenRequired;
}
async function mE(e) {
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
      if (Dv(e, o, r)) return !0;
    } catch {
    }
  }
  return !1;
}
async function gE() {
  const e = Kr.status;
  if (Pn.busy() || !e?.studio?.canInstall || !e.newer || !e.latest) return;
  if (Fo.canSave && !Fo.canSave()) {
    hn({ phase: "idle", error: "updates.saveFailed", note: void 0 });
    return;
  }
  const t = [...crypto.getRandomValues(new Uint8Array(16))].map((r) => r.toString(16).padStart(2, "0")).join(""), n = new AbortController(), o = Fo.failedWrites();
  li = n, hn({ phase: "downloading", error: void 0, note: void 0 });
  try {
    const r = await yi(), s = { requestId: t, current: e.current, target: e.latest, workspace: r.workspace, executable: r.executable };
    if ((await Za("install", t, e.latest, n.signal)).phase !== "ready") throw new Error();
    n.signal.throwIfAborted(), li = null, hn({ phase: "saving" }), await Fo.save(s, o), hn({ phase: "restarting" });
    try {
      await Za("restart", t);
    } catch (i) {
      if (i instanceof Ne) throw i;
    }
    if (hn({ phase: "reconnecting" }), await mE(s)) {
      window.location.reload();
      return;
    }
    hn({ phase: "idle", error: "updates.reconnectFailed" });
  } catch (r) {
    await Za("cancel", t).catch(() => {
    }), Fo.discard();
    const s = n.signal.aborted;
    hn({
      phase: "idle",
      error: s ? void 0 : Kr.phase === "saving" ? "updates.saveFailed" : $v(r),
      note: s ? "updates.cancelled" : void 0
    });
  } finally {
    li = null;
  }
}
function vE(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function yE({ controller: e }) {
  const { status: t, phase: n, error: o, note: r } = v.useSyncExternalStore(Pn.subscribe, Pn.snapshot), s = t?.studio, a = n !== "idle", { colorScheme: i, setColorScheme: c } = v0(), [d, u] = v.useState(!1), [p, h] = v.useState("settings-agents");
  Ae();
  const m = v.useRef(null), g = v.useRef(null), b = v.useRef(null);
  function w(S = "settings-agents", k) {
    h(S), k && (m.current && (m.current.checked = k.follow), g.current && (g.current.value = k.language)), u(!0);
  }
  function x() {
    Pn.busy() || u(!1);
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
  return /* @__PURE__ */ l.jsx(dt, { ref: b, id: "settings-dialog", "data-state": d ? "open" : "closed", opened: d, onClose: x, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, keepMountedMode: "display-none", children: /* @__PURE__ */ l.jsx("form", { id: "settings-form", onSubmit: C, children: /* @__PURE__ */ l.jsxs(pe, { gap: "md", children: [
    /* @__PURE__ */ l.jsxs(Se, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: f("settings.preferences") }),
        /* @__PURE__ */ l.jsx(J, { component: "h2", fw: 700, children: f("settings.openButton") })
      ] }),
      /* @__PURE__ */ l.jsx(ne, { id: "settings-close", type: "submit", value: "cancel", variant: "subtle", disabled: a, title: f("common.close"), "aria-label": f("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ l.jsxs(De, { value: p, onChange: (S) => {
      a || h(S);
    }, variant: "separated", keepMounted: !0, keepMountedMode: "display-none", children: [
      /* @__PURE__ */ l.jsxs(De.Item, { id: "settings-agents", className: "settings-section", value: "settings-agents", children: [
        /* @__PURE__ */ l.jsx(De.Control, { children: /* @__PURE__ */ l.jsxs(Se, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-robot", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(pe, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: f("settings.collaboration") }),
            /* @__PURE__ */ l.jsx(J, { id: "settings-agents-heading", fw: 600, children: f("settings.aiAgents") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(De.Panel, { children: /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(ne, { id: "agents", type: "button", leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-plugs-connected", "aria-hidden": "true" }), children: f("agents.dialogTitle") }),
          /* @__PURE__ */ l.jsx(jn, { id: "setting-follow", ref: m, defaultChecked: !0, label: f("agents.followChanges") }),
          /* @__PURE__ */ l.jsx(J, { size: "sm", c: "dimmed", children: f("agents.followHint") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs(De.Item, { id: "settings-document", className: "settings-section", value: "settings-document", children: [
        /* @__PURE__ */ l.jsx(De.Control, { children: /* @__PURE__ */ l.jsxs(Se, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-file", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(pe, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: f("settings.project") }),
            /* @__PURE__ */ l.jsx(J, { id: "settings-document-heading", fw: 600, children: f("settings.projectActions") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(De.Panel, { children: /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(ne, { id: "rename-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-pencil-simple", "aria-hidden": "true" }), children: f("projects.renameButton") }),
          /* @__PURE__ */ l.jsx(ne, { id: "duplicate-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-copy", "aria-hidden": "true" }), children: f("projects.duplicateButton") }),
          /* @__PURE__ */ l.jsx(ne, { id: "reload", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-arrows-clockwise", "aria-hidden": "true" }), children: f("projects.reloadButton") }),
          /* @__PURE__ */ l.jsx(ne, { id: "delete-project", type: "button", color: "red", variant: "light", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-trash", "aria-hidden": "true" }), children: f("projects.deleteButton") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs(De.Item, { id: "settings-fonts", className: "settings-section", value: "settings-fonts", children: [
        /* @__PURE__ */ l.jsx(De.Control, { children: /* @__PURE__ */ l.jsxs(Se, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-text-aa", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(pe, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: f("settings.workspace") }),
            /* @__PURE__ */ l.jsx(J, { id: "settings-fonts-heading", fw: 600, children: f("toolbar.fontsButton") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(De.Panel, { children: /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(J, { className: "hint", size: "sm", c: "dimmed", children: f("fonts.settingsHint") }),
          /* @__PURE__ */ l.jsx(ne, { id: "settings-fonts-open", type: "button", variant: "default", leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-arrow-square-out", "aria-hidden": "true" }), children: f("fonts.openTools") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs(De.Item, { id: "settings-application", className: "settings-section", value: "settings-application", children: [
        /* @__PURE__ */ l.jsx(De.Control, { children: /* @__PURE__ */ l.jsxs(Se, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-gear-six", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(pe, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: f("settings.application") }),
            /* @__PURE__ */ l.jsx(J, { id: "settings-application-heading", fw: 600, children: f("settings.updatesControl") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(De.Panel, { children: /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(Po, { id: "setting-language", ref: g, label: /* @__PURE__ */ l.jsx("span", { "data-i18n": "settings.languageLabel", children: f("settings.languageLabel") }), defaultValue: "en", data: [
            { value: "en", label: f("settings.languageEnglish") },
            { value: "fr", label: f("settings.languageFrench") },
            { value: "de", label: f("settings.languageGerman") }
          ] }),
          /* @__PURE__ */ l.jsx(
            on.Wrapper,
            {
              id: "setting-appearance-wrapper",
              label: f("settings.appearance"),
              labelElement: "div",
              labelProps: { id: "setting-appearance-label" },
              children: /* @__PURE__ */ l.jsx(
                Mo,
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
                    { value: "system", label: f("settings.appearanceSystem") },
                    { value: "light", label: f("settings.appearanceLight") },
                    { value: "dark", label: f("settings.appearanceDark") }
                  ]
                }
              )
            }
          ),
          /* @__PURE__ */ l.jsxs(pe, { id: "setting-program", gap: 2, children: [
            /* @__PURE__ */ l.jsxs(J, { size: "sm", children: [
              /* @__PURE__ */ l.jsx("span", { "data-i18n": "settings.version", children: f("settings.version") }),
              " ",
              /* @__PURE__ */ l.jsx("code", { id: "setting-version" })
            ] }),
            /* @__PURE__ */ l.jsxs(J, { size: "sm", children: [
              /* @__PURE__ */ l.jsx("span", { "data-i18n": "settings.executable", children: f("settings.executable") }),
              " ",
              /* @__PURE__ */ l.jsx("code", { id: "setting-executable", style: { wordBreak: "break-all" } })
            ] })
          ] }),
          /* @__PURE__ */ l.jsx(ne, { id: "shutdown", type: "button", color: "red", variant: "light", hidden: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-power", "aria-hidden": "true" }), children: f("app.stop") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs(De.Item, { id: "settings-updates", className: "settings-section", value: "settings-updates", children: [
        /* @__PURE__ */ l.jsx(De.Control, { children: /* @__PURE__ */ l.jsxs(Se, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx(J, { fw: 600, children: f("updates.title") })
        ] }) }),
        /* @__PURE__ */ l.jsx(De.Panel, { children: /* @__PURE__ */ l.jsxs(pe, { gap: "sm", "aria-busy": a, children: [
          /* @__PURE__ */ l.jsxs(Se, { gap: "lg", children: [
            /* @__PURE__ */ l.jsxs(pe, { gap: 0, children: [
              /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: f("updates.installed") }),
              /* @__PURE__ */ l.jsx(J, { fw: 600, id: "update-installed", children: t?.current ?? "—" })
            ] }),
            /* @__PURE__ */ l.jsxs(pe, { gap: 0, children: [
              /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: f("updates.available") }),
              /* @__PURE__ */ l.jsx(J, { fw: 600, id: "update-available", children: t?.latest ?? f("updates.unknown") })
            ] }),
            /* @__PURE__ */ l.jsxs(pe, { gap: 0, children: [
              /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: f("updates.installation") }),
              /* @__PURE__ */ l.jsx(J, { fw: 600, id: "update-owner", children: s ? f(`updates.owner.${s.owner}`) : f("updates.owner.hosted") })
            ] })
          ] }),
          s?.owner === "managed" && /* @__PURE__ */ l.jsx(J, { size: "sm", children: f("updates.managed", { manager: s.manager ?? "" }) }),
          s?.owner === "repair" && /* @__PURE__ */ l.jsx(J, { size: "sm", children: f("updates.repair") }),
          !s && /* @__PURE__ */ l.jsx(J, { size: "sm", children: f("updates.unavailable") }),
          s?.canInstall && t?.newer && /* @__PURE__ */ l.jsx(J, { size: "sm", children: f("updates.explain") }),
          /* @__PURE__ */ l.jsxs(Se, { gap: "xs", children: [
            /* @__PURE__ */ l.jsx(
              ne,
              {
                id: "update-check-now",
                type: "button",
                variant: "default",
                disabled: !s || a,
                onClick: () => {
                  hE();
                },
                children: f("updates.checkNow")
              }
            ),
            s?.canInstall && t?.newer && /* @__PURE__ */ l.jsx(
              ne,
              {
                id: "update-restart",
                type: "button",
                disabled: a,
                onClick: () => {
                  gE();
                },
                children: f("updates.install")
              }
            ),
            n === "downloading" && /* @__PURE__ */ l.jsx(
              ne,
              {
                type: "button",
                variant: "subtle",
                id: "update-cancel",
                onClick: Pn.cancel,
                children: f("common.cancel")
              }
            )
          ] }),
          /* @__PURE__ */ l.jsxs(Se, { gap: "xs", "aria-live": "polite", hidden: !a && !o && !r, children: [
            a && /* @__PURE__ */ l.jsx(Zh, { size: "xs" }),
            /* @__PURE__ */ l.jsx(J, { id: "update-note", size: "sm", role: o ? "alert" : "status", c: o ? "red" : void 0, children: a ? f(`updates.phase.${n}`) : o ? f(o) : r ? f(r) : "" })
          ] }),
          /* @__PURE__ */ l.jsx(
            jn,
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
function bE() {
  const e = vE("settings-dialog-mount"), t = { current: null };
  return He("settings", e, /* @__PURE__ */ l.jsx(yE, { controller: t })), {
    open: (n, o) => t.current?.open(n, o),
    close: () => t.current?.close(),
    isOpen: () => t.current?.isOpen() ?? !1
  };
}
const Tr = ["margins", "bleed"], Ri = [
  "width",
  "height",
  ...Tr.flatMap((e) => mn.map((t) => `${e}.${t}`))
], Xc = () => ({ texts: {} }), Ov = (e, t) => JSON.stringify(e) === JSON.stringify(t);
function Gr(e, t) {
  if (t === "width" || t === "height") return String(e[t]);
  const [n, o] = t.split(".");
  return pw(e[n])[o];
}
function Yr(e, t, n) {
  return e.texts[n]?.text ?? Gr(t, n);
}
function zv(e, t) {
  if (e.bad) return !1;
  const n = e.text.trim();
  return n === t || n !== "" && t !== "" && Number(n) === Number(t);
}
function xp(e, t, n, o, r) {
  const s = Gr(t, n), a = { text: o, base: e.texts[n]?.base ?? s, ...r ? { bad: r } : {} };
  zv(a, s) ? delete e.texts[n] : e.texts[n] = a;
}
function Jc(e, t, n, o) {
  const r = t.background ?? null;
  Ov(o ? null : n, r) ? delete e.background : e.background = { color: n, transparent: o, base: e.background ? e.background.base : r };
}
function Fv(e, t) {
  for (const n of Ri) {
    const o = e.texts[n];
    o && zv(o, Gr(t, n)) && delete e.texts[n];
  }
  e.background && Jc(e, t, e.background.color, e.background.transparent);
}
function wc(e) {
  return !e.background && e.badColor === void 0 && Object.keys(e.texts).length === 0;
}
function Ai(e) {
  return !!(e.texts.width || e.texts.height);
}
function wE(e, t, n) {
  const o = mn.map((r) => `${n}.${r}`);
  return {
    changed: o.some((r) => e.texts[r]),
    allEmpty: o.every((r) => !e.texts[r]?.bad && Yr(e, t, r).trim() === "")
  };
}
function xE(e, t, n) {
  const o = e.texts[n];
  if (n !== "width" && n !== "height" && !o?.bad && Yr(e, t, n).trim() === "") {
    const a = wE(e, t, n.split(".")[0]);
    return a.changed && !a.allEmpty ? "side" : null;
  }
  if (!o) return null;
  const r = o.text.trim(), s = Number(r);
  return n === "width" || n === "height" ? o.bad || r === "" || !Number.isFinite(s) || s <= 0 ? "dimension" : null : o.bad || !Number.isFinite(s) || s < 0 ? "inset" : null;
}
function SE(e, t) {
  const n = Ri.filter((o) => {
    const r = e.texts[o];
    return r && r.base !== Gr(t, o);
  });
  return e.background && !Ov(e.background.base, t.background ?? null) && n.push("background"), n;
}
function Ha(e, t, n) {
  const o = mn.filter((r) => !e.texts[`${n}.${r}`]?.bad).map((r) => Yr(e, t, `${n}.${r}`).trim());
  return o.every((r) => r === o[0]);
}
function _v(e, t) {
  const n = (s) => {
    if (!mn.some((c) => e.texts[`${s}.${c}`])) return {};
    const a = Object.fromEntries(mn.map((c) => [c, Yr(e, t, `${s}.${c}`)])), i = hw(a);
    return { [s]: i && { ...t[s], ...i } };
  }, { width: o, height: r } = e.texts;
  return {
    op: "updateCanvas",
    ...o ? { width: Number(o.text) } : {},
    ...r ? { height: Number(r.text) } : {},
    ...Ai(e) ? { anchor: e.anchor ?? "top-left" } : {},
    ...e.background ? { background: e.background.transparent ? null : e.background.color } : {},
    ...n("margins"),
    ...n("bleed")
  };
}
function jE(e, t) {
  const n = _v(e, t);
  if (!("margins" in n) && !Ai(e)) return null;
  const o = "margins" in n ? n.margins : t.margins;
  if (!o) return null;
  const r = n.width ?? t.width, s = n.height ?? t.height, a = (o.left ?? 0) + (o.right ?? 0), i = (o.top ?? 0) + (o.bottom ?? 0);
  return a >= r ? { axis: "width", total: a, size: r } : i >= s ? { axis: "height", total: i, size: s } : null;
}
function kE(e, t) {
  return structuredClone({ ...e, ...t, texts: { ...e.texts, ...t?.texts } });
}
function CE(e, t) {
  const n = e ? structuredClone(e) : Xc();
  return Fv(n, t), n;
}
function Sp(e) {
  const t = e && typeof e == "object" ? e.texts : null;
  return typeof t == "object" && t !== null;
}
const Gs = "assemblash-restart-v1";
function EE(e) {
  const t = JSON.stringify(e);
  if (sessionStorage.setItem(Gs, t), sessionStorage.getItem(Gs) !== t) throw new Error("could not save the view");
}
function NE() {
  const e = `${Gs}.probe`;
  try {
    sessionStorage.setItem(e, "1");
    const t = sessionStorage.getItem(e) === "1";
    return sessionStorage.removeItem(e), t;
  } catch {
    return !1;
  }
}
function Bv() {
  try {
    sessionStorage.removeItem(Gs);
  } catch {
  }
}
async function PE() {
  try {
    const e = sessionStorage.getItem(Gs);
    if (!e) return null;
    const t = JSON.parse(e);
    if (!t.identity || !Array.isArray(t.tabs) || !Array.isArray(t.runs)) return null;
    const [n, o] = await Promise.all([Nh(), yi()]);
    if (!Dv(t.identity, n, o)) return null;
    for (const s of t.tabs)
      if (!Array.isArray(s.selection) || !s.selection.every((a) => typeof a == "string") || typeof s.layerQuery != "string" || !["history", "properties", "activity", "layers"].includes(s.activeDock) || s.pageCanvases !== void 0 && !(Array.isArray(s.pageCanvases) && s.pageCanvases.every(Array.isArray)) || s.pan && (!Number.isFinite(s.pan.x) || !Number.isFinite(s.pan.y)) || s.zoom !== null && !Number.isFinite(s.zoom) || s.template && (!Array.isArray(s.template.batch) || !Array.isArray(s.template.values) || !s.template.values.every((a) => Array.isArray(a) && a.every((i) => typeof i == "string")))) return null;
    let r = !1;
    for (const s of t.tabs) {
      s.canvas && !Sp(s.canvas) && (delete s.canvas, r = !0);
      const a = s.pageCanvases?.filter(([, i]) => Sp(i));
      a && a.length !== s.pageCanvases.length && (s.pageCanvases = a, r = !0);
    }
    return { view: t, rolledBack: n.studio?.restart?.rolledBack ?? !1, canvasDropped: r };
  } catch {
    return null;
  }
}
function TE(e, t) {
  const n = new Set(t), o = e.filter((a) => !n.has(a)), r = e.findIndex((a) => n.has(a)), s = r < 0 ? o.length : e.slice(0, r).filter((a) => !n.has(a)).length;
  return [...o.slice(0, s), ...t, ...o.slice(s)];
}
const Xr = 64;
class ME {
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
    if (this.entries.length >= Xr) throw new RangeError(`at most ${Xr} tabs`);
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
function Mu(e) {
  const t = { projects: [], active: null };
  if (!e || typeof e != "object" || Array.isArray(e)) return t;
  const n = e.projects;
  if (!Array.isArray(n)) return t;
  const o = [];
  for (const s of n)
    if (!(typeof s != "string" || s.length === 0 || o.includes(s)) && (o.push(s), o.length === Xr))
      break;
  const r = e.active;
  return {
    projects: o,
    active: typeof r == "string" && o.includes(r) ? r : o[0] ?? null
  };
}
function IE(e, t) {
  const n = t.trim().toLocaleLowerCase();
  return e.filter((o) => !n || o.toLocaleLowerCase().includes(n));
}
function RE(e, t, n = Xr) {
  if (e.length === 0) return { kind: "empty" };
  const o = e.filter((r) => !t.includes(r));
  return t.length + o.length > n ? { kind: "tooMany", count: e.length, max: n } : { kind: "open", pages: [...e], toOpen: o, order: TE(t, e) };
}
const xc = {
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
function AE({ host: e, controller: t, boundary: n }) {
  const [o, r] = v.useState({
    projects: [],
    query: "",
    currentProject: null,
    unreadable: []
  }), [s, a] = v.useState(""), i = v.useRef(""), [c, d] = v.useState(f("projects.searchPlaceholder")), [u, p] = v.useState(!1), [h, m] = v.useState(-1), [g, b] = v.useState(t.pageSets), w = Ae(), x = v.useRef(null), C = v.useRef(!1), S = v.useRef(void 0), k = v.useRef(o);
  k.current = o, v.useEffect(() => (t.setProjects = (I) => {
    if (k.current = I, r(I), m(-1), !I.query) {
      const N = I.currentProject ? I.projects.find((P) => P.id === I.currentProject) : void 0;
      d(N?.name ?? N?.id ?? (I.projects.length ? f("projects.searchPlaceholder") : f("projects.none")));
    }
  }, t.setCurrentProject = (I) => {
    const N = k.current, P = { ...N, currentProject: I };
    k.current = P, r(P);
    const D = I ? N.projects.find((V) => V.id === I) : void 0;
    d(D?.name ?? D?.id ?? (N.projects.length ? f("projects.searchPlaceholder") : f("projects.none")));
  }, t.setPageSets = (I) => b(I), b(t.pageSets), t.focus = () => x.current?.focus(), t.setOpen = (I) => {
    p((N) => {
      const P = I ?? !N;
      return P && !N && (C.current = !0), P;
    }), I === !1 && m(-1);
  }, () => {
    window.clearTimeout(S.current), t.setProjects = () => {
    }, t.setCurrentProject = () => {
    }, t.setPageSets = () => {
    }, t.focus = () => {
    }, t.setOpen = () => {
    };
  }), [t]), v.useEffect(() => {
    e.openChanged?.(u), u && C.current && x.current?.focus(), C.current = !1;
  }, [u]), v.useEffect(() => {
    if (s) return;
    const I = o.currentProject ? o.projects.find((N) => N.id === o.currentProject) : void 0;
    d(I?.name ?? I?.id ?? (o.projects.length ? f("projects.searchPlaceholder") : f("projects.none")));
  }, [w]), v.useEffect(() => {
    const I = (N) => {
      (!(N.target instanceof Node) || !n.contains(N.target)) && (p(!1), m(-1));
    };
    return document.addEventListener("pointerdown", I), () => document.removeEventListener("pointerdown", I);
  }, [n]);
  function E(I) {
    p(I), I || m(-1);
  }
  function A(I) {
    const N = { ...k.current, currentProject: I.id };
    k.current = N, r(N), d(I.name ?? I.id), i.current = "", a(""), x.current && (x.current.value = ""), x.current?.blur(), E(!1), e.openProject(I.id);
  }
  function O(I) {
    i.current = I, a(I), window.clearTimeout(S.current), S.current = window.setTimeout(() => e.search(I.trim()), 150);
  }
  function T(I) {
    i.current = "", a(""), x.current && (x.current.value = ""), x.current?.blur(), E(!1), e.openPageSet(I);
  }
  const L = IE(g, s), M = o.projects.length + L.length, H = (I) => I < o.projects.length ? `project-option-${I}` : `page-set-option-${I - o.projects.length}`;
  function z(I) {
    if (u || E(!0), M === 0) return;
    const N = I > 0 ? 0 : M - 1, P = h < 0 ? N : Math.max(0, Math.min(M - 1, h + I));
    m(P), window.requestAnimationFrame(() => {
      document.getElementById(H(P))?.scrollIntoView({ block: "nearest" });
    });
  }
  const _ = s.trim().toLocaleLowerCase(), $ = o.unreadable.filter((I) => !_ || I.id.toLocaleLowerCase().includes(_)), q = o.projects.length === 0 && L.length === 0 && $.length === 0 ? o.query ? f("projects.noMatching") : f("projects.none") : "", F = u && h >= 0 && h < M ? H(h) : void 0;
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
        "aria-label": f("projects.searchPlaceholder"),
        "aria-controls": "project-options",
        "aria-expanded": u,
        "aria-autocomplete": "list",
        "aria-activedescendant": F,
        role: "combobox",
        onChange: (I) => O(I.currentTarget.value),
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
          const N = x.current?.value ?? i.current;
          N !== i.current && (i.current = N, a(N));
          const P = h >= o.projects.length ? L[h - o.projects.length] : void 0;
          if (P) {
            I.preventDefault(), T(P);
            return;
          }
          const D = o.projects[h], V = N.trim().toLocaleLowerCase(), B = o.projects.find(
            (X) => X.id.toLocaleLowerCase() === V || (X.name ?? X.id).toLocaleLowerCase() === V
          ) ?? D;
          B && (I.preventDefault(), A(B));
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
            ne,
            {
              id: `project-option-${N}`,
              className: `project-option${N === h ? " active" : ""}`,
              styles: xc,
              type: "button",
              variant: "subtle",
              title: I.name ?? I.id,
              "data-project-id": I.id,
              role: "option",
              "aria-selected": I.id === o.currentProject,
              onClick: () => A(I),
              children: [
                /* @__PURE__ */ l.jsx("strong", { children: I.name ?? I.id }),
                /* @__PURE__ */ l.jsx(
                  "span",
                  {
                    className: "project-option-count",
                    "data-i18n-count": "projects.layerCount",
                    "data-count": String(I.layers),
                    children: Ge("projects.layerCount", I.layers)
                  }
                )
              ]
            },
            I.id
          )),
          u && $.map((I) => /* @__PURE__ */ l.jsxs(
            ne,
            {
              className: "project-option project-option-unreadable",
              styles: xc,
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
          u && L.length > 0 ? /* @__PURE__ */ l.jsx("p", { className: "project-options-heading", role: "presentation", children: f("pageSets.heading") }) : null,
          u && L.map((I, N) => /* @__PURE__ */ l.jsxs(
            ne,
            {
              id: `page-set-option-${N}`,
              className: `project-option page-set-option${o.projects.length + N === h ? " active" : ""}`,
              styles: xc,
              type: "button",
              variant: "subtle",
              title: f("pageSets.openLabel", { set: I }),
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
function LE(e, t) {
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
      AE,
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
function $E(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function jp(e) {
  return e.kind ?? "text";
}
const DE = 384;
function OE({ host: e, projectController: t }) {
  const [n, o] = v.useState([]), [r, s] = v.useState(() => /* @__PURE__ */ new Map()), [a, i] = v.useState([]), [c, d] = v.useState(""), [u, p] = v.useState([]), [h, m] = v.useState(!1), [g, b] = v.useState(!1);
  Ae();
  const [w, x] = v.useState(null), C = v.useRef([]), S = v.useRef(h);
  S.current = h;
  const k = v.useRef(null), E = v.useRef(null), A = v.useRef(null);
  function O() {
    for (const N of C.current) URL.revokeObjectURL(N);
    C.current = [];
  }
  function T() {
    const N = {};
    for (const P of n) {
      const D = r.get(P.name);
      D && (N[P.name] = D);
    }
    return N;
  }
  function L(N, P) {
    s((D) => new Map(D).set(N, P));
  }
  async function M(N, P) {
    O(), p([]);
    const D = P.previews;
    if (D && D.length === P.variants.length) {
      p(P.variants.map((R, B) => ({ variant: R, url: D[B] ?? "" })));
      return;
    }
    const V = await Promise.all(P.variants.map(async (R) => {
      const B = URL.createObjectURL(await wi(bi(N, R.name), R));
      return C.current.push(B), { variant: R, url: B };
    }));
    p(V);
  }
  async function H(N) {
    await e.guard(f("templates.downloadButton"), async (P) => {
      const D = URL.createObjectURL(await wi(bi(P, N.name), N)), V = document.createElement("a");
      V.href = D, V.download = `${N.name}.png`, V.click(), setTimeout(() => URL.revokeObjectURL(D), 1e3);
    });
  }
  async function z(N, P) {
    await e.guard(N, async (D) => {
      const V = await gw(D, P, 1, DE);
      await M(D, V), e.say(Ge("templates.renderedCount", V.variants.length, {
        what: N,
        version: ge(V.templateVersion)
      }));
    });
  }
  async function _(N = null) {
    const P = e.project();
    if (s(/* @__PURE__ */ new Map()), i([]), d(""), O(), p([]), !P) {
      o([]), S.current = !1, m(!1);
      return;
    }
    const D = await mw(P), V = D.isTemplate ? D.slots : [];
    o(V), S.current = V.length > 0, m(V.length > 0);
    const R = /* @__PURE__ */ new Map();
    for (const B of V)
      jp(B) === "color" && R.set(B.name, "#000000");
    if (N) {
      for (const [B, X] of N.values)
        V.some((Q) => Q.name === B) && R.set(B, X);
      i([...N.batch]), d(N.variantName);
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
    t.current = null, O();
  }, [t]);
  function $(N) {
    return N === null || N === e.project() ? !0 : (e.say(f("status.editNotSent"), "error"), !1);
  }
  async function q(N) {
    const P = N.currentTarget.files?.[0];
    N.currentTarget.value = "";
    const D = E.current;
    E.current = null, !(!P || !$(D)) && await e.guard(f("templates.loadValues"), async (V) => {
      if (P.name.toLowerCase().endsWith(".csv")) {
        const X = await vw(V, await P.text());
        i(X), e.say(Ge("templates.loadedVariants", X.length, { file: P.name }));
        return;
      }
      const R = JSON.parse(await P.text());
      if (!Array.isArray(R)) throw new Error(f("templates.expectedArray"));
      const B = [];
      for (const X of R) {
        const Q = X;
        if (typeof Q.name != "string") throw new Error(f("templates.missingName"));
        const re = {};
        for (const [ce, fe] of Object.entries(Q.values ?? {})) re[ce] = String(fe);
        B.push({ name: Q.name, values: re });
      }
      i(B), e.say(Ge("templates.loadedVariants", B.length, { file: P.name }));
    });
  }
  async function F(N) {
    const P = N.currentTarget.files?.[0];
    N.currentTarget.value = "";
    const D = w;
    x(null);
    const V = E.current;
    E.current = null, !(!P || !D || !$(V)) && await e.guard(f("templates.importImage"), async (R) => {
      const B = await Rd(R, null, P);
      L(D, B.asset.id), await e.refresh(), s((X) => new Map(X)), e.say(f("templates.importedImage", { file: P.name, slot: D }));
    });
  }
  const I = e.document()?.assets ?? [];
  return /* @__PURE__ */ l.jsxs(pe, { component: "section", id: "templates", className: g ? "templates open" : "templates", hidden: !h, gap: "md", "aria-label": f("templates.drawerLabel"), children: [
    /* @__PURE__ */ l.jsxs(Se, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: f("templates.workspace") }),
        /* @__PURE__ */ l.jsx(J, { component: "h2", fw: 700, children: f("templates.buildVariants") })
      ] }),
      /* @__PURE__ */ l.jsx(ne, { id: "templates-close", type: "button", variant: "subtle", title: f("templates.close"), "aria-label": f("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 18rem), 1fr))", gap: "var(--mantine-spacing-md)" }, children: [
      /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
        /* @__PURE__ */ l.jsx(J, { component: "h3", fw: 600, children: f("templates.fillSlots") }),
        /* @__PURE__ */ l.jsx(pe, { id: "slot-form", gap: "sm", children: n.map((N) => {
          const P = jp(N), D = r.get(N.name) ?? (P === "color" ? "#000000" : "");
          return /* @__PURE__ */ l.jsxs(pe, { gap: 4, "data-slot": N.name, children: [
            P === "image" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
              /* @__PURE__ */ l.jsx(Or, { label: `${N.name}${N.required ? " *" : ""}`, title: N.description ?? void 0, "data-slot": N.name, value: r.get(N.name) ?? "", onChange: (V) => L(N.name, V ?? ""), data: [{ value: "", label: f(I.length ? "templates.leaveAsIs" : "templates.noImages") }, ...I.map((V) => ({ value: V.id, label: V.path }))] }),
              /* @__PURE__ */ l.jsx(ne, { type: "button", size: "xs", variant: "default", onClick: () => {
                x(N.name), E.current = e.project(), k.current?.click();
              }, children: f("templates.importButton") })
            ] }) : P === "color" ? /* @__PURE__ */ l.jsx(Qe, { type: "color", label: `${N.name}${N.required ? " *" : ""}`, title: N.description ?? void 0, "data-slot": N.name, value: D, onChange: (V) => L(N.name, V.currentTarget.value) }) : /* @__PURE__ */ l.jsx(Qe, { label: `${N.name}${N.required ? " *" : ""}`, title: N.description ?? void 0, "data-slot": N.name, value: D, onChange: (V) => L(N.name, V.currentTarget.value) }),
            N.description && /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: N.description })
          ] }, N.name);
        }) }),
        /* @__PURE__ */ l.jsx("input", { ref: k, id: "slot-image-file", type: "file", accept: "image/*,.svg", hidden: !0, onChange: (N) => {
          F(N);
        } }),
        /* @__PURE__ */ l.jsxs(Se, { align: "end", wrap: "wrap", children: [
          /* @__PURE__ */ l.jsx(ne, { id: "preview-variant", type: "button", onClick: () => {
            z(f("templates.preview"), [{ name: "preview", values: T() }]);
          }, children: f("templates.preview") }),
          /* @__PURE__ */ l.jsx(Qe, { id: "variant-name", label: f("templates.variantName"), value: c, onChange: (N) => d(N.currentTarget.value) }),
          /* @__PURE__ */ l.jsx(ne, { id: "add-variant", type: "button", variant: "default", onClick: () => {
            const N = c.trim();
            if (!N) {
              e.say(f("templates.variantNameRequired"), "error");
              return;
            }
            i((P) => [...P, { name: N, values: T() }]), d(""), e.say(f("templates.addedToBatch", { name: N }));
          }, children: f("templates.addToBatch") })
        ] })
      ] }),
      /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
        /* @__PURE__ */ l.jsx(J, { component: "h3", fw: 600, children: f("templates.batch") }),
        /* @__PURE__ */ l.jsx(pe, { component: "ol", id: "variant-rows", gap: "xs", m: 0, p: 0, children: a.map((N, P) => /* @__PURE__ */ l.jsx(en, { component: "li", withBorder: !0, p: "xs", children: /* @__PURE__ */ l.jsxs(Se, { justify: "space-between", align: "flex-start", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsxs(pe, { gap: 2, style: { minWidth: 0 }, children: [
            /* @__PURE__ */ l.jsx(J, { fw: 600, children: N.name }),
            /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: Object.entries(N.values).map(([D, V]) => `${D}=${V}`).join("  ") })
          ] }),
          /* @__PURE__ */ l.jsx(ne, { type: "button", size: "xs", variant: "subtle", onClick: () => i((D) => D.filter((V, R) => R !== P)), children: f("templates.removeButton") })
        ] }) }, `${P}-${N.name}`)) }),
        /* @__PURE__ */ l.jsx("input", { ref: A, id: "values-file", type: "file", accept: "application/json,.json,text/csv,.csv", hidden: !0, onChange: (N) => {
          q(N);
        } }),
        /* @__PURE__ */ l.jsxs(Se, { wrap: "wrap", children: [
          /* @__PURE__ */ l.jsx(ne, { id: "load-values", type: "button", variant: "default", onClick: () => {
            E.current = e.project(), A.current?.click();
          }, children: f("templates.loadJson") }),
          /* @__PURE__ */ l.jsx(ne, { id: "render-batch", type: "button", disabled: !a.length, onClick: () => {
            z(f("templates.renderBatch"), a);
          }, children: a.length ? Ge("templates.renderVariants", a.length) : f("templates.renderBatch") }),
          /* @__PURE__ */ l.jsx(ne, { id: "clear-batch", type: "button", variant: "default", disabled: !a.length, onClick: () => i([]), children: f("templates.clear") })
        ] })
      ] }),
      /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
        /* @__PURE__ */ l.jsx(J, { component: "h3", fw: 600, children: f("templates.renderedVariants") }),
        /* @__PURE__ */ l.jsx("div", { id: "gallery", style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(12rem, 1fr))", gap: "var(--mantine-spacing-sm)" }, children: u.map(({ variant: N, url: P }) => /* @__PURE__ */ l.jsxs(en, { component: "figure", withBorder: !0, p: "sm", m: 0, children: [
          /* @__PURE__ */ l.jsx("img", { src: P, alt: f("templates.variantAlt", { name: N.name }), decoding: "async", style: { display: "block", width: "100%", height: "auto" } }),
          /* @__PURE__ */ l.jsxs(pe, { component: "figcaption", gap: 4, mt: "sm", children: [
            /* @__PURE__ */ l.jsx(J, { component: "strong", children: N.name }),
            /* @__PURE__ */ l.jsx(J, { size: "xs", children: f("templates.bytesSize", { width: ge(N.width), height: ge(N.height), bytes: ge(N.bytes) }) }),
            /* @__PURE__ */ l.jsx(J, { component: "code", size: "xs", title: N.hash, children: N.hash.replace(/^sha256:/, "").slice(0, 12) }),
            /* @__PURE__ */ l.jsx(ne, { type: "button", variant: "default", size: "xs", onClick: () => {
              H(N);
            }, children: f("templates.downloadButton") })
          ] })
        ] }, `${N.name}-${N.hash}`)) })
      ] })
    ] })
  ] });
}
function zE(e) {
  const t = $E("templates-mantine-mount"), n = { current: null };
  return He("templates", t, /* @__PURE__ */ l.jsx(OE, { host: e, projectController: n })), {
    projectChanged: async (o) => {
      await n.current?.projectChanged(o);
    },
    draft: () => n.current?.draft() ?? { values: /* @__PURE__ */ new Map(), batch: [], variantName: "" },
    setOpen: (o) => n.current?.setOpen(o),
    isVisible: () => n.current?.isVisible() ?? !1
  };
}
function kp(e, t) {
  return !!(e?.group && t?.group && e.group.set === t.group.set);
}
const Sc = "application/x-assemblash-tab";
function FE({ images: e, id: t, revision: n }) {
  const o = v.useRef(null);
  return v.useEffect(() => {
    if (n !== null && o.current)
      return e.watch(o.current, t, `${yw(t)}?view=tab`);
  }, [e, t, n]), /* @__PURE__ */ l.jsx("span", { className: "project-tab-thumb", "aria-hidden": "true", children: /* @__PURE__ */ l.jsx("img", { ref: o, alt: "", "data-tab-thumbnail": t, draggable: !1 }) });
}
function _E({ host: e, bind: t }) {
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
  const d = n.some((g) => g.active), u = (g) => {
    const b = n[(g + n.length) % n.length];
    b && i.current?.querySelector(`[data-tab-id="${CSS.escape(b.id)}"]`)?.focus();
  }, p = (g, b, w) => {
    const x = g.key === "ArrowLeft" ? -1 : g.key === "ArrowRight" ? 1 : 0;
    if ((x !== 0 || ["Home", "End", "Delete"].includes(g.key)) && g.stopPropagation(), x !== 0 && g.altKey && g.shiftKey) {
      g.preventDefault(), a.current = w.id, e.move(w.id, b + x);
      return;
    }
    x !== 0 ? (g.preventDefault(), u(b + x)) : g.key === "Home" || g.key === "End" ? (g.preventDefault(), u(g.key === "Home" ? 0 : n.length - 1)) : g.key === "Delete" && (g.preventDefault(), e.close(w.id));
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
      "aria-label": f("tabs.label"),
      title: f("tabs.reorderHint"),
      onDragLeave: (g) => {
        g.currentTarget.contains(g.relatedTarget) || s(null);
      },
      children: n.map((g, b) => {
        const w = g.group, x = !!w && !kp(n[b - 1], g), C = !!w && !kp(g, n[b + 1]), S = w ? f("tabs.page", { page: w.page, count: w.count, set: w.set }) : "", k = [g.name, S, g.changed ? f("tabs.changed") : ""].filter(Boolean).join(" — ");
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
            onDragStart: (E) => {
              E.dataTransfer.setData(Sc, g.id), E.dataTransfer.effectAllowed = "move";
            },
            onDragOver: (E) => {
              E.dataTransfer.types.includes(Sc) && (E.preventDefault(), E.dataTransfer.dropEffect = "move", s(m(E, b)));
            },
            onDrop: (E) => {
              const A = E.dataTransfer.getData(Sc);
              if (s(null), !A) return;
              E.preventDefault();
              const O = n.findIndex((L) => L.id === A);
              let T = m(E, b);
              O >= 0 && O < T && (T -= 1), e.move(A, T);
            },
            onDragEnd: () => s(null),
            children: [
              x && w ? /* @__PURE__ */ l.jsxs("span", { className: "project-tab-group-label", "data-group-label": w.set, title: f("tabs.groupLabel", { set: w.set }), children: [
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
                  onAuxClick: (E) => h(E, g.id),
                  onMouseDown: (E) => {
                    E.button === 1 && E.preventDefault();
                  },
                  onKeyDown: (E) => p(E, b, g),
                  children: [
                    w && /* @__PURE__ */ l.jsx("span", { className: "project-tab-page", "data-tab-page": w.page, "aria-hidden": "true", children: w.page }),
                    /* @__PURE__ */ l.jsx(FE, { id: g.id, revision: g.revision, images: e.images }),
                    /* @__PURE__ */ l.jsx("span", { className: "project-tab-name", children: g.name }),
                    S ? /* @__PURE__ */ l.jsx("span", { className: "sr-only", children: `, ${S}` }) : null,
                    g.changed ? /* @__PURE__ */ l.jsx("span", { className: "project-tab-marker", "data-tab-marker": g.id, role: "img", "aria-label": f("tabs.changed") }) : null
                  ]
                }
              ),
              /* @__PURE__ */ l.jsx(
                cl,
                {
                  size: "sm",
                  className: "project-tab-close",
                  "data-tab-close": g.id,
                  tabIndex: -1,
                  "aria-label": f("tabs.close", { name: g.name }),
                  title: f("tabs.close", { name: g.name }),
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
function BE(e, t) {
  let n = [], o = null;
  const r = (s) => {
    o = s, s(n);
  };
  return He("project-tabs", t, /* @__PURE__ */ l.jsx(_E, { host: e, bind: r })), {
    setTabs(s) {
      n = s, o?.(s);
    }
  };
}
const VE = 3;
class HE {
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
    if (!r.moved && Math.hypot(t - this.start.x, n - this.start.y) <= VE) return;
    const s = this.stage.page(r.axis);
    if (!s) return this.cancel();
    r.moved = !0, r.pointer = { x: t, y: n }, r.position = this.stage.overRuler(r.axis, t, n) ? null : bw(r.axis === "vertical" ? t : n, s.from, s.scale, s.size), o && (this.saidRemoval = r.position === null, this.stage.draw(r));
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
let Vv = null;
const Zc = /* @__PURE__ */ new Set();
function Cp(e) {
  Vv = e;
  for (const t of Zc) t();
}
function qE(e) {
  return Zc.add(e), () => {
    Zc.delete(e);
  };
}
function Hv(e) {
  switch (e.fault) {
    case "duplicate":
      return f("guides.duplicate");
    case "outside":
      return f("guides.outside", { size: ge(e.size) });
    case "tooMany":
      return f("guides.tooMany", { limit: ge(ww) });
    case "gone":
      return f("guides.gone");
    case "unreadable":
      return f("guides.unreadable");
  }
}
const jc = (e) => f(e === "vertical" ? "guides.vertical" : "guides.horizontal");
function UE({ guide: e, outside: t, name: n, edit: o, refused: r, after: s }) {
  const a = Yx(e.position), [i, c] = v.useState(a), [d, u] = v.useState(null), p = v.useRef(!1), h = (g, b) => {
    if (p.current) return;
    if (g === a) return u(null);
    const w = Qh(g);
    if (w === e.position)
      return c(a), u(null);
    const x = w === null ? f("guides.notANumber") : o({ kind: "move", guide: e, position: w });
    if (x || w === null) {
      if (b) return u(x);
      c(a), u(null), x && r(x);
      return;
    }
    p.current = !0, b && s({ ...e, position: w });
  }, m = f("guides.position", { axis: jc(e.axis) });
  return /* @__PURE__ */ l.jsxs(Se, { gap: "xs", wrap: "nowrap", align: "flex-start", className: "guide-row", "data-guide": n, "data-axis": e.axis, children: [
    /* @__PURE__ */ l.jsx(J, { component: "span", size: "xs", className: "guide-axis", children: jc(e.axis) }),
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
        description: t ? f("guides.outsidePage") : void 0,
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
      bn,
      {
        type: "button",
        size: 30,
        variant: "subtle",
        color: "gray",
        className: "guide-remove",
        title: f("guides.remove"),
        "aria-label": f("guides.removeOne", { axis: jc(e.axis), position: ge(e.position) }),
        onClick: () => {
          p.current = !0;
          const g = o({ kind: "remove", guide: e });
          g ? (p.current = !1, u(g)) : s(null);
        },
        children: /* @__PURE__ */ l.jsx("i", { className: "ph ph-trash", "aria-hidden": "true" })
      }
    )
  ] });
}
function WE({ edit: e }) {
  const [t, n] = v.useState("vertical"), [o, r] = v.useState(""), [s, a] = v.useState(null);
  return /* @__PURE__ */ l.jsxs("form", { className: "guide-add", onSubmit: (i) => {
    i.preventDefault();
    const c = Qh(o), d = c === null ? f("guides.notANumber") : e({ kind: "add", axis: t, position: c });
    a(d), d || r("");
  }, children: [
    /* @__PURE__ */ l.jsx(
      Mo,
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
      Qe,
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
    /* @__PURE__ */ l.jsx(ne, { id: "guide-add", type: "submit", size: "xs", variant: "default", fullWidth: !0, children: f("guides.add") })
  ] });
}
function KE({ edit: e, refused: t }) {
  Ae();
  const n = v.useSyncExternalStore(qE, () => Vv), { rulers: o } = v.useSyncExternalStore(Ph, ir), r = v.useRef(null), s = v.useRef(null);
  if (v.useEffect(() => {
    const p = s.current;
    if (!p || !r.current) return;
    s.current = null;
    const h = [...r.current.querySelectorAll(".guide-row")];
    (("row" in p ? h.find((b) => b.dataset.guide === p.row) : h[Math.min(p.index, h.length - 1)])?.querySelector("row" in p ? "input" : ".guide-remove") ?? r.current.querySelector("#guide-new-position"))?.focus();
  }), !n) return null;
  const { canvas: a } = n, i = Ad(a), c = /* @__PURE__ */ new Map(), d = [...i].sort((p, h) => p.axis === h.axis ? p.position - h.position : p.axis === "vertical" ? -1 : 1).map((p) => {
    const h = `${p.axis}:${p.position}`, m = c.get(h) ?? 0;
    return c.set(h, m + 1), { guide: p, name: `${h}:${m}` };
  }), u = xw(a);
  return /* @__PURE__ */ l.jsxs(pe, { ref: r, gap: "xs", id: "guides-panel", children: [
    /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: f("guides.hint") }),
    !o && /* @__PURE__ */ l.jsx(
      ne,
      {
        id: "guides-show-rulers",
        type: "button",
        size: "xs",
        variant: "subtle",
        leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-ruler", "aria-hidden": "true" }),
        onClick: () => rl("rulers"),
        children: f("view.rulers")
      }
    ),
    u ? /* @__PURE__ */ l.jsx(J, { size: "xs", role: "status", children: f("guides.unreadable") }) : /* @__PURE__ */ l.jsx(WE, { edit: e }, Eo()),
    d.length > 0 && /* @__PURE__ */ l.jsx("div", { role: "group", "aria-label": f("guides.section"), className: "guide-list", children: d.map(({ guide: p, name: h }, m) => /* @__PURE__ */ l.jsx(
      UE,
      {
        name: h,
        guide: p,
        outside: !Ld(a, p),
        edit: e,
        refused: t,
        after: (g) => {
          s.current = g ? { row: `${g.axis}:${g.position}:0` } : { index: m };
        }
      },
      `${Eo()}:${h}`
    )) }),
    (d.length > 0 || u) && /* @__PURE__ */ l.jsx(
      ne,
      {
        id: "guides-clear",
        type: "button",
        size: "xs",
        variant: "subtle",
        onClick: () => {
          e({ kind: "clear", guides: i }), s.current = { index: 0 };
        },
        children: f("guides.clear")
      }
    )
  ] }, n.page);
}
function GE(e, t, n) {
  return He("guide-panel", e, /* @__PURE__ */ l.jsx(KE, { edit: t, refused: n }));
}
const Ep = 6, YE = 3, In = 1e-6, Ls = { guide: 0, margin: 1, page: 2, layer: 3 };
function qv(e, t, n, o, r) {
  for (const s of e) {
    if (s.visible === !1 || t.has(s.id)) continue;
    const { transform: a } = s, i = a.rotation ?? 0;
    r.push(Eu({ x: a.x + n, y: a.y + o, width: a.width, height: a.height, rotation: i })), s.type === "group" && i === 0 && !a.flipHorizontal && !a.flipVertical && qv(s.children ?? [], t, n + a.x, o + a.y, r);
  }
  return r;
}
function Np(e) {
  const t = [];
  for (const n of e.filter(({ at: o }) => Number.isFinite(o)).sort((o, r) => o.at - r.at || o.rank - r.rank)) {
    const o = t[t.length - 1];
    !o || n.at - o.at > In ? t.push(n) : n.rank < o.rank && (t[t.length - 1] = n);
  }
  return t;
}
function Pp(e, t) {
  const n = t.map(({ start: a }) => a), o = t.map(({ start: a, size: i }) => a + i), r = (a) => ({ at: a, rank: Ls.layer }), s = (a) => a.filter(Number.isFinite).sort((i, c) => i - c);
  return {
    edges: Np([...e, ...n.map(r), ...o.map(r)]),
    centres: Np([...e, ...t.map(({ start: a, size: i }) => r(a + i / 2))]),
    starts: s(n),
    ends: s(o)
  };
}
function Uv({ canvas: e, layers: t, moving: n, guides: o, margins: r, view: s }) {
  const { width: a, height: i } = e, c = (x) => [0, x / 2, x].map((C) => ({ at: C, rank: Ls.page })), d = c(a), u = c(i);
  if (o)
    for (const x of Ad(e))
      Ld(e, x) && (x.axis === "vertical" ? d : u).push({ at: x.position, rank: Ls.guide });
  const p = r ? Sw(e) : null;
  if (p) {
    for (const x of [p.left, a - p.right]) d.push({ at: x, rank: Ls.margin });
    for (const x of [p.top, i - p.bottom]) u.push({ at: x, rank: Ls.margin });
  }
  const h = Math.max(0, s?.x ?? 0), m = Math.min(a, s ? s.x + s.width : a), g = Math.max(0, s?.y ?? 0), b = Math.min(i, s ? s.y + s.height : i), w = qv(t, n, 0, 0, []).filter((x) => !s || x.x < m && x.x + x.width > h && x.y < b && x.y + x.height > g);
  return {
    x: Pp(d, w.map((x) => ({ start: x.x, size: x.width }))),
    y: Pp(u, w.map((x) => ({ start: x.y, size: x.height })))
  };
}
function Li(e, t, n) {
  let o = 0, r = e.length;
  for (; o < r; ) {
    const s = o + r >> 1;
    n(e[s]) < t ? o = s + 1 : r = s;
  }
  return o;
}
const Tp = (e) => e;
function Wv(e, t) {
  let n = null;
  for (const [o, { value: r, lines: s }] of e.entries()) {
    const a = Li(s, r, (i) => i.at);
    for (const i of [s[a - 1], s[a]]) {
      if (!i) continue;
      const c = Math.abs(i.at - r);
      c > t || (!n || c < n.distance - In || c <= n.distance + In && i.rank < n.rank) && (n = { edge: o, at: i.at, distance: c, rank: i.rank });
    }
  }
  return n;
}
function Qc(e, t) {
  const n = e[Li(e, t - In, (o) => o.at)];
  return n && n.at <= t + In ? n.at : void 0;
}
function XE(e, { axis: t, at: n }) {
  const { edges: o, centres: r } = t === "vertical" ? e.x : e.y;
  return Qc(o, n) !== void 0 || Qc(r, n) !== void 0;
}
function Mp(e, t, n, o, r) {
  const s = [0, t / 2, t], a = [o.edges, o.centres, o.edges], i = Wv(s.map((p, h) => ({ value: e + p + n, lines: a[h] })), r);
  if (i) {
    const p = i.at - (e + s[i.edge]), h = s.flatMap((m, g) => Qc(a[g], e + m + p) ?? []);
    return { delta: p, at: [...new Set(h)] };
  }
  const c = e + n, d = o.ends[Li(o.ends, c + r + In, Tp) - 1], u = o.starts[Li(o.starts, c + t - r - In, Tp)];
  if (d !== void 0 && u !== void 0 && u - d >= t) {
    const p = d + (u - d - t) / 2;
    if (Math.abs(p - c) <= r) return { delta: p - e, at: [d, u] };
  }
  return { delta: Math.round(n) + 0, at: [] };
}
const ed = (e, t) => [
  ...e.map((n) => ({ axis: "vertical", at: n })),
  ...t.map((n) => ({ axis: "horizontal", at: n }))
];
function JE(e, t, n, o, r) {
  if (!o) return { dx: Math.round(t) + 0, dy: Math.round(n) + 0, marks: [] };
  const s = Mp(e.x, e.width, t, o.x, r), a = Mp(e.y, e.height, n, o.y, r);
  return { dx: s.delta, dy: a.delta, marks: ed(s.at, a.at) };
}
function ZE(e, t, n, o, { ratio: r, centre: s }, a, i) {
  const c = (h, m, g, b, w) => {
    if (g === 0 || m <= 0) return null;
    const x = g > 0 ? h + m : h, C = g > 0 ? h : h + m, S = Wv((s ? [x + b, C - b] : [x + b]).map((A) => ({ value: A, lines: w.edges })), i);
    if (!S) return null;
    const k = S.edge === 0 ? S.at - x : C - S.at, E = 1 + g * k * (s ? 2 : 1) / m;
    return E * m < Math.min(1, m) ? null : { delta: k, at: S.at, distance: S.distance, factor: E };
  }, d = { x: t.includes("e") ? 1 : t.includes("w") ? -1 : 0, y: t.includes("s") ? 1 : t.includes("n") ? -1 : 0 };
  if (r && d.x && d.y && e.width > 0 && e.height > 0) {
    const h = s ? 2 : 1, m = 1 + d.x * n * h / e.width, g = 1 + d.y * o * h / e.height, b = Math.abs(m - 1) >= Math.abs(g - 1) ? m : g, w = (k, E, A) => k * (A - 1) * E / h, x = c(e.x, e.width, d.x, w(d.x, e.width, b), a.x), C = c(e.y, e.height, d.y, w(d.y, e.height, b), a.y), S = x && (!C || x.distance <= C.distance + In) ? x : C;
    return S ? {
      dx: w(d.x, e.width, S.factor),
      dy: w(d.y, e.height, S.factor),
      marks: ed(S === x ? [S.at] : [], S === x ? [] : [S.at])
    } : { dx: n, dy: o, marks: [] };
  }
  const u = c(e.x, e.width, d.x, n, a.x), p = c(e.y, e.height, d.y, o, a.y);
  return { dx: u?.delta ?? n, dy: p?.delta ?? o, marks: ed(u ? [u.at] : [], p ? [p.at] : []) };
}
function QE(e, t) {
  return t.filter(({ axis: n, at: o }) => {
    const [r, s] = n === "vertical" ? [e.x, e.width] : [e.y, e.height];
    return Math.abs(r - o) <= In || Math.abs(r + s - o) <= In;
  });
}
const td = (e) => e.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase();
function e1(e) {
  return e.map((t) => ({
    item: t,
    text: td(t.label),
    extra: td(`${t.group} ${t.keywords ?? ""}`)
  }));
}
function Ip(e, t) {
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
function t1(e, t, n = 60) {
  const o = td(t.trim()).split(/\s+/).filter(Boolean);
  if (!o.length) return e.slice(0, n).map((s) => s.item);
  const r = [];
  for (const { item: s, text: a, extra: i } of e) {
    let c = 0;
    for (const d of o)
      if (c += Math.min(Ip(a, d), 4 + Ip(i, d)), !Number.isFinite(c)) break;
    Number.isFinite(c) && r.push({ item: s, rank: c });
  }
  return r.sort((s, a) => s.rank - a.rank).slice(0, n).map((s) => s.item);
}
function n1(e) {
  return e === "canvas" ? f("shortcuts.canvasOnly") : e === "tabs" ? f("shortcuts.inTabs") : e === "tree" ? f("shortcuts.inTree") : e === "text" ? f("shortcuts.inText") : "";
}
function o1() {
  return /* @__PURE__ */ l.jsxs(pe, { gap: "sm", id: "shortcut-list", children: [
    Th.map(({ id: e, label: t, bindings: n }) => /* @__PURE__ */ l.jsxs(Se, { gap: "xs", justify: "space-between", className: "shortcut-row", children: [
      /* @__PURE__ */ l.jsx(J, { size: "sm", children: f(t) }),
      /* @__PURE__ */ l.jsx(Se, { gap: 4, children: n.map(({ keys: o, scope: r }) => /* @__PURE__ */ l.jsxs("span", { className: "shortcut-binding", children: [
        n1(r),
        " ",
        /* @__PURE__ */ l.jsx(Os, { size: "sm", children: yf(o) })
      ] }, o)) })
    ] }, e)),
    /* @__PURE__ */ l.jsx(J, { size: "sm", children: f("canvas.resizeHelp") }),
    /* @__PURE__ */ l.jsx(J, { size: "sm", children: f("properties.scrub") }),
    /* @__PURE__ */ l.jsxs(Se, { justify: "space-between", children: [
      /* @__PURE__ */ l.jsx(J, { size: "sm", children: f("canvas.zoomLabel") }),
      /* @__PURE__ */ l.jsxs(Os, { size: "sm", children: [
        yf("Mod"),
        " + ",
        f("shortcuts.wheel")
      ] })
    ] })
  ] });
}
function r1({ commands: e, choose: t }) {
  const [n, o] = v.useState(""), [r, s] = v.useState(0), a = v.useRef(null), i = v.useMemo(() => e1(e), [e]), c = v.useMemo(() => t1(i, n), [i, n]);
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
      Mn,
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
          d.hint && /* @__PURE__ */ l.jsx(Os, { size: "xs", children: d.hint })
        ]
      },
      d.id
    )) }),
    !c.length && /* @__PURE__ */ l.jsx(J, { role: "status", size: "sm", c: "dimmed", children: f("commands.empty") }),
    /* @__PURE__ */ l.jsxs(Se, { gap: "xs", justify: "flex-end", children: [
      /* @__PURE__ */ l.jsx(Os, { children: "↵" }),
      /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: f("commands.choose") }),
      /* @__PURE__ */ l.jsx(Os, { children: "Esc" }),
      /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: f("common.close") })
    ] })
  ] });
}
function s1(e) {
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
      dt,
      {
        opened: r !== null,
        onClose: a,
        size: "lg",
        id: "command-dialog",
        transitionProps: { duration: 0 },
        title: f(r === "shortcuts" ? "shortcuts.title" : "commands.title"),
        closeButtonProps: { "aria-label": f("common.close") },
        children: r === "shortcuts" ? /* @__PURE__ */ l.jsx(o1, {}) : r && /* @__PURE__ */ l.jsx(r1, { commands: r, choose: (i) => {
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
const xo = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" });
function Ys(e) {
  return e.name ?? (e.type === "text" ? e.text : e.type) ?? e.type;
}
function a1(e) {
  return e.type === "shape" ? { rect: "ph-square", ellipse: "ph-circle", line: "ph-line-segment", path: "ph-bezier-curve" }[$d(e) ?? ""] ?? "ph-shapes" : { text: "ph-text-t", image: "ph-image", svg: "ph-pen-nib", group: "ph-stack" }[e.type] ?? "ph-square";
}
function i1({ layer: e, offset: t, source: n }) {
  const o = v.useRef(null), r = v.useRef(n);
  r.current = n;
  const s = n && jw(e) ? kw(e, n, t) : null, [a, i] = v.useState(!1), [c, d] = v.useState(() => s ? bf(s) : null);
  return v.useEffect(() => {
    if (!o.current || typeof IntersectionObserver > "u") return;
    const u = new IntersectionObserver((p) => i(p.some((h) => h.isIntersecting)));
    return u.observe(o.current), () => u.disconnect();
  }, []), v.useEffect(() => {
    if (!s) {
      d(null);
      return;
    }
    const u = bf(s);
    if (u) {
      d(u);
      return;
    }
    if (!a) return;
    const p = n.project;
    return Cw(p, s, () => {
      const h = r.current;
      return h && h.project === p ? Ew(e, h, t) : null;
    }, d);
  }, [s, a]), /* @__PURE__ */ l.jsxs(ae, { ref: o, className: "layer-icon", "data-thumbnail": c ? "" : void 0, children: [
    xo(a1(e)),
    c ? /* @__PURE__ */ l.jsx("img", { className: "layer-thumb", src: c, alt: "", draggable: !1 }) : null
  ] });
}
function qa({ name: e, label: t }) {
  return /* @__PURE__ */ l.jsx("span", { className: "layer-mark", role: "img", title: f(t), "aria-label": f(t), children: xo(e) });
}
function l1({ layer: e, finish: t }) {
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
      defaultValue: Ys(e),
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
function c1({ layer: e, depth: t, parent: n, offset: o, inheritedGuard: r, snapshot: s, commands: a, elementProps: i, renaming: c, startRename: d, finishRename: u, expanded: p, hasChildren: h, toggleExpanded: m }) {
  const [g, b] = v.useState(!1), [w, x] = v.useState(!1), C = v.useRef(null);
  v.useEffect(() => () => {
    C.current && clearTimeout(C.current.timer);
  }, []);
  const S = s.selectedIds.includes(e.id), k = !r && Hs(e), E = r || !!xi(e), A = !r && !e.protected && !e.readOnly, O = (L, M) => {
    S || a.select(e.id, !1), a.contextMenu?.(e.id, L, M);
  }, T = () => {
    C.current && clearTimeout(C.current.timer);
  };
  return /* @__PURE__ */ l.jsx(
    ae,
    {
      ...i,
      className: `${i.className} layer${S ? " selected" : ""}${E ? " guarded" : ""}${e.visible === !1 ? " hidden-layer" : ""}${g ? " dragging" : ""}${w ? " drop-target" : ""}`,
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
        const M = L.clientX, H = L.clientY;
        C.current = { x: M, y: H, fired: !1, timer: setTimeout(() => {
          C.current && (C.current.fired = !0), O(M, H);
        }, 450) };
      },
      onPointerMove: (L) => {
        C.current && Math.hypot(L.clientX - C.current.x, L.clientY - C.current.y) > 8 && T();
      },
      onPointerUp: T,
      onPointerCancel: T,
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
        const M = L.dataTransfer.getData("text/plain");
        if (!M || M === e.id || !s.document) return;
        const H = Le(Me(s.document)), z = n ? H.find((q) => q.layer.id === n)?.layer : null, $ = (z?.type === "group" ? z.children ?? [] : Me(s.document)).filter((q) => q.id !== M).findIndex((q) => q.id === e.id) + 1;
        a.reorder(M, e.id, e.type === "group" ? { at: "in", parent: e.id } : n ? { at: "in", parent: n, index: $ } : { at: "root", index: $ });
      },
      children: /* @__PURE__ */ l.jsxs(Se, { gap: 6, wrap: "nowrap", children: [
        h ? /* @__PURE__ */ l.jsx(
          bn,
          {
            className: "layer-control layer-caret",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-layer-toggle": e.id,
            title: f(p ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-label": f(p ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-expanded": p,
            onClick: (L) => {
              L.stopPropagation(), m();
            },
            children: xo(p ? "ph-caret-down" : "ph-caret-right")
          }
        ) : /* @__PURE__ */ l.jsx("span", { className: "layer-caret", "aria-hidden": "true" }),
        /* @__PURE__ */ l.jsx(i1, { layer: e, offset: o, source: s.thumbnails ?? null }),
        /* @__PURE__ */ l.jsx(ae, { style: { flex: 1, minWidth: 0 }, children: c ? /* @__PURE__ */ l.jsx(l1, { layer: e, finish: (L) => {
          u(), L !== null && L !== (e.name ?? "") && a.rename(e.id, L);
        } }) : /* @__PURE__ */ l.jsx(
          J,
          {
            component: "span",
            className: "name",
            size: "sm",
            truncate: !0,
            title: xi(e) ?? f("layers.renameHint"),
            onDoubleClick: (L) => {
              L.stopPropagation(), k && d();
            },
            children: Ys(e)
          }
        ) }),
        /* @__PURE__ */ l.jsx("span", { className: "layer-slot", children: A ? /* @__PURE__ */ l.jsx(
          bn,
          {
            className: "layer-control layer-lock",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-on": e.locked ? "" : void 0,
            title: f(e.locked ? "layers.unlock" : "layers.lock"),
            "aria-label": f(e.locked ? "layers.unlock" : "layers.lock"),
            "aria-pressed": !!e.locked,
            onClick: (L) => {
              L.stopPropagation(), a.toggleLocked(e.id);
            },
            children: xo(e.locked ? "ph-lock" : "ph-lock-open")
          }
        ) : e.protected ? /* @__PURE__ */ l.jsx(qa, { name: "ph-shield-check", label: "layers.protectedMark" }) : e.readOnly ? /* @__PURE__ */ l.jsx(qa, { name: "ph-shield", label: "layers.readOnlyMark" }) : e.locked ? /* @__PURE__ */ l.jsx(qa, { name: "ph-lock", label: "layers.lockedMark" }) : null }),
        /* @__PURE__ */ l.jsx("span", { className: "layer-slot", children: k ? /* @__PURE__ */ l.jsx(
          bn,
          {
            className: "layer-control layer-eye",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-on": e.visible === !1 ? "" : void 0,
            title: f(e.visible === !1 ? "layers.show" : "layers.hide"),
            "aria-label": f(e.visible === !1 ? "layers.show" : "layers.hide"),
            onClick: (L) => {
              L.stopPropagation(), a.toggleVisibility(e.id);
            },
            children: xo(e.visible === !1 ? "ph-eye-slash" : "ph-eye")
          }
        ) : e.visible === !1 ? /* @__PURE__ */ l.jsx(qa, { name: "ph-eye-slash", label: "layers.hiddenMark" }) : null })
      ] })
    }
  );
}
function d1({ snapshot: e, commands: t }) {
  Ae();
  const [n, o] = v.useState(null), [r, s] = v.useState({}), a = e.document ? Me(e.document) : [], i = v.useMemo(() => {
    const p = e.query.trim().toLowerCase(), h = (b) => Ys(b).toLowerCase().includes(p) || b.type === "group" && (b.children ?? []).some(h), m = (b, w) => {
      const x = b.transform;
      return w && !x.rotation && !x.flipHorizontal && !x.flipVertical ? { x: w.x + x.x, y: w.y + x.y } : null;
    }, g = (b, w, x, C) => [...b].reverse().filter((S) => !p || h(S)).map((S) => ({
      value: S.id,
      label: Ys(S),
      layer: S,
      parent: w,
      guarded: x,
      offset: C,
      ...S.type === "group" ? { children: g(S.children ?? [], S.id, x || !Hs(S), m(S, C)) } : {}
    }));
    return g(e.document ? Me(e.document) : [], null, !1, { x: 0, y: 0 });
  }, [e.document, e.query]), c = v.useMemo(() => {
    const p = /* @__PURE__ */ new Map(), h = (m) => {
      for (const g of m)
        p.set(g.value, g), g.children && h(g.children);
    };
    return h(i), p;
  }, [i]), d = v.useMemo(() => Object.fromEntries([...c.keys()].map((p) => [p, r[p] ?? !0])), [c, r]), u = rv({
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
    Ol,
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
        if (m && (p.key === "F2" && (p.preventDefault(), p.stopPropagation(), !m.guarded && Hs(m.layer) && (t.renameStarts?.(m.value), o(m.value))), (p.key === "Enter" || p.key === " ") && (p.preventDefault(), p.stopPropagation(), t.select(m.value, p.shiftKey || p.ctrlKey || p.metaKey)), p.key === "F10" && p.shiftKey)) {
          p.preventDefault(), p.stopPropagation(), e.selectedIds.includes(m.value) || t.select(m.value, !1);
          const g = (h.classList.contains("layer") ? h : h.querySelector(".layer")).getBoundingClientRect();
          t.contextMenu?.(m.value, g.left + 24, g.top + 24);
        }
      },
      renderNode: ({ node: p, level: h, elementProps: m, expanded: g, hasChildren: b }) => {
        const { layer: w, parent: x, guarded: C, offset: S } = p;
        return /* @__PURE__ */ l.jsx(
          c1,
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
            toggleExpanded: () => u.toggleExpanded(w.id)
          }
        );
      }
    }
  ) : /* @__PURE__ */ l.jsx(ae, { component: "ul", id: "layers", role: "tree", "aria-label": f("layers.tab"), m: 0, p: 0, style: { listStyle: "none" }, children: /* @__PURE__ */ l.jsx(ae, { component: "li", className: `layers-empty${a.length ? " compact" : ""}`, p: "md", children: /* @__PURE__ */ l.jsxs(pe, { gap: "xs", align: "center", children: [
    /* @__PURE__ */ l.jsx(ae, { children: xo(a.length ? "ph-magnifying-glass" : "ph-stack-simple") }),
    /* @__PURE__ */ l.jsx(J, { fw: 600, children: f(a.length ? "layers.noMatching" : "layers.none") }),
    /* @__PURE__ */ l.jsx(J, { size: "sm", c: "dimmed", children: f(a.length ? "layers.trySearch" : "layers.emptyHint") })
  ] }) }) });
}
function u1({ snapshot: e }) {
  Ae();
  const t = [...e.history?.entries ?? []].reverse(), n = e.history?.position ?? 0, o = t.find((i) => i.position === n), r = Eo(), s = v.useMemo(() => Rv(r), [r]), a = new Map(e.document ? Le(Me(e.document)).map(({ layer: i }) => [i.id, Ys(i).slice(0, 100)]) : []);
  return /* @__PURE__ */ l.jsxs(ae, { component: "ol", id: "history", m: 0, children: [
    t.length === 0 ? /* @__PURE__ */ l.jsx(ae, { component: "li", className: "history-empty", children: /* @__PURE__ */ l.jsx(J, { size: "sm", c: "dimmed", children: f("history.empty") }) }) : null,
    t.map((i) => {
      const c = i.position > n, d = i === o, u = i.recordedAt ? new Date(i.recordedAt) : null, p = Pu({ kind: i.kind, operation: i.operation?.op }), h = i.outcome, m = [.../* @__PURE__ */ new Set([...h?.created ?? [], ...h?.changed ?? [], ...h?.removed ?? []])], g = m.length === 1 ? a.get(m[0]) : null, b = g ? `${p} · ${g}` : p, w = i.actor.detail === "reference UI" ? null : i.actor.detail, x = [Tu(i.actor.kind), w].filter(Boolean).join(" · ");
      return /* @__PURE__ */ l.jsxs(
        ae,
        {
          component: "li",
          "aria-current": d ? "step" : void 0,
          className: `history-entry${c ? " undone" : ""}${d ? " current" : ""}`,
          children: [
            /* @__PURE__ */ l.jsx("span", { className: "history-position", children: i.position }),
            /* @__PURE__ */ l.jsxs("span", { className: "history-text", children: [
              /* @__PURE__ */ l.jsx(J, { component: "span", className: "history-kind", size: "sm", truncate: !0, title: b, children: p }),
              g && /* @__PURE__ */ l.jsx(J, { component: "span", size: "xs", truncate: !0, title: g, children: g }),
              /* @__PURE__ */ l.jsxs(J, { component: "span", className: "history-actor", size: "xs", truncate: !0, title: x, children: [
                x,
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
function f1({ snapshot: e, commands: t }) {
  Ae();
  const [n, o] = v.useState(e.dock ?? "properties");
  v.useEffect(() => {
    e.dock && o(e.dock);
  }, [e.dock]);
  const r = e.document ? Le(Me(e.document)) : [], s = r.filter((p) => e.selectedIds.includes(p.layer.id)), a = s.length > 0 && s.every((p) => {
    if (!Hs(p.layer)) return !1;
    let h = p.parent;
    for (; h; ) {
      const m = r.find((g) => g.layer.id === h);
      if (!m || !Hs(m.layer)) return !1;
      h = m.parent;
    }
    return !0;
  }), i = v.useRef({ editable: !1, canGroup: !1 });
  e.pressed || (i.current = { editable: a, canGroup: a && s.length > 1 });
  const { editable: c, canGroup: d } = i.current, u = (p) => {
    (p === "properties" || p === "layers" || p === "history" || p === "activity") && (o(p), t.showDock(p));
  };
  return /* @__PURE__ */ l.jsxs(
    wt,
    {
      value: n,
      onChange: u,
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "structure-tabs",
      classNames: { root: "structure-tabs-root", list: "structure-tab-list", tab: "structure-tab", panel: "structure-tab-panel" },
      children: [
        /* @__PURE__ */ l.jsxs(wt.List, { "aria-label": f("structure.tabsLabel"), children: [
          /* @__PURE__ */ l.jsx(wt.Tab, { id: "properties-tab", value: "properties", children: f("properties.tab") }),
          /* @__PURE__ */ l.jsx(wt.Tab, { id: "layers-tab", value: "layers", children: f("layers.tab") }),
          /* @__PURE__ */ l.jsx(wt.Tab, { id: "history-tab", value: "history", children: f("history.tab") }),
          /* @__PURE__ */ l.jsx(wt.Tab, { id: "activity-tab", value: "activity", "aria-controls": "activity-view", children: f("activity.tab") })
        ] }),
        /* @__PURE__ */ l.jsx(wt.Panel, { value: "properties", id: "properties-panel", className: "dock-view", children: /* @__PURE__ */ l.jsx("div", { id: "advanced-inspector" }) }),
        /* @__PURE__ */ l.jsx(wt.Panel, { value: "layers", id: "layers-view", className: "dock-view", children: /* @__PURE__ */ l.jsxs(pe, { className: "layers-content", gap: "xs", children: [
          /* @__PURE__ */ l.jsx(
            Qe,
            {
              id: "layer-search",
              value: e.query,
              disabled: Rp(e.document),
              placeholder: f(Rp(e.document) ? "layers.noSearch" : "layers.searchPlaceholder"),
              "aria-label": f("layers.searchPlaceholder"),
              onChange: (p) => t.setQuery(p.currentTarget.value)
            }
          ),
          /* @__PURE__ */ l.jsx(d1, { snapshot: e, commands: t }),
          /* @__PURE__ */ l.jsxs(
            Se,
            {
              className: "structure-actions",
              gap: "xs",
              wrap: "nowrap",
              hidden: !c,
              onPointerDown: (p) => t.presses.down(p.nativeEvent),
              onKeyDown: (p) => t.presses.down(p.nativeEvent),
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
                    leftSection: xo("ph-stack"),
                    "data-selection-action": "context.group",
                    onClick: (p) => t.presses.click(p.nativeEvent),
                    children: f("layers.groupButton")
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
                    leftSection: xo("ph-trash"),
                    "data-selection-action": "context.delete",
                    onClick: (p) => t.presses.click(p.nativeEvent),
                    children: f("layers.deleteButton")
                  }
                )
              ]
            }
          )
        ] }) }),
        /* @__PURE__ */ l.jsx(wt.Panel, { value: "history", id: "history-view", className: "dock-view", children: /* @__PURE__ */ l.jsx(u1, { snapshot: e }) }),
        /* @__PURE__ */ l.jsx(wt.Panel, { value: "activity", id: "activity-view", "aria-labelledby": "activity-tab", className: "dock-view", children: n === "activity" && /* @__PURE__ */ l.jsx(Av, { scope: "project" }) })
      ]
    }
  );
}
function Rp(e) {
  return !e || Me(e).length === 0;
}
function p1(e, t, n) {
  let o = (a) => {
  };
  function r() {
    const [a, i] = v.useState(t);
    return v.useEffect(() => (o = (c) => i({ ...c }), () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ l.jsx(f1, { snapshot: a, commands: n });
  }
  const s = He("structure", e, /* @__PURE__ */ l.jsx(r, {}));
  return { setSnapshot: (a) => o(a), destroy: s };
}
function Kv(e) {
  return typeof e != "string" || !/^#[\da-f]{6}([\da-f]{2})?$/i.test(e) ? null : e.toLowerCase().replace(/^(#[\da-f]{6})ff$/, "$1");
}
function h1(e) {
  const t = /* @__PURE__ */ new Set(), n = (r) => {
    const s = Kv(r);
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
function m1(e, t) {
  const n = Kv(t);
  return n ? [n, ...e.filter((o) => o !== n)].slice(0, 8) : e;
}
let nd = [], $i = null, Gv = null;
function Yv(e) {
  $i !== e && ($i = e, Gv = null);
}
function g1({ choose: e }) {
  const t = Gv ??= $i ? h1($i) : [];
  return /* @__PURE__ */ l.jsx(Ln.Autosize, { mah: 144, children: [["recent", nd], ["document", t]].map(([n, o]) => o.length > 0 && /* @__PURE__ */ l.jsxs(pe, { gap: 4, mb: 4, "data-swatches": n, children: [
    /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: f(n === "recent" ? "paint.recent" : "paint.document") }),
    /* @__PURE__ */ l.jsx(Se, { gap: 4, role: "group", "aria-label": f(n === "recent" ? "paint.recent" : "paint.document"), children: o.map((r) => /* @__PURE__ */ l.jsx(
      ur,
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
const Ap = /^#[\da-f]{6}(?:[\da-f]{2})?$/i;
function Lp(e) {
  return typeof e == "string" ? e : JSON.stringify(e, null, 2);
}
function Di(e) {
  return Array.isArray(e) ? `[${e.map(Di).join(",")}]` : e && typeof e == "object" ? `{${Object.keys(e).sort().map(
    (t) => `${JSON.stringify(t)}:${Di(e[t])}`
  ).join(",")}}` : JSON.stringify(e);
}
function $p(e, t) {
  if (typeof e == "string" && typeof t == "string") {
    const n = (o) => {
      const r = /^#([\da-f]{6})([\da-f]{2})?$/i.exec(o);
      return r ? `${r[1].toLowerCase()}${(r[2] ?? "ff").toLowerCase()}` : o;
    };
    return n(e) === n(t);
  }
  return Di(e) === Di(t);
}
function Xv({ id: e, label: t, value: n, className: o, compact: r = !1, disabled: s = !1, onCommit: a, badText: i, onBadText: c, clear: d }) {
  Ae();
  const u = typeof n == "string" ? n : "#000000", [p, h] = v.useState(typeof n == "string" || i !== void 0 ? "solid" : "json"), [m, g] = v.useState(i ?? u), [b, w] = v.useState(Lp(n)), [x, C] = v.useState(i !== void 0), [S, k] = v.useState(""), [E, A] = v.useState(!1), [O, T] = v.useState(!1), L = v.useRef(n);
  v.useEffect(() => {
    c?.(p === "solid" && !Ap.test(m.trim()) ? m : void 0);
  }, [p, m]);
  function M($) {
    let q = $.trim();
    if (!Ap.test(q)) {
      C(!0);
      return;
    }
    C(!1), typeof L.current == "string" && /^#[\da-f]{6}$/i.test(L.current) && /^#([\da-f]{6})ff$/i.test(q) && (q = q.slice(0, 7)), k(""), !$p(L.current, q) && (nd = m1(nd, q), L.current = q, a(q));
  }
  function H() {
    let $;
    try {
      $ = JSON.parse(b);
    } catch {
      k(f("paint.jsonSyntaxError"));
      return;
    }
    if (!$ || typeof $ != "object" || Array.isArray($) || !("kind" in $)) {
      k(f("paint.jsonObjectError"));
      return;
    }
    k("");
    const q = $;
    C(!1), !$p(L.current, q) && (L.current = q, a(q));
  }
  const z = /* @__PURE__ */ l.jsxs(pe, { gap: "xs", className: "paint-input", "data-paint-editor": e, "data-unapplied-paint": x || void 0, children: [
    /* @__PURE__ */ l.jsx(
      Mo,
      {
        "aria-label": t,
        value: p,
        onChange: ($) => h($),
        data: [
          { value: "solid", label: f("paint.solid") },
          { value: "json", label: f("paint.json") }
        ],
        disabled: s,
        size: "xs"
      }
    ),
    p === "solid" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsxs(Se, { align: "end", wrap: "nowrap", gap: "xs", children: [
        /* @__PURE__ */ l.jsx(
          va,
          {
            id: `${e}-solid`,
            classNames: o ? { input: o } : void 0,
            label: t,
            value: m,
            format: "hexa",
            fixOnBlur: !1,
            disabled: s,
            onChange: ($) => g($),
            onChangeEnd: M,
            onBlur: ($) => M($.currentTarget.value),
            "aria-label": t,
            "data-paint-solid": e,
            rightSection: /* @__PURE__ */ l.jsx(
              bn,
              {
                variant: "subtle",
                size: "sm",
                type: "button",
                disabled: s,
                "aria-expanded": O,
                "data-swatches-trigger": e,
                "aria-label": f("paint.swatches"),
                title: f("paint.swatches"),
                onClick: () => T(!O),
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
      O && !s && /* @__PURE__ */ l.jsx(g1, { choose: ($) => {
        g($), M($), T(!1);
      } })
    ] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsx(
        Zo,
        {
          id: `${e}-json`,
          classNames: { input: o ? `${o} paint-json` : "paint-json" },
          label: t,
          value: b,
          onChange: ($) => {
            w($.currentTarget.value), C($.currentTarget.value !== Lp(L.current));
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
        /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: f("paint.jsonHint") }),
        /* @__PURE__ */ l.jsxs(Se, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx(ne, { id: `${e}-apply-json`, type: "button", size: "xs", variant: "light", disabled: s, onClick: H, children: f("paint.applyJson") }),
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
  if (!r) return z;
  const _ = typeof n == "string" ? { backgroundColor: n } : { background: "linear-gradient(135deg, var(--color-accent) 0 50%, var(--color-surface-subtle) 50% 100%)" };
  return /* @__PURE__ */ l.jsxs(
    Wt,
    {
      id: e,
      opened: E,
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
          bn,
          {
            className: "paint-swatch-trigger",
            type: "button",
            variant: "default",
            "aria-label": t,
            title: t,
            "aria-haspopup": "dialog",
            "aria-expanded": E,
            "data-paint-trigger": e,
            disabled: s,
            "data-unapplied-paint": x || void 0,
            onClick: () => A(($) => !$),
            children: /* @__PURE__ */ l.jsx("span", { className: "paint-swatch", "aria-hidden": "true", style: _ })
          }
        ) }),
        /* @__PURE__ */ l.jsx(Wt.Dropdown, { className: "paint-popover", "data-paint-popover": e, children: z })
      ]
    }
  );
}
let v1 = 0;
function Jv(e, t) {
  return He(`paint-${++v1}`, e, /* @__PURE__ */ l.jsx(Xv, { ...t }));
}
let Zv = 0;
function Fl(e) {
  return JSON.stringify([e.project, e.document, e.layer]);
}
function Qv(e) {
  const t = e.runs.every(rd) && e.runs.map((n) => n.text).join("") === e.text;
  return { capture: structuredClone(e), rows: e.runs.map((n) => ({ key: ++Zv, raw: structuredClone(n), legacy: !t || !rd(n) })), error: "", pending: !1 };
}
function od(e = "") {
  return { key: ++Zv, raw: { text: e } };
}
function ci(e) {
  return !e.legacy && !!e.raw && typeof e.raw == "object" && !Array.isArray(e.raw) && typeof e.raw.text == "string";
}
function rd(e) {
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
  return !(n != null && !y1(n));
}
function y1(e) {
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
function b1(e, t, n) {
  const o = structuredClone(e);
  return n === void 0 ? delete o[t] : o[t] = structuredClone(n), o;
}
function Mr(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function kc(e, t) {
  return Object.fromEntries(Object.entries(structuredClone(e)).filter(([n]) => !t.includes(n)));
}
function Dp(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  for (const o of e) {
    if (!Mr(o) || typeof o.offset != "number" || !Number.isFinite(o.offset)) continue;
    const r = o.offset;
    t.has(r) && n.add(r), t.set(r, o);
  }
  for (const o of n) t.delete(o);
  return t;
}
function w1(e, t) {
  if (!Mr(e) || !Mr(t) || e.kind !== t.kind || !["linear", "radial"].includes(String(t.kind))) return structuredClone(t);
  const n = t.kind === "radial", o = {
    ...kc(e, n ? ["kind", "center", "radius", "stops"] : ["kind", "angle", "stops"]),
    ...structuredClone(t)
  };
  if (Array.isArray(e.stops) && Array.isArray(t.stops)) {
    const r = Dp(e.stops), s = Dp(t.stops);
    o.stops = t.stops.map((a) => {
      if (!Mr(a) || typeof a.offset != "number" || !s.has(a.offset)) return structuredClone(a);
      const i = r.get(a.offset);
      return { ...i ? kc(i, ["offset", "color", "alpha"]) : {}, ...structuredClone(a) };
    });
  }
  if (n && Mr(e.center)) {
    const r = kc(e.center, ["x", "y"]);
    Mr(t.center) ? o.center = { ...r, ...structuredClone(t.center) } : !Object.hasOwn(t, "center") && Object.keys(r).length && (o.center = { ...r, x: 0.5, y: 0.5 });
  }
  return o;
}
function sd(e) {
  return JSON.stringify(e.rows.map((t) => t.raw)) !== JSON.stringify(e.capture.runs);
}
function x1(e) {
  if (!sd(e)) return null;
  const t = e.rows.map((o) => structuredClone(o.raw)), n = { op: "update", id: e.capture.layer, runs: t };
  if (t.length && e.rows.every(ci) && t.every(rd)) {
    const o = t.map((r) => r.text).join("");
    o !== e.capture.text && Object.assign(n, { text: o });
  }
  return n;
}
function S1(e) {
  Ae();
  const [, t] = v.useState(0), n = v.useRef(null), o = Fl(e.capture), r = e.drafts.get(o), s = e.disabled || !!r?.pending || !!r?.reconcile, a = () => t((g) => g + 1), i = (g) => requestAnimationFrame(() => {
    (n.current ?? [...document.querySelectorAll("[data-runs-editor]")].find((w) => w.dataset.runsIdentity === o))?.querySelector(g)?.focus();
  }), c = (g) => {
    e.drafts.set(o, g), a();
  }, d = () => {
    c(Qv(e.capture)), i("#runs-add");
  }, u = (g, b, w) => {
    if (!r || s) return;
    const x = r.rows[g];
    ci(x) && (x.raw = b1(x.raw, b, w), r.error = "", c(r));
  };
  async function p() {
    if (!r || s || !sd(r)) return;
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
    const S = g[w], k = S != null, E = `run-${r.rows[b].key}-${w}`, A = `${f("runs.row", { number: b + 1 })}: ${f(x)}`;
    return /* @__PURE__ */ l.jsxs(pe, { gap: 4, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ l.jsx(
        Or,
        {
          "aria-label": `${A}: ${f("runs.mode")}`,
          label: f(x),
          size: "xs",
          value: k ? "value" : "inherit",
          data: [{ value: "inherit", label: f("runs.inherit") }, { value: "value", label: f("runs.override") }],
          disabled: s,
          onChange: (O) => u(b, w, O === "inherit" ? void 0 : C)
        }
      ),
      w === "fontFamily" ? /* @__PURE__ */ l.jsx(VC, { host: e.fonts, label: A, value: String(k ? S : C), disabled: s || !k, onCommit: (O) => u(b, w, O) }) : w === "fontStyle" ? /* @__PURE__ */ l.jsx(
        Or,
        {
          id: E,
          "aria-label": A,
          size: "xs",
          value: String(k ? S : C),
          disabled: s || !k,
          data: [{ value: "normal", label: f("runs.normal") }, { value: "italic", label: f("runs.italic") }],
          onChange: (O) => u(b, w, O)
        }
      ) : /* @__PURE__ */ l.jsx(
        Qe,
        {
          id: E,
          "aria-label": A,
          size: "xs",
          type: "number",
          value: String(k ? S : C),
          disabled: s || !k,
          onChange: (O) => {
            const T = O.currentTarget.value;
            u(b, w, T === "" ? "" : Number(T));
          }
        }
      )
    ] }, w);
  }
  return /* @__PURE__ */ l.jsx("div", { ref: n, className: "runs-editor", "data-runs-editor": !0, "data-runs-identity": o, onKeyDown: (g) => g.stopPropagation(), children: /* @__PURE__ */ l.jsxs(pe, { gap: "xs", children: [
    /* @__PURE__ */ l.jsx(J, { fw: 600, children: f("runs.title") }),
    /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: f("runs.help") }),
    r ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      r.capture.version !== e.capture.version && /* @__PURE__ */ l.jsx(J, { size: "xs", c: "orange", role: "status", children: f("runs.conflict") }),
      /* @__PURE__ */ l.jsx(xt, { "aria-label": f("runs.title"), style: { tableLayout: "fixed", width: "100%" }, children: /* @__PURE__ */ l.jsx(xt.Tbody, { children: r.rows.map((g, b) => /* @__PURE__ */ l.jsx(xt.Tr, { "data-run-row": g.key, children: /* @__PURE__ */ l.jsx(xt.Td, { style: { padding: "8px 0" }, children: /* @__PURE__ */ l.jsxs(pe, { gap: "xs", children: [
        /* @__PURE__ */ l.jsxs(Se, { justify: "space-between", gap: 4, children: [
          /* @__PURE__ */ l.jsx(J, { size: "sm", fw: 600, children: f("runs.row", { number: b + 1 }) }),
          /* @__PURE__ */ l.jsxs(Se, { gap: 4, wrap: "wrap", children: [
            [[-1, "runs.up"], [1, "runs.down"]].map(([w, x]) => /* @__PURE__ */ l.jsx(
              ne,
              {
                size: "compact-xs",
                variant: "subtle",
                "aria-label": `${f(x)}: ${b + 1}`,
                "data-run-move": w,
                disabled: s || b + w < 0 || b + w >= r.rows.length,
                onClick: () => {
                  [r.rows[b], r.rows[b + w]] = [r.rows[b + w], r.rows[b]], c(r), i(`[data-run-row="${g.key}"] textarea`);
                },
                children: f(x)
              },
              w
            )),
            /* @__PURE__ */ l.jsx(
              ne,
              {
                size: "compact-xs",
                variant: "subtle",
                color: "red",
                "aria-label": `${f("runs.delete")}: ${b + 1}`,
                "data-run-delete": !0,
                disabled: s,
                onClick: () => {
                  r.rows.splice(b, 1), c(r), i(r.rows.length ? `[data-run-row="${r.rows[Math.min(b, r.rows.length - 1)].key}"] textarea` : "#runs-add");
                },
                children: f("runs.delete")
              }
            )
          ] })
        ] }),
        ci(g) ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(
            Zo,
            {
              "data-run-text": !0,
              "aria-label": `${f("runs.text")}: ${b + 1}`,
              label: f("runs.text"),
              value: g.raw.text,
              autosize: !0,
              minRows: 2,
              disabled: s,
              onChange: (w) => u(b, "text", w.currentTarget.value)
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
            Or,
            {
              size: "xs",
              label: f("properties.colour"),
              "aria-label": `${f("runs.fillMode")}: ${b + 1}`,
              "data-run-fill-mode": !0,
              value: Object.hasOwn(g.raw, "color") ? g.raw.color === null ? "none" : "value" : "inherit",
              disabled: s,
              data: [{ value: "inherit", label: f("runs.inherit") }, { value: "none", label: f("runs.noFill") }, { value: "value", label: f("runs.override") }],
              onChange: (w) => u(b, "color", w === "inherit" ? void 0 : w === "none" ? null : e.layer.color ?? "#000000")
            }
          ),
          Object.hasOwn(g.raw, "color") && g.raw.color !== null && /* @__PURE__ */ l.jsx(
            Xv,
            {
              id: `run-${g.key}-paint`,
              label: `${f("properties.colour")}: ${b + 1}`,
              value: g.raw.color,
              disabled: s,
              onCommit: (w) => u(b, "color", w1(r.rows[b].raw.color, w))
            },
            `${g.key}-${typeof g.raw.color}`
          )
        ] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(J, { size: "xs", c: "orange", children: f("runs.unsupported") }),
          /* @__PURE__ */ l.jsx(Zo, { "aria-label": `${f("runs.raw")}: ${b + 1}`, value: JSON.stringify(g.raw, null, 2), readOnly: !0, autosize: !0, maxRows: 6 })
        ] })
      ] }) }) }, g.key)) }) }),
      /* @__PURE__ */ l.jsxs(Se, { gap: "xs", children: [
        /* @__PURE__ */ l.jsx(ne, { id: "runs-add", size: "xs", variant: "light", disabled: s, onClick: () => {
          const g = od(r.rows.length === 0 && r.capture.runs.length === 0 ? r.capture.text : "");
          r.rows.push(g), c(r), i(`[data-run-row="${g.key}"] textarea`);
        }, children: f("runs.add") }),
        /* @__PURE__ */ l.jsx(ne, { id: "runs-clear", size: "xs", variant: "light", disabled: s || !r.rows.length, onClick: () => {
          r.rows = [], c(r), i("#runs-add");
        }, children: f("runs.clear") }),
        r.rows.some((g) => !ci(g)) && /* @__PURE__ */ l.jsx(ne, { id: "runs-replace", size: "xs", variant: "light", disabled: s, onClick: () => {
          const g = od(r.capture.text);
          r.rows = [g], c(r), i(`[data-run-row="${g.key}"] textarea`);
        }, children: f("runs.replace") })
      ] }),
      r.error && /* @__PURE__ */ l.jsx(J, { id: "runs-error", role: "alert", tabIndex: -1, size: "xs", c: "red", children: r.error }),
      (r.error || r.capture.version !== e.capture.version) && /* @__PURE__ */ l.jsx(ne, { id: "runs-reload", size: "xs", variant: "light", disabled: r.pending, onClick: () => {
        h();
      }, children: f("runs.reload") }),
      /* @__PURE__ */ l.jsxs(Se, { gap: "xs", children: [
        /* @__PURE__ */ l.jsx(ne, { id: "runs-apply", size: "xs", disabled: s || !sd(r), loading: r.pending, onClick: () => {
          p();
        }, children: f("runs.apply") }),
        /* @__PURE__ */ l.jsx(ne, { id: "runs-cancel", size: "xs", variant: "default", disabled: r.pending, onClick: () => {
          e.drafts.delete(o), a(), i("#runs-edit");
        }, children: f("runs.cancel") })
      ] })
    ] }) : /* @__PURE__ */ l.jsx(ne, { id: "runs-edit", size: "xs", variant: "light", disabled: e.disabled, onClick: d, children: f("runs.edit") })
  ] }) });
}
let j1 = 0;
function k1(e, t) {
  return He(`text-runs-${++j1}`, e, /* @__PURE__ */ l.jsx(S1, { ...t }));
}
function C1({ assets: e, value: t, disabled: n = !1, onChange: o, onUpload: r }) {
  Ae();
  const [s, a] = v.useState(null), [i, c] = v.useState(t);
  v.useEffect(() => c(t), [t]);
  const d = e.filter((p) => p.mediaType.startsWith("image/")), u = [
    { value: "", label: f("canvas.backgroundImageNone") },
    ...d.map((p) => ({
      value: p.id,
      label: `${p.path.split("/").at(-1) ?? p.path} (${p.mediaType})`
    }))
  ];
  return /* @__PURE__ */ l.jsxs(pe, { gap: "xs", className: "canvas-image-input", children: [
    /* @__PURE__ */ l.jsx(
      Po,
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
      Po,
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
    /* @__PURE__ */ l.jsxs(Se, { align: "end", gap: "xs", children: [
      /* @__PURE__ */ l.jsx(
        jl,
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
          children: f("canvas.removeBackgroundImage")
        }
      ) : null
    ] })
  ] });
}
let E1 = 0;
function N1(e, t) {
  return He(
    `canvas-image-${++E1}`,
    e,
    /* @__PURE__ */ l.jsx(C1, { ...t })
  );
}
const P1 = [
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
function T1({ value: e, disabled: t, onChange: n }) {
  return Ae(), /* @__PURE__ */ l.jsx(
    To.Group,
    {
      id: "canvas-anchor-group",
      name: "canvas-anchor",
      value: e,
      onChange: (o) => n(o),
      children: /* @__PURE__ */ l.jsx(Un, { cols: 3, className: "canvas-size-anchor-grid", children: P1.map((o) => /* @__PURE__ */ l.jsx(
        To,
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
function M1(e, t, n, o) {
  let r = (i, c) => {
  };
  function s() {
    const [i, c] = v.useState(t), [d, u] = v.useState(n);
    return v.useEffect(() => (r = (p, h) => {
      c(p), u(h);
    }, () => {
      r = () => {
      };
    }), []), /* @__PURE__ */ l.jsx(T1, { value: i, disabled: d, onChange: o });
  }
  const a = He("canvas-anchor-picker", e, /* @__PURE__ */ l.jsx(s, {}));
  return { setState: (i, c) => r(i, c), destroy: a };
}
function I1(e, t, n, o) {
  const r = o.altKey ? 0.1 : o.shiftKey ? 10 : 1, s = e + Math.trunc(t / 3) * (n.step ?? 1) * r;
  return Math.max(n.min ?? -1 / 0, Math.min(n.max ?? 1 / 0, Number(s.toFixed(6))));
}
function R1(e, t, n, o, r) {
  const s = n.value, a = n.valueAsNumber;
  if (!Number.isFinite(a) || n.disabled || e.button !== 0 || !e.isPrimary) return () => {
  };
  e.preventDefault();
  const i = new AbortController(), c = { signal: i.signal }, d = (h) => {
    i.signal.aborted || (i.abort(), delete t.dataset.scrubbing, t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), !h || !n.isConnected || n.disabled || n.valueAsNumber === a ? n.value = s : r(n.value));
  }, u = () => d(!1), p = (h) => {
    if (h.pointerId !== e.pointerId) return;
    const m = h.clientX - e.clientX;
    n.value = Math.abs(m) < 3 ? s : String(I1(a, m, o, h));
  };
  return t.dataset.scrubbing = "", t.setPointerCapture(e.pointerId), t.addEventListener("pointermove", p, c), t.addEventListener("pointerup", (h) => {
    h.pointerId === e.pointerId && (p(h), d(!0));
  }, c), t.addEventListener("lostpointercapture", u, c), t.addEventListener("pointercancel", u, c), window.addEventListener("blur", u, c), window.addEventListener("keydown", (h) => {
    h.key === "Escape" && (h.preventDefault(), h.stopImmediatePropagation(), u());
  }, { ...c, capture: !0 }), u;
}
const zr = (e) => typeof e == "function" ? e() : e;
function A1(e) {
  Ae();
  const t = zr(e.label), n = e.title === void 0 ? void 0 : zr(e.title), o = v.useRef(e.value), r = v.useRef(null), s = v.useRef(null), a = v.useRef(null);
  v.useEffect(() => () => a.current?.(), []);
  const i = (d) => {
    d !== o.current && (o.current = d, s.current && (s.current.dataset.sent = d), e.onCommit(d));
  };
  if (e.options)
    return /* @__PURE__ */ l.jsx(
      Po,
      {
        ref: (d) => {
          d && e.onMount?.(d);
        },
        id: e.id,
        label: t,
        "aria-label": t,
        title: n,
        size: e.size,
        defaultValue: e.value,
        disabled: e.disabled,
        data: e.options.map((d) => ({ value: d.value, label: zr(d.label) })),
        classNames: e.className ? { input: e.className } : void 0,
        onChange: (d) => i(d.currentTarget.value)
      }
    );
  if (e.type === "textarea")
    return /* @__PURE__ */ l.jsx(
      Zo,
      {
        ref: (d) => {
          s.current = d, d && e.onMount?.(d);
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
        onChange: (d) => {
          d.nativeEvent.type === "change" && i(d.currentTarget.value);
        },
        onBlur: (d) => i(d.currentTarget.value),
        onKeyDown: (d) => {
          d.key !== "Enter" || !(d.ctrlKey || d.metaKey) || (d.preventDefault(), i(d.currentTarget.value));
        }
      }
    );
  const c = e.scrub && !e.disabled ? /* @__PURE__ */ l.jsx(
    "span",
    {
      className: "scrub-label",
      "data-scrub": e.id,
      title: f("properties.scrub"),
      onPointerDown: (d) => {
        !r.current || !e.scrub || (a.current?.(), a.current = R1(d.nativeEvent, d.currentTarget, r.current, e.scrub, i));
      },
      children: t
    }
  ) : t;
  return /* @__PURE__ */ l.jsx(
    Qe,
    {
      ref: (d) => {
        s.current = r.current = d, d && e.onMount?.(d);
      },
      id: e.id,
      "data-inspector-field": !0,
      label: c,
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
      onChange: (d) => {
        d.nativeEvent.type === "change" && i(d.currentTarget.value);
      },
      onBlur: (d) => i(d.currentTarget.value),
      onKeyDown: (d) => {
        d.key === "Enter" && (d.preventDefault(), i(d.currentTarget.value));
      }
    }
  );
}
function L1(e) {
  Ae();
  const t = zr(e.label), n = e.title === void 0 ? void 0 : zr(e.title), o = /* @__PURE__ */ l.jsx(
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
  return e.tooltip ? /* @__PURE__ */ l.jsx(fr, { label: t, openDelay: 350, position: "bottom", withArrow: !0, children: o }) : o;
}
let Iu = 0;
function $1(e) {
  Ae();
  const [t, n] = v.useState(e.checked);
  return v.useEffect(() => {
    n(e.checked);
  }, [e.checked]), /* @__PURE__ */ l.jsx(
    jn,
    {
      id: e.id,
      label: zr(e.label),
      checked: t,
      disabled: e.disabled,
      classNames: e.className ? { input: e.className } : void 0,
      onChange: (o) => {
        n(o.currentTarget.checked), e.onChange(o.currentTarget.checked);
      }
    }
  );
}
function Fs(e, t) {
  return He(`inspector-checkbox-${++Iu}`, e, /* @__PURE__ */ l.jsx($1, { ...t }));
}
function $t(e, t) {
  return He(`inspector-field-${++Iu}`, e, /* @__PURE__ */ l.jsx(A1, { ...t }));
}
function ft(e, t) {
  return He(`inspector-button-${++Iu}`, e, /* @__PURE__ */ l.jsx(L1, { ...t }));
}
const Op = {
  brightness: "brightness(1.45)",
  contrast: "contrast(2)",
  saturation: "saturate(0.1)",
  blur: "blur(2px)",
  dropShadow: "drop-shadow(3px 4px 2px #172033aa)",
  hueRotate: "hue-rotate(135deg)",
  invert: "invert(1)",
  grain: "none"
};
function zp({ blend: e = "normal", effect: t }) {
  return /* @__PURE__ */ l.jsxs("div", { "aria-hidden": "true", style: {
    width: "100%",
    height: 38,
    position: "relative",
    isolation: "isolate",
    borderRadius: 4,
    background: "linear-gradient(115deg,#273760 0%,#488bc5 52%,#c9e6d7 100%)",
    filter: t && t !== "dropShadow" ? Op[t] : void 0
  }, children: [
    /* @__PURE__ */ l.jsx("div", { style: {
      position: "absolute",
      inset: "10% 18%",
      borderRadius: "100% 20% 85% 20%",
      background: "linear-gradient(135deg,#ffd25c,#dc3952)",
      mixBlendMode: e,
      filter: t === "dropShadow" ? Op.dropShadow : void 0
    } }),
    t === "grain" && /* @__PURE__ */ l.jsx("div", { style: {
      position: "absolute",
      inset: 0,
      background: "radial-gradient(#fff9 15%, transparent 36%) 0 0/3px 3px, radial-gradient(#0008 12%, transparent 35%) 0 0/5px 5px"
    } })
  ] });
}
function D1(e) {
  Ae();
  const [t, n] = v.useState(!1), o = f(e.kind === "blend" ? "blend.preview" : "effects.preview");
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
          e.kind === "effects" && /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", mb: "xs", children: f("effects.sampleHint") }),
          /* @__PURE__ */ l.jsx(Un, { cols: 3, spacing: 4, children: (e.kind === "blend" ? Mh : zs).map((r) => {
            const s = e.kind === "blend" ? f(`blend.${r}`) : f(`effects.${r}`);
            return /* @__PURE__ */ l.jsx(
              en,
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
                  e.kind === "blend" ? /* @__PURE__ */ l.jsx(zp, { blend: r }) : /* @__PURE__ */ l.jsx(zp, { effect: r }),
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
let O1 = 0;
function ey(e, t) {
  const n = document.createElement("div");
  return e.append(n), He(`appearance-${++O1}`, n, /* @__PURE__ */ l.jsx(D1, { ...t }));
}
function z1({ state: e, onClose: t }) {
  Ae(), v.useEffect(() => {
    e.open && document.querySelector("#context-menu button[role=menuitem]:not(:disabled)")?.focus();
  }, [e.open, e.items]);
  const n = v.useRef(null);
  return v.useLayoutEffect(() => {
    const o = n.current;
    o && (o.style.top = `${Math.max(8, Math.min(e.y, window.innerHeight - o.offsetHeight - 8))}px`, o.style.left = `${Math.max(8, Math.min(e.x, window.innerWidth - o.offsetWidth - 8))}px`);
  }, [e]), /* @__PURE__ */ l.jsx(
    en,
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
      children: /* @__PURE__ */ l.jsx(pe, { gap: 4, children: e.items.map((o, r) => o.kind === "separator" ? /* @__PURE__ */ l.jsx(Sl, { role: "separator" }, `separator-${r}`) : /* @__PURE__ */ l.jsx(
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
          children: f(o.key)
        },
        `${o.key}-${r}`
      )) })
    }
  );
}
function F1(e) {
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
    }), []), /* @__PURE__ */ l.jsx(z1, { state: a, onClose: () => o({ ...n, open: !1 }) });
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
const po = 200, ty = "assemblash-home-v1";
function _1() {
  try {
    const e = JSON.parse(localStorage.getItem(ty) ?? "null");
    return { sort: e?.sort === "name" ? "name" : "modified", templatesOnly: e?.templatesOnly === !0 };
  } catch {
    return { sort: "modified", templatesOnly: !1 };
  }
}
function Ru(e) {
  return JSON.stringify([e.projects, e.unreadable]);
}
class B1 {
  state = {
    visible: !1,
    ..._1(),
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
    const n = t?.projects.some((o) => Lc(o) === null);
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
        localStorage.setItem(ty, JSON.stringify({ sort: n, templatesOnly: o }));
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
      const d = c ? t : await sl(r.trim(), i + 1, {
        sort: s,
        templatesOnly: a,
        signal: o.signal
      });
      if (o.signal.aborted) return;
      const u = Ru(d), p = d.projects.length > i;
      if (u === this.key && p === this.state.more && this.state.list?.projects.length === Math.min(i, d.projects.length)) {
        (this.state.loading || this.state.error) && this.update({ loading: !1, error: null });
        return;
      }
      this.key = u;
      const h = d.projects.length > 0 ? d.projects.some((m) => Lc(m) === null) : this.state.legacy;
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
class ny {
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
        const o = Si(t.source, n.signal).then((r) => {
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
function V1(e) {
  return e ? e.consent === null ? f("home.ask") : e.consent === "off" ? f("home.off") : e.latest ? e.newer ? f("home.newer", { version: e.latest }) : f("home.current") : f("home.unchecked") : f("home.unavailable");
}
function H1({ host: e, first: t }) {
  Ae();
  const { agents: n, update: o, fontCount: r, defaultPack: s } = Nw(), a = (i) => i === null ? f("home.unavailable") : ge(i);
  return /* @__PURE__ */ l.jsxs("aside", { className: "home-workspace", "aria-labelledby": "home-workspace-title", children: [
    /* @__PURE__ */ l.jsx("h2", { id: "home-workspace-title", children: f("home.workspace") }),
    /* @__PURE__ */ l.jsxs("dl", { children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsxs("dt", { children: [
          nt("robot"),
          f("home.agents")
        ] }),
        /* @__PURE__ */ l.jsx("dd", { id: "home-agents", children: a(n) })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsxs("dt", { children: [
          nt("text-aa"),
          f("home.families")
        ] }),
        /* @__PURE__ */ l.jsx("dd", { id: "home-fonts", children: a(r) })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsxs("dt", { children: [
          nt("arrows-clockwise"),
          f("home.updates")
        ] }),
        /* @__PURE__ */ l.jsx("dd", { id: "home-updates", children: V1(o) })
      ] })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-connect", children: [
      t && /* @__PURE__ */ l.jsx("p", { children: f("home.mcpHelp") }),
      /* @__PURE__ */ l.jsx(ne, { id: "home-copy", type: "button", variant: "default", leftSection: nt("copy"), onClick: e.copyConfig, children: f("home.copy") }),
      /* @__PURE__ */ l.jsx(ne, { id: "home-connect", type: "button", variant: "subtle", color: "gray", onClick: e.agents, children: f("home.connect") })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-font-actions", children: [
      r === 0 && s && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
        /* @__PURE__ */ l.jsx("p", { children: f("fonts.noneInstalled") }),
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
            children: s.installing ? f("fonts.installingDefault") : f("fonts.installDefaultPack")
          }
        ),
        /* @__PURE__ */ l.jsx("small", { className: s.error ? "home-error" : "", children: s.description })
      ] }),
      /* @__PURE__ */ l.jsx(ne, { id: "home-manage-fonts", type: "button", color: "gray", variant: "subtle", onClick: e.fonts, children: f("home.manageFonts") })
    ] })
  ] });
}
function q1({ host: e }) {
  return /* @__PURE__ */ l.jsxs("section", { className: "home-start", "aria-labelledby": "home-start-title", children: [
    /* @__PURE__ */ l.jsx("h2", { id: "home-start-title", children: f("home.quickStart") }),
    /* @__PURE__ */ l.jsx("div", { className: "home-presets", children: JC.map(({ id: t, preset: n, label: o }) => /* @__PURE__ */ l.jsxs(
      Mn,
      {
        type: "button",
        className: "home-preset",
        "data-preset": t,
        onClick: () => e.create(n),
        children: [
          /* @__PURE__ */ l.jsx("span", { className: "home-format", "aria-hidden": "true", children: n ? /* @__PURE__ */ l.jsx("span", { style: { aspectRatio: `${n.width} / ${n.height}` } }) : nt("sliders-horizontal") }),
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
const U1 = v.memo(function({ project: t, host: n, thumbnails: o, date: r, disambiguate: s }) {
  Ae();
  const { id: a, width: i, height: c, layers: d, modifiedMs: u, version: p, documentId: h } = t, m = t.name || a, g = u == null ? null : new Date(u), b = s && m !== a ? `${m} (${a})` : m, w = v.useRef(null), [x, C] = v.useState(!1), [S, k] = v.useState(!1);
  v.useEffect(() => {
    x && k(!0);
  }, [x]);
  const [E, A] = v.useState(!1), O = f("home.actions", { name: b }), T = Lc(t);
  v.useLayoutEffect(() => {
    if (w.current && T) return o.watch(w.current, a, T);
  }, [o, T, a, h, p, u, i, c]);
  const L = () => n.duplicate(a, t.name ?? null), M = () => n.export(a), H = () => n.open(a), z = () => n.remove(a, t.name ?? null), _ = /* @__PURE__ */ l.jsx(
    bn,
    {
      type: "button",
      className: "home-menu",
      variant: "default",
      size: 30,
      title: O,
      "aria-label": O,
      "aria-haspopup": "menu",
      autoFocus: x,
      "aria-expanded": x ? void 0 : !1,
      onClick: x ? void 0 : () => C(!0),
      onKeyDown: ($) => {
        $.key === "ArrowDown" && !S && ($.preventDefault(), $.currentTarget.click());
      },
      children: nt("dots-three")
    }
  );
  return /* @__PURE__ */ l.jsxs(
    "article",
    {
      className: "home-card",
      "data-home-project": a,
      onPointerEnter: ($) => A($.pointerType === "mouse"),
      onPointerLeave: () => A(!1),
      children: [
        /* @__PURE__ */ l.jsxs(Mn, { type: "button", className: "home-open", title: b, "aria-label": f("home.open", { name: b }), onClick: H, children: [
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
        E && /* @__PURE__ */ l.jsx("div", { className: "home-quick", children: /* @__PURE__ */ l.jsx(bn.Group, { "aria-label": O, children: [
          ["open", "folder-open", f("projects.openLabel"), H],
          ["duplicate", "copy", f("home.duplicate"), L],
          ["export", "export", f("export.openButton"), M],
          ["delete", "trash", f("common.delete"), z]
        ].map(([$, q, F, I]) => /* @__PURE__ */ l.jsx(
          bn,
          {
            "data-home-quick": $,
            type: "button",
            tabIndex: -1,
            title: F,
            "aria-label": F,
            variant: "default",
            size: 32,
            onClick: I,
            children: nt(q)
          },
          $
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
            children: f("home.useTemplate")
          }
        ),
        /* @__PURE__ */ l.jsx("div", { className: "home-actions", children: x ? /* @__PURE__ */ l.jsxs(zn, { position: "bottom-end", shadow: "md", opened: S, onChange: k, withinPortal: !0, returnFocus: !0, children: [
          /* @__PURE__ */ l.jsx(zn.Target, { children: _ }),
          /* @__PURE__ */ l.jsxs(zn.Dropdown, { children: [
            /* @__PURE__ */ l.jsx(zn.Item, { "data-home-action": "open", leftSection: nt("folder-open"), onClick: H, children: f("projects.openLabel") }),
            /* @__PURE__ */ l.jsx(zn.Item, { "data-home-action": "duplicate", leftSection: nt("copy"), onClick: L, children: f("home.duplicate") }),
            /* @__PURE__ */ l.jsx(zn.Item, { "data-home-action": "rename", leftSection: nt("pencil-simple"), onClick: () => n.rename(a, t.name ?? null), children: f("projects.rename") }),
            /* @__PURE__ */ l.jsx(zn.Item, { "data-home-action": "export", leftSection: nt("export"), onClick: M, children: f("export.openButton") }),
            /* @__PURE__ */ l.jsx(zn.Divider, {}),
            /* @__PURE__ */ l.jsx(zn.Item, { "data-home-action": "delete", leftSection: nt("trash"), color: "red", onClick: z, children: f("common.delete") })
          ] })
        ] }) : _ })
      ]
    }
  );
});
function W1({ model: e, host: t, thumbnails: n, root: o }) {
  Ae();
  const r = v.useSyncExternalStore(e.subscribe, e.snapshot), { visible: s, query: a, sort: i, templatesOnly: c, list: d, more: u, loading: p, error: h, legacy: m } = r, g = v.useRef(!0), b = Eo(), w = v.useMemo(() => new Intl.DateTimeFormat(
    b === "pseudo" ? "en" : b,
    { dateStyle: "medium", timeStyle: "short" }
  ), [b]), x = v.useMemo(() => {
    const E = /* @__PURE__ */ new Set(), A = /* @__PURE__ */ new Set();
    for (const O of d?.projects ?? []) {
      const T = O.name || O.id;
      E.has(T) && A.add(T), E.add(T);
    }
    return A;
  }, [d]);
  if (v.useLayoutEffect(() => {
    if (!s) return;
    g.current || (o.scrollTop = e.scrollTop), g.current = !1;
    const E = () => {
      e.scrollTop = o.scrollTop;
    };
    return o.addEventListener("scroll", E), () => o.removeEventListener("scroll", E);
  }, [s, e, o, a, i, c]), !s) return null;
  const C = d !== null && !d.projects.length && !d.unreadable.length && !h && !p, S = C && !a.trim() && !c, k = !!a.trim() || c;
  return /* @__PURE__ */ l.jsxs("div", { className: "home-content", "data-first-use": S || void 0, children: [
    /* @__PURE__ */ l.jsxs("header", { className: "home-heading", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx("h1", { children: S ? f("home.welcome") : f("home.title") }),
        S && /* @__PURE__ */ l.jsx("p", { children: f("home.welcomeHelp") })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "home-heading-actions", children: [
        /* @__PURE__ */ l.jsx(rE, {}),
        /* @__PURE__ */ l.jsx(
          ne,
          {
            id: "empty-create",
            type: "button",
            className: "button button-primary",
            variant: "filled",
            leftSection: nt("plus"),
            onClick: () => t.create(null),
            children: f("editor.createProject")
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ l.jsx(q1, { host: t }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-columns", children: [
      /* @__PURE__ */ l.jsxs("section", { className: "home-gallery", "aria-labelledby": "home-projects-title", "aria-busy": p, children: [
        /* @__PURE__ */ l.jsxs("div", { className: "home-toolbar", children: [
          /* @__PURE__ */ l.jsx("h2", { id: "home-projects-title", children: f("home.projects") }),
          /* @__PURE__ */ l.jsx(
            Qe,
            {
              id: "home-search",
              type: "search",
              autoComplete: "off",
              leftSection: nt("magnifying-glass"),
              placeholder: f("home.search"),
              "aria-label": f("home.search"),
              value: a,
              onChange: (E) => e.setQuery({ query: E.currentTarget.value })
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
                children: f("home.filter")
              }
            ),
            /* @__PURE__ */ l.jsx(
              Po,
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
          /* @__PURE__ */ l.jsx(ne, { type: "button", variant: "default", onClick: () => {
            e.refresh();
          }, children: f("home.retry") })
        ] }),
        C && /* @__PURE__ */ l.jsxs("div", { className: "home-message", children: [
          nt(k ? "magnifying-glass" : "folder-open"),
          /* @__PURE__ */ l.jsx("p", { children: k ? f("home.noResults") : f("home.empty") }),
          k && /* @__PURE__ */ l.jsx(
            ne,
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
          d?.unreadable.map(({ id: E, reason: A }) => /* @__PURE__ */ l.jsxs("article", { className: "home-card home-unreadable", "data-home-unreadable": E, "aria-disabled": "true", children: [
            nt("warning-circle"),
            /* @__PURE__ */ l.jsx("strong", { children: E }),
            /* @__PURE__ */ l.jsx("span", { children: f("projects.unreadable") }),
            /* @__PURE__ */ l.jsx("small", { children: A })
          ] }, E)),
          d?.projects.map((E) => /* @__PURE__ */ l.jsx(
            U1,
            {
              project: E,
              disambiguate: x.has(E.name || E.id),
              host: t,
              thumbnails: n,
              date: w
            },
            E.id
          ))
        ] }),
        u && /* @__PURE__ */ l.jsx(
          ne,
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
      /* @__PURE__ */ l.jsx(H1, { host: t, first: S })
    ] })
  ] });
}
function K1(e) {
  He("studio-home", e.root, /* @__PURE__ */ l.jsx(W1, { ...e }));
}
function Fp(e, t, n) {
  let o = -1, r = -1;
  for (const s of e) {
    if (s.y >= n) break;
    s.y + s.height <= t || (o < 0 && (o = s.index), r = s.index);
  }
  return o < 0 ? null : { first: o, last: r };
}
function G1(e, t) {
  if (!e.length) return null;
  const n = t.y, o = t.y + t.height, r = Fp(e, n, o), s = (p) => {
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
  const i = e.length - 1, c = e.findIndex((p) => p.y >= o), d = r ? { first: Math.max(0, r.first - 1), last: Math.min(i, r.last + 1) } : c < 0 ? { first: i, last: i } : { first: Math.max(0, c - 1), last: c }, u = Fp(e, n - t.height, o + t.height) ?? d;
  return {
    visible: a,
    near: d,
    mounted: { first: Math.min(d.first, u.first), last: Math.max(d.last, u.last) }
  };
}
function oy(e, t, n) {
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
function Y1(e) {
  const { view: t, window: n, density: o } = e, r = e.zoom * o, s = t.y + t.height / 2, a = ({ slot: u }) => Math.max(0, u.y - s, s - u.y - u.height), i = (u, p) => p !== null && u.index >= p.first && u.index <= p.last, c = [...e.pages].sort((u, p) => a(u) - a(p) || u.slot.index - p.slot.index), d = [[], [], [], []];
  for (const u of c) {
    const { slot: p, shown: h } = u, m = i(p, n.visible);
    if (!m && !i(p, n.near)) continue;
    const g = yv(u, r), b = { pageId: u.pageId, scale: g, region: null, idle: !m && !e.moving }, w = h.current && h.scale !== null;
    if (e.moving) {
      h.scale === null && d[m ? 0 : 3].push(b);
      continue;
    }
    if (!m) {
      (!w || h.scale !== g) && d[3].push(b);
      continue;
    }
    if (w || d[0].push(b), e.regions && bv(g, r)) {
      const x = oy(u, p, t), C = x && xv(u, x, r, Math.round(e.margin * o));
      x && C && !h.sharp(C, x) && d[1].push({ pageId: u.pageId, scale: C.scale, region: C, idle: !1 });
    }
    w && h.scale !== g && d[h.scale < g ? 1 : 2].push(b);
  }
  return d.flat();
}
const X1 = 2;
class J1 {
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
      if (t.idle ? this.running.size > 0 || !this.quiet() : this.running.size >= X1) break;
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
const Xs = [500, 1e3, 2e3, 4e3, 8e3], Z1 = 100;
class Q1 {
  failures = /* @__PURE__ */ new Map();
  /** Records a failed request. Returns the time of the next try, or null for none. */
  failed(t, n, o, r) {
    const s = (this.failures.get(t)?.count ?? 0) + 1;
    this.failures.delete(t), this.failures.set(t, { page: n, count: s, at: o + (Xs[s - 1] ?? 0), final: r });
    for (const a of this.failures.keys()) {
      if (this.failures.size <= Z1) break;
      this.failures.delete(a);
    }
    return this.next(t);
  }
  /** When a request can be sent: 0 for one that has not failed, null for never. */
  next(t) {
    const n = this.failures.get(t);
    return n ? n.final || n.count > Xs.length ? null : n.at : 0;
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
const eN = 64 * 1024 * 1024;
class tN {
  entries = /* @__PURE__ */ new Map();
  pages = /* @__PURE__ */ new Map();
  limit;
  createUrl;
  revokeUrl;
  total = 0;
  names = 0;
  constructor(t = {}) {
    this.limit = t.limit ?? eN, this.createUrl = t.createUrl ?? ((n) => URL.createObjectURL(n)), this.revokeUrl = t.revokeUrl ?? ((n) => URL.revokeObjectURL(n));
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
const nN = 132, oN = 96;
function Ua(e, t, n, o) {
  const r = document.createElement("button");
  r.type = "button", r.className = `page-stack-button ${e}`;
  const s = document.createElement("i");
  return s.className = `ph ${t}`, s.setAttribute("aria-hidden", "true"), r.append(s), o && r.append(o), r.addEventListener("click", (a) => {
    a.stopPropagation(), n();
  }), r;
}
function Ns(e, t) {
  e.title !== t && (e.title = t, e.setAttribute("aria-label", t));
}
function Wa(e, t, n, o, r) {
  e.style.left = `${t}px`, e.style.top = `${n}px`, o !== void 0 && (e.style.width = `${o}px`), r !== void 0 && (e.style.height = `${r}px`);
}
class gn {
  constructor(t, n) {
    this.root = t, this.host = n, this.queue = new J1({
      quiet: () => !n.loading() && this.viewNow?.moving === !1,
      onIdle: () => this.drawState()
    }), this.add = Ua("page-add-below", "ph-plus", () => n.addAt(this.layoutNow?.stack.slots.length ?? 0), " ");
  }
  root;
  host;
  store = new tN();
  queue;
  mounted = /* @__PURE__ */ new Map();
  add;
  layoutNow = null;
  viewNow = null;
  retries = new Q1();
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
    Ns(this.add, this.host.text("addTitle", 0));
    const r = this.host.text("add", 0);
    this.add.lastChild.textContent !== r && (this.add.lastChild.textContent = r);
    const s = t.stack.slots[t.stack.slots.length - 1], a = Math.max(140, s?.width ?? t.width);
    Wa(this.add, (t.width - a) / 2, t.stack.addY, a);
  }
  /**
   * States the pages that a project has now. With `listed` they are its page
   * list: each other page of the project is gone and gives its pictures back.
   */
  note(t, n, o, r) {
    const s = /* @__PURE__ */ new Set();
    for (const i of n) {
      const c = gn.key(t, i.pageId);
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
    const r = G1(o, t.rect);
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
      d && !c.inView && this.retries.seen(gn.key(n.project, c.pageId)), c.inView = d;
    }
    (i || [...this.mounted.values()].some((c) => this.hasActions(c) && !c.actions.parentElement)) && this.order(), this.request(n, t, r);
  }
  /** The stored pixels of a page as it is now, or newer than its page list: the URL and the scale, or null. */
  held(t, n, o) {
    const r = gn.key(t, n), s = this.store.best(r, o), a = this.store.content(r);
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
    return t.name === null || t.slot.width >= nN;
  }
  mount(t, n) {
    const { pageId: o } = t, r = () => this.mounted.get(o)?.slot.index ?? t.index, s = n.stack.slots.length, a = o === n.active;
    let i = null;
    s > 1 && (i = document.createElement("div"), i.className = a ? "page-name active" : "page-name");
    const c = document.createElement("div");
    c.className = "page-actions";
    const d = Ua("page-duplicate", "ph-copy", () => this.host.duplicate(o)), u = Ua("page-add-after", "ph-plus", () => this.host.addAt(r() + 1));
    c.append(d, u);
    const p = t.index < s - 1 ? Ua("page-insert", "ph-plus", () => this.host.addAt(r() + 1)) : null;
    let h = null;
    a || (h = document.createElement("button"), h.type = "button", h.className = "page-ghost", h.dataset.pageId = o, h.addEventListener("click", (g) => {
      g.stopPropagation(), this.host.show(o);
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
      t.name.textContent !== a && (t.name.textContent = a), Wa(t.name, n.x, r);
    }
    this.hasActions(t) || t.actions.remove(), Ns(t.duplicate, this.host.text("duplicate", s)), Ns(t.addAfter, this.host.text("addAfter", s)), t.actions.style.top = `${r}px`, t.actions.style.right = `${o.width - n.x - n.width}px`, t.insert && (Ns(t.insert, this.host.text("insert", s)), Wa(t.insert, o.width / 2 - 12, n.y + n.height + 8)), t.ghost && (Ns(t.ghost, this.host.text("show", s)), Wa(t.ghost, n.x, n.y, n.width, n.height));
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
      const h = gn.key(r, u.pageId);
      this.showStored(u, h, n);
      const m = this.store.content(h), g = (b) => b !== null && b.content === m;
      s.push({
        pageId: u.pageId,
        width: p.width,
        height: p.height,
        slot: u.slot,
        shown: {
          scale: u.base?.scale ?? null,
          current: g(u.base),
          sharp: (b, w) => g(u.region) && Math.abs(u.region.scale - b.scale) <= b.scale * 1e-9 && Sv(u.region.region, w, p, 0.5 / b.scale)
        }
      }), u.region && !n.moving && !oy(p, u.slot, n.rect) && this.dropRegion(u);
    }
    const i = Y1({
      pages: s,
      window: o,
      view: n.rect,
      zoom: n.zoom,
      density: n.density,
      moving: n.moving,
      regions: this.host.regions(),
      margin: oN
    }), c = [], d = Date.now();
    for (const u of i) {
      const p = a.get(u.pageId), h = gn.key(r, u.pageId), m = this.store.content(h);
      if (m === null) continue;
      const { region: g, scale: b } = u, w = [h, m, b, ...g ? [g.x, g.y, g.w, g.h] : []].join(`
`), x = this.retries.next(w);
      if (x !== null) {
        if (x > d) {
          this.lookAgain(x);
          continue;
        }
        c.push({
          key: w,
          idle: u.idle,
          run: async (C) => {
            let S;
            try {
              S = await this.host.fetch(r, p, b, g, C);
            } catch (E) {
              if (C.aborted) return;
              const A = this.retries.failed(w, h, Date.now(), this.host.refused(E));
              A !== null && this.lookAgain(A);
              return;
            }
            if (C.aborted) return;
            const k = this.store.answered(h, m, S.revision);
            S.revision !== null && k !== null && k !== this.store.content(h) && this.host.outdated(r), k !== null && (g ? await this.showRegion(u.pageId, h, k, g, S.blob, C) : this.store.put(h, k, b, S.blob) !== null && this.arrived(u.pageId, h));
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
    o?.ghost && this.viewNow && this.layoutNow && n === gn.key(this.layoutNow.project, t) && this.showStored(o, n, this.viewNow);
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
const rN = {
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
}, sN = {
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
function aN({ title: e, initiallyOpen: t, bodyElement: n }) {
  Ae();
  const o = `section-${e}`, [r, s] = v.useState(() => {
    const c = Is(o);
    return c === "open" || c !== "closed" && t ? e : null;
  }), a = rN[e], i = a ? f(a) : e;
  return /* @__PURE__ */ l.jsx(
    De,
    {
      value: r,
      onChange: (c) => {
        s(c), us(o, c ? "open" : "closed");
      },
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "dock-accordion",
      classNames: { item: "dock-section", control: "dock-section-control", panel: "dock-section-panel", content: "dock-section-content" },
      children: /* @__PURE__ */ l.jsxs(De.Item, { value: e, children: [
        /* @__PURE__ */ l.jsx(De.Control, { children: /* @__PURE__ */ l.jsxs(Se, { gap: "xs", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsx("span", { className: "dock-section-icon", children: /* @__PURE__ */ l.jsx("i", { className: `ph ${sN[e] ?? "ph-sliders-horizontal"}`, "aria-hidden": "true" }) }),
          /* @__PURE__ */ l.jsx(J, { component: "span", className: "dock-section-heading", children: i })
        ] }) }),
        /* @__PURE__ */ l.jsx(De.Panel, { children: /* @__PURE__ */ l.jsx("div", { ref: (c) => {
          c && n.parentElement !== c && c.append(n);
        } }) })
      ] })
    }
  );
}
let iN = 0;
function lN(e, t, n) {
  const o = document.createElement("div");
  o.className = "dock-section-host", e.append(o);
  const r = document.createElement("div");
  r.className = "dock-section-body";
  const s = `inspector-section-${++iN}`, a = He(
    s,
    o,
    /* @__PURE__ */ l.jsx(aN, { title: t, initiallyOpen: n, bodyElement: r })
  );
  return {
    body: r,
    destroy() {
      a(), o.remove();
    }
  };
}
const cN = Qi().catch((e) => ({ error: e })), dN = Ih().catch(() => null), uN = Pw();
function Au(e) {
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
let y = Au(null);
function Lu(e) {
  return {
    state: Au(e),
    layerQuery: "",
    historySnapshot: null,
    activeDock: "layers",
    templateDraft: null,
    canvasDrafts: /* @__PURE__ */ new Map(),
    thumbnailRevision: 0
  };
}
const ue = new ME(), Mt = new XC(), Jr = /* @__PURE__ */ new Map(), Wn = [];
let ad = 0;
Mt.onSettled = (e) => {
  !e.ok && !e.superseded && ad++, Wn.push({
    label: e.label,
    ok: e.ok,
    superseded: e.superseded,
    at: performance.now() - e.waitedMs,
    waitedMs: e.waitedMs,
    ranMs: e.ranMs,
    previewSettledAt: null
  }), Wn.length > 50 && Wn.shift(), iy();
};
function id(e, t) {
  $w(e, t);
}
let ld = !1, Js = !1, ry = 0, sy = 0;
function ay() {
  Js = !0, sy = ry;
}
let Ka = null;
Mt.onActiveChange = (e, t) => {
  e && !ld && (Js = !1, t || (Ka = wf() === "error" ? xf() : null)), ld = e, !t && (e ? (Js || Tw("info"), id("ph-circle-notch", "save.working")) : wf() !== "error" && (Ka !== null && xf() === Ka && he(""), Ka = null, id("ph-check-circle", "save.allChangesSaved")));
};
function fN() {
  for (let e = Wn.length - 1; e >= 0; e--) {
    const t = Wn[e];
    if (t && t.previewSettledAt === null) {
      t.previewSettledAt = performance.now();
      break;
    }
  }
  iy();
}
const pN = new URLSearchParams(window.location.search).has("perf");
window.__assemblashPerf = Wn;
function iy() {
  if (!pN) return;
  let e = document.getElementById("assemblash-perf");
  e || (e = document.createElement("div"), e.id = "assemblash-perf", e.setAttribute(
    "style",
    "position:fixed;bottom:8px;left:8px;z-index:9999;font:11px/1.5 ui-monospace,monospace;background:rgba(0,0,0,.82);color:#eee;padding:6px 9px;border-radius:6px;pointer-events:none;white-space:pre"
  ), document.body.append(e));
  const t = Wn[Wn.length - 1], n = t && t.previewSettledAt !== null ? `${Math.round(t.previewSettledAt - t.at)}ms` : "…";
  e.textContent = t ? `${t.label}: waited ${t.waitedMs}ms, ran ${t.ranMs ?? "–"}ms, settled ${n}
queue ${Mt.size}, records ${Wn.length}` : "no interactions yet";
}
const $u = "#3366cc";
function hN(e) {
  return typeof e == "string" ? e : null;
}
const ly = "#111111", cy = 2, mN = ["rect", "ellipse"];
function gN(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.shape;
    if (typeof n == "string") return n;
  }
  return null;
}
function _p(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
function Bp(e) {
  if (e.type !== "image") return null;
  const t = e.crop;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t, o = n.x, r = n.y, s = n.width, a = n.height;
    if (typeof o == "number" && typeof r == "number" && typeof s == "number" && typeof a == "number")
      return { x: o, y: r, width: s, height: a };
  }
  return null;
}
function vN(e) {
  return e.type !== "image" && e.type !== "svg" ? null : (y.document?.assets ?? []).find((t) => t.id === e.asset) ?? null;
}
let Vt = null, Du = 0, St = null, qo = [], wn = null, Zs = null;
function Z(e) {
  const t = document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Vp(e) {
  const t = document.createElement("span");
  return t.dataset.i18n = e, t.textContent = f(e), t;
}
const pt = bE(), Uo = s1(Z("command-palette-root"));
let Qs = "", yn = null, Zr = "layers", Cr = null;
const yN = p1(Z("structure-panel"), {
  document: null,
  selectedIds: [],
  query: Qs,
  history: yn,
  dock: Zr
}, {
  setQuery(e) {
    Qs = e, Rt();
  },
  select(e, t) {
    y.selection = t ? y.selection.includes(e) ? y.selection.filter((n) => n !== e) : [...y.selection, e] : [e], Rt(), ct(), rt(), window.matchMedia("(max-width: 720px)").matches && zu()?.type !== "text" && $n(!1);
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
    Cr = e && eo("drag", Le(Me(e)).map(({ layer: t }) => t.id));
  },
  dragEnds() {
    Cr && rn.delete(Cr), Cr = null;
  },
  reorder(e, t, n) {
    const o = Cr;
    if (Cr = null, !o) return;
    rn.delete(o);
    const r = { ...o, ids: [e, t], seen: new Map([e, t].map((a) => [a, o.seen.get(a) ?? ""])), checked: null }, s = n.at === "root" ? { at: "root", index: n.index } : { at: "in", parent: n.parent, index: n.index };
    to(r, () => {
      ye("reorder layer", { op: "reorder", id: e, to: s });
    });
  },
  presses: {
    down: (e) => Qr.down(e),
    click: (e) => Qr.click(e)
  },
  undo() {
    j.undo.click();
  },
  redo() {
    j.redo.click();
  },
  showDock(e) {
    Lo(e);
  },
  contextMenu(e, t, n) {
    ct(), rt(), ia(t, n);
  }
});
function dy() {
  return j.canvas.dataset.view !== "moving" && j.canvas.dataset.view !== "loading" && !y.drag && !St && !y.editingText && !j.overlay.querySelector(".selection-marquee");
}
ax(dy);
ix(() => Mt.active);
const Dt = F1(Z("context-menu-root")), j = {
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
}, Qr = NC(
  (e) => e instanceof Element ? e.closest("[data-selection-action]") : null,
  eP,
  () => {
    Yu(), Rt();
  }
), Oi = EC(Z("selection-tools-root"), j.stageViewport, bs, Qr);
Mw(
  j.statusChromeRoot,
  (e) => {
    by(e);
  },
  (e) => {
    Rh(vy, e), zh(null);
  }
);
Iw(Z("agents-indicator-root"));
const Ao = LE({
  openProject: (e) => Ji(e),
  search: () => {
    Ve("search", async () => {
      await Zl(void 0, !0);
    }, "read");
  },
  openPageSet: (e) => {
    Yt(), Ve("open page set", () => wP(e), "read");
  },
  openChanged: (e) => {
    const t = j.projectMenu.parentElement, n = j.projectMenu.contains(document.activeElement);
    t.toggleAttribute("data-open", e), j.projectAdd.setAttribute("aria-expanded", String(e)), !e && n && j.projectAdd.focus();
  }
}, document.querySelector(".project-combobox"));
j.projectAdd.addEventListener("click", () => Ao.setOpen());
j.projectMenu.addEventListener("keydown", (e) => {
  e.key !== "Escape" || !j.projectMenu.parentElement.hasAttribute("data-open") || (e.preventDefault(), e.stopPropagation(), Ao.setOpen(!1), j.projectAdd.focus());
});
j.projectMenu.addEventListener("focusout", (e) => {
  if (!j.projectMenu.parentElement.hasAttribute("data-open")) return;
  const t = e.relatedTarget;
  !(t instanceof Node) || j.projectMenu.contains(t) || j.projectAdd.contains(t) || Ao.setOpen(!1);
});
const bN = aE(), Bo = lE(), uy = pE();
function xa(e, t, n, o) {
  bN.request(e, t, n, o);
}
function he(e, t = "info") {
  Rw(e, t);
}
const go = { families: [], faces: [] };
let di = null;
const uo = /* @__PURE__ */ new Map();
let Hp = "";
async function Ve(e, t, n = "write") {
  await Mt.enqueue({
    label: e,
    coalesceKey: null,
    background: n === "background",
    reads: n !== "write",
    run: async () => {
      const o = st();
      try {
        await t();
      } catch (r) {
        const s = r instanceof al;
        throw o && We(o) && (s || r instanceof Ne && r.code === "versionConflict") && await bt().then(() => {
          s && (r.pageRead = !0);
        }, () => {
        }), r;
      }
    },
    onError: (o) => It(e, o)
  });
}
function st() {
  return y.project && y.document ? { project: y.project, document: y.document.id } : null;
}
function We(e) {
  return y.project === e.project && y.document?.id === e.document;
}
function tt(e) {
  const t = ot.get(e.project);
  return t ? Ww(t, e.document) : cr(e.project) === e.document ? e.document : null;
}
function fy(e) {
  if (y.project !== e) throw new Ne("editNotSent", "edit not sent", null);
}
function wN(e) {
  if (fy(e.project), y.document && We(e)) return y.document;
  throw new Ne("editNotSentPage", "edit not sent", null);
}
function Qo(e, t, n = st(), o) {
  return n ? Na(e, ss(n, []), t, { done: o }) : Promise.resolve(!1);
}
const xN = {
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
function ms(e) {
  const t = mv(e);
  if (t) return t;
  const n = xN[e.code];
  return n ? f(n) : `${e.message} (${e.code})`;
}
function py(e) {
  return f(e.pageRead ? "errors.connectionCut" : "errors.connectionCutUnknown");
}
function It(e, t) {
  ay(), id("ph-warning-circle", "save.needsAttention"), t instanceof Ne ? he(ms(t), "error") : t instanceof sf ? he(f("fonts.noneInstalled"), "error") : t instanceof Oh ? he(Hv(t), "error") : t instanceof al ? he(py(t), "error") : he(f("errors.unexpected", { message: String(t) }), "error");
}
Z("add-template-section").append(Z("templates-mantine-mount"));
const Zn = zE({
  project: () => y.project,
  document: () => y.document,
  say: he,
  guard: ys,
  refresh: () => bt()
}), xn = new B1(), _s = new ny(j.canvasEmpty), es = YC({
  project: () => y.project,
  document: () => y.document,
  say: he,
  guard: Ve,
  refresh: () => bt(),
  fontsChanged: (e) => {
    Dw(e.families.length);
    const t = JSON.stringify(e);
    di !== null && di !== t && (_s.invalidate(), Go.invalidate()), di = t, go.families = [...e.families], go.faces = [...e.faces], rt();
  }
}, Z("fonts-mantine-mount")), SN = es.reload().catch(() => {
  di = "";
}), hy = bC({
  project: () => y.project,
  document: () => y.document,
  pageSet: () => {
    const e = ue.active?.group;
    return e ? { set: e.set, count: e.count } : null;
  },
  say: he,
  // An export writes a file and does not change the project.
  guard: (e, t) => Ve(e, t, "read")
}), my = QC({
  create: async (e, t, n, o) => {
    let r = !1;
    return await Ve("create", async () => {
      lf() && (await zw(e, t, n, o, e), r = !0, await Mb(e) && he(f("projects.created", { id: e })));
    }), r;
  }
}), cd = Ok({ say: he });
K1({
  root: j.canvasEmpty,
  model: xn,
  thumbnails: _s,
  host: {
    create: (e) => my.open(e),
    open: Ji,
    duplicate: cf,
    rename: Rb,
    remove: Ab,
    export: (e) => {
      Ve("export project", async () => {
        await Ra(e), ue.active?.id === e && y.project === e && y.document && hy.open();
      }, "read");
    },
    fonts: () => {
      Ve("fonts", () => sr(), "read");
    },
    agents: () => {
      cd.open();
    },
    copyConfig: () => {
      cd.copyConfig();
    }
  }
});
j.agents.addEventListener("click", () => {
  pt.isOpen() && pt.close();
}, { capture: !0 });
const gy = "assemblash-follow-v1";
function ea() {
  return $h(gy) !== "off";
}
function jN(e = "settings-agents") {
  j.settingFollow.checked = ea();
  const t = Eo(), n = t === "pseudo" ? "en" : t;
  j.settingLanguage.value = n, pt.open(e, { follow: ea(), language: n });
}
j.settings.addEventListener("click", () => jN());
j.settingLanguage.value = Eo();
j.settingLanguage.addEventListener("change", () => {
  Xx(j.settingLanguage.value);
});
Kx(() => {
  vr();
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
  const e = j.canvasImage.dataset.previewName;
  e && (j.canvasImage.alt = f("canvas.previewAlt", { name: e })), y.document && (j.version.textContent = ge(Ie(y.document)), zd(
    `${ge(Math.round(y.document.canvas.width))} × ${ge(Math.round(y.document.canvas.height))}`
  ), ls());
});
j.settingFollow.addEventListener("change", () => {
  Rh(gy, j.settingFollow.checked ? "on" : "off"), j.settingFollow.checked && Hn(!0);
});
j.settingsFontsOpen.addEventListener("click", () => {
  pt.close(), Ve("fonts", () => sr(!0), "read");
});
const vy = "assemblash-update-banner-v1";
async function yy() {
  let e;
  try {
    e = await Nh();
  } catch {
    return;
  }
  Ou(e);
}
function Ou(e) {
  Pn.status(e), Bw(e), j.settingUpdateCheck.checked = e.consent === "notify", Vw(e.consent === null);
  const t = $h(vy), n = e.newer && !!e.latest && t !== e.latest;
  zh(n && e.latest ? {
    version: e.latest,
    text: f("updates.versionAvailable", { latest: e.latest, current: e.current }),
    notesUrl: e.notesUrl ?? null
  } : null);
}
async function by(e) {
  try {
    const t = await Ow(e);
    Ou(t), he(t.consent === "notify" ? f("updates.checkOn") : f("updates.checkOff"));
  } catch (t) {
    It(f("updates.saveChoiceFailed"), t), yy();
  }
}
j.settingUpdateCheck.addEventListener("change", () => {
  by(j.settingUpdateCheck.checked ? "notify" : "off");
});
j.settingsForm.addEventListener("submit", (e) => {
  e.submitter?.value === "cancel" && pt.close();
});
function Sn() {
  return ko?.ids ?? y.selection;
}
function zu() {
  if (!y.document || Sn().length !== 1) return null;
  const e = Sn()[0];
  return Le(Me(y.document)).find(({ layer: t }) => t.id === e)?.layer ?? null;
}
function ht() {
  if (!y.document) return [];
  const e = new Set(Sn());
  return Le(Me(y.document)).map(({ layer: t }) => t).filter((t) => e.has(t.id));
}
function ts(e, t = !1) {
  const n = xi(e);
  if (n && (!t || e.protected || e.readOnly)) return n;
  if (!y.document) return null;
  const o = Le(Me(y.document));
  let r = o.find((s) => s.layer.id === e.id)?.parent;
  for (; r; ) {
    const s = o.find((i) => i.layer.id === r);
    if (!s) break;
    const a = xi(s.layer);
    if (a) return a;
    r = s.parent;
  }
  return null;
}
function vt(e) {
  return ts(e) === null;
}
function dd() {
  if (!y.document || y.selection.length === 0) return !1;
  const e = Le(Me(y.document)), t = new Set(y.selection);
  return y.selection.every((n) => {
    const o = e.find((s) => s.layer.id === n);
    if (!o || !vt(o.layer) || !Wu(e, o.parent) || o.layer.transform.width <= 0 || o.layer.transform.height <= 0) return !1;
    let r = o.parent;
    for (; r; ) {
      if (t.has(r)) return !1;
      r = e.find((s) => s.layer.id === r)?.parent ?? null;
    }
    return !0;
  });
}
function kN(e, t) {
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
      i(), ia(o.x, o.y), navigator.vibrate?.(20);
    }, 550));
  });
}
let qp = null, ud;
const wy = "assemblash-pan-hint-v1";
function CN() {
  try {
    return window.sessionStorage.getItem(wy) !== null;
  } catch {
    return !1;
  }
}
function EN() {
  window.clearTimeout(ud), j.canvasHints.hidden = !0;
  try {
    window.sessionStorage.setItem(wy, "panned");
  } catch {
  }
}
function NN() {
  !y.project || qp === y.project || CN() || (qp = y.project, j.canvasHints.hidden = !1, window.clearTimeout(ud), ud = window.setTimeout(() => {
    j.canvasHints.hidden = !0;
  }, 5e3));
}
let ui = 0;
async function bt(e = null, t = !1) {
  const n = y.project;
  if (!n) return;
  const o = ++ui, r = await _l(n, e);
  if (o !== ui || y.project !== n) return;
  const s = await (t ? ua : Vd)(n, r);
  o !== ui || y.project !== n || TN(n, s);
}
const ot = /* @__PURE__ */ new Map(), nn = /* @__PURE__ */ new Map();
lx({
  wrote(e, t) {
    nn.get(e)?.wrote(t), Bo.close(e);
  },
  took: (e, t, n, o) => nn.get(e)?.took(t, n, o),
  lostWrite: (e, t) => nn.get(e)?.lostWrite(t),
  lostStep: (e, t, n) => nn.get(e)?.lost(t, n)
});
const xy = new Hw();
let ta = !1;
function Up(e, t) {
  return JSON.stringify(e?.pages.map((n) => n.pageId === t ? [n.pageId] : [n.pageId, n.width, n.height, n.revision ?? n.version]) ?? null);
}
async function _l(e, t = null) {
  const n = xy.start(e);
  let o;
  try {
    o = await Id(e);
  } catch (d) {
    throw n(!1), d;
  }
  const r = e === y.project ? y.document?.id ?? null : null, s = Up(ot.get(e), r);
  n(!0) && (ot.set(e, o), o?.undoStep !== void 0 && !nn.has(e) && nn.set(e, new cE(o)), Dd(e, o?.root ?? null), o && r && Tt.note(e, o.pages, r, !0));
  const a = ot.get(e) ?? null, i = t !== null && a?.pages.some((d) => d.pageId === t), c = qw(a, i ? t : cr(e) ?? Od(e));
  return e === y.project && (r && fa(e, tt({ project: e, document: r })), Fi(), zi(), r && !j.canvas.hidden && !kt && Up(a, r) !== s && ls()), c;
}
function gs(e, t = 0) {
  _l(e).then((n) => {
    e !== y.project || !y.document || (n !== cr(e) ? Ve("follow pages", () => bt(), "background") : Aa && PN(e, y.document.id));
  }).catch((n) => {
    t === 0 && It("pages", n);
    const o = Jo(n) ? void 0 : Xs[t];
    o !== void 0 && window.setTimeout(() => {
      e === y.project && gs(e, t + 1);
    }, o);
  });
}
let Wp = null;
function PN(e, t) {
  const n = ot.get(e)?.pages.find((r) => r.pageId === t)?.revision, o = `${e}
${t}
${n}`;
  n === void 0 || Wp === o || (Wp = o, Hn(!1, { project: e, documentId: t }));
}
function Bs() {
  Tt.doubt(), y.project && ot.get(y.project) && gs(y.project);
}
function Fu(e) {
  Tt.forget(e), ot.delete(e), nn.delete(e), Bo.close(e), xy.release(e), Dd(e, null), fa(e, null);
}
function TN(e, t) {
  y.document && y.document.id !== t.id && (IN(t.id), Ut?.keep(), y.drag && aa(y.drag), y.drag = null, y.selection = [], Kt());
  const n = tt({ project: e, document: t.id });
  fa(e, n), Od(e) !== n && il(e, n), hr(t, !0), Fi();
}
const fi = /* @__PURE__ */ new Set();
function zi() {
  if (!y.project) return;
  const e = ot.get(y.project), t = (n) => [...fi].some((o) => o.project === y.project && o.direction === n);
  e ? (Rr(j.undo, e.canUndo || t("redo")), Rr(j.redo, e.canRedo || t("undo"))) : yn && (Rr(j.undo, yn.position !== 0), Rr(j.redo, yn.position < yn.head));
}
function Rr(e, t) {
  e.disabled = !t, e.toggleAttribute("data-disabled", !t);
}
function MN(e, t) {
  const n = ot.get(e) ?? null;
  ot.set(t, n);
  const o = nn.get(e);
  o && nn.set(t, o), Dd(t, n?.root ?? null), fa(t, cr(e)), il(t, Od(e));
}
function So() {
  const e = y.project ? ot.get(y.project) : null;
  return e ? e.pages.map((t) => t.pageId) : y.document ? [y.document.id] : [];
}
function er() {
  return y.project ? cr(y.project) ?? ot.get(y.project)?.root ?? y.document?.id ?? null : null;
}
function Fi() {
  const e = y.project ? ot.get(y.project) ?? null : null, t = y.project ? cr(y.project) : null;
  Gw({
    index: Yw(e, t),
    count: e ? Math.max(e.pages.length, 1) : 1,
    busy: ta,
    open: !!(y.project && y.document)
  });
}
function Bl() {
  const e = y.project ? ot.get(y.project) : null, t = y.document;
  return e?.pages.some((n) => n.pageId === t?.id) ? e.pages : t ? [{ pageId: t.id, width: t.canvas.width, height: t.canvas.height, version: Ie(t) }] : [];
}
function Sy(e) {
  if (!y.document) return { left: 0, right: 0, top: 0, bottom: 0 };
  const t = window.devicePixelRatio || 1, { extents: n } = Bd(Bl(), y.document.id, e, e.scale, t), o = (r) => Math.ceil(r * t - 1e-6) / t;
  return { left: o(n.side), right: o(n.side), top: o(n.top), bottom: o(n.bottom) };
}
function jy(e, t) {
  return { left: e.left + t.left, right: e.right + t.right, top: e.top + t.top, bottom: e.bottom + t.bottom };
}
function IN(e) {
  const t = er();
  if (!y.document || !t || t === e || j.canvas.hidden) return;
  if (Rn(), Pa(), y.zoom === null || !y.pan || !Wo) {
    y.pan = null;
    return;
  }
  const n = Bd(Bl(), t, Wo, Wo.scale, window.devicePixelRatio || 1).slots.find((o) => o.pageId === e);
  n && (y.pan = { x: y.pan.x + n.x, y: y.pan.y + n.y });
}
const Tt = new gn(j.pageStack, {
  fetch: (e, t, n, o, r) => Ah(
    Xo(e, t.version, n, { pageId: t.pageId, encode: "fast", ...o ? { region: o } : {} }),
    r
  ),
  outdated: (e) => gs(e),
  refused: Jo,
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
    ys("show page", () => Bu(e), !1);
  },
  duplicate: (e) => {
    ta || Ry(e);
  },
  addAt: (e) => {
    ta || Iy(e > 0 ? So()[e - 1] ?? null : null);
  },
  regions: () => ns,
  loading: () => ja.pendingKey !== null || _n.pendingKey !== null
});
function ky(e) {
  const t = y.document;
  if (!y.project || !t) {
    Tt.layout(null);
    return;
  }
  const n = Bl(), o = Bd(n, t.id, e, e.scale, window.devicePixelRatio || 1), r = n === ot.get(y.project)?.pages, s = ir().bleed ? (rx(t.canvas)?.top ?? 0) * e.scale : 0, a = s >= 4 && s <= 36 ? s : 0;
  Tt.layout({ project: y.project, pages: n, listed: r, active: t.id, stack: o, width: e.width, labelRise: a });
}
function vs(e = kt !== null || jo !== 0) {
  if (!y.document || j.canvas.hidden || !Bn) return;
  const t = kt, n = t ? t.zoom / t.from : 1, o = t ? {
    x: (t.view.left - t.left - t.x) / n,
    y: (t.view.top - t.top - t.y) / n,
    width: t.view.width / n,
    height: t.view.height / n
  } : { x: Bn.left - tr.x, y: Bn.top - tr.y, width: hd.width, height: hd.height };
  Cy.draw(y.document.canvas, {
    x: -o.x * n,
    y: -o.y * n,
    scale: Bi * n,
    width: o.width * n,
    height: o.height * n
  }), Tt.look({ rect: o, zoom: Bi * n, density: window.devicePixelRatio || 1, moving: e }), Qn.viewChanged(), y.drag?.moved && as(y.drag);
}
const Cy = new Aw(Z("rulers"), Z("page-marks"));
function Ey() {
  j.workspace.classList.toggle("show-rulers", ir().rulers);
}
Ey();
Ph(() => {
  Ey(), Wo && ky(Wo), vs(), na();
});
let fd = null, Vo = null;
const vo = document.createElement("div");
vo.id = "guide-readout";
vo.setAttribute("aria-hidden", "true");
vo.hidden = !0;
document.body.append(vo);
function _u(e) {
  return Vo && We(Vo.target) ? { ...e.canvas, guides: Vo.list } : e.canvas;
}
function Ny(e, t) {
  return document.elementsFromPoint(e, t).find((n) => n instanceof HTMLElement && n.matches(".layer-hitbox, #overlay")) ?? null;
}
const Qn = new HE({
  target: st,
  isShown: (e) => We(e) && !j.canvas.hidden,
  page(e) {
    const t = j.canvas.getBoundingClientRect();
    if (!y.document || t.width === 0) return null;
    const { width: n, height: o } = y.document.canvas;
    return e === "vertical" ? { from: t.left, scale: t.width / n, size: n } : { from: t.top, scale: t.height / o, size: o };
  },
  overRuler(e, t, n) {
    if (!ir().rulers) return !1;
    const o = Z("rulers").getBoundingClientRect();
    return e === "vertical" ? t < o.left + jf : n < o.top + jf;
  },
  capture(e, t) {
    try {
      t ? j.canvas.setPointerCapture(e) : j.canvas.hasPointerCapture(e) && j.canvas.releasePointerCapture(e);
    } catch {
    }
  },
  draw(e) {
    fd = e, na();
  },
  commit(e, t) {
    const n = Py(e, t);
    n && It("edit guides", n);
  },
  click(e) {
    const t = Ny(e.clientX, e.clientY);
    if (t?.matches(".layer-hitbox")) {
      const { clientX: n, clientY: o, shiftKey: r, ctrlKey: s, metaKey: a } = e;
      t.dispatchEvent(new PointerEvent("pointerdown", { bubbles: !0, cancelable: !0, clientX: n, clientY: o, shiftKey: r, ctrlKey: s, metaKey: a }));
    } else y.selection.length && !e.shiftKey && !e.ctrlKey && !e.metaKey && (y.selection = [], Rt(), rt(), ct());
  }
});
function Py(e, t) {
  if (y.document && We(t))
    try {
      const o = cx(e, _u(y.document));
      Vo = { target: t, list: o };
    } catch (o) {
      if (o instanceof Oh) return o;
      throw o;
    }
  const n = Vo;
  return e.kind === "add" && !ir().guides && rl("guides"), na(), ye("edit guides", (o) => Uw(e, o.canvas), void 0, t).finally(() => {
    Vo === n && (Vo = null, na());
  }), null;
}
function na() {
  j.overlay.querySelectorAll(".guide-grip").forEach((c) => c.remove());
  const e = y.document, t = st();
  if (vo.hidden = !fd, !e || !t) return Cp(null);
  const n = _u(e), o = Ad(n), r = fd, s = r?.guide ? o.filter((c) => JSON.stringify(c) !== JSON.stringify(r.guide)) : o;
  Cy.drawGuides(n, s, r && r.position !== null ? { axis: r.axis, position: r.position } : null), r && (vo.textContent = r.position !== null ? f("guides.readout", { position: ge(r.position) }) : f(r.guide ? "guides.releaseRemoves" : "guides.releaseCancels"), vo.style.left = `${r.pointer.x + 14}px`, vo.style.top = `${r.pointer.y + 14}px`);
  const { rulers: a, guides: i } = ir();
  if (a && i) {
    const c = j.overlay.querySelector(".handle-box");
    for (const d of s.filter((u) => Ld(n, u))) {
      const u = document.createElement("div");
      u.className = `guide-grip guide-grip-${d.axis}`, u.dataset.position = String(d.position), u.style.setProperty("--at", Hh(n, d)), u.append(document.createElement("span")), u.addEventListener("pointerdown", (p) => Qn.begin(p, d.axis, d));
      for (const p of ["dblclick", "contextmenu"])
        u.addEventListener(p, (h) => {
          if (!(h instanceof MouseEvent)) return;
          h.preventDefault(), h.stopPropagation();
          const { clientX: m, clientY: g } = h;
          Ny(m, g)?.dispatchEvent(new MouseEvent(p, { bubbles: !0, cancelable: !0, clientX: m, clientY: g }));
        });
      j.overlay.insertBefore(u, c);
    }
  }
  Cp({ page: `${t.project}:${t.document}`, canvas: n });
}
Z("rulers").addEventListener("pointerdown", (e) => {
  const t = e.target instanceof Element ? e.target.closest(".ruler") : null;
  t && Qn.begin(e, t.classList.contains("ruler-top") ? "horizontal" : "vertical", null);
});
async function ys(e, t, n = !0) {
  const o = y.project;
  o && await Ve(e, async () => {
    fy(o), await t(o);
  }, n ? "write" : "read");
}
const oa = /* @__PURE__ */ new Set();
function Ty(e, t, n) {
  for (const o of oa)
    o.project === e && o.pages.join() === t.join() && (o.pages = n);
}
function My() {
  return y.project ? { project: y.project, pages: So() } : null;
}
let Nt = null, _i = null;
function Sa(e, t, n = My()) {
  if (n) {
    if (oa.add(n), n.project !== y.project) return It(e, new Ne("editNotSent", "edit not sent", null));
    ys(e, async (o) => {
      try {
        const r = t(n.pages, o);
        if (!r) return;
        ta = !0, Fi();
        const s = n.pages, a = await dx(o, await r.change, s);
        Ty(o, s, a.pages), await bt(r.show(a)), he(r.message(a));
      } finally {
        oa.delete(n), ta = !1, Fi();
      }
    });
  }
}
function Iy(e) {
  Sa("add page", (t) => ({
    change: { action: "insert", at: e === null ? 0 : t.indexOf(e) + 1 },
    show: (n) => n.pageIds[0] ?? null,
    message: (n) => f("pages.added", { index: Ay(n, n.pageIds[0]) })
  }));
}
function Ry(e, t) {
  Sa("duplicate page", () => ({
    change: { action: "duplicate", pageId: e },
    show: (n) => n.pageIds[0] ?? null,
    message: (n) => f("pages.duplicated", { index: Ay(n, n.pageIds[0]) })
  }), t);
}
async function Bu(e) {
  if (!y.project) return;
  await bt(e, !0);
  const n = So();
  he(f("pages.shown", { index: n.indexOf(er() ?? "") + 1, count: n.length }));
}
function Ay(e, t) {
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
  const t = _i ?? Nt;
  if (_i = null, !e.length || !t) return;
  const { page: n, basis: o } = t;
  Sa("add images as pages", (r, s) => ({
    change: (async () => {
      const a = [];
      for (const i of e) a.push((await Rd(s, tt({ project: s, document: n }), i)).asset.id);
      return { action: "insertImages", assets: a, at: r.indexOf(n) + 1 };
    })(),
    show: (a) => a.pageIds[0] ?? null,
    message: (a) => Ge("pages.imagesAdded", a.pageIds.length)
  }), o);
});
ux({
  previous: () => Gp(-1),
  next: () => Gp(1),
  // These name the page that the person saw, also when the action waits.
  add: () => Iy(er()),
  menuOpens: () => {
    Nt && (Nt !== _i && oa.delete(Nt.basis), Nt.content && rn.delete(Nt.content));
    const e = er(), t = My(), n = gr(st());
    Nt = e && t ? { page: e, basis: t, content: n } : null, t && oa.add(t), n && rn.add(n);
  },
  duplicate: () => {
    Nt && Ry(Nt.page, Nt.basis);
  },
  addImages: () => {
    _i = Nt, Kn.click();
  },
  moveUp: () => Kp(-1),
  moveDown: () => Kp(1),
  remove: () => {
    Nt && RN(Nt);
  }
});
function RN({ page: e, basis: t, content: n }) {
  const o = n && { ...n, seen: new Map(n.seen) };
  o && rn.add(o), Sa("remove page", (r, s) => {
    o && rn.delete(o);
    const a = r.indexOf(e), i = ot.get(s);
    if (!i || a < 0) throw new Ne("pageListChanged", "the page is not in the list", null);
    if (!window.confirm(f("pages.removeConfirm", { index: a + 1 }))) return null;
    const c = e === er() ? Lx(i, e) : null, d = o && !o.broken ? o.seen.get("page") : void 0;
    if (!d) throw new Ne("versionConflict", "the page is not known", null);
    return { change: (async () => (await $x([1, 17, 7]), { action: "removeUnchanged", pageId: e, expectedRevision: d }))(), show: () => c, message: () => f("pages.removed") };
  }, t);
}
function Kp(e) {
  if (!Nt) return;
  const { page: t, basis: n } = Nt;
  Sa("move page", (o) => {
    const r = o.indexOf(t), s = r + e;
    return r < 0 || s < 0 || s >= o.length ? null : { change: { action: "move", pageId: t, to: s }, show: () => t, message: () => f("pages.moved", { index: s + 1 }) };
  }, n);
}
function Gp(e) {
  ys("show page", async () => {
    const t = So()[So().indexOf(er() ?? "") + e];
    t && await Bu(t);
  }, !1);
}
function hr(e, t = !1) {
  y.document && e.id !== y.document.id && (nr(), Gi?.());
  const n = Ar !== null && Ie(e) === Ar.version && (Ar.revision ?? mt(e)) === mt(e), o = document.activeElement, r = ra.held() !== null && o instanceof Element && o.matches("button, summary, input[type=checkbox], input[type=radio]");
  let s = Hy(e);
  !(s && n) && !r && y.selection.length && o instanceof HTMLElement && [j.inspector, j.advancedInspector, j.positionFields].some((h) => h.contains(o)) && (o.blur(), s && (s = { ...s, text: null })), n && Uy(Ar.from, Ct(e)), e !== Yp && (Yp = e, Tn += 1, Uh());
  const a = y.document;
  y.document = e, Xu(e), Qn.pageChanged(), Yv(e);
  const i = a !== e && (!a || Ie(a) !== Ie(e) || JSON.stringify(a) !== JSON.stringify(e));
  y.project && ot.get(y.project)?.pages.find((h) => h.pageId === e.id)?.revision === void 0 && Tt.store.note(gn.key(y.project, e.id), { version: Ie(e) }, i && a?.id === e.id), ue.active && i && (ue.active.record.thumbnailRevision++, dn()), Fh(y.project, e);
  const c = new Set(Le(Me(e)).map(({ layer: h }) => h.id));
  y.selection.every((h) => c.has(h)) || (y.selection = y.selection.filter((h) => c.has(h))), j.version.textContent = ge(Ie(e)), j.canvasEmpty.hidden = !0, j.canvas.hidden = !1, j.canvasControlsRoot.hidden = !1, Sd && (Sd = !1, Io(!0, !1)), NN(), zd(
    `${ge(Math.round(e.canvas.width))} × ${ge(Math.round(e.canvas.height))}`
  ), y.slots = e.slots ?? [];
  const { drag: d } = y;
  (wn !== null || d && i) && Ie(e) !== wn && (Kt(), d && (d.previewActive = !1, d.adoptedDelta = void 0));
  const u = `${y.project ?? ""}
${e.canvas.width}
${e.canvas.height}`, p = u !== md;
  md = u, DN(e), ls(), Hu(), p ? no() : qu(), Rt(), ct(), eb(), Ut?.form.isConnected && !y.selection.length && Ut.target.project === y.project && Ut.target.document === e.id ? Ut.follow(e) : rt(s), Ly(t);
}
function Ly(e = !1) {
  !e && y.project && ot.get(y.project) && gs(y.project), AN().catch((t) => It("presets", t)), ZN().catch((t) => It("history", t));
}
let pd = 0;
async function AN() {
  if (!y.project) return;
  const e = ++pd, t = await Zw(y.project);
  e === pd && (y.presets = t);
}
const LN = 110, $y = 96, $N = 96;
let kt = null, Gn = 0, jo = 0, Bi = 1, tr = { x: 0, y: 0 }, Vu = null, hd = { width: 0, height: 0 }, Wo = null, Bn = null, md = null;
function vn() {
  j.canvas.dataset.view = kt !== null || jo !== 0 ? "moving" : ja.pendingKey !== null || _n.pendingKey !== null ? "loading" : "settled";
}
function Dy() {
  vn(), Tt.pump();
}
const ja = new vv({ onIdle: Dy }), _n = new vv({ onIdle: Dy });
let Ps = 0, Vi = null, Tn = 0, Yp = null, ns = !1, Xp = null, $s = null, Yn = null, Ko = null, pi = null;
async function Oy() {
  await Promise.all([ja.idle(), _n.idle(), Tt.idle()]);
}
function DN(e) {
  if (!y.project) return;
  const t = gn.key(y.project, e.id);
  if (pi === t) return;
  const n = pi !== null;
  if (pi = t, !n) return;
  os(), Hi(null), Yn = null;
  const o = Tt.held(y.project, e.id, mr());
  o && (Hi(o.url), Yn = { project: y.project, revision: Tn, scale: o.scale });
}
function Hi(e) {
  const t = j.canvasImage.src;
  e === null ? j.canvasImage.removeAttribute("src") : j.canvasImage.src = e, t.startsWith("blob:") && t !== e && !Tt.store.owns(t) && URL.revokeObjectURL(t);
}
function Hu(e = 0) {
  if (!y.project || !y.document) return;
  const t = y.project, n = Ie(y.document), o = Tn, r = mr(), s = Bl().length > 1 ? gn.key(t, y.document.id) : null, a = s === null ? null : Tt.store.content(s);
  Vi = r, Ps += 1;
  const i = Ps;
  ja.request(`${t}
${n}
${r}
${Ps}`, async (c) => {
    let d;
    try {
      d = await Ah(Xo(t, n, r, { encode: "fast" }), c);
    } catch (g) {
      if (c.aborted || _h(g)) return;
      e === 0 && It("preview", g);
      const b = Jo(g) ? void 0 : Xs[e];
      if (b === void 0) {
        Ps === i && !Jo(g) && (Vi = null);
        return;
      }
      window.setTimeout(() => {
        Ps === i && y.project === t && Tn === o && Hu(e + 1);
      }, b);
      return;
    }
    const u = y.document;
    if (c.aborted || y.project !== t || !u || Tn !== o)
      return;
    const { blob: p, revision: h } = d, m = s !== null && a !== null ? Tt.store.answered(s, a, h) : null;
    Hi((s !== null && m !== null ? Tt.store.put(s, m, r, p) : null) ?? URL.createObjectURL(p)), Yn = { project: t, revision: o, scale: r }, !y.drag && (wn === null || n >= wn) && Kt(), j.canvasImage.dataset.previewName = u.name ?? t, j.canvasImage.alt = f("canvas.previewAlt", { name: u.name ?? t }), Ko && !Fy() && os(), _y(), fN();
  }), vn();
}
function ON() {
  !y.document || mr() === Vi || Hu();
}
function bs() {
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
function ka(e = bs()) {
  if (!y.document) return 1;
  const t = Math.max(1, j.stageViewport.clientWidth - e.left - e.right), n = Math.max(1, j.stageViewport.clientHeight - e.top - e.bottom);
  return Math.min(
    t / y.document.canvas.width,
    n / y.document.canvas.height,
    1
  );
}
function Ca() {
  return y.zoom ?? ka();
}
function mr() {
  if (!y.document) return 1;
  const e = Math.max(1, window.devicePixelRatio || 1);
  return yv(y.document.canvas, Ca() * e);
}
function zy() {
  return Bi * (window.devicePixelRatio || 1);
}
function Fy() {
  return !ns || !y.document || j.canvas.hidden ? !1 : bv(mr(), zy());
}
function os() {
  const e = Ko;
  Ko = null, e && (e.image.remove(), URL.revokeObjectURL(e.url));
}
function _y() {
  const e = Ko;
  if (!e) return;
  const t = y.document !== null && e.project === y.project && e.revision === Tn, n = Yn !== null && Yn.project === e.project && Yn.revision === e.revision;
  e.image.hidden = !(t || n);
}
function Jp() {
  ns && (ns = !1, console.warn("the engine does not render preview regions; the editor shows the whole-canvas preview only"), os());
}
function qu() {
  if (!y.project || !y.document || j.canvas.hidden || !Fy()) {
    _n.cancel();
    const u = y.document ? mr() : 0;
    (!ns || !y.document || j.canvas.hidden || Yn !== null && Yn.scale >= u) && os(), vn();
    return;
  }
  const e = y.project, t = { width: y.document.canvas.width, height: y.document.canvas.height }, n = Ie(y.document), o = Tn, r = window.devicePixelRatio || 1, s = zy(), a = wv(t, tf(j.canvas), or()), i = a && xv(t, a, s, Math.round($N * r));
  if (!a || !i) {
    _n.cancel(), os(), vn();
    return;
  }
  const c = Ko;
  if (c && c.project === e && c.revision === o && Math.abs(c.region.scale - i.scale) <= i.scale * 1e-9 && Sv(c.region, a, t, 0.5 / i.scale)) {
    _n.cancel(), vn();
    return;
  }
  const d = [e, o, i.scale, i.x, i.y, i.w, i.h].join(`
`);
  if (d === Xp) {
    _n.cancel(), vn();
    return;
  }
  _n.request(d, async (u) => {
    let p;
    try {
      const x = await ol(
        Xo(e, n, i.scale, { region: i, encode: "fast" }),
        u
      ), C = DC(new Uint8Array(await x.slice(0, 24).arrayBuffer()));
      if (C && !hp(C, i.pixels)) {
        Jp();
        return;
      }
      p = URL.createObjectURL(x);
    } catch (x) {
      if (u.aborted || _h(x)) return;
      x instanceof Ne && x.code === "previewTooLarge" ? Xp = d : Jo(x) ? It("preview", x) : zN(d, x);
      return;
    }
    const h = document.createElement("img");
    h.id = "canvas-region", h.alt = "", h.draggable = !1, h.src = p;
    const m = await h.decode().then(() => !0, () => !1), g = u.aborted || y.project !== e || !y.document || Tn !== o, b = m && hp({ width: h.naturalWidth, height: h.naturalHeight }, i.pixels);
    if (m && !b && Jp(), g || !b) {
      URL.revokeObjectURL(p);
      return;
    }
    h.style.left = `${i.x / t.width * 100}%`, h.style.top = `${i.y / t.height * 100}%`, h.style.width = `${i.w / t.width * 100}%`, h.style.height = `${i.h / t.height * 100}%`, h.dataset.version = String(n), h.dataset.scale = String(i.scale), h.dataset.region = [i.x, i.y, i.w, i.h].join(",");
    const w = Ko;
    Ko = { project: e, revision: o, region: i, url: p, image: h }, $s = null, _y(), j.canvasImage.after(h), w && (w.image.remove(), URL.revokeObjectURL(w.url));
  }), vn();
}
function zN(e, t) {
  const n = { key: e, count: $s?.key === e ? $s.count + 1 : 1 };
  n.count === 1 && It("preview", t);
  const o = Xs[n.count - 1];
  $s = o === void 0 ? null : n, o !== void 0 && window.setTimeout(() => {
    $s === n && jo === 0 && qu();
  }, o);
}
function FN() {
  y.document && wv(y.document.canvas, tf(j.canvas), or()) && ON(), qu();
}
function Rt() {
  yN.setSnapshot({
    document: y.document,
    selectedIds: y.selection,
    pressed: Qr.held(),
    query: Qs,
    history: yn,
    dock: Zr,
    thumbnails: _N()
  });
}
let Zp = null, Qp = null;
function _N() {
  return y.project !== Zp && (Zp = y.project, fx(y.project)), !y.project || !y.document || (y.document !== Qp && (Qp = y.document, Uh()), Le(Me(y.document)).length > px) ? null : {
    project: y.project,
    version: Ie(y.document),
    canvas: { width: y.document.canvas.width, height: y.document.canvas.height }
  };
}
function Uu(e, t) {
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
function Wu(e, t) {
  let n = t;
  for (; n; ) {
    const o = e.find((r) => r.layer.id === n);
    if (!o || o.layer.transform.flipHorizontal || o.layer.transform.flipVertical) return null;
    n = o.parent;
  }
  return Uu(e, t);
}
function ct() {
  Oi.reposition();
  for (const c of [...j.overlay.children])
    (!y.editingText || !c.matches(".inline-text-editor, .inline-text-warning")) && c.remove();
  if (na(), !y.document) return;
  const { width: e, height: t } = y.document.canvas, n = Le(Me(y.document)), o = n.flatMap(({ layer: c, parent: d }) => {
    const u = Wu(n, d);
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
      u.shiftKey || u.ctrlKey || u.metaKey ? y.selection = y.selection.includes(c.layer.id) ? y.selection.filter((p) => p !== c.layer.id) : [...y.selection, c.layer.id] : y.selection.includes(c.layer.id) || (y.selection = [c.layer.id]), Rt(), rt(), ct();
    }), d.addEventListener("dblclick", (u) => {
      u.stopPropagation(), rr(c.layer.id);
    }), d.addEventListener("contextmenu", (u) => {
      u.preventDefault(), y.selection.includes(c.layer.id) || (y.selection = [c.layer.id]), Rt(), rt(), ct(), ia(u.clientX, u.clientY);
    }), kN(d), j.overlay.append(d);
  }
  const r = o.filter(({ layer: c }) => y.selection.includes(c.id));
  if (r.length === 0) return;
  Zu(r.map(({ layer: c }) => c.id));
  const s = r.length === 1 ? {
    x: r[0].x,
    y: r[0].y,
    width: r[0].width,
    height: r[0].height
  } : zl(r.map((c) => ({
    x: c.x,
    y: c.y,
    width: c.width,
    height: c.height,
    rotation: c.layer.transform.rotation ?? 0
  }))), a = document.createElement("div");
  if (a.className = "handle-box", a.style.left = `${s.x / e * 100}%`, a.style.top = `${s.y / t * 100}%`, a.style.width = `${s.width / e * 100}%`, a.style.height = `${s.height / t * 100}%`, a.style.transformOrigin = "center", r.length === 1 && (a.style.transform = `rotate(${r[0]?.layer.transform.rotation ?? 0}deg)`), a.dataset.ids = y.selection.join(","), a.addEventListener("contextmenu", (c) => {
    c.preventDefault(), c.stopPropagation(), ia(c.clientX, c.clientY);
  }), r.every(({ layer: c }) => vt(c))) {
    a.addEventListener("pointerdown", (d) => Pc(d, r, "move")), a.addEventListener("dblclick", (d) => {
      d.stopPropagation();
      const u = r.length === 1 && r[0]?.layer.type === "text" ? r[0].layer : null;
      u && rr(u.id);
    }), dd() || (a.title = f("canvas.resizeUnavailable"));
    for (const d of dd() ? ["nw", "n", "ne", "e", "se", "s", "sw", "w"] : []) {
      const u = document.createElement("button");
      u.type = "button", u.className = `resize-handle handle-${d}`, u.dataset.handle = d, u.dataset.resizeHandle = d, u.setAttribute("aria-label", f("canvas.resizeHandle", { handle: d })), u.title = f("canvas.resizeHelp"), u.setAttribute("aria-description", u.title), u.dataset.i18nAttr = "title:canvas.resizeHelp;aria-description:canvas.resizeHelp", u.addEventListener("pointerdown", (p) => {
        p.stopPropagation(), Pc(p, r, "resize", d);
      }), a.append(u);
    }
    const c = document.createElement("button");
    c.type = "button", c.className = "rotation-handle", c.setAttribute("aria-label", f("canvas.rotateSelection")), c.dataset.i18nAttr = "aria-label:canvas.rotateSelection", c.innerHTML = '<i class="ph ph-arrow-clockwise" aria-hidden="true"></i>', c.addEventListener("pointerdown", (d) => {
      d.stopPropagation(), Pc(d, r, "rotate");
    }), a.append(c);
  } else
    a.classList.add("guarded"), a.title = r.map(({ layer: c }) => ts(c)).filter(Boolean).join("; ");
  j.overlay.append(a);
}
j.canvas.addEventListener("dblclick", (e) => {
  if (e.target !== j.canvas) return;
  const { clientX: t, clientY: n } = e;
  document.elementsFromPoint(t, n).find((o) => o.matches(".handle-box, .layer-hitbox"))?.dispatchEvent(new MouseEvent("dblclick", { cancelable: !0, clientX: t, clientY: n }));
});
let Ut = null, Ga = null;
const BN = {
  dimension: "canvas.invalidDimension",
  inset: "canvas.invalidInset",
  side: "canvas.emptySide"
}, Ya = {
  margins: { label: "canvas.margins", hint: "canvas.marginsHint", clear: "canvas.clearMargins" },
  bleed: { label: "canvas.bleed", hint: "canvas.bleedHint", clear: "canvas.clearBleed" }
};
function VN(e) {
  const t = st();
  if (!y.document || !t) return;
  let n = y.document.canvas, o = y.document.assets ?? [];
  const r = ue.active?.record.canvasDrafts;
  let s = CE(r?.get(t.document), n);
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
    ...Tr.map((P) => `<fieldset class="canvas-insets" id="canvas-${P}" aria-describedby="canvas-${P}-hint"><legend data-i18n="${Ya[P].label}"></legend><p id="canvas-${P}-hint" class="hint" data-i18n="${Ya[P].hint}"></p><div id="canvas-${P}-linked-mount"></div><div class="property-grid">${mn.map((D) => `<div class="field" id="canvas-${P}-${D}-mount"></div>`).join("")}</div><div id="canvas-${P}-clear-mount"></div></fieldset>`),
    '<p id="canvas-overtaken" class="hint" role="status" hidden></p>',
    '<p id="canvas-error" class="control-error" role="alert" hidden></p>',
    '<div class="canvas-actions"><div id="canvas-reset-mount"></div><div id="canvas-apply-mount"></div></div>'
  ].join("");
  for (const P of a.querySelectorAll(".canvas-insets [data-i18n]"))
    P.textContent = f(P.dataset.i18n);
  const i = (P) => a.querySelector(`#${P}`), c = (P) => {
    let D = P();
    return Ce.push(() => D()), () => Ei(() => {
      D(), D = P();
    });
  }, d = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
  let p = null, h = null;
  const m = (P, D) => {
    P.disabled = !D, D ? P.removeAttribute("data-disabled") : P.setAttribute("data-disabled", "true");
  }, g = (P) => P === "width" ? f("canvas.widthPx") : P === "height" ? f("canvas.heightPx") : f(`canvas.side.${P.split(".")[1]}`);
  for (const P of Ri) {
    const D = `canvas-${P.replace(".", "-")}`;
    Ce.push($t(i(`${D}-mount`), {
      id: D,
      label: () => g(P),
      value: Yr(s, n, P),
      type: "number",
      step: "any",
      ...P.includes(".") ? {} : { min: 0 },
      onMount(V) {
        if (d.get(P) === V) return;
        const R = V;
        d.set(P, R), u.set(R, P), $();
      },
      onCommit: () => {
      }
    }));
  }
  const b = { margins: Ha(s, n, "margins"), bleed: Ha(s, n, "bleed") }, w = {}, x = Object.fromEntries(Tr.map((P) => [P, c(() => Fs(i(`canvas-${P}-linked-mount`), {
    id: `canvas-${P}-linked`,
    label: () => f("canvas.sidesLinked"),
    checked: b[P],
    onChange(D) {
      if (b[P] = D, !D || Ha(s, n, P)) return;
      const V = mn.filter((X) => !s.texts[`${P}.${X}`]?.bad), R = [w[P], ...V].find((X) => X && V.includes(X));
      if (!R) return;
      const B = Yr(s, n, `${P}.${R}`);
      for (const X of mn) C(`${P}.${X}`, B);
      q();
    }
  }))]));
  for (const P of Tr)
    Ce.push(ft(i(`canvas-${P}-clear-mount`), {
      id: `canvas-${P}-clear`,
      label: () => f(Ya[P].clear),
      variant: "subtle",
      onClick() {
        for (const D of mn) C(`${P}.${D}`, "");
        q();
      }
    }));
  function C(P, D) {
    const V = d.get(P);
    V && (V.value = D), xp(s, n, P, D, !1);
  }
  let S = "#ffffff", k = !1;
  const E = () => {
    S = s.background?.color ?? n.background ?? "#ffffff", k = s.background?.transparent ?? n.background == null;
  };
  E();
  const A = c(() => Jv(i("canvas-background-paint"), {
    id: "canvas-background",
    label: f("common.background"),
    value: S,
    disabled: !1,
    badText: s.badColor,
    onBadText(P) {
      P === void 0 ? delete s.badColor : s.badColor = P, $();
    },
    onCommit(P) {
      S = P, k && (k = !1, O()), Jc(s, n, S, k), $();
    }
  })), O = c(() => Fs(i("canvas-transparent-mount"), {
    id: "canvas-transparent",
    label: () => f("canvas.transparentBackground"),
    checked: k,
    onChange(P) {
      k = P, P && s.badColor !== void 0 && (delete s.badColor, A()), Jc(s, n, S, k), $();
    }
  }));
  let T = n.backgroundImage ?? null;
  const L = c(() => N1(i("canvas-background-image-mount"), {
    assets: o,
    value: T,
    onChange(P) {
      T = P, ye(P ? "set canvas background image" : "clear canvas background image", P ? { op: "updateCanvas", backgroundImage: P } : { op: "updateCanvas", clearBackgroundImage: !0 }, void 0, t);
    },
    onUpload(P) {
      const D = T?.fit ?? "fill";
      Qo("upload canvas background image", async (V, R) => {
        const { asset: B, revision: X } = await jb(V, R, P);
        return lr(V.project, tt(V), { op: "updateCanvas", backgroundImage: { asset: B.id, fit: D } }, Ie(R), !1, X);
      }, t);
    }
  })), M = M1(i("canvas-size-anchor-grid"), s.anchor ?? "top-left", !0, (P) => {
    s.anchor = P, $();
  });
  Ce.push(M.destroy);
  const H = a.querySelector(".canvas-anchor-fieldset"), z = i("canvas-overtaken"), _ = i("canvas-error");
  Ga?.document === t.document && (_.textContent = Ga.message, _.hidden = !1), Ga = null, Ce.push(ft(i("canvas-reset-mount"), {
    id: "canvas-reset",
    type: "reset",
    label: () => f("canvas.reset"),
    title: () => f("canvas.resetHint"),
    disabled: !0,
    onMount: (P) => {
      h = P, $();
    },
    onClick: () => {
    }
  })), Ce.push(ft(i("canvas-apply-mount"), {
    id: "canvas-apply",
    type: "submit",
    label: () => f("canvas.applyChanges"),
    className: "primary",
    disabled: !0,
    onMount: (P) => {
      p = P, $();
    },
    onClick: () => {
    }
  }));
  function $() {
    if (!p || !h || d.size < Ri.length) return;
    for (const [V, R] of d) {
      const B = xE(s, n, V);
      R.setCustomValidity(B ? f(BN[B]) : "");
    }
    a.querySelector("input[data-paint-solid]")?.setCustomValidity(s.badColor === void 0 ? "" : f("canvas.invalidColor")), H.disabled = !Ai(s), M.setState(s.anchor ?? "top-left", !Ai(s));
    const P = SE(s, n).map((V) => {
      if (V === "background") {
        const B = n.background ?? null, X = B === null ? f("canvas.transparentBackground") : typeof B == "string" ? B : f("paint.gradient");
        return `${f("common.background")}: ${X}`;
      }
      return `${V.includes(".") ? `${f(Ya[V.split(".")[0]].label)} ` : ""}${g(V)}: ${Gr(n, V) || "–"}`;
    }), D = P.length ? f("canvas.overtaken", { fields: P.join(", ") }) : "";
    z.textContent !== D && (z.textContent = D), z.hidden = !D, m(p, !wc(s)), m(h, !wc(s));
  }
  function q() {
    _.hidden = !0, _.textContent = "", $();
  }
  const F = (P) => {
    const D = P.target, V = D instanceof HTMLInputElement ? u.get(D) : void 0;
    if (V && D instanceof HTMLInputElement) {
      (P.type === "input" || !s.texts[V]?.bad) && xp(s, n, V, D.value, D.validity.badInput);
      const R = Tr.find((B) => V.startsWith(`${B}.`));
      if (R && P.type === "input" && (w[R] = V.split(".")[1]), R && b[R] && P.type === "input" && !D.validity.badInput)
        for (const B of mn) `${R}.${B}` !== V && C(`${R}.${B}`, D.value);
    }
    q();
  };
  a.addEventListener("input", F), a.addEventListener("change", F), a.addEventListener("reset", (P) => {
    P.preventDefault();
    const D = s.badColor !== void 0;
    s = Xc(), _.hidden = !0, D && A(), y.document?.id === t.document && N(y.document), d.get("width")?.focus();
  }), a.addEventListener("submit", (P) => {
    if (P.preventDefault(), $(), !p || p.disabled || !a.reportValidity()) return;
    const D = jE(s, n);
    if (D) {
      _.textContent = f(
        D.axis === "width" ? "canvas.noSafeWidth" : "canvas.noSafeHeight",
        { total: ge(D.total), size: ge(D.size) }
      ), _.hidden = !1;
      return;
    }
    const V = s, R = Object.keys(V.texts).length > 0;
    s = Xc(), q(), I(), ye("update canvas", (B) => _v(V, B.canvas), (B) => {
      const Q = We(t) && Ut?.target.document === t.document;
      Q && Ut.keep(), r?.set(t.document, kE(V, r.get(t.document))), Q && (R && B instanceof Ne && Jo(B) && (Ga = { document: t.document, message: ms(B) }), Ut = null, rt());
    }, t);
  });
  function I() {
    wc(s) ? r?.delete(t.document) : r?.set(t.document, structuredClone(s));
  }
  function N(P) {
    const D = { color: S, transparent: k }, V = n;
    n = P.canvas, Fv(s, n);
    for (const [B, X] of d) {
      const Q = Gr(n, B);
      !s.texts[B] && (X.value !== Q || X.validity.badInput) && (X.value = Q);
    }
    for (const B of Tr) {
      const X = Ha(s, n, B), Q = mn.some((re) => s.texts[`${B}.${re}`]);
      X === b[B] || X && (Q || JSON.stringify(V[B]) === JSON.stringify(n[B])) || (b[B] = X, x[B]());
    }
    E(), !Ec(D.color, S) && !a.querySelector("[data-unapplied-paint]") && A(), D.transparent !== k && O();
    const R = n.backgroundImage ?? null;
    (!Ec(R, T) || !Ec(o, P.assets ?? [])) && (T = R, o = P.assets ?? [], L()), $();
  }
  Ut = { target: t, form: a, follow: N, keep: I }, $(), e.append(a);
}
function Fr(e, t) {
  const n = lN(
    e,
    t,
    !["Clip and mirror", "Appearance", "Effects", "Presets", "Slots"].includes(t)
  );
  return Vy.push(n.destroy), n.body;
}
const By = [], Ce = [], Vy = [];
let yo = 0;
function Cc(e, t, n, o, r, s, a, i, c = !1) {
  Ce.push(Jv(e, { id: t, label: n, value: o, disabled: r, onCommit: s, className: a, clear: i, compact: c }));
}
function Ec(e, t) {
  return JSON.stringify(e) === JSON.stringify(t);
}
function eh(e, t) {
  const n = WC({ store: () => go }, (o) => {
    ye("change font", { op: "update", id: e.id, fontFamily: o });
  });
  return By.push(n), n.setFamily(e.fontFamily), n.setDisabled(t), n;
}
let th = "";
function HN(e) {
  const t = e.map((n) => n.id).join(",");
  t !== th && e.length === 1 && e[0]?.type === "text" && (Lo("properties"), window.matchMedia("(max-width: 720px)").matches && !_r() && $n(!0)), th = t;
}
let qi = !1;
const ra = dE(
  (e) => e instanceof Element && [j.inspector, j.advancedInspector].some((t) => t.contains(e)) ? e.closest("button, summary, label, input[type=checkbox], input[type=radio]") : null,
  () => {
    const e = gr(st());
    return e && y.document ? { basis: e, doc: Ct(y.document) } : null;
  },
  () => {
    qi && (qi = !1, rt());
  }
);
function qN(e, t) {
  const n = ra.clicking();
  if (!n || n.basis.target.project !== e.project || n.basis.target.document !== e.document) return gr(e);
  const o = { ...n.basis, seen: new Map(n.basis.seen) }, r = y.document && We(e) ? Ui(Ct(y.document)) : /* @__PURE__ */ new Map(), s = Ui(n.doc);
  for (const a of t) {
    const { id: i, op: c, ...d } = a, [u, p] = [s.get(i ?? ""), r.get(i ?? "")];
    if (!(!u || !p))
      for (const [h, m] of Object.entries(d))
        m !== null && typeof m == "object" && JSON.stringify(u[h]) !== JSON.stringify(p[h]) && (o.broken = !0);
  }
  return o;
}
function Ui(e) {
  return new Map(Le(Me(e)).map(({ layer: t }) => [t.id, t]));
}
let Ku = "";
const Gu = (e = y.document) => `${y.project}
${e?.id}
${y.selection.join()}`;
function Hy(e = y.document) {
  const t = document.activeElement;
  if (!(t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement) || !t.id || !y.selection.length || !t.matches("[data-inspector-field], [data-paint-solid]") || Ku !== Gu(e) || ![j.inspector, j.advancedInspector, j.positionFields].some((s) => s.contains(t))) return null;
  const { value: n } = t, o = "inspectorField" in t.dataset ? n !== t.defaultValue && n !== t.dataset.sent : Lt === t, r = n !== "" && document.getSelection()?.toString() === n;
  return { id: t.id, text: o ? n : null, all: r, start: t.selectionStart, end: t.selectionEnd };
}
function UN({ id: e, text: t, all: n, start: o, end: r }) {
  const s = document.getElementById(e);
  if (!(s instanceof HTMLInputElement || s instanceof HTMLTextAreaElement) || s.disabled) return;
  if (s.focus({ preventScroll: !0 }), t !== null && s.value !== t) {
    const c = s instanceof HTMLInputElement ? HTMLInputElement.prototype : HTMLTextAreaElement.prototype;
    Object.getOwnPropertyDescriptor(c, "value").set.call(s, t), s.dispatchEvent(new Event("input", { bubbles: !0 }));
  }
  if (n) return s.select();
  const { type: a } = s, i = s instanceof HTMLInputElement && a === "number";
  i && (s.type = "text"), s.setSelectionRange(o ?? s.value.length, r ?? s.value.length), i && (s.type = a);
}
function rt(e = Hy()) {
  const t = e && document.getElementById(e.id);
  if (t && t === document.activeElement) {
    if (t instanceof HTMLInputElement && t.validity.badInput) {
      const n = () => {
        for (const o of ["input", "focusout"]) t.removeEventListener(o, n);
        t.isConnected && rt();
      };
      for (const o of ["input", "focusout"]) t.addEventListener(o, n);
      return;
    }
    t.addEventListener("focusout", (n) => n.stopPropagation());
  }
  WN(), e && Ku === Gu() && UN(e);
}
function WN() {
  const e = ra.held();
  if (e && We(e.basis.target)) {
    qi = !0, Yu(), Ta(ht());
    return;
  }
  ra.drop(), qi = !1, Ei(KN);
}
function KN() {
  Ku = Gu(), Ut?.keep(), Ut = null;
  for (const M of By.splice(0)) M.destroy();
  for (const M of Ce.splice(0)) M();
  for (const M of Vy.splice(0)) M();
  Gc(j.inspector), Gc(j.advancedInspector), j.inspector.replaceChildren(), j.advancedInspector.replaceChildren();
  let e = j.advancedInspector;
  const t = (M) => (e = Fr(j.advancedInspector, M), e), n = ht(), o = n.length === 1 ? n[0] ?? null : null;
  HN(n);
  const r = n.map((M) => M.id).join(",");
  if (r !== Hp && (uo.clear(), Hp = r), Ta(n), j.inspector.hidden = n.length === 0, Yu(), n.length === 0) {
    const M = document.createElement("p");
    if (M.className = "empty-panel-copy", M.dataset.i18n = y.document ? "editor.setCanvasHint" : "editor.openProjectHint", M.textContent = f(y.document ? "editor.setCanvasHint" : "editor.openProjectHint"), e.append(M), y.document) {
      const H = Fr(j.advancedInspector, "Canvas");
      VN(H);
      const z = st();
      z && Ce.push(GE(Fr(j.advancedInspector, "Guides"), (_) => {
        const $ = Py(_, z);
        return $ && Hv($);
      }, (_) => he(_, "error")));
    }
    return;
  }
  const s = n.some((M) => !vt(M));
  let a = 0;
  const i = (M, H, z, _ = s, $ = "toolbar-action", q, F = !1) => {
    const I = document.createElement("span");
    return I.className = "inspector-button-host", I.style.display = "contents", Ce.push(ft(I, {
      id: `inspector-action-${++a}`,
      label: () => f(M),
      icon: H,
      className: $,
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
    const M = document.createElement("label");
    M.className = "toolbar-field toolbar-font", M.append(Vp("editor.fontFamily")), M.firstElementChild?.classList.add("sr-only");
    const H = eh(o, s);
    M.append(H.root), j.inspector.append(M);
    const z = document.createElement("span");
    z.className = "toolbar-field toolbar-number", Ce.push($t(z, {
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
    })), j.inspector.append(z);
    const _ = document.createElement("div");
    _.className = "toolbar-paint", Cc(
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
    ), j.inspector.append(_);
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
        const D = (o.align ?? "left") === q;
        P.dataset.textAlign = q, P.classList.toggle("selected", D), P.setAttribute("aria-pressed", String(D));
      }, !0);
      j.inspector.append(N);
    }
    const $ = document.createElement("span");
    $.className = "toolbar-divider", j.inspector.append($);
  } else {
    const M = document.createElement("span");
    M.className = "selection-label", n.length === 1 ? M.textContent = o?.type ?? f("editor.layerGeneric") : (M.dataset.i18nCount = "editor.layerCount", M.dataset.count = String(n.length), M.textContent = Ge("editor.layerCount", n.length)), j.inspector.append(M);
  }
  const c = n.map((M) => M.id);
  if (j.inspector.append(
    i("editor.centreHorizontally", "ph-align-center-horizontal", () => {
      ye("centre horizontally", { op: "centerOnCanvas", ids: c, axis: "horizontal" });
    }, s, "toolbar-action toolbar-compact"),
    i("editor.centreVertically", "ph-align-center-vertical", () => {
      ye("centre vertically", { op: "centerOnCanvas", ids: c, axis: "vertical" });
    }, s, "toolbar-action toolbar-compact"),
    i("position.title", "ph-bounding-box", () => oo(), !1, "toolbar-action position-button")
  ), c.length > 1) {
    const M = i("layers.groupButton", "ph-stack", () => {
      ye("group", { op: "group", ids: c });
    });
    M.toggleAttribute("data-once", !0), j.inspector.append(M);
  }
  if (j.inspector.append(i("editor.duplicate", "ph-copy", () => {
    sn("duplicate", c.map((M) => ({ op: "duplicate", id: M })));
  })), !o) {
    const M = document.createElement("p");
    M.className = "empty-panel-copy";
    const H = n.filter((_) => _.type === "text"), z = H.length > 1 && new Set(H.map((_) => _.fontFamily)).size > 1;
    M.dataset.i18n = z ? "properties.mixedFonts" : "editor.selectionCountHint", M.textContent = z ? f("properties.mixedFonts") : f("editor.selectionCountHint", { count: n.length }), e.append(M);
    return;
  }
  const d = ts(o);
  if (d) {
    const M = document.createElement("p");
    M.className = "guarded-note", M.textContent = d, e.append(M);
  }
  const u = (M, H, z, _ = "number", $, q, F = !1) => {
    const I = document.createElement("div");
    I.className = "field", Ce.push($t(I, {
      id: q ?? `field-${M.replaceAll(".", "-")}`,
      label: () => f(M),
      value: H,
      type: _,
      className: q,
      disabled: d !== null || F,
      list: $,
      scrub: M === "properties.fontSize" ? { min: 1 } : M === "properties.cornerRadius" || M === "properties.clipRadius" ? { min: 0 } : void 0,
      onCommit(N) {
        const P = z(N);
        P && ye(`change ${f(M)}`, P);
      }
    })), e.append(I);
  }, p = (M, H, z, _, $, q = !1) => {
    const F = document.createElement("div");
    F.className = "field", Ce.push($t(F, {
      id: H,
      label: () => f(M),
      value: z,
      className: H,
      disabled: d !== null || q,
      options: _,
      onCommit: $
    })), e.append(F);
  }, h = (M, H, z, _, $) => {
    const q = document.createElement("div");
    q.className = "field paint-field", Cc(
      q,
      H,
      f(M),
      z,
      d !== null,
      (F) => {
        const I = _(F);
        I && ye(`change ${f(M)}`, I);
      },
      H,
      $ ? {
        label: f("canvas.none"),
        className: $.className,
        title: f("canvas.removeColor", { label: f(M).toLowerCase() }),
        disabled: $.disabled,
        onClear: $.onClear
      } : void 0
    ), e.append(q);
  };
  if (o.type === "text") {
    e = t("Typography");
    const M = document.createElement("span");
    M.style.display = "contents", Ce.push(ft(M, {
      id: "edit-layer-text",
      label: () => f("canvas.editText"),
      icon: "ph-pencil-simple",
      className: "wide-action edit-text-button",
      disabled: d !== null,
      onClick: () => rr(o.id)
    })), e.append(M);
    const H = go.families.includes(o.fontFamily), z = document.createElement("div");
    z.className = "current-font-summary";
    const _ = document.createElement("strong");
    _.className = "current-font-family", _.textContent = o.fontFamily;
    const $ = document.createElement("span");
    if ($.className = "current-font-face", $.textContent = `${o.fontWeight ?? 400} · ${o.fontStyle ?? "normal"} · ${o.fontSize} px`, z.append(_, $), H) {
      const R = document.createElement("span");
      R.className = "current-font-specimen";
      const B = go.faces.find(
        (X) => X.family === o.fontFamily && X.weight === (o.fontWeight ?? 400) && X.style === (o.fontStyle ?? "normal")
      );
      if (B)
        kv(R, B);
      else {
        const X = document.createElement("span");
        X.className = "font-specimen-status", X.textContent = f("fonts.previewUnavailable"), R.append(X);
      }
      z.append(R);
    } else {
      const R = document.createElement("p");
      R.className = "current-font-status", R.dataset.i18n = "properties.fontMissing", R.textContent = f("properties.fontMissing");
      const B = document.createElement("span");
      B.style.display = "contents", Ce.push(ft(B, {
        id: "install-fonts",
        label: () => f("fonts.installFonts"),
        className: "small",
        onClick: () => {
          Ve("fonts", () => sr(!0), "read");
        }
      })), z.append(R, B);
    }
    e.append(z);
    const q = document.createElement("label");
    q.className = "field", q.append(Vp("properties.font"));
    const F = eh(o, d !== null);
    q.append(F.root), e.append(q), u("properties.fontSize", String(o.fontSize), (R) => ({ op: "update", id: o.id, fontSize: Number(R) })), u("properties.lineHeight", String(o.lineHeight ?? 1.2), (R) => ({ op: "update", id: o.id, lineHeight: Number(R) })), u("properties.paragraphSpacing", String(o.paragraphSpacing ?? 0), (R) => ({ op: "update", id: o.id, paragraphSpacing: Number(R) }));
    const I = Cv(o.fontFamily, go.faces);
    if (I.length) {
      const R = o.fontWeight ?? 400, B = o.fontStyle ?? "normal", X = [.../* @__PURE__ */ new Set([
        ...I.filter((Q) => Q.style === B).map((Q) => Q.weight),
        R
      ])].sort((Q, re) => Q - re);
      p(
        "properties.weight",
        "font-weight",
        String(R),
        X.map((Q) => ({ value: String(Q), label: String(Q) })),
        (Q) => {
          ye("change Weight", { op: "update", id: o.id, fontWeight: Number(Q) });
        }
      );
    } else
      u("properties.weight", String(o.fontWeight ?? 400), (R) => ({ op: "update", id: o.id, fontWeight: Number(R) }));
    u("properties.letterSpacing", String(o.letterSpacing ?? 0), (R) => ({ op: "update", id: o.id, letterSpacing: Number(R) }));
    const N = o.fontStyle ?? "normal", P = o.fontWeight ?? 400, D = I.filter((R) => R.weight === P).map((R) => R.style === "oblique" ? "italic" : R.style), V = I.length ? [.../* @__PURE__ */ new Set([...D, N])] : [N];
    if (p(
      "properties.style",
      "font-style",
      o.fontStyle ?? "normal",
      V.map((R) => ({ value: R, label: R })),
      (R) => {
        ye("change font style", { op: "update", id: o.id, fontStyle: R });
      }
    ), p(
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
      (R) => Oo(`change ${f("properties.strokeColour")}`, o.id, (B) => ({ stroke: { width: 1, ...Er(B), color: R } })),
      { className: "text-stroke-none", disabled: !o.stroke, onClear: () => {
        ye("clear text stroke", { op: "update", id: o.id, stroke: null });
      } }
    ), u("properties.strokeWidth", String(o.stroke?.width ?? 1), (R) => Oo(`change ${f("properties.strokeWidth")}`, o.id, (B) => ({ stroke: { color: "#000000", ...Er(B), width: Number(R) } }))), y.project && y.document) {
      const R = rh(y.project, y.document, o), B = document.createElement("div");
      e.append(B), Ce.push(k1(B, {
        capture: R,
        layer: o,
        drafts: Jr,
        disabled: d !== null,
        fonts: { store: () => go },
        submit: sP,
        reload: async () => {
          const X = await Mt.outcome("reload runs", async () => {
            if (y.project !== R.project || y.document?.id !== R.document) throw new Error(f("runs.notSent"));
            const Q = await ua(R.project, tt(R));
            if (y.project !== R.project || y.document?.id !== R.document) throw new Error(f("runs.notSent"));
            const re = Le(Me(Q)).find((ce) => ce.layer.id === R.layer)?.layer;
            if (!re || re.type !== "text") throw new Error(f("runs.notSent"));
            Jr.set(Fl(R), Qv(rh(R.project, Q, re))), hr(Q);
          }, { reads: !0 });
          return X.status === "refused" ? String(X.error) : null;
        }
      }));
    }
  }
  t("Transform");
  const m = document.createElement("div");
  m.className = "property-grid";
  const g = (M, H, z) => {
    const _ = `transform-${M.split(".").at(-1)}`, $ = document.createElement("div");
    $.className = "field", Ce.push($t($, {
      id: _,
      label: () => f(M),
      value: H,
      type: "number",
      scrub: M === "properties.opacity" ? { min: 0, max: 1, step: 0.01 } : M === "properties.width" || M === "properties.height" ? { min: 1 } : {},
      className: _,
      disabled: d !== null,
      onCommit(q) {
        const F = z(q);
        F && ye(`change ${f(M)}`, F);
      }
    })), m.append($);
  }, b = o.transform;
  if (g("properties.x", String(b.x), (M) => nh(o, Number(M), o.transform.y)), g("properties.y", String(b.y), (M) => nh(o, o.transform.x, Number(M))), g("properties.width", String(b.width), (M) => oh(o, Number(M), o.transform.height)), g("properties.height", String(b.height), (M) => oh(o, o.transform.width, Number(M))), g("properties.rotation", String(b.rotation ?? 0), (M) => ({ op: "rotate", id: o.id, degrees: Number(M) })), g("properties.opacity", String(o.opacity ?? 1), (M) => ({ op: "update", id: o.id, opacity: Number(M) })), e.append(m), (o.type === "image" || o.type === "svg") && (e = t("Media"), p(
    "properties.fit",
    "layer-fit",
    o.fit ?? "fill",
    hx.map((M) => ({ value: M, label: M })),
    (M) => {
      ye("change fit", { op: "update", id: o.id, fit: M });
    }
  ), o.type === "image")) {
    const M = Bp(o), H = vN(o), z = H?.width ?? null, _ = H?.height ?? null, $ = typeof z == "number" && z > 0 && typeof _ == "number" && _ > 0, q = document.createElement("p");
    q.className = "hint";
    const F = $ ? "canvas.cropAvailableHint" : "canvas.cropUnavailableHint";
    q.dataset.i18n = F, q.textContent = f(F), e.append(q);
    const I = M ?? { x: 0, y: 0, width: z ?? 0, height: _ ?? 0 }, N = (R, B, X, Q) => {
      u(R, String(X), (re) => Q(Number(re)), "number", void 0, B, !$);
    }, P = (R) => (B) => {
      !Number.isFinite(B) || (R === "width" || R === "height") && B <= 0 || ye(`change ${f("canvas.cropX")}`, (X) => {
        const Q = Ui(X).get(o.id);
        if (Q?.type !== "image") return null;
        const re = { ...I, ...Bp(Q) ?? {}, [R]: B };
        return re.width > 0 && re.height > 0 ? { op: "update", id: o.id, crop: re } : null;
      });
    };
    N("canvas.cropX", "crop-x", I.x, P("x")), N("canvas.cropY", "crop-y", I.y, P("y")), N("canvas.cropWidth", "crop-width", I.width, P("width")), N("canvas.cropHeight", "crop-height", I.height, P("height"));
    const D = document.createElement("div");
    D.className = "field";
    const V = document.createElement("span");
    V.style.display = "contents", Ce.push(ft(V, {
      id: "clear-image-crop",
      label: () => f("canvas.clearCrop"),
      title: () => f("canvas.wholeImage"),
      className: "small crop-clear",
      disabled: d !== null || M === null,
      onClick: () => {
        ye("clear crop", { op: "update", id: o.id, crop: null });
      }
    })), D.append(V), e.append(D);
  }
  const w = Xw(o);
  if (w) {
    e = t("Generated");
    const M = document.createElement("p");
    if (M.className = "hint", M.dataset.i18n = "generated.inspectorHint", M.textContent = f("generated.inspectorHint"), e.append(M), w.kind === "chart") {
      const _ = typeof w.spec.type == "string" ? w.spec.type : "bar";
      p(
        "generated.chartType",
        "generated-layer-chart-type",
        _,
        Eh.map(($) => ({ value: $, label: f(Lv[$]) })),
        ($) => {
          $ !== _ && Qo(
            "change chart type",
            (q, F) => Cf(
              q.project,
              tt(q),
              o.id,
              { chartType: $ },
              Ie(F),
              mt(F)
            ),
            void 0,
            (q) => he(f("generated.regeneratedVersion", { version: q.version }))
          );
        }
      );
    }
    const H = document.createElement("div");
    H.className = "field";
    const z = document.createElement("span");
    z.style.display = "contents", Ce.push(ft(z, {
      id: "generated-layer-replace-spec",
      label: () => f("generated.replaceSpec"),
      title: () => f("generated.replaceSpecTitle"),
      className: "small",
      disabled: d !== null,
      onClick: () => {
        const _ = st(), $ = eo("dialog", [o.id]);
        !_ || !$ || uy.replace(w.kind, w.spec, (q) => "spec" in q ? kb(
          "replace generated spec",
          _,
          $,
          (F, I) => Cf(
            F.project,
            tt(F),
            o.id,
            { spec: q.spec },
            Ie(I),
            mt(I)
          ),
          (F) => he(f("generated.regeneratedVersion", { version: F.version }))
        ) : Promise.resolve());
      }
    })), H.append(z), e.append(H);
  }
  if (o.type === "shape") {
    e = t("Shape");
    const M = $d(o), H = o.stroke?.color ?? ly, z = o.stroke?.width ?? cy, _ = (R, B, X, Q, re, ce) => {
      const fe = document.createElement("div");
      fe.className = "field shape-field";
      const Ee = document.createElement("span");
      Ee.dataset.i18n = R, Ee.textContent = f(R);
      const oe = document.createElement("span");
      oe.className = "shape-paint", Cc(
        oe,
        B,
        f(R),
        X,
        d !== null,
        (G) => {
          const ie = re(G);
          ie && ye(`change ${f(R)}`, ie);
        },
        B,
        {
          label: f("canvas.none"),
          className: `small ${B}-none`,
          title: f("canvas.removeColor", { label: f(R).toLowerCase() }),
          disabled: !Q,
          onClear: () => {
            ye(`clear ${f(R)}`, ce());
          }
        }
      ), Q || (oe.title = f("canvas.noColor", { label: f(R).toLowerCase() })), fe.append(Ee, oe), e.append(fe);
    };
    _(
      "properties.fill",
      "shape-fill",
      o.fill ?? $u,
      !!o.fill,
      (R) => ({ op: "update", id: o.id, fill: R }),
      () => ({ op: "update", id: o.id, fill: null })
    ), _(
      "properties.stroke",
      "shape-stroke",
      H,
      !!o.stroke,
      (R) => Oo(`change ${f("properties.stroke")}`, o.id, (B) => ({ stroke: { width: z, ...Er(B), color: R } })),
      () => ({ op: "update", id: o.id, stroke: null })
    ), u(
      "properties.strokeWidth",
      String(z),
      (R) => Oo(`change ${f("properties.strokeWidth")}`, o.id, (B) => ({ stroke: { color: H, ...Er(B), width: Number(R) } })),
      "number",
      void 0,
      "shape-stroke-width"
    ), M === "rect" && u(
      "properties.cornerRadius",
      String(Jw(o)),
      (R) => ({ op: "update", id: o.id, cornerRadius: Number(R) }),
      "number",
      void 0,
      "shape-corner-radius"
    );
    const $ = (R, B) => {
      const X = uo.get(B);
      if (!X) return;
      const Q = document.createElement("span");
      Q.className = `control-error ${B}-note`, Q.textContent = X, R.append(Q);
    }, q = (R) => (B) => {
      uo.set(
        R,
        B instanceof Ne ? ms(B) : String(B)
      ), rt();
    }, F = document.createElement("div");
    F.className = "field shape-field shape-path";
    const I = o.shape, N = M === "path" && typeof I.d == "string" ? I.d : "";
    Ce.push($t(F, {
      id: "shape-path-d",
      label: () => f("canvas.pathData"),
      type: "textarea",
      value: N,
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
    })), $(F, "path-d"), e.append(F);
    const P = document.createElement("div");
    P.className = "field shape-field shape-dash-row";
    const D = (o.stroke?.dashArray ?? []).join(", ");
    Ce.push($t(P, {
      id: "shape-dash",
      label: () => f("canvas.dashPattern"),
      type: "text",
      value: D,
      className: "shape-dash",
      placeholder: f("canvas.dashExample"),
      disabled: d !== null,
      onCommit: (R) => {
        const B = R.trim();
        uo.delete("dash");
        const X = B ? B.split(",").map((Q) => Number(Q.trim())) : [];
        if (X.some((Q) => !Number.isFinite(Q) || Q <= 0)) {
          uo.set("dash", f("canvas.dashPositiveError")), rt();
          return;
        }
        if (X.length > kf) {
          uo.set("dash", f("canvas.dashMaxError", { count: kf })), rt();
          return;
        }
        Oo("change dash pattern", o.id, (Q) => ({
          stroke: { color: H, width: z, ...Er(Q), dashArray: X.length ? X : null }
        }), q("dash"));
      }
    })), $(P, "dash"), e.append(P);
    const V = (R, B, X, Q) => {
      const re = o.stroke?.[X], ce = typeof re == "string" ? re : null, fe = ce && !Q.includes(ce) ? [...Q, ce] : [...Q];
      p(R, B, ce ?? Q[0] ?? "", fe.map((Ee) => ({ value: Ee, label: Ee })), (Ee) => {
        Oo(`change ${f(R).toLowerCase()}`, o.id, (oe) => ({
          stroke: { color: H, width: z, ...Er(oe), [X]: Ee }
        }));
      });
    };
    if (V("properties.lineCap", "shape-stroke-cap", "lineCap", ["butt", "round", "square"]), V("properties.lineJoin", "shape-stroke-join", "lineJoin", ["miter", "round", "bevel"]), M === "line") {
      const R = (B, X, Q) => {
        const re = I[Q], ce = typeof re == "string" && re !== "none" && !["arrow", "circle"].includes(re) ? ["none", "arrow", "circle", re] : ["none", "arrow", "circle"];
        p(
          B,
          X,
          typeof re == "string" ? re : "none",
          ce.map((fe) => ({ value: fe, label: fe })),
          (fe) => {
            ye(`change ${f(B).toLowerCase()}`, {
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
  const x = gN(o), C = [...mN];
  x && !C.includes(x) && C.push(x), p("properties.clip", "clip-shape", x ?? "none", ["none", ...C].map((M) => ({ value: M, label: M })), (M) => {
    if (M === (x ?? "none")) return;
    const H = M === "none" ? null : M === "rect" ? { shape: "rect", cornerRadius: _p(o) } : { shape: M };
    ye("change clip", { op: "update", id: o.id, clip: H });
  }), x === "rect" && u(
    "properties.clipRadius",
    String(_p(o)),
    (M) => ({
      op: "update",
      id: o.id,
      clip: { shape: "rect", cornerRadius: Number(M) }
    }),
    "number",
    void 0,
    "clip-radius"
  );
  const S = document.createElement("div");
  S.className = "property-flags";
  const k = (M, H, z, _) => {
    const $ = document.createElement("div");
    $.className = "field checkbox", Ce.push(Fs($, {
      id: H,
      label: () => f(M),
      checked: _,
      disabled: d !== null,
      className: H,
      onChange: (q) => {
        ye(f(M).toLowerCase(), { op: "update", id: o.id, [z]: q });
      }
    })), S.append($);
  };
  k("properties.flipHorizontal", "flip-horizontal", "flipHorizontal", o.transform.flipHorizontal ?? !1), k("properties.flipVertical", "flip-vertical", "flipVertical", o.transform.flipVertical ?? !1), e.append(S), e = t("Appearance");
  const E = o.blendMode ?? "normal", A = (M) => {
    ye("change blend mode", { op: "update", id: o.id, blendMode: M });
  };
  p(
    "properties.blendMode",
    "blend-mode",
    E,
    Mh.map((M) => ({ value: M, label: () => f(`blend.${M}`) })),
    A
  ), Ce.push(ey(e, {
    kind: "blend",
    current: E,
    disabled: d !== null,
    choose: A
  })), GN(j.advancedInspector, o, d !== null), YN(j.advancedInspector, o, d !== null), XN(j.advancedInspector, o);
  const O = document.createElement("div");
  O.className = "property-flags";
  const T = document.createElement("div");
  T.className = "field checkbox", Ce.push(Fs(T, {
    id: "layer-visible",
    label: () => f("properties.visible"),
    checked: o.visible ?? !0,
    disabled: d !== null,
    onChange: (M) => {
      ye("show/hide", { op: "setVisible", id: o.id, visible: M });
    }
  }));
  const L = document.createElement("div");
  L.className = "field checkbox", Ce.push(Fs(L, {
    id: "layer-locked",
    label: () => f("properties.locked"),
    checked: o.locked ?? !1,
    disabled: ts(o, !0) !== null,
    onChange: (M) => {
      ye(M ? "lock layer" : "unlock layer", { op: "setLocked", id: o.id, locked: M });
    }
  })), O.append(T, L), e.append(O);
}
function Nc(e) {
  const t = zs.find((n) => n === e);
  return t ? f(`effects.${t}`) : e.replace(/([A-Z])/g, " $1").replace(/^./, (n) => n.toUpperCase());
}
function Er(e) {
  return "stroke" in e && e.stroke ? { ...e.stroke } : {};
}
function Oo(e, t, n, o) {
  ye(e, (r) => {
    const s = Ui(r).get(t);
    return s ? { op: "update", id: t, ...n(s) } : null;
  }, o);
}
function GN(e, t, n) {
  const o = t.effects ?? [], r = Fr(e, "Effects"), s = (p) => {
    Oo("effects", t.id, (h) => {
      const m = h.effects ?? [];
      if (m.map(({ type: g }) => g).join() !== o.map(({ type: g }) => g).join()) throw new Ne("versionConflict", "edit not made", null);
      return { effects: p(m) };
    });
  };
  for (const [p, h] of o.entries()) {
    const m = document.createElement("div");
    m.className = "effect-row", m.dataset.effect = h.type;
    const g = document.createElement("span");
    g.className = "effect-name", g.textContent = Nc(h.type), zs.some((S) => S === h.type) && (g.dataset.i18n = `effects.${h.type}`), m.append(g);
    const b = ox(h);
    b.length > 1 && m.classList.add("multi");
    const w = (S) => {
      const k = document.createElement("span");
      k.className = "effect-input-host";
      const E = `effect-${t.id}-${p}-${S.name}`;
      return Ce.push($t(k, {
        id: E,
        label: () => `${Nc(h.type)} ${S.name === "degrees" ? f("effects.degrees") : h.type === "invert" && S.name === "amount" ? f("effects.amount") : S.name}`,
        value: String(S.value),
        type: S.kind === "color" ? "text" : "number",
        step: S.kind === "number" ? S.name === "degrees" ? "1" : "0.05" : void 0,
        disabled: n,
        onMount: (A) => {
          A.dataset.field = S.name;
        },
        onCommit: (A) => {
          const O = S.kind === "color" ? A.trim() : Number(A);
          typeof O == "number" && !Number.isFinite(O) || s((T) => T.map((L, M) => M === p ? { ...L, [S.name]: O } : L));
        }
      })), k;
    };
    if (b.length === 1 && b[0])
      m.append(w(b[0]));
    else if (b.length > 1) {
      const S = document.createElement("span");
      S.className = "effect-fields";
      for (const k of b) {
        const E = document.createElement("label");
        E.className = "effect-field";
        const A = document.createElement("span");
        A.textContent = k.name, E.append(A, w(k)), S.append(E);
      }
      m.append(S);
    }
    const x = (S) => {
      s((k) => {
        const E = [...k], A = E[p], O = E[S];
        return !A || !O || (E[p] = O, E[S] = A), E;
      });
    }, C = (S, k, E, A, O) => {
      const T = document.createElement("span");
      return T.style.display = "contents", Ce.push(ft(T, {
        id: `effect-action-${t.id}-${p}-${S}`,
        className: S,
        label: k,
        title: k,
        icon: E,
        disabled: A,
        onClick: O
      })), T;
    };
    m.append(
      C("small effect-up", f("effects.moveUp", { effect: h.type }), "ph-arrow-up", n || p === 0, () => x(p - 1)),
      C("small effect-down", f("effects.moveDown", { effect: h.type }), "ph-arrow-down", n || p === o.length - 1, () => x(p + 1)),
      C("small effect-remove", f("effects.remove"), "ph-trash", n, () => s((S) => S.filter((k, E) => E !== p)))
    ), r.append(m);
  }
  const a = document.createElement("div");
  a.className = "effect-add-row";
  const i = (p) => s((h) => [...h, mx(p)]);
  let c = zs[0] ?? "brightness";
  const d = document.createElement("span");
  Ce.push($t(d, {
    id: `effect-chooser-${t.id}`,
    label: () => f("effects.choose"),
    value: c,
    className: "effect-chooser",
    disabled: n,
    options: zs.map((p) => ({ value: p, label: () => Nc(p) })),
    onCommit: (p) => {
      c = p;
    }
  }));
  const u = document.createElement("span");
  u.style.display = "contents", Ce.push(ft(u, {
    id: `effect-add-${t.id}`,
    className: "effect-add",
    icon: "ph-plus",
    label: () => f("effects.add"),
    disabled: n,
    onClick: () => {
      const p = j.advancedInspector.querySelector(".effect-chooser");
      p && (c = p.value), i(c);
    }
  })), a.append(d, u), r.append(a), Ce.push(ey(r, { kind: "effects", disabled: n, choose: i }));
}
function YN(e, t, n) {
  const o = Fr(e, "Presets");
  if (y.presets.length === 0) {
    const a = document.createElement("p");
    a.className = "hint", a.dataset.i18n = "presets.none", a.textContent = f("presets.none"), o.append(a);
  }
  for (const a of y.presets) {
    const i = document.createElement("div");
    i.className = "preset-row";
    const c = document.createElement("span");
    c.className = "effect-name", c.textContent = a.name, a.description && (c.title = a.description), i.append(c);
    const d = document.createElement("span");
    d.style.display = "contents", Ce.push(ft(d, {
      id: `preset-apply-${++yo}`,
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
    u.style.display = "contents", Ce.push(ft(u, {
      id: `preset-remove-${++yo}`,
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
  s.style.display = "contents", Ce.push(ft(s, {
    id: `preset-save-${++yo}`,
    label: () => f("presets.saveStyle"),
    onClick: () => {
      const a = eo("dialog", [t.id]);
      xa("presets.saveTitle", "presets.name", "presets.saveButton", (i) => {
        to(a, () => {
          ye(`define ${i}`, {
            op: "definePreset",
            preset: { name: i, properties: Dx(t) }
          });
        });
      });
    }
  })), r.append(s), o.append(r);
}
function XN(e, t) {
  const n = Fr(e, "Slots");
  for (const i of y.slots) {
    const c = document.createElement("div");
    c.className = "slot-row";
    const d = document.createElement("span");
    d.className = "effect-name", d.textContent = `${i.name}${i.required ? " *" : ""}`, d.title = i.description ?? `${i.kind ?? "text"} → ${i.layer}`, i.layer === t.id && d.classList.add("slot-on-this-layer"), c.append(d);
    const u = document.createElement("span");
    u.style.display = "contents", Ce.push(ft(u, {
      id: `slot-edit-${++yo}`,
      label: () => f("common.edit"),
      className: "small slot-edit",
      title: () => f("slots.editHint", { name: i.name }),
      onMount(h) {
        h.dataset.slot = i.name, h.dataset.slotName = i.name;
      },
      onClick: () => JN(c, i)
    })), c.append(u);
    const p = document.createElement("span");
    p.style.display = "contents", Ce.push(ft(p, {
      id: `slot-remove-${++yo}`,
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
  s.style.display = "contents", Ce.push($t(s, {
    id: `slot-kind-${++yo}`,
    label: () => f("slots.kind"),
    value: r,
    className: "slot-kind-select",
    options: ["text", "image", "color"].map((i) => ({ value: i, label: i })),
    onCommit: (i) => {
      r = i;
    }
  }));
  const a = document.createElement("span");
  a.style.display = "contents", Ce.push(ft(a, {
    id: `slot-offer-${++yo}`,
    label: () => f("slots.offer"),
    onClick: () => {
      const i = eo("dialog", [t.id]), c = r;
      xa("slots.createTitle", "slots.name", "slots.createButton", (d) => {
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
function JN(e, t) {
  e.replaceChildren();
  const n = document.createElement("span"), o = document.createElement("span"), r = document.createElement("span"), s = document.createElement("span"), a = document.createElement("span");
  for (const d of [n, o, r, s, a]) d.style.display = "contents";
  e.append(n, o, r, s, a);
  const i = ++yo;
  Ce.push($t(n, {
    id: `slot-edit-name-${i}`,
    label: () => f("slots.name"),
    value: t.name,
    className: "slot-edit-name",
    onCommit: () => {
    }
  })), Ce.push($t(o, {
    id: `slot-edit-kind-${i}`,
    label: () => f("slots.kind"),
    value: t.kind ?? "text",
    className: "slot-edit-kind",
    options: ["text", "image", "color"].map((d) => ({ value: d, label: d })),
    onCommit: () => {
    }
  })), Ce.push($t(r, {
    id: `slot-edit-layer-${i}`,
    label: () => f("slots.layerId"),
    title: () => f("slots.layerIdHint"),
    value: t.layer,
    className: "slot-edit-layer",
    onCommit: () => {
    }
  }));
  const c = (d) => {
    if (!d) {
      rt();
      return;
    }
    const u = e.querySelector(".slot-edit-name")?.value.trim() ?? "";
    u && ye(`update slot ${t.name}`, {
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
  };
  Ce.push(ft(s, {
    id: `slot-edit-save-${i}`,
    label: () => f("common.save"),
    className: "small slot-edit-save",
    onClick: () => c(!0)
  })), Ce.push(ft(a, {
    id: `slot-edit-cancel-${i}`,
    label: () => f("common.cancel"),
    className: "small",
    onClick: () => c(!1)
  })), e.addEventListener("keydown", (d) => {
    d.key === "Enter" && (d.preventDefault(), c(!0)), d.key === "Escape" && (d.preventDefault(), d.stopPropagation(), c(!1));
  }), e.querySelector(".slot-edit-name")?.focus();
}
let gd = 0;
async function ZN() {
  if (!y.project) return;
  const e = ++gd, t = await Qw(y.project);
  e === gd && (yn = t, vr(), Rt(), zi());
}
function nh(e, t, n) {
  const o = t - e.transform.x, r = n - e.transform.y;
  return o === 0 && r === 0 ? null : { op: "move", id: e.id, dx: o, dy: r };
}
function oh(e, t, n) {
  return t === e.transform.width && n === e.transform.height ? null : { op: "resize", id: e.id, width: t, height: n };
}
function QN(e) {
  if (!("id" in e) || e.op !== "update") return null;
  const t = e.id;
  if (typeof t != "string") return null;
  const n = Object.keys(e).filter((o) => o !== "op" && o !== "id" && o !== "expectedVersion").sort();
  return n.length > 0 ? `update:${t}:${n.join(",")}` : null;
}
const kn = /* @__PURE__ */ new Set(), rn = /* @__PURE__ */ new Set(), hi = /* @__PURE__ */ new WeakMap();
function Ct(e) {
  let t = hi.get(e);
  return t || (t = structuredClone(e), Dh(t, mt(e)), hi.set(e, t), hi.set(t, t)), t;
}
window.addEventListener("beforeunload", (e) => {
  Mt.writing && e.preventDefault();
});
function rs(e, { ids: t, content: n }) {
  if (!t) return /* @__PURE__ */ new Map([["page", mt(e) ?? String(Ie(e))]]);
  const o = new Map(Le(Me(e)).map((a) => [a.layer.id, a])), r = /* @__PURE__ */ new Map(), s = (a) => (r.has(a) || r.set(a, [...o.values()].filter((i) => (i.parent ?? null) === a).map((i) => i.layer.id).join()), r.get(a));
  return new Map(t.map((a) => {
    const i = [], c = o.get(a);
    n && c && i.push(c.layer, s(c.parent ?? null), e.canvas.width, e.canvas.height);
    for (let d = c; d; d = o.get(d.parent ?? "")) {
      const { id: u, transform: p, visible: h, locked: m, protected: g, readOnly: b } = d.layer;
      if (i.push([u, p, h, m, g, b]), d === c) continue;
      const { clip: w, opacity: x, blendMode: C, effects: S } = d.layer;
      i.push(n ? [w, x, C, S] : [w]);
    }
    return [a, i.length ? JSON.stringify(i) : ""];
  }));
}
function gr(e, t = null, n = !1) {
  if (!e || !y.document || !We(e)) return null;
  const o = Ct(y.document);
  return { target: e, ids: t, content: n, seen: rs(o, { ids: t, content: n }), broken: !1, checked: o };
}
function ws(e, t) {
  if (e.broken) return !1;
  if (e.checked === t) return !0;
  const n = rs(t, e);
  return [...e.seen].every(([o, r]) => r && n.get(o) === r) ? (e.checked = t, !0) : !1;
}
function qy() {
  return [...[...kn].map(({ basis: e }) => e), ...rn, ...Qr.commands().map(({ basis: e }) => e), ra.held()?.basis, y.drag?.basis, St?.basis].filter((e) => e != null);
}
function Uy(e, t) {
  if (e.id === t.id)
    for (const n of qy()) {
      if (n.broken || n.target.project !== y.project || n.target.document !== t.id) continue;
      const o = rs(e, n), r = rs(t, n);
      for (const s of n.seen.keys()) n.seen.get(s) === o.get(s) && n.seen.set(s, r.get(s));
      n.checked = null;
    }
}
const Ot = /* @__PURE__ */ new Map();
let ko = null;
function eo(e, t = y.selection) {
  const n = Ot.get(e);
  n && rn.delete(n), Ot.delete(e);
  const o = gr(st(), [...t], !0);
  return o && (Ot.set(e, o), rn.add(o)), o;
}
function to(e, t, n = "content") {
  if (!e) return !1;
  const o = y.document && We(e.target) ? Ct(y.document) : null, r = o && rs(o, e);
  if (!(o && r && (n === "page" || (n === "layers" ? [...r.values()].every(Boolean) : ws(e, o)))))
    return Wi(e), It("command", new Ne(o ? "versionConflict" : y.project === e.target.project ? "editNotSentPage" : "editNotSent", "not done", null)), !1;
  const a = ko;
  ko = e;
  try {
    t();
  } finally {
    ko = a;
  }
  return !0;
}
function Wi(e) {
  if (e === Ot.get("dialog") || e === Ot.get("rename") || !y.document || !We(e.target)) return;
  Object.assign(e, { seen: rs(Ct(y.document), e), broken: !1, checked: null });
  const t = Ot.get("tools");
  t && t !== e && t.ids?.join() === e.ids?.join() && Wi(t);
}
function Yu() {
  const e = ht(), t = Qr.held();
  t || (j.deleteLayer.disabled = e.length === 0 || e.some((s) => !vt(s)), j.groupLayers.disabled = e.length < 2 || e.some((s) => !vt(s)));
  const n = Ot.get("tools");
  if (!e.length) {
    n && rn.delete(n), Ot.delete("tools"), t || Oi.set([], !1);
    return;
  }
  const r = n && n.ids?.join() === y.selection.join() && We(n.target) ? n : eo("tools");
  t || Oi.set(Kl(e, r), e.some((s) => !!s.protected));
}
function eP(e) {
  const t = Ot.get("tools");
  if (!t) return null;
  const n = { ...t, seen: new Map(t.seen) }, o = Kl(ht(), n).find((r) => r.kind === "item" && r.key === e.dataset.selectionAction);
  return o?.kind === "item" && !o.disabled ? { basis: n, run: o.run } : null;
}
let Ar = null;
async function vd(e, t, n) {
  Ar = e && { from: e, version: t.version, revision: t.revision ?? null };
  try {
    await n();
  } finally {
    Ar = null;
  }
}
function Ea(e) {
  return e.operations.some(({ op: t }) => t === "move" || t === "resize" || t === "rotate");
}
function yd(e) {
  if (kn.delete(e), e.dropped = !0, !Ea(e) || !e.basis) return;
  const t = new Map(y.document && We(e.target) ? Le(Me(y.document)).map(({ layer: r, parent: s }) => [r.id, s]) : []), n = (r, s) => {
    for (let a = r; a; a = t.get(a)) if (a === s) return !0;
    return !1;
  }, o = [...kn];
  for (const r of qy()) {
    if (r.broken || r.target.project !== e.target.project || r.target.document !== e.target.document) continue;
    const s = o.find((a) => a.basis === r);
    (s?.layers ?? r.ids ?? []).some((a) => e.layers.some((i) => n(a, i) || n(i, a))) && (r.broken = !0, s && yd(s));
  }
}
function Xu(e) {
  const t = [...kn].filter((o) => o.target.project === y.project && o.target.document === e.id && Ea(o));
  if (!t.length && !hi.has(e)) return !1;
  const n = new Map(Le(Me(e)).map(({ layer: o }) => [o.id, o]));
  for (const { layer: o } of Le(Me(Ct(e)))) {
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
function ss(e, t, n = qN(e, t)) {
  const o = { target: e, operations: t, layers: tP(t), basis: n, dropped: !1, started: ++ry, selection: y.selection, opened: ko };
  return kn.add(o), y.document && We(e) && Ea(o) && Xu(y.document) && ct(), o;
}
function tP(e) {
  return [...new Set(e.flatMap((t) => {
    const { id: n, ids: o } = t;
    return [n, ...Array.isArray(o) ? o : []].filter((r) => typeof r == "string");
  }))];
}
async function nP(e, t) {
  const n = kn.has(e) && Ea(e);
  if (yd(e), !y.document || !We(e.target) || (n && (Kt(), Xu(y.document), Rt(), ct(), y.drag && (y.drag.previewActive = !1), eb()), rt(), Jo(t) && !(t instanceof Ne && ["versionConflict", "saveUncertain"].includes(t.code)))) return;
  let o;
  try {
    o = await Wy(e.target);
  } catch {
    return;
  }
  if (t instanceof al) {
    t.pageRead = !0;
    for (const r of [...kn])
      r.target.project === e.target.project && r.target.document === e.target.document && r.basis && !ws(r.basis, o) && yd(r);
  }
}
async function Wy(e) {
  const t = await ua(e.project, tt(e));
  return We(e) && hr(t), Ct(t);
}
async function oP(e, t, n = () => !0) {
  if (e.dropped) throw new Ne("editDropped", "an edit before this one was not saved", null);
  const { target: o, basis: r } = e, s = !!r?.ids;
  let a, i;
  try {
    i = Ct(wN(o));
    const c = (d) => {
      if (!r) throw new Ne("editNotSentPage", "edit not sent", null);
      if (!ws(r, d) || !n(d)) throw new Ne(s ? "layersChanged" : "versionConflict", "edit not made", null);
    };
    c(i);
    for (let d = 2; ; d--)
      try {
        a = await t(o, i);
        break;
      } catch (u) {
        if (!s || d === 0 || !(u instanceof Ne && u.code === "versionConflict")) throw u;
        i = await Wy(o), c(i);
      }
  } catch (c) {
    throw await nP(e, c), c;
  }
  if (kn.delete(e), a.created?.length && We(o) && rP(e) && (y.selection = Ky = a.created), !a.document) await vd(i, a, () => bt());
  else if (We(o)) {
    const { document: c } = a;
    await vd(i, a, async () => hr(c));
  }
  return a;
}
let Ky = null;
function rP(e) {
  if (Dt.isOpen() || da() || Uo.isOpen() || y.editingText) return !1;
  if (y.selection === Ky) return !0;
  const t = new Set(Le(y.document ? Me(y.document) : []).map(({ layer: n }) => n.id));
  return y.selection.join() === e.selection.filter((n) => t.has(n)).join();
}
async function Na(e, t, n, { key: o = null, needs: r, done: s, onRefusal: a, silent: i = !1 } = {}) {
  let c = !1;
  return await Mt.enqueue({
    label: e,
    coalesceKey: o,
    run: async () => {
      const d = await oP(t, n, r);
      c = !0, (s || !Js || t.started > sy) && (Js = !1, s ? s(d) : he(f("status.editDone", { version: d.version })));
    },
    onError: (d) => {
      !(t.dropped && d instanceof Ne && d.code === "editDropped") && !i && It(e, d), t.opened && Wi(t.opened);
      const p = Ot.get("tools");
      p && t.layers.some((h) => p.ids?.includes(h)) && Wi(p), a?.(d);
    },
    onSuperseded: () => {
      kn.delete(t);
    }
  }), c;
}
function rh(e, t, n) {
  return { project: e, document: t.id, layer: n.id, version: Ie(t), revision: mt(Ct(t)) ?? void 0, text: n.text, runs: n.runs ?? [] };
}
async function sP(e) {
  const t = x1(e);
  if (!t) return { status: "applied" };
  let n = !1;
  const o = await Mt.outcome("apply runs", async () => {
    const r = e.capture;
    if (y.project !== r.project || y.document?.id !== r.document) throw new Error(f("runs.notSent"));
    const s = Le(Me(y.document)).find((d) => d.layer.id === r.layer)?.layer;
    if (!s || ts(s)) throw new Error(f("runs.notSent"));
    const a = Ct(y.document), i = await lr(r.project, tt(r), t, r.version, !1, r.revision ?? null);
    n = !0;
    const c = i.document ?? await ua(r.project, tt(r));
    if (y.project !== r.project || y.document?.id !== r.document) throw new Error(f("runs.notSent"));
    Jr.delete(Fl(r)), Uy(a, c), hr(c), he(f("status.editDone", { version: i.version }));
  });
  return o.status === "applied" ? { status: "applied" } : (It("apply runs", o.error), { status: n ? "committed" : o.error instanceof Ne ? "refused" : "unknown", error: n ? f("runs.committed") : o.error instanceof Ne ? ms(o.error) : `${f("runs.failed")} ${String(o.error)}` });
}
async function ye(e, t, n, o = st(), r) {
  if (!o) return;
  const s = typeof t == "function";
  await Na(
    e,
    ss(o, s ? [] : [t], r),
    async (a, i) => {
      const c = s ? t(i) : t;
      return c ? lr(a.project, tt(a), c, Ie(i), !1, mt(i)) : { version: Ie(i), revision: mt(i) ?? void 0 };
    },
    { key: s || r ? null : QN(t), onRefusal: n }
  );
}
async function aP(e, t) {
  await sn(e, t);
}
async function sn(e, t, n = st(), o, r) {
  !n || t.length === 0 || await Na(
    e,
    ss(n, t, o),
    (s, a) => Wh(s.project, tt(s), e, t, Ie(a), mt(a)),
    { needs: r }
  );
}
function Gy(e) {
  const t = zl(e.map(({ layer: o, x: r, y: s, width: a, height: i }) => ({ x: r, y: s, width: a, height: i, rotation: o.transform.rotation ?? 0 }))), n = e.length === 1 ? e[0] : null;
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
function Pc(e, t, n, o) {
  if (e.button !== 0 || (e.preventDefault(), !y.document || j.canvas.getBoundingClientRect().width === 0) || y.drag && y.drag.pointerId !== e.pointerId || n === "resize" && !dd()) return;
  nr();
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
    basis: gr(st(), t.map(({ layer: a }) => a.id)),
    generation: ++Du,
    shift: e.shiftKey,
    alt: e.altKey,
    epoch: 0,
    moved: !1,
    pointer: { x: e.clientX, y: e.clientY },
    start: { left: s.left, top: s.top, scale: Qu() },
    free: e.ctrlKey || e.metaKey,
    marks: [],
    turn: 0,
    ...Gy(t),
    preserveSelectionScale: n === "resize" && t.length === 1 && t[0]?.layer.type === "text"
  }, !iP(y.drag)) {
    wn !== null && Kt(), bd(y.drag);
    const a = Vt;
    !y.drag.previewActive && a && a.pending.then(() => {
      y.drag && Vt === a && bd(y.drag);
    });
  }
  try {
    r.setPointerCapture?.(e.pointerId);
  } catch {
    e.isTrusted && Yt();
  }
}
function iP(e) {
  return e.mode !== "move" || !y.document || Zs === null || wn !== Ie(y.document) ? !1 : (e.adoptedDelta = Zs, e.previewActive = !0, ql(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0), !0);
}
function Ju(e) {
  return !y.project || !y.document ? null : `${y.project}:${Tn}:${[...e].sort().join(",")}`;
}
function Yy() {
  const e = Vt;
  if (Vt = null, !!e) {
    e.baseUrl && !qo.includes(e.baseUrl) && URL.revokeObjectURL(e.baseUrl), e.selectionUrl && !qo.includes(e.selectionUrl) && URL.revokeObjectURL(e.selectionUrl);
    for (const t of e.items ?? []) qo.includes(t.url) || URL.revokeObjectURL(t.url);
  }
}
async function Zu(e) {
  const t = Ju(e);
  if (!t || !y.project || !y.document) return;
  if (Vt?.key === t) return Vt.pending;
  Yy();
  const n = y.project, o = Ie(y.document), r = mr(), s = {
    key: t,
    pending: Promise.resolve()
  };
  return Vt = s, s.pending = Promise.all([
    Si(Xo(n, o, r, { exclude: e, encode: "fast" })),
    Si(Xo(n, o, r, { only: e, encode: "fast" }))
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
function bd(e) {
  if (e.mode === "resize") {
    Ki(e);
    return;
  }
  const t = Vt;
  if (e.previewActive || t?.key !== Ju(e.ids) || !t.baseUrl || !t.selectionUrl) return;
  const n = document.createElement("img");
  n.id = "drag-preview-base", n.className = "drag-preview-image", n.alt = "", n.src = t.baseUrl;
  const o = document.createElement("img");
  o.id = "drag-preview-selection", o.className = "drag-preview-image drag-preview-selection", o.alt = "", o.src = t.selectionUrl, j.overlay.before(n, o), j.canvasImage.classList.add("drag-preview-hidden"), qo = [t.baseUrl, t.selectionUrl], e.previewActive = !0, ql(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
}
function Kt() {
  document.getElementById("drag-preview-base")?.remove(), document.getElementById("drag-preview-selection")?.remove(), document.querySelectorAll("[data-resize-preview-item]").forEach((e) => e.remove()), j.canvasImage.classList.remove("drag-preview-hidden");
  for (const e of qo) URL.revokeObjectURL(e);
  qo = [], wn = null, Zs = null, Yy();
}
function sa(e) {
  return e.handle?.length === 2 && e.origins.length === 1 && e.origins[0]?.layer.type === "image" ? !e.shift : e.shift;
}
function Vl(e) {
  return !e.cancelled && e.generation === Du && We(e) && y.document !== null && e.basis !== null && ws(e.basis, Ct(y.document));
}
function aa(e) {
  e.capture.hasPointerCapture?.(e.pointerId) && e.capture.releasePointerCapture(e.pointerId);
}
function nr() {
  const e = y.drag?.mode === "resize" ? y.drag : St;
  e && (e.cancelled = !0, Du += 1, y.drag === e && (y.drag = null), St = null, aa(e), Kt(), delete j.canvas.dataset.resizePreview, ct());
}
function Yt() {
  const e = y.drag;
  if (!e || e.mode === "resize") return nr();
  e.cancelled = !0, y.drag = null, aa(e), e.adoptedDelta ? ql(e, 0, 0) : Kt(), ct();
}
function Xy(e, t, n) {
  const o = xC(
    e.bounds,
    e.origins.length === 1 ? e.origins[0].rotation : 0,
    e.handle ?? "se",
    t,
    n,
    { ratio: sa(e), centre: e.alt },
    e.origins
  ), r = e.measurement;
  return o && r?.height !== void 0 && r.width === o.width && r.epoch === e.epoch && !sa(e) && (o.y += (o.height - r.height) / 2, o.height = r.height), o && Object.values(o).every(Number.isFinite) ? o : null;
}
function Jy(e, t) {
  return e.origins.map((n) => ({ origin: n, next: e.origins.length === 1 ? t : gv(
    { x: n.absoluteX, y: n.absoluteY, width: n.width, height: n.height },
    e.bounds,
    t,
    !0
  ) }));
}
function lP(e, t) {
  const n = e.origins[0];
  if (e.origins.length !== 1 || n?.layer.type !== "text" || sa(e) || e.handle !== "e" && e.handle !== "w" || t.width === e.bounds.width || e.measurement?.width === t.width && e.measurement.epoch === e.epoch) return;
  const o = { width: t.width, epoch: e.epoch, pending: Promise.resolve(), height: void 0 };
  e.measurement = o, o.pending = qh(e.project, n.id, t.width).then((r) => {
    if (!Vl(e) || e.measurement !== o || e.epoch !== o.epoch || sa(e)) return;
    const s = Math.max(1, Math.ceil(r.height));
    Number.isFinite(s) && (o.height = s, y.drag === e && Hl(e));
  }).catch(() => {
  });
}
function Ds(e) {
  (e.previewActive || wn !== null || document.querySelector(".drag-preview-image")) && Kt(), e.previewActive = !1, j.canvas.dataset.resizePreview = "handles-only";
}
function Ki(e) {
  if (!y.document || e.cancelled || !Vl(e)) return;
  const t = e.next, n = SC(y.document, e.ids), o = t ? Jy(e, t) : [], r = o.some(({ origin: u, next: p }) => [
    { x: u.absoluteX, y: u.absoluteY, width: u.width, height: u.height },
    p
  ].some((h) => {
    const m = Eu({ ...h, rotation: u.rotation });
    return m.x < 0 || m.y < 0 || m.x + m.width > y.document.canvas.width || m.y + m.height > y.document.canvas.height;
  })), s = j.canvasImage.getBoundingClientRect(), a = s.width === y.document.canvas.width && s.height === y.document.canvas.height, i = [...kn].some((u) => We(u.target) && Ea(u));
  if (!t || !n || r || !a || i) {
    Ds(e);
    return;
  }
  const c = Vt;
  if (!c || c.key !== Ju(e.ids) || !c.baseUrl) {
    Ds(e), Zu(e.ids).then(() => {
      y.drag === e && Ki(e);
    });
    return;
  }
  if (!c.items) {
    Ds(e), c.itemsPending ??= (async () => {
      const u = [];
      try {
        for (const p of n) u.push({ id: p.id, url: await Si(Xo(e.project, e.version, mr(), { only: [p.id], encode: "fast" })) });
        if (Vt !== c) {
          for (const p of u) URL.revokeObjectURL(p.url);
          return;
        }
        c.items = u, y.drag === e && Ki(e);
      } catch {
        for (const p of u) URL.revokeObjectURL(p.url);
      }
    })();
    return;
  }
  const d = c.items.map((u) => {
    const p = o.find(({ origin: h }) => h.id === u.id);
    return jC(
      p.origin.layer,
      { x: p.origin.absoluteX, y: p.origin.absoluteY, width: p.origin.width, height: p.origin.height },
      p.next
    );
  });
  if (d.some((u) => !u)) {
    Ds(e);
    return;
  }
  if (!e.previewActive) {
    const u = document.createElement("img");
    u.id = "drag-preview-base", u.className = "drag-preview-image", u.alt = "", u.src = c.baseUrl, u.style.objectFit = "contain", j.overlay.before(u);
    for (const p of c.items) {
      const h = document.createElement("img");
      h.className = "drag-preview-image drag-preview-selection", h.dataset.resizePreviewItem = p.id, h.alt = "", h.src = p.url, h.style.objectFit = "contain", j.overlay.before(h);
    }
    j.canvasImage.classList.add("drag-preview-hidden"), qo = [c.baseUrl, ...c.items.map((p) => p.url)], e.previewActive = !0;
  }
  for (let u = 0; u < c.items.length; u += 1) {
    const p = document.querySelector(`[data-resize-preview-item="${CSS.escape(c.items[u].id)}"]`), h = d[u];
    p.style.transformOrigin = "0 0", p.style.transform = `matrix(${h[0]},${h[1]},${h[2]},${h[3]},${h[4] * s.width / y.document.canvas.width},${h[5] * s.height / y.document.canvas.height})`;
  }
  j.canvas.dataset.resizePreview = "items";
}
function Hl(e) {
  if (!Vl(e)) {
    ef(e);
    return;
  }
  const t = Xy(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
  if (e.invalid = t === null, e.next = t ?? void 0, !t) {
    Ds(e);
    return;
  }
  lP(e, t);
  const n = j.overlay.querySelector(".handle-box");
  n && y.document && (n.style.left = `${t.x / y.document.canvas.width * 100}%`, n.style.top = `${t.y / y.document.canvas.height * 100}%`, n.style.width = `${t.width / y.document.canvas.width * 100}%`, n.style.height = `${t.height / y.document.canvas.height * 100}%`), Ki(e);
}
function ql(e, t, n) {
  if (e.mode === "resize") {
    Hl(e);
    return;
  }
  if (!y.document || !e.previewActive) return;
  const o = document.getElementById("drag-preview-selection");
  if (!o) return;
  const r = y.document.canvas;
  o.style.transformOrigin = "0 0", e.mode === "move" ? o.style.transform = `translate(${((e.adoptedDelta?.x ?? 0) + t) / r.width * 100}%, ${((e.adoptedDelta?.y ?? 0) + n) / r.height * 100}%)` : (o.style.transformOrigin = `${(e.bounds.x + e.bounds.width / 2) / r.width * 100}% ${(e.bounds.y + e.bounds.height / 2) / r.height * 100}%`, o.style.transform = `rotate(${e.turn}deg)`);
}
function Qu() {
  const e = j.canvas.getBoundingClientRect();
  return y.document && e.width !== 0 ? y.document.canvas.width / e.width : 1;
}
function Zy(e) {
  const t = y.drag;
  if (!t) return !1;
  const n = e.type === "keydown";
  if (e.key === "Escape")
    return n && (e.preventDefault(), Yt()), !0;
  if (e.key === "Control" || e.key === "Meta") {
    const o = n || e.ctrlKey || e.metaKey;
    return o !== t.free && (t.free = o, as(t)), !0;
  }
  return e.key !== "Shift" && e.key !== "Alt" ? !1 : (Qy(t, e.key === "Shift" ? n : e.shiftKey, e.key === "Alt" ? n : e.altKey), as(t), !0);
}
function Qy(e, t, n) {
  e.shift === t && e.alt === n || (e.shift = t, e.alt = n, e.epoch += 1, e.measurement = void 0);
}
function cP() {
  const e = or(), t = bs(), n = j.canvas.getBoundingClientRect(), o = Qu(), r = Math.floor((e.left + t.left - n.left) * o), s = Math.floor((e.top + t.top - n.top) * o);
  return {
    x: r,
    y: s,
    width: Math.ceil((e.left + e.width - t.right - n.left) * o) - r,
    height: Math.ceil((e.top + e.height - t.bottom - n.top) * o) - s
  };
}
function sh(e) {
  const { snap: t, guides: n, margins: o } = ir();
  if (!y.document || e.free || !t || e.mode === "resize" && e.origins.some(({ rotation: i }) => i % 360 !== 0)) return null;
  const r = _u(y.document), s = cP(), a = `${Tn}:${n}:${o}:${Object.values(s).join()}:${r === y.document.canvas ? "" : JSON.stringify(r.guides)}`;
  return e.snap?.key !== a && (e.snap = { key: a, lines: Uv({ canvas: r, layers: Me(y.document), moving: new Set(e.ids), guides: n, margins: o, view: s }) }), e.snap.lines;
}
function ah({ marks: e, ids: t }) {
  return (n) => {
    if (!e.length) return !0;
    const o = Uv({ canvas: n.canvas, layers: Me(n), moving: new Set(t), guides: !0, margins: !0 });
    return e.every((r) => XE(o, r));
  };
}
function dP(e) {
  if (!y.document || !We(e)) return !1;
  const t = Le(Me(y.document)), n = e.ids.flatMap((o) => {
    const r = t.find(({ layer: u }) => u.id === o), s = r ? Wu(t, r.parent) : null;
    if (!r || !s || !vt(r.layer)) return [];
    const { x: a, y: i, width: c, height: d } = r.layer.transform;
    return [{ layer: r.layer, x: a + s.x, y: i + s.y, width: c, height: d }];
  });
  return n.length !== e.ids.length ? !1 : (Object.assign(e, Gy(n)), !0);
}
function ef(e) {
  const t = e.cancelled || e.basis?.broken || !We(e);
  y.drag ? Yt() : nr(), !t && (ay(), he(f("status.layersChanged"), "error"));
}
function eb() {
  const e = y.drag ?? St;
  if (!(!e || !y.document)) {
    if (!e.basis || !ws(e.basis, Ct(y.document)) || !dP(e)) {
      ef(e);
      return;
    }
    if (e.version = Ie(y.document), e.snap = void 0, y.drag !== e) return Hl(e);
    !e.previewActive && e.mode !== "resize" && Zu(e.ids).then(() => {
      y.drag === e && bd(e);
    }), e.moved && as(e);
  }
}
let Ts = { key: "", nodes: [] };
function tb(e) {
  if (!y.document) return;
  const { canvas: t } = y.document, n = e.map(({ axis: o, at: r }) => `${o}${r}`).join();
  if (!(n === Ts.key && Ts.nodes.every((o) => o.isConnected))) {
    for (const o of Ts.nodes) o.remove();
    Ts = { key: n, nodes: e.map(({ axis: o, at: r }) => {
      const s = document.createElement("div");
      return s.className = `smart-guide ${o}`, s.dataset.position = String(r), s.dataset.paper = sx(t.background) ? "dark" : "light", s.style[o === "vertical" ? "left" : "top"] = Hh(t, { axis: o, position: r }), s;
    }) }, j.overlay.append(...Ts.nodes);
  }
}
function as(e, t) {
  if (!y.document || (t && (e.pointer = { x: t.clientX, y: t.clientY }, e.free = t.ctrlKey || t.metaKey, e.mode === "resize" && Qy(e, t.shiftKey, t.altKey)), !e.moved && Math.hypot(e.pointer.x - e.startX, e.pointer.y - e.startY) <= YE)) return;
  const n = j.canvas.getBoundingClientRect();
  if (n.width === 0) return;
  e.moved = !0;
  const o = Qu(), { start: r } = e, s = (d, u, p, h) => o === r.scale ? (d - u - (p - h)) * o : (d - p) * o - (u - h) * r.scale;
  let a = s(e.pointer.x, e.startX, n.left, r.left), i = s(e.pointer.y, e.startY, n.top, r.top);
  if (e.marks = [], e.mode === "move")
    ({ dx: a, dy: i, marks: e.marks } = JE(e.box, a, i, sh(e), Ep * o));
  else if (e.mode === "resize") {
    const d = sh(e);
    d && ({ dx: a, dy: i, marks: e.marks } = ZE(e.box, e.handle ?? "se", a, i, { ratio: sa(e), centre: e.alt }, d, Ep * o));
  } else {
    const d = { x: e.bounds.x + e.bounds.width / 2, y: e.bounds.y + e.bounds.height / 2 }, u = { x: (e.startX - r.left) * r.scale - d.x, y: (e.startY - r.top) * r.scale - d.y };
    e.turn = (Math.atan2(u.y + i, u.x + a) - Math.atan2(u.y, u.x)) * 180 / Math.PI;
  }
  if (e.lastDelta = { x: a, y: i }, ql(e, a, i), e.mode === "resize") {
    if (y.drag !== e) return;
    e.marks = e.next ? QE(e.next, e.marks) : [];
  }
  tb(e.marks);
  const c = j.overlay.querySelector(".handle-box");
  c && (e.mode === "move" ? (c.style.left = `${(e.bounds.x + a) / y.document.canvas.width * 100}%`, c.style.top = `${(e.bounds.y + i) / y.document.canvas.height * 100}%`) : e.mode === "rotate" && (c.style.transform = `rotate(${(e.origins.length === 1 ? e.origins[0].rotation : 0) + e.turn}deg)`));
}
function nb(e) {
  if (!y.document || e.length < 2) return [...e];
  const t = new Map(Le(Me(y.document)).map(({ layer: n, parent: o }) => [n.id, o]));
  return e.filter((n) => {
    for (let o = t.get(n); o; o = t.get(o)) if (e.includes(o)) return !1;
    return !0;
  });
}
window.addEventListener("pointermove", (e) => {
  y.drag && e.pointerId === y.drag.pointerId && as(y.drag, e);
});
window.addEventListener("pointerup", async (e) => {
  const t = y.drag;
  if (!t || e.pointerId !== t.pointerId || (as(t, e), y.drag !== t)) return;
  if (tb([]), t.mode === "resize") {
    if (t.lastDelta ??= { x: 0, y: 0 }, Hl(t), y.drag = null, St = t, aa(t), await t.measurement?.pending, St !== t) return;
    if (!Vl(t)) {
      ef(t);
      return;
    }
    if (t.invalid) {
      nr();
      return;
    }
    const s = Xy(t, t.lastDelta.x, t.lastDelta.y);
    if (!s) {
      nr();
      return;
    }
    if (s.x === t.bounds.x && s.y === t.bounds.y && s.width === t.bounds.width && s.height === t.bounds.height) {
      St = null, Kt(), ct();
      return;
    }
    const a = [];
    for (const { origin: i, next: c } of Jy(t, s)) {
      const d = c.x - i.absoluteX, u = c.y - i.absoluteY;
      (d !== 0 || u !== 0) && a.push({ op: "move", id: i.id, dx: d, dy: u }), (c.width !== i.width || c.height !== i.height) && a.push({ op: "resize", id: i.id, width: c.width, height: c.height });
    }
    if (St = null, !a.length) {
      Kt(), ct();
      return;
    }
    wn = t.previewActive ? t.version + 1 : null, Zs = null, await sn("resize selection", a, t, t.basis, ah(t)), delete j.canvas.dataset.resizePreview;
    return;
  }
  y.drag = null, aa(t);
  const { x: n, y: o } = t.lastDelta ?? { x: 0, y: 0 }, r = t.mode === "move" ? n === 0 && o === 0 ? [] : nb(t.ids).map((s) => ({ op: "move", id: s, dx: n, dy: o })) : t.turn ? t.origins.map((s) => ({ op: "rotate", id: s.id, degrees: Math.round((s.rotation + t.turn) * 10) / 10 })) : [];
  if (!r.length) {
    wn === null && Kt();
    return;
  }
  wn = Ie(y.document) + 1, Zs = t.mode === "move" ? { x: (t.adoptedDelta?.x ?? 0) + n, y: (t.adoptedDelta?.y ?? 0) + o } : null, sn(t.mode === "move" ? "move selection" : "rotate selection", r, t, t.basis, ah(t));
});
window.addEventListener("pointercancel", (e) => {
  y.drag?.pointerId === e.pointerId && Yt();
});
window.addEventListener("lostpointercapture", (e) => {
  y.drag?.pointerId === e.pointerId && Yt();
}, !0);
window.addEventListener("blur", Yt);
function is() {
  if (!y.document) return [];
  const e = Le(Me(y.document));
  return e.flatMap(({ layer: t, parent: n }) => {
    if (!Sn().includes(t.id)) return [];
    const o = Uu(e, n);
    return o ? [{
      layer: t,
      x: t.transform.x + o.x,
      y: t.transform.y + o.y,
      width: t.transform.width,
      height: t.transform.height
    }] : [];
  });
}
function ih(e = is()) {
  if (e.length === 0) return null;
  if (e.length === 1) {
    const t = e[0];
    return { x: t.x, y: t.y, width: t.width, height: t.height };
  }
  return zl(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function ob(e = is()) {
  return e.length === 0 ? null : zl(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function tf(e) {
  const t = e.getBoundingClientRect();
  return { left: t.left, top: t.top, width: t.width, height: t.height };
}
function or() {
  const e = j.stageViewport.getBoundingClientRect();
  return {
    left: e.left + j.stageViewport.clientLeft,
    top: e.top + j.stageViewport.clientTop,
    width: j.stageViewport.clientWidth,
    height: j.stageViewport.clientHeight
  };
}
function uP() {
  const e = or();
  return { x: e.left + e.width / 2, y: e.top + e.height / 2 };
}
function rb() {
  if (!y.document) return;
  Oi.reposition(), j.stageViewport.classList.add("has-canvas"), j.stageViewport.classList.toggle("at-fit", y.zoom === null), j.stage.classList.add("has-canvas");
  const e = bs(), t = Nu(y.document.canvas, y.zoom ?? ka(e)), n = or();
  hd = { width: n.width, height: n.height };
  const o = jv(n, e, $y, window.devicePixelRatio || 1), r = jy(o, Sy(t));
  Vu = { insets: e, margins: r, pasteboard: o }, Bi = t.scale, Wo = t, tr = { x: e.left + r.left, y: e.top + r.top }, j.canvas.style.width = `${t.width}px`, j.canvas.style.height = `${t.height}px`, j.canvas.style.margin = `${r.top}px ${r.right}px ${r.bottom}px ${r.left}px`, j.canvas.style.setProperty("--canvas-scale", String(t.scale)), j.stage.style.width = `${e.left + r.left + t.width + r.right + e.right}px`, j.stage.style.height = `${e.top + r.top + t.height + r.bottom + e.bottom}px`, ky(t);
}
function fP() {
  j.stageViewport.classList.remove("has-canvas", "at-fit"), j.stage.classList.remove("has-canvas"), j.stage.style.width = "", j.stage.style.height = "", j.canvas.style.margin = "";
}
let Tc = null;
function pP() {
  const e = window.devicePixelRatio || 1;
  if (Tc?.density !== e) {
    const t = document.createElement("div");
    t.className = "stage-scroll-probe", t.style.cssText = "position:absolute;top:0;left:0;width:100px;height:100px;overflow:scroll;visibility:hidden;contain:strict", document.body.append(t), Tc = { density: e, x: t.offsetWidth - t.clientWidth, y: t.offsetHeight - t.clientHeight }, t.remove();
  }
  return Tc;
}
function hP() {
  if (!y.document) return { x: 0, y: 0 };
  const e = bs(), t = Nu(y.document.canvas, y.zoom ?? ka(e));
  return {
    x: e.left + (j.stageViewport.clientWidth - e.left - e.right - t.width) / 2,
    y: e.top + (j.stageViewport.clientHeight - e.top - e.bottom - t.height) / 2
  };
}
function nf(e) {
  const t = window.devicePixelRatio || 1, n = (o) => Math.round(o * t) / t;
  j.stageViewport.scrollLeft = n(tr.x - e.x), j.stageViewport.scrollTop = n(tr.y - e.y), Bn = { left: j.stageViewport.scrollLeft, top: j.stageViewport.scrollTop }, vs(!0);
}
function Pa() {
  if (!y.document || !Bn) return !1;
  const e = j.stageViewport.scrollLeft, t = j.stageViewport.scrollTop;
  return Math.abs(e - Bn.left) < 0.75 && Math.abs(t - Bn.top) < 0.75 ? !1 : (Bn = { left: e, top: t }, y.pan = { x: tr.x - e, y: tr.y - t }, !0);
}
function of(e) {
  const t = e === null ? f("canvas.zoomFit") : `${ge(Math.round(e * 100))}%`;
  j.zoomValue.textContent !== t && (j.zoomValue.textContent = t);
}
function ls() {
  y.document && (Rn(), Pa(), rb(), nf(y.pan ?? hP()), of(y.zoom), j.zoomValue.title = y.zoom === null ? f("canvas.zoomFitPercent", { percent: ge(Math.round(ka() * 100)) }) : f("canvas.zoomResetFit"), vs());
}
function Ul() {
  !y.document || j.canvas.hidden || (y.zoom === null && (y.pan = null), ls(), no());
}
function sb() {
  Gn !== 0 && window.cancelAnimationFrame(Gn), Gn = 0, kt = null, j.canvas.style.transform = "", j.canvas.classList.remove("camera-moving"), window.clearTimeout(jo), jo = 0, ja.clearWaiting(), _n.clearWaiting(), md = null, Bn = null, Vu = null, Wo = null, Tt.layout(null), vn();
}
function no() {
  window.clearTimeout(jo), jo = window.setTimeout(() => {
    jo = 0, Rn(), FN(), vs(), vn();
  }, LN), vn();
}
function Wl() {
  if (!y.document || j.canvas.hidden) return null;
  const e = kt;
  if (e) {
    if (e.stale) {
      const o = j.canvas.getBoundingClientRect();
      e.left = o.left - e.painted.x, e.top = o.top - e.painted.y, e.view = or(), e.stale = !1;
    }
    return e;
  }
  const t = tf(j.canvas);
  if (t.width <= 0 || t.height <= 0) return null;
  const n = Ca();
  return kt = {
    left: t.left,
    top: t.top,
    width: t.width,
    height: t.height,
    view: or(),
    from: n,
    zoom: n,
    x: 0,
    y: 0,
    painted: { x: 0, y: 0 },
    zoomed: !1,
    stale: !1
  }, j.canvas.classList.add("camera-moving"), kt;
}
function ab(e) {
  const t = Vu;
  if (!t || !y.document) return;
  const n = e.zoomed ? Nu(y.document.canvas, e.zoom) : { width: e.width, height: e.height };
  let o = e.view, r = t.margins;
  if (e.zoomed && y.zoom === null) {
    const i = pP();
    o = { ...o, width: Math.max(1, o.width - i.x), height: Math.max(1, o.height - i.y) }, r = jv(o, t.insets, $y, window.devicePixelRatio || 1);
  } else e.zoomed && (r = t.pasteboard);
  e.zoomed && "scale" in n && (r = jy(r, Sy(n)));
  const s = LC(o, n, t.insets, r), a = (i, c) => Math.min(c.max, Math.max(c.min, i));
  e.x = a(e.left + e.x, s.left) - e.left, e.y = a(e.top + e.y, s.top) - e.top;
}
function ib() {
  Gn === 0 && (Gn = window.requestAnimationFrame(() => {
    Gn = 0, mP();
  }));
}
function mP() {
  const e = kt;
  e && (j.canvas.style.transform = `translate3d(${e.x}px, ${e.y}px, 0) scale(${e.zoom / e.from})`, e.painted = { x: e.x, y: e.y }, e.zoomed && of(e.zoom), vs(!0));
}
function gP(e, t, n) {
  const o = Wl();
  o && (lb(o, o.zoom * e, t, n), ib(), no());
}
function lb(e, t, n, o) {
  const r = Ii(t), s = r / e.zoom;
  s !== 1 && (e.x = n - e.left - (n - e.left - e.x) * s, e.y = o - e.top - (o - e.top - e.y) * s, e.zoom = r, e.zoomed = !0), ab(e);
}
function vP(e, t) {
  const n = Wl();
  if (!n) {
    j.stageViewport.scrollLeft -= e, j.stageViewport.scrollTop -= t;
    return;
  }
  (e !== 0 || t !== 0) && EN(), n.x += e, n.y += t, ab(n), ib(), no();
}
function Rn() {
  const e = kt;
  e && (e.stale && Wl(), kt = null, Gn !== 0 && window.cancelAnimationFrame(Gn), Gn = 0, j.canvas.style.transform = "", j.canvas.classList.remove("camera-moving"), y.document && (e.zoomed && (y.zoom = e.zoom), y.pan = {
    x: e.left + e.x - e.view.left,
    y: e.top + e.y - e.view.top
  }, rb(), nf(y.pan), of(y.zoom), j.zoomValue.title = y.zoom === null ? f("canvas.zoomFitPercent", { percent: ge(Math.round(ka() * 100)) }) : f("canvas.zoomResetFit"), vn()));
}
function xs(e, t = uP()) {
  if (!y.document) return;
  if (Rn(), e === null) {
    y.zoom = null, y.pan = null, ls(), no();
    return;
  }
  const n = Wl();
  n ? (lb(n, e, t.x, t.y), n.zoomed = !0, n.zoom = Ii(n.zoom), Rn()) : (y.zoom = Ii(e), ls()), no();
}
function rr(e) {
  const t = st();
  if (!y.document || !t) return;
  const n = Le(Me(y.document)), o = n.find(({ layer: b }) => b.id === e), r = o?.layer;
  if (r?.type !== "text" || !vt(r)) return;
  const s = Uu(n, o?.parent ?? null), a = gr(t);
  if (!s || !a) return;
  j.overlay.querySelector(".inline-text-editor")?.remove();
  const i = yP(t, r.id), c = Xa.get(i), d = c !== void 0 && c.from !== r.text, u = document.createElement("textarea");
  u.className = "inline-text-editor", u.value = c?.text ?? r.text, u.setAttribute("aria-label", f("canvas.editText")), u.dataset.i18nAttr = "aria-label:canvas.editText", u.style.left = `${(r.transform.x + s.x) / y.document.canvas.width * 100}%`, u.style.top = `${(r.transform.y + s.y) / y.document.canvas.height * 100}%`, u.style.width = `${r.transform.width / y.document.canvas.width * 100}%`, u.style.height = `${r.transform.height / y.document.canvas.height * 100}%`, u.style.transformOrigin = "center", u.style.transform = `rotate(${r.transform.rotation ?? 0}deg)`, u.style.fontFamily = r.fontFamily, u.style.fontSize = `max(12px, calc(${r.fontSize}px * var(--canvas-scale, 1)))`, u.style.lineHeight = String(r.lineHeight ?? 1.2), u.style.textAlign = r.align ?? "left", u.style.color = hN(r.color) ?? "#000000", j.overlay.append(u);
  const p = document.createElement("p");
  d && (p.id = "text-draft-warning", p.className = "inline-text-warning", p.setAttribute("role", "alert"), p.dataset.i18n = "status.textDraftOld", p.textContent = f("status.textDraftOld"), p.style.left = u.style.left, p.style.top = u.style.top, u.setAttribute("aria-describedby", p.id), j.overlay.append(p));
  const h = y;
  h.editingText = { id: r.id, original: r.text }, rn.add(a), u.focus(), u.select();
  let m = !1;
  const g = (b) => {
    if (m) return;
    m = !0;
    const w = u.value;
    if (u.remove(), p.remove(), h.editingText = null, Gi = null, rn.delete(a), b === "leave" && d && w !== r.text) {
      Xa.set(i, { text: w, from: c.from }), he(f("status.textKept"), "error"), ct();
      return;
    }
    if (Xa.delete(i), b === "discard" || w === r.text) return ct();
    ye("edit text", { op: "update", id: r.id, text: w }, (x) => {
      const C = y.document && We(t) ? y.document : null, S = C && Le(Me(C)).find((k) => k.layer.id === r.id)?.layer;
      if (!(S?.type === "text" && S.text === w)) {
        if (C && !S) {
          he(f("status.textLayerGone", { text: w }), "error");
          return;
        }
        Xa.set(i, { text: w, from: r.text }), S?.type === "text" && !y.drag && !St && !y.editingText && !Mt.size && rr(S.id), y.editingText?.id !== r.id ? he(f("status.textKept"), "error") : x instanceof Ne && x.code === "versionConflict" && he(f("status.textKeptOpen"), "error");
      }
    }, t, a);
  };
  Gi = () => g("leave"), u.addEventListener("keydown", (b) => {
    b.key === "Escape" ? (b.preventDefault(), g("discard")) : b.key === "Enter" && (b.ctrlKey || b.metaKey) && (b.preventDefault(), g("save"));
  }), u.addEventListener("blur", () => g("leave"));
}
let Gi = null;
const Xa = /* @__PURE__ */ new Map(), yP = (e, t) => `${e.project}
${e.document}
${t}`;
function Ta(e) {
  let t = da() ? Ot.get("popover") : void 0;
  const n = y.document;
  if (t && !(n && We(t.target) && Le(Me(n)).some(({ layer: r }) => t.ids.includes(r.id))) && (Kh(!1), t = void 0), !t) return Ei(() => lh(e, null));
  const o = ko;
  ko = t;
  try {
    Ei(() => lh(ht(), t));
  } finally {
    ko = o;
  }
}
function lh(e, t) {
  for (const s of Mc) s();
  Mc = [];
  const n = is(), o = ih(n);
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
      disabled: e.some((u) => !vt(u)) || i === "rotation" && e.length > 1,
      onCommit: (u) => {
        const p = Number(u);
        Number.isFinite(p) && !to(t, () => d(p)) && Ta(ht());
      }
    }), d = (u) => {
      const p = is(), h = ih(p), m = ht();
      if (h)
        if (i === "x" || i === "y") {
          const g = i === "x" ? u - h.x : 0, b = i === "y" ? u - h.y : 0;
          sn("position selection", m.map((w) => ({ op: "move", id: w.id, dx: g, dy: b })));
        } else if (i === "rotation" && m[0])
          ye("rotate layer", { op: "rotate", id: m[0].id, degrees: u });
        else {
          if (i === "width" && m.length === 1 && m[0]?.type === "text") {
            const { id: w, transform: { height: x } } = m[0], C = Math.max(1, u);
            Qo("resize text box", async (S, k) => {
              const E = await qh(S.project, w, u).then((A) => Math.max(1, Math.ceil(A.height)), () => x);
              return Wh(
                S.project,
                tt(S),
                "resize text box",
                [{ op: "resize", id: w, width: C, height: E }],
                Ie(k),
                mt(k)
              );
            });
            return;
          }
          const g = {
            ...h,
            width: i === "width" ? Math.max(1, u) : h.width,
            height: i === "height" ? Math.max(1, u) : h.height
          }, b = [];
          for (const w of p) {
            const x = p.length === 1 ? {
              x: w.x,
              y: w.y,
              width: i === "width" ? g.width : w.width,
              height: i === "height" ? g.height : w.height
            } : gv(w, h, g), C = x.x - w.x, S = x.y - w.y;
            (C || S) && b.push({ op: "move", id: w.layer.id, dx: C, dy: S }), b.push({
              op: "resize",
              id: w.layer.id,
              width: x.width,
              height: x.height
            });
          }
          sn("resize selection", b);
        }
    };
    Mc.push(c);
  }
}
let Mc = [];
function oo(e) {
  const t = e ?? !da();
  if (Kh(t), !t) return;
  eo("popover"), Ta(ht());
  const o = j.inspector.querySelector(".position-button")?.getBoundingClientRect(), r = j.inspector.getBoundingClientRect().left + 8, s = j.structure.getBoundingClientRect().left, a = (o?.right ?? r + 320) - 320;
  j.positionPopover.style.left = `${Math.max(r, Math.min(s - 332, a))}px`, j.positionPopover.style.top = `${Math.min(window.innerHeight - 520, (o?.bottom ?? 100) + 8)}px`, j.positionPopover.querySelector("[data-canvas-anchor]")?.focus();
}
const cb = "assemblash-layer-clipboard-v1";
function Yi() {
  if (!y.project || !y.document || Sn().length === 0) return !1;
  const e = Le(Me(y.document)), t = new Set(Sn()), n = e.filter(({ layer: o, parent: r }) => t.has(o.id) && (!r || !t.has(r))).map(({ layer: o }) => structuredClone(o));
  return sessionStorage.setItem(cb, JSON.stringify({ project: y.project, layers: n })), he(Ge("editor.copiedLayers", n.length)), n.length > 0;
}
function db() {
  if (!y.project) return null;
  try {
    const e = JSON.parse(sessionStorage.getItem(cb) ?? "null");
    return e?.project === y.project && Array.isArray(e.layers) ? e.layers : null;
  } catch {
    return null;
  }
}
function ub() {
  const e = db();
  if (!e || !y.project) {
    he(f("editor.nothingToPaste"), "error");
    return;
  }
  sn("paste layers", [{
    op: "insertLayerTree",
    sourceProject: y.project,
    layers: e,
    position: { at: "root" },
    offsetX: 20,
    offsetY: 20
  }]);
}
function Xi(e = "delete selection") {
  const t = ht();
  t.length === 0 || t.some((n) => !vt(n)) || sn(e, t.map((n) => ({ op: "delete", id: n.id })));
}
function Ja(e) {
  const t = Sn()[0];
  if (!y.document || !t || Sn().length !== 1) return;
  const n = (o) => {
    const r = Le(Me(o)), s = r.find(({ layer: p }) => p.id === t);
    if (!s || !vt(s.layer)) return null;
    const a = s.parent ? r.find(({ layer: p }) => p.id === s.parent)?.layer : null, i = a?.type === "group" ? a.children ?? [] : Me(o), c = i.findIndex((p) => p.id === t), d = i.length - 1, u = { front: d, forward: Math.min(d, c + 1), backward: Math.max(0, c - 1), back: 0 }[e];
    return u === c ? null : { op: "reorder", id: t, to: s.parent ? { at: "in", parent: s.parent, index: u } : { at: "root", index: u } };
  };
  !kn.size && !n(y.document) || ye(`send ${e}`, n);
}
function ia(e, t) {
  Dt.open(Kl(ht(), eo("menu")), e, t);
}
function Kl(e, t) {
  const n = e.length > 0 && e.every(vt), o = e.length === 1 ? e[0] : null, r = [], s = (c, d, u, p = !1, h) => {
    r.push({ kind: "item", key: c, icon: d, disabled: p, run: () => {
      to(t, u, h);
    } });
  }, a = () => {
    r.push({ kind: "separator" });
  };
  o?.type === "text" && (s("context.editText", "ph-pencil-simple", () => rr(o.id), !n, "layers"), a()), s("context.cut", "ph-scissors", () => {
    Yi() && Xi("cut layers");
  }, !n), s("context.copy", "ph-copy", () => {
    Yi();
  }, e.length === 0, "layers"), s("context.paste", "ph-clipboard-text", ub, !db(), "page"), s("context.duplicate", "ph-copy-simple", () => {
    sn("duplicate", e.map((c) => ({ op: "duplicate", id: c.id })));
  }, !n), s("context.delete", "ph-trash", () => Xi(), !n), a(), s("context.bringFront", "ph-arrow-line-up", () => Ja("front"), !o || !n), s("context.bringForward", "ph-arrow-up", () => Ja("forward"), !o || !n), s("context.sendBackward", "ph-arrow-down", () => Ja("backward"), !o || !n), s("context.sendBack", "ph-arrow-line-down", () => Ja("back"), !o || !n), a(), s("context.group", "ph-stack", () => {
    ye("group", { op: "group", ids: e.map((c) => c.id) });
  }, e.length < 2 || !n), s("context.ungroup", "ph-stack-minus", () => {
    o && ye("ungroup", { op: "ungroup", id: o.id });
  }, o?.type !== "group" || !n);
  const i = e.length > 0 && e.every((c) => c.locked);
  return s(i ? "context.unlock" : "context.lock", i ? "ph-lock-open" : "ph-lock", () => {
    const c = e.filter((d) => !!d.locked === i).map((d) => ({ op: "setLocked", id: d.id, locked: !i }));
    o && c[0] ? ye(i ? "unlock layer" : "lock layer", c[0]) : c.length && sn(i ? "unlock layers" : "lock layers", c);
  }, !e.length || e.some((c) => ts(c, !0) !== null)), s(o?.visible === !1 ? "context.show" : "context.hide", o?.visible === !1 ? "ph-eye" : "ph-eye-slash", () => {
    o && ye(o.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: o.id, visible: o.visible === !1 });
  }, !o || !n), s("context.rename", "ph-pencil-simple", () => {
    if (!o) return;
    Lo("layers");
    const c = j.layers.querySelector(`[data-id="${CSS.escape(o.id)}"]`);
    c && (c.focus(), c.dispatchEvent(new KeyboardEvent("keydown", { key: "F2", bubbles: !0 })));
  }, !o || !n, "layers"), a(), s("context.alignLeft", "ph-align-left-simple", () => Nr("left"), !n), s("context.alignHorizontalCenters", "ph-align-center-horizontal", () => Nr("centerHorizontal"), !n), s("context.alignRight", "ph-align-right-simple", () => Nr("right"), !n), s("context.alignTop", "ph-align-top-simple", () => Nr("top"), !n), s("context.alignVerticalMiddles", "ph-align-center-vertical", () => Nr("centerVertical"), !n), s("context.alignBottom", "ph-align-bottom-simple", () => Nr("bottom"), !n), s("context.distributeHorizontally", "ph-columns", () => {
    ye("distribute horizontally", { op: "distribute", ids: e.map((c) => c.id), axis: "horizontal" });
  }, !n || e.length < 3), s("context.distributeVertically", "ph-rows", () => {
    ye("distribute vertically", { op: "distribute", ids: e.map((c) => c.id), axis: "vertical" });
  }, !n || e.length < 3), r;
}
function Nr(e) {
  if (!y.document) return;
  const t = ht(), n = t.map((a) => a.id);
  if (t.length !== 1) {
    ye("align selection", { op: "align", ids: n, edge: e });
    return;
  }
  const o = ob(is());
  if (!o) return;
  let r = 0, s = 0;
  e === "left" && (r = -o.x), e === "centerHorizontal" && (r = y.document.canvas.width / 2 - (o.x + o.width / 2)), e === "right" && (r = y.document.canvas.width - (o.x + o.width)), e === "top" && (s = -o.y), e === "centerVertical" && (s = y.document.canvas.height / 2 - (o.y + o.height / 2)), e === "bottom" && (s = y.document.canvas.height - (o.y + o.height)), (r !== 0 || s !== 0) && ye("align layer to canvas", { op: "move", id: t[0].id, dx: r, dy: s });
}
function Ji(e) {
  Yt(), Ve("open", () => Ra(e), "read");
}
const Ma = /* @__PURE__ */ new Map();
let fb = [];
function Gl(e) {
  return e.record.state.document?.name ?? Ma.get(e.id) ?? e.id;
}
const pb = Z("project-tabs-root"), Go = new ny(pb, () => !Mt.active && dy()), bP = BE({
  images: Go,
  activate: (e) => {
    ue.active?.id !== e && (Yt(), Ve("switch tab", () => Ra(e), "read"));
  },
  close: (e) => {
    Yt(), Ve("close tab", () => xP(e));
  },
  move: (e, t) => {
    ue.move(e, t) && (dn(), Xn());
  }
}, pb);
function dn() {
  bP.setTabs(ue.all.map((e) => ({
    id: e.id,
    name: Gl(e),
    active: e === ue.active,
    changed: e.changed,
    group: e.group,
    revision: e.record.state.document ? e.record.thumbnailRevision : null
  }))), j.home.setAttribute("aria-pressed", String(ue.active === null));
}
async function wP(e) {
  const n = (await gx(e)).pages.map((s) => s.project), o = RE(n, ue.all.map((s) => s.id));
  if (o.kind === "empty") {
    he(f("pageSets.empty", { set: e }), "error");
    return;
  }
  if (o.kind === "tooMany") {
    he(f("pageSets.tooMany", { set: e, count: o.count, max: o.max }), "error");
    return;
  }
  const r = [];
  try {
    for (const s of o.toOpen) r.push([s, await Vd(s, cr(s))]);
  } catch (s) {
    for (const [a] of r) await Vh(a).catch(() => !1);
    throw s;
  }
  Ia();
  for (const [s, a] of r) {
    const { entry: i } = ue.open(s, () => Lu(s));
    i.record.state.document = a, i.record.thumbnailRevision++;
  }
  ue.arrange(o.order), ue.setGroup(e, o.pages), await cs(ue.find(o.pages[0])), Xn(), he(f("pageSets.opened", { set: e, count: o.pages.length }));
}
let wd = Promise.resolve();
function hb(e) {
  e.layerQuery = Qs, e.historySnapshot = yn, e.activeDock = Zr, e.addSection = j.addPanel.classList.contains("collapsed") ? null : ca, e.templateDraft = Zn.draft(), e.templateOpen = e.addSection === "add-template-section" && j.openTemplates.hidden, Ut?.keep();
}
Pn.configure({
  status: Ou,
  discard: Bv,
  canSave: NE,
  failedWrites: () => ad,
  async save(e, t) {
    const n = await Mt.outcome("save tabs", async () => {
      if (ad !== t || y.drag || St || y.editingText || document.querySelector("[data-scrubbing], [data-unapplied-paint]") || [...Jr.values()].some((s) => s.pending))
        throw new Error("unfinished edit");
      Rn(), Pa(), ue.active && hb(ue.active.record);
      const o = mb();
      await wd, await Bh(o);
      const r = Mu(await Ih());
      if (r.active !== o.active || JSON.stringify(r.projects) !== JSON.stringify(o.projects))
        throw new Error("the workspace did not confirm the open tabs");
      EE({
        identity: e,
        active: o.active,
        home: !ue.active,
        runs: [...Jr.values()],
        tabs: ue.all.map(({ id: s, changed: a, group: i, record: c }) => {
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
            pageCanvases: [...c.canvasDrafts].filter(([g]) => g !== m),
            template: h ? { ...h, values: [...h.values] } : void 0
          };
        })
      });
    }, { background: !0 });
    if (n.status !== "applied") throw n.error;
  }
});
function mb() {
  const e = ue.serialize();
  return e.active === null && Gt !== null && ue.has(Gt) && (e.active = Gt), e;
}
function Xn() {
  const e = mb();
  wd = wd.then(() => Bh(e)).catch((t) => {
    console.error("could not save the open tabs", t);
  });
}
function Ia() {
  OP(), Gi?.();
  const e = ue.active;
  if (!e) return;
  const t = e.record;
  Yt(), Qn.cancel(), Rn(), Pa(), sb(), hb(t), y.drag = null, Dt.close(), oo(!1), Kt(), gb(), ui++, pd++, gd++, uo.clear();
}
function gb() {
  Hi(null), pi = null, delete j.canvasImage.dataset.previewName, Vi = null, Yn = null, os();
}
function Yo(e) {
  ue.activate(e?.id ?? null), e && (Fd(e.id), xn.snapshot().visible && (xn.hide(), ca === "add-fonts-section" && An()), j.canvasEmpty.hidden = !0), Gt = null;
  const t = e?.record;
  if (y = t?.state ?? Au(null), Yv(y.document), Fh(y.project, y.document), Qs = t?.layerQuery ?? "", yn = t?.historySnapshot ?? null, Zr = t?.activeDock ?? "layers", t && !ch) {
    ch = !0;
    const n = Is("view");
    if ((n === "history" || n === "activity" || n === "properties") && (Zr = n), !an()) {
      const o = Is("drawer");
      o === "closed" ? t.addSection = null : o && la.some(([r]) => r === o) && (t.addSection = o);
    }
    j.structure.classList.toggle("dock-closed", Is("dock") === "closed"), j.dockToggle.setAttribute("aria-expanded", String(Xl())), Sd = Is("panels") === "hidden";
  }
  if (vr(), Ao.setCurrentProject(e?.id ?? null), t && t.addSection !== void 0) {
    if (t.addSection === null) An();
    else if (t.addSection !== ca || j.addPanel.classList.contains("collapsed")) {
      const n = la.find(([o]) => o === t.addSection);
      n && Ss(n[0], n[2]);
    }
  }
  dn();
}
async function Ra(e) {
  const t = ue.active, n = Gt;
  if (e && !ue.has(e) && !lf()) return;
  if (t && t.id === e) {
    y.selection = [], Kt(), await xd();
    return;
  }
  if (Ia(), e === null) {
    Yo(null), Vr(), Xn();
    return;
  }
  const o = ue.find(e);
  if (o) {
    await cs(o), Xn();
    return;
  }
  const { entry: r } = ue.open(e, () => Lu(e));
  try {
    Yo(r), await xd();
  } catch (s) {
    throw ue.close(r.id), Yo(null), Gt = n, t && ue.has(t.id) ? await cs(t).catch(() => Vr()) : Vr(), s;
  }
  dn(), Xn();
}
async function cs(e) {
  Yo(e);
  const t = e.record;
  if (!y.document) {
    await xd(t.templateDraft);
    return;
  }
  try {
    await bt();
  } catch (n) {
    throw hr(y.document), n;
  }
  await Zn.projectChanged(t.templateDraft), t.addSection === "add-template-section" && Jl(t.templateOpen), Yl(), dn(), he(f("projects.opened", { name: Gl(e) }));
}
async function xP(e) {
  const t = ue.find(e);
  if (!t) return;
  const n = Gl(t), o = ue.active === t;
  o && Ia();
  const { next: r } = ue.close(e);
  Gt === e && (Gt = ue.all[0]?.id ?? null), Go.forget(e), dn();
  const s = _d(e);
  o && await Oy(), await s, Fu(e), await Vh(e), o && (r ? await cs(r) : (Yo(null), Vr())), Xn(), he(f("tabs.closed", { name: n }));
}
async function SP(e) {
  const t = ue.find(e);
  if (!t) return;
  const n = ue.active === t;
  n && Ia();
  const { next: o } = ue.close(e);
  Gt === e && (Gt = ue.all[0]?.id ?? null), Go.forget(e), _d(e), Fu(e), il(e, null), n && (o ? await cs(o) : (Yo(null), Vr())), dn(), Xn();
}
async function jP(e, t, n) {
  const o = n ? { projects: n.tabs.map((s) => s.id), active: n.active } : Mu(t);
  for (const s of o.projects)
    if (!(ue.has(s) || e && e.size <= po && !e.has(s)))
      try {
        const a = await Vd(s, await _l(s));
        fa(s, tt({ project: s, document: a.id }));
        const { entry: i } = ue.open(s, () => Lu(s));
        i.record.state.document = a;
        const c = n?.tabs.find((d) => d.id === s && d.document === a.id);
        if (c && n) {
          i.changed = c.changed, i.group = c.group, i.record.state.selection = c.selection, i.record.state.pan = c.pan, i.record.state.zoom = c.zoom === null ? null : Ii(c.zoom), i.record.layerQuery = c.layerQuery, i.record.activeDock = c.activeDock, i.record.addSection = c.addSection, i.record.templateOpen = c.templateOpen, i.record.canvasDrafts = new Map(c.pageCanvases ?? []), c.canvas && i.record.canvasDrafts.set(a.id, c.canvas), c.template && (i.record.templateDraft = { ...c.template, values: new Map(c.template.values) });
          for (const d of n.runs)
            d.capture?.project !== s || d.capture.document !== a.id || !Array.isArray(d.rows) || (d.rows = d.rows.map((u) => ({ ...u, key: od().key })), Jr.set(Fl(d.capture), d));
        }
      } catch (a) {
        console.error(`could not restore the tab of ${s}`, a);
      }
  if (ue.size === 0) return;
  const r = ue.find(o.active) ?? ue.all[0];
  try {
    await cs(r);
  } catch (s) {
    It("open", s);
  }
  dn(), Xn();
}
function Yl() {
  j.renameProject.disabled = !y.project, j.duplicateProject.disabled = !y.project, j.deleteProject.disabled = !y.project, j.reload.disabled = !y.project;
}
async function xd(e = null) {
  try {
    await bt();
  } catch (t) {
    const n = t instanceof Ne ? t.details : null, o = n && typeof n.pid == "number" ? n.pid : null;
    if (!(t instanceof Ne) || t.code !== "projectLocked" || o === null || !y.project)
      throw t;
    const r = Ma.get(y.project) ?? y.project;
    if (!window.confirm(f("projects.recoverLockConfirm", { pid: o, tab: r }))) throw t;
    await ex(y.project, o), await bt(), he(f("projects.recovered"));
  }
  if (await Zn.projectChanged(e), Yl(), dn(), he(f("projects.opened", { name: y.document?.name ?? y.project ?? "" })), y.project)
    try {
      const t = await tx(y.project);
      if (t.reclaimedLock) {
        const { pid: n, host: o } = t.reclaimedLock;
        he(
          f("projects.reclaimedLock", { pid: n, host: o })
        );
      }
    } catch (t) {
      console.error("could not check for an automatically reclaimed lock", t);
    }
}
j.reload.addEventListener("click", () => {
  Ve("reload", async () => {
    await bt(), he(f("projects.refreshed"));
  }, "read");
});
j.newProject.addEventListener("click", () => {
  Ao.setOpen(!1), my.open();
});
let Gt = null;
async function vb() {
  const e = ue.active;
  e && (Ia(), Yo(null), Gt = e.id, Vr());
}
function rf() {
  if (!ue.active) {
    j.canvasEmpty.scrollTop = 0;
    return;
  }
  Yt(), Ve("home", vb, "read");
}
j.home.addEventListener("click", rf);
Z("home-logo").addEventListener("click", rf);
j.agents.addEventListener("click", () => {
  cd.open();
});
const la = [
  ["add-text-section", "toolbar.textButton", j.addText],
  ["add-shape-section", "toolbar.elementsButton", j.addShape],
  ["add-upload-section", "toolbar.uploadsButton", j.addImage],
  ["add-template-section", "toolbar.templatesButton", j.templatesToggle],
  ["add-fonts-section", "toolbar.fontsButton", j.addFonts]
];
function yb(e) {
  for (const t of [j.selectTool, j.addText, j.addShape, j.addImage, j.templatesToggle, j.addFonts]) {
    const n = t === e;
    t.classList.toggle("active", n), t.setAttribute("aria-pressed", String(n));
  }
}
let ca = "add-text-section", ch = !1, Sd = !1;
function an() {
  return window.matchMedia("(max-width: 900px)").matches;
}
function Xl() {
  return an() ? j.structure.classList.contains("mobile-open") : !j.structure.classList.contains("dock-closed");
}
function $n(e) {
  e && Io(!1, !1), an() ? j.structure.classList.toggle("mobile-open", e) : (j.structure.classList.toggle("dock-closed", !e), y.project && us("dock", e ? "open" : "closed")), j.dockToggle.setAttribute("aria-expanded", String(Xl()));
}
function _r() {
  return j.workspace.classList.contains("panels-hidden");
}
function Io(e, t = !0) {
  if (e === _r() || e && j.canvas.hidden) return;
  const n = document.activeElement, o = j.templatesPanel, r = n instanceof HTMLElement && [j.addPanel, j.structure, j.inspector, document.getElementById("selection-tools-root"), j.selectTool.closest(".toolrail"), j.positionPopover, o].some((s) => s?.contains(n));
  j.workspace.classList.toggle("panels-hidden", e), y.project && us("panels", e ? "hidden" : "shown"), Fw(e), e && (oo(!1), o.classList.contains("open") && (Zn.setOpen(!1), j.openTemplates.hidden = !1), r && (j.canvas.hidden ? j.panelsToggle.getClientRects().length > 0 ? j.panelsToggle : j.home : j.canvas).focus()), t && he(e ? f("panels.hiddenStatus", { keys: Lh("panels.toggle") }) : f("panels.shownStatus"));
}
let Vs = null;
function Ss(e = "add-text-section", t = j.addText) {
  Io(!1, !1), ca = e, y.project && !an() && us("drawer", e), es.setVisible(e === "add-fonts-section");
  const n = document.activeElement;
  n instanceof HTMLButtonElement && !j.addPanel.contains(n) ? Vs = n : (j.addPanel.classList.contains("collapsed") || !Vs) && (Vs = t), j.addPanel.classList.remove("collapsed"), an() && $n(!1);
  const o = la.find(([r]) => r === e)?.[1] ?? "toolbar.textButton";
  j.addPanelTitle.dataset.i18n = o, j.addPanelTitle.textContent = f(o);
  for (const [r] of la) {
    const s = document.getElementById(r);
    s && (s.hidden = r !== e);
  }
  Jl(e === "add-template-section"), j.addPanel.scrollTop = 0, yb(t);
}
function Jl(e = !0) {
  const t = e && Zn.isVisible();
  Zn.setOpen(t), j.openTemplates.hidden = t;
}
function An() {
  y.project && !an() && us("drawer", "closed"), es.setVisible(!1), j.addPanel.classList.add("collapsed"), yb(j.selectTool);
}
function kP() {
  const e = Vs;
  An(), Vs = null, e && e.isConnected && e.getClientRects().length > 0 ? e.focus() : j.canvas.hidden || j.canvas.focus();
}
j.addPanelClose.addEventListener("click", An);
j.addText.addEventListener("click", () => Ss("add-text-section", j.addText));
j.addShape.addEventListener("click", () => Ss("add-shape-section", j.addShape));
j.addImage.addEventListener("click", () => Ss("add-upload-section", j.addImage));
j.templatesToggle.addEventListener("click", () => Ss("add-template-section", j.templatesToggle));
j.addFonts.addEventListener("click", () => {
  Ve("fonts", () => sr(), "read");
});
async function sr(e = !1) {
  Ss("add-fonts-section", j.addFonts), await es.reload(), e && es.focusInstall();
}
async function CP(e) {
  try {
    return ((await kh()).packs.mono ?? []).find((n) => e.includes(n));
  } catch {
    return;
  }
}
class sf extends Error {
}
async function EP(e) {
  const t = st();
  t && await Na(`add ${e}`, ss(t, []), (n, o) => NP(e, n, o), {
    done: ({ created: n }) => {
      const o = { plain: "text.plain", heading: "text.heading", subheading: "text.subheading", body: "text.body", caption: "text.caption" }[e];
      he(f("editor.addedText", { preset: f(o) }));
      const [r] = n ?? [];
      r && y.selection.join() === r && rr(r);
    },
    // Text needs a font, and this is a browser: sending somebody to a command
    // line for the one thing the page just refused to do is the defect, not
    // the fix. The panel that installs fonts opens instead, on the button,
    // where the full explanation of the install is written.
    onRefusal: (n) => {
      n instanceof sf && sr(!0).catch((o) => It("fonts", o));
    }
  });
}
async function NP(e, t, n) {
  const o = await vx(), r = (e === "caption" ? await CP(o) : void 0) ?? o[0];
  if (!r) throw new sf();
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
  return lr(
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
    mt(n)
  );
}
async function PP(e, t, n) {
  const o = {
    rect: { width: 320, height: 240 },
    ellipse: { width: 320, height: 240 },
    line: { width: 400, height: 24 }
  }[e], r = {
    x: Math.round((n.canvas.width - o.width) / 2),
    y: Math.round((n.canvas.height - o.height) / 2),
    width: o.width,
    height: o.height
  }, s = e === "line" ? { stroke: { color: ly, width: cy } } : { fill: $u }, a = e === "rect" ? { kind: "rect", cornerRadius: 0 } : { kind: e };
  return lr(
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
    mt(n)
  );
}
async function TP(e, t, n) {
  const s = {
    x: Math.round((n.canvas.width - 320) / 2),
    y: Math.round((n.canvas.height - 240) / 2),
    width: 320,
    height: 240
  };
  return lr(
    t.project,
    tt(t),
    {
      op: "create",
      position: { at: "root" },
      transform: s,
      type: "shape",
      shape: { kind: "path", d: e },
      fill: $u
    },
    Ie(n),
    !1,
    mt(n)
  );
}
j.addPanel.addEventListener("click", (e) => {
  const t = e.target, o = t.closest("[data-text-preset]")?.dataset.textPreset, r = st();
  o && EP(o);
  const s = t.closest("[data-shape]")?.dataset.shape;
  if (s === "rect" || s === "ellipse" || s === "line") {
    const a = { rect: "shapes.rectangle", ellipse: "shapes.ellipse", line: "shapes.line" }[s];
    Qo(
      `add ${s}`,
      (i, c) => PP(s, i, c),
      r,
      () => he(f("editor.addedShape", { kind: f(a) }))
    );
  }
  s === "path" && r && xa("editor.addPathTitle", "editor.pathDataLabel", "editor.addPathButton", (a) => {
    Qo("add path", (i, c) => TP(a, i, c), r, () => he(f("editor.addedPath")));
  });
});
j.undo.addEventListener("click", () => bb("undo"));
j.redo.addEventListener("click", () => bb("redo"));
let dh = !1;
window.addEventListener("click", (e) => {
  const t = e.target instanceof Element && e.target.closest("[data-once]") !== null;
  e.detail <= 1 ? dh = t : (t || dh) && (e.preventDefault(), e.stopImmediatePropagation());
}, !0);
function bb(e) {
  if (Bo.isOpen() || !y.project) return;
  const t = Mt.lastWrite, n = Bo.count(), o = [...fi].filter((a) => a.project === y.project).at(-1), r = o && o.direction !== e ? o : null, s = { project: y.project, direction: e, done: !1 };
  fi.add(s), zi(), ys(e, async (a) => {
    t?.failed || Bo.count() !== n || r && !r.done || (await MP(a, e), s.done = Bo.count() === n);
  }).finally(() => {
    fi.delete(s), zi();
  });
}
async function MP(e, t) {
  const n = nn.get(e);
  for (let o = 0; o < 2; o++) {
    const r = n?.next(t);
    if (r && "take" in r)
      try {
        return await xb(e, t, r.take);
      } catch (a) {
        if (!wb(a)) throw a;
      }
    const s = await jd(e);
    if (!n?.find(s)) return kd(e, t, s);
  }
  kd(e, t, await jd(e));
}
function wb(e) {
  return e instanceof Ne && e.code === "historyStepChanged";
}
async function jd(e) {
  const t = await Id(e);
  if (!t || t.undoStep === void 0) throw new Ne("editorTooOld", "no steps", null);
  return t;
}
function kd(e, t, n, o = !1) {
  if (y.project !== e) return;
  const r = t === "undo" ? n.undoStep : n.redoStep;
  if (!r) {
    nn.get(e)?.none(t), he(f(t === "undo" ? "steps.nothingToUndo" : "steps.nothingToRedo"));
    return;
  }
  const s = n.pages.findIndex((a) => a.pageId === r.pageId);
  Bo.ask({
    direction: t,
    project: e,
    changed: o,
    transaction: r.transaction,
    text: () => ({
      change: eE(r),
      page: r.pageId === void 0 ? f("steps.pageList") : s < 0 ? f("steps.otherPage") : f("pages.pageName", { index: s + 1 }),
      by: nn.get(e)?.isOwn(r.transaction) ? f("activity.you") : tE(r)
    }),
    confirm: () => {
      ys(t, async () => {
        try {
          await xb(e, t, r.transaction);
        } catch (a) {
          if (!wb(a)) throw a;
          kd(e, t, await jd(e), !0);
        }
      });
    }
  }), Ve("follow", () => bt(), "background");
}
async function xb(e, t, n) {
  const o = So(), r = er(), s = y.document && Ct(y.document), a = await yx(e, t, n);
  if (await _l(e), y.project !== e) return;
  const i = ot.get(e)?.root, c = i && r ? bx(i, o, So(), r, a.pageId ?? null) : null;
  if (c?.list) {
    Ty(e, o, So()), await bt(c.page), he(f(t === "undo" ? "status.undoPagesDone" : "status.redoPagesDone"));
    return;
  }
  if (he(f(t === "undo" ? "status.undoDone" : "status.redoDone", { version: a.version })), c && c.page !== r) await Bu(c.page);
  else {
    const d = s && a.version === Ie(s) + (t === "undo" ? -1 : 1);
    await vd(d ? s : null, a, () => bt());
  }
}
j.exportButton.addEventListener("click", () => hy.open());
wx((e, t) => Cd(
  e,
  e.type === "image/svg+xml" || e.name.toLowerCase().endsWith(".svg") ? "svg" : "image",
  void 0,
  t || void 0
), st);
xx(IP);
function IP(e) {
  Qo(
    "add asset",
    (t, n) => Sb(t, n, e, mt(n)),
    void 0,
    (t) => he(f("uploads.addedVersion", { name: Ox(e), version: t.version }))
  );
}
function Sb(e, t, n, o, r = n.mediaType === "image/svg+xml", s) {
  const { width: a, height: i } = wC(n, t.canvas), c = {
    x: Math.round(s?.x ?? (t.canvas.width - a) / 2),
    y: Math.round(s?.y ?? (t.canvas.height - i) / 2),
    width: a,
    height: i
  };
  return lr(e.project, tt(e), {
    op: "create",
    position: { at: "root" },
    transform: c,
    asset: n.id,
    ...r ? { type: "svg" } : { type: "image", fit: "contain" }
  }, Ie(t), !1, o);
}
async function jb(e, t, n) {
  const { asset: o, version: r, previousRevision: s, revision: a } = await Rd(e.project, tt(e), n);
  if (!s || !a) throw new Ne("editorTooOld", "no revision", null);
  if (r !== Ie(t) || s !== mt(t)) throw new Ne("versionConflict", "edit not made", null);
  return { asset: o, revision: a };
}
function kb(e, t, n, o, r) {
  return new Promise((s, a) => {
    const i = () => !!(n && y.document && We(t) && !ws(n, Ct(y.document)));
    let c = n ? null : ss(t, []);
    if (n && !to(n, () => {
      c = ss(t, []);
    })) return a(new Error(f(i() ? "status.dialogOld" : y.project === t.project ? "status.editNotSentPage" : "status.editNotSent")));
    Na(e, c, o, {
      done: r,
      silent: !0,
      onRefusal: (d) => a(new Error(i() ? f("status.dialogOld") : d instanceof Ne ? d.code === "malformedRequest" ? d.message : ms(d) : d instanceof al ? py(d) : String(d)))
    }).then((d) => {
      d && s();
    });
  });
}
Z("open-generated").addEventListener("click", () => {
  const e = st();
  if (!e) {
    he(f("generated.needsProject"), "error");
    return;
  }
  uy.insert((t) => kb("insert generated layer", e, null, async (n, o) => {
    const r = await Sx(n.project, tt(n), t, Ie(o), mt(o));
    return { ...r, created: [r.layer] };
  }, (n) => he(f("generated.addedVersion", { version: n.version }))));
});
function Cd(e, t, n, o = st()) {
  e && Qo(t === "svg" ? "add vector" : "add image", async (r, s) => {
    j.uploadFeedback.textContent = f("uploads.uploading", { name: e.name });
    const { asset: a, revision: i } = await jb(r, s, e);
    return Sb(r, s, a, i, a.mediaType === "image/svg+xml" || t === "svg", n);
  }, o, (r) => {
    he(f("uploads.addedVersion", { name: e.name, version: r.version }));
  }).then((r) => {
    j.uploadFeedback.textContent = f(r ? "uploads.added" : "uploads.failed", { name: e.name });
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
    Cd(t, t.type === "image/svg+xml" ? "svg" : "image");
    return;
  }
  const o = {
    x: (e.clientX - n.left) / n.width * y.document.canvas.width - 150,
    y: (e.clientY - n.top) / n.height * y.document.canvas.height - 100
  };
  Cd(t, t.type === "image/svg+xml" ? "svg" : "image", o);
});
function Lo(e) {
  Zr = e, y.project && us("view", e), Rt();
}
j.historyShortcut.addEventListener("click", () => Lo("history"));
j.dockToggle.addEventListener("click", () => {
  const e = !Xl();
  $n(e), e && (an() && An(), j.layersTab.focus());
});
j.selectTool.addEventListener("click", () => {
  y.document && (An(), Zn.setOpen(!1), an() && $n(!1), j.canvas.focus());
});
j.positionClose.addEventListener("click", () => oo(!1));
j.positionPopover.addEventListener("click", (e) => {
  const t = Ot.get("popover");
  !t || !e.target.closest("[data-canvas-anchor], [data-layout]") || to(t, () => RP(e)) || Ta(ht());
});
function RP(e) {
  const t = e.target.closest(
    "[data-canvas-anchor], [data-layout]"
  ), n = t?.dataset.canvasAnchor;
  if (n && !t.disabled && Sn().length > 0 && y.document) {
    const a = is(), i = ob(a);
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
    const u = [], p = d.horizontal === "left" ? 0 : d.horizontal === "right" ? y.document.canvas.width - i.width : (y.document.canvas.width - i.width) / 2, h = d.vertical === "top" ? 0 : d.vertical === "bottom" ? y.document.canvas.height - i.height : (y.document.canvas.height - i.height) / 2;
    for (const m of ht())
      u.push({ op: "move", id: m.id, dx: p - i.x, dy: h - i.y });
    oo(!1), aP(`place layer ${t.title.toLowerCase()}`, u);
    return;
  }
  const o = t?.dataset.layout;
  if (!o || t.disabled || Sn().length === 0) return;
  const r = [...Sn()];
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
  da() && !j.positionPopover.contains(t) && !j.inspector.contains(t) && oo(!1), Dt.isOpen() && !j.contextMenu.contains(t) && Dt.close();
});
j.openTemplates.addEventListener("click", () => {
  if (!Zn.isVisible()) {
    he(f("editor.noSlotsHint")), An(), Lo("properties"), $n(!0);
    return;
  }
  Jl(!0), j.templatesPanel.scrollIntoView({ block: "nearest" });
});
j.templatesClose.addEventListener("click", () => Jl(!1));
j.zoomOut.addEventListener("click", () => xs(Ca() / 1.2));
j.zoomIn.addEventListener("click", () => xs(Ca() * 1.2));
j.zoomValue.addEventListener("click", () => xs(null));
j.zoom100.addEventListener("click", () => xs(1));
j.zoomFit.addEventListener("click", () => xs(null));
j.panelsToggle.addEventListener("click", () => Io(!_r()));
j.editCanvas.addEventListener("click", () => {
  Dt.close(), y.selection = [], Rt(), ct(), rt(), Lo("properties"), Io(!1, !1), $n(!0);
});
function Cb(e) {
  if (!(e.ctrlKey || e.metaKey) || (e.preventDefault(), y.drag || Qn.active || j.overlay.querySelector(".selection-marquee"))) return;
  const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? e.deltaY * 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? e.deltaY * j.stageViewport.clientHeight : e.deltaY, n = Math.exp(-t * Math.log(1.1) / 100);
  gP(n, e.clientX, e.clientY);
}
j.stageViewport.addEventListener("wheel", Cb, { passive: !1 });
Z("rulers").addEventListener("wheel", (e) => {
  if (e.ctrlKey || e.metaKey) Cb(e);
  else {
    const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? j.stageViewport.clientHeight : 1, [n, o] = e.shiftKey && e.deltaX === 0 ? [e.deltaY, 0] : [e.deltaX, e.deltaY];
    j.stageViewport.scrollBy(n * t, o * t);
  }
}, { passive: !1 });
j.stageViewport.addEventListener("scroll", () => {
  !y.document || j.canvas.hidden || !Pa() || (kt && (kt.stale = !0), no(), kt || vs(!0));
}, { passive: !0 });
function Eb() {
  j.structure.classList.remove("mobile-open"), an() && (es.setVisible(!1), j.addPanel.classList.add("collapsed")), j.dockToggle.setAttribute("aria-expanded", String(Xl()));
}
const AP = new MutationObserver(Ul);
for (const e of [j.workspace, j.addPanel, j.structure])
  AP.observe(e, { attributes: !0, attributeFilter: ["class"] });
const Ic = j.statusChromeRoot.querySelector(".notice-stack");
Ic && new ResizeObserver(() => {
  const e = Ic.offsetHeight;
  j.workspace.style.setProperty("--notice-height", `${e}px`), j.workspace.toggleAttribute("data-notice", e > 0), Ul();
}).observe(Ic);
window.addEventListener("resize", () => {
  Ul(), Eb();
});
const LP = new ResizeObserver(Ul);
LP.observe(j.stageViewport);
Eb();
let ds = !1, Lr = null, af = !1, Nb = !1, Br = null;
window.addEventListener("keydown", (e) => {
  ["Shift", "Control", "Alt", "Meta"].includes(e.key) || (af = !0);
}, { capture: !0 });
window.addEventListener("pointerdown", () => {
  af = !1;
}, { capture: !0 });
window.addEventListener("focusin", () => {
  Nb = af;
}, { capture: !0 });
j.stageViewport.addEventListener("pointermove", (e) => {
  e.pointerType !== "touch" && (Br = { x: e.clientX, y: e.clientY });
}, { passive: !0 });
j.stageViewport.addEventListener("pointerleave", () => {
  Br = null;
});
j.canvas.addEventListener("blur", () => {
  delete j.canvas.dataset.pointerFocus;
});
function $P() {
  if (!Br) return !1;
  const e = document.elementFromPoint(Br.x, Br.y);
  return e !== null && j.stageViewport.contains(e);
}
function DP(e) {
  e.pointerType !== "touch" && (Br = { x: e.clientX, y: e.clientY }), !(!y.document || j.canvas.hidden) && (Zi(e.target) || (j.canvas.dataset.pointerFocus = "", document.activeElement !== j.canvas && j.canvas.focus({ preventScroll: !0 })));
}
window.addEventListener("keyup", (e) => {
  Zy(e) || e.code === "Space" && (ds && e.preventDefault(), ds = !1, j.stageViewport.classList.remove("pan-ready"));
});
window.addEventListener("blur", () => {
  ds = !1, j.stageViewport.classList.remove("pan-ready"), Lr?.();
});
j.stageViewport.addEventListener("pointerdown", (e) => {
  if (DP(e), e.button !== 1 && !(ds && e.button === 0)) {
    Rn();
    return;
  }
  e.preventDefault(), e.stopPropagation(), Lr?.();
  let t = { x: e.clientX, y: e.clientY };
  j.stageViewport.classList.add("panning");
  const n = (s) => {
    s.pointerId === e.pointerId && (vP(s.clientX - t.x, s.clientY - t.y), t = { x: s.clientX, y: s.clientY });
  }, o = () => {
    window.removeEventListener("pointermove", n), window.removeEventListener("pointerup", r), window.removeEventListener("pointercancel", r), window.removeEventListener("blur", o), j.stageViewport.classList.remove("panning"), Lr === o && (Lr = null), kt && (Rn(), no());
  }, r = (s) => {
    if (s.pointerId !== e.pointerId || (o(), e.button !== 0 || s.type !== "pointerup")) return;
    const a = (i) => {
      i.preventDefault(), i.stopPropagation();
    };
    window.addEventListener("click", a, { capture: !0, once: !0 }), window.setTimeout(() => window.removeEventListener("click", a, { capture: !0 }), 0);
  };
  Lr = o, window.addEventListener("pointermove", n), window.addEventListener("pointerup", r), window.addEventListener("pointercancel", r), window.addEventListener("blur", o, { once: !0 });
}, { capture: !0 });
const OP = kC(
  j.stage,
  j.overlay,
  () => !!(y.document && !y.drag && !St && !Qn.active && !y.editingText && !ds && !Lr && !Dt.isOpen() && !da()),
  (e, t) => {
    !e.length && !y.selection.length || (y.selection = t ? [.../* @__PURE__ */ new Set([...y.selection, ...e])] : e, Rt(), rt(), ct());
  }
), zP = 'button, a[href], summary, [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="tab"], [role="treeitem"]', Pb = 'dialog, [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]';
function FP(e) {
  if (!y.document || j.canvas.hidden || y.editingText || pt.isOpen() || Dt.isOpen()) return !1;
  const t = e instanceof Element ? e : null;
  return !t || t === document.body || t === document.documentElement ? !0 : Zi(t) || t.closest(Pb) ? !1 : t === j.canvas || !Nb && $P() ? !0 : j.stageViewport.contains(t) && !t.closest(zP);
}
function Zi(e) {
  const t = e;
  return t ? t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable : !1;
}
function Tb() {
  if (y.drag || St || y.editingText || pt.isOpen() || Uo.isOpen()) return;
  const e = [], t = (a, i, c, d = "commands.actions", u) => {
    const p = Th.find((h) => h.label === a);
    e.push({
      id: a,
      label: f(a),
      group: f(d),
      icon: i,
      run: c,
      keywords: u,
      hint: p ? Lh(p.id) : void 0
    });
  };
  t("projects.newButton", "ph-plus", () => j.newProject.click()), t("settings.openButton", "ph-gear-six", () => j.settings.click()), t("shortcuts.title", "ph-keyboard", Uo.shortcuts), t("agents.dialogTitle", "ph-plugs-connected", () => j.agents.click()), t("fonts.openTools", "ph-text-aa", () => {
    Ve("fonts", () => sr(), "read");
  });
  const n = y.document;
  if (n) {
    t("home.button", "ph-house", rf), t("export.openButton", "ph-export", () => j.exportButton.click()), t("projects.reloadButton", "ph-arrows-clockwise", () => j.reload.click()), j.undo.disabled || t("history.undo", "ph-arrow-counter-clockwise", () => j.undo.click()), j.redo.disabled || t("history.redo", "ph-arrow-clockwise", () => j.redo.click()), t("shortcuts.panelsToggle", "ph-sidebar", () => j.panelsToggle.click());
    const a = `guide ${f("guides.section")}`;
    t("editor.canvasSizeBackground", "ph-frame-corners", () => j.editCanvas.click(), void 0, a), t("guides.add", "ph-line-segments", () => {
      j.editCanvas.click();
      const i = document.querySelector("#guide-new-position");
      i?.focus(), i?.scrollIntoView({ block: "center" });
    }, void 0, a);
    for (const { name: i, label: c, icon: d } of jx)
      t(c, d, () => rl(i), "view.menu", i === "guides" ? a : void 0);
    for (const [i, c] of [
      ["properties", "properties.tab"],
      ["layers", "layers.tab"],
      ["history", "history.tab"],
      ["activity", "activity.tab"]
    ])
      t(c, "ph-sidebar-simple", () => {
        an() && An(), $n(!0), Lo(i);
      });
    for (const [, i, c] of la)
      c !== j.addFonts && t(i, "ph-plus", () => c.click());
    for (const i of Kl(ht(), eo("palette")))
      i.kind === "item" && !i.disabled && t(i.key, i.icon, i.run, "editor.selectionTools");
    t("canvas.zoomFitButton", "ph-corners-out", () => j.zoomFit.click(), "canvas.zoomLabel");
    for (const i of [25, 50, 100, 200, 400, 800])
      e.push({
        id: `zoom-${i}`,
        group: f("canvas.zoomLabel"),
        label: `${i}%`,
        icon: "ph-magnifying-glass",
        run: () => xs(i / 100)
      });
  }
  for (const a of ue.all)
    e.push({
      id: `tab-${a.id}`,
      group: f("commands.open"),
      label: Gl(a),
      icon: "ph-tabs",
      keywords: a.id,
      run: () => {
        a !== ue.active && Ji(a.id);
      }
    });
  for (const a of fb) {
    const i = a.name || a.id;
    ue.has(a.id) || e.push({
      id: `project-${a.id}`,
      group: f("projects.recentLabel"),
      label: i,
      keywords: a.id,
      icon: "ph-folder-open",
      run: () => Ji(a.id)
    }), a.isTemplate && e.push({
      id: `template-${a.id}`,
      group: f("home.useTemplate"),
      label: i,
      keywords: a.id,
      icon: "ph-copy",
      run: () => cf(a.id, i)
    });
  }
  if (n)
    for (const [a, { layer: i }] of Le(Me(n)).entries())
      e.push({
        id: `layer-${i.id}`,
        group: f("layers.tab"),
        icon: "ph-stack",
        label: $b(i, a),
        keywords: i.type === "text" ? i.text.slice(0, 160) : i.type,
        run: () => {
          y.document?.id === n.id && Db(i.id);
        }
      });
  const o = zu(), r = o?.type === "text" && vt(o), s = Ot.get("palette") ?? null;
  for (const a of go.families)
    e.push({
      id: `font-${a}`,
      group: f(r ? "commands.font" : "commands.browseFont"),
      label: a,
      icon: "ph-text-aa",
      run: () => {
        r ? o.fontFamily !== a && to(s, () => {
          ye("change font", { op: "update", id: o.id, fontFamily: a });
        }) : Ve("fonts", async () => {
          await sr();
          const i = document.querySelector(`#font-list [data-family="${CSS.escape(a)}"]`);
          i && (i.tabIndex = -1, i.focus());
        }, "read");
      }
    });
  Dt.close(), oo(!1), Uo.open(e);
}
Z("command-palette").addEventListener("click", Tb);
window.addEventListener("keydown", (e) => {
  if (Uo.isOpen() || Pn.busy() || e.isComposing || e.defaultPrevented) return;
  if (Qn.active) {
    e.preventDefault(), e.key === "Escape" && Qn.cancel();
    return;
  }
  if (y.drag) {
    Zy(e) || e.preventDefault();
    return;
  }
  const t = (u) => Sf(u, e).length > 0, n = e.target instanceof Element && e.target.closest(Pb);
  if (!n && !pt.isOpen() && !y.editingText && !y.drag && !St && (t("commands") || t("shortcuts") && !Zi(e.target))) {
    e.preventDefault(), t("commands") ? Tb() : Uo.shortcuts();
    return;
  }
  if (!y.project && e.key !== "Escape" || n && !pt.isOpen() && !Dt.isOpen()) return;
  if (e.key === "Escape" && St) {
    e.preventDefault(), nr();
    return;
  }
  const o = Sf("panels.toggle", e);
  if (o.includes("global")) {
    e.preventDefault(), Io(!_r());
    return;
  }
  const r = (t("undo") || t("redo")) && e.target instanceof Element && e.target.matches("[data-untouched]");
  if (Zi(e.target) && !r) return;
  if (o.includes("canvas") && e.target === j.canvas && !j.canvas.hidden && !y.editingText && !pt.isOpen() && !Dt.isOpen() && !j.templatesPanel.classList.contains("open") && !(document.activeElement instanceof Element && document.activeElement.closest("[data-resize-handle], .rotation-handle"))) {
    e.preventDefault(), Io(!_r());
    return;
  }
  if (e.target instanceof Element && e.target.closest("button[data-text-align]") && (e.key === "Enter" || e.code === "Space")) return;
  if (e.code === "Space") {
    if (!FP(e.target)) return;
    ds = !0, j.stageViewport.classList.add("pan-ready"), e.preventDefault();
    return;
  }
  if (t("rulers")) {
    if (j.canvas.hidden) return;
    e.preventDefault(), rl("rulers");
    return;
  }
  if (t("undo") || t("redo")) {
    e.preventDefault(), (e.shiftKey ? j.redo : j.undo).click();
    return;
  }
  if (t("copy")) {
    e.preventDefault(), Yi();
    return;
  }
  if (t("cut")) {
    e.preventDefault(), ht().every(vt) && Yi() && Xi("cut layers");
    return;
  }
  if (t("paste")) {
    e.preventDefault(), ub();
    return;
  }
  if (t("duplicate")) {
    e.preventDefault();
    const u = ht();
    u.length && u.every(vt) && sn("duplicate", u.map((p) => ({ op: "duplicate", id: p.id })));
    return;
  }
  if (t("group") || t("ungroup")) {
    e.preventDefault();
    const u = ht();
    if (e.shiftKey) {
      const p = u.length === 1 && u[0]?.type === "group" ? u[0] : null;
      p && ye("ungroup", { op: "ungroup", id: p.id });
    } else u.length > 1 && u.every(vt) && ye("group", { op: "group", ids: u.map((p) => p.id) });
    return;
  }
  if (t("context")) {
    e.preventDefault();
    const u = j.canvas.getBoundingClientRect();
    ia(u.left + u.width / 2, u.top + u.height / 2);
    return;
  }
  if (e.key === "Escape") {
    if (Dt.isOpen()) {
      Dt.close(), j.canvas.focus();
      return;
    }
    if (pt.isOpen()) {
      pt.close();
      return;
    }
    if (!j.addPanel.classList.contains("collapsed") && !_r()) {
      e.preventDefault(), kP();
      return;
    }
    y.selection = [], Dt.close(), oo(!1), Rt(), ct(), rt();
    return;
  }
  const s = zu(), a = ht();
  if (t("edit") && s?.type === "text" && vt(s)) {
    e.preventDefault(), rr(s.id);
    return;
  }
  if (a.length === 0 || a.some((u) => !vt(u))) return;
  if (t("delete")) {
    e.preventDefault(), Xi();
    return;
  }
  const i = e.shiftKey ? 10 : 1, d = {
    ArrowLeft: [-i, 0],
    ArrowRight: [i, 0],
    ArrowUp: [0, -i],
    ArrowDown: [0, i]
  }[e.key];
  if (d && (t("nudge") || t("nudgeLarge"))) {
    e.preventDefault();
    const u = nb(a.map((h) => h.id)), p = st();
    sn("nudge selection", u.map((h) => ({ op: "move", id: h, dx: d[0], dy: d[1] })), p, gr(p, u));
  }
});
function Vr() {
  Yt(), Io(!1, !1), zd(null), j.canvas.hidden = !0, j.canvasControlsRoot.hidden = !0, j.canvasHints.hidden = !0, sb(), fP(), gb(), ca === "add-fonts-section" && An(), Zn.setOpen(!1), j.canvasEmpty.hidden = !1, xn.show(), Yl(), Rr(j.undo, !1), Rr(j.redo, !1), j.version.textContent = "–", Rt(), ct(), rt();
}
function lf() {
  return ue.size < Xr ? !0 : (he(f("home.tabLimit", { max: Xr }), "error"), !1);
}
async function Mb(e) {
  try {
    return await Zl(e), !0;
  } catch (t) {
    const n = t instanceof Ne ? ms(t) : String(t);
    return he(f("home.createdClosed", { id: e, error: n }), "error"), xn.refresh(), !1;
  }
}
async function Ib(e, t) {
  try {
    await Promise.all([_s.pause(e), Go.pause(e), _d(e), Oy()]);
    const n = await t();
    return _s.forget(e), Go.forget(e), xn.forget(e), Ma.delete(e), n;
  } catch (n) {
    throw Fd(e), _s.resume(e), Go.resume(e), n;
  }
}
function Rb(e, t) {
  xa("projects.renameTitle", "common.name", "projects.rename", (n) => {
    Ve("rename project", async () => {
      const o = await Ib(e, () => kx(e, n));
      he(f("projects.renamed", { oldName: t ?? e, newName: n }));
      const r = ue.find(e);
      r && ue.rename(e, o.project) && (r.record.state.project = o.project, MN(e, o.project), Fu(e), il(e, null), Gt === e && (Gt = o.project), Fd(o.project), Xn()), await Zl(), r && ue.active === r && (Ao.setCurrentProject(o.project), await bt()), dn();
    });
  });
}
function cf(e, t) {
  xa("projects.duplicateTitle", "common.name", "projects.duplicate", (n) => {
    Ve("copy project", async () => {
      if (!lf()) return;
      const o = await Cx(e, n);
      await Mb(o.id) && he(f("projects.duplicated", { name: t ?? e, newName: o.id }));
    });
  });
}
function Ab(e, t) {
  const n = t && t !== e ? `${t} (${e})` : e, o = f("projects.deleteConfirm", { name: n });
  window.confirm(o) && Ve("delete project", async () => {
    await Ib(e, () => Ex(e)), await SP(e), he(f("projects.deleted", { name: n })), await Zl();
  });
}
j.renameProject.addEventListener("click", () => {
  const e = y.project;
  e && (pt.isOpen() && pt.close(), Rb(e, y.document?.name ?? null));
});
j.duplicateProject.addEventListener("click", () => {
  const e = y.project;
  e && (pt.isOpen() && pt.close(), cf(e, y.document?.name ?? null));
});
j.deleteProject.addEventListener("click", () => {
  const e = y.project;
  e && (pt.isOpen() && pt.close(), Ab(e, y.document?.name ?? null));
});
function Qi(e = po + 1) {
  return sl("", e, { sort: "modified" });
}
async function Lb() {
  try {
    Ao.setPageSets(await nx());
  } catch (e) {
    console.error("could not read the page sets", e);
  }
}
async function Zl(e, t = !1) {
  e && (j.search.value = "");
  const n = j.search.value.trim(), o = await (n ? sl(n) : Qi());
  df(o.projects, n, o.unreadable), t || (Lb(), e ? await Ra(e) : await xn.refresh(n ? void 0 : o));
}
function df(e, t, n = []) {
  Ob = Ru({ projects: [...e], unreadable: [...n] }), t || (fb = e);
  for (const o of e) o.name && Ma.set(o.id, o.name);
  Ao.setProjects(e, t, y.project, n);
}
let el = [], Vn = [], Aa = !1, mi = 0, gi = !1;
function $b(e, t) {
  if (e.name) return e.name;
  const n = $d(e), o = n === "rect" ? "shapes.rectangle" : n === "ellipse" ? "shapes.ellipse" : n === "path" ? "shapes.path" : n === "line" ? "shapes.line" : e.type === "text" ? "toolbar.textButton" : "editor.layerGeneric";
  return `${f(o)} ${ge(t + 1)}`;
}
function uh(e) {
  const t = /* @__PURE__ */ new Map();
  for (const [n, { layer: o }] of Le(Me(e)).entries())
    t.set(o.id, $b(o, n));
  return t;
}
function vr() {
  const e = y.document, t = /* @__PURE__ */ new Map();
  function n(o) {
    const r = ue.find(o.project)?.record.state.document;
    if (!(!r || r.id !== o.documentId))
      return t.has(r) || t.set(r, uh(r)), t.get(r);
  }
  Kw({
    agents: el,
    polling: Aa,
    workspace: Ak(Vn, Ma, e ? void 0 : n),
    project: e && y.project ? Lk(Vn, y.project, e.id, yn, uh(e)) : []
  });
}
function Ed(e) {
  el = e, $c(e.length);
}
async function fh(e) {
  return y.project !== e.project && await Ra(e.project), y.project !== e.project ? !1 : !y.document || y.document.id !== e.documentId ? (he(f("activity.layerMissing"), "error"), !1) : !0;
}
function Db(e) {
  const t = y.document && Nx(y.document, e);
  if (!t) {
    he(f("activity.layerMissing"), "error");
    return;
  }
  y.selection = [e], ct(), rt(), Rt(), an() && $n(!1), Rn();
  const n = Ca(), o = bs();
  y.pan = {
    x: (j.stageViewport.clientWidth + o.left - o.right) / 2 - (t.x + t.width / 2) * n,
    y: (j.stageViewport.clientHeight + o.top - o.bottom) / 2 - (t.y + t.height / 2) * n
  }, nf(y.pan), no(), j.canvas.focus({ preventScroll: !0 });
}
Lw({
  open() {
    if (!y.project) {
      Tx();
      return;
    }
    an() && An(), $n(!0), Lo("activity"), document.getElementById("activity-tab")?.focus();
  },
  focus(e) {
    Ve("focus layer", async () => {
      !e.canFocus || !e.layerId || !await fh(e) || Db(e.layerId);
    }, "read");
  },
  undo(e) {
    Ve("undo agent step", async () => {
      if (!(!e.canUndo || !await fh(e))) {
        try {
          const t = await Px(e.project, e.transaction, e.version);
          he(f("status.undoDone", { version: t.version }));
        } catch (t) {
          if (t instanceof Ne && (t.code === "agentStepChanged" || t.code === "versionConflict")) {
            await bt(), uf(), he(f("activity.agentStepChanged"), "error");
            return;
          }
          throw t;
        }
        await bt();
      }
    });
  }
});
async function uf() {
  const e = ++mi, t = Vn, n = el;
  try {
    const o = await Mx();
    if (e !== mi || o.type !== "snapshot") return;
    n === el && Ed(o.agents);
    const r = Vn;
    Vn = Rk(o.activity, t, r);
    for (const { id: s, record: a } of ue.all) {
      const i = Vn.find((c) => c.project === s && c.documentId === a.state.document?.id);
      i && !r.some((c) => c.transaction === i.transaction && c.project === s) && Hn(!1, { project: s, documentId: i.documentId, edit: i });
    }
    vr();
  } catch {
    e === mi && Aa && zb();
  }
}
function _P(e) {
  switch (e.type) {
    case "agents":
      Ed(e.agents), Ax(e.agents);
      return;
    case "snapshot":
      mi++, Ed(e.agents), Vn = e.activity.slice().reverse(), Hn(gi), gi && Bs(), gi = !0;
      break;
    case "project": {
      const t = e.activity;
      Vn = Ik(Vn, t);
      const n = y.project === t.project && Co();
      if (Hn(!1, { project: t.project, documentId: t.documentId, edit: t }), t.project === y.project && y.document && t.documentId !== y.document.id && Bs(), n) return;
      break;
    }
    case "assets":
      Hn(!1, e);
      break;
    case "workspace":
      Bs(), uf(), Hn(!0);
      return;
  }
  vr();
}
let Ob = "", ph = !0;
async function zb() {
  if (ph)
    try {
      const { count: e } = await Ix();
      (!gi || Aa) && $c(e);
    } catch (e) {
      e instanceof Ne && e.code.startsWith("http4") && (ph = !1, $c(null));
    }
}
let Lt = null;
function BP(e) {
  return e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || e instanceof HTMLElement && e.isContentEditable;
}
document.addEventListener("input", (e) => {
  e.target === j.search || e.target instanceof Node && j.canvasEmpty.contains(e.target) || BP(e.target) && (Lt = e.target);
}, !0);
document.addEventListener("change", (e) => {
  e.target === Lt && (Lt = null);
}, !0);
document.addEventListener("focusout", (e) => {
  e.target === Lt && (Lt = null);
}, !0);
function VP() {
  return Lt !== document.activeElement && (Lt = null), Lt instanceof HTMLInputElement && Lt.type === "number" && Ut?.form.contains(Lt) || Lt instanceof Element && Lt.closest("#guides-panel") ? !1 : Lt !== null;
}
function Fb() {
  return document.visibilityState === "visible" && !Pn.busy() && !Uo.isOpen() && !document.querySelector("[data-scrubbing]") && !y.drag && !St && !kt && !y.editingText && !VP() && ea() && !document.body.classList.contains("stopped");
}
function Co() {
  return !ld && Fb();
}
const Ht = /* @__PURE__ */ new Map();
let La = !1, Nd = 0, Pd, Td = !1, Ms = 0;
function Hn(e, t) {
  if (ea()) {
    if (e)
      for (const { id: n, record: o } of ue.all) {
        const r = o.state.document;
        r && !Ht.has(n) && Ht.set(n, { project: n, documentId: r.id });
      }
    t && ue.has(t.project) && Ht.set(t.project, t), (!t || t.project !== y.project) && (La = !0, Nd++), Ql();
  }
}
function Ql(e = 0) {
  Td || document.visibilityState !== "visible" || !ea() || !La && !Ht.size || (window.clearTimeout(Pd), !e && Co() ? UP() : Pd = window.setTimeout(() => Ql(), e || 100));
}
document.addEventListener("visibilitychange", () => {
  !y.project && document.visibilityState === "visible" ? Hn(!1) : Ql(), y.project && document.visibilityState === "visible" && Bs();
});
async function HP(e) {
  const { project: t, documentId: n, edit: o } = e, r = ue.find(t), s = r?.record.state.document;
  if (!r || !s || n !== s.id) return;
  const a = r === ue.active, i = a ? yn : r.record.historySnapshot;
  if (o && o.transaction === i?.entries.at(-1)?.transaction && o.version === Ie(s)) return;
  const c = await Mt.outcome(a ? "follow" : "follow tab", async () => {
    const d = await ua(t, tt({ project: t, document: n }));
    if (ue.find(t) !== r || d.id !== n) return;
    if (!Fb() || Mt.size) {
      Ht.get(t) === e && Ht.set(t, { ...e });
      return;
    }
    const u = Ie(s) === Ie(d) && JSON.stringify(s) === JSON.stringify(d);
    if (u) for (const p of [s, Ct(s)]) Dh(p, mt(d));
    if (r === ue.active)
      u ? Ly() : hr(d), o?.actor.kind === "agent" && o.version === Ie(d) && _w([...o.created, ...o.changed], o.actor.detail ?? null, u ? s : d);
    else {
      if (u) return;
      const p = r.record;
      p.state.document = d, p.thumbnailRevision++;
      const h = new Set(Le(Me(d)).map(({ layer: m }) => m.id));
      p.state.selection = p.state.selection.filter((m) => h.has(m)), p.historySnapshot = null, ue.markChanged(t), y.project || vr(), dn();
    }
  }, { background: !0 });
  if (c.status === "refused") {
    const d = c.error;
    if (d instanceof Ne && d.code === "noSuchProject") {
      La = !0;
      return;
    }
    if (d instanceof Ne && d.code === "noSuchPage") {
      r === ue.active && gs(t);
      return;
    }
    throw d;
  }
}
async function qP() {
  const e = Nd, t = j.search.value.trim(), n = await Qi();
  if (!Co()) return;
  if (xn.refresh(n, !0), !j.projectMenu.parentElement.hasAttribute("data-open")) {
    const s = t ? await sl(t) : n;
    if (!Co() || t !== j.search.value.trim()) return;
    Ru(s) !== Ob && df(s.projects, t, s.unreadable);
  }
  let o = n.projects, r = po + 1;
  for (; o.length === r && ue.all.some((s) => !o.some((a) => a.id === s.id)); )
    if (r *= 2, o = (await Qi(r)).projects, !Co()) return;
  for (const { id: s, record: a } of ue.all) {
    const i = a.state.document, c = o.find((d) => d.id === s);
    i && c && c.documentId === i.id && c.version !== Ie(i) && !Ht.has(s) && Ht.set(s, { project: s, documentId: i.id });
  }
  e === Nd && (La = !1);
}
async function UP() {
  Td = !0;
  try {
    const e = y.project && Ht.get(y.project), t = [...Ht.values()];
    e && t.sort((n, o) => +(o === e) - +(n === e));
    for (const n of t) {
      if (!Co()) break;
      Ht.get(n.project) === n && (await HP(n), Ht.get(n.project) === n && Co() && Ht.delete(n.project));
    }
    La && Co() && await qP(), Ms = 0;
  } catch {
    Ms = Math.min(5e3, Ms ? Ms * 2 : 300);
  } finally {
    Td = !1, Ql(Ms);
  }
}
const WP = $k({
  receive: _P,
  polling(e) {
    Aa = e, vr(), Bs();
  },
  poll() {
    document.visibilityState === "visible" && (uf(), Hn(!1), y.project && ot.get(y.project) && gs(y.project));
  }
});
j.shutdown.addEventListener("click", () => {
  window.confirm(f("projects.stopConfirm")) && Ve("stop", async () => {
    await Rx(), WP(), window.clearTimeout(Pd), j.shutdown.disabled = !0, document.body.classList.add("stopped"), he(f("app.stopped"));
  });
});
Ve("start", async () => {
  const [e, t] = await Promise.all([uN, dN]), n = Mu(t).projects.length === 0 ? requestAnimationFrame(() => xn.showLoading()) : null, o = await cN;
  n !== null && cancelAnimationFrame(n), j.shutdown.hidden = !e.canShutdown, ns = $C(e.version), Z("setting-version").textContent = e.version, Z("setting-executable").textContent = e.executable ?? "—";
  const r = Lb();
  zb(), yy();
  const s = "error" in o ? null : o;
  s && df(s.projects, "", s.unreadable);
  const a = await PE();
  if (await jP(s ? new Set(s.projects.map((i) => i.id)) : null, t, a?.view), a?.view.home && ue.active && await vb(), ue.active || (dn(), Yl(), "error" in o ? xn.showError(o.error) : xn.show(o)), await Promise.all([r, SN]), a) {
    const i = a.canvasDropped ? ` ${f("updates.canvasDropped")}` : "";
    a.view.tabs.some((c) => ue.find(c.id)?.record.state.document?.id !== c.document) ? he(`${f("updates.partial")}${i}`, "error") : (Bv(), he(
      `${f(a.rolledBack ? "updates.restored" : "updates.completed", { version: e.version })}${i}`,
      a.rolledBack ? "error" : "info"
    ));
  } else he(f("status.ready", { version: e.version }));
}, "read");
