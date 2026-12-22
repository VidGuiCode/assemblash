import { m as Kf, n as Vc, c as Gn, u as rt, a as mi, b as Gf, d as nb, O as Oa, g as Ho, F as ob, e as rb, f as Yf, A as Xf, P as Bt, i as sb, h as gi, j as Ml, C as Jf, k as Zf, l as Qf, R as ep, o as tp, s as np, p as ab, q as ib, r as cb, t as lb, v as db, w as ub, x as fb, y as pb, z as hb, B as mb, D as ou, E as gb, G as fc, H as vb, I as bb, J as yb, K as ru, L as su, M as xb, N as Fa, Q as Ge, S as wb, T as Re, U as _a, V as jb, W as Oo, X as op, Y as Sb, Z as Ba, _ as vi, $ as Hc, a0 as kb, a1 as rp, a2 as Cb, a3 as au, a4 as Eb, a5 as Nb, a6 as Pb, a7 as sp, a8 as wa, a9 as cn, aa as Tb, ab as Rb, ac as ap, ad as Ib, ae as bi, af as Mb, ag as Ab, ah as Lb, ai as $b, aj as Db, ak as ip, al as zb, am as cp, an as lp, ao as dp, ap as ls, aq as iu, ar as cu, as as up, at as Ue, au as De, av as ms, aw as Va, ax as Ob, ay as Fb, az as lu, aA as _b, aB as Al, aC as Bb, aD as fp, aE as ds, aF as qc, aG as yi, aH as Ha, aI as Pn, aJ as Vb, aK as rs, aL as Br, aM as pp, aN as Hb, aO as qb, aP as Ub, aQ as Wb, aR as Kb, aS as hp, aT as wr, aU as mp, aV as Gb, aW as Yb, aX as xi, aY as du, aZ as Ll, a_ as Xb, a$ as Jb, b0 as Zb, b1 as Qb, b2 as Ls, b3 as uu, b4 as ey, b5 as ty, b6 as Yn, b7 as ny, b8 as gp, b9 as oy, ba as vp, bb as $s, bc as bp, bd as ur, be as ry, bf as yp, bg as sy, bh as ay, bi as xp, bj as iy, bk as $l, bl as cy, bm as qo, bn as Dl, bo as Ds, bp as ly, bq as dy, br as uy, bs as wp, bt as zl, bu as fy, bv as py, bw as hy, bx as my, by as gy, bz as Ol, bA as jp, bB as vy, bC as by, bD as yy, bE as xy, bF as wy, bG as Sp, bH as jy, bI as Sy, bJ as kp, bK as ky, bL as Fl, bM as Cp, bN as _l, bO as Cy, bP as Ey, bQ as Ny, bR as Bl, bS as wi, bT as Py, bU as Ty, bV as Ep, bW as Ry, bX as Iy, bY as My, bZ as fu, b_ as Ay, b$ as Ly, c0 as $y, c1 as Dy, c2 as zy, c3 as Oy, c4 as Fy, c5 as _y, c6 as By, c7 as Vy, c8 as Np, c9 as Hy, ca as qy, cb as Uy, cc as Uc, cd as Wy, ce as Ky, cf as Gy, cg as Yy, ch as Xy, ci as pu, cj as Jy, ck as Zy, cl as Qy } from "./chunk-main.js";
import { K as qa, r as m, M as ex, z as ji, p as jr, t as $n, N as tx, O as nx, f as ye, u as ie, C as Pp, F as Uo, Q as Vl, j as i, B as ae, a as Fe, c as We, x as Ze, b as en, S as Ft, E as ox, i as qn, V as Si, D as Ua, P as Yt, v as Tp, W as Rp, X as rx, Y as sx, Z as ax, _ as Hl, $ as ql, U as wn, a0 as wo, d as yt, w as Mt, g as mt, k as Qe, I as Zt, a1 as Wa, l as ix, H as ki, a2 as Vr, h as Ip, a3 as cx, e as Ci, A as fn, R as ar, a4 as hu, a5 as ja, L as Mp, m as He, n as Me, T as J, o as re, G as je, a6 as lx, J as Ul } from "./chunk-mantine-root.js";
import { u as dx, I as Ut, T as mu, S as pe } from "./chunk-Title.js";
import { t as u, formatCount as Ke, formatNumber as ge, getLocale as Hr, setLocale as ux } from "./i18n.js";
function Ka(e, t) {
  return (n) => {
    if (typeof n != "string" || n.trim().length === 0) throw new Error(t);
    return `${e}-${n}`;
  };
}
function fx(e, t) {
  return e in t ? qa(t[e]) : qa(e);
}
function px(e, t) {
  const n = e.map((o) => ({
    value: o,
    px: fx(o, t)
  }));
  return n.sort((o, r) => o.px - r.px), n;
}
function fr(e) {
  return typeof e == "object" && e !== null ? "base" in e ? e.base : void 0 : e;
}
function fo(e, t, n) {
  return t === void 0 && n === void 0 ? e : t !== void 0 && n === void 0 ? Math.max(e, t) : Math.min(t === void 0 && n !== void 0 ? e : Math.max(e, t), n);
}
function hx(e, t) {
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
function lr(e) {
  const t = m.useRef(e);
  return m.useEffect(() => {
    t.current = e;
  }), m.useMemo(() => ((...n) => t.current?.(...n)), []);
}
function Ei(e, t) {
  const { delay: n, flushOnUnmount: o, leading: r, maxWait: s } = typeof t == "number" ? {
    delay: t,
    flushOnUnmount: !1,
    leading: !1,
    maxWait: void 0
  } : t, a = lr(e), c = m.useRef(0), l = m.useRef(0), d = m.useRef(null), f = m.useMemo(() => {
    const p = Object.assign((...h) => {
      window.clearTimeout(c.current), d.current = h;
      const v = p._isFirstCall;
      p._isFirstCall = !1;
      function g() {
        window.clearTimeout(c.current), window.clearTimeout(l.current), c.current = 0, l.current = 0, p._isFirstCall = !0, p._hasPendingCallback = !1;
      }
      function b() {
        s !== void 0 && l.current === 0 && (l.current = window.setTimeout(() => {
          if (c.current !== 0) {
            const C = d.current;
            g(), a(...C);
          }
        }, s));
      }
      if (r && v) {
        a(...h);
        const C = () => {
          g();
        }, j = () => {
          c.current !== 0 && (g(), a(...h));
        }, k = () => {
          g();
        };
        p.flush = j, p.cancel = k, c.current = window.setTimeout(C, n), b();
        return;
      }
      if (r && !v) {
        p._hasPendingCallback = !0;
        const C = () => {
          c.current !== 0 && (g(), a(...h));
        }, j = () => {
          g();
        };
        p.flush = C, p.cancel = j;
        const k = () => {
          g();
        };
        c.current = window.setTimeout(k, n), b();
        return;
      }
      p._hasPendingCallback = !0;
      const x = () => {
        c.current !== 0 && (g(), a(...h));
      }, w = () => {
        g();
      };
      p.flush = x, p.cancel = w, c.current = window.setTimeout(x, n), b();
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
  return m.useEffect(() => () => {
    o ? f.flush() : f.cancel();
  }, [f, o]), f;
}
function mx(e, t) {
  return ex("(prefers-color-scheme: dark)", e === "dark", t) ? "dark" : "light";
}
const gx = (e) => (e + 1) % 1e6;
function vx() {
  const [, e] = m.useReducer(gx, 0);
  return e;
}
function bx(e, t, n) {
  const o = m.useEffectEvent(t);
  m.useEffect(() => (window.addEventListener(e, o, n), () => window.removeEventListener(e, o, n)), [e]);
}
function Ap(e) {
  return {
    x: fo(e.x, 0, 1),
    y: fo(e.y, 0, 1)
  };
}
function Lp(e, t, n = "ltr") {
  const o = m.useRef(!1), r = m.useRef(!1), s = m.useRef(0), a = m.useRef(null), [c, l] = m.useState(!1);
  return m.useEffect(() => (o.current = !0, () => {
    a.current?.();
  }), []), {
    ref: m.useCallback((d) => {
      const f = ({ x: j, y: k }) => {
        cancelAnimationFrame(s.current), s.current = requestAnimationFrame(() => {
          if (o.current && d) {
            d.style.userSelect = "none";
            const R = d.getBoundingClientRect();
            if (R.width && R.height) {
              const $ = fo((j - R.left) / R.width, 0, 1);
              e({
                x: n === "ltr" ? $ : 1 - $,
                y: fo((k - R.top) / R.height, 0, 1)
              });
            }
          }
        });
      }, p = () => {
        document.addEventListener("mousemove", x), document.addEventListener("mouseup", g), document.addEventListener("touchmove", C, { passive: !1 }), document.addEventListener("touchend", g);
      }, h = () => {
        document.removeEventListener("mousemove", x), document.removeEventListener("mouseup", g), document.removeEventListener("touchmove", C), document.removeEventListener("touchend", g);
      }, v = () => {
        !r.current && o.current && (r.current = !0, typeof t?.onScrubStart == "function" && t.onScrubStart(), l(!0), p());
      }, g = () => {
        r.current && o.current && (r.current = !1, l(!1), h(), setTimeout(() => {
          typeof t?.onScrubEnd == "function" && t.onScrubEnd();
        }, 0));
      }, b = (j) => {
        v(), j.preventDefault(), x(j);
      }, x = (j) => f({
        x: j.clientX,
        y: j.clientY
      }), w = (j) => {
        j.cancelable && j.preventDefault(), v(), C(j);
      }, C = (j) => {
        j.cancelable && j.preventDefault(), f({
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
    active: c
  };
}
function yx(e, t) {
  if (!e || !t) return !1;
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n += 1) if (!hx(e[n], t[n])) return !1;
  return !0;
}
function xx(e) {
  const t = m.useRef([]), n = m.useRef(0);
  return yx(t.current, e) || (t.current = e, n.current += 1), [n.current];
}
function gu(e, t) {
  m.useEffect(e, xx(t));
}
function wx(e, t, n = { autoInvoke: !1 }) {
  const o = m.useRef(null), r = lr(e), s = m.useCallback((...c) => {
    o.current || (o.current = window.setTimeout(() => {
      r(...c), o.current = null;
    }, t));
  }, [t]), a = m.useCallback(() => {
    o.current && (window.clearTimeout(o.current), o.current = null);
  }, []);
  return m.useEffect(() => (n.autoInvoke && s(), a), [a, s]), {
    start: s,
    clear: a
  };
}
function jx(e) {
  const t = m.useRef(void 0);
  return m.useEffect(() => {
    t.current = e;
  }, [e]), t.current;
}
function Sx() {
  const [e, t] = m.useState(!1);
  return ji(() => {
    t(typeof window < "u" && !kx() && "EyeDropper" in window);
  }, []), {
    supported: e,
    open: m.useCallback((n = {}) => e ? new window.EyeDropper().open(n) : Promise.resolve(void 0), [e])
  };
}
function kx() {
  return navigator.userAgent.includes("OPR");
}
function Cx(e, t, n) {
  const o = m.useRef(null);
  m.useEffect(() => {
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
function Ex() {
  const [e, t] = m.useState(!1);
  return m.useEffect(() => t(!0), []), e;
}
function Nx(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function pc(e) {
  return e.current ? e.current.scrollHeight : "auto";
}
function Ga(e) {
  return typeof e == "number" && e > 0;
}
function Px({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    height: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, c = m.useEffectEvent(() => o?.()), l = m.useEffectEvent(() => n?.()), d = m.useRef(null), [f, p] = m.useState(r ? {} : a), [h, v] = m.useState(r ? "entered" : "exited"), g = (j) => {
    $n.flushSync(() => p(j));
  }, b = (j) => {
    g((k) => ({
      ...k,
      ...j
    }));
  }, x = (j) => {
    const k = e ?? Nx(j);
    return { transition: `height ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, w = m.useRef(0);
  jr(() => {
    w.current += 1;
    const j = w.current, k = () => w.current === j;
    e !== 0 && c(), r ? window.requestAnimationFrame(() => {
      !k() || !d.current || ($n.flushSync(() => v("entering")), b({
        willChange: "height",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !d.current) return;
        const R = pc(d);
        if (!Ga(R)) {
          g({}), v("entered"), l();
          return;
        }
        b({
          ...x(R),
          height: R
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!k() || !d.current) return;
      $n.flushSync(() => v("exiting"));
      const R = pc(d);
      if (!Ga(R)) {
        g(a), v("exited"), l();
        return;
      }
      b({
        ...x(R),
        willChange: "height",
        height: R
      }), window.requestAnimationFrame(() => {
        !k() || !d.current || b({
          height: 0,
          overflow: "hidden"
        });
      });
    });
  }, [r]);
  const C = (j) => {
    if (!(j.target !== d.current || j.propertyName !== "height"))
      if (r) {
        const k = pc(d);
        k === f.height ? g({}) : b({ height: k }), v("entered"), l();
      } else f.height === 0 && (g(a), v("exited"), l());
  };
  return {
    state: h,
    getCollapseProps: (j) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: Kf(d, j?.ref),
      onTransitionEnd: C,
      style: {
        boxSizing: "border-box",
        ...j?.style,
        ...f
      }
    })
  };
}
function Tx(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function hc(e) {
  return e.current ? e.current.scrollWidth : "auto";
}
function Rx({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    width: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, c = m.useEffectEvent(() => o?.()), l = m.useEffectEvent(() => n?.()), d = m.useRef(null), [f, p] = m.useState(r ? {} : a), [h, v] = m.useState(r ? "entered" : "exited"), g = (j) => {
    $n.flushSync(() => p(j));
  }, b = (j) => {
    g((k) => ({
      ...k,
      ...j
    }));
  }, x = (j) => {
    const k = e ?? Tx(j);
    return { transition: `width ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, w = m.useRef(0);
  jr(() => {
    w.current += 1;
    const j = w.current, k = () => w.current === j;
    e !== 0 && c(), r ? window.requestAnimationFrame(() => {
      !k() || !d.current || ($n.flushSync(() => v("entering")), b({
        willChange: "width",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !d.current) return;
        const R = hc(d);
        if (!Ga(R)) {
          g({}), v("entered"), l();
          return;
        }
        b({
          ...x(R),
          width: R
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!k() || !d.current) return;
      $n.flushSync(() => v("exiting"));
      const R = hc(d);
      if (!Ga(R)) {
        g(a), v("exited"), l();
        return;
      }
      b({
        ...x(R),
        willChange: "width",
        width: R
      }), window.requestAnimationFrame(() => {
        !k() || !d.current || b({
          width: 0,
          overflow: "hidden"
        });
      });
    });
  }, [r]);
  const C = (j) => {
    if (!(j.target !== d.current || j.propertyName !== "width"))
      if (r) {
        const k = hc(d);
        k === f.width ? g({}) : b({ width: k }), v("entered"), l();
      } else f.width === 0 && (g(a), v("exited"), l());
  };
  return {
    state: h,
    getCollapseProps: (j) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: Kf(d, j?.ref),
      onTransitionEnd: C,
      style: {
        boxSizing: "border-box",
        ...j?.style,
        ...f
      }
    })
  };
}
function $p() {
  return typeof process < "u" && process.env, "development";
}
function Dp(e) {
  const t = /* @__PURE__ */ new Map();
  return (...n) => {
    const o = JSON.stringify(n);
    if (t.has(o)) return t.get(o);
    const r = e(...n);
    return t.set(o, r), r;
  };
}
function Ix(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
function Sa(e, t = document) {
  const n = t.querySelector(e);
  if (n) return n;
  const o = t.querySelectorAll("*");
  for (let r = 0; r < o.length; r += 1) {
    const s = o[r];
    if (s.shadowRoot) {
      const a = Sa(e, s.shadowRoot);
      if (a) return a;
    }
  }
  return null;
}
function Tn(e, t = document) {
  const n = [], o = t.querySelectorAll(e);
  n.push(...Array.from(o));
  const r = t.querySelectorAll("*");
  for (let s = 0; s < r.length; s += 1) {
    const a = r[s];
    if (a.shadowRoot) {
      const c = Tn(e, a.shadowRoot);
      n.push(...c);
    }
  }
  return n;
}
function bn(e) {
  if (!e) return document;
  const t = e.getRootNode();
  return t instanceof ShadowRoot || t instanceof Document ? t : document;
}
function zs(e, t) {
  return typeof e == "boolean" ? e : t.autoContrast;
}
function vu(e) {
  const t = document.createElement("style");
  return t.setAttribute("data-mantine-styles", "inline"), t.innerHTML = "*, *::before, *::after {transition: none !important;}", t.setAttribute("data-mantine-disable-transition", "true"), e && t.setAttribute("nonce", e), document.head.appendChild(t), () => document.querySelectorAll("[data-mantine-disable-transition]").forEach((o) => o.remove());
}
function Mx({ keepTransitions: e } = {}) {
  const t = m.useRef(Vc), n = m.useRef(-1), o = m.use(tx), r = nx(), s = m.useRef(r?.());
  if (!o) throw new Error("[@mantine/core] MantineProvider was not found in tree");
  const a = (p) => {
    o.setColorScheme(p), t.current = e ? () => {
    } : vu(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, c = () => {
    o.clearColorScheme(), t.current = e ? () => {
    } : vu(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, l = mx("light", { getInitialValueInEffect: !1 }), d = o.colorScheme === "auto" ? l : o.colorScheme, f = m.useCallback(() => a(d === "light" ? "dark" : "light"), [a, d]);
  return m.useEffect(() => () => {
    t.current?.(), window.clearTimeout(n.current);
  }, []), {
    colorScheme: o.colorScheme,
    setColorScheme: a,
    clearColorScheme: c,
    toggleColorScheme: f
  };
}
function Ya(e, t) {
  return Array.isArray(e) ? [...e].reduce((n, o) => ({
    ...n,
    ...Ya(o, t)
  }), {}) : typeof e == "function" ? e(t) : e ?? {};
}
const Ax = {
  transitionDuration: 200,
  transitionTimingFunction: "ease",
  animateOpacity: !0,
  orientation: "vertical",
  keepMounted: !0,
  keepMountedMode: "activity"
}, zp = ye((e) => {
  const { children: t, expanded: n, transitionDuration: o, transitionTimingFunction: r, style: s, onTransitionEnd: a, onTransitionStart: c, animateOpacity: l, keepMounted: d, keepMountedMode: f, ref: p, orientation: h, ...v } = ie("Collapse", Ax, e), g = Pp(), b = Uo(), x = Vl(), w = b.respectReducedMotion && x ? 0 : o, C = (h === "horizontal" ? Rx : Px)({
    expanded: n,
    transitionDuration: w,
    transitionTimingFunction: r,
    onTransitionEnd: a,
    onTransitionStart: c,
    keepMounted: !1
  });
  if (w === 0)
    return d === !0 && (f === "display-none" || g !== "test") ? f === "display-none" ? /* @__PURE__ */ i.jsx(ae, {
      ...v,
      style: {
        ...Ya(s, b),
        ...n ? {} : { display: "none" }
      },
      ref: p,
      children: t
    }) : /* @__PURE__ */ i.jsx(m.Activity, {
      mode: n ? "visible" : "hidden",
      children: /* @__PURE__ */ i.jsx(ae, {
        ...v,
        style: s,
        ref: p,
        children: t
      })
    }) : n ? /* @__PURE__ */ i.jsx(ae, {
      ...v,
      style: s,
      ref: p,
      children: t
    }) : null;
  const j = C.state === "exited";
  let k;
  return d === !1 ? k = j ? null : t : d === !0 ? k = f === "display-none" ? t : /* @__PURE__ */ i.jsx(m.Activity, {
    mode: j ? "hidden" : "visible",
    children: t
  }) : k = t, /* @__PURE__ */ i.jsx(ae, {
    ...v,
    ...C.getCollapseProps({
      style: {
        opacity: n || !l ? 1 : 0,
        transition: l ? `opacity ${w}ms ${r}` : "none",
        ...Ya(s, b),
        ...d && f === "display-none" && j ? { display: "none" } : {}
      },
      ref: p
    }),
    children: k
  });
});
zp.displayName = "@mantine/core/Collapse";
const [Lx, tn] = Gn("ScrollArea.Root component was not found in tree");
function go(e, t) {
  const n = m.useEffectEvent(t);
  ji(() => {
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
function $x(e) {
  const { style: t, ...n } = e, o = tn(), [r, s] = m.useState(0), [a, c] = m.useState(0), l = !!(r && a);
  return go(o.scrollbarX, () => {
    const d = o.scrollbarX?.offsetHeight || 0;
    o.onCornerHeightChange(d), c(d);
  }), go(o.scrollbarY, () => {
    const d = o.scrollbarY?.offsetWidth || 0;
    o.onCornerWidthChange(d), s(d);
  }), l ? /* @__PURE__ */ i.jsx("div", {
    ...n,
    style: {
      ...t,
      width: r,
      height: a
    }
  }) : null;
}
function Dx(e) {
  const t = tn(), n = !!(t.scrollbarX && t.scrollbarY);
  return t.type !== "scroll" && n ? /* @__PURE__ */ i.jsx($x, { ...e }) : null;
}
const zx = {
  scrollHideDelay: 1e3,
  type: "hover"
};
function Op(e) {
  const { type: t, scrollHideDelay: n, scrollbars: o, getStyles: r, ref: s, ...a } = ie("ScrollAreaRoot", zx, e), [c, l] = m.useState(null), [d, f] = m.useState(null), [p, h] = m.useState(null), [v, g] = m.useState(null), [b, x] = m.useState(null), [w, C] = m.useState(0), [j, k] = m.useState(0), [R, $] = m.useState(!1), [z, E] = m.useState(!1), A = rt(s, l);
  return /* @__PURE__ */ i.jsx(Lx, {
    value: {
      type: t,
      scrollHideDelay: n,
      scrollArea: c,
      viewport: d,
      onViewportChange: f,
      content: p,
      onContentChange: h,
      scrollbarX: v,
      onScrollbarXChange: g,
      scrollbarXEnabled: R,
      onScrollbarXEnabledChange: $,
      scrollbarY: b,
      onScrollbarYChange: x,
      scrollbarYEnabled: z,
      onScrollbarYEnabledChange: E,
      onCornerWidthChange: C,
      onCornerHeightChange: k,
      getStyles: r
    },
    children: /* @__PURE__ */ i.jsx(ae, {
      ...a,
      ref: A,
      __vars: {
        "--sa-corner-width": o !== "xy" ? "0px" : `${w}px`,
        "--sa-corner-height": o !== "xy" ? "0px" : `${j}px`
      }
    })
  });
}
Op.displayName = "@mantine/core/ScrollAreaRoot";
function Fp(e, t) {
  const n = e / t;
  return Number.isNaN(n) ? 0 : n;
}
function Ni(e) {
  const t = Fp(e.viewport, e.content), n = e.scrollbar.paddingStart + e.scrollbar.paddingEnd, o = (e.scrollbar.size - n) * t;
  return Math.max(o, 18);
}
function _p(e, t) {
  return (n) => {
    if (e[0] === e[1] || t[0] === t[1]) return t[0];
    const o = (t[1] - t[0]) / (e[1] - e[0]);
    return t[0] + o * (n - e[0]);
  };
}
function Ox(e, [t, n]) {
  return Math.min(n, Math.max(t, e));
}
function bu(e, t, n = "ltr") {
  const o = Ni(t), r = t.scrollbar.paddingStart + t.scrollbar.paddingEnd, s = t.scrollbar.size - r, a = t.content - t.viewport, c = s - o, l = Ox(e, n === "ltr" ? [0, a] : [a * -1, 0]);
  return _p([0, a], [0, c])(l);
}
function Fx(e, t, n, o = "ltr") {
  const r = Ni(n), s = r / 2, a = t || s, c = r - a, l = n.scrollbar.paddingStart + a, d = n.scrollbar.size - n.scrollbar.paddingEnd - c, f = n.content - n.viewport, p = o === "ltr" ? [0, f] : [f * -1, 0];
  return _p([l, d], p)(e);
}
function Bp(e, t) {
  return e > 0 && e < t;
}
function ao(e) {
  return e ? parseInt(e, 10) : 0;
}
function Io(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return (o) => {
    e?.(o), (n === !1 || !o.defaultPrevented) && t?.(o);
  };
}
const [_x, Vp] = Gn("ScrollAreaScrollbar was not found in tree");
function Hp(e) {
  const { sizes: t, hasThumb: n, onThumbChange: o, onThumbPointerUp: r, onThumbPointerDown: s, onThumbPositionChange: a, onDragScroll: c, onWheelScroll: l, onResize: d, ref: f, ...p } = e, h = tn(), [v, g] = m.useState(null), b = rt(f, g), x = m.useRef(null), w = m.useRef(""), { viewport: C } = h, j = t.content - t.viewport, k = m.useEffectEvent(l), R = lr(a), $ = Ei(d, 10), z = (E) => {
    if (x.current) {
      const A = E.clientX - x.current.left, P = E.clientY - x.current.top;
      c({
        x: A,
        y: P
      });
    }
  };
  return m.useEffect(() => {
    const E = (A) => {
      const P = A.target;
      v?.contains(P) && k(A, j);
    };
    return document.addEventListener("wheel", E, { passive: !1 }), () => document.removeEventListener("wheel", E, { passive: !1 });
  }, [
    C,
    v,
    j
  ]), m.useEffect(R, [t, R]), go(v, $), go(h.content, $), /* @__PURE__ */ i.jsx(_x, {
    value: {
      scrollbar: v,
      hasThumb: n,
      onThumbChange: lr(o),
      onThumbPointerUp: lr(r),
      onThumbPositionChange: R,
      onThumbPointerDown: lr(s)
    },
    children: /* @__PURE__ */ i.jsx("div", {
      ...p,
      ref: b,
      "data-mantine-scrollbar": !0,
      style: {
        position: "absolute",
        ...p.style
      },
      onPointerDown: Io(e.onPointerDown, (E) => {
        E.preventDefault(), E.button === 0 && (E.target.setPointerCapture(E.pointerId), x.current = v.getBoundingClientRect(), w.current = document.body.style.webkitUserSelect, document.body.style.webkitUserSelect = "none", z(E));
      }),
      onPointerMove: Io(e.onPointerMove, z),
      onPointerUp: Io(e.onPointerUp, (E) => {
        const A = E.target;
        A.hasPointerCapture(E.pointerId) && (E.preventDefault(), A.releasePointerCapture(E.pointerId));
      }),
      onLostPointerCapture: () => {
        document.body.style.webkitUserSelect = w.current, x.current = null;
      }
    })
  });
}
const qp = (e) => {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = tn(), [c, l] = m.useState(), d = m.useRef(null), f = rt(r, d, a.onScrollbarXChange);
  return m.useEffect(() => {
    d.current && l(getComputedStyle(d.current));
  }, [d]), /* @__PURE__ */ i.jsx(Hp, {
    "data-orientation": "horizontal",
    ...s,
    ref: f,
    sizes: t,
    style: {
      ...o,
      "--sa-thumb-width": `${Ni(t)}px`
    },
    onThumbPointerDown: (p) => e.onThumbPointerDown(p.x),
    onDragScroll: (p) => e.onDragScroll(p.x),
    onWheelScroll: (p, h) => {
      if (a.viewport) {
        const v = a.viewport.scrollLeft + p.deltaX;
        e.onWheelScroll(v), Bp(v, h) && p.preventDefault();
      }
    },
    onResize: () => {
      d.current && a.viewport && c && n({
        content: a.viewport.scrollWidth,
        viewport: a.viewport.offsetWidth,
        scrollbar: {
          size: d.current.clientWidth,
          paddingStart: ao(c.paddingLeft),
          paddingEnd: ao(c.paddingRight)
        }
      });
    }
  });
};
qp.displayName = "@mantine/core/ScrollAreaScrollbarX";
function Up(e) {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = tn(), [c, l] = m.useState(), d = m.useRef(null), f = rt(r, d, a.onScrollbarYChange);
  return m.useEffect(() => {
    d.current && l(window.getComputedStyle(d.current));
  }, []), /* @__PURE__ */ i.jsx(Hp, {
    ...s,
    "data-orientation": "vertical",
    ref: f,
    sizes: t,
    style: {
      "--sa-thumb-height": `${Ni(t)}px`,
      ...o
    },
    onThumbPointerDown: (p) => e.onThumbPointerDown(p.y),
    onDragScroll: (p) => e.onDragScroll(p.y),
    onWheelScroll: (p, h) => {
      if (a.viewport) {
        const v = a.viewport.scrollTop + p.deltaY;
        e.onWheelScroll(v), Bp(v, h) && p.preventDefault();
      }
    },
    onResize: () => {
      d.current && a.viewport && c && n({
        content: a.viewport.scrollHeight,
        viewport: a.viewport.offsetHeight,
        scrollbar: {
          size: d.current.clientHeight,
          paddingStart: ao(c.paddingTop),
          paddingEnd: ao(c.paddingBottom)
        }
      });
    }
  });
}
Up.displayName = "@mantine/core/ScrollAreaScrollbarY";
function Pi(e) {
  const { orientation: t = "vertical", ...n } = e, { dir: o } = mi(), r = tn(), s = m.useRef(null), a = m.useRef(0), [c, l] = m.useState({
    content: 0,
    viewport: 0,
    scrollbar: {
      size: 0,
      paddingStart: 0,
      paddingEnd: 0
    }
  }), d = Fp(c.viewport, c.content), f = {
    ...n,
    sizes: c,
    onSizesChange: l,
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
  }, p = (h, v) => Fx(h, a.current, c, v);
  return t === "horizontal" ? /* @__PURE__ */ i.jsx(qp, {
    ...f,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const h = r.viewport.scrollLeft, v = bu(h, c, o);
        s.current.style.transform = `translate3d(${v}px, 0, 0)`;
      }
    },
    onWheelScroll: (h) => {
      r.viewport && (r.viewport.scrollLeft = h);
    },
    onDragScroll: (h) => {
      r.viewport && (r.viewport.scrollLeft = p(h, o));
    }
  }) : t === "vertical" ? /* @__PURE__ */ i.jsx(Up, {
    ...f,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const h = r.viewport.scrollTop, v = bu(h, c);
        c.scrollbar.size === 0 ? s.current.style.setProperty("--thumb-opacity", "0") : s.current.style.setProperty("--thumb-opacity", "1"), s.current.style.transform = `translate3d(0, ${v}px, 0)`;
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
Pi.displayName = "@mantine/core/ScrollAreaScrollbarVisible";
function Wl(e) {
  const t = tn(), { forceMount: n, ...o } = e, [r, s] = m.useState(!1), a = e.orientation === "horizontal", c = Ei(() => {
    if (t.viewport) {
      const l = t.viewport.offsetWidth < t.viewport.scrollWidth, d = t.viewport.offsetHeight < t.viewport.scrollHeight;
      s(a ? l : d);
    }
  }, 10);
  return go(t.viewport, c), go(t.content, c), n || r ? /* @__PURE__ */ i.jsx(Pi, {
    "data-state": r ? "visible" : "hidden",
    ...o
  }) : null;
}
Wl.displayName = "@mantine/core/ScrollAreaScrollbarAuto";
function Wp(e) {
  const { forceMount: t, ...n } = e, o = tn(), [r, s] = m.useState(!1);
  return m.useEffect(() => {
    const { scrollArea: a } = o;
    let c = 0;
    if (a) {
      const l = () => {
        window.clearTimeout(c), s(!0);
      }, d = () => {
        c = window.setTimeout(() => s(!1), o.scrollHideDelay);
      };
      return a.addEventListener("pointerenter", l), a.addEventListener("pointerleave", d), () => {
        window.clearTimeout(c), a.removeEventListener("pointerenter", l), a.removeEventListener("pointerleave", d);
      };
    }
  }, [o.scrollArea, o.scrollHideDelay]), t || r ? /* @__PURE__ */ i.jsx(Wl, {
    "data-state": r ? "visible" : "hidden",
    ...n
  }) : null;
}
Wp.displayName = "@mantine/core/ScrollAreaScrollbarHover";
function Bx(e) {
  const { forceMount: t, ...n } = e, o = tn(), r = e.orientation === "horizontal", [s, a] = m.useState("hidden"), c = Ei(() => a("idle"), 100);
  return m.useEffect(() => {
    if (s === "idle") {
      const l = window.setTimeout(() => a("hidden"), o.scrollHideDelay);
      return () => window.clearTimeout(l);
    }
  }, [s, o.scrollHideDelay]), m.useEffect(() => {
    const { viewport: l } = o, d = r ? "scrollLeft" : "scrollTop";
    if (l) {
      let f = l[d];
      const p = () => {
        const h = l[d];
        f !== h && (a("scrolling"), c()), f = h;
      };
      return l.addEventListener("scroll", p), () => l.removeEventListener("scroll", p);
    }
  }, [
    o.viewport,
    r,
    c
  ]), t || s !== "hidden" ? /* @__PURE__ */ i.jsx(Pi, {
    "data-state": s === "hidden" ? "hidden" : "visible",
    ...n,
    onPointerEnter: Io(e.onPointerEnter, () => a("interacting")),
    onPointerLeave: Io(e.onPointerLeave, () => a("idle"))
  }) : null;
}
function Wc(e) {
  const { forceMount: t, ...n } = e, o = tn(), { onScrollbarXEnabledChange: r, onScrollbarYEnabledChange: s } = o, a = e.orientation === "horizontal";
  return m.useEffect(() => (a ? r(!0) : s(!0), () => {
    a ? r(!1) : s(!1);
  }), [
    a,
    r,
    s
  ]), o.type === "hover" ? /* @__PURE__ */ i.jsx(Wp, {
    ...n,
    forceMount: t
  }) : o.type === "scroll" ? /* @__PURE__ */ i.jsx(Bx, {
    ...n,
    forceMount: t
  }) : o.type === "auto" ? /* @__PURE__ */ i.jsx(Wl, {
    ...n,
    forceMount: t
  }) : o.type === "always" ? /* @__PURE__ */ i.jsx(Pi, { ...n }) : null;
}
Wc.displayName = "@mantine/core/ScrollAreaScrollbar";
function Vx(e, t = () => {
}) {
  let n = {
    left: e.scrollLeft,
    top: e.scrollTop
  }, o = 0;
  return (function r() {
    const s = {
      left: e.scrollLeft,
      top: e.scrollTop
    }, a = n.left !== s.left, c = n.top !== s.top;
    (a || c) && t(), n = s, o = window.requestAnimationFrame(r);
  })(), () => window.cancelAnimationFrame(o);
}
function Kp(e) {
  const { style: t, ref: n, ...o } = e, r = tn(), s = Vp(), { onThumbPositionChange: a } = s, c = rt(n, s.onThumbChange), l = m.useRef(void 0), d = Ei(() => {
    l.current && (l.current(), l.current = void 0);
  }, 100);
  return m.useEffect(() => {
    const { viewport: f } = r;
    if (f) {
      const p = () => {
        if (d(), !l.current) {
          const h = Vx(f, a);
          l.current = h, a();
        }
      };
      return a(), f.addEventListener("scroll", p), () => f.removeEventListener("scroll", p);
    }
  }, [
    r.viewport,
    d,
    a
  ]), /* @__PURE__ */ i.jsx("div", {
    "data-state": s.hasThumb ? "visible" : "hidden",
    ...o,
    ref: c,
    style: {
      width: "var(--sa-thumb-width)",
      height: "var(--sa-thumb-height)",
      ...t
    },
    onPointerDownCapture: Io(e.onPointerDownCapture, (f) => {
      const p = f.target.getBoundingClientRect(), h = f.clientX - p.left, v = f.clientY - p.top;
      s.onThumbPointerDown({
        x: h,
        y: v
      });
    }),
    onPointerUp: Io(e.onPointerUp, s.onThumbPointerUp)
  });
}
Kp.displayName = "@mantine/core/ScrollAreaThumb";
function Kc(e) {
  const { forceMount: t, ...n } = e, o = Vp();
  return t || o.hasThumb ? /* @__PURE__ */ i.jsx(Kp, { ...n }) : null;
}
Kc.displayName = "@mantine/core/ScrollAreaThumb";
function Gp({ children: e, style: t, ref: n, onWheel: o, ...r }) {
  const s = tn(), a = rt(n, s.onViewportChange), c = (l) => {
    if (o?.(l), s.scrollbarXEnabled && s.viewport && l.shiftKey) {
      const { scrollTop: d, scrollHeight: f, clientHeight: p, scrollWidth: h, clientWidth: v } = s.viewport, g = d < 1, b = d >= f - p - 1;
      h > v && (g || b) && l.stopPropagation();
    }
  };
  return /* @__PURE__ */ i.jsx(ae, {
    ...r,
    ref: a,
    onWheel: c,
    "data-scrollarea-viewport": !0,
    style: {
      overflowX: s.scrollbarXEnabled ? "scroll" : "hidden",
      overflowY: s.scrollbarYEnabled ? "scroll" : "hidden",
      ...t
    },
    children: /* @__PURE__ */ i.jsx("div", {
      ...s.getStyles("content"),
      ref: s.onContentChange,
      children: e
    })
  });
}
Gp.displayName = "@mantine/core/ScrollAreaViewport";
var Kl = {
  root: "m_d57069b5",
  content: "m_b1336c6",
  viewport: "m_c0783ff9",
  viewportInner: "m_f8f631dd",
  scrollbar: "m_c44ba933",
  thumb: "m_d8b5e363",
  corner: "m_21657268"
};
const Yp = {
  scrollHideDelay: 1e3,
  type: "hover",
  scrollbars: "xy"
}, Xp = We((e, { scrollbarSize: t, overscrollBehavior: n, scrollbars: o }) => {
  let r = n;
  return n && o && (o === "x" ? r = `${n} auto` : o === "y" && (r = `auto ${n}`)), { root: {
    "--scrollarea-scrollbar-size": Ze(t),
    "--scrollarea-over-scroll-behavior": r
  } };
}), kn = ye((e) => {
  const t = ie("ScrollArea", Yp, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, scrollbarSize: c, vars: l, type: d, scrollHideDelay: f, viewportProps: p, viewportRef: h, onScrollPositionChange: v, children: g, offsetScrollbars: b, scrollbars: x, onBottomReached: w, onTopReached: C, onLeftReached: j, onRightReached: k, overscrollBehavior: R, startScrollPosition: $, verticalScrollbarPosition: z, attributes: E, ...A } = t, [P, _] = m.useState(!1), [O, B] = m.useState(!1), [D, V] = m.useState(!1), I = m.useRef(!0), N = m.useRef(!1), M = m.useRef(!0), T = m.useRef(!1), F = Fe({
    name: "ScrollArea",
    props: t,
    classes: Kl,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: E,
    vars: l,
    varsResolver: Xp
  }), H = m.useRef(null), [L, q] = m.useState(null), X = m.useCallback((se) => {
    q((ue) => ue === se ? ue : se);
  }, []), ne = Gf([
    h,
    H,
    X
  ]);
  return go(b === "present" ? L : null, () => {
    const se = H.current;
    se && (B(se.scrollHeight > se.clientHeight), V(se.scrollWidth > se.clientWidth));
  }), ji(() => {
    $ && H.current && H.current.scrollTo({
      left: $.x ?? 0,
      top: $.y ?? 0
    });
  }, []), /* @__PURE__ */ i.jsxs(Op, {
    getStyles: F,
    type: d === "never" ? "always" : d,
    scrollHideDelay: f,
    scrollbars: x,
    ...F("root"),
    ...A,
    children: [
      /* @__PURE__ */ i.jsx(Gp, {
        ...p,
        ...F("viewport", { style: p?.style }),
        ref: ne,
        "data-offset-scrollbars": b === !0 ? "xy" : b || void 0,
        "data-scrollbars": x || void 0,
        "data-vertical-scrollbar-position": z || void 0,
        "data-horizontal-hidden": b === "present" && !D ? "true" : void 0,
        "data-vertical-hidden": b === "present" && !O ? "true" : void 0,
        onScroll: (se) => {
          p?.onScroll?.(se), v?.({
            x: se.currentTarget.scrollLeft,
            y: se.currentTarget.scrollTop
          });
          const { scrollTop: ue, scrollHeight: fe, clientHeight: Ne, scrollLeft: te, scrollWidth: G, clientWidth: ce } = se.currentTarget, he = ue - (fe - Ne) >= -0.8, ve = ue === 0;
          he && !N.current && w?.(), ve && !I.current && C?.(), N.current = he, I.current = ve;
          const ee = te - (G - ce) >= -0.8, K = te === 0;
          ee && !T.current && k?.(), K && !M.current && j?.(), T.current = ee, M.current = K;
        },
        children: g
      }),
      (x === "xy" || x === "x") && /* @__PURE__ */ i.jsx(Wc, {
        ...F("scrollbar"),
        orientation: "horizontal",
        "data-vertical-scrollbar-position": z || void 0,
        "data-hidden": d === "never" || b === "present" && !D ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => _(!0),
        onMouseLeave: () => _(!1),
        children: /* @__PURE__ */ i.jsx(Kc, { ...F("thumb") })
      }),
      (x === "xy" || x === "y") && /* @__PURE__ */ i.jsx(Wc, {
        ...F("scrollbar"),
        orientation: "vertical",
        "data-vertical-scrollbar-position": z || void 0,
        "data-hidden": d === "never" || b === "present" && !O ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => _(!0),
        onMouseLeave: () => _(!1),
        children: /* @__PURE__ */ i.jsx(Kc, { ...F("thumb") })
      }),
      /* @__PURE__ */ i.jsx(Dx, {
        ...F("corner"),
        "data-vertical-scrollbar-position": z || void 0,
        "data-hovered": P || void 0,
        "data-hidden": d === "never" || void 0
      })
    ]
  });
});
kn.displayName = "@mantine/core/ScrollArea";
const Gl = ye((e) => {
  const { children: t, classNames: n, styles: o, scrollbarSize: r, scrollHideDelay: s, type: a, dir: c, offsetScrollbars: l, overscrollBehavior: d, viewportRef: f, onScrollPositionChange: p, unstyled: h, variant: v, viewportProps: g, scrollbars: b, style: x, vars: w, onBottomReached: C, onTopReached: j, startScrollPosition: k, verticalScrollbarPosition: R, onOverflowChange: $, ...z } = ie("ScrollAreaAutosize", Yp, e), E = m.useRef(null), [A, P] = m.useState(null), _ = m.useCallback((I) => {
    P((N) => N === I ? N : I);
  }, []), O = Gf([
    f,
    E,
    _
  ]), B = m.useRef(!1), D = m.useRef(!1), V = m.useEffectEvent(() => {
    const I = E.current;
    if (!I || !$) return;
    const N = I.scrollHeight > I.clientHeight;
    N !== B.current && (D.current ? $(N) : (D.current = !0, N && $(!0)), B.current = N);
  });
  return go($ ? A : null, V), /* @__PURE__ */ i.jsx(ae, {
    ...z,
    variant: v,
    style: [{
      display: "flex",
      overflow: "hidden"
    }, x],
    children: /* @__PURE__ */ i.jsx(ae, {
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
      children: /* @__PURE__ */ i.jsx(kn, {
        classNames: n,
        styles: o,
        scrollHideDelay: s,
        scrollbarSize: r,
        type: a,
        dir: c,
        offsetScrollbars: l,
        overscrollBehavior: d,
        viewportRef: O,
        onScrollPositionChange: p,
        unstyled: h,
        variant: v,
        viewportProps: g,
        vars: w,
        scrollbars: b,
        onBottomReached: C,
        onTopReached: j,
        startScrollPosition: k,
        verticalScrollbarPosition: R,
        "data-autosize": "true",
        children: t
      })
    })
  });
});
kn.classes = Kl;
kn.varsResolver = Xp;
Gl.displayName = "@mantine/core/ScrollAreaAutosize";
Gl.classes = Kl;
kn.Autosize = Gl;
const Hx = {
  duration: 100,
  transition: "fade"
};
function yu(e, t) {
  return {
    ...Hx,
    ...t,
    ...e
  };
}
const [qx, Xn] = Gn("ModalBase component was not found in tree");
function Ux({ opened: e, transitionDuration: t }) {
  const [n, o] = m.useState(e), r = m.useRef(-1), s = Vl() ? 0 : t;
  return m.useEffect(() => (e ? (o(!0), window.clearTimeout(r.current)) : s === 0 ? o(!1) : r.current = window.setTimeout(() => o(!1), s), () => window.clearTimeout(r.current)), [e, s]), n;
}
function Wx({ id: e, transitionProps: t, opened: n, trapFocus: o, closeOnEscape: r, onClose: s, returnFocus: a, handledEscapeEvents: c }) {
  const l = en(e), [d, f] = m.useState(!1), [p, h] = m.useState(!1), v = typeof t?.duration == "number" ? t?.duration : 200, g = Ux({
    opened: n,
    transitionDuration: v
  });
  return bx("keydown", (b) => {
    b.key === "Escape" && r && !b.isComposing && n && !c?.has(b) && b.target?.getAttribute("data-mantine-stop-propagation") !== "true" && (c?.add(b), s());
  }, { capture: !0 }), nb({
    opened: n,
    shouldReturnFocus: o && a
  }), {
    _id: l,
    titleMounted: d,
    bodyMounted: p,
    shouldLockScroll: g,
    setTitleMounted: f,
    setBodyMounted: h
  };
}
var yn = function() {
  return yn = Object.assign || function(t) {
    for (var n, o = 1, r = arguments.length; o < r; o++) {
      n = arguments[o];
      for (var s in n) Object.prototype.hasOwnProperty.call(n, s) && (t[s] = n[s]);
    }
    return t;
  }, yn.apply(this, arguments);
};
function Jp(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
function Kx(e, t, n) {
  if (n || arguments.length === 2) for (var o = 0, r = t.length, s; o < r; o++)
    (s || !(o in t)) && (s || (s = Array.prototype.slice.call(t, 0, o)), s[o] = t[o]);
  return e.concat(s || Array.prototype.slice.call(t));
}
var ka = "right-scroll-bar-position", Ca = "width-before-scroll-bar", Gx = "with-scroll-bars-hidden", Yx = "--removed-body-scroll-bar-size";
function mc(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function Xx(e, t) {
  var n = m.useState(function() {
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
var Jx = typeof window < "u" ? m.useLayoutEffect : m.useEffect, xu = /* @__PURE__ */ new WeakMap();
function Zx(e, t) {
  var n = Xx(null, function(o) {
    return e.forEach(function(r) {
      return mc(r, o);
    });
  });
  return Jx(function() {
    var o = xu.get(n);
    if (o) {
      var r = new Set(o), s = new Set(e), a = n.current;
      r.forEach(function(c) {
        s.has(c) || mc(c, null);
      }), s.forEach(function(c) {
        r.has(c) || mc(c, a);
      });
    }
    xu.set(n, e);
  }, [e]), n;
}
function Qx(e) {
  return e;
}
function ew(e, t) {
  t === void 0 && (t = Qx);
  var n = [], o = !1, r = {
    read: function() {
      if (o)
        throw new Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
      return n.length ? n[n.length - 1] : e;
    },
    useMedium: function(s) {
      var a = t(s, o);
      return n.push(a), function() {
        n = n.filter(function(c) {
          return c !== a;
        });
      };
    },
    assignSyncMedium: function(s) {
      for (o = !0; n.length; ) {
        var a = n;
        n = [], a.forEach(s);
      }
      n = {
        push: function(c) {
          return s(c);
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
        var c = n;
        n = [], c.forEach(s), a = n;
      }
      var l = function() {
        var f = a;
        a = [], f.forEach(s);
      }, d = function() {
        return Promise.resolve().then(l);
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
function tw(e) {
  e === void 0 && (e = {});
  var t = ew(null);
  return t.options = yn({ async: !0, ssr: !1 }, e), t;
}
var Zp = function(e) {
  var t = e.sideCar, n = Jp(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var o = t.read();
  if (!o)
    throw new Error("Sidecar medium not found");
  return m.createElement(o, yn({}, n));
};
Zp.isSideCarExport = !0;
function nw(e, t) {
  return e.useMedium(t), Zp;
}
var Qp = tw(), gc = function() {
}, Ti = m.forwardRef(function(e, t) {
  var n = m.useRef(null), o = m.useState({
    onScrollCapture: gc,
    onWheelCapture: gc,
    onTouchMoveCapture: gc
  }), r = o[0], s = o[1], a = e.forwardProps, c = e.children, l = e.className, d = e.removeScrollBar, f = e.enabled, p = e.shards, h = e.sideCar, v = e.noRelative, g = e.noIsolation, b = e.inert, x = e.allowPinchZoom, w = e.as, C = w === void 0 ? "div" : w, j = e.gapMode, k = Jp(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), R = h, $ = Zx([n, t]), z = yn(yn({}, k), r);
  return m.createElement(
    m.Fragment,
    null,
    f && m.createElement(R, { sideCar: Qp, removeScrollBar: d, shards: p, noRelative: v, noIsolation: g, inert: b, setCallbacks: s, allowPinchZoom: !!x, lockRef: n, gapMode: j }),
    a ? m.cloneElement(m.Children.only(c), yn(yn({}, z), { ref: $ })) : m.createElement(C, yn({}, z, { className: l, ref: $ }), c)
  );
});
Ti.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
Ti.classNames = {
  fullWidth: Ca,
  zeroRight: ka
};
var ow = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function rw() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = ow();
  return t && e.setAttribute("nonce", t), e;
}
function sw(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function aw(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var iw = function() {
  var e = 0, t = null;
  return {
    add: function(n) {
      e == 0 && (t = rw()) && (sw(t, n), aw(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, cw = function() {
  var e = iw();
  return function(t, n) {
    m.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && n]);
  };
}, eh = function() {
  var e = cw(), t = function(n) {
    var o = n.styles, r = n.dynamic;
    return e(o, r), null;
  };
  return t;
}, lw = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, vc = function(e) {
  return parseInt(e || "", 10) || 0;
}, dw = function(e) {
  var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], o = t[e === "padding" ? "paddingTop" : "marginTop"], r = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [vc(n), vc(o), vc(r)];
}, uw = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return lw;
  var t = dw(e), n = document.documentElement.clientWidth, o = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, o - n + t[2] - t[0])
  };
}, fw = eh(), pr = "data-scroll-locked", pw = function(e, t, n, o) {
  var r = e.left, s = e.top, a = e.right, c = e.gap;
  return n === void 0 && (n = "margin"), `
  .`.concat(Gx, ` {
   overflow: hidden `).concat(o, `;
   padding-right: `).concat(c, "px ").concat(o, `;
  }
  body[`).concat(pr, `] {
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
    margin-right: `).concat(c, "px ").concat(o, `;
    `),
    n === "padding" && "padding-right: ".concat(c, "px ").concat(o, ";")
  ].filter(Boolean).join(""), `
  }
  
  .`).concat(ka, ` {
    right: `).concat(c, "px ").concat(o, `;
  }
  
  .`).concat(Ca, ` {
    margin-right: `).concat(c, "px ").concat(o, `;
  }
  
  .`).concat(ka, " .").concat(ka, ` {
    right: 0 `).concat(o, `;
  }
  
  .`).concat(Ca, " .").concat(Ca, ` {
    margin-right: 0 `).concat(o, `;
  }
  
  body[`).concat(pr, `] {
    `).concat(Yx, ": ").concat(c, `px;
  }
`);
}, wu = function() {
  var e = parseInt(document.body.getAttribute(pr) || "0", 10);
  return isFinite(e) ? e : 0;
}, hw = function() {
  m.useEffect(function() {
    return document.body.setAttribute(pr, (wu() + 1).toString()), function() {
      var e = wu() - 1;
      e <= 0 ? document.body.removeAttribute(pr) : document.body.setAttribute(pr, e.toString());
    };
  }, []);
}, mw = function(e) {
  var t = e.noRelative, n = e.noImportant, o = e.gapMode, r = o === void 0 ? "margin" : o;
  hw();
  var s = m.useMemo(function() {
    return uw(r);
  }, [r]);
  return m.createElement(fw, { styles: pw(s, !t, r, n ? "" : "!important") });
}, Gc = !1;
if (typeof window < "u")
  try {
    var ia = Object.defineProperty({}, "passive", {
      get: function() {
        return Gc = !0, !0;
      }
    });
    window.addEventListener("test", ia, ia), window.removeEventListener("test", ia, ia);
  } catch {
    Gc = !1;
  }
var er = Gc ? { passive: !1 } : !1, gw = function(e) {
  return e.tagName === "TEXTAREA";
}, th = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var n = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    n[t] !== "hidden" && // contains scroll inside self
    !(n.overflowY === n.overflowX && !gw(e) && n[t] === "visible")
  );
}, vw = function(e) {
  return th(e, "overflowY");
}, bw = function(e) {
  return th(e, "overflowX");
}, ju = function(e, t) {
  var n = t.ownerDocument, o = t;
  do {
    typeof ShadowRoot < "u" && o instanceof ShadowRoot && (o = o.host);
    var r = nh(e, o);
    if (r) {
      var s = oh(e, o), a = s[1], c = s[2];
      if (a > c)
        return !0;
    }
    o = o.parentNode;
  } while (o && o !== n.body);
  return !1;
}, yw = function(e) {
  var t = e.scrollTop, n = e.scrollHeight, o = e.clientHeight;
  return [
    t,
    n,
    o
  ];
}, xw = function(e) {
  var t = e.scrollLeft, n = e.scrollWidth, o = e.clientWidth;
  return [
    t,
    n,
    o
  ];
}, nh = function(e, t) {
  return e === "v" ? vw(t) : bw(t);
}, oh = function(e, t) {
  return e === "v" ? yw(t) : xw(t);
}, ww = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, jw = function(e, t, n, o, r) {
  var s = ww(e, window.getComputedStyle(t).direction), a = s * o, c = n.target, l = t.contains(c), d = !1, f = a > 0, p = 0, h = 0;
  do {
    if (!c)
      break;
    var v = oh(e, c), g = v[0], b = v[1], x = v[2], w = b - x - s * g;
    (g || w) && nh(e, c) && (p += w, h += g);
    var C = c.parentNode;
    c = C && C.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? C.host : C;
  } while (
    // portaled content
    !l && c !== document.body || // self content
    l && (t.contains(c) || t === c)
  );
  return (f && Math.abs(p) < 1 || !f && Math.abs(h) < 1) && (d = !0), d;
}, ca = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, Su = function(e) {
  return [e.deltaX, e.deltaY];
}, ku = function(e) {
  return e && "current" in e ? e.current : e;
}, Sw = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, kw = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, Cw = 0, tr = [];
function Ew(e) {
  var t = m.useRef([]), n = m.useRef([0, 0]), o = m.useRef(), r = m.useState(Cw++)[0], s = m.useState(eh)[0], a = m.useRef(e);
  m.useEffect(function() {
    a.current = e;
  }, [e]), m.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(r));
      var b = Kx([e.lockRef.current], (e.shards || []).map(ku), !0).filter(Boolean);
      return b.forEach(function(x) {
        return x.classList.add("allow-interactivity-".concat(r));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(r)), b.forEach(function(x) {
          return x.classList.remove("allow-interactivity-".concat(r));
        });
      };
    }
  }, [e.inert, e.lockRef.current, e.shards]);
  var c = m.useCallback(function(b, x) {
    if ("touches" in b && b.touches.length === 2 || b.type === "wheel" && b.ctrlKey)
      return !a.current.allowPinchZoom;
    var w = ca(b), C = n.current, j = "deltaX" in b ? b.deltaX : C[0] - w[0], k = "deltaY" in b ? b.deltaY : C[1] - w[1], R, $ = b.target, z = Math.abs(j) > Math.abs(k) ? "h" : "v";
    if ("touches" in b && z === "h" && $.type === "range")
      return !1;
    var E = window.getSelection(), A = E && E.anchorNode, P = A ? A === $ || A.contains($) : !1;
    if (P)
      return !1;
    var _ = ju(z, $);
    if (!_)
      return !0;
    if (_ ? R = z : (R = z === "v" ? "h" : "v", _ = ju(z, $)), !_)
      return !1;
    if (!o.current && "changedTouches" in b && (j || k) && (o.current = R), !R)
      return !0;
    var O = o.current || R;
    return jw(O, x, b, O === "h" ? j : k);
  }, []), l = m.useCallback(function(b) {
    var x = b;
    if (!(!tr.length || tr[tr.length - 1] !== s)) {
      var w = "deltaY" in x ? Su(x) : ca(x), C = t.current.filter(function(R) {
        return R.name === x.type && (R.target === x.target || x.target === R.shadowParent) && Sw(R.delta, w);
      })[0];
      if (C && C.should) {
        x.cancelable && x.preventDefault();
        return;
      }
      if (!C) {
        var j = (a.current.shards || []).map(ku).filter(Boolean).filter(function(R) {
          return R.contains(x.target);
        }), k = j.length > 0 ? c(x, j[0]) : !a.current.noIsolation;
        k && x.cancelable && x.preventDefault();
      }
    }
  }, []), d = m.useCallback(function(b, x, w, C) {
    var j = { name: b, delta: x, target: w, should: C, shadowParent: Nw(w) };
    t.current.push(j), setTimeout(function() {
      t.current = t.current.filter(function(k) {
        return k !== j;
      });
    }, 1);
  }, []), f = m.useCallback(function(b) {
    n.current = ca(b), o.current = void 0;
  }, []), p = m.useCallback(function(b) {
    d(b.type, Su(b), b.target, c(b, e.lockRef.current));
  }, []), h = m.useCallback(function(b) {
    d(b.type, ca(b), b.target, c(b, e.lockRef.current));
  }, []);
  m.useEffect(function() {
    return tr.push(s), e.setCallbacks({
      onScrollCapture: p,
      onWheelCapture: p,
      onTouchMoveCapture: h
    }), document.addEventListener("wheel", l, er), document.addEventListener("touchmove", l, er), document.addEventListener("touchstart", f, er), function() {
      tr = tr.filter(function(b) {
        return b !== s;
      }), document.removeEventListener("wheel", l, er), document.removeEventListener("touchmove", l, er), document.removeEventListener("touchstart", f, er);
    };
  }, []);
  var v = e.removeScrollBar, g = e.inert;
  return m.createElement(
    m.Fragment,
    null,
    g ? m.createElement(s, { styles: kw(r) }) : null,
    v ? m.createElement(mw, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function Nw(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const Pw = nw(Qp, Ew);
var rh = m.forwardRef(function(e, t) {
  return m.createElement(Ti, yn({}, e, { ref: t, sideCar: Pw }));
});
rh.classNames = Ti.classNames;
function sh({ keepMounted: e, keepMountedMode: t = "activity", opened: n, onClose: o, id: r, transitionProps: s, onExitTransitionEnd: a, onEnterTransitionEnd: c, trapFocus: l, closeOnEscape: d, returnFocus: f, closeOnClickOutside: p, withinPortal: h, portalProps: v, lockScroll: g, children: b, zIndex: x, shadow: w, padding: C, __vars: j, unstyled: k, removeScrollProps: R, __handledEscapeEvents: $, ...z }) {
  const { _id: E, titleMounted: A, bodyMounted: P, shouldLockScroll: _, setTitleMounted: O, setBodyMounted: B } = Wx({
    id: r,
    transitionProps: s,
    opened: n,
    trapFocus: l,
    closeOnEscape: d,
    onClose: o,
    returnFocus: f,
    handledEscapeEvents: $
  }), { key: D, ...V } = R || {};
  return /* @__PURE__ */ i.jsx(Oa, {
    ...v,
    withinPortal: h,
    children: /* @__PURE__ */ i.jsx(qx, {
      value: {
        opened: n,
        onClose: o,
        closeOnClickOutside: p,
        onExitTransitionEnd: a,
        onEnterTransitionEnd: c,
        transitionProps: {
          ...s,
          keepMounted: e,
          keepMountedMode: t
        },
        getTitleId: () => `${E}-title`,
        getBodyId: () => `${E}-body`,
        titleMounted: A,
        bodyMounted: P,
        setTitleMounted: O,
        setBodyMounted: B,
        trapFocus: l,
        closeOnEscape: d,
        zIndex: x,
        unstyled: k
      },
      children: /* @__PURE__ */ i.jsx(rh, {
        enabled: _ && g,
        ...V,
        children: /* @__PURE__ */ i.jsx(ae, {
          ...z,
          id: E,
          __vars: {
            ...j,
            "--mb-z-index": (x || Ho("modal")).toString(),
            "--mb-shadow": ox(w),
            "--mb-padding": Ft(C)
          },
          children: b
        })
      }, D)
    })
  });
}
sh.displayName = "@mantine/core/ModalBase";
function Tw() {
  const e = Xn();
  return m.useEffect(() => (e.setBodyMounted(!0), () => e.setBodyMounted(!1)), []), e.getBodyId();
}
var Sr = {
  title: "m_615af6c9",
  header: "m_b5489c3c",
  inner: "m_60c222c7",
  content: "m_fd1ab0aa",
  close: "m_606cb269",
  body: "m_5df29311"
};
function ah({ className: e, ...t }) {
  const n = Tw(), o = Xn();
  return /* @__PURE__ */ i.jsx(ae, {
    id: n,
    className: qn({ [Sr.body]: !o.unstyled }, e),
    ...t
  });
}
ah.displayName = "@mantine/core/ModalBaseBody";
function ih({ className: e, onClick: t, ...n }) {
  const o = Xn();
  return /* @__PURE__ */ i.jsx(Si, {
    ...n,
    onClick: (r) => {
      o.onClose(), t?.(r);
    },
    className: qn({ [Sr.close]: !o.unstyled }, e),
    unstyled: o.unstyled
  });
}
ih.displayName = "@mantine/core/ModalBaseCloseButton";
function ch({ transitionProps: e, className: t, innerProps: n, onKeyDown: o, style: r, ref: s, ...a }) {
  const c = Xn();
  return /* @__PURE__ */ i.jsx(Ua, {
    mounted: c.opened,
    transition: "pop",
    ...c.transitionProps,
    onExited: () => {
      c.onExitTransitionEnd?.(), c.transitionProps?.onExited?.();
    },
    onEntered: () => {
      c.onEnterTransitionEnd?.(), c.transitionProps?.onEntered?.();
    },
    ...e,
    children: (l) => /* @__PURE__ */ i.jsx("div", {
      ...n,
      className: qn({ [Sr.inner]: !c.unstyled }, n.className),
      children: /* @__PURE__ */ i.jsx(ob, {
        active: c.opened && c.trapFocus,
        innerRef: s,
        children: /* @__PURE__ */ i.jsx(Yt, {
          ...a,
          component: "section",
          role: "dialog",
          tabIndex: -1,
          "aria-modal": !0,
          "aria-describedby": c.bodyMounted ? c.getBodyId() : void 0,
          "aria-labelledby": c.titleMounted ? c.getTitleId() : void 0,
          style: [r, l],
          className: qn({ [Sr.content]: !c.unstyled }, t),
          unstyled: c.unstyled,
          children: a.children
        })
      })
    })
  });
}
ch.displayName = "@mantine/core/ModalBaseContent";
function lh({ className: e, ...t }) {
  const n = Xn();
  return /* @__PURE__ */ i.jsx(ae, {
    component: "header",
    className: qn({ [Sr.header]: !n.unstyled }, e),
    ...t
  });
}
lh.displayName = "@mantine/core/ModalBaseHeader";
const Rw = {
  duration: 200,
  timingFunction: "ease",
  transition: "fade"
};
function Iw(e) {
  const t = Xn();
  return {
    ...Rw,
    ...t.transitionProps,
    ...e
  };
}
function dh({ onClick: e, transitionProps: t, style: n, visible: o, ...r }) {
  const s = Xn(), a = Iw(t);
  return /* @__PURE__ */ i.jsx(Ua, {
    mounted: o !== void 0 ? o : s.opened,
    ...a,
    transition: "fade",
    children: (c) => /* @__PURE__ */ i.jsx(rb, {
      fixed: !0,
      style: [n, c],
      zIndex: s.zIndex,
      unstyled: s.unstyled,
      onClick: (l) => {
        e?.(l), s.closeOnClickOutside && s.onClose();
      },
      ...r
    })
  });
}
dh.displayName = "@mantine/core/ModalBaseOverlay";
function Mw() {
  const e = Xn();
  return m.useEffect(() => (e.setTitleMounted(!0), () => e.setTitleMounted(!1)), []), e.getTitleId();
}
function uh({ className: e, ...t }) {
  const n = Mw(), o = Xn();
  return /* @__PURE__ */ i.jsx(ae, {
    component: "h2",
    className: qn({ [Sr.title]: !o.unstyled }, e),
    id: n,
    ...t
  });
}
uh.displayName = "@mantine/core/ModalBaseTitle";
function Aw({ children: e }) {
  return /* @__PURE__ */ i.jsx(i.Fragment, { children: e });
}
const Lw = {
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
var fh = { root: "m_8bffd616" };
const Mo = Tp((e) => {
  const t = ie("Flex", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, gap: l, rowGap: d, columnGap: f, align: p, justify: h, wrap: v, direction: g, attributes: b, ...x } = t, w = Fe({
    name: "Flex",
    classes: fh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: c
  }), C = Uo(), j = Rp(), k = rx({
    styleProps: {
      gap: l,
      rowGap: d,
      columnGap: f,
      align: p,
      justify: h,
      wrap: v,
      direction: g
    },
    theme: C,
    data: Lw
  }), R = sx(), $ = R && k.hasResponsiveStyles ? ax(k.styles, k.media) : j;
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [k.hasResponsiveStyles && /* @__PURE__ */ i.jsx(Hl, {
    selector: `.${$}`,
    styles: k.styles,
    media: k.media,
    deduplicate: R
  }), /* @__PURE__ */ i.jsx(ae, {
    ...w("root", {
      className: $,
      style: ql(k.inlineStyles)
    }),
    ...x
  })] });
});
Mo.classes = fh;
Mo.displayName = "@mantine/core/Flex";
function $w(e, t) {
  if (!t || !e) return !1;
  let n = t.parentNode;
  for (; n != null; ) {
    if (n === e) return !0;
    n = n.parentNode;
  }
  return !1;
}
function Dw({ target: e, parent: t, ref: n, displayAfterTransitionEnd: o, onTransitionStart: r, onTransitionEnd: s }) {
  const a = m.useRef(-1), c = m.useRef(e), [l, d] = m.useState(!1), [f, p] = m.useState(typeof o == "boolean" ? o : !1), h = () => {
    if (!e || !t || !n.current) return;
    const x = e.getBoundingClientRect(), w = t.getBoundingClientRect(), C = t.offsetWidth === 0 ? 1 : w.width / t.offsetWidth, j = t.offsetHeight === 0 ? 1 : w.height / t.offsetHeight, k = window.getComputedStyle(e), R = window.getComputedStyle(t), $ = ao(k.borderTopWidth) + ao(R.borderTopWidth), z = ao(k.borderLeftWidth) + ao(R.borderLeftWidth), E = {
      top: (x.top - w.top) / j - $,
      left: (x.left - w.left) / C - z,
      width: x.width / C,
      height: x.height / j
    };
    n.current.style.transform = `translateY(${E.top}px) translateX(${E.left}px)`, n.current.style.width = `${E.width}px`, n.current.style.height = `${E.height}px`;
  }, v = () => {
    window.clearTimeout(a.current), n.current && (n.current.style.transitionDuration = "0ms"), h(), a.current = window.setTimeout(() => {
      n.current && (n.current.style.transitionDuration = "");
    }, 30);
  }, g = m.useRef(null), b = m.useRef(null);
  return m.useEffect(() => {
    if (l && c.current !== e && r && r(), c.current = e, h(), e)
      return g.current = new ResizeObserver(v), g.current.observe(e), t && (b.current = new ResizeObserver(v), b.current.observe(t)), () => {
        g.current?.disconnect(), b.current?.disconnect();
      };
  }, [t, e]), m.useEffect(() => {
    if (t) {
      const x = (w) => {
        $w(w.target, t) && (v(), p(!1));
      };
      return t.addEventListener("transitionend", x), () => {
        t.removeEventListener("transitionend", x);
      };
    }
  }, [t]), m.useEffect(() => {
    if (n.current && s) {
      const x = (w) => {
        w.propertyName === "transform" && s();
      };
      return n.current.addEventListener("transitionend", x), () => {
        n.current?.removeEventListener("transitionend", x);
      };
    }
  }, [s]), wx(() => {
    $p() !== "test" && d(!0);
  }, 20, { autoInvoke: !0 }), Cx((x) => {
    x.forEach((w) => {
      w.type === "attributes" && w.attributeName === "dir" && v();
    });
  }, {
    attributes: !0,
    attributeFilter: ["dir"]
  }, () => document.documentElement), {
    initialized: l,
    hidden: f
  };
}
var ph = { root: "m_96b553a6" };
const hh = We((e, { transitionDuration: t }, { shouldReduceMotion: n }) => ({ root: { "--transition-duration": e.respectReducedMotion && n ? "0ms" : typeof t == "number" ? `${t}ms` : t || "150ms" } })), Ri = ye((e) => {
  const t = ie("FloatingIndicator", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, target: l, parent: d, transitionDuration: f, mod: p, displayAfterTransitionEnd: h, onTransitionStart: v, onTransitionEnd: g, attributes: b, ref: x, ...w } = t, C = Vl(), j = Fe({
    name: "FloatingIndicator",
    classes: ph,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: c,
    varsResolver: hh,
    stylesCtx: { shouldReduceMotion: C }
  }), k = m.useRef(null), { initialized: R, hidden: $ } = Dw({
    target: l,
    parent: d,
    ref: k,
    displayAfterTransitionEnd: h,
    onTransitionStart: v,
    onTransitionEnd: g
  }), z = rt(x, k);
  return !l || !d ? null : /* @__PURE__ */ i.jsx(ae, {
    ref: z,
    mod: [{
      initialized: R,
      hidden: $
    }, p],
    ...j("root"),
    ...w
  });
});
Ri.displayName = "@mantine/core/FloatingIndicator";
Ri.classes = ph;
Ri.varsResolver = hh;
const [zw, Yl] = Gn("Accordion component was not found in the tree"), [Ow, mh] = Gn("Accordion.Item component was not found in the tree");
var Os = {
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
const Xl = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, chevron: a, icon: c, onClick: l, onKeyDown: d, children: f, disabled: p, mod: h, ...v } = ie("AccordionControl", null, e), { value: g } = mh(), b = Yl(), x = b.isItemActive(g), w = typeof b.order == "number", C = `h${b.order}`, j = /* @__PURE__ */ i.jsxs(wn, {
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
        disabled: p
      },
      h
    ],
    onClick: (k) => {
      l?.(k), b.onChange(g);
    },
    type: "button",
    disabled: p,
    "aria-expanded": x,
    "aria-controls": b.getRegionId(g),
    id: b.getControlId(g),
    onKeyDown: Yf({
      siblingSelector: "[data-accordion-control]",
      parentSelector: "[data-accordion]",
      activateOnFocus: !1,
      loop: b.loop,
      orientation: "vertical",
      onKeyDown: d
    }),
    ...v,
    children: [
      /* @__PURE__ */ i.jsx(ae, {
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
      /* @__PURE__ */ i.jsx("span", {
        ...b.getStyles("label", {
          classNames: t,
          styles: r
        }),
        children: f
      }),
      c && /* @__PURE__ */ i.jsx(ae, {
        component: "span",
        mod: { "chevron-position": b.chevronPosition },
        ...b.getStyles("icon", {
          classNames: t,
          styles: r
        }),
        children: c
      })
    ]
  });
  return w ? /* @__PURE__ */ i.jsx(C, {
    ...b.getStyles("itemTitle", {
      classNames: t,
      styles: r
    }),
    children: j
  }) : j;
});
Xl.displayName = "@mantine/core/AccordionControl";
Xl.classes = Os;
const Jl = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, value: a, mod: c, ...l } = ie("AccordionItem", null, e), d = Yl();
  return /* @__PURE__ */ i.jsx(Ow, {
    value: { value: a },
    children: /* @__PURE__ */ i.jsx(ae, {
      mod: [{ active: d.isItemActive(a) }, c],
      ...d.getStyles("item", {
        className: n,
        classNames: t,
        styles: r,
        style: o,
        variant: d.variant
      }),
      ...l
    })
  });
});
Jl.displayName = "@mantine/core/AccordionItem";
Jl.classes = Os;
const Zl = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, keepMounted: c, keepMountedMode: l, ...d } = ie("AccordionPanel", null, e), { value: f } = mh(), p = Yl();
  return /* @__PURE__ */ i.jsx(zp, {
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
    keepMounted: c ?? p.keepMounted,
    keepMountedMode: l ?? p.keepMountedMode,
    ...d,
    children: /* @__PURE__ */ i.jsx("div", {
      ...p.getStyles("content", {
        classNames: t,
        styles: r
      }),
      children: a
    })
  });
});
Zl.displayName = "@mantine/core/AccordionPanel";
Zl.classes = Os;
const Fw = {
  multiple: !1,
  loop: !0,
  disableChevronRotation: !1,
  disableCollapse: !1,
  chevronPosition: "right",
  variant: "default",
  chevronSize: "auto",
  chevronIconSize: 16,
  keepMountedMode: "activity"
}, gh = We((e, { transitionDuration: t, chevronSize: n, radius: o }) => ({ root: {
  "--accordion-transition-duration": t === void 0 ? void 0 : `${t}ms`,
  "--accordion-chevron-size": n === void 0 ? void 0 : Ze(n),
  "--accordion-radius": o === void 0 ? void 0 : Mt(o)
} })), Le = wo((e) => {
  const t = ie("Accordion", Fw, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, children: l, multiple: d, value: f, defaultValue: p, onChange: h, id: v, loop: g, transitionDuration: b, disableChevronRotation: x, disableCollapse: w, chevronPosition: C, chevronSize: j, order: k, chevron: R, variant: $, radius: z, chevronIconSize: E, attributes: A, keepMounted: P, keepMountedMode: _, ...O } = t, B = en(v), [D, V] = yt({
    value: f,
    defaultValue: p,
    finalValue: d ? [] : null,
    onChange: h
  }), I = (T) => Array.isArray(D) ? D.includes(T) : T === D, N = (T) => {
    if (!Array.isArray(D) && w && T === D) return;
    const F = Array.isArray(D) ? D.includes(T) ? D.filter((H) => H !== T) : [...D, T] : T === D ? null : T;
    V(F);
  }, M = Fe({
    name: "Accordion",
    classes: Os,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: A,
    vars: c,
    varsResolver: gh
  });
  return /* @__PURE__ */ i.jsx(zw, {
    value: {
      isItemActive: I,
      onChange: N,
      getControlId: Ka(`${B}-control`, "Accordion.Item component was rendered with invalid value or without value"),
      getRegionId: Ka(`${B}-panel`, "Accordion.Item component was rendered with invalid value or without value"),
      chevron: R === null ? null : R || /* @__PURE__ */ i.jsx(Xf, { size: E }),
      transitionDuration: b,
      disableChevronRotation: x,
      chevronPosition: C,
      order: k,
      loop: g,
      getStyles: M,
      variant: $,
      unstyled: a,
      keepMounted: P,
      keepMountedMode: _
    },
    children: /* @__PURE__ */ i.jsx(ae, {
      ...M("root"),
      id: B,
      ...O,
      variant: $,
      "data-accordion": !0,
      children: l
    })
  });
});
Le.classes = Os;
Le.varsResolver = gh;
Le.displayName = "@mantine/core/Accordion";
Le.Item = Jl;
Le.Panel = Zl;
Le.Control = Xl;
Le.Chevron = Xf;
var vh = {
  root: "m_66836ed3",
  wrapper: "m_a5d60502",
  body: "m_667c2793",
  title: "m_6a03f287",
  label: "m_698f4f23",
  icon: "m_667f2a6a",
  message: "m_7fa78076",
  closeButton: "m_87f54839"
};
const bh = We((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
  const s = e.variantColorResolver({
    color: n || e.primaryColor,
    theme: e,
    variant: o || "light",
    autoContrast: r
  });
  return { root: {
    "--alert-radius": t === void 0 ? void 0 : Mt(t),
    "--alert-bg": n || o ? s.background : void 0,
    "--alert-color": s.color,
    "--alert-bd": n || o ? s.border : void 0
  } };
}), Fs = ye((e) => {
  const t = ie("Alert", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, radius: l, color: d, title: f, children: p, id: h, icon: v, withCloseButton: g, onClose: b, closeButtonLabel: x, variant: w, autoContrast: C, role: j, attributes: k, ...R } = t, $ = Fe({
    name: "Alert",
    classes: vh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    vars: c,
    varsResolver: bh
  }), z = en(h), E = f && `${z}-title` || void 0, A = `${z}-body`;
  return /* @__PURE__ */ i.jsx(ae, {
    id: z,
    ...$("root", { variant: w }),
    variant: w,
    ...R,
    role: j || "alert",
    "aria-describedby": p ? A : void 0,
    "aria-labelledby": f ? E : void 0,
    children: /* @__PURE__ */ i.jsxs("div", {
      ...$("wrapper"),
      children: [
        v && /* @__PURE__ */ i.jsx("div", {
          ...$("icon"),
          children: v
        }),
        /* @__PURE__ */ i.jsxs("div", {
          ...$("body"),
          children: [f && /* @__PURE__ */ i.jsx("div", {
            ...$("title"),
            "data-with-close-button": g || void 0,
            children: /* @__PURE__ */ i.jsx("span", {
              id: E,
              ...$("label"),
              children: f
            })
          }), p && /* @__PURE__ */ i.jsx("div", {
            id: A,
            ...$("message"),
            "data-variant": w,
            children: p
          })]
        }),
        g && /* @__PURE__ */ i.jsx(Si, {
          ...$("closeButton"),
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
Fs.classes = vh;
Fs.varsResolver = bh;
Fs.displayName = "@mantine/core/Alert";
function yh(e) {
  return typeof e == "string" ? {
    value: e,
    label: e
  } : typeof e == "object" && "value" in e && !("label" in e) ? {
    value: e.value,
    label: `${e.value}`,
    disabled: e.disabled
  } : typeof e == "object" && "group" in e ? {
    group: e.group,
    items: e.items.map((t) => yh(t))
  } : typeof e == "number" || typeof e == "bigint" || typeof e == "boolean" ? {
    value: e,
    label: `${e}`
  } : e;
}
function xh(e) {
  return e ? e.map((t) => yh(t)) : [];
}
function wh(e) {
  return e.reduce((t, n) => "group" in n ? {
    ...t,
    ...wh(n.items)
  } : (t[`${n.value}`] = n, t), {});
}
var jt = {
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
const _w = { error: null }, jh = We((e, { size: t, color: n }) => ({ chevron: {
  "--combobox-chevron-size": Qe(t, "combobox-chevron-size"),
  "--combobox-chevron-color": n ? mt(n, e) : void 0
} })), _s = ye((e) => {
  const t = ie("ComboboxChevron", _w, e), { size: n, error: o, style: r, className: s, classNames: a, styles: c, unstyled: l, vars: d, attributes: f, mod: p, ...h } = t, v = Fe({
    name: "ComboboxChevron",
    classes: jt,
    props: t,
    style: r,
    className: s,
    classNames: a,
    styles: c,
    unstyled: l,
    vars: d,
    varsResolver: jh,
    attributes: f,
    rootSelector: "chevron"
  });
  return /* @__PURE__ */ i.jsx(ae, {
    component: "svg",
    ...h,
    ...v("chevron"),
    size: n,
    viewBox: "0 0 15 15",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    mod: [
      "combobox-chevron",
      { error: o },
      p
    ],
    children: /* @__PURE__ */ i.jsx("path", {
      d: "M4.93179 5.43179C4.75605 5.60753 4.75605 5.89245 4.93179 6.06819C5.10753 6.24392 5.39245 6.24392 5.56819 6.06819L7.49999 4.13638L9.43179 6.06819C9.60753 6.24392 9.89245 6.24392 10.0682 6.06819C10.2439 5.89245 10.2439 5.60753 10.0682 5.43179L7.81819 3.18179C7.73379 3.0974 7.61933 3.04999 7.49999 3.04999C7.38064 3.04999 7.26618 3.0974 7.18179 3.18179L4.93179 5.43179ZM10.0682 9.56819C10.2439 9.39245 10.2439 9.10753 10.0682 8.93179C9.89245 8.75606 9.60753 8.75606 9.43179 8.93179L7.49999 10.8636L5.56819 8.93179C5.39245 8.75606 5.10753 8.75606 4.93179 8.93179C4.75605 9.10753 4.75605 9.39245 4.93179 9.56819L7.18179 11.8182C7.35753 11.9939 7.64245 11.9939 7.81819 11.8182L10.0682 9.56819Z",
      fill: "currentColor",
      fillRule: "evenodd",
      clipRule: "evenodd"
    })
  });
});
_s.classes = jt;
_s.varsResolver = jh;
_s.displayName = "@mantine/core/ComboboxChevron";
const [Bw, Wt] = Gn("Combobox component was not found in tree");
function Sh({ onMouseDown: e, onClick: t, onClear: n, ...o }) {
  return /* @__PURE__ */ i.jsx(Zt.ClearButton, {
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
Sh.displayName = "@mantine/core/ComboboxClearButton";
const Ql = ye((e) => {
  const { classNames: t, styles: n, className: o, style: r, hidden: s, ...a } = ie("ComboboxDropdown", null, e), c = Wt();
  return /* @__PURE__ */ i.jsx(Bt.Dropdown, {
    ...a,
    role: "presentation",
    "data-hidden": s || void 0,
    "data-floating-height": c.floatingHeight || void 0,
    ...c.getStyles("dropdown", {
      className: o,
      style: r,
      classNames: t,
      styles: n
    })
  });
});
Ql.classes = jt;
Ql.displayName = "@mantine/core/ComboboxDropdown";
const Vw = { refProp: "ref" }, kh = ye((e) => {
  const { children: t, refProp: n, ref: o } = ie("ComboboxDropdownTarget", Vw, e);
  if (Wt(), !sb(t)) throw new Error("Combobox.DropdownTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return /* @__PURE__ */ i.jsx(Bt.Target, {
    ref: o,
    refProp: n,
    children: t
  });
});
kh.displayName = "@mantine/core/ComboboxDropdownTarget";
const ed = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ComboboxEmpty", null, e), c = Wt();
  return /* @__PURE__ */ i.jsx(ae, {
    ...c.getStyles("empty", {
      className: n,
      classNames: t,
      styles: r,
      style: o
    }),
    ...a
  });
});
ed.classes = jt;
ed.displayName = "@mantine/core/ComboboxEmpty";
function td({ onKeyDown: e, onClick: t, withKeyboardNavigation: n, withAriaAttributes: o, withExpandedAttribute: r, targetType: s, autoComplete: a }) {
  const c = Wt(), [l, d] = m.useState(null), f = (v) => {
    if (e?.(v), !c.readOnly && n) {
      if (v.nativeEvent.isComposing) return;
      if (v.nativeEvent.code === "ArrowDown" && (v.preventDefault(), c.store.dropdownOpened ? d(c.store.selectNextOption()) : (c.store.openDropdown("keyboard"), d(c.store.selectActiveOption()), c.store.updateSelectedOptionIndex("selected", { scrollIntoView: !0 }))), v.nativeEvent.code === "ArrowUp" && (v.preventDefault(), c.store.dropdownOpened ? d(c.store.selectPreviousOption()) : (c.store.openDropdown("keyboard"), d(c.store.selectActiveOption()), c.store.updateSelectedOptionIndex("selected", { scrollIntoView: !0 }))), v.nativeEvent.code === "Enter" || v.nativeEvent.code === "NumpadEnter") {
        if (v.nativeEvent.keyCode === 229) return;
        const g = c.store.getSelectedOptionIndex();
        c.store.dropdownOpened && g !== -1 ? (v.preventDefault(), c.store.clickSelectedOption()) : s === "button" && (v.preventDefault(), c.store.openDropdown("keyboard"));
      }
      v.key === "Escape" && c.store.closeDropdown("keyboard"), v.nativeEvent.code === "Space" && s === "button" && (v.preventDefault(), c.store.toggleDropdown("keyboard"));
    }
  };
  return {
    ...o ? {
      ...r ? { role: "combobox" } : {},
      "aria-haspopup": "listbox",
      "aria-expanded": r ? !!(c.store.listId && c.store.dropdownOpened) : void 0,
      "aria-controls": c.store.dropdownOpened && c.store.listId ? c.store.listId : void 0,
      "aria-activedescendant": c.store.dropdownOpened && l || void 0,
      autoComplete: a,
      "data-expanded": c.store.dropdownOpened || void 0,
      "data-mantine-stop-propagation": c.store.dropdownOpened || void 0
    } : {},
    onKeyDown: f,
    onClick: (v) => {
      s === "button" && v.currentTarget.focus(), t?.(v);
    }
  };
}
const Hw = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, Ch = ye((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: c, ref: l, ...d } = ie("ComboboxEventsTarget", Hw, e), f = gi(t);
  if (!f) throw new Error("Combobox.EventsTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const p = Wt(), h = td({
    targetType: a,
    withAriaAttributes: r,
    withKeyboardNavigation: o,
    withExpandedAttribute: s,
    onKeyDown: f.props.onKeyDown,
    onClick: f.props.onClick,
    autoComplete: c
  });
  return m.cloneElement(f, {
    ...h,
    ...d,
    [n]: rt(l, p.store.targetRef, Ml(f))
  });
});
Ch.displayName = "@mantine/core/ComboboxEventsTarget";
const nd = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ComboboxFooter", null, e), c = Wt();
  return /* @__PURE__ */ i.jsx(ae, {
    ...c.getStyles("footer", {
      className: n,
      classNames: t,
      style: o,
      styles: r
    }),
    ...a,
    onMouseDown: (l) => {
      l.preventDefault();
    }
  });
});
nd.classes = jt;
nd.displayName = "@mantine/core/ComboboxFooter";
const od = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, label: c, id: l, ...d } = ie("ComboboxGroup", null, e), f = Wt(), p = en(l), h = c != null && c !== !1 && c !== "";
  return /* @__PURE__ */ i.jsxs(ae, {
    role: "group",
    "aria-labelledby": h ? p : void 0,
    ...f.getStyles("group", {
      className: n,
      classNames: t,
      style: o,
      styles: r
    }),
    ...d,
    children: [h && /* @__PURE__ */ i.jsx("div", {
      id: p,
      ...f.getStyles("groupLabel", {
        classNames: t,
        styles: r
      }),
      children: c
    }), a]
  });
});
od.classes = jt;
od.displayName = "@mantine/core/ComboboxGroup";
const rd = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ComboboxHeader", null, e), c = Wt();
  return /* @__PURE__ */ i.jsx(ae, {
    ...c.getStyles("header", {
      className: n,
      classNames: t,
      style: o,
      styles: r
    }),
    ...a,
    onMouseDown: (l) => {
      l.preventDefault();
    }
  });
});
rd.classes = jt;
rd.displayName = "@mantine/core/ComboboxHeader";
function Eh({ value: e, valuesDivider: t = ",", ...n }) {
  return /* @__PURE__ */ i.jsx("input", {
    type: "hidden",
    value: Array.isArray(e) ? e.join(t) : e ? `${e}` : "",
    ...n
  });
}
Eh.displayName = "@mantine/core/ComboboxHiddenInput";
const sd = ye((e) => {
  const t = ie("ComboboxOption", null, e), { classNames: n, className: o, style: r, styles: s, vars: a, onClick: c, id: l, active: d, onMouseDown: f, onMouseOver: p, disabled: h, selected: v, mod: g, ...b } = t, x = Wt(), w = m.useId(), C = l || w;
  return /* @__PURE__ */ i.jsx(ae, {
    ...x.getStyles("option", {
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
        "combobox-selected": v
      },
      g
    ],
    role: "option",
    onClick: (j) => {
      h ? j.preventDefault() : (x.onOptionSubmit?.(t.value, t), c?.(j));
    },
    onMouseDown: (j) => {
      j.preventDefault(), f?.(j);
    },
    onMouseOver: (j) => {
      x.resetSelectionOnOptionHover && x.store.resetSelectedOption(), p?.(j);
    }
  });
});
sd.classes = jt;
sd.displayName = "@mantine/core/ComboboxOption";
const ad = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, id: s, onMouseDown: a, labelledBy: c, ...l } = ie("ComboboxOptions", null, e), d = Wt(), f = en(s);
  return m.useEffect(() => {
    d.store.setListId(f);
  }, [f]), /* @__PURE__ */ i.jsx(ae, {
    ...d.getStyles("options", {
      className: n,
      style: o,
      classNames: t,
      styles: r
    }),
    ...l,
    id: f,
    role: "listbox",
    "aria-labelledby": c,
    onMouseDown: (p) => {
      p.preventDefault(), a?.(p);
    }
  });
});
ad.classes = jt;
ad.displayName = "@mantine/core/ComboboxOptions";
const qw = {
  withAriaAttributes: !0,
  withKeyboardNavigation: !0
}, id = ye((e) => {
  const { classNames: t, styles: n, unstyled: o, vars: r, withAriaAttributes: s, onKeyDown: a, onClick: c, withKeyboardNavigation: l, size: d, ref: f, ...p } = ie("ComboboxSearch", qw, e), h = Wt(), v = h.getStyles("search"), g = td({
    targetType: "input",
    withAriaAttributes: s,
    withKeyboardNavigation: l,
    withExpandedAttribute: !1,
    onKeyDown: a,
    onClick: c,
    autoComplete: "off"
  });
  return /* @__PURE__ */ i.jsx(Zt, {
    ref: rt(f, h.store.searchRef),
    classNames: [{ input: v.className }, t],
    styles: [{ input: v.style }, n],
    size: d || h.size,
    ...g,
    ...p,
    __staticSelector: "Combobox"
  });
});
id.classes = jt;
id.displayName = "@mantine/core/ComboboxSearch";
const Uw = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, Nh = ye((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: c, ref: l, ...d } = ie("ComboboxTarget", Uw, e), f = gi(t);
  if (!f) throw new Error("Combobox.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const p = Wt(), h = td({
    targetType: a,
    withAriaAttributes: r,
    withKeyboardNavigation: o,
    withExpandedAttribute: s,
    onKeyDown: f.props.onKeyDown,
    onClick: f.props.onClick,
    autoComplete: c
  }), v = m.cloneElement(f, {
    ...h,
    ...d
  });
  return /* @__PURE__ */ i.jsx(Bt.Target, {
    refProp: n,
    ref: rt(l, p.store.targetRef),
    children: v
  });
});
Nh.displayName = "@mantine/core/ComboboxTarget";
function Ww(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function Kw(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function Gw(e) {
  for (let t = 0; t < e.length; t += 1) if (!e[t].hasAttribute("data-combobox-disabled")) return t;
  return -1;
}
function cd({ defaultOpened: e, opened: t, onOpenedChange: n, onDropdownClose: o, onDropdownOpen: r, loop: s = !0, scrollBehavior: a = "instant" } = {}) {
  const [c, l] = yt({
    value: t,
    defaultValue: e,
    finalValue: !1,
    onChange: n
  }), d = m.useRef(null), f = m.useRef(-1), p = m.useRef(null), h = m.useRef(null), v = m.useRef(-1), g = m.useRef(-1), b = m.useRef(-1), x = m.useCallback((I = "unknown") => {
    c || (l(!0), r?.(I));
  }, [
    l,
    r,
    c
  ]), w = m.useCallback((I = "unknown") => {
    c && (l(!1), o?.(I));
  }, [
    l,
    o,
    c
  ]), C = m.useCallback((I = "unknown") => {
    c ? w(I) : x(I);
  }, [
    w,
    x,
    c
  ]), j = m.useCallback(() => {
    const I = bn(h.current);
    Sa(`#${d.current} [data-combobox-selected]`, I)?.removeAttribute("data-combobox-selected");
  }, []), k = m.useCallback((I) => {
    const N = bn(h.current), M = Sa(`#${d.current}`, N), T = M ? Tn("[data-combobox-option]", M) : null;
    if (!T) return null;
    const F = I >= T.length ? 0 : I < 0 ? T.length - 1 : I;
    return f.current = F, T?.[F] && !T[F].hasAttribute("data-combobox-disabled") ? (j(), T[F].setAttribute("data-combobox-selected", "true"), T[F].scrollIntoView({
      block: "nearest",
      behavior: a
    }), T[F].id) : null;
  }, [a, j]), R = m.useCallback(() => {
    const I = bn(h.current), N = Sa(`#${d.current} [data-combobox-active]`, I);
    if (N) {
      const M = Tn(`#${d.current} [data-combobox-option]`, I).findIndex((T) => T === N);
      return k(M);
    }
    return k(0);
  }, [k]), $ = m.useCallback(() => {
    const I = bn(h.current), N = Tn(`#${d.current} [data-combobox-option]`, I);
    return k(Kw(f.current, N, s));
  }, [k, s]), z = m.useCallback(() => {
    const I = bn(h.current), N = Tn(`#${d.current} [data-combobox-option]`, I);
    return k(Ww(f.current, N, s));
  }, [k, s]), E = m.useCallback(() => {
    const I = bn(h.current), N = Tn(`#${d.current} [data-combobox-option]`, I);
    return k(Gw(N));
  }, [k]), A = m.useCallback((I = "selected", N) => {
    if (typeof I == "number") {
      f.current = I;
      const M = bn(h.current), T = Tn(`#${d.current} [data-combobox-option]`, M);
      N?.scrollIntoView && T[I]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
      return;
    }
    b.current = window.setTimeout(() => {
      const M = bn(h.current), T = Tn(`#${d.current} [data-combobox-option]`, M), F = T.findIndex((H) => H.hasAttribute(`data-combobox-${I}`));
      f.current = F, N?.scrollIntoView && T[F]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
    }, 0);
  }, []), P = m.useCallback(() => {
    f.current = -1, j();
  }, [j]), _ = m.useCallback(() => {
    const I = bn(h.current);
    Tn(`#${d.current} [data-combobox-option]`, I)?.[f.current]?.click();
  }, []), O = m.useCallback((I) => {
    d.current = I;
  }, []), B = m.useCallback(() => {
    v.current = window.setTimeout(() => p.current?.focus(), 0);
  }, []), D = m.useCallback(() => {
    g.current = window.setTimeout(() => h.current?.focus(), 0);
  }, []), V = m.useCallback(() => f.current, []);
  return m.useEffect(() => () => {
    window.clearTimeout(v.current), window.clearTimeout(g.current), window.clearTimeout(b.current);
  }, []), {
    dropdownOpened: c,
    openDropdown: x,
    closeDropdown: w,
    toggleDropdown: C,
    selectedOptionIndex: f.current,
    getSelectedOptionIndex: V,
    selectOption: k,
    selectFirstOption: E,
    selectActiveOption: R,
    selectNextOption: $,
    selectPreviousOption: z,
    resetSelectedOption: P,
    updateSelectedOptionIndex: A,
    listId: d.current,
    setListId: O,
    clickSelectedOption: _,
    searchRef: p,
    focusSearchInput: B,
    targetRef: h,
    focusTarget: D
  };
}
const Yw = {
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
}, Ph = We((e, { size: t, dropdownPadding: n }) => ({
  options: {
    "--combobox-option-fz": Wa(t),
    "--combobox-option-padding": Qe(t, "combobox-option-padding")
  },
  dropdown: {
    "--combobox-padding": n === void 0 ? void 0 : Ze(n),
    "--combobox-option-fz": Wa(t),
    "--combobox-option-padding": Qe(t, "combobox-option-padding")
  }
})), Ie = (e) => {
  const t = ie("Combobox", Yw, e), { classNames: n, styles: o, unstyled: r, children: s, store: a, vars: c, onOptionSubmit: l, onClose: d, size: f, dropdownPadding: p, resetSelectionOnOptionHover: h, __staticSelector: v, readOnly: g, attributes: b, floatingHeight: x, middlewares: w, ...C } = t, j = x === "viewport" ? {
    ...w,
    flip: !1,
    size: {
      ...typeof w?.size == "object" ? w.size : {},
      padding: typeof w?.size == "object" && w.size.padding !== void 0 ? w.size.padding : 10,
      apply: ({ availableHeight: E, availableWidth: A, elements: P, ..._ }) => {
        P.floating.style.setProperty("--combobox-floating-max-height", `${E}px`);
        const O = w?.size;
        typeof O == "object" && O.apply ? O.apply({
          availableHeight: E,
          availableWidth: A,
          elements: P,
          ..._
        }) : O && Object.assign(P.floating.style, {
          maxWidth: `${A}px`,
          maxHeight: `${E}px`
        });
      }
    }
  } : w, k = cd(), R = a || k, $ = Fe({
    name: v || "Combobox",
    classes: jt,
    props: t,
    classNames: n,
    styles: o,
    unstyled: r,
    attributes: b,
    vars: c,
    varsResolver: Ph
  }), z = () => {
    d?.(), R.closeDropdown();
  };
  return /* @__PURE__ */ i.jsx(Bw, {
    value: {
      getStyles: $,
      store: R,
      onOptionSubmit: l,
      size: f,
      resetSelectionOnOptionHover: h,
      readOnly: g,
      floatingHeight: x
    },
    children: /* @__PURE__ */ i.jsx(Bt, {
      opened: R.dropdownOpened,
      ...C,
      middlewares: j,
      onChange: (E) => !E && z(),
      withRoles: !1,
      unstyled: r,
      children: s
    })
  });
}, Xw = (e) => e;
Ie.extend = Xw;
Ie.classes = jt;
Ie.varsResolver = Ph;
Ie.displayName = "@mantine/core/Combobox";
Ie.Target = Nh;
Ie.Dropdown = Ql;
Ie.Options = ad;
Ie.Option = sd;
Ie.Search = id;
Ie.Empty = ed;
Ie.Chevron = _s;
Ie.Footer = nd;
Ie.Header = rd;
Ie.EventsTarget = Ch;
Ie.DropdownTarget = kh;
Ie.Group = od;
Ie.ClearButton = Sh;
Ie.HiddenInput = Eh;
function Th({ children: e, role: t }) {
  const n = m.use(ix);
  return n ? /* @__PURE__ */ i.jsx("div", {
    role: t,
    "aria-labelledby": n.labelId,
    "aria-describedby": n.describedBy,
    children: e
  }) : /* @__PURE__ */ i.jsx(i.Fragment, { children: e });
}
const ld = m.createContext(null), Jw = { hiddenInputValuesSeparator: "," }, dd = wo(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, readOnly: c, name: l, hiddenInputValuesSeparator: d, hiddenInputProps: f, maxSelectedValues: p, disabled: h, ...v } = ie("CheckboxGroup", Jw, e), [g, b] = yt({
    value: t,
    defaultValue: n,
    finalValue: [],
    onChange: o
  }), x = (j) => {
    const k = typeof j == "string" ? j : j.currentTarget.value;
    if (c) return;
    const R = g.includes(k);
    !R && p && g.length >= p || b(R ? g.filter(($) => $ !== k) : [...g, k]);
  }, w = (j) => {
    if (h) return !0;
    if (!p) return !1;
    const k = g.includes(j), R = g.length >= p;
    return !k && R;
  }, C = g.join(d);
  return /* @__PURE__ */ i.jsx(ld, {
    value: {
      value: g,
      onChange: x,
      size: r,
      isDisabled: w
    },
    children: /* @__PURE__ */ i.jsxs(Zt.Wrapper, {
      size: r,
      ...s,
      ...v,
      labelElement: "div",
      __staticSelector: "CheckboxGroup",
      children: [/* @__PURE__ */ i.jsx(Th, {
        role: "group",
        children: a
      }), /* @__PURE__ */ i.jsx("input", {
        type: "hidden",
        name: l,
        value: C,
        ...f
      })]
    })
  });
}));
dd.classes = Zt.Wrapper.classes;
dd.displayName = "@mantine/core/CheckboxGroup";
var Rh = { card: "m_26775b0a" };
const Ih = m.createContext(null), Zw = { withBorder: !0 }, Mh = We((e, { radius: t }) => ({ card: { "--card-radius": Mt(t) } })), Ii = ye((e) => {
  const t = ie("CheckboxCard", Zw, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, checked: l, mod: d, withBorder: f, value: p, onClick: h, defaultChecked: v, onChange: g, indeterminate: b, attributes: x, ...w } = t, C = Fe({
    name: "CheckboxCard",
    classes: Rh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: x,
    vars: c,
    varsResolver: Mh,
    rootSelector: "card"
  }), j = m.use(ld), k = typeof l == "boolean" ? l : j ? j.value.includes(p || "") : void 0, [R, $] = yt({
    value: k,
    defaultValue: v,
    finalValue: !1,
    onChange: g
  });
  return /* @__PURE__ */ i.jsx(Ih, {
    value: {
      checked: R,
      indeterminate: b
    },
    children: /* @__PURE__ */ i.jsx(wn, {
      mod: [{
        "with-border": f,
        checked: R,
        indeterminate: b
      }, d],
      ...C("card"),
      ...w,
      role: "checkbox",
      "aria-checked": b ? "mixed" : R,
      onClick: (z) => {
        h?.(z), j?.onChange(p || ""), $(!R);
      }
    })
  });
});
Ii.displayName = "@mantine/core/CheckboxCard";
Ii.classes = Rh;
Ii.varsResolver = Mh;
var Ah = {
  indicator: "m_5e5256ee",
  icon: "m_1b1c543a",
  "indicator--outline": "m_76e20374"
};
const Qw = {
  icon: Jf,
  variant: "filled",
  radius: "sm"
}, Lh = We((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const c = ki({
    color: n || e.primaryColor,
    theme: e
  }), l = c.isThemeColor && c.shade === void 0 ? `var(--mantine-color-${c.color}-outline)` : c.color;
  return { indicator: {
    "--checkbox-size": Qe(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : Mt(t),
    "--checkbox-color": s === "outline" ? l : mt(n, e),
    "--checkbox-icon-color": r ? mt(r, e) : zs(a, e) ? Vr({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), Mi = ye((e) => {
  const t = ie("CheckboxIndicator", Qw, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, icon: l, indeterminate: d, radius: f, color: p, iconColor: h, autoContrast: v, checked: g, mod: b, variant: x, disabled: w, attributes: C, ...j } = t, k = Fe({
    name: "CheckboxIndicator",
    classes: Ah,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: C,
    vars: c,
    varsResolver: Lh,
    rootSelector: "indicator"
  }), R = m.use(Ih), $ = typeof d == "boolean" ? d : R?.indeterminate, z = typeof g == "boolean" || typeof d == "boolean" ? g || d : R?.checked || R?.indeterminate || !1;
  return /* @__PURE__ */ i.jsx(ae, {
    ...k("indicator", { variant: x }),
    variant: x,
    mod: [{
      checked: z,
      disabled: w
    }, b],
    ...j,
    children: /* @__PURE__ */ i.jsx(l, {
      indeterminate: $,
      ...k("icon")
    })
  });
});
Mi.displayName = "@mantine/core/CheckboxIndicator";
Mi.classes = Ah;
Mi.varsResolver = Lh;
var $h = {
  root: "m_5f75b09e",
  body: "m_5f6e695e",
  labelWrapper: "m_d3ea56bb",
  label: "m_8ee546b8",
  description: "m_328f68c0",
  error: "m_8e8a99cc"
};
const e0 = $h;
function ud({ __staticSelector: e, __stylesApiProps: t, className: n, classNames: o, styles: r, unstyled: s, children: a, label: c, description: l, id: d, disabled: f, error: p, size: h, labelPosition: v = "left", bodyElement: g = "div", labelElement: b = "label", variant: x, style: w, vars: C, mod: j, attributes: k, ...R }) {
  const $ = Fe({
    name: e,
    props: t,
    className: n,
    style: w,
    classes: $h,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: k
  }), z = l ? `${d}-description` : void 0, E = p && typeof p != "boolean" ? `${d}-error` : void 0;
  return /* @__PURE__ */ i.jsx(ae, {
    ...$("root"),
    __vars: {
      "--label-fz": Wa(h),
      "--label-lh": Qe(h, "label-lh")
    },
    mod: [{ "label-position": v }, j],
    variant: x,
    size: h,
    ...R,
    children: /* @__PURE__ */ i.jsxs(ae, {
      component: g,
      htmlFor: g === "label" ? d : void 0,
      ...$("body"),
      children: [a, /* @__PURE__ */ i.jsxs("div", {
        ...$("labelWrapper"),
        "data-disabled": f || void 0,
        children: [
          c && /* @__PURE__ */ i.jsx(ae, {
            component: b,
            htmlFor: b === "label" ? d : void 0,
            ...$("label"),
            "data-disabled": f || void 0,
            children: c
          }),
          l && /* @__PURE__ */ i.jsx(Zt.Description, {
            id: z,
            size: h,
            __inheritStyles: !1,
            ...$("description"),
            children: l
          }),
          p && typeof p != "boolean" && /* @__PURE__ */ i.jsx(Zt.Error, {
            id: E,
            size: h,
            __inheritStyles: !1,
            ...$("error"),
            children: p
          })
        ]
      })]
    })
  });
}
ud.displayName = "@mantine/core/InlineInput";
var Dh = {
  root: "m_bf2d988c",
  inner: "m_26062bec",
  input: "m_26063560",
  icon: "m_bf295423",
  "input--outline": "m_215c4542"
};
const t0 = {
  labelPosition: "right",
  icon: Jf,
  withErrorStyles: !0,
  variant: "filled",
  radius: "sm"
}, zh = We((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const c = ki({
    color: n || e.primaryColor,
    theme: e
  }), l = c.isThemeColor && c.shade === void 0 ? `var(--mantine-color-${c.color}-outline)` : c.color;
  return { root: {
    "--checkbox-size": Qe(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : Mt(t),
    "--checkbox-color": s === "outline" ? l : mt(n, e),
    "--checkbox-icon-color": r ? mt(r, e) : zs(a, e) ? Vr({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), mn = ye((e) => {
  const t = ie("Checkbox", t0, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, color: l, label: d, id: f, size: p, radius: h, wrapperProps: v, checked: g, labelPosition: b, description: x, error: w, disabled: C, variant: j, indeterminate: k, icon: R, rootRef: $, iconColor: z, onChange: E, autoContrast: A, mod: P, attributes: _, readOnly: O, onClick: B, withErrorStyles: D, ref: V, ...I } = t, N = m.useRef(null), M = m.use(ld), T = p || M?.size, F = Fe({
    name: "Checkbox",
    props: t,
    classes: Dh,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: _,
    vars: c,
    varsResolver: zh
  }), { styleProps: H, rest: L } = Ip(I), q = en(f), X = [
    x ? `${q}-description` : void 0,
    w && typeof w != "boolean" ? `${q}-error` : void 0,
    L["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, ne = {
    checked: M?.value.includes(L.value) ?? g,
    onChange: (fe) => {
      O || (M?.onChange(fe), E?.(fe));
    }
  }, se = M?.isDisabled?.(L.value) ?? !1, ue = C || se;
  return m.useEffect(() => {
    N.current && (N.current.indeterminate = k || !1, k ? N.current.setAttribute("data-indeterminate", "true") : N.current.removeAttribute("data-indeterminate"));
  }, [k]), /* @__PURE__ */ i.jsx(ud, {
    ...F("root"),
    __staticSelector: "Checkbox",
    __stylesApiProps: t,
    id: q,
    size: T,
    labelPosition: b,
    label: d,
    description: x,
    error: w,
    disabled: ue,
    classNames: n,
    styles: s,
    unstyled: a,
    "data-checked": ne.checked || g || void 0,
    variant: j,
    ref: $,
    mod: P,
    attributes: _,
    inert: L.inert,
    ...H,
    ...v,
    children: /* @__PURE__ */ i.jsxs(ae, {
      ...F("inner"),
      mod: { labelPosition: b },
      children: [/* @__PURE__ */ i.jsx(ae, {
        component: "input",
        id: q,
        ref: rt(N, V),
        mod: {
          error: !!w,
          "with-error-styles": D
        },
        ...F("input", {
          focusable: !0,
          variant: j
        }),
        ...L,
        ...ne,
        "aria-describedby": X,
        disabled: ue,
        inert: L.inert,
        type: "checkbox",
        onClick: (fe) => {
          O && ne.checked === void 0 && fe.preventDefault(), B?.(fe);
        }
      }), /* @__PURE__ */ i.jsx(R, {
        indeterminate: k,
        ...F("icon")
      })]
    })
  });
});
mn.classes = {
  ...Dh,
  ...e0
};
mn.varsResolver = zh;
mn.displayName = "@mantine/core/Checkbox";
mn.Group = dd;
mn.Indicator = Mi;
mn.Card = Ii;
function gs(e) {
  return "group" in e;
}
function Oh({ options: e, search: t, limit: n }) {
  const o = t.trim().toLowerCase(), r = [];
  for (let s = 0; s < e.length; s += 1) {
    const a = e[s];
    if (r.length === n) return r;
    gs(a) && r.push({
      group: a.group,
      items: Oh({
        options: a.items,
        search: t,
        limit: n - r.length
      })
    }), gs(a) || a.label.toLowerCase().includes(o) && r.push(a);
  }
  return r;
}
function n0(e) {
  if (e.length === 0) return !0;
  for (const t of e)
    if (!("group" in t) || t.items.length > 0) return !1;
  return !0;
}
function Fh(e, t = /* @__PURE__ */ new Set()) {
  if (Array.isArray(e))
    for (const n of e) if (gs(n)) Fh(n.items, t);
    else {
      if (typeof n.value > "u") throw new Error("[@mantine/core] Each option must have value property");
      if (t.has(n.value)) throw new Error(`[@mantine/core] Duplicate options are not supported. Option with value "${n.value}" was provided more than once`);
      t.add(n.value);
    }
}
function o0(e, t) {
  return Array.isArray(e) ? e.includes(t) : e === t;
}
function _h({ data: e, withCheckIcon: t, withAlignedLabels: n, value: o, checkIconPosition: r, unstyled: s, renderOption: a }) {
  if (!gs(e)) {
    const l = o0(o, e.value), d = t && (l ? /* @__PURE__ */ i.jsx(Zf, { className: jt.optionsDropdownCheckIcon }) : n ? /* @__PURE__ */ i.jsx("div", { className: jt.optionsDropdownCheckPlaceholder }) : null), f = /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
      r === "left" && d,
      /* @__PURE__ */ i.jsx("span", { children: e.label }),
      r === "right" && d
    ] });
    return /* @__PURE__ */ i.jsx(Ie.Option, {
      value: e.value,
      disabled: e.disabled,
      className: qn({ [jt.optionsDropdownOption]: !s }),
      "data-reverse": r === "right" || void 0,
      "data-checked": l || void 0,
      "aria-selected": l,
      active: l,
      children: typeof a == "function" ? a({
        option: e,
        checked: l
      }) : f
    });
  }
  const c = e.items.map((l) => /* @__PURE__ */ i.jsx(_h, {
    data: l,
    value: o,
    unstyled: s,
    withCheckIcon: t,
    withAlignedLabels: n,
    checkIconPosition: r,
    renderOption: a
  }, `${l.value}`));
  return /* @__PURE__ */ i.jsx(Ie.Group, {
    label: e.group,
    children: c
  });
}
function r0({ data: e, hidden: t, hiddenWhenEmpty: n, filter: o, search: r, limit: s, maxDropdownHeight: a, floatingHeight: c, withScrollArea: l = !0, filterOptions: d = !0, withCheckIcon: f = !1, withAlignedLabels: p = !1, value: h, checkIconPosition: v, nothingFoundMessage: g, unstyled: b, labelId: x, renderOption: w, scrollAreaProps: C, "aria-label": j }) {
  const k = Wt();
  Fh(e);
  const R = typeof r == "string" ? (o || Oh)({
    options: e,
    search: d ? r : "",
    limit: s ?? 1 / 0
  }) : e, $ = n0(R), z = R.map((E, A) => /* @__PURE__ */ i.jsx(_h, {
    data: E,
    withCheckIcon: f,
    withAlignedLabels: p,
    value: h,
    checkIconPosition: v,
    unstyled: b,
    renderOption: w
  }, gs(E) ? `group-${typeof E.group == "string" ? E.group : A}` : `${E.value}`));
  return /* @__PURE__ */ i.jsx(Ie.Dropdown, {
    hidden: t || n && $,
    "data-composed": !0,
    children: /* @__PURE__ */ i.jsxs(Ie.Options, {
      labelledBy: x,
      "aria-label": j,
      children: [l ? /* @__PURE__ */ i.jsx(kn.Autosize, {
        mah: (c ?? k.floatingHeight) === "viewport" ? "var(--combobox-floating-options-max-height)" : a ?? 220,
        type: "scroll",
        scrollbarSize: "var(--combobox-padding)",
        offsetScrollbars: "y",
        ...C,
        children: z
      }) : z, $ && g && /* @__PURE__ */ i.jsx(Ie.Empty, { children: g })]
    })
  });
}
function s0(e) {
  const t = e.currentTarget;
  return bn(t).activeElement !== t;
}
var Bh = {
  root: "m_de3d2490",
  colorOverlay: "m_862f3d1b",
  shadowOverlay: "m_98ae7f22",
  alphaOverlay: "m_95709ac0",
  childrenOverlay: "m_93e74e3"
};
const Cu = { withShadow: !0 }, Vh = We((e, { radius: t, size: n }) => ({ root: {
  "--cs-radius": t === void 0 ? void 0 : Mt(t),
  "--cs-size": Ze(n)
} })), Wo = Tp((e) => {
  const t = ie("ColorSwatch", Cu, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, color: l, radius: d, withShadow: f, children: p, attributes: h, ...v } = ie("ColorSwatch", Cu, t), g = Fe({
    name: "ColorSwatch",
    props: t,
    classes: Bh,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: h,
    vars: c,
    varsResolver: Vh
  });
  return /* @__PURE__ */ i.jsxs(ae, {
    ...g("root", { focusable: !0 }),
    ...v,
    children: [
      /* @__PURE__ */ i.jsx("span", { ...g("alphaOverlay") }),
      f && /* @__PURE__ */ i.jsx("span", { ...g("shadowOverlay") }),
      /* @__PURE__ */ i.jsx("span", { ...g("colorOverlay", { style: { backgroundColor: l } }) }),
      /* @__PURE__ */ i.jsx("span", {
        ...g("childrenOverlay"),
        children: p
      })
    ]
  });
});
Wo.classes = Bh;
Wo.varsResolver = Vh;
Wo.displayName = "@mantine/core/ColorSwatch";
function Xt(e, t = 0, n = 10 ** t) {
  return Math.round(n * e) / n;
}
function a0({ h: e, s: t, l: n, a: o }) {
  const r = t * ((n < 50 ? n : 100 - n) / 100);
  return {
    h: e,
    s: r > 0 ? 2 * r / (n + r) * 100 : 0,
    v: n + r,
    a: o
  };
}
const i0 = {
  grad: 360 / 400,
  turn: 360,
  rad: 360 / (Math.PI * 2)
};
function c0(e, t = "deg") {
  return Number(e) * (i0[t] || 1);
}
const l0 = /hsla?\(?\s*(-?\d*\.?\d+)(deg|rad|grad|turn)?[,\s]+(-?\d*\.?\d+)%?[,\s]+(-?\d*\.?\d+)%?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function Eu(e) {
  const t = l0.exec(e);
  return t ? a0({
    h: c0(t[1], t[2]),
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
function Yc({ r: e, g: t, b: n, a: o }) {
  const r = Math.max(e, t, n), s = r - Math.min(e, t, n), a = s ? r === e ? (t - n) / s : r === t ? 2 + (n - e) / s : 4 + (e - t) / s : 0;
  return {
    h: Xt(60 * (a < 0 ? a + 6 : a), 3),
    s: Xt(r ? s / r * 100 : 0, 3),
    v: Xt(r / 255 * 100, 3),
    a: o
  };
}
function Xc(e) {
  const t = e[0] === "#" ? e.slice(1) : e;
  return t.length === 3 ? Yc({
    r: parseInt(t[0] + t[0], 16),
    g: parseInt(t[1] + t[1], 16),
    b: parseInt(t[2] + t[2], 16),
    a: 1
  }) : Yc({
    r: parseInt(t.slice(0, 2), 16),
    g: parseInt(t.slice(2, 4), 16),
    b: parseInt(t.slice(4, 6), 16),
    a: 1
  });
}
function d0(e) {
  const t = e[0] === "#" ? e.slice(1) : e, n = (s) => Xt(parseInt(s, 16) / 255, 3);
  if (t.length === 4) {
    const s = t.slice(0, 3), a = n(t[3] + t[3]);
    return {
      ...Xc(s),
      a
    };
  }
  const o = t.slice(0, 6), r = n(t.slice(6, 8));
  return {
    ...Xc(o),
    a: r
  };
}
const u0 = /rgba?\(?\s*(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function Nu(e) {
  const t = u0.exec(e);
  return t ? Yc({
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
const Hh = {
  hex: /^#?([0-9A-F]{3}){1,2}$/i,
  hexa: /^#?([0-9A-F]{4}){1,2}$/i,
  rgb: /^rgb\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  rgba: /^rgba\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  hsl: /hsl\(\s*(\d+)\s*,\s*(\d+(?:\.\d+)?%)\s*,\s*(\d+(?:\.\d+)?%)\)/i,
  hsla: /^hsla\((\d+),\s*([\d.]+)%,\s*([\d.]+)%,\s*(\d*(?:\.\d+)?)\)$/i
}, f0 = {
  hex: Xc,
  hexa: d0,
  rgb: Nu,
  rgba: Nu,
  hsl: Eu,
  hsla: Eu
};
function ss(e) {
  for (const [, t] of Object.entries(Hh)) if (t.test(e)) return !0;
  return !1;
}
function To(e) {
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
  for (const [n, o] of Object.entries(Hh)) if (o.test(t)) return f0[n](t);
  return {
    h: 0,
    s: 0,
    v: 0,
    a: 1
  };
}
const Ai = m.createContext(null);
function fd({ position: e, ...t }) {
  return /* @__PURE__ */ i.jsx(ae, {
    __vars: {
      "--thumb-y-offset": `${e.y * 100}%`,
      "--thumb-x-offset": `${e.x * 100}%`
    },
    ...t
  });
}
fd.displayName = "@mantine/core/ColorPickerThumb";
var Li = {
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
const qr = ye((e) => {
  const t = ie("ColorSlider", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, onChange: l, onChangeEnd: d, maxValue: f, round: p, size: h = "md", focusable: v = !0, value: g, overlays: b, thumbColor: x = "transparent", onScrubStart: w, onScrubEnd: C, __staticSelector: j = "ColorPicker", attributes: k, ref: R, ...$ } = t, z = Fe({
    name: j,
    classes: Li,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    rootSelector: "slider"
  }), E = m.use(Ai)?.getStyles || z, A = Uo(), [P, _] = m.useState({
    y: 0,
    x: g / f
  }), O = m.useRef(P), B = (M) => p ? Math.round(M * f) : M * f, { ref: D } = Lp(({ x: M, y: T }) => {
    O.current = {
      x: M,
      y: T
    }, l?.(B(M));
  }, {
    onScrubEnd: () => {
      const { x: M } = O.current;
      d?.(B(M)), C?.();
    },
    onScrubStart: w
  });
  jr(() => {
    _({
      y: 0,
      x: g / f
    });
  }, [g]);
  const V = (M, T) => {
    M.preventDefault();
    const F = Ap(T);
    l?.(B(F.x)), d?.(B(F.x));
  }, I = (M) => {
    switch (M.key) {
      case "ArrowRight":
        V(M, {
          x: P.x + 0.05,
          y: P.y
        });
        break;
      case "ArrowLeft":
        V(M, {
          x: P.x - 0.05,
          y: P.y
        });
    }
  }, N = b.map((M, T) => /* @__PURE__ */ m.createElement("div", {
    ...E("sliderOverlay"),
    style: M,
    key: T
  }));
  return /* @__PURE__ */ i.jsxs(ae, {
    ...$,
    ref: rt(D, R),
    ...E("slider"),
    size: h,
    role: "slider",
    "aria-valuenow": g,
    "aria-valuemax": f,
    "aria-valuemin": 0,
    tabIndex: v ? 0 : -1,
    onKeyDown: I,
    "data-focus-ring": A.focusRing,
    __vars: { "--cp-thumb-size": `var(--cp-thumb-size-${h})` },
    children: [N, /* @__PURE__ */ i.jsx(fd, {
      position: P,
      ...E("thumb", { style: {
        top: Ze(1),
        background: x
      } })
    })]
  });
});
qr.displayName = "@mantine/core/ColorSlider";
qr.classes = Li;
const p0 = { __staticSelector: "AlphaSlider" }, pd = ye((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = ie("AlphaSlider", p0, e);
  return /* @__PURE__ */ i.jsx(qr, {
    ...s,
    value: t,
    onChange: (a) => n?.(Xt(a, 2)),
    onChangeEnd: (a) => o?.(Xt(a, 2)),
    maxValue: 1,
    round: !1,
    "data-alpha": !0,
    overlays: [
      {
        backgroundImage: "linear-gradient(45deg, var(--slider-checkers) 25%, transparent 25%), linear-gradient(-45deg, var(--slider-checkers) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, var(--slider-checkers) 75%), linear-gradient(-45deg, var(--mantine-color-body) 75%, var(--slider-checkers) 75%)",
        backgroundSize: `${Ze(8)} ${Ze(8)}`,
        backgroundPosition: `0 0, 0 ${Ze(4)}, ${Ze(4)} ${Ze(-4)}, ${Ze(-4)} 0`
      },
      { backgroundImage: `linear-gradient(90deg, transparent, ${r})` },
      { boxShadow: `rgba(0, 0, 0, .1) 0 0 0 ${Ze(1)} inset, rgb(0, 0, 0, .15) 0 0 ${Ze(4)} inset` }
    ]
  });
});
pd.displayName = "@mantine/core/AlphaSlider";
pd.classes = qr.classes;
function qh({ h: e, s: t, v: n, a: o }) {
  const r = e / 360 * 6, s = t / 100, a = n / 100, c = Math.floor(r), l = a * (1 - s), d = a * (1 - (r - c) * s), f = a * (1 - (1 - r + c) * s), p = c % 6;
  return {
    r: Xt([
      a,
      d,
      l,
      l,
      f,
      a
    ][p] * 255),
    g: Xt([
      f,
      a,
      a,
      d,
      l,
      l
    ][p] * 255),
    b: Xt([
      l,
      l,
      f,
      a,
      a,
      d
    ][p] * 255),
    a: Xt(o, 2)
  };
}
function Pu(e, t) {
  const { r: n, g: o, b: r, a: s } = qh(e);
  return t ? `rgba(${n}, ${o}, ${r}, ${Xt(s, 2)})` : `rgb(${n}, ${o}, ${r})`;
}
function Tu({ h: e, s: t, v: n, a: o }, r) {
  const s = (200 - t) * n / 100, a = {
    h: Math.round(e),
    s: Math.round(s > 0 && s < 200 ? t * n / 100 / (s <= 100 ? s : 200 - s) * 100 : 0),
    l: Math.round(s / 2)
  };
  return r ? `hsla(${a.h}, ${a.s}%, ${a.l}%, ${Xt(o, 2)})` : `hsl(${a.h}, ${a.s}%, ${a.l}%)`;
}
function Ea(e) {
  const t = e.toString(16);
  return t.length < 2 ? `0${t}` : t;
}
function Uh(e) {
  const { r: t, g: n, b: o } = qh(e);
  return `#${Ea(t)}${Ea(n)}${Ea(o)}`;
}
function h0(e) {
  const t = Math.round(e.a * 255);
  return `${Uh(e)}${Ea(t)}`;
}
const bc = {
  hex: Uh,
  hexa: (e) => h0(e),
  rgb: (e) => Pu(e, !1),
  rgba: (e) => Pu(e, !0),
  hsl: (e) => Tu(e, !1),
  hsla: (e) => Tu(e, !0)
};
function sn(e, t) {
  return t ? e in bc ? bc[e](t) : bc.hex(t) : "#000000";
}
const m0 = { __staticSelector: "HueSlider" }, hd = ye((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = ie("HueSlider", m0, e);
  return /* @__PURE__ */ i.jsx(qr, {
    ...s,
    value: t,
    onChange: n,
    onChangeEnd: o,
    maxValue: 360,
    thumbColor: `hsl(${t}, 100%, 50%)`,
    round: !0,
    "data-hue": !0,
    overlays: [{ backgroundImage: "linear-gradient(to right,hsl(0,100%,50%),hsl(60,100%,50%),hsl(120,100%,50%),hsl(170,100%,50%),hsl(240,100%,50%),hsl(300,100%,50%),hsl(360,100%,50%))" }, { boxShadow: `rgba(0, 0, 0, .1) 0 0 0 ${Ze(1)} inset, rgb(0, 0, 0, .15) 0 0 ${Ze(4)} inset` }]
  });
});
hd.displayName = "@mantine/core/HueSlider";
hd.classes = qr.classes;
function Wh({ className: e, onChange: t, onChangeEnd: n, value: o, saturationLabel: r, focusable: s = !0, size: a, color: c, onScrubStart: l, onScrubEnd: d, ...f }) {
  const { getStyles: p } = m.use(Ai), [h, v] = m.useState({
    x: o.s / 100,
    y: 1 - o.v / 100
  }), g = m.useRef(h), { ref: b } = Lp(({ x: C, y: j }) => {
    g.current = {
      x: C,
      y: j
    }, t({
      s: Math.round(C * 100),
      v: Math.round((1 - j) * 100)
    });
  }, {
    onScrubEnd: () => {
      const { x: C, y: j } = g.current;
      n({
        s: Math.round(C * 100),
        v: Math.round((1 - j) * 100)
      }), d?.();
    },
    onScrubStart: l
  });
  m.useEffect(() => {
    v({
      x: o.s / 100,
      y: 1 - o.v / 100
    });
  }, [o.s, o.v]);
  const x = (C, j) => {
    C.preventDefault();
    const k = Ap(j);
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
  return /* @__PURE__ */ i.jsxs(ae, {
    ...p("saturation"),
    ref: b,
    ...f,
    role: "slider",
    "aria-label": r,
    "aria-valuenow": h.x,
    "aria-valuetext": sn("rgba", o),
    tabIndex: s ? 0 : -1,
    onKeyDown: w,
    children: [
      /* @__PURE__ */ i.jsx("div", { ...p("saturationOverlay", { style: { backgroundColor: `hsl(${o.h}, 100%, 50%)` } }) }),
      /* @__PURE__ */ i.jsx("div", { ...p("saturationOverlay", { style: { backgroundImage: "linear-gradient(90deg, #fff, transparent)" } }) }),
      /* @__PURE__ */ i.jsx("div", { ...p("saturationOverlay", { style: { backgroundImage: "linear-gradient(0deg, #000, transparent)" } }) }),
      /* @__PURE__ */ i.jsx(fd, {
        position: h,
        ...p("thumb", { style: { backgroundColor: c } })
      })
    ]
  });
}
Wh.displayName = "@mantine/core/Saturation";
function Kh({ className: e, datatype: t, setValue: n, onChangeEnd: o, size: r, focusable: s, data: a, swatchesPerRow: c, value: l, ...d }) {
  const f = m.use(Ai), p = a.map((h, v) => /* @__PURE__ */ m.createElement(Wo, {
    ...f.getStyles("swatch"),
    unstyled: f.unstyled,
    component: "button",
    type: "button",
    color: h,
    key: v,
    radius: "sm",
    onClick: () => {
      n(h), o?.(h);
    },
    "aria-label": h,
    tabIndex: s ? 0 : -1,
    "data-swatch": !0
  }, l === h && /* @__PURE__ */ i.jsx(Zf, {
    size: "35%",
    color: cx(h) < 0.5 ? "white" : "black"
  })));
  return /* @__PURE__ */ i.jsx(ae, {
    ...f.getStyles("swatches"),
    ...d,
    children: p
  });
}
Kh.displayName = "@mantine/core/Swatches";
const g0 = {
  swatchesPerRow: 7,
  withPicker: !0,
  focusable: !0,
  size: "md",
  __staticSelector: "ColorPicker"
}, Gh = We((e, { size: t, swatchesPerRow: n }) => ({ wrapper: {
  "--cp-preview-size": Qe(t, "cp-preview-size"),
  "--cp-width": Qe(t, "cp-width"),
  "--cp-body-spacing": Ft(t),
  "--cp-swatch-size": `${100 / n}%`,
  "--cp-thumb-size": Qe(t, "cp-thumb-size"),
  "--cp-saturation-height": Qe(t, "cp-saturation-height")
} })), $i = ye((e) => {
  const t = ie("ColorPicker", g0, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, format: l = "hex", value: d, defaultValue: f, onChange: p, onChangeEnd: h, withPicker: v, size: g, saturationLabel: b, hueLabel: x, alphaLabel: w, focusable: C, swatches: j, swatchesPerRow: k, fullWidth: R, onColorSwatchClick: $, __staticSelector: z, mod: E, attributes: A, name: P, hiddenInputProps: _, ...O } = t, B = Fe({
    name: z,
    props: t,
    classes: Li,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: A,
    rootSelector: "wrapper",
    vars: c,
    varsResolver: Gh
  }), D = m.useRef(l || "hex"), V = m.useRef(""), I = m.useRef(-1), N = m.useRef(!1), M = l === "hexa" || l === "rgba" || l === "hsla", [T, F, H] = yt({
    value: d,
    defaultValue: f,
    finalValue: "#FFFFFF",
    onChange: p
  }), [L, q] = m.useState(To(T)), X = () => {
    window.clearTimeout(I.current), N.current = !0;
  }, ne = () => {
    window.clearTimeout(I.current), I.current = window.setTimeout(() => {
      N.current = !1;
    }, 200);
  }, se = (ue) => {
    q((fe) => {
      const Ne = {
        ...fe,
        ...ue
      };
      return V.current = sn(D.current, Ne), Ne;
    }), F(V.current);
  };
  return jr(() => {
    typeof d == "string" && ss(d) && !N.current && q(To(d));
  }, [d]), jr(() => {
    D.current = l || "hex", F(sn(D.current, L));
  }, [l]), /* @__PURE__ */ i.jsx(Ai, {
    value: {
      getStyles: B,
      unstyled: a
    },
    children: /* @__PURE__ */ i.jsxs(ae, {
      ...B("wrapper"),
      size: g,
      mod: [{ "full-width": R }, E],
      ...O,
      children: [
        P && /* @__PURE__ */ i.jsx("input", {
          type: "hidden",
          name: P,
          value: T,
          ..._
        }),
        v && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [/* @__PURE__ */ i.jsx(Wh, {
          value: L,
          onChange: se,
          onChangeEnd: ({ s: ue, v: fe }) => h?.(sn(D.current, {
            ...L,
            s: ue,
            v: fe
          })),
          color: T,
          size: g,
          focusable: C,
          saturationLabel: b,
          onScrubStart: X,
          onScrubEnd: ne
        }), /* @__PURE__ */ i.jsxs("div", {
          ...B("body"),
          children: [/* @__PURE__ */ i.jsxs("div", {
            ...B("sliders"),
            children: [/* @__PURE__ */ i.jsx(hd, {
              value: L.h,
              onChange: (ue) => se({ h: ue }),
              onChangeEnd: (ue) => h?.(sn(D.current, {
                ...L,
                h: ue
              })),
              size: g,
              focusable: C,
              "aria-label": x,
              onScrubStart: X,
              onScrubEnd: ne
            }), M && /* @__PURE__ */ i.jsx(pd, {
              value: L.a,
              onChange: (ue) => se({ a: ue }),
              onChangeEnd: (ue) => {
                h?.(sn(D.current, {
                  ...L,
                  a: ue
                }));
              },
              size: g,
              color: sn("hex", L),
              focusable: C,
              "aria-label": w,
              onScrubStart: X,
              onScrubEnd: ne
            })]
          }), M && /* @__PURE__ */ i.jsx(Wo, {
            color: T,
            radius: "sm",
            size: "var(--cp-preview-size)",
            ...B("preview")
          })]
        })] }),
        Array.isArray(j) && /* @__PURE__ */ i.jsx(Kh, {
          data: j,
          swatchesPerRow: k,
          focusable: C,
          setValue: F,
          value: T,
          onChangeEnd: (ue) => {
            const fe = sn(l, To(ue));
            $?.(fe), h?.(fe), H || q(To(ue));
          }
        })
      ]
    })
  });
});
$i.classes = Li;
$i.varsResolver = Gh;
$i.displayName = "@mantine/core/ColorPicker";
function v0({ style: e, ...t }) {
  return /* @__PURE__ */ i.jsxs("svg", {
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
      /* @__PURE__ */ i.jsx("path", {
        stroke: "none",
        d: "M0 0h24v24H0z",
        fill: "none"
      }),
      /* @__PURE__ */ i.jsx("path", { d: "M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" }),
      /* @__PURE__ */ i.jsx("path", { d: "M12 3l0 4" }),
      /* @__PURE__ */ i.jsx("path", { d: "M12 21l0 -3" }),
      /* @__PURE__ */ i.jsx("path", { d: "M3 12l4 0" }),
      /* @__PURE__ */ i.jsx("path", { d: "M21 12l-3 0" }),
      /* @__PURE__ */ i.jsx("path", { d: "M12 12l0 .01" })
    ]
  });
}
var Ru = {
  eyeDropperIcon: "m_b077c2bc",
  eyeDropperButton: "m_66a028b5",
  colorPreview: "m_c5ccdcab",
  dropdown: "m_5ece2cd7"
};
const Iu = {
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
}, Yh = We((e, { size: t }) => ({
  eyeDropperIcon: { "--ci-eye-dropper-icon-size": Qe(t, "ci-eye-dropper-icon-size") },
  eyeDropperButton: { "--ci-button-size": Qe(t, "ci-button-size") },
  colorPreview: { "--ci-preview-size": Qe(t, "ci-preview-size") }
})), Bs = ye((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "ColorInput"
  ], Iu, e), { classNames: n, styles: o, unstyled: r, disallowInput: s, fixOnBlur: a, popoverProps: c, withPreview: l, withEyeDropper: d, eyeDropperIcon: f, closeOnColorSwatchClick: p, eyeDropperButtonProps: h, value: v, defaultValue: g, onChange: b, onChangeEnd: x, onClick: w, onFocus: C, onBlur: j, inputProps: k, format: R = "hex", wrapperProps: $, readOnly: z, withPicker: E, swatches: A, disabled: P, leftSection: _, rightSection: O, swatchesPerRow: B, fullWidth: D, ...V } = dx("ColorInput", Iu, e), I = Fe({
    name: "ColorInput",
    props: t,
    classes: Ru,
    classNames: n,
    styles: o,
    unstyled: r,
    rootSelector: "wrapper",
    vars: t.vars,
    varsResolver: Yh
  }), { resolvedClassNames: N, resolvedStyles: M } = Ci({
    classNames: n,
    styles: o,
    props: t
  }), [T, F] = m.useState(!1), [H, L] = m.useState(""), [q, X] = yt({
    value: v,
    defaultValue: g,
    finalValue: "",
    onChange: b
  }), { supported: ne, open: se } = Sx(), ue = /* @__PURE__ */ i.jsx(fn, {
    ...h,
    ...I("eyeDropperButton", {
      className: h?.className,
      style: h?.style
    }),
    variant: "subtle",
    color: "gray",
    unstyled: r,
    onClick: () => se().then((G) => {
      if (G?.sRGBHex) {
        const ce = sn(R, To(G.sRGBHex));
        X(ce), x?.(ce);
      }
    }).catch(() => {
    }),
    children: f || /* @__PURE__ */ i.jsx(v0, { ...I("eyeDropperIcon") })
  }), fe = (G) => {
    C?.(G), F(!0);
  }, Ne = (G) => {
    a && X(H), j?.(G), F(!1);
  }, te = (G) => {
    w?.(G), F(!0);
  };
  return m.useEffect(() => {
    (ss(q) || q.trim() === "") && L(q);
  }, [q]), jr(() => {
    ss(q) && X(sn(R, To(q)));
  }, [R]), /* @__PURE__ */ i.jsx(Zt.Wrapper, {
    ...$,
    classNames: N,
    styles: M,
    __staticSelector: "ColorInput",
    children: /* @__PURE__ */ i.jsxs(Bt, {
      __staticSelector: "ColorInput",
      position: "bottom-start",
      offset: 5,
      opened: T,
      width: D ? "target" : void 0,
      ...c,
      classNames: N,
      styles: M,
      unstyled: r,
      withRoles: !1,
      disabled: z || E === !1 && (!Array.isArray(A) || A.length === 0),
      children: [/* @__PURE__ */ i.jsx(Bt.Target, { children: /* @__PURE__ */ i.jsx(Zt, {
        autoComplete: "off",
        ...V,
        ...k,
        classNames: N,
        styles: M,
        disabled: P,
        __staticSelector: "ColorInput",
        onFocus: fe,
        onBlur: Ne,
        onClick: te,
        spellCheck: !1,
        value: q,
        onChange: (G) => {
          const ce = G.currentTarget.value;
          X(ce), ss(ce) && x?.(sn(R, To(ce)));
        },
        leftSection: _ || (l ? /* @__PURE__ */ i.jsx(Wo, {
          color: ss(q) ? q : "#fff",
          size: "var(--ci-preview-size)",
          ...I("colorPreview")
        }) : null),
        readOnly: s || z,
        pointer: s,
        unstyled: r,
        rightSection: O || (d && !P && !z && ne ? ue : null)
      }) }), /* @__PURE__ */ i.jsx(Bt.Dropdown, {
        onMouseDown: (G) => G.preventDefault(),
        className: Ru.dropdown,
        children: /* @__PURE__ */ i.jsx($i, {
          __staticSelector: "ColorInput",
          value: q,
          onChange: X,
          onChangeEnd: x,
          format: R,
          swatches: A,
          swatchesPerRow: B,
          withPicker: E,
          size: k.size,
          focusable: !1,
          unstyled: r,
          styles: M,
          classNames: N,
          onColorSwatchClick: () => p && F(!1),
          attributes: $.attributes,
          fullWidth: D
        })
      })]
    })
  });
});
Bs.classes = Ut.classes;
Bs.varsResolver = Yh;
Bs.displayName = "@mantine/core/ColorInput";
var Xh = {
  root: "m_3eebeb36",
  label: "m_9e365f20"
};
const b0 = { orientation: "horizontal" }, Jh = We((e, { color: t, variant: n, size: o }) => ({ root: {
  "--divider-color": t ? mt(t, e) : void 0,
  "--divider-border-style": n,
  "--divider-size": Qe(o, "divider-size")
} })), Di = ye((e) => {
  const t = ie("Divider", b0, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, color: l, orientation: d, label: f, labelPosition: p, mod: h, attributes: v, ...g } = t, b = Fe({
    name: "Divider",
    classes: Xh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: v,
    vars: c,
    varsResolver: Jh
  });
  return /* @__PURE__ */ i.jsx(ae, {
    mod: [{
      orientation: d,
      withLabel: !!f
    }, h],
    role: "separator",
    ...b("root"),
    ...g,
    children: f && /* @__PURE__ */ i.jsx(ae, {
      component: "span",
      mod: { position: p },
      ...b("label"),
      children: f
    })
  });
});
Di.classes = Xh;
Di.varsResolver = Jh;
Di.displayName = "@mantine/core/Divider";
const Zh = wo((e) => {
  const { onChange: t, children: n, multiple: o, accept: r, name: s, form: a, resetRef: c, disabled: l, capture: d, inputProps: f, ref: p, ...h } = ie("FileButton", null, e), v = m.useRef(null), g = () => {
    !l && v.current?.click();
  }, b = (w) => {
    if (w.currentTarget.files === null) return t(o ? [] : null);
    t(o ? Array.from(w.currentTarget.files) : w.currentTarget.files[0] || null);
  };
  return Qf(c, () => {
    v.current && (v.current.value = "");
  }), /* @__PURE__ */ i.jsxs(i.Fragment, { children: [/* @__PURE__ */ i.jsx("input", {
    style: { display: "none" },
    type: "file",
    accept: r,
    multiple: o,
    onChange: b,
    ref: rt(p, v),
    name: s,
    form: a,
    capture: d,
    ...f
  }), n({
    onClick: g,
    ...h
  })] });
});
Zh.displayName = "@mantine/core/FileButton";
const y0 = ({ value: e }) => /* @__PURE__ */ i.jsx("div", {
  style: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },
  children: Array.isArray(e) ? e.map((t) => t.name).join(", ") : e?.name
}), x0 = {
  valueComponent: y0,
  size: "sm"
}, zi = wo((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "FileInput"
  ], x0, e), { unstyled: n, vars: o, onChange: r, value: s, defaultValue: a, multiple: c, accept: l, name: d, form: f, valueComponent: p, clearable: h, clearSectionMode: v, clearButtonProps: g, readOnly: b, capture: x, fileInputProps: w, rightSection: C, size: j, placeholder: k, component: R, resetRef: $, classNames: z, styles: E, attributes: A, ...P } = t, _ = m.useRef(null), { resolvedClassNames: O, resolvedStyles: B } = Ci({
    classNames: z,
    styles: E,
    props: t
  }), [D, V] = yt({
    value: s,
    defaultValue: a,
    onChange: r,
    finalValue: c ? [] : null
  }), I = Array.isArray(D) ? D.length !== 0 : D !== null, N = /* @__PURE__ */ i.jsx(Si, {
    ...g,
    variant: "subtle",
    onClick: () => V(c ? [] : null),
    size: j,
    unstyled: n
  }), M = h && I && !b;
  return m.useEffect(() => {
    (Array.isArray(D) && D.length === 0 || D === null) && _.current?.();
  }, [D]), /* @__PURE__ */ i.jsx(Zh, {
    onChange: V,
    multiple: c,
    accept: l,
    name: d,
    form: f,
    resetRef: rt(_, $),
    disabled: b,
    capture: x,
    inputProps: w,
    children: (T) => /* @__PURE__ */ i.jsx(Ut, {
      component: R || "button",
      rightSection: C,
      __clearSection: N,
      __clearable: M,
      __clearSectionMode: v,
      ...T,
      ...P,
      __staticSelector: "FileInput",
      multiline: !0,
      type: "button",
      pointer: !0,
      __stylesApiProps: t,
      unstyled: n,
      size: j,
      classNames: z,
      styles: E,
      attributes: A,
      children: I ? /* @__PURE__ */ i.jsx(p, { value: D }) : /* @__PURE__ */ i.jsx(Zt.Placeholder, {
        __staticSelector: "FileInput",
        classNames: O,
        styles: B,
        attributes: A,
        children: k
      })
    })
  });
});
zi.classes = Ut.classes;
zi.displayName = "@mantine/core/FileInput";
const w0 = [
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
], Mu = {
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
function Au(e) {
  Object.keys(Mu).forEach((t) => {
    e.style.setProperty(t, Mu[t], "important");
  });
}
function j0(e) {
  const t = window.getComputedStyle(e);
  if (t === null) return null;
  const n = {};
  for (const o of w0) n[o] = t[o];
  return n.boxSizing === "" ? null : {
    sizingStyle: n,
    paddingSize: parseFloat(n.paddingBottom) + parseFloat(n.paddingTop),
    borderSize: parseFloat(n.borderBottomWidth) + parseFloat(n.borderTopWidth)
  };
}
let ct = null;
function S0(e, t, n = 1, o = 1 / 0) {
  ct || (ct = document.createElement("textarea"), ct.setAttribute("tabindex", "-1"), ct.setAttribute("aria-hidden", "true"), ct.setAttribute("aria-label", "autosize measurement"), Au(ct)), ct.parentNode === null && document.body.appendChild(ct);
  const { paddingSize: r, borderSize: s, sizingStyle: a } = e, { boxSizing: c } = a;
  Object.keys(a).forEach((h) => {
    ct.style[h] = a[h];
  }), Au(ct), ct.value = t;
  let l = c === "border-box" ? ct.scrollHeight + s : ct.scrollHeight - r;
  ct.value = t, l = c === "border-box" ? ct.scrollHeight + s : ct.scrollHeight - r, ct.value = "x";
  const d = ct.scrollHeight - r;
  let f = d * n;
  c === "border-box" && (f = f + r + s), l = Math.max(f, l);
  let p = d * o;
  return c === "border-box" && (p = p + r + s), l = Math.min(p, l), [l, d];
}
function k0({ maxRows: e, minRows: t, onChange: n, ref: o, ...r }) {
  const s = r.value !== void 0, a = m.useRef(null), c = rt(a, o), l = m.useRef(0), d = m.useRef(0), f = () => {
    const v = a.current;
    if (!v) return;
    const g = j0(v);
    if (!g) return;
    const [b] = S0(g, v.value || v.placeholder || "x", t, e);
    l.current !== b && (l.current = b, v.style.setProperty("height", `${b}px`, "important"));
  }, p = m.useEffectEvent(f), h = (v) => {
    s || f(), n?.(v);
  };
  return m.useLayoutEffect(f), m.useEffect(() => {
    const v = () => f();
    return window.addEventListener("resize", v), () => window.removeEventListener("resize", v);
  }, []), m.useEffect(() => {
    const v = a.current;
    if (!v || typeof ResizeObserver > "u") return;
    d.current = v.offsetWidth;
    let g = 0;
    const b = new ResizeObserver(() => {
      a.current && a.current.offsetWidth !== d.current && (d.current = a.current.offsetWidth, cancelAnimationFrame(g), g = requestAnimationFrame(p));
    });
    return b.observe(v), () => {
      cancelAnimationFrame(g), b.disconnect();
    };
  }, []), m.useEffect(() => {
    const v = () => f();
    return document.fonts.addEventListener("loadingdone", v), () => document.fonts.removeEventListener("loadingdone", v);
  }, []), m.useEffect(() => {
    const v = (g) => {
      if (a.current?.form === g.target && !s) {
        const b = a.current.value;
        requestAnimationFrame(() => {
          a.current && b !== a.current.value && f();
        });
      }
    };
    return document.body.addEventListener("reset", v), () => document.body.removeEventListener("reset", v);
  }, [s]), /* @__PURE__ */ i.jsx("textarea", {
    rows: t,
    ...r,
    onChange: h,
    ref: c
  });
}
const Fo = ye((e) => {
  const { autosize: t, maxRows: n, minRows: o, __staticSelector: r, resize: s, bottomSection: a, bottomSectionProps: c, ...l } = ie([
    "Input",
    "InputWrapper",
    "Textarea"
  ], null, e), d = t && $p() !== "test", f = d ? {
    maxRows: n,
    minRows: o
  } : {};
  return /* @__PURE__ */ i.jsx(Ut, {
    component: d ? k0 : "textarea",
    ...l,
    __staticSelector: r || "Textarea",
    __bottomSection: a,
    __bottomSectionProps: c,
    multiline: !0,
    "data-no-overflow": t && n === void 0 || void 0,
    __vars: { "--input-resize": s },
    ...f
  });
});
Fo.classes = Ut.classes;
Fo.displayName = "@mantine/core/Textarea";
const [C0, Ur] = Gn("Modal component was not found in tree");
var Jn = {
  root: "m_9df02822",
  content: "m_54c44539",
  inner: "m_1f958f16",
  header: "m_d0e2b9cd"
};
const Oi = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalBody", null, e), c = Ur();
  return /* @__PURE__ */ i.jsx(ah, {
    ...c.getStyles("body", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Oi.classes = Jn;
Oi.displayName = "@mantine/core/ModalBody";
const Fi = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalCloseButton", null, e), c = Ur();
  return /* @__PURE__ */ i.jsx(ih, {
    ...c.getStyles("close", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Fi.classes = Jn;
Fi.displayName = "@mantine/core/ModalCloseButton";
const _i = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, __hidden: c, ...l } = ie("ModalContent", null, e), d = Ur(), f = d.scrollAreaComponent || Aw;
  return /* @__PURE__ */ i.jsx(ch, {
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
    "data-hidden": c || void 0,
    ...l,
    children: /* @__PURE__ */ i.jsx(f, {
      style: { maxHeight: d.fullScreen ? "100dvh" : `calc(100dvh - (${Ze(d.yOffset)} * 2))` },
      children: a
    })
  });
});
_i.classes = Jn;
_i.displayName = "@mantine/core/ModalContent";
const Bi = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalHeader", null, e), c = Ur();
  return /* @__PURE__ */ i.jsx(lh, {
    ...c.getStyles("header", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Bi.classes = Jn;
Bi.displayName = "@mantine/core/ModalHeader";
const Vi = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalOverlay", null, e), c = Ur();
  return /* @__PURE__ */ i.jsx(dh, {
    ...c.getStyles("overlay", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Vi.classes = Jn;
Vi.displayName = "@mantine/core/ModalOverlay";
const E0 = {
  __staticSelector: "Modal",
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: Ho("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  yOffset: "5dvh"
}, Qh = We((e, { radius: t, size: n, yOffset: o, xOffset: r }) => ({ root: {
  "--modal-radius": t === void 0 ? void 0 : Mt(t),
  "--modal-size": Qe(n, "modal-size"),
  "--modal-y-offset": Ze(o),
  "--modal-x-offset": Ze(r)
} })), Vs = ye((e) => {
  const t = ie("ModalRoot", E0, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, yOffset: l, scrollAreaComponent: d, radius: f, fullScreen: p, centered: h, xOffset: v, __staticSelector: g, attributes: b, ...x } = t, w = Fe({
    name: g,
    classes: Jn,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: c,
    varsResolver: Qh
  });
  return /* @__PURE__ */ i.jsx(C0, {
    value: {
      yOffset: l,
      scrollAreaComponent: d,
      getStyles: w,
      fullScreen: p
    },
    children: /* @__PURE__ */ i.jsx(sh, {
      ...w("root"),
      "data-full-screen": p || void 0,
      "data-centered": h || void 0,
      "data-offset-scrollbars": d === kn.Autosize || void 0,
      unstyled: a,
      ...x
    })
  });
});
Vs.classes = Jn;
Vs.varsResolver = Qh;
Vs.displayName = "@mantine/core/ModalRoot";
const em = m.createContext(null);
function tm({ children: e }) {
  const [t, n] = m.useState([]), [o, r] = m.useState(Ho("modal")), [s] = m.useState(() => /* @__PURE__ */ new WeakSet());
  return /* @__PURE__ */ i.jsx(em, {
    value: {
      stack: t,
      addModal: (a, c) => {
        n((l) => [.../* @__PURE__ */ new Set([...l, a])]), r((l) => typeof c == "number" && typeof l == "number" ? Math.max(l, c) : l);
      },
      removeModal: (a) => n((c) => c.filter((l) => l !== a)),
      getZIndex: (a) => `calc(${o} + ${t.indexOf(a)} + 1)`,
      currentId: t[t.length - 1],
      maxZIndex: o,
      handledEscapeEvents: s
    },
    children: e
  });
}
tm.displayName = "@mantine/core/ModalStack";
const Hi = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalTitle", null, e), c = Ur();
  return /* @__PURE__ */ i.jsx(uh, {
    ...c.getStyles("title", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Hi.classes = Jn;
Hi.displayName = "@mantine/core/ModalTitle";
const N0 = {
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: Ho("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  withOverlay: !0,
  withCloseButton: !0
}, pt = ye((e) => {
  const { title: t, withOverlay: n, overlayProps: o, withCloseButton: r, closeButtonProps: s, children: a, radius: c, opened: l, stackId: d, zIndex: f, ...p } = ie("Modal", N0, e), h = m.use(em), v = !!t || r, g = h && d ? {
    closeOnEscape: h.currentId === d,
    trapFocus: h.currentId === d,
    zIndex: h.getZIndex(d),
    __handledEscapeEvents: h.handledEscapeEvents
  } : {}, b = n === !1 ? !1 : d && h ? h.currentId === d : l;
  return m.useEffect(() => {
    h && d && (l ? h.addModal(d, f || Ho("modal")) : h.removeModal(d));
  }, [
    l,
    d,
    f
  ]), /* @__PURE__ */ i.jsxs(Vs, {
    radius: c,
    opened: l,
    zIndex: h && d ? h.getZIndex(d) : f,
    ...p,
    ...g,
    children: [n && /* @__PURE__ */ i.jsx(Vi, {
      visible: b,
      transitionProps: h && d ? { duration: 0 } : void 0,
      ...o
    }), /* @__PURE__ */ i.jsxs(_i, {
      radius: c,
      __hidden: h && d && l ? d !== h.currentId : !1,
      children: [v && /* @__PURE__ */ i.jsxs(Bi, { children: [t && /* @__PURE__ */ i.jsx(Hi, { children: t }), r && /* @__PURE__ */ i.jsx(Fi, { ...s })] }), /* @__PURE__ */ i.jsx(Oi, { children: a })]
    })]
  });
});
pt.classes = Jn;
pt.displayName = "@mantine/core/Modal";
pt.Root = Vs;
pt.Overlay = Vi;
pt.Content = _i;
pt.Body = Oi;
pt.Header = Bi;
pt.Title = Hi;
pt.CloseButton = Fi;
pt.Stack = tm;
function P0(e, t) {
  const n = t.trim().toLowerCase();
  if (n === "") return;
  const o = Object.values(e).filter((r) => !r.disabled && r.label.trim().toLowerCase() === n);
  return o.length === 1 ? o[0] : void 0;
}
function T0(e) {
  return "group" in e;
}
function md({ data: e }) {
  if (T0(e)) {
    const r = e.items.map((s) => /* @__PURE__ */ i.jsx(md, { data: s }, s.value));
    return /* @__PURE__ */ i.jsx("optgroup", {
      label: e.group,
      children: r
    });
  }
  const { value: t, label: n, ...o } = e;
  return /* @__PURE__ */ i.jsx("option", {
    value: e.value,
    ...o,
    children: e.label
  });
}
md.displayName = "@mantine/core/NativeSelectOption";
const R0 = {
  size: "sm",
  rightSectionPointerEvents: "none"
}, vo = ye((e) => {
  const { data: t, children: n, size: o, error: r, rightSection: s, unstyled: a, ...c } = ie([
    "Input",
    "InputWrapper",
    "NativeSelect"
  ], R0, e), l = xh(t).map((d, f) => /* @__PURE__ */ i.jsx(md, { data: d }, f));
  return /* @__PURE__ */ i.jsx(Ut, {
    component: "select",
    ...c,
    __staticSelector: "NativeSelect",
    size: o,
    pointer: !0,
    error: r,
    unstyled: a,
    rightSection: s || /* @__PURE__ */ i.jsx(_s, {
      size: o,
      error: r,
      unstyled: a
    }),
    children: n || l
  });
});
vo.classes = Ut.classes;
vo.displayName = "@mantine/core/NativeSelect";
function nm(e, t) {
  var n = {};
  for (var o in e)
    Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
var kr;
(function(e) {
  e.event = "event", e.props = "prop";
})(kr || (kr = {}));
function ro() {
}
function I0(e) {
  var t, n = void 0;
  return function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t && o.length === t.length && o.every(function(s, a) {
      return s === t[a];
    }) || (t = o, n = e.apply(void 0, o)), n;
  };
}
function vs(e) {
  return !!(e || "").match(/\d/);
}
function io(e) {
  return e == null;
}
function M0(e) {
  return typeof e == "number" && isNaN(e);
}
function om(e) {
  return io(e) || M0(e) || typeof e == "number" && !isFinite(e);
}
function rm(e) {
  return e.replace(/[-[\]/{}()*+?.\\^$|]/g, "\\$&");
}
function A0(e) {
  switch (e) {
    case "lakh":
      return /(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g;
    case "wan":
      return /(\d)(?=(\d{4})+(?!\d))/g;
    default:
      return /(\d)(?=(\d{3})+(?!\d))/g;
  }
}
function L0(e, t, n) {
  var o = A0(n), r = e.search(/[1-9]/);
  return r = r === -1 ? e.length : r, e.substring(0, r) + e.substring(r, e.length).replace(o, "$1" + t);
}
function Lu(e) {
  var t = m.useRef(e);
  t.current = e;
  var n = m.useRef(function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t.current.apply(t, o);
  });
  return n.current;
}
function gd(e, t) {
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
function $0(e) {
  if (!e)
    return e;
  var t = e[0] === "-";
  t && (e = e.substring(1, e.length));
  var n = e.split("."), o = n[0].replace(/^0+/, "") || "0", r = n[1] || "";
  return (t ? "-" : "") + o + (r ? "." + r : "");
}
function sm(e, t, n) {
  for (var o = "", r = n ? "0" : "", s = 0; s <= t - 1; s++)
    o += e[s] || r;
  return o;
}
function $u(e, t) {
  return Array(t + 1).join(e);
}
function am(e) {
  var t = e + "", n = t[0] === "-" ? "-" : "";
  n && (t = t.substring(1));
  var o = t.split(/[eE]/g), r = o[0], s = o[1];
  if (s = Number(s), !s)
    return n + r;
  r = r.replace(".", "");
  var a = 1 + s, c = r.length;
  return a < 0 ? r = "0." + $u("0", Math.abs(a)) + r : a >= c ? r = r + $u("0", a - c) : r = (r.substring(0, a) || "0") + "." + r.substring(a), n + r;
}
function Du(e, t, n) {
  if (["", "-"].indexOf(e) !== -1)
    return e;
  var o = (e.indexOf(".") !== -1 || n) && t, r = gd(e), s = r.beforeDecimal, a = r.afterDecimal, c = r.hasNegation, l = parseFloat("0." + (a || "0")), d = a.length <= t ? "0." + a : l.toFixed(t), f = d.split("."), p = s;
  s && Number(f[0]) && (p = s.split("").reverse().reduce(function(b, x, w) {
    return b.length > w ? (Number(b[0]) + Number(x)).toString() + b.substring(1, b.length) : x + b;
  }, f[0]));
  var h = sm(f[1] || "", t, n), v = c ? "-" : "", g = o ? "." : "";
  return "" + v + p + g + h;
}
function No(e, t) {
  if (e.value = e.value, e !== null) {
    if (e.createTextRange) {
      var n = e.createTextRange();
      return n.move("character", t), n.select(), !0;
    }
    return e.selectionStart || e.selectionStart === 0 ? (e.focus(), e.setSelectionRange(t, t), !0) : (e.focus(), !1);
  }
}
var im = I0(function(e, t) {
  for (var n = 0, o = 0, r = e.length, s = t.length; e[n] === t[n] && n < r; )
    n++;
  for (; e[r - 1 - o] === t[s - 1 - o] && s - o > n && r - o > n; )
    o++;
  return {
    from: { start: n, end: r - o },
    to: { start: n, end: s - o }
  };
}), D0 = function(e, t) {
  var n = Math.min(e.selectionStart, t);
  return {
    from: { start: n, end: e.selectionEnd },
    to: { start: n, end: t }
  };
};
function z0(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function yc(e) {
  return Math.max(e.selectionStart, e.selectionEnd);
}
function O0() {
  return typeof navigator < "u" && !(navigator.platform && /iPhone|iPod/.test(navigator.platform));
}
function F0(e) {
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
function _0(e) {
  var t = e.currentValue, n = e.formattedValue, o = e.currentValueIndex, r = e.formattedValueIndex;
  return t[o] === n[r];
}
function B0(e, t, n, o, r, s, a) {
  a === void 0 && (a = _0);
  var c = r.findIndex(function(k) {
    return k;
  }), l = e.slice(0, c);
  !t && !n.startsWith(l) && (t = l, n = l + n, o = o + l.length);
  for (var d = n.length, f = e.length, p = {}, h = new Array(d), v = 0; v < d; v++) {
    h[v] = -1;
    for (var g = 0, b = f; g < b; g++) {
      var x = a({
        currentValue: n,
        lastValue: t,
        formattedValue: e,
        currentValueIndex: v,
        formattedValueIndex: g
      });
      if (x && p[g] !== !0) {
        h[v] = g, p[g] = !0;
        break;
      }
    }
  }
  for (var w = o; w < d && (h[w] === -1 || !s(n[w])); )
    w++;
  var C = w === d || h[w] === -1 ? f : h[w];
  for (w = o - 1; w > 0 && h[w] === -1; )
    w--;
  var j = w === -1 || h[w] === -1 ? 0 : h[w] + 1;
  return j > C ? C : o - j < C - o ? j : C;
}
function zu(e, t, n, o) {
  var r = e.length;
  if (t = z0(t, 0, r), o === "left") {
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
function V0(e) {
  for (var t = Array.from({ length: e.length + 1 }).map(function() {
    return !0;
  }), n = 0, o = t.length; n < o; n++)
    t[n] = !!(vs(e[n]) || vs(e[n - 1]));
  return t;
}
function cm(e, t, n, o, r, s) {
  s === void 0 && (s = ro);
  var a = Lu(function(g, b) {
    var x, w;
    return om(g) ? (w = "", x = "") : typeof g == "number" || b ? (w = typeof g == "number" ? am(g) : g, x = o(w)) : (w = r(g, void 0), x = o(w)), { formattedValue: x, numAsString: w };
  }), c = m.useState(function() {
    return a(io(e) ? t : e, n);
  }), l = c[0], d = c[1], f = Lu(function(g, b) {
    g.formattedValue !== l.formattedValue && d({
      formattedValue: g.formattedValue,
      numAsString: g.value
    }), s(g, b);
  }), p = e, h = n;
  io(e) && (p = l.numAsString, h = !0);
  var v = a(p, h);
  return m.useMemo(function() {
    d(v);
  }, [v.formattedValue]), m.useEffect(function() {
    if (!io(t) && io(e) && l.formattedValue !== "") {
      var g = parseFloat(l.numAsString);
      f({
        formattedValue: l.formattedValue,
        value: l.numAsString,
        floatValue: isNaN(g) ? void 0 : g
      }, { event: void 0, source: kr.props });
    }
  }, []), [l, f];
}
function H0(e) {
  return e.replace(/[^0-9]/g, "");
}
function q0(e) {
  return e;
}
function U0(e) {
  var t = e.type;
  t === void 0 && (t = "text");
  var n = e.displayType;
  n === void 0 && (n = "input");
  var o = e.customInput, r = e.renderText, s = e.getInputRef, a = e.format;
  a === void 0 && (a = q0);
  var c = e.removeFormatting;
  c === void 0 && (c = H0);
  var l = e.defaultValue, d = e.valueIsNumericString, f = e.onValueChange, p = e.isAllowed, h = e.onChange;
  h === void 0 && (h = ro);
  var v = e.onKeyDown;
  v === void 0 && (v = ro);
  var g = e.onMouseUp;
  g === void 0 && (g = ro);
  var b = e.onFocus;
  b === void 0 && (b = ro);
  var x = e.onBlur;
  x === void 0 && (x = ro);
  var w = e.value, C = e.getCaretBoundary;
  C === void 0 && (C = V0);
  var j = e.isValidInputCharacter;
  j === void 0 && (j = vs);
  var k = e.isCharacterSame, R = nm(e, ["type", "displayType", "customInput", "renderText", "getInputRef", "format", "removeFormatting", "defaultValue", "valueIsNumericString", "onValueChange", "isAllowed", "onChange", "onKeyDown", "onMouseUp", "onFocus", "onBlur", "value", "getCaretBoundary", "isValidInputCharacter", "isCharacterSame"]), $ = cm(w, l, !!d, a, c, f), z = $[0], E = z.formattedValue, A = z.numAsString, P = $[1], _ = m.useRef(), O = m.useRef({ formattedValue: E, numAsString: A }), B = function(U, Y) {
    O.current = { formattedValue: U.formattedValue, numAsString: U.value }, P(U, Y);
  }, D = m.useState(!1), V = D[0], I = D[1], N = m.useRef(null), M = m.useRef({
    setCaretTimeout: null,
    focusTimeout: null
  });
  m.useEffect(function() {
    return I(!0), function() {
      clearTimeout(M.current.setCaretTimeout), clearTimeout(M.current.focusTimeout);
    };
  }, []);
  var T = a, F = function(U, Y) {
    var oe = parseFloat(Y);
    return {
      formattedValue: U,
      value: Y,
      floatValue: isNaN(oe) ? void 0 : oe
    };
  }, H = function(U, Y, oe) {
    U.selectionStart === 0 && U.selectionEnd === U.value.length || (No(U, Y), M.current.setCaretTimeout = setTimeout(function() {
      U.value === oe && U.selectionStart !== Y && No(U, Y);
    }, 0));
  }, L = function(U, Y, oe) {
    return zu(U, Y, C(U), oe);
  }, q = function(U, Y, oe) {
    var Pe = C(Y), $e = B0(Y, E, U, oe, Pe, j, k);
    return $e = zu(Y, $e, Pe), $e;
  }, X = function(U) {
    var Y = U.formattedValue;
    Y === void 0 && (Y = "");
    var oe = U.input, Pe = U.source, $e = U.event, we = U.numAsString, ke;
    if (oe) {
      var st = U.inputValue || oe.value, _e = yc(oe);
      oe.value = Y, ke = q(st, Y, _e), ke !== void 0 && H(oe, ke, Y);
    }
    Y !== E && B(F(Y, we), { event: $e, source: Pe });
  };
  m.useEffect(function() {
    var U = O.current, Y = U.formattedValue, oe = U.numAsString;
    (E !== Y || A !== oe) && B(F(E, A), {
      event: void 0,
      source: kr.props
    });
  }, [E, A]);
  var ne = N.current ? yc(N.current) : void 0, se = typeof window < "u" ? m.useLayoutEffect : m.useEffect;
  se(function() {
    var U = N.current;
    if (E !== O.current.formattedValue && U) {
      var Y = q(O.current.formattedValue, E, ne);
      U.value = E, H(U, Y, E);
    }
  }, [E]);
  var ue = function(U, Y, oe) {
    var Pe = Y.target, $e = _.current ? D0(_.current, Pe.selectionEnd) : im(E, U), we = Object.assign(Object.assign({}, $e), { lastValue: E }), ke = c(U, we), st = T(ke);
    if (ke = c(st, void 0), p && !p(F(st, ke))) {
      var _e = Y.target, Se = yc(_e), wt = q(U, E, Se);
      return _e.value = E, H(_e, wt, E), !1;
    }
    return X({
      formattedValue: st,
      numAsString: ke,
      inputValue: U,
      event: Y,
      source: oe,
      input: Y.target
    }), !0;
  }, fe = function(U, Y) {
    Y === void 0 && (Y = 0);
    var oe = U.selectionStart, Pe = U.selectionEnd;
    _.current = { selectionStart: oe, selectionEnd: Pe + Y };
  }, Ne = function(U) {
    var Y = U.target, oe = Y.value, Pe = ue(oe, U, kr.event);
    Pe && h(U), _.current = void 0;
  }, te = function(U) {
    var Y = U.target, oe = U.key, Pe = Y.selectionStart, $e = Y.selectionEnd, we = Y.value;
    we === void 0 && (we = "");
    var ke;
    oe === "ArrowLeft" || oe === "Backspace" ? ke = Math.max(Pe - 1, 0) : oe === "ArrowRight" ? ke = Math.min(Pe + 1, we.length) : oe === "Delete" && (ke = Pe);
    var st = 0;
    oe === "Delete" && Pe === $e && (st = 1);
    var _e = oe === "ArrowLeft" || oe === "ArrowRight";
    if (ke === void 0 || Pe !== $e && !_e) {
      v(U), fe(Y, st);
      return;
    }
    var Se = ke;
    if (_e) {
      var wt = oe === "ArrowLeft" ? "left" : "right";
      Se = L(we, ke, wt), Se !== ke && U.preventDefault();
    } else oe === "Delete" && !j(we[ke]) ? Se = L(we, ke, "right") : oe === "Backspace" && !j(we[ke]) && (Se = L(we, ke, "left"));
    Se !== ke && H(Y, Se, we), v(U), fe(Y, st);
  }, G = function(U) {
    var Y = U.target, oe = function() {
      var Pe = Y.selectionStart, $e = Y.selectionEnd, we = Y.value;
      if (we === void 0 && (we = ""), Pe === $e) {
        var ke = L(we, Pe);
        ke !== Pe && H(Y, ke, we);
      }
    };
    oe(), requestAnimationFrame(function() {
      oe();
    }), g(U), fe(Y);
  }, ce = function(U) {
    U.persist && U.persist();
    var Y = U.target, oe = U.currentTarget;
    N.current = Y, M.current.focusTimeout = setTimeout(function() {
      var Pe = Y.selectionStart, $e = Y.selectionEnd, we = Y.value;
      we === void 0 && (we = "");
      var ke = L(we, Pe);
      ke !== Pe && !(Pe === 0 && $e === we.length) && H(Y, ke, we), b(Object.assign(Object.assign({}, U), { currentTarget: oe }));
    }, 0);
  }, he = function(U) {
    N.current = null, clearTimeout(M.current.focusTimeout), clearTimeout(M.current.setCaretTimeout), x(U);
  }, ve = V && O0() ? "numeric" : void 0, ee = Object.assign({ inputMode: ve }, R, {
    type: t,
    value: E,
    onChange: Ne,
    onKeyDown: te,
    onMouseUp: G,
    onFocus: ce,
    onBlur: he
  });
  if (n === "text")
    return r ? ar.createElement(ar.Fragment, null, r(E, R) || null) : ar.createElement("span", Object.assign({}, R, { ref: s }), E);
  if (o) {
    var K = o;
    return ar.createElement(K, Object.assign({}, ee, { ref: s }));
  }
  return ar.createElement("input", Object.assign({}, ee, { ref: s }));
}
function Ou(e, t) {
  var n = t.decimalScale, o = t.fixedDecimalScale, r = t.prefix;
  r === void 0 && (r = "");
  var s = t.suffix;
  s === void 0 && (s = "");
  var a = t.allowNegative, c = t.thousandsGroupStyle;
  if (c === void 0 && (c = "thousand"), e === "" || e === "-")
    return e;
  var l = qi(t), d = l.thousandSeparator, f = l.decimalSeparator, p = n !== 0 && e.indexOf(".") !== -1 || n && o, h = gd(e, a), v = h.beforeDecimal, g = h.afterDecimal, b = h.addNegation;
  return n !== void 0 && (g = sm(g, n, !!o)), d && (v = L0(v, d, c)), r && (v = r + v), s && (g = g + s), b && (v = "-" + v), e = v + (p && f || "") + g, e;
}
function qi(e) {
  var t = e.decimalSeparator;
  t === void 0 && (t = ".");
  var n = e.thousandSeparator, o = e.allowedDecimalSeparators;
  return n === !0 && (n = ","), o || (o = [t, "."]), {
    decimalSeparator: t,
    thousandSeparator: n,
    allowedDecimalSeparators: o
  };
}
function W0(e, t) {
  e === void 0 && (e = "");
  var n = new RegExp("(-)"), o = new RegExp("(-)(.)*(-)"), r = n.test(e), s = o.test(e);
  return e = e.replace(/-/g, ""), r && !s && t && (e = "-" + e), e;
}
function K0(e, t) {
  return new RegExp("(^-)|[0-9]|" + rm(e), "g");
}
function G0(e, t, n) {
  return e === "" ? !0 : !t?.match(/\d/) && !n?.match(/\d/) && typeof e == "string" && !isNaN(Number(e));
}
function Y0(e, t, n) {
  var o;
  t === void 0 && (t = F0(e));
  var r = n.allowNegative, s = n.prefix;
  s === void 0 && (s = "");
  var a = n.suffix;
  a === void 0 && (a = "");
  var c = n.decimalScale, l = t.from, d = t.to, f = d.start, p = d.end, h = qi(n), v = h.allowedDecimalSeparators, g = h.decimalSeparator, b = e[p] === g;
  if (vs(e) && (e === s || e === a) && t.lastValue === "")
    return e;
  if (p - f === 1 && v.indexOf(e[f]) !== -1) {
    var x = c === 0 ? "" : g;
    e = e.substring(0, f) + x + e.substring(f + 1, e.length);
  }
  var w = function(N, M, T) {
    var F = !1, H = !1;
    s.startsWith("-") ? F = !1 : N.startsWith("--") ? (F = !1, H = !0) : a.startsWith("-") && N.length === a.length ? F = !1 : N[0] === "-" && (F = !0);
    var L = F ? 1 : 0;
    return H && (L = 2), L && (N = N.substring(L), M -= L, T -= L), { value: N, start: M, end: T, hasNegation: F };
  }, C = w(e, f, p), j = C.hasNegation;
  o = C, e = o.value, f = o.start, p = o.end;
  var k = w(t.lastValue, l.start, l.end), R = k.start, $ = k.end, z = k.value, E = e.substring(f, p);
  e.length && z.length && (R > z.length - a.length || $ < s.length) && !(E && a.startsWith(E)) && (e = z);
  var A = 0;
  e.startsWith(s) ? A += s.length : f < s.length && (A = f), e = e.substring(A), p -= A;
  var P = e.length, _ = e.length - a.length;
  e.endsWith(a) ? P = _ : (p > _ || p > e.length - a.length) && (P = p), e = e.substring(0, P), e = W0(j ? "-" + e : e, r), e = (e.match(K0(g)) || []).join("");
  var O = e.indexOf(g);
  e = e.replace(new RegExp(rm(g), "g"), function(N, M) {
    return M === O ? "." : "";
  });
  var B = gd(e, r), D = B.beforeDecimal, V = B.afterDecimal, I = B.addNegation;
  return d.end - d.start < l.end - l.start && D === "" && b && !parseFloat(V) && (e = I ? "-" : ""), e;
}
function X0(e, t) {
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
function J0(e) {
  var t = qi(e), n = t.thousandSeparator, o = t.decimalSeparator, r = e.prefix;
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
function Z0(e) {
  e = J0(e), e.decimalSeparator, e.allowedDecimalSeparators, e.thousandsGroupStyle;
  var t = e.suffix, n = e.allowNegative, o = e.allowLeadingZeros, r = e.onKeyDown;
  r === void 0 && (r = ro);
  var s = e.onBlur;
  s === void 0 && (s = ro);
  var a = e.thousandSeparator, c = e.decimalScale, l = e.fixedDecimalScale, d = e.prefix;
  d === void 0 && (d = "");
  var f = e.defaultValue, p = e.value, h = e.valueIsNumericString, v = e.onValueChange, g = nm(e, ["decimalSeparator", "allowedDecimalSeparators", "thousandsGroupStyle", "suffix", "allowNegative", "allowLeadingZeros", "onKeyDown", "onBlur", "thousandSeparator", "decimalScale", "fixedDecimalScale", "prefix", "defaultValue", "value", "valueIsNumericString", "onValueChange"]), b = qi(e), x = b.decimalSeparator, w = b.allowedDecimalSeparators, C = function(I) {
    return Ou(I, e);
  }, j = function(I, N) {
    return Y0(I, N, e);
  }, k = io(p) ? f : p, R = h ?? G0(k, d, t);
  io(p) ? io(f) || (R = R || typeof f == "number") : R = R || typeof p == "number";
  var $ = function(I) {
    return om(I) ? I : (typeof I == "number" && (I = am(I)), R && typeof c == "number" ? Du(I, c, !!l) : I);
  }, z = cm($(p), $(f), !!R, C, j, v), E = z[0], A = E.numAsString, P = E.formattedValue, _ = z[1], O = function(I) {
    var N = I.target, M = I.key, T = N.selectionStart, F = N.selectionEnd, H = N.value;
    if (H === void 0 && (H = ""), (M === "Backspace" || M === "Delete") && F < d.length && H !== "-") {
      I.preventDefault();
      return;
    }
    if (T !== F) {
      r(I);
      return;
    }
    M === "Backspace" && H[0] === "-" && T === d.length + 1 && n && No(N, 1), c && l && (M === "Backspace" && H[T - 1] === x ? (No(N, T - 1), I.preventDefault()) : M === "Delete" && H[T] === x && I.preventDefault()), w?.includes(M) && H[T] === x && No(N, T + 1);
    var L = a === !0 ? "," : a;
    M === "Backspace" && H[T - 1] === L && No(N, T - 1), M === "Delete" && H[T] === L && No(N, T + 1), r(I);
  }, B = function(I) {
    var N = A;
    if (N.match(/\d/g) || (N = ""), o || (N = $0(N)), l && c && (N = Du(N, c, l)), N !== A) {
      var M = Ou(N, e);
      _({
        formattedValue: M,
        value: N,
        floatValue: parseFloat(N)
      }, {
        event: I,
        source: kr.event
      });
    }
    s(I);
  }, D = function(I) {
    return I === x ? !0 : vs(I);
  }, V = function(I) {
    var N = I.currentValue, M = I.lastValue, T = I.formattedValue, F = I.currentValueIndex, H = I.formattedValueIndex, L = N[F], q = T[H], X = im(M, N), ne = X.to, se = function(ue) {
      return j(ue).indexOf(".") + d.length;
    };
    return p === 0 && l && c && N[ne.start] === x && se(N) < F && se(T) > H ? !1 : F >= ne.start && F < ne.end && w && w.includes(L) && q === x ? !0 : L === q;
  };
  return Object.assign(Object.assign({}, g), {
    value: P,
    valueIsNumericString: !1,
    isValidInputCharacter: D,
    isCharacterSame: V,
    onValueChange: _,
    format: C,
    removeFormatting: j,
    getCaretBoundary: function(I) {
      return X0(I, e);
    },
    onKeyDown: O,
    onBlur: B
  });
}
function Q0(e) {
  var t = Z0(e);
  return ar.createElement(U0, Object.assign({}, t));
}
function Fu(e, t) {
  return /\d/.test(e) || e === t;
}
function ej(e, t, n, o) {
  let r = 0;
  for (let s = 0; s < t && s < e.length; s += 1) Fu(e[s], o) && (r += 1);
  if (r === 0) return Math.min(t, n.length);
  for (let s = 0; s < n.length; s += 1) if (Fu(n[s], o) && (r -= 1, r === 0))
    return s + 1;
  return n.length;
}
function tj(e, t) {
  let n = 0;
  for (; t + n < e.length && /\d/.test(e[t + n]); ) n += 1;
  return n;
}
function nj(e, { decimalSeparator: t, thousandSeparator: n, allowedDecimalSeparators: o, thousandsGroupStyle: r }) {
  const s = new Set([...o, t].filter((v) => v.length === 1)), a = e.split(""), c = a.reduce((v, g, b) => (s.has(g) && v.push(b), v), []);
  if (c.length === 0) return e;
  const l = c[c.length - 1], d = a[l], f = c.filter((v) => a[v] === d).length, p = r === "wan" ? 4 : 3;
  let h = -1;
  return f === 1 && (d === t ? h = l : d === n ? h = tj(e, l + 1) === p ? -1 : l : h = l), a.map((v, g) => g === h ? t : s.has(v) && v !== n ? "" : v).join("");
}
function _u({ direction: e, style: t, ...n }) {
  return /* @__PURE__ */ i.jsx("svg", {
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
    children: /* @__PURE__ */ i.jsx("path", {
      d: "M3.13523 6.15803C3.3241 5.95657 3.64052 5.94637 3.84197 6.13523L7.5 9.56464L11.158 6.13523C11.3595 5.94637 11.6759 5.95657 11.8648 6.15803C12.0536 6.35949 12.0434 6.67591 11.842 6.86477L7.84197 10.6148C7.64964 10.7951 7.35036 10.7951 7.15803 10.6148L3.15803 6.86477C2.95657 6.67591 2.94637 6.35949 3.13523 6.15803Z",
      fill: "currentColor",
      fillRule: "evenodd",
      clipRule: "evenodd"
    })
  });
}
var Jc = {
  root: "m_e2f5cd4e",
  controls: "m_95e17d22",
  control: "m_80b4b171"
};
const oj = /^(0\.0*|-0(\.0*)?)$/, Bu = /^-?0\d+(\.\d+)?\.?$/, rj = /\.\d*0$/, lm = /^-?\d+\.$/;
function Zc(e) {
  return typeof e == "string" && e !== "" && !Number.isNaN(Number(e));
}
function xc(e) {
  return typeof e == "bigint";
}
function wc(e) {
  return typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : e === "" || Zc(e) && Number(e) < Number.MAX_SAFE_INTEGER;
}
function dm(e, t) {
  return e === "" || e === "-" || !t && e.startsWith("-") ? !1 : /^-?\d+$/.test(e);
}
function jc(e, t) {
  return typeof e == "bigint" ? !0 : e === "" || dm(e, t);
}
function as(e) {
  if (!/^-?\d+$/.test(e)) return null;
  try {
    return BigInt(e);
  } catch {
    return null;
  }
}
function la(e) {
  if (typeof e == "bigint") return e;
  if (typeof e == "number" && Number.isFinite(e) && Number.isInteger(e)) return BigInt(e);
}
function Na(e, t, n) {
  return t !== void 0 && e < t ? t : n !== void 0 && e > n ? n : e;
}
function sj(e) {
  return e.toString().replace(".", "").length;
}
function aj(e, t) {
  return (typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : !Number.isNaN(Number(e))) && !Number.isNaN(e) && sj(t) < 14 && t !== "";
}
function ij(e, t, n) {
  return e === void 0 ? !0 : (t === void 0 || e >= t) && (n === void 0 || e <= n);
}
const Sc = {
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
}, um = We((e, { size: t }) => ({ controls: { "--ni-chevron-size": Qe(t, "ni-chevron-size") } }));
function Vu(e, t) {
  return t ? `${e}.` : e;
}
function cj(e, t) {
  const n = lm.test(e), o = t.trim ? e.replace(/^0+(?=\d)/, "") : e, r = parseFloat(o);
  if (Number.isNaN(r)) return o;
  if (!t.clamp) return t.trim ? Vu(r, n) : e;
  const s = r > Number.MAX_SAFE_INTEGER && t.max !== void 0 ? t.max : fo(r, t.min, t.max);
  return !t.trim && s === r ? e : Vu(s, n);
}
function lj(e, t) {
  if (e === "" || e === "-") return e;
  const n = as(e);
  return n === null ? e : t.clampBehavior === "blur" ? Na(n, t.min, t.max) : n;
}
const Cr = wo((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "NumberInput"
  ], Sc, e), { className: n, classNames: o, styles: r, unstyled: s, vars: a, onChange: c, onValueChange: l, value: d, defaultValue: f, max: p, min: h, step: v, hideControls: g, rightSection: b, isAllowed: x, clampBehavior: w, onBlur: C, allowDecimal: j, decimalScale: k, onKeyDown: R, onKeyDownCapture: $, handlersRef: z, startValue: E, disabled: A, rightSectionPointerEvents: P, allowNegative: _, readOnly: O, size: B, rightSectionWidth: D, stepHoldInterval: V, stepHoldDelay: I, allowLeadingZeros: N, withKeyboardEvents: M, trimLeadingZeroesOnBlur: T, allowedDecimalSeparators: F, selectAllOnFocus: H, onMinReached: L, onMaxReached: q, onFocus: X, attributes: ne, ref: se, ...ue } = t, fe = _ ?? !0, Ne = N ?? !0, te = Fe({
    name: "NumberInput",
    classes: Jc,
    props: t,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: ne,
    vars: a,
    varsResolver: um
  }), { resolvedClassNames: G, resolvedStyles: ce } = Ci({
    classNames: o,
    styles: r,
    props: t
  }), he = m.useRef(xc(d) || xc(f) ? "bigint" : "number");
  xc(d) ? he.current = "bigint" : typeof d == "number" && (he.current = "number");
  const ve = he.current === "bigint", [ee, K] = yt({
    value: d,
    defaultValue: f,
    finalValue: "",
    onChange: c
  }), U = I !== void 0 && V !== void 0, Y = m.useRef(null), oe = m.useRef(null), Pe = m.useRef(0), $e = typeof h == "number" ? h : void 0, we = typeof p == "number" ? p : void 0, ke = typeof v == "number" ? v : Sc.step, st = typeof E == "number" ? E : Sc.startValue, _e = la(h), Se = la(p), wt = la(v) ?? BigInt(1), ze = la(E) ?? BigInt(0), tt = (Q) => !dm(Q, fe) || Ne && Bu.test(Q) ? Q : as(Q) ?? Q, vn = (Q) => {
    const le = Number(Q);
    return Number.isSafeInteger(le) ? le : void 0;
  }, At = (Q, le) => {
    le.source === "event" && K(ve ? tt(Q.value) : aj(Q.floatValue, Q.value) && !oj.test(Q.value) && !(Ne && Bu.test(Q.value)) && !rj.test(Q.value) && !lm.test(Q.value) ? Q.floatValue : Q.value), l?.(Q, le);
  }, on = (Q) => {
    const le = String(Q).match(/(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/);
    return le ? Math.max(0, (le[1] ? le[1].length : 0) - (le[2] ? +le[2] : 0)) : 0;
  }, Lt = (Q) => {
    Y.current && typeof Q < "u" && Y.current.setSelectionRange(Q, Q);
  }, eo = m.useRef(Vc);
  eo.current = () => {
    if (ve) {
      if (!jc(ee, fe)) return;
      let Je;
      const qe = ee;
      if (typeof qe == "bigint") {
        const Ye = qe + wt;
        Se !== void 0 && Ye > Se && q?.(), Je = Se !== void 0 && Ye > Se ? Se : Ye;
      } else if (typeof qe == "string" && qe !== "") {
        const Ye = as(qe);
        if (Ye === null) return;
        const $t = Ye + wt;
        Se !== void 0 && $t > Se && q?.(), Je = Se !== void 0 && $t > Se ? Se : $t;
      } else Je = Na(ze, _e, Se);
      const Te = Je.toString();
      K(Je), l?.({
        floatValue: vn(Je),
        formattedValue: Te,
        value: Te
      }, { source: "increment" }), setTimeout(() => Lt(Y.current?.value.length), 0);
      return;
    }
    if (!wc(ee)) return;
    let Q;
    const le = on(ee), ht = on(ke), Gt = Math.max(le, ht), Ae = 10 ** Gt;
    if (!Zc(ee) && (typeof ee != "number" || Number.isNaN(ee))) Q = fo(st, $e, we);
    else if (we !== void 0) {
      const Je = (Math.round(Number(ee) * Ae) + Math.round(ke * Ae)) / Ae;
      Je > we && q?.(), Q = Je <= we ? Je : we;
    } else Q = (Math.round(Number(ee) * Ae) + Math.round(ke * Ae)) / Ae;
    const Be = Q.toFixed(Gt);
    K(parseFloat(Be)), l?.({
      floatValue: parseFloat(Be),
      formattedValue: Be,
      value: Be
    }, { source: "increment" }), setTimeout(() => Lt(Y.current?.value.length), 0);
  };
  const to = m.useRef(Vc);
  to.current = () => {
    if (ve) {
      if (!jc(ee, fe)) return;
      let qe;
      const Te = _e !== void 0 ? _e : fe ? void 0 : BigInt(0), Ye = ee;
      if (typeof Ye == "bigint") {
        const rn = Ye - wt;
        Te !== void 0 && rn < Te && L?.(), qe = Te !== void 0 && rn < Te ? Te : rn;
      } else if (typeof Ye == "string" && Ye !== "") {
        const rn = as(Ye);
        if (rn === null) return;
        const Zo = rn - wt;
        Te !== void 0 && Zo < Te && L?.(), qe = Te !== void 0 && Zo < Te ? Te : Zo;
      } else qe = Na(ze, Te, Se);
      const $t = qe.toString();
      K(qe), l?.({
        floatValue: vn(qe),
        formattedValue: $t,
        value: $t
      }, { source: "decrement" }), setTimeout(() => Lt(Y.current?.value.length), 0);
      return;
    }
    if (!wc(ee)) return;
    let Q;
    const le = $e !== void 0 ? $e : fe ? Number.MIN_SAFE_INTEGER : 0, ht = on(ee), Gt = on(ke), Ae = Math.max(ht, Gt), Be = 10 ** Ae;
    if (!Zc(ee) && typeof ee != "number" || Number.isNaN(ee)) Q = fo(st, le, we);
    else {
      const qe = (Math.round(Number(ee) * Be) - Math.round(ke * Be)) / Be;
      le !== void 0 && qe < le && L?.(), Q = le !== void 0 && qe < le ? le : qe;
    }
    const Je = Q.toFixed(Ae);
    K(parseFloat(Je)), l?.({
      floatValue: parseFloat(Je),
      formattedValue: Je,
      value: Je
    }, { source: "decrement" }), setTimeout(() => Lt(Y.current?.value.length), 0);
  };
  const at = (Q) => {
    const le = Q.clipboardData.getData("text"), ht = ue.decimalSeparator || ".", Gt = ue.thousandSeparator === !0 ? "," : ue.thousandSeparator === !1 ? void 0 : ue.thousandSeparator, Ae = nj(le, {
      decimalSeparator: ht,
      thousandSeparator: Gt,
      allowedDecimalSeparators: F || [".", ","],
      thousandsGroupStyle: ue.thousandsGroupStyle
    });
    if (Ae !== le) {
      Q.preventDefault();
      const Be = Y.current;
      if (Be) {
        const Je = Be.selectionStart ?? 0, qe = Be.selectionEnd ?? 0, Te = Be.value, Ye = Te.substring(0, Je) + Ae + Te.substring(qe);
        Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set?.call(Be, Ye), Be.dispatchEvent(new Event("change", { bubbles: !0 }));
        const $t = Je + Ae.length;
        setTimeout(() => Lt(ej(Ye, $t, Be.value, ht)), 0);
      }
    }
    ue.onPaste?.(Q);
  }, Kt = (Q) => {
    R?.(Q), !(O || !M) && (Q.key === "ArrowUp" && (Q.preventDefault(), eo.current?.()), Q.key === "ArrowDown" && (Q.preventDefault(), to.current?.()));
  }, Co = (Q) => {
    if ($?.(Q), Q.key === "Backspace") {
      const le = Y.current;
      le && le.selectionStart === 0 && le.selectionStart === le.selectionEnd && (Q.preventDefault(), window.setTimeout(() => Lt(0), 0));
    }
  }, Jo = (Q) => {
    H && window.setTimeout(() => Y.current?.select(), 0), X?.(Q);
  }, Eo = (Q) => {
    let le = ee;
    ve ? (w === "blur" && typeof le == "bigint" && (le = Na(le, _e, Se)), T && typeof le == "string" && (le = lj(le, {
      min: _e,
      max: Se,
      clampBehavior: w
    }))) : typeof le == "number" ? w === "blur" && (le = fo(le, $e, we)) : typeof le == "string" && (le = cj(le, {
      min: $e,
      max: we,
      trim: !!T && on(le) < 15,
      clamp: w === "blur"
    })), ee !== le && K(le), C?.(Q);
  };
  Qf(z, {
    increment: eo.current,
    decrement: to.current
  });
  const En = (Q) => {
    Q ? eo.current?.() : to.current?.(), Pe.current += 1;
  }, W = (Q) => {
    if (En(Q), U) {
      const le = typeof V == "number" ? V : V(Pe.current);
      oe.current = window.setTimeout(() => W(Q), le);
    }
  }, xe = (Q, le) => {
    Q.preventDefault(), Y.current?.focus(), En(le), U && (oe.current = window.setTimeout(() => W(le), I));
  }, Oe = () => {
    oe.current && window.clearTimeout(oe.current), oe.current = null, Pe.current = 0;
  }, Nn = /* @__PURE__ */ i.jsxs("div", {
    ...te("controls"),
    children: [/* @__PURE__ */ i.jsx(wn, {
      ...te("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: A || typeof ee == "number" && we !== void 0 && ee >= we || typeof ee == "bigint" && Se !== void 0 && ee >= Se,
      mod: { direction: "up" },
      onMouseDown: (Q) => Q.preventDefault(),
      onPointerDown: (Q) => {
        xe(Q, !0);
      },
      onPointerUp: Oe,
      onPointerLeave: Oe,
      children: /* @__PURE__ */ i.jsx(_u, { direction: "up" })
    }), /* @__PURE__ */ i.jsx(wn, {
      ...te("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: A || typeof ee == "number" && $e !== void 0 && ee <= $e || typeof ee == "bigint" && _e !== void 0 && ee <= _e,
      mod: { direction: "down" },
      onMouseDown: (Q) => Q.preventDefault(),
      onPointerDown: (Q) => {
        xe(Q, !1);
      },
      onPointerUp: Oe,
      onPointerLeave: Oe,
      children: /* @__PURE__ */ i.jsx(_u, { direction: "down" })
    })]
  });
  return /* @__PURE__ */ i.jsx(Ut, {
    component: Q0,
    allowNegative: _,
    className: qn(Jc.root, n),
    size: B,
    ...ue,
    inputMode: ve ? "numeric" : "decimal",
    readOnly: O,
    disabled: A,
    value: typeof ee == "bigint" ? ee.toString() : ee,
    getInputRef: rt(se, Y),
    onValueChange: At,
    rightSection: g || O || !(ve ? jc(ee, fe) : wc(ee)) ? b : b || Nn,
    classNames: G,
    styles: ce,
    unstyled: s,
    __staticSelector: "NumberInput",
    decimalScale: ve ? 0 : j ? k : 0,
    onPaste: at,
    onFocus: Jo,
    onKeyDown: Kt,
    onKeyDownCapture: Co,
    rightSectionPointerEvents: P ?? (A ? "none" : void 0),
    rightSectionWidth: D ?? `var(--ni-right-section-width-${B || "sm"})`,
    allowLeadingZeros: N,
    allowedDecimalSeparators: F,
    onBlur: Eo,
    attributes: ne,
    isAllowed: (Q) => {
      if (!(!x || x(Q))) return !1;
      if (w !== "strict") return !0;
      if (!ve) return ij(Q.floatValue, $e, we);
      if (Q.value === "" || Q.value === "-") return !0;
      const le = as(Q.value);
      return le === null ? !0 : (_e === void 0 || le >= _e) && (Se === void 0 || le <= Se);
    }
  });
});
Cr.classes = {
  ...Ut.classes,
  ...Jc
};
Cr.varsResolver = um;
Cr.displayName = "@mantine/core/NumberInput";
const vd = m.createContext(null), bd = wo(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, name: c, readOnly: l, disabled: d, ...f } = ie("RadioGroup", null, e), p = en(c), [h, v] = yt({
    value: t,
    defaultValue: n,
    finalValue: "",
    onChange: o
  }), g = (b) => !l && v(typeof b == "string" ? b : b.currentTarget.value);
  return /* @__PURE__ */ i.jsx(vd, {
    value: {
      value: h,
      onChange: g,
      size: r,
      name: p,
      disabled: d
    },
    children: /* @__PURE__ */ i.jsx(Zt.Wrapper, {
      size: r,
      ...s,
      ...f,
      labelElement: "div",
      __staticSelector: "RadioGroup",
      children: /* @__PURE__ */ i.jsx(Th, {
        role: "radiogroup",
        children: a
      })
    })
  });
}));
bd.classes = Zt.Wrapper.classes;
bd.displayName = "@mantine/core/RadioGroup";
var fm = { card: "m_9dc8ae12" };
const pm = m.createContext(null), dj = { withBorder: !0 }, hm = We((e, { radius: t }) => ({ card: { "--card-radius": Mt(t) } })), Ui = ye((e) => {
  const t = ie("RadioCard", dj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, checked: l, mod: d, withBorder: f, value: p, onClick: h, name: v, onKeyDown: g, attributes: b, ...x } = t, w = Fe({
    name: "RadioCard",
    classes: fm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: c,
    varsResolver: hm,
    rootSelector: "card"
  }), { dir: C } = mi(), j = m.use(vd), k = typeof l == "boolean" ? l : j?.value === p || !1, R = v || j?.name, $ = (z) => {
    if (g?.(z), !!R && [
      "ArrowDown",
      "ArrowUp",
      "ArrowLeft",
      "ArrowRight"
    ].includes(z.nativeEvent.code)) {
      z.preventDefault();
      const E = Array.from(document.querySelectorAll(`[role="radio"][name="${R}"]`)), A = E.findIndex((O) => O === z.target), P = A + 1 >= E.length ? 0 : A + 1, _ = A - 1 < 0 ? E.length - 1 : A - 1;
      z.nativeEvent.code === "ArrowDown" && (E[P].focus(), E[P].click()), z.nativeEvent.code === "ArrowUp" && (E[_].focus(), E[_].click()), z.nativeEvent.code === "ArrowLeft" && (E[C === "ltr" ? _ : P].focus(), E[C === "ltr" ? _ : P].click()), z.nativeEvent.code === "ArrowRight" && (E[C === "ltr" ? P : _].focus(), E[C === "ltr" ? P : _].click());
    }
  };
  return /* @__PURE__ */ i.jsx(pm, {
    value: { checked: k },
    children: /* @__PURE__ */ i.jsx(wn, {
      mod: [{
        "with-border": f,
        checked: k
      }, d],
      ...w("card"),
      ...x,
      role: "radio",
      "aria-checked": k,
      name: R,
      onClick: (z) => {
        h?.(z), j?.onChange(p || "");
      },
      onKeyDown: $
    })
  });
});
Ui.displayName = "@mantine/core/RadioCard";
Ui.classes = fm;
Ui.varsResolver = hm;
var mm = {
  indicator: "m_717d7ff6",
  icon: "m_3e4da632",
  "indicator--outline": "m_2980836c"
};
const uj = { icon: ep }, gm = We((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const c = ki({
    color: n || e.primaryColor,
    theme: e
  }), l = c.isThemeColor && c.shade === void 0 ? `var(--mantine-color-${c.color}-outline)` : c.color;
  return { indicator: {
    "--radio-size": Qe(o, "radio-size"),
    "--radio-radius": t === void 0 ? void 0 : Mt(t),
    "--radio-color": s === "outline" ? l : mt(n, e),
    "--radio-icon-size": typeof o == "number" ? `calc(${Qe(o, "radio-size")} * 0.4)` : Qe(o, "radio-icon-size"),
    "--radio-icon-color": r ? mt(r, e) : zs(a, e) ? Vr({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), Wi = ye((e) => {
  const t = ie("RadioIndicator", uj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, icon: l, radius: d, color: f, iconColor: p, autoContrast: h, checked: v, mod: g, variant: b, disabled: x, attributes: w, ...C } = t, j = Fe({
    name: "RadioIndicator",
    classes: mm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: w,
    vars: c,
    varsResolver: gm,
    rootSelector: "indicator"
  }), k = m.use(pm), R = typeof v == "boolean" ? v : k?.checked || !1;
  return /* @__PURE__ */ i.jsx(ae, {
    ...j("indicator", { variant: b }),
    variant: b,
    mod: [{
      checked: R,
      disabled: x
    }, g],
    ...C,
    children: /* @__PURE__ */ i.jsx(l, { ...j("icon") })
  });
});
Wi.displayName = "@mantine/core/RadioIndicator";
Wi.classes = mm;
Wi.varsResolver = gm;
var vm = {
  root: "m_f3f1af94",
  inner: "m_89c4f5e4",
  icon: "m_f3ed6b2b",
  radio: "m_8a3dbb89",
  "radio--outline": "m_1bfe9d39"
};
const fj = {
  labelPosition: "right",
  withErrorStyles: !0
}, bm = We((e, { size: t, radius: n, color: o, iconColor: r, variant: s, autoContrast: a }) => {
  const c = ki({
    color: o || e.primaryColor,
    theme: e
  }), l = c.isThemeColor && c.shade === void 0 ? `var(--mantine-color-${c.color}-outline)` : c.color;
  return { root: {
    "--radio-size": Qe(t, "radio-size"),
    "--radio-radius": n === void 0 ? void 0 : Mt(n),
    "--radio-color": s === "outline" ? l : mt(o, e),
    "--radio-icon-color": r ? mt(r, e) : zs(a, e) ? Vr({
      color: o,
      theme: e,
      autoContrast: a
    }) : void 0,
    "--radio-icon-size": Qe(t, "radio-icon-size")
  } };
}), bo = ye((e) => {
  const t = ie("Radio", fj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, id: l, size: d, label: f, labelPosition: p, description: h, error: v, radius: g, color: b, variant: x, disabled: w, wrapperProps: C, icon: j = ep, rootRef: k, iconColor: R, onChange: $, mod: z, attributes: E, withErrorStyles: A, checked: P, ..._ } = t, O = Fe({
    name: "Radio",
    classes: vm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: E,
    vars: c,
    varsResolver: bm
  }), B = m.use(vd), D = B?.size ?? d, V = t.size ? d : D, { styleProps: I, rest: N } = Ip(_), M = en(l), T = [
    h ? `${M}-description` : void 0,
    v && typeof v != "boolean" ? `${M}-error` : void 0,
    N["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, F = B ? B.value === N.value : void 0, H = {
    checked: F ?? P,
    name: N.name ?? B?.name,
    onChange: (L) => {
      B?.onChange(L), $?.(L);
    },
    disabled: B?.disabled ?? w
  };
  return /* @__PURE__ */ i.jsx(ud, {
    ...O("root"),
    __staticSelector: "Radio",
    __stylesApiProps: t,
    id: M,
    size: V,
    labelPosition: p,
    label: f,
    description: h,
    error: v,
    disabled: H.disabled,
    classNames: n,
    styles: s,
    unstyled: a,
    "data-checked": (F ?? P) || void 0,
    variant: x,
    ref: k,
    mod: z,
    attributes: E,
    ...I,
    ...C,
    children: /* @__PURE__ */ i.jsxs(ae, {
      ...O("inner"),
      mod: { "label-position": p },
      children: [/* @__PURE__ */ i.jsx(ae, {
        ...O("radio", {
          focusable: !0,
          variant: x
        }),
        ...N,
        ...H,
        component: "input",
        mod: {
          error: !!v,
          "with-error-styles": A
        },
        id: M,
        type: "radio",
        "aria-describedby": T
      }), /* @__PURE__ */ i.jsx(j, {
        ...O("icon"),
        "aria-hidden": !0
      })]
    })
  });
});
bo.classes = vm;
bo.varsResolver = bm;
bo.displayName = "@mantine/core/Radio";
bo.Group = bd;
bo.Card = Ui;
bo.Indicator = Wi;
function pj({ offset: e, position: t, defaultOpened: n }) {
  const [o, r] = m.useState(n), s = m.useRef(null), { x: a, y: c, elements: l, refs: d, update: f, placement: p } = tp({
    placement: t,
    middleware: [np({
      crossAxis: !0,
      padding: 5,
      rootBoundary: "document"
    })]
  }), h = p.includes("right") ? e : t.includes("left") ? e * -1 : 0, v = p.includes("bottom") ? e : t.includes("top") ? e * -1 : 0, g = m.useCallback(({ clientX: b, clientY: x }) => {
    !Number.isFinite(b) || !Number.isFinite(x) || d.setPositionReference({ getBoundingClientRect() {
      return {
        width: 0,
        height: 0,
        x: b,
        y: x,
        left: b + h,
        top: x + v,
        right: b,
        bottom: x
      };
    } });
  }, [l.reference]);
  return m.useEffect(() => {
    if (d.floating.current) {
      const b = s.current;
      b.addEventListener("mousemove", g);
      const x = ab(d.floating.current);
      return x.forEach((w) => {
        w.addEventListener("scroll", f);
      }), () => {
        b.removeEventListener("mousemove", g), x.forEach((w) => {
          w.removeEventListener("scroll", f);
        });
      };
    }
  }, [
    l.reference,
    d.floating.current,
    f,
    g,
    o
  ]), {
    handleMouseMove: g,
    x: a,
    y: c,
    opened: o,
    setOpened: r,
    boundaryRef: s,
    floating: d.setFloating
  };
}
var Ki = {
  tooltip: "m_1b3c8819",
  arrow: "m_f898399f"
};
const hj = {
  refProp: "ref",
  withinPortal: !0,
  offset: 10,
  position: "right",
  zIndex: Ho("popover")
}, ym = We((e, { radius: t, color: n }) => ({ tooltip: {
  "--tooltip-radius": t === void 0 ? void 0 : Mt(t),
  "--tooltip-bg": n ? mt(n, e) : void 0,
  "--tooltip-color": n ? "var(--mantine-color-white)" : void 0
} })), Gi = ye((e) => {
  const t = ie("TooltipFloating", hj, e), { children: n, refProp: o, withinPortal: r, style: s, className: a, classNames: c, styles: l, unstyled: d, radius: f, color: p, label: h, offset: v, position: g, multiline: b, zIndex: x, disabled: w, defaultOpened: C, variant: j, vars: k, portalProps: R, attributes: $, ref: z, ...E } = t, A = Uo(), P = Fe({
    name: "TooltipFloating",
    props: t,
    classes: Ki,
    className: a,
    style: s,
    classNames: c,
    styles: l,
    unstyled: d,
    attributes: $,
    rootSelector: "tooltip",
    vars: k,
    varsResolver: ym
  }), { handleMouseMove: _, x: O, y: B, opened: D, boundaryRef: V, floating: I, setOpened: N } = pj({
    offset: v,
    position: g,
    defaultOpened: C
  }), M = gi(n);
  if (!M) throw new Error("[@mantine/core] Tooltip.Floating component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const T = rt(V, Ml(M), z), F = M.props, H = (q) => {
    F.onMouseEnter?.(q), _(q), N(!0);
  }, L = (q) => {
    F.onMouseLeave?.(q), N(!1);
  };
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [/* @__PURE__ */ i.jsx(Oa, {
    ...R,
    withinPortal: r,
    children: /* @__PURE__ */ i.jsx(ae, {
      ...E,
      ...P("tooltip", { style: {
        ...Ya(s, A),
        zIndex: x,
        display: !w && D ? "block" : "none",
        top: Number.isFinite(B) ? Math.round(B) : "",
        left: Number.isFinite(O) ? Math.round(O) : ""
      } }),
      variant: j,
      ref: I,
      mod: { multiline: b },
      children: h
    })
  }), m.cloneElement(M, {
    ...F,
    [o]: T,
    onMouseEnter: H,
    onMouseLeave: L
  })] });
});
Gi.classes = Ki;
Gi.varsResolver = ym;
Gi.displayName = "@mantine/core/TooltipFloating";
const xm = m.createContext({ withinGroup: !1 }), mj = {
  openDelay: 0,
  closeDelay: 0
};
function yd(e) {
  const { openDelay: t, closeDelay: n, children: o } = ie("TooltipGroup", mj, e);
  return /* @__PURE__ */ i.jsx(xm, {
    value: { withinGroup: !0 },
    children: /* @__PURE__ */ i.jsx(ib, {
      delay: {
        open: t,
        close: n
      },
      children: o
    })
  });
}
yd.displayName = "@mantine/core/TooltipGroup";
yd.extend = (e) => e;
function gj(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function vj(e) {
  const t = gj(e.middlewares), n = [mb(e.offset)];
  return t.shift && n.push(np(typeof t.shift == "boolean" ? { padding: 8 } : {
    padding: 8,
    ...t.shift
  })), t.flip && n.push(typeof t.flip == "boolean" ? ou() : ou(t.flip)), n.push(gb({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), t.inline ? n.push(typeof t.inline == "boolean" ? fc() : fc(t.inline)) : e.inline && n.push(fc()), n;
}
function bj(e) {
  const [t, n] = m.useState(e.defaultOpened), o = typeof e.opened == "boolean" ? e.opened : t, r = m.use(xm).withinGroup, s = en(), a = m.useCallback((R) => {
    n(R), R && x(s);
  }, [s]), { x: c, y: l, context: d, refs: f, placement: p, middlewareData: { arrow: { x: h, y: v } = {} } } = tp({
    strategy: e.strategy,
    placement: e.position,
    open: o,
    onOpenChange: a,
    middleware: vj(e),
    whileElementsMounted: vb
  }), { delay: g, currentId: b, setCurrentId: x } = cb(d, { id: s }), { getReferenceProps: w, getFloatingProps: C } = lb([
    db(d, {
      enabled: e.events?.hover,
      delay: r ? g : {
        open: e.openDelay,
        close: e.closeDelay
      },
      mouseOnly: !e.events?.touch,
      handleClose: e.interactive ? ub() : null
    }),
    fb(d, {
      enabled: e.events?.focus,
      visibleOnly: !0
    }),
    pb(d, { role: "tooltip" }),
    hb(d, { enabled: typeof e.opened > "u" })
  ]), j = m.useRef(p);
  ji(() => {
    j.current !== p && (j.current = p, e.onPositionChange?.(p));
  }, [p]);
  const k = o && b && b !== s;
  return {
    x: c,
    y: l,
    arrowX: h,
    arrowY: v,
    reference: f.setReference,
    floating: f.setFloating,
    getFloatingProps: C,
    getReferenceProps: w,
    isGroupPhase: k,
    opened: o,
    placement: p
  };
}
const yj = {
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
  zIndex: Ho("popover"),
  middlewares: {
    flip: !0,
    shift: !0,
    inline: !1
  }
}, wm = We((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
  const s = e.variantColorResolver({
    theme: e,
    color: n || e.primaryColor,
    autoContrast: r,
    variant: o || "filled"
  });
  return { tooltip: {
    "--tooltip-radius": t === void 0 ? void 0 : Mt(t),
    "--tooltip-bg": n ? s.background : void 0,
    "--tooltip-color": n ? s.color : void 0
  } };
}), Ko = ye((e) => {
  const t = ie("Tooltip", yj, e), { children: n, position: o, refProp: r, label: s, openDelay: a, closeDelay: c, onPositionChange: l, opened: d, defaultOpened: f, withinPortal: p, radius: h, color: v, classNames: g, styles: b, unstyled: x, style: w, className: C, withArrow: j, arrowSize: k, arrowOffset: R, arrowRadius: $, arrowPosition: z, offset: E, transitionProps: A, multiline: P, events: _, interactive: O, zIndex: B, disabled: D, onClick: V, onMouseEnter: I, onMouseLeave: N, inline: M, variant: T, keepMounted: F, vars: H, portalProps: L, mod: q, floatingStrategy: X, middlewares: ne, autoContrast: se, attributes: ue, target: fe, ref: Ne, ...te } = t, { dir: G } = mi(), ce = m.useRef(null), he = bj({
    position: bb(G, o),
    closeDelay: c,
    openDelay: a,
    onPositionChange: l,
    opened: d,
    defaultOpened: f,
    events: _,
    interactive: O,
    arrowRef: ce,
    arrowOffset: R,
    offset: typeof E == "number" ? E + (j ? k / 2 : 0) : E,
    inline: M,
    strategy: X,
    middlewares: ne
  });
  m.useEffect(() => {
    const we = fe instanceof HTMLElement ? fe : typeof fe == "string" ? document.querySelector(fe) : fe?.current || null;
    we && he.reference(we);
  }, [fe, he]);
  const ve = Fe({
    name: "Tooltip",
    props: t,
    classes: Ki,
    className: C,
    style: w,
    classNames: g,
    styles: b,
    unstyled: x,
    attributes: ue,
    rootSelector: "tooltip",
    vars: H,
    varsResolver: wm
  }), ee = gi(n);
  if (!fe && !ee) throw new Error("[@mantine/core] Tooltip component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const K = ve("tooltip"), U = O && !D && !!he.opened, Y = z === "merge" && j ? yb({
    position: he.placement,
    dir: G
  }) : void 0;
  if (fe) {
    const we = yu(A, {
      duration: 100,
      transition: "fade"
    });
    return /* @__PURE__ */ i.jsx(i.Fragment, { children: /* @__PURE__ */ i.jsx(Oa, {
      ...L,
      withinPortal: p,
      children: /* @__PURE__ */ i.jsx(Ua, {
        ...we,
        keepMounted: F,
        mounted: !D && !!he.opened,
        duration: he.isGroupPhase ? 10 : we.duration,
        children: (ke) => /* @__PURE__ */ i.jsxs(ae, {
          ...te,
          "data-fixed": X === "fixed" || void 0,
          variant: T,
          mod: [{
            multiline: P,
            interactive: U
          }, q],
          ...K,
          ...he.getFloatingProps({
            ref: he.floating,
            className: K.className,
            style: {
              ...K.style,
              ...ke,
              ...Y,
              zIndex: B,
              top: he.y ?? 0,
              left: he.x ?? 0
            }
          }),
          children: [s, /* @__PURE__ */ i.jsx(ru, {
            ref: ce,
            arrowX: he.arrowX,
            arrowY: he.arrowY,
            visible: j,
            position: he.placement,
            arrowSize: k,
            arrowOffset: R,
            arrowRadius: $,
            arrowPosition: z,
            ...ve("arrow")
          })]
        })
      })
    }) });
  }
  const oe = ee.props, Pe = rt(he.reference, Ml(ee), Ne), $e = yu(A, {
    duration: 100,
    transition: "fade"
  });
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [/* @__PURE__ */ i.jsx(Oa, {
    ...L,
    withinPortal: p,
    children: /* @__PURE__ */ i.jsx(Ua, {
      ...$e,
      keepMounted: F,
      mounted: !D && !!he.opened,
      duration: he.isGroupPhase ? 10 : $e.duration,
      children: (we) => /* @__PURE__ */ i.jsxs(ae, {
        ...te,
        "data-fixed": X === "fixed" || void 0,
        variant: T,
        mod: [{
          multiline: P,
          interactive: U
        }, q],
        ...he.getFloatingProps({
          ref: he.floating,
          className: ve("tooltip").className,
          style: {
            ...ve("tooltip").style,
            ...we,
            ...Y,
            zIndex: B,
            top: he.y ?? 0,
            left: he.x ?? 0
          }
        }),
        children: [s, /* @__PURE__ */ i.jsx(ru, {
          ref: ce,
          arrowX: he.arrowX,
          arrowY: he.arrowY,
          visible: j,
          position: he.placement,
          arrowSize: k,
          arrowOffset: R,
          arrowRadius: $,
          arrowPosition: z,
          ...ve("arrow")
        })]
      })
    })
  }), m.cloneElement(ee, he.getReferenceProps({
    onClick: V,
    onMouseEnter: I,
    onMouseLeave: N,
    onMouseMove: t.onMouseMove,
    onPointerDown: t.onPointerDown,
    onPointerEnter: t.onPointerEnter,
    ...oe,
    className: qn(C, oe.className),
    [r]: Pe
  }))] });
});
Ko.classes = Ki;
Ko.varsResolver = wm;
Ko.displayName = "@mantine/core/Tooltip";
Ko.Floating = Gi;
Ko.Group = yd;
var jm = {
  root: "m_cf365364",
  indicator: "m_9e182ccd",
  label: "m_1738fcb2",
  input: "m_1714d588",
  control: "m_69686b9b",
  innerLabel: "m_78882f40"
};
const xj = { withItemsBorders: !0 }, Sm = We((e, { radius: t, color: n, transitionDuration: o, size: r, transitionTimingFunction: s }) => ({ root: {
  "--sc-radius": t === void 0 ? void 0 : Mt(t),
  "--sc-color": n ? mt(n, e) : void 0,
  "--sc-shadow": n ? void 0 : "var(--mantine-shadow-xs)",
  "--sc-transition-duration": o === void 0 ? void 0 : `${o}ms`,
  "--sc-transition-timing-function": s,
  "--sc-padding": Qe(r, "sc-padding"),
  "--sc-font-size": Wa(r)
} })), yo = wo((e) => {
  const t = ie("SegmentedControl", xj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, data: l, value: d, defaultValue: f, onChange: p, size: h, name: v, disabled: g, readOnly: b, fullWidth: x, orientation: w, radius: C, color: j, transitionDuration: k, transitionTimingFunction: R, variant: $, autoContrast: z, withItemsBorders: E, mod: A, attributes: P, ref: _, ...O } = t, B = Fe({
    name: "SegmentedControl",
    props: t,
    classes: jm,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: P,
    vars: c,
    varsResolver: Sm
  }), D = Uo(), V = l.map((te) => Ix(te) ? {
    label: `${te}`,
    value: te
  } : te), I = Ex(), [N, M] = m.useState(hu()), [T, F] = m.useState(null), [H, L] = m.useState({}), q = (te, G) => {
    te === null || H[G] === te || (H[G] = te, L({ ...H }));
  }, [X, ne] = yt({
    value: d,
    defaultValue: f,
    finalValue: Array.isArray(l) ? V.find((te) => !te.disabled)?.value ?? l[0]?.value ?? null : null,
    onChange: p
  }), se = en(v), ue = V.map((te) => `${te.value}`), fe = V.map((te) => /* @__PURE__ */ m.createElement(ae, {
    ...B("control"),
    mod: {
      active: X === te.value,
      orientation: w
    },
    key: `${te.value}`
  }, /* @__PURE__ */ m.createElement("input", {
    ...B("input"),
    disabled: g || te.disabled,
    type: "radio",
    name: se,
    value: `${te.value}`,
    id: `${se}-${te.value}`,
    checked: X === te.value,
    onChange: () => !b && ne(te.value),
    "data-focus-ring": D.focusRing,
    key: `${te.value}-input`
  }), /* @__PURE__ */ m.createElement(ae, {
    component: "label",
    ...B("label"),
    mod: {
      active: X === te.value && !(g || te.disabled),
      disabled: g || te.disabled,
      "read-only": b
    },
    htmlFor: `${se}-${te.value}`,
    ref: (G) => q(G, `${te.value}`),
    __vars: { "--sc-label-color": j !== void 0 ? Vr({
      color: j,
      theme: D,
      autoContrast: z
    }) : void 0 },
    key: `${te.value}-label`
  }, /* @__PURE__ */ i.jsx("span", {
    ...B("innerLabel"),
    children: te.label
  })))), Ne = rt(_, F);
  return gu(() => {
    M(hu());
  }, [l.length]), gu(() => {
    L((te) => {
      const G = {};
      return ue.forEach((ce) => {
        ce in te && (G[ce] = te[ce]);
      }), Object.keys(G).length === Object.keys(te).length ? te : G;
    });
  }, [ue]), l.length === 0 ? null : /* @__PURE__ */ i.jsxs(ae, {
    ...B("root"),
    variant: $,
    size: h,
    ref: Ne,
    mod: [{
      "full-width": x,
      orientation: w,
      initialized: I,
      "with-items-borders": E
    }, A],
    ...O,
    role: "radiogroup",
    "data-disabled": g,
    children: [typeof X < "u" && /* @__PURE__ */ i.jsx(Ri, {
      target: H[`${X}`],
      parent: T,
      component: "span",
      transitionDuration: "var(--sc-transition-duration)",
      ...B("indicator")
    }, N), fe]
  });
});
yo.classes = jm;
yo.varsResolver = Sm;
yo.displayName = "@mantine/core/SegmentedControl";
const wj = {
  size: "sm",
  withCheckIcon: !0,
  allowDeselect: !0,
  checkIconPosition: "left",
  openOnFocus: !0
}, hr = wo((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "Select"
  ], wj, e), { classNames: n, styles: o, unstyled: r, vars: s, dropdownOpened: a, defaultDropdownOpened: c, onDropdownClose: l, onDropdownOpen: d, onFocus: f, onBlur: p, onClick: h, onChange: v, data: g, value: b, defaultValue: x, selectFirstOptionOnChange: w, selectFirstOptionOnDropdownOpen: C, onOptionSubmit: j, comboboxProps: k, readOnly: R, disabled: $, filter: z, limit: E, withScrollArea: A, maxDropdownHeight: P, floatingHeight: _, size: O, searchable: B, rightSection: D, checkIconPosition: V, withCheckIcon: I, withAlignedLabels: N, nothingFoundMessage: M, name: T, form: F, searchValue: H, defaultSearchValue: L, onSearchChange: q, allowDeselect: X, error: ne, rightSectionPointerEvents: se, id: ue, clearable: fe, clearSectionMode: Ne, clearButtonProps: te, hiddenInputProps: G, renderOption: ce, onClear: he, autoComplete: ve, scrollAreaProps: ee, __defaultRightSection: K, __clearSection: U, __clearable: Y, chevronColor: oe, autoSelectOnBlur: Pe, openOnFocus: $e, attributes: we, ...ke } = t, st = m.useMemo(() => xh(g), [g]), _e = m.useRef({}), Se = m.useMemo(() => wh(st), [st]), wt = en(ue), [ze, tt, vn] = yt({
    value: b,
    defaultValue: x,
    finalValue: null,
    onChange: v
  }), At = ze != null ? `${ze}` in Se ? Se[`${ze}`] : _e.current[`${ze}`] : void 0, on = jx(At), [Lt, eo, to] = yt({
    value: H,
    defaultValue: L,
    finalValue: At ? At.label : "",
    onChange: q
  }), at = cd({
    opened: a,
    defaultOpened: c,
    onDropdownOpen: () => {
      d?.(), C ? at.selectFirstOption() : at.updateSelectedOptionIndex("active", { scrollIntoView: !0 });
    },
    onDropdownClose: () => {
      l?.(), setTimeout(at.resetSelectedOption, 0);
    }
  }), Kt = (W) => {
    eo(W), at.resetSelectedOption();
  }, { resolvedClassNames: Co, resolvedStyles: Jo } = Ci({
    props: t,
    styles: o,
    classNames: n
  });
  m.useEffect(() => {
    w && at.selectFirstOption();
  }, [w, Lt]), m.useEffect(() => {
    b === null && Kt(""), b != null && At && (on?.value !== At.value || on?.label !== At.label) && Kt(At.label);
  }, [b, At]), m.useEffect(() => {
    !vn && !to && Kt(ze != null ? `${ze}` in Se ? Se[`${ze}`]?.label : _e.current[`${ze}`]?.label || "" : "");
  }, [Se, ze]), m.useEffect(() => {
    ze && `${ze}` in Se && (_e.current[`${ze}`] = Se[`${ze}`]);
  }, [Se, ze]);
  const Eo = /* @__PURE__ */ i.jsx(Ie.ClearButton, {
    ...te,
    onClear: () => {
      tt(null, null), Kt(""), he?.();
    }
  }), En = fe && ze != null && !$ && !R;
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [/* @__PURE__ */ i.jsxs(Ie, {
    store: at,
    __staticSelector: "Select",
    classNames: Co,
    styles: Jo,
    unstyled: r,
    readOnly: R,
    size: O,
    attributes: we,
    floatingHeight: _,
    keepMounted: Pe,
    onOptionSubmit: (W) => {
      j?.(W);
      const xe = X && `${Se[W].value}` == `${ze}` ? null : Se[W], Oe = xe ? xe.value : null;
      Oe !== ze && tt(Oe, xe), !vn && Kt(Oe != null && xe?.label || ""), at.closeDropdown();
    },
    ...k,
    children: [/* @__PURE__ */ i.jsx(Ie.Target, {
      targetType: B ? "input" : "button",
      autoComplete: ve,
      withExpandedAttribute: !0,
      children: /* @__PURE__ */ i.jsx(Ut, {
        id: wt,
        __defaultRightSection: /* @__PURE__ */ i.jsx(Ie.Chevron, {
          size: O,
          error: ne,
          unstyled: r,
          color: oe
        }),
        __clearSection: Eo,
        __clearable: En,
        __clearSectionMode: Ne,
        rightSection: D,
        rightSectionPointerEvents: se || "none",
        ...ke,
        size: O,
        __staticSelector: "Select",
        disabled: $,
        readOnly: R || !B,
        value: Lt,
        onChange: (W) => {
          if (s0(W)) {
            if (!R) {
              const xe = P0(Se, W.currentTarget.value);
              xe && `${xe.value}` != `${ze}` && (tt(xe.value, xe), !vn && Kt(xe.label));
            }
            return;
          }
          Kt(W.currentTarget.value), at.openDropdown(), w && at.selectFirstOption();
        },
        onFocus: (W) => {
          $e && B && at.openDropdown(), f?.(W);
        },
        onBlur: (W) => {
          Pe && at.clickSelectedOption(), at.closeDropdown();
          const xe = ze != null && (`${ze}` in Se ? Se[`${ze}`] : _e.current[`${ze}`]);
          Kt(xe && xe.label || ""), p?.(W);
        },
        onClick: (W) => {
          B ? at.openDropdown() : at.toggleDropdown(), h?.(W);
        },
        classNames: Co,
        styles: Jo,
        unstyled: r,
        pointer: !B,
        error: ne,
        attributes: we
      })
    }), /* @__PURE__ */ i.jsx(r0, {
      data: st,
      hidden: R || $,
      filter: z,
      search: Lt,
      limit: E,
      hiddenWhenEmpty: !M,
      withScrollArea: A,
      maxDropdownHeight: P,
      filterOptions: !!B && At?.label !== Lt,
      value: ze,
      checkIconPosition: V,
      withCheckIcon: I,
      withAlignedLabels: N,
      nothingFoundMessage: M,
      unstyled: r,
      labelId: ke.label ? `${wt}-label` : void 0,
      "aria-label": ke.label ? void 0 : ke["aria-label"],
      renderOption: ce,
      scrollAreaProps: ee
    })]
  }), /* @__PURE__ */ i.jsx(Ie.HiddenInput, {
    value: ze,
    name: T,
    form: F,
    disabled: $,
    ...G
  })] });
});
hr.classes = {
  ...Ut.classes,
  ...Ie.classes
};
hr.displayName = "@mantine/core/Select";
function km(e) {
  if (e !== void 0)
    return typeof e == "number" ? Ze(e) : e;
}
function jj({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = Uo(), c = t === void 0 ? e : t, l = o !== void 0, d = ql({
    "--sg-spacing-x": Ft(fr(e)),
    "--sg-spacing-y": Ft(fr(c)),
    "--sg-auto-rows": r,
    ...l ? { "--sg-min-col-width": km(o) } : { "--sg-cols": fr(n)?.toString() }
  }), f = ja(a.breakpoints).reduce((h, v) => (h[v] || (h[v] = {}), typeof e == "object" && e[v] !== void 0 && (h[v]["--sg-spacing-x"] = Ft(e[v])), typeof c == "object" && c[v] !== void 0 && (h[v]["--sg-spacing-y"] = Ft(c[v])), !l && typeof n == "object" && n[v] !== void 0 && (h[v]["--sg-cols"] = n[v]), h), {}), p = px(ja(f), a.breakpoints).filter((h) => ja(f[h.value]).length > 0).map((h) => ({
    query: `(min-width: ${a.breakpoints[h.value]})`,
    styles: f[h.value]
  }));
  return /* @__PURE__ */ i.jsx(Hl, {
    styles: d,
    media: p,
    selector: s
  });
}
function kc(e) {
  return typeof e == "object" && e !== null ? ja(e) : [];
}
function Sj(e) {
  return e.sort((t, n) => qa(t) - qa(n));
}
function kj({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o }) {
  return Sj(Array.from(/* @__PURE__ */ new Set([
    ...kc(e),
    ...kc(t),
    ...o !== void 0 ? [] : kc(n)
  ])));
}
function Cj({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = t === void 0 ? e : t, c = o !== void 0, l = ql({
    "--sg-spacing-x": Ft(fr(e)),
    "--sg-spacing-y": Ft(fr(a)),
    "--sg-auto-rows": r,
    ...c ? { "--sg-min-col-width": km(o) } : { "--sg-cols": fr(n)?.toString() }
  }), d = kj({
    spacing: e,
    verticalSpacing: t,
    cols: n,
    minColWidth: o
  }), f = d.reduce((h, v) => (h[v] || (h[v] = {}), typeof e == "object" && e[v] !== void 0 && (h[v]["--sg-spacing-x"] = Ft(e[v])), typeof a == "object" && a[v] !== void 0 && (h[v]["--sg-spacing-y"] = Ft(a[v])), !c && typeof n == "object" && n[v] !== void 0 && (h[v]["--sg-cols"] = n[v]), h), {}), p = d.map((h) => ({
    query: `simple-grid (min-width: ${h})`,
    styles: f[h]
  }));
  return /* @__PURE__ */ i.jsx(Hl, {
    styles: l,
    container: p,
    selector: s
  });
}
var Cm = {
  container: "m_925c2d2c",
  root: "m_2415a157"
};
const Ej = {
  cols: 1,
  spacing: "md",
  type: "media"
}, Dn = ye((e) => {
  const t = ie("SimpleGrid", Ej, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, cols: l, verticalSpacing: d, spacing: f, type: p, minColWidth: h, autoFlow: v, autoRows: g, attributes: b, ...x } = t, w = Fe({
    name: "SimpleGrid",
    classes: Cm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: c
  }), C = Rp(), j = h !== void 0 ? v || "auto-fill" : void 0;
  return p === "container" ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [/* @__PURE__ */ i.jsx(Cj, {
    ...t,
    selector: `.${C}`
  }), /* @__PURE__ */ i.jsx("div", {
    ...w("container"),
    children: /* @__PURE__ */ i.jsx(ae, {
      ...w("root", { className: C }),
      ...x,
      "data-auto-cols": j
    })
  })] }) : /* @__PURE__ */ i.jsxs(i.Fragment, { children: [/* @__PURE__ */ i.jsx(jj, {
    ...t,
    selector: `.${C}`
  }), /* @__PURE__ */ i.jsx(ae, {
    ...w("root", { className: C }),
    ...x,
    "data-auto-cols": j
  })] });
});
Dn.classes = Cm;
Dn.displayName = "@mantine/core/SimpleGrid";
const [Nj, Pj] = Gn("Table component was not found in the tree");
var Hs = {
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
function Tj(e, t) {
  if (!t) return;
  const n = {};
  return t.columnBorder && e.withColumnBorders && (n["data-with-column-border"] = !0), t.rowBorder && e.withRowBorders && (n["data-with-row-border"] = !0), t.striped && e.striped && (n["data-striped"] = e.striped), t.highlightOnHover && e.highlightOnHover && (n["data-hover"] = !0), t.captionSide && e.captionSide && (n["data-side"] = e.captionSide), t.stickyHeader && e.stickyHeader && (n["data-sticky"] = !0), n;
}
function Go(e, t) {
  const n = `Table${e.charAt(0).toUpperCase()}${e.slice(1)}`, o = ye((r) => {
    const s = ie(n, {}, r), { classNames: a, className: c, style: l, styles: d, ...f } = s, p = Pj();
    return /* @__PURE__ */ i.jsx(ae, {
      component: e,
      ...Tj(p, t),
      ...p.getStyles(e, {
        className: c,
        classNames: a,
        style: l,
        styles: d,
        props: s
      }),
      ...f
    });
  });
  return o.displayName = `@mantine/core/${n}`, o.classes = Hs, o;
}
const Qc = Go("th", { columnBorder: !0 }), Em = Go("td", { columnBorder: !0 }), Pa = Go("tr", {
  rowBorder: !0,
  striped: !0,
  highlightOnHover: !0
}), Nm = Go("thead", { stickyHeader: !0 }), Pm = Go("tbody"), Tm = Go("tfoot"), Rm = Go("caption", { captionSide: !0 }), Rj = { type: "scrollarea" }, Im = We((e, { minWidth: t, maxHeight: n, type: o }) => ({ scrollContainer: {
  "--table-min-width": Ze(t),
  "--table-max-height": Ze(n),
  "--table-overflow": o === "native" ? "auto" : void 0
} })), Yi = ye((e) => {
  const t = ie("TableScrollContainer", Rj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, children: l, minWidth: d, maxHeight: f, type: p, scrollAreaProps: h, attributes: v, ...g } = t, b = Fe({
    name: "TableScrollContainer",
    classes: Hs,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: v,
    vars: c,
    varsResolver: Im,
    rootSelector: "scrollContainer"
  });
  return /* @__PURE__ */ i.jsx(ae, {
    component: p === "scrollarea" ? kn : "div",
    ...p === "scrollarea" ? f ? {
      offsetScrollbars: "xy",
      ...h
    } : {
      offsetScrollbars: "x",
      ...h
    } : {},
    ...b("scrollContainer"),
    ...g,
    children: /* @__PURE__ */ i.jsx("div", {
      ...b("scrollContainerInner"),
      children: l
    })
  });
});
Yi.classes = Hs;
Yi.varsResolver = Im;
Yi.displayName = "@mantine/core/TableScrollContainer";
function xd({ data: e }) {
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    e.caption && /* @__PURE__ */ i.jsx(Rm, { children: e.caption }),
    e.head && /* @__PURE__ */ i.jsx(Nm, { children: /* @__PURE__ */ i.jsx(Pa, { children: e.head.map((t, n) => /* @__PURE__ */ i.jsx(Qc, { children: t }, n)) }) }),
    e.body && /* @__PURE__ */ i.jsx(Pm, { children: e.body.map((t, n) => /* @__PURE__ */ i.jsx(Pa, { children: t.map((o, r) => /* @__PURE__ */ i.jsx(Em, { children: o }, r)) }, n)) }),
    e.foot && /* @__PURE__ */ i.jsx(Tm, { children: /* @__PURE__ */ i.jsx(Pa, { children: e.foot.map((t, n) => /* @__PURE__ */ i.jsx(Qc, { children: t }, n)) }) })
  ] });
}
xd.displayName = "@mantine/core/TableDataRenderer";
const Ij = {
  withRowBorders: !0,
  verticalSpacing: 7
}, Mm = We((e, { layout: t, captionSide: n, horizontalSpacing: o, verticalSpacing: r, borderColor: s, stripedColor: a, highlightOnHoverColor: c, striped: l, highlightOnHover: d, stickyHeaderOffset: f, stickyHeader: p }) => ({ table: {
  "--table-layout": t,
  "--table-caption-side": n,
  "--table-horizontal-spacing": Ft(o),
  "--table-vertical-spacing": Ft(r),
  "--table-border-color": s ? mt(s, e) : void 0,
  "--table-striped-color": l && a ? mt(a, e) : void 0,
  "--table-highlight-on-hover-color": d && c ? mt(c, e) : void 0,
  "--table-sticky-header-offset": p ? Ze(f) : void 0
} })), bt = ye((e) => {
  const t = ie("Table", Ij, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, horizontalSpacing: l, verticalSpacing: d, captionSide: f, stripedColor: p, highlightOnHoverColor: h, striped: v, highlightOnHover: g, withColumnBorders: b, withRowBorders: x, withTableBorder: w, borderColor: C, layout: j, data: k, children: R, stickyHeader: $, stickyHeaderOffset: z, mod: E, tabularNums: A, attributes: P, ..._ } = t, O = Fe({
    name: "Table",
    props: t,
    className: o,
    style: r,
    classes: Hs,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: P,
    rootSelector: "table",
    vars: c,
    varsResolver: Mm,
    stable: !0
  }), B = v === !0 ? "odd" : v || void 0, D = f || "bottom", V = m.useMemo(() => ({
    getStyles: O,
    stickyHeader: $,
    striped: B,
    highlightOnHover: g,
    withColumnBorders: b,
    withRowBorders: x,
    captionSide: D
  }), [
    O,
    $,
    B,
    g,
    b,
    x,
    D
  ]);
  return /* @__PURE__ */ i.jsx(Nj, {
    value: V,
    children: /* @__PURE__ */ i.jsx(ae, {
      component: "table",
      mod: [{
        withTableBorder: w,
        tabularNums: A
      }, E],
      ...O("table"),
      ..._,
      children: R || !!k && /* @__PURE__ */ i.jsx(xd, { data: k })
    })
  });
});
bt.classes = Hs;
bt.varsResolver = Mm;
bt.displayName = "@mantine/core/Table";
bt.Td = Em;
bt.Th = Qc;
bt.Tr = Pa;
bt.Thead = Nm;
bt.Tbody = Pm;
bt.Tfoot = Tm;
bt.Caption = Rm;
bt.ScrollContainer = Yi;
bt.DataRenderer = xd;
const [Mj, wd] = Gn("Tabs component was not found in the tree");
var qs = {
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
const jd = ye((e) => {
  const t = ie("TabsList", null, e), { children: n, className: o, grow: r, justify: s, classNames: a, styles: c, style: l, mod: d, ...f } = t, p = wd();
  return /* @__PURE__ */ i.jsx(ae, {
    ...p.getStyles("list", {
      className: o,
      style: l,
      classNames: a,
      styles: c,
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
jd.classes = qs;
jd.displayName = "@mantine/core/TabsList";
const Sd = ye((e) => {
  const t = ie("TabsPanel", null, e), { children: n, className: o, value: r, classNames: s, styles: a, style: c, mod: l, keepMounted: d, ...f } = t, p = Pp(), h = wd();
  m.useEffect(() => (h.setMountedPanel(r, !0), () => {
    h.setMountedPanel(r, !1);
  }), [r]);
  const v = h.value === r, g = h.keepMounted || d, b = h.keepMountedMode !== "display-none", x = g && b && p !== "test" ? /* @__PURE__ */ i.jsx(m.Activity, {
    mode: v ? "visible" : "hidden",
    children: n
  }) : g || v ? n : null;
  return /* @__PURE__ */ i.jsx(ae, {
    ...h.getStyles("panel", {
      className: o,
      classNames: s,
      styles: a,
      style: [c, v ? void 0 : { display: "none" }],
      props: t
    }),
    mod: [{ orientation: h.orientation }, l],
    role: "tabpanel",
    id: h.getPanelId(r),
    "aria-labelledby": h.getTabId(r),
    ...f,
    children: x
  });
});
Sd.classes = qs;
Sd.displayName = "@mantine/core/TabsPanel";
const kd = ye((e) => {
  const t = ie("TabsTab", null, e), { className: n, children: o, rightSection: r, leftSection: s, value: a, onClick: c, onKeyDown: l, disabled: d, color: f, style: p, classNames: h, styles: v, vars: g, mod: b, tabIndex: x, ...w } = t, C = Uo(), { dir: j } = mi(), k = wd(), R = a === k.value, $ = (E) => {
    k.onChange(k.allowTabDeactivation && a === k.value ? null : a), c?.(E);
  }, z = {
    classNames: h,
    styles: v,
    props: t
  };
  return /* @__PURE__ */ i.jsxs(wn, {
    ...k.getStyles("tab", {
      className: n,
      style: p,
      variant: k.variant,
      ...z
    }),
    disabled: d,
    unstyled: k.unstyled,
    variant: k.variant,
    mod: [{
      active: R,
      disabled: d,
      orientation: k.orientation,
      inverted: k.inverted,
      placement: k.orientation === "vertical" && k.placement
    }, b],
    role: "tab",
    id: k.getTabId(a),
    "aria-selected": R,
    tabIndex: x !== void 0 ? x : R || k.value === null ? 0 : -1,
    "aria-controls": k.mountedPanels.current.has(a) ? k.getPanelId(a) : void 0,
    onClick: $,
    __vars: { "--tabs-color": f ? mt(f, C) : void 0 },
    onKeyDown: Yf({
      siblingSelector: '[role="tab"]',
      parentSelector: '[role="tablist"]',
      activateOnFocus: k.activateTabWithKeyboard,
      loop: k.loop,
      orientation: k.orientation || "horizontal",
      dir: j,
      onKeyDown: l
    }),
    ...w,
    children: [
      s && /* @__PURE__ */ i.jsx("span", {
        ...k.getStyles("tabSection", z),
        "data-position": "left",
        children: s
      }),
      o && /* @__PURE__ */ i.jsx("span", {
        ...k.getStyles("tabLabel", z),
        children: o
      }),
      r && /* @__PURE__ */ i.jsx("span", {
        ...k.getStyles("tabSection", z),
        "data-position": "right",
        children: r
      })
    ]
  });
});
kd.classes = qs;
kd.displayName = "@mantine/core/TabsTab";
const Hu = "Tabs.Tab or Tabs.Panel component was rendered with invalid value or without value", Aj = {
  keepMounted: !0,
  keepMountedMode: "activity",
  orientation: "horizontal",
  loop: !0,
  activateTabWithKeyboard: !0,
  variant: "default",
  placement: "left"
}, Am = We((e, { radius: t, color: n, autoContrast: o }) => ({ root: {
  "--tabs-radius": Mt(t),
  "--tabs-color": mt(n, e),
  "--tabs-text-color": zs(o, e) ? Vr({
    color: n,
    theme: e,
    autoContrast: o
  }) : void 0
} })), vt = ye((e) => {
  const t = ie("Tabs", Aj, e), { defaultValue: n, value: o, onChange: r, orientation: s, children: a, loop: c, id: l, activateTabWithKeyboard: d, allowTabDeactivation: f, variant: p, color: h, radius: v, inverted: g, placement: b, keepMounted: x, keepMountedMode: w, classNames: C, styles: j, unstyled: k, className: R, style: $, vars: z, autoContrast: E, mod: A, attributes: P, ..._ } = t, O = en(l), B = m.useRef(/* @__PURE__ */ new Set()), D = vx(), V = m.useCallback((T, F) => {
    const H = B.current;
    F && !H.has(T) ? (H.add(T), D()) : !F && H.has(T) && (H.delete(T), D());
  }, []), [I, N] = yt({
    value: o,
    defaultValue: n,
    finalValue: null,
    onChange: r
  }), M = Fe({
    name: "Tabs",
    props: t,
    classes: qs,
    className: R,
    style: $,
    classNames: C,
    styles: j,
    unstyled: k,
    attributes: P,
    vars: z,
    varsResolver: Am
  });
  return /* @__PURE__ */ i.jsx(Mj, {
    value: {
      placement: b,
      value: I,
      orientation: s,
      id: O,
      loop: c,
      activateTabWithKeyboard: d,
      getTabId: Ka(`${O}-tab`, Hu),
      getPanelId: Ka(`${O}-panel`, Hu),
      onChange: N,
      allowTabDeactivation: f,
      variant: p,
      color: h,
      radius: v,
      inverted: g,
      keepMounted: x,
      keepMountedMode: w,
      unstyled: k,
      getStyles: M,
      mountedPanels: B,
      setMountedPanel: V
    },
    children: /* @__PURE__ */ i.jsx(ae, {
      id: O,
      variant: p,
      mod: [{
        orientation: s,
        inverted: s === "horizontal" && g,
        placement: s === "vertical" && b
      }, A],
      ...M("root"),
      ..._,
      children: a
    })
  });
});
vt.classes = qs;
vt.varsResolver = Am;
vt.displayName = "@mantine/core/Tabs";
vt.Tab = kd;
vt.Panel = Sd;
vt.List = jd;
const et = ye((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "TextInput"
  ], null, e);
  return /* @__PURE__ */ i.jsx(Ut, {
    component: "input",
    ...t,
    __staticSelector: "TextInput"
  });
});
et.classes = Ut.classes;
et.displayName = "@mantine/core/TextInput";
function bs(e, t) {
  for (const n of t) {
    if (n.value === e) return n;
    if (Array.isArray(n.children)) {
      const o = bs(e, n.children);
      if (o) return o;
    }
  }
  return null;
}
function Xa(e, t, n = []) {
  const o = bs(e, t);
  return o ? !Array.isArray(o.children) || o.children.length === 0 ? [o.value] : (o.children.forEach((r) => {
    Array.isArray(r.children) && r.children.length > 0 ? Xa(r.value, t, n) : n.push(r.value);
  }), n) : n;
}
function Lm(e) {
  return e.reduce((t, n) => (Array.isArray(n.children) && n.children.length > 0 ? t.push(...Lm(n.children)) : t.push(n.value), t), []);
}
function Xi(e, t, n = []) {
  const o = [];
  for (const r of e) if (Array.isArray(r.children) && r.children.length > 0) {
    const s = Xi(r.children, t, n);
    if (s.currentTreeChecked.length === r.children.length) {
      const a = s.currentTreeChecked.every((l) => l.checked), c = {
        checked: a,
        indeterminate: !a,
        value: r.value,
        hasChildren: !0
      };
      o.push(c), n.push(c);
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
function Lj(e, t, n) {
  return n.length === 0 ? !1 : n.includes(e) ? !0 : Xi(t, n).result.some((o) => o.value === e && o.checked);
}
const $j = Dp(Lj);
function Dj(e, t, n) {
  return n.length === 0 ? !1 : Xi(t, n).result.some((o) => o.value === e && o.indeterminate);
}
const zj = Dp(Dj);
function $m(e, t, n, o = {}) {
  return t.forEach((r) => {
    o[r.value] = r.value in e ? e[r.value] : r.value === n, Array.isArray(r.children) && $m(e, r.children, n, o);
  }), o;
}
function Oj(e, t, n) {
  if (n) return e;
  const o = [];
  return e.forEach((r) => o.push(...Xa(r, t))), Array.from(new Set(o));
}
function Dm(e) {
  const t = [];
  for (const n of e)
    t.push(n.value), Array.isArray(n.children) && n.children.length > 0 && t.push(...Dm(n.children));
  return t;
}
function zm({ initialSelectedState: e = [], expandedState: t, initialCheckedState: n = [], checkedState: o, initialExpandedState: r = {}, selectedState: s, multiple: a = !1, onNodeCollapse: c, onNodeExpand: l, onCheckedStateChange: d, onSelectedStateChange: f, onExpandedStateChange: p, onLoadChildren: h, checkStrictly: v = !1 } = {}) {
  const [g, b] = m.useState([]), [x, w] = yt({
    value: t,
    defaultValue: r,
    finalValue: {},
    onChange: p
  }), [C, j] = yt({
    value: s,
    defaultValue: e,
    finalValue: [],
    onChange: f
  }), [k, R] = yt({
    value: o,
    defaultValue: n,
    finalValue: [],
    onChange: d
  }), [$, z] = m.useState(null), E = m.useRef(/* @__PURE__ */ new Set()), A = m.useRef(/* @__PURE__ */ new Set()), [P, _] = m.useState([]), [O, B] = m.useState({}), D = m.useCallback((K) => {
    w($m(x, K, C)), R(Oj(k, K, v)), b(K);
  }, [
    C,
    k,
    x,
    v
  ]), V = m.useCallback(async (K) => {
    if (h && !(E.current.has(K) || A.current.has(K))) {
      E.current.add(K), _(Array.from(E.current)), B((U) => {
        if (!(K in U)) return U;
        const Y = { ...U };
        return delete Y[K], Y;
      });
      try {
        await h(K), A.current.add(K);
      } catch (U) {
        const Y = U instanceof Error ? U : new Error(String(U));
        B((oe) => ({
          ...oe,
          [K]: Y
        }));
      } finally {
        E.current.delete(K), _(Array.from(E.current));
      }
    }
  }, [h]), I = m.useCallback((K) => {
    if (!h) return;
    const U = bs(K, g);
    U && U.hasChildren && !Array.isArray(U.children) && V(K);
  }, [
    h,
    g,
    V
  ]), N = m.useCallback((K) => {
    const U = {
      ...x,
      [K]: !x[K]
    };
    U[K] ? l?.(K) : c?.(K), U[K] && I(K), w(U);
  }, [
    c,
    l,
    x,
    I
  ]), M = m.useCallback((K) => {
    x[K] !== !1 && c?.(K), w({
      ...x,
      [K]: !1
    });
  }, [c, x]), T = m.useCallback((K) => {
    x[K] !== !0 && l?.(K), I(K), w({
      ...x,
      [K]: !0
    });
  }, [
    l,
    x,
    I
  ]), F = m.useCallback(() => {
    const K = { ...x };
    Object.keys(K).forEach((U) => {
      K[U] = !0, I(U);
    }), w(K);
  }, [x, I]), H = m.useCallback(() => {
    const K = { ...x };
    Object.keys(K).forEach((U) => {
      K[U] = !1;
    }), w(K);
  }, [x]), L = m.useCallback((K) => {
    if (!a)
      return C.includes(K) ? (z(null), []) : (z(K), [K]);
    if (C.includes(K))
      return z(null), C.filter((U) => U !== K);
    z(K), j([...C, K]);
  }, [C]), q = m.useCallback((K) => {
    z(K), j(a ? C.includes(K) ? C : [...C, K] : [K]);
  }, [C]), X = m.useCallback((K) => {
    $ === K && z(null), j(C.filter((U) => U !== K));
  }, [C]), ne = m.useCallback(() => {
    j([]), z(null);
  }, []), se = m.useCallback((K) => {
    if (v)
      k.includes(K) || R([...k, K]);
    else {
      const U = Xa(K, g);
      R(Array.from(/* @__PURE__ */ new Set([...k, ...U])));
    }
  }, [
    g,
    k,
    v
  ]), ue = m.useCallback((K) => {
    if (v) R(k.filter((U) => U !== K));
    else {
      const U = Xa(K, g);
      R(k.filter((Y) => !U.includes(Y)));
    }
  }, [
    g,
    k,
    v
  ]), fe = m.useCallback(() => {
    R(v ? Dm(g) : Lm(g));
  }, [g, v]), Ne = m.useCallback(() => {
    R([]);
  }, []), te = m.useCallback(() => v ? k.map((K) => {
    const U = bs(K, g);
    return {
      checked: !0,
      indeterminate: !1,
      value: K,
      hasChildren: U ? Array.isArray(U.children) && U.children.length > 0 || !!U.hasChildren : !1
    };
  }) : Xi(g, k).result, [
    v,
    k,
    g
  ]), G = m.useCallback((K) => v ? k.includes(K) : $j(K, g, k), [
    v,
    k,
    g
  ]), ce = m.useCallback((K) => v ? !1 : zj(K, g, k), [
    v,
    k,
    g
  ]), he = m.useCallback((K) => P.includes(K), [P]), ve = m.useCallback((K) => O[K] || null, [O]), ee = m.useCallback((K) => {
    A.current.delete(K), B((U) => {
      if (!(K in U)) return U;
      const Y = { ...U };
      return delete Y[K], Y;
    });
  }, []);
  return m.useMemo(() => ({
    checkStrictly: v,
    multiple: a,
    expandedState: x,
    selectedState: C,
    checkedState: k,
    anchorNode: $,
    initialize: D,
    toggleExpanded: N,
    collapse: M,
    expand: T,
    expandAllNodes: F,
    collapseAllNodes: H,
    setExpandedState: w,
    checkNode: se,
    uncheckNode: ue,
    checkAllNodes: fe,
    uncheckAllNodes: Ne,
    setCheckedState: R,
    toggleSelected: L,
    select: q,
    deselect: X,
    clearSelected: ne,
    setSelectedState: j,
    getCheckedNodes: te,
    isNodeChecked: G,
    isNodeIndeterminate: ce,
    isNodeLoading: he,
    getNodeLoadError: ve,
    loadNode: V,
    invalidateNode: ee
  }), [
    v,
    a,
    x,
    C,
    k,
    $,
    D,
    N,
    M,
    T,
    F,
    H,
    w,
    se,
    ue,
    fe,
    Ne,
    R,
    L,
    q,
    X,
    ne,
    j,
    te,
    G,
    ce,
    he,
    ve,
    V,
    ee
  ]);
}
function Fj(e, t, n) {
  const o = bs(t, e);
  if (!o || !o.children) return !1;
  function r(s) {
    for (const a of s)
      if (a.value === n || a.children && r(a.children)) return !0;
    return !1;
  }
  return r(o.children);
}
function _j(e, t, n, o) {
  const r = t.getBoundingClientRect(), s = e.clientY - r.top, a = r.height;
  return n ? o ? s < a * 0.5 ? "before" : "inside" : s < a * 0.25 ? "before" : s > a * 0.75 ? "after" : "inside" : s < a * 0.5 ? "before" : "after";
}
const Bj = {
  elementProps: {},
  dragHandleProps: void 0
};
function Vj({ nodeValue: e, hasChildren: t, isExpanded: n, data: o, onDragDrop: r, dragStateRef: s, allowDrop: a, withDragHandle: c }) {
  const [l, d] = m.useState(!1);
  return m.useEffect(() => {
    if (!c || !l) return;
    const b = () => d(!1);
    return window.addEventListener("mouseup", b), () => window.removeEventListener("mouseup", b);
  }, [c, l]), r ? {
    elementProps: {
      draggable: c ? l : !0,
      onDragStart: (b) => {
        if (c && !l) return;
        b.stopPropagation(), b.dataTransfer.effectAllowed = "move", b.dataTransfer.setData("text/plain", e), s.current.draggedValue = e;
        const x = b.currentTarget, w = x.closest("[role=treeitem]");
        w && w.setAttribute("data-dragging", "true"), requestAnimationFrame(() => {
          x.setAttribute("data-dragging", "true");
        });
      },
      onDragOver: (b) => {
        const x = s.current.draggedValue;
        if (!x || x === e || Fj(o, x, e)) return;
        const w = b.currentTarget, C = _j(b, w, t, n);
        if (a && !a({
          draggedNode: x,
          targetNode: e,
          position: C
        })) {
          const k = s.current.currentDropTarget;
          k && k !== w && k.removeAttribute("data-drag-over"), w.removeAttribute("data-drag-over"), s.current.currentDropTarget = null;
          return;
        }
        b.preventDefault(), b.stopPropagation(), b.dataTransfer.dropEffect = "move";
        const j = s.current.currentDropTarget;
        j && j !== w && j.removeAttribute("data-drag-over"), w.setAttribute("data-drag-over", C), s.current.currentDropTarget = w;
      },
      onDragLeave: (b) => {
        const x = b.currentTarget, w = b.relatedTarget;
        w && x.contains(w) || (x.removeAttribute("data-drag-over"), s.current.currentDropTarget === x && (s.current.currentDropTarget = null));
      },
      onDrop: (b) => {
        b.preventDefault(), b.stopPropagation();
        const x = b.currentTarget, w = x.getAttribute("data-drag-over");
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
      onDragEnd: (b) => {
        const x = b.currentTarget;
        x.removeAttribute("data-dragging");
        const w = x.closest("[role=treeitem]");
        w && w.removeAttribute("data-dragging");
        const C = s.current.currentDropTarget;
        C && C.removeAttribute("data-drag-over"), s.current.draggedValue = null, s.current.currentDropTarget = null, c && d(!1);
      }
    },
    dragHandleProps: c ? { onMouseDown: () => d(!0) } : void 0
  } : Bj;
}
function qu(e, t, n) {
  if (!e || !t) return [];
  const o = n.indexOf(e), r = n.indexOf(t), s = Math.min(o, r), a = Math.max(o, r);
  return n.slice(s, a + 1);
}
function Hj(e, t) {
  for (let n = e; n && n !== t; ) {
    if (n.style.display === "none") return !1;
    n = n.parentElement;
  }
  return !0;
}
function Cd({ node: e, getStyles: t, rootIndex: n, controller: o, expandOnClick: r, selectOnClick: s, isSubtree: a, level: c = 1, renderNode: l, flatValues: d, allowRangeSelection: f, expandOnSpace: p, checkOnSpace: h, keepMounted: v, onDragDrop: g, allowDrop: b, withDragHandle: x, dragStateRef: w, data: C }) {
  const j = m.useRef(null), k = Array.isArray(e.children) && e.children.length > 0, R = !!e.hasChildren && !k, $ = k || R, z = o.isNodeLoading(e.value), E = o.getNodeLoadError(e.value), A = o.expandedState[e.value] || !1, P = (e.children || []).map((M) => /* @__PURE__ */ i.jsx(Cd, {
    node: M,
    flatValues: d,
    getStyles: t,
    rootIndex: void 0,
    level: c + 1,
    controller: o,
    expandOnClick: r,
    isSubtree: !0,
    renderNode: l,
    selectOnClick: s,
    allowRangeSelection: f,
    expandOnSpace: p,
    checkOnSpace: h,
    keepMounted: v,
    onDragDrop: g,
    allowDrop: b,
    withDragHandle: x,
    dragStateRef: w,
    data: C
  }, M.value)), { elementProps: _, dragHandleProps: O } = Vj({
    nodeValue: e.value,
    hasChildren: $,
    isExpanded: A,
    data: C,
    onDragDrop: g,
    dragStateRef: w,
    allowDrop: b,
    withDragHandle: x
  }), B = (M) => {
    if (M.nativeEvent.code === "ArrowRight")
      if (M.stopPropagation(), M.preventDefault(), A) {
        const T = M.currentTarget.querySelector("[role=treeitem]");
        T?.setAttribute("data-focus-ring", "true"), T?.focus();
      } else o.expand(e.value);
    if (M.nativeEvent.code === "ArrowLeft") {
      if (M.stopPropagation(), M.preventDefault(), A && $) o.collapse(e.value);
      else if (a) {
        const T = su(M.currentTarget, "[role=treeitem]");
        T?.setAttribute("data-focus-ring", "true"), T?.focus();
      }
    }
    if (M.nativeEvent.code === "ArrowDown" || M.nativeEvent.code === "ArrowUp") {
      const T = su(M.currentTarget, "[data-tree-root]");
      if (!T) return;
      M.stopPropagation(), M.preventDefault();
      const F = Array.from(T.querySelectorAll("[role=treeitem]")).filter((X) => Hj(X, T)), H = F.indexOf(M.currentTarget);
      if (H === -1) return;
      const L = M.nativeEvent.code === "ArrowDown" ? H + 1 : H - 1, q = F[L];
      if (q?.setAttribute("data-focus-ring", "true"), q?.focus(), M.shiftKey) {
        const X = F[L];
        X && o.setSelectedState(qu(o.anchorNode, X.dataset.value, d));
      }
    }
    M.nativeEvent.code === "Space" && (p && (M.stopPropagation(), M.preventDefault(), o.toggleExpanded(e.value)), h && (M.stopPropagation(), M.preventDefault(), o.isNodeChecked(e.value) ? o.uncheckNode(e.value) : o.checkNode(e.value)));
  }, D = (M) => {
    M.stopPropagation(), f && M.shiftKey && o.anchorNode ? (o.setSelectedState(qu(o.anchorNode, e.value, d)), j.current?.focus()) : (r && o.toggleExpanded(e.value), s && o.select(e.value), j.current?.focus());
  }, V = o.selectedState.includes(e.value), I = {
    ...t("label"),
    onClick: D,
    "data-selected": V || void 0,
    "data-value": e.value,
    ..._
  }, N = A && z && P.length === 0;
  return /* @__PURE__ */ i.jsxs("li", {
    ...t("node", { style: { "--label-offset": `calc(var(--level-offset) * ${c - 1})` } }),
    role: "treeitem",
    "aria-selected": V,
    "data-value": e.value,
    "data-selected": V || void 0,
    "data-level": c,
    tabIndex: n === 0 ? 0 : -1,
    onKeyDown: B,
    onBlur: (M) => {
      M.currentTarget.contains(M.relatedTarget) || M.currentTarget.removeAttribute("data-focus-ring");
    },
    ref: j,
    children: [
      typeof l == "function" ? l({
        node: e,
        level: c,
        selected: V,
        isRoot: c === 1,
        tree: o,
        expanded: A,
        hasChildren: $,
        isLoading: z,
        loadError: E,
        elementProps: I,
        dragHandleProps: O
      }) : /* @__PURE__ */ i.jsx("div", {
        ...I,
        children: e.label
      }),
      N && /* @__PURE__ */ i.jsx(ae, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": c,
        children: /* @__PURE__ */ i.jsx("li", {
          ...t("node", { style: { "--label-offset": `calc(var(--level-offset) * ${c})` } }),
          children: /* @__PURE__ */ i.jsx("div", {
            ...t("label"),
            children: /* @__PURE__ */ i.jsx(Mp, {
              size: 16,
              style: { marginInlineStart: 4 }
            })
          })
        })
      }),
      v && P.length > 0 ? /* @__PURE__ */ i.jsx(m.Activity, {
        mode: A ? "visible" : "hidden",
        children: /* @__PURE__ */ i.jsx(ae, {
          component: "ul",
          role: "group",
          ...t("subtree"),
          "data-level": c,
          children: P
        })
      }) : A && P.length > 0 && /* @__PURE__ */ i.jsx(ae, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": c,
        children: P
      })
    ]
  });
}
Cd.displayName = "@mantine/core/TreeNode";
var Om = {
  root: "m_f698e191",
  subtree: "m_75f3ecf",
  node: "m_f6970eb1",
  label: "m_dc283425",
  flatLine: "m_c03b303c",
  flatLineClosing: "m_bf7448d9"
};
function Fm(e) {
  return e.reduce((t, n) => (t.push(n.value), n.children && t.push(...Fm(n.children)), t), []);
}
const qj = {
  expandOnClick: !0,
  allowRangeSelection: !0,
  expandOnSpace: !0
}, _m = We((e, { levelOffset: t }) => ({ root: { "--level-offset": Ft(t) } })), Ji = ye((e) => {
  const t = ie("Tree", qj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, data: l, expandOnClick: d, tree: f, renderNode: p, selectOnClick: h, clearSelectionOnOutsideClick: v, allowRangeSelection: g, expandOnSpace: b, levelOffset: x, checkOnSpace: w, keepMounted: C, onDragDrop: j, allowDrop: k, withDragHandle: R, withLines: $, attributes: z, ref: E, ...A } = t, P = zm(), _ = f || P, O = m.useRef({
    draggedValue: null,
    currentDropTarget: null
  }), B = Fe({
    name: "Tree",
    classes: Om,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: z,
    vars: c,
    varsResolver: _m
  }), D = xb(() => v && _.clearSelected()), V = rt(E, D), I = m.useMemo(() => Fm(l), [l]);
  m.useEffect(() => {
    _.initialize(l);
  }, [l]);
  const N = l.map((M, T) => /* @__PURE__ */ i.jsx(Cd, {
    node: M,
    getStyles: B,
    rootIndex: T,
    expandOnClick: d,
    selectOnClick: h,
    controller: _,
    renderNode: p,
    flatValues: I,
    allowRangeSelection: g,
    expandOnSpace: b,
    checkOnSpace: w,
    keepMounted: C,
    onDragDrop: j,
    allowDrop: k,
    withDragHandle: R,
    dragStateRef: O,
    data: l
  }, M.value));
  return /* @__PURE__ */ i.jsx(ae, {
    component: "ul",
    ref: V,
    ...B("root"),
    ...A,
    role: "tree",
    "aria-multiselectable": _.multiple,
    "data-tree-root": !0,
    "data-with-lines": $ || void 0,
    children: N
  });
});
Ji.displayName = "@mantine/core/Tree";
Ji.classes = Om;
Ji.varsResolver = _m;
function Uj(e) {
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
function Bm(e, t) {
  const { created: n = [], changed: o = [], removed: r = [] } = e ?? {}, s = (l) => t ? t.has(l) : !r.includes(l), a = n.find(s) ?? o.find(s), c = a ?? r[0] ?? n[0] ?? o[0];
  return { layerId: c, layerName: c && t?.get(c), canFocus: !!a };
}
function Vm(e, t, n) {
  const { project: o, documentId: r, transaction: s, version: a, actor: c, source: l, recordedAt: d, operation: f } = e, p = Uj(f);
  return {
    project: o,
    documentId: r,
    transaction: s,
    version: a,
    actor: c,
    source: l,
    recordedAt: d,
    operation: f,
    kind: p,
    ...Bm(e, n),
    canUndo: t && c.kind === "agent" && (p === "applied" || p === "batchApplied")
  };
}
function Wj(e, t) {
  return [t, ...e.filter(
    (n) => n.transaction !== t.transaction || n.documentId !== t.documentId || n.project !== t.project
  ).slice(0, 49)];
}
function Kj(e, t, n) {
  const o = e.slice().reverse();
  if (t === n) return o;
  const r = [];
  for (const s of n) {
    if (t.includes(s) || o.some((a) => a.project === s.project && a.documentId === s.documentId && a.transaction === s.transaction)) break;
    r.push(s);
  }
  return r.concat(o).slice(0, 50);
}
function Gj(e, t, n) {
  const o = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
  return e.map((a) => {
    const c = Vm(a, !o.has(a.project), n?.(a));
    c.projectName = t.get(a.project), o.add(a.project);
    const l = r.get(a.project) ?? /* @__PURE__ */ new Set();
    if (c.layerId && l.has(c.layerId) && (c.canFocus = !1), (a.operation === "undo" || a.operation === "redo") && s.add(a.project), !s.has(a.project)) for (const d of a.removed) l.add(d);
    return r.set(a.project, l), c;
  });
}
function Yj(e, t, n, o, r) {
  const s = e.filter((d) => d.project === t && d.documentId === n), a = new Map(s.map((d) => [d.transaction, d])), c = o?.sequence ?? 0, l = s.filter((d) => d.sequence > c).map((d, f) => Vm(d, f === 0, r));
  if (o)
    for (let d = o.entries.length - 1; d >= 0 && l.length < 50; d--) {
      const f = o.entries[d], { transaction: p, position: h, actor: v, kind: g, recordedAt: b, operation: x, outcome: w } = f, C = a.get(p), j = l.length === 0;
      l.push({
        project: t,
        documentId: n,
        transaction: p,
        version: h,
        actor: v,
        kind: g,
        recordedAt: b,
        operation: C?.operation ?? x?.op,
        source: C?.source,
        ...Bm(w ?? C, r),
        canUndo: j && o.sequence === void 0 ? void 0 : j && v.kind === "agent" && (g === "applied" || g === "batchApplied")
      });
    }
  return l;
}
function Xj(e) {
  let t = null, n, o, r, s = 0, a = !1;
  function c() {
    window.clearTimeout(r), s = 0, o !== void 0 && (window.clearInterval(o), o = void 0, e.polling(!1));
  }
  function l() {
    window.clearTimeout(r), s++, s >= 3 && o === void 0 && (e.polling(!0), o = window.setInterval(e.poll, 1500), e.poll()), (!t || t.readyState === EventSource.CLOSED) && (window.clearTimeout(n), n = window.setTimeout(d, o === void 0 ? 1e3 : 5e3));
  }
  function d() {
    if (a) return;
    try {
      t = new EventSource("/api/events");
    } catch {
      l();
      return;
    }
    const f = t;
    f.onopen = () => {
      f === t && (window.clearTimeout(r), r = window.setTimeout(c, 3e3));
    }, f.onerror = () => {
      f === t && l();
    }, f.onmessage = ({ data: p }) => {
      if (f !== t) return;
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
          c(), e.receive(h);
      }
    };
  }
  return d(), () => {
    a = !0, window.clearTimeout(n), window.clearTimeout(r), window.clearInterval(o), t?.close(), t = null;
  };
}
function Uu(e) {
  return !e.includes("'") && !/[\r\n]/.test(e) ? `'${e}'` : JSON.stringify(e);
}
function Hm(e) {
  const t = ["mcp", "--workspace", e.workspace], n = JSON.stringify(
    { mcpServers: { assemblash: { command: e.executable, args: t } } },
    null,
    2
  ), o = [
    "[mcp_servers.assemblash]",
    `command = ${Uu(e.executable)}`,
    `args = [${t.map(Uu).join(", ")}]`
  ].join(`
`);
  return [
    { id: "json", title: u("agents.jsonTitle"), hint: u("agents.jsonHint"), text: n },
    { id: "codex", title: u("agents.codexTitle"), hint: u("agents.codexHint"), text: o },
    { id: "url", title: u("agents.urlTitle"), hint: u("agents.urlHint"), text: e.mcpUrl }
  ];
}
async function qm(e) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(e);
    return;
  }
  const t = document.createElement("textarea");
  t.value = e, t.setAttribute("readonly", ""), t.style.position = "fixed", t.style.opacity = "0", document.body.append(t), t.select();
  const n = document.execCommand("copy");
  if (t.remove(), !n) throw new Error(u("agents.copyRefused"));
}
function Jj({
  host: e,
  controller: t
}) {
  Me();
  const [n, o] = m.useState(null), [r, s] = m.useState(!1), a = m.useRef(e);
  a.current = e, m.useEffect(() => (t.current = (l) => {
    o(l), s(!0);
  }, () => {
    t.current = null;
  }), [t]);
  const c = n === null ? [] : Hm(n);
  return /* @__PURE__ */ i.jsxs(
    pt,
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
        /* @__PURE__ */ i.jsx(Mo, { align: "center", justify: "between", gap: "3", mb: "md", children: /* @__PURE__ */ i.jsxs("div", { children: [
          /* @__PURE__ */ i.jsx(J, { component: "p", size: "xs", fw: 600, mb: 4, style: { letterSpacing: "0.08em" }, children: u("agents.protocol") }),
          /* @__PURE__ */ i.jsx(mu, { order: 2, size: "h2", m: 0, children: u("agents.dialogTitle") })
        ] }) }),
        /* @__PURE__ */ i.jsx(J, { component: "p", size: "sm", c: "dimmed", mb: "sm", children: u("agents.introLocal") }),
        /* @__PURE__ */ i.jsx(J, { component: "p", size: "sm", c: "dimmed", mb: "md", children: u("agents.introConfig") }),
        /* @__PURE__ */ i.jsxs("p", { id: "agents-token", hidden: n?.tokenRequired !== !0, children: [
          u("agents.tokenBeforeCommand"),
          " ",
          /* @__PURE__ */ i.jsx("code", { children: "assemblash token show" }),
          " ",
          u("agents.tokenBetweenCommands"),
          " ",
          /* @__PURE__ */ i.jsx("code", { children: "Authorization: Bearer <token>" }),
          u("agents.tokenAfterCommand")
        ] }),
        /* @__PURE__ */ i.jsx(pe, { id: "agents-blocks", gap: "md", children: c.map((l) => /* @__PURE__ */ i.jsxs(pe, { component: "section", className: "agent-block", "data-block": l.id, gap: "xs", children: [
          /* @__PURE__ */ i.jsxs(Mo, { align: "center", justify: "between", gap: "md", my: "sm", children: [
            /* @__PURE__ */ i.jsx(mu, { order: 3, size: "h4", m: 0, children: l.title }),
            /* @__PURE__ */ i.jsxs(
              re,
              {
                size: "xs",
                variant: "light",
                className: "agent-copy",
                onClick: () => {
                  qm(l.text).then(
                    () => a.current.say(u("agents.copied", { title: l.title })),
                    (d) => a.current.say(
                      u("agents.copyError", { error: String(d) }),
                      "error"
                    )
                  );
                },
                children: [
                  /* @__PURE__ */ i.jsx("i", { className: "ph ph-copy", "aria-hidden": "true" }),
                  " ",
                  u("agents.copyButton")
                ]
              }
            )
          ] }),
          /* @__PURE__ */ i.jsx(J, { component: "p", size: "xs", c: "dimmed", mb: "xs", children: l.hint }),
          /* @__PURE__ */ i.jsx("pre", { className: "agents-config", children: /* @__PURE__ */ i.jsx("code", { children: l.text }) })
        ] }, l.id)) }),
        /* @__PURE__ */ i.jsx(Mo, { justify: "flex-end", gap: "md", mt: "lg", children: /* @__PURE__ */ i.jsx(re, { id: "agents-done", onClick: () => s(!1), children: u("common.done") }) })
      ]
    }
  );
}
function Zj(e) {
  const t = document.createElement("div");
  t.dataset.island = "agents", document.body.append(t);
  const n = { current: null };
  He("agents", t, /* @__PURE__ */ i.jsx(Jj, { host: e, controller: n }));
  async function o() {
    try {
      const s = await Fa();
      n.current?.(s);
    } catch (s) {
      const a = s instanceof Ge ? s.message : String(s);
      e.say(u("agents.openError", { error: a }), "error");
      return;
    }
  }
  async function r() {
    try {
      const a = Hm(await Fa()).find((c) => c.id === "json");
      await qm(a.text), e.say(u("agents.copied", { title: u("home.mcpConfig") }));
    } catch (s) {
      e.say(u("agents.copyError", { error: String(s) }), "error");
    }
  }
  return { open: o, copyConfig: r };
}
const Um = [
  { id: "png", label: "PNG", detail: "export.pngDetail", icon: "ph-image" },
  { id: "svg", label: "SVG", detail: "export.svgDetail", icon: "ph-file-svg" },
  { id: "pdf", label: "PDF", detail: "export.pdfDetail", icon: "ph-file-pdf" },
  { id: "jpeg", label: "JPEG", detail: "export.jpegDetail", icon: "ph-file-jpg" },
  { id: "webp", label: "WebP", detail: "export.webpDetail", icon: "ph-file-image" }
];
function Wm(e) {
  return e === "jpeg" ? "jpg" : e;
}
const Wu = "original", da = 90, Ta = "raster", Ra = "canvas", Ku = 25.4 / 72, ua = 0.1, Qj = [
  { id: "raster", label: "export.pdfModeRaster", detail: "export.pdfModeRasterDetail", icon: "ph-image" },
  { id: "vector", label: "export.pdfModeVector", detail: "export.pdfModeVectorDetail", icon: "ph-bezier-curve" }
], eS = [
  { id: "canvas", label: "export.pageSizeCanvas", icon: "ph-frame-corners" },
  { id: "a4", label: "export.pageSizeA4", icon: "ph-file" },
  { id: "a3", label: "export.pageSizeA3", icon: "ph-files" },
  { id: "letter", label: "export.pageSizeLetter", icon: "ph-file-text" }
], tS = {
  a4: [210, 297],
  a3: [297, 420],
  letter: [215.9, 279.4]
};
function Cc(e, t) {
  const n = e.canvas.width, o = e.canvas.height, r = n > o;
  if (t === "canvas") {
    const b = n * Ku, x = o * Ku;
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
  const [s, a] = tS[t], c = r ? a : s, l = r ? s : a;
  if (n <= 0 || o <= 0)
    return {
      pageSize: t,
      pageWidthMm: c,
      pageHeightMm: l,
      artworkWidthMm: c,
      artworkHeightMm: l,
      padXMm: 0,
      padYMm: 0,
      hasPadding: !1,
      landscape: r
    };
  const d = Math.min(c / n, l / o), f = n * d, p = o * d, h = Math.max(0, (c - f) / 2), v = Math.max(0, (l - p) / 2), g = h >= ua || v >= ua;
  return {
    pageSize: t,
    pageWidthMm: c,
    pageHeightMm: l,
    artworkWidthMm: f,
    artworkHeightMm: p,
    padXMm: g && h >= ua ? h : 0,
    padYMm: g && v >= ua ? v : 0,
    hasPadding: g,
    landscape: r
  };
}
function nS(e) {
  return Math.round(e * 10) / 10;
}
const oS = /^page\s+(\d+)(?:,\s*layer\s+([^:]+))?:\s*rasterized effect\s*\((.+)\)$/;
function rS(e) {
  if (!e || e.length === 0) return [];
  const t = [];
  for (const n of e) {
    if (n.code !== "pdfVectorFallback") continue;
    const o = oS.exec(n.message.trim()), r = o ? Number(o[1]) : null, s = o?.[2]?.trim() || null, a = n.layerId ?? s, c = o?.[3]?.trim() || null, l = n.project ?? null;
    t.push({ page: r, layerId: a, project: l, reason: c, message: n.message });
  }
  return t;
}
function Gu(e) {
  const t = e.canvas.bleed;
  return t ? [t.top, t.right, t.bottom, t.left].some((n) => typeof n == "number" && n > 0) : !1;
}
function sS(e, t) {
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
        pdfMode: e.pdfMode ?? Ta,
        pageSize: e.pageSize ?? Ra
      };
      return e.pageSet && (n.pages = e.pageSet), n;
    }
  }
}
function aS(e, t, n, o, r = !1) {
  if (e === "svg" && !r)
    return {
      url: wb(t, Re(n)),
      filename: `${o}.svg`
    };
  const s = Wm(e);
  return { url: _a(t, o, s), filename: `${o}.${s}` };
}
const Ec = [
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
], iS = 60;
function cS(e) {
  return !e || e.pages.length === 0 ? null : {
    named: jb(e),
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
function lS(e, t) {
  const n = (a, c) => ({ ok: !1, problem: { kind: a, value: c } });
  if (e.trim() === "") return n("empty", "");
  const o = [];
  for (const a of e.split(",")) {
    const c = a.indexOf("-"), l = c < 0 ? [a, a] : [a.slice(0, c), a.slice(c + 1)], [d, f] = l.map((p) => /^[0-9]+$/.test(p.trim()) ? Number(p.trim()) : 0);
    if (d < 1 || f < 1) return n("notANumber", a.trim());
    if (d > f) return n("reversed", a.trim());
    o.push([d, f]);
  }
  const r = o.find(([, a]) => a > t);
  if (r) return n("outOfRange", String(r[1]));
  const s = /* @__PURE__ */ new Set();
  for (const [a, c] of o)
    for (let l = a; l <= c; l += 1) s.add(l);
  return { ok: !0, numbers: [...s].sort((a, c) => a - c) };
}
function fa(e) {
  const t = [...new Set(e)].sort((o, r) => o - r), n = [];
  for (let o = 0; o < t.length; o += 1) {
    const r = t[o];
    for (; t[o + 1] === t[o] + 1; ) o += 1;
    const s = t[o];
    n.push(r === s ? `${r}` : `${r}-${s}`);
  }
  return n.join(",");
}
function Yu(e, t) {
  return e.filter((n) => t.has(n.id)).map((n) => n.number);
}
function dS(e, t, n) {
  return e === "auto" ? t ? "all" : "this" : e === "set" ? t && n ? "set" : t ? "all" : "this" : e;
}
function uS(e, t, n, o) {
  return t === "all" ? [...e] : t === "selected" ? e.filter((r) => o.has(r.id)) : e.filter((r) => r.id === n);
}
function fS(e, t) {
  return new Set(e.filter((n) => t.has(n.id)).map((n) => n.id));
}
function Xu(e, t) {
  return t === null || e.length === 0 ? 1 : t / Math.max(...e.map((n) => Math.max(n.width, n.height)));
}
function pa(e, t) {
  return {
    width: Math.max(1, Math.round(e.width * t)),
    height: Math.max(1, Math.round(e.height * t))
  };
}
function pS(e) {
  return e.some((t) => t.width !== e[0].width || t.height !== e[0].height);
}
function Km(e, t) {
  const n = String(t.at(-1)?.number ?? 0).length;
  return e.slice(0, iS - 1 - n);
}
function hS(e, t, n) {
  const o = String(t.at(-1)?.number ?? 0).length, r = Km(e, t);
  return t.map((s) => `${r}-${String(s.number).padStart(o, "0")}.${n}`);
}
function mS(e, t, n) {
  const o = e.pages.map((r) => r.id);
  return e.named ? {
    pageIds: t.map((r) => r.id),
    expectedPages: o,
    ...!n && t.length > 1 ? { separateFiles: !0 } : {}
  } : { expectedPages: o };
}
const gS = 144;
function vS(e, t) {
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
function bS({ text: e, retry: t }) {
  return /* @__PURE__ */ i.jsx(Fs, { id: "export-pages-error", color: "red", role: "alert", children: /* @__PURE__ */ i.jsxs(je, { justify: "space-between", gap: "sm", children: [
    /* @__PURE__ */ i.jsx(J, { size: "sm", children: e }),
    /* @__PURE__ */ i.jsx(re, { type: "button", size: "compact-sm", variant: "default", onClick: t, children: u("export.pagesRetry") })
  ] }) });
}
function yS(e) {
  const { pages: t, scope: n, selected: o } = e;
  return /* @__PURE__ */ i.jsxs(pe, { gap: "xs", children: [
    /* @__PURE__ */ i.jsx(J, { fw: 600, children: u("export.pages") }),
    /* @__PURE__ */ i.jsx(je, { id: "export-pages", role: "radiogroup", "aria-label": u("export.pages"), grow: !0, gap: "xs", onKeyDown: e.onKeyDown, children: e.options.map((r) => /* @__PURE__ */ i.jsx(
      Yt,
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
        children: /* @__PURE__ */ i.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
          /* @__PURE__ */ i.jsx("i", { className: `ph ${r.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ i.jsx("b", { children: r.label })
        ] })
      },
      r.id
    )) }),
    n === "selected" ? /* @__PURE__ */ i.jsxs(pe, { gap: "xs", children: [
      /* @__PURE__ */ i.jsxs(je, { align: "flex-end", justify: "space-between", gap: "sm", children: [
        /* @__PURE__ */ i.jsx(
          et,
          {
            id: "export-range",
            label: u("export.range"),
            placeholder: `1-${t.length}`,
            value: e.range,
            error: e.problem ? vS(e.problem, t.length) : null,
            autoComplete: "off",
            onChange: (r) => e.onRange(r.currentTarget.value),
            style: { flex: "1 1 14rem" }
          }
        ),
        /* @__PURE__ */ i.jsx(J, { id: "export-selected-count", size: "sm", "aria-live": "polite", "data-count": o.size, children: Ke("export.selectedCount", o.size, { total: ge(t.length) }) })
      ] }),
      /* @__PURE__ */ i.jsx("div", { id: "export-page-list", role: "group", "aria-label": u("export.pagesSelected"), className: "export-page-list", children: t.map((r) => {
        const s = u("pages.pageName", { index: ge(r.number) }), a = Math.min(1, gS / Math.max(r.width, r.height));
        return /* @__PURE__ */ i.jsxs("label", { className: "export-page", "data-page-id": r.id, "data-checked": o.has(r.id), children: [
          /* @__PURE__ */ i.jsx("span", { className: "export-page-image", children: /* @__PURE__ */ i.jsx("img", { loading: "lazy", decoding: "async", alt: "", src: Oo(e.project, r.version, a, { pageId: r.id, encode: "fast" }) }) }),
          /* @__PURE__ */ i.jsx(
            mn,
            {
              size: "xs",
              checked: o.has(r.id),
              label: ge(r.number),
              "aria-label": s,
              onChange: (c) => e.onToggle(r.id, c.currentTarget.checked)
            }
          )
        ] }, r.id);
      }) })
    ] }) : null
  ] });
}
const xS = {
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
function Ju(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function no(e, t = "?") {
  return typeof e == "string" && e.length > 0 ? e : t;
}
function Zu(e) {
  return typeof e == "number" ? ge(e) : "?";
}
function Gm(e) {
  const t = xS[e.code];
  if (t) return u(t);
  const n = Ju(e.details);
  switch (e.code) {
    case "pageSetNotFound":
      return u("refusals.pageSetNotFound", { set: no(n.name) });
    case "pageSetMalformed":
      return u("refusals.pageSetMalformed", { set: no(n.set) });
    case "pageSetMemberMissing": {
      const r = (Array.isArray(n.missing) ? n.missing : []).map((s) => no(Ju(s).name)).join(", ");
      return u("refusals.pageSetMemberMissing", { set: no(n.set), names: r || "?" });
    }
    case "pageSetLoop": {
      const o = Array.isArray(n.chain) ? n.chain.map((r) => no(r)) : [];
      return u("refusals.pageSetLoop", { set: o[0] ?? "?", chain: o.join(" → ") || "?" });
    }
    case "pageSetDuplicatePage": {
      const o = (r) => typeof r == "number" ? String(r + 1) : "?";
      return u("refusals.pageSetDuplicatePage", {
        set: no(n.set),
        project: no(n.project),
        first: o(n.first),
        second: o(n.second)
      });
    }
    case "projectNameNotFree":
      return u(
        n.reason === "unfinishedCopy" ? "refusals.projectNameUnfinishedCopy" : n.reason === "claimed" ? "refusals.projectNameClaimed" : "refusals.projectNameLeftovers",
        { project: no(n.id) }
      );
    case "exportPageLimitExceeded":
    case "pdfPageLimitExceeded":
      return u("refusals.exportPageLimit", { count: Zu(n.pages), limit: Zu(n.limit) });
    case "exportPixelLimitExceeded":
    case "pdfPixelLimitExceeded":
      return u("refusals.exportPixelLimit");
    default:
      return null;
  }
}
const wS = 4294967295, jS = 65535, SS = 33, el = 30, tl = 46, kS = Uint32Array.from({ length: 256 }, (e, t) => {
  let n = t;
  for (let o = 0; o < 8; o += 1) n = n & 1 ? n >>> 1 ^ 3988292384 : n >>> 1;
  return n >>> 0;
});
function CS(e) {
  let t = 4294967295;
  for (let n = 0; n < e.length; n += 1)
    t = kS[(t ^ e[n]) & 255] ^ t >>> 8;
  return (t ^ 4294967295) >>> 0;
}
function ES(e) {
  return e.reduce(
    (t, n) => t + el + tl + 2 * n.name.length + n.data.size,
    22
  );
}
async function NS(e) {
  if (ES(e) > wS || e.length > jS)
    throw new RangeError("the files are too large for one ZIP");
  const t = [], n = [];
  let o = 0, r = 0;
  for (const a of e) {
    const c = new TextEncoder().encode(a.name), l = CS(new Uint8Array(await a.data.arrayBuffer())), d = (h, v) => {
      h.setUint16(v, 20, !0), h.setUint16(v + 8, SS, !0), h.setUint32(v + 10, l, !0), h.setUint32(v + 14, a.data.size, !0), h.setUint32(v + 18, a.data.size, !0), h.setUint16(v + 22, c.length, !0);
    }, f = new DataView(new ArrayBuffer(el));
    f.setUint32(0, 67324752, !0), d(f, 4), t.push(f.buffer, c, a.data);
    const p = new DataView(new ArrayBuffer(tl));
    p.setUint32(0, 33639248, !0), p.setUint16(4, 20, !0), d(p, 6), p.setUint32(42, o, !0), n.push(p.buffer, c), o += el + c.length + a.data.size, r += tl + c.length;
  }
  const s = new DataView(new ArrayBuffer(22));
  return s.setUint32(0, 101010256, !0), s.setUint16(8, e.length, !0), s.setUint16(10, e.length, !0), s.setUint32(12, r, !0), s.setUint32(16, o, !0), new Blob([...t, ...n, s.buffer], { type: "application/zip" });
}
const PS = 0.5;
function Jr(e, t = !1) {
  return {
    textAlign: "left",
    cursor: t ? "not-allowed" : "pointer",
    // A disabled choice must look disabled, not only act disabled (1.17.0).
    // The same factor applies in both themes: it dims the label and the box.
    opacity: t ? PS : 1,
    ...e ? {
      backgroundColor: "var(--color-accent-soft)",
      color: "var(--color-ink)",
      borderColor: "var(--color-accent)",
      boxShadow: "inset 3px 0 var(--color-accent)"
    } : {}
  };
}
function TS(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Nc(e) {
  return e.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "assemblash-export";
}
function RS(e) {
  return e < 1024 ? u("export.bytes", { count: ge(e) }) : e < 1024 * 1024 ? `${ge(Math.round(e / 102.4) / 10)} KB` : `${ge(Math.round(e / (1024 * 1024) * 10) / 10)} MB`;
}
function Zr(e) {
  return Um.find((t) => t.id === e)?.label ?? e.toUpperCase();
}
function Qu(e) {
  return e instanceof Ge ? Gm(e) ?? `${e.message} (${e.code})` : u("errors.unexpected", { message: String(e) });
}
function Ct(e) {
  return ge(nS(e));
}
function IS(e) {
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
function Qr(e) {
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
const ef = 3;
function MS({ layout: e, page: t, note: n }) {
  const c = e.pageWidthMm > 0 && e.pageHeightMm > 0 ? Math.min(44 / e.pageWidthMm, 36 / e.pageHeightMm) : 1, l = Math.max(4, e.pageWidthMm * c), d = Math.max(4, e.pageHeightMm * c), f = (52 - l) / 2, p = (44 - d) / 2, h = Math.max(2, e.artworkWidthMm * c), v = Math.max(2, e.artworkHeightMm * c), g = (52 - h) / 2, b = (44 - v) / 2, x = e.pageSize === "canvas" ? u("export.pagePreviewCanvasSize", {
    width: Ct(e.pageWidthMm),
    height: Ct(e.pageHeightMm),
    ptWidth: ge(t.width),
    ptHeight: ge(t.height)
  }) : u("export.pagePreviewSize", {
    width: Ct(e.pageWidthMm),
    height: Ct(e.pageHeightMm)
  }), w = e.hasPadding ? e.padYMm > 0 ? u("export.pagePreviewPadVertical", {
    width: Ct(e.artworkWidthMm),
    height: Ct(e.artworkHeightMm),
    pad: Ct(e.padYMm)
  }) : u("export.pagePreviewPadHorizontal", {
    width: Ct(e.artworkWidthMm),
    height: Ct(e.artworkHeightMm),
    pad: Ct(e.padXMm)
  }) : u("export.pagePreviewExact");
  return /* @__PURE__ */ i.jsx(Yt, { id: "export-page-preview", "data-has-padding": e.hasPadding ? "true" : "false", withBorder: !0, p: "xs", style: {
    backgroundColor: "var(--color-surface-subtle)",
    color: "var(--color-ink)",
    borderColor: "var(--color-line)"
  }, children: /* @__PURE__ */ i.jsxs(je, { gap: "sm", align: "center", wrap: "nowrap", children: [
    /* @__PURE__ */ i.jsxs("svg", { width: 52, height: 44, viewBox: "0 0 52 44", role: "img", "aria-label": u("export.pagePreviewAlt"), style: { flexShrink: 0 }, children: [
      /* @__PURE__ */ i.jsx("rect", { x: f, y: p, width: l, height: d, fill: "#ffffff", stroke: "var(--color-line-strong)", strokeWidth: 1, rx: 1 }),
      /* @__PURE__ */ i.jsx("rect", { x: g, y: b, width: h, height: v, fill: "var(--color-accent-soft)", stroke: "var(--color-accent)", strokeWidth: 1 })
    ] }),
    /* @__PURE__ */ i.jsxs(pe, { gap: 2, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ i.jsx(J, { id: "export-page-size-mm", size: "sm", fw: 600, children: x }),
      /* @__PURE__ */ i.jsx(J, { id: "export-page-padding", size: "xs", children: w }),
      n ? /* @__PURE__ */ i.jsx(J, { id: "export-page-mixed", size: "xs", children: n }) : null
    ] })
  ] }) });
}
function AS({ host: e, controller: t }) {
  const [n, o] = m.useState("png"), [r, s] = m.useState(Wu), [a, c] = m.useState(da), [l, d] = m.useState(!1), [f, p] = m.useState("auto"), [h, v] = m.useState({ status: "loading" }), [g, b] = m.useState(null), [x, w] = m.useState(/* @__PURE__ */ new Set()), [C, j] = m.useState(""), [k, R] = m.useState(null), [$, z] = m.useState(Ta), [E, A] = m.useState(Ra), [P, _] = m.useState("assemblash-export"), [O, B] = m.useState(null), [D, V] = m.useState([]), [I, N] = m.useState(null), [M, T] = m.useState(!1), [F, H] = m.useState(!1), [L, q] = m.useState(null), [X, ne] = m.useState(null);
  Me();
  const se = m.useRef(null), ue = m.useRef(0), fe = m.useRef(0), Ne = e.document(), te = e.pageSet(), G = n === "pdf", ce = n === "svg" || G && $ === "vector", he = Ec.find((W) => W.id === r) ?? Ec[0], ve = h.status === "ready" ? h.list : null, ee = ve !== null && ve.pages.length > 1, K = dS(f, G, te !== null), U = K === "set" && te !== null, Y = U || !ve ? null : ee ? uS(ve.pages, K === "set" ? "all" : K, g, x) : [...ve.pages], oe = Y?.[0] ?? (Ne ? { width: Ne.canvas.width, height: Ne.canvas.height } : null), Pe = oe ? { canvas: { width: oe.width, height: oe.height } } : null, $e = Y !== null && pS(Y), we = Y ? Y.some((W) => W.bleed) || !ee && Ne !== null && Gu(Ne) : Ne !== null && Gu(Ne), ke = !G && Y !== null && Y.length > 1, st = G && Pe ? Cc(Pe, E) : null, _e = ee && K === "selected" ? k ?? (x.size === 0 ? { kind: "empty", value: "" } : null) : null, Se = h.status !== "ready" || _e !== null || Y !== null && Y.length === 0;
  function wt(W) {
    const xe = Y?.length ? Y : oe ? [oe] : [];
    return ce ? 1 : Xu(xe, W);
  }
  function ze() {
    se.current && URL.revokeObjectURL(se.current), se.current = null, ne(null), N(null), B(null), V([]);
  }
  function tt() {
    ue.current += 1, T(!1), ze();
  }
  async function vn(W, xe, Oe) {
    fe.current += 1;
    const Nn = fe.current;
    v({ status: "loading" });
    try {
      const Q = cS(await op(W));
      if (Nn !== fe.current) return;
      const le = Q?.pages ?? [], ht = e.document()?.id, Gt = le.find((Be) => Be.id === xe) ?? le.find((Be) => Be.id === ht) ?? le[0] ?? null, Ae = fS(le, Oe);
      b(Gt?.id ?? null), w(Ae), j(fa(Yu(le, Ae))), R(null), v({ status: "ready", list: Q });
    } catch (Q) {
      Nn === fe.current && v({ status: "failed", text: Qu(Q) });
    }
  }
  function At(W) {
    W !== K && (tt(), p(W), W === "selected" && ve && x.size === 0 && g && on(/* @__PURE__ */ new Set([g])));
  }
  function on(W) {
    w(W), j(ve ? fa(Yu(ve.pages, W)) : ""), R(null);
  }
  function Lt(W, xe) {
    tt();
    const Oe = new Set(x);
    xe ? Oe.add(W) : Oe.delete(W), on(Oe);
  }
  function eo(W) {
    if (tt(), j(W), !ve) return;
    const xe = lS(W, ve.pages.length);
    R(xe.ok ? null : xe.problem), xe.ok ? w(new Set(xe.numbers.map((Oe) => ve.pages[Oe - 1].id))) : xe.problem.kind === "empty" && w(/* @__PURE__ */ new Set());
  }
  function to() {
    if (!oe || !Pe) return u("export.noProject");
    if (h.status === "loading") return u("export.pagesLoading");
    if (h.status === "failed") return "";
    if (U && te)
      return $ === "vector" ? u("export.pageSetVectorSummary", { count: ge(te.count), set: te.set }) : u("export.pageSetSummary", { count: ge(te.count), set: te.set });
    if (_e || Y && Y.length === 0) return u("export.noPages");
    if (ke && Y) {
      const Ae = hS(Nc(P), Y, Wm(n)), Be = Ae.length > ef ? `${Ae.slice(0, ef - 1).join(", ")} … ${Ae.at(-1)}` : Ae.join(", ");
      return `${Ke("export.batchSummary", Ae.length, { format: Zr(n), pages: fa(Y.map((Je) => Je.number)) })} ${Be}`;
    }
    const W = pa(oe, wt(he.longEdge)), xe = `${ge(W.width)} × ${ge(W.height)}`;
    if (n === "svg") return `${xe} · ${u("export.svgSummary")}`;
    if (!G) return `${xe} · ${u("export.imageSummary", { format: Zr(n) })}`;
    const Oe = Cc(Pe, E), Nn = Ct(Oe.pageWidthMm), Q = Ct(Oe.pageHeightMm), le = $ === "vector" ? u("export.vectorPdfSummary", { width: Nn, height: Q }) : u("export.rasterPdfSummary", { pixels: xe, width: Nn, height: Q }), ht = Y ?? null;
    return ht ? `${ee ? Ke("export.pdfPagesNumbered", ht.length, { pages: fa(ht.map((Ae) => Ae.number)) }) : Ke("export.pdfPages", ht.length)} · ${le}` : le;
  }
  m.useEffect(() => {
    const W = () => {
      const xe = e.document(), Oe = e.project();
      if (!xe || !Oe) {
        e.say(u("export.projectRequired"), "error");
        return;
      }
      tt(), _(Nc(xe.name ?? Oe)), o("png"), s(Wu), c(da), d(!1), p("auto"), z(Ta), A(Ra), q(Oe), H(!0), vn(Oe, xe.id, /* @__PURE__ */ new Set());
    };
    return t.current = W, window.addEventListener("assemblash:export-open", W), () => {
      window.removeEventListener("assemblash:export-open", W), t.current = null, se.current && URL.revokeObjectURL(se.current);
    };
  }, [t, e]);
  function at(W) {
    W !== n && (tt(), o(W), W === "pdf" && s("original"));
  }
  async function Kt(W) {
    if (W.preventDefault(), M || Se || !W.currentTarget.reportValidity()) return;
    const xe = e.document();
    if (!L || !xe || !oe) return;
    if (e.project() !== L) {
      En();
      return;
    }
    const Oe = wt(he.longEdge), Nn = pa(oe, Oe), Q = Zr(n), le = Nc(P);
    _(le);
    const ht = ke && Y ? Km(le, Y) : le, Gt = {
      ...sS({
        format: n,
        quality: a,
        pageSet: U && te ? te.set : null,
        pdfMode: $,
        pageSize: E
      }),
      ...G && l && we ? { print: !0 } : {},
      ...ve && Y ? mS(ve, Y, G) : {}
    }, Ae = n === "svg" && !ve?.named;
    n === "svg" && (Gt.format = "svg");
    const Be = aS(n, L, xe, ht, !Ae);
    tt();
    const Je = ue.current, qe = () => Je !== ue.current;
    T(!0), await e.guard(u("export.openButton"), async () => {
      if (!qe())
        try {
          const Te = Ae ? { path: "", ...Nn, bytes: 0 } : await Sb(L, ht, Oe, Gt), Ye = Te.files && Te.files.length > 1 ? Te.files : null, $t = Ye ? Ye.length : G && Te.pages !== void 0 ? Te.pages : null;
          if ($t !== null ? e.say(Ke("export.exportedCount", $t, { format: Q })) : Ae || e.say(u("export.exported", { width: ge(Te.width), height: ge(Te.height), format: Q })), qe()) return;
          let rn, Zo = Be.filename;
          if (Ye) {
            const Qo = [];
            for (const uc of Ye) {
              const aa = uc.path.slice(uc.path.lastIndexOf("/") + 1), nu = aa.lastIndexOf(".");
              if (Qo.push({ name: aa, data: await Ba(_a(L, aa.slice(0, nu), aa.slice(nu + 1)), uc) }), qe()) return;
            }
            rn = await NS(Qo), Zo = `${ht}.zip`;
          } else
            rn = Ae ? await vi(Be.url) : await Ba(Be.url, Te);
          if (qe()) return;
          se.current = URL.createObjectURL(rn), ne({ url: se.current, filename: Zo }), V(rS(Te.warnings).map((Qo) => (
            // Only a page set has pages of more than one project.
            U || Qo.project !== L ? Qo : { ...Qo, project: null }
          )));
          const dc = RS(Ae || Ye ? rn.size : Te.bytes);
          N(Ye ? Ke("export.readyFiles", Ye.length, { format: Q, size: dc }) : $t !== null ? Ke("export.readyCount", $t, { format: Q, size: dc }) : `${ge(Te.width)} × ${ge(Te.height)} ${u("export.ready", { format: Q, size: dc })}`), Ae && e.say(u("export.exported", { width: ge(Te.width), height: ge(Te.height), format: Q }));
        } catch (Te) {
          throw qe() || (B({ code: Te instanceof Ge ? Te.code : "unexpected", text: Qu(Te) }), Te instanceof Ge && (Te.code === "pageListChanged" || Te.code === "noSuchPage") && await vn(L, g, x)), Te;
        }
    }), qe() || T(!1);
  }
  const Co = U && te ? te.count : Y?.length ?? 1, Jo = M ? Co > 1 ? u("export.renderingPages", { count: ge(Co) }) : u("export.renderingSize", (() => {
    const W = oe ? pa(oe, wt(he.longEdge)) : { width: 0, height: 0 };
    return { width: ge(W.width), height: ge(W.height) };
  })()) : I ?? to(), Eo = ee && ve ? [
    { id: "this", icon: "ph-file", label: u("export.pagesCurrent", { page: ge(ve.pages.find((W) => W.id === g)?.number ?? 1) }) },
    { id: "selected", icon: "ph-check-square", label: u("export.pagesSelected") },
    { id: "all", icon: "ph-files", label: Ke("export.pagesAll", ve.pages.length) }
  ] : [{ id: "this", icon: "ph-file", label: u("export.pagesThis") }];
  G && te && Eo.push({ id: "set", icon: "ph-stack", label: u("export.pagesSet", { count: ge(te.count), set: te.set }) });
  const En = () => {
    fe.current += 1, H(!1), tt();
  };
  return /* @__PURE__ */ i.jsx(pt, { id: "export-dialog", "data-state": F ? "open" : "closed", opened: F, onClose: En, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, children: /* @__PURE__ */ i.jsx("div", { className: "export-mantine-root", children: /* @__PURE__ */ i.jsx("form", { id: "export-form", onSubmit: (W) => {
    Kt(W);
  }, children: /* @__PURE__ */ i.jsxs(pe, { gap: "sm", children: [
    /* @__PURE__ */ i.jsxs(je, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: u("export.eyebrow") }),
        /* @__PURE__ */ i.jsx(J, { component: "h2", fw: 700, size: "lg", children: u("export.title") })
      ] }),
      /* @__PURE__ */ i.jsx(re, { type: "button", variant: "subtle", "aria-label": u("common.close"), onClick: En, children: "×" })
    ] }),
    /* @__PURE__ */ i.jsxs(pe, { gap: "xs", children: [
      /* @__PURE__ */ i.jsxs(je, { gap: "xs", role: "group", "aria-label": u("export.presets"), id: "export-presets", children: [
        /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: u("export.presets") }),
        [
          ["png", "original", u("export.original")],
          ["jpeg", "2k", "2K"],
          ["png", "4k", "4K"],
          ["pdf", "original", u("export.original")]
        ].map(([W, xe, Oe]) => /* @__PURE__ */ i.jsxs(
          re,
          {
            "data-preset": W + "-" + xe,
            type: "button",
            size: "compact-xs",
            disabled: M,
            variant: "light",
            onClick: () => {
              at(W), s(xe), c(da), d(!1), f === "set" && p("auto"), z(Ta), A(Ra), tt();
            },
            children: [
              Zr(W),
              " · ",
              Oe
            ]
          },
          W + xe
        ))
      ] }),
      /* @__PURE__ */ i.jsx(J, { fw: 600, children: u("export.format") }),
      /* @__PURE__ */ i.jsx(Dn, { id: "export-formats", role: "radiogroup", "aria-label": u("export.format"), cols: { base: 2, xs: 3, md: 5 }, spacing: "xs", onKeyDown: Qr, children: Um.map((W) => /* @__PURE__ */ i.jsx(Yt, { component: "button", type: "button", "data-format": W.id, role: "radio", "aria-checked": n === W.id, withBorder: !0, p: "xs", style: Jr(n === W.id), onClick: () => at(W.id), children: /* @__PURE__ */ i.jsxs(pe, { gap: 4, children: [
        /* @__PURE__ */ i.jsxs(je, { gap: "xs", children: [
          /* @__PURE__ */ i.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ i.jsx("b", { children: W.label })
        ] }),
        /* @__PURE__ */ i.jsx(J, { size: "xs", children: u(W.detail) })
      ] }) }, W.id)) })
    ] }),
    F && h.status === "failed" && L ? /* @__PURE__ */ i.jsx(bS, { text: h.text, retry: () => {
      tt(), vn(L, g ?? Ne?.id ?? null, x);
    } }) : null,
    F && L && Eo.length > 1 ? /* @__PURE__ */ i.jsx(
      yS,
      {
        project: L,
        pages: ve?.pages ?? [],
        options: Eo,
        scope: ee || K === "set" ? K : "this",
        selected: x,
        range: C,
        problem: _e,
        choiceStyle: Jr,
        onKeyDown: Qr,
        onScope: At,
        onToggle: Lt,
        onRange: eo
      }
    ) : null,
    n === "pdf" ? /* @__PURE__ */ i.jsxs(pe, { gap: "xs", children: [
      /* @__PURE__ */ i.jsx(J, { fw: 600, children: u("export.pdfMode") }),
      /* @__PURE__ */ i.jsx(Dn, { id: "export-pdf-mode", role: "radiogroup", "aria-label": u("export.pdfMode"), cols: 2, spacing: "xs", onKeyDown: Qr, children: Qj.map((W) => /* @__PURE__ */ i.jsx(Yt, { component: "button", type: "button", "data-pdf-mode": W.id, role: "radio", "aria-checked": $ === W.id, withBorder: !0, p: "xs", style: Jr($ === W.id), onClick: () => {
        tt(), z(W.id);
      }, children: /* @__PURE__ */ i.jsxs(pe, { gap: 4, children: [
        /* @__PURE__ */ i.jsxs(je, { gap: "xs", children: [
          /* @__PURE__ */ i.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ i.jsx("b", { children: u(W.label) })
        ] }),
        /* @__PURE__ */ i.jsx(J, { size: "xs", children: u(W.detail) })
      ] }) }, W.id)) })
    ] }) : null,
    n === "pdf" ? /* @__PURE__ */ i.jsxs(pe, { gap: "xs", children: [
      /* @__PURE__ */ i.jsx(J, { fw: 600, children: u("export.pageSize") }),
      /* @__PURE__ */ i.jsx(Dn, { id: "export-page-size", role: "radiogroup", "aria-label": u("export.pageSize"), cols: { base: 2, xs: 4 }, spacing: "xs", onKeyDown: Qr, children: eS.map((W) => {
        const xe = Pe ? Cc(Pe, W.id) : null;
        return /* @__PURE__ */ i.jsx(Yt, { component: "button", type: "button", "data-page-size": W.id, role: "radio", "aria-checked": E === W.id, withBorder: !0, p: "xs", style: Jr(E === W.id), onClick: () => {
          tt(), A(W.id);
        }, children: /* @__PURE__ */ i.jsxs(pe, { gap: 4, children: [
          /* @__PURE__ */ i.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
            /* @__PURE__ */ i.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ i.jsx("b", { children: u(W.label) })
          ] }),
          /* @__PURE__ */ i.jsx(J, { size: "xs", children: xe ? u("export.pageSizeMm", { width: Ct(xe.pageWidthMm), height: Ct(xe.pageHeightMm) }) : "" })
        ] }) }, W.id);
      }) }),
      st && oe ? /* @__PURE__ */ i.jsx(
        MS,
        {
          layout: st,
          page: oe,
          note: $e && Y ? u("export.pagesMixed", { page: ge(Y[0].number) }) : null
        }
      ) : null
    ] }) : null,
    /* @__PURE__ */ i.jsxs(pe, { id: "export-resolution-row", "aria-disabled": ce, gap: "xs", children: [
      /* @__PURE__ */ i.jsx(J, { fw: 600, children: u("export.resolution") }),
      /* @__PURE__ */ i.jsx(je, { id: "export-options", role: "radiogroup", "aria-label": u("export.resolution"), "aria-disabled": ce, grow: !0, onKeyDown: Qr, children: Ec.map((W) => {
        const xe = oe ? pa(oe, Xu(Y?.length ? Y : [oe], W.longEdge)) : null;
        return /* @__PURE__ */ i.jsx(Yt, { component: "button", type: "button", "data-resolution": W.id, disabled: ce, role: "radio", "aria-checked": r === W.id && !ce, withBorder: !0, p: "xs", style: Jr(r === W.id && !ce, ce), onClick: () => {
          s(W.id), tt();
        }, children: /* @__PURE__ */ i.jsxs(pe, { gap: 4, children: [
          /* @__PURE__ */ i.jsxs(je, { gap: "xs", children: [
            /* @__PURE__ */ i.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ i.jsx("b", { children: W.id === "original" ? u("export.original") : W.id === "8k" ? u("export.resolution8k") : W.label })
          ] }),
          /* @__PURE__ */ i.jsx(J, { size: "sm", children: xe ? `${ge(xe.width)} × ${ge(xe.height)}` : u(W.id === "original" ? "export.documentSize" : `export.longEdge${W.id}`) })
        ] }) }, W.id);
      }) })
    ] }),
    n === "jpeg" ? /* @__PURE__ */ i.jsx(Cr, { id: "export-quality", label: u("export.quality"), description: u("export.qualityHint"), value: a, min: 1, max: 100, step: 1, clampBehavior: "strict", allowDecimal: !1, required: !0, onChange: (W) => {
      tt(), c(typeof W == "number" ? W : Number(W) || da);
    } }) : null,
    n === "pdf" && we ? /* @__PURE__ */ i.jsx(mn, { id: "export-print", label: u("export.print"), description: u("export.printHint"), checked: l, onChange: (W) => {
      tt(), d(W.currentTarget.checked);
    } }) : null,
    /* @__PURE__ */ i.jsx(et, { id: "export-name", label: u("export.fileName"), value: P, onChange: (W) => {
      tt(), _(W.currentTarget.value);
    }, pattern: "[A-Za-z0-9_-]+", maxLength: 60, required: !0 }),
    D.length > 0 ? /* @__PURE__ */ i.jsx(Yt, { id: "export-warnings", role: "status", "aria-label": u("export.warningsLabel"), withBorder: !0, p: "sm", style: {
      backgroundColor: "var(--color-surface-subtle)",
      color: "var(--color-ink)",
      borderColor: "var(--color-line)",
      borderLeft: "3px solid var(--color-accent)"
    }, children: /* @__PURE__ */ i.jsxs(pe, { gap: 6, children: [
      /* @__PURE__ */ i.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
        /* @__PURE__ */ i.jsx("i", { className: "ph ph-warning", "aria-hidden": "true", style: { color: "var(--color-accent)" } }),
        /* @__PURE__ */ i.jsx(J, { size: "sm", fw: 600, children: Ke("export.vectorFallbackHeading", D.length) })
      ] }),
      /* @__PURE__ */ i.jsx("ul", { style: { margin: 0, paddingLeft: "1.25rem", fontSize: "var(--text-sm)" }, children: D.map((W, xe) => /* @__PURE__ */ i.jsx(
        "li",
        {
          "data-warning-code": "pdfVectorFallback",
          "data-warning-page": W.page ?? "",
          "data-warning-layer": W.layerId ?? "",
          "data-warning-project": W.project ?? "",
          children: IS(W)
        },
        `${W.page ?? ""}-${W.project ?? ""}-${W.layerId ?? ""}-${xe}`
      )) })
    ] }) }) : null,
    O ? /* @__PURE__ */ i.jsx(J, { id: "export-error", role: "alert", c: "red", fw: 500, "data-error-code": O.code, children: O.text }) : null,
    /* @__PURE__ */ i.jsxs("div", { className: "export-footer", children: [
      /* @__PURE__ */ i.jsx(J, { id: "export-summary", "aria-live": "polite", size: "sm", fw: 500, children: Jo }),
      /* @__PURE__ */ i.jsxs(je, { justify: "flex-end", gap: "xs", children: [
        /* @__PURE__ */ i.jsxs(re, { id: "export-download", component: "a", href: X?.url ?? "#", download: X?.filename, hidden: !X, variant: "default", children: [
          /* @__PURE__ */ i.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
          " ",
          u("common.download")
        ] }),
        /* @__PURE__ */ i.jsx(re, { id: "export-cancel", type: "button", variant: "default", onClick: En, children: u("common.cancel") }),
        /* @__PURE__ */ i.jsxs(re, { id: "export-confirm", type: "submit", loading: M, disabled: Se, value: "default", children: [
          /* @__PURE__ */ i.jsx("i", { className: `ph ${M ? "ph-circle-notch" : "ph-export"}`, "aria-hidden": "true" }),
          " ",
          M ? u("export.rendering") : u("export.confirm", { format: Zr(n) })
        ] })
      ] })
    ] })
  ] }) }) }) });
}
function LS(e) {
  const t = TS("export-dialog-mount"), n = { current: null };
  return He("export", t, /* @__PURE__ */ i.jsx(AS, { host: e, controller: n })), { open: () => {
    n.current ? n.current() : queueMicrotask(() => n.current?.());
  } };
}
function tf(e, t, n) {
  const o = n * Math.PI / 180, r = Math.sin(o), s = Math.cos(o);
  return { x: e * s - t * r, y: e * r + t * s };
}
function Ja(e) {
  const t = e.rotation * Math.PI / 180, n = Math.abs(Math.sin(t)), o = Math.abs(Math.cos(t)), r = e.width * o + e.height * n, s = e.width * n + e.height * o, a = e.x + e.width / 2, c = e.y + e.height / 2;
  return {
    x: a - r / 2,
    y: c - s / 2,
    width: r,
    height: s
  };
}
function Ed(e) {
  if (e.length === 0) return { x: 0, y: 0, width: 0, height: 0 };
  const t = e.map(Ja), n = Math.min(...t.map((a) => a.x)), o = Math.min(...t.map((a) => a.y)), r = Math.max(...t.map((a) => a.x + a.width)), s = Math.max(...t.map((a) => a.y + a.height));
  return { x: n, y: o, width: r - n, height: s - o };
}
function Ym(e, t) {
  const n = e.width ?? 0, o = e.height ?? 0;
  if (!(n > 0) || !(o > 0)) return { width: 300, height: 200 };
  const r = Math.min(t.width / n, t.height / o, 1);
  return {
    width: Math.max(1, Math.round(n * r)),
    height: Math.max(1, Math.round(o * r))
  };
}
function Xm(e, t, n, o = !1) {
  const r = n.width / (o ? t.width : Math.max(1, t.width)), s = n.height / (o ? t.height : Math.max(1, t.height)), a = n.x + (e.x + e.width / 2 - t.x) * r, c = n.y + (e.y + e.height / 2 - t.y) * s, l = o ? e.width * r : Math.max(1, e.width * r), d = o ? e.height * s : Math.max(1, e.height * s);
  return {
    x: a - l / 2,
    y: c - d / 2,
    width: l,
    height: d
  };
}
function Pc(e) {
  const t = new DataView(new ArrayBuffer(8));
  return t.setFloat64(0, e), t.setBigUint64(0, t.getBigUint64(0) + 1n), t.getFloat64(0);
}
function $S(e, t, n, o, r, s, a = [e]) {
  if (![e.x, e.y, e.width, e.height, t, o, r].every(Number.isFinite)) return null;
  const c = n.includes("e") ? 1 : n.includes("w") ? -1 : 0, l = n.includes("s") ? 1 : n.includes("n") ? -1 : 0, d = tf(o, r, -t), f = c * d.x * (s.centre ? 2 : 1), p = l * d.y * (s.centre ? 2 : 1);
  if (f === 0 && p === 0) return { ...e };
  if (!(e.width > 0 && e.height > 0) || a.length === 0 || a.some((E) => !Number.isFinite(E.width) || !Number.isFinite(E.height) || E.width <= 0 || E.height <= 0)) return null;
  const h = 1 + f / e.width, v = 1 + p / e.height;
  if (![h, v].every(Number.isFinite)) return null;
  const g = Math.max(...a.map((E) => Math.min(1, E.width) / E.width)), b = Math.max(...a.map((E) => Math.min(1, E.height) / E.height));
  let x, w;
  if (s.ratio) {
    const E = c && l ? Math.abs(h - 1) >= Math.abs(v - 1) ? h : v : c ? h : v;
    x = w = Math.max(E, g, b);
  } else
    x = c ? Math.max(h, g) : 1, w = l ? Math.max(v, b) : 1;
  for (let E = 0; E < 4; E += 1) {
    const A = a.some((_) => _.width * x < Math.min(1, _.width)), P = a.some((_) => _.height * w < Math.min(1, _.height));
    if (!A && !P) break;
    s.ratio ? x = w = Pc(x) : (A && (x = Pc(x)), P && (w = Pc(w)));
  }
  if (x === 1 && w === 1) return { ...e };
  const C = e.width * x, j = e.height * w, k = tf(
    s.centre ? 0 : c * (C - e.width) / 2,
    s.centre ? 0 : l * (j - e.height) / 2,
    t
  ), R = {
    x: e.x + e.width / 2 + k.x - C / 2,
    y: e.y + e.height / 2 + k.y - j / 2,
    width: C,
    height: j
  };
  if (t === 0 && (R.x = s.centre || c === 0 ? e.x + (e.width - C) / 2 : c > 0 ? e.x : e.x + e.width - C, R.y = s.centre || l === 0 ? e.y + (e.height - j) / 2 : l > 0 ? e.y : e.y + e.height - j), !Object.values(R).every(Number.isFinite) || C <= 0 || j <= 0) return null;
  const $ = R.width / e.width, z = R.height / e.height;
  return a.some((E) => {
    const A = E.width * $, P = E.height * z;
    return !Number.isFinite(A) || !Number.isFinite(P) || A < Math.min(1, E.width) || P < Math.min(1, E.height);
  }) ? null : R;
}
function DS(e, t) {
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
      const c = a.shape;
      if (a.stroke || typeof a.fill != "string" || typeof c != "object" || c === null || !("kind" in c) || c.kind !== "rect" || "cornerRadius" in c && c.cornerRadius !== 0) return null;
    } else return null;
  }
  return s;
}
function zS(e, t, n) {
  const o = (e.transform.rotation ?? 0) * Math.PI / 180, r = Math.cos(o), s = Math.sin(o), a = e.transform.flipHorizontal ? -1 : 1, c = e.transform.flipVertical ? -1 : 1, l = (n.width - t.width) / 2, d = (n.height - t.height) / 2, f = n.x - t.x, p = n.y - t.y;
  if (e.type === "text" || e.type === "group") {
    const k = r * a * l - s * c * d, R = s * a * l + r * c * d, $ = e.type === "group" && (a < 0 || c < 0), z = [1, 0, 0, 1, f + ($ ? 0 : l) - k, p + ($ ? 0 : d) - R];
    return z.every(Number.isFinite) ? z : null;
  }
  const h = n.width / t.width, v = n.height / t.height, g = r * r * h + s * s * v, b = r * s * (h - v), x = s * s * h + r * r * v, w = t.x + t.width / 2, C = t.y + t.height / 2, j = [g, b, b, x, n.x + n.width / 2 - g * w - b * C, n.y + n.height / 2 - b * w - x * C];
  return j.every(Number.isFinite) ? j : null;
}
class Jm {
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
function OS(e, t, n, o) {
  let r = null;
  const s = (a) => a === e || a === t;
  return e.addEventListener("pointerdown", (a) => {
    if (r) {
      r();
      return;
    }
    if (!s(a.target) || a.button !== 0 || !a.isPrimary || !n()) return;
    a.preventDefault();
    const c = a.target === t, l = t.getBoundingClientRect(), d = { x: a.clientX, y: a.clientY }, f = new AbortController(), p = { signal: f.signal };
    let h;
    const v = () => {
      f.abort(), h?.remove(), r = null;
    };
    r = v;
    const g = (x) => Math.hypot(x.clientX - d.x, x.clientY - d.y) > 3, b = (x) => {
      const w = Math.min(l.right, Math.max(l.left, x.clientX)), C = Math.min(l.bottom, Math.max(l.top, x.clientY));
      return {
        left: Math.min(d.x, w),
        top: Math.min(d.y, C),
        right: Math.max(d.x, w),
        bottom: Math.max(d.y, C)
      };
    };
    window.addEventListener("pointermove", (x) => {
      if (x.pointerId !== a.pointerId || !h && !g(x)) return;
      if (!c || !n()) return v();
      h || (h = document.createElement("div"), h.className = "selection-marquee", t.append(h));
      const w = b(x);
      h.style.left = `${100 * (w.left - l.left) / l.width}%`, h.style.top = `${100 * (w.top - l.top) / l.height}%`, h.style.width = `${100 * (w.right - w.left) / l.width}%`, h.style.height = `${100 * (w.bottom - w.top) / l.height}%`;
    }, p), window.addEventListener("pointerup", (x) => {
      if (x.pointerId !== a.pointerId || (v(), x.button !== 0 || !n())) return;
      if (!h && !g(x)) {
        s(document.elementFromPoint(x.clientX, x.clientY)) && o([], !1);
        return;
      }
      if (!c) return;
      const w = b(x), C = [...t.querySelectorAll(".layer-hitbox")].filter((j) => {
        const k = j.getBoundingClientRect();
        return k.right >= w.left && k.left <= w.right && k.bottom >= w.top && k.top <= w.bottom;
      }).map((j) => j.dataset.id).filter((j) => !!j);
      o(C, a.shiftKey);
    }, p), window.addEventListener("pointercancel", v, p), window.addEventListener("blur", v, p), window.addEventListener("wheel", v, { ...p, capture: !0, passive: !0 }), window.addEventListener("pointerdown", v, { ...p, capture: !0 });
  }), () => r?.();
}
const Tc = ["context.duplicate", "context.lock", "context.unlock", "context.bringForward", "context.sendBackward", "context.delete"];
function FS({ commands: e, protectedLayer: t }) {
  return Me(), /* @__PURE__ */ i.jsx("div", { role: "group", "aria-label": u("editor.selectionTools"), className: "selection-tools float-surface", children: e.map((n) => {
    const o = t && (n.key === "context.lock" || n.key === "context.unlock"), r = u(o ? "layers.protectedMark" : n.key);
    return /* @__PURE__ */ i.jsx(Ko, { label: r, openDelay: 350, withArrow: !0, children: /* @__PURE__ */ i.jsx(
      fn,
      {
        size: 30,
        variant: "subtle",
        color: n.key === "context.delete" ? "red" : "gray",
        "aria-label": r,
        "data-selection-action": n.key,
        disabled: n.disabled,
        onClick: () => n.run(),
        children: /* @__PURE__ */ i.jsx("i", { className: `ph ${o ? "ph-shield-check" : n.icon}`, "aria-hidden": "true" })
      }
    ) }, n.key);
  }) });
}
function _S(e, t, n) {
  let o = 0;
  const r = () => {
    o = 0;
    const c = t.querySelector(".handle-box")?.getBoundingClientRect(), l = e.firstElementChild;
    if (!c || !l) {
      e.hidden = !0;
      return;
    }
    e.hidden = !1;
    const d = t.getBoundingClientRect(), f = n(), p = d.left + f.left, h = d.left + t.clientWidth - f.right, v = d.top + f.top, g = d.top + t.clientHeight - f.bottom, { width: b, height: x } = l.getBoundingClientRect(), w = c.top - x - 46, C = c.bottom + 14, j = w >= v ? w : C;
    if (c.right <= p || c.left >= h || c.bottom <= v || c.top >= g || b > h - p || j + x > g) {
      e.hidden = !0;
      return;
    }
    const k = Math.max(p, Math.min(h - b, (c.left + c.right - b) / 2));
    e.style.left = `${Math.round(k - d.left)}px`, e.style.top = `${Math.round(j - d.top)}px`;
  }, s = () => {
    !o && e.firstElementChild && (o = requestAnimationFrame(r));
  };
  t.addEventListener("scroll", s, { passive: !0 }), window.addEventListener("resize", s);
  let a;
  return {
    reposition: s,
    set(c, l) {
      if (!c.length) {
        e.hidden = !0, a?.(), a = void 0;
        return;
      }
      const d = c.filter((f) => f.kind === "item" && Tc.includes(f.key));
      d.sort((f, p) => Tc.indexOf(f.key) - Tc.indexOf(p.key)), a = He("selection-tools", e, /* @__PURE__ */ i.jsx(FS, { commands: d, protectedLayer: l })), o || (o = requestAnimationFrame(r));
    }
  };
}
const BS = 0.1, VS = 8, HS = [0.125, 0.1768, 0.25, 0.3536, 0.5, 0.7071, 1], qS = 2048, US = 4096, WS = 32;
function Za(e) {
  return Number.isFinite(e) ? Math.min(VS, Math.max(BS, e)) : 1;
}
function Zm(e, t, n = qS) {
  const o = Math.max(e.width, e.height), r = HS, s = Number.isFinite(t) && t > 0 ? Math.min(1, t) : 1;
  let a = r.find((c) => c >= s - 1e-9) ?? 1;
  if (Number.isFinite(o) && o > 0 && o * a > n) {
    const c = r.filter((l) => o * l <= n);
    a = c.length > 0 ? c[c.length - 1] : Math.max(1e-4, Math.floor(n / o * 1e4) / 1e4);
  }
  return a;
}
function Qm(e, t) {
  return Number.isFinite(t) && t > e * 1.001;
}
function eg(e, t, n) {
  if (t.width <= 0 || t.height <= 0) return null;
  const o = Math.max(t.left, n.left), r = Math.max(t.top, n.top), s = Math.min(t.left + t.width, n.left + n.width), a = Math.min(t.top + t.height, n.top + n.height);
  if (s <= o || a <= r) return null;
  const c = e.width / t.width, l = e.height / t.height;
  return {
    x: (o - t.left) * c,
    y: (r - t.top) * l,
    width: (s - o) * c,
    height: (a - r) * l
  };
}
function tg(e, t, n, o = 0, r = US) {
  if (![e.width, e.height, t.x, t.y, t.width, t.height, n].every(Number.isFinite) || e.width <= 0 || e.height <= 0 || t.width <= 0 || t.height <= 0 || n <= 0) return null;
  let s = Math.fround(Math.min(n, WS));
  const a = Math.min(e.width, t.x + t.width) - Math.max(0, t.x), c = Math.min(e.height, t.y + t.height) - Math.max(0, t.y);
  if (a <= 0 || c <= 0) return null;
  const l = Math.max(a, c) * s;
  if (l > r - 2 && (s = Math.fround(s * ((r - 2) / l))), !(s > 0)) return null;
  const d = (b, x, w) => {
    const C = Math.floor(w * s + 1e-9);
    if (C < 1) return null;
    const j = Math.min(C, Math.max(0, Math.floor(b * s + 1e-9))), k = Math.min(C, Math.max(0, Math.ceil((b + x) * s - 1e-9)));
    if (k <= j) return null;
    const R = Math.max(0, Math.floor((r - (k - j)) / 2)), $ = Math.max(0, Math.min(Math.round(o), R));
    return { from: Math.max(0, j - $), to: Math.min(C, k + $) };
  }, f = d(t.x, t.width, e.width), p = d(t.y, t.height, e.height);
  if (!f || !p) return null;
  const h = (b, x, w) => {
    const C = b / s;
    let j = (x - b) / s;
    for (let k = 0; k < 8 && C + j > w; k += 1) j *= 1 - 2 ** -52;
    return C + j > w && (j = Math.max(0, w - C) * (1 - 2 ** -40)), { start: C, length: j };
  }, v = h(f.from, f.to, e.width), g = h(p.from, p.to, e.height);
  return v.length <= 0 || g.length <= 0 ? null : {
    x: v.start,
    y: g.start,
    w: v.length,
    h: g.length,
    scale: s,
    pixels: {
      x: f.from,
      y: p.from,
      width: f.to - f.from,
      height: p.to - p.from
    }
  };
}
function ng(e, t, n, o = 0) {
  const r = Math.max(0, t.x), s = Math.max(0, t.y), a = Math.min(n.width, t.x + t.width), c = Math.min(n.height, t.y + t.height);
  return e.x <= r + o && e.y <= s + o && e.x + e.w >= a - o && e.y + e.h >= c - o;
}
function Nd(e, t) {
  const n = e.width >= e.height, o = n ? e.width : e.height, r = Math.max(1, Math.round(o * t)), s = r / o;
  return {
    width: n ? r : e.width * s,
    height: n ? e.height * s : r,
    scale: s
  };
}
function og(e, t, n, o) {
  const r = Number.isFinite(o) && o > 0 ? o : 1, s = (d) => Math.floor(d * r + 1e-6) / r, a = (d, f, p, h) => {
    const v = Math.max(0, f - p - h), g = Math.max(0, v - Math.max(0, Math.min(n, v / 2))), b = d + p;
    return { before: Math.max(0, s(b + g) - b), after: s(g) };
  }, c = a(e.left, e.width, t.left, t.right), l = a(e.top, e.height, t.top, t.bottom);
  return { left: c.before, right: c.after, top: l.before, bottom: l.after };
}
function KS(e, t, n, o) {
  const r = (s, a, c, l, d) => {
    const f = s + l;
    return { min: Math.min(f, s + a - d - c), max: f };
  };
  return {
    left: r(e.left, e.width, t.width, n.left + o.left, n.right + o.right),
    top: r(e.top, e.height, t.height, n.top + o.top, n.bottom + o.bottom)
  };
}
function GS(e) {
  if (typeof e != "string") return !1;
  const t = /^v?(\d+)\.(\d+)\.(\d+)(?![\d.])/.exec(e.trim());
  if (!t) return !1;
  const [n, o, r] = [Number(t[1]), Number(t[2]), Number(t[3])];
  return n !== 1 ? n > 1 : o !== 16 ? o > 16 : r >= 1;
}
function YS(e) {
  const t = [137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82];
  if (e.length < 24 || t.some((o, r) => e[r] !== o)) return null;
  const n = (o) => (e[o] << 24 | e[o + 1] << 16 | e[o + 2] << 8 | e[o + 3]) >>> 0;
  return { width: n(16), height: n(20) };
}
function nf(e, t) {
  return Math.abs(e.width - t.width) <= 1 && Math.abs(e.height - t.height) <= 1;
}
const XS = "Aa Bb 0123", nr = /* @__PURE__ */ new Map(), nl = /* @__PURE__ */ new WeakMap(), ol = /* @__PURE__ */ new WeakSet();
function JS(e) {
  let t = nr.get(e);
  if (!t && (t = vi(e).catch((n) => {
    throw nr.delete(e), n;
  }), nr.set(e, t), nr.size > 64)) {
    const n = nr.keys().next().value;
    n && nr.delete(n);
  }
  return t;
}
function rl(e) {
  for (const t of e.querySelectorAll("img[data-font-specimen]")) {
    const n = nl.get(t);
    n && URL.revokeObjectURL(n), nl.delete(t), ol.add(t), t.removeAttribute("src");
  }
}
function ZS(e, t, n) {
  const o = window.document.createElement("span");
  o.className = "font-specimen";
  const r = window.document.createElement("img");
  r.className = "font-specimen-image", r.dataset.fontSpecimen = "", r.alt = "", r.setAttribute("aria-hidden", "true");
  const s = window.document.createElement("span");
  s.className = "font-specimen-status", s.hidden = !0, o.append(r, s), e.append(o), JS(t).then((a) => {
    if (!r.isConnected || ol.has(r)) return;
    const c = URL.createObjectURL(a);
    nl.set(r, c), r.src = c, s.hidden = !0;
  }).catch(() => {
    !r.isConnected || ol.has(r) || (s.textContent = u(n), s.hidden = !1);
  });
}
function QS(e) {
  return e.find((t) => t.weight === 400 && t.style === "normal") ?? e.find((t) => t.style === "normal") ?? e[0] ?? null;
}
function rg(e, t, n = XS) {
  ZS(e, Hc(t, n), "fonts.previewUnavailable");
}
function sg(e, t) {
  return t.filter((n) => n.family === e).sort((n, o) => n.weight - o.weight);
}
let ek = 0;
function tk({ host: e, value: t, disabled: n, label: o, onCommit: r }) {
  const s = m.useMemo(() => ({ initialFamily: t, initialDisabled: n }), []);
  return m.useEffect(() => {
    s.setFamily?.(t), s.setDisabled?.(n);
  }, [s, t, n]), s.label = o, /* @__PURE__ */ i.jsx("span", { className: "font-selector", children: /* @__PURE__ */ i.jsx(ag, { host: e, actions: s, onCommit: r }) });
}
let nk = 0;
function ok(e, t) {
  const n = e.trim().toLowerCase();
  return n ? t.families.find((o) => o.toLowerCase() === n) ?? null : null;
}
function rk({
  family: e,
  face: t,
  active: n,
  selected: o,
  id: r,
  onMouseDown: s
}) {
  const a = m.useRef(null);
  return m.useLayoutEffect(() => {
    const c = a.current;
    if (c)
      return t && rg(c, t), () => rl(c);
  }, [t]), /* @__PURE__ */ i.jsx("li", { ref: a, id: r, "data-family": e, className: n ? "active" : void 0, "aria-selected": o, onMouseDown: s, children: /* @__PURE__ */ i.jsxs(Ie.Option, { value: e, active: n, selected: o, children: [
    /* @__PURE__ */ i.jsx("span", { className: "font-selector-family", children: e }),
    /* @__PURE__ */ i.jsx(J, { component: "span", size: "xs", c: "dimmed", className: "font-selector-faces", children: t ? `${t.style === "italic" ? u("fonts.styleItalic") : u("fonts.styleNormal")} ${ge(t.weight)}` : u("fonts.facesUnknown") }),
    !t && /* @__PURE__ */ i.jsx("span", { className: "font-specimen-status", children: u("fonts.previewUnavailable") })
  ] }) });
}
function ag({
  host: e,
  onCommit: t,
  actions: n
}) {
  Me();
  const [o, r] = m.useState(n.initialFamily), [s, a] = m.useState(!1), [c, l] = m.useState(n.initialDisabled), [d, f] = m.useState(-1), p = m.useRef(null), h = m.useRef(""), v = m.useMemo(() => `font-selector-options-${++nk}`, []), g = cd({
    loop: !0,
    onDropdownClose: () => f(-1)
  }), b = e.store(), x = o.trim().toLowerCase(), w = x ? b.families.filter((E) => E.toLowerCase().includes(x)) : b.families, C = m.useCallback(() => {
    g.closeDropdown(), f(-1);
  }, [g]), j = m.useCallback((E) => {
    h.current = E, r(E), a(!1), C(), p.current?.blur(), t(E);
  }, [C, t]), k = m.useCallback(() => {
    C();
    const E = p.current?.value.trim() ?? "";
    if (!E || E.toLowerCase() === h.current.toLowerCase()) return;
    const A = ok(E, e.store());
    if (!A) {
      a(!0);
      return;
    }
    h.current = A, r(A), a(!1), t(A);
  }, [C, e, t]), R = m.useCallback(() => {
    r(p.current?.value ?? ""), a(!1), f(-1), g.openDropdown();
  }, [g]), $ = m.useCallback((E) => {
    p.current = E, E && (E.onfocus = () => $n.flushSync(() => R()), E.onblur = k, E.oninput = () => {
      $n.flushSync(() => {
        r(E.value), a(!1), f(-1), g.openDropdown();
      });
    }, E.onkeydown = (A) => $n.flushSync(() => z(A)));
  }, [n, k, R, z]);
  n.setFamily = (E) => {
    h.current = E, r(E), a(!1);
  }, n.setDisabled = (E) => {
    l(E), E && C();
  };
  function z(E) {
    if (E.key === "ArrowDown" || E.key === "ArrowUp") {
      E.preventDefault(), g.dropdownOpened || g.openDropdown(), w.length && f((A) => {
        const P = E.key === "ArrowDown" ? 1 : -1;
        return (A + P + w.length) % w.length;
      });
      return;
    }
    if (E.key === "Enter" && g.dropdownOpened && d >= 0) {
      const A = w[d];
      A && (E.preventDefault(), j(A));
      return;
    }
    E.key === "Escape" && g.dropdownOpened && (E.preventDefault(), E.stopPropagation(), C());
  }
  return m.useLayoutEffect(() => {
    d < 0 || document.getElementById(`${v}-${d}`)?.scrollIntoView({ block: "nearest" });
  }, [d, v]), /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsxs(
      Ie,
      {
        store: g,
        onOptionSubmit: j,
        position: "bottom-start",
        offset: 4,
        withinPortal: !1,
        floatingStrategy: "fixed",
        shadow: "md",
        onDismiss: () => C(),
        children: [
          /* @__PURE__ */ i.jsx(Ie.Target, { withKeyboardNavigation: !1, withAriaAttributes: !1, children: /* @__PURE__ */ i.jsx(
            et,
            {
              ref: $,
              value: o,
              autoComplete: "off",
              disabled: c,
              role: "combobox",
              "aria-autocomplete": "list",
              "aria-label": n.label ?? u("editor.fontFamily"),
              "aria-expanded": g.dropdownOpened,
              "aria-controls": v,
              "aria-activedescendant": d >= 0 ? `${v}-${d}` : void 0,
              onChange: (E) => {
                r(E.currentTarget.value), a(!1), f(-1), g.openDropdown();
              }
            }
          ) }),
          /* @__PURE__ */ i.jsxs(
            Ie.Dropdown,
            {
              className: "font-selector-list",
              hidden: !g.dropdownOpened,
              "aria-labelledby": `${v}-heading`,
              children: [
                /* @__PURE__ */ i.jsx(J, { component: "p", size: "xs", fw: 700, c: "dimmed", id: `${v}-heading`, className: "font-selector-heading", "data-i18n": "fonts.selectorHeading", children: u("fonts.selectorHeading") }),
                /* @__PURE__ */ i.jsxs(Ie.Options, { id: v, role: "listbox", children: [
                  w.map((E, A) => {
                    const P = sg(E, b.faces);
                    return /* @__PURE__ */ i.jsx(
                      rk,
                      {
                        id: `${v}-${A}`,
                        family: E,
                        face: QS(P),
                        active: A === d,
                        selected: A === d,
                        onMouseDown: (_) => {
                          _.preventDefault(), j(E);
                        }
                      },
                      E
                    );
                  }),
                  w.length === 0 && /* @__PURE__ */ i.jsx(Ie.Empty, { className: "font-selector-none", children: /* @__PURE__ */ i.jsx(J, { component: "span", size: "xs", c: "dimmed", "data-i18n": "fonts.noFamilyMatches", children: u("fonts.noFamilyMatches") }) })
                ] })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ i.jsx(J, { component: "p", size: "xs", c: "dimmed", className: "font-selector-message", "data-i18n": "fonts.notInstalled", hidden: !s, children: u("fonts.notInstalled") })
  ] });
}
function sk(e, t) {
  const n = window.document.createElement("span");
  n.className = "font-selector";
  const o = {
    initialFamily: "",
    initialDisabled: !1
  }, r = He(
    `font-selector-${++ek}`,
    n,
    /* @__PURE__ */ i.jsx(ag, { host: e, onCommit: t, actions: o })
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
const of = "Aa Bb 0123";
function es(e) {
  if (e.length <= 1) return e[0] ?? "";
  const t = Hr();
  return new Intl.ListFormat(t === "pseudo" ? "en" : t, {
    style: "long",
    type: "conjunction"
  }).format(e);
}
function rf(e) {
  const t = e / 1048576;
  return t >= 10 ? `${ge(Math.round(t))} MB` : `${ge(Math.max(0.1, Math.round(t * 10) / 10))} MB`;
}
const or = /* @__PURE__ */ new Map();
function ak(e) {
  let t = or.get(e);
  if (!t && (t = vi(e).catch((n) => {
    throw or.delete(e), n;
  }), or.set(e, t), or.size > 64)) {
    const n = or.keys().next().value;
    n && or.delete(n);
  }
  return t;
}
function sf({
  url: e,
  unavailable: t,
  generation: n
}) {
  const [o, r] = m.useState(""), [s, a] = m.useState(!1);
  return m.useEffect(() => {
    let c = !0, l = "";
    return r(""), a(!1), ak(e).then((d) => {
      c && (l = URL.createObjectURL(d), r(l));
    }).catch(() => {
      c && a(!0);
    }), () => {
      c = !1, l && URL.revokeObjectURL(l);
    };
  }, [e, n]), /* @__PURE__ */ i.jsxs("span", { className: "font-specimen", children: [
    /* @__PURE__ */ i.jsx(
      "img",
      {
        className: "font-specimen-image",
        "data-font-specimen": "",
        src: o || void 0,
        alt: "",
        "aria-hidden": "true"
      }
    ),
    /* @__PURE__ */ i.jsx("span", { className: "font-specimen-status", hidden: !s, children: u(t) })
  ] });
}
function ik({ host: e, controller: t }) {
  const [n, o] = m.useState([]), [r, s] = m.useState([]), [a, c] = m.useState(of), [l, d] = m.useState(of), [f, p] = m.useState([]), [h, v] = m.useState(null), [g, b] = m.useState(null), [x, w] = m.useState(!1), [C, j] = m.useState(""), [k, R] = m.useState(!1), [$, z] = m.useState(0), [E, A] = m.useState(null), P = Me(), [_, O] = m.useState(!1), B = m.useRef(n), D = m.useRef(null), V = m.useRef(null), I = m.useRef(void 0);
  B.current = n;
  const N = m.useCallback((G, ce) => {
    B.current = G, o(G), s(ce), e.fontsChanged({ families: G, faces: ce });
  }, [e]), M = m.useCallback(async () => {
    const G = await kb();
    N([...G.families], [...G.faces]);
  }, [N]);
  m.useLayoutEffect(() => (t.reload = M, t.focusInstall = () => D.current?.focus(), t.hasFamilies = () => B.current.length > 0, t.setVisible = O, () => {
    window.clearTimeout(I.current), t.reload = async () => {
    }, t.focusInstall = () => {
    }, t.hasFamilies = () => !1, t.setVisible = () => {
    };
  }), [t, M]);
  const T = m.useRef(null), F = m.useCallback(() => (T.current ??= rp().then((G) => (v(G), G)).catch((G) => {
    throw T.current = null, G;
  }), T.current), []);
  m.useEffect(() => {
    F().catch(() => v(null));
  }, [F]);
  const H = m.useCallback(async () => {
    try {
      const G = await F(), ce = G.packs.default ?? [], he = G.families.filter((ve) => ce.includes(ve.family)).reduce((ve, ee) => ve + ee.bytes, 0);
      j(ce.length ? u("fonts.defaultPackDescription", { names: es(ce), bytes: rf(he) }) : u("fonts.noDefaultPack")), R(!1);
    } catch (G) {
      j(G instanceof Ge ? u("fonts.packDescribeErrorCode", { error: G.message, code: G.code }) : u("fonts.packDescribeError")), R(!0);
    }
  }, [F]);
  m.useEffect(() => {
    n.length || H();
  }, [n.length, H, P]), m.useEffect(() => {
    if (!_ || g) return;
    let G = !0;
    return Cb().then((ce) => {
      G && b(ce);
    }).catch(() => {
      G && b({});
    }), () => {
      G = !1;
    };
  }, [_, g]);
  const L = m.useCallback(async () => {
    e.project() && await e.refresh();
  }, [e]), q = m.useCallback(async () => {
    await e.guard(u("fonts.installFonts"), async () => {
      w(!0), e.say(u("fonts.downloadingDefault"));
      try {
        const G = await au("default");
        await M(), await L(), e.say(u("fonts.installedFamilies", { names: es(G.families) }));
      } finally {
        w(!1);
      }
    });
  }, [e, L, M]), X = x || h !== null && (h.packs.default ?? []).length === 0;
  if (m.useEffect(() => {
    Eb({
      description: C,
      error: k,
      disabled: X,
      installing: x,
      install: q
    });
  }, [C, k, X, x, q]), !_) return null;
  const ne = (G) => {
    e.guard(u("fonts.installNamedPack", { pack: G }), async () => {
      try {
        await au(G), await M(), await L(), e.say(u("fonts.installedNamedPack", { pack: G }));
      } finally {
        z((ce) => ce + 1);
      }
    });
  }, se = (G) => {
    const ce = [...G ?? []];
    V.current && (V.current.value = ""), ce.length && e.guard(u("fonts.importFont"), async () => {
      p([]);
      let he = 0;
      const ve = [];
      for (const K of ce)
        try {
          const U = await Pb(K);
          he += 1;
          const Y = [...new Set(U.imported.map((oe) => oe.family))];
          ve.push(Y.length ? `${K.name} → ${es(Y)}` : u("fonts.importedFile", { file: K.name }));
        } catch (U) {
          ve.push(U instanceof Ge ? `${K.name}: ${U.message} (${U.code})` : `${K.name}: ${String(U)}`);
        }
      p(ve), await M(), he && await L();
      const ee = ce.length - he;
      he ? e.say(Ke("fonts.importResult", he, {
        refused: ee ? Ke("fonts.refusedCount", ee) : ""
      })) : e.say(u("fonts.noneImported", { refused: Ke("fonts.refusedCount", ee) }), "error");
    });
  }, ue = (G) => {
    window.confirm(u("fonts.confirmRemove", { family: G })) && e.guard(u("fonts.removeAction", { family: G }), async () => {
      p([]);
      const ce = await Nb(G);
      p([Ke("fonts.removedFiles", ce.removed, { family: G })]), await M(), await L(), e.say(u("fonts.removedFromStore", { family: G }));
    });
  }, fe = (G) => {
    d(G), window.clearTimeout(I.current), I.current = window.setTimeout(() => {
      const ce = G.trim();
      !ce || [...ce].some((he) => /[\u0000-\u001f\u007f]/u.test(he)) || c(ce);
    }, 180);
  }, Ne = h ? ["text", "display", "mono", ...Object.keys(h.packs).filter((G) => !["default", "text", "display", "mono"].includes(G)).sort()] : [], te = n.length === 0;
  return /* @__PURE__ */ i.jsxs(pe, { gap: "md", "data-testid": "font-manager", children: [
    /* @__PURE__ */ i.jsx(ae, { id: "font-empty", "data-testid": "font-empty", hidden: !te, children: /* @__PURE__ */ i.jsxs(pe, { gap: "sm", children: [
      /* @__PURE__ */ i.jsx(J, { component: "p", size: "sm", children: u("fonts.noneInstalled") }),
      /* @__PURE__ */ i.jsx(J, { component: "p", className: "font-install-copy", size: "sm", c: "dimmed", children: u("fonts.defaultPackCopy") }),
      /* @__PURE__ */ i.jsx(
        re,
        {
          id: "install-default",
          "data-testid": "install-default",
          ref: D,
          disabled: X,
          onClick: () => {
            q();
          },
          children: /* @__PURE__ */ i.jsxs(pe, { gap: 2, children: [
            /* @__PURE__ */ i.jsx("span", { id: "install-default-label", children: x ? u("fonts.installingDefault") : u("fonts.installDefaultPack") }),
            /* @__PURE__ */ i.jsx(J, { id: "install-default-detail", component: "span", size: "xs", c: k ? "red" : void 0, children: C })
          ] })
        }
      )
    ] }) }),
    /* @__PURE__ */ i.jsx(
      et,
      {
        className: "font-sample-field",
        ref: (G) => {
          G && (G.oninput = () => fe(G.value));
        },
        "data-testid": "font-sample",
        label: u("fonts.customSample"),
        "aria-label": u("fonts.customSample"),
        value: l,
        maxLength: 64,
        hidden: te,
        onChange: (G) => fe(G.currentTarget.value)
      }
    ),
    /* @__PURE__ */ i.jsx("ul", { id: "font-list", "data-testid": "font-list", className: "font-list", hidden: te, children: n.map((G) => {
      const ce = r.filter((ee) => ee.family === G), he = ce.map(
        (ee) => `${ee.style === "italic" ? u("fonts.styleItalic") : u("fonts.styleNormal")} ${ge(ee.weight)}`
      ).join(", "), ve = ce.find((ee) => ee.weight === 400 && ee.style === "normal") ?? ce.find((ee) => ee.style === "normal") ?? ce[0];
      return /* @__PURE__ */ i.jsxs("li", { className: "font-family", "data-family": G, children: [
        /* @__PURE__ */ i.jsxs(je, { className: "font-family-head", justify: "space-between", align: "flex-start", gap: "sm", wrap: "nowrap", children: [
          /* @__PURE__ */ i.jsxs("div", { className: "font-family-text", children: [
            /* @__PURE__ */ i.jsx("strong", { children: G }),
            /* @__PURE__ */ i.jsx("span", { className: "font-faces", children: Ke("fonts.faceCount", ce.length, { described: he }) })
          ] }),
          /* @__PURE__ */ i.jsx(
            re,
            {
              size: "xs",
              color: "red",
              variant: "subtle",
              className: "small danger-action",
              "data-remove-family": G,
              "data-testid": `remove-font-${G}`,
              "aria-label": u("fonts.removeFamily", { family: G }),
              onClick: () => ue(G),
              children: u("fonts.removeButton")
            }
          )
        ] }),
        ve ? /* @__PURE__ */ i.jsx(
          sf,
          {
            url: Hc(ve, a),
            unavailable: "fonts.previewUnavailable",
            generation: $ + P
          }
        ) : /* @__PURE__ */ i.jsx("span", { className: "font-specimen-status", children: u("fonts.previewUnavailable") })
      ] }, G);
    }) }),
    /* @__PURE__ */ i.jsx(
      Le,
      {
        id: "font-pack-section",
        "data-testid": "font-pack-section",
        className: "font-pack-section",
        hidden: Ne.length === 0,
        value: E,
        onChange: A,
        keepMounted: !0,
        keepMountedMode: "display-none",
        children: /* @__PURE__ */ i.jsxs(Le.Item, { value: "packs", children: [
          /* @__PURE__ */ i.jsx(Le.Control, { children: u("fonts.morePacks") }),
          /* @__PURE__ */ i.jsx(Le.Panel, { children: /* @__PURE__ */ i.jsx(pe, { id: "font-pack-options", "data-testid": "font-pack-options", className: "font-pack-options", gap: "sm", children: Ne.map((G) => {
            const ce = h?.packs[G] ?? [], he = ce.filter((ee) => !n.includes(ee)), ve = h?.families.filter((ee) => he.includes(ee.family)).reduce((ee, K) => ee + K.bytes, 0) ?? 0;
            return /* @__PURE__ */ i.jsx(
              re,
              {
                "data-pack": G,
                "data-testid": `font-pack-${G}`,
                className: "font-pack-button",
                variant: "default",
                disabled: he.length === 0,
                onClick: () => ne(G),
                children: /* @__PURE__ */ i.jsxs(pe, { gap: "xs", align: "stretch", children: [
                  /* @__PURE__ */ i.jsx("strong", { children: u("fonts.namedPackTitle", { pack: G }) }),
                  /* @__PURE__ */ i.jsx(J, { component: "span", size: "xs", c: "dimmed", children: he.length ? u("fonts.namedPackDownload", { names: es(ce), bytes: rf(ve) }) : u("fonts.namedPackInstalled", { names: es(ce) }) }),
                  /* @__PURE__ */ i.jsx(je, { gap: "xs", wrap: "wrap", className: "font-pack-samples", children: ce.map((ee) => {
                    const K = r.filter((oe) => oe.family === ee).find((oe) => oe.weight === 400 && oe.style === "normal") ?? r.find((oe) => oe.family === ee), U = g?.[ee], Y = K ? Hc(K) : U ? `/catalogue-specimens/${U.src.replace(/^\.\//u, "")}` : null;
                    return /* @__PURE__ */ i.jsxs("span", { className: "font-pack-family", children: [
                      /* @__PURE__ */ i.jsx(J, { component: "span", size: "xs", fw: 700, className: "font-pack-family-name", children: ee }),
                      Y ? /* @__PURE__ */ i.jsx(
                        sf,
                        {
                          url: Y,
                          unavailable: K ? "fonts.previewUnavailable" : "fonts.cataloguePreviewUnavailable",
                          generation: $ + P
                        }
                      ) : g ? /* @__PURE__ */ i.jsx("span", { className: "font-specimen-status", children: u("fonts.cataloguePreviewUnavailable") }) : null
                    ] }, ee);
                  }) })
                ] })
              },
              G
            );
          }) }) })
        ] })
      }
    ),
    /* @__PURE__ */ i.jsx(
      re,
      {
        id: "import-font",
        "data-testid": "import-font",
        variant: "default",
        leftSection: /* @__PURE__ */ i.jsx("i", { className: "ph ph-upload-simple", "aria-hidden": "true" }),
        onClick: () => V.current?.click(),
        children: u("fonts.importFile")
      }
    ),
    /* @__PURE__ */ i.jsx(
      "input",
      {
        id: "font-file",
        ref: V,
        type: "file",
        accept: ".ttf,.otf,.ttc,.otc,.woff,.woff2",
        multiple: !0,
        hidden: !0,
        onChange: (G) => se(G.currentTarget.files)
      }
    ),
    /* @__PURE__ */ i.jsx("div", { id: "font-feedback", "data-testid": "font-feedback", className: "font-feedback", "aria-live": "polite", children: f.map((G, ce) => /* @__PURE__ */ i.jsx("p", { children: G }, `${ce}-${G}`)) })
  ] });
}
function ck(e, t) {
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
  return He("font-manager", t, /* @__PURE__ */ i.jsx(ik, { host: e, controller: n })), n;
}
class lk {
  pending = [];
  running = !1;
  /**
   * Observers for page chrome: busy indicators, instrumentation. Called on
   * every state change and every settlement; must not throw.
   */
  onActiveChange = null;
  onSettled = null;
  /** Whether an action is running or waiting, i.e. work is outstanding. */
  get active() {
    return this.running || this.pending.length > 0;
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
        settled: o,
        queuedAt: performance.now()
      }), this.running ? this.emitActive() : this.pump();
    });
  }
  async pump() {
    this.running = !0, this.emitActive();
    try {
      for (; ; ) {
        const t = this.pending.shift();
        if (!t) break;
        const n = performance.now();
        try {
          await t.action.run(), t.settled.resolve(), this.emitSettled(t.action.label, !0, !1, t.queuedAt, n);
        } catch (o) {
          try {
            t.action.onError?.(o);
          } catch {
          }
          t.settled.resolve(), this.emitSettled(t.action.label, !1, !1, t.queuedAt, n);
        }
      }
    } finally {
      this.running = !1, this.emitActive();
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
const ig = { size: "1080x1080", width: 1080, height: 1080, label: "common.square" }, cg = { size: "1920x1080", width: 1920, height: 1080, label: "common.landscape" }, lg = { size: "2480x3508", width: 2480, height: 3508, label: "home.a4" }, dg = { size: "1200x1800", width: 1200, height: 1800, label: "home.poster" }, dk = [
  { id: "square", label: "home.instagram", preset: ig },
  { id: "slide", label: "home.slide", preset: cg },
  { id: "a4", label: "home.a4", preset: lg },
  { id: "poster", label: "home.poster", preset: dg },
  { id: "custom", label: "home.custom", preset: null }
], af = [
  ig,
  cg,
  { size: "1080x1350", width: 1080, height: 1350, label: "common.portrait" },
  { size: "1080x1920", width: 1080, height: 1920, label: "common.story" },
  lg,
  dg
];
function uk({
  host: e,
  controller: t
}) {
  const [n, o] = m.useState(!1), [r, s] = m.useState(""), [a, c] = m.useState(1080), [l, d] = m.useState(1080), [f, p] = m.useState("#ffffff"), [h, v] = m.useState("1080x1080"), [g, b] = m.useState(!1);
  Me(), m.useEffect(() => (t.current = (w = af[0]) => {
    s(""), c(w?.width ?? 1080), d(w?.height ?? 1080), p("#ffffff"), v(w?.size ?? ""), o(!0);
  }, () => {
    t.current = null;
  }), [t]);
  async function x(w) {
    w.preventDefault();
    const C = r.trim(), j = Number(a), k = Number(l);
    if (!(!C || !Number.isFinite(j) || !Number.isFinite(k)) && !(j <= 0 || k <= 0 || g)) {
      b(!0);
      try {
        await e.create(C, j, k, f) && o(!1);
      } finally {
        b(!1);
      }
    }
  }
  return /* @__PURE__ */ i.jsx(
    pt,
    {
      id: "new-project-dialog",
      "data-state": n ? "open" : "closed",
      opened: n,
      onClose: () => o(!1),
      title: u("dialogs.newProjectTitle"),
      centered: !0,
      size: "lg",
      children: /* @__PURE__ */ i.jsx("form", { id: "new-project-form", onSubmit: (w) => {
        x(w);
      }, children: /* @__PURE__ */ i.jsxs(pe, { gap: "md", children: [
        /* @__PURE__ */ i.jsx(
          et,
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
        /* @__PURE__ */ i.jsxs(pe, { gap: "xs", children: [
          /* @__PURE__ */ i.jsx(J, { fw: 600, children: u("canvas.label") }),
          /* @__PURE__ */ i.jsx(Dn, { id: "canvas-presets", cols: { base: 2, sm: 3 }, children: af.map((w) => /* @__PURE__ */ i.jsx(
            re,
            {
              type: "button",
              "data-size": w.size,
              variant: h === w.size ? "light" : "default",
              onClick: () => {
                c(w.width), d(w.height), v(w.size);
              },
              children: u(w.label)
            },
            w.size
          )) })
        ] }),
        /* @__PURE__ */ i.jsxs(je, { grow: !0, align: "start", children: [
          /* @__PURE__ */ i.jsx(
            Cr,
            {
              id: "new-project-width",
              label: u("common.width"),
              value: a,
              onChange: (w) => {
                c(w), v("");
              },
              min: 1,
              allowDecimal: !1,
              required: !0
            }
          ),
          /* @__PURE__ */ i.jsx(
            Cr,
            {
              id: "new-project-height",
              label: u("common.height"),
              value: l,
              onChange: (w) => {
                d(w), v("");
              },
              min: 1,
              allowDecimal: !1,
              required: !0
            }
          ),
          /* @__PURE__ */ i.jsx(
            Bs,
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
        /* @__PURE__ */ i.jsxs(je, { justify: "flex-end", children: [
          /* @__PURE__ */ i.jsx(re, { id: "new-project-cancel", type: "button", variant: "default", onClick: () => o(!1), children: u("common.cancel") }),
          /* @__PURE__ */ i.jsx(re, { id: "create-project-confirm", type: "submit", loading: g, children: u("dialogs.createProject") })
        ] })
      ] }) })
    }
  );
}
function fk(e) {
  const t = document.getElementById("new-project-dialog-mount");
  if (!t) throw new Error("missing element #new-project-dialog-mount");
  const n = { current: null };
  return He("project-create", t, /* @__PURE__ */ i.jsx(uk, { host: e, controller: n })), { open: (o) => n.current?.(o) };
}
function pk({ controller: e }) {
  const [t, n] = m.useState(null), [o, r] = m.useState(!1);
  Me();
  const [s, a] = m.useState(""), c = m.useRef(null), l = m.useRef(null), d = m.useRef(null), f = m.useCallback(() => {
    r(!1), n(null), a("");
  }, []), p = m.useCallback((v) => {
    v.preventDefault();
    const g = c.current;
    if (!g?.reportValidity()) return;
    const b = g.value.trim();
    if (!b) return;
    const x = t?.submit;
    f(), x?.(b);
  }, [f, t]), h = m.useCallback((v) => {
    n(v), a(""), r(!0);
  }, []);
  return e.open = h, /* @__PURE__ */ i.jsxs(
    pt,
    {
      id: "name-dialog",
      "data-state": o ? "open" : "closed",
      opened: o,
      onClose: f,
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
      onEnterTransitionEnd: () => c.current?.focus(),
      ref: (v) => {
        v && Object.defineProperty(v, "open", {
          configurable: !0,
          get: () => o
        });
      },
      children: [
        /* @__PURE__ */ i.jsx(J, { component: "p", size: "xs", fw: 600, mb: "xs", style: { letterSpacing: "0.08em" }, children: u("dialogs.documentSetup") }),
        /* @__PURE__ */ i.jsxs(
          "form",
          {
            ref: l,
            onSubmit: p,
            onKeyDown: (v) => {
              v.key === "Enter" && (v.preventDefault(), l.current && d.current && l.current.requestSubmit(d.current));
            },
            children: [
              /* @__PURE__ */ i.jsx(
                et,
                {
                  id: "name-dialog-input",
                  ref: c,
                  label: /* @__PURE__ */ i.jsx("span", { id: "name-dialog-label", children: t ? u(t.labelKey) : u("common.name") }),
                  value: s,
                  onChange: (v) => a(v.currentTarget.value),
                  autoComplete: "off",
                  maxLength: 80,
                  required: !0,
                  autoFocus: !0
                }
              ),
              /* @__PURE__ */ i.jsxs(Mo, { justify: "flex-end", gap: "sm", mt: "lg", children: [
                /* @__PURE__ */ i.jsx(re, { type: "button", variant: "default", onClick: f, children: u("common.cancel") }),
                /* @__PURE__ */ i.jsx(re, { id: "name-dialog-confirm", ref: d, type: "submit", children: t ? u(t.confirmKey) : u("common.save") })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function hk() {
  const e = window.document.createElement("div");
  e.dataset.island = "name-prompt", window.document.body.append(e);
  const t = {};
  He("name-prompt", e, /* @__PURE__ */ i.jsx(pk, { controller: t }));
  const n = t.open;
  if (!n) throw new Error("Mantine name prompt failed to mount");
  return {
    request(o, r, s, a) {
      n({ titleKey: o, labelKey: r, confirmKey: s, submit: a });
    }
  };
}
const mk = {
  chart: "generated.kindChart",
  table: "generated.kindTable",
  qr: "generated.kindQr"
}, ug = {
  bar: "generated.typeBar",
  column: "generated.typeColumn",
  line: "generated.typeLine",
  area: "generated.typeArea",
  pie: "generated.typePie",
  donut: "generated.typeDonut",
  scatter: "generated.typeScatter"
};
function cf(e) {
  return e === "qr" ? "data" : "csv";
}
function gk({ controller: e }) {
  Me();
  const [t, n] = m.useState(null), [o, r] = m.useState(!1), [s, a] = m.useState("chart"), [c, l] = m.useState("csv"), [d, f] = m.useState("bar"), [p, h] = m.useState(""), [v, g] = m.useState(null), [b, x] = m.useState(""), [w, C] = m.useState(""), [j, k] = m.useState(null), [R, $] = m.useState(!1), z = m.useCallback(() => {
    r(!1), n(null), k(null), $(!1);
  }, []);
  e.open = (O) => {
    n(O), a(O.kind), l(O.mode === "replace" ? "json" : cf(O.kind)), f("bar"), h(""), g(null), x(O.spec), C(""), k(null), $(!1), r(!0);
  };
  const E = async () => {
    if (c === "json") {
      let B;
      try {
        B = JSON.parse(b);
      } catch {
        throw new Error(u("generated.invalidJson"));
      }
      if (!B || typeof B != "object" || Array.isArray(B))
        throw new Error(u("generated.invalidJson"));
      return { spec: { ...B, kind: s } };
    }
    if (c === "data") {
      if (!w) throw new Error(u("generated.dataRequired"));
      return { spec: { kind: "qr", data: w } };
    }
    if (!v) throw new Error(u("generated.fileRequired"));
    const O = await v.text();
    return s === "chart" ? { csv: { kind: "chart", chartType: d, text: O, ...p.trim() ? { title: p.trim() } : {} } } : { csv: { kind: "table", text: O } };
  }, A = async (O) => {
    if (O.preventDefault(), !t || R) return;
    k(null);
    let B;
    try {
      B = await E();
    } catch (D) {
      k(D instanceof Error ? D.message : String(D));
      return;
    }
    $(!0);
    try {
      await t.submit(B), z();
    } catch (D) {
      $(!1), k(D instanceof Error ? D.message : String(D));
    }
  }, P = t?.mode === "replace", _ = s === "qr" ? [{ value: "data", label: u("generated.sourceData") }, { value: "json", label: u("generated.sourceJson") }] : [{ value: "csv", label: u("generated.sourceCsv") }, { value: "json", label: u("generated.sourceJson") }];
  return /* @__PURE__ */ i.jsx(
    pt,
    {
      id: "generated-dialog",
      "data-state": o ? "open" : "closed",
      opened: o,
      onClose: z,
      title: u(P ? "generated.replaceTitle" : "generated.insertTitle"),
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
      children: /* @__PURE__ */ i.jsx("form", { onSubmit: (O) => {
        A(O);
      }, children: /* @__PURE__ */ i.jsxs(pe, { gap: "sm", children: [
        P ? null : /* @__PURE__ */ i.jsx(
          yo,
          {
            id: "generated-kind",
            fullWidth: !0,
            value: s,
            onChange: (O) => {
              const B = O;
              a(B), l(cf(B)), k(null);
            },
            data: ["chart", "table", "qr"].map((O) => ({ value: O, label: u(mk[O]) }))
          }
        ),
        P ? null : /* @__PURE__ */ i.jsx(
          yo,
          {
            id: "generated-source",
            fullWidth: !0,
            size: "xs",
            value: c,
            onChange: (O) => {
              l(O), k(null);
            },
            data: _
          }
        ),
        c === "csv" ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
          /* @__PURE__ */ i.jsx(
            zi,
            {
              id: "generated-csv",
              label: u("generated.csvFile"),
              description: u(s === "chart" ? "generated.csvChartHint" : "generated.csvTableHint"),
              accept: ".csv,text/csv",
              value: v,
              onChange: g,
              clearable: !0
            }
          ),
          s === "chart" ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsx(
              vo,
              {
                id: "generated-chart-type",
                label: u("generated.chartType"),
                value: d,
                onChange: (O) => f(O.currentTarget.value),
                data: sp.map((O) => ({ value: O, label: u(ug[O]) }))
              }
            ),
            /* @__PURE__ */ i.jsx(
              et,
              {
                id: "generated-title",
                label: u("generated.chartTitle"),
                value: p,
                onChange: (O) => h(O.currentTarget.value),
                maxLength: 200
              }
            )
          ] }) : null
        ] }) : null,
        c === "data" ? /* @__PURE__ */ i.jsx(
          et,
          {
            id: "generated-qr-data",
            label: u("generated.qrData"),
            description: u("generated.qrDataHint"),
            value: w,
            onChange: (O) => C(O.currentTarget.value),
            autoComplete: "off"
          }
        ) : null,
        c === "json" ? /* @__PURE__ */ i.jsx(
          Fo,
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
        j ? /* @__PURE__ */ i.jsx(Fs, { id: "generated-error", color: "red", variant: "light", children: j }) : null,
        /* @__PURE__ */ i.jsxs(Mo, { justify: "flex-end", gap: "sm", mt: "sm", children: [
          /* @__PURE__ */ i.jsx(re, { type: "button", variant: "default", onClick: z, children: u("common.cancel") }),
          /* @__PURE__ */ i.jsx(re, { id: "generated-confirm", type: "submit", loading: R, children: u(P ? "generated.replaceConfirm" : "generated.insertConfirm") })
        ] })
      ] }) })
    }
  );
}
function vk() {
  const e = window.document.createElement("div");
  e.dataset.island = "generated-dialog", window.document.body.append(e);
  const t = {};
  He("generated-dialog", e, /* @__PURE__ */ i.jsx(gk, { controller: t }));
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
let Po, Er = { phase: "idle" };
const sl = /* @__PURE__ */ new Set();
let Ia = null;
const xn = {
  configure(e) {
    Po = e;
  },
  subscribe(e) {
    return sl.add(e), () => {
      sl.delete(e);
    };
  },
  snapshot: () => Er,
  busy: () => Er.phase !== "idle",
  status(e) {
    an({ status: e });
  },
  cancel() {
    Ia?.abort();
  }
};
function an(e) {
  Er = { ...Er, ...e };
  for (const t of sl) t();
}
function fg(e) {
  switch (e instanceof Ge ? e.code : "") {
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
async function bk() {
  if (!xn.busy()) {
    an({ phase: "checking", error: void 0, note: void 0 });
    try {
      const e = await wa("check");
      Po.status(e), an({ phase: "idle", note: e.newer ? void 0 : "updates.current" });
    } catch (e) {
      an({ phase: "idle", error: fg(e) });
    }
  }
}
function pg(e, t, n) {
  const o = t.studio?.restart;
  return !!o && e.requestId === o.requestId && t.current === (o.rolledBack ? e.current : e.target) && e.workspace === n.workspace && e.executable === n.executable && !n.tokenRequired;
}
async function yk(e) {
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
      if (pg(e, o, r)) return !0;
    } catch {
    }
  }
  return !1;
}
async function xk() {
  const e = Er.status;
  if (xn.busy() || !e?.studio?.canInstall || !e.newer || !e.latest) return;
  if (Po.canSave && !Po.canSave()) {
    an({ phase: "idle", error: "updates.saveFailed", note: void 0 });
    return;
  }
  const t = [...crypto.getRandomValues(new Uint8Array(16))].map((r) => r.toString(16).padStart(2, "0")).join(""), n = new AbortController(), o = Po.failedWrites();
  Ia = n, an({ phase: "downloading", error: void 0, note: void 0 });
  try {
    const r = await Fa(), s = { requestId: t, current: e.current, target: e.latest, workspace: r.workspace, executable: r.executable };
    if ((await wa("install", t, e.latest, n.signal)).phase !== "ready") throw new Error();
    n.signal.throwIfAborted(), Ia = null, an({ phase: "saving" }), await Po.save(s, o), an({ phase: "restarting" });
    try {
      await wa("restart", t);
    } catch (c) {
      if (c instanceof Ge) throw c;
    }
    if (an({ phase: "reconnecting" }), await yk(s)) {
      window.location.reload();
      return;
    }
    an({ phase: "idle", error: "updates.reconnectFailed" });
  } catch (r) {
    await wa("cancel", t).catch(() => {
    }), Po.discard();
    const s = n.signal.aborted;
    an({
      phase: "idle",
      error: s ? void 0 : Er.phase === "saving" ? "updates.saveFailed" : fg(r),
      note: s ? "updates.cancelled" : void 0
    });
  } finally {
    Ia = null;
  }
}
function wk(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function jk({ controller: e }) {
  const { status: t, phase: n, error: o, note: r } = m.useSyncExternalStore(xn.subscribe, xn.snapshot), s = t?.studio, a = n !== "idle", { colorScheme: c, setColorScheme: l } = Mx(), [d, f] = m.useState(!1), [p, h] = m.useState("settings-agents");
  Me();
  const v = m.useRef(null), g = m.useRef(null), b = m.useRef(null);
  function x(j = "settings-agents", k) {
    h(j), k && (v.current && (v.current.checked = k.follow), g.current && (g.current.value = k.language)), f(!0);
  }
  function w() {
    xn.busy() || f(!1);
  }
  m.useLayoutEffect(() => {
    e.current = { open: x, close: w, isOpen: () => d };
  }), m.useLayoutEffect(() => {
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
  }, [d]), m.useEffect(() => () => {
    e.current = null;
  }, [e]);
  function C(j) {
    j.preventDefault(), j.nativeEvent.submitter?.value === "cancel" && w();
  }
  return /* @__PURE__ */ i.jsx(pt, { ref: b, id: "settings-dialog", "data-state": d ? "open" : "closed", opened: d, onClose: w, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, keepMountedMode: "display-none", children: /* @__PURE__ */ i.jsx("form", { id: "settings-form", onSubmit: C, children: /* @__PURE__ */ i.jsxs(pe, { gap: "md", children: [
    /* @__PURE__ */ i.jsxs(je, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: u("settings.preferences") }),
        /* @__PURE__ */ i.jsx(J, { component: "h2", fw: 700, children: u("settings.openButton") })
      ] }),
      /* @__PURE__ */ i.jsx(re, { id: "settings-close", type: "submit", value: "cancel", variant: "subtle", disabled: a, title: u("common.close"), "aria-label": u("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ i.jsxs(Le, { value: p, onChange: (j) => {
      a || h(j);
    }, variant: "separated", keepMounted: !0, keepMountedMode: "display-none", children: [
      /* @__PURE__ */ i.jsxs(Le.Item, { id: "settings-agents", className: "settings-section", value: "settings-agents", children: [
        /* @__PURE__ */ i.jsx(Le.Control, { children: /* @__PURE__ */ i.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ i.jsx("i", { className: "ph ph-robot", "aria-hidden": "true" }),
          /* @__PURE__ */ i.jsxs(pe, { gap: 0, children: [
            /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: u("settings.collaboration") }),
            /* @__PURE__ */ i.jsx(J, { id: "settings-agents-heading", fw: 600, children: u("settings.aiAgents") })
          ] })
        ] }) }),
        /* @__PURE__ */ i.jsx(Le.Panel, { children: /* @__PURE__ */ i.jsxs(pe, { gap: "sm", children: [
          /* @__PURE__ */ i.jsx(re, { id: "agents", type: "button", leftSection: /* @__PURE__ */ i.jsx("i", { className: "ph ph-plugs-connected", "aria-hidden": "true" }), children: u("agents.dialogTitle") }),
          /* @__PURE__ */ i.jsx(mn, { id: "setting-follow", ref: v, defaultChecked: !0, label: u("agents.followChanges") }),
          /* @__PURE__ */ i.jsx(J, { size: "sm", c: "dimmed", children: u("agents.followHint") })
        ] }) })
      ] }),
      /* @__PURE__ */ i.jsxs(Le.Item, { id: "settings-document", className: "settings-section", value: "settings-document", children: [
        /* @__PURE__ */ i.jsx(Le.Control, { children: /* @__PURE__ */ i.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ i.jsx("i", { className: "ph ph-file", "aria-hidden": "true" }),
          /* @__PURE__ */ i.jsxs(pe, { gap: 0, children: [
            /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: u("settings.project") }),
            /* @__PURE__ */ i.jsx(J, { id: "settings-document-heading", fw: 600, children: u("settings.projectActions") })
          ] })
        ] }) }),
        /* @__PURE__ */ i.jsx(Le.Panel, { children: /* @__PURE__ */ i.jsxs(pe, { gap: "sm", children: [
          /* @__PURE__ */ i.jsx(re, { id: "rename-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ i.jsx("i", { className: "ph ph-pencil-simple", "aria-hidden": "true" }), children: u("projects.renameButton") }),
          /* @__PURE__ */ i.jsx(re, { id: "duplicate-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ i.jsx("i", { className: "ph ph-copy", "aria-hidden": "true" }), children: u("projects.duplicateButton") }),
          /* @__PURE__ */ i.jsx(re, { id: "reload", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ i.jsx("i", { className: "ph ph-arrows-clockwise", "aria-hidden": "true" }), children: u("projects.reloadButton") }),
          /* @__PURE__ */ i.jsx(re, { id: "delete-project", type: "button", color: "red", variant: "light", disabled: !0, leftSection: /* @__PURE__ */ i.jsx("i", { className: "ph ph-trash", "aria-hidden": "true" }), children: u("projects.deleteButton") })
        ] }) })
      ] }),
      /* @__PURE__ */ i.jsxs(Le.Item, { id: "settings-fonts", className: "settings-section", value: "settings-fonts", children: [
        /* @__PURE__ */ i.jsx(Le.Control, { children: /* @__PURE__ */ i.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ i.jsx("i", { className: "ph ph-text-aa", "aria-hidden": "true" }),
          /* @__PURE__ */ i.jsxs(pe, { gap: 0, children: [
            /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: u("settings.workspace") }),
            /* @__PURE__ */ i.jsx(J, { id: "settings-fonts-heading", fw: 600, children: u("toolbar.fontsButton") })
          ] })
        ] }) }),
        /* @__PURE__ */ i.jsx(Le.Panel, { children: /* @__PURE__ */ i.jsxs(pe, { gap: "sm", children: [
          /* @__PURE__ */ i.jsx(J, { className: "hint", size: "sm", c: "dimmed", children: u("fonts.settingsHint") }),
          /* @__PURE__ */ i.jsx(re, { id: "settings-fonts-open", type: "button", variant: "default", leftSection: /* @__PURE__ */ i.jsx("i", { className: "ph ph-arrow-square-out", "aria-hidden": "true" }), children: u("fonts.openTools") })
        ] }) })
      ] }),
      /* @__PURE__ */ i.jsxs(Le.Item, { id: "settings-application", className: "settings-section", value: "settings-application", children: [
        /* @__PURE__ */ i.jsx(Le.Control, { children: /* @__PURE__ */ i.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ i.jsx("i", { className: "ph ph-gear-six", "aria-hidden": "true" }),
          /* @__PURE__ */ i.jsxs(pe, { gap: 0, children: [
            /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: u("settings.application") }),
            /* @__PURE__ */ i.jsx(J, { id: "settings-application-heading", fw: 600, children: u("settings.updatesControl") })
          ] })
        ] }) }),
        /* @__PURE__ */ i.jsx(Le.Panel, { children: /* @__PURE__ */ i.jsxs(pe, { gap: "sm", children: [
          /* @__PURE__ */ i.jsx(vo, { id: "setting-language", ref: g, label: /* @__PURE__ */ i.jsx("span", { "data-i18n": "settings.languageLabel", children: u("settings.languageLabel") }), defaultValue: "en", data: [
            { value: "en", label: u("settings.languageEnglish") },
            { value: "fr", label: u("settings.languageFrench") },
            { value: "de", label: u("settings.languageGerman") }
          ] }),
          /* @__PURE__ */ i.jsx(
            Zt.Wrapper,
            {
              id: "setting-appearance-wrapper",
              label: u("settings.appearance"),
              labelElement: "div",
              labelProps: { id: "setting-appearance-label" },
              children: /* @__PURE__ */ i.jsx(
                yo,
                {
                  id: "setting-appearance",
                  name: "setting-appearance",
                  "aria-labelledby": "setting-appearance-label",
                  fullWidth: !0,
                  value: c === "auto" ? "system" : c,
                  onChange: (j) => {
                    j === "system" ? l("auto") : (j === "light" || j === "dark") && l(j);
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
          /* @__PURE__ */ i.jsxs(pe, { id: "setting-program", gap: 2, children: [
            /* @__PURE__ */ i.jsxs(J, { size: "sm", children: [
              /* @__PURE__ */ i.jsx("span", { "data-i18n": "settings.version", children: u("settings.version") }),
              " ",
              /* @__PURE__ */ i.jsx("code", { id: "setting-version" })
            ] }),
            /* @__PURE__ */ i.jsxs(J, { size: "sm", children: [
              /* @__PURE__ */ i.jsx("span", { "data-i18n": "settings.executable", children: u("settings.executable") }),
              " ",
              /* @__PURE__ */ i.jsx("code", { id: "setting-executable", style: { wordBreak: "break-all" } })
            ] })
          ] }),
          /* @__PURE__ */ i.jsx(re, { id: "shutdown", type: "button", color: "red", variant: "light", hidden: !0, leftSection: /* @__PURE__ */ i.jsx("i", { className: "ph ph-power", "aria-hidden": "true" }), children: u("app.stop") })
        ] }) })
      ] }),
      /* @__PURE__ */ i.jsxs(Le.Item, { id: "settings-updates", className: "settings-section", value: "settings-updates", children: [
        /* @__PURE__ */ i.jsx(Le.Control, { children: /* @__PURE__ */ i.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ i.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
          /* @__PURE__ */ i.jsx(J, { fw: 600, children: u("updates.title") })
        ] }) }),
        /* @__PURE__ */ i.jsx(Le.Panel, { children: /* @__PURE__ */ i.jsxs(pe, { gap: "sm", "aria-busy": a, children: [
          /* @__PURE__ */ i.jsxs(je, { gap: "lg", children: [
            /* @__PURE__ */ i.jsxs(pe, { gap: 0, children: [
              /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: u("updates.installed") }),
              /* @__PURE__ */ i.jsx(J, { fw: 600, id: "update-installed", children: t?.current ?? "—" })
            ] }),
            /* @__PURE__ */ i.jsxs(pe, { gap: 0, children: [
              /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: u("updates.available") }),
              /* @__PURE__ */ i.jsx(J, { fw: 600, id: "update-available", children: t?.latest ?? u("updates.unknown") })
            ] }),
            /* @__PURE__ */ i.jsxs(pe, { gap: 0, children: [
              /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: u("updates.installation") }),
              /* @__PURE__ */ i.jsx(J, { fw: 600, id: "update-owner", children: s ? u(`updates.owner.${s.owner}`) : u("updates.owner.hosted") })
            ] })
          ] }),
          s?.owner === "managed" && /* @__PURE__ */ i.jsx(J, { size: "sm", children: u("updates.managed", { manager: s.manager ?? "" }) }),
          s?.owner === "repair" && /* @__PURE__ */ i.jsx(J, { size: "sm", children: u("updates.repair") }),
          !s && /* @__PURE__ */ i.jsx(J, { size: "sm", children: u("updates.unavailable") }),
          s?.canInstall && t?.newer && /* @__PURE__ */ i.jsx(J, { size: "sm", children: u("updates.explain") }),
          /* @__PURE__ */ i.jsxs(je, { gap: "xs", children: [
            /* @__PURE__ */ i.jsx(
              re,
              {
                id: "update-check-now",
                type: "button",
                variant: "default",
                disabled: !s || a,
                onClick: () => {
                  bk();
                },
                children: u("updates.checkNow")
              }
            ),
            s?.canInstall && t?.newer && /* @__PURE__ */ i.jsx(
              re,
              {
                id: "update-restart",
                type: "button",
                disabled: a,
                onClick: () => {
                  xk();
                },
                children: u("updates.install")
              }
            ),
            n === "downloading" && /* @__PURE__ */ i.jsx(
              re,
              {
                type: "button",
                variant: "subtle",
                id: "update-cancel",
                onClick: xn.cancel,
                children: u("common.cancel")
              }
            )
          ] }),
          /* @__PURE__ */ i.jsxs(je, { gap: "xs", "aria-live": "polite", hidden: !a && !o && !r, children: [
            a && /* @__PURE__ */ i.jsx(Mp, { size: "xs" }),
            /* @__PURE__ */ i.jsx(J, { id: "update-note", size: "sm", role: o ? "alert" : "status", c: o ? "red" : void 0, children: a ? u(`updates.phase.${n}`) : o ? u(o) : r ? u(r) : "" })
          ] }),
          /* @__PURE__ */ i.jsx(
            mn,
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
function Sk() {
  const e = wk("settings-dialog-mount"), t = { current: null };
  return He("settings", e, /* @__PURE__ */ i.jsx(jk, { controller: t })), {
    open: (n, o) => t.current?.open(n, o),
    close: () => t.current?.close(),
    isOpen: () => t.current?.isOpen() ?? !1
  };
}
const ir = ["margins", "bleed"], Qa = [
  "width",
  "height",
  ...ir.flatMap((e) => cn.map((t) => `${e}.${t}`))
], al = () => ({ texts: {} }), hg = (e, t) => JSON.stringify(e) === JSON.stringify(t);
function Nr(e, t) {
  if (t === "width" || t === "height") return String(e[t]);
  const [n, o] = t.split(".");
  return Tb(e[n])[o];
}
function Pr(e, t, n) {
  return e.texts[n]?.text ?? Nr(t, n);
}
function mg(e, t) {
  if (e.bad) return !1;
  const n = e.text.trim();
  return n === t || n !== "" && t !== "" && Number(n) === Number(t);
}
function lf(e, t, n, o, r) {
  const s = Nr(t, n), a = { text: o, base: e.texts[n]?.base ?? s, ...r ? { bad: r } : {} };
  mg(a, s) ? delete e.texts[n] : e.texts[n] = a;
}
function il(e, t, n, o) {
  const r = t.background ?? null;
  hg(o ? null : n, r) ? delete e.background : e.background = { color: n, transparent: o, base: e.background ? e.background.base : r };
}
function gg(e, t) {
  for (const n of Qa) {
    const o = e.texts[n];
    o && mg(o, Nr(t, n)) && delete e.texts[n];
  }
  e.background && il(e, t, e.background.color, e.background.transparent);
}
function Rc(e) {
  return !e.background && e.badColor === void 0 && Object.keys(e.texts).length === 0;
}
function ei(e) {
  return !!(e.texts.width || e.texts.height);
}
function kk(e, t, n) {
  const o = cn.map((r) => `${n}.${r}`);
  return {
    changed: o.some((r) => e.texts[r]),
    allEmpty: o.every((r) => !e.texts[r]?.bad && Pr(e, t, r).trim() === "")
  };
}
function Ck(e, t, n) {
  const o = e.texts[n];
  if (n !== "width" && n !== "height" && !o?.bad && Pr(e, t, n).trim() === "") {
    const a = kk(e, t, n.split(".")[0]);
    return a.changed && !a.allEmpty ? "side" : null;
  }
  if (!o) return null;
  const r = o.text.trim(), s = Number(r);
  return n === "width" || n === "height" ? o.bad || r === "" || !Number.isFinite(s) || s <= 0 ? "dimension" : null : o.bad || !Number.isFinite(s) || s < 0 ? "inset" : null;
}
function Ek(e, t) {
  const n = Qa.filter((o) => {
    const r = e.texts[o];
    return r && r.base !== Nr(t, o);
  });
  return e.background && !hg(e.background.base, t.background ?? null) && n.push("background"), n;
}
function ha(e, t, n) {
  const o = cn.filter((r) => !e.texts[`${n}.${r}`]?.bad).map((r) => Pr(e, t, `${n}.${r}`).trim());
  return o.every((r) => r === o[0]);
}
function vg(e, t) {
  const n = (s) => {
    if (!cn.some((l) => e.texts[`${s}.${l}`])) return {};
    const a = Object.fromEntries(cn.map((l) => [l, Pr(e, t, `${s}.${l}`)])), c = Rb(a);
    return { [s]: c && { ...t[s], ...c } };
  }, { width: o, height: r } = e.texts;
  return {
    op: "updateCanvas",
    ...o ? { width: Number(o.text) } : {},
    ...r ? { height: Number(r.text) } : {},
    ...ei(e) ? { anchor: e.anchor ?? "top-left" } : {},
    ...e.background ? { background: e.background.transparent ? null : e.background.color } : {},
    ...n("margins"),
    ...n("bleed")
  };
}
function Nk(e, t) {
  const n = vg(e, t);
  if (!("margins" in n) && !ei(e)) return null;
  const o = "margins" in n ? n.margins : t.margins;
  if (!o) return null;
  const r = n.width ?? t.width, s = n.height ?? t.height, a = (o.left ?? 0) + (o.right ?? 0), c = (o.top ?? 0) + (o.bottom ?? 0);
  return a >= r ? { axis: "width", total: a, size: r } : c >= s ? { axis: "height", total: c, size: s } : null;
}
function Pk(e, t) {
  return structuredClone({ ...e, ...t, texts: { ...e.texts, ...t?.texts } });
}
function Tk(e, t) {
  const n = e ? structuredClone(e) : al();
  return gg(n, t), n;
}
function df(e) {
  const t = e && typeof e == "object" ? e.texts : null;
  return typeof t == "object" && t !== null;
}
const ys = "assemblash-restart-v1";
function Rk(e) {
  const t = JSON.stringify(e);
  if (sessionStorage.setItem(ys, t), sessionStorage.getItem(ys) !== t) throw new Error("could not save the view");
}
function Ik() {
  const e = `${ys}.probe`;
  try {
    sessionStorage.setItem(e, "1");
    const t = sessionStorage.getItem(e) === "1";
    return sessionStorage.removeItem(e), t;
  } catch {
    return !1;
  }
}
function bg() {
  try {
    sessionStorage.removeItem(ys);
  } catch {
  }
}
async function Mk() {
  try {
    const e = sessionStorage.getItem(ys);
    if (!e) return null;
    const t = JSON.parse(e);
    if (!t.identity || !Array.isArray(t.tabs) || !Array.isArray(t.runs)) return null;
    const [n, o] = await Promise.all([ap(), Fa()]);
    if (!pg(t.identity, n, o)) return null;
    for (const s of t.tabs)
      if (!Array.isArray(s.selection) || !s.selection.every((a) => typeof a == "string") || typeof s.layerQuery != "string" || !["history", "properties", "activity", "layers"].includes(s.activeDock) || s.pageCanvases !== void 0 && !(Array.isArray(s.pageCanvases) && s.pageCanvases.every(Array.isArray)) || s.pan && (!Number.isFinite(s.pan.x) || !Number.isFinite(s.pan.y)) || s.zoom !== null && !Number.isFinite(s.zoom) || s.template && (!Array.isArray(s.template.batch) || !Array.isArray(s.template.values) || !s.template.values.every((a) => Array.isArray(a) && a.every((c) => typeof c == "string")))) return null;
    let r = !1;
    for (const s of t.tabs) {
      s.canvas && !df(s.canvas) && (delete s.canvas, r = !0);
      const a = s.pageCanvases?.filter(([, c]) => df(c));
      a && a.length !== s.pageCanvases.length && (s.pageCanvases = a, r = !0);
    }
    return { view: t, rolledBack: n.studio?.restart?.rolledBack ?? !1, canvasDropped: r };
  } catch {
    return null;
  }
}
function Ak(e, t) {
  const n = new Set(t), o = e.filter((a) => !n.has(a)), r = e.findIndex((a) => n.has(a)), s = r < 0 ? o.length : e.slice(0, r).filter((a) => !n.has(a)).length;
  return [...o.slice(0, s), ...t, ...o.slice(s)];
}
const Tr = 64;
class Lk {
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
    if (this.entries.length >= Tr) throw new RangeError(`at most ${Tr} tabs`);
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
function Pd(e) {
  const t = { projects: [], active: null };
  if (!e || typeof e != "object" || Array.isArray(e)) return t;
  const n = e.projects;
  if (!Array.isArray(n)) return t;
  const o = [];
  for (const s of n)
    if (!(typeof s != "string" || s.length === 0 || o.includes(s)) && (o.push(s), o.length === Tr))
      break;
  const r = e.active;
  return {
    projects: o,
    active: typeof r == "string" && o.includes(r) ? r : o[0] ?? null
  };
}
function $k(e, t) {
  const n = t.trim().toLocaleLowerCase();
  return e.filter((o) => !n || o.toLocaleLowerCase().includes(n));
}
function Dk(e, t, n = Tr) {
  if (e.length === 0) return { kind: "empty" };
  const o = e.filter((r) => !t.includes(r));
  return t.length + o.length > n ? { kind: "tooMany", count: e.length, max: n } : { kind: "open", pages: [...e], toOpen: o, order: Ak(t, e) };
}
const Ic = {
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
function zk({ host: e, controller: t, boundary: n }) {
  const [o, r] = m.useState({
    projects: [],
    query: "",
    currentProject: null,
    unreadable: []
  }), [s, a] = m.useState(""), c = m.useRef(""), [l, d] = m.useState(u("projects.searchPlaceholder")), [f, p] = m.useState(!1), [h, v] = m.useState(-1), [g, b] = m.useState(t.pageSets), x = Me(), w = m.useRef(null), C = m.useRef(!1), j = m.useRef(void 0), k = m.useRef(o);
  k.current = o, m.useEffect(() => (t.setProjects = (N) => {
    if (k.current = N, r(N), v(-1), !N.query) {
      const M = N.currentProject ? N.projects.find((T) => T.id === N.currentProject) : void 0;
      d(M?.name ?? M?.id ?? (N.projects.length ? u("projects.searchPlaceholder") : u("projects.none")));
    }
  }, t.setCurrentProject = (N) => {
    const M = k.current, T = { ...M, currentProject: N };
    k.current = T, r(T);
    const F = N ? M.projects.find((H) => H.id === N) : void 0;
    d(F?.name ?? F?.id ?? (M.projects.length ? u("projects.searchPlaceholder") : u("projects.none")));
  }, t.setPageSets = (N) => b(N), b(t.pageSets), t.focus = () => w.current?.focus(), t.setOpen = (N) => {
    p((M) => {
      const T = N ?? !M;
      return T && !M && (C.current = !0), T;
    }), N === !1 && v(-1);
  }, () => {
    window.clearTimeout(j.current), t.setProjects = () => {
    }, t.setCurrentProject = () => {
    }, t.setPageSets = () => {
    }, t.focus = () => {
    }, t.setOpen = () => {
    };
  }), [t]), m.useEffect(() => {
    e.openChanged?.(f), f && C.current && w.current?.focus(), C.current = !1;
  }, [f]), m.useEffect(() => {
    if (s) return;
    const N = o.currentProject ? o.projects.find((M) => M.id === o.currentProject) : void 0;
    d(N?.name ?? N?.id ?? (o.projects.length ? u("projects.searchPlaceholder") : u("projects.none")));
  }, [x]), m.useEffect(() => {
    const N = (M) => {
      (!(M.target instanceof Node) || !n.contains(M.target)) && (p(!1), v(-1));
    };
    return document.addEventListener("pointerdown", N), () => document.removeEventListener("pointerdown", N);
  }, [n]);
  function R(N) {
    p(N), N || v(-1);
  }
  function $(N) {
    const M = { ...k.current, currentProject: N.id };
    k.current = M, r(M), d(N.name ?? N.id), c.current = "", a(""), w.current && (w.current.value = ""), w.current?.blur(), R(!1), e.openProject(N.id);
  }
  function z(N) {
    c.current = N, a(N), window.clearTimeout(j.current), j.current = window.setTimeout(() => e.search(N.trim()), 150);
  }
  function E(N) {
    c.current = "", a(""), w.current && (w.current.value = ""), w.current?.blur(), R(!1), e.openPageSet(N);
  }
  const A = $k(g, s), P = o.projects.length + A.length, _ = (N) => N < o.projects.length ? `project-option-${N}` : `page-set-option-${N - o.projects.length}`;
  function O(N) {
    if (f || R(!0), P === 0) return;
    const M = N > 0 ? 0 : P - 1, T = h < 0 ? M : Math.max(0, Math.min(P - 1, h + N));
    v(T), window.requestAnimationFrame(() => {
      document.getElementById(_(T))?.scrollIntoView({ block: "nearest" });
    });
  }
  const B = s.trim().toLocaleLowerCase(), D = o.unreadable.filter((N) => !B || N.id.toLocaleLowerCase().includes(B)), V = o.projects.length === 0 && A.length === 0 && D.length === 0 ? o.query ? u("projects.noMatching") : u("projects.none") : "", I = f && h >= 0 && h < P ? _(h) : void 0;
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx("i", { className: "ph ph-magnifying-glass", "aria-hidden": "true" }),
    /* @__PURE__ */ i.jsx(
      et,
      {
        id: "project-search",
        "data-current-project": o.currentProject ?? "",
        ref: w,
        type: "search",
        autoComplete: "off",
        defaultValue: "",
        placeholder: l,
        "aria-label": u("projects.searchPlaceholder"),
        "aria-controls": "project-options",
        "aria-expanded": f,
        "aria-autocomplete": "list",
        "aria-activedescendant": I,
        role: "combobox",
        onChange: (N) => z(N.currentTarget.value),
        onFocus: () => R(!0),
        onKeyDown: (N) => {
          if (N.key === "ArrowDown" || N.key === "ArrowUp") {
            N.preventDefault(), O(N.key === "ArrowDown" ? 1 : -1);
            return;
          }
          if (N.key === "Escape") {
            R(!1);
            return;
          }
          if (N.key !== "Enter") return;
          const M = w.current?.value ?? c.current;
          M !== c.current && (c.current = M, a(M));
          const T = h >= o.projects.length ? A[h - o.projects.length] : void 0;
          if (T) {
            N.preventDefault(), E(T);
            return;
          }
          const F = o.projects[h], H = M.trim().toLocaleLowerCase(), q = o.projects.find(
            (X) => X.id.toLocaleLowerCase() === H || (X.name ?? X.id).toLocaleLowerCase() === H
          ) ?? F;
          q && (N.preventDefault(), $(q));
        }
      }
    ),
    /* @__PURE__ */ i.jsx(
      re,
      {
        id: "project-picker-toggle",
        className: "project-picker-toggle",
        type: "button",
        variant: "subtle",
        "aria-label": u("projects.showButton"),
        "aria-controls": "project-options",
        "aria-expanded": f,
        onClick: () => {
          const N = !f;
          N && (C.current = !0), R(N);
        },
        children: /* @__PURE__ */ i.jsx("i", { className: "ph ph-caret-down", "aria-hidden": "true" })
      }
    ),
    /* @__PURE__ */ i.jsxs(
      "div",
      {
        id: "project-options",
        className: "project-options",
        role: "listbox",
        "aria-label": u("projects.optionsLabel"),
        hidden: !f,
        children: [
          f && o.projects.map((N, M) => /* @__PURE__ */ i.jsxs(
            re,
            {
              id: `project-option-${M}`,
              className: `project-option${M === h ? " active" : ""}`,
              styles: Ic,
              type: "button",
              variant: "subtle",
              title: N.name ?? N.id,
              "data-project-id": N.id,
              role: "option",
              "aria-selected": N.id === o.currentProject,
              onClick: () => $(N),
              children: [
                /* @__PURE__ */ i.jsx("strong", { children: N.name ?? N.id }),
                /* @__PURE__ */ i.jsx(
                  "span",
                  {
                    className: "project-option-count",
                    "data-i18n-count": "projects.layerCount",
                    "data-count": String(N.layers),
                    children: Ke("projects.layerCount", N.layers)
                  }
                )
              ]
            },
            N.id
          )),
          f && D.map((N) => /* @__PURE__ */ i.jsxs(
            re,
            {
              className: "project-option project-option-unreadable",
              styles: Ic,
              type: "button",
              variant: "subtle",
              disabled: !0,
              title: N.reason,
              "data-unreadable-project": N.id,
              role: "option",
              "aria-disabled": "true",
              "aria-selected": !1,
              children: [
                /* @__PURE__ */ i.jsx("strong", { children: N.id }),
                /* @__PURE__ */ i.jsx("span", { className: "project-option-count", children: u("projects.unreadable") })
              ]
            },
            `unreadable:${N.id}`
          )),
          f && A.length > 0 ? /* @__PURE__ */ i.jsx("p", { className: "project-options-heading", role: "presentation", children: u("pageSets.heading") }) : null,
          f && A.map((N, M) => /* @__PURE__ */ i.jsxs(
            re,
            {
              id: `page-set-option-${M}`,
              className: `project-option page-set-option${o.projects.length + M === h ? " active" : ""}`,
              styles: Ic,
              type: "button",
              variant: "subtle",
              title: u("pageSets.openLabel", { set: N }),
              "data-page-set": N,
              role: "option",
              "aria-selected": !1,
              onClick: () => E(N),
              children: [
                /* @__PURE__ */ i.jsxs("strong", { children: [
                  /* @__PURE__ */ i.jsx("i", { className: "ph ph-files", "aria-hidden": "true" }),
                  " ",
                  N
                ] }),
                /* @__PURE__ */ i.jsx("span", { className: "project-option-count", children: u("pageSets.option") })
              ]
            },
            `set:${N}`
          )),
          f && V ? /* @__PURE__ */ i.jsx("p", { className: "project-options-empty", children: V }) : null
        ]
      }
    )
  ] });
}
function Ok(e, t) {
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
    /* @__PURE__ */ i.jsx(
      zk,
      {
        host: e,
        controller: n,
        boundary: t.closest(".project-control") ?? t
      }
    )
  );
  function r(s, a, c, l = []) {
    n.setProjects({ projects: s, query: a, currentProject: c, unreadable: l });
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
function Fk(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function uf(e) {
  return e.kind ?? "text";
}
const _k = 384;
function Bk({ host: e, projectController: t }) {
  const [n, o] = m.useState([]), [r, s] = m.useState(() => /* @__PURE__ */ new Map()), [a, c] = m.useState([]), [l, d] = m.useState(""), [f, p] = m.useState([]), [h, v] = m.useState(!1), [g, b] = m.useState(!1);
  Me();
  const [x, w] = m.useState(null), C = m.useRef([]), j = m.useRef(h);
  j.current = h;
  const k = m.useRef(null), R = m.useRef(null);
  function $() {
    for (const I of C.current) URL.revokeObjectURL(I);
    C.current = [];
  }
  function z() {
    const I = {};
    for (const N of n) {
      const M = r.get(N.name);
      M && (I[N.name] = M);
    }
    return I;
  }
  function E(I, N) {
    s((M) => new Map(M).set(I, N));
  }
  async function A(I, N) {
    $(), p([]);
    const M = N.previews;
    if (M && M.length === N.variants.length) {
      p(N.variants.map((F, H) => ({ variant: F, url: M[H] ?? "" })));
      return;
    }
    const T = await Promise.all(N.variants.map(async (F) => {
      const H = URL.createObjectURL(await Ba(_a(I, F.name), F));
      return C.current.push(H), { variant: F, url: H };
    }));
    p(T);
  }
  async function P(I) {
    await e.guard(u("templates.downloadButton"), async () => {
      const N = e.project();
      if (!N) return;
      const M = URL.createObjectURL(await Ba(_a(N, I.name), I)), T = document.createElement("a");
      T.href = M, T.download = `${I.name}.png`, T.click(), setTimeout(() => URL.revokeObjectURL(M), 1e3);
    });
  }
  async function _(I, N) {
    await e.guard(I, async () => {
      const M = e.project();
      if (!M) return;
      const T = await Mb(M, N, 1, _k);
      await A(M, T), e.say(Ke("templates.renderedCount", T.variants.length, {
        what: I,
        version: ge(T.templateVersion)
      }));
    });
  }
  async function O(I = null) {
    const N = e.project();
    if (s(/* @__PURE__ */ new Map()), c([]), d(""), $(), p([]), !N) {
      o([]), j.current = !1, v(!1);
      return;
    }
    const M = await Ib(N), T = M.isTemplate ? M.slots : [];
    o(T), j.current = T.length > 0, v(T.length > 0);
    const F = /* @__PURE__ */ new Map();
    for (const H of T)
      uf(H) === "color" && F.set(H.name, "#000000");
    if (I) {
      for (const [H, L] of I.values)
        T.some((q) => q.name === H) && F.set(H, L);
      c([...I.batch]), d(I.variantName);
    }
    s(F);
  }
  m.useLayoutEffect(() => {
    t.current = {
      projectChanged: O,
      draft: () => ({ values: new Map(r), batch: [...a], variantName: l }),
      setOpen: b,
      isVisible: () => j.current
    };
  }), m.useEffect(() => () => {
    t.current = null, $();
  }, [t]);
  async function B(I) {
    const N = I.currentTarget.files?.[0];
    I.currentTarget.value = "", N && await e.guard(u("templates.loadValues"), async () => {
      if (N.name.toLowerCase().endsWith(".csv")) {
        const F = e.project();
        if (!F) return;
        const H = await Ab(F, await N.text());
        c(H), e.say(Ke("templates.loadedVariants", H.length, { file: N.name }));
        return;
      }
      const M = JSON.parse(await N.text());
      if (!Array.isArray(M)) throw new Error(u("templates.expectedArray"));
      const T = [];
      for (const F of M) {
        const H = F;
        if (typeof H.name != "string") throw new Error(u("templates.missingName"));
        const L = {};
        for (const [q, X] of Object.entries(H.values ?? {})) L[q] = String(X);
        T.push({ name: H.name, values: L });
      }
      c(T), e.say(Ke("templates.loadedVariants", T.length, { file: N.name }));
    });
  }
  async function D(I) {
    const N = I.currentTarget.files?.[0];
    I.currentTarget.value = "";
    const M = x;
    if (w(null), !N || !M) return;
    const T = e.project();
    T && await e.guard(u("templates.importImage"), async () => {
      const F = await bi(T, null, N);
      E(M, F.asset.id), await e.refresh(), s((H) => new Map(H)), e.say(u("templates.importedImage", { file: N.name, slot: M }));
    });
  }
  const V = e.document()?.assets ?? [];
  return /* @__PURE__ */ i.jsxs(pe, { component: "section", id: "templates", className: g ? "templates open" : "templates", hidden: !h, gap: "md", "aria-label": u("templates.drawerLabel"), children: [
    /* @__PURE__ */ i.jsxs(je, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: u("templates.workspace") }),
        /* @__PURE__ */ i.jsx(J, { component: "h2", fw: 700, children: u("templates.buildVariants") })
      ] }),
      /* @__PURE__ */ i.jsx(re, { id: "templates-close", type: "button", variant: "subtle", title: u("templates.close"), "aria-label": u("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 18rem), 1fr))", gap: "var(--mantine-spacing-md)" }, children: [
      /* @__PURE__ */ i.jsxs(pe, { gap: "sm", children: [
        /* @__PURE__ */ i.jsx(J, { component: "h3", fw: 600, children: u("templates.fillSlots") }),
        /* @__PURE__ */ i.jsx(pe, { id: "slot-form", gap: "sm", children: n.map((I) => {
          const N = uf(I), M = r.get(I.name) ?? (N === "color" ? "#000000" : "");
          return /* @__PURE__ */ i.jsxs(pe, { gap: 4, "data-slot": I.name, children: [
            N === "image" ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
              /* @__PURE__ */ i.jsx(hr, { label: `${I.name}${I.required ? " *" : ""}`, title: I.description ?? void 0, "data-slot": I.name, value: r.get(I.name) ?? "", onChange: (T) => E(I.name, T ?? ""), data: [{ value: "", label: u(V.length ? "templates.leaveAsIs" : "templates.noImages") }, ...V.map((T) => ({ value: T.id, label: T.path }))] }),
              /* @__PURE__ */ i.jsx(re, { type: "button", size: "xs", variant: "default", onClick: () => {
                w(I.name), k.current?.click();
              }, children: u("templates.importButton") })
            ] }) : N === "color" ? /* @__PURE__ */ i.jsx(et, { type: "color", label: `${I.name}${I.required ? " *" : ""}`, title: I.description ?? void 0, "data-slot": I.name, value: M, onChange: (T) => E(I.name, T.currentTarget.value) }) : /* @__PURE__ */ i.jsx(et, { label: `${I.name}${I.required ? " *" : ""}`, title: I.description ?? void 0, "data-slot": I.name, value: M, onChange: (T) => E(I.name, T.currentTarget.value) }),
            I.description && /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: I.description })
          ] }, I.name);
        }) }),
        /* @__PURE__ */ i.jsx("input", { ref: k, id: "slot-image-file", type: "file", accept: "image/*,.svg", hidden: !0, onChange: (I) => {
          D(I);
        } }),
        /* @__PURE__ */ i.jsxs(je, { align: "end", wrap: "wrap", children: [
          /* @__PURE__ */ i.jsx(re, { id: "preview-variant", type: "button", onClick: () => {
            _(u("templates.preview"), [{ name: "preview", values: z() }]);
          }, children: u("templates.preview") }),
          /* @__PURE__ */ i.jsx(et, { id: "variant-name", label: u("templates.variantName"), value: l, onChange: (I) => d(I.currentTarget.value) }),
          /* @__PURE__ */ i.jsx(re, { id: "add-variant", type: "button", variant: "default", onClick: () => {
            const I = l.trim();
            if (!I) {
              e.say(u("templates.variantNameRequired"), "error");
              return;
            }
            c((N) => [...N, { name: I, values: z() }]), d(""), e.say(u("templates.addedToBatch", { name: I }));
          }, children: u("templates.addToBatch") })
        ] })
      ] }),
      /* @__PURE__ */ i.jsxs(pe, { gap: "sm", children: [
        /* @__PURE__ */ i.jsx(J, { component: "h3", fw: 600, children: u("templates.batch") }),
        /* @__PURE__ */ i.jsx(pe, { component: "ol", id: "variant-rows", gap: "xs", m: 0, p: 0, children: a.map((I, N) => /* @__PURE__ */ i.jsx(Yt, { component: "li", withBorder: !0, p: "xs", children: /* @__PURE__ */ i.jsxs(je, { justify: "space-between", align: "flex-start", wrap: "nowrap", children: [
          /* @__PURE__ */ i.jsxs(pe, { gap: 2, style: { minWidth: 0 }, children: [
            /* @__PURE__ */ i.jsx(J, { fw: 600, children: I.name }),
            /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: Object.entries(I.values).map(([M, T]) => `${M}=${T}`).join("  ") })
          ] }),
          /* @__PURE__ */ i.jsx(re, { type: "button", size: "xs", variant: "subtle", onClick: () => c((M) => M.filter((T, F) => F !== N)), children: u("templates.removeButton") })
        ] }) }, `${N}-${I.name}`)) }),
        /* @__PURE__ */ i.jsx("input", { ref: R, id: "values-file", type: "file", accept: "application/json,.json,text/csv,.csv", hidden: !0, onChange: (I) => {
          B(I);
        } }),
        /* @__PURE__ */ i.jsxs(je, { wrap: "wrap", children: [
          /* @__PURE__ */ i.jsx(re, { id: "load-values", type: "button", variant: "default", onClick: () => R.current?.click(), children: u("templates.loadJson") }),
          /* @__PURE__ */ i.jsx(re, { id: "render-batch", type: "button", disabled: !a.length, onClick: () => {
            _(u("templates.renderBatch"), a);
          }, children: a.length ? Ke("templates.renderVariants", a.length) : u("templates.renderBatch") }),
          /* @__PURE__ */ i.jsx(re, { id: "clear-batch", type: "button", variant: "default", disabled: !a.length, onClick: () => c([]), children: u("templates.clear") })
        ] })
      ] }),
      /* @__PURE__ */ i.jsxs(pe, { gap: "sm", children: [
        /* @__PURE__ */ i.jsx(J, { component: "h3", fw: 600, children: u("templates.renderedVariants") }),
        /* @__PURE__ */ i.jsx("div", { id: "gallery", style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(12rem, 1fr))", gap: "var(--mantine-spacing-sm)" }, children: f.map(({ variant: I, url: N }) => /* @__PURE__ */ i.jsxs(Yt, { component: "figure", withBorder: !0, p: "sm", m: 0, children: [
          /* @__PURE__ */ i.jsx("img", { src: N, alt: u("templates.variantAlt", { name: I.name }), decoding: "async", style: { display: "block", width: "100%", height: "auto" } }),
          /* @__PURE__ */ i.jsxs(pe, { component: "figcaption", gap: 4, mt: "sm", children: [
            /* @__PURE__ */ i.jsx(J, { component: "strong", children: I.name }),
            /* @__PURE__ */ i.jsx(J, { size: "xs", children: u("templates.bytesSize", { width: ge(I.width), height: ge(I.height), bytes: ge(I.bytes) }) }),
            /* @__PURE__ */ i.jsx(J, { component: "code", size: "xs", title: I.hash, children: I.hash.replace(/^sha256:/, "").slice(0, 12) }),
            /* @__PURE__ */ i.jsx(re, { type: "button", variant: "default", size: "xs", onClick: () => {
              P(I);
            }, children: u("templates.downloadButton") })
          ] })
        ] }, `${I.name}-${I.hash}`)) })
      ] })
    ] })
  ] });
}
function Vk(e) {
  const t = Fk("templates-mantine-mount"), n = { current: null };
  return He("templates", t, /* @__PURE__ */ i.jsx(Bk, { host: e, projectController: n })), {
    projectChanged: async (o) => {
      await n.current?.projectChanged(o);
    },
    draft: () => n.current?.draft() ?? { values: /* @__PURE__ */ new Map(), batch: [], variantName: "" },
    setOpen: (o) => n.current?.setOpen(o),
    isVisible: () => n.current?.isVisible() ?? !1
  };
}
function ff(e, t) {
  return !!(e?.group && t?.group && e.group.set === t.group.set);
}
const Mc = "application/x-assemblash-tab";
function Hk({ images: e, id: t, revision: n }) {
  const o = m.useRef(null);
  return m.useEffect(() => {
    if (n !== null && o.current)
      return e.watch(o.current, t, `${Lb(t)}?view=tab`);
  }, [e, t, n]), /* @__PURE__ */ i.jsx("span", { className: "project-tab-thumb", "aria-hidden": "true", children: /* @__PURE__ */ i.jsx("img", { ref: o, alt: "", "data-tab-thumbnail": t, draggable: !1 }) });
}
function qk({ host: e, bind: t }) {
  Me();
  const [n, o] = m.useState([]), [r, s] = m.useState(null), a = m.useRef(null), c = m.useRef(null);
  m.useEffect(() => {
    t(o);
  }, [t]), m.useEffect(() => {
    const g = a.current;
    g && (a.current = null, c.current?.querySelector(`[data-tab-id="${CSS.escape(g)}"]`)?.focus());
  }, [n]);
  const l = n.find((g) => g.active)?.id ?? null;
  if (m.useEffect(() => {
    l !== null && c.current?.querySelector(`[data-tab-id="${CSS.escape(l)}"]`)?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [l, n.length]), n.length === 0) return null;
  const d = n.some((g) => g.active), f = (g) => {
    const b = n[(g + n.length) % n.length];
    b && c.current?.querySelector(`[data-tab-id="${CSS.escape(b.id)}"]`)?.focus();
  }, p = (g, b, x) => {
    const w = g.key === "ArrowLeft" ? -1 : g.key === "ArrowRight" ? 1 : 0;
    if ((w !== 0 || ["Home", "End", "Delete"].includes(g.key)) && g.stopPropagation(), w !== 0 && g.altKey && g.shiftKey) {
      g.preventDefault(), a.current = x.id, e.move(x.id, b + w);
      return;
    }
    w !== 0 ? (g.preventDefault(), f(b + w)) : g.key === "Home" || g.key === "End" ? (g.preventDefault(), f(g.key === "Home" ? 0 : n.length - 1)) : g.key === "Delete" && (g.preventDefault(), e.close(x.id));
  }, h = (g, b) => {
    g.button === 1 && (g.preventDefault(), e.close(b));
  }, v = (g, b) => {
    const x = g.currentTarget.getBoundingClientRect();
    return g.clientX > x.left + x.width / 2 ? b + 1 : b;
  };
  return /* @__PURE__ */ i.jsx(
    "div",
    {
      ref: c,
      className: "project-tabs",
      role: "tablist",
      "aria-label": u("tabs.label"),
      title: u("tabs.reorderHint"),
      onDragLeave: (g) => {
        g.currentTarget.contains(g.relatedTarget) || s(null);
      },
      children: n.map((g, b) => {
        const x = g.group, w = !!x && !ff(n[b - 1], g), C = !!x && !ff(g, n[b + 1]), j = x ? u("tabs.page", { page: x.page, count: x.count, set: x.set }) : "", k = [g.name, j, g.changed ? u("tabs.changed") : ""].filter(Boolean).join(" — ");
        return /* @__PURE__ */ i.jsxs(
          "div",
          {
            className: "project-tab",
            "data-active": g.active || void 0,
            "data-changed": g.changed || void 0,
            "data-page-set": x?.set,
            "data-page-number": x?.page,
            "data-group-start": w || void 0,
            "data-group-end": C || void 0,
            "data-drop": r === b ? "before" : r === b + 1 && b === n.length - 1 ? "after" : void 0,
            draggable: !0,
            onDragStart: (R) => {
              R.dataTransfer.setData(Mc, g.id), R.dataTransfer.effectAllowed = "move";
            },
            onDragOver: (R) => {
              R.dataTransfer.types.includes(Mc) && (R.preventDefault(), R.dataTransfer.dropEffect = "move", s(v(R, b)));
            },
            onDrop: (R) => {
              const $ = R.dataTransfer.getData(Mc);
              if (s(null), !$) return;
              R.preventDefault();
              const z = n.findIndex((A) => A.id === $);
              let E = v(R, b);
              z >= 0 && z < E && (E -= 1), e.move($, E);
            },
            onDragEnd: () => s(null),
            children: [
              w && x ? /* @__PURE__ */ i.jsxs("span", { className: "project-tab-group-label", "data-group-label": x.set, title: u("tabs.groupLabel", { set: x.set }), children: [
                /* @__PURE__ */ i.jsx("i", { className: "ph ph-files", "aria-hidden": "true" }),
                x.set
              ] }) : null,
              /* @__PURE__ */ i.jsxs(
                wn,
                {
                  className: "project-tab-button",
                  role: "tab",
                  id: `project-tab-${g.id}`,
                  "data-tab-id": g.id,
                  "aria-selected": g.active,
                  tabIndex: g.active || !d && b === 0 ? 0 : -1,
                  title: k,
                  onClick: () => e.activate(g.id),
                  onAuxClick: (R) => h(R, g.id),
                  onMouseDown: (R) => {
                    R.button === 1 && R.preventDefault();
                  },
                  onKeyDown: (R) => p(R, b, g),
                  children: [
                    x && /* @__PURE__ */ i.jsx("span", { className: "project-tab-page", "data-tab-page": x.page, "aria-hidden": "true", children: x.page }),
                    /* @__PURE__ */ i.jsx(Hk, { id: g.id, revision: g.revision, images: e.images }),
                    /* @__PURE__ */ i.jsx("span", { className: "project-tab-name", children: g.name }),
                    j ? /* @__PURE__ */ i.jsx("span", { className: "sr-only", children: `, ${j}` }) : null,
                    g.changed ? /* @__PURE__ */ i.jsx("span", { className: "project-tab-marker", "data-tab-marker": g.id, role: "img", "aria-label": u("tabs.changed") }) : null
                  ]
                }
              ),
              /* @__PURE__ */ i.jsx(
                Si,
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
function Uk(e, t) {
  let n = [], o = null;
  const r = (s) => {
    o = s, s(n);
  };
  return He("project-tabs", t, /* @__PURE__ */ i.jsx(qk, { host: e, bind: r })), {
    setTabs(s) {
      n = s, o?.(s);
    }
  };
}
const Wk = 3;
class Kk {
  constructor(t) {
    this.stage = t;
  }
  stage;
  drag = null;
  pointerId = -1;
  start = { x: 0, y: 0 };
  listeners = null;
  get active() {
    return this.drag !== null;
  }
  begin(t, n, o) {
    if (this.drag || t.button !== 0 || !t.isPrimary) return;
    const r = this.stage.target();
    if (!r) return;
    t.preventDefault(), t.stopPropagation(), this.pointerId = t.pointerId, this.start = { x: t.clientX, y: t.clientY }, this.drag = { target: r, axis: n, guide: o, position: o?.position ?? null, moved: !1, pointer: { ...this.start } }, this.listeners = new AbortController();
    const s = { signal: this.listeners.signal }, a = (c) => (l) => {
      l.pointerId === this.pointerId && c(l);
    };
    window.addEventListener("pointermove", a((c) => this.move(c)), s), window.addEventListener("pointerup", a((c) => this.release(c)), s), window.addEventListener("pointercancel", a(() => this.cancel()), s), window.addEventListener("lostpointercapture", a(() => this.cancel()), { ...s, capture: !0 }), window.addEventListener("blur", () => this.cancel(), s), this.stage.capture(t.pointerId, !0);
  }
  /** Ends the drag and changes nothing. */
  cancel() {
    this.end() && this.stage.draw(null);
  }
  /** A document came to the page, or the page went. */
  pageChanged() {
    this.drag && !this.stage.isShown(this.drag.target) && this.cancel();
  }
  end() {
    const t = this.drag;
    return this.drag = null, this.listeners?.abort(), this.listeners = null, t && this.stage.capture(this.pointerId, !1), t;
  }
  move(t) {
    const n = this.drag;
    if (!n) return;
    if (!this.stage.isShown(n.target)) return this.cancel();
    const { clientX: o, clientY: r } = t;
    if (!n.moved && Math.hypot(o - this.start.x, r - this.start.y) <= Wk) return;
    const s = this.stage.page(n.axis);
    if (!s) return this.cancel();
    n.moved = !0, n.pointer = { x: o, y: r }, n.position = this.stage.overRuler(n.axis, o, r) ? null : $b(n.axis === "vertical" ? o : r, s.from, s.scale, s.size), this.stage.draw(n);
  }
  release(t) {
    this.move(t);
    const n = this.end();
    if (!n) return;
    if (!n.moved) {
      this.stage.draw(null), n.guide && this.stage.click(t);
      return;
    }
    const { guide: o, position: r } = n, s = o ? r === null ? { kind: "remove", guide: o } : r === o.position ? null : { kind: "move", guide: o, position: r } : r === null ? null : { kind: "add", axis: n.axis, position: r };
    s && this.stage.commit(s, n.target), this.stage.draw(null);
  }
}
let yg = null;
const cl = /* @__PURE__ */ new Set();
function pf(e) {
  yg = e;
  for (const t of cl) t();
}
function Gk(e) {
  return cl.add(e), () => {
    cl.delete(e);
  };
}
function xg(e) {
  switch (e.fault) {
    case "duplicate":
      return u("guides.duplicate");
    case "outside":
      return u("guides.outside", { size: ge(e.size) });
    case "tooMany":
      return u("guides.tooMany", { limit: ge(Db) });
    case "gone":
      return u("guides.gone");
    case "unreadable":
      return u("guides.unreadable");
  }
}
const Ac = (e) => u(e === "vertical" ? "guides.vertical" : "guides.horizontal");
function Yk({ guide: e, outside: t, name: n, edit: o, after: r }) {
  const [s, a] = m.useState(String(e.position)), [c, l] = m.useState(null), d = m.useRef(!1), f = (h, v) => {
    if (d.current) return;
    const g = lp(h);
    if (g === null) return l(u("guides.notANumber"));
    if (g === e.position)
      return a(String(e.position)), l(null);
    const b = o({ kind: "move", guide: e, position: g });
    if (b) return l(b);
    d.current = !0, v && r({ ...e, position: g });
  }, p = u("guides.position", { axis: Ac(e.axis) });
  return /* @__PURE__ */ i.jsxs(je, { gap: "xs", wrap: "nowrap", align: "flex-start", className: "guide-row", "data-guide": n, "data-axis": e.axis, children: [
    /* @__PURE__ */ i.jsx(J, { component: "span", size: "xs", className: "guide-axis", children: Ac(e.axis) }),
    /* @__PURE__ */ i.jsx(
      et,
      {
        size: "xs",
        className: "guide-position",
        inputMode: "decimal",
        autoComplete: "off",
        value: s,
        "aria-label": p,
        error: c,
        description: t ? u("guides.outsidePage") : void 0,
        onChange: (h) => {
          a(h.currentTarget.value), l(null);
        },
        onBlur: (h) => f(h.currentTarget.value, !1),
        onKeyDown: (h) => {
          h.key === "Enter" ? (h.preventDefault(), f(h.currentTarget.value, !0)) : h.key === "Escape" && (h.preventDefault(), h.stopPropagation(), a(String(e.position)), l(null));
        }
      }
    ),
    /* @__PURE__ */ i.jsx(
      fn,
      {
        type: "button",
        size: 30,
        variant: "subtle",
        color: "gray",
        className: "guide-remove",
        title: u("guides.remove"),
        "aria-label": u("guides.removeOne", { axis: Ac(e.axis), position: ge(e.position) }),
        onClick: () => {
          d.current = !0;
          const h = o({ kind: "remove", guide: e });
          h ? (d.current = !1, l(h)) : r(null);
        },
        children: /* @__PURE__ */ i.jsx("i", { className: "ph ph-trash", "aria-hidden": "true" })
      }
    )
  ] });
}
function Xk({ edit: e }) {
  const [t, n] = m.useState("vertical"), [o, r] = m.useState(""), [s, a] = m.useState(null);
  return /* @__PURE__ */ i.jsxs("form", { className: "guide-add", onSubmit: (c) => {
    c.preventDefault();
    const l = lp(o), d = l === null ? u("guides.notANumber") : e({ kind: "add", axis: t, position: l });
    a(d), d || r("");
  }, children: [
    /* @__PURE__ */ i.jsx(
      yo,
      {
        id: "guide-axis",
        size: "xs",
        fullWidth: !0,
        value: t,
        "aria-label": u("guides.direction"),
        onChange: (c) => {
          n(c === "horizontal" ? "horizontal" : "vertical"), a(null);
        },
        data: [{ value: "vertical", label: u("guides.vertical") }, { value: "horizontal", label: u("guides.horizontal") }]
      }
    ),
    /* @__PURE__ */ i.jsx(
      et,
      {
        id: "guide-new-position",
        size: "xs",
        inputMode: "decimal",
        autoComplete: "off",
        "aria-label": u("guides.newPosition"),
        placeholder: u(t === "vertical" ? "guides.fromLeft" : "guides.fromTop"),
        value: o,
        error: s,
        onChange: (c) => {
          r(c.currentTarget.value), a(null);
        }
      }
    ),
    /* @__PURE__ */ i.jsx(re, { id: "guide-add", type: "submit", size: "xs", variant: "default", fullWidth: !0, children: u("guides.add") })
  ] });
}
function Jk({ edit: e }) {
  Me();
  const t = m.useSyncExternalStore(Gk, () => yg), n = m.useRef(null), o = m.useRef(null);
  if (m.useEffect(() => {
    const d = o.current;
    if (!d || !n.current) return;
    o.current = null;
    const f = [...n.current.querySelectorAll(".guide-row")];
    (("row" in d ? f.find((v) => v.dataset.guide === d.row) : f[Math.min(d.index, f.length - 1)])?.querySelector("row" in d ? "input" : ".guide-remove") ?? n.current.querySelector("#guide-new-position"))?.focus();
  }), !t) return null;
  const { canvas: r } = t, s = ip(r), a = /* @__PURE__ */ new Map(), c = [...s].sort((d, f) => d.axis === f.axis ? d.position - f.position : d.axis === "vertical" ? -1 : 1).map((d) => {
    const f = `${d.axis}:${d.position}`, p = a.get(f) ?? 0;
    return a.set(f, p + 1), { guide: d, name: `${f}:${p}` };
  }), l = zb(r);
  return /* @__PURE__ */ i.jsxs(pe, { ref: n, gap: "xs", id: "guides-panel", children: [
    /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: u("guides.hint") }),
    l ? /* @__PURE__ */ i.jsx(J, { size: "xs", role: "status", children: u("guides.unreadable") }) : /* @__PURE__ */ i.jsx(Xk, { edit: e }),
    c.length > 0 && /* @__PURE__ */ i.jsx("div", { role: "group", "aria-label": u("guides.section"), className: "guide-list", children: c.map(({ guide: d, name: f }, p) => /* @__PURE__ */ i.jsx(
      Yk,
      {
        name: f,
        guide: d,
        outside: !cp(r, d),
        edit: e,
        after: (h) => {
          o.current = h ? { row: `${h.axis}:${h.position}:0` } : { index: p };
        }
      },
      f
    )) }),
    (c.length > 0 || l) && /* @__PURE__ */ i.jsx(
      re,
      {
        id: "guides-clear",
        type: "button",
        size: "xs",
        variant: "subtle",
        onClick: () => {
          e({ kind: "clear", guides: s }), o.current = { index: 0 };
        },
        children: u("guides.clear")
      }
    )
  ] }, t.page);
}
function Zk(e, t) {
  return He("guide-panel", e, /* @__PURE__ */ i.jsx(Jk, { edit: t }));
}
const ll = (e) => e.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase();
function Qk(e) {
  return e.map((t) => ({
    item: t,
    text: ll(t.label),
    extra: ll(`${t.group} ${t.keywords ?? ""}`)
  }));
}
function hf(e, t) {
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
function eC(e, t, n = 60) {
  const o = ll(t.trim()).split(/\s+/).filter(Boolean);
  if (!o.length) return e.slice(0, n).map((s) => s.item);
  const r = [];
  for (const { item: s, text: a, extra: c } of e) {
    let l = 0;
    for (const d of o)
      if (l += Math.min(hf(a, d), 4 + hf(c, d)), !Number.isFinite(l)) break;
    Number.isFinite(l) && r.push({ item: s, rank: l });
  }
  return r.sort((s, a) => s.rank - a.rank).slice(0, n).map((s) => s.item);
}
function tC(e) {
  return e === "canvas" ? u("shortcuts.canvasOnly") : e === "tabs" ? u("shortcuts.inTabs") : e === "tree" ? u("shortcuts.inTree") : e === "text" ? u("shortcuts.inText") : "";
}
function nC() {
  return /* @__PURE__ */ i.jsxs(pe, { gap: "sm", id: "shortcut-list", children: [
    dp.map(({ id: e, label: t, bindings: n }) => /* @__PURE__ */ i.jsxs(je, { gap: "xs", justify: "space-between", className: "shortcut-row", children: [
      /* @__PURE__ */ i.jsx(J, { size: "sm", children: u(t) }),
      /* @__PURE__ */ i.jsx(je, { gap: 4, children: n.map(({ keys: o, scope: r }) => /* @__PURE__ */ i.jsxs("span", { className: "shortcut-binding", children: [
        tC(r),
        " ",
        /* @__PURE__ */ i.jsx(ls, { size: "sm", children: iu(o) })
      ] }, o)) })
    ] }, e)),
    /* @__PURE__ */ i.jsx(J, { size: "sm", children: u("canvas.resizeHelp") }),
    /* @__PURE__ */ i.jsx(J, { size: "sm", children: u("properties.scrub") }),
    /* @__PURE__ */ i.jsxs(je, { justify: "space-between", children: [
      /* @__PURE__ */ i.jsx(J, { size: "sm", children: u("canvas.zoomLabel") }),
      /* @__PURE__ */ i.jsxs(ls, { size: "sm", children: [
        iu("Mod"),
        " + ",
        u("shortcuts.wheel")
      ] })
    ] })
  ] });
}
function oC({ commands: e, choose: t }) {
  const [n, o] = m.useState(""), [r, s] = m.useState(0), a = m.useRef(null), c = m.useMemo(() => Qk(e), [e]), l = m.useMemo(() => eC(c, n), [c, n]);
  return m.useLayoutEffect(() => {
    a.current?.children[r]?.scrollIntoView({ block: "nearest" });
  }, [r, l]), /* @__PURE__ */ i.jsxs(pe, { gap: "sm", children: [
    /* @__PURE__ */ i.jsx(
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
        "aria-activedescendant": l[r] ? `command-option-${r}` : void 0,
        "aria-label": u("commands.title"),
        placeholder: u("commands.placeholder"),
        leftSection: /* @__PURE__ */ i.jsx("i", { className: "ph ph-magnifying-glass", "aria-hidden": "true" }),
        onChange: (d) => {
          o(d.currentTarget.value), s(0);
        },
        onKeyDown: (d) => {
          d.nativeEvent.isComposing || !l.length || (d.key === "ArrowUp" || d.key === "ArrowDown" ? (d.preventDefault(), s((r + (d.key === "ArrowUp" ? -1 : 1) + l.length) % l.length)) : d.key === "Enter" && l[r] && (d.preventDefault(), t(l[r])));
        }
      }
    ),
    /* @__PURE__ */ i.jsx("div", { id: "command-results", ref: a, role: "listbox", "aria-label": u("commands.title"), children: l.map((d, f) => /* @__PURE__ */ i.jsxs(
      wn,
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
          /* @__PURE__ */ i.jsx("i", { className: `ph ${d.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ i.jsx(J, { component: "span", size: "sm", truncate: !0, title: d.label, children: d.label }),
          /* @__PURE__ */ i.jsx(J, { component: "span", size: "xs", c: "dimmed", truncate: !0, children: d.group }),
          d.hint && /* @__PURE__ */ i.jsx(ls, { size: "xs", children: d.hint })
        ]
      },
      d.id
    )) }),
    !l.length && /* @__PURE__ */ i.jsx(J, { role: "status", size: "sm", c: "dimmed", children: u("commands.empty") }),
    /* @__PURE__ */ i.jsxs(je, { gap: "xs", justify: "flex-end", children: [
      /* @__PURE__ */ i.jsx(ls, { children: "↵" }),
      /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: u("commands.choose") }),
      /* @__PURE__ */ i.jsx(ls, { children: "Esc" }),
      /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: u("common.close") })
    ] })
  ] });
}
function rC(e) {
  let t = !1, n = () => {
  };
  function o() {
    Me();
    const [r, s] = m.useState(null);
    m.useLayoutEffect(() => {
      n = (c) => {
        t = c !== null, s(c);
      };
    }, []);
    const a = () => n(null);
    return /* @__PURE__ */ i.jsx(
      pt,
      {
        opened: r !== null,
        onClose: a,
        size: "lg",
        id: "command-dialog",
        transitionProps: { duration: 0 },
        title: u(r === "shortcuts" ? "shortcuts.title" : "commands.title"),
        closeButtonProps: { "aria-label": u("common.close") },
        children: r === "shortcuts" ? /* @__PURE__ */ i.jsx(nC, {}) : r && /* @__PURE__ */ i.jsx(oC, { commands: r, choose: (c) => {
          a(), requestAnimationFrame(() => c.run());
        } })
      }
    );
  }
  return He("command-palette", e, /* @__PURE__ */ i.jsx(o, {})), {
    isOpen: () => t,
    open: (r) => n(r),
    shortcuts: () => n("shortcuts")
  };
}
const xs = (e) => /* @__PURE__ */ i.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" }), mf = {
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
  setLayerMeta: "activity.metadata"
};
function wg({ kind: e, operation: t }) {
  return e === "undone" ? u("activity.undone") : e === "redone" ? u("activity.redone") : e === "batchApplied" ? u("activity.batch") : t && Object.hasOwn(mf, t) ? u(mf[t]) : u("activity.changed");
}
function jg(e) {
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
function sC() {
  Me();
  const e = up("agents");
  return e.length === 0 ? null : /* @__PURE__ */ i.jsxs("section", { className: "activity-presence", children: [
    /* @__PURE__ */ i.jsx("strong", { children: Ke("agents.connected", e.length) }),
    /* @__PURE__ */ i.jsx("ul", { children: e.map(({ name: t, tool: n }, o) => /* @__PURE__ */ i.jsxs("li", { children: [
      xs(n ? "pulse" : "robot"),
      /* @__PURE__ */ i.jsx("bdi", { title: t, children: t || u("activity.agent") }),
      n && /* @__PURE__ */ i.jsx("bdi", { className: "activity-tool", title: n, children: n })
    ] }, o)) })
  ] });
}
function Sg(e) {
  const t = e === "pseudo" ? "en" : e;
  return {
    short: new Intl.DateTimeFormat(t, { timeStyle: "medium" }),
    full: new Intl.DateTimeFormat(t, { dateStyle: "medium", timeStyle: "medium" })
  };
}
const aC = m.memo(function({ entry: t, workspace: n, dates: o, onAction: r }) {
  Me();
  const s = m.useId(), a = t.source === "cli" ? "cli" : t.actor.kind, c = jg(a), l = a === "human" && t.actor.detail === "reference UI" ? null : t.actor.detail, d = t.recordedAt ? new Date(t.recordedAt) : null, f = t.layerName || t.layerId, p = t.actor.kind === "agent" && (t.kind === "applied" || t.kind === "batchApplied"), h = f && u("activity.focus", { layer: f });
  return /* @__PURE__ */ i.jsxs(
    "li",
    {
      className: "activity-row",
      "data-actor": a,
      "data-project": t.project,
      "data-transaction": t.transaction,
      children: [
        /* @__PURE__ */ i.jsxs("div", { className: "activity-byline", children: [
          /* @__PURE__ */ i.jsx("span", { className: "activity-badge", children: c }),
          a === "cli" && t.actor.kind === "agent" && /* @__PURE__ */ i.jsx("span", { className: "activity-badge", children: u("activity.agent") }),
          l && l !== c && /* @__PURE__ */ i.jsx("bdi", { className: "activity-name", title: l, children: l }),
          d && Number.isFinite(d.valueOf()) && /* @__PURE__ */ i.jsx("time", { dateTime: d.toISOString(), title: o.full.format(d), children: o.short.format(d) })
        ] }),
        n && /* @__PURE__ */ i.jsx("bdi", { className: "activity-project", title: t.project, children: t.projectName || t.project }),
        /* @__PURE__ */ i.jsx("strong", { className: "activity-operation", children: wg(t) }),
        t.layerId && h && /* @__PURE__ */ i.jsx(
          re,
          {
            className: "activity-focus",
            type: "button",
            size: "compact-xs",
            color: "gray",
            variant: "subtle",
            title: t.canFocus ? h : u("activity.layerMissing"),
            "aria-label": h,
            disabled: !t.canFocus,
            leftSection: xs("crosshair"),
            onClick: () => {
              r?.(), cu().focus(t);
            },
            children: /* @__PURE__ */ i.jsx("bdi", { children: f })
          }
        ),
        p && /* @__PURE__ */ i.jsxs("div", { className: "activity-revert", children: [
          /* @__PURE__ */ i.jsx(
            re,
            {
              className: "activity-undo",
              type: "button",
              size: "compact-xs",
              variant: "default",
              disabled: !t.canUndo,
              "aria-describedby": t.canUndo ? void 0 : s,
              leftSection: xs("arrow-counter-clockwise"),
              onClick: () => {
                r?.(), cu().undo(t);
              },
              children: u("activity.undo")
            }
          ),
          !t.canUndo && /* @__PURE__ */ i.jsx("small", { id: s, children: u(t.canUndo === void 0 ? "activity.unsupported" : "activity.laterChanges") })
        ] })
      ]
    }
  );
});
function kg({ scope: e, onAction: t }) {
  Me();
  const n = up(e), o = Hr(), r = m.useMemo(() => Sg(o), [o]);
  return /* @__PURE__ */ i.jsxs("div", { className: "activity-view", children: [
    /* @__PURE__ */ i.jsx(sC, {}),
    n.length === 0 ? /* @__PURE__ */ i.jsxs("p", { className: "activity-empty", children: [
      xs("pulse"),
      u(e === "workspace" ? "activity.emptyWorkspace" : "activity.emptyProject")
    ] }) : /* @__PURE__ */ i.jsx("ol", { className: "activity-feed", "aria-label": u(e === "workspace" ? "activity.workspace" : "activity.tab"), children: n.map((s) => /* @__PURE__ */ i.jsx(
      aC,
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
function iC() {
  Me();
  const [e, t] = m.useState(!1), n = m.useCallback(() => t(!1), []);
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx(
      re,
      {
        id: "home-activity-toggle",
        type: "button",
        variant: "default",
        leftSection: xs("pulse"),
        "aria-haspopup": "dialog",
        "aria-expanded": e,
        onClick: () => t(!0),
        children: u("activity.tab")
      }
    ),
    /* @__PURE__ */ i.jsx(
      pt,
      {
        opened: e,
        onClose: n,
        title: u("activity.workspace"),
        closeButtonProps: { "aria-label": u("common.close") },
        size: "sm",
        centered: !0,
        children: e && /* @__PURE__ */ i.jsx("div", { id: "home-activity", children: /* @__PURE__ */ i.jsx(kg, { scope: "workspace", onAction: n }) })
      }
    )
  ] });
}
const po = (e) => /* @__PURE__ */ i.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" });
function ws(e) {
  return e.name ?? (e.type === "text" ? e.text : e.type) ?? e.type;
}
function cC(e) {
  return e.type === "shape" ? { rect: "ph-square", ellipse: "ph-circle", line: "ph-line-segment", path: "ph-bezier-curve" }[Al(e) ?? ""] ?? "ph-shapes" : { text: "ph-text-t", image: "ph-image", svg: "ph-pen-nib", group: "ph-stack" }[e.type] ?? "ph-square";
}
function lC({ layer: e, offset: t, source: n }) {
  const o = m.useRef(null), r = m.useRef(n);
  r.current = n;
  const s = n && Ob(e) ? Fb(e, n, t) : null, [a, c] = m.useState(!1), [l, d] = m.useState(() => s ? lu(s) : null);
  return m.useEffect(() => {
    if (!o.current || typeof IntersectionObserver > "u") return;
    const f = new IntersectionObserver((p) => c(p.some((h) => h.isIntersecting)));
    return f.observe(o.current), () => f.disconnect();
  }, []), m.useEffect(() => {
    if (!s) {
      d(null);
      return;
    }
    const f = lu(s);
    if (f) {
      d(f);
      return;
    }
    if (!a) return;
    const p = n.project;
    return _b(p, s, () => {
      const h = r.current;
      return h && h.project === p ? Bb(e, h, t) : null;
    }, d);
  }, [s, a]), /* @__PURE__ */ i.jsxs(ae, { ref: o, className: "layer-icon", "data-thumbnail": l ? "" : void 0, children: [
    po(cC(e)),
    l ? /* @__PURE__ */ i.jsx("img", { className: "layer-thumb", src: l, alt: "", draggable: !1 }) : null
  ] });
}
function ma({ name: e, label: t }) {
  return /* @__PURE__ */ i.jsx("span", { className: "layer-mark", role: "img", title: u(t), "aria-label": u(t), children: po(e) });
}
function dC({ layer: e, finish: t }) {
  const n = m.useRef(null), o = m.useRef(!1);
  m.useEffect(() => {
    n.current?.focus(), n.current?.select();
  }, []);
  const r = (s) => {
    o.current || (o.current = !0, t(s ? n.current?.value.trim() ?? "" : null));
  };
  return /* @__PURE__ */ i.jsx(
    et,
    {
      ref: n,
      size: "xs",
      autoFocus: !0,
      defaultValue: ws(e),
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
function uC({ layer: e, depth: t, parent: n, offset: o, inheritedGuard: r, snapshot: s, commands: a, elementProps: c, renaming: l, startRename: d, finishRename: f, expanded: p, hasChildren: h, toggleExpanded: v }) {
  const [g, b] = m.useState(!1), [x, w] = m.useState(!1), C = m.useRef(null);
  m.useEffect(() => () => {
    C.current && clearTimeout(C.current.timer);
  }, []);
  const j = s.selectedIds.includes(e.id), k = !r && ms(e), R = r || !!Va(e), $ = !r && !e.protected && !e.readOnly, z = (A, P) => {
    j || a.select(e.id, !1), a.contextMenu?.(e.id, A, P);
  }, E = () => {
    C.current && clearTimeout(C.current.timer);
  };
  return /* @__PURE__ */ i.jsx(
    ae,
    {
      ...c,
      className: `${c.className} layer${j ? " selected" : ""}${R ? " guarded" : ""}${e.visible === !1 ? " hidden-layer" : ""}${g ? " dragging" : ""}${x ? " drop-target" : ""}`,
      "data-id": e.id,
      "data-type": e.type,
      "data-parent": n ?? "",
      style: { ...c.style, "--layer-depth": t },
      draggable: k,
      onClick: (A) => {
        if (C.current?.fired) {
          C.current = null;
          return;
        }
        c.onClick(A), a.select(e.id, A.shiftKey || A.ctrlKey || A.metaKey);
      },
      onContextMenu: (A) => {
        A.preventDefault(), z(A.clientX, A.clientY);
      },
      onPointerDown: (A) => {
        if (A.pointerType !== "touch" || !a.contextMenu) return;
        E();
        const P = A.clientX, _ = A.clientY;
        C.current = { x: P, y: _, fired: !1, timer: setTimeout(() => {
          C.current && (C.current.fired = !0), z(P, _);
        }, 450) };
      },
      onPointerMove: (A) => {
        C.current && Math.hypot(A.clientX - C.current.x, A.clientY - C.current.y) > 8 && E();
      },
      onPointerUp: E,
      onPointerCancel: E,
      onDragStart: (A) => {
        A.dataTransfer.setData("text/plain", e.id), b(!0);
      },
      onDragEnd: () => {
        b(!1), w(!1);
      },
      onDragOver: (A) => {
        A.preventDefault(), w(!0);
      },
      onDragLeave: () => w(!1),
      onDrop: (A) => {
        A.preventDefault(), w(!1);
        const P = A.dataTransfer.getData("text/plain");
        if (!P || P === e.id || !s.document) return;
        const _ = Ue(De(s.document)), O = n ? _.find((V) => V.layer.id === n)?.layer : null, B = O?.type === "group" ? O.children ?? [] : De(s.document), D = Math.max(0, B.findIndex((V) => V.id === e.id) + 1);
        a.reorder(P, e.id, e.type === "group" ? { at: "in", parent: e.id } : n ? { at: "in", parent: n, index: D } : { at: "root", index: D });
      },
      children: /* @__PURE__ */ i.jsxs(je, { gap: 6, wrap: "nowrap", children: [
        h ? /* @__PURE__ */ i.jsx(
          fn,
          {
            className: "layer-control layer-caret",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-layer-toggle": e.id,
            title: u(p ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-label": u(p ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-expanded": p,
            onClick: (A) => {
              A.stopPropagation(), v();
            },
            children: po(p ? "ph-caret-down" : "ph-caret-right")
          }
        ) : /* @__PURE__ */ i.jsx("span", { className: "layer-caret", "aria-hidden": "true" }),
        /* @__PURE__ */ i.jsx(lC, { layer: e, offset: o, source: s.thumbnails ?? null }),
        /* @__PURE__ */ i.jsx(ae, { style: { flex: 1, minWidth: 0 }, children: l ? /* @__PURE__ */ i.jsx(dC, { layer: e, finish: (A) => {
          f(), A !== null && A !== (e.name ?? "") && a.rename(e.id, A);
        } }) : /* @__PURE__ */ i.jsx(
          J,
          {
            component: "span",
            className: "name",
            size: "sm",
            truncate: !0,
            title: Va(e) ?? u("layers.renameHint"),
            onDoubleClick: (A) => {
              A.stopPropagation(), k && d();
            },
            children: ws(e)
          }
        ) }),
        /* @__PURE__ */ i.jsx("span", { className: "layer-slot", children: $ ? /* @__PURE__ */ i.jsx(
          fn,
          {
            className: "layer-control layer-lock",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-on": e.locked ? "" : void 0,
            title: u(e.locked ? "layers.unlock" : "layers.lock"),
            "aria-label": u(e.locked ? "layers.unlock" : "layers.lock"),
            "aria-pressed": !!e.locked,
            onClick: (A) => {
              A.stopPropagation(), a.toggleLocked(e.id);
            },
            children: po(e.locked ? "ph-lock" : "ph-lock-open")
          }
        ) : e.protected ? /* @__PURE__ */ i.jsx(ma, { name: "ph-shield-check", label: "layers.protectedMark" }) : e.readOnly ? /* @__PURE__ */ i.jsx(ma, { name: "ph-shield", label: "layers.readOnlyMark" }) : e.locked ? /* @__PURE__ */ i.jsx(ma, { name: "ph-lock", label: "layers.lockedMark" }) : null }),
        /* @__PURE__ */ i.jsx("span", { className: "layer-slot", children: k ? /* @__PURE__ */ i.jsx(
          fn,
          {
            className: "layer-control layer-eye",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-on": e.visible === !1 ? "" : void 0,
            title: u(e.visible === !1 ? "layers.show" : "layers.hide"),
            "aria-label": u(e.visible === !1 ? "layers.show" : "layers.hide"),
            onClick: (A) => {
              A.stopPropagation(), a.toggleVisibility(e.id);
            },
            children: po(e.visible === !1 ? "ph-eye-slash" : "ph-eye")
          }
        ) : e.visible === !1 ? /* @__PURE__ */ i.jsx(ma, { name: "ph-eye-slash", label: "layers.hiddenMark" }) : null })
      ] })
    }
  );
}
function fC({ snapshot: e, commands: t }) {
  Me();
  const [n, o] = m.useState(null), [r, s] = m.useState({}), a = e.document ? De(e.document) : [], c = m.useMemo(() => {
    const p = e.query.trim().toLowerCase(), h = (b) => ws(b).toLowerCase().includes(p) || b.type === "group" && (b.children ?? []).some(h), v = (b, x) => {
      const w = b.transform;
      return x && !w.rotation && !w.flipHorizontal && !w.flipVertical ? { x: x.x + w.x, y: x.y + w.y } : null;
    }, g = (b, x, w, C) => [...b].reverse().filter((j) => !p || h(j)).map((j) => ({
      value: j.id,
      label: ws(j),
      layer: j,
      parent: x,
      guarded: w,
      offset: C,
      ...j.type === "group" ? { children: g(j.children ?? [], j.id, w || !ms(j), v(j, C)) } : {}
    }));
    return g(e.document ? De(e.document) : [], null, !1, { x: 0, y: 0 });
  }, [e.document, e.query]), l = m.useMemo(() => {
    const p = /* @__PURE__ */ new Map(), h = (v) => {
      for (const g of v)
        p.set(g.value, g), g.children && h(g.children);
    };
    return h(c), p;
  }, [c]), d = m.useMemo(() => Object.fromEntries([...l.keys()].map((p) => [p, r[p] ?? !0])), [l, r]), f = zm({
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
  return c.length ? /* @__PURE__ */ i.jsx(
    Ji,
    {
      id: "layers",
      "aria-label": u("layers.tab"),
      data: c,
      tree: f,
      m: 0,
      p: 0,
      expandOnClick: !1,
      expandOnSpace: !1,
      selectOnClick: !1,
      allowRangeSelection: !1,
      onKeyDown: (p) => {
        const h = p.target;
        if (h.getAttribute("role") !== "treeitem" && !h.classList.contains("layer")) return;
        const v = l.get(h.dataset.value ?? "");
        if (v && (p.key === "F2" && (p.preventDefault(), p.stopPropagation(), !v.guarded && ms(v.layer) && o(v.value)), (p.key === "Enter" || p.key === " ") && (p.preventDefault(), p.stopPropagation(), t.select(v.value, p.shiftKey || p.ctrlKey || p.metaKey)), p.key === "F10" && p.shiftKey)) {
          p.preventDefault(), p.stopPropagation(), e.selectedIds.includes(v.value) || t.select(v.value, !1);
          const g = (h.classList.contains("layer") ? h : h.querySelector(".layer")).getBoundingClientRect();
          t.contextMenu?.(v.value, g.left + 24, g.top + 24);
        }
      },
      renderNode: ({ node: p, level: h, elementProps: v, expanded: g, hasChildren: b }) => {
        const { layer: x, parent: w, guarded: C, offset: j } = p;
        return /* @__PURE__ */ i.jsx(
          uC,
          {
            layer: x,
            depth: h - 1,
            parent: w,
            offset: j,
            inheritedGuard: C,
            snapshot: e,
            commands: t,
            elementProps: v,
            renaming: n === x.id,
            startRename: () => o(x.id),
            finishRename: () => o(null),
            expanded: g,
            hasChildren: b,
            toggleExpanded: () => f.toggleExpanded(x.id)
          }
        );
      }
    }
  ) : /* @__PURE__ */ i.jsx(ae, { component: "ul", id: "layers", role: "tree", "aria-label": u("layers.tab"), m: 0, p: 0, style: { listStyle: "none" }, children: /* @__PURE__ */ i.jsx(ae, { component: "li", className: `layers-empty${a.length ? " compact" : ""}`, p: "md", children: /* @__PURE__ */ i.jsxs(pe, { gap: "xs", align: "center", children: [
    /* @__PURE__ */ i.jsx(ae, { children: po(a.length ? "ph-magnifying-glass" : "ph-stack-simple") }),
    /* @__PURE__ */ i.jsx(J, { fw: 600, children: u(a.length ? "layers.noMatching" : "layers.none") }),
    /* @__PURE__ */ i.jsx(J, { size: "sm", c: "dimmed", children: u(a.length ? "layers.trySearch" : "layers.emptyHint") })
  ] }) }) });
}
function pC({ snapshot: e }) {
  Me();
  const t = [...e.history?.entries ?? []].reverse(), n = e.history?.position ?? 0, o = t.find((c) => c.position === n), r = Hr(), s = m.useMemo(() => Sg(r), [r]), a = new Map(e.document ? Ue(De(e.document)).map(({ layer: c }) => [c.id, ws(c).slice(0, 100)]) : []);
  return /* @__PURE__ */ i.jsxs(ae, { component: "ol", id: "history", m: 0, children: [
    t.length === 0 ? /* @__PURE__ */ i.jsx(ae, { component: "li", className: "history-empty", children: /* @__PURE__ */ i.jsx(J, { size: "sm", c: "dimmed", children: u("history.empty") }) }) : null,
    t.map((c) => {
      const l = c.position > n, d = c === o, f = c.recordedAt ? new Date(c.recordedAt) : null, p = wg({ kind: c.kind, operation: c.operation?.op }), h = c.outcome, v = [.../* @__PURE__ */ new Set([...h?.created ?? [], ...h?.changed ?? [], ...h?.removed ?? []])], g = v.length === 1 ? a.get(v[0]) : null, b = g ? `${p} · ${g}` : p, x = c.actor.detail === "reference UI" ? null : c.actor.detail, w = [jg(c.actor.kind), x].filter(Boolean).join(" · ");
      return /* @__PURE__ */ i.jsxs(
        ae,
        {
          component: "li",
          "aria-current": d ? "step" : void 0,
          className: `history-entry${l ? " undone" : ""}${d ? " current" : ""}`,
          children: [
            /* @__PURE__ */ i.jsx("span", { className: "history-position", children: c.position }),
            /* @__PURE__ */ i.jsxs("span", { className: "history-text", children: [
              /* @__PURE__ */ i.jsx(J, { component: "span", className: "history-kind", size: "sm", truncate: !0, title: b, children: p }),
              g && /* @__PURE__ */ i.jsx(J, { component: "span", size: "xs", truncate: !0, title: g, children: g }),
              /* @__PURE__ */ i.jsxs(J, { component: "span", className: "history-actor", size: "xs", truncate: !0, title: w, children: [
                w,
                f && Number.isFinite(f.getTime()) ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
                  " · ",
                  /* @__PURE__ */ i.jsx(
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
            d ? /* @__PURE__ */ i.jsx("span", { className: "history-now", children: u("history.current") }) : null
          ]
        },
        c.transaction
      );
    })
  ] });
}
function hC({ snapshot: e, commands: t }) {
  Me();
  const [n, o] = m.useState(e.dock ?? "properties");
  m.useEffect(() => {
    e.dock && o(e.dock);
  }, [e.dock]);
  const r = e.document ? Ue(De(e.document)) : [], s = r.filter((d) => e.selectedIds.includes(d.layer.id)), a = s.length > 0 && s.every((d) => {
    if (!ms(d.layer)) return !1;
    let f = d.parent;
    for (; f; ) {
      const p = r.find((h) => h.layer.id === f);
      if (!p || !ms(p.layer)) return !1;
      f = p.parent;
    }
    return !0;
  }), c = a && s.length > 1, l = (d) => {
    (d === "properties" || d === "layers" || d === "history" || d === "activity") && (o(d), t.showDock(d));
  };
  return /* @__PURE__ */ i.jsxs(
    vt,
    {
      value: n,
      onChange: l,
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "structure-tabs",
      classNames: { root: "structure-tabs-root", list: "structure-tab-list", tab: "structure-tab", panel: "structure-tab-panel" },
      children: [
        /* @__PURE__ */ i.jsxs(vt.List, { "aria-label": u("structure.tabsLabel"), children: [
          /* @__PURE__ */ i.jsx(vt.Tab, { id: "properties-tab", value: "properties", children: u("properties.tab") }),
          /* @__PURE__ */ i.jsx(vt.Tab, { id: "layers-tab", value: "layers", children: u("layers.tab") }),
          /* @__PURE__ */ i.jsx(vt.Tab, { id: "history-tab", value: "history", children: u("history.tab") }),
          /* @__PURE__ */ i.jsx(vt.Tab, { id: "activity-tab", value: "activity", "aria-controls": "activity-view", children: u("activity.tab") })
        ] }),
        /* @__PURE__ */ i.jsx(vt.Panel, { value: "properties", id: "properties-panel", className: "dock-view", children: /* @__PURE__ */ i.jsx("div", { id: "advanced-inspector" }) }),
        /* @__PURE__ */ i.jsx(vt.Panel, { value: "layers", id: "layers-view", className: "dock-view", children: /* @__PURE__ */ i.jsxs(pe, { className: "layers-content", gap: "xs", children: [
          /* @__PURE__ */ i.jsx(
            et,
            {
              id: "layer-search",
              value: e.query,
              disabled: gf(e.document),
              placeholder: u(gf(e.document) ? "layers.noSearch" : "layers.searchPlaceholder"),
              "aria-label": u("layers.searchPlaceholder"),
              onChange: (d) => t.setQuery(d.currentTarget.value)
            }
          ),
          /* @__PURE__ */ i.jsx(fC, { snapshot: e, commands: t }),
          /* @__PURE__ */ i.jsxs(je, { className: "structure-actions", gap: "xs", wrap: "nowrap", hidden: !a, children: [
            /* @__PURE__ */ i.jsx(
              re,
              {
                id: "group-layers",
                variant: "default",
                size: "xs",
                hidden: !c,
                disabled: !c,
                leftSection: po("ph-stack"),
                onClick: t.groupSelection,
                children: u("layers.groupButton")
              }
            ),
            /* @__PURE__ */ i.jsx(
              re,
              {
                id: "delete-layer",
                variant: "subtle",
                color: "red",
                size: "xs",
                hidden: !a,
                disabled: !a,
                leftSection: po("ph-trash"),
                onClick: t.deleteSelection,
                children: u("layers.deleteButton")
              }
            )
          ] })
        ] }) }),
        /* @__PURE__ */ i.jsx(vt.Panel, { value: "history", id: "history-view", className: "dock-view", children: /* @__PURE__ */ i.jsx(pC, { snapshot: e }) }),
        /* @__PURE__ */ i.jsx(vt.Panel, { value: "activity", id: "activity-view", "aria-labelledby": "activity-tab", className: "dock-view", children: n === "activity" && /* @__PURE__ */ i.jsx(kg, { scope: "project" }) })
      ]
    }
  );
}
function gf(e) {
  return !e || De(e).length === 0;
}
function mC(e, t, n) {
  let o = (a) => {
  };
  function r() {
    const [a, c] = m.useState(t);
    return m.useEffect(() => (o = (l) => c({ ...l }), () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ i.jsx(hC, { snapshot: a, commands: n });
  }
  const s = He("structure", e, /* @__PURE__ */ i.jsx(r, {}));
  return { setSnapshot: (a) => o(a), destroy: s };
}
function Cg(e) {
  return typeof e != "string" || !/^#[\da-f]{6}([\da-f]{2})?$/i.test(e) ? null : e.toLowerCase().replace(/^(#[\da-f]{6})ff$/, "$1");
}
function gC(e) {
  const t = /* @__PURE__ */ new Set(), n = (r) => {
    const s = Cg(r);
    s && t.add(s);
  }, o = (r) => {
    if (typeof r == "string" && n(r), r && typeof r == "object" && "stops" in r && Array.isArray(r.stops))
      for (const s of r.stops) n(s?.color);
  };
  o(e.canvas.background);
  for (const { layer: r } of Ue(De(e))) {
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
function vC(e, t) {
  const n = Cg(t);
  return n ? [n, ...e.filter((o) => o !== n)].slice(0, 8) : e;
}
let dl = [], ti = null, Eg = null;
function Ng(e) {
  ti !== e && (ti = e, Eg = null);
}
function bC({ choose: e }) {
  const t = Eg ??= ti ? gC(ti) : [];
  return /* @__PURE__ */ i.jsx(kn.Autosize, { mah: 144, children: [["recent", dl], ["document", t]].map(([n, o]) => o.length > 0 && /* @__PURE__ */ i.jsxs(pe, { gap: 4, mb: 4, "data-swatches": n, children: [
    /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: u(n === "recent" ? "paint.recent" : "paint.document") }),
    /* @__PURE__ */ i.jsx(je, { gap: 4, role: "group", "aria-label": u(n === "recent" ? "paint.recent" : "paint.document"), children: o.map((r) => /* @__PURE__ */ i.jsx(
      Wo,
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
const vf = /^#[\da-f]{6}(?:[\da-f]{2})?$/i;
function bf(e) {
  return typeof e == "string" ? e : JSON.stringify(e, null, 2);
}
function ni(e) {
  return Array.isArray(e) ? `[${e.map(ni).join(",")}]` : e && typeof e == "object" ? `{${Object.keys(e).sort().map(
    (t) => `${JSON.stringify(t)}:${ni(e[t])}`
  ).join(",")}}` : JSON.stringify(e);
}
function yf(e, t) {
  if (typeof e == "string" && typeof t == "string") {
    const n = (o) => {
      const r = /^#([\da-f]{6})([\da-f]{2})?$/i.exec(o);
      return r ? `${r[1].toLowerCase()}${(r[2] ?? "ff").toLowerCase()}` : o;
    };
    return n(e) === n(t);
  }
  return ni(e) === ni(t);
}
function Pg({ id: e, label: t, value: n, className: o, compact: r = !1, disabled: s = !1, onCommit: a, badText: c, onBadText: l, clear: d }) {
  Me();
  const f = typeof n == "string" ? n : "#000000", [p, h] = m.useState(typeof n == "string" || c !== void 0 ? "solid" : "json"), [v, g] = m.useState(c ?? f), [b, x] = m.useState(bf(n)), [w, C] = m.useState(c !== void 0), [j, k] = m.useState(""), [R, $] = m.useState(!1), [z, E] = m.useState(!1), A = m.useRef(n);
  m.useEffect(() => {
    l?.(p === "solid" && !vf.test(v.trim()) ? v : void 0);
  }, [p, v]);
  function P(D) {
    let V = D.trim();
    if (!vf.test(V)) {
      C(!0);
      return;
    }
    C(!1), typeof A.current == "string" && /^#[\da-f]{6}$/i.test(A.current) && /^#([\da-f]{6})ff$/i.test(V) && (V = V.slice(0, 7)), k(""), !yf(A.current, V) && (dl = vC(dl, V), A.current = V, a(V));
  }
  function _() {
    let D;
    try {
      D = JSON.parse(b);
    } catch {
      k(u("paint.jsonSyntaxError"));
      return;
    }
    if (!D || typeof D != "object" || Array.isArray(D) || !("kind" in D)) {
      k(u("paint.jsonObjectError"));
      return;
    }
    k("");
    const V = D;
    C(!1), !yf(A.current, V) && (A.current = V, a(V));
  }
  const O = /* @__PURE__ */ i.jsxs(pe, { gap: "xs", className: "paint-input", "data-paint-editor": e, "data-unapplied-paint": w || void 0, children: [
    /* @__PURE__ */ i.jsx(
      yo,
      {
        "aria-label": t,
        value: p,
        onChange: (D) => h(D),
        data: [
          { value: "solid", label: u("paint.solid") },
          { value: "json", label: u("paint.json") }
        ],
        disabled: s,
        size: "xs"
      }
    ),
    p === "solid" ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
      /* @__PURE__ */ i.jsxs(je, { align: "end", wrap: "nowrap", gap: "xs", children: [
        /* @__PURE__ */ i.jsx(
          Bs,
          {
            id: `${e}-solid`,
            classNames: o ? { input: o } : void 0,
            label: t,
            value: v,
            format: "hexa",
            fixOnBlur: !1,
            disabled: s,
            onChange: (D) => g(D),
            onChangeEnd: P,
            onBlur: (D) => P(D.currentTarget.value),
            "aria-label": t,
            "data-paint-solid": e,
            rightSection: /* @__PURE__ */ i.jsx(
              fn,
              {
                variant: "subtle",
                size: "sm",
                type: "button",
                disabled: s,
                "aria-expanded": z,
                "data-swatches-trigger": e,
                "aria-label": u("paint.swatches"),
                title: u("paint.swatches"),
                onClick: () => E(!z),
                children: /* @__PURE__ */ i.jsx("i", { className: "ph ph-swatches", "aria-hidden": "true" })
              }
            ),
            style: { flex: 1 }
          }
        ),
        d ? /* @__PURE__ */ i.jsx(
          re,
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
      z && !s && /* @__PURE__ */ i.jsx(bC, { choose: (D) => {
        g(D), P(D), E(!1);
      } })
    ] }) : /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
      /* @__PURE__ */ i.jsx(
        Fo,
        {
          id: `${e}-json`,
          classNames: { input: o ? `${o} paint-json` : "paint-json" },
          label: t,
          value: b,
          onChange: (D) => {
            x(D.currentTarget.value), C(D.currentTarget.value !== bf(A.current));
          },
          minRows: 4,
          autosize: !0,
          disabled: s,
          error: j || void 0,
          "aria-label": t,
          "data-paint-json": e
        }
      ),
      /* @__PURE__ */ i.jsxs(je, { justify: "space-between", align: "center", children: [
        /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: u("paint.jsonHint") }),
        /* @__PURE__ */ i.jsxs(je, { gap: "xs", children: [
          /* @__PURE__ */ i.jsx(re, { id: `${e}-apply-json`, type: "button", size: "xs", variant: "light", disabled: s, onClick: _, children: u("paint.applyJson") }),
          d ? /* @__PURE__ */ i.jsx(
            re,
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
    j ? /* @__PURE__ */ i.jsx(J, { size: "xs", c: "red", role: "alert", children: j }) : null
  ] });
  if (!r) return O;
  const B = typeof n == "string" ? { backgroundColor: n } : { background: "linear-gradient(135deg, var(--color-accent) 0 50%, var(--color-surface-subtle) 50% 100%)" };
  return /* @__PURE__ */ i.jsxs(
    Bt,
    {
      id: e,
      opened: R,
      onChange: $,
      position: "bottom-start",
      offset: 6,
      width: "min(20rem, calc(100vw - 1rem))",
      withinPortal: !0,
      trapFocus: !0,
      returnFocus: !0,
      zIndex: 400,
      shadow: "md",
      children: [
        /* @__PURE__ */ i.jsx(Bt.Target, { children: /* @__PURE__ */ i.jsx(
          fn,
          {
            className: "paint-swatch-trigger",
            type: "button",
            variant: "default",
            "aria-label": t,
            title: t,
            "aria-haspopup": "dialog",
            "aria-expanded": R,
            "data-paint-trigger": e,
            disabled: s,
            "data-unapplied-paint": w || void 0,
            onClick: () => $((D) => !D),
            children: /* @__PURE__ */ i.jsx("span", { className: "paint-swatch", "aria-hidden": "true", style: B })
          }
        ) }),
        /* @__PURE__ */ i.jsx(Bt.Dropdown, { className: "paint-popover", "data-paint-popover": e, children: O })
      ]
    }
  );
}
let yC = 0;
function Tg(e, t) {
  return He(`paint-${++yC}`, e, /* @__PURE__ */ i.jsx(Pg, { ...t }));
}
let Rg = 0;
function Zi(e) {
  return JSON.stringify([e.project, e.document, e.layer]);
}
function Ig(e) {
  const t = e.runs.every(fl) && e.runs.map((n) => n.text).join("") === e.text;
  return { capture: structuredClone(e), rows: e.runs.map((n) => ({ key: ++Rg, raw: structuredClone(n), legacy: !t || !fl(n) })), error: "", pending: !1 };
}
function ul(e = "") {
  return { key: ++Rg, raw: { text: e } };
}
function Ma(e) {
  return !e.legacy && !!e.raw && typeof e.raw == "object" && !Array.isArray(e.raw) && typeof e.raw.text == "string";
}
function fl(e) {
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
  return !(n != null && !xC(n));
}
function xC(e) {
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
function wC(e, t, n) {
  const o = structuredClone(e);
  return n === void 0 ? delete o[t] : o[t] = structuredClone(n), o;
}
function cr(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Lc(e, t) {
  return Object.fromEntries(Object.entries(structuredClone(e)).filter(([n]) => !t.includes(n)));
}
function xf(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  for (const o of e) {
    if (!cr(o) || typeof o.offset != "number" || !Number.isFinite(o.offset)) continue;
    const r = o.offset;
    t.has(r) && n.add(r), t.set(r, o);
  }
  for (const o of n) t.delete(o);
  return t;
}
function jC(e, t) {
  if (!cr(e) || !cr(t) || e.kind !== t.kind || !["linear", "radial"].includes(String(t.kind))) return structuredClone(t);
  const n = t.kind === "radial", o = {
    ...Lc(e, n ? ["kind", "center", "radius", "stops"] : ["kind", "angle", "stops"]),
    ...structuredClone(t)
  };
  if (Array.isArray(e.stops) && Array.isArray(t.stops)) {
    const r = xf(e.stops), s = xf(t.stops);
    o.stops = t.stops.map((a) => {
      if (!cr(a) || typeof a.offset != "number" || !s.has(a.offset)) return structuredClone(a);
      const c = r.get(a.offset);
      return { ...c ? Lc(c, ["offset", "color", "alpha"]) : {}, ...structuredClone(a) };
    });
  }
  if (n && cr(e.center)) {
    const r = Lc(e.center, ["x", "y"]);
    cr(t.center) ? o.center = { ...r, ...structuredClone(t.center) } : !Object.hasOwn(t, "center") && Object.keys(r).length && (o.center = { ...r, x: 0.5, y: 0.5 });
  }
  return o;
}
function pl(e) {
  return JSON.stringify(e.rows.map((t) => t.raw)) !== JSON.stringify(e.capture.runs);
}
function SC(e) {
  if (!pl(e)) return null;
  const t = e.rows.map((o) => structuredClone(o.raw)), n = { op: "update", id: e.capture.layer, runs: t };
  if (t.length && e.rows.every(Ma) && t.every(fl)) {
    const o = t.map((r) => r.text).join("");
    o !== e.capture.text && Object.assign(n, { text: o });
  }
  return n;
}
function kC(e) {
  Me();
  const [, t] = m.useState(0), n = m.useRef(null), o = Zi(e.capture), r = e.drafts.get(o), s = e.disabled || !!r?.pending || !!r?.reconcile, a = () => t((g) => g + 1), c = (g) => requestAnimationFrame(() => {
    (n.current ?? [...document.querySelectorAll("[data-runs-editor]")].find((x) => x.dataset.runsIdentity === o))?.querySelector(g)?.focus();
  }), l = (g) => {
    e.drafts.set(o, g), a();
  }, d = () => {
    l(Ig(e.capture)), c("#runs-add");
  }, f = (g, b, x) => {
    if (!r || s) return;
    const w = r.rows[g];
    Ma(w) && (w.raw = wC(w.raw, b, x), r.error = "", l(r));
  };
  async function p() {
    if (!r || s || !pl(r)) return;
    r.pending = !0, r.error = "", l(r);
    const g = await e.submit(r);
    r.pending = !1, g.status === "applied" ? e.drafts.delete(o) : (r.error = g.error, r.reconcile = g.status === "committed" || g.status === "unknown"), a(), c(g.status === "applied" ? "#runs-edit" : "#runs-error");
  }
  async function h() {
    if (!r || r.pending) return;
    r.pending = !0, l(r);
    const g = await e.reload();
    g ? (r.pending = !1, r.error = g, l(r), c("#runs-error")) : c("textarea[data-run-text], #runs-add");
  }
  function v(g, b, x, w, C) {
    const j = g[x], k = j != null, R = `run-${r.rows[b].key}-${x}`, $ = `${u("runs.row", { number: b + 1 })}: ${u(w)}`;
    return /* @__PURE__ */ i.jsxs(pe, { gap: 4, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ i.jsx(
        hr,
        {
          "aria-label": `${$}: ${u("runs.mode")}`,
          label: u(w),
          size: "xs",
          value: k ? "value" : "inherit",
          data: [{ value: "inherit", label: u("runs.inherit") }, { value: "value", label: u("runs.override") }],
          disabled: s,
          onChange: (z) => f(b, x, z === "inherit" ? void 0 : C)
        }
      ),
      x === "fontFamily" ? /* @__PURE__ */ i.jsx(tk, { host: e.fonts, label: $, value: String(k ? j : C), disabled: s || !k, onCommit: (z) => f(b, x, z) }) : x === "fontStyle" ? /* @__PURE__ */ i.jsx(
        hr,
        {
          id: R,
          "aria-label": $,
          size: "xs",
          value: String(k ? j : C),
          disabled: s || !k,
          data: [{ value: "normal", label: u("runs.normal") }, { value: "italic", label: u("runs.italic") }],
          onChange: (z) => f(b, x, z)
        }
      ) : /* @__PURE__ */ i.jsx(
        et,
        {
          id: R,
          "aria-label": $,
          size: "xs",
          type: "number",
          value: String(k ? j : C),
          disabled: s || !k,
          onChange: (z) => {
            const E = z.currentTarget.value;
            f(b, x, E === "" ? "" : Number(E));
          }
        }
      )
    ] }, x);
  }
  return /* @__PURE__ */ i.jsx("div", { ref: n, className: "runs-editor", "data-runs-editor": !0, "data-runs-identity": o, onKeyDown: (g) => g.stopPropagation(), children: /* @__PURE__ */ i.jsxs(pe, { gap: "xs", children: [
    /* @__PURE__ */ i.jsx(J, { fw: 600, children: u("runs.title") }),
    /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: u("runs.help") }),
    r ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
      r.capture.version !== e.capture.version && /* @__PURE__ */ i.jsx(J, { size: "xs", c: "orange", role: "status", children: u("runs.conflict") }),
      /* @__PURE__ */ i.jsx(bt, { "aria-label": u("runs.title"), style: { tableLayout: "fixed", width: "100%" }, children: /* @__PURE__ */ i.jsx(bt.Tbody, { children: r.rows.map((g, b) => /* @__PURE__ */ i.jsx(bt.Tr, { "data-run-row": g.key, children: /* @__PURE__ */ i.jsx(bt.Td, { style: { padding: "8px 0" }, children: /* @__PURE__ */ i.jsxs(pe, { gap: "xs", children: [
        /* @__PURE__ */ i.jsxs(je, { justify: "space-between", gap: 4, children: [
          /* @__PURE__ */ i.jsx(J, { size: "sm", fw: 600, children: u("runs.row", { number: b + 1 }) }),
          /* @__PURE__ */ i.jsxs(je, { gap: 4, wrap: "wrap", children: [
            [[-1, "runs.up"], [1, "runs.down"]].map(([x, w]) => /* @__PURE__ */ i.jsx(
              re,
              {
                size: "compact-xs",
                variant: "subtle",
                "aria-label": `${u(w)}: ${b + 1}`,
                "data-run-move": x,
                disabled: s || b + x < 0 || b + x >= r.rows.length,
                onClick: () => {
                  [r.rows[b], r.rows[b + x]] = [r.rows[b + x], r.rows[b]], l(r), c(`[data-run-row="${g.key}"] textarea`);
                },
                children: u(w)
              },
              x
            )),
            /* @__PURE__ */ i.jsx(
              re,
              {
                size: "compact-xs",
                variant: "subtle",
                color: "red",
                "aria-label": `${u("runs.delete")}: ${b + 1}`,
                "data-run-delete": !0,
                disabled: s,
                onClick: () => {
                  r.rows.splice(b, 1), l(r), c(r.rows.length ? `[data-run-row="${r.rows[Math.min(b, r.rows.length - 1)].key}"] textarea` : "#runs-add");
                },
                children: u("runs.delete")
              }
            )
          ] })
        ] }),
        Ma(g) ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
          /* @__PURE__ */ i.jsx(
            Fo,
            {
              "data-run-text": !0,
              "aria-label": `${u("runs.text")}: ${b + 1}`,
              label: u("runs.text"),
              value: g.raw.text,
              autosize: !0,
              minRows: 2,
              disabled: s,
              onChange: (x) => f(b, "text", x.currentTarget.value)
            }
          ),
          /* @__PURE__ */ i.jsxs(Dn, { cols: 2, spacing: "xs", children: [
            v(g.raw, b, "fontFamily", "editor.fontFamily", e.layer.fontFamily),
            v(g.raw, b, "fontSize", "properties.fontSize", e.layer.fontSize),
            v(g.raw, b, "fontWeight", "properties.weight", e.layer.fontWeight ?? 400),
            v(g.raw, b, "fontStyle", "properties.style", e.layer.fontStyle ?? "normal"),
            v(g.raw, b, "letterSpacing", "properties.letterSpacing", e.layer.letterSpacing ?? 0)
          ] }),
          /* @__PURE__ */ i.jsx(
            hr,
            {
              size: "xs",
              label: u("properties.colour"),
              "aria-label": `${u("runs.fillMode")}: ${b + 1}`,
              "data-run-fill-mode": !0,
              value: Object.hasOwn(g.raw, "color") ? g.raw.color === null ? "none" : "value" : "inherit",
              disabled: s,
              data: [{ value: "inherit", label: u("runs.inherit") }, { value: "none", label: u("runs.noFill") }, { value: "value", label: u("runs.override") }],
              onChange: (x) => f(b, "color", x === "inherit" ? void 0 : x === "none" ? null : e.layer.color ?? "#000000")
            }
          ),
          Object.hasOwn(g.raw, "color") && g.raw.color !== null && /* @__PURE__ */ i.jsx(
            Pg,
            {
              id: `run-${g.key}-paint`,
              label: `${u("properties.colour")}: ${b + 1}`,
              value: g.raw.color,
              disabled: s,
              onCommit: (x) => f(b, "color", jC(r.rows[b].raw.color, x))
            },
            `${g.key}-${typeof g.raw.color}`
          )
        ] }) : /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
          /* @__PURE__ */ i.jsx(J, { size: "xs", c: "orange", children: u("runs.unsupported") }),
          /* @__PURE__ */ i.jsx(Fo, { "aria-label": `${u("runs.raw")}: ${b + 1}`, value: JSON.stringify(g.raw, null, 2), readOnly: !0, autosize: !0, maxRows: 6 })
        ] })
      ] }) }) }, g.key)) }) }),
      /* @__PURE__ */ i.jsxs(je, { gap: "xs", children: [
        /* @__PURE__ */ i.jsx(re, { id: "runs-add", size: "xs", variant: "light", disabled: s, onClick: () => {
          const g = ul(r.rows.length === 0 && r.capture.runs.length === 0 ? r.capture.text : "");
          r.rows.push(g), l(r), c(`[data-run-row="${g.key}"] textarea`);
        }, children: u("runs.add") }),
        /* @__PURE__ */ i.jsx(re, { id: "runs-clear", size: "xs", variant: "light", disabled: s || !r.rows.length, onClick: () => {
          r.rows = [], l(r), c("#runs-add");
        }, children: u("runs.clear") }),
        r.rows.some((g) => !Ma(g)) && /* @__PURE__ */ i.jsx(re, { id: "runs-replace", size: "xs", variant: "light", disabled: s, onClick: () => {
          const g = ul(r.capture.text);
          r.rows = [g], l(r), c(`[data-run-row="${g.key}"] textarea`);
        }, children: u("runs.replace") })
      ] }),
      r.error && /* @__PURE__ */ i.jsx(J, { id: "runs-error", role: "alert", tabIndex: -1, size: "xs", c: "red", children: r.error }),
      (r.error || r.capture.version !== e.capture.version) && /* @__PURE__ */ i.jsx(re, { id: "runs-reload", size: "xs", variant: "light", disabled: r.pending, onClick: () => {
        h();
      }, children: u("runs.reload") }),
      /* @__PURE__ */ i.jsxs(je, { gap: "xs", children: [
        /* @__PURE__ */ i.jsx(re, { id: "runs-apply", size: "xs", disabled: s || !pl(r), loading: r.pending, onClick: () => {
          p();
        }, children: u("runs.apply") }),
        /* @__PURE__ */ i.jsx(re, { id: "runs-cancel", size: "xs", variant: "default", disabled: r.pending, onClick: () => {
          e.drafts.delete(o), a(), c("#runs-edit");
        }, children: u("runs.cancel") })
      ] })
    ] }) : /* @__PURE__ */ i.jsx(re, { id: "runs-edit", size: "xs", variant: "light", disabled: e.disabled, onClick: d, children: u("runs.edit") })
  ] }) });
}
let CC = 0;
function EC(e, t) {
  return He(`text-runs-${++CC}`, e, /* @__PURE__ */ i.jsx(kC, { ...t }));
}
function NC({ assets: e, value: t, disabled: n = !1, onChange: o, onUpload: r }) {
  Me();
  const [s, a] = m.useState(null), [c, l] = m.useState(t);
  m.useEffect(() => l(t), [t]);
  const d = e.filter((p) => p.mediaType.startsWith("image/")), f = [
    { value: "", label: u("canvas.backgroundImageNone") },
    ...d.map((p) => ({
      value: p.id,
      label: `${p.path.split("/").at(-1) ?? p.path} (${p.mediaType})`
    }))
  ];
  return /* @__PURE__ */ i.jsxs(pe, { gap: "xs", className: "canvas-image-input", children: [
    /* @__PURE__ */ i.jsx(
      vo,
      {
        id: "canvas-background-image",
        label: u("canvas.backgroundImage"),
        value: c?.asset ?? "",
        data: f,
        disabled: n,
        onChange: (p) => {
          const h = p.currentTarget.value, v = h ? { asset: h, fit: c?.fit ?? "fill" } : null;
          l(v), o(v);
        }
      }
    ),
    /* @__PURE__ */ i.jsx(
      vo,
      {
        id: "canvas-background-image-fit",
        label: u("canvas.backgroundImageFit"),
        value: c?.fit ?? "fill",
        disabled: n || !c,
        data: [
          { value: "fill", label: u("canvas.imageFitFill") },
          { value: "contain", label: u("canvas.imageFitContain") },
          { value: "cover", label: u("canvas.imageFitCover") }
        ],
        onChange: (p) => {
          if (!c) return;
          const h = { ...c, fit: p.currentTarget.value };
          l(h), o(h);
        }
      }
    ),
    /* @__PURE__ */ i.jsxs(je, { align: "end", gap: "xs", children: [
      /* @__PURE__ */ i.jsx(
        zi,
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
      c ? /* @__PURE__ */ i.jsx(
        re,
        {
          id: "canvas-background-image-clear",
          type: "button",
          variant: "light",
          color: "red",
          disabled: n,
          onClick: () => {
            l(null), o(null);
          },
          children: u("canvas.removeBackgroundImage")
        }
      ) : null
    ] })
  ] });
}
let PC = 0;
function TC(e, t) {
  return He(
    `canvas-image-${++PC}`,
    e,
    /* @__PURE__ */ i.jsx(NC, { ...t })
  );
}
const RC = [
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
function IC({ value: e, disabled: t, onChange: n }) {
  return Me(), /* @__PURE__ */ i.jsx(
    bo.Group,
    {
      id: "canvas-anchor-group",
      name: "canvas-anchor",
      value: e,
      onChange: (o) => n(o),
      children: /* @__PURE__ */ i.jsx(Dn, { cols: 3, className: "canvas-size-anchor-grid", children: RC.map((o) => /* @__PURE__ */ i.jsx(
        bo,
        {
          value: o.value,
          label: /* @__PURE__ */ i.jsx("span", { title: u(o.key), children: o.glyph }),
          "aria-label": u(o.key),
          disabled: t,
          className: "canvas-anchor"
        },
        o.value
      )) })
    }
  );
}
function MC(e, t, n, o) {
  let r = (c, l) => {
  };
  function s() {
    const [c, l] = m.useState(t), [d, f] = m.useState(n);
    return m.useEffect(() => (r = (p, h) => {
      l(p), f(h);
    }, () => {
      r = () => {
      };
    }), []), /* @__PURE__ */ i.jsx(IC, { value: c, disabled: d, onChange: o });
  }
  const a = He("canvas-anchor-picker", e, /* @__PURE__ */ i.jsx(s, {}));
  return { setState: (c, l) => r(c, l), destroy: a };
}
function AC(e, t, n, o) {
  const r = o.altKey ? 0.1 : o.shiftKey ? 10 : 1, s = e + Math.trunc(t / 3) * (n.step ?? 1) * r;
  return Math.max(n.min ?? -1 / 0, Math.min(n.max ?? 1 / 0, Number(s.toFixed(6))));
}
function LC(e, t, n, o, r) {
  const s = n.value, a = n.valueAsNumber;
  if (!Number.isFinite(a) || n.disabled || e.button !== 0 || !e.isPrimary) return () => {
  };
  e.preventDefault();
  const c = new AbortController(), l = { signal: c.signal }, d = (h) => {
    c.signal.aborted || (c.abort(), delete t.dataset.scrubbing, t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), !h || !n.isConnected || n.disabled || n.valueAsNumber === a ? n.value = s : r(n.value));
  }, f = () => d(!1), p = (h) => {
    if (h.pointerId !== e.pointerId) return;
    const v = h.clientX - e.clientX;
    n.value = Math.abs(v) < 3 ? s : String(AC(a, v, o, h));
  };
  return t.dataset.scrubbing = "", t.setPointerCapture(e.pointerId), t.addEventListener("pointermove", p, l), t.addEventListener("pointerup", (h) => {
    h.pointerId === e.pointerId && (p(h), d(!0));
  }, l), t.addEventListener("lostpointercapture", f, l), t.addEventListener("pointercancel", f, l), window.addEventListener("blur", f, l), window.addEventListener("keydown", (h) => {
    h.key === "Escape" && (h.preventDefault(), h.stopImmediatePropagation(), f());
  }, { ...l, capture: !0 }), f;
}
const mr = (e) => typeof e == "function" ? e() : e;
function $C(e) {
  Me();
  const t = mr(e.label), n = e.title === void 0 ? void 0 : mr(e.title), o = m.useRef(e.value), r = m.useRef(null), s = m.useRef(null);
  m.useEffect(() => () => s.current?.(), []);
  const a = (l) => {
    l !== o.current && (o.current = l, e.onCommit(l));
  };
  if (e.options)
    return /* @__PURE__ */ i.jsx(
      vo,
      {
        ref: (l) => {
          l && e.onMount?.(l);
        },
        id: e.id,
        label: t,
        "aria-label": t,
        title: n,
        size: e.size,
        defaultValue: e.value,
        disabled: e.disabled,
        data: e.options.map((l) => ({ value: l.value, label: mr(l.label) })),
        classNames: e.className ? { input: e.className } : void 0,
        onChange: (l) => a(l.currentTarget.value)
      }
    );
  if (e.type === "textarea")
    return /* @__PURE__ */ i.jsx(
      Fo,
      {
        ref: (l) => {
          l && e.onMount?.(l);
        },
        id: e.id,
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
        onChange: (l) => {
          l.nativeEvent.type === "change" && a(l.currentTarget.value);
        },
        onBlur: (l) => a(l.currentTarget.value),
        onKeyDown: (l) => {
          l.key !== "Enter" || !(l.ctrlKey || l.metaKey) || (l.preventDefault(), a(l.currentTarget.value));
        }
      }
    );
  const c = e.scrub && !e.disabled ? /* @__PURE__ */ i.jsx(
    "span",
    {
      className: "scrub-label",
      "data-scrub": e.id,
      title: u("properties.scrub"),
      onPointerDown: (l) => {
        !r.current || !e.scrub || (s.current?.(), s.current = LC(l.nativeEvent, l.currentTarget, r.current, e.scrub, a));
      },
      children: t
    }
  ) : t;
  return /* @__PURE__ */ i.jsx(
    et,
    {
      ref: (l) => {
        r.current = l, l && e.onMount?.(l);
      },
      id: e.id,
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
      onChange: (l) => {
        l.nativeEvent.type === "change" && a(l.currentTarget.value);
      },
      onBlur: (l) => a(l.currentTarget.value),
      onKeyDown: (l) => {
        l.key === "Enter" && (l.preventDefault(), a(l.currentTarget.value));
      }
    }
  );
}
function DC(e) {
  Me();
  const t = mr(e.label), n = e.title === void 0 ? void 0 : mr(e.title), o = /* @__PURE__ */ i.jsx(
    re,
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
      leftSection: e.icon ? /* @__PURE__ */ i.jsx("i", { className: `ph ${e.icon}`, "aria-hidden": "true" }) : void 0,
      onClick: e.onClick,
      children: /* @__PURE__ */ i.jsx("span", { className: e.iconOnly ? "sr-only" : "toolbar-label", children: t })
    }
  );
  return e.tooltip ? /* @__PURE__ */ i.jsx(Ko, { label: t, openDelay: 350, position: "bottom", withArrow: !0, children: o }) : o;
}
let Td = 0;
function zC(e) {
  Me();
  const [t, n] = m.useState(e.checked);
  return m.useEffect(() => {
    n(e.checked);
  }, [e.checked]), /* @__PURE__ */ i.jsx(
    mn,
    {
      id: e.id,
      label: mr(e.label),
      checked: t,
      disabled: e.disabled,
      classNames: e.className ? { input: e.className } : void 0,
      onChange: (o) => {
        n(o.currentTarget.checked), e.onChange(o.currentTarget.checked);
      }
    }
  );
}
function us(e, t) {
  return He(`inspector-checkbox-${++Td}`, e, /* @__PURE__ */ i.jsx(zC, { ...t }));
}
function Nt(e, t) {
  return He(`inspector-field-${++Td}`, e, /* @__PURE__ */ i.jsx($C, { ...t }));
}
function lt(e, t) {
  return He(`inspector-button-${++Td}`, e, /* @__PURE__ */ i.jsx(DC, { ...t }));
}
const wf = {
  brightness: "brightness(1.45)",
  contrast: "contrast(2)",
  saturation: "saturate(0.1)",
  blur: "blur(2px)",
  dropShadow: "drop-shadow(3px 4px 2px #172033aa)",
  hueRotate: "hue-rotate(135deg)",
  invert: "invert(1)",
  grain: "none"
};
function jf({ blend: e = "normal", effect: t }) {
  return /* @__PURE__ */ i.jsxs("div", { "aria-hidden": "true", style: {
    width: "100%",
    height: 38,
    position: "relative",
    isolation: "isolate",
    borderRadius: 4,
    background: "linear-gradient(115deg,#273760 0%,#488bc5 52%,#c9e6d7 100%)",
    filter: t && t !== "dropShadow" ? wf[t] : void 0
  }, children: [
    /* @__PURE__ */ i.jsx("div", { style: {
      position: "absolute",
      inset: "10% 18%",
      borderRadius: "100% 20% 85% 20%",
      background: "linear-gradient(135deg,#ffd25c,#dc3952)",
      mixBlendMode: e,
      filter: t === "dropShadow" ? wf.dropShadow : void 0
    } }),
    t === "grain" && /* @__PURE__ */ i.jsx("div", { style: {
      position: "absolute",
      inset: 0,
      background: "radial-gradient(#fff9 15%, transparent 36%) 0 0/3px 3px, radial-gradient(#0008 12%, transparent 35%) 0 0/5px 5px"
    } })
  ] });
}
function OC(e) {
  Me();
  const [t, n] = m.useState(!1), o = u(e.kind === "blend" ? "blend.preview" : "effects.preview");
  return /* @__PURE__ */ i.jsxs(
    Bt,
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
        /* @__PURE__ */ i.jsx(Bt.Target, { children: /* @__PURE__ */ i.jsx(
          re,
          {
            type: "button",
            size: "compact-xs",
            variant: "subtle",
            disabled: e.disabled,
            "data-picker": e.kind,
            leftSection: /* @__PURE__ */ i.jsx("i", { className: "ph ph-squares-four", "aria-hidden": "true" }),
            onClick: () => n(!t),
            children: o
          }
        ) }),
        /* @__PURE__ */ i.jsx(Bt.Dropdown, { "aria-label": o, children: /* @__PURE__ */ i.jsxs(kn.Autosize, { mah: "min(25rem, 65dvh)", children: [
          e.kind === "effects" && /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", mb: "xs", children: u("effects.sampleHint") }),
          /* @__PURE__ */ i.jsx(Dn, { cols: 3, spacing: 4, children: (e.kind === "blend" ? fp : ds).map((r) => {
            const s = e.kind === "blend" ? u(`blend.${r}`) : u(`effects.${r}`);
            return /* @__PURE__ */ i.jsx(
              Yt,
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
                children: /* @__PURE__ */ i.jsxs(pe, { gap: 4, children: [
                  e.kind === "blend" ? /* @__PURE__ */ i.jsx(jf, { blend: r }) : /* @__PURE__ */ i.jsx(jf, { effect: r }),
                  /* @__PURE__ */ i.jsx(J, { component: "span", size: "xs", style: { overflowWrap: "anywhere" }, children: s })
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
let FC = 0;
function Mg(e, t) {
  const n = document.createElement("div");
  return e.append(n), He(`appearance-${++FC}`, n, /* @__PURE__ */ i.jsx(OC, { ...t }));
}
function _C({ state: e, onClose: t }) {
  return Me(), m.useEffect(() => {
    e.open && document.querySelector("#context-menu button[role=menuitem]:not(:disabled)")?.focus();
  }, [e.open, e.items]), /* @__PURE__ */ i.jsx(
    Yt,
    {
      id: "context-menu",
      className: "context-menu",
      role: "menu",
      tabIndex: -1,
      hidden: !e.open,
      shadow: "md",
      p: "xs",
      style: { position: "fixed", left: e.x, top: e.y, zIndex: 500 },
      onKeyDown: (n) => {
        const o = [...n.currentTarget.querySelectorAll('button[role="menuitem"]:not(:disabled)')];
        if (!o.length) return;
        const r = o.indexOf(document.activeElement);
        let s = r;
        if (n.key === "ArrowDown") s = (r + 1 + o.length) % o.length;
        else if (n.key === "ArrowUp") s = (r - 1 + o.length) % o.length;
        else if (n.key === "Home") s = 0;
        else if (n.key === "End") s = o.length - 1;
        else if (n.key === "Escape") {
          n.preventDefault(), n.stopPropagation(), t();
          return;
        } else return;
        n.preventDefault(), o[s]?.focus();
      },
      children: /* @__PURE__ */ i.jsx(pe, { gap: 4, children: e.items.map((n, o) => n.kind === "separator" ? /* @__PURE__ */ i.jsx(Di, { role: "separator" }, `separator-${o}`) : /* @__PURE__ */ i.jsx(
        re,
        {
          type: "button",
          role: "menuitem",
          className: "context-menu-item",
          variant: "subtle",
          disabled: n.disabled,
          leftSection: /* @__PURE__ */ i.jsx("i", { className: `ph ${n.icon}`, "aria-hidden": "true" }),
          onClick: () => {
            t(), n.run();
          },
          children: u(n.key)
        },
        `${n.key}-${o}`
      )) })
    }
  );
}
function BC(e) {
  const t = { open: !1, items: [], x: 8, y: 8 };
  let n = t, o = (a) => {
  };
  function r() {
    const [a, c] = m.useState(t);
    return m.useEffect(() => (o = (l) => {
      n = l, c(l);
    }, () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ i.jsx(_C, { state: a, onClose: () => o({ ...n, open: !1 }) });
  }
  const s = He("context-menu", e, /* @__PURE__ */ i.jsx(r, {}));
  return {
    open(a, c, l) {
      const d = { open: !0, items: a, x: Math.min(window.innerWidth - 240, Math.max(8, c)), y: Math.min(window.innerHeight - 400, Math.max(8, l)) };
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
const so = 200, Ag = "assemblash-home-v1";
function VC() {
  try {
    const e = JSON.parse(localStorage.getItem(Ag) ?? "null");
    return { sort: e?.sort === "name" ? "name" : "modified", templatesOnly: e?.templatesOnly === !0 };
  } catch {
    return { sort: "modified", templatesOnly: !1 };
  }
}
function Rd(e) {
  return JSON.stringify([e.projects, e.unreadable]);
}
class HC {
  state = {
    visible: !1,
    ...VC(),
    query: "",
    limit: so,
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
    const n = t?.projects.some((o) => qc(o) === null);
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
    if (this.scrollTop = 0, this.update({ ...t, limit: so }), t.sort !== void 0 || t.templatesOnly !== void 0) {
      const { sort: n, templatesOnly: o } = this.state;
      try {
        localStorage.setItem(Ag, JSON.stringify({ sort: n, templatesOnly: o }));
      } catch {
      }
    }
    this.refresh();
  }
  showMore() {
    this.update({ limit: this.state.limit + so }), this.refresh();
  }
  /** Reuse the unfiltered workspace list for the default view. It has one
   * extra row so Show more does not require a separate count request. */
  async refresh(t, n = !1) {
    if (!this.state.visible || n && this.request) return;
    this.request?.abort();
    const o = new AbortController();
    this.request = o, n || this.update({ loading: !0, error: null });
    const { query: r, sort: s, templatesOnly: a, limit: c } = this.state, l = t && !r.trim() && s === "modified" && !a && (c === so || t.projects.length < so + 1);
    try {
      const d = l ? t : await yi(r.trim(), c + 1, {
        sort: s,
        templatesOnly: a,
        signal: o.signal
      });
      if (o.signal.aborted) return;
      const f = Rd(d), p = d.projects.length > c;
      if (f === this.key && p === this.state.more && this.state.list?.projects.length === Math.min(c, d.projects.length)) {
        (this.state.loading || this.state.error) && this.update({ loading: !1, error: null });
        return;
      }
      this.key = f;
      const h = d.projects.length > 0 ? d.projects.some((v) => qc(v) === null) : this.state.legacy;
      this.update({
        list: { projects: d.projects.slice(0, c), unreadable: d.unreadable },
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
class Lg {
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
        const o = Ha(t.source, n.signal).then((r) => {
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
const nt = (e) => /* @__PURE__ */ i.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" });
function qC(e) {
  return e ? e.consent === null ? u("home.ask") : e.consent === "off" ? u("home.off") : e.latest ? e.newer ? u("home.newer", { version: e.latest }) : u("home.current") : u("home.unchecked") : u("home.unavailable");
}
function UC({ host: e, first: t }) {
  Me();
  const { agents: n, update: o, fontCount: r, defaultPack: s } = Vb(), a = (c) => c === null ? u("home.unavailable") : ge(c);
  return /* @__PURE__ */ i.jsxs("aside", { className: "home-workspace", "aria-labelledby": "home-workspace-title", children: [
    /* @__PURE__ */ i.jsx("h2", { id: "home-workspace-title", children: u("home.workspace") }),
    /* @__PURE__ */ i.jsxs("dl", { children: [
      /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsxs("dt", { children: [
          nt("robot"),
          u("home.agents")
        ] }),
        /* @__PURE__ */ i.jsx("dd", { id: "home-agents", children: a(n) })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsxs("dt", { children: [
          nt("text-aa"),
          u("home.families")
        ] }),
        /* @__PURE__ */ i.jsx("dd", { id: "home-fonts", children: a(r) })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsxs("dt", { children: [
          nt("arrows-clockwise"),
          u("home.updates")
        ] }),
        /* @__PURE__ */ i.jsx("dd", { id: "home-updates", children: qC(o) })
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "home-connect", children: [
      t && /* @__PURE__ */ i.jsx("p", { children: u("home.mcpHelp") }),
      /* @__PURE__ */ i.jsx(re, { id: "home-copy", type: "button", variant: "default", leftSection: nt("copy"), onClick: e.copyConfig, children: u("home.copy") }),
      /* @__PURE__ */ i.jsx(re, { id: "home-connect", type: "button", variant: "subtle", color: "gray", onClick: e.agents, children: u("home.connect") })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "home-font-actions", children: [
      r === 0 && s && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
        /* @__PURE__ */ i.jsx("p", { children: u("fonts.noneInstalled") }),
        /* @__PURE__ */ i.jsx(
          re,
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
        /* @__PURE__ */ i.jsx("small", { className: s.error ? "home-error" : "", children: s.description })
      ] }),
      /* @__PURE__ */ i.jsx(re, { id: "home-manage-fonts", type: "button", color: "gray", variant: "subtle", onClick: e.fonts, children: u("home.manageFonts") })
    ] })
  ] });
}
function WC({ host: e }) {
  return /* @__PURE__ */ i.jsxs("section", { className: "home-start", "aria-labelledby": "home-start-title", children: [
    /* @__PURE__ */ i.jsx("h2", { id: "home-start-title", children: u("home.quickStart") }),
    /* @__PURE__ */ i.jsx("div", { className: "home-presets", children: dk.map(({ id: t, preset: n, label: o }) => /* @__PURE__ */ i.jsxs(
      wn,
      {
        type: "button",
        className: "home-preset",
        "data-preset": t,
        onClick: () => e.create(n),
        children: [
          /* @__PURE__ */ i.jsx("span", { className: "home-format", "aria-hidden": "true", children: n ? /* @__PURE__ */ i.jsx("span", { style: { aspectRatio: `${n.width} / ${n.height}` } }) : nt("sliders-horizontal") }),
          /* @__PURE__ */ i.jsxs("span", { children: [
            /* @__PURE__ */ i.jsx("strong", { children: u(o) }),
            /* @__PURE__ */ i.jsx("small", { children: n ? `${n.width} × ${n.height} px` : u("home.dimensions") })
          ] })
        ]
      },
      t
    )) })
  ] });
}
const KC = m.memo(function({ project: t, host: n, thumbnails: o, date: r, disambiguate: s }) {
  Me();
  const { id: a, width: c, height: l, layers: d, modifiedMs: f, version: p, documentId: h } = t, v = t.name || a, g = f == null ? null : new Date(f), b = s && v !== a ? `${v} (${a})` : v, x = m.useRef(null), [w, C] = m.useState(!1), [j, k] = m.useState(!1);
  m.useEffect(() => {
    w && k(!0);
  }, [w]);
  const [R, $] = m.useState(!1), z = u("home.actions", { name: b }), E = qc(t);
  m.useLayoutEffect(() => {
    if (x.current && E) return o.watch(x.current, a, E);
  }, [o, E, a, h, p, f, c, l]);
  const A = () => n.duplicate(a, t.name ?? null), P = () => n.export(a), _ = () => n.open(a), O = () => n.remove(a, t.name ?? null), B = /* @__PURE__ */ i.jsx(
    fn,
    {
      type: "button",
      className: "home-menu",
      variant: "default",
      size: 30,
      title: z,
      "aria-label": z,
      "aria-haspopup": "menu",
      autoFocus: w,
      "aria-expanded": w ? void 0 : !1,
      onClick: w ? void 0 : () => C(!0),
      onKeyDown: (D) => {
        D.key === "ArrowDown" && !j && (D.preventDefault(), D.currentTarget.click());
      },
      children: nt("dots-three")
    }
  );
  return /* @__PURE__ */ i.jsxs(
    "article",
    {
      className: "home-card",
      "data-home-project": a,
      onPointerEnter: (D) => $(D.pointerType === "mouse"),
      onPointerLeave: () => $(!1),
      children: [
        /* @__PURE__ */ i.jsxs(wn, { type: "button", className: "home-open", title: b, "aria-label": u("home.open", { name: b }), onClick: _, children: [
          /* @__PURE__ */ i.jsxs("span", { className: "home-preview", children: [
            nt("image-square"),
            /* @__PURE__ */ i.jsx("img", { ref: x, alt: "", decoding: "async" })
          ] }),
          /* @__PURE__ */ i.jsxs("span", { className: "home-caption", children: [
            /* @__PURE__ */ i.jsx("strong", { children: b }),
            /* @__PURE__ */ i.jsxs("span", { className: "home-meta", children: [
              c !== void 0 && l !== void 0 && /* @__PURE__ */ i.jsxs("span", { children: [
                ge(c),
                " × ",
                ge(l),
                " px"
              ] }),
              /* @__PURE__ */ i.jsx("span", { children: Ke("projects.layerCount", d) })
            ] }),
            g && Number.isFinite(g.valueOf()) && /* @__PURE__ */ i.jsx("time", { dateTime: g.toISOString(), children: r.format(g) })
          ] })
        ] }),
        R && /* @__PURE__ */ i.jsx("div", { className: "home-quick", children: /* @__PURE__ */ i.jsx(fn.Group, { "aria-label": z, children: [
          ["open", "folder-open", u("projects.openLabel"), _],
          ["duplicate", "copy", u("home.duplicate"), A],
          ["export", "export", u("export.openButton"), P],
          ["delete", "trash", u("common.delete"), O]
        ].map(([D, V, I, N]) => /* @__PURE__ */ i.jsx(
          fn,
          {
            "data-home-quick": D,
            type: "button",
            tabIndex: -1,
            title: I,
            "aria-label": I,
            variant: "default",
            size: 32,
            onClick: N,
            children: nt(V)
          },
          D
        )) }) }),
        t.isTemplate && /* @__PURE__ */ i.jsx(
          re,
          {
            className: "home-use-template",
            type: "button",
            size: "compact-xs",
            variant: "default",
            onClick: A,
            leftSection: nt("copy"),
            children: u("home.useTemplate")
          }
        ),
        /* @__PURE__ */ i.jsx("div", { className: "home-actions", children: w ? /* @__PURE__ */ i.jsxs(Pn, { position: "bottom-end", shadow: "md", opened: j, onChange: k, withinPortal: !0, returnFocus: !0, children: [
          /* @__PURE__ */ i.jsx(Pn.Target, { children: B }),
          /* @__PURE__ */ i.jsxs(Pn.Dropdown, { children: [
            /* @__PURE__ */ i.jsx(Pn.Item, { "data-home-action": "open", leftSection: nt("folder-open"), onClick: _, children: u("projects.openLabel") }),
            /* @__PURE__ */ i.jsx(Pn.Item, { "data-home-action": "duplicate", leftSection: nt("copy"), onClick: A, children: u("home.duplicate") }),
            /* @__PURE__ */ i.jsx(Pn.Item, { "data-home-action": "rename", leftSection: nt("pencil-simple"), onClick: () => n.rename(a, t.name ?? null), children: u("projects.rename") }),
            /* @__PURE__ */ i.jsx(Pn.Item, { "data-home-action": "export", leftSection: nt("export"), onClick: P, children: u("export.openButton") }),
            /* @__PURE__ */ i.jsx(Pn.Divider, {}),
            /* @__PURE__ */ i.jsx(Pn.Item, { "data-home-action": "delete", leftSection: nt("trash"), color: "red", onClick: O, children: u("common.delete") })
          ] })
        ] }) : B })
      ]
    }
  );
});
function GC({ model: e, host: t, thumbnails: n, root: o }) {
  Me();
  const r = m.useSyncExternalStore(e.subscribe, e.snapshot), { visible: s, query: a, sort: c, templatesOnly: l, list: d, more: f, loading: p, error: h, legacy: v } = r, g = m.useRef(!0), b = Hr(), x = m.useMemo(() => new Intl.DateTimeFormat(
    b === "pseudo" ? "en" : b,
    { dateStyle: "medium", timeStyle: "short" }
  ), [b]), w = m.useMemo(() => {
    const R = /* @__PURE__ */ new Set(), $ = /* @__PURE__ */ new Set();
    for (const z of d?.projects ?? []) {
      const E = z.name || z.id;
      R.has(E) && $.add(E), R.add(E);
    }
    return $;
  }, [d]);
  if (m.useLayoutEffect(() => {
    if (!s) return;
    g.current || (o.scrollTop = e.scrollTop), g.current = !1;
    const R = () => {
      e.scrollTop = o.scrollTop;
    };
    return o.addEventListener("scroll", R), () => o.removeEventListener("scroll", R);
  }, [s, e, o, a, c, l]), !s) return null;
  const C = d !== null && !d.projects.length && !d.unreadable.length && !h && !p, j = C && !a.trim() && !l, k = !!a.trim() || l;
  return /* @__PURE__ */ i.jsxs("div", { className: "home-content", "data-first-use": j || void 0, children: [
    /* @__PURE__ */ i.jsxs("header", { className: "home-heading", children: [
      /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsx("h1", { children: j ? u("home.welcome") : u("home.title") }),
        j && /* @__PURE__ */ i.jsx("p", { children: u("home.welcomeHelp") })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "home-heading-actions", children: [
        /* @__PURE__ */ i.jsx(iC, {}),
        /* @__PURE__ */ i.jsx(
          re,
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
    /* @__PURE__ */ i.jsx(WC, { host: t }),
    /* @__PURE__ */ i.jsxs("div", { className: "home-columns", children: [
      /* @__PURE__ */ i.jsxs("section", { className: "home-gallery", "aria-labelledby": "home-projects-title", "aria-busy": p, children: [
        /* @__PURE__ */ i.jsxs("div", { className: "home-toolbar", children: [
          /* @__PURE__ */ i.jsx("h2", { id: "home-projects-title", children: u("home.projects") }),
          /* @__PURE__ */ i.jsx(
            et,
            {
              id: "home-search",
              type: "search",
              autoComplete: "off",
              leftSection: nt("magnifying-glass"),
              placeholder: u("home.search"),
              "aria-label": u("home.search"),
              value: a,
              onChange: (R) => e.setQuery({ query: R.currentTarget.value })
            }
          ),
          !v && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsx(
              re,
              {
                id: "home-templates",
                type: "button",
                variant: l ? "light" : "default",
                "aria-pressed": l,
                leftSection: nt(l ? "check" : "squares-four"),
                onClick: () => e.setQuery({ templatesOnly: !l }),
                children: u("home.filter")
              }
            ),
            /* @__PURE__ */ i.jsx(
              vo,
              {
                id: "home-sort",
                "aria-label": u("home.sort"),
                value: c,
                data: [{ value: "modified", label: u("home.modified") }, { value: "name", label: u("home.name") }],
                onChange: (R) => e.setQuery({ sort: R.currentTarget.value === "name" ? "name" : "modified" })
              }
            )
          ] })
        ] }),
        p && /* @__PURE__ */ i.jsx("p", { className: "home-loading", role: "status", children: u("home.loading") }),
        h && /* @__PURE__ */ i.jsxs("div", { role: "alert", className: "home-message home-error", children: [
          /* @__PURE__ */ i.jsx("p", { children: u("home.failed", { reason: h }) }),
          /* @__PURE__ */ i.jsx(re, { type: "button", variant: "default", onClick: () => {
            e.refresh();
          }, children: u("home.retry") })
        ] }),
        C && /* @__PURE__ */ i.jsxs("div", { className: "home-message", children: [
          nt(k ? "magnifying-glass" : "folder-open"),
          /* @__PURE__ */ i.jsx("p", { children: k ? u("home.noResults") : u("home.empty") }),
          k && /* @__PURE__ */ i.jsx(
            re,
            {
              id: "home-clear",
              type: "button",
              variant: "default",
              onClick: () => e.setQuery({ query: "", templatesOnly: !1 }),
              children: u("home.clear")
            }
          )
        ] }),
        /* @__PURE__ */ i.jsxs("div", { className: "home-grid", children: [
          d?.unreadable.map(({ id: R, reason: $ }) => /* @__PURE__ */ i.jsxs("article", { className: "home-card home-unreadable", "data-home-unreadable": R, "aria-disabled": "true", children: [
            nt("warning-circle"),
            /* @__PURE__ */ i.jsx("strong", { children: R }),
            /* @__PURE__ */ i.jsx("span", { children: u("projects.unreadable") }),
            /* @__PURE__ */ i.jsx("small", { children: $ })
          ] }, R)),
          d?.projects.map((R) => /* @__PURE__ */ i.jsx(
            KC,
            {
              project: R,
              disambiguate: w.has(R.name || R.id),
              host: t,
              thumbnails: n,
              date: x
            },
            R.id
          ))
        ] }),
        f && /* @__PURE__ */ i.jsx(
          re,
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
      /* @__PURE__ */ i.jsx(UC, { host: t, first: j })
    ] })
  ] });
}
function YC(e) {
  He("studio-home", e.root, /* @__PURE__ */ i.jsx(GC, { ...e }));
}
function Sf(e, t, n) {
  let o = -1, r = -1;
  for (const s of e) {
    if (s.y >= n) break;
    s.y + s.height <= t || (o < 0 && (o = s.index), r = s.index);
  }
  return o < 0 ? null : { first: o, last: r };
}
function XC(e, t) {
  if (!e.length) return null;
  const n = t.y, o = t.y + t.height, r = Sf(e, n, o), s = (p) => {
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
  const c = e.length - 1, l = e.findIndex((p) => p.y >= o), d = r ? { first: Math.max(0, r.first - 1), last: Math.min(c, r.last + 1) } : l < 0 ? { first: c, last: c } : { first: Math.max(0, l - 1), last: l }, f = Sf(e, n - t.height, o + t.height) ?? d;
  return {
    visible: a,
    near: d,
    mounted: { first: Math.min(d.first, f.first), last: Math.max(d.last, f.last) }
  };
}
function $g(e, t, n) {
  const o = Math.max(t.x, n.x), r = Math.max(t.y, n.y), s = Math.min(t.x + t.width, n.x + n.width), a = Math.min(t.y + t.height, n.y + n.height);
  if (s <= o || a <= r) return null;
  const c = e.width / t.width, l = e.height / t.height;
  return {
    x: (o - t.x) * c,
    y: (r - t.y) * l,
    width: (s - o) * c,
    height: (a - r) * l
  };
}
function JC(e) {
  const { view: t, window: n, density: o } = e, r = e.zoom * o, s = t.y + t.height / 2, a = ({ slot: f }) => Math.max(0, f.y - s, s - f.y - f.height), c = (f, p) => p !== null && f.index >= p.first && f.index <= p.last, l = [...e.pages].sort((f, p) => a(f) - a(p) || f.slot.index - p.slot.index), d = [[], [], [], []];
  for (const f of l) {
    const { slot: p, shown: h } = f, v = c(p, n.visible);
    if (!v && !c(p, n.near)) continue;
    const g = Zm(f, r), b = { pageId: f.pageId, scale: g, region: null, idle: !v && !e.moving }, x = h.current && h.scale !== null;
    if (e.moving) {
      h.scale === null && d[v ? 0 : 3].push(b);
      continue;
    }
    if (!v) {
      (!x || h.scale !== g) && d[3].push(b);
      continue;
    }
    if (x || d[0].push(b), e.regions && Qm(g, r)) {
      const w = $g(f, p, t), C = w && tg(f, w, r, Math.round(e.margin * o));
      w && C && !h.sharp(C, w) && d[1].push({ pageId: f.pageId, scale: C.scale, region: C, idle: !1 });
    }
    x && h.scale !== g && d[h.scale < g ? 1 : 2].push(b);
  }
  return d.flat();
}
const ZC = 2;
class QC {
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
      if (t.idle ? this.running.size > 0 || !this.quiet() : this.running.size >= ZC) break;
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
const js = [500, 1e3, 2e3, 4e3, 8e3], e1 = 100;
class t1 {
  failures = /* @__PURE__ */ new Map();
  /** Records a failed request. Returns the time of the next try, or null for none. */
  failed(t, n, o, r) {
    const s = (this.failures.get(t)?.count ?? 0) + 1;
    this.failures.delete(t), this.failures.set(t, { page: n, count: s, at: o + (js[s - 1] ?? 0), final: r });
    for (const a of this.failures.keys()) {
      if (this.failures.size <= e1) break;
      this.failures.delete(a);
    }
    return this.next(t);
  }
  /** When a request can be sent: 0 for one that has not failed, null for never. */
  next(t) {
    const n = this.failures.get(t);
    return n ? n.final || n.count > js.length ? null : n.at : 0;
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
const n1 = 64 * 1024 * 1024;
class o1 {
  entries = /* @__PURE__ */ new Map();
  pages = /* @__PURE__ */ new Map();
  limit;
  createUrl;
  revokeUrl;
  total = 0;
  names = 0;
  constructor(t = {}) {
    this.limit = t.limit ?? n1, this.createUrl = t.createUrl ?? ((n) => URL.createObjectURL(n)), this.revokeUrl = t.revokeUrl ?? ((n) => URL.revokeObjectURL(n));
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
    const c = o ?? this.newName();
    return this.pages.set(t, { version: n, named: o !== void 0, current: c, known: [c] }), this.drop((l) => l.page === t && l.content !== c), c;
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
    const c = { page: t, content: n, scale: o, url: this.createUrl(r), bytes: r.size, image: null };
    this.entries.set(s, c), this.total += c.bytes;
    for (const [l, d] of this.entries) {
      if (this.total <= this.limit || d === c) break;
      this.remove(l, d);
    }
    return c.url;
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
const r1 = 132, s1 = 96;
function ga(e, t, n, o) {
  const r = document.createElement("button");
  r.type = "button", r.className = `page-stack-button ${e}`;
  const s = document.createElement("i");
  return s.className = `ph ${t}`, s.setAttribute("aria-hidden", "true"), r.append(s), o && r.append(o), r.addEventListener("click", (a) => {
    a.stopPropagation(), n();
  }), r;
}
function ts(e, t) {
  e.title !== t && (e.title = t, e.setAttribute("aria-label", t));
}
function va(e, t, n, o, r) {
  e.style.left = `${t}px`, e.style.top = `${n}px`, o !== void 0 && (e.style.width = `${o}px`), r !== void 0 && (e.style.height = `${r}px`);
}
class ln {
  constructor(t, n) {
    this.root = t, this.host = n, this.queue = new QC({
      quiet: () => !n.loading() && this.viewNow?.moving === !1,
      onIdle: () => this.drawState()
    }), this.add = ga("page-add-below", "ph-plus", () => n.addAt(this.layoutNow?.stack.slots.length ?? 0), " ");
  }
  root;
  host;
  store = new o1();
  queue;
  mounted = /* @__PURE__ */ new Map();
  add;
  layoutNow = null;
  viewNow = null;
  retries = new t1();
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
      for (const c of [...this.mounted.values()]) this.unmount(c);
      this.clearRetries(), t && this.store.doubt((c) => c.startsWith(`${t.project}
`));
    }
    if (!t) {
      this.viewNow = null, this.queue.want([], { keep: !0 }), this.root.replaceChildren();
      return;
    }
    this.note(t.project, t.pages, t.active, t.listed);
    const o = new Map(t.stack.slots.map((c) => [c.pageId, c]));
    for (const c of [...this.mounted.values()]) {
      const l = o.get(c.pageId);
      !l || c.ghost === null != (c.pageId === t.active) || c.name === null != (t.stack.slots.length === 1) || c.insert === null != (l.index === t.stack.slots.length - 1) ? this.unmount(c) : this.position(c, l);
    }
    ts(this.add, this.host.text("addTitle", 0));
    const r = this.host.text("add", 0);
    this.add.lastChild.textContent !== r && (this.add.lastChild.textContent = r);
    const s = t.stack.slots[t.stack.slots.length - 1], a = Math.max(140, s?.width ?? t.width);
    va(this.add, (t.width - a) / 2, t.stack.addY, a);
  }
  /**
   * States the pages that a project has now. With `listed` they are its page
   * list: each other page of the project is gone and gives its pictures back.
   */
  note(t, n, o, r) {
    const s = /* @__PURE__ */ new Set();
    for (const c of n) {
      const l = ln.key(t, c.pageId);
      if (s.add(l), c.pageId === o && c.revision === void 0) continue;
      const d = this.store.content(l);
      this.store.note(l, c) !== d && this.retries.forget((f) => f === l);
    }
    if (!r) return;
    const a = (c) => c.startsWith(`${t}
`) && !s.has(c);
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
    const r = XC(o, t.rect);
    if (!r) return;
    const s = document.activeElement, a = /* @__PURE__ */ new Set();
    for (const l of o) {
      const d = this.mounted.get(l.pageId);
      (l.index >= r.mounted.first && l.index <= r.mounted.last || d && s !== null && this.nodes(d).some((p) => p.contains(s))) && a.add(l.pageId);
    }
    let c = this.add.parentElement !== this.root;
    for (const l of [...this.mounted.values()])
      a.has(l.pageId) || this.unmount(l);
    for (const l of o)
      !a.has(l.pageId) || this.mounted.has(l.pageId) || (this.mount(l, n), c = !0);
    for (const l of this.mounted.values()) {
      const d = r.visible !== null && l.slot.index >= r.visible.first && l.slot.index <= r.visible.last;
      d && !l.inView && this.retries.seen(ln.key(n.project, l.pageId)), l.inView = d;
    }
    (c || [...this.mounted.values()].some((l) => this.hasActions(l) && !l.actions.parentElement)) && this.order(), this.request(n, t, r);
  }
  /** The stored pixels of a page as it is now, or newer than its page list: the URL and the scale, or null. */
  held(t, n, o) {
    const r = ln.key(t, n), s = this.store.best(r, o), a = this.store.content(r);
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
    return t.name === null || t.slot.width >= r1;
  }
  mount(t, n) {
    const { pageId: o } = t, r = () => this.mounted.get(o)?.slot.index ?? t.index, s = n.stack.slots.length, a = o === n.active;
    let c = null;
    s > 1 && (c = document.createElement("div"), c.className = a ? "page-name active" : "page-name");
    const l = document.createElement("div");
    l.className = "page-actions";
    const d = ga("page-duplicate", "ph-copy", () => this.host.duplicate(o)), f = ga("page-add-after", "ph-plus", () => this.host.addAt(r() + 1));
    l.append(d, f);
    const p = t.index < s - 1 ? ga("page-insert", "ph-plus", () => this.host.addAt(r() + 1)) : null;
    let h = null;
    a || (h = document.createElement("button"), h.type = "button", h.className = "page-ghost", h.dataset.pageId = o, h.addEventListener("click", (g) => {
      g.stopPropagation(), this.host.show(o);
    }));
    const v = { pageId: o, name: c, actions: l, duplicate: d, addAfter: f, insert: p, ghost: h, base: null, region: null, loading: null, slot: t, inView: !1 };
    this.mounted.set(o, v), this.position(v, t);
  }
  position(t, n) {
    const o = this.layoutNow, r = n.y - 34 - (n.pageId === o.active ? o.labelRise : 0);
    t.slot = n;
    const s = n.index + 1;
    if (t.name) {
      const a = this.host.text("name", s);
      t.name.textContent !== a && (t.name.textContent = a), va(t.name, n.x, r);
    }
    this.hasActions(t) || t.actions.remove(), ts(t.duplicate, this.host.text("duplicate", s)), ts(t.addAfter, this.host.text("addAfter", s)), t.actions.style.top = `${r}px`, t.actions.style.right = `${o.width - n.x - n.width}px`, t.insert && (ts(t.insert, this.host.text("insert", s)), va(t.insert, o.width / 2 - 12, n.y + n.height + 8)), t.ghost && (ts(t.ghost, this.host.text("show", s)), va(t.ghost, n.x, n.y, n.width, n.height));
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
      const h = ln.key(r, f.pageId);
      this.showStored(f, h, n);
      const v = this.store.content(h), g = (b) => b !== null && b.content === v;
      s.push({
        pageId: f.pageId,
        width: p.width,
        height: p.height,
        slot: f.slot,
        shown: {
          scale: f.base?.scale ?? null,
          current: g(f.base),
          sharp: (b, x) => g(f.region) && Math.abs(f.region.scale - b.scale) <= b.scale * 1e-9 && ng(f.region.region, x, p, 0.5 / b.scale)
        }
      }), f.region && !n.moving && !$g(p, f.slot, n.rect) && this.dropRegion(f);
    }
    const c = JC({
      pages: s,
      window: o,
      view: n.rect,
      zoom: n.zoom,
      density: n.density,
      moving: n.moving,
      regions: this.host.regions(),
      margin: s1
    }), l = [], d = Date.now();
    for (const f of c) {
      const p = a.get(f.pageId), h = ln.key(r, f.pageId), v = this.store.content(h);
      if (v === null) continue;
      const { region: g, scale: b } = f, x = [h, v, b, ...g ? [g.x, g.y, g.w, g.h] : []].join(`
`), w = this.retries.next(x);
      if (w !== null) {
        if (w > d) {
          this.lookAgain(w);
          continue;
        }
        l.push({
          key: x,
          idle: f.idle,
          run: async (C) => {
            let j;
            try {
              j = await this.host.fetch(r, p, b, g, C);
            } catch (R) {
              if (C.aborted) return;
              const $ = this.retries.failed(x, h, Date.now(), this.host.refused(R));
              $ !== null && this.lookAgain($);
              return;
            }
            if (C.aborted) return;
            const k = this.store.answered(h, v, j.revision);
            j.revision !== null && k !== null && k !== this.store.content(h) && this.host.outdated(r), k !== null && (g ? await this.showRegion(f.pageId, h, k, g, j.blob, C) : this.store.put(h, k, b, j.blob) !== null && this.arrived(f.pageId, h));
          }
        });
      }
    }
    this.queue.want(l, { keep: n.moving }), this.drawState();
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
    o?.ghost && this.viewNow && this.layoutNow && n === ln.key(this.layoutNow.project, t) && this.showStored(o, n, this.viewNow);
  }
  /** Shows the best stored image of a page, when it is better than the one that shows. */
  showStored(t, n, o) {
    if (!this.layoutNow.pages.find((p) => p.pageId === t.pageId) || !t.ghost) return;
    const s = o.zoom * o.density, a = this.store.best(n, Math.min(1, s));
    if (!a) return;
    const c = t.base;
    if (c && (c.content === a.content ? c.scale === a.scale : this.store.rank(n, c.content) > this.store.rank(n, a.content)) || c && c.content === a.content && o.moving && c.scale > a.scale || t.loading === a.url) return;
    t.loading = a.url;
    const l = a.image ?? document.createElement("img");
    a.image || (l.alt = "", l.draggable = !1, l.decoding = "async", l.src = a.url, a.image = l);
    const d = { image: l, content: a.content, scale: a.scale }, f = () => {
      t.loading = null, t.base?.image.remove(), t.base = d, t.ghost.prepend(l), this.matchRegion(t);
    };
    if (!c || l.complete) {
      f();
      return;
    }
    l.decode().then(() => !0, () => !1).then((p) => {
      t.loading !== a.url || this.mounted.get(t.pageId) !== t || (p ? f() : t.loading = null);
    });
  }
  async showRegion(t, n, o, r, s, a) {
    const c = URL.createObjectURL(s), l = document.createElement("img");
    l.className = "page-region", l.alt = "", l.draggable = !1, l.src = c;
    const d = await l.decode().then(() => !0, () => !1), f = this.mounted.get(t), p = this.layoutNow?.pages.find((h) => h.pageId === t);
    if (!d || a.aborted || !f?.ghost || !p || !this.store.usable(n, o)) {
      URL.revokeObjectURL(c);
      return;
    }
    l.style.left = `${r.x / p.width * 100}%`, l.style.top = `${r.y / p.height * 100}%`, l.style.width = `${r.w / p.width * 100}%`, l.style.height = `${r.h / p.height * 100}%`, l.dataset.scale = String(r.scale), this.dropRegion(f), f.region = { image: l, content: o, scale: r.scale, region: r, url: c }, f.ghost.append(l), this.matchRegion(f);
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
const a1 = {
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
}, i1 = {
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
function c1({ title: e, initiallyOpen: t, bodyElement: n }) {
  Me();
  const o = `section-${e}`, [r, s] = m.useState(() => {
    const l = rs(o);
    return l === "open" || l !== "closed" && t ? e : null;
  }), a = a1[e], c = a ? u(a) : e;
  return /* @__PURE__ */ i.jsx(
    Le,
    {
      value: r,
      onChange: (l) => {
        s(l), Br(o, l ? "open" : "closed");
      },
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "dock-accordion",
      classNames: { item: "dock-section", control: "dock-section-control", panel: "dock-section-panel", content: "dock-section-content" },
      children: /* @__PURE__ */ i.jsxs(Le.Item, { value: e, children: [
        /* @__PURE__ */ i.jsx(Le.Control, { children: /* @__PURE__ */ i.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
          /* @__PURE__ */ i.jsx("span", { className: "dock-section-icon", children: /* @__PURE__ */ i.jsx("i", { className: `ph ${i1[e] ?? "ph-sliders-horizontal"}`, "aria-hidden": "true" }) }),
          /* @__PURE__ */ i.jsx(J, { component: "span", className: "dock-section-heading", children: c })
        ] }) }),
        /* @__PURE__ */ i.jsx(Le.Panel, { children: /* @__PURE__ */ i.jsx("div", { ref: (l) => {
          l && n.parentElement !== l && l.append(n);
        } }) })
      ] })
    }
  );
}
let l1 = 0;
function d1(e, t, n) {
  const o = document.createElement("div");
  o.className = "dock-section-host", e.append(o);
  const r = document.createElement("div");
  r.className = "dock-section-body";
  const s = `inspector-section-${++l1}`, a = He(
    s,
    o,
    /* @__PURE__ */ i.jsx(c1, { title: t, initiallyOpen: n, bodyElement: r })
  );
  return {
    body: r,
    destroy() {
      a(), o.remove();
    }
  };
}
const u1 = pi().catch((e) => ({ error: e })), f1 = pp().catch(() => null), p1 = Hb();
function Id(e) {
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
let y = Id(null);
function Md(e) {
  return {
    state: Id(e),
    layerQuery: "",
    historySnapshot: null,
    activeDock: "layers",
    templateDraft: null,
    canvasDrafts: /* @__PURE__ */ new Map(),
    thumbnailRevision: 0
  };
}
const de = new Lk(), Rt = new lk(), Rr = /* @__PURE__ */ new Map(), zn = [];
let hl = 0;
Rt.onSettled = (e) => {
  !e.ok && !e.superseded && hl++, zn.push({
    label: e.label,
    ok: e.ok,
    superseded: e.superseded,
    at: performance.now() - e.waitedMs,
    waitedMs: e.waitedMs,
    ranMs: e.ranMs,
    previewSettledAt: null
  }), zn.length > 50 && zn.shift(), zg();
};
function ml(e, t) {
  Jb(e, t);
}
let Dg = !1;
Rt.onActiveChange = (e, t) => {
  Dg = e, !t && (e ? (qb("info"), ml("ph-circle-notch", "save.working")) : Ub() !== "error" && ml("ph-check-circle", "save.allChangesSaved"));
};
function h1() {
  for (let e = zn.length - 1; e >= 0; e--) {
    const t = zn[e];
    if (t && t.previewSettledAt === null) {
      t.previewSettledAt = performance.now();
      break;
    }
  }
  zg();
}
const m1 = new URLSearchParams(window.location.search).has("perf");
window.__assemblashPerf = zn;
function zg() {
  if (!m1) return;
  let e = document.getElementById("assemblash-perf");
  e || (e = document.createElement("div"), e.id = "assemblash-perf", e.setAttribute(
    "style",
    "position:fixed;bottom:8px;left:8px;z-index:9999;font:11px/1.5 ui-monospace,monospace;background:rgba(0,0,0,.82);color:#eee;padding:6px 9px;border-radius:6px;pointer-events:none;white-space:pre"
  ), document.body.append(e));
  const t = zn[zn.length - 1], n = t && t.previewSettledAt !== null ? `${Math.round(t.previewSettledAt - t.at)}ms` : "…";
  e.textContent = t ? `${t.label}: waited ${t.waitedMs}ms, ran ${t.ranMs ?? "–"}ms, settled ${n}
queue ${Rt.size}, records ${zn.length}` : "no interactions yet";
}
const Ad = "#3366cc";
function g1(e) {
  return typeof e == "string" ? e : null;
}
const Og = "#111111", Fg = 2, v1 = ["rect", "ellipse"];
function b1(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.shape;
    if (typeof n == "string") return n;
  }
  return null;
}
function kf(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
function y1(e) {
  if (e.type !== "image") return null;
  const t = e.crop;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t, o = n.x, r = n.y, s = n.width, a = n.height;
    if (typeof o == "number" && typeof r == "number" && typeof s == "number" && typeof a == "number")
      return { x: o, y: r, width: s, height: a };
  }
  return null;
}
function x1(e) {
  return e.type !== "image" && e.type !== "svg" ? null : (y.document?.assets ?? []).find((t) => t.id === e.asset) ?? null;
}
let Dt = null, Ld = 0, Pt = null, Ao = [], pn = null, Ss = null;
function Z(e) {
  const t = document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Cf(e) {
  const t = document.createElement("span");
  return t.dataset.i18n = e, t.textContent = u(e), t;
}
const dt = Sk(), gr = rC(Z("command-palette-root"));
let ks = "", un = null, Ir = "layers";
const w1 = mC(Z("structure-panel"), {
  document: null,
  selectedIds: [],
  query: ks,
  history: un,
  dock: Ir
}, {
  setQuery(e) {
    ks = e, It();
  },
  select(e, t) {
    y.selection = t ? y.selection.includes(e) ? y.selection.filter((n) => n !== e) : [...y.selection, e] : [e], It(), gt(), ft(), window.matchMedia("(max-width: 720px)").matches && Es()?.type !== "text" && Cn(!1);
  },
  toggleVisibility(e) {
    const t = y.document && Ue(De(y.document)).find((n) => n.layer.id === e)?.layer;
    t && me(t.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: e, visible: t.visible === !1 });
  },
  toggleLocked(e) {
    const t = y.document && Ue(De(y.document)).find((n) => n.layer.id === e)?.layer;
    t && me(t.locked ? "unlock layer" : "lock layer", { op: "setLocked", id: e, locked: !t.locked });
  },
  rename(e, t) {
    me("rename layer", { op: "rename", id: e, name: t || void 0 });
  },
  reorder(e, t, n) {
    const o = n.at === "root" ? { at: "root", index: n.index } : { at: "in", parent: n.parent, index: n.index };
    me("reorder layer", { op: "reorder", id: e, to: o });
  },
  groupSelection() {
    y.selection.length < 2 || me("group", { op: "group", ids: [...y.selection] });
  },
  deleteSelection() {
    Rs();
  },
  undo() {
    S.undo.click();
  },
  redo() {
    S.redo.click();
  },
  showDock(e) {
    ko(e);
  },
  contextMenu(e, t, n) {
    gt(), ft(), Is(t, n);
  }
});
function _g() {
  return S.canvas.dataset.view !== "moving" && S.canvas.dataset.view !== "loading" && !y.drag && !Pt && !y.editingText && !S.overlay.querySelector(".selection-marquee");
}
Ey(_g);
Ny(() => Rt.active);
const zt = BC(Z("context-menu-root")), S = {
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
}, $d = _S(Z("selection-tools-root"), S.stageViewport, Ys);
Wb(
  S.statusChromeRoot,
  (e) => {
    Kg(e);
  },
  (e) => {
    hp(Ug, e), xp(null);
  }
);
Kb(Z("agents-indicator-root"));
const jo = Ok({
  openProject: (e) => ui(e),
  search: () => {
    Ee("search", async () => {
      await cc(void 0, !0);
    });
  },
  openPageSet: (e) => {
    it(), Ee("open page set", () => vE(e));
  },
  openChanged: (e) => {
    const t = S.projectMenu.parentElement, n = S.projectMenu.contains(document.activeElement);
    t.toggleAttribute("data-open", e), S.projectAdd.setAttribute("aria-expanded", String(e)), !e && n && S.projectAdd.focus();
  }
}, document.querySelector(".project-combobox"));
S.projectAdd.addEventListener("click", () => jo.setOpen());
S.projectMenu.addEventListener("keydown", (e) => {
  e.key !== "Escape" || !S.projectMenu.parentElement.hasAttribute("data-open") || (e.preventDefault(), e.stopPropagation(), jo.setOpen(!1), S.projectAdd.focus());
});
S.projectMenu.addEventListener("focusout", (e) => {
  if (!S.projectMenu.parentElement.hasAttribute("data-open")) return;
  const t = e.relatedTarget;
  !(t instanceof Node) || S.projectMenu.contains(t) || S.projectAdd.contains(t) || jo.setOpen(!1);
});
const j1 = hk(), Bg = vk();
function Us(e, t, n, o) {
  j1.request(e, t, n, o);
}
function be(e, t = "info") {
  ty(e, t);
}
const co = { families: [], faces: [] };
let Aa = null;
const oo = /* @__PURE__ */ new Map();
let Ef = "";
async function Ee(e, t) {
  await Rt.enqueue({ label: e, coalesceKey: null, run: t, onError: (n) => qt(e, n) });
}
function kt() {
  return y.project && y.document ? { project: y.project, document: y.document.id } : null;
}
function Zn(e) {
  return y.project === e.project && y.document?.id === e.document;
}
function Xe(e) {
  const t = ot.get(e.project);
  return t ? uy(t, e.document) : qo(e.project) === e.document ? e.document : null;
}
function So(e) {
  if (y.document && Zn(e)) return y.document;
  throw new Ge(y.project === e.project ? "editNotSentPage" : "editNotSent", "edit not sent", null);
}
function Ws(e, t) {
  const n = kt();
  n && Ee(e, async () => t(n, So(n)));
}
const S1 = {
  editNotSent: "status.editNotSent",
  editNotSentPage: "status.editNotSentPage",
  agentStepChanged: "activity.agentStepChanged",
  unauthorized: "errors.unauthorized",
  noSuchProject: "errors.noSuchProject",
  projectExists: "errors.projectExists",
  versionConflict: "errors.versionConflict",
  projectLocked: "errors.projectLocked",
  invalidProjectId: "errors.invalidProjectId",
  malformedRequest: "errors.malformedRequest",
  payloadTooLarge: "errors.payloadTooLarge",
  invalidFilename: "errors.invalidFilename",
  unsupportedFontFormat: "errors.unsupportedFontFormat",
  unknownFontFamily: "errors.unknownFontFamily",
  layerNotFound: "errors.layerNotFound",
  invalidExportName: "errors.invalidExportName",
  pageNotSupported: "pages.generatedRootOnly"
};
function Wr(e) {
  const t = Gm(e);
  if (t) return t;
  const n = S1[e.code];
  return n ? u(n) : `${e.message} (${e.code})`;
}
function qt(e, t) {
  ml("ph-warning-circle", "save.needsAttention"), t instanceof Ge ? be(Wr(t), "error") : t instanceof yp ? be(xg(t), "error") : be(u("errors.unexpected", { message: String(t) }), "error");
}
Z("add-template-section").append(Z("templates-mantine-mount"));
const Un = Vk({
  project: () => y.project,
  document: () => y.document,
  say: be,
  guard: Ee,
  refresh: () => Ve()
}), hn = new HC(), fs = new Lg(S.canvasEmpty), Mr = ck({
  project: () => y.project,
  document: () => y.document,
  say: be,
  guard: Ee,
  refresh: () => Ve(),
  fontsChanged: (e) => {
    Zb(e.families.length);
    const t = JSON.stringify(e);
    Aa !== null && Aa !== t && (fs.invalidate(), Do.invalidate()), Aa = t, co.families = [...e.families], co.faces = [...e.faces], ft();
  }
}, Z("fonts-mantine-mount")), k1 = Mr.reload().catch(() => {
  Aa = "";
}), Vg = LS({
  project: () => y.project,
  document: () => y.document,
  pageSet: () => {
    const e = de.active?.group;
    return e ? { set: e.set, count: e.count } : null;
  },
  say: be,
  guard: Ee
}), Hg = fk({
  create: async (e, t, n, o) => {
    let r = !1;
    return await Ee("create", async () => {
      Zd() && (await ey(e, t, n, o, e), r = !0, await Wv(e) && be(u("projects.created", { id: e })));
    }), r;
  }
}), gl = Zj({ say: be });
YC({
  root: S.canvasEmpty,
  model: hn,
  thumbnails: fs,
  host: {
    create: (e) => Hg.open(e),
    open: ui,
    duplicate: Qd,
    rename: Gv,
    remove: Yv,
    export: (e) => {
      Ee("export project", async () => {
        await oa(e), de.active?.id === e && y.project === e && y.document && Vg.open();
      });
    },
    fonts: () => {
      Ee("fonts", () => Vo());
    },
    agents: () => {
      gl.open();
    },
    copyConfig: () => {
      gl.copyConfig();
    }
  }
});
S.agents.addEventListener("click", () => {
  dt.isOpen() && dt.close();
}, { capture: !0 });
const qg = "assemblash-follow-v1";
function Cs() {
  return vp(qg) !== "off";
}
function C1(e = "settings-agents") {
  S.settingFollow.checked = Cs();
  const t = Hr(), n = t === "pseudo" ? "en" : t;
  S.settingLanguage.value = n, dt.open(e, { follow: Cs(), language: n });
}
S.settings.addEventListener("click", () => C1());
S.settingLanguage.value = Hr();
S.settingLanguage.addEventListener("change", () => {
  ux(S.settingLanguage.value);
});
lx(() => {
  Xo();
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
  const e = S.canvasImage.dataset.previewName;
  e && (S.canvasImage.alt = u("canvas.previewAlt", { name: e })), y.document && (S.version.textContent = ge(Re(y.document)), zl(
    `${ge(Math.round(y.document.canvas.width))} × ${ge(Math.round(y.document.canvas.height))}`
  ), zr());
});
S.settingFollow.addEventListener("change", () => {
  hp(qg, S.settingFollow.checked ? "on" : "off"), S.settingFollow.checked && Ln(!0);
});
S.settingsFontsOpen.addEventListener("click", () => {
  dt.close(), Ee("fonts", () => Vo(!0));
});
const Ug = "assemblash-update-banner-v1";
async function Wg() {
  let e;
  try {
    e = await ap();
  } catch {
    return;
  }
  Dd(e);
}
function Dd(e) {
  xn.status(e), sy(e), S.settingUpdateCheck.checked = e.consent === "notify", ay(e.consent === null);
  const t = vp(Ug), n = e.newer && !!e.latest && t !== e.latest;
  xp(n && e.latest ? {
    version: e.latest,
    text: u("updates.versionAvailable", { latest: e.latest, current: e.current }),
    notesUrl: e.notesUrl ?? null
  } : null);
}
async function Kg(e) {
  try {
    const t = await Qb(e);
    Dd(t), be(t.consent === "notify" ? u("updates.checkOn") : u("updates.checkOff"));
  } catch (t) {
    qt(u("updates.saveChoiceFailed"), t), Wg();
  }
}
S.settingUpdateCheck.addEventListener("change", () => {
  Kg(S.settingUpdateCheck.checked ? "notify" : "off");
});
S.settingsForm.addEventListener("submit", (e) => {
  e.submitter?.value === "cancel" && dt.close();
});
function Es() {
  if (!y.document || y.selection.length !== 1) return null;
  const e = y.selection[0];
  return Ue(De(y.document)).find(({ layer: t }) => t.id === e)?.layer ?? null;
}
function Jt() {
  if (!y.document) return [];
  const e = new Set(y.selection);
  return Ue(De(y.document)).map(({ layer: t }) => t).filter((t) => e.has(t.id));
}
function Ar(e, t = !1) {
  const n = Va(e);
  if (n && (!t || e.protected || e.readOnly)) return n;
  if (!y.document) return null;
  const o = Ue(De(y.document));
  let r = o.find((s) => s.layer.id === e.id)?.parent;
  for (; r; ) {
    const s = o.find((c) => c.layer.id === r);
    if (!s) break;
    const a = Va(s.layer);
    if (a) return a;
    r = s.parent;
  }
  return null;
}
function ut(e) {
  return Ar(e) === null;
}
function vl() {
  if (!y.document || y.selection.length === 0) return !1;
  const e = Ue(De(y.document)), t = new Set(y.selection);
  return y.selection.every((n) => {
    const o = e.find((s) => s.layer.id === n);
    if (!o || !ut(o.layer) || !Vd(e, o.parent) || o.layer.transform.width <= 0 || o.layer.transform.height <= 0) return !1;
    let r = o.parent;
    for (; r; ) {
      if (t.has(r)) return !1;
      r = e.find((s) => s.layer.id === r)?.parent ?? null;
    }
    return !0;
  });
}
function E1(e, t) {
  let n = 0, o = { x: 0, y: 0 };
  const r = () => {
    window.clearTimeout(n), n = 0;
  };
  e.addEventListener("pointerdown", (s) => {
    s.pointerType !== "touch" && s.pointerType !== "pen" || (o = { x: s.clientX, y: s.clientY }, n = window.setTimeout(() => {
      Is(o.x, o.y), navigator.vibrate?.(20);
    }, 550));
  }), e.addEventListener("pointermove", (s) => {
    Math.hypot(s.clientX - o.x, s.clientY - o.y) > 8 && r();
  }), e.addEventListener("pointerup", r), e.addEventListener("pointercancel", r);
}
let Nf = null, bl;
const Gg = "assemblash-pan-hint-v1";
function N1() {
  try {
    return window.sessionStorage.getItem(Gg) !== null;
  } catch {
    return !1;
  }
}
function P1() {
  window.clearTimeout(bl), S.canvasHints.hidden = !0;
  try {
    window.sessionStorage.setItem(Gg, "panned");
  } catch {
  }
}
function T1() {
  !y.project || Nf === y.project || N1() || (Nf = y.project, S.canvasHints.hidden = !1, window.clearTimeout(bl), bl = window.setTimeout(() => {
    S.canvasHints.hidden = !0;
  }, 5e3));
}
let La = 0;
async function Ve(e = null, t = !1) {
  it();
  const n = y.project;
  if (!n) return;
  const o = ++La, r = await Qi(n, e);
  if (o !== La || y.project !== n) return;
  const s = await (t ? $s : Bl)(n, r);
  o !== La || y.project !== n || I1(n, s);
}
const ot = /* @__PURE__ */ new Map(), Yg = new iy();
let Ns = !1;
function Pf(e, t) {
  return JSON.stringify(e?.pages.map((n) => n.pageId === t ? [n.pageId] : [n.pageId, n.width, n.height, n.revision ?? n.version]) ?? null);
}
async function Qi(e, t = null) {
  const n = Yg.start(e);
  let o;
  try {
    o = await op(e);
  } catch (d) {
    throw n(!1), d;
  }
  const r = e === y.project ? y.document?.id ?? null : null, s = Pf(ot.get(e), r);
  n(!0) && (ot.set(e, o), $l(e, o?.root ?? null), o && r && St.note(e, o.pages, r, !0));
  const a = ot.get(e) ?? null, c = t !== null && a?.pages.some((d) => d.pageId === t), l = cy(a, c ? t : qo(e) ?? Dl(e));
  return e === y.project && (r && Ds(e, Xe({ project: e, document: r })), oi(), Xg(), r && !S.canvas.hidden && !xt && Pf(a, r) !== s && zr()), l;
}
function Kr(e, t = 0) {
  Qi(e).then((n) => {
    e !== y.project || !y.document || (n !== qo(e) ? Ee("follow pages", () => Ve()) : ra && R1(e, y.document.id));
  }).catch((n) => {
    t === 0 && qt("pages", n);
    const o = wr(n) ? void 0 : js[t];
    o !== void 0 && window.setTimeout(() => {
      e === y.project && Kr(e, t + 1);
    }, o);
  });
}
let Tf = null;
function R1(e, t) {
  const n = ot.get(e)?.pages.find((r) => r.pageId === t)?.revision, o = `${e}
${t}
${n}`;
  n === void 0 || Tf === o || (Tf = o, Ln(!1, { project: e, documentId: t }));
}
function ps() {
  St.doubt(), y.project && ot.get(y.project) && Kr(y.project);
}
function zd(e) {
  St.forget(e), ot.delete(e), Yg.release(e), $l(e, null), Ds(e, null);
}
function I1(e, t) {
  y.document && y.document.id !== t.id && (A1(t.id), _t?.keep(), y.drag && ci(y.drag), y.drag = null, y.selection = [], Vt());
  const n = Xe({ project: e, document: t.id });
  Ds(e, n), Dl(e) !== n && wi(e, n), Qn(t, !0), oi();
}
function Xg() {
  if (!y.project) return;
  const e = ot.get(y.project);
  e ? (S.undo.disabled = !e.canUndo, S.redo.disabled = !e.canRedo) : un && (S.undo.disabled = un.position === 0, S.redo.disabled = un.position >= un.head);
}
function M1(e, t) {
  const n = ot.get(e) ?? null;
  ot.set(t, n), $l(t, n?.root ?? null), Ds(t, qo(e)), wi(t, Dl(e));
}
function gn() {
  const e = y.project ? ot.get(y.project) : null;
  return e ? e.pages.map((t) => t.pageId) : y.document ? [y.document.id] : [];
}
function On() {
  return y.project ? qo(y.project) ?? ot.get(y.project)?.root ?? y.document?.id ?? null : null;
}
function oi() {
  const e = y.project ? ot.get(y.project) ?? null : null, t = y.project ? qo(y.project) : null;
  my({
    index: gy(e, t),
    count: e ? Math.max(e.pages.length, 1) : 1,
    busy: Ns,
    open: !!(y.project && y.document)
  });
}
function ec() {
  const e = y.project ? ot.get(y.project) : null, t = y.document;
  return e?.pages.some((n) => n.pageId === t?.id) ? e.pages : t ? [{ pageId: t.id, width: t.canvas.width, height: t.canvas.height, version: Re(t) }] : [];
}
function Jg(e) {
  if (!y.document) return { left: 0, right: 0, top: 0, bottom: 0 };
  const t = window.devicePixelRatio || 1, { extents: n } = _l(ec(), y.document.id, e, e.scale, t), o = (r) => Math.ceil(r * t - 1e-6) / t;
  return { left: o(n.side), right: o(n.side), top: o(n.top), bottom: o(n.bottom) };
}
function Zg(e, t) {
  return { left: e.left + t.left, right: e.right + t.right, top: e.top + t.top, bottom: e.bottom + t.bottom };
}
function A1(e) {
  const t = On();
  if (!y.document || !t || t === e || S.canvas.hidden) return;
  if (jn(), ea(), y.zoom === null || !y.pan || !Lo) {
    y.pan = null;
    return;
  }
  const n = _l(ec(), t, Lo, Lo.scale, window.devicePixelRatio || 1).slots.find((o) => o.pageId === e);
  n && (y.pan = { x: y.pan.x + n.x, y: y.pan.y + n.y });
}
const St = new ln(S.pageStack, {
  fetch: (e, t, n, o, r) => mp(
    Oo(e, t.version, n, { pageId: t.pageId, encode: "fast", ...o ? { region: o } : {} }),
    r
  ),
  outdated: (e) => Kr(e),
  refused: wr,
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
    Ee("show page", () => Od(e));
  },
  duplicate: (e) => {
    Ns || Ee("duplicate page", () => av(e));
  },
  addAt: (e) => {
    Ns || Ee("add page", () => sv(e));
  },
  regions: () => Lr,
  loading: () => Gs.pendingKey !== null || Rn.pendingKey !== null
});
function Qg(e) {
  const t = y.document;
  if (!y.project || !t) {
    St.layout(null);
    return;
  }
  const n = ec(), o = _l(n, t.id, e, e.scale, window.devicePixelRatio || 1), r = n === ot.get(y.project)?.pages, s = Ls().bleed ? (Cy(t.canvas)?.top ?? 0) * e.scale : 0, a = s >= 4 && s <= 36 ? s : 0;
  St.layout({ project: y.project, pages: n, listed: r, active: t.id, stack: o, width: e.width, labelRise: a });
}
function Gr(e = xt !== null || ho !== 0) {
  if (!y.document || S.canvas.hidden || !In) return;
  const t = xt, n = t ? t.zoom / t.from : 1, o = t ? {
    x: (t.view.left - t.left - t.x) / n,
    y: (t.view.top - t.top - t.y) / n,
    width: t.view.width / n,
    height: t.view.height / n
  } : { x: In.left - Bo.x, y: In.top - Bo.y, width: wl.width, height: wl.height };
  ev.draw(y.document.canvas, {
    x: -o.x * n,
    y: -o.y * n,
    scale: ri * n,
    width: o.width * n,
    height: o.height * n
  }), St.look({ rect: o, zoom: ri * n, density: window.devicePixelRatio || 1, moving: e });
}
const ev = new Gb(Z("rulers"), Z("page-marks"));
function tv() {
  S.workspace.classList.toggle("show-rulers", Ls().rulers);
}
tv();
Yb(() => {
  tv(), Lo && Qg(Lo), Gr(), Ps();
});
let yl = null, Ro = null;
const lo = document.createElement("div");
lo.id = "guide-readout";
lo.setAttribute("aria-hidden", "true");
lo.hidden = !0;
document.body.append(lo);
function nv(e) {
  return Ro && Zn(Ro.target) ? { ...e.canvas, guides: Ro.list } : e.canvas;
}
function ov(e, t) {
  return document.elementsFromPoint(e, t).find((n) => n instanceof HTMLElement && n.matches(".layer-hitbox, #overlay")) ?? null;
}
const _o = new Kk({
  target: kt,
  isShown: (e) => Zn(e) && !S.canvas.hidden,
  page(e) {
    const t = S.canvas.getBoundingClientRect();
    if (!y.document || t.width === 0) return null;
    const { width: n, height: o } = y.document.canvas;
    return e === "vertical" ? { from: t.left, scale: t.width / n, size: n } : { from: t.top, scale: t.height / o, size: o };
  },
  overRuler(e, t, n) {
    if (!Ls().rulers) return !1;
    const o = Z("rulers").getBoundingClientRect();
    return e === "vertical" ? t < o.left + uu : n < o.top + uu;
  },
  capture(e, t) {
    try {
      t ? S.canvas.setPointerCapture(e) : S.canvas.hasPointerCapture(e) && S.canvas.releasePointerCapture(e);
    } catch {
    }
  },
  draw(e) {
    yl = e, Ps();
  },
  commit(e, t) {
    const n = rv(e, t);
    n && qt("edit guides", n);
  },
  click(e) {
    const t = ov(e.clientX, e.clientY);
    if (t?.matches(".layer-hitbox")) {
      const { clientX: n, clientY: o, shiftKey: r, ctrlKey: s, metaKey: a } = e;
      t.dispatchEvent(new PointerEvent("pointerdown", { bubbles: !0, cancelable: !0, clientX: n, clientY: o, shiftKey: r, ctrlKey: s, metaKey: a }));
    } else y.selection.length && !e.shiftKey && !e.ctrlKey && !e.metaKey && (y.selection = [], It(), ft(), gt());
  }
});
function rv(e, t) {
  if (y.document && Zn(t))
    try {
      const o = ly(e, nv(y.document));
      Ro = { target: t, list: o };
    } catch (o) {
      if (o instanceof yp) return o;
      throw o;
    }
  const n = Ro;
  return e.kind === "add" && !Ls().guides && Ll("guides"), Ps(), me("edit guides", (o) => dy(e, o.canvas), void 0, t, () => !0).finally(() => {
    Ro === n && (Ro = null, Ps());
  }), null;
}
function Ps() {
  S.overlay.querySelectorAll(".guide-grip").forEach((l) => l.remove());
  const e = y.document, t = kt();
  if (lo.hidden = !yl, !e || !t) return pf(null);
  const n = nv(e), o = ip(n), r = yl, s = r?.guide ? o.filter((l) => JSON.stringify(l) !== JSON.stringify(r.guide)) : o;
  ev.drawGuides(n, s, r && r.position !== null ? { axis: r.axis, position: r.position } : null), r && (lo.textContent = r.position !== null ? u("guides.readout", { position: ge(r.position) }) : u(r.guide ? "guides.releaseRemoves" : "guides.releaseCancels"), lo.style.left = `${r.pointer.x + 14}px`, lo.style.top = `${r.pointer.y + 14}px`);
  const { rulers: a, guides: c } = Ls();
  if (a && c)
    for (const l of s.filter((d) => cp(n, d))) {
      const d = document.createElement("div");
      d.className = `guide-grip guide-grip-${l.axis}`, d.dataset.position = String(l.position), d.style.setProperty("--at", Py(n, l)), d.addEventListener("pointerdown", (f) => _o.begin(f, l.axis, l));
      for (const f of ["dblclick", "contextmenu"])
        d.addEventListener(f, (p) => {
          if (!(p instanceof MouseEvent)) return;
          p.preventDefault(), p.stopPropagation();
          const { clientX: h, clientY: v } = p;
          ov(h, v)?.dispatchEvent(new MouseEvent(f, { bubbles: !0, cancelable: !0, clientX: h, clientY: v }));
        });
      S.overlay.append(d);
    }
  pf({ page: `${t.project}:${t.document}`, canvas: n });
}
Z("rulers").addEventListener("pointerdown", (e) => {
  const t = e.target instanceof Element ? e.target.closest(".ruler") : null;
  t && _o.begin(e, t.classList.contains("ruler-top") ? "horizontal" : "vertical", null);
});
async function sv(e) {
  await Ks(
    { action: "insert", at: e },
    (t) => t.pageIds[0] ?? null,
    (t) => u("pages.added", { index: iv(t, t.pageIds[0]) })
  );
}
async function av(e) {
  await Ks(
    { action: "duplicate", pageId: e },
    (t) => t.pageIds[0] ?? null,
    (t) => u("pages.duplicated", { index: iv(t, t.pageIds[0]) })
  );
}
async function Od(e) {
  if (!y.project) return;
  await Ve(e, !0);
  const n = gn();
  be(u("pages.shown", { index: n.indexOf(On() ?? "") + 1, count: n.length }));
}
async function Ks(e, t, n) {
  const o = y.project;
  if (o) {
    Ns = !0, oi();
    try {
      const r = await jy(o, e, gn());
      await Ve(t(r)), be(n(r));
    } finally {
      Ns = !1, oi();
    }
  }
}
function iv(e, t) {
  return t ? e.pages.indexOf(t) + 1 : 0;
}
const Fn = document.createElement("input");
Fn.type = "file";
Fn.multiple = !0;
Fn.accept = "image/png,image/jpeg,image/webp,image/gif";
Fn.hidden = !0;
document.body.append(Fn);
Fn.addEventListener("change", () => {
  const e = [...Fn.files ?? []];
  Fn.value = "", e.length && Ws("add images as pages", async (t) => {
    const n = [];
    for (const r of e) n.push((await bi(t.project, Xe(t), r)).asset.id);
    const o = gn().indexOf(t.document) + 1;
    await Ks(
      { action: "insertImages", assets: n, at: o },
      (r) => r.pageIds[0] ?? null,
      (r) => Ke("pages.imagesAdded", r.pageIds.length)
    );
  });
});
Ty({
  previous: () => {
    Ee("show page", () => If(-1));
  },
  next: () => {
    Ee("show page", () => If(1));
  },
  add: () => {
    Ee("add page", () => sv(gn().indexOf(On() ?? "") + 1));
  },
  // These three name the page that the person saw, also when the action waits.
  duplicate: () => {
    const e = On();
    e && Ee("duplicate page", () => av(e));
  },
  addImages: () => Fn.click(),
  moveUp: () => Rf(-1),
  moveDown: () => Rf(1),
  remove: () => {
    const e = y.project, t = On();
    t && Ee("remove page", () => L1(e, t));
  }
});
async function L1(e, t) {
  const n = e !== null && e === y.project ? ot.get(e) : null, o = gn().indexOf(t);
  if (!n || o < 0 || !window.confirm(u("pages.removeConfirm", { index: o + 1 }))) return;
  const r = t === On() ? Xy(n, t) : null;
  await Ks(
    { action: "remove", pageId: t },
    () => r,
    () => u("pages.removed")
  );
}
function Rf(e) {
  const t = On();
  t && Ee("move page", async () => {
    const n = gn().indexOf(t), o = n + e;
    n < 0 || o < 0 || o >= gn().length || await Ks(
      { action: "move", pageId: t, to: o },
      () => t,
      () => u("pages.moved", { index: o + 1 })
    );
  });
}
async function If(e) {
  const t = gn()[gn().indexOf(On() ?? "") + e];
  t && await Od(t);
}
function Qn(e, t = !1) {
  const n = y.drag?.mode === "resize" ? y.drag : Pt;
  n && (e.id !== y.document?.id || Re(e) !== n.version) && it(), e !== Mf && (Mf = e, Bn += 1, Ep());
  const o = y.document;
  y.document = e, _o.pageChanged(), Ng(e);
  const r = o !== e && (!o || Re(o) !== Re(e) || JSON.stringify(o) !== JSON.stringify(e));
  y.project && ot.get(y.project)?.pages.find((c) => c.pageId === e.id)?.revision === void 0 && St.store.note(ln.key(y.project, e.id), { version: Re(e) }, r && o?.id === e.id), de.active && r && (de.active.record.thumbnailRevision++, nn()), wp(y.project, e), y.selection = y.selection.filter(
    (c) => Ue(De(e)).some(({ layer: l }) => l.id === c)
  ), S.version.textContent = ge(Re(e)), S.canvasEmpty.hidden = !0, S.canvas.hidden = !1, S.canvasControlsRoot.hidden = !1, El && (El = !1, xo(!0, !1)), T1(), zl(
    `${ge(Math.round(e.canvas.width))} × ${ge(Math.round(e.canvas.height))}`
  ), y.slots = e.slots ?? [], pn !== null && Re(e) !== pn && Vt();
  const s = `${y.project ?? ""}
${e.canvas.width}
${e.canvas.height}`, a = s !== jl;
  jl = s, O1(e), zr(), _d(), a ? Wn() : Bd(), It(), gt(), _t?.form.isConnected && !y.selection.length && _t.target.project === y.project && _t.target.document === e.id ? _t.follow(e) : ft(), cv(t);
}
function cv(e = !1) {
  !e && y.project && ot.get(y.project) && Kr(y.project), $1().catch((t) => qt("presets", t)), J1().catch((t) => qt("history", t));
}
let xl = 0;
async function $1() {
  if (!y.project) return;
  const e = ++xl, t = await by(y.project);
  e === xl && (y.presets = t);
}
const D1 = 110, lv = 96, z1 = 96;
let xt = null, _n = 0, ho = 0, ri = 1, Bo = { x: 0, y: 0 }, Fd = null, wl = { width: 0, height: 0 }, Lo = null, In = null, jl = null;
function dn() {
  S.canvas.dataset.view = xt !== null || ho !== 0 ? "moving" : Gs.pendingKey !== null || Rn.pendingKey !== null ? "loading" : "settled";
}
function dv() {
  dn(), St.pump();
}
const Gs = new Jm({ onIdle: dv }), Rn = new Jm({ onIdle: dv });
let ns = 0, si = null, Bn = 0, Mf = null, Lr = !1, Af = null, is = null, Vn = null, $o = null, $a = null;
async function uv() {
  await Promise.all([Gs.idle(), Rn.idle(), St.idle()]);
}
function O1(e) {
  if (!y.project) return;
  const t = ln.key(y.project, e.id);
  if ($a === t) return;
  const n = $a !== null;
  if ($a = t, !n) return;
  $r(), ai(null), Vn = null;
  const o = St.held(y.project, e.id, Yo());
  o && (ai(o.url), Vn = { project: y.project, revision: Bn, scale: o.scale });
}
function ai(e) {
  const t = S.canvasImage.src;
  e === null ? S.canvasImage.removeAttribute("src") : S.canvasImage.src = e, t.startsWith("blob:") && t !== e && !St.store.owns(t) && URL.revokeObjectURL(t);
}
function _d(e = 0) {
  if (!y.project || !y.document) return;
  const t = y.project, n = Re(y.document), o = Bn, r = Yo(), s = ec().length > 1 ? ln.key(t, y.document.id) : null, a = s === null ? null : St.store.content(s);
  si = r, ns += 1;
  const c = ns;
  Gs.request(`${t}
${n}
${r}
${ns}`, async (l) => {
    let d;
    try {
      d = await mp(Oo(t, n, r, { encode: "fast" }), l);
    } catch (g) {
      if (l.aborted || jp(g)) return;
      e === 0 && qt("preview", g);
      const b = wr(g) ? void 0 : js[e];
      if (b === void 0) {
        ns === c && !wr(g) && (si = null);
        return;
      }
      window.setTimeout(() => {
        ns === c && y.project === t && Bn === o && _d(e + 1);
      }, b);
      return;
    }
    const f = y.document;
    if (l.aborted || y.project !== t || !f || Bn !== o)
      return;
    const { blob: p, revision: h } = d, v = s !== null && a !== null ? St.store.answered(s, a, h) : null;
    ai((s !== null && v !== null ? St.store.put(s, v, r, p) : null) ?? URL.createObjectURL(p)), Vn = { project: t, revision: o, scale: r }, !y.drag && (pn === null || n >= pn) && Vt(), S.canvasImage.dataset.previewName = f.name ?? t, S.canvasImage.alt = u("canvas.previewAlt", { name: f.name ?? t }), $o && !pv() && $r(), hv(), h1();
  }), dn();
}
function F1() {
  !y.document || Yo() === si || _d();
}
function Ys() {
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
function Xs(e = Ys()) {
  if (!y.document) return 1;
  const t = Math.max(1, S.stageViewport.clientWidth - e.left - e.right), n = Math.max(1, S.stageViewport.clientHeight - e.top - e.bottom);
  return Math.min(
    t / y.document.canvas.width,
    n / y.document.canvas.height,
    1
  );
}
function Js() {
  return y.zoom ?? Xs();
}
function Yo() {
  if (!y.document) return 1;
  const e = Math.max(1, window.devicePixelRatio || 1);
  return Zm(y.document.canvas, Js() * e);
}
function fv() {
  return ri * (window.devicePixelRatio || 1);
}
function pv() {
  return !Lr || !y.document || S.canvas.hidden ? !1 : Qm(Yo(), fv());
}
function $r() {
  const e = $o;
  $o = null, e && (e.image.remove(), URL.revokeObjectURL(e.url));
}
function hv() {
  const e = $o;
  if (!e) return;
  const t = y.document !== null && e.project === y.project && e.revision === Bn, n = Vn !== null && Vn.project === e.project && Vn.revision === e.revision;
  e.image.hidden = !(t || n);
}
function Lf() {
  Lr && (Lr = !1, console.warn("the engine does not render preview regions; the editor shows the whole-canvas preview only"), $r());
}
function Bd() {
  if (!y.project || !y.document || S.canvas.hidden || !pv()) {
    Rn.cancel();
    const f = y.document ? Yo() : 0;
    (!Lr || !y.document || S.canvas.hidden || Vn !== null && Vn.scale >= f) && $r(), dn();
    return;
  }
  const e = y.project, t = { width: y.document.canvas.width, height: y.document.canvas.height }, n = Re(y.document), o = Bn, r = window.devicePixelRatio || 1, s = fv(), a = eg(t, Ud(S.canvas), Dr()), c = a && tg(t, a, s, Math.round(z1 * r));
  if (!a || !c) {
    Rn.cancel(), $r(), dn();
    return;
  }
  const l = $o;
  if (l && l.project === e && l.revision === o && Math.abs(l.region.scale - c.scale) <= c.scale * 1e-9 && ng(l.region, a, t, 0.5 / c.scale)) {
    Rn.cancel(), dn();
    return;
  }
  const d = [e, o, c.scale, c.x, c.y, c.w, c.h].join(`
`);
  if (d === Af) {
    Rn.cancel(), dn();
    return;
  }
  Rn.request(d, async (f) => {
    let p;
    try {
      const w = await vi(
        Oo(e, n, c.scale, { region: c, encode: "fast" }),
        f
      ), C = YS(new Uint8Array(await w.slice(0, 24).arrayBuffer()));
      if (C && !nf(C, c.pixels)) {
        Lf();
        return;
      }
      p = URL.createObjectURL(w);
    } catch (w) {
      if (f.aborted || jp(w)) return;
      w instanceof Ge && w.code === "previewTooLarge" ? Af = d : wr(w) ? qt("preview", w) : _1(d, w);
      return;
    }
    const h = document.createElement("img");
    h.id = "canvas-region", h.alt = "", h.draggable = !1, h.src = p;
    const v = await h.decode().then(() => !0, () => !1), g = f.aborted || y.project !== e || !y.document || Bn !== o, b = v && nf({ width: h.naturalWidth, height: h.naturalHeight }, c.pixels);
    if (v && !b && Lf(), g || !b) {
      URL.revokeObjectURL(p);
      return;
    }
    h.style.left = `${c.x / t.width * 100}%`, h.style.top = `${c.y / t.height * 100}%`, h.style.width = `${c.w / t.width * 100}%`, h.style.height = `${c.h / t.height * 100}%`, h.dataset.version = String(n), h.dataset.scale = String(c.scale), h.dataset.region = [c.x, c.y, c.w, c.h].join(",");
    const x = $o;
    $o = { project: e, revision: o, region: c, url: p, image: h }, is = null, hv(), S.canvasImage.after(h), x && (x.image.remove(), URL.revokeObjectURL(x.url));
  }), dn();
}
function _1(e, t) {
  const n = { key: e, count: is?.key === e ? is.count + 1 : 1 };
  n.count === 1 && qt("preview", t);
  const o = js[n.count - 1];
  is = o === void 0 ? null : n, o !== void 0 && window.setTimeout(() => {
    is === n && ho === 0 && Bd();
  }, o);
}
function B1() {
  y.document && eg(y.document.canvas, Ud(S.canvas), Dr()) && F1(), Bd();
}
function It() {
  w1.setSnapshot({
    document: y.document,
    selectedIds: y.selection,
    query: ks,
    history: un,
    dock: Ir,
    thumbnails: V1()
  });
}
let $f = null, Df = null;
function V1() {
  return y.project !== $f && ($f = y.project, Ry(y.project)), !y.project || !y.document || (y.document !== Df && (Df = y.document, Ep()), Ue(De(y.document)).length > Iy) ? null : {
    project: y.project,
    version: Re(y.document),
    canvas: { width: y.document.canvas.width, height: y.document.canvas.height }
  };
}
function Ts(e, t) {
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
function Vd(e, t) {
  let n = t;
  for (; n; ) {
    const o = e.find((r) => r.layer.id === n);
    if (!o || o.layer.transform.flipHorizontal || o.layer.transform.flipVertical) return null;
    n = o.parent;
  }
  return Ts(e, t);
}
function gt() {
  if ($d.reposition(), S.overlay.replaceChildren(), Ps(), !y.document) return;
  const { width: e, height: t } = y.document.canvas, n = Ue(De(y.document)), o = n.flatMap(({ layer: l, parent: d }) => {
    const f = Vd(n, d);
    return f ? [{
      layer: l,
      x: l.transform.x + f.x,
      y: l.transform.y + f.y,
      width: l.transform.width,
      height: l.transform.height
    }] : [];
  });
  for (const l of o) {
    const d = document.createElement("div");
    d.className = "layer-hitbox", d.dataset.id = l.layer.id, d.style.left = `${l.x / e * 100}%`, d.style.top = `${l.y / t * 100}%`, d.style.width = `${l.width / e * 100}%`, d.style.height = `${l.height / t * 100}%`, d.style.transformOrigin = "center", d.style.transform = `rotate(${l.layer.transform.rotation ?? 0}deg)`, d.addEventListener("pointerdown", (f) => {
      f.shiftKey || f.ctrlKey || f.metaKey ? y.selection = y.selection.includes(l.layer.id) ? y.selection.filter((p) => p !== l.layer.id) : [...y.selection, l.layer.id] : y.selection.includes(l.layer.id) || (y.selection = [l.layer.id]), It(), ft(), gt();
    }), d.addEventListener("dblclick", (f) => {
      f.stopPropagation(), l.layer.type === "text" && Or(l.layer);
    }), d.addEventListener("contextmenu", (f) => {
      f.preventDefault(), y.selection.includes(l.layer.id) || (y.selection = [l.layer.id]), It(), ft(), gt(), Is(f.clientX, f.clientY);
    }), E1(d), S.overlay.append(d);
  }
  const r = o.filter(({ layer: l }) => y.selection.includes(l.id));
  if (r.length === 0) return;
  yv(r.map(({ layer: l }) => l.id));
  const s = r.length === 1 ? {
    x: r[0].x,
    y: r[0].y,
    width: r[0].width,
    height: r[0].height
  } : Ed(r.map((l) => ({
    x: l.x,
    y: l.y,
    width: l.width,
    height: l.height,
    rotation: l.layer.transform.rotation ?? 0
  }))), a = document.createElement("div");
  if (a.className = "handle-box", a.style.left = `${s.x / e * 100}%`, a.style.top = `${s.y / t * 100}%`, a.style.width = `${s.width / e * 100}%`, a.style.height = `${s.height / t * 100}%`, a.style.transformOrigin = "center", r.length === 1 && (a.style.transform = `rotate(${r[0]?.layer.transform.rotation ?? 0}deg)`), a.dataset.ids = y.selection.join(","), a.addEventListener("contextmenu", (l) => {
    l.preventDefault(), l.stopPropagation(), Is(l.clientX, l.clientY);
  }), r.every(({ layer: l }) => ut(l))) {
    a.addEventListener("pointerdown", (d) => Oc(d, r, s, "move")), a.addEventListener("dblclick", (d) => {
      d.stopPropagation();
      const f = r.length === 1 && r[0]?.layer.type === "text" ? r[0].layer : null;
      f && Or(f);
    }), vl() || (a.title = u("canvas.resizeUnavailable"));
    for (const d of vl() ? ["nw", "n", "ne", "e", "se", "s", "sw", "w"] : []) {
      const f = document.createElement("button");
      f.type = "button", f.className = `resize-handle handle-${d}`, f.dataset.handle = d, f.dataset.resizeHandle = d, f.setAttribute("aria-label", u("canvas.resizeHandle", { handle: d })), f.title = u("canvas.resizeHelp"), f.setAttribute("aria-description", f.title), f.dataset.i18nAttr = "title:canvas.resizeHelp;aria-description:canvas.resizeHelp", f.addEventListener("pointerdown", (p) => {
        p.stopPropagation(), Oc(p, r, s, "resize", d);
      }), a.append(f);
    }
    const l = document.createElement("button");
    l.type = "button", l.className = "rotation-handle", l.setAttribute("aria-label", u("canvas.rotateSelection")), l.dataset.i18nAttr = "aria-label:canvas.rotateSelection", l.innerHTML = '<i class="ph ph-arrow-clockwise" aria-hidden="true"></i>', l.addEventListener("pointerdown", (d) => {
      d.stopPropagation(), Oc(d, r, s, "rotate");
    }), a.append(l);
  } else
    a.classList.add("guarded"), a.title = r.map(({ layer: l }) => Ar(l)).filter(Boolean).join("; ");
  S.overlay.append(a);
}
let _t = null, ba = null;
const H1 = {
  dimension: "canvas.invalidDimension",
  inset: "canvas.invalidInset",
  side: "canvas.emptySide"
}, ya = {
  margins: { label: "canvas.margins", hint: "canvas.marginsHint", clear: "canvas.clearMargins" },
  bleed: { label: "canvas.bleed", hint: "canvas.bleedHint", clear: "canvas.clearBleed" }
};
function q1(e) {
  const t = kt();
  if (!y.document || !t) return;
  let n = y.document.canvas, o = y.document.assets ?? [];
  const r = de.active?.record.canvasDrafts;
  let s = Tk(r?.get(t.document), n);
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
    ...ir.map((T) => `<fieldset class="canvas-insets" id="canvas-${T}" aria-describedby="canvas-${T}-hint"><legend data-i18n="${ya[T].label}"></legend><p id="canvas-${T}-hint" class="hint" data-i18n="${ya[T].hint}"></p><div id="canvas-${T}-linked-mount"></div><div class="property-grid">${cn.map((F) => `<div class="field" id="canvas-${T}-${F}-mount"></div>`).join("")}</div><div id="canvas-${T}-clear-mount"></div></fieldset>`),
    '<p id="canvas-overtaken" class="hint" role="status" hidden></p>',
    '<p id="canvas-error" class="control-error" role="alert" hidden></p>',
    '<div class="canvas-actions"><div id="canvas-reset-mount"></div><div id="canvas-apply-mount"></div></div>'
  ].join("");
  for (const T of a.querySelectorAll(".canvas-insets [data-i18n]"))
    T.textContent = u(T.dataset.i18n);
  const c = (T) => a.querySelector(`#${T}`), l = (T) => {
    let F = T();
    return Ce.push(() => F()), () => Ul(() => {
      F(), F = T();
    });
  }, d = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map();
  let p = null, h = null;
  const v = (T, F) => {
    T.disabled = !F, F ? T.removeAttribute("data-disabled") : T.setAttribute("data-disabled", "true");
  }, g = (T) => T === "width" ? u("canvas.widthPx") : T === "height" ? u("canvas.heightPx") : u(`canvas.side.${T.split(".")[1]}`);
  for (const T of Qa) {
    const F = `canvas-${T.replace(".", "-")}`;
    Ce.push(Nt(c(`${F}-mount`), {
      id: F,
      label: () => g(T),
      value: Pr(s, n, T),
      type: "number",
      step: "any",
      ...T.includes(".") ? {} : { min: 0 },
      onMount(H) {
        if (d.get(T) === H) return;
        const L = H;
        d.set(T, L), f.set(L, T), D();
      },
      onCommit: () => {
      }
    }));
  }
  const b = { margins: ha(s, n, "margins"), bleed: ha(s, n, "bleed") }, x = {}, w = Object.fromEntries(ir.map((T) => [T, l(() => us(c(`canvas-${T}-linked-mount`), {
    id: `canvas-${T}-linked`,
    label: () => u("canvas.sidesLinked"),
    checked: b[T],
    onChange(F) {
      if (b[T] = F, !F || ha(s, n, T)) return;
      const H = cn.filter((X) => !s.texts[`${T}.${X}`]?.bad), L = [x[T], ...H].find((X) => X && H.includes(X));
      if (!L) return;
      const q = Pr(s, n, `${T}.${L}`);
      for (const X of cn) C(`${T}.${X}`, q);
      V();
    }
  }))]));
  for (const T of ir)
    Ce.push(lt(c(`canvas-${T}-clear-mount`), {
      id: `canvas-${T}-clear`,
      label: () => u(ya[T].clear),
      variant: "subtle",
      onClick() {
        for (const F of cn) C(`${T}.${F}`, "");
        V();
      }
    }));
  function C(T, F) {
    const H = d.get(T);
    H && (H.value = F), lf(s, n, T, F, !1);
  }
  let j = "#ffffff", k = !1;
  const R = () => {
    j = s.background?.color ?? n.background ?? "#ffffff", k = s.background?.transparent ?? n.background == null;
  };
  R();
  const $ = l(() => Tg(c("canvas-background-paint"), {
    id: "canvas-background",
    label: u("common.background"),
    value: j,
    disabled: !1,
    badText: s.badColor,
    onBadText(T) {
      T === void 0 ? delete s.badColor : s.badColor = T, D();
    },
    onCommit(T) {
      j = T, k && (k = !1, z()), il(s, n, j, k), D();
    }
  })), z = l(() => us(c("canvas-transparent-mount"), {
    id: "canvas-transparent",
    label: () => u("canvas.transparentBackground"),
    checked: k,
    onChange(T) {
      k = T, T && s.badColor !== void 0 && (delete s.badColor, $()), il(s, n, j, k), D();
    }
  }));
  let E = n.backgroundImage ?? null;
  const A = l(() => TC(c("canvas-background-image-mount"), {
    assets: o,
    value: E,
    onChange(T) {
      E = T, me(T ? "set canvas background image" : "clear canvas background image", T ? { op: "updateCanvas", backgroundImage: T } : { op: "updateCanvas", clearBackgroundImage: !0 }, void 0, t);
    },
    onUpload(T) {
      Ee("upload canvas background image", async () => {
        So(t);
        const F = await bi(t.project, Xe(t), T), H = {
          op: "updateCanvas",
          backgroundImage: { asset: F.asset.id, fit: E?.fit ?? "fill" }
        }, L = await Yn(t.project, Xe(t), H, F.version);
        be(u("status.editDone", { version: L.version })), L.document ? Qn(L.document) : await Ve();
      });
    }
  })), P = MC(c("canvas-size-anchor-grid"), s.anchor ?? "top-left", !0, (T) => {
    s.anchor = T, D();
  });
  Ce.push(P.destroy);
  const _ = a.querySelector(".canvas-anchor-fieldset"), O = c("canvas-overtaken"), B = c("canvas-error");
  ba?.document === t.document && (B.textContent = ba.message, B.hidden = !1), ba = null, Ce.push(lt(c("canvas-reset-mount"), {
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
  })), Ce.push(lt(c("canvas-apply-mount"), {
    id: "canvas-apply",
    type: "submit",
    label: () => u("canvas.applyChanges"),
    className: "primary",
    disabled: !0,
    onMount: (T) => {
      p = T, D();
    },
    onClick: () => {
    }
  }));
  function D() {
    if (!p || !h || d.size < Qa.length) return;
    for (const [H, L] of d) {
      const q = Ck(s, n, H);
      L.setCustomValidity(q ? u(H1[q]) : "");
    }
    a.querySelector("input[data-paint-solid]")?.setCustomValidity(s.badColor === void 0 ? "" : u("canvas.invalidColor")), _.disabled = !ei(s), P.setState(s.anchor ?? "top-left", !ei(s));
    const T = Ek(s, n).map((H) => {
      if (H === "background") {
        const q = n.background ?? null, X = q === null ? u("canvas.transparentBackground") : typeof q == "string" ? q : u("paint.gradient");
        return `${u("common.background")}: ${X}`;
      }
      return `${H.includes(".") ? `${u(ya[H.split(".")[0]].label)} ` : ""}${g(H)}: ${Nr(n, H) || "–"}`;
    }), F = T.length ? u("canvas.overtaken", { fields: T.join(", ") }) : "";
    O.textContent !== F && (O.textContent = F), O.hidden = !F, v(p, !Rc(s)), v(h, !Rc(s));
  }
  function V() {
    B.hidden = !0, D();
  }
  const I = (T) => {
    const F = T.target, H = F instanceof HTMLInputElement ? f.get(F) : void 0;
    if (H && F instanceof HTMLInputElement) {
      (T.type === "input" || !s.texts[H]?.bad) && lf(s, n, H, F.value, F.validity.badInput);
      const L = ir.find((q) => H.startsWith(`${q}.`));
      if (L && T.type === "input" && (x[L] = H.split(".")[1]), L && b[L] && T.type === "input" && !F.validity.badInput)
        for (const q of cn) `${L}.${q}` !== H && C(`${L}.${q}`, F.value);
    }
    V();
  };
  a.addEventListener("input", I), a.addEventListener("change", I), a.addEventListener("reset", (T) => {
    T.preventDefault();
    const F = s.badColor !== void 0;
    s = al(), B.hidden = !0, F && $(), y.document?.id === t.document && M(y.document), d.get("width")?.focus();
  }), a.addEventListener("submit", (T) => {
    if (T.preventDefault(), D(), !p || p.disabled || !a.reportValidity()) return;
    const F = Nk(s, n);
    if (F) {
      B.textContent = u(
        F.axis === "width" ? "canvas.noSafeWidth" : "canvas.noSafeHeight",
        { total: ge(F.total), size: ge(F.size) }
      ), B.hidden = !1;
      return;
    }
    const H = s, L = Object.keys(H.texts).length > 0;
    s = al(), D(), N(), me("update canvas", (q) => vg(H, q.canvas), (q) => {
      const ne = Zn(t) && _t?.target.document === t.document;
      ne && _t.keep(), r?.set(t.document, Pk(H, r.get(t.document))), ne && (L && q instanceof Ge && wr(q) && (ba = { document: t.document, message: Wr(q) }), _t = null, ft());
    }, t, (q, X) => JSON.stringify(q.canvas) === JSON.stringify(X.canvas));
  });
  function N() {
    Rc(s) ? r?.delete(t.document) : r?.set(t.document, structuredClone(s));
  }
  function M(T) {
    const F = { color: j, transparent: k }, H = n;
    n = T.canvas, gg(s, n);
    for (const [q, X] of d) {
      const ne = Nr(n, q);
      !s.texts[q] && (X.value !== ne || X.validity.badInput) && (X.value = ne);
    }
    for (const q of ir) {
      const X = ha(s, n, q), ne = cn.some((se) => s.texts[`${q}.${se}`]);
      X === b[q] || X && (ne || JSON.stringify(H[q]) === JSON.stringify(n[q])) || (b[q] = X, w[q]());
    }
    R(), !Dc(F.color, j) && !a.querySelector("[data-unapplied-paint]") && $(), F.transparent !== k && z();
    const L = n.backgroundImage ?? null;
    (!Dc(L, E) || !Dc(o, T.assets ?? [])) && (E = L, o = T.assets ?? [], A()), D();
  }
  _t = { target: t, form: a, follow: M, keep: N }, D(), e.append(a);
}
function vr(e, t) {
  const n = d1(
    e,
    t,
    !["Clip and mirror", "Appearance", "Effects", "Presets", "Slots"].includes(t)
  );
  return gv.push(n.destroy), n.body;
}
const mv = [], Ce = [], gv = [];
let uo = 0;
function $c(e, t, n, o, r, s, a, c, l = !1) {
  Ce.push(Tg(e, { id: t, label: n, value: o, disabled: r, onCommit: s, className: a, clear: c, compact: l }));
}
function Dc(e, t) {
  return JSON.stringify(e) === JSON.stringify(t);
}
function zf(e, t) {
  const n = sk({ store: () => co }, (o) => {
    me("change font", { op: "update", id: e.id, fontFamily: o });
  });
  return mv.push(n), n.setFamily(e.fontFamily), n.setDisabled(t), n;
}
let Of = "";
function U1(e) {
  const t = e.map((n) => n.id).join(",");
  t !== Of && e.length === 1 && e[0]?.type === "text" && (ko("properties"), window.matchMedia("(max-width: 720px)").matches && !br() && Cn(!0)), Of = t;
}
function ft() {
  Ul(W1);
}
function W1() {
  _t?.keep(), _t = null;
  for (const P of mv.splice(0)) P.destroy();
  for (const P of Ce.splice(0)) P();
  for (const P of gv.splice(0)) P();
  rl(S.inspector), rl(S.advancedInspector), S.inspector.replaceChildren(), S.advancedInspector.replaceChildren();
  let e = S.advancedInspector;
  const t = (P) => (e = vr(S.advancedInspector, P), e), n = Jt(), o = n.length === 1 ? n[0] ?? null : null;
  U1(n);
  const r = n.map((P) => P.id).join(",");
  if (r !== Ef && (oo.clear(), Ef = r), S.deleteLayer.disabled = n.length === 0 || n.some((P) => !ut(P)), S.groupLayers.disabled = n.length < 2 || n.some((P) => !ut(P)), Gd(n), S.inspector.hidden = n.length === 0, $d.set(n.length ? Yd(n) : [], n.some((P) => !!P.protected)), n.length === 0) {
    const P = document.createElement("p");
    if (P.className = "empty-panel-copy", P.dataset.i18n = y.document ? "editor.setCanvasHint" : "editor.openProjectHint", P.textContent = u(y.document ? "editor.setCanvasHint" : "editor.openProjectHint"), e.append(P), y.document) {
      const _ = vr(S.advancedInspector, "Canvas");
      q1(_);
      const O = kt();
      O && Ce.push(Zk(vr(S.advancedInspector, "Guides"), (B) => {
        const D = rv(B, O);
        return D && xg(D);
      }));
    }
    return;
  }
  const s = n.some((P) => !ut(P));
  let a = 0;
  const c = (P, _, O, B = s, D = "toolbar-action", V, I = !1) => {
    const N = document.createElement("span");
    return N.className = "inspector-button-host", N.style.display = "contents", Ce.push(lt(N, {
      id: `inspector-action-${++a}`,
      label: () => u(P),
      icon: _,
      className: D,
      iconOnly: I,
      tooltip: !0,
      disabled: B,
      onMount(M) {
        V?.(M);
      },
      onClick: O
    })), N;
  };
  if (o?.type === "text") {
    const P = document.createElement("label");
    P.className = "toolbar-field toolbar-font", P.append(Cf("editor.fontFamily")), P.firstElementChild?.classList.add("sr-only");
    const _ = zf(o, s);
    P.append(_.root), S.inspector.append(P);
    const O = document.createElement("span");
    O.className = "toolbar-field toolbar-number", Ce.push(Nt(O, {
      id: "toolbar-font-size",
      label: () => u("editor.fontSize"),
      title: () => u("editor.fontSize"),
      value: String(o.fontSize),
      type: "number",
      size: "xs",
      min: 1,
      disabled: s,
      className: "toolbar-font-size",
      onCommit: (V) => {
        me("change font size", {
          op: "update",
          id: o.id,
          fontSize: Number(V)
        });
      }
    })), S.inspector.append(O);
    const B = document.createElement("div");
    B.className = "toolbar-paint", $c(
      B,
      "text-color",
      u("editor.textColour"),
      o.color ?? "#000000",
      s,
      (V) => {
        me("change colour", { op: "update", id: o.id, color: V });
      },
      "toolbar-colour",
      void 0,
      !0
    ), S.inspector.append(B);
    for (const [V, I] of [
      ["left", "ph-text-align-left"],
      ["center", "ph-text-align-center"],
      ["right", "ph-text-align-right"],
      ["justify", "ph-text-align-justify"]
    ]) {
      const N = {
        left: "editor.alignLeft",
        center: "editor.alignCenter",
        right: "editor.alignRight",
        justify: "editor.alignJustify"
      }[V], M = c(N, I, () => {
        me(`align text ${V}`, { op: "update", id: o.id, align: V });
      }, s, "icon-button toolbar-icon", (T) => {
        const F = (o.align ?? "left") === V;
        T.dataset.textAlign = V, T.classList.toggle("selected", F), T.setAttribute("aria-pressed", String(F));
      }, !0);
      S.inspector.append(M);
    }
    const D = document.createElement("span");
    D.className = "toolbar-divider", S.inspector.append(D);
  } else {
    const P = document.createElement("span");
    P.className = "selection-label", n.length === 1 ? P.textContent = o?.type ?? u("editor.layerGeneric") : (P.dataset.i18nCount = "editor.layerCount", P.dataset.count = String(n.length), P.textContent = Ke("editor.layerCount", n.length)), S.inspector.append(P);
  }
  const l = n.map((P) => P.id);
  if (S.inspector.append(
    c("editor.centreHorizontally", "ph-align-center-horizontal", () => {
      me("centre horizontally", { op: "centerOnCanvas", ids: l, axis: "horizontal" });
    }, s, "toolbar-action toolbar-compact"),
    c("editor.centreVertically", "ph-align-center-vertical", () => {
      me("centre vertically", { op: "centerOnCanvas", ids: l, axis: "vertical" });
    }, s, "toolbar-action toolbar-compact"),
    c("position.title", "ph-bounding-box", () => Kn(), !1, "toolbar-action position-button")
  ), l.length > 1 && S.inspector.append(c("layers.groupButton", "ph-stack", () => {
    me("group", { op: "group", ids: l });
  })), S.inspector.append(c("editor.duplicate", "ph-copy", () => {
    Tt("duplicate", l.map((P) => ({ op: "duplicate", id: P })));
  })), !o) {
    const P = document.createElement("p");
    P.className = "empty-panel-copy";
    const _ = n.filter((B) => B.type === "text"), O = _.length > 1 && new Set(_.map((B) => B.fontFamily)).size > 1;
    P.dataset.i18n = O ? "properties.mixedFonts" : "editor.selectionCountHint", P.textContent = O ? u("properties.mixedFonts") : u("editor.selectionCountHint", { count: n.length }), e.append(P);
    return;
  }
  const d = Ar(o);
  if (d) {
    const P = document.createElement("p");
    P.className = "guarded-note", P.textContent = d, e.append(P);
  }
  const f = (P, _, O, B = "number", D, V, I = !1) => {
    const N = document.createElement("div");
    N.className = "field", Ce.push(Nt(N, {
      id: V ?? `field-${P.replaceAll(".", "-")}`,
      label: () => u(P),
      value: _,
      type: B,
      className: V,
      disabled: d !== null || I,
      list: D,
      scrub: P === "properties.fontSize" ? { min: 1 } : P === "properties.cornerRadius" || P === "properties.clipRadius" ? { min: 0 } : void 0,
      onCommit(M) {
        if (M === _) return;
        const T = O(M);
        T && me(`change ${u(P)}`, T);
      }
    })), e.append(N);
  }, p = (P, _, O, B, D, V = !1) => {
    const I = document.createElement("div");
    I.className = "field", Ce.push(Nt(I, {
      id: _,
      label: () => u(P),
      value: O,
      className: _,
      disabled: d !== null || V,
      options: B,
      onCommit: D
    })), e.append(I);
  }, h = (P, _, O, B, D) => {
    const V = document.createElement("div");
    V.className = "field paint-field", $c(
      V,
      _,
      u(P),
      O,
      d !== null,
      (I) => {
        me(`change ${u(P)}`, B(I));
      },
      _,
      D ? {
        label: u("canvas.none"),
        className: D.className,
        title: u("canvas.removeColor", { label: u(P).toLowerCase() }),
        disabled: D.disabled,
        onClear: D.onClear
      } : void 0
    ), e.append(V);
  };
  if (o.type === "text") {
    e = t("Typography");
    const P = document.createElement("span");
    P.style.display = "contents", Ce.push(lt(P, {
      id: "edit-layer-text",
      label: () => u("canvas.editText"),
      icon: "ph-pencil-simple",
      className: "wide-action edit-text-button",
      disabled: d !== null,
      onClick: () => Or(o)
    })), e.append(P);
    const _ = co.families.includes(o.fontFamily), O = document.createElement("div");
    O.className = "current-font-summary";
    const B = document.createElement("strong");
    B.className = "current-font-family", B.textContent = o.fontFamily;
    const D = document.createElement("span");
    if (D.className = "current-font-face", D.textContent = `${o.fontWeight ?? 400} · ${o.fontStyle ?? "normal"} · ${o.fontSize} px`, O.append(B, D), _) {
      const L = document.createElement("span");
      L.className = "current-font-specimen";
      const q = co.faces.find(
        (X) => X.family === o.fontFamily && X.weight === (o.fontWeight ?? 400) && X.style === (o.fontStyle ?? "normal")
      );
      if (q)
        rg(L, q);
      else {
        const X = document.createElement("span");
        X.className = "font-specimen-status", X.textContent = u("fonts.previewUnavailable"), L.append(X);
      }
      O.append(L);
    } else {
      const L = document.createElement("p");
      L.className = "current-font-status", L.dataset.i18n = "properties.fontMissing", L.textContent = u("properties.fontMissing");
      const q = document.createElement("span");
      q.style.display = "contents", Ce.push(lt(q, {
        id: "install-fonts",
        label: () => u("fonts.installFonts"),
        className: "small",
        onClick: () => {
          Ee("fonts", () => Vo(!0));
        }
      })), O.append(L, q);
    }
    e.append(O);
    const V = document.createElement("label");
    V.className = "field", V.append(Cf("properties.font"));
    const I = zf(o, d !== null);
    V.append(I.root), e.append(V), f("properties.fontSize", String(o.fontSize), (L) => ({ op: "update", id: o.id, fontSize: Number(L) })), f("properties.lineHeight", String(o.lineHeight ?? 1.2), (L) => ({ op: "update", id: o.id, lineHeight: Number(L) })), f("properties.paragraphSpacing", String(o.paragraphSpacing ?? 0), (L) => ({ op: "update", id: o.id, paragraphSpacing: Number(L) }));
    const N = sg(o.fontFamily, co.faces);
    if (N.length) {
      const L = o.fontWeight ?? 400, q = o.fontStyle ?? "normal", X = [.../* @__PURE__ */ new Set([
        ...N.filter((ne) => ne.style === q).map((ne) => ne.weight),
        L
      ])].sort((ne, se) => ne - se);
      p(
        "properties.weight",
        "font-weight",
        String(L),
        X.map((ne) => ({ value: String(ne), label: String(ne) })),
        (ne) => {
          me("change Weight", { op: "update", id: o.id, fontWeight: Number(ne) });
        }
      );
    } else
      f("properties.weight", String(o.fontWeight ?? 400), (L) => ({ op: "update", id: o.id, fontWeight: Number(L) }));
    f("properties.letterSpacing", String(o.letterSpacing ?? 0), (L) => ({ op: "update", id: o.id, letterSpacing: Number(L) }));
    const M = o.fontStyle ?? "normal", T = o.fontWeight ?? 400, F = N.filter((L) => L.weight === T).map((L) => L.style === "oblique" ? "italic" : L.style), H = N.length ? [.../* @__PURE__ */ new Set([...F, M])] : [M];
    if (p(
      "properties.style",
      "font-style",
      o.fontStyle ?? "normal",
      H.map((L) => ({ value: L, label: L })),
      (L) => {
        me("change font style", { op: "update", id: o.id, fontStyle: L });
      }
    ), p(
      "properties.verticalAlign",
      "vertical-align",
      o.verticalAlign ?? "top",
      ["top", "middle", "bottom"].map((L) => ({ value: L, label: L })),
      (L) => {
        me("change vertical align", { op: "update", id: o.id, verticalAlign: L });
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
      (L) => ({ op: "update", id: o.id, stroke: { color: L, width: o.stroke?.width ?? 1 } }),
      { className: "text-stroke-none", disabled: !o.stroke, onClear: () => {
        me("clear text stroke", { op: "update", id: o.id, stroke: null });
      } }
    ), f("properties.strokeWidth", String(o.stroke?.width ?? 1), (L) => ({ op: "update", id: o.id, stroke: { color: o.stroke?.color ?? "#000000", width: Number(L) } })), y.project && y.document) {
      const L = Bf(y.project, y.document, o), q = document.createElement("div");
      e.append(q), Ce.push(EC(q, {
        capture: L,
        layer: o,
        drafts: Rr,
        disabled: d !== null,
        fonts: { store: () => co },
        submit: tE,
        reload: async () => {
          const X = await Rt.outcome("reload runs", async () => {
            if (y.project !== L.project || y.document?.id !== L.document) throw new Error(u("runs.notSent"));
            const ne = await $s(L.project, Xe(L));
            if (y.project !== L.project || y.document?.id !== L.document) throw new Error(u("runs.notSent"));
            const se = Ue(De(ne)).find((ue) => ue.layer.id === L.layer)?.layer;
            if (!se || se.type !== "text") throw new Error(u("runs.notSent"));
            Rr.set(Zi(L), Ig(Bf(L.project, ne, se))), Qn(ne);
          });
          return X.status === "refused" ? String(X.error) : null;
        }
      }));
    }
  }
  t("Transform");
  const v = document.createElement("div");
  v.className = "property-grid";
  const g = (P, _, O) => {
    const B = `transform-${P.split(".").at(-1)}`, D = document.createElement("div");
    D.className = "field", Ce.push(Nt(D, {
      id: B,
      label: () => u(P),
      value: _,
      type: "number",
      scrub: P === "properties.opacity" ? { min: 0, max: 1, step: 0.01 } : P === "properties.width" || P === "properties.height" ? { min: 1 } : {},
      className: B,
      disabled: d !== null,
      onCommit(V) {
        const I = O(V);
        I && me(`change ${u(P)}`, I);
      }
    })), v.append(D);
  }, b = o.transform;
  if (g("properties.x", String(b.x), (P) => Ff(o, Number(P), b.y)), g("properties.y", String(b.y), (P) => Ff(o, b.x, Number(P))), g("properties.width", String(b.width), (P) => _f(o, Number(P), b.height)), g("properties.height", String(b.height), (P) => _f(o, b.width, Number(P))), g("properties.rotation", String(b.rotation ?? 0), (P) => ({ op: "rotate", id: o.id, degrees: Number(P) })), g("properties.opacity", String(o.opacity ?? 1), (P) => ({ op: "update", id: o.id, opacity: Number(P) })), e.append(v), (o.type === "image" || o.type === "svg") && (e = t("Media"), p(
    "properties.fit",
    "layer-fit",
    o.fit ?? "fill",
    My.map((P) => ({ value: P, label: P })),
    (P) => {
      me("change fit", { op: "update", id: o.id, fit: P });
    }
  ), o.type === "image")) {
    const P = y1(o), _ = x1(o), O = _?.width ?? null, B = _?.height ?? null, D = typeof O == "number" && O > 0 && typeof B == "number" && B > 0, V = document.createElement("p");
    V.className = "hint";
    const I = D ? "canvas.cropAvailableHint" : "canvas.cropUnavailableHint";
    V.dataset.i18n = I, V.textContent = u(I), e.append(V);
    const N = P ?? { x: 0, y: 0, width: O ?? 0, height: B ?? 0 }, M = (L, q, X, ne) => {
      f(L, String(X), (se) => ne(Number(se)), "number", void 0, q, !D);
    }, T = (L) => !Number.isFinite(L.x) || !Number.isFinite(L.y) || !(L.width > 0) || !(L.height > 0) ? null : { op: "update", id: o.id, crop: L };
    M("canvas.cropX", "crop-x", N.x, (L) => T({ ...N, x: L })), M("canvas.cropY", "crop-y", N.y, (L) => T({ ...N, y: L })), M("canvas.cropWidth", "crop-width", N.width, (L) => T({ ...N, width: L })), M("canvas.cropHeight", "crop-height", N.height, (L) => T({ ...N, height: L }));
    const F = document.createElement("div");
    F.className = "field";
    const H = document.createElement("span");
    H.style.display = "contents", Ce.push(lt(H, {
      id: "clear-image-crop",
      label: () => u("canvas.clearCrop"),
      title: () => u("canvas.wholeImage"),
      className: "small crop-clear",
      disabled: d !== null || P === null,
      onClick: () => {
        me("clear crop", { op: "update", id: o.id, crop: null });
      }
    })), F.append(H), e.append(F);
  }
  const x = fy(o);
  if (x) {
    e = t("Generated");
    const P = document.createElement("p");
    if (P.className = "hint", P.dataset.i18n = "generated.inspectorHint", P.textContent = u("generated.inspectorHint"), e.append(P), x.kind === "chart") {
      const B = typeof x.spec.type == "string" ? x.spec.type : "bar";
      p(
        "generated.chartType",
        "generated-layer-chart-type",
        B,
        sp.map((D) => ({ value: D, label: u(ug[D]) })),
        (D) => {
          D !== B && Ws("change chart type", async (V, I) => {
            const N = await pu(
              V.project,
              Xe(V),
              o.id,
              { chartType: D },
              Re(I)
            );
            be(u("generated.regeneratedVersion", { version: N.version })), await Ve();
          });
        }
      );
    }
    const _ = document.createElement("div");
    _.className = "field";
    const O = document.createElement("span");
    O.style.display = "contents", Ce.push(lt(O, {
      id: "generated-layer-replace-spec",
      label: () => u("generated.replaceSpec"),
      title: () => u("generated.replaceSpecTitle"),
      className: "small",
      disabled: d !== null,
      onClick: () => {
        const B = kt();
        B && Bg.replace(x.kind, x.spec, (D) => _v("replace generated spec", async () => {
          const V = So(B);
          if (!("spec" in D)) return;
          const I = await pu(
            B.project,
            Xe(B),
            o.id,
            { spec: D.spec },
            Re(V)
          );
          be(u("generated.regeneratedVersion", { version: I.version })), await Ve();
        }));
      }
    })), _.append(O), e.append(_);
  }
  if (o.type === "shape") {
    e = t("Shape");
    const P = Al(o), _ = o.stroke?.color ?? Og, O = o.stroke?.width ?? Fg, B = (L, q, X, ne, se, ue) => {
      const fe = document.createElement("div");
      fe.className = "field shape-field";
      const Ne = document.createElement("span");
      Ne.dataset.i18n = L, Ne.textContent = u(L);
      const te = document.createElement("span");
      te.className = "shape-paint", $c(
        te,
        q,
        u(L),
        X,
        d !== null,
        (G) => {
          me(`change ${u(L)}`, se(G));
        },
        q,
        {
          label: u("canvas.none"),
          className: `small ${q}-none`,
          title: u("canvas.removeColor", { label: u(L).toLowerCase() }),
          disabled: !ne,
          onClear: () => {
            me(`clear ${u(L)}`, ue());
          }
        }
      ), ne || (te.title = u("canvas.noColor", { label: u(L).toLowerCase() })), fe.append(Ne, te), e.append(fe);
    };
    B(
      "properties.fill",
      "shape-fill",
      o.fill ?? Ad,
      !!o.fill,
      (L) => ({ op: "update", id: o.id, fill: L }),
      () => ({ op: "update", id: o.id, fill: null })
    ), B(
      "properties.stroke",
      "shape-stroke",
      _,
      !!o.stroke,
      (L) => ({ op: "update", id: o.id, stroke: { color: L, width: O } }),
      () => ({ op: "update", id: o.id, stroke: null })
    ), f(
      "properties.strokeWidth",
      String(O),
      (L) => ({
        op: "update",
        id: o.id,
        stroke: { color: _, width: Number(L) }
      }),
      "number",
      void 0,
      "shape-stroke-width"
    ), P === "rect" && f(
      "properties.cornerRadius",
      String(py(o)),
      (L) => ({ op: "update", id: o.id, cornerRadius: Number(L) }),
      "number",
      void 0,
      "shape-corner-radius"
    );
    const D = (L, q) => {
      const X = oo.get(q);
      if (!X) return;
      const ne = document.createElement("span");
      ne.className = `control-error ${q}-note`, ne.textContent = X, L.append(ne);
    }, V = (L) => (q) => {
      oo.set(
        L,
        q instanceof Ge ? Wr(q) : String(q)
      ), ft();
    }, I = document.createElement("div");
    I.className = "field shape-field shape-path";
    const N = o.shape, M = P === "path" && typeof N.d == "string" ? N.d : "";
    Ce.push(Nt(I, {
      id: "shape-path-d",
      label: () => u("canvas.pathData"),
      type: "textarea",
      value: M,
      className: "shape-path-d",
      rows: 3,
      maxLength: 2048,
      disabled: d !== null,
      onCommit: (L) => {
        const q = L.trim();
        !q || q === M || (oo.delete("path-d"), me("set path data", {
          op: "update",
          id: o.id,
          shape: { kind: "path", d: q }
        }, V("path-d")));
      }
    })), D(I, "path-d"), e.append(I);
    const T = document.createElement("div");
    T.className = "field shape-field shape-dash-row";
    const F = (o.stroke?.dashArray ?? []).join(", ");
    Ce.push(Nt(T, {
      id: "shape-dash",
      label: () => u("canvas.dashPattern"),
      type: "text",
      value: F,
      className: "shape-dash",
      placeholder: u("canvas.dashExample"),
      disabled: d !== null,
      onCommit: (L) => {
        const q = L.trim();
        oo.delete("dash");
        const X = q ? q.split(",").map((se) => Number(se.trim())) : [];
        if (X.some((se) => !Number.isFinite(se) || se <= 0)) {
          oo.set("dash", u("canvas.dashPositiveError")), ft();
          return;
        }
        if (X.length > fu) {
          oo.set("dash", u("canvas.dashMaxError", { count: fu })), ft();
          return;
        }
        const ne = {
          ...o.stroke ?? { color: _, width: O },
          dashArray: X.length ? X : null
        };
        me("change dash pattern", { op: "update", id: o.id, stroke: ne }, V("dash"));
      }
    })), D(T, "dash"), e.append(T);
    const H = (L, q, X, ne) => {
      const se = o.stroke?.[X], ue = typeof se == "string" ? se : null, fe = ue && !ne.includes(ue) ? [...ne, ue] : [...ne];
      p(L, q, ue ?? ne[0] ?? "", fe.map((Ne) => ({ value: Ne, label: Ne })), (Ne) => {
        const te = {
          ...o.stroke ?? { color: _, width: O },
          [X]: Ne
        };
        me(`change ${u(L).toLowerCase()}`, { op: "update", id: o.id, stroke: te });
      });
    };
    if (H("properties.lineCap", "shape-stroke-cap", "lineCap", ["butt", "round", "square"]), H("properties.lineJoin", "shape-stroke-join", "lineJoin", ["miter", "round", "bevel"]), P === "line") {
      const L = (q, X, ne) => {
        const se = N[ne], ue = typeof se == "string" && se !== "none" && !["arrow", "circle"].includes(se) ? ["none", "arrow", "circle", se] : ["none", "arrow", "circle"];
        p(
          q,
          X,
          typeof se == "string" ? se : "none",
          ue.map((fe) => ({ value: fe, label: fe })),
          (fe) => {
            me(`change ${u(q).toLowerCase()}`, {
              op: "update",
              id: o.id,
              [ne]: fe
            });
          }
        );
      };
      L("properties.markerStart", "shape-marker-start", "markerStart"), L("properties.markerEnd", "shape-marker-end", "markerEnd");
    }
  }
  e = t("Clip and mirror");
  const w = b1(o), C = [...v1];
  w && !C.includes(w) && C.push(w), p("properties.clip", "clip-shape", w ?? "none", ["none", ...C].map((P) => ({ value: P, label: P })), (P) => {
    if (P === (w ?? "none")) return;
    const _ = P === "none" ? null : P === "rect" ? { shape: "rect", cornerRadius: kf(o) } : { shape: P };
    me("change clip", { op: "update", id: o.id, clip: _ });
  }), w === "rect" && f(
    "properties.clipRadius",
    String(kf(o)),
    (P) => ({
      op: "update",
      id: o.id,
      clip: { shape: "rect", cornerRadius: Number(P) }
    }),
    "number",
    void 0,
    "clip-radius"
  );
  const j = document.createElement("div");
  j.className = "property-flags";
  const k = (P, _, O, B) => {
    const D = document.createElement("div");
    D.className = "field checkbox", Ce.push(us(D, {
      id: _,
      label: () => u(P),
      checked: B,
      disabled: d !== null,
      className: _,
      onChange: (V) => {
        me(u(P).toLowerCase(), { op: "update", id: o.id, [O]: V });
      }
    })), j.append(D);
  };
  k("properties.flipHorizontal", "flip-horizontal", "flipHorizontal", o.transform.flipHorizontal ?? !1), k("properties.flipVertical", "flip-vertical", "flipVertical", o.transform.flipVertical ?? !1), e.append(j), e = t("Appearance");
  const R = o.blendMode ?? "normal", $ = (P) => {
    me("change blend mode", { op: "update", id: o.id, blendMode: P });
  };
  p(
    "properties.blendMode",
    "blend-mode",
    R,
    fp.map((P) => ({ value: P, label: () => u(`blend.${P}`) })),
    $
  ), Ce.push(Mg(e, {
    kind: "blend",
    current: R,
    disabled: d !== null,
    choose: $
  })), K1(S.advancedInspector, o, d !== null), G1(S.advancedInspector, o, d !== null), Y1(S.advancedInspector, o);
  const z = document.createElement("div");
  z.className = "property-flags";
  const E = document.createElement("div");
  E.className = "field checkbox", Ce.push(us(E, {
    id: "layer-visible",
    label: () => u("properties.visible"),
    checked: o.visible ?? !0,
    disabled: d !== null,
    onChange: (P) => {
      me("show/hide", { op: "setVisible", id: o.id, visible: P });
    }
  }));
  const A = document.createElement("div");
  A.className = "field checkbox", Ce.push(us(A, {
    id: "layer-locked",
    label: () => u("properties.locked"),
    checked: o.locked ?? !1,
    disabled: Ar(o, !0) !== null,
    onChange: (P) => {
      me(P ? "lock layer" : "unlock layer", { op: "setLocked", id: o.id, locked: P });
    }
  })), z.append(E, A), e.append(z);
}
function zc(e) {
  const t = ds.find((n) => n === e);
  return t ? u(`effects.${t}`) : e.replace(/([A-Z])/g, " $1").replace(/^./, (n) => n.toUpperCase());
}
function K1(e, t, n) {
  const o = t.effects ?? [], r = vr(e, "Effects"), s = (p) => {
    me("effects", { op: "update", id: t.id, effects: p });
  };
  for (const [p, h] of o.entries()) {
    const v = document.createElement("div");
    v.className = "effect-row", v.dataset.effect = h.type;
    const g = document.createElement("span");
    g.className = "effect-name", g.textContent = zc(h.type), ds.some((j) => j === h.type) && (g.dataset.i18n = `effects.${h.type}`), v.append(g);
    const b = vy(h);
    b.length > 1 && v.classList.add("multi");
    const x = (j) => {
      const k = document.createElement("span");
      k.className = "effect-input-host";
      const R = `effect-${t.id}-${p}-${j.name}`;
      return Ce.push(Nt(k, {
        id: R,
        label: () => `${zc(h.type)} ${j.name === "degrees" ? u("effects.degrees") : h.type === "invert" && j.name === "amount" ? u("effects.amount") : j.name}`,
        value: String(j.value),
        type: j.kind === "color" ? "text" : "number",
        step: j.kind === "number" ? j.name === "degrees" ? "1" : "0.05" : void 0,
        disabled: n,
        onMount: ($) => {
          $.dataset.field = j.name;
        },
        onCommit: ($) => {
          const z = j.kind === "color" ? $.trim() : Number($);
          typeof z == "number" && !Number.isFinite(z) || z !== j.value && s(o.map((E, A) => A === p ? { ...E, [j.name]: z } : E));
        }
      })), k;
    };
    if (b.length === 1 && b[0])
      v.append(x(b[0]));
    else if (b.length > 1) {
      const j = document.createElement("span");
      j.className = "effect-fields";
      for (const k of b) {
        const R = document.createElement("label");
        R.className = "effect-field";
        const $ = document.createElement("span");
        $.textContent = k.name, R.append($, x(k)), j.append(R);
      }
      v.append(j);
    }
    const w = (j) => {
      const k = [...o], R = k[p], $ = k[j];
      !R || !$ || (k[p] = $, k[j] = R, s(k));
    }, C = (j, k, R, $, z) => {
      const E = document.createElement("span");
      return E.style.display = "contents", Ce.push(lt(E, {
        id: `effect-action-${t.id}-${p}-${j}`,
        className: j,
        label: k,
        title: k,
        icon: R,
        disabled: $,
        onClick: z
      })), E;
    };
    v.append(
      C("small effect-up", u("effects.moveUp", { effect: h.type }), "ph-arrow-up", n || p === 0, () => w(p - 1)),
      C("small effect-down", u("effects.moveDown", { effect: h.type }), "ph-arrow-down", n || p === o.length - 1, () => w(p + 1)),
      C("small effect-remove", u("effects.remove"), "ph-trash", n, () => s(o.filter((j, k) => k !== p)))
    ), r.append(v);
  }
  const a = document.createElement("div");
  a.className = "effect-add-row";
  const c = (p) => s([...o, ky(p)]);
  let l = ds[0] ?? "brightness";
  const d = document.createElement("span");
  Ce.push(Nt(d, {
    id: `effect-chooser-${t.id}`,
    label: () => u("effects.choose"),
    value: l,
    className: "effect-chooser",
    disabled: n,
    options: ds.map((p) => ({ value: p, label: () => zc(p) })),
    onCommit: (p) => {
      l = p;
    }
  }));
  const f = document.createElement("span");
  f.style.display = "contents", Ce.push(lt(f, {
    id: `effect-add-${t.id}`,
    className: "effect-add",
    icon: "ph-plus",
    label: () => u("effects.add"),
    disabled: n,
    onClick: () => {
      const p = S.advancedInspector.querySelector(".effect-chooser");
      p && (l = p.value), c(l);
    }
  })), a.append(d, f), r.append(a), Ce.push(Mg(r, { kind: "effects", disabled: n, choose: c }));
}
function G1(e, t, n) {
  const o = vr(e, "Presets");
  if (y.presets.length === 0) {
    const a = document.createElement("p");
    a.className = "hint", a.dataset.i18n = "presets.none", a.textContent = u("presets.none"), o.append(a);
  }
  for (const a of y.presets) {
    const c = document.createElement("div");
    c.className = "preset-row";
    const l = document.createElement("span");
    l.className = "effect-name", l.textContent = a.name, a.description && (l.title = a.description), c.append(l);
    const d = document.createElement("span");
    d.style.display = "contents", Ce.push(lt(d, {
      id: `preset-apply-${++uo}`,
      label: () => u("common.apply"),
      className: "small",
      disabled: n,
      onClick: () => {
        me(`apply ${a.name}`, {
          op: "applyPreset",
          id: t.id,
          preset: a.name
        });
      }
    })), c.append(d);
    const f = document.createElement("span");
    f.style.display = "contents", Ce.push(lt(f, {
      id: `preset-remove-${++uo}`,
      label: () => u("common.delete"),
      className: "small",
      onClick: () => {
        me(`delete ${a.name}`, {
          op: "deletePreset",
          name: a.name
        });
      }
    })), c.append(f), o.append(c);
  }
  const r = document.createElement("div");
  r.className = "inspector-add-row";
  const s = document.createElement("span");
  s.style.display = "contents", Ce.push(lt(s, {
    id: `preset-save-${++uo}`,
    label: () => u("presets.saveStyle"),
    onClick: () => {
      const a = kt();
      Us("presets.saveTitle", "presets.name", "presets.saveButton", (c) => {
        me(`define ${c}`, {
          op: "definePreset",
          preset: { name: c, properties: Ay(t) }
        }, void 0, a);
      });
    }
  })), r.append(s), o.append(r);
}
function Y1(e, t) {
  const n = vr(e, "Slots");
  for (const c of y.slots) {
    const l = document.createElement("div");
    l.className = "slot-row";
    const d = document.createElement("span");
    d.className = "effect-name", d.textContent = `${c.name}${c.required ? " *" : ""}`, d.title = c.description ?? `${c.kind ?? "text"} → ${c.layer}`, c.layer === t.id && d.classList.add("slot-on-this-layer"), l.append(d);
    const f = document.createElement("span");
    f.style.display = "contents", Ce.push(lt(f, {
      id: `slot-edit-${++uo}`,
      label: () => u("common.edit"),
      className: "small slot-edit",
      title: () => u("slots.editHint", { name: c.name }),
      onMount(h) {
        h.dataset.slot = c.name, h.dataset.slotName = c.name;
      },
      onClick: () => X1(l, c)
    })), l.append(f);
    const p = document.createElement("span");
    p.style.display = "contents", Ce.push(lt(p, {
      id: `slot-remove-${++uo}`,
      label: () => u("common.remove"),
      className: "small",
      onClick: () => {
        me(`remove slot ${c.name}`, {
          op: "removeSlot",
          name: c.name
        });
      }
    })), l.append(p), n.append(l);
  }
  const o = document.createElement("div");
  o.className = "inspector-add-row";
  let r = t.type === "image" ? "image" : "text";
  const s = document.createElement("span");
  s.style.display = "contents", Ce.push(Nt(s, {
    id: `slot-kind-${++uo}`,
    label: () => u("slots.kind"),
    value: r,
    className: "slot-kind-select",
    options: ["text", "image", "color"].map((c) => ({ value: c, label: c })),
    onCommit: (c) => {
      r = c;
    }
  }));
  const a = document.createElement("span");
  a.style.display = "contents", Ce.push(lt(a, {
    id: `slot-offer-${++uo}`,
    label: () => u("slots.offer"),
    onClick: () => {
      const c = kt();
      Us("slots.createTitle", "slots.name", "slots.createButton", (l) => {
        me(`offer ${l}`, {
          op: "defineSlot",
          slot: { name: l, layer: t.id, kind: r }
        }, void 0, c);
      });
    }
  })), o.append(s, a), n.append(o);
}
function X1(e, t) {
  e.replaceChildren();
  const n = document.createElement("span"), o = document.createElement("span"), r = document.createElement("span"), s = document.createElement("span"), a = document.createElement("span");
  for (const d of [n, o, r, s, a]) d.style.display = "contents";
  e.append(n, o, r, s, a);
  const c = ++uo;
  Ce.push(Nt(n, {
    id: `slot-edit-name-${c}`,
    label: () => u("slots.name"),
    value: t.name,
    className: "slot-edit-name",
    onCommit: () => {
    }
  })), Ce.push(Nt(o, {
    id: `slot-edit-kind-${c}`,
    label: () => u("slots.kind"),
    value: t.kind ?? "text",
    className: "slot-edit-kind",
    options: ["text", "image", "color"].map((d) => ({ value: d, label: d })),
    onCommit: () => {
    }
  })), Ce.push(Nt(r, {
    id: `slot-edit-layer-${c}`,
    label: () => u("slots.layerId"),
    title: () => u("slots.layerIdHint"),
    value: t.layer,
    className: "slot-edit-layer",
    onCommit: () => {
    }
  }));
  const l = (d) => {
    if (!d) {
      ft();
      return;
    }
    const f = e.querySelector(".slot-edit-name")?.value.trim() ?? "";
    f && me(`update slot ${t.name}`, {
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
  };
  Ce.push(lt(s, {
    id: `slot-edit-save-${c}`,
    label: () => u("common.save"),
    className: "small slot-edit-save",
    onClick: () => l(!0)
  })), Ce.push(lt(a, {
    id: `slot-edit-cancel-${c}`,
    label: () => u("common.cancel"),
    className: "small",
    onClick: () => l(!1)
  })), e.addEventListener("keydown", (d) => {
    d.key === "Enter" && (d.preventDefault(), l(!0)), d.key === "Escape" && (d.preventDefault(), d.stopPropagation(), l(!1));
  }), e.querySelector(".slot-edit-name")?.focus();
}
let Sl = 0;
async function J1() {
  if (!y.project) return;
  const e = ++Sl, t = await yy(y.project);
  e === Sl && (un = t, Xo(), It(), Xg());
}
function Ff(e, t, n) {
  const o = t - e.transform.x, r = n - e.transform.y;
  return o === 0 && r === 0 ? null : { op: "move", id: e.id, dx: o, dy: r };
}
function _f(e, t, n) {
  return t === e.transform.width && n === e.transform.height ? null : { op: "resize", id: e.id, width: t, height: n };
}
function Z1(e) {
  if (!("id" in e) || e.op !== "update") return null;
  const t = e.id;
  if (typeof t != "string") return null;
  const n = Object.keys(e).filter((o) => o !== "op" && o !== "id" && o !== "expectedVersion").sort();
  return n.length > 0 ? `update:${t}:${n.join(",")}` : null;
}
function Q1(e) {
  if (!y.document) return !1;
  let t = !1;
  for (const n of e)
    if (n.op === "move" || n.op === "resize" || n.op === "rotate") {
      const o = Ue(De(y.document)).find(({ layer: r }) => r.id === n.id)?.layer;
      if (!o) continue;
      n.op === "move" ? (o.transform.x += n.dx, o.transform.y += n.dy) : n.op === "resize" ? (o.transform.width = n.width, o.transform.height = n.height) : o.transform.rotation = n.degrees, t = !0;
    }
  return t && (gt(), xi() && Gd(Jt())), t;
}
function eE() {
  const e = kt(), t = y.document ? structuredClone(y.document) : null;
  return t && y.document && bp(t, ur(y.document)), () => {
    if (!t || !e || !Zn(e)) return;
    const n = y.document;
    if (n && Re(n) === Re(t) && ur(n) === ur(t)) {
      Vt(), y.document = t, It(), gt(), ft();
      return;
    }
    Ee("reload", Ve);
  };
}
function vv(e, t) {
  if (!Zn(e)) return () => {
  };
  const n = eE();
  return Q1(t), n;
}
function Bf(e, t, n) {
  return { project: e, document: t.id, layer: n.id, version: Re(t), text: n.text, runs: n.runs ?? [] };
}
async function tE(e) {
  const t = SC(e);
  if (!t) return { status: "applied" };
  let n = !1;
  const o = await Rt.outcome("apply runs", async () => {
    const r = e.capture;
    if (y.project !== r.project || y.document?.id !== r.document || y.selection.length !== 1 || y.selection[0] !== r.layer) throw new Error(u("runs.notSent"));
    const s = Ue(De(y.document)).find((l) => l.layer.id === r.layer)?.layer;
    if (!s || Ar(s)) throw new Error(u("runs.notSent"));
    const a = await Yn(r.project, Xe(r), t, r.version);
    n = !0;
    const c = a.document ?? await $s(r.project, Xe(r));
    if (y.project !== r.project || y.document?.id !== r.document) throw new Error(u("runs.notSent"));
    Rr.delete(Zi(r)), Qn(c), be(u("status.editDone", { version: a.version }));
  });
  return o.status === "applied" ? { status: "applied" } : (qt("apply runs", o.error), { status: n ? "committed" : o.error instanceof Ge ? "refused" : "unknown", error: n ? u("runs.committed") : o.error instanceof Ge ? Wr(o.error) : `${u("runs.failed")} ${String(o.error)}` });
}
async function me(e, t, n, o = kt(), r = () => !1) {
  if (!o) return;
  const s = vv(o, typeof t == "function" ? [] : [t]);
  let a = !1;
  await Rt.enqueue({
    label: e,
    coalesceKey: typeof t == "function" ? null : Z1(t),
    run: async () => {
      const c = So(o), l = typeof t == "function" ? await nE(o, c, t, r) : await Yn(o.project, Xe(o), t, Re(c));
      a = !0, be(u("status.editDone", { version: l.version })), l.created?.length && (y.selection = l.created), l.document ? Qn(l.document) : await Ve();
    },
    onError: (c) => {
      a || s(), n && n(c), qt(e, c);
    },
    onSuperseded: s
  });
}
async function nE(e, t, n, o) {
  const r = async () => {
    const a = await $s(e.project, Xe(e));
    return Zn(e) && Qn(a), a;
  };
  let s = ur(t) === null ? await r() : t;
  for (let a = 2; ; a--)
    try {
      return await Yn(e.project, Xe(e), n(s), Re(s), !1, ur(s));
    } catch (c) {
      if (!(c instanceof Ge && c.code === "versionConflict")) throw c;
      const l = await r();
      if (a === 0 || !o(s, l)) throw c;
      s = l;
    }
}
async function oE(e, t) {
  await Tt(e, t);
}
async function Tt(e, t, n, o = n ?? kt()) {
  if (!o || t.length === 0) return;
  const r = vv(o, t);
  let s = !1;
  await Rt.enqueue({
    label: e,
    coalesceKey: null,
    run: async () => {
      const a = So(o);
      if (n && !Zs(n)) {
        r(), Vt(), be(u("status.editNotSent"), "error");
        return;
      }
      const c = await oy(
        o.project,
        Xe(o),
        e,
        t,
        n?.version ?? Re(a)
      );
      s = !0, c.created?.length && (y.selection = c.created), be(u("status.editDone", { version: c.version })), c.document ? Qn(c.document) : await Ve();
    },
    onError: (a) => {
      s || r(), qt(e, a);
    }
  });
}
function Oc(e, t, n, o, r) {
  if (e.preventDefault(), !y.document || S.canvas.getBoundingClientRect().width === 0 || y.drag && y.drag.pointerId !== e.pointerId || o === "resize" && !vl()) return;
  it();
  const s = S.canvas;
  if (y.drag = {
    ids: t.map(({ layer: a }) => a.id),
    mode: o,
    handle: r,
    startX: e.clientX,
    startY: e.clientY,
    pointerId: e.pointerId,
    capture: s,
    project: y.project,
    document: y.document.id,
    version: Re(y.document),
    generation: ++Ld,
    shift: e.shiftKey,
    alt: e.altKey,
    epoch: 0,
    bounds: n,
    origins: t.map(({ layer: a, x: c, y: l, width: d, height: f }) => ({
      id: a.id,
      x: a.transform.x,
      y: a.transform.y,
      absoluteX: c,
      absoluteY: l,
      width: d,
      height: f,
      rotation: a.transform.rotation ?? 0,
      layer: structuredClone(a)
    })),
    preserveSelectionScale: o === "resize" && t.length === 1 && t[0]?.layer.type === "text"
  }, !rE(y.drag)) {
    pn !== null && Vt(), Vf(y.drag);
    const a = Dt;
    !y.drag.previewActive && a && a.pending.then(() => {
      y.drag && Dt === a && Vf(y.drag);
    });
  }
  try {
    s.setPointerCapture?.(e.pointerId);
  } catch {
    e.isTrusted && it();
  }
}
function rE(e) {
  return e.mode !== "move" || !y.document || Ss === null || pn !== Re(y.document) ? !1 : (e.adoptedDelta = Ss, e.previewActive = !0, qd(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0), !0);
}
function Hd(e) {
  return !y.project || !y.document ? null : `${y.project}:${Bn}:${[...e].sort().join(",")}`;
}
function bv() {
  const e = Dt;
  if (Dt = null, !!e) {
    e.baseUrl && !Ao.includes(e.baseUrl) && URL.revokeObjectURL(e.baseUrl), e.selectionUrl && !Ao.includes(e.selectionUrl) && URL.revokeObjectURL(e.selectionUrl);
    for (const t of e.items ?? []) Ao.includes(t.url) || URL.revokeObjectURL(t.url);
  }
}
async function yv(e) {
  const t = Hd(e);
  if (!t || !y.project || !y.document) return;
  if (Dt?.key === t) return Dt.pending;
  bv();
  const n = y.project, o = Re(y.document), r = Yo(), s = {
    key: t,
    pending: Promise.resolve()
  };
  return Dt = s, s.pending = Promise.all([
    Ha(Oo(n, o, r, { exclude: e, encode: "fast" })),
    Ha(Oo(n, o, r, { only: e, encode: "fast" }))
  ]).then(([a, c]) => {
    if (Dt !== s) {
      URL.revokeObjectURL(a), URL.revokeObjectURL(c);
      return;
    }
    s.baseUrl = a, s.selectionUrl = c;
  }).catch(() => {
    Dt === s && (Dt = null);
  }), s.pending;
}
function Vf(e) {
  if (e.mode === "resize") {
    li(e);
    return;
  }
  const t = Dt;
  if (e.previewActive || t?.key !== Hd(e.ids) || !t.baseUrl || !t.selectionUrl) return;
  const n = document.createElement("img");
  n.id = "drag-preview-base", n.className = "drag-preview-image", n.alt = "", n.src = t.baseUrl;
  const o = document.createElement("img");
  o.id = "drag-preview-selection", o.className = "drag-preview-image drag-preview-selection", o.alt = "", o.src = t.selectionUrl, S.overlay.before(n, o), S.canvasImage.classList.add("drag-preview-hidden"), Ao = [t.baseUrl, t.selectionUrl], e.previewActive = !0, qd(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
}
function Vt() {
  document.getElementById("drag-preview-base")?.remove(), document.getElementById("drag-preview-selection")?.remove(), document.querySelectorAll("[data-resize-preview-item]").forEach((e) => e.remove()), S.canvasImage.classList.remove("drag-preview-hidden");
  for (const e of Ao) URL.revokeObjectURL(e);
  Ao = [], pn = null, Ss = null, bv();
}
function ii(e) {
  return e.handle?.length === 2 && e.origins.length === 1 && e.origins[0]?.layer.type === "image" ? !e.shift : e.shift;
}
function Zs(e) {
  if (e.cancelled || e.generation !== Ld || !Zn(e) || !y.document || Re(y.document) !== e.version) return !1;
  const t = Ue(De(y.document));
  return e.ids.every((n) => {
    const o = t.find((r) => r.layer.id === n);
    return o && ut(o.layer) && Vd(t, o.parent) !== null;
  });
}
function ci(e) {
  e.capture.hasPointerCapture?.(e.pointerId) && e.capture.releasePointerCapture(e.pointerId);
}
function it() {
  const e = y.drag?.mode === "resize" ? y.drag : Pt;
  e && (e.cancelled = !0, Ld += 1, y.drag === e && (y.drag = null), Pt = null, ci(e), Vt(), delete S.canvas.dataset.resizePreview, gt());
}
function xv(e, t, n) {
  const o = $S(
    e.bounds,
    e.origins.length === 1 ? e.origins[0].rotation : 0,
    e.handle ?? "se",
    t,
    n,
    { ratio: ii(e), centre: e.alt },
    e.origins
  ), r = e.measurement;
  return o && r?.height !== void 0 && r.width === o.width && r.epoch === e.epoch && !ii(e) && (o.y += (o.height - r.height) / 2, o.height = r.height), o && Object.values(o).every(Number.isFinite) ? o : null;
}
function wv(e, t) {
  return e.origins.map((n) => ({ origin: n, next: e.origins.length === 1 ? t : Xm(
    { x: n.absoluteX, y: n.absoluteY, width: n.width, height: n.height },
    e.bounds,
    t,
    !0
  ) }));
}
function sE(e, t) {
  const n = e.origins[0];
  if (e.origins.length !== 1 || n?.layer.type !== "text" || ii(e) || e.handle !== "e" && e.handle !== "w" || t.width === e.bounds.width || e.measurement?.width === t.width && e.measurement.epoch === e.epoch) return;
  const o = { width: t.width, epoch: e.epoch, pending: Promise.resolve(), height: void 0 };
  e.measurement = o, o.pending = kp(e.project, n.id, t.width).then((r) => {
    if (!Zs(e) || e.measurement !== o || e.epoch !== o.epoch || ii(e)) return;
    const s = Math.max(1, Math.ceil(r.height));
    Number.isFinite(s) && (o.height = s, y.drag === e && tc(e));
  }).catch(() => {
  });
}
function cs(e) {
  (e.previewActive || pn !== null || document.querySelector(".drag-preview-image")) && Vt(), e.previewActive = !1, S.canvas.dataset.resizePreview = "handles-only";
}
function li(e) {
  if (!y.document || e.cancelled || !Zs(e)) return;
  const t = e.next, n = DS(y.document, e.ids), o = t ? wv(e, t) : [], r = o.some(({ origin: d, next: f }) => [
    { x: d.absoluteX, y: d.absoluteY, width: d.width, height: d.height },
    f
  ].some((p) => {
    const h = Ja({ ...p, rotation: d.rotation });
    return h.x < 0 || h.y < 0 || h.x + h.width > y.document.canvas.width || h.y + h.height > y.document.canvas.height;
  })), s = S.canvasImage.getBoundingClientRect(), a = s.width === y.document.canvas.width && s.height === y.document.canvas.height;
  if (!t || !n || r || !a) {
    cs(e);
    return;
  }
  const c = Dt;
  if (!c || c.key !== Hd(e.ids) || !c.baseUrl) {
    cs(e), yv(e.ids).then(() => {
      y.drag === e && li(e);
    });
    return;
  }
  if (!c.items) {
    cs(e), c.itemsPending ??= (async () => {
      const d = [];
      try {
        for (const f of n) d.push({ id: f.id, url: await Ha(Oo(e.project, e.version, Yo(), { only: [f.id], encode: "fast" })) });
        if (Dt !== c) {
          for (const f of d) URL.revokeObjectURL(f.url);
          return;
        }
        c.items = d, y.drag === e && li(e);
      } catch {
        for (const f of d) URL.revokeObjectURL(f.url);
      }
    })();
    return;
  }
  const l = c.items.map((d) => {
    const f = o.find(({ origin: p }) => p.id === d.id);
    return zS(
      f.origin.layer,
      { x: f.origin.absoluteX, y: f.origin.absoluteY, width: f.origin.width, height: f.origin.height },
      f.next
    );
  });
  if (l.some((d) => !d)) {
    cs(e);
    return;
  }
  if (!e.previewActive) {
    const d = document.createElement("img");
    d.id = "drag-preview-base", d.className = "drag-preview-image", d.alt = "", d.src = c.baseUrl, d.style.objectFit = "contain", S.overlay.before(d);
    for (const f of c.items) {
      const p = document.createElement("img");
      p.className = "drag-preview-image drag-preview-selection", p.dataset.resizePreviewItem = f.id, p.alt = "", p.src = f.url, p.style.objectFit = "contain", S.overlay.before(p);
    }
    S.canvasImage.classList.add("drag-preview-hidden"), Ao = [c.baseUrl, ...c.items.map((f) => f.url)], e.previewActive = !0;
  }
  for (let d = 0; d < c.items.length; d += 1) {
    const f = document.querySelector(`[data-resize-preview-item="${CSS.escape(c.items[d].id)}"]`), p = l[d];
    f.style.transformOrigin = "0 0", f.style.transform = `matrix(${p[0]},${p[1]},${p[2]},${p[3]},${p[4] * s.width / y.document.canvas.width},${p[5] * s.height / y.document.canvas.height})`;
  }
  S.canvas.dataset.resizePreview = "items";
}
function tc(e) {
  if (!Zs(e)) {
    it();
    return;
  }
  const t = xv(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
  if (e.invalid = t === null, e.next = t ?? void 0, !t) {
    cs(e);
    return;
  }
  sE(e, t);
  const n = S.overlay.querySelector(".handle-box");
  n && y.document && (n.style.left = `${t.x / y.document.canvas.width * 100}%`, n.style.top = `${t.y / y.document.canvas.height * 100}%`, n.style.width = `${t.width / y.document.canvas.width * 100}%`, n.style.height = `${t.height / y.document.canvas.height * 100}%`), li(e);
}
function qd(e, t, n) {
  if (e.mode === "resize") {
    tc(e);
    return;
  }
  if (!y.document || !e.previewActive) return;
  const o = document.getElementById("drag-preview-selection");
  if (!o) return;
  const r = y.document.canvas;
  if (o.style.transformOrigin = "0 0", e.mode === "move")
    o.style.transform = `translate(${((e.adoptedDelta?.x ?? 0) + t) / r.width * 100}%, ${((e.adoptedDelta?.y ?? 0) + n) / r.height * 100}%)`;
  else {
    const s = S.canvas.getBoundingClientRect(), a = s.left + (e.bounds.x + e.bounds.width / 2) / r.width * s.width, c = s.top + (e.bounds.y + e.bounds.height / 2) / r.height * s.height, l = Math.atan2(e.startY - c, e.startX - a), d = Math.atan2(e.startY + n / Mn() - c, e.startX + t / Mn() - a);
    o.style.transformOrigin = `${(e.bounds.x + e.bounds.width / 2) / r.width * 100}% ${(e.bounds.y + e.bounds.height / 2) / r.height * 100}%`, o.style.transform = `rotate(${(d - l) * 180 / Math.PI}deg)`;
  }
}
function Mn() {
  const e = S.canvas.getBoundingClientRect();
  return y.document && e.width !== 0 ? y.document.canvas.width / e.width : 1;
}
function jv(e) {
  const t = y.drag;
  if (t?.mode !== "resize") return !1;
  if (e.key === "Escape")
    return e.preventDefault(), it(), !0;
  if (e.key !== "Shift" && e.key !== "Alt") return !1;
  const n = e.key === "Shift" ? e.type === "keydown" : e.shiftKey, o = e.key === "Alt" ? e.type === "keydown" : e.altKey;
  return (n !== t.shift || o !== t.alt) && (t.shift = n, t.alt = o, t.epoch += 1, t.measurement = void 0, tc(t)), !0;
}
window.addEventListener("pointermove", (e) => {
  const t = y.drag;
  if (!t || !y.document || e.pointerId !== t.pointerId) return;
  let n = (e.clientX - t.startX) * Mn(), o = (e.clientY - t.startY) * Mn();
  S.overlay.querySelectorAll(".smart-guide").forEach((s) => s.remove()), t.mode === "move" && ({ dx: n, dy: o } = aE(n, o, t.bounds, t.ids, Mn())), t.mode === "resize" && (t.shift !== e.shiftKey || t.alt !== e.altKey) && (t.shift = e.shiftKey, t.alt = e.altKey, t.epoch += 1, t.measurement = void 0), t.lastDelta = { x: n, y: o }, qd(t, n, o);
  const r = S.overlay.querySelector(".handle-box");
  if (r) {
    if (t.mode === "move")
      r.style.left = `${(t.bounds.x + n) / y.document.canvas.width * 100}%`, r.style.top = `${(t.bounds.y + o) / y.document.canvas.height * 100}%`;
    else if (t.mode === "rotate") {
      const s = S.canvas.getBoundingClientRect(), a = s.left + (t.bounds.x + t.bounds.width / 2) / y.document.canvas.width * s.width, c = s.top + (t.bounds.y + t.bounds.height / 2) / y.document.canvas.height * s.height, l = (Math.atan2(e.clientY - c, e.clientX - a) - Math.atan2(t.startY - c, t.startX - a)) * 180 / Math.PI;
      r.style.transform = `rotate(${(t.origins.length === 1 ? t.origins[0].rotation : 0) + l}deg)`;
    }
  }
});
window.addEventListener("pointerup", async (e) => {
  const t = y.drag;
  if (!t || e.pointerId !== t.pointerId) return;
  if (t.mode === "resize") {
    if ((t.shift !== e.shiftKey || t.alt !== e.altKey) && (t.shift = e.shiftKey, t.alt = e.altKey, t.epoch += 1, t.measurement = void 0), t.lastDelta = { x: (e.clientX - t.startX) * Mn(), y: (e.clientY - t.startY) * Mn() }, tc(t), y.drag = null, Pt = t, ci(t), await t.measurement?.pending, !Zs(t) || t.invalid) {
      Pt === t && it();
      return;
    }
    const r = xv(t, t.lastDelta.x, t.lastDelta.y);
    if (!r) {
      it();
      return;
    }
    if (r.x === t.bounds.x && r.y === t.bounds.y && r.width === t.bounds.width && r.height === t.bounds.height) {
      Pt = null, Vt(), gt();
      return;
    }
    const s = [];
    for (const { origin: a, next: c } of wv(t, r)) {
      const l = c.x - a.absoluteX, d = c.y - a.absoluteY;
      (l !== 0 || d !== 0) && s.push({ op: "move", id: a.id, dx: l, dy: d }), (c.width !== a.width || c.height !== a.height) && s.push({ op: "resize", id: a.id, width: c.width, height: c.height });
    }
    if (Pt = null, !s.length) {
      Vt(), gt();
      return;
    }
    pn = t.previewActive ? t.version + 1 : null, Ss = null, await Tt("resize selection", s, t), delete S.canvas.dataset.resizePreview;
    return;
  }
  y.drag = null, ci(t);
  const n = Math.round(t.lastDelta?.x ?? (e.clientX - t.startX) * Mn()), o = Math.round(t.lastDelta?.y ?? (e.clientY - t.startY) * Mn());
  if (n === 0 && o === 0) {
    pn === null && Vt();
    return;
  }
  if (pn = Re(y.document) + 1, Ss = t.mode === "move" ? { x: (t.adoptedDelta?.x ?? 0) + n, y: (t.adoptedDelta?.y ?? 0) + o } : null, t.mode === "move")
    Tt("move selection", t.ids.map((r) => ({ op: "move", id: r, dx: n, dy: o })), void 0, t);
  else {
    const r = S.canvas.getBoundingClientRect(), s = r.left + (t.bounds.x + t.bounds.width / 2) / y.document.canvas.width * r.width, a = r.top + (t.bounds.y + t.bounds.height / 2) / y.document.canvas.height * r.height, c = (Math.atan2(e.clientY - a, e.clientX - s) - Math.atan2(t.startY - a, t.startX - s)) * 180 / Math.PI;
    Tt("rotate selection", t.origins.map((l) => ({ op: "rotate", id: l.id, degrees: Math.round((l.rotation + c) * 10) / 10 })), void 0, t);
  }
});
window.addEventListener("pointercancel", (e) => {
  y.drag?.pointerId === e.pointerId && it();
});
window.addEventListener("lostpointercapture", (e) => {
  y.drag?.pointerId === e.pointerId && it();
}, !0);
window.addEventListener("blur", it);
function aE(e, t, n, o, r) {
  if (!y.document) return { dx: e, dy: t };
  const s = 6 * r, a = Ue(De(y.document));
  let c = n;
  if (o.length === 1) {
    const E = a.find(({ layer: P }) => P.id === o[0]), A = E ? Ts(a, E.parent) : null;
    E && A && (c = Ja({
      x: E.layer.transform.x + A.x,
      y: E.layer.transform.y + A.y,
      width: E.layer.transform.width,
      height: E.layer.transform.height,
      rotation: E.layer.transform.rotation ?? 0
    }));
  }
  const l = [
    c.x + e,
    c.x + c.width / 2 + e,
    c.x + c.width + e
  ], d = [
    c.y + t,
    c.y + c.height / 2 + t,
    c.y + c.height + t
  ], f = [0, y.document.canvas.width / 2, y.document.canvas.width], p = [0, y.document.canvas.height / 2, y.document.canvas.height], h = [];
  for (const { layer: E, parent: A } of a) {
    if (o.includes(E.id)) continue;
    const P = Ts(a, A);
    if (!P) continue;
    const _ = Ja({
      x: E.transform.x + P.x,
      y: E.transform.y + P.y,
      width: E.transform.width,
      height: E.transform.height,
      rotation: E.transform.rotation ?? 0
    });
    h.push({
      left: _.x,
      right: _.x + _.width,
      top: _.y,
      bottom: _.y + _.height
    }), f.push(_.x, _.x + _.width / 2, _.x + _.width), p.push(_.y, _.y + _.height / 2, _.y + _.height);
  }
  const v = (E, A) => {
    let P = null;
    for (const _ of E) for (const O of A) {
      const B = O - _;
      Math.abs(B) <= s && (!P || Math.abs(B) < Math.abs(P.delta)) && (P = { delta: B, target: O });
    }
    return P;
  }, g = v(l, f), b = v(d, p);
  g && (e += g.delta, rr("vertical", g.target)), b && (t += b.delta, rr("horizontal", b.target));
  const x = c.x + e, w = x + c.width, C = h.filter((E) => E.right <= x + s).sort((E, A) => A.right - E.right)[0], j = h.filter((E) => E.left >= w - s).sort((E, A) => E.left - A.left)[0];
  if (C && j) {
    const A = C.right + (j.left - C.right - c.width) / 2 - x;
    Math.abs(A) <= s && (e += A, rr("vertical", C.right), rr("vertical", j.left));
  }
  const k = c.y + t, R = k + c.height, $ = h.filter((E) => E.bottom <= k + s).sort((E, A) => A.bottom - E.bottom)[0], z = h.filter((E) => E.top >= R - s).sort((E, A) => E.top - A.top)[0];
  if ($ && z) {
    const A = $.bottom + (z.top - $.bottom - c.height) / 2 - k;
    Math.abs(A) <= s && (t += A, rr("horizontal", $.bottom), rr("horizontal", z.top));
  }
  return { dx: e, dy: t };
}
function rr(e, t) {
  if (!y.document) return;
  const n = document.createElement("div");
  n.className = `smart-guide ${e}`, e === "vertical" ? n.style.left = `${t / y.document.canvas.width * 100}%` : n.style.top = `${t / y.document.canvas.height * 100}%`, S.overlay.append(n);
}
function Qs() {
  if (!y.document) return [];
  const e = Ue(De(y.document));
  return e.flatMap(({ layer: t, parent: n }) => {
    if (!y.selection.includes(t.id)) return [];
    const o = Ts(e, n);
    return o ? [{
      layer: t,
      x: t.transform.x + o.x,
      y: t.transform.y + o.y,
      width: t.transform.width,
      height: t.transform.height
    }] : [];
  });
}
function iE(e = Qs()) {
  if (e.length === 0) return null;
  if (e.length === 1) {
    const t = e[0];
    return { x: t.x, y: t.y, width: t.width, height: t.height };
  }
  return Ed(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function Sv(e = Qs()) {
  return e.length === 0 ? null : Ed(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function Ud(e) {
  const t = e.getBoundingClientRect();
  return { left: t.left, top: t.top, width: t.width, height: t.height };
}
function Dr() {
  const e = S.stageViewport.getBoundingClientRect();
  return {
    left: e.left + S.stageViewport.clientLeft,
    top: e.top + S.stageViewport.clientTop,
    width: S.stageViewport.clientWidth,
    height: S.stageViewport.clientHeight
  };
}
function cE() {
  const e = Dr();
  return { x: e.left + e.width / 2, y: e.top + e.height / 2 };
}
function kv() {
  if (!y.document) return;
  $d.reposition(), S.stageViewport.classList.add("has-canvas"), S.stageViewport.classList.toggle("at-fit", y.zoom === null), S.stage.classList.add("has-canvas");
  const e = Ys(), t = Nd(y.document.canvas, y.zoom ?? Xs(e)), n = Dr();
  wl = { width: n.width, height: n.height };
  const o = og(n, e, lv, window.devicePixelRatio || 1), r = Zg(o, Jg(t));
  Fd = { insets: e, margins: r, pasteboard: o }, ri = t.scale, Lo = t, Bo = { x: e.left + r.left, y: e.top + r.top }, S.canvas.style.width = `${t.width}px`, S.canvas.style.height = `${t.height}px`, S.canvas.style.margin = `${r.top}px ${r.right}px ${r.bottom}px ${r.left}px`, S.canvas.style.setProperty("--canvas-scale", String(t.scale)), S.stage.style.width = `${e.left + r.left + t.width + r.right + e.right}px`, S.stage.style.height = `${e.top + r.top + t.height + r.bottom + e.bottom}px`, Qg(t);
}
function lE() {
  S.stageViewport.classList.remove("has-canvas", "at-fit"), S.stage.classList.remove("has-canvas"), S.stage.style.width = "", S.stage.style.height = "", S.canvas.style.margin = "";
}
let Fc = null;
function dE() {
  const e = window.devicePixelRatio || 1;
  if (Fc?.density !== e) {
    const t = document.createElement("div");
    t.className = "stage-scroll-probe", t.style.cssText = "position:absolute;top:0;left:0;width:100px;height:100px;overflow:scroll;visibility:hidden;contain:strict", document.body.append(t), Fc = { density: e, x: t.offsetWidth - t.clientWidth, y: t.offsetHeight - t.clientHeight }, t.remove();
  }
  return Fc;
}
function uE() {
  if (!y.document) return { x: 0, y: 0 };
  const e = Ys(), t = Nd(y.document.canvas, y.zoom ?? Xs(e));
  return {
    x: e.left + (S.stageViewport.clientWidth - e.left - e.right - t.width) / 2,
    y: e.top + (S.stageViewport.clientHeight - e.top - e.bottom - t.height) / 2
  };
}
function Wd(e) {
  const t = window.devicePixelRatio || 1, n = (o) => Math.round(o * t) / t;
  S.stageViewport.scrollLeft = n(Bo.x - e.x), S.stageViewport.scrollTop = n(Bo.y - e.y), In = { left: S.stageViewport.scrollLeft, top: S.stageViewport.scrollTop }, Gr(!0);
}
function ea() {
  if (!y.document || !In) return !1;
  const e = S.stageViewport.scrollLeft, t = S.stageViewport.scrollTop;
  return Math.abs(e - In.left) < 0.75 && Math.abs(t - In.top) < 0.75 ? !1 : (In = { left: e, top: t }, y.pan = { x: Bo.x - e, y: Bo.y - t }, !0);
}
function Kd(e) {
  const t = e === null ? u("canvas.zoomFit") : `${ge(Math.round(e * 100))}%`;
  S.zoomValue.textContent !== t && (S.zoomValue.textContent = t);
}
function zr() {
  y.document && (jn(), ea(), kv(), Wd(y.pan ?? uE()), Kd(y.zoom), S.zoomValue.title = y.zoom === null ? u("canvas.zoomFitPercent", { percent: ge(Math.round(Xs() * 100)) }) : u("canvas.zoomResetFit"), Gr());
}
function nc() {
  !y.document || S.canvas.hidden || (y.zoom === null && (y.pan = null), zr(), Wn());
}
function Cv() {
  _n !== 0 && window.cancelAnimationFrame(_n), _n = 0, xt = null, S.canvas.style.transform = "", S.canvas.classList.remove("camera-moving"), window.clearTimeout(ho), ho = 0, Gs.clearWaiting(), Rn.clearWaiting(), jl = null, In = null, Fd = null, Lo = null, St.layout(null), dn();
}
function Wn() {
  window.clearTimeout(ho), ho = window.setTimeout(() => {
    ho = 0, jn(), B1(), Gr(), dn();
  }, D1), dn();
}
function oc() {
  if (!y.document || S.canvas.hidden) return null;
  const e = xt;
  if (e) {
    if (e.stale) {
      const o = S.canvas.getBoundingClientRect();
      e.left = o.left - e.painted.x, e.top = o.top - e.painted.y, e.view = Dr(), e.stale = !1;
    }
    return e;
  }
  const t = Ud(S.canvas);
  if (t.width <= 0 || t.height <= 0) return null;
  const n = Js();
  return xt = {
    left: t.left,
    top: t.top,
    width: t.width,
    height: t.height,
    view: Dr(),
    from: n,
    zoom: n,
    x: 0,
    y: 0,
    painted: { x: 0, y: 0 },
    zoomed: !1,
    stale: !1
  }, S.canvas.classList.add("camera-moving"), xt;
}
function Ev(e) {
  const t = Fd;
  if (!t || !y.document) return;
  const n = e.zoomed ? Nd(y.document.canvas, e.zoom) : { width: e.width, height: e.height };
  let o = e.view, r = t.margins;
  if (e.zoomed && y.zoom === null) {
    const c = dE();
    o = { ...o, width: Math.max(1, o.width - c.x), height: Math.max(1, o.height - c.y) }, r = og(o, t.insets, lv, window.devicePixelRatio || 1);
  } else e.zoomed && (r = t.pasteboard);
  e.zoomed && "scale" in n && (r = Zg(r, Jg(n)));
  const s = KS(o, n, t.insets, r), a = (c, l) => Math.min(l.max, Math.max(l.min, c));
  e.x = a(e.left + e.x, s.left) - e.left, e.y = a(e.top + e.y, s.top) - e.top;
}
function Nv() {
  _n === 0 && (_n = window.requestAnimationFrame(() => {
    _n = 0, fE();
  }));
}
function fE() {
  const e = xt;
  e && (S.canvas.style.transform = `translate3d(${e.x}px, ${e.y}px, 0) scale(${e.zoom / e.from})`, e.painted = { x: e.x, y: e.y }, e.zoomed && Kd(e.zoom), Gr(!0));
}
function pE(e, t, n) {
  const o = oc();
  o && (Pv(o, o.zoom * e, t, n), Nv(), Wn());
}
function Pv(e, t, n, o) {
  const r = Za(t), s = r / e.zoom;
  s !== 1 && (e.x = n - e.left - (n - e.left - e.x) * s, e.y = o - e.top - (o - e.top - e.y) * s, e.zoom = r, e.zoomed = !0), Ev(e);
}
function hE(e, t) {
  const n = oc();
  if (!n) {
    S.stageViewport.scrollLeft -= e, S.stageViewport.scrollTop -= t;
    return;
  }
  (e !== 0 || t !== 0) && P1(), n.x += e, n.y += t, Ev(n), Nv(), Wn();
}
function jn() {
  const e = xt;
  e && (e.stale && oc(), xt = null, _n !== 0 && window.cancelAnimationFrame(_n), _n = 0, S.canvas.style.transform = "", S.canvas.classList.remove("camera-moving"), y.document && (e.zoomed && (y.zoom = e.zoom), y.pan = {
    x: e.left + e.x - e.view.left,
    y: e.top + e.y - e.view.top
  }, kv(), Wd(y.pan), Kd(y.zoom), S.zoomValue.title = y.zoom === null ? u("canvas.zoomFitPercent", { percent: ge(Math.round(Xs() * 100)) }) : u("canvas.zoomResetFit"), dn()));
}
function Yr(e, t = cE()) {
  if (!y.document) return;
  if (jn(), e === null) {
    y.zoom = null, y.pan = null, zr(), Wn();
    return;
  }
  const n = oc();
  n ? (Pv(n, e, t.x, t.y), n.zoomed = !0, n.zoom = Za(n.zoom), jn()) : (y.zoom = Za(e), zr()), Wn();
}
function Or(e) {
  const t = kt();
  if (!y.document || !t || !ut(e)) return;
  S.overlay.querySelector(".inline-text-editor")?.remove();
  const n = Ue(De(y.document)), o = n.find(({ layer: l }) => l.id === e.id), r = Ts(n, o?.parent ?? null);
  if (!r) return;
  const s = document.createElement("textarea");
  s.className = "inline-text-editor", s.value = e.text, s.setAttribute("aria-label", u("canvas.editText")), s.dataset.i18nAttr = "aria-label:canvas.editText", s.style.left = `${(e.transform.x + r.x) / y.document.canvas.width * 100}%`, s.style.top = `${(e.transform.y + r.y) / y.document.canvas.height * 100}%`, s.style.width = `${e.transform.width / y.document.canvas.width * 100}%`, s.style.height = `${e.transform.height / y.document.canvas.height * 100}%`, s.style.transformOrigin = "center", s.style.transform = `rotate(${e.transform.rotation ?? 0}deg)`, s.style.fontFamily = e.fontFamily, s.style.fontSize = `max(12px, calc(${e.fontSize}px * var(--canvas-scale, 1)))`, s.style.lineHeight = String(e.lineHeight ?? 1.2), s.style.textAlign = e.align ?? "left", s.style.color = g1(e.color) ?? "#000000", S.overlay.append(s), y.editingText = { id: e.id, original: e.text }, s.focus(), s.select();
  let a = !1;
  const c = (l) => {
    if (a) return;
    a = !0;
    const d = s.value;
    s.remove(), y.editingText = null, l && d !== e.text ? me("edit text", { op: "update", id: e.id, text: d }, void 0, t) : gt();
  };
  s.addEventListener("keydown", (l) => {
    l.key === "Escape" ? (l.preventDefault(), c(!1)) : l.key === "Enter" && (l.ctrlKey || l.metaKey) && (l.preventDefault(), c(!0));
  }), s.addEventListener("blur", () => c(!0));
}
function Gd(e) {
  Ul(() => mE(e));
}
function mE(e) {
  for (const r of _c) r();
  _c = [];
  const t = Qs(), n = iE(t);
  if (!n || e.length === 0) return;
  const o = [
    ["X", n.x, "x"],
    ["Y", n.y, "y"],
    ["W", n.width, "width"],
    ["H", n.height, "height"],
    ["°", e.length === 1 ? e[0]?.transform.rotation ?? 0 : 0, "rotation"]
  ];
  for (const [r, s, a] of o) {
    const c = Nt(S.positionFields, {
      id: `position-${a}`,
      label: r,
      type: "number",
      scrub: a === "width" || a === "height" ? { min: 1 } : {},
      value: String(Math.round(s * 10) / 10),
      className: "position-field-input",
      disabled: e.some((l) => !ut(l)) || a === "rotation" && e.length > 1,
      onCommit: async (l) => {
        const d = Number(l);
        if (Number.isFinite(d))
          if (a === "x" || a === "y") {
            const f = a === "x" ? d - n.x : 0, p = a === "y" ? d - n.y : 0;
            Tt("position selection", e.map((h) => ({ op: "move", id: h.id, dx: f, dy: p })));
          } else if (a === "rotation" && e[0])
            me("rotate layer", { op: "rotate", id: e[0].id, degrees: d });
          else {
            if (a === "width" && e.length === 1 && e[0]?.type === "text" && y.project)
              try {
                const h = kt(), v = await kp(y.project, e[0].id, d);
                Tt("resize text box", [{
                  op: "resize",
                  id: e[0].id,
                  width: Math.max(1, d),
                  height: Math.max(1, Math.ceil(v.height))
                }], void 0, h);
                return;
              } catch {
              }
            const f = {
              ...n,
              width: a === "width" ? Math.max(1, d) : n.width,
              height: a === "height" ? Math.max(1, d) : n.height
            }, p = [];
            for (const h of t) {
              const v = t.length === 1 ? {
                x: h.x,
                y: h.y,
                width: a === "width" ? f.width : h.width,
                height: a === "height" ? f.height : h.height
              } : Xm(h, n, f), g = v.x - h.x, b = v.y - h.y;
              (g || b) && p.push({ op: "move", id: h.layer.id, dx: g, dy: b }), p.push({
                op: "resize",
                id: h.layer.id,
                width: v.width,
                height: v.height
              });
            }
            Tt("resize selection", p);
          }
      }
    });
    _c.push(c);
  }
}
let _c = [];
function Kn(e) {
  const t = e ?? !xi();
  if (Ly(t), !t) return;
  Gd(Jt());
  const o = S.inspector.querySelector(".position-button")?.getBoundingClientRect(), r = S.inspector.getBoundingClientRect().left + 8, s = S.structure.getBoundingClientRect().left, a = (o?.right ?? r + 320) - 320;
  S.positionPopover.style.left = `${Math.max(r, Math.min(s - 332, a))}px`, S.positionPopover.style.top = `${Math.min(window.innerHeight - 520, (o?.bottom ?? 100) + 8)}px`, S.positionPopover.querySelector("[data-canvas-anchor]")?.focus();
}
const Tv = "assemblash-layer-clipboard-v1";
function di() {
  if (!y.project || !y.document || y.selection.length === 0) return !1;
  const e = Ue(De(y.document)), t = new Set(y.selection), n = e.filter(({ layer: o, parent: r }) => t.has(o.id) && (!r || !t.has(r))).map(({ layer: o }) => structuredClone(o));
  return sessionStorage.setItem(Tv, JSON.stringify({ project: y.project, layers: n })), be(Ke("editor.copiedLayers", n.length)), n.length > 0;
}
function Rv() {
  if (!y.project) return null;
  try {
    const e = JSON.parse(sessionStorage.getItem(Tv) ?? "null");
    return e?.project === y.project && Array.isArray(e.layers) ? e.layers : null;
  } catch {
    return null;
  }
}
function Iv() {
  const e = Rv();
  if (!e || !y.project) {
    be(u("editor.nothingToPaste"), "error");
    return;
  }
  Tt("paste layers", [{
    op: "insertLayerTree",
    sourceProject: y.project,
    layers: e,
    position: { at: "root" },
    offsetX: 20,
    offsetY: 20
  }]);
}
function Rs(e = "delete selection") {
  const t = Jt();
  t.length === 0 || t.some((n) => !ut(n)) || Tt(e, t.map((n) => ({ op: "delete", id: n.id })));
}
function xa(e) {
  if (!y.document || y.selection.length !== 1) return;
  const t = y.selection[0], n = Ue(De(y.document)), o = n.find(({ layer: d }) => d.id === t);
  if (!o || !ut(o.layer)) return;
  const r = o.parent ? n.find(({ layer: d }) => d.id === o.parent)?.layer : null, s = r?.type === "group" ? r.children ?? [] : De(y.document), a = s.findIndex((d) => d.id === t);
  let c = a;
  if (e === "front" && (c = s.length - 1), e === "forward" && (c = Math.min(s.length - 1, a + 1)), e === "backward" && (c = Math.max(0, a - 1)), e === "back" && (c = 0), c === a) return;
  const l = o.parent ? { at: "in", parent: o.parent, index: c } : { at: "root", index: c };
  me(`send ${e}`, { op: "reorder", id: t, to: l });
}
function Is(e, t) {
  zt.open(Yd(Jt()), e, t);
}
function Yd(e) {
  const t = e.length > 0 && e.every(ut), n = e.length === 1 ? e[0] : null, o = [], r = (c, l, d, f = !1) => {
    o.push({ kind: "item", key: c, icon: l, disabled: f, run: d });
  }, s = () => {
    o.push({ kind: "separator" });
  };
  n?.type === "text" && (r("context.editText", "ph-pencil-simple", () => Or(n), !t), s()), r("context.cut", "ph-scissors", () => {
    di() && Rs("cut layers");
  }, !t), r("context.copy", "ph-copy", () => {
    di();
  }, e.length === 0), r("context.paste", "ph-clipboard-text", Iv, !Rv()), r("context.duplicate", "ph-copy-simple", () => {
    Tt("duplicate", e.map((c) => ({ op: "duplicate", id: c.id })));
  }, !t), r("context.delete", "ph-trash", () => Rs(), !t), s(), r("context.bringFront", "ph-arrow-line-up", () => xa("front"), !n || !t), r("context.bringForward", "ph-arrow-up", () => xa("forward"), !n || !t), r("context.sendBackward", "ph-arrow-down", () => xa("backward"), !n || !t), r("context.sendBack", "ph-arrow-line-down", () => xa("back"), !n || !t), s(), r("context.group", "ph-stack", () => {
    me("group", { op: "group", ids: e.map((c) => c.id) });
  }, e.length < 2 || !t), r("context.ungroup", "ph-stack-minus", () => {
    n && me("ungroup", { op: "ungroup", id: n.id });
  }, n?.type !== "group" || !t);
  const a = e.length > 0 && e.every((c) => c.locked);
  return r(a ? "context.unlock" : "context.lock", a ? "ph-lock-open" : "ph-lock", () => {
    const c = e.filter((l) => !!l.locked === a).map((l) => ({ op: "setLocked", id: l.id, locked: !a }));
    n && c[0] ? me(a ? "unlock layer" : "lock layer", c[0]) : c.length && Tt(a ? "unlock layers" : "lock layers", c);
  }, !e.length || e.some((c) => Ar(c, !0) !== null)), r(n?.visible === !1 ? "context.show" : "context.hide", n?.visible === !1 ? "ph-eye" : "ph-eye-slash", () => {
    n && me(n.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: n.id, visible: n.visible === !1 });
  }, !n || !t), r("context.rename", "ph-pencil-simple", () => {
    if (!n) return;
    ko("layers");
    const c = S.layers.querySelector(`[data-id="${CSS.escape(n.id)}"]`);
    c && (c.focus(), c.dispatchEvent(new KeyboardEvent("keydown", { key: "F2", bubbles: !0 })));
  }, !n || !t), s(), r("context.alignLeft", "ph-align-left-simple", () => sr("left"), !t), r("context.alignHorizontalCenters", "ph-align-center-horizontal", () => sr("centerHorizontal"), !t), r("context.alignRight", "ph-align-right-simple", () => sr("right"), !t), r("context.alignTop", "ph-align-top-simple", () => sr("top"), !t), r("context.alignVerticalMiddles", "ph-align-center-vertical", () => sr("centerVertical"), !t), r("context.alignBottom", "ph-align-bottom-simple", () => sr("bottom"), !t), r("context.distributeHorizontally", "ph-columns", () => {
    me("distribute horizontally", { op: "distribute", ids: e.map((c) => c.id), axis: "horizontal" });
  }, !t || e.length < 3), r("context.distributeVertically", "ph-rows", () => {
    me("distribute vertically", { op: "distribute", ids: e.map((c) => c.id), axis: "vertical" });
  }, !t || e.length < 3), o;
}
function sr(e) {
  if (!y.document) return;
  const t = Jt(), n = t.map((a) => a.id);
  if (t.length !== 1) {
    me("align selection", { op: "align", ids: n, edge: e });
    return;
  }
  const o = Sv(Qs());
  if (!o) return;
  let r = 0, s = 0;
  e === "left" && (r = -o.x), e === "centerHorizontal" && (r = y.document.canvas.width / 2 - (o.x + o.width / 2)), e === "right" && (r = y.document.canvas.width - (o.x + o.width)), e === "top" && (s = -o.y), e === "centerVertical" && (s = y.document.canvas.height / 2 - (o.y + o.height / 2)), e === "bottom" && (s = y.document.canvas.height - (o.y + o.height)), (r !== 0 || s !== 0) && me("align layer to canvas", { op: "move", id: t[0].id, dx: r, dy: s });
}
function ui(e) {
  it(), Ee("open", () => oa(e));
}
const ta = /* @__PURE__ */ new Map();
let Mv = [];
function rc(e) {
  return e.record.state.document?.name ?? ta.get(e.id) ?? e.id;
}
const Av = Z("project-tabs-root"), Do = new Lg(Av, () => !Rt.active && _g()), gE = Uk({
  images: Do,
  activate: (e) => {
    de.active?.id !== e && (it(), Ee("switch tab", () => oa(e)));
  },
  close: (e) => {
    it(), Ee("close tab", () => bE(e));
  },
  move: (e, t) => {
    de.move(e, t) && (nn(), Hn());
  }
}, Av);
function nn() {
  gE.setTabs(de.all.map((e) => ({
    id: e.id,
    name: rc(e),
    active: e === de.active,
    changed: e.changed,
    group: e.group,
    revision: e.record.state.document ? e.record.thumbnailRevision : null
  }))), S.home.setAttribute("aria-pressed", String(de.active === null));
}
async function vE(e) {
  const n = (await $y(e)).pages.map((s) => s.project), o = Dk(n, de.all.map((s) => s.id));
  if (o.kind === "empty") {
    be(u("pageSets.empty", { set: e }), "error");
    return;
  }
  if (o.kind === "tooMany") {
    be(u("pageSets.tooMany", { set: e, count: o.count, max: o.max }), "error");
    return;
  }
  const r = [];
  try {
    for (const s of o.toOpen) r.push([s, await Bl(s, qo(s))]);
  } catch (s) {
    for (const [a] of r) await Cp(a).catch(() => !1);
    throw s;
  }
  na();
  for (const [s, a] of r) {
    const { entry: c } = de.open(s, () => Md(s));
    c.record.state.document = a, c.record.thumbnailRevision++;
  }
  de.arrange(o.order), de.setGroup(e, o.pages), await Fr(de.find(o.pages[0])), Hn(), be(u("pageSets.opened", { set: e, count: o.pages.length }));
}
let kl = Promise.resolve();
function Lv(e) {
  e.layerQuery = ks, e.historySnapshot = un, e.activeDock = Ir, e.addSection = S.addPanel.classList.contains("collapsed") ? null : As, e.templateDraft = Un.draft(), e.templateOpen = e.addSection === "add-template-section" && S.openTemplates.hidden, _t?.keep();
}
xn.configure({
  status: Dd,
  discard: bg,
  canSave: Ik,
  failedWrites: () => hl,
  async save(e, t) {
    const n = await Rt.outcome("save tabs", async () => {
      if (hl !== t || y.drag || Pt || y.editingText || document.querySelector("[data-scrubbing], [data-unapplied-paint]") || [...Rr.values()].some((s) => s.pending))
        throw new Error("unfinished edit");
      jn(), ea(), de.active && Lv(de.active.record);
      const o = $v();
      await kl, await Sp(o);
      const r = Pd(await pp());
      if (r.active !== o.active || JSON.stringify(r.projects) !== JSON.stringify(o.projects))
        throw new Error("the workspace did not confirm the open tabs");
      Rk({
        identity: e,
        active: o.active,
        home: !de.active,
        runs: [...Rr.values()],
        tabs: de.all.map(({ id: s, changed: a, group: c, record: l }) => {
          if (!l.state.document) throw new Error("tab still loading");
          const { selection: d, zoom: f, pan: p } = l.state, h = l.templateDraft, v = l.state.document.id;
          return {
            id: s,
            document: v,
            changed: a,
            group: c,
            selection: d,
            zoom: f,
            pan: p,
            layerQuery: l.layerQuery,
            activeDock: l.activeDock,
            addSection: l.addSection,
            templateOpen: l.templateOpen,
            canvas: l.canvasDrafts.get(v),
            pageCanvases: [...l.canvasDrafts].filter(([g]) => g !== v),
            template: h ? { ...h, values: [...h.values] } : void 0
          };
        })
      });
    }, { background: !0 });
    if (n.status !== "applied") throw n.error;
  }
});
function $v() {
  const e = de.serialize();
  return e.active === null && Ht !== null && de.has(Ht) && (e.active = Ht), e;
}
function Hn() {
  const e = $v();
  kl = kl.then(() => Sp(e)).catch((t) => {
    console.error("could not save the open tabs", t);
  });
}
function na() {
  IE();
  const e = de.active;
  if (!e) return;
  const t = e.record;
  it(), _o.cancel(), jn(), ea(), Cv(), Lv(t), y.drag = null, zt.close(), Kn(!1), Vt(), Dv(), La++, xl++, Sl++, oo.clear();
}
function Dv() {
  ai(null), $a = null, delete S.canvasImage.dataset.previewName, si = null, Vn = null, $r();
}
function zo(e) {
  de.activate(e?.id ?? null), e && (Ol(e.id), hn.snapshot().visible && (hn.hide(), As === "add-fonts-section" && Sn()), S.canvasEmpty.hidden = !0), Ht = null;
  const t = e?.record;
  if (y = t?.state ?? Id(null), Ng(y.document), wp(y.project, y.document), ks = t?.layerQuery ?? "", un = t?.historySnapshot ?? null, Ir = t?.activeDock ?? "layers", t && !Hf) {
    Hf = !0;
    const n = rs("view");
    if ((n === "history" || n === "activity" || n === "properties") && (Ir = n), !Qt()) {
      const o = rs("drawer");
      o === "closed" ? t.addSection = null : o && Ms.some(([r]) => r === o) && (t.addSection = o);
    }
    S.structure.classList.toggle("dock-closed", rs("dock") === "closed"), S.dockToggle.setAttribute("aria-expanded", String(ac())), El = rs("panels") === "hidden";
  }
  if (Xo(), jo.setCurrentProject(e?.id ?? null), t && t.addSection !== void 0) {
    if (t.addSection === null) Sn();
    else if (t.addSection !== As || S.addPanel.classList.contains("collapsed")) {
      const n = Ms.find(([o]) => o === t.addSection);
      n && Xr(n[0], n[2]);
    }
  }
  nn();
}
async function oa(e) {
  const t = de.active, n = Ht;
  if (e && !de.has(e) && !Zd()) return;
  if (t && t.id === e) {
    y.selection = [], Vt(), await Cl();
    return;
  }
  if (na(), e === null) {
    zo(null), xr(), Hn();
    return;
  }
  const o = de.find(e);
  if (o) {
    await Fr(o), Hn();
    return;
  }
  const { entry: r } = de.open(e, () => Md(e));
  try {
    zo(r), await Cl();
  } catch (s) {
    throw de.close(r.id), zo(null), Ht = n, t && de.has(t.id) ? await Fr(t).catch(() => xr()) : xr(), s;
  }
  nn(), Hn();
}
async function Fr(e) {
  zo(e);
  const t = e.record;
  if (!y.document) {
    await Cl(t.templateDraft);
    return;
  }
  try {
    await Ve();
  } catch (n) {
    throw Qn(y.document), n;
  }
  await Un.projectChanged(t.templateDraft), t.addSection === "add-template-section" && ic(t.templateOpen), sc(), nn(), be(u("projects.opened", { name: rc(e) }));
}
async function bE(e) {
  const t = de.find(e);
  if (!t) return;
  const n = rc(t), o = de.active === t;
  o && na();
  const { next: r } = de.close(e);
  Ht === e && (Ht = de.all[0]?.id ?? null), Do.forget(e), nn();
  const s = Fl(e);
  o && await uv(), await s, zd(e), await Cp(e), o && (r ? await Fr(r) : (zo(null), xr())), Hn(), be(u("tabs.closed", { name: n }));
}
async function yE(e) {
  const t = de.find(e);
  if (!t) return;
  const n = de.active === t;
  n && na();
  const { next: o } = de.close(e);
  Ht === e && (Ht = de.all[0]?.id ?? null), Do.forget(e), Fl(e), zd(e), wi(e, null), n && (o ? await Fr(o) : (zo(null), xr())), nn(), Hn();
}
async function xE(e, t, n) {
  const o = n ? { projects: n.tabs.map((s) => s.id), active: n.active } : Pd(t);
  for (const s of o.projects)
    if (!(de.has(s) || e && e.size <= so && !e.has(s)))
      try {
        const a = await Bl(s, await Qi(s));
        Ds(s, Xe({ project: s, document: a.id }));
        const { entry: c } = de.open(s, () => Md(s));
        c.record.state.document = a;
        const l = n?.tabs.find((d) => d.id === s && d.document === a.id);
        if (l && n) {
          c.changed = l.changed, c.group = l.group, c.record.state.selection = l.selection, c.record.state.pan = l.pan, c.record.state.zoom = l.zoom === null ? null : Za(l.zoom), c.record.layerQuery = l.layerQuery, c.record.activeDock = l.activeDock, c.record.addSection = l.addSection, c.record.templateOpen = l.templateOpen, c.record.canvasDrafts = new Map(l.pageCanvases ?? []), l.canvas && c.record.canvasDrafts.set(a.id, l.canvas), l.template && (c.record.templateDraft = { ...l.template, values: new Map(l.template.values) });
          for (const d of n.runs)
            d.capture?.project !== s || d.capture.document !== a.id || !Array.isArray(d.rows) || (d.rows = d.rows.map((f) => ({ ...f, key: ul().key })), Rr.set(Zi(d.capture), d));
        }
      } catch (a) {
        console.error(`could not restore the tab of ${s}`, a);
      }
  if (de.size === 0) return;
  const r = de.find(o.active) ?? de.all[0];
  try {
    await Fr(r);
  } catch (s) {
    qt("open", s);
  }
  nn(), Hn();
}
function sc() {
  S.renameProject.disabled = !y.project, S.duplicateProject.disabled = !y.project, S.deleteProject.disabled = !y.project, S.reload.disabled = !y.project;
}
async function Cl(e = null) {
  try {
    await Ve();
  } catch (t) {
    const n = t instanceof Ge ? t.details : null, o = n && typeof n.pid == "number" ? n.pid : null;
    if (!(t instanceof Ge) || t.code !== "projectLocked" || o === null || !y.project)
      throw t;
    const r = ta.get(y.project) ?? y.project;
    if (!window.confirm(u("projects.recoverLockConfirm", { pid: o, tab: r }))) throw t;
    await xy(y.project, o), await Ve(), be(u("projects.recovered"));
  }
  if (await Un.projectChanged(e), sc(), nn(), be(u("projects.opened", { name: y.document?.name ?? y.project ?? "" })), y.project)
    try {
      const t = await wy(y.project);
      if (t.reclaimedLock) {
        const { pid: n, host: o } = t.reclaimedLock;
        be(
          u("projects.reclaimedLock", { pid: n, host: o })
        );
      }
    } catch (t) {
      console.error("could not check for an automatically reclaimed lock", t);
    }
}
S.reload.addEventListener("click", () => {
  Ee("reload", async () => {
    await Ve(), be(u("projects.refreshed"));
  });
});
S.newProject.addEventListener("click", () => {
  jo.setOpen(!1), Hg.open();
});
let Ht = null;
async function zv() {
  const e = de.active;
  e && (na(), zo(null), Ht = e.id, xr());
}
function Xd() {
  if (!de.active) {
    S.canvasEmpty.scrollTop = 0;
    return;
  }
  it(), Ee("home", zv);
}
S.home.addEventListener("click", Xd);
Z("home-logo").addEventListener("click", Xd);
S.agents.addEventListener("click", () => {
  gl.open();
});
const Ms = [
  ["add-text-section", "toolbar.textButton", S.addText],
  ["add-shape-section", "toolbar.elementsButton", S.addShape],
  ["add-upload-section", "toolbar.uploadsButton", S.addImage],
  ["add-template-section", "toolbar.templatesButton", S.templatesToggle],
  ["add-fonts-section", "toolbar.fontsButton", S.addFonts]
];
function Ov(e) {
  for (const t of [S.selectTool, S.addText, S.addShape, S.addImage, S.templatesToggle, S.addFonts]) {
    const n = t === e;
    t.classList.toggle("active", n), t.setAttribute("aria-pressed", String(n));
  }
}
let As = "add-text-section", Hf = !1, El = !1;
function Qt() {
  return window.matchMedia("(max-width: 900px)").matches;
}
function ac() {
  return Qt() ? S.structure.classList.contains("mobile-open") : !S.structure.classList.contains("dock-closed");
}
function Cn(e) {
  e && xo(!1, !1), Qt() ? S.structure.classList.toggle("mobile-open", e) : (S.structure.classList.toggle("dock-closed", !e), y.project && Br("dock", e ? "open" : "closed")), S.dockToggle.setAttribute("aria-expanded", String(ac()));
}
function br() {
  return S.workspace.classList.contains("panels-hidden");
}
function xo(e, t = !0) {
  if (e === br() || e && S.canvas.hidden) return;
  const n = document.activeElement, o = S.templatesPanel, r = n instanceof HTMLElement && [S.addPanel, S.structure, S.inspector, document.getElementById("selection-tools-root"), S.selectTool.closest(".toolrail"), S.positionPopover, o].some((s) => s?.contains(n));
  S.workspace.classList.toggle("panels-hidden", e), y.project && Br("panels", e ? "hidden" : "shown"), ny(e), e && (Kn(!1), o.classList.contains("open") && (Un.setOpen(!1), S.openTemplates.hidden = !1), r && (S.canvas.hidden ? S.panelsToggle.getClientRects().length > 0 ? S.panelsToggle : S.home : S.canvas).focus()), t && be(e ? u("panels.hiddenStatus", { keys: gp("panels.toggle") }) : u("panels.shownStatus"));
}
let hs = null;
function Xr(e = "add-text-section", t = S.addText) {
  xo(!1, !1), As = e, y.project && !Qt() && Br("drawer", e), Mr.setVisible(e === "add-fonts-section");
  const n = document.activeElement;
  n instanceof HTMLButtonElement && !S.addPanel.contains(n) ? hs = n : (S.addPanel.classList.contains("collapsed") || !hs) && (hs = t), S.addPanel.classList.remove("collapsed"), Qt() && Cn(!1);
  const o = Ms.find(([r]) => r === e)?.[1] ?? "toolbar.textButton";
  S.addPanelTitle.dataset.i18n = o, S.addPanelTitle.textContent = u(o);
  for (const [r] of Ms) {
    const s = document.getElementById(r);
    s && (s.hidden = r !== e);
  }
  ic(e === "add-template-section"), S.addPanel.scrollTop = 0, Ov(t);
}
function ic(e = !0) {
  const t = e && Un.isVisible();
  Un.setOpen(t), S.openTemplates.hidden = t;
}
function Sn() {
  y.project && !Qt() && Br("drawer", "closed"), Mr.setVisible(!1), S.addPanel.classList.add("collapsed"), Ov(S.selectTool);
}
function wE() {
  const e = hs;
  Sn(), hs = null, e && e.isConnected && e.getClientRects().length > 0 ? e.focus() : S.canvas.hidden || S.canvas.focus();
}
S.addPanelClose.addEventListener("click", Sn);
S.addText.addEventListener("click", () => Xr("add-text-section", S.addText));
S.addShape.addEventListener("click", () => Xr("add-shape-section", S.addShape));
S.addImage.addEventListener("click", () => Xr("add-upload-section", S.addImage));
S.templatesToggle.addEventListener("click", () => Xr("add-template-section", S.templatesToggle));
S.addFonts.addEventListener("click", () => {
  Ee("fonts", () => Vo());
});
async function Vo(e = !1) {
  Xr("add-fonts-section", S.addFonts), await Mr.reload(), e && Mr.focusInstall();
}
async function jE(e) {
  try {
    return ((await rp()).packs.mono ?? []).find((n) => e.includes(n));
  } catch {
    return;
  }
}
async function SE(e, t) {
  const n = await Ky(), o = (e === "caption" ? await jE(n) : void 0) ?? n[0];
  if (!o) {
    be(u("fonts.noneInstalled"), "error"), await Vo(!0);
    return;
  }
  if (!t) return;
  const r = So(t), s = {
    plain: { text: "Add text", fontSize: 24, width: 460, height: 80 },
    heading: { text: "Add a heading", fontSize: 64, width: 600, height: 100 },
    subheading: { text: "Add a subheading", fontSize: 36, width: 520, height: 64 },
    body: { text: "Add body text", fontSize: 22, width: 460, height: 120 },
    caption: { text: "Add a caption", fontSize: 16, width: 360, height: 40 }
  }[e], a = {
    x: Math.round((r.canvas.width - s.width) / 2),
    y: Math.round((r.canvas.height - s.height) / 2),
    width: s.width,
    height: s.height
  }, l = (await Yn(
    t.project,
    Xe(t),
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
    Re(r)
  )).created?.[0];
  l && (y.selection = [l]);
  const d = { plain: "text.plain", heading: "text.heading", subheading: "text.subheading", body: "text.body", caption: "text.caption" }[e];
  be(u("editor.addedText", { preset: u(d) })), await Ve();
  const f = Es();
  f?.type === "text" && Or(f);
}
async function kE(e, t, n) {
  const o = {
    rect: { width: 320, height: 240 },
    ellipse: { width: 320, height: 240 },
    line: { width: 400, height: 24 }
  }[e], r = {
    x: Math.round((n.canvas.width - o.width) / 2),
    y: Math.round((n.canvas.height - o.height) / 2),
    width: o.width,
    height: o.height
  }, s = e === "line" ? { stroke: { color: Og, width: Fg } } : { fill: Ad }, a = e === "rect" ? { kind: "rect", cornerRadius: 0 } : { kind: e }, l = (await Yn(
    t.project,
    Xe(t),
    {
      op: "create",
      position: { at: "root" },
      transform: r,
      type: "shape",
      shape: a,
      ...s
    },
    Re(n)
  )).created?.[0];
  l && (y.selection = [l]);
  const d = { rect: "shapes.rectangle", ellipse: "shapes.ellipse", line: "shapes.line" }[e];
  be(u("editor.addedShape", { kind: u(d) })), await Ve();
}
async function CE(e, t) {
  const n = So(t), o = 320, r = 240, s = {
    x: Math.round((n.canvas.width - o) / 2),
    y: Math.round((n.canvas.height - r) / 2),
    width: o,
    height: r
  }, c = (await Yn(
    t.project,
    Xe(t),
    {
      op: "create",
      position: { at: "root" },
      transform: s,
      type: "shape",
      shape: { kind: "path", d: e },
      fill: Ad
    },
    Re(n)
  )).created?.[0];
  c && (y.selection = [c]), be(u("editor.addedPath")), await Ve();
}
S.addPanel.addEventListener("click", (e) => {
  const t = e.target, o = t.closest("[data-text-preset]")?.dataset.textPreset, r = kt();
  o && Ee(`add ${o}`, () => SE(o, r));
  const s = t.closest("[data-shape]")?.dataset.shape;
  (s === "rect" || s === "ellipse" || s === "line") && Ws(`add ${s}`, (a, c) => kE(s, a, c)), s === "path" && r && Us("editor.addPathTitle", "editor.pathDataLabel", "editor.addPathButton", (a) => {
    Ee("add path", () => CE(a, r));
  });
});
S.undo.addEventListener("click", () => {
  Ee("undo", () => Fv("undo", Np));
});
S.redo.addEventListener("click", () => {
  Ee("redo", () => Fv("redo", Jy));
});
async function Fv(e, t) {
  const n = y.project;
  if (!n) return;
  const o = gn(), r = On(), s = await t(n);
  if (await Qi(n), y.project !== n) return;
  const a = ot.get(n)?.root, c = a && r ? Dy(a, o, gn(), r, s.pageId ?? null) : null;
  if (c?.list) {
    await Ve(c.page), be(u(e === "undo" ? "status.undoPagesDone" : "status.redoPagesDone"));
    return;
  }
  be(u(e === "undo" ? "status.undoDone" : "status.redoDone", { version: s.version })), c && c.page !== r ? await Od(c.page) : await Ve();
}
S.exportButton.addEventListener("click", () => Vg.open());
zy((e) => Nl(
  e,
  e.type === "image/svg+xml" || e.name.toLowerCase().endsWith(".svg") ? "svg" : "image"
));
Oy(EE);
function EE(e) {
  Ws("add asset", async (t, n) => {
    const { width: o, height: r } = Ym(e, n.canvas), s = {
      x: Math.round((n.canvas.width - o) / 2),
      y: Math.round((n.canvas.height - r) / 2),
      width: o,
      height: r
    }, a = e.mediaType === "image/svg+xml" ? { op: "create", position: { at: "root" }, transform: s, type: "svg", asset: e.id } : { op: "create", position: { at: "root" }, transform: s, type: "image", asset: e.id, fit: "contain" }, c = await Yn(t.project, Xe(t), a, Re(n));
    c.created?.length && (y.selection = c.created), be(u("uploads.addedVersion", { name: Zy(e), version: c.version })), await Ve();
  });
}
function _v(e, t) {
  return new Promise((n, o) => {
    Rt.enqueue({
      label: e,
      coalesceKey: null,
      run: async () => {
        try {
          await t(), n();
        } catch (r) {
          const s = r instanceof Ge ? r.code === "malformedRequest" ? r.message : Wr(r) : String(r);
          o(new Error(s));
        }
      },
      onError: (r) => o(r instanceof Error ? r : new Error(String(r)))
    });
  });
}
Z("open-generated").addEventListener("click", () => {
  const e = kt();
  if (!e) {
    be(u("generated.needsProject"), "error");
    return;
  }
  Bg.insert((t) => _v("insert generated layer", async () => {
    const n = So(e), o = await Fy(e.project, Xe(e), t, Re(n));
    y.selection = [o.layer], be(u("generated.addedVersion", { version: o.version })), await Ve();
  }));
});
function Nl(e, t, n) {
  e && Ws(t === "svg" ? "add vector" : "add image", async (o, r) => {
    S.uploadFeedback.textContent = u("uploads.uploading", { name: e.name });
    try {
      const s = await bi(o.project, Xe(o), e), a = s.asset.mediaType === "image/svg+xml" || t === "svg", { width: c, height: l } = Ym(
        s.asset,
        r.canvas
      ), d = Math.round(n?.x ?? (r.canvas.width - c) / 2), f = Math.round(n?.y ?? (r.canvas.height - l) / 2), p = a ? {
        op: "create",
        position: { at: "root" },
        transform: { x: d, y: f, width: c, height: l },
        type: "svg",
        asset: s.asset.id
      } : {
        op: "create",
        position: { at: "root" },
        transform: { x: d, y: f, width: c, height: l },
        type: "image",
        asset: s.asset.id,
        fit: "contain"
      }, h = await Yn(
        o.project,
        Xe(o),
        p,
        s.version
      );
      h.created?.length && (y.selection = h.created), be(u("uploads.addedVersion", { name: e.name, version: h.version })), S.uploadFeedback.textContent = u("uploads.added", { name: e.name }), await Ve();
    } catch (s) {
      throw S.uploadFeedback.textContent = u("uploads.failed", { name: e.name }), s;
    }
  });
}
for (const e of ["dragenter", "dragover"])
  S.stageViewport.addEventListener(e, (t) => t.preventDefault());
S.stageViewport.addEventListener("drop", (e) => {
  e.preventDefault();
  const t = e.dataTransfer?.files[0];
  if (!t || !y.document) return;
  const n = S.canvas.getBoundingClientRect();
  if (e.clientX < n.left || e.clientX > n.right || e.clientY < n.top || e.clientY > n.bottom) {
    Nl(t, t.type === "image/svg+xml" ? "svg" : "image");
    return;
  }
  const o = {
    x: (e.clientX - n.left) / n.width * y.document.canvas.width - 150,
    y: (e.clientY - n.top) / n.height * y.document.canvas.height - 100
  };
  Nl(t, t.type === "image/svg+xml" ? "svg" : "image", o);
});
function ko(e) {
  Ir = e, y.project && Br("view", e), It();
}
S.historyShortcut.addEventListener("click", () => ko("history"));
S.dockToggle.addEventListener("click", () => {
  const e = !ac();
  Cn(e), e && (Qt() && Sn(), S.layersTab.focus());
});
S.selectTool.addEventListener("click", () => {
  y.document && (Sn(), Un.setOpen(!1), Qt() && Cn(!1), S.canvas.focus());
});
S.positionClose.addEventListener("click", () => Kn(!1));
S.positionPopover.addEventListener("click", (e) => {
  const t = e.target.closest(
    "[data-canvas-anchor], [data-layout]"
  ), n = t?.dataset.canvasAnchor;
  if (n && !t.disabled && y.selection.length > 0 && y.document) {
    const a = Qs(), c = Sv(a);
    if (!c) return;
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
    const f = [], p = d.horizontal === "left" ? 0 : d.horizontal === "right" ? y.document.canvas.width - c.width : (y.document.canvas.width - c.width) / 2, h = d.vertical === "top" ? 0 : d.vertical === "bottom" ? y.document.canvas.height - c.height : (y.document.canvas.height - c.height) / 2;
    for (const v of Jt())
      f.push({ op: "move", id: v.id, dx: p - c.x, dy: h - c.y });
    Kn(!1), oE(`place layer ${t.title.toLowerCase()}`, f);
    return;
  }
  const o = t?.dataset.layout;
  if (!o || t.disabled || y.selection.length === 0) return;
  const r = [...y.selection];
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
  s && (Kn(!1), me("arrange layers", s));
});
document.addEventListener("pointerdown", (e) => {
  const t = e.target;
  xi() && !S.positionPopover.contains(t) && !S.inspector.contains(t) && Kn(!1), zt.isOpen() && !S.contextMenu.contains(t) && zt.close();
});
S.openTemplates.addEventListener("click", () => {
  if (!Un.isVisible()) {
    be(u("editor.noSlotsHint")), Sn(), ko("properties"), Cn(!0);
    return;
  }
  ic(!0), S.templatesPanel.scrollIntoView({ block: "nearest" });
});
S.templatesClose.addEventListener("click", () => ic(!1));
S.zoomOut.addEventListener("click", () => Yr(Js() / 1.2));
S.zoomIn.addEventListener("click", () => Yr(Js() * 1.2));
S.zoomValue.addEventListener("click", () => Yr(null));
S.zoom100.addEventListener("click", () => Yr(1));
S.zoomFit.addEventListener("click", () => Yr(null));
S.panelsToggle.addEventListener("click", () => xo(!br()));
S.editCanvas.addEventListener("click", () => {
  zt.close(), y.selection = [], It(), gt(), ft(), ko("properties"), xo(!1, !1), Cn(!0);
});
function Bv(e) {
  if (!(e.ctrlKey || e.metaKey) || (e.preventDefault(), y.drag || S.overlay.querySelector(".selection-marquee"))) return;
  const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? e.deltaY * 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? e.deltaY * S.stageViewport.clientHeight : e.deltaY, n = Math.exp(-t * Math.log(1.1) / 100);
  pE(n, e.clientX, e.clientY);
}
S.stageViewport.addEventListener("wheel", Bv, { passive: !1 });
Z("rulers").addEventListener("wheel", (e) => {
  if (e.ctrlKey || e.metaKey) Bv(e);
  else {
    const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? S.stageViewport.clientHeight : 1, [n, o] = e.shiftKey && e.deltaX === 0 ? [e.deltaY, 0] : [e.deltaX, e.deltaY];
    S.stageViewport.scrollBy(n * t, o * t);
  }
}, { passive: !1 });
S.stageViewport.addEventListener("scroll", () => {
  !y.document || S.canvas.hidden || !ea() || (xt && (xt.stale = !0), Wn(), xt || Gr(!0));
}, { passive: !0 });
function Vv() {
  S.structure.classList.remove("mobile-open"), Qt() && (Mr.setVisible(!1), S.addPanel.classList.add("collapsed")), S.dockToggle.setAttribute("aria-expanded", String(ac()));
}
const NE = new MutationObserver(nc);
for (const e of [S.workspace, S.addPanel, S.structure])
  NE.observe(e, { attributes: !0, attributeFilter: ["class"] });
const Bc = S.statusChromeRoot.querySelector(".notice-stack");
Bc && new ResizeObserver(() => {
  const e = Bc.offsetHeight;
  S.workspace.style.setProperty("--notice-height", `${e}px`), S.workspace.toggleAttribute("data-notice", e > 0), nc();
}).observe(Bc);
window.addEventListener("resize", () => {
  nc(), Vv();
});
const PE = new ResizeObserver(nc);
PE.observe(S.stageViewport);
Vv();
let _r = !1, dr = null, Jd = !1, Hv = !1, yr = null;
window.addEventListener("keydown", (e) => {
  ["Shift", "Control", "Alt", "Meta"].includes(e.key) || (Jd = !0);
}, { capture: !0 });
window.addEventListener("pointerdown", () => {
  Jd = !1;
}, { capture: !0 });
window.addEventListener("focusin", () => {
  Hv = Jd;
}, { capture: !0 });
S.stageViewport.addEventListener("pointermove", (e) => {
  e.pointerType !== "touch" && (yr = { x: e.clientX, y: e.clientY });
}, { passive: !0 });
S.stageViewport.addEventListener("pointerleave", () => {
  yr = null;
});
S.canvas.addEventListener("blur", () => {
  delete S.canvas.dataset.pointerFocus;
});
function TE() {
  if (!yr) return !1;
  const e = document.elementFromPoint(yr.x, yr.y);
  return e !== null && S.stageViewport.contains(e);
}
function RE(e) {
  e.pointerType !== "touch" && (yr = { x: e.clientX, y: e.clientY }), !(!y.document || S.canvas.hidden) && (fi(e.target) || (S.canvas.dataset.pointerFocus = "", document.activeElement !== S.canvas && S.canvas.focus({ preventScroll: !0 })));
}
window.addEventListener("keyup", (e) => {
  jv(e) || e.code === "Space" && (_r && e.preventDefault(), _r = !1, S.stageViewport.classList.remove("pan-ready"));
});
window.addEventListener("blur", () => {
  _r = !1, S.stageViewport.classList.remove("pan-ready"), dr?.();
});
S.stageViewport.addEventListener("pointerdown", (e) => {
  if (RE(e), e.button !== 1 && !(_r && e.button === 0)) {
    jn();
    return;
  }
  e.preventDefault(), e.stopPropagation(), dr?.();
  let t = { x: e.clientX, y: e.clientY };
  S.stageViewport.classList.add("panning");
  const n = (s) => {
    s.pointerId === e.pointerId && (hE(s.clientX - t.x, s.clientY - t.y), t = { x: s.clientX, y: s.clientY });
  }, o = () => {
    window.removeEventListener("pointermove", n), window.removeEventListener("pointerup", r), window.removeEventListener("pointercancel", r), window.removeEventListener("blur", o), S.stageViewport.classList.remove("panning"), dr === o && (dr = null), xt && (jn(), Wn());
  }, r = (s) => {
    if (s.pointerId !== e.pointerId || (o(), e.button !== 0 || s.type !== "pointerup")) return;
    const a = (c) => {
      c.preventDefault(), c.stopPropagation();
    };
    window.addEventListener("click", a, { capture: !0, once: !0 }), window.setTimeout(() => window.removeEventListener("click", a, { capture: !0 }), 0);
  };
  dr = o, window.addEventListener("pointermove", n), window.addEventListener("pointerup", r), window.addEventListener("pointercancel", r), window.addEventListener("blur", o, { once: !0 });
}, { capture: !0 });
const IE = OS(
  S.stage,
  S.overlay,
  () => !!(y.document && !y.drag && !Pt && !_o.active && !y.editingText && !_r && !dr && !zt.isOpen() && !xi()),
  (e, t) => {
    !e.length && !y.selection.length || (y.selection = t ? [.../* @__PURE__ */ new Set([...y.selection, ...e])] : e, It(), ft(), gt());
  }
), ME = 'button, a[href], summary, [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="tab"], [role="treeitem"]', qv = 'dialog, [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]';
function AE(e) {
  if (!y.document || S.canvas.hidden || y.editingText || dt.isOpen() || zt.isOpen()) return !1;
  const t = e instanceof Element ? e : null;
  return !t || t === document.body || t === document.documentElement ? !0 : fi(t) || t.closest(qv) ? !1 : t === S.canvas || !Hv && TE() ? !0 : S.stageViewport.contains(t) && !t.closest(ME);
}
function fi(e) {
  const t = e;
  return t ? t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable : !1;
}
function Uv() {
  if (y.drag || Pt || y.editingText || dt.isOpen() || gr.isOpen()) return;
  const e = [], t = (s, a, c, l = "commands.actions") => {
    const d = dp.find((f) => f.label === s);
    e.push({
      id: s,
      label: u(s),
      group: u(l),
      icon: a,
      run: c,
      hint: d ? gp(d.id) : void 0
    });
  };
  t("projects.newButton", "ph-plus", () => S.newProject.click()), t("settings.openButton", "ph-gear-six", () => S.settings.click()), t("shortcuts.title", "ph-keyboard", gr.shortcuts), t("agents.dialogTitle", "ph-plugs-connected", () => S.agents.click()), t("fonts.openTools", "ph-text-aa", () => {
    Ee("fonts", () => Vo());
  });
  const n = y.document;
  if (n) {
    t("home.button", "ph-house", Xd), t("export.openButton", "ph-export", () => S.exportButton.click()), t("projects.reloadButton", "ph-arrows-clockwise", () => S.reload.click()), S.undo.disabled || t("history.undo", "ph-arrow-counter-clockwise", () => S.undo.click()), S.redo.disabled || t("history.redo", "ph-arrow-clockwise", () => S.redo.click()), t("shortcuts.panelsToggle", "ph-sidebar", () => S.panelsToggle.click()), t("editor.canvasSizeBackground", "ph-frame-corners", () => S.editCanvas.click());
    for (const { name: s, label: a, icon: c } of _y) t(a, c, () => Ll(s), "view.menu");
    for (const [s, a] of [
      ["properties", "properties.tab"],
      ["layers", "layers.tab"],
      ["history", "history.tab"],
      ["activity", "activity.tab"]
    ])
      t(a, "ph-sidebar-simple", () => {
        Qt() && Sn(), Cn(!0), ko(s);
      });
    for (const [, s, a] of Ms)
      a !== S.addFonts && t(s, "ph-plus", () => a.click());
    for (const s of Yd(Jt()))
      s.kind === "item" && !s.disabled && t(s.key, s.icon, s.run, "editor.selectionTools");
    t("canvas.zoomFitButton", "ph-corners-out", () => S.zoomFit.click(), "canvas.zoomLabel");
    for (const s of [25, 50, 100, 200, 400, 800])
      e.push({
        id: `zoom-${s}`,
        group: u("canvas.zoomLabel"),
        label: `${s}%`,
        icon: "ph-magnifying-glass",
        run: () => Yr(s / 100)
      });
  }
  for (const s of de.all)
    e.push({
      id: `tab-${s.id}`,
      group: u("commands.open"),
      label: rc(s),
      icon: "ph-tabs",
      keywords: s.id,
      run: () => {
        s !== de.active && ui(s.id);
      }
    });
  for (const s of Mv) {
    const a = s.name || s.id;
    de.has(s.id) || e.push({
      id: `project-${s.id}`,
      group: u("projects.recentLabel"),
      label: a,
      keywords: s.id,
      icon: "ph-folder-open",
      run: () => ui(s.id)
    }), s.isTemplate && e.push({
      id: `template-${s.id}`,
      group: u("home.useTemplate"),
      label: a,
      keywords: s.id,
      icon: "ph-copy",
      run: () => Qd(s.id, a)
    });
  }
  if (n)
    for (const [s, { layer: a }] of Ue(De(n)).entries())
      e.push({
        id: `layer-${a.id}`,
        group: u("layers.tab"),
        icon: "ph-stack",
        label: Jv(a, s),
        keywords: a.type === "text" ? a.text.slice(0, 160) : a.type,
        run: () => {
          y.document?.id === n.id && Zv(a.id);
        }
      });
  const o = Es(), r = o?.type === "text" && ut(o);
  for (const s of co.families)
    e.push({
      id: `font-${s}`,
      group: u(r ? "commands.font" : "commands.browseFont"),
      label: s,
      icon: "ph-text-aa",
      run: () => {
        r && o === Es() && ut(o) ? o.fontFamily !== s && me("change font", { op: "update", id: o.id, fontFamily: s }) : Ee("fonts", async () => {
          await Vo();
          const a = document.querySelector(`#font-list [data-family="${CSS.escape(s)}"]`);
          a && (a.tabIndex = -1, a.focus());
        });
      }
    });
  zt.close(), Kn(!1), gr.open(e);
}
Z("command-palette").addEventListener("click", Uv);
window.addEventListener("keydown", (e) => {
  if (gr.isOpen() || xn.busy() || e.isComposing || e.defaultPrevented) return;
  if (_o.active) {
    e.preventDefault(), e.key === "Escape" && _o.cancel();
    return;
  }
  const t = (d) => du(d, e).length > 0, n = e.target instanceof Element && e.target.closest(qv);
  if (!n && !dt.isOpen() && !y.editingText && !y.drag && !Pt && (t("commands") || t("shortcuts") && !fi(e.target))) {
    e.preventDefault(), t("commands") ? Uv() : gr.shortcuts();
    return;
  }
  if (!y.project && e.key !== "Escape" || n && !dt.isOpen() && !zt.isOpen() || jv(e)) return;
  if (e.key === "Escape" && Pt) {
    e.preventDefault(), it();
    return;
  }
  const o = du("panels.toggle", e);
  if (o.includes("global")) {
    e.preventDefault(), xo(!br());
    return;
  }
  if (fi(e.target)) return;
  if (o.includes("canvas") && e.target === S.canvas && !S.canvas.hidden && !y.editingText && !dt.isOpen() && !zt.isOpen() && !S.templatesPanel.classList.contains("open") && !(document.activeElement instanceof Element && document.activeElement.closest("[data-resize-handle], .rotation-handle"))) {
    e.preventDefault(), xo(!br());
    return;
  }
  if (e.target instanceof Element && e.target.closest("button[data-text-align]") && (e.key === "Enter" || e.code === "Space")) return;
  if (e.code === "Space") {
    if (!AE(e.target)) return;
    _r = !0, S.stageViewport.classList.add("pan-ready"), e.preventDefault();
    return;
  }
  if (t("rulers")) {
    if (S.canvas.hidden) return;
    e.preventDefault(), Ll("rulers");
    return;
  }
  if (t("undo") || t("redo")) {
    e.preventDefault(), (e.shiftKey ? S.redo : S.undo).click();
    return;
  }
  if (t("copy")) {
    e.preventDefault(), di();
    return;
  }
  if (t("cut")) {
    e.preventDefault(), Jt().every(ut) && di() && Rs("cut layers");
    return;
  }
  if (t("paste")) {
    e.preventDefault(), Iv();
    return;
  }
  if (t("duplicate")) {
    e.preventDefault();
    const d = Jt();
    d.length && d.every(ut) && Tt("duplicate", d.map((f) => ({ op: "duplicate", id: f.id })));
    return;
  }
  if (t("group") || t("ungroup")) {
    e.preventDefault();
    const d = Jt();
    if (e.shiftKey) {
      const f = d.length === 1 && d[0]?.type === "group" ? d[0] : null;
      f && me("ungroup", { op: "ungroup", id: f.id });
    } else d.length > 1 && d.every(ut) && me("group", { op: "group", ids: d.map((f) => f.id) });
    return;
  }
  if (t("context")) {
    e.preventDefault();
    const d = S.canvas.getBoundingClientRect();
    Is(d.left + d.width / 2, d.top + d.height / 2);
    return;
  }
  if (e.key === "Escape") {
    if (zt.isOpen()) {
      zt.close(), S.canvas.focus();
      return;
    }
    if (dt.isOpen()) {
      dt.close();
      return;
    }
    if (!S.addPanel.classList.contains("collapsed") && !br()) {
      e.preventDefault(), wE();
      return;
    }
    y.selection = [], zt.close(), Kn(!1), It(), gt(), ft();
    return;
  }
  const r = Es(), s = Jt();
  if (t("edit") && r?.type === "text" && ut(r)) {
    e.preventDefault(), Or(r);
    return;
  }
  if (s.length === 0 || s.some((d) => !ut(d))) return;
  if (t("delete")) {
    e.preventDefault(), Rs();
    return;
  }
  const a = e.shiftKey ? 10 : 1, l = {
    ArrowLeft: [-a, 0],
    ArrowRight: [a, 0],
    ArrowUp: [0, -a],
    ArrowDown: [0, a]
  }[e.key];
  l && (t("nudge") || t("nudgeLarge")) && (e.preventDefault(), Tt("nudge selection", s.map((d) => ({
    op: "move",
    id: d.id,
    dx: l[0],
    dy: l[1]
  }))));
});
function xr() {
  it(), xo(!1, !1), zl(null), S.canvas.hidden = !0, S.canvasControlsRoot.hidden = !0, S.canvasHints.hidden = !0, Cv(), lE(), Dv(), As === "add-fonts-section" && Sn(), Un.setOpen(!1), S.canvasEmpty.hidden = !1, hn.show(), sc(), S.undo.disabled = !0, S.redo.disabled = !0, S.version.textContent = "–", It(), gt(), ft();
}
function Zd() {
  return de.size < Tr ? !0 : (be(u("home.tabLimit", { max: Tr }), "error"), !1);
}
async function Wv(e) {
  try {
    return await cc(e), !0;
  } catch (t) {
    const n = t instanceof Ge ? Wr(t) : String(t);
    return be(u("home.createdClosed", { id: e, error: n }), "error"), hn.refresh(), !1;
  }
}
async function Kv(e, t) {
  try {
    await Promise.all([fs.pause(e), Do.pause(e), Fl(e), uv()]);
    const n = await t();
    return fs.forget(e), Do.forget(e), hn.forget(e), ta.delete(e), n;
  } catch (n) {
    throw Ol(e), fs.resume(e), Do.resume(e), n;
  }
}
function Gv(e, t) {
  Us("projects.renameTitle", "common.name", "projects.rename", (n) => {
    Ee("rename project", async () => {
      const o = await Kv(e, () => Gy(e, n));
      be(u("projects.renamed", { oldName: t ?? e, newName: n }));
      const r = de.find(e);
      r && de.rename(e, o.project) && (r.record.state.project = o.project, M1(e, o.project), zd(e), wi(e, null), Ht === e && (Ht = o.project), Ol(o.project), Hn()), await cc(), r && de.active === r && (jo.setCurrentProject(o.project), await Ve()), nn();
    });
  });
}
function Qd(e, t) {
  Us("projects.duplicateTitle", "common.name", "projects.duplicate", (n) => {
    Ee("copy project", async () => {
      if (!Zd()) return;
      const o = await By(e, n);
      await Wv(o.id) && be(u("projects.duplicated", { name: t ?? e, newName: o.id }));
    });
  });
}
function Yv(e, t) {
  const n = t && t !== e ? `${t} (${e})` : e, o = u("projects.deleteConfirm", { name: n });
  window.confirm(o) && Ee("delete project", async () => {
    await Kv(e, () => Qy(e)), await yE(e), be(u("projects.deleted", { name: n })), await cc();
  });
}
S.renameProject.addEventListener("click", () => {
  const e = y.project;
  e && (dt.isOpen() && dt.close(), Gv(e, y.document?.name ?? null));
});
S.duplicateProject.addEventListener("click", () => {
  const e = y.project;
  e && (dt.isOpen() && dt.close(), Qd(e, y.document?.name ?? null));
});
S.deleteProject.addEventListener("click", () => {
  const e = y.project;
  e && (dt.isOpen() && dt.close(), Yv(e, y.document?.name ?? null));
});
function pi(e = so + 1) {
  return yi("", e, { sort: "modified" });
}
async function Xv() {
  try {
    jo.setPageSets(await Sy());
  } catch (e) {
    console.error("could not read the page sets", e);
  }
}
async function cc(e, t = !1) {
  e && (S.search.value = "");
  const n = S.search.value.trim(), o = await (n ? yi(n) : pi());
  eu(o.projects, n, o.unreadable), t || (Xv(), e ? await oa(e) : await hn.refresh(n ? void 0 : o));
}
function eu(e, t, n = []) {
  Qv = Rd({ projects: [...e], unreadable: [...n] }), t || (Mv = e);
  for (const o of e) o.name && ta.set(o.id, o.name);
  jo.setProjects(e, t, y.project, n);
}
let hi = [], An = [], ra = !1, Da = 0, za = !1;
function Jv(e, t) {
  if (e.name) return e.name;
  const n = Al(e), o = n === "rect" ? "shapes.rectangle" : n === "ellipse" ? "shapes.ellipse" : n === "path" ? "shapes.path" : n === "line" ? "shapes.line" : e.type === "text" ? "toolbar.textButton" : "editor.layerGeneric";
  return `${u(o)} ${ge(t + 1)}`;
}
function qf(e) {
  const t = /* @__PURE__ */ new Map();
  for (const [n, { layer: o }] of Ue(De(e)).entries())
    t.set(o.id, Jv(o, n));
  return t;
}
function Xo() {
  const e = y.document, t = /* @__PURE__ */ new Map();
  function n(o) {
    const r = de.find(o.project)?.record.state.document;
    if (!(!r || r.id !== o.documentId))
      return t.has(r) || t.set(r, qf(r)), t.get(r);
  }
  hy({
    agents: hi,
    polling: ra,
    workspace: Gj(An, ta, e ? void 0 : n),
    project: e && y.project ? Yj(An, y.project, e.id, un, qf(e)) : []
  });
}
function Pl(e) {
  hi = e, Uc(e.length);
}
async function Uf(e) {
  return y.project !== e.project && await oa(e.project), y.project !== e.project ? !1 : !y.document || y.document.id !== e.documentId ? (be(u("activity.layerMissing"), "error"), !1) : !0;
}
function Zv(e) {
  const t = y.document && Vy(y.document, e);
  if (!t) {
    be(u("activity.layerMissing"), "error");
    return;
  }
  y.selection = [e], gt(), ft(), It(), Qt() && Cn(!1), jn();
  const n = Js(), o = Ys();
  y.pan = {
    x: (S.stageViewport.clientWidth + o.left - o.right) / 2 - (t.x + t.width / 2) * n,
    y: (S.stageViewport.clientHeight + o.top - o.bottom) / 2 - (t.y + t.height / 2) * n
  }, Wd(y.pan), Wn(), S.canvas.focus({ preventScroll: !0 });
}
Xb({
  open() {
    if (!y.project) {
      Hy();
      return;
    }
    Qt() && Sn(), Cn(!0), ko("activity"), document.getElementById("activity-tab")?.focus();
  },
  focus(e) {
    Ee("focus layer", async () => {
      !e.canFocus || !e.layerId || !await Uf(e) || Zv(e.layerId);
    });
  },
  undo(e) {
    Ee("undo agent step", async () => {
      if (!(!e.canUndo || !await Uf(e))) {
        try {
          const t = await Np(e.project, {
            agentTransaction: e.transaction,
            expectedVersion: e.version
          });
          be(u("status.undoDone", { version: t.version }));
        } catch (t) {
          if (t instanceof Ge && (t.code === "agentStepChanged" || t.code === "versionConflict")) {
            await Ve(), tu(), be(u("activity.agentStepChanged"), "error");
            return;
          }
          throw t;
        }
        await Ve();
      }
    });
  }
});
async function tu() {
  const e = ++Da, t = An, n = hi;
  try {
    const o = await qy();
    if (e !== Da || o.type !== "snapshot") return;
    n === hi && Pl(o.agents);
    const r = An;
    An = Kj(o.activity, t, r);
    for (const { id: s, record: a } of de.all) {
      const c = An.find((l) => l.project === s && l.documentId === a.state.document?.id);
      c && !r.some((l) => l.transaction === c.transaction && l.project === s) && Ln(!1, { project: s, documentId: c.documentId, edit: c });
    }
    Xo();
  } catch {
    e === Da && ra && eb();
  }
}
function LE(e) {
  switch (e.type) {
    case "agents":
      Pl(e.agents), Yy(e.agents);
      return;
    case "snapshot":
      Da++, Pl(e.agents), An = e.activity.slice().reverse(), Ln(za), za && ps(), za = !0;
      break;
    case "project": {
      const t = e.activity;
      An = Wj(An, t);
      const n = y.project === t.project && mo();
      if (Ln(!1, { project: t.project, documentId: t.documentId, edit: t }), t.project === y.project && y.document && t.documentId !== y.document.id && ps(), n) return;
      break;
    }
    case "assets":
      Ln(!1, e);
      break;
    case "workspace":
      ps(), tu(), Ln(!0);
      return;
  }
  Xo();
}
let Qv = "", Wf = !0;
async function eb() {
  if (Wf)
    try {
      const { count: e } = await Uy();
      (!za || ra) && Uc(e);
    } catch (e) {
      e instanceof Ge && e.code.startsWith("http4") && (Wf = !1, Uc(null));
    }
}
let Et = null;
function $E(e) {
  return e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || e instanceof HTMLElement && e.isContentEditable;
}
document.addEventListener("input", (e) => {
  e.target === S.search || e.target instanceof Node && S.canvasEmpty.contains(e.target) || $E(e.target) && (Et = e.target);
}, !0);
document.addEventListener("change", (e) => {
  e.target === Et && (Et = null);
}, !0);
document.addEventListener("focusout", (e) => {
  e.target === Et && (Et = null);
}, !0);
function DE() {
  return Et instanceof Node && !Et.isConnected && (Et = null), Et instanceof HTMLInputElement && Et.type === "number" && _t?.form.contains(Et) || Et instanceof Element && Et.closest("#guides-panel") ? !1 : Et !== null;
}
function tb() {
  return document.visibilityState === "visible" && !xn.busy() && !gr.isOpen() && !document.querySelector("[data-scrubbing]") && !y.drag && !Pt && !xt && !y.editingText && !DE() && Cs() && !document.body.classList.contains("stopped");
}
function mo() {
  return !Dg && tb();
}
const Ot = /* @__PURE__ */ new Map();
let sa = !1, Tl = 0, Rl, Il = !1, os = 0;
function Ln(e, t) {
  if (Cs()) {
    if (e)
      for (const { id: n, record: o } of de.all) {
        const r = o.state.document;
        r && !Ot.has(n) && Ot.set(n, { project: n, documentId: r.id });
      }
    t && de.has(t.project) && Ot.set(t.project, t), (!t || t.project !== y.project) && (sa = !0, Tl++), lc();
  }
}
function lc(e = 0) {
  Il || document.visibilityState !== "visible" || !Cs() || !sa && !Ot.size || (window.clearTimeout(Rl), !e && mo() ? FE() : Rl = window.setTimeout(() => lc(), e || 100));
}
document.addEventListener("visibilitychange", () => {
  !y.project && document.visibilityState === "visible" ? Ln(!1) : lc(), y.project && document.visibilityState === "visible" && ps();
});
async function zE(e) {
  const { project: t, documentId: n, edit: o } = e, r = de.find(t), s = r?.record.state.document;
  if (!r || !s || n !== s.id) return;
  const a = r === de.active, c = a ? un : r.record.historySnapshot;
  if (o && o.transaction === c?.entries.at(-1)?.transaction && o.version === Re(s)) return;
  const l = await Rt.outcome(a ? "follow" : "follow tab", async () => {
    const d = await $s(t, Xe({ project: t, document: n }));
    if (de.find(t) !== r || d.id !== n) return;
    if (!tb() || Rt.size) {
      Ot.get(t) === e && Ot.set(t, { ...e });
      return;
    }
    const f = Re(s) === Re(d) && JSON.stringify(s) === JSON.stringify(d);
    if (f && bp(s, ur(d)), r === de.active)
      f ? cv() : Qn(d), o?.actor.kind === "agent" && o.version === Re(d) && ry([...o.created, ...o.changed], o.actor.detail ?? null, f ? s : d);
    else {
      if (f) return;
      const p = r.record;
      p.state.document = d, p.thumbnailRevision++;
      const h = new Set(Ue(De(d)).map(({ layer: v }) => v.id));
      p.state.selection = p.state.selection.filter((v) => h.has(v)), p.historySnapshot = null, de.markChanged(t), y.project || Xo(), nn();
    }
  }, { background: !0 });
  if (l.status === "refused") {
    const d = l.error;
    if (d instanceof Ge && d.code === "noSuchProject") {
      sa = !0;
      return;
    }
    if (d instanceof Ge && d.code === "noSuchPage") {
      r === de.active && Kr(t);
      return;
    }
    throw d;
  }
}
async function OE() {
  const e = Tl, t = S.search.value.trim(), n = await pi();
  if (!mo()) return;
  if (hn.refresh(n, !0), !S.projectMenu.parentElement.hasAttribute("data-open")) {
    const s = t ? await yi(t) : n;
    if (!mo() || t !== S.search.value.trim()) return;
    Rd(s) !== Qv && eu(s.projects, t, s.unreadable);
  }
  let o = n.projects, r = so + 1;
  for (; o.length === r && de.all.some((s) => !o.some((a) => a.id === s.id)); )
    if (r *= 2, o = (await pi(r)).projects, !mo()) return;
  for (const { id: s, record: a } of de.all) {
    const c = a.state.document, l = o.find((d) => d.id === s);
    c && l && l.documentId === c.id && l.version !== Re(c) && !Ot.has(s) && Ot.set(s, { project: s, documentId: c.id });
  }
  e === Tl && (sa = !1);
}
async function FE() {
  Il = !0;
  try {
    const e = y.project && Ot.get(y.project), t = [...Ot.values()];
    e && t.sort((n, o) => +(o === e) - +(n === e));
    for (const n of t) {
      if (!mo()) break;
      Ot.get(n.project) === n && (await zE(n), Ot.get(n.project) === n && mo() && Ot.delete(n.project));
    }
    sa && mo() && await OE(), os = 0;
  } catch {
    os = Math.min(5e3, os ? os * 2 : 300);
  } finally {
    Il = !1, lc(os);
  }
}
const _E = Xj({
  receive: LE,
  polling(e) {
    ra = e, Xo(), ps();
  },
  poll() {
    document.visibilityState === "visible" && (tu(), Ln(!1), y.project && ot.get(y.project) && Kr(y.project));
  }
});
S.shutdown.addEventListener("click", () => {
  window.confirm(u("projects.stopConfirm")) && Ee("stop", async () => {
    await Wy(), _E(), window.clearTimeout(Rl), S.shutdown.disabled = !0, document.body.classList.add("stopped"), be(u("app.stopped"));
  });
});
Ee("start", async () => {
  const [e, t] = await Promise.all([p1, f1]), n = Pd(t).projects.length === 0 ? requestAnimationFrame(() => hn.showLoading()) : null, o = await u1;
  n !== null && cancelAnimationFrame(n), S.shutdown.hidden = !e.canShutdown, Lr = GS(e.version), Z("setting-version").textContent = e.version, Z("setting-executable").textContent = e.executable ?? "—";
  const r = Xv();
  eb(), Wg();
  const s = "error" in o ? null : o;
  s && eu(s.projects, "", s.unreadable);
  const a = await Mk();
  if (await xE(s ? new Set(s.projects.map((c) => c.id)) : null, t, a?.view), a?.view.home && de.active && await zv(), de.active || (nn(), sc(), "error" in o ? hn.showError(o.error) : hn.show(o)), await Promise.all([r, k1]), a) {
    const c = a.canvasDropped ? ` ${u("updates.canvasDropped")}` : "";
    a.view.tabs.some((l) => de.find(l.id)?.record.state.document?.id !== l.document) ? be(`${u("updates.partial")}${c}`, "error") : (bg(), be(
      `${u(a.rolledBack ? "updates.restored" : "updates.completed", { version: e.version })}${c}`,
      a.rolledBack ? "error" : "info"
    ));
  } else be(u("status.ready", { version: e.version }));
});
