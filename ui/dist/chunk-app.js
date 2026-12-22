import { m as xf, n as Sc, c as Wn, u as rt, a as Qa, b as wf, d as pv, O as ka, g as Oo, F as hv, e as mv, f as jf, A as Sf, P as Ot, i as gv, h as ei, j as ll, C as kf, k as Cf, l as Nf, R as Ef, o as Pf, s as Tf, p as vv, q as bv, r as yv, t as xv, v as wv, w as jv, x as Sv, y as kv, z as Cv, B as Nv, D as Dd, E as Ev, G as Ji, H as Pv, I as Tv, J as Rv, K as Ld, L as zd, M as Iv, N as Ca, Q as Ze, S as Mv, T as Ie, U as Na, V as Av, W as Mo, X as Rf, Y as Dv, Z as Ea, _ as ti, $ as kc, a0 as Lv, a1 as If, a2 as zv, a3 as Od, a4 as Ov, a5 as $v, a6 as Fv, a7 as Mf, a8 as aa, a9 as Af, aa as _v, ab as ni, ac as Bv, ad as Vv, ae as Hv, af as Df, ag as $d, ah as Fd, ai as Lf, aj as Ue, ak as ze, al as ts, am as Pa, an as qv, ao as Uv, ap as _d, aq as Wv, ar as dl, as as Kv, at as zf, au as Yr, av as Cc, aw as oi, ax as Ta, ay as Cn, az as Gv, aA as qr, aB as Tr, aC as Of, aD as Yv, aE as Xv, aF as Jv, aG as Zv, aH as Qv, aI as $f, aJ as ns, aK as Ff, aL as ri, aM as Bd, aN as eb, aO as tb, aP as nb, aQ as ob, aR as rb, aS as sb, aT as mo, aU as ab, aV as _f, aW as ib, aX as Bf, aY as si, aZ as cb, a_ as lb, a$ as db, b0 as Vf, b1 as ub, b2 as ul, b3 as fb, b4 as $o, b5 as fl, b6 as pb, b7 as Hf, b8 as pl, b9 as hb, ba as mb, bb as gb, bc as vb, bd as bb, be as hl, bf as qf, bg as yb, bh as xb, bi as wb, bj as jb, bk as Sb, bl as Uf, bm as kb, bn as Cb, bo as Wf, bp as Nb, bq as ml, br as Kf, bs as gl, bt as ws, bu as Eb, bv as Pb, bw as vl, bx as ai, by as Tb, bz as Gf, bA as Rb, bB as Ib, bC as Mb, bD as Vd, bE as Ab, bF as Db, bG as Lb, bH as zb, bI as Ob, bJ as $b, bK as Fb, bL as _b, bM as Bb, bN as Yf, bO as Vb, bP as Hb, bQ as qb, bR as Nc, bS as Ub, bT as Wb, bU as Kb, bV as Gb, bW as Yb, bX as Hd, bY as Xb, bZ as Jb, b_ as Zb } from "./chunk-main.js";
import { K as Ra, r as m, M as Qb, z as ii, p as fr, t as An, N as ey, O as ty, f as ve, u as ce, C as Xf, F as Fo, Q as bl, j as a, B as se, a as Oe, c as He, x as Je, b as Jt, S as zt, E as ny, i as Vn, V as ci, D as Ia, P as Ut, v as Jf, W as Zf, X as oy, Y as ry, Z as sy, _ as yl, $ as xl, U as bn, a0 as go, d as vt, w as Tt, g as pt, k as Ye, I as Gt, a1 as Ma, l as ay, H as li, a2 as Rr, h as Qf, a3 as iy, e as di, A as vn, R as er, a4 as qd, a5 as ia, L as ep, m as We, n as Me, T as X, o as oe, G as je, a6 as cy, J as wl } from "./chunk-mantine-root.js";
import { u as ly, I as Bt, T as Ud, S as he } from "./chunk-Title.js";
import { t as u, formatCount as Ke, formatNumber as xe, getLocale as Ir, setLocale as dy } from "./i18n.js";
function Aa(e, t) {
  return (n) => {
    if (typeof n != "string" || n.trim().length === 0) throw new Error(t);
    return `${e}-${n}`;
  };
}
function uy(e, t) {
  return e in t ? Ra(t[e]) : Ra(e);
}
function fy(e, t) {
  const n = e.map((o) => ({
    value: o,
    px: uy(o, t)
  }));
  return n.sort((o, r) => o.px - r.px), n;
}
function rr(e) {
  return typeof e == "object" && e !== null ? "base" in e ? e.base : void 0 : e;
}
function so(e, t, n) {
  return t === void 0 && n === void 0 ? e : t !== void 0 && n === void 0 ? Math.max(e, t) : Math.min(t === void 0 && n !== void 0 ? e : Math.max(e, t), n);
}
function py(e, t) {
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
function ui(e, t) {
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
      const x = () => {
        c.current !== 0 && (g(), i(...h));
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
    i,
    n,
    r,
    s
  ]);
  return m.useEffect(() => () => {
    o ? f.flush() : f.cancel();
  }, [f, o]), f;
}
function hy(e, t) {
  return Qb("(prefers-color-scheme: dark)", e === "dark", t) ? "dark" : "light";
}
const my = (e) => (e + 1) % 1e6;
function gy() {
  const [, e] = m.useReducer(my, 0);
  return e;
}
function vy(e, t, n) {
  const o = m.useEffectEvent(t);
  m.useEffect(() => (window.addEventListener(e, o, n), () => window.removeEventListener(e, o, n)), [e]);
}
function tp(e) {
  return {
    x: so(e.x, 0, 1),
    y: so(e.y, 0, 1)
  };
}
function np(e, t, n = "ltr") {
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
        document.addEventListener("mousemove", x), document.addEventListener("mouseup", g), document.addEventListener("touchmove", N, { passive: !1 }), document.addEventListener("touchend", g);
      }, h = () => {
        document.removeEventListener("mousemove", x), document.removeEventListener("mouseup", g), document.removeEventListener("touchmove", N), document.removeEventListener("touchend", g);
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
        j.cancelable && j.preventDefault(), v(), N(j);
      }, N = (j) => {
        j.cancelable && j.preventDefault(), f({
          x: j.changedTouches[0].clientX,
          y: j.changedTouches[0].clientY
        });
      };
      return d?.addEventListener("mousedown", b), d?.addEventListener("touchstart", w, { passive: !1 }), i.current = () => {
        h(), cancelAnimationFrame(s.current);
      }, () => {
        d && (d.removeEventListener("mousedown", b), d.removeEventListener("touchstart", w));
      };
    }, [n, e]),
    active: c
  };
}
function by(e, t) {
  if (!e || !t) return !1;
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n += 1) if (!py(e[n], t[n])) return !1;
  return !0;
}
function yy(e) {
  const t = m.useRef([]), n = m.useRef(0);
  return by(t.current, e) || (t.current = e, n.current += 1), [n.current];
}
function Wd(e, t) {
  m.useEffect(e, yy(t));
}
function xy(e, t, n = { autoInvoke: !1 }) {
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
function jy() {
  const [e, t] = m.useState(!1);
  return ii(() => {
    t(typeof window < "u" && !Sy() && "EyeDropper" in window);
  }, []), {
    supported: e,
    open: m.useCallback((n = {}) => e ? new window.EyeDropper().open(n) : Promise.resolve(void 0), [e])
  };
}
function Sy() {
  return navigator.userAgent.includes("OPR");
}
function ky(e, t, n) {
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
function Cy() {
  const [e, t] = m.useState(!1);
  return m.useEffect(() => t(!0), []), e;
}
function Ny(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function Zi(e) {
  return e.current ? e.current.scrollHeight : "auto";
}
function Da(e) {
  return typeof e == "number" && e > 0;
}
function Ey({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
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
  }, x = (j) => {
    const k = e ?? Ny(j);
    return { transition: `height ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, w = m.useRef(0);
  fr(() => {
    w.current += 1;
    const j = w.current, k = () => w.current === j;
    e !== 0 && c(), r ? window.requestAnimationFrame(() => {
      !k() || !d.current || (An.flushSync(() => v("entering")), b({
        willChange: "height",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !d.current) return;
        const T = Zi(d);
        if (!Da(T)) {
          g({}), v("entered"), l();
          return;
        }
        b({
          ...x(T),
          height: T
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!k() || !d.current) return;
      An.flushSync(() => v("exiting"));
      const T = Zi(d);
      if (!Da(T)) {
        g(i), v("exited"), l();
        return;
      }
      b({
        ...x(T),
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
        const k = Zi(d);
        k === f.height ? g({}) : b({ height: k }), v("entered"), l();
      } else f.height === 0 && (g(i), v("exited"), l());
  };
  return {
    state: h,
    getCollapseProps: (j) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: xf(d, j?.ref),
      onTransitionEnd: N,
      style: {
        boxSizing: "border-box",
        ...j?.style,
        ...f
      }
    })
  };
}
function Py(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function Qi(e) {
  return e.current ? e.current.scrollWidth : "auto";
}
function Ty({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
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
  }, x = (j) => {
    const k = e ?? Py(j);
    return { transition: `width ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, w = m.useRef(0);
  fr(() => {
    w.current += 1;
    const j = w.current, k = () => w.current === j;
    e !== 0 && c(), r ? window.requestAnimationFrame(() => {
      !k() || !d.current || (An.flushSync(() => v("entering")), b({
        willChange: "width",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !d.current) return;
        const T = Qi(d);
        if (!Da(T)) {
          g({}), v("entered"), l();
          return;
        }
        b({
          ...x(T),
          width: T
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!k() || !d.current) return;
      An.flushSync(() => v("exiting"));
      const T = Qi(d);
      if (!Da(T)) {
        g(i), v("exited"), l();
        return;
      }
      b({
        ...x(T),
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
        const k = Qi(d);
        k === f.width ? g({}) : b({ width: k }), v("entered"), l();
      } else f.width === 0 && (g(i), v("exited"), l());
  };
  return {
    state: h,
    getCollapseProps: (j) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: xf(d, j?.ref),
      onTransitionEnd: N,
      style: {
        boxSizing: "border-box",
        ...j?.style,
        ...f
      }
    })
  };
}
function op() {
  return typeof process < "u" && process.env, "development";
}
function rp(e) {
  const t = /* @__PURE__ */ new Map();
  return (...n) => {
    const o = JSON.stringify(n);
    if (t.has(o)) return t.get(o);
    const r = e(...n);
    return t.set(o, r), r;
  };
}
function Ry(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
function ca(e, t = document) {
  const n = t.querySelector(e);
  if (n) return n;
  const o = t.querySelectorAll("*");
  for (let r = 0; r < o.length; r += 1) {
    const s = o[r];
    if (s.shadowRoot) {
      const i = ca(e, s.shadowRoot);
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
function js(e, t) {
  return typeof e == "boolean" ? e : t.autoContrast;
}
function Kd(e) {
  const t = document.createElement("style");
  return t.setAttribute("data-mantine-styles", "inline"), t.innerHTML = "*, *::before, *::after {transition: none !important;}", t.setAttribute("data-mantine-disable-transition", "true"), e && t.setAttribute("nonce", e), document.head.appendChild(t), () => document.querySelectorAll("[data-mantine-disable-transition]").forEach((o) => o.remove());
}
function Iy({ keepTransitions: e } = {}) {
  const t = m.useRef(Sc), n = m.useRef(-1), o = m.use(ey), r = ty(), s = m.useRef(r?.());
  if (!o) throw new Error("[@mantine/core] MantineProvider was not found in tree");
  const i = (p) => {
    o.setColorScheme(p), t.current = e ? () => {
    } : Kd(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, c = () => {
    o.clearColorScheme(), t.current = e ? () => {
    } : Kd(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, l = hy("light", { getInitialValueInEffect: !1 }), d = o.colorScheme === "auto" ? l : o.colorScheme, f = m.useCallback(() => i(d === "light" ? "dark" : "light"), [i, d]);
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
const My = {
  transitionDuration: 200,
  transitionTimingFunction: "ease",
  animateOpacity: !0,
  orientation: "vertical",
  keepMounted: !0,
  keepMountedMode: "activity"
}, sp = ve((e) => {
  const { children: t, expanded: n, transitionDuration: o, transitionTimingFunction: r, style: s, onTransitionEnd: i, onTransitionStart: c, animateOpacity: l, keepMounted: d, keepMountedMode: f, ref: p, orientation: h, ...v } = ce("Collapse", My, e), g = Xf(), b = Fo(), x = bl(), w = b.respectReducedMotion && x ? 0 : o, N = (h === "horizontal" ? Ty : Ey)({
    expanded: n,
    transitionDuration: w,
    transitionTimingFunction: r,
    onTransitionEnd: i,
    onTransitionStart: c,
    keepMounted: !1
  });
  if (w === 0)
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
        transition: l ? `opacity ${w}ms ${r}` : "none",
        ...La(s, b),
        ...d && f === "display-none" && j ? { display: "none" } : {}
      },
      ref: p
    }),
    children: k
  });
});
sp.displayName = "@mantine/core/Collapse";
const [Ay, Zt] = Wn("ScrollArea.Root component was not found in tree");
function uo(e, t) {
  const n = m.useEffectEvent(t);
  ii(() => {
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
function Dy(e) {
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
function Ly(e) {
  const t = Zt(), n = !!(t.scrollbarX && t.scrollbarY);
  return t.type !== "scroll" && n ? /* @__PURE__ */ a.jsx(Dy, { ...e }) : null;
}
const zy = {
  scrollHideDelay: 1e3,
  type: "hover"
};
function ap(e) {
  const { type: t, scrollHideDelay: n, scrollbars: o, getStyles: r, ref: s, ...i } = ce("ScrollAreaRoot", zy, e), [c, l] = m.useState(null), [d, f] = m.useState(null), [p, h] = m.useState(null), [v, g] = m.useState(null), [b, x] = m.useState(null), [w, N] = m.useState(0), [j, k] = m.useState(0), [T, A] = m.useState(!1), [L, C] = m.useState(!1), M = rt(s, l);
  return /* @__PURE__ */ a.jsx(Ay, {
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
      onScrollbarYChange: x,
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
        "--sa-corner-width": o !== "xy" ? "0px" : `${w}px`,
        "--sa-corner-height": o !== "xy" ? "0px" : `${j}px`
      }
    })
  });
}
ap.displayName = "@mantine/core/ScrollAreaRoot";
function ip(e, t) {
  const n = e / t;
  return Number.isNaN(n) ? 0 : n;
}
function fi(e) {
  const t = ip(e.viewport, e.content), n = e.scrollbar.paddingStart + e.scrollbar.paddingEnd, o = (e.scrollbar.size - n) * t;
  return Math.max(o, 18);
}
function cp(e, t) {
  return (n) => {
    if (e[0] === e[1] || t[0] === t[1]) return t[0];
    const o = (t[1] - t[0]) / (e[1] - e[0]);
    return t[0] + o * (n - e[0]);
  };
}
function Oy(e, [t, n]) {
  return Math.min(n, Math.max(t, e));
}
function Gd(e, t, n = "ltr") {
  const o = fi(t), r = t.scrollbar.paddingStart + t.scrollbar.paddingEnd, s = t.scrollbar.size - r, i = t.content - t.viewport, c = s - o, l = Oy(e, n === "ltr" ? [0, i] : [i * -1, 0]);
  return cp([0, i], [0, c])(l);
}
function $y(e, t, n, o = "ltr") {
  const r = fi(n), s = r / 2, i = t || s, c = r - i, l = n.scrollbar.paddingStart + i, d = n.scrollbar.size - n.scrollbar.paddingEnd - c, f = n.content - n.viewport, p = o === "ltr" ? [0, f] : [f * -1, 0];
  return cp([l, d], p)(e);
}
function lp(e, t) {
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
const [Fy, dp] = Wn("ScrollAreaScrollbar was not found in tree");
function up(e) {
  const { sizes: t, hasThumb: n, onThumbChange: o, onThumbPointerUp: r, onThumbPointerDown: s, onThumbPositionChange: i, onDragScroll: c, onWheelScroll: l, onResize: d, ref: f, ...p } = e, h = Zt(), [v, g] = m.useState(null), b = rt(f, g), x = m.useRef(null), w = m.useRef(""), { viewport: N } = h, j = t.content - t.viewport, k = m.useEffectEvent(l), T = nr(i), A = ui(d, 10), L = (C) => {
    if (x.current) {
      const M = C.clientX - x.current.left, P = C.clientY - x.current.top;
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
  ]), m.useEffect(T, [t, T]), uo(v, A), uo(h.content, A), /* @__PURE__ */ a.jsx(Fy, {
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
        C.preventDefault(), C.button === 0 && (C.target.setPointerCapture(C.pointerId), x.current = v.getBoundingClientRect(), w.current = document.body.style.webkitUserSelect, document.body.style.webkitUserSelect = "none", L(C));
      }),
      onPointerMove: No(e.onPointerMove, L),
      onPointerUp: No(e.onPointerUp, (C) => {
        const M = C.target;
        M.hasPointerCapture(C.pointerId) && (C.preventDefault(), M.releasePointerCapture(C.pointerId));
      }),
      onLostPointerCapture: () => {
        document.body.style.webkitUserSelect = w.current, x.current = null;
      }
    })
  });
}
const fp = (e) => {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, i = Zt(), [c, l] = m.useState(), d = m.useRef(null), f = rt(r, d, i.onScrollbarXChange);
  return m.useEffect(() => {
    d.current && l(getComputedStyle(d.current));
  }, [d]), /* @__PURE__ */ a.jsx(up, {
    "data-orientation": "horizontal",
    ...s,
    ref: f,
    sizes: t,
    style: {
      ...o,
      "--sa-thumb-width": `${fi(t)}px`
    },
    onThumbPointerDown: (p) => e.onThumbPointerDown(p.x),
    onDragScroll: (p) => e.onDragScroll(p.x),
    onWheelScroll: (p, h) => {
      if (i.viewport) {
        const v = i.viewport.scrollLeft + p.deltaX;
        e.onWheelScroll(v), lp(v, h) && p.preventDefault();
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
fp.displayName = "@mantine/core/ScrollAreaScrollbarX";
function pp(e) {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, i = Zt(), [c, l] = m.useState(), d = m.useRef(null), f = rt(r, d, i.onScrollbarYChange);
  return m.useEffect(() => {
    d.current && l(window.getComputedStyle(d.current));
  }, []), /* @__PURE__ */ a.jsx(up, {
    ...s,
    "data-orientation": "vertical",
    ref: f,
    sizes: t,
    style: {
      "--sa-thumb-height": `${fi(t)}px`,
      ...o
    },
    onThumbPointerDown: (p) => e.onThumbPointerDown(p.y),
    onDragScroll: (p) => e.onDragScroll(p.y),
    onWheelScroll: (p, h) => {
      if (i.viewport) {
        const v = i.viewport.scrollTop + p.deltaY;
        e.onWheelScroll(v), lp(v, h) && p.preventDefault();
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
pp.displayName = "@mantine/core/ScrollAreaScrollbarY";
function pi(e) {
  const { orientation: t = "vertical", ...n } = e, { dir: o } = Qa(), r = Zt(), s = m.useRef(null), i = m.useRef(0), [c, l] = m.useState({
    content: 0,
    viewport: 0,
    scrollbar: {
      size: 0,
      paddingStart: 0,
      paddingEnd: 0
    }
  }), d = ip(c.viewport, c.content), f = {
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
  }, p = (h, v) => $y(h, i.current, c, v);
  return t === "horizontal" ? /* @__PURE__ */ a.jsx(fp, {
    ...f,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const h = r.viewport.scrollLeft, v = Gd(h, c, o);
        s.current.style.transform = `translate3d(${v}px, 0, 0)`;
      }
    },
    onWheelScroll: (h) => {
      r.viewport && (r.viewport.scrollLeft = h);
    },
    onDragScroll: (h) => {
      r.viewport && (r.viewport.scrollLeft = p(h, o));
    }
  }) : t === "vertical" ? /* @__PURE__ */ a.jsx(pp, {
    ...f,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const h = r.viewport.scrollTop, v = Gd(h, c);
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
pi.displayName = "@mantine/core/ScrollAreaScrollbarVisible";
function jl(e) {
  const t = Zt(), { forceMount: n, ...o } = e, [r, s] = m.useState(!1), i = e.orientation === "horizontal", c = ui(() => {
    if (t.viewport) {
      const l = t.viewport.offsetWidth < t.viewport.scrollWidth, d = t.viewport.offsetHeight < t.viewport.scrollHeight;
      s(i ? l : d);
    }
  }, 10);
  return uo(t.viewport, c), uo(t.content, c), n || r ? /* @__PURE__ */ a.jsx(pi, {
    "data-state": r ? "visible" : "hidden",
    ...o
  }) : null;
}
jl.displayName = "@mantine/core/ScrollAreaScrollbarAuto";
function hp(e) {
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
  }, [o.scrollArea, o.scrollHideDelay]), t || r ? /* @__PURE__ */ a.jsx(jl, {
    "data-state": r ? "visible" : "hidden",
    ...n
  }) : null;
}
hp.displayName = "@mantine/core/ScrollAreaScrollbarHover";
function _y(e) {
  const { forceMount: t, ...n } = e, o = Zt(), r = e.orientation === "horizontal", [s, i] = m.useState("hidden"), c = ui(() => i("idle"), 100);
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
  ]), t || s !== "hidden" ? /* @__PURE__ */ a.jsx(pi, {
    "data-state": s === "hidden" ? "hidden" : "visible",
    ...n,
    onPointerEnter: No(e.onPointerEnter, () => i("interacting")),
    onPointerLeave: No(e.onPointerLeave, () => i("idle"))
  }) : null;
}
function Ec(e) {
  const { forceMount: t, ...n } = e, o = Zt(), { onScrollbarXEnabledChange: r, onScrollbarYEnabledChange: s } = o, i = e.orientation === "horizontal";
  return m.useEffect(() => (i ? r(!0) : s(!0), () => {
    i ? r(!1) : s(!1);
  }), [
    i,
    r,
    s
  ]), o.type === "hover" ? /* @__PURE__ */ a.jsx(hp, {
    ...n,
    forceMount: t
  }) : o.type === "scroll" ? /* @__PURE__ */ a.jsx(_y, {
    ...n,
    forceMount: t
  }) : o.type === "auto" ? /* @__PURE__ */ a.jsx(jl, {
    ...n,
    forceMount: t
  }) : o.type === "always" ? /* @__PURE__ */ a.jsx(pi, { ...n }) : null;
}
Ec.displayName = "@mantine/core/ScrollAreaScrollbar";
function By(e, t = () => {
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
function mp(e) {
  const { style: t, ref: n, ...o } = e, r = Zt(), s = dp(), { onThumbPositionChange: i } = s, c = rt(n, s.onThumbChange), l = m.useRef(void 0), d = ui(() => {
    l.current && (l.current(), l.current = void 0);
  }, 100);
  return m.useEffect(() => {
    const { viewport: f } = r;
    if (f) {
      const p = () => {
        if (d(), !l.current) {
          const h = By(f, i);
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
mp.displayName = "@mantine/core/ScrollAreaThumb";
function Pc(e) {
  const { forceMount: t, ...n } = e, o = dp();
  return t || o.hasThumb ? /* @__PURE__ */ a.jsx(mp, { ...n }) : null;
}
Pc.displayName = "@mantine/core/ScrollAreaThumb";
function gp({ children: e, style: t, ref: n, onWheel: o, ...r }) {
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
gp.displayName = "@mantine/core/ScrollAreaViewport";
var Sl = {
  root: "m_d57069b5",
  content: "m_b1336c6",
  viewport: "m_c0783ff9",
  viewportInner: "m_f8f631dd",
  scrollbar: "m_c44ba933",
  thumb: "m_d8b5e363",
  corner: "m_21657268"
};
const vp = {
  scrollHideDelay: 1e3,
  type: "hover",
  scrollbars: "xy"
}, bp = He((e, { scrollbarSize: t, overscrollBehavior: n, scrollbars: o }) => {
  let r = n;
  return n && o && (o === "x" ? r = `${n} auto` : o === "y" && (r = `auto ${n}`)), { root: {
    "--scrollarea-scrollbar-size": Je(t),
    "--scrollarea-over-scroll-behavior": r
  } };
}), wn = ve((e) => {
  const t = ce("ScrollArea", vp, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, scrollbarSize: c, vars: l, type: d, scrollHideDelay: f, viewportProps: p, viewportRef: h, onScrollPositionChange: v, children: g, offsetScrollbars: b, scrollbars: x, onBottomReached: w, onTopReached: N, onLeftReached: j, onRightReached: k, overscrollBehavior: T, startScrollPosition: A, verticalScrollbarPosition: L, attributes: C, ...M } = t, [P, O] = m.useState(!1), [D, F] = m.useState(!1), [_, V] = m.useState(!1), R = m.useRef(!0), E = m.useRef(!1), I = m.useRef(!0), $ = m.useRef(!1), B = Oe({
    name: "ScrollArea",
    props: t,
    classes: Sl,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: C,
    vars: l,
    varsResolver: bp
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
  }), ii(() => {
    A && G.current && G.current.scrollTo({
      left: A.x ?? 0,
      top: A.y ?? 0
    });
  }, []), /* @__PURE__ */ a.jsxs(ap, {
    getStyles: B,
    type: d === "never" ? "always" : d,
    scrollHideDelay: f,
    scrollbars: x,
    ...B("root"),
    ...M,
    children: [
      /* @__PURE__ */ a.jsx(gp, {
        ...p,
        ...B("viewport", { style: p?.style }),
        ref: ae,
        "data-offset-scrollbars": b === !0 ? "xy" : b || void 0,
        "data-scrollbars": x || void 0,
        "data-vertical-scrollbar-position": L || void 0,
        "data-horizontal-hidden": b === "present" && !_ ? "true" : void 0,
        "data-vertical-hidden": b === "present" && !D ? "true" : void 0,
        onScroll: (re) => {
          p?.onScroll?.(re), v?.({
            x: re.currentTarget.scrollLeft,
            y: re.currentTarget.scrollTop
          });
          const { scrollTop: ue, scrollHeight: fe, clientHeight: Ne, scrollLeft: te, scrollWidth: W, clientWidth: le } = re.currentTarget, pe = ue - (fe - Ne) >= -0.8, me = ue === 0;
          pe && !E.current && w?.(), me && !R.current && N?.(), E.current = pe, R.current = me;
          const ee = te - (W - le) >= -0.8, U = te === 0;
          ee && !$.current && k?.(), U && !I.current && j?.(), $.current = ee, I.current = U;
        },
        children: g
      }),
      (x === "xy" || x === "x") && /* @__PURE__ */ a.jsx(Ec, {
        ...B("scrollbar"),
        orientation: "horizontal",
        "data-vertical-scrollbar-position": L || void 0,
        "data-hidden": d === "never" || b === "present" && !_ ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => O(!0),
        onMouseLeave: () => O(!1),
        children: /* @__PURE__ */ a.jsx(Pc, { ...B("thumb") })
      }),
      (x === "xy" || x === "y") && /* @__PURE__ */ a.jsx(Ec, {
        ...B("scrollbar"),
        orientation: "vertical",
        "data-vertical-scrollbar-position": L || void 0,
        "data-hidden": d === "never" || b === "present" && !D ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => O(!0),
        onMouseLeave: () => O(!1),
        children: /* @__PURE__ */ a.jsx(Pc, { ...B("thumb") })
      }),
      /* @__PURE__ */ a.jsx(Ly, {
        ...B("corner"),
        "data-vertical-scrollbar-position": L || void 0,
        "data-hovered": P || void 0,
        "data-hidden": d === "never" || void 0
      })
    ]
  });
});
wn.displayName = "@mantine/core/ScrollArea";
const kl = ve((e) => {
  const { children: t, classNames: n, styles: o, scrollbarSize: r, scrollHideDelay: s, type: i, dir: c, offsetScrollbars: l, overscrollBehavior: d, viewportRef: f, onScrollPositionChange: p, unstyled: h, variant: v, viewportProps: g, scrollbars: b, style: x, vars: w, onBottomReached: N, onTopReached: j, startScrollPosition: k, verticalScrollbarPosition: T, onOverflowChange: A, ...L } = ce("ScrollAreaAutosize", vp, e), C = m.useRef(null), [M, P] = m.useState(null), O = m.useCallback((R) => {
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
    }, x],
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
      children: /* @__PURE__ */ a.jsx(wn, {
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
        vars: w,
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
wn.classes = Sl;
wn.varsResolver = bp;
kl.displayName = "@mantine/core/ScrollAreaAutosize";
kl.classes = Sl;
wn.Autosize = kl;
const Vy = {
  duration: 100,
  transition: "fade"
};
function Yd(e, t) {
  return {
    ...Vy,
    ...t,
    ...e
  };
}
const [Hy, Kn] = Wn("ModalBase component was not found in tree");
function qy({ opened: e, transitionDuration: t }) {
  const [n, o] = m.useState(e), r = m.useRef(-1), s = bl() ? 0 : t;
  return m.useEffect(() => (e ? (o(!0), window.clearTimeout(r.current)) : s === 0 ? o(!1) : r.current = window.setTimeout(() => o(!1), s), () => window.clearTimeout(r.current)), [e, s]), n;
}
function Uy({ id: e, transitionProps: t, opened: n, trapFocus: o, closeOnEscape: r, onClose: s, returnFocus: i, handledEscapeEvents: c }) {
  const l = Jt(e), [d, f] = m.useState(!1), [p, h] = m.useState(!1), v = typeof t?.duration == "number" ? t?.duration : 200, g = qy({
    opened: n,
    transitionDuration: v
  });
  return vy("keydown", (b) => {
    b.key === "Escape" && r && !b.isComposing && n && !c?.has(b) && b.target?.getAttribute("data-mantine-stop-propagation") !== "true" && (c?.add(b), s());
  }, { capture: !0 }), pv({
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
function yp(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
function Wy(e, t, n) {
  if (n || arguments.length === 2) for (var o = 0, r = t.length, s; o < r; o++)
    (s || !(o in t)) && (s || (s = Array.prototype.slice.call(t, 0, o)), s[o] = t[o]);
  return e.concat(s || Array.prototype.slice.call(t));
}
var la = "right-scroll-bar-position", da = "width-before-scroll-bar", Ky = "with-scroll-bars-hidden", Gy = "--removed-body-scroll-bar-size";
function ec(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function Yy(e, t) {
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
var Xy = typeof window < "u" ? m.useLayoutEffect : m.useEffect, Xd = /* @__PURE__ */ new WeakMap();
function Jy(e, t) {
  var n = Yy(null, function(o) {
    return e.forEach(function(r) {
      return ec(r, o);
    });
  });
  return Xy(function() {
    var o = Xd.get(n);
    if (o) {
      var r = new Set(o), s = new Set(e), i = n.current;
      r.forEach(function(c) {
        s.has(c) || ec(c, null);
      }), s.forEach(function(c) {
        r.has(c) || ec(c, i);
      });
    }
    Xd.set(n, e);
  }, [e]), n;
}
function Zy(e) {
  return e;
}
function Qy(e, t) {
  t === void 0 && (t = Zy);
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
function ex(e) {
  e === void 0 && (e = {});
  var t = Qy(null);
  return t.options = mn({ async: !0, ssr: !1 }, e), t;
}
var xp = function(e) {
  var t = e.sideCar, n = yp(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var o = t.read();
  if (!o)
    throw new Error("Sidecar medium not found");
  return m.createElement(o, mn({}, n));
};
xp.isSideCarExport = !0;
function tx(e, t) {
  return e.useMedium(t), xp;
}
var wp = ex(), tc = function() {
}, hi = m.forwardRef(function(e, t) {
  var n = m.useRef(null), o = m.useState({
    onScrollCapture: tc,
    onWheelCapture: tc,
    onTouchMoveCapture: tc
  }), r = o[0], s = o[1], i = e.forwardProps, c = e.children, l = e.className, d = e.removeScrollBar, f = e.enabled, p = e.shards, h = e.sideCar, v = e.noRelative, g = e.noIsolation, b = e.inert, x = e.allowPinchZoom, w = e.as, N = w === void 0 ? "div" : w, j = e.gapMode, k = yp(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), T = h, A = Jy([n, t]), L = mn(mn({}, k), r);
  return m.createElement(
    m.Fragment,
    null,
    f && m.createElement(T, { sideCar: wp, removeScrollBar: d, shards: p, noRelative: v, noIsolation: g, inert: b, setCallbacks: s, allowPinchZoom: !!x, lockRef: n, gapMode: j }),
    i ? m.cloneElement(m.Children.only(c), mn(mn({}, L), { ref: A })) : m.createElement(N, mn({}, L, { className: l, ref: A }), c)
  );
});
hi.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
hi.classNames = {
  fullWidth: da,
  zeroRight: la
};
var nx = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function ox() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = nx();
  return t && e.setAttribute("nonce", t), e;
}
function rx(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function sx(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var ax = function() {
  var e = 0, t = null;
  return {
    add: function(n) {
      e == 0 && (t = ox()) && (rx(t, n), sx(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, ix = function() {
  var e = ax();
  return function(t, n) {
    m.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && n]);
  };
}, jp = function() {
  var e = ix(), t = function(n) {
    var o = n.styles, r = n.dynamic;
    return e(o, r), null;
  };
  return t;
}, cx = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, nc = function(e) {
  return parseInt(e || "", 10) || 0;
}, lx = function(e) {
  var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], o = t[e === "padding" ? "paddingTop" : "marginTop"], r = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [nc(n), nc(o), nc(r)];
}, dx = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return cx;
  var t = lx(e), n = document.documentElement.clientWidth, o = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, o - n + t[2] - t[0])
  };
}, ux = jp(), sr = "data-scroll-locked", fx = function(e, t, n, o) {
  var r = e.left, s = e.top, i = e.right, c = e.gap;
  return n === void 0 && (n = "margin"), `
  .`.concat(Ky, ` {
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
  
  .`).concat(la, ` {
    right: `).concat(c, "px ").concat(o, `;
  }
  
  .`).concat(da, ` {
    margin-right: `).concat(c, "px ").concat(o, `;
  }
  
  .`).concat(la, " .").concat(la, ` {
    right: 0 `).concat(o, `;
  }
  
  .`).concat(da, " .").concat(da, ` {
    margin-right: 0 `).concat(o, `;
  }
  
  body[`).concat(sr, `] {
    `).concat(Gy, ": ").concat(c, `px;
  }
`);
}, Jd = function() {
  var e = parseInt(document.body.getAttribute(sr) || "0", 10);
  return isFinite(e) ? e : 0;
}, px = function() {
  m.useEffect(function() {
    return document.body.setAttribute(sr, (Jd() + 1).toString()), function() {
      var e = Jd() - 1;
      e <= 0 ? document.body.removeAttribute(sr) : document.body.setAttribute(sr, e.toString());
    };
  }, []);
}, hx = function(e) {
  var t = e.noRelative, n = e.noImportant, o = e.gapMode, r = o === void 0 ? "margin" : o;
  px();
  var s = m.useMemo(function() {
    return dx(r);
  }, [r]);
  return m.createElement(ux, { styles: fx(s, !t, r, n ? "" : "!important") });
}, Tc = !1;
if (typeof window < "u")
  try {
    var Ys = Object.defineProperty({}, "passive", {
      get: function() {
        return Tc = !0, !0;
      }
    });
    window.addEventListener("test", Ys, Ys), window.removeEventListener("test", Ys, Ys);
  } catch {
    Tc = !1;
  }
var Go = Tc ? { passive: !1 } : !1, mx = function(e) {
  return e.tagName === "TEXTAREA";
}, Sp = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var n = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    n[t] !== "hidden" && // contains scroll inside self
    !(n.overflowY === n.overflowX && !mx(e) && n[t] === "visible")
  );
}, gx = function(e) {
  return Sp(e, "overflowY");
}, vx = function(e) {
  return Sp(e, "overflowX");
}, Zd = function(e, t) {
  var n = t.ownerDocument, o = t;
  do {
    typeof ShadowRoot < "u" && o instanceof ShadowRoot && (o = o.host);
    var r = kp(e, o);
    if (r) {
      var s = Cp(e, o), i = s[1], c = s[2];
      if (i > c)
        return !0;
    }
    o = o.parentNode;
  } while (o && o !== n.body);
  return !1;
}, bx = function(e) {
  var t = e.scrollTop, n = e.scrollHeight, o = e.clientHeight;
  return [
    t,
    n,
    o
  ];
}, yx = function(e) {
  var t = e.scrollLeft, n = e.scrollWidth, o = e.clientWidth;
  return [
    t,
    n,
    o
  ];
}, kp = function(e, t) {
  return e === "v" ? gx(t) : vx(t);
}, Cp = function(e, t) {
  return e === "v" ? bx(t) : yx(t);
}, xx = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, wx = function(e, t, n, o, r) {
  var s = xx(e, window.getComputedStyle(t).direction), i = s * o, c = n.target, l = t.contains(c), d = !1, f = i > 0, p = 0, h = 0;
  do {
    if (!c)
      break;
    var v = Cp(e, c), g = v[0], b = v[1], x = v[2], w = b - x - s * g;
    (g || w) && kp(e, c) && (p += w, h += g);
    var N = c.parentNode;
    c = N && N.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? N.host : N;
  } while (
    // portaled content
    !l && c !== document.body || // self content
    l && (t.contains(c) || t === c)
  );
  return (f && Math.abs(p) < 1 || !f && Math.abs(h) < 1) && (d = !0), d;
}, Xs = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, Qd = function(e) {
  return [e.deltaX, e.deltaY];
}, eu = function(e) {
  return e && "current" in e ? e.current : e;
}, jx = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, Sx = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, kx = 0, Yo = [];
function Cx(e) {
  var t = m.useRef([]), n = m.useRef([0, 0]), o = m.useRef(), r = m.useState(kx++)[0], s = m.useState(jp)[0], i = m.useRef(e);
  m.useEffect(function() {
    i.current = e;
  }, [e]), m.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(r));
      var b = Wy([e.lockRef.current], (e.shards || []).map(eu), !0).filter(Boolean);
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
      return !i.current.allowPinchZoom;
    var w = Xs(b), N = n.current, j = "deltaX" in b ? b.deltaX : N[0] - w[0], k = "deltaY" in b ? b.deltaY : N[1] - w[1], T, A = b.target, L = Math.abs(j) > Math.abs(k) ? "h" : "v";
    if ("touches" in b && L === "h" && A.type === "range")
      return !1;
    var C = window.getSelection(), M = C && C.anchorNode, P = M ? M === A || M.contains(A) : !1;
    if (P)
      return !1;
    var O = Zd(L, A);
    if (!O)
      return !0;
    if (O ? T = L : (T = L === "v" ? "h" : "v", O = Zd(L, A)), !O)
      return !1;
    if (!o.current && "changedTouches" in b && (j || k) && (o.current = T), !T)
      return !0;
    var D = o.current || T;
    return wx(D, x, b, D === "h" ? j : k);
  }, []), l = m.useCallback(function(b) {
    var x = b;
    if (!(!Yo.length || Yo[Yo.length - 1] !== s)) {
      var w = "deltaY" in x ? Qd(x) : Xs(x), N = t.current.filter(function(T) {
        return T.name === x.type && (T.target === x.target || x.target === T.shadowParent) && jx(T.delta, w);
      })[0];
      if (N && N.should) {
        x.cancelable && x.preventDefault();
        return;
      }
      if (!N) {
        var j = (i.current.shards || []).map(eu).filter(Boolean).filter(function(T) {
          return T.contains(x.target);
        }), k = j.length > 0 ? c(x, j[0]) : !i.current.noIsolation;
        k && x.cancelable && x.preventDefault();
      }
    }
  }, []), d = m.useCallback(function(b, x, w, N) {
    var j = { name: b, delta: x, target: w, should: N, shadowParent: Nx(w) };
    t.current.push(j), setTimeout(function() {
      t.current = t.current.filter(function(k) {
        return k !== j;
      });
    }, 1);
  }, []), f = m.useCallback(function(b) {
    n.current = Xs(b), o.current = void 0;
  }, []), p = m.useCallback(function(b) {
    d(b.type, Qd(b), b.target, c(b, e.lockRef.current));
  }, []), h = m.useCallback(function(b) {
    d(b.type, Xs(b), b.target, c(b, e.lockRef.current));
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
    g ? m.createElement(s, { styles: Sx(r) }) : null,
    v ? m.createElement(hx, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function Nx(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const Ex = tx(wp, Cx);
var Np = m.forwardRef(function(e, t) {
  return m.createElement(hi, mn({}, e, { ref: t, sideCar: Ex }));
});
Np.classNames = hi.classNames;
function Ep({ keepMounted: e, keepMountedMode: t = "activity", opened: n, onClose: o, id: r, transitionProps: s, onExitTransitionEnd: i, onEnterTransitionEnd: c, trapFocus: l, closeOnEscape: d, returnFocus: f, closeOnClickOutside: p, withinPortal: h, portalProps: v, lockScroll: g, children: b, zIndex: x, shadow: w, padding: N, __vars: j, unstyled: k, removeScrollProps: T, __handledEscapeEvents: A, ...L }) {
  const { _id: C, titleMounted: M, bodyMounted: P, shouldLockScroll: O, setTitleMounted: D, setBodyMounted: F } = Uy({
    id: r,
    transitionProps: s,
    opened: n,
    trapFocus: l,
    closeOnEscape: d,
    onClose: o,
    returnFocus: f,
    handledEscapeEvents: A
  }), { key: _, ...V } = T || {};
  return /* @__PURE__ */ a.jsx(ka, {
    ...v,
    withinPortal: h,
    children: /* @__PURE__ */ a.jsx(Hy, {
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
        zIndex: x,
        unstyled: k
      },
      children: /* @__PURE__ */ a.jsx(Np, {
        enabled: O && g,
        ...V,
        children: /* @__PURE__ */ a.jsx(se, {
          ...L,
          id: C,
          __vars: {
            ...j,
            "--mb-z-index": (x || Oo("modal")).toString(),
            "--mb-shadow": ny(w),
            "--mb-padding": zt(N)
          },
          children: b
        })
      }, _)
    })
  });
}
Ep.displayName = "@mantine/core/ModalBase";
function Px() {
  const e = Kn();
  return m.useEffect(() => (e.setBodyMounted(!0), () => e.setBodyMounted(!1)), []), e.getBodyId();
}
var pr = {
  title: "m_615af6c9",
  header: "m_b5489c3c",
  inner: "m_60c222c7",
  content: "m_fd1ab0aa",
  close: "m_606cb269",
  body: "m_5df29311"
};
function Pp({ className: e, ...t }) {
  const n = Px(), o = Kn();
  return /* @__PURE__ */ a.jsx(se, {
    id: n,
    className: Vn({ [pr.body]: !o.unstyled }, e),
    ...t
  });
}
Pp.displayName = "@mantine/core/ModalBaseBody";
function Tp({ className: e, onClick: t, ...n }) {
  const o = Kn();
  return /* @__PURE__ */ a.jsx(ci, {
    ...n,
    onClick: (r) => {
      o.onClose(), t?.(r);
    },
    className: Vn({ [pr.close]: !o.unstyled }, e),
    unstyled: o.unstyled
  });
}
Tp.displayName = "@mantine/core/ModalBaseCloseButton";
function Rp({ transitionProps: e, className: t, innerProps: n, onKeyDown: o, style: r, ref: s, ...i }) {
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
      className: Vn({ [pr.inner]: !c.unstyled }, n.className),
      children: /* @__PURE__ */ a.jsx(hv, {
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
          className: Vn({ [pr.content]: !c.unstyled }, t),
          unstyled: c.unstyled,
          children: i.children
        })
      })
    })
  });
}
Rp.displayName = "@mantine/core/ModalBaseContent";
function Ip({ className: e, ...t }) {
  const n = Kn();
  return /* @__PURE__ */ a.jsx(se, {
    component: "header",
    className: Vn({ [pr.header]: !n.unstyled }, e),
    ...t
  });
}
Ip.displayName = "@mantine/core/ModalBaseHeader";
const Tx = {
  duration: 200,
  timingFunction: "ease",
  transition: "fade"
};
function Rx(e) {
  const t = Kn();
  return {
    ...Tx,
    ...t.transitionProps,
    ...e
  };
}
function Mp({ onClick: e, transitionProps: t, style: n, visible: o, ...r }) {
  const s = Kn(), i = Rx(t);
  return /* @__PURE__ */ a.jsx(Ia, {
    mounted: o !== void 0 ? o : s.opened,
    ...i,
    transition: "fade",
    children: (c) => /* @__PURE__ */ a.jsx(mv, {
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
Mp.displayName = "@mantine/core/ModalBaseOverlay";
function Ix() {
  const e = Kn();
  return m.useEffect(() => (e.setTitleMounted(!0), () => e.setTitleMounted(!1)), []), e.getTitleId();
}
function Ap({ className: e, ...t }) {
  const n = Ix(), o = Kn();
  return /* @__PURE__ */ a.jsx(se, {
    component: "h2",
    className: Vn({ [pr.title]: !o.unstyled }, e),
    id: n,
    ...t
  });
}
Ap.displayName = "@mantine/core/ModalBaseTitle";
function Mx({ children: e }) {
  return /* @__PURE__ */ a.jsx(a.Fragment, { children: e });
}
const Ax = {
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
var Dp = { root: "m_8bffd616" };
const Eo = Jf((e) => {
  const t = ce("Flex", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, gap: l, rowGap: d, columnGap: f, align: p, justify: h, wrap: v, direction: g, attributes: b, ...x } = t, w = Oe({
    name: "Flex",
    classes: Dp,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: b,
    vars: c
  }), N = Fo(), j = Zf(), k = oy({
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
    data: Ax
  }), T = ry(), A = T && k.hasResponsiveStyles ? sy(k.styles, k.media) : j;
  return /* @__PURE__ */ a.jsxs(a.Fragment, { children: [k.hasResponsiveStyles && /* @__PURE__ */ a.jsx(yl, {
    selector: `.${A}`,
    styles: k.styles,
    media: k.media,
    deduplicate: T
  }), /* @__PURE__ */ a.jsx(se, {
    ...w("root", {
      className: A,
      style: xl(k.inlineStyles)
    }),
    ...x
  })] });
});
Eo.classes = Dp;
Eo.displayName = "@mantine/core/Flex";
function Dx(e, t) {
  if (!t || !e) return !1;
  let n = t.parentNode;
  for (; n != null; ) {
    if (n === e) return !0;
    n = n.parentNode;
  }
  return !1;
}
function Lx({ target: e, parent: t, ref: n, displayAfterTransitionEnd: o, onTransitionStart: r, onTransitionEnd: s }) {
  const i = m.useRef(-1), c = m.useRef(e), [l, d] = m.useState(!1), [f, p] = m.useState(typeof o == "boolean" ? o : !1), h = () => {
    if (!e || !t || !n.current) return;
    const x = e.getBoundingClientRect(), w = t.getBoundingClientRect(), N = t.offsetWidth === 0 ? 1 : w.width / t.offsetWidth, j = t.offsetHeight === 0 ? 1 : w.height / t.offsetHeight, k = window.getComputedStyle(e), T = window.getComputedStyle(t), A = to(k.borderTopWidth) + to(T.borderTopWidth), L = to(k.borderLeftWidth) + to(T.borderLeftWidth), C = {
      top: (x.top - w.top) / j - A,
      left: (x.left - w.left) / N - L,
      width: x.width / N,
      height: x.height / j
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
      const x = (w) => {
        Dx(w.target, t) && (v(), p(!1));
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
  }, [s]), xy(() => {
    op() !== "test" && d(!0);
  }, 20, { autoInvoke: !0 }), ky((x) => {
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
var Lp = { root: "m_96b553a6" };
const zp = He((e, { transitionDuration: t }, { shouldReduceMotion: n }) => ({ root: { "--transition-duration": e.respectReducedMotion && n ? "0ms" : typeof t == "number" ? `${t}ms` : t || "150ms" } })), mi = ve((e) => {
  const t = ce("FloatingIndicator", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, target: l, parent: d, transitionDuration: f, mod: p, displayAfterTransitionEnd: h, onTransitionStart: v, onTransitionEnd: g, attributes: b, ref: x, ...w } = t, N = bl(), j = Oe({
    name: "FloatingIndicator",
    classes: Lp,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: b,
    vars: c,
    varsResolver: zp,
    stylesCtx: { shouldReduceMotion: N }
  }), k = m.useRef(null), { initialized: T, hidden: A } = Lx({
    target: l,
    parent: d,
    ref: k,
    displayAfterTransitionEnd: h,
    onTransitionStart: v,
    onTransitionEnd: g
  }), L = rt(x, k);
  return !l || !d ? null : /* @__PURE__ */ a.jsx(se, {
    ref: L,
    mod: [{
      initialized: T,
      hidden: A
    }, p],
    ...j("root"),
    ...w
  });
});
mi.displayName = "@mantine/core/FloatingIndicator";
mi.classes = Lp;
mi.varsResolver = zp;
const [zx, Cl] = Wn("Accordion component was not found in the tree"), [Ox, Op] = Wn("Accordion.Item component was not found in the tree");
var Ss = {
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
const Nl = ve((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, chevron: i, icon: c, onClick: l, onKeyDown: d, children: f, disabled: p, mod: h, ...v } = ce("AccordionControl", null, e), { value: g } = Op(), b = Cl(), x = b.isItemActive(g), w = typeof b.order == "number", N = `h${b.order}`, j = /* @__PURE__ */ a.jsxs(bn, {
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
    onKeyDown: jf({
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
          rotate: !b.disableChevronRotation && x,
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
  return w ? /* @__PURE__ */ a.jsx(N, {
    ...b.getStyles("itemTitle", {
      classNames: t,
      styles: r
    }),
    children: j
  }) : j;
});
Nl.displayName = "@mantine/core/AccordionControl";
Nl.classes = Ss;
const El = ve((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, value: i, mod: c, ...l } = ce("AccordionItem", null, e), d = Cl();
  return /* @__PURE__ */ a.jsx(Ox, {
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
El.displayName = "@mantine/core/AccordionItem";
El.classes = Ss;
const Pl = ve((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: i, keepMounted: c, keepMountedMode: l, ...d } = ce("AccordionPanel", null, e), { value: f } = Op(), p = Cl();
  return /* @__PURE__ */ a.jsx(sp, {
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
Pl.displayName = "@mantine/core/AccordionPanel";
Pl.classes = Ss;
const $x = {
  multiple: !1,
  loop: !0,
  disableChevronRotation: !1,
  disableCollapse: !1,
  chevronPosition: "right",
  variant: "default",
  chevronSize: "auto",
  chevronIconSize: 16,
  keepMountedMode: "activity"
}, $p = He((e, { transitionDuration: t, chevronSize: n, radius: o }) => ({ root: {
  "--accordion-transition-duration": t === void 0 ? void 0 : `${t}ms`,
  "--accordion-chevron-size": n === void 0 ? void 0 : Je(n),
  "--accordion-radius": o === void 0 ? void 0 : Tt(o)
} })), De = go((e) => {
  const t = ce("Accordion", $x, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, children: l, multiple: d, value: f, defaultValue: p, onChange: h, id: v, loop: g, transitionDuration: b, disableChevronRotation: x, disableCollapse: w, chevronPosition: N, chevronSize: j, order: k, chevron: T, variant: A, radius: L, chevronIconSize: C, attributes: M, keepMounted: P, keepMountedMode: O, ...D } = t, F = Jt(v), [_, V] = vt({
    value: f,
    defaultValue: p,
    finalValue: d ? [] : null,
    onChange: h
  }), R = ($) => Array.isArray(_) ? _.includes($) : $ === _, E = ($) => {
    if (!Array.isArray(_) && w && $ === _) return;
    const B = Array.isArray(_) ? _.includes($) ? _.filter((G) => G !== $) : [..._, $] : $ === _ ? null : $;
    V(B);
  }, I = Oe({
    name: "Accordion",
    classes: Ss,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: M,
    vars: c,
    varsResolver: $p
  });
  return /* @__PURE__ */ a.jsx(zx, {
    value: {
      isItemActive: R,
      onChange: E,
      getControlId: Aa(`${F}-control`, "Accordion.Item component was rendered with invalid value or without value"),
      getRegionId: Aa(`${F}-panel`, "Accordion.Item component was rendered with invalid value or without value"),
      chevron: T === null ? null : T || /* @__PURE__ */ a.jsx(Sf, { size: C }),
      transitionDuration: b,
      disableChevronRotation: x,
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
De.classes = Ss;
De.varsResolver = $p;
De.displayName = "@mantine/core/Accordion";
De.Item = El;
De.Panel = Pl;
De.Control = Nl;
De.Chevron = Sf;
var Fp = {
  root: "m_66836ed3",
  wrapper: "m_a5d60502",
  body: "m_667c2793",
  title: "m_6a03f287",
  label: "m_698f4f23",
  icon: "m_667f2a6a",
  message: "m_7fa78076",
  closeButton: "m_87f54839"
};
const _p = He((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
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
}), ks = ve((e) => {
  const t = ce("Alert", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, radius: l, color: d, title: f, children: p, id: h, icon: v, withCloseButton: g, onClose: b, closeButtonLabel: x, variant: w, autoContrast: N, role: j, attributes: k, ...T } = t, A = Oe({
    name: "Alert",
    classes: Fp,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: k,
    vars: c,
    varsResolver: _p
  }), L = Jt(h), C = f && `${L}-title` || void 0, M = `${L}-body`;
  return /* @__PURE__ */ a.jsx(se, {
    id: L,
    ...A("root", { variant: w }),
    variant: w,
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
            "data-variant": w,
            children: p
          })]
        }),
        g && /* @__PURE__ */ a.jsx(ci, {
          ...A("closeButton"),
          onClick: b,
          variant: "transparent",
          size: 16,
          iconSize: 16,
          "aria-label": x,
          unstyled: i
        })
      ]
    })
  });
});
ks.classes = Fp;
ks.varsResolver = _p;
ks.displayName = "@mantine/core/Alert";
function Bp(e) {
  return typeof e == "string" ? {
    value: e,
    label: e
  } : typeof e == "object" && "value" in e && !("label" in e) ? {
    value: e.value,
    label: `${e.value}`,
    disabled: e.disabled
  } : typeof e == "object" && "group" in e ? {
    group: e.group,
    items: e.items.map((t) => Bp(t))
  } : typeof e == "number" || typeof e == "bigint" || typeof e == "boolean" ? {
    value: e,
    label: `${e}`
  } : e;
}
function Vp(e) {
  return e ? e.map((t) => Bp(t)) : [];
}
function Hp(e) {
  return e.reduce((t, n) => "group" in n ? {
    ...t,
    ...Hp(n.items)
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
const Fx = { error: null }, qp = He((e, { size: t, color: n }) => ({ chevron: {
  "--combobox-chevron-size": Ye(t, "combobox-chevron-size"),
  "--combobox-chevron-color": n ? pt(n, e) : void 0
} })), Cs = ve((e) => {
  const t = ce("ComboboxChevron", Fx, e), { size: n, error: o, style: r, className: s, classNames: i, styles: c, unstyled: l, vars: d, attributes: f, mod: p, ...h } = t, v = Oe({
    name: "ComboboxChevron",
    classes: St,
    props: t,
    style: r,
    className: s,
    classNames: i,
    styles: c,
    unstyled: l,
    vars: d,
    varsResolver: qp,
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
Cs.classes = St;
Cs.varsResolver = qp;
Cs.displayName = "@mantine/core/ComboboxChevron";
const [_x, Vt] = Wn("Combobox component was not found in tree");
function Up({ onMouseDown: e, onClick: t, onClear: n, ...o }) {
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
Up.displayName = "@mantine/core/ComboboxClearButton";
const Tl = ve((e) => {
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
Tl.classes = St;
Tl.displayName = "@mantine/core/ComboboxDropdown";
const Bx = { refProp: "ref" }, Wp = ve((e) => {
  const { children: t, refProp: n, ref: o } = ce("ComboboxDropdownTarget", Bx, e);
  if (Vt(), !gv(t)) throw new Error("Combobox.DropdownTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return /* @__PURE__ */ a.jsx(Ot.Target, {
    ref: o,
    refProp: n,
    children: t
  });
});
Wp.displayName = "@mantine/core/ComboboxDropdownTarget";
const Rl = ve((e) => {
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
Rl.classes = St;
Rl.displayName = "@mantine/core/ComboboxEmpty";
function Il({ onKeyDown: e, onClick: t, withKeyboardNavigation: n, withAriaAttributes: o, withExpandedAttribute: r, targetType: s, autoComplete: i }) {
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
const Vx = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, Kp = ve((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: i, autoComplete: c, ref: l, ...d } = ce("ComboboxEventsTarget", Vx, e), f = ei(t);
  if (!f) throw new Error("Combobox.EventsTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const p = Vt(), h = Il({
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
    [n]: rt(l, p.store.targetRef, ll(f))
  });
});
Kp.displayName = "@mantine/core/ComboboxEventsTarget";
const Ml = ve((e) => {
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
Ml.classes = St;
Ml.displayName = "@mantine/core/ComboboxFooter";
const Al = ve((e) => {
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
Al.classes = St;
Al.displayName = "@mantine/core/ComboboxGroup";
const Dl = ve((e) => {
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
Dl.classes = St;
Dl.displayName = "@mantine/core/ComboboxHeader";
function Gp({ value: e, valuesDivider: t = ",", ...n }) {
  return /* @__PURE__ */ a.jsx("input", {
    type: "hidden",
    value: Array.isArray(e) ? e.join(t) : e ? `${e}` : "",
    ...n
  });
}
Gp.displayName = "@mantine/core/ComboboxHiddenInput";
const Ll = ve((e) => {
  const t = ce("ComboboxOption", null, e), { classNames: n, className: o, style: r, styles: s, vars: i, onClick: c, id: l, active: d, onMouseDown: f, onMouseOver: p, disabled: h, selected: v, mod: g, ...b } = t, x = Vt(), w = m.useId(), N = l || w;
  return /* @__PURE__ */ a.jsx(se, {
    ...x.getStyles("option", {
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
Ll.classes = St;
Ll.displayName = "@mantine/core/ComboboxOption";
const zl = ve((e) => {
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
zl.classes = St;
zl.displayName = "@mantine/core/ComboboxOptions";
const Hx = {
  withAriaAttributes: !0,
  withKeyboardNavigation: !0
}, Ol = ve((e) => {
  const { classNames: t, styles: n, unstyled: o, vars: r, withAriaAttributes: s, onKeyDown: i, onClick: c, withKeyboardNavigation: l, size: d, ref: f, ...p } = ce("ComboboxSearch", Hx, e), h = Vt(), v = h.getStyles("search"), g = Il({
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
Ol.classes = St;
Ol.displayName = "@mantine/core/ComboboxSearch";
const qx = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, Yp = ve((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: i, autoComplete: c, ref: l, ...d } = ce("ComboboxTarget", qx, e), f = ei(t);
  if (!f) throw new Error("Combobox.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const p = Vt(), h = Il({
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
Yp.displayName = "@mantine/core/ComboboxTarget";
function Ux(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function Wx(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function Kx(e) {
  for (let t = 0; t < e.length; t += 1) if (!e[t].hasAttribute("data-combobox-disabled")) return t;
  return -1;
}
function $l({ defaultOpened: e, opened: t, onOpenedChange: n, onDropdownClose: o, onDropdownOpen: r, loop: s = !0, scrollBehavior: i = "instant" } = {}) {
  const [c, l] = vt({
    value: t,
    defaultValue: e,
    finalValue: !1,
    onChange: n
  }), d = m.useRef(null), f = m.useRef(-1), p = m.useRef(null), h = m.useRef(null), v = m.useRef(-1), g = m.useRef(-1), b = m.useRef(-1), x = m.useCallback((R = "unknown") => {
    c || (l(!0), r?.(R));
  }, [
    l,
    r,
    c
  ]), w = m.useCallback((R = "unknown") => {
    c && (l(!1), o?.(R));
  }, [
    l,
    o,
    c
  ]), N = m.useCallback((R = "unknown") => {
    c ? w(R) : x(R);
  }, [
    w,
    x,
    c
  ]), j = m.useCallback(() => {
    const R = hn(h.current);
    ca(`#${d.current} [data-combobox-selected]`, R)?.removeAttribute("data-combobox-selected");
  }, []), k = m.useCallback((R) => {
    const E = hn(h.current), I = ca(`#${d.current}`, E), $ = I ? Nn("[data-combobox-option]", I) : null;
    if (!$) return null;
    const B = R >= $.length ? 0 : R < 0 ? $.length - 1 : R;
    return f.current = B, $?.[B] && !$[B].hasAttribute("data-combobox-disabled") ? (j(), $[B].setAttribute("data-combobox-selected", "true"), $[B].scrollIntoView({
      block: "nearest",
      behavior: i
    }), $[B].id) : null;
  }, [i, j]), T = m.useCallback(() => {
    const R = hn(h.current), E = ca(`#${d.current} [data-combobox-active]`, R);
    if (E) {
      const I = Nn(`#${d.current} [data-combobox-option]`, R).findIndex(($) => $ === E);
      return k(I);
    }
    return k(0);
  }, [k]), A = m.useCallback(() => {
    const R = hn(h.current), E = Nn(`#${d.current} [data-combobox-option]`, R);
    return k(Wx(f.current, E, s));
  }, [k, s]), L = m.useCallback(() => {
    const R = hn(h.current), E = Nn(`#${d.current} [data-combobox-option]`, R);
    return k(Ux(f.current, E, s));
  }, [k, s]), C = m.useCallback(() => {
    const R = hn(h.current), E = Nn(`#${d.current} [data-combobox-option]`, R);
    return k(Kx(E));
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
    openDropdown: x,
    closeDropdown: w,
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
const Gx = {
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
}, Xp = He((e, { size: t, dropdownPadding: n }) => ({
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
  const t = ce("Combobox", Gx, e), { classNames: n, styles: o, unstyled: r, children: s, store: i, vars: c, onOptionSubmit: l, onClose: d, size: f, dropdownPadding: p, resetSelectionOnOptionHover: h, __staticSelector: v, readOnly: g, attributes: b, floatingHeight: x, middlewares: w, ...N } = t, j = x === "viewport" ? {
    ...w,
    flip: !1,
    size: {
      ...typeof w?.size == "object" ? w.size : {},
      padding: typeof w?.size == "object" && w.size.padding !== void 0 ? w.size.padding : 10,
      apply: ({ availableHeight: C, availableWidth: M, elements: P, ...O }) => {
        P.floating.style.setProperty("--combobox-floating-max-height", `${C}px`);
        const D = w?.size;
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
  } : w, k = $l(), T = i || k, A = Oe({
    name: v || "Combobox",
    classes: St,
    props: t,
    classNames: n,
    styles: o,
    unstyled: r,
    attributes: b,
    vars: c,
    varsResolver: Xp
  }), L = () => {
    d?.(), T.closeDropdown();
  };
  return /* @__PURE__ */ a.jsx(_x, {
    value: {
      getStyles: A,
      store: T,
      onOptionSubmit: l,
      size: f,
      resetSelectionOnOptionHover: h,
      readOnly: g,
      floatingHeight: x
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
}, Yx = (e) => e;
Re.extend = Yx;
Re.classes = St;
Re.varsResolver = Xp;
Re.displayName = "@mantine/core/Combobox";
Re.Target = Yp;
Re.Dropdown = Tl;
Re.Options = zl;
Re.Option = Ll;
Re.Search = Ol;
Re.Empty = Rl;
Re.Chevron = Cs;
Re.Footer = Ml;
Re.Header = Dl;
Re.EventsTarget = Kp;
Re.DropdownTarget = Wp;
Re.Group = Al;
Re.ClearButton = Up;
Re.HiddenInput = Gp;
function Jp({ children: e, role: t }) {
  const n = m.use(ay);
  return n ? /* @__PURE__ */ a.jsx("div", {
    role: t,
    "aria-labelledby": n.labelId,
    "aria-describedby": n.describedBy,
    children: e
  }) : /* @__PURE__ */ a.jsx(a.Fragment, { children: e });
}
const Fl = m.createContext(null), Xx = { hiddenInputValuesSeparator: "," }, _l = go(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: i, readOnly: c, name: l, hiddenInputValuesSeparator: d, hiddenInputProps: f, maxSelectedValues: p, disabled: h, ...v } = ce("CheckboxGroup", Xx, e), [g, b] = vt({
    value: t,
    defaultValue: n,
    finalValue: [],
    onChange: o
  }), x = (j) => {
    const k = typeof j == "string" ? j : j.currentTarget.value;
    if (c) return;
    const T = g.includes(k);
    !T && p && g.length >= p || b(T ? g.filter((A) => A !== k) : [...g, k]);
  }, w = (j) => {
    if (h) return !0;
    if (!p) return !1;
    const k = g.includes(j), T = g.length >= p;
    return !k && T;
  }, N = g.join(d);
  return /* @__PURE__ */ a.jsx(Fl, {
    value: {
      value: g,
      onChange: x,
      size: r,
      isDisabled: w
    },
    children: /* @__PURE__ */ a.jsxs(Gt.Wrapper, {
      size: r,
      ...s,
      ...v,
      labelElement: "div",
      __staticSelector: "CheckboxGroup",
      children: [/* @__PURE__ */ a.jsx(Jp, {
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
_l.classes = Gt.Wrapper.classes;
_l.displayName = "@mantine/core/CheckboxGroup";
var Zp = { card: "m_26775b0a" };
const Qp = m.createContext(null), Jx = { withBorder: !0 }, eh = He((e, { radius: t }) => ({ card: { "--card-radius": Tt(t) } })), gi = ve((e) => {
  const t = ce("CheckboxCard", Jx, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, checked: l, mod: d, withBorder: f, value: p, onClick: h, defaultChecked: v, onChange: g, indeterminate: b, attributes: x, ...w } = t, N = Oe({
    name: "CheckboxCard",
    classes: Zp,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: x,
    vars: c,
    varsResolver: eh,
    rootSelector: "card"
  }), j = m.use(Fl), k = typeof l == "boolean" ? l : j ? j.value.includes(p || "") : void 0, [T, A] = vt({
    value: k,
    defaultValue: v,
    finalValue: !1,
    onChange: g
  });
  return /* @__PURE__ */ a.jsx(Qp, {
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
      ...w,
      role: "checkbox",
      "aria-checked": b ? "mixed" : T,
      onClick: (L) => {
        h?.(L), j?.onChange(p || ""), A(!T);
      }
    })
  });
});
gi.displayName = "@mantine/core/CheckboxCard";
gi.classes = Zp;
gi.varsResolver = eh;
var th = {
  indicator: "m_5e5256ee",
  icon: "m_1b1c543a",
  "indicator--outline": "m_76e20374"
};
const Zx = {
  icon: kf,
  variant: "filled",
  radius: "sm"
}, nh = He((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: i }) => {
  const c = li({
    color: n || e.primaryColor,
    theme: e
  }), l = c.isThemeColor && c.shade === void 0 ? `var(--mantine-color-${c.color}-outline)` : c.color;
  return { indicator: {
    "--checkbox-size": Ye(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : Tt(t),
    "--checkbox-color": s === "outline" ? l : pt(n, e),
    "--checkbox-icon-color": r ? pt(r, e) : js(i, e) ? Rr({
      color: n,
      theme: e,
      autoContrast: i
    }) : void 0
  } };
}), vi = ve((e) => {
  const t = ce("CheckboxIndicator", Zx, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, icon: l, indeterminate: d, radius: f, color: p, iconColor: h, autoContrast: v, checked: g, mod: b, variant: x, disabled: w, attributes: N, ...j } = t, k = Oe({
    name: "CheckboxIndicator",
    classes: th,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: N,
    vars: c,
    varsResolver: nh,
    rootSelector: "indicator"
  }), T = m.use(Qp), A = typeof d == "boolean" ? d : T?.indeterminate, L = typeof g == "boolean" || typeof d == "boolean" ? g || d : T?.checked || T?.indeterminate || !1;
  return /* @__PURE__ */ a.jsx(se, {
    ...k("indicator", { variant: x }),
    variant: x,
    mod: [{
      checked: L,
      disabled: w
    }, b],
    ...j,
    children: /* @__PURE__ */ a.jsx(l, {
      indeterminate: A,
      ...k("icon")
    })
  });
});
vi.displayName = "@mantine/core/CheckboxIndicator";
vi.classes = th;
vi.varsResolver = nh;
var oh = {
  root: "m_5f75b09e",
  body: "m_5f6e695e",
  labelWrapper: "m_d3ea56bb",
  label: "m_8ee546b8",
  description: "m_328f68c0",
  error: "m_8e8a99cc"
};
const Qx = oh;
function Bl({ __staticSelector: e, __stylesApiProps: t, className: n, classNames: o, styles: r, unstyled: s, children: i, label: c, description: l, id: d, disabled: f, error: p, size: h, labelPosition: v = "left", bodyElement: g = "div", labelElement: b = "label", variant: x, style: w, vars: N, mod: j, attributes: k, ...T }) {
  const A = Oe({
    name: e,
    props: t,
    className: n,
    style: w,
    classes: oh,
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
    variant: x,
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
Bl.displayName = "@mantine/core/InlineInput";
var rh = {
  root: "m_bf2d988c",
  inner: "m_26062bec",
  input: "m_26063560",
  icon: "m_bf295423",
  "input--outline": "m_215c4542"
};
const ew = {
  labelPosition: "right",
  icon: kf,
  withErrorStyles: !0,
  variant: "filled",
  radius: "sm"
}, sh = He((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: i }) => {
  const c = li({
    color: n || e.primaryColor,
    theme: e
  }), l = c.isThemeColor && c.shade === void 0 ? `var(--mantine-color-${c.color}-outline)` : c.color;
  return { root: {
    "--checkbox-size": Ye(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : Tt(t),
    "--checkbox-color": s === "outline" ? l : pt(n, e),
    "--checkbox-icon-color": r ? pt(r, e) : js(i, e) ? Rr({
      color: n,
      theme: e,
      autoContrast: i
    }) : void 0
  } };
}), un = ve((e) => {
  const t = ce("Checkbox", ew, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, color: l, label: d, id: f, size: p, radius: h, wrapperProps: v, checked: g, labelPosition: b, description: x, error: w, disabled: N, variant: j, indeterminate: k, icon: T, rootRef: A, iconColor: L, onChange: C, autoContrast: M, mod: P, attributes: O, readOnly: D, onClick: F, withErrorStyles: _, ref: V, ...R } = t, E = m.useRef(null), I = m.use(Fl), $ = p || I?.size, B = Oe({
    name: "Checkbox",
    props: t,
    classes: rh,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: O,
    vars: c,
    varsResolver: sh
  }), { styleProps: G, rest: z } = Qf(R), Y = Jt(f), Q = [
    x ? `${Y}-description` : void 0,
    w && typeof w != "boolean" ? `${Y}-error` : void 0,
    z["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, ae = {
    checked: I?.value.includes(z.value) ?? g,
    onChange: (fe) => {
      D || (I?.onChange(fe), C?.(fe));
    }
  }, re = I?.isDisabled?.(z.value) ?? !1, ue = N || re;
  return m.useEffect(() => {
    E.current && (E.current.indeterminate = k || !1, k ? E.current.setAttribute("data-indeterminate", "true") : E.current.removeAttribute("data-indeterminate"));
  }, [k]), /* @__PURE__ */ a.jsx(Bl, {
    ...B("root"),
    __staticSelector: "Checkbox",
    __stylesApiProps: t,
    id: Y,
    size: $,
    labelPosition: b,
    label: d,
    description: x,
    error: w,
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
          error: !!w,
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
  ...rh,
  ...Qx
};
un.varsResolver = sh;
un.displayName = "@mantine/core/Checkbox";
un.Group = _l;
un.Indicator = vi;
un.Card = gi;
function os(e) {
  return "group" in e;
}
function ah({ options: e, search: t, limit: n }) {
  const o = t.trim().toLowerCase(), r = [];
  for (let s = 0; s < e.length; s += 1) {
    const i = e[s];
    if (r.length === n) return r;
    os(i) && r.push({
      group: i.group,
      items: ah({
        options: i.items,
        search: t,
        limit: n - r.length
      })
    }), os(i) || i.label.toLowerCase().includes(o) && r.push(i);
  }
  return r;
}
function tw(e) {
  if (e.length === 0) return !0;
  for (const t of e)
    if (!("group" in t) || t.items.length > 0) return !1;
  return !0;
}
function ih(e, t = /* @__PURE__ */ new Set()) {
  if (Array.isArray(e))
    for (const n of e) if (os(n)) ih(n.items, t);
    else {
      if (typeof n.value > "u") throw new Error("[@mantine/core] Each option must have value property");
      if (t.has(n.value)) throw new Error(`[@mantine/core] Duplicate options are not supported. Option with value "${n.value}" was provided more than once`);
      t.add(n.value);
    }
}
function nw(e, t) {
  return Array.isArray(e) ? e.includes(t) : e === t;
}
function ch({ data: e, withCheckIcon: t, withAlignedLabels: n, value: o, checkIconPosition: r, unstyled: s, renderOption: i }) {
  if (!os(e)) {
    const l = nw(o, e.value), d = t && (l ? /* @__PURE__ */ a.jsx(Cf, { className: St.optionsDropdownCheckIcon }) : n ? /* @__PURE__ */ a.jsx("div", { className: St.optionsDropdownCheckPlaceholder }) : null), f = /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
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
  const c = e.items.map((l) => /* @__PURE__ */ a.jsx(ch, {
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
function ow({ data: e, hidden: t, hiddenWhenEmpty: n, filter: o, search: r, limit: s, maxDropdownHeight: i, floatingHeight: c, withScrollArea: l = !0, filterOptions: d = !0, withCheckIcon: f = !1, withAlignedLabels: p = !1, value: h, checkIconPosition: v, nothingFoundMessage: g, unstyled: b, labelId: x, renderOption: w, scrollAreaProps: N, "aria-label": j }) {
  const k = Vt();
  ih(e);
  const T = typeof r == "string" ? (o || ah)({
    options: e,
    search: d ? r : "",
    limit: s ?? 1 / 0
  }) : e, A = tw(T), L = T.map((C, M) => /* @__PURE__ */ a.jsx(ch, {
    data: C,
    withCheckIcon: f,
    withAlignedLabels: p,
    value: h,
    checkIconPosition: v,
    unstyled: b,
    renderOption: w
  }, os(C) ? `group-${typeof C.group == "string" ? C.group : M}` : `${C.value}`));
  return /* @__PURE__ */ a.jsx(Re.Dropdown, {
    hidden: t || n && A,
    "data-composed": !0,
    children: /* @__PURE__ */ a.jsxs(Re.Options, {
      labelledBy: x,
      "aria-label": j,
      children: [l ? /* @__PURE__ */ a.jsx(wn.Autosize, {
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
function rw(e) {
  const t = e.currentTarget;
  return hn(t).activeElement !== t;
}
var lh = {
  root: "m_de3d2490",
  colorOverlay: "m_862f3d1b",
  shadowOverlay: "m_98ae7f22",
  alphaOverlay: "m_95709ac0",
  childrenOverlay: "m_93e74e3"
};
const tu = { withShadow: !0 }, dh = He((e, { radius: t, size: n }) => ({ root: {
  "--cs-radius": t === void 0 ? void 0 : Tt(t),
  "--cs-size": Je(n)
} })), _o = Jf((e) => {
  const t = ce("ColorSwatch", tu, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, color: l, radius: d, withShadow: f, children: p, attributes: h, ...v } = ce("ColorSwatch", tu, t), g = Oe({
    name: "ColorSwatch",
    props: t,
    classes: lh,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: h,
    vars: c,
    varsResolver: dh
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
_o.classes = lh;
_o.varsResolver = dh;
_o.displayName = "@mantine/core/ColorSwatch";
function Wt(e, t = 0, n = 10 ** t) {
  return Math.round(n * e) / n;
}
function sw({ h: e, s: t, l: n, a: o }) {
  const r = t * ((n < 50 ? n : 100 - n) / 100);
  return {
    h: e,
    s: r > 0 ? 2 * r / (n + r) * 100 : 0,
    v: n + r,
    a: o
  };
}
const aw = {
  grad: 360 / 400,
  turn: 360,
  rad: 360 / (Math.PI * 2)
};
function iw(e, t = "deg") {
  return Number(e) * (aw[t] || 1);
}
const cw = /hsla?\(?\s*(-?\d*\.?\d+)(deg|rad|grad|turn)?[,\s]+(-?\d*\.?\d+)%?[,\s]+(-?\d*\.?\d+)%?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function nu(e) {
  const t = cw.exec(e);
  return t ? sw({
    h: iw(t[1], t[2]),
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
function Rc({ r: e, g: t, b: n, a: o }) {
  const r = Math.max(e, t, n), s = r - Math.min(e, t, n), i = s ? r === e ? (t - n) / s : r === t ? 2 + (n - e) / s : 4 + (e - t) / s : 0;
  return {
    h: Wt(60 * (i < 0 ? i + 6 : i), 3),
    s: Wt(r ? s / r * 100 : 0, 3),
    v: Wt(r / 255 * 100, 3),
    a: o
  };
}
function Ic(e) {
  const t = e[0] === "#" ? e.slice(1) : e;
  return t.length === 3 ? Rc({
    r: parseInt(t[0] + t[0], 16),
    g: parseInt(t[1] + t[1], 16),
    b: parseInt(t[2] + t[2], 16),
    a: 1
  }) : Rc({
    r: parseInt(t.slice(0, 2), 16),
    g: parseInt(t.slice(2, 4), 16),
    b: parseInt(t.slice(4, 6), 16),
    a: 1
  });
}
function lw(e) {
  const t = e[0] === "#" ? e.slice(1) : e, n = (s) => Wt(parseInt(s, 16) / 255, 3);
  if (t.length === 4) {
    const s = t.slice(0, 3), i = n(t[3] + t[3]);
    return {
      ...Ic(s),
      a: i
    };
  }
  const o = t.slice(0, 6), r = n(t.slice(6, 8));
  return {
    ...Ic(o),
    a: r
  };
}
const dw = /rgba?\(?\s*(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function ou(e) {
  const t = dw.exec(e);
  return t ? Rc({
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
const uh = {
  hex: /^#?([0-9A-F]{3}){1,2}$/i,
  hexa: /^#?([0-9A-F]{4}){1,2}$/i,
  rgb: /^rgb\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  rgba: /^rgba\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  hsl: /hsl\(\s*(\d+)\s*,\s*(\d+(?:\.\d+)?%)\s*,\s*(\d+(?:\.\d+)?%)\)/i,
  hsla: /^hsla\((\d+),\s*([\d.]+)%,\s*([\d.]+)%,\s*(\d*(?:\.\d+)?)\)$/i
}, uw = {
  hex: Ic,
  hexa: lw,
  rgb: ou,
  rgba: ou,
  hsl: nu,
  hsla: nu
};
function Ur(e) {
  for (const [, t] of Object.entries(uh)) if (t.test(e)) return !0;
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
  for (const [n, o] of Object.entries(uh)) if (o.test(t)) return uw[n](t);
  return {
    h: 0,
    s: 0,
    v: 0,
    a: 1
  };
}
const bi = m.createContext(null);
function Vl({ position: e, ...t }) {
  return /* @__PURE__ */ a.jsx(se, {
    __vars: {
      "--thumb-y-offset": `${e.y * 100}%`,
      "--thumb-x-offset": `${e.x * 100}%`
    },
    ...t
  });
}
Vl.displayName = "@mantine/core/ColorPickerThumb";
var yi = {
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
const Mr = ve((e) => {
  const t = ce("ColorSlider", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, onChange: l, onChangeEnd: d, maxValue: f, round: p, size: h = "md", focusable: v = !0, value: g, overlays: b, thumbColor: x = "transparent", onScrubStart: w, onScrubEnd: N, __staticSelector: j = "ColorPicker", attributes: k, ref: T, ...A } = t, L = Oe({
    name: j,
    classes: yi,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: k,
    rootSelector: "slider"
  }), C = m.use(bi)?.getStyles || L, M = Fo(), [P, O] = m.useState({
    y: 0,
    x: g / f
  }), D = m.useRef(P), F = (I) => p ? Math.round(I * f) : I * f, { ref: _ } = np(({ x: I, y: $ }) => {
    D.current = {
      x: I,
      y: $
    }, l?.(F(I));
  }, {
    onScrubEnd: () => {
      const { x: I } = D.current;
      d?.(F(I)), N?.();
    },
    onScrubStart: w
  });
  fr(() => {
    O({
      y: 0,
      x: g / f
    });
  }, [g]);
  const V = (I, $) => {
    I.preventDefault();
    const B = tp($);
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
    children: [E, /* @__PURE__ */ a.jsx(Vl, {
      position: P,
      ...C("thumb", { style: {
        top: Je(1),
        background: x
      } })
    })]
  });
});
Mr.displayName = "@mantine/core/ColorSlider";
Mr.classes = yi;
const fw = { __staticSelector: "AlphaSlider" }, Hl = ve((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = ce("AlphaSlider", fw, e);
  return /* @__PURE__ */ a.jsx(Mr, {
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
Hl.displayName = "@mantine/core/AlphaSlider";
Hl.classes = Mr.classes;
function fh({ h: e, s: t, v: n, a: o }) {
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
function ru(e, t) {
  const { r: n, g: o, b: r, a: s } = fh(e);
  return t ? `rgba(${n}, ${o}, ${r}, ${Wt(s, 2)})` : `rgb(${n}, ${o}, ${r})`;
}
function su({ h: e, s: t, v: n, a: o }, r) {
  const s = (200 - t) * n / 100, i = {
    h: Math.round(e),
    s: Math.round(s > 0 && s < 200 ? t * n / 100 / (s <= 100 ? s : 200 - s) * 100 : 0),
    l: Math.round(s / 2)
  };
  return r ? `hsla(${i.h}, ${i.s}%, ${i.l}%, ${Wt(o, 2)})` : `hsl(${i.h}, ${i.s}%, ${i.l}%)`;
}
function ua(e) {
  const t = e.toString(16);
  return t.length < 2 ? `0${t}` : t;
}
function ph(e) {
  const { r: t, g: n, b: o } = fh(e);
  return `#${ua(t)}${ua(n)}${ua(o)}`;
}
function pw(e) {
  const t = Math.round(e.a * 255);
  return `${ph(e)}${ua(t)}`;
}
const oc = {
  hex: ph,
  hexa: (e) => pw(e),
  rgb: (e) => ru(e, !1),
  rgba: (e) => ru(e, !0),
  hsl: (e) => su(e, !1),
  hsla: (e) => su(e, !0)
};
function on(e, t) {
  return t ? e in oc ? oc[e](t) : oc.hex(t) : "#000000";
}
const hw = { __staticSelector: "HueSlider" }, ql = ve((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = ce("HueSlider", hw, e);
  return /* @__PURE__ */ a.jsx(Mr, {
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
ql.displayName = "@mantine/core/HueSlider";
ql.classes = Mr.classes;
function hh({ className: e, onChange: t, onChangeEnd: n, value: o, saturationLabel: r, focusable: s = !0, size: i, color: c, onScrubStart: l, onScrubEnd: d, ...f }) {
  const { getStyles: p } = m.use(bi), [h, v] = m.useState({
    x: o.s / 100,
    y: 1 - o.v / 100
  }), g = m.useRef(h), { ref: b } = np(({ x: N, y: j }) => {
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
  const x = (N, j) => {
    N.preventDefault();
    const k = tp(j);
    t({
      s: Math.round(k.x * 100),
      v: Math.round((1 - k.y) * 100)
    }), n({
      s: Math.round(k.x * 100),
      v: Math.round((1 - k.y) * 100)
    });
  }, w = (N) => {
    switch (N.key) {
      case "ArrowUp":
        x(N, {
          y: h.y - 0.05,
          x: h.x
        });
        break;
      case "ArrowDown":
        x(N, {
          y: h.y + 0.05,
          x: h.x
        });
        break;
      case "ArrowRight":
        x(N, {
          x: h.x + 0.05,
          y: h.y
        });
        break;
      case "ArrowLeft":
        x(N, {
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
    onKeyDown: w,
    children: [
      /* @__PURE__ */ a.jsx("div", { ...p("saturationOverlay", { style: { backgroundColor: `hsl(${o.h}, 100%, 50%)` } }) }),
      /* @__PURE__ */ a.jsx("div", { ...p("saturationOverlay", { style: { backgroundImage: "linear-gradient(90deg, #fff, transparent)" } }) }),
      /* @__PURE__ */ a.jsx("div", { ...p("saturationOverlay", { style: { backgroundImage: "linear-gradient(0deg, #000, transparent)" } }) }),
      /* @__PURE__ */ a.jsx(Vl, {
        position: h,
        ...p("thumb", { style: { backgroundColor: c } })
      })
    ]
  });
}
hh.displayName = "@mantine/core/Saturation";
function mh({ className: e, datatype: t, setValue: n, onChangeEnd: o, size: r, focusable: s, data: i, swatchesPerRow: c, value: l, ...d }) {
  const f = m.use(bi), p = i.map((h, v) => /* @__PURE__ */ m.createElement(_o, {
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
  }, l === h && /* @__PURE__ */ a.jsx(Cf, {
    size: "35%",
    color: iy(h) < 0.5 ? "white" : "black"
  })));
  return /* @__PURE__ */ a.jsx(se, {
    ...f.getStyles("swatches"),
    ...d,
    children: p
  });
}
mh.displayName = "@mantine/core/Swatches";
const mw = {
  swatchesPerRow: 7,
  withPicker: !0,
  focusable: !0,
  size: "md",
  __staticSelector: "ColorPicker"
}, gh = He((e, { size: t, swatchesPerRow: n }) => ({ wrapper: {
  "--cp-preview-size": Ye(t, "cp-preview-size"),
  "--cp-width": Ye(t, "cp-width"),
  "--cp-body-spacing": zt(t),
  "--cp-swatch-size": `${100 / n}%`,
  "--cp-thumb-size": Ye(t, "cp-thumb-size"),
  "--cp-saturation-height": Ye(t, "cp-saturation-height")
} })), xi = ve((e) => {
  const t = ce("ColorPicker", mw, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, format: l = "hex", value: d, defaultValue: f, onChange: p, onChangeEnd: h, withPicker: v, size: g, saturationLabel: b, hueLabel: x, alphaLabel: w, focusable: N, swatches: j, swatchesPerRow: k, fullWidth: T, onColorSwatchClick: A, __staticSelector: L, mod: C, attributes: M, name: P, hiddenInputProps: O, ...D } = t, F = Oe({
    name: L,
    props: t,
    classes: yi,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: M,
    rootSelector: "wrapper",
    vars: c,
    varsResolver: gh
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
  return fr(() => {
    typeof d == "string" && Ur(d) && !E.current && Y(Co(d));
  }, [d]), fr(() => {
    _.current = l || "hex", B(on(_.current, z));
  }, [l]), /* @__PURE__ */ a.jsx(bi, {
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
        v && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [/* @__PURE__ */ a.jsx(hh, {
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
            children: [/* @__PURE__ */ a.jsx(ql, {
              value: z.h,
              onChange: (ue) => re({ h: ue }),
              onChangeEnd: (ue) => h?.(on(_.current, {
                ...z,
                h: ue
              })),
              size: g,
              focusable: N,
              "aria-label": x,
              onScrubStart: Q,
              onScrubEnd: ae
            }), I && /* @__PURE__ */ a.jsx(Hl, {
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
              "aria-label": w,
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
        Array.isArray(j) && /* @__PURE__ */ a.jsx(mh, {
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
xi.classes = yi;
xi.varsResolver = gh;
xi.displayName = "@mantine/core/ColorPicker";
function gw({ style: e, ...t }) {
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
var au = {
  eyeDropperIcon: "m_b077c2bc",
  eyeDropperButton: "m_66a028b5",
  colorPreview: "m_c5ccdcab",
  dropdown: "m_5ece2cd7"
};
const iu = {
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
}, vh = He((e, { size: t }) => ({
  eyeDropperIcon: { "--ci-eye-dropper-icon-size": Ye(t, "ci-eye-dropper-icon-size") },
  eyeDropperButton: { "--ci-button-size": Ye(t, "ci-button-size") },
  colorPreview: { "--ci-preview-size": Ye(t, "ci-preview-size") }
})), Ns = ve((e) => {
  const t = ce([
    "Input",
    "InputWrapper",
    "ColorInput"
  ], iu, e), { classNames: n, styles: o, unstyled: r, disallowInput: s, fixOnBlur: i, popoverProps: c, withPreview: l, withEyeDropper: d, eyeDropperIcon: f, closeOnColorSwatchClick: p, eyeDropperButtonProps: h, value: v, defaultValue: g, onChange: b, onChangeEnd: x, onClick: w, onFocus: N, onBlur: j, inputProps: k, format: T = "hex", wrapperProps: A, readOnly: L, withPicker: C, swatches: M, disabled: P, leftSection: O, rightSection: D, swatchesPerRow: F, fullWidth: _, ...V } = ly("ColorInput", iu, e), R = Oe({
    name: "ColorInput",
    props: t,
    classes: au,
    classNames: n,
    styles: o,
    unstyled: r,
    rootSelector: "wrapper",
    vars: t.vars,
    varsResolver: vh
  }), { resolvedClassNames: E, resolvedStyles: I } = di({
    classNames: n,
    styles: o,
    props: t
  }), [$, B] = m.useState(!1), [G, z] = m.useState(""), [Y, Q] = vt({
    value: v,
    defaultValue: g,
    finalValue: "",
    onChange: b
  }), { supported: ae, open: re } = jy(), ue = /* @__PURE__ */ a.jsx(vn, {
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
        Q(le), x?.(le);
      }
    }).catch(() => {
    }),
    children: f || /* @__PURE__ */ a.jsx(gw, { ...R("eyeDropperIcon") })
  }), fe = (W) => {
    N?.(W), B(!0);
  }, Ne = (W) => {
    i && Q(G), j?.(W), B(!1);
  }, te = (W) => {
    w?.(W), B(!0);
  };
  return m.useEffect(() => {
    (Ur(Y) || Y.trim() === "") && z(Y);
  }, [Y]), fr(() => {
    Ur(Y) && Q(on(T, Co(Y)));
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
          Q(le), Ur(le) && x?.(on(T, Co(le)));
        },
        leftSection: O || (l ? /* @__PURE__ */ a.jsx(_o, {
          color: Ur(Y) ? Y : "#fff",
          size: "var(--ci-preview-size)",
          ...R("colorPreview")
        }) : null),
        readOnly: s || L,
        pointer: s,
        unstyled: r,
        rightSection: D || (d && !P && !L && ae ? ue : null)
      }) }), /* @__PURE__ */ a.jsx(Ot.Dropdown, {
        onMouseDown: (W) => W.preventDefault(),
        className: au.dropdown,
        children: /* @__PURE__ */ a.jsx(xi, {
          __staticSelector: "ColorInput",
          value: Y,
          onChange: Q,
          onChangeEnd: x,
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
Ns.classes = Bt.classes;
Ns.varsResolver = vh;
Ns.displayName = "@mantine/core/ColorInput";
var bh = {
  root: "m_3eebeb36",
  label: "m_9e365f20"
};
const vw = { orientation: "horizontal" }, yh = He((e, { color: t, variant: n, size: o }) => ({ root: {
  "--divider-color": t ? pt(t, e) : void 0,
  "--divider-border-style": n,
  "--divider-size": Ye(o, "divider-size")
} })), wi = ve((e) => {
  const t = ce("Divider", vw, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, color: l, orientation: d, label: f, labelPosition: p, mod: h, attributes: v, ...g } = t, b = Oe({
    name: "Divider",
    classes: bh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: v,
    vars: c,
    varsResolver: yh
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
wi.classes = bh;
wi.varsResolver = yh;
wi.displayName = "@mantine/core/Divider";
const xh = go((e) => {
  const { onChange: t, children: n, multiple: o, accept: r, name: s, form: i, resetRef: c, disabled: l, capture: d, inputProps: f, ref: p, ...h } = ce("FileButton", null, e), v = m.useRef(null), g = () => {
    !l && v.current?.click();
  }, b = (w) => {
    if (w.currentTarget.files === null) return t(o ? [] : null);
    t(o ? Array.from(w.currentTarget.files) : w.currentTarget.files[0] || null);
  };
  return Nf(c, () => {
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
xh.displayName = "@mantine/core/FileButton";
const bw = ({ value: e }) => /* @__PURE__ */ a.jsx("div", {
  style: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },
  children: Array.isArray(e) ? e.map((t) => t.name).join(", ") : e?.name
}), yw = {
  valueComponent: bw,
  size: "sm"
}, ji = go((e) => {
  const t = ce([
    "Input",
    "InputWrapper",
    "FileInput"
  ], yw, e), { unstyled: n, vars: o, onChange: r, value: s, defaultValue: i, multiple: c, accept: l, name: d, form: f, valueComponent: p, clearable: h, clearSectionMode: v, clearButtonProps: g, readOnly: b, capture: x, fileInputProps: w, rightSection: N, size: j, placeholder: k, component: T, resetRef: A, classNames: L, styles: C, attributes: M, ...P } = t, O = m.useRef(null), { resolvedClassNames: D, resolvedStyles: F } = di({
    classNames: L,
    styles: C,
    props: t
  }), [_, V] = vt({
    value: s,
    defaultValue: i,
    onChange: r,
    finalValue: c ? [] : null
  }), R = Array.isArray(_) ? _.length !== 0 : _ !== null, E = /* @__PURE__ */ a.jsx(ci, {
    ...g,
    variant: "subtle",
    onClick: () => V(c ? [] : null),
    size: j,
    unstyled: n
  }), I = h && R && !b;
  return m.useEffect(() => {
    (Array.isArray(_) && _.length === 0 || _ === null) && O.current?.();
  }, [_]), /* @__PURE__ */ a.jsx(xh, {
    onChange: V,
    multiple: c,
    accept: l,
    name: d,
    form: f,
    resetRef: rt(O, A),
    disabled: b,
    capture: x,
    inputProps: w,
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
ji.classes = Bt.classes;
ji.displayName = "@mantine/core/FileInput";
const xw = [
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
], cu = {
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
function lu(e) {
  Object.keys(cu).forEach((t) => {
    e.style.setProperty(t, cu[t], "important");
  });
}
function ww(e) {
  const t = window.getComputedStyle(e);
  if (t === null) return null;
  const n = {};
  for (const o of xw) n[o] = t[o];
  return n.boxSizing === "" ? null : {
    sizingStyle: n,
    paddingSize: parseFloat(n.paddingBottom) + parseFloat(n.paddingTop),
    borderSize: parseFloat(n.borderBottomWidth) + parseFloat(n.borderTopWidth)
  };
}
let ct = null;
function jw(e, t, n = 1, o = 1 / 0) {
  ct || (ct = document.createElement("textarea"), ct.setAttribute("tabindex", "-1"), ct.setAttribute("aria-hidden", "true"), ct.setAttribute("aria-label", "autosize measurement"), lu(ct)), ct.parentNode === null && document.body.appendChild(ct);
  const { paddingSize: r, borderSize: s, sizingStyle: i } = e, { boxSizing: c } = i;
  Object.keys(i).forEach((h) => {
    ct.style[h] = i[h];
  }), lu(ct), ct.value = t;
  let l = c === "border-box" ? ct.scrollHeight + s : ct.scrollHeight - r;
  ct.value = t, l = c === "border-box" ? ct.scrollHeight + s : ct.scrollHeight - r, ct.value = "x";
  const d = ct.scrollHeight - r;
  let f = d * n;
  c === "border-box" && (f = f + r + s), l = Math.max(f, l);
  let p = d * o;
  return c === "border-box" && (p = p + r + s), l = Math.min(p, l), [l, d];
}
function Sw({ maxRows: e, minRows: t, onChange: n, ref: o, ...r }) {
  const s = r.value !== void 0, i = m.useRef(null), c = rt(i, o), l = m.useRef(0), d = m.useRef(0), f = () => {
    const v = i.current;
    if (!v) return;
    const g = ww(v);
    if (!g) return;
    const [b] = jw(g, v.value || v.placeholder || "x", t, e);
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
  ], null, e), d = t && op() !== "test", f = d ? {
    maxRows: n,
    minRows: o
  } : {};
  return /* @__PURE__ */ a.jsx(Bt, {
    component: d ? Sw : "textarea",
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
const jh = He((e, { size: t }) => ({ root: { "--kbd-fz": Ye(t, "kbd-fz") } })), ao = ve((e) => {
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
    varsResolver: jh
  });
  return /* @__PURE__ */ a.jsx(se, {
    component: "kbd",
    ...f("root"),
    ...d
  });
});
ao.classes = wh;
ao.varsResolver = jh;
ao.displayName = "@mantine/core/Kbd";
const [kw, Ar] = Wn("Modal component was not found in tree");
var Gn = {
  root: "m_9df02822",
  content: "m_54c44539",
  inner: "m_1f958f16",
  header: "m_d0e2b9cd"
};
const Si = ve((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...i } = ce("ModalBody", null, e), c = Ar();
  return /* @__PURE__ */ a.jsx(Pp, {
    ...c.getStyles("body", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...i
  });
});
Si.classes = Gn;
Si.displayName = "@mantine/core/ModalBody";
const ki = ve((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...i } = ce("ModalCloseButton", null, e), c = Ar();
  return /* @__PURE__ */ a.jsx(Tp, {
    ...c.getStyles("close", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...i
  });
});
ki.classes = Gn;
ki.displayName = "@mantine/core/ModalCloseButton";
const Ci = ve((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: i, __hidden: c, ...l } = ce("ModalContent", null, e), d = Ar(), f = d.scrollAreaComponent || Mx;
  return /* @__PURE__ */ a.jsx(Rp, {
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
Ci.classes = Gn;
Ci.displayName = "@mantine/core/ModalContent";
const Ni = ve((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...i } = ce("ModalHeader", null, e), c = Ar();
  return /* @__PURE__ */ a.jsx(Ip, {
    ...c.getStyles("header", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...i
  });
});
Ni.classes = Gn;
Ni.displayName = "@mantine/core/ModalHeader";
const Ei = ve((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...i } = ce("ModalOverlay", null, e), c = Ar();
  return /* @__PURE__ */ a.jsx(Mp, {
    ...c.getStyles("overlay", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...i
  });
});
Ei.classes = Gn;
Ei.displayName = "@mantine/core/ModalOverlay";
const Cw = {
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
}, Sh = He((e, { radius: t, size: n, yOffset: o, xOffset: r }) => ({ root: {
  "--modal-radius": t === void 0 ? void 0 : Tt(t),
  "--modal-size": Ye(n, "modal-size"),
  "--modal-y-offset": Je(o),
  "--modal-x-offset": Je(r)
} })), Es = ve((e) => {
  const t = ce("ModalRoot", Cw, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, yOffset: l, scrollAreaComponent: d, radius: f, fullScreen: p, centered: h, xOffset: v, __staticSelector: g, attributes: b, ...x } = t, w = Oe({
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
    varsResolver: Sh
  });
  return /* @__PURE__ */ a.jsx(kw, {
    value: {
      yOffset: l,
      scrollAreaComponent: d,
      getStyles: w,
      fullScreen: p
    },
    children: /* @__PURE__ */ a.jsx(Ep, {
      ...w("root"),
      "data-full-screen": p || void 0,
      "data-centered": h || void 0,
      "data-offset-scrollbars": d === wn.Autosize || void 0,
      unstyled: i,
      ...x
    })
  });
});
Es.classes = Gn;
Es.varsResolver = Sh;
Es.displayName = "@mantine/core/ModalRoot";
const kh = m.createContext(null);
function Ch({ children: e }) {
  const [t, n] = m.useState([]), [o, r] = m.useState(Oo("modal")), [s] = m.useState(() => /* @__PURE__ */ new WeakSet());
  return /* @__PURE__ */ a.jsx(kh, {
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
Ch.displayName = "@mantine/core/ModalStack";
const Pi = ve((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...i } = ce("ModalTitle", null, e), c = Ar();
  return /* @__PURE__ */ a.jsx(Ap, {
    ...c.getStyles("title", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...i
  });
});
Pi.classes = Gn;
Pi.displayName = "@mantine/core/ModalTitle";
const Nw = {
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
  const { title: t, withOverlay: n, overlayProps: o, withCloseButton: r, closeButtonProps: s, children: i, radius: c, opened: l, stackId: d, zIndex: f, ...p } = ce("Modal", Nw, e), h = m.use(kh), v = !!t || r, g = h && d ? {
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
  ]), /* @__PURE__ */ a.jsxs(Es, {
    radius: c,
    opened: l,
    zIndex: h && d ? h.getZIndex(d) : f,
    ...p,
    ...g,
    children: [n && /* @__PURE__ */ a.jsx(Ei, {
      visible: b,
      transitionProps: h && d ? { duration: 0 } : void 0,
      ...o
    }), /* @__PURE__ */ a.jsxs(Ci, {
      radius: c,
      __hidden: h && d && l ? d !== h.currentId : !1,
      children: [v && /* @__PURE__ */ a.jsxs(Ni, { children: [t && /* @__PURE__ */ a.jsx(Pi, { children: t }), r && /* @__PURE__ */ a.jsx(ki, { ...s })] }), /* @__PURE__ */ a.jsx(Si, { children: i })]
    })]
  });
});
ut.classes = Gn;
ut.displayName = "@mantine/core/Modal";
ut.Root = Es;
ut.Overlay = Ei;
ut.Content = Ci;
ut.Body = Si;
ut.Header = Ni;
ut.Title = Pi;
ut.CloseButton = ki;
ut.Stack = Ch;
function Ew(e, t) {
  const n = t.trim().toLowerCase();
  if (n === "") return;
  const o = Object.values(e).filter((r) => !r.disabled && r.label.trim().toLowerCase() === n);
  return o.length === 1 ? o[0] : void 0;
}
function Pw(e) {
  return "group" in e;
}
function Ul({ data: e }) {
  if (Pw(e)) {
    const r = e.items.map((s) => /* @__PURE__ */ a.jsx(Ul, { data: s }, s.value));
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
Ul.displayName = "@mantine/core/NativeSelectOption";
const Tw = {
  size: "sm",
  rightSectionPointerEvents: "none"
}, fo = ve((e) => {
  const { data: t, children: n, size: o, error: r, rightSection: s, unstyled: i, ...c } = ce([
    "Input",
    "InputWrapper",
    "NativeSelect"
  ], Tw, e), l = Vp(t).map((d, f) => /* @__PURE__ */ a.jsx(Ul, { data: d }, f));
  return /* @__PURE__ */ a.jsx(Bt, {
    component: "select",
    ...c,
    __staticSelector: "NativeSelect",
    size: o,
    pointer: !0,
    error: r,
    unstyled: i,
    rightSection: s || /* @__PURE__ */ a.jsx(Cs, {
      size: o,
      error: r,
      unstyled: i
    }),
    children: n || l
  });
});
fo.classes = Bt.classes;
fo.displayName = "@mantine/core/NativeSelect";
function Nh(e, t) {
  var n = {};
  for (var o in e)
    Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
var hr;
(function(e) {
  e.event = "event", e.props = "prop";
})(hr || (hr = {}));
function Qn() {
}
function Rw(e) {
  var t, n = void 0;
  return function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t && o.length === t.length && o.every(function(s, i) {
      return s === t[i];
    }) || (t = o, n = e.apply(void 0, o)), n;
  };
}
function rs(e) {
  return !!(e || "").match(/\d/);
}
function no(e) {
  return e == null;
}
function Iw(e) {
  return typeof e == "number" && isNaN(e);
}
function Eh(e) {
  return no(e) || Iw(e) || typeof e == "number" && !isFinite(e);
}
function Ph(e) {
  return e.replace(/[-[\]/{}()*+?.\\^$|]/g, "\\$&");
}
function Mw(e) {
  switch (e) {
    case "lakh":
      return /(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g;
    case "wan":
      return /(\d)(?=(\d{4})+(?!\d))/g;
    default:
      return /(\d)(?=(\d{3})+(?!\d))/g;
  }
}
function Aw(e, t, n) {
  var o = Mw(n), r = e.search(/[1-9]/);
  return r = r === -1 ? e.length : r, e.substring(0, r) + e.substring(r, e.length).replace(o, "$1" + t);
}
function du(e) {
  var t = m.useRef(e);
  t.current = e;
  var n = m.useRef(function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t.current.apply(t, o);
  });
  return n.current;
}
function Wl(e, t) {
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
function Dw(e) {
  if (!e)
    return e;
  var t = e[0] === "-";
  t && (e = e.substring(1, e.length));
  var n = e.split("."), o = n[0].replace(/^0+/, "") || "0", r = n[1] || "";
  return (t ? "-" : "") + o + (r ? "." + r : "");
}
function Th(e, t, n) {
  for (var o = "", r = n ? "0" : "", s = 0; s <= t - 1; s++)
    o += e[s] || r;
  return o;
}
function uu(e, t) {
  return Array(t + 1).join(e);
}
function Rh(e) {
  var t = e + "", n = t[0] === "-" ? "-" : "";
  n && (t = t.substring(1));
  var o = t.split(/[eE]/g), r = o[0], s = o[1];
  if (s = Number(s), !s)
    return n + r;
  r = r.replace(".", "");
  var i = 1 + s, c = r.length;
  return i < 0 ? r = "0." + uu("0", Math.abs(i)) + r : i >= c ? r = r + uu("0", i - c) : r = (r.substring(0, i) || "0") + "." + r.substring(i), n + r;
}
function fu(e, t, n) {
  if (["", "-"].indexOf(e) !== -1)
    return e;
  var o = (e.indexOf(".") !== -1 || n) && t, r = Wl(e), s = r.beforeDecimal, i = r.afterDecimal, c = r.hasNegation, l = parseFloat("0." + (i || "0")), d = i.length <= t ? "0." + i : l.toFixed(t), f = d.split("."), p = s;
  s && Number(f[0]) && (p = s.split("").reverse().reduce(function(b, x, w) {
    return b.length > w ? (Number(b[0]) + Number(x)).toString() + b.substring(1, b.length) : x + b;
  }, f[0]));
  var h = Th(f[1] || "", t, n), v = c ? "-" : "", g = o ? "." : "";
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
var Ih = Rw(function(e, t) {
  for (var n = 0, o = 0, r = e.length, s = t.length; e[n] === t[n] && n < r; )
    n++;
  for (; e[r - 1 - o] === t[s - 1 - o] && s - o > n && r - o > n; )
    o++;
  return {
    from: { start: n, end: r - o },
    to: { start: n, end: s - o }
  };
}), Lw = function(e, t) {
  var n = Math.min(e.selectionStart, t);
  return {
    from: { start: n, end: e.selectionEnd },
    to: { start: n, end: t }
  };
};
function zw(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function rc(e) {
  return Math.max(e.selectionStart, e.selectionEnd);
}
function Ow() {
  return typeof navigator < "u" && !(navigator.platform && /iPhone|iPod/.test(navigator.platform));
}
function $w(e) {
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
function Fw(e) {
  var t = e.currentValue, n = e.formattedValue, o = e.currentValueIndex, r = e.formattedValueIndex;
  return t[o] === n[r];
}
function _w(e, t, n, o, r, s, i) {
  i === void 0 && (i = Fw);
  var c = r.findIndex(function(k) {
    return k;
  }), l = e.slice(0, c);
  !t && !n.startsWith(l) && (t = l, n = l + n, o = o + l.length);
  for (var d = n.length, f = e.length, p = {}, h = new Array(d), v = 0; v < d; v++) {
    h[v] = -1;
    for (var g = 0, b = f; g < b; g++) {
      var x = i({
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
  var N = w === d || h[w] === -1 ? f : h[w];
  for (w = o - 1; w > 0 && h[w] === -1; )
    w--;
  var j = w === -1 || h[w] === -1 ? 0 : h[w] + 1;
  return j > N ? N : o - j < N - o ? j : N;
}
function pu(e, t, n, o) {
  var r = e.length;
  if (t = zw(t, 0, r), o === "left") {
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
function Bw(e) {
  for (var t = Array.from({ length: e.length + 1 }).map(function() {
    return !0;
  }), n = 0, o = t.length; n < o; n++)
    t[n] = !!(rs(e[n]) || rs(e[n - 1]));
  return t;
}
function Mh(e, t, n, o, r, s) {
  s === void 0 && (s = Qn);
  var i = du(function(g, b) {
    var x, w;
    return Eh(g) ? (w = "", x = "") : typeof g == "number" || b ? (w = typeof g == "number" ? Rh(g) : g, x = o(w)) : (w = r(g, void 0), x = o(w)), { formattedValue: x, numAsString: w };
  }), c = m.useState(function() {
    return i(no(e) ? t : e, n);
  }), l = c[0], d = c[1], f = du(function(g, b) {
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
      }, { event: void 0, source: hr.props });
    }
  }, []), [l, f];
}
function Vw(e) {
  return e.replace(/[^0-9]/g, "");
}
function Hw(e) {
  return e;
}
function qw(e) {
  var t = e.type;
  t === void 0 && (t = "text");
  var n = e.displayType;
  n === void 0 && (n = "input");
  var o = e.customInput, r = e.renderText, s = e.getInputRef, i = e.format;
  i === void 0 && (i = Hw);
  var c = e.removeFormatting;
  c === void 0 && (c = Vw);
  var l = e.defaultValue, d = e.valueIsNumericString, f = e.onValueChange, p = e.isAllowed, h = e.onChange;
  h === void 0 && (h = Qn);
  var v = e.onKeyDown;
  v === void 0 && (v = Qn);
  var g = e.onMouseUp;
  g === void 0 && (g = Qn);
  var b = e.onFocus;
  b === void 0 && (b = Qn);
  var x = e.onBlur;
  x === void 0 && (x = Qn);
  var w = e.value, N = e.getCaretBoundary;
  N === void 0 && (N = Bw);
  var j = e.isValidInputCharacter;
  j === void 0 && (j = rs);
  var k = e.isCharacterSame, T = Nh(e, ["type", "displayType", "customInput", "renderText", "getInputRef", "format", "removeFormatting", "defaultValue", "valueIsNumericString", "onValueChange", "isAllowed", "onChange", "onKeyDown", "onMouseUp", "onFocus", "onBlur", "value", "getCaretBoundary", "isValidInputCharacter", "isCharacterSame"]), A = Mh(w, l, !!d, i, c, f), L = A[0], C = L.formattedValue, M = L.numAsString, P = A[1], O = m.useRef(), D = m.useRef({ formattedValue: C, numAsString: M }), F = function(H, K) {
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
    return pu(H, K, N(H), ne);
  }, Y = function(H, K, ne) {
    var Pe = N(K), Le = _w(K, C, H, ne, Pe, j, k);
    return Le = pu(K, Le, Pe), Le;
  }, Q = function(H) {
    var K = H.formattedValue;
    K === void 0 && (K = "");
    var ne = H.input, Pe = H.source, Le = H.event, we = H.numAsString, ke;
    if (ne) {
      var st = H.inputValue || ne.value, _e = rc(ne);
      ne.value = K, ke = Y(st, K, _e), ke !== void 0 && G(ne, ke, K);
    }
    K !== C && F(B(K, we), { event: Le, source: Pe });
  };
  m.useEffect(function() {
    var H = D.current, K = H.formattedValue, ne = H.numAsString;
    (C !== K || M !== ne) && F(B(C, M), {
      event: void 0,
      source: hr.props
    });
  }, [C, M]);
  var ae = E.current ? rc(E.current) : void 0, re = typeof window < "u" ? m.useLayoutEffect : m.useEffect;
  re(function() {
    var H = E.current;
    if (C !== D.current.formattedValue && H) {
      var K = Y(D.current.formattedValue, C, ae);
      H.value = C, G(H, K, C);
    }
  }, [C]);
  var ue = function(H, K, ne) {
    var Pe = K.target, Le = O.current ? Lw(O.current, Pe.selectionEnd) : Ih(C, H), we = Object.assign(Object.assign({}, Le), { lastValue: C }), ke = c(H, we), st = $(ke);
    if (ke = c(st, void 0), p && !p(B(st, ke))) {
      var _e = K.target, Se = rc(_e), wt = Y(H, C, Se);
      return _e.value = C, G(_e, wt, C), !1;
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
    var K = H.target, ne = K.value, Pe = ue(ne, H, hr.event);
    Pe && h(H), O.current = void 0;
  }, te = function(H) {
    var K = H.target, ne = H.key, Pe = K.selectionStart, Le = K.selectionEnd, we = K.value;
    we === void 0 && (we = "");
    var ke;
    ne === "ArrowLeft" || ne === "Backspace" ? ke = Math.max(Pe - 1, 0) : ne === "ArrowRight" ? ke = Math.min(Pe + 1, we.length) : ne === "Delete" && (ke = Pe);
    var st = 0;
    ne === "Delete" && Pe === Le && (st = 1);
    var _e = ne === "ArrowLeft" || ne === "ArrowRight";
    if (ke === void 0 || Pe !== Le && !_e) {
      v(H), fe(K, st);
      return;
    }
    var Se = ke;
    if (_e) {
      var wt = ne === "ArrowLeft" ? "left" : "right";
      Se = z(we, ke, wt), Se !== ke && H.preventDefault();
    } else ne === "Delete" && !j(we[ke]) ? Se = z(we, ke, "right") : ne === "Backspace" && !j(we[ke]) && (Se = z(we, ke, "left"));
    Se !== ke && G(K, Se, we), v(H), fe(K, st);
  }, W = function(H) {
    var K = H.target, ne = function() {
      var Pe = K.selectionStart, Le = K.selectionEnd, we = K.value;
      if (we === void 0 && (we = ""), Pe === Le) {
        var ke = z(we, Pe);
        ke !== Pe && G(K, ke, we);
      }
    };
    ne(), requestAnimationFrame(function() {
      ne();
    }), g(H), fe(K);
  }, le = function(H) {
    H.persist && H.persist();
    var K = H.target, ne = H.currentTarget;
    E.current = K, I.current.focusTimeout = setTimeout(function() {
      var Pe = K.selectionStart, Le = K.selectionEnd, we = K.value;
      we === void 0 && (we = "");
      var ke = z(we, Pe);
      ke !== Pe && !(Pe === 0 && Le === we.length) && G(K, ke, we), b(Object.assign(Object.assign({}, H), { currentTarget: ne }));
    }, 0);
  }, pe = function(H) {
    E.current = null, clearTimeout(I.current.focusTimeout), clearTimeout(I.current.setCaretTimeout), x(H);
  }, me = V && Ow() ? "numeric" : void 0, ee = Object.assign({ inputMode: me }, T, {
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
function hu(e, t) {
  var n = t.decimalScale, o = t.fixedDecimalScale, r = t.prefix;
  r === void 0 && (r = "");
  var s = t.suffix;
  s === void 0 && (s = "");
  var i = t.allowNegative, c = t.thousandsGroupStyle;
  if (c === void 0 && (c = "thousand"), e === "" || e === "-")
    return e;
  var l = Ti(t), d = l.thousandSeparator, f = l.decimalSeparator, p = n !== 0 && e.indexOf(".") !== -1 || n && o, h = Wl(e, i), v = h.beforeDecimal, g = h.afterDecimal, b = h.addNegation;
  return n !== void 0 && (g = Th(g, n, !!o)), d && (v = Aw(v, d, c)), r && (v = r + v), s && (g = g + s), b && (v = "-" + v), e = v + (p && f || "") + g, e;
}
function Ti(e) {
  var t = e.decimalSeparator;
  t === void 0 && (t = ".");
  var n = e.thousandSeparator, o = e.allowedDecimalSeparators;
  return n === !0 && (n = ","), o || (o = [t, "."]), {
    decimalSeparator: t,
    thousandSeparator: n,
    allowedDecimalSeparators: o
  };
}
function Uw(e, t) {
  e === void 0 && (e = "");
  var n = new RegExp("(-)"), o = new RegExp("(-)(.)*(-)"), r = n.test(e), s = o.test(e);
  return e = e.replace(/-/g, ""), r && !s && t && (e = "-" + e), e;
}
function Ww(e, t) {
  return new RegExp("(^-)|[0-9]|" + Ph(e), "g");
}
function Kw(e, t, n) {
  return e === "" ? !0 : !t?.match(/\d/) && !n?.match(/\d/) && typeof e == "string" && !isNaN(Number(e));
}
function Gw(e, t, n) {
  var o;
  t === void 0 && (t = $w(e));
  var r = n.allowNegative, s = n.prefix;
  s === void 0 && (s = "");
  var i = n.suffix;
  i === void 0 && (i = "");
  var c = n.decimalScale, l = t.from, d = t.to, f = d.start, p = d.end, h = Ti(n), v = h.allowedDecimalSeparators, g = h.decimalSeparator, b = e[p] === g;
  if (rs(e) && (e === s || e === i) && t.lastValue === "")
    return e;
  if (p - f === 1 && v.indexOf(e[f]) !== -1) {
    var x = c === 0 ? "" : g;
    e = e.substring(0, f) + x + e.substring(f + 1, e.length);
  }
  var w = function(E, I, $) {
    var B = !1, G = !1;
    s.startsWith("-") ? B = !1 : E.startsWith("--") ? (B = !1, G = !0) : i.startsWith("-") && E.length === i.length ? B = !1 : E[0] === "-" && (B = !0);
    var z = B ? 1 : 0;
    return G && (z = 2), z && (E = E.substring(z), I -= z, $ -= z), { value: E, start: I, end: $, hasNegation: B };
  }, N = w(e, f, p), j = N.hasNegation;
  o = N, e = o.value, f = o.start, p = o.end;
  var k = w(t.lastValue, l.start, l.end), T = k.start, A = k.end, L = k.value, C = e.substring(f, p);
  e.length && L.length && (T > L.length - i.length || A < s.length) && !(C && i.startsWith(C)) && (e = L);
  var M = 0;
  e.startsWith(s) ? M += s.length : f < s.length && (M = f), e = e.substring(M), p -= M;
  var P = e.length, O = e.length - i.length;
  e.endsWith(i) ? P = O : (p > O || p > e.length - i.length) && (P = p), e = e.substring(0, P), e = Uw(j ? "-" + e : e, r), e = (e.match(Ww(g)) || []).join("");
  var D = e.indexOf(g);
  e = e.replace(new RegExp(Ph(g), "g"), function(E, I) {
    return I === D ? "." : "";
  });
  var F = Wl(e, r), _ = F.beforeDecimal, V = F.afterDecimal, R = F.addNegation;
  return d.end - d.start < l.end - l.start && _ === "" && b && !parseFloat(V) && (e = R ? "-" : ""), e;
}
function Yw(e, t) {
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
function Xw(e) {
  var t = Ti(e), n = t.thousandSeparator, o = t.decimalSeparator, r = e.prefix;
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
function Jw(e) {
  e = Xw(e), e.decimalSeparator, e.allowedDecimalSeparators, e.thousandsGroupStyle;
  var t = e.suffix, n = e.allowNegative, o = e.allowLeadingZeros, r = e.onKeyDown;
  r === void 0 && (r = Qn);
  var s = e.onBlur;
  s === void 0 && (s = Qn);
  var i = e.thousandSeparator, c = e.decimalScale, l = e.fixedDecimalScale, d = e.prefix;
  d === void 0 && (d = "");
  var f = e.defaultValue, p = e.value, h = e.valueIsNumericString, v = e.onValueChange, g = Nh(e, ["decimalSeparator", "allowedDecimalSeparators", "thousandsGroupStyle", "suffix", "allowNegative", "allowLeadingZeros", "onKeyDown", "onBlur", "thousandSeparator", "decimalScale", "fixedDecimalScale", "prefix", "defaultValue", "value", "valueIsNumericString", "onValueChange"]), b = Ti(e), x = b.decimalSeparator, w = b.allowedDecimalSeparators, N = function(R) {
    return hu(R, e);
  }, j = function(R, E) {
    return Gw(R, E, e);
  }, k = no(p) ? f : p, T = h ?? Kw(k, d, t);
  no(p) ? no(f) || (T = T || typeof f == "number") : T = T || typeof p == "number";
  var A = function(R) {
    return Eh(R) ? R : (typeof R == "number" && (R = Rh(R)), T && typeof c == "number" ? fu(R, c, !!l) : R);
  }, L = Mh(A(p), A(f), !!T, N, j, v), C = L[0], M = C.numAsString, P = C.formattedValue, O = L[1], D = function(R) {
    var E = R.target, I = R.key, $ = E.selectionStart, B = E.selectionEnd, G = E.value;
    if (G === void 0 && (G = ""), (I === "Backspace" || I === "Delete") && B < d.length && G !== "-") {
      R.preventDefault();
      return;
    }
    if ($ !== B) {
      r(R);
      return;
    }
    I === "Backspace" && G[0] === "-" && $ === d.length + 1 && n && So(E, 1), c && l && (I === "Backspace" && G[$ - 1] === x ? (So(E, $ - 1), R.preventDefault()) : I === "Delete" && G[$] === x && R.preventDefault()), w?.includes(I) && G[$] === x && So(E, $ + 1);
    var z = i === !0 ? "," : i;
    I === "Backspace" && G[$ - 1] === z && So(E, $ - 1), I === "Delete" && G[$] === z && So(E, $ + 1), r(R);
  }, F = function(R) {
    var E = M;
    if (E.match(/\d/g) || (E = ""), o || (E = Dw(E)), l && c && (E = fu(E, c, l)), E !== M) {
      var I = hu(E, e);
      O({
        formattedValue: I,
        value: E,
        floatValue: parseFloat(E)
      }, {
        event: R,
        source: hr.event
      });
    }
    s(R);
  }, _ = function(R) {
    return R === x ? !0 : rs(R);
  }, V = function(R) {
    var E = R.currentValue, I = R.lastValue, $ = R.formattedValue, B = R.currentValueIndex, G = R.formattedValueIndex, z = E[B], Y = $[G], Q = Ih(I, E), ae = Q.to, re = function(ue) {
      return j(ue).indexOf(".") + d.length;
    };
    return p === 0 && l && c && E[ae.start] === x && re(E) < B && re($) > G ? !1 : B >= ae.start && B < ae.end && w && w.includes(z) && Y === x ? !0 : z === Y;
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
      return Yw(R, e);
    },
    onKeyDown: D,
    onBlur: F
  });
}
function Zw(e) {
  var t = Jw(e);
  return er.createElement(qw, Object.assign({}, t));
}
function mu(e, t) {
  return /\d/.test(e) || e === t;
}
function Qw(e, t, n, o) {
  let r = 0;
  for (let s = 0; s < t && s < e.length; s += 1) mu(e[s], o) && (r += 1);
  if (r === 0) return Math.min(t, n.length);
  for (let s = 0; s < n.length; s += 1) if (mu(n[s], o) && (r -= 1, r === 0))
    return s + 1;
  return n.length;
}
function e0(e, t) {
  let n = 0;
  for (; t + n < e.length && /\d/.test(e[t + n]); ) n += 1;
  return n;
}
function t0(e, { decimalSeparator: t, thousandSeparator: n, allowedDecimalSeparators: o, thousandsGroupStyle: r }) {
  const s = new Set([...o, t].filter((v) => v.length === 1)), i = e.split(""), c = i.reduce((v, g, b) => (s.has(g) && v.push(b), v), []);
  if (c.length === 0) return e;
  const l = c[c.length - 1], d = i[l], f = c.filter((v) => i[v] === d).length, p = r === "wan" ? 4 : 3;
  let h = -1;
  return f === 1 && (d === t ? h = l : d === n ? h = e0(e, l + 1) === p ? -1 : l : h = l), i.map((v, g) => g === h ? t : s.has(v) && v !== n ? "" : v).join("");
}
function gu({ direction: e, style: t, ...n }) {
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
var Mc = {
  root: "m_e2f5cd4e",
  controls: "m_95e17d22",
  control: "m_80b4b171"
};
const n0 = /^(0\.0*|-0(\.0*)?)$/, vu = /^-?0\d+(\.\d+)?\.?$/, o0 = /\.\d*0$/, Ah = /^-?\d+\.$/;
function Ac(e) {
  return typeof e == "string" && e !== "" && !Number.isNaN(Number(e));
}
function sc(e) {
  return typeof e == "bigint";
}
function ac(e) {
  return typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : e === "" || Ac(e) && Number(e) < Number.MAX_SAFE_INTEGER;
}
function Dh(e, t) {
  return e === "" || e === "-" || !t && e.startsWith("-") ? !1 : /^-?\d+$/.test(e);
}
function ic(e, t) {
  return typeof e == "bigint" ? !0 : e === "" || Dh(e, t);
}
function Wr(e) {
  if (!/^-?\d+$/.test(e)) return null;
  try {
    return BigInt(e);
  } catch {
    return null;
  }
}
function Js(e) {
  if (typeof e == "bigint") return e;
  if (typeof e == "number" && Number.isFinite(e) && Number.isInteger(e)) return BigInt(e);
}
function fa(e, t, n) {
  return t !== void 0 && e < t ? t : n !== void 0 && e > n ? n : e;
}
function r0(e) {
  return e.toString().replace(".", "").length;
}
function s0(e, t) {
  return (typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : !Number.isNaN(Number(e))) && !Number.isNaN(e) && r0(t) < 14 && t !== "";
}
function a0(e, t, n) {
  return e === void 0 ? !0 : (t === void 0 || e >= t) && (n === void 0 || e <= n);
}
const cc = {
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
}, Lh = He((e, { size: t }) => ({ controls: { "--ni-chevron-size": Ye(t, "ni-chevron-size") } }));
function bu(e, t) {
  return t ? `${e}.` : e;
}
function i0(e, t) {
  const n = Ah.test(e), o = t.trim ? e.replace(/^0+(?=\d)/, "") : e, r = parseFloat(o);
  if (Number.isNaN(r)) return o;
  if (!t.clamp) return t.trim ? bu(r, n) : e;
  const s = r > Number.MAX_SAFE_INTEGER && t.max !== void 0 ? t.max : so(r, t.min, t.max);
  return !t.trim && s === r ? e : bu(s, n);
}
function c0(e, t) {
  if (e === "" || e === "-") return e;
  const n = Wr(e);
  return n === null ? e : t.clampBehavior === "blur" ? fa(n, t.min, t.max) : n;
}
const mr = go((e) => {
  const t = ce([
    "Input",
    "InputWrapper",
    "NumberInput"
  ], cc, e), { className: n, classNames: o, styles: r, unstyled: s, vars: i, onChange: c, onValueChange: l, value: d, defaultValue: f, max: p, min: h, step: v, hideControls: g, rightSection: b, isAllowed: x, clampBehavior: w, onBlur: N, allowDecimal: j, decimalScale: k, onKeyDown: T, onKeyDownCapture: A, handlersRef: L, startValue: C, disabled: M, rightSectionPointerEvents: P, allowNegative: O, readOnly: D, size: F, rightSectionWidth: _, stepHoldInterval: V, stepHoldDelay: R, allowLeadingZeros: E, withKeyboardEvents: I, trimLeadingZeroesOnBlur: $, allowedDecimalSeparators: B, selectAllOnFocus: G, onMinReached: z, onMaxReached: Y, onFocus: Q, attributes: ae, ref: re, ...ue } = t, fe = O ?? !0, Ne = E ?? !0, te = Oe({
    name: "NumberInput",
    classes: Mc,
    props: t,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: ae,
    vars: i,
    varsResolver: Lh
  }), { resolvedClassNames: W, resolvedStyles: le } = di({
    classNames: o,
    styles: r,
    props: t
  }), pe = m.useRef(sc(d) || sc(f) ? "bigint" : "number");
  sc(d) ? pe.current = "bigint" : typeof d == "number" && (pe.current = "number");
  const me = pe.current === "bigint", [ee, U] = vt({
    value: d,
    defaultValue: f,
    finalValue: "",
    onChange: c
  }), H = R !== void 0 && V !== void 0, K = m.useRef(null), ne = m.useRef(null), Pe = m.useRef(0), Le = typeof h == "number" ? h : void 0, we = typeof p == "number" ? p : void 0, ke = typeof v == "number" ? v : cc.step, st = typeof C == "number" ? C : cc.startValue, _e = Js(h), Se = Js(p), wt = Js(v) ?? BigInt(1), $e = Js(C) ?? BigInt(0), Qe = (J) => !Dh(J, fe) || Ne && vu.test(J) ? J : Wr(J) ?? J, pn = (J) => {
    const de = Number(J);
    return Number.isSafeInteger(de) ? de : void 0;
  }, Rt = (J, de) => {
    de.source === "event" && U(me ? Qe(J.value) : s0(J.floatValue, J.value) && !n0.test(J.value) && !(Ne && vu.test(J.value)) && !o0.test(J.value) && !Ah.test(J.value) ? J.floatValue : J.value), l?.(J, de);
  }, tn = (J) => {
    const de = String(J).match(/(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/);
    return de ? Math.max(0, (de[1] ? de[1].length : 0) - (de[2] ? +de[2] : 0)) : 0;
  }, It = (J) => {
    K.current && typeof J < "u" && K.current.setSelectionRange(J, J);
  }, Yn = m.useRef(Sc);
  Yn.current = () => {
    if (me) {
      if (!ic(ee, fe)) return;
      let Xe;
      const qe = ee;
      if (typeof qe == "bigint") {
        const Ge = qe + wt;
        Se !== void 0 && Ge > Se && Y?.(), Xe = Se !== void 0 && Ge > Se ? Se : Ge;
      } else if (typeof qe == "string" && qe !== "") {
        const Ge = Wr(qe);
        if (Ge === null) return;
        const Mt = Ge + wt;
        Se !== void 0 && Mt > Se && Y?.(), Xe = Se !== void 0 && Mt > Se ? Se : Mt;
      } else Xe = fa($e, _e, Se);
      const Te = Xe.toString();
      U(Xe), l?.({
        floatValue: pn(Xe),
        formattedValue: Te,
        value: Te
      }, { source: "increment" }), setTimeout(() => It(K.current?.value.length), 0);
      return;
    }
    if (!ac(ee)) return;
    let J;
    const de = tn(ee), ft = tn(ke), qt = Math.max(de, ft), Ae = 10 ** qt;
    if (!Ac(ee) && (typeof ee != "number" || Number.isNaN(ee))) J = so(st, Le, we);
    else if (we !== void 0) {
      const Xe = (Math.round(Number(ee) * Ae) + Math.round(ke * Ae)) / Ae;
      Xe > we && Y?.(), J = Xe <= we ? Xe : we;
    } else J = (Math.round(Number(ee) * Ae) + Math.round(ke * Ae)) / Ae;
    const Be = J.toFixed(qt);
    U(parseFloat(Be)), l?.({
      floatValue: parseFloat(Be),
      formattedValue: Be,
      value: Be
    }, { source: "increment" }), setTimeout(() => It(K.current?.value.length), 0);
  };
  const Xn = m.useRef(Sc);
  Xn.current = () => {
    if (me) {
      if (!ic(ee, fe)) return;
      let qe;
      const Te = _e !== void 0 ? _e : fe ? void 0 : BigInt(0), Ge = ee;
      if (typeof Ge == "bigint") {
        const nn = Ge - wt;
        Te !== void 0 && nn < Te && z?.(), qe = Te !== void 0 && nn < Te ? Te : nn;
      } else if (typeof Ge == "string" && Ge !== "") {
        const nn = Wr(Ge);
        if (nn === null) return;
        const Wo = nn - wt;
        Te !== void 0 && Wo < Te && z?.(), qe = Te !== void 0 && Wo < Te ? Te : Wo;
      } else qe = fa($e, Te, Se);
      const Mt = qe.toString();
      U(qe), l?.({
        floatValue: pn(qe),
        formattedValue: Mt,
        value: Mt
      }, { source: "decrement" }), setTimeout(() => It(K.current?.value.length), 0);
      return;
    }
    if (!ac(ee)) return;
    let J;
    const de = Le !== void 0 ? Le : fe ? Number.MIN_SAFE_INTEGER : 0, ft = tn(ee), qt = tn(ke), Ae = Math.max(ft, qt), Be = 10 ** Ae;
    if (!Ac(ee) && typeof ee != "number" || Number.isNaN(ee)) J = so(st, de, we);
    else {
      const qe = (Math.round(Number(ee) * Be) - Math.round(ke * Be)) / Be;
      de !== void 0 && qe < de && z?.(), J = de !== void 0 && qe < de ? de : qe;
    }
    const Xe = J.toFixed(Ae);
    U(parseFloat(Xe)), l?.({
      floatValue: parseFloat(Xe),
      formattedValue: Xe,
      value: Xe
    }, { source: "decrement" }), setTimeout(() => It(K.current?.value.length), 0);
  };
  const at = (J) => {
    const de = J.clipboardData.getData("text"), ft = ue.decimalSeparator || ".", qt = ue.thousandSeparator === !0 ? "," : ue.thousandSeparator === !1 ? void 0 : ue.thousandSeparator, Ae = t0(de, {
      decimalSeparator: ft,
      thousandSeparator: qt,
      allowedDecimalSeparators: B || [".", ","],
      thousandsGroupStyle: ue.thousandsGroupStyle
    });
    if (Ae !== de) {
      J.preventDefault();
      const Be = K.current;
      if (Be) {
        const Xe = Be.selectionStart ?? 0, qe = Be.selectionEnd ?? 0, Te = Be.value, Ge = Te.substring(0, Xe) + Ae + Te.substring(qe);
        Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set?.call(Be, Ge), Be.dispatchEvent(new Event("change", { bubbles: !0 }));
        const Mt = Xe + Ae.length;
        setTimeout(() => It(Qw(Ge, Mt, Be.value, ft)), 0);
      }
    }
    ue.onPaste?.(J);
  }, Ht = (J) => {
    T?.(J), !(D || !I) && (J.key === "ArrowUp" && (J.preventDefault(), Yn.current?.()), J.key === "ArrowDown" && (J.preventDefault(), Xn.current?.()));
  }, wo = (J) => {
    if (A?.(J), J.key === "Backspace") {
      const de = K.current;
      de && de.selectionStart === 0 && de.selectionStart === de.selectionEnd && (J.preventDefault(), window.setTimeout(() => It(0), 0));
    }
  }, Uo = (J) => {
    G && window.setTimeout(() => K.current?.select(), 0), Q?.(J);
  }, jo = (J) => {
    let de = ee;
    me ? (w === "blur" && typeof de == "bigint" && (de = fa(de, _e, Se)), $ && typeof de == "string" && (de = c0(de, {
      min: _e,
      max: Se,
      clampBehavior: w
    }))) : typeof de == "number" ? w === "blur" && (de = so(de, Le, we)) : typeof de == "string" && (de = i0(de, {
      min: Le,
      max: we,
      trim: !!$ && tn(de) < 15,
      clamp: w === "blur"
    })), ee !== de && U(de), N?.(J);
  };
  Nf(L, {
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
      disabled: M || typeof ee == "number" && we !== void 0 && ee >= we || typeof ee == "bigint" && Se !== void 0 && ee >= Se,
      mod: { direction: "up" },
      onMouseDown: (J) => J.preventDefault(),
      onPointerDown: (J) => {
        be(J, !0);
      },
      onPointerUp: Fe,
      onPointerLeave: Fe,
      children: /* @__PURE__ */ a.jsx(gu, { direction: "up" })
    }), /* @__PURE__ */ a.jsx(bn, {
      ...te("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: M || typeof ee == "number" && Le !== void 0 && ee <= Le || typeof ee == "bigint" && _e !== void 0 && ee <= _e,
      mod: { direction: "down" },
      onMouseDown: (J) => J.preventDefault(),
      onPointerDown: (J) => {
        be(J, !1);
      },
      onPointerUp: Fe,
      onPointerLeave: Fe,
      children: /* @__PURE__ */ a.jsx(gu, { direction: "down" })
    })]
  });
  return /* @__PURE__ */ a.jsx(Bt, {
    component: Zw,
    allowNegative: O,
    className: Vn(Mc.root, n),
    size: F,
    ...ue,
    inputMode: me ? "numeric" : "decimal",
    readOnly: D,
    disabled: M,
    value: typeof ee == "bigint" ? ee.toString() : ee,
    getInputRef: rt(re, K),
    onValueChange: Rt,
    rightSection: g || D || !(me ? ic(ee, fe) : ac(ee)) ? b : b || kn,
    classNames: W,
    styles: le,
    unstyled: s,
    __staticSelector: "NumberInput",
    decimalScale: me ? 0 : j ? k : 0,
    onPaste: at,
    onFocus: Uo,
    onKeyDown: Ht,
    onKeyDownCapture: wo,
    rightSectionPointerEvents: P ?? (M ? "none" : void 0),
    rightSectionWidth: _ ?? `var(--ni-right-section-width-${F || "sm"})`,
    allowLeadingZeros: E,
    allowedDecimalSeparators: B,
    onBlur: jo,
    attributes: ae,
    isAllowed: (J) => {
      if (!(!x || x(J))) return !1;
      if (w !== "strict") return !0;
      if (!me) return a0(J.floatValue, Le, we);
      if (J.value === "" || J.value === "-") return !0;
      const de = Wr(J.value);
      return de === null ? !0 : (_e === void 0 || de >= _e) && (Se === void 0 || de <= Se);
    }
  });
});
mr.classes = {
  ...Bt.classes,
  ...Mc
};
mr.varsResolver = Lh;
mr.displayName = "@mantine/core/NumberInput";
const Kl = m.createContext(null), Gl = go(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: i, name: c, readOnly: l, disabled: d, ...f } = ce("RadioGroup", null, e), p = Jt(c), [h, v] = vt({
    value: t,
    defaultValue: n,
    finalValue: "",
    onChange: o
  }), g = (b) => !l && v(typeof b == "string" ? b : b.currentTarget.value);
  return /* @__PURE__ */ a.jsx(Kl, {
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
      children: /* @__PURE__ */ a.jsx(Jp, {
        role: "radiogroup",
        children: i
      })
    })
  });
}));
Gl.classes = Gt.Wrapper.classes;
Gl.displayName = "@mantine/core/RadioGroup";
var zh = { card: "m_9dc8ae12" };
const Oh = m.createContext(null), l0 = { withBorder: !0 }, $h = He((e, { radius: t }) => ({ card: { "--card-radius": Tt(t) } })), Ri = ve((e) => {
  const t = ce("RadioCard", l0, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, checked: l, mod: d, withBorder: f, value: p, onClick: h, name: v, onKeyDown: g, attributes: b, ...x } = t, w = Oe({
    name: "RadioCard",
    classes: zh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: b,
    vars: c,
    varsResolver: $h,
    rootSelector: "card"
  }), { dir: N } = Qa(), j = m.use(Kl), k = typeof l == "boolean" ? l : j?.value === p || !1, T = v || j?.name, A = (L) => {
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
  return /* @__PURE__ */ a.jsx(Oh, {
    value: { checked: k },
    children: /* @__PURE__ */ a.jsx(bn, {
      mod: [{
        "with-border": f,
        checked: k
      }, d],
      ...w("card"),
      ...x,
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
Ri.displayName = "@mantine/core/RadioCard";
Ri.classes = zh;
Ri.varsResolver = $h;
var Fh = {
  indicator: "m_717d7ff6",
  icon: "m_3e4da632",
  "indicator--outline": "m_2980836c"
};
const d0 = { icon: Ef }, _h = He((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: i }) => {
  const c = li({
    color: n || e.primaryColor,
    theme: e
  }), l = c.isThemeColor && c.shade === void 0 ? `var(--mantine-color-${c.color}-outline)` : c.color;
  return { indicator: {
    "--radio-size": Ye(o, "radio-size"),
    "--radio-radius": t === void 0 ? void 0 : Tt(t),
    "--radio-color": s === "outline" ? l : pt(n, e),
    "--radio-icon-size": typeof o == "number" ? `calc(${Ye(o, "radio-size")} * 0.4)` : Ye(o, "radio-icon-size"),
    "--radio-icon-color": r ? pt(r, e) : js(i, e) ? Rr({
      color: n,
      theme: e,
      autoContrast: i
    }) : void 0
  } };
}), Ii = ve((e) => {
  const t = ce("RadioIndicator", d0, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, icon: l, radius: d, color: f, iconColor: p, autoContrast: h, checked: v, mod: g, variant: b, disabled: x, attributes: w, ...N } = t, j = Oe({
    name: "RadioIndicator",
    classes: Fh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: w,
    vars: c,
    varsResolver: _h,
    rootSelector: "indicator"
  }), k = m.use(Oh), T = typeof v == "boolean" ? v : k?.checked || !1;
  return /* @__PURE__ */ a.jsx(se, {
    ...j("indicator", { variant: b }),
    variant: b,
    mod: [{
      checked: T,
      disabled: x
    }, g],
    ...N,
    children: /* @__PURE__ */ a.jsx(l, { ...j("icon") })
  });
});
Ii.displayName = "@mantine/core/RadioIndicator";
Ii.classes = Fh;
Ii.varsResolver = _h;
var Bh = {
  root: "m_f3f1af94",
  inner: "m_89c4f5e4",
  icon: "m_f3ed6b2b",
  radio: "m_8a3dbb89",
  "radio--outline": "m_1bfe9d39"
};
const u0 = {
  labelPosition: "right",
  withErrorStyles: !0
}, Vh = He((e, { size: t, radius: n, color: o, iconColor: r, variant: s, autoContrast: i }) => {
  const c = li({
    color: o || e.primaryColor,
    theme: e
  }), l = c.isThemeColor && c.shade === void 0 ? `var(--mantine-color-${c.color}-outline)` : c.color;
  return { root: {
    "--radio-size": Ye(t, "radio-size"),
    "--radio-radius": n === void 0 ? void 0 : Tt(n),
    "--radio-color": s === "outline" ? l : pt(o, e),
    "--radio-icon-color": r ? pt(r, e) : js(i, e) ? Rr({
      color: o,
      theme: e,
      autoContrast: i
    }) : void 0,
    "--radio-icon-size": Ye(t, "radio-icon-size")
  } };
}), po = ve((e) => {
  const t = ce("Radio", u0, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, id: l, size: d, label: f, labelPosition: p, description: h, error: v, radius: g, color: b, variant: x, disabled: w, wrapperProps: N, icon: j = Ef, rootRef: k, iconColor: T, onChange: A, mod: L, attributes: C, withErrorStyles: M, checked: P, ...O } = t, D = Oe({
    name: "Radio",
    classes: Bh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: C,
    vars: c,
    varsResolver: Vh
  }), F = m.use(Kl), _ = F?.size ?? d, V = t.size ? d : _, { styleProps: R, rest: E } = Qf(O), I = Jt(l), $ = [
    h ? `${I}-description` : void 0,
    v && typeof v != "boolean" ? `${I}-error` : void 0,
    E["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, B = F ? F.value === E.value : void 0, G = {
    checked: B ?? P,
    name: E.name ?? F?.name,
    onChange: (z) => {
      F?.onChange(z), A?.(z);
    },
    disabled: F?.disabled ?? w
  };
  return /* @__PURE__ */ a.jsx(Bl, {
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
    variant: x,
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
          variant: x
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
po.classes = Bh;
po.varsResolver = Vh;
po.displayName = "@mantine/core/Radio";
po.Group = Gl;
po.Card = Ri;
po.Indicator = Ii;
function f0({ offset: e, position: t, defaultOpened: n }) {
  const [o, r] = m.useState(n), s = m.useRef(null), { x: i, y: c, elements: l, refs: d, update: f, placement: p } = Pf({
    placement: t,
    middleware: [Tf({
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
      const x = vv(d.floating.current);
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
    x: i,
    y: c,
    opened: o,
    setOpened: r,
    boundaryRef: s,
    floating: d.setFloating
  };
}
var Mi = {
  tooltip: "m_1b3c8819",
  arrow: "m_f898399f"
};
const p0 = {
  refProp: "ref",
  withinPortal: !0,
  offset: 10,
  position: "right",
  zIndex: Oo("popover")
}, Hh = He((e, { radius: t, color: n }) => ({ tooltip: {
  "--tooltip-radius": t === void 0 ? void 0 : Tt(t),
  "--tooltip-bg": n ? pt(n, e) : void 0,
  "--tooltip-color": n ? "var(--mantine-color-white)" : void 0
} })), Ai = ve((e) => {
  const t = ce("TooltipFloating", p0, e), { children: n, refProp: o, withinPortal: r, style: s, className: i, classNames: c, styles: l, unstyled: d, radius: f, color: p, label: h, offset: v, position: g, multiline: b, zIndex: x, disabled: w, defaultOpened: N, variant: j, vars: k, portalProps: T, attributes: A, ref: L, ...C } = t, M = Fo(), P = Oe({
    name: "TooltipFloating",
    props: t,
    classes: Mi,
    className: i,
    style: s,
    classNames: c,
    styles: l,
    unstyled: d,
    attributes: A,
    rootSelector: "tooltip",
    vars: k,
    varsResolver: Hh
  }), { handleMouseMove: O, x: D, y: F, opened: _, boundaryRef: V, floating: R, setOpened: E } = f0({
    offset: v,
    position: g,
    defaultOpened: N
  }), I = ei(n);
  if (!I) throw new Error("[@mantine/core] Tooltip.Floating component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const $ = rt(V, ll(I), L), B = I.props, G = (Y) => {
    B.onMouseEnter?.(Y), O(Y), E(!0);
  }, z = (Y) => {
    B.onMouseLeave?.(Y), E(!1);
  };
  return /* @__PURE__ */ a.jsxs(a.Fragment, { children: [/* @__PURE__ */ a.jsx(ka, {
    ...T,
    withinPortal: r,
    children: /* @__PURE__ */ a.jsx(se, {
      ...C,
      ...P("tooltip", { style: {
        ...La(s, M),
        zIndex: x,
        display: !w && _ ? "block" : "none",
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
Ai.classes = Mi;
Ai.varsResolver = Hh;
Ai.displayName = "@mantine/core/TooltipFloating";
const qh = m.createContext({ withinGroup: !1 }), h0 = {
  openDelay: 0,
  closeDelay: 0
};
function Yl(e) {
  const { openDelay: t, closeDelay: n, children: o } = ce("TooltipGroup", h0, e);
  return /* @__PURE__ */ a.jsx(qh, {
    value: { withinGroup: !0 },
    children: /* @__PURE__ */ a.jsx(bv, {
      delay: {
        open: t,
        close: n
      },
      children: o
    })
  });
}
Yl.displayName = "@mantine/core/TooltipGroup";
Yl.extend = (e) => e;
function m0(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function g0(e) {
  const t = m0(e.middlewares), n = [Nv(e.offset)];
  return t.shift && n.push(Tf(typeof t.shift == "boolean" ? { padding: 8 } : {
    padding: 8,
    ...t.shift
  })), t.flip && n.push(typeof t.flip == "boolean" ? Dd() : Dd(t.flip)), n.push(Ev({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), t.inline ? n.push(typeof t.inline == "boolean" ? Ji() : Ji(t.inline)) : e.inline && n.push(Ji()), n;
}
function v0(e) {
  const [t, n] = m.useState(e.defaultOpened), o = typeof e.opened == "boolean" ? e.opened : t, r = m.use(qh).withinGroup, s = Jt(), i = m.useCallback((T) => {
    n(T), T && x(s);
  }, [s]), { x: c, y: l, context: d, refs: f, placement: p, middlewareData: { arrow: { x: h, y: v } = {} } } = Pf({
    strategy: e.strategy,
    placement: e.position,
    open: o,
    onOpenChange: i,
    middleware: g0(e),
    whileElementsMounted: Pv
  }), { delay: g, currentId: b, setCurrentId: x } = yv(d, { id: s }), { getReferenceProps: w, getFloatingProps: N } = xv([
    wv(d, {
      enabled: e.events?.hover,
      delay: r ? g : {
        open: e.openDelay,
        close: e.closeDelay
      },
      mouseOnly: !e.events?.touch,
      handleClose: e.interactive ? jv() : null
    }),
    Sv(d, {
      enabled: e.events?.focus,
      visibleOnly: !0
    }),
    kv(d, { role: "tooltip" }),
    Cv(d, { enabled: typeof e.opened > "u" })
  ]), j = m.useRef(p);
  ii(() => {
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
    getReferenceProps: w,
    isGroupPhase: k,
    opened: o,
    placement: p
  };
}
const b0 = {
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
}, Uh = He((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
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
  const t = ce("Tooltip", b0, e), { children: n, position: o, refProp: r, label: s, openDelay: i, closeDelay: c, onPositionChange: l, opened: d, defaultOpened: f, withinPortal: p, radius: h, color: v, classNames: g, styles: b, unstyled: x, style: w, className: N, withArrow: j, arrowSize: k, arrowOffset: T, arrowRadius: A, arrowPosition: L, offset: C, transitionProps: M, multiline: P, events: O, interactive: D, zIndex: F, disabled: _, onClick: V, onMouseEnter: R, onMouseLeave: E, inline: I, variant: $, keepMounted: B, vars: G, portalProps: z, mod: Y, floatingStrategy: Q, middlewares: ae, autoContrast: re, attributes: ue, target: fe, ref: Ne, ...te } = t, { dir: W } = Qa(), le = m.useRef(null), pe = v0({
    position: Tv(W, o),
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
    const we = fe instanceof HTMLElement ? fe : typeof fe == "string" ? document.querySelector(fe) : fe?.current || null;
    we && pe.reference(we);
  }, [fe, pe]);
  const me = Oe({
    name: "Tooltip",
    props: t,
    classes: Mi,
    className: N,
    style: w,
    classNames: g,
    styles: b,
    unstyled: x,
    attributes: ue,
    rootSelector: "tooltip",
    vars: G,
    varsResolver: Uh
  }), ee = ei(n);
  if (!fe && !ee) throw new Error("[@mantine/core] Tooltip component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const U = me("tooltip"), H = D && !_ && !!pe.opened, K = L === "merge" && j ? Rv({
    position: pe.placement,
    dir: W
  }) : void 0;
  if (fe) {
    const we = Yd(M, {
      duration: 100,
      transition: "fade"
    });
    return /* @__PURE__ */ a.jsx(a.Fragment, { children: /* @__PURE__ */ a.jsx(ka, {
      ...z,
      withinPortal: p,
      children: /* @__PURE__ */ a.jsx(Ia, {
        ...we,
        keepMounted: B,
        mounted: !_ && !!pe.opened,
        duration: pe.isGroupPhase ? 10 : we.duration,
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
          children: [s, /* @__PURE__ */ a.jsx(Ld, {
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
  const ne = ee.props, Pe = rt(pe.reference, ll(ee), Ne), Le = Yd(M, {
    duration: 100,
    transition: "fade"
  });
  return /* @__PURE__ */ a.jsxs(a.Fragment, { children: [/* @__PURE__ */ a.jsx(ka, {
    ...z,
    withinPortal: p,
    children: /* @__PURE__ */ a.jsx(Ia, {
      ...Le,
      keepMounted: B,
      mounted: !_ && !!pe.opened,
      duration: pe.isGroupPhase ? 10 : Le.duration,
      children: (we) => /* @__PURE__ */ a.jsxs(se, {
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
            ...we,
            ...K,
            zIndex: F,
            top: pe.y ?? 0,
            left: pe.x ?? 0
          }
        }),
        children: [s, /* @__PURE__ */ a.jsx(Ld, {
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
Bo.classes = Mi;
Bo.varsResolver = Uh;
Bo.displayName = "@mantine/core/Tooltip";
Bo.Floating = Ai;
Bo.Group = Yl;
var Wh = {
  root: "m_cf365364",
  indicator: "m_9e182ccd",
  label: "m_1738fcb2",
  input: "m_1714d588",
  control: "m_69686b9b",
  innerLabel: "m_78882f40"
};
const y0 = { withItemsBorders: !0 }, Kh = He((e, { radius: t, color: n, transitionDuration: o, size: r, transitionTimingFunction: s }) => ({ root: {
  "--sc-radius": t === void 0 ? void 0 : Tt(t),
  "--sc-color": n ? pt(n, e) : void 0,
  "--sc-shadow": n ? void 0 : "var(--mantine-shadow-xs)",
  "--sc-transition-duration": o === void 0 ? void 0 : `${o}ms`,
  "--sc-transition-timing-function": s,
  "--sc-padding": Ye(r, "sc-padding"),
  "--sc-font-size": Ma(r)
} })), Do = go((e) => {
  const t = ce("SegmentedControl", y0, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, data: l, value: d, defaultValue: f, onChange: p, size: h, name: v, disabled: g, readOnly: b, fullWidth: x, orientation: w, radius: N, color: j, transitionDuration: k, transitionTimingFunction: T, variant: A, autoContrast: L, withItemsBorders: C, mod: M, attributes: P, ref: O, ...D } = t, F = Oe({
    name: "SegmentedControl",
    props: t,
    classes: Wh,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: P,
    vars: c,
    varsResolver: Kh
  }), _ = Fo(), V = l.map((te) => Ry(te) ? {
    label: `${te}`,
    value: te
  } : te), R = Cy(), [E, I] = m.useState(qd()), [$, B] = m.useState(null), [G, z] = m.useState({}), Y = (te, W) => {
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
      orientation: w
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
    __vars: { "--sc-label-color": j !== void 0 ? Rr({
      color: j,
      theme: _,
      autoContrast: L
    }) : void 0 },
    key: `${te.value}-label`
  }, /* @__PURE__ */ a.jsx("span", {
    ...F("innerLabel"),
    children: te.label
  })))), Ne = rt(O, B);
  return Wd(() => {
    I(qd());
  }, [l.length]), Wd(() => {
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
      "full-width": x,
      orientation: w,
      initialized: R,
      "with-items-borders": C
    }, M],
    ...D,
    role: "radiogroup",
    "data-disabled": g,
    children: [typeof Q < "u" && /* @__PURE__ */ a.jsx(mi, {
      target: G[`${Q}`],
      parent: $,
      component: "span",
      transitionDuration: "var(--sc-transition-duration)",
      ...F("indicator")
    }, E), fe]
  });
});
Do.classes = Wh;
Do.varsResolver = Kh;
Do.displayName = "@mantine/core/SegmentedControl";
const x0 = {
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
  ], x0, e), { classNames: n, styles: o, unstyled: r, vars: s, dropdownOpened: i, defaultDropdownOpened: c, onDropdownClose: l, onDropdownOpen: d, onFocus: f, onBlur: p, onClick: h, onChange: v, data: g, value: b, defaultValue: x, selectFirstOptionOnChange: w, selectFirstOptionOnDropdownOpen: N, onOptionSubmit: j, comboboxProps: k, readOnly: T, disabled: A, filter: L, limit: C, withScrollArea: M, maxDropdownHeight: P, floatingHeight: O, size: D, searchable: F, rightSection: _, checkIconPosition: V, withCheckIcon: R, withAlignedLabels: E, nothingFoundMessage: I, name: $, form: B, searchValue: G, defaultSearchValue: z, onSearchChange: Y, allowDeselect: Q, error: ae, rightSectionPointerEvents: re, id: ue, clearable: fe, clearSectionMode: Ne, clearButtonProps: te, hiddenInputProps: W, renderOption: le, onClear: pe, autoComplete: me, scrollAreaProps: ee, __defaultRightSection: U, __clearSection: H, __clearable: K, chevronColor: ne, autoSelectOnBlur: Pe, openOnFocus: Le, attributes: we, ...ke } = t, st = m.useMemo(() => Vp(g), [g]), _e = m.useRef({}), Se = m.useMemo(() => Hp(st), [st]), wt = Jt(ue), [$e, Qe, pn] = vt({
    value: b,
    defaultValue: x,
    finalValue: null,
    onChange: v
  }), Rt = $e != null ? `${$e}` in Se ? Se[`${$e}`] : _e.current[`${$e}`] : void 0, tn = wy(Rt), [It, Yn, Xn] = vt({
    value: G,
    defaultValue: z,
    finalValue: Rt ? Rt.label : "",
    onChange: Y
  }), at = $l({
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
  }, { resolvedClassNames: wo, resolvedStyles: Uo } = di({
    props: t,
    styles: o,
    classNames: n
  });
  m.useEffect(() => {
    w && at.selectFirstOption();
  }, [w, It]), m.useEffect(() => {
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
    classNames: wo,
    styles: Uo,
    unstyled: r,
    readOnly: T,
    size: D,
    attributes: we,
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
        id: wt,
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
          if (rw(q)) {
            if (!T) {
              const be = Ew(Se, q.currentTarget.value);
              be && `${be.value}` != `${$e}` && (Qe(be.value, be), !pn && Ht(be.label));
            }
            return;
          }
          Ht(q.currentTarget.value), at.openDropdown(), w && at.selectFirstOption();
        },
        onFocus: (q) => {
          Le && F && at.openDropdown(), f?.(q);
        },
        onBlur: (q) => {
          Pe && at.clickSelectedOption(), at.closeDropdown();
          const be = $e != null && (`${$e}` in Se ? Se[`${$e}`] : _e.current[`${$e}`]);
          Ht(be && be.label || ""), p?.(q);
        },
        onClick: (q) => {
          F ? at.openDropdown() : at.toggleDropdown(), h?.(q);
        },
        classNames: wo,
        styles: Uo,
        unstyled: r,
        pointer: !F,
        error: ae,
        attributes: we
      })
    }), /* @__PURE__ */ a.jsx(ow, {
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
      labelId: ke.label ? `${wt}-label` : void 0,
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
function Gh(e) {
  if (e !== void 0)
    return typeof e == "number" ? Je(e) : e;
}
function w0({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const i = Fo(), c = t === void 0 ? e : t, l = o !== void 0, d = xl({
    "--sg-spacing-x": zt(rr(e)),
    "--sg-spacing-y": zt(rr(c)),
    "--sg-auto-rows": r,
    ...l ? { "--sg-min-col-width": Gh(o) } : { "--sg-cols": rr(n)?.toString() }
  }), f = ia(i.breakpoints).reduce((h, v) => (h[v] || (h[v] = {}), typeof e == "object" && e[v] !== void 0 && (h[v]["--sg-spacing-x"] = zt(e[v])), typeof c == "object" && c[v] !== void 0 && (h[v]["--sg-spacing-y"] = zt(c[v])), !l && typeof n == "object" && n[v] !== void 0 && (h[v]["--sg-cols"] = n[v]), h), {}), p = fy(ia(f), i.breakpoints).filter((h) => ia(f[h.value]).length > 0).map((h) => ({
    query: `(min-width: ${i.breakpoints[h.value]})`,
    styles: f[h.value]
  }));
  return /* @__PURE__ */ a.jsx(yl, {
    styles: d,
    media: p,
    selector: s
  });
}
function lc(e) {
  return typeof e == "object" && e !== null ? ia(e) : [];
}
function j0(e) {
  return e.sort((t, n) => Ra(t) - Ra(n));
}
function S0({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o }) {
  return j0(Array.from(/* @__PURE__ */ new Set([
    ...lc(e),
    ...lc(t),
    ...o !== void 0 ? [] : lc(n)
  ])));
}
function k0({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const i = t === void 0 ? e : t, c = o !== void 0, l = xl({
    "--sg-spacing-x": zt(rr(e)),
    "--sg-spacing-y": zt(rr(i)),
    "--sg-auto-rows": r,
    ...c ? { "--sg-min-col-width": Gh(o) } : { "--sg-cols": rr(n)?.toString() }
  }), d = S0({
    spacing: e,
    verticalSpacing: t,
    cols: n,
    minColWidth: o
  }), f = d.reduce((h, v) => (h[v] || (h[v] = {}), typeof e == "object" && e[v] !== void 0 && (h[v]["--sg-spacing-x"] = zt(e[v])), typeof i == "object" && i[v] !== void 0 && (h[v]["--sg-spacing-y"] = zt(i[v])), !c && typeof n == "object" && n[v] !== void 0 && (h[v]["--sg-cols"] = n[v]), h), {}), p = d.map((h) => ({
    query: `simple-grid (min-width: ${h})`,
    styles: f[h]
  }));
  return /* @__PURE__ */ a.jsx(yl, {
    styles: l,
    container: p,
    selector: s
  });
}
var Yh = {
  container: "m_925c2d2c",
  root: "m_2415a157"
};
const C0 = {
  cols: 1,
  spacing: "md",
  type: "media"
}, Dn = ve((e) => {
  const t = ce("SimpleGrid", C0, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, cols: l, verticalSpacing: d, spacing: f, type: p, minColWidth: h, autoFlow: v, autoRows: g, attributes: b, ...x } = t, w = Oe({
    name: "SimpleGrid",
    classes: Yh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: b,
    vars: c
  }), N = Zf(), j = h !== void 0 ? v || "auto-fill" : void 0;
  return p === "container" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [/* @__PURE__ */ a.jsx(k0, {
    ...t,
    selector: `.${N}`
  }), /* @__PURE__ */ a.jsx("div", {
    ...w("container"),
    children: /* @__PURE__ */ a.jsx(se, {
      ...w("root", { className: N }),
      ...x,
      "data-auto-cols": j
    })
  })] }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [/* @__PURE__ */ a.jsx(w0, {
    ...t,
    selector: `.${N}`
  }), /* @__PURE__ */ a.jsx(se, {
    ...w("root", { className: N }),
    ...x,
    "data-auto-cols": j
  })] });
});
Dn.classes = Yh;
Dn.displayName = "@mantine/core/SimpleGrid";
const [N0, E0] = Wn("Table component was not found in the tree");
var Ps = {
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
function P0(e, t) {
  if (!t) return;
  const n = {};
  return t.columnBorder && e.withColumnBorders && (n["data-with-column-border"] = !0), t.rowBorder && e.withRowBorders && (n["data-with-row-border"] = !0), t.striped && e.striped && (n["data-striped"] = e.striped), t.highlightOnHover && e.highlightOnHover && (n["data-hover"] = !0), t.captionSide && e.captionSide && (n["data-side"] = e.captionSide), t.stickyHeader && e.stickyHeader && (n["data-sticky"] = !0), n;
}
function Vo(e, t) {
  const n = `Table${e.charAt(0).toUpperCase()}${e.slice(1)}`, o = ve((r) => {
    const s = ce(n, {}, r), { classNames: i, className: c, style: l, styles: d, ...f } = s, p = E0();
    return /* @__PURE__ */ a.jsx(se, {
      component: e,
      ...P0(p, t),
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
  return o.displayName = `@mantine/core/${n}`, o.classes = Ps, o;
}
const Dc = Vo("th", { columnBorder: !0 }), Xh = Vo("td", { columnBorder: !0 }), pa = Vo("tr", {
  rowBorder: !0,
  striped: !0,
  highlightOnHover: !0
}), Jh = Vo("thead", { stickyHeader: !0 }), Zh = Vo("tbody"), Qh = Vo("tfoot"), em = Vo("caption", { captionSide: !0 }), T0 = { type: "scrollarea" }, tm = He((e, { minWidth: t, maxHeight: n, type: o }) => ({ scrollContainer: {
  "--table-min-width": Je(t),
  "--table-max-height": Je(n),
  "--table-overflow": o === "native" ? "auto" : void 0
} })), Di = ve((e) => {
  const t = ce("TableScrollContainer", T0, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, children: l, minWidth: d, maxHeight: f, type: p, scrollAreaProps: h, attributes: v, ...g } = t, b = Oe({
    name: "TableScrollContainer",
    classes: Ps,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: v,
    vars: c,
    varsResolver: tm,
    rootSelector: "scrollContainer"
  });
  return /* @__PURE__ */ a.jsx(se, {
    component: p === "scrollarea" ? wn : "div",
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
Di.classes = Ps;
Di.varsResolver = tm;
Di.displayName = "@mantine/core/TableScrollContainer";
function Xl({ data: e }) {
  return /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    e.caption && /* @__PURE__ */ a.jsx(em, { children: e.caption }),
    e.head && /* @__PURE__ */ a.jsx(Jh, { children: /* @__PURE__ */ a.jsx(pa, { children: e.head.map((t, n) => /* @__PURE__ */ a.jsx(Dc, { children: t }, n)) }) }),
    e.body && /* @__PURE__ */ a.jsx(Zh, { children: e.body.map((t, n) => /* @__PURE__ */ a.jsx(pa, { children: t.map((o, r) => /* @__PURE__ */ a.jsx(Xh, { children: o }, r)) }, n)) }),
    e.foot && /* @__PURE__ */ a.jsx(Qh, { children: /* @__PURE__ */ a.jsx(pa, { children: e.foot.map((t, n) => /* @__PURE__ */ a.jsx(Dc, { children: t }, n)) }) })
  ] });
}
Xl.displayName = "@mantine/core/TableDataRenderer";
const R0 = {
  withRowBorders: !0,
  verticalSpacing: 7
}, nm = He((e, { layout: t, captionSide: n, horizontalSpacing: o, verticalSpacing: r, borderColor: s, stripedColor: i, highlightOnHoverColor: c, striped: l, highlightOnHover: d, stickyHeaderOffset: f, stickyHeader: p }) => ({ table: {
  "--table-layout": t,
  "--table-caption-side": n,
  "--table-horizontal-spacing": zt(o),
  "--table-vertical-spacing": zt(r),
  "--table-border-color": s ? pt(s, e) : void 0,
  "--table-striped-color": l && i ? pt(i, e) : void 0,
  "--table-highlight-on-hover-color": d && c ? pt(c, e) : void 0,
  "--table-sticky-header-offset": p ? Je(f) : void 0
} })), gt = ve((e) => {
  const t = ce("Table", R0, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, horizontalSpacing: l, verticalSpacing: d, captionSide: f, stripedColor: p, highlightOnHoverColor: h, striped: v, highlightOnHover: g, withColumnBorders: b, withRowBorders: x, withTableBorder: w, borderColor: N, layout: j, data: k, children: T, stickyHeader: A, stickyHeaderOffset: L, mod: C, tabularNums: M, attributes: P, ...O } = t, D = Oe({
    name: "Table",
    props: t,
    className: o,
    style: r,
    classes: Ps,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: P,
    rootSelector: "table",
    vars: c,
    varsResolver: nm,
    stable: !0
  }), F = v === !0 ? "odd" : v || void 0, _ = f || "bottom", V = m.useMemo(() => ({
    getStyles: D,
    stickyHeader: A,
    striped: F,
    highlightOnHover: g,
    withColumnBorders: b,
    withRowBorders: x,
    captionSide: _
  }), [
    D,
    A,
    F,
    g,
    b,
    x,
    _
  ]);
  return /* @__PURE__ */ a.jsx(N0, {
    value: V,
    children: /* @__PURE__ */ a.jsx(se, {
      component: "table",
      mod: [{
        withTableBorder: w,
        tabularNums: M
      }, C],
      ...D("table"),
      ...O,
      children: T || !!k && /* @__PURE__ */ a.jsx(Xl, { data: k })
    })
  });
});
gt.classes = Ps;
gt.varsResolver = nm;
gt.displayName = "@mantine/core/Table";
gt.Td = Xh;
gt.Th = Dc;
gt.Tr = pa;
gt.Thead = Jh;
gt.Tbody = Zh;
gt.Tfoot = Qh;
gt.Caption = em;
gt.ScrollContainer = Di;
gt.DataRenderer = Xl;
const [I0, Jl] = Wn("Tabs component was not found in the tree");
var Ts = {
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
const Zl = ve((e) => {
  const t = ce("TabsList", null, e), { children: n, className: o, grow: r, justify: s, classNames: i, styles: c, style: l, mod: d, ...f } = t, p = Jl();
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
Zl.classes = Ts;
Zl.displayName = "@mantine/core/TabsList";
const Ql = ve((e) => {
  const t = ce("TabsPanel", null, e), { children: n, className: o, value: r, classNames: s, styles: i, style: c, mod: l, keepMounted: d, ...f } = t, p = Xf(), h = Jl();
  m.useEffect(() => (h.setMountedPanel(r, !0), () => {
    h.setMountedPanel(r, !1);
  }), [r]);
  const v = h.value === r, g = h.keepMounted || d, b = h.keepMountedMode !== "display-none", x = g && b && p !== "test" ? /* @__PURE__ */ a.jsx(m.Activity, {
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
    children: x
  });
});
Ql.classes = Ts;
Ql.displayName = "@mantine/core/TabsPanel";
const ed = ve((e) => {
  const t = ce("TabsTab", null, e), { className: n, children: o, rightSection: r, leftSection: s, value: i, onClick: c, onKeyDown: l, disabled: d, color: f, style: p, classNames: h, styles: v, vars: g, mod: b, tabIndex: x, ...w } = t, N = Fo(), { dir: j } = Qa(), k = Jl(), T = i === k.value, A = (C) => {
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
    tabIndex: x !== void 0 ? x : T || k.value === null ? 0 : -1,
    "aria-controls": k.mountedPanels.current.has(i) ? k.getPanelId(i) : void 0,
    onClick: A,
    __vars: { "--tabs-color": f ? pt(f, N) : void 0 },
    onKeyDown: jf({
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
ed.classes = Ts;
ed.displayName = "@mantine/core/TabsTab";
const yu = "Tabs.Tab or Tabs.Panel component was rendered with invalid value or without value", M0 = {
  keepMounted: !0,
  keepMountedMode: "activity",
  orientation: "horizontal",
  loop: !0,
  activateTabWithKeyboard: !0,
  variant: "default",
  placement: "left"
}, om = He((e, { radius: t, color: n, autoContrast: o }) => ({ root: {
  "--tabs-radius": Tt(t),
  "--tabs-color": pt(n, e),
  "--tabs-text-color": js(o, e) ? Rr({
    color: n,
    theme: e,
    autoContrast: o
  }) : void 0
} })), ht = ve((e) => {
  const t = ce("Tabs", M0, e), { defaultValue: n, value: o, onChange: r, orientation: s, children: i, loop: c, id: l, activateTabWithKeyboard: d, allowTabDeactivation: f, variant: p, color: h, radius: v, inverted: g, placement: b, keepMounted: x, keepMountedMode: w, classNames: N, styles: j, unstyled: k, className: T, style: A, vars: L, autoContrast: C, mod: M, attributes: P, ...O } = t, D = Jt(l), F = m.useRef(/* @__PURE__ */ new Set()), _ = gy(), V = m.useCallback(($, B) => {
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
    classes: Ts,
    className: T,
    style: A,
    classNames: N,
    styles: j,
    unstyled: k,
    attributes: P,
    vars: L,
    varsResolver: om
  });
  return /* @__PURE__ */ a.jsx(I0, {
    value: {
      placement: b,
      value: R,
      orientation: s,
      id: D,
      loop: c,
      activateTabWithKeyboard: d,
      getTabId: Aa(`${D}-tab`, yu),
      getPanelId: Aa(`${D}-panel`, yu),
      onChange: E,
      allowTabDeactivation: f,
      variant: p,
      color: h,
      radius: v,
      inverted: g,
      keepMounted: x,
      keepMountedMode: w,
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
ht.classes = Ts;
ht.varsResolver = om;
ht.displayName = "@mantine/core/Tabs";
ht.Tab = ed;
ht.Panel = Ql;
ht.List = Zl;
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
function ss(e, t) {
  for (const n of t) {
    if (n.value === e) return n;
    if (Array.isArray(n.children)) {
      const o = ss(e, n.children);
      if (o) return o;
    }
  }
  return null;
}
function za(e, t, n = []) {
  const o = ss(e, t);
  return o ? !Array.isArray(o.children) || o.children.length === 0 ? [o.value] : (o.children.forEach((r) => {
    Array.isArray(r.children) && r.children.length > 0 ? za(r.value, t, n) : n.push(r.value);
  }), n) : n;
}
function rm(e) {
  return e.reduce((t, n) => (Array.isArray(n.children) && n.children.length > 0 ? t.push(...rm(n.children)) : t.push(n.value), t), []);
}
function Li(e, t, n = []) {
  const o = [];
  for (const r of e) if (Array.isArray(r.children) && r.children.length > 0) {
    const s = Li(r.children, t, n);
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
function A0(e, t, n) {
  return n.length === 0 ? !1 : n.includes(e) ? !0 : Li(t, n).result.some((o) => o.value === e && o.checked);
}
const D0 = rp(A0);
function L0(e, t, n) {
  return n.length === 0 ? !1 : Li(t, n).result.some((o) => o.value === e && o.indeterminate);
}
const z0 = rp(L0);
function sm(e, t, n, o = {}) {
  return t.forEach((r) => {
    o[r.value] = r.value in e ? e[r.value] : r.value === n, Array.isArray(r.children) && sm(e, r.children, n, o);
  }), o;
}
function O0(e, t, n) {
  if (n) return e;
  const o = [];
  return e.forEach((r) => o.push(...za(r, t))), Array.from(new Set(o));
}
function am(e) {
  const t = [];
  for (const n of e)
    t.push(n.value), Array.isArray(n.children) && n.children.length > 0 && t.push(...am(n.children));
  return t;
}
function im({ initialSelectedState: e = [], expandedState: t, initialCheckedState: n = [], checkedState: o, initialExpandedState: r = {}, selectedState: s, multiple: i = !1, onNodeCollapse: c, onNodeExpand: l, onCheckedStateChange: d, onSelectedStateChange: f, onExpandedStateChange: p, onLoadChildren: h, checkStrictly: v = !1 } = {}) {
  const [g, b] = m.useState([]), [x, w] = vt({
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
    w(sm(x, U, N)), T(O0(k, U, v)), b(U);
  }, [
    N,
    k,
    x,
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
    const H = ss(U, g);
    H && H.hasChildren && !Array.isArray(H.children) && V(U);
  }, [
    h,
    g,
    V
  ]), E = m.useCallback((U) => {
    const H = {
      ...x,
      [U]: !x[U]
    };
    H[U] ? l?.(U) : c?.(U), H[U] && R(U), w(H);
  }, [
    c,
    l,
    x,
    R
  ]), I = m.useCallback((U) => {
    x[U] !== !1 && c?.(U), w({
      ...x,
      [U]: !1
    });
  }, [c, x]), $ = m.useCallback((U) => {
    x[U] !== !0 && l?.(U), R(U), w({
      ...x,
      [U]: !0
    });
  }, [
    l,
    x,
    R
  ]), B = m.useCallback(() => {
    const U = { ...x };
    Object.keys(U).forEach((H) => {
      U[H] = !0, R(H);
    }), w(U);
  }, [x, R]), G = m.useCallback(() => {
    const U = { ...x };
    Object.keys(U).forEach((H) => {
      U[H] = !1;
    }), w(U);
  }, [x]), z = m.useCallback((U) => {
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
    T(v ? am(g) : rm(g));
  }, [g, v]), Ne = m.useCallback(() => {
    T([]);
  }, []), te = m.useCallback(() => v ? k.map((U) => {
    const H = ss(U, g);
    return {
      checked: !0,
      indeterminate: !1,
      value: U,
      hasChildren: H ? Array.isArray(H.children) && H.children.length > 0 || !!H.hasChildren : !1
    };
  }) : Li(g, k).result, [
    v,
    k,
    g
  ]), W = m.useCallback((U) => v ? k.includes(U) : D0(U, g, k), [
    v,
    k,
    g
  ]), le = m.useCallback((U) => v ? !1 : z0(U, g, k), [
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
    expandedState: x,
    selectedState: N,
    checkedState: k,
    anchorNode: A,
    initialize: _,
    toggleExpanded: E,
    collapse: I,
    expand: $,
    expandAllNodes: B,
    collapseAllNodes: G,
    setExpandedState: w,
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
    x,
    N,
    k,
    A,
    _,
    E,
    I,
    $,
    B,
    G,
    w,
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
function $0(e, t, n) {
  const o = ss(t, e);
  if (!o || !o.children) return !1;
  function r(s) {
    for (const i of s)
      if (i.value === n || i.children && r(i.children)) return !0;
    return !1;
  }
  return r(o.children);
}
function F0(e, t, n, o) {
  const r = t.getBoundingClientRect(), s = e.clientY - r.top, i = r.height;
  return n ? o ? s < i * 0.5 ? "before" : "inside" : s < i * 0.25 ? "before" : s > i * 0.75 ? "after" : "inside" : s < i * 0.5 ? "before" : "after";
}
const _0 = {
  elementProps: {},
  dragHandleProps: void 0
};
function B0({ nodeValue: e, hasChildren: t, isExpanded: n, data: o, onDragDrop: r, dragStateRef: s, allowDrop: i, withDragHandle: c }) {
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
        if (!x || x === e || $0(o, x, e)) return;
        const w = b.currentTarget, N = F0(b, w, t, n);
        if (i && !i({
          draggedNode: x,
          targetNode: e,
          position: N
        })) {
          const k = s.current.currentDropTarget;
          k && k !== w && k.removeAttribute("data-drag-over"), w.removeAttribute("data-drag-over"), s.current.currentDropTarget = null;
          return;
        }
        b.preventDefault(), b.stopPropagation(), b.dataTransfer.dropEffect = "move";
        const j = s.current.currentDropTarget;
        j && j !== w && j.removeAttribute("data-drag-over"), w.setAttribute("data-drag-over", N), s.current.currentDropTarget = w;
      },
      onDragLeave: (b) => {
        const x = b.currentTarget, w = b.relatedTarget;
        w && x.contains(w) || (x.removeAttribute("data-drag-over"), s.current.currentDropTarget === x && (s.current.currentDropTarget = null));
      },
      onDrop: (b) => {
        b.preventDefault(), b.stopPropagation();
        const x = b.currentTarget, w = x.getAttribute("data-drag-over");
        x.removeAttribute("data-drag-over");
        const N = s.current.draggedValue;
        if (N && w && N !== e) {
          const j = {
            draggedNode: N,
            targetNode: e,
            position: w
          };
          (!i || i(j)) && r(j);
        }
        s.current.draggedValue = null, s.current.currentDropTarget = null;
      },
      onDragEnd: (b) => {
        const x = b.currentTarget;
        x.removeAttribute("data-dragging");
        const w = x.closest("[role=treeitem]");
        w && w.removeAttribute("data-dragging");
        const N = s.current.currentDropTarget;
        N && N.removeAttribute("data-drag-over"), s.current.draggedValue = null, s.current.currentDropTarget = null, c && d(!1);
      }
    },
    dragHandleProps: c ? { onMouseDown: () => d(!0) } : void 0
  } : _0;
}
function xu(e, t, n) {
  if (!e || !t) return [];
  const o = n.indexOf(e), r = n.indexOf(t), s = Math.min(o, r), i = Math.max(o, r);
  return n.slice(s, i + 1);
}
function V0(e, t) {
  for (let n = e; n && n !== t; ) {
    if (n.style.display === "none") return !1;
    n = n.parentElement;
  }
  return !0;
}
function td({ node: e, getStyles: t, rootIndex: n, controller: o, expandOnClick: r, selectOnClick: s, isSubtree: i, level: c = 1, renderNode: l, flatValues: d, allowRangeSelection: f, expandOnSpace: p, checkOnSpace: h, keepMounted: v, onDragDrop: g, allowDrop: b, withDragHandle: x, dragStateRef: w, data: N }) {
  const j = m.useRef(null), k = Array.isArray(e.children) && e.children.length > 0, T = !!e.hasChildren && !k, A = k || T, L = o.isNodeLoading(e.value), C = o.getNodeLoadError(e.value), M = o.expandedState[e.value] || !1, P = (e.children || []).map((I) => /* @__PURE__ */ a.jsx(td, {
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
    withDragHandle: x,
    dragStateRef: w,
    data: N
  }, I.value)), { elementProps: O, dragHandleProps: D } = B0({
    nodeValue: e.value,
    hasChildren: A,
    isExpanded: M,
    data: N,
    onDragDrop: g,
    dragStateRef: w,
    allowDrop: b,
    withDragHandle: x
  }), F = (I) => {
    if (I.nativeEvent.code === "ArrowRight")
      if (I.stopPropagation(), I.preventDefault(), M) {
        const $ = I.currentTarget.querySelector("[role=treeitem]");
        $?.setAttribute("data-focus-ring", "true"), $?.focus();
      } else o.expand(e.value);
    if (I.nativeEvent.code === "ArrowLeft") {
      if (I.stopPropagation(), I.preventDefault(), M && A) o.collapse(e.value);
      else if (i) {
        const $ = zd(I.currentTarget, "[role=treeitem]");
        $?.setAttribute("data-focus-ring", "true"), $?.focus();
      }
    }
    if (I.nativeEvent.code === "ArrowDown" || I.nativeEvent.code === "ArrowUp") {
      const $ = zd(I.currentTarget, "[data-tree-root]");
      if (!$) return;
      I.stopPropagation(), I.preventDefault();
      const B = Array.from($.querySelectorAll("[role=treeitem]")).filter((Q) => V0(Q, $)), G = B.indexOf(I.currentTarget);
      if (G === -1) return;
      const z = I.nativeEvent.code === "ArrowDown" ? G + 1 : G - 1, Y = B[z];
      if (Y?.setAttribute("data-focus-ring", "true"), Y?.focus(), I.shiftKey) {
        const Q = B[z];
        Q && o.setSelectedState(xu(o.anchorNode, Q.dataset.value, d));
      }
    }
    I.nativeEvent.code === "Space" && (p && (I.stopPropagation(), I.preventDefault(), o.toggleExpanded(e.value)), h && (I.stopPropagation(), I.preventDefault(), o.isNodeChecked(e.value) ? o.uncheckNode(e.value) : o.checkNode(e.value)));
  }, _ = (I) => {
    I.stopPropagation(), f && I.shiftKey && o.anchorNode ? (o.setSelectedState(xu(o.anchorNode, e.value, d)), j.current?.focus()) : (r && o.toggleExpanded(e.value), s && o.select(e.value), j.current?.focus());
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
            children: /* @__PURE__ */ a.jsx(ep, {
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
td.displayName = "@mantine/core/TreeNode";
var cm = {
  root: "m_f698e191",
  subtree: "m_75f3ecf",
  node: "m_f6970eb1",
  label: "m_dc283425",
  flatLine: "m_c03b303c",
  flatLineClosing: "m_bf7448d9"
};
function lm(e) {
  return e.reduce((t, n) => (t.push(n.value), n.children && t.push(...lm(n.children)), t), []);
}
const H0 = {
  expandOnClick: !0,
  allowRangeSelection: !0,
  expandOnSpace: !0
}, dm = He((e, { levelOffset: t }) => ({ root: { "--level-offset": zt(t) } })), zi = ve((e) => {
  const t = ce("Tree", H0, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, data: l, expandOnClick: d, tree: f, renderNode: p, selectOnClick: h, clearSelectionOnOutsideClick: v, allowRangeSelection: g, expandOnSpace: b, levelOffset: x, checkOnSpace: w, keepMounted: N, onDragDrop: j, allowDrop: k, withDragHandle: T, withLines: A, attributes: L, ref: C, ...M } = t, P = im(), O = f || P, D = m.useRef({
    draggedValue: null,
    currentDropTarget: null
  }), F = Oe({
    name: "Tree",
    classes: cm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: L,
    vars: c,
    varsResolver: dm
  }), _ = Iv(() => v && O.clearSelected()), V = rt(C, _), R = m.useMemo(() => lm(l), [l]);
  m.useEffect(() => {
    O.initialize(l);
  }, [l]);
  const E = l.map((I, $) => /* @__PURE__ */ a.jsx(td, {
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
    checkOnSpace: w,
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
zi.displayName = "@mantine/core/Tree";
zi.classes = cm;
zi.varsResolver = dm;
function q0(e) {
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
function um(e, t) {
  const { created: n = [], changed: o = [], removed: r = [] } = e ?? {}, s = (l) => t ? t.has(l) : !r.includes(l), i = n.find(s) ?? o.find(s), c = i ?? r[0] ?? n[0] ?? o[0];
  return { layerId: c, layerName: c && t?.get(c), canFocus: !!i };
}
function fm(e, t, n) {
  const { project: o, documentId: r, transaction: s, version: i, actor: c, source: l, recordedAt: d, operation: f } = e, p = q0(f);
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
    ...um(e, n),
    canUndo: t && c.kind === "agent" && (p === "applied" || p === "batchApplied")
  };
}
function U0(e, t) {
  return [t, ...e.filter(
    (n) => n.transaction !== t.transaction || n.documentId !== t.documentId || n.project !== t.project
  ).slice(0, 49)];
}
function W0(e, t, n) {
  const o = e.slice().reverse();
  if (t === n) return o;
  const r = [];
  for (const s of n) {
    if (t.includes(s) || o.some((i) => i.project === s.project && i.documentId === s.documentId && i.transaction === s.transaction)) break;
    r.push(s);
  }
  return r.concat(o).slice(0, 50);
}
function K0(e, t, n) {
  const o = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
  return e.map((i) => {
    const c = fm(i, !o.has(i.project), n?.(i));
    c.projectName = t.get(i.project), o.add(i.project);
    const l = r.get(i.project) ?? /* @__PURE__ */ new Set();
    if (c.layerId && l.has(c.layerId) && (c.canFocus = !1), (i.operation === "undo" || i.operation === "redo") && s.add(i.project), !s.has(i.project)) for (const d of i.removed) l.add(d);
    return r.set(i.project, l), c;
  });
}
function G0(e, t, n, o, r) {
  const s = e.filter((d) => d.project === t && d.documentId === n), i = new Map(s.map((d) => [d.transaction, d])), c = o?.sequence ?? 0, l = s.filter((d) => d.sequence > c).map((d, f) => fm(d, f === 0, r));
  if (o)
    for (let d = o.entries.length - 1; d >= 0 && l.length < 50; d--) {
      const f = o.entries[d], { transaction: p, position: h, actor: v, kind: g, recordedAt: b, operation: x, outcome: w } = f, N = i.get(p), j = l.length === 0;
      l.push({
        project: t,
        documentId: n,
        transaction: p,
        version: h,
        actor: v,
        kind: g,
        recordedAt: b,
        operation: N?.operation ?? x?.op,
        source: N?.source,
        ...um(w ?? N, r),
        canUndo: j && o.sequence === void 0 ? void 0 : j && v.kind === "agent" && (g === "applied" || g === "batchApplied")
      });
    }
  return l;
}
function Y0(e) {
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
function pm(e) {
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
async function hm(e) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(e);
    return;
  }
  const t = document.createElement("textarea");
  t.value = e, t.setAttribute("readonly", ""), t.style.position = "fixed", t.style.opacity = "0", document.body.append(t), t.select();
  const n = document.execCommand("copy");
  if (t.remove(), !n) throw new Error(u("agents.copyRefused"));
}
function X0({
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
  const c = n === null ? [] : pm(n);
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
          /* @__PURE__ */ a.jsx(Ud, { order: 2, size: "h2", m: 0, children: u("agents.dialogTitle") })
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
            /* @__PURE__ */ a.jsx(Ud, { order: 3, size: "h4", m: 0, children: l.title }),
            /* @__PURE__ */ a.jsxs(
              oe,
              {
                size: "xs",
                variant: "light",
                className: "agent-copy",
                onClick: () => {
                  hm(l.text).then(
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
function J0(e) {
  const t = document.createElement("div");
  t.dataset.island = "agents", document.body.append(t);
  const n = { current: null };
  We("agents", t, /* @__PURE__ */ a.jsx(X0, { host: e, controller: n }));
  async function o() {
    try {
      const s = await Ca();
      n.current?.(s);
    } catch (s) {
      const i = s instanceof Ze ? s.message : String(s);
      e.say(u("agents.openError", { error: i }), "error");
      return;
    }
  }
  async function r() {
    try {
      const i = pm(await Ca()).find((c) => c.id === "json");
      await hm(i.text), e.say(u("agents.copied", { title: u("home.mcpConfig") }));
    } catch (s) {
      e.say(u("agents.copyError", { error: String(s) }), "error");
    }
  }
  return { open: o, copyConfig: r };
}
const mm = [
  { id: "png", label: "PNG", detail: "export.pngDetail", icon: "ph-image" },
  { id: "svg", label: "SVG", detail: "export.svgDetail", icon: "ph-file-svg" },
  { id: "pdf", label: "PDF", detail: "export.pdfDetail", icon: "ph-file-pdf" },
  { id: "jpeg", label: "JPEG", detail: "export.jpegDetail", icon: "ph-file-jpg" },
  { id: "webp", label: "WebP", detail: "export.webpDetail", icon: "ph-file-image" }
];
function gm(e) {
  return e === "jpeg" ? "jpg" : e;
}
const ju = "original", Zs = 90, ha = "raster", ma = "canvas", Su = 25.4 / 72, Qs = 0.1, Z0 = [
  { id: "raster", label: "export.pdfModeRaster", detail: "export.pdfModeRasterDetail", icon: "ph-image" },
  { id: "vector", label: "export.pdfModeVector", detail: "export.pdfModeVectorDetail", icon: "ph-bezier-curve" }
], Q0 = [
  { id: "canvas", label: "export.pageSizeCanvas", icon: "ph-frame-corners" },
  { id: "a4", label: "export.pageSizeA4", icon: "ph-file" },
  { id: "a3", label: "export.pageSizeA3", icon: "ph-files" },
  { id: "letter", label: "export.pageSizeLetter", icon: "ph-file-text" }
], ej = {
  a4: [210, 297],
  a3: [297, 420],
  letter: [215.9, 279.4]
};
function dc(e, t) {
  const n = e.canvas.width, o = e.canvas.height, r = n > o;
  if (t === "canvas") {
    const b = n * Su, x = o * Su;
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
  const [s, i] = ej[t], c = r ? i : s, l = r ? s : i;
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
  const d = Math.min(c / n, l / o), f = n * d, p = o * d, h = Math.max(0, (c - f) / 2), v = Math.max(0, (l - p) / 2), g = h >= Qs || v >= Qs;
  return {
    pageSize: t,
    pageWidthMm: c,
    pageHeightMm: l,
    artworkWidthMm: f,
    artworkHeightMm: p,
    padXMm: g && h >= Qs ? h : 0,
    padYMm: g && v >= Qs ? v : 0,
    hasPadding: g,
    landscape: r
  };
}
function tj(e) {
  return Math.round(e * 10) / 10;
}
const nj = /^page\s+(\d+)(?:,\s*layer\s+([^:]+))?:\s*rasterized effect\s*\((.+)\)$/;
function oj(e) {
  if (!e || e.length === 0) return [];
  const t = [];
  for (const n of e) {
    if (n.code !== "pdfVectorFallback") continue;
    const o = nj.exec(n.message.trim()), r = o ? Number(o[1]) : null, s = o?.[2]?.trim() || null, i = n.layerId ?? s, c = o?.[3]?.trim() || null, l = n.project ?? null;
    t.push({ page: r, layerId: i, project: l, reason: c, message: n.message });
  }
  return t;
}
function ku(e) {
  const t = e.canvas.bleed;
  return t ? [t.top, t.right, t.bottom, t.left].some((n) => typeof n == "number" && n > 0) : !1;
}
function rj(e, t) {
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
        pdfMode: e.pdfMode ?? ha,
        pageSize: e.pageSize ?? ma
      };
      return e.pageSet && (n.pages = e.pageSet), n;
    }
  }
}
function sj(e, t, n, o, r = !1) {
  if (e === "svg" && !r)
    return {
      url: Mv(t, Ie(n)),
      filename: `${o}.svg`
    };
  const s = gm(e);
  return { url: Na(t, o, s), filename: `${o}.${s}` };
}
const uc = [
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
], aj = 60;
function ij(e) {
  return !e || e.pages.length === 0 ? null : {
    named: Av(e),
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
function cj(e, t) {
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
function ea(e) {
  const t = [...new Set(e)].sort((o, r) => o - r), n = [];
  for (let o = 0; o < t.length; o += 1) {
    const r = t[o];
    for (; t[o + 1] === t[o] + 1; ) o += 1;
    const s = t[o];
    n.push(r === s ? `${r}` : `${r}-${s}`);
  }
  return n.join(",");
}
function Cu(e, t) {
  return e.filter((n) => t.has(n.id)).map((n) => n.number);
}
function lj(e, t, n) {
  return e === "auto" ? t ? "all" : "this" : e === "set" ? t && n ? "set" : t ? "all" : "this" : e;
}
function dj(e, t, n, o) {
  return t === "all" ? [...e] : t === "selected" ? e.filter((r) => o.has(r.id)) : e.filter((r) => r.id === n);
}
function uj(e, t) {
  return new Set(e.filter((n) => t.has(n.id)).map((n) => n.id));
}
function Nu(e, t) {
  return t === null || e.length === 0 ? 1 : t / Math.max(...e.map((n) => Math.max(n.width, n.height)));
}
function ta(e, t) {
  return {
    width: Math.max(1, Math.round(e.width * t)),
    height: Math.max(1, Math.round(e.height * t))
  };
}
function fj(e) {
  return e.some((t) => t.width !== e[0].width || t.height !== e[0].height);
}
function vm(e, t) {
  const n = String(t.at(-1)?.number ?? 0).length;
  return e.slice(0, aj - 1 - n);
}
function pj(e, t, n) {
  const o = String(t.at(-1)?.number ?? 0).length, r = vm(e, t);
  return t.map((s) => `${r}-${String(s.number).padStart(o, "0")}.${n}`);
}
function hj(e, t, n) {
  const o = e.pages.map((r) => r.id);
  return e.named ? {
    pageIds: t.map((r) => r.id),
    expectedPages: o,
    ...!n && t.length > 1 ? { separateFiles: !0 } : {}
  } : { expectedPages: o };
}
const mj = 144;
function gj(e, t) {
  switch (e.kind) {
    case "empty":
      return u("export.rangeEmpty");
    case "notANumber":
      return u("export.rangeNotANumber", { value: e.value || "?" });
    case "reversed":
      return u("export.rangeReversed", { value: e.value });
    case "outOfRange":
      return u("export.rangeOutOfRange", { value: e.value, count: xe(t) });
  }
}
function vj({ text: e, retry: t }) {
  return /* @__PURE__ */ a.jsx(ks, { id: "export-pages-error", color: "red", role: "alert", children: /* @__PURE__ */ a.jsxs(je, { justify: "space-between", gap: "sm", children: [
    /* @__PURE__ */ a.jsx(X, { size: "sm", children: e }),
    /* @__PURE__ */ a.jsx(oe, { type: "button", size: "compact-sm", variant: "default", onClick: t, children: u("export.pagesRetry") })
  ] }) });
}
function bj(e) {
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
            error: e.problem ? gj(e.problem, t.length) : null,
            autoComplete: "off",
            onChange: (r) => e.onRange(r.currentTarget.value),
            style: { flex: "1 1 14rem" }
          }
        ),
        /* @__PURE__ */ a.jsx(X, { id: "export-selected-count", size: "sm", "aria-live": "polite", "data-count": o.size, children: Ke("export.selectedCount", o.size, { total: xe(t.length) }) })
      ] }),
      /* @__PURE__ */ a.jsx("div", { id: "export-page-list", role: "group", "aria-label": u("export.pagesSelected"), className: "export-page-list", children: t.map((r) => {
        const s = u("pages.pageName", { index: xe(r.number) }), i = Math.min(1, mj / Math.max(r.width, r.height));
        return /* @__PURE__ */ a.jsxs("label", { className: "export-page", "data-page-id": r.id, "data-checked": o.has(r.id), children: [
          /* @__PURE__ */ a.jsx("span", { className: "export-page-image", children: /* @__PURE__ */ a.jsx("img", { loading: "lazy", decoding: "async", alt: "", src: Mo(e.project, r.version, i, { pageId: r.id, encode: "fast" }) }) }),
          /* @__PURE__ */ a.jsx(
            un,
            {
              size: "xs",
              checked: o.has(r.id),
              label: xe(r.number),
              "aria-label": s,
              onChange: (c) => e.onToggle(r.id, c.currentTarget.checked)
            }
          )
        ] }, r.id);
      }) })
    ] }) : null
  ] });
}
const yj = {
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
function Eu(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function Jn(e, t = "?") {
  return typeof e == "string" && e.length > 0 ? e : t;
}
function Pu(e) {
  return typeof e == "number" ? xe(e) : "?";
}
function bm(e) {
  const t = yj[e.code];
  if (t) return u(t);
  const n = Eu(e.details);
  switch (e.code) {
    case "pageSetNotFound":
      return u("refusals.pageSetNotFound", { set: Jn(n.name) });
    case "pageSetMalformed":
      return u("refusals.pageSetMalformed", { set: Jn(n.set) });
    case "pageSetMemberMissing": {
      const r = (Array.isArray(n.missing) ? n.missing : []).map((s) => Jn(Eu(s).name)).join(", ");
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
      return u("refusals.exportPageLimit", { count: Pu(n.pages), limit: Pu(n.limit) });
    case "exportPixelLimitExceeded":
    case "pdfPixelLimitExceeded":
      return u("refusals.exportPixelLimit");
    default:
      return null;
  }
}
const xj = 4294967295, wj = 65535, jj = 33, Lc = 30, zc = 46, Sj = Uint32Array.from({ length: 256 }, (e, t) => {
  let n = t;
  for (let o = 0; o < 8; o += 1) n = n & 1 ? n >>> 1 ^ 3988292384 : n >>> 1;
  return n >>> 0;
});
function kj(e) {
  let t = 4294967295;
  for (let n = 0; n < e.length; n += 1)
    t = Sj[(t ^ e[n]) & 255] ^ t >>> 8;
  return (t ^ 4294967295) >>> 0;
}
function Cj(e) {
  return e.reduce(
    (t, n) => t + Lc + zc + 2 * n.name.length + n.data.size,
    22
  );
}
async function Nj(e) {
  if (Cj(e) > xj || e.length > wj)
    throw new RangeError("the files are too large for one ZIP");
  const t = [], n = [];
  let o = 0, r = 0;
  for (const i of e) {
    const c = new TextEncoder().encode(i.name), l = kj(new Uint8Array(await i.data.arrayBuffer())), d = (h, v) => {
      h.setUint16(v, 20, !0), h.setUint16(v + 8, jj, !0), h.setUint32(v + 10, l, !0), h.setUint32(v + 14, i.data.size, !0), h.setUint32(v + 18, i.data.size, !0), h.setUint16(v + 22, c.length, !0);
    }, f = new DataView(new ArrayBuffer(Lc));
    f.setUint32(0, 67324752, !0), d(f, 4), t.push(f.buffer, c, i.data);
    const p = new DataView(new ArrayBuffer(zc));
    p.setUint32(0, 33639248, !0), p.setUint16(4, 20, !0), d(p, 6), p.setUint32(42, o, !0), n.push(p.buffer, c), o += Lc + c.length + i.data.size, r += zc + c.length;
  }
  const s = new DataView(new ArrayBuffer(22));
  return s.setUint32(0, 101010256, !0), s.setUint16(8, e.length, !0), s.setUint16(10, e.length, !0), s.setUint32(12, r, !0), s.setUint32(16, o, !0), new Blob([...t, ...n, s.buffer], { type: "application/zip" });
}
const Ej = 0.5;
function Or(e, t = !1) {
  return {
    textAlign: "left",
    cursor: t ? "not-allowed" : "pointer",
    // A disabled choice must look disabled, not only act disabled (1.17.0).
    // The same factor applies in both themes: it dims the label and the box.
    opacity: t ? Ej : 1,
    ...e ? {
      backgroundColor: "var(--color-accent-soft)",
      color: "var(--color-ink)",
      borderColor: "var(--color-accent)",
      boxShadow: "inset 3px 0 var(--color-accent)"
    } : {}
  };
}
function Pj(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function fc(e) {
  return e.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "assemblash-export";
}
function Tj(e) {
  return e < 1024 ? u("export.bytes", { count: xe(e) }) : e < 1024 * 1024 ? `${xe(Math.round(e / 102.4) / 10)} KB` : `${xe(Math.round(e / (1024 * 1024) * 10) / 10)} MB`;
}
function $r(e) {
  return mm.find((t) => t.id === e)?.label ?? e.toUpperCase();
}
function Tu(e) {
  return e instanceof Ze ? bm(e) ?? `${e.message} (${e.code})` : u("errors.unexpected", { message: String(e) });
}
function Ct(e) {
  return xe(tj(e));
}
function Rj(e) {
  if (e.page !== null && e.reason !== null) {
    const t = xe(e.page);
    return e.project && e.layerId ? u("export.vectorFallbackPageProjectLayer", {
      page: t,
      project: e.project,
      layer: e.layerId,
      reason: e.reason
    }) : e.layerId ? u("export.vectorFallbackPageLayer", { page: t, layer: e.layerId, reason: e.reason }) : e.project ? u("export.vectorFallbackPageProject", { page: t, project: e.project, reason: e.reason }) : u("export.vectorFallbackPage", { page: t, reason: e.reason });
  }
  return e.project ? `${e.project}: ${e.message}` : e.message;
}
function Fr(e) {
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
const Ru = 3;
function Ij({ layout: e, page: t, note: n }) {
  const c = e.pageWidthMm > 0 && e.pageHeightMm > 0 ? Math.min(44 / e.pageWidthMm, 36 / e.pageHeightMm) : 1, l = Math.max(4, e.pageWidthMm * c), d = Math.max(4, e.pageHeightMm * c), f = (52 - l) / 2, p = (44 - d) / 2, h = Math.max(2, e.artworkWidthMm * c), v = Math.max(2, e.artworkHeightMm * c), g = (52 - h) / 2, b = (44 - v) / 2, x = e.pageSize === "canvas" ? u("export.pagePreviewCanvasSize", {
    width: Ct(e.pageWidthMm),
    height: Ct(e.pageHeightMm),
    ptWidth: xe(t.width),
    ptHeight: xe(t.height)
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
      /* @__PURE__ */ a.jsx(X, { id: "export-page-size-mm", size: "sm", fw: 600, children: x }),
      /* @__PURE__ */ a.jsx(X, { id: "export-page-padding", size: "xs", children: w }),
      n ? /* @__PURE__ */ a.jsx(X, { id: "export-page-mixed", size: "xs", children: n }) : null
    ] })
  ] }) });
}
function Mj({ host: e, controller: t }) {
  const [n, o] = m.useState("png"), [r, s] = m.useState(ju), [i, c] = m.useState(Zs), [l, d] = m.useState(!1), [f, p] = m.useState("auto"), [h, v] = m.useState({ status: "loading" }), [g, b] = m.useState(null), [x, w] = m.useState(/* @__PURE__ */ new Set()), [N, j] = m.useState(""), [k, T] = m.useState(null), [A, L] = m.useState(ha), [C, M] = m.useState(ma), [P, O] = m.useState("assemblash-export"), [D, F] = m.useState(null), [_, V] = m.useState([]), [R, E] = m.useState(null), [I, $] = m.useState(!1), [B, G] = m.useState(!1), [z, Y] = m.useState(null), [Q, ae] = m.useState(null);
  Me();
  const re = m.useRef(null), ue = m.useRef(0), fe = m.useRef(0), Ne = e.document(), te = e.pageSet(), W = n === "pdf", le = n === "svg" || W && A === "vector", pe = uc.find((q) => q.id === r) ?? uc[0], me = h.status === "ready" ? h.list : null, ee = me !== null && me.pages.length > 1, U = lj(f, W, te !== null), H = U === "set" && te !== null, K = H || !me ? null : ee ? dj(me.pages, U === "set" ? "all" : U, g, x) : [...me.pages], ne = K?.[0] ?? (Ne ? { width: Ne.canvas.width, height: Ne.canvas.height } : null), Pe = ne ? { canvas: { width: ne.width, height: ne.height } } : null, Le = K !== null && fj(K), we = K ? K.some((q) => q.bleed) || !ee && Ne !== null && ku(Ne) : Ne !== null && ku(Ne), ke = !W && K !== null && K.length > 1, st = W && Pe ? dc(Pe, C) : null, _e = ee && U === "selected" ? k ?? (x.size === 0 ? { kind: "empty", value: "" } : null) : null, Se = h.status !== "ready" || _e !== null || K !== null && K.length === 0;
  function wt(q) {
    const be = K?.length ? K : ne ? [ne] : [];
    return le ? 1 : Nu(be, q);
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
      const J = ij(await Rf(q));
      if (kn !== fe.current) return;
      const de = J?.pages ?? [], ft = e.document()?.id, qt = de.find((Be) => Be.id === be) ?? de.find((Be) => Be.id === ft) ?? de[0] ?? null, Ae = uj(de, Fe);
      b(qt?.id ?? null), w(Ae), j(ea(Cu(de, Ae))), T(null), v({ status: "ready", list: J });
    } catch (J) {
      kn === fe.current && v({ status: "failed", text: Tu(J) });
    }
  }
  function Rt(q) {
    q !== U && (Qe(), p(q), q === "selected" && me && x.size === 0 && g && tn(/* @__PURE__ */ new Set([g])));
  }
  function tn(q) {
    w(q), j(me ? ea(Cu(me.pages, q)) : ""), T(null);
  }
  function It(q, be) {
    Qe();
    const Fe = new Set(x);
    be ? Fe.add(q) : Fe.delete(q), tn(Fe);
  }
  function Yn(q) {
    if (Qe(), j(q), !me) return;
    const be = cj(q, me.pages.length);
    T(be.ok ? null : be.problem), be.ok ? w(new Set(be.numbers.map((Fe) => me.pages[Fe - 1].id))) : be.problem.kind === "empty" && w(/* @__PURE__ */ new Set());
  }
  function Xn() {
    if (!ne || !Pe) return u("export.noProject");
    if (h.status === "loading") return u("export.pagesLoading");
    if (h.status === "failed") return "";
    if (H && te)
      return A === "vector" ? u("export.pageSetVectorSummary", { count: xe(te.count), set: te.set }) : u("export.pageSetSummary", { count: xe(te.count), set: te.set });
    if (_e || K && K.length === 0) return u("export.noPages");
    if (ke && K) {
      const Ae = pj(fc(P), K, gm(n)), Be = Ae.length > Ru ? `${Ae.slice(0, Ru - 1).join(", ")} … ${Ae.at(-1)}` : Ae.join(", ");
      return `${Ke("export.batchSummary", Ae.length, { format: $r(n), pages: ea(K.map((Xe) => Xe.number)) })} ${Be}`;
    }
    const q = ta(ne, wt(pe.longEdge)), be = `${xe(q.width)} × ${xe(q.height)}`;
    if (n === "svg") return `${be} · ${u("export.svgSummary")}`;
    if (!W) return `${be} · ${u("export.imageSummary", { format: $r(n) })}`;
    const Fe = dc(Pe, C), kn = Ct(Fe.pageWidthMm), J = Ct(Fe.pageHeightMm), de = A === "vector" ? u("export.vectorPdfSummary", { width: kn, height: J }) : u("export.rasterPdfSummary", { pixels: be, width: kn, height: J }), ft = K ?? null;
    return ft ? `${ee ? Ke("export.pdfPagesNumbered", ft.length, { pages: ea(ft.map((Ae) => Ae.number)) }) : Ke("export.pdfPages", ft.length)} · ${de}` : de;
  }
  m.useEffect(() => {
    const q = () => {
      const be = e.document(), Fe = e.project();
      if (!be || !Fe) {
        e.say(u("export.projectRequired"), "error");
        return;
      }
      Qe(), O(fc(be.name ?? Fe)), o("png"), s(ju), c(Zs), d(!1), p("auto"), L(ha), M(ma), Y(Fe), G(!0), pn(Fe, be.id, /* @__PURE__ */ new Set());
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
    const Fe = wt(pe.longEdge), kn = ta(ne, Fe), J = $r(n), de = fc(P);
    O(de);
    const ft = ke && K ? vm(de, K) : de, qt = {
      ...rj({
        format: n,
        quality: i,
        pageSet: H && te ? te.set : null,
        pdfMode: A,
        pageSize: C
      }),
      ...W && l && we ? { print: !0 } : {},
      ...me && K ? hj(me, K, W) : {}
    }, Ae = n === "svg" && !me?.named;
    n === "svg" && (qt.format = "svg");
    const Be = sj(n, z, be, ft, !Ae);
    Qe();
    const Xe = ue.current, qe = () => Xe !== ue.current;
    $(!0), await e.guard(u("export.openButton"), async () => {
      if (!qe())
        try {
          const Te = Ae ? { path: "", ...kn, bytes: 0 } : await Dv(z, ft, Fe, qt), Ge = Te.files && Te.files.length > 1 ? Te.files : null, Mt = Ge ? Ge.length : W && Te.pages !== void 0 ? Te.pages : null;
          if (Mt !== null ? e.say(Ke("export.exportedCount", Mt, { format: J })) : Ae || e.say(u("export.exported", { width: xe(Te.width), height: xe(Te.height), format: J })), qe()) return;
          let nn, Wo = Be.filename;
          if (Ge) {
            const Ko = [];
            for (const Xi of Ge) {
              const Gs = Xi.path.slice(Xi.path.lastIndexOf("/") + 1), Ad = Gs.lastIndexOf(".");
              if (Ko.push({ name: Gs, data: await Ea(Na(z, Gs.slice(0, Ad), Gs.slice(Ad + 1)), Xi) }), qe()) return;
            }
            nn = await Nj(Ko), Wo = `${ft}.zip`;
          } else
            nn = Ae ? await ti(Be.url) : await Ea(Be.url, Te);
          if (qe()) return;
          re.current = URL.createObjectURL(nn), ae({ url: re.current, filename: Wo }), V(oj(Te.warnings).map((Ko) => (
            // Only a page set has pages of more than one project.
            H || Ko.project !== z ? Ko : { ...Ko, project: null }
          )));
          const Yi = Tj(Ae || Ge ? nn.size : Te.bytes);
          E(Ge ? Ke("export.readyFiles", Ge.length, { format: J, size: Yi }) : Mt !== null ? Ke("export.readyCount", Mt, { format: J, size: Yi }) : `${xe(Te.width)} × ${xe(Te.height)} ${u("export.ready", { format: J, size: Yi })}`), Ae && e.say(u("export.exported", { width: xe(Te.width), height: xe(Te.height), format: J }));
        } catch (Te) {
          throw qe() || (F({ code: Te instanceof Ze ? Te.code : "unexpected", text: Tu(Te) }), Te instanceof Ze && (Te.code === "pageListChanged" || Te.code === "noSuchPage") && await pn(z, g, x)), Te;
        }
    }), qe() || $(!1);
  }
  const wo = H && te ? te.count : K?.length ?? 1, Uo = I ? wo > 1 ? u("export.renderingPages", { count: xe(wo) }) : u("export.renderingSize", (() => {
    const q = ne ? ta(ne, wt(pe.longEdge)) : { width: 0, height: 0 };
    return { width: xe(q.width), height: xe(q.height) };
  })()) : R ?? Xn(), jo = ee && me ? [
    { id: "this", icon: "ph-file", label: u("export.pagesCurrent", { page: xe(me.pages.find((q) => q.id === g)?.number ?? 1) }) },
    { id: "selected", icon: "ph-check-square", label: u("export.pagesSelected") },
    { id: "all", icon: "ph-files", label: Ke("export.pagesAll", me.pages.length) }
  ] : [{ id: "this", icon: "ph-file", label: u("export.pagesThis") }];
  W && te && jo.push({ id: "set", icon: "ph-stack", label: u("export.pagesSet", { count: xe(te.count), set: te.set }) });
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
              at(q), s(be), c(Zs), d(!1), f === "set" && p("auto"), L(ha), M(ma), Qe();
            },
            children: [
              $r(q),
              " · ",
              Fe
            ]
          },
          q + be
        ))
      ] }),
      /* @__PURE__ */ a.jsx(X, { fw: 600, children: u("export.format") }),
      /* @__PURE__ */ a.jsx(Dn, { id: "export-formats", role: "radiogroup", "aria-label": u("export.format"), cols: { base: 2, xs: 3, md: 5 }, spacing: "xs", onKeyDown: Fr, children: mm.map((q) => /* @__PURE__ */ a.jsx(Ut, { component: "button", type: "button", "data-format": q.id, role: "radio", "aria-checked": n === q.id, withBorder: !0, p: "xs", style: Or(n === q.id), onClick: () => at(q.id), children: /* @__PURE__ */ a.jsxs(he, { gap: 4, children: [
        /* @__PURE__ */ a.jsxs(je, { gap: "xs", children: [
          /* @__PURE__ */ a.jsx("i", { className: `ph ${q.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ a.jsx("b", { children: q.label })
        ] }),
        /* @__PURE__ */ a.jsx(X, { size: "xs", children: u(q.detail) })
      ] }) }, q.id)) })
    ] }),
    B && h.status === "failed" && z ? /* @__PURE__ */ a.jsx(vj, { text: h.text, retry: () => {
      Qe(), pn(z, g ?? Ne?.id ?? null, x);
    } }) : null,
    B && z && jo.length > 1 ? /* @__PURE__ */ a.jsx(
      bj,
      {
        project: z,
        pages: me?.pages ?? [],
        options: jo,
        scope: ee || U === "set" ? U : "this",
        selected: x,
        range: N,
        problem: _e,
        choiceStyle: Or,
        onKeyDown: Fr,
        onScope: Rt,
        onToggle: It,
        onRange: Yn
      }
    ) : null,
    n === "pdf" ? /* @__PURE__ */ a.jsxs(he, { gap: "xs", children: [
      /* @__PURE__ */ a.jsx(X, { fw: 600, children: u("export.pdfMode") }),
      /* @__PURE__ */ a.jsx(Dn, { id: "export-pdf-mode", role: "radiogroup", "aria-label": u("export.pdfMode"), cols: 2, spacing: "xs", onKeyDown: Fr, children: Z0.map((q) => /* @__PURE__ */ a.jsx(Ut, { component: "button", type: "button", "data-pdf-mode": q.id, role: "radio", "aria-checked": A === q.id, withBorder: !0, p: "xs", style: Or(A === q.id), onClick: () => {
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
      /* @__PURE__ */ a.jsx(Dn, { id: "export-page-size", role: "radiogroup", "aria-label": u("export.pageSize"), cols: { base: 2, xs: 4 }, spacing: "xs", onKeyDown: Fr, children: Q0.map((q) => {
        const be = Pe ? dc(Pe, q.id) : null;
        return /* @__PURE__ */ a.jsx(Ut, { component: "button", type: "button", "data-page-size": q.id, role: "radio", "aria-checked": C === q.id, withBorder: !0, p: "xs", style: Or(C === q.id), onClick: () => {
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
        Ij,
        {
          layout: st,
          page: ne,
          note: Le && K ? u("export.pagesMixed", { page: xe(K[0].number) }) : null
        }
      ) : null
    ] }) : null,
    /* @__PURE__ */ a.jsxs(he, { id: "export-resolution-row", "aria-disabled": le, gap: "xs", children: [
      /* @__PURE__ */ a.jsx(X, { fw: 600, children: u("export.resolution") }),
      /* @__PURE__ */ a.jsx(je, { id: "export-options", role: "radiogroup", "aria-label": u("export.resolution"), "aria-disabled": le, grow: !0, onKeyDown: Fr, children: uc.map((q) => {
        const be = ne ? ta(ne, Nu(K?.length ? K : [ne], q.longEdge)) : null;
        return /* @__PURE__ */ a.jsx(Ut, { component: "button", type: "button", "data-resolution": q.id, disabled: le, role: "radio", "aria-checked": r === q.id && !le, withBorder: !0, p: "xs", style: Or(r === q.id && !le, le), onClick: () => {
          s(q.id), Qe();
        }, children: /* @__PURE__ */ a.jsxs(he, { gap: 4, children: [
          /* @__PURE__ */ a.jsxs(je, { gap: "xs", children: [
            /* @__PURE__ */ a.jsx("i", { className: `ph ${q.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ a.jsx("b", { children: q.id === "original" ? u("export.original") : q.id === "8k" ? u("export.resolution8k") : q.label })
          ] }),
          /* @__PURE__ */ a.jsx(X, { size: "sm", children: be ? `${xe(be.width)} × ${xe(be.height)}` : u(q.id === "original" ? "export.documentSize" : `export.longEdge${q.id}`) })
        ] }) }, q.id);
      }) })
    ] }),
    n === "jpeg" ? /* @__PURE__ */ a.jsx(mr, { id: "export-quality", label: u("export.quality"), description: u("export.qualityHint"), value: i, min: 1, max: 100, step: 1, clampBehavior: "strict", allowDecimal: !1, required: !0, onChange: (q) => {
      Qe(), c(typeof q == "number" ? q : Number(q) || Zs);
    } }) : null,
    n === "pdf" && we ? /* @__PURE__ */ a.jsx(un, { id: "export-print", label: u("export.print"), description: u("export.printHint"), checked: l, onChange: (q) => {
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
          children: Rj(q)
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
          I ? u("export.rendering") : u("export.confirm", { format: $r(n) })
        ] })
      ] })
    ] })
  ] }) }) }) });
}
function Aj(e) {
  const t = Pj("export-dialog-mount"), n = { current: null };
  return We("export", t, /* @__PURE__ */ a.jsx(Mj, { host: e, controller: n })), { open: () => {
    n.current ? n.current() : queueMicrotask(() => n.current?.());
  } };
}
function Iu(e, t, n) {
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
function nd(e) {
  if (e.length === 0) return { x: 0, y: 0, width: 0, height: 0 };
  const t = e.map(Oa), n = Math.min(...t.map((i) => i.x)), o = Math.min(...t.map((i) => i.y)), r = Math.max(...t.map((i) => i.x + i.width)), s = Math.max(...t.map((i) => i.y + i.height));
  return { x: n, y: o, width: r - n, height: s - o };
}
function ym(e, t) {
  const n = e.width ?? 0, o = e.height ?? 0;
  if (!(n > 0) || !(o > 0)) return { width: 300, height: 200 };
  const r = Math.min(t.width / n, t.height / o, 1);
  return {
    width: Math.max(1, Math.round(n * r)),
    height: Math.max(1, Math.round(o * r))
  };
}
function xm(e, t, n, o = !1) {
  const r = n.width / (o ? t.width : Math.max(1, t.width)), s = n.height / (o ? t.height : Math.max(1, t.height)), i = n.x + (e.x + e.width / 2 - t.x) * r, c = n.y + (e.y + e.height / 2 - t.y) * s, l = o ? e.width * r : Math.max(1, e.width * r), d = o ? e.height * s : Math.max(1, e.height * s);
  return {
    x: i - l / 2,
    y: c - d / 2,
    width: l,
    height: d
  };
}
function pc(e) {
  const t = new DataView(new ArrayBuffer(8));
  return t.setFloat64(0, e), t.setBigUint64(0, t.getBigUint64(0) + 1n), t.getFloat64(0);
}
function Dj(e, t, n, o, r, s, i = [e]) {
  if (![e.x, e.y, e.width, e.height, t, o, r].every(Number.isFinite)) return null;
  const c = n.includes("e") ? 1 : n.includes("w") ? -1 : 0, l = n.includes("s") ? 1 : n.includes("n") ? -1 : 0, d = Iu(o, r, -t), f = c * d.x * (s.centre ? 2 : 1), p = l * d.y * (s.centre ? 2 : 1);
  if (f === 0 && p === 0) return { ...e };
  if (!(e.width > 0 && e.height > 0) || i.length === 0 || i.some((C) => !Number.isFinite(C.width) || !Number.isFinite(C.height) || C.width <= 0 || C.height <= 0)) return null;
  const h = 1 + f / e.width, v = 1 + p / e.height;
  if (![h, v].every(Number.isFinite)) return null;
  const g = Math.max(...i.map((C) => Math.min(1, C.width) / C.width)), b = Math.max(...i.map((C) => Math.min(1, C.height) / C.height));
  let x, w;
  if (s.ratio) {
    const C = c && l ? Math.abs(h - 1) >= Math.abs(v - 1) ? h : v : c ? h : v;
    x = w = Math.max(C, g, b);
  } else
    x = c ? Math.max(h, g) : 1, w = l ? Math.max(v, b) : 1;
  for (let C = 0; C < 4; C += 1) {
    const M = i.some((O) => O.width * x < Math.min(1, O.width)), P = i.some((O) => O.height * w < Math.min(1, O.height));
    if (!M && !P) break;
    s.ratio ? x = w = pc(x) : (M && (x = pc(x)), P && (w = pc(w)));
  }
  if (x === 1 && w === 1) return { ...e };
  const N = e.width * x, j = e.height * w, k = Iu(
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
function Lj(e, t) {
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
function zj(e, t, n) {
  const o = (e.transform.rotation ?? 0) * Math.PI / 180, r = Math.cos(o), s = Math.sin(o), i = e.transform.flipHorizontal ? -1 : 1, c = e.transform.flipVertical ? -1 : 1, l = (n.width - t.width) / 2, d = (n.height - t.height) / 2, f = n.x - t.x, p = n.y - t.y;
  if (e.type === "text" || e.type === "group") {
    const k = r * i * l - s * c * d, T = s * i * l + r * c * d, A = e.type === "group" && (i < 0 || c < 0), L = [1, 0, 0, 1, f + (A ? 0 : l) - k, p + (A ? 0 : d) - T];
    return L.every(Number.isFinite) ? L : null;
  }
  const h = n.width / t.width, v = n.height / t.height, g = r * r * h + s * s * v, b = r * s * (h - v), x = s * s * h + r * r * v, w = t.x + t.width / 2, N = t.y + t.height / 2, j = [g, b, b, x, n.x + n.width / 2 - g * w - b * N, n.y + n.height / 2 - b * w - x * N];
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
function Oj(e, t, n, o) {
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
    const g = (x) => Math.hypot(x.clientX - d.x, x.clientY - d.y) > 3, b = (x) => {
      const w = Math.min(l.right, Math.max(l.left, x.clientX)), N = Math.min(l.bottom, Math.max(l.top, x.clientY));
      return {
        left: Math.min(d.x, w),
        top: Math.min(d.y, N),
        right: Math.max(d.x, w),
        bottom: Math.max(d.y, N)
      };
    };
    window.addEventListener("pointermove", (x) => {
      if (x.pointerId !== i.pointerId || !h && !g(x)) return;
      if (!c || !n()) return v();
      h || (h = document.createElement("div"), h.className = "selection-marquee", t.append(h));
      const w = b(x);
      h.style.left = `${100 * (w.left - l.left) / l.width}%`, h.style.top = `${100 * (w.top - l.top) / l.height}%`, h.style.width = `${100 * (w.right - w.left) / l.width}%`, h.style.height = `${100 * (w.bottom - w.top) / l.height}%`;
    }, p), window.addEventListener("pointerup", (x) => {
      if (x.pointerId !== i.pointerId || (v(), x.button !== 0 || !n())) return;
      if (!h && !g(x)) {
        s(document.elementFromPoint(x.clientX, x.clientY)) && o([], !1);
        return;
      }
      if (!c) return;
      const w = b(x), N = [...t.querySelectorAll(".layer-hitbox")].filter((j) => {
        const k = j.getBoundingClientRect();
        return k.right >= w.left && k.left <= w.right && k.bottom >= w.top && k.top <= w.bottom;
      }).map((j) => j.dataset.id).filter((j) => !!j);
      o(N, i.shiftKey);
    }, p), window.addEventListener("pointercancel", v, p), window.addEventListener("blur", v, p), window.addEventListener("wheel", v, { ...p, capture: !0, passive: !0 }), window.addEventListener("pointerdown", v, { ...p, capture: !0 });
  }), () => r?.();
}
const hc = ["context.duplicate", "context.lock", "context.unlock", "context.bringForward", "context.sendBackward", "context.delete"];
function $j({ commands: e, protectedLayer: t }) {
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
function Fj(e, t, n) {
  let o = 0;
  const r = () => {
    o = 0;
    const c = t.querySelector(".handle-box")?.getBoundingClientRect(), l = e.firstElementChild;
    if (!c || !l) {
      e.hidden = !0;
      return;
    }
    e.hidden = !1;
    const d = t.getBoundingClientRect(), f = n(), p = d.left + f.left, h = d.left + t.clientWidth - f.right, v = d.top + f.top, g = d.top + t.clientHeight - f.bottom, { width: b, height: x } = l.getBoundingClientRect(), w = c.top - x - 46, N = c.bottom + 14, j = w >= v ? w : N;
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
  let i;
  return {
    reposition: s,
    set(c, l) {
      if (!c.length) {
        e.hidden = !0, i?.(), i = void 0;
        return;
      }
      const d = c.filter((f) => f.kind === "item" && hc.includes(f.key));
      d.sort((f, p) => hc.indexOf(f.key) - hc.indexOf(p.key)), i = We("selection-tools", e, /* @__PURE__ */ a.jsx($j, { commands: d, protectedLayer: l })), o || (o = requestAnimationFrame(r));
    }
  };
}
const _j = 0.1, Bj = 8, Vj = [0.125, 0.1768, 0.25, 0.3536, 0.5, 0.7071, 1], Hj = 2048, qj = 4096, Uj = 32;
function $a(e) {
  return Number.isFinite(e) ? Math.min(Bj, Math.max(_j, e)) : 1;
}
function jm(e, t, n = Hj) {
  const o = Math.max(e.width, e.height), r = Vj, s = Number.isFinite(t) && t > 0 ? Math.min(1, t) : 1;
  let i = r.find((c) => c >= s - 1e-9) ?? 1;
  if (Number.isFinite(o) && o > 0 && o * i > n) {
    const c = r.filter((l) => o * l <= n);
    i = c.length > 0 ? c[c.length - 1] : Math.max(1e-4, Math.floor(n / o * 1e4) / 1e4);
  }
  return i;
}
function Sm(e, t) {
  return Number.isFinite(t) && t > e * 1.001;
}
function km(e, t, n) {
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
function Cm(e, t, n, o = 0, r = qj) {
  if (![e.width, e.height, t.x, t.y, t.width, t.height, n].every(Number.isFinite) || e.width <= 0 || e.height <= 0 || t.width <= 0 || t.height <= 0 || n <= 0) return null;
  let s = Math.fround(Math.min(n, Uj));
  const i = Math.min(e.width, t.x + t.width) - Math.max(0, t.x), c = Math.min(e.height, t.y + t.height) - Math.max(0, t.y);
  if (i <= 0 || c <= 0) return null;
  const l = Math.max(i, c) * s;
  if (l > r - 2 && (s = Math.fround(s * ((r - 2) / l))), !(s > 0)) return null;
  const d = (b, x, w) => {
    const N = Math.floor(w * s + 1e-9);
    if (N < 1) return null;
    const j = Math.min(N, Math.max(0, Math.floor(b * s + 1e-9))), k = Math.min(N, Math.max(0, Math.ceil((b + x) * s - 1e-9)));
    if (k <= j) return null;
    const T = Math.max(0, Math.floor((r - (k - j)) / 2)), A = Math.max(0, Math.min(Math.round(o), T));
    return { from: Math.max(0, j - A), to: Math.min(N, k + A) };
  }, f = d(t.x, t.width, e.width), p = d(t.y, t.height, e.height);
  if (!f || !p) return null;
  const h = (b, x, w) => {
    const N = b / s;
    let j = (x - b) / s;
    for (let k = 0; k < 8 && N + j > w; k += 1) j *= 1 - 2 ** -52;
    return N + j > w && (j = Math.max(0, w - N) * (1 - 2 ** -40)), { start: N, length: j };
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
function Nm(e, t, n, o = 0) {
  const r = Math.max(0, t.x), s = Math.max(0, t.y), i = Math.min(n.width, t.x + t.width), c = Math.min(n.height, t.y + t.height);
  return e.x <= r + o && e.y <= s + o && e.x + e.w >= i - o && e.y + e.h >= c - o;
}
function od(e, t) {
  const n = e.width >= e.height, o = n ? e.width : e.height, r = Math.max(1, Math.round(o * t)), s = r / o;
  return {
    width: n ? r : e.width * s,
    height: n ? e.height * s : r,
    scale: s
  };
}
function Em(e, t, n, o) {
  const r = Number.isFinite(o) && o > 0 ? o : 1, s = (d) => Math.floor(d * r + 1e-6) / r, i = (d, f, p, h) => {
    const v = Math.max(0, f - p - h), g = Math.max(0, v - Math.max(0, Math.min(n, v / 2))), b = d + p;
    return { before: Math.max(0, s(b + g) - b), after: s(g) };
  }, c = i(e.left, e.width, t.left, t.right), l = i(e.top, e.height, t.top, t.bottom);
  return { left: c.before, right: c.after, top: l.before, bottom: l.after };
}
function Wj(e, t, n, o) {
  const r = (s, i, c, l, d) => {
    const f = s + l;
    return { min: Math.min(f, s + i - d - c), max: f };
  };
  return {
    left: r(e.left, e.width, t.width, n.left + o.left, n.right + o.right),
    top: r(e.top, e.height, t.height, n.top + o.top, n.bottom + o.bottom)
  };
}
function Kj(e) {
  if (typeof e != "string") return !1;
  const t = /^v?(\d+)\.(\d+)\.(\d+)(?![\d.])/.exec(e.trim());
  if (!t) return !1;
  const [n, o, r] = [Number(t[1]), Number(t[2]), Number(t[3])];
  return n !== 1 ? n > 1 : o !== 16 ? o > 16 : r >= 1;
}
function Gj(e) {
  const t = [137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82];
  if (e.length < 24 || t.some((o, r) => e[r] !== o)) return null;
  const n = (o) => (e[o] << 24 | e[o + 1] << 16 | e[o + 2] << 8 | e[o + 3]) >>> 0;
  return { width: n(16), height: n(20) };
}
function Mu(e, t) {
  return Math.abs(e.width - t.width) <= 1 && Math.abs(e.height - t.height) <= 1;
}
const Yj = "Aa Bb 0123", Xo = /* @__PURE__ */ new Map(), Oc = /* @__PURE__ */ new WeakMap(), $c = /* @__PURE__ */ new WeakSet();
function Xj(e) {
  let t = Xo.get(e);
  if (!t && (t = ti(e).catch((n) => {
    throw Xo.delete(e), n;
  }), Xo.set(e, t), Xo.size > 64)) {
    const n = Xo.keys().next().value;
    n && Xo.delete(n);
  }
  return t;
}
function Fc(e) {
  for (const t of e.querySelectorAll("img[data-font-specimen]")) {
    const n = Oc.get(t);
    n && URL.revokeObjectURL(n), Oc.delete(t), $c.add(t), t.removeAttribute("src");
  }
}
function Jj(e, t, n) {
  const o = window.document.createElement("span");
  o.className = "font-specimen";
  const r = window.document.createElement("img");
  r.className = "font-specimen-image", r.dataset.fontSpecimen = "", r.alt = "", r.setAttribute("aria-hidden", "true");
  const s = window.document.createElement("span");
  s.className = "font-specimen-status", s.hidden = !0, o.append(r, s), e.append(o), Xj(t).then((i) => {
    if (!r.isConnected || $c.has(r)) return;
    const c = URL.createObjectURL(i);
    Oc.set(r, c), r.src = c, s.hidden = !0;
  }).catch(() => {
    !r.isConnected || $c.has(r) || (s.textContent = u(n), s.hidden = !1);
  });
}
function Zj(e) {
  return e.find((t) => t.weight === 400 && t.style === "normal") ?? e.find((t) => t.style === "normal") ?? e[0] ?? null;
}
function Pm(e, t, n = Yj) {
  Jj(e, kc(t, n), "fonts.previewUnavailable");
}
function Tm(e, t) {
  return t.filter((n) => n.family === e).sort((n, o) => n.weight - o.weight);
}
let Qj = 0;
function eS({ host: e, value: t, disabled: n, label: o, onCommit: r }) {
  const s = m.useMemo(() => ({ initialFamily: t, initialDisabled: n }), []);
  return m.useEffect(() => {
    s.setFamily?.(t), s.setDisabled?.(n);
  }, [s, t, n]), s.label = o, /* @__PURE__ */ a.jsx("span", { className: "font-selector", children: /* @__PURE__ */ a.jsx(Rm, { host: e, actions: s, onCommit: r }) });
}
let tS = 0;
function nS(e, t) {
  const n = e.trim().toLowerCase();
  return n ? t.families.find((o) => o.toLowerCase() === n) ?? null : null;
}
function oS({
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
      return t && Pm(c, t), () => Fc(c);
  }, [t]), /* @__PURE__ */ a.jsx("li", { ref: i, id: r, "data-family": e, className: n ? "active" : void 0, "aria-selected": o, onMouseDown: s, children: /* @__PURE__ */ a.jsxs(Re.Option, { value: e, active: n, selected: o, children: [
    /* @__PURE__ */ a.jsx("span", { className: "font-selector-family", children: e }),
    /* @__PURE__ */ a.jsx(X, { component: "span", size: "xs", c: "dimmed", className: "font-selector-faces", children: t ? `${t.style === "italic" ? u("fonts.styleItalic") : u("fonts.styleNormal")} ${xe(t.weight)}` : u("fonts.facesUnknown") }),
    !t && /* @__PURE__ */ a.jsx("span", { className: "font-specimen-status", children: u("fonts.previewUnavailable") })
  ] }) });
}
function Rm({
  host: e,
  onCommit: t,
  actions: n
}) {
  Me();
  const [o, r] = m.useState(n.initialFamily), [s, i] = m.useState(!1), [c, l] = m.useState(n.initialDisabled), [d, f] = m.useState(-1), p = m.useRef(null), h = m.useRef(""), v = m.useMemo(() => `font-selector-options-${++tS}`, []), g = $l({
    loop: !0,
    onDropdownClose: () => f(-1)
  }), b = e.store(), x = o.trim().toLowerCase(), w = x ? b.families.filter((C) => C.toLowerCase().includes(x)) : b.families, N = m.useCallback(() => {
    g.closeDropdown(), f(-1);
  }, [g]), j = m.useCallback((C) => {
    h.current = C, r(C), i(!1), N(), p.current?.blur(), t(C);
  }, [N, t]), k = m.useCallback(() => {
    N();
    const C = p.current?.value.trim() ?? "";
    if (!C || C.toLowerCase() === h.current.toLowerCase()) return;
    const M = nS(C, e.store());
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
      C.preventDefault(), g.dropdownOpened || g.openDropdown(), w.length && f((M) => {
        const P = C.key === "ArrowDown" ? 1 : -1;
        return (M + P + w.length) % w.length;
      });
      return;
    }
    if (C.key === "Enter" && g.dropdownOpened && d >= 0) {
      const M = w[d];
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
                  w.map((C, M) => {
                    const P = Tm(C, b.faces);
                    return /* @__PURE__ */ a.jsx(
                      oS,
                      {
                        id: `${v}-${M}`,
                        family: C,
                        face: Zj(P),
                        active: M === d,
                        selected: M === d,
                        onMouseDown: (O) => {
                          O.preventDefault(), j(C);
                        }
                      },
                      C
                    );
                  }),
                  w.length === 0 && /* @__PURE__ */ a.jsx(Re.Empty, { className: "font-selector-none", children: /* @__PURE__ */ a.jsx(X, { component: "span", size: "xs", c: "dimmed", "data-i18n": "fonts.noFamilyMatches", children: u("fonts.noFamilyMatches") }) })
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
function rS(e, t) {
  const n = window.document.createElement("span");
  n.className = "font-selector";
  const o = {
    initialFamily: "",
    initialDisabled: !1
  }, r = We(
    `font-selector-${++Qj}`,
    n,
    /* @__PURE__ */ a.jsx(Rm, { host: e, onCommit: t, actions: o })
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
const Au = "Aa Bb 0123";
function _r(e) {
  if (e.length <= 1) return e[0] ?? "";
  const t = Ir();
  return new Intl.ListFormat(t === "pseudo" ? "en" : t, {
    style: "long",
    type: "conjunction"
  }).format(e);
}
function Du(e) {
  const t = e / 1048576;
  return t >= 10 ? `${xe(Math.round(t))} MB` : `${xe(Math.max(0.1, Math.round(t * 10) / 10))} MB`;
}
const Jo = /* @__PURE__ */ new Map();
function sS(e) {
  let t = Jo.get(e);
  if (!t && (t = ti(e).catch((n) => {
    throw Jo.delete(e), n;
  }), Jo.set(e, t), Jo.size > 64)) {
    const n = Jo.keys().next().value;
    n && Jo.delete(n);
  }
  return t;
}
function Lu({
  url: e,
  unavailable: t,
  generation: n
}) {
  const [o, r] = m.useState(""), [s, i] = m.useState(!1);
  return m.useEffect(() => {
    let c = !0, l = "";
    return r(""), i(!1), sS(e).then((d) => {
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
function aS({ host: e, controller: t }) {
  const [n, o] = m.useState([]), [r, s] = m.useState([]), [i, c] = m.useState(Au), [l, d] = m.useState(Au), [f, p] = m.useState([]), [h, v] = m.useState(null), [g, b] = m.useState(null), [x, w] = m.useState(!1), [N, j] = m.useState(""), [k, T] = m.useState(!1), [A, L] = m.useState(0), [C, M] = m.useState(null), P = Me(), [O, D] = m.useState(!1), F = m.useRef(n), _ = m.useRef(null), V = m.useRef(null), R = m.useRef(void 0);
  F.current = n;
  const E = m.useCallback((W, le) => {
    F.current = W, o(W), s(le), e.fontsChanged({ families: W, faces: le });
  }, [e]), I = m.useCallback(async () => {
    const W = await Lv();
    E([...W.families], [...W.faces]);
  }, [E]);
  m.useLayoutEffect(() => (t.reload = I, t.focusInstall = () => _.current?.focus(), t.hasFamilies = () => F.current.length > 0, t.setVisible = D, () => {
    window.clearTimeout(R.current), t.reload = async () => {
    }, t.focusInstall = () => {
    }, t.hasFamilies = () => !1, t.setVisible = () => {
    };
  }), [t, I]);
  const $ = m.useRef(null), B = m.useCallback(() => ($.current ??= If().then((W) => (v(W), W)).catch((W) => {
    throw $.current = null, W;
  }), $.current), []);
  m.useEffect(() => {
    B().catch(() => v(null));
  }, [B]);
  const G = m.useCallback(async () => {
    try {
      const W = await B(), le = W.packs.default ?? [], pe = W.families.filter((me) => le.includes(me.family)).reduce((me, ee) => me + ee.bytes, 0);
      j(le.length ? u("fonts.defaultPackDescription", { names: _r(le), bytes: Du(pe) }) : u("fonts.noDefaultPack")), T(!1);
    } catch (W) {
      j(W instanceof Ze ? u("fonts.packDescribeErrorCode", { error: W.message, code: W.code }) : u("fonts.packDescribeError")), T(!0);
    }
  }, [B]);
  m.useEffect(() => {
    n.length || G();
  }, [n.length, G, P]), m.useEffect(() => {
    if (!O || g) return;
    let W = !0;
    return zv().then((le) => {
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
      w(!0), e.say(u("fonts.downloadingDefault"));
      try {
        const W = await Od("default");
        await I(), await z(), e.say(u("fonts.installedFamilies", { names: _r(W.families) }));
      } finally {
        w(!1);
      }
    });
  }, [e, z, I]), Q = x || h !== null && (h.packs.default ?? []).length === 0;
  if (m.useEffect(() => {
    Ov({
      description: N,
      error: k,
      disabled: Q,
      installing: x,
      install: Y
    });
  }, [N, k, Q, x, Y]), !O) return null;
  const ae = (W) => {
    e.guard(u("fonts.installNamedPack", { pack: W }), async () => {
      try {
        await Od(W), await I(), await z(), e.say(u("fonts.installedNamedPack", { pack: W }));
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
          const H = await Fv(U);
          pe += 1;
          const K = [...new Set(H.imported.map((ne) => ne.family))];
          me.push(K.length ? `${U.name} → ${_r(K)}` : u("fonts.importedFile", { file: U.name }));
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
      const le = await $v(W);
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
            /* @__PURE__ */ a.jsx("span", { id: "install-default-label", children: x ? u("fonts.installingDefault") : u("fonts.installDefaultPack") }),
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
        (ee) => `${ee.style === "italic" ? u("fonts.styleItalic") : u("fonts.styleNormal")} ${xe(ee.weight)}`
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
          Lu,
          {
            url: kc(me, i),
            unavailable: "fonts.previewUnavailable",
            generation: A + P
          }
        ) : /* @__PURE__ */ a.jsx("span", { className: "font-specimen-status", children: u("fonts.previewUnavailable") })
      ] }, W);
    }) }),
    /* @__PURE__ */ a.jsx(
      De,
      {
        id: "font-pack-section",
        "data-testid": "font-pack-section",
        className: "font-pack-section",
        hidden: Ne.length === 0,
        value: C,
        onChange: M,
        keepMounted: !0,
        keepMountedMode: "display-none",
        children: /* @__PURE__ */ a.jsxs(De.Item, { value: "packs", children: [
          /* @__PURE__ */ a.jsx(De.Control, { children: u("fonts.morePacks") }),
          /* @__PURE__ */ a.jsx(De.Panel, { children: /* @__PURE__ */ a.jsx(he, { id: "font-pack-options", "data-testid": "font-pack-options", className: "font-pack-options", gap: "sm", children: Ne.map((W) => {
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
                  /* @__PURE__ */ a.jsx(X, { component: "span", size: "xs", c: "dimmed", children: pe.length ? u("fonts.namedPackDownload", { names: _r(le), bytes: Du(me) }) : u("fonts.namedPackInstalled", { names: _r(le) }) }),
                  /* @__PURE__ */ a.jsx(je, { gap: "xs", wrap: "wrap", className: "font-pack-samples", children: le.map((ee) => {
                    const U = r.filter((ne) => ne.family === ee).find((ne) => ne.weight === 400 && ne.style === "normal") ?? r.find((ne) => ne.family === ee), H = g?.[ee], K = U ? kc(U) : H ? `/catalogue-specimens/${H.src.replace(/^\.\//u, "")}` : null;
                    return /* @__PURE__ */ a.jsxs("span", { className: "font-pack-family", children: [
                      /* @__PURE__ */ a.jsx(X, { component: "span", size: "xs", fw: 700, className: "font-pack-family-name", children: ee }),
                      K ? /* @__PURE__ */ a.jsx(
                        Lu,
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
function iS(e, t) {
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
  return We("font-manager", t, /* @__PURE__ */ a.jsx(aS, { host: e, controller: n })), n;
}
class cS {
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
const Im = { size: "1080x1080", width: 1080, height: 1080, label: "common.square" }, Mm = { size: "1920x1080", width: 1920, height: 1080, label: "common.landscape" }, Am = { size: "2480x3508", width: 2480, height: 3508, label: "home.a4" }, Dm = { size: "1200x1800", width: 1200, height: 1800, label: "home.poster" }, lS = [
  { id: "square", label: "home.instagram", preset: Im },
  { id: "slide", label: "home.slide", preset: Mm },
  { id: "a4", label: "home.a4", preset: Am },
  { id: "poster", label: "home.poster", preset: Dm },
  { id: "custom", label: "home.custom", preset: null }
], zu = [
  Im,
  Mm,
  { size: "1080x1350", width: 1080, height: 1350, label: "common.portrait" },
  { size: "1080x1920", width: 1080, height: 1920, label: "common.story" },
  Am,
  Dm
];
function dS({
  host: e,
  controller: t
}) {
  const [n, o] = m.useState(!1), [r, s] = m.useState(""), [i, c] = m.useState(1080), [l, d] = m.useState(1080), [f, p] = m.useState("#ffffff"), [h, v] = m.useState("1080x1080"), [g, b] = m.useState(!1);
  Me(), m.useEffect(() => (t.current = (w = zu[0]) => {
    s(""), c(w?.width ?? 1080), d(w?.height ?? 1080), p("#ffffff"), v(w?.size ?? ""), o(!0);
  }, () => {
    t.current = null;
  }), [t]);
  async function x(w) {
    w.preventDefault();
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
      children: /* @__PURE__ */ a.jsx("form", { id: "new-project-form", onSubmit: (w) => {
        x(w);
      }, children: /* @__PURE__ */ a.jsxs(he, { gap: "md", children: [
        /* @__PURE__ */ a.jsx(
          nt,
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
        /* @__PURE__ */ a.jsxs(he, { gap: "xs", children: [
          /* @__PURE__ */ a.jsx(X, { fw: 600, children: u("canvas.label") }),
          /* @__PURE__ */ a.jsx(Dn, { id: "canvas-presets", cols: { base: 2, sm: 3 }, children: zu.map((w) => /* @__PURE__ */ a.jsx(
            oe,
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
        /* @__PURE__ */ a.jsxs(je, { grow: !0, align: "start", children: [
          /* @__PURE__ */ a.jsx(
            mr,
            {
              id: "new-project-width",
              label: u("common.width"),
              value: i,
              onChange: (w) => {
                c(w), v("");
              },
              min: 1,
              allowDecimal: !1,
              required: !0
            }
          ),
          /* @__PURE__ */ a.jsx(
            mr,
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
          /* @__PURE__ */ a.jsx(
            Ns,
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
function uS(e) {
  const t = document.getElementById("new-project-dialog-mount");
  if (!t) throw new Error("missing element #new-project-dialog-mount");
  const n = { current: null };
  return We("project-create", t, /* @__PURE__ */ a.jsx(dS, { host: e, controller: n })), { open: (o) => n.current?.(o) };
}
function fS({ controller: e }) {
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
    const x = t?.submit;
    f(), x?.(b);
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
function pS() {
  const e = window.document.createElement("div");
  e.dataset.island = "name-prompt", window.document.body.append(e);
  const t = {};
  We("name-prompt", e, /* @__PURE__ */ a.jsx(fS, { controller: t }));
  const n = t.open;
  if (!n) throw new Error("Mantine name prompt failed to mount");
  return {
    request(o, r, s, i) {
      n({ titleKey: o, labelKey: r, confirmKey: s, submit: i });
    }
  };
}
const hS = {
  chart: "generated.kindChart",
  table: "generated.kindTable",
  qr: "generated.kindQr"
}, Lm = {
  bar: "generated.typeBar",
  column: "generated.typeColumn",
  line: "generated.typeLine",
  area: "generated.typeArea",
  pie: "generated.typePie",
  donut: "generated.typeDonut",
  scatter: "generated.typeScatter"
};
function Ou(e) {
  return e === "qr" ? "data" : "csv";
}
function mS({ controller: e }) {
  Me();
  const [t, n] = m.useState(null), [o, r] = m.useState(!1), [s, i] = m.useState("chart"), [c, l] = m.useState("csv"), [d, f] = m.useState("bar"), [p, h] = m.useState(""), [v, g] = m.useState(null), [b, x] = m.useState(""), [w, N] = m.useState(""), [j, k] = m.useState(null), [T, A] = m.useState(!1), L = m.useCallback(() => {
    r(!1), n(null), k(null), A(!1);
  }, []);
  e.open = (D) => {
    n(D), i(D.kind), l(D.mode === "replace" ? "json" : Ou(D.kind)), f("bar"), h(""), g(null), x(D.spec), N(""), k(null), A(!1), r(!0);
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
      if (!w) throw new Error(u("generated.dataRequired"));
      return { spec: { kind: "qr", data: w } };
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
              i(F), l(Ou(F)), k(null);
            },
            data: ["chart", "table", "qr"].map((D) => ({ value: D, label: u(hS[D]) }))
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
            ji,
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
                data: Mf.map((D) => ({ value: D, label: u(Lm[D]) }))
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
            value: w,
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
            onChange: (D) => x(D.currentTarget.value),
            autosize: !0,
            minRows: 8,
            maxRows: 18,
            styles: { input: { fontFamily: "var(--mantine-font-family-monospace)", fontSize: "0.8rem" } }
          }
        ) : null,
        j ? /* @__PURE__ */ a.jsx(ks, { id: "generated-error", color: "red", variant: "light", children: j }) : null,
        /* @__PURE__ */ a.jsxs(Eo, { justify: "flex-end", gap: "sm", mt: "sm", children: [
          /* @__PURE__ */ a.jsx(oe, { type: "button", variant: "default", onClick: L, children: u("common.cancel") }),
          /* @__PURE__ */ a.jsx(oe, { id: "generated-confirm", type: "submit", loading: T, children: u(P ? "generated.replaceConfirm" : "generated.insertConfirm") })
        ] })
      ] }) })
    }
  );
}
function gS() {
  const e = window.document.createElement("div");
  e.dataset.island = "generated-dialog", window.document.body.append(e);
  const t = {};
  We("generated-dialog", e, /* @__PURE__ */ a.jsx(mS, { controller: t }));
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
let ko, gr = { phase: "idle" };
const _c = /* @__PURE__ */ new Set();
let ga = null;
const gn = {
  configure(e) {
    ko = e;
  },
  subscribe(e) {
    return _c.add(e), () => {
      _c.delete(e);
    };
  },
  snapshot: () => gr,
  busy: () => gr.phase !== "idle",
  status(e) {
    rn({ status: e });
  },
  cancel() {
    ga?.abort();
  }
};
function rn(e) {
  gr = { ...gr, ...e };
  for (const t of _c) t();
}
function zm(e) {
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
async function vS() {
  if (!gn.busy()) {
    rn({ phase: "checking", error: void 0, note: void 0 });
    try {
      const e = await aa("check");
      ko.status(e), rn({ phase: "idle", note: e.newer ? void 0 : "updates.current" });
    } catch (e) {
      rn({ phase: "idle", error: zm(e) });
    }
  }
}
function Om(e, t, n) {
  const o = t.studio?.restart;
  return !!o && e.requestId === o.requestId && t.current === (o.rolledBack ? e.current : e.target) && e.workspace === n.workspace && e.executable === n.executable && !n.tokenRequired;
}
async function bS(e) {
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
      if (Om(e, o, r)) return !0;
    } catch {
    }
  }
  return !1;
}
async function yS() {
  const e = gr.status;
  if (gn.busy() || !e?.studio?.canInstall || !e.newer || !e.latest) return;
  if (ko.canSave && !ko.canSave()) {
    rn({ phase: "idle", error: "updates.saveFailed", note: void 0 });
    return;
  }
  const t = [...crypto.getRandomValues(new Uint8Array(16))].map((r) => r.toString(16).padStart(2, "0")).join(""), n = new AbortController(), o = ko.failedWrites();
  ga = n, rn({ phase: "downloading", error: void 0, note: void 0 });
  try {
    const r = await Ca(), s = { requestId: t, current: e.current, target: e.latest, workspace: r.workspace, executable: r.executable };
    if ((await aa("install", t, e.latest, n.signal)).phase !== "ready") throw new Error();
    n.signal.throwIfAborted(), ga = null, rn({ phase: "saving" }), await ko.save(s, o), rn({ phase: "restarting" });
    try {
      await aa("restart", t);
    } catch (c) {
      if (c instanceof Ze) throw c;
    }
    if (rn({ phase: "reconnecting" }), await bS(s)) {
      window.location.reload();
      return;
    }
    rn({ phase: "idle", error: "updates.reconnectFailed" });
  } catch (r) {
    await aa("cancel", t).catch(() => {
    }), ko.discard();
    const s = n.signal.aborted;
    rn({
      phase: "idle",
      error: s ? void 0 : gr.phase === "saving" ? "updates.saveFailed" : zm(r),
      note: s ? "updates.cancelled" : void 0
    });
  } finally {
    ga = null;
  }
}
function xS(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function wS({ controller: e }) {
  const { status: t, phase: n, error: o, note: r } = m.useSyncExternalStore(gn.subscribe, gn.snapshot), s = t?.studio, i = n !== "idle", { colorScheme: c, setColorScheme: l } = Iy(), [d, f] = m.useState(!1), [p, h] = m.useState("settings-agents");
  Me();
  const v = m.useRef(null), g = m.useRef(null), b = m.useRef(null);
  function x(j = "settings-agents", k) {
    h(j), k && (v.current && (v.current.checked = k.follow), g.current && (g.current.value = k.language)), f(!0);
  }
  function w() {
    gn.busy() || f(!1);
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
  function N(j) {
    j.preventDefault(), j.nativeEvent.submitter?.value === "cancel" && w();
  }
  return /* @__PURE__ */ a.jsx(ut, { ref: b, id: "settings-dialog", "data-state": d ? "open" : "closed", opened: d, onClose: w, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, keepMountedMode: "display-none", children: /* @__PURE__ */ a.jsx("form", { id: "settings-form", onSubmit: N, children: /* @__PURE__ */ a.jsxs(he, { gap: "md", children: [
    /* @__PURE__ */ a.jsxs(je, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ a.jsxs("div", { children: [
        /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", children: u("settings.preferences") }),
        /* @__PURE__ */ a.jsx(X, { component: "h2", fw: 700, children: u("settings.openButton") })
      ] }),
      /* @__PURE__ */ a.jsx(oe, { id: "settings-close", type: "submit", value: "cancel", variant: "subtle", disabled: i, title: u("common.close"), "aria-label": u("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ a.jsxs(De, { value: p, onChange: (j) => {
      i || h(j);
    }, variant: "separated", keepMounted: !0, keepMountedMode: "display-none", children: [
      /* @__PURE__ */ a.jsxs(De.Item, { id: "settings-agents", className: "settings-section", value: "settings-agents", children: [
        /* @__PURE__ */ a.jsx(De.Control, { children: /* @__PURE__ */ a.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ a.jsx("i", { className: "ph ph-robot", "aria-hidden": "true" }),
          /* @__PURE__ */ a.jsxs(he, { gap: 0, children: [
            /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", children: u("settings.collaboration") }),
            /* @__PURE__ */ a.jsx(X, { id: "settings-agents-heading", fw: 600, children: u("settings.aiAgents") })
          ] })
        ] }) }),
        /* @__PURE__ */ a.jsx(De.Panel, { children: /* @__PURE__ */ a.jsxs(he, { gap: "sm", children: [
          /* @__PURE__ */ a.jsx(oe, { id: "agents", type: "button", leftSection: /* @__PURE__ */ a.jsx("i", { className: "ph ph-plugs-connected", "aria-hidden": "true" }), children: u("agents.dialogTitle") }),
          /* @__PURE__ */ a.jsx(un, { id: "setting-follow", ref: v, defaultChecked: !0, label: u("agents.followChanges") }),
          /* @__PURE__ */ a.jsx(X, { size: "sm", c: "dimmed", children: u("agents.followHint") })
        ] }) })
      ] }),
      /* @__PURE__ */ a.jsxs(De.Item, { id: "settings-document", className: "settings-section", value: "settings-document", children: [
        /* @__PURE__ */ a.jsx(De.Control, { children: /* @__PURE__ */ a.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ a.jsx("i", { className: "ph ph-file", "aria-hidden": "true" }),
          /* @__PURE__ */ a.jsxs(he, { gap: 0, children: [
            /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", children: u("settings.project") }),
            /* @__PURE__ */ a.jsx(X, { id: "settings-document-heading", fw: 600, children: u("settings.projectActions") })
          ] })
        ] }) }),
        /* @__PURE__ */ a.jsx(De.Panel, { children: /* @__PURE__ */ a.jsxs(he, { gap: "sm", children: [
          /* @__PURE__ */ a.jsx(oe, { id: "rename-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ a.jsx("i", { className: "ph ph-pencil-simple", "aria-hidden": "true" }), children: u("projects.renameButton") }),
          /* @__PURE__ */ a.jsx(oe, { id: "duplicate-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ a.jsx("i", { className: "ph ph-copy", "aria-hidden": "true" }), children: u("projects.duplicateButton") }),
          /* @__PURE__ */ a.jsx(oe, { id: "reload", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ a.jsx("i", { className: "ph ph-arrows-clockwise", "aria-hidden": "true" }), children: u("projects.reloadButton") }),
          /* @__PURE__ */ a.jsx(oe, { id: "delete-project", type: "button", color: "red", variant: "light", disabled: !0, leftSection: /* @__PURE__ */ a.jsx("i", { className: "ph ph-trash", "aria-hidden": "true" }), children: u("projects.deleteButton") })
        ] }) })
      ] }),
      /* @__PURE__ */ a.jsxs(De.Item, { id: "settings-fonts", className: "settings-section", value: "settings-fonts", children: [
        /* @__PURE__ */ a.jsx(De.Control, { children: /* @__PURE__ */ a.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ a.jsx("i", { className: "ph ph-text-aa", "aria-hidden": "true" }),
          /* @__PURE__ */ a.jsxs(he, { gap: 0, children: [
            /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", children: u("settings.workspace") }),
            /* @__PURE__ */ a.jsx(X, { id: "settings-fonts-heading", fw: 600, children: u("toolbar.fontsButton") })
          ] })
        ] }) }),
        /* @__PURE__ */ a.jsx(De.Panel, { children: /* @__PURE__ */ a.jsxs(he, { gap: "sm", children: [
          /* @__PURE__ */ a.jsx(X, { className: "hint", size: "sm", c: "dimmed", children: u("fonts.settingsHint") }),
          /* @__PURE__ */ a.jsx(oe, { id: "settings-fonts-open", type: "button", variant: "default", leftSection: /* @__PURE__ */ a.jsx("i", { className: "ph ph-arrow-square-out", "aria-hidden": "true" }), children: u("fonts.openTools") })
        ] }) })
      ] }),
      /* @__PURE__ */ a.jsxs(De.Item, { id: "settings-application", className: "settings-section", value: "settings-application", children: [
        /* @__PURE__ */ a.jsx(De.Control, { children: /* @__PURE__ */ a.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ a.jsx("i", { className: "ph ph-gear-six", "aria-hidden": "true" }),
          /* @__PURE__ */ a.jsxs(he, { gap: 0, children: [
            /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", children: u("settings.application") }),
            /* @__PURE__ */ a.jsx(X, { id: "settings-application-heading", fw: 600, children: u("settings.updatesControl") })
          ] })
        ] }) }),
        /* @__PURE__ */ a.jsx(De.Panel, { children: /* @__PURE__ */ a.jsxs(he, { gap: "sm", children: [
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
      /* @__PURE__ */ a.jsxs(De.Item, { id: "settings-updates", className: "settings-section", value: "settings-updates", children: [
        /* @__PURE__ */ a.jsx(De.Control, { children: /* @__PURE__ */ a.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ a.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
          /* @__PURE__ */ a.jsx(X, { fw: 600, children: u("updates.title") })
        ] }) }),
        /* @__PURE__ */ a.jsx(De.Panel, { children: /* @__PURE__ */ a.jsxs(he, { gap: "sm", "aria-busy": i, children: [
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
                  vS();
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
                  yS();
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
            i && /* @__PURE__ */ a.jsx(ep, { size: "xs" }),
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
function jS() {
  const e = xS("settings-dialog-mount"), t = { current: null };
  return We("settings", e, /* @__PURE__ */ a.jsx(wS, { controller: t })), {
    open: (n, o) => t.current?.open(n, o),
    close: () => t.current?.close(),
    isOpen: () => t.current?.isOpen() ?? !1
  };
}
const as = "assemblash-restart-v1";
function SS(e) {
  const t = JSON.stringify(e);
  if (sessionStorage.setItem(as, t), sessionStorage.getItem(as) !== t) throw new Error("could not save the view");
}
function kS() {
  const e = `${as}.probe`;
  try {
    sessionStorage.setItem(e, "1");
    const t = sessionStorage.getItem(e) === "1";
    return sessionStorage.removeItem(e), t;
  } catch {
    return !1;
  }
}
function $m() {
  try {
    sessionStorage.removeItem(as);
  } catch {
  }
}
async function CS() {
  try {
    const e = sessionStorage.getItem(as);
    if (!e) return null;
    const t = JSON.parse(e);
    if (!t.identity || !Array.isArray(t.tabs) || !Array.isArray(t.runs)) return null;
    const [n, o] = await Promise.all([Af(), Ca()]);
    if (!Om(t.identity, n, o)) return null;
    for (const r of t.tabs)
      if (!Array.isArray(r.selection) || !r.selection.every((s) => typeof s == "string") || typeof r.layerQuery != "string" || !["history", "properties", "activity", "layers"].includes(r.activeDock) || r.pageCanvases !== void 0 && !(Array.isArray(r.pageCanvases) && r.pageCanvases.every(Array.isArray)) || r.pan && (!Number.isFinite(r.pan.x) || !Number.isFinite(r.pan.y)) || r.zoom !== null && !Number.isFinite(r.zoom) || r.template && (!Array.isArray(r.template.batch) || !Array.isArray(r.template.values) || !r.template.values.every((s) => Array.isArray(s) && s.every((i) => typeof i == "string")))) return null;
    return { view: t, rolledBack: n.studio?.restart?.rolledBack ?? !1 };
  } catch {
    return null;
  }
}
function NS(e, t) {
  const n = new Set(t), o = e.filter((i) => !n.has(i)), r = e.findIndex((i) => n.has(i)), s = r < 0 ? o.length : e.slice(0, r).filter((i) => !n.has(i)).length;
  return [...o.slice(0, s), ...t, ...o.slice(s)];
}
const vr = 64;
class ES {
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
    if (this.entries.length >= vr) throw new RangeError(`at most ${vr} tabs`);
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
function rd(e) {
  const t = { projects: [], active: null };
  if (!e || typeof e != "object" || Array.isArray(e)) return t;
  const n = e.projects;
  if (!Array.isArray(n)) return t;
  const o = [];
  for (const s of n)
    if (!(typeof s != "string" || s.length === 0 || o.includes(s)) && (o.push(s), o.length === vr))
      break;
  const r = e.active;
  return {
    projects: o,
    active: typeof r == "string" && o.includes(r) ? r : o[0] ?? null
  };
}
function PS(e, t) {
  const n = t.trim().toLocaleLowerCase();
  return e.filter((o) => !n || o.toLocaleLowerCase().includes(n));
}
function TS(e, t, n = vr) {
  if (e.length === 0) return { kind: "empty" };
  const o = e.filter((r) => !t.includes(r));
  return t.length + o.length > n ? { kind: "tooMany", count: e.length, max: n } : { kind: "open", pages: [...e], toOpen: o, order: NS(t, e) };
}
const mc = {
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
function RS({ host: e, controller: t, boundary: n }) {
  const [o, r] = m.useState({
    projects: [],
    query: "",
    currentProject: null,
    unreadable: []
  }), [s, i] = m.useState(""), c = m.useRef(""), [l, d] = m.useState(u("projects.searchPlaceholder")), [f, p] = m.useState(!1), [h, v] = m.useState(-1), [g, b] = m.useState(t.pageSets), x = Me(), w = m.useRef(null), N = m.useRef(!1), j = m.useRef(void 0), k = m.useRef(o);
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
  }, t.setPageSets = (E) => b(E), b(t.pageSets), t.focus = () => w.current?.focus(), t.setOpen = (E) => {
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
    e.openChanged?.(f), f && N.current && w.current?.focus(), N.current = !1;
  }, [f]), m.useEffect(() => {
    if (s) return;
    const E = o.currentProject ? o.projects.find((I) => I.id === o.currentProject) : void 0;
    d(E?.name ?? E?.id ?? (o.projects.length ? u("projects.searchPlaceholder") : u("projects.none")));
  }, [x]), m.useEffect(() => {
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
    k.current = I, r(I), d(E.name ?? E.id), c.current = "", i(""), w.current && (w.current.value = ""), w.current?.blur(), T(!1), e.openProject(E.id);
  }
  function L(E) {
    c.current = E, i(E), window.clearTimeout(j.current), j.current = window.setTimeout(() => e.search(E.trim()), 150);
  }
  function C(E) {
    c.current = "", i(""), w.current && (w.current.value = ""), w.current?.blur(), T(!1), e.openPageSet(E);
  }
  const M = PS(g, s), P = o.projects.length + M.length, O = (E) => E < o.projects.length ? `project-option-${E}` : `page-set-option-${E - o.projects.length}`;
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
        ref: w,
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
          const I = w.current?.value ?? c.current;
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
              styles: mc,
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
              styles: mc,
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
              styles: mc,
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
function IS(e, t) {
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
      RS,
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
function MS(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function $u(e) {
  return e.kind ?? "text";
}
const AS = 384;
function DS({ host: e, projectController: t }) {
  const [n, o] = m.useState([]), [r, s] = m.useState(() => /* @__PURE__ */ new Map()), [i, c] = m.useState([]), [l, d] = m.useState(""), [f, p] = m.useState([]), [h, v] = m.useState(!1), [g, b] = m.useState(!1);
  Me();
  const [x, w] = m.useState(null), N = m.useRef([]), j = m.useRef(h);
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
      const G = URL.createObjectURL(await Ea(Na(R, B.name), B));
      return N.current.push(G), { variant: B, url: G };
    }));
    p($);
  }
  async function P(R) {
    await e.guard(u("templates.downloadButton"), async () => {
      const E = e.project();
      if (!E) return;
      const I = URL.createObjectURL(await Ea(Na(E, R.name), R)), $ = document.createElement("a");
      $.href = I, $.download = `${R.name}.png`, $.click(), setTimeout(() => URL.revokeObjectURL(I), 1e3);
    });
  }
  async function O(R, E) {
    await e.guard(R, async () => {
      const I = e.project();
      if (!I) return;
      const $ = await Bv(I, E, 1, AS);
      await M(I, $), e.say(Ke("templates.renderedCount", $.variants.length, {
        what: R,
        version: xe($.templateVersion)
      }));
    });
  }
  async function D(R = null) {
    const E = e.project();
    if (s(/* @__PURE__ */ new Map()), c([]), d(""), A(), p([]), !E) {
      o([]), j.current = !1, v(!1);
      return;
    }
    const I = await _v(E), $ = I.isTemplate ? I.slots : [];
    o($), j.current = $.length > 0, v($.length > 0);
    const B = /* @__PURE__ */ new Map();
    for (const G of $)
      $u(G) === "color" && B.set(G.name, "#000000");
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
        const G = await Vv(B, await E.text());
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
    const I = x;
    if (w(null), !E || !I) return;
    const $ = e.project();
    $ && await e.guard(u("templates.importImage"), async () => {
      const B = await ni($, null, E);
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
          const E = $u(R), I = r.get(R.name) ?? (E === "color" ? "#000000" : "");
          return /* @__PURE__ */ a.jsxs(he, { gap: 4, "data-slot": R.name, children: [
            E === "image" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
              /* @__PURE__ */ a.jsx(ar, { label: `${R.name}${R.required ? " *" : ""}`, title: R.description ?? void 0, "data-slot": R.name, value: r.get(R.name) ?? "", onChange: ($) => C(R.name, $ ?? ""), data: [{ value: "", label: u(V.length ? "templates.leaveAsIs" : "templates.noImages") }, ...V.map(($) => ({ value: $.id, label: $.path }))] }),
              /* @__PURE__ */ a.jsx(oe, { type: "button", size: "xs", variant: "default", onClick: () => {
                w(R.name), k.current?.click();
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
            /* @__PURE__ */ a.jsx(X, { size: "xs", children: u("templates.bytesSize", { width: xe(R.width), height: xe(R.height), bytes: xe(R.bytes) }) }),
            /* @__PURE__ */ a.jsx(X, { component: "code", size: "xs", title: R.hash, children: R.hash.replace(/^sha256:/, "").slice(0, 12) }),
            /* @__PURE__ */ a.jsx(oe, { type: "button", variant: "default", size: "xs", onClick: () => {
              P(R);
            }, children: u("templates.downloadButton") })
          ] })
        ] }, `${R.name}-${R.hash}`)) })
      ] })
    ] })
  ] });
}
function LS(e) {
  const t = MS("templates-mantine-mount"), n = { current: null };
  return We("templates", t, /* @__PURE__ */ a.jsx(DS, { host: e, projectController: n })), {
    projectChanged: async (o) => {
      await n.current?.projectChanged(o);
    },
    draft: () => n.current?.draft() ?? { values: /* @__PURE__ */ new Map(), batch: [], variantName: "" },
    setOpen: (o) => n.current?.setOpen(o),
    isVisible: () => n.current?.isVisible() ?? !1
  };
}
function Fu(e, t) {
  return !!(e?.group && t?.group && e.group.set === t.group.set);
}
const gc = "application/x-assemblash-tab";
function zS({ images: e, id: t, revision: n }) {
  const o = m.useRef(null);
  return m.useEffect(() => {
    if (n !== null && o.current)
      return e.watch(o.current, t, `${Hv(t)}?view=tab`);
  }, [e, t, n]), /* @__PURE__ */ a.jsx("span", { className: "project-tab-thumb", "aria-hidden": "true", children: /* @__PURE__ */ a.jsx("img", { ref: o, alt: "", "data-tab-thumbnail": t, draggable: !1 }) });
}
function OS({ host: e, bind: t }) {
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
  }, p = (g, b, x) => {
    const w = g.key === "ArrowLeft" ? -1 : g.key === "ArrowRight" ? 1 : 0;
    if ((w !== 0 || ["Home", "End", "Delete"].includes(g.key)) && g.stopPropagation(), w !== 0 && g.altKey && g.shiftKey) {
      g.preventDefault(), i.current = x.id, e.move(x.id, b + w);
      return;
    }
    w !== 0 ? (g.preventDefault(), f(b + w)) : g.key === "Home" || g.key === "End" ? (g.preventDefault(), f(g.key === "Home" ? 0 : n.length - 1)) : g.key === "Delete" && (g.preventDefault(), e.close(x.id));
  }, h = (g, b) => {
    g.button === 1 && (g.preventDefault(), e.close(b));
  }, v = (g, b) => {
    const x = g.currentTarget.getBoundingClientRect();
    return g.clientX > x.left + x.width / 2 ? b + 1 : b;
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
        const x = g.group, w = !!x && !Fu(n[b - 1], g), N = !!x && !Fu(g, n[b + 1]), j = x ? u("tabs.page", { page: x.page, count: x.count, set: x.set }) : "", k = [g.name, j, g.changed ? u("tabs.changed") : ""].filter(Boolean).join(" — ");
        return /* @__PURE__ */ a.jsxs(
          "div",
          {
            className: "project-tab",
            "data-active": g.active || void 0,
            "data-changed": g.changed || void 0,
            "data-page-set": x?.set,
            "data-page-number": x?.page,
            "data-group-start": w || void 0,
            "data-group-end": N || void 0,
            "data-drop": r === b ? "before" : r === b + 1 && b === n.length - 1 ? "after" : void 0,
            draggable: !0,
            onDragStart: (T) => {
              T.dataTransfer.setData(gc, g.id), T.dataTransfer.effectAllowed = "move";
            },
            onDragOver: (T) => {
              T.dataTransfer.types.includes(gc) && (T.preventDefault(), T.dataTransfer.dropEffect = "move", s(v(T, b)));
            },
            onDrop: (T) => {
              const A = T.dataTransfer.getData(gc);
              if (s(null), !A) return;
              T.preventDefault();
              const L = n.findIndex((M) => M.id === A);
              let C = v(T, b);
              L >= 0 && L < C && (C -= 1), e.move(A, C);
            },
            onDragEnd: () => s(null),
            children: [
              w && x ? /* @__PURE__ */ a.jsxs("span", { className: "project-tab-group-label", "data-group-label": x.set, title: u("tabs.groupLabel", { set: x.set }), children: [
                /* @__PURE__ */ a.jsx("i", { className: "ph ph-files", "aria-hidden": "true" }),
                x.set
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
                    x && /* @__PURE__ */ a.jsx("span", { className: "project-tab-page", "data-tab-page": x.page, "aria-hidden": "true", children: x.page }),
                    /* @__PURE__ */ a.jsx(zS, { id: g.id, revision: g.revision, images: e.images }),
                    /* @__PURE__ */ a.jsx("span", { className: "project-tab-name", children: g.name }),
                    j ? /* @__PURE__ */ a.jsx("span", { className: "sr-only", children: `, ${j}` }) : null,
                    g.changed ? /* @__PURE__ */ a.jsx("span", { className: "project-tab-marker", "data-tab-marker": g.id, role: "img", "aria-label": u("tabs.changed") }) : null
                  ]
                }
              ),
              /* @__PURE__ */ a.jsx(
                ci,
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
function $S(e, t) {
  let n = [], o = null;
  const r = (s) => {
    o = s, s(n);
  };
  return We("project-tabs", t, /* @__PURE__ */ a.jsx(OS, { host: e, bind: r })), {
    setTabs(s) {
      n = s, o?.(s);
    }
  };
}
const Bc = (e) => e.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase();
function FS(e) {
  return e.map((t) => ({
    item: t,
    text: Bc(t.label),
    extra: Bc(`${t.group} ${t.keywords ?? ""}`)
  }));
}
function _u(e, t) {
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
function _S(e, t, n = 60) {
  const o = Bc(t.trim()).split(/\s+/).filter(Boolean);
  if (!o.length) return e.slice(0, n).map((s) => s.item);
  const r = [];
  for (const { item: s, text: i, extra: c } of e) {
    let l = 0;
    for (const d of o)
      if (l += Math.min(_u(i, d), 4 + _u(c, d)), !Number.isFinite(l)) break;
    Number.isFinite(l) && r.push({ item: s, rank: l });
  }
  return r.sort((s, i) => s.rank - i.rank).slice(0, n).map((s) => s.item);
}
function BS(e) {
  return e === "canvas" ? u("shortcuts.canvasOnly") : e === "tabs" ? u("shortcuts.inTabs") : e === "tree" ? u("shortcuts.inTree") : e === "text" ? u("shortcuts.inText") : "";
}
function VS() {
  return /* @__PURE__ */ a.jsxs(he, { gap: "sm", id: "shortcut-list", children: [
    Df.map(({ id: e, label: t, bindings: n }) => /* @__PURE__ */ a.jsxs(je, { gap: "xs", justify: "space-between", className: "shortcut-row", children: [
      /* @__PURE__ */ a.jsx(X, { size: "sm", children: u(t) }),
      /* @__PURE__ */ a.jsx(je, { gap: 4, children: n.map(({ keys: o, scope: r }) => /* @__PURE__ */ a.jsxs("span", { className: "shortcut-binding", children: [
        BS(r),
        " ",
        /* @__PURE__ */ a.jsx(ao, { size: "sm", children: $d(o) })
      ] }, o)) })
    ] }, e)),
    /* @__PURE__ */ a.jsx(X, { size: "sm", children: u("canvas.resizeHelp") }),
    /* @__PURE__ */ a.jsx(X, { size: "sm", children: u("properties.scrub") }),
    /* @__PURE__ */ a.jsxs(je, { justify: "space-between", children: [
      /* @__PURE__ */ a.jsx(X, { size: "sm", children: u("canvas.zoomLabel") }),
      /* @__PURE__ */ a.jsxs(ao, { size: "sm", children: [
        $d("Mod"),
        " + ",
        u("shortcuts.wheel")
      ] })
    ] })
  ] });
}
function HS({ commands: e, choose: t }) {
  const [n, o] = m.useState(""), [r, s] = m.useState(0), i = m.useRef(null), c = m.useMemo(() => FS(e), [e]), l = m.useMemo(() => _S(c, n), [c, n]);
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
function qS(e) {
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
        children: r === "shortcuts" ? /* @__PURE__ */ a.jsx(VS, {}) : r && /* @__PURE__ */ a.jsx(HS, { commands: r, choose: (c) => {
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
const is = (e) => /* @__PURE__ */ a.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" }), Bu = {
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
function Fm({ kind: e, operation: t }) {
  return e === "undone" ? u("activity.undone") : e === "redone" ? u("activity.redone") : e === "batchApplied" ? u("activity.batch") : t && Object.hasOwn(Bu, t) ? u(Bu[t]) : u("activity.changed");
}
function _m(e) {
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
function US() {
  Me();
  const e = Lf("agents");
  return e.length === 0 ? null : /* @__PURE__ */ a.jsxs("section", { className: "activity-presence", children: [
    /* @__PURE__ */ a.jsx("strong", { children: Ke("agents.connected", e.length) }),
    /* @__PURE__ */ a.jsx("ul", { children: e.map(({ name: t, tool: n }, o) => /* @__PURE__ */ a.jsxs("li", { children: [
      is(n ? "pulse" : "robot"),
      /* @__PURE__ */ a.jsx("bdi", { title: t, children: t || u("activity.agent") }),
      n && /* @__PURE__ */ a.jsx("bdi", { className: "activity-tool", title: n, children: n })
    ] }, o)) })
  ] });
}
function Bm(e) {
  const t = e === "pseudo" ? "en" : e;
  return {
    short: new Intl.DateTimeFormat(t, { timeStyle: "medium" }),
    full: new Intl.DateTimeFormat(t, { dateStyle: "medium", timeStyle: "medium" })
  };
}
const WS = m.memo(function({ entry: t, workspace: n, dates: o, onAction: r }) {
  Me();
  const s = m.useId(), i = t.source === "cli" ? "cli" : t.actor.kind, c = _m(i), l = i === "human" && t.actor.detail === "reference UI" ? null : t.actor.detail, d = t.recordedAt ? new Date(t.recordedAt) : null, f = t.layerName || t.layerId, p = t.actor.kind === "agent" && (t.kind === "applied" || t.kind === "batchApplied"), h = f && u("activity.focus", { layer: f });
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
        /* @__PURE__ */ a.jsx("strong", { className: "activity-operation", children: Fm(t) }),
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
            leftSection: is("crosshair"),
            onClick: () => {
              r?.(), Fd().focus(t);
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
              leftSection: is("arrow-counter-clockwise"),
              onClick: () => {
                r?.(), Fd().undo(t);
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
function Vm({ scope: e, onAction: t }) {
  Me();
  const n = Lf(e), o = Ir(), r = m.useMemo(() => Bm(o), [o]);
  return /* @__PURE__ */ a.jsxs("div", { className: "activity-view", children: [
    /* @__PURE__ */ a.jsx(US, {}),
    n.length === 0 ? /* @__PURE__ */ a.jsxs("p", { className: "activity-empty", children: [
      is("pulse"),
      u(e === "workspace" ? "activity.emptyWorkspace" : "activity.emptyProject")
    ] }) : /* @__PURE__ */ a.jsx("ol", { className: "activity-feed", "aria-label": u(e === "workspace" ? "activity.workspace" : "activity.tab"), children: n.map((s) => /* @__PURE__ */ a.jsx(
      WS,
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
function KS() {
  Me();
  const [e, t] = m.useState(!1), n = m.useCallback(() => t(!1), []);
  return /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    /* @__PURE__ */ a.jsx(
      oe,
      {
        id: "home-activity-toggle",
        type: "button",
        variant: "default",
        leftSection: is("pulse"),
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
        children: e && /* @__PURE__ */ a.jsx("div", { id: "home-activity", children: /* @__PURE__ */ a.jsx(Vm, { scope: "workspace", onAction: n }) })
      }
    )
  ] });
}
const io = (e) => /* @__PURE__ */ a.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" });
function cs(e) {
  return e.name ?? (e.type === "text" ? e.text : e.type) ?? e.type;
}
function GS(e) {
  return e.type === "shape" ? { rect: "ph-square", ellipse: "ph-circle", line: "ph-line-segment", path: "ph-bezier-curve" }[dl(e) ?? ""] ?? "ph-shapes" : { text: "ph-text-t", image: "ph-image", svg: "ph-pen-nib", group: "ph-stack" }[e.type] ?? "ph-square";
}
function YS({ layer: e, offset: t, source: n }) {
  const o = m.useRef(null), r = m.useRef(n);
  r.current = n;
  const s = n && qv(e) ? Uv(e, n, t) : null, [i, c] = m.useState(!1), [l, d] = m.useState(() => s ? _d(s) : null);
  return m.useEffect(() => {
    if (!o.current || typeof IntersectionObserver > "u") return;
    const f = new IntersectionObserver((p) => c(p.some((h) => h.isIntersecting)));
    return f.observe(o.current), () => f.disconnect();
  }, []), m.useEffect(() => {
    if (!s) {
      d(null);
      return;
    }
    const f = _d(s);
    if (f) {
      d(f);
      return;
    }
    if (!i) return;
    const p = n.project;
    return Wv(p, s, () => {
      const h = r.current;
      return h && h.project === p ? Kv(e, h, t) : null;
    }, d);
  }, [s, i]), /* @__PURE__ */ a.jsxs(se, { ref: o, className: "layer-icon", "data-thumbnail": l ? "" : void 0, children: [
    io(GS(e)),
    l ? /* @__PURE__ */ a.jsx("img", { className: "layer-thumb", src: l, alt: "", draggable: !1 }) : null
  ] });
}
function na({ name: e, label: t }) {
  return /* @__PURE__ */ a.jsx("span", { className: "layer-mark", role: "img", title: u(t), "aria-label": u(t), children: io(e) });
}
function XS({ layer: e, finish: t }) {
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
      defaultValue: cs(e),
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
function JS({ layer: e, depth: t, parent: n, offset: o, inheritedGuard: r, snapshot: s, commands: i, elementProps: c, renaming: l, startRename: d, finishRename: f, expanded: p, hasChildren: h, toggleExpanded: v }) {
  const [g, b] = m.useState(!1), [x, w] = m.useState(!1), N = m.useRef(null);
  m.useEffect(() => () => {
    N.current && clearTimeout(N.current.timer);
  }, []);
  const j = s.selectedIds.includes(e.id), k = !r && ts(e), T = r || !!Pa(e), A = !r && !e.protected && !e.readOnly, L = (M, P) => {
    j || i.select(e.id, !1), i.contextMenu?.(e.id, M, P);
  }, C = () => {
    N.current && clearTimeout(N.current.timer);
  };
  return /* @__PURE__ */ a.jsx(
    se,
    {
      ...c,
      className: `${c.className} layer${j ? " selected" : ""}${T ? " guarded" : ""}${e.visible === !1 ? " hidden-layer" : ""}${g ? " dragging" : ""}${x ? " drop-target" : ""}`,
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
        b(!1), w(!1);
      },
      onDragOver: (M) => {
        M.preventDefault(), w(!0);
      },
      onDragLeave: () => w(!1),
      onDrop: (M) => {
        M.preventDefault(), w(!1);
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
        /* @__PURE__ */ a.jsx(YS, { layer: e, offset: o, source: s.thumbnails ?? null }),
        /* @__PURE__ */ a.jsx(se, { style: { flex: 1, minWidth: 0 }, children: l ? /* @__PURE__ */ a.jsx(XS, { layer: e, finish: (M) => {
          f(), M !== null && M !== (e.name ?? "") && i.rename(e.id, M);
        } }) : /* @__PURE__ */ a.jsx(
          X,
          {
            component: "span",
            className: "name",
            size: "sm",
            truncate: !0,
            title: Pa(e) ?? u("layers.renameHint"),
            onDoubleClick: (M) => {
              M.stopPropagation(), k && d();
            },
            children: cs(e)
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
        ) : e.protected ? /* @__PURE__ */ a.jsx(na, { name: "ph-shield-check", label: "layers.protectedMark" }) : e.readOnly ? /* @__PURE__ */ a.jsx(na, { name: "ph-shield", label: "layers.readOnlyMark" }) : e.locked ? /* @__PURE__ */ a.jsx(na, { name: "ph-lock", label: "layers.lockedMark" }) : null }),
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
        ) : e.visible === !1 ? /* @__PURE__ */ a.jsx(na, { name: "ph-eye-slash", label: "layers.hiddenMark" }) : null })
      ] })
    }
  );
}
function ZS({ snapshot: e, commands: t }) {
  Me();
  const [n, o] = m.useState(null), [r, s] = m.useState({}), i = e.document ? ze(e.document) : [], c = m.useMemo(() => {
    const p = e.query.trim().toLowerCase(), h = (b) => cs(b).toLowerCase().includes(p) || b.type === "group" && (b.children ?? []).some(h), v = (b, x) => {
      const w = b.transform;
      return x && !w.rotation && !w.flipHorizontal && !w.flipVertical ? { x: x.x + w.x, y: x.y + w.y } : null;
    }, g = (b, x, w, N) => [...b].reverse().filter((j) => !p || h(j)).map((j) => ({
      value: j.id,
      label: cs(j),
      layer: j,
      parent: x,
      guarded: w,
      offset: N,
      ...j.type === "group" ? { children: g(j.children ?? [], j.id, w || !ts(j), v(j, N)) } : {}
    }));
    return g(e.document ? ze(e.document) : [], null, !1, { x: 0, y: 0 });
  }, [e.document, e.query]), l = m.useMemo(() => {
    const p = /* @__PURE__ */ new Map(), h = (v) => {
      for (const g of v)
        p.set(g.value, g), g.children && h(g.children);
    };
    return h(c), p;
  }, [c]), d = m.useMemo(() => Object.fromEntries([...l.keys()].map((p) => [p, r[p] ?? !0])), [l, r]), f = im({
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
    zi,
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
        if (v && (p.key === "F2" && (p.preventDefault(), p.stopPropagation(), !v.guarded && ts(v.layer) && o(v.value)), (p.key === "Enter" || p.key === " ") && (p.preventDefault(), p.stopPropagation(), t.select(v.value, p.shiftKey || p.ctrlKey || p.metaKey)), p.key === "F10" && p.shiftKey)) {
          p.preventDefault(), p.stopPropagation(), e.selectedIds.includes(v.value) || t.select(v.value, !1);
          const g = (h.classList.contains("layer") ? h : h.querySelector(".layer")).getBoundingClientRect();
          t.contextMenu?.(v.value, g.left + 24, g.top + 24);
        }
      },
      renderNode: ({ node: p, level: h, elementProps: v, expanded: g, hasChildren: b }) => {
        const { layer: x, parent: w, guarded: N, offset: j } = p;
        return /* @__PURE__ */ a.jsx(
          JS,
          {
            layer: x,
            depth: h - 1,
            parent: w,
            offset: j,
            inheritedGuard: N,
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
  ) : /* @__PURE__ */ a.jsx(se, { component: "ul", id: "layers", role: "tree", "aria-label": u("layers.tab"), m: 0, p: 0, style: { listStyle: "none" }, children: /* @__PURE__ */ a.jsx(se, { component: "li", className: `layers-empty${i.length ? " compact" : ""}`, p: "md", children: /* @__PURE__ */ a.jsxs(he, { gap: "xs", align: "center", children: [
    /* @__PURE__ */ a.jsx(se, { children: io(i.length ? "ph-magnifying-glass" : "ph-stack-simple") }),
    /* @__PURE__ */ a.jsx(X, { fw: 600, children: u(i.length ? "layers.noMatching" : "layers.none") }),
    /* @__PURE__ */ a.jsx(X, { size: "sm", c: "dimmed", children: u(i.length ? "layers.trySearch" : "layers.emptyHint") })
  ] }) }) });
}
function QS({ snapshot: e }) {
  Me();
  const t = [...e.history?.entries ?? []].reverse(), n = e.history?.position ?? 0, o = t.find((c) => c.position === n), r = Ir(), s = m.useMemo(() => Bm(r), [r]), i = new Map(e.document ? Ue(ze(e.document)).map(({ layer: c }) => [c.id, cs(c).slice(0, 100)]) : []);
  return /* @__PURE__ */ a.jsxs(se, { component: "ol", id: "history", m: 0, children: [
    t.length === 0 ? /* @__PURE__ */ a.jsx(se, { component: "li", className: "history-empty", children: /* @__PURE__ */ a.jsx(X, { size: "sm", c: "dimmed", children: u("history.empty") }) }) : null,
    t.map((c) => {
      const l = c.position > n, d = c === o, f = c.recordedAt ? new Date(c.recordedAt) : null, p = Fm({ kind: c.kind, operation: c.operation?.op }), h = c.outcome, v = [.../* @__PURE__ */ new Set([...h?.created ?? [], ...h?.changed ?? [], ...h?.removed ?? []])], g = v.length === 1 ? i.get(v[0]) : null, b = g ? `${p} · ${g}` : p, x = c.actor.detail === "reference UI" ? null : c.actor.detail, w = [_m(c.actor.kind), x].filter(Boolean).join(" · ");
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
              /* @__PURE__ */ a.jsxs(X, { component: "span", className: "history-actor", size: "xs", truncate: !0, title: w, children: [
                w,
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
function ek({ snapshot: e, commands: t }) {
  Me();
  const [n, o] = m.useState(e.dock ?? "properties");
  m.useEffect(() => {
    e.dock && o(e.dock);
  }, [e.dock]);
  const r = e.document ? Ue(ze(e.document)) : [], s = r.filter((d) => e.selectedIds.includes(d.layer.id)), i = s.length > 0 && s.every((d) => {
    if (!ts(d.layer)) return !1;
    let f = d.parent;
    for (; f; ) {
      const p = r.find((h) => h.layer.id === f);
      if (!p || !ts(p.layer)) return !1;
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
              disabled: Vu(e.document),
              placeholder: u(Vu(e.document) ? "layers.noSearch" : "layers.searchPlaceholder"),
              "aria-label": u("layers.searchPlaceholder"),
              onChange: (d) => t.setQuery(d.currentTarget.value)
            }
          ),
          /* @__PURE__ */ a.jsx(ZS, { snapshot: e, commands: t }),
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
        /* @__PURE__ */ a.jsx(ht.Panel, { value: "history", id: "history-view", className: "dock-view", children: /* @__PURE__ */ a.jsx(QS, { snapshot: e }) }),
        /* @__PURE__ */ a.jsx(ht.Panel, { value: "activity", id: "activity-view", "aria-labelledby": "activity-tab", className: "dock-view", children: n === "activity" && /* @__PURE__ */ a.jsx(Vm, { scope: "project" }) })
      ]
    }
  );
}
function Vu(e) {
  return !e || ze(e).length === 0;
}
function tk(e, t, n) {
  let o = (i) => {
  };
  function r() {
    const [i, c] = m.useState(t);
    return m.useEffect(() => (o = (l) => c({ ...l }), () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ a.jsx(ek, { snapshot: i, commands: n });
  }
  const s = We("structure", e, /* @__PURE__ */ a.jsx(r, {}));
  return { setSnapshot: (i) => o(i), destroy: s };
}
function Hm(e) {
  return typeof e != "string" || !/^#[\da-f]{6}([\da-f]{2})?$/i.test(e) ? null : e.toLowerCase().replace(/^(#[\da-f]{6})ff$/, "$1");
}
function nk(e) {
  const t = /* @__PURE__ */ new Set(), n = (r) => {
    const s = Hm(r);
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
function ok(e, t) {
  const n = Hm(t);
  return n ? [n, ...e.filter((o) => o !== n)].slice(0, 8) : e;
}
let Vc = [], Fa = null, qm = null;
function Um(e) {
  Fa !== e && (Fa = e, qm = null);
}
function rk({ choose: e }) {
  const t = qm ??= Fa ? nk(Fa) : [];
  return /* @__PURE__ */ a.jsx(wn.Autosize, { mah: 144, children: [["recent", Vc], ["document", t]].map(([n, o]) => o.length > 0 && /* @__PURE__ */ a.jsxs(he, { gap: 4, mb: 4, "data-swatches": n, children: [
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
function Hu(e) {
  return typeof e == "string" ? e : JSON.stringify(e, null, 2);
}
function _a(e) {
  return Array.isArray(e) ? `[${e.map(_a).join(",")}]` : e && typeof e == "object" ? `{${Object.keys(e).sort().map(
    (t) => `${JSON.stringify(t)}:${_a(e[t])}`
  ).join(",")}}` : JSON.stringify(e);
}
function qu(e, t) {
  if (typeof e == "string" && typeof t == "string") {
    const n = (o) => {
      const r = /^#([\da-f]{6})([\da-f]{2})?$/i.exec(o);
      return r ? `${r[1].toLowerCase()}${(r[2] ?? "ff").toLowerCase()}` : o;
    };
    return n(e) === n(t);
  }
  return _a(e) === _a(t);
}
function Wm({ id: e, label: t, value: n, className: o, compact: r = !1, disabled: s = !1, onCommit: i, clear: c }) {
  Me();
  const l = typeof n == "string" ? n : "#000000", [d, f] = m.useState(typeof n == "string" ? "solid" : "json"), [p, h] = m.useState(l), [v, g] = m.useState(Hu(n)), [b, x] = m.useState(!1), [w, N] = m.useState(""), [j, k] = m.useState(!1), [T, A] = m.useState(!1), L = m.useRef(n);
  function C(D) {
    let F = D.trim();
    if (!/^#[\da-f]{6}(?:[\da-f]{2})?$/i.test(F)) {
      x(!0);
      return;
    }
    x(!1), typeof L.current == "string" && /^#[\da-f]{6}$/i.test(L.current) && /^#([\da-f]{6})ff$/i.test(F) && (F = F.slice(0, 7)), N(""), !qu(L.current, F) && (Vc = ok(Vc, F), L.current = F, i(F));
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
    x(!1), !qu(L.current, F) && (L.current = F, i(F));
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
          Ns,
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
      T && !s && /* @__PURE__ */ a.jsx(rk, { choose: (D) => {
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
            g(D.currentTarget.value), x(D.currentTarget.value !== Hu(L.current));
          },
          minRows: 4,
          autosize: !0,
          disabled: s,
          error: w || void 0,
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
    w ? /* @__PURE__ */ a.jsx(X, { size: "xs", c: "red", role: "alert", children: w }) : null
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
let sk = 0;
function ak(e, t) {
  return We(`paint-${++sk}`, e, /* @__PURE__ */ a.jsx(Wm, { ...t }));
}
let Km = 0;
function Oi(e) {
  return JSON.stringify([e.project, e.document, e.layer]);
}
function Gm(e) {
  const t = e.runs.every(qc) && e.runs.map((n) => n.text).join("") === e.text;
  return { capture: structuredClone(e), rows: e.runs.map((n) => ({ key: ++Km, raw: structuredClone(n), legacy: !t || !qc(n) })), error: "", pending: !1 };
}
function Hc(e = "") {
  return { key: ++Km, raw: { text: e } };
}
function va(e) {
  return !e.legacy && !!e.raw && typeof e.raw == "object" && !Array.isArray(e.raw) && typeof e.raw.text == "string";
}
function qc(e) {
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
  return !(n != null && !ik(n));
}
function ik(e) {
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
function ck(e, t, n) {
  const o = structuredClone(e);
  return n === void 0 ? delete o[t] : o[t] = structuredClone(n), o;
}
function tr(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function vc(e, t) {
  return Object.fromEntries(Object.entries(structuredClone(e)).filter(([n]) => !t.includes(n)));
}
function Uu(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  for (const o of e) {
    if (!tr(o) || typeof o.offset != "number" || !Number.isFinite(o.offset)) continue;
    const r = o.offset;
    t.has(r) && n.add(r), t.set(r, o);
  }
  for (const o of n) t.delete(o);
  return t;
}
function lk(e, t) {
  if (!tr(e) || !tr(t) || e.kind !== t.kind || !["linear", "radial"].includes(String(t.kind))) return structuredClone(t);
  const n = t.kind === "radial", o = {
    ...vc(e, n ? ["kind", "center", "radius", "stops"] : ["kind", "angle", "stops"]),
    ...structuredClone(t)
  };
  if (Array.isArray(e.stops) && Array.isArray(t.stops)) {
    const r = Uu(e.stops), s = Uu(t.stops);
    o.stops = t.stops.map((i) => {
      if (!tr(i) || typeof i.offset != "number" || !s.has(i.offset)) return structuredClone(i);
      const c = r.get(i.offset);
      return { ...c ? vc(c, ["offset", "color", "alpha"]) : {}, ...structuredClone(i) };
    });
  }
  if (n && tr(e.center)) {
    const r = vc(e.center, ["x", "y"]);
    tr(t.center) ? o.center = { ...r, ...structuredClone(t.center) } : !Object.hasOwn(t, "center") && Object.keys(r).length && (o.center = { ...r, x: 0.5, y: 0.5 });
  }
  return o;
}
function Uc(e) {
  return JSON.stringify(e.rows.map((t) => t.raw)) !== JSON.stringify(e.capture.runs);
}
function dk(e) {
  if (!Uc(e)) return null;
  const t = e.rows.map((o) => structuredClone(o.raw)), n = { op: "update", id: e.capture.layer, runs: t };
  if (t.length && e.rows.every(va) && t.every(qc)) {
    const o = t.map((r) => r.text).join("");
    o !== e.capture.text && Object.assign(n, { text: o });
  }
  return n;
}
function uk(e) {
  Me();
  const [, t] = m.useState(0), n = m.useRef(null), o = Oi(e.capture), r = e.drafts.get(o), s = e.disabled || !!r?.pending || !!r?.reconcile, i = () => t((g) => g + 1), c = (g) => requestAnimationFrame(() => {
    (n.current ?? [...document.querySelectorAll("[data-runs-editor]")].find((x) => x.dataset.runsIdentity === o))?.querySelector(g)?.focus();
  }), l = (g) => {
    e.drafts.set(o, g), i();
  }, d = () => {
    l(Gm(e.capture)), c("#runs-add");
  }, f = (g, b, x) => {
    if (!r || s) return;
    const w = r.rows[g];
    va(w) && (w.raw = ck(w.raw, b, x), r.error = "", l(r));
  };
  async function p() {
    if (!r || s || !Uc(r)) return;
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
  function v(g, b, x, w, N) {
    const j = g[x], k = j != null, T = `run-${r.rows[b].key}-${x}`, A = `${u("runs.row", { number: b + 1 })}: ${u(w)}`;
    return /* @__PURE__ */ a.jsxs(he, { gap: 4, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ a.jsx(
        ar,
        {
          "aria-label": `${A}: ${u("runs.mode")}`,
          label: u(w),
          size: "xs",
          value: k ? "value" : "inherit",
          data: [{ value: "inherit", label: u("runs.inherit") }, { value: "value", label: u("runs.override") }],
          disabled: s,
          onChange: (L) => f(b, x, L === "inherit" ? void 0 : N)
        }
      ),
      x === "fontFamily" ? /* @__PURE__ */ a.jsx(eS, { host: e.fonts, label: A, value: String(k ? j : N), disabled: s || !k, onCommit: (L) => f(b, x, L) }) : x === "fontStyle" ? /* @__PURE__ */ a.jsx(
        ar,
        {
          id: T,
          "aria-label": A,
          size: "xs",
          value: String(k ? j : N),
          disabled: s || !k,
          data: [{ value: "normal", label: u("runs.normal") }, { value: "italic", label: u("runs.italic") }],
          onChange: (L) => f(b, x, L)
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
            f(b, x, C === "" ? "" : Number(C));
          }
        }
      )
    ] }, x);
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
            [[-1, "runs.up"], [1, "runs.down"]].map(([x, w]) => /* @__PURE__ */ a.jsx(
              oe,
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
        va(g) ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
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
              onChange: (x) => f(b, "text", x.currentTarget.value)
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
              onChange: (x) => f(b, "color", x === "inherit" ? void 0 : x === "none" ? null : e.layer.color ?? "#000000")
            }
          ),
          Object.hasOwn(g.raw, "color") && g.raw.color !== null && /* @__PURE__ */ a.jsx(
            Wm,
            {
              id: `run-${g.key}-paint`,
              label: `${u("properties.colour")}: ${b + 1}`,
              value: g.raw.color,
              disabled: s,
              onCommit: (x) => f(b, "color", lk(r.rows[b].raw.color, x))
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
          const g = Hc(r.rows.length === 0 && r.capture.runs.length === 0 ? r.capture.text : "");
          r.rows.push(g), l(r), c(`[data-run-row="${g.key}"] textarea`);
        }, children: u("runs.add") }),
        /* @__PURE__ */ a.jsx(oe, { id: "runs-clear", size: "xs", variant: "light", disabled: s || !r.rows.length, onClick: () => {
          r.rows = [], l(r), c("#runs-add");
        }, children: u("runs.clear") }),
        r.rows.some((g) => !va(g)) && /* @__PURE__ */ a.jsx(oe, { id: "runs-replace", size: "xs", variant: "light", disabled: s, onClick: () => {
          const g = Hc(r.capture.text);
          r.rows = [g], l(r), c(`[data-run-row="${g.key}"] textarea`);
        }, children: u("runs.replace") })
      ] }),
      r.error && /* @__PURE__ */ a.jsx(X, { id: "runs-error", role: "alert", tabIndex: -1, size: "xs", c: "red", children: r.error }),
      (r.error || r.capture.version !== e.capture.version) && /* @__PURE__ */ a.jsx(oe, { id: "runs-reload", size: "xs", variant: "light", disabled: r.pending, onClick: () => {
        h();
      }, children: u("runs.reload") }),
      /* @__PURE__ */ a.jsxs(je, { gap: "xs", children: [
        /* @__PURE__ */ a.jsx(oe, { id: "runs-apply", size: "xs", disabled: s || !Uc(r), loading: r.pending, onClick: () => {
          p();
        }, children: u("runs.apply") }),
        /* @__PURE__ */ a.jsx(oe, { id: "runs-cancel", size: "xs", variant: "default", disabled: r.pending, onClick: () => {
          e.drafts.delete(o), i(), c("#runs-edit");
        }, children: u("runs.cancel") })
      ] })
    ] }) : /* @__PURE__ */ a.jsx(oe, { id: "runs-edit", size: "xs", variant: "light", disabled: e.disabled, onClick: d, children: u("runs.edit") })
  ] }) });
}
let fk = 0;
function pk(e, t) {
  return We(`text-runs-${++fk}`, e, /* @__PURE__ */ a.jsx(uk, { ...t }));
}
function hk({ assets: e, value: t, disabled: n = !1, onChange: o, onUpload: r }) {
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
        ji,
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
let mk = 0;
function gk(e, t) {
  return We(
    `canvas-image-${++mk}`,
    e,
    /* @__PURE__ */ a.jsx(hk, { ...t })
  );
}
const vk = [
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
function bk({ value: e, disabled: t, onChange: n }) {
  return Me(), /* @__PURE__ */ a.jsx(
    po.Group,
    {
      id: "canvas-anchor-group",
      name: "canvas-anchor",
      value: e,
      onChange: (o) => n(o),
      children: /* @__PURE__ */ a.jsx(Dn, { cols: 3, className: "canvas-size-anchor-grid", children: vk.map((o) => /* @__PURE__ */ a.jsx(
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
function yk(e, t, n, o) {
  let r = (c, l) => {
  };
  function s() {
    const [c, l] = m.useState(t), [d, f] = m.useState(n);
    return m.useEffect(() => (r = (p, h) => {
      l(p), f(h);
    }, () => {
      r = () => {
      };
    }), []), /* @__PURE__ */ a.jsx(bk, { value: c, disabled: d, onChange: o });
  }
  const i = We("canvas-anchor-picker", e, /* @__PURE__ */ a.jsx(s, {}));
  return { setState: (c, l) => r(c, l), destroy: i };
}
function xk(e, t, n, o) {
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
    n.value = Math.abs(v) < 3 ? s : String(xk(i, v, o, h));
  };
  return t.dataset.scrubbing = "", t.setPointerCapture(e.pointerId), t.addEventListener("pointermove", p, l), t.addEventListener("pointerup", (h) => {
    h.pointerId === e.pointerId && (p(h), d(!0));
  }, l), t.addEventListener("lostpointercapture", f, l), t.addEventListener("pointercancel", f, l), window.addEventListener("blur", f, l), window.addEventListener("keydown", (h) => {
    h.key === "Escape" && (h.preventDefault(), h.stopImmediatePropagation(), f());
  }, { ...l, capture: !0 }), f;
}
const ir = (e) => typeof e == "function" ? e() : e;
function jk(e) {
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
function Sk(e) {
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
let sd = 0;
function kk(e) {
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
function Xr(e, t) {
  return We(`inspector-checkbox-${++sd}`, e, /* @__PURE__ */ a.jsx(kk, { ...t }));
}
function jt(e, t) {
  return We(`inspector-field-${++sd}`, e, /* @__PURE__ */ a.jsx(jk, { ...t }));
}
function mt(e, t) {
  return We(`inspector-button-${++sd}`, e, /* @__PURE__ */ a.jsx(Sk, { ...t }));
}
const Wu = {
  brightness: "brightness(1.45)",
  contrast: "contrast(2)",
  saturation: "saturate(0.1)",
  blur: "blur(2px)",
  dropShadow: "drop-shadow(3px 4px 2px #172033aa)",
  hueRotate: "hue-rotate(135deg)",
  invert: "invert(1)",
  grain: "none"
};
function Ku({ blend: e = "normal", effect: t }) {
  return /* @__PURE__ */ a.jsxs("div", { "aria-hidden": "true", style: {
    width: "100%",
    height: 38,
    position: "relative",
    isolation: "isolate",
    borderRadius: 4,
    background: "linear-gradient(115deg,#273760 0%,#488bc5 52%,#c9e6d7 100%)",
    filter: t && t !== "dropShadow" ? Wu[t] : void 0
  }, children: [
    /* @__PURE__ */ a.jsx("div", { style: {
      position: "absolute",
      inset: "10% 18%",
      borderRadius: "100% 20% 85% 20%",
      background: "linear-gradient(135deg,#ffd25c,#dc3952)",
      mixBlendMode: e,
      filter: t === "dropShadow" ? Wu.dropShadow : void 0
    } }),
    t === "grain" && /* @__PURE__ */ a.jsx("div", { style: {
      position: "absolute",
      inset: 0,
      background: "radial-gradient(#fff9 15%, transparent 36%) 0 0/3px 3px, radial-gradient(#0008 12%, transparent 35%) 0 0/5px 5px"
    } })
  ] });
}
function Ck(e) {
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
        /* @__PURE__ */ a.jsx(Ot.Dropdown, { "aria-label": o, children: /* @__PURE__ */ a.jsxs(wn.Autosize, { mah: "min(25rem, 65dvh)", children: [
          e.kind === "effects" && /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", mb: "xs", children: u("effects.sampleHint") }),
          /* @__PURE__ */ a.jsx(Dn, { cols: 3, spacing: 4, children: (e.kind === "blend" ? zf : Yr).map((r) => {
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
                  e.kind === "blend" ? /* @__PURE__ */ a.jsx(Ku, { blend: r }) : /* @__PURE__ */ a.jsx(Ku, { effect: r }),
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
let Nk = 0;
function Ym(e, t) {
  const n = document.createElement("div");
  return e.append(n), We(`appearance-${++Nk}`, n, /* @__PURE__ */ a.jsx(Ck, { ...t }));
}
function Ek({ state: e, onClose: t }) {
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
function Pk(e) {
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
    }), []), /* @__PURE__ */ a.jsx(Ek, { state: i, onClose: () => o({ ...n, open: !1 }) });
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
const eo = 200, Xm = "assemblash-home-v1";
function Tk() {
  try {
    const e = JSON.parse(localStorage.getItem(Xm) ?? "null");
    return { sort: e?.sort === "name" ? "name" : "modified", templatesOnly: e?.templatesOnly === !0 };
  } catch {
    return { sort: "modified", templatesOnly: !1 };
  }
}
function ad(e) {
  return JSON.stringify([e.projects, e.unreadable]);
}
class Rk {
  state = {
    visible: !1,
    ...Tk(),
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
    const n = t?.projects.some((o) => Cc(o) === null);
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
        localStorage.setItem(Xm, JSON.stringify({ sort: n, templatesOnly: o }));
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
      const d = l ? t : await oi(r.trim(), c + 1, {
        sort: s,
        templatesOnly: i,
        signal: o.signal
      });
      if (o.signal.aborted) return;
      const f = ad(d), p = d.projects.length > c;
      if (f === this.key && p === this.state.more && this.state.list?.projects.length === Math.min(c, d.projects.length)) {
        (this.state.loading || this.state.error) && this.update({ loading: !1, error: null });
        return;
      }
      this.key = f;
      const h = d.projects.length > 0 ? d.projects.some((v) => Cc(v) === null) : this.state.legacy;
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
class Jm {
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
        const o = Ta(t.source, n.signal).then((r) => {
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
function Ik(e) {
  return e ? e.consent === null ? u("home.ask") : e.consent === "off" ? u("home.off") : e.latest ? e.newer ? u("home.newer", { version: e.latest }) : u("home.current") : u("home.unchecked") : u("home.unavailable");
}
function Mk({ host: e, first: t }) {
  Me();
  const { agents: n, update: o, fontCount: r, defaultPack: s } = Gv(), i = (c) => c === null ? u("home.unavailable") : xe(c);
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
        /* @__PURE__ */ a.jsx("dd", { id: "home-updates", children: Ik(o) })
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
function Ak({ host: e }) {
  return /* @__PURE__ */ a.jsxs("section", { className: "home-start", "aria-labelledby": "home-start-title", children: [
    /* @__PURE__ */ a.jsx("h2", { id: "home-start-title", children: u("home.quickStart") }),
    /* @__PURE__ */ a.jsx("div", { className: "home-presets", children: lS.map(({ id: t, preset: n, label: o }) => /* @__PURE__ */ a.jsxs(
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
const Dk = m.memo(function({ project: t, host: n, thumbnails: o, date: r, disambiguate: s }) {
  Me();
  const { id: i, width: c, height: l, layers: d, modifiedMs: f, version: p, documentId: h } = t, v = t.name || i, g = f == null ? null : new Date(f), b = s && v !== i ? `${v} (${i})` : v, x = m.useRef(null), [w, N] = m.useState(!1), [j, k] = m.useState(!1);
  m.useEffect(() => {
    w && k(!0);
  }, [w]);
  const [T, A] = m.useState(!1), L = u("home.actions", { name: b }), C = Cc(t);
  m.useLayoutEffect(() => {
    if (x.current && C) return o.watch(x.current, i, C);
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
      autoFocus: w,
      "aria-expanded": w ? void 0 : !1,
      onClick: w ? void 0 : () => N(!0),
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
            /* @__PURE__ */ a.jsx("img", { ref: x, alt: "", decoding: "async" })
          ] }),
          /* @__PURE__ */ a.jsxs("span", { className: "home-caption", children: [
            /* @__PURE__ */ a.jsx("strong", { children: b }),
            /* @__PURE__ */ a.jsxs("span", { className: "home-meta", children: [
              c !== void 0 && l !== void 0 && /* @__PURE__ */ a.jsxs("span", { children: [
                xe(c),
                " × ",
                xe(l),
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
        /* @__PURE__ */ a.jsx("div", { className: "home-actions", children: w ? /* @__PURE__ */ a.jsxs(Cn, { position: "bottom-end", shadow: "md", opened: j, onChange: k, withinPortal: !0, returnFocus: !0, children: [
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
function Lk({ model: e, host: t, thumbnails: n, root: o }) {
  Me();
  const r = m.useSyncExternalStore(e.subscribe, e.snapshot), { visible: s, query: i, sort: c, templatesOnly: l, list: d, more: f, loading: p, error: h, legacy: v } = r, g = m.useRef(!0), b = Ir(), x = m.useMemo(() => new Intl.DateTimeFormat(
    b === "pseudo" ? "en" : b,
    { dateStyle: "medium", timeStyle: "short" }
  ), [b]), w = m.useMemo(() => {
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
        /* @__PURE__ */ a.jsx(KS, {}),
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
    /* @__PURE__ */ a.jsx(Ak, { host: t }),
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
            Dk,
            {
              project: T,
              disambiguate: w.has(T.name || T.id),
              host: t,
              thumbnails: n,
              date: x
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
      /* @__PURE__ */ a.jsx(Mk, { host: t, first: j })
    ] })
  ] });
}
function zk(e) {
  We("studio-home", e.root, /* @__PURE__ */ a.jsx(Lk, { ...e }));
}
function Gu(e, t, n) {
  let o = -1, r = -1;
  for (const s of e) {
    if (s.y >= n) break;
    s.y + s.height <= t || (o < 0 && (o = s.index), r = s.index);
  }
  return o < 0 ? null : { first: o, last: r };
}
function Ok(e, t) {
  if (!e.length) return null;
  const n = t.y, o = t.y + t.height, r = Gu(e, n, o), s = (p) => {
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
  const c = e.length - 1, l = e.findIndex((p) => p.y >= o), d = r ? { first: Math.max(0, r.first - 1), last: Math.min(c, r.last + 1) } : l < 0 ? { first: c, last: c } : { first: Math.max(0, l - 1), last: l }, f = Gu(e, n - t.height, o + t.height) ?? d;
  return {
    visible: i,
    near: d,
    mounted: { first: Math.min(d.first, f.first), last: Math.max(d.last, f.last) }
  };
}
function Zm(e, t, n) {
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
function $k(e) {
  const { view: t, window: n, density: o } = e, r = e.zoom * o, s = t.y + t.height / 2, i = ({ slot: f }) => Math.max(0, f.y - s, s - f.y - f.height), c = (f, p) => p !== null && f.index >= p.first && f.index <= p.last, l = [...e.pages].sort((f, p) => i(f) - i(p) || f.slot.index - p.slot.index), d = [[], [], [], []];
  for (const f of l) {
    const { slot: p, shown: h } = f, v = c(p, n.visible);
    if (!v && !c(p, n.near)) continue;
    const g = jm(f, r), b = { pageId: f.pageId, scale: g, region: null, idle: !v && !e.moving }, x = h.current && h.scale !== null;
    if (e.moving) {
      h.scale === null && d[v ? 0 : 3].push(b);
      continue;
    }
    if (!v) {
      (!x || h.scale !== g) && d[3].push(b);
      continue;
    }
    if (x || d[0].push(b), e.regions && Sm(g, r)) {
      const w = Zm(f, p, t), N = w && Cm(f, w, r, Math.round(e.margin * o));
      w && N && !h.sharp(N, w) && d[1].push({ pageId: f.pageId, scale: N.scale, region: N, idle: !1 });
    }
    x && h.scale !== g && d[h.scale < g ? 1 : 2].push(b);
  }
  return d.flat();
}
const Fk = 2;
class _k {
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
      if (t.idle ? this.running.size > 0 || !this.quiet() : this.running.size >= Fk) break;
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
const ls = [500, 1e3, 2e3, 4e3, 8e3], Bk = 100;
class Vk {
  failures = /* @__PURE__ */ new Map();
  /** Records a failed request. Returns the time of the next try, or null for none. */
  failed(t, n, o, r) {
    const s = (this.failures.get(t)?.count ?? 0) + 1;
    this.failures.delete(t), this.failures.set(t, { page: n, count: s, at: o + (ls[s - 1] ?? 0), final: r });
    for (const i of this.failures.keys()) {
      if (this.failures.size <= Bk) break;
      this.failures.delete(i);
    }
    return this.next(t);
  }
  /** When a request can be sent: 0 for one that has not failed, null for never. */
  next(t) {
    const n = this.failures.get(t);
    return n ? n.final || n.count > ls.length ? null : n.at : 0;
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
const Hk = 64 * 1024 * 1024;
class qk {
  entries = /* @__PURE__ */ new Map();
  pages = /* @__PURE__ */ new Map();
  limit;
  createUrl;
  revokeUrl;
  total = 0;
  names = 0;
  constructor(t = {}) {
    this.limit = t.limit ?? Hk, this.createUrl = t.createUrl ?? ((n) => URL.createObjectURL(n)), this.revokeUrl = t.revokeUrl ?? ((n) => URL.revokeObjectURL(n));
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
const Uk = 132, Wk = 96;
function oa(e, t, n, o) {
  const r = document.createElement("button");
  r.type = "button", r.className = `page-stack-button ${e}`;
  const s = document.createElement("i");
  return s.className = `ph ${t}`, s.setAttribute("aria-hidden", "true"), r.append(s), o && r.append(o), r.addEventListener("click", (i) => {
    i.stopPropagation(), n();
  }), r;
}
function Br(e, t) {
  e.title !== t && (e.title = t, e.setAttribute("aria-label", t));
}
function ra(e, t, n, o, r) {
  e.style.left = `${t}px`, e.style.top = `${n}px`, o !== void 0 && (e.style.width = `${o}px`), r !== void 0 && (e.style.height = `${r}px`);
}
class sn {
  constructor(t, n) {
    this.root = t, this.host = n, this.queue = new _k({
      quiet: () => !n.loading() && this.viewNow?.moving === !1,
      onIdle: () => this.drawState()
    }), this.add = oa("page-add-below", "ph-plus", () => n.addAt(this.layoutNow?.stack.slots.length ?? 0), " ");
  }
  root;
  host;
  store = new qk();
  queue;
  mounted = /* @__PURE__ */ new Map();
  add;
  layoutNow = null;
  viewNow = null;
  retries = new Vk();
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
    Br(this.add, this.host.text("addTitle", 0));
    const r = this.host.text("add", 0);
    this.add.lastChild.textContent !== r && (this.add.lastChild.textContent = r);
    const s = t.stack.slots[t.stack.slots.length - 1], i = Math.max(140, s?.width ?? t.width);
    ra(this.add, (t.width - i) / 2, t.stack.addY, i);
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
    const r = Ok(o, t.rect);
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
    return t.name === null || t.slot.width >= Uk;
  }
  mount(t, n) {
    const { pageId: o } = t, r = () => this.mounted.get(o)?.slot.index ?? t.index, s = n.stack.slots.length, i = o === n.active;
    let c = null;
    s > 1 && (c = document.createElement("div"), c.className = i ? "page-name active" : "page-name");
    const l = document.createElement("div");
    l.className = "page-actions";
    const d = oa("page-duplicate", "ph-copy", () => this.host.duplicate(o)), f = oa("page-add-after", "ph-plus", () => this.host.addAt(r() + 1));
    l.append(d, f);
    const p = t.index < s - 1 ? oa("page-insert", "ph-plus", () => this.host.addAt(r() + 1)) : null;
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
      t.name.textContent !== s && (t.name.textContent = s), ra(t.name, n.x, n.y - 34);
    }
    this.hasActions(t) || t.actions.remove(), Br(t.duplicate, this.host.text("duplicate", r)), Br(t.addAfter, this.host.text("addAfter", r)), t.actions.style.top = `${n.y - 34}px`, t.actions.style.right = `${o.width - n.x - n.width}px`, t.insert && (Br(t.insert, this.host.text("insert", r)), ra(t.insert, o.width / 2 - 12, n.y + n.height + 8)), t.ghost && (Br(t.ghost, this.host.text("show", r)), ra(t.ghost, n.x, n.y, n.width, n.height));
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
          sharp: (b, x) => g(f.region) && Math.abs(f.region.scale - b.scale) <= b.scale * 1e-9 && Nm(f.region.region, x, p, 0.5 / b.scale)
        }
      }), f.region && !n.moving && !Zm(p, f.slot, n.rect) && this.dropRegion(f);
    }
    const c = $k({
      pages: s,
      window: o,
      view: n.rect,
      zoom: n.zoom,
      density: n.density,
      moving: n.moving,
      regions: this.host.regions(),
      margin: Wk
    }), l = [], d = Date.now();
    for (const f of c) {
      const p = i.get(f.pageId), h = sn.key(r, f.pageId), v = this.store.content(h);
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
          run: async (N) => {
            let j;
            try {
              j = await this.host.fetch(r, p, b, g, N);
            } catch (T) {
              if (N.aborted) return;
              const A = this.retries.failed(x, h, Date.now(), this.host.refused(T));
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
const Kk = {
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
}, Gk = {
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
function Yk({ title: e, initiallyOpen: t, bodyElement: n }) {
  Me();
  const o = `section-${e}`, [r, s] = m.useState(() => {
    const l = qr(o);
    return l === "open" || l !== "closed" && t ? e : null;
  }), i = Kk[e], c = i ? u(i) : e;
  return /* @__PURE__ */ a.jsx(
    De,
    {
      value: r,
      onChange: (l) => {
        s(l), Tr(o, l ? "open" : "closed");
      },
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "dock-accordion",
      classNames: { item: "dock-section", control: "dock-section-control", panel: "dock-section-panel", content: "dock-section-content" },
      children: /* @__PURE__ */ a.jsxs(De.Item, { value: e, children: [
        /* @__PURE__ */ a.jsx(De.Control, { children: /* @__PURE__ */ a.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
          /* @__PURE__ */ a.jsx("span", { className: "dock-section-icon", children: /* @__PURE__ */ a.jsx("i", { className: `ph ${Gk[e] ?? "ph-sliders-horizontal"}`, "aria-hidden": "true" }) }),
          /* @__PURE__ */ a.jsx(X, { component: "span", className: "dock-section-heading", children: c })
        ] }) }),
        /* @__PURE__ */ a.jsx(De.Panel, { children: /* @__PURE__ */ a.jsx("div", { ref: (l) => {
          l && n.parentElement !== l && l.append(n);
        } }) })
      ] })
    }
  );
}
let Xk = 0;
function Jk(e, t, n) {
  const o = document.createElement("div");
  o.className = "dock-section-host", e.append(o);
  const r = document.createElement("div");
  r.className = "dock-section-body";
  const s = `inspector-section-${++Xk}`, i = We(
    s,
    o,
    /* @__PURE__ */ a.jsx(Yk, { title: t, initiallyOpen: n, bodyElement: r })
  );
  return {
    body: r,
    destroy() {
      i(), o.remove();
    }
  };
}
const Zk = Ja().catch((e) => ({ error: e })), Qk = Of().catch(() => null), eC = Yv();
function id(e) {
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
let y = id(null);
function cd(e) {
  return {
    state: id(e),
    layerQuery: "",
    historySnapshot: null,
    activeDock: "layers",
    templateDraft: null,
    canvasDrafts: /* @__PURE__ */ new Map(),
    thumbnailRevision: 0
  };
}
const ie = new ES(), Pt = new cS(), br = /* @__PURE__ */ new Map(), Ln = [];
let Wc = 0;
Pt.onSettled = (e) => {
  !e.ok && !e.superseded && Wc++, Ln.push({
    label: e.label,
    ok: e.ok,
    superseded: e.superseded,
    at: performance.now() - e.waitedMs,
    waitedMs: e.waitedMs,
    ranMs: e.ranMs,
    previewSettledAt: null
  }), Ln.length > 50 && Ln.shift(), eg();
};
function Kc(e, t) {
  tb(e, t);
}
let Qm = !1;
Pt.onActiveChange = (e, t) => {
  Qm = e, !t && (e ? (Xv("info"), Kc("ph-circle-notch", "save.working")) : Jv() !== "error" && Kc("ph-check-circle", "save.allChangesSaved"));
};
function tC() {
  for (let e = Ln.length - 1; e >= 0; e--) {
    const t = Ln[e];
    if (t && t.previewSettledAt === null) {
      t.previewSettledAt = performance.now();
      break;
    }
  }
  eg();
}
const nC = new URLSearchParams(window.location.search).has("perf");
window.__assemblashPerf = Ln;
function eg() {
  if (!nC) return;
  let e = document.getElementById("assemblash-perf");
  e || (e = document.createElement("div"), e.id = "assemblash-perf", e.setAttribute(
    "style",
    "position:fixed;bottom:8px;left:8px;z-index:9999;font:11px/1.5 ui-monospace,monospace;background:rgba(0,0,0,.82);color:#eee;padding:6px 9px;border-radius:6px;pointer-events:none;white-space:pre"
  ), document.body.append(e));
  const t = Ln[Ln.length - 1], n = t && t.previewSettledAt !== null ? `${Math.round(t.previewSettledAt - t.at)}ms` : "…";
  e.textContent = t ? `${t.label}: waited ${t.waitedMs}ms, ran ${t.ranMs ?? "–"}ms, settled ${n}
queue ${Pt.size}, records ${Ln.length}` : "no interactions yet";
}
const ld = "#3366cc";
function oC(e) {
  return typeof e == "string" ? e : null;
}
const tg = "#111111", ng = 2, rC = ["rect", "ellipse"];
function sC(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.shape;
    if (typeof n == "string") return n;
  }
  return null;
}
function Yu(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
function aC(e) {
  if (e.type !== "image") return null;
  const t = e.crop;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t, o = n.x, r = n.y, s = n.width, i = n.height;
    if (typeof o == "number" && typeof r == "number" && typeof s == "number" && typeof i == "number")
      return { x: o, y: r, width: s, height: i };
  }
  return null;
}
function iC(e) {
  return e.type !== "image" && e.type !== "svg" ? null : (y.document?.assets ?? []).find((t) => t.id === e.asset) ?? null;
}
let At = null, dd = 0, Nt = null, Po = [], ln = null, ds = null;
function Z(e) {
  const t = document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Xu(e) {
  const t = document.createElement("span");
  return t.dataset.i18n = e, t.textContent = u(e), t;
}
const lt = jS(), cr = qS(Z("command-palette-root"));
let us = "", cn = null, yr = "layers";
const cC = tk(Z("structure-panel"), {
  document: null,
  selectedIds: [],
  query: us,
  history: cn,
  dock: yr
}, {
  setQuery(e) {
    us = e, _t();
  },
  select(e, t) {
    y.selection = t ? y.selection.includes(e) ? y.selection.filter((n) => n !== e) : [...y.selection, e] : [e], _t(), xt(), yt(), window.matchMedia("(max-width: 720px)").matches && ps()?.type !== "text" && jn(!1);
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
    vs();
  },
  undo() {
    S.undo.click();
  },
  redo() {
    S.redo.click();
  },
  showDock(e) {
    xo(e);
  },
  contextMenu(e, t, n) {
    xt(), yt(), bs(t, n);
  }
});
function og() {
  return S.canvas.dataset.view !== "moving" && S.canvas.dataset.view !== "loading" && !y.drag && !Nt && !y.editingText && !S.overlay.querySelector(".selection-marquee");
}
Eb(og);
Pb(() => Pt.active);
const Dt = Pk(Z("context-menu-root")), S = {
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
}, ud = Fj(Z("selection-tools-root"), S.stageViewport, Os);
Zv(
  S.statusChromeRoot,
  (e) => {
    dg(e);
  },
  (e) => {
    $f(cg, e), Vf(null);
  }
);
Qv(Z("agents-indicator-root"));
const vo = IS({
  openProject: (e) => Ya(e),
  search: () => {
    Ce("search", async () => {
      await Ki(void 0, !0);
    });
  },
  openPageSet: (e) => {
    it(), Ce("open page set", () => o1(e));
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
const lC = pS(), rg = gS();
function Rs(e, t, n, o) {
  lC.request(e, t, n, o);
}
function ye(e, t = "info") {
  sb(e, t);
}
const oo = { families: [], faces: [] };
let ba = null;
const Zn = /* @__PURE__ */ new Map();
let Ju = "";
async function Ce(e, t) {
  await Pt.enqueue({ label: e, coalesceKey: null, run: t, onError: (n) => Yt(e, n) });
}
function Qt() {
  return y.project && y.document ? { project: y.project, document: y.document.id } : null;
}
function Is(e) {
  return y.project === e.project && y.document?.id === e.document;
}
function et(e) {
  const t = ot.get(e.project);
  return t ? pb(t, e.document) : $o(e.project) === e.document ? e.document : null;
}
function bo(e) {
  if (y.document && Is(e)) return y.document;
  throw new Ze(y.project === e.project ? "editNotSentPage" : "editNotSent", "edit not sent", null);
}
function Ms(e, t) {
  const n = Qt();
  n && Ce(e, async () => t(n, bo(n)));
}
const dC = {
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
function As(e) {
  const t = bm(e);
  if (t) return t;
  const n = dC[e.code];
  return n ? u(n) : `${e.message} (${e.code})`;
}
function Yt(e, t) {
  Kc("ph-warning-circle", "save.needsAttention"), t instanceof Ze ? ye(As(t), "error") : ye(u("errors.unexpected", { message: String(t) }), "error");
}
Z("add-template-section").append(Z("templates-mantine-mount"));
const Hn = LS({
  project: () => y.project,
  document: () => y.document,
  say: ye,
  guard: Ce,
  refresh: () => Ve()
}), dn = new Rk(), Jr = new Jm(S.canvasEmpty), xr = iS({
  project: () => y.project,
  document: () => y.document,
  say: ye,
  guard: Ce,
  refresh: () => Ve(),
  fontsChanged: (e) => {
    nb(e.families.length);
    const t = JSON.stringify(e);
    ba !== null && ba !== t && (Jr.invalidate(), Ro.invalidate()), ba = t, oo.families = [...e.families], oo.faces = [...e.faces], yt();
  }
}, Z("fonts-mantine-mount")), uC = xr.reload().catch(() => {
  ba = "";
}), sg = Aj({
  project: () => y.project,
  document: () => y.document,
  pageSet: () => {
    const e = ie.active?.group;
    return e ? { set: e.set, count: e.count } : null;
  },
  say: ye,
  guard: Ce
}), ag = uS({
  create: async (e, t, n, o) => {
    let r = !1;
    return await Ce("create", async () => {
      Td() && (await rb(e, t, n, o, e), r = !0, await ov(e) && ye(u("projects.created", { id: e })));
    }), r;
  }
}), Gc = J0({ say: ye });
zk({
  root: S.canvasEmpty,
  model: dn,
  thumbnails: Jr,
  host: {
    create: (e) => ag.open(e),
    open: Ya,
    duplicate: Rd,
    rename: sv,
    remove: av,
    export: (e) => {
      Ce("export project", async () => {
        await Us(e), ie.active?.id === e && y.project === e && y.document && sg.open();
      });
    },
    fonts: () => {
      Ce("fonts", () => zo());
    },
    agents: () => {
      Gc.open();
    },
    copyConfig: () => {
      Gc.copyConfig();
    }
  }
});
S.agents.addEventListener("click", () => {
  lt.isOpen() && lt.close();
}, { capture: !0 });
const ig = "assemblash-follow-v1";
function fs() {
  return Bf(ig) !== "off";
}
function fC(e = "settings-agents") {
  S.settingFollow.checked = fs();
  const t = Ir(), n = t === "pseudo" ? "en" : t;
  S.settingLanguage.value = n, lt.open(e, { follow: fs(), language: n });
}
S.settings.addEventListener("click", () => fC());
S.settingLanguage.value = Ir();
S.settingLanguage.addEventListener("change", () => {
  dy(S.settingLanguage.value);
});
cy(() => {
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
  e && (S.canvasImage.alt = u("canvas.previewAlt", { name: e })), y.document && (S.version.textContent = xe(Ie(y.document)), pl(
    `${xe(Math.round(y.document.canvas.width))} × ${xe(Math.round(y.document.canvas.height))}`
  ), Cr());
});
S.settingFollow.addEventListener("change", () => {
  $f(ig, S.settingFollow.checked ? "on" : "off"), S.settingFollow.checked && Mn(!0);
});
S.settingsFontsOpen.addEventListener("click", () => {
  lt.close(), Ce("fonts", () => zo(!0));
});
const cg = "assemblash-update-banner-v1";
async function lg() {
  let e;
  try {
    e = await Af();
  } catch {
    return;
  }
  fd(e);
}
function fd(e) {
  gn.status(e), lb(e), S.settingUpdateCheck.checked = e.consent === "notify", db(e.consent === null);
  const t = Bf(cg), n = e.newer && !!e.latest && t !== e.latest;
  Vf(n && e.latest ? {
    version: e.latest,
    text: u("updates.versionAvailable", { latest: e.latest, current: e.current }),
    notesUrl: e.notesUrl ?? null
  } : null);
}
async function dg(e) {
  try {
    const t = await ob(e);
    fd(t), ye(t.consent === "notify" ? u("updates.checkOn") : u("updates.checkOff"));
  } catch (t) {
    Yt(u("updates.saveChoiceFailed"), t), lg();
  }
}
S.settingUpdateCheck.addEventListener("change", () => {
  dg(S.settingUpdateCheck.checked ? "notify" : "off");
});
S.settingsForm.addEventListener("submit", (e) => {
  e.submitter?.value === "cancel" && lt.close();
});
function ps() {
  if (!y.document || y.selection.length !== 1) return null;
  const e = y.selection[0];
  return Ue(ze(y.document)).find(({ layer: t }) => t.id === e)?.layer ?? null;
}
function Kt() {
  if (!y.document) return [];
  const e = new Set(y.selection);
  return Ue(ze(y.document)).map(({ layer: t }) => t).filter((t) => e.has(t.id));
}
function wr(e, t = !1) {
  const n = Pa(e);
  if (n && (!t || e.protected || e.readOnly)) return n;
  if (!y.document) return null;
  const o = Ue(ze(y.document));
  let r = o.find((s) => s.layer.id === e.id)?.parent;
  for (; r; ) {
    const s = o.find((c) => c.layer.id === r);
    if (!s) break;
    const i = Pa(s.layer);
    if (i) return i;
    r = s.parent;
  }
  return null;
}
function dt(e) {
  return wr(e) === null;
}
function Yc() {
  if (!y.document || y.selection.length === 0) return !1;
  const e = Ue(ze(y.document)), t = new Set(y.selection);
  return y.selection.every((n) => {
    const o = e.find((s) => s.layer.id === n);
    if (!o || !dt(o.layer) || !yd(e, o.parent) || o.layer.transform.width <= 0 || o.layer.transform.height <= 0) return !1;
    let r = o.parent;
    for (; r; ) {
      if (t.has(r)) return !1;
      r = e.find((s) => s.layer.id === r)?.parent ?? null;
    }
    return !0;
  });
}
function pC(e, t) {
  let n = 0, o = { x: 0, y: 0 };
  const r = () => {
    window.clearTimeout(n), n = 0;
  };
  e.addEventListener("pointerdown", (s) => {
    s.pointerType !== "touch" && s.pointerType !== "pen" || (o = { x: s.clientX, y: s.clientY }, n = window.setTimeout(() => {
      bs(o.x, o.y), navigator.vibrate?.(20);
    }, 550));
  }), e.addEventListener("pointermove", (s) => {
    Math.hypot(s.clientX - o.x, s.clientY - o.y) > 8 && r();
  }), e.addEventListener("pointerup", r), e.addEventListener("pointercancel", r);
}
let Zu = null, Xc;
const ug = "assemblash-pan-hint-v1";
function hC() {
  try {
    return window.sessionStorage.getItem(ug) !== null;
  } catch {
    return !1;
  }
}
function mC() {
  window.clearTimeout(Xc), S.canvasHints.hidden = !0;
  try {
    window.sessionStorage.setItem(ug, "panned");
  } catch {
  }
}
function gC() {
  !y.project || Zu === y.project || hC() || (Zu = y.project, S.canvasHints.hidden = !1, window.clearTimeout(Xc), Xc = window.setTimeout(() => {
    S.canvasHints.hidden = !0;
  }, 5e3));
}
let ya = 0;
async function Ve(e = null, t = !1) {
  it();
  const n = y.project;
  if (!n) return;
  const o = ++ya, r = await $i(n, e);
  if (o !== ya || y.project !== n) return;
  const s = await (t ? si : vl)(n, r);
  o !== ya || y.project !== n || bC(n, s);
}
const ot = /* @__PURE__ */ new Map(), fg = new ub();
let hs = !1;
function Qu(e, t) {
  return JSON.stringify(e?.pages.map((n) => n.pageId === t ? [n.pageId] : [n.pageId, n.width, n.height, n.revision ?? n.version]) ?? null);
}
async function $i(e, t = null) {
  const n = fg.start(e);
  let o;
  try {
    o = await Rf(e);
  } catch (d) {
    throw n(!1), d;
  }
  const r = e === y.project ? y.document?.id ?? null : null, s = Qu(ot.get(e), r);
  n(!0) && (ot.set(e, o), ul(e, o?.root ?? null), o && r && kt.note(e, o.pages, r, !0));
  const i = ot.get(e) ?? null, c = t !== null && i?.pages.some((d) => d.pageId === t), l = fb(i, c ? t : $o(e) ?? fl(e));
  return e === y.project && (r && ws(e, et({ project: e, document: r })), Ba(), pg(), r && !S.canvas.hidden && !bt && Qu(i, r) !== s && Cr()), l;
}
function Dr(e, t = 0) {
  $i(e).then((n) => {
    e !== y.project || !y.document || (n !== $o(e) ? Ce("follow pages", () => Ve()) : Ws && vC(e, y.document.id));
  }).catch((n) => {
    t === 0 && Yt("pages", n);
    const o = ns(n) ? void 0 : ls[t];
    o !== void 0 && window.setTimeout(() => {
      e === y.project && Dr(e, t + 1);
    }, o);
  });
}
let ef = null;
function vC(e, t) {
  const n = ot.get(e)?.pages.find((r) => r.pageId === t)?.revision, o = `${e}
${t}
${n}`;
  n === void 0 || ef === o || (ef = o, Mn(!1, { project: e, documentId: t }));
}
function Zr() {
  kt.doubt(), y.project && ot.get(y.project) && Dr(y.project);
}
function pd(e) {
  kt.forget(e), ot.delete(e), fg.release(e), ul(e, null), ws(e, null);
}
function bC(e, t) {
  y.document && y.document.id !== t.id && (xC(t.id), ie.active && Ng(ie.active.record), y.drag && Wa(y.drag), y.drag = null, y.selection = [], $t());
  const n = et({ project: e, document: t.id });
  ws(e, n), fl(e) !== n && ai(e, n), yo(t, !1, !0), Ba();
}
function pg() {
  if (!y.project) return;
  const e = ot.get(y.project);
  e ? (S.undo.disabled = !e.canUndo, S.redo.disabled = !e.canRedo) : cn && (S.undo.disabled = cn.position === 0, S.redo.disabled = cn.position >= cn.head);
}
function yC(e, t) {
  const n = ot.get(e) ?? null;
  ot.set(t, n), ul(t, n?.root ?? null), ws(t, $o(e)), ai(t, fl(e));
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
  vb({
    index: bb(e, t),
    count: e ? Math.max(e.pages.length, 1) : 1,
    busy: hs,
    open: !!(y.project && y.document)
  });
}
function Fi() {
  const e = y.project ? ot.get(y.project) : null, t = y.document;
  return e?.pages.some((n) => n.pageId === t?.id) ? e.pages : t ? [{ pageId: t.id, width: t.canvas.width, height: t.canvas.height, version: Ie(t) }] : [];
}
function hg(e) {
  if (!y.document) return { left: 0, right: 0, top: 0, bottom: 0 };
  const t = window.devicePixelRatio || 1, { extents: n } = gl(Fi(), y.document.id, e, e.scale, t), o = (r) => Math.ceil(r * t - 1e-6) / t;
  return { left: o(n.side), right: o(n.side), top: o(n.top), bottom: o(n.bottom) };
}
function mg(e, t) {
  return { left: e.left + t.left, right: e.right + t.right, top: e.top + t.top, bottom: e.bottom + t.bottom };
}
function xC(e) {
  const t = zn();
  if (!y.document || !t || t === e || S.canvas.hidden) return;
  if (yn(), Vs(), y.zoom === null || !y.pan || !Qr) {
    y.pan = null;
    return;
  }
  const n = gl(Fi(), t, Qr, Qr.scale, window.devicePixelRatio || 1).slots.find((o) => o.pageId === e);
  n && (y.pan = { x: y.pan.x + n.x, y: y.pan.y + n.y });
}
const kt = new sn(S.pageStack, {
  fetch: (e, t, n, o, r) => Ff(
    Mo(e, t.version, n, { pageId: t.pageId, encode: "fast", ...o ? { region: o } : {} }),
    r
  ),
  outdated: (e) => Dr(e),
  refused: ns,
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
    Ce("show page", () => hd(e));
  },
  duplicate: (e) => {
    hs || Ce("duplicate page", () => vg(e));
  },
  addAt: (e) => {
    hs || Ce("add page", () => gg(e));
  },
  regions: () => jr,
  loading: () => zs.pendingKey !== null || En.pendingKey !== null
});
function wC(e) {
  const t = y.document;
  if (!y.project || !t) {
    kt.layout(null);
    return;
  }
  const n = Fi(), o = gl(n, t.id, e, e.scale, window.devicePixelRatio || 1), r = n === ot.get(y.project)?.pages;
  kt.layout({ project: y.project, pages: n, listed: r, active: t.id, stack: o, width: e.width });
}
function Ds(e = bt !== null || co !== 0) {
  if (!y.document || S.canvas.hidden || !Pn) return;
  const t = bt, n = t ? t.zoom / t.from : 1, o = t ? {
    x: (t.view.left - t.left - t.x) / n,
    y: (t.view.top - t.top - t.y) / n,
    width: t.view.width / n,
    height: t.view.height / n
  } : { x: Pn.left - Lo.x, y: Pn.top - Lo.y, width: Zc.width, height: Zc.height };
  kt.look({ rect: o, zoom: md * n, density: window.devicePixelRatio || 1, moving: e });
}
async function gg(e) {
  await Ls(
    { action: "insert", at: e },
    (t) => t.pageIds[0] ?? null,
    (t) => u("pages.added", { index: bg(t, t.pageIds[0]) })
  );
}
async function vg(e) {
  await Ls(
    { action: "duplicate", pageId: e },
    (t) => t.pageIds[0] ?? null,
    (t) => u("pages.duplicated", { index: bg(t, t.pageIds[0]) })
  );
}
async function hd(e) {
  if (!y.project) return;
  await Ve(e, !0);
  const n = fn();
  ye(u("pages.shown", { index: n.indexOf(zn() ?? "") + 1, count: n.length }));
}
async function Ls(e, t, n) {
  const o = y.project;
  if (o) {
    hs = !0, Ba();
    try {
      const r = await kb(o, e, fn());
      await Ve(t(r)), ye(n(r));
    } finally {
      hs = !1, Ba();
    }
  }
}
function bg(e, t) {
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
  On.value = "", e.length && Ms("add images as pages", async (t) => {
    const n = [];
    for (const r of e) n.push((await ni(t.project, et(t), r)).asset.id);
    const o = fn().indexOf(t.document) + 1;
    await Ls(
      { action: "insertImages", assets: n, at: o },
      (r) => r.pageIds[0] ?? null,
      (r) => Ke("pages.imagesAdded", r.pageIds.length)
    );
  });
});
Tb({
  previous: () => {
    Ce("show page", () => nf(-1));
  },
  next: () => {
    Ce("show page", () => nf(1));
  },
  add: () => {
    Ce("add page", () => gg(fn().indexOf(zn() ?? "") + 1));
  },
  // These three name the page that the person saw, also when the action waits.
  duplicate: () => {
    const e = zn();
    e && Ce("duplicate page", () => vg(e));
  },
  addImages: () => On.click(),
  moveUp: () => tf(-1),
  moveDown: () => tf(1),
  remove: () => {
    const e = y.project, t = zn();
    t && Ce("remove page", () => jC(e, t));
  }
});
async function jC(e, t) {
  const n = e !== null && e === y.project ? ot.get(e) : null, o = fn().indexOf(t);
  if (!n || o < 0 || !window.confirm(u("pages.removeConfirm", { index: o + 1 }))) return;
  const r = t === zn() ? Yb(n, t) : null;
  await Ls(
    { action: "remove", pageId: t },
    () => r,
    () => u("pages.removed")
  );
}
function tf(e) {
  const t = zn();
  t && Ce("move page", async () => {
    const n = fn().indexOf(t), o = n + e;
    n < 0 || o < 0 || o >= fn().length || await Ls(
      { action: "move", pageId: t, to: o },
      () => t,
      () => u("pages.moved", { index: o + 1 })
    );
  });
}
async function nf(e) {
  const t = fn()[fn().indexOf(zn() ?? "") + e];
  t && await hd(t);
}
function yo(e, t = !1, n = !1) {
  const o = t && !y.selection.length && y.document?.id === e.id && JSON.stringify(y.document.canvas) === JSON.stringify(e.canvas) && JSON.stringify(y.document.assets) === JSON.stringify(e.assets), r = y.drag?.mode === "resize" ? y.drag : Nt;
  r && (e.id !== y.document?.id || Ie(e) !== r.version) && it(), e !== of && (of = e, Fn += 1, Gf());
  const s = y.document;
  y.document = e, Um(e);
  const i = s !== e && (!s || Ie(s) !== Ie(e) || JSON.stringify(s) !== JSON.stringify(e));
  y.project && ot.get(y.project)?.pages.find((d) => d.pageId === e.id)?.revision === void 0 && kt.store.note(sn.key(y.project, e.id), { version: Ie(e) }, i && s?.id === e.id), ie.active && i && (ie.active.record.thumbnailRevision++, en()), Hf(y.project, e), y.selection = y.selection.filter(
    (d) => Ue(ze(e)).some(({ layer: f }) => f.id === d)
  ), S.version.textContent = xe(Ie(e)), S.canvasEmpty.hidden = !0, S.canvas.hidden = !1, S.canvasControlsRoot.hidden = !1, ol && (ol = !1, ho(!0, !1)), gC(), pl(
    `${xe(Math.round(e.canvas.width))} × ${xe(Math.round(e.canvas.height))}`
  ), y.slots = e.slots ?? [], ln !== null && Ie(e) !== ln && $t();
  const c = `${y.project ?? ""}
${e.canvas.width}
${e.canvas.height}`, l = c !== Qc;
  Qc = c, NC(e), Cr(), vd(), l ? qn() : bd(), _t(), xt(), o || yt(), yg(n);
}
function yg(e = !1) {
  !e && y.project && ot.get(y.project) && Dr(y.project), SC().catch((t) => Yt("presets", t)), $C().catch((t) => Yt("history", t));
}
let Jc = 0;
async function SC() {
  if (!y.project) return;
  const e = ++Jc, t = await xb(y.project);
  e === Jc && (y.presets = t);
}
const kC = 110, xg = 96, CC = 96;
let bt = null, $n = 0, co = 0, md = 1, Lo = { x: 0, y: 0 }, gd = null, Zc = { width: 0, height: 0 }, Qr = null, Pn = null, Qc = null;
function an() {
  S.canvas.dataset.view = bt !== null || co !== 0 ? "moving" : zs.pendingKey !== null || En.pendingKey !== null ? "loading" : "settled";
}
function wg() {
  an(), kt.pump();
}
const zs = new wm({ onIdle: wg }), En = new wm({ onIdle: wg });
let Vr = 0, Va = null, Fn = 0, of = null, jr = !1, rf = null, Kr = null, _n = null, To = null, xa = null;
async function jg() {
  await Promise.all([zs.idle(), En.idle(), kt.idle()]);
}
function NC(e) {
  if (!y.project) return;
  const t = sn.key(y.project, e.id);
  if (xa === t) return;
  const n = xa !== null;
  if (xa = t, !n) return;
  Sr(), Ha(null), _n = null;
  const o = kt.held(y.project, e.id, Ho());
  o && (Ha(o.url), _n = { project: y.project, revision: Fn, scale: o.scale });
}
function Ha(e) {
  const t = S.canvasImage.src;
  e === null ? S.canvasImage.removeAttribute("src") : S.canvasImage.src = e, t.startsWith("blob:") && t !== e && !kt.store.owns(t) && URL.revokeObjectURL(t);
}
function vd(e = 0) {
  if (!y.project || !y.document) return;
  const t = y.project, n = Ie(y.document), o = Fn, r = Ho(), s = Fi().length > 1 ? sn.key(t, y.document.id) : null, i = s === null ? null : kt.store.content(s);
  Va = r, Vr += 1;
  const c = Vr;
  zs.request(`${t}
${n}
${r}
${Vr}`, async (l) => {
    let d;
    try {
      d = await Ff(Mo(t, n, r, { encode: "fast" }), l);
    } catch (g) {
      if (l.aborted || qf(g)) return;
      e === 0 && Yt("preview", g);
      const b = ns(g) ? void 0 : ls[e];
      if (b === void 0) {
        Vr === c && !ns(g) && (Va = null);
        return;
      }
      window.setTimeout(() => {
        Vr === c && y.project === t && Fn === o && vd(e + 1);
      }, b);
      return;
    }
    const f = y.document;
    if (l.aborted || y.project !== t || !f || Fn !== o)
      return;
    const { blob: p, revision: h } = d, v = s !== null && i !== null ? kt.store.answered(s, i, h) : null;
    Ha((s !== null && v !== null ? kt.store.put(s, v, r, p) : null) ?? URL.createObjectURL(p)), _n = { project: t, revision: o, scale: r }, !y.drag && (ln === null || n >= ln) && $t(), S.canvasImage.dataset.previewName = f.name ?? t, S.canvasImage.alt = u("canvas.previewAlt", { name: f.name ?? t }), To && !kg() && Sr(), Cg(), tC();
  }), an();
}
function EC() {
  !y.document || Ho() === Va || vd();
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
function $s(e = Os()) {
  if (!y.document) return 1;
  const t = Math.max(1, S.stageViewport.clientWidth - e.left - e.right), n = Math.max(1, S.stageViewport.clientHeight - e.top - e.bottom);
  return Math.min(
    t / y.document.canvas.width,
    n / y.document.canvas.height,
    1
  );
}
function Fs() {
  return y.zoom ?? $s();
}
function Ho() {
  if (!y.document) return 1;
  const e = Math.max(1, window.devicePixelRatio || 1);
  return jm(y.document.canvas, Fs() * e);
}
function Sg() {
  return md * (window.devicePixelRatio || 1);
}
function kg() {
  return !jr || !y.document || S.canvas.hidden ? !1 : Sm(Ho(), Sg());
}
function Sr() {
  const e = To;
  To = null, e && (e.image.remove(), URL.revokeObjectURL(e.url));
}
function Cg() {
  const e = To;
  if (!e) return;
  const t = y.document !== null && e.project === y.project && e.revision === Fn, n = _n !== null && _n.project === e.project && _n.revision === e.revision;
  e.image.hidden = !(t || n);
}
function sf() {
  jr && (jr = !1, console.warn("the engine does not render preview regions; the editor shows the whole-canvas preview only"), Sr());
}
function bd() {
  if (!y.project || !y.document || S.canvas.hidden || !kg()) {
    En.cancel();
    const f = y.document ? Ho() : 0;
    (!jr || !y.document || S.canvas.hidden || _n !== null && _n.scale >= f) && Sr(), an();
    return;
  }
  const e = y.project, t = { width: y.document.canvas.width, height: y.document.canvas.height }, n = Ie(y.document), o = Fn, r = window.devicePixelRatio || 1, s = Sg(), i = km(t, jd(S.canvas), kr()), c = i && Cm(t, i, s, Math.round(CC * r));
  if (!i || !c) {
    En.cancel(), Sr(), an();
    return;
  }
  const l = To;
  if (l && l.project === e && l.revision === o && Math.abs(l.region.scale - c.scale) <= c.scale * 1e-9 && Nm(l.region, i, t, 0.5 / c.scale)) {
    En.cancel(), an();
    return;
  }
  const d = [e, o, c.scale, c.x, c.y, c.w, c.h].join(`
`);
  if (d === rf) {
    En.cancel(), an();
    return;
  }
  En.request(d, async (f) => {
    let p;
    try {
      const w = await ti(
        Mo(e, n, c.scale, { region: c, encode: "fast" }),
        f
      ), N = Gj(new Uint8Array(await w.slice(0, 24).arrayBuffer()));
      if (N && !Mu(N, c.pixels)) {
        sf();
        return;
      }
      p = URL.createObjectURL(w);
    } catch (w) {
      if (f.aborted || qf(w)) return;
      w instanceof Ze && w.code === "previewTooLarge" ? rf = d : ns(w) ? Yt("preview", w) : PC(d, w);
      return;
    }
    const h = document.createElement("img");
    h.id = "canvas-region", h.alt = "", h.draggable = !1, h.src = p;
    const v = await h.decode().then(() => !0, () => !1), g = f.aborted || y.project !== e || !y.document || Fn !== o, b = v && Mu({ width: h.naturalWidth, height: h.naturalHeight }, c.pixels);
    if (v && !b && sf(), g || !b) {
      URL.revokeObjectURL(p);
      return;
    }
    h.style.left = `${c.x / t.width * 100}%`, h.style.top = `${c.y / t.height * 100}%`, h.style.width = `${c.w / t.width * 100}%`, h.style.height = `${c.h / t.height * 100}%`, h.dataset.version = String(n), h.dataset.scale = String(c.scale), h.dataset.region = [c.x, c.y, c.w, c.h].join(",");
    const x = To;
    To = { project: e, revision: o, region: c, url: p, image: h }, Kr = null, Cg(), S.canvasImage.after(h), x && (x.image.remove(), URL.revokeObjectURL(x.url));
  }), an();
}
function PC(e, t) {
  const n = { key: e, count: Kr?.key === e ? Kr.count + 1 : 1 };
  n.count === 1 && Yt("preview", t);
  const o = ls[n.count - 1];
  Kr = o === void 0 ? null : n, o !== void 0 && window.setTimeout(() => {
    Kr === n && co === 0 && bd();
  }, o);
}
function TC() {
  y.document && km(y.document.canvas, jd(S.canvas), kr()) && EC(), bd();
}
function _t() {
  cC.setSnapshot({
    document: y.document,
    selectedIds: y.selection,
    query: us,
    history: cn,
    dock: yr,
    thumbnails: RC()
  });
}
let af = null, cf = null;
function RC() {
  return y.project !== af && (af = y.project, Rb(y.project)), !y.project || !y.document || (y.document !== cf && (cf = y.document, Gf()), Ue(ze(y.document)).length > Ib) ? null : {
    project: y.project,
    version: Ie(y.document),
    canvas: { width: y.document.canvas.width, height: y.document.canvas.height }
  };
}
function ms(e, t) {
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
function yd(e, t) {
  let n = t;
  for (; n; ) {
    const o = e.find((r) => r.layer.id === n);
    if (!o || o.layer.transform.flipHorizontal || o.layer.transform.flipVertical) return null;
    n = o.parent;
  }
  return ms(e, t);
}
function xt() {
  if (ud.reposition(), S.overlay.replaceChildren(), !y.document) return;
  const { width: e, height: t } = y.document.canvas, n = Ue(ze(y.document)), o = n.flatMap(({ layer: l, parent: d }) => {
    const f = yd(n, d);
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
      f.shiftKey || f.ctrlKey || f.metaKey ? y.selection = y.selection.includes(l.layer.id) ? y.selection.filter((p) => p !== l.layer.id) : [...y.selection, l.layer.id] : y.selection.includes(l.layer.id) || (y.selection = [l.layer.id]), _t(), yt(), xt();
    }), d.addEventListener("dblclick", (f) => {
      f.stopPropagation(), l.layer.type === "text" && Nr(l.layer);
    }), d.addEventListener("contextmenu", (f) => {
      f.preventDefault(), y.selection.includes(l.layer.id) || (y.selection = [l.layer.id]), _t(), yt(), xt(), bs(f.clientX, f.clientY);
    }), pC(d), S.overlay.append(d);
  }
  const r = o.filter(({ layer: l }) => y.selection.includes(l.id));
  if (r.length === 0) return;
  Ig(r.map(({ layer: l }) => l.id));
  const s = r.length === 1 ? {
    x: r[0].x,
    y: r[0].y,
    width: r[0].width,
    height: r[0].height
  } : nd(r.map((l) => ({
    x: l.x,
    y: l.y,
    width: l.width,
    height: l.height,
    rotation: l.layer.transform.rotation ?? 0
  }))), i = document.createElement("div");
  if (i.className = "handle-box", i.style.left = `${s.x / e * 100}%`, i.style.top = `${s.y / t * 100}%`, i.style.width = `${s.width / e * 100}%`, i.style.height = `${s.height / t * 100}%`, i.style.transformOrigin = "center", r.length === 1 && (i.style.transform = `rotate(${r[0]?.layer.transform.rotation ?? 0}deg)`), i.dataset.ids = y.selection.join(","), i.addEventListener("contextmenu", (l) => {
    l.preventDefault(), l.stopPropagation(), bs(l.clientX, l.clientY);
  }), r.every(({ layer: l }) => dt(l))) {
    i.addEventListener("pointerdown", (d) => yc(d, r, s, "move")), i.addEventListener("dblclick", (d) => {
      d.stopPropagation();
      const f = r.length === 1 && r[0]?.layer.type === "text" ? r[0].layer : null;
      f && Nr(f);
    }), Yc() || (i.title = u("canvas.resizeUnavailable"));
    for (const d of Yc() ? ["nw", "n", "ne", "e", "se", "s", "sw", "w"] : []) {
      const f = document.createElement("button");
      f.type = "button", f.className = `resize-handle handle-${d}`, f.dataset.handle = d, f.dataset.resizeHandle = d, f.setAttribute("aria-label", u("canvas.resizeHandle", { handle: d })), f.title = u("canvas.resizeHelp"), f.setAttribute("aria-description", f.title), f.dataset.i18nAttr = "title:canvas.resizeHelp;aria-description:canvas.resizeHelp", f.addEventListener("pointerdown", (p) => {
        p.stopPropagation(), yc(p, r, s, "resize", d);
      }), i.append(f);
    }
    const l = document.createElement("button");
    l.type = "button", l.className = "rotation-handle", l.setAttribute("aria-label", u("canvas.rotateSelection")), l.dataset.i18nAttr = "aria-label:canvas.rotateSelection", l.innerHTML = '<i class="ph ph-arrow-clockwise" aria-hidden="true"></i>', l.addEventListener("pointerdown", (d) => {
      d.stopPropagation(), yc(d, r, s, "rotate");
    }), i.append(l);
  } else
    i.classList.add("guarded"), i.title = r.map(({ layer: l }) => wr(l)).filter(Boolean).join("; ");
  S.overlay.append(i);
}
let qa = null;
function Ng(e) {
  if (!y.document) return;
  const t = qa?.();
  t ? e.canvasDrafts.set(y.document.id, t) : e.canvasDrafts.delete(y.document.id);
}
function IC(e) {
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
  let g = o?.background ?? n.background ?? "#ffffff", b = n.backgroundImage ?? null, x = o?.transparent ?? n.background == null, w = o?.anchor ?? "top-left";
  qa = () => c && l && d && !d.disabled ? { width: c.value, height: l.value, background: g, transparent: x, anchor: w } : void 0, wa(
    r.querySelector("#canvas-background-paint"),
    "canvas-background",
    u("common.background"),
    g,
    !1,
    (C) => {
      g = C, x = !1, k(), L();
    }
  );
  const N = () => ({
    id: "canvas-transparent",
    label: () => u("canvas.transparentBackground"),
    checked: x,
    onChange(C) {
      x = C, L();
    }
  });
  let j = Xr(f, N());
  Ee.push(() => j());
  function k() {
    wl(() => {
      j(), j = Xr(f, N());
    });
  }
  const T = yk(p, w, !0, (C) => {
    w = C, L();
  });
  Ee.push(T.destroy), Ee.push(gk(r.querySelector("#canvas-background-image-mount"), {
    assets: y.document.assets ?? [],
    value: b,
    onChange(C) {
      b = C, ge(C ? "set canvas background image" : "clear canvas background image", C ? { op: "updateCanvas", backgroundImage: C } : { op: "updateCanvas", clearBackgroundImage: !0 }, void 0, t);
    },
    onUpload(C) {
      Ce("upload canvas background image", async () => {
        bo(t);
        const M = await ni(t.project, et(t), C), P = {
          op: "updateCanvas",
          backgroundImage: { asset: M.asset.id, fit: b?.fit ?? "fill" }
        }, O = await mo(t.project, et(t), P, M.version);
        ye(u("status.editDone", { version: O.version })), O.document ? yo(O.document) : await Ve();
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
      h.disabled = !A(), T.setState(w, !A()), d.disabled = !A() && lf(x ? null : g, n.background ?? null);
    }
  }
  r.addEventListener("input", L), r.addEventListener("change", L), r.addEventListener("submit", (C) => {
    if (C.preventDefault(), L(), !d || d.disabled || !r.reportValidity() || !c || !l) return;
    const M = x ? null : g, P = {
      op: "updateCanvas",
      ...A() ? { width: Number(c.value), height: Number(l.value), anchor: w } : {},
      ...lf(M, n.background ?? null) ? {} : { background: M }
    }, O = ie.active?.record.canvasDrafts, D = qa?.();
    d.disabled = !0, O?.delete(t.document), ge("update canvas", P, () => {
      D && !Is(t) && O?.set(t.document, D);
    }, t);
  }), L(), e.append(r);
}
function gs(e, t) {
  const n = Jk(
    e,
    t,
    !["Clip and mirror", "Appearance", "Effects", "Presets", "Slots"].includes(t)
  );
  return Pg.push(n.destroy), n.body;
}
const Eg = [], Ee = [], Pg = [];
let ro = 0;
function wa(e, t, n, o, r, s, i, c, l = !1) {
  Ee.push(ak(e, { id: t, label: n, value: o, disabled: r, onCommit: s, className: i, clear: c, compact: l }));
}
function lf(e, t) {
  return JSON.stringify(e) === JSON.stringify(t);
}
function df(e, t) {
  const n = rS({ store: () => oo }, (o) => {
    ge("change font", { op: "update", id: e.id, fontFamily: o });
  });
  return Eg.push(n), n.setFamily(e.fontFamily), n.setDisabled(t), n;
}
let uf = "";
function MC(e) {
  const t = e.map((n) => n.id).join(",");
  t !== uf && e.length === 1 && e[0]?.type === "text" && (xo("properties"), window.matchMedia("(max-width: 720px)").matches && !lr() && jn(!0)), uf = t;
}
function yt() {
  wl(AC);
}
function AC() {
  qa = null;
  for (const P of Eg.splice(0)) P.destroy();
  for (const P of Ee.splice(0)) P();
  for (const P of Pg.splice(0)) P();
  Fc(S.inspector), Fc(S.advancedInspector), S.inspector.replaceChildren(), S.advancedInspector.replaceChildren();
  let e = S.advancedInspector;
  const t = (P) => (e = gs(S.advancedInspector, P), e), n = Kt(), o = n.length === 1 ? n[0] ?? null : null;
  MC(n);
  const r = n.map((P) => P.id).join(",");
  if (r !== Ju && (Zn.clear(), Ju = r), S.deleteLayer.disabled = n.length === 0 || n.some((P) => !dt(P)), S.groupLayers.disabled = n.length < 2 || n.some((P) => !dt(P)), Cd(n), S.inspector.hidden = n.length === 0, ud.set(n.length ? Nd(n) : [], n.some((P) => !!P.protected)), n.length === 0) {
    const P = document.createElement("p");
    if (P.className = "empty-panel-copy", P.dataset.i18n = y.document ? "editor.setCanvasHint" : "editor.openProjectHint", P.textContent = u(y.document ? "editor.setCanvasHint" : "editor.openProjectHint"), e.append(P), y.document) {
      const O = gs(S.advancedInspector, "Canvas");
      IC(O);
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
    P.className = "toolbar-field toolbar-font", P.append(Xu("editor.fontFamily")), P.firstElementChild?.classList.add("sr-only");
    const O = df(o, s);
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
    F.className = "toolbar-paint", wa(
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
  const d = wr(o);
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
    V.className = "field paint-field", wa(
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
      onClick: () => Nr(o)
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
        Pm(z, Y);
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
    V.className = "field", V.append(Xu("properties.font"));
    const R = df(o, d !== null);
    V.append(R.root), e.append(V), f("properties.fontSize", String(o.fontSize), (z) => ({ op: "update", id: o.id, fontSize: Number(z) })), f("properties.lineHeight", String(o.lineHeight ?? 1.2), (z) => ({ op: "update", id: o.id, lineHeight: Number(z) })), f("properties.paragraphSpacing", String(o.paragraphSpacing ?? 0), (z) => ({ op: "update", id: o.id, paragraphSpacing: Number(z) }));
    const E = Tm(o.fontFamily, oo.faces);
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
      const z = hf(y.project, y.document, o), Y = document.createElement("div");
      e.append(Y), Ee.push(pk(Y, {
        capture: z,
        layer: o,
        drafts: br,
        disabled: d !== null,
        fonts: { store: () => oo },
        submit: VC,
        reload: async () => {
          const Q = await Pt.outcome("reload runs", async () => {
            if (y.project !== z.project || y.document?.id !== z.document) throw new Error(u("runs.notSent"));
            const ae = await si(z.project, et(z));
            if (y.project !== z.project || y.document?.id !== z.document) throw new Error(u("runs.notSent"));
            const re = Ue(ze(ae)).find((ue) => ue.layer.id === z.layer)?.layer;
            if (!re || re.type !== "text") throw new Error(u("runs.notSent"));
            br.set(Oi(z), Gm(hf(z.project, ae, re))), yo(ae);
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
  if (g("properties.x", String(b.x), (P) => ff(o, Number(P), b.y)), g("properties.y", String(b.y), (P) => ff(o, b.x, Number(P))), g("properties.width", String(b.width), (P) => pf(o, Number(P), b.height)), g("properties.height", String(b.height), (P) => pf(o, b.width, Number(P))), g("properties.rotation", String(b.rotation ?? 0), (P) => ({ op: "rotate", id: o.id, degrees: Number(P) })), g("properties.opacity", String(o.opacity ?? 1), (P) => ({ op: "update", id: o.id, opacity: Number(P) })), e.append(v), (o.type === "image" || o.type === "svg") && (e = t("Media"), p(
    "properties.fit",
    "layer-fit",
    o.fit ?? "fill",
    Mb.map((P) => ({ value: P, label: P })),
    (P) => {
      ge("change fit", { op: "update", id: o.id, fit: P });
    }
  ), o.type === "image")) {
    const P = aC(o), O = iC(o), D = O?.width ?? null, F = O?.height ?? null, _ = typeof D == "number" && D > 0 && typeof F == "number" && F > 0, V = document.createElement("p");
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
  const x = hb(o);
  if (x) {
    e = t("Generated");
    const P = document.createElement("p");
    if (P.className = "hint", P.dataset.i18n = "generated.inspectorHint", P.textContent = u("generated.inspectorHint"), e.append(P), x.kind === "chart") {
      const F = typeof x.spec.type == "string" ? x.spec.type : "bar";
      p(
        "generated.chartType",
        "generated-layer-chart-type",
        F,
        Mf.map((_) => ({ value: _, label: u(Lm[_]) })),
        (_) => {
          _ !== F && Ms("change chart type", async (V, R) => {
            const E = await Hd(
              V.project,
              et(V),
              o.id,
              { chartType: _ },
              Ie(R)
            );
            ye(u("generated.regeneratedVersion", { version: E.version })), await Ve();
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
        F && rg.replace(x.kind, x.spec, (_) => Zg("replace generated spec", async () => {
          const V = bo(F);
          if (!("spec" in _)) return;
          const R = await Hd(
            F.project,
            et(F),
            o.id,
            { spec: _.spec },
            Ie(V)
          );
          ye(u("generated.regeneratedVersion", { version: R.version })), await Ve();
        }));
      }
    })), O.append(D), e.append(O);
  }
  if (o.type === "shape") {
    e = t("Shape");
    const P = dl(o), O = o.stroke?.color ?? tg, D = o.stroke?.width ?? ng, F = (z, Y, Q, ae, re, ue) => {
      const fe = document.createElement("div");
      fe.className = "field shape-field";
      const Ne = document.createElement("span");
      Ne.dataset.i18n = z, Ne.textContent = u(z);
      const te = document.createElement("span");
      te.className = "shape-paint", wa(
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
      o.fill ?? ld,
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
      String(mb(o)),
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
        Y instanceof Ze ? As(Y) : String(Y)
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
        if (Q.length > Vd) {
          Zn.set("dash", u("canvas.dashMaxError", { count: Vd })), yt();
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
  const w = sC(o), N = [...rC];
  w && !N.includes(w) && N.push(w), p("properties.clip", "clip-shape", w ?? "none", ["none", ...N].map((P) => ({ value: P, label: P })), (P) => {
    if (P === (w ?? "none")) return;
    const O = P === "none" ? null : P === "rect" ? { shape: "rect", cornerRadius: Yu(o) } : { shape: P };
    ge("change clip", { op: "update", id: o.id, clip: O });
  }), w === "rect" && f(
    "properties.clipRadius",
    String(Yu(o)),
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
    _.className = "field checkbox", Ee.push(Xr(_, {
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
    zf.map((P) => ({ value: P, label: () => u(`blend.${P}`) })),
    A
  ), Ee.push(Ym(e, {
    kind: "blend",
    current: T,
    disabled: d !== null,
    choose: A
  })), DC(S.advancedInspector, o, d !== null), LC(S.advancedInspector, o, d !== null), zC(S.advancedInspector, o);
  const L = document.createElement("div");
  L.className = "property-flags";
  const C = document.createElement("div");
  C.className = "field checkbox", Ee.push(Xr(C, {
    id: "layer-visible",
    label: () => u("properties.visible"),
    checked: o.visible ?? !0,
    disabled: d !== null,
    onChange: (P) => {
      ge("show/hide", { op: "setVisible", id: o.id, visible: P });
    }
  }));
  const M = document.createElement("div");
  M.className = "field checkbox", Ee.push(Xr(M, {
    id: "layer-locked",
    label: () => u("properties.locked"),
    checked: o.locked ?? !1,
    disabled: wr(o, !0) !== null,
    onChange: (P) => {
      ge(P ? "lock layer" : "unlock layer", { op: "setLocked", id: o.id, locked: P });
    }
  })), L.append(C, M), e.append(L);
}
function bc(e) {
  const t = Yr.find((n) => n === e);
  return t ? u(`effects.${t}`) : e.replace(/([A-Z])/g, " $1").replace(/^./, (n) => n.toUpperCase());
}
function DC(e, t, n) {
  const o = t.effects ?? [], r = gs(e, "Effects"), s = (p) => {
    ge("effects", { op: "update", id: t.id, effects: p });
  };
  for (const [p, h] of o.entries()) {
    const v = document.createElement("div");
    v.className = "effect-row", v.dataset.effect = h.type;
    const g = document.createElement("span");
    g.className = "effect-name", g.textContent = bc(h.type), Yr.some((j) => j === h.type) && (g.dataset.i18n = `effects.${h.type}`), v.append(g);
    const b = yb(h);
    b.length > 1 && v.classList.add("multi");
    const x = (j) => {
      const k = document.createElement("span");
      k.className = "effect-input-host";
      const T = `effect-${t.id}-${p}-${j.name}`;
      return Ee.push(jt(k, {
        id: T,
        label: () => `${bc(h.type)} ${j.name === "degrees" ? u("effects.degrees") : h.type === "invert" && j.name === "amount" ? u("effects.amount") : j.name}`,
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
      v.append(x(b[0]));
    else if (b.length > 1) {
      const j = document.createElement("span");
      j.className = "effect-fields";
      for (const k of b) {
        const T = document.createElement("label");
        T.className = "effect-field";
        const A = document.createElement("span");
        A.textContent = k.name, T.append(A, x(k)), j.append(T);
      }
      v.append(j);
    }
    const w = (j) => {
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
      N("small effect-up", u("effects.moveUp", { effect: h.type }), "ph-arrow-up", n || p === 0, () => w(p - 1)),
      N("small effect-down", u("effects.moveDown", { effect: h.type }), "ph-arrow-down", n || p === o.length - 1, () => w(p + 1)),
      N("small effect-remove", u("effects.remove"), "ph-trash", n, () => s(o.filter((j, k) => k !== p)))
    ), r.append(v);
  }
  const i = document.createElement("div");
  i.className = "effect-add-row";
  const c = (p) => s([...o, Nb(p)]);
  let l = Yr[0] ?? "brightness";
  const d = document.createElement("span");
  Ee.push(jt(d, {
    id: `effect-chooser-${t.id}`,
    label: () => u("effects.choose"),
    value: l,
    className: "effect-chooser",
    disabled: n,
    options: Yr.map((p) => ({ value: p, label: () => bc(p) })),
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
  })), i.append(d, f), r.append(i), Ee.push(Ym(r, { kind: "effects", disabled: n, choose: c }));
}
function LC(e, t, n) {
  const o = gs(e, "Presets");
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
      Rs("presets.saveTitle", "presets.name", "presets.saveButton", (c) => {
        ge(`define ${c}`, {
          op: "definePreset",
          preset: { name: c, properties: Ab(t) }
        }, void 0, i);
      });
    }
  })), r.append(s), o.append(r);
}
function zC(e, t) {
  const n = gs(e, "Slots");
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
      onClick: () => OC(l, c)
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
      Rs("slots.createTitle", "slots.name", "slots.createButton", (l) => {
        ge(`offer ${l}`, {
          op: "defineSlot",
          slot: { name: l, layer: t.id, kind: r }
        }, void 0, c);
      });
    }
  })), o.append(s, i), n.append(o);
}
function OC(e, t) {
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
let el = 0;
async function $C() {
  if (!y.project) return;
  const e = ++el, t = await wb(y.project);
  e === el && (cn = t, qo(), _t(), pg());
}
function ff(e, t, n) {
  const o = t - e.transform.x, r = n - e.transform.y;
  return o === 0 && r === 0 ? null : { op: "move", id: e.id, dx: o, dy: r };
}
function pf(e, t, n) {
  return t === e.transform.width && n === e.transform.height ? null : { op: "resize", id: e.id, width: t, height: n };
}
function FC(e) {
  if (!("id" in e) || e.op !== "update") return null;
  const t = e.id;
  if (typeof t != "string") return null;
  const n = Object.keys(e).filter((o) => o !== "op" && o !== "id" && o !== "expectedVersion").sort();
  return n.length > 0 ? `update:${t}:${n.join(",")}` : null;
}
function _C(e) {
  if (!y.document) return !1;
  let t = !1;
  for (const n of e)
    if (n.op === "move" || n.op === "resize" || n.op === "rotate") {
      const o = Ue(ze(y.document)).find(({ layer: r }) => r.id === n.id)?.layer;
      if (!o) continue;
      n.op === "move" ? (o.transform.x += n.dx, o.transform.y += n.dy) : n.op === "resize" ? (o.transform.width = n.width, o.transform.height = n.height) : o.transform.rotation = n.degrees, t = !0;
    }
  return t && (xt(), ri() && Cd(Kt())), t;
}
function BC() {
  const e = Qt(), t = y.document ? structuredClone(y.document) : null;
  return () => {
    if (!t || !e || !Is(e)) return;
    const n = y.document;
    if (n && Ie(n) === Ie(t)) {
      $t(), y.document = t, _t(), xt(), yt();
      return;
    }
    Ce("reload", Ve);
  };
}
function Tg(e, t) {
  if (!Is(e)) return () => {
  };
  const n = BC();
  return _C(t), n;
}
function hf(e, t, n) {
  return { project: e, document: t.id, layer: n.id, version: Ie(t), text: n.text, runs: n.runs ?? [] };
}
async function VC(e) {
  const t = dk(e);
  if (!t) return { status: "applied" };
  let n = !1;
  const o = await Pt.outcome("apply runs", async () => {
    const r = e.capture;
    if (y.project !== r.project || y.document?.id !== r.document || y.selection.length !== 1 || y.selection[0] !== r.layer) throw new Error(u("runs.notSent"));
    const s = Ue(ze(y.document)).find((l) => l.layer.id === r.layer)?.layer;
    if (!s || wr(s)) throw new Error(u("runs.notSent"));
    const i = await mo(r.project, et(r), t, r.version);
    n = !0;
    const c = i.document ?? await si(r.project, et(r));
    if (y.project !== r.project || y.document?.id !== r.document) throw new Error(u("runs.notSent"));
    br.delete(Oi(r)), yo(c), ye(u("status.editDone", { version: i.version }));
  });
  return o.status === "applied" ? { status: "applied" } : (Yt("apply runs", o.error), { status: n ? "committed" : o.error instanceof Ze ? "refused" : "unknown", error: n ? u("runs.committed") : o.error instanceof Ze ? As(o.error) : `${u("runs.failed")} ${String(o.error)}` });
}
async function ge(e, t, n, o = Qt()) {
  if (!o) return;
  const r = Tg(o, [t]);
  let s = !1;
  await Pt.enqueue({
    label: e,
    coalesceKey: FC(t),
    run: async () => {
      const i = bo(o), c = await mo(
        o.project,
        et(o),
        t,
        Ie(i)
      );
      s = !0, ye(u("status.editDone", { version: c.version })), c.created?.length && (y.selection = c.created), c.document ? yo(c.document) : await Ve();
    },
    onError: (i) => {
      s || r(), n && n(i), Yt(e, i);
    },
    onSuperseded: r
  });
}
async function HC(e, t) {
  await Et(e, t);
}
async function Et(e, t, n, o = n ?? Qt()) {
  if (!o || t.length === 0) return;
  const r = Tg(o, t);
  let s = !1;
  await Pt.enqueue({
    label: e,
    coalesceKey: null,
    run: async () => {
      const i = bo(o);
      if (n && !_s(n)) {
        r(), $t(), ye(u("status.editNotSent"), "error");
        return;
      }
      const c = await ib(
        o.project,
        et(o),
        e,
        t,
        n?.version ?? Ie(i)
      );
      s = !0, c.created?.length && (y.selection = c.created), ye(u("status.editDone", { version: c.version })), c.document ? yo(c.document) : await Ve();
    },
    onError: (i) => {
      s || r(), Yt(e, i);
    }
  });
}
function yc(e, t, n, o, r) {
  if (e.preventDefault(), !y.document || S.canvas.getBoundingClientRect().width === 0 || y.drag && y.drag.pointerId !== e.pointerId || o === "resize" && !Yc()) return;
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
    generation: ++dd,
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
  }, !qC(y.drag)) {
    ln !== null && $t(), mf(y.drag);
    const i = At;
    !y.drag.previewActive && i && i.pending.then(() => {
      y.drag && At === i && mf(y.drag);
    });
  }
  try {
    s.setPointerCapture?.(e.pointerId);
  } catch {
    e.isTrusted && it();
  }
}
function qC(e) {
  return e.mode !== "move" || !y.document || ds === null || ln !== Ie(y.document) ? !1 : (e.adoptedDelta = ds, e.previewActive = !0, wd(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0), !0);
}
function xd(e) {
  return !y.project || !y.document ? null : `${y.project}:${Fn}:${[...e].sort().join(",")}`;
}
function Rg() {
  const e = At;
  if (At = null, !!e) {
    e.baseUrl && !Po.includes(e.baseUrl) && URL.revokeObjectURL(e.baseUrl), e.selectionUrl && !Po.includes(e.selectionUrl) && URL.revokeObjectURL(e.selectionUrl);
    for (const t of e.items ?? []) Po.includes(t.url) || URL.revokeObjectURL(t.url);
  }
}
async function Ig(e) {
  const t = xd(e);
  if (!t || !y.project || !y.document) return;
  if (At?.key === t) return At.pending;
  Rg();
  const n = y.project, o = Ie(y.document), r = Ho(), s = {
    key: t,
    pending: Promise.resolve()
  };
  return At = s, s.pending = Promise.all([
    Ta(Mo(n, o, r, { exclude: e, encode: "fast" })),
    Ta(Mo(n, o, r, { only: e, encode: "fast" }))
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
function mf(e) {
  if (e.mode === "resize") {
    Ka(e);
    return;
  }
  const t = At;
  if (e.previewActive || t?.key !== xd(e.ids) || !t.baseUrl || !t.selectionUrl) return;
  const n = document.createElement("img");
  n.id = "drag-preview-base", n.className = "drag-preview-image", n.alt = "", n.src = t.baseUrl;
  const o = document.createElement("img");
  o.id = "drag-preview-selection", o.className = "drag-preview-image drag-preview-selection", o.alt = "", o.src = t.selectionUrl, S.overlay.before(n, o), S.canvasImage.classList.add("drag-preview-hidden"), Po = [t.baseUrl, t.selectionUrl], e.previewActive = !0, wd(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
}
function $t() {
  document.getElementById("drag-preview-base")?.remove(), document.getElementById("drag-preview-selection")?.remove(), document.querySelectorAll("[data-resize-preview-item]").forEach((e) => e.remove()), S.canvasImage.classList.remove("drag-preview-hidden");
  for (const e of Po) URL.revokeObjectURL(e);
  Po = [], ln = null, ds = null, Rg();
}
function Ua(e) {
  return e.handle?.length === 2 && e.origins.length === 1 && e.origins[0]?.layer.type === "image" ? !e.shift : e.shift;
}
function _s(e) {
  if (e.cancelled || e.generation !== dd || !Is(e) || !y.document || Ie(y.document) !== e.version) return !1;
  const t = Ue(ze(y.document));
  return e.ids.every((n) => {
    const o = t.find((r) => r.layer.id === n);
    return o && dt(o.layer) && yd(t, o.parent) !== null;
  });
}
function Wa(e) {
  e.capture.hasPointerCapture?.(e.pointerId) && e.capture.releasePointerCapture(e.pointerId);
}
function it() {
  const e = y.drag?.mode === "resize" ? y.drag : Nt;
  e && (e.cancelled = !0, dd += 1, y.drag === e && (y.drag = null), Nt = null, Wa(e), $t(), delete S.canvas.dataset.resizePreview, xt());
}
function Mg(e, t, n) {
  const o = Dj(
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
function Ag(e, t) {
  return e.origins.map((n) => ({ origin: n, next: e.origins.length === 1 ? t : xm(
    { x: n.absoluteX, y: n.absoluteY, width: n.width, height: n.height },
    e.bounds,
    t,
    !0
  ) }));
}
function UC(e, t) {
  const n = e.origins[0];
  if (e.origins.length !== 1 || n?.layer.type !== "text" || Ua(e) || e.handle !== "e" && e.handle !== "w" || t.width === e.bounds.width || e.measurement?.width === t.width && e.measurement.epoch === e.epoch) return;
  const o = { width: t.width, epoch: e.epoch, pending: Promise.resolve(), height: void 0 };
  e.measurement = o, o.pending = Wf(e.project, n.id, t.width).then((r) => {
    if (!_s(e) || e.measurement !== o || e.epoch !== o.epoch || Ua(e)) return;
    const s = Math.max(1, Math.ceil(r.height));
    Number.isFinite(s) && (o.height = s, y.drag === e && _i(e));
  }).catch(() => {
  });
}
function Gr(e) {
  (e.previewActive || ln !== null || document.querySelector(".drag-preview-image")) && $t(), e.previewActive = !1, S.canvas.dataset.resizePreview = "handles-only";
}
function Ka(e) {
  if (!y.document || e.cancelled || !_s(e)) return;
  const t = e.next, n = Lj(y.document, e.ids), o = t ? Ag(e, t) : [], r = o.some(({ origin: d, next: f }) => [
    { x: d.absoluteX, y: d.absoluteY, width: d.width, height: d.height },
    f
  ].some((p) => {
    const h = Oa({ ...p, rotation: d.rotation });
    return h.x < 0 || h.y < 0 || h.x + h.width > y.document.canvas.width || h.y + h.height > y.document.canvas.height;
  })), s = S.canvasImage.getBoundingClientRect(), i = s.width === y.document.canvas.width && s.height === y.document.canvas.height;
  if (!t || !n || r || !i) {
    Gr(e);
    return;
  }
  const c = At;
  if (!c || c.key !== xd(e.ids) || !c.baseUrl) {
    Gr(e), Ig(e.ids).then(() => {
      y.drag === e && Ka(e);
    });
    return;
  }
  if (!c.items) {
    Gr(e), c.itemsPending ??= (async () => {
      const d = [];
      try {
        for (const f of n) d.push({ id: f.id, url: await Ta(Mo(e.project, e.version, Ho(), { only: [f.id], encode: "fast" })) });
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
    return zj(
      f.origin.layer,
      { x: f.origin.absoluteX, y: f.origin.absoluteY, width: f.origin.width, height: f.origin.height },
      f.next
    );
  });
  if (l.some((d) => !d)) {
    Gr(e);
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
function _i(e) {
  if (!_s(e)) {
    it();
    return;
  }
  const t = Mg(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
  if (e.invalid = t === null, e.next = t ?? void 0, !t) {
    Gr(e);
    return;
  }
  UC(e, t);
  const n = S.overlay.querySelector(".handle-box");
  n && y.document && (n.style.left = `${t.x / y.document.canvas.width * 100}%`, n.style.top = `${t.y / y.document.canvas.height * 100}%`, n.style.width = `${t.width / y.document.canvas.width * 100}%`, n.style.height = `${t.height / y.document.canvas.height * 100}%`), Ka(e);
}
function wd(e, t, n) {
  if (e.mode === "resize") {
    _i(e);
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
function Dg(e) {
  const t = y.drag;
  if (t?.mode !== "resize") return !1;
  if (e.key === "Escape")
    return e.preventDefault(), it(), !0;
  if (e.key !== "Shift" && e.key !== "Alt") return !1;
  const n = e.key === "Shift" ? e.type === "keydown" : e.shiftKey, o = e.key === "Alt" ? e.type === "keydown" : e.altKey;
  return (n !== t.shift || o !== t.alt) && (t.shift = n, t.alt = o, t.epoch += 1, t.measurement = void 0, _i(t)), !0;
}
window.addEventListener("pointermove", (e) => {
  const t = y.drag;
  if (!t || !y.document || e.pointerId !== t.pointerId) return;
  let n = (e.clientX - t.startX) * Tn(), o = (e.clientY - t.startY) * Tn();
  S.overlay.querySelectorAll(".smart-guide").forEach((s) => s.remove()), t.mode === "move" && ({ dx: n, dy: o } = WC(n, o, t.bounds, t.ids, Tn())), t.mode === "resize" && (t.shift !== e.shiftKey || t.alt !== e.altKey) && (t.shift = e.shiftKey, t.alt = e.altKey, t.epoch += 1, t.measurement = void 0), t.lastDelta = { x: n, y: o }, wd(t, n, o);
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
    if ((t.shift !== e.shiftKey || t.alt !== e.altKey) && (t.shift = e.shiftKey, t.alt = e.altKey, t.epoch += 1, t.measurement = void 0), t.lastDelta = { x: (e.clientX - t.startX) * Tn(), y: (e.clientY - t.startY) * Tn() }, _i(t), y.drag = null, Nt = t, Wa(t), await t.measurement?.pending, !_s(t) || t.invalid) {
      Nt === t && it();
      return;
    }
    const r = Mg(t, t.lastDelta.x, t.lastDelta.y);
    if (!r) {
      it();
      return;
    }
    if (r.x === t.bounds.x && r.y === t.bounds.y && r.width === t.bounds.width && r.height === t.bounds.height) {
      Nt = null, $t(), xt();
      return;
    }
    const s = [];
    for (const { origin: i, next: c } of Ag(t, r)) {
      const l = c.x - i.absoluteX, d = c.y - i.absoluteY;
      (l !== 0 || d !== 0) && s.push({ op: "move", id: i.id, dx: l, dy: d }), (c.width !== i.width || c.height !== i.height) && s.push({ op: "resize", id: i.id, width: c.width, height: c.height });
    }
    if (Nt = null, !s.length) {
      $t(), xt();
      return;
    }
    ln = t.previewActive ? t.version + 1 : null, ds = null, await Et("resize selection", s, t), delete S.canvas.dataset.resizePreview;
    return;
  }
  y.drag = null, Wa(t);
  const n = Math.round(t.lastDelta?.x ?? (e.clientX - t.startX) * Tn()), o = Math.round(t.lastDelta?.y ?? (e.clientY - t.startY) * Tn());
  if (n === 0 && o === 0) {
    ln === null && $t();
    return;
  }
  if (ln = Ie(y.document) + 1, ds = t.mode === "move" ? { x: (t.adoptedDelta?.x ?? 0) + n, y: (t.adoptedDelta?.y ?? 0) + o } : null, t.mode === "move")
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
function WC(e, t, n, o, r) {
  if (!y.document) return { dx: e, dy: t };
  const s = 6 * r, i = Ue(ze(y.document));
  let c = n;
  if (o.length === 1) {
    const C = i.find(({ layer: P }) => P.id === o[0]), M = C ? ms(i, C.parent) : null;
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
    const P = ms(i, M);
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
  const x = c.x + e, w = x + c.width, N = h.filter((C) => C.right <= x + s).sort((C, M) => M.right - C.right)[0], j = h.filter((C) => C.left >= w - s).sort((C, M) => C.left - M.left)[0];
  if (N && j) {
    const M = N.right + (j.left - N.right - c.width) / 2 - x;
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
function Bs() {
  if (!y.document) return [];
  const e = Ue(ze(y.document));
  return e.flatMap(({ layer: t, parent: n }) => {
    if (!y.selection.includes(t.id)) return [];
    const o = ms(e, n);
    return o ? [{
      layer: t,
      x: t.transform.x + o.x,
      y: t.transform.y + o.y,
      width: t.transform.width,
      height: t.transform.height
    }] : [];
  });
}
function KC(e = Bs()) {
  if (e.length === 0) return null;
  if (e.length === 1) {
    const t = e[0];
    return { x: t.x, y: t.y, width: t.width, height: t.height };
  }
  return nd(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function Lg(e = Bs()) {
  return e.length === 0 ? null : nd(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function jd(e) {
  const t = e.getBoundingClientRect();
  return { left: t.left, top: t.top, width: t.width, height: t.height };
}
function kr() {
  const e = S.stageViewport.getBoundingClientRect();
  return {
    left: e.left + S.stageViewport.clientLeft,
    top: e.top + S.stageViewport.clientTop,
    width: S.stageViewport.clientWidth,
    height: S.stageViewport.clientHeight
  };
}
function GC() {
  const e = kr();
  return { x: e.left + e.width / 2, y: e.top + e.height / 2 };
}
function zg() {
  if (!y.document) return;
  ud.reposition(), S.stageViewport.classList.add("has-canvas"), S.stageViewport.classList.toggle("at-fit", y.zoom === null), S.stage.classList.add("has-canvas");
  const e = Os(), t = od(y.document.canvas, y.zoom ?? $s(e)), n = kr();
  Zc = { width: n.width, height: n.height };
  const o = Em(n, e, xg, window.devicePixelRatio || 1), r = mg(o, hg(t));
  gd = { insets: e, margins: r, pasteboard: o }, md = t.scale, Qr = t, Lo = { x: e.left + r.left, y: e.top + r.top }, S.canvas.style.width = `${t.width}px`, S.canvas.style.height = `${t.height}px`, S.canvas.style.margin = `${r.top}px ${r.right}px ${r.bottom}px ${r.left}px`, S.canvas.style.setProperty("--canvas-scale", String(t.scale)), S.stage.style.width = `${e.left + r.left + t.width + r.right + e.right}px`, S.stage.style.height = `${e.top + r.top + t.height + r.bottom + e.bottom}px`, wC(t);
}
function YC() {
  S.stageViewport.classList.remove("has-canvas", "at-fit"), S.stage.classList.remove("has-canvas"), S.stage.style.width = "", S.stage.style.height = "", S.canvas.style.margin = "";
}
let xc = null;
function XC() {
  const e = window.devicePixelRatio || 1;
  if (xc?.density !== e) {
    const t = document.createElement("div");
    t.className = "stage-scroll-probe", t.style.cssText = "position:absolute;top:0;left:0;width:100px;height:100px;overflow:scroll;visibility:hidden;contain:strict", document.body.append(t), xc = { density: e, x: t.offsetWidth - t.clientWidth, y: t.offsetHeight - t.clientHeight }, t.remove();
  }
  return xc;
}
function JC() {
  if (!y.document) return { x: 0, y: 0 };
  const e = Os(), t = od(y.document.canvas, y.zoom ?? $s(e));
  return {
    x: e.left + (S.stageViewport.clientWidth - e.left - e.right - t.width) / 2,
    y: e.top + (S.stageViewport.clientHeight - e.top - e.bottom - t.height) / 2
  };
}
function Sd(e) {
  const t = window.devicePixelRatio || 1, n = (o) => Math.round(o * t) / t;
  S.stageViewport.scrollLeft = n(Lo.x - e.x), S.stageViewport.scrollTop = n(Lo.y - e.y), Pn = { left: S.stageViewport.scrollLeft, top: S.stageViewport.scrollTop }, Ds(!0);
}
function Vs() {
  if (!y.document || !Pn) return !1;
  const e = S.stageViewport.scrollLeft, t = S.stageViewport.scrollTop;
  return Math.abs(e - Pn.left) < 0.75 && Math.abs(t - Pn.top) < 0.75 ? !1 : (Pn = { left: e, top: t }, y.pan = { x: Lo.x - e, y: Lo.y - t }, !0);
}
function kd(e) {
  const t = e === null ? u("canvas.zoomFit") : `${xe(Math.round(e * 100))}%`;
  S.zoomValue.textContent !== t && (S.zoomValue.textContent = t);
}
function Cr() {
  y.document && (yn(), Vs(), zg(), Sd(y.pan ?? JC()), kd(y.zoom), S.zoomValue.title = y.zoom === null ? u("canvas.zoomFitPercent", { percent: xe(Math.round($s() * 100)) }) : u("canvas.zoomResetFit"), Ds());
}
function Bi() {
  !y.document || S.canvas.hidden || (y.zoom === null && (y.pan = null), Cr(), qn());
}
function Og() {
  $n !== 0 && window.cancelAnimationFrame($n), $n = 0, bt = null, S.canvas.style.transform = "", S.canvas.classList.remove("camera-moving"), window.clearTimeout(co), co = 0, zs.clearWaiting(), En.clearWaiting(), Qc = null, Pn = null, gd = null, Qr = null, kt.layout(null), an();
}
function qn() {
  window.clearTimeout(co), co = window.setTimeout(() => {
    co = 0, yn(), TC(), Ds(), an();
  }, kC), an();
}
function Vi() {
  if (!y.document || S.canvas.hidden) return null;
  const e = bt;
  if (e) {
    if (e.stale) {
      const o = S.canvas.getBoundingClientRect();
      e.left = o.left - e.painted.x, e.top = o.top - e.painted.y, e.view = kr(), e.stale = !1;
    }
    return e;
  }
  const t = jd(S.canvas);
  if (t.width <= 0 || t.height <= 0) return null;
  const n = Fs();
  return bt = {
    left: t.left,
    top: t.top,
    width: t.width,
    height: t.height,
    view: kr(),
    from: n,
    zoom: n,
    x: 0,
    y: 0,
    painted: { x: 0, y: 0 },
    zoomed: !1,
    stale: !1
  }, S.canvas.classList.add("camera-moving"), bt;
}
function $g(e) {
  const t = gd;
  if (!t || !y.document) return;
  const n = e.zoomed ? od(y.document.canvas, e.zoom) : { width: e.width, height: e.height };
  let o = e.view, r = t.margins;
  if (e.zoomed && y.zoom === null) {
    const c = XC();
    o = { ...o, width: Math.max(1, o.width - c.x), height: Math.max(1, o.height - c.y) }, r = Em(o, t.insets, xg, window.devicePixelRatio || 1);
  } else e.zoomed && (r = t.pasteboard);
  e.zoomed && "scale" in n && (r = mg(r, hg(n)));
  const s = Wj(o, n, t.insets, r), i = (c, l) => Math.min(l.max, Math.max(l.min, c));
  e.x = i(e.left + e.x, s.left) - e.left, e.y = i(e.top + e.y, s.top) - e.top;
}
function Fg() {
  $n === 0 && ($n = window.requestAnimationFrame(() => {
    $n = 0, ZC();
  }));
}
function ZC() {
  const e = bt;
  e && (S.canvas.style.transform = `translate3d(${e.x}px, ${e.y}px, 0) scale(${e.zoom / e.from})`, e.painted = { x: e.x, y: e.y }, e.zoomed && kd(e.zoom), Ds(!0));
}
function QC(e, t, n) {
  const o = Vi();
  o && (_g(o, o.zoom * e, t, n), Fg(), qn());
}
function _g(e, t, n, o) {
  const r = $a(t), s = r / e.zoom;
  s !== 1 && (e.x = n - e.left - (n - e.left - e.x) * s, e.y = o - e.top - (o - e.top - e.y) * s, e.zoom = r, e.zoomed = !0), $g(e);
}
function e1(e, t) {
  const n = Vi();
  if (!n) {
    S.stageViewport.scrollLeft -= e, S.stageViewport.scrollTop -= t;
    return;
  }
  (e !== 0 || t !== 0) && mC(), n.x += e, n.y += t, $g(n), Fg(), qn();
}
function yn() {
  const e = bt;
  e && (e.stale && Vi(), bt = null, $n !== 0 && window.cancelAnimationFrame($n), $n = 0, S.canvas.style.transform = "", S.canvas.classList.remove("camera-moving"), y.document && (e.zoomed && (y.zoom = e.zoom), y.pan = {
    x: e.left + e.x - e.view.left,
    y: e.top + e.y - e.view.top
  }, zg(), Sd(y.pan), kd(y.zoom), S.zoomValue.title = y.zoom === null ? u("canvas.zoomFitPercent", { percent: xe(Math.round($s() * 100)) }) : u("canvas.zoomResetFit"), an()));
}
function Lr(e, t = GC()) {
  if (!y.document) return;
  if (yn(), e === null) {
    y.zoom = null, y.pan = null, Cr(), qn();
    return;
  }
  const n = Vi();
  n ? (_g(n, e, t.x, t.y), n.zoomed = !0, n.zoom = $a(n.zoom), yn()) : (y.zoom = $a(e), Cr()), qn();
}
function Nr(e) {
  const t = Qt();
  if (!y.document || !t || !dt(e)) return;
  S.overlay.querySelector(".inline-text-editor")?.remove();
  const n = Ue(ze(y.document)), o = n.find(({ layer: l }) => l.id === e.id), r = ms(n, o?.parent ?? null);
  if (!r) return;
  const s = document.createElement("textarea");
  s.className = "inline-text-editor", s.value = e.text, s.setAttribute("aria-label", u("canvas.editText")), s.dataset.i18nAttr = "aria-label:canvas.editText", s.style.left = `${(e.transform.x + r.x) / y.document.canvas.width * 100}%`, s.style.top = `${(e.transform.y + r.y) / y.document.canvas.height * 100}%`, s.style.width = `${e.transform.width / y.document.canvas.width * 100}%`, s.style.height = `${e.transform.height / y.document.canvas.height * 100}%`, s.style.transformOrigin = "center", s.style.transform = `rotate(${e.transform.rotation ?? 0}deg)`, s.style.fontFamily = e.fontFamily, s.style.fontSize = `max(12px, calc(${e.fontSize}px * var(--canvas-scale, 1)))`, s.style.lineHeight = String(e.lineHeight ?? 1.2), s.style.textAlign = e.align ?? "left", s.style.color = oC(e.color) ?? "#000000", S.overlay.append(s), y.editingText = { id: e.id, original: e.text }, s.focus(), s.select();
  let i = !1;
  const c = (l) => {
    if (i) return;
    i = !0;
    const d = s.value;
    s.remove(), y.editingText = null, l && d !== e.text ? ge("edit text", { op: "update", id: e.id, text: d }, void 0, t) : xt();
  };
  s.addEventListener("keydown", (l) => {
    l.key === "Escape" ? (l.preventDefault(), c(!1)) : l.key === "Enter" && (l.ctrlKey || l.metaKey) && (l.preventDefault(), c(!0));
  }), s.addEventListener("blur", () => c(!0));
}
function Cd(e) {
  wl(() => t1(e));
}
function t1(e) {
  for (const r of wc) r();
  wc = [];
  const t = Bs(), n = KC(t);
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
                const h = Qt(), v = await Wf(y.project, e[0].id, d);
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
              } : xm(h, n, f), g = v.x - h.x, b = v.y - h.y;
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
    wc.push(c);
  }
}
let wc = [];
function Un(e) {
  const t = e ?? !ri();
  if (Db(t), !t) return;
  Cd(Kt());
  const o = S.inspector.querySelector(".position-button")?.getBoundingClientRect(), r = S.inspector.getBoundingClientRect().left + 8, s = S.structure.getBoundingClientRect().left, i = (o?.right ?? r + 320) - 320;
  S.positionPopover.style.left = `${Math.max(r, Math.min(s - 332, i))}px`, S.positionPopover.style.top = `${Math.min(window.innerHeight - 520, (o?.bottom ?? 100) + 8)}px`, S.positionPopover.querySelector("[data-canvas-anchor]")?.focus();
}
const Bg = "assemblash-layer-clipboard-v1";
function Ga() {
  if (!y.project || !y.document || y.selection.length === 0) return !1;
  const e = Ue(ze(y.document)), t = new Set(y.selection), n = e.filter(({ layer: o, parent: r }) => t.has(o.id) && (!r || !t.has(r))).map(({ layer: o }) => structuredClone(o));
  return sessionStorage.setItem(Bg, JSON.stringify({ project: y.project, layers: n })), ye(Ke("editor.copiedLayers", n.length)), n.length > 0;
}
function Vg() {
  if (!y.project) return null;
  try {
    const e = JSON.parse(sessionStorage.getItem(Bg) ?? "null");
    return e?.project === y.project && Array.isArray(e.layers) ? e.layers : null;
  } catch {
    return null;
  }
}
function Hg() {
  const e = Vg();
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
function vs(e = "delete selection") {
  const t = Kt();
  t.length === 0 || t.some((n) => !dt(n)) || Et(e, t.map((n) => ({ op: "delete", id: n.id })));
}
function sa(e) {
  if (!y.document || y.selection.length !== 1) return;
  const t = y.selection[0], n = Ue(ze(y.document)), o = n.find(({ layer: d }) => d.id === t);
  if (!o || !dt(o.layer)) return;
  const r = o.parent ? n.find(({ layer: d }) => d.id === o.parent)?.layer : null, s = r?.type === "group" ? r.children ?? [] : ze(y.document), i = s.findIndex((d) => d.id === t);
  let c = i;
  if (e === "front" && (c = s.length - 1), e === "forward" && (c = Math.min(s.length - 1, i + 1)), e === "backward" && (c = Math.max(0, i - 1)), e === "back" && (c = 0), c === i) return;
  const l = o.parent ? { at: "in", parent: o.parent, index: c } : { at: "root", index: c };
  ge(`send ${e}`, { op: "reorder", id: t, to: l });
}
function bs(e, t) {
  Dt.open(Nd(Kt()), e, t);
}
function Nd(e) {
  const t = e.length > 0 && e.every(dt), n = e.length === 1 ? e[0] : null, o = [], r = (c, l, d, f = !1) => {
    o.push({ kind: "item", key: c, icon: l, disabled: f, run: d });
  }, s = () => {
    o.push({ kind: "separator" });
  };
  n?.type === "text" && (r("context.editText", "ph-pencil-simple", () => Nr(n), !t), s()), r("context.cut", "ph-scissors", () => {
    Ga() && vs("cut layers");
  }, !t), r("context.copy", "ph-copy", () => {
    Ga();
  }, e.length === 0), r("context.paste", "ph-clipboard-text", Hg, !Vg()), r("context.duplicate", "ph-copy-simple", () => {
    Et("duplicate", e.map((c) => ({ op: "duplicate", id: c.id })));
  }, !t), r("context.delete", "ph-trash", () => vs(), !t), s(), r("context.bringFront", "ph-arrow-line-up", () => sa("front"), !n || !t), r("context.bringForward", "ph-arrow-up", () => sa("forward"), !n || !t), r("context.sendBackward", "ph-arrow-down", () => sa("backward"), !n || !t), r("context.sendBack", "ph-arrow-line-down", () => sa("back"), !n || !t), s(), r("context.group", "ph-stack", () => {
    ge("group", { op: "group", ids: e.map((c) => c.id) });
  }, e.length < 2 || !t), r("context.ungroup", "ph-stack-minus", () => {
    n && ge("ungroup", { op: "ungroup", id: n.id });
  }, n?.type !== "group" || !t);
  const i = e.length > 0 && e.every((c) => c.locked);
  return r(i ? "context.unlock" : "context.lock", i ? "ph-lock-open" : "ph-lock", () => {
    const c = e.filter((l) => !!l.locked === i).map((l) => ({ op: "setLocked", id: l.id, locked: !i }));
    n && c[0] ? ge(i ? "unlock layer" : "lock layer", c[0]) : c.length && Et(i ? "unlock layers" : "lock layers", c);
  }, !e.length || e.some((c) => wr(c, !0) !== null)), r(n?.visible === !1 ? "context.show" : "context.hide", n?.visible === !1 ? "ph-eye" : "ph-eye-slash", () => {
    n && ge(n.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: n.id, visible: n.visible === !1 });
  }, !n || !t), r("context.rename", "ph-pencil-simple", () => {
    if (!n) return;
    xo("layers");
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
  const o = Lg(Bs());
  if (!o) return;
  let r = 0, s = 0;
  e === "left" && (r = -o.x), e === "centerHorizontal" && (r = y.document.canvas.width / 2 - (o.x + o.width / 2)), e === "right" && (r = y.document.canvas.width - (o.x + o.width)), e === "top" && (s = -o.y), e === "centerVertical" && (s = y.document.canvas.height / 2 - (o.y + o.height / 2)), e === "bottom" && (s = y.document.canvas.height - (o.y + o.height)), (r !== 0 || s !== 0) && ge("align layer to canvas", { op: "move", id: t[0].id, dx: r, dy: s });
}
function Ya(e) {
  it(), Ce("open", () => Us(e));
}
const Hs = /* @__PURE__ */ new Map();
let qg = [];
function Hi(e) {
  return e.record.state.document?.name ?? Hs.get(e.id) ?? e.id;
}
const Ug = Z("project-tabs-root"), Ro = new Jm(Ug, () => !Pt.active && og()), n1 = $S({
  images: Ro,
  activate: (e) => {
    ie.active?.id !== e && (it(), Ce("switch tab", () => Us(e)));
  },
  close: (e) => {
    it(), Ce("close tab", () => r1(e));
  },
  move: (e, t) => {
    ie.move(e, t) && (en(), Bn());
  }
}, Ug);
function en() {
  n1.setTabs(ie.all.map((e) => ({
    id: e.id,
    name: Hi(e),
    active: e === ie.active,
    changed: e.changed,
    group: e.group,
    revision: e.record.state.document ? e.record.thumbnailRevision : null
  }))), S.home.setAttribute("aria-pressed", String(ie.active === null));
}
async function o1(e) {
  const n = (await Lb(e)).pages.map((s) => s.project), o = TS(n, ie.all.map((s) => s.id));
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
    for (const s of o.toOpen) r.push([s, await vl(s, $o(s))]);
  } catch (s) {
    for (const [i] of r) await Kf(i).catch(() => !1);
    throw s;
  }
  qs();
  for (const [s, i] of r) {
    const { entry: c } = ie.open(s, () => cd(s));
    c.record.state.document = i, c.record.thumbnailRevision++;
  }
  ie.arrange(o.order), ie.setGroup(e, o.pages), await Er(ie.find(o.pages[0])), Bn(), ye(u("pageSets.opened", { set: e, count: o.pages.length }));
}
let tl = Promise.resolve();
function Wg(e) {
  e.layerQuery = us, e.historySnapshot = cn, e.activeDock = yr, e.addSection = S.addPanel.classList.contains("collapsed") ? null : xs, e.templateDraft = Hn.draft(), e.templateOpen = e.addSection === "add-template-section" && S.openTemplates.hidden, Ng(e);
}
gn.configure({
  status: fd,
  discard: $m,
  canSave: kS,
  failedWrites: () => Wc,
  async save(e, t) {
    const n = await Pt.outcome("save tabs", async () => {
      if (Wc !== t || y.drag || Nt || y.editingText || document.querySelector("[data-scrubbing], [data-unapplied-paint]") || [...br.values()].some((s) => s.pending))
        throw new Error("unfinished edit");
      yn(), Vs(), ie.active && Wg(ie.active.record);
      const o = Kg();
      await tl, await Uf(o);
      const r = rd(await Of());
      if (r.active !== o.active || JSON.stringify(r.projects) !== JSON.stringify(o.projects))
        throw new Error("the workspace did not confirm the open tabs");
      SS({
        identity: e,
        active: o.active,
        home: !ie.active,
        runs: [...br.values()],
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
function Kg() {
  const e = ie.serialize();
  return e.active === null && Ft !== null && ie.has(Ft) && (e.active = Ft), e;
}
function Bn() {
  const e = Kg();
  tl = tl.then(() => Uf(e)).catch((t) => {
    console.error("could not save the open tabs", t);
  });
}
function qs() {
  v1();
  const e = ie.active;
  if (!e) return;
  const t = e.record;
  it(), yn(), Vs(), Og(), Wg(t), y.drag = null, Dt.close(), Un(!1), $t(), Gg(), ya++, Jc++, el++, Zn.clear();
}
function Gg() {
  Ha(null), xa = null, delete S.canvasImage.dataset.previewName, Va = null, _n = null, Sr();
}
function Io(e) {
  ie.activate(e?.id ?? null), e && (hl(e.id), dn.snapshot().visible && (dn.hide(), xs === "add-fonts-section" && xn()), S.canvasEmpty.hidden = !0), Ft = null;
  const t = e?.record;
  if (y = t?.state ?? id(null), Um(y.document), Hf(y.project, y.document), us = t?.layerQuery ?? "", cn = t?.historySnapshot ?? null, yr = t?.activeDock ?? "layers", t && !gf) {
    gf = !0;
    const n = qr("view");
    if ((n === "history" || n === "activity" || n === "properties") && (yr = n), !Xt()) {
      const o = qr("drawer");
      o === "closed" ? t.addSection = null : o && ys.some(([r]) => r === o) && (t.addSection = o);
    }
    S.structure.classList.toggle("dock-closed", qr("dock") === "closed"), S.dockToggle.setAttribute("aria-expanded", String(Ui())), ol = qr("panels") === "hidden";
  }
  if (qo(), vo.setCurrentProject(e?.id ?? null), t && t.addSection !== void 0) {
    if (t.addSection === null) xn();
    else if (t.addSection !== xs || S.addPanel.classList.contains("collapsed")) {
      const n = ys.find(([o]) => o === t.addSection);
      n && zr(n[0], n[2]);
    }
  }
  en();
}
async function Us(e) {
  const t = ie.active, n = Ft;
  if (e && !ie.has(e) && !Td()) return;
  if (t && t.id === e) {
    y.selection = [], $t(), await nl();
    return;
  }
  if (qs(), e === null) {
    Io(null), ur(), Bn();
    return;
  }
  const o = ie.find(e);
  if (o) {
    await Er(o), Bn();
    return;
  }
  const { entry: r } = ie.open(e, () => cd(e));
  try {
    Io(r), await nl();
  } catch (s) {
    throw ie.close(r.id), Io(null), Ft = n, t && ie.has(t.id) ? await Er(t).catch(() => ur()) : ur(), s;
  }
  en(), Bn();
}
async function Er(e) {
  Io(e);
  const t = e.record;
  if (!y.document) {
    await nl(t.templateDraft);
    return;
  }
  try {
    await Ve();
  } catch (n) {
    throw yo(y.document), n;
  }
  await Hn.projectChanged(t.templateDraft), t.addSection === "add-template-section" && Wi(t.templateOpen), qi(), en(), ye(u("projects.opened", { name: Hi(e) }));
}
async function r1(e) {
  const t = ie.find(e);
  if (!t) return;
  const n = Hi(t), o = ie.active === t;
  o && qs();
  const { next: r } = ie.close(e);
  Ft === e && (Ft = ie.all[0]?.id ?? null), Ro.forget(e), en();
  const s = ml(e);
  o && await jg(), await s, pd(e), await Kf(e), o && (r ? await Er(r) : (Io(null), ur())), Bn(), ye(u("tabs.closed", { name: n }));
}
async function s1(e) {
  const t = ie.find(e);
  if (!t) return;
  const n = ie.active === t;
  n && qs();
  const { next: o } = ie.close(e);
  Ft === e && (Ft = ie.all[0]?.id ?? null), Ro.forget(e), ml(e), pd(e), ai(e, null), n && (o ? await Er(o) : (Io(null), ur())), en(), Bn();
}
async function a1(e, t, n) {
  const o = n ? { projects: n.tabs.map((s) => s.id), active: n.active } : rd(t);
  for (const s of o.projects)
    if (!(ie.has(s) || e && e.size <= eo && !e.has(s)))
      try {
        const i = await vl(s, await $i(s));
        ws(s, et({ project: s, document: i.id }));
        const { entry: c } = ie.open(s, () => cd(s));
        c.record.state.document = i;
        const l = n?.tabs.find((d) => d.id === s && d.document === i.id);
        if (l && n) {
          c.changed = l.changed, c.group = l.group, c.record.state.selection = l.selection, c.record.state.pan = l.pan, c.record.state.zoom = l.zoom === null ? null : $a(l.zoom), c.record.layerQuery = l.layerQuery, c.record.activeDock = l.activeDock, c.record.addSection = l.addSection, c.record.templateOpen = l.templateOpen, c.record.canvasDrafts = new Map(l.pageCanvases ?? []), l.canvas && c.record.canvasDrafts.set(i.id, l.canvas), l.template && (c.record.templateDraft = { ...l.template, values: new Map(l.template.values) });
          for (const d of n.runs)
            d.capture?.project !== s || d.capture.document !== i.id || !Array.isArray(d.rows) || (d.rows = d.rows.map((f) => ({ ...f, key: Hc().key })), br.set(Oi(d.capture), d));
        }
      } catch (i) {
        console.error(`could not restore the tab of ${s}`, i);
      }
  if (ie.size === 0) return;
  const r = ie.find(o.active) ?? ie.all[0];
  try {
    await Er(r);
  } catch (s) {
    Yt("open", s);
  }
  en(), Bn();
}
function qi() {
  S.renameProject.disabled = !y.project, S.duplicateProject.disabled = !y.project, S.deleteProject.disabled = !y.project, S.reload.disabled = !y.project;
}
async function nl(e = null) {
  try {
    await Ve();
  } catch (t) {
    const n = t instanceof Ze ? t.details : null, o = n && typeof n.pid == "number" ? n.pid : null;
    if (!(t instanceof Ze) || t.code !== "projectLocked" || o === null || !y.project)
      throw t;
    const r = Hs.get(y.project) ?? y.project;
    if (!window.confirm(u("projects.recoverLockConfirm", { pid: o, tab: r }))) throw t;
    await jb(y.project, o), await Ve(), ye(u("projects.recovered"));
  }
  if (await Hn.projectChanged(e), qi(), en(), ye(u("projects.opened", { name: y.document?.name ?? y.project ?? "" })), y.project)
    try {
      const t = await Sb(y.project);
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
    await Ve(), ye(u("projects.refreshed"));
  });
});
S.newProject.addEventListener("click", () => {
  vo.setOpen(!1), ag.open();
});
let Ft = null;
async function Yg() {
  const e = ie.active;
  e && (qs(), Io(null), Ft = e.id, ur());
}
function Ed() {
  if (!ie.active) {
    S.canvasEmpty.scrollTop = 0;
    return;
  }
  it(), Ce("home", Yg);
}
S.home.addEventListener("click", Ed);
Z("home-logo").addEventListener("click", Ed);
S.agents.addEventListener("click", () => {
  Gc.open();
});
const ys = [
  ["add-text-section", "toolbar.textButton", S.addText],
  ["add-shape-section", "toolbar.elementsButton", S.addShape],
  ["add-upload-section", "toolbar.uploadsButton", S.addImage],
  ["add-template-section", "toolbar.templatesButton", S.templatesToggle],
  ["add-fonts-section", "toolbar.fontsButton", S.addFonts]
];
function Xg(e) {
  for (const t of [S.selectTool, S.addText, S.addShape, S.addImage, S.templatesToggle, S.addFonts]) {
    const n = t === e;
    t.classList.toggle("active", n), t.setAttribute("aria-pressed", String(n));
  }
}
let xs = "add-text-section", gf = !1, ol = !1;
function Xt() {
  return window.matchMedia("(max-width: 900px)").matches;
}
function Ui() {
  return Xt() ? S.structure.classList.contains("mobile-open") : !S.structure.classList.contains("dock-closed");
}
function jn(e) {
  e && ho(!1, !1), Xt() ? S.structure.classList.toggle("mobile-open", e) : (S.structure.classList.toggle("dock-closed", !e), y.project && Tr("dock", e ? "open" : "closed")), S.dockToggle.setAttribute("aria-expanded", String(Ui()));
}
function lr() {
  return S.workspace.classList.contains("panels-hidden");
}
function ho(e, t = !0) {
  if (e === lr() || e && S.canvas.hidden) return;
  const n = document.activeElement, o = S.templatesPanel, r = n instanceof HTMLElement && [S.addPanel, S.structure, S.inspector, document.getElementById("selection-tools-root"), S.selectTool.closest(".toolrail"), S.positionPopover, o].some((s) => s?.contains(n));
  S.workspace.classList.toggle("panels-hidden", e), y.project && Tr("panels", e ? "hidden" : "shown"), ab(e), e && (Un(!1), o.classList.contains("open") && (Hn.setOpen(!1), S.openTemplates.hidden = !1), r && (S.canvas.hidden ? S.panelsToggle.getClientRects().length > 0 ? S.panelsToggle : S.home : S.canvas).focus()), t && ye(e ? u("panels.hiddenStatus", { keys: _f("panels.toggle") }) : u("panels.shownStatus"));
}
let es = null;
function zr(e = "add-text-section", t = S.addText) {
  ho(!1, !1), xs = e, y.project && !Xt() && Tr("drawer", e), xr.setVisible(e === "add-fonts-section");
  const n = document.activeElement;
  n instanceof HTMLButtonElement && !S.addPanel.contains(n) ? es = n : (S.addPanel.classList.contains("collapsed") || !es) && (es = t), S.addPanel.classList.remove("collapsed"), Xt() && jn(!1);
  const o = ys.find(([r]) => r === e)?.[1] ?? "toolbar.textButton";
  S.addPanelTitle.dataset.i18n = o, S.addPanelTitle.textContent = u(o);
  for (const [r] of ys) {
    const s = document.getElementById(r);
    s && (s.hidden = r !== e);
  }
  Wi(e === "add-template-section"), S.addPanel.scrollTop = 0, Xg(t);
}
function Wi(e = !0) {
  const t = e && Hn.isVisible();
  Hn.setOpen(t), S.openTemplates.hidden = t;
}
function xn() {
  y.project && !Xt() && Tr("drawer", "closed"), xr.setVisible(!1), S.addPanel.classList.add("collapsed"), Xg(S.selectTool);
}
function i1() {
  const e = es;
  xn(), es = null, e && e.isConnected && e.getClientRects().length > 0 ? e.focus() : S.canvas.hidden || S.canvas.focus();
}
S.addPanelClose.addEventListener("click", xn);
S.addText.addEventListener("click", () => zr("add-text-section", S.addText));
S.addShape.addEventListener("click", () => zr("add-shape-section", S.addShape));
S.addImage.addEventListener("click", () => zr("add-upload-section", S.addImage));
S.templatesToggle.addEventListener("click", () => zr("add-template-section", S.templatesToggle));
S.addFonts.addEventListener("click", () => {
  Ce("fonts", () => zo());
});
async function zo(e = !1) {
  zr("add-fonts-section", S.addFonts), await xr.reload(), e && xr.focusInstall();
}
async function c1(e) {
  try {
    return ((await If()).packs.mono ?? []).find((n) => e.includes(n));
  } catch {
    return;
  }
}
async function l1(e, t) {
  const n = await Wb(), o = (e === "caption" ? await c1(n) : void 0) ?? n[0];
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
  ye(u("editor.addedText", { preset: u(d) })), await Ve();
  const f = ps();
  f?.type === "text" && Nr(f);
}
async function d1(e, t, n) {
  const o = {
    rect: { width: 320, height: 240 },
    ellipse: { width: 320, height: 240 },
    line: { width: 400, height: 24 }
  }[e], r = {
    x: Math.round((n.canvas.width - o.width) / 2),
    y: Math.round((n.canvas.height - o.height) / 2),
    width: o.width,
    height: o.height
  }, s = e === "line" ? { stroke: { color: tg, width: ng } } : { fill: ld }, i = e === "rect" ? { kind: "rect", cornerRadius: 0 } : { kind: e }, l = (await mo(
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
  ye(u("editor.addedShape", { kind: u(d) })), await Ve();
}
async function u1(e, t) {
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
      fill: ld
    },
    Ie(n)
  )).created?.[0];
  c && (y.selection = [c]), ye(u("editor.addedPath")), await Ve();
}
S.addPanel.addEventListener("click", (e) => {
  const t = e.target, o = t.closest("[data-text-preset]")?.dataset.textPreset, r = Qt();
  o && Ce(`add ${o}`, () => l1(o, r));
  const s = t.closest("[data-shape]")?.dataset.shape;
  (s === "rect" || s === "ellipse" || s === "line") && Ms(`add ${s}`, (i, c) => d1(s, i, c)), s === "path" && r && Rs("editor.addPathTitle", "editor.pathDataLabel", "editor.addPathButton", (i) => {
    Ce("add path", () => u1(i, r));
  });
});
S.undo.addEventListener("click", () => {
  Ce("undo", () => Jg("undo", Yf));
});
S.redo.addEventListener("click", () => {
  Ce("redo", () => Jg("redo", Xb));
});
async function Jg(e, t) {
  const n = y.project;
  if (!n) return;
  const o = fn(), r = zn(), s = await t(n);
  if (await $i(n), y.project !== n) return;
  const i = ot.get(n)?.root, c = i && r ? zb(i, o, fn(), r, s.pageId ?? null) : null;
  if (c?.list) {
    await Ve(c.page), ye(u(e === "undo" ? "status.undoPagesDone" : "status.redoPagesDone"));
    return;
  }
  ye(u(e === "undo" ? "status.undoDone" : "status.redoDone", { version: s.version })), c && c.page !== r ? await hd(c.page) : await Ve();
}
S.exportButton.addEventListener("click", () => sg.open());
Ob((e) => rl(
  e,
  e.type === "image/svg+xml" || e.name.toLowerCase().endsWith(".svg") ? "svg" : "image"
));
$b(f1);
function f1(e) {
  Ms("add asset", async (t, n) => {
    const { width: o, height: r } = ym(e, n.canvas), s = {
      x: Math.round((n.canvas.width - o) / 2),
      y: Math.round((n.canvas.height - r) / 2),
      width: o,
      height: r
    }, i = e.mediaType === "image/svg+xml" ? { op: "create", position: { at: "root" }, transform: s, type: "svg", asset: e.id } : { op: "create", position: { at: "root" }, transform: s, type: "image", asset: e.id, fit: "contain" }, c = await mo(t.project, et(t), i, Ie(n));
    c.created?.length && (y.selection = c.created), ye(u("uploads.addedVersion", { name: Jb(e), version: c.version })), await Ve();
  });
}
function Zg(e, t) {
  return new Promise((n, o) => {
    Pt.enqueue({
      label: e,
      coalesceKey: null,
      run: async () => {
        try {
          await t(), n();
        } catch (r) {
          const s = r instanceof Ze ? r.code === "malformedRequest" ? r.message : As(r) : String(r);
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
  rg.insert((t) => Zg("insert generated layer", async () => {
    const n = bo(e), o = await Fb(e.project, et(e), t, Ie(n));
    y.selection = [o.layer], ye(u("generated.addedVersion", { version: o.version })), await Ve();
  }));
});
function rl(e, t, n) {
  e && Ms(t === "svg" ? "add vector" : "add image", async (o, r) => {
    S.uploadFeedback.textContent = u("uploads.uploading", { name: e.name });
    try {
      const s = await ni(o.project, et(o), e), i = s.asset.mediaType === "image/svg+xml" || t === "svg", { width: c, height: l } = ym(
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
      h.created?.length && (y.selection = h.created), ye(u("uploads.addedVersion", { name: e.name, version: h.version })), S.uploadFeedback.textContent = u("uploads.added", { name: e.name }), await Ve();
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
    rl(t, t.type === "image/svg+xml" ? "svg" : "image");
    return;
  }
  const o = {
    x: (e.clientX - n.left) / n.width * y.document.canvas.width - 150,
    y: (e.clientY - n.top) / n.height * y.document.canvas.height - 100
  };
  rl(t, t.type === "image/svg+xml" ? "svg" : "image", o);
});
function xo(e) {
  yr = e, y.project && Tr("view", e), _t();
}
S.historyShortcut.addEventListener("click", () => xo("history"));
S.dockToggle.addEventListener("click", () => {
  const e = !Ui();
  jn(e), e && (Xt() && xn(), S.layersTab.focus());
});
S.selectTool.addEventListener("click", () => {
  y.document && (xn(), Hn.setOpen(!1), Xt() && jn(!1), S.canvas.focus());
});
S.positionClose.addEventListener("click", () => Un(!1));
S.positionPopover.addEventListener("click", (e) => {
  const t = e.target.closest(
    "[data-canvas-anchor], [data-layout]"
  ), n = t?.dataset.canvasAnchor;
  if (n && !t.disabled && y.selection.length > 0 && y.document) {
    const i = Bs(), c = Lg(i);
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
    Un(!1), HC(`place layer ${t.title.toLowerCase()}`, f);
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
  ri() && !S.positionPopover.contains(t) && !S.inspector.contains(t) && Un(!1), Dt.isOpen() && !S.contextMenu.contains(t) && Dt.close();
});
S.openTemplates.addEventListener("click", () => {
  if (!Hn.isVisible()) {
    ye(u("editor.noSlotsHint")), xn(), xo("properties"), jn(!0);
    return;
  }
  Wi(!0), S.templatesPanel.scrollIntoView({ block: "nearest" });
});
S.templatesClose.addEventListener("click", () => Wi(!1));
S.zoomOut.addEventListener("click", () => Lr(Fs() / 1.2));
S.zoomIn.addEventListener("click", () => Lr(Fs() * 1.2));
S.zoomValue.addEventListener("click", () => Lr(null));
S.zoom100.addEventListener("click", () => Lr(1));
S.zoomFit.addEventListener("click", () => Lr(null));
S.panelsToggle.addEventListener("click", () => ho(!lr()));
S.editCanvas.addEventListener("click", () => {
  Dt.close(), y.selection = [], _t(), xt(), yt(), xo("properties"), ho(!1, !1), jn(!0);
});
S.stageViewport.addEventListener("wheel", (e) => {
  if (!(e.ctrlKey || e.metaKey) || (e.preventDefault(), y.drag || S.overlay.querySelector(".selection-marquee"))) return;
  const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? e.deltaY * 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? e.deltaY * S.stageViewport.clientHeight : e.deltaY, n = Math.exp(-t * Math.log(1.1) / 100);
  QC(n, e.clientX, e.clientY);
}, { passive: !1 });
S.stageViewport.addEventListener("scroll", () => {
  !y.document || S.canvas.hidden || !Vs() || (bt && (bt.stale = !0), qn(), bt || Ds(!0));
}, { passive: !0 });
function Qg() {
  S.structure.classList.remove("mobile-open"), Xt() && (xr.setVisible(!1), S.addPanel.classList.add("collapsed")), S.dockToggle.setAttribute("aria-expanded", String(Ui()));
}
const p1 = new MutationObserver(Bi);
for (const e of [S.workspace, S.addPanel, S.structure])
  p1.observe(e, { attributes: !0, attributeFilter: ["class"] });
const jc = S.statusChromeRoot.querySelector(".notice-stack");
jc && new ResizeObserver(() => {
  const e = jc.offsetHeight;
  S.workspace.style.setProperty("--notice-height", `${e}px`), S.workspace.toggleAttribute("data-notice", e > 0), Bi();
}).observe(jc);
window.addEventListener("resize", () => {
  Bi(), Qg();
});
const h1 = new ResizeObserver(Bi);
h1.observe(S.stageViewport);
Qg();
let Pr = !1, or = null, Pd = !1, ev = !1, dr = null;
window.addEventListener("keydown", (e) => {
  ["Shift", "Control", "Alt", "Meta"].includes(e.key) || (Pd = !0);
}, { capture: !0 });
window.addEventListener("pointerdown", () => {
  Pd = !1;
}, { capture: !0 });
window.addEventListener("focusin", () => {
  ev = Pd;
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
function m1() {
  if (!dr) return !1;
  const e = document.elementFromPoint(dr.x, dr.y);
  return e !== null && S.stageViewport.contains(e);
}
function g1(e) {
  e.pointerType !== "touch" && (dr = { x: e.clientX, y: e.clientY }), !(!y.document || S.canvas.hidden) && (Xa(e.target) || (S.canvas.dataset.pointerFocus = "", document.activeElement !== S.canvas && S.canvas.focus({ preventScroll: !0 })));
}
window.addEventListener("keyup", (e) => {
  Dg(e) || e.code === "Space" && (Pr && e.preventDefault(), Pr = !1, S.stageViewport.classList.remove("pan-ready"));
});
window.addEventListener("blur", () => {
  Pr = !1, S.stageViewport.classList.remove("pan-ready"), or?.();
});
S.stageViewport.addEventListener("pointerdown", (e) => {
  if (g1(e), e.button !== 1 && !(Pr && e.button === 0)) {
    yn();
    return;
  }
  e.preventDefault(), e.stopPropagation(), or?.();
  let t = { x: e.clientX, y: e.clientY };
  S.stageViewport.classList.add("panning");
  const n = (s) => {
    s.pointerId === e.pointerId && (e1(s.clientX - t.x, s.clientY - t.y), t = { x: s.clientX, y: s.clientY });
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
const v1 = Oj(
  S.stage,
  S.overlay,
  () => !!(y.document && !y.drag && !Nt && !y.editingText && !Pr && !or && !Dt.isOpen() && !ri()),
  (e, t) => {
    !e.length && !y.selection.length || (y.selection = t ? [.../* @__PURE__ */ new Set([...y.selection, ...e])] : e, _t(), yt(), xt());
  }
), b1 = 'button, a[href], summary, [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="tab"], [role="treeitem"]', tv = 'dialog, [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]';
function y1(e) {
  if (!y.document || S.canvas.hidden || y.editingText || lt.isOpen() || Dt.isOpen()) return !1;
  const t = e instanceof Element ? e : null;
  return !t || t === document.body || t === document.documentElement ? !0 : Xa(t) || t.closest(tv) ? !1 : t === S.canvas || !ev && m1() ? !0 : S.stageViewport.contains(t) && !t.closest(b1);
}
function Xa(e) {
  const t = e;
  return t ? t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable : !1;
}
function nv() {
  if (y.drag || Nt || y.editingText || lt.isOpen() || cr.isOpen()) return;
  const e = [], t = (s, i, c, l = "commands.actions") => {
    const d = Df.find((f) => f.label === s);
    e.push({
      id: s,
      label: u(s),
      group: u(l),
      icon: i,
      run: c,
      hint: d ? _f(d.id) : void 0
    });
  };
  t("projects.newButton", "ph-plus", () => S.newProject.click()), t("settings.openButton", "ph-gear-six", () => S.settings.click()), t("shortcuts.title", "ph-keyboard", cr.shortcuts), t("agents.dialogTitle", "ph-plugs-connected", () => S.agents.click()), t("fonts.openTools", "ph-text-aa", () => {
    Ce("fonts", () => zo());
  });
  const n = y.document;
  if (n) {
    t("home.button", "ph-house", Ed), t("export.openButton", "ph-export", () => S.exportButton.click()), t("projects.reloadButton", "ph-arrows-clockwise", () => S.reload.click()), S.undo.disabled || t("history.undo", "ph-arrow-counter-clockwise", () => S.undo.click()), S.redo.disabled || t("history.redo", "ph-arrow-clockwise", () => S.redo.click()), t("shortcuts.panelsToggle", "ph-sidebar", () => S.panelsToggle.click()), t("editor.canvasSizeBackground", "ph-frame-corners", () => S.editCanvas.click());
    for (const [s, i] of [
      ["properties", "properties.tab"],
      ["layers", "layers.tab"],
      ["history", "history.tab"],
      ["activity", "activity.tab"]
    ])
      t(i, "ph-sidebar-simple", () => {
        Xt() && xn(), jn(!0), xo(s);
      });
    for (const [, s, i] of ys)
      i !== S.addFonts && t(s, "ph-plus", () => i.click());
    for (const s of Nd(Kt()))
      s.kind === "item" && !s.disabled && t(s.key, s.icon, s.run, "editor.selectionTools");
    t("canvas.zoomFitButton", "ph-corners-out", () => S.zoomFit.click(), "canvas.zoomLabel");
    for (const s of [25, 50, 100, 200, 400, 800])
      e.push({
        id: `zoom-${s}`,
        group: u("canvas.zoomLabel"),
        label: `${s}%`,
        icon: "ph-magnifying-glass",
        run: () => Lr(s / 100)
      });
  }
  for (const s of ie.all)
    e.push({
      id: `tab-${s.id}`,
      group: u("commands.open"),
      label: Hi(s),
      icon: "ph-tabs",
      keywords: s.id,
      run: () => {
        s !== ie.active && Ya(s.id);
      }
    });
  for (const s of qg) {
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
      run: () => Rd(s.id, i)
    });
  }
  if (n)
    for (const [s, { layer: i }] of Ue(ze(n)).entries())
      e.push({
        id: `layer-${i.id}`,
        group: u("layers.tab"),
        icon: "ph-stack",
        label: cv(i, s),
        keywords: i.type === "text" ? i.text.slice(0, 160) : i.type,
        run: () => {
          y.document?.id === n.id && lv(i.id);
        }
      });
  const o = ps(), r = o?.type === "text" && dt(o);
  for (const s of oo.families)
    e.push({
      id: `font-${s}`,
      group: u(r ? "commands.font" : "commands.browseFont"),
      label: s,
      icon: "ph-text-aa",
      run: () => {
        r && o === ps() && dt(o) ? o.fontFamily !== s && ge("change font", { op: "update", id: o.id, fontFamily: s }) : Ce("fonts", async () => {
          await zo();
          const i = document.querySelector(`#font-list [data-family="${CSS.escape(s)}"]`);
          i && (i.tabIndex = -1, i.focus());
        });
      }
    });
  Dt.close(), Un(!1), cr.open(e);
}
Z("command-palette").addEventListener("click", nv);
window.addEventListener("keydown", (e) => {
  if (cr.isOpen() || gn.busy() || e.isComposing || e.defaultPrevented) return;
  const t = (d) => Bd(d, e).length > 0, n = e.target instanceof Element && e.target.closest(tv);
  if (!n && !lt.isOpen() && !y.editingText && !y.drag && !Nt && (t("commands") || t("shortcuts") && !Xa(e.target))) {
    e.preventDefault(), t("commands") ? nv() : cr.shortcuts();
    return;
  }
  if (!y.project && e.key !== "Escape" || n && !lt.isOpen() && !Dt.isOpen() || Dg(e)) return;
  if (e.key === "Escape" && Nt) {
    e.preventDefault(), it();
    return;
  }
  const o = Bd("panels.toggle", e);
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
    if (!y1(e.target)) return;
    Pr = !0, S.stageViewport.classList.add("pan-ready"), e.preventDefault();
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
    e.preventDefault(), Kt().every(dt) && Ga() && vs("cut layers");
    return;
  }
  if (t("paste")) {
    e.preventDefault(), Hg();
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
    bs(d.left + d.width / 2, d.top + d.height / 2);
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
      e.preventDefault(), i1();
      return;
    }
    y.selection = [], Dt.close(), Un(!1), _t(), xt(), yt();
    return;
  }
  const r = ps(), s = Kt();
  if (t("edit") && r?.type === "text" && dt(r)) {
    e.preventDefault(), Nr(r);
    return;
  }
  if (s.length === 0 || s.some((d) => !dt(d))) return;
  if (t("delete")) {
    e.preventDefault(), vs();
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
  it(), ho(!1, !1), pl(null), S.canvas.hidden = !0, S.canvasControlsRoot.hidden = !0, S.canvasHints.hidden = !0, Og(), YC(), Gg(), xs === "add-fonts-section" && xn(), Hn.setOpen(!1), S.canvasEmpty.hidden = !1, dn.show(), qi(), S.undo.disabled = !0, S.redo.disabled = !0, S.version.textContent = "–", _t(), xt(), yt();
}
function Td() {
  return ie.size < vr ? !0 : (ye(u("home.tabLimit", { max: vr }), "error"), !1);
}
async function ov(e) {
  try {
    return await Ki(e), !0;
  } catch (t) {
    const n = t instanceof Ze ? As(t) : String(t);
    return ye(u("home.createdClosed", { id: e, error: n }), "error"), dn.refresh(), !1;
  }
}
async function rv(e, t) {
  try {
    await Promise.all([Jr.pause(e), Ro.pause(e), ml(e), jg()]);
    const n = await t();
    return Jr.forget(e), Ro.forget(e), dn.forget(e), Hs.delete(e), n;
  } catch (n) {
    throw hl(e), Jr.resume(e), Ro.resume(e), n;
  }
}
function sv(e, t) {
  Rs("projects.renameTitle", "common.name", "projects.rename", (n) => {
    Ce("rename project", async () => {
      const o = await rv(e, () => Kb(e, n));
      ye(u("projects.renamed", { oldName: t ?? e, newName: n }));
      const r = ie.find(e);
      r && ie.rename(e, o.project) && (r.record.state.project = o.project, yC(e, o.project), pd(e), ai(e, null), Ft === e && (Ft = o.project), hl(o.project), Bn()), await Ki(), r && ie.active === r && (vo.setCurrentProject(o.project), await Ve()), en();
    });
  });
}
function Rd(e, t) {
  Rs("projects.duplicateTitle", "common.name", "projects.duplicate", (n) => {
    Ce("copy project", async () => {
      if (!Td()) return;
      const o = await _b(e, n);
      await ov(o.id) && ye(u("projects.duplicated", { name: t ?? e, newName: o.id }));
    });
  });
}
function av(e, t) {
  const n = t && t !== e ? `${t} (${e})` : e, o = u("projects.deleteConfirm", { name: n });
  window.confirm(o) && Ce("delete project", async () => {
    await rv(e, () => Zb(e)), await s1(e), ye(u("projects.deleted", { name: n })), await Ki();
  });
}
S.renameProject.addEventListener("click", () => {
  const e = y.project;
  e && (lt.isOpen() && lt.close(), sv(e, y.document?.name ?? null));
});
S.duplicateProject.addEventListener("click", () => {
  const e = y.project;
  e && (lt.isOpen() && lt.close(), Rd(e, y.document?.name ?? null));
});
S.deleteProject.addEventListener("click", () => {
  const e = y.project;
  e && (lt.isOpen() && lt.close(), av(e, y.document?.name ?? null));
});
function Ja(e = eo + 1) {
  return oi("", e, { sort: "modified" });
}
async function iv() {
  try {
    vo.setPageSets(await Cb());
  } catch (e) {
    console.error("could not read the page sets", e);
  }
}
async function Ki(e, t = !1) {
  e && (S.search.value = "");
  const n = S.search.value.trim(), o = await (n ? oi(n) : Ja());
  Id(o.projects, n, o.unreadable), t || (iv(), e ? await Us(e) : await dn.refresh(n ? void 0 : o));
}
function Id(e, t, n = []) {
  dv = ad({ projects: [...e], unreadable: [...n] }), t || (qg = e);
  for (const o of e) o.name && Hs.set(o.id, o.name);
  vo.setProjects(e, t, y.project, n);
}
let Za = [], Rn = [], Ws = !1, ja = 0, Sa = !1;
function cv(e, t) {
  if (e.name) return e.name;
  const n = dl(e), o = n === "rect" ? "shapes.rectangle" : n === "ellipse" ? "shapes.ellipse" : n === "path" ? "shapes.path" : n === "line" ? "shapes.line" : e.type === "text" ? "toolbar.textButton" : "editor.layerGeneric";
  return `${u(o)} ${xe(t + 1)}`;
}
function vf(e) {
  const t = /* @__PURE__ */ new Map();
  for (const [n, { layer: o }] of Ue(ze(e)).entries())
    t.set(o.id, cv(o, n));
  return t;
}
function qo() {
  const e = y.document, t = /* @__PURE__ */ new Map();
  function n(o) {
    const r = ie.find(o.project)?.record.state.document;
    if (!(!r || r.id !== o.documentId))
      return t.has(r) || t.set(r, vf(r)), t.get(r);
  }
  gb({
    agents: Za,
    polling: Ws,
    workspace: K0(Rn, Hs, e ? void 0 : n),
    project: e && y.project ? G0(Rn, y.project, e.id, cn, vf(e)) : []
  });
}
function sl(e) {
  Za = e, Nc(e.length);
}
async function bf(e) {
  return y.project !== e.project && await Us(e.project), y.project !== e.project ? !1 : !y.document || y.document.id !== e.documentId ? (ye(u("activity.layerMissing"), "error"), !1) : !0;
}
function lv(e) {
  const t = y.document && Bb(y.document, e);
  if (!t) {
    ye(u("activity.layerMissing"), "error");
    return;
  }
  y.selection = [e], xt(), yt(), _t(), Xt() && jn(!1), yn();
  const n = Fs(), o = Os();
  y.pan = {
    x: (S.stageViewport.clientWidth + o.left - o.right) / 2 - (t.x + t.width / 2) * n,
    y: (S.stageViewport.clientHeight + o.top - o.bottom) / 2 - (t.y + t.height / 2) * n
  }, Sd(y.pan), qn(), S.canvas.focus({ preventScroll: !0 });
}
eb({
  open() {
    if (!y.project) {
      Vb();
      return;
    }
    Xt() && xn(), jn(!0), xo("activity"), document.getElementById("activity-tab")?.focus();
  },
  focus(e) {
    Ce("focus layer", async () => {
      !e.canFocus || !e.layerId || !await bf(e) || lv(e.layerId);
    });
  },
  undo(e) {
    Ce("undo agent step", async () => {
      if (!(!e.canUndo || !await bf(e))) {
        try {
          const t = await Yf(e.project, {
            agentTransaction: e.transaction,
            expectedVersion: e.version
          });
          ye(u("status.undoDone", { version: t.version }));
        } catch (t) {
          if (t instanceof Ze && (t.code === "agentStepChanged" || t.code === "versionConflict")) {
            await Ve(), Md(), ye(u("activity.agentStepChanged"), "error");
            return;
          }
          throw t;
        }
        await Ve();
      }
    });
  }
});
async function Md() {
  const e = ++ja, t = Rn, n = Za;
  try {
    const o = await Hb();
    if (e !== ja || o.type !== "snapshot") return;
    n === Za && sl(o.agents);
    const r = Rn;
    Rn = W0(o.activity, t, r);
    for (const { id: s, record: i } of ie.all) {
      const c = Rn.find((l) => l.project === s && l.documentId === i.state.document?.id);
      c && !r.some((l) => l.transaction === c.transaction && l.project === s) && Mn(!1, { project: s, documentId: c.documentId, edit: c });
    }
    qo();
  } catch {
    e === ja && Ws && uv();
  }
}
function x1(e) {
  switch (e.type) {
    case "agents":
      sl(e.agents), Gb(e.agents);
      return;
    case "snapshot":
      ja++, sl(e.agents), Rn = e.activity.slice().reverse(), Mn(Sa), Sa && Zr(), Sa = !0;
      break;
    case "project": {
      const t = e.activity;
      Rn = U0(Rn, t);
      const n = y.project === t.project && lo();
      if (Mn(!1, { project: t.project, documentId: t.documentId, edit: t }), t.project === y.project && y.document && t.documentId !== y.document.id && Zr(), n) return;
      break;
    }
    case "assets":
      Mn(!1, e);
      break;
    case "workspace":
      Zr(), Md(), Mn(!0);
      return;
  }
  qo();
}
let dv = "", yf = !0;
async function uv() {
  if (yf)
    try {
      const { count: e } = await qb();
      (!Sa || Ws) && Nc(e);
    } catch (e) {
      e instanceof Ze && e.code.startsWith("http4") && (yf = !1, Nc(null));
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
function j1() {
  return In instanceof Node && !In.isConnected && (In = null), In !== null;
}
function fv() {
  return document.visibilityState === "visible" && !gn.busy() && !cr.isOpen() && !document.querySelector("[data-scrubbing]") && !y.drag && !Nt && !bt && !y.editingText && !j1() && fs() && !document.body.classList.contains("stopped");
}
function lo() {
  return !Qm && fv();
}
const Lt = /* @__PURE__ */ new Map();
let Ks = !1, al = 0, il, cl = !1, Hr = 0;
function Mn(e, t) {
  if (fs()) {
    if (e)
      for (const { id: n, record: o } of ie.all) {
        const r = o.state.document;
        r && !Lt.has(n) && Lt.set(n, { project: n, documentId: r.id });
      }
    t && ie.has(t.project) && Lt.set(t.project, t), (!t || t.project !== y.project) && (Ks = !0, al++), Gi();
  }
}
function Gi(e = 0) {
  cl || document.visibilityState !== "visible" || !fs() || !Ks && !Lt.size || (window.clearTimeout(il), !e && lo() ? C1() : il = window.setTimeout(() => Gi(), e || 100));
}
document.addEventListener("visibilitychange", () => {
  !y.project && document.visibilityState === "visible" ? Mn(!1) : Gi(), y.project && document.visibilityState === "visible" && Zr();
});
async function S1(e) {
  const { project: t, documentId: n, edit: o } = e, r = ie.find(t), s = r?.record.state.document;
  if (!r || !s || n !== s.id) return;
  const i = r === ie.active, c = i ? cn : r.record.historySnapshot;
  if (o && o.transaction === c?.entries.at(-1)?.transaction && o.version === Ie(s)) return;
  const l = await Pt.outcome(i ? "follow" : "follow tab", async () => {
    const d = await si(t, et({ project: t, document: n }));
    if (ie.find(t) !== r || d.id !== n) return;
    if (!fv() || Pt.size) {
      Lt.get(t) === e && Lt.set(t, { ...e });
      return;
    }
    const f = Ie(s) === Ie(d) && JSON.stringify(s) === JSON.stringify(d);
    if (r === ie.active)
      f ? yg() : yo(d, !0), o?.actor.kind === "agent" && o.version === Ie(d) && cb([...o.created, ...o.changed], o.actor.detail ?? null, f ? s : d);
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
      Ks = !0;
      return;
    }
    if (d instanceof Ze && d.code === "noSuchPage") {
      r === ie.active && Dr(t);
      return;
    }
    throw d;
  }
}
async function k1() {
  const e = al, t = S.search.value.trim(), n = await Ja();
  if (!lo()) return;
  if (dn.refresh(n, !0), !S.projectMenu.parentElement.hasAttribute("data-open")) {
    const s = t ? await oi(t) : n;
    if (!lo() || t !== S.search.value.trim()) return;
    ad(s) !== dv && Id(s.projects, t, s.unreadable);
  }
  let o = n.projects, r = eo + 1;
  for (; o.length === r && ie.all.some((s) => !o.some((i) => i.id === s.id)); )
    if (r *= 2, o = (await Ja(r)).projects, !lo()) return;
  for (const { id: s, record: i } of ie.all) {
    const c = i.state.document, l = o.find((d) => d.id === s);
    c && l && l.documentId === c.id && l.version !== Ie(c) && !Lt.has(s) && Lt.set(s, { project: s, documentId: c.id });
  }
  e === al && (Ks = !1);
}
async function C1() {
  cl = !0;
  try {
    const e = y.project && Lt.get(y.project), t = [...Lt.values()];
    e && t.sort((n, o) => +(o === e) - +(n === e));
    for (const n of t) {
      if (!lo()) break;
      Lt.get(n.project) === n && (await S1(n), Lt.get(n.project) === n && lo() && Lt.delete(n.project));
    }
    Ks && lo() && await k1(), Hr = 0;
  } catch {
    Hr = Math.min(5e3, Hr ? Hr * 2 : 300);
  } finally {
    cl = !1, Gi(Hr);
  }
}
const N1 = Y0({
  receive: x1,
  polling(e) {
    Ws = e, qo(), Zr();
  },
  poll() {
    document.visibilityState === "visible" && (Md(), Mn(!1), y.project && ot.get(y.project) && Dr(y.project));
  }
});
S.shutdown.addEventListener("click", () => {
  window.confirm(u("projects.stopConfirm")) && Ce("stop", async () => {
    await Ub(), N1(), window.clearTimeout(il), S.shutdown.disabled = !0, document.body.classList.add("stopped"), ye(u("app.stopped"));
  });
});
Ce("start", async () => {
  const [e, t] = await Promise.all([eC, Qk]), n = rd(t).projects.length === 0 ? requestAnimationFrame(() => dn.showLoading()) : null, o = await Zk;
  n !== null && cancelAnimationFrame(n), S.shutdown.hidden = !e.canShutdown, jr = Kj(e.version), Z("setting-version").textContent = e.version, Z("setting-executable").textContent = e.executable ?? "—";
  const r = iv();
  uv(), lg();
  const s = "error" in o ? null : o;
  s && Id(s.projects, "", s.unreadable);
  const i = await CS();
  await a1(s ? new Set(s.projects.map((c) => c.id)) : null, t, i?.view), i?.view.home && ie.active && await Yg(), ie.active || (en(), qi(), "error" in o ? dn.showError(o.error) : dn.show(o)), await Promise.all([r, uC]), i ? i.view.tabs.some((c) => ie.find(c.id)?.record.state.document?.id !== c.document) ? ye(u("updates.partial"), "error") : ($m(), ye(
    u(i.rolledBack ? "updates.restored" : "updates.completed", { version: e.version }),
    i.rolledBack ? "error" : "info"
  )) : ye(u("status.ready", { version: e.version }));
});
