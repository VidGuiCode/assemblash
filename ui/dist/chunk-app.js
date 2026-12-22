import { m as yf, n as xc, c as Wn, u as rt, a as Qa, b as wf, d as fv, O as Na, g as Oo, F as pv, e as hv, f as xf, A as jf, P as Ot, i as mv, h as ei, j as il, C as Sf, k as kf, l as Cf, R as Nf, o as Ef, s as Pf, p as gv, q as vv, r as bv, t as yv, v as wv, w as xv, x as jv, y as Sv, z as kv, B as Cv, D as Ad, E as Nv, G as Yi, H as Ev, I as Pv, J as Tv, K as Dd, L as Ld, M as Rv, N as Ea, Q as Ze, S as Iv, T as Ie, U as Pa, V as Mv, W as Mo, X as Tf, Y as Av, Z as fr, _ as jc, $ as Dv, a0 as Rf, a1 as Lv, a2 as zd, a3 as zv, a4 as Ov, a5 as $v, a6 as If, a7 as ca, a8 as Mf, a9 as Fv, aa as ti, ab as _v, ac as Bv, ad as ns, ae as Vv, af as Af, ag as Od, ah as $d, ai as Df, aj as Ue, ak as ze, al as os, am as Ta, an as Hv, ao as qv, ap as Fd, aq as Uv, ar as cl, as as Wv, at as Lf, au as Xr, av as Sc, aw as ni, ax as Cn, ay as Kv, az as Ur, aA as Rr, aB as zf, aC as Gv, aD as Yv, aE as Xv, aF as Jv, aG as Zv, aH as Of, aI as rs, aJ as $f, aK as oi, aL as _d, aM as Qv, aN as eb, aO as tb, aP as nb, aQ as ob, aR as rb, aS as mo, aT as sb, aU as Ff, aV as ab, aW as _f, aX as ri, aY as ib, aZ as cb, a_ as lb, a$ as Bf, b0 as db, b1 as ll, b2 as ub, b3 as $o, b4 as dl, b5 as fb, b6 as Vf, b7 as ul, b8 as pb, b9 as hb, ba as mb, bb as gb, bc as vb, bd as fl, be as Hf, bf as bb, bg as yb, bh as wb, bi as xb, bj as jb, bk as qf, bl as Sb, bm as kb, bn as Uf, bo as Cb, bp as pl, bq as Wf, br as hl, bs as Ss, bt as Nb, bu as Eb, bv as ml, bw as si, bx as Pb, by as Kf, bz as Tb, bA as Rb, bB as Ib, bC as Bd, bD as Mb, bE as Ab, bF as Db, bG as Lb, bH as zb, bI as Ob, bJ as $b, bK as Fb, bL as _b, bM as Gf, bN as Bb, bO as Vb, bP as Hb, bQ as kc, bR as qb, bS as Ub, bT as Wb, bU as Kb, bV as Gb, bW as Vd, bX as Yb, bY as Xb, bZ as Jb } from "./chunk-main.js";
import { K as Ra, r as m, M as Zb, z as ai, p as pr, t as An, N as Qb, O as ey, f as ve, u as ce, C as Yf, F as Fo, Q as gl, j as a, B as se, a as Oe, c as Ve, x as Je, b as Jt, S as zt, E as ty, i as Vn, V as ii, D as Ia, P as Ut, v as Xf, W as Jf, X as ny, Y as oy, Z as ry, _ as vl, $ as bl, U as bn, a0 as go, d as vt, w as Tt, g as pt, k as Ye, I as Gt, a1 as Ma, l as sy, H as ci, a2 as Ir, h as Zf, a3 as ay, e as li, A as vn, R as er, a4 as Hd, a5 as la, L as Qf, m as We, n as Me, T as X, o as oe, G as je, a6 as iy, J as yl } from "./chunk-mantine-root.js";
import { u as cy, I as Bt, T as qd, S as he } from "./chunk-Title.js";
import { t as u, formatCount as Ke, formatNumber as we, getLocale as Mr, setLocale as ly } from "./i18n.js";
function Aa(e, t) {
  return (n) => {
    if (typeof n != "string" || n.trim().length === 0) throw new Error(t);
    return `${e}-${n}`;
  };
}
function dy(e, t) {
  return e in t ? Ra(t[e]) : Ra(e);
}
function uy(e, t) {
  const n = e.map((o) => ({
    value: o,
    px: dy(o, t)
  }));
  return n.sort((o, r) => o.px - r.px), n;
}
function rr(e) {
  return typeof e == "object" && e !== null ? "base" in e ? e.base : void 0 : e;
}
function so(e, t, n) {
  return t === void 0 && n === void 0 ? e : t !== void 0 && n === void 0 ? Math.max(e, t) : Math.min(t === void 0 && n !== void 0 ? e : Math.max(e, t), n);
}
function fy(e, t) {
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
function nr(e) {
  const t = m.useRef(e);
  return m.useEffect(() => {
    t.current = e;
  }), m.useMemo(() => ((...n) => t.current?.(...n)), []);
}
function di(e, t) {
  const { delay: n, flushOnUnmount: o, leading: r, maxWait: s } = typeof t == "number" ? {
    delay: t,
    flushOnUnmount: !1,
    leading: !1,
    maxWait: void 0
  } : t, i = nr(e), c = m.useRef(0), l = m.useRef(0), d = m.useRef(null), f = m.useMemo(() => {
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
            const N = d.current;
            g(), i(...N);
          }
        }, s));
      }
      if (r && v) {
        i(...h);
        const N = () => {
          g();
        }, j = () => {
          c.current !== 0 && (g(), i(...h));
        }, k = () => {
          g();
        };
        p.flush = j, p.cancel = k, c.current = window.setTimeout(N, n), b();
        return;
      }
      if (r && !v) {
        p._hasPendingCallback = !0;
        const N = () => {
          c.current !== 0 && (g(), i(...h));
        }, j = () => {
          g();
        };
        p.flush = N, p.cancel = j;
        const k = () => {
          g();
        };
        c.current = window.setTimeout(k, n), b();
        return;
      }
      p._hasPendingCallback = !0;
      const w = () => {
        c.current !== 0 && (g(), i(...h));
      }, x = () => {
        g();
      };
      p.flush = w, p.cancel = x, c.current = window.setTimeout(w, n), b();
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
    i,
    n,
    r,
    s
  ]);
  return m.useEffect(() => () => {
    o ? f.flush() : f.cancel();
  }, [f, o]), f;
}
function py(e, t) {
  return Zb("(prefers-color-scheme: dark)", e === "dark", t) ? "dark" : "light";
}
const hy = (e) => (e + 1) % 1e6;
function my() {
  const [, e] = m.useReducer(hy, 0);
  return e;
}
function gy(e, t, n) {
  const o = m.useEffectEvent(t);
  m.useEffect(() => (window.addEventListener(e, o, n), () => window.removeEventListener(e, o, n)), [e]);
}
function ep(e) {
  return {
    x: so(e.x, 0, 1),
    y: so(e.y, 0, 1)
  };
}
function tp(e, t, n = "ltr") {
  const o = m.useRef(!1), r = m.useRef(!1), s = m.useRef(0), i = m.useRef(null), [c, l] = m.useState(!1);
  return m.useEffect(() => (o.current = !0, () => {
    i.current?.();
  }), []), {
    ref: m.useCallback((d) => {
      const f = ({ x: j, y: k }) => {
        cancelAnimationFrame(s.current), s.current = requestAnimationFrame(() => {
          if (o.current && d) {
            d.style.userSelect = "none";
            const T = d.getBoundingClientRect();
            if (T.width && T.height) {
              const A = so((j - T.left) / T.width, 0, 1);
              e({
                x: n === "ltr" ? A : 1 - A,
                y: so((k - T.top) / T.height, 0, 1)
              });
            }
          }
        });
      }, p = () => {
        document.addEventListener("mousemove", w), document.addEventListener("mouseup", g), document.addEventListener("touchmove", N, { passive: !1 }), document.addEventListener("touchend", g);
      }, h = () => {
        document.removeEventListener("mousemove", w), document.removeEventListener("mouseup", g), document.removeEventListener("touchmove", N), document.removeEventListener("touchend", g);
      }, v = () => {
        !r.current && o.current && (r.current = !0, typeof t?.onScrubStart == "function" && t.onScrubStart(), l(!0), p());
      }, g = () => {
        r.current && o.current && (r.current = !1, l(!1), h(), setTimeout(() => {
          typeof t?.onScrubEnd == "function" && t.onScrubEnd();
        }, 0));
      }, b = (j) => {
        v(), j.preventDefault(), w(j);
      }, w = (j) => f({
        x: j.clientX,
        y: j.clientY
      }), x = (j) => {
        j.cancelable && j.preventDefault(), v(), N(j);
      }, N = (j) => {
        j.cancelable && j.preventDefault(), f({
          x: j.changedTouches[0].clientX,
          y: j.changedTouches[0].clientY
        });
      };
      return d?.addEventListener("mousedown", b), d?.addEventListener("touchstart", x, { passive: !1 }), i.current = () => {
        h(), cancelAnimationFrame(s.current);
      }, () => {
        d && (d.removeEventListener("mousedown", b), d.removeEventListener("touchstart", x));
      };
    }, [n, e]),
    active: c
  };
}
function vy(e, t) {
  if (!e || !t) return !1;
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n += 1) if (!fy(e[n], t[n])) return !1;
  return !0;
}
function by(e) {
  const t = m.useRef([]), n = m.useRef(0);
  return vy(t.current, e) || (t.current = e, n.current += 1), [n.current];
}
function Ud(e, t) {
  m.useEffect(e, by(t));
}
function yy(e, t, n = { autoInvoke: !1 }) {
  const o = m.useRef(null), r = nr(e), s = m.useCallback((...c) => {
    o.current || (o.current = window.setTimeout(() => {
      r(...c), o.current = null;
    }, t));
  }, [t]), i = m.useCallback(() => {
    o.current && (window.clearTimeout(o.current), o.current = null);
  }, []);
  return m.useEffect(() => (n.autoInvoke && s(), i), [i, s]), {
    start: s,
    clear: i
  };
}
function wy(e) {
  const t = m.useRef(void 0);
  return m.useEffect(() => {
    t.current = e;
  }, [e]), t.current;
}
function xy() {
  const [e, t] = m.useState(!1);
  return ai(() => {
    t(typeof window < "u" && !jy() && "EyeDropper" in window);
  }, []), {
    supported: e,
    open: m.useCallback((n = {}) => e ? new window.EyeDropper().open(n) : Promise.resolve(void 0), [e])
  };
}
function jy() {
  return navigator.userAgent.includes("OPR");
}
function Sy(e, t, n) {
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
function ky() {
  const [e, t] = m.useState(!1);
  return m.useEffect(() => t(!0), []), e;
}
function Cy(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function Xi(e) {
  return e.current ? e.current.scrollHeight : "auto";
}
function Da(e) {
  return typeof e == "number" && e > 0;
}
function Ny({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const i = {
    height: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, c = m.useEffectEvent(() => o?.()), l = m.useEffectEvent(() => n?.()), d = m.useRef(null), [f, p] = m.useState(r ? {} : i), [h, v] = m.useState(r ? "entered" : "exited"), g = (j) => {
    An.flushSync(() => p(j));
  }, b = (j) => {
    g((k) => ({
      ...k,
      ...j
    }));
  }, w = (j) => {
    const k = e ?? Cy(j);
    return { transition: `height ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, x = m.useRef(0);
  pr(() => {
    x.current += 1;
    const j = x.current, k = () => x.current === j;
    e !== 0 && c(), r ? window.requestAnimationFrame(() => {
      !k() || !d.current || (An.flushSync(() => v("entering")), b({
        willChange: "height",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !d.current) return;
        const T = Xi(d);
        if (!Da(T)) {
          g({}), v("entered"), l();
          return;
        }
        b({
          ...w(T),
          height: T
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!k() || !d.current) return;
      An.flushSync(() => v("exiting"));
      const T = Xi(d);
      if (!Da(T)) {
        g(i), v("exited"), l();
        return;
      }
      b({
        ...w(T),
        willChange: "height",
        height: T
      }), window.requestAnimationFrame(() => {
        !k() || !d.current || b({
          height: 0,
          overflow: "hidden"
        });
      });
    });
  }, [r]);
  const N = (j) => {
    if (!(j.target !== d.current || j.propertyName !== "height"))
      if (r) {
        const k = Xi(d);
        k === f.height ? g({}) : b({ height: k }), v("entered"), l();
      } else f.height === 0 && (g(i), v("exited"), l());
  };
  return {
    state: h,
    getCollapseProps: (j) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: yf(d, j?.ref),
      onTransitionEnd: N,
      style: {
        boxSizing: "border-box",
        ...j?.style,
        ...f
      }
    })
  };
}
function Ey(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function Ji(e) {
  return e.current ? e.current.scrollWidth : "auto";
}
function Py({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const i = {
    width: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, c = m.useEffectEvent(() => o?.()), l = m.useEffectEvent(() => n?.()), d = m.useRef(null), [f, p] = m.useState(r ? {} : i), [h, v] = m.useState(r ? "entered" : "exited"), g = (j) => {
    An.flushSync(() => p(j));
  }, b = (j) => {
    g((k) => ({
      ...k,
      ...j
    }));
  }, w = (j) => {
    const k = e ?? Ey(j);
    return { transition: `width ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, x = m.useRef(0);
  pr(() => {
    x.current += 1;
    const j = x.current, k = () => x.current === j;
    e !== 0 && c(), r ? window.requestAnimationFrame(() => {
      !k() || !d.current || (An.flushSync(() => v("entering")), b({
        willChange: "width",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !d.current) return;
        const T = Ji(d);
        if (!Da(T)) {
          g({}), v("entered"), l();
          return;
        }
        b({
          ...w(T),
          width: T
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!k() || !d.current) return;
      An.flushSync(() => v("exiting"));
      const T = Ji(d);
      if (!Da(T)) {
        g(i), v("exited"), l();
        return;
      }
      b({
        ...w(T),
        willChange: "width",
        width: T
      }), window.requestAnimationFrame(() => {
        !k() || !d.current || b({
          width: 0,
          overflow: "hidden"
        });
      });
    });
  }, [r]);
  const N = (j) => {
    if (!(j.target !== d.current || j.propertyName !== "width"))
      if (r) {
        const k = Ji(d);
        k === f.width ? g({}) : b({ width: k }), v("entered"), l();
      } else f.width === 0 && (g(i), v("exited"), l());
  };
  return {
    state: h,
    getCollapseProps: (j) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: yf(d, j?.ref),
      onTransitionEnd: N,
      style: {
        boxSizing: "border-box",
        ...j?.style,
        ...f
      }
    })
  };
}
function np() {
  return typeof process < "u" && process.env, "development";
}
function op(e) {
  const t = /* @__PURE__ */ new Map();
  return (...n) => {
    const o = JSON.stringify(n);
    if (t.has(o)) return t.get(o);
    const r = e(...n);
    return t.set(o, r), r;
  };
}
function Ty(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
function da(e, t = document) {
  const n = t.querySelector(e);
  if (n) return n;
  const o = t.querySelectorAll("*");
  for (let r = 0; r < o.length; r += 1) {
    const s = o[r];
    if (s.shadowRoot) {
      const i = da(e, s.shadowRoot);
      if (i) return i;
    }
  }
  return null;
}
function Nn(e, t = document) {
  const n = [], o = t.querySelectorAll(e);
  n.push(...Array.from(o));
  const r = t.querySelectorAll("*");
  for (let s = 0; s < r.length; s += 1) {
    const i = r[s];
    if (i.shadowRoot) {
      const c = Nn(e, i.shadowRoot);
      n.push(...c);
    }
  }
  return n;
}
function hn(e) {
  if (!e) return document;
  const t = e.getRootNode();
  return t instanceof ShadowRoot || t instanceof Document ? t : document;
}
function ks(e, t) {
  return typeof e == "boolean" ? e : t.autoContrast;
}
function Wd(e) {
  const t = document.createElement("style");
  return t.setAttribute("data-mantine-styles", "inline"), t.innerHTML = "*, *::before, *::after {transition: none !important;}", t.setAttribute("data-mantine-disable-transition", "true"), e && t.setAttribute("nonce", e), document.head.appendChild(t), () => document.querySelectorAll("[data-mantine-disable-transition]").forEach((o) => o.remove());
}
function Ry({ keepTransitions: e } = {}) {
  const t = m.useRef(xc), n = m.useRef(-1), o = m.use(Qb), r = ey(), s = m.useRef(r?.());
  if (!o) throw new Error("[@mantine/core] MantineProvider was not found in tree");
  const i = (p) => {
    o.setColorScheme(p), t.current = e ? () => {
    } : Wd(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, c = () => {
    o.clearColorScheme(), t.current = e ? () => {
    } : Wd(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, l = py("light", { getInitialValueInEffect: !1 }), d = o.colorScheme === "auto" ? l : o.colorScheme, f = m.useCallback(() => i(d === "light" ? "dark" : "light"), [i, d]);
  return m.useEffect(() => () => {
    t.current?.(), window.clearTimeout(n.current);
  }, []), {
    colorScheme: o.colorScheme,
    setColorScheme: i,
    clearColorScheme: c,
    toggleColorScheme: f
  };
}
function La(e, t) {
  return Array.isArray(e) ? [...e].reduce((n, o) => ({
    ...n,
    ...La(o, t)
  }), {}) : typeof e == "function" ? e(t) : e ?? {};
}
const Iy = {
  transitionDuration: 200,
  transitionTimingFunction: "ease",
  animateOpacity: !0,
  orientation: "vertical",
  keepMounted: !0,
  keepMountedMode: "activity"
}, rp = ve((e) => {
  const { children: t, expanded: n, transitionDuration: o, transitionTimingFunction: r, style: s, onTransitionEnd: i, onTransitionStart: c, animateOpacity: l, keepMounted: d, keepMountedMode: f, ref: p, orientation: h, ...v } = ce("Collapse", Iy, e), g = Yf(), b = Fo(), w = gl(), x = b.respectReducedMotion && w ? 0 : o, N = (h === "horizontal" ? Py : Ny)({
    expanded: n,
    transitionDuration: x,
    transitionTimingFunction: r,
    onTransitionEnd: i,
    onTransitionStart: c,
    keepMounted: !1
  });
  if (x === 0)
    return d === !0 && (f === "display-none" || g !== "test") ? f === "display-none" ? /* @__PURE__ */ a.jsx(se, {
      ...v,
      style: {
        ...La(s, b),
        ...n ? {} : { display: "none" }
      },
      ref: p,
      children: t
    }) : /* @__PURE__ */ a.jsx(m.Activity, {
      mode: n ? "visible" : "hidden",
      children: /* @__PURE__ */ a.jsx(se, {
        ...v,
        style: s,
        ref: p,
        children: t
      })
    }) : n ? /* @__PURE__ */ a.jsx(se, {
      ...v,
      style: s,
      ref: p,
      children: t
    }) : null;
  const j = N.state === "exited";
  let k;
  return d === !1 ? k = j ? null : t : d === !0 ? k = f === "display-none" ? t : /* @__PURE__ */ a.jsx(m.Activity, {
    mode: j ? "hidden" : "visible",
    children: t
  }) : k = t, /* @__PURE__ */ a.jsx(se, {
    ...v,
    ...N.getCollapseProps({
      style: {
        opacity: n || !l ? 1 : 0,
        transition: l ? `opacity ${x}ms ${r}` : "none",
        ...La(s, b),
        ...d && f === "display-none" && j ? { display: "none" } : {}
      },
      ref: p
    }),
    children: k
  });
});
rp.displayName = "@mantine/core/Collapse";
const [My, Zt] = Wn("ScrollArea.Root component was not found in tree");
function uo(e, t) {
  const n = m.useEffectEvent(t);
  ai(() => {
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
function Ay(e) {
  const { style: t, ...n } = e, o = Zt(), [r, s] = m.useState(0), [i, c] = m.useState(0), l = !!(r && i);
  return uo(o.scrollbarX, () => {
    const d = o.scrollbarX?.offsetHeight || 0;
    o.onCornerHeightChange(d), c(d);
  }), uo(o.scrollbarY, () => {
    const d = o.scrollbarY?.offsetWidth || 0;
    o.onCornerWidthChange(d), s(d);
  }), l ? /* @__PURE__ */ a.jsx("div", {
    ...n,
    style: {
      ...t,
      width: r,
      height: i
    }
  }) : null;
}
function Dy(e) {
  const t = Zt(), n = !!(t.scrollbarX && t.scrollbarY);
  return t.type !== "scroll" && n ? /* @__PURE__ */ a.jsx(Ay, { ...e }) : null;
}
const Ly = {
  scrollHideDelay: 1e3,
  type: "hover"
};
function sp(e) {
  const { type: t, scrollHideDelay: n, scrollbars: o, getStyles: r, ref: s, ...i } = ce("ScrollAreaRoot", Ly, e), [c, l] = m.useState(null), [d, f] = m.useState(null), [p, h] = m.useState(null), [v, g] = m.useState(null), [b, w] = m.useState(null), [x, N] = m.useState(0), [j, k] = m.useState(0), [T, A] = m.useState(!1), [L, C] = m.useState(!1), M = rt(s, l);
  return /* @__PURE__ */ a.jsx(My, {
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
      scrollbarXEnabled: T,
      onScrollbarXEnabledChange: A,
      scrollbarY: b,
      onScrollbarYChange: w,
      scrollbarYEnabled: L,
      onScrollbarYEnabledChange: C,
      onCornerWidthChange: N,
      onCornerHeightChange: k,
      getStyles: r
    },
    children: /* @__PURE__ */ a.jsx(se, {
      ...i,
      ref: M,
      __vars: {
        "--sa-corner-width": o !== "xy" ? "0px" : `${x}px`,
        "--sa-corner-height": o !== "xy" ? "0px" : `${j}px`
      }
    })
  });
}
sp.displayName = "@mantine/core/ScrollAreaRoot";
function ap(e, t) {
  const n = e / t;
  return Number.isNaN(n) ? 0 : n;
}
function ui(e) {
  const t = ap(e.viewport, e.content), n = e.scrollbar.paddingStart + e.scrollbar.paddingEnd, o = (e.scrollbar.size - n) * t;
  return Math.max(o, 18);
}
function ip(e, t) {
  return (n) => {
    if (e[0] === e[1] || t[0] === t[1]) return t[0];
    const o = (t[1] - t[0]) / (e[1] - e[0]);
    return t[0] + o * (n - e[0]);
  };
}
function zy(e, [t, n]) {
  return Math.min(n, Math.max(t, e));
}
function Kd(e, t, n = "ltr") {
  const o = ui(t), r = t.scrollbar.paddingStart + t.scrollbar.paddingEnd, s = t.scrollbar.size - r, i = t.content - t.viewport, c = s - o, l = zy(e, n === "ltr" ? [0, i] : [i * -1, 0]);
  return ip([0, i], [0, c])(l);
}
function Oy(e, t, n, o = "ltr") {
  const r = ui(n), s = r / 2, i = t || s, c = r - i, l = n.scrollbar.paddingStart + i, d = n.scrollbar.size - n.scrollbar.paddingEnd - c, f = n.content - n.viewport, p = o === "ltr" ? [0, f] : [f * -1, 0];
  return ip([l, d], p)(e);
}
function cp(e, t) {
  return e > 0 && e < t;
}
function to(e) {
  return e ? parseInt(e, 10) : 0;
}
function No(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return (o) => {
    e?.(o), (n === !1 || !o.defaultPrevented) && t?.(o);
  };
}
const [$y, lp] = Wn("ScrollAreaScrollbar was not found in tree");
function dp(e) {
  const { sizes: t, hasThumb: n, onThumbChange: o, onThumbPointerUp: r, onThumbPointerDown: s, onThumbPositionChange: i, onDragScroll: c, onWheelScroll: l, onResize: d, ref: f, ...p } = e, h = Zt(), [v, g] = m.useState(null), b = rt(f, g), w = m.useRef(null), x = m.useRef(""), { viewport: N } = h, j = t.content - t.viewport, k = m.useEffectEvent(l), T = nr(i), A = di(d, 10), L = (C) => {
    if (w.current) {
      const M = C.clientX - w.current.left, P = C.clientY - w.current.top;
      c({
        x: M,
        y: P
      });
    }
  };
  return m.useEffect(() => {
    const C = (M) => {
      const P = M.target;
      v?.contains(P) && k(M, j);
    };
    return document.addEventListener("wheel", C, { passive: !1 }), () => document.removeEventListener("wheel", C, { passive: !1 });
  }, [
    N,
    v,
    j
  ]), m.useEffect(T, [t, T]), uo(v, A), uo(h.content, A), /* @__PURE__ */ a.jsx($y, {
    value: {
      scrollbar: v,
      hasThumb: n,
      onThumbChange: nr(o),
      onThumbPointerUp: nr(r),
      onThumbPositionChange: T,
      onThumbPointerDown: nr(s)
    },
    children: /* @__PURE__ */ a.jsx("div", {
      ...p,
      ref: b,
      "data-mantine-scrollbar": !0,
      style: {
        position: "absolute",
        ...p.style
      },
      onPointerDown: No(e.onPointerDown, (C) => {
        C.preventDefault(), C.button === 0 && (C.target.setPointerCapture(C.pointerId), w.current = v.getBoundingClientRect(), x.current = document.body.style.webkitUserSelect, document.body.style.webkitUserSelect = "none", L(C));
      }),
      onPointerMove: No(e.onPointerMove, L),
      onPointerUp: No(e.onPointerUp, (C) => {
        const M = C.target;
        M.hasPointerCapture(C.pointerId) && (C.preventDefault(), M.releasePointerCapture(C.pointerId));
      }),
      onLostPointerCapture: () => {
        document.body.style.webkitUserSelect = x.current, w.current = null;
      }
    })
  });
}
const up = (e) => {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, i = Zt(), [c, l] = m.useState(), d = m.useRef(null), f = rt(r, d, i.onScrollbarXChange);
  return m.useEffect(() => {
    d.current && l(getComputedStyle(d.current));
  }, [d]), /* @__PURE__ */ a.jsx(dp, {
    "data-orientation": "horizontal",
    ...s,
    ref: f,
    sizes: t,
    style: {
      ...o,
      "--sa-thumb-width": `${ui(t)}px`
    },
    onThumbPointerDown: (p) => e.onThumbPointerDown(p.x),
    onDragScroll: (p) => e.onDragScroll(p.x),
    onWheelScroll: (p, h) => {
      if (i.viewport) {
        const v = i.viewport.scrollLeft + p.deltaX;
        e.onWheelScroll(v), cp(v, h) && p.preventDefault();
      }
    },
    onResize: () => {
      d.current && i.viewport && c && n({
        content: i.viewport.scrollWidth,
        viewport: i.viewport.offsetWidth,
        scrollbar: {
          size: d.current.clientWidth,
          paddingStart: to(c.paddingLeft),
          paddingEnd: to(c.paddingRight)
        }
      });
    }
  });
};
up.displayName = "@mantine/core/ScrollAreaScrollbarX";
function fp(e) {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, i = Zt(), [c, l] = m.useState(), d = m.useRef(null), f = rt(r, d, i.onScrollbarYChange);
  return m.useEffect(() => {
    d.current && l(window.getComputedStyle(d.current));
  }, []), /* @__PURE__ */ a.jsx(dp, {
    ...s,
    "data-orientation": "vertical",
    ref: f,
    sizes: t,
    style: {
      "--sa-thumb-height": `${ui(t)}px`,
      ...o
    },
    onThumbPointerDown: (p) => e.onThumbPointerDown(p.y),
    onDragScroll: (p) => e.onDragScroll(p.y),
    onWheelScroll: (p, h) => {
      if (i.viewport) {
        const v = i.viewport.scrollTop + p.deltaY;
        e.onWheelScroll(v), cp(v, h) && p.preventDefault();
      }
    },
    onResize: () => {
      d.current && i.viewport && c && n({
        content: i.viewport.scrollHeight,
        viewport: i.viewport.offsetHeight,
        scrollbar: {
          size: d.current.clientHeight,
          paddingStart: to(c.paddingTop),
          paddingEnd: to(c.paddingBottom)
        }
      });
    }
  });
}
fp.displayName = "@mantine/core/ScrollAreaScrollbarY";
function fi(e) {
  const { orientation: t = "vertical", ...n } = e, { dir: o } = Qa(), r = Zt(), s = m.useRef(null), i = m.useRef(0), [c, l] = m.useState({
    content: 0,
    viewport: 0,
    scrollbar: {
      size: 0,
      paddingStart: 0,
      paddingEnd: 0
    }
  }), d = ap(c.viewport, c.content), f = {
    ...n,
    sizes: c,
    onSizesChange: l,
    hasThumb: d > 0 && d < 1,
    onThumbChange: (h) => {
      s.current = h;
    },
    onThumbPointerUp: () => {
      i.current = 0;
    },
    onThumbPointerDown: (h) => {
      i.current = h;
    }
  }, p = (h, v) => Oy(h, i.current, c, v);
  return t === "horizontal" ? /* @__PURE__ */ a.jsx(up, {
    ...f,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const h = r.viewport.scrollLeft, v = Kd(h, c, o);
        s.current.style.transform = `translate3d(${v}px, 0, 0)`;
      }
    },
    onWheelScroll: (h) => {
      r.viewport && (r.viewport.scrollLeft = h);
    },
    onDragScroll: (h) => {
      r.viewport && (r.viewport.scrollLeft = p(h, o));
    }
  }) : t === "vertical" ? /* @__PURE__ */ a.jsx(fp, {
    ...f,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const h = r.viewport.scrollTop, v = Kd(h, c);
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
fi.displayName = "@mantine/core/ScrollAreaScrollbarVisible";
function wl(e) {
  const t = Zt(), { forceMount: n, ...o } = e, [r, s] = m.useState(!1), i = e.orientation === "horizontal", c = di(() => {
    if (t.viewport) {
      const l = t.viewport.offsetWidth < t.viewport.scrollWidth, d = t.viewport.offsetHeight < t.viewport.scrollHeight;
      s(i ? l : d);
    }
  }, 10);
  return uo(t.viewport, c), uo(t.content, c), n || r ? /* @__PURE__ */ a.jsx(fi, {
    "data-state": r ? "visible" : "hidden",
    ...o
  }) : null;
}
wl.displayName = "@mantine/core/ScrollAreaScrollbarAuto";
function pp(e) {
  const { forceMount: t, ...n } = e, o = Zt(), [r, s] = m.useState(!1);
  return m.useEffect(() => {
    const { scrollArea: i } = o;
    let c = 0;
    if (i) {
      const l = () => {
        window.clearTimeout(c), s(!0);
      }, d = () => {
        c = window.setTimeout(() => s(!1), o.scrollHideDelay);
      };
      return i.addEventListener("pointerenter", l), i.addEventListener("pointerleave", d), () => {
        window.clearTimeout(c), i.removeEventListener("pointerenter", l), i.removeEventListener("pointerleave", d);
      };
    }
  }, [o.scrollArea, o.scrollHideDelay]), t || r ? /* @__PURE__ */ a.jsx(wl, {
    "data-state": r ? "visible" : "hidden",
    ...n
  }) : null;
}
pp.displayName = "@mantine/core/ScrollAreaScrollbarHover";
function Fy(e) {
  const { forceMount: t, ...n } = e, o = Zt(), r = e.orientation === "horizontal", [s, i] = m.useState("hidden"), c = di(() => i("idle"), 100);
  return m.useEffect(() => {
    if (s === "idle") {
      const l = window.setTimeout(() => i("hidden"), o.scrollHideDelay);
      return () => window.clearTimeout(l);
    }
  }, [s, o.scrollHideDelay]), m.useEffect(() => {
    const { viewport: l } = o, d = r ? "scrollLeft" : "scrollTop";
    if (l) {
      let f = l[d];
      const p = () => {
        const h = l[d];
        f !== h && (i("scrolling"), c()), f = h;
      };
      return l.addEventListener("scroll", p), () => l.removeEventListener("scroll", p);
    }
  }, [
    o.viewport,
    r,
    c
  ]), t || s !== "hidden" ? /* @__PURE__ */ a.jsx(fi, {
    "data-state": s === "hidden" ? "hidden" : "visible",
    ...n,
    onPointerEnter: No(e.onPointerEnter, () => i("interacting")),
    onPointerLeave: No(e.onPointerLeave, () => i("idle"))
  }) : null;
}
function Cc(e) {
  const { forceMount: t, ...n } = e, o = Zt(), { onScrollbarXEnabledChange: r, onScrollbarYEnabledChange: s } = o, i = e.orientation === "horizontal";
  return m.useEffect(() => (i ? r(!0) : s(!0), () => {
    i ? r(!1) : s(!1);
  }), [
    i,
    r,
    s
  ]), o.type === "hover" ? /* @__PURE__ */ a.jsx(pp, {
    ...n,
    forceMount: t
  }) : o.type === "scroll" ? /* @__PURE__ */ a.jsx(Fy, {
    ...n,
    forceMount: t
  }) : o.type === "auto" ? /* @__PURE__ */ a.jsx(wl, {
    ...n,
    forceMount: t
  }) : o.type === "always" ? /* @__PURE__ */ a.jsx(fi, { ...n }) : null;
}
Cc.displayName = "@mantine/core/ScrollAreaScrollbar";
function _y(e, t = () => {
}) {
  let n = {
    left: e.scrollLeft,
    top: e.scrollTop
  }, o = 0;
  return (function r() {
    const s = {
      left: e.scrollLeft,
      top: e.scrollTop
    }, i = n.left !== s.left, c = n.top !== s.top;
    (i || c) && t(), n = s, o = window.requestAnimationFrame(r);
  })(), () => window.cancelAnimationFrame(o);
}
function hp(e) {
  const { style: t, ref: n, ...o } = e, r = Zt(), s = lp(), { onThumbPositionChange: i } = s, c = rt(n, s.onThumbChange), l = m.useRef(void 0), d = di(() => {
    l.current && (l.current(), l.current = void 0);
  }, 100);
  return m.useEffect(() => {
    const { viewport: f } = r;
    if (f) {
      const p = () => {
        if (d(), !l.current) {
          const h = _y(f, i);
          l.current = h, i();
        }
      };
      return i(), f.addEventListener("scroll", p), () => f.removeEventListener("scroll", p);
    }
  }, [
    r.viewport,
    d,
    i
  ]), /* @__PURE__ */ a.jsx("div", {
    "data-state": s.hasThumb ? "visible" : "hidden",
    ...o,
    ref: c,
    style: {
      width: "var(--sa-thumb-width)",
      height: "var(--sa-thumb-height)",
      ...t
    },
    onPointerDownCapture: No(e.onPointerDownCapture, (f) => {
      const p = f.target.getBoundingClientRect(), h = f.clientX - p.left, v = f.clientY - p.top;
      s.onThumbPointerDown({
        x: h,
        y: v
      });
    }),
    onPointerUp: No(e.onPointerUp, s.onThumbPointerUp)
  });
}
hp.displayName = "@mantine/core/ScrollAreaThumb";
function Nc(e) {
  const { forceMount: t, ...n } = e, o = lp();
  return t || o.hasThumb ? /* @__PURE__ */ a.jsx(hp, { ...n }) : null;
}
Nc.displayName = "@mantine/core/ScrollAreaThumb";
function mp({ children: e, style: t, ref: n, onWheel: o, ...r }) {
  const s = Zt(), i = rt(n, s.onViewportChange), c = (l) => {
    if (o?.(l), s.scrollbarXEnabled && s.viewport && l.shiftKey) {
      const { scrollTop: d, scrollHeight: f, clientHeight: p, scrollWidth: h, clientWidth: v } = s.viewport, g = d < 1, b = d >= f - p - 1;
      h > v && (g || b) && l.stopPropagation();
    }
  };
  return /* @__PURE__ */ a.jsx(se, {
    ...r,
    ref: i,
    onWheel: c,
    "data-scrollarea-viewport": !0,
    style: {
      overflowX: s.scrollbarXEnabled ? "scroll" : "hidden",
      overflowY: s.scrollbarYEnabled ? "scroll" : "hidden",
      ...t
    },
    children: /* @__PURE__ */ a.jsx("div", {
      ...s.getStyles("content"),
      ref: s.onContentChange,
      children: e
    })
  });
}
mp.displayName = "@mantine/core/ScrollAreaViewport";
var xl = {
  root: "m_d57069b5",
  content: "m_b1336c6",
  viewport: "m_c0783ff9",
  viewportInner: "m_f8f631dd",
  scrollbar: "m_c44ba933",
  thumb: "m_d8b5e363",
  corner: "m_21657268"
};
const gp = {
  scrollHideDelay: 1e3,
  type: "hover",
  scrollbars: "xy"
}, vp = Ve((e, { scrollbarSize: t, overscrollBehavior: n, scrollbars: o }) => {
  let r = n;
  return n && o && (o === "x" ? r = `${n} auto` : o === "y" && (r = `auto ${n}`)), { root: {
    "--scrollarea-scrollbar-size": Je(t),
    "--scrollarea-over-scroll-behavior": r
  } };
}), xn = ve((e) => {
  const t = ce("ScrollArea", gp, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, scrollbarSize: c, vars: l, type: d, scrollHideDelay: f, viewportProps: p, viewportRef: h, onScrollPositionChange: v, children: g, offsetScrollbars: b, scrollbars: w, onBottomReached: x, onTopReached: N, onLeftReached: j, onRightReached: k, overscrollBehavior: T, startScrollPosition: A, verticalScrollbarPosition: L, attributes: C, ...M } = t, [P, O] = m.useState(!1), [D, F] = m.useState(!1), [_, V] = m.useState(!1), R = m.useRef(!0), E = m.useRef(!1), I = m.useRef(!0), $ = m.useRef(!1), B = Oe({
    name: "ScrollArea",
    props: t,
    classes: xl,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: C,
    vars: l,
    varsResolver: vp
  }), G = m.useRef(null), [z, Y] = m.useState(null), Q = m.useCallback((re) => {
    Y((ue) => ue === re ? ue : re);
  }, []), ae = wf([
    h,
    G,
    Q
  ]);
  return uo(b === "present" ? z : null, () => {
    const re = G.current;
    re && (F(re.scrollHeight > re.clientHeight), V(re.scrollWidth > re.clientWidth));
  }), ai(() => {
    A && G.current && G.current.scrollTo({
      left: A.x ?? 0,
      top: A.y ?? 0
    });
  }, []), /* @__PURE__ */ a.jsxs(sp, {
    getStyles: B,
    type: d === "never" ? "always" : d,
    scrollHideDelay: f,
    scrollbars: w,
    ...B("root"),
    ...M,
    children: [
      /* @__PURE__ */ a.jsx(mp, {
        ...p,
        ...B("viewport", { style: p?.style }),
        ref: ae,
        "data-offset-scrollbars": b === !0 ? "xy" : b || void 0,
        "data-scrollbars": w || void 0,
        "data-vertical-scrollbar-position": L || void 0,
        "data-horizontal-hidden": b === "present" && !_ ? "true" : void 0,
        "data-vertical-hidden": b === "present" && !D ? "true" : void 0,
        onScroll: (re) => {
          p?.onScroll?.(re), v?.({
            x: re.currentTarget.scrollLeft,
            y: re.currentTarget.scrollTop
          });
          const { scrollTop: ue, scrollHeight: fe, clientHeight: Ne, scrollLeft: te, scrollWidth: W, clientWidth: le } = re.currentTarget, pe = ue - (fe - Ne) >= -0.8, me = ue === 0;
          pe && !E.current && x?.(), me && !R.current && N?.(), E.current = pe, R.current = me;
          const ee = te - (W - le) >= -0.8, U = te === 0;
          ee && !$.current && k?.(), U && !I.current && j?.(), $.current = ee, I.current = U;
        },
        children: g
      }),
      (w === "xy" || w === "x") && /* @__PURE__ */ a.jsx(Cc, {
        ...B("scrollbar"),
        orientation: "horizontal",
        "data-vertical-scrollbar-position": L || void 0,
        "data-hidden": d === "never" || b === "present" && !_ ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => O(!0),
        onMouseLeave: () => O(!1),
        children: /* @__PURE__ */ a.jsx(Nc, { ...B("thumb") })
      }),
      (w === "xy" || w === "y") && /* @__PURE__ */ a.jsx(Cc, {
        ...B("scrollbar"),
        orientation: "vertical",
        "data-vertical-scrollbar-position": L || void 0,
        "data-hidden": d === "never" || b === "present" && !D ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => O(!0),
        onMouseLeave: () => O(!1),
        children: /* @__PURE__ */ a.jsx(Nc, { ...B("thumb") })
      }),
      /* @__PURE__ */ a.jsx(Dy, {
        ...B("corner"),
        "data-vertical-scrollbar-position": L || void 0,
        "data-hovered": P || void 0,
        "data-hidden": d === "never" || void 0
      })
    ]
  });
});
xn.displayName = "@mantine/core/ScrollArea";
const jl = ve((e) => {
  const { children: t, classNames: n, styles: o, scrollbarSize: r, scrollHideDelay: s, type: i, dir: c, offsetScrollbars: l, overscrollBehavior: d, viewportRef: f, onScrollPositionChange: p, unstyled: h, variant: v, viewportProps: g, scrollbars: b, style: w, vars: x, onBottomReached: N, onTopReached: j, startScrollPosition: k, verticalScrollbarPosition: T, onOverflowChange: A, ...L } = ce("ScrollAreaAutosize", gp, e), C = m.useRef(null), [M, P] = m.useState(null), O = m.useCallback((R) => {
    P((E) => E === R ? E : R);
  }, []), D = wf([
    f,
    C,
    O
  ]), F = m.useRef(!1), _ = m.useRef(!1), V = m.useEffectEvent(() => {
    const R = C.current;
    if (!R || !A) return;
    const E = R.scrollHeight > R.clientHeight;
    E !== F.current && (_.current ? A(E) : (_.current = !0, E && A(!0)), F.current = E);
  });
  return uo(A ? M : null, V), /* @__PURE__ */ a.jsx(se, {
    ...L,
    variant: v,
    style: [{
      display: "flex",
      overflow: "hidden"
    }, w],
    children: /* @__PURE__ */ a.jsx(se, {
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
      children: /* @__PURE__ */ a.jsx(xn, {
        classNames: n,
        styles: o,
        scrollHideDelay: s,
        scrollbarSize: r,
        type: i,
        dir: c,
        offsetScrollbars: l,
        overscrollBehavior: d,
        viewportRef: D,
        onScrollPositionChange: p,
        unstyled: h,
        variant: v,
        viewportProps: g,
        vars: x,
        scrollbars: b,
        onBottomReached: N,
        onTopReached: j,
        startScrollPosition: k,
        verticalScrollbarPosition: T,
        "data-autosize": "true",
        children: t
      })
    })
  });
});
xn.classes = xl;
xn.varsResolver = vp;
jl.displayName = "@mantine/core/ScrollAreaAutosize";
jl.classes = xl;
xn.Autosize = jl;
const By = {
  duration: 100,
  transition: "fade"
};
function Gd(e, t) {
  return {
    ...By,
    ...t,
    ...e
  };
}
const [Vy, Kn] = Wn("ModalBase component was not found in tree");
function Hy({ opened: e, transitionDuration: t }) {
  const [n, o] = m.useState(e), r = m.useRef(-1), s = gl() ? 0 : t;
  return m.useEffect(() => (e ? (o(!0), window.clearTimeout(r.current)) : s === 0 ? o(!1) : r.current = window.setTimeout(() => o(!1), s), () => window.clearTimeout(r.current)), [e, s]), n;
}
function qy({ id: e, transitionProps: t, opened: n, trapFocus: o, closeOnEscape: r, onClose: s, returnFocus: i, handledEscapeEvents: c }) {
  const l = Jt(e), [d, f] = m.useState(!1), [p, h] = m.useState(!1), v = typeof t?.duration == "number" ? t?.duration : 200, g = Hy({
    opened: n,
    transitionDuration: v
  });
  return gy("keydown", (b) => {
    b.key === "Escape" && r && !b.isComposing && n && !c?.has(b) && b.target?.getAttribute("data-mantine-stop-propagation") !== "true" && (c?.add(b), s());
  }, { capture: !0 }), fv({
    opened: n,
    shouldReturnFocus: o && i
  }), {
    _id: l,
    titleMounted: d,
    bodyMounted: p,
    shouldLockScroll: g,
    setTitleMounted: f,
    setBodyMounted: h
  };
}
var mn = function() {
  return mn = Object.assign || function(t) {
    for (var n, o = 1, r = arguments.length; o < r; o++) {
      n = arguments[o];
      for (var s in n) Object.prototype.hasOwnProperty.call(n, s) && (t[s] = n[s]);
    }
    return t;
  }, mn.apply(this, arguments);
};
function bp(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
function Uy(e, t, n) {
  if (n || arguments.length === 2) for (var o = 0, r = t.length, s; o < r; o++)
    (s || !(o in t)) && (s || (s = Array.prototype.slice.call(t, 0, o)), s[o] = t[o]);
  return e.concat(s || Array.prototype.slice.call(t));
}
var ua = "right-scroll-bar-position", fa = "width-before-scroll-bar", Wy = "with-scroll-bars-hidden", Ky = "--removed-body-scroll-bar-size";
function Zi(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function Gy(e, t) {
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
var Yy = typeof window < "u" ? m.useLayoutEffect : m.useEffect, Yd = /* @__PURE__ */ new WeakMap();
function Xy(e, t) {
  var n = Gy(null, function(o) {
    return e.forEach(function(r) {
      return Zi(r, o);
    });
  });
  return Yy(function() {
    var o = Yd.get(n);
    if (o) {
      var r = new Set(o), s = new Set(e), i = n.current;
      r.forEach(function(c) {
        s.has(c) || Zi(c, null);
      }), s.forEach(function(c) {
        r.has(c) || Zi(c, i);
      });
    }
    Yd.set(n, e);
  }, [e]), n;
}
function Jy(e) {
  return e;
}
function Zy(e, t) {
  t === void 0 && (t = Jy);
  var n = [], o = !1, r = {
    read: function() {
      if (o)
        throw new Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
      return n.length ? n[n.length - 1] : e;
    },
    useMedium: function(s) {
      var i = t(s, o);
      return n.push(i), function() {
        n = n.filter(function(c) {
          return c !== i;
        });
      };
    },
    assignSyncMedium: function(s) {
      for (o = !0; n.length; ) {
        var i = n;
        n = [], i.forEach(s);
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
      var i = [];
      if (n.length) {
        var c = n;
        n = [], c.forEach(s), i = n;
      }
      var l = function() {
        var f = i;
        i = [], f.forEach(s);
      }, d = function() {
        return Promise.resolve().then(l);
      };
      d(), n = {
        push: function(f) {
          i.push(f), d();
        },
        filter: function(f) {
          return i = i.filter(f), n;
        }
      };
    }
  };
  return r;
}
function Qy(e) {
  e === void 0 && (e = {});
  var t = Zy(null);
  return t.options = mn({ async: !0, ssr: !1 }, e), t;
}
var yp = function(e) {
  var t = e.sideCar, n = bp(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var o = t.read();
  if (!o)
    throw new Error("Sidecar medium not found");
  return m.createElement(o, mn({}, n));
};
yp.isSideCarExport = !0;
function ew(e, t) {
  return e.useMedium(t), yp;
}
var wp = Qy(), Qi = function() {
}, pi = m.forwardRef(function(e, t) {
  var n = m.useRef(null), o = m.useState({
    onScrollCapture: Qi,
    onWheelCapture: Qi,
    onTouchMoveCapture: Qi
  }), r = o[0], s = o[1], i = e.forwardProps, c = e.children, l = e.className, d = e.removeScrollBar, f = e.enabled, p = e.shards, h = e.sideCar, v = e.noRelative, g = e.noIsolation, b = e.inert, w = e.allowPinchZoom, x = e.as, N = x === void 0 ? "div" : x, j = e.gapMode, k = bp(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), T = h, A = Xy([n, t]), L = mn(mn({}, k), r);
  return m.createElement(
    m.Fragment,
    null,
    f && m.createElement(T, { sideCar: wp, removeScrollBar: d, shards: p, noRelative: v, noIsolation: g, inert: b, setCallbacks: s, allowPinchZoom: !!w, lockRef: n, gapMode: j }),
    i ? m.cloneElement(m.Children.only(c), mn(mn({}, L), { ref: A })) : m.createElement(N, mn({}, L, { className: l, ref: A }), c)
  );
});
pi.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
pi.classNames = {
  fullWidth: fa,
  zeroRight: ua
};
var tw = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function nw() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = tw();
  return t && e.setAttribute("nonce", t), e;
}
function ow(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function rw(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var sw = function() {
  var e = 0, t = null;
  return {
    add: function(n) {
      e == 0 && (t = nw()) && (ow(t, n), rw(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, aw = function() {
  var e = sw();
  return function(t, n) {
    m.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && n]);
  };
}, xp = function() {
  var e = aw(), t = function(n) {
    var o = n.styles, r = n.dynamic;
    return e(o, r), null;
  };
  return t;
}, iw = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, ec = function(e) {
  return parseInt(e || "", 10) || 0;
}, cw = function(e) {
  var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], o = t[e === "padding" ? "paddingTop" : "marginTop"], r = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [ec(n), ec(o), ec(r)];
}, lw = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return iw;
  var t = cw(e), n = document.documentElement.clientWidth, o = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, o - n + t[2] - t[0])
  };
}, dw = xp(), sr = "data-scroll-locked", uw = function(e, t, n, o) {
  var r = e.left, s = e.top, i = e.right, c = e.gap;
  return n === void 0 && (n = "margin"), `
  .`.concat(Wy, ` {
   overflow: hidden `).concat(o, `;
   padding-right: `).concat(c, "px ").concat(o, `;
  }
  body[`).concat(sr, `] {
    overflow: hidden `).concat(o, `;
    overscroll-behavior: contain;
    `).concat([
    t && "position: relative ".concat(o, ";"),
    n === "margin" && `
    padding-left: `.concat(r, `px;
    padding-top: `).concat(s, `px;
    padding-right: `).concat(i, `px;
    margin-left:0;
    margin-top:0;
    margin-right: `).concat(c, "px ").concat(o, `;
    `),
    n === "padding" && "padding-right: ".concat(c, "px ").concat(o, ";")
  ].filter(Boolean).join(""), `
  }
  
  .`).concat(ua, ` {
    right: `).concat(c, "px ").concat(o, `;
  }
  
  .`).concat(fa, ` {
    margin-right: `).concat(c, "px ").concat(o, `;
  }
  
  .`).concat(ua, " .").concat(ua, ` {
    right: 0 `).concat(o, `;
  }
  
  .`).concat(fa, " .").concat(fa, ` {
    margin-right: 0 `).concat(o, `;
  }
  
  body[`).concat(sr, `] {
    `).concat(Ky, ": ").concat(c, `px;
  }
`);
}, Xd = function() {
  var e = parseInt(document.body.getAttribute(sr) || "0", 10);
  return isFinite(e) ? e : 0;
}, fw = function() {
  m.useEffect(function() {
    return document.body.setAttribute(sr, (Xd() + 1).toString()), function() {
      var e = Xd() - 1;
      e <= 0 ? document.body.removeAttribute(sr) : document.body.setAttribute(sr, e.toString());
    };
  }, []);
}, pw = function(e) {
  var t = e.noRelative, n = e.noImportant, o = e.gapMode, r = o === void 0 ? "margin" : o;
  fw();
  var s = m.useMemo(function() {
    return lw(r);
  }, [r]);
  return m.createElement(dw, { styles: uw(s, !t, r, n ? "" : "!important") });
}, Ec = !1;
if (typeof window < "u")
  try {
    var Js = Object.defineProperty({}, "passive", {
      get: function() {
        return Ec = !0, !0;
      }
    });
    window.addEventListener("test", Js, Js), window.removeEventListener("test", Js, Js);
  } catch {
    Ec = !1;
  }
var Go = Ec ? { passive: !1 } : !1, hw = function(e) {
  return e.tagName === "TEXTAREA";
}, jp = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var n = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    n[t] !== "hidden" && // contains scroll inside self
    !(n.overflowY === n.overflowX && !hw(e) && n[t] === "visible")
  );
}, mw = function(e) {
  return jp(e, "overflowY");
}, gw = function(e) {
  return jp(e, "overflowX");
}, Jd = function(e, t) {
  var n = t.ownerDocument, o = t;
  do {
    typeof ShadowRoot < "u" && o instanceof ShadowRoot && (o = o.host);
    var r = Sp(e, o);
    if (r) {
      var s = kp(e, o), i = s[1], c = s[2];
      if (i > c)
        return !0;
    }
    o = o.parentNode;
  } while (o && o !== n.body);
  return !1;
}, vw = function(e) {
  var t = e.scrollTop, n = e.scrollHeight, o = e.clientHeight;
  return [
    t,
    n,
    o
  ];
}, bw = function(e) {
  var t = e.scrollLeft, n = e.scrollWidth, o = e.clientWidth;
  return [
    t,
    n,
    o
  ];
}, Sp = function(e, t) {
  return e === "v" ? mw(t) : gw(t);
}, kp = function(e, t) {
  return e === "v" ? vw(t) : bw(t);
}, yw = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, ww = function(e, t, n, o, r) {
  var s = yw(e, window.getComputedStyle(t).direction), i = s * o, c = n.target, l = t.contains(c), d = !1, f = i > 0, p = 0, h = 0;
  do {
    if (!c)
      break;
    var v = kp(e, c), g = v[0], b = v[1], w = v[2], x = b - w - s * g;
    (g || x) && Sp(e, c) && (p += x, h += g);
    var N = c.parentNode;
    c = N && N.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? N.host : N;
  } while (
    // portaled content
    !l && c !== document.body || // self content
    l && (t.contains(c) || t === c)
  );
  return (f && Math.abs(p) < 1 || !f && Math.abs(h) < 1) && (d = !0), d;
}, Zs = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, Zd = function(e) {
  return [e.deltaX, e.deltaY];
}, Qd = function(e) {
  return e && "current" in e ? e.current : e;
}, xw = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, jw = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, Sw = 0, Yo = [];
function kw(e) {
  var t = m.useRef([]), n = m.useRef([0, 0]), o = m.useRef(), r = m.useState(Sw++)[0], s = m.useState(xp)[0], i = m.useRef(e);
  m.useEffect(function() {
    i.current = e;
  }, [e]), m.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(r));
      var b = Uy([e.lockRef.current], (e.shards || []).map(Qd), !0).filter(Boolean);
      return b.forEach(function(w) {
        return w.classList.add("allow-interactivity-".concat(r));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(r)), b.forEach(function(w) {
          return w.classList.remove("allow-interactivity-".concat(r));
        });
      };
    }
  }, [e.inert, e.lockRef.current, e.shards]);
  var c = m.useCallback(function(b, w) {
    if ("touches" in b && b.touches.length === 2 || b.type === "wheel" && b.ctrlKey)
      return !i.current.allowPinchZoom;
    var x = Zs(b), N = n.current, j = "deltaX" in b ? b.deltaX : N[0] - x[0], k = "deltaY" in b ? b.deltaY : N[1] - x[1], T, A = b.target, L = Math.abs(j) > Math.abs(k) ? "h" : "v";
    if ("touches" in b && L === "h" && A.type === "range")
      return !1;
    var C = window.getSelection(), M = C && C.anchorNode, P = M ? M === A || M.contains(A) : !1;
    if (P)
      return !1;
    var O = Jd(L, A);
    if (!O)
      return !0;
    if (O ? T = L : (T = L === "v" ? "h" : "v", O = Jd(L, A)), !O)
      return !1;
    if (!o.current && "changedTouches" in b && (j || k) && (o.current = T), !T)
      return !0;
    var D = o.current || T;
    return ww(D, w, b, D === "h" ? j : k);
  }, []), l = m.useCallback(function(b) {
    var w = b;
    if (!(!Yo.length || Yo[Yo.length - 1] !== s)) {
      var x = "deltaY" in w ? Zd(w) : Zs(w), N = t.current.filter(function(T) {
        return T.name === w.type && (T.target === w.target || w.target === T.shadowParent) && xw(T.delta, x);
      })[0];
      if (N && N.should) {
        w.cancelable && w.preventDefault();
        return;
      }
      if (!N) {
        var j = (i.current.shards || []).map(Qd).filter(Boolean).filter(function(T) {
          return T.contains(w.target);
        }), k = j.length > 0 ? c(w, j[0]) : !i.current.noIsolation;
        k && w.cancelable && w.preventDefault();
      }
    }
  }, []), d = m.useCallback(function(b, w, x, N) {
    var j = { name: b, delta: w, target: x, should: N, shadowParent: Cw(x) };
    t.current.push(j), setTimeout(function() {
      t.current = t.current.filter(function(k) {
        return k !== j;
      });
    }, 1);
  }, []), f = m.useCallback(function(b) {
    n.current = Zs(b), o.current = void 0;
  }, []), p = m.useCallback(function(b) {
    d(b.type, Zd(b), b.target, c(b, e.lockRef.current));
  }, []), h = m.useCallback(function(b) {
    d(b.type, Zs(b), b.target, c(b, e.lockRef.current));
  }, []);
  m.useEffect(function() {
    return Yo.push(s), e.setCallbacks({
      onScrollCapture: p,
      onWheelCapture: p,
      onTouchMoveCapture: h
    }), document.addEventListener("wheel", l, Go), document.addEventListener("touchmove", l, Go), document.addEventListener("touchstart", f, Go), function() {
      Yo = Yo.filter(function(b) {
        return b !== s;
      }), document.removeEventListener("wheel", l, Go), document.removeEventListener("touchmove", l, Go), document.removeEventListener("touchstart", f, Go);
    };
  }, []);
  var v = e.removeScrollBar, g = e.inert;
  return m.createElement(
    m.Fragment,
    null,
    g ? m.createElement(s, { styles: jw(r) }) : null,
    v ? m.createElement(pw, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function Cw(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const Nw = ew(wp, kw);
var Cp = m.forwardRef(function(e, t) {
  return m.createElement(pi, mn({}, e, { ref: t, sideCar: Nw }));
});
Cp.classNames = pi.classNames;
function Np({ keepMounted: e, keepMountedMode: t = "activity", opened: n, onClose: o, id: r, transitionProps: s, onExitTransitionEnd: i, onEnterTransitionEnd: c, trapFocus: l, closeOnEscape: d, returnFocus: f, closeOnClickOutside: p, withinPortal: h, portalProps: v, lockScroll: g, children: b, zIndex: w, shadow: x, padding: N, __vars: j, unstyled: k, removeScrollProps: T, __handledEscapeEvents: A, ...L }) {
  const { _id: C, titleMounted: M, bodyMounted: P, shouldLockScroll: O, setTitleMounted: D, setBodyMounted: F } = qy({
    id: r,
    transitionProps: s,
    opened: n,
    trapFocus: l,
    closeOnEscape: d,
    onClose: o,
    returnFocus: f,
    handledEscapeEvents: A
  }), { key: _, ...V } = T || {};
  return /* @__PURE__ */ a.jsx(Na, {
    ...v,
    withinPortal: h,
    children: /* @__PURE__ */ a.jsx(Vy, {
      value: {
        opened: n,
        onClose: o,
        closeOnClickOutside: p,
        onExitTransitionEnd: i,
        onEnterTransitionEnd: c,
        transitionProps: {
          ...s,
          keepMounted: e,
          keepMountedMode: t
        },
        getTitleId: () => `${C}-title`,
        getBodyId: () => `${C}-body`,
        titleMounted: M,
        bodyMounted: P,
        setTitleMounted: D,
        setBodyMounted: F,
        trapFocus: l,
        closeOnEscape: d,
        zIndex: w,
        unstyled: k
      },
      children: /* @__PURE__ */ a.jsx(Cp, {
        enabled: O && g,
        ...V,
        children: /* @__PURE__ */ a.jsx(se, {
          ...L,
          id: C,
          __vars: {
            ...j,
            "--mb-z-index": (w || Oo("modal")).toString(),
            "--mb-shadow": ty(x),
            "--mb-padding": zt(N)
          },
          children: b
        })
      }, _)
    })
  });
}
Np.displayName = "@mantine/core/ModalBase";
function Ew() {
  const e = Kn();
  return m.useEffect(() => (e.setBodyMounted(!0), () => e.setBodyMounted(!1)), []), e.getBodyId();
}
var hr = {
  title: "m_615af6c9",
  header: "m_b5489c3c",
  inner: "m_60c222c7",
  content: "m_fd1ab0aa",
  close: "m_606cb269",
  body: "m_5df29311"
};
function Ep({ className: e, ...t }) {
  const n = Ew(), o = Kn();
  return /* @__PURE__ */ a.jsx(se, {
    id: n,
    className: Vn({ [hr.body]: !o.unstyled }, e),
    ...t
  });
}
Ep.displayName = "@mantine/core/ModalBaseBody";
function Pp({ className: e, onClick: t, ...n }) {
  const o = Kn();
  return /* @__PURE__ */ a.jsx(ii, {
    ...n,
    onClick: (r) => {
      o.onClose(), t?.(r);
    },
    className: Vn({ [hr.close]: !o.unstyled }, e),
    unstyled: o.unstyled
  });
}
Pp.displayName = "@mantine/core/ModalBaseCloseButton";
function Tp({ transitionProps: e, className: t, innerProps: n, onKeyDown: o, style: r, ref: s, ...i }) {
  const c = Kn();
  return /* @__PURE__ */ a.jsx(Ia, {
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
    children: (l) => /* @__PURE__ */ a.jsx("div", {
      ...n,
      className: Vn({ [hr.inner]: !c.unstyled }, n.className),
      children: /* @__PURE__ */ a.jsx(pv, {
        active: c.opened && c.trapFocus,
        innerRef: s,
        children: /* @__PURE__ */ a.jsx(Ut, {
          ...i,
          component: "section",
          role: "dialog",
          tabIndex: -1,
          "aria-modal": !0,
          "aria-describedby": c.bodyMounted ? c.getBodyId() : void 0,
          "aria-labelledby": c.titleMounted ? c.getTitleId() : void 0,
          style: [r, l],
          className: Vn({ [hr.content]: !c.unstyled }, t),
          unstyled: c.unstyled,
          children: i.children
        })
      })
    })
  });
}
Tp.displayName = "@mantine/core/ModalBaseContent";
function Rp({ className: e, ...t }) {
  const n = Kn();
  return /* @__PURE__ */ a.jsx(se, {
    component: "header",
    className: Vn({ [hr.header]: !n.unstyled }, e),
    ...t
  });
}
Rp.displayName = "@mantine/core/ModalBaseHeader";
const Pw = {
  duration: 200,
  timingFunction: "ease",
  transition: "fade"
};
function Tw(e) {
  const t = Kn();
  return {
    ...Pw,
    ...t.transitionProps,
    ...e
  };
}
function Ip({ onClick: e, transitionProps: t, style: n, visible: o, ...r }) {
  const s = Kn(), i = Tw(t);
  return /* @__PURE__ */ a.jsx(Ia, {
    mounted: o !== void 0 ? o : s.opened,
    ...i,
    transition: "fade",
    children: (c) => /* @__PURE__ */ a.jsx(hv, {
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
Ip.displayName = "@mantine/core/ModalBaseOverlay";
function Rw() {
  const e = Kn();
  return m.useEffect(() => (e.setTitleMounted(!0), () => e.setTitleMounted(!1)), []), e.getTitleId();
}
function Mp({ className: e, ...t }) {
  const n = Rw(), o = Kn();
  return /* @__PURE__ */ a.jsx(se, {
    component: "h2",
    className: Vn({ [hr.title]: !o.unstyled }, e),
    id: n,
    ...t
  });
}
Mp.displayName = "@mantine/core/ModalBaseTitle";
function Iw({ children: e }) {
  return /* @__PURE__ */ a.jsx(a.Fragment, { children: e });
}
const Mw = {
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
var Ap = { root: "m_8bffd616" };
const Eo = Xf((e) => {
  const t = ce("Flex", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, gap: l, rowGap: d, columnGap: f, align: p, justify: h, wrap: v, direction: g, attributes: b, ...w } = t, x = Oe({
    name: "Flex",
    classes: Ap,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: b,
    vars: c
  }), N = Fo(), j = Jf(), k = ny({
    styleProps: {
      gap: l,
      rowGap: d,
      columnGap: f,
      align: p,
      justify: h,
      wrap: v,
      direction: g
    },
    theme: N,
    data: Mw
  }), T = oy(), A = T && k.hasResponsiveStyles ? ry(k.styles, k.media) : j;
  return /* @__PURE__ */ a.jsxs(a.Fragment, { children: [k.hasResponsiveStyles && /* @__PURE__ */ a.jsx(vl, {
    selector: `.${A}`,
    styles: k.styles,
    media: k.media,
    deduplicate: T
  }), /* @__PURE__ */ a.jsx(se, {
    ...x("root", {
      className: A,
      style: bl(k.inlineStyles)
    }),
    ...w
  })] });
});
Eo.classes = Ap;
Eo.displayName = "@mantine/core/Flex";
function Aw(e, t) {
  if (!t || !e) return !1;
  let n = t.parentNode;
  for (; n != null; ) {
    if (n === e) return !0;
    n = n.parentNode;
  }
  return !1;
}
function Dw({ target: e, parent: t, ref: n, displayAfterTransitionEnd: o, onTransitionStart: r, onTransitionEnd: s }) {
  const i = m.useRef(-1), c = m.useRef(e), [l, d] = m.useState(!1), [f, p] = m.useState(typeof o == "boolean" ? o : !1), h = () => {
    if (!e || !t || !n.current) return;
    const w = e.getBoundingClientRect(), x = t.getBoundingClientRect(), N = t.offsetWidth === 0 ? 1 : x.width / t.offsetWidth, j = t.offsetHeight === 0 ? 1 : x.height / t.offsetHeight, k = window.getComputedStyle(e), T = window.getComputedStyle(t), A = to(k.borderTopWidth) + to(T.borderTopWidth), L = to(k.borderLeftWidth) + to(T.borderLeftWidth), C = {
      top: (w.top - x.top) / j - A,
      left: (w.left - x.left) / N - L,
      width: w.width / N,
      height: w.height / j
    };
    n.current.style.transform = `translateY(${C.top}px) translateX(${C.left}px)`, n.current.style.width = `${C.width}px`, n.current.style.height = `${C.height}px`;
  }, v = () => {
    window.clearTimeout(i.current), n.current && (n.current.style.transitionDuration = "0ms"), h(), i.current = window.setTimeout(() => {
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
      const w = (x) => {
        Aw(x.target, t) && (v(), p(!1));
      };
      return t.addEventListener("transitionend", w), () => {
        t.removeEventListener("transitionend", w);
      };
    }
  }, [t]), m.useEffect(() => {
    if (n.current && s) {
      const w = (x) => {
        x.propertyName === "transform" && s();
      };
      return n.current.addEventListener("transitionend", w), () => {
        n.current?.removeEventListener("transitionend", w);
      };
    }
  }, [s]), yy(() => {
    np() !== "test" && d(!0);
  }, 20, { autoInvoke: !0 }), Sy((w) => {
    w.forEach((x) => {
      x.type === "attributes" && x.attributeName === "dir" && v();
    });
  }, {
    attributes: !0,
    attributeFilter: ["dir"]
  }, () => document.documentElement), {
    initialized: l,
    hidden: f
  };
}
var Dp = { root: "m_96b553a6" };
const Lp = Ve((e, { transitionDuration: t }, { shouldReduceMotion: n }) => ({ root: { "--transition-duration": e.respectReducedMotion && n ? "0ms" : typeof t == "number" ? `${t}ms` : t || "150ms" } })), hi = ve((e) => {
  const t = ce("FloatingIndicator", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, target: l, parent: d, transitionDuration: f, mod: p, displayAfterTransitionEnd: h, onTransitionStart: v, onTransitionEnd: g, attributes: b, ref: w, ...x } = t, N = gl(), j = Oe({
    name: "FloatingIndicator",
    classes: Dp,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: b,
    vars: c,
    varsResolver: Lp,
    stylesCtx: { shouldReduceMotion: N }
  }), k = m.useRef(null), { initialized: T, hidden: A } = Dw({
    target: l,
    parent: d,
    ref: k,
    displayAfterTransitionEnd: h,
    onTransitionStart: v,
    onTransitionEnd: g
  }), L = rt(w, k);
  return !l || !d ? null : /* @__PURE__ */ a.jsx(se, {
    ref: L,
    mod: [{
      initialized: T,
      hidden: A
    }, p],
    ...j("root"),
    ...x
  });
});
hi.displayName = "@mantine/core/FloatingIndicator";
hi.classes = Dp;
hi.varsResolver = Lp;
const [Lw, Sl] = Wn("Accordion component was not found in the tree"), [zw, zp] = Wn("Accordion.Item component was not found in the tree");
var Cs = {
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
const kl = ve((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, chevron: i, icon: c, onClick: l, onKeyDown: d, children: f, disabled: p, mod: h, ...v } = ce("AccordionControl", null, e), { value: g } = zp(), b = Sl(), w = b.isItemActive(g), x = typeof b.order == "number", N = `h${b.order}`, j = /* @__PURE__ */ a.jsxs(bn, {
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
      l?.(k), b.onChange(g);
    },
    type: "button",
    disabled: p,
    "aria-expanded": w,
    "aria-controls": b.getRegionId(g),
    id: b.getControlId(g),
    onKeyDown: xf({
      siblingSelector: "[data-accordion-control]",
      parentSelector: "[data-accordion]",
      activateOnFocus: !1,
      loop: b.loop,
      orientation: "vertical",
      onKeyDown: d
    }),
    ...v,
    children: [
      /* @__PURE__ */ a.jsx(se, {
        component: "span",
        mod: {
          rotate: !b.disableChevronRotation && w,
          position: b.chevronPosition
        },
        ...b.getStyles("chevron", {
          classNames: t,
          styles: r
        }),
        children: i || b.chevron
      }),
      /* @__PURE__ */ a.jsx("span", {
        ...b.getStyles("label", {
          classNames: t,
          styles: r
        }),
        children: f
      }),
      c && /* @__PURE__ */ a.jsx(se, {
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
  return x ? /* @__PURE__ */ a.jsx(N, {
    ...b.getStyles("itemTitle", {
      classNames: t,
      styles: r
    }),
    children: j
  }) : j;
});
kl.displayName = "@mantine/core/AccordionControl";
kl.classes = Cs;
const Cl = ve((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, value: i, mod: c, ...l } = ce("AccordionItem", null, e), d = Sl();
  return /* @__PURE__ */ a.jsx(zw, {
    value: { value: i },
    children: /* @__PURE__ */ a.jsx(se, {
      mod: [{ active: d.isItemActive(i) }, c],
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
Cl.displayName = "@mantine/core/AccordionItem";
Cl.classes = Cs;
const Nl = ve((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: i, keepMounted: c, keepMountedMode: l, ...d } = ce("AccordionPanel", null, e), { value: f } = zp(), p = Sl();
  return /* @__PURE__ */ a.jsx(rp, {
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
    children: /* @__PURE__ */ a.jsx("div", {
      ...p.getStyles("content", {
        classNames: t,
        styles: r
      }),
      children: i
    })
  });
});
Nl.displayName = "@mantine/core/AccordionPanel";
Nl.classes = Cs;
const Ow = {
  multiple: !1,
  loop: !0,
  disableChevronRotation: !1,
  disableCollapse: !1,
  chevronPosition: "right",
  variant: "default",
  chevronSize: "auto",
  chevronIconSize: 16,
  keepMountedMode: "activity"
}, Op = Ve((e, { transitionDuration: t, chevronSize: n, radius: o }) => ({ root: {
  "--accordion-transition-duration": t === void 0 ? void 0 : `${t}ms`,
  "--accordion-chevron-size": n === void 0 ? void 0 : Je(n),
  "--accordion-radius": o === void 0 ? void 0 : Tt(o)
} })), Ae = go((e) => {
  const t = ce("Accordion", Ow, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, children: l, multiple: d, value: f, defaultValue: p, onChange: h, id: v, loop: g, transitionDuration: b, disableChevronRotation: w, disableCollapse: x, chevronPosition: N, chevronSize: j, order: k, chevron: T, variant: A, radius: L, chevronIconSize: C, attributes: M, keepMounted: P, keepMountedMode: O, ...D } = t, F = Jt(v), [_, V] = vt({
    value: f,
    defaultValue: p,
    finalValue: d ? [] : null,
    onChange: h
  }), R = ($) => Array.isArray(_) ? _.includes($) : $ === _, E = ($) => {
    if (!Array.isArray(_) && x && $ === _) return;
    const B = Array.isArray(_) ? _.includes($) ? _.filter((G) => G !== $) : [..._, $] : $ === _ ? null : $;
    V(B);
  }, I = Oe({
    name: "Accordion",
    classes: Cs,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: M,
    vars: c,
    varsResolver: Op
  });
  return /* @__PURE__ */ a.jsx(Lw, {
    value: {
      isItemActive: R,
      onChange: E,
      getControlId: Aa(`${F}-control`, "Accordion.Item component was rendered with invalid value or without value"),
      getRegionId: Aa(`${F}-panel`, "Accordion.Item component was rendered with invalid value or without value"),
      chevron: T === null ? null : T || /* @__PURE__ */ a.jsx(jf, { size: C }),
      transitionDuration: b,
      disableChevronRotation: w,
      chevronPosition: N,
      order: k,
      loop: g,
      getStyles: I,
      variant: A,
      unstyled: i,
      keepMounted: P,
      keepMountedMode: O
    },
    children: /* @__PURE__ */ a.jsx(se, {
      ...I("root"),
      id: F,
      ...D,
      variant: A,
      "data-accordion": !0,
      children: l
    })
  });
});
Ae.classes = Cs;
Ae.varsResolver = Op;
Ae.displayName = "@mantine/core/Accordion";
Ae.Item = Cl;
Ae.Panel = Nl;
Ae.Control = kl;
Ae.Chevron = jf;
var $p = {
  root: "m_66836ed3",
  wrapper: "m_a5d60502",
  body: "m_667c2793",
  title: "m_6a03f287",
  label: "m_698f4f23",
  icon: "m_667f2a6a",
  message: "m_7fa78076",
  closeButton: "m_87f54839"
};
const Fp = Ve((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
  const s = e.variantColorResolver({
    color: n || e.primaryColor,
    theme: e,
    variant: o || "light",
    autoContrast: r
  });
  return { root: {
    "--alert-radius": t === void 0 ? void 0 : Tt(t),
    "--alert-bg": n || o ? s.background : void 0,
    "--alert-color": s.color,
    "--alert-bd": n || o ? s.border : void 0
  } };
}), Ns = ve((e) => {
  const t = ce("Alert", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, radius: l, color: d, title: f, children: p, id: h, icon: v, withCloseButton: g, onClose: b, closeButtonLabel: w, variant: x, autoContrast: N, role: j, attributes: k, ...T } = t, A = Oe({
    name: "Alert",
    classes: $p,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: k,
    vars: c,
    varsResolver: Fp
  }), L = Jt(h), C = f && `${L}-title` || void 0, M = `${L}-body`;
  return /* @__PURE__ */ a.jsx(se, {
    id: L,
    ...A("root", { variant: x }),
    variant: x,
    ...T,
    role: j || "alert",
    "aria-describedby": p ? M : void 0,
    "aria-labelledby": f ? C : void 0,
    children: /* @__PURE__ */ a.jsxs("div", {
      ...A("wrapper"),
      children: [
        v && /* @__PURE__ */ a.jsx("div", {
          ...A("icon"),
          children: v
        }),
        /* @__PURE__ */ a.jsxs("div", {
          ...A("body"),
          children: [f && /* @__PURE__ */ a.jsx("div", {
            ...A("title"),
            "data-with-close-button": g || void 0,
            children: /* @__PURE__ */ a.jsx("span", {
              id: C,
              ...A("label"),
              children: f
            })
          }), p && /* @__PURE__ */ a.jsx("div", {
            id: M,
            ...A("message"),
            "data-variant": x,
            children: p
          })]
        }),
        g && /* @__PURE__ */ a.jsx(ii, {
          ...A("closeButton"),
          onClick: b,
          variant: "transparent",
          size: 16,
          iconSize: 16,
          "aria-label": w,
          unstyled: i
        })
      ]
    })
  });
});
Ns.classes = $p;
Ns.varsResolver = Fp;
Ns.displayName = "@mantine/core/Alert";
function _p(e) {
  return typeof e == "string" ? {
    value: e,
    label: e
  } : typeof e == "object" && "value" in e && !("label" in e) ? {
    value: e.value,
    label: `${e.value}`,
    disabled: e.disabled
  } : typeof e == "object" && "group" in e ? {
    group: e.group,
    items: e.items.map((t) => _p(t))
  } : typeof e == "number" || typeof e == "bigint" || typeof e == "boolean" ? {
    value: e,
    label: `${e}`
  } : e;
}
function Bp(e) {
  return e ? e.map((t) => _p(t)) : [];
}
function Vp(e) {
  return e.reduce((t, n) => "group" in n ? {
    ...t,
    ...Vp(n.items)
  } : (t[`${n.value}`] = n, t), {});
}
var St = {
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
const $w = { error: null }, Hp = Ve((e, { size: t, color: n }) => ({ chevron: {
  "--combobox-chevron-size": Ye(t, "combobox-chevron-size"),
  "--combobox-chevron-color": n ? pt(n, e) : void 0
} })), Es = ve((e) => {
  const t = ce("ComboboxChevron", $w, e), { size: n, error: o, style: r, className: s, classNames: i, styles: c, unstyled: l, vars: d, attributes: f, mod: p, ...h } = t, v = Oe({
    name: "ComboboxChevron",
    classes: St,
    props: t,
    style: r,
    className: s,
    classNames: i,
    styles: c,
    unstyled: l,
    vars: d,
    varsResolver: Hp,
    attributes: f,
    rootSelector: "chevron"
  });
  return /* @__PURE__ */ a.jsx(se, {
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
    children: /* @__PURE__ */ a.jsx("path", {
      d: "M4.93179 5.43179C4.75605 5.60753 4.75605 5.89245 4.93179 6.06819C5.10753 6.24392 5.39245 6.24392 5.56819 6.06819L7.49999 4.13638L9.43179 6.06819C9.60753 6.24392 9.89245 6.24392 10.0682 6.06819C10.2439 5.89245 10.2439 5.60753 10.0682 5.43179L7.81819 3.18179C7.73379 3.0974 7.61933 3.04999 7.49999 3.04999C7.38064 3.04999 7.26618 3.0974 7.18179 3.18179L4.93179 5.43179ZM10.0682 9.56819C10.2439 9.39245 10.2439 9.10753 10.0682 8.93179C9.89245 8.75606 9.60753 8.75606 9.43179 8.93179L7.49999 10.8636L5.56819 8.93179C5.39245 8.75606 5.10753 8.75606 4.93179 8.93179C4.75605 9.10753 4.75605 9.39245 4.93179 9.56819L7.18179 11.8182C7.35753 11.9939 7.64245 11.9939 7.81819 11.8182L10.0682 9.56819Z",
      fill: "currentColor",
      fillRule: "evenodd",
      clipRule: "evenodd"
    })
  });
});
Es.classes = St;
Es.varsResolver = Hp;
Es.displayName = "@mantine/core/ComboboxChevron";
const [Fw, Vt] = Wn("Combobox component was not found in tree");
function qp({ onMouseDown: e, onClick: t, onClear: n, ...o }) {
  return /* @__PURE__ */ a.jsx(Gt.ClearButton, {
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
qp.displayName = "@mantine/core/ComboboxClearButton";
const El = ve((e) => {
  const { classNames: t, styles: n, className: o, style: r, hidden: s, ...i } = ce("ComboboxDropdown", null, e), c = Vt();
  return /* @__PURE__ */ a.jsx(Ot.Dropdown, {
    ...i,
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
El.classes = St;
El.displayName = "@mantine/core/ComboboxDropdown";
const _w = { refProp: "ref" }, Up = ve((e) => {
  const { children: t, refProp: n, ref: o } = ce("ComboboxDropdownTarget", _w, e);
  if (Vt(), !mv(t)) throw new Error("Combobox.DropdownTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return /* @__PURE__ */ a.jsx(Ot.Target, {
    ref: o,
    refProp: n,
    children: t
  });
});
Up.displayName = "@mantine/core/ComboboxDropdownTarget";
const Pl = ve((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...i } = ce("ComboboxEmpty", null, e), c = Vt();
  return /* @__PURE__ */ a.jsx(se, {
    ...c.getStyles("empty", {
      className: n,
      classNames: t,
      styles: r,
      style: o
    }),
    ...i
  });
});
Pl.classes = St;
Pl.displayName = "@mantine/core/ComboboxEmpty";
function Tl({ onKeyDown: e, onClick: t, withKeyboardNavigation: n, withAriaAttributes: o, withExpandedAttribute: r, targetType: s, autoComplete: i }) {
  const c = Vt(), [l, d] = m.useState(null), f = (v) => {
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
      autoComplete: i,
      "data-expanded": c.store.dropdownOpened || void 0,
      "data-mantine-stop-propagation": c.store.dropdownOpened || void 0
    } : {},
    onKeyDown: f,
    onClick: (v) => {
      s === "button" && v.currentTarget.focus(), t?.(v);
    }
  };
}
const Bw = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, Wp = ve((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: i, autoComplete: c, ref: l, ...d } = ce("ComboboxEventsTarget", Bw, e), f = ei(t);
  if (!f) throw new Error("Combobox.EventsTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const p = Vt(), h = Tl({
    targetType: i,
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
    [n]: rt(l, p.store.targetRef, il(f))
  });
});
Wp.displayName = "@mantine/core/ComboboxEventsTarget";
const Rl = ve((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...i } = ce("ComboboxFooter", null, e), c = Vt();
  return /* @__PURE__ */ a.jsx(se, {
    ...c.getStyles("footer", {
      className: n,
      classNames: t,
      style: o,
      styles: r
    }),
    ...i,
    onMouseDown: (l) => {
      l.preventDefault();
    }
  });
});
Rl.classes = St;
Rl.displayName = "@mantine/core/ComboboxFooter";
const Il = ve((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: i, label: c, id: l, ...d } = ce("ComboboxGroup", null, e), f = Vt(), p = Jt(l), h = c != null && c !== !1 && c !== "";
  return /* @__PURE__ */ a.jsxs(se, {
    role: "group",
    "aria-labelledby": h ? p : void 0,
    ...f.getStyles("group", {
      className: n,
      classNames: t,
      style: o,
      styles: r
    }),
    ...d,
    children: [h && /* @__PURE__ */ a.jsx("div", {
      id: p,
      ...f.getStyles("groupLabel", {
        classNames: t,
        styles: r
      }),
      children: c
    }), i]
  });
});
Il.classes = St;
Il.displayName = "@mantine/core/ComboboxGroup";
const Ml = ve((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...i } = ce("ComboboxHeader", null, e), c = Vt();
  return /* @__PURE__ */ a.jsx(se, {
    ...c.getStyles("header", {
      className: n,
      classNames: t,
      style: o,
      styles: r
    }),
    ...i,
    onMouseDown: (l) => {
      l.preventDefault();
    }
  });
});
Ml.classes = St;
Ml.displayName = "@mantine/core/ComboboxHeader";
function Kp({ value: e, valuesDivider: t = ",", ...n }) {
  return /* @__PURE__ */ a.jsx("input", {
    type: "hidden",
    value: Array.isArray(e) ? e.join(t) : e ? `${e}` : "",
    ...n
  });
}
Kp.displayName = "@mantine/core/ComboboxHiddenInput";
const Al = ve((e) => {
  const t = ce("ComboboxOption", null, e), { classNames: n, className: o, style: r, styles: s, vars: i, onClick: c, id: l, active: d, onMouseDown: f, onMouseOver: p, disabled: h, selected: v, mod: g, ...b } = t, w = Vt(), x = m.useId(), N = l || x;
  return /* @__PURE__ */ a.jsx(se, {
    ...w.getStyles("option", {
      className: o,
      classNames: n,
      styles: s,
      style: r
    }),
    ...b,
    id: N,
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
      h ? j.preventDefault() : (w.onOptionSubmit?.(t.value, t), c?.(j));
    },
    onMouseDown: (j) => {
      j.preventDefault(), f?.(j);
    },
    onMouseOver: (j) => {
      w.resetSelectionOnOptionHover && w.store.resetSelectedOption(), p?.(j);
    }
  });
});
Al.classes = St;
Al.displayName = "@mantine/core/ComboboxOption";
const Dl = ve((e) => {
  const { classNames: t, className: n, style: o, styles: r, id: s, onMouseDown: i, labelledBy: c, ...l } = ce("ComboboxOptions", null, e), d = Vt(), f = Jt(s);
  return m.useEffect(() => {
    d.store.setListId(f);
  }, [f]), /* @__PURE__ */ a.jsx(se, {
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
      p.preventDefault(), i?.(p);
    }
  });
});
Dl.classes = St;
Dl.displayName = "@mantine/core/ComboboxOptions";
const Vw = {
  withAriaAttributes: !0,
  withKeyboardNavigation: !0
}, Ll = ve((e) => {
  const { classNames: t, styles: n, unstyled: o, vars: r, withAriaAttributes: s, onKeyDown: i, onClick: c, withKeyboardNavigation: l, size: d, ref: f, ...p } = ce("ComboboxSearch", Vw, e), h = Vt(), v = h.getStyles("search"), g = Tl({
    targetType: "input",
    withAriaAttributes: s,
    withKeyboardNavigation: l,
    withExpandedAttribute: !1,
    onKeyDown: i,
    onClick: c,
    autoComplete: "off"
  });
  return /* @__PURE__ */ a.jsx(Gt, {
    ref: rt(f, h.store.searchRef),
    classNames: [{ input: v.className }, t],
    styles: [{ input: v.style }, n],
    size: d || h.size,
    ...g,
    ...p,
    __staticSelector: "Combobox"
  });
});
Ll.classes = St;
Ll.displayName = "@mantine/core/ComboboxSearch";
const Hw = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, Gp = ve((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: i, autoComplete: c, ref: l, ...d } = ce("ComboboxTarget", Hw, e), f = ei(t);
  if (!f) throw new Error("Combobox.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const p = Vt(), h = Tl({
    targetType: i,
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
  return /* @__PURE__ */ a.jsx(Ot.Target, {
    refProp: n,
    ref: rt(l, p.store.targetRef),
    children: v
  });
});
Gp.displayName = "@mantine/core/ComboboxTarget";
function qw(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function Uw(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function Ww(e) {
  for (let t = 0; t < e.length; t += 1) if (!e[t].hasAttribute("data-combobox-disabled")) return t;
  return -1;
}
function zl({ defaultOpened: e, opened: t, onOpenedChange: n, onDropdownClose: o, onDropdownOpen: r, loop: s = !0, scrollBehavior: i = "instant" } = {}) {
  const [c, l] = vt({
    value: t,
    defaultValue: e,
    finalValue: !1,
    onChange: n
  }), d = m.useRef(null), f = m.useRef(-1), p = m.useRef(null), h = m.useRef(null), v = m.useRef(-1), g = m.useRef(-1), b = m.useRef(-1), w = m.useCallback((R = "unknown") => {
    c || (l(!0), r?.(R));
  }, [
    l,
    r,
    c
  ]), x = m.useCallback((R = "unknown") => {
    c && (l(!1), o?.(R));
  }, [
    l,
    o,
    c
  ]), N = m.useCallback((R = "unknown") => {
    c ? x(R) : w(R);
  }, [
    x,
    w,
    c
  ]), j = m.useCallback(() => {
    const R = hn(h.current);
    da(`#${d.current} [data-combobox-selected]`, R)?.removeAttribute("data-combobox-selected");
  }, []), k = m.useCallback((R) => {
    const E = hn(h.current), I = da(`#${d.current}`, E), $ = I ? Nn("[data-combobox-option]", I) : null;
    if (!$) return null;
    const B = R >= $.length ? 0 : R < 0 ? $.length - 1 : R;
    return f.current = B, $?.[B] && !$[B].hasAttribute("data-combobox-disabled") ? (j(), $[B].setAttribute("data-combobox-selected", "true"), $[B].scrollIntoView({
      block: "nearest",
      behavior: i
    }), $[B].id) : null;
  }, [i, j]), T = m.useCallback(() => {
    const R = hn(h.current), E = da(`#${d.current} [data-combobox-active]`, R);
    if (E) {
      const I = Nn(`#${d.current} [data-combobox-option]`, R).findIndex(($) => $ === E);
      return k(I);
    }
    return k(0);
  }, [k]), A = m.useCallback(() => {
    const R = hn(h.current), E = Nn(`#${d.current} [data-combobox-option]`, R);
    return k(Uw(f.current, E, s));
  }, [k, s]), L = m.useCallback(() => {
    const R = hn(h.current), E = Nn(`#${d.current} [data-combobox-option]`, R);
    return k(qw(f.current, E, s));
  }, [k, s]), C = m.useCallback(() => {
    const R = hn(h.current), E = Nn(`#${d.current} [data-combobox-option]`, R);
    return k(Ww(E));
  }, [k]), M = m.useCallback((R = "selected", E) => {
    if (typeof R == "number") {
      f.current = R;
      const I = hn(h.current), $ = Nn(`#${d.current} [data-combobox-option]`, I);
      E?.scrollIntoView && $[R]?.scrollIntoView({
        block: "nearest",
        behavior: i
      });
      return;
    }
    b.current = window.setTimeout(() => {
      const I = hn(h.current), $ = Nn(`#${d.current} [data-combobox-option]`, I), B = $.findIndex((G) => G.hasAttribute(`data-combobox-${R}`));
      f.current = B, E?.scrollIntoView && $[B]?.scrollIntoView({
        block: "nearest",
        behavior: i
      });
    }, 0);
  }, []), P = m.useCallback(() => {
    f.current = -1, j();
  }, [j]), O = m.useCallback(() => {
    const R = hn(h.current);
    Nn(`#${d.current} [data-combobox-option]`, R)?.[f.current]?.click();
  }, []), D = m.useCallback((R) => {
    d.current = R;
  }, []), F = m.useCallback(() => {
    v.current = window.setTimeout(() => p.current?.focus(), 0);
  }, []), _ = m.useCallback(() => {
    g.current = window.setTimeout(() => h.current?.focus(), 0);
  }, []), V = m.useCallback(() => f.current, []);
  return m.useEffect(() => () => {
    window.clearTimeout(v.current), window.clearTimeout(g.current), window.clearTimeout(b.current);
  }, []), {
    dropdownOpened: c,
    openDropdown: w,
    closeDropdown: x,
    toggleDropdown: N,
    selectedOptionIndex: f.current,
    getSelectedOptionIndex: V,
    selectOption: k,
    selectFirstOption: C,
    selectActiveOption: T,
    selectNextOption: A,
    selectPreviousOption: L,
    resetSelectedOption: P,
    updateSelectedOptionIndex: M,
    listId: d.current,
    setListId: D,
    clickSelectedOption: O,
    searchRef: p,
    focusSearchInput: F,
    targetRef: h,
    focusTarget: _
  };
}
const Kw = {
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
}, Yp = Ve((e, { size: t, dropdownPadding: n }) => ({
  options: {
    "--combobox-option-fz": Ma(t),
    "--combobox-option-padding": Ye(t, "combobox-option-padding")
  },
  dropdown: {
    "--combobox-padding": n === void 0 ? void 0 : Je(n),
    "--combobox-option-fz": Ma(t),
    "--combobox-option-padding": Ye(t, "combobox-option-padding")
  }
})), Re = (e) => {
  const t = ce("Combobox", Kw, e), { classNames: n, styles: o, unstyled: r, children: s, store: i, vars: c, onOptionSubmit: l, onClose: d, size: f, dropdownPadding: p, resetSelectionOnOptionHover: h, __staticSelector: v, readOnly: g, attributes: b, floatingHeight: w, middlewares: x, ...N } = t, j = w === "viewport" ? {
    ...x,
    flip: !1,
    size: {
      ...typeof x?.size == "object" ? x.size : {},
      padding: typeof x?.size == "object" && x.size.padding !== void 0 ? x.size.padding : 10,
      apply: ({ availableHeight: C, availableWidth: M, elements: P, ...O }) => {
        P.floating.style.setProperty("--combobox-floating-max-height", `${C}px`);
        const D = x?.size;
        typeof D == "object" && D.apply ? D.apply({
          availableHeight: C,
          availableWidth: M,
          elements: P,
          ...O
        }) : D && Object.assign(P.floating.style, {
          maxWidth: `${M}px`,
          maxHeight: `${C}px`
        });
      }
    }
  } : x, k = zl(), T = i || k, A = Oe({
    name: v || "Combobox",
    classes: St,
    props: t,
    classNames: n,
    styles: o,
    unstyled: r,
    attributes: b,
    vars: c,
    varsResolver: Yp
  }), L = () => {
    d?.(), T.closeDropdown();
  };
  return /* @__PURE__ */ a.jsx(Fw, {
    value: {
      getStyles: A,
      store: T,
      onOptionSubmit: l,
      size: f,
      resetSelectionOnOptionHover: h,
      readOnly: g,
      floatingHeight: w
    },
    children: /* @__PURE__ */ a.jsx(Ot, {
      opened: T.dropdownOpened,
      ...N,
      middlewares: j,
      onChange: (C) => !C && L(),
      withRoles: !1,
      unstyled: r,
      children: s
    })
  });
}, Gw = (e) => e;
Re.extend = Gw;
Re.classes = St;
Re.varsResolver = Yp;
Re.displayName = "@mantine/core/Combobox";
Re.Target = Gp;
Re.Dropdown = El;
Re.Options = Dl;
Re.Option = Al;
Re.Search = Ll;
Re.Empty = Pl;
Re.Chevron = Es;
Re.Footer = Rl;
Re.Header = Ml;
Re.EventsTarget = Wp;
Re.DropdownTarget = Up;
Re.Group = Il;
Re.ClearButton = qp;
Re.HiddenInput = Kp;
function Xp({ children: e, role: t }) {
  const n = m.use(sy);
  return n ? /* @__PURE__ */ a.jsx("div", {
    role: t,
    "aria-labelledby": n.labelId,
    "aria-describedby": n.describedBy,
    children: e
  }) : /* @__PURE__ */ a.jsx(a.Fragment, { children: e });
}
const Ol = m.createContext(null), Yw = { hiddenInputValuesSeparator: "," }, $l = go(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: i, readOnly: c, name: l, hiddenInputValuesSeparator: d, hiddenInputProps: f, maxSelectedValues: p, disabled: h, ...v } = ce("CheckboxGroup", Yw, e), [g, b] = vt({
    value: t,
    defaultValue: n,
    finalValue: [],
    onChange: o
  }), w = (j) => {
    const k = typeof j == "string" ? j : j.currentTarget.value;
    if (c) return;
    const T = g.includes(k);
    !T && p && g.length >= p || b(T ? g.filter((A) => A !== k) : [...g, k]);
  }, x = (j) => {
    if (h) return !0;
    if (!p) return !1;
    const k = g.includes(j), T = g.length >= p;
    return !k && T;
  }, N = g.join(d);
  return /* @__PURE__ */ a.jsx(Ol, {
    value: {
      value: g,
      onChange: w,
      size: r,
      isDisabled: x
    },
    children: /* @__PURE__ */ a.jsxs(Gt.Wrapper, {
      size: r,
      ...s,
      ...v,
      labelElement: "div",
      __staticSelector: "CheckboxGroup",
      children: [/* @__PURE__ */ a.jsx(Xp, {
        role: "group",
        children: i
      }), /* @__PURE__ */ a.jsx("input", {
        type: "hidden",
        name: l,
        value: N,
        ...f
      })]
    })
  });
}));
$l.classes = Gt.Wrapper.classes;
$l.displayName = "@mantine/core/CheckboxGroup";
var Jp = { card: "m_26775b0a" };
const Zp = m.createContext(null), Xw = { withBorder: !0 }, Qp = Ve((e, { radius: t }) => ({ card: { "--card-radius": Tt(t) } })), mi = ve((e) => {
  const t = ce("CheckboxCard", Xw, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, checked: l, mod: d, withBorder: f, value: p, onClick: h, defaultChecked: v, onChange: g, indeterminate: b, attributes: w, ...x } = t, N = Oe({
    name: "CheckboxCard",
    classes: Jp,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: w,
    vars: c,
    varsResolver: Qp,
    rootSelector: "card"
  }), j = m.use(Ol), k = typeof l == "boolean" ? l : j ? j.value.includes(p || "") : void 0, [T, A] = vt({
    value: k,
    defaultValue: v,
    finalValue: !1,
    onChange: g
  });
  return /* @__PURE__ */ a.jsx(Zp, {
    value: {
      checked: T,
      indeterminate: b
    },
    children: /* @__PURE__ */ a.jsx(bn, {
      mod: [{
        "with-border": f,
        checked: T,
        indeterminate: b
      }, d],
      ...N("card"),
      ...x,
      role: "checkbox",
      "aria-checked": b ? "mixed" : T,
      onClick: (L) => {
        h?.(L), j?.onChange(p || ""), A(!T);
      }
    })
  });
});
mi.displayName = "@mantine/core/CheckboxCard";
mi.classes = Jp;
mi.varsResolver = Qp;
var eh = {
  indicator: "m_5e5256ee",
  icon: "m_1b1c543a",
  "indicator--outline": "m_76e20374"
};
const Jw = {
  icon: Sf,
  variant: "filled",
  radius: "sm"
}, th = Ve((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: i }) => {
  const c = ci({
    color: n || e.primaryColor,
    theme: e
  }), l = c.isThemeColor && c.shade === void 0 ? `var(--mantine-color-${c.color}-outline)` : c.color;
  return { indicator: {
    "--checkbox-size": Ye(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : Tt(t),
    "--checkbox-color": s === "outline" ? l : pt(n, e),
    "--checkbox-icon-color": r ? pt(r, e) : ks(i, e) ? Ir({
      color: n,
      theme: e,
      autoContrast: i
    }) : void 0
  } };
}), gi = ve((e) => {
  const t = ce("CheckboxIndicator", Jw, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, icon: l, indeterminate: d, radius: f, color: p, iconColor: h, autoContrast: v, checked: g, mod: b, variant: w, disabled: x, attributes: N, ...j } = t, k = Oe({
    name: "CheckboxIndicator",
    classes: eh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: N,
    vars: c,
    varsResolver: th,
    rootSelector: "indicator"
  }), T = m.use(Zp), A = typeof d == "boolean" ? d : T?.indeterminate, L = typeof g == "boolean" || typeof d == "boolean" ? g || d : T?.checked || T?.indeterminate || !1;
  return /* @__PURE__ */ a.jsx(se, {
    ...k("indicator", { variant: w }),
    variant: w,
    mod: [{
      checked: L,
      disabled: x
    }, b],
    ...j,
    children: /* @__PURE__ */ a.jsx(l, {
      indeterminate: A,
      ...k("icon")
    })
  });
});
gi.displayName = "@mantine/core/CheckboxIndicator";
gi.classes = eh;
gi.varsResolver = th;
var nh = {
  root: "m_5f75b09e",
  body: "m_5f6e695e",
  labelWrapper: "m_d3ea56bb",
  label: "m_8ee546b8",
  description: "m_328f68c0",
  error: "m_8e8a99cc"
};
const Zw = nh;
function Fl({ __staticSelector: e, __stylesApiProps: t, className: n, classNames: o, styles: r, unstyled: s, children: i, label: c, description: l, id: d, disabled: f, error: p, size: h, labelPosition: v = "left", bodyElement: g = "div", labelElement: b = "label", variant: w, style: x, vars: N, mod: j, attributes: k, ...T }) {
  const A = Oe({
    name: e,
    props: t,
    className: n,
    style: x,
    classes: nh,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: k
  }), L = l ? `${d}-description` : void 0, C = p && typeof p != "boolean" ? `${d}-error` : void 0;
  return /* @__PURE__ */ a.jsx(se, {
    ...A("root"),
    __vars: {
      "--label-fz": Ma(h),
      "--label-lh": Ye(h, "label-lh")
    },
    mod: [{ "label-position": v }, j],
    variant: w,
    size: h,
    ...T,
    children: /* @__PURE__ */ a.jsxs(se, {
      component: g,
      htmlFor: g === "label" ? d : void 0,
      ...A("body"),
      children: [i, /* @__PURE__ */ a.jsxs("div", {
        ...A("labelWrapper"),
        "data-disabled": f || void 0,
        children: [
          c && /* @__PURE__ */ a.jsx(se, {
            component: b,
            htmlFor: b === "label" ? d : void 0,
            ...A("label"),
            "data-disabled": f || void 0,
            children: c
          }),
          l && /* @__PURE__ */ a.jsx(Gt.Description, {
            id: L,
            size: h,
            __inheritStyles: !1,
            ...A("description"),
            children: l
          }),
          p && typeof p != "boolean" && /* @__PURE__ */ a.jsx(Gt.Error, {
            id: C,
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
Fl.displayName = "@mantine/core/InlineInput";
var oh = {
  root: "m_bf2d988c",
  inner: "m_26062bec",
  input: "m_26063560",
  icon: "m_bf295423",
  "input--outline": "m_215c4542"
};
const Qw = {
  labelPosition: "right",
  icon: Sf,
  withErrorStyles: !0,
  variant: "filled",
  radius: "sm"
}, rh = Ve((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: i }) => {
  const c = ci({
    color: n || e.primaryColor,
    theme: e
  }), l = c.isThemeColor && c.shade === void 0 ? `var(--mantine-color-${c.color}-outline)` : c.color;
  return { root: {
    "--checkbox-size": Ye(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : Tt(t),
    "--checkbox-color": s === "outline" ? l : pt(n, e),
    "--checkbox-icon-color": r ? pt(r, e) : ks(i, e) ? Ir({
      color: n,
      theme: e,
      autoContrast: i
    }) : void 0
  } };
}), un = ve((e) => {
  const t = ce("Checkbox", Qw, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, color: l, label: d, id: f, size: p, radius: h, wrapperProps: v, checked: g, labelPosition: b, description: w, error: x, disabled: N, variant: j, indeterminate: k, icon: T, rootRef: A, iconColor: L, onChange: C, autoContrast: M, mod: P, attributes: O, readOnly: D, onClick: F, withErrorStyles: _, ref: V, ...R } = t, E = m.useRef(null), I = m.use(Ol), $ = p || I?.size, B = Oe({
    name: "Checkbox",
    props: t,
    classes: oh,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: O,
    vars: c,
    varsResolver: rh
  }), { styleProps: G, rest: z } = Zf(R), Y = Jt(f), Q = [
    w ? `${Y}-description` : void 0,
    x && typeof x != "boolean" ? `${Y}-error` : void 0,
    z["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, ae = {
    checked: I?.value.includes(z.value) ?? g,
    onChange: (fe) => {
      D || (I?.onChange(fe), C?.(fe));
    }
  }, re = I?.isDisabled?.(z.value) ?? !1, ue = N || re;
  return m.useEffect(() => {
    E.current && (E.current.indeterminate = k || !1, k ? E.current.setAttribute("data-indeterminate", "true") : E.current.removeAttribute("data-indeterminate"));
  }, [k]), /* @__PURE__ */ a.jsx(Fl, {
    ...B("root"),
    __staticSelector: "Checkbox",
    __stylesApiProps: t,
    id: Y,
    size: $,
    labelPosition: b,
    label: d,
    description: w,
    error: x,
    disabled: ue,
    classNames: n,
    styles: s,
    unstyled: i,
    "data-checked": ae.checked || g || void 0,
    variant: j,
    ref: A,
    mod: P,
    attributes: O,
    inert: z.inert,
    ...G,
    ...v,
    children: /* @__PURE__ */ a.jsxs(se, {
      ...B("inner"),
      mod: { labelPosition: b },
      children: [/* @__PURE__ */ a.jsx(se, {
        component: "input",
        id: Y,
        ref: rt(E, V),
        mod: {
          error: !!x,
          "with-error-styles": _
        },
        ...B("input", {
          focusable: !0,
          variant: j
        }),
        ...z,
        ...ae,
        "aria-describedby": Q,
        disabled: ue,
        inert: z.inert,
        type: "checkbox",
        onClick: (fe) => {
          D && ae.checked === void 0 && fe.preventDefault(), F?.(fe);
        }
      }), /* @__PURE__ */ a.jsx(T, {
        indeterminate: k,
        ...B("icon")
      })]
    })
  });
});
un.classes = {
  ...oh,
  ...Zw
};
un.varsResolver = rh;
un.displayName = "@mantine/core/Checkbox";
un.Group = $l;
un.Indicator = gi;
un.Card = mi;
function ss(e) {
  return "group" in e;
}
function sh({ options: e, search: t, limit: n }) {
  const o = t.trim().toLowerCase(), r = [];
  for (let s = 0; s < e.length; s += 1) {
    const i = e[s];
    if (r.length === n) return r;
    ss(i) && r.push({
      group: i.group,
      items: sh({
        options: i.items,
        search: t,
        limit: n - r.length
      })
    }), ss(i) || i.label.toLowerCase().includes(o) && r.push(i);
  }
  return r;
}
function ex(e) {
  if (e.length === 0) return !0;
  for (const t of e)
    if (!("group" in t) || t.items.length > 0) return !1;
  return !0;
}
function ah(e, t = /* @__PURE__ */ new Set()) {
  if (Array.isArray(e))
    for (const n of e) if (ss(n)) ah(n.items, t);
    else {
      if (typeof n.value > "u") throw new Error("[@mantine/core] Each option must have value property");
      if (t.has(n.value)) throw new Error(`[@mantine/core] Duplicate options are not supported. Option with value "${n.value}" was provided more than once`);
      t.add(n.value);
    }
}
function tx(e, t) {
  return Array.isArray(e) ? e.includes(t) : e === t;
}
function ih({ data: e, withCheckIcon: t, withAlignedLabels: n, value: o, checkIconPosition: r, unstyled: s, renderOption: i }) {
  if (!ss(e)) {
    const l = tx(o, e.value), d = t && (l ? /* @__PURE__ */ a.jsx(kf, { className: St.optionsDropdownCheckIcon }) : n ? /* @__PURE__ */ a.jsx("div", { className: St.optionsDropdownCheckPlaceholder }) : null), f = /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      r === "left" && d,
      /* @__PURE__ */ a.jsx("span", { children: e.label }),
      r === "right" && d
    ] });
    return /* @__PURE__ */ a.jsx(Re.Option, {
      value: e.value,
      disabled: e.disabled,
      className: Vn({ [St.optionsDropdownOption]: !s }),
      "data-reverse": r === "right" || void 0,
      "data-checked": l || void 0,
      "aria-selected": l,
      active: l,
      children: typeof i == "function" ? i({
        option: e,
        checked: l
      }) : f
    });
  }
  const c = e.items.map((l) => /* @__PURE__ */ a.jsx(ih, {
    data: l,
    value: o,
    unstyled: s,
    withCheckIcon: t,
    withAlignedLabels: n,
    checkIconPosition: r,
    renderOption: i
  }, `${l.value}`));
  return /* @__PURE__ */ a.jsx(Re.Group, {
    label: e.group,
    children: c
  });
}
function nx({ data: e, hidden: t, hiddenWhenEmpty: n, filter: o, search: r, limit: s, maxDropdownHeight: i, floatingHeight: c, withScrollArea: l = !0, filterOptions: d = !0, withCheckIcon: f = !1, withAlignedLabels: p = !1, value: h, checkIconPosition: v, nothingFoundMessage: g, unstyled: b, labelId: w, renderOption: x, scrollAreaProps: N, "aria-label": j }) {
  const k = Vt();
  ah(e);
  const T = typeof r == "string" ? (o || sh)({
    options: e,
    search: d ? r : "",
    limit: s ?? 1 / 0
  }) : e, A = ex(T), L = T.map((C, M) => /* @__PURE__ */ a.jsx(ih, {
    data: C,
    withCheckIcon: f,
    withAlignedLabels: p,
    value: h,
    checkIconPosition: v,
    unstyled: b,
    renderOption: x
  }, ss(C) ? `group-${typeof C.group == "string" ? C.group : M}` : `${C.value}`));
  return /* @__PURE__ */ a.jsx(Re.Dropdown, {
    hidden: t || n && A,
    "data-composed": !0,
    children: /* @__PURE__ */ a.jsxs(Re.Options, {
      labelledBy: w,
      "aria-label": j,
      children: [l ? /* @__PURE__ */ a.jsx(xn.Autosize, {
        mah: (c ?? k.floatingHeight) === "viewport" ? "var(--combobox-floating-options-max-height)" : i ?? 220,
        type: "scroll",
        scrollbarSize: "var(--combobox-padding)",
        offsetScrollbars: "y",
        ...N,
        children: L
      }) : L, A && g && /* @__PURE__ */ a.jsx(Re.Empty, { children: g })]
    })
  });
}
function ox(e) {
  const t = e.currentTarget;
  return hn(t).activeElement !== t;
}
var ch = {
  root: "m_de3d2490",
  colorOverlay: "m_862f3d1b",
  shadowOverlay: "m_98ae7f22",
  alphaOverlay: "m_95709ac0",
  childrenOverlay: "m_93e74e3"
};
const eu = { withShadow: !0 }, lh = Ve((e, { radius: t, size: n }) => ({ root: {
  "--cs-radius": t === void 0 ? void 0 : Tt(t),
  "--cs-size": Je(n)
} })), _o = Xf((e) => {
  const t = ce("ColorSwatch", eu, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, color: l, radius: d, withShadow: f, children: p, attributes: h, ...v } = ce("ColorSwatch", eu, t), g = Oe({
    name: "ColorSwatch",
    props: t,
    classes: ch,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: h,
    vars: c,
    varsResolver: lh
  });
  return /* @__PURE__ */ a.jsxs(se, {
    ...g("root", { focusable: !0 }),
    ...v,
    children: [
      /* @__PURE__ */ a.jsx("span", { ...g("alphaOverlay") }),
      f && /* @__PURE__ */ a.jsx("span", { ...g("shadowOverlay") }),
      /* @__PURE__ */ a.jsx("span", { ...g("colorOverlay", { style: { backgroundColor: l } }) }),
      /* @__PURE__ */ a.jsx("span", {
        ...g("childrenOverlay"),
        children: p
      })
    ]
  });
});
_o.classes = ch;
_o.varsResolver = lh;
_o.displayName = "@mantine/core/ColorSwatch";
function Wt(e, t = 0, n = 10 ** t) {
  return Math.round(n * e) / n;
}
function rx({ h: e, s: t, l: n, a: o }) {
  const r = t * ((n < 50 ? n : 100 - n) / 100);
  return {
    h: e,
    s: r > 0 ? 2 * r / (n + r) * 100 : 0,
    v: n + r,
    a: o
  };
}
const sx = {
  grad: 360 / 400,
  turn: 360,
  rad: 360 / (Math.PI * 2)
};
function ax(e, t = "deg") {
  return Number(e) * (sx[t] || 1);
}
const ix = /hsla?\(?\s*(-?\d*\.?\d+)(deg|rad|grad|turn)?[,\s]+(-?\d*\.?\d+)%?[,\s]+(-?\d*\.?\d+)%?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function tu(e) {
  const t = ix.exec(e);
  return t ? rx({
    h: ax(t[1], t[2]),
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
function Pc({ r: e, g: t, b: n, a: o }) {
  const r = Math.max(e, t, n), s = r - Math.min(e, t, n), i = s ? r === e ? (t - n) / s : r === t ? 2 + (n - e) / s : 4 + (e - t) / s : 0;
  return {
    h: Wt(60 * (i < 0 ? i + 6 : i), 3),
    s: Wt(r ? s / r * 100 : 0, 3),
    v: Wt(r / 255 * 100, 3),
    a: o
  };
}
function Tc(e) {
  const t = e[0] === "#" ? e.slice(1) : e;
  return t.length === 3 ? Pc({
    r: parseInt(t[0] + t[0], 16),
    g: parseInt(t[1] + t[1], 16),
    b: parseInt(t[2] + t[2], 16),
    a: 1
  }) : Pc({
    r: parseInt(t.slice(0, 2), 16),
    g: parseInt(t.slice(2, 4), 16),
    b: parseInt(t.slice(4, 6), 16),
    a: 1
  });
}
function cx(e) {
  const t = e[0] === "#" ? e.slice(1) : e, n = (s) => Wt(parseInt(s, 16) / 255, 3);
  if (t.length === 4) {
    const s = t.slice(0, 3), i = n(t[3] + t[3]);
    return {
      ...Tc(s),
      a: i
    };
  }
  const o = t.slice(0, 6), r = n(t.slice(6, 8));
  return {
    ...Tc(o),
    a: r
  };
}
const lx = /rgba?\(?\s*(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function nu(e) {
  const t = lx.exec(e);
  return t ? Pc({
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
const dh = {
  hex: /^#?([0-9A-F]{3}){1,2}$/i,
  hexa: /^#?([0-9A-F]{4}){1,2}$/i,
  rgb: /^rgb\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  rgba: /^rgba\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  hsl: /hsl\(\s*(\d+)\s*,\s*(\d+(?:\.\d+)?%)\s*,\s*(\d+(?:\.\d+)?%)\)/i,
  hsla: /^hsla\((\d+),\s*([\d.]+)%,\s*([\d.]+)%,\s*(\d*(?:\.\d+)?)\)$/i
}, dx = {
  hex: Tc,
  hexa: cx,
  rgb: nu,
  rgba: nu,
  hsl: tu,
  hsla: tu
};
function Wr(e) {
  for (const [, t] of Object.entries(dh)) if (t.test(e)) return !0;
  return !1;
}
function Co(e) {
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
  for (const [n, o] of Object.entries(dh)) if (o.test(t)) return dx[n](t);
  return {
    h: 0,
    s: 0,
    v: 0,
    a: 1
  };
}
const vi = m.createContext(null);
function _l({ position: e, ...t }) {
  return /* @__PURE__ */ a.jsx(se, {
    __vars: {
      "--thumb-y-offset": `${e.y * 100}%`,
      "--thumb-x-offset": `${e.x * 100}%`
    },
    ...t
  });
}
_l.displayName = "@mantine/core/ColorPickerThumb";
var bi = {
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
const Ar = ve((e) => {
  const t = ce("ColorSlider", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, onChange: l, onChangeEnd: d, maxValue: f, round: p, size: h = "md", focusable: v = !0, value: g, overlays: b, thumbColor: w = "transparent", onScrubStart: x, onScrubEnd: N, __staticSelector: j = "ColorPicker", attributes: k, ref: T, ...A } = t, L = Oe({
    name: j,
    classes: bi,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: k,
    rootSelector: "slider"
  }), C = m.use(vi)?.getStyles || L, M = Fo(), [P, O] = m.useState({
    y: 0,
    x: g / f
  }), D = m.useRef(P), F = (I) => p ? Math.round(I * f) : I * f, { ref: _ } = tp(({ x: I, y: $ }) => {
    D.current = {
      x: I,
      y: $
    }, l?.(F(I));
  }, {
    onScrubEnd: () => {
      const { x: I } = D.current;
      d?.(F(I)), N?.();
    },
    onScrubStart: x
  });
  pr(() => {
    O({
      y: 0,
      x: g / f
    });
  }, [g]);
  const V = (I, $) => {
    I.preventDefault();
    const B = ep($);
    l?.(F(B.x)), d?.(F(B.x));
  }, R = (I) => {
    switch (I.key) {
      case "ArrowRight":
        V(I, {
          x: P.x + 0.05,
          y: P.y
        });
        break;
      case "ArrowLeft":
        V(I, {
          x: P.x - 0.05,
          y: P.y
        });
    }
  }, E = b.map((I, $) => /* @__PURE__ */ m.createElement("div", {
    ...C("sliderOverlay"),
    style: I,
    key: $
  }));
  return /* @__PURE__ */ a.jsxs(se, {
    ...A,
    ref: rt(_, T),
    ...C("slider"),
    size: h,
    role: "slider",
    "aria-valuenow": g,
    "aria-valuemax": f,
    "aria-valuemin": 0,
    tabIndex: v ? 0 : -1,
    onKeyDown: R,
    "data-focus-ring": M.focusRing,
    __vars: { "--cp-thumb-size": `var(--cp-thumb-size-${h})` },
    children: [E, /* @__PURE__ */ a.jsx(_l, {
      position: P,
      ...C("thumb", { style: {
        top: Je(1),
        background: w
      } })
    })]
  });
});
Ar.displayName = "@mantine/core/ColorSlider";
Ar.classes = bi;
const ux = { __staticSelector: "AlphaSlider" }, Bl = ve((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = ce("AlphaSlider", ux, e);
  return /* @__PURE__ */ a.jsx(Ar, {
    ...s,
    value: t,
    onChange: (i) => n?.(Wt(i, 2)),
    onChangeEnd: (i) => o?.(Wt(i, 2)),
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
Bl.displayName = "@mantine/core/AlphaSlider";
Bl.classes = Ar.classes;
function uh({ h: e, s: t, v: n, a: o }) {
  const r = e / 360 * 6, s = t / 100, i = n / 100, c = Math.floor(r), l = i * (1 - s), d = i * (1 - (r - c) * s), f = i * (1 - (1 - r + c) * s), p = c % 6;
  return {
    r: Wt([
      i,
      d,
      l,
      l,
      f,
      i
    ][p] * 255),
    g: Wt([
      f,
      i,
      i,
      d,
      l,
      l
    ][p] * 255),
    b: Wt([
      l,
      l,
      f,
      i,
      i,
      d
    ][p] * 255),
    a: Wt(o, 2)
  };
}
function ou(e, t) {
  const { r: n, g: o, b: r, a: s } = uh(e);
  return t ? `rgba(${n}, ${o}, ${r}, ${Wt(s, 2)})` : `rgb(${n}, ${o}, ${r})`;
}
function ru({ h: e, s: t, v: n, a: o }, r) {
  const s = (200 - t) * n / 100, i = {
    h: Math.round(e),
    s: Math.round(s > 0 && s < 200 ? t * n / 100 / (s <= 100 ? s : 200 - s) * 100 : 0),
    l: Math.round(s / 2)
  };
  return r ? `hsla(${i.h}, ${i.s}%, ${i.l}%, ${Wt(o, 2)})` : `hsl(${i.h}, ${i.s}%, ${i.l}%)`;
}
function pa(e) {
  const t = e.toString(16);
  return t.length < 2 ? `0${t}` : t;
}
function fh(e) {
  const { r: t, g: n, b: o } = uh(e);
  return `#${pa(t)}${pa(n)}${pa(o)}`;
}
function fx(e) {
  const t = Math.round(e.a * 255);
  return `${fh(e)}${pa(t)}`;
}
const tc = {
  hex: fh,
  hexa: (e) => fx(e),
  rgb: (e) => ou(e, !1),
  rgba: (e) => ou(e, !0),
  hsl: (e) => ru(e, !1),
  hsla: (e) => ru(e, !0)
};
function on(e, t) {
  return t ? e in tc ? tc[e](t) : tc.hex(t) : "#000000";
}
const px = { __staticSelector: "HueSlider" }, Vl = ve((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = ce("HueSlider", px, e);
  return /* @__PURE__ */ a.jsx(Ar, {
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
Vl.displayName = "@mantine/core/HueSlider";
Vl.classes = Ar.classes;
function ph({ className: e, onChange: t, onChangeEnd: n, value: o, saturationLabel: r, focusable: s = !0, size: i, color: c, onScrubStart: l, onScrubEnd: d, ...f }) {
  const { getStyles: p } = m.use(vi), [h, v] = m.useState({
    x: o.s / 100,
    y: 1 - o.v / 100
  }), g = m.useRef(h), { ref: b } = tp(({ x: N, y: j }) => {
    g.current = {
      x: N,
      y: j
    }, t({
      s: Math.round(N * 100),
      v: Math.round((1 - j) * 100)
    });
  }, {
    onScrubEnd: () => {
      const { x: N, y: j } = g.current;
      n({
        s: Math.round(N * 100),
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
  const w = (N, j) => {
    N.preventDefault();
    const k = ep(j);
    t({
      s: Math.round(k.x * 100),
      v: Math.round((1 - k.y) * 100)
    }), n({
      s: Math.round(k.x * 100),
      v: Math.round((1 - k.y) * 100)
    });
  }, x = (N) => {
    switch (N.key) {
      case "ArrowUp":
        w(N, {
          y: h.y - 0.05,
          x: h.x
        });
        break;
      case "ArrowDown":
        w(N, {
          y: h.y + 0.05,
          x: h.x
        });
        break;
      case "ArrowRight":
        w(N, {
          x: h.x + 0.05,
          y: h.y
        });
        break;
      case "ArrowLeft":
        w(N, {
          x: h.x - 0.05,
          y: h.y
        });
    }
  };
  return /* @__PURE__ */ a.jsxs(se, {
    ...p("saturation"),
    ref: b,
    ...f,
    role: "slider",
    "aria-label": r,
    "aria-valuenow": h.x,
    "aria-valuetext": on("rgba", o),
    tabIndex: s ? 0 : -1,
    onKeyDown: x,
    children: [
      /* @__PURE__ */ a.jsx("div", { ...p("saturationOverlay", { style: { backgroundColor: `hsl(${o.h}, 100%, 50%)` } }) }),
      /* @__PURE__ */ a.jsx("div", { ...p("saturationOverlay", { style: { backgroundImage: "linear-gradient(90deg, #fff, transparent)" } }) }),
      /* @__PURE__ */ a.jsx("div", { ...p("saturationOverlay", { style: { backgroundImage: "linear-gradient(0deg, #000, transparent)" } }) }),
      /* @__PURE__ */ a.jsx(_l, {
        position: h,
        ...p("thumb", { style: { backgroundColor: c } })
      })
    ]
  });
}
ph.displayName = "@mantine/core/Saturation";
function hh({ className: e, datatype: t, setValue: n, onChangeEnd: o, size: r, focusable: s, data: i, swatchesPerRow: c, value: l, ...d }) {
  const f = m.use(vi), p = i.map((h, v) => /* @__PURE__ */ m.createElement(_o, {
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
  }, l === h && /* @__PURE__ */ a.jsx(kf, {
    size: "35%",
    color: ay(h) < 0.5 ? "white" : "black"
  })));
  return /* @__PURE__ */ a.jsx(se, {
    ...f.getStyles("swatches"),
    ...d,
    children: p
  });
}
hh.displayName = "@mantine/core/Swatches";
const hx = {
  swatchesPerRow: 7,
  withPicker: !0,
  focusable: !0,
  size: "md",
  __staticSelector: "ColorPicker"
}, mh = Ve((e, { size: t, swatchesPerRow: n }) => ({ wrapper: {
  "--cp-preview-size": Ye(t, "cp-preview-size"),
  "--cp-width": Ye(t, "cp-width"),
  "--cp-body-spacing": zt(t),
  "--cp-swatch-size": `${100 / n}%`,
  "--cp-thumb-size": Ye(t, "cp-thumb-size"),
  "--cp-saturation-height": Ye(t, "cp-saturation-height")
} })), yi = ve((e) => {
  const t = ce("ColorPicker", hx, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, format: l = "hex", value: d, defaultValue: f, onChange: p, onChangeEnd: h, withPicker: v, size: g, saturationLabel: b, hueLabel: w, alphaLabel: x, focusable: N, swatches: j, swatchesPerRow: k, fullWidth: T, onColorSwatchClick: A, __staticSelector: L, mod: C, attributes: M, name: P, hiddenInputProps: O, ...D } = t, F = Oe({
    name: L,
    props: t,
    classes: bi,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: M,
    rootSelector: "wrapper",
    vars: c,
    varsResolver: mh
  }), _ = m.useRef(l || "hex"), V = m.useRef(""), R = m.useRef(-1), E = m.useRef(!1), I = l === "hexa" || l === "rgba" || l === "hsla", [$, B, G] = vt({
    value: d,
    defaultValue: f,
    finalValue: "#FFFFFF",
    onChange: p
  }), [z, Y] = m.useState(Co($)), Q = () => {
    window.clearTimeout(R.current), E.current = !0;
  }, ae = () => {
    window.clearTimeout(R.current), R.current = window.setTimeout(() => {
      E.current = !1;
    }, 200);
  }, re = (ue) => {
    Y((fe) => {
      const Ne = {
        ...fe,
        ...ue
      };
      return V.current = on(_.current, Ne), Ne;
    }), B(V.current);
  };
  return pr(() => {
    typeof d == "string" && Wr(d) && !E.current && Y(Co(d));
  }, [d]), pr(() => {
    _.current = l || "hex", B(on(_.current, z));
  }, [l]), /* @__PURE__ */ a.jsx(vi, {
    value: {
      getStyles: F,
      unstyled: i
    },
    children: /* @__PURE__ */ a.jsxs(se, {
      ...F("wrapper"),
      size: g,
      mod: [{ "full-width": T }, C],
      ...D,
      children: [
        P && /* @__PURE__ */ a.jsx("input", {
          type: "hidden",
          name: P,
          value: $,
          ...O
        }),
        v && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [/* @__PURE__ */ a.jsx(ph, {
          value: z,
          onChange: re,
          onChangeEnd: ({ s: ue, v: fe }) => h?.(on(_.current, {
            ...z,
            s: ue,
            v: fe
          })),
          color: $,
          size: g,
          focusable: N,
          saturationLabel: b,
          onScrubStart: Q,
          onScrubEnd: ae
        }), /* @__PURE__ */ a.jsxs("div", {
          ...F("body"),
          children: [/* @__PURE__ */ a.jsxs("div", {
            ...F("sliders"),
            children: [/* @__PURE__ */ a.jsx(Vl, {
              value: z.h,
              onChange: (ue) => re({ h: ue }),
              onChangeEnd: (ue) => h?.(on(_.current, {
                ...z,
                h: ue
              })),
              size: g,
              focusable: N,
              "aria-label": w,
              onScrubStart: Q,
              onScrubEnd: ae
            }), I && /* @__PURE__ */ a.jsx(Bl, {
              value: z.a,
              onChange: (ue) => re({ a: ue }),
              onChangeEnd: (ue) => {
                h?.(on(_.current, {
                  ...z,
                  a: ue
                }));
              },
              size: g,
              color: on("hex", z),
              focusable: N,
              "aria-label": x,
              onScrubStart: Q,
              onScrubEnd: ae
            })]
          }), I && /* @__PURE__ */ a.jsx(_o, {
            color: $,
            radius: "sm",
            size: "var(--cp-preview-size)",
            ...F("preview")
          })]
        })] }),
        Array.isArray(j) && /* @__PURE__ */ a.jsx(hh, {
          data: j,
          swatchesPerRow: k,
          focusable: N,
          setValue: B,
          value: $,
          onChangeEnd: (ue) => {
            const fe = on(l, Co(ue));
            A?.(fe), h?.(fe), G || Y(Co(ue));
          }
        })
      ]
    })
  });
});
yi.classes = bi;
yi.varsResolver = mh;
yi.displayName = "@mantine/core/ColorPicker";
function mx({ style: e, ...t }) {
  return /* @__PURE__ */ a.jsxs("svg", {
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
      /* @__PURE__ */ a.jsx("path", {
        stroke: "none",
        d: "M0 0h24v24H0z",
        fill: "none"
      }),
      /* @__PURE__ */ a.jsx("path", { d: "M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" }),
      /* @__PURE__ */ a.jsx("path", { d: "M12 3l0 4" }),
      /* @__PURE__ */ a.jsx("path", { d: "M12 21l0 -3" }),
      /* @__PURE__ */ a.jsx("path", { d: "M3 12l4 0" }),
      /* @__PURE__ */ a.jsx("path", { d: "M21 12l-3 0" }),
      /* @__PURE__ */ a.jsx("path", { d: "M12 12l0 .01" })
    ]
  });
}
var su = {
  eyeDropperIcon: "m_b077c2bc",
  eyeDropperButton: "m_66a028b5",
  colorPreview: "m_c5ccdcab",
  dropdown: "m_5ece2cd7"
};
const au = {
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
}, gh = Ve((e, { size: t }) => ({
  eyeDropperIcon: { "--ci-eye-dropper-icon-size": Ye(t, "ci-eye-dropper-icon-size") },
  eyeDropperButton: { "--ci-button-size": Ye(t, "ci-button-size") },
  colorPreview: { "--ci-preview-size": Ye(t, "ci-preview-size") }
})), Ps = ve((e) => {
  const t = ce([
    "Input",
    "InputWrapper",
    "ColorInput"
  ], au, e), { classNames: n, styles: o, unstyled: r, disallowInput: s, fixOnBlur: i, popoverProps: c, withPreview: l, withEyeDropper: d, eyeDropperIcon: f, closeOnColorSwatchClick: p, eyeDropperButtonProps: h, value: v, defaultValue: g, onChange: b, onChangeEnd: w, onClick: x, onFocus: N, onBlur: j, inputProps: k, format: T = "hex", wrapperProps: A, readOnly: L, withPicker: C, swatches: M, disabled: P, leftSection: O, rightSection: D, swatchesPerRow: F, fullWidth: _, ...V } = cy("ColorInput", au, e), R = Oe({
    name: "ColorInput",
    props: t,
    classes: su,
    classNames: n,
    styles: o,
    unstyled: r,
    rootSelector: "wrapper",
    vars: t.vars,
    varsResolver: gh
  }), { resolvedClassNames: E, resolvedStyles: I } = li({
    classNames: n,
    styles: o,
    props: t
  }), [$, B] = m.useState(!1), [G, z] = m.useState(""), [Y, Q] = vt({
    value: v,
    defaultValue: g,
    finalValue: "",
    onChange: b
  }), { supported: ae, open: re } = xy(), ue = /* @__PURE__ */ a.jsx(vn, {
    ...h,
    ...R("eyeDropperButton", {
      className: h?.className,
      style: h?.style
    }),
    variant: "subtle",
    color: "gray",
    unstyled: r,
    onClick: () => re().then((W) => {
      if (W?.sRGBHex) {
        const le = on(T, Co(W.sRGBHex));
        Q(le), w?.(le);
      }
    }).catch(() => {
    }),
    children: f || /* @__PURE__ */ a.jsx(mx, { ...R("eyeDropperIcon") })
  }), fe = (W) => {
    N?.(W), B(!0);
  }, Ne = (W) => {
    i && Q(G), j?.(W), B(!1);
  }, te = (W) => {
    x?.(W), B(!0);
  };
  return m.useEffect(() => {
    (Wr(Y) || Y.trim() === "") && z(Y);
  }, [Y]), pr(() => {
    Wr(Y) && Q(on(T, Co(Y)));
  }, [T]), /* @__PURE__ */ a.jsx(Gt.Wrapper, {
    ...A,
    classNames: E,
    styles: I,
    __staticSelector: "ColorInput",
    children: /* @__PURE__ */ a.jsxs(Ot, {
      __staticSelector: "ColorInput",
      position: "bottom-start",
      offset: 5,
      opened: $,
      width: _ ? "target" : void 0,
      ...c,
      classNames: E,
      styles: I,
      unstyled: r,
      withRoles: !1,
      disabled: L || C === !1 && (!Array.isArray(M) || M.length === 0),
      children: [/* @__PURE__ */ a.jsx(Ot.Target, { children: /* @__PURE__ */ a.jsx(Gt, {
        autoComplete: "off",
        ...V,
        ...k,
        classNames: E,
        styles: I,
        disabled: P,
        __staticSelector: "ColorInput",
        onFocus: fe,
        onBlur: Ne,
        onClick: te,
        spellCheck: !1,
        value: Y,
        onChange: (W) => {
          const le = W.currentTarget.value;
          Q(le), Wr(le) && w?.(on(T, Co(le)));
        },
        leftSection: O || (l ? /* @__PURE__ */ a.jsx(_o, {
          color: Wr(Y) ? Y : "#fff",
          size: "var(--ci-preview-size)",
          ...R("colorPreview")
        }) : null),
        readOnly: s || L,
        pointer: s,
        unstyled: r,
        rightSection: D || (d && !P && !L && ae ? ue : null)
      }) }), /* @__PURE__ */ a.jsx(Ot.Dropdown, {
        onMouseDown: (W) => W.preventDefault(),
        className: su.dropdown,
        children: /* @__PURE__ */ a.jsx(yi, {
          __staticSelector: "ColorInput",
          value: Y,
          onChange: Q,
          onChangeEnd: w,
          format: T,
          swatches: M,
          swatchesPerRow: F,
          withPicker: C,
          size: k.size,
          focusable: !1,
          unstyled: r,
          styles: I,
          classNames: E,
          onColorSwatchClick: () => p && B(!1),
          attributes: A.attributes,
          fullWidth: _
        })
      })]
    })
  });
});
Ps.classes = Bt.classes;
Ps.varsResolver = gh;
Ps.displayName = "@mantine/core/ColorInput";
var vh = {
  root: "m_3eebeb36",
  label: "m_9e365f20"
};
const gx = { orientation: "horizontal" }, bh = Ve((e, { color: t, variant: n, size: o }) => ({ root: {
  "--divider-color": t ? pt(t, e) : void 0,
  "--divider-border-style": n,
  "--divider-size": Ye(o, "divider-size")
} })), wi = ve((e) => {
  const t = ce("Divider", gx, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, color: l, orientation: d, label: f, labelPosition: p, mod: h, attributes: v, ...g } = t, b = Oe({
    name: "Divider",
    classes: vh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: v,
    vars: c,
    varsResolver: bh
  });
  return /* @__PURE__ */ a.jsx(se, {
    mod: [{
      orientation: d,
      withLabel: !!f
    }, h],
    role: "separator",
    ...b("root"),
    ...g,
    children: f && /* @__PURE__ */ a.jsx(se, {
      component: "span",
      mod: { position: p },
      ...b("label"),
      children: f
    })
  });
});
wi.classes = vh;
wi.varsResolver = bh;
wi.displayName = "@mantine/core/Divider";
const yh = go((e) => {
  const { onChange: t, children: n, multiple: o, accept: r, name: s, form: i, resetRef: c, disabled: l, capture: d, inputProps: f, ref: p, ...h } = ce("FileButton", null, e), v = m.useRef(null), g = () => {
    !l && v.current?.click();
  }, b = (x) => {
    if (x.currentTarget.files === null) return t(o ? [] : null);
    t(o ? Array.from(x.currentTarget.files) : x.currentTarget.files[0] || null);
  };
  return Cf(c, () => {
    v.current && (v.current.value = "");
  }), /* @__PURE__ */ a.jsxs(a.Fragment, { children: [/* @__PURE__ */ a.jsx("input", {
    style: { display: "none" },
    type: "file",
    accept: r,
    multiple: o,
    onChange: b,
    ref: rt(p, v),
    name: s,
    form: i,
    capture: d,
    ...f
  }), n({
    onClick: g,
    ...h
  })] });
});
yh.displayName = "@mantine/core/FileButton";
const vx = ({ value: e }) => /* @__PURE__ */ a.jsx("div", {
  style: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },
  children: Array.isArray(e) ? e.map((t) => t.name).join(", ") : e?.name
}), bx = {
  valueComponent: vx,
  size: "sm"
}, xi = go((e) => {
  const t = ce([
    "Input",
    "InputWrapper",
    "FileInput"
  ], bx, e), { unstyled: n, vars: o, onChange: r, value: s, defaultValue: i, multiple: c, accept: l, name: d, form: f, valueComponent: p, clearable: h, clearSectionMode: v, clearButtonProps: g, readOnly: b, capture: w, fileInputProps: x, rightSection: N, size: j, placeholder: k, component: T, resetRef: A, classNames: L, styles: C, attributes: M, ...P } = t, O = m.useRef(null), { resolvedClassNames: D, resolvedStyles: F } = li({
    classNames: L,
    styles: C,
    props: t
  }), [_, V] = vt({
    value: s,
    defaultValue: i,
    onChange: r,
    finalValue: c ? [] : null
  }), R = Array.isArray(_) ? _.length !== 0 : _ !== null, E = /* @__PURE__ */ a.jsx(ii, {
    ...g,
    variant: "subtle",
    onClick: () => V(c ? [] : null),
    size: j,
    unstyled: n
  }), I = h && R && !b;
  return m.useEffect(() => {
    (Array.isArray(_) && _.length === 0 || _ === null) && O.current?.();
  }, [_]), /* @__PURE__ */ a.jsx(yh, {
    onChange: V,
    multiple: c,
    accept: l,
    name: d,
    form: f,
    resetRef: rt(O, A),
    disabled: b,
    capture: w,
    inputProps: x,
    children: ($) => /* @__PURE__ */ a.jsx(Bt, {
      component: T || "button",
      rightSection: N,
      __clearSection: E,
      __clearable: I,
      __clearSectionMode: v,
      ...$,
      ...P,
      __staticSelector: "FileInput",
      multiline: !0,
      type: "button",
      pointer: !0,
      __stylesApiProps: t,
      unstyled: n,
      size: j,
      classNames: L,
      styles: C,
      attributes: M,
      children: R ? /* @__PURE__ */ a.jsx(p, { value: _ }) : /* @__PURE__ */ a.jsx(Gt.Placeholder, {
        __staticSelector: "FileInput",
        classNames: D,
        styles: F,
        attributes: M,
        children: k
      })
    })
  });
});
xi.classes = Bt.classes;
xi.displayName = "@mantine/core/FileInput";
const yx = [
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
], iu = {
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
function cu(e) {
  Object.keys(iu).forEach((t) => {
    e.style.setProperty(t, iu[t], "important");
  });
}
function wx(e) {
  const t = window.getComputedStyle(e);
  if (t === null) return null;
  const n = {};
  for (const o of yx) n[o] = t[o];
  return n.boxSizing === "" ? null : {
    sizingStyle: n,
    paddingSize: parseFloat(n.paddingBottom) + parseFloat(n.paddingTop),
    borderSize: parseFloat(n.borderBottomWidth) + parseFloat(n.borderTopWidth)
  };
}
let ct = null;
function xx(e, t, n = 1, o = 1 / 0) {
  ct || (ct = document.createElement("textarea"), ct.setAttribute("tabindex", "-1"), ct.setAttribute("aria-hidden", "true"), ct.setAttribute("aria-label", "autosize measurement"), cu(ct)), ct.parentNode === null && document.body.appendChild(ct);
  const { paddingSize: r, borderSize: s, sizingStyle: i } = e, { boxSizing: c } = i;
  Object.keys(i).forEach((h) => {
    ct.style[h] = i[h];
  }), cu(ct), ct.value = t;
  let l = c === "border-box" ? ct.scrollHeight + s : ct.scrollHeight - r;
  ct.value = t, l = c === "border-box" ? ct.scrollHeight + s : ct.scrollHeight - r, ct.value = "x";
  const d = ct.scrollHeight - r;
  let f = d * n;
  c === "border-box" && (f = f + r + s), l = Math.max(f, l);
  let p = d * o;
  return c === "border-box" && (p = p + r + s), l = Math.min(p, l), [l, d];
}
function jx({ maxRows: e, minRows: t, onChange: n, ref: o, ...r }) {
  const s = r.value !== void 0, i = m.useRef(null), c = rt(i, o), l = m.useRef(0), d = m.useRef(0), f = () => {
    const v = i.current;
    if (!v) return;
    const g = wx(v);
    if (!g) return;
    const [b] = xx(g, v.value || v.placeholder || "x", t, e);
    l.current !== b && (l.current = b, v.style.setProperty("height", `${b}px`, "important"));
  }, p = m.useEffectEvent(f), h = (v) => {
    s || f(), n?.(v);
  };
  return m.useLayoutEffect(f), m.useEffect(() => {
    const v = () => f();
    return window.addEventListener("resize", v), () => window.removeEventListener("resize", v);
  }, []), m.useEffect(() => {
    const v = i.current;
    if (!v || typeof ResizeObserver > "u") return;
    d.current = v.offsetWidth;
    let g = 0;
    const b = new ResizeObserver(() => {
      i.current && i.current.offsetWidth !== d.current && (d.current = i.current.offsetWidth, cancelAnimationFrame(g), g = requestAnimationFrame(p));
    });
    return b.observe(v), () => {
      cancelAnimationFrame(g), b.disconnect();
    };
  }, []), m.useEffect(() => {
    const v = () => f();
    return document.fonts.addEventListener("loadingdone", v), () => document.fonts.removeEventListener("loadingdone", v);
  }, []), m.useEffect(() => {
    const v = (g) => {
      if (i.current?.form === g.target && !s) {
        const b = i.current.value;
        requestAnimationFrame(() => {
          i.current && b !== i.current.value && f();
        });
      }
    };
    return document.body.addEventListener("reset", v), () => document.body.removeEventListener("reset", v);
  }, [s]), /* @__PURE__ */ a.jsx("textarea", {
    rows: t,
    ...r,
    onChange: h,
    ref: c
  });
}
const Ao = ve((e) => {
  const { autosize: t, maxRows: n, minRows: o, __staticSelector: r, resize: s, bottomSection: i, bottomSectionProps: c, ...l } = ce([
    "Input",
    "InputWrapper",
    "Textarea"
  ], null, e), d = t && np() !== "test", f = d ? {
    maxRows: n,
    minRows: o
  } : {};
  return /* @__PURE__ */ a.jsx(Bt, {
    component: d ? jx : "textarea",
    ...l,
    __staticSelector: r || "Textarea",
    __bottomSection: i,
    __bottomSectionProps: c,
    multiline: !0,
    "data-no-overflow": t && n === void 0 || void 0,
    __vars: { "--input-resize": s },
    ...f
  });
});
Ao.classes = Bt.classes;
Ao.displayName = "@mantine/core/Textarea";
var wh = { root: "m_dc6f14e2" };
const xh = Ve((e, { size: t }) => ({ root: { "--kbd-fz": Ye(t, "kbd-fz") } })), ao = ve((e) => {
  const t = ce("Kbd", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, attributes: l, ...d } = t, f = Oe({
    name: "Kbd",
    classes: wh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: l,
    vars: c,
    varsResolver: xh
  });
  return /* @__PURE__ */ a.jsx(se, {
    component: "kbd",
    ...f("root"),
    ...d
  });
});
ao.classes = wh;
ao.varsResolver = xh;
ao.displayName = "@mantine/core/Kbd";
const [Sx, Dr] = Wn("Modal component was not found in tree");
var Gn = {
  root: "m_9df02822",
  content: "m_54c44539",
  inner: "m_1f958f16",
  header: "m_d0e2b9cd"
};
const ji = ve((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...i } = ce("ModalBody", null, e), c = Dr();
  return /* @__PURE__ */ a.jsx(Ep, {
    ...c.getStyles("body", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...i
  });
});
ji.classes = Gn;
ji.displayName = "@mantine/core/ModalBody";
const Si = ve((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...i } = ce("ModalCloseButton", null, e), c = Dr();
  return /* @__PURE__ */ a.jsx(Pp, {
    ...c.getStyles("close", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...i
  });
});
Si.classes = Gn;
Si.displayName = "@mantine/core/ModalCloseButton";
const ki = ve((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: i, __hidden: c, ...l } = ce("ModalContent", null, e), d = Dr(), f = d.scrollAreaComponent || Iw;
  return /* @__PURE__ */ a.jsx(Tp, {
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
    children: /* @__PURE__ */ a.jsx(f, {
      style: { maxHeight: d.fullScreen ? "100dvh" : `calc(100dvh - (${Je(d.yOffset)} * 2))` },
      children: i
    })
  });
});
ki.classes = Gn;
ki.displayName = "@mantine/core/ModalContent";
const Ci = ve((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...i } = ce("ModalHeader", null, e), c = Dr();
  return /* @__PURE__ */ a.jsx(Rp, {
    ...c.getStyles("header", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...i
  });
});
Ci.classes = Gn;
Ci.displayName = "@mantine/core/ModalHeader";
const Ni = ve((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...i } = ce("ModalOverlay", null, e), c = Dr();
  return /* @__PURE__ */ a.jsx(Ip, {
    ...c.getStyles("overlay", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...i
  });
});
Ni.classes = Gn;
Ni.displayName = "@mantine/core/ModalOverlay";
const kx = {
  __staticSelector: "Modal",
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: Oo("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  yOffset: "5dvh"
}, jh = Ve((e, { radius: t, size: n, yOffset: o, xOffset: r }) => ({ root: {
  "--modal-radius": t === void 0 ? void 0 : Tt(t),
  "--modal-size": Ye(n, "modal-size"),
  "--modal-y-offset": Je(o),
  "--modal-x-offset": Je(r)
} })), Ts = ve((e) => {
  const t = ce("ModalRoot", kx, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, yOffset: l, scrollAreaComponent: d, radius: f, fullScreen: p, centered: h, xOffset: v, __staticSelector: g, attributes: b, ...w } = t, x = Oe({
    name: g,
    classes: Gn,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: b,
    vars: c,
    varsResolver: jh
  });
  return /* @__PURE__ */ a.jsx(Sx, {
    value: {
      yOffset: l,
      scrollAreaComponent: d,
      getStyles: x,
      fullScreen: p
    },
    children: /* @__PURE__ */ a.jsx(Np, {
      ...x("root"),
      "data-full-screen": p || void 0,
      "data-centered": h || void 0,
      "data-offset-scrollbars": d === xn.Autosize || void 0,
      unstyled: i,
      ...w
    })
  });
});
Ts.classes = Gn;
Ts.varsResolver = jh;
Ts.displayName = "@mantine/core/ModalRoot";
const Sh = m.createContext(null);
function kh({ children: e }) {
  const [t, n] = m.useState([]), [o, r] = m.useState(Oo("modal")), [s] = m.useState(() => /* @__PURE__ */ new WeakSet());
  return /* @__PURE__ */ a.jsx(Sh, {
    value: {
      stack: t,
      addModal: (i, c) => {
        n((l) => [.../* @__PURE__ */ new Set([...l, i])]), r((l) => typeof c == "number" && typeof l == "number" ? Math.max(l, c) : l);
      },
      removeModal: (i) => n((c) => c.filter((l) => l !== i)),
      getZIndex: (i) => `calc(${o} + ${t.indexOf(i)} + 1)`,
      currentId: t[t.length - 1],
      maxZIndex: o,
      handledEscapeEvents: s
    },
    children: e
  });
}
kh.displayName = "@mantine/core/ModalStack";
const Ei = ve((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...i } = ce("ModalTitle", null, e), c = Dr();
  return /* @__PURE__ */ a.jsx(Mp, {
    ...c.getStyles("title", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...i
  });
});
Ei.classes = Gn;
Ei.displayName = "@mantine/core/ModalTitle";
const Cx = {
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: Oo("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  withOverlay: !0,
  withCloseButton: !0
}, ut = ve((e) => {
  const { title: t, withOverlay: n, overlayProps: o, withCloseButton: r, closeButtonProps: s, children: i, radius: c, opened: l, stackId: d, zIndex: f, ...p } = ce("Modal", Cx, e), h = m.use(Sh), v = !!t || r, g = h && d ? {
    closeOnEscape: h.currentId === d,
    trapFocus: h.currentId === d,
    zIndex: h.getZIndex(d),
    __handledEscapeEvents: h.handledEscapeEvents
  } : {}, b = n === !1 ? !1 : d && h ? h.currentId === d : l;
  return m.useEffect(() => {
    h && d && (l ? h.addModal(d, f || Oo("modal")) : h.removeModal(d));
  }, [
    l,
    d,
    f
  ]), /* @__PURE__ */ a.jsxs(Ts, {
    radius: c,
    opened: l,
    zIndex: h && d ? h.getZIndex(d) : f,
    ...p,
    ...g,
    children: [n && /* @__PURE__ */ a.jsx(Ni, {
      visible: b,
      transitionProps: h && d ? { duration: 0 } : void 0,
      ...o
    }), /* @__PURE__ */ a.jsxs(ki, {
      radius: c,
      __hidden: h && d && l ? d !== h.currentId : !1,
      children: [v && /* @__PURE__ */ a.jsxs(Ci, { children: [t && /* @__PURE__ */ a.jsx(Ei, { children: t }), r && /* @__PURE__ */ a.jsx(Si, { ...s })] }), /* @__PURE__ */ a.jsx(ji, { children: i })]
    })]
  });
});
ut.classes = Gn;
ut.displayName = "@mantine/core/Modal";
ut.Root = Ts;
ut.Overlay = Ni;
ut.Content = ki;
ut.Body = ji;
ut.Header = Ci;
ut.Title = Ei;
ut.CloseButton = Si;
ut.Stack = kh;
function Nx(e, t) {
  const n = t.trim().toLowerCase();
  if (n === "") return;
  const o = Object.values(e).filter((r) => !r.disabled && r.label.trim().toLowerCase() === n);
  return o.length === 1 ? o[0] : void 0;
}
function Ex(e) {
  return "group" in e;
}
function Hl({ data: e }) {
  if (Ex(e)) {
    const r = e.items.map((s) => /* @__PURE__ */ a.jsx(Hl, { data: s }, s.value));
    return /* @__PURE__ */ a.jsx("optgroup", {
      label: e.group,
      children: r
    });
  }
  const { value: t, label: n, ...o } = e;
  return /* @__PURE__ */ a.jsx("option", {
    value: e.value,
    ...o,
    children: e.label
  });
}
Hl.displayName = "@mantine/core/NativeSelectOption";
const Px = {
  size: "sm",
  rightSectionPointerEvents: "none"
}, fo = ve((e) => {
  const { data: t, children: n, size: o, error: r, rightSection: s, unstyled: i, ...c } = ce([
    "Input",
    "InputWrapper",
    "NativeSelect"
  ], Px, e), l = Bp(t).map((d, f) => /* @__PURE__ */ a.jsx(Hl, { data: d }, f));
  return /* @__PURE__ */ a.jsx(Bt, {
    component: "select",
    ...c,
    __staticSelector: "NativeSelect",
    size: o,
    pointer: !0,
    error: r,
    unstyled: i,
    rightSection: s || /* @__PURE__ */ a.jsx(Es, {
      size: o,
      error: r,
      unstyled: i
    }),
    children: n || l
  });
});
fo.classes = Bt.classes;
fo.displayName = "@mantine/core/NativeSelect";
function Ch(e, t) {
  var n = {};
  for (var o in e)
    Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
var mr;
(function(e) {
  e.event = "event", e.props = "prop";
})(mr || (mr = {}));
function Qn() {
}
function Tx(e) {
  var t, n = void 0;
  return function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t && o.length === t.length && o.every(function(s, i) {
      return s === t[i];
    }) || (t = o, n = e.apply(void 0, o)), n;
  };
}
function as(e) {
  return !!(e || "").match(/\d/);
}
function no(e) {
  return e == null;
}
function Rx(e) {
  return typeof e == "number" && isNaN(e);
}
function Nh(e) {
  return no(e) || Rx(e) || typeof e == "number" && !isFinite(e);
}
function Eh(e) {
  return e.replace(/[-[\]/{}()*+?.\\^$|]/g, "\\$&");
}
function Ix(e) {
  switch (e) {
    case "lakh":
      return /(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g;
    case "wan":
      return /(\d)(?=(\d{4})+(?!\d))/g;
    default:
      return /(\d)(?=(\d{3})+(?!\d))/g;
  }
}
function Mx(e, t, n) {
  var o = Ix(n), r = e.search(/[1-9]/);
  return r = r === -1 ? e.length : r, e.substring(0, r) + e.substring(r, e.length).replace(o, "$1" + t);
}
function lu(e) {
  var t = m.useRef(e);
  t.current = e;
  var n = m.useRef(function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t.current.apply(t, o);
  });
  return n.current;
}
function ql(e, t) {
  t === void 0 && (t = !0);
  var n = e[0] === "-", o = n && t;
  e = e.replace("-", "");
  var r = e.split("."), s = r[0], i = r[1] || "";
  return {
    beforeDecimal: s,
    afterDecimal: i,
    hasNegation: n,
    addNegation: o
  };
}
function Ax(e) {
  if (!e)
    return e;
  var t = e[0] === "-";
  t && (e = e.substring(1, e.length));
  var n = e.split("."), o = n[0].replace(/^0+/, "") || "0", r = n[1] || "";
  return (t ? "-" : "") + o + (r ? "." + r : "");
}
function Ph(e, t, n) {
  for (var o = "", r = n ? "0" : "", s = 0; s <= t - 1; s++)
    o += e[s] || r;
  return o;
}
function du(e, t) {
  return Array(t + 1).join(e);
}
function Th(e) {
  var t = e + "", n = t[0] === "-" ? "-" : "";
  n && (t = t.substring(1));
  var o = t.split(/[eE]/g), r = o[0], s = o[1];
  if (s = Number(s), !s)
    return n + r;
  r = r.replace(".", "");
  var i = 1 + s, c = r.length;
  return i < 0 ? r = "0." + du("0", Math.abs(i)) + r : i >= c ? r = r + du("0", i - c) : r = (r.substring(0, i) || "0") + "." + r.substring(i), n + r;
}
function uu(e, t, n) {
  if (["", "-"].indexOf(e) !== -1)
    return e;
  var o = (e.indexOf(".") !== -1 || n) && t, r = ql(e), s = r.beforeDecimal, i = r.afterDecimal, c = r.hasNegation, l = parseFloat("0." + (i || "0")), d = i.length <= t ? "0." + i : l.toFixed(t), f = d.split("."), p = s;
  s && Number(f[0]) && (p = s.split("").reverse().reduce(function(b, w, x) {
    return b.length > x ? (Number(b[0]) + Number(w)).toString() + b.substring(1, b.length) : w + b;
  }, f[0]));
  var h = Ph(f[1] || "", t, n), v = c ? "-" : "", g = o ? "." : "";
  return "" + v + p + g + h;
}
function So(e, t) {
  if (e.value = e.value, e !== null) {
    if (e.createTextRange) {
      var n = e.createTextRange();
      return n.move("character", t), n.select(), !0;
    }
    return e.selectionStart || e.selectionStart === 0 ? (e.focus(), e.setSelectionRange(t, t), !0) : (e.focus(), !1);
  }
}
var Rh = Tx(function(e, t) {
  for (var n = 0, o = 0, r = e.length, s = t.length; e[n] === t[n] && n < r; )
    n++;
  for (; e[r - 1 - o] === t[s - 1 - o] && s - o > n && r - o > n; )
    o++;
  return {
    from: { start: n, end: r - o },
    to: { start: n, end: s - o }
  };
}), Dx = function(e, t) {
  var n = Math.min(e.selectionStart, t);
  return {
    from: { start: n, end: e.selectionEnd },
    to: { start: n, end: t }
  };
};
function Lx(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function nc(e) {
  return Math.max(e.selectionStart, e.selectionEnd);
}
function zx() {
  return typeof navigator < "u" && !(navigator.platform && /iPhone|iPod/.test(navigator.platform));
}
function Ox(e) {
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
function $x(e) {
  var t = e.currentValue, n = e.formattedValue, o = e.currentValueIndex, r = e.formattedValueIndex;
  return t[o] === n[r];
}
function Fx(e, t, n, o, r, s, i) {
  i === void 0 && (i = $x);
  var c = r.findIndex(function(k) {
    return k;
  }), l = e.slice(0, c);
  !t && !n.startsWith(l) && (t = l, n = l + n, o = o + l.length);
  for (var d = n.length, f = e.length, p = {}, h = new Array(d), v = 0; v < d; v++) {
    h[v] = -1;
    for (var g = 0, b = f; g < b; g++) {
      var w = i({
        currentValue: n,
        lastValue: t,
        formattedValue: e,
        currentValueIndex: v,
        formattedValueIndex: g
      });
      if (w && p[g] !== !0) {
        h[v] = g, p[g] = !0;
        break;
      }
    }
  }
  for (var x = o; x < d && (h[x] === -1 || !s(n[x])); )
    x++;
  var N = x === d || h[x] === -1 ? f : h[x];
  for (x = o - 1; x > 0 && h[x] === -1; )
    x--;
  var j = x === -1 || h[x] === -1 ? 0 : h[x] + 1;
  return j > N ? N : o - j < N - o ? j : N;
}
function fu(e, t, n, o) {
  var r = e.length;
  if (t = Lx(t, 0, r), o === "left") {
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
function _x(e) {
  for (var t = Array.from({ length: e.length + 1 }).map(function() {
    return !0;
  }), n = 0, o = t.length; n < o; n++)
    t[n] = !!(as(e[n]) || as(e[n - 1]));
  return t;
}
function Ih(e, t, n, o, r, s) {
  s === void 0 && (s = Qn);
  var i = lu(function(g, b) {
    var w, x;
    return Nh(g) ? (x = "", w = "") : typeof g == "number" || b ? (x = typeof g == "number" ? Th(g) : g, w = o(x)) : (x = r(g, void 0), w = o(x)), { formattedValue: w, numAsString: x };
  }), c = m.useState(function() {
    return i(no(e) ? t : e, n);
  }), l = c[0], d = c[1], f = lu(function(g, b) {
    g.formattedValue !== l.formattedValue && d({
      formattedValue: g.formattedValue,
      numAsString: g.value
    }), s(g, b);
  }), p = e, h = n;
  no(e) && (p = l.numAsString, h = !0);
  var v = i(p, h);
  return m.useMemo(function() {
    d(v);
  }, [v.formattedValue]), m.useEffect(function() {
    if (!no(t) && no(e) && l.formattedValue !== "") {
      var g = parseFloat(l.numAsString);
      f({
        formattedValue: l.formattedValue,
        value: l.numAsString,
        floatValue: isNaN(g) ? void 0 : g
      }, { event: void 0, source: mr.props });
    }
  }, []), [l, f];
}
function Bx(e) {
  return e.replace(/[^0-9]/g, "");
}
function Vx(e) {
  return e;
}
function Hx(e) {
  var t = e.type;
  t === void 0 && (t = "text");
  var n = e.displayType;
  n === void 0 && (n = "input");
  var o = e.customInput, r = e.renderText, s = e.getInputRef, i = e.format;
  i === void 0 && (i = Vx);
  var c = e.removeFormatting;
  c === void 0 && (c = Bx);
  var l = e.defaultValue, d = e.valueIsNumericString, f = e.onValueChange, p = e.isAllowed, h = e.onChange;
  h === void 0 && (h = Qn);
  var v = e.onKeyDown;
  v === void 0 && (v = Qn);
  var g = e.onMouseUp;
  g === void 0 && (g = Qn);
  var b = e.onFocus;
  b === void 0 && (b = Qn);
  var w = e.onBlur;
  w === void 0 && (w = Qn);
  var x = e.value, N = e.getCaretBoundary;
  N === void 0 && (N = _x);
  var j = e.isValidInputCharacter;
  j === void 0 && (j = as);
  var k = e.isCharacterSame, T = Ch(e, ["type", "displayType", "customInput", "renderText", "getInputRef", "format", "removeFormatting", "defaultValue", "valueIsNumericString", "onValueChange", "isAllowed", "onChange", "onKeyDown", "onMouseUp", "onFocus", "onBlur", "value", "getCaretBoundary", "isValidInputCharacter", "isCharacterSame"]), A = Ih(x, l, !!d, i, c, f), L = A[0], C = L.formattedValue, M = L.numAsString, P = A[1], O = m.useRef(), D = m.useRef({ formattedValue: C, numAsString: M }), F = function(H, K) {
    D.current = { formattedValue: H.formattedValue, numAsString: H.value }, P(H, K);
  }, _ = m.useState(!1), V = _[0], R = _[1], E = m.useRef(null), I = m.useRef({
    setCaretTimeout: null,
    focusTimeout: null
  });
  m.useEffect(function() {
    return R(!0), function() {
      clearTimeout(I.current.setCaretTimeout), clearTimeout(I.current.focusTimeout);
    };
  }, []);
  var $ = i, B = function(H, K) {
    var ne = parseFloat(K);
    return {
      formattedValue: H,
      value: K,
      floatValue: isNaN(ne) ? void 0 : ne
    };
  }, G = function(H, K, ne) {
    H.selectionStart === 0 && H.selectionEnd === H.value.length || (So(H, K), I.current.setCaretTimeout = setTimeout(function() {
      H.value === ne && H.selectionStart !== K && So(H, K);
    }, 0));
  }, z = function(H, K, ne) {
    return fu(H, K, N(H), ne);
  }, Y = function(H, K, ne) {
    var Pe = N(K), De = Fx(K, C, H, ne, Pe, j, k);
    return De = fu(K, De, Pe), De;
  }, Q = function(H) {
    var K = H.formattedValue;
    K === void 0 && (K = "");
    var ne = H.input, Pe = H.source, De = H.event, xe = H.numAsString, ke;
    if (ne) {
      var st = H.inputValue || ne.value, _e = nc(ne);
      ne.value = K, ke = Y(st, K, _e), ke !== void 0 && G(ne, ke, K);
    }
    K !== C && F(B(K, xe), { event: De, source: Pe });
  };
  m.useEffect(function() {
    var H = D.current, K = H.formattedValue, ne = H.numAsString;
    (C !== K || M !== ne) && F(B(C, M), {
      event: void 0,
      source: mr.props
    });
  }, [C, M]);
  var ae = E.current ? nc(E.current) : void 0, re = typeof window < "u" ? m.useLayoutEffect : m.useEffect;
  re(function() {
    var H = E.current;
    if (C !== D.current.formattedValue && H) {
      var K = Y(D.current.formattedValue, C, ae);
      H.value = C, G(H, K, C);
    }
  }, [C]);
  var ue = function(H, K, ne) {
    var Pe = K.target, De = O.current ? Dx(O.current, Pe.selectionEnd) : Rh(C, H), xe = Object.assign(Object.assign({}, De), { lastValue: C }), ke = c(H, xe), st = $(ke);
    if (ke = c(st, void 0), p && !p(B(st, ke))) {
      var _e = K.target, Se = nc(_e), xt = Y(H, C, Se);
      return _e.value = C, G(_e, xt, C), !1;
    }
    return Q({
      formattedValue: st,
      numAsString: ke,
      inputValue: H,
      event: K,
      source: ne,
      input: K.target
    }), !0;
  }, fe = function(H, K) {
    K === void 0 && (K = 0);
    var ne = H.selectionStart, Pe = H.selectionEnd;
    O.current = { selectionStart: ne, selectionEnd: Pe + K };
  }, Ne = function(H) {
    var K = H.target, ne = K.value, Pe = ue(ne, H, mr.event);
    Pe && h(H), O.current = void 0;
  }, te = function(H) {
    var K = H.target, ne = H.key, Pe = K.selectionStart, De = K.selectionEnd, xe = K.value;
    xe === void 0 && (xe = "");
    var ke;
    ne === "ArrowLeft" || ne === "Backspace" ? ke = Math.max(Pe - 1, 0) : ne === "ArrowRight" ? ke = Math.min(Pe + 1, xe.length) : ne === "Delete" && (ke = Pe);
    var st = 0;
    ne === "Delete" && Pe === De && (st = 1);
    var _e = ne === "ArrowLeft" || ne === "ArrowRight";
    if (ke === void 0 || Pe !== De && !_e) {
      v(H), fe(K, st);
      return;
    }
    var Se = ke;
    if (_e) {
      var xt = ne === "ArrowLeft" ? "left" : "right";
      Se = z(xe, ke, xt), Se !== ke && H.preventDefault();
    } else ne === "Delete" && !j(xe[ke]) ? Se = z(xe, ke, "right") : ne === "Backspace" && !j(xe[ke]) && (Se = z(xe, ke, "left"));
    Se !== ke && G(K, Se, xe), v(H), fe(K, st);
  }, W = function(H) {
    var K = H.target, ne = function() {
      var Pe = K.selectionStart, De = K.selectionEnd, xe = K.value;
      if (xe === void 0 && (xe = ""), Pe === De) {
        var ke = z(xe, Pe);
        ke !== Pe && G(K, ke, xe);
      }
    };
    ne(), requestAnimationFrame(function() {
      ne();
    }), g(H), fe(K);
  }, le = function(H) {
    H.persist && H.persist();
    var K = H.target, ne = H.currentTarget;
    E.current = K, I.current.focusTimeout = setTimeout(function() {
      var Pe = K.selectionStart, De = K.selectionEnd, xe = K.value;
      xe === void 0 && (xe = "");
      var ke = z(xe, Pe);
      ke !== Pe && !(Pe === 0 && De === xe.length) && G(K, ke, xe), b(Object.assign(Object.assign({}, H), { currentTarget: ne }));
    }, 0);
  }, pe = function(H) {
    E.current = null, clearTimeout(I.current.focusTimeout), clearTimeout(I.current.setCaretTimeout), w(H);
  }, me = V && zx() ? "numeric" : void 0, ee = Object.assign({ inputMode: me }, T, {
    type: t,
    value: C,
    onChange: Ne,
    onKeyDown: te,
    onMouseUp: W,
    onFocus: le,
    onBlur: pe
  });
  if (n === "text")
    return r ? er.createElement(er.Fragment, null, r(C, T) || null) : er.createElement("span", Object.assign({}, T, { ref: s }), C);
  if (o) {
    var U = o;
    return er.createElement(U, Object.assign({}, ee, { ref: s }));
  }
  return er.createElement("input", Object.assign({}, ee, { ref: s }));
}
function pu(e, t) {
  var n = t.decimalScale, o = t.fixedDecimalScale, r = t.prefix;
  r === void 0 && (r = "");
  var s = t.suffix;
  s === void 0 && (s = "");
  var i = t.allowNegative, c = t.thousandsGroupStyle;
  if (c === void 0 && (c = "thousand"), e === "" || e === "-")
    return e;
  var l = Pi(t), d = l.thousandSeparator, f = l.decimalSeparator, p = n !== 0 && e.indexOf(".") !== -1 || n && o, h = ql(e, i), v = h.beforeDecimal, g = h.afterDecimal, b = h.addNegation;
  return n !== void 0 && (g = Ph(g, n, !!o)), d && (v = Mx(v, d, c)), r && (v = r + v), s && (g = g + s), b && (v = "-" + v), e = v + (p && f || "") + g, e;
}
function Pi(e) {
  var t = e.decimalSeparator;
  t === void 0 && (t = ".");
  var n = e.thousandSeparator, o = e.allowedDecimalSeparators;
  return n === !0 && (n = ","), o || (o = [t, "."]), {
    decimalSeparator: t,
    thousandSeparator: n,
    allowedDecimalSeparators: o
  };
}
function qx(e, t) {
  e === void 0 && (e = "");
  var n = new RegExp("(-)"), o = new RegExp("(-)(.)*(-)"), r = n.test(e), s = o.test(e);
  return e = e.replace(/-/g, ""), r && !s && t && (e = "-" + e), e;
}
function Ux(e, t) {
  return new RegExp("(^-)|[0-9]|" + Eh(e), "g");
}
function Wx(e, t, n) {
  return e === "" ? !0 : !t?.match(/\d/) && !n?.match(/\d/) && typeof e == "string" && !isNaN(Number(e));
}
function Kx(e, t, n) {
  var o;
  t === void 0 && (t = Ox(e));
  var r = n.allowNegative, s = n.prefix;
  s === void 0 && (s = "");
  var i = n.suffix;
  i === void 0 && (i = "");
  var c = n.decimalScale, l = t.from, d = t.to, f = d.start, p = d.end, h = Pi(n), v = h.allowedDecimalSeparators, g = h.decimalSeparator, b = e[p] === g;
  if (as(e) && (e === s || e === i) && t.lastValue === "")
    return e;
  if (p - f === 1 && v.indexOf(e[f]) !== -1) {
    var w = c === 0 ? "" : g;
    e = e.substring(0, f) + w + e.substring(f + 1, e.length);
  }
  var x = function(E, I, $) {
    var B = !1, G = !1;
    s.startsWith("-") ? B = !1 : E.startsWith("--") ? (B = !1, G = !0) : i.startsWith("-") && E.length === i.length ? B = !1 : E[0] === "-" && (B = !0);
    var z = B ? 1 : 0;
    return G && (z = 2), z && (E = E.substring(z), I -= z, $ -= z), { value: E, start: I, end: $, hasNegation: B };
  }, N = x(e, f, p), j = N.hasNegation;
  o = N, e = o.value, f = o.start, p = o.end;
  var k = x(t.lastValue, l.start, l.end), T = k.start, A = k.end, L = k.value, C = e.substring(f, p);
  e.length && L.length && (T > L.length - i.length || A < s.length) && !(C && i.startsWith(C)) && (e = L);
  var M = 0;
  e.startsWith(s) ? M += s.length : f < s.length && (M = f), e = e.substring(M), p -= M;
  var P = e.length, O = e.length - i.length;
  e.endsWith(i) ? P = O : (p > O || p > e.length - i.length) && (P = p), e = e.substring(0, P), e = qx(j ? "-" + e : e, r), e = (e.match(Ux(g)) || []).join("");
  var D = e.indexOf(g);
  e = e.replace(new RegExp(Eh(g), "g"), function(E, I) {
    return I === D ? "." : "";
  });
  var F = ql(e, r), _ = F.beforeDecimal, V = F.afterDecimal, R = F.addNegation;
  return d.end - d.start < l.end - l.start && _ === "" && b && !parseFloat(V) && (e = R ? "-" : ""), e;
}
function Gx(e, t) {
  var n = t.prefix;
  n === void 0 && (n = "");
  var o = t.suffix;
  o === void 0 && (o = "");
  var r = Array.from({ length: e.length + 1 }).map(function() {
    return !0;
  }), s = e[0] === "-";
  r.fill(!1, 0, Math.min(n.length + (s ? 1 : 0), e.length));
  var i = e.length;
  return r.fill(!1, i - o.length + 1, i + 1), r;
}
function Yx(e) {
  var t = Pi(e), n = t.thousandSeparator, o = t.decimalSeparator, r = e.prefix;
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
function Xx(e) {
  e = Yx(e), e.decimalSeparator, e.allowedDecimalSeparators, e.thousandsGroupStyle;
  var t = e.suffix, n = e.allowNegative, o = e.allowLeadingZeros, r = e.onKeyDown;
  r === void 0 && (r = Qn);
  var s = e.onBlur;
  s === void 0 && (s = Qn);
  var i = e.thousandSeparator, c = e.decimalScale, l = e.fixedDecimalScale, d = e.prefix;
  d === void 0 && (d = "");
  var f = e.defaultValue, p = e.value, h = e.valueIsNumericString, v = e.onValueChange, g = Ch(e, ["decimalSeparator", "allowedDecimalSeparators", "thousandsGroupStyle", "suffix", "allowNegative", "allowLeadingZeros", "onKeyDown", "onBlur", "thousandSeparator", "decimalScale", "fixedDecimalScale", "prefix", "defaultValue", "value", "valueIsNumericString", "onValueChange"]), b = Pi(e), w = b.decimalSeparator, x = b.allowedDecimalSeparators, N = function(R) {
    return pu(R, e);
  }, j = function(R, E) {
    return Kx(R, E, e);
  }, k = no(p) ? f : p, T = h ?? Wx(k, d, t);
  no(p) ? no(f) || (T = T || typeof f == "number") : T = T || typeof p == "number";
  var A = function(R) {
    return Nh(R) ? R : (typeof R == "number" && (R = Th(R)), T && typeof c == "number" ? uu(R, c, !!l) : R);
  }, L = Ih(A(p), A(f), !!T, N, j, v), C = L[0], M = C.numAsString, P = C.formattedValue, O = L[1], D = function(R) {
    var E = R.target, I = R.key, $ = E.selectionStart, B = E.selectionEnd, G = E.value;
    if (G === void 0 && (G = ""), (I === "Backspace" || I === "Delete") && B < d.length && G !== "-") {
      R.preventDefault();
      return;
    }
    if ($ !== B) {
      r(R);
      return;
    }
    I === "Backspace" && G[0] === "-" && $ === d.length + 1 && n && So(E, 1), c && l && (I === "Backspace" && G[$ - 1] === w ? (So(E, $ - 1), R.preventDefault()) : I === "Delete" && G[$] === w && R.preventDefault()), x?.includes(I) && G[$] === w && So(E, $ + 1);
    var z = i === !0 ? "," : i;
    I === "Backspace" && G[$ - 1] === z && So(E, $ - 1), I === "Delete" && G[$] === z && So(E, $ + 1), r(R);
  }, F = function(R) {
    var E = M;
    if (E.match(/\d/g) || (E = ""), o || (E = Ax(E)), l && c && (E = uu(E, c, l)), E !== M) {
      var I = pu(E, e);
      O({
        formattedValue: I,
        value: E,
        floatValue: parseFloat(E)
      }, {
        event: R,
        source: mr.event
      });
    }
    s(R);
  }, _ = function(R) {
    return R === w ? !0 : as(R);
  }, V = function(R) {
    var E = R.currentValue, I = R.lastValue, $ = R.formattedValue, B = R.currentValueIndex, G = R.formattedValueIndex, z = E[B], Y = $[G], Q = Rh(I, E), ae = Q.to, re = function(ue) {
      return j(ue).indexOf(".") + d.length;
    };
    return p === 0 && l && c && E[ae.start] === w && re(E) < B && re($) > G ? !1 : B >= ae.start && B < ae.end && x && x.includes(z) && Y === w ? !0 : z === Y;
  };
  return Object.assign(Object.assign({}, g), {
    value: P,
    valueIsNumericString: !1,
    isValidInputCharacter: _,
    isCharacterSame: V,
    onValueChange: O,
    format: N,
    removeFormatting: j,
    getCaretBoundary: function(R) {
      return Gx(R, e);
    },
    onKeyDown: D,
    onBlur: F
  });
}
function Jx(e) {
  var t = Xx(e);
  return er.createElement(Hx, Object.assign({}, t));
}
function hu(e, t) {
  return /\d/.test(e) || e === t;
}
function Zx(e, t, n, o) {
  let r = 0;
  for (let s = 0; s < t && s < e.length; s += 1) hu(e[s], o) && (r += 1);
  if (r === 0) return Math.min(t, n.length);
  for (let s = 0; s < n.length; s += 1) if (hu(n[s], o) && (r -= 1, r === 0))
    return s + 1;
  return n.length;
}
function Qx(e, t) {
  let n = 0;
  for (; t + n < e.length && /\d/.test(e[t + n]); ) n += 1;
  return n;
}
function e0(e, { decimalSeparator: t, thousandSeparator: n, allowedDecimalSeparators: o, thousandsGroupStyle: r }) {
  const s = new Set([...o, t].filter((v) => v.length === 1)), i = e.split(""), c = i.reduce((v, g, b) => (s.has(g) && v.push(b), v), []);
  if (c.length === 0) return e;
  const l = c[c.length - 1], d = i[l], f = c.filter((v) => i[v] === d).length, p = r === "wan" ? 4 : 3;
  let h = -1;
  return f === 1 && (d === t ? h = l : d === n ? h = Qx(e, l + 1) === p ? -1 : l : h = l), i.map((v, g) => g === h ? t : s.has(v) && v !== n ? "" : v).join("");
}
function mu({ direction: e, style: t, ...n }) {
  return /* @__PURE__ */ a.jsx("svg", {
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
    children: /* @__PURE__ */ a.jsx("path", {
      d: "M3.13523 6.15803C3.3241 5.95657 3.64052 5.94637 3.84197 6.13523L7.5 9.56464L11.158 6.13523C11.3595 5.94637 11.6759 5.95657 11.8648 6.15803C12.0536 6.35949 12.0434 6.67591 11.842 6.86477L7.84197 10.6148C7.64964 10.7951 7.35036 10.7951 7.15803 10.6148L3.15803 6.86477C2.95657 6.67591 2.94637 6.35949 3.13523 6.15803Z",
      fill: "currentColor",
      fillRule: "evenodd",
      clipRule: "evenodd"
    })
  });
}
var Rc = {
  root: "m_e2f5cd4e",
  controls: "m_95e17d22",
  control: "m_80b4b171"
};
const t0 = /^(0\.0*|-0(\.0*)?)$/, gu = /^-?0\d+(\.\d+)?\.?$/, n0 = /\.\d*0$/, Mh = /^-?\d+\.$/;
function Ic(e) {
  return typeof e == "string" && e !== "" && !Number.isNaN(Number(e));
}
function oc(e) {
  return typeof e == "bigint";
}
function rc(e) {
  return typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : e === "" || Ic(e) && Number(e) < Number.MAX_SAFE_INTEGER;
}
function Ah(e, t) {
  return e === "" || e === "-" || !t && e.startsWith("-") ? !1 : /^-?\d+$/.test(e);
}
function sc(e, t) {
  return typeof e == "bigint" ? !0 : e === "" || Ah(e, t);
}
function Kr(e) {
  if (!/^-?\d+$/.test(e)) return null;
  try {
    return BigInt(e);
  } catch {
    return null;
  }
}
function Qs(e) {
  if (typeof e == "bigint") return e;
  if (typeof e == "number" && Number.isFinite(e) && Number.isInteger(e)) return BigInt(e);
}
function ha(e, t, n) {
  return t !== void 0 && e < t ? t : n !== void 0 && e > n ? n : e;
}
function o0(e) {
  return e.toString().replace(".", "").length;
}
function r0(e, t) {
  return (typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : !Number.isNaN(Number(e))) && !Number.isNaN(e) && o0(t) < 14 && t !== "";
}
function s0(e, t, n) {
  return e === void 0 ? !0 : (t === void 0 || e >= t) && (n === void 0 || e <= n);
}
const ac = {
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
}, Dh = Ve((e, { size: t }) => ({ controls: { "--ni-chevron-size": Ye(t, "ni-chevron-size") } }));
function vu(e, t) {
  return t ? `${e}.` : e;
}
function a0(e, t) {
  const n = Mh.test(e), o = t.trim ? e.replace(/^0+(?=\d)/, "") : e, r = parseFloat(o);
  if (Number.isNaN(r)) return o;
  if (!t.clamp) return t.trim ? vu(r, n) : e;
  const s = r > Number.MAX_SAFE_INTEGER && t.max !== void 0 ? t.max : so(r, t.min, t.max);
  return !t.trim && s === r ? e : vu(s, n);
}
function i0(e, t) {
  if (e === "" || e === "-") return e;
  const n = Kr(e);
  return n === null ? e : t.clampBehavior === "blur" ? ha(n, t.min, t.max) : n;
}
const gr = go((e) => {
  const t = ce([
    "Input",
    "InputWrapper",
    "NumberInput"
  ], ac, e), { className: n, classNames: o, styles: r, unstyled: s, vars: i, onChange: c, onValueChange: l, value: d, defaultValue: f, max: p, min: h, step: v, hideControls: g, rightSection: b, isAllowed: w, clampBehavior: x, onBlur: N, allowDecimal: j, decimalScale: k, onKeyDown: T, onKeyDownCapture: A, handlersRef: L, startValue: C, disabled: M, rightSectionPointerEvents: P, allowNegative: O, readOnly: D, size: F, rightSectionWidth: _, stepHoldInterval: V, stepHoldDelay: R, allowLeadingZeros: E, withKeyboardEvents: I, trimLeadingZeroesOnBlur: $, allowedDecimalSeparators: B, selectAllOnFocus: G, onMinReached: z, onMaxReached: Y, onFocus: Q, attributes: ae, ref: re, ...ue } = t, fe = O ?? !0, Ne = E ?? !0, te = Oe({
    name: "NumberInput",
    classes: Rc,
    props: t,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: ae,
    vars: i,
    varsResolver: Dh
  }), { resolvedClassNames: W, resolvedStyles: le } = li({
    classNames: o,
    styles: r,
    props: t
  }), pe = m.useRef(oc(d) || oc(f) ? "bigint" : "number");
  oc(d) ? pe.current = "bigint" : typeof d == "number" && (pe.current = "number");
  const me = pe.current === "bigint", [ee, U] = vt({
    value: d,
    defaultValue: f,
    finalValue: "",
    onChange: c
  }), H = R !== void 0 && V !== void 0, K = m.useRef(null), ne = m.useRef(null), Pe = m.useRef(0), De = typeof h == "number" ? h : void 0, xe = typeof p == "number" ? p : void 0, ke = typeof v == "number" ? v : ac.step, st = typeof C == "number" ? C : ac.startValue, _e = Qs(h), Se = Qs(p), xt = Qs(v) ?? BigInt(1), $e = Qs(C) ?? BigInt(0), Qe = (J) => !Ah(J, fe) || Ne && gu.test(J) ? J : Kr(J) ?? J, pn = (J) => {
    const de = Number(J);
    return Number.isSafeInteger(de) ? de : void 0;
  }, Rt = (J, de) => {
    de.source === "event" && U(me ? Qe(J.value) : r0(J.floatValue, J.value) && !t0.test(J.value) && !(Ne && gu.test(J.value)) && !n0.test(J.value) && !Mh.test(J.value) ? J.floatValue : J.value), l?.(J, de);
  }, tn = (J) => {
    const de = String(J).match(/(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/);
    return de ? Math.max(0, (de[1] ? de[1].length : 0) - (de[2] ? +de[2] : 0)) : 0;
  }, It = (J) => {
    K.current && typeof J < "u" && K.current.setSelectionRange(J, J);
  }, Yn = m.useRef(xc);
  Yn.current = () => {
    if (me) {
      if (!sc(ee, fe)) return;
      let Xe;
      const qe = ee;
      if (typeof qe == "bigint") {
        const Ge = qe + xt;
        Se !== void 0 && Ge > Se && Y?.(), Xe = Se !== void 0 && Ge > Se ? Se : Ge;
      } else if (typeof qe == "string" && qe !== "") {
        const Ge = Kr(qe);
        if (Ge === null) return;
        const Mt = Ge + xt;
        Se !== void 0 && Mt > Se && Y?.(), Xe = Se !== void 0 && Mt > Se ? Se : Mt;
      } else Xe = ha($e, _e, Se);
      const Te = Xe.toString();
      U(Xe), l?.({
        floatValue: pn(Xe),
        formattedValue: Te,
        value: Te
      }, { source: "increment" }), setTimeout(() => It(K.current?.value.length), 0);
      return;
    }
    if (!rc(ee)) return;
    let J;
    const de = tn(ee), ft = tn(ke), qt = Math.max(de, ft), Le = 10 ** qt;
    if (!Ic(ee) && (typeof ee != "number" || Number.isNaN(ee))) J = so(st, De, xe);
    else if (xe !== void 0) {
      const Xe = (Math.round(Number(ee) * Le) + Math.round(ke * Le)) / Le;
      Xe > xe && Y?.(), J = Xe <= xe ? Xe : xe;
    } else J = (Math.round(Number(ee) * Le) + Math.round(ke * Le)) / Le;
    const He = J.toFixed(qt);
    U(parseFloat(He)), l?.({
      floatValue: parseFloat(He),
      formattedValue: He,
      value: He
    }, { source: "increment" }), setTimeout(() => It(K.current?.value.length), 0);
  };
  const Xn = m.useRef(xc);
  Xn.current = () => {
    if (me) {
      if (!sc(ee, fe)) return;
      let qe;
      const Te = _e !== void 0 ? _e : fe ? void 0 : BigInt(0), Ge = ee;
      if (typeof Ge == "bigint") {
        const nn = Ge - xt;
        Te !== void 0 && nn < Te && z?.(), qe = Te !== void 0 && nn < Te ? Te : nn;
      } else if (typeof Ge == "string" && Ge !== "") {
        const nn = Kr(Ge);
        if (nn === null) return;
        const Wo = nn - xt;
        Te !== void 0 && Wo < Te && z?.(), qe = Te !== void 0 && Wo < Te ? Te : Wo;
      } else qe = ha($e, Te, Se);
      const Mt = qe.toString();
      U(qe), l?.({
        floatValue: pn(qe),
        formattedValue: Mt,
        value: Mt
      }, { source: "decrement" }), setTimeout(() => It(K.current?.value.length), 0);
      return;
    }
    if (!rc(ee)) return;
    let J;
    const de = De !== void 0 ? De : fe ? Number.MIN_SAFE_INTEGER : 0, ft = tn(ee), qt = tn(ke), Le = Math.max(ft, qt), He = 10 ** Le;
    if (!Ic(ee) && typeof ee != "number" || Number.isNaN(ee)) J = so(st, de, xe);
    else {
      const qe = (Math.round(Number(ee) * He) - Math.round(ke * He)) / He;
      de !== void 0 && qe < de && z?.(), J = de !== void 0 && qe < de ? de : qe;
    }
    const Xe = J.toFixed(Le);
    U(parseFloat(Xe)), l?.({
      floatValue: parseFloat(Xe),
      formattedValue: Xe,
      value: Xe
    }, { source: "decrement" }), setTimeout(() => It(K.current?.value.length), 0);
  };
  const at = (J) => {
    const de = J.clipboardData.getData("text"), ft = ue.decimalSeparator || ".", qt = ue.thousandSeparator === !0 ? "," : ue.thousandSeparator === !1 ? void 0 : ue.thousandSeparator, Le = e0(de, {
      decimalSeparator: ft,
      thousandSeparator: qt,
      allowedDecimalSeparators: B || [".", ","],
      thousandsGroupStyle: ue.thousandsGroupStyle
    });
    if (Le !== de) {
      J.preventDefault();
      const He = K.current;
      if (He) {
        const Xe = He.selectionStart ?? 0, qe = He.selectionEnd ?? 0, Te = He.value, Ge = Te.substring(0, Xe) + Le + Te.substring(qe);
        Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set?.call(He, Ge), He.dispatchEvent(new Event("change", { bubbles: !0 }));
        const Mt = Xe + Le.length;
        setTimeout(() => It(Zx(Ge, Mt, He.value, ft)), 0);
      }
    }
    ue.onPaste?.(J);
  }, Ht = (J) => {
    T?.(J), !(D || !I) && (J.key === "ArrowUp" && (J.preventDefault(), Yn.current?.()), J.key === "ArrowDown" && (J.preventDefault(), Xn.current?.()));
  }, xo = (J) => {
    if (A?.(J), J.key === "Backspace") {
      const de = K.current;
      de && de.selectionStart === 0 && de.selectionStart === de.selectionEnd && (J.preventDefault(), window.setTimeout(() => It(0), 0));
    }
  }, Uo = (J) => {
    G && window.setTimeout(() => K.current?.select(), 0), Q?.(J);
  }, jo = (J) => {
    let de = ee;
    me ? (x === "blur" && typeof de == "bigint" && (de = ha(de, _e, Se)), $ && typeof de == "string" && (de = i0(de, {
      min: _e,
      max: Se,
      clampBehavior: x
    }))) : typeof de == "number" ? x === "blur" && (de = so(de, De, xe)) : typeof de == "string" && (de = a0(de, {
      min: De,
      max: xe,
      trim: !!$ && tn(de) < 15,
      clamp: x === "blur"
    })), ee !== de && U(de), N?.(J);
  };
  Cf(L, {
    increment: Yn.current,
    decrement: Xn.current
  });
  const Sn = (J) => {
    J ? Yn.current?.() : Xn.current?.(), Pe.current += 1;
  }, q = (J) => {
    if (Sn(J), H) {
      const de = typeof V == "number" ? V : V(Pe.current);
      ne.current = window.setTimeout(() => q(J), de);
    }
  }, be = (J, de) => {
    J.preventDefault(), K.current?.focus(), Sn(de), H && (ne.current = window.setTimeout(() => q(de), R));
  }, Fe = () => {
    ne.current && window.clearTimeout(ne.current), ne.current = null, Pe.current = 0;
  }, kn = /* @__PURE__ */ a.jsxs("div", {
    ...te("controls"),
    children: [/* @__PURE__ */ a.jsx(bn, {
      ...te("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: M || typeof ee == "number" && xe !== void 0 && ee >= xe || typeof ee == "bigint" && Se !== void 0 && ee >= Se,
      mod: { direction: "up" },
      onMouseDown: (J) => J.preventDefault(),
      onPointerDown: (J) => {
        be(J, !0);
      },
      onPointerUp: Fe,
      onPointerLeave: Fe,
      children: /* @__PURE__ */ a.jsx(mu, { direction: "up" })
    }), /* @__PURE__ */ a.jsx(bn, {
      ...te("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: M || typeof ee == "number" && De !== void 0 && ee <= De || typeof ee == "bigint" && _e !== void 0 && ee <= _e,
      mod: { direction: "down" },
      onMouseDown: (J) => J.preventDefault(),
      onPointerDown: (J) => {
        be(J, !1);
      },
      onPointerUp: Fe,
      onPointerLeave: Fe,
      children: /* @__PURE__ */ a.jsx(mu, { direction: "down" })
    })]
  });
  return /* @__PURE__ */ a.jsx(Bt, {
    component: Jx,
    allowNegative: O,
    className: Vn(Rc.root, n),
    size: F,
    ...ue,
    inputMode: me ? "numeric" : "decimal",
    readOnly: D,
    disabled: M,
    value: typeof ee == "bigint" ? ee.toString() : ee,
    getInputRef: rt(re, K),
    onValueChange: Rt,
    rightSection: g || D || !(me ? sc(ee, fe) : rc(ee)) ? b : b || kn,
    classNames: W,
    styles: le,
    unstyled: s,
    __staticSelector: "NumberInput",
    decimalScale: me ? 0 : j ? k : 0,
    onPaste: at,
    onFocus: Uo,
    onKeyDown: Ht,
    onKeyDownCapture: xo,
    rightSectionPointerEvents: P ?? (M ? "none" : void 0),
    rightSectionWidth: _ ?? `var(--ni-right-section-width-${F || "sm"})`,
    allowLeadingZeros: E,
    allowedDecimalSeparators: B,
    onBlur: jo,
    attributes: ae,
    isAllowed: (J) => {
      if (!(!w || w(J))) return !1;
      if (x !== "strict") return !0;
      if (!me) return s0(J.floatValue, De, xe);
      if (J.value === "" || J.value === "-") return !0;
      const de = Kr(J.value);
      return de === null ? !0 : (_e === void 0 || de >= _e) && (Se === void 0 || de <= Se);
    }
  });
});
gr.classes = {
  ...Bt.classes,
  ...Rc
};
gr.varsResolver = Dh;
gr.displayName = "@mantine/core/NumberInput";
const Ul = m.createContext(null), Wl = go(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: i, name: c, readOnly: l, disabled: d, ...f } = ce("RadioGroup", null, e), p = Jt(c), [h, v] = vt({
    value: t,
    defaultValue: n,
    finalValue: "",
    onChange: o
  }), g = (b) => !l && v(typeof b == "string" ? b : b.currentTarget.value);
  return /* @__PURE__ */ a.jsx(Ul, {
    value: {
      value: h,
      onChange: g,
      size: r,
      name: p,
      disabled: d
    },
    children: /* @__PURE__ */ a.jsx(Gt.Wrapper, {
      size: r,
      ...s,
      ...f,
      labelElement: "div",
      __staticSelector: "RadioGroup",
      children: /* @__PURE__ */ a.jsx(Xp, {
        role: "radiogroup",
        children: i
      })
    })
  });
}));
Wl.classes = Gt.Wrapper.classes;
Wl.displayName = "@mantine/core/RadioGroup";
var Lh = { card: "m_9dc8ae12" };
const zh = m.createContext(null), c0 = { withBorder: !0 }, Oh = Ve((e, { radius: t }) => ({ card: { "--card-radius": Tt(t) } })), Ti = ve((e) => {
  const t = ce("RadioCard", c0, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, checked: l, mod: d, withBorder: f, value: p, onClick: h, name: v, onKeyDown: g, attributes: b, ...w } = t, x = Oe({
    name: "RadioCard",
    classes: Lh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: b,
    vars: c,
    varsResolver: Oh,
    rootSelector: "card"
  }), { dir: N } = Qa(), j = m.use(Ul), k = typeof l == "boolean" ? l : j?.value === p || !1, T = v || j?.name, A = (L) => {
    if (g?.(L), !!T && [
      "ArrowDown",
      "ArrowUp",
      "ArrowLeft",
      "ArrowRight"
    ].includes(L.nativeEvent.code)) {
      L.preventDefault();
      const C = Array.from(document.querySelectorAll(`[role="radio"][name="${T}"]`)), M = C.findIndex((D) => D === L.target), P = M + 1 >= C.length ? 0 : M + 1, O = M - 1 < 0 ? C.length - 1 : M - 1;
      L.nativeEvent.code === "ArrowDown" && (C[P].focus(), C[P].click()), L.nativeEvent.code === "ArrowUp" && (C[O].focus(), C[O].click()), L.nativeEvent.code === "ArrowLeft" && (C[N === "ltr" ? O : P].focus(), C[N === "ltr" ? O : P].click()), L.nativeEvent.code === "ArrowRight" && (C[N === "ltr" ? P : O].focus(), C[N === "ltr" ? P : O].click());
    }
  };
  return /* @__PURE__ */ a.jsx(zh, {
    value: { checked: k },
    children: /* @__PURE__ */ a.jsx(bn, {
      mod: [{
        "with-border": f,
        checked: k
      }, d],
      ...x("card"),
      ...w,
      role: "radio",
      "aria-checked": k,
      name: T,
      onClick: (L) => {
        h?.(L), j?.onChange(p || "");
      },
      onKeyDown: A
    })
  });
});
Ti.displayName = "@mantine/core/RadioCard";
Ti.classes = Lh;
Ti.varsResolver = Oh;
var $h = {
  indicator: "m_717d7ff6",
  icon: "m_3e4da632",
  "indicator--outline": "m_2980836c"
};
const l0 = { icon: Nf }, Fh = Ve((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: i }) => {
  const c = ci({
    color: n || e.primaryColor,
    theme: e
  }), l = c.isThemeColor && c.shade === void 0 ? `var(--mantine-color-${c.color}-outline)` : c.color;
  return { indicator: {
    "--radio-size": Ye(o, "radio-size"),
    "--radio-radius": t === void 0 ? void 0 : Tt(t),
    "--radio-color": s === "outline" ? l : pt(n, e),
    "--radio-icon-size": typeof o == "number" ? `calc(${Ye(o, "radio-size")} * 0.4)` : Ye(o, "radio-icon-size"),
    "--radio-icon-color": r ? pt(r, e) : ks(i, e) ? Ir({
      color: n,
      theme: e,
      autoContrast: i
    }) : void 0
  } };
}), Ri = ve((e) => {
  const t = ce("RadioIndicator", l0, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, icon: l, radius: d, color: f, iconColor: p, autoContrast: h, checked: v, mod: g, variant: b, disabled: w, attributes: x, ...N } = t, j = Oe({
    name: "RadioIndicator",
    classes: $h,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: x,
    vars: c,
    varsResolver: Fh,
    rootSelector: "indicator"
  }), k = m.use(zh), T = typeof v == "boolean" ? v : k?.checked || !1;
  return /* @__PURE__ */ a.jsx(se, {
    ...j("indicator", { variant: b }),
    variant: b,
    mod: [{
      checked: T,
      disabled: w
    }, g],
    ...N,
    children: /* @__PURE__ */ a.jsx(l, { ...j("icon") })
  });
});
Ri.displayName = "@mantine/core/RadioIndicator";
Ri.classes = $h;
Ri.varsResolver = Fh;
var _h = {
  root: "m_f3f1af94",
  inner: "m_89c4f5e4",
  icon: "m_f3ed6b2b",
  radio: "m_8a3dbb89",
  "radio--outline": "m_1bfe9d39"
};
const d0 = {
  labelPosition: "right",
  withErrorStyles: !0
}, Bh = Ve((e, { size: t, radius: n, color: o, iconColor: r, variant: s, autoContrast: i }) => {
  const c = ci({
    color: o || e.primaryColor,
    theme: e
  }), l = c.isThemeColor && c.shade === void 0 ? `var(--mantine-color-${c.color}-outline)` : c.color;
  return { root: {
    "--radio-size": Ye(t, "radio-size"),
    "--radio-radius": n === void 0 ? void 0 : Tt(n),
    "--radio-color": s === "outline" ? l : pt(o, e),
    "--radio-icon-color": r ? pt(r, e) : ks(i, e) ? Ir({
      color: o,
      theme: e,
      autoContrast: i
    }) : void 0,
    "--radio-icon-size": Ye(t, "radio-icon-size")
  } };
}), po = ve((e) => {
  const t = ce("Radio", d0, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, id: l, size: d, label: f, labelPosition: p, description: h, error: v, radius: g, color: b, variant: w, disabled: x, wrapperProps: N, icon: j = Nf, rootRef: k, iconColor: T, onChange: A, mod: L, attributes: C, withErrorStyles: M, checked: P, ...O } = t, D = Oe({
    name: "Radio",
    classes: _h,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: C,
    vars: c,
    varsResolver: Bh
  }), F = m.use(Ul), _ = F?.size ?? d, V = t.size ? d : _, { styleProps: R, rest: E } = Zf(O), I = Jt(l), $ = [
    h ? `${I}-description` : void 0,
    v && typeof v != "boolean" ? `${I}-error` : void 0,
    E["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, B = F ? F.value === E.value : void 0, G = {
    checked: B ?? P,
    name: E.name ?? F?.name,
    onChange: (z) => {
      F?.onChange(z), A?.(z);
    },
    disabled: F?.disabled ?? x
  };
  return /* @__PURE__ */ a.jsx(Fl, {
    ...D("root"),
    __staticSelector: "Radio",
    __stylesApiProps: t,
    id: I,
    size: V,
    labelPosition: p,
    label: f,
    description: h,
    error: v,
    disabled: G.disabled,
    classNames: n,
    styles: s,
    unstyled: i,
    "data-checked": (B ?? P) || void 0,
    variant: w,
    ref: k,
    mod: L,
    attributes: C,
    ...R,
    ...N,
    children: /* @__PURE__ */ a.jsxs(se, {
      ...D("inner"),
      mod: { "label-position": p },
      children: [/* @__PURE__ */ a.jsx(se, {
        ...D("radio", {
          focusable: !0,
          variant: w
        }),
        ...E,
        ...G,
        component: "input",
        mod: {
          error: !!v,
          "with-error-styles": M
        },
        id: I,
        type: "radio",
        "aria-describedby": $
      }), /* @__PURE__ */ a.jsx(j, {
        ...D("icon"),
        "aria-hidden": !0
      })]
    })
  });
});
po.classes = _h;
po.varsResolver = Bh;
po.displayName = "@mantine/core/Radio";
po.Group = Wl;
po.Card = Ti;
po.Indicator = Ri;
function u0({ offset: e, position: t, defaultOpened: n }) {
  const [o, r] = m.useState(n), s = m.useRef(null), { x: i, y: c, elements: l, refs: d, update: f, placement: p } = Ef({
    placement: t,
    middleware: [Pf({
      crossAxis: !0,
      padding: 5,
      rootBoundary: "document"
    })]
  }), h = p.includes("right") ? e : t.includes("left") ? e * -1 : 0, v = p.includes("bottom") ? e : t.includes("top") ? e * -1 : 0, g = m.useCallback(({ clientX: b, clientY: w }) => {
    !Number.isFinite(b) || !Number.isFinite(w) || d.setPositionReference({ getBoundingClientRect() {
      return {
        width: 0,
        height: 0,
        x: b,
        y: w,
        left: b + h,
        top: w + v,
        right: b,
        bottom: w
      };
    } });
  }, [l.reference]);
  return m.useEffect(() => {
    if (d.floating.current) {
      const b = s.current;
      b.addEventListener("mousemove", g);
      const w = gv(d.floating.current);
      return w.forEach((x) => {
        x.addEventListener("scroll", f);
      }), () => {
        b.removeEventListener("mousemove", g), w.forEach((x) => {
          x.removeEventListener("scroll", f);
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
    x: i,
    y: c,
    opened: o,
    setOpened: r,
    boundaryRef: s,
    floating: d.setFloating
  };
}
var Ii = {
  tooltip: "m_1b3c8819",
  arrow: "m_f898399f"
};
const f0 = {
  refProp: "ref",
  withinPortal: !0,
  offset: 10,
  position: "right",
  zIndex: Oo("popover")
}, Vh = Ve((e, { radius: t, color: n }) => ({ tooltip: {
  "--tooltip-radius": t === void 0 ? void 0 : Tt(t),
  "--tooltip-bg": n ? pt(n, e) : void 0,
  "--tooltip-color": n ? "var(--mantine-color-white)" : void 0
} })), Mi = ve((e) => {
  const t = ce("TooltipFloating", f0, e), { children: n, refProp: o, withinPortal: r, style: s, className: i, classNames: c, styles: l, unstyled: d, radius: f, color: p, label: h, offset: v, position: g, multiline: b, zIndex: w, disabled: x, defaultOpened: N, variant: j, vars: k, portalProps: T, attributes: A, ref: L, ...C } = t, M = Fo(), P = Oe({
    name: "TooltipFloating",
    props: t,
    classes: Ii,
    className: i,
    style: s,
    classNames: c,
    styles: l,
    unstyled: d,
    attributes: A,
    rootSelector: "tooltip",
    vars: k,
    varsResolver: Vh
  }), { handleMouseMove: O, x: D, y: F, opened: _, boundaryRef: V, floating: R, setOpened: E } = u0({
    offset: v,
    position: g,
    defaultOpened: N
  }), I = ei(n);
  if (!I) throw new Error("[@mantine/core] Tooltip.Floating component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const $ = rt(V, il(I), L), B = I.props, G = (Y) => {
    B.onMouseEnter?.(Y), O(Y), E(!0);
  }, z = (Y) => {
    B.onMouseLeave?.(Y), E(!1);
  };
  return /* @__PURE__ */ a.jsxs(a.Fragment, { children: [/* @__PURE__ */ a.jsx(Na, {
    ...T,
    withinPortal: r,
    children: /* @__PURE__ */ a.jsx(se, {
      ...C,
      ...P("tooltip", { style: {
        ...La(s, M),
        zIndex: w,
        display: !x && _ ? "block" : "none",
        top: Number.isFinite(F) ? Math.round(F) : "",
        left: Number.isFinite(D) ? Math.round(D) : ""
      } }),
      variant: j,
      ref: R,
      mod: { multiline: b },
      children: h
    })
  }), m.cloneElement(I, {
    ...B,
    [o]: $,
    onMouseEnter: G,
    onMouseLeave: z
  })] });
});
Mi.classes = Ii;
Mi.varsResolver = Vh;
Mi.displayName = "@mantine/core/TooltipFloating";
const Hh = m.createContext({ withinGroup: !1 }), p0 = {
  openDelay: 0,
  closeDelay: 0
};
function Kl(e) {
  const { openDelay: t, closeDelay: n, children: o } = ce("TooltipGroup", p0, e);
  return /* @__PURE__ */ a.jsx(Hh, {
    value: { withinGroup: !0 },
    children: /* @__PURE__ */ a.jsx(vv, {
      delay: {
        open: t,
        close: n
      },
      children: o
    })
  });
}
Kl.displayName = "@mantine/core/TooltipGroup";
Kl.extend = (e) => e;
function h0(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function m0(e) {
  const t = h0(e.middlewares), n = [Cv(e.offset)];
  return t.shift && n.push(Pf(typeof t.shift == "boolean" ? { padding: 8 } : {
    padding: 8,
    ...t.shift
  })), t.flip && n.push(typeof t.flip == "boolean" ? Ad() : Ad(t.flip)), n.push(Nv({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), t.inline ? n.push(typeof t.inline == "boolean" ? Yi() : Yi(t.inline)) : e.inline && n.push(Yi()), n;
}
function g0(e) {
  const [t, n] = m.useState(e.defaultOpened), o = typeof e.opened == "boolean" ? e.opened : t, r = m.use(Hh).withinGroup, s = Jt(), i = m.useCallback((T) => {
    n(T), T && w(s);
  }, [s]), { x: c, y: l, context: d, refs: f, placement: p, middlewareData: { arrow: { x: h, y: v } = {} } } = Ef({
    strategy: e.strategy,
    placement: e.position,
    open: o,
    onOpenChange: i,
    middleware: m0(e),
    whileElementsMounted: Ev
  }), { delay: g, currentId: b, setCurrentId: w } = bv(d, { id: s }), { getReferenceProps: x, getFloatingProps: N } = yv([
    wv(d, {
      enabled: e.events?.hover,
      delay: r ? g : {
        open: e.openDelay,
        close: e.closeDelay
      },
      mouseOnly: !e.events?.touch,
      handleClose: e.interactive ? xv() : null
    }),
    jv(d, {
      enabled: e.events?.focus,
      visibleOnly: !0
    }),
    Sv(d, { role: "tooltip" }),
    kv(d, { enabled: typeof e.opened > "u" })
  ]), j = m.useRef(p);
  ai(() => {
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
    getFloatingProps: N,
    getReferenceProps: x,
    isGroupPhase: k,
    opened: o,
    placement: p
  };
}
const v0 = {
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
  zIndex: Oo("popover"),
  middlewares: {
    flip: !0,
    shift: !0,
    inline: !1
  }
}, qh = Ve((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
  const s = e.variantColorResolver({
    theme: e,
    color: n || e.primaryColor,
    autoContrast: r,
    variant: o || "filled"
  });
  return { tooltip: {
    "--tooltip-radius": t === void 0 ? void 0 : Tt(t),
    "--tooltip-bg": n ? s.background : void 0,
    "--tooltip-color": n ? s.color : void 0
  } };
}), Bo = ve((e) => {
  const t = ce("Tooltip", v0, e), { children: n, position: o, refProp: r, label: s, openDelay: i, closeDelay: c, onPositionChange: l, opened: d, defaultOpened: f, withinPortal: p, radius: h, color: v, classNames: g, styles: b, unstyled: w, style: x, className: N, withArrow: j, arrowSize: k, arrowOffset: T, arrowRadius: A, arrowPosition: L, offset: C, transitionProps: M, multiline: P, events: O, interactive: D, zIndex: F, disabled: _, onClick: V, onMouseEnter: R, onMouseLeave: E, inline: I, variant: $, keepMounted: B, vars: G, portalProps: z, mod: Y, floatingStrategy: Q, middlewares: ae, autoContrast: re, attributes: ue, target: fe, ref: Ne, ...te } = t, { dir: W } = Qa(), le = m.useRef(null), pe = g0({
    position: Pv(W, o),
    closeDelay: c,
    openDelay: i,
    onPositionChange: l,
    opened: d,
    defaultOpened: f,
    events: O,
    interactive: D,
    arrowRef: le,
    arrowOffset: T,
    offset: typeof C == "number" ? C + (j ? k / 2 : 0) : C,
    inline: I,
    strategy: Q,
    middlewares: ae
  });
  m.useEffect(() => {
    const xe = fe instanceof HTMLElement ? fe : typeof fe == "string" ? document.querySelector(fe) : fe?.current || null;
    xe && pe.reference(xe);
  }, [fe, pe]);
  const me = Oe({
    name: "Tooltip",
    props: t,
    classes: Ii,
    className: N,
    style: x,
    classNames: g,
    styles: b,
    unstyled: w,
    attributes: ue,
    rootSelector: "tooltip",
    vars: G,
    varsResolver: qh
  }), ee = ei(n);
  if (!fe && !ee) throw new Error("[@mantine/core] Tooltip component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const U = me("tooltip"), H = D && !_ && !!pe.opened, K = L === "merge" && j ? Tv({
    position: pe.placement,
    dir: W
  }) : void 0;
  if (fe) {
    const xe = Gd(M, {
      duration: 100,
      transition: "fade"
    });
    return /* @__PURE__ */ a.jsx(a.Fragment, { children: /* @__PURE__ */ a.jsx(Na, {
      ...z,
      withinPortal: p,
      children: /* @__PURE__ */ a.jsx(Ia, {
        ...xe,
        keepMounted: B,
        mounted: !_ && !!pe.opened,
        duration: pe.isGroupPhase ? 10 : xe.duration,
        children: (ke) => /* @__PURE__ */ a.jsxs(se, {
          ...te,
          "data-fixed": Q === "fixed" || void 0,
          variant: $,
          mod: [{
            multiline: P,
            interactive: H
          }, Y],
          ...U,
          ...pe.getFloatingProps({
            ref: pe.floating,
            className: U.className,
            style: {
              ...U.style,
              ...ke,
              ...K,
              zIndex: F,
              top: pe.y ?? 0,
              left: pe.x ?? 0
            }
          }),
          children: [s, /* @__PURE__ */ a.jsx(Dd, {
            ref: le,
            arrowX: pe.arrowX,
            arrowY: pe.arrowY,
            visible: j,
            position: pe.placement,
            arrowSize: k,
            arrowOffset: T,
            arrowRadius: A,
            arrowPosition: L,
            ...me("arrow")
          })]
        })
      })
    }) });
  }
  const ne = ee.props, Pe = rt(pe.reference, il(ee), Ne), De = Gd(M, {
    duration: 100,
    transition: "fade"
  });
  return /* @__PURE__ */ a.jsxs(a.Fragment, { children: [/* @__PURE__ */ a.jsx(Na, {
    ...z,
    withinPortal: p,
    children: /* @__PURE__ */ a.jsx(Ia, {
      ...De,
      keepMounted: B,
      mounted: !_ && !!pe.opened,
      duration: pe.isGroupPhase ? 10 : De.duration,
      children: (xe) => /* @__PURE__ */ a.jsxs(se, {
        ...te,
        "data-fixed": Q === "fixed" || void 0,
        variant: $,
        mod: [{
          multiline: P,
          interactive: H
        }, Y],
        ...pe.getFloatingProps({
          ref: pe.floating,
          className: me("tooltip").className,
          style: {
            ...me("tooltip").style,
            ...xe,
            ...K,
            zIndex: F,
            top: pe.y ?? 0,
            left: pe.x ?? 0
          }
        }),
        children: [s, /* @__PURE__ */ a.jsx(Dd, {
          ref: le,
          arrowX: pe.arrowX,
          arrowY: pe.arrowY,
          visible: j,
          position: pe.placement,
          arrowSize: k,
          arrowOffset: T,
          arrowRadius: A,
          arrowPosition: L,
          ...me("arrow")
        })]
      })
    })
  }), m.cloneElement(ee, pe.getReferenceProps({
    onClick: V,
    onMouseEnter: R,
    onMouseLeave: E,
    onMouseMove: t.onMouseMove,
    onPointerDown: t.onPointerDown,
    onPointerEnter: t.onPointerEnter,
    ...ne,
    className: Vn(N, ne.className),
    [r]: Pe
  }))] });
});
Bo.classes = Ii;
Bo.varsResolver = qh;
Bo.displayName = "@mantine/core/Tooltip";
Bo.Floating = Mi;
Bo.Group = Kl;
var Uh = {
  root: "m_cf365364",
  indicator: "m_9e182ccd",
  label: "m_1738fcb2",
  input: "m_1714d588",
  control: "m_69686b9b",
  innerLabel: "m_78882f40"
};
const b0 = { withItemsBorders: !0 }, Wh = Ve((e, { radius: t, color: n, transitionDuration: o, size: r, transitionTimingFunction: s }) => ({ root: {
  "--sc-radius": t === void 0 ? void 0 : Tt(t),
  "--sc-color": n ? pt(n, e) : void 0,
  "--sc-shadow": n ? void 0 : "var(--mantine-shadow-xs)",
  "--sc-transition-duration": o === void 0 ? void 0 : `${o}ms`,
  "--sc-transition-timing-function": s,
  "--sc-padding": Ye(r, "sc-padding"),
  "--sc-font-size": Ma(r)
} })), Do = go((e) => {
  const t = ce("SegmentedControl", b0, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, data: l, value: d, defaultValue: f, onChange: p, size: h, name: v, disabled: g, readOnly: b, fullWidth: w, orientation: x, radius: N, color: j, transitionDuration: k, transitionTimingFunction: T, variant: A, autoContrast: L, withItemsBorders: C, mod: M, attributes: P, ref: O, ...D } = t, F = Oe({
    name: "SegmentedControl",
    props: t,
    classes: Uh,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: P,
    vars: c,
    varsResolver: Wh
  }), _ = Fo(), V = l.map((te) => Ty(te) ? {
    label: `${te}`,
    value: te
  } : te), R = ky(), [E, I] = m.useState(Hd()), [$, B] = m.useState(null), [G, z] = m.useState({}), Y = (te, W) => {
    te === null || G[W] === te || (G[W] = te, z({ ...G }));
  }, [Q, ae] = vt({
    value: d,
    defaultValue: f,
    finalValue: Array.isArray(l) ? V.find((te) => !te.disabled)?.value ?? l[0]?.value ?? null : null,
    onChange: p
  }), re = Jt(v), ue = V.map((te) => `${te.value}`), fe = V.map((te) => /* @__PURE__ */ m.createElement(se, {
    ...F("control"),
    mod: {
      active: Q === te.value,
      orientation: x
    },
    key: `${te.value}`
  }, /* @__PURE__ */ m.createElement("input", {
    ...F("input"),
    disabled: g || te.disabled,
    type: "radio",
    name: re,
    value: `${te.value}`,
    id: `${re}-${te.value}`,
    checked: Q === te.value,
    onChange: () => !b && ae(te.value),
    "data-focus-ring": _.focusRing,
    key: `${te.value}-input`
  }), /* @__PURE__ */ m.createElement(se, {
    component: "label",
    ...F("label"),
    mod: {
      active: Q === te.value && !(g || te.disabled),
      disabled: g || te.disabled,
      "read-only": b
    },
    htmlFor: `${re}-${te.value}`,
    ref: (W) => Y(W, `${te.value}`),
    __vars: { "--sc-label-color": j !== void 0 ? Ir({
      color: j,
      theme: _,
      autoContrast: L
    }) : void 0 },
    key: `${te.value}-label`
  }, /* @__PURE__ */ a.jsx("span", {
    ...F("innerLabel"),
    children: te.label
  })))), Ne = rt(O, B);
  return Ud(() => {
    I(Hd());
  }, [l.length]), Ud(() => {
    z((te) => {
      const W = {};
      return ue.forEach((le) => {
        le in te && (W[le] = te[le]);
      }), Object.keys(W).length === Object.keys(te).length ? te : W;
    });
  }, [ue]), l.length === 0 ? null : /* @__PURE__ */ a.jsxs(se, {
    ...F("root"),
    variant: A,
    size: h,
    ref: Ne,
    mod: [{
      "full-width": w,
      orientation: x,
      initialized: R,
      "with-items-borders": C
    }, M],
    ...D,
    role: "radiogroup",
    "data-disabled": g,
    children: [typeof Q < "u" && /* @__PURE__ */ a.jsx(hi, {
      target: G[`${Q}`],
      parent: $,
      component: "span",
      transitionDuration: "var(--sc-transition-duration)",
      ...F("indicator")
    }, E), fe]
  });
});
Do.classes = Uh;
Do.varsResolver = Wh;
Do.displayName = "@mantine/core/SegmentedControl";
const y0 = {
  size: "sm",
  withCheckIcon: !0,
  allowDeselect: !0,
  checkIconPosition: "left",
  openOnFocus: !0
}, ar = go((e) => {
  const t = ce([
    "Input",
    "InputWrapper",
    "Select"
  ], y0, e), { classNames: n, styles: o, unstyled: r, vars: s, dropdownOpened: i, defaultDropdownOpened: c, onDropdownClose: l, onDropdownOpen: d, onFocus: f, onBlur: p, onClick: h, onChange: v, data: g, value: b, defaultValue: w, selectFirstOptionOnChange: x, selectFirstOptionOnDropdownOpen: N, onOptionSubmit: j, comboboxProps: k, readOnly: T, disabled: A, filter: L, limit: C, withScrollArea: M, maxDropdownHeight: P, floatingHeight: O, size: D, searchable: F, rightSection: _, checkIconPosition: V, withCheckIcon: R, withAlignedLabels: E, nothingFoundMessage: I, name: $, form: B, searchValue: G, defaultSearchValue: z, onSearchChange: Y, allowDeselect: Q, error: ae, rightSectionPointerEvents: re, id: ue, clearable: fe, clearSectionMode: Ne, clearButtonProps: te, hiddenInputProps: W, renderOption: le, onClear: pe, autoComplete: me, scrollAreaProps: ee, __defaultRightSection: U, __clearSection: H, __clearable: K, chevronColor: ne, autoSelectOnBlur: Pe, openOnFocus: De, attributes: xe, ...ke } = t, st = m.useMemo(() => Bp(g), [g]), _e = m.useRef({}), Se = m.useMemo(() => Vp(st), [st]), xt = Jt(ue), [$e, Qe, pn] = vt({
    value: b,
    defaultValue: w,
    finalValue: null,
    onChange: v
  }), Rt = $e != null ? `${$e}` in Se ? Se[`${$e}`] : _e.current[`${$e}`] : void 0, tn = wy(Rt), [It, Yn, Xn] = vt({
    value: G,
    defaultValue: z,
    finalValue: Rt ? Rt.label : "",
    onChange: Y
  }), at = zl({
    opened: i,
    defaultOpened: c,
    onDropdownOpen: () => {
      d?.(), N ? at.selectFirstOption() : at.updateSelectedOptionIndex("active", { scrollIntoView: !0 });
    },
    onDropdownClose: () => {
      l?.(), setTimeout(at.resetSelectedOption, 0);
    }
  }), Ht = (q) => {
    Yn(q), at.resetSelectedOption();
  }, { resolvedClassNames: xo, resolvedStyles: Uo } = li({
    props: t,
    styles: o,
    classNames: n
  });
  m.useEffect(() => {
    x && at.selectFirstOption();
  }, [x, It]), m.useEffect(() => {
    b === null && Ht(""), b != null && Rt && (tn?.value !== Rt.value || tn?.label !== Rt.label) && Ht(Rt.label);
  }, [b, Rt]), m.useEffect(() => {
    !pn && !Xn && Ht($e != null ? `${$e}` in Se ? Se[`${$e}`]?.label : _e.current[`${$e}`]?.label || "" : "");
  }, [Se, $e]), m.useEffect(() => {
    $e && `${$e}` in Se && (_e.current[`${$e}`] = Se[`${$e}`]);
  }, [Se, $e]);
  const jo = /* @__PURE__ */ a.jsx(Re.ClearButton, {
    ...te,
    onClear: () => {
      Qe(null, null), Ht(""), pe?.();
    }
  }), Sn = fe && $e != null && !A && !T;
  return /* @__PURE__ */ a.jsxs(a.Fragment, { children: [/* @__PURE__ */ a.jsxs(Re, {
    store: at,
    __staticSelector: "Select",
    classNames: xo,
    styles: Uo,
    unstyled: r,
    readOnly: T,
    size: D,
    attributes: xe,
    floatingHeight: O,
    keepMounted: Pe,
    onOptionSubmit: (q) => {
      j?.(q);
      const be = Q && `${Se[q].value}` == `${$e}` ? null : Se[q], Fe = be ? be.value : null;
      Fe !== $e && Qe(Fe, be), !pn && Ht(Fe != null && be?.label || ""), at.closeDropdown();
    },
    ...k,
    children: [/* @__PURE__ */ a.jsx(Re.Target, {
      targetType: F ? "input" : "button",
      autoComplete: me,
      withExpandedAttribute: !0,
      children: /* @__PURE__ */ a.jsx(Bt, {
        id: xt,
        __defaultRightSection: /* @__PURE__ */ a.jsx(Re.Chevron, {
          size: D,
          error: ae,
          unstyled: r,
          color: ne
        }),
        __clearSection: jo,
        __clearable: Sn,
        __clearSectionMode: Ne,
        rightSection: _,
        rightSectionPointerEvents: re || "none",
        ...ke,
        size: D,
        __staticSelector: "Select",
        disabled: A,
        readOnly: T || !F,
        value: It,
        onChange: (q) => {
          if (ox(q)) {
            if (!T) {
              const be = Nx(Se, q.currentTarget.value);
              be && `${be.value}` != `${$e}` && (Qe(be.value, be), !pn && Ht(be.label));
            }
            return;
          }
          Ht(q.currentTarget.value), at.openDropdown(), x && at.selectFirstOption();
        },
        onFocus: (q) => {
          De && F && at.openDropdown(), f?.(q);
        },
        onBlur: (q) => {
          Pe && at.clickSelectedOption(), at.closeDropdown();
          const be = $e != null && (`${$e}` in Se ? Se[`${$e}`] : _e.current[`${$e}`]);
          Ht(be && be.label || ""), p?.(q);
        },
        onClick: (q) => {
          F ? at.openDropdown() : at.toggleDropdown(), h?.(q);
        },
        classNames: xo,
        styles: Uo,
        unstyled: r,
        pointer: !F,
        error: ae,
        attributes: xe
      })
    }), /* @__PURE__ */ a.jsx(nx, {
      data: st,
      hidden: T || A,
      filter: L,
      search: It,
      limit: C,
      hiddenWhenEmpty: !I,
      withScrollArea: M,
      maxDropdownHeight: P,
      filterOptions: !!F && Rt?.label !== It,
      value: $e,
      checkIconPosition: V,
      withCheckIcon: R,
      withAlignedLabels: E,
      nothingFoundMessage: I,
      unstyled: r,
      labelId: ke.label ? `${xt}-label` : void 0,
      "aria-label": ke.label ? void 0 : ke["aria-label"],
      renderOption: le,
      scrollAreaProps: ee
    })]
  }), /* @__PURE__ */ a.jsx(Re.HiddenInput, {
    value: $e,
    name: $,
    form: B,
    disabled: A,
    ...W
  })] });
});
ar.classes = {
  ...Bt.classes,
  ...Re.classes
};
ar.displayName = "@mantine/core/Select";
function Kh(e) {
  if (e !== void 0)
    return typeof e == "number" ? Je(e) : e;
}
function w0({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const i = Fo(), c = t === void 0 ? e : t, l = o !== void 0, d = bl({
    "--sg-spacing-x": zt(rr(e)),
    "--sg-spacing-y": zt(rr(c)),
    "--sg-auto-rows": r,
    ...l ? { "--sg-min-col-width": Kh(o) } : { "--sg-cols": rr(n)?.toString() }
  }), f = la(i.breakpoints).reduce((h, v) => (h[v] || (h[v] = {}), typeof e == "object" && e[v] !== void 0 && (h[v]["--sg-spacing-x"] = zt(e[v])), typeof c == "object" && c[v] !== void 0 && (h[v]["--sg-spacing-y"] = zt(c[v])), !l && typeof n == "object" && n[v] !== void 0 && (h[v]["--sg-cols"] = n[v]), h), {}), p = uy(la(f), i.breakpoints).filter((h) => la(f[h.value]).length > 0).map((h) => ({
    query: `(min-width: ${i.breakpoints[h.value]})`,
    styles: f[h.value]
  }));
  return /* @__PURE__ */ a.jsx(vl, {
    styles: d,
    media: p,
    selector: s
  });
}
function ic(e) {
  return typeof e == "object" && e !== null ? la(e) : [];
}
function x0(e) {
  return e.sort((t, n) => Ra(t) - Ra(n));
}
function j0({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o }) {
  return x0(Array.from(/* @__PURE__ */ new Set([
    ...ic(e),
    ...ic(t),
    ...o !== void 0 ? [] : ic(n)
  ])));
}
function S0({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const i = t === void 0 ? e : t, c = o !== void 0, l = bl({
    "--sg-spacing-x": zt(rr(e)),
    "--sg-spacing-y": zt(rr(i)),
    "--sg-auto-rows": r,
    ...c ? { "--sg-min-col-width": Kh(o) } : { "--sg-cols": rr(n)?.toString() }
  }), d = j0({
    spacing: e,
    verticalSpacing: t,
    cols: n,
    minColWidth: o
  }), f = d.reduce((h, v) => (h[v] || (h[v] = {}), typeof e == "object" && e[v] !== void 0 && (h[v]["--sg-spacing-x"] = zt(e[v])), typeof i == "object" && i[v] !== void 0 && (h[v]["--sg-spacing-y"] = zt(i[v])), !c && typeof n == "object" && n[v] !== void 0 && (h[v]["--sg-cols"] = n[v]), h), {}), p = d.map((h) => ({
    query: `simple-grid (min-width: ${h})`,
    styles: f[h]
  }));
  return /* @__PURE__ */ a.jsx(vl, {
    styles: l,
    container: p,
    selector: s
  });
}
var Gh = {
  container: "m_925c2d2c",
  root: "m_2415a157"
};
const k0 = {
  cols: 1,
  spacing: "md",
  type: "media"
}, Dn = ve((e) => {
  const t = ce("SimpleGrid", k0, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, cols: l, verticalSpacing: d, spacing: f, type: p, minColWidth: h, autoFlow: v, autoRows: g, attributes: b, ...w } = t, x = Oe({
    name: "SimpleGrid",
    classes: Gh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: b,
    vars: c
  }), N = Jf(), j = h !== void 0 ? v || "auto-fill" : void 0;
  return p === "container" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [/* @__PURE__ */ a.jsx(S0, {
    ...t,
    selector: `.${N}`
  }), /* @__PURE__ */ a.jsx("div", {
    ...x("container"),
    children: /* @__PURE__ */ a.jsx(se, {
      ...x("root", { className: N }),
      ...w,
      "data-auto-cols": j
    })
  })] }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [/* @__PURE__ */ a.jsx(w0, {
    ...t,
    selector: `.${N}`
  }), /* @__PURE__ */ a.jsx(se, {
    ...x("root", { className: N }),
    ...w,
    "data-auto-cols": j
  })] });
});
Dn.classes = Gh;
Dn.displayName = "@mantine/core/SimpleGrid";
const [C0, N0] = Wn("Table component was not found in the tree");
var Rs = {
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
function E0(e, t) {
  if (!t) return;
  const n = {};
  return t.columnBorder && e.withColumnBorders && (n["data-with-column-border"] = !0), t.rowBorder && e.withRowBorders && (n["data-with-row-border"] = !0), t.striped && e.striped && (n["data-striped"] = e.striped), t.highlightOnHover && e.highlightOnHover && (n["data-hover"] = !0), t.captionSide && e.captionSide && (n["data-side"] = e.captionSide), t.stickyHeader && e.stickyHeader && (n["data-sticky"] = !0), n;
}
function Vo(e, t) {
  const n = `Table${e.charAt(0).toUpperCase()}${e.slice(1)}`, o = ve((r) => {
    const s = ce(n, {}, r), { classNames: i, className: c, style: l, styles: d, ...f } = s, p = N0();
    return /* @__PURE__ */ a.jsx(se, {
      component: e,
      ...E0(p, t),
      ...p.getStyles(e, {
        className: c,
        classNames: i,
        style: l,
        styles: d,
        props: s
      }),
      ...f
    });
  });
  return o.displayName = `@mantine/core/${n}`, o.classes = Rs, o;
}
const Mc = Vo("th", { columnBorder: !0 }), Yh = Vo("td", { columnBorder: !0 }), ma = Vo("tr", {
  rowBorder: !0,
  striped: !0,
  highlightOnHover: !0
}), Xh = Vo("thead", { stickyHeader: !0 }), Jh = Vo("tbody"), Zh = Vo("tfoot"), Qh = Vo("caption", { captionSide: !0 }), P0 = { type: "scrollarea" }, em = Ve((e, { minWidth: t, maxHeight: n, type: o }) => ({ scrollContainer: {
  "--table-min-width": Je(t),
  "--table-max-height": Je(n),
  "--table-overflow": o === "native" ? "auto" : void 0
} })), Ai = ve((e) => {
  const t = ce("TableScrollContainer", P0, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, children: l, minWidth: d, maxHeight: f, type: p, scrollAreaProps: h, attributes: v, ...g } = t, b = Oe({
    name: "TableScrollContainer",
    classes: Rs,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: v,
    vars: c,
    varsResolver: em,
    rootSelector: "scrollContainer"
  });
  return /* @__PURE__ */ a.jsx(se, {
    component: p === "scrollarea" ? xn : "div",
    ...p === "scrollarea" ? f ? {
      offsetScrollbars: "xy",
      ...h
    } : {
      offsetScrollbars: "x",
      ...h
    } : {},
    ...b("scrollContainer"),
    ...g,
    children: /* @__PURE__ */ a.jsx("div", {
      ...b("scrollContainerInner"),
      children: l
    })
  });
});
Ai.classes = Rs;
Ai.varsResolver = em;
Ai.displayName = "@mantine/core/TableScrollContainer";
function Gl({ data: e }) {
  return /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    e.caption && /* @__PURE__ */ a.jsx(Qh, { children: e.caption }),
    e.head && /* @__PURE__ */ a.jsx(Xh, { children: /* @__PURE__ */ a.jsx(ma, { children: e.head.map((t, n) => /* @__PURE__ */ a.jsx(Mc, { children: t }, n)) }) }),
    e.body && /* @__PURE__ */ a.jsx(Jh, { children: e.body.map((t, n) => /* @__PURE__ */ a.jsx(ma, { children: t.map((o, r) => /* @__PURE__ */ a.jsx(Yh, { children: o }, r)) }, n)) }),
    e.foot && /* @__PURE__ */ a.jsx(Zh, { children: /* @__PURE__ */ a.jsx(ma, { children: e.foot.map((t, n) => /* @__PURE__ */ a.jsx(Mc, { children: t }, n)) }) })
  ] });
}
Gl.displayName = "@mantine/core/TableDataRenderer";
const T0 = {
  withRowBorders: !0,
  verticalSpacing: 7
}, tm = Ve((e, { layout: t, captionSide: n, horizontalSpacing: o, verticalSpacing: r, borderColor: s, stripedColor: i, highlightOnHoverColor: c, striped: l, highlightOnHover: d, stickyHeaderOffset: f, stickyHeader: p }) => ({ table: {
  "--table-layout": t,
  "--table-caption-side": n,
  "--table-horizontal-spacing": zt(o),
  "--table-vertical-spacing": zt(r),
  "--table-border-color": s ? pt(s, e) : void 0,
  "--table-striped-color": l && i ? pt(i, e) : void 0,
  "--table-highlight-on-hover-color": d && c ? pt(c, e) : void 0,
  "--table-sticky-header-offset": p ? Je(f) : void 0
} })), gt = ve((e) => {
  const t = ce("Table", T0, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, horizontalSpacing: l, verticalSpacing: d, captionSide: f, stripedColor: p, highlightOnHoverColor: h, striped: v, highlightOnHover: g, withColumnBorders: b, withRowBorders: w, withTableBorder: x, borderColor: N, layout: j, data: k, children: T, stickyHeader: A, stickyHeaderOffset: L, mod: C, tabularNums: M, attributes: P, ...O } = t, D = Oe({
    name: "Table",
    props: t,
    className: o,
    style: r,
    classes: Rs,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: P,
    rootSelector: "table",
    vars: c,
    varsResolver: tm,
    stable: !0
  }), F = v === !0 ? "odd" : v || void 0, _ = f || "bottom", V = m.useMemo(() => ({
    getStyles: D,
    stickyHeader: A,
    striped: F,
    highlightOnHover: g,
    withColumnBorders: b,
    withRowBorders: w,
    captionSide: _
  }), [
    D,
    A,
    F,
    g,
    b,
    w,
    _
  ]);
  return /* @__PURE__ */ a.jsx(C0, {
    value: V,
    children: /* @__PURE__ */ a.jsx(se, {
      component: "table",
      mod: [{
        withTableBorder: x,
        tabularNums: M
      }, C],
      ...D("table"),
      ...O,
      children: T || !!k && /* @__PURE__ */ a.jsx(Gl, { data: k })
    })
  });
});
gt.classes = Rs;
gt.varsResolver = tm;
gt.displayName = "@mantine/core/Table";
gt.Td = Yh;
gt.Th = Mc;
gt.Tr = ma;
gt.Thead = Xh;
gt.Tbody = Jh;
gt.Tfoot = Zh;
gt.Caption = Qh;
gt.ScrollContainer = Ai;
gt.DataRenderer = Gl;
const [R0, Yl] = Wn("Tabs component was not found in the tree");
var Is = {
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
const Xl = ve((e) => {
  const t = ce("TabsList", null, e), { children: n, className: o, grow: r, justify: s, classNames: i, styles: c, style: l, mod: d, ...f } = t, p = Yl();
  return /* @__PURE__ */ a.jsx(se, {
    ...p.getStyles("list", {
      className: o,
      style: l,
      classNames: i,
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
Xl.classes = Is;
Xl.displayName = "@mantine/core/TabsList";
const Jl = ve((e) => {
  const t = ce("TabsPanel", null, e), { children: n, className: o, value: r, classNames: s, styles: i, style: c, mod: l, keepMounted: d, ...f } = t, p = Yf(), h = Yl();
  m.useEffect(() => (h.setMountedPanel(r, !0), () => {
    h.setMountedPanel(r, !1);
  }), [r]);
  const v = h.value === r, g = h.keepMounted || d, b = h.keepMountedMode !== "display-none", w = g && b && p !== "test" ? /* @__PURE__ */ a.jsx(m.Activity, {
    mode: v ? "visible" : "hidden",
    children: n
  }) : g || v ? n : null;
  return /* @__PURE__ */ a.jsx(se, {
    ...h.getStyles("panel", {
      className: o,
      classNames: s,
      styles: i,
      style: [c, v ? void 0 : { display: "none" }],
      props: t
    }),
    mod: [{ orientation: h.orientation }, l],
    role: "tabpanel",
    id: h.getPanelId(r),
    "aria-labelledby": h.getTabId(r),
    ...f,
    children: w
  });
});
Jl.classes = Is;
Jl.displayName = "@mantine/core/TabsPanel";
const Zl = ve((e) => {
  const t = ce("TabsTab", null, e), { className: n, children: o, rightSection: r, leftSection: s, value: i, onClick: c, onKeyDown: l, disabled: d, color: f, style: p, classNames: h, styles: v, vars: g, mod: b, tabIndex: w, ...x } = t, N = Fo(), { dir: j } = Qa(), k = Yl(), T = i === k.value, A = (C) => {
    k.onChange(k.allowTabDeactivation && i === k.value ? null : i), c?.(C);
  }, L = {
    classNames: h,
    styles: v,
    props: t
  };
  return /* @__PURE__ */ a.jsxs(bn, {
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
      active: T,
      disabled: d,
      orientation: k.orientation,
      inverted: k.inverted,
      placement: k.orientation === "vertical" && k.placement
    }, b],
    role: "tab",
    id: k.getTabId(i),
    "aria-selected": T,
    tabIndex: w !== void 0 ? w : T || k.value === null ? 0 : -1,
    "aria-controls": k.mountedPanels.current.has(i) ? k.getPanelId(i) : void 0,
    onClick: A,
    __vars: { "--tabs-color": f ? pt(f, N) : void 0 },
    onKeyDown: xf({
      siblingSelector: '[role="tab"]',
      parentSelector: '[role="tablist"]',
      activateOnFocus: k.activateTabWithKeyboard,
      loop: k.loop,
      orientation: k.orientation || "horizontal",
      dir: j,
      onKeyDown: l
    }),
    ...x,
    children: [
      s && /* @__PURE__ */ a.jsx("span", {
        ...k.getStyles("tabSection", L),
        "data-position": "left",
        children: s
      }),
      o && /* @__PURE__ */ a.jsx("span", {
        ...k.getStyles("tabLabel", L),
        children: o
      }),
      r && /* @__PURE__ */ a.jsx("span", {
        ...k.getStyles("tabSection", L),
        "data-position": "right",
        children: r
      })
    ]
  });
});
Zl.classes = Is;
Zl.displayName = "@mantine/core/TabsTab";
const bu = "Tabs.Tab or Tabs.Panel component was rendered with invalid value or without value", I0 = {
  keepMounted: !0,
  keepMountedMode: "activity",
  orientation: "horizontal",
  loop: !0,
  activateTabWithKeyboard: !0,
  variant: "default",
  placement: "left"
}, nm = Ve((e, { radius: t, color: n, autoContrast: o }) => ({ root: {
  "--tabs-radius": Tt(t),
  "--tabs-color": pt(n, e),
  "--tabs-text-color": ks(o, e) ? Ir({
    color: n,
    theme: e,
    autoContrast: o
  }) : void 0
} })), ht = ve((e) => {
  const t = ce("Tabs", I0, e), { defaultValue: n, value: o, onChange: r, orientation: s, children: i, loop: c, id: l, activateTabWithKeyboard: d, allowTabDeactivation: f, variant: p, color: h, radius: v, inverted: g, placement: b, keepMounted: w, keepMountedMode: x, classNames: N, styles: j, unstyled: k, className: T, style: A, vars: L, autoContrast: C, mod: M, attributes: P, ...O } = t, D = Jt(l), F = m.useRef(/* @__PURE__ */ new Set()), _ = my(), V = m.useCallback(($, B) => {
    const G = F.current;
    B && !G.has($) ? (G.add($), _()) : !B && G.has($) && (G.delete($), _());
  }, []), [R, E] = vt({
    value: o,
    defaultValue: n,
    finalValue: null,
    onChange: r
  }), I = Oe({
    name: "Tabs",
    props: t,
    classes: Is,
    className: T,
    style: A,
    classNames: N,
    styles: j,
    unstyled: k,
    attributes: P,
    vars: L,
    varsResolver: nm
  });
  return /* @__PURE__ */ a.jsx(R0, {
    value: {
      placement: b,
      value: R,
      orientation: s,
      id: D,
      loop: c,
      activateTabWithKeyboard: d,
      getTabId: Aa(`${D}-tab`, bu),
      getPanelId: Aa(`${D}-panel`, bu),
      onChange: E,
      allowTabDeactivation: f,
      variant: p,
      color: h,
      radius: v,
      inverted: g,
      keepMounted: w,
      keepMountedMode: x,
      unstyled: k,
      getStyles: I,
      mountedPanels: F,
      setMountedPanel: V
    },
    children: /* @__PURE__ */ a.jsx(se, {
      id: D,
      variant: p,
      mod: [{
        orientation: s,
        inverted: s === "horizontal" && g,
        placement: s === "vertical" && b
      }, M],
      ...I("root"),
      ...O,
      children: i
    })
  });
});
ht.classes = Is;
ht.varsResolver = nm;
ht.displayName = "@mantine/core/Tabs";
ht.Tab = Zl;
ht.Panel = Jl;
ht.List = Xl;
const nt = ve((e) => {
  const t = ce([
    "Input",
    "InputWrapper",
    "TextInput"
  ], null, e);
  return /* @__PURE__ */ a.jsx(Bt, {
    component: "input",
    ...t,
    __staticSelector: "TextInput"
  });
});
nt.classes = Bt.classes;
nt.displayName = "@mantine/core/TextInput";
function is(e, t) {
  for (const n of t) {
    if (n.value === e) return n;
    if (Array.isArray(n.children)) {
      const o = is(e, n.children);
      if (o) return o;
    }
  }
  return null;
}
function za(e, t, n = []) {
  const o = is(e, t);
  return o ? !Array.isArray(o.children) || o.children.length === 0 ? [o.value] : (o.children.forEach((r) => {
    Array.isArray(r.children) && r.children.length > 0 ? za(r.value, t, n) : n.push(r.value);
  }), n) : n;
}
function om(e) {
  return e.reduce((t, n) => (Array.isArray(n.children) && n.children.length > 0 ? t.push(...om(n.children)) : t.push(n.value), t), []);
}
function Di(e, t, n = []) {
  const o = [];
  for (const r of e) if (Array.isArray(r.children) && r.children.length > 0) {
    const s = Di(r.children, t, n);
    if (s.currentTreeChecked.length === r.children.length) {
      const i = s.currentTreeChecked.every((l) => l.checked), c = {
        checked: i,
        indeterminate: !i,
        value: r.value,
        hasChildren: !0
      };
      o.push(c), n.push(c);
    } else if (s.currentTreeChecked.length > 0) {
      const i = {
        checked: !1,
        indeterminate: !0,
        value: r.value,
        hasChildren: !0
      };
      o.push(i), n.push(i);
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
function M0(e, t, n) {
  return n.length === 0 ? !1 : n.includes(e) ? !0 : Di(t, n).result.some((o) => o.value === e && o.checked);
}
const A0 = op(M0);
function D0(e, t, n) {
  return n.length === 0 ? !1 : Di(t, n).result.some((o) => o.value === e && o.indeterminate);
}
const L0 = op(D0);
function rm(e, t, n, o = {}) {
  return t.forEach((r) => {
    o[r.value] = r.value in e ? e[r.value] : r.value === n, Array.isArray(r.children) && rm(e, r.children, n, o);
  }), o;
}
function z0(e, t, n) {
  if (n) return e;
  const o = [];
  return e.forEach((r) => o.push(...za(r, t))), Array.from(new Set(o));
}
function sm(e) {
  const t = [];
  for (const n of e)
    t.push(n.value), Array.isArray(n.children) && n.children.length > 0 && t.push(...sm(n.children));
  return t;
}
function am({ initialSelectedState: e = [], expandedState: t, initialCheckedState: n = [], checkedState: o, initialExpandedState: r = {}, selectedState: s, multiple: i = !1, onNodeCollapse: c, onNodeExpand: l, onCheckedStateChange: d, onSelectedStateChange: f, onExpandedStateChange: p, onLoadChildren: h, checkStrictly: v = !1 } = {}) {
  const [g, b] = m.useState([]), [w, x] = vt({
    value: t,
    defaultValue: r,
    finalValue: {},
    onChange: p
  }), [N, j] = vt({
    value: s,
    defaultValue: e,
    finalValue: [],
    onChange: f
  }), [k, T] = vt({
    value: o,
    defaultValue: n,
    finalValue: [],
    onChange: d
  }), [A, L] = m.useState(null), C = m.useRef(/* @__PURE__ */ new Set()), M = m.useRef(/* @__PURE__ */ new Set()), [P, O] = m.useState([]), [D, F] = m.useState({}), _ = m.useCallback((U) => {
    x(rm(w, U, N)), T(z0(k, U, v)), b(U);
  }, [
    N,
    k,
    w,
    v
  ]), V = m.useCallback(async (U) => {
    if (h && !(C.current.has(U) || M.current.has(U))) {
      C.current.add(U), O(Array.from(C.current)), F((H) => {
        if (!(U in H)) return H;
        const K = { ...H };
        return delete K[U], K;
      });
      try {
        await h(U), M.current.add(U);
      } catch (H) {
        const K = H instanceof Error ? H : new Error(String(H));
        F((ne) => ({
          ...ne,
          [U]: K
        }));
      } finally {
        C.current.delete(U), O(Array.from(C.current));
      }
    }
  }, [h]), R = m.useCallback((U) => {
    if (!h) return;
    const H = is(U, g);
    H && H.hasChildren && !Array.isArray(H.children) && V(U);
  }, [
    h,
    g,
    V
  ]), E = m.useCallback((U) => {
    const H = {
      ...w,
      [U]: !w[U]
    };
    H[U] ? l?.(U) : c?.(U), H[U] && R(U), x(H);
  }, [
    c,
    l,
    w,
    R
  ]), I = m.useCallback((U) => {
    w[U] !== !1 && c?.(U), x({
      ...w,
      [U]: !1
    });
  }, [c, w]), $ = m.useCallback((U) => {
    w[U] !== !0 && l?.(U), R(U), x({
      ...w,
      [U]: !0
    });
  }, [
    l,
    w,
    R
  ]), B = m.useCallback(() => {
    const U = { ...w };
    Object.keys(U).forEach((H) => {
      U[H] = !0, R(H);
    }), x(U);
  }, [w, R]), G = m.useCallback(() => {
    const U = { ...w };
    Object.keys(U).forEach((H) => {
      U[H] = !1;
    }), x(U);
  }, [w]), z = m.useCallback((U) => {
    if (!i)
      return N.includes(U) ? (L(null), []) : (L(U), [U]);
    if (N.includes(U))
      return L(null), N.filter((H) => H !== U);
    L(U), j([...N, U]);
  }, [N]), Y = m.useCallback((U) => {
    L(U), j(i ? N.includes(U) ? N : [...N, U] : [U]);
  }, [N]), Q = m.useCallback((U) => {
    A === U && L(null), j(N.filter((H) => H !== U));
  }, [N]), ae = m.useCallback(() => {
    j([]), L(null);
  }, []), re = m.useCallback((U) => {
    if (v)
      k.includes(U) || T([...k, U]);
    else {
      const H = za(U, g);
      T(Array.from(/* @__PURE__ */ new Set([...k, ...H])));
    }
  }, [
    g,
    k,
    v
  ]), ue = m.useCallback((U) => {
    if (v) T(k.filter((H) => H !== U));
    else {
      const H = za(U, g);
      T(k.filter((K) => !H.includes(K)));
    }
  }, [
    g,
    k,
    v
  ]), fe = m.useCallback(() => {
    T(v ? sm(g) : om(g));
  }, [g, v]), Ne = m.useCallback(() => {
    T([]);
  }, []), te = m.useCallback(() => v ? k.map((U) => {
    const H = is(U, g);
    return {
      checked: !0,
      indeterminate: !1,
      value: U,
      hasChildren: H ? Array.isArray(H.children) && H.children.length > 0 || !!H.hasChildren : !1
    };
  }) : Di(g, k).result, [
    v,
    k,
    g
  ]), W = m.useCallback((U) => v ? k.includes(U) : A0(U, g, k), [
    v,
    k,
    g
  ]), le = m.useCallback((U) => v ? !1 : L0(U, g, k), [
    v,
    k,
    g
  ]), pe = m.useCallback((U) => P.includes(U), [P]), me = m.useCallback((U) => D[U] || null, [D]), ee = m.useCallback((U) => {
    M.current.delete(U), F((H) => {
      if (!(U in H)) return H;
      const K = { ...H };
      return delete K[U], K;
    });
  }, []);
  return m.useMemo(() => ({
    checkStrictly: v,
    multiple: i,
    expandedState: w,
    selectedState: N,
    checkedState: k,
    anchorNode: A,
    initialize: _,
    toggleExpanded: E,
    collapse: I,
    expand: $,
    expandAllNodes: B,
    collapseAllNodes: G,
    setExpandedState: x,
    checkNode: re,
    uncheckNode: ue,
    checkAllNodes: fe,
    uncheckAllNodes: Ne,
    setCheckedState: T,
    toggleSelected: z,
    select: Y,
    deselect: Q,
    clearSelected: ae,
    setSelectedState: j,
    getCheckedNodes: te,
    isNodeChecked: W,
    isNodeIndeterminate: le,
    isNodeLoading: pe,
    getNodeLoadError: me,
    loadNode: V,
    invalidateNode: ee
  }), [
    v,
    i,
    w,
    N,
    k,
    A,
    _,
    E,
    I,
    $,
    B,
    G,
    x,
    re,
    ue,
    fe,
    Ne,
    T,
    z,
    Y,
    Q,
    ae,
    j,
    te,
    W,
    le,
    pe,
    me,
    V,
    ee
  ]);
}
function O0(e, t, n) {
  const o = is(t, e);
  if (!o || !o.children) return !1;
  function r(s) {
    for (const i of s)
      if (i.value === n || i.children && r(i.children)) return !0;
    return !1;
  }
  return r(o.children);
}
function $0(e, t, n, o) {
  const r = t.getBoundingClientRect(), s = e.clientY - r.top, i = r.height;
  return n ? o ? s < i * 0.5 ? "before" : "inside" : s < i * 0.25 ? "before" : s > i * 0.75 ? "after" : "inside" : s < i * 0.5 ? "before" : "after";
}
const F0 = {
  elementProps: {},
  dragHandleProps: void 0
};
function _0({ nodeValue: e, hasChildren: t, isExpanded: n, data: o, onDragDrop: r, dragStateRef: s, allowDrop: i, withDragHandle: c }) {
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
        const w = b.currentTarget, x = w.closest("[role=treeitem]");
        x && x.setAttribute("data-dragging", "true"), requestAnimationFrame(() => {
          w.setAttribute("data-dragging", "true");
        });
      },
      onDragOver: (b) => {
        const w = s.current.draggedValue;
        if (!w || w === e || O0(o, w, e)) return;
        const x = b.currentTarget, N = $0(b, x, t, n);
        if (i && !i({
          draggedNode: w,
          targetNode: e,
          position: N
        })) {
          const k = s.current.currentDropTarget;
          k && k !== x && k.removeAttribute("data-drag-over"), x.removeAttribute("data-drag-over"), s.current.currentDropTarget = null;
          return;
        }
        b.preventDefault(), b.stopPropagation(), b.dataTransfer.dropEffect = "move";
        const j = s.current.currentDropTarget;
        j && j !== x && j.removeAttribute("data-drag-over"), x.setAttribute("data-drag-over", N), s.current.currentDropTarget = x;
      },
      onDragLeave: (b) => {
        const w = b.currentTarget, x = b.relatedTarget;
        x && w.contains(x) || (w.removeAttribute("data-drag-over"), s.current.currentDropTarget === w && (s.current.currentDropTarget = null));
      },
      onDrop: (b) => {
        b.preventDefault(), b.stopPropagation();
        const w = b.currentTarget, x = w.getAttribute("data-drag-over");
        w.removeAttribute("data-drag-over");
        const N = s.current.draggedValue;
        if (N && x && N !== e) {
          const j = {
            draggedNode: N,
            targetNode: e,
            position: x
          };
          (!i || i(j)) && r(j);
        }
        s.current.draggedValue = null, s.current.currentDropTarget = null;
      },
      onDragEnd: (b) => {
        const w = b.currentTarget;
        w.removeAttribute("data-dragging");
        const x = w.closest("[role=treeitem]");
        x && x.removeAttribute("data-dragging");
        const N = s.current.currentDropTarget;
        N && N.removeAttribute("data-drag-over"), s.current.draggedValue = null, s.current.currentDropTarget = null, c && d(!1);
      }
    },
    dragHandleProps: c ? { onMouseDown: () => d(!0) } : void 0
  } : F0;
}
function yu(e, t, n) {
  if (!e || !t) return [];
  const o = n.indexOf(e), r = n.indexOf(t), s = Math.min(o, r), i = Math.max(o, r);
  return n.slice(s, i + 1);
}
function B0(e, t) {
  for (let n = e; n && n !== t; ) {
    if (n.style.display === "none") return !1;
    n = n.parentElement;
  }
  return !0;
}
function Ql({ node: e, getStyles: t, rootIndex: n, controller: o, expandOnClick: r, selectOnClick: s, isSubtree: i, level: c = 1, renderNode: l, flatValues: d, allowRangeSelection: f, expandOnSpace: p, checkOnSpace: h, keepMounted: v, onDragDrop: g, allowDrop: b, withDragHandle: w, dragStateRef: x, data: N }) {
  const j = m.useRef(null), k = Array.isArray(e.children) && e.children.length > 0, T = !!e.hasChildren && !k, A = k || T, L = o.isNodeLoading(e.value), C = o.getNodeLoadError(e.value), M = o.expandedState[e.value] || !1, P = (e.children || []).map((I) => /* @__PURE__ */ a.jsx(Ql, {
    node: I,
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
    withDragHandle: w,
    dragStateRef: x,
    data: N
  }, I.value)), { elementProps: O, dragHandleProps: D } = _0({
    nodeValue: e.value,
    hasChildren: A,
    isExpanded: M,
    data: N,
    onDragDrop: g,
    dragStateRef: x,
    allowDrop: b,
    withDragHandle: w
  }), F = (I) => {
    if (I.nativeEvent.code === "ArrowRight")
      if (I.stopPropagation(), I.preventDefault(), M) {
        const $ = I.currentTarget.querySelector("[role=treeitem]");
        $?.setAttribute("data-focus-ring", "true"), $?.focus();
      } else o.expand(e.value);
    if (I.nativeEvent.code === "ArrowLeft") {
      if (I.stopPropagation(), I.preventDefault(), M && A) o.collapse(e.value);
      else if (i) {
        const $ = Ld(I.currentTarget, "[role=treeitem]");
        $?.setAttribute("data-focus-ring", "true"), $?.focus();
      }
    }
    if (I.nativeEvent.code === "ArrowDown" || I.nativeEvent.code === "ArrowUp") {
      const $ = Ld(I.currentTarget, "[data-tree-root]");
      if (!$) return;
      I.stopPropagation(), I.preventDefault();
      const B = Array.from($.querySelectorAll("[role=treeitem]")).filter((Q) => B0(Q, $)), G = B.indexOf(I.currentTarget);
      if (G === -1) return;
      const z = I.nativeEvent.code === "ArrowDown" ? G + 1 : G - 1, Y = B[z];
      if (Y?.setAttribute("data-focus-ring", "true"), Y?.focus(), I.shiftKey) {
        const Q = B[z];
        Q && o.setSelectedState(yu(o.anchorNode, Q.dataset.value, d));
      }
    }
    I.nativeEvent.code === "Space" && (p && (I.stopPropagation(), I.preventDefault(), o.toggleExpanded(e.value)), h && (I.stopPropagation(), I.preventDefault(), o.isNodeChecked(e.value) ? o.uncheckNode(e.value) : o.checkNode(e.value)));
  }, _ = (I) => {
    I.stopPropagation(), f && I.shiftKey && o.anchorNode ? (o.setSelectedState(yu(o.anchorNode, e.value, d)), j.current?.focus()) : (r && o.toggleExpanded(e.value), s && o.select(e.value), j.current?.focus());
  }, V = o.selectedState.includes(e.value), R = {
    ...t("label"),
    onClick: _,
    "data-selected": V || void 0,
    "data-value": e.value,
    ...O
  }, E = M && L && P.length === 0;
  return /* @__PURE__ */ a.jsxs("li", {
    ...t("node", { style: { "--label-offset": `calc(var(--level-offset) * ${c - 1})` } }),
    role: "treeitem",
    "aria-selected": V,
    "data-value": e.value,
    "data-selected": V || void 0,
    "data-level": c,
    tabIndex: n === 0 ? 0 : -1,
    onKeyDown: F,
    onBlur: (I) => {
      I.currentTarget.contains(I.relatedTarget) || I.currentTarget.removeAttribute("data-focus-ring");
    },
    ref: j,
    children: [
      typeof l == "function" ? l({
        node: e,
        level: c,
        selected: V,
        isRoot: c === 1,
        tree: o,
        expanded: M,
        hasChildren: A,
        isLoading: L,
        loadError: C,
        elementProps: R,
        dragHandleProps: D
      }) : /* @__PURE__ */ a.jsx("div", {
        ...R,
        children: e.label
      }),
      E && /* @__PURE__ */ a.jsx(se, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": c,
        children: /* @__PURE__ */ a.jsx("li", {
          ...t("node", { style: { "--label-offset": `calc(var(--level-offset) * ${c})` } }),
          children: /* @__PURE__ */ a.jsx("div", {
            ...t("label"),
            children: /* @__PURE__ */ a.jsx(Qf, {
              size: 16,
              style: { marginInlineStart: 4 }
            })
          })
        })
      }),
      v && P.length > 0 ? /* @__PURE__ */ a.jsx(m.Activity, {
        mode: M ? "visible" : "hidden",
        children: /* @__PURE__ */ a.jsx(se, {
          component: "ul",
          role: "group",
          ...t("subtree"),
          "data-level": c,
          children: P
        })
      }) : M && P.length > 0 && /* @__PURE__ */ a.jsx(se, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": c,
        children: P
      })
    ]
  });
}
Ql.displayName = "@mantine/core/TreeNode";
var im = {
  root: "m_f698e191",
  subtree: "m_75f3ecf",
  node: "m_f6970eb1",
  label: "m_dc283425",
  flatLine: "m_c03b303c",
  flatLineClosing: "m_bf7448d9"
};
function cm(e) {
  return e.reduce((t, n) => (t.push(n.value), n.children && t.push(...cm(n.children)), t), []);
}
const V0 = {
  expandOnClick: !0,
  allowRangeSelection: !0,
  expandOnSpace: !0
}, lm = Ve((e, { levelOffset: t }) => ({ root: { "--level-offset": zt(t) } })), Li = ve((e) => {
  const t = ce("Tree", V0, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, data: l, expandOnClick: d, tree: f, renderNode: p, selectOnClick: h, clearSelectionOnOutsideClick: v, allowRangeSelection: g, expandOnSpace: b, levelOffset: w, checkOnSpace: x, keepMounted: N, onDragDrop: j, allowDrop: k, withDragHandle: T, withLines: A, attributes: L, ref: C, ...M } = t, P = am(), O = f || P, D = m.useRef({
    draggedValue: null,
    currentDropTarget: null
  }), F = Oe({
    name: "Tree",
    classes: im,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: L,
    vars: c,
    varsResolver: lm
  }), _ = Rv(() => v && O.clearSelected()), V = rt(C, _), R = m.useMemo(() => cm(l), [l]);
  m.useEffect(() => {
    O.initialize(l);
  }, [l]);
  const E = l.map((I, $) => /* @__PURE__ */ a.jsx(Ql, {
    node: I,
    getStyles: F,
    rootIndex: $,
    expandOnClick: d,
    selectOnClick: h,
    controller: O,
    renderNode: p,
    flatValues: R,
    allowRangeSelection: g,
    expandOnSpace: b,
    checkOnSpace: x,
    keepMounted: N,
    onDragDrop: j,
    allowDrop: k,
    withDragHandle: T,
    dragStateRef: D,
    data: l
  }, I.value));
  return /* @__PURE__ */ a.jsx(se, {
    component: "ul",
    ref: V,
    ...F("root"),
    ...M,
    role: "tree",
    "aria-multiselectable": O.multiple,
    "data-tree-root": !0,
    "data-with-lines": A || void 0,
    children: E
  });
});
Li.displayName = "@mantine/core/Tree";
Li.classes = im;
Li.varsResolver = lm;
function H0(e) {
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
function dm(e, t) {
  const { created: n = [], changed: o = [], removed: r = [] } = e ?? {}, s = (l) => t ? t.has(l) : !r.includes(l), i = n.find(s) ?? o.find(s), c = i ?? r[0] ?? n[0] ?? o[0];
  return { layerId: c, layerName: c && t?.get(c), canFocus: !!i };
}
function um(e, t, n) {
  const { project: o, documentId: r, transaction: s, version: i, actor: c, source: l, recordedAt: d, operation: f } = e, p = H0(f);
  return {
    project: o,
    documentId: r,
    transaction: s,
    version: i,
    actor: c,
    source: l,
    recordedAt: d,
    operation: f,
    kind: p,
    ...dm(e, n),
    canUndo: t && c.kind === "agent" && (p === "applied" || p === "batchApplied")
  };
}
function q0(e, t) {
  return [t, ...e.filter(
    (n) => n.transaction !== t.transaction || n.documentId !== t.documentId || n.project !== t.project
  ).slice(0, 49)];
}
function U0(e, t, n) {
  const o = e.slice().reverse();
  if (t === n) return o;
  const r = [];
  for (const s of n) {
    if (t.includes(s) || o.some((i) => i.project === s.project && i.documentId === s.documentId && i.transaction === s.transaction)) break;
    r.push(s);
  }
  return r.concat(o).slice(0, 50);
}
function W0(e, t, n) {
  const o = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
  return e.map((i) => {
    const c = um(i, !o.has(i.project), n?.(i));
    c.projectName = t.get(i.project), o.add(i.project);
    const l = r.get(i.project) ?? /* @__PURE__ */ new Set();
    if (c.layerId && l.has(c.layerId) && (c.canFocus = !1), (i.operation === "undo" || i.operation === "redo") && s.add(i.project), !s.has(i.project)) for (const d of i.removed) l.add(d);
    return r.set(i.project, l), c;
  });
}
function K0(e, t, n, o, r) {
  const s = e.filter((d) => d.project === t && d.documentId === n), i = new Map(s.map((d) => [d.transaction, d])), c = o?.sequence ?? 0, l = s.filter((d) => d.sequence > c).map((d, f) => um(d, f === 0, r));
  if (o)
    for (let d = o.entries.length - 1; d >= 0 && l.length < 50; d--) {
      const f = o.entries[d], { transaction: p, position: h, actor: v, kind: g, recordedAt: b, operation: w, outcome: x } = f, N = i.get(p), j = l.length === 0;
      l.push({
        project: t,
        documentId: n,
        transaction: p,
        version: h,
        actor: v,
        kind: g,
        recordedAt: b,
        operation: N?.operation ?? w?.op,
        source: N?.source,
        ...dm(x ?? N, r),
        canUndo: j && o.sequence === void 0 ? void 0 : j && v.kind === "agent" && (g === "applied" || g === "batchApplied")
      });
    }
  return l;
}
function G0(e) {
  let t = null, n, o, r, s = 0, i = !1;
  function c() {
    window.clearTimeout(r), s = 0, o !== void 0 && (window.clearInterval(o), o = void 0, e.polling(!1));
  }
  function l() {
    window.clearTimeout(r), s++, s >= 3 && o === void 0 && (e.polling(!0), o = window.setInterval(e.poll, 1500), e.poll()), (!t || t.readyState === EventSource.CLOSED) && (window.clearTimeout(n), n = window.setTimeout(d, o === void 0 ? 1e3 : 5e3));
  }
  function d() {
    if (i) return;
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
    i = !0, window.clearTimeout(n), window.clearTimeout(r), window.clearInterval(o), t?.close(), t = null;
  };
}
function wu(e) {
  return !e.includes("'") && !/[\r\n]/.test(e) ? `'${e}'` : JSON.stringify(e);
}
function fm(e) {
  const t = ["mcp", "--workspace", e.workspace], n = JSON.stringify(
    { mcpServers: { assemblash: { command: e.executable, args: t } } },
    null,
    2
  ), o = [
    "[mcp_servers.assemblash]",
    `command = ${wu(e.executable)}`,
    `args = [${t.map(wu).join(", ")}]`
  ].join(`
`);
  return [
    { id: "json", title: u("agents.jsonTitle"), hint: u("agents.jsonHint"), text: n },
    { id: "codex", title: u("agents.codexTitle"), hint: u("agents.codexHint"), text: o },
    { id: "url", title: u("agents.urlTitle"), hint: u("agents.urlHint"), text: e.mcpUrl }
  ];
}
async function pm(e) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(e);
    return;
  }
  const t = document.createElement("textarea");
  t.value = e, t.setAttribute("readonly", ""), t.style.position = "fixed", t.style.opacity = "0", document.body.append(t), t.select();
  const n = document.execCommand("copy");
  if (t.remove(), !n) throw new Error(u("agents.copyRefused"));
}
function Y0({
  host: e,
  controller: t
}) {
  Me();
  const [n, o] = m.useState(null), [r, s] = m.useState(!1), i = m.useRef(e);
  i.current = e, m.useEffect(() => (t.current = (l) => {
    o(l), s(!0);
  }, () => {
    t.current = null;
  }), [t]);
  const c = n === null ? [] : fm(n);
  return /* @__PURE__ */ a.jsxs(
    ut,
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
        /* @__PURE__ */ a.jsx(Eo, { align: "center", justify: "between", gap: "3", mb: "md", children: /* @__PURE__ */ a.jsxs("div", { children: [
          /* @__PURE__ */ a.jsx(X, { component: "p", size: "xs", fw: 600, mb: 4, style: { letterSpacing: "0.08em" }, children: u("agents.protocol") }),
          /* @__PURE__ */ a.jsx(qd, { order: 2, size: "h2", m: 0, children: u("agents.dialogTitle") })
        ] }) }),
        /* @__PURE__ */ a.jsx(X, { component: "p", size: "sm", c: "dimmed", mb: "sm", children: u("agents.introLocal") }),
        /* @__PURE__ */ a.jsx(X, { component: "p", size: "sm", c: "dimmed", mb: "md", children: u("agents.introConfig") }),
        /* @__PURE__ */ a.jsxs("p", { id: "agents-token", hidden: n?.tokenRequired !== !0, children: [
          u("agents.tokenBeforeCommand"),
          " ",
          /* @__PURE__ */ a.jsx("code", { children: "assemblash token show" }),
          " ",
          u("agents.tokenBetweenCommands"),
          " ",
          /* @__PURE__ */ a.jsx("code", { children: "Authorization: Bearer <token>" }),
          u("agents.tokenAfterCommand")
        ] }),
        /* @__PURE__ */ a.jsx(he, { id: "agents-blocks", gap: "md", children: c.map((l) => /* @__PURE__ */ a.jsxs(he, { component: "section", className: "agent-block", "data-block": l.id, gap: "xs", children: [
          /* @__PURE__ */ a.jsxs(Eo, { align: "center", justify: "between", gap: "md", my: "sm", children: [
            /* @__PURE__ */ a.jsx(qd, { order: 3, size: "h4", m: 0, children: l.title }),
            /* @__PURE__ */ a.jsxs(
              oe,
              {
                size: "xs",
                variant: "light",
                className: "agent-copy",
                onClick: () => {
                  pm(l.text).then(
                    () => i.current.say(u("agents.copied", { title: l.title })),
                    (d) => i.current.say(
                      u("agents.copyError", { error: String(d) }),
                      "error"
                    )
                  );
                },
                children: [
                  /* @__PURE__ */ a.jsx("i", { className: "ph ph-copy", "aria-hidden": "true" }),
                  " ",
                  u("agents.copyButton")
                ]
              }
            )
          ] }),
          /* @__PURE__ */ a.jsx(X, { component: "p", size: "xs", c: "dimmed", mb: "xs", children: l.hint }),
          /* @__PURE__ */ a.jsx("pre", { className: "agents-config", children: /* @__PURE__ */ a.jsx("code", { children: l.text }) })
        ] }, l.id)) }),
        /* @__PURE__ */ a.jsx(Eo, { justify: "flex-end", gap: "md", mt: "lg", children: /* @__PURE__ */ a.jsx(oe, { id: "agents-done", onClick: () => s(!1), children: u("common.done") }) })
      ]
    }
  );
}
function X0(e) {
  const t = document.createElement("div");
  t.dataset.island = "agents", document.body.append(t);
  const n = { current: null };
  We("agents", t, /* @__PURE__ */ a.jsx(Y0, { host: e, controller: n }));
  async function o() {
    try {
      const s = await Ea();
      n.current?.(s);
    } catch (s) {
      const i = s instanceof Ze ? s.message : String(s);
      e.say(u("agents.openError", { error: i }), "error");
      return;
    }
  }
  async function r() {
    try {
      const i = fm(await Ea()).find((c) => c.id === "json");
      await pm(i.text), e.say(u("agents.copied", { title: u("home.mcpConfig") }));
    } catch (s) {
      e.say(u("agents.copyError", { error: String(s) }), "error");
    }
  }
  return { open: o, copyConfig: r };
}
const hm = [
  { id: "png", label: "PNG", detail: "export.pngDetail", icon: "ph-image" },
  { id: "svg", label: "SVG", detail: "export.svgDetail", icon: "ph-file-svg" },
  { id: "pdf", label: "PDF", detail: "export.pdfDetail", icon: "ph-file-pdf" },
  { id: "jpeg", label: "JPEG", detail: "export.jpegDetail", icon: "ph-file-jpg" },
  { id: "webp", label: "WebP", detail: "export.webpDetail", icon: "ph-file-image" }
];
function mm(e) {
  return e === "jpeg" ? "jpg" : e;
}
const xu = "original", ea = 90, ga = "raster", va = "canvas", ju = 25.4 / 72, ta = 0.1, J0 = [
  { id: "raster", label: "export.pdfModeRaster", detail: "export.pdfModeRasterDetail", icon: "ph-image" },
  { id: "vector", label: "export.pdfModeVector", detail: "export.pdfModeVectorDetail", icon: "ph-bezier-curve" }
], Z0 = [
  { id: "canvas", label: "export.pageSizeCanvas", icon: "ph-frame-corners" },
  { id: "a4", label: "export.pageSizeA4", icon: "ph-file" },
  { id: "a3", label: "export.pageSizeA3", icon: "ph-files" },
  { id: "letter", label: "export.pageSizeLetter", icon: "ph-file-text" }
], Q0 = {
  a4: [210, 297],
  a3: [297, 420],
  letter: [215.9, 279.4]
};
function cc(e, t) {
  const n = e.canvas.width, o = e.canvas.height, r = n > o;
  if (t === "canvas") {
    const b = n * ju, w = o * ju;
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
  const [s, i] = Q0[t], c = r ? i : s, l = r ? s : i;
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
  const d = Math.min(c / n, l / o), f = n * d, p = o * d, h = Math.max(0, (c - f) / 2), v = Math.max(0, (l - p) / 2), g = h >= ta || v >= ta;
  return {
    pageSize: t,
    pageWidthMm: c,
    pageHeightMm: l,
    artworkWidthMm: f,
    artworkHeightMm: p,
    padXMm: g && h >= ta ? h : 0,
    padYMm: g && v >= ta ? v : 0,
    hasPadding: g,
    landscape: r
  };
}
function ej(e) {
  return Math.round(e * 10) / 10;
}
const tj = /^page\s+(\d+)(?:,\s*layer\s+([^:]+))?:\s*rasterized effect\s*\((.+)\)$/;
function nj(e) {
  if (!e || e.length === 0) return [];
  const t = [];
  for (const n of e) {
    if (n.code !== "pdfVectorFallback") continue;
    const o = tj.exec(n.message.trim()), r = o ? Number(o[1]) : null, s = o?.[2]?.trim() || null, i = n.layerId ?? s, c = o?.[3]?.trim() || null, l = n.project ?? null;
    t.push({ page: r, layerId: i, project: l, reason: c, message: n.message });
  }
  return t;
}
function Su(e) {
  const t = e.canvas.bleed;
  return t ? [t.top, t.right, t.bottom, t.left].some((n) => typeof n == "number" && n > 0) : !1;
}
function oj(e, t) {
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
        pdfMode: e.pdfMode ?? ga,
        pageSize: e.pageSize ?? va
      };
      return e.pageSet && (n.pages = e.pageSet), n;
    }
  }
}
function rj(e, t, n, o, r = !1) {
  if (e === "svg" && !r)
    return {
      url: Iv(t, Ie(n)),
      filename: `${o}.svg`
    };
  const s = mm(e);
  return { url: Pa(t, o, s), filename: `${o}.${s}` };
}
const lc = [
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
], sj = 60;
function aj(e) {
  return !e || e.pages.length === 0 ? null : {
    named: Mv(e),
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
function ij(e, t) {
  const n = (i, c) => ({ ok: !1, problem: { kind: i, value: c } });
  if (e.trim() === "") return n("empty", "");
  const o = [];
  for (const i of e.split(",")) {
    const c = i.indexOf("-"), l = c < 0 ? [i, i] : [i.slice(0, c), i.slice(c + 1)], [d, f] = l.map((p) => /^[0-9]+$/.test(p.trim()) ? Number(p.trim()) : 0);
    if (d < 1 || f < 1) return n("notANumber", i.trim());
    if (d > f) return n("reversed", i.trim());
    o.push([d, f]);
  }
  const r = o.find(([, i]) => i > t);
  if (r) return n("outOfRange", String(r[1]));
  const s = /* @__PURE__ */ new Set();
  for (const [i, c] of o)
    for (let l = i; l <= c; l += 1) s.add(l);
  return { ok: !0, numbers: [...s].sort((i, c) => i - c) };
}
function na(e) {
  const t = [...new Set(e)].sort((o, r) => o - r), n = [];
  for (let o = 0; o < t.length; o += 1) {
    const r = t[o];
    for (; t[o + 1] === t[o] + 1; ) o += 1;
    const s = t[o];
    n.push(r === s ? `${r}` : `${r}-${s}`);
  }
  return n.join(",");
}
function ku(e, t) {
  return e.filter((n) => t.has(n.id)).map((n) => n.number);
}
function cj(e, t, n) {
  return e === "auto" ? t ? "all" : "this" : e === "set" ? t && n ? "set" : t ? "all" : "this" : e;
}
function lj(e, t, n, o) {
  return t === "all" ? [...e] : t === "selected" ? e.filter((r) => o.has(r.id)) : e.filter((r) => r.id === n);
}
function dj(e, t) {
  return new Set(e.filter((n) => t.has(n.id)).map((n) => n.id));
}
function Cu(e, t) {
  return t === null || e.length === 0 ? 1 : t / Math.max(...e.map((n) => Math.max(n.width, n.height)));
}
function oa(e, t) {
  return {
    width: Math.max(1, Math.round(e.width * t)),
    height: Math.max(1, Math.round(e.height * t))
  };
}
function uj(e) {
  return e.some((t) => t.width !== e[0].width || t.height !== e[0].height);
}
function gm(e, t) {
  const n = String(t.at(-1)?.number ?? 0).length;
  return e.slice(0, sj - 1 - n);
}
function fj(e, t, n) {
  const o = String(t.at(-1)?.number ?? 0).length, r = gm(e, t);
  return t.map((s) => `${r}-${String(s.number).padStart(o, "0")}.${n}`);
}
function pj(e, t, n) {
  const o = e.pages.map((r) => r.id);
  return e.named ? {
    pageIds: t.map((r) => r.id),
    expectedPages: o,
    ...!n && t.length > 1 ? { separateFiles: !0 } : {}
  } : { expectedPages: o };
}
const hj = 144;
function mj(e, t) {
  switch (e.kind) {
    case "empty":
      return u("export.rangeEmpty");
    case "notANumber":
      return u("export.rangeNotANumber", { value: e.value || "?" });
    case "reversed":
      return u("export.rangeReversed", { value: e.value });
    case "outOfRange":
      return u("export.rangeOutOfRange", { value: e.value, count: we(t) });
  }
}
function gj({ text: e, retry: t }) {
  return /* @__PURE__ */ a.jsx(Ns, { id: "export-pages-error", color: "red", role: "alert", children: /* @__PURE__ */ a.jsxs(je, { justify: "space-between", gap: "sm", children: [
    /* @__PURE__ */ a.jsx(X, { size: "sm", children: e }),
    /* @__PURE__ */ a.jsx(oe, { type: "button", size: "compact-sm", variant: "default", onClick: t, children: u("export.pagesRetry") })
  ] }) });
}
function vj(e) {
  const { pages: t, scope: n, selected: o } = e;
  return /* @__PURE__ */ a.jsxs(he, { gap: "xs", children: [
    /* @__PURE__ */ a.jsx(X, { fw: 600, children: u("export.pages") }),
    /* @__PURE__ */ a.jsx(je, { id: "export-pages", role: "radiogroup", "aria-label": u("export.pages"), grow: !0, gap: "xs", onKeyDown: e.onKeyDown, children: e.options.map((r) => /* @__PURE__ */ a.jsx(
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
        children: /* @__PURE__ */ a.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
          /* @__PURE__ */ a.jsx("i", { className: `ph ${r.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ a.jsx("b", { children: r.label })
        ] })
      },
      r.id
    )) }),
    n === "selected" ? /* @__PURE__ */ a.jsxs(he, { gap: "xs", children: [
      /* @__PURE__ */ a.jsxs(je, { align: "flex-end", justify: "space-between", gap: "sm", children: [
        /* @__PURE__ */ a.jsx(
          nt,
          {
            id: "export-range",
            label: u("export.range"),
            placeholder: `1-${t.length}`,
            value: e.range,
            error: e.problem ? mj(e.problem, t.length) : null,
            autoComplete: "off",
            onChange: (r) => e.onRange(r.currentTarget.value),
            style: { flex: "1 1 14rem" }
          }
        ),
        /* @__PURE__ */ a.jsx(X, { id: "export-selected-count", size: "sm", "aria-live": "polite", "data-count": o.size, children: Ke("export.selectedCount", o.size, { total: we(t.length) }) })
      ] }),
      /* @__PURE__ */ a.jsx("div", { id: "export-page-list", role: "group", "aria-label": u("export.pagesSelected"), className: "export-page-list", children: t.map((r) => {
        const s = u("pages.pageName", { index: we(r.number) }), i = Math.min(1, hj / Math.max(r.width, r.height));
        return /* @__PURE__ */ a.jsxs("label", { className: "export-page", "data-page-id": r.id, "data-checked": o.has(r.id), children: [
          /* @__PURE__ */ a.jsx("span", { className: "export-page-image", children: /* @__PURE__ */ a.jsx("img", { loading: "lazy", decoding: "async", alt: "", src: Mo(e.project, r.version, i, { pageId: r.id, encode: "fast" }) }) }),
          /* @__PURE__ */ a.jsx(
            un,
            {
              size: "xs",
              checked: o.has(r.id),
              label: we(r.number),
              "aria-label": s,
              onChange: (c) => e.onToggle(r.id, c.currentTarget.checked)
            }
          )
        ] }, r.id);
      }) })
    ] }) : null
  ] });
}
const bj = {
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
  invalidPageSetName: "refusals.invalidPageSetName",
  pageSetUnreadable: "refusals.pageSetUnreadable"
};
function Nu(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function Jn(e, t = "?") {
  return typeof e == "string" && e.length > 0 ? e : t;
}
function Eu(e) {
  return typeof e == "number" ? we(e) : "?";
}
function vm(e) {
  const t = bj[e.code];
  if (t) return u(t);
  const n = Nu(e.details);
  switch (e.code) {
    case "pageSetNotFound":
      return u("refusals.pageSetNotFound", { set: Jn(n.name) });
    case "pageSetMalformed":
      return u("refusals.pageSetMalformed", { set: Jn(n.set) });
    case "pageSetMemberMissing": {
      const r = (Array.isArray(n.missing) ? n.missing : []).map((s) => Jn(Nu(s).name)).join(", ");
      return u("refusals.pageSetMemberMissing", { set: Jn(n.set), names: r || "?" });
    }
    case "pageSetLoop": {
      const o = Array.isArray(n.chain) ? n.chain.map((r) => Jn(r)) : [];
      return u("refusals.pageSetLoop", { set: o[0] ?? "?", chain: o.join(" → ") || "?" });
    }
    case "pageSetDuplicatePage": {
      const o = (r) => typeof r == "number" ? String(r + 1) : "?";
      return u("refusals.pageSetDuplicatePage", {
        set: Jn(n.set),
        project: Jn(n.project),
        first: o(n.first),
        second: o(n.second)
      });
    }
    case "projectNameNotFree":
      return u(
        n.reason === "unfinishedCopy" ? "refusals.projectNameUnfinishedCopy" : n.reason === "claimed" ? "refusals.projectNameClaimed" : "refusals.projectNameLeftovers",
        { project: Jn(n.id) }
      );
    case "exportPageLimitExceeded":
    case "pdfPageLimitExceeded":
      return u("refusals.exportPageLimit", { count: Eu(n.pages), limit: Eu(n.limit) });
    case "exportPixelLimitExceeded":
    case "pdfPixelLimitExceeded":
      return u("refusals.exportPixelLimit");
    default:
      return null;
  }
}
const yj = 4294967295, wj = 65535, xj = 33, Ac = 30, Dc = 46, jj = Uint32Array.from({ length: 256 }, (e, t) => {
  let n = t;
  for (let o = 0; o < 8; o += 1) n = n & 1 ? n >>> 1 ^ 3988292384 : n >>> 1;
  return n >>> 0;
});
function Sj(e) {
  let t = 4294967295;
  for (let n = 0; n < e.length; n += 1)
    t = jj[(t ^ e[n]) & 255] ^ t >>> 8;
  return (t ^ 4294967295) >>> 0;
}
function kj(e) {
  return e.reduce(
    (t, n) => t + Ac + Dc + 2 * n.name.length + n.data.size,
    22
  );
}
async function Cj(e) {
  if (kj(e) > yj || e.length > wj)
    throw new RangeError("the files are too large for one ZIP");
  const t = [], n = [];
  let o = 0, r = 0;
  for (const i of e) {
    const c = new TextEncoder().encode(i.name), l = Sj(new Uint8Array(await i.data.arrayBuffer())), d = (h, v) => {
      h.setUint16(v, 20, !0), h.setUint16(v + 8, xj, !0), h.setUint32(v + 10, l, !0), h.setUint32(v + 14, i.data.size, !0), h.setUint32(v + 18, i.data.size, !0), h.setUint16(v + 22, c.length, !0);
    }, f = new DataView(new ArrayBuffer(Ac));
    f.setUint32(0, 67324752, !0), d(f, 4), t.push(f.buffer, c, i.data);
    const p = new DataView(new ArrayBuffer(Dc));
    p.setUint32(0, 33639248, !0), p.setUint16(4, 20, !0), d(p, 6), p.setUint32(42, o, !0), n.push(p.buffer, c), o += Ac + c.length + i.data.size, r += Dc + c.length;
  }
  const s = new DataView(new ArrayBuffer(22));
  return s.setUint32(0, 101010256, !0), s.setUint16(8, e.length, !0), s.setUint16(10, e.length, !0), s.setUint32(12, r, !0), s.setUint32(16, o, !0), new Blob([...t, ...n, s.buffer], { type: "application/zip" });
}
const Nj = 0.5;
function $r(e, t = !1) {
  return {
    textAlign: "left",
    cursor: t ? "not-allowed" : "pointer",
    // A disabled choice must look disabled, not only act disabled (1.17.0).
    // The same factor applies in both themes: it dims the label and the box.
    opacity: t ? Nj : 1,
    ...e ? {
      backgroundColor: "var(--color-accent-soft)",
      color: "var(--color-ink)",
      borderColor: "var(--color-accent)",
      boxShadow: "inset 3px 0 var(--color-accent)"
    } : {}
  };
}
function Ej(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function dc(e) {
  return e.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "assemblash-export";
}
function Pj(e) {
  return e < 1024 ? u("export.bytes", { count: we(e) }) : e < 1024 * 1024 ? `${we(Math.round(e / 102.4) / 10)} KB` : `${we(Math.round(e / (1024 * 1024) * 10) / 10)} MB`;
}
function Fr(e) {
  return hm.find((t) => t.id === e)?.label ?? e.toUpperCase();
}
function Pu(e) {
  return e instanceof Ze ? vm(e) ?? `${e.message} (${e.code})` : u("errors.unexpected", { message: String(e) });
}
function Ct(e) {
  return we(ej(e));
}
function Tj(e) {
  if (e.page !== null && e.reason !== null) {
    const t = we(e.page);
    return e.project && e.layerId ? u("export.vectorFallbackPageProjectLayer", {
      page: t,
      project: e.project,
      layer: e.layerId,
      reason: e.reason
    }) : e.layerId ? u("export.vectorFallbackPageLayer", { page: t, layer: e.layerId, reason: e.reason }) : e.project ? u("export.vectorFallbackPageProject", { page: t, project: e.project, reason: e.reason }) : u("export.vectorFallbackPage", { page: t, reason: e.reason });
  }
  return e.project ? `${e.project}: ${e.message}` : e.message;
}
function _r(e) {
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
const Tu = 3;
function Rj({ layout: e, page: t, note: n }) {
  const c = e.pageWidthMm > 0 && e.pageHeightMm > 0 ? Math.min(44 / e.pageWidthMm, 36 / e.pageHeightMm) : 1, l = Math.max(4, e.pageWidthMm * c), d = Math.max(4, e.pageHeightMm * c), f = (52 - l) / 2, p = (44 - d) / 2, h = Math.max(2, e.artworkWidthMm * c), v = Math.max(2, e.artworkHeightMm * c), g = (52 - h) / 2, b = (44 - v) / 2, w = e.pageSize === "canvas" ? u("export.pagePreviewCanvasSize", {
    width: Ct(e.pageWidthMm),
    height: Ct(e.pageHeightMm),
    ptWidth: we(t.width),
    ptHeight: we(t.height)
  }) : u("export.pagePreviewSize", {
    width: Ct(e.pageWidthMm),
    height: Ct(e.pageHeightMm)
  }), x = e.hasPadding ? e.padYMm > 0 ? u("export.pagePreviewPadVertical", {
    width: Ct(e.artworkWidthMm),
    height: Ct(e.artworkHeightMm),
    pad: Ct(e.padYMm)
  }) : u("export.pagePreviewPadHorizontal", {
    width: Ct(e.artworkWidthMm),
    height: Ct(e.artworkHeightMm),
    pad: Ct(e.padXMm)
  }) : u("export.pagePreviewExact");
  return /* @__PURE__ */ a.jsx(Ut, { id: "export-page-preview", "data-has-padding": e.hasPadding ? "true" : "false", withBorder: !0, p: "xs", style: {
    backgroundColor: "var(--color-surface-subtle)",
    color: "var(--color-ink)",
    borderColor: "var(--color-line)"
  }, children: /* @__PURE__ */ a.jsxs(je, { gap: "sm", align: "center", wrap: "nowrap", children: [
    /* @__PURE__ */ a.jsxs("svg", { width: 52, height: 44, viewBox: "0 0 52 44", role: "img", "aria-label": u("export.pagePreviewAlt"), style: { flexShrink: 0 }, children: [
      /* @__PURE__ */ a.jsx("rect", { x: f, y: p, width: l, height: d, fill: "#ffffff", stroke: "var(--color-line-strong)", strokeWidth: 1, rx: 1 }),
      /* @__PURE__ */ a.jsx("rect", { x: g, y: b, width: h, height: v, fill: "var(--color-accent-soft)", stroke: "var(--color-accent)", strokeWidth: 1 })
    ] }),
    /* @__PURE__ */ a.jsxs(he, { gap: 2, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ a.jsx(X, { id: "export-page-size-mm", size: "sm", fw: 600, children: w }),
      /* @__PURE__ */ a.jsx(X, { id: "export-page-padding", size: "xs", children: x }),
      n ? /* @__PURE__ */ a.jsx(X, { id: "export-page-mixed", size: "xs", children: n }) : null
    ] })
  ] }) });
}
function Ij({ host: e, controller: t }) {
  const [n, o] = m.useState("png"), [r, s] = m.useState(xu), [i, c] = m.useState(ea), [l, d] = m.useState(!1), [f, p] = m.useState("auto"), [h, v] = m.useState({ status: "loading" }), [g, b] = m.useState(null), [w, x] = m.useState(/* @__PURE__ */ new Set()), [N, j] = m.useState(""), [k, T] = m.useState(null), [A, L] = m.useState(ga), [C, M] = m.useState(va), [P, O] = m.useState("assemblash-export"), [D, F] = m.useState(null), [_, V] = m.useState([]), [R, E] = m.useState(null), [I, $] = m.useState(!1), [B, G] = m.useState(!1), [z, Y] = m.useState(null), [Q, ae] = m.useState(null);
  Me();
  const re = m.useRef(null), ue = m.useRef(0), fe = m.useRef(0), Ne = e.document(), te = e.pageSet(), W = n === "pdf", le = n === "svg" || W && A === "vector", pe = lc.find((q) => q.id === r) ?? lc[0], me = h.status === "ready" ? h.list : null, ee = me !== null && me.pages.length > 1, U = cj(f, W, te !== null), H = U === "set" && te !== null, K = H || !me ? null : ee ? lj(me.pages, U === "set" ? "all" : U, g, w) : [...me.pages], ne = K?.[0] ?? (Ne ? { width: Ne.canvas.width, height: Ne.canvas.height } : null), Pe = ne ? { canvas: { width: ne.width, height: ne.height } } : null, De = K !== null && uj(K), xe = K ? K.some((q) => q.bleed) || !ee && Ne !== null && Su(Ne) : Ne !== null && Su(Ne), ke = !W && K !== null && K.length > 1, st = W && Pe ? cc(Pe, C) : null, _e = ee && U === "selected" ? k ?? (w.size === 0 ? { kind: "empty", value: "" } : null) : null, Se = h.status !== "ready" || _e !== null || K !== null && K.length === 0;
  function xt(q) {
    const be = K?.length ? K : ne ? [ne] : [];
    return le ? 1 : Cu(be, q);
  }
  function $e() {
    re.current && URL.revokeObjectURL(re.current), re.current = null, ae(null), E(null), F(null), V([]);
  }
  function Qe() {
    ue.current += 1, $(!1), $e();
  }
  async function pn(q, be, Fe) {
    fe.current += 1;
    const kn = fe.current;
    v({ status: "loading" });
    try {
      const J = aj(await Tf(q));
      if (kn !== fe.current) return;
      const de = J?.pages ?? [], ft = e.document()?.id, qt = de.find((He) => He.id === be) ?? de.find((He) => He.id === ft) ?? de[0] ?? null, Le = dj(de, Fe);
      b(qt?.id ?? null), x(Le), j(na(ku(de, Le))), T(null), v({ status: "ready", list: J });
    } catch (J) {
      kn === fe.current && v({ status: "failed", text: Pu(J) });
    }
  }
  function Rt(q) {
    q !== U && (Qe(), p(q), q === "selected" && me && w.size === 0 && g && tn(/* @__PURE__ */ new Set([g])));
  }
  function tn(q) {
    x(q), j(me ? na(ku(me.pages, q)) : ""), T(null);
  }
  function It(q, be) {
    Qe();
    const Fe = new Set(w);
    be ? Fe.add(q) : Fe.delete(q), tn(Fe);
  }
  function Yn(q) {
    if (Qe(), j(q), !me) return;
    const be = ij(q, me.pages.length);
    T(be.ok ? null : be.problem), be.ok ? x(new Set(be.numbers.map((Fe) => me.pages[Fe - 1].id))) : be.problem.kind === "empty" && x(/* @__PURE__ */ new Set());
  }
  function Xn() {
    if (!ne || !Pe) return u("export.noProject");
    if (h.status === "loading") return u("export.pagesLoading");
    if (h.status === "failed") return "";
    if (H && te)
      return A === "vector" ? u("export.pageSetVectorSummary", { count: we(te.count), set: te.set }) : u("export.pageSetSummary", { count: we(te.count), set: te.set });
    if (_e || K && K.length === 0) return u("export.noPages");
    if (ke && K) {
      const Le = fj(dc(P), K, mm(n)), He = Le.length > Tu ? `${Le.slice(0, Tu - 1).join(", ")} … ${Le.at(-1)}` : Le.join(", ");
      return `${Ke("export.batchSummary", Le.length, { format: Fr(n), pages: na(K.map((Xe) => Xe.number)) })} ${He}`;
    }
    const q = oa(ne, xt(pe.longEdge)), be = `${we(q.width)} × ${we(q.height)}`;
    if (n === "svg") return `${be} · ${u("export.svgSummary")}`;
    if (!W) return `${be} · ${u("export.imageSummary", { format: Fr(n) })}`;
    const Fe = cc(Pe, C), kn = Ct(Fe.pageWidthMm), J = Ct(Fe.pageHeightMm), de = A === "vector" ? u("export.vectorPdfSummary", { width: kn, height: J }) : u("export.rasterPdfSummary", { pixels: be, width: kn, height: J }), ft = K ?? null;
    return ft ? `${ee ? Ke("export.pdfPagesNumbered", ft.length, { pages: na(ft.map((Le) => Le.number)) }) : Ke("export.pdfPages", ft.length)} · ${de}` : de;
  }
  m.useEffect(() => {
    const q = () => {
      const be = e.document(), Fe = e.project();
      if (!be || !Fe) {
        e.say(u("export.projectRequired"), "error");
        return;
      }
      Qe(), O(dc(be.name ?? Fe)), o("png"), s(xu), c(ea), d(!1), p("auto"), L(ga), M(va), Y(Fe), G(!0), pn(Fe, be.id, /* @__PURE__ */ new Set());
    };
    return t.current = q, window.addEventListener("assemblash:export-open", q), () => {
      window.removeEventListener("assemblash:export-open", q), t.current = null, re.current && URL.revokeObjectURL(re.current);
    };
  }, [t, e]);
  function at(q) {
    q !== n && (Qe(), o(q), q === "pdf" && s("original"));
  }
  async function Ht(q) {
    if (q.preventDefault(), I || Se || !q.currentTarget.reportValidity()) return;
    const be = e.document();
    if (!z || !be || !ne) return;
    if (e.project() !== z) {
      Sn();
      return;
    }
    const Fe = xt(pe.longEdge), kn = oa(ne, Fe), J = Fr(n), de = dc(P);
    O(de);
    const ft = ke && K ? gm(de, K) : de, qt = {
      ...oj({
        format: n,
        quality: i,
        pageSet: H && te ? te.set : null,
        pdfMode: A,
        pageSize: C
      }),
      ...W && l && xe ? { print: !0 } : {},
      ...me && K ? pj(me, K, W) : {}
    }, Le = n === "svg" && !me?.named;
    n === "svg" && (qt.format = "svg");
    const He = rj(n, z, be, ft, !Le);
    Qe();
    const Xe = ue.current, qe = () => Xe !== ue.current;
    $(!0), await e.guard(u("export.openButton"), async () => {
      if (!qe())
        try {
          const Te = Le ? { path: "", ...kn, bytes: 0 } : await Av(z, ft, Fe, qt), Ge = Te.files && Te.files.length > 1 ? Te.files : null, Mt = Ge ? Ge.length : W && Te.pages !== void 0 ? Te.pages : null;
          if (Mt !== null ? e.say(Ke("export.exportedCount", Mt, { format: J })) : Le || e.say(u("export.exported", { width: we(Te.width), height: we(Te.height), format: J })), qe()) return;
          let nn, Wo = He.filename;
          if (Ge) {
            const Ko = [];
            for (const Id of Ge) {
              const Xs = Id.path.slice(Id.path.lastIndexOf("/") + 1), Md = Xs.lastIndexOf(".");
              if (Ko.push({ name: Xs, data: await fr(Pa(z, Xs.slice(0, Md), Xs.slice(Md + 1))) }), qe()) return;
            }
            nn = await Cj(Ko), Wo = `${ft}.zip`;
          } else
            nn = await fr(He.url);
          if (qe()) return;
          re.current = URL.createObjectURL(nn), ae({ url: re.current, filename: Wo }), V(nj(Te.warnings).map((Ko) => (
            // Only a page set has pages of more than one project.
            H || Ko.project !== z ? Ko : { ...Ko, project: null }
          )));
          const Gi = Pj(Le || Ge ? nn.size : Te.bytes);
          E(Ge ? Ke("export.readyFiles", Ge.length, { format: J, size: Gi }) : Mt !== null ? Ke("export.readyCount", Mt, { format: J, size: Gi }) : `${we(Te.width)} × ${we(Te.height)} ${u("export.ready", { format: J, size: Gi })}`), Le && e.say(u("export.exported", { width: we(Te.width), height: we(Te.height), format: J }));
        } catch (Te) {
          throw qe() || (F({ code: Te instanceof Ze ? Te.code : "unexpected", text: Pu(Te) }), Te instanceof Ze && (Te.code === "pageListChanged" || Te.code === "noSuchPage") && await pn(z, g, w)), Te;
        }
    }), qe() || $(!1);
  }
  const xo = H && te ? te.count : K?.length ?? 1, Uo = I ? xo > 1 ? u("export.renderingPages", { count: we(xo) }) : u("export.renderingSize", (() => {
    const q = ne ? oa(ne, xt(pe.longEdge)) : { width: 0, height: 0 };
    return { width: we(q.width), height: we(q.height) };
  })()) : R ?? Xn(), jo = ee && me ? [
    { id: "this", icon: "ph-file", label: u("export.pagesCurrent", { page: we(me.pages.find((q) => q.id === g)?.number ?? 1) }) },
    { id: "selected", icon: "ph-check-square", label: u("export.pagesSelected") },
    { id: "all", icon: "ph-files", label: Ke("export.pagesAll", me.pages.length) }
  ] : [{ id: "this", icon: "ph-file", label: u("export.pagesThis") }];
  W && te && jo.push({ id: "set", icon: "ph-stack", label: u("export.pagesSet", { count: we(te.count), set: te.set }) });
  const Sn = () => {
    fe.current += 1, G(!1), Qe();
  };
  return /* @__PURE__ */ a.jsx(ut, { id: "export-dialog", "data-state": B ? "open" : "closed", opened: B, onClose: Sn, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, children: /* @__PURE__ */ a.jsx("div", { className: "export-mantine-root", children: /* @__PURE__ */ a.jsx("form", { id: "export-form", onSubmit: (q) => {
    Ht(q);
  }, children: /* @__PURE__ */ a.jsxs(he, { gap: "sm", children: [
    /* @__PURE__ */ a.jsxs(je, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ a.jsxs("div", { children: [
        /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", children: u("export.eyebrow") }),
        /* @__PURE__ */ a.jsx(X, { component: "h2", fw: 700, size: "lg", children: u("export.title") })
      ] }),
      /* @__PURE__ */ a.jsx(oe, { type: "button", variant: "subtle", "aria-label": u("common.close"), onClick: Sn, children: "×" })
    ] }),
    /* @__PURE__ */ a.jsxs(he, { gap: "xs", children: [
      /* @__PURE__ */ a.jsxs(je, { gap: "xs", role: "group", "aria-label": u("export.presets"), id: "export-presets", children: [
        /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", children: u("export.presets") }),
        [
          ["png", "original", u("export.original")],
          ["jpeg", "2k", "2K"],
          ["png", "4k", "4K"],
          ["pdf", "original", u("export.original")]
        ].map(([q, be, Fe]) => /* @__PURE__ */ a.jsxs(
          oe,
          {
            "data-preset": q + "-" + be,
            type: "button",
            size: "compact-xs",
            disabled: I,
            variant: "light",
            onClick: () => {
              at(q), s(be), c(ea), d(!1), f === "set" && p("auto"), L(ga), M(va), Qe();
            },
            children: [
              Fr(q),
              " · ",
              Fe
            ]
          },
          q + be
        ))
      ] }),
      /* @__PURE__ */ a.jsx(X, { fw: 600, children: u("export.format") }),
      /* @__PURE__ */ a.jsx(Dn, { id: "export-formats", role: "radiogroup", "aria-label": u("export.format"), cols: { base: 2, xs: 3, md: 5 }, spacing: "xs", onKeyDown: _r, children: hm.map((q) => /* @__PURE__ */ a.jsx(Ut, { component: "button", type: "button", "data-format": q.id, role: "radio", "aria-checked": n === q.id, withBorder: !0, p: "xs", style: $r(n === q.id), onClick: () => at(q.id), children: /* @__PURE__ */ a.jsxs(he, { gap: 4, children: [
        /* @__PURE__ */ a.jsxs(je, { gap: "xs", children: [
          /* @__PURE__ */ a.jsx("i", { className: `ph ${q.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ a.jsx("b", { children: q.label })
        ] }),
        /* @__PURE__ */ a.jsx(X, { size: "xs", children: u(q.detail) })
      ] }) }, q.id)) })
    ] }),
    B && h.status === "failed" && z ? /* @__PURE__ */ a.jsx(gj, { text: h.text, retry: () => {
      Qe(), pn(z, g ?? Ne?.id ?? null, w);
    } }) : null,
    B && z && jo.length > 1 ? /* @__PURE__ */ a.jsx(
      vj,
      {
        project: z,
        pages: me?.pages ?? [],
        options: jo,
        scope: ee || U === "set" ? U : "this",
        selected: w,
        range: N,
        problem: _e,
        choiceStyle: $r,
        onKeyDown: _r,
        onScope: Rt,
        onToggle: It,
        onRange: Yn
      }
    ) : null,
    n === "pdf" ? /* @__PURE__ */ a.jsxs(he, { gap: "xs", children: [
      /* @__PURE__ */ a.jsx(X, { fw: 600, children: u("export.pdfMode") }),
      /* @__PURE__ */ a.jsx(Dn, { id: "export-pdf-mode", role: "radiogroup", "aria-label": u("export.pdfMode"), cols: 2, spacing: "xs", onKeyDown: _r, children: J0.map((q) => /* @__PURE__ */ a.jsx(Ut, { component: "button", type: "button", "data-pdf-mode": q.id, role: "radio", "aria-checked": A === q.id, withBorder: !0, p: "xs", style: $r(A === q.id), onClick: () => {
        Qe(), L(q.id);
      }, children: /* @__PURE__ */ a.jsxs(he, { gap: 4, children: [
        /* @__PURE__ */ a.jsxs(je, { gap: "xs", children: [
          /* @__PURE__ */ a.jsx("i", { className: `ph ${q.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ a.jsx("b", { children: u(q.label) })
        ] }),
        /* @__PURE__ */ a.jsx(X, { size: "xs", children: u(q.detail) })
      ] }) }, q.id)) })
    ] }) : null,
    n === "pdf" ? /* @__PURE__ */ a.jsxs(he, { gap: "xs", children: [
      /* @__PURE__ */ a.jsx(X, { fw: 600, children: u("export.pageSize") }),
      /* @__PURE__ */ a.jsx(Dn, { id: "export-page-size", role: "radiogroup", "aria-label": u("export.pageSize"), cols: { base: 2, xs: 4 }, spacing: "xs", onKeyDown: _r, children: Z0.map((q) => {
        const be = Pe ? cc(Pe, q.id) : null;
        return /* @__PURE__ */ a.jsx(Ut, { component: "button", type: "button", "data-page-size": q.id, role: "radio", "aria-checked": C === q.id, withBorder: !0, p: "xs", style: $r(C === q.id), onClick: () => {
          Qe(), M(q.id);
        }, children: /* @__PURE__ */ a.jsxs(he, { gap: 4, children: [
          /* @__PURE__ */ a.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
            /* @__PURE__ */ a.jsx("i", { className: `ph ${q.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ a.jsx("b", { children: u(q.label) })
          ] }),
          /* @__PURE__ */ a.jsx(X, { size: "xs", children: be ? u("export.pageSizeMm", { width: Ct(be.pageWidthMm), height: Ct(be.pageHeightMm) }) : "" })
        ] }) }, q.id);
      }) }),
      st && ne ? /* @__PURE__ */ a.jsx(
        Rj,
        {
          layout: st,
          page: ne,
          note: De && K ? u("export.pagesMixed", { page: we(K[0].number) }) : null
        }
      ) : null
    ] }) : null,
    /* @__PURE__ */ a.jsxs(he, { id: "export-resolution-row", "aria-disabled": le, gap: "xs", children: [
      /* @__PURE__ */ a.jsx(X, { fw: 600, children: u("export.resolution") }),
      /* @__PURE__ */ a.jsx(je, { id: "export-options", role: "radiogroup", "aria-label": u("export.resolution"), "aria-disabled": le, grow: !0, onKeyDown: _r, children: lc.map((q) => {
        const be = ne ? oa(ne, Cu(K?.length ? K : [ne], q.longEdge)) : null;
        return /* @__PURE__ */ a.jsx(Ut, { component: "button", type: "button", "data-resolution": q.id, disabled: le, role: "radio", "aria-checked": r === q.id && !le, withBorder: !0, p: "xs", style: $r(r === q.id && !le, le), onClick: () => {
          s(q.id), Qe();
        }, children: /* @__PURE__ */ a.jsxs(he, { gap: 4, children: [
          /* @__PURE__ */ a.jsxs(je, { gap: "xs", children: [
            /* @__PURE__ */ a.jsx("i", { className: `ph ${q.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ a.jsx("b", { children: q.id === "original" ? u("export.original") : q.id === "8k" ? u("export.resolution8k") : q.label })
          ] }),
          /* @__PURE__ */ a.jsx(X, { size: "sm", children: be ? `${we(be.width)} × ${we(be.height)}` : u(q.id === "original" ? "export.documentSize" : `export.longEdge${q.id}`) })
        ] }) }, q.id);
      }) })
    ] }),
    n === "jpeg" ? /* @__PURE__ */ a.jsx(gr, { id: "export-quality", label: u("export.quality"), description: u("export.qualityHint"), value: i, min: 1, max: 100, step: 1, clampBehavior: "strict", allowDecimal: !1, required: !0, onChange: (q) => {
      Qe(), c(typeof q == "number" ? q : Number(q) || ea);
    } }) : null,
    n === "pdf" && xe ? /* @__PURE__ */ a.jsx(un, { id: "export-print", label: u("export.print"), description: u("export.printHint"), checked: l, onChange: (q) => {
      Qe(), d(q.currentTarget.checked);
    } }) : null,
    /* @__PURE__ */ a.jsx(nt, { id: "export-name", label: u("export.fileName"), value: P, onChange: (q) => {
      Qe(), O(q.currentTarget.value);
    }, pattern: "[A-Za-z0-9_-]+", maxLength: 60, required: !0 }),
    _.length > 0 ? /* @__PURE__ */ a.jsx(Ut, { id: "export-warnings", role: "status", "aria-label": u("export.warningsLabel"), withBorder: !0, p: "sm", style: {
      backgroundColor: "var(--color-surface-subtle)",
      color: "var(--color-ink)",
      borderColor: "var(--color-line)",
      borderLeft: "3px solid var(--color-accent)"
    }, children: /* @__PURE__ */ a.jsxs(he, { gap: 6, children: [
      /* @__PURE__ */ a.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
        /* @__PURE__ */ a.jsx("i", { className: "ph ph-warning", "aria-hidden": "true", style: { color: "var(--color-accent)" } }),
        /* @__PURE__ */ a.jsx(X, { size: "sm", fw: 600, children: Ke("export.vectorFallbackHeading", _.length) })
      ] }),
      /* @__PURE__ */ a.jsx("ul", { style: { margin: 0, paddingLeft: "1.25rem", fontSize: "var(--text-sm)" }, children: _.map((q, be) => /* @__PURE__ */ a.jsx(
        "li",
        {
          "data-warning-code": "pdfVectorFallback",
          "data-warning-page": q.page ?? "",
          "data-warning-layer": q.layerId ?? "",
          "data-warning-project": q.project ?? "",
          children: Tj(q)
        },
        `${q.page ?? ""}-${q.project ?? ""}-${q.layerId ?? ""}-${be}`
      )) })
    ] }) }) : null,
    D ? /* @__PURE__ */ a.jsx(X, { id: "export-error", role: "alert", c: "red", fw: 500, "data-error-code": D.code, children: D.text }) : null,
    /* @__PURE__ */ a.jsxs("div", { className: "export-footer", children: [
      /* @__PURE__ */ a.jsx(X, { id: "export-summary", "aria-live": "polite", size: "sm", fw: 500, children: Uo }),
      /* @__PURE__ */ a.jsxs(je, { justify: "flex-end", gap: "xs", children: [
        /* @__PURE__ */ a.jsxs(oe, { id: "export-download", component: "a", href: Q?.url ?? "#", download: Q?.filename, hidden: !Q, variant: "default", children: [
          /* @__PURE__ */ a.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
          " ",
          u("common.download")
        ] }),
        /* @__PURE__ */ a.jsx(oe, { id: "export-cancel", type: "button", variant: "default", onClick: Sn, children: u("common.cancel") }),
        /* @__PURE__ */ a.jsxs(oe, { id: "export-confirm", type: "submit", loading: I, disabled: Se, value: "default", children: [
          /* @__PURE__ */ a.jsx("i", { className: `ph ${I ? "ph-circle-notch" : "ph-export"}`, "aria-hidden": "true" }),
          " ",
          I ? u("export.rendering") : u("export.confirm", { format: Fr(n) })
        ] })
      ] })
    ] })
  ] }) }) }) });
}
function Mj(e) {
  const t = Ej("export-dialog-mount"), n = { current: null };
  return We("export", t, /* @__PURE__ */ a.jsx(Ij, { host: e, controller: n })), { open: () => {
    n.current ? n.current() : queueMicrotask(() => n.current?.());
  } };
}
function Ru(e, t, n) {
  const o = n * Math.PI / 180, r = Math.sin(o), s = Math.cos(o);
  return { x: e * s - t * r, y: e * r + t * s };
}
function Oa(e) {
  const t = e.rotation * Math.PI / 180, n = Math.abs(Math.sin(t)), o = Math.abs(Math.cos(t)), r = e.width * o + e.height * n, s = e.width * n + e.height * o, i = e.x + e.width / 2, c = e.y + e.height / 2;
  return {
    x: i - r / 2,
    y: c - s / 2,
    width: r,
    height: s
  };
}
function ed(e) {
  if (e.length === 0) return { x: 0, y: 0, width: 0, height: 0 };
  const t = e.map(Oa), n = Math.min(...t.map((i) => i.x)), o = Math.min(...t.map((i) => i.y)), r = Math.max(...t.map((i) => i.x + i.width)), s = Math.max(...t.map((i) => i.y + i.height));
  return { x: n, y: o, width: r - n, height: s - o };
}
function bm(e, t) {
  const n = e.width ?? 0, o = e.height ?? 0;
  if (!(n > 0) || !(o > 0)) return { width: 300, height: 200 };
  const r = Math.min(t.width / n, t.height / o, 1);
  return {
    width: Math.max(1, Math.round(n * r)),
    height: Math.max(1, Math.round(o * r))
  };
}
function ym(e, t, n, o = !1) {
  const r = n.width / (o ? t.width : Math.max(1, t.width)), s = n.height / (o ? t.height : Math.max(1, t.height)), i = n.x + (e.x + e.width / 2 - t.x) * r, c = n.y + (e.y + e.height / 2 - t.y) * s, l = o ? e.width * r : Math.max(1, e.width * r), d = o ? e.height * s : Math.max(1, e.height * s);
  return {
    x: i - l / 2,
    y: c - d / 2,
    width: l,
    height: d
  };
}
function uc(e) {
  const t = new DataView(new ArrayBuffer(8));
  return t.setFloat64(0, e), t.setBigUint64(0, t.getBigUint64(0) + 1n), t.getFloat64(0);
}
function Aj(e, t, n, o, r, s, i = [e]) {
  if (![e.x, e.y, e.width, e.height, t, o, r].every(Number.isFinite)) return null;
  const c = n.includes("e") ? 1 : n.includes("w") ? -1 : 0, l = n.includes("s") ? 1 : n.includes("n") ? -1 : 0, d = Ru(o, r, -t), f = c * d.x * (s.centre ? 2 : 1), p = l * d.y * (s.centre ? 2 : 1);
  if (f === 0 && p === 0) return { ...e };
  if (!(e.width > 0 && e.height > 0) || i.length === 0 || i.some((C) => !Number.isFinite(C.width) || !Number.isFinite(C.height) || C.width <= 0 || C.height <= 0)) return null;
  const h = 1 + f / e.width, v = 1 + p / e.height;
  if (![h, v].every(Number.isFinite)) return null;
  const g = Math.max(...i.map((C) => Math.min(1, C.width) / C.width)), b = Math.max(...i.map((C) => Math.min(1, C.height) / C.height));
  let w, x;
  if (s.ratio) {
    const C = c && l ? Math.abs(h - 1) >= Math.abs(v - 1) ? h : v : c ? h : v;
    w = x = Math.max(C, g, b);
  } else
    w = c ? Math.max(h, g) : 1, x = l ? Math.max(v, b) : 1;
  for (let C = 0; C < 4; C += 1) {
    const M = i.some((O) => O.width * w < Math.min(1, O.width)), P = i.some((O) => O.height * x < Math.min(1, O.height));
    if (!M && !P) break;
    s.ratio ? w = x = uc(w) : (M && (w = uc(w)), P && (x = uc(x)));
  }
  if (w === 1 && x === 1) return { ...e };
  const N = e.width * w, j = e.height * x, k = Ru(
    s.centre ? 0 : c * (N - e.width) / 2,
    s.centre ? 0 : l * (j - e.height) / 2,
    t
  ), T = {
    x: e.x + e.width / 2 + k.x - N / 2,
    y: e.y + e.height / 2 + k.y - j / 2,
    width: N,
    height: j
  };
  if (t === 0 && (T.x = s.centre || c === 0 ? e.x + (e.width - N) / 2 : c > 0 ? e.x : e.x + e.width - N, T.y = s.centre || l === 0 ? e.y + (e.height - j) / 2 : l > 0 ? e.y : e.y + e.height - j), !Object.values(T).every(Number.isFinite) || N <= 0 || j <= 0) return null;
  const A = T.width / e.width, L = T.height / e.height;
  return i.some((C) => {
    const M = C.width * A, P = C.height * L;
    return !Number.isFinite(M) || !Number.isFinite(P) || M < Math.min(1, C.width) || P < Math.min(1, C.height);
  }) ? null : T;
}
function Dj(e, t) {
  const n = new Set(t), o = (e.layers ?? []).filter((i) => i.visible !== !1), r = o.findIndex((i) => n.has(i.id));
  if (r < 0 || o.slice(r).some((i) => !n.has(i.id))) return null;
  const s = o.slice(r);
  if (s.length !== n.size || s.some((i) => i.clip || (i.effects?.length ?? 0) > 0 || i.blendMode !== void 0 && i.blendMode !== "normal")) return null;
  for (const i of s) {
    if (i.type === "text")
      return null;
    if (i.type === "image") {
      if (i.fit !== "fill") return null;
    } else if (i.type === "shape") {
      const c = i.shape;
      if (i.stroke || typeof i.fill != "string" || typeof c != "object" || c === null || !("kind" in c) || c.kind !== "rect" || "cornerRadius" in c && c.cornerRadius !== 0) return null;
    } else return null;
  }
  return s;
}
function Lj(e, t, n) {
  const o = (e.transform.rotation ?? 0) * Math.PI / 180, r = Math.cos(o), s = Math.sin(o), i = e.transform.flipHorizontal ? -1 : 1, c = e.transform.flipVertical ? -1 : 1, l = (n.width - t.width) / 2, d = (n.height - t.height) / 2, f = n.x - t.x, p = n.y - t.y;
  if (e.type === "text" || e.type === "group") {
    const k = r * i * l - s * c * d, T = s * i * l + r * c * d, A = e.type === "group" && (i < 0 || c < 0), L = [1, 0, 0, 1, f + (A ? 0 : l) - k, p + (A ? 0 : d) - T];
    return L.every(Number.isFinite) ? L : null;
  }
  const h = n.width / t.width, v = n.height / t.height, g = r * r * h + s * s * v, b = r * s * (h - v), w = s * s * h + r * r * v, x = t.x + t.width / 2, N = t.y + t.height / 2, j = [g, b, b, w, n.x + n.width / 2 - g * x - b * N, n.y + n.height / 2 - b * x - w * N];
  return j.every(Number.isFinite) ? j : null;
}
class wm {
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
    } catch (i) {
      s = Promise.reject(i);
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
function zj(e, t, n, o) {
  let r = null;
  const s = (i) => i === e || i === t;
  return e.addEventListener("pointerdown", (i) => {
    if (r) {
      r();
      return;
    }
    if (!s(i.target) || i.button !== 0 || !i.isPrimary || !n()) return;
    i.preventDefault();
    const c = i.target === t, l = t.getBoundingClientRect(), d = { x: i.clientX, y: i.clientY }, f = new AbortController(), p = { signal: f.signal };
    let h;
    const v = () => {
      f.abort(), h?.remove(), r = null;
    };
    r = v;
    const g = (w) => Math.hypot(w.clientX - d.x, w.clientY - d.y) > 3, b = (w) => {
      const x = Math.min(l.right, Math.max(l.left, w.clientX)), N = Math.min(l.bottom, Math.max(l.top, w.clientY));
      return {
        left: Math.min(d.x, x),
        top: Math.min(d.y, N),
        right: Math.max(d.x, x),
        bottom: Math.max(d.y, N)
      };
    };
    window.addEventListener("pointermove", (w) => {
      if (w.pointerId !== i.pointerId || !h && !g(w)) return;
      if (!c || !n()) return v();
      h || (h = document.createElement("div"), h.className = "selection-marquee", t.append(h));
      const x = b(w);
      h.style.left = `${100 * (x.left - l.left) / l.width}%`, h.style.top = `${100 * (x.top - l.top) / l.height}%`, h.style.width = `${100 * (x.right - x.left) / l.width}%`, h.style.height = `${100 * (x.bottom - x.top) / l.height}%`;
    }, p), window.addEventListener("pointerup", (w) => {
      if (w.pointerId !== i.pointerId || (v(), w.button !== 0 || !n())) return;
      if (!h && !g(w)) {
        s(document.elementFromPoint(w.clientX, w.clientY)) && o([], !1);
        return;
      }
      if (!c) return;
      const x = b(w), N = [...t.querySelectorAll(".layer-hitbox")].filter((j) => {
        const k = j.getBoundingClientRect();
        return k.right >= x.left && k.left <= x.right && k.bottom >= x.top && k.top <= x.bottom;
      }).map((j) => j.dataset.id).filter((j) => !!j);
      o(N, i.shiftKey);
    }, p), window.addEventListener("pointercancel", v, p), window.addEventListener("blur", v, p), window.addEventListener("wheel", v, { ...p, capture: !0, passive: !0 }), window.addEventListener("pointerdown", v, { ...p, capture: !0 });
  }), () => r?.();
}
const fc = ["context.duplicate", "context.lock", "context.unlock", "context.bringForward", "context.sendBackward", "context.delete"];
function Oj({ commands: e, protectedLayer: t }) {
  return Me(), /* @__PURE__ */ a.jsx("div", { role: "group", "aria-label": u("editor.selectionTools"), className: "selection-tools float-surface", children: e.map((n) => {
    const o = t && (n.key === "context.lock" || n.key === "context.unlock"), r = u(o ? "layers.protectedMark" : n.key);
    return /* @__PURE__ */ a.jsx(Bo, { label: r, openDelay: 350, withArrow: !0, children: /* @__PURE__ */ a.jsx(
      vn,
      {
        size: 30,
        variant: "subtle",
        color: n.key === "context.delete" ? "red" : "gray",
        "aria-label": r,
        "data-selection-action": n.key,
        disabled: n.disabled,
        onClick: () => n.run(),
        children: /* @__PURE__ */ a.jsx("i", { className: `ph ${o ? "ph-shield-check" : n.icon}`, "aria-hidden": "true" })
      }
    ) }, n.key);
  }) });
}
function $j(e, t, n) {
  let o = 0;
  const r = () => {
    o = 0;
    const c = t.querySelector(".handle-box")?.getBoundingClientRect(), l = e.firstElementChild;
    if (!c || !l) {
      e.hidden = !0;
      return;
    }
    e.hidden = !1;
    const d = t.getBoundingClientRect(), f = n(), p = d.left + f.left, h = d.left + t.clientWidth - f.right, v = d.top + f.top, g = d.top + t.clientHeight - f.bottom, { width: b, height: w } = l.getBoundingClientRect(), x = c.top - w - 46, N = c.bottom + 14, j = x >= v ? x : N;
    if (c.right <= p || c.left >= h || c.bottom <= v || c.top >= g || b > h - p || j + w > g) {
      e.hidden = !0;
      return;
    }
    const k = Math.max(p, Math.min(h - b, (c.left + c.right - b) / 2));
    e.style.left = `${Math.round(k - d.left)}px`, e.style.top = `${Math.round(j - d.top)}px`;
  }, s = () => {
    !o && e.firstElementChild && (o = requestAnimationFrame(r));
  };
  t.addEventListener("scroll", s, { passive: !0 }), window.addEventListener("resize", s);
  let i;
  return {
    reposition: s,
    set(c, l) {
      if (!c.length) {
        e.hidden = !0, i?.(), i = void 0;
        return;
      }
      const d = c.filter((f) => f.kind === "item" && fc.includes(f.key));
      d.sort((f, p) => fc.indexOf(f.key) - fc.indexOf(p.key)), i = We("selection-tools", e, /* @__PURE__ */ a.jsx(Oj, { commands: d, protectedLayer: l })), o || (o = requestAnimationFrame(r));
    }
  };
}
const Fj = 0.1, _j = 8, Bj = [0.125, 0.1768, 0.25, 0.3536, 0.5, 0.7071, 1], Vj = 2048, Hj = 4096, qj = 32;
function $a(e) {
  return Number.isFinite(e) ? Math.min(_j, Math.max(Fj, e)) : 1;
}
function xm(e, t, n = Vj) {
  const o = Math.max(e.width, e.height), r = Bj, s = Number.isFinite(t) && t > 0 ? Math.min(1, t) : 1;
  let i = r.find((c) => c >= s - 1e-9) ?? 1;
  if (Number.isFinite(o) && o > 0 && o * i > n) {
    const c = r.filter((l) => o * l <= n);
    i = c.length > 0 ? c[c.length - 1] : Math.max(1e-4, Math.floor(n / o * 1e4) / 1e4);
  }
  return i;
}
function jm(e, t) {
  return Number.isFinite(t) && t > e * 1.001;
}
function Sm(e, t, n) {
  if (t.width <= 0 || t.height <= 0) return null;
  const o = Math.max(t.left, n.left), r = Math.max(t.top, n.top), s = Math.min(t.left + t.width, n.left + n.width), i = Math.min(t.top + t.height, n.top + n.height);
  if (s <= o || i <= r) return null;
  const c = e.width / t.width, l = e.height / t.height;
  return {
    x: (o - t.left) * c,
    y: (r - t.top) * l,
    width: (s - o) * c,
    height: (i - r) * l
  };
}
function km(e, t, n, o = 0, r = Hj) {
  if (![e.width, e.height, t.x, t.y, t.width, t.height, n].every(Number.isFinite) || e.width <= 0 || e.height <= 0 || t.width <= 0 || t.height <= 0 || n <= 0) return null;
  let s = Math.fround(Math.min(n, qj));
  const i = Math.min(e.width, t.x + t.width) - Math.max(0, t.x), c = Math.min(e.height, t.y + t.height) - Math.max(0, t.y);
  if (i <= 0 || c <= 0) return null;
  const l = Math.max(i, c) * s;
  if (l > r - 2 && (s = Math.fround(s * ((r - 2) / l))), !(s > 0)) return null;
  const d = (b, w, x) => {
    const N = Math.floor(x * s + 1e-9);
    if (N < 1) return null;
    const j = Math.min(N, Math.max(0, Math.floor(b * s + 1e-9))), k = Math.min(N, Math.max(0, Math.ceil((b + w) * s - 1e-9)));
    if (k <= j) return null;
    const T = Math.max(0, Math.floor((r - (k - j)) / 2)), A = Math.max(0, Math.min(Math.round(o), T));
    return { from: Math.max(0, j - A), to: Math.min(N, k + A) };
  }, f = d(t.x, t.width, e.width), p = d(t.y, t.height, e.height);
  if (!f || !p) return null;
  const h = (b, w, x) => {
    const N = b / s;
    let j = (w - b) / s;
    for (let k = 0; k < 8 && N + j > x; k += 1) j *= 1 - 2 ** -52;
    return N + j > x && (j = Math.max(0, x - N) * (1 - 2 ** -40)), { start: N, length: j };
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
function Cm(e, t, n, o = 0) {
  const r = Math.max(0, t.x), s = Math.max(0, t.y), i = Math.min(n.width, t.x + t.width), c = Math.min(n.height, t.y + t.height);
  return e.x <= r + o && e.y <= s + o && e.x + e.w >= i - o && e.y + e.h >= c - o;
}
function td(e, t) {
  const n = e.width >= e.height, o = n ? e.width : e.height, r = Math.max(1, Math.round(o * t)), s = r / o;
  return {
    width: n ? r : e.width * s,
    height: n ? e.height * s : r,
    scale: s
  };
}
function Nm(e, t, n, o) {
  const r = Number.isFinite(o) && o > 0 ? o : 1, s = (d) => Math.floor(d * r + 1e-6) / r, i = (d, f, p, h) => {
    const v = Math.max(0, f - p - h), g = Math.max(0, v - Math.max(0, Math.min(n, v / 2))), b = d + p;
    return { before: Math.max(0, s(b + g) - b), after: s(g) };
  }, c = i(e.left, e.width, t.left, t.right), l = i(e.top, e.height, t.top, t.bottom);
  return { left: c.before, right: c.after, top: l.before, bottom: l.after };
}
function Uj(e, t, n, o) {
  const r = (s, i, c, l, d) => {
    const f = s + l;
    return { min: Math.min(f, s + i - d - c), max: f };
  };
  return {
    left: r(e.left, e.width, t.width, n.left + o.left, n.right + o.right),
    top: r(e.top, e.height, t.height, n.top + o.top, n.bottom + o.bottom)
  };
}
function Wj(e) {
  if (typeof e != "string") return !1;
  const t = /^v?(\d+)\.(\d+)\.(\d+)(?![\d.])/.exec(e.trim());
  if (!t) return !1;
  const [n, o, r] = [Number(t[1]), Number(t[2]), Number(t[3])];
  return n !== 1 ? n > 1 : o !== 16 ? o > 16 : r >= 1;
}
function Kj(e) {
  const t = [137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82];
  if (e.length < 24 || t.some((o, r) => e[r] !== o)) return null;
  const n = (o) => (e[o] << 24 | e[o + 1] << 16 | e[o + 2] << 8 | e[o + 3]) >>> 0;
  return { width: n(16), height: n(20) };
}
function Iu(e, t) {
  return Math.abs(e.width - t.width) <= 1 && Math.abs(e.height - t.height) <= 1;
}
const Gj = "Aa Bb 0123", Xo = /* @__PURE__ */ new Map(), Lc = /* @__PURE__ */ new WeakMap(), zc = /* @__PURE__ */ new WeakSet();
function Yj(e) {
  let t = Xo.get(e);
  if (!t && (t = fr(e).catch((n) => {
    throw Xo.delete(e), n;
  }), Xo.set(e, t), Xo.size > 64)) {
    const n = Xo.keys().next().value;
    n && Xo.delete(n);
  }
  return t;
}
function Oc(e) {
  for (const t of e.querySelectorAll("img[data-font-specimen]")) {
    const n = Lc.get(t);
    n && URL.revokeObjectURL(n), Lc.delete(t), zc.add(t), t.removeAttribute("src");
  }
}
function Xj(e, t, n) {
  const o = window.document.createElement("span");
  o.className = "font-specimen";
  const r = window.document.createElement("img");
  r.className = "font-specimen-image", r.dataset.fontSpecimen = "", r.alt = "", r.setAttribute("aria-hidden", "true");
  const s = window.document.createElement("span");
  s.className = "font-specimen-status", s.hidden = !0, o.append(r, s), e.append(o), Yj(t).then((i) => {
    if (!r.isConnected || zc.has(r)) return;
    const c = URL.createObjectURL(i);
    Lc.set(r, c), r.src = c, s.hidden = !0;
  }).catch(() => {
    !r.isConnected || zc.has(r) || (s.textContent = u(n), s.hidden = !1);
  });
}
function Jj(e) {
  return e.find((t) => t.weight === 400 && t.style === "normal") ?? e.find((t) => t.style === "normal") ?? e[0] ?? null;
}
function Em(e, t, n = Gj) {
  Xj(e, jc(t, n), "fonts.previewUnavailable");
}
function Pm(e, t) {
  return t.filter((n) => n.family === e).sort((n, o) => n.weight - o.weight);
}
let Zj = 0;
function Qj({ host: e, value: t, disabled: n, label: o, onCommit: r }) {
  const s = m.useMemo(() => ({ initialFamily: t, initialDisabled: n }), []);
  return m.useEffect(() => {
    s.setFamily?.(t), s.setDisabled?.(n);
  }, [s, t, n]), s.label = o, /* @__PURE__ */ a.jsx("span", { className: "font-selector", children: /* @__PURE__ */ a.jsx(Tm, { host: e, actions: s, onCommit: r }) });
}
let eS = 0;
function tS(e, t) {
  const n = e.trim().toLowerCase();
  return n ? t.families.find((o) => o.toLowerCase() === n) ?? null : null;
}
function nS({
  family: e,
  face: t,
  active: n,
  selected: o,
  id: r,
  onMouseDown: s
}) {
  const i = m.useRef(null);
  return m.useLayoutEffect(() => {
    const c = i.current;
    if (c)
      return t && Em(c, t), () => Oc(c);
  }, [t]), /* @__PURE__ */ a.jsx("li", { ref: i, id: r, "data-family": e, className: n ? "active" : void 0, "aria-selected": o, onMouseDown: s, children: /* @__PURE__ */ a.jsxs(Re.Option, { value: e, active: n, selected: o, children: [
    /* @__PURE__ */ a.jsx("span", { className: "font-selector-family", children: e }),
    /* @__PURE__ */ a.jsx(X, { component: "span", size: "xs", c: "dimmed", className: "font-selector-faces", children: t ? `${t.style === "italic" ? u("fonts.styleItalic") : u("fonts.styleNormal")} ${we(t.weight)}` : u("fonts.facesUnknown") }),
    !t && /* @__PURE__ */ a.jsx("span", { className: "font-specimen-status", children: u("fonts.previewUnavailable") })
  ] }) });
}
function Tm({
  host: e,
  onCommit: t,
  actions: n
}) {
  Me();
  const [o, r] = m.useState(n.initialFamily), [s, i] = m.useState(!1), [c, l] = m.useState(n.initialDisabled), [d, f] = m.useState(-1), p = m.useRef(null), h = m.useRef(""), v = m.useMemo(() => `font-selector-options-${++eS}`, []), g = zl({
    loop: !0,
    onDropdownClose: () => f(-1)
  }), b = e.store(), w = o.trim().toLowerCase(), x = w ? b.families.filter((C) => C.toLowerCase().includes(w)) : b.families, N = m.useCallback(() => {
    g.closeDropdown(), f(-1);
  }, [g]), j = m.useCallback((C) => {
    h.current = C, r(C), i(!1), N(), p.current?.blur(), t(C);
  }, [N, t]), k = m.useCallback(() => {
    N();
    const C = p.current?.value.trim() ?? "";
    if (!C || C.toLowerCase() === h.current.toLowerCase()) return;
    const M = tS(C, e.store());
    if (!M) {
      i(!0);
      return;
    }
    h.current = M, r(M), i(!1), t(M);
  }, [N, e, t]), T = m.useCallback(() => {
    r(p.current?.value ?? ""), i(!1), f(-1), g.openDropdown();
  }, [g]), A = m.useCallback((C) => {
    p.current = C, C && (C.onfocus = () => An.flushSync(() => T()), C.onblur = k, C.oninput = () => {
      An.flushSync(() => {
        r(C.value), i(!1), f(-1), g.openDropdown();
      });
    }, C.onkeydown = (M) => An.flushSync(() => L(M)));
  }, [n, k, T, L]);
  n.setFamily = (C) => {
    h.current = C, r(C), i(!1);
  }, n.setDisabled = (C) => {
    l(C), C && N();
  };
  function L(C) {
    if (C.key === "ArrowDown" || C.key === "ArrowUp") {
      C.preventDefault(), g.dropdownOpened || g.openDropdown(), x.length && f((M) => {
        const P = C.key === "ArrowDown" ? 1 : -1;
        return (M + P + x.length) % x.length;
      });
      return;
    }
    if (C.key === "Enter" && g.dropdownOpened && d >= 0) {
      const M = x[d];
      M && (C.preventDefault(), j(M));
      return;
    }
    C.key === "Escape" && g.dropdownOpened && (C.preventDefault(), C.stopPropagation(), N());
  }
  return m.useLayoutEffect(() => {
    d < 0 || document.getElementById(`${v}-${d}`)?.scrollIntoView({ block: "nearest" });
  }, [d, v]), /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    /* @__PURE__ */ a.jsxs(
      Re,
      {
        store: g,
        onOptionSubmit: j,
        position: "bottom-start",
        offset: 4,
        withinPortal: !1,
        floatingStrategy: "fixed",
        shadow: "md",
        onDismiss: () => N(),
        children: [
          /* @__PURE__ */ a.jsx(Re.Target, { withKeyboardNavigation: !1, withAriaAttributes: !1, children: /* @__PURE__ */ a.jsx(
            nt,
            {
              ref: A,
              value: o,
              autoComplete: "off",
              disabled: c,
              role: "combobox",
              "aria-autocomplete": "list",
              "aria-label": n.label ?? u("editor.fontFamily"),
              "aria-expanded": g.dropdownOpened,
              "aria-controls": v,
              "aria-activedescendant": d >= 0 ? `${v}-${d}` : void 0,
              onChange: (C) => {
                r(C.currentTarget.value), i(!1), f(-1), g.openDropdown();
              }
            }
          ) }),
          /* @__PURE__ */ a.jsxs(
            Re.Dropdown,
            {
              className: "font-selector-list",
              hidden: !g.dropdownOpened,
              "aria-labelledby": `${v}-heading`,
              children: [
                /* @__PURE__ */ a.jsx(X, { component: "p", size: "xs", fw: 700, c: "dimmed", id: `${v}-heading`, className: "font-selector-heading", "data-i18n": "fonts.selectorHeading", children: u("fonts.selectorHeading") }),
                /* @__PURE__ */ a.jsxs(Re.Options, { id: v, role: "listbox", children: [
                  x.map((C, M) => {
                    const P = Pm(C, b.faces);
                    return /* @__PURE__ */ a.jsx(
                      nS,
                      {
                        id: `${v}-${M}`,
                        family: C,
                        face: Jj(P),
                        active: M === d,
                        selected: M === d,
                        onMouseDown: (O) => {
                          O.preventDefault(), j(C);
                        }
                      },
                      C
                    );
                  }),
                  x.length === 0 && /* @__PURE__ */ a.jsx(Re.Empty, { className: "font-selector-none", children: /* @__PURE__ */ a.jsx(X, { component: "span", size: "xs", c: "dimmed", "data-i18n": "fonts.noFamilyMatches", children: u("fonts.noFamilyMatches") }) })
                ] })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ a.jsx(X, { component: "p", size: "xs", c: "dimmed", className: "font-selector-message", "data-i18n": "fonts.notInstalled", hidden: !s, children: u("fonts.notInstalled") })
  ] });
}
function oS(e, t) {
  const n = window.document.createElement("span");
  n.className = "font-selector";
  const o = {
    initialFamily: "",
    initialDisabled: !1
  }, r = We(
    `font-selector-${++Zj}`,
    n,
    /* @__PURE__ */ a.jsx(Tm, { host: e, onCommit: t, actions: o })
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
const Mu = "Aa Bb 0123";
function Br(e) {
  if (e.length <= 1) return e[0] ?? "";
  const t = Mr();
  return new Intl.ListFormat(t === "pseudo" ? "en" : t, {
    style: "long",
    type: "conjunction"
  }).format(e);
}
function Au(e) {
  const t = e / 1048576;
  return t >= 10 ? `${we(Math.round(t))} MB` : `${we(Math.max(0.1, Math.round(t * 10) / 10))} MB`;
}
const Jo = /* @__PURE__ */ new Map();
function rS(e) {
  let t = Jo.get(e);
  if (!t && (t = fr(e).catch((n) => {
    throw Jo.delete(e), n;
  }), Jo.set(e, t), Jo.size > 64)) {
    const n = Jo.keys().next().value;
    n && Jo.delete(n);
  }
  return t;
}
function Du({
  url: e,
  unavailable: t,
  generation: n
}) {
  const [o, r] = m.useState(""), [s, i] = m.useState(!1);
  return m.useEffect(() => {
    let c = !0, l = "";
    return r(""), i(!1), rS(e).then((d) => {
      c && (l = URL.createObjectURL(d), r(l));
    }).catch(() => {
      c && i(!0);
    }), () => {
      c = !1, l && URL.revokeObjectURL(l);
    };
  }, [e, n]), /* @__PURE__ */ a.jsxs("span", { className: "font-specimen", children: [
    /* @__PURE__ */ a.jsx(
      "img",
      {
        className: "font-specimen-image",
        "data-font-specimen": "",
        src: o || void 0,
        alt: "",
        "aria-hidden": "true"
      }
    ),
    /* @__PURE__ */ a.jsx("span", { className: "font-specimen-status", hidden: !s, children: u(t) })
  ] });
}
function sS({ host: e, controller: t }) {
  const [n, o] = m.useState([]), [r, s] = m.useState([]), [i, c] = m.useState(Mu), [l, d] = m.useState(Mu), [f, p] = m.useState([]), [h, v] = m.useState(null), [g, b] = m.useState(null), [w, x] = m.useState(!1), [N, j] = m.useState(""), [k, T] = m.useState(!1), [A, L] = m.useState(0), [C, M] = m.useState(null), P = Me(), [O, D] = m.useState(!1), F = m.useRef(n), _ = m.useRef(null), V = m.useRef(null), R = m.useRef(void 0);
  F.current = n;
  const E = m.useCallback((W, le) => {
    F.current = W, o(W), s(le), e.fontsChanged({ families: W, faces: le });
  }, [e]), I = m.useCallback(async () => {
    const W = await Dv();
    E([...W.families], [...W.faces]);
  }, [E]);
  m.useLayoutEffect(() => (t.reload = I, t.focusInstall = () => _.current?.focus(), t.hasFamilies = () => F.current.length > 0, t.setVisible = D, () => {
    window.clearTimeout(R.current), t.reload = async () => {
    }, t.focusInstall = () => {
    }, t.hasFamilies = () => !1, t.setVisible = () => {
    };
  }), [t, I]);
  const $ = m.useRef(null), B = m.useCallback(() => ($.current ??= Rf().then((W) => (v(W), W)).catch((W) => {
    throw $.current = null, W;
  }), $.current), []);
  m.useEffect(() => {
    B().catch(() => v(null));
  }, [B]);
  const G = m.useCallback(async () => {
    try {
      const W = await B(), le = W.packs.default ?? [], pe = W.families.filter((me) => le.includes(me.family)).reduce((me, ee) => me + ee.bytes, 0);
      j(le.length ? u("fonts.defaultPackDescription", { names: Br(le), bytes: Au(pe) }) : u("fonts.noDefaultPack")), T(!1);
    } catch (W) {
      j(W instanceof Ze ? u("fonts.packDescribeErrorCode", { error: W.message, code: W.code }) : u("fonts.packDescribeError")), T(!0);
    }
  }, [B]);
  m.useEffect(() => {
    n.length || G();
  }, [n.length, G, P]), m.useEffect(() => {
    if (!O || g) return;
    let W = !0;
    return Lv().then((le) => {
      W && b(le);
    }).catch(() => {
      W && b({});
    }), () => {
      W = !1;
    };
  }, [O, g]);
  const z = m.useCallback(async () => {
    e.project() && await e.refresh();
  }, [e]), Y = m.useCallback(async () => {
    await e.guard(u("fonts.installFonts"), async () => {
      x(!0), e.say(u("fonts.downloadingDefault"));
      try {
        const W = await zd("default");
        await I(), await z(), e.say(u("fonts.installedFamilies", { names: Br(W.families) }));
      } finally {
        x(!1);
      }
    });
  }, [e, z, I]), Q = w || h !== null && (h.packs.default ?? []).length === 0;
  if (m.useEffect(() => {
    zv({
      description: N,
      error: k,
      disabled: Q,
      installing: w,
      install: Y
    });
  }, [N, k, Q, w, Y]), !O) return null;
  const ae = (W) => {
    e.guard(u("fonts.installNamedPack", { pack: W }), async () => {
      try {
        await zd(W), await I(), await z(), e.say(u("fonts.installedNamedPack", { pack: W }));
      } finally {
        L((le) => le + 1);
      }
    });
  }, re = (W) => {
    const le = [...W ?? []];
    V.current && (V.current.value = ""), le.length && e.guard(u("fonts.importFont"), async () => {
      p([]);
      let pe = 0;
      const me = [];
      for (const U of le)
        try {
          const H = await $v(U);
          pe += 1;
          const K = [...new Set(H.imported.map((ne) => ne.family))];
          me.push(K.length ? `${U.name} → ${Br(K)}` : u("fonts.importedFile", { file: U.name }));
        } catch (H) {
          me.push(H instanceof Ze ? `${U.name}: ${H.message} (${H.code})` : `${U.name}: ${String(H)}`);
        }
      p(me), await I(), pe && await z();
      const ee = le.length - pe;
      pe ? e.say(Ke("fonts.importResult", pe, {
        refused: ee ? Ke("fonts.refusedCount", ee) : ""
      })) : e.say(u("fonts.noneImported", { refused: Ke("fonts.refusedCount", ee) }), "error");
    });
  }, ue = (W) => {
    window.confirm(u("fonts.confirmRemove", { family: W })) && e.guard(u("fonts.removeAction", { family: W }), async () => {
      p([]);
      const le = await Ov(W);
      p([Ke("fonts.removedFiles", le.removed, { family: W })]), await I(), await z(), e.say(u("fonts.removedFromStore", { family: W }));
    });
  }, fe = (W) => {
    d(W), window.clearTimeout(R.current), R.current = window.setTimeout(() => {
      const le = W.trim();
      !le || [...le].some((pe) => /[\u0000-\u001f\u007f]/u.test(pe)) || c(le);
    }, 180);
  }, Ne = h ? ["text", "display", "mono", ...Object.keys(h.packs).filter((W) => !["default", "text", "display", "mono"].includes(W)).sort()] : [], te = n.length === 0;
  return /* @__PURE__ */ a.jsxs(he, { gap: "md", "data-testid": "font-manager", children: [
    /* @__PURE__ */ a.jsx(se, { id: "font-empty", "data-testid": "font-empty", hidden: !te, children: /* @__PURE__ */ a.jsxs(he, { gap: "sm", children: [
      /* @__PURE__ */ a.jsx(X, { component: "p", size: "sm", children: u("fonts.noneInstalled") }),
      /* @__PURE__ */ a.jsx(X, { component: "p", className: "font-install-copy", size: "sm", c: "dimmed", children: u("fonts.defaultPackCopy") }),
      /* @__PURE__ */ a.jsx(
        oe,
        {
          id: "install-default",
          "data-testid": "install-default",
          ref: _,
          disabled: Q,
          onClick: () => {
            Y();
          },
          children: /* @__PURE__ */ a.jsxs(he, { gap: 2, children: [
            /* @__PURE__ */ a.jsx("span", { id: "install-default-label", children: w ? u("fonts.installingDefault") : u("fonts.installDefaultPack") }),
            /* @__PURE__ */ a.jsx(X, { id: "install-default-detail", component: "span", size: "xs", c: k ? "red" : void 0, children: N })
          ] })
        }
      )
    ] }) }),
    /* @__PURE__ */ a.jsx(
      nt,
      {
        className: "font-sample-field",
        ref: (W) => {
          W && (W.oninput = () => fe(W.value));
        },
        "data-testid": "font-sample",
        label: u("fonts.customSample"),
        "aria-label": u("fonts.customSample"),
        value: l,
        maxLength: 64,
        hidden: te,
        onChange: (W) => fe(W.currentTarget.value)
      }
    ),
    /* @__PURE__ */ a.jsx("ul", { id: "font-list", "data-testid": "font-list", className: "font-list", hidden: te, children: n.map((W) => {
      const le = r.filter((ee) => ee.family === W), pe = le.map(
        (ee) => `${ee.style === "italic" ? u("fonts.styleItalic") : u("fonts.styleNormal")} ${we(ee.weight)}`
      ).join(", "), me = le.find((ee) => ee.weight === 400 && ee.style === "normal") ?? le.find((ee) => ee.style === "normal") ?? le[0];
      return /* @__PURE__ */ a.jsxs("li", { className: "font-family", "data-family": W, children: [
        /* @__PURE__ */ a.jsxs(je, { className: "font-family-head", justify: "space-between", align: "flex-start", gap: "sm", wrap: "nowrap", children: [
          /* @__PURE__ */ a.jsxs("div", { className: "font-family-text", children: [
            /* @__PURE__ */ a.jsx("strong", { children: W }),
            /* @__PURE__ */ a.jsx("span", { className: "font-faces", children: Ke("fonts.faceCount", le.length, { described: pe }) })
          ] }),
          /* @__PURE__ */ a.jsx(
            oe,
            {
              size: "xs",
              color: "red",
              variant: "subtle",
              className: "small danger-action",
              "data-remove-family": W,
              "data-testid": `remove-font-${W}`,
              "aria-label": u("fonts.removeFamily", { family: W }),
              onClick: () => ue(W),
              children: u("fonts.removeButton")
            }
          )
        ] }),
        me ? /* @__PURE__ */ a.jsx(
          Du,
          {
            url: jc(me, i),
            unavailable: "fonts.previewUnavailable",
            generation: A + P
          }
        ) : /* @__PURE__ */ a.jsx("span", { className: "font-specimen-status", children: u("fonts.previewUnavailable") })
      ] }, W);
    }) }),
    /* @__PURE__ */ a.jsx(
      Ae,
      {
        id: "font-pack-section",
        "data-testid": "font-pack-section",
        className: "font-pack-section",
        hidden: Ne.length === 0,
        value: C,
        onChange: M,
        keepMounted: !0,
        keepMountedMode: "display-none",
        children: /* @__PURE__ */ a.jsxs(Ae.Item, { value: "packs", children: [
          /* @__PURE__ */ a.jsx(Ae.Control, { children: u("fonts.morePacks") }),
          /* @__PURE__ */ a.jsx(Ae.Panel, { children: /* @__PURE__ */ a.jsx(he, { id: "font-pack-options", "data-testid": "font-pack-options", className: "font-pack-options", gap: "sm", children: Ne.map((W) => {
            const le = h?.packs[W] ?? [], pe = le.filter((ee) => !n.includes(ee)), me = h?.families.filter((ee) => pe.includes(ee.family)).reduce((ee, U) => ee + U.bytes, 0) ?? 0;
            return /* @__PURE__ */ a.jsx(
              oe,
              {
                "data-pack": W,
                "data-testid": `font-pack-${W}`,
                className: "font-pack-button",
                variant: "default",
                disabled: pe.length === 0,
                onClick: () => ae(W),
                children: /* @__PURE__ */ a.jsxs(he, { gap: "xs", align: "stretch", children: [
                  /* @__PURE__ */ a.jsx("strong", { children: u("fonts.namedPackTitle", { pack: W }) }),
                  /* @__PURE__ */ a.jsx(X, { component: "span", size: "xs", c: "dimmed", children: pe.length ? u("fonts.namedPackDownload", { names: Br(le), bytes: Au(me) }) : u("fonts.namedPackInstalled", { names: Br(le) }) }),
                  /* @__PURE__ */ a.jsx(je, { gap: "xs", wrap: "wrap", className: "font-pack-samples", children: le.map((ee) => {
                    const U = r.filter((ne) => ne.family === ee).find((ne) => ne.weight === 400 && ne.style === "normal") ?? r.find((ne) => ne.family === ee), H = g?.[ee], K = U ? jc(U) : H ? `/catalogue-specimens/${H.src.replace(/^\.\//u, "")}` : null;
                    return /* @__PURE__ */ a.jsxs("span", { className: "font-pack-family", children: [
                      /* @__PURE__ */ a.jsx(X, { component: "span", size: "xs", fw: 700, className: "font-pack-family-name", children: ee }),
                      K ? /* @__PURE__ */ a.jsx(
                        Du,
                        {
                          url: K,
                          unavailable: U ? "fonts.previewUnavailable" : "fonts.cataloguePreviewUnavailable",
                          generation: A + P
                        }
                      ) : g ? /* @__PURE__ */ a.jsx("span", { className: "font-specimen-status", children: u("fonts.cataloguePreviewUnavailable") }) : null
                    ] }, ee);
                  }) })
                ] })
              },
              W
            );
          }) }) })
        ] })
      }
    ),
    /* @__PURE__ */ a.jsx(
      oe,
      {
        id: "import-font",
        "data-testid": "import-font",
        variant: "default",
        leftSection: /* @__PURE__ */ a.jsx("i", { className: "ph ph-upload-simple", "aria-hidden": "true" }),
        onClick: () => V.current?.click(),
        children: u("fonts.importFile")
      }
    ),
    /* @__PURE__ */ a.jsx(
      "input",
      {
        id: "font-file",
        ref: V,
        type: "file",
        accept: ".ttf,.otf,.ttc,.otc,.woff,.woff2",
        multiple: !0,
        hidden: !0,
        onChange: (W) => re(W.currentTarget.files)
      }
    ),
    /* @__PURE__ */ a.jsx("div", { id: "font-feedback", "data-testid": "font-feedback", className: "font-feedback", "aria-live": "polite", children: f.map((W, le) => /* @__PURE__ */ a.jsx("p", { children: W }, `${le}-${W}`)) })
  ] });
}
function aS(e, t) {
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
  return We("font-manager", t, /* @__PURE__ */ a.jsx(sS, { host: e, controller: n })), n;
}
class iS {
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
const Rm = { size: "1080x1080", width: 1080, height: 1080, label: "common.square" }, Im = { size: "1920x1080", width: 1920, height: 1080, label: "common.landscape" }, Mm = { size: "2480x3508", width: 2480, height: 3508, label: "home.a4" }, Am = { size: "1200x1800", width: 1200, height: 1800, label: "home.poster" }, cS = [
  { id: "square", label: "home.instagram", preset: Rm },
  { id: "slide", label: "home.slide", preset: Im },
  { id: "a4", label: "home.a4", preset: Mm },
  { id: "poster", label: "home.poster", preset: Am },
  { id: "custom", label: "home.custom", preset: null }
], Lu = [
  Rm,
  Im,
  { size: "1080x1350", width: 1080, height: 1350, label: "common.portrait" },
  { size: "1080x1920", width: 1080, height: 1920, label: "common.story" },
  Mm,
  Am
];
function lS({
  host: e,
  controller: t
}) {
  const [n, o] = m.useState(!1), [r, s] = m.useState(""), [i, c] = m.useState(1080), [l, d] = m.useState(1080), [f, p] = m.useState("#ffffff"), [h, v] = m.useState("1080x1080"), [g, b] = m.useState(!1);
  Me(), m.useEffect(() => (t.current = (x = Lu[0]) => {
    s(""), c(x?.width ?? 1080), d(x?.height ?? 1080), p("#ffffff"), v(x?.size ?? ""), o(!0);
  }, () => {
    t.current = null;
  }), [t]);
  async function w(x) {
    x.preventDefault();
    const N = r.trim(), j = Number(i), k = Number(l);
    if (!(!N || !Number.isFinite(j) || !Number.isFinite(k)) && !(j <= 0 || k <= 0 || g)) {
      b(!0);
      try {
        await e.create(N, j, k, f) && o(!1);
      } finally {
        b(!1);
      }
    }
  }
  return /* @__PURE__ */ a.jsx(
    ut,
    {
      id: "new-project-dialog",
      "data-state": n ? "open" : "closed",
      opened: n,
      onClose: () => o(!1),
      title: u("dialogs.newProjectTitle"),
      centered: !0,
      size: "lg",
      children: /* @__PURE__ */ a.jsx("form", { id: "new-project-form", onSubmit: (x) => {
        w(x);
      }, children: /* @__PURE__ */ a.jsxs(he, { gap: "md", children: [
        /* @__PURE__ */ a.jsx(
          nt,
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
        /* @__PURE__ */ a.jsxs(he, { gap: "xs", children: [
          /* @__PURE__ */ a.jsx(X, { fw: 600, children: u("canvas.label") }),
          /* @__PURE__ */ a.jsx(Dn, { id: "canvas-presets", cols: { base: 2, sm: 3 }, children: Lu.map((x) => /* @__PURE__ */ a.jsx(
            oe,
            {
              type: "button",
              "data-size": x.size,
              variant: h === x.size ? "light" : "default",
              onClick: () => {
                c(x.width), d(x.height), v(x.size);
              },
              children: u(x.label)
            },
            x.size
          )) })
        ] }),
        /* @__PURE__ */ a.jsxs(je, { grow: !0, align: "start", children: [
          /* @__PURE__ */ a.jsx(
            gr,
            {
              id: "new-project-width",
              label: u("common.width"),
              value: i,
              onChange: (x) => {
                c(x), v("");
              },
              min: 1,
              allowDecimal: !1,
              required: !0
            }
          ),
          /* @__PURE__ */ a.jsx(
            gr,
            {
              id: "new-project-height",
              label: u("common.height"),
              value: l,
              onChange: (x) => {
                d(x), v("");
              },
              min: 1,
              allowDecimal: !1,
              required: !0
            }
          ),
          /* @__PURE__ */ a.jsx(
            Ps,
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
        /* @__PURE__ */ a.jsxs(je, { justify: "flex-end", children: [
          /* @__PURE__ */ a.jsx(oe, { id: "new-project-cancel", type: "button", variant: "default", onClick: () => o(!1), children: u("common.cancel") }),
          /* @__PURE__ */ a.jsx(oe, { id: "create-project-confirm", type: "submit", loading: g, children: u("dialogs.createProject") })
        ] })
      ] }) })
    }
  );
}
function dS(e) {
  const t = document.getElementById("new-project-dialog-mount");
  if (!t) throw new Error("missing element #new-project-dialog-mount");
  const n = { current: null };
  return We("project-create", t, /* @__PURE__ */ a.jsx(lS, { host: e, controller: n })), { open: (o) => n.current?.(o) };
}
function uS({ controller: e }) {
  const [t, n] = m.useState(null), [o, r] = m.useState(!1);
  Me();
  const [s, i] = m.useState(""), c = m.useRef(null), l = m.useRef(null), d = m.useRef(null), f = m.useCallback(() => {
    r(!1), n(null), i("");
  }, []), p = m.useCallback((v) => {
    v.preventDefault();
    const g = c.current;
    if (!g?.reportValidity()) return;
    const b = g.value.trim();
    if (!b) return;
    const w = t?.submit;
    f(), w?.(b);
  }, [f, t]), h = m.useCallback((v) => {
    n(v), i(""), r(!0);
  }, []);
  return e.open = h, /* @__PURE__ */ a.jsxs(
    ut,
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
        /* @__PURE__ */ a.jsx(X, { component: "p", size: "xs", fw: 600, mb: "xs", style: { letterSpacing: "0.08em" }, children: u("dialogs.documentSetup") }),
        /* @__PURE__ */ a.jsxs(
          "form",
          {
            ref: l,
            onSubmit: p,
            onKeyDown: (v) => {
              v.key === "Enter" && (v.preventDefault(), l.current && d.current && l.current.requestSubmit(d.current));
            },
            children: [
              /* @__PURE__ */ a.jsx(
                nt,
                {
                  id: "name-dialog-input",
                  ref: c,
                  label: /* @__PURE__ */ a.jsx("span", { id: "name-dialog-label", children: t ? u(t.labelKey) : u("common.name") }),
                  value: s,
                  onChange: (v) => i(v.currentTarget.value),
                  autoComplete: "off",
                  maxLength: 80,
                  required: !0,
                  autoFocus: !0
                }
              ),
              /* @__PURE__ */ a.jsxs(Eo, { justify: "flex-end", gap: "sm", mt: "lg", children: [
                /* @__PURE__ */ a.jsx(oe, { type: "button", variant: "default", onClick: f, children: u("common.cancel") }),
                /* @__PURE__ */ a.jsx(oe, { id: "name-dialog-confirm", ref: d, type: "submit", children: t ? u(t.confirmKey) : u("common.save") })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function fS() {
  const e = window.document.createElement("div");
  e.dataset.island = "name-prompt", window.document.body.append(e);
  const t = {};
  We("name-prompt", e, /* @__PURE__ */ a.jsx(uS, { controller: t }));
  const n = t.open;
  if (!n) throw new Error("Mantine name prompt failed to mount");
  return {
    request(o, r, s, i) {
      n({ titleKey: o, labelKey: r, confirmKey: s, submit: i });
    }
  };
}
const pS = {
  chart: "generated.kindChart",
  table: "generated.kindTable",
  qr: "generated.kindQr"
}, Dm = {
  bar: "generated.typeBar",
  column: "generated.typeColumn",
  line: "generated.typeLine",
  area: "generated.typeArea",
  pie: "generated.typePie",
  donut: "generated.typeDonut",
  scatter: "generated.typeScatter"
};
function zu(e) {
  return e === "qr" ? "data" : "csv";
}
function hS({ controller: e }) {
  Me();
  const [t, n] = m.useState(null), [o, r] = m.useState(!1), [s, i] = m.useState("chart"), [c, l] = m.useState("csv"), [d, f] = m.useState("bar"), [p, h] = m.useState(""), [v, g] = m.useState(null), [b, w] = m.useState(""), [x, N] = m.useState(""), [j, k] = m.useState(null), [T, A] = m.useState(!1), L = m.useCallback(() => {
    r(!1), n(null), k(null), A(!1);
  }, []);
  e.open = (D) => {
    n(D), i(D.kind), l(D.mode === "replace" ? "json" : zu(D.kind)), f("bar"), h(""), g(null), w(D.spec), N(""), k(null), A(!1), r(!0);
  };
  const C = async () => {
    if (c === "json") {
      let F;
      try {
        F = JSON.parse(b);
      } catch {
        throw new Error(u("generated.invalidJson"));
      }
      if (!F || typeof F != "object" || Array.isArray(F))
        throw new Error(u("generated.invalidJson"));
      return { spec: { ...F, kind: s } };
    }
    if (c === "data") {
      if (!x) throw new Error(u("generated.dataRequired"));
      return { spec: { kind: "qr", data: x } };
    }
    if (!v) throw new Error(u("generated.fileRequired"));
    const D = await v.text();
    return s === "chart" ? { csv: { kind: "chart", chartType: d, text: D, ...p.trim() ? { title: p.trim() } : {} } } : { csv: { kind: "table", text: D } };
  }, M = async (D) => {
    if (D.preventDefault(), !t || T) return;
    k(null);
    let F;
    try {
      F = await C();
    } catch (_) {
      k(_ instanceof Error ? _.message : String(_));
      return;
    }
    A(!0);
    try {
      await t.submit(F), L();
    } catch (_) {
      A(!1), k(_ instanceof Error ? _.message : String(_));
    }
  }, P = t?.mode === "replace", O = s === "qr" ? [{ value: "data", label: u("generated.sourceData") }, { value: "json", label: u("generated.sourceJson") }] : [{ value: "csv", label: u("generated.sourceCsv") }, { value: "json", label: u("generated.sourceJson") }];
  return /* @__PURE__ */ a.jsx(
    ut,
    {
      id: "generated-dialog",
      "data-state": o ? "open" : "closed",
      opened: o,
      onClose: L,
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
      children: /* @__PURE__ */ a.jsx("form", { onSubmit: (D) => {
        M(D);
      }, children: /* @__PURE__ */ a.jsxs(he, { gap: "sm", children: [
        P ? null : /* @__PURE__ */ a.jsx(
          Do,
          {
            id: "generated-kind",
            fullWidth: !0,
            value: s,
            onChange: (D) => {
              const F = D;
              i(F), l(zu(F)), k(null);
            },
            data: ["chart", "table", "qr"].map((D) => ({ value: D, label: u(pS[D]) }))
          }
        ),
        P ? null : /* @__PURE__ */ a.jsx(
          Do,
          {
            id: "generated-source",
            fullWidth: !0,
            size: "xs",
            value: c,
            onChange: (D) => {
              l(D), k(null);
            },
            data: O
          }
        ),
        c === "csv" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx(
            xi,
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
          s === "chart" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            /* @__PURE__ */ a.jsx(
              fo,
              {
                id: "generated-chart-type",
                label: u("generated.chartType"),
                value: d,
                onChange: (D) => f(D.currentTarget.value),
                data: If.map((D) => ({ value: D, label: u(Dm[D]) }))
              }
            ),
            /* @__PURE__ */ a.jsx(
              nt,
              {
                id: "generated-title",
                label: u("generated.chartTitle"),
                value: p,
                onChange: (D) => h(D.currentTarget.value),
                maxLength: 200
              }
            )
          ] }) : null
        ] }) : null,
        c === "data" ? /* @__PURE__ */ a.jsx(
          nt,
          {
            id: "generated-qr-data",
            label: u("generated.qrData"),
            description: u("generated.qrDataHint"),
            value: x,
            onChange: (D) => N(D.currentTarget.value),
            autoComplete: "off"
          }
        ) : null,
        c === "json" ? /* @__PURE__ */ a.jsx(
          Ao,
          {
            id: "generated-spec",
            label: u("generated.specJson"),
            description: u("generated.specJsonHint"),
            value: b,
            onChange: (D) => w(D.currentTarget.value),
            autosize: !0,
            minRows: 8,
            maxRows: 18,
            styles: { input: { fontFamily: "var(--mantine-font-family-monospace)", fontSize: "0.8rem" } }
          }
        ) : null,
        j ? /* @__PURE__ */ a.jsx(Ns, { id: "generated-error", color: "red", variant: "light", children: j }) : null,
        /* @__PURE__ */ a.jsxs(Eo, { justify: "flex-end", gap: "sm", mt: "sm", children: [
          /* @__PURE__ */ a.jsx(oe, { type: "button", variant: "default", onClick: L, children: u("common.cancel") }),
          /* @__PURE__ */ a.jsx(oe, { id: "generated-confirm", type: "submit", loading: T, children: u(P ? "generated.replaceConfirm" : "generated.insertConfirm") })
        ] })
      ] }) })
    }
  );
}
function mS() {
  const e = window.document.createElement("div");
  e.dataset.island = "generated-dialog", window.document.body.append(e);
  const t = {};
  We("generated-dialog", e, /* @__PURE__ */ a.jsx(hS, { controller: t }));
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
let ko, vr = { phase: "idle" };
const $c = /* @__PURE__ */ new Set();
let ba = null;
const gn = {
  configure(e) {
    ko = e;
  },
  subscribe(e) {
    return $c.add(e), () => {
      $c.delete(e);
    };
  },
  snapshot: () => vr,
  busy: () => vr.phase !== "idle",
  status(e) {
    rn({ status: e });
  },
  cancel() {
    ba?.abort();
  }
};
function rn(e) {
  vr = { ...vr, ...e };
  for (const t of $c) t();
}
function Lm(e) {
  switch (e instanceof Ze ? e.code : "") {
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
async function gS() {
  if (!gn.busy()) {
    rn({ phase: "checking", error: void 0, note: void 0 });
    try {
      const e = await ca("check");
      ko.status(e), rn({ phase: "idle", note: e.newer ? void 0 : "updates.current" });
    } catch (e) {
      rn({ phase: "idle", error: Lm(e) });
    }
  }
}
function zm(e, t, n) {
  const o = t.studio?.restart;
  return !!o && e.requestId === o.requestId && t.current === (o.rolledBack ? e.current : e.target) && e.workspace === n.workspace && e.executable === n.executable && !n.tokenRequired;
}
async function vS(e) {
  const t = Date.now() + 75e3;
  for (; Date.now() < t; ) {
    await new Promise((n) => window.setTimeout(n, 400));
    try {
      const n = async (s) => {
        const i = await fetch(s, { redirect: "error", cache: "no-store", signal: AbortSignal.timeout(2500) });
        if (!i.ok) throw new Error();
        return i.json();
      }, o = await n("/api/update-status");
      if (o.studio?.restart?.requestId !== e.requestId) continue;
      const r = await n("/api/agent-access");
      if (zm(e, o, r)) return !0;
    } catch {
    }
  }
  return !1;
}
async function bS() {
  const e = vr.status;
  if (gn.busy() || !e?.studio?.canInstall || !e.newer || !e.latest) return;
  if (ko.canSave && !ko.canSave()) {
    rn({ phase: "idle", error: "updates.saveFailed", note: void 0 });
    return;
  }
  const t = [...crypto.getRandomValues(new Uint8Array(16))].map((r) => r.toString(16).padStart(2, "0")).join(""), n = new AbortController(), o = ko.failedWrites();
  ba = n, rn({ phase: "downloading", error: void 0, note: void 0 });
  try {
    const r = await Ea(), s = { requestId: t, current: e.current, target: e.latest, workspace: r.workspace, executable: r.executable };
    if ((await ca("install", t, e.latest, n.signal)).phase !== "ready") throw new Error();
    n.signal.throwIfAborted(), ba = null, rn({ phase: "saving" }), await ko.save(s, o), rn({ phase: "restarting" });
    try {
      await ca("restart", t);
    } catch (c) {
      if (c instanceof Ze) throw c;
    }
    if (rn({ phase: "reconnecting" }), await vS(s)) {
      window.location.reload();
      return;
    }
    rn({ phase: "idle", error: "updates.reconnectFailed" });
  } catch (r) {
    await ca("cancel", t).catch(() => {
    }), ko.discard();
    const s = n.signal.aborted;
    rn({
      phase: "idle",
      error: s ? void 0 : vr.phase === "saving" ? "updates.saveFailed" : Lm(r),
      note: s ? "updates.cancelled" : void 0
    });
  } finally {
    ba = null;
  }
}
function yS(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function wS({ controller: e }) {
  const { status: t, phase: n, error: o, note: r } = m.useSyncExternalStore(gn.subscribe, gn.snapshot), s = t?.studio, i = n !== "idle", { colorScheme: c, setColorScheme: l } = Ry(), [d, f] = m.useState(!1), [p, h] = m.useState("settings-agents");
  Me();
  const v = m.useRef(null), g = m.useRef(null), b = m.useRef(null);
  function w(j = "settings-agents", k) {
    h(j), k && (v.current && (v.current.checked = k.follow), g.current && (g.current.value = k.language)), f(!0);
  }
  function x() {
    gn.busy() || f(!1);
  }
  m.useLayoutEffect(() => {
    e.current = { open: w, close: x, isOpen: () => d };
  }), m.useLayoutEffect(() => {
    const j = b.current;
    if (j)
      return Object.defineProperty(j, "open", {
        configurable: !0,
        get: () => d
      }), Object.defineProperty(j, "close", {
        configurable: !0,
        value: (k) => x()
      }), () => {
        delete j.open, delete j.close;
      };
  }, [d]), m.useEffect(() => () => {
    e.current = null;
  }, [e]);
  function N(j) {
    j.preventDefault(), j.nativeEvent.submitter?.value === "cancel" && x();
  }
  return /* @__PURE__ */ a.jsx(ut, { ref: b, id: "settings-dialog", "data-state": d ? "open" : "closed", opened: d, onClose: x, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, keepMountedMode: "display-none", children: /* @__PURE__ */ a.jsx("form", { id: "settings-form", onSubmit: N, children: /* @__PURE__ */ a.jsxs(he, { gap: "md", children: [
    /* @__PURE__ */ a.jsxs(je, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ a.jsxs("div", { children: [
        /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", children: u("settings.preferences") }),
        /* @__PURE__ */ a.jsx(X, { component: "h2", fw: 700, children: u("settings.openButton") })
      ] }),
      /* @__PURE__ */ a.jsx(oe, { id: "settings-close", type: "submit", value: "cancel", variant: "subtle", disabled: i, title: u("common.close"), "aria-label": u("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ a.jsxs(Ae, { value: p, onChange: (j) => {
      i || h(j);
    }, variant: "separated", keepMounted: !0, keepMountedMode: "display-none", children: [
      /* @__PURE__ */ a.jsxs(Ae.Item, { id: "settings-agents", className: "settings-section", value: "settings-agents", children: [
        /* @__PURE__ */ a.jsx(Ae.Control, { children: /* @__PURE__ */ a.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ a.jsx("i", { className: "ph ph-robot", "aria-hidden": "true" }),
          /* @__PURE__ */ a.jsxs(he, { gap: 0, children: [
            /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", children: u("settings.collaboration") }),
            /* @__PURE__ */ a.jsx(X, { id: "settings-agents-heading", fw: 600, children: u("settings.aiAgents") })
          ] })
        ] }) }),
        /* @__PURE__ */ a.jsx(Ae.Panel, { children: /* @__PURE__ */ a.jsxs(he, { gap: "sm", children: [
          /* @__PURE__ */ a.jsx(oe, { id: "agents", type: "button", leftSection: /* @__PURE__ */ a.jsx("i", { className: "ph ph-plugs-connected", "aria-hidden": "true" }), children: u("agents.dialogTitle") }),
          /* @__PURE__ */ a.jsx(un, { id: "setting-follow", ref: v, defaultChecked: !0, label: u("agents.followChanges") }),
          /* @__PURE__ */ a.jsx(X, { size: "sm", c: "dimmed", children: u("agents.followHint") })
        ] }) })
      ] }),
      /* @__PURE__ */ a.jsxs(Ae.Item, { id: "settings-document", className: "settings-section", value: "settings-document", children: [
        /* @__PURE__ */ a.jsx(Ae.Control, { children: /* @__PURE__ */ a.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ a.jsx("i", { className: "ph ph-file", "aria-hidden": "true" }),
          /* @__PURE__ */ a.jsxs(he, { gap: 0, children: [
            /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", children: u("settings.project") }),
            /* @__PURE__ */ a.jsx(X, { id: "settings-document-heading", fw: 600, children: u("settings.projectActions") })
          ] })
        ] }) }),
        /* @__PURE__ */ a.jsx(Ae.Panel, { children: /* @__PURE__ */ a.jsxs(he, { gap: "sm", children: [
          /* @__PURE__ */ a.jsx(oe, { id: "rename-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ a.jsx("i", { className: "ph ph-pencil-simple", "aria-hidden": "true" }), children: u("projects.renameButton") }),
          /* @__PURE__ */ a.jsx(oe, { id: "duplicate-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ a.jsx("i", { className: "ph ph-copy", "aria-hidden": "true" }), children: u("projects.duplicateButton") }),
          /* @__PURE__ */ a.jsx(oe, { id: "reload", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ a.jsx("i", { className: "ph ph-arrows-clockwise", "aria-hidden": "true" }), children: u("projects.reloadButton") }),
          /* @__PURE__ */ a.jsx(oe, { id: "delete-project", type: "button", color: "red", variant: "light", disabled: !0, leftSection: /* @__PURE__ */ a.jsx("i", { className: "ph ph-trash", "aria-hidden": "true" }), children: u("projects.deleteButton") })
        ] }) })
      ] }),
      /* @__PURE__ */ a.jsxs(Ae.Item, { id: "settings-fonts", className: "settings-section", value: "settings-fonts", children: [
        /* @__PURE__ */ a.jsx(Ae.Control, { children: /* @__PURE__ */ a.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ a.jsx("i", { className: "ph ph-text-aa", "aria-hidden": "true" }),
          /* @__PURE__ */ a.jsxs(he, { gap: 0, children: [
            /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", children: u("settings.workspace") }),
            /* @__PURE__ */ a.jsx(X, { id: "settings-fonts-heading", fw: 600, children: u("toolbar.fontsButton") })
          ] })
        ] }) }),
        /* @__PURE__ */ a.jsx(Ae.Panel, { children: /* @__PURE__ */ a.jsxs(he, { gap: "sm", children: [
          /* @__PURE__ */ a.jsx(X, { className: "hint", size: "sm", c: "dimmed", children: u("fonts.settingsHint") }),
          /* @__PURE__ */ a.jsx(oe, { id: "settings-fonts-open", type: "button", variant: "default", leftSection: /* @__PURE__ */ a.jsx("i", { className: "ph ph-arrow-square-out", "aria-hidden": "true" }), children: u("fonts.openTools") })
        ] }) })
      ] }),
      /* @__PURE__ */ a.jsxs(Ae.Item, { id: "settings-application", className: "settings-section", value: "settings-application", children: [
        /* @__PURE__ */ a.jsx(Ae.Control, { children: /* @__PURE__ */ a.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ a.jsx("i", { className: "ph ph-gear-six", "aria-hidden": "true" }),
          /* @__PURE__ */ a.jsxs(he, { gap: 0, children: [
            /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", children: u("settings.application") }),
            /* @__PURE__ */ a.jsx(X, { id: "settings-application-heading", fw: 600, children: u("settings.updatesControl") })
          ] })
        ] }) }),
        /* @__PURE__ */ a.jsx(Ae.Panel, { children: /* @__PURE__ */ a.jsxs(he, { gap: "sm", children: [
          /* @__PURE__ */ a.jsx(fo, { id: "setting-language", ref: g, label: /* @__PURE__ */ a.jsx("span", { "data-i18n": "settings.languageLabel", children: u("settings.languageLabel") }), defaultValue: "en", data: [
            { value: "en", label: u("settings.languageEnglish") },
            { value: "fr", label: u("settings.languageFrench") },
            { value: "de", label: u("settings.languageGerman") }
          ] }),
          /* @__PURE__ */ a.jsx(
            Gt.Wrapper,
            {
              id: "setting-appearance-wrapper",
              label: u("settings.appearance"),
              labelElement: "div",
              labelProps: { id: "setting-appearance-label" },
              children: /* @__PURE__ */ a.jsx(
                Do,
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
          /* @__PURE__ */ a.jsxs(he, { id: "setting-program", gap: 2, children: [
            /* @__PURE__ */ a.jsxs(X, { size: "sm", children: [
              /* @__PURE__ */ a.jsx("span", { "data-i18n": "settings.version", children: u("settings.version") }),
              " ",
              /* @__PURE__ */ a.jsx("code", { id: "setting-version" })
            ] }),
            /* @__PURE__ */ a.jsxs(X, { size: "sm", children: [
              /* @__PURE__ */ a.jsx("span", { "data-i18n": "settings.executable", children: u("settings.executable") }),
              " ",
              /* @__PURE__ */ a.jsx("code", { id: "setting-executable", style: { wordBreak: "break-all" } })
            ] })
          ] }),
          /* @__PURE__ */ a.jsx(oe, { id: "shutdown", type: "button", color: "red", variant: "light", hidden: !0, leftSection: /* @__PURE__ */ a.jsx("i", { className: "ph ph-power", "aria-hidden": "true" }), children: u("app.stop") })
        ] }) })
      ] }),
      /* @__PURE__ */ a.jsxs(Ae.Item, { id: "settings-updates", className: "settings-section", value: "settings-updates", children: [
        /* @__PURE__ */ a.jsx(Ae.Control, { children: /* @__PURE__ */ a.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ a.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
          /* @__PURE__ */ a.jsx(X, { fw: 600, children: u("updates.title") })
        ] }) }),
        /* @__PURE__ */ a.jsx(Ae.Panel, { children: /* @__PURE__ */ a.jsxs(he, { gap: "sm", "aria-busy": i, children: [
          /* @__PURE__ */ a.jsxs(je, { gap: "lg", children: [
            /* @__PURE__ */ a.jsxs(he, { gap: 0, children: [
              /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", children: u("updates.installed") }),
              /* @__PURE__ */ a.jsx(X, { fw: 600, id: "update-installed", children: t?.current ?? "—" })
            ] }),
            /* @__PURE__ */ a.jsxs(he, { gap: 0, children: [
              /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", children: u("updates.available") }),
              /* @__PURE__ */ a.jsx(X, { fw: 600, id: "update-available", children: t?.latest ?? u("updates.unknown") })
            ] }),
            /* @__PURE__ */ a.jsxs(he, { gap: 0, children: [
              /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", children: u("updates.installation") }),
              /* @__PURE__ */ a.jsx(X, { fw: 600, id: "update-owner", children: s ? u(`updates.owner.${s.owner}`) : u("updates.owner.hosted") })
            ] })
          ] }),
          s?.owner === "managed" && /* @__PURE__ */ a.jsx(X, { size: "sm", children: u("updates.managed", { manager: s.manager ?? "" }) }),
          s?.owner === "repair" && /* @__PURE__ */ a.jsx(X, { size: "sm", children: u("updates.repair") }),
          !s && /* @__PURE__ */ a.jsx(X, { size: "sm", children: u("updates.unavailable") }),
          s?.canInstall && t?.newer && /* @__PURE__ */ a.jsx(X, { size: "sm", children: u("updates.explain") }),
          /* @__PURE__ */ a.jsxs(je, { gap: "xs", children: [
            /* @__PURE__ */ a.jsx(
              oe,
              {
                id: "update-check-now",
                type: "button",
                variant: "default",
                disabled: !s || i,
                onClick: () => {
                  gS();
                },
                children: u("updates.checkNow")
              }
            ),
            s?.canInstall && t?.newer && /* @__PURE__ */ a.jsx(
              oe,
              {
                id: "update-restart",
                type: "button",
                disabled: i,
                onClick: () => {
                  bS();
                },
                children: u("updates.install")
              }
            ),
            n === "downloading" && /* @__PURE__ */ a.jsx(
              oe,
              {
                type: "button",
                variant: "subtle",
                id: "update-cancel",
                onClick: gn.cancel,
                children: u("common.cancel")
              }
            )
          ] }),
          /* @__PURE__ */ a.jsxs(je, { gap: "xs", "aria-live": "polite", hidden: !i && !o && !r, children: [
            i && /* @__PURE__ */ a.jsx(Qf, { size: "xs" }),
            /* @__PURE__ */ a.jsx(X, { id: "update-note", size: "sm", role: o ? "alert" : "status", c: o ? "red" : void 0, children: i ? u(`updates.phase.${n}`) : o ? u(o) : r ? u(r) : "" })
          ] }),
          /* @__PURE__ */ a.jsx(
            un,
            {
              id: "setting-update-check",
              disabled: i,
              label: u("updates.dailyCheckSetting"),
              description: u("updates.schedule")
            }
          )
        ] }) })
      ] })
    ] })
  ] }) }) });
}
function xS() {
  const e = yS("settings-dialog-mount"), t = { current: null };
  return We("settings", e, /* @__PURE__ */ a.jsx(wS, { controller: t })), {
    open: (n, o) => t.current?.open(n, o),
    close: () => t.current?.close(),
    isOpen: () => t.current?.isOpen() ?? !1
  };
}
const cs = "assemblash-restart-v1";
function jS(e) {
  const t = JSON.stringify(e);
  if (sessionStorage.setItem(cs, t), sessionStorage.getItem(cs) !== t) throw new Error("could not save the view");
}
function SS() {
  const e = `${cs}.probe`;
  try {
    sessionStorage.setItem(e, "1");
    const t = sessionStorage.getItem(e) === "1";
    return sessionStorage.removeItem(e), t;
  } catch {
    return !1;
  }
}
function Om() {
  try {
    sessionStorage.removeItem(cs);
  } catch {
  }
}
async function kS() {
  try {
    const e = sessionStorage.getItem(cs);
    if (!e) return null;
    const t = JSON.parse(e);
    if (!t.identity || !Array.isArray(t.tabs) || !Array.isArray(t.runs)) return null;
    const [n, o] = await Promise.all([Mf(), Ea()]);
    if (!zm(t.identity, n, o)) return null;
    for (const r of t.tabs)
      if (!Array.isArray(r.selection) || !r.selection.every((s) => typeof s == "string") || typeof r.layerQuery != "string" || !["history", "properties", "activity", "layers"].includes(r.activeDock) || r.pageCanvases !== void 0 && !(Array.isArray(r.pageCanvases) && r.pageCanvases.every(Array.isArray)) || r.pan && (!Number.isFinite(r.pan.x) || !Number.isFinite(r.pan.y)) || r.zoom !== null && !Number.isFinite(r.zoom) || r.template && (!Array.isArray(r.template.batch) || !Array.isArray(r.template.values) || !r.template.values.every((s) => Array.isArray(s) && s.every((i) => typeof i == "string")))) return null;
    return { view: t, rolledBack: n.studio?.restart?.rolledBack ?? !1 };
  } catch {
    return null;
  }
}
function CS(e, t) {
  const n = new Set(t), o = e.filter((i) => !n.has(i)), r = e.findIndex((i) => n.has(i)), s = r < 0 ? o.length : e.slice(0, r).filter((i) => !n.has(i)).length;
  return [...o.slice(0, s), ...t, ...o.slice(s)];
}
const br = 64;
class NS {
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
    if (this.entries.length >= br) throw new RangeError(`at most ${br} tabs`);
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
    const o = this.entries.findIndex((i) => i.id === t);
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
    const n = t.map((r) => this.find(r)).filter((r, s, i) => r !== null && i.indexOf(r) === s), o = this.entries.filter((r) => !n.includes(r));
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
function nd(e) {
  const t = { projects: [], active: null };
  if (!e || typeof e != "object" || Array.isArray(e)) return t;
  const n = e.projects;
  if (!Array.isArray(n)) return t;
  const o = [];
  for (const s of n)
    if (!(typeof s != "string" || s.length === 0 || o.includes(s)) && (o.push(s), o.length === br))
      break;
  const r = e.active;
  return {
    projects: o,
    active: typeof r == "string" && o.includes(r) ? r : o[0] ?? null
  };
}
function ES(e, t) {
  const n = t.trim().toLocaleLowerCase();
  return e.filter((o) => !n || o.toLocaleLowerCase().includes(n));
}
function PS(e, t, n = br) {
  if (e.length === 0) return { kind: "empty" };
  const o = e.filter((r) => !t.includes(r));
  return t.length + o.length > n ? { kind: "tooMany", count: e.length, max: n } : { kind: "open", pages: [...e], toOpen: o, order: CS(t, e) };
}
const pc = {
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
function TS({ host: e, controller: t, boundary: n }) {
  const [o, r] = m.useState({
    projects: [],
    query: "",
    currentProject: null,
    unreadable: []
  }), [s, i] = m.useState(""), c = m.useRef(""), [l, d] = m.useState(u("projects.searchPlaceholder")), [f, p] = m.useState(!1), [h, v] = m.useState(-1), [g, b] = m.useState(t.pageSets), w = Me(), x = m.useRef(null), N = m.useRef(!1), j = m.useRef(void 0), k = m.useRef(o);
  k.current = o, m.useEffect(() => (t.setProjects = (E) => {
    if (k.current = E, r(E), v(-1), !E.query) {
      const I = E.currentProject ? E.projects.find(($) => $.id === E.currentProject) : void 0;
      d(I?.name ?? I?.id ?? (E.projects.length ? u("projects.searchPlaceholder") : u("projects.none")));
    }
  }, t.setCurrentProject = (E) => {
    const I = k.current, $ = { ...I, currentProject: E };
    k.current = $, r($);
    const B = E ? I.projects.find((G) => G.id === E) : void 0;
    d(B?.name ?? B?.id ?? (I.projects.length ? u("projects.searchPlaceholder") : u("projects.none")));
  }, t.setPageSets = (E) => b(E), b(t.pageSets), t.focus = () => x.current?.focus(), t.setOpen = (E) => {
    p((I) => {
      const $ = E ?? !I;
      return $ && !I && (N.current = !0), $;
    }), E === !1 && v(-1);
  }, () => {
    window.clearTimeout(j.current), t.setProjects = () => {
    }, t.setCurrentProject = () => {
    }, t.setPageSets = () => {
    }, t.focus = () => {
    }, t.setOpen = () => {
    };
  }), [t]), m.useEffect(() => {
    e.openChanged?.(f), f && N.current && x.current?.focus(), N.current = !1;
  }, [f]), m.useEffect(() => {
    if (s) return;
    const E = o.currentProject ? o.projects.find((I) => I.id === o.currentProject) : void 0;
    d(E?.name ?? E?.id ?? (o.projects.length ? u("projects.searchPlaceholder") : u("projects.none")));
  }, [w]), m.useEffect(() => {
    const E = (I) => {
      (!(I.target instanceof Node) || !n.contains(I.target)) && (p(!1), v(-1));
    };
    return document.addEventListener("pointerdown", E), () => document.removeEventListener("pointerdown", E);
  }, [n]);
  function T(E) {
    p(E), E || v(-1);
  }
  function A(E) {
    const I = { ...k.current, currentProject: E.id };
    k.current = I, r(I), d(E.name ?? E.id), c.current = "", i(""), x.current && (x.current.value = ""), x.current?.blur(), T(!1), e.openProject(E.id);
  }
  function L(E) {
    c.current = E, i(E), window.clearTimeout(j.current), j.current = window.setTimeout(() => e.search(E.trim()), 150);
  }
  function C(E) {
    c.current = "", i(""), x.current && (x.current.value = ""), x.current?.blur(), T(!1), e.openPageSet(E);
  }
  const M = ES(g, s), P = o.projects.length + M.length, O = (E) => E < o.projects.length ? `project-option-${E}` : `page-set-option-${E - o.projects.length}`;
  function D(E) {
    if (f || T(!0), P === 0) return;
    const I = E > 0 ? 0 : P - 1, $ = h < 0 ? I : Math.max(0, Math.min(P - 1, h + E));
    v($), window.requestAnimationFrame(() => {
      document.getElementById(O($))?.scrollIntoView({ block: "nearest" });
    });
  }
  const F = s.trim().toLocaleLowerCase(), _ = o.unreadable.filter((E) => !F || E.id.toLocaleLowerCase().includes(F)), V = o.projects.length === 0 && M.length === 0 && _.length === 0 ? o.query ? u("projects.noMatching") : u("projects.none") : "", R = f && h >= 0 && h < P ? O(h) : void 0;
  return /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    /* @__PURE__ */ a.jsx("i", { className: "ph ph-magnifying-glass", "aria-hidden": "true" }),
    /* @__PURE__ */ a.jsx(
      nt,
      {
        id: "project-search",
        "data-current-project": o.currentProject ?? "",
        ref: x,
        type: "search",
        autoComplete: "off",
        defaultValue: "",
        placeholder: l,
        "aria-label": u("projects.searchPlaceholder"),
        "aria-controls": "project-options",
        "aria-expanded": f,
        "aria-autocomplete": "list",
        "aria-activedescendant": R,
        role: "combobox",
        onChange: (E) => L(E.currentTarget.value),
        onFocus: () => T(!0),
        onKeyDown: (E) => {
          if (E.key === "ArrowDown" || E.key === "ArrowUp") {
            E.preventDefault(), D(E.key === "ArrowDown" ? 1 : -1);
            return;
          }
          if (E.key === "Escape") {
            T(!1);
            return;
          }
          if (E.key !== "Enter") return;
          const I = x.current?.value ?? c.current;
          I !== c.current && (c.current = I, i(I));
          const $ = h >= o.projects.length ? M[h - o.projects.length] : void 0;
          if ($) {
            E.preventDefault(), C($);
            return;
          }
          const B = o.projects[h], G = I.trim().toLocaleLowerCase(), Y = o.projects.find(
            (Q) => Q.id.toLocaleLowerCase() === G || (Q.name ?? Q.id).toLocaleLowerCase() === G
          ) ?? B;
          Y && (E.preventDefault(), A(Y));
        }
      }
    ),
    /* @__PURE__ */ a.jsx(
      oe,
      {
        id: "project-picker-toggle",
        className: "project-picker-toggle",
        type: "button",
        variant: "subtle",
        "aria-label": u("projects.showButton"),
        "aria-controls": "project-options",
        "aria-expanded": f,
        onClick: () => {
          const E = !f;
          E && (N.current = !0), T(E);
        },
        children: /* @__PURE__ */ a.jsx("i", { className: "ph ph-caret-down", "aria-hidden": "true" })
      }
    ),
    /* @__PURE__ */ a.jsxs(
      "div",
      {
        id: "project-options",
        className: "project-options",
        role: "listbox",
        "aria-label": u("projects.optionsLabel"),
        hidden: !f,
        children: [
          f && o.projects.map((E, I) => /* @__PURE__ */ a.jsxs(
            oe,
            {
              id: `project-option-${I}`,
              className: `project-option${I === h ? " active" : ""}`,
              styles: pc,
              type: "button",
              variant: "subtle",
              title: E.name ?? E.id,
              "data-project-id": E.id,
              role: "option",
              "aria-selected": E.id === o.currentProject,
              onClick: () => A(E),
              children: [
                /* @__PURE__ */ a.jsx("strong", { children: E.name ?? E.id }),
                /* @__PURE__ */ a.jsx(
                  "span",
                  {
                    className: "project-option-count",
                    "data-i18n-count": "projects.layerCount",
                    "data-count": String(E.layers),
                    children: Ke("projects.layerCount", E.layers)
                  }
                )
              ]
            },
            E.id
          )),
          f && _.map((E) => /* @__PURE__ */ a.jsxs(
            oe,
            {
              className: "project-option project-option-unreadable",
              styles: pc,
              type: "button",
              variant: "subtle",
              disabled: !0,
              title: E.reason,
              "data-unreadable-project": E.id,
              role: "option",
              "aria-disabled": "true",
              "aria-selected": !1,
              children: [
                /* @__PURE__ */ a.jsx("strong", { children: E.id }),
                /* @__PURE__ */ a.jsx("span", { className: "project-option-count", children: u("projects.unreadable") })
              ]
            },
            `unreadable:${E.id}`
          )),
          f && M.length > 0 ? /* @__PURE__ */ a.jsx("p", { className: "project-options-heading", role: "presentation", children: u("pageSets.heading") }) : null,
          f && M.map((E, I) => /* @__PURE__ */ a.jsxs(
            oe,
            {
              id: `page-set-option-${I}`,
              className: `project-option page-set-option${o.projects.length + I === h ? " active" : ""}`,
              styles: pc,
              type: "button",
              variant: "subtle",
              title: u("pageSets.openLabel", { set: E }),
              "data-page-set": E,
              role: "option",
              "aria-selected": !1,
              onClick: () => C(E),
              children: [
                /* @__PURE__ */ a.jsxs("strong", { children: [
                  /* @__PURE__ */ a.jsx("i", { className: "ph ph-files", "aria-hidden": "true" }),
                  " ",
                  E
                ] }),
                /* @__PURE__ */ a.jsx("span", { className: "project-option-count", children: u("pageSets.option") })
              ]
            },
            `set:${E}`
          )),
          f && V ? /* @__PURE__ */ a.jsx("p", { className: "project-options-empty", children: V }) : null
        ]
      }
    )
  ] });
}
function RS(e, t) {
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
  }, o = We(
    "project-picker",
    t,
    /* @__PURE__ */ a.jsx(
      TS,
      {
        host: e,
        controller: n,
        boundary: t.closest(".project-control") ?? t
      }
    )
  );
  function r(s, i, c, l = []) {
    n.setProjects({ projects: s, query: i, currentProject: c, unreadable: l });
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
function IS(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Ou(e) {
  return e.kind ?? "text";
}
const MS = 384;
function AS({ host: e, projectController: t }) {
  const [n, o] = m.useState([]), [r, s] = m.useState(() => /* @__PURE__ */ new Map()), [i, c] = m.useState([]), [l, d] = m.useState(""), [f, p] = m.useState([]), [h, v] = m.useState(!1), [g, b] = m.useState(!1);
  Me();
  const [w, x] = m.useState(null), N = m.useRef([]), j = m.useRef(h);
  j.current = h;
  const k = m.useRef(null), T = m.useRef(null);
  function A() {
    for (const R of N.current) URL.revokeObjectURL(R);
    N.current = [];
  }
  function L() {
    const R = {};
    for (const E of n) {
      const I = r.get(E.name);
      I && (R[E.name] = I);
    }
    return R;
  }
  function C(R, E) {
    s((I) => new Map(I).set(R, E));
  }
  async function M(R, E) {
    A(), p([]);
    const I = E.previews;
    if (I && I.length === E.variants.length) {
      p(E.variants.map((B, G) => ({ variant: B, url: I[G] ?? "" })));
      return;
    }
    const $ = await Promise.all(E.variants.map(async (B) => {
      const G = await ns(Pa(R, B.name));
      return N.current.push(G), { variant: B, url: G };
    }));
    p($);
  }
  async function P(R) {
    await e.guard(u("templates.downloadButton"), async () => {
      const E = e.project();
      if (!E) return;
      const I = URL.createObjectURL(await fr(Pa(E, R))), $ = document.createElement("a");
      $.href = I, $.download = `${R}.png`, $.click(), setTimeout(() => URL.revokeObjectURL(I), 1e3);
    });
  }
  async function O(R, E) {
    await e.guard(R, async () => {
      const I = e.project();
      if (!I) return;
      const $ = await _v(I, E, 1, MS);
      await M(I, $), e.say(Ke("templates.renderedCount", $.variants.length, {
        what: R,
        version: we($.templateVersion)
      }));
    });
  }
  async function D(R = null) {
    const E = e.project();
    if (s(/* @__PURE__ */ new Map()), c([]), d(""), A(), p([]), !E) {
      o([]), j.current = !1, v(!1);
      return;
    }
    const I = await Fv(E), $ = I.isTemplate ? I.slots : [];
    o($), j.current = $.length > 0, v($.length > 0);
    const B = /* @__PURE__ */ new Map();
    for (const G of $)
      Ou(G) === "color" && B.set(G.name, "#000000");
    if (R) {
      for (const [G, z] of R.values)
        $.some((Y) => Y.name === G) && B.set(G, z);
      c([...R.batch]), d(R.variantName);
    }
    s(B);
  }
  m.useLayoutEffect(() => {
    t.current = {
      projectChanged: D,
      draft: () => ({ values: new Map(r), batch: [...i], variantName: l }),
      setOpen: b,
      isVisible: () => j.current
    };
  }), m.useEffect(() => () => {
    t.current = null, A();
  }, [t]);
  async function F(R) {
    const E = R.currentTarget.files?.[0];
    R.currentTarget.value = "", E && await e.guard(u("templates.loadValues"), async () => {
      if (E.name.toLowerCase().endsWith(".csv")) {
        const B = e.project();
        if (!B) return;
        const G = await Bv(B, await E.text());
        c(G), e.say(Ke("templates.loadedVariants", G.length, { file: E.name }));
        return;
      }
      const I = JSON.parse(await E.text());
      if (!Array.isArray(I)) throw new Error(u("templates.expectedArray"));
      const $ = [];
      for (const B of I) {
        const G = B;
        if (typeof G.name != "string") throw new Error(u("templates.missingName"));
        const z = {};
        for (const [Y, Q] of Object.entries(G.values ?? {})) z[Y] = String(Q);
        $.push({ name: G.name, values: z });
      }
      c($), e.say(Ke("templates.loadedVariants", $.length, { file: E.name }));
    });
  }
  async function _(R) {
    const E = R.currentTarget.files?.[0];
    R.currentTarget.value = "";
    const I = w;
    if (x(null), !E || !I) return;
    const $ = e.project();
    $ && await e.guard(u("templates.importImage"), async () => {
      const B = await ti($, null, E);
      C(I, B.asset.id), await e.refresh(), s((G) => new Map(G)), e.say(u("templates.importedImage", { file: E.name, slot: I }));
    });
  }
  const V = e.document()?.assets ?? [];
  return /* @__PURE__ */ a.jsxs(he, { component: "section", id: "templates", className: g ? "templates open" : "templates", hidden: !h, gap: "md", "aria-label": u("templates.drawerLabel"), children: [
    /* @__PURE__ */ a.jsxs(je, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ a.jsxs("div", { children: [
        /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", children: u("templates.workspace") }),
        /* @__PURE__ */ a.jsx(X, { component: "h2", fw: 700, children: u("templates.buildVariants") })
      ] }),
      /* @__PURE__ */ a.jsx(oe, { id: "templates-close", type: "button", variant: "subtle", title: u("templates.close"), "aria-label": u("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ a.jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 18rem), 1fr))", gap: "var(--mantine-spacing-md)" }, children: [
      /* @__PURE__ */ a.jsxs(he, { gap: "sm", children: [
        /* @__PURE__ */ a.jsx(X, { component: "h3", fw: 600, children: u("templates.fillSlots") }),
        /* @__PURE__ */ a.jsx(he, { id: "slot-form", gap: "sm", children: n.map((R) => {
          const E = Ou(R), I = r.get(R.name) ?? (E === "color" ? "#000000" : "");
          return /* @__PURE__ */ a.jsxs(he, { gap: 4, "data-slot": R.name, children: [
            E === "image" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
              /* @__PURE__ */ a.jsx(ar, { label: `${R.name}${R.required ? " *" : ""}`, title: R.description ?? void 0, "data-slot": R.name, value: r.get(R.name) ?? "", onChange: ($) => C(R.name, $ ?? ""), data: [{ value: "", label: u(V.length ? "templates.leaveAsIs" : "templates.noImages") }, ...V.map(($) => ({ value: $.id, label: $.path }))] }),
              /* @__PURE__ */ a.jsx(oe, { type: "button", size: "xs", variant: "default", onClick: () => {
                x(R.name), k.current?.click();
              }, children: u("templates.importButton") })
            ] }) : E === "color" ? /* @__PURE__ */ a.jsx(nt, { type: "color", label: `${R.name}${R.required ? " *" : ""}`, title: R.description ?? void 0, "data-slot": R.name, value: I, onChange: ($) => C(R.name, $.currentTarget.value) }) : /* @__PURE__ */ a.jsx(nt, { label: `${R.name}${R.required ? " *" : ""}`, title: R.description ?? void 0, "data-slot": R.name, value: I, onChange: ($) => C(R.name, $.currentTarget.value) }),
            R.description && /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", children: R.description })
          ] }, R.name);
        }) }),
        /* @__PURE__ */ a.jsx("input", { ref: k, id: "slot-image-file", type: "file", accept: "image/*,.svg", hidden: !0, onChange: (R) => {
          _(R);
        } }),
        /* @__PURE__ */ a.jsxs(je, { align: "end", wrap: "wrap", children: [
          /* @__PURE__ */ a.jsx(oe, { id: "preview-variant", type: "button", onClick: () => {
            O(u("templates.preview"), [{ name: "preview", values: L() }]);
          }, children: u("templates.preview") }),
          /* @__PURE__ */ a.jsx(nt, { id: "variant-name", label: u("templates.variantName"), value: l, onChange: (R) => d(R.currentTarget.value) }),
          /* @__PURE__ */ a.jsx(oe, { id: "add-variant", type: "button", variant: "default", onClick: () => {
            const R = l.trim();
            if (!R) {
              e.say(u("templates.variantNameRequired"), "error");
              return;
            }
            c((E) => [...E, { name: R, values: L() }]), d(""), e.say(u("templates.addedToBatch", { name: R }));
          }, children: u("templates.addToBatch") })
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs(he, { gap: "sm", children: [
        /* @__PURE__ */ a.jsx(X, { component: "h3", fw: 600, children: u("templates.batch") }),
        /* @__PURE__ */ a.jsx(he, { component: "ol", id: "variant-rows", gap: "xs", m: 0, p: 0, children: i.map((R, E) => /* @__PURE__ */ a.jsx(Ut, { component: "li", withBorder: !0, p: "xs", children: /* @__PURE__ */ a.jsxs(je, { justify: "space-between", align: "flex-start", wrap: "nowrap", children: [
          /* @__PURE__ */ a.jsxs(he, { gap: 2, style: { minWidth: 0 }, children: [
            /* @__PURE__ */ a.jsx(X, { fw: 600, children: R.name }),
            /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", children: Object.entries(R.values).map(([I, $]) => `${I}=${$}`).join("  ") })
          ] }),
          /* @__PURE__ */ a.jsx(oe, { type: "button", size: "xs", variant: "subtle", onClick: () => c((I) => I.filter(($, B) => B !== E)), children: u("templates.removeButton") })
        ] }) }, `${E}-${R.name}`)) }),
        /* @__PURE__ */ a.jsx("input", { ref: T, id: "values-file", type: "file", accept: "application/json,.json,text/csv,.csv", hidden: !0, onChange: (R) => {
          F(R);
        } }),
        /* @__PURE__ */ a.jsxs(je, { wrap: "wrap", children: [
          /* @__PURE__ */ a.jsx(oe, { id: "load-values", type: "button", variant: "default", onClick: () => T.current?.click(), children: u("templates.loadJson") }),
          /* @__PURE__ */ a.jsx(oe, { id: "render-batch", type: "button", disabled: !i.length, onClick: () => {
            O(u("templates.renderBatch"), i);
          }, children: i.length ? Ke("templates.renderVariants", i.length) : u("templates.renderBatch") }),
          /* @__PURE__ */ a.jsx(oe, { id: "clear-batch", type: "button", variant: "default", disabled: !i.length, onClick: () => c([]), children: u("templates.clear") })
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs(he, { gap: "sm", children: [
        /* @__PURE__ */ a.jsx(X, { component: "h3", fw: 600, children: u("templates.renderedVariants") }),
        /* @__PURE__ */ a.jsx("div", { id: "gallery", style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(12rem, 1fr))", gap: "var(--mantine-spacing-sm)" }, children: f.map(({ variant: R, url: E }) => /* @__PURE__ */ a.jsxs(Ut, { component: "figure", withBorder: !0, p: "sm", m: 0, children: [
          /* @__PURE__ */ a.jsx("img", { src: E, alt: u("templates.variantAlt", { name: R.name }), decoding: "async", style: { display: "block", width: "100%", height: "auto" } }),
          /* @__PURE__ */ a.jsxs(he, { component: "figcaption", gap: 4, mt: "sm", children: [
            /* @__PURE__ */ a.jsx(X, { component: "strong", children: R.name }),
            /* @__PURE__ */ a.jsx(X, { size: "xs", children: u("templates.bytesSize", { width: we(R.width), height: we(R.height), bytes: we(R.bytes) }) }),
            /* @__PURE__ */ a.jsx(X, { component: "code", size: "xs", title: R.hash, children: R.hash.replace(/^sha256:/, "").slice(0, 12) }),
            /* @__PURE__ */ a.jsx(oe, { type: "button", variant: "default", size: "xs", onClick: () => {
              P(R.name);
            }, children: u("templates.downloadButton") })
          ] })
        ] }, `${R.name}-${R.hash}`)) })
      ] })
    ] })
  ] });
}
function DS(e) {
  const t = IS("templates-mantine-mount"), n = { current: null };
  return We("templates", t, /* @__PURE__ */ a.jsx(AS, { host: e, projectController: n })), {
    projectChanged: async (o) => {
      await n.current?.projectChanged(o);
    },
    draft: () => n.current?.draft() ?? { values: /* @__PURE__ */ new Map(), batch: [], variantName: "" },
    setOpen: (o) => n.current?.setOpen(o),
    isVisible: () => n.current?.isVisible() ?? !1
  };
}
function $u(e, t) {
  return !!(e?.group && t?.group && e.group.set === t.group.set);
}
const hc = "application/x-assemblash-tab";
function LS({ images: e, id: t, revision: n }) {
  const o = m.useRef(null);
  return m.useEffect(() => {
    if (n !== null && o.current)
      return e.watch(o.current, t, `${Vv(t)}?view=tab`);
  }, [e, t, n]), /* @__PURE__ */ a.jsx("span", { className: "project-tab-thumb", "aria-hidden": "true", children: /* @__PURE__ */ a.jsx("img", { ref: o, alt: "", "data-tab-thumbnail": t, draggable: !1 }) });
}
function zS({ host: e, bind: t }) {
  Me();
  const [n, o] = m.useState([]), [r, s] = m.useState(null), i = m.useRef(null), c = m.useRef(null);
  m.useEffect(() => {
    t(o);
  }, [t]), m.useEffect(() => {
    const g = i.current;
    g && (i.current = null, c.current?.querySelector(`[data-tab-id="${CSS.escape(g)}"]`)?.focus());
  }, [n]);
  const l = n.find((g) => g.active)?.id ?? null;
  if (m.useEffect(() => {
    l !== null && c.current?.querySelector(`[data-tab-id="${CSS.escape(l)}"]`)?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [l, n.length]), n.length === 0) return null;
  const d = n.some((g) => g.active), f = (g) => {
    const b = n[(g + n.length) % n.length];
    b && c.current?.querySelector(`[data-tab-id="${CSS.escape(b.id)}"]`)?.focus();
  }, p = (g, b, w) => {
    const x = g.key === "ArrowLeft" ? -1 : g.key === "ArrowRight" ? 1 : 0;
    if ((x !== 0 || ["Home", "End", "Delete"].includes(g.key)) && g.stopPropagation(), x !== 0 && g.altKey && g.shiftKey) {
      g.preventDefault(), i.current = w.id, e.move(w.id, b + x);
      return;
    }
    x !== 0 ? (g.preventDefault(), f(b + x)) : g.key === "Home" || g.key === "End" ? (g.preventDefault(), f(g.key === "Home" ? 0 : n.length - 1)) : g.key === "Delete" && (g.preventDefault(), e.close(w.id));
  }, h = (g, b) => {
    g.button === 1 && (g.preventDefault(), e.close(b));
  }, v = (g, b) => {
    const w = g.currentTarget.getBoundingClientRect();
    return g.clientX > w.left + w.width / 2 ? b + 1 : b;
  };
  return /* @__PURE__ */ a.jsx(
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
        const w = g.group, x = !!w && !$u(n[b - 1], g), N = !!w && !$u(g, n[b + 1]), j = w ? u("tabs.page", { page: w.page, count: w.count, set: w.set }) : "", k = [g.name, j, g.changed ? u("tabs.changed") : ""].filter(Boolean).join(" — ");
        return /* @__PURE__ */ a.jsxs(
          "div",
          {
            className: "project-tab",
            "data-active": g.active || void 0,
            "data-changed": g.changed || void 0,
            "data-page-set": w?.set,
            "data-page-number": w?.page,
            "data-group-start": x || void 0,
            "data-group-end": N || void 0,
            "data-drop": r === b ? "before" : r === b + 1 && b === n.length - 1 ? "after" : void 0,
            draggable: !0,
            onDragStart: (T) => {
              T.dataTransfer.setData(hc, g.id), T.dataTransfer.effectAllowed = "move";
            },
            onDragOver: (T) => {
              T.dataTransfer.types.includes(hc) && (T.preventDefault(), T.dataTransfer.dropEffect = "move", s(v(T, b)));
            },
            onDrop: (T) => {
              const A = T.dataTransfer.getData(hc);
              if (s(null), !A) return;
              T.preventDefault();
              const L = n.findIndex((M) => M.id === A);
              let C = v(T, b);
              L >= 0 && L < C && (C -= 1), e.move(A, C);
            },
            onDragEnd: () => s(null),
            children: [
              x && w ? /* @__PURE__ */ a.jsxs("span", { className: "project-tab-group-label", "data-group-label": w.set, title: u("tabs.groupLabel", { set: w.set }), children: [
                /* @__PURE__ */ a.jsx("i", { className: "ph ph-files", "aria-hidden": "true" }),
                w.set
              ] }) : null,
              /* @__PURE__ */ a.jsxs(
                bn,
                {
                  className: "project-tab-button",
                  role: "tab",
                  id: `project-tab-${g.id}`,
                  "data-tab-id": g.id,
                  "aria-selected": g.active,
                  tabIndex: g.active || !d && b === 0 ? 0 : -1,
                  title: k,
                  onClick: () => e.activate(g.id),
                  onAuxClick: (T) => h(T, g.id),
                  onMouseDown: (T) => {
                    T.button === 1 && T.preventDefault();
                  },
                  onKeyDown: (T) => p(T, b, g),
                  children: [
                    w && /* @__PURE__ */ a.jsx("span", { className: "project-tab-page", "data-tab-page": w.page, "aria-hidden": "true", children: w.page }),
                    /* @__PURE__ */ a.jsx(LS, { id: g.id, revision: g.revision, images: e.images }),
                    /* @__PURE__ */ a.jsx("span", { className: "project-tab-name", children: g.name }),
                    j ? /* @__PURE__ */ a.jsx("span", { className: "sr-only", children: `, ${j}` }) : null,
                    g.changed ? /* @__PURE__ */ a.jsx("span", { className: "project-tab-marker", "data-tab-marker": g.id, role: "img", "aria-label": u("tabs.changed") }) : null
                  ]
                }
              ),
              /* @__PURE__ */ a.jsx(
                ii,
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
function OS(e, t) {
  let n = [], o = null;
  const r = (s) => {
    o = s, s(n);
  };
  return We("project-tabs", t, /* @__PURE__ */ a.jsx(zS, { host: e, bind: r })), {
    setTabs(s) {
      n = s, o?.(s);
    }
  };
}
const Fc = (e) => e.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase();
function $S(e) {
  return e.map((t) => ({
    item: t,
    text: Fc(t.label),
    extra: Fc(`${t.group} ${t.keywords ?? ""}`)
  }));
}
function Fu(e, t) {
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
function FS(e, t, n = 60) {
  const o = Fc(t.trim()).split(/\s+/).filter(Boolean);
  if (!o.length) return e.slice(0, n).map((s) => s.item);
  const r = [];
  for (const { item: s, text: i, extra: c } of e) {
    let l = 0;
    for (const d of o)
      if (l += Math.min(Fu(i, d), 4 + Fu(c, d)), !Number.isFinite(l)) break;
    Number.isFinite(l) && r.push({ item: s, rank: l });
  }
  return r.sort((s, i) => s.rank - i.rank).slice(0, n).map((s) => s.item);
}
function _S(e) {
  return e === "canvas" ? u("shortcuts.canvasOnly") : e === "tabs" ? u("shortcuts.inTabs") : e === "tree" ? u("shortcuts.inTree") : e === "text" ? u("shortcuts.inText") : "";
}
function BS() {
  return /* @__PURE__ */ a.jsxs(he, { gap: "sm", id: "shortcut-list", children: [
    Af.map(({ id: e, label: t, bindings: n }) => /* @__PURE__ */ a.jsxs(je, { gap: "xs", justify: "space-between", className: "shortcut-row", children: [
      /* @__PURE__ */ a.jsx(X, { size: "sm", children: u(t) }),
      /* @__PURE__ */ a.jsx(je, { gap: 4, children: n.map(({ keys: o, scope: r }) => /* @__PURE__ */ a.jsxs("span", { className: "shortcut-binding", children: [
        _S(r),
        " ",
        /* @__PURE__ */ a.jsx(ao, { size: "sm", children: Od(o) })
      ] }, o)) })
    ] }, e)),
    /* @__PURE__ */ a.jsx(X, { size: "sm", children: u("canvas.resizeHelp") }),
    /* @__PURE__ */ a.jsx(X, { size: "sm", children: u("properties.scrub") }),
    /* @__PURE__ */ a.jsxs(je, { justify: "space-between", children: [
      /* @__PURE__ */ a.jsx(X, { size: "sm", children: u("canvas.zoomLabel") }),
      /* @__PURE__ */ a.jsxs(ao, { size: "sm", children: [
        Od("Mod"),
        " + ",
        u("shortcuts.wheel")
      ] })
    ] })
  ] });
}
function VS({ commands: e, choose: t }) {
  const [n, o] = m.useState(""), [r, s] = m.useState(0), i = m.useRef(null), c = m.useMemo(() => $S(e), [e]), l = m.useMemo(() => FS(c, n), [c, n]);
  return m.useLayoutEffect(() => {
    i.current?.children[r]?.scrollIntoView({ block: "nearest" });
  }, [r, l]), /* @__PURE__ */ a.jsxs(he, { gap: "sm", children: [
    /* @__PURE__ */ a.jsx(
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
        "aria-activedescendant": l[r] ? `command-option-${r}` : void 0,
        "aria-label": u("commands.title"),
        placeholder: u("commands.placeholder"),
        leftSection: /* @__PURE__ */ a.jsx("i", { className: "ph ph-magnifying-glass", "aria-hidden": "true" }),
        onChange: (d) => {
          o(d.currentTarget.value), s(0);
        },
        onKeyDown: (d) => {
          d.nativeEvent.isComposing || !l.length || (d.key === "ArrowUp" || d.key === "ArrowDown" ? (d.preventDefault(), s((r + (d.key === "ArrowUp" ? -1 : 1) + l.length) % l.length)) : d.key === "Enter" && l[r] && (d.preventDefault(), t(l[r])));
        }
      }
    ),
    /* @__PURE__ */ a.jsx("div", { id: "command-results", ref: i, role: "listbox", "aria-label": u("commands.title"), children: l.map((d, f) => /* @__PURE__ */ a.jsxs(
      bn,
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
          /* @__PURE__ */ a.jsx("i", { className: `ph ${d.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ a.jsx(X, { component: "span", size: "sm", truncate: !0, title: d.label, children: d.label }),
          /* @__PURE__ */ a.jsx(X, { component: "span", size: "xs", c: "dimmed", truncate: !0, children: d.group }),
          d.hint && /* @__PURE__ */ a.jsx(ao, { size: "xs", children: d.hint })
        ]
      },
      d.id
    )) }),
    !l.length && /* @__PURE__ */ a.jsx(X, { role: "status", size: "sm", c: "dimmed", children: u("commands.empty") }),
    /* @__PURE__ */ a.jsxs(je, { gap: "xs", justify: "flex-end", children: [
      /* @__PURE__ */ a.jsx(ao, { children: "↵" }),
      /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", children: u("commands.choose") }),
      /* @__PURE__ */ a.jsx(ao, { children: "Esc" }),
      /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", children: u("common.close") })
    ] })
  ] });
}
function HS(e) {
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
    const i = () => n(null);
    return /* @__PURE__ */ a.jsx(
      ut,
      {
        opened: r !== null,
        onClose: i,
        size: "lg",
        id: "command-dialog",
        transitionProps: { duration: 0 },
        title: u(r === "shortcuts" ? "shortcuts.title" : "commands.title"),
        closeButtonProps: { "aria-label": u("common.close") },
        children: r === "shortcuts" ? /* @__PURE__ */ a.jsx(BS, {}) : r && /* @__PURE__ */ a.jsx(VS, { commands: r, choose: (c) => {
          i(), requestAnimationFrame(() => c.run());
        } })
      }
    );
  }
  return We("command-palette", e, /* @__PURE__ */ a.jsx(o, {})), {
    isOpen: () => t,
    open: (r) => n(r),
    shortcuts: () => n("shortcuts")
  };
}
const ls = (e) => /* @__PURE__ */ a.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" }), _u = {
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
function $m({ kind: e, operation: t }) {
  return e === "undone" ? u("activity.undone") : e === "redone" ? u("activity.redone") : e === "batchApplied" ? u("activity.batch") : t && Object.hasOwn(_u, t) ? u(_u[t]) : u("activity.changed");
}
function Fm(e) {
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
function qS() {
  Me();
  const e = Df("agents");
  return e.length === 0 ? null : /* @__PURE__ */ a.jsxs("section", { className: "activity-presence", children: [
    /* @__PURE__ */ a.jsx("strong", { children: Ke("agents.connected", e.length) }),
    /* @__PURE__ */ a.jsx("ul", { children: e.map(({ name: t, tool: n }, o) => /* @__PURE__ */ a.jsxs("li", { children: [
      ls(n ? "pulse" : "robot"),
      /* @__PURE__ */ a.jsx("bdi", { title: t, children: t || u("activity.agent") }),
      n && /* @__PURE__ */ a.jsx("bdi", { className: "activity-tool", title: n, children: n })
    ] }, o)) })
  ] });
}
function _m(e) {
  const t = e === "pseudo" ? "en" : e;
  return {
    short: new Intl.DateTimeFormat(t, { timeStyle: "medium" }),
    full: new Intl.DateTimeFormat(t, { dateStyle: "medium", timeStyle: "medium" })
  };
}
const US = m.memo(function({ entry: t, workspace: n, dates: o, onAction: r }) {
  Me();
  const s = m.useId(), i = t.source === "cli" ? "cli" : t.actor.kind, c = Fm(i), l = i === "human" && t.actor.detail === "reference UI" ? null : t.actor.detail, d = t.recordedAt ? new Date(t.recordedAt) : null, f = t.layerName || t.layerId, p = t.actor.kind === "agent" && (t.kind === "applied" || t.kind === "batchApplied"), h = f && u("activity.focus", { layer: f });
  return /* @__PURE__ */ a.jsxs(
    "li",
    {
      className: "activity-row",
      "data-actor": i,
      "data-project": t.project,
      "data-transaction": t.transaction,
      children: [
        /* @__PURE__ */ a.jsxs("div", { className: "activity-byline", children: [
          /* @__PURE__ */ a.jsx("span", { className: "activity-badge", children: c }),
          i === "cli" && t.actor.kind === "agent" && /* @__PURE__ */ a.jsx("span", { className: "activity-badge", children: u("activity.agent") }),
          l && l !== c && /* @__PURE__ */ a.jsx("bdi", { className: "activity-name", title: l, children: l }),
          d && Number.isFinite(d.valueOf()) && /* @__PURE__ */ a.jsx("time", { dateTime: d.toISOString(), title: o.full.format(d), children: o.short.format(d) })
        ] }),
        n && /* @__PURE__ */ a.jsx("bdi", { className: "activity-project", title: t.project, children: t.projectName || t.project }),
        /* @__PURE__ */ a.jsx("strong", { className: "activity-operation", children: $m(t) }),
        t.layerId && h && /* @__PURE__ */ a.jsx(
          oe,
          {
            className: "activity-focus",
            type: "button",
            size: "compact-xs",
            color: "gray",
            variant: "subtle",
            title: t.canFocus ? h : u("activity.layerMissing"),
            "aria-label": h,
            disabled: !t.canFocus,
            leftSection: ls("crosshair"),
            onClick: () => {
              r?.(), $d().focus(t);
            },
            children: /* @__PURE__ */ a.jsx("bdi", { children: f })
          }
        ),
        p && /* @__PURE__ */ a.jsxs("div", { className: "activity-revert", children: [
          /* @__PURE__ */ a.jsx(
            oe,
            {
              className: "activity-undo",
              type: "button",
              size: "compact-xs",
              variant: "default",
              disabled: !t.canUndo,
              "aria-describedby": t.canUndo ? void 0 : s,
              leftSection: ls("arrow-counter-clockwise"),
              onClick: () => {
                r?.(), $d().undo(t);
              },
              children: u("activity.undo")
            }
          ),
          !t.canUndo && /* @__PURE__ */ a.jsx("small", { id: s, children: u(t.canUndo === void 0 ? "activity.unsupported" : "activity.laterChanges") })
        ] })
      ]
    }
  );
});
function Bm({ scope: e, onAction: t }) {
  Me();
  const n = Df(e), o = Mr(), r = m.useMemo(() => _m(o), [o]);
  return /* @__PURE__ */ a.jsxs("div", { className: "activity-view", children: [
    /* @__PURE__ */ a.jsx(qS, {}),
    n.length === 0 ? /* @__PURE__ */ a.jsxs("p", { className: "activity-empty", children: [
      ls("pulse"),
      u(e === "workspace" ? "activity.emptyWorkspace" : "activity.emptyProject")
    ] }) : /* @__PURE__ */ a.jsx("ol", { className: "activity-feed", "aria-label": u(e === "workspace" ? "activity.workspace" : "activity.tab"), children: n.map((s) => /* @__PURE__ */ a.jsx(
      US,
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
function WS() {
  Me();
  const [e, t] = m.useState(!1), n = m.useCallback(() => t(!1), []);
  return /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    /* @__PURE__ */ a.jsx(
      oe,
      {
        id: "home-activity-toggle",
        type: "button",
        variant: "default",
        leftSection: ls("pulse"),
        "aria-haspopup": "dialog",
        "aria-expanded": e,
        onClick: () => t(!0),
        children: u("activity.tab")
      }
    ),
    /* @__PURE__ */ a.jsx(
      ut,
      {
        opened: e,
        onClose: n,
        title: u("activity.workspace"),
        closeButtonProps: { "aria-label": u("common.close") },
        size: "sm",
        centered: !0,
        children: e && /* @__PURE__ */ a.jsx("div", { id: "home-activity", children: /* @__PURE__ */ a.jsx(Bm, { scope: "workspace", onAction: n }) })
      }
    )
  ] });
}
const io = (e) => /* @__PURE__ */ a.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" });
function ds(e) {
  return e.name ?? (e.type === "text" ? e.text : e.type) ?? e.type;
}
function KS(e) {
  return e.type === "shape" ? { rect: "ph-square", ellipse: "ph-circle", line: "ph-line-segment", path: "ph-bezier-curve" }[cl(e) ?? ""] ?? "ph-shapes" : { text: "ph-text-t", image: "ph-image", svg: "ph-pen-nib", group: "ph-stack" }[e.type] ?? "ph-square";
}
function GS({ layer: e, offset: t, source: n }) {
  const o = m.useRef(null), r = m.useRef(n);
  r.current = n;
  const s = n && Hv(e) ? qv(e, n, t) : null, [i, c] = m.useState(!1), [l, d] = m.useState(() => s ? Fd(s) : null);
  return m.useEffect(() => {
    if (!o.current || typeof IntersectionObserver > "u") return;
    const f = new IntersectionObserver((p) => c(p.some((h) => h.isIntersecting)));
    return f.observe(o.current), () => f.disconnect();
  }, []), m.useEffect(() => {
    if (!s) {
      d(null);
      return;
    }
    const f = Fd(s);
    if (f) {
      d(f);
      return;
    }
    if (!i) return;
    const p = n.project;
    return Uv(p, s, () => {
      const h = r.current;
      return h && h.project === p ? Wv(e, h, t) : null;
    }, d);
  }, [s, i]), /* @__PURE__ */ a.jsxs(se, { ref: o, className: "layer-icon", "data-thumbnail": l ? "" : void 0, children: [
    io(KS(e)),
    l ? /* @__PURE__ */ a.jsx("img", { className: "layer-thumb", src: l, alt: "", draggable: !1 }) : null
  ] });
}
function ra({ name: e, label: t }) {
  return /* @__PURE__ */ a.jsx("span", { className: "layer-mark", role: "img", title: u(t), "aria-label": u(t), children: io(e) });
}
function YS({ layer: e, finish: t }) {
  const n = m.useRef(null), o = m.useRef(!1);
  m.useEffect(() => {
    n.current?.focus(), n.current?.select();
  }, []);
  const r = (s) => {
    o.current || (o.current = !0, t(s ? n.current?.value.trim() ?? "" : null));
  };
  return /* @__PURE__ */ a.jsx(
    nt,
    {
      ref: n,
      size: "xs",
      autoFocus: !0,
      defaultValue: ds(e),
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
function XS({ layer: e, depth: t, parent: n, offset: o, inheritedGuard: r, snapshot: s, commands: i, elementProps: c, renaming: l, startRename: d, finishRename: f, expanded: p, hasChildren: h, toggleExpanded: v }) {
  const [g, b] = m.useState(!1), [w, x] = m.useState(!1), N = m.useRef(null);
  m.useEffect(() => () => {
    N.current && clearTimeout(N.current.timer);
  }, []);
  const j = s.selectedIds.includes(e.id), k = !r && os(e), T = r || !!Ta(e), A = !r && !e.protected && !e.readOnly, L = (M, P) => {
    j || i.select(e.id, !1), i.contextMenu?.(e.id, M, P);
  }, C = () => {
    N.current && clearTimeout(N.current.timer);
  };
  return /* @__PURE__ */ a.jsx(
    se,
    {
      ...c,
      className: `${c.className} layer${j ? " selected" : ""}${T ? " guarded" : ""}${e.visible === !1 ? " hidden-layer" : ""}${g ? " dragging" : ""}${w ? " drop-target" : ""}`,
      "data-id": e.id,
      "data-type": e.type,
      "data-parent": n ?? "",
      style: { ...c.style, "--layer-depth": t },
      draggable: k,
      onClick: (M) => {
        if (N.current?.fired) {
          N.current = null;
          return;
        }
        c.onClick(M), i.select(e.id, M.shiftKey || M.ctrlKey || M.metaKey);
      },
      onContextMenu: (M) => {
        M.preventDefault(), L(M.clientX, M.clientY);
      },
      onPointerDown: (M) => {
        if (M.pointerType !== "touch" || !i.contextMenu) return;
        C();
        const P = M.clientX, O = M.clientY;
        N.current = { x: P, y: O, fired: !1, timer: setTimeout(() => {
          N.current && (N.current.fired = !0), L(P, O);
        }, 450) };
      },
      onPointerMove: (M) => {
        N.current && Math.hypot(M.clientX - N.current.x, M.clientY - N.current.y) > 8 && C();
      },
      onPointerUp: C,
      onPointerCancel: C,
      onDragStart: (M) => {
        M.dataTransfer.setData("text/plain", e.id), b(!0);
      },
      onDragEnd: () => {
        b(!1), x(!1);
      },
      onDragOver: (M) => {
        M.preventDefault(), x(!0);
      },
      onDragLeave: () => x(!1),
      onDrop: (M) => {
        M.preventDefault(), x(!1);
        const P = M.dataTransfer.getData("text/plain");
        if (!P || P === e.id || !s.document) return;
        const O = Ue(ze(s.document)), D = n ? O.find((V) => V.layer.id === n)?.layer : null, F = D?.type === "group" ? D.children ?? [] : ze(s.document), _ = Math.max(0, F.findIndex((V) => V.id === e.id) + 1);
        i.reorder(P, e.id, e.type === "group" ? { at: "in", parent: e.id } : n ? { at: "in", parent: n, index: _ } : { at: "root", index: _ });
      },
      children: /* @__PURE__ */ a.jsxs(je, { gap: 6, wrap: "nowrap", children: [
        h ? /* @__PURE__ */ a.jsx(
          vn,
          {
            className: "layer-control layer-caret",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-layer-toggle": e.id,
            title: u(p ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-label": u(p ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-expanded": p,
            onClick: (M) => {
              M.stopPropagation(), v();
            },
            children: io(p ? "ph-caret-down" : "ph-caret-right")
          }
        ) : /* @__PURE__ */ a.jsx("span", { className: "layer-caret", "aria-hidden": "true" }),
        /* @__PURE__ */ a.jsx(GS, { layer: e, offset: o, source: s.thumbnails ?? null }),
        /* @__PURE__ */ a.jsx(se, { style: { flex: 1, minWidth: 0 }, children: l ? /* @__PURE__ */ a.jsx(YS, { layer: e, finish: (M) => {
          f(), M !== null && M !== (e.name ?? "") && i.rename(e.id, M);
        } }) : /* @__PURE__ */ a.jsx(
          X,
          {
            component: "span",
            className: "name",
            size: "sm",
            truncate: !0,
            title: Ta(e) ?? u("layers.renameHint"),
            onDoubleClick: (M) => {
              M.stopPropagation(), k && d();
            },
            children: ds(e)
          }
        ) }),
        /* @__PURE__ */ a.jsx("span", { className: "layer-slot", children: A ? /* @__PURE__ */ a.jsx(
          vn,
          {
            className: "layer-control layer-lock",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-on": e.locked ? "" : void 0,
            title: u(e.locked ? "layers.unlock" : "layers.lock"),
            "aria-label": u(e.locked ? "layers.unlock" : "layers.lock"),
            "aria-pressed": !!e.locked,
            onClick: (M) => {
              M.stopPropagation(), i.toggleLocked(e.id);
            },
            children: io(e.locked ? "ph-lock" : "ph-lock-open")
          }
        ) : e.protected ? /* @__PURE__ */ a.jsx(ra, { name: "ph-shield-check", label: "layers.protectedMark" }) : e.readOnly ? /* @__PURE__ */ a.jsx(ra, { name: "ph-shield", label: "layers.readOnlyMark" }) : e.locked ? /* @__PURE__ */ a.jsx(ra, { name: "ph-lock", label: "layers.lockedMark" }) : null }),
        /* @__PURE__ */ a.jsx("span", { className: "layer-slot", children: k ? /* @__PURE__ */ a.jsx(
          vn,
          {
            className: "layer-control layer-eye",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-on": e.visible === !1 ? "" : void 0,
            title: u(e.visible === !1 ? "layers.show" : "layers.hide"),
            "aria-label": u(e.visible === !1 ? "layers.show" : "layers.hide"),
            onClick: (M) => {
              M.stopPropagation(), i.toggleVisibility(e.id);
            },
            children: io(e.visible === !1 ? "ph-eye-slash" : "ph-eye")
          }
        ) : e.visible === !1 ? /* @__PURE__ */ a.jsx(ra, { name: "ph-eye-slash", label: "layers.hiddenMark" }) : null })
      ] })
    }
  );
}
function JS({ snapshot: e, commands: t }) {
  Me();
  const [n, o] = m.useState(null), [r, s] = m.useState({}), i = e.document ? ze(e.document) : [], c = m.useMemo(() => {
    const p = e.query.trim().toLowerCase(), h = (b) => ds(b).toLowerCase().includes(p) || b.type === "group" && (b.children ?? []).some(h), v = (b, w) => {
      const x = b.transform;
      return w && !x.rotation && !x.flipHorizontal && !x.flipVertical ? { x: w.x + x.x, y: w.y + x.y } : null;
    }, g = (b, w, x, N) => [...b].reverse().filter((j) => !p || h(j)).map((j) => ({
      value: j.id,
      label: ds(j),
      layer: j,
      parent: w,
      guarded: x,
      offset: N,
      ...j.type === "group" ? { children: g(j.children ?? [], j.id, x || !os(j), v(j, N)) } : {}
    }));
    return g(e.document ? ze(e.document) : [], null, !1, { x: 0, y: 0 });
  }, [e.document, e.query]), l = m.useMemo(() => {
    const p = /* @__PURE__ */ new Map(), h = (v) => {
      for (const g of v)
        p.set(g.value, g), g.children && h(g.children);
    };
    return h(c), p;
  }, [c]), d = m.useMemo(() => Object.fromEntries([...l.keys()].map((p) => [p, r[p] ?? !0])), [l, r]), f = am({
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
  return c.length ? /* @__PURE__ */ a.jsx(
    Li,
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
        if (v && (p.key === "F2" && (p.preventDefault(), p.stopPropagation(), !v.guarded && os(v.layer) && o(v.value)), (p.key === "Enter" || p.key === " ") && (p.preventDefault(), p.stopPropagation(), t.select(v.value, p.shiftKey || p.ctrlKey || p.metaKey)), p.key === "F10" && p.shiftKey)) {
          p.preventDefault(), p.stopPropagation(), e.selectedIds.includes(v.value) || t.select(v.value, !1);
          const g = (h.classList.contains("layer") ? h : h.querySelector(".layer")).getBoundingClientRect();
          t.contextMenu?.(v.value, g.left + 24, g.top + 24);
        }
      },
      renderNode: ({ node: p, level: h, elementProps: v, expanded: g, hasChildren: b }) => {
        const { layer: w, parent: x, guarded: N, offset: j } = p;
        return /* @__PURE__ */ a.jsx(
          XS,
          {
            layer: w,
            depth: h - 1,
            parent: x,
            offset: j,
            inheritedGuard: N,
            snapshot: e,
            commands: t,
            elementProps: v,
            renaming: n === w.id,
            startRename: () => o(w.id),
            finishRename: () => o(null),
            expanded: g,
            hasChildren: b,
            toggleExpanded: () => f.toggleExpanded(w.id)
          }
        );
      }
    }
  ) : /* @__PURE__ */ a.jsx(se, { component: "ul", id: "layers", role: "tree", "aria-label": u("layers.tab"), m: 0, p: 0, style: { listStyle: "none" }, children: /* @__PURE__ */ a.jsx(se, { component: "li", className: `layers-empty${i.length ? " compact" : ""}`, p: "md", children: /* @__PURE__ */ a.jsxs(he, { gap: "xs", align: "center", children: [
    /* @__PURE__ */ a.jsx(se, { children: io(i.length ? "ph-magnifying-glass" : "ph-stack-simple") }),
    /* @__PURE__ */ a.jsx(X, { fw: 600, children: u(i.length ? "layers.noMatching" : "layers.none") }),
    /* @__PURE__ */ a.jsx(X, { size: "sm", c: "dimmed", children: u(i.length ? "layers.trySearch" : "layers.emptyHint") })
  ] }) }) });
}
function ZS({ snapshot: e }) {
  Me();
  const t = [...e.history?.entries ?? []].reverse(), n = e.history?.position ?? 0, o = t.find((c) => c.position === n), r = Mr(), s = m.useMemo(() => _m(r), [r]), i = new Map(e.document ? Ue(ze(e.document)).map(({ layer: c }) => [c.id, ds(c).slice(0, 100)]) : []);
  return /* @__PURE__ */ a.jsxs(se, { component: "ol", id: "history", m: 0, children: [
    t.length === 0 ? /* @__PURE__ */ a.jsx(se, { component: "li", className: "history-empty", children: /* @__PURE__ */ a.jsx(X, { size: "sm", c: "dimmed", children: u("history.empty") }) }) : null,
    t.map((c) => {
      const l = c.position > n, d = c === o, f = c.recordedAt ? new Date(c.recordedAt) : null, p = $m({ kind: c.kind, operation: c.operation?.op }), h = c.outcome, v = [.../* @__PURE__ */ new Set([...h?.created ?? [], ...h?.changed ?? [], ...h?.removed ?? []])], g = v.length === 1 ? i.get(v[0]) : null, b = g ? `${p} · ${g}` : p, w = c.actor.detail === "reference UI" ? null : c.actor.detail, x = [Fm(c.actor.kind), w].filter(Boolean).join(" · ");
      return /* @__PURE__ */ a.jsxs(
        se,
        {
          component: "li",
          "aria-current": d ? "step" : void 0,
          className: `history-entry${l ? " undone" : ""}${d ? " current" : ""}`,
          children: [
            /* @__PURE__ */ a.jsx("span", { className: "history-position", children: c.position }),
            /* @__PURE__ */ a.jsxs("span", { className: "history-text", children: [
              /* @__PURE__ */ a.jsx(X, { component: "span", className: "history-kind", size: "sm", truncate: !0, title: b, children: p }),
              g && /* @__PURE__ */ a.jsx(X, { component: "span", size: "xs", truncate: !0, title: g, children: g }),
              /* @__PURE__ */ a.jsxs(X, { component: "span", className: "history-actor", size: "xs", truncate: !0, title: x, children: [
                x,
                f && Number.isFinite(f.getTime()) ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
                  " · ",
                  /* @__PURE__ */ a.jsx(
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
            d ? /* @__PURE__ */ a.jsx("span", { className: "history-now", children: u("history.current") }) : null
          ]
        },
        c.transaction
      );
    })
  ] });
}
function QS({ snapshot: e, commands: t }) {
  Me();
  const [n, o] = m.useState(e.dock ?? "properties");
  m.useEffect(() => {
    e.dock && o(e.dock);
  }, [e.dock]);
  const r = e.document ? Ue(ze(e.document)) : [], s = r.filter((d) => e.selectedIds.includes(d.layer.id)), i = s.length > 0 && s.every((d) => {
    if (!os(d.layer)) return !1;
    let f = d.parent;
    for (; f; ) {
      const p = r.find((h) => h.layer.id === f);
      if (!p || !os(p.layer)) return !1;
      f = p.parent;
    }
    return !0;
  }), c = i && s.length > 1, l = (d) => {
    (d === "properties" || d === "layers" || d === "history" || d === "activity") && (o(d), t.showDock(d));
  };
  return /* @__PURE__ */ a.jsxs(
    ht,
    {
      value: n,
      onChange: l,
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "structure-tabs",
      classNames: { root: "structure-tabs-root", list: "structure-tab-list", tab: "structure-tab", panel: "structure-tab-panel" },
      children: [
        /* @__PURE__ */ a.jsxs(ht.List, { "aria-label": u("structure.tabsLabel"), children: [
          /* @__PURE__ */ a.jsx(ht.Tab, { id: "properties-tab", value: "properties", children: u("properties.tab") }),
          /* @__PURE__ */ a.jsx(ht.Tab, { id: "layers-tab", value: "layers", children: u("layers.tab") }),
          /* @__PURE__ */ a.jsx(ht.Tab, { id: "history-tab", value: "history", children: u("history.tab") }),
          /* @__PURE__ */ a.jsx(ht.Tab, { id: "activity-tab", value: "activity", "aria-controls": "activity-view", children: u("activity.tab") })
        ] }),
        /* @__PURE__ */ a.jsx(ht.Panel, { value: "properties", id: "properties-panel", className: "dock-view", children: /* @__PURE__ */ a.jsx("div", { id: "advanced-inspector" }) }),
        /* @__PURE__ */ a.jsx(ht.Panel, { value: "layers", id: "layers-view", className: "dock-view", children: /* @__PURE__ */ a.jsxs(he, { className: "layers-content", gap: "xs", children: [
          /* @__PURE__ */ a.jsx(
            nt,
            {
              id: "layer-search",
              value: e.query,
              disabled: Bu(e.document),
              placeholder: u(Bu(e.document) ? "layers.noSearch" : "layers.searchPlaceholder"),
              "aria-label": u("layers.searchPlaceholder"),
              onChange: (d) => t.setQuery(d.currentTarget.value)
            }
          ),
          /* @__PURE__ */ a.jsx(JS, { snapshot: e, commands: t }),
          /* @__PURE__ */ a.jsxs(je, { className: "structure-actions", gap: "xs", wrap: "nowrap", hidden: !i, children: [
            /* @__PURE__ */ a.jsx(
              oe,
              {
                id: "group-layers",
                variant: "default",
                size: "xs",
                hidden: !c,
                disabled: !c,
                leftSection: io("ph-stack"),
                onClick: t.groupSelection,
                children: u("layers.groupButton")
              }
            ),
            /* @__PURE__ */ a.jsx(
              oe,
              {
                id: "delete-layer",
                variant: "subtle",
                color: "red",
                size: "xs",
                hidden: !i,
                disabled: !i,
                leftSection: io("ph-trash"),
                onClick: t.deleteSelection,
                children: u("layers.deleteButton")
              }
            )
          ] })
        ] }) }),
        /* @__PURE__ */ a.jsx(ht.Panel, { value: "history", id: "history-view", className: "dock-view", children: /* @__PURE__ */ a.jsx(ZS, { snapshot: e }) }),
        /* @__PURE__ */ a.jsx(ht.Panel, { value: "activity", id: "activity-view", "aria-labelledby": "activity-tab", className: "dock-view", children: n === "activity" && /* @__PURE__ */ a.jsx(Bm, { scope: "project" }) })
      ]
    }
  );
}
function Bu(e) {
  return !e || ze(e).length === 0;
}
function ek(e, t, n) {
  let o = (i) => {
  };
  function r() {
    const [i, c] = m.useState(t);
    return m.useEffect(() => (o = (l) => c({ ...l }), () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ a.jsx(QS, { snapshot: i, commands: n });
  }
  const s = We("structure", e, /* @__PURE__ */ a.jsx(r, {}));
  return { setSnapshot: (i) => o(i), destroy: s };
}
function Vm(e) {
  return typeof e != "string" || !/^#[\da-f]{6}([\da-f]{2})?$/i.test(e) ? null : e.toLowerCase().replace(/^(#[\da-f]{6})ff$/, "$1");
}
function tk(e) {
  const t = /* @__PURE__ */ new Set(), n = (r) => {
    const s = Vm(r);
    s && t.add(s);
  }, o = (r) => {
    if (typeof r == "string" && n(r), r && typeof r == "object" && "stops" in r && Array.isArray(r.stops))
      for (const s of r.stops) n(s?.color);
  };
  o(e.canvas.background);
  for (const { layer: r } of Ue(ze(e))) {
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
function nk(e, t) {
  const n = Vm(t);
  return n ? [n, ...e.filter((o) => o !== n)].slice(0, 8) : e;
}
let _c = [], Fa = null, Hm = null;
function qm(e) {
  Fa !== e && (Fa = e, Hm = null);
}
function ok({ choose: e }) {
  const t = Hm ??= Fa ? tk(Fa) : [];
  return /* @__PURE__ */ a.jsx(xn.Autosize, { mah: 144, children: [["recent", _c], ["document", t]].map(([n, o]) => o.length > 0 && /* @__PURE__ */ a.jsxs(he, { gap: 4, mb: 4, "data-swatches": n, children: [
    /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", children: u(n === "recent" ? "paint.recent" : "paint.document") }),
    /* @__PURE__ */ a.jsx(je, { gap: 4, role: "group", "aria-label": u(n === "recent" ? "paint.recent" : "paint.document"), children: o.map((r) => /* @__PURE__ */ a.jsx(
      _o,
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
function Vu(e) {
  return typeof e == "string" ? e : JSON.stringify(e, null, 2);
}
function _a(e) {
  return Array.isArray(e) ? `[${e.map(_a).join(",")}]` : e && typeof e == "object" ? `{${Object.keys(e).sort().map(
    (t) => `${JSON.stringify(t)}:${_a(e[t])}`
  ).join(",")}}` : JSON.stringify(e);
}
function Hu(e, t) {
  if (typeof e == "string" && typeof t == "string") {
    const n = (o) => {
      const r = /^#([\da-f]{6})([\da-f]{2})?$/i.exec(o);
      return r ? `${r[1].toLowerCase()}${(r[2] ?? "ff").toLowerCase()}` : o;
    };
    return n(e) === n(t);
  }
  return _a(e) === _a(t);
}
function Um({ id: e, label: t, value: n, className: o, compact: r = !1, disabled: s = !1, onCommit: i, clear: c }) {
  Me();
  const l = typeof n == "string" ? n : "#000000", [d, f] = m.useState(typeof n == "string" ? "solid" : "json"), [p, h] = m.useState(l), [v, g] = m.useState(Vu(n)), [b, w] = m.useState(!1), [x, N] = m.useState(""), [j, k] = m.useState(!1), [T, A] = m.useState(!1), L = m.useRef(n);
  function C(D) {
    let F = D.trim();
    if (!/^#[\da-f]{6}(?:[\da-f]{2})?$/i.test(F)) {
      w(!0);
      return;
    }
    w(!1), typeof L.current == "string" && /^#[\da-f]{6}$/i.test(L.current) && /^#([\da-f]{6})ff$/i.test(F) && (F = F.slice(0, 7)), N(""), !Hu(L.current, F) && (_c = nk(_c, F), L.current = F, i(F));
  }
  function M() {
    let D;
    try {
      D = JSON.parse(v);
    } catch {
      N(u("paint.jsonSyntaxError"));
      return;
    }
    if (!D || typeof D != "object" || Array.isArray(D) || !("kind" in D)) {
      N(u("paint.jsonObjectError"));
      return;
    }
    N("");
    const F = D;
    w(!1), !Hu(L.current, F) && (L.current = F, i(F));
  }
  const P = /* @__PURE__ */ a.jsxs(he, { gap: "xs", className: "paint-input", "data-paint-editor": e, "data-unapplied-paint": b || void 0, children: [
    /* @__PURE__ */ a.jsx(
      Do,
      {
        "aria-label": t,
        value: d,
        onChange: (D) => f(D),
        data: [
          { value: "solid", label: u("paint.solid") },
          { value: "json", label: u("paint.json") }
        ],
        disabled: s,
        size: "xs"
      }
    ),
    d === "solid" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs(je, { align: "end", wrap: "nowrap", gap: "xs", children: [
        /* @__PURE__ */ a.jsx(
          Ps,
          {
            id: `${e}-solid`,
            classNames: o ? { input: o } : void 0,
            label: t,
            value: p,
            format: "hexa",
            fixOnBlur: !1,
            disabled: s,
            onChange: (D) => h(D),
            onChangeEnd: C,
            onBlur: (D) => C(D.currentTarget.value),
            "aria-label": t,
            "data-paint-solid": e,
            rightSection: /* @__PURE__ */ a.jsx(
              vn,
              {
                variant: "subtle",
                size: "sm",
                type: "button",
                disabled: s,
                "aria-expanded": T,
                "data-swatches-trigger": e,
                "aria-label": u("paint.swatches"),
                title: u("paint.swatches"),
                onClick: () => A(!T),
                children: /* @__PURE__ */ a.jsx("i", { className: "ph ph-swatches", "aria-hidden": "true" })
              }
            ),
            style: { flex: 1 }
          }
        ),
        c ? /* @__PURE__ */ a.jsx(
          oe,
          {
            type: "button",
            size: "sm",
            variant: "light",
            className: c.className,
            title: c.title,
            disabled: s || c.disabled,
            onClick: c.onClear,
            children: c.label
          }
        ) : null
      ] }),
      T && !s && /* @__PURE__ */ a.jsx(ok, { choose: (D) => {
        h(D), C(D), A(!1);
      } })
    ] }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsx(
        Ao,
        {
          id: `${e}-json`,
          classNames: { input: o ? `${o} paint-json` : "paint-json" },
          label: t,
          value: v,
          onChange: (D) => {
            g(D.currentTarget.value), w(D.currentTarget.value !== Vu(L.current));
          },
          minRows: 4,
          autosize: !0,
          disabled: s,
          error: x || void 0,
          "aria-label": t,
          "data-paint-json": e
        }
      ),
      /* @__PURE__ */ a.jsxs(je, { justify: "space-between", align: "center", children: [
        /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", children: u("paint.jsonHint") }),
        /* @__PURE__ */ a.jsxs(je, { gap: "xs", children: [
          /* @__PURE__ */ a.jsx(oe, { id: `${e}-apply-json`, type: "button", size: "xs", variant: "light", disabled: s, onClick: M, children: u("paint.applyJson") }),
          c ? /* @__PURE__ */ a.jsx(
            oe,
            {
              type: "button",
              size: "xs",
              variant: "light",
              className: c.className,
              title: c.title,
              disabled: s || c.disabled,
              onClick: c.onClear,
              children: c.label
            }
          ) : null
        ] })
      ] })
    ] }),
    x ? /* @__PURE__ */ a.jsx(X, { size: "xs", c: "red", role: "alert", children: x }) : null
  ] });
  if (!r) return P;
  const O = typeof n == "string" ? { backgroundColor: n } : { background: "linear-gradient(135deg, var(--color-accent) 0 50%, var(--color-surface-subtle) 50% 100%)" };
  return /* @__PURE__ */ a.jsxs(
    Ot,
    {
      id: e,
      opened: j,
      onChange: k,
      position: "bottom-start",
      offset: 6,
      width: "min(20rem, calc(100vw - 1rem))",
      withinPortal: !0,
      trapFocus: !0,
      returnFocus: !0,
      zIndex: 400,
      shadow: "md",
      children: [
        /* @__PURE__ */ a.jsx(Ot.Target, { children: /* @__PURE__ */ a.jsx(
          vn,
          {
            className: "paint-swatch-trigger",
            type: "button",
            variant: "default",
            "aria-label": t,
            title: t,
            "aria-haspopup": "dialog",
            "aria-expanded": j,
            "data-paint-trigger": e,
            disabled: s,
            "data-unapplied-paint": b || void 0,
            onClick: () => k((D) => !D),
            children: /* @__PURE__ */ a.jsx("span", { className: "paint-swatch", "aria-hidden": "true", style: O })
          }
        ) }),
        /* @__PURE__ */ a.jsx(Ot.Dropdown, { className: "paint-popover", "data-paint-popover": e, children: P })
      ]
    }
  );
}
let rk = 0;
function sk(e, t) {
  return We(`paint-${++rk}`, e, /* @__PURE__ */ a.jsx(Um, { ...t }));
}
let Wm = 0;
function zi(e) {
  return JSON.stringify([e.project, e.document, e.layer]);
}
function Km(e) {
  const t = e.runs.every(Vc) && e.runs.map((n) => n.text).join("") === e.text;
  return { capture: structuredClone(e), rows: e.runs.map((n) => ({ key: ++Wm, raw: structuredClone(n), legacy: !t || !Vc(n) })), error: "", pending: !1 };
}
function Bc(e = "") {
  return { key: ++Wm, raw: { text: e } };
}
function ya(e) {
  return !e.legacy && !!e.raw && typeof e.raw == "object" && !Array.isArray(e.raw) && typeof e.raw.text == "string";
}
function Vc(e) {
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
  return !(n != null && !ak(n));
}
function ak(e) {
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
function ik(e, t, n) {
  const o = structuredClone(e);
  return n === void 0 ? delete o[t] : o[t] = structuredClone(n), o;
}
function tr(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function mc(e, t) {
  return Object.fromEntries(Object.entries(structuredClone(e)).filter(([n]) => !t.includes(n)));
}
function qu(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  for (const o of e) {
    if (!tr(o) || typeof o.offset != "number" || !Number.isFinite(o.offset)) continue;
    const r = o.offset;
    t.has(r) && n.add(r), t.set(r, o);
  }
  for (const o of n) t.delete(o);
  return t;
}
function ck(e, t) {
  if (!tr(e) || !tr(t) || e.kind !== t.kind || !["linear", "radial"].includes(String(t.kind))) return structuredClone(t);
  const n = t.kind === "radial", o = {
    ...mc(e, n ? ["kind", "center", "radius", "stops"] : ["kind", "angle", "stops"]),
    ...structuredClone(t)
  };
  if (Array.isArray(e.stops) && Array.isArray(t.stops)) {
    const r = qu(e.stops), s = qu(t.stops);
    o.stops = t.stops.map((i) => {
      if (!tr(i) || typeof i.offset != "number" || !s.has(i.offset)) return structuredClone(i);
      const c = r.get(i.offset);
      return { ...c ? mc(c, ["offset", "color", "alpha"]) : {}, ...structuredClone(i) };
    });
  }
  if (n && tr(e.center)) {
    const r = mc(e.center, ["x", "y"]);
    tr(t.center) ? o.center = { ...r, ...structuredClone(t.center) } : !Object.hasOwn(t, "center") && Object.keys(r).length && (o.center = { ...r, x: 0.5, y: 0.5 });
  }
  return o;
}
function Hc(e) {
  return JSON.stringify(e.rows.map((t) => t.raw)) !== JSON.stringify(e.capture.runs);
}
function lk(e) {
  if (!Hc(e)) return null;
  const t = e.rows.map((o) => structuredClone(o.raw)), n = { op: "update", id: e.capture.layer, runs: t };
  if (t.length && e.rows.every(ya) && t.every(Vc)) {
    const o = t.map((r) => r.text).join("");
    o !== e.capture.text && Object.assign(n, { text: o });
  }
  return n;
}
function dk(e) {
  Me();
  const [, t] = m.useState(0), n = m.useRef(null), o = zi(e.capture), r = e.drafts.get(o), s = e.disabled || !!r?.pending || !!r?.reconcile, i = () => t((g) => g + 1), c = (g) => requestAnimationFrame(() => {
    (n.current ?? [...document.querySelectorAll("[data-runs-editor]")].find((w) => w.dataset.runsIdentity === o))?.querySelector(g)?.focus();
  }), l = (g) => {
    e.drafts.set(o, g), i();
  }, d = () => {
    l(Km(e.capture)), c("#runs-add");
  }, f = (g, b, w) => {
    if (!r || s) return;
    const x = r.rows[g];
    ya(x) && (x.raw = ik(x.raw, b, w), r.error = "", l(r));
  };
  async function p() {
    if (!r || s || !Hc(r)) return;
    r.pending = !0, r.error = "", l(r);
    const g = await e.submit(r);
    r.pending = !1, g.status === "applied" ? e.drafts.delete(o) : (r.error = g.error, r.reconcile = g.status === "committed" || g.status === "unknown"), i(), c(g.status === "applied" ? "#runs-edit" : "#runs-error");
  }
  async function h() {
    if (!r || r.pending) return;
    r.pending = !0, l(r);
    const g = await e.reload();
    g ? (r.pending = !1, r.error = g, l(r), c("#runs-error")) : c("textarea[data-run-text], #runs-add");
  }
  function v(g, b, w, x, N) {
    const j = g[w], k = j != null, T = `run-${r.rows[b].key}-${w}`, A = `${u("runs.row", { number: b + 1 })}: ${u(x)}`;
    return /* @__PURE__ */ a.jsxs(he, { gap: 4, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ a.jsx(
        ar,
        {
          "aria-label": `${A}: ${u("runs.mode")}`,
          label: u(x),
          size: "xs",
          value: k ? "value" : "inherit",
          data: [{ value: "inherit", label: u("runs.inherit") }, { value: "value", label: u("runs.override") }],
          disabled: s,
          onChange: (L) => f(b, w, L === "inherit" ? void 0 : N)
        }
      ),
      w === "fontFamily" ? /* @__PURE__ */ a.jsx(Qj, { host: e.fonts, label: A, value: String(k ? j : N), disabled: s || !k, onCommit: (L) => f(b, w, L) }) : w === "fontStyle" ? /* @__PURE__ */ a.jsx(
        ar,
        {
          id: T,
          "aria-label": A,
          size: "xs",
          value: String(k ? j : N),
          disabled: s || !k,
          data: [{ value: "normal", label: u("runs.normal") }, { value: "italic", label: u("runs.italic") }],
          onChange: (L) => f(b, w, L)
        }
      ) : /* @__PURE__ */ a.jsx(
        nt,
        {
          id: T,
          "aria-label": A,
          size: "xs",
          type: "number",
          value: String(k ? j : N),
          disabled: s || !k,
          onChange: (L) => {
            const C = L.currentTarget.value;
            f(b, w, C === "" ? "" : Number(C));
          }
        }
      )
    ] }, w);
  }
  return /* @__PURE__ */ a.jsx("div", { ref: n, className: "runs-editor", "data-runs-editor": !0, "data-runs-identity": o, onKeyDown: (g) => g.stopPropagation(), children: /* @__PURE__ */ a.jsxs(he, { gap: "xs", children: [
    /* @__PURE__ */ a.jsx(X, { fw: 600, children: u("runs.title") }),
    /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", children: u("runs.help") }),
    r ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      r.capture.version !== e.capture.version && /* @__PURE__ */ a.jsx(X, { size: "xs", c: "orange", role: "status", children: u("runs.conflict") }),
      /* @__PURE__ */ a.jsx(gt, { "aria-label": u("runs.title"), style: { tableLayout: "fixed", width: "100%" }, children: /* @__PURE__ */ a.jsx(gt.Tbody, { children: r.rows.map((g, b) => /* @__PURE__ */ a.jsx(gt.Tr, { "data-run-row": g.key, children: /* @__PURE__ */ a.jsx(gt.Td, { style: { padding: "8px 0" }, children: /* @__PURE__ */ a.jsxs(he, { gap: "xs", children: [
        /* @__PURE__ */ a.jsxs(je, { justify: "space-between", gap: 4, children: [
          /* @__PURE__ */ a.jsx(X, { size: "sm", fw: 600, children: u("runs.row", { number: b + 1 }) }),
          /* @__PURE__ */ a.jsxs(je, { gap: 4, wrap: "wrap", children: [
            [[-1, "runs.up"], [1, "runs.down"]].map(([w, x]) => /* @__PURE__ */ a.jsx(
              oe,
              {
                size: "compact-xs",
                variant: "subtle",
                "aria-label": `${u(x)}: ${b + 1}`,
                "data-run-move": w,
                disabled: s || b + w < 0 || b + w >= r.rows.length,
                onClick: () => {
                  [r.rows[b], r.rows[b + w]] = [r.rows[b + w], r.rows[b]], l(r), c(`[data-run-row="${g.key}"] textarea`);
                },
                children: u(x)
              },
              w
            )),
            /* @__PURE__ */ a.jsx(
              oe,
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
        ya(g) ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx(
            Ao,
            {
              "data-run-text": !0,
              "aria-label": `${u("runs.text")}: ${b + 1}`,
              label: u("runs.text"),
              value: g.raw.text,
              autosize: !0,
              minRows: 2,
              disabled: s,
              onChange: (w) => f(b, "text", w.currentTarget.value)
            }
          ),
          /* @__PURE__ */ a.jsxs(Dn, { cols: 2, spacing: "xs", children: [
            v(g.raw, b, "fontFamily", "editor.fontFamily", e.layer.fontFamily),
            v(g.raw, b, "fontSize", "properties.fontSize", e.layer.fontSize),
            v(g.raw, b, "fontWeight", "properties.weight", e.layer.fontWeight ?? 400),
            v(g.raw, b, "fontStyle", "properties.style", e.layer.fontStyle ?? "normal"),
            v(g.raw, b, "letterSpacing", "properties.letterSpacing", e.layer.letterSpacing ?? 0)
          ] }),
          /* @__PURE__ */ a.jsx(
            ar,
            {
              size: "xs",
              label: u("properties.colour"),
              "aria-label": `${u("runs.fillMode")}: ${b + 1}`,
              "data-run-fill-mode": !0,
              value: Object.hasOwn(g.raw, "color") ? g.raw.color === null ? "none" : "value" : "inherit",
              disabled: s,
              data: [{ value: "inherit", label: u("runs.inherit") }, { value: "none", label: u("runs.noFill") }, { value: "value", label: u("runs.override") }],
              onChange: (w) => f(b, "color", w === "inherit" ? void 0 : w === "none" ? null : e.layer.color ?? "#000000")
            }
          ),
          Object.hasOwn(g.raw, "color") && g.raw.color !== null && /* @__PURE__ */ a.jsx(
            Um,
            {
              id: `run-${g.key}-paint`,
              label: `${u("properties.colour")}: ${b + 1}`,
              value: g.raw.color,
              disabled: s,
              onCommit: (w) => f(b, "color", ck(r.rows[b].raw.color, w))
            },
            `${g.key}-${typeof g.raw.color}`
          )
        ] }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx(X, { size: "xs", c: "orange", children: u("runs.unsupported") }),
          /* @__PURE__ */ a.jsx(Ao, { "aria-label": `${u("runs.raw")}: ${b + 1}`, value: JSON.stringify(g.raw, null, 2), readOnly: !0, autosize: !0, maxRows: 6 })
        ] })
      ] }) }) }, g.key)) }) }),
      /* @__PURE__ */ a.jsxs(je, { gap: "xs", children: [
        /* @__PURE__ */ a.jsx(oe, { id: "runs-add", size: "xs", variant: "light", disabled: s, onClick: () => {
          const g = Bc(r.rows.length === 0 && r.capture.runs.length === 0 ? r.capture.text : "");
          r.rows.push(g), l(r), c(`[data-run-row="${g.key}"] textarea`);
        }, children: u("runs.add") }),
        /* @__PURE__ */ a.jsx(oe, { id: "runs-clear", size: "xs", variant: "light", disabled: s || !r.rows.length, onClick: () => {
          r.rows = [], l(r), c("#runs-add");
        }, children: u("runs.clear") }),
        r.rows.some((g) => !ya(g)) && /* @__PURE__ */ a.jsx(oe, { id: "runs-replace", size: "xs", variant: "light", disabled: s, onClick: () => {
          const g = Bc(r.capture.text);
          r.rows = [g], l(r), c(`[data-run-row="${g.key}"] textarea`);
        }, children: u("runs.replace") })
      ] }),
      r.error && /* @__PURE__ */ a.jsx(X, { id: "runs-error", role: "alert", tabIndex: -1, size: "xs", c: "red", children: r.error }),
      (r.error || r.capture.version !== e.capture.version) && /* @__PURE__ */ a.jsx(oe, { id: "runs-reload", size: "xs", variant: "light", disabled: r.pending, onClick: () => {
        h();
      }, children: u("runs.reload") }),
      /* @__PURE__ */ a.jsxs(je, { gap: "xs", children: [
        /* @__PURE__ */ a.jsx(oe, { id: "runs-apply", size: "xs", disabled: s || !Hc(r), loading: r.pending, onClick: () => {
          p();
        }, children: u("runs.apply") }),
        /* @__PURE__ */ a.jsx(oe, { id: "runs-cancel", size: "xs", variant: "default", disabled: r.pending, onClick: () => {
          e.drafts.delete(o), i(), c("#runs-edit");
        }, children: u("runs.cancel") })
      ] })
    ] }) : /* @__PURE__ */ a.jsx(oe, { id: "runs-edit", size: "xs", variant: "light", disabled: e.disabled, onClick: d, children: u("runs.edit") })
  ] }) });
}
let uk = 0;
function fk(e, t) {
  return We(`text-runs-${++uk}`, e, /* @__PURE__ */ a.jsx(dk, { ...t }));
}
function pk({ assets: e, value: t, disabled: n = !1, onChange: o, onUpload: r }) {
  Me();
  const [s, i] = m.useState(null), [c, l] = m.useState(t);
  m.useEffect(() => l(t), [t]);
  const d = e.filter((p) => p.mediaType.startsWith("image/")), f = [
    { value: "", label: u("canvas.backgroundImageNone") },
    ...d.map((p) => ({
      value: p.id,
      label: `${p.path.split("/").at(-1) ?? p.path} (${p.mediaType})`
    }))
  ];
  return /* @__PURE__ */ a.jsxs(he, { gap: "xs", className: "canvas-image-input", children: [
    /* @__PURE__ */ a.jsx(
      fo,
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
    /* @__PURE__ */ a.jsx(
      fo,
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
    /* @__PURE__ */ a.jsxs(je, { align: "end", gap: "xs", children: [
      /* @__PURE__ */ a.jsx(
        xi,
        {
          id: "canvas-background-upload",
          label: u("canvas.backgroundImageUpload"),
          accept: "image/png,image/jpeg,image/webp,image/gif,image/svg+xml,.svg",
          fileInputProps: { id: "canvas-background-upload-input" },
          value: s,
          onChange: (p) => {
            i(p), p && r(p);
          },
          disabled: n,
          clearable: !0,
          style: { flex: 1 }
        }
      ),
      c ? /* @__PURE__ */ a.jsx(
        oe,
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
let hk = 0;
function mk(e, t) {
  return We(
    `canvas-image-${++hk}`,
    e,
    /* @__PURE__ */ a.jsx(pk, { ...t })
  );
}
const gk = [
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
function vk({ value: e, disabled: t, onChange: n }) {
  return Me(), /* @__PURE__ */ a.jsx(
    po.Group,
    {
      id: "canvas-anchor-group",
      name: "canvas-anchor",
      value: e,
      onChange: (o) => n(o),
      children: /* @__PURE__ */ a.jsx(Dn, { cols: 3, className: "canvas-size-anchor-grid", children: gk.map((o) => /* @__PURE__ */ a.jsx(
        po,
        {
          value: o.value,
          label: /* @__PURE__ */ a.jsx("span", { title: u(o.key), children: o.glyph }),
          "aria-label": u(o.key),
          disabled: t,
          className: "canvas-anchor"
        },
        o.value
      )) })
    }
  );
}
function bk(e, t, n, o) {
  let r = (c, l) => {
  };
  function s() {
    const [c, l] = m.useState(t), [d, f] = m.useState(n);
    return m.useEffect(() => (r = (p, h) => {
      l(p), f(h);
    }, () => {
      r = () => {
      };
    }), []), /* @__PURE__ */ a.jsx(vk, { value: c, disabled: d, onChange: o });
  }
  const i = We("canvas-anchor-picker", e, /* @__PURE__ */ a.jsx(s, {}));
  return { setState: (c, l) => r(c, l), destroy: i };
}
function yk(e, t, n, o) {
  const r = o.altKey ? 0.1 : o.shiftKey ? 10 : 1, s = e + Math.trunc(t / 3) * (n.step ?? 1) * r;
  return Math.max(n.min ?? -1 / 0, Math.min(n.max ?? 1 / 0, Number(s.toFixed(6))));
}
function wk(e, t, n, o, r) {
  const s = n.value, i = n.valueAsNumber;
  if (!Number.isFinite(i) || n.disabled || e.button !== 0 || !e.isPrimary) return () => {
  };
  e.preventDefault();
  const c = new AbortController(), l = { signal: c.signal }, d = (h) => {
    c.signal.aborted || (c.abort(), delete t.dataset.scrubbing, t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), !h || !n.isConnected || n.disabled || n.valueAsNumber === i ? n.value = s : r(n.value));
  }, f = () => d(!1), p = (h) => {
    if (h.pointerId !== e.pointerId) return;
    const v = h.clientX - e.clientX;
    n.value = Math.abs(v) < 3 ? s : String(yk(i, v, o, h));
  };
  return t.dataset.scrubbing = "", t.setPointerCapture(e.pointerId), t.addEventListener("pointermove", p, l), t.addEventListener("pointerup", (h) => {
    h.pointerId === e.pointerId && (p(h), d(!0));
  }, l), t.addEventListener("lostpointercapture", f, l), t.addEventListener("pointercancel", f, l), window.addEventListener("blur", f, l), window.addEventListener("keydown", (h) => {
    h.key === "Escape" && (h.preventDefault(), h.stopImmediatePropagation(), f());
  }, { ...l, capture: !0 }), f;
}
const ir = (e) => typeof e == "function" ? e() : e;
function xk(e) {
  Me();
  const t = ir(e.label), n = e.title === void 0 ? void 0 : ir(e.title), o = m.useRef(e.value), r = m.useRef(null), s = m.useRef(null);
  m.useEffect(() => () => s.current?.(), []);
  const i = (l) => {
    l !== o.current && (o.current = l, e.onCommit(l));
  };
  if (e.options)
    return /* @__PURE__ */ a.jsx(
      fo,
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
        data: e.options.map((l) => ({ value: l.value, label: ir(l.label) })),
        classNames: e.className ? { input: e.className } : void 0,
        onChange: (l) => i(l.currentTarget.value)
      }
    );
  if (e.type === "textarea")
    return /* @__PURE__ */ a.jsx(
      Ao,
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
          l.nativeEvent.type === "change" && i(l.currentTarget.value);
        },
        onBlur: (l) => i(l.currentTarget.value),
        onKeyDown: (l) => {
          l.key !== "Enter" || !(l.ctrlKey || l.metaKey) || (l.preventDefault(), i(l.currentTarget.value));
        }
      }
    );
  const c = e.scrub && !e.disabled ? /* @__PURE__ */ a.jsx(
    "span",
    {
      className: "scrub-label",
      "data-scrub": e.id,
      title: u("properties.scrub"),
      onPointerDown: (l) => {
        !r.current || !e.scrub || (s.current?.(), s.current = wk(l.nativeEvent, l.currentTarget, r.current, e.scrub, i));
      },
      children: t
    }
  ) : t;
  return /* @__PURE__ */ a.jsx(
    nt,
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
        l.nativeEvent.type === "change" && i(l.currentTarget.value);
      },
      onBlur: (l) => i(l.currentTarget.value),
      onKeyDown: (l) => {
        l.key === "Enter" && (l.preventDefault(), i(l.currentTarget.value));
      }
    }
  );
}
function jk(e) {
  Me();
  const t = ir(e.label), n = e.title === void 0 ? void 0 : ir(e.title), o = /* @__PURE__ */ a.jsx(
    oe,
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
      leftSection: e.icon ? /* @__PURE__ */ a.jsx("i", { className: `ph ${e.icon}`, "aria-hidden": "true" }) : void 0,
      onClick: e.onClick,
      children: /* @__PURE__ */ a.jsx("span", { className: e.iconOnly ? "sr-only" : "toolbar-label", children: t })
    }
  );
  return e.tooltip ? /* @__PURE__ */ a.jsx(Bo, { label: t, openDelay: 350, position: "bottom", withArrow: !0, children: o }) : o;
}
let od = 0;
function Sk(e) {
  Me();
  const [t, n] = m.useState(e.checked);
  return m.useEffect(() => {
    n(e.checked);
  }, [e.checked]), /* @__PURE__ */ a.jsx(
    un,
    {
      id: e.id,
      label: ir(e.label),
      checked: t,
      disabled: e.disabled,
      classNames: e.className ? { input: e.className } : void 0,
      onChange: (o) => {
        n(o.currentTarget.checked), e.onChange(o.currentTarget.checked);
      }
    }
  );
}
function Jr(e, t) {
  return We(`inspector-checkbox-${++od}`, e, /* @__PURE__ */ a.jsx(Sk, { ...t }));
}
function jt(e, t) {
  return We(`inspector-field-${++od}`, e, /* @__PURE__ */ a.jsx(xk, { ...t }));
}
function mt(e, t) {
  return We(`inspector-button-${++od}`, e, /* @__PURE__ */ a.jsx(jk, { ...t }));
}
const Uu = {
  brightness: "brightness(1.45)",
  contrast: "contrast(2)",
  saturation: "saturate(0.1)",
  blur: "blur(2px)",
  dropShadow: "drop-shadow(3px 4px 2px #172033aa)",
  hueRotate: "hue-rotate(135deg)",
  invert: "invert(1)",
  grain: "none"
};
function Wu({ blend: e = "normal", effect: t }) {
  return /* @__PURE__ */ a.jsxs("div", { "aria-hidden": "true", style: {
    width: "100%",
    height: 38,
    position: "relative",
    isolation: "isolate",
    borderRadius: 4,
    background: "linear-gradient(115deg,#273760 0%,#488bc5 52%,#c9e6d7 100%)",
    filter: t && t !== "dropShadow" ? Uu[t] : void 0
  }, children: [
    /* @__PURE__ */ a.jsx("div", { style: {
      position: "absolute",
      inset: "10% 18%",
      borderRadius: "100% 20% 85% 20%",
      background: "linear-gradient(135deg,#ffd25c,#dc3952)",
      mixBlendMode: e,
      filter: t === "dropShadow" ? Uu.dropShadow : void 0
    } }),
    t === "grain" && /* @__PURE__ */ a.jsx("div", { style: {
      position: "absolute",
      inset: 0,
      background: "radial-gradient(#fff9 15%, transparent 36%) 0 0/3px 3px, radial-gradient(#0008 12%, transparent 35%) 0 0/5px 5px"
    } })
  ] });
}
function kk(e) {
  Me();
  const [t, n] = m.useState(!1), o = u(e.kind === "blend" ? "blend.preview" : "effects.preview");
  return /* @__PURE__ */ a.jsxs(
    Ot,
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
        /* @__PURE__ */ a.jsx(Ot.Target, { children: /* @__PURE__ */ a.jsx(
          oe,
          {
            type: "button",
            size: "compact-xs",
            variant: "subtle",
            disabled: e.disabled,
            "data-picker": e.kind,
            leftSection: /* @__PURE__ */ a.jsx("i", { className: "ph ph-squares-four", "aria-hidden": "true" }),
            onClick: () => n(!t),
            children: o
          }
        ) }),
        /* @__PURE__ */ a.jsx(Ot.Dropdown, { "aria-label": o, children: /* @__PURE__ */ a.jsxs(xn.Autosize, { mah: "min(25rem, 65dvh)", children: [
          e.kind === "effects" && /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", mb: "xs", children: u("effects.sampleHint") }),
          /* @__PURE__ */ a.jsx(Dn, { cols: 3, spacing: 4, children: (e.kind === "blend" ? Lf : Xr).map((r) => {
            const s = e.kind === "blend" ? u(`blend.${r}`) : u(`effects.${r}`);
            return /* @__PURE__ */ a.jsx(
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
                children: /* @__PURE__ */ a.jsxs(he, { gap: 4, children: [
                  e.kind === "blend" ? /* @__PURE__ */ a.jsx(Wu, { blend: r }) : /* @__PURE__ */ a.jsx(Wu, { effect: r }),
                  /* @__PURE__ */ a.jsx(X, { component: "span", size: "xs", style: { overflowWrap: "anywhere" }, children: s })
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
let Ck = 0;
function Gm(e, t) {
  const n = document.createElement("div");
  return e.append(n), We(`appearance-${++Ck}`, n, /* @__PURE__ */ a.jsx(kk, { ...t }));
}
function Nk({ state: e, onClose: t }) {
  return Me(), m.useEffect(() => {
    e.open && document.querySelector("#context-menu button[role=menuitem]:not(:disabled)")?.focus();
  }, [e.open, e.items]), /* @__PURE__ */ a.jsx(
    Ut,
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
      children: /* @__PURE__ */ a.jsx(he, { gap: 4, children: e.items.map((n, o) => n.kind === "separator" ? /* @__PURE__ */ a.jsx(wi, { role: "separator" }, `separator-${o}`) : /* @__PURE__ */ a.jsx(
        oe,
        {
          type: "button",
          role: "menuitem",
          className: "context-menu-item",
          variant: "subtle",
          disabled: n.disabled,
          leftSection: /* @__PURE__ */ a.jsx("i", { className: `ph ${n.icon}`, "aria-hidden": "true" }),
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
function Ek(e) {
  const t = { open: !1, items: [], x: 8, y: 8 };
  let n = t, o = (i) => {
  };
  function r() {
    const [i, c] = m.useState(t);
    return m.useEffect(() => (o = (l) => {
      n = l, c(l);
    }, () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ a.jsx(Nk, { state: i, onClose: () => o({ ...n, open: !1 }) });
  }
  const s = We("context-menu", e, /* @__PURE__ */ a.jsx(r, {}));
  return {
    open(i, c, l) {
      const d = { open: !0, items: i, x: Math.min(window.innerWidth - 240, Math.max(8, c)), y: Math.min(window.innerHeight - 400, Math.max(8, l)) };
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
const eo = 200, Ym = "assemblash-home-v1";
function Pk() {
  try {
    const e = JSON.parse(localStorage.getItem(Ym) ?? "null");
    return { sort: e?.sort === "name" ? "name" : "modified", templatesOnly: e?.templatesOnly === !0 };
  } catch {
    return { sort: "modified", templatesOnly: !1 };
  }
}
function rd(e) {
  return JSON.stringify([e.projects, e.unreadable]);
}
class Tk {
  state = {
    visible: !1,
    ...Pk(),
    query: "",
    limit: eo,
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
    const n = t?.projects.some((o) => Sc(o) === null);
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
    if (this.scrollTop = 0, this.update({ ...t, limit: eo }), t.sort !== void 0 || t.templatesOnly !== void 0) {
      const { sort: n, templatesOnly: o } = this.state;
      try {
        localStorage.setItem(Ym, JSON.stringify({ sort: n, templatesOnly: o }));
      } catch {
      }
    }
    this.refresh();
  }
  showMore() {
    this.update({ limit: this.state.limit + eo }), this.refresh();
  }
  /** Reuse the unfiltered workspace list for the default view. It has one
   * extra row so Show more does not require a separate count request. */
  async refresh(t, n = !1) {
    if (!this.state.visible || n && this.request) return;
    this.request?.abort();
    const o = new AbortController();
    this.request = o, n || this.update({ loading: !0, error: null });
    const { query: r, sort: s, templatesOnly: i, limit: c } = this.state, l = t && !r.trim() && s === "modified" && !i && (c === eo || t.projects.length < eo + 1);
    try {
      const d = l ? t : await ni(r.trim(), c + 1, {
        sort: s,
        templatesOnly: i,
        signal: o.signal
      });
      if (o.signal.aborted) return;
      const f = rd(d), p = d.projects.length > c;
      if (f === this.key && p === this.state.more && this.state.list?.projects.length === Math.min(c, d.projects.length)) {
        (this.state.loading || this.state.error) && this.update({ loading: !1, error: null });
        return;
      }
      this.key = f;
      const h = d.projects.length > 0 ? d.projects.some((v) => Sc(v) === null) : this.state.legacy;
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
class Xm {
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
        const o = ns(t.source, n.signal).then((r) => {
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
const tt = (e) => /* @__PURE__ */ a.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" });
function Rk(e) {
  return e ? e.consent === null ? u("home.ask") : e.consent === "off" ? u("home.off") : e.latest ? e.newer ? u("home.newer", { version: e.latest }) : u("home.current") : u("home.unchecked") : u("home.unavailable");
}
function Ik({ host: e, first: t }) {
  Me();
  const { agents: n, update: o, fontCount: r, defaultPack: s } = Kv(), i = (c) => c === null ? u("home.unavailable") : we(c);
  return /* @__PURE__ */ a.jsxs("aside", { className: "home-workspace", "aria-labelledby": "home-workspace-title", children: [
    /* @__PURE__ */ a.jsx("h2", { id: "home-workspace-title", children: u("home.workspace") }),
    /* @__PURE__ */ a.jsxs("dl", { children: [
      /* @__PURE__ */ a.jsxs("div", { children: [
        /* @__PURE__ */ a.jsxs("dt", { children: [
          tt("robot"),
          u("home.agents")
        ] }),
        /* @__PURE__ */ a.jsx("dd", { id: "home-agents", children: i(n) })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { children: [
        /* @__PURE__ */ a.jsxs("dt", { children: [
          tt("text-aa"),
          u("home.families")
        ] }),
        /* @__PURE__ */ a.jsx("dd", { id: "home-fonts", children: i(r) })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { children: [
        /* @__PURE__ */ a.jsxs("dt", { children: [
          tt("arrows-clockwise"),
          u("home.updates")
        ] }),
        /* @__PURE__ */ a.jsx("dd", { id: "home-updates", children: Rk(o) })
      ] })
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "home-connect", children: [
      t && /* @__PURE__ */ a.jsx("p", { children: u("home.mcpHelp") }),
      /* @__PURE__ */ a.jsx(oe, { id: "home-copy", type: "button", variant: "default", leftSection: tt("copy"), onClick: e.copyConfig, children: u("home.copy") }),
      /* @__PURE__ */ a.jsx(oe, { id: "home-connect", type: "button", variant: "subtle", color: "gray", onClick: e.agents, children: u("home.connect") })
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "home-font-actions", children: [
      r === 0 && s && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx("p", { children: u("fonts.noneInstalled") }),
        /* @__PURE__ */ a.jsx(
          oe,
          {
            id: "home-install-default",
            type: "button",
            variant: "default",
            disabled: s.disabled,
            leftSection: tt("download-simple"),
            onClick: () => {
              s.install();
            },
            children: s.installing ? u("fonts.installingDefault") : u("fonts.installDefaultPack")
          }
        ),
        /* @__PURE__ */ a.jsx("small", { className: s.error ? "home-error" : "", children: s.description })
      ] }),
      /* @__PURE__ */ a.jsx(oe, { id: "home-manage-fonts", type: "button", color: "gray", variant: "subtle", onClick: e.fonts, children: u("home.manageFonts") })
    ] })
  ] });
}
function Mk({ host: e }) {
  return /* @__PURE__ */ a.jsxs("section", { className: "home-start", "aria-labelledby": "home-start-title", children: [
    /* @__PURE__ */ a.jsx("h2", { id: "home-start-title", children: u("home.quickStart") }),
    /* @__PURE__ */ a.jsx("div", { className: "home-presets", children: cS.map(({ id: t, preset: n, label: o }) => /* @__PURE__ */ a.jsxs(
      bn,
      {
        type: "button",
        className: "home-preset",
        "data-preset": t,
        onClick: () => e.create(n),
        children: [
          /* @__PURE__ */ a.jsx("span", { className: "home-format", "aria-hidden": "true", children: n ? /* @__PURE__ */ a.jsx("span", { style: { aspectRatio: `${n.width} / ${n.height}` } }) : tt("sliders-horizontal") }),
          /* @__PURE__ */ a.jsxs("span", { children: [
            /* @__PURE__ */ a.jsx("strong", { children: u(o) }),
            /* @__PURE__ */ a.jsx("small", { children: n ? `${n.width} × ${n.height} px` : u("home.dimensions") })
          ] })
        ]
      },
      t
    )) })
  ] });
}
const Ak = m.memo(function({ project: t, host: n, thumbnails: o, date: r, disambiguate: s }) {
  Me();
  const { id: i, width: c, height: l, layers: d, modifiedMs: f, version: p, documentId: h } = t, v = t.name || i, g = f == null ? null : new Date(f), b = s && v !== i ? `${v} (${i})` : v, w = m.useRef(null), [x, N] = m.useState(!1), [j, k] = m.useState(!1);
  m.useEffect(() => {
    x && k(!0);
  }, [x]);
  const [T, A] = m.useState(!1), L = u("home.actions", { name: b }), C = Sc(t);
  m.useLayoutEffect(() => {
    if (w.current && C) return o.watch(w.current, i, C);
  }, [o, C, i, h, p, f, c, l]);
  const M = () => n.duplicate(i, t.name ?? null), P = () => n.export(i), O = () => n.open(i), D = () => n.remove(i, t.name ?? null), F = /* @__PURE__ */ a.jsx(
    vn,
    {
      type: "button",
      className: "home-menu",
      variant: "default",
      size: 30,
      title: L,
      "aria-label": L,
      "aria-haspopup": "menu",
      autoFocus: x,
      "aria-expanded": x ? void 0 : !1,
      onClick: x ? void 0 : () => N(!0),
      onKeyDown: (_) => {
        _.key === "ArrowDown" && !j && (_.preventDefault(), _.currentTarget.click());
      },
      children: tt("dots-three")
    }
  );
  return /* @__PURE__ */ a.jsxs(
    "article",
    {
      className: "home-card",
      "data-home-project": i,
      onPointerEnter: (_) => A(_.pointerType === "mouse"),
      onPointerLeave: () => A(!1),
      children: [
        /* @__PURE__ */ a.jsxs(bn, { type: "button", className: "home-open", title: b, "aria-label": u("home.open", { name: b }), onClick: O, children: [
          /* @__PURE__ */ a.jsxs("span", { className: "home-preview", children: [
            tt("image-square"),
            /* @__PURE__ */ a.jsx("img", { ref: w, alt: "", decoding: "async" })
          ] }),
          /* @__PURE__ */ a.jsxs("span", { className: "home-caption", children: [
            /* @__PURE__ */ a.jsx("strong", { children: b }),
            /* @__PURE__ */ a.jsxs("span", { className: "home-meta", children: [
              c !== void 0 && l !== void 0 && /* @__PURE__ */ a.jsxs("span", { children: [
                we(c),
                " × ",
                we(l),
                " px"
              ] }),
              /* @__PURE__ */ a.jsx("span", { children: Ke("projects.layerCount", d) })
            ] }),
            g && Number.isFinite(g.valueOf()) && /* @__PURE__ */ a.jsx("time", { dateTime: g.toISOString(), children: r.format(g) })
          ] })
        ] }),
        T && /* @__PURE__ */ a.jsx("div", { className: "home-quick", children: /* @__PURE__ */ a.jsx(vn.Group, { "aria-label": L, children: [
          ["open", "folder-open", u("projects.openLabel"), O],
          ["duplicate", "copy", u("home.duplicate"), M],
          ["export", "export", u("export.openButton"), P],
          ["delete", "trash", u("common.delete"), D]
        ].map(([_, V, R, E]) => /* @__PURE__ */ a.jsx(
          vn,
          {
            "data-home-quick": _,
            type: "button",
            tabIndex: -1,
            title: R,
            "aria-label": R,
            variant: "default",
            size: 32,
            onClick: E,
            children: tt(V)
          },
          _
        )) }) }),
        t.isTemplate && /* @__PURE__ */ a.jsx(
          oe,
          {
            className: "home-use-template",
            type: "button",
            size: "compact-xs",
            variant: "default",
            onClick: M,
            leftSection: tt("copy"),
            children: u("home.useTemplate")
          }
        ),
        /* @__PURE__ */ a.jsx("div", { className: "home-actions", children: x ? /* @__PURE__ */ a.jsxs(Cn, { position: "bottom-end", shadow: "md", opened: j, onChange: k, withinPortal: !0, returnFocus: !0, children: [
          /* @__PURE__ */ a.jsx(Cn.Target, { children: F }),
          /* @__PURE__ */ a.jsxs(Cn.Dropdown, { children: [
            /* @__PURE__ */ a.jsx(Cn.Item, { "data-home-action": "open", leftSection: tt("folder-open"), onClick: O, children: u("projects.openLabel") }),
            /* @__PURE__ */ a.jsx(Cn.Item, { "data-home-action": "duplicate", leftSection: tt("copy"), onClick: M, children: u("home.duplicate") }),
            /* @__PURE__ */ a.jsx(Cn.Item, { "data-home-action": "rename", leftSection: tt("pencil-simple"), onClick: () => n.rename(i, t.name ?? null), children: u("projects.rename") }),
            /* @__PURE__ */ a.jsx(Cn.Item, { "data-home-action": "export", leftSection: tt("export"), onClick: P, children: u("export.openButton") }),
            /* @__PURE__ */ a.jsx(Cn.Divider, {}),
            /* @__PURE__ */ a.jsx(Cn.Item, { "data-home-action": "delete", leftSection: tt("trash"), color: "red", onClick: D, children: u("common.delete") })
          ] })
        ] }) : F })
      ]
    }
  );
});
function Dk({ model: e, host: t, thumbnails: n, root: o }) {
  Me();
  const r = m.useSyncExternalStore(e.subscribe, e.snapshot), { visible: s, query: i, sort: c, templatesOnly: l, list: d, more: f, loading: p, error: h, legacy: v } = r, g = m.useRef(!0), b = Mr(), w = m.useMemo(() => new Intl.DateTimeFormat(
    b === "pseudo" ? "en" : b,
    { dateStyle: "medium", timeStyle: "short" }
  ), [b]), x = m.useMemo(() => {
    const T = /* @__PURE__ */ new Set(), A = /* @__PURE__ */ new Set();
    for (const L of d?.projects ?? []) {
      const C = L.name || L.id;
      T.has(C) && A.add(C), T.add(C);
    }
    return A;
  }, [d]);
  if (m.useLayoutEffect(() => {
    if (!s) return;
    g.current || (o.scrollTop = e.scrollTop), g.current = !1;
    const T = () => {
      e.scrollTop = o.scrollTop;
    };
    return o.addEventListener("scroll", T), () => o.removeEventListener("scroll", T);
  }, [s, e, o, i, c, l]), !s) return null;
  const N = d !== null && !d.projects.length && !d.unreadable.length && !h && !p, j = N && !i.trim() && !l, k = !!i.trim() || l;
  return /* @__PURE__ */ a.jsxs("div", { className: "home-content", "data-first-use": j || void 0, children: [
    /* @__PURE__ */ a.jsxs("header", { className: "home-heading", children: [
      /* @__PURE__ */ a.jsxs("div", { children: [
        /* @__PURE__ */ a.jsx("h1", { children: j ? u("home.welcome") : u("home.title") }),
        j && /* @__PURE__ */ a.jsx("p", { children: u("home.welcomeHelp") })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "home-heading-actions", children: [
        /* @__PURE__ */ a.jsx(WS, {}),
        /* @__PURE__ */ a.jsx(
          oe,
          {
            id: "empty-create",
            type: "button",
            className: "button button-primary",
            variant: "filled",
            leftSection: tt("plus"),
            onClick: () => t.create(null),
            children: u("editor.createProject")
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ a.jsx(Mk, { host: t }),
    /* @__PURE__ */ a.jsxs("div", { className: "home-columns", children: [
      /* @__PURE__ */ a.jsxs("section", { className: "home-gallery", "aria-labelledby": "home-projects-title", "aria-busy": p, children: [
        /* @__PURE__ */ a.jsxs("div", { className: "home-toolbar", children: [
          /* @__PURE__ */ a.jsx("h2", { id: "home-projects-title", children: u("home.projects") }),
          /* @__PURE__ */ a.jsx(
            nt,
            {
              id: "home-search",
              type: "search",
              autoComplete: "off",
              leftSection: tt("magnifying-glass"),
              placeholder: u("home.search"),
              "aria-label": u("home.search"),
              value: i,
              onChange: (T) => e.setQuery({ query: T.currentTarget.value })
            }
          ),
          !v && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            /* @__PURE__ */ a.jsx(
              oe,
              {
                id: "home-templates",
                type: "button",
                variant: l ? "light" : "default",
                "aria-pressed": l,
                leftSection: tt(l ? "check" : "squares-four"),
                onClick: () => e.setQuery({ templatesOnly: !l }),
                children: u("home.filter")
              }
            ),
            /* @__PURE__ */ a.jsx(
              fo,
              {
                id: "home-sort",
                "aria-label": u("home.sort"),
                value: c,
                data: [{ value: "modified", label: u("home.modified") }, { value: "name", label: u("home.name") }],
                onChange: (T) => e.setQuery({ sort: T.currentTarget.value === "name" ? "name" : "modified" })
              }
            )
          ] })
        ] }),
        p && /* @__PURE__ */ a.jsx("p", { className: "home-loading", role: "status", children: u("home.loading") }),
        h && /* @__PURE__ */ a.jsxs("div", { role: "alert", className: "home-message home-error", children: [
          /* @__PURE__ */ a.jsx("p", { children: u("home.failed", { reason: h }) }),
          /* @__PURE__ */ a.jsx(oe, { type: "button", variant: "default", onClick: () => {
            e.refresh();
          }, children: u("home.retry") })
        ] }),
        N && /* @__PURE__ */ a.jsxs("div", { className: "home-message", children: [
          tt(k ? "magnifying-glass" : "folder-open"),
          /* @__PURE__ */ a.jsx("p", { children: k ? u("home.noResults") : u("home.empty") }),
          k && /* @__PURE__ */ a.jsx(
            oe,
            {
              id: "home-clear",
              type: "button",
              variant: "default",
              onClick: () => e.setQuery({ query: "", templatesOnly: !1 }),
              children: u("home.clear")
            }
          )
        ] }),
        /* @__PURE__ */ a.jsxs("div", { className: "home-grid", children: [
          d?.unreadable.map(({ id: T, reason: A }) => /* @__PURE__ */ a.jsxs("article", { className: "home-card home-unreadable", "data-home-unreadable": T, "aria-disabled": "true", children: [
            tt("warning-circle"),
            /* @__PURE__ */ a.jsx("strong", { children: T }),
            /* @__PURE__ */ a.jsx("span", { children: u("projects.unreadable") }),
            /* @__PURE__ */ a.jsx("small", { children: A })
          ] }, T)),
          d?.projects.map((T) => /* @__PURE__ */ a.jsx(
            Ak,
            {
              project: T,
              disambiguate: x.has(T.name || T.id),
              host: t,
              thumbnails: n,
              date: w
            },
            T.id
          ))
        ] }),
        f && /* @__PURE__ */ a.jsx(
          oe,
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
      /* @__PURE__ */ a.jsx(Ik, { host: t, first: j })
    ] })
  ] });
}
function Lk(e) {
  We("studio-home", e.root, /* @__PURE__ */ a.jsx(Dk, { ...e }));
}
function Ku(e, t, n) {
  let o = -1, r = -1;
  for (const s of e) {
    if (s.y >= n) break;
    s.y + s.height <= t || (o < 0 && (o = s.index), r = s.index);
  }
  return o < 0 ? null : { first: o, last: r };
}
function zk(e, t) {
  if (!e.length) return null;
  const n = t.y, o = t.y + t.height, r = Ku(e, n, o), s = (p) => {
    const h = e[p];
    return h.x >= t.x + t.width || h.x + h.width <= t.x;
  };
  let i = r;
  if (r) {
    let { first: p, last: h } = r;
    for (; p <= h && s(p); ) p += 1;
    for (; h > p && s(h); ) h -= 1;
    i = p <= h ? { first: p, last: h } : null;
  }
  const c = e.length - 1, l = e.findIndex((p) => p.y >= o), d = r ? { first: Math.max(0, r.first - 1), last: Math.min(c, r.last + 1) } : l < 0 ? { first: c, last: c } : { first: Math.max(0, l - 1), last: l }, f = Ku(e, n - t.height, o + t.height) ?? d;
  return {
    visible: i,
    near: d,
    mounted: { first: Math.min(d.first, f.first), last: Math.max(d.last, f.last) }
  };
}
function Jm(e, t, n) {
  const o = Math.max(t.x, n.x), r = Math.max(t.y, n.y), s = Math.min(t.x + t.width, n.x + n.width), i = Math.min(t.y + t.height, n.y + n.height);
  if (s <= o || i <= r) return null;
  const c = e.width / t.width, l = e.height / t.height;
  return {
    x: (o - t.x) * c,
    y: (r - t.y) * l,
    width: (s - o) * c,
    height: (i - r) * l
  };
}
function Ok(e) {
  const { view: t, window: n, density: o } = e, r = e.zoom * o, s = t.y + t.height / 2, i = ({ slot: f }) => Math.max(0, f.y - s, s - f.y - f.height), c = (f, p) => p !== null && f.index >= p.first && f.index <= p.last, l = [...e.pages].sort((f, p) => i(f) - i(p) || f.slot.index - p.slot.index), d = [[], [], [], []];
  for (const f of l) {
    const { slot: p, shown: h } = f, v = c(p, n.visible);
    if (!v && !c(p, n.near)) continue;
    const g = xm(f, r), b = { pageId: f.pageId, scale: g, region: null, idle: !v && !e.moving }, w = h.current && h.scale !== null;
    if (e.moving) {
      h.scale === null && d[v ? 0 : 3].push(b);
      continue;
    }
    if (!v) {
      (!w || h.scale !== g) && d[3].push(b);
      continue;
    }
    if (w || d[0].push(b), e.regions && jm(g, r)) {
      const x = Jm(f, p, t), N = x && km(f, x, r, Math.round(e.margin * o));
      x && N && !h.sharp(N, x) && d[1].push({ pageId: f.pageId, scale: N.scale, region: N, idle: !1 });
    }
    w && h.scale !== g && d[h.scale < g ? 1 : 2].push(b);
  }
  return d.flat();
}
const $k = 2;
class Fk {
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
      if (t.idle ? this.running.size > 0 || !this.quiet() : this.running.size >= $k) break;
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
const us = [500, 1e3, 2e3, 4e3, 8e3], _k = 100;
class Bk {
  failures = /* @__PURE__ */ new Map();
  /** Records a failed request. Returns the time of the next try, or null for none. */
  failed(t, n, o, r) {
    const s = (this.failures.get(t)?.count ?? 0) + 1;
    this.failures.delete(t), this.failures.set(t, { page: n, count: s, at: o + (us[s - 1] ?? 0), final: r });
    for (const i of this.failures.keys()) {
      if (this.failures.size <= _k) break;
      this.failures.delete(i);
    }
    return this.next(t);
  }
  /** When a request can be sent: 0 for one that has not failed, null for never. */
  next(t) {
    const n = this.failures.get(t);
    return n ? n.final || n.count > us.length ? null : n.at : 0;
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
const Vk = 64 * 1024 * 1024;
class Hk {
  entries = /* @__PURE__ */ new Map();
  pages = /* @__PURE__ */ new Map();
  limit;
  createUrl;
  revokeUrl;
  total = 0;
  names = 0;
  constructor(t = {}) {
    this.limit = t.limit ?? Vk, this.createUrl = t.createUrl ?? ((n) => URL.createObjectURL(n)), this.revokeUrl = t.revokeUrl ?? ((n) => URL.revokeObjectURL(n));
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
${o}`, i = this.entries.get(s);
    if (i && this.rank(t, i.content) > this.rank(t, n)) return null;
    i && this.remove(s, i);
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
const qk = 132, Uk = 96;
function sa(e, t, n, o) {
  const r = document.createElement("button");
  r.type = "button", r.className = `page-stack-button ${e}`;
  const s = document.createElement("i");
  return s.className = `ph ${t}`, s.setAttribute("aria-hidden", "true"), r.append(s), o && r.append(o), r.addEventListener("click", (i) => {
    i.stopPropagation(), n();
  }), r;
}
function Vr(e, t) {
  e.title !== t && (e.title = t, e.setAttribute("aria-label", t));
}
function aa(e, t, n, o, r) {
  e.style.left = `${t}px`, e.style.top = `${n}px`, o !== void 0 && (e.style.width = `${o}px`), r !== void 0 && (e.style.height = `${r}px`);
}
class sn {
  constructor(t, n) {
    this.root = t, this.host = n, this.queue = new Fk({
      quiet: () => !n.loading() && this.viewNow?.moving === !1,
      onIdle: () => this.drawState()
    }), this.add = sa("page-add-below", "ph-plus", () => n.addAt(this.layoutNow?.stack.slots.length ?? 0), " ");
  }
  root;
  host;
  store = new Hk();
  queue;
  mounted = /* @__PURE__ */ new Map();
  add;
  layoutNow = null;
  viewNow = null;
  retries = new Bk();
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
    Vr(this.add, this.host.text("addTitle", 0));
    const r = this.host.text("add", 0);
    this.add.lastChild.textContent !== r && (this.add.lastChild.textContent = r);
    const s = t.stack.slots[t.stack.slots.length - 1], i = Math.max(140, s?.width ?? t.width);
    aa(this.add, (t.width - i) / 2, t.stack.addY, i);
  }
  /**
   * States the pages that a project has now. With `listed` they are its page
   * list: each other page of the project is gone and gives its pictures back.
   */
  note(t, n, o, r) {
    const s = /* @__PURE__ */ new Set();
    for (const c of n) {
      const l = sn.key(t, c.pageId);
      if (s.add(l), c.pageId === o && c.revision === void 0) continue;
      const d = this.store.content(l);
      this.store.note(l, c) !== d && this.retries.forget((f) => f === l);
    }
    if (!r) return;
    const i = (c) => c.startsWith(`${t}
`) && !s.has(c);
    this.store.forget(i), this.retries.forget(i);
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
    const r = zk(o, t.rect);
    if (!r) return;
    const s = document.activeElement, i = /* @__PURE__ */ new Set();
    for (const l of o) {
      const d = this.mounted.get(l.pageId);
      (l.index >= r.mounted.first && l.index <= r.mounted.last || d && s !== null && this.nodes(d).some((p) => p.contains(s))) && i.add(l.pageId);
    }
    let c = this.add.parentElement !== this.root;
    for (const l of [...this.mounted.values()])
      i.has(l.pageId) || this.unmount(l);
    for (const l of o)
      !i.has(l.pageId) || this.mounted.has(l.pageId) || (this.mount(l, n), c = !0);
    for (const l of this.mounted.values()) {
      const d = r.visible !== null && l.slot.index >= r.visible.first && l.slot.index <= r.visible.last;
      d && !l.inView && this.retries.seen(sn.key(n.project, l.pageId)), l.inView = d;
    }
    (c || [...this.mounted.values()].some((l) => this.hasActions(l) && !l.actions.parentElement)) && this.order(), this.request(n, t, r);
  }
  /** The stored pixels of a page as it is now, or newer than its page list: the URL and the scale, or null. */
  held(t, n, o) {
    const r = sn.key(t, n), s = this.store.best(r, o), i = this.store.content(r);
    return s && i !== null && this.store.rank(r, s.content) >= this.store.rank(r, i) ? { url: s.url, scale: s.scale } : null;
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
    return t.name === null || t.slot.width >= qk;
  }
  mount(t, n) {
    const { pageId: o } = t, r = () => this.mounted.get(o)?.slot.index ?? t.index, s = n.stack.slots.length, i = o === n.active;
    let c = null;
    s > 1 && (c = document.createElement("div"), c.className = i ? "page-name active" : "page-name");
    const l = document.createElement("div");
    l.className = "page-actions";
    const d = sa("page-duplicate", "ph-copy", () => this.host.duplicate(o)), f = sa("page-add-after", "ph-plus", () => this.host.addAt(r() + 1));
    l.append(d, f);
    const p = t.index < s - 1 ? sa("page-insert", "ph-plus", () => this.host.addAt(r() + 1)) : null;
    let h = null;
    i || (h = document.createElement("button"), h.type = "button", h.className = "page-ghost", h.dataset.pageId = o, h.addEventListener("click", (g) => {
      g.stopPropagation(), this.host.show(o);
    }));
    const v = { pageId: o, name: c, actions: l, duplicate: d, addAfter: f, insert: p, ghost: h, base: null, region: null, loading: null, slot: t, inView: !1 };
    this.mounted.set(o, v), this.position(v, t);
  }
  position(t, n) {
    const o = this.layoutNow;
    t.slot = n;
    const r = n.index + 1;
    if (t.name) {
      const s = this.host.text("name", r);
      t.name.textContent !== s && (t.name.textContent = s), aa(t.name, n.x, n.y - 34);
    }
    this.hasActions(t) || t.actions.remove(), Vr(t.duplicate, this.host.text("duplicate", r)), Vr(t.addAfter, this.host.text("addAfter", r)), t.actions.style.top = `${n.y - 34}px`, t.actions.style.right = `${o.width - n.x - n.width}px`, t.insert && (Vr(t.insert, this.host.text("insert", r)), aa(t.insert, o.width / 2 - 12, n.y + n.height + 8)), t.ghost && (Vr(t.ghost, this.host.text("show", r)), aa(t.ghost, n.x, n.y, n.width, n.height));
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
    const { project: r } = t, s = [], i = new Map(t.pages.map((f) => [f.pageId, f]));
    for (const f of this.mounted.values()) {
      const p = i.get(f.pageId);
      if (!f.ghost || !p) continue;
      const h = sn.key(r, f.pageId);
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
          sharp: (b, w) => g(f.region) && Math.abs(f.region.scale - b.scale) <= b.scale * 1e-9 && Cm(f.region.region, w, p, 0.5 / b.scale)
        }
      }), f.region && !n.moving && !Jm(p, f.slot, n.rect) && this.dropRegion(f);
    }
    const c = Ok({
      pages: s,
      window: o,
      view: n.rect,
      zoom: n.zoom,
      density: n.density,
      moving: n.moving,
      regions: this.host.regions(),
      margin: Uk
    }), l = [], d = Date.now();
    for (const f of c) {
      const p = i.get(f.pageId), h = sn.key(r, f.pageId), v = this.store.content(h);
      if (v === null) continue;
      const { region: g, scale: b } = f, w = [h, v, b, ...g ? [g.x, g.y, g.w, g.h] : []].join(`
`), x = this.retries.next(w);
      if (x !== null) {
        if (x > d) {
          this.lookAgain(x);
          continue;
        }
        l.push({
          key: w,
          idle: f.idle,
          run: async (N) => {
            let j;
            try {
              j = await this.host.fetch(r, p, b, g, N);
            } catch (T) {
              if (N.aborted) return;
              const A = this.retries.failed(w, h, Date.now(), this.host.refused(T));
              A !== null && this.lookAgain(A);
              return;
            }
            if (N.aborted) return;
            const k = this.store.answered(h, v, j.revision);
            j.revision !== null && k !== null && k !== this.store.content(h) && this.host.outdated(r), k !== null && (g ? await this.showRegion(f.pageId, h, k, g, j.blob, N) : this.store.put(h, k, b, j.blob) !== null && this.arrived(f.pageId, h));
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
    o?.ghost && this.viewNow && this.layoutNow && n === sn.key(this.layoutNow.project, t) && this.showStored(o, n, this.viewNow);
  }
  /** Shows the best stored image of a page, when it is better than the one that shows. */
  showStored(t, n, o) {
    if (!this.layoutNow.pages.find((p) => p.pageId === t.pageId) || !t.ghost) return;
    const s = o.zoom * o.density, i = this.store.best(n, Math.min(1, s));
    if (!i) return;
    const c = t.base;
    if (c && (c.content === i.content ? c.scale === i.scale : this.store.rank(n, c.content) > this.store.rank(n, i.content)) || c && c.content === i.content && o.moving && c.scale > i.scale || t.loading === i.url) return;
    t.loading = i.url;
    const l = i.image ?? document.createElement("img");
    i.image || (l.alt = "", l.draggable = !1, l.decoding = "async", l.src = i.url, i.image = l);
    const d = { image: l, content: i.content, scale: i.scale }, f = () => {
      t.loading = null, t.base?.image.remove(), t.base = d, t.ghost.prepend(l), this.matchRegion(t);
    };
    if (!c || l.complete) {
      f();
      return;
    }
    l.decode().then(() => !0, () => !1).then((p) => {
      t.loading !== i.url || this.mounted.get(t.pageId) !== t || (p ? f() : t.loading = null);
    });
  }
  async showRegion(t, n, o, r, s, i) {
    const c = URL.createObjectURL(s), l = document.createElement("img");
    l.className = "page-region", l.alt = "", l.draggable = !1, l.src = c;
    const d = await l.decode().then(() => !0, () => !1), f = this.mounted.get(t), p = this.layoutNow?.pages.find((h) => h.pageId === t);
    if (!d || i.aborted || !f?.ghost || !p || !this.store.usable(n, o)) {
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
const Wk = {
  Canvas: "canvas.section",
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
}, Kk = {
  Canvas: "ph-frame-corners",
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
function Gk({ title: e, initiallyOpen: t, bodyElement: n }) {
  Me();
  const o = `section-${e}`, [r, s] = m.useState(() => {
    const l = Ur(o);
    return l === "open" || l !== "closed" && t ? e : null;
  }), i = Wk[e], c = i ? u(i) : e;
  return /* @__PURE__ */ a.jsx(
    Ae,
    {
      value: r,
      onChange: (l) => {
        s(l), Rr(o, l ? "open" : "closed");
      },
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "dock-accordion",
      classNames: { item: "dock-section", control: "dock-section-control", panel: "dock-section-panel", content: "dock-section-content" },
      children: /* @__PURE__ */ a.jsxs(Ae.Item, { value: e, children: [
        /* @__PURE__ */ a.jsx(Ae.Control, { children: /* @__PURE__ */ a.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
          /* @__PURE__ */ a.jsx("span", { className: "dock-section-icon", children: /* @__PURE__ */ a.jsx("i", { className: `ph ${Kk[e] ?? "ph-sliders-horizontal"}`, "aria-hidden": "true" }) }),
          /* @__PURE__ */ a.jsx(X, { component: "span", className: "dock-section-heading", children: c })
        ] }) }),
        /* @__PURE__ */ a.jsx(Ae.Panel, { children: /* @__PURE__ */ a.jsx("div", { ref: (l) => {
          l && n.parentElement !== l && l.append(n);
        } }) })
      ] })
    }
  );
}
let Yk = 0;
function Xk(e, t, n) {
  const o = document.createElement("div");
  o.className = "dock-section-host", e.append(o);
  const r = document.createElement("div");
  r.className = "dock-section-body";
  const s = `inspector-section-${++Yk}`, i = We(
    s,
    o,
    /* @__PURE__ */ a.jsx(Gk, { title: t, initiallyOpen: n, bodyElement: r })
  );
  return {
    body: r,
    destroy() {
      i(), o.remove();
    }
  };
}
const Jk = Ja().catch((e) => ({ error: e })), Zk = zf().catch(() => null), Qk = Gv();
function sd(e) {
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
let y = sd(null);
function ad(e) {
  return {
    state: sd(e),
    layerQuery: "",
    historySnapshot: null,
    activeDock: "layers",
    templateDraft: null,
    canvasDrafts: /* @__PURE__ */ new Map(),
    thumbnailRevision: 0
  };
}
const ie = new NS(), Pt = new iS(), yr = /* @__PURE__ */ new Map(), Ln = [];
let qc = 0;
Pt.onSettled = (e) => {
  !e.ok && !e.superseded && qc++, Ln.push({
    label: e.label,
    ok: e.ok,
    superseded: e.superseded,
    at: performance.now() - e.waitedMs,
    waitedMs: e.waitedMs,
    ranMs: e.ranMs,
    previewSettledAt: null
  }), Ln.length > 50 && Ln.shift(), Qm();
};
function Uc(e, t) {
  eb(e, t);
}
let Zm = !1;
Pt.onActiveChange = (e, t) => {
  Zm = e, !t && (e ? (Yv("info"), Uc("ph-circle-notch", "save.working")) : Xv() !== "error" && Uc("ph-check-circle", "save.allChangesSaved"));
};
function eC() {
  for (let e = Ln.length - 1; e >= 0; e--) {
    const t = Ln[e];
    if (t && t.previewSettledAt === null) {
      t.previewSettledAt = performance.now();
      break;
    }
  }
  Qm();
}
const tC = new URLSearchParams(window.location.search).has("perf");
window.__assemblashPerf = Ln;
function Qm() {
  if (!tC) return;
  let e = document.getElementById("assemblash-perf");
  e || (e = document.createElement("div"), e.id = "assemblash-perf", e.setAttribute(
    "style",
    "position:fixed;bottom:8px;left:8px;z-index:9999;font:11px/1.5 ui-monospace,monospace;background:rgba(0,0,0,.82);color:#eee;padding:6px 9px;border-radius:6px;pointer-events:none;white-space:pre"
  ), document.body.append(e));
  const t = Ln[Ln.length - 1], n = t && t.previewSettledAt !== null ? `${Math.round(t.previewSettledAt - t.at)}ms` : "…";
  e.textContent = t ? `${t.label}: waited ${t.waitedMs}ms, ran ${t.ranMs ?? "–"}ms, settled ${n}
queue ${Pt.size}, records ${Ln.length}` : "no interactions yet";
}
const id = "#3366cc";
function nC(e) {
  return typeof e == "string" ? e : null;
}
const eg = "#111111", tg = 2, oC = ["rect", "ellipse"];
function rC(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.shape;
    if (typeof n == "string") return n;
  }
  return null;
}
function Gu(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
function sC(e) {
  if (e.type !== "image") return null;
  const t = e.crop;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t, o = n.x, r = n.y, s = n.width, i = n.height;
    if (typeof o == "number" && typeof r == "number" && typeof s == "number" && typeof i == "number")
      return { x: o, y: r, width: s, height: i };
  }
  return null;
}
function aC(e) {
  return e.type !== "image" && e.type !== "svg" ? null : (y.document?.assets ?? []).find((t) => t.id === e.asset) ?? null;
}
let At = null, cd = 0, Nt = null, Po = [], ln = null, fs = null;
function Z(e) {
  const t = document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Yu(e) {
  const t = document.createElement("span");
  return t.dataset.i18n = e, t.textContent = u(e), t;
}
const lt = xS(), cr = HS(Z("command-palette-root"));
let ps = "", cn = null, wr = "layers";
const iC = ek(Z("structure-panel"), {
  document: null,
  selectedIds: [],
  query: ps,
  history: cn,
  dock: wr
}, {
  setQuery(e) {
    ps = e, _t();
  },
  select(e, t) {
    y.selection = t ? y.selection.includes(e) ? y.selection.filter((n) => n !== e) : [...y.selection, e] : [e], _t(), wt(), yt(), window.matchMedia("(max-width: 720px)").matches && ms()?.type !== "text" && jn(!1);
  },
  toggleVisibility(e) {
    const t = y.document && Ue(ze(y.document)).find((n) => n.layer.id === e)?.layer;
    t && ge(t.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: e, visible: t.visible === !1 });
  },
  toggleLocked(e) {
    const t = y.document && Ue(ze(y.document)).find((n) => n.layer.id === e)?.layer;
    t && ge(t.locked ? "unlock layer" : "lock layer", { op: "setLocked", id: e, locked: !t.locked });
  },
  rename(e, t) {
    ge("rename layer", { op: "rename", id: e, name: t || void 0 });
  },
  reorder(e, t, n) {
    const o = n.at === "root" ? { at: "root", index: n.index } : { at: "in", parent: n.parent, index: n.index };
    ge("reorder layer", { op: "reorder", id: e, to: o });
  },
  groupSelection() {
    y.selection.length < 2 || ge("group", { op: "group", ids: [...y.selection] });
  },
  deleteSelection() {
    ys();
  },
  undo() {
    S.undo.click();
  },
  redo() {
    S.redo.click();
  },
  showDock(e) {
    wo(e);
  },
  contextMenu(e, t, n) {
    wt(), yt(), ws(t, n);
  }
});
function ng() {
  return S.canvas.dataset.view !== "moving" && S.canvas.dataset.view !== "loading" && !y.drag && !Nt && !y.editingText && !S.overlay.querySelector(".selection-marquee");
}
Nb(ng);
Eb(() => Pt.active);
const Dt = Ek(Z("context-menu-root")), S = {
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
}, ld = $j(Z("selection-tools-root"), S.stageViewport, Fs);
Jv(
  S.statusChromeRoot,
  (e) => {
    lg(e);
  },
  (e) => {
    Of(ig, e), Bf(null);
  }
);
Zv(Z("agents-indicator-root"));
const vo = RS({
  openProject: (e) => Ya(e),
  search: () => {
    Ce("search", async () => {
      await Wi(void 0, !0);
    });
  },
  openPageSet: (e) => {
    it(), Ce("open page set", () => n1(e));
  },
  openChanged: (e) => {
    const t = S.projectMenu.parentElement, n = S.projectMenu.contains(document.activeElement);
    t.toggleAttribute("data-open", e), S.projectAdd.setAttribute("aria-expanded", String(e)), !e && n && S.projectAdd.focus();
  }
}, document.querySelector(".project-combobox"));
S.projectAdd.addEventListener("click", () => vo.setOpen());
S.projectMenu.addEventListener("keydown", (e) => {
  e.key !== "Escape" || !S.projectMenu.parentElement.hasAttribute("data-open") || (e.preventDefault(), e.stopPropagation(), vo.setOpen(!1), S.projectAdd.focus());
});
S.projectMenu.addEventListener("focusout", (e) => {
  if (!S.projectMenu.parentElement.hasAttribute("data-open")) return;
  const t = e.relatedTarget;
  !(t instanceof Node) || S.projectMenu.contains(t) || S.projectAdd.contains(t) || vo.setOpen(!1);
});
const cC = fS(), og = mS();
function Ms(e, t, n, o) {
  cC.request(e, t, n, o);
}
function ye(e, t = "info") {
  rb(e, t);
}
const oo = { families: [], faces: [] };
let wa = null;
const Zn = /* @__PURE__ */ new Map();
let Xu = "";
async function Ce(e, t) {
  await Pt.enqueue({ label: e, coalesceKey: null, run: t, onError: (n) => Yt(e, n) });
}
function Qt() {
  return y.project && y.document ? { project: y.project, document: y.document.id } : null;
}
function As(e) {
  return y.project === e.project && y.document?.id === e.document;
}
function et(e) {
  const t = ot.get(e.project);
  return t ? fb(t, e.document) : $o(e.project) === e.document ? e.document : null;
}
function bo(e) {
  if (y.document && As(e)) return y.document;
  throw new Ze(y.project === e.project ? "editNotSentPage" : "editNotSent", "edit not sent", null);
}
function Ds(e, t) {
  const n = Qt();
  n && Ce(e, async () => t(n, bo(n)));
}
const lC = {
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
function Ls(e) {
  const t = vm(e);
  if (t) return t;
  const n = lC[e.code];
  return n ? u(n) : `${e.message} (${e.code})`;
}
function Yt(e, t) {
  Uc("ph-warning-circle", "save.needsAttention"), t instanceof Ze ? ye(Ls(t), "error") : ye(u("errors.unexpected", { message: String(t) }), "error");
}
Z("add-template-section").append(Z("templates-mantine-mount"));
const Hn = DS({
  project: () => y.project,
  document: () => y.document,
  say: ye,
  guard: Ce,
  refresh: () => Be()
}), dn = new Tk(), Zr = new Xm(S.canvasEmpty), xr = aS({
  project: () => y.project,
  document: () => y.document,
  say: ye,
  guard: Ce,
  refresh: () => Be(),
  fontsChanged: (e) => {
    tb(e.families.length);
    const t = JSON.stringify(e);
    wa !== null && wa !== t && (Zr.invalidate(), Ro.invalidate()), wa = t, oo.families = [...e.families], oo.faces = [...e.faces], yt();
  }
}, Z("fonts-mantine-mount")), dC = xr.reload().catch(() => {
  wa = "";
}), rg = Mj({
  project: () => y.project,
  document: () => y.document,
  pageSet: () => {
    const e = ie.active?.group;
    return e ? { set: e.set, count: e.count } : null;
  },
  say: ye,
  guard: Ce
}), sg = dS({
  create: async (e, t, n, o) => {
    let r = !1;
    return await Ce("create", async () => {
      Ed() && (await ob(e, t, n, o, e), r = !0, await nv(e) && ye(u("projects.created", { id: e })));
    }), r;
  }
}), Wc = X0({ say: ye });
Lk({
  root: S.canvasEmpty,
  model: dn,
  thumbnails: Zr,
  host: {
    create: (e) => sg.open(e),
    open: Ya,
    duplicate: Pd,
    rename: rv,
    remove: sv,
    export: (e) => {
      Ce("export project", async () => {
        await Ks(e), ie.active?.id === e && y.project === e && y.document && rg.open();
      });
    },
    fonts: () => {
      Ce("fonts", () => zo());
    },
    agents: () => {
      Wc.open();
    },
    copyConfig: () => {
      Wc.copyConfig();
    }
  }
});
S.agents.addEventListener("click", () => {
  lt.isOpen() && lt.close();
}, { capture: !0 });
const ag = "assemblash-follow-v1";
function hs() {
  return _f(ag) !== "off";
}
function uC(e = "settings-agents") {
  S.settingFollow.checked = hs();
  const t = Mr(), n = t === "pseudo" ? "en" : t;
  S.settingLanguage.value = n, lt.open(e, { follow: hs(), language: n });
}
S.settings.addEventListener("click", () => uC());
S.settingLanguage.value = Mr();
S.settingLanguage.addEventListener("change", () => {
  ly(S.settingLanguage.value);
});
iy(() => {
  qo();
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
  e && (S.canvasImage.alt = u("canvas.previewAlt", { name: e })), y.document && (S.version.textContent = we(Ie(y.document)), ul(
    `${we(Math.round(y.document.canvas.width))} × ${we(Math.round(y.document.canvas.height))}`
  ), Nr());
});
S.settingFollow.addEventListener("change", () => {
  Of(ag, S.settingFollow.checked ? "on" : "off"), S.settingFollow.checked && Mn(!0);
});
S.settingsFontsOpen.addEventListener("click", () => {
  lt.close(), Ce("fonts", () => zo(!0));
});
const ig = "assemblash-update-banner-v1";
async function cg() {
  let e;
  try {
    e = await Mf();
  } catch {
    return;
  }
  dd(e);
}
function dd(e) {
  gn.status(e), cb(e), S.settingUpdateCheck.checked = e.consent === "notify", lb(e.consent === null);
  const t = _f(ig), n = e.newer && !!e.latest && t !== e.latest;
  Bf(n && e.latest ? {
    version: e.latest,
    text: u("updates.versionAvailable", { latest: e.latest, current: e.current }),
    notesUrl: e.notesUrl ?? null
  } : null);
}
async function lg(e) {
  try {
    const t = await nb(e);
    dd(t), ye(t.consent === "notify" ? u("updates.checkOn") : u("updates.checkOff"));
  } catch (t) {
    Yt(u("updates.saveChoiceFailed"), t), cg();
  }
}
S.settingUpdateCheck.addEventListener("change", () => {
  lg(S.settingUpdateCheck.checked ? "notify" : "off");
});
S.settingsForm.addEventListener("submit", (e) => {
  e.submitter?.value === "cancel" && lt.close();
});
function ms() {
  if (!y.document || y.selection.length !== 1) return null;
  const e = y.selection[0];
  return Ue(ze(y.document)).find(({ layer: t }) => t.id === e)?.layer ?? null;
}
function Kt() {
  if (!y.document) return [];
  const e = new Set(y.selection);
  return Ue(ze(y.document)).map(({ layer: t }) => t).filter((t) => e.has(t.id));
}
function jr(e, t = !1) {
  const n = Ta(e);
  if (n && (!t || e.protected || e.readOnly)) return n;
  if (!y.document) return null;
  const o = Ue(ze(y.document));
  let r = o.find((s) => s.layer.id === e.id)?.parent;
  for (; r; ) {
    const s = o.find((c) => c.layer.id === r);
    if (!s) break;
    const i = Ta(s.layer);
    if (i) return i;
    r = s.parent;
  }
  return null;
}
function dt(e) {
  return jr(e) === null;
}
function Kc() {
  if (!y.document || y.selection.length === 0) return !1;
  const e = Ue(ze(y.document)), t = new Set(y.selection);
  return y.selection.every((n) => {
    const o = e.find((s) => s.layer.id === n);
    if (!o || !dt(o.layer) || !vd(e, o.parent) || o.layer.transform.width <= 0 || o.layer.transform.height <= 0) return !1;
    let r = o.parent;
    for (; r; ) {
      if (t.has(r)) return !1;
      r = e.find((s) => s.layer.id === r)?.parent ?? null;
    }
    return !0;
  });
}
function fC(e, t) {
  let n = 0, o = { x: 0, y: 0 };
  const r = () => {
    window.clearTimeout(n), n = 0;
  };
  e.addEventListener("pointerdown", (s) => {
    s.pointerType !== "touch" && s.pointerType !== "pen" || (o = { x: s.clientX, y: s.clientY }, n = window.setTimeout(() => {
      ws(o.x, o.y), navigator.vibrate?.(20);
    }, 550));
  }), e.addEventListener("pointermove", (s) => {
    Math.hypot(s.clientX - o.x, s.clientY - o.y) > 8 && r();
  }), e.addEventListener("pointerup", r), e.addEventListener("pointercancel", r);
}
let Ju = null, Gc;
const dg = "assemblash-pan-hint-v1";
function pC() {
  try {
    return window.sessionStorage.getItem(dg) !== null;
  } catch {
    return !1;
  }
}
function hC() {
  window.clearTimeout(Gc), S.canvasHints.hidden = !0;
  try {
    window.sessionStorage.setItem(dg, "panned");
  } catch {
  }
}
function mC() {
  !y.project || Ju === y.project || pC() || (Ju = y.project, S.canvasHints.hidden = !1, window.clearTimeout(Gc), Gc = window.setTimeout(() => {
    S.canvasHints.hidden = !0;
  }, 5e3));
}
let xa = 0;
async function Be(e = null, t = !1) {
  it();
  const n = y.project;
  if (!n) return;
  const o = ++xa, r = await Oi(n, e);
  if (o !== xa || y.project !== n) return;
  const s = await (t ? ri : ml)(n, r);
  o !== xa || y.project !== n || vC(n, s);
}
const ot = /* @__PURE__ */ new Map(), ug = new db();
let gs = !1;
function Zu(e, t) {
  return JSON.stringify(e?.pages.map((n) => n.pageId === t ? [n.pageId] : [n.pageId, n.width, n.height, n.revision ?? n.version]) ?? null);
}
async function Oi(e, t = null) {
  const n = ug.start(e);
  let o;
  try {
    o = await Tf(e);
  } catch (d) {
    throw n(!1), d;
  }
  const r = e === y.project ? y.document?.id ?? null : null, s = Zu(ot.get(e), r);
  n(!0) && (ot.set(e, o), ll(e, o?.root ?? null), o && r && kt.note(e, o.pages, r, !0));
  const i = ot.get(e) ?? null, c = t !== null && i?.pages.some((d) => d.pageId === t), l = ub(i, c ? t : $o(e) ?? dl(e));
  return e === y.project && (r && Ss(e, et({ project: e, document: r })), Ba(), fg(), r && !S.canvas.hidden && !bt && Zu(i, r) !== s && Nr()), l;
}
function Lr(e, t = 0) {
  Oi(e).then((n) => {
    e !== y.project || !y.document || (n !== $o(e) ? Ce("follow pages", () => Be()) : Gs && gC(e, y.document.id));
  }).catch((n) => {
    t === 0 && Yt("pages", n);
    const o = rs(n) ? void 0 : us[t];
    o !== void 0 && window.setTimeout(() => {
      e === y.project && Lr(e, t + 1);
    }, o);
  });
}
let Qu = null;
function gC(e, t) {
  const n = ot.get(e)?.pages.find((r) => r.pageId === t)?.revision, o = `${e}
${t}
${n}`;
  n === void 0 || Qu === o || (Qu = o, Mn(!1, { project: e, documentId: t }));
}
function Qr() {
  kt.doubt(), y.project && ot.get(y.project) && Lr(y.project);
}
function ud(e) {
  kt.forget(e), ot.delete(e), ug.release(e), ll(e, null), Ss(e, null);
}
function vC(e, t) {
  y.document && y.document.id !== t.id && (yC(t.id), ie.active && Cg(ie.active.record), y.drag && Wa(y.drag), y.drag = null, y.selection = [], $t());
  const n = et({ project: e, document: t.id });
  Ss(e, n), dl(e) !== n && si(e, n), yo(t, !1, !0), Ba();
}
function fg() {
  if (!y.project) return;
  const e = ot.get(y.project);
  e ? (S.undo.disabled = !e.canUndo, S.redo.disabled = !e.canRedo) : cn && (S.undo.disabled = cn.position === 0, S.redo.disabled = cn.position >= cn.head);
}
function bC(e, t) {
  const n = ot.get(e) ?? null;
  ot.set(t, n), ll(t, n?.root ?? null), Ss(t, $o(e)), si(t, dl(e));
}
function fn() {
  const e = y.project ? ot.get(y.project) : null;
  return e ? e.pages.map((t) => t.pageId) : y.document ? [y.document.id] : [];
}
function zn() {
  return y.project ? $o(y.project) ?? ot.get(y.project)?.root ?? y.document?.id ?? null : null;
}
function Ba() {
  const e = y.project ? ot.get(y.project) ?? null : null, t = y.project ? $o(y.project) : null;
  gb({
    index: vb(e, t),
    count: e ? Math.max(e.pages.length, 1) : 1,
    busy: gs,
    open: !!(y.project && y.document)
  });
}
function $i() {
  const e = y.project ? ot.get(y.project) : null, t = y.document;
  return e?.pages.some((n) => n.pageId === t?.id) ? e.pages : t ? [{ pageId: t.id, width: t.canvas.width, height: t.canvas.height, version: Ie(t) }] : [];
}
function pg(e) {
  if (!y.document) return { left: 0, right: 0, top: 0, bottom: 0 };
  const t = window.devicePixelRatio || 1, { extents: n } = hl($i(), y.document.id, e, e.scale, t), o = (r) => Math.ceil(r * t - 1e-6) / t;
  return { left: o(n.side), right: o(n.side), top: o(n.top), bottom: o(n.bottom) };
}
function hg(e, t) {
  return { left: e.left + t.left, right: e.right + t.right, top: e.top + t.top, bottom: e.bottom + t.bottom };
}
function yC(e) {
  const t = zn();
  if (!y.document || !t || t === e || S.canvas.hidden) return;
  if (yn(), qs(), y.zoom === null || !y.pan || !es) {
    y.pan = null;
    return;
  }
  const n = hl($i(), t, es, es.scale, window.devicePixelRatio || 1).slots.find((o) => o.pageId === e);
  n && (y.pan = { x: y.pan.x + n.x, y: y.pan.y + n.y });
}
const kt = new sn(S.pageStack, {
  fetch: (e, t, n, o, r) => $f(
    Mo(e, t.version, n, { pageId: t.pageId, encode: "fast", ...o ? { region: o } : {} }),
    r
  ),
  outdated: (e) => Lr(e),
  refused: rs,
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
    Ce("show page", () => fd(e));
  },
  duplicate: (e) => {
    gs || Ce("duplicate page", () => gg(e));
  },
  addAt: (e) => {
    gs || Ce("add page", () => mg(e));
  },
  regions: () => Sr,
  loading: () => $s.pendingKey !== null || En.pendingKey !== null
});
function wC(e) {
  const t = y.document;
  if (!y.project || !t) {
    kt.layout(null);
    return;
  }
  const n = $i(), o = hl(n, t.id, e, e.scale, window.devicePixelRatio || 1), r = n === ot.get(y.project)?.pages;
  kt.layout({ project: y.project, pages: n, listed: r, active: t.id, stack: o, width: e.width });
}
function zs(e = bt !== null || co !== 0) {
  if (!y.document || S.canvas.hidden || !Pn) return;
  const t = bt, n = t ? t.zoom / t.from : 1, o = t ? {
    x: (t.view.left - t.left - t.x) / n,
    y: (t.view.top - t.top - t.y) / n,
    width: t.view.width / n,
    height: t.view.height / n
  } : { x: Pn.left - Lo.x, y: Pn.top - Lo.y, width: Xc.width, height: Xc.height };
  kt.look({ rect: o, zoom: pd * n, density: window.devicePixelRatio || 1, moving: e });
}
async function mg(e) {
  await Os(
    { action: "insert", at: e },
    (t) => t.pageIds[0] ?? null,
    (t) => u("pages.added", { index: vg(t, t.pageIds[0]) })
  );
}
async function gg(e) {
  await Os(
    { action: "duplicate", pageId: e },
    (t) => t.pageIds[0] ?? null,
    (t) => u("pages.duplicated", { index: vg(t, t.pageIds[0]) })
  );
}
async function fd(e) {
  if (!y.project) return;
  await Be(e, !0);
  const n = fn();
  ye(u("pages.shown", { index: n.indexOf(zn() ?? "") + 1, count: n.length }));
}
async function Os(e, t, n) {
  const o = y.project;
  if (o) {
    gs = !0, Ba();
    try {
      const r = await Sb(o, e, fn());
      await Be(t(r)), ye(n(r));
    } finally {
      gs = !1, Ba();
    }
  }
}
function vg(e, t) {
  return t ? e.pages.indexOf(t) + 1 : 0;
}
const On = document.createElement("input");
On.type = "file";
On.multiple = !0;
On.accept = "image/png,image/jpeg,image/webp,image/gif";
On.hidden = !0;
document.body.append(On);
On.addEventListener("change", () => {
  const e = [...On.files ?? []];
  On.value = "", e.length && Ds("add images as pages", async (t) => {
    const n = [];
    for (const r of e) n.push((await ti(t.project, et(t), r)).asset.id);
    const o = fn().indexOf(t.document) + 1;
    await Os(
      { action: "insertImages", assets: n, at: o },
      (r) => r.pageIds[0] ?? null,
      (r) => Ke("pages.imagesAdded", r.pageIds.length)
    );
  });
});
Pb({
  previous: () => {
    Ce("show page", () => tf(-1));
  },
  next: () => {
    Ce("show page", () => tf(1));
  },
  add: () => {
    Ce("add page", () => mg(fn().indexOf(zn() ?? "") + 1));
  },
  // These three name the page that the person saw, also when the action waits.
  duplicate: () => {
    const e = zn();
    e && Ce("duplicate page", () => gg(e));
  },
  addImages: () => On.click(),
  moveUp: () => ef(-1),
  moveDown: () => ef(1),
  remove: () => {
    const e = y.project, t = zn();
    t && Ce("remove page", () => xC(e, t));
  }
});
async function xC(e, t) {
  const n = e !== null && e === y.project ? ot.get(e) : null, o = fn().indexOf(t);
  if (!n || o < 0 || !window.confirm(u("pages.removeConfirm", { index: o + 1 }))) return;
  const r = t === zn() ? Gb(n, t) : null;
  await Os(
    { action: "remove", pageId: t },
    () => r,
    () => u("pages.removed")
  );
}
function ef(e) {
  const t = zn();
  t && Ce("move page", async () => {
    const n = fn().indexOf(t), o = n + e;
    n < 0 || o < 0 || o >= fn().length || await Os(
      { action: "move", pageId: t, to: o },
      () => t,
      () => u("pages.moved", { index: o + 1 })
    );
  });
}
async function tf(e) {
  const t = fn()[fn().indexOf(zn() ?? "") + e];
  t && await fd(t);
}
function yo(e, t = !1, n = !1) {
  const o = t && !y.selection.length && y.document?.id === e.id && JSON.stringify(y.document.canvas) === JSON.stringify(e.canvas) && JSON.stringify(y.document.assets) === JSON.stringify(e.assets), r = y.drag?.mode === "resize" ? y.drag : Nt;
  r && (e.id !== y.document?.id || Ie(e) !== r.version) && it(), e !== nf && (nf = e, Fn += 1, Kf());
  const s = y.document;
  y.document = e, qm(e);
  const i = s !== e && (!s || Ie(s) !== Ie(e) || JSON.stringify(s) !== JSON.stringify(e));
  y.project && ot.get(y.project)?.pages.find((d) => d.pageId === e.id)?.revision === void 0 && kt.store.note(sn.key(y.project, e.id), { version: Ie(e) }, i && s?.id === e.id), ie.active && i && (ie.active.record.thumbnailRevision++, en()), Vf(y.project, e), y.selection = y.selection.filter(
    (d) => Ue(ze(e)).some(({ layer: f }) => f.id === d)
  ), S.version.textContent = we(Ie(e)), S.canvasEmpty.hidden = !0, S.canvas.hidden = !1, S.canvasControlsRoot.hidden = !1, tl && (tl = !1, ho(!0, !1)), mC(), ul(
    `${we(Math.round(e.canvas.width))} × ${we(Math.round(e.canvas.height))}`
  ), y.slots = e.slots ?? [], ln !== null && Ie(e) !== ln && $t();
  const c = `${y.project ?? ""}
${e.canvas.width}
${e.canvas.height}`, l = c !== Jc;
  Jc = c, CC(e), Nr(), md(), l ? qn() : gd(), _t(), wt(), o || yt(), bg(n);
}
function bg(e = !1) {
  !e && y.project && ot.get(y.project) && Lr(y.project), jC().catch((t) => Yt("presets", t)), OC().catch((t) => Yt("history", t));
}
let Yc = 0;
async function jC() {
  if (!y.project) return;
  const e = ++Yc, t = await yb(y.project);
  e === Yc && (y.presets = t);
}
const SC = 110, yg = 96, kC = 96;
let bt = null, $n = 0, co = 0, pd = 1, Lo = { x: 0, y: 0 }, hd = null, Xc = { width: 0, height: 0 }, es = null, Pn = null, Jc = null;
function an() {
  S.canvas.dataset.view = bt !== null || co !== 0 ? "moving" : $s.pendingKey !== null || En.pendingKey !== null ? "loading" : "settled";
}
function wg() {
  an(), kt.pump();
}
const $s = new wm({ onIdle: wg }), En = new wm({ onIdle: wg });
let Hr = 0, Va = null, Fn = 0, nf = null, Sr = !1, of = null, Gr = null, _n = null, To = null, ja = null;
async function xg() {
  await Promise.all([$s.idle(), En.idle(), kt.idle()]);
}
function CC(e) {
  if (!y.project) return;
  const t = sn.key(y.project, e.id);
  if (ja === t) return;
  const n = ja !== null;
  if (ja = t, !n) return;
  kr(), Ha(null), _n = null;
  const o = kt.held(y.project, e.id, Ho());
  o && (Ha(o.url), _n = { project: y.project, revision: Fn, scale: o.scale });
}
function Ha(e) {
  const t = S.canvasImage.src;
  e === null ? S.canvasImage.removeAttribute("src") : S.canvasImage.src = e, t.startsWith("blob:") && t !== e && !kt.store.owns(t) && URL.revokeObjectURL(t);
}
function md(e = 0) {
  if (!y.project || !y.document) return;
  const t = y.project, n = Ie(y.document), o = Fn, r = Ho(), s = $i().length > 1 ? sn.key(t, y.document.id) : null, i = s === null ? null : kt.store.content(s);
  Va = r, Hr += 1;
  const c = Hr;
  $s.request(`${t}
${n}
${r}
${Hr}`, async (l) => {
    let d;
    try {
      d = await $f(Mo(t, n, r, { encode: "fast" }), l);
    } catch (g) {
      if (l.aborted || Hf(g)) return;
      e === 0 && Yt("preview", g);
      const b = rs(g) ? void 0 : us[e];
      if (b === void 0) {
        Hr === c && !rs(g) && (Va = null);
        return;
      }
      window.setTimeout(() => {
        Hr === c && y.project === t && Fn === o && md(e + 1);
      }, b);
      return;
    }
    const f = y.document;
    if (l.aborted || y.project !== t || !f || Fn !== o)
      return;
    const { blob: p, revision: h } = d, v = s !== null && i !== null ? kt.store.answered(s, i, h) : null;
    Ha((s !== null && v !== null ? kt.store.put(s, v, r, p) : null) ?? URL.createObjectURL(p)), _n = { project: t, revision: o, scale: r }, !y.drag && (ln === null || n >= ln) && $t(), S.canvasImage.dataset.previewName = f.name ?? t, S.canvasImage.alt = u("canvas.previewAlt", { name: f.name ?? t }), To && !Sg() && kr(), kg(), eC();
  }), an();
}
function NC() {
  !y.document || Ho() === Va || md();
}
function Fs() {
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
function _s(e = Fs()) {
  if (!y.document) return 1;
  const t = Math.max(1, S.stageViewport.clientWidth - e.left - e.right), n = Math.max(1, S.stageViewport.clientHeight - e.top - e.bottom);
  return Math.min(
    t / y.document.canvas.width,
    n / y.document.canvas.height,
    1
  );
}
function Bs() {
  return y.zoom ?? _s();
}
function Ho() {
  if (!y.document) return 1;
  const e = Math.max(1, window.devicePixelRatio || 1);
  return xm(y.document.canvas, Bs() * e);
}
function jg() {
  return pd * (window.devicePixelRatio || 1);
}
function Sg() {
  return !Sr || !y.document || S.canvas.hidden ? !1 : jm(Ho(), jg());
}
function kr() {
  const e = To;
  To = null, e && (e.image.remove(), URL.revokeObjectURL(e.url));
}
function kg() {
  const e = To;
  if (!e) return;
  const t = y.document !== null && e.project === y.project && e.revision === Fn, n = _n !== null && _n.project === e.project && _n.revision === e.revision;
  e.image.hidden = !(t || n);
}
function rf() {
  Sr && (Sr = !1, console.warn("the engine does not render preview regions; the editor shows the whole-canvas preview only"), kr());
}
function gd() {
  if (!y.project || !y.document || S.canvas.hidden || !Sg()) {
    En.cancel();
    const f = y.document ? Ho() : 0;
    (!Sr || !y.document || S.canvas.hidden || _n !== null && _n.scale >= f) && kr(), an();
    return;
  }
  const e = y.project, t = { width: y.document.canvas.width, height: y.document.canvas.height }, n = Ie(y.document), o = Fn, r = window.devicePixelRatio || 1, s = jg(), i = Sm(t, wd(S.canvas), Cr()), c = i && km(t, i, s, Math.round(kC * r));
  if (!i || !c) {
    En.cancel(), kr(), an();
    return;
  }
  const l = To;
  if (l && l.project === e && l.revision === o && Math.abs(l.region.scale - c.scale) <= c.scale * 1e-9 && Cm(l.region, i, t, 0.5 / c.scale)) {
    En.cancel(), an();
    return;
  }
  const d = [e, o, c.scale, c.x, c.y, c.w, c.h].join(`
`);
  if (d === of) {
    En.cancel(), an();
    return;
  }
  En.request(d, async (f) => {
    let p;
    try {
      const x = await fr(
        Mo(e, n, c.scale, { region: c, encode: "fast" }),
        f
      ), N = Kj(new Uint8Array(await x.slice(0, 24).arrayBuffer()));
      if (N && !Iu(N, c.pixels)) {
        rf();
        return;
      }
      p = URL.createObjectURL(x);
    } catch (x) {
      if (f.aborted || Hf(x)) return;
      x instanceof Ze && x.code === "previewTooLarge" ? of = d : rs(x) ? Yt("preview", x) : EC(d, x);
      return;
    }
    const h = document.createElement("img");
    h.id = "canvas-region", h.alt = "", h.draggable = !1, h.src = p;
    const v = await h.decode().then(() => !0, () => !1), g = f.aborted || y.project !== e || !y.document || Fn !== o, b = v && Iu({ width: h.naturalWidth, height: h.naturalHeight }, c.pixels);
    if (v && !b && rf(), g || !b) {
      URL.revokeObjectURL(p);
      return;
    }
    h.style.left = `${c.x / t.width * 100}%`, h.style.top = `${c.y / t.height * 100}%`, h.style.width = `${c.w / t.width * 100}%`, h.style.height = `${c.h / t.height * 100}%`, h.dataset.version = String(n), h.dataset.scale = String(c.scale), h.dataset.region = [c.x, c.y, c.w, c.h].join(",");
    const w = To;
    To = { project: e, revision: o, region: c, url: p, image: h }, Gr = null, kg(), S.canvasImage.after(h), w && (w.image.remove(), URL.revokeObjectURL(w.url));
  }), an();
}
function EC(e, t) {
  const n = { key: e, count: Gr?.key === e ? Gr.count + 1 : 1 };
  n.count === 1 && Yt("preview", t);
  const o = us[n.count - 1];
  Gr = o === void 0 ? null : n, o !== void 0 && window.setTimeout(() => {
    Gr === n && co === 0 && gd();
  }, o);
}
function PC() {
  y.document && Sm(y.document.canvas, wd(S.canvas), Cr()) && NC(), gd();
}
function _t() {
  iC.setSnapshot({
    document: y.document,
    selectedIds: y.selection,
    query: ps,
    history: cn,
    dock: wr,
    thumbnails: TC()
  });
}
let sf = null, af = null;
function TC() {
  return y.project !== sf && (sf = y.project, Tb(y.project)), !y.project || !y.document || (y.document !== af && (af = y.document, Kf()), Ue(ze(y.document)).length > Rb) ? null : {
    project: y.project,
    version: Ie(y.document),
    canvas: { width: y.document.canvas.width, height: y.document.canvas.height }
  };
}
function vs(e, t) {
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
function vd(e, t) {
  let n = t;
  for (; n; ) {
    const o = e.find((r) => r.layer.id === n);
    if (!o || o.layer.transform.flipHorizontal || o.layer.transform.flipVertical) return null;
    n = o.parent;
  }
  return vs(e, t);
}
function wt() {
  if (ld.reposition(), S.overlay.replaceChildren(), !y.document) return;
  const { width: e, height: t } = y.document.canvas, n = Ue(ze(y.document)), o = n.flatMap(({ layer: l, parent: d }) => {
    const f = vd(n, d);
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
      f.shiftKey || f.ctrlKey || f.metaKey ? y.selection = y.selection.includes(l.layer.id) ? y.selection.filter((p) => p !== l.layer.id) : [...y.selection, l.layer.id] : y.selection.includes(l.layer.id) || (y.selection = [l.layer.id]), _t(), yt(), wt();
    }), d.addEventListener("dblclick", (f) => {
      f.stopPropagation(), l.layer.type === "text" && Er(l.layer);
    }), d.addEventListener("contextmenu", (f) => {
      f.preventDefault(), y.selection.includes(l.layer.id) || (y.selection = [l.layer.id]), _t(), yt(), wt(), ws(f.clientX, f.clientY);
    }), fC(d), S.overlay.append(d);
  }
  const r = o.filter(({ layer: l }) => y.selection.includes(l.id));
  if (r.length === 0) return;
  Rg(r.map(({ layer: l }) => l.id));
  const s = r.length === 1 ? {
    x: r[0].x,
    y: r[0].y,
    width: r[0].width,
    height: r[0].height
  } : ed(r.map((l) => ({
    x: l.x,
    y: l.y,
    width: l.width,
    height: l.height,
    rotation: l.layer.transform.rotation ?? 0
  }))), i = document.createElement("div");
  if (i.className = "handle-box", i.style.left = `${s.x / e * 100}%`, i.style.top = `${s.y / t * 100}%`, i.style.width = `${s.width / e * 100}%`, i.style.height = `${s.height / t * 100}%`, i.style.transformOrigin = "center", r.length === 1 && (i.style.transform = `rotate(${r[0]?.layer.transform.rotation ?? 0}deg)`), i.dataset.ids = y.selection.join(","), i.addEventListener("contextmenu", (l) => {
    l.preventDefault(), l.stopPropagation(), ws(l.clientX, l.clientY);
  }), r.every(({ layer: l }) => dt(l))) {
    i.addEventListener("pointerdown", (d) => vc(d, r, s, "move")), i.addEventListener("dblclick", (d) => {
      d.stopPropagation();
      const f = r.length === 1 && r[0]?.layer.type === "text" ? r[0].layer : null;
      f && Er(f);
    }), Kc() || (i.title = u("canvas.resizeUnavailable"));
    for (const d of Kc() ? ["nw", "n", "ne", "e", "se", "s", "sw", "w"] : []) {
      const f = document.createElement("button");
      f.type = "button", f.className = `resize-handle handle-${d}`, f.dataset.handle = d, f.dataset.resizeHandle = d, f.setAttribute("aria-label", u("canvas.resizeHandle", { handle: d })), f.title = u("canvas.resizeHelp"), f.setAttribute("aria-description", f.title), f.dataset.i18nAttr = "title:canvas.resizeHelp;aria-description:canvas.resizeHelp", f.addEventListener("pointerdown", (p) => {
        p.stopPropagation(), vc(p, r, s, "resize", d);
      }), i.append(f);
    }
    const l = document.createElement("button");
    l.type = "button", l.className = "rotation-handle", l.setAttribute("aria-label", u("canvas.rotateSelection")), l.dataset.i18nAttr = "aria-label:canvas.rotateSelection", l.innerHTML = '<i class="ph ph-arrow-clockwise" aria-hidden="true"></i>', l.addEventListener("pointerdown", (d) => {
      d.stopPropagation(), vc(d, r, s, "rotate");
    }), i.append(l);
  } else
    i.classList.add("guarded"), i.title = r.map(({ layer: l }) => jr(l)).filter(Boolean).join("; ");
  S.overlay.append(i);
}
let qa = null;
function Cg(e) {
  if (!y.document) return;
  const t = qa?.();
  t ? e.canvasDrafts.set(y.document.id, t) : e.canvasDrafts.delete(y.document.id);
}
function RC(e) {
  const t = Qt();
  if (!y.document || !t) return;
  const n = y.document.canvas, o = ie.active?.record.canvasDrafts.get(t.document), r = document.createElement("form");
  r.id = "canvas-settings", r.className = "canvas-settings", r.setAttribute("aria-label", u("canvas.settingsLabel")), r.innerHTML = [
    '<h2 data-i18n="common.canvas">Canvas</h2>',
    '<div class="property-grid"><div class="field" id="canvas-width-mount"></div><div class="field" id="canvas-height-mount"></div></div>',
    '<div class="canvas-background-field"><span data-i18n="common.background">Background</span><div id="canvas-background-paint"></div></div>',
    '<div id="canvas-background-image-mount"></div>',
    '<div class="canvas-transparent" id="canvas-transparent-mount"></div>',
    '<fieldset class="canvas-anchor-fieldset" aria-describedby="canvas-anchor-hint">',
    '<legend data-i18n="canvas.anchor">Anchor</legend><div class="canvas-size-anchor-grid" id="canvas-size-anchor-grid"></div>',
    '<p id="canvas-anchor-hint" class="hint" data-i18n="canvas.anchorHint">Keep this point fixed when resizing. Layers keep their size.</p></fieldset>',
    '<div id="canvas-apply-mount"></div>'
  ].join("");
  const s = r.querySelector("#canvas-width-mount"), i = r.querySelector("#canvas-height-mount");
  let c = null, l = null, d = null;
  Ee.push(jt(s, {
    id: "canvas-width",
    label: () => u("canvas.widthPx"),
    value: o?.width ?? String(n.width),
    type: "number",
    min: 0,
    step: "any",
    onMount: (C) => {
      c = C, L();
    },
    onCommit: () => {
    }
  })), Ee.push(jt(i, {
    id: "canvas-height",
    label: () => u("canvas.heightPx"),
    value: o?.height ?? String(n.height),
    type: "number",
    min: 0,
    step: "any",
    onMount: (C) => {
      l = C, L();
    },
    onCommit: () => {
    }
  }));
  const f = r.querySelector("#canvas-transparent-mount"), p = r.querySelector("#canvas-size-anchor-grid"), h = r.querySelector(".canvas-anchor-fieldset"), v = r.querySelector("#canvas-apply-mount");
  let g = o?.background ?? n.background ?? "#ffffff", b = n.backgroundImage ?? null, w = o?.transparent ?? n.background == null, x = o?.anchor ?? "top-left";
  qa = () => c && l && d && !d.disabled ? { width: c.value, height: l.value, background: g, transparent: w, anchor: x } : void 0, Sa(
    r.querySelector("#canvas-background-paint"),
    "canvas-background",
    u("common.background"),
    g,
    !1,
    (C) => {
      g = C, w = !1, k(), L();
    }
  );
  const N = () => ({
    id: "canvas-transparent",
    label: () => u("canvas.transparentBackground"),
    checked: w,
    onChange(C) {
      w = C, L();
    }
  });
  let j = Jr(f, N());
  Ee.push(() => j());
  function k() {
    yl(() => {
      j(), j = Jr(f, N());
    });
  }
  const T = bk(p, x, !0, (C) => {
    x = C, L();
  });
  Ee.push(T.destroy), Ee.push(mk(r.querySelector("#canvas-background-image-mount"), {
    assets: y.document.assets ?? [],
    value: b,
    onChange(C) {
      b = C, ge(C ? "set canvas background image" : "clear canvas background image", C ? { op: "updateCanvas", backgroundImage: C } : { op: "updateCanvas", clearBackgroundImage: !0 }, void 0, t);
    },
    onUpload(C) {
      Ce("upload canvas background image", async () => {
        bo(t);
        const M = await ti(t.project, et(t), C), P = {
          op: "updateCanvas",
          backgroundImage: { asset: M.asset.id, fit: b?.fit ?? "fill" }
        }, O = await mo(t.project, et(t), P, M.version);
        ye(u("status.editDone", { version: O.version })), O.document ? yo(O.document) : await Be();
      });
    }
  })), Ee.push(mt(v, {
    id: "canvas-apply",
    type: "submit",
    label: () => u("canvas.applyChanges"),
    className: "primary",
    disabled: !0,
    onMount: (C) => {
      d = C, L();
    },
    onClick: () => {
    }
  }));
  const A = () => !!(c && l && (Number(c.value) !== n.width || Number(l.value) !== n.height));
  function L() {
    if (!(!c || !l || !d)) {
      for (const C of [c, l])
        C.setCustomValidity(Number.isFinite(C.valueAsNumber) && C.valueAsNumber > 0 ? "" : u("canvas.invalidDimension"));
      h.disabled = !A(), T.setState(x, !A()), d.disabled = !A() && cf(w ? null : g, n.background ?? null);
    }
  }
  r.addEventListener("input", L), r.addEventListener("change", L), r.addEventListener("submit", (C) => {
    if (C.preventDefault(), L(), !d || d.disabled || !r.reportValidity() || !c || !l) return;
    const M = w ? null : g, P = {
      op: "updateCanvas",
      ...A() ? { width: Number(c.value), height: Number(l.value), anchor: x } : {},
      ...cf(M, n.background ?? null) ? {} : { background: M }
    }, O = ie.active?.record.canvasDrafts, D = qa?.();
    d.disabled = !0, O?.delete(t.document), ge("update canvas", P, () => {
      D && !As(t) && O?.set(t.document, D);
    }, t);
  }), L(), e.append(r);
}
function bs(e, t) {
  const n = Xk(
    e,
    t,
    !["Clip and mirror", "Appearance", "Effects", "Presets", "Slots"].includes(t)
  );
  return Eg.push(n.destroy), n.body;
}
const Ng = [], Ee = [], Eg = [];
let ro = 0;
function Sa(e, t, n, o, r, s, i, c, l = !1) {
  Ee.push(sk(e, { id: t, label: n, value: o, disabled: r, onCommit: s, className: i, clear: c, compact: l }));
}
function cf(e, t) {
  return JSON.stringify(e) === JSON.stringify(t);
}
function lf(e, t) {
  const n = oS({ store: () => oo }, (o) => {
    ge("change font", { op: "update", id: e.id, fontFamily: o });
  });
  return Ng.push(n), n.setFamily(e.fontFamily), n.setDisabled(t), n;
}
let df = "";
function IC(e) {
  const t = e.map((n) => n.id).join(",");
  t !== df && e.length === 1 && e[0]?.type === "text" && (wo("properties"), window.matchMedia("(max-width: 720px)").matches && !lr() && jn(!0)), df = t;
}
function yt() {
  yl(MC);
}
function MC() {
  qa = null;
  for (const P of Ng.splice(0)) P.destroy();
  for (const P of Ee.splice(0)) P();
  for (const P of Eg.splice(0)) P();
  Oc(S.inspector), Oc(S.advancedInspector), S.inspector.replaceChildren(), S.advancedInspector.replaceChildren();
  let e = S.advancedInspector;
  const t = (P) => (e = bs(S.advancedInspector, P), e), n = Kt(), o = n.length === 1 ? n[0] ?? null : null;
  IC(n);
  const r = n.map((P) => P.id).join(",");
  if (r !== Xu && (Zn.clear(), Xu = r), S.deleteLayer.disabled = n.length === 0 || n.some((P) => !dt(P)), S.groupLayers.disabled = n.length < 2 || n.some((P) => !dt(P)), Sd(n), S.inspector.hidden = n.length === 0, ld.set(n.length ? kd(n) : [], n.some((P) => !!P.protected)), n.length === 0) {
    const P = document.createElement("p");
    if (P.className = "empty-panel-copy", P.dataset.i18n = y.document ? "editor.setCanvasHint" : "editor.openProjectHint", P.textContent = u(y.document ? "editor.setCanvasHint" : "editor.openProjectHint"), e.append(P), y.document) {
      const O = bs(S.advancedInspector, "Canvas");
      RC(O);
    }
    return;
  }
  const s = n.some((P) => !dt(P));
  let i = 0;
  const c = (P, O, D, F = s, _ = "toolbar-action", V, R = !1) => {
    const E = document.createElement("span");
    return E.className = "inspector-button-host", E.style.display = "contents", Ee.push(mt(E, {
      id: `inspector-action-${++i}`,
      label: () => u(P),
      icon: O,
      className: _,
      iconOnly: R,
      tooltip: !0,
      disabled: F,
      onMount(I) {
        V?.(I);
      },
      onClick: D
    })), E;
  };
  if (o?.type === "text") {
    const P = document.createElement("label");
    P.className = "toolbar-field toolbar-font", P.append(Yu("editor.fontFamily")), P.firstElementChild?.classList.add("sr-only");
    const O = lf(o, s);
    P.append(O.root), S.inspector.append(P);
    const D = document.createElement("span");
    D.className = "toolbar-field toolbar-number", Ee.push(jt(D, {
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
        ge("change font size", {
          op: "update",
          id: o.id,
          fontSize: Number(V)
        });
      }
    })), S.inspector.append(D);
    const F = document.createElement("div");
    F.className = "toolbar-paint", Sa(
      F,
      "text-color",
      u("editor.textColour"),
      o.color ?? "#000000",
      s,
      (V) => {
        ge("change colour", { op: "update", id: o.id, color: V });
      },
      "toolbar-colour",
      void 0,
      !0
    ), S.inspector.append(F);
    for (const [V, R] of [
      ["left", "ph-text-align-left"],
      ["center", "ph-text-align-center"],
      ["right", "ph-text-align-right"],
      ["justify", "ph-text-align-justify"]
    ]) {
      const E = {
        left: "editor.alignLeft",
        center: "editor.alignCenter",
        right: "editor.alignRight",
        justify: "editor.alignJustify"
      }[V], I = c(E, R, () => {
        ge(`align text ${V}`, { op: "update", id: o.id, align: V });
      }, s, "icon-button toolbar-icon", ($) => {
        const B = (o.align ?? "left") === V;
        $.dataset.textAlign = V, $.classList.toggle("selected", B), $.setAttribute("aria-pressed", String(B));
      }, !0);
      S.inspector.append(I);
    }
    const _ = document.createElement("span");
    _.className = "toolbar-divider", S.inspector.append(_);
  } else {
    const P = document.createElement("span");
    P.className = "selection-label", n.length === 1 ? P.textContent = o?.type ?? u("editor.layerGeneric") : (P.dataset.i18nCount = "editor.layerCount", P.dataset.count = String(n.length), P.textContent = Ke("editor.layerCount", n.length)), S.inspector.append(P);
  }
  const l = n.map((P) => P.id);
  if (S.inspector.append(
    c("editor.centreHorizontally", "ph-align-center-horizontal", () => {
      ge("centre horizontally", { op: "centerOnCanvas", ids: l, axis: "horizontal" });
    }, s, "toolbar-action toolbar-compact"),
    c("editor.centreVertically", "ph-align-center-vertical", () => {
      ge("centre vertically", { op: "centerOnCanvas", ids: l, axis: "vertical" });
    }, s, "toolbar-action toolbar-compact"),
    c("position.title", "ph-bounding-box", () => Un(), !1, "toolbar-action position-button")
  ), l.length > 1 && S.inspector.append(c("layers.groupButton", "ph-stack", () => {
    ge("group", { op: "group", ids: l });
  })), S.inspector.append(c("editor.duplicate", "ph-copy", () => {
    Et("duplicate", l.map((P) => ({ op: "duplicate", id: P })));
  })), !o) {
    const P = document.createElement("p");
    P.className = "empty-panel-copy";
    const O = n.filter((F) => F.type === "text"), D = O.length > 1 && new Set(O.map((F) => F.fontFamily)).size > 1;
    P.dataset.i18n = D ? "properties.mixedFonts" : "editor.selectionCountHint", P.textContent = D ? u("properties.mixedFonts") : u("editor.selectionCountHint", { count: n.length }), e.append(P);
    return;
  }
  const d = jr(o);
  if (d) {
    const P = document.createElement("p");
    P.className = "guarded-note", P.textContent = d, e.append(P);
  }
  const f = (P, O, D, F = "number", _, V, R = !1) => {
    const E = document.createElement("div");
    E.className = "field", Ee.push(jt(E, {
      id: V ?? `field-${P.replaceAll(".", "-")}`,
      label: () => u(P),
      value: O,
      type: F,
      className: V,
      disabled: d !== null || R,
      list: _,
      scrub: P === "properties.fontSize" ? { min: 1 } : P === "properties.cornerRadius" || P === "properties.clipRadius" ? { min: 0 } : void 0,
      onCommit(I) {
        if (I === O) return;
        const $ = D(I);
        $ && ge(`change ${u(P)}`, $);
      }
    })), e.append(E);
  }, p = (P, O, D, F, _, V = !1) => {
    const R = document.createElement("div");
    R.className = "field", Ee.push(jt(R, {
      id: O,
      label: () => u(P),
      value: D,
      className: O,
      disabled: d !== null || V,
      options: F,
      onCommit: _
    })), e.append(R);
  }, h = (P, O, D, F, _) => {
    const V = document.createElement("div");
    V.className = "field paint-field", Sa(
      V,
      O,
      u(P),
      D,
      d !== null,
      (R) => {
        ge(`change ${u(P)}`, F(R));
      },
      O,
      _ ? {
        label: u("canvas.none"),
        className: _.className,
        title: u("canvas.removeColor", { label: u(P).toLowerCase() }),
        disabled: _.disabled,
        onClear: _.onClear
      } : void 0
    ), e.append(V);
  };
  if (o.type === "text") {
    e = t("Typography");
    const P = document.createElement("span");
    P.style.display = "contents", Ee.push(mt(P, {
      id: "edit-layer-text",
      label: () => u("canvas.editText"),
      icon: "ph-pencil-simple",
      className: "wide-action edit-text-button",
      disabled: d !== null,
      onClick: () => Er(o)
    })), e.append(P);
    const O = oo.families.includes(o.fontFamily), D = document.createElement("div");
    D.className = "current-font-summary";
    const F = document.createElement("strong");
    F.className = "current-font-family", F.textContent = o.fontFamily;
    const _ = document.createElement("span");
    if (_.className = "current-font-face", _.textContent = `${o.fontWeight ?? 400} · ${o.fontStyle ?? "normal"} · ${o.fontSize} px`, D.append(F, _), O) {
      const z = document.createElement("span");
      z.className = "current-font-specimen";
      const Y = oo.faces.find(
        (Q) => Q.family === o.fontFamily && Q.weight === (o.fontWeight ?? 400) && Q.style === (o.fontStyle ?? "normal")
      );
      if (Y)
        Em(z, Y);
      else {
        const Q = document.createElement("span");
        Q.className = "font-specimen-status", Q.textContent = u("fonts.previewUnavailable"), z.append(Q);
      }
      D.append(z);
    } else {
      const z = document.createElement("p");
      z.className = "current-font-status", z.dataset.i18n = "properties.fontMissing", z.textContent = u("properties.fontMissing");
      const Y = document.createElement("span");
      Y.style.display = "contents", Ee.push(mt(Y, {
        id: "install-fonts",
        label: () => u("fonts.installFonts"),
        className: "small",
        onClick: () => {
          Ce("fonts", () => zo(!0));
        }
      })), D.append(z, Y);
    }
    e.append(D);
    const V = document.createElement("label");
    V.className = "field", V.append(Yu("properties.font"));
    const R = lf(o, d !== null);
    V.append(R.root), e.append(V), f("properties.fontSize", String(o.fontSize), (z) => ({ op: "update", id: o.id, fontSize: Number(z) })), f("properties.lineHeight", String(o.lineHeight ?? 1.2), (z) => ({ op: "update", id: o.id, lineHeight: Number(z) })), f("properties.paragraphSpacing", String(o.paragraphSpacing ?? 0), (z) => ({ op: "update", id: o.id, paragraphSpacing: Number(z) }));
    const E = Pm(o.fontFamily, oo.faces);
    if (E.length) {
      const z = o.fontWeight ?? 400, Y = o.fontStyle ?? "normal", Q = [.../* @__PURE__ */ new Set([
        ...E.filter((ae) => ae.style === Y).map((ae) => ae.weight),
        z
      ])].sort((ae, re) => ae - re);
      p(
        "properties.weight",
        "font-weight",
        String(z),
        Q.map((ae) => ({ value: String(ae), label: String(ae) })),
        (ae) => {
          ge("change Weight", { op: "update", id: o.id, fontWeight: Number(ae) });
        }
      );
    } else
      f("properties.weight", String(o.fontWeight ?? 400), (z) => ({ op: "update", id: o.id, fontWeight: Number(z) }));
    f("properties.letterSpacing", String(o.letterSpacing ?? 0), (z) => ({ op: "update", id: o.id, letterSpacing: Number(z) }));
    const I = o.fontStyle ?? "normal", $ = o.fontWeight ?? 400, B = E.filter((z) => z.weight === $).map((z) => z.style === "oblique" ? "italic" : z.style), G = E.length ? [.../* @__PURE__ */ new Set([...B, I])] : [I];
    if (p(
      "properties.style",
      "font-style",
      o.fontStyle ?? "normal",
      G.map((z) => ({ value: z, label: z })),
      (z) => {
        ge("change font style", { op: "update", id: o.id, fontStyle: z });
      }
    ), p(
      "properties.verticalAlign",
      "vertical-align",
      o.verticalAlign ?? "top",
      ["top", "middle", "bottom"].map((z) => ({ value: z, label: z })),
      (z) => {
        ge("change vertical align", { op: "update", id: o.id, verticalAlign: z });
      }
    ), h(
      "properties.colour",
      "text-fill",
      o.color ?? "#000000",
      (z) => ({ op: "update", id: o.id, color: z })
    ), h(
      "properties.strokeColour",
      "text-stroke",
      o.stroke?.color ?? "#000000",
      (z) => ({ op: "update", id: o.id, stroke: { color: z, width: o.stroke?.width ?? 1 } }),
      { className: "text-stroke-none", disabled: !o.stroke, onClear: () => {
        ge("clear text stroke", { op: "update", id: o.id, stroke: null });
      } }
    ), f("properties.strokeWidth", String(o.stroke?.width ?? 1), (z) => ({ op: "update", id: o.id, stroke: { color: o.stroke?.color ?? "#000000", width: Number(z) } })), y.project && y.document) {
      const z = pf(y.project, y.document, o), Y = document.createElement("div");
      e.append(Y), Ee.push(fk(Y, {
        capture: z,
        layer: o,
        drafts: yr,
        disabled: d !== null,
        fonts: { store: () => oo },
        submit: BC,
        reload: async () => {
          const Q = await Pt.outcome("reload runs", async () => {
            if (y.project !== z.project || y.document?.id !== z.document) throw new Error(u("runs.notSent"));
            const ae = await ri(z.project, et(z));
            if (y.project !== z.project || y.document?.id !== z.document) throw new Error(u("runs.notSent"));
            const re = Ue(ze(ae)).find((ue) => ue.layer.id === z.layer)?.layer;
            if (!re || re.type !== "text") throw new Error(u("runs.notSent"));
            yr.set(zi(z), Km(pf(z.project, ae, re))), yo(ae);
          });
          return Q.status === "refused" ? String(Q.error) : null;
        }
      }));
    }
  }
  t("Transform");
  const v = document.createElement("div");
  v.className = "property-grid";
  const g = (P, O, D) => {
    const F = `transform-${P.split(".").at(-1)}`, _ = document.createElement("div");
    _.className = "field", Ee.push(jt(_, {
      id: F,
      label: () => u(P),
      value: O,
      type: "number",
      scrub: P === "properties.opacity" ? { min: 0, max: 1, step: 0.01 } : P === "properties.width" || P === "properties.height" ? { min: 1 } : {},
      className: F,
      disabled: d !== null,
      onCommit(V) {
        const R = D(V);
        R && ge(`change ${u(P)}`, R);
      }
    })), v.append(_);
  }, b = o.transform;
  if (g("properties.x", String(b.x), (P) => uf(o, Number(P), b.y)), g("properties.y", String(b.y), (P) => uf(o, b.x, Number(P))), g("properties.width", String(b.width), (P) => ff(o, Number(P), b.height)), g("properties.height", String(b.height), (P) => ff(o, b.width, Number(P))), g("properties.rotation", String(b.rotation ?? 0), (P) => ({ op: "rotate", id: o.id, degrees: Number(P) })), g("properties.opacity", String(o.opacity ?? 1), (P) => ({ op: "update", id: o.id, opacity: Number(P) })), e.append(v), (o.type === "image" || o.type === "svg") && (e = t("Media"), p(
    "properties.fit",
    "layer-fit",
    o.fit ?? "fill",
    Ib.map((P) => ({ value: P, label: P })),
    (P) => {
      ge("change fit", { op: "update", id: o.id, fit: P });
    }
  ), o.type === "image")) {
    const P = sC(o), O = aC(o), D = O?.width ?? null, F = O?.height ?? null, _ = typeof D == "number" && D > 0 && typeof F == "number" && F > 0, V = document.createElement("p");
    V.className = "hint";
    const R = _ ? "canvas.cropAvailableHint" : "canvas.cropUnavailableHint";
    V.dataset.i18n = R, V.textContent = u(R), e.append(V);
    const E = P ?? { x: 0, y: 0, width: D ?? 0, height: F ?? 0 }, I = (z, Y, Q, ae) => {
      f(z, String(Q), (re) => ae(Number(re)), "number", void 0, Y, !_);
    }, $ = (z) => !Number.isFinite(z.x) || !Number.isFinite(z.y) || !(z.width > 0) || !(z.height > 0) ? null : { op: "update", id: o.id, crop: z };
    I("canvas.cropX", "crop-x", E.x, (z) => $({ ...E, x: z })), I("canvas.cropY", "crop-y", E.y, (z) => $({ ...E, y: z })), I("canvas.cropWidth", "crop-width", E.width, (z) => $({ ...E, width: z })), I("canvas.cropHeight", "crop-height", E.height, (z) => $({ ...E, height: z }));
    const B = document.createElement("div");
    B.className = "field";
    const G = document.createElement("span");
    G.style.display = "contents", Ee.push(mt(G, {
      id: "clear-image-crop",
      label: () => u("canvas.clearCrop"),
      title: () => u("canvas.wholeImage"),
      className: "small crop-clear",
      disabled: d !== null || P === null,
      onClick: () => {
        ge("clear crop", { op: "update", id: o.id, crop: null });
      }
    })), B.append(G), e.append(B);
  }
  const w = pb(o);
  if (w) {
    e = t("Generated");
    const P = document.createElement("p");
    if (P.className = "hint", P.dataset.i18n = "generated.inspectorHint", P.textContent = u("generated.inspectorHint"), e.append(P), w.kind === "chart") {
      const F = typeof w.spec.type == "string" ? w.spec.type : "bar";
      p(
        "generated.chartType",
        "generated-layer-chart-type",
        F,
        If.map((_) => ({ value: _, label: u(Dm[_]) })),
        (_) => {
          _ !== F && Ds("change chart type", async (V, R) => {
            const E = await Vd(
              V.project,
              et(V),
              o.id,
              { chartType: _ },
              Ie(R)
            );
            ye(u("generated.regeneratedVersion", { version: E.version })), await Be();
          });
        }
      );
    }
    const O = document.createElement("div");
    O.className = "field";
    const D = document.createElement("span");
    D.style.display = "contents", Ee.push(mt(D, {
      id: "generated-layer-replace-spec",
      label: () => u("generated.replaceSpec"),
      title: () => u("generated.replaceSpecTitle"),
      className: "small",
      disabled: d !== null,
      onClick: () => {
        const F = Qt();
        F && og.replace(w.kind, w.spec, (_) => Jg("replace generated spec", async () => {
          const V = bo(F);
          if (!("spec" in _)) return;
          const R = await Vd(
            F.project,
            et(F),
            o.id,
            { spec: _.spec },
            Ie(V)
          );
          ye(u("generated.regeneratedVersion", { version: R.version })), await Be();
        }));
      }
    })), O.append(D), e.append(O);
  }
  if (o.type === "shape") {
    e = t("Shape");
    const P = cl(o), O = o.stroke?.color ?? eg, D = o.stroke?.width ?? tg, F = (z, Y, Q, ae, re, ue) => {
      const fe = document.createElement("div");
      fe.className = "field shape-field";
      const Ne = document.createElement("span");
      Ne.dataset.i18n = z, Ne.textContent = u(z);
      const te = document.createElement("span");
      te.className = "shape-paint", Sa(
        te,
        Y,
        u(z),
        Q,
        d !== null,
        (W) => {
          ge(`change ${u(z)}`, re(W));
        },
        Y,
        {
          label: u("canvas.none"),
          className: `small ${Y}-none`,
          title: u("canvas.removeColor", { label: u(z).toLowerCase() }),
          disabled: !ae,
          onClear: () => {
            ge(`clear ${u(z)}`, ue());
          }
        }
      ), ae || (te.title = u("canvas.noColor", { label: u(z).toLowerCase() })), fe.append(Ne, te), e.append(fe);
    };
    F(
      "properties.fill",
      "shape-fill",
      o.fill ?? id,
      !!o.fill,
      (z) => ({ op: "update", id: o.id, fill: z }),
      () => ({ op: "update", id: o.id, fill: null })
    ), F(
      "properties.stroke",
      "shape-stroke",
      O,
      !!o.stroke,
      (z) => ({ op: "update", id: o.id, stroke: { color: z, width: D } }),
      () => ({ op: "update", id: o.id, stroke: null })
    ), f(
      "properties.strokeWidth",
      String(D),
      (z) => ({
        op: "update",
        id: o.id,
        stroke: { color: O, width: Number(z) }
      }),
      "number",
      void 0,
      "shape-stroke-width"
    ), P === "rect" && f(
      "properties.cornerRadius",
      String(hb(o)),
      (z) => ({ op: "update", id: o.id, cornerRadius: Number(z) }),
      "number",
      void 0,
      "shape-corner-radius"
    );
    const _ = (z, Y) => {
      const Q = Zn.get(Y);
      if (!Q) return;
      const ae = document.createElement("span");
      ae.className = `control-error ${Y}-note`, ae.textContent = Q, z.append(ae);
    }, V = (z) => (Y) => {
      Zn.set(
        z,
        Y instanceof Ze ? Ls(Y) : String(Y)
      ), yt();
    }, R = document.createElement("div");
    R.className = "field shape-field shape-path";
    const E = o.shape, I = P === "path" && typeof E.d == "string" ? E.d : "";
    Ee.push(jt(R, {
      id: "shape-path-d",
      label: () => u("canvas.pathData"),
      type: "textarea",
      value: I,
      className: "shape-path-d",
      rows: 3,
      maxLength: 2048,
      disabled: d !== null,
      onCommit: (z) => {
        const Y = z.trim();
        !Y || Y === I || (Zn.delete("path-d"), ge("set path data", {
          op: "update",
          id: o.id,
          shape: { kind: "path", d: Y }
        }, V("path-d")));
      }
    })), _(R, "path-d"), e.append(R);
    const $ = document.createElement("div");
    $.className = "field shape-field shape-dash-row";
    const B = (o.stroke?.dashArray ?? []).join(", ");
    Ee.push(jt($, {
      id: "shape-dash",
      label: () => u("canvas.dashPattern"),
      type: "text",
      value: B,
      className: "shape-dash",
      placeholder: u("canvas.dashExample"),
      disabled: d !== null,
      onCommit: (z) => {
        const Y = z.trim();
        Zn.delete("dash");
        const Q = Y ? Y.split(",").map((re) => Number(re.trim())) : [];
        if (Q.some((re) => !Number.isFinite(re) || re <= 0)) {
          Zn.set("dash", u("canvas.dashPositiveError")), yt();
          return;
        }
        if (Q.length > Bd) {
          Zn.set("dash", u("canvas.dashMaxError", { count: Bd })), yt();
          return;
        }
        const ae = {
          ...o.stroke ?? { color: O, width: D },
          dashArray: Q.length ? Q : null
        };
        ge("change dash pattern", { op: "update", id: o.id, stroke: ae }, V("dash"));
      }
    })), _($, "dash"), e.append($);
    const G = (z, Y, Q, ae) => {
      const re = o.stroke?.[Q], ue = typeof re == "string" ? re : null, fe = ue && !ae.includes(ue) ? [...ae, ue] : [...ae];
      p(z, Y, ue ?? ae[0] ?? "", fe.map((Ne) => ({ value: Ne, label: Ne })), (Ne) => {
        const te = {
          ...o.stroke ?? { color: O, width: D },
          [Q]: Ne
        };
        ge(`change ${u(z).toLowerCase()}`, { op: "update", id: o.id, stroke: te });
      });
    };
    if (G("properties.lineCap", "shape-stroke-cap", "lineCap", ["butt", "round", "square"]), G("properties.lineJoin", "shape-stroke-join", "lineJoin", ["miter", "round", "bevel"]), P === "line") {
      const z = (Y, Q, ae) => {
        const re = E[ae], ue = typeof re == "string" && re !== "none" && !["arrow", "circle"].includes(re) ? ["none", "arrow", "circle", re] : ["none", "arrow", "circle"];
        p(
          Y,
          Q,
          typeof re == "string" ? re : "none",
          ue.map((fe) => ({ value: fe, label: fe })),
          (fe) => {
            ge(`change ${u(Y).toLowerCase()}`, {
              op: "update",
              id: o.id,
              [ae]: fe
            });
          }
        );
      };
      z("properties.markerStart", "shape-marker-start", "markerStart"), z("properties.markerEnd", "shape-marker-end", "markerEnd");
    }
  }
  e = t("Clip and mirror");
  const x = rC(o), N = [...oC];
  x && !N.includes(x) && N.push(x), p("properties.clip", "clip-shape", x ?? "none", ["none", ...N].map((P) => ({ value: P, label: P })), (P) => {
    if (P === (x ?? "none")) return;
    const O = P === "none" ? null : P === "rect" ? { shape: "rect", cornerRadius: Gu(o) } : { shape: P };
    ge("change clip", { op: "update", id: o.id, clip: O });
  }), x === "rect" && f(
    "properties.clipRadius",
    String(Gu(o)),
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
  const k = (P, O, D, F) => {
    const _ = document.createElement("div");
    _.className = "field checkbox", Ee.push(Jr(_, {
      id: O,
      label: () => u(P),
      checked: F,
      disabled: d !== null,
      className: O,
      onChange: (V) => {
        ge(u(P).toLowerCase(), { op: "update", id: o.id, [D]: V });
      }
    })), j.append(_);
  };
  k("properties.flipHorizontal", "flip-horizontal", "flipHorizontal", o.transform.flipHorizontal ?? !1), k("properties.flipVertical", "flip-vertical", "flipVertical", o.transform.flipVertical ?? !1), e.append(j), e = t("Appearance");
  const T = o.blendMode ?? "normal", A = (P) => {
    ge("change blend mode", { op: "update", id: o.id, blendMode: P });
  };
  p(
    "properties.blendMode",
    "blend-mode",
    T,
    Lf.map((P) => ({ value: P, label: () => u(`blend.${P}`) })),
    A
  ), Ee.push(Gm(e, {
    kind: "blend",
    current: T,
    disabled: d !== null,
    choose: A
  })), AC(S.advancedInspector, o, d !== null), DC(S.advancedInspector, o, d !== null), LC(S.advancedInspector, o);
  const L = document.createElement("div");
  L.className = "property-flags";
  const C = document.createElement("div");
  C.className = "field checkbox", Ee.push(Jr(C, {
    id: "layer-visible",
    label: () => u("properties.visible"),
    checked: o.visible ?? !0,
    disabled: d !== null,
    onChange: (P) => {
      ge("show/hide", { op: "setVisible", id: o.id, visible: P });
    }
  }));
  const M = document.createElement("div");
  M.className = "field checkbox", Ee.push(Jr(M, {
    id: "layer-locked",
    label: () => u("properties.locked"),
    checked: o.locked ?? !1,
    disabled: jr(o, !0) !== null,
    onChange: (P) => {
      ge(P ? "lock layer" : "unlock layer", { op: "setLocked", id: o.id, locked: P });
    }
  })), L.append(C, M), e.append(L);
}
function gc(e) {
  const t = Xr.find((n) => n === e);
  return t ? u(`effects.${t}`) : e.replace(/([A-Z])/g, " $1").replace(/^./, (n) => n.toUpperCase());
}
function AC(e, t, n) {
  const o = t.effects ?? [], r = bs(e, "Effects"), s = (p) => {
    ge("effects", { op: "update", id: t.id, effects: p });
  };
  for (const [p, h] of o.entries()) {
    const v = document.createElement("div");
    v.className = "effect-row", v.dataset.effect = h.type;
    const g = document.createElement("span");
    g.className = "effect-name", g.textContent = gc(h.type), Xr.some((j) => j === h.type) && (g.dataset.i18n = `effects.${h.type}`), v.append(g);
    const b = bb(h);
    b.length > 1 && v.classList.add("multi");
    const w = (j) => {
      const k = document.createElement("span");
      k.className = "effect-input-host";
      const T = `effect-${t.id}-${p}-${j.name}`;
      return Ee.push(jt(k, {
        id: T,
        label: () => `${gc(h.type)} ${j.name === "degrees" ? u("effects.degrees") : h.type === "invert" && j.name === "amount" ? u("effects.amount") : j.name}`,
        value: String(j.value),
        type: j.kind === "color" ? "text" : "number",
        step: j.kind === "number" ? j.name === "degrees" ? "1" : "0.05" : void 0,
        disabled: n,
        onMount: (A) => {
          A.dataset.field = j.name;
        },
        onCommit: (A) => {
          const L = j.kind === "color" ? A.trim() : Number(A);
          typeof L == "number" && !Number.isFinite(L) || L !== j.value && s(o.map((C, M) => M === p ? { ...C, [j.name]: L } : C));
        }
      })), k;
    };
    if (b.length === 1 && b[0])
      v.append(w(b[0]));
    else if (b.length > 1) {
      const j = document.createElement("span");
      j.className = "effect-fields";
      for (const k of b) {
        const T = document.createElement("label");
        T.className = "effect-field";
        const A = document.createElement("span");
        A.textContent = k.name, T.append(A, w(k)), j.append(T);
      }
      v.append(j);
    }
    const x = (j) => {
      const k = [...o], T = k[p], A = k[j];
      !T || !A || (k[p] = A, k[j] = T, s(k));
    }, N = (j, k, T, A, L) => {
      const C = document.createElement("span");
      return C.style.display = "contents", Ee.push(mt(C, {
        id: `effect-action-${t.id}-${p}-${j}`,
        className: j,
        label: k,
        title: k,
        icon: T,
        disabled: A,
        onClick: L
      })), C;
    };
    v.append(
      N("small effect-up", u("effects.moveUp", { effect: h.type }), "ph-arrow-up", n || p === 0, () => x(p - 1)),
      N("small effect-down", u("effects.moveDown", { effect: h.type }), "ph-arrow-down", n || p === o.length - 1, () => x(p + 1)),
      N("small effect-remove", u("effects.remove"), "ph-trash", n, () => s(o.filter((j, k) => k !== p)))
    ), r.append(v);
  }
  const i = document.createElement("div");
  i.className = "effect-add-row";
  const c = (p) => s([...o, Cb(p)]);
  let l = Xr[0] ?? "brightness";
  const d = document.createElement("span");
  Ee.push(jt(d, {
    id: `effect-chooser-${t.id}`,
    label: () => u("effects.choose"),
    value: l,
    className: "effect-chooser",
    disabled: n,
    options: Xr.map((p) => ({ value: p, label: () => gc(p) })),
    onCommit: (p) => {
      l = p;
    }
  }));
  const f = document.createElement("span");
  f.style.display = "contents", Ee.push(mt(f, {
    id: `effect-add-${t.id}`,
    className: "effect-add",
    icon: "ph-plus",
    label: () => u("effects.add"),
    disabled: n,
    onClick: () => {
      const p = S.advancedInspector.querySelector(".effect-chooser");
      p && (l = p.value), c(l);
    }
  })), i.append(d, f), r.append(i), Ee.push(Gm(r, { kind: "effects", disabled: n, choose: c }));
}
function DC(e, t, n) {
  const o = bs(e, "Presets");
  if (y.presets.length === 0) {
    const i = document.createElement("p");
    i.className = "hint", i.dataset.i18n = "presets.none", i.textContent = u("presets.none"), o.append(i);
  }
  for (const i of y.presets) {
    const c = document.createElement("div");
    c.className = "preset-row";
    const l = document.createElement("span");
    l.className = "effect-name", l.textContent = i.name, i.description && (l.title = i.description), c.append(l);
    const d = document.createElement("span");
    d.style.display = "contents", Ee.push(mt(d, {
      id: `preset-apply-${++ro}`,
      label: () => u("common.apply"),
      className: "small",
      disabled: n,
      onClick: () => {
        ge(`apply ${i.name}`, {
          op: "applyPreset",
          id: t.id,
          preset: i.name
        });
      }
    })), c.append(d);
    const f = document.createElement("span");
    f.style.display = "contents", Ee.push(mt(f, {
      id: `preset-remove-${++ro}`,
      label: () => u("common.delete"),
      className: "small",
      onClick: () => {
        ge(`delete ${i.name}`, {
          op: "deletePreset",
          name: i.name
        });
      }
    })), c.append(f), o.append(c);
  }
  const r = document.createElement("div");
  r.className = "inspector-add-row";
  const s = document.createElement("span");
  s.style.display = "contents", Ee.push(mt(s, {
    id: `preset-save-${++ro}`,
    label: () => u("presets.saveStyle"),
    onClick: () => {
      const i = Qt();
      Ms("presets.saveTitle", "presets.name", "presets.saveButton", (c) => {
        ge(`define ${c}`, {
          op: "definePreset",
          preset: { name: c, properties: Mb(t) }
        }, void 0, i);
      });
    }
  })), r.append(s), o.append(r);
}
function LC(e, t) {
  const n = bs(e, "Slots");
  for (const c of y.slots) {
    const l = document.createElement("div");
    l.className = "slot-row";
    const d = document.createElement("span");
    d.className = "effect-name", d.textContent = `${c.name}${c.required ? " *" : ""}`, d.title = c.description ?? `${c.kind ?? "text"} → ${c.layer}`, c.layer === t.id && d.classList.add("slot-on-this-layer"), l.append(d);
    const f = document.createElement("span");
    f.style.display = "contents", Ee.push(mt(f, {
      id: `slot-edit-${++ro}`,
      label: () => u("common.edit"),
      className: "small slot-edit",
      title: () => u("slots.editHint", { name: c.name }),
      onMount(h) {
        h.dataset.slot = c.name, h.dataset.slotName = c.name;
      },
      onClick: () => zC(l, c)
    })), l.append(f);
    const p = document.createElement("span");
    p.style.display = "contents", Ee.push(mt(p, {
      id: `slot-remove-${++ro}`,
      label: () => u("common.remove"),
      className: "small",
      onClick: () => {
        ge(`remove slot ${c.name}`, {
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
  s.style.display = "contents", Ee.push(jt(s, {
    id: `slot-kind-${++ro}`,
    label: () => u("slots.kind"),
    value: r,
    className: "slot-kind-select",
    options: ["text", "image", "color"].map((c) => ({ value: c, label: c })),
    onCommit: (c) => {
      r = c;
    }
  }));
  const i = document.createElement("span");
  i.style.display = "contents", Ee.push(mt(i, {
    id: `slot-offer-${++ro}`,
    label: () => u("slots.offer"),
    onClick: () => {
      const c = Qt();
      Ms("slots.createTitle", "slots.name", "slots.createButton", (l) => {
        ge(`offer ${l}`, {
          op: "defineSlot",
          slot: { name: l, layer: t.id, kind: r }
        }, void 0, c);
      });
    }
  })), o.append(s, i), n.append(o);
}
function zC(e, t) {
  e.replaceChildren();
  const n = document.createElement("span"), o = document.createElement("span"), r = document.createElement("span"), s = document.createElement("span"), i = document.createElement("span");
  for (const d of [n, o, r, s, i]) d.style.display = "contents";
  e.append(n, o, r, s, i);
  const c = ++ro;
  Ee.push(jt(n, {
    id: `slot-edit-name-${c}`,
    label: () => u("slots.name"),
    value: t.name,
    className: "slot-edit-name",
    onCommit: () => {
    }
  })), Ee.push(jt(o, {
    id: `slot-edit-kind-${c}`,
    label: () => u("slots.kind"),
    value: t.kind ?? "text",
    className: "slot-edit-kind",
    options: ["text", "image", "color"].map((d) => ({ value: d, label: d })),
    onCommit: () => {
    }
  })), Ee.push(jt(r, {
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
      yt();
      return;
    }
    const f = e.querySelector(".slot-edit-name")?.value.trim() ?? "";
    f && ge(`update slot ${t.name}`, {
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
  Ee.push(mt(s, {
    id: `slot-edit-save-${c}`,
    label: () => u("common.save"),
    className: "small slot-edit-save",
    onClick: () => l(!0)
  })), Ee.push(mt(i, {
    id: `slot-edit-cancel-${c}`,
    label: () => u("common.cancel"),
    className: "small",
    onClick: () => l(!1)
  })), e.addEventListener("keydown", (d) => {
    d.key === "Enter" && (d.preventDefault(), l(!0)), d.key === "Escape" && (d.preventDefault(), d.stopPropagation(), l(!1));
  }), e.querySelector(".slot-edit-name")?.focus();
}
let Zc = 0;
async function OC() {
  if (!y.project) return;
  const e = ++Zc, t = await wb(y.project);
  e === Zc && (cn = t, qo(), _t(), fg());
}
function uf(e, t, n) {
  const o = t - e.transform.x, r = n - e.transform.y;
  return o === 0 && r === 0 ? null : { op: "move", id: e.id, dx: o, dy: r };
}
function ff(e, t, n) {
  return t === e.transform.width && n === e.transform.height ? null : { op: "resize", id: e.id, width: t, height: n };
}
function $C(e) {
  if (!("id" in e) || e.op !== "update") return null;
  const t = e.id;
  if (typeof t != "string") return null;
  const n = Object.keys(e).filter((o) => o !== "op" && o !== "id" && o !== "expectedVersion").sort();
  return n.length > 0 ? `update:${t}:${n.join(",")}` : null;
}
function FC(e) {
  if (!y.document) return !1;
  let t = !1;
  for (const n of e)
    if (n.op === "move" || n.op === "resize" || n.op === "rotate") {
      const o = Ue(ze(y.document)).find(({ layer: r }) => r.id === n.id)?.layer;
      if (!o) continue;
      n.op === "move" ? (o.transform.x += n.dx, o.transform.y += n.dy) : n.op === "resize" ? (o.transform.width = n.width, o.transform.height = n.height) : o.transform.rotation = n.degrees, t = !0;
    }
  return t && (wt(), oi() && Sd(Kt())), t;
}
function _C() {
  const e = Qt(), t = y.document ? structuredClone(y.document) : null;
  return () => {
    if (!t || !e || !As(e)) return;
    const n = y.document;
    if (n && Ie(n) === Ie(t)) {
      $t(), y.document = t, _t(), wt(), yt();
      return;
    }
    Ce("reload", Be);
  };
}
function Pg(e, t) {
  if (!As(e)) return () => {
  };
  const n = _C();
  return FC(t), n;
}
function pf(e, t, n) {
  return { project: e, document: t.id, layer: n.id, version: Ie(t), text: n.text, runs: n.runs ?? [] };
}
async function BC(e) {
  const t = lk(e);
  if (!t) return { status: "applied" };
  let n = !1;
  const o = await Pt.outcome("apply runs", async () => {
    const r = e.capture;
    if (y.project !== r.project || y.document?.id !== r.document || y.selection.length !== 1 || y.selection[0] !== r.layer) throw new Error(u("runs.notSent"));
    const s = Ue(ze(y.document)).find((l) => l.layer.id === r.layer)?.layer;
    if (!s || jr(s)) throw new Error(u("runs.notSent"));
    const i = await mo(r.project, et(r), t, r.version);
    n = !0;
    const c = i.document ?? await ri(r.project, et(r));
    if (y.project !== r.project || y.document?.id !== r.document) throw new Error(u("runs.notSent"));
    yr.delete(zi(r)), yo(c), ye(u("status.editDone", { version: i.version }));
  });
  return o.status === "applied" ? { status: "applied" } : (Yt("apply runs", o.error), { status: n ? "committed" : o.error instanceof Ze ? "refused" : "unknown", error: n ? u("runs.committed") : o.error instanceof Ze ? Ls(o.error) : `${u("runs.failed")} ${String(o.error)}` });
}
async function ge(e, t, n, o = Qt()) {
  if (!o) return;
  const r = Pg(o, [t]);
  let s = !1;
  await Pt.enqueue({
    label: e,
    coalesceKey: $C(t),
    run: async () => {
      const i = bo(o), c = await mo(
        o.project,
        et(o),
        t,
        Ie(i)
      );
      s = !0, ye(u("status.editDone", { version: c.version })), c.created?.length && (y.selection = c.created), c.document ? yo(c.document) : await Be();
    },
    onError: (i) => {
      s || r(), n && n(i), Yt(e, i);
    },
    onSuperseded: r
  });
}
async function VC(e, t) {
  await Et(e, t);
}
async function Et(e, t, n, o = n ?? Qt()) {
  if (!o || t.length === 0) return;
  const r = Pg(o, t);
  let s = !1;
  await Pt.enqueue({
    label: e,
    coalesceKey: null,
    run: async () => {
      const i = bo(o);
      if (n && !Vs(n)) {
        r(), $t(), ye(u("status.editNotSent"), "error");
        return;
      }
      const c = await ab(
        o.project,
        et(o),
        e,
        t,
        n?.version ?? Ie(i)
      );
      s = !0, c.created?.length && (y.selection = c.created), ye(u("status.editDone", { version: c.version })), c.document ? yo(c.document) : await Be();
    },
    onError: (i) => {
      s || r(), Yt(e, i);
    }
  });
}
function vc(e, t, n, o, r) {
  if (e.preventDefault(), !y.document || S.canvas.getBoundingClientRect().width === 0 || y.drag && y.drag.pointerId !== e.pointerId || o === "resize" && !Kc()) return;
  it();
  const s = S.canvas;
  if (y.drag = {
    ids: t.map(({ layer: i }) => i.id),
    mode: o,
    handle: r,
    startX: e.clientX,
    startY: e.clientY,
    pointerId: e.pointerId,
    capture: s,
    project: y.project,
    document: y.document.id,
    version: Ie(y.document),
    generation: ++cd,
    shift: e.shiftKey,
    alt: e.altKey,
    epoch: 0,
    bounds: n,
    origins: t.map(({ layer: i, x: c, y: l, width: d, height: f }) => ({
      id: i.id,
      x: i.transform.x,
      y: i.transform.y,
      absoluteX: c,
      absoluteY: l,
      width: d,
      height: f,
      rotation: i.transform.rotation ?? 0,
      layer: structuredClone(i)
    })),
    preserveSelectionScale: o === "resize" && t.length === 1 && t[0]?.layer.type === "text"
  }, !HC(y.drag)) {
    ln !== null && $t(), hf(y.drag);
    const i = At;
    !y.drag.previewActive && i && i.pending.then(() => {
      y.drag && At === i && hf(y.drag);
    });
  }
  try {
    s.setPointerCapture?.(e.pointerId);
  } catch {
    e.isTrusted && it();
  }
}
function HC(e) {
  return e.mode !== "move" || !y.document || fs === null || ln !== Ie(y.document) ? !1 : (e.adoptedDelta = fs, e.previewActive = !0, yd(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0), !0);
}
function bd(e) {
  return !y.project || !y.document ? null : `${y.project}:${Fn}:${[...e].sort().join(",")}`;
}
function Tg() {
  const e = At;
  if (At = null, !!e) {
    e.baseUrl && !Po.includes(e.baseUrl) && URL.revokeObjectURL(e.baseUrl), e.selectionUrl && !Po.includes(e.selectionUrl) && URL.revokeObjectURL(e.selectionUrl);
    for (const t of e.items ?? []) Po.includes(t.url) || URL.revokeObjectURL(t.url);
  }
}
async function Rg(e) {
  const t = bd(e);
  if (!t || !y.project || !y.document) return;
  if (At?.key === t) return At.pending;
  Tg();
  const n = y.project, o = Ie(y.document), r = Ho(), s = {
    key: t,
    pending: Promise.resolve()
  };
  return At = s, s.pending = Promise.all([
    ns(Mo(n, o, r, { exclude: e, encode: "fast" })),
    ns(Mo(n, o, r, { only: e, encode: "fast" }))
  ]).then(([i, c]) => {
    if (At !== s) {
      URL.revokeObjectURL(i), URL.revokeObjectURL(c);
      return;
    }
    s.baseUrl = i, s.selectionUrl = c;
  }).catch(() => {
    At === s && (At = null);
  }), s.pending;
}
function hf(e) {
  if (e.mode === "resize") {
    Ka(e);
    return;
  }
  const t = At;
  if (e.previewActive || t?.key !== bd(e.ids) || !t.baseUrl || !t.selectionUrl) return;
  const n = document.createElement("img");
  n.id = "drag-preview-base", n.className = "drag-preview-image", n.alt = "", n.src = t.baseUrl;
  const o = document.createElement("img");
  o.id = "drag-preview-selection", o.className = "drag-preview-image drag-preview-selection", o.alt = "", o.src = t.selectionUrl, S.overlay.before(n, o), S.canvasImage.classList.add("drag-preview-hidden"), Po = [t.baseUrl, t.selectionUrl], e.previewActive = !0, yd(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
}
function $t() {
  document.getElementById("drag-preview-base")?.remove(), document.getElementById("drag-preview-selection")?.remove(), document.querySelectorAll("[data-resize-preview-item]").forEach((e) => e.remove()), S.canvasImage.classList.remove("drag-preview-hidden");
  for (const e of Po) URL.revokeObjectURL(e);
  Po = [], ln = null, fs = null, Tg();
}
function Ua(e) {
  return e.handle?.length === 2 && e.origins.length === 1 && e.origins[0]?.layer.type === "image" ? !e.shift : e.shift;
}
function Vs(e) {
  if (e.cancelled || e.generation !== cd || !As(e) || !y.document || Ie(y.document) !== e.version) return !1;
  const t = Ue(ze(y.document));
  return e.ids.every((n) => {
    const o = t.find((r) => r.layer.id === n);
    return o && dt(o.layer) && vd(t, o.parent) !== null;
  });
}
function Wa(e) {
  e.capture.hasPointerCapture?.(e.pointerId) && e.capture.releasePointerCapture(e.pointerId);
}
function it() {
  const e = y.drag?.mode === "resize" ? y.drag : Nt;
  e && (e.cancelled = !0, cd += 1, y.drag === e && (y.drag = null), Nt = null, Wa(e), $t(), delete S.canvas.dataset.resizePreview, wt());
}
function Ig(e, t, n) {
  const o = Aj(
    e.bounds,
    e.origins.length === 1 ? e.origins[0].rotation : 0,
    e.handle ?? "se",
    t,
    n,
    { ratio: Ua(e), centre: e.alt },
    e.origins
  ), r = e.measurement;
  return o && r?.height !== void 0 && r.width === o.width && r.epoch === e.epoch && !Ua(e) && (o.y += (o.height - r.height) / 2, o.height = r.height), o && Object.values(o).every(Number.isFinite) ? o : null;
}
function Mg(e, t) {
  return e.origins.map((n) => ({ origin: n, next: e.origins.length === 1 ? t : ym(
    { x: n.absoluteX, y: n.absoluteY, width: n.width, height: n.height },
    e.bounds,
    t,
    !0
  ) }));
}
function qC(e, t) {
  const n = e.origins[0];
  if (e.origins.length !== 1 || n?.layer.type !== "text" || Ua(e) || e.handle !== "e" && e.handle !== "w" || t.width === e.bounds.width || e.measurement?.width === t.width && e.measurement.epoch === e.epoch) return;
  const o = { width: t.width, epoch: e.epoch, pending: Promise.resolve(), height: void 0 };
  e.measurement = o, o.pending = Uf(e.project, n.id, t.width).then((r) => {
    if (!Vs(e) || e.measurement !== o || e.epoch !== o.epoch || Ua(e)) return;
    const s = Math.max(1, Math.ceil(r.height));
    Number.isFinite(s) && (o.height = s, y.drag === e && Fi(e));
  }).catch(() => {
  });
}
function Yr(e) {
  (e.previewActive || ln !== null || document.querySelector(".drag-preview-image")) && $t(), e.previewActive = !1, S.canvas.dataset.resizePreview = "handles-only";
}
function Ka(e) {
  if (!y.document || e.cancelled || !Vs(e)) return;
  const t = e.next, n = Dj(y.document, e.ids), o = t ? Mg(e, t) : [], r = o.some(({ origin: d, next: f }) => [
    { x: d.absoluteX, y: d.absoluteY, width: d.width, height: d.height },
    f
  ].some((p) => {
    const h = Oa({ ...p, rotation: d.rotation });
    return h.x < 0 || h.y < 0 || h.x + h.width > y.document.canvas.width || h.y + h.height > y.document.canvas.height;
  })), s = S.canvasImage.getBoundingClientRect(), i = s.width === y.document.canvas.width && s.height === y.document.canvas.height;
  if (!t || !n || r || !i) {
    Yr(e);
    return;
  }
  const c = At;
  if (!c || c.key !== bd(e.ids) || !c.baseUrl) {
    Yr(e), Rg(e.ids).then(() => {
      y.drag === e && Ka(e);
    });
    return;
  }
  if (!c.items) {
    Yr(e), c.itemsPending ??= (async () => {
      const d = [];
      try {
        for (const f of n) d.push({ id: f.id, url: await ns(Mo(e.project, e.version, Ho(), { only: [f.id], encode: "fast" })) });
        if (At !== c) {
          for (const f of d) URL.revokeObjectURL(f.url);
          return;
        }
        c.items = d, y.drag === e && Ka(e);
      } catch {
        for (const f of d) URL.revokeObjectURL(f.url);
      }
    })();
    return;
  }
  const l = c.items.map((d) => {
    const f = o.find(({ origin: p }) => p.id === d.id);
    return Lj(
      f.origin.layer,
      { x: f.origin.absoluteX, y: f.origin.absoluteY, width: f.origin.width, height: f.origin.height },
      f.next
    );
  });
  if (l.some((d) => !d)) {
    Yr(e);
    return;
  }
  if (!e.previewActive) {
    const d = document.createElement("img");
    d.id = "drag-preview-base", d.className = "drag-preview-image", d.alt = "", d.src = c.baseUrl, d.style.objectFit = "contain", S.overlay.before(d);
    for (const f of c.items) {
      const p = document.createElement("img");
      p.className = "drag-preview-image drag-preview-selection", p.dataset.resizePreviewItem = f.id, p.alt = "", p.src = f.url, p.style.objectFit = "contain", S.overlay.before(p);
    }
    S.canvasImage.classList.add("drag-preview-hidden"), Po = [c.baseUrl, ...c.items.map((f) => f.url)], e.previewActive = !0;
  }
  for (let d = 0; d < c.items.length; d += 1) {
    const f = document.querySelector(`[data-resize-preview-item="${CSS.escape(c.items[d].id)}"]`), p = l[d];
    f.style.transformOrigin = "0 0", f.style.transform = `matrix(${p[0]},${p[1]},${p[2]},${p[3]},${p[4] * s.width / y.document.canvas.width},${p[5] * s.height / y.document.canvas.height})`;
  }
  S.canvas.dataset.resizePreview = "items";
}
function Fi(e) {
  if (!Vs(e)) {
    it();
    return;
  }
  const t = Ig(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
  if (e.invalid = t === null, e.next = t ?? void 0, !t) {
    Yr(e);
    return;
  }
  qC(e, t);
  const n = S.overlay.querySelector(".handle-box");
  n && y.document && (n.style.left = `${t.x / y.document.canvas.width * 100}%`, n.style.top = `${t.y / y.document.canvas.height * 100}%`, n.style.width = `${t.width / y.document.canvas.width * 100}%`, n.style.height = `${t.height / y.document.canvas.height * 100}%`), Ka(e);
}
function yd(e, t, n) {
  if (e.mode === "resize") {
    Fi(e);
    return;
  }
  if (!y.document || !e.previewActive) return;
  const o = document.getElementById("drag-preview-selection");
  if (!o) return;
  const r = y.document.canvas;
  if (o.style.transformOrigin = "0 0", e.mode === "move")
    o.style.transform = `translate(${((e.adoptedDelta?.x ?? 0) + t) / r.width * 100}%, ${((e.adoptedDelta?.y ?? 0) + n) / r.height * 100}%)`;
  else {
    const s = S.canvas.getBoundingClientRect(), i = s.left + (e.bounds.x + e.bounds.width / 2) / r.width * s.width, c = s.top + (e.bounds.y + e.bounds.height / 2) / r.height * s.height, l = Math.atan2(e.startY - c, e.startX - i), d = Math.atan2(e.startY + n / Tn() - c, e.startX + t / Tn() - i);
    o.style.transformOrigin = `${(e.bounds.x + e.bounds.width / 2) / r.width * 100}% ${(e.bounds.y + e.bounds.height / 2) / r.height * 100}%`, o.style.transform = `rotate(${(d - l) * 180 / Math.PI}deg)`;
  }
}
function Tn() {
  const e = S.canvas.getBoundingClientRect();
  return y.document && e.width !== 0 ? y.document.canvas.width / e.width : 1;
}
function Ag(e) {
  const t = y.drag;
  if (t?.mode !== "resize") return !1;
  if (e.key === "Escape")
    return e.preventDefault(), it(), !0;
  if (e.key !== "Shift" && e.key !== "Alt") return !1;
  const n = e.key === "Shift" ? e.type === "keydown" : e.shiftKey, o = e.key === "Alt" ? e.type === "keydown" : e.altKey;
  return (n !== t.shift || o !== t.alt) && (t.shift = n, t.alt = o, t.epoch += 1, t.measurement = void 0, Fi(t)), !0;
}
window.addEventListener("pointermove", (e) => {
  const t = y.drag;
  if (!t || !y.document || e.pointerId !== t.pointerId) return;
  let n = (e.clientX - t.startX) * Tn(), o = (e.clientY - t.startY) * Tn();
  S.overlay.querySelectorAll(".smart-guide").forEach((s) => s.remove()), t.mode === "move" && ({ dx: n, dy: o } = UC(n, o, t.bounds, t.ids, Tn())), t.mode === "resize" && (t.shift !== e.shiftKey || t.alt !== e.altKey) && (t.shift = e.shiftKey, t.alt = e.altKey, t.epoch += 1, t.measurement = void 0), t.lastDelta = { x: n, y: o }, yd(t, n, o);
  const r = S.overlay.querySelector(".handle-box");
  if (r) {
    if (t.mode === "move")
      r.style.left = `${(t.bounds.x + n) / y.document.canvas.width * 100}%`, r.style.top = `${(t.bounds.y + o) / y.document.canvas.height * 100}%`;
    else if (t.mode === "rotate") {
      const s = S.canvas.getBoundingClientRect(), i = s.left + (t.bounds.x + t.bounds.width / 2) / y.document.canvas.width * s.width, c = s.top + (t.bounds.y + t.bounds.height / 2) / y.document.canvas.height * s.height, l = (Math.atan2(e.clientY - c, e.clientX - i) - Math.atan2(t.startY - c, t.startX - i)) * 180 / Math.PI;
      r.style.transform = `rotate(${(t.origins.length === 1 ? t.origins[0].rotation : 0) + l}deg)`;
    }
  }
});
window.addEventListener("pointerup", async (e) => {
  const t = y.drag;
  if (!t || e.pointerId !== t.pointerId) return;
  if (t.mode === "resize") {
    if ((t.shift !== e.shiftKey || t.alt !== e.altKey) && (t.shift = e.shiftKey, t.alt = e.altKey, t.epoch += 1, t.measurement = void 0), t.lastDelta = { x: (e.clientX - t.startX) * Tn(), y: (e.clientY - t.startY) * Tn() }, Fi(t), y.drag = null, Nt = t, Wa(t), await t.measurement?.pending, !Vs(t) || t.invalid) {
      Nt === t && it();
      return;
    }
    const r = Ig(t, t.lastDelta.x, t.lastDelta.y);
    if (!r) {
      it();
      return;
    }
    if (r.x === t.bounds.x && r.y === t.bounds.y && r.width === t.bounds.width && r.height === t.bounds.height) {
      Nt = null, $t(), wt();
      return;
    }
    const s = [];
    for (const { origin: i, next: c } of Mg(t, r)) {
      const l = c.x - i.absoluteX, d = c.y - i.absoluteY;
      (l !== 0 || d !== 0) && s.push({ op: "move", id: i.id, dx: l, dy: d }), (c.width !== i.width || c.height !== i.height) && s.push({ op: "resize", id: i.id, width: c.width, height: c.height });
    }
    if (Nt = null, !s.length) {
      $t(), wt();
      return;
    }
    ln = t.previewActive ? t.version + 1 : null, fs = null, await Et("resize selection", s, t), delete S.canvas.dataset.resizePreview;
    return;
  }
  y.drag = null, Wa(t);
  const n = Math.round(t.lastDelta?.x ?? (e.clientX - t.startX) * Tn()), o = Math.round(t.lastDelta?.y ?? (e.clientY - t.startY) * Tn());
  if (n === 0 && o === 0) {
    ln === null && $t();
    return;
  }
  if (ln = Ie(y.document) + 1, fs = t.mode === "move" ? { x: (t.adoptedDelta?.x ?? 0) + n, y: (t.adoptedDelta?.y ?? 0) + o } : null, t.mode === "move")
    Et("move selection", t.ids.map((r) => ({ op: "move", id: r, dx: n, dy: o })), void 0, t);
  else {
    const r = S.canvas.getBoundingClientRect(), s = r.left + (t.bounds.x + t.bounds.width / 2) / y.document.canvas.width * r.width, i = r.top + (t.bounds.y + t.bounds.height / 2) / y.document.canvas.height * r.height, c = (Math.atan2(e.clientY - i, e.clientX - s) - Math.atan2(t.startY - i, t.startX - s)) * 180 / Math.PI;
    Et("rotate selection", t.origins.map((l) => ({ op: "rotate", id: l.id, degrees: Math.round((l.rotation + c) * 10) / 10 })), void 0, t);
  }
});
window.addEventListener("pointercancel", (e) => {
  y.drag?.pointerId === e.pointerId && it();
});
window.addEventListener("lostpointercapture", (e) => {
  y.drag?.pointerId === e.pointerId && it();
}, !0);
window.addEventListener("blur", it);
function UC(e, t, n, o, r) {
  if (!y.document) return { dx: e, dy: t };
  const s = 6 * r, i = Ue(ze(y.document));
  let c = n;
  if (o.length === 1) {
    const C = i.find(({ layer: P }) => P.id === o[0]), M = C ? vs(i, C.parent) : null;
    C && M && (c = Oa({
      x: C.layer.transform.x + M.x,
      y: C.layer.transform.y + M.y,
      width: C.layer.transform.width,
      height: C.layer.transform.height,
      rotation: C.layer.transform.rotation ?? 0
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
  for (const { layer: C, parent: M } of i) {
    if (o.includes(C.id)) continue;
    const P = vs(i, M);
    if (!P) continue;
    const O = Oa({
      x: C.transform.x + P.x,
      y: C.transform.y + P.y,
      width: C.transform.width,
      height: C.transform.height,
      rotation: C.transform.rotation ?? 0
    });
    h.push({
      left: O.x,
      right: O.x + O.width,
      top: O.y,
      bottom: O.y + O.height
    }), f.push(O.x, O.x + O.width / 2, O.x + O.width), p.push(O.y, O.y + O.height / 2, O.y + O.height);
  }
  const v = (C, M) => {
    let P = null;
    for (const O of C) for (const D of M) {
      const F = D - O;
      Math.abs(F) <= s && (!P || Math.abs(F) < Math.abs(P.delta)) && (P = { delta: F, target: D });
    }
    return P;
  }, g = v(l, f), b = v(d, p);
  g && (e += g.delta, Zo("vertical", g.target)), b && (t += b.delta, Zo("horizontal", b.target));
  const w = c.x + e, x = w + c.width, N = h.filter((C) => C.right <= w + s).sort((C, M) => M.right - C.right)[0], j = h.filter((C) => C.left >= x - s).sort((C, M) => C.left - M.left)[0];
  if (N && j) {
    const M = N.right + (j.left - N.right - c.width) / 2 - w;
    Math.abs(M) <= s && (e += M, Zo("vertical", N.right), Zo("vertical", j.left));
  }
  const k = c.y + t, T = k + c.height, A = h.filter((C) => C.bottom <= k + s).sort((C, M) => M.bottom - C.bottom)[0], L = h.filter((C) => C.top >= T - s).sort((C, M) => C.top - M.top)[0];
  if (A && L) {
    const M = A.bottom + (L.top - A.bottom - c.height) / 2 - k;
    Math.abs(M) <= s && (t += M, Zo("horizontal", A.bottom), Zo("horizontal", L.top));
  }
  return { dx: e, dy: t };
}
function Zo(e, t) {
  if (!y.document) return;
  const n = document.createElement("div");
  n.className = `smart-guide ${e}`, e === "vertical" ? n.style.left = `${t / y.document.canvas.width * 100}%` : n.style.top = `${t / y.document.canvas.height * 100}%`, S.overlay.append(n);
}
function Hs() {
  if (!y.document) return [];
  const e = Ue(ze(y.document));
  return e.flatMap(({ layer: t, parent: n }) => {
    if (!y.selection.includes(t.id)) return [];
    const o = vs(e, n);
    return o ? [{
      layer: t,
      x: t.transform.x + o.x,
      y: t.transform.y + o.y,
      width: t.transform.width,
      height: t.transform.height
    }] : [];
  });
}
function WC(e = Hs()) {
  if (e.length === 0) return null;
  if (e.length === 1) {
    const t = e[0];
    return { x: t.x, y: t.y, width: t.width, height: t.height };
  }
  return ed(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function Dg(e = Hs()) {
  return e.length === 0 ? null : ed(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function wd(e) {
  const t = e.getBoundingClientRect();
  return { left: t.left, top: t.top, width: t.width, height: t.height };
}
function Cr() {
  const e = S.stageViewport.getBoundingClientRect();
  return {
    left: e.left + S.stageViewport.clientLeft,
    top: e.top + S.stageViewport.clientTop,
    width: S.stageViewport.clientWidth,
    height: S.stageViewport.clientHeight
  };
}
function KC() {
  const e = Cr();
  return { x: e.left + e.width / 2, y: e.top + e.height / 2 };
}
function Lg() {
  if (!y.document) return;
  ld.reposition(), S.stageViewport.classList.add("has-canvas"), S.stageViewport.classList.toggle("at-fit", y.zoom === null), S.stage.classList.add("has-canvas");
  const e = Fs(), t = td(y.document.canvas, y.zoom ?? _s(e)), n = Cr();
  Xc = { width: n.width, height: n.height };
  const o = Nm(n, e, yg, window.devicePixelRatio || 1), r = hg(o, pg(t));
  hd = { insets: e, margins: r, pasteboard: o }, pd = t.scale, es = t, Lo = { x: e.left + r.left, y: e.top + r.top }, S.canvas.style.width = `${t.width}px`, S.canvas.style.height = `${t.height}px`, S.canvas.style.margin = `${r.top}px ${r.right}px ${r.bottom}px ${r.left}px`, S.canvas.style.setProperty("--canvas-scale", String(t.scale)), S.stage.style.width = `${e.left + r.left + t.width + r.right + e.right}px`, S.stage.style.height = `${e.top + r.top + t.height + r.bottom + e.bottom}px`, wC(t);
}
function GC() {
  S.stageViewport.classList.remove("has-canvas", "at-fit"), S.stage.classList.remove("has-canvas"), S.stage.style.width = "", S.stage.style.height = "", S.canvas.style.margin = "";
}
let bc = null;
function YC() {
  const e = window.devicePixelRatio || 1;
  if (bc?.density !== e) {
    const t = document.createElement("div");
    t.className = "stage-scroll-probe", t.style.cssText = "position:absolute;top:0;left:0;width:100px;height:100px;overflow:scroll;visibility:hidden;contain:strict", document.body.append(t), bc = { density: e, x: t.offsetWidth - t.clientWidth, y: t.offsetHeight - t.clientHeight }, t.remove();
  }
  return bc;
}
function XC() {
  if (!y.document) return { x: 0, y: 0 };
  const e = Fs(), t = td(y.document.canvas, y.zoom ?? _s(e));
  return {
    x: e.left + (S.stageViewport.clientWidth - e.left - e.right - t.width) / 2,
    y: e.top + (S.stageViewport.clientHeight - e.top - e.bottom - t.height) / 2
  };
}
function xd(e) {
  const t = window.devicePixelRatio || 1, n = (o) => Math.round(o * t) / t;
  S.stageViewport.scrollLeft = n(Lo.x - e.x), S.stageViewport.scrollTop = n(Lo.y - e.y), Pn = { left: S.stageViewport.scrollLeft, top: S.stageViewport.scrollTop }, zs(!0);
}
function qs() {
  if (!y.document || !Pn) return !1;
  const e = S.stageViewport.scrollLeft, t = S.stageViewport.scrollTop;
  return Math.abs(e - Pn.left) < 0.75 && Math.abs(t - Pn.top) < 0.75 ? !1 : (Pn = { left: e, top: t }, y.pan = { x: Lo.x - e, y: Lo.y - t }, !0);
}
function jd(e) {
  const t = e === null ? u("canvas.zoomFit") : `${we(Math.round(e * 100))}%`;
  S.zoomValue.textContent !== t && (S.zoomValue.textContent = t);
}
function Nr() {
  y.document && (yn(), qs(), Lg(), xd(y.pan ?? XC()), jd(y.zoom), S.zoomValue.title = y.zoom === null ? u("canvas.zoomFitPercent", { percent: we(Math.round(_s() * 100)) }) : u("canvas.zoomResetFit"), zs());
}
function _i() {
  !y.document || S.canvas.hidden || (y.zoom === null && (y.pan = null), Nr(), qn());
}
function zg() {
  $n !== 0 && window.cancelAnimationFrame($n), $n = 0, bt = null, S.canvas.style.transform = "", S.canvas.classList.remove("camera-moving"), window.clearTimeout(co), co = 0, $s.clearWaiting(), En.clearWaiting(), Jc = null, Pn = null, hd = null, es = null, kt.layout(null), an();
}
function qn() {
  window.clearTimeout(co), co = window.setTimeout(() => {
    co = 0, yn(), PC(), zs(), an();
  }, SC), an();
}
function Bi() {
  if (!y.document || S.canvas.hidden) return null;
  const e = bt;
  if (e) {
    if (e.stale) {
      const o = S.canvas.getBoundingClientRect();
      e.left = o.left - e.painted.x, e.top = o.top - e.painted.y, e.view = Cr(), e.stale = !1;
    }
    return e;
  }
  const t = wd(S.canvas);
  if (t.width <= 0 || t.height <= 0) return null;
  const n = Bs();
  return bt = {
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
  }, S.canvas.classList.add("camera-moving"), bt;
}
function Og(e) {
  const t = hd;
  if (!t || !y.document) return;
  const n = e.zoomed ? td(y.document.canvas, e.zoom) : { width: e.width, height: e.height };
  let o = e.view, r = t.margins;
  if (e.zoomed && y.zoom === null) {
    const c = YC();
    o = { ...o, width: Math.max(1, o.width - c.x), height: Math.max(1, o.height - c.y) }, r = Nm(o, t.insets, yg, window.devicePixelRatio || 1);
  } else e.zoomed && (r = t.pasteboard);
  e.zoomed && "scale" in n && (r = hg(r, pg(n)));
  const s = Uj(o, n, t.insets, r), i = (c, l) => Math.min(l.max, Math.max(l.min, c));
  e.x = i(e.left + e.x, s.left) - e.left, e.y = i(e.top + e.y, s.top) - e.top;
}
function $g() {
  $n === 0 && ($n = window.requestAnimationFrame(() => {
    $n = 0, JC();
  }));
}
function JC() {
  const e = bt;
  e && (S.canvas.style.transform = `translate3d(${e.x}px, ${e.y}px, 0) scale(${e.zoom / e.from})`, e.painted = { x: e.x, y: e.y }, e.zoomed && jd(e.zoom), zs(!0));
}
function ZC(e, t, n) {
  const o = Bi();
  o && (Fg(o, o.zoom * e, t, n), $g(), qn());
}
function Fg(e, t, n, o) {
  const r = $a(t), s = r / e.zoom;
  s !== 1 && (e.x = n - e.left - (n - e.left - e.x) * s, e.y = o - e.top - (o - e.top - e.y) * s, e.zoom = r, e.zoomed = !0), Og(e);
}
function QC(e, t) {
  const n = Bi();
  if (!n) {
    S.stageViewport.scrollLeft -= e, S.stageViewport.scrollTop -= t;
    return;
  }
  (e !== 0 || t !== 0) && hC(), n.x += e, n.y += t, Og(n), $g(), qn();
}
function yn() {
  const e = bt;
  e && (e.stale && Bi(), bt = null, $n !== 0 && window.cancelAnimationFrame($n), $n = 0, S.canvas.style.transform = "", S.canvas.classList.remove("camera-moving"), y.document && (e.zoomed && (y.zoom = e.zoom), y.pan = {
    x: e.left + e.x - e.view.left,
    y: e.top + e.y - e.view.top
  }, Lg(), xd(y.pan), jd(y.zoom), S.zoomValue.title = y.zoom === null ? u("canvas.zoomFitPercent", { percent: we(Math.round(_s() * 100)) }) : u("canvas.zoomResetFit"), an()));
}
function zr(e, t = KC()) {
  if (!y.document) return;
  if (yn(), e === null) {
    y.zoom = null, y.pan = null, Nr(), qn();
    return;
  }
  const n = Bi();
  n ? (Fg(n, e, t.x, t.y), n.zoomed = !0, n.zoom = $a(n.zoom), yn()) : (y.zoom = $a(e), Nr()), qn();
}
function Er(e) {
  const t = Qt();
  if (!y.document || !t || !dt(e)) return;
  S.overlay.querySelector(".inline-text-editor")?.remove();
  const n = Ue(ze(y.document)), o = n.find(({ layer: l }) => l.id === e.id), r = vs(n, o?.parent ?? null);
  if (!r) return;
  const s = document.createElement("textarea");
  s.className = "inline-text-editor", s.value = e.text, s.setAttribute("aria-label", u("canvas.editText")), s.dataset.i18nAttr = "aria-label:canvas.editText", s.style.left = `${(e.transform.x + r.x) / y.document.canvas.width * 100}%`, s.style.top = `${(e.transform.y + r.y) / y.document.canvas.height * 100}%`, s.style.width = `${e.transform.width / y.document.canvas.width * 100}%`, s.style.height = `${e.transform.height / y.document.canvas.height * 100}%`, s.style.transformOrigin = "center", s.style.transform = `rotate(${e.transform.rotation ?? 0}deg)`, s.style.fontFamily = e.fontFamily, s.style.fontSize = `max(12px, calc(${e.fontSize}px * var(--canvas-scale, 1)))`, s.style.lineHeight = String(e.lineHeight ?? 1.2), s.style.textAlign = e.align ?? "left", s.style.color = nC(e.color) ?? "#000000", S.overlay.append(s), y.editingText = { id: e.id, original: e.text }, s.focus(), s.select();
  let i = !1;
  const c = (l) => {
    if (i) return;
    i = !0;
    const d = s.value;
    s.remove(), y.editingText = null, l && d !== e.text ? ge("edit text", { op: "update", id: e.id, text: d }, void 0, t) : wt();
  };
  s.addEventListener("keydown", (l) => {
    l.key === "Escape" ? (l.preventDefault(), c(!1)) : l.key === "Enter" && (l.ctrlKey || l.metaKey) && (l.preventDefault(), c(!0));
  }), s.addEventListener("blur", () => c(!0));
}
function Sd(e) {
  yl(() => e1(e));
}
function e1(e) {
  for (const r of yc) r();
  yc = [];
  const t = Hs(), n = WC(t);
  if (!n || e.length === 0) return;
  const o = [
    ["X", n.x, "x"],
    ["Y", n.y, "y"],
    ["W", n.width, "width"],
    ["H", n.height, "height"],
    ["°", e.length === 1 ? e[0]?.transform.rotation ?? 0 : 0, "rotation"]
  ];
  for (const [r, s, i] of o) {
    const c = jt(S.positionFields, {
      id: `position-${i}`,
      label: r,
      type: "number",
      scrub: i === "width" || i === "height" ? { min: 1 } : {},
      value: String(Math.round(s * 10) / 10),
      className: "position-field-input",
      disabled: e.some((l) => !dt(l)) || i === "rotation" && e.length > 1,
      onCommit: async (l) => {
        const d = Number(l);
        if (Number.isFinite(d))
          if (i === "x" || i === "y") {
            const f = i === "x" ? d - n.x : 0, p = i === "y" ? d - n.y : 0;
            Et("position selection", e.map((h) => ({ op: "move", id: h.id, dx: f, dy: p })));
          } else if (i === "rotation" && e[0])
            ge("rotate layer", { op: "rotate", id: e[0].id, degrees: d });
          else {
            if (i === "width" && e.length === 1 && e[0]?.type === "text" && y.project)
              try {
                const h = Qt(), v = await Uf(y.project, e[0].id, d);
                Et("resize text box", [{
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
              width: i === "width" ? Math.max(1, d) : n.width,
              height: i === "height" ? Math.max(1, d) : n.height
            }, p = [];
            for (const h of t) {
              const v = t.length === 1 ? {
                x: h.x,
                y: h.y,
                width: i === "width" ? f.width : h.width,
                height: i === "height" ? f.height : h.height
              } : ym(h, n, f), g = v.x - h.x, b = v.y - h.y;
              (g || b) && p.push({ op: "move", id: h.layer.id, dx: g, dy: b }), p.push({
                op: "resize",
                id: h.layer.id,
                width: v.width,
                height: v.height
              });
            }
            Et("resize selection", p);
          }
      }
    });
    yc.push(c);
  }
}
let yc = [];
function Un(e) {
  const t = e ?? !oi();
  if (Ab(t), !t) return;
  Sd(Kt());
  const o = S.inspector.querySelector(".position-button")?.getBoundingClientRect(), r = S.inspector.getBoundingClientRect().left + 8, s = S.structure.getBoundingClientRect().left, i = (o?.right ?? r + 320) - 320;
  S.positionPopover.style.left = `${Math.max(r, Math.min(s - 332, i))}px`, S.positionPopover.style.top = `${Math.min(window.innerHeight - 520, (o?.bottom ?? 100) + 8)}px`, S.positionPopover.querySelector("[data-canvas-anchor]")?.focus();
}
const _g = "assemblash-layer-clipboard-v1";
function Ga() {
  if (!y.project || !y.document || y.selection.length === 0) return !1;
  const e = Ue(ze(y.document)), t = new Set(y.selection), n = e.filter(({ layer: o, parent: r }) => t.has(o.id) && (!r || !t.has(r))).map(({ layer: o }) => structuredClone(o));
  return sessionStorage.setItem(_g, JSON.stringify({ project: y.project, layers: n })), ye(Ke("editor.copiedLayers", n.length)), n.length > 0;
}
function Bg() {
  if (!y.project) return null;
  try {
    const e = JSON.parse(sessionStorage.getItem(_g) ?? "null");
    return e?.project === y.project && Array.isArray(e.layers) ? e.layers : null;
  } catch {
    return null;
  }
}
function Vg() {
  const e = Bg();
  if (!e || !y.project) {
    ye(u("editor.nothingToPaste"), "error");
    return;
  }
  Et("paste layers", [{
    op: "insertLayerTree",
    sourceProject: y.project,
    layers: e,
    position: { at: "root" },
    offsetX: 20,
    offsetY: 20
  }]);
}
function ys(e = "delete selection") {
  const t = Kt();
  t.length === 0 || t.some((n) => !dt(n)) || Et(e, t.map((n) => ({ op: "delete", id: n.id })));
}
function ia(e) {
  if (!y.document || y.selection.length !== 1) return;
  const t = y.selection[0], n = Ue(ze(y.document)), o = n.find(({ layer: d }) => d.id === t);
  if (!o || !dt(o.layer)) return;
  const r = o.parent ? n.find(({ layer: d }) => d.id === o.parent)?.layer : null, s = r?.type === "group" ? r.children ?? [] : ze(y.document), i = s.findIndex((d) => d.id === t);
  let c = i;
  if (e === "front" && (c = s.length - 1), e === "forward" && (c = Math.min(s.length - 1, i + 1)), e === "backward" && (c = Math.max(0, i - 1)), e === "back" && (c = 0), c === i) return;
  const l = o.parent ? { at: "in", parent: o.parent, index: c } : { at: "root", index: c };
  ge(`send ${e}`, { op: "reorder", id: t, to: l });
}
function ws(e, t) {
  Dt.open(kd(Kt()), e, t);
}
function kd(e) {
  const t = e.length > 0 && e.every(dt), n = e.length === 1 ? e[0] : null, o = [], r = (c, l, d, f = !1) => {
    o.push({ kind: "item", key: c, icon: l, disabled: f, run: d });
  }, s = () => {
    o.push({ kind: "separator" });
  };
  n?.type === "text" && (r("context.editText", "ph-pencil-simple", () => Er(n), !t), s()), r("context.cut", "ph-scissors", () => {
    Ga() && ys("cut layers");
  }, !t), r("context.copy", "ph-copy", () => {
    Ga();
  }, e.length === 0), r("context.paste", "ph-clipboard-text", Vg, !Bg()), r("context.duplicate", "ph-copy-simple", () => {
    Et("duplicate", e.map((c) => ({ op: "duplicate", id: c.id })));
  }, !t), r("context.delete", "ph-trash", () => ys(), !t), s(), r("context.bringFront", "ph-arrow-line-up", () => ia("front"), !n || !t), r("context.bringForward", "ph-arrow-up", () => ia("forward"), !n || !t), r("context.sendBackward", "ph-arrow-down", () => ia("backward"), !n || !t), r("context.sendBack", "ph-arrow-line-down", () => ia("back"), !n || !t), s(), r("context.group", "ph-stack", () => {
    ge("group", { op: "group", ids: e.map((c) => c.id) });
  }, e.length < 2 || !t), r("context.ungroup", "ph-stack-minus", () => {
    n && ge("ungroup", { op: "ungroup", id: n.id });
  }, n?.type !== "group" || !t);
  const i = e.length > 0 && e.every((c) => c.locked);
  return r(i ? "context.unlock" : "context.lock", i ? "ph-lock-open" : "ph-lock", () => {
    const c = e.filter((l) => !!l.locked === i).map((l) => ({ op: "setLocked", id: l.id, locked: !i }));
    n && c[0] ? ge(i ? "unlock layer" : "lock layer", c[0]) : c.length && Et(i ? "unlock layers" : "lock layers", c);
  }, !e.length || e.some((c) => jr(c, !0) !== null)), r(n?.visible === !1 ? "context.show" : "context.hide", n?.visible === !1 ? "ph-eye" : "ph-eye-slash", () => {
    n && ge(n.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: n.id, visible: n.visible === !1 });
  }, !n || !t), r("context.rename", "ph-pencil-simple", () => {
    if (!n) return;
    wo("layers");
    const c = S.layers.querySelector(`[data-id="${CSS.escape(n.id)}"]`);
    c && (c.focus(), c.dispatchEvent(new KeyboardEvent("keydown", { key: "F2", bubbles: !0 })));
  }, !n || !t), s(), r("context.alignLeft", "ph-align-left-simple", () => Qo("left"), !t), r("context.alignHorizontalCenters", "ph-align-center-horizontal", () => Qo("centerHorizontal"), !t), r("context.alignRight", "ph-align-right-simple", () => Qo("right"), !t), r("context.alignTop", "ph-align-top-simple", () => Qo("top"), !t), r("context.alignVerticalMiddles", "ph-align-center-vertical", () => Qo("centerVertical"), !t), r("context.alignBottom", "ph-align-bottom-simple", () => Qo("bottom"), !t), r("context.distributeHorizontally", "ph-columns", () => {
    ge("distribute horizontally", { op: "distribute", ids: e.map((c) => c.id), axis: "horizontal" });
  }, !t || e.length < 3), r("context.distributeVertically", "ph-rows", () => {
    ge("distribute vertically", { op: "distribute", ids: e.map((c) => c.id), axis: "vertical" });
  }, !t || e.length < 3), o;
}
function Qo(e) {
  if (!y.document) return;
  const t = Kt(), n = t.map((i) => i.id);
  if (t.length !== 1) {
    ge("align selection", { op: "align", ids: n, edge: e });
    return;
  }
  const o = Dg(Hs());
  if (!o) return;
  let r = 0, s = 0;
  e === "left" && (r = -o.x), e === "centerHorizontal" && (r = y.document.canvas.width / 2 - (o.x + o.width / 2)), e === "right" && (r = y.document.canvas.width - (o.x + o.width)), e === "top" && (s = -o.y), e === "centerVertical" && (s = y.document.canvas.height / 2 - (o.y + o.height / 2)), e === "bottom" && (s = y.document.canvas.height - (o.y + o.height)), (r !== 0 || s !== 0) && ge("align layer to canvas", { op: "move", id: t[0].id, dx: r, dy: s });
}
function Ya(e) {
  it(), Ce("open", () => Ks(e));
}
const Us = /* @__PURE__ */ new Map();
let Hg = [];
function Vi(e) {
  return e.record.state.document?.name ?? Us.get(e.id) ?? e.id;
}
const qg = Z("project-tabs-root"), Ro = new Xm(qg, () => !Pt.active && ng()), t1 = OS({
  images: Ro,
  activate: (e) => {
    ie.active?.id !== e && (it(), Ce("switch tab", () => Ks(e)));
  },
  close: (e) => {
    it(), Ce("close tab", () => o1(e));
  },
  move: (e, t) => {
    ie.move(e, t) && (en(), Bn());
  }
}, qg);
function en() {
  t1.setTabs(ie.all.map((e) => ({
    id: e.id,
    name: Vi(e),
    active: e === ie.active,
    changed: e.changed,
    group: e.group,
    revision: e.record.state.document ? e.record.thumbnailRevision : null
  }))), S.home.setAttribute("aria-pressed", String(ie.active === null));
}
async function n1(e) {
  const n = (await Db(e)).pages.map((s) => s.project), o = PS(n, ie.all.map((s) => s.id));
  if (o.kind === "empty") {
    ye(u("pageSets.empty", { set: e }), "error");
    return;
  }
  if (o.kind === "tooMany") {
    ye(u("pageSets.tooMany", { set: e, count: o.count, max: o.max }), "error");
    return;
  }
  const r = [];
  try {
    for (const s of o.toOpen) r.push([s, await ml(s, $o(s))]);
  } catch (s) {
    for (const [i] of r) await Wf(i).catch(() => !1);
    throw s;
  }
  Ws();
  for (const [s, i] of r) {
    const { entry: c } = ie.open(s, () => ad(s));
    c.record.state.document = i, c.record.thumbnailRevision++;
  }
  ie.arrange(o.order), ie.setGroup(e, o.pages), await Pr(ie.find(o.pages[0])), Bn(), ye(u("pageSets.opened", { set: e, count: o.pages.length }));
}
let Qc = Promise.resolve();
function Ug(e) {
  e.layerQuery = ps, e.historySnapshot = cn, e.activeDock = wr, e.addSection = S.addPanel.classList.contains("collapsed") ? null : js, e.templateDraft = Hn.draft(), e.templateOpen = e.addSection === "add-template-section" && S.openTemplates.hidden, Cg(e);
}
gn.configure({
  status: dd,
  discard: Om,
  canSave: SS,
  failedWrites: () => qc,
  async save(e, t) {
    const n = await Pt.outcome("save tabs", async () => {
      if (qc !== t || y.drag || Nt || y.editingText || document.querySelector("[data-scrubbing], [data-unapplied-paint]") || [...yr.values()].some((s) => s.pending))
        throw new Error("unfinished edit");
      yn(), qs(), ie.active && Ug(ie.active.record);
      const o = Wg();
      await Qc, await qf(o);
      const r = nd(await zf());
      if (r.active !== o.active || JSON.stringify(r.projects) !== JSON.stringify(o.projects))
        throw new Error("the workspace did not confirm the open tabs");
      jS({
        identity: e,
        active: o.active,
        home: !ie.active,
        runs: [...yr.values()],
        tabs: ie.all.map(({ id: s, changed: i, group: c, record: l }) => {
          if (!l.state.document) throw new Error("tab still loading");
          const { selection: d, zoom: f, pan: p } = l.state, h = l.templateDraft, v = l.state.document.id;
          return {
            id: s,
            document: v,
            changed: i,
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
function Wg() {
  const e = ie.serialize();
  return e.active === null && Ft !== null && ie.has(Ft) && (e.active = Ft), e;
}
function Bn() {
  const e = Wg();
  Qc = Qc.then(() => qf(e)).catch((t) => {
    console.error("could not save the open tabs", t);
  });
}
function Ws() {
  g1();
  const e = ie.active;
  if (!e) return;
  const t = e.record;
  it(), yn(), qs(), zg(), Ug(t), y.drag = null, Dt.close(), Un(!1), $t(), Kg(), xa++, Yc++, Zc++, Zn.clear();
}
function Kg() {
  Ha(null), ja = null, delete S.canvasImage.dataset.previewName, Va = null, _n = null, kr();
}
function Io(e) {
  ie.activate(e?.id ?? null), e && (fl(e.id), dn.snapshot().visible && (dn.hide(), js === "add-fonts-section" && wn()), S.canvasEmpty.hidden = !0), Ft = null;
  const t = e?.record;
  if (y = t?.state ?? sd(null), qm(y.document), Vf(y.project, y.document), ps = t?.layerQuery ?? "", cn = t?.historySnapshot ?? null, wr = t?.activeDock ?? "layers", t && !mf) {
    mf = !0;
    const n = Ur("view");
    if ((n === "history" || n === "activity" || n === "properties") && (wr = n), !Xt()) {
      const o = Ur("drawer");
      o === "closed" ? t.addSection = null : o && xs.some(([r]) => r === o) && (t.addSection = o);
    }
    S.structure.classList.toggle("dock-closed", Ur("dock") === "closed"), S.dockToggle.setAttribute("aria-expanded", String(qi())), tl = Ur("panels") === "hidden";
  }
  if (qo(), vo.setCurrentProject(e?.id ?? null), t && t.addSection !== void 0) {
    if (t.addSection === null) wn();
    else if (t.addSection !== js || S.addPanel.classList.contains("collapsed")) {
      const n = xs.find(([o]) => o === t.addSection);
      n && Or(n[0], n[2]);
    }
  }
  en();
}
async function Ks(e) {
  const t = ie.active, n = Ft;
  if (e && !ie.has(e) && !Ed()) return;
  if (t && t.id === e) {
    y.selection = [], $t(), await el();
    return;
  }
  if (Ws(), e === null) {
    Io(null), ur(), Bn();
    return;
  }
  const o = ie.find(e);
  if (o) {
    await Pr(o), Bn();
    return;
  }
  const { entry: r } = ie.open(e, () => ad(e));
  try {
    Io(r), await el();
  } catch (s) {
    throw ie.close(r.id), Io(null), Ft = n, t && ie.has(t.id) ? await Pr(t).catch(() => ur()) : ur(), s;
  }
  en(), Bn();
}
async function Pr(e) {
  Io(e);
  const t = e.record;
  if (!y.document) {
    await el(t.templateDraft);
    return;
  }
  try {
    await Be();
  } catch (n) {
    throw yo(y.document), n;
  }
  await Hn.projectChanged(t.templateDraft), t.addSection === "add-template-section" && Ui(t.templateOpen), Hi(), en(), ye(u("projects.opened", { name: Vi(e) }));
}
async function o1(e) {
  const t = ie.find(e);
  if (!t) return;
  const n = Vi(t), o = ie.active === t;
  o && Ws();
  const { next: r } = ie.close(e);
  Ft === e && (Ft = ie.all[0]?.id ?? null), Ro.forget(e), en();
  const s = pl(e);
  o && await xg(), await s, ud(e), await Wf(e), o && (r ? await Pr(r) : (Io(null), ur())), Bn(), ye(u("tabs.closed", { name: n }));
}
async function r1(e) {
  const t = ie.find(e);
  if (!t) return;
  const n = ie.active === t;
  n && Ws();
  const { next: o } = ie.close(e);
  Ft === e && (Ft = ie.all[0]?.id ?? null), Ro.forget(e), pl(e), ud(e), si(e, null), n && (o ? await Pr(o) : (Io(null), ur())), en(), Bn();
}
async function s1(e, t, n) {
  const o = n ? { projects: n.tabs.map((s) => s.id), active: n.active } : nd(t);
  for (const s of o.projects)
    if (!(ie.has(s) || e && e.size <= eo && !e.has(s)))
      try {
        const i = await ml(s, await Oi(s));
        Ss(s, et({ project: s, document: i.id }));
        const { entry: c } = ie.open(s, () => ad(s));
        c.record.state.document = i;
        const l = n?.tabs.find((d) => d.id === s && d.document === i.id);
        if (l && n) {
          c.changed = l.changed, c.group = l.group, c.record.state.selection = l.selection, c.record.state.pan = l.pan, c.record.state.zoom = l.zoom === null ? null : $a(l.zoom), c.record.layerQuery = l.layerQuery, c.record.activeDock = l.activeDock, c.record.addSection = l.addSection, c.record.templateOpen = l.templateOpen, c.record.canvasDrafts = new Map(l.pageCanvases ?? []), l.canvas && c.record.canvasDrafts.set(i.id, l.canvas), l.template && (c.record.templateDraft = { ...l.template, values: new Map(l.template.values) });
          for (const d of n.runs)
            d.capture?.project !== s || d.capture.document !== i.id || !Array.isArray(d.rows) || (d.rows = d.rows.map((f) => ({ ...f, key: Bc().key })), yr.set(zi(d.capture), d));
        }
      } catch (i) {
        console.error(`could not restore the tab of ${s}`, i);
      }
  if (ie.size === 0) return;
  const r = ie.find(o.active) ?? ie.all[0];
  try {
    await Pr(r);
  } catch (s) {
    Yt("open", s);
  }
  en(), Bn();
}
function Hi() {
  S.renameProject.disabled = !y.project, S.duplicateProject.disabled = !y.project, S.deleteProject.disabled = !y.project, S.reload.disabled = !y.project;
}
async function el(e = null) {
  try {
    await Be();
  } catch (t) {
    const n = t instanceof Ze ? t.details : null, o = n && typeof n.pid == "number" ? n.pid : null;
    if (!(t instanceof Ze) || t.code !== "projectLocked" || o === null || !y.project)
      throw t;
    const r = Us.get(y.project) ?? y.project;
    if (!window.confirm(u("projects.recoverLockConfirm", { pid: o, tab: r }))) throw t;
    await xb(y.project, o), await Be(), ye(u("projects.recovered"));
  }
  if (await Hn.projectChanged(e), Hi(), en(), ye(u("projects.opened", { name: y.document?.name ?? y.project ?? "" })), y.project)
    try {
      const t = await jb(y.project);
      if (t.reclaimedLock) {
        const { pid: n, host: o } = t.reclaimedLock;
        ye(
          u("projects.reclaimedLock", { pid: n, host: o })
        );
      }
    } catch (t) {
      console.error("could not check for an automatically reclaimed lock", t);
    }
}
S.reload.addEventListener("click", () => {
  Ce("reload", async () => {
    await Be(), ye(u("projects.refreshed"));
  });
});
S.newProject.addEventListener("click", () => {
  vo.setOpen(!1), sg.open();
});
let Ft = null;
async function Gg() {
  const e = ie.active;
  e && (Ws(), Io(null), Ft = e.id, ur());
}
function Cd() {
  if (!ie.active) {
    S.canvasEmpty.scrollTop = 0;
    return;
  }
  it(), Ce("home", Gg);
}
S.home.addEventListener("click", Cd);
Z("home-logo").addEventListener("click", Cd);
S.agents.addEventListener("click", () => {
  Wc.open();
});
const xs = [
  ["add-text-section", "toolbar.textButton", S.addText],
  ["add-shape-section", "toolbar.elementsButton", S.addShape],
  ["add-upload-section", "toolbar.uploadsButton", S.addImage],
  ["add-template-section", "toolbar.templatesButton", S.templatesToggle],
  ["add-fonts-section", "toolbar.fontsButton", S.addFonts]
];
function Yg(e) {
  for (const t of [S.selectTool, S.addText, S.addShape, S.addImage, S.templatesToggle, S.addFonts]) {
    const n = t === e;
    t.classList.toggle("active", n), t.setAttribute("aria-pressed", String(n));
  }
}
let js = "add-text-section", mf = !1, tl = !1;
function Xt() {
  return window.matchMedia("(max-width: 900px)").matches;
}
function qi() {
  return Xt() ? S.structure.classList.contains("mobile-open") : !S.structure.classList.contains("dock-closed");
}
function jn(e) {
  e && ho(!1, !1), Xt() ? S.structure.classList.toggle("mobile-open", e) : (S.structure.classList.toggle("dock-closed", !e), y.project && Rr("dock", e ? "open" : "closed")), S.dockToggle.setAttribute("aria-expanded", String(qi()));
}
function lr() {
  return S.workspace.classList.contains("panels-hidden");
}
function ho(e, t = !0) {
  if (e === lr() || e && S.canvas.hidden) return;
  const n = document.activeElement, o = S.templatesPanel, r = n instanceof HTMLElement && [S.addPanel, S.structure, S.inspector, document.getElementById("selection-tools-root"), S.selectTool.closest(".toolrail"), S.positionPopover, o].some((s) => s?.contains(n));
  S.workspace.classList.toggle("panels-hidden", e), y.project && Rr("panels", e ? "hidden" : "shown"), sb(e), e && (Un(!1), o.classList.contains("open") && (Hn.setOpen(!1), S.openTemplates.hidden = !1), r && (S.canvas.hidden ? S.panelsToggle.getClientRects().length > 0 ? S.panelsToggle : S.home : S.canvas).focus()), t && ye(e ? u("panels.hiddenStatus", { keys: Ff("panels.toggle") }) : u("panels.shownStatus"));
}
let ts = null;
function Or(e = "add-text-section", t = S.addText) {
  ho(!1, !1), js = e, y.project && !Xt() && Rr("drawer", e), xr.setVisible(e === "add-fonts-section");
  const n = document.activeElement;
  n instanceof HTMLButtonElement && !S.addPanel.contains(n) ? ts = n : (S.addPanel.classList.contains("collapsed") || !ts) && (ts = t), S.addPanel.classList.remove("collapsed"), Xt() && jn(!1);
  const o = xs.find(([r]) => r === e)?.[1] ?? "toolbar.textButton";
  S.addPanelTitle.dataset.i18n = o, S.addPanelTitle.textContent = u(o);
  for (const [r] of xs) {
    const s = document.getElementById(r);
    s && (s.hidden = r !== e);
  }
  Ui(e === "add-template-section"), S.addPanel.scrollTop = 0, Yg(t);
}
function Ui(e = !0) {
  const t = e && Hn.isVisible();
  Hn.setOpen(t), S.openTemplates.hidden = t;
}
function wn() {
  y.project && !Xt() && Rr("drawer", "closed"), xr.setVisible(!1), S.addPanel.classList.add("collapsed"), Yg(S.selectTool);
}
function a1() {
  const e = ts;
  wn(), ts = null, e && e.isConnected && e.getClientRects().length > 0 ? e.focus() : S.canvas.hidden || S.canvas.focus();
}
S.addPanelClose.addEventListener("click", wn);
S.addText.addEventListener("click", () => Or("add-text-section", S.addText));
S.addShape.addEventListener("click", () => Or("add-shape-section", S.addShape));
S.addImage.addEventListener("click", () => Or("add-upload-section", S.addImage));
S.templatesToggle.addEventListener("click", () => Or("add-template-section", S.templatesToggle));
S.addFonts.addEventListener("click", () => {
  Ce("fonts", () => zo());
});
async function zo(e = !1) {
  Or("add-fonts-section", S.addFonts), await xr.reload(), e && xr.focusInstall();
}
async function i1(e) {
  try {
    return ((await Rf()).packs.mono ?? []).find((n) => e.includes(n));
  } catch {
    return;
  }
}
async function c1(e, t) {
  const n = await Ub(), o = (e === "caption" ? await i1(n) : void 0) ?? n[0];
  if (!o) {
    ye(u("fonts.noneInstalled"), "error"), await zo(!0);
    return;
  }
  if (!t) return;
  const r = bo(t), s = {
    plain: { text: "Add text", fontSize: 24, width: 460, height: 80 },
    heading: { text: "Add a heading", fontSize: 64, width: 600, height: 100 },
    subheading: { text: "Add a subheading", fontSize: 36, width: 520, height: 64 },
    body: { text: "Add body text", fontSize: 22, width: 460, height: 120 },
    caption: { text: "Add a caption", fontSize: 16, width: 360, height: 40 }
  }[e], i = {
    x: Math.round((r.canvas.width - s.width) / 2),
    y: Math.round((r.canvas.height - s.height) / 2),
    width: s.width,
    height: s.height
  }, l = (await mo(
    t.project,
    et(t),
    {
      op: "create",
      position: { at: "root" },
      transform: i,
      type: "text",
      text: s.text,
      fontFamily: o,
      fontSize: s.fontSize,
      lineHeight: 1.15,
      color: "#101820"
    },
    Ie(r)
  )).created?.[0];
  l && (y.selection = [l]);
  const d = { plain: "text.plain", heading: "text.heading", subheading: "text.subheading", body: "text.body", caption: "text.caption" }[e];
  ye(u("editor.addedText", { preset: u(d) })), await Be();
  const f = ms();
  f?.type === "text" && Er(f);
}
async function l1(e, t, n) {
  const o = {
    rect: { width: 320, height: 240 },
    ellipse: { width: 320, height: 240 },
    line: { width: 400, height: 24 }
  }[e], r = {
    x: Math.round((n.canvas.width - o.width) / 2),
    y: Math.round((n.canvas.height - o.height) / 2),
    width: o.width,
    height: o.height
  }, s = e === "line" ? { stroke: { color: eg, width: tg } } : { fill: id }, i = e === "rect" ? { kind: "rect", cornerRadius: 0 } : { kind: e }, l = (await mo(
    t.project,
    et(t),
    {
      op: "create",
      position: { at: "root" },
      transform: r,
      type: "shape",
      shape: i,
      ...s
    },
    Ie(n)
  )).created?.[0];
  l && (y.selection = [l]);
  const d = { rect: "shapes.rectangle", ellipse: "shapes.ellipse", line: "shapes.line" }[e];
  ye(u("editor.addedShape", { kind: u(d) })), await Be();
}
async function d1(e, t) {
  const n = bo(t), o = 320, r = 240, s = {
    x: Math.round((n.canvas.width - o) / 2),
    y: Math.round((n.canvas.height - r) / 2),
    width: o,
    height: r
  }, c = (await mo(
    t.project,
    et(t),
    {
      op: "create",
      position: { at: "root" },
      transform: s,
      type: "shape",
      shape: { kind: "path", d: e },
      fill: id
    },
    Ie(n)
  )).created?.[0];
  c && (y.selection = [c]), ye(u("editor.addedPath")), await Be();
}
S.addPanel.addEventListener("click", (e) => {
  const t = e.target, o = t.closest("[data-text-preset]")?.dataset.textPreset, r = Qt();
  o && Ce(`add ${o}`, () => c1(o, r));
  const s = t.closest("[data-shape]")?.dataset.shape;
  (s === "rect" || s === "ellipse" || s === "line") && Ds(`add ${s}`, (i, c) => l1(s, i, c)), s === "path" && r && Ms("editor.addPathTitle", "editor.pathDataLabel", "editor.addPathButton", (i) => {
    Ce("add path", () => d1(i, r));
  });
});
S.undo.addEventListener("click", () => {
  Ce("undo", () => Xg("undo", Gf));
});
S.redo.addEventListener("click", () => {
  Ce("redo", () => Xg("redo", Yb));
});
async function Xg(e, t) {
  const n = y.project;
  if (!n) return;
  const o = fn(), r = zn(), s = await t(n);
  if (await Oi(n), y.project !== n) return;
  const i = ot.get(n)?.root, c = i && r ? Lb(i, o, fn(), r, s.pageId ?? null) : null;
  if (c?.list) {
    await Be(c.page), ye(u(e === "undo" ? "status.undoPagesDone" : "status.redoPagesDone"));
    return;
  }
  ye(u(e === "undo" ? "status.undoDone" : "status.redoDone", { version: s.version })), c && c.page !== r ? await fd(c.page) : await Be();
}
S.exportButton.addEventListener("click", () => rg.open());
zb((e) => nl(
  e,
  e.type === "image/svg+xml" || e.name.toLowerCase().endsWith(".svg") ? "svg" : "image"
));
Ob(u1);
function u1(e) {
  Ds("add asset", async (t, n) => {
    const { width: o, height: r } = bm(e, n.canvas), s = {
      x: Math.round((n.canvas.width - o) / 2),
      y: Math.round((n.canvas.height - r) / 2),
      width: o,
      height: r
    }, i = e.mediaType === "image/svg+xml" ? { op: "create", position: { at: "root" }, transform: s, type: "svg", asset: e.id } : { op: "create", position: { at: "root" }, transform: s, type: "image", asset: e.id, fit: "contain" }, c = await mo(t.project, et(t), i, Ie(n));
    c.created?.length && (y.selection = c.created), ye(u("uploads.addedVersion", { name: Xb(e), version: c.version })), await Be();
  });
}
function Jg(e, t) {
  return new Promise((n, o) => {
    Pt.enqueue({
      label: e,
      coalesceKey: null,
      run: async () => {
        try {
          await t(), n();
        } catch (r) {
          const s = r instanceof Ze ? r.code === "malformedRequest" ? r.message : Ls(r) : String(r);
          o(new Error(s));
        }
      },
      onError: (r) => o(r instanceof Error ? r : new Error(String(r)))
    });
  });
}
Z("open-generated").addEventListener("click", () => {
  const e = Qt();
  if (!e) {
    ye(u("generated.needsProject"), "error");
    return;
  }
  og.insert((t) => Jg("insert generated layer", async () => {
    const n = bo(e), o = await $b(e.project, et(e), t, Ie(n));
    y.selection = [o.layer], ye(u("generated.addedVersion", { version: o.version })), await Be();
  }));
});
function nl(e, t, n) {
  e && Ds(t === "svg" ? "add vector" : "add image", async (o, r) => {
    S.uploadFeedback.textContent = u("uploads.uploading", { name: e.name });
    try {
      const s = await ti(o.project, et(o), e), i = s.asset.mediaType === "image/svg+xml" || t === "svg", { width: c, height: l } = bm(
        s.asset,
        r.canvas
      ), d = Math.round(n?.x ?? (r.canvas.width - c) / 2), f = Math.round(n?.y ?? (r.canvas.height - l) / 2), p = i ? {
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
      }, h = await mo(
        o.project,
        et(o),
        p,
        s.version
      );
      h.created?.length && (y.selection = h.created), ye(u("uploads.addedVersion", { name: e.name, version: h.version })), S.uploadFeedback.textContent = u("uploads.added", { name: e.name }), await Be();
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
    nl(t, t.type === "image/svg+xml" ? "svg" : "image");
    return;
  }
  const o = {
    x: (e.clientX - n.left) / n.width * y.document.canvas.width - 150,
    y: (e.clientY - n.top) / n.height * y.document.canvas.height - 100
  };
  nl(t, t.type === "image/svg+xml" ? "svg" : "image", o);
});
function wo(e) {
  wr = e, y.project && Rr("view", e), _t();
}
S.historyShortcut.addEventListener("click", () => wo("history"));
S.dockToggle.addEventListener("click", () => {
  const e = !qi();
  jn(e), e && (Xt() && wn(), S.layersTab.focus());
});
S.selectTool.addEventListener("click", () => {
  y.document && (wn(), Hn.setOpen(!1), Xt() && jn(!1), S.canvas.focus());
});
S.positionClose.addEventListener("click", () => Un(!1));
S.positionPopover.addEventListener("click", (e) => {
  const t = e.target.closest(
    "[data-canvas-anchor], [data-layout]"
  ), n = t?.dataset.canvasAnchor;
  if (n && !t.disabled && y.selection.length > 0 && y.document) {
    const i = Hs(), c = Dg(i);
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
    for (const v of Kt())
      f.push({ op: "move", id: v.id, dx: p - c.x, dy: h - c.y });
    Un(!1), VC(`place layer ${t.title.toLowerCase()}`, f);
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
  s && (Un(!1), ge("arrange layers", s));
});
document.addEventListener("pointerdown", (e) => {
  const t = e.target;
  oi() && !S.positionPopover.contains(t) && !S.inspector.contains(t) && Un(!1), Dt.isOpen() && !S.contextMenu.contains(t) && Dt.close();
});
S.openTemplates.addEventListener("click", () => {
  if (!Hn.isVisible()) {
    ye(u("editor.noSlotsHint")), wn(), wo("properties"), jn(!0);
    return;
  }
  Ui(!0), S.templatesPanel.scrollIntoView({ block: "nearest" });
});
S.templatesClose.addEventListener("click", () => Ui(!1));
S.zoomOut.addEventListener("click", () => zr(Bs() / 1.2));
S.zoomIn.addEventListener("click", () => zr(Bs() * 1.2));
S.zoomValue.addEventListener("click", () => zr(null));
S.zoom100.addEventListener("click", () => zr(1));
S.zoomFit.addEventListener("click", () => zr(null));
S.panelsToggle.addEventListener("click", () => ho(!lr()));
S.editCanvas.addEventListener("click", () => {
  Dt.close(), y.selection = [], _t(), wt(), yt(), wo("properties"), ho(!1, !1), jn(!0);
});
S.stageViewport.addEventListener("wheel", (e) => {
  if (!(e.ctrlKey || e.metaKey) || (e.preventDefault(), y.drag || S.overlay.querySelector(".selection-marquee"))) return;
  const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? e.deltaY * 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? e.deltaY * S.stageViewport.clientHeight : e.deltaY, n = Math.exp(-t * Math.log(1.1) / 100);
  ZC(n, e.clientX, e.clientY);
}, { passive: !1 });
S.stageViewport.addEventListener("scroll", () => {
  !y.document || S.canvas.hidden || !qs() || (bt && (bt.stale = !0), qn(), bt || zs(!0));
}, { passive: !0 });
function Zg() {
  S.structure.classList.remove("mobile-open"), Xt() && (xr.setVisible(!1), S.addPanel.classList.add("collapsed")), S.dockToggle.setAttribute("aria-expanded", String(qi()));
}
const f1 = new MutationObserver(_i);
for (const e of [S.workspace, S.addPanel, S.structure])
  f1.observe(e, { attributes: !0, attributeFilter: ["class"] });
const wc = S.statusChromeRoot.querySelector(".notice-stack");
wc && new ResizeObserver(() => {
  const e = wc.offsetHeight;
  S.workspace.style.setProperty("--notice-height", `${e}px`), S.workspace.toggleAttribute("data-notice", e > 0), _i();
}).observe(wc);
window.addEventListener("resize", () => {
  _i(), Zg();
});
const p1 = new ResizeObserver(_i);
p1.observe(S.stageViewport);
Zg();
let Tr = !1, or = null, Nd = !1, Qg = !1, dr = null;
window.addEventListener("keydown", (e) => {
  ["Shift", "Control", "Alt", "Meta"].includes(e.key) || (Nd = !0);
}, { capture: !0 });
window.addEventListener("pointerdown", () => {
  Nd = !1;
}, { capture: !0 });
window.addEventListener("focusin", () => {
  Qg = Nd;
}, { capture: !0 });
S.stageViewport.addEventListener("pointermove", (e) => {
  e.pointerType !== "touch" && (dr = { x: e.clientX, y: e.clientY });
}, { passive: !0 });
S.stageViewport.addEventListener("pointerleave", () => {
  dr = null;
});
S.canvas.addEventListener("blur", () => {
  delete S.canvas.dataset.pointerFocus;
});
function h1() {
  if (!dr) return !1;
  const e = document.elementFromPoint(dr.x, dr.y);
  return e !== null && S.stageViewport.contains(e);
}
function m1(e) {
  e.pointerType !== "touch" && (dr = { x: e.clientX, y: e.clientY }), !(!y.document || S.canvas.hidden) && (Xa(e.target) || (S.canvas.dataset.pointerFocus = "", document.activeElement !== S.canvas && S.canvas.focus({ preventScroll: !0 })));
}
window.addEventListener("keyup", (e) => {
  Ag(e) || e.code === "Space" && (Tr && e.preventDefault(), Tr = !1, S.stageViewport.classList.remove("pan-ready"));
});
window.addEventListener("blur", () => {
  Tr = !1, S.stageViewport.classList.remove("pan-ready"), or?.();
});
S.stageViewport.addEventListener("pointerdown", (e) => {
  if (m1(e), e.button !== 1 && !(Tr && e.button === 0)) {
    yn();
    return;
  }
  e.preventDefault(), e.stopPropagation(), or?.();
  let t = { x: e.clientX, y: e.clientY };
  S.stageViewport.classList.add("panning");
  const n = (s) => {
    s.pointerId === e.pointerId && (QC(s.clientX - t.x, s.clientY - t.y), t = { x: s.clientX, y: s.clientY });
  }, o = () => {
    window.removeEventListener("pointermove", n), window.removeEventListener("pointerup", r), window.removeEventListener("pointercancel", r), window.removeEventListener("blur", o), S.stageViewport.classList.remove("panning"), or === o && (or = null), bt && (yn(), qn());
  }, r = (s) => {
    if (s.pointerId !== e.pointerId || (o(), e.button !== 0 || s.type !== "pointerup")) return;
    const i = (c) => {
      c.preventDefault(), c.stopPropagation();
    };
    window.addEventListener("click", i, { capture: !0, once: !0 }), window.setTimeout(() => window.removeEventListener("click", i, { capture: !0 }), 0);
  };
  or = o, window.addEventListener("pointermove", n), window.addEventListener("pointerup", r), window.addEventListener("pointercancel", r), window.addEventListener("blur", o, { once: !0 });
}, { capture: !0 });
const g1 = zj(
  S.stage,
  S.overlay,
  () => !!(y.document && !y.drag && !Nt && !y.editingText && !Tr && !or && !Dt.isOpen() && !oi()),
  (e, t) => {
    !e.length && !y.selection.length || (y.selection = t ? [.../* @__PURE__ */ new Set([...y.selection, ...e])] : e, _t(), yt(), wt());
  }
), v1 = 'button, a[href], summary, [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="tab"], [role="treeitem"]', ev = 'dialog, [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]';
function b1(e) {
  if (!y.document || S.canvas.hidden || y.editingText || lt.isOpen() || Dt.isOpen()) return !1;
  const t = e instanceof Element ? e : null;
  return !t || t === document.body || t === document.documentElement ? !0 : Xa(t) || t.closest(ev) ? !1 : t === S.canvas || !Qg && h1() ? !0 : S.stageViewport.contains(t) && !t.closest(v1);
}
function Xa(e) {
  const t = e;
  return t ? t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable : !1;
}
function tv() {
  if (y.drag || Nt || y.editingText || lt.isOpen() || cr.isOpen()) return;
  const e = [], t = (s, i, c, l = "commands.actions") => {
    const d = Af.find((f) => f.label === s);
    e.push({
      id: s,
      label: u(s),
      group: u(l),
      icon: i,
      run: c,
      hint: d ? Ff(d.id) : void 0
    });
  };
  t("projects.newButton", "ph-plus", () => S.newProject.click()), t("settings.openButton", "ph-gear-six", () => S.settings.click()), t("shortcuts.title", "ph-keyboard", cr.shortcuts), t("agents.dialogTitle", "ph-plugs-connected", () => S.agents.click()), t("fonts.openTools", "ph-text-aa", () => {
    Ce("fonts", () => zo());
  });
  const n = y.document;
  if (n) {
    t("home.button", "ph-house", Cd), t("export.openButton", "ph-export", () => S.exportButton.click()), t("projects.reloadButton", "ph-arrows-clockwise", () => S.reload.click()), S.undo.disabled || t("history.undo", "ph-arrow-counter-clockwise", () => S.undo.click()), S.redo.disabled || t("history.redo", "ph-arrow-clockwise", () => S.redo.click()), t("shortcuts.panelsToggle", "ph-sidebar", () => S.panelsToggle.click()), t("editor.canvasSizeBackground", "ph-frame-corners", () => S.editCanvas.click());
    for (const [s, i] of [
      ["properties", "properties.tab"],
      ["layers", "layers.tab"],
      ["history", "history.tab"],
      ["activity", "activity.tab"]
    ])
      t(i, "ph-sidebar-simple", () => {
        Xt() && wn(), jn(!0), wo(s);
      });
    for (const [, s, i] of xs)
      i !== S.addFonts && t(s, "ph-plus", () => i.click());
    for (const s of kd(Kt()))
      s.kind === "item" && !s.disabled && t(s.key, s.icon, s.run, "editor.selectionTools");
    t("canvas.zoomFitButton", "ph-corners-out", () => S.zoomFit.click(), "canvas.zoomLabel");
    for (const s of [25, 50, 100, 200, 400, 800])
      e.push({
        id: `zoom-${s}`,
        group: u("canvas.zoomLabel"),
        label: `${s}%`,
        icon: "ph-magnifying-glass",
        run: () => zr(s / 100)
      });
  }
  for (const s of ie.all)
    e.push({
      id: `tab-${s.id}`,
      group: u("commands.open"),
      label: Vi(s),
      icon: "ph-tabs",
      keywords: s.id,
      run: () => {
        s !== ie.active && Ya(s.id);
      }
    });
  for (const s of Hg) {
    const i = s.name || s.id;
    ie.has(s.id) || e.push({
      id: `project-${s.id}`,
      group: u("projects.recentLabel"),
      label: i,
      keywords: s.id,
      icon: "ph-folder-open",
      run: () => Ya(s.id)
    }), s.isTemplate && e.push({
      id: `template-${s.id}`,
      group: u("home.useTemplate"),
      label: i,
      keywords: s.id,
      icon: "ph-copy",
      run: () => Pd(s.id, i)
    });
  }
  if (n)
    for (const [s, { layer: i }] of Ue(ze(n)).entries())
      e.push({
        id: `layer-${i.id}`,
        group: u("layers.tab"),
        icon: "ph-stack",
        label: iv(i, s),
        keywords: i.type === "text" ? i.text.slice(0, 160) : i.type,
        run: () => {
          y.document?.id === n.id && cv(i.id);
        }
      });
  const o = ms(), r = o?.type === "text" && dt(o);
  for (const s of oo.families)
    e.push({
      id: `font-${s}`,
      group: u(r ? "commands.font" : "commands.browseFont"),
      label: s,
      icon: "ph-text-aa",
      run: () => {
        r && o === ms() && dt(o) ? o.fontFamily !== s && ge("change font", { op: "update", id: o.id, fontFamily: s }) : Ce("fonts", async () => {
          await zo();
          const i = document.querySelector(`#font-list [data-family="${CSS.escape(s)}"]`);
          i && (i.tabIndex = -1, i.focus());
        });
      }
    });
  Dt.close(), Un(!1), cr.open(e);
}
Z("command-palette").addEventListener("click", tv);
window.addEventListener("keydown", (e) => {
  if (cr.isOpen() || gn.busy() || e.isComposing || e.defaultPrevented) return;
  const t = (d) => _d(d, e).length > 0, n = e.target instanceof Element && e.target.closest(ev);
  if (!n && !lt.isOpen() && !y.editingText && !y.drag && !Nt && (t("commands") || t("shortcuts") && !Xa(e.target))) {
    e.preventDefault(), t("commands") ? tv() : cr.shortcuts();
    return;
  }
  if (!y.project && e.key !== "Escape" || n && !lt.isOpen() && !Dt.isOpen() || Ag(e)) return;
  if (e.key === "Escape" && Nt) {
    e.preventDefault(), it();
    return;
  }
  const o = _d("panels.toggle", e);
  if (o.includes("global")) {
    e.preventDefault(), ho(!lr());
    return;
  }
  if (Xa(e.target)) return;
  if (o.includes("canvas") && e.target === S.canvas && !S.canvas.hidden && !y.editingText && !lt.isOpen() && !Dt.isOpen() && !S.templatesPanel.classList.contains("open") && !(document.activeElement instanceof Element && document.activeElement.closest("[data-resize-handle], .rotation-handle"))) {
    e.preventDefault(), ho(!lr());
    return;
  }
  if (e.target instanceof Element && e.target.closest("button[data-text-align]") && (e.key === "Enter" || e.code === "Space")) return;
  if (e.code === "Space") {
    if (!b1(e.target)) return;
    Tr = !0, S.stageViewport.classList.add("pan-ready"), e.preventDefault();
    return;
  }
  if (t("undo") || t("redo")) {
    e.preventDefault(), (e.shiftKey ? S.redo : S.undo).click();
    return;
  }
  if (t("copy")) {
    e.preventDefault(), Ga();
    return;
  }
  if (t("cut")) {
    e.preventDefault(), Kt().every(dt) && Ga() && ys("cut layers");
    return;
  }
  if (t("paste")) {
    e.preventDefault(), Vg();
    return;
  }
  if (t("duplicate")) {
    e.preventDefault();
    const d = Kt();
    d.length && d.every(dt) && Et("duplicate", d.map((f) => ({ op: "duplicate", id: f.id })));
    return;
  }
  if (t("group") || t("ungroup")) {
    e.preventDefault();
    const d = Kt();
    if (e.shiftKey) {
      const f = d.length === 1 && d[0]?.type === "group" ? d[0] : null;
      f && ge("ungroup", { op: "ungroup", id: f.id });
    } else d.length > 1 && d.every(dt) && ge("group", { op: "group", ids: d.map((f) => f.id) });
    return;
  }
  if (t("context")) {
    e.preventDefault();
    const d = S.canvas.getBoundingClientRect();
    ws(d.left + d.width / 2, d.top + d.height / 2);
    return;
  }
  if (e.key === "Escape") {
    if (Dt.isOpen()) {
      Dt.close(), S.canvas.focus();
      return;
    }
    if (lt.isOpen()) {
      lt.close();
      return;
    }
    if (!S.addPanel.classList.contains("collapsed") && !lr()) {
      e.preventDefault(), a1();
      return;
    }
    y.selection = [], Dt.close(), Un(!1), _t(), wt(), yt();
    return;
  }
  const r = ms(), s = Kt();
  if (t("edit") && r?.type === "text" && dt(r)) {
    e.preventDefault(), Er(r);
    return;
  }
  if (s.length === 0 || s.some((d) => !dt(d))) return;
  if (t("delete")) {
    e.preventDefault(), ys();
    return;
  }
  const i = e.shiftKey ? 10 : 1, l = {
    ArrowLeft: [-i, 0],
    ArrowRight: [i, 0],
    ArrowUp: [0, -i],
    ArrowDown: [0, i]
  }[e.key];
  l && (t("nudge") || t("nudgeLarge")) && (e.preventDefault(), Et("nudge selection", s.map((d) => ({
    op: "move",
    id: d.id,
    dx: l[0],
    dy: l[1]
  }))));
});
function ur() {
  it(), ho(!1, !1), ul(null), S.canvas.hidden = !0, S.canvasControlsRoot.hidden = !0, S.canvasHints.hidden = !0, zg(), GC(), Kg(), js === "add-fonts-section" && wn(), Hn.setOpen(!1), S.canvasEmpty.hidden = !1, dn.show(), Hi(), S.undo.disabled = !0, S.redo.disabled = !0, S.version.textContent = "–", _t(), wt(), yt();
}
function Ed() {
  return ie.size < br ? !0 : (ye(u("home.tabLimit", { max: br }), "error"), !1);
}
async function nv(e) {
  try {
    return await Wi(e), !0;
  } catch (t) {
    const n = t instanceof Ze ? Ls(t) : String(t);
    return ye(u("home.createdClosed", { id: e, error: n }), "error"), dn.refresh(), !1;
  }
}
async function ov(e, t) {
  try {
    await Promise.all([Zr.pause(e), Ro.pause(e), pl(e), xg()]);
    const n = await t();
    return Zr.forget(e), Ro.forget(e), dn.forget(e), Us.delete(e), n;
  } catch (n) {
    throw fl(e), Zr.resume(e), Ro.resume(e), n;
  }
}
function rv(e, t) {
  Ms("projects.renameTitle", "common.name", "projects.rename", (n) => {
    Ce("rename project", async () => {
      const o = await ov(e, () => Wb(e, n));
      ye(u("projects.renamed", { oldName: t ?? e, newName: n }));
      const r = ie.find(e);
      r && ie.rename(e, o.project) && (r.record.state.project = o.project, bC(e, o.project), ud(e), si(e, null), Ft === e && (Ft = o.project), fl(o.project), Bn()), await Wi(), r && ie.active === r && (vo.setCurrentProject(o.project), await Be()), en();
    });
  });
}
function Pd(e, t) {
  Ms("projects.duplicateTitle", "common.name", "projects.duplicate", (n) => {
    Ce("copy project", async () => {
      if (!Ed()) return;
      const o = await Fb(e, n);
      await nv(o.id) && ye(u("projects.duplicated", { name: t ?? e, newName: o.id }));
    });
  });
}
function sv(e, t) {
  const n = t && t !== e ? `${t} (${e})` : e, o = u("projects.deleteConfirm", { name: n });
  window.confirm(o) && Ce("delete project", async () => {
    await ov(e, () => Jb(e)), await r1(e), ye(u("projects.deleted", { name: n })), await Wi();
  });
}
S.renameProject.addEventListener("click", () => {
  const e = y.project;
  e && (lt.isOpen() && lt.close(), rv(e, y.document?.name ?? null));
});
S.duplicateProject.addEventListener("click", () => {
  const e = y.project;
  e && (lt.isOpen() && lt.close(), Pd(e, y.document?.name ?? null));
});
S.deleteProject.addEventListener("click", () => {
  const e = y.project;
  e && (lt.isOpen() && lt.close(), sv(e, y.document?.name ?? null));
});
function Ja(e = eo + 1) {
  return ni("", e, { sort: "modified" });
}
async function av() {
  try {
    vo.setPageSets(await kb());
  } catch (e) {
    console.error("could not read the page sets", e);
  }
}
async function Wi(e, t = !1) {
  e && (S.search.value = "");
  const n = S.search.value.trim(), o = await (n ? ni(n) : Ja());
  Td(o.projects, n, o.unreadable), t || (av(), e ? await Ks(e) : await dn.refresh(n ? void 0 : o));
}
function Td(e, t, n = []) {
  lv = rd({ projects: [...e], unreadable: [...n] }), t || (Hg = e);
  for (const o of e) o.name && Us.set(o.id, o.name);
  vo.setProjects(e, t, y.project, n);
}
let Za = [], Rn = [], Gs = !1, ka = 0, Ca = !1;
function iv(e, t) {
  if (e.name) return e.name;
  const n = cl(e), o = n === "rect" ? "shapes.rectangle" : n === "ellipse" ? "shapes.ellipse" : n === "path" ? "shapes.path" : n === "line" ? "shapes.line" : e.type === "text" ? "toolbar.textButton" : "editor.layerGeneric";
  return `${u(o)} ${we(t + 1)}`;
}
function gf(e) {
  const t = /* @__PURE__ */ new Map();
  for (const [n, { layer: o }] of Ue(ze(e)).entries())
    t.set(o.id, iv(o, n));
  return t;
}
function qo() {
  const e = y.document, t = /* @__PURE__ */ new Map();
  function n(o) {
    const r = ie.find(o.project)?.record.state.document;
    if (!(!r || r.id !== o.documentId))
      return t.has(r) || t.set(r, gf(r)), t.get(r);
  }
  mb({
    agents: Za,
    polling: Gs,
    workspace: W0(Rn, Us, e ? void 0 : n),
    project: e && y.project ? K0(Rn, y.project, e.id, cn, gf(e)) : []
  });
}
function ol(e) {
  Za = e, kc(e.length);
}
async function vf(e) {
  return y.project !== e.project && await Ks(e.project), y.project !== e.project ? !1 : !y.document || y.document.id !== e.documentId ? (ye(u("activity.layerMissing"), "error"), !1) : !0;
}
function cv(e) {
  const t = y.document && _b(y.document, e);
  if (!t) {
    ye(u("activity.layerMissing"), "error");
    return;
  }
  y.selection = [e], wt(), yt(), _t(), Xt() && jn(!1), yn();
  const n = Bs(), o = Fs();
  y.pan = {
    x: (S.stageViewport.clientWidth + o.left - o.right) / 2 - (t.x + t.width / 2) * n,
    y: (S.stageViewport.clientHeight + o.top - o.bottom) / 2 - (t.y + t.height / 2) * n
  }, xd(y.pan), qn(), S.canvas.focus({ preventScroll: !0 });
}
Qv({
  open() {
    if (!y.project) {
      Bb();
      return;
    }
    Xt() && wn(), jn(!0), wo("activity"), document.getElementById("activity-tab")?.focus();
  },
  focus(e) {
    Ce("focus layer", async () => {
      !e.canFocus || !e.layerId || !await vf(e) || cv(e.layerId);
    });
  },
  undo(e) {
    Ce("undo agent step", async () => {
      if (!(!e.canUndo || !await vf(e))) {
        try {
          const t = await Gf(e.project, {
            agentTransaction: e.transaction,
            expectedVersion: e.version
          });
          ye(u("status.undoDone", { version: t.version }));
        } catch (t) {
          if (t instanceof Ze && (t.code === "agentStepChanged" || t.code === "versionConflict")) {
            await Be(), Rd(), ye(u("activity.agentStepChanged"), "error");
            return;
          }
          throw t;
        }
        await Be();
      }
    });
  }
});
async function Rd() {
  const e = ++ka, t = Rn, n = Za;
  try {
    const o = await Vb();
    if (e !== ka || o.type !== "snapshot") return;
    n === Za && ol(o.agents);
    const r = Rn;
    Rn = U0(o.activity, t, r);
    for (const { id: s, record: i } of ie.all) {
      const c = Rn.find((l) => l.project === s && l.documentId === i.state.document?.id);
      c && !r.some((l) => l.transaction === c.transaction && l.project === s) && Mn(!1, { project: s, documentId: c.documentId, edit: c });
    }
    qo();
  } catch {
    e === ka && Gs && dv();
  }
}
function y1(e) {
  switch (e.type) {
    case "agents":
      ol(e.agents), Kb(e.agents);
      return;
    case "snapshot":
      ka++, ol(e.agents), Rn = e.activity.slice().reverse(), Mn(Ca), Ca && Qr(), Ca = !0;
      break;
    case "project": {
      const t = e.activity;
      Rn = q0(Rn, t);
      const n = y.project === t.project && lo();
      if (Mn(!1, { project: t.project, documentId: t.documentId, edit: t }), t.project === y.project && y.document && t.documentId !== y.document.id && Qr(), n) return;
      break;
    }
    case "assets":
      Mn(!1, e);
      break;
    case "workspace":
      Qr(), Rd(), Mn(!0);
      return;
  }
  qo();
}
let lv = "", bf = !0;
async function dv() {
  if (bf)
    try {
      const { count: e } = await Hb();
      (!Ca || Gs) && kc(e);
    } catch (e) {
      e instanceof Ze && e.code.startsWith("http4") && (bf = !1, kc(null));
    }
}
let In = null;
function w1(e) {
  return e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || e instanceof HTMLElement && e.isContentEditable;
}
document.addEventListener("input", (e) => {
  e.target === S.search || e.target instanceof Node && S.canvasEmpty.contains(e.target) || w1(e.target) && (In = e.target);
}, !0);
document.addEventListener("change", (e) => {
  e.target === In && (In = null);
}, !0);
document.addEventListener("focusout", (e) => {
  e.target === In && (In = null);
}, !0);
function x1() {
  return In instanceof Node && !In.isConnected && (In = null), In !== null;
}
function uv() {
  return document.visibilityState === "visible" && !gn.busy() && !cr.isOpen() && !document.querySelector("[data-scrubbing]") && !y.drag && !Nt && !bt && !y.editingText && !x1() && hs() && !document.body.classList.contains("stopped");
}
function lo() {
  return !Zm && uv();
}
const Lt = /* @__PURE__ */ new Map();
let Ys = !1, rl = 0, sl, al = !1, qr = 0;
function Mn(e, t) {
  if (hs()) {
    if (e)
      for (const { id: n, record: o } of ie.all) {
        const r = o.state.document;
        r && !Lt.has(n) && Lt.set(n, { project: n, documentId: r.id });
      }
    t && ie.has(t.project) && Lt.set(t.project, t), (!t || t.project !== y.project) && (Ys = !0, rl++), Ki();
  }
}
function Ki(e = 0) {
  al || document.visibilityState !== "visible" || !hs() || !Ys && !Lt.size || (window.clearTimeout(sl), !e && lo() ? k1() : sl = window.setTimeout(() => Ki(), e || 100));
}
document.addEventListener("visibilitychange", () => {
  !y.project && document.visibilityState === "visible" ? Mn(!1) : Ki(), y.project && document.visibilityState === "visible" && Qr();
});
async function j1(e) {
  const { project: t, documentId: n, edit: o } = e, r = ie.find(t), s = r?.record.state.document;
  if (!r || !s || n !== s.id) return;
  const i = r === ie.active, c = i ? cn : r.record.historySnapshot;
  if (o && o.transaction === c?.entries.at(-1)?.transaction && o.version === Ie(s)) return;
  const l = await Pt.outcome(i ? "follow" : "follow tab", async () => {
    const d = await ri(t, et({ project: t, document: n }));
    if (ie.find(t) !== r || d.id !== n) return;
    if (!uv() || Pt.size) {
      Lt.get(t) === e && Lt.set(t, { ...e });
      return;
    }
    const f = Ie(s) === Ie(d) && JSON.stringify(s) === JSON.stringify(d);
    if (r === ie.active)
      f ? bg() : yo(d, !0), o?.actor.kind === "agent" && o.version === Ie(d) && ib([...o.created, ...o.changed], o.actor.detail ?? null, f ? s : d);
    else {
      if (f) return;
      const p = r.record;
      p.state.document = d, p.thumbnailRevision++;
      const h = new Set(Ue(ze(d)).map(({ layer: v }) => v.id));
      p.state.selection = p.state.selection.filter((v) => h.has(v)), p.historySnapshot = null, ie.markChanged(t), y.project || qo(), en();
    }
  }, { background: !0 });
  if (l.status === "refused") {
    const d = l.error;
    if (d instanceof Ze && d.code === "noSuchProject") {
      Ys = !0;
      return;
    }
    if (d instanceof Ze && d.code === "noSuchPage") {
      r === ie.active && Lr(t);
      return;
    }
    throw d;
  }
}
async function S1() {
  const e = rl, t = S.search.value.trim(), n = await Ja();
  if (!lo()) return;
  if (dn.refresh(n, !0), !S.projectMenu.parentElement.hasAttribute("data-open")) {
    const s = t ? await ni(t) : n;
    if (!lo() || t !== S.search.value.trim()) return;
    rd(s) !== lv && Td(s.projects, t, s.unreadable);
  }
  let o = n.projects, r = eo + 1;
  for (; o.length === r && ie.all.some((s) => !o.some((i) => i.id === s.id)); )
    if (r *= 2, o = (await Ja(r)).projects, !lo()) return;
  for (const { id: s, record: i } of ie.all) {
    const c = i.state.document, l = o.find((d) => d.id === s);
    c && l && l.documentId === c.id && l.version !== Ie(c) && !Lt.has(s) && Lt.set(s, { project: s, documentId: c.id });
  }
  e === rl && (Ys = !1);
}
async function k1() {
  al = !0;
  try {
    const e = y.project && Lt.get(y.project), t = [...Lt.values()];
    e && t.sort((n, o) => +(o === e) - +(n === e));
    for (const n of t) {
      if (!lo()) break;
      Lt.get(n.project) === n && (await j1(n), Lt.get(n.project) === n && lo() && Lt.delete(n.project));
    }
    Ys && lo() && await S1(), qr = 0;
  } catch {
    qr = Math.min(5e3, qr ? qr * 2 : 300);
  } finally {
    al = !1, Ki(qr);
  }
}
const C1 = G0({
  receive: y1,
  polling(e) {
    Gs = e, qo(), Qr();
  },
  poll() {
    document.visibilityState === "visible" && (Rd(), Mn(!1), y.project && ot.get(y.project) && Lr(y.project));
  }
});
S.shutdown.addEventListener("click", () => {
  window.confirm(u("projects.stopConfirm")) && Ce("stop", async () => {
    await qb(), C1(), window.clearTimeout(sl), S.shutdown.disabled = !0, document.body.classList.add("stopped"), ye(u("app.stopped"));
  });
});
Ce("start", async () => {
  const [e, t] = await Promise.all([Qk, Zk]), n = nd(t).projects.length === 0 ? requestAnimationFrame(() => dn.showLoading()) : null, o = await Jk;
  n !== null && cancelAnimationFrame(n), S.shutdown.hidden = !e.canShutdown, Sr = Wj(e.version), Z("setting-version").textContent = e.version, Z("setting-executable").textContent = e.executable ?? "—";
  const r = av();
  dv(), cg();
  const s = "error" in o ? null : o;
  s && Td(s.projects, "", s.unreadable);
  const i = await kS();
  await s1(s ? new Set(s.projects.map((c) => c.id)) : null, t, i?.view), i?.view.home && ie.active && await Gg(), ie.active || (en(), Hi(), "error" in o ? dn.showError(o.error) : dn.show(o)), await Promise.all([r, dC]), i ? i.view.tabs.some((c) => ie.find(c.id)?.record.state.document?.id !== c.document) ? ye(u("updates.partial"), "error") : (Om(), ye(
    u(i.rolledBack ? "updates.restored" : "updates.completed", { version: e.version }),
    i.rolledBack ? "error" : "info"
  )) : ye(u("status.ready", { version: e.version }));
});
