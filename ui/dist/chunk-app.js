import { m as af, n as hc, c as Ln, u as We, a as Wa, b as cf, d as Zg, O as va, g as No, F as Qg, e as ev, f as lf, A as df, P as Rt, i as tv, h as Ua, j as el, C as uf, k as ff, l as pf, R as hf, o as mf, s as gf, p as nv, q as ov, r as rv, t as sv, v as av, w as iv, x as cv, y as lv, z as dv, B as uv, D as Nd, E as fv, G as Hi, H as pv, I as hv, J as mv, K as Ed, L as Pd, M as gv, N as ya, Q as He, S as vv, T as Pe, U as mc, V as yv, W as Eo, X as gc, Y as bv, Z as vf, _ as wv, $ as Td, a0 as xv, a1 as jv, a2 as Sv, a3 as yf, a4 as Qs, a5 as bf, a6 as kv, a7 as Ka, a8 as Cv, a9 as Nv, aa as Gr, ab as Ev, ac as wf, ad as Rd, ae as Md, af as xf, ag as $e, ah as Me, ai as Yr, aj as ba, ak as Pv, al as Tv, am as Id, an as Rv, ao as tl, ap as Mv, aq as jf, ar as Hr, as as vc, at as Ga, au as mn, av as Iv, aw as $r, ax as jr, ay as Sf, az as Av, aA as Dv, aB as Lv, aC as Ov, aD as $v, aE as kf, aF as wa, aG as rr, aH as Ya, aI as Ad, aJ as zv, aK as Fv, aL as _v, aM as Bv, aN as Vv, aO as Hv, aP as ro, aQ as qv, aR as Cf, aS as Wv, aT as Nf, aU as nl, aV as Uv, aW as Kv, aX as Gv, aY as Ef, aZ as Yv, a_ as so, a$ as Pf, b0 as ol, b1 as Xv, b2 as Jv, b3 as Zv, b4 as rl, b5 as Tf, b6 as Qv, b7 as ey, b8 as ty, b9 as ny, ba as sl, bb as oy, bc as al, bd as hs, be as ry, bf as sy, bg as Rf, bh as ay, bi as iy, bj as Mf, bk as cy, bl as il, bm as If, bn as ly, bo as dy, bp as cl, bq as uy, br as fy, bs as ll, bt as Xa, bu as py, bv as Af, bw as hy, bx as my, by as gy, bz as Dd, bA as vy, bB as yy, bC as by, bD as wy, bE as xy, bF as jy, bG as Sy, bH as ky, bI as Cy, bJ as Df, bK as Ny, bL as Ey, bM as Py, bN as yc, bO as Ty, bP as Ry, bQ as My, bR as Iy, bS as Ay, bT as Dy, bU as Ld, bV as Ly, bW as Oy, bX as $y } from "./chunk-main.js";
import { K as xa, r as m, M as zy, z as Ja, p as sr, t as jn, N as Fy, O as _y, f as me, u as se, C as Lf, F as Po, Q as dl, j as a, B as oe, a as Ie, c as Oe, x as Be, b as Vt, S as Tt, E as By, i as Mn, V as Za, D as ja, P as $t, v as Of, W as $f, X as Vy, Y as Hy, Z as qy, _ as ul, $ as fl, U as ln, a0 as ao, d as ft, w as kt, g as ot, k as _e, I as _t, a1 as Sa, l as Wy, H as Qa, a2 as Sr, h as zf, a3 as Uy, e as ei, A as cn, R as Uo, a4 as Od, a5 as ea, L as Ff, m as ze, n as Te, T as X, o as te, G as we, a6 as Ky, J as pl } from "./chunk-mantine-root.js";
import { u as Gy, I as Lt, T as $d, S as pe } from "./chunk-Title.js";
import { t as u, formatNumber as be, formatCount as lt, getLocale as kr, setLocale as Yy } from "./i18n.js";
function ka(e, t) {
  return (n) => {
    if (typeof n != "string" || n.trim().length === 0) throw new Error(t);
    return `${e}-${n}`;
  };
}
function Xy(e, t) {
  return e in t ? xa(t[e]) : xa(e);
}
function Jy(e, t) {
  const n = e.map((o) => ({
    value: o,
    px: Xy(o, t)
  }));
  return n.sort((o, r) => o.px - r.px), n;
}
function Xo(e) {
  return typeof e == "object" && e !== null ? "base" in e ? e.base : void 0 : e;
}
function Yn(e, t, n) {
  return t === void 0 && n === void 0 ? e : t !== void 0 && n === void 0 ? Math.max(e, t) : Math.min(t === void 0 && n !== void 0 ? e : Math.max(e, t), n);
}
function Zy(e, t) {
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
function Go(e) {
  const t = m.useRef(e);
  return m.useEffect(() => {
    t.current = e;
  }), m.useMemo(() => ((...n) => t.current?.(...n)), []);
}
function ti(e, t) {
  const { delay: n, flushOnUnmount: o, leading: r, maxWait: s } = typeof t == "number" ? {
    delay: t,
    flushOnUnmount: !1,
    leading: !1,
    maxWait: void 0
  } : t, i = Go(e), c = m.useRef(0), l = m.useRef(0), d = m.useRef(null), f = m.useMemo(() => {
    const p = Object.assign((...h) => {
      window.clearTimeout(c.current), d.current = h;
      const v = p._isFirstCall;
      p._isFirstCall = !1;
      function g() {
        window.clearTimeout(c.current), window.clearTimeout(l.current), c.current = 0, l.current = 0, p._isFirstCall = !0, p._hasPendingCallback = !1;
      }
      function y() {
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
        p.flush = j, p.cancel = k, c.current = window.setTimeout(N, n), y();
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
        c.current = window.setTimeout(k, n), y();
        return;
      }
      p._hasPendingCallback = !0;
      const w = () => {
        c.current !== 0 && (g(), i(...h));
      }, x = () => {
        g();
      };
      p.flush = w, p.cancel = x, c.current = window.setTimeout(w, n), y();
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
function Qy(e, t) {
  return zy("(prefers-color-scheme: dark)", e === "dark", t) ? "dark" : "light";
}
const eb = (e) => (e + 1) % 1e6;
function tb() {
  const [, e] = m.useReducer(eb, 0);
  return e;
}
function nb(e, t, n) {
  const o = m.useEffectEvent(t);
  m.useEffect(() => (window.addEventListener(e, o, n), () => window.removeEventListener(e, o, n)), [e]);
}
function _f(e) {
  return {
    x: Yn(e.x, 0, 1),
    y: Yn(e.y, 0, 1)
  };
}
function Bf(e, t, n = "ltr") {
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
              const A = Yn((j - T.left) / T.width, 0, 1);
              e({
                x: n === "ltr" ? A : 1 - A,
                y: Yn((k - T.top) / T.height, 0, 1)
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
      }, y = (j) => {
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
      return d?.addEventListener("mousedown", y), d?.addEventListener("touchstart", x, { passive: !1 }), i.current = () => {
        h(), cancelAnimationFrame(s.current);
      }, () => {
        d && (d.removeEventListener("mousedown", y), d.removeEventListener("touchstart", x));
      };
    }, [n, e]),
    active: c
  };
}
function ob(e, t) {
  if (!e || !t) return !1;
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n += 1) if (!Zy(e[n], t[n])) return !1;
  return !0;
}
function rb(e) {
  const t = m.useRef([]), n = m.useRef(0);
  return ob(t.current, e) || (t.current = e, n.current += 1), [n.current];
}
function zd(e, t) {
  m.useEffect(e, rb(t));
}
function sb(e, t, n = { autoInvoke: !1 }) {
  const o = m.useRef(null), r = Go(e), s = m.useCallback((...c) => {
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
function ab(e) {
  const t = m.useRef(void 0);
  return m.useEffect(() => {
    t.current = e;
  }, [e]), t.current;
}
function ib() {
  const [e, t] = m.useState(!1);
  return Ja(() => {
    t(typeof window < "u" && !cb() && "EyeDropper" in window);
  }, []), {
    supported: e,
    open: m.useCallback((n = {}) => e ? new window.EyeDropper().open(n) : Promise.resolve(void 0), [e])
  };
}
function cb() {
  return navigator.userAgent.includes("OPR");
}
function lb(e, t, n) {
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
function db() {
  const [e, t] = m.useState(!1);
  return m.useEffect(() => t(!0), []), e;
}
function ub(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function qi(e) {
  return e.current ? e.current.scrollHeight : "auto";
}
function Ca(e) {
  return typeof e == "number" && e > 0;
}
function fb({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const i = {
    height: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, c = m.useEffectEvent(() => o?.()), l = m.useEffectEvent(() => n?.()), d = m.useRef(null), [f, p] = m.useState(r ? {} : i), [h, v] = m.useState(r ? "entered" : "exited"), g = (j) => {
    jn.flushSync(() => p(j));
  }, y = (j) => {
    g((k) => ({
      ...k,
      ...j
    }));
  }, w = (j) => {
    const k = e ?? ub(j);
    return { transition: `height ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, x = m.useRef(0);
  sr(() => {
    x.current += 1;
    const j = x.current, k = () => x.current === j;
    e !== 0 && c(), r ? window.requestAnimationFrame(() => {
      !k() || !d.current || (jn.flushSync(() => v("entering")), y({
        willChange: "height",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !d.current) return;
        const T = qi(d);
        if (!Ca(T)) {
          g({}), v("entered"), l();
          return;
        }
        y({
          ...w(T),
          height: T
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!k() || !d.current) return;
      jn.flushSync(() => v("exiting"));
      const T = qi(d);
      if (!Ca(T)) {
        g(i), v("exited"), l();
        return;
      }
      y({
        ...w(T),
        willChange: "height",
        height: T
      }), window.requestAnimationFrame(() => {
        !k() || !d.current || y({
          height: 0,
          overflow: "hidden"
        });
      });
    });
  }, [r]);
  const N = (j) => {
    if (!(j.target !== d.current || j.propertyName !== "height"))
      if (r) {
        const k = qi(d);
        k === f.height ? g({}) : y({ height: k }), v("entered"), l();
      } else f.height === 0 && (g(i), v("exited"), l());
  };
  return {
    state: h,
    getCollapseProps: (j) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: af(d, j?.ref),
      onTransitionEnd: N,
      style: {
        boxSizing: "border-box",
        ...j?.style,
        ...f
      }
    })
  };
}
function pb(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function Wi(e) {
  return e.current ? e.current.scrollWidth : "auto";
}
function hb({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const i = {
    width: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, c = m.useEffectEvent(() => o?.()), l = m.useEffectEvent(() => n?.()), d = m.useRef(null), [f, p] = m.useState(r ? {} : i), [h, v] = m.useState(r ? "entered" : "exited"), g = (j) => {
    jn.flushSync(() => p(j));
  }, y = (j) => {
    g((k) => ({
      ...k,
      ...j
    }));
  }, w = (j) => {
    const k = e ?? pb(j);
    return { transition: `width ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, x = m.useRef(0);
  sr(() => {
    x.current += 1;
    const j = x.current, k = () => x.current === j;
    e !== 0 && c(), r ? window.requestAnimationFrame(() => {
      !k() || !d.current || (jn.flushSync(() => v("entering")), y({
        willChange: "width",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !d.current) return;
        const T = Wi(d);
        if (!Ca(T)) {
          g({}), v("entered"), l();
          return;
        }
        y({
          ...w(T),
          width: T
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!k() || !d.current) return;
      jn.flushSync(() => v("exiting"));
      const T = Wi(d);
      if (!Ca(T)) {
        g(i), v("exited"), l();
        return;
      }
      y({
        ...w(T),
        willChange: "width",
        width: T
      }), window.requestAnimationFrame(() => {
        !k() || !d.current || y({
          width: 0,
          overflow: "hidden"
        });
      });
    });
  }, [r]);
  const N = (j) => {
    if (!(j.target !== d.current || j.propertyName !== "width"))
      if (r) {
        const k = Wi(d);
        k === f.width ? g({}) : y({ width: k }), v("entered"), l();
      } else f.width === 0 && (g(i), v("exited"), l());
  };
  return {
    state: h,
    getCollapseProps: (j) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: af(d, j?.ref),
      onTransitionEnd: N,
      style: {
        boxSizing: "border-box",
        ...j?.style,
        ...f
      }
    })
  };
}
function Vf() {
  return typeof process < "u" && process.env, "development";
}
function Hf(e) {
  const t = /* @__PURE__ */ new Map();
  return (...n) => {
    const o = JSON.stringify(n);
    if (t.has(o)) return t.get(o);
    const r = e(...n);
    return t.set(o, r), r;
  };
}
function mb(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
function ta(e, t = document) {
  const n = t.querySelector(e);
  if (n) return n;
  const o = t.querySelectorAll("*");
  for (let r = 0; r < o.length; r += 1) {
    const s = o[r];
    if (s.shadowRoot) {
      const i = ta(e, s.shadowRoot);
      if (i) return i;
    }
  }
  return null;
}
function gn(e, t = document) {
  const n = [], o = t.querySelectorAll(e);
  n.push(...Array.from(o));
  const r = t.querySelectorAll("*");
  for (let s = 0; s < r.length; s += 1) {
    const i = r[s];
    if (i.shadowRoot) {
      const c = gn(e, i.shadowRoot);
      n.push(...c);
    }
  }
  return n;
}
function rn(e) {
  if (!e) return document;
  const t = e.getRootNode();
  return t instanceof ShadowRoot || t instanceof Document ? t : document;
}
function ms(e, t) {
  return typeof e == "boolean" ? e : t.autoContrast;
}
function Fd(e) {
  const t = document.createElement("style");
  return t.setAttribute("data-mantine-styles", "inline"), t.innerHTML = "*, *::before, *::after {transition: none !important;}", t.setAttribute("data-mantine-disable-transition", "true"), e && t.setAttribute("nonce", e), document.head.appendChild(t), () => document.querySelectorAll("[data-mantine-disable-transition]").forEach((o) => o.remove());
}
function gb({ keepTransitions: e } = {}) {
  const t = m.useRef(hc), n = m.useRef(-1), o = m.use(Fy), r = _y(), s = m.useRef(r?.());
  if (!o) throw new Error("[@mantine/core] MantineProvider was not found in tree");
  const i = (p) => {
    o.setColorScheme(p), t.current = e ? () => {
    } : Fd(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, c = () => {
    o.clearColorScheme(), t.current = e ? () => {
    } : Fd(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, l = Qy("light", { getInitialValueInEffect: !1 }), d = o.colorScheme === "auto" ? l : o.colorScheme, f = m.useCallback(() => i(d === "light" ? "dark" : "light"), [i, d]);
  return m.useEffect(() => () => {
    t.current?.(), window.clearTimeout(n.current);
  }, []), {
    colorScheme: o.colorScheme,
    setColorScheme: i,
    clearColorScheme: c,
    toggleColorScheme: f
  };
}
function Na(e, t) {
  return Array.isArray(e) ? [...e].reduce((n, o) => ({
    ...n,
    ...Na(o, t)
  }), {}) : typeof e == "function" ? e(t) : e ?? {};
}
const vb = {
  transitionDuration: 200,
  transitionTimingFunction: "ease",
  animateOpacity: !0,
  orientation: "vertical",
  keepMounted: !0,
  keepMountedMode: "activity"
}, qf = me((e) => {
  const { children: t, expanded: n, transitionDuration: o, transitionTimingFunction: r, style: s, onTransitionEnd: i, onTransitionStart: c, animateOpacity: l, keepMounted: d, keepMountedMode: f, ref: p, orientation: h, ...v } = se("Collapse", vb, e), g = Lf(), y = Po(), w = dl(), x = y.respectReducedMotion && w ? 0 : o, N = (h === "horizontal" ? hb : fb)({
    expanded: n,
    transitionDuration: x,
    transitionTimingFunction: r,
    onTransitionEnd: i,
    onTransitionStart: c,
    keepMounted: !1
  });
  if (x === 0)
    return d === !0 && (f === "display-none" || g !== "test") ? f === "display-none" ? /* @__PURE__ */ a.jsx(oe, {
      ...v,
      style: {
        ...Na(s, y),
        ...n ? {} : { display: "none" }
      },
      ref: p,
      children: t
    }) : /* @__PURE__ */ a.jsx(m.Activity, {
      mode: n ? "visible" : "hidden",
      children: /* @__PURE__ */ a.jsx(oe, {
        ...v,
        style: s,
        ref: p,
        children: t
      })
    }) : n ? /* @__PURE__ */ a.jsx(oe, {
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
  }) : k = t, /* @__PURE__ */ a.jsx(oe, {
    ...v,
    ...N.getCollapseProps({
      style: {
        opacity: n || !l ? 1 : 0,
        transition: l ? `opacity ${x}ms ${r}` : "none",
        ...Na(s, y),
        ...d && f === "display-none" && j ? { display: "none" } : {}
      },
      ref: p
    }),
    children: k
  });
});
qf.displayName = "@mantine/core/Collapse";
const [yb, Ht] = Ln("ScrollArea.Root component was not found in tree");
function eo(e, t) {
  const n = m.useEffectEvent(t);
  Ja(() => {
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
function bb(e) {
  const { style: t, ...n } = e, o = Ht(), [r, s] = m.useState(0), [i, c] = m.useState(0), l = !!(r && i);
  return eo(o.scrollbarX, () => {
    const d = o.scrollbarX?.offsetHeight || 0;
    o.onCornerHeightChange(d), c(d);
  }), eo(o.scrollbarY, () => {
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
function wb(e) {
  const t = Ht(), n = !!(t.scrollbarX && t.scrollbarY);
  return t.type !== "scroll" && n ? /* @__PURE__ */ a.jsx(bb, { ...e }) : null;
}
const xb = {
  scrollHideDelay: 1e3,
  type: "hover"
};
function Wf(e) {
  const { type: t, scrollHideDelay: n, scrollbars: o, getStyles: r, ref: s, ...i } = se("ScrollAreaRoot", xb, e), [c, l] = m.useState(null), [d, f] = m.useState(null), [p, h] = m.useState(null), [v, g] = m.useState(null), [y, w] = m.useState(null), [x, N] = m.useState(0), [j, k] = m.useState(0), [T, A] = m.useState(!1), [L, C] = m.useState(!1), I = We(s, l);
  return /* @__PURE__ */ a.jsx(yb, {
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
      scrollbarY: y,
      onScrollbarYChange: w,
      scrollbarYEnabled: L,
      onScrollbarYEnabledChange: C,
      onCornerWidthChange: N,
      onCornerHeightChange: k,
      getStyles: r
    },
    children: /* @__PURE__ */ a.jsx(oe, {
      ...i,
      ref: I,
      __vars: {
        "--sa-corner-width": o !== "xy" ? "0px" : `${x}px`,
        "--sa-corner-height": o !== "xy" ? "0px" : `${j}px`
      }
    })
  });
}
Wf.displayName = "@mantine/core/ScrollAreaRoot";
function Uf(e, t) {
  const n = e / t;
  return Number.isNaN(n) ? 0 : n;
}
function ni(e) {
  const t = Uf(e.viewport, e.content), n = e.scrollbar.paddingStart + e.scrollbar.paddingEnd, o = (e.scrollbar.size - n) * t;
  return Math.max(o, 18);
}
function Kf(e, t) {
  return (n) => {
    if (e[0] === e[1] || t[0] === t[1]) return t[0];
    const o = (t[1] - t[0]) / (e[1] - e[0]);
    return t[0] + o * (n - e[0]);
  };
}
function jb(e, [t, n]) {
  return Math.min(n, Math.max(t, e));
}
function _d(e, t, n = "ltr") {
  const o = ni(t), r = t.scrollbar.paddingStart + t.scrollbar.paddingEnd, s = t.scrollbar.size - r, i = t.content - t.viewport, c = s - o, l = jb(e, n === "ltr" ? [0, i] : [i * -1, 0]);
  return Kf([0, i], [0, c])(l);
}
function Sb(e, t, n, o = "ltr") {
  const r = ni(n), s = r / 2, i = t || s, c = r - i, l = n.scrollbar.paddingStart + i, d = n.scrollbar.size - n.scrollbar.paddingEnd - c, f = n.content - n.viewport, p = o === "ltr" ? [0, f] : [f * -1, 0];
  return Kf([l, d], p)(e);
}
function Gf(e, t) {
  return e > 0 && e < t;
}
function qn(e) {
  return e ? parseInt(e, 10) : 0;
}
function go(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return (o) => {
    e?.(o), (n === !1 || !o.defaultPrevented) && t?.(o);
  };
}
const [kb, Yf] = Ln("ScrollAreaScrollbar was not found in tree");
function Xf(e) {
  const { sizes: t, hasThumb: n, onThumbChange: o, onThumbPointerUp: r, onThumbPointerDown: s, onThumbPositionChange: i, onDragScroll: c, onWheelScroll: l, onResize: d, ref: f, ...p } = e, h = Ht(), [v, g] = m.useState(null), y = We(f, g), w = m.useRef(null), x = m.useRef(""), { viewport: N } = h, j = t.content - t.viewport, k = m.useEffectEvent(l), T = Go(i), A = ti(d, 10), L = (C) => {
    if (w.current) {
      const I = C.clientX - w.current.left, P = C.clientY - w.current.top;
      c({
        x: I,
        y: P
      });
    }
  };
  return m.useEffect(() => {
    const C = (I) => {
      const P = I.target;
      v?.contains(P) && k(I, j);
    };
    return document.addEventListener("wheel", C, { passive: !1 }), () => document.removeEventListener("wheel", C, { passive: !1 });
  }, [
    N,
    v,
    j
  ]), m.useEffect(T, [t, T]), eo(v, A), eo(h.content, A), /* @__PURE__ */ a.jsx(kb, {
    value: {
      scrollbar: v,
      hasThumb: n,
      onThumbChange: Go(o),
      onThumbPointerUp: Go(r),
      onThumbPositionChange: T,
      onThumbPointerDown: Go(s)
    },
    children: /* @__PURE__ */ a.jsx("div", {
      ...p,
      ref: y,
      "data-mantine-scrollbar": !0,
      style: {
        position: "absolute",
        ...p.style
      },
      onPointerDown: go(e.onPointerDown, (C) => {
        C.preventDefault(), C.button === 0 && (C.target.setPointerCapture(C.pointerId), w.current = v.getBoundingClientRect(), x.current = document.body.style.webkitUserSelect, document.body.style.webkitUserSelect = "none", L(C));
      }),
      onPointerMove: go(e.onPointerMove, L),
      onPointerUp: go(e.onPointerUp, (C) => {
        const I = C.target;
        I.hasPointerCapture(C.pointerId) && (C.preventDefault(), I.releasePointerCapture(C.pointerId));
      }),
      onLostPointerCapture: () => {
        document.body.style.webkitUserSelect = x.current, w.current = null;
      }
    })
  });
}
const Jf = (e) => {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, i = Ht(), [c, l] = m.useState(), d = m.useRef(null), f = We(r, d, i.onScrollbarXChange);
  return m.useEffect(() => {
    d.current && l(getComputedStyle(d.current));
  }, [d]), /* @__PURE__ */ a.jsx(Xf, {
    "data-orientation": "horizontal",
    ...s,
    ref: f,
    sizes: t,
    style: {
      ...o,
      "--sa-thumb-width": `${ni(t)}px`
    },
    onThumbPointerDown: (p) => e.onThumbPointerDown(p.x),
    onDragScroll: (p) => e.onDragScroll(p.x),
    onWheelScroll: (p, h) => {
      if (i.viewport) {
        const v = i.viewport.scrollLeft + p.deltaX;
        e.onWheelScroll(v), Gf(v, h) && p.preventDefault();
      }
    },
    onResize: () => {
      d.current && i.viewport && c && n({
        content: i.viewport.scrollWidth,
        viewport: i.viewport.offsetWidth,
        scrollbar: {
          size: d.current.clientWidth,
          paddingStart: qn(c.paddingLeft),
          paddingEnd: qn(c.paddingRight)
        }
      });
    }
  });
};
Jf.displayName = "@mantine/core/ScrollAreaScrollbarX";
function Zf(e) {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, i = Ht(), [c, l] = m.useState(), d = m.useRef(null), f = We(r, d, i.onScrollbarYChange);
  return m.useEffect(() => {
    d.current && l(window.getComputedStyle(d.current));
  }, []), /* @__PURE__ */ a.jsx(Xf, {
    ...s,
    "data-orientation": "vertical",
    ref: f,
    sizes: t,
    style: {
      "--sa-thumb-height": `${ni(t)}px`,
      ...o
    },
    onThumbPointerDown: (p) => e.onThumbPointerDown(p.y),
    onDragScroll: (p) => e.onDragScroll(p.y),
    onWheelScroll: (p, h) => {
      if (i.viewport) {
        const v = i.viewport.scrollTop + p.deltaY;
        e.onWheelScroll(v), Gf(v, h) && p.preventDefault();
      }
    },
    onResize: () => {
      d.current && i.viewport && c && n({
        content: i.viewport.scrollHeight,
        viewport: i.viewport.offsetHeight,
        scrollbar: {
          size: d.current.clientHeight,
          paddingStart: qn(c.paddingTop),
          paddingEnd: qn(c.paddingBottom)
        }
      });
    }
  });
}
Zf.displayName = "@mantine/core/ScrollAreaScrollbarY";
function oi(e) {
  const { orientation: t = "vertical", ...n } = e, { dir: o } = Wa(), r = Ht(), s = m.useRef(null), i = m.useRef(0), [c, l] = m.useState({
    content: 0,
    viewport: 0,
    scrollbar: {
      size: 0,
      paddingStart: 0,
      paddingEnd: 0
    }
  }), d = Uf(c.viewport, c.content), f = {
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
  }, p = (h, v) => Sb(h, i.current, c, v);
  return t === "horizontal" ? /* @__PURE__ */ a.jsx(Jf, {
    ...f,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const h = r.viewport.scrollLeft, v = _d(h, c, o);
        s.current.style.transform = `translate3d(${v}px, 0, 0)`;
      }
    },
    onWheelScroll: (h) => {
      r.viewport && (r.viewport.scrollLeft = h);
    },
    onDragScroll: (h) => {
      r.viewport && (r.viewport.scrollLeft = p(h, o));
    }
  }) : t === "vertical" ? /* @__PURE__ */ a.jsx(Zf, {
    ...f,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const h = r.viewport.scrollTop, v = _d(h, c);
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
oi.displayName = "@mantine/core/ScrollAreaScrollbarVisible";
function hl(e) {
  const t = Ht(), { forceMount: n, ...o } = e, [r, s] = m.useState(!1), i = e.orientation === "horizontal", c = ti(() => {
    if (t.viewport) {
      const l = t.viewport.offsetWidth < t.viewport.scrollWidth, d = t.viewport.offsetHeight < t.viewport.scrollHeight;
      s(i ? l : d);
    }
  }, 10);
  return eo(t.viewport, c), eo(t.content, c), n || r ? /* @__PURE__ */ a.jsx(oi, {
    "data-state": r ? "visible" : "hidden",
    ...o
  }) : null;
}
hl.displayName = "@mantine/core/ScrollAreaScrollbarAuto";
function Qf(e) {
  const { forceMount: t, ...n } = e, o = Ht(), [r, s] = m.useState(!1);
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
  }, [o.scrollArea, o.scrollHideDelay]), t || r ? /* @__PURE__ */ a.jsx(hl, {
    "data-state": r ? "visible" : "hidden",
    ...n
  }) : null;
}
Qf.displayName = "@mantine/core/ScrollAreaScrollbarHover";
function Cb(e) {
  const { forceMount: t, ...n } = e, o = Ht(), r = e.orientation === "horizontal", [s, i] = m.useState("hidden"), c = ti(() => i("idle"), 100);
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
  ]), t || s !== "hidden" ? /* @__PURE__ */ a.jsx(oi, {
    "data-state": s === "hidden" ? "hidden" : "visible",
    ...n,
    onPointerEnter: go(e.onPointerEnter, () => i("interacting")),
    onPointerLeave: go(e.onPointerLeave, () => i("idle"))
  }) : null;
}
function bc(e) {
  const { forceMount: t, ...n } = e, o = Ht(), { onScrollbarXEnabledChange: r, onScrollbarYEnabledChange: s } = o, i = e.orientation === "horizontal";
  return m.useEffect(() => (i ? r(!0) : s(!0), () => {
    i ? r(!1) : s(!1);
  }), [
    i,
    r,
    s
  ]), o.type === "hover" ? /* @__PURE__ */ a.jsx(Qf, {
    ...n,
    forceMount: t
  }) : o.type === "scroll" ? /* @__PURE__ */ a.jsx(Cb, {
    ...n,
    forceMount: t
  }) : o.type === "auto" ? /* @__PURE__ */ a.jsx(hl, {
    ...n,
    forceMount: t
  }) : o.type === "always" ? /* @__PURE__ */ a.jsx(oi, { ...n }) : null;
}
bc.displayName = "@mantine/core/ScrollAreaScrollbar";
function Nb(e, t = () => {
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
function ep(e) {
  const { style: t, ref: n, ...o } = e, r = Ht(), s = Yf(), { onThumbPositionChange: i } = s, c = We(n, s.onThumbChange), l = m.useRef(void 0), d = ti(() => {
    l.current && (l.current(), l.current = void 0);
  }, 100);
  return m.useEffect(() => {
    const { viewport: f } = r;
    if (f) {
      const p = () => {
        if (d(), !l.current) {
          const h = Nb(f, i);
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
    onPointerDownCapture: go(e.onPointerDownCapture, (f) => {
      const p = f.target.getBoundingClientRect(), h = f.clientX - p.left, v = f.clientY - p.top;
      s.onThumbPointerDown({
        x: h,
        y: v
      });
    }),
    onPointerUp: go(e.onPointerUp, s.onThumbPointerUp)
  });
}
ep.displayName = "@mantine/core/ScrollAreaThumb";
function wc(e) {
  const { forceMount: t, ...n } = e, o = Yf();
  return t || o.hasThumb ? /* @__PURE__ */ a.jsx(ep, { ...n }) : null;
}
wc.displayName = "@mantine/core/ScrollAreaThumb";
function tp({ children: e, style: t, ref: n, onWheel: o, ...r }) {
  const s = Ht(), i = We(n, s.onViewportChange), c = (l) => {
    if (o?.(l), s.scrollbarXEnabled && s.viewport && l.shiftKey) {
      const { scrollTop: d, scrollHeight: f, clientHeight: p, scrollWidth: h, clientWidth: v } = s.viewport, g = d < 1, y = d >= f - p - 1;
      h > v && (g || y) && l.stopPropagation();
    }
  };
  return /* @__PURE__ */ a.jsx(oe, {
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
tp.displayName = "@mantine/core/ScrollAreaViewport";
var ml = {
  root: "m_d57069b5",
  content: "m_b1336c6",
  viewport: "m_c0783ff9",
  viewportInner: "m_f8f631dd",
  scrollbar: "m_c44ba933",
  thumb: "m_d8b5e363",
  corner: "m_21657268"
};
const np = {
  scrollHideDelay: 1e3,
  type: "hover",
  scrollbars: "xy"
}, op = Oe((e, { scrollbarSize: t, overscrollBehavior: n, scrollbars: o }) => {
  let r = n;
  return n && o && (o === "x" ? r = `${n} auto` : o === "y" && (r = `auto ${n}`)), { root: {
    "--scrollarea-scrollbar-size": Be(t),
    "--scrollarea-over-scroll-behavior": r
  } };
}), pn = me((e) => {
  const t = se("ScrollArea", np, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, scrollbarSize: c, vars: l, type: d, scrollHideDelay: f, viewportProps: p, viewportRef: h, onScrollPositionChange: v, children: g, offsetScrollbars: y, scrollbars: w, onBottomReached: x, onTopReached: N, onLeftReached: j, onRightReached: k, overscrollBehavior: T, startScrollPosition: A, verticalScrollbarPosition: L, attributes: C, ...I } = t, [P, z] = m.useState(!1), [D, F] = m.useState(!1), [_, V] = m.useState(!1), R = m.useRef(!0), E = m.useRef(!1), M = m.useRef(!0), $ = m.useRef(!1), H = Ie({
    name: "ScrollArea",
    props: t,
    classes: ml,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: C,
    vars: l,
    varsResolver: op
  }), K = m.useRef(null), [O, Y] = m.useState(null), Q = m.useCallback((ie) => {
    Y((ce) => ce === ie ? ce : ie);
  }, []), ae = cf([
    h,
    K,
    Q
  ]);
  return eo(y === "present" ? O : null, () => {
    const ie = K.current;
    ie && (F(ie.scrollHeight > ie.clientHeight), V(ie.scrollWidth > ie.clientWidth));
  }), Ja(() => {
    A && K.current && K.current.scrollTo({
      left: A.x ?? 0,
      top: A.y ?? 0
    });
  }, []), /* @__PURE__ */ a.jsxs(Wf, {
    getStyles: H,
    type: d === "never" ? "always" : d,
    scrollHideDelay: f,
    scrollbars: w,
    ...H("root"),
    ...I,
    children: [
      /* @__PURE__ */ a.jsx(tp, {
        ...p,
        ...H("viewport", { style: p?.style }),
        ref: ae,
        "data-offset-scrollbars": y === !0 ? "xy" : y || void 0,
        "data-scrollbars": w || void 0,
        "data-vertical-scrollbar-position": L || void 0,
        "data-horizontal-hidden": y === "present" && !_ ? "true" : void 0,
        "data-vertical-hidden": y === "present" && !D ? "true" : void 0,
        onScroll: (ie) => {
          p?.onScroll?.(ie), v?.({
            x: ie.currentTarget.scrollLeft,
            y: ie.currentTarget.scrollTop
          });
          const { scrollTop: ce, scrollHeight: B, clientHeight: fe, scrollLeft: Z, scrollWidth: W, clientWidth: le } = ie.currentTarget, ue = ce - (B - fe) >= -0.8, Se = ce === 0;
          ue && !E.current && x?.(), Se && !R.current && N?.(), E.current = ue, R.current = Se;
          const ee = Z - (W - le) >= -0.8, U = Z === 0;
          ee && !$.current && k?.(), U && !M.current && j?.(), $.current = ee, M.current = U;
        },
        children: g
      }),
      (w === "xy" || w === "x") && /* @__PURE__ */ a.jsx(bc, {
        ...H("scrollbar"),
        orientation: "horizontal",
        "data-vertical-scrollbar-position": L || void 0,
        "data-hidden": d === "never" || y === "present" && !_ ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => z(!0),
        onMouseLeave: () => z(!1),
        children: /* @__PURE__ */ a.jsx(wc, { ...H("thumb") })
      }),
      (w === "xy" || w === "y") && /* @__PURE__ */ a.jsx(bc, {
        ...H("scrollbar"),
        orientation: "vertical",
        "data-vertical-scrollbar-position": L || void 0,
        "data-hidden": d === "never" || y === "present" && !D ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => z(!0),
        onMouseLeave: () => z(!1),
        children: /* @__PURE__ */ a.jsx(wc, { ...H("thumb") })
      }),
      /* @__PURE__ */ a.jsx(wb, {
        ...H("corner"),
        "data-vertical-scrollbar-position": L || void 0,
        "data-hovered": P || void 0,
        "data-hidden": d === "never" || void 0
      })
    ]
  });
});
pn.displayName = "@mantine/core/ScrollArea";
const gl = me((e) => {
  const { children: t, classNames: n, styles: o, scrollbarSize: r, scrollHideDelay: s, type: i, dir: c, offsetScrollbars: l, overscrollBehavior: d, viewportRef: f, onScrollPositionChange: p, unstyled: h, variant: v, viewportProps: g, scrollbars: y, style: w, vars: x, onBottomReached: N, onTopReached: j, startScrollPosition: k, verticalScrollbarPosition: T, onOverflowChange: A, ...L } = se("ScrollAreaAutosize", np, e), C = m.useRef(null), [I, P] = m.useState(null), z = m.useCallback((R) => {
    P((E) => E === R ? E : R);
  }, []), D = cf([
    f,
    C,
    z
  ]), F = m.useRef(!1), _ = m.useRef(!1), V = m.useEffectEvent(() => {
    const R = C.current;
    if (!R || !A) return;
    const E = R.scrollHeight > R.clientHeight;
    E !== F.current && (_.current ? A(E) : (_.current = !0, E && A(!0)), F.current = E);
  });
  return eo(A ? I : null, V), /* @__PURE__ */ a.jsx(oe, {
    ...L,
    variant: v,
    style: [{
      display: "flex",
      overflow: "hidden"
    }, w],
    children: /* @__PURE__ */ a.jsx(oe, {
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
      children: /* @__PURE__ */ a.jsx(pn, {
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
        scrollbars: y,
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
pn.classes = ml;
pn.varsResolver = op;
gl.displayName = "@mantine/core/ScrollAreaAutosize";
gl.classes = ml;
pn.Autosize = gl;
const Eb = {
  duration: 100,
  transition: "fade"
};
function Bd(e, t) {
  return {
    ...Eb,
    ...t,
    ...e
  };
}
const [Pb, On] = Ln("ModalBase component was not found in tree");
function Tb({ opened: e, transitionDuration: t }) {
  const [n, o] = m.useState(e), r = m.useRef(-1), s = dl() ? 0 : t;
  return m.useEffect(() => (e ? (o(!0), window.clearTimeout(r.current)) : s === 0 ? o(!1) : r.current = window.setTimeout(() => o(!1), s), () => window.clearTimeout(r.current)), [e, s]), n;
}
function Rb({ id: e, transitionProps: t, opened: n, trapFocus: o, closeOnEscape: r, onClose: s, returnFocus: i, handledEscapeEvents: c }) {
  const l = Vt(e), [d, f] = m.useState(!1), [p, h] = m.useState(!1), v = typeof t?.duration == "number" ? t?.duration : 200, g = Tb({
    opened: n,
    transitionDuration: v
  });
  return nb("keydown", (y) => {
    y.key === "Escape" && r && !y.isComposing && n && !c?.has(y) && y.target?.getAttribute("data-mantine-stop-propagation") !== "true" && (c?.add(y), s());
  }, { capture: !0 }), Zg({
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
var sn = function() {
  return sn = Object.assign || function(t) {
    for (var n, o = 1, r = arguments.length; o < r; o++) {
      n = arguments[o];
      for (var s in n) Object.prototype.hasOwnProperty.call(n, s) && (t[s] = n[s]);
    }
    return t;
  }, sn.apply(this, arguments);
};
function rp(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
function Mb(e, t, n) {
  if (n || arguments.length === 2) for (var o = 0, r = t.length, s; o < r; o++)
    (s || !(o in t)) && (s || (s = Array.prototype.slice.call(t, 0, o)), s[o] = t[o]);
  return e.concat(s || Array.prototype.slice.call(t));
}
var na = "right-scroll-bar-position", oa = "width-before-scroll-bar", Ib = "with-scroll-bars-hidden", Ab = "--removed-body-scroll-bar-size";
function Ui(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function Db(e, t) {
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
var Lb = typeof window < "u" ? m.useLayoutEffect : m.useEffect, Vd = /* @__PURE__ */ new WeakMap();
function Ob(e, t) {
  var n = Db(null, function(o) {
    return e.forEach(function(r) {
      return Ui(r, o);
    });
  });
  return Lb(function() {
    var o = Vd.get(n);
    if (o) {
      var r = new Set(o), s = new Set(e), i = n.current;
      r.forEach(function(c) {
        s.has(c) || Ui(c, null);
      }), s.forEach(function(c) {
        r.has(c) || Ui(c, i);
      });
    }
    Vd.set(n, e);
  }, [e]), n;
}
function $b(e) {
  return e;
}
function zb(e, t) {
  t === void 0 && (t = $b);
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
function Fb(e) {
  e === void 0 && (e = {});
  var t = zb(null);
  return t.options = sn({ async: !0, ssr: !1 }, e), t;
}
var sp = function(e) {
  var t = e.sideCar, n = rp(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var o = t.read();
  if (!o)
    throw new Error("Sidecar medium not found");
  return m.createElement(o, sn({}, n));
};
sp.isSideCarExport = !0;
function _b(e, t) {
  return e.useMedium(t), sp;
}
var ap = Fb(), Ki = function() {
}, ri = m.forwardRef(function(e, t) {
  var n = m.useRef(null), o = m.useState({
    onScrollCapture: Ki,
    onWheelCapture: Ki,
    onTouchMoveCapture: Ki
  }), r = o[0], s = o[1], i = e.forwardProps, c = e.children, l = e.className, d = e.removeScrollBar, f = e.enabled, p = e.shards, h = e.sideCar, v = e.noRelative, g = e.noIsolation, y = e.inert, w = e.allowPinchZoom, x = e.as, N = x === void 0 ? "div" : x, j = e.gapMode, k = rp(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), T = h, A = Ob([n, t]), L = sn(sn({}, k), r);
  return m.createElement(
    m.Fragment,
    null,
    f && m.createElement(T, { sideCar: ap, removeScrollBar: d, shards: p, noRelative: v, noIsolation: g, inert: y, setCallbacks: s, allowPinchZoom: !!w, lockRef: n, gapMode: j }),
    i ? m.cloneElement(m.Children.only(c), sn(sn({}, L), { ref: A })) : m.createElement(N, sn({}, L, { className: l, ref: A }), c)
  );
});
ri.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
ri.classNames = {
  fullWidth: oa,
  zeroRight: na
};
var Bb = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function Vb() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = Bb();
  return t && e.setAttribute("nonce", t), e;
}
function Hb(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function qb(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var Wb = function() {
  var e = 0, t = null;
  return {
    add: function(n) {
      e == 0 && (t = Vb()) && (Hb(t, n), qb(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, Ub = function() {
  var e = Wb();
  return function(t, n) {
    m.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && n]);
  };
}, ip = function() {
  var e = Ub(), t = function(n) {
    var o = n.styles, r = n.dynamic;
    return e(o, r), null;
  };
  return t;
}, Kb = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, Gi = function(e) {
  return parseInt(e || "", 10) || 0;
}, Gb = function(e) {
  var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], o = t[e === "padding" ? "paddingTop" : "marginTop"], r = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [Gi(n), Gi(o), Gi(r)];
}, Yb = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return Kb;
  var t = Gb(e), n = document.documentElement.clientWidth, o = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, o - n + t[2] - t[0])
  };
}, Xb = ip(), Jo = "data-scroll-locked", Jb = function(e, t, n, o) {
  var r = e.left, s = e.top, i = e.right, c = e.gap;
  return n === void 0 && (n = "margin"), `
  .`.concat(Ib, ` {
   overflow: hidden `).concat(o, `;
   padding-right: `).concat(c, "px ").concat(o, `;
  }
  body[`).concat(Jo, `] {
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
  
  .`).concat(na, ` {
    right: `).concat(c, "px ").concat(o, `;
  }
  
  .`).concat(oa, ` {
    margin-right: `).concat(c, "px ").concat(o, `;
  }
  
  .`).concat(na, " .").concat(na, ` {
    right: 0 `).concat(o, `;
  }
  
  .`).concat(oa, " .").concat(oa, ` {
    margin-right: 0 `).concat(o, `;
  }
  
  body[`).concat(Jo, `] {
    `).concat(Ab, ": ").concat(c, `px;
  }
`);
}, Hd = function() {
  var e = parseInt(document.body.getAttribute(Jo) || "0", 10);
  return isFinite(e) ? e : 0;
}, Zb = function() {
  m.useEffect(function() {
    return document.body.setAttribute(Jo, (Hd() + 1).toString()), function() {
      var e = Hd() - 1;
      e <= 0 ? document.body.removeAttribute(Jo) : document.body.setAttribute(Jo, e.toString());
    };
  }, []);
}, Qb = function(e) {
  var t = e.noRelative, n = e.noImportant, o = e.gapMode, r = o === void 0 ? "margin" : o;
  Zb();
  var s = m.useMemo(function() {
    return Yb(r);
  }, [r]);
  return m.createElement(Xb, { styles: Jb(s, !t, r, n ? "" : "!important") });
}, xc = !1;
if (typeof window < "u")
  try {
    var Hs = Object.defineProperty({}, "passive", {
      get: function() {
        return xc = !0, !0;
      }
    });
    window.addEventListener("test", Hs, Hs), window.removeEventListener("test", Hs, Hs);
  } catch {
    xc = !1;
  }
var _o = xc ? { passive: !1 } : !1, ew = function(e) {
  return e.tagName === "TEXTAREA";
}, cp = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var n = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    n[t] !== "hidden" && // contains scroll inside self
    !(n.overflowY === n.overflowX && !ew(e) && n[t] === "visible")
  );
}, tw = function(e) {
  return cp(e, "overflowY");
}, nw = function(e) {
  return cp(e, "overflowX");
}, qd = function(e, t) {
  var n = t.ownerDocument, o = t;
  do {
    typeof ShadowRoot < "u" && o instanceof ShadowRoot && (o = o.host);
    var r = lp(e, o);
    if (r) {
      var s = dp(e, o), i = s[1], c = s[2];
      if (i > c)
        return !0;
    }
    o = o.parentNode;
  } while (o && o !== n.body);
  return !1;
}, ow = function(e) {
  var t = e.scrollTop, n = e.scrollHeight, o = e.clientHeight;
  return [
    t,
    n,
    o
  ];
}, rw = function(e) {
  var t = e.scrollLeft, n = e.scrollWidth, o = e.clientWidth;
  return [
    t,
    n,
    o
  ];
}, lp = function(e, t) {
  return e === "v" ? tw(t) : nw(t);
}, dp = function(e, t) {
  return e === "v" ? ow(t) : rw(t);
}, sw = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, aw = function(e, t, n, o, r) {
  var s = sw(e, window.getComputedStyle(t).direction), i = s * o, c = n.target, l = t.contains(c), d = !1, f = i > 0, p = 0, h = 0;
  do {
    if (!c)
      break;
    var v = dp(e, c), g = v[0], y = v[1], w = v[2], x = y - w - s * g;
    (g || x) && lp(e, c) && (p += x, h += g);
    var N = c.parentNode;
    c = N && N.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? N.host : N;
  } while (
    // portaled content
    !l && c !== document.body || // self content
    l && (t.contains(c) || t === c)
  );
  return (f && Math.abs(p) < 1 || !f && Math.abs(h) < 1) && (d = !0), d;
}, qs = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, Wd = function(e) {
  return [e.deltaX, e.deltaY];
}, Ud = function(e) {
  return e && "current" in e ? e.current : e;
}, iw = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, cw = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, lw = 0, Bo = [];
function dw(e) {
  var t = m.useRef([]), n = m.useRef([0, 0]), o = m.useRef(), r = m.useState(lw++)[0], s = m.useState(ip)[0], i = m.useRef(e);
  m.useEffect(function() {
    i.current = e;
  }, [e]), m.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(r));
      var y = Mb([e.lockRef.current], (e.shards || []).map(Ud), !0).filter(Boolean);
      return y.forEach(function(w) {
        return w.classList.add("allow-interactivity-".concat(r));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(r)), y.forEach(function(w) {
          return w.classList.remove("allow-interactivity-".concat(r));
        });
      };
    }
  }, [e.inert, e.lockRef.current, e.shards]);
  var c = m.useCallback(function(y, w) {
    if ("touches" in y && y.touches.length === 2 || y.type === "wheel" && y.ctrlKey)
      return !i.current.allowPinchZoom;
    var x = qs(y), N = n.current, j = "deltaX" in y ? y.deltaX : N[0] - x[0], k = "deltaY" in y ? y.deltaY : N[1] - x[1], T, A = y.target, L = Math.abs(j) > Math.abs(k) ? "h" : "v";
    if ("touches" in y && L === "h" && A.type === "range")
      return !1;
    var C = window.getSelection(), I = C && C.anchorNode, P = I ? I === A || I.contains(A) : !1;
    if (P)
      return !1;
    var z = qd(L, A);
    if (!z)
      return !0;
    if (z ? T = L : (T = L === "v" ? "h" : "v", z = qd(L, A)), !z)
      return !1;
    if (!o.current && "changedTouches" in y && (j || k) && (o.current = T), !T)
      return !0;
    var D = o.current || T;
    return aw(D, w, y, D === "h" ? j : k);
  }, []), l = m.useCallback(function(y) {
    var w = y;
    if (!(!Bo.length || Bo[Bo.length - 1] !== s)) {
      var x = "deltaY" in w ? Wd(w) : qs(w), N = t.current.filter(function(T) {
        return T.name === w.type && (T.target === w.target || w.target === T.shadowParent) && iw(T.delta, x);
      })[0];
      if (N && N.should) {
        w.cancelable && w.preventDefault();
        return;
      }
      if (!N) {
        var j = (i.current.shards || []).map(Ud).filter(Boolean).filter(function(T) {
          return T.contains(w.target);
        }), k = j.length > 0 ? c(w, j[0]) : !i.current.noIsolation;
        k && w.cancelable && w.preventDefault();
      }
    }
  }, []), d = m.useCallback(function(y, w, x, N) {
    var j = { name: y, delta: w, target: x, should: N, shadowParent: uw(x) };
    t.current.push(j), setTimeout(function() {
      t.current = t.current.filter(function(k) {
        return k !== j;
      });
    }, 1);
  }, []), f = m.useCallback(function(y) {
    n.current = qs(y), o.current = void 0;
  }, []), p = m.useCallback(function(y) {
    d(y.type, Wd(y), y.target, c(y, e.lockRef.current));
  }, []), h = m.useCallback(function(y) {
    d(y.type, qs(y), y.target, c(y, e.lockRef.current));
  }, []);
  m.useEffect(function() {
    return Bo.push(s), e.setCallbacks({
      onScrollCapture: p,
      onWheelCapture: p,
      onTouchMoveCapture: h
    }), document.addEventListener("wheel", l, _o), document.addEventListener("touchmove", l, _o), document.addEventListener("touchstart", f, _o), function() {
      Bo = Bo.filter(function(y) {
        return y !== s;
      }), document.removeEventListener("wheel", l, _o), document.removeEventListener("touchmove", l, _o), document.removeEventListener("touchstart", f, _o);
    };
  }, []);
  var v = e.removeScrollBar, g = e.inert;
  return m.createElement(
    m.Fragment,
    null,
    g ? m.createElement(s, { styles: cw(r) }) : null,
    v ? m.createElement(Qb, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function uw(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const fw = _b(ap, dw);
var up = m.forwardRef(function(e, t) {
  return m.createElement(ri, sn({}, e, { ref: t, sideCar: fw }));
});
up.classNames = ri.classNames;
function fp({ keepMounted: e, keepMountedMode: t = "activity", opened: n, onClose: o, id: r, transitionProps: s, onExitTransitionEnd: i, onEnterTransitionEnd: c, trapFocus: l, closeOnEscape: d, returnFocus: f, closeOnClickOutside: p, withinPortal: h, portalProps: v, lockScroll: g, children: y, zIndex: w, shadow: x, padding: N, __vars: j, unstyled: k, removeScrollProps: T, __handledEscapeEvents: A, ...L }) {
  const { _id: C, titleMounted: I, bodyMounted: P, shouldLockScroll: z, setTitleMounted: D, setBodyMounted: F } = Rb({
    id: r,
    transitionProps: s,
    opened: n,
    trapFocus: l,
    closeOnEscape: d,
    onClose: o,
    returnFocus: f,
    handledEscapeEvents: A
  }), { key: _, ...V } = T || {};
  return /* @__PURE__ */ a.jsx(va, {
    ...v,
    withinPortal: h,
    children: /* @__PURE__ */ a.jsx(Pb, {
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
        titleMounted: I,
        bodyMounted: P,
        setTitleMounted: D,
        setBodyMounted: F,
        trapFocus: l,
        closeOnEscape: d,
        zIndex: w,
        unstyled: k
      },
      children: /* @__PURE__ */ a.jsx(up, {
        enabled: z && g,
        ...V,
        children: /* @__PURE__ */ a.jsx(oe, {
          ...L,
          id: C,
          __vars: {
            ...j,
            "--mb-z-index": (w || No("modal")).toString(),
            "--mb-shadow": By(x),
            "--mb-padding": Tt(N)
          },
          children: y
        })
      }, _)
    })
  });
}
fp.displayName = "@mantine/core/ModalBase";
function pw() {
  const e = On();
  return m.useEffect(() => (e.setBodyMounted(!0), () => e.setBodyMounted(!1)), []), e.getBodyId();
}
var ar = {
  title: "m_615af6c9",
  header: "m_b5489c3c",
  inner: "m_60c222c7",
  content: "m_fd1ab0aa",
  close: "m_606cb269",
  body: "m_5df29311"
};
function pp({ className: e, ...t }) {
  const n = pw(), o = On();
  return /* @__PURE__ */ a.jsx(oe, {
    id: n,
    className: Mn({ [ar.body]: !o.unstyled }, e),
    ...t
  });
}
pp.displayName = "@mantine/core/ModalBaseBody";
function hp({ className: e, onClick: t, ...n }) {
  const o = On();
  return /* @__PURE__ */ a.jsx(Za, {
    ...n,
    onClick: (r) => {
      o.onClose(), t?.(r);
    },
    className: Mn({ [ar.close]: !o.unstyled }, e),
    unstyled: o.unstyled
  });
}
hp.displayName = "@mantine/core/ModalBaseCloseButton";
function mp({ transitionProps: e, className: t, innerProps: n, onKeyDown: o, style: r, ref: s, ...i }) {
  const c = On();
  return /* @__PURE__ */ a.jsx(ja, {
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
      className: Mn({ [ar.inner]: !c.unstyled }, n.className),
      children: /* @__PURE__ */ a.jsx(Qg, {
        active: c.opened && c.trapFocus,
        innerRef: s,
        children: /* @__PURE__ */ a.jsx($t, {
          ...i,
          component: "section",
          role: "dialog",
          tabIndex: -1,
          "aria-modal": !0,
          "aria-describedby": c.bodyMounted ? c.getBodyId() : void 0,
          "aria-labelledby": c.titleMounted ? c.getTitleId() : void 0,
          style: [r, l],
          className: Mn({ [ar.content]: !c.unstyled }, t),
          unstyled: c.unstyled,
          children: i.children
        })
      })
    })
  });
}
mp.displayName = "@mantine/core/ModalBaseContent";
function gp({ className: e, ...t }) {
  const n = On();
  return /* @__PURE__ */ a.jsx(oe, {
    component: "header",
    className: Mn({ [ar.header]: !n.unstyled }, e),
    ...t
  });
}
gp.displayName = "@mantine/core/ModalBaseHeader";
const hw = {
  duration: 200,
  timingFunction: "ease",
  transition: "fade"
};
function mw(e) {
  const t = On();
  return {
    ...hw,
    ...t.transitionProps,
    ...e
  };
}
function vp({ onClick: e, transitionProps: t, style: n, visible: o, ...r }) {
  const s = On(), i = mw(t);
  return /* @__PURE__ */ a.jsx(ja, {
    mounted: o !== void 0 ? o : s.opened,
    ...i,
    transition: "fade",
    children: (c) => /* @__PURE__ */ a.jsx(ev, {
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
vp.displayName = "@mantine/core/ModalBaseOverlay";
function gw() {
  const e = On();
  return m.useEffect(() => (e.setTitleMounted(!0), () => e.setTitleMounted(!1)), []), e.getTitleId();
}
function yp({ className: e, ...t }) {
  const n = gw(), o = On();
  return /* @__PURE__ */ a.jsx(oe, {
    component: "h2",
    className: Mn({ [ar.title]: !o.unstyled }, e),
    id: n,
    ...t
  });
}
yp.displayName = "@mantine/core/ModalBaseTitle";
function vw({ children: e }) {
  return /* @__PURE__ */ a.jsx(a.Fragment, { children: e });
}
const yw = {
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
var bp = { root: "m_8bffd616" };
const vo = Of((e) => {
  const t = se("Flex", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, gap: l, rowGap: d, columnGap: f, align: p, justify: h, wrap: v, direction: g, attributes: y, ...w } = t, x = Ie({
    name: "Flex",
    classes: bp,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: y,
    vars: c
  }), N = Po(), j = $f(), k = Vy({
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
    data: yw
  }), T = Hy(), A = T && k.hasResponsiveStyles ? qy(k.styles, k.media) : j;
  return /* @__PURE__ */ a.jsxs(a.Fragment, { children: [k.hasResponsiveStyles && /* @__PURE__ */ a.jsx(ul, {
    selector: `.${A}`,
    styles: k.styles,
    media: k.media,
    deduplicate: T
  }), /* @__PURE__ */ a.jsx(oe, {
    ...x("root", {
      className: A,
      style: fl(k.inlineStyles)
    }),
    ...w
  })] });
});
vo.classes = bp;
vo.displayName = "@mantine/core/Flex";
function bw(e, t) {
  if (!t || !e) return !1;
  let n = t.parentNode;
  for (; n != null; ) {
    if (n === e) return !0;
    n = n.parentNode;
  }
  return !1;
}
function ww({ target: e, parent: t, ref: n, displayAfterTransitionEnd: o, onTransitionStart: r, onTransitionEnd: s }) {
  const i = m.useRef(-1), c = m.useRef(e), [l, d] = m.useState(!1), [f, p] = m.useState(typeof o == "boolean" ? o : !1), h = () => {
    if (!e || !t || !n.current) return;
    const w = e.getBoundingClientRect(), x = t.getBoundingClientRect(), N = t.offsetWidth === 0 ? 1 : x.width / t.offsetWidth, j = t.offsetHeight === 0 ? 1 : x.height / t.offsetHeight, k = window.getComputedStyle(e), T = window.getComputedStyle(t), A = qn(k.borderTopWidth) + qn(T.borderTopWidth), L = qn(k.borderLeftWidth) + qn(T.borderLeftWidth), C = {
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
  }, g = m.useRef(null), y = m.useRef(null);
  return m.useEffect(() => {
    if (l && c.current !== e && r && r(), c.current = e, h(), e)
      return g.current = new ResizeObserver(v), g.current.observe(e), t && (y.current = new ResizeObserver(v), y.current.observe(t)), () => {
        g.current?.disconnect(), y.current?.disconnect();
      };
  }, [t, e]), m.useEffect(() => {
    if (t) {
      const w = (x) => {
        bw(x.target, t) && (v(), p(!1));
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
  }, [s]), sb(() => {
    Vf() !== "test" && d(!0);
  }, 20, { autoInvoke: !0 }), lb((w) => {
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
var wp = { root: "m_96b553a6" };
const xp = Oe((e, { transitionDuration: t }, { shouldReduceMotion: n }) => ({ root: { "--transition-duration": e.respectReducedMotion && n ? "0ms" : typeof t == "number" ? `${t}ms` : t || "150ms" } })), si = me((e) => {
  const t = se("FloatingIndicator", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, target: l, parent: d, transitionDuration: f, mod: p, displayAfterTransitionEnd: h, onTransitionStart: v, onTransitionEnd: g, attributes: y, ref: w, ...x } = t, N = dl(), j = Ie({
    name: "FloatingIndicator",
    classes: wp,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: y,
    vars: c,
    varsResolver: xp,
    stylesCtx: { shouldReduceMotion: N }
  }), k = m.useRef(null), { initialized: T, hidden: A } = ww({
    target: l,
    parent: d,
    ref: k,
    displayAfterTransitionEnd: h,
    onTransitionStart: v,
    onTransitionEnd: g
  }), L = We(w, k);
  return !l || !d ? null : /* @__PURE__ */ a.jsx(oe, {
    ref: L,
    mod: [{
      initialized: T,
      hidden: A
    }, p],
    ...j("root"),
    ...x
  });
});
si.displayName = "@mantine/core/FloatingIndicator";
si.classes = wp;
si.varsResolver = xp;
const [xw, vl] = Ln("Accordion component was not found in the tree"), [jw, jp] = Ln("Accordion.Item component was not found in the tree");
var gs = {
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
const yl = me((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, chevron: i, icon: c, onClick: l, onKeyDown: d, children: f, disabled: p, mod: h, ...v } = se("AccordionControl", null, e), { value: g } = jp(), y = vl(), w = y.isItemActive(g), x = typeof y.order == "number", N = `h${y.order}`, j = /* @__PURE__ */ a.jsxs(ln, {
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
        active: w,
        "chevron-position": y.chevronPosition,
        disabled: p
      },
      h
    ],
    onClick: (k) => {
      l?.(k), y.onChange(g);
    },
    type: "button",
    disabled: p,
    "aria-expanded": w,
    "aria-controls": y.getRegionId(g),
    id: y.getControlId(g),
    onKeyDown: lf({
      siblingSelector: "[data-accordion-control]",
      parentSelector: "[data-accordion]",
      activateOnFocus: !1,
      loop: y.loop,
      orientation: "vertical",
      onKeyDown: d
    }),
    ...v,
    children: [
      /* @__PURE__ */ a.jsx(oe, {
        component: "span",
        mod: {
          rotate: !y.disableChevronRotation && w,
          position: y.chevronPosition
        },
        ...y.getStyles("chevron", {
          classNames: t,
          styles: r
        }),
        children: i || y.chevron
      }),
      /* @__PURE__ */ a.jsx("span", {
        ...y.getStyles("label", {
          classNames: t,
          styles: r
        }),
        children: f
      }),
      c && /* @__PURE__ */ a.jsx(oe, {
        component: "span",
        mod: { "chevron-position": y.chevronPosition },
        ...y.getStyles("icon", {
          classNames: t,
          styles: r
        }),
        children: c
      })
    ]
  });
  return x ? /* @__PURE__ */ a.jsx(N, {
    ...y.getStyles("itemTitle", {
      classNames: t,
      styles: r
    }),
    children: j
  }) : j;
});
yl.displayName = "@mantine/core/AccordionControl";
yl.classes = gs;
const bl = me((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, value: i, mod: c, ...l } = se("AccordionItem", null, e), d = vl();
  return /* @__PURE__ */ a.jsx(jw, {
    value: { value: i },
    children: /* @__PURE__ */ a.jsx(oe, {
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
bl.displayName = "@mantine/core/AccordionItem";
bl.classes = gs;
const wl = me((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: i, keepMounted: c, keepMountedMode: l, ...d } = se("AccordionPanel", null, e), { value: f } = jp(), p = vl();
  return /* @__PURE__ */ a.jsx(qf, {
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
wl.displayName = "@mantine/core/AccordionPanel";
wl.classes = gs;
const Sw = {
  multiple: !1,
  loop: !0,
  disableChevronRotation: !1,
  disableCollapse: !1,
  chevronPosition: "right",
  variant: "default",
  chevronSize: "auto",
  chevronIconSize: 16,
  keepMountedMode: "activity"
}, Sp = Oe((e, { transitionDuration: t, chevronSize: n, radius: o }) => ({ root: {
  "--accordion-transition-duration": t === void 0 ? void 0 : `${t}ms`,
  "--accordion-chevron-size": n === void 0 ? void 0 : Be(n),
  "--accordion-radius": o === void 0 ? void 0 : kt(o)
} })), Re = ao((e) => {
  const t = se("Accordion", Sw, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, children: l, multiple: d, value: f, defaultValue: p, onChange: h, id: v, loop: g, transitionDuration: y, disableChevronRotation: w, disableCollapse: x, chevronPosition: N, chevronSize: j, order: k, chevron: T, variant: A, radius: L, chevronIconSize: C, attributes: I, keepMounted: P, keepMountedMode: z, ...D } = t, F = Vt(v), [_, V] = ft({
    value: f,
    defaultValue: p,
    finalValue: d ? [] : null,
    onChange: h
  }), R = ($) => Array.isArray(_) ? _.includes($) : $ === _, E = ($) => {
    if (!Array.isArray(_) && x && $ === _) return;
    const H = Array.isArray(_) ? _.includes($) ? _.filter((K) => K !== $) : [..._, $] : $ === _ ? null : $;
    V(H);
  }, M = Ie({
    name: "Accordion",
    classes: gs,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: I,
    vars: c,
    varsResolver: Sp
  });
  return /* @__PURE__ */ a.jsx(xw, {
    value: {
      isItemActive: R,
      onChange: E,
      getControlId: ka(`${F}-control`, "Accordion.Item component was rendered with invalid value or without value"),
      getRegionId: ka(`${F}-panel`, "Accordion.Item component was rendered with invalid value or without value"),
      chevron: T === null ? null : T || /* @__PURE__ */ a.jsx(df, { size: C }),
      transitionDuration: y,
      disableChevronRotation: w,
      chevronPosition: N,
      order: k,
      loop: g,
      getStyles: M,
      variant: A,
      unstyled: i,
      keepMounted: P,
      keepMountedMode: z
    },
    children: /* @__PURE__ */ a.jsx(oe, {
      ...M("root"),
      id: F,
      ...D,
      variant: A,
      "data-accordion": !0,
      children: l
    })
  });
});
Re.classes = gs;
Re.varsResolver = Sp;
Re.displayName = "@mantine/core/Accordion";
Re.Item = bl;
Re.Panel = wl;
Re.Control = yl;
Re.Chevron = df;
var kp = {
  root: "m_66836ed3",
  wrapper: "m_a5d60502",
  body: "m_667c2793",
  title: "m_6a03f287",
  label: "m_698f4f23",
  icon: "m_667f2a6a",
  message: "m_7fa78076",
  closeButton: "m_87f54839"
};
const Cp = Oe((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
  const s = e.variantColorResolver({
    color: n || e.primaryColor,
    theme: e,
    variant: o || "light",
    autoContrast: r
  });
  return { root: {
    "--alert-radius": t === void 0 ? void 0 : kt(t),
    "--alert-bg": n || o ? s.background : void 0,
    "--alert-color": s.color,
    "--alert-bd": n || o ? s.border : void 0
  } };
}), ai = me((e) => {
  const t = se("Alert", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, radius: l, color: d, title: f, children: p, id: h, icon: v, withCloseButton: g, onClose: y, closeButtonLabel: w, variant: x, autoContrast: N, role: j, attributes: k, ...T } = t, A = Ie({
    name: "Alert",
    classes: kp,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: k,
    vars: c,
    varsResolver: Cp
  }), L = Vt(h), C = f && `${L}-title` || void 0, I = `${L}-body`;
  return /* @__PURE__ */ a.jsx(oe, {
    id: L,
    ...A("root", { variant: x }),
    variant: x,
    ...T,
    role: j || "alert",
    "aria-describedby": p ? I : void 0,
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
            id: I,
            ...A("message"),
            "data-variant": x,
            children: p
          })]
        }),
        g && /* @__PURE__ */ a.jsx(Za, {
          ...A("closeButton"),
          onClick: y,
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
ai.classes = kp;
ai.varsResolver = Cp;
ai.displayName = "@mantine/core/Alert";
function Np(e) {
  return typeof e == "string" ? {
    value: e,
    label: e
  } : typeof e == "object" && "value" in e && !("label" in e) ? {
    value: e.value,
    label: `${e.value}`,
    disabled: e.disabled
  } : typeof e == "object" && "group" in e ? {
    group: e.group,
    items: e.items.map((t) => Np(t))
  } : typeof e == "number" || typeof e == "bigint" || typeof e == "boolean" ? {
    value: e,
    label: `${e}`
  } : e;
}
function Ep(e) {
  return e ? e.map((t) => Np(t)) : [];
}
function Pp(e) {
  return e.reduce((t, n) => "group" in n ? {
    ...t,
    ...Pp(n.items)
  } : (t[`${n.value}`] = n, t), {});
}
var yt = {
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
const kw = { error: null }, Tp = Oe((e, { size: t, color: n }) => ({ chevron: {
  "--combobox-chevron-size": _e(t, "combobox-chevron-size"),
  "--combobox-chevron-color": n ? ot(n, e) : void 0
} })), vs = me((e) => {
  const t = se("ComboboxChevron", kw, e), { size: n, error: o, style: r, className: s, classNames: i, styles: c, unstyled: l, vars: d, attributes: f, mod: p, ...h } = t, v = Ie({
    name: "ComboboxChevron",
    classes: yt,
    props: t,
    style: r,
    className: s,
    classNames: i,
    styles: c,
    unstyled: l,
    vars: d,
    varsResolver: Tp,
    attributes: f,
    rootSelector: "chevron"
  });
  return /* @__PURE__ */ a.jsx(oe, {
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
vs.classes = yt;
vs.varsResolver = Tp;
vs.displayName = "@mantine/core/ComboboxChevron";
const [Cw, Ot] = Ln("Combobox component was not found in tree");
function Rp({ onMouseDown: e, onClick: t, onClear: n, ...o }) {
  return /* @__PURE__ */ a.jsx(_t.ClearButton, {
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
Rp.displayName = "@mantine/core/ComboboxClearButton";
const xl = me((e) => {
  const { classNames: t, styles: n, className: o, style: r, hidden: s, ...i } = se("ComboboxDropdown", null, e), c = Ot();
  return /* @__PURE__ */ a.jsx(Rt.Dropdown, {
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
xl.classes = yt;
xl.displayName = "@mantine/core/ComboboxDropdown";
const Nw = { refProp: "ref" }, Mp = me((e) => {
  const { children: t, refProp: n, ref: o } = se("ComboboxDropdownTarget", Nw, e);
  if (Ot(), !tv(t)) throw new Error("Combobox.DropdownTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return /* @__PURE__ */ a.jsx(Rt.Target, {
    ref: o,
    refProp: n,
    children: t
  });
});
Mp.displayName = "@mantine/core/ComboboxDropdownTarget";
const jl = me((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...i } = se("ComboboxEmpty", null, e), c = Ot();
  return /* @__PURE__ */ a.jsx(oe, {
    ...c.getStyles("empty", {
      className: n,
      classNames: t,
      styles: r,
      style: o
    }),
    ...i
  });
});
jl.classes = yt;
jl.displayName = "@mantine/core/ComboboxEmpty";
function Sl({ onKeyDown: e, onClick: t, withKeyboardNavigation: n, withAriaAttributes: o, withExpandedAttribute: r, targetType: s, autoComplete: i }) {
  const c = Ot(), [l, d] = m.useState(null), f = (v) => {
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
const Ew = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, Ip = me((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: i, autoComplete: c, ref: l, ...d } = se("ComboboxEventsTarget", Ew, e), f = Ua(t);
  if (!f) throw new Error("Combobox.EventsTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const p = Ot(), h = Sl({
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
    [n]: We(l, p.store.targetRef, el(f))
  });
});
Ip.displayName = "@mantine/core/ComboboxEventsTarget";
const kl = me((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...i } = se("ComboboxFooter", null, e), c = Ot();
  return /* @__PURE__ */ a.jsx(oe, {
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
kl.classes = yt;
kl.displayName = "@mantine/core/ComboboxFooter";
const Cl = me((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: i, label: c, id: l, ...d } = se("ComboboxGroup", null, e), f = Ot(), p = Vt(l), h = c != null && c !== !1 && c !== "";
  return /* @__PURE__ */ a.jsxs(oe, {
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
Cl.classes = yt;
Cl.displayName = "@mantine/core/ComboboxGroup";
const Nl = me((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...i } = se("ComboboxHeader", null, e), c = Ot();
  return /* @__PURE__ */ a.jsx(oe, {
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
Nl.classes = yt;
Nl.displayName = "@mantine/core/ComboboxHeader";
function Ap({ value: e, valuesDivider: t = ",", ...n }) {
  return /* @__PURE__ */ a.jsx("input", {
    type: "hidden",
    value: Array.isArray(e) ? e.join(t) : e ? `${e}` : "",
    ...n
  });
}
Ap.displayName = "@mantine/core/ComboboxHiddenInput";
const El = me((e) => {
  const t = se("ComboboxOption", null, e), { classNames: n, className: o, style: r, styles: s, vars: i, onClick: c, id: l, active: d, onMouseDown: f, onMouseOver: p, disabled: h, selected: v, mod: g, ...y } = t, w = Ot(), x = m.useId(), N = l || x;
  return /* @__PURE__ */ a.jsx(oe, {
    ...w.getStyles("option", {
      className: o,
      classNames: n,
      styles: s,
      style: r
    }),
    ...y,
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
El.classes = yt;
El.displayName = "@mantine/core/ComboboxOption";
const Pl = me((e) => {
  const { classNames: t, className: n, style: o, styles: r, id: s, onMouseDown: i, labelledBy: c, ...l } = se("ComboboxOptions", null, e), d = Ot(), f = Vt(s);
  return m.useEffect(() => {
    d.store.setListId(f);
  }, [f]), /* @__PURE__ */ a.jsx(oe, {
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
Pl.classes = yt;
Pl.displayName = "@mantine/core/ComboboxOptions";
const Pw = {
  withAriaAttributes: !0,
  withKeyboardNavigation: !0
}, Tl = me((e) => {
  const { classNames: t, styles: n, unstyled: o, vars: r, withAriaAttributes: s, onKeyDown: i, onClick: c, withKeyboardNavigation: l, size: d, ref: f, ...p } = se("ComboboxSearch", Pw, e), h = Ot(), v = h.getStyles("search"), g = Sl({
    targetType: "input",
    withAriaAttributes: s,
    withKeyboardNavigation: l,
    withExpandedAttribute: !1,
    onKeyDown: i,
    onClick: c,
    autoComplete: "off"
  });
  return /* @__PURE__ */ a.jsx(_t, {
    ref: We(f, h.store.searchRef),
    classNames: [{ input: v.className }, t],
    styles: [{ input: v.style }, n],
    size: d || h.size,
    ...g,
    ...p,
    __staticSelector: "Combobox"
  });
});
Tl.classes = yt;
Tl.displayName = "@mantine/core/ComboboxSearch";
const Tw = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, Dp = me((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: i, autoComplete: c, ref: l, ...d } = se("ComboboxTarget", Tw, e), f = Ua(t);
  if (!f) throw new Error("Combobox.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const p = Ot(), h = Sl({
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
  return /* @__PURE__ */ a.jsx(Rt.Target, {
    refProp: n,
    ref: We(l, p.store.targetRef),
    children: v
  });
});
Dp.displayName = "@mantine/core/ComboboxTarget";
function Rw(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function Mw(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function Iw(e) {
  for (let t = 0; t < e.length; t += 1) if (!e[t].hasAttribute("data-combobox-disabled")) return t;
  return -1;
}
function Rl({ defaultOpened: e, opened: t, onOpenedChange: n, onDropdownClose: o, onDropdownOpen: r, loop: s = !0, scrollBehavior: i = "instant" } = {}) {
  const [c, l] = ft({
    value: t,
    defaultValue: e,
    finalValue: !1,
    onChange: n
  }), d = m.useRef(null), f = m.useRef(-1), p = m.useRef(null), h = m.useRef(null), v = m.useRef(-1), g = m.useRef(-1), y = m.useRef(-1), w = m.useCallback((R = "unknown") => {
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
    const R = rn(h.current);
    ta(`#${d.current} [data-combobox-selected]`, R)?.removeAttribute("data-combobox-selected");
  }, []), k = m.useCallback((R) => {
    const E = rn(h.current), M = ta(`#${d.current}`, E), $ = M ? gn("[data-combobox-option]", M) : null;
    if (!$) return null;
    const H = R >= $.length ? 0 : R < 0 ? $.length - 1 : R;
    return f.current = H, $?.[H] && !$[H].hasAttribute("data-combobox-disabled") ? (j(), $[H].setAttribute("data-combobox-selected", "true"), $[H].scrollIntoView({
      block: "nearest",
      behavior: i
    }), $[H].id) : null;
  }, [i, j]), T = m.useCallback(() => {
    const R = rn(h.current), E = ta(`#${d.current} [data-combobox-active]`, R);
    if (E) {
      const M = gn(`#${d.current} [data-combobox-option]`, R).findIndex(($) => $ === E);
      return k(M);
    }
    return k(0);
  }, [k]), A = m.useCallback(() => {
    const R = rn(h.current), E = gn(`#${d.current} [data-combobox-option]`, R);
    return k(Mw(f.current, E, s));
  }, [k, s]), L = m.useCallback(() => {
    const R = rn(h.current), E = gn(`#${d.current} [data-combobox-option]`, R);
    return k(Rw(f.current, E, s));
  }, [k, s]), C = m.useCallback(() => {
    const R = rn(h.current), E = gn(`#${d.current} [data-combobox-option]`, R);
    return k(Iw(E));
  }, [k]), I = m.useCallback((R = "selected", E) => {
    if (typeof R == "number") {
      f.current = R;
      const M = rn(h.current), $ = gn(`#${d.current} [data-combobox-option]`, M);
      E?.scrollIntoView && $[R]?.scrollIntoView({
        block: "nearest",
        behavior: i
      });
      return;
    }
    y.current = window.setTimeout(() => {
      const M = rn(h.current), $ = gn(`#${d.current} [data-combobox-option]`, M), H = $.findIndex((K) => K.hasAttribute(`data-combobox-${R}`));
      f.current = H, E?.scrollIntoView && $[H]?.scrollIntoView({
        block: "nearest",
        behavior: i
      });
    }, 0);
  }, []), P = m.useCallback(() => {
    f.current = -1, j();
  }, [j]), z = m.useCallback(() => {
    const R = rn(h.current);
    gn(`#${d.current} [data-combobox-option]`, R)?.[f.current]?.click();
  }, []), D = m.useCallback((R) => {
    d.current = R;
  }, []), F = m.useCallback(() => {
    v.current = window.setTimeout(() => p.current?.focus(), 0);
  }, []), _ = m.useCallback(() => {
    g.current = window.setTimeout(() => h.current?.focus(), 0);
  }, []), V = m.useCallback(() => f.current, []);
  return m.useEffect(() => () => {
    window.clearTimeout(v.current), window.clearTimeout(g.current), window.clearTimeout(y.current);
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
    updateSelectedOptionIndex: I,
    listId: d.current,
    setListId: D,
    clickSelectedOption: z,
    searchRef: p,
    focusSearchInput: F,
    targetRef: h,
    focusTarget: _
  };
}
const Aw = {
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
}, Lp = Oe((e, { size: t, dropdownPadding: n }) => ({
  options: {
    "--combobox-option-fz": Sa(t),
    "--combobox-option-padding": _e(t, "combobox-option-padding")
  },
  dropdown: {
    "--combobox-padding": n === void 0 ? void 0 : Be(n),
    "--combobox-option-fz": Sa(t),
    "--combobox-option-padding": _e(t, "combobox-option-padding")
  }
})), Ee = (e) => {
  const t = se("Combobox", Aw, e), { classNames: n, styles: o, unstyled: r, children: s, store: i, vars: c, onOptionSubmit: l, onClose: d, size: f, dropdownPadding: p, resetSelectionOnOptionHover: h, __staticSelector: v, readOnly: g, attributes: y, floatingHeight: w, middlewares: x, ...N } = t, j = w === "viewport" ? {
    ...x,
    flip: !1,
    size: {
      ...typeof x?.size == "object" ? x.size : {},
      padding: typeof x?.size == "object" && x.size.padding !== void 0 ? x.size.padding : 10,
      apply: ({ availableHeight: C, availableWidth: I, elements: P, ...z }) => {
        P.floating.style.setProperty("--combobox-floating-max-height", `${C}px`);
        const D = x?.size;
        typeof D == "object" && D.apply ? D.apply({
          availableHeight: C,
          availableWidth: I,
          elements: P,
          ...z
        }) : D && Object.assign(P.floating.style, {
          maxWidth: `${I}px`,
          maxHeight: `${C}px`
        });
      }
    }
  } : x, k = Rl(), T = i || k, A = Ie({
    name: v || "Combobox",
    classes: yt,
    props: t,
    classNames: n,
    styles: o,
    unstyled: r,
    attributes: y,
    vars: c,
    varsResolver: Lp
  }), L = () => {
    d?.(), T.closeDropdown();
  };
  return /* @__PURE__ */ a.jsx(Cw, {
    value: {
      getStyles: A,
      store: T,
      onOptionSubmit: l,
      size: f,
      resetSelectionOnOptionHover: h,
      readOnly: g,
      floatingHeight: w
    },
    children: /* @__PURE__ */ a.jsx(Rt, {
      opened: T.dropdownOpened,
      ...N,
      middlewares: j,
      onChange: (C) => !C && L(),
      withRoles: !1,
      unstyled: r,
      children: s
    })
  });
}, Dw = (e) => e;
Ee.extend = Dw;
Ee.classes = yt;
Ee.varsResolver = Lp;
Ee.displayName = "@mantine/core/Combobox";
Ee.Target = Dp;
Ee.Dropdown = xl;
Ee.Options = Pl;
Ee.Option = El;
Ee.Search = Tl;
Ee.Empty = jl;
Ee.Chevron = vs;
Ee.Footer = kl;
Ee.Header = Nl;
Ee.EventsTarget = Ip;
Ee.DropdownTarget = Mp;
Ee.Group = Cl;
Ee.ClearButton = Rp;
Ee.HiddenInput = Ap;
function Op({ children: e, role: t }) {
  const n = m.use(Wy);
  return n ? /* @__PURE__ */ a.jsx("div", {
    role: t,
    "aria-labelledby": n.labelId,
    "aria-describedby": n.describedBy,
    children: e
  }) : /* @__PURE__ */ a.jsx(a.Fragment, { children: e });
}
const Ml = m.createContext(null), Lw = { hiddenInputValuesSeparator: "," }, Il = ao(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: i, readOnly: c, name: l, hiddenInputValuesSeparator: d, hiddenInputProps: f, maxSelectedValues: p, disabled: h, ...v } = se("CheckboxGroup", Lw, e), [g, y] = ft({
    value: t,
    defaultValue: n,
    finalValue: [],
    onChange: o
  }), w = (j) => {
    const k = typeof j == "string" ? j : j.currentTarget.value;
    if (c) return;
    const T = g.includes(k);
    !T && p && g.length >= p || y(T ? g.filter((A) => A !== k) : [...g, k]);
  }, x = (j) => {
    if (h) return !0;
    if (!p) return !1;
    const k = g.includes(j), T = g.length >= p;
    return !k && T;
  }, N = g.join(d);
  return /* @__PURE__ */ a.jsx(Ml, {
    value: {
      value: g,
      onChange: w,
      size: r,
      isDisabled: x
    },
    children: /* @__PURE__ */ a.jsxs(_t.Wrapper, {
      size: r,
      ...s,
      ...v,
      labelElement: "div",
      __staticSelector: "CheckboxGroup",
      children: [/* @__PURE__ */ a.jsx(Op, {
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
Il.classes = _t.Wrapper.classes;
Il.displayName = "@mantine/core/CheckboxGroup";
var $p = { card: "m_26775b0a" };
const zp = m.createContext(null), Ow = { withBorder: !0 }, Fp = Oe((e, { radius: t }) => ({ card: { "--card-radius": kt(t) } })), ii = me((e) => {
  const t = se("CheckboxCard", Ow, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, checked: l, mod: d, withBorder: f, value: p, onClick: h, defaultChecked: v, onChange: g, indeterminate: y, attributes: w, ...x } = t, N = Ie({
    name: "CheckboxCard",
    classes: $p,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: w,
    vars: c,
    varsResolver: Fp,
    rootSelector: "card"
  }), j = m.use(Ml), k = typeof l == "boolean" ? l : j ? j.value.includes(p || "") : void 0, [T, A] = ft({
    value: k,
    defaultValue: v,
    finalValue: !1,
    onChange: g
  });
  return /* @__PURE__ */ a.jsx(zp, {
    value: {
      checked: T,
      indeterminate: y
    },
    children: /* @__PURE__ */ a.jsx(ln, {
      mod: [{
        "with-border": f,
        checked: T,
        indeterminate: y
      }, d],
      ...N("card"),
      ...x,
      role: "checkbox",
      "aria-checked": y ? "mixed" : T,
      onClick: (L) => {
        h?.(L), j?.onChange(p || ""), A(!T);
      }
    })
  });
});
ii.displayName = "@mantine/core/CheckboxCard";
ii.classes = $p;
ii.varsResolver = Fp;
var _p = {
  indicator: "m_5e5256ee",
  icon: "m_1b1c543a",
  "indicator--outline": "m_76e20374"
};
const $w = {
  icon: uf,
  variant: "filled",
  radius: "sm"
}, Bp = Oe((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: i }) => {
  const c = Qa({
    color: n || e.primaryColor,
    theme: e
  }), l = c.isThemeColor && c.shade === void 0 ? `var(--mantine-color-${c.color}-outline)` : c.color;
  return { indicator: {
    "--checkbox-size": _e(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : kt(t),
    "--checkbox-color": s === "outline" ? l : ot(n, e),
    "--checkbox-icon-color": r ? ot(r, e) : ms(i, e) ? Sr({
      color: n,
      theme: e,
      autoContrast: i
    }) : void 0
  } };
}), ci = me((e) => {
  const t = se("CheckboxIndicator", $w, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, icon: l, indeterminate: d, radius: f, color: p, iconColor: h, autoContrast: v, checked: g, mod: y, variant: w, disabled: x, attributes: N, ...j } = t, k = Ie({
    name: "CheckboxIndicator",
    classes: _p,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: N,
    vars: c,
    varsResolver: Bp,
    rootSelector: "indicator"
  }), T = m.use(zp), A = typeof d == "boolean" ? d : T?.indeterminate, L = typeof g == "boolean" || typeof d == "boolean" ? g || d : T?.checked || T?.indeterminate || !1;
  return /* @__PURE__ */ a.jsx(oe, {
    ...k("indicator", { variant: w }),
    variant: w,
    mod: [{
      checked: L,
      disabled: x
    }, y],
    ...j,
    children: /* @__PURE__ */ a.jsx(l, {
      indeterminate: A,
      ...k("icon")
    })
  });
});
ci.displayName = "@mantine/core/CheckboxIndicator";
ci.classes = _p;
ci.varsResolver = Bp;
var Vp = {
  root: "m_5f75b09e",
  body: "m_5f6e695e",
  labelWrapper: "m_d3ea56bb",
  label: "m_8ee546b8",
  description: "m_328f68c0",
  error: "m_8e8a99cc"
};
const zw = Vp;
function Al({ __staticSelector: e, __stylesApiProps: t, className: n, classNames: o, styles: r, unstyled: s, children: i, label: c, description: l, id: d, disabled: f, error: p, size: h, labelPosition: v = "left", bodyElement: g = "div", labelElement: y = "label", variant: w, style: x, vars: N, mod: j, attributes: k, ...T }) {
  const A = Ie({
    name: e,
    props: t,
    className: n,
    style: x,
    classes: Vp,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: k
  }), L = l ? `${d}-description` : void 0, C = p && typeof p != "boolean" ? `${d}-error` : void 0;
  return /* @__PURE__ */ a.jsx(oe, {
    ...A("root"),
    __vars: {
      "--label-fz": Sa(h),
      "--label-lh": _e(h, "label-lh")
    },
    mod: [{ "label-position": v }, j],
    variant: w,
    size: h,
    ...T,
    children: /* @__PURE__ */ a.jsxs(oe, {
      component: g,
      htmlFor: g === "label" ? d : void 0,
      ...A("body"),
      children: [i, /* @__PURE__ */ a.jsxs("div", {
        ...A("labelWrapper"),
        "data-disabled": f || void 0,
        children: [
          c && /* @__PURE__ */ a.jsx(oe, {
            component: y,
            htmlFor: y === "label" ? d : void 0,
            ...A("label"),
            "data-disabled": f || void 0,
            children: c
          }),
          l && /* @__PURE__ */ a.jsx(_t.Description, {
            id: L,
            size: h,
            __inheritStyles: !1,
            ...A("description"),
            children: l
          }),
          p && typeof p != "boolean" && /* @__PURE__ */ a.jsx(_t.Error, {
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
Al.displayName = "@mantine/core/InlineInput";
var Hp = {
  root: "m_bf2d988c",
  inner: "m_26062bec",
  input: "m_26063560",
  icon: "m_bf295423",
  "input--outline": "m_215c4542"
};
const Fw = {
  labelPosition: "right",
  icon: uf,
  withErrorStyles: !0,
  variant: "filled",
  radius: "sm"
}, qp = Oe((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: i }) => {
  const c = Qa({
    color: n || e.primaryColor,
    theme: e
  }), l = c.isThemeColor && c.shade === void 0 ? `var(--mantine-color-${c.color}-outline)` : c.color;
  return { root: {
    "--checkbox-size": _e(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : kt(t),
    "--checkbox-color": s === "outline" ? l : ot(n, e),
    "--checkbox-icon-color": r ? ot(r, e) : ms(i, e) ? Sr({
      color: n,
      theme: e,
      autoContrast: i
    }) : void 0
  } };
}), dn = me((e) => {
  const t = se("Checkbox", Fw, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, color: l, label: d, id: f, size: p, radius: h, wrapperProps: v, checked: g, labelPosition: y, description: w, error: x, disabled: N, variant: j, indeterminate: k, icon: T, rootRef: A, iconColor: L, onChange: C, autoContrast: I, mod: P, attributes: z, readOnly: D, onClick: F, withErrorStyles: _, ref: V, ...R } = t, E = m.useRef(null), M = m.use(Ml), $ = p || M?.size, H = Ie({
    name: "Checkbox",
    props: t,
    classes: Hp,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: z,
    vars: c,
    varsResolver: qp
  }), { styleProps: K, rest: O } = zf(R), Y = Vt(f), Q = [
    w ? `${Y}-description` : void 0,
    x && typeof x != "boolean" ? `${Y}-error` : void 0,
    O["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, ae = {
    checked: M?.value.includes(O.value) ?? g,
    onChange: (B) => {
      D || (M?.onChange(B), C?.(B));
    }
  }, ie = M?.isDisabled?.(O.value) ?? !1, ce = N || ie;
  return m.useEffect(() => {
    E.current && (E.current.indeterminate = k || !1, k ? E.current.setAttribute("data-indeterminate", "true") : E.current.removeAttribute("data-indeterminate"));
  }, [k]), /* @__PURE__ */ a.jsx(Al, {
    ...H("root"),
    __staticSelector: "Checkbox",
    __stylesApiProps: t,
    id: Y,
    size: $,
    labelPosition: y,
    label: d,
    description: w,
    error: x,
    disabled: ce,
    classNames: n,
    styles: s,
    unstyled: i,
    "data-checked": ae.checked || g || void 0,
    variant: j,
    ref: A,
    mod: P,
    attributes: z,
    inert: O.inert,
    ...K,
    ...v,
    children: /* @__PURE__ */ a.jsxs(oe, {
      ...H("inner"),
      mod: { labelPosition: y },
      children: [/* @__PURE__ */ a.jsx(oe, {
        component: "input",
        id: Y,
        ref: We(E, V),
        mod: {
          error: !!x,
          "with-error-styles": _
        },
        ...H("input", {
          focusable: !0,
          variant: j
        }),
        ...O,
        ...ae,
        "aria-describedby": Q,
        disabled: ce,
        inert: O.inert,
        type: "checkbox",
        onClick: (B) => {
          D && ae.checked === void 0 && B.preventDefault(), F?.(B);
        }
      }), /* @__PURE__ */ a.jsx(T, {
        indeterminate: k,
        ...H("icon")
      })]
    })
  });
});
dn.classes = {
  ...Hp,
  ...zw
};
dn.varsResolver = qp;
dn.displayName = "@mantine/core/Checkbox";
dn.Group = Il;
dn.Indicator = ci;
dn.Card = ii;
function Xr(e) {
  return "group" in e;
}
function Wp({ options: e, search: t, limit: n }) {
  const o = t.trim().toLowerCase(), r = [];
  for (let s = 0; s < e.length; s += 1) {
    const i = e[s];
    if (r.length === n) return r;
    Xr(i) && r.push({
      group: i.group,
      items: Wp({
        options: i.items,
        search: t,
        limit: n - r.length
      })
    }), Xr(i) || i.label.toLowerCase().includes(o) && r.push(i);
  }
  return r;
}
function _w(e) {
  if (e.length === 0) return !0;
  for (const t of e)
    if (!("group" in t) || t.items.length > 0) return !1;
  return !0;
}
function Up(e, t = /* @__PURE__ */ new Set()) {
  if (Array.isArray(e))
    for (const n of e) if (Xr(n)) Up(n.items, t);
    else {
      if (typeof n.value > "u") throw new Error("[@mantine/core] Each option must have value property");
      if (t.has(n.value)) throw new Error(`[@mantine/core] Duplicate options are not supported. Option with value "${n.value}" was provided more than once`);
      t.add(n.value);
    }
}
function Bw(e, t) {
  return Array.isArray(e) ? e.includes(t) : e === t;
}
function Kp({ data: e, withCheckIcon: t, withAlignedLabels: n, value: o, checkIconPosition: r, unstyled: s, renderOption: i }) {
  if (!Xr(e)) {
    const l = Bw(o, e.value), d = t && (l ? /* @__PURE__ */ a.jsx(ff, { className: yt.optionsDropdownCheckIcon }) : n ? /* @__PURE__ */ a.jsx("div", { className: yt.optionsDropdownCheckPlaceholder }) : null), f = /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      r === "left" && d,
      /* @__PURE__ */ a.jsx("span", { children: e.label }),
      r === "right" && d
    ] });
    return /* @__PURE__ */ a.jsx(Ee.Option, {
      value: e.value,
      disabled: e.disabled,
      className: Mn({ [yt.optionsDropdownOption]: !s }),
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
  const c = e.items.map((l) => /* @__PURE__ */ a.jsx(Kp, {
    data: l,
    value: o,
    unstyled: s,
    withCheckIcon: t,
    withAlignedLabels: n,
    checkIconPosition: r,
    renderOption: i
  }, `${l.value}`));
  return /* @__PURE__ */ a.jsx(Ee.Group, {
    label: e.group,
    children: c
  });
}
function Vw({ data: e, hidden: t, hiddenWhenEmpty: n, filter: o, search: r, limit: s, maxDropdownHeight: i, floatingHeight: c, withScrollArea: l = !0, filterOptions: d = !0, withCheckIcon: f = !1, withAlignedLabels: p = !1, value: h, checkIconPosition: v, nothingFoundMessage: g, unstyled: y, labelId: w, renderOption: x, scrollAreaProps: N, "aria-label": j }) {
  const k = Ot();
  Up(e);
  const T = typeof r == "string" ? (o || Wp)({
    options: e,
    search: d ? r : "",
    limit: s ?? 1 / 0
  }) : e, A = _w(T), L = T.map((C, I) => /* @__PURE__ */ a.jsx(Kp, {
    data: C,
    withCheckIcon: f,
    withAlignedLabels: p,
    value: h,
    checkIconPosition: v,
    unstyled: y,
    renderOption: x
  }, Xr(C) ? `group-${typeof C.group == "string" ? C.group : I}` : `${C.value}`));
  return /* @__PURE__ */ a.jsx(Ee.Dropdown, {
    hidden: t || n && A,
    "data-composed": !0,
    children: /* @__PURE__ */ a.jsxs(Ee.Options, {
      labelledBy: w,
      "aria-label": j,
      children: [l ? /* @__PURE__ */ a.jsx(pn.Autosize, {
        mah: (c ?? k.floatingHeight) === "viewport" ? "var(--combobox-floating-options-max-height)" : i ?? 220,
        type: "scroll",
        scrollbarSize: "var(--combobox-padding)",
        offsetScrollbars: "y",
        ...N,
        children: L
      }) : L, A && g && /* @__PURE__ */ a.jsx(Ee.Empty, { children: g })]
    })
  });
}
function Hw(e) {
  const t = e.currentTarget;
  return rn(t).activeElement !== t;
}
var Gp = {
  root: "m_de3d2490",
  colorOverlay: "m_862f3d1b",
  shadowOverlay: "m_98ae7f22",
  alphaOverlay: "m_95709ac0",
  childrenOverlay: "m_93e74e3"
};
const Kd = { withShadow: !0 }, Yp = Oe((e, { radius: t, size: n }) => ({ root: {
  "--cs-radius": t === void 0 ? void 0 : kt(t),
  "--cs-size": Be(n)
} })), To = Of((e) => {
  const t = se("ColorSwatch", Kd, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, color: l, radius: d, withShadow: f, children: p, attributes: h, ...v } = se("ColorSwatch", Kd, t), g = Ie({
    name: "ColorSwatch",
    props: t,
    classes: Gp,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: h,
    vars: c,
    varsResolver: Yp
  });
  return /* @__PURE__ */ a.jsxs(oe, {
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
To.classes = Gp;
To.varsResolver = Yp;
To.displayName = "@mantine/core/ColorSwatch";
function zt(e, t = 0, n = 10 ** t) {
  return Math.round(n * e) / n;
}
function qw({ h: e, s: t, l: n, a: o }) {
  const r = t * ((n < 50 ? n : 100 - n) / 100);
  return {
    h: e,
    s: r > 0 ? 2 * r / (n + r) * 100 : 0,
    v: n + r,
    a: o
  };
}
const Ww = {
  grad: 360 / 400,
  turn: 360,
  rad: 360 / (Math.PI * 2)
};
function Uw(e, t = "deg") {
  return Number(e) * (Ww[t] || 1);
}
const Kw = /hsla?\(?\s*(-?\d*\.?\d+)(deg|rad|grad|turn)?[,\s]+(-?\d*\.?\d+)%?[,\s]+(-?\d*\.?\d+)%?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function Gd(e) {
  const t = Kw.exec(e);
  return t ? qw({
    h: Uw(t[1], t[2]),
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
function jc({ r: e, g: t, b: n, a: o }) {
  const r = Math.max(e, t, n), s = r - Math.min(e, t, n), i = s ? r === e ? (t - n) / s : r === t ? 2 + (n - e) / s : 4 + (e - t) / s : 0;
  return {
    h: zt(60 * (i < 0 ? i + 6 : i), 3),
    s: zt(r ? s / r * 100 : 0, 3),
    v: zt(r / 255 * 100, 3),
    a: o
  };
}
function Sc(e) {
  const t = e[0] === "#" ? e.slice(1) : e;
  return t.length === 3 ? jc({
    r: parseInt(t[0] + t[0], 16),
    g: parseInt(t[1] + t[1], 16),
    b: parseInt(t[2] + t[2], 16),
    a: 1
  }) : jc({
    r: parseInt(t.slice(0, 2), 16),
    g: parseInt(t.slice(2, 4), 16),
    b: parseInt(t.slice(4, 6), 16),
    a: 1
  });
}
function Gw(e) {
  const t = e[0] === "#" ? e.slice(1) : e, n = (s) => zt(parseInt(s, 16) / 255, 3);
  if (t.length === 4) {
    const s = t.slice(0, 3), i = n(t[3] + t[3]);
    return {
      ...Sc(s),
      a: i
    };
  }
  const o = t.slice(0, 6), r = n(t.slice(6, 8));
  return {
    ...Sc(o),
    a: r
  };
}
const Yw = /rgba?\(?\s*(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function Yd(e) {
  const t = Yw.exec(e);
  return t ? jc({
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
const Xp = {
  hex: /^#?([0-9A-F]{3}){1,2}$/i,
  hexa: /^#?([0-9A-F]{4}){1,2}$/i,
  rgb: /^rgb\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  rgba: /^rgba\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  hsl: /hsl\(\s*(\d+)\s*,\s*(\d+(?:\.\d+)?%)\s*,\s*(\d+(?:\.\d+)?%)\)/i,
  hsla: /^hsla\((\d+),\s*([\d.]+)%,\s*([\d.]+)%,\s*(\d*(?:\.\d+)?)\)$/i
}, Xw = {
  hex: Sc,
  hexa: Gw,
  rgb: Yd,
  rgba: Yd,
  hsl: Gd,
  hsla: Gd
};
function zr(e) {
  for (const [, t] of Object.entries(Xp)) if (t.test(e)) return !0;
  return !1;
}
function mo(e) {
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
  for (const [n, o] of Object.entries(Xp)) if (o.test(t)) return Xw[n](t);
  return {
    h: 0,
    s: 0,
    v: 0,
    a: 1
  };
}
const li = m.createContext(null);
function Dl({ position: e, ...t }) {
  return /* @__PURE__ */ a.jsx(oe, {
    __vars: {
      "--thumb-y-offset": `${e.y * 100}%`,
      "--thumb-x-offset": `${e.x * 100}%`
    },
    ...t
  });
}
Dl.displayName = "@mantine/core/ColorPickerThumb";
var di = {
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
const Cr = me((e) => {
  const t = se("ColorSlider", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, onChange: l, onChangeEnd: d, maxValue: f, round: p, size: h = "md", focusable: v = !0, value: g, overlays: y, thumbColor: w = "transparent", onScrubStart: x, onScrubEnd: N, __staticSelector: j = "ColorPicker", attributes: k, ref: T, ...A } = t, L = Ie({
    name: j,
    classes: di,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: k,
    rootSelector: "slider"
  }), C = m.use(li)?.getStyles || L, I = Po(), [P, z] = m.useState({
    y: 0,
    x: g / f
  }), D = m.useRef(P), F = (M) => p ? Math.round(M * f) : M * f, { ref: _ } = Bf(({ x: M, y: $ }) => {
    D.current = {
      x: M,
      y: $
    }, l?.(F(M));
  }, {
    onScrubEnd: () => {
      const { x: M } = D.current;
      d?.(F(M)), N?.();
    },
    onScrubStart: x
  });
  sr(() => {
    z({
      y: 0,
      x: g / f
    });
  }, [g]);
  const V = (M, $) => {
    M.preventDefault();
    const H = _f($);
    l?.(F(H.x)), d?.(F(H.x));
  }, R = (M) => {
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
  }, E = y.map((M, $) => /* @__PURE__ */ m.createElement("div", {
    ...C("sliderOverlay"),
    style: M,
    key: $
  }));
  return /* @__PURE__ */ a.jsxs(oe, {
    ...A,
    ref: We(_, T),
    ...C("slider"),
    size: h,
    role: "slider",
    "aria-valuenow": g,
    "aria-valuemax": f,
    "aria-valuemin": 0,
    tabIndex: v ? 0 : -1,
    onKeyDown: R,
    "data-focus-ring": I.focusRing,
    __vars: { "--cp-thumb-size": `var(--cp-thumb-size-${h})` },
    children: [E, /* @__PURE__ */ a.jsx(Dl, {
      position: P,
      ...C("thumb", { style: {
        top: Be(1),
        background: w
      } })
    })]
  });
});
Cr.displayName = "@mantine/core/ColorSlider";
Cr.classes = di;
const Jw = { __staticSelector: "AlphaSlider" }, Ll = me((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = se("AlphaSlider", Jw, e);
  return /* @__PURE__ */ a.jsx(Cr, {
    ...s,
    value: t,
    onChange: (i) => n?.(zt(i, 2)),
    onChangeEnd: (i) => o?.(zt(i, 2)),
    maxValue: 1,
    round: !1,
    "data-alpha": !0,
    overlays: [
      {
        backgroundImage: "linear-gradient(45deg, var(--slider-checkers) 25%, transparent 25%), linear-gradient(-45deg, var(--slider-checkers) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, var(--slider-checkers) 75%), linear-gradient(-45deg, var(--mantine-color-body) 75%, var(--slider-checkers) 75%)",
        backgroundSize: `${Be(8)} ${Be(8)}`,
        backgroundPosition: `0 0, 0 ${Be(4)}, ${Be(4)} ${Be(-4)}, ${Be(-4)} 0`
      },
      { backgroundImage: `linear-gradient(90deg, transparent, ${r})` },
      { boxShadow: `rgba(0, 0, 0, .1) 0 0 0 ${Be(1)} inset, rgb(0, 0, 0, .15) 0 0 ${Be(4)} inset` }
    ]
  });
});
Ll.displayName = "@mantine/core/AlphaSlider";
Ll.classes = Cr.classes;
function Jp({ h: e, s: t, v: n, a: o }) {
  const r = e / 360 * 6, s = t / 100, i = n / 100, c = Math.floor(r), l = i * (1 - s), d = i * (1 - (r - c) * s), f = i * (1 - (1 - r + c) * s), p = c % 6;
  return {
    r: zt([
      i,
      d,
      l,
      l,
      f,
      i
    ][p] * 255),
    g: zt([
      f,
      i,
      i,
      d,
      l,
      l
    ][p] * 255),
    b: zt([
      l,
      l,
      f,
      i,
      i,
      d
    ][p] * 255),
    a: zt(o, 2)
  };
}
function Xd(e, t) {
  const { r: n, g: o, b: r, a: s } = Jp(e);
  return t ? `rgba(${n}, ${o}, ${r}, ${zt(s, 2)})` : `rgb(${n}, ${o}, ${r})`;
}
function Jd({ h: e, s: t, v: n, a: o }, r) {
  const s = (200 - t) * n / 100, i = {
    h: Math.round(e),
    s: Math.round(s > 0 && s < 200 ? t * n / 100 / (s <= 100 ? s : 200 - s) * 100 : 0),
    l: Math.round(s / 2)
  };
  return r ? `hsla(${i.h}, ${i.s}%, ${i.l}%, ${zt(o, 2)})` : `hsl(${i.h}, ${i.s}%, ${i.l}%)`;
}
function ra(e) {
  const t = e.toString(16);
  return t.length < 2 ? `0${t}` : t;
}
function Zp(e) {
  const { r: t, g: n, b: o } = Jp(e);
  return `#${ra(t)}${ra(n)}${ra(o)}`;
}
function Zw(e) {
  const t = Math.round(e.a * 255);
  return `${Zp(e)}${ra(t)}`;
}
const Yi = {
  hex: Zp,
  hexa: (e) => Zw(e),
  rgb: (e) => Xd(e, !1),
  rgba: (e) => Xd(e, !0),
  hsl: (e) => Jd(e, !1),
  hsla: (e) => Jd(e, !0)
};
function Yt(e, t) {
  return t ? e in Yi ? Yi[e](t) : Yi.hex(t) : "#000000";
}
const Qw = { __staticSelector: "HueSlider" }, Ol = me((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = se("HueSlider", Qw, e);
  return /* @__PURE__ */ a.jsx(Cr, {
    ...s,
    value: t,
    onChange: n,
    onChangeEnd: o,
    maxValue: 360,
    thumbColor: `hsl(${t}, 100%, 50%)`,
    round: !0,
    "data-hue": !0,
    overlays: [{ backgroundImage: "linear-gradient(to right,hsl(0,100%,50%),hsl(60,100%,50%),hsl(120,100%,50%),hsl(170,100%,50%),hsl(240,100%,50%),hsl(300,100%,50%),hsl(360,100%,50%))" }, { boxShadow: `rgba(0, 0, 0, .1) 0 0 0 ${Be(1)} inset, rgb(0, 0, 0, .15) 0 0 ${Be(4)} inset` }]
  });
});
Ol.displayName = "@mantine/core/HueSlider";
Ol.classes = Cr.classes;
function Qp({ className: e, onChange: t, onChangeEnd: n, value: o, saturationLabel: r, focusable: s = !0, size: i, color: c, onScrubStart: l, onScrubEnd: d, ...f }) {
  const { getStyles: p } = m.use(li), [h, v] = m.useState({
    x: o.s / 100,
    y: 1 - o.v / 100
  }), g = m.useRef(h), { ref: y } = Bf(({ x: N, y: j }) => {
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
    const k = _f(j);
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
  return /* @__PURE__ */ a.jsxs(oe, {
    ...p("saturation"),
    ref: y,
    ...f,
    role: "slider",
    "aria-label": r,
    "aria-valuenow": h.x,
    "aria-valuetext": Yt("rgba", o),
    tabIndex: s ? 0 : -1,
    onKeyDown: x,
    children: [
      /* @__PURE__ */ a.jsx("div", { ...p("saturationOverlay", { style: { backgroundColor: `hsl(${o.h}, 100%, 50%)` } }) }),
      /* @__PURE__ */ a.jsx("div", { ...p("saturationOverlay", { style: { backgroundImage: "linear-gradient(90deg, #fff, transparent)" } }) }),
      /* @__PURE__ */ a.jsx("div", { ...p("saturationOverlay", { style: { backgroundImage: "linear-gradient(0deg, #000, transparent)" } }) }),
      /* @__PURE__ */ a.jsx(Dl, {
        position: h,
        ...p("thumb", { style: { backgroundColor: c } })
      })
    ]
  });
}
Qp.displayName = "@mantine/core/Saturation";
function eh({ className: e, datatype: t, setValue: n, onChangeEnd: o, size: r, focusable: s, data: i, swatchesPerRow: c, value: l, ...d }) {
  const f = m.use(li), p = i.map((h, v) => /* @__PURE__ */ m.createElement(To, {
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
  }, l === h && /* @__PURE__ */ a.jsx(ff, {
    size: "35%",
    color: Uy(h) < 0.5 ? "white" : "black"
  })));
  return /* @__PURE__ */ a.jsx(oe, {
    ...f.getStyles("swatches"),
    ...d,
    children: p
  });
}
eh.displayName = "@mantine/core/Swatches";
const ex = {
  swatchesPerRow: 7,
  withPicker: !0,
  focusable: !0,
  size: "md",
  __staticSelector: "ColorPicker"
}, th = Oe((e, { size: t, swatchesPerRow: n }) => ({ wrapper: {
  "--cp-preview-size": _e(t, "cp-preview-size"),
  "--cp-width": _e(t, "cp-width"),
  "--cp-body-spacing": Tt(t),
  "--cp-swatch-size": `${100 / n}%`,
  "--cp-thumb-size": _e(t, "cp-thumb-size"),
  "--cp-saturation-height": _e(t, "cp-saturation-height")
} })), ui = me((e) => {
  const t = se("ColorPicker", ex, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, format: l = "hex", value: d, defaultValue: f, onChange: p, onChangeEnd: h, withPicker: v, size: g, saturationLabel: y, hueLabel: w, alphaLabel: x, focusable: N, swatches: j, swatchesPerRow: k, fullWidth: T, onColorSwatchClick: A, __staticSelector: L, mod: C, attributes: I, name: P, hiddenInputProps: z, ...D } = t, F = Ie({
    name: L,
    props: t,
    classes: di,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: I,
    rootSelector: "wrapper",
    vars: c,
    varsResolver: th
  }), _ = m.useRef(l || "hex"), V = m.useRef(""), R = m.useRef(-1), E = m.useRef(!1), M = l === "hexa" || l === "rgba" || l === "hsla", [$, H, K] = ft({
    value: d,
    defaultValue: f,
    finalValue: "#FFFFFF",
    onChange: p
  }), [O, Y] = m.useState(mo($)), Q = () => {
    window.clearTimeout(R.current), E.current = !0;
  }, ae = () => {
    window.clearTimeout(R.current), R.current = window.setTimeout(() => {
      E.current = !1;
    }, 200);
  }, ie = (ce) => {
    Y((B) => {
      const fe = {
        ...B,
        ...ce
      };
      return V.current = Yt(_.current, fe), fe;
    }), H(V.current);
  };
  return sr(() => {
    typeof d == "string" && zr(d) && !E.current && Y(mo(d));
  }, [d]), sr(() => {
    _.current = l || "hex", H(Yt(_.current, O));
  }, [l]), /* @__PURE__ */ a.jsx(li, {
    value: {
      getStyles: F,
      unstyled: i
    },
    children: /* @__PURE__ */ a.jsxs(oe, {
      ...F("wrapper"),
      size: g,
      mod: [{ "full-width": T }, C],
      ...D,
      children: [
        P && /* @__PURE__ */ a.jsx("input", {
          type: "hidden",
          name: P,
          value: $,
          ...z
        }),
        v && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [/* @__PURE__ */ a.jsx(Qp, {
          value: O,
          onChange: ie,
          onChangeEnd: ({ s: ce, v: B }) => h?.(Yt(_.current, {
            ...O,
            s: ce,
            v: B
          })),
          color: $,
          size: g,
          focusable: N,
          saturationLabel: y,
          onScrubStart: Q,
          onScrubEnd: ae
        }), /* @__PURE__ */ a.jsxs("div", {
          ...F("body"),
          children: [/* @__PURE__ */ a.jsxs("div", {
            ...F("sliders"),
            children: [/* @__PURE__ */ a.jsx(Ol, {
              value: O.h,
              onChange: (ce) => ie({ h: ce }),
              onChangeEnd: (ce) => h?.(Yt(_.current, {
                ...O,
                h: ce
              })),
              size: g,
              focusable: N,
              "aria-label": w,
              onScrubStart: Q,
              onScrubEnd: ae
            }), M && /* @__PURE__ */ a.jsx(Ll, {
              value: O.a,
              onChange: (ce) => ie({ a: ce }),
              onChangeEnd: (ce) => {
                h?.(Yt(_.current, {
                  ...O,
                  a: ce
                }));
              },
              size: g,
              color: Yt("hex", O),
              focusable: N,
              "aria-label": x,
              onScrubStart: Q,
              onScrubEnd: ae
            })]
          }), M && /* @__PURE__ */ a.jsx(To, {
            color: $,
            radius: "sm",
            size: "var(--cp-preview-size)",
            ...F("preview")
          })]
        })] }),
        Array.isArray(j) && /* @__PURE__ */ a.jsx(eh, {
          data: j,
          swatchesPerRow: k,
          focusable: N,
          setValue: H,
          value: $,
          onChangeEnd: (ce) => {
            const B = Yt(l, mo(ce));
            A?.(B), h?.(B), K || Y(mo(ce));
          }
        })
      ]
    })
  });
});
ui.classes = di;
ui.varsResolver = th;
ui.displayName = "@mantine/core/ColorPicker";
function tx({ style: e, ...t }) {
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
var Zd = {
  eyeDropperIcon: "m_b077c2bc",
  eyeDropperButton: "m_66a028b5",
  colorPreview: "m_c5ccdcab",
  dropdown: "m_5ece2cd7"
};
const Qd = {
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
}, nh = Oe((e, { size: t }) => ({
  eyeDropperIcon: { "--ci-eye-dropper-icon-size": _e(t, "ci-eye-dropper-icon-size") },
  eyeDropperButton: { "--ci-button-size": _e(t, "ci-button-size") },
  colorPreview: { "--ci-preview-size": _e(t, "ci-preview-size") }
})), ys = me((e) => {
  const t = se([
    "Input",
    "InputWrapper",
    "ColorInput"
  ], Qd, e), { classNames: n, styles: o, unstyled: r, disallowInput: s, fixOnBlur: i, popoverProps: c, withPreview: l, withEyeDropper: d, eyeDropperIcon: f, closeOnColorSwatchClick: p, eyeDropperButtonProps: h, value: v, defaultValue: g, onChange: y, onChangeEnd: w, onClick: x, onFocus: N, onBlur: j, inputProps: k, format: T = "hex", wrapperProps: A, readOnly: L, withPicker: C, swatches: I, disabled: P, leftSection: z, rightSection: D, swatchesPerRow: F, fullWidth: _, ...V } = Gy("ColorInput", Qd, e), R = Ie({
    name: "ColorInput",
    props: t,
    classes: Zd,
    classNames: n,
    styles: o,
    unstyled: r,
    rootSelector: "wrapper",
    vars: t.vars,
    varsResolver: nh
  }), { resolvedClassNames: E, resolvedStyles: M } = ei({
    classNames: n,
    styles: o,
    props: t
  }), [$, H] = m.useState(!1), [K, O] = m.useState(""), [Y, Q] = ft({
    value: v,
    defaultValue: g,
    finalValue: "",
    onChange: y
  }), { supported: ae, open: ie } = ib(), ce = /* @__PURE__ */ a.jsx(cn, {
    ...h,
    ...R("eyeDropperButton", {
      className: h?.className,
      style: h?.style
    }),
    variant: "subtle",
    color: "gray",
    unstyled: r,
    onClick: () => ie().then((W) => {
      if (W?.sRGBHex) {
        const le = Yt(T, mo(W.sRGBHex));
        Q(le), w?.(le);
      }
    }).catch(() => {
    }),
    children: f || /* @__PURE__ */ a.jsx(tx, { ...R("eyeDropperIcon") })
  }), B = (W) => {
    N?.(W), H(!0);
  }, fe = (W) => {
    i && Q(K), j?.(W), H(!1);
  }, Z = (W) => {
    x?.(W), H(!0);
  };
  return m.useEffect(() => {
    (zr(Y) || Y.trim() === "") && O(Y);
  }, [Y]), sr(() => {
    zr(Y) && Q(Yt(T, mo(Y)));
  }, [T]), /* @__PURE__ */ a.jsx(_t.Wrapper, {
    ...A,
    classNames: E,
    styles: M,
    __staticSelector: "ColorInput",
    children: /* @__PURE__ */ a.jsxs(Rt, {
      __staticSelector: "ColorInput",
      position: "bottom-start",
      offset: 5,
      opened: $,
      width: _ ? "target" : void 0,
      ...c,
      classNames: E,
      styles: M,
      unstyled: r,
      withRoles: !1,
      disabled: L || C === !1 && (!Array.isArray(I) || I.length === 0),
      children: [/* @__PURE__ */ a.jsx(Rt.Target, { children: /* @__PURE__ */ a.jsx(_t, {
        autoComplete: "off",
        ...V,
        ...k,
        classNames: E,
        styles: M,
        disabled: P,
        __staticSelector: "ColorInput",
        onFocus: B,
        onBlur: fe,
        onClick: Z,
        spellCheck: !1,
        value: Y,
        onChange: (W) => {
          const le = W.currentTarget.value;
          Q(le), zr(le) && w?.(Yt(T, mo(le)));
        },
        leftSection: z || (l ? /* @__PURE__ */ a.jsx(To, {
          color: zr(Y) ? Y : "#fff",
          size: "var(--ci-preview-size)",
          ...R("colorPreview")
        }) : null),
        readOnly: s || L,
        pointer: s,
        unstyled: r,
        rightSection: D || (d && !P && !L && ae ? ce : null)
      }) }), /* @__PURE__ */ a.jsx(Rt.Dropdown, {
        onMouseDown: (W) => W.preventDefault(),
        className: Zd.dropdown,
        children: /* @__PURE__ */ a.jsx(ui, {
          __staticSelector: "ColorInput",
          value: Y,
          onChange: Q,
          onChangeEnd: w,
          format: T,
          swatches: I,
          swatchesPerRow: F,
          withPicker: C,
          size: k.size,
          focusable: !1,
          unstyled: r,
          styles: M,
          classNames: E,
          onColorSwatchClick: () => p && H(!1),
          attributes: A.attributes,
          fullWidth: _
        })
      })]
    })
  });
});
ys.classes = Lt.classes;
ys.varsResolver = nh;
ys.displayName = "@mantine/core/ColorInput";
var oh = {
  root: "m_3eebeb36",
  label: "m_9e365f20"
};
const nx = { orientation: "horizontal" }, rh = Oe((e, { color: t, variant: n, size: o }) => ({ root: {
  "--divider-color": t ? ot(t, e) : void 0,
  "--divider-border-style": n,
  "--divider-size": _e(o, "divider-size")
} })), fi = me((e) => {
  const t = se("Divider", nx, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, color: l, orientation: d, label: f, labelPosition: p, mod: h, attributes: v, ...g } = t, y = Ie({
    name: "Divider",
    classes: oh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: v,
    vars: c,
    varsResolver: rh
  });
  return /* @__PURE__ */ a.jsx(oe, {
    mod: [{
      orientation: d,
      withLabel: !!f
    }, h],
    role: "separator",
    ...y("root"),
    ...g,
    children: f && /* @__PURE__ */ a.jsx(oe, {
      component: "span",
      mod: { position: p },
      ...y("label"),
      children: f
    })
  });
});
fi.classes = oh;
fi.varsResolver = rh;
fi.displayName = "@mantine/core/Divider";
const sh = ao((e) => {
  const { onChange: t, children: n, multiple: o, accept: r, name: s, form: i, resetRef: c, disabled: l, capture: d, inputProps: f, ref: p, ...h } = se("FileButton", null, e), v = m.useRef(null), g = () => {
    !l && v.current?.click();
  }, y = (x) => {
    if (x.currentTarget.files === null) return t(o ? [] : null);
    t(o ? Array.from(x.currentTarget.files) : x.currentTarget.files[0] || null);
  };
  return pf(c, () => {
    v.current && (v.current.value = "");
  }), /* @__PURE__ */ a.jsxs(a.Fragment, { children: [/* @__PURE__ */ a.jsx("input", {
    style: { display: "none" },
    type: "file",
    accept: r,
    multiple: o,
    onChange: y,
    ref: We(p, v),
    name: s,
    form: i,
    capture: d,
    ...f
  }), n({
    onClick: g,
    ...h
  })] });
});
sh.displayName = "@mantine/core/FileButton";
const ox = ({ value: e }) => /* @__PURE__ */ a.jsx("div", {
  style: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },
  children: Array.isArray(e) ? e.map((t) => t.name).join(", ") : e?.name
}), rx = {
  valueComponent: ox,
  size: "sm"
}, pi = ao((e) => {
  const t = se([
    "Input",
    "InputWrapper",
    "FileInput"
  ], rx, e), { unstyled: n, vars: o, onChange: r, value: s, defaultValue: i, multiple: c, accept: l, name: d, form: f, valueComponent: p, clearable: h, clearSectionMode: v, clearButtonProps: g, readOnly: y, capture: w, fileInputProps: x, rightSection: N, size: j, placeholder: k, component: T, resetRef: A, classNames: L, styles: C, attributes: I, ...P } = t, z = m.useRef(null), { resolvedClassNames: D, resolvedStyles: F } = ei({
    classNames: L,
    styles: C,
    props: t
  }), [_, V] = ft({
    value: s,
    defaultValue: i,
    onChange: r,
    finalValue: c ? [] : null
  }), R = Array.isArray(_) ? _.length !== 0 : _ !== null, E = /* @__PURE__ */ a.jsx(Za, {
    ...g,
    variant: "subtle",
    onClick: () => V(c ? [] : null),
    size: j,
    unstyled: n
  }), M = h && R && !y;
  return m.useEffect(() => {
    (Array.isArray(_) && _.length === 0 || _ === null) && z.current?.();
  }, [_]), /* @__PURE__ */ a.jsx(sh, {
    onChange: V,
    multiple: c,
    accept: l,
    name: d,
    form: f,
    resetRef: We(z, A),
    disabled: y,
    capture: w,
    inputProps: x,
    children: ($) => /* @__PURE__ */ a.jsx(Lt, {
      component: T || "button",
      rightSection: N,
      __clearSection: E,
      __clearable: M,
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
      attributes: I,
      children: R ? /* @__PURE__ */ a.jsx(p, { value: _ }) : /* @__PURE__ */ a.jsx(_t.Placeholder, {
        __staticSelector: "FileInput",
        classNames: D,
        styles: F,
        attributes: I,
        children: k
      })
    })
  });
});
pi.classes = Lt.classes;
pi.displayName = "@mantine/core/FileInput";
const sx = [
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
], eu = {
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
function tu(e) {
  Object.keys(eu).forEach((t) => {
    e.style.setProperty(t, eu[t], "important");
  });
}
function ax(e) {
  const t = window.getComputedStyle(e);
  if (t === null) return null;
  const n = {};
  for (const o of sx) n[o] = t[o];
  return n.boxSizing === "" ? null : {
    sizingStyle: n,
    paddingSize: parseFloat(n.paddingBottom) + parseFloat(n.paddingTop),
    borderSize: parseFloat(n.borderBottomWidth) + parseFloat(n.borderTopWidth)
  };
}
let Je = null;
function ix(e, t, n = 1, o = 1 / 0) {
  Je || (Je = document.createElement("textarea"), Je.setAttribute("tabindex", "-1"), Je.setAttribute("aria-hidden", "true"), Je.setAttribute("aria-label", "autosize measurement"), tu(Je)), Je.parentNode === null && document.body.appendChild(Je);
  const { paddingSize: r, borderSize: s, sizingStyle: i } = e, { boxSizing: c } = i;
  Object.keys(i).forEach((h) => {
    Je.style[h] = i[h];
  }), tu(Je), Je.value = t;
  let l = c === "border-box" ? Je.scrollHeight + s : Je.scrollHeight - r;
  Je.value = t, l = c === "border-box" ? Je.scrollHeight + s : Je.scrollHeight - r, Je.value = "x";
  const d = Je.scrollHeight - r;
  let f = d * n;
  c === "border-box" && (f = f + r + s), l = Math.max(f, l);
  let p = d * o;
  return c === "border-box" && (p = p + r + s), l = Math.min(p, l), [l, d];
}
function cx({ maxRows: e, minRows: t, onChange: n, ref: o, ...r }) {
  const s = r.value !== void 0, i = m.useRef(null), c = We(i, o), l = m.useRef(0), d = m.useRef(0), f = () => {
    const v = i.current;
    if (!v) return;
    const g = ax(v);
    if (!g) return;
    const [y] = ix(g, v.value || v.placeholder || "x", t, e);
    l.current !== y && (l.current = y, v.style.setProperty("height", `${y}px`, "important"));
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
    const y = new ResizeObserver(() => {
      i.current && i.current.offsetWidth !== d.current && (d.current = i.current.offsetWidth, cancelAnimationFrame(g), g = requestAnimationFrame(p));
    });
    return y.observe(v), () => {
      cancelAnimationFrame(g), y.disconnect();
    };
  }, []), m.useEffect(() => {
    const v = () => f();
    return document.fonts.addEventListener("loadingdone", v), () => document.fonts.removeEventListener("loadingdone", v);
  }, []), m.useEffect(() => {
    const v = (g) => {
      if (i.current?.form === g.target && !s) {
        const y = i.current.value;
        requestAnimationFrame(() => {
          i.current && y !== i.current.value && f();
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
const jo = me((e) => {
  const { autosize: t, maxRows: n, minRows: o, __staticSelector: r, resize: s, bottomSection: i, bottomSectionProps: c, ...l } = se([
    "Input",
    "InputWrapper",
    "Textarea"
  ], null, e), d = t && Vf() !== "test", f = d ? {
    maxRows: n,
    minRows: o
  } : {};
  return /* @__PURE__ */ a.jsx(Lt, {
    component: d ? cx : "textarea",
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
jo.classes = Lt.classes;
jo.displayName = "@mantine/core/Textarea";
var ah = { root: "m_dc6f14e2" };
const ih = Oe((e, { size: t }) => ({ root: { "--kbd-fz": _e(t, "kbd-fz") } })), Xn = me((e) => {
  const t = se("Kbd", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, attributes: l, ...d } = t, f = Ie({
    name: "Kbd",
    classes: ah,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: l,
    vars: c,
    varsResolver: ih
  });
  return /* @__PURE__ */ a.jsx(oe, {
    component: "kbd",
    ...f("root"),
    ...d
  });
});
Xn.classes = ah;
Xn.varsResolver = ih;
Xn.displayName = "@mantine/core/Kbd";
const [lx, Nr] = Ln("Modal component was not found in tree");
var $n = {
  root: "m_9df02822",
  content: "m_54c44539",
  inner: "m_1f958f16",
  header: "m_d0e2b9cd"
};
const hi = me((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...i } = se("ModalBody", null, e), c = Nr();
  return /* @__PURE__ */ a.jsx(pp, {
    ...c.getStyles("body", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...i
  });
});
hi.classes = $n;
hi.displayName = "@mantine/core/ModalBody";
const mi = me((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...i } = se("ModalCloseButton", null, e), c = Nr();
  return /* @__PURE__ */ a.jsx(hp, {
    ...c.getStyles("close", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...i
  });
});
mi.classes = $n;
mi.displayName = "@mantine/core/ModalCloseButton";
const gi = me((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: i, __hidden: c, ...l } = se("ModalContent", null, e), d = Nr(), f = d.scrollAreaComponent || vw;
  return /* @__PURE__ */ a.jsx(mp, {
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
      style: { maxHeight: d.fullScreen ? "100dvh" : `calc(100dvh - (${Be(d.yOffset)} * 2))` },
      children: i
    })
  });
});
gi.classes = $n;
gi.displayName = "@mantine/core/ModalContent";
const vi = me((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...i } = se("ModalHeader", null, e), c = Nr();
  return /* @__PURE__ */ a.jsx(gp, {
    ...c.getStyles("header", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...i
  });
});
vi.classes = $n;
vi.displayName = "@mantine/core/ModalHeader";
const yi = me((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...i } = se("ModalOverlay", null, e), c = Nr();
  return /* @__PURE__ */ a.jsx(vp, {
    ...c.getStyles("overlay", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...i
  });
});
yi.classes = $n;
yi.displayName = "@mantine/core/ModalOverlay";
const dx = {
  __staticSelector: "Modal",
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: No("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  yOffset: "5dvh"
}, ch = Oe((e, { radius: t, size: n, yOffset: o, xOffset: r }) => ({ root: {
  "--modal-radius": t === void 0 ? void 0 : kt(t),
  "--modal-size": _e(n, "modal-size"),
  "--modal-y-offset": Be(o),
  "--modal-x-offset": Be(r)
} })), bs = me((e) => {
  const t = se("ModalRoot", dx, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, yOffset: l, scrollAreaComponent: d, radius: f, fullScreen: p, centered: h, xOffset: v, __staticSelector: g, attributes: y, ...w } = t, x = Ie({
    name: g,
    classes: $n,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: y,
    vars: c,
    varsResolver: ch
  });
  return /* @__PURE__ */ a.jsx(lx, {
    value: {
      yOffset: l,
      scrollAreaComponent: d,
      getStyles: x,
      fullScreen: p
    },
    children: /* @__PURE__ */ a.jsx(fp, {
      ...x("root"),
      "data-full-screen": p || void 0,
      "data-centered": h || void 0,
      "data-offset-scrollbars": d === pn.Autosize || void 0,
      unstyled: i,
      ...w
    })
  });
});
bs.classes = $n;
bs.varsResolver = ch;
bs.displayName = "@mantine/core/ModalRoot";
const lh = m.createContext(null);
function dh({ children: e }) {
  const [t, n] = m.useState([]), [o, r] = m.useState(No("modal")), [s] = m.useState(() => /* @__PURE__ */ new WeakSet());
  return /* @__PURE__ */ a.jsx(lh, {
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
dh.displayName = "@mantine/core/ModalStack";
const bi = me((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...i } = se("ModalTitle", null, e), c = Nr();
  return /* @__PURE__ */ a.jsx(yp, {
    ...c.getStyles("title", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...i
  });
});
bi.classes = $n;
bi.displayName = "@mantine/core/ModalTitle";
const ux = {
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: No("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  withOverlay: !0,
  withCloseButton: !0
}, tt = me((e) => {
  const { title: t, withOverlay: n, overlayProps: o, withCloseButton: r, closeButtonProps: s, children: i, radius: c, opened: l, stackId: d, zIndex: f, ...p } = se("Modal", ux, e), h = m.use(lh), v = !!t || r, g = h && d ? {
    closeOnEscape: h.currentId === d,
    trapFocus: h.currentId === d,
    zIndex: h.getZIndex(d),
    __handledEscapeEvents: h.handledEscapeEvents
  } : {}, y = n === !1 ? !1 : d && h ? h.currentId === d : l;
  return m.useEffect(() => {
    h && d && (l ? h.addModal(d, f || No("modal")) : h.removeModal(d));
  }, [
    l,
    d,
    f
  ]), /* @__PURE__ */ a.jsxs(bs, {
    radius: c,
    opened: l,
    zIndex: h && d ? h.getZIndex(d) : f,
    ...p,
    ...g,
    children: [n && /* @__PURE__ */ a.jsx(yi, {
      visible: y,
      transitionProps: h && d ? { duration: 0 } : void 0,
      ...o
    }), /* @__PURE__ */ a.jsxs(gi, {
      radius: c,
      __hidden: h && d && l ? d !== h.currentId : !1,
      children: [v && /* @__PURE__ */ a.jsxs(vi, { children: [t && /* @__PURE__ */ a.jsx(bi, { children: t }), r && /* @__PURE__ */ a.jsx(mi, { ...s })] }), /* @__PURE__ */ a.jsx(hi, { children: i })]
    })]
  });
});
tt.classes = $n;
tt.displayName = "@mantine/core/Modal";
tt.Root = bs;
tt.Overlay = yi;
tt.Content = gi;
tt.Body = hi;
tt.Header = vi;
tt.Title = bi;
tt.CloseButton = mi;
tt.Stack = dh;
function fx(e, t) {
  const n = t.trim().toLowerCase();
  if (n === "") return;
  const o = Object.values(e).filter((r) => !r.disabled && r.label.trim().toLowerCase() === n);
  return o.length === 1 ? o[0] : void 0;
}
function px(e) {
  return "group" in e;
}
function $l({ data: e }) {
  if (px(e)) {
    const r = e.items.map((s) => /* @__PURE__ */ a.jsx($l, { data: s }, s.value));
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
$l.displayName = "@mantine/core/NativeSelectOption";
const hx = {
  size: "sm",
  rightSectionPointerEvents: "none"
}, to = me((e) => {
  const { data: t, children: n, size: o, error: r, rightSection: s, unstyled: i, ...c } = se([
    "Input",
    "InputWrapper",
    "NativeSelect"
  ], hx, e), l = Ep(t).map((d, f) => /* @__PURE__ */ a.jsx($l, { data: d }, f));
  return /* @__PURE__ */ a.jsx(Lt, {
    component: "select",
    ...c,
    __staticSelector: "NativeSelect",
    size: o,
    pointer: !0,
    error: r,
    unstyled: i,
    rightSection: s || /* @__PURE__ */ a.jsx(vs, {
      size: o,
      error: r,
      unstyled: i
    }),
    children: n || l
  });
});
to.classes = Lt.classes;
to.displayName = "@mantine/core/NativeSelect";
function uh(e, t) {
  var n = {};
  for (var o in e)
    Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
var ir;
(function(e) {
  e.event = "event", e.props = "prop";
})(ir || (ir = {}));
function Vn() {
}
function mx(e) {
  var t, n = void 0;
  return function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t && o.length === t.length && o.every(function(s, i) {
      return s === t[i];
    }) || (t = o, n = e.apply(void 0, o)), n;
  };
}
function Jr(e) {
  return !!(e || "").match(/\d/);
}
function Wn(e) {
  return e == null;
}
function gx(e) {
  return typeof e == "number" && isNaN(e);
}
function fh(e) {
  return Wn(e) || gx(e) || typeof e == "number" && !isFinite(e);
}
function ph(e) {
  return e.replace(/[-[\]/{}()*+?.\\^$|]/g, "\\$&");
}
function vx(e) {
  switch (e) {
    case "lakh":
      return /(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g;
    case "wan":
      return /(\d)(?=(\d{4})+(?!\d))/g;
    default:
      return /(\d)(?=(\d{3})+(?!\d))/g;
  }
}
function yx(e, t, n) {
  var o = vx(n), r = e.search(/[1-9]/);
  return r = r === -1 ? e.length : r, e.substring(0, r) + e.substring(r, e.length).replace(o, "$1" + t);
}
function nu(e) {
  var t = m.useRef(e);
  t.current = e;
  var n = m.useRef(function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t.current.apply(t, o);
  });
  return n.current;
}
function zl(e, t) {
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
function bx(e) {
  if (!e)
    return e;
  var t = e[0] === "-";
  t && (e = e.substring(1, e.length));
  var n = e.split("."), o = n[0].replace(/^0+/, "") || "0", r = n[1] || "";
  return (t ? "-" : "") + o + (r ? "." + r : "");
}
function hh(e, t, n) {
  for (var o = "", r = n ? "0" : "", s = 0; s <= t - 1; s++)
    o += e[s] || r;
  return o;
}
function ou(e, t) {
  return Array(t + 1).join(e);
}
function mh(e) {
  var t = e + "", n = t[0] === "-" ? "-" : "";
  n && (t = t.substring(1));
  var o = t.split(/[eE]/g), r = o[0], s = o[1];
  if (s = Number(s), !s)
    return n + r;
  r = r.replace(".", "");
  var i = 1 + s, c = r.length;
  return i < 0 ? r = "0." + ou("0", Math.abs(i)) + r : i >= c ? r = r + ou("0", i - c) : r = (r.substring(0, i) || "0") + "." + r.substring(i), n + r;
}
function ru(e, t, n) {
  if (["", "-"].indexOf(e) !== -1)
    return e;
  var o = (e.indexOf(".") !== -1 || n) && t, r = zl(e), s = r.beforeDecimal, i = r.afterDecimal, c = r.hasNegation, l = parseFloat("0." + (i || "0")), d = i.length <= t ? "0." + i : l.toFixed(t), f = d.split("."), p = s;
  s && Number(f[0]) && (p = s.split("").reverse().reduce(function(y, w, x) {
    return y.length > x ? (Number(y[0]) + Number(w)).toString() + y.substring(1, y.length) : w + y;
  }, f[0]));
  var h = hh(f[1] || "", t, n), v = c ? "-" : "", g = o ? "." : "";
  return "" + v + p + g + h;
}
function po(e, t) {
  if (e.value = e.value, e !== null) {
    if (e.createTextRange) {
      var n = e.createTextRange();
      return n.move("character", t), n.select(), !0;
    }
    return e.selectionStart || e.selectionStart === 0 ? (e.focus(), e.setSelectionRange(t, t), !0) : (e.focus(), !1);
  }
}
var gh = mx(function(e, t) {
  for (var n = 0, o = 0, r = e.length, s = t.length; e[n] === t[n] && n < r; )
    n++;
  for (; e[r - 1 - o] === t[s - 1 - o] && s - o > n && r - o > n; )
    o++;
  return {
    from: { start: n, end: r - o },
    to: { start: n, end: s - o }
  };
}), wx = function(e, t) {
  var n = Math.min(e.selectionStart, t);
  return {
    from: { start: n, end: e.selectionEnd },
    to: { start: n, end: t }
  };
};
function xx(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function Xi(e) {
  return Math.max(e.selectionStart, e.selectionEnd);
}
function jx() {
  return typeof navigator < "u" && !(navigator.platform && /iPhone|iPod/.test(navigator.platform));
}
function Sx(e) {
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
function kx(e) {
  var t = e.currentValue, n = e.formattedValue, o = e.currentValueIndex, r = e.formattedValueIndex;
  return t[o] === n[r];
}
function Cx(e, t, n, o, r, s, i) {
  i === void 0 && (i = kx);
  var c = r.findIndex(function(k) {
    return k;
  }), l = e.slice(0, c);
  !t && !n.startsWith(l) && (t = l, n = l + n, o = o + l.length);
  for (var d = n.length, f = e.length, p = {}, h = new Array(d), v = 0; v < d; v++) {
    h[v] = -1;
    for (var g = 0, y = f; g < y; g++) {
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
function su(e, t, n, o) {
  var r = e.length;
  if (t = xx(t, 0, r), o === "left") {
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
function Nx(e) {
  for (var t = Array.from({ length: e.length + 1 }).map(function() {
    return !0;
  }), n = 0, o = t.length; n < o; n++)
    t[n] = !!(Jr(e[n]) || Jr(e[n - 1]));
  return t;
}
function vh(e, t, n, o, r, s) {
  s === void 0 && (s = Vn);
  var i = nu(function(g, y) {
    var w, x;
    return fh(g) ? (x = "", w = "") : typeof g == "number" || y ? (x = typeof g == "number" ? mh(g) : g, w = o(x)) : (x = r(g, void 0), w = o(x)), { formattedValue: w, numAsString: x };
  }), c = m.useState(function() {
    return i(Wn(e) ? t : e, n);
  }), l = c[0], d = c[1], f = nu(function(g, y) {
    g.formattedValue !== l.formattedValue && d({
      formattedValue: g.formattedValue,
      numAsString: g.value
    }), s(g, y);
  }), p = e, h = n;
  Wn(e) && (p = l.numAsString, h = !0);
  var v = i(p, h);
  return m.useMemo(function() {
    d(v);
  }, [v.formattedValue]), m.useEffect(function() {
    if (!Wn(t) && Wn(e) && l.formattedValue !== "") {
      var g = parseFloat(l.numAsString);
      f({
        formattedValue: l.formattedValue,
        value: l.numAsString,
        floatValue: isNaN(g) ? void 0 : g
      }, { event: void 0, source: ir.props });
    }
  }, []), [l, f];
}
function Ex(e) {
  return e.replace(/[^0-9]/g, "");
}
function Px(e) {
  return e;
}
function Tx(e) {
  var t = e.type;
  t === void 0 && (t = "text");
  var n = e.displayType;
  n === void 0 && (n = "input");
  var o = e.customInput, r = e.renderText, s = e.getInputRef, i = e.format;
  i === void 0 && (i = Px);
  var c = e.removeFormatting;
  c === void 0 && (c = Ex);
  var l = e.defaultValue, d = e.valueIsNumericString, f = e.onValueChange, p = e.isAllowed, h = e.onChange;
  h === void 0 && (h = Vn);
  var v = e.onKeyDown;
  v === void 0 && (v = Vn);
  var g = e.onMouseUp;
  g === void 0 && (g = Vn);
  var y = e.onFocus;
  y === void 0 && (y = Vn);
  var w = e.onBlur;
  w === void 0 && (w = Vn);
  var x = e.value, N = e.getCaretBoundary;
  N === void 0 && (N = Nx);
  var j = e.isValidInputCharacter;
  j === void 0 && (j = Jr);
  var k = e.isCharacterSame, T = uh(e, ["type", "displayType", "customInput", "renderText", "getInputRef", "format", "removeFormatting", "defaultValue", "valueIsNumericString", "onValueChange", "isAllowed", "onChange", "onKeyDown", "onMouseUp", "onFocus", "onBlur", "value", "getCaretBoundary", "isValidInputCharacter", "isCharacterSame"]), A = vh(x, l, !!d, i, c, f), L = A[0], C = L.formattedValue, I = L.numAsString, P = A[1], z = m.useRef(), D = m.useRef({ formattedValue: C, numAsString: I }), F = function(q, G) {
    D.current = { formattedValue: q.formattedValue, numAsString: q.value }, P(q, G);
  }, _ = m.useState(!1), V = _[0], R = _[1], E = m.useRef(null), M = m.useRef({
    setCaretTimeout: null,
    focusTimeout: null
  });
  m.useEffect(function() {
    return R(!0), function() {
      clearTimeout(M.current.setCaretTimeout), clearTimeout(M.current.focusTimeout);
    };
  }, []);
  var $ = i, H = function(q, G) {
    var de = parseFloat(G);
    return {
      formattedValue: q,
      value: G,
      floatValue: isNaN(de) ? void 0 : de
    };
  }, K = function(q, G, de) {
    q.selectionStart === 0 && q.selectionEnd === q.value.length || (po(q, G), M.current.setCaretTimeout = setTimeout(function() {
      q.value === de && q.selectionStart !== G && po(q, G);
    }, 0));
  }, O = function(q, G, de) {
    return su(q, G, N(q), de);
  }, Y = function(q, G, de) {
    var Ne = N(G), Ae = Cx(G, C, q, de, Ne, j, k);
    return Ae = su(G, Ae, Ne), Ae;
  }, Q = function(q) {
    var G = q.formattedValue;
    G === void 0 && (G = "");
    var de = q.input, Ne = q.source, Ae = q.event, ye = q.numAsString, Ce;
    if (de) {
      var rt = q.inputValue || de.value, Fe = Xi(de);
      de.value = G, Ce = Y(rt, G, Fe), Ce !== void 0 && K(de, Ce, G);
    }
    G !== C && F(H(G, ye), { event: Ae, source: Ne });
  };
  m.useEffect(function() {
    var q = D.current, G = q.formattedValue, de = q.numAsString;
    (C !== G || I !== de) && F(H(C, I), {
      event: void 0,
      source: ir.props
    });
  }, [C, I]);
  var ae = E.current ? Xi(E.current) : void 0, ie = typeof window < "u" ? m.useLayoutEffect : m.useEffect;
  ie(function() {
    var q = E.current;
    if (C !== D.current.formattedValue && q) {
      var G = Y(D.current.formattedValue, C, ae);
      q.value = C, K(q, G, C);
    }
  }, [C]);
  var ce = function(q, G, de) {
    var Ne = G.target, Ae = z.current ? wx(z.current, Ne.selectionEnd) : gh(C, q), ye = Object.assign(Object.assign({}, Ae), { lastValue: C }), Ce = c(q, ye), rt = $(Ce);
    if (Ce = c(rt, void 0), p && !p(H(rt, Ce))) {
      var Fe = G.target, je = Xi(Fe), Ut = Y(q, C, je);
      return Fe.value = C, K(Fe, Ut, C), !1;
    }
    return Q({
      formattedValue: rt,
      numAsString: Ce,
      inputValue: q,
      event: G,
      source: de,
      input: G.target
    }), !0;
  }, B = function(q, G) {
    G === void 0 && (G = 0);
    var de = q.selectionStart, Ne = q.selectionEnd;
    z.current = { selectionStart: de, selectionEnd: Ne + G };
  }, fe = function(q) {
    var G = q.target, de = G.value, Ne = ce(de, q, ir.event);
    Ne && h(q), z.current = void 0;
  }, Z = function(q) {
    var G = q.target, de = q.key, Ne = G.selectionStart, Ae = G.selectionEnd, ye = G.value;
    ye === void 0 && (ye = "");
    var Ce;
    de === "ArrowLeft" || de === "Backspace" ? Ce = Math.max(Ne - 1, 0) : de === "ArrowRight" ? Ce = Math.min(Ne + 1, ye.length) : de === "Delete" && (Ce = Ne);
    var rt = 0;
    de === "Delete" && Ne === Ae && (rt = 1);
    var Fe = de === "ArrowLeft" || de === "ArrowRight";
    if (Ce === void 0 || Ne !== Ae && !Fe) {
      v(q), B(G, rt);
      return;
    }
    var je = Ce;
    if (Fe) {
      var Ut = de === "ArrowLeft" ? "left" : "right";
      je = O(ye, Ce, Ut), je !== Ce && q.preventDefault();
    } else de === "Delete" && !j(ye[Ce]) ? je = O(ye, Ce, "right") : de === "Backspace" && !j(ye[Ce]) && (je = O(ye, Ce, "left"));
    je !== Ce && K(G, je, ye), v(q), B(G, rt);
  }, W = function(q) {
    var G = q.target, de = function() {
      var Ne = G.selectionStart, Ae = G.selectionEnd, ye = G.value;
      if (ye === void 0 && (ye = ""), Ne === Ae) {
        var Ce = O(ye, Ne);
        Ce !== Ne && K(G, Ce, ye);
      }
    };
    de(), requestAnimationFrame(function() {
      de();
    }), g(q), B(G);
  }, le = function(q) {
    q.persist && q.persist();
    var G = q.target, de = q.currentTarget;
    E.current = G, M.current.focusTimeout = setTimeout(function() {
      var Ne = G.selectionStart, Ae = G.selectionEnd, ye = G.value;
      ye === void 0 && (ye = "");
      var Ce = O(ye, Ne);
      Ce !== Ne && !(Ne === 0 && Ae === ye.length) && K(G, Ce, ye), y(Object.assign(Object.assign({}, q), { currentTarget: de }));
    }, 0);
  }, ue = function(q) {
    E.current = null, clearTimeout(M.current.focusTimeout), clearTimeout(M.current.setCaretTimeout), w(q);
  }, Se = V && jx() ? "numeric" : void 0, ee = Object.assign({ inputMode: Se }, T, {
    type: t,
    value: C,
    onChange: fe,
    onKeyDown: Z,
    onMouseUp: W,
    onFocus: le,
    onBlur: ue
  });
  if (n === "text")
    return r ? Uo.createElement(Uo.Fragment, null, r(C, T) || null) : Uo.createElement("span", Object.assign({}, T, { ref: s }), C);
  if (o) {
    var U = o;
    return Uo.createElement(U, Object.assign({}, ee, { ref: s }));
  }
  return Uo.createElement("input", Object.assign({}, ee, { ref: s }));
}
function au(e, t) {
  var n = t.decimalScale, o = t.fixedDecimalScale, r = t.prefix;
  r === void 0 && (r = "");
  var s = t.suffix;
  s === void 0 && (s = "");
  var i = t.allowNegative, c = t.thousandsGroupStyle;
  if (c === void 0 && (c = "thousand"), e === "" || e === "-")
    return e;
  var l = wi(t), d = l.thousandSeparator, f = l.decimalSeparator, p = n !== 0 && e.indexOf(".") !== -1 || n && o, h = zl(e, i), v = h.beforeDecimal, g = h.afterDecimal, y = h.addNegation;
  return n !== void 0 && (g = hh(g, n, !!o)), d && (v = yx(v, d, c)), r && (v = r + v), s && (g = g + s), y && (v = "-" + v), e = v + (p && f || "") + g, e;
}
function wi(e) {
  var t = e.decimalSeparator;
  t === void 0 && (t = ".");
  var n = e.thousandSeparator, o = e.allowedDecimalSeparators;
  return n === !0 && (n = ","), o || (o = [t, "."]), {
    decimalSeparator: t,
    thousandSeparator: n,
    allowedDecimalSeparators: o
  };
}
function Rx(e, t) {
  e === void 0 && (e = "");
  var n = new RegExp("(-)"), o = new RegExp("(-)(.)*(-)"), r = n.test(e), s = o.test(e);
  return e = e.replace(/-/g, ""), r && !s && t && (e = "-" + e), e;
}
function Mx(e, t) {
  return new RegExp("(^-)|[0-9]|" + ph(e), "g");
}
function Ix(e, t, n) {
  return e === "" ? !0 : !t?.match(/\d/) && !n?.match(/\d/) && typeof e == "string" && !isNaN(Number(e));
}
function Ax(e, t, n) {
  var o;
  t === void 0 && (t = Sx(e));
  var r = n.allowNegative, s = n.prefix;
  s === void 0 && (s = "");
  var i = n.suffix;
  i === void 0 && (i = "");
  var c = n.decimalScale, l = t.from, d = t.to, f = d.start, p = d.end, h = wi(n), v = h.allowedDecimalSeparators, g = h.decimalSeparator, y = e[p] === g;
  if (Jr(e) && (e === s || e === i) && t.lastValue === "")
    return e;
  if (p - f === 1 && v.indexOf(e[f]) !== -1) {
    var w = c === 0 ? "" : g;
    e = e.substring(0, f) + w + e.substring(f + 1, e.length);
  }
  var x = function(E, M, $) {
    var H = !1, K = !1;
    s.startsWith("-") ? H = !1 : E.startsWith("--") ? (H = !1, K = !0) : i.startsWith("-") && E.length === i.length ? H = !1 : E[0] === "-" && (H = !0);
    var O = H ? 1 : 0;
    return K && (O = 2), O && (E = E.substring(O), M -= O, $ -= O), { value: E, start: M, end: $, hasNegation: H };
  }, N = x(e, f, p), j = N.hasNegation;
  o = N, e = o.value, f = o.start, p = o.end;
  var k = x(t.lastValue, l.start, l.end), T = k.start, A = k.end, L = k.value, C = e.substring(f, p);
  e.length && L.length && (T > L.length - i.length || A < s.length) && !(C && i.startsWith(C)) && (e = L);
  var I = 0;
  e.startsWith(s) ? I += s.length : f < s.length && (I = f), e = e.substring(I), p -= I;
  var P = e.length, z = e.length - i.length;
  e.endsWith(i) ? P = z : (p > z || p > e.length - i.length) && (P = p), e = e.substring(0, P), e = Rx(j ? "-" + e : e, r), e = (e.match(Mx(g)) || []).join("");
  var D = e.indexOf(g);
  e = e.replace(new RegExp(ph(g), "g"), function(E, M) {
    return M === D ? "." : "";
  });
  var F = zl(e, r), _ = F.beforeDecimal, V = F.afterDecimal, R = F.addNegation;
  return d.end - d.start < l.end - l.start && _ === "" && y && !parseFloat(V) && (e = R ? "-" : ""), e;
}
function Dx(e, t) {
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
function Lx(e) {
  var t = wi(e), n = t.thousandSeparator, o = t.decimalSeparator, r = e.prefix;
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
function Ox(e) {
  e = Lx(e), e.decimalSeparator, e.allowedDecimalSeparators, e.thousandsGroupStyle;
  var t = e.suffix, n = e.allowNegative, o = e.allowLeadingZeros, r = e.onKeyDown;
  r === void 0 && (r = Vn);
  var s = e.onBlur;
  s === void 0 && (s = Vn);
  var i = e.thousandSeparator, c = e.decimalScale, l = e.fixedDecimalScale, d = e.prefix;
  d === void 0 && (d = "");
  var f = e.defaultValue, p = e.value, h = e.valueIsNumericString, v = e.onValueChange, g = uh(e, ["decimalSeparator", "allowedDecimalSeparators", "thousandsGroupStyle", "suffix", "allowNegative", "allowLeadingZeros", "onKeyDown", "onBlur", "thousandSeparator", "decimalScale", "fixedDecimalScale", "prefix", "defaultValue", "value", "valueIsNumericString", "onValueChange"]), y = wi(e), w = y.decimalSeparator, x = y.allowedDecimalSeparators, N = function(R) {
    return au(R, e);
  }, j = function(R, E) {
    return Ax(R, E, e);
  }, k = Wn(p) ? f : p, T = h ?? Ix(k, d, t);
  Wn(p) ? Wn(f) || (T = T || typeof f == "number") : T = T || typeof p == "number";
  var A = function(R) {
    return fh(R) ? R : (typeof R == "number" && (R = mh(R)), T && typeof c == "number" ? ru(R, c, !!l) : R);
  }, L = vh(A(p), A(f), !!T, N, j, v), C = L[0], I = C.numAsString, P = C.formattedValue, z = L[1], D = function(R) {
    var E = R.target, M = R.key, $ = E.selectionStart, H = E.selectionEnd, K = E.value;
    if (K === void 0 && (K = ""), (M === "Backspace" || M === "Delete") && H < d.length && K !== "-") {
      R.preventDefault();
      return;
    }
    if ($ !== H) {
      r(R);
      return;
    }
    M === "Backspace" && K[0] === "-" && $ === d.length + 1 && n && po(E, 1), c && l && (M === "Backspace" && K[$ - 1] === w ? (po(E, $ - 1), R.preventDefault()) : M === "Delete" && K[$] === w && R.preventDefault()), x?.includes(M) && K[$] === w && po(E, $ + 1);
    var O = i === !0 ? "," : i;
    M === "Backspace" && K[$ - 1] === O && po(E, $ - 1), M === "Delete" && K[$] === O && po(E, $ + 1), r(R);
  }, F = function(R) {
    var E = I;
    if (E.match(/\d/g) || (E = ""), o || (E = bx(E)), l && c && (E = ru(E, c, l)), E !== I) {
      var M = au(E, e);
      z({
        formattedValue: M,
        value: E,
        floatValue: parseFloat(E)
      }, {
        event: R,
        source: ir.event
      });
    }
    s(R);
  }, _ = function(R) {
    return R === w ? !0 : Jr(R);
  }, V = function(R) {
    var E = R.currentValue, M = R.lastValue, $ = R.formattedValue, H = R.currentValueIndex, K = R.formattedValueIndex, O = E[H], Y = $[K], Q = gh(M, E), ae = Q.to, ie = function(ce) {
      return j(ce).indexOf(".") + d.length;
    };
    return p === 0 && l && c && E[ae.start] === w && ie(E) < H && ie($) > K ? !1 : H >= ae.start && H < ae.end && x && x.includes(O) && Y === w ? !0 : O === Y;
  };
  return Object.assign(Object.assign({}, g), {
    value: P,
    valueIsNumericString: !1,
    isValidInputCharacter: _,
    isCharacterSame: V,
    onValueChange: z,
    format: N,
    removeFormatting: j,
    getCaretBoundary: function(R) {
      return Dx(R, e);
    },
    onKeyDown: D,
    onBlur: F
  });
}
function $x(e) {
  var t = Ox(e);
  return Uo.createElement(Tx, Object.assign({}, t));
}
function iu(e, t) {
  return /\d/.test(e) || e === t;
}
function zx(e, t, n, o) {
  let r = 0;
  for (let s = 0; s < t && s < e.length; s += 1) iu(e[s], o) && (r += 1);
  if (r === 0) return Math.min(t, n.length);
  for (let s = 0; s < n.length; s += 1) if (iu(n[s], o) && (r -= 1, r === 0))
    return s + 1;
  return n.length;
}
function Fx(e, t) {
  let n = 0;
  for (; t + n < e.length && /\d/.test(e[t + n]); ) n += 1;
  return n;
}
function _x(e, { decimalSeparator: t, thousandSeparator: n, allowedDecimalSeparators: o, thousandsGroupStyle: r }) {
  const s = new Set([...o, t].filter((v) => v.length === 1)), i = e.split(""), c = i.reduce((v, g, y) => (s.has(g) && v.push(y), v), []);
  if (c.length === 0) return e;
  const l = c[c.length - 1], d = i[l], f = c.filter((v) => i[v] === d).length, p = r === "wan" ? 4 : 3;
  let h = -1;
  return f === 1 && (d === t ? h = l : d === n ? h = Fx(e, l + 1) === p ? -1 : l : h = l), i.map((v, g) => g === h ? t : s.has(v) && v !== n ? "" : v).join("");
}
function cu({ direction: e, style: t, ...n }) {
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
var kc = {
  root: "m_e2f5cd4e",
  controls: "m_95e17d22",
  control: "m_80b4b171"
};
const Bx = /^(0\.0*|-0(\.0*)?)$/, lu = /^-?0\d+(\.\d+)?\.?$/, Vx = /\.\d*0$/, yh = /^-?\d+\.$/;
function Cc(e) {
  return typeof e == "string" && e !== "" && !Number.isNaN(Number(e));
}
function Ji(e) {
  return typeof e == "bigint";
}
function Zi(e) {
  return typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : e === "" || Cc(e) && Number(e) < Number.MAX_SAFE_INTEGER;
}
function bh(e, t) {
  return e === "" || e === "-" || !t && e.startsWith("-") ? !1 : /^-?\d+$/.test(e);
}
function Qi(e, t) {
  return typeof e == "bigint" ? !0 : e === "" || bh(e, t);
}
function Fr(e) {
  if (!/^-?\d+$/.test(e)) return null;
  try {
    return BigInt(e);
  } catch {
    return null;
  }
}
function Ws(e) {
  if (typeof e == "bigint") return e;
  if (typeof e == "number" && Number.isFinite(e) && Number.isInteger(e)) return BigInt(e);
}
function sa(e, t, n) {
  return t !== void 0 && e < t ? t : n !== void 0 && e > n ? n : e;
}
function Hx(e) {
  return e.toString().replace(".", "").length;
}
function qx(e, t) {
  return (typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : !Number.isNaN(Number(e))) && !Number.isNaN(e) && Hx(t) < 14 && t !== "";
}
function Wx(e, t, n) {
  return e === void 0 ? !0 : (t === void 0 || e >= t) && (n === void 0 || e <= n);
}
const ec = {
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
}, wh = Oe((e, { size: t }) => ({ controls: { "--ni-chevron-size": _e(t, "ni-chevron-size") } }));
function du(e, t) {
  return t ? `${e}.` : e;
}
function Ux(e, t) {
  const n = yh.test(e), o = t.trim ? e.replace(/^0+(?=\d)/, "") : e, r = parseFloat(o);
  if (Number.isNaN(r)) return o;
  if (!t.clamp) return t.trim ? du(r, n) : e;
  const s = r > Number.MAX_SAFE_INTEGER && t.max !== void 0 ? t.max : Yn(r, t.min, t.max);
  return !t.trim && s === r ? e : du(s, n);
}
function Kx(e, t) {
  if (e === "" || e === "-") return e;
  const n = Fr(e);
  return n === null ? e : t.clampBehavior === "blur" ? sa(n, t.min, t.max) : n;
}
const cr = ao((e) => {
  const t = se([
    "Input",
    "InputWrapper",
    "NumberInput"
  ], ec, e), { className: n, classNames: o, styles: r, unstyled: s, vars: i, onChange: c, onValueChange: l, value: d, defaultValue: f, max: p, min: h, step: v, hideControls: g, rightSection: y, isAllowed: w, clampBehavior: x, onBlur: N, allowDecimal: j, decimalScale: k, onKeyDown: T, onKeyDownCapture: A, handlersRef: L, startValue: C, disabled: I, rightSectionPointerEvents: P, allowNegative: z, readOnly: D, size: F, rightSectionWidth: _, stepHoldInterval: V, stepHoldDelay: R, allowLeadingZeros: E, withKeyboardEvents: M, trimLeadingZeroesOnBlur: $, allowedDecimalSeparators: H, selectAllOnFocus: K, onMinReached: O, onMaxReached: Y, onFocus: Q, attributes: ae, ref: ie, ...ce } = t, B = z ?? !0, fe = E ?? !0, Z = Ie({
    name: "NumberInput",
    classes: kc,
    props: t,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: ae,
    vars: i,
    varsResolver: wh
  }), { resolvedClassNames: W, resolvedStyles: le } = ei({
    classNames: o,
    styles: r,
    props: t
  }), ue = m.useRef(Ji(d) || Ji(f) ? "bigint" : "number");
  Ji(d) ? ue.current = "bigint" : typeof d == "number" && (ue.current = "number");
  const Se = ue.current === "bigint", [ee, U] = ft({
    value: d,
    defaultValue: f,
    finalValue: "",
    onChange: c
  }), q = R !== void 0 && V !== void 0, G = m.useRef(null), de = m.useRef(null), Ne = m.useRef(0), Ae = typeof h == "number" ? h : void 0, ye = typeof p == "number" ? p : void 0, Ce = typeof v == "number" ? v : ec.step, rt = typeof C == "number" ? C : ec.startValue, Fe = Ws(h), je = Ws(p), Ut = Ws(v) ?? BigInt(1), De = Ws(C) ?? BigInt(0), Tr = (ne) => !bh(ne, B) || fe && lu.test(ne) ? ne : Fr(ne) ?? ne, Do = (ne) => {
    const ge = Number(ne);
    return Number.isSafeInteger(ge) ? ge : void 0;
  }, Kt = (ne, ge) => {
    ge.source === "event" && U(Se ? Tr(ne.value) : qx(ne.floatValue, ne.value) && !Bx.test(ne.value) && !(fe && lu.test(ne.value)) && !Vx.test(ne.value) && !yh.test(ne.value) ? ne.floatValue : ne.value), l?.(ne, ge);
  }, zn = (ne) => {
    const ge = String(ne).match(/(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/);
    return ge ? Math.max(0, (ge[1] ? ge[1].length : 0) - (ge[2] ? +ge[2] : 0)) : 0;
  }, Gt = (ne) => {
    G.current && typeof ne < "u" && G.current.setSelectionRange(ne, ne);
  }, Lo = m.useRef(hc);
  Lo.current = () => {
    if (Se) {
      if (!Qi(ee, B)) return;
      let Ye;
      const Xe = ee;
      if (typeof Xe == "bigint") {
        const gt = Xe + Ut;
        je !== void 0 && gt > je && Y?.(), Ye = je !== void 0 && gt > je ? je : gt;
      } else if (typeof Xe == "string" && Xe !== "") {
        const gt = Fr(Xe);
        if (gt === null) return;
        const _n = gt + Ut;
        je !== void 0 && _n > je && Y?.(), Ye = je !== void 0 && _n > je ? je : _n;
      } else Ye = sa(De, Fe, je);
      const nt = Ye.toString();
      U(Ye), l?.({
        floatValue: Do(Ye),
        formattedValue: nt,
        value: nt
      }, { source: "increment" }), setTimeout(() => Gt(G.current?.value.length), 0);
      return;
    }
    if (!Zi(ee)) return;
    let ne;
    const ge = zn(ee), $o = zn(Ce), zo = Math.max(ge, $o), Ct = 10 ** zo;
    if (!Cc(ee) && (typeof ee != "number" || Number.isNaN(ee))) ne = Yn(rt, Ae, ye);
    else if (ye !== void 0) {
      const Ye = (Math.round(Number(ee) * Ct) + Math.round(Ce * Ct)) / Ct;
      Ye > ye && Y?.(), ne = Ye <= ye ? Ye : ye;
    } else ne = (Math.round(Number(ee) * Ct) + Math.round(Ce * Ct)) / Ct;
    const it = ne.toFixed(zo);
    U(parseFloat(it)), l?.({
      floatValue: parseFloat(it),
      formattedValue: it,
      value: it
    }, { source: "increment" }), setTimeout(() => Gt(G.current?.value.length), 0);
  };
  const Oo = m.useRef(hc);
  Oo.current = () => {
    if (Se) {
      if (!Qi(ee, B)) return;
      let Xe;
      const nt = Fe !== void 0 ? Fe : B ? void 0 : BigInt(0), gt = ee;
      if (typeof gt == "bigint") {
        const Fo = gt - Ut;
        nt !== void 0 && Fo < nt && O?.(), Xe = nt !== void 0 && Fo < nt ? nt : Fo;
      } else if (typeof gt == "string" && gt !== "") {
        const Fo = Fr(gt);
        if (Fo === null) return;
        const Vi = Fo - Ut;
        nt !== void 0 && Vi < nt && O?.(), Xe = nt !== void 0 && Vi < nt ? nt : Vi;
      } else Xe = sa(De, nt, je);
      const _n = Xe.toString();
      U(Xe), l?.({
        floatValue: Do(Xe),
        formattedValue: _n,
        value: _n
      }, { source: "decrement" }), setTimeout(() => Gt(G.current?.value.length), 0);
      return;
    }
    if (!Zi(ee)) return;
    let ne;
    const ge = Ae !== void 0 ? Ae : B ? Number.MIN_SAFE_INTEGER : 0, $o = zn(ee), zo = zn(Ce), Ct = Math.max($o, zo), it = 10 ** Ct;
    if (!Cc(ee) && typeof ee != "number" || Number.isNaN(ee)) ne = Yn(rt, ge, ye);
    else {
      const Xe = (Math.round(Number(ee) * it) - Math.round(Ce * it)) / it;
      ge !== void 0 && Xe < ge && O?.(), ne = ge !== void 0 && Xe < ge ? ge : Xe;
    }
    const Ye = ne.toFixed(Ct);
    U(parseFloat(Ye)), l?.({
      floatValue: parseFloat(Ye),
      formattedValue: Ye,
      value: Ye
    }, { source: "decrement" }), setTimeout(() => Gt(G.current?.value.length), 0);
  };
  const st = (ne) => {
    const ge = ne.clipboardData.getData("text"), $o = ce.decimalSeparator || ".", zo = ce.thousandSeparator === !0 ? "," : ce.thousandSeparator === !1 ? void 0 : ce.thousandSeparator, Ct = _x(ge, {
      decimalSeparator: $o,
      thousandSeparator: zo,
      allowedDecimalSeparators: H || [".", ","],
      thousandsGroupStyle: ce.thousandsGroupStyle
    });
    if (Ct !== ge) {
      ne.preventDefault();
      const it = G.current;
      if (it) {
        const Ye = it.selectionStart ?? 0, Xe = it.selectionEnd ?? 0, nt = it.value, gt = nt.substring(0, Ye) + Ct + nt.substring(Xe);
        Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set?.call(it, gt), it.dispatchEvent(new Event("change", { bubbles: !0 }));
        const _n = Ye + Ct.length;
        setTimeout(() => Gt(zx(gt, _n, it.value, $o)), 0);
      }
    }
    ce.onPaste?.(ne);
  }, on = (ne) => {
    T?.(ne), !(D || !M) && (ne.key === "ArrowUp" && (ne.preventDefault(), Lo.current?.()), ne.key === "ArrowDown" && (ne.preventDefault(), Oo.current?.()));
  }, _s = (ne) => {
    if (A?.(ne), ne.key === "Backspace") {
      const ge = G.current;
      ge && ge.selectionStart === 0 && ge.selectionStart === ge.selectionEnd && (ne.preventDefault(), window.setTimeout(() => Gt(0), 0));
    }
  }, Bs = (ne) => {
    K && window.setTimeout(() => G.current?.select(), 0), Q?.(ne);
  }, Bi = (ne) => {
    let ge = ee;
    Se ? (x === "blur" && typeof ge == "bigint" && (ge = sa(ge, Fe, je)), $ && typeof ge == "string" && (ge = Kx(ge, {
      min: Fe,
      max: je,
      clampBehavior: x
    }))) : typeof ge == "number" ? x === "blur" && (ge = Yn(ge, Ae, ye)) : typeof ge == "string" && (ge = Ux(ge, {
      min: Ae,
      max: ye,
      trim: !!$ && zn(ge) < 15,
      clamp: x === "blur"
    })), ee !== ge && U(ge), N?.(ne);
  };
  pf(L, {
    increment: Lo.current,
    decrement: Oo.current
  });
  const Vs = (ne) => {
    ne ? Lo.current?.() : Oo.current?.(), Ne.current += 1;
  }, Ue = (ne) => {
    if (Vs(ne), q) {
      const ge = typeof V == "number" ? V : V(Ne.current);
      de.current = window.setTimeout(() => Ue(ne), ge);
    }
  }, at = (ne, ge) => {
    ne.preventDefault(), G.current?.focus(), Vs(ge), q && (de.current = window.setTimeout(() => Ue(ge), R));
  }, Fn = () => {
    de.current && window.clearTimeout(de.current), de.current = null, Ne.current = 0;
  }, Jg = /* @__PURE__ */ a.jsxs("div", {
    ...Z("controls"),
    children: [/* @__PURE__ */ a.jsx(ln, {
      ...Z("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: I || typeof ee == "number" && ye !== void 0 && ee >= ye || typeof ee == "bigint" && je !== void 0 && ee >= je,
      mod: { direction: "up" },
      onMouseDown: (ne) => ne.preventDefault(),
      onPointerDown: (ne) => {
        at(ne, !0);
      },
      onPointerUp: Fn,
      onPointerLeave: Fn,
      children: /* @__PURE__ */ a.jsx(cu, { direction: "up" })
    }), /* @__PURE__ */ a.jsx(ln, {
      ...Z("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: I || typeof ee == "number" && Ae !== void 0 && ee <= Ae || typeof ee == "bigint" && Fe !== void 0 && ee <= Fe,
      mod: { direction: "down" },
      onMouseDown: (ne) => ne.preventDefault(),
      onPointerDown: (ne) => {
        at(ne, !1);
      },
      onPointerUp: Fn,
      onPointerLeave: Fn,
      children: /* @__PURE__ */ a.jsx(cu, { direction: "down" })
    })]
  });
  return /* @__PURE__ */ a.jsx(Lt, {
    component: $x,
    allowNegative: z,
    className: Mn(kc.root, n),
    size: F,
    ...ce,
    inputMode: Se ? "numeric" : "decimal",
    readOnly: D,
    disabled: I,
    value: typeof ee == "bigint" ? ee.toString() : ee,
    getInputRef: We(ie, G),
    onValueChange: Kt,
    rightSection: g || D || !(Se ? Qi(ee, B) : Zi(ee)) ? y : y || Jg,
    classNames: W,
    styles: le,
    unstyled: s,
    __staticSelector: "NumberInput",
    decimalScale: Se ? 0 : j ? k : 0,
    onPaste: st,
    onFocus: Bs,
    onKeyDown: on,
    onKeyDownCapture: _s,
    rightSectionPointerEvents: P ?? (I ? "none" : void 0),
    rightSectionWidth: _ ?? `var(--ni-right-section-width-${F || "sm"})`,
    allowLeadingZeros: E,
    allowedDecimalSeparators: H,
    onBlur: Bi,
    attributes: ae,
    isAllowed: (ne) => {
      if (!(!w || w(ne))) return !1;
      if (x !== "strict") return !0;
      if (!Se) return Wx(ne.floatValue, Ae, ye);
      if (ne.value === "" || ne.value === "-") return !0;
      const ge = Fr(ne.value);
      return ge === null ? !0 : (Fe === void 0 || ge >= Fe) && (je === void 0 || ge <= je);
    }
  });
});
cr.classes = {
  ...Lt.classes,
  ...kc
};
cr.varsResolver = wh;
cr.displayName = "@mantine/core/NumberInput";
const Fl = m.createContext(null), _l = ao(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: i, name: c, readOnly: l, disabled: d, ...f } = se("RadioGroup", null, e), p = Vt(c), [h, v] = ft({
    value: t,
    defaultValue: n,
    finalValue: "",
    onChange: o
  }), g = (y) => !l && v(typeof y == "string" ? y : y.currentTarget.value);
  return /* @__PURE__ */ a.jsx(Fl, {
    value: {
      value: h,
      onChange: g,
      size: r,
      name: p,
      disabled: d
    },
    children: /* @__PURE__ */ a.jsx(_t.Wrapper, {
      size: r,
      ...s,
      ...f,
      labelElement: "div",
      __staticSelector: "RadioGroup",
      children: /* @__PURE__ */ a.jsx(Op, {
        role: "radiogroup",
        children: i
      })
    })
  });
}));
_l.classes = _t.Wrapper.classes;
_l.displayName = "@mantine/core/RadioGroup";
var xh = { card: "m_9dc8ae12" };
const jh = m.createContext(null), Gx = { withBorder: !0 }, Sh = Oe((e, { radius: t }) => ({ card: { "--card-radius": kt(t) } })), xi = me((e) => {
  const t = se("RadioCard", Gx, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, checked: l, mod: d, withBorder: f, value: p, onClick: h, name: v, onKeyDown: g, attributes: y, ...w } = t, x = Ie({
    name: "RadioCard",
    classes: xh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: y,
    vars: c,
    varsResolver: Sh,
    rootSelector: "card"
  }), { dir: N } = Wa(), j = m.use(Fl), k = typeof l == "boolean" ? l : j?.value === p || !1, T = v || j?.name, A = (L) => {
    if (g?.(L), !!T && [
      "ArrowDown",
      "ArrowUp",
      "ArrowLeft",
      "ArrowRight"
    ].includes(L.nativeEvent.code)) {
      L.preventDefault();
      const C = Array.from(document.querySelectorAll(`[role="radio"][name="${T}"]`)), I = C.findIndex((D) => D === L.target), P = I + 1 >= C.length ? 0 : I + 1, z = I - 1 < 0 ? C.length - 1 : I - 1;
      L.nativeEvent.code === "ArrowDown" && (C[P].focus(), C[P].click()), L.nativeEvent.code === "ArrowUp" && (C[z].focus(), C[z].click()), L.nativeEvent.code === "ArrowLeft" && (C[N === "ltr" ? z : P].focus(), C[N === "ltr" ? z : P].click()), L.nativeEvent.code === "ArrowRight" && (C[N === "ltr" ? P : z].focus(), C[N === "ltr" ? P : z].click());
    }
  };
  return /* @__PURE__ */ a.jsx(jh, {
    value: { checked: k },
    children: /* @__PURE__ */ a.jsx(ln, {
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
xi.displayName = "@mantine/core/RadioCard";
xi.classes = xh;
xi.varsResolver = Sh;
var kh = {
  indicator: "m_717d7ff6",
  icon: "m_3e4da632",
  "indicator--outline": "m_2980836c"
};
const Yx = { icon: hf }, Ch = Oe((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: i }) => {
  const c = Qa({
    color: n || e.primaryColor,
    theme: e
  }), l = c.isThemeColor && c.shade === void 0 ? `var(--mantine-color-${c.color}-outline)` : c.color;
  return { indicator: {
    "--radio-size": _e(o, "radio-size"),
    "--radio-radius": t === void 0 ? void 0 : kt(t),
    "--radio-color": s === "outline" ? l : ot(n, e),
    "--radio-icon-size": typeof o == "number" ? `calc(${_e(o, "radio-size")} * 0.4)` : _e(o, "radio-icon-size"),
    "--radio-icon-color": r ? ot(r, e) : ms(i, e) ? Sr({
      color: n,
      theme: e,
      autoContrast: i
    }) : void 0
  } };
}), ji = me((e) => {
  const t = se("RadioIndicator", Yx, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, icon: l, radius: d, color: f, iconColor: p, autoContrast: h, checked: v, mod: g, variant: y, disabled: w, attributes: x, ...N } = t, j = Ie({
    name: "RadioIndicator",
    classes: kh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: x,
    vars: c,
    varsResolver: Ch,
    rootSelector: "indicator"
  }), k = m.use(jh), T = typeof v == "boolean" ? v : k?.checked || !1;
  return /* @__PURE__ */ a.jsx(oe, {
    ...j("indicator", { variant: y }),
    variant: y,
    mod: [{
      checked: T,
      disabled: w
    }, g],
    ...N,
    children: /* @__PURE__ */ a.jsx(l, { ...j("icon") })
  });
});
ji.displayName = "@mantine/core/RadioIndicator";
ji.classes = kh;
ji.varsResolver = Ch;
var Nh = {
  root: "m_f3f1af94",
  inner: "m_89c4f5e4",
  icon: "m_f3ed6b2b",
  radio: "m_8a3dbb89",
  "radio--outline": "m_1bfe9d39"
};
const Xx = {
  labelPosition: "right",
  withErrorStyles: !0
}, Eh = Oe((e, { size: t, radius: n, color: o, iconColor: r, variant: s, autoContrast: i }) => {
  const c = Qa({
    color: o || e.primaryColor,
    theme: e
  }), l = c.isThemeColor && c.shade === void 0 ? `var(--mantine-color-${c.color}-outline)` : c.color;
  return { root: {
    "--radio-size": _e(t, "radio-size"),
    "--radio-radius": n === void 0 ? void 0 : kt(n),
    "--radio-color": s === "outline" ? l : ot(o, e),
    "--radio-icon-color": r ? ot(r, e) : ms(i, e) ? Sr({
      color: o,
      theme: e,
      autoContrast: i
    }) : void 0,
    "--radio-icon-size": _e(t, "radio-icon-size")
  } };
}), no = me((e) => {
  const t = se("Radio", Xx, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, id: l, size: d, label: f, labelPosition: p, description: h, error: v, radius: g, color: y, variant: w, disabled: x, wrapperProps: N, icon: j = hf, rootRef: k, iconColor: T, onChange: A, mod: L, attributes: C, withErrorStyles: I, checked: P, ...z } = t, D = Ie({
    name: "Radio",
    classes: Nh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: C,
    vars: c,
    varsResolver: Eh
  }), F = m.use(Fl), _ = F?.size ?? d, V = t.size ? d : _, { styleProps: R, rest: E } = zf(z), M = Vt(l), $ = [
    h ? `${M}-description` : void 0,
    v && typeof v != "boolean" ? `${M}-error` : void 0,
    E["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, H = F ? F.value === E.value : void 0, K = {
    checked: H ?? P,
    name: E.name ?? F?.name,
    onChange: (O) => {
      F?.onChange(O), A?.(O);
    },
    disabled: F?.disabled ?? x
  };
  return /* @__PURE__ */ a.jsx(Al, {
    ...D("root"),
    __staticSelector: "Radio",
    __stylesApiProps: t,
    id: M,
    size: V,
    labelPosition: p,
    label: f,
    description: h,
    error: v,
    disabled: K.disabled,
    classNames: n,
    styles: s,
    unstyled: i,
    "data-checked": (H ?? P) || void 0,
    variant: w,
    ref: k,
    mod: L,
    attributes: C,
    ...R,
    ...N,
    children: /* @__PURE__ */ a.jsxs(oe, {
      ...D("inner"),
      mod: { "label-position": p },
      children: [/* @__PURE__ */ a.jsx(oe, {
        ...D("radio", {
          focusable: !0,
          variant: w
        }),
        ...E,
        ...K,
        component: "input",
        mod: {
          error: !!v,
          "with-error-styles": I
        },
        id: M,
        type: "radio",
        "aria-describedby": $
      }), /* @__PURE__ */ a.jsx(j, {
        ...D("icon"),
        "aria-hidden": !0
      })]
    })
  });
});
no.classes = Nh;
no.varsResolver = Eh;
no.displayName = "@mantine/core/Radio";
no.Group = _l;
no.Card = xi;
no.Indicator = ji;
function Jx({ offset: e, position: t, defaultOpened: n }) {
  const [o, r] = m.useState(n), s = m.useRef(null), { x: i, y: c, elements: l, refs: d, update: f, placement: p } = mf({
    placement: t,
    middleware: [gf({
      crossAxis: !0,
      padding: 5,
      rootBoundary: "document"
    })]
  }), h = p.includes("right") ? e : t.includes("left") ? e * -1 : 0, v = p.includes("bottom") ? e : t.includes("top") ? e * -1 : 0, g = m.useCallback(({ clientX: y, clientY: w }) => {
    !Number.isFinite(y) || !Number.isFinite(w) || d.setPositionReference({ getBoundingClientRect() {
      return {
        width: 0,
        height: 0,
        x: y,
        y: w,
        left: y + h,
        top: w + v,
        right: y,
        bottom: w
      };
    } });
  }, [l.reference]);
  return m.useEffect(() => {
    if (d.floating.current) {
      const y = s.current;
      y.addEventListener("mousemove", g);
      const w = nv(d.floating.current);
      return w.forEach((x) => {
        x.addEventListener("scroll", f);
      }), () => {
        y.removeEventListener("mousemove", g), w.forEach((x) => {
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
var Si = {
  tooltip: "m_1b3c8819",
  arrow: "m_f898399f"
};
const Zx = {
  refProp: "ref",
  withinPortal: !0,
  offset: 10,
  position: "right",
  zIndex: No("popover")
}, Ph = Oe((e, { radius: t, color: n }) => ({ tooltip: {
  "--tooltip-radius": t === void 0 ? void 0 : kt(t),
  "--tooltip-bg": n ? ot(n, e) : void 0,
  "--tooltip-color": n ? "var(--mantine-color-white)" : void 0
} })), ki = me((e) => {
  const t = se("TooltipFloating", Zx, e), { children: n, refProp: o, withinPortal: r, style: s, className: i, classNames: c, styles: l, unstyled: d, radius: f, color: p, label: h, offset: v, position: g, multiline: y, zIndex: w, disabled: x, defaultOpened: N, variant: j, vars: k, portalProps: T, attributes: A, ref: L, ...C } = t, I = Po(), P = Ie({
    name: "TooltipFloating",
    props: t,
    classes: Si,
    className: i,
    style: s,
    classNames: c,
    styles: l,
    unstyled: d,
    attributes: A,
    rootSelector: "tooltip",
    vars: k,
    varsResolver: Ph
  }), { handleMouseMove: z, x: D, y: F, opened: _, boundaryRef: V, floating: R, setOpened: E } = Jx({
    offset: v,
    position: g,
    defaultOpened: N
  }), M = Ua(n);
  if (!M) throw new Error("[@mantine/core] Tooltip.Floating component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const $ = We(V, el(M), L), H = M.props, K = (Y) => {
    H.onMouseEnter?.(Y), z(Y), E(!0);
  }, O = (Y) => {
    H.onMouseLeave?.(Y), E(!1);
  };
  return /* @__PURE__ */ a.jsxs(a.Fragment, { children: [/* @__PURE__ */ a.jsx(va, {
    ...T,
    withinPortal: r,
    children: /* @__PURE__ */ a.jsx(oe, {
      ...C,
      ...P("tooltip", { style: {
        ...Na(s, I),
        zIndex: w,
        display: !x && _ ? "block" : "none",
        top: Number.isFinite(F) ? Math.round(F) : "",
        left: Number.isFinite(D) ? Math.round(D) : ""
      } }),
      variant: j,
      ref: R,
      mod: { multiline: y },
      children: h
    })
  }), m.cloneElement(M, {
    ...H,
    [o]: $,
    onMouseEnter: K,
    onMouseLeave: O
  })] });
});
ki.classes = Si;
ki.varsResolver = Ph;
ki.displayName = "@mantine/core/TooltipFloating";
const Th = m.createContext({ withinGroup: !1 }), Qx = {
  openDelay: 0,
  closeDelay: 0
};
function Bl(e) {
  const { openDelay: t, closeDelay: n, children: o } = se("TooltipGroup", Qx, e);
  return /* @__PURE__ */ a.jsx(Th, {
    value: { withinGroup: !0 },
    children: /* @__PURE__ */ a.jsx(ov, {
      delay: {
        open: t,
        close: n
      },
      children: o
    })
  });
}
Bl.displayName = "@mantine/core/TooltipGroup";
Bl.extend = (e) => e;
function e0(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function t0(e) {
  const t = e0(e.middlewares), n = [uv(e.offset)];
  return t.shift && n.push(gf(typeof t.shift == "boolean" ? { padding: 8 } : {
    padding: 8,
    ...t.shift
  })), t.flip && n.push(typeof t.flip == "boolean" ? Nd() : Nd(t.flip)), n.push(fv({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), t.inline ? n.push(typeof t.inline == "boolean" ? Hi() : Hi(t.inline)) : e.inline && n.push(Hi()), n;
}
function n0(e) {
  const [t, n] = m.useState(e.defaultOpened), o = typeof e.opened == "boolean" ? e.opened : t, r = m.use(Th).withinGroup, s = Vt(), i = m.useCallback((T) => {
    n(T), T && w(s);
  }, [s]), { x: c, y: l, context: d, refs: f, placement: p, middlewareData: { arrow: { x: h, y: v } = {} } } = mf({
    strategy: e.strategy,
    placement: e.position,
    open: o,
    onOpenChange: i,
    middleware: t0(e),
    whileElementsMounted: pv
  }), { delay: g, currentId: y, setCurrentId: w } = rv(d, { id: s }), { getReferenceProps: x, getFloatingProps: N } = sv([
    av(d, {
      enabled: e.events?.hover,
      delay: r ? g : {
        open: e.openDelay,
        close: e.closeDelay
      },
      mouseOnly: !e.events?.touch,
      handleClose: e.interactive ? iv() : null
    }),
    cv(d, {
      enabled: e.events?.focus,
      visibleOnly: !0
    }),
    lv(d, { role: "tooltip" }),
    dv(d, { enabled: typeof e.opened > "u" })
  ]), j = m.useRef(p);
  Ja(() => {
    j.current !== p && (j.current = p, e.onPositionChange?.(p));
  }, [p]);
  const k = o && y && y !== s;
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
const o0 = {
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
  zIndex: No("popover"),
  middlewares: {
    flip: !0,
    shift: !0,
    inline: !1
  }
}, Rh = Oe((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
  const s = e.variantColorResolver({
    theme: e,
    color: n || e.primaryColor,
    autoContrast: r,
    variant: o || "filled"
  });
  return { tooltip: {
    "--tooltip-radius": t === void 0 ? void 0 : kt(t),
    "--tooltip-bg": n ? s.background : void 0,
    "--tooltip-color": n ? s.color : void 0
  } };
}), Ro = me((e) => {
  const t = se("Tooltip", o0, e), { children: n, position: o, refProp: r, label: s, openDelay: i, closeDelay: c, onPositionChange: l, opened: d, defaultOpened: f, withinPortal: p, radius: h, color: v, classNames: g, styles: y, unstyled: w, style: x, className: N, withArrow: j, arrowSize: k, arrowOffset: T, arrowRadius: A, arrowPosition: L, offset: C, transitionProps: I, multiline: P, events: z, interactive: D, zIndex: F, disabled: _, onClick: V, onMouseEnter: R, onMouseLeave: E, inline: M, variant: $, keepMounted: H, vars: K, portalProps: O, mod: Y, floatingStrategy: Q, middlewares: ae, autoContrast: ie, attributes: ce, target: B, ref: fe, ...Z } = t, { dir: W } = Wa(), le = m.useRef(null), ue = n0({
    position: hv(W, o),
    closeDelay: c,
    openDelay: i,
    onPositionChange: l,
    opened: d,
    defaultOpened: f,
    events: z,
    interactive: D,
    arrowRef: le,
    arrowOffset: T,
    offset: typeof C == "number" ? C + (j ? k / 2 : 0) : C,
    inline: M,
    strategy: Q,
    middlewares: ae
  });
  m.useEffect(() => {
    const ye = B instanceof HTMLElement ? B : typeof B == "string" ? document.querySelector(B) : B?.current || null;
    ye && ue.reference(ye);
  }, [B, ue]);
  const Se = Ie({
    name: "Tooltip",
    props: t,
    classes: Si,
    className: N,
    style: x,
    classNames: g,
    styles: y,
    unstyled: w,
    attributes: ce,
    rootSelector: "tooltip",
    vars: K,
    varsResolver: Rh
  }), ee = Ua(n);
  if (!B && !ee) throw new Error("[@mantine/core] Tooltip component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const U = Se("tooltip"), q = D && !_ && !!ue.opened, G = L === "merge" && j ? mv({
    position: ue.placement,
    dir: W
  }) : void 0;
  if (B) {
    const ye = Bd(I, {
      duration: 100,
      transition: "fade"
    });
    return /* @__PURE__ */ a.jsx(a.Fragment, { children: /* @__PURE__ */ a.jsx(va, {
      ...O,
      withinPortal: p,
      children: /* @__PURE__ */ a.jsx(ja, {
        ...ye,
        keepMounted: H,
        mounted: !_ && !!ue.opened,
        duration: ue.isGroupPhase ? 10 : ye.duration,
        children: (Ce) => /* @__PURE__ */ a.jsxs(oe, {
          ...Z,
          "data-fixed": Q === "fixed" || void 0,
          variant: $,
          mod: [{
            multiline: P,
            interactive: q
          }, Y],
          ...U,
          ...ue.getFloatingProps({
            ref: ue.floating,
            className: U.className,
            style: {
              ...U.style,
              ...Ce,
              ...G,
              zIndex: F,
              top: ue.y ?? 0,
              left: ue.x ?? 0
            }
          }),
          children: [s, /* @__PURE__ */ a.jsx(Ed, {
            ref: le,
            arrowX: ue.arrowX,
            arrowY: ue.arrowY,
            visible: j,
            position: ue.placement,
            arrowSize: k,
            arrowOffset: T,
            arrowRadius: A,
            arrowPosition: L,
            ...Se("arrow")
          })]
        })
      })
    }) });
  }
  const de = ee.props, Ne = We(ue.reference, el(ee), fe), Ae = Bd(I, {
    duration: 100,
    transition: "fade"
  });
  return /* @__PURE__ */ a.jsxs(a.Fragment, { children: [/* @__PURE__ */ a.jsx(va, {
    ...O,
    withinPortal: p,
    children: /* @__PURE__ */ a.jsx(ja, {
      ...Ae,
      keepMounted: H,
      mounted: !_ && !!ue.opened,
      duration: ue.isGroupPhase ? 10 : Ae.duration,
      children: (ye) => /* @__PURE__ */ a.jsxs(oe, {
        ...Z,
        "data-fixed": Q === "fixed" || void 0,
        variant: $,
        mod: [{
          multiline: P,
          interactive: q
        }, Y],
        ...ue.getFloatingProps({
          ref: ue.floating,
          className: Se("tooltip").className,
          style: {
            ...Se("tooltip").style,
            ...ye,
            ...G,
            zIndex: F,
            top: ue.y ?? 0,
            left: ue.x ?? 0
          }
        }),
        children: [s, /* @__PURE__ */ a.jsx(Ed, {
          ref: le,
          arrowX: ue.arrowX,
          arrowY: ue.arrowY,
          visible: j,
          position: ue.placement,
          arrowSize: k,
          arrowOffset: T,
          arrowRadius: A,
          arrowPosition: L,
          ...Se("arrow")
        })]
      })
    })
  }), m.cloneElement(ee, ue.getReferenceProps({
    onClick: V,
    onMouseEnter: R,
    onMouseLeave: E,
    onMouseMove: t.onMouseMove,
    onPointerDown: t.onPointerDown,
    onPointerEnter: t.onPointerEnter,
    ...de,
    className: Mn(N, de.className),
    [r]: Ne
  }))] });
});
Ro.classes = Si;
Ro.varsResolver = Rh;
Ro.displayName = "@mantine/core/Tooltip";
Ro.Floating = ki;
Ro.Group = Bl;
var Mh = {
  root: "m_cf365364",
  indicator: "m_9e182ccd",
  label: "m_1738fcb2",
  input: "m_1714d588",
  control: "m_69686b9b",
  innerLabel: "m_78882f40"
};
const r0 = { withItemsBorders: !0 }, Ih = Oe((e, { radius: t, color: n, transitionDuration: o, size: r, transitionTimingFunction: s }) => ({ root: {
  "--sc-radius": t === void 0 ? void 0 : kt(t),
  "--sc-color": n ? ot(n, e) : void 0,
  "--sc-shadow": n ? void 0 : "var(--mantine-shadow-xs)",
  "--sc-transition-duration": o === void 0 ? void 0 : `${o}ms`,
  "--sc-transition-timing-function": s,
  "--sc-padding": _e(r, "sc-padding"),
  "--sc-font-size": Sa(r)
} })), So = ao((e) => {
  const t = se("SegmentedControl", r0, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, data: l, value: d, defaultValue: f, onChange: p, size: h, name: v, disabled: g, readOnly: y, fullWidth: w, orientation: x, radius: N, color: j, transitionDuration: k, transitionTimingFunction: T, variant: A, autoContrast: L, withItemsBorders: C, mod: I, attributes: P, ref: z, ...D } = t, F = Ie({
    name: "SegmentedControl",
    props: t,
    classes: Mh,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: P,
    vars: c,
    varsResolver: Ih
  }), _ = Po(), V = l.map((Z) => mb(Z) ? {
    label: `${Z}`,
    value: Z
  } : Z), R = db(), [E, M] = m.useState(Od()), [$, H] = m.useState(null), [K, O] = m.useState({}), Y = (Z, W) => {
    Z === null || K[W] === Z || (K[W] = Z, O({ ...K }));
  }, [Q, ae] = ft({
    value: d,
    defaultValue: f,
    finalValue: Array.isArray(l) ? V.find((Z) => !Z.disabled)?.value ?? l[0]?.value ?? null : null,
    onChange: p
  }), ie = Vt(v), ce = V.map((Z) => `${Z.value}`), B = V.map((Z) => /* @__PURE__ */ m.createElement(oe, {
    ...F("control"),
    mod: {
      active: Q === Z.value,
      orientation: x
    },
    key: `${Z.value}`
  }, /* @__PURE__ */ m.createElement("input", {
    ...F("input"),
    disabled: g || Z.disabled,
    type: "radio",
    name: ie,
    value: `${Z.value}`,
    id: `${ie}-${Z.value}`,
    checked: Q === Z.value,
    onChange: () => !y && ae(Z.value),
    "data-focus-ring": _.focusRing,
    key: `${Z.value}-input`
  }), /* @__PURE__ */ m.createElement(oe, {
    component: "label",
    ...F("label"),
    mod: {
      active: Q === Z.value && !(g || Z.disabled),
      disabled: g || Z.disabled,
      "read-only": y
    },
    htmlFor: `${ie}-${Z.value}`,
    ref: (W) => Y(W, `${Z.value}`),
    __vars: { "--sc-label-color": j !== void 0 ? Sr({
      color: j,
      theme: _,
      autoContrast: L
    }) : void 0 },
    key: `${Z.value}-label`
  }, /* @__PURE__ */ a.jsx("span", {
    ...F("innerLabel"),
    children: Z.label
  })))), fe = We(z, H);
  return zd(() => {
    M(Od());
  }, [l.length]), zd(() => {
    O((Z) => {
      const W = {};
      return ce.forEach((le) => {
        le in Z && (W[le] = Z[le]);
      }), Object.keys(W).length === Object.keys(Z).length ? Z : W;
    });
  }, [ce]), l.length === 0 ? null : /* @__PURE__ */ a.jsxs(oe, {
    ...F("root"),
    variant: A,
    size: h,
    ref: fe,
    mod: [{
      "full-width": w,
      orientation: x,
      initialized: R,
      "with-items-borders": C
    }, I],
    ...D,
    role: "radiogroup",
    "data-disabled": g,
    children: [typeof Q < "u" && /* @__PURE__ */ a.jsx(si, {
      target: K[`${Q}`],
      parent: $,
      component: "span",
      transitionDuration: "var(--sc-transition-duration)",
      ...F("indicator")
    }, E), B]
  });
});
So.classes = Mh;
So.varsResolver = Ih;
So.displayName = "@mantine/core/SegmentedControl";
const s0 = {
  size: "sm",
  withCheckIcon: !0,
  allowDeselect: !0,
  checkIconPosition: "left",
  openOnFocus: !0
}, Zo = ao((e) => {
  const t = se([
    "Input",
    "InputWrapper",
    "Select"
  ], s0, e), { classNames: n, styles: o, unstyled: r, vars: s, dropdownOpened: i, defaultDropdownOpened: c, onDropdownClose: l, onDropdownOpen: d, onFocus: f, onBlur: p, onClick: h, onChange: v, data: g, value: y, defaultValue: w, selectFirstOptionOnChange: x, selectFirstOptionOnDropdownOpen: N, onOptionSubmit: j, comboboxProps: k, readOnly: T, disabled: A, filter: L, limit: C, withScrollArea: I, maxDropdownHeight: P, floatingHeight: z, size: D, searchable: F, rightSection: _, checkIconPosition: V, withCheckIcon: R, withAlignedLabels: E, nothingFoundMessage: M, name: $, form: H, searchValue: K, defaultSearchValue: O, onSearchChange: Y, allowDeselect: Q, error: ae, rightSectionPointerEvents: ie, id: ce, clearable: B, clearSectionMode: fe, clearButtonProps: Z, hiddenInputProps: W, renderOption: le, onClear: ue, autoComplete: Se, scrollAreaProps: ee, __defaultRightSection: U, __clearSection: q, __clearable: G, chevronColor: de, autoSelectOnBlur: Ne, openOnFocus: Ae, attributes: ye, ...Ce } = t, rt = m.useMemo(() => Ep(g), [g]), Fe = m.useRef({}), je = m.useMemo(() => Pp(rt), [rt]), Ut = Vt(ce), [De, Tr, Do] = ft({
    value: y,
    defaultValue: w,
    finalValue: null,
    onChange: v
  }), Kt = De != null ? `${De}` in je ? je[`${De}`] : Fe.current[`${De}`] : void 0, zn = ab(Kt), [Gt, Lo, Oo] = ft({
    value: K,
    defaultValue: O,
    finalValue: Kt ? Kt.label : "",
    onChange: Y
  }), st = Rl({
    opened: i,
    defaultOpened: c,
    onDropdownOpen: () => {
      d?.(), N ? st.selectFirstOption() : st.updateSelectedOptionIndex("active", { scrollIntoView: !0 });
    },
    onDropdownClose: () => {
      l?.(), setTimeout(st.resetSelectedOption, 0);
    }
  }), on = (Ue) => {
    Lo(Ue), st.resetSelectedOption();
  }, { resolvedClassNames: _s, resolvedStyles: Bs } = ei({
    props: t,
    styles: o,
    classNames: n
  });
  m.useEffect(() => {
    x && st.selectFirstOption();
  }, [x, Gt]), m.useEffect(() => {
    y === null && on(""), y != null && Kt && (zn?.value !== Kt.value || zn?.label !== Kt.label) && on(Kt.label);
  }, [y, Kt]), m.useEffect(() => {
    !Do && !Oo && on(De != null ? `${De}` in je ? je[`${De}`]?.label : Fe.current[`${De}`]?.label || "" : "");
  }, [je, De]), m.useEffect(() => {
    De && `${De}` in je && (Fe.current[`${De}`] = je[`${De}`]);
  }, [je, De]);
  const Bi = /* @__PURE__ */ a.jsx(Ee.ClearButton, {
    ...Z,
    onClear: () => {
      Tr(null, null), on(""), ue?.();
    }
  }), Vs = B && De != null && !A && !T;
  return /* @__PURE__ */ a.jsxs(a.Fragment, { children: [/* @__PURE__ */ a.jsxs(Ee, {
    store: st,
    __staticSelector: "Select",
    classNames: _s,
    styles: Bs,
    unstyled: r,
    readOnly: T,
    size: D,
    attributes: ye,
    floatingHeight: z,
    keepMounted: Ne,
    onOptionSubmit: (Ue) => {
      j?.(Ue);
      const at = Q && `${je[Ue].value}` == `${De}` ? null : je[Ue], Fn = at ? at.value : null;
      Fn !== De && Tr(Fn, at), !Do && on(Fn != null && at?.label || ""), st.closeDropdown();
    },
    ...k,
    children: [/* @__PURE__ */ a.jsx(Ee.Target, {
      targetType: F ? "input" : "button",
      autoComplete: Se,
      withExpandedAttribute: !0,
      children: /* @__PURE__ */ a.jsx(Lt, {
        id: Ut,
        __defaultRightSection: /* @__PURE__ */ a.jsx(Ee.Chevron, {
          size: D,
          error: ae,
          unstyled: r,
          color: de
        }),
        __clearSection: Bi,
        __clearable: Vs,
        __clearSectionMode: fe,
        rightSection: _,
        rightSectionPointerEvents: ie || "none",
        ...Ce,
        size: D,
        __staticSelector: "Select",
        disabled: A,
        readOnly: T || !F,
        value: Gt,
        onChange: (Ue) => {
          if (Hw(Ue)) {
            if (!T) {
              const at = fx(je, Ue.currentTarget.value);
              at && `${at.value}` != `${De}` && (Tr(at.value, at), !Do && on(at.label));
            }
            return;
          }
          on(Ue.currentTarget.value), st.openDropdown(), x && st.selectFirstOption();
        },
        onFocus: (Ue) => {
          Ae && F && st.openDropdown(), f?.(Ue);
        },
        onBlur: (Ue) => {
          Ne && st.clickSelectedOption(), st.closeDropdown();
          const at = De != null && (`${De}` in je ? je[`${De}`] : Fe.current[`${De}`]);
          on(at && at.label || ""), p?.(Ue);
        },
        onClick: (Ue) => {
          F ? st.openDropdown() : st.toggleDropdown(), h?.(Ue);
        },
        classNames: _s,
        styles: Bs,
        unstyled: r,
        pointer: !F,
        error: ae,
        attributes: ye
      })
    }), /* @__PURE__ */ a.jsx(Vw, {
      data: rt,
      hidden: T || A,
      filter: L,
      search: Gt,
      limit: C,
      hiddenWhenEmpty: !M,
      withScrollArea: I,
      maxDropdownHeight: P,
      filterOptions: !!F && Kt?.label !== Gt,
      value: De,
      checkIconPosition: V,
      withCheckIcon: R,
      withAlignedLabels: E,
      nothingFoundMessage: M,
      unstyled: r,
      labelId: Ce.label ? `${Ut}-label` : void 0,
      "aria-label": Ce.label ? void 0 : Ce["aria-label"],
      renderOption: le,
      scrollAreaProps: ee
    })]
  }), /* @__PURE__ */ a.jsx(Ee.HiddenInput, {
    value: De,
    name: $,
    form: H,
    disabled: A,
    ...W
  })] });
});
Zo.classes = {
  ...Lt.classes,
  ...Ee.classes
};
Zo.displayName = "@mantine/core/Select";
function Ah(e) {
  if (e !== void 0)
    return typeof e == "number" ? Be(e) : e;
}
function a0({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const i = Po(), c = t === void 0 ? e : t, l = o !== void 0, d = fl({
    "--sg-spacing-x": Tt(Xo(e)),
    "--sg-spacing-y": Tt(Xo(c)),
    "--sg-auto-rows": r,
    ...l ? { "--sg-min-col-width": Ah(o) } : { "--sg-cols": Xo(n)?.toString() }
  }), f = ea(i.breakpoints).reduce((h, v) => (h[v] || (h[v] = {}), typeof e == "object" && e[v] !== void 0 && (h[v]["--sg-spacing-x"] = Tt(e[v])), typeof c == "object" && c[v] !== void 0 && (h[v]["--sg-spacing-y"] = Tt(c[v])), !l && typeof n == "object" && n[v] !== void 0 && (h[v]["--sg-cols"] = n[v]), h), {}), p = Jy(ea(f), i.breakpoints).filter((h) => ea(f[h.value]).length > 0).map((h) => ({
    query: `(min-width: ${i.breakpoints[h.value]})`,
    styles: f[h.value]
  }));
  return /* @__PURE__ */ a.jsx(ul, {
    styles: d,
    media: p,
    selector: s
  });
}
function tc(e) {
  return typeof e == "object" && e !== null ? ea(e) : [];
}
function i0(e) {
  return e.sort((t, n) => xa(t) - xa(n));
}
function c0({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o }) {
  return i0(Array.from(/* @__PURE__ */ new Set([
    ...tc(e),
    ...tc(t),
    ...o !== void 0 ? [] : tc(n)
  ])));
}
function l0({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const i = t === void 0 ? e : t, c = o !== void 0, l = fl({
    "--sg-spacing-x": Tt(Xo(e)),
    "--sg-spacing-y": Tt(Xo(i)),
    "--sg-auto-rows": r,
    ...c ? { "--sg-min-col-width": Ah(o) } : { "--sg-cols": Xo(n)?.toString() }
  }), d = c0({
    spacing: e,
    verticalSpacing: t,
    cols: n,
    minColWidth: o
  }), f = d.reduce((h, v) => (h[v] || (h[v] = {}), typeof e == "object" && e[v] !== void 0 && (h[v]["--sg-spacing-x"] = Tt(e[v])), typeof i == "object" && i[v] !== void 0 && (h[v]["--sg-spacing-y"] = Tt(i[v])), !c && typeof n == "object" && n[v] !== void 0 && (h[v]["--sg-cols"] = n[v]), h), {}), p = d.map((h) => ({
    query: `simple-grid (min-width: ${h})`,
    styles: f[h]
  }));
  return /* @__PURE__ */ a.jsx(ul, {
    styles: l,
    container: p,
    selector: s
  });
}
var Dh = {
  container: "m_925c2d2c",
  root: "m_2415a157"
};
const d0 = {
  cols: 1,
  spacing: "md",
  type: "media"
}, Sn = me((e) => {
  const t = se("SimpleGrid", d0, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, cols: l, verticalSpacing: d, spacing: f, type: p, minColWidth: h, autoFlow: v, autoRows: g, attributes: y, ...w } = t, x = Ie({
    name: "SimpleGrid",
    classes: Dh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: y,
    vars: c
  }), N = $f(), j = h !== void 0 ? v || "auto-fill" : void 0;
  return p === "container" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [/* @__PURE__ */ a.jsx(l0, {
    ...t,
    selector: `.${N}`
  }), /* @__PURE__ */ a.jsx("div", {
    ...x("container"),
    children: /* @__PURE__ */ a.jsx(oe, {
      ...x("root", { className: N }),
      ...w,
      "data-auto-cols": j
    })
  })] }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [/* @__PURE__ */ a.jsx(a0, {
    ...t,
    selector: `.${N}`
  }), /* @__PURE__ */ a.jsx(oe, {
    ...x("root", { className: N }),
    ...w,
    "data-auto-cols": j
  })] });
});
Sn.classes = Dh;
Sn.displayName = "@mantine/core/SimpleGrid";
const [u0, f0] = Ln("Table component was not found in the tree");
var ws = {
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
function p0(e, t) {
  if (!t) return;
  const n = {};
  return t.columnBorder && e.withColumnBorders && (n["data-with-column-border"] = !0), t.rowBorder && e.withRowBorders && (n["data-with-row-border"] = !0), t.striped && e.striped && (n["data-striped"] = e.striped), t.highlightOnHover && e.highlightOnHover && (n["data-hover"] = !0), t.captionSide && e.captionSide && (n["data-side"] = e.captionSide), t.stickyHeader && e.stickyHeader && (n["data-sticky"] = !0), n;
}
function Mo(e, t) {
  const n = `Table${e.charAt(0).toUpperCase()}${e.slice(1)}`, o = me((r) => {
    const s = se(n, {}, r), { classNames: i, className: c, style: l, styles: d, ...f } = s, p = f0();
    return /* @__PURE__ */ a.jsx(oe, {
      component: e,
      ...p0(p, t),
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
  return o.displayName = `@mantine/core/${n}`, o.classes = ws, o;
}
const Nc = Mo("th", { columnBorder: !0 }), Lh = Mo("td", { columnBorder: !0 }), aa = Mo("tr", {
  rowBorder: !0,
  striped: !0,
  highlightOnHover: !0
}), Oh = Mo("thead", { stickyHeader: !0 }), $h = Mo("tbody"), zh = Mo("tfoot"), Fh = Mo("caption", { captionSide: !0 }), h0 = { type: "scrollarea" }, _h = Oe((e, { minWidth: t, maxHeight: n, type: o }) => ({ scrollContainer: {
  "--table-min-width": Be(t),
  "--table-max-height": Be(n),
  "--table-overflow": o === "native" ? "auto" : void 0
} })), Ci = me((e) => {
  const t = se("TableScrollContainer", h0, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, children: l, minWidth: d, maxHeight: f, type: p, scrollAreaProps: h, attributes: v, ...g } = t, y = Ie({
    name: "TableScrollContainer",
    classes: ws,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: v,
    vars: c,
    varsResolver: _h,
    rootSelector: "scrollContainer"
  });
  return /* @__PURE__ */ a.jsx(oe, {
    component: p === "scrollarea" ? pn : "div",
    ...p === "scrollarea" ? f ? {
      offsetScrollbars: "xy",
      ...h
    } : {
      offsetScrollbars: "x",
      ...h
    } : {},
    ...y("scrollContainer"),
    ...g,
    children: /* @__PURE__ */ a.jsx("div", {
      ...y("scrollContainerInner"),
      children: l
    })
  });
});
Ci.classes = ws;
Ci.varsResolver = _h;
Ci.displayName = "@mantine/core/TableScrollContainer";
function Vl({ data: e }) {
  return /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    e.caption && /* @__PURE__ */ a.jsx(Fh, { children: e.caption }),
    e.head && /* @__PURE__ */ a.jsx(Oh, { children: /* @__PURE__ */ a.jsx(aa, { children: e.head.map((t, n) => /* @__PURE__ */ a.jsx(Nc, { children: t }, n)) }) }),
    e.body && /* @__PURE__ */ a.jsx($h, { children: e.body.map((t, n) => /* @__PURE__ */ a.jsx(aa, { children: t.map((o, r) => /* @__PURE__ */ a.jsx(Lh, { children: o }, r)) }, n)) }),
    e.foot && /* @__PURE__ */ a.jsx(zh, { children: /* @__PURE__ */ a.jsx(aa, { children: e.foot.map((t, n) => /* @__PURE__ */ a.jsx(Nc, { children: t }, n)) }) })
  ] });
}
Vl.displayName = "@mantine/core/TableDataRenderer";
const m0 = {
  withRowBorders: !0,
  verticalSpacing: 7
}, Bh = Oe((e, { layout: t, captionSide: n, horizontalSpacing: o, verticalSpacing: r, borderColor: s, stripedColor: i, highlightOnHoverColor: c, striped: l, highlightOnHover: d, stickyHeaderOffset: f, stickyHeader: p }) => ({ table: {
  "--table-layout": t,
  "--table-caption-side": n,
  "--table-horizontal-spacing": Tt(o),
  "--table-vertical-spacing": Tt(r),
  "--table-border-color": s ? ot(s, e) : void 0,
  "--table-striped-color": l && i ? ot(i, e) : void 0,
  "--table-highlight-on-hover-color": d && c ? ot(c, e) : void 0,
  "--table-sticky-header-offset": p ? Be(f) : void 0
} })), ut = me((e) => {
  const t = se("Table", m0, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, horizontalSpacing: l, verticalSpacing: d, captionSide: f, stripedColor: p, highlightOnHoverColor: h, striped: v, highlightOnHover: g, withColumnBorders: y, withRowBorders: w, withTableBorder: x, borderColor: N, layout: j, data: k, children: T, stickyHeader: A, stickyHeaderOffset: L, mod: C, tabularNums: I, attributes: P, ...z } = t, D = Ie({
    name: "Table",
    props: t,
    className: o,
    style: r,
    classes: ws,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: P,
    rootSelector: "table",
    vars: c,
    varsResolver: Bh,
    stable: !0
  }), F = v === !0 ? "odd" : v || void 0, _ = f || "bottom", V = m.useMemo(() => ({
    getStyles: D,
    stickyHeader: A,
    striped: F,
    highlightOnHover: g,
    withColumnBorders: y,
    withRowBorders: w,
    captionSide: _
  }), [
    D,
    A,
    F,
    g,
    y,
    w,
    _
  ]);
  return /* @__PURE__ */ a.jsx(u0, {
    value: V,
    children: /* @__PURE__ */ a.jsx(oe, {
      component: "table",
      mod: [{
        withTableBorder: x,
        tabularNums: I
      }, C],
      ...D("table"),
      ...z,
      children: T || !!k && /* @__PURE__ */ a.jsx(Vl, { data: k })
    })
  });
});
ut.classes = ws;
ut.varsResolver = Bh;
ut.displayName = "@mantine/core/Table";
ut.Td = Lh;
ut.Th = Nc;
ut.Tr = aa;
ut.Thead = Oh;
ut.Tbody = $h;
ut.Tfoot = zh;
ut.Caption = Fh;
ut.ScrollContainer = Ci;
ut.DataRenderer = Vl;
const [g0, Hl] = Ln("Tabs component was not found in the tree");
var xs = {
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
const ql = me((e) => {
  const t = se("TabsList", null, e), { children: n, className: o, grow: r, justify: s, classNames: i, styles: c, style: l, mod: d, ...f } = t, p = Hl();
  return /* @__PURE__ */ a.jsx(oe, {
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
ql.classes = xs;
ql.displayName = "@mantine/core/TabsList";
const Wl = me((e) => {
  const t = se("TabsPanel", null, e), { children: n, className: o, value: r, classNames: s, styles: i, style: c, mod: l, keepMounted: d, ...f } = t, p = Lf(), h = Hl();
  m.useEffect(() => (h.setMountedPanel(r, !0), () => {
    h.setMountedPanel(r, !1);
  }), [r]);
  const v = h.value === r, g = h.keepMounted || d, y = h.keepMountedMode !== "display-none", w = g && y && p !== "test" ? /* @__PURE__ */ a.jsx(m.Activity, {
    mode: v ? "visible" : "hidden",
    children: n
  }) : g || v ? n : null;
  return /* @__PURE__ */ a.jsx(oe, {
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
Wl.classes = xs;
Wl.displayName = "@mantine/core/TabsPanel";
const Ul = me((e) => {
  const t = se("TabsTab", null, e), { className: n, children: o, rightSection: r, leftSection: s, value: i, onClick: c, onKeyDown: l, disabled: d, color: f, style: p, classNames: h, styles: v, vars: g, mod: y, tabIndex: w, ...x } = t, N = Po(), { dir: j } = Wa(), k = Hl(), T = i === k.value, A = (C) => {
    k.onChange(k.allowTabDeactivation && i === k.value ? null : i), c?.(C);
  }, L = {
    classNames: h,
    styles: v,
    props: t
  };
  return /* @__PURE__ */ a.jsxs(ln, {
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
    }, y],
    role: "tab",
    id: k.getTabId(i),
    "aria-selected": T,
    tabIndex: w !== void 0 ? w : T || k.value === null ? 0 : -1,
    "aria-controls": k.mountedPanels.current.has(i) ? k.getPanelId(i) : void 0,
    onClick: A,
    __vars: { "--tabs-color": f ? ot(f, N) : void 0 },
    onKeyDown: lf({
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
Ul.classes = xs;
Ul.displayName = "@mantine/core/TabsTab";
const uu = "Tabs.Tab or Tabs.Panel component was rendered with invalid value or without value", v0 = {
  keepMounted: !0,
  keepMountedMode: "activity",
  orientation: "horizontal",
  loop: !0,
  activateTabWithKeyboard: !0,
  variant: "default",
  placement: "left"
}, Vh = Oe((e, { radius: t, color: n, autoContrast: o }) => ({ root: {
  "--tabs-radius": kt(t),
  "--tabs-color": ot(n, e),
  "--tabs-text-color": ms(o, e) ? Sr({
    color: n,
    theme: e,
    autoContrast: o
  }) : void 0
} })), ct = me((e) => {
  const t = se("Tabs", v0, e), { defaultValue: n, value: o, onChange: r, orientation: s, children: i, loop: c, id: l, activateTabWithKeyboard: d, allowTabDeactivation: f, variant: p, color: h, radius: v, inverted: g, placement: y, keepMounted: w, keepMountedMode: x, classNames: N, styles: j, unstyled: k, className: T, style: A, vars: L, autoContrast: C, mod: I, attributes: P, ...z } = t, D = Vt(l), F = m.useRef(/* @__PURE__ */ new Set()), _ = tb(), V = m.useCallback(($, H) => {
    const K = F.current;
    H && !K.has($) ? (K.add($), _()) : !H && K.has($) && (K.delete($), _());
  }, []), [R, E] = ft({
    value: o,
    defaultValue: n,
    finalValue: null,
    onChange: r
  }), M = Ie({
    name: "Tabs",
    props: t,
    classes: xs,
    className: T,
    style: A,
    classNames: N,
    styles: j,
    unstyled: k,
    attributes: P,
    vars: L,
    varsResolver: Vh
  });
  return /* @__PURE__ */ a.jsx(g0, {
    value: {
      placement: y,
      value: R,
      orientation: s,
      id: D,
      loop: c,
      activateTabWithKeyboard: d,
      getTabId: ka(`${D}-tab`, uu),
      getPanelId: ka(`${D}-panel`, uu),
      onChange: E,
      allowTabDeactivation: f,
      variant: p,
      color: h,
      radius: v,
      inverted: g,
      keepMounted: w,
      keepMountedMode: x,
      unstyled: k,
      getStyles: M,
      mountedPanels: F,
      setMountedPanel: V
    },
    children: /* @__PURE__ */ a.jsx(oe, {
      id: D,
      variant: p,
      mod: [{
        orientation: s,
        inverted: s === "horizontal" && g,
        placement: s === "vertical" && y
      }, I],
      ...M("root"),
      ...z,
      children: i
    })
  });
});
ct.classes = xs;
ct.varsResolver = Vh;
ct.displayName = "@mantine/core/Tabs";
ct.Tab = Ul;
ct.Panel = Wl;
ct.List = ql;
const Ke = me((e) => {
  const t = se([
    "Input",
    "InputWrapper",
    "TextInput"
  ], null, e);
  return /* @__PURE__ */ a.jsx(Lt, {
    component: "input",
    ...t,
    __staticSelector: "TextInput"
  });
});
Ke.classes = Lt.classes;
Ke.displayName = "@mantine/core/TextInput";
function Zr(e, t) {
  for (const n of t) {
    if (n.value === e) return n;
    if (Array.isArray(n.children)) {
      const o = Zr(e, n.children);
      if (o) return o;
    }
  }
  return null;
}
function Ea(e, t, n = []) {
  const o = Zr(e, t);
  return o ? !Array.isArray(o.children) || o.children.length === 0 ? [o.value] : (o.children.forEach((r) => {
    Array.isArray(r.children) && r.children.length > 0 ? Ea(r.value, t, n) : n.push(r.value);
  }), n) : n;
}
function Hh(e) {
  return e.reduce((t, n) => (Array.isArray(n.children) && n.children.length > 0 ? t.push(...Hh(n.children)) : t.push(n.value), t), []);
}
function Ni(e, t, n = []) {
  const o = [];
  for (const r of e) if (Array.isArray(r.children) && r.children.length > 0) {
    const s = Ni(r.children, t, n);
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
function y0(e, t, n) {
  return n.length === 0 ? !1 : n.includes(e) ? !0 : Ni(t, n).result.some((o) => o.value === e && o.checked);
}
const b0 = Hf(y0);
function w0(e, t, n) {
  return n.length === 0 ? !1 : Ni(t, n).result.some((o) => o.value === e && o.indeterminate);
}
const x0 = Hf(w0);
function qh(e, t, n, o = {}) {
  return t.forEach((r) => {
    o[r.value] = r.value in e ? e[r.value] : r.value === n, Array.isArray(r.children) && qh(e, r.children, n, o);
  }), o;
}
function j0(e, t, n) {
  if (n) return e;
  const o = [];
  return e.forEach((r) => o.push(...Ea(r, t))), Array.from(new Set(o));
}
function Wh(e) {
  const t = [];
  for (const n of e)
    t.push(n.value), Array.isArray(n.children) && n.children.length > 0 && t.push(...Wh(n.children));
  return t;
}
function Uh({ initialSelectedState: e = [], expandedState: t, initialCheckedState: n = [], checkedState: o, initialExpandedState: r = {}, selectedState: s, multiple: i = !1, onNodeCollapse: c, onNodeExpand: l, onCheckedStateChange: d, onSelectedStateChange: f, onExpandedStateChange: p, onLoadChildren: h, checkStrictly: v = !1 } = {}) {
  const [g, y] = m.useState([]), [w, x] = ft({
    value: t,
    defaultValue: r,
    finalValue: {},
    onChange: p
  }), [N, j] = ft({
    value: s,
    defaultValue: e,
    finalValue: [],
    onChange: f
  }), [k, T] = ft({
    value: o,
    defaultValue: n,
    finalValue: [],
    onChange: d
  }), [A, L] = m.useState(null), C = m.useRef(/* @__PURE__ */ new Set()), I = m.useRef(/* @__PURE__ */ new Set()), [P, z] = m.useState([]), [D, F] = m.useState({}), _ = m.useCallback((U) => {
    x(qh(w, U, N)), T(j0(k, U, v)), y(U);
  }, [
    N,
    k,
    w,
    v
  ]), V = m.useCallback(async (U) => {
    if (h && !(C.current.has(U) || I.current.has(U))) {
      C.current.add(U), z(Array.from(C.current)), F((q) => {
        if (!(U in q)) return q;
        const G = { ...q };
        return delete G[U], G;
      });
      try {
        await h(U), I.current.add(U);
      } catch (q) {
        const G = q instanceof Error ? q : new Error(String(q));
        F((de) => ({
          ...de,
          [U]: G
        }));
      } finally {
        C.current.delete(U), z(Array.from(C.current));
      }
    }
  }, [h]), R = m.useCallback((U) => {
    if (!h) return;
    const q = Zr(U, g);
    q && q.hasChildren && !Array.isArray(q.children) && V(U);
  }, [
    h,
    g,
    V
  ]), E = m.useCallback((U) => {
    const q = {
      ...w,
      [U]: !w[U]
    };
    q[U] ? l?.(U) : c?.(U), q[U] && R(U), x(q);
  }, [
    c,
    l,
    w,
    R
  ]), M = m.useCallback((U) => {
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
  ]), H = m.useCallback(() => {
    const U = { ...w };
    Object.keys(U).forEach((q) => {
      U[q] = !0, R(q);
    }), x(U);
  }, [w, R]), K = m.useCallback(() => {
    const U = { ...w };
    Object.keys(U).forEach((q) => {
      U[q] = !1;
    }), x(U);
  }, [w]), O = m.useCallback((U) => {
    if (!i)
      return N.includes(U) ? (L(null), []) : (L(U), [U]);
    if (N.includes(U))
      return L(null), N.filter((q) => q !== U);
    L(U), j([...N, U]);
  }, [N]), Y = m.useCallback((U) => {
    L(U), j(i ? N.includes(U) ? N : [...N, U] : [U]);
  }, [N]), Q = m.useCallback((U) => {
    A === U && L(null), j(N.filter((q) => q !== U));
  }, [N]), ae = m.useCallback(() => {
    j([]), L(null);
  }, []), ie = m.useCallback((U) => {
    if (v)
      k.includes(U) || T([...k, U]);
    else {
      const q = Ea(U, g);
      T(Array.from(/* @__PURE__ */ new Set([...k, ...q])));
    }
  }, [
    g,
    k,
    v
  ]), ce = m.useCallback((U) => {
    if (v) T(k.filter((q) => q !== U));
    else {
      const q = Ea(U, g);
      T(k.filter((G) => !q.includes(G)));
    }
  }, [
    g,
    k,
    v
  ]), B = m.useCallback(() => {
    T(v ? Wh(g) : Hh(g));
  }, [g, v]), fe = m.useCallback(() => {
    T([]);
  }, []), Z = m.useCallback(() => v ? k.map((U) => {
    const q = Zr(U, g);
    return {
      checked: !0,
      indeterminate: !1,
      value: U,
      hasChildren: q ? Array.isArray(q.children) && q.children.length > 0 || !!q.hasChildren : !1
    };
  }) : Ni(g, k).result, [
    v,
    k,
    g
  ]), W = m.useCallback((U) => v ? k.includes(U) : b0(U, g, k), [
    v,
    k,
    g
  ]), le = m.useCallback((U) => v ? !1 : x0(U, g, k), [
    v,
    k,
    g
  ]), ue = m.useCallback((U) => P.includes(U), [P]), Se = m.useCallback((U) => D[U] || null, [D]), ee = m.useCallback((U) => {
    I.current.delete(U), F((q) => {
      if (!(U in q)) return q;
      const G = { ...q };
      return delete G[U], G;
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
    collapse: M,
    expand: $,
    expandAllNodes: H,
    collapseAllNodes: K,
    setExpandedState: x,
    checkNode: ie,
    uncheckNode: ce,
    checkAllNodes: B,
    uncheckAllNodes: fe,
    setCheckedState: T,
    toggleSelected: O,
    select: Y,
    deselect: Q,
    clearSelected: ae,
    setSelectedState: j,
    getCheckedNodes: Z,
    isNodeChecked: W,
    isNodeIndeterminate: le,
    isNodeLoading: ue,
    getNodeLoadError: Se,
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
    M,
    $,
    H,
    K,
    x,
    ie,
    ce,
    B,
    fe,
    T,
    O,
    Y,
    Q,
    ae,
    j,
    Z,
    W,
    le,
    ue,
    Se,
    V,
    ee
  ]);
}
function S0(e, t, n) {
  const o = Zr(t, e);
  if (!o || !o.children) return !1;
  function r(s) {
    for (const i of s)
      if (i.value === n || i.children && r(i.children)) return !0;
    return !1;
  }
  return r(o.children);
}
function k0(e, t, n, o) {
  const r = t.getBoundingClientRect(), s = e.clientY - r.top, i = r.height;
  return n ? o ? s < i * 0.5 ? "before" : "inside" : s < i * 0.25 ? "before" : s > i * 0.75 ? "after" : "inside" : s < i * 0.5 ? "before" : "after";
}
const C0 = {
  elementProps: {},
  dragHandleProps: void 0
};
function N0({ nodeValue: e, hasChildren: t, isExpanded: n, data: o, onDragDrop: r, dragStateRef: s, allowDrop: i, withDragHandle: c }) {
  const [l, d] = m.useState(!1);
  return m.useEffect(() => {
    if (!c || !l) return;
    const y = () => d(!1);
    return window.addEventListener("mouseup", y), () => window.removeEventListener("mouseup", y);
  }, [c, l]), r ? {
    elementProps: {
      draggable: c ? l : !0,
      onDragStart: (y) => {
        if (c && !l) return;
        y.stopPropagation(), y.dataTransfer.effectAllowed = "move", y.dataTransfer.setData("text/plain", e), s.current.draggedValue = e;
        const w = y.currentTarget, x = w.closest("[role=treeitem]");
        x && x.setAttribute("data-dragging", "true"), requestAnimationFrame(() => {
          w.setAttribute("data-dragging", "true");
        });
      },
      onDragOver: (y) => {
        const w = s.current.draggedValue;
        if (!w || w === e || S0(o, w, e)) return;
        const x = y.currentTarget, N = k0(y, x, t, n);
        if (i && !i({
          draggedNode: w,
          targetNode: e,
          position: N
        })) {
          const k = s.current.currentDropTarget;
          k && k !== x && k.removeAttribute("data-drag-over"), x.removeAttribute("data-drag-over"), s.current.currentDropTarget = null;
          return;
        }
        y.preventDefault(), y.stopPropagation(), y.dataTransfer.dropEffect = "move";
        const j = s.current.currentDropTarget;
        j && j !== x && j.removeAttribute("data-drag-over"), x.setAttribute("data-drag-over", N), s.current.currentDropTarget = x;
      },
      onDragLeave: (y) => {
        const w = y.currentTarget, x = y.relatedTarget;
        x && w.contains(x) || (w.removeAttribute("data-drag-over"), s.current.currentDropTarget === w && (s.current.currentDropTarget = null));
      },
      onDrop: (y) => {
        y.preventDefault(), y.stopPropagation();
        const w = y.currentTarget, x = w.getAttribute("data-drag-over");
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
      onDragEnd: (y) => {
        const w = y.currentTarget;
        w.removeAttribute("data-dragging");
        const x = w.closest("[role=treeitem]");
        x && x.removeAttribute("data-dragging");
        const N = s.current.currentDropTarget;
        N && N.removeAttribute("data-drag-over"), s.current.draggedValue = null, s.current.currentDropTarget = null, c && d(!1);
      }
    },
    dragHandleProps: c ? { onMouseDown: () => d(!0) } : void 0
  } : C0;
}
function fu(e, t, n) {
  if (!e || !t) return [];
  const o = n.indexOf(e), r = n.indexOf(t), s = Math.min(o, r), i = Math.max(o, r);
  return n.slice(s, i + 1);
}
function E0(e, t) {
  for (let n = e; n && n !== t; ) {
    if (n.style.display === "none") return !1;
    n = n.parentElement;
  }
  return !0;
}
function Kl({ node: e, getStyles: t, rootIndex: n, controller: o, expandOnClick: r, selectOnClick: s, isSubtree: i, level: c = 1, renderNode: l, flatValues: d, allowRangeSelection: f, expandOnSpace: p, checkOnSpace: h, keepMounted: v, onDragDrop: g, allowDrop: y, withDragHandle: w, dragStateRef: x, data: N }) {
  const j = m.useRef(null), k = Array.isArray(e.children) && e.children.length > 0, T = !!e.hasChildren && !k, A = k || T, L = o.isNodeLoading(e.value), C = o.getNodeLoadError(e.value), I = o.expandedState[e.value] || !1, P = (e.children || []).map((M) => /* @__PURE__ */ a.jsx(Kl, {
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
    allowDrop: y,
    withDragHandle: w,
    dragStateRef: x,
    data: N
  }, M.value)), { elementProps: z, dragHandleProps: D } = N0({
    nodeValue: e.value,
    hasChildren: A,
    isExpanded: I,
    data: N,
    onDragDrop: g,
    dragStateRef: x,
    allowDrop: y,
    withDragHandle: w
  }), F = (M) => {
    if (M.nativeEvent.code === "ArrowRight")
      if (M.stopPropagation(), M.preventDefault(), I) {
        const $ = M.currentTarget.querySelector("[role=treeitem]");
        $?.setAttribute("data-focus-ring", "true"), $?.focus();
      } else o.expand(e.value);
    if (M.nativeEvent.code === "ArrowLeft") {
      if (M.stopPropagation(), M.preventDefault(), I && A) o.collapse(e.value);
      else if (i) {
        const $ = Pd(M.currentTarget, "[role=treeitem]");
        $?.setAttribute("data-focus-ring", "true"), $?.focus();
      }
    }
    if (M.nativeEvent.code === "ArrowDown" || M.nativeEvent.code === "ArrowUp") {
      const $ = Pd(M.currentTarget, "[data-tree-root]");
      if (!$) return;
      M.stopPropagation(), M.preventDefault();
      const H = Array.from($.querySelectorAll("[role=treeitem]")).filter((Q) => E0(Q, $)), K = H.indexOf(M.currentTarget);
      if (K === -1) return;
      const O = M.nativeEvent.code === "ArrowDown" ? K + 1 : K - 1, Y = H[O];
      if (Y?.setAttribute("data-focus-ring", "true"), Y?.focus(), M.shiftKey) {
        const Q = H[O];
        Q && o.setSelectedState(fu(o.anchorNode, Q.dataset.value, d));
      }
    }
    M.nativeEvent.code === "Space" && (p && (M.stopPropagation(), M.preventDefault(), o.toggleExpanded(e.value)), h && (M.stopPropagation(), M.preventDefault(), o.isNodeChecked(e.value) ? o.uncheckNode(e.value) : o.checkNode(e.value)));
  }, _ = (M) => {
    M.stopPropagation(), f && M.shiftKey && o.anchorNode ? (o.setSelectedState(fu(o.anchorNode, e.value, d)), j.current?.focus()) : (r && o.toggleExpanded(e.value), s && o.select(e.value), j.current?.focus());
  }, V = o.selectedState.includes(e.value), R = {
    ...t("label"),
    onClick: _,
    "data-selected": V || void 0,
    "data-value": e.value,
    ...z
  }, E = I && L && P.length === 0;
  return /* @__PURE__ */ a.jsxs("li", {
    ...t("node", { style: { "--label-offset": `calc(var(--level-offset) * ${c - 1})` } }),
    role: "treeitem",
    "aria-selected": V,
    "data-value": e.value,
    "data-selected": V || void 0,
    "data-level": c,
    tabIndex: n === 0 ? 0 : -1,
    onKeyDown: F,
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
        expanded: I,
        hasChildren: A,
        isLoading: L,
        loadError: C,
        elementProps: R,
        dragHandleProps: D
      }) : /* @__PURE__ */ a.jsx("div", {
        ...R,
        children: e.label
      }),
      E && /* @__PURE__ */ a.jsx(oe, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": c,
        children: /* @__PURE__ */ a.jsx("li", {
          ...t("node", { style: { "--label-offset": `calc(var(--level-offset) * ${c})` } }),
          children: /* @__PURE__ */ a.jsx("div", {
            ...t("label"),
            children: /* @__PURE__ */ a.jsx(Ff, {
              size: 16,
              style: { marginInlineStart: 4 }
            })
          })
        })
      }),
      v && P.length > 0 ? /* @__PURE__ */ a.jsx(m.Activity, {
        mode: I ? "visible" : "hidden",
        children: /* @__PURE__ */ a.jsx(oe, {
          component: "ul",
          role: "group",
          ...t("subtree"),
          "data-level": c,
          children: P
        })
      }) : I && P.length > 0 && /* @__PURE__ */ a.jsx(oe, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": c,
        children: P
      })
    ]
  });
}
Kl.displayName = "@mantine/core/TreeNode";
var Kh = {
  root: "m_f698e191",
  subtree: "m_75f3ecf",
  node: "m_f6970eb1",
  label: "m_dc283425",
  flatLine: "m_c03b303c",
  flatLineClosing: "m_bf7448d9"
};
function Gh(e) {
  return e.reduce((t, n) => (t.push(n.value), n.children && t.push(...Gh(n.children)), t), []);
}
const P0 = {
  expandOnClick: !0,
  allowRangeSelection: !0,
  expandOnSpace: !0
}, Yh = Oe((e, { levelOffset: t }) => ({ root: { "--level-offset": Tt(t) } })), Ei = me((e) => {
  const t = se("Tree", P0, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: c, data: l, expandOnClick: d, tree: f, renderNode: p, selectOnClick: h, clearSelectionOnOutsideClick: v, allowRangeSelection: g, expandOnSpace: y, levelOffset: w, checkOnSpace: x, keepMounted: N, onDragDrop: j, allowDrop: k, withDragHandle: T, withLines: A, attributes: L, ref: C, ...I } = t, P = Uh(), z = f || P, D = m.useRef({
    draggedValue: null,
    currentDropTarget: null
  }), F = Ie({
    name: "Tree",
    classes: Kh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: L,
    vars: c,
    varsResolver: Yh
  }), _ = gv(() => v && z.clearSelected()), V = We(C, _), R = m.useMemo(() => Gh(l), [l]);
  m.useEffect(() => {
    z.initialize(l);
  }, [l]);
  const E = l.map((M, $) => /* @__PURE__ */ a.jsx(Kl, {
    node: M,
    getStyles: F,
    rootIndex: $,
    expandOnClick: d,
    selectOnClick: h,
    controller: z,
    renderNode: p,
    flatValues: R,
    allowRangeSelection: g,
    expandOnSpace: y,
    checkOnSpace: x,
    keepMounted: N,
    onDragDrop: j,
    allowDrop: k,
    withDragHandle: T,
    dragStateRef: D,
    data: l
  }, M.value));
  return /* @__PURE__ */ a.jsx(oe, {
    component: "ul",
    ref: V,
    ...F("root"),
    ...I,
    role: "tree",
    "aria-multiselectable": z.multiple,
    "data-tree-root": !0,
    "data-with-lines": A || void 0,
    children: E
  });
});
Ei.displayName = "@mantine/core/Tree";
Ei.classes = Kh;
Ei.varsResolver = Yh;
function T0(e) {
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
function Xh(e, t) {
  const { created: n = [], changed: o = [], removed: r = [] } = e ?? {}, s = (l) => t ? t.has(l) : !r.includes(l), i = n.find(s) ?? o.find(s), c = i ?? r[0] ?? n[0] ?? o[0];
  return { layerId: c, layerName: c && t?.get(c), canFocus: !!i };
}
function Jh(e, t, n) {
  const { project: o, documentId: r, transaction: s, version: i, actor: c, source: l, recordedAt: d, operation: f } = e, p = T0(f);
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
    ...Xh(e, n),
    canUndo: t && c.kind === "agent" && (p === "applied" || p === "batchApplied")
  };
}
function R0(e, t) {
  return [t, ...e.filter(
    (n) => n.transaction !== t.transaction || n.documentId !== t.documentId || n.project !== t.project
  ).slice(0, 49)];
}
function M0(e, t, n) {
  const o = e.slice().reverse();
  if (t === n) return o;
  const r = [];
  for (const s of n) {
    if (t.includes(s) || o.some((i) => i.project === s.project && i.documentId === s.documentId && i.transaction === s.transaction)) break;
    r.push(s);
  }
  return r.concat(o).slice(0, 50);
}
function I0(e, t, n) {
  const o = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
  return e.map((i) => {
    const c = Jh(i, !o.has(i.project), n?.(i));
    c.projectName = t.get(i.project), o.add(i.project);
    const l = r.get(i.project) ?? /* @__PURE__ */ new Set();
    if (c.layerId && l.has(c.layerId) && (c.canFocus = !1), (i.operation === "undo" || i.operation === "redo") && s.add(i.project), !s.has(i.project)) for (const d of i.removed) l.add(d);
    return r.set(i.project, l), c;
  });
}
function A0(e, t, n, o, r) {
  const s = e.filter((d) => d.project === t && d.documentId === n), i = new Map(s.map((d) => [d.transaction, d])), c = o?.sequence ?? 0, l = s.filter((d) => d.sequence > c).map((d, f) => Jh(d, f === 0, r));
  if (o)
    for (let d = o.entries.length - 1; d >= 0 && l.length < 50; d--) {
      const f = o.entries[d], { transaction: p, position: h, actor: v, kind: g, recordedAt: y, operation: w, outcome: x } = f, N = i.get(p), j = l.length === 0;
      l.push({
        project: t,
        documentId: n,
        transaction: p,
        version: h,
        actor: v,
        kind: g,
        recordedAt: y,
        operation: N?.operation ?? w?.op,
        source: N?.source,
        ...Xh(x ?? N, r),
        canUndo: j && o.sequence === void 0 ? void 0 : j && v.kind === "agent" && (g === "applied" || g === "batchApplied")
      });
    }
  return l;
}
function D0(e) {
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
function pu(e) {
  return !e.includes("'") && !/[\r\n]/.test(e) ? `'${e}'` : JSON.stringify(e);
}
function Zh(e) {
  const t = ["mcp", "--workspace", e.workspace], n = JSON.stringify(
    { mcpServers: { assemblash: { command: e.executable, args: t } } },
    null,
    2
  ), o = [
    "[mcp_servers.assemblash]",
    `command = ${pu(e.executable)}`,
    `args = [${t.map(pu).join(", ")}]`
  ].join(`
`);
  return [
    { id: "json", title: u("agents.jsonTitle"), hint: u("agents.jsonHint"), text: n },
    { id: "codex", title: u("agents.codexTitle"), hint: u("agents.codexHint"), text: o },
    { id: "url", title: u("agents.urlTitle"), hint: u("agents.urlHint"), text: e.mcpUrl }
  ];
}
async function Qh(e) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(e);
    return;
  }
  const t = document.createElement("textarea");
  t.value = e, t.setAttribute("readonly", ""), t.style.position = "fixed", t.style.opacity = "0", document.body.append(t), t.select();
  const n = document.execCommand("copy");
  if (t.remove(), !n) throw new Error(u("agents.copyRefused"));
}
function L0({
  host: e,
  controller: t
}) {
  Te();
  const [n, o] = m.useState(null), [r, s] = m.useState(!1), i = m.useRef(e);
  i.current = e, m.useEffect(() => (t.current = (l) => {
    o(l), s(!0);
  }, () => {
    t.current = null;
  }), [t]);
  const c = n === null ? [] : Zh(n);
  return /* @__PURE__ */ a.jsxs(
    tt,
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
        /* @__PURE__ */ a.jsx(vo, { align: "center", justify: "between", gap: "3", mb: "md", children: /* @__PURE__ */ a.jsxs("div", { children: [
          /* @__PURE__ */ a.jsx(X, { component: "p", size: "xs", fw: 600, mb: 4, style: { letterSpacing: "0.08em" }, children: u("agents.protocol") }),
          /* @__PURE__ */ a.jsx($d, { order: 2, size: "h2", m: 0, children: u("agents.dialogTitle") })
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
        /* @__PURE__ */ a.jsx(pe, { id: "agents-blocks", gap: "md", children: c.map((l) => /* @__PURE__ */ a.jsxs(pe, { component: "section", className: "agent-block", "data-block": l.id, gap: "xs", children: [
          /* @__PURE__ */ a.jsxs(vo, { align: "center", justify: "between", gap: "md", my: "sm", children: [
            /* @__PURE__ */ a.jsx($d, { order: 3, size: "h4", m: 0, children: l.title }),
            /* @__PURE__ */ a.jsxs(
              te,
              {
                size: "xs",
                variant: "light",
                className: "agent-copy",
                onClick: () => {
                  Qh(l.text).then(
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
        /* @__PURE__ */ a.jsx(vo, { justify: "flex-end", gap: "md", mt: "lg", children: /* @__PURE__ */ a.jsx(te, { id: "agents-done", onClick: () => s(!1), children: u("common.done") }) })
      ]
    }
  );
}
function O0(e) {
  const t = document.createElement("div");
  t.dataset.island = "agents", document.body.append(t);
  const n = { current: null };
  ze("agents", t, /* @__PURE__ */ a.jsx(L0, { host: e, controller: n }));
  async function o() {
    try {
      const s = await ya();
      n.current?.(s);
    } catch (s) {
      const i = s instanceof He ? s.message : String(s);
      e.say(u("agents.openError", { error: i }), "error");
      return;
    }
  }
  async function r() {
    try {
      const i = Zh(await ya()).find((c) => c.id === "json");
      await Qh(i.text), e.say(u("agents.copied", { title: u("home.mcpConfig") }));
    } catch (s) {
      e.say(u("agents.copyError", { error: String(s) }), "error");
    }
  }
  return { open: o, copyConfig: r };
}
const em = [
  { id: "png", label: "PNG", detail: "export.pngDetail", icon: "ph-image" },
  { id: "svg", label: "SVG", detail: "export.svgDetail", icon: "ph-file-svg" },
  { id: "pdf", label: "PDF", detail: "export.pdfDetail", icon: "ph-file-pdf" },
  { id: "jpeg", label: "JPEG", detail: "export.jpegDetail", icon: "ph-file-jpg" },
  { id: "webp", label: "WebP", detail: "export.webpDetail", icon: "ph-file-image" }
];
function $0(e) {
  return e === "jpeg" ? "jpg" : e;
}
const Us = 90, ia = "raster", ca = "canvas", hu = 25.4 / 72, Ks = 0.1, z0 = [
  { id: "raster", label: "export.pdfModeRaster", detail: "export.pdfModeRasterDetail", icon: "ph-image" },
  { id: "vector", label: "export.pdfModeVector", detail: "export.pdfModeVectorDetail", icon: "ph-bezier-curve" }
], F0 = [
  { id: "canvas", label: "export.pageSizeCanvas", icon: "ph-frame-corners" },
  { id: "a4", label: "export.pageSizeA4", icon: "ph-file" },
  { id: "a3", label: "export.pageSizeA3", icon: "ph-files" },
  { id: "letter", label: "export.pageSizeLetter", icon: "ph-file-text" }
], _0 = {
  a4: [210, 297],
  a3: [297, 420],
  letter: [215.9, 279.4]
};
function nc(e, t) {
  const n = e.canvas.width, o = e.canvas.height, r = n > o;
  if (t === "canvas") {
    const y = n * hu, w = o * hu;
    return {
      pageSize: t,
      pageWidthMm: y,
      pageHeightMm: w,
      artworkWidthMm: y,
      artworkHeightMm: w,
      padXMm: 0,
      padYMm: 0,
      hasPadding: !1,
      landscape: r
    };
  }
  const [s, i] = _0[t], c = r ? i : s, l = r ? s : i;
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
  const d = Math.min(c / n, l / o), f = n * d, p = o * d, h = Math.max(0, (c - f) / 2), v = Math.max(0, (l - p) / 2), g = h >= Ks || v >= Ks;
  return {
    pageSize: t,
    pageWidthMm: c,
    pageHeightMm: l,
    artworkWidthMm: f,
    artworkHeightMm: p,
    padXMm: g && h >= Ks ? h : 0,
    padYMm: g && v >= Ks ? v : 0,
    hasPadding: g,
    landscape: r
  };
}
function B0(e) {
  return Math.round(e * 10) / 10;
}
const V0 = /^page\s+(\d+)(?:,\s*layer\s+([^:]+))?:\s*rasterized effect\s*\((.+)\)$/;
function H0(e) {
  if (!e || e.length === 0) return [];
  const t = [];
  for (const n of e) {
    if (n.code !== "pdfVectorFallback") continue;
    const o = V0.exec(n.message.trim()), r = o ? Number(o[1]) : null, s = o?.[2]?.trim() || null, i = n.layerId ?? s, c = o?.[3]?.trim() || null, l = n.project ?? null;
    t.push({ page: r, layerId: i, project: l, reason: c, message: n.message });
  }
  return t;
}
function tm(e) {
  const t = e.canvas.bleed;
  return t ? [t.top, t.right, t.bottom, t.left].some((n) => typeof n == "number" && n > 0) : !1;
}
function q0(e, t) {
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
        pdfMode: e.pdfMode ?? ia,
        pageSize: e.pageSize ?? ca
      };
      return e.pageSet && (n.pages = e.pageSet), e.print && tm(t) && (n.print = !0), n;
    }
  }
}
function W0(e, t, n, o) {
  if (e === "svg")
    return {
      url: vv(t, Pe(n)),
      filename: `${o}.svg`
    };
  const r = $0(e);
  return { url: mc(t, o, r), filename: `${o}.${r}` };
}
const oc = [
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
];
function Rr(e, t) {
  const n = e.canvas.width, o = e.canvas.height, r = t.longEdge === null ? 1 : t.longEdge / Math.max(n, o);
  return {
    width: Math.max(1, Math.round(n * r)),
    height: Math.max(1, Math.round(o * r)),
    scale: r
  };
}
const U0 = {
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
  invalidPageSetName: "refusals.invalidPageSetName",
  pageSetUnreadable: "refusals.pageSetUnreadable"
};
function mu(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function fo(e, t = "?") {
  return typeof e == "string" && e.length > 0 ? e : t;
}
function nm(e) {
  const t = U0[e.code];
  if (t) return u(t);
  const n = mu(e.details);
  switch (e.code) {
    case "pageSetNotFound":
      return u("refusals.pageSetNotFound", { set: fo(n.name) });
    case "pageSetMalformed":
      return u("refusals.pageSetMalformed", { set: fo(n.set) });
    case "pageSetMemberMissing": {
      const r = (Array.isArray(n.missing) ? n.missing : []).map((s) => fo(mu(s).name)).join(", ");
      return u("refusals.pageSetMemberMissing", { set: fo(n.set), names: r || "?" });
    }
    case "pageSetLoop": {
      const o = Array.isArray(n.chain) ? n.chain.map((r) => fo(r)) : [];
      return u("refusals.pageSetLoop", { set: o[0] ?? "?", chain: o.join(" → ") || "?" });
    }
    case "pageSetDuplicatePage": {
      const o = (r) => typeof r == "number" ? String(r + 1) : "?";
      return u("refusals.pageSetDuplicatePage", {
        set: fo(n.set),
        project: fo(n.project),
        first: o(n.first),
        second: o(n.second)
      });
    }
    default:
      return null;
  }
}
const K0 = 0.5;
function Mr(e, t = !1) {
  return {
    textAlign: "left",
    cursor: t ? "not-allowed" : "pointer",
    // A disabled choice must look disabled, not only act disabled (1.17.0).
    // The same factor applies in both themes: it dims the label and the box.
    opacity: t ? K0 : 1,
    ...e ? {
      backgroundColor: "var(--color-accent-soft)",
      color: "var(--color-ink)",
      borderColor: "var(--color-accent)",
      boxShadow: "inset 3px 0 var(--color-accent)"
    } : {}
  };
}
function G0(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function gu(e) {
  return e.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "assemblash-export";
}
function vu(e) {
  return e < 1024 ? u("export.bytes", { count: be(e) }) : e < 1024 * 1024 ? `${be(Math.round(e / 102.4) / 10)} KB` : `${be(Math.round(e / (1024 * 1024) * 10) / 10)} MB`;
}
function Gs(e) {
  return em.find((t) => t.id === e)?.label ?? e.toUpperCase();
}
function Y0(e) {
  return e instanceof He ? nm(e) ?? `${e.message} (${e.code})` : u("errors.unexpected", { message: String(e) });
}
function bt(e) {
  return be(B0(e));
}
function X0(e) {
  if (e.page !== null && e.reason !== null) {
    const t = be(e.page);
    return e.project && e.layerId ? u("export.vectorFallbackPageProjectLayer", {
      page: t,
      project: e.project,
      layer: e.layerId,
      reason: e.reason
    }) : e.layerId ? u("export.vectorFallbackPageLayer", { page: t, layer: e.layerId, reason: e.reason }) : e.project ? u("export.vectorFallbackPageProject", { page: t, project: e.project, reason: e.reason }) : u("export.vectorFallbackPage", { page: t, reason: e.reason });
  }
  return e.project ? `${e.project}: ${e.message}` : e.message;
}
function Ir(e) {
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
function J0({ layout: e, document: t }) {
  const i = e.pageWidthMm > 0 && e.pageHeightMm > 0 ? Math.min(44 / e.pageWidthMm, 36 / e.pageHeightMm) : 1, c = Math.max(4, e.pageWidthMm * i), l = Math.max(4, e.pageHeightMm * i), d = (52 - c) / 2, f = (44 - l) / 2, p = Math.max(2, e.artworkWidthMm * i), h = Math.max(2, e.artworkHeightMm * i), v = (52 - p) / 2, g = (44 - h) / 2, y = e.pageSize === "canvas" ? u("export.pagePreviewCanvasSize", {
    width: bt(e.pageWidthMm),
    height: bt(e.pageHeightMm),
    ptWidth: be(t.canvas.width),
    ptHeight: be(t.canvas.height)
  }) : u("export.pagePreviewSize", {
    width: bt(e.pageWidthMm),
    height: bt(e.pageHeightMm)
  }), w = e.hasPadding ? e.padYMm > 0 ? u("export.pagePreviewPadVertical", {
    width: bt(e.artworkWidthMm),
    height: bt(e.artworkHeightMm),
    pad: bt(e.padYMm)
  }) : u("export.pagePreviewPadHorizontal", {
    width: bt(e.artworkWidthMm),
    height: bt(e.artworkHeightMm),
    pad: bt(e.padXMm)
  }) : u("export.pagePreviewExact");
  return /* @__PURE__ */ a.jsx($t, { id: "export-page-preview", "data-has-padding": e.hasPadding ? "true" : "false", withBorder: !0, p: "xs", style: {
    backgroundColor: "var(--color-surface-subtle)",
    color: "var(--color-ink)",
    borderColor: "var(--color-line)"
  }, children: /* @__PURE__ */ a.jsxs(we, { gap: "sm", align: "center", wrap: "nowrap", children: [
    /* @__PURE__ */ a.jsxs("svg", { width: 52, height: 44, viewBox: "0 0 52 44", role: "img", "aria-label": u("export.pagePreviewAlt"), style: { flexShrink: 0 }, children: [
      /* @__PURE__ */ a.jsx("rect", { x: d, y: f, width: c, height: l, fill: "#ffffff", stroke: "var(--color-line-strong)", strokeWidth: 1, rx: 1 }),
      /* @__PURE__ */ a.jsx("rect", { x: v, y: g, width: p, height: h, fill: "var(--color-accent-soft)", stroke: "var(--color-accent)", strokeWidth: 1 })
    ] }),
    /* @__PURE__ */ a.jsxs(pe, { gap: 2, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ a.jsx(X, { id: "export-page-size-mm", size: "sm", fw: 600, children: y }),
      /* @__PURE__ */ a.jsx(X, { id: "export-page-padding", size: "xs", children: w })
    ] })
  ] }) });
}
function Z0({ host: e, controller: t }) {
  const [n, o] = m.useState("png"), [r, s] = m.useState("8k"), [i, c] = m.useState(Us), [l, d] = m.useState(!1), [f, p] = m.useState(!1), [h, v] = m.useState(ia), [g, y] = m.useState(ca), [w, x] = m.useState("assemblash-export"), [N, j] = m.useState(null), [k, T] = m.useState([]), [A, L] = m.useState(null), [C, I] = m.useState(!1), [P, z] = m.useState(!1), [D, F] = m.useState(null);
  Te();
  const _ = m.useRef(null), V = e.document(), R = e.pageSet(), E = n === "svg" || n === "pdf" && h === "vector", M = V ? tm(V) : !1, $ = n === "pdf" && f && R !== null, H = oc.find((B) => B.id === r) ?? oc[0], K = n === "pdf" && V ? nc(V, g) : null;
  function O() {
    _.current && URL.revokeObjectURL(_.current), _.current = null, F(null), L(null), j(null), T([]);
  }
  function Y() {
    const B = e.document();
    if (!B) return u("export.noProject");
    if ($ && R)
      return h === "vector" ? u("export.pageSetVectorSummary", { count: be(R.count), set: R.set }) : u("export.pageSetSummary", { count: be(R.count), set: R.set });
    const fe = E ? { width: B.canvas.width, height: B.canvas.height } : Rr(B, H), Z = `${be(fe.width)} × ${be(fe.height)}`;
    if (n === "svg") return `${Z} ${u("export.svgSummary")}`;
    if (n === "png") return `${Z} ${u("export.pngSummary")}`;
    if (n === "pdf") {
      const W = nc(B, g), le = bt(W.pageWidthMm), ue = bt(W.pageHeightMm);
      return h === "vector" ? u("export.vectorPdfSummary", { width: le, height: ue }) : u("export.rasterPdfSummary", { pixels: Z, width: le, height: ue });
    }
    return `${Z} ${u("export.rasterSummary", { format: Gs(n) })}`;
  }
  m.useEffect(() => {
    const B = () => {
      const fe = e.document(), Z = e.project();
      if (!fe || !Z) {
        e.say(u("export.projectRequired"), "error");
        return;
      }
      O(), x(gu(fe.name ?? Z)), o("png"), s("8k"), c(Us), d(!1), p(!1), v(ia), y(ca), z(!0);
    };
    return t.current = B, window.addEventListener("assemblash:export-open", B), () => {
      window.removeEventListener("assemblash:export-open", B), t.current = null, _.current && URL.revokeObjectURL(_.current);
    };
  }, [t, e]);
  function Q(B) {
    B !== n && (O(), o(B), B === "pdf" && s("original"));
  }
  async function ae(B) {
    if (B.preventDefault(), !B.currentTarget.reportValidity()) return;
    const fe = e.project(), Z = e.document();
    if (!fe || !Z) return;
    const W = n, ue = W === "svg" || W === "pdf" && h === "vector" ? { width: Z.canvas.width, height: Z.canvas.height, scale: 1 } : Rr(Z, H), Se = gu(w);
    x(Se);
    const ee = W0(W, fe, Z, Se), U = q0({
      format: W,
      quality: i,
      print: l,
      pageSet: $ && R ? R.set : null,
      pdfMode: h,
      pageSize: g
    }, Z), q = Gs(W);
    await e.guard(u("export.openButton"), async () => {
      O(), I(!0);
      try {
        const G = W === "svg" ? { width: ue.width, height: ue.height, bytes: 0, pages: void 0, warnings: void 0 } : await yv(fe, Se, ue.scale, U), de = await Eo(ee.url);
        _.current = URL.createObjectURL(de), F({ url: _.current, filename: ee.filename }), T(H0(G.warnings));
        const Ne = W === "svg" ? de.size : G.bytes;
        G.pages !== void 0 ? (L(u("export.readyPages", { format: q, pages: be(G.pages), size: vu(Ne) })), e.say(u("export.exportedPages", { pages: be(G.pages), format: q }))) : (L(`${be(G.width)} × ${be(G.height)} ${u("export.ready", { format: q, size: vu(Ne) })}`), e.say(u("export.exported", { width: be(G.width), height: be(G.height), format: q })));
      } catch (G) {
        throw j({ code: G instanceof He ? G.code : "unexpected", text: Y0(G) }), G;
      } finally {
        I(!1);
      }
    });
  }
  const ie = C ? $ && R ? h === "vector" ? u("export.pageSetVectorSummary", { count: be(R.count), set: R.set }) : u("export.pageSetSummary", { count: be(R.count), set: R.set }) : u("export.renderingSize", {
    width: be(E || !V ? V?.canvas.width ?? 0 : Rr(V, H).width),
    height: be(E || !V ? V?.canvas.height ?? 0 : Rr(V, H).height)
  }) : A ?? (N ? "" : Y()), ce = () => {
    z(!1), O();
  };
  return /* @__PURE__ */ a.jsx(tt, { id: "export-dialog", "data-state": P ? "open" : "closed", opened: P, onClose: ce, title: null, withCloseButton: !1, centered: !0, size: "lg", withinPortal: !1, keepMounted: !0, children: /* @__PURE__ */ a.jsx("div", { className: "export-mantine-root", children: /* @__PURE__ */ a.jsx("form", { id: "export-form", onSubmit: (B) => {
    ae(B);
  }, children: /* @__PURE__ */ a.jsxs(pe, { gap: "md", children: [
    /* @__PURE__ */ a.jsxs(we, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ a.jsxs("div", { children: [
        /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", children: u("export.eyebrow") }),
        /* @__PURE__ */ a.jsx(X, { component: "h2", fw: 700, size: "lg", children: u("export.title") })
      ] }),
      /* @__PURE__ */ a.jsx(te, { type: "button", variant: "subtle", "aria-label": u("common.close"), onClick: ce, children: "×" })
    ] }),
    /* @__PURE__ */ a.jsxs(pe, { gap: "xs", children: [
      /* @__PURE__ */ a.jsxs(we, { gap: "xs", role: "group", "aria-label": u("export.presets"), id: "export-presets", children: [
        /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", children: u("export.presets") }),
        [
          ["png", "original", u("export.original")],
          ["jpeg", "2k", "2K"],
          ["png", "4k", "4K"],
          ["pdf", "original", u("export.original")]
        ].map(([B, fe, Z]) => /* @__PURE__ */ a.jsxs(
          te,
          {
            "data-preset": B + "-" + fe,
            type: "button",
            size: "compact-xs",
            disabled: C,
            variant: "light",
            onClick: () => {
              Q(B), s(fe), c(Us), d(!1), p(!1), v(ia), y(ca), O();
            },
            children: [
              Gs(B),
              " · ",
              Z
            ]
          },
          B + fe
        ))
      ] }),
      /* @__PURE__ */ a.jsx(X, { fw: 600, children: u("export.format") }),
      /* @__PURE__ */ a.jsx(Sn, { id: "export-formats", role: "radiogroup", "aria-label": u("export.format"), cols: { base: 2, xs: 3 }, spacing: "xs", onKeyDown: Ir, children: em.map((B) => /* @__PURE__ */ a.jsx($t, { component: "button", type: "button", "data-format": B.id, role: "radio", "aria-checked": n === B.id, withBorder: !0, p: "sm", style: Mr(n === B.id), onClick: () => Q(B.id), children: /* @__PURE__ */ a.jsxs(pe, { gap: 4, children: [
        /* @__PURE__ */ a.jsxs(we, { gap: "xs", children: [
          /* @__PURE__ */ a.jsx("i", { className: `ph ${B.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ a.jsx("b", { children: B.label })
        ] }),
        /* @__PURE__ */ a.jsx(X, { size: "sm", children: u(B.detail) })
      ] }) }, B.id)) })
    ] }),
    n === "pdf" ? /* @__PURE__ */ a.jsxs(pe, { gap: "xs", children: [
      /* @__PURE__ */ a.jsx(X, { fw: 600, children: u("export.pdfMode") }),
      /* @__PURE__ */ a.jsx(Sn, { id: "export-pdf-mode", role: "radiogroup", "aria-label": u("export.pdfMode"), cols: 2, spacing: "xs", onKeyDown: Ir, children: z0.map((B) => /* @__PURE__ */ a.jsx($t, { component: "button", type: "button", "data-pdf-mode": B.id, role: "radio", "aria-checked": h === B.id, withBorder: !0, p: "sm", style: Mr(h === B.id), onClick: () => {
        O(), v(B.id);
      }, children: /* @__PURE__ */ a.jsxs(pe, { gap: 4, children: [
        /* @__PURE__ */ a.jsxs(we, { gap: "xs", children: [
          /* @__PURE__ */ a.jsx("i", { className: `ph ${B.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ a.jsx("b", { children: u(B.label) })
        ] }),
        /* @__PURE__ */ a.jsx(X, { size: "sm", children: u(B.detail) })
      ] }) }, B.id)) })
    ] }) : null,
    n === "pdf" ? /* @__PURE__ */ a.jsxs(pe, { gap: "xs", children: [
      /* @__PURE__ */ a.jsx(X, { fw: 600, children: u("export.pageSize") }),
      /* @__PURE__ */ a.jsx(Sn, { id: "export-page-size", role: "radiogroup", "aria-label": u("export.pageSize"), cols: { base: 2, xs: 4 }, spacing: "xs", onKeyDown: Ir, children: F0.map((B) => {
        const fe = V ? nc(V, B.id) : null;
        return /* @__PURE__ */ a.jsx($t, { component: "button", type: "button", "data-page-size": B.id, role: "radio", "aria-checked": g === B.id, withBorder: !0, p: "sm", style: Mr(g === B.id), onClick: () => {
          O(), y(B.id);
        }, children: /* @__PURE__ */ a.jsxs(pe, { gap: 4, children: [
          /* @__PURE__ */ a.jsxs(we, { gap: "xs", wrap: "nowrap", children: [
            /* @__PURE__ */ a.jsx("i", { className: `ph ${B.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ a.jsx("b", { children: u(B.label) })
          ] }),
          /* @__PURE__ */ a.jsx(X, { size: "xs", children: fe ? u("export.pageSizeMm", { width: bt(fe.pageWidthMm), height: bt(fe.pageHeightMm) }) : "" })
        ] }) }, B.id);
      }) }),
      K && V ? /* @__PURE__ */ a.jsx(J0, { layout: K, document: V }) : null
    ] }) : null,
    n === "pdf" && R ? /* @__PURE__ */ a.jsxs(pe, { gap: "xs", children: [
      /* @__PURE__ */ a.jsx(X, { fw: 600, children: u("export.pages") }),
      /* @__PURE__ */ a.jsx(we, { id: "export-pages", role: "radiogroup", "aria-label": u("export.pages"), grow: !0, onKeyDown: Ir, children: [["this", u("export.pagesThis")], ["set", u("export.pagesSet", { count: be(R.count), set: R.set })]].map(([B, fe]) => {
        const Z = B === "set" === f;
        return /* @__PURE__ */ a.jsx($t, { component: "button", type: "button", "data-pages": B, role: "radio", "aria-checked": Z, withBorder: !0, p: "sm", style: Mr(Z), onClick: () => {
          O(), p(B === "set");
        }, children: /* @__PURE__ */ a.jsxs(we, { gap: "xs", children: [
          /* @__PURE__ */ a.jsx("i", { className: `ph ${B === "set" ? "ph-files" : "ph-file"}`, "aria-hidden": "true" }),
          /* @__PURE__ */ a.jsx("b", { children: fe })
        ] }) }, B);
      }) })
    ] }) : null,
    /* @__PURE__ */ a.jsxs(pe, { id: "export-resolution-row", "aria-disabled": E, gap: "xs", children: [
      /* @__PURE__ */ a.jsx(X, { fw: 600, children: u("export.resolution") }),
      /* @__PURE__ */ a.jsx(we, { id: "export-options", role: "radiogroup", "aria-label": u("export.resolution"), "aria-disabled": E, grow: !0, onKeyDown: Ir, children: oc.map((B) => {
        const fe = V ? Rr(V, B) : null;
        return /* @__PURE__ */ a.jsx($t, { component: "button", type: "button", "data-resolution": B.id, disabled: E, role: "radio", "aria-checked": r === B.id && !E, withBorder: !0, p: "sm", style: Mr(r === B.id && !E, E), onClick: () => {
          s(B.id), O();
        }, children: /* @__PURE__ */ a.jsxs(pe, { gap: 4, children: [
          /* @__PURE__ */ a.jsxs(we, { gap: "xs", children: [
            /* @__PURE__ */ a.jsx("i", { className: `ph ${B.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ a.jsx("b", { children: B.id === "original" ? u("export.original") : B.id === "8k" ? u("export.resolution8k") : B.label })
          ] }),
          /* @__PURE__ */ a.jsx(X, { size: "sm", children: fe ? `${be(fe.width)} × ${be(fe.height)}` : u(B.id === "original" ? "export.documentSize" : `export.longEdge${B.id}`) })
        ] }) }, B.id);
      }) })
    ] }),
    n === "jpeg" ? /* @__PURE__ */ a.jsx(cr, { id: "export-quality", label: u("export.quality"), description: u("export.qualityHint"), value: i, min: 1, max: 100, step: 1, clampBehavior: "strict", allowDecimal: !1, required: !0, onChange: (B) => {
      O(), c(typeof B == "number" ? B : Number(B) || Us);
    } }) : null,
    n === "pdf" && M ? /* @__PURE__ */ a.jsx(dn, { id: "export-print", label: u("export.print"), description: u("export.printHint"), checked: l, onChange: (B) => {
      O(), d(B.currentTarget.checked);
    } }) : null,
    /* @__PURE__ */ a.jsx(Ke, { id: "export-name", label: u("export.fileName"), value: w, onChange: (B) => x(B.currentTarget.value), pattern: "[A-Za-z0-9_-]+", maxLength: 60, required: !0 }),
    /* @__PURE__ */ a.jsx(X, { id: "export-summary", "aria-live": "polite", fw: 500, children: ie }),
    k.length > 0 ? /* @__PURE__ */ a.jsx($t, { id: "export-warnings", role: "status", "aria-label": u("export.warningsLabel"), withBorder: !0, p: "sm", style: {
      backgroundColor: "var(--color-surface-subtle)",
      color: "var(--color-ink)",
      borderColor: "var(--color-line)",
      borderLeft: "3px solid var(--color-accent)"
    }, children: /* @__PURE__ */ a.jsxs(pe, { gap: 6, children: [
      /* @__PURE__ */ a.jsxs(we, { gap: "xs", wrap: "nowrap", children: [
        /* @__PURE__ */ a.jsx("i", { className: "ph ph-warning", "aria-hidden": "true", style: { color: "var(--color-accent)" } }),
        /* @__PURE__ */ a.jsx(X, { size: "sm", fw: 600, children: lt("export.vectorFallbackHeading", k.length) })
      ] }),
      /* @__PURE__ */ a.jsx("ul", { style: { margin: 0, paddingLeft: "1.25rem", fontSize: "var(--text-sm)" }, children: k.map((B, fe) => /* @__PURE__ */ a.jsx(
        "li",
        {
          "data-warning-code": "pdfVectorFallback",
          "data-warning-page": B.page ?? "",
          "data-warning-layer": B.layerId ?? "",
          "data-warning-project": B.project ?? "",
          children: X0(B)
        },
        `${B.page ?? ""}-${B.project ?? ""}-${B.layerId ?? ""}-${fe}`
      )) })
    ] }) }) : null,
    N ? /* @__PURE__ */ a.jsx(X, { id: "export-error", role: "alert", c: "red", fw: 500, "data-error-code": N.code, children: N.text }) : null,
    /* @__PURE__ */ a.jsxs(we, { justify: "flex-end", children: [
      /* @__PURE__ */ a.jsxs(te, { id: "export-download", component: "a", href: D?.url ?? "#", download: D?.filename, hidden: !D, variant: "default", children: [
        /* @__PURE__ */ a.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
        " ",
        u("common.download")
      ] }),
      /* @__PURE__ */ a.jsx(te, { id: "export-cancel", type: "button", variant: "default", onClick: ce, children: u("common.cancel") }),
      /* @__PURE__ */ a.jsxs(te, { id: "export-confirm", type: "submit", loading: C, value: "default", children: [
        /* @__PURE__ */ a.jsx("i", { className: `ph ${C ? "ph-circle-notch" : "ph-export"}`, "aria-hidden": "true" }),
        " ",
        C ? u("export.rendering") : u("export.confirm", { format: Gs(n) })
      ] })
    ] })
  ] }) }) }) });
}
function Q0(e) {
  const t = G0("export-dialog-mount"), n = { current: null };
  return ze("export", t, /* @__PURE__ */ a.jsx(Z0, { host: e, controller: n })), { open: () => {
    n.current ? n.current() : queueMicrotask(() => n.current?.());
  } };
}
function yu(e, t, n) {
  const o = n * Math.PI / 180, r = Math.sin(o), s = Math.cos(o);
  return { x: e * s - t * r, y: e * r + t * s };
}
function Pa(e) {
  const t = e.rotation * Math.PI / 180, n = Math.abs(Math.sin(t)), o = Math.abs(Math.cos(t)), r = e.width * o + e.height * n, s = e.width * n + e.height * o, i = e.x + e.width / 2, c = e.y + e.height / 2;
  return {
    x: i - r / 2,
    y: c - s / 2,
    width: r,
    height: s
  };
}
function Gl(e) {
  if (e.length === 0) return { x: 0, y: 0, width: 0, height: 0 };
  const t = e.map(Pa), n = Math.min(...t.map((i) => i.x)), o = Math.min(...t.map((i) => i.y)), r = Math.max(...t.map((i) => i.x + i.width)), s = Math.max(...t.map((i) => i.y + i.height));
  return { x: n, y: o, width: r - n, height: s - o };
}
function om(e, t) {
  const n = e.width ?? 0, o = e.height ?? 0;
  if (!(n > 0) || !(o > 0)) return { width: 300, height: 200 };
  const r = Math.min(t.width / n, t.height / o, 1);
  return {
    width: Math.max(1, Math.round(n * r)),
    height: Math.max(1, Math.round(o * r))
  };
}
function rm(e, t, n, o = !1) {
  const r = n.width / (o ? t.width : Math.max(1, t.width)), s = n.height / (o ? t.height : Math.max(1, t.height)), i = n.x + (e.x + e.width / 2 - t.x) * r, c = n.y + (e.y + e.height / 2 - t.y) * s, l = o ? e.width * r : Math.max(1, e.width * r), d = o ? e.height * s : Math.max(1, e.height * s);
  return {
    x: i - l / 2,
    y: c - d / 2,
    width: l,
    height: d
  };
}
function rc(e) {
  const t = new DataView(new ArrayBuffer(8));
  return t.setFloat64(0, e), t.setBigUint64(0, t.getBigUint64(0) + 1n), t.getFloat64(0);
}
function ej(e, t, n, o, r, s, i = [e]) {
  if (![e.x, e.y, e.width, e.height, t, o, r].every(Number.isFinite)) return null;
  const c = n.includes("e") ? 1 : n.includes("w") ? -1 : 0, l = n.includes("s") ? 1 : n.includes("n") ? -1 : 0, d = yu(o, r, -t), f = c * d.x * (s.centre ? 2 : 1), p = l * d.y * (s.centre ? 2 : 1);
  if (f === 0 && p === 0) return { ...e };
  if (!(e.width > 0 && e.height > 0) || i.length === 0 || i.some((C) => !Number.isFinite(C.width) || !Number.isFinite(C.height) || C.width <= 0 || C.height <= 0)) return null;
  const h = 1 + f / e.width, v = 1 + p / e.height;
  if (![h, v].every(Number.isFinite)) return null;
  const g = Math.max(...i.map((C) => Math.min(1, C.width) / C.width)), y = Math.max(...i.map((C) => Math.min(1, C.height) / C.height));
  let w, x;
  if (s.ratio) {
    const C = c && l ? Math.abs(h - 1) >= Math.abs(v - 1) ? h : v : c ? h : v;
    w = x = Math.max(C, g, y);
  } else
    w = c ? Math.max(h, g) : 1, x = l ? Math.max(v, y) : 1;
  for (let C = 0; C < 4; C += 1) {
    const I = i.some((z) => z.width * w < Math.min(1, z.width)), P = i.some((z) => z.height * x < Math.min(1, z.height));
    if (!I && !P) break;
    s.ratio ? w = x = rc(w) : (I && (w = rc(w)), P && (x = rc(x)));
  }
  if (w === 1 && x === 1) return { ...e };
  const N = e.width * w, j = e.height * x, k = yu(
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
    const I = C.width * A, P = C.height * L;
    return !Number.isFinite(I) || !Number.isFinite(P) || I < Math.min(1, C.width) || P < Math.min(1, C.height);
  }) ? null : T;
}
function tj(e, t) {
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
function nj(e, t, n) {
  const o = (e.transform.rotation ?? 0) * Math.PI / 180, r = Math.cos(o), s = Math.sin(o), i = e.transform.flipHorizontal ? -1 : 1, c = e.transform.flipVertical ? -1 : 1, l = (n.width - t.width) / 2, d = (n.height - t.height) / 2, f = n.x - t.x, p = n.y - t.y;
  if (e.type === "text" || e.type === "group") {
    const k = r * i * l - s * c * d, T = s * i * l + r * c * d, A = e.type === "group" && (i < 0 || c < 0), L = [1, 0, 0, 1, f + (A ? 0 : l) - k, p + (A ? 0 : d) - T];
    return L.every(Number.isFinite) ? L : null;
  }
  const h = n.width / t.width, v = n.height / t.height, g = r * r * h + s * s * v, y = r * s * (h - v), w = s * s * h + r * r * v, x = t.x + t.width / 2, N = t.y + t.height / 2, j = [g, y, y, w, n.x + n.width / 2 - g * x - y * N, n.y + n.height / 2 - y * x - w * N];
  return j.every(Number.isFinite) ? j : null;
}
class sm {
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
function oj(e, t, n, o) {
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
    const g = (w) => Math.hypot(w.clientX - d.x, w.clientY - d.y) > 3, y = (w) => {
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
      const x = y(w);
      h.style.left = `${100 * (x.left - l.left) / l.width}%`, h.style.top = `${100 * (x.top - l.top) / l.height}%`, h.style.width = `${100 * (x.right - x.left) / l.width}%`, h.style.height = `${100 * (x.bottom - x.top) / l.height}%`;
    }, p), window.addEventListener("pointerup", (w) => {
      if (w.pointerId !== i.pointerId || (v(), w.button !== 0 || !n())) return;
      if (!h && !g(w)) {
        s(document.elementFromPoint(w.clientX, w.clientY)) && o([], !1);
        return;
      }
      if (!c) return;
      const x = y(w), N = [...t.querySelectorAll(".layer-hitbox")].filter((j) => {
        const k = j.getBoundingClientRect();
        return k.right >= x.left && k.left <= x.right && k.bottom >= x.top && k.top <= x.bottom;
      }).map((j) => j.dataset.id).filter((j) => !!j);
      o(N, i.shiftKey);
    }, p), window.addEventListener("pointercancel", v, p), window.addEventListener("blur", v, p), window.addEventListener("wheel", v, { ...p, capture: !0, passive: !0 }), window.addEventListener("pointerdown", v, { ...p, capture: !0 });
  }), () => r?.();
}
const sc = ["context.duplicate", "context.lock", "context.unlock", "context.bringForward", "context.sendBackward", "context.delete"];
function rj({ commands: e, protectedLayer: t }) {
  return Te(), /* @__PURE__ */ a.jsx("div", { role: "group", "aria-label": u("editor.selectionTools"), className: "selection-tools float-surface", children: e.map((n) => {
    const o = t && (n.key === "context.lock" || n.key === "context.unlock"), r = u(o ? "layers.protectedMark" : n.key);
    return /* @__PURE__ */ a.jsx(Ro, { label: r, openDelay: 350, withArrow: !0, children: /* @__PURE__ */ a.jsx(
      cn,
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
function sj(e, t, n) {
  let o = 0;
  const r = () => {
    o = 0;
    const c = t.querySelector(".handle-box")?.getBoundingClientRect(), l = e.firstElementChild;
    if (!c || !l) {
      e.hidden = !0;
      return;
    }
    e.hidden = !1;
    const d = t.getBoundingClientRect(), f = n(), p = d.left + f.left, h = d.left + t.clientWidth - f.right, v = d.top + f.top, g = d.top + t.clientHeight - f.bottom, { width: y, height: w } = l.getBoundingClientRect(), x = c.top - w - 46, N = c.bottom + 14, j = x >= v ? x : N;
    if (c.right <= p || c.left >= h || c.bottom <= v || c.top >= g || y > h - p || j + w > g) {
      e.hidden = !0;
      return;
    }
    const k = Math.max(p, Math.min(h - y, (c.left + c.right - y) / 2));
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
      const d = c.filter((f) => f.kind === "item" && sc.includes(f.key));
      d.sort((f, p) => sc.indexOf(f.key) - sc.indexOf(p.key)), i = ze("selection-tools", e, /* @__PURE__ */ a.jsx(rj, { commands: d, protectedLayer: l })), o || (o = requestAnimationFrame(r));
    }
  };
}
const aj = 0.1, ij = 8, cj = [0.125, 0.1768, 0.25, 0.3536, 0.5, 0.7071, 1], lj = 2048, dj = 4096, uj = 32;
function Ta(e) {
  return Number.isFinite(e) ? Math.min(ij, Math.max(aj, e)) : 1;
}
function am(e, t, n = lj) {
  const o = Math.max(e.width, e.height), r = cj, s = Number.isFinite(t) && t > 0 ? Math.min(1, t) : 1;
  let i = r.find((c) => c >= s - 1e-9) ?? 1;
  if (Number.isFinite(o) && o > 0 && o * i > n) {
    const c = r.filter((l) => o * l <= n);
    i = c.length > 0 ? c[c.length - 1] : Math.max(1e-4, Math.floor(n / o * 1e4) / 1e4);
  }
  return i;
}
function im(e, t) {
  return Number.isFinite(t) && t > e * 1.001;
}
function cm(e, t, n) {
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
function lm(e, t, n, o = 0, r = dj) {
  if (![e.width, e.height, t.x, t.y, t.width, t.height, n].every(Number.isFinite) || e.width <= 0 || e.height <= 0 || t.width <= 0 || t.height <= 0 || n <= 0) return null;
  let s = Math.fround(Math.min(n, uj));
  const i = Math.min(e.width, t.x + t.width) - Math.max(0, t.x), c = Math.min(e.height, t.y + t.height) - Math.max(0, t.y);
  if (i <= 0 || c <= 0) return null;
  const l = Math.max(i, c) * s;
  if (l > r - 2 && (s = Math.fround(s * ((r - 2) / l))), !(s > 0)) return null;
  const d = (y, w, x) => {
    const N = Math.floor(x * s + 1e-9);
    if (N < 1) return null;
    const j = Math.min(N, Math.max(0, Math.floor(y * s + 1e-9))), k = Math.min(N, Math.max(0, Math.ceil((y + w) * s - 1e-9)));
    if (k <= j) return null;
    const T = Math.max(0, Math.floor((r - (k - j)) / 2)), A = Math.max(0, Math.min(Math.round(o), T));
    return { from: Math.max(0, j - A), to: Math.min(N, k + A) };
  }, f = d(t.x, t.width, e.width), p = d(t.y, t.height, e.height);
  if (!f || !p) return null;
  const h = (y, w, x) => {
    const N = y / s;
    let j = (w - y) / s;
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
function dm(e, t, n, o = 0) {
  const r = Math.max(0, t.x), s = Math.max(0, t.y), i = Math.min(n.width, t.x + t.width), c = Math.min(n.height, t.y + t.height);
  return e.x <= r + o && e.y <= s + o && e.x + e.w >= i - o && e.y + e.h >= c - o;
}
function Yl(e, t) {
  const n = e.width >= e.height, o = n ? e.width : e.height, r = Math.max(1, Math.round(o * t)), s = r / o;
  return {
    width: n ? r : e.width * s,
    height: n ? e.height * s : r,
    scale: s
  };
}
function um(e, t, n, o) {
  const r = Number.isFinite(o) && o > 0 ? o : 1, s = (d) => Math.floor(d * r + 1e-6) / r, i = (d, f, p, h) => {
    const v = Math.max(0, f - p - h), g = Math.max(0, v - Math.max(0, Math.min(n, v / 2))), y = d + p;
    return { before: Math.max(0, s(y + g) - y), after: s(g) };
  }, c = i(e.left, e.width, t.left, t.right), l = i(e.top, e.height, t.top, t.bottom);
  return { left: c.before, right: c.after, top: l.before, bottom: l.after };
}
function fj(e, t, n, o) {
  const r = (s, i, c, l, d) => {
    const f = s + l;
    return { min: Math.min(f, s + i - d - c), max: f };
  };
  return {
    left: r(e.left, e.width, t.width, n.left + o.left, n.right + o.right),
    top: r(e.top, e.height, t.height, n.top + o.top, n.bottom + o.bottom)
  };
}
function pj(e) {
  if (typeof e != "string") return !1;
  const t = /^v?(\d+)\.(\d+)\.(\d+)(?![\d.])/.exec(e.trim());
  if (!t) return !1;
  const [n, o, r] = [Number(t[1]), Number(t[2]), Number(t[3])];
  return n !== 1 ? n > 1 : o !== 16 ? o > 16 : r >= 1;
}
function hj(e) {
  const t = [137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82];
  if (e.length < 24 || t.some((o, r) => e[r] !== o)) return null;
  const n = (o) => (e[o] << 24 | e[o + 1] << 16 | e[o + 2] << 8 | e[o + 3]) >>> 0;
  return { width: n(16), height: n(20) };
}
function bu(e, t) {
  return Math.abs(e.width - t.width) <= 1 && Math.abs(e.height - t.height) <= 1;
}
const mj = "Aa Bb 0123", Vo = /* @__PURE__ */ new Map(), Ec = /* @__PURE__ */ new WeakMap(), Pc = /* @__PURE__ */ new WeakSet();
function gj(e) {
  let t = Vo.get(e);
  if (!t && (t = Eo(e).catch((n) => {
    throw Vo.delete(e), n;
  }), Vo.set(e, t), Vo.size > 64)) {
    const n = Vo.keys().next().value;
    n && Vo.delete(n);
  }
  return t;
}
function Tc(e) {
  for (const t of e.querySelectorAll("img[data-font-specimen]")) {
    const n = Ec.get(t);
    n && URL.revokeObjectURL(n), Ec.delete(t), Pc.add(t), t.removeAttribute("src");
  }
}
function vj(e, t, n) {
  const o = window.document.createElement("span");
  o.className = "font-specimen";
  const r = window.document.createElement("img");
  r.className = "font-specimen-image", r.dataset.fontSpecimen = "", r.alt = "", r.setAttribute("aria-hidden", "true");
  const s = window.document.createElement("span");
  s.className = "font-specimen-status", s.hidden = !0, o.append(r, s), e.append(o), gj(t).then((i) => {
    if (!r.isConnected || Pc.has(r)) return;
    const c = URL.createObjectURL(i);
    Ec.set(r, c), r.src = c, s.hidden = !0;
  }).catch(() => {
    !r.isConnected || Pc.has(r) || (s.textContent = u(n), s.hidden = !1);
  });
}
function yj(e) {
  return e.find((t) => t.weight === 400 && t.style === "normal") ?? e.find((t) => t.style === "normal") ?? e[0] ?? null;
}
function fm(e, t, n = mj) {
  vj(e, gc(t, n), "fonts.previewUnavailable");
}
function pm(e, t) {
  return t.filter((n) => n.family === e).sort((n, o) => n.weight - o.weight);
}
let bj = 0;
function wj({ host: e, value: t, disabled: n, label: o, onCommit: r }) {
  const s = m.useMemo(() => ({ initialFamily: t, initialDisabled: n }), []);
  return m.useEffect(() => {
    s.setFamily?.(t), s.setDisabled?.(n);
  }, [s, t, n]), s.label = o, /* @__PURE__ */ a.jsx("span", { className: "font-selector", children: /* @__PURE__ */ a.jsx(hm, { host: e, actions: s, onCommit: r }) });
}
let xj = 0;
function jj(e, t) {
  const n = e.trim().toLowerCase();
  return n ? t.families.find((o) => o.toLowerCase() === n) ?? null : null;
}
function Sj({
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
      return t && fm(c, t), () => Tc(c);
  }, [t]), /* @__PURE__ */ a.jsx("li", { ref: i, id: r, "data-family": e, className: n ? "active" : void 0, "aria-selected": o, onMouseDown: s, children: /* @__PURE__ */ a.jsxs(Ee.Option, { value: e, active: n, selected: o, children: [
    /* @__PURE__ */ a.jsx("span", { className: "font-selector-family", children: e }),
    /* @__PURE__ */ a.jsx(X, { component: "span", size: "xs", c: "dimmed", className: "font-selector-faces", children: t ? `${t.style === "italic" ? u("fonts.styleItalic") : u("fonts.styleNormal")} ${be(t.weight)}` : u("fonts.facesUnknown") }),
    !t && /* @__PURE__ */ a.jsx("span", { className: "font-specimen-status", children: u("fonts.previewUnavailable") })
  ] }) });
}
function hm({
  host: e,
  onCommit: t,
  actions: n
}) {
  Te();
  const [o, r] = m.useState(n.initialFamily), [s, i] = m.useState(!1), [c, l] = m.useState(n.initialDisabled), [d, f] = m.useState(-1), p = m.useRef(null), h = m.useRef(""), v = m.useMemo(() => `font-selector-options-${++xj}`, []), g = Rl({
    loop: !0,
    onDropdownClose: () => f(-1)
  }), y = e.store(), w = o.trim().toLowerCase(), x = w ? y.families.filter((C) => C.toLowerCase().includes(w)) : y.families, N = m.useCallback(() => {
    g.closeDropdown(), f(-1);
  }, [g]), j = m.useCallback((C) => {
    h.current = C, r(C), i(!1), N(), p.current?.blur(), t(C);
  }, [N, t]), k = m.useCallback(() => {
    N();
    const C = p.current?.value.trim() ?? "";
    if (!C || C.toLowerCase() === h.current.toLowerCase()) return;
    const I = jj(C, e.store());
    if (!I) {
      i(!0);
      return;
    }
    h.current = I, r(I), i(!1), t(I);
  }, [N, e, t]), T = m.useCallback(() => {
    r(p.current?.value ?? ""), i(!1), f(-1), g.openDropdown();
  }, [g]), A = m.useCallback((C) => {
    p.current = C, C && (C.onfocus = () => jn.flushSync(() => T()), C.onblur = k, C.oninput = () => {
      jn.flushSync(() => {
        r(C.value), i(!1), f(-1), g.openDropdown();
      });
    }, C.onkeydown = (I) => jn.flushSync(() => L(I)));
  }, [n, k, T, L]);
  n.setFamily = (C) => {
    h.current = C, r(C), i(!1);
  }, n.setDisabled = (C) => {
    l(C), C && N();
  };
  function L(C) {
    if (C.key === "ArrowDown" || C.key === "ArrowUp") {
      C.preventDefault(), g.dropdownOpened || g.openDropdown(), x.length && f((I) => {
        const P = C.key === "ArrowDown" ? 1 : -1;
        return (I + P + x.length) % x.length;
      });
      return;
    }
    if (C.key === "Enter" && g.dropdownOpened && d >= 0) {
      const I = x[d];
      I && (C.preventDefault(), j(I));
      return;
    }
    C.key === "Escape" && g.dropdownOpened && (C.preventDefault(), C.stopPropagation(), N());
  }
  return m.useLayoutEffect(() => {
    d < 0 || document.getElementById(`${v}-${d}`)?.scrollIntoView({ block: "nearest" });
  }, [d, v]), /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    /* @__PURE__ */ a.jsxs(
      Ee,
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
          /* @__PURE__ */ a.jsx(Ee.Target, { withKeyboardNavigation: !1, withAriaAttributes: !1, children: /* @__PURE__ */ a.jsx(
            Ke,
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
            Ee.Dropdown,
            {
              className: "font-selector-list",
              hidden: !g.dropdownOpened,
              "aria-labelledby": `${v}-heading`,
              children: [
                /* @__PURE__ */ a.jsx(X, { component: "p", size: "xs", fw: 700, c: "dimmed", id: `${v}-heading`, className: "font-selector-heading", "data-i18n": "fonts.selectorHeading", children: u("fonts.selectorHeading") }),
                /* @__PURE__ */ a.jsxs(Ee.Options, { id: v, role: "listbox", children: [
                  x.map((C, I) => {
                    const P = pm(C, y.faces);
                    return /* @__PURE__ */ a.jsx(
                      Sj,
                      {
                        id: `${v}-${I}`,
                        family: C,
                        face: yj(P),
                        active: I === d,
                        selected: I === d,
                        onMouseDown: (z) => {
                          z.preventDefault(), j(C);
                        }
                      },
                      C
                    );
                  }),
                  x.length === 0 && /* @__PURE__ */ a.jsx(Ee.Empty, { className: "font-selector-none", children: /* @__PURE__ */ a.jsx(X, { component: "span", size: "xs", c: "dimmed", "data-i18n": "fonts.noFamilyMatches", children: u("fonts.noFamilyMatches") }) })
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
function kj(e, t) {
  const n = window.document.createElement("span");
  n.className = "font-selector";
  const o = {
    initialFamily: "",
    initialDisabled: !1
  }, r = ze(
    `font-selector-${++bj}`,
    n,
    /* @__PURE__ */ a.jsx(hm, { host: e, onCommit: t, actions: o })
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
const wu = "Aa Bb 0123";
function Ar(e) {
  if (e.length <= 1) return e[0] ?? "";
  const t = kr();
  return new Intl.ListFormat(t === "pseudo" ? "en" : t, {
    style: "long",
    type: "conjunction"
  }).format(e);
}
function xu(e) {
  const t = e / 1048576;
  return t >= 10 ? `${be(Math.round(t))} MB` : `${be(Math.max(0.1, Math.round(t * 10) / 10))} MB`;
}
const Ho = /* @__PURE__ */ new Map();
function Cj(e) {
  let t = Ho.get(e);
  if (!t && (t = Eo(e).catch((n) => {
    throw Ho.delete(e), n;
  }), Ho.set(e, t), Ho.size > 64)) {
    const n = Ho.keys().next().value;
    n && Ho.delete(n);
  }
  return t;
}
function ju({
  url: e,
  unavailable: t,
  generation: n
}) {
  const [o, r] = m.useState(""), [s, i] = m.useState(!1);
  return m.useEffect(() => {
    let c = !0, l = "";
    return r(""), i(!1), Cj(e).then((d) => {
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
function Nj({ host: e, controller: t }) {
  const [n, o] = m.useState([]), [r, s] = m.useState([]), [i, c] = m.useState(wu), [l, d] = m.useState(wu), [f, p] = m.useState([]), [h, v] = m.useState(null), [g, y] = m.useState(null), [w, x] = m.useState(!1), [N, j] = m.useState(""), [k, T] = m.useState(!1), [A, L] = m.useState(0), [C, I] = m.useState(null), P = Te(), [z, D] = m.useState(!1), F = m.useRef(n), _ = m.useRef(null), V = m.useRef(null), R = m.useRef(void 0);
  F.current = n;
  const E = m.useCallback((W, le) => {
    F.current = W, o(W), s(le), e.fontsChanged({ families: W, faces: le });
  }, [e]), M = m.useCallback(async () => {
    const W = await bv();
    E([...W.families], [...W.faces]);
  }, [E]);
  m.useLayoutEffect(() => (t.reload = M, t.focusInstall = () => _.current?.focus(), t.hasFamilies = () => F.current.length > 0, t.setVisible = D, () => {
    window.clearTimeout(R.current), t.reload = async () => {
    }, t.focusInstall = () => {
    }, t.hasFamilies = () => !1, t.setVisible = () => {
    };
  }), [t, M]);
  const $ = m.useRef(null), H = m.useCallback(() => ($.current ??= vf().then((W) => (v(W), W)).catch((W) => {
    throw $.current = null, W;
  }), $.current), []);
  m.useEffect(() => {
    H().catch(() => v(null));
  }, [H]);
  const K = m.useCallback(async () => {
    try {
      const W = await H(), le = W.packs.default ?? [], ue = W.families.filter((Se) => le.includes(Se.family)).reduce((Se, ee) => Se + ee.bytes, 0);
      j(le.length ? u("fonts.defaultPackDescription", { names: Ar(le), bytes: xu(ue) }) : u("fonts.noDefaultPack")), T(!1);
    } catch (W) {
      j(W instanceof He ? u("fonts.packDescribeErrorCode", { error: W.message, code: W.code }) : u("fonts.packDescribeError")), T(!0);
    }
  }, [H]);
  m.useEffect(() => {
    n.length || K();
  }, [n.length, K, P]), m.useEffect(() => {
    if (!z || g) return;
    let W = !0;
    return wv().then((le) => {
      W && y(le);
    }).catch(() => {
      W && y({});
    }), () => {
      W = !1;
    };
  }, [z, g]);
  const O = m.useCallback(async () => {
    e.project() && await e.refresh();
  }, [e]), Y = m.useCallback(async () => {
    await e.guard(u("fonts.installFonts"), async () => {
      x(!0), e.say(u("fonts.downloadingDefault"));
      try {
        const W = await Td("default");
        await M(), await O(), e.say(u("fonts.installedFamilies", { names: Ar(W.families) }));
      } finally {
        x(!1);
      }
    });
  }, [e, O, M]), Q = w || h !== null && (h.packs.default ?? []).length === 0;
  if (m.useEffect(() => {
    xv({
      description: N,
      error: k,
      disabled: Q,
      installing: w,
      install: Y
    });
  }, [N, k, Q, w, Y]), !z) return null;
  const ae = (W) => {
    e.guard(u("fonts.installNamedPack", { pack: W }), async () => {
      try {
        await Td(W), await M(), await O(), e.say(u("fonts.installedNamedPack", { pack: W }));
      } finally {
        L((le) => le + 1);
      }
    });
  }, ie = (W) => {
    const le = [...W ?? []];
    V.current && (V.current.value = ""), le.length && e.guard(u("fonts.importFont"), async () => {
      p([]);
      let ue = 0;
      const Se = [];
      for (const U of le)
        try {
          const q = await Sv(U);
          ue += 1;
          const G = [...new Set(q.imported.map((de) => de.family))];
          Se.push(G.length ? `${U.name} → ${Ar(G)}` : u("fonts.importedFile", { file: U.name }));
        } catch (q) {
          Se.push(q instanceof He ? `${U.name}: ${q.message} (${q.code})` : `${U.name}: ${String(q)}`);
        }
      p(Se), await M(), ue && await O();
      const ee = le.length - ue;
      ue ? e.say(lt("fonts.importResult", ue, {
        refused: ee ? lt("fonts.refusedCount", ee) : ""
      })) : e.say(u("fonts.noneImported", { refused: lt("fonts.refusedCount", ee) }), "error");
    });
  }, ce = (W) => {
    window.confirm(u("fonts.confirmRemove", { family: W })) && e.guard(u("fonts.removeAction", { family: W }), async () => {
      p([]);
      const le = await jv(W);
      p([lt("fonts.removedFiles", le.removed, { family: W })]), await M(), await O(), e.say(u("fonts.removedFromStore", { family: W }));
    });
  }, B = (W) => {
    d(W), window.clearTimeout(R.current), R.current = window.setTimeout(() => {
      const le = W.trim();
      !le || [...le].some((ue) => /[\u0000-\u001f\u007f]/u.test(ue)) || c(le);
    }, 180);
  }, fe = h ? ["text", "display", "mono", ...Object.keys(h.packs).filter((W) => !["default", "text", "display", "mono"].includes(W)).sort()] : [], Z = n.length === 0;
  return /* @__PURE__ */ a.jsxs(pe, { gap: "md", "data-testid": "font-manager", children: [
    /* @__PURE__ */ a.jsx(oe, { id: "font-empty", "data-testid": "font-empty", hidden: !Z, children: /* @__PURE__ */ a.jsxs(pe, { gap: "sm", children: [
      /* @__PURE__ */ a.jsx(X, { component: "p", size: "sm", children: u("fonts.noneInstalled") }),
      /* @__PURE__ */ a.jsx(X, { component: "p", className: "font-install-copy", size: "sm", c: "dimmed", children: u("fonts.defaultPackCopy") }),
      /* @__PURE__ */ a.jsx(
        te,
        {
          id: "install-default",
          "data-testid": "install-default",
          ref: _,
          disabled: Q,
          onClick: () => {
            Y();
          },
          children: /* @__PURE__ */ a.jsxs(pe, { gap: 2, children: [
            /* @__PURE__ */ a.jsx("span", { id: "install-default-label", children: w ? u("fonts.installingDefault") : u("fonts.installDefaultPack") }),
            /* @__PURE__ */ a.jsx(X, { id: "install-default-detail", component: "span", size: "xs", c: k ? "red" : void 0, children: N })
          ] })
        }
      )
    ] }) }),
    /* @__PURE__ */ a.jsx(
      Ke,
      {
        className: "font-sample-field",
        ref: (W) => {
          W && (W.oninput = () => B(W.value));
        },
        "data-testid": "font-sample",
        label: u("fonts.customSample"),
        "aria-label": u("fonts.customSample"),
        value: l,
        maxLength: 64,
        hidden: Z,
        onChange: (W) => B(W.currentTarget.value)
      }
    ),
    /* @__PURE__ */ a.jsx("ul", { id: "font-list", "data-testid": "font-list", className: "font-list", hidden: Z, children: n.map((W) => {
      const le = r.filter((ee) => ee.family === W), ue = le.map(
        (ee) => `${ee.style === "italic" ? u("fonts.styleItalic") : u("fonts.styleNormal")} ${be(ee.weight)}`
      ).join(", "), Se = le.find((ee) => ee.weight === 400 && ee.style === "normal") ?? le.find((ee) => ee.style === "normal") ?? le[0];
      return /* @__PURE__ */ a.jsxs("li", { className: "font-family", "data-family": W, children: [
        /* @__PURE__ */ a.jsxs(we, { className: "font-family-head", justify: "space-between", align: "flex-start", gap: "sm", wrap: "nowrap", children: [
          /* @__PURE__ */ a.jsxs("div", { className: "font-family-text", children: [
            /* @__PURE__ */ a.jsx("strong", { children: W }),
            /* @__PURE__ */ a.jsx("span", { className: "font-faces", children: lt("fonts.faceCount", le.length, { described: ue }) })
          ] }),
          /* @__PURE__ */ a.jsx(
            te,
            {
              size: "xs",
              color: "red",
              variant: "subtle",
              className: "small danger-action",
              "data-remove-family": W,
              "data-testid": `remove-font-${W}`,
              "aria-label": u("fonts.removeFamily", { family: W }),
              onClick: () => ce(W),
              children: u("fonts.removeButton")
            }
          )
        ] }),
        Se ? /* @__PURE__ */ a.jsx(
          ju,
          {
            url: gc(Se, i),
            unavailable: "fonts.previewUnavailable",
            generation: A + P
          }
        ) : /* @__PURE__ */ a.jsx("span", { className: "font-specimen-status", children: u("fonts.previewUnavailable") })
      ] }, W);
    }) }),
    /* @__PURE__ */ a.jsx(
      Re,
      {
        id: "font-pack-section",
        "data-testid": "font-pack-section",
        className: "font-pack-section",
        hidden: fe.length === 0,
        value: C,
        onChange: I,
        keepMounted: !0,
        keepMountedMode: "display-none",
        children: /* @__PURE__ */ a.jsxs(Re.Item, { value: "packs", children: [
          /* @__PURE__ */ a.jsx(Re.Control, { children: u("fonts.morePacks") }),
          /* @__PURE__ */ a.jsx(Re.Panel, { children: /* @__PURE__ */ a.jsx(pe, { id: "font-pack-options", "data-testid": "font-pack-options", className: "font-pack-options", gap: "sm", children: fe.map((W) => {
            const le = h?.packs[W] ?? [], ue = le.filter((ee) => !n.includes(ee)), Se = h?.families.filter((ee) => ue.includes(ee.family)).reduce((ee, U) => ee + U.bytes, 0) ?? 0;
            return /* @__PURE__ */ a.jsx(
              te,
              {
                "data-pack": W,
                "data-testid": `font-pack-${W}`,
                className: "font-pack-button",
                variant: "default",
                disabled: ue.length === 0,
                onClick: () => ae(W),
                children: /* @__PURE__ */ a.jsxs(pe, { gap: "xs", align: "stretch", children: [
                  /* @__PURE__ */ a.jsx("strong", { children: u("fonts.namedPackTitle", { pack: W }) }),
                  /* @__PURE__ */ a.jsx(X, { component: "span", size: "xs", c: "dimmed", children: ue.length ? u("fonts.namedPackDownload", { names: Ar(le), bytes: xu(Se) }) : u("fonts.namedPackInstalled", { names: Ar(le) }) }),
                  /* @__PURE__ */ a.jsx(we, { gap: "xs", wrap: "wrap", className: "font-pack-samples", children: le.map((ee) => {
                    const U = r.filter((de) => de.family === ee).find((de) => de.weight === 400 && de.style === "normal") ?? r.find((de) => de.family === ee), q = g?.[ee], G = U ? gc(U) : q ? `/catalogue-specimens/${q.src.replace(/^\.\//u, "")}` : null;
                    return /* @__PURE__ */ a.jsxs("span", { className: "font-pack-family", children: [
                      /* @__PURE__ */ a.jsx(X, { component: "span", size: "xs", fw: 700, className: "font-pack-family-name", children: ee }),
                      G ? /* @__PURE__ */ a.jsx(
                        ju,
                        {
                          url: G,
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
      te,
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
        onChange: (W) => ie(W.currentTarget.files)
      }
    ),
    /* @__PURE__ */ a.jsx("div", { id: "font-feedback", "data-testid": "font-feedback", className: "font-feedback", "aria-live": "polite", children: f.map((W, le) => /* @__PURE__ */ a.jsx("p", { children: W }, `${le}-${W}`)) })
  ] });
}
function Ej(e, t) {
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
  return ze("font-manager", t, /* @__PURE__ */ a.jsx(Nj, { host: e, controller: n })), n;
}
class Pj {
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
const mm = { size: "1080x1080", width: 1080, height: 1080, label: "common.square" }, gm = { size: "1920x1080", width: 1920, height: 1080, label: "common.landscape" }, vm = { size: "2480x3508", width: 2480, height: 3508, label: "home.a4" }, ym = { size: "1200x1800", width: 1200, height: 1800, label: "home.poster" }, Tj = [
  { id: "square", label: "home.instagram", preset: mm },
  { id: "slide", label: "home.slide", preset: gm },
  { id: "a4", label: "home.a4", preset: vm },
  { id: "poster", label: "home.poster", preset: ym },
  { id: "custom", label: "home.custom", preset: null }
], Su = [
  mm,
  gm,
  { size: "1080x1350", width: 1080, height: 1350, label: "common.portrait" },
  { size: "1080x1920", width: 1080, height: 1920, label: "common.story" },
  vm,
  ym
];
function Rj({
  host: e,
  controller: t
}) {
  const [n, o] = m.useState(!1), [r, s] = m.useState(""), [i, c] = m.useState(1080), [l, d] = m.useState(1080), [f, p] = m.useState("#ffffff"), [h, v] = m.useState("1080x1080"), [g, y] = m.useState(!1);
  Te(), m.useEffect(() => (t.current = (x = Su[0]) => {
    s(""), c(x?.width ?? 1080), d(x?.height ?? 1080), p("#ffffff"), v(x?.size ?? ""), o(!0);
  }, () => {
    t.current = null;
  }), [t]);
  async function w(x) {
    x.preventDefault();
    const N = r.trim(), j = Number(i), k = Number(l);
    if (!(!N || !Number.isFinite(j) || !Number.isFinite(k)) && !(j <= 0 || k <= 0 || g)) {
      y(!0);
      try {
        await e.create(N, j, k, f) && o(!1);
      } finally {
        y(!1);
      }
    }
  }
  return /* @__PURE__ */ a.jsx(
    tt,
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
      }, children: /* @__PURE__ */ a.jsxs(pe, { gap: "md", children: [
        /* @__PURE__ */ a.jsx(
          Ke,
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
        /* @__PURE__ */ a.jsxs(pe, { gap: "xs", children: [
          /* @__PURE__ */ a.jsx(X, { fw: 600, children: u("canvas.label") }),
          /* @__PURE__ */ a.jsx(Sn, { id: "canvas-presets", cols: { base: 2, sm: 3 }, children: Su.map((x) => /* @__PURE__ */ a.jsx(
            te,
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
        /* @__PURE__ */ a.jsxs(we, { grow: !0, align: "start", children: [
          /* @__PURE__ */ a.jsx(
            cr,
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
            cr,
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
            ys,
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
        /* @__PURE__ */ a.jsxs(we, { justify: "flex-end", children: [
          /* @__PURE__ */ a.jsx(te, { id: "new-project-cancel", type: "button", variant: "default", onClick: () => o(!1), children: u("common.cancel") }),
          /* @__PURE__ */ a.jsx(te, { id: "create-project-confirm", type: "submit", loading: g, children: u("dialogs.createProject") })
        ] })
      ] }) })
    }
  );
}
function Mj(e) {
  const t = document.getElementById("new-project-dialog-mount");
  if (!t) throw new Error("missing element #new-project-dialog-mount");
  const n = { current: null };
  return ze("project-create", t, /* @__PURE__ */ a.jsx(Rj, { host: e, controller: n })), { open: (o) => n.current?.(o) };
}
function Ij({ controller: e }) {
  const [t, n] = m.useState(null), [o, r] = m.useState(!1);
  Te();
  const [s, i] = m.useState(""), c = m.useRef(null), l = m.useRef(null), d = m.useRef(null), f = m.useCallback(() => {
    r(!1), n(null), i("");
  }, []), p = m.useCallback((v) => {
    v.preventDefault();
    const g = c.current;
    if (!g?.reportValidity()) return;
    const y = g.value.trim();
    if (!y) return;
    const w = t?.submit;
    f(), w?.(y);
  }, [f, t]), h = m.useCallback((v) => {
    n(v), i(""), r(!0);
  }, []);
  return e.open = h, /* @__PURE__ */ a.jsxs(
    tt,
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
                Ke,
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
              /* @__PURE__ */ a.jsxs(vo, { justify: "flex-end", gap: "sm", mt: "lg", children: [
                /* @__PURE__ */ a.jsx(te, { type: "button", variant: "default", onClick: f, children: u("common.cancel") }),
                /* @__PURE__ */ a.jsx(te, { id: "name-dialog-confirm", ref: d, type: "submit", children: t ? u(t.confirmKey) : u("common.save") })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function Aj() {
  const e = window.document.createElement("div");
  e.dataset.island = "name-prompt", window.document.body.append(e);
  const t = {};
  ze("name-prompt", e, /* @__PURE__ */ a.jsx(Ij, { controller: t }));
  const n = t.open;
  if (!n) throw new Error("Mantine name prompt failed to mount");
  return {
    request(o, r, s, i) {
      n({ titleKey: o, labelKey: r, confirmKey: s, submit: i });
    }
  };
}
const Dj = {
  chart: "generated.kindChart",
  table: "generated.kindTable",
  qr: "generated.kindQr"
}, bm = {
  bar: "generated.typeBar",
  column: "generated.typeColumn",
  line: "generated.typeLine",
  area: "generated.typeArea",
  pie: "generated.typePie",
  donut: "generated.typeDonut",
  scatter: "generated.typeScatter"
};
function ku(e) {
  return e === "qr" ? "data" : "csv";
}
function Lj({ controller: e }) {
  Te();
  const [t, n] = m.useState(null), [o, r] = m.useState(!1), [s, i] = m.useState("chart"), [c, l] = m.useState("csv"), [d, f] = m.useState("bar"), [p, h] = m.useState(""), [v, g] = m.useState(null), [y, w] = m.useState(""), [x, N] = m.useState(""), [j, k] = m.useState(null), [T, A] = m.useState(!1), L = m.useCallback(() => {
    r(!1), n(null), k(null), A(!1);
  }, []);
  e.open = (D) => {
    n(D), i(D.kind), l(D.mode === "replace" ? "json" : ku(D.kind)), f("bar"), h(""), g(null), w(D.spec), N(""), k(null), A(!1), r(!0);
  };
  const C = async () => {
    if (c === "json") {
      let F;
      try {
        F = JSON.parse(y);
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
  }, I = async (D) => {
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
  }, P = t?.mode === "replace", z = s === "qr" ? [{ value: "data", label: u("generated.sourceData") }, { value: "json", label: u("generated.sourceJson") }] : [{ value: "csv", label: u("generated.sourceCsv") }, { value: "json", label: u("generated.sourceJson") }];
  return /* @__PURE__ */ a.jsx(
    tt,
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
        I(D);
      }, children: /* @__PURE__ */ a.jsxs(pe, { gap: "sm", children: [
        P ? null : /* @__PURE__ */ a.jsx(
          So,
          {
            id: "generated-kind",
            fullWidth: !0,
            value: s,
            onChange: (D) => {
              const F = D;
              i(F), l(ku(F)), k(null);
            },
            data: ["chart", "table", "qr"].map((D) => ({ value: D, label: u(Dj[D]) }))
          }
        ),
        P ? null : /* @__PURE__ */ a.jsx(
          So,
          {
            id: "generated-source",
            fullWidth: !0,
            size: "xs",
            value: c,
            onChange: (D) => {
              l(D), k(null);
            },
            data: z
          }
        ),
        c === "csv" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx(
            pi,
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
              to,
              {
                id: "generated-chart-type",
                label: u("generated.chartType"),
                value: d,
                onChange: (D) => f(D.currentTarget.value),
                data: yf.map((D) => ({ value: D, label: u(bm[D]) }))
              }
            ),
            /* @__PURE__ */ a.jsx(
              Ke,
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
          Ke,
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
          jo,
          {
            id: "generated-spec",
            label: u("generated.specJson"),
            description: u("generated.specJsonHint"),
            value: y,
            onChange: (D) => w(D.currentTarget.value),
            autosize: !0,
            minRows: 8,
            maxRows: 18,
            styles: { input: { fontFamily: "var(--mantine-font-family-monospace)", fontSize: "0.8rem" } }
          }
        ) : null,
        j ? /* @__PURE__ */ a.jsx(ai, { id: "generated-error", color: "red", variant: "light", children: j }) : null,
        /* @__PURE__ */ a.jsxs(vo, { justify: "flex-end", gap: "sm", mt: "sm", children: [
          /* @__PURE__ */ a.jsx(te, { type: "button", variant: "default", onClick: L, children: u("common.cancel") }),
          /* @__PURE__ */ a.jsx(te, { id: "generated-confirm", type: "submit", loading: T, children: u(P ? "generated.replaceConfirm" : "generated.insertConfirm") })
        ] })
      ] }) })
    }
  );
}
function Oj() {
  const e = window.document.createElement("div");
  e.dataset.island = "generated-dialog", window.document.body.append(e);
  const t = {};
  ze("generated-dialog", e, /* @__PURE__ */ a.jsx(Lj, { controller: t }));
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
let ho, lr = { phase: "idle" };
const Rc = /* @__PURE__ */ new Set();
let la = null;
const an = {
  configure(e) {
    ho = e;
  },
  subscribe(e) {
    return Rc.add(e), () => {
      Rc.delete(e);
    };
  },
  snapshot: () => lr,
  busy: () => lr.phase !== "idle",
  status(e) {
    Xt({ status: e });
  },
  cancel() {
    la?.abort();
  }
};
function Xt(e) {
  lr = { ...lr, ...e };
  for (const t of Rc) t();
}
function wm(e) {
  switch (e instanceof He ? e.code : "") {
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
async function $j() {
  if (!an.busy()) {
    Xt({ phase: "checking", error: void 0, note: void 0 });
    try {
      const e = await Qs("check");
      ho.status(e), Xt({ phase: "idle", note: e.newer ? void 0 : "updates.current" });
    } catch (e) {
      Xt({ phase: "idle", error: wm(e) });
    }
  }
}
function xm(e, t, n) {
  const o = t.studio?.restart;
  return !!o && e.requestId === o.requestId && t.current === (o.rolledBack ? e.current : e.target) && e.workspace === n.workspace && e.executable === n.executable && !n.tokenRequired;
}
async function zj(e) {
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
      if (xm(e, o, r)) return !0;
    } catch {
    }
  }
  return !1;
}
async function Fj() {
  const e = lr.status;
  if (an.busy() || !e?.studio?.canInstall || !e.newer || !e.latest) return;
  if (ho.canSave && !ho.canSave()) {
    Xt({ phase: "idle", error: "updates.saveFailed", note: void 0 });
    return;
  }
  const t = [...crypto.getRandomValues(new Uint8Array(16))].map((r) => r.toString(16).padStart(2, "0")).join(""), n = new AbortController(), o = ho.failedWrites();
  la = n, Xt({ phase: "downloading", error: void 0, note: void 0 });
  try {
    const r = await ya(), s = { requestId: t, current: e.current, target: e.latest, workspace: r.workspace, executable: r.executable };
    if ((await Qs("install", t, e.latest, n.signal)).phase !== "ready") throw new Error();
    n.signal.throwIfAborted(), la = null, Xt({ phase: "saving" }), await ho.save(s, o), Xt({ phase: "restarting" });
    try {
      await Qs("restart", t);
    } catch (c) {
      if (c instanceof He) throw c;
    }
    if (Xt({ phase: "reconnecting" }), await zj(s)) {
      window.location.reload();
      return;
    }
    Xt({ phase: "idle", error: "updates.reconnectFailed" });
  } catch (r) {
    await Qs("cancel", t).catch(() => {
    }), ho.discard();
    const s = n.signal.aborted;
    Xt({
      phase: "idle",
      error: s ? void 0 : lr.phase === "saving" ? "updates.saveFailed" : wm(r),
      note: s ? "updates.cancelled" : void 0
    });
  } finally {
    la = null;
  }
}
function _j(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Bj({ controller: e }) {
  const { status: t, phase: n, error: o, note: r } = m.useSyncExternalStore(an.subscribe, an.snapshot), s = t?.studio, i = n !== "idle", { colorScheme: c, setColorScheme: l } = gb(), [d, f] = m.useState(!1), [p, h] = m.useState("settings-agents");
  Te();
  const v = m.useRef(null), g = m.useRef(null), y = m.useRef(null);
  function w(j = "settings-agents", k) {
    h(j), k && (v.current && (v.current.checked = k.follow), g.current && (g.current.value = k.language)), f(!0);
  }
  function x() {
    an.busy() || f(!1);
  }
  m.useLayoutEffect(() => {
    e.current = { open: w, close: x, isOpen: () => d };
  }), m.useLayoutEffect(() => {
    const j = y.current;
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
  return /* @__PURE__ */ a.jsx(tt, { ref: y, id: "settings-dialog", "data-state": d ? "open" : "closed", opened: d, onClose: x, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, keepMountedMode: "display-none", children: /* @__PURE__ */ a.jsx("form", { id: "settings-form", onSubmit: N, children: /* @__PURE__ */ a.jsxs(pe, { gap: "md", children: [
    /* @__PURE__ */ a.jsxs(we, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ a.jsxs("div", { children: [
        /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", children: u("settings.preferences") }),
        /* @__PURE__ */ a.jsx(X, { component: "h2", fw: 700, children: u("settings.openButton") })
      ] }),
      /* @__PURE__ */ a.jsx(te, { id: "settings-close", type: "submit", value: "cancel", variant: "subtle", disabled: i, title: u("common.close"), "aria-label": u("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ a.jsxs(Re, { value: p, onChange: (j) => {
      i || h(j);
    }, variant: "separated", keepMounted: !0, keepMountedMode: "display-none", children: [
      /* @__PURE__ */ a.jsxs(Re.Item, { id: "settings-agents", className: "settings-section", value: "settings-agents", children: [
        /* @__PURE__ */ a.jsx(Re.Control, { children: /* @__PURE__ */ a.jsxs(we, { gap: "sm", children: [
          /* @__PURE__ */ a.jsx("i", { className: "ph ph-robot", "aria-hidden": "true" }),
          /* @__PURE__ */ a.jsxs(pe, { gap: 0, children: [
            /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", children: u("settings.collaboration") }),
            /* @__PURE__ */ a.jsx(X, { id: "settings-agents-heading", fw: 600, children: u("settings.aiAgents") })
          ] })
        ] }) }),
        /* @__PURE__ */ a.jsx(Re.Panel, { children: /* @__PURE__ */ a.jsxs(pe, { gap: "sm", children: [
          /* @__PURE__ */ a.jsx(te, { id: "agents", type: "button", leftSection: /* @__PURE__ */ a.jsx("i", { className: "ph ph-plugs-connected", "aria-hidden": "true" }), children: u("agents.dialogTitle") }),
          /* @__PURE__ */ a.jsx(dn, { id: "setting-follow", ref: v, defaultChecked: !0, label: u("agents.followChanges") }),
          /* @__PURE__ */ a.jsx(X, { size: "sm", c: "dimmed", children: u("agents.followHint") })
        ] }) })
      ] }),
      /* @__PURE__ */ a.jsxs(Re.Item, { id: "settings-document", className: "settings-section", value: "settings-document", children: [
        /* @__PURE__ */ a.jsx(Re.Control, { children: /* @__PURE__ */ a.jsxs(we, { gap: "sm", children: [
          /* @__PURE__ */ a.jsx("i", { className: "ph ph-file", "aria-hidden": "true" }),
          /* @__PURE__ */ a.jsxs(pe, { gap: 0, children: [
            /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", children: u("settings.project") }),
            /* @__PURE__ */ a.jsx(X, { id: "settings-document-heading", fw: 600, children: u("settings.projectActions") })
          ] })
        ] }) }),
        /* @__PURE__ */ a.jsx(Re.Panel, { children: /* @__PURE__ */ a.jsxs(pe, { gap: "sm", children: [
          /* @__PURE__ */ a.jsx(te, { id: "rename-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ a.jsx("i", { className: "ph ph-pencil-simple", "aria-hidden": "true" }), children: u("projects.renameButton") }),
          /* @__PURE__ */ a.jsx(te, { id: "duplicate-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ a.jsx("i", { className: "ph ph-copy", "aria-hidden": "true" }), children: u("projects.duplicateButton") }),
          /* @__PURE__ */ a.jsx(te, { id: "reload", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ a.jsx("i", { className: "ph ph-arrows-clockwise", "aria-hidden": "true" }), children: u("projects.reloadButton") }),
          /* @__PURE__ */ a.jsx(te, { id: "delete-project", type: "button", color: "red", variant: "light", disabled: !0, leftSection: /* @__PURE__ */ a.jsx("i", { className: "ph ph-trash", "aria-hidden": "true" }), children: u("projects.deleteButton") })
        ] }) })
      ] }),
      /* @__PURE__ */ a.jsxs(Re.Item, { id: "settings-fonts", className: "settings-section", value: "settings-fonts", children: [
        /* @__PURE__ */ a.jsx(Re.Control, { children: /* @__PURE__ */ a.jsxs(we, { gap: "sm", children: [
          /* @__PURE__ */ a.jsx("i", { className: "ph ph-text-aa", "aria-hidden": "true" }),
          /* @__PURE__ */ a.jsxs(pe, { gap: 0, children: [
            /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", children: u("settings.workspace") }),
            /* @__PURE__ */ a.jsx(X, { id: "settings-fonts-heading", fw: 600, children: u("toolbar.fontsButton") })
          ] })
        ] }) }),
        /* @__PURE__ */ a.jsx(Re.Panel, { children: /* @__PURE__ */ a.jsxs(pe, { gap: "sm", children: [
          /* @__PURE__ */ a.jsx(X, { className: "hint", size: "sm", c: "dimmed", children: u("fonts.settingsHint") }),
          /* @__PURE__ */ a.jsx(te, { id: "settings-fonts-open", type: "button", variant: "default", leftSection: /* @__PURE__ */ a.jsx("i", { className: "ph ph-arrow-square-out", "aria-hidden": "true" }), children: u("fonts.openTools") })
        ] }) })
      ] }),
      /* @__PURE__ */ a.jsxs(Re.Item, { id: "settings-application", className: "settings-section", value: "settings-application", children: [
        /* @__PURE__ */ a.jsx(Re.Control, { children: /* @__PURE__ */ a.jsxs(we, { gap: "sm", children: [
          /* @__PURE__ */ a.jsx("i", { className: "ph ph-gear-six", "aria-hidden": "true" }),
          /* @__PURE__ */ a.jsxs(pe, { gap: 0, children: [
            /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", children: u("settings.application") }),
            /* @__PURE__ */ a.jsx(X, { id: "settings-application-heading", fw: 600, children: u("settings.updatesControl") })
          ] })
        ] }) }),
        /* @__PURE__ */ a.jsx(Re.Panel, { children: /* @__PURE__ */ a.jsxs(pe, { gap: "sm", children: [
          /* @__PURE__ */ a.jsx(to, { id: "setting-language", ref: g, label: /* @__PURE__ */ a.jsx("span", { "data-i18n": "settings.languageLabel", children: u("settings.languageLabel") }), defaultValue: "en", data: [
            { value: "en", label: u("settings.languageEnglish") },
            { value: "fr", label: u("settings.languageFrench") },
            { value: "de", label: u("settings.languageGerman") }
          ] }),
          /* @__PURE__ */ a.jsx(
            _t.Wrapper,
            {
              id: "setting-appearance-wrapper",
              label: u("settings.appearance"),
              labelElement: "div",
              labelProps: { id: "setting-appearance-label" },
              children: /* @__PURE__ */ a.jsx(
                So,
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
          /* @__PURE__ */ a.jsxs(pe, { id: "setting-program", gap: 2, children: [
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
          /* @__PURE__ */ a.jsx(te, { id: "shutdown", type: "button", color: "red", variant: "light", hidden: !0, leftSection: /* @__PURE__ */ a.jsx("i", { className: "ph ph-power", "aria-hidden": "true" }), children: u("app.stop") })
        ] }) })
      ] }),
      /* @__PURE__ */ a.jsxs(Re.Item, { id: "settings-updates", className: "settings-section", value: "settings-updates", children: [
        /* @__PURE__ */ a.jsx(Re.Control, { children: /* @__PURE__ */ a.jsxs(we, { gap: "sm", children: [
          /* @__PURE__ */ a.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
          /* @__PURE__ */ a.jsx(X, { fw: 600, children: u("updates.title") })
        ] }) }),
        /* @__PURE__ */ a.jsx(Re.Panel, { children: /* @__PURE__ */ a.jsxs(pe, { gap: "sm", "aria-busy": i, children: [
          /* @__PURE__ */ a.jsxs(we, { gap: "lg", children: [
            /* @__PURE__ */ a.jsxs(pe, { gap: 0, children: [
              /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", children: u("updates.installed") }),
              /* @__PURE__ */ a.jsx(X, { fw: 600, id: "update-installed", children: t?.current ?? "—" })
            ] }),
            /* @__PURE__ */ a.jsxs(pe, { gap: 0, children: [
              /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", children: u("updates.available") }),
              /* @__PURE__ */ a.jsx(X, { fw: 600, id: "update-available", children: t?.latest ?? u("updates.unknown") })
            ] }),
            /* @__PURE__ */ a.jsxs(pe, { gap: 0, children: [
              /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", children: u("updates.installation") }),
              /* @__PURE__ */ a.jsx(X, { fw: 600, id: "update-owner", children: s ? u(`updates.owner.${s.owner}`) : u("updates.owner.hosted") })
            ] })
          ] }),
          s?.owner === "managed" && /* @__PURE__ */ a.jsx(X, { size: "sm", children: u("updates.managed", { manager: s.manager ?? "" }) }),
          s?.owner === "repair" && /* @__PURE__ */ a.jsx(X, { size: "sm", children: u("updates.repair") }),
          !s && /* @__PURE__ */ a.jsx(X, { size: "sm", children: u("updates.unavailable") }),
          s?.canInstall && t?.newer && /* @__PURE__ */ a.jsx(X, { size: "sm", children: u("updates.explain") }),
          /* @__PURE__ */ a.jsxs(we, { gap: "xs", children: [
            /* @__PURE__ */ a.jsx(
              te,
              {
                id: "update-check-now",
                type: "button",
                variant: "default",
                disabled: !s || i,
                onClick: () => {
                  $j();
                },
                children: u("updates.checkNow")
              }
            ),
            s?.canInstall && t?.newer && /* @__PURE__ */ a.jsx(
              te,
              {
                id: "update-restart",
                type: "button",
                disabled: i,
                onClick: () => {
                  Fj();
                },
                children: u("updates.install")
              }
            ),
            n === "downloading" && /* @__PURE__ */ a.jsx(
              te,
              {
                type: "button",
                variant: "subtle",
                id: "update-cancel",
                onClick: an.cancel,
                children: u("common.cancel")
              }
            )
          ] }),
          /* @__PURE__ */ a.jsxs(we, { gap: "xs", "aria-live": "polite", hidden: !i && !o && !r, children: [
            i && /* @__PURE__ */ a.jsx(Ff, { size: "xs" }),
            /* @__PURE__ */ a.jsx(X, { id: "update-note", size: "sm", role: o ? "alert" : "status", c: o ? "red" : void 0, children: i ? u(`updates.phase.${n}`) : o ? u(o) : r ? u(r) : "" })
          ] }),
          /* @__PURE__ */ a.jsx(
            dn,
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
function Vj() {
  const e = _j("settings-dialog-mount"), t = { current: null };
  return ze("settings", e, /* @__PURE__ */ a.jsx(Bj, { controller: t })), {
    open: (n, o) => t.current?.open(n, o),
    close: () => t.current?.close(),
    isOpen: () => t.current?.isOpen() ?? !1
  };
}
const Qr = "assemblash-restart-v1";
function Hj(e) {
  const t = JSON.stringify(e);
  if (sessionStorage.setItem(Qr, t), sessionStorage.getItem(Qr) !== t) throw new Error("could not save the view");
}
function qj() {
  const e = `${Qr}.probe`;
  try {
    sessionStorage.setItem(e, "1");
    const t = sessionStorage.getItem(e) === "1";
    return sessionStorage.removeItem(e), t;
  } catch {
    return !1;
  }
}
function jm() {
  try {
    sessionStorage.removeItem(Qr);
  } catch {
  }
}
async function Wj() {
  try {
    const e = sessionStorage.getItem(Qr);
    if (!e) return null;
    const t = JSON.parse(e);
    if (!t.identity || !Array.isArray(t.tabs) || !Array.isArray(t.runs)) return null;
    const [n, o] = await Promise.all([bf(), ya()]);
    if (!xm(t.identity, n, o)) return null;
    for (const r of t.tabs)
      if (!Array.isArray(r.selection) || !r.selection.every((s) => typeof s == "string") || typeof r.layerQuery != "string" || !["history", "properties", "activity", "layers"].includes(r.activeDock) || r.pageCanvases !== void 0 && !(Array.isArray(r.pageCanvases) && r.pageCanvases.every(Array.isArray)) || r.pan && (!Number.isFinite(r.pan.x) || !Number.isFinite(r.pan.y)) || r.zoom !== null && !Number.isFinite(r.zoom) || r.template && (!Array.isArray(r.template.batch) || !Array.isArray(r.template.values) || !r.template.values.every((s) => Array.isArray(s) && s.every((i) => typeof i == "string")))) return null;
    return { view: t, rolledBack: n.studio?.restart?.rolledBack ?? !1 };
  } catch {
    return null;
  }
}
function Uj(e, t) {
  const n = new Set(t), o = e.filter((i) => !n.has(i)), r = e.findIndex((i) => n.has(i)), s = r < 0 ? o.length : e.slice(0, r).filter((i) => !n.has(i)).length;
  return [...o.slice(0, s), ...t, ...o.slice(s)];
}
const dr = 64;
class Kj {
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
    if (this.entries.length >= dr) throw new RangeError(`at most ${dr} tabs`);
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
function Xl(e) {
  const t = { projects: [], active: null };
  if (!e || typeof e != "object" || Array.isArray(e)) return t;
  const n = e.projects;
  if (!Array.isArray(n)) return t;
  const o = [];
  for (const s of n)
    if (!(typeof s != "string" || s.length === 0 || o.includes(s)) && (o.push(s), o.length === dr))
      break;
  const r = e.active;
  return {
    projects: o,
    active: typeof r == "string" && o.includes(r) ? r : o[0] ?? null
  };
}
function Gj(e, t) {
  const n = t.trim().toLocaleLowerCase();
  return e.filter((o) => !n || o.toLocaleLowerCase().includes(n));
}
function Yj(e, t, n = dr) {
  if (e.length === 0) return { kind: "empty" };
  const o = e.filter((r) => !t.includes(r));
  return t.length + o.length > n ? { kind: "tooMany", count: e.length, max: n } : { kind: "open", pages: [...e], toOpen: o, order: Uj(t, e) };
}
const ac = {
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
function Xj({ host: e, controller: t, boundary: n }) {
  const [o, r] = m.useState({
    projects: [],
    query: "",
    currentProject: null,
    unreadable: []
  }), [s, i] = m.useState(""), c = m.useRef(""), [l, d] = m.useState(u("projects.searchPlaceholder")), [f, p] = m.useState(!1), [h, v] = m.useState(-1), [g, y] = m.useState(t.pageSets), w = Te(), x = m.useRef(null), N = m.useRef(!1), j = m.useRef(void 0), k = m.useRef(o);
  k.current = o, m.useEffect(() => (t.setProjects = (E) => {
    if (k.current = E, r(E), v(-1), !E.query) {
      const M = E.currentProject ? E.projects.find(($) => $.id === E.currentProject) : void 0;
      d(M?.name ?? M?.id ?? (E.projects.length ? u("projects.searchPlaceholder") : u("projects.none")));
    }
  }, t.setCurrentProject = (E) => {
    const M = k.current, $ = { ...M, currentProject: E };
    k.current = $, r($);
    const H = E ? M.projects.find((K) => K.id === E) : void 0;
    d(H?.name ?? H?.id ?? (M.projects.length ? u("projects.searchPlaceholder") : u("projects.none")));
  }, t.setPageSets = (E) => y(E), y(t.pageSets), t.focus = () => x.current?.focus(), t.setOpen = (E) => {
    p((M) => {
      const $ = E ?? !M;
      return $ && !M && (N.current = !0), $;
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
    const E = o.currentProject ? o.projects.find((M) => M.id === o.currentProject) : void 0;
    d(E?.name ?? E?.id ?? (o.projects.length ? u("projects.searchPlaceholder") : u("projects.none")));
  }, [w]), m.useEffect(() => {
    const E = (M) => {
      (!(M.target instanceof Node) || !n.contains(M.target)) && (p(!1), v(-1));
    };
    return document.addEventListener("pointerdown", E), () => document.removeEventListener("pointerdown", E);
  }, [n]);
  function T(E) {
    p(E), E || v(-1);
  }
  function A(E) {
    const M = { ...k.current, currentProject: E.id };
    k.current = M, r(M), d(E.name ?? E.id), c.current = "", i(""), x.current && (x.current.value = ""), x.current?.blur(), T(!1), e.openProject(E.id);
  }
  function L(E) {
    c.current = E, i(E), window.clearTimeout(j.current), j.current = window.setTimeout(() => e.search(E.trim()), 150);
  }
  function C(E) {
    c.current = "", i(""), x.current && (x.current.value = ""), x.current?.blur(), T(!1), e.openPageSet(E);
  }
  const I = Gj(g, s), P = o.projects.length + I.length, z = (E) => E < o.projects.length ? `project-option-${E}` : `page-set-option-${E - o.projects.length}`;
  function D(E) {
    if (f || T(!0), P === 0) return;
    const M = E > 0 ? 0 : P - 1, $ = h < 0 ? M : Math.max(0, Math.min(P - 1, h + E));
    v($), window.requestAnimationFrame(() => {
      document.getElementById(z($))?.scrollIntoView({ block: "nearest" });
    });
  }
  const F = s.trim().toLocaleLowerCase(), _ = o.unreadable.filter((E) => !F || E.id.toLocaleLowerCase().includes(F)), V = o.projects.length === 0 && I.length === 0 && _.length === 0 ? o.query ? u("projects.noMatching") : u("projects.none") : "", R = f && h >= 0 && h < P ? z(h) : void 0;
  return /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    /* @__PURE__ */ a.jsx("i", { className: "ph ph-magnifying-glass", "aria-hidden": "true" }),
    /* @__PURE__ */ a.jsx(
      Ke,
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
          const M = x.current?.value ?? c.current;
          M !== c.current && (c.current = M, i(M));
          const $ = h >= o.projects.length ? I[h - o.projects.length] : void 0;
          if ($) {
            E.preventDefault(), C($);
            return;
          }
          const H = o.projects[h], K = M.trim().toLocaleLowerCase(), Y = o.projects.find(
            (Q) => Q.id.toLocaleLowerCase() === K || (Q.name ?? Q.id).toLocaleLowerCase() === K
          ) ?? H;
          Y && (E.preventDefault(), A(Y));
        }
      }
    ),
    /* @__PURE__ */ a.jsx(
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
          f && o.projects.map((E, M) => /* @__PURE__ */ a.jsxs(
            te,
            {
              id: `project-option-${M}`,
              className: `project-option${M === h ? " active" : ""}`,
              styles: ac,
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
                    children: lt("projects.layerCount", E.layers)
                  }
                )
              ]
            },
            E.id
          )),
          f && _.map((E) => /* @__PURE__ */ a.jsxs(
            te,
            {
              className: "project-option project-option-unreadable",
              styles: ac,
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
          f && I.length > 0 ? /* @__PURE__ */ a.jsx("p", { className: "project-options-heading", role: "presentation", children: u("pageSets.heading") }) : null,
          f && I.map((E, M) => /* @__PURE__ */ a.jsxs(
            te,
            {
              id: `page-set-option-${M}`,
              className: `project-option page-set-option${o.projects.length + M === h ? " active" : ""}`,
              styles: ac,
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
function Jj(e, t) {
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
  }, o = ze(
    "project-picker",
    t,
    /* @__PURE__ */ a.jsx(
      Xj,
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
function Zj(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Cu(e) {
  return e.kind ?? "text";
}
const Qj = 384;
function eS({ host: e, projectController: t }) {
  const [n, o] = m.useState([]), [r, s] = m.useState(() => /* @__PURE__ */ new Map()), [i, c] = m.useState([]), [l, d] = m.useState(""), [f, p] = m.useState([]), [h, v] = m.useState(!1), [g, y] = m.useState(!1);
  Te();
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
      const M = r.get(E.name);
      M && (R[E.name] = M);
    }
    return R;
  }
  function C(R, E) {
    s((M) => new Map(M).set(R, E));
  }
  async function I(R, E) {
    A(), p([]);
    const M = E.previews;
    if (M && M.length === E.variants.length) {
      p(E.variants.map((H, K) => ({ variant: H, url: M[K] ?? "" })));
      return;
    }
    const $ = await Promise.all(E.variants.map(async (H) => {
      const K = await Gr(mc(R, H.name));
      return N.current.push(K), { variant: H, url: K };
    }));
    p($);
  }
  async function P(R) {
    await e.guard(u("templates.downloadButton"), async () => {
      const E = e.project();
      if (!E) return;
      const M = URL.createObjectURL(await Eo(mc(E, R))), $ = document.createElement("a");
      $.href = M, $.download = `${R}.png`, $.click(), setTimeout(() => URL.revokeObjectURL(M), 1e3);
    });
  }
  async function z(R, E) {
    await e.guard(R, async () => {
      const M = e.project();
      if (!M) return;
      const $ = await Cv(M, E, 1, Qj);
      await I(M, $), e.say(lt("templates.renderedCount", $.variants.length, {
        what: R,
        version: be($.templateVersion)
      }));
    });
  }
  async function D(R = null) {
    const E = e.project();
    if (s(/* @__PURE__ */ new Map()), c([]), d(""), A(), p([]), !E) {
      o([]), j.current = !1, v(!1);
      return;
    }
    const M = await kv(E), $ = M.isTemplate ? M.slots : [];
    o($), j.current = $.length > 0, v($.length > 0);
    const H = /* @__PURE__ */ new Map();
    for (const K of $)
      Cu(K) === "color" && H.set(K.name, "#000000");
    if (R) {
      for (const [K, O] of R.values)
        $.some((Y) => Y.name === K) && H.set(K, O);
      c([...R.batch]), d(R.variantName);
    }
    s(H);
  }
  m.useLayoutEffect(() => {
    t.current = {
      projectChanged: D,
      draft: () => ({ values: new Map(r), batch: [...i], variantName: l }),
      setOpen: y,
      isVisible: () => j.current
    };
  }), m.useEffect(() => () => {
    t.current = null, A();
  }, [t]);
  async function F(R) {
    const E = R.currentTarget.files?.[0];
    R.currentTarget.value = "", E && await e.guard(u("templates.loadValues"), async () => {
      if (E.name.toLowerCase().endsWith(".csv")) {
        const H = e.project();
        if (!H) return;
        const K = await Nv(H, await E.text());
        c(K), e.say(lt("templates.loadedVariants", K.length, { file: E.name }));
        return;
      }
      const M = JSON.parse(await E.text());
      if (!Array.isArray(M)) throw new Error(u("templates.expectedArray"));
      const $ = [];
      for (const H of M) {
        const K = H;
        if (typeof K.name != "string") throw new Error(u("templates.missingName"));
        const O = {};
        for (const [Y, Q] of Object.entries(K.values ?? {})) O[Y] = String(Q);
        $.push({ name: K.name, values: O });
      }
      c($), e.say(lt("templates.loadedVariants", $.length, { file: E.name }));
    });
  }
  async function _(R) {
    const E = R.currentTarget.files?.[0];
    R.currentTarget.value = "";
    const M = w;
    if (x(null), !E || !M) return;
    const $ = e.project();
    $ && await e.guard(u("templates.importImage"), async () => {
      const H = await Ka($, null, E);
      C(M, H.asset.id), await e.refresh(), s((K) => new Map(K)), e.say(u("templates.importedImage", { file: E.name, slot: M }));
    });
  }
  const V = e.document()?.assets ?? [];
  return /* @__PURE__ */ a.jsxs(pe, { component: "section", id: "templates", className: g ? "templates open" : "templates", hidden: !h, gap: "md", "aria-label": u("templates.drawerLabel"), children: [
    /* @__PURE__ */ a.jsxs(we, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ a.jsxs("div", { children: [
        /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", children: u("templates.workspace") }),
        /* @__PURE__ */ a.jsx(X, { component: "h2", fw: 700, children: u("templates.buildVariants") })
      ] }),
      /* @__PURE__ */ a.jsx(te, { id: "templates-close", type: "button", variant: "subtle", title: u("templates.close"), "aria-label": u("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ a.jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 18rem), 1fr))", gap: "var(--mantine-spacing-md)" }, children: [
      /* @__PURE__ */ a.jsxs(pe, { gap: "sm", children: [
        /* @__PURE__ */ a.jsx(X, { component: "h3", fw: 600, children: u("templates.fillSlots") }),
        /* @__PURE__ */ a.jsx(pe, { id: "slot-form", gap: "sm", children: n.map((R) => {
          const E = Cu(R), M = r.get(R.name) ?? (E === "color" ? "#000000" : "");
          return /* @__PURE__ */ a.jsxs(pe, { gap: 4, "data-slot": R.name, children: [
            E === "image" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
              /* @__PURE__ */ a.jsx(Zo, { label: `${R.name}${R.required ? " *" : ""}`, title: R.description ?? void 0, "data-slot": R.name, value: r.get(R.name) ?? "", onChange: ($) => C(R.name, $ ?? ""), data: [{ value: "", label: u(V.length ? "templates.leaveAsIs" : "templates.noImages") }, ...V.map(($) => ({ value: $.id, label: $.path }))] }),
              /* @__PURE__ */ a.jsx(te, { type: "button", size: "xs", variant: "default", onClick: () => {
                x(R.name), k.current?.click();
              }, children: u("templates.importButton") })
            ] }) : E === "color" ? /* @__PURE__ */ a.jsx(Ke, { type: "color", label: `${R.name}${R.required ? " *" : ""}`, title: R.description ?? void 0, "data-slot": R.name, value: M, onChange: ($) => C(R.name, $.currentTarget.value) }) : /* @__PURE__ */ a.jsx(Ke, { label: `${R.name}${R.required ? " *" : ""}`, title: R.description ?? void 0, "data-slot": R.name, value: M, onChange: ($) => C(R.name, $.currentTarget.value) }),
            R.description && /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", children: R.description })
          ] }, R.name);
        }) }),
        /* @__PURE__ */ a.jsx("input", { ref: k, id: "slot-image-file", type: "file", accept: "image/*,.svg", hidden: !0, onChange: (R) => {
          _(R);
        } }),
        /* @__PURE__ */ a.jsxs(we, { align: "end", wrap: "wrap", children: [
          /* @__PURE__ */ a.jsx(te, { id: "preview-variant", type: "button", onClick: () => {
            z(u("templates.preview"), [{ name: "preview", values: L() }]);
          }, children: u("templates.preview") }),
          /* @__PURE__ */ a.jsx(Ke, { id: "variant-name", label: u("templates.variantName"), value: l, onChange: (R) => d(R.currentTarget.value) }),
          /* @__PURE__ */ a.jsx(te, { id: "add-variant", type: "button", variant: "default", onClick: () => {
            const R = l.trim();
            if (!R) {
              e.say(u("templates.variantNameRequired"), "error");
              return;
            }
            c((E) => [...E, { name: R, values: L() }]), d(""), e.say(u("templates.addedToBatch", { name: R }));
          }, children: u("templates.addToBatch") })
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs(pe, { gap: "sm", children: [
        /* @__PURE__ */ a.jsx(X, { component: "h3", fw: 600, children: u("templates.batch") }),
        /* @__PURE__ */ a.jsx(pe, { component: "ol", id: "variant-rows", gap: "xs", m: 0, p: 0, children: i.map((R, E) => /* @__PURE__ */ a.jsx($t, { component: "li", withBorder: !0, p: "xs", children: /* @__PURE__ */ a.jsxs(we, { justify: "space-between", align: "flex-start", wrap: "nowrap", children: [
          /* @__PURE__ */ a.jsxs(pe, { gap: 2, style: { minWidth: 0 }, children: [
            /* @__PURE__ */ a.jsx(X, { fw: 600, children: R.name }),
            /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", children: Object.entries(R.values).map(([M, $]) => `${M}=${$}`).join("  ") })
          ] }),
          /* @__PURE__ */ a.jsx(te, { type: "button", size: "xs", variant: "subtle", onClick: () => c((M) => M.filter(($, H) => H !== E)), children: u("templates.removeButton") })
        ] }) }, `${E}-${R.name}`)) }),
        /* @__PURE__ */ a.jsx("input", { ref: T, id: "values-file", type: "file", accept: "application/json,.json,text/csv,.csv", hidden: !0, onChange: (R) => {
          F(R);
        } }),
        /* @__PURE__ */ a.jsxs(we, { wrap: "wrap", children: [
          /* @__PURE__ */ a.jsx(te, { id: "load-values", type: "button", variant: "default", onClick: () => T.current?.click(), children: u("templates.loadJson") }),
          /* @__PURE__ */ a.jsx(te, { id: "render-batch", type: "button", disabled: !i.length, onClick: () => {
            z(u("templates.renderBatch"), i);
          }, children: i.length ? lt("templates.renderVariants", i.length) : u("templates.renderBatch") }),
          /* @__PURE__ */ a.jsx(te, { id: "clear-batch", type: "button", variant: "default", disabled: !i.length, onClick: () => c([]), children: u("templates.clear") })
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs(pe, { gap: "sm", children: [
        /* @__PURE__ */ a.jsx(X, { component: "h3", fw: 600, children: u("templates.renderedVariants") }),
        /* @__PURE__ */ a.jsx("div", { id: "gallery", style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(12rem, 1fr))", gap: "var(--mantine-spacing-sm)" }, children: f.map(({ variant: R, url: E }) => /* @__PURE__ */ a.jsxs($t, { component: "figure", withBorder: !0, p: "sm", m: 0, children: [
          /* @__PURE__ */ a.jsx("img", { src: E, alt: u("templates.variantAlt", { name: R.name }), decoding: "async", style: { display: "block", width: "100%", height: "auto" } }),
          /* @__PURE__ */ a.jsxs(pe, { component: "figcaption", gap: 4, mt: "sm", children: [
            /* @__PURE__ */ a.jsx(X, { component: "strong", children: R.name }),
            /* @__PURE__ */ a.jsx(X, { size: "xs", children: u("templates.bytesSize", { width: be(R.width), height: be(R.height), bytes: be(R.bytes) }) }),
            /* @__PURE__ */ a.jsx(X, { component: "code", size: "xs", title: R.hash, children: R.hash.replace(/^sha256:/, "").slice(0, 12) }),
            /* @__PURE__ */ a.jsx(te, { type: "button", variant: "default", size: "xs", onClick: () => {
              P(R.name);
            }, children: u("templates.downloadButton") })
          ] })
        ] }, `${R.name}-${R.hash}`)) })
      ] })
    ] })
  ] });
}
function tS(e) {
  const t = Zj("templates-mantine-mount"), n = { current: null };
  return ze("templates", t, /* @__PURE__ */ a.jsx(eS, { host: e, projectController: n })), {
    projectChanged: async (o) => {
      await n.current?.projectChanged(o);
    },
    draft: () => n.current?.draft() ?? { values: /* @__PURE__ */ new Map(), batch: [], variantName: "" },
    setOpen: (o) => n.current?.setOpen(o),
    isVisible: () => n.current?.isVisible() ?? !1
  };
}
function Nu(e, t) {
  return !!(e?.group && t?.group && e.group.set === t.group.set);
}
const ic = "application/x-assemblash-tab";
function nS({ images: e, id: t, revision: n }) {
  const o = m.useRef(null);
  return m.useEffect(() => {
    if (n !== null && o.current)
      return e.watch(o.current, t, `${Ev(t)}?view=tab`);
  }, [e, t, n]), /* @__PURE__ */ a.jsx("span", { className: "project-tab-thumb", "aria-hidden": "true", children: /* @__PURE__ */ a.jsx("img", { ref: o, alt: "", "data-tab-thumbnail": t, draggable: !1 }) });
}
function oS({ host: e, bind: t }) {
  Te();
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
    const y = n[(g + n.length) % n.length];
    y && c.current?.querySelector(`[data-tab-id="${CSS.escape(y.id)}"]`)?.focus();
  }, p = (g, y, w) => {
    const x = g.key === "ArrowLeft" ? -1 : g.key === "ArrowRight" ? 1 : 0;
    if ((x !== 0 || ["Home", "End", "Delete"].includes(g.key)) && g.stopPropagation(), x !== 0 && g.altKey && g.shiftKey) {
      g.preventDefault(), i.current = w.id, e.move(w.id, y + x);
      return;
    }
    x !== 0 ? (g.preventDefault(), f(y + x)) : g.key === "Home" || g.key === "End" ? (g.preventDefault(), f(g.key === "Home" ? 0 : n.length - 1)) : g.key === "Delete" && (g.preventDefault(), e.close(w.id));
  }, h = (g, y) => {
    g.button === 1 && (g.preventDefault(), e.close(y));
  }, v = (g, y) => {
    const w = g.currentTarget.getBoundingClientRect();
    return g.clientX > w.left + w.width / 2 ? y + 1 : y;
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
      children: n.map((g, y) => {
        const w = g.group, x = !!w && !Nu(n[y - 1], g), N = !!w && !Nu(g, n[y + 1]), j = w ? u("tabs.page", { page: w.page, count: w.count, set: w.set }) : "", k = [g.name, j, g.changed ? u("tabs.changed") : ""].filter(Boolean).join(" — ");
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
            "data-drop": r === y ? "before" : r === y + 1 && y === n.length - 1 ? "after" : void 0,
            draggable: !0,
            onDragStart: (T) => {
              T.dataTransfer.setData(ic, g.id), T.dataTransfer.effectAllowed = "move";
            },
            onDragOver: (T) => {
              T.dataTransfer.types.includes(ic) && (T.preventDefault(), T.dataTransfer.dropEffect = "move", s(v(T, y)));
            },
            onDrop: (T) => {
              const A = T.dataTransfer.getData(ic);
              if (s(null), !A) return;
              T.preventDefault();
              const L = n.findIndex((I) => I.id === A);
              let C = v(T, y);
              L >= 0 && L < C && (C -= 1), e.move(A, C);
            },
            onDragEnd: () => s(null),
            children: [
              x && w ? /* @__PURE__ */ a.jsxs("span", { className: "project-tab-group-label", "data-group-label": w.set, title: u("tabs.groupLabel", { set: w.set }), children: [
                /* @__PURE__ */ a.jsx("i", { className: "ph ph-files", "aria-hidden": "true" }),
                w.set
              ] }) : null,
              /* @__PURE__ */ a.jsxs(
                ln,
                {
                  className: "project-tab-button",
                  role: "tab",
                  id: `project-tab-${g.id}`,
                  "data-tab-id": g.id,
                  "aria-selected": g.active,
                  tabIndex: g.active || !d && y === 0 ? 0 : -1,
                  title: k,
                  onClick: () => e.activate(g.id),
                  onAuxClick: (T) => h(T, g.id),
                  onMouseDown: (T) => {
                    T.button === 1 && T.preventDefault();
                  },
                  onKeyDown: (T) => p(T, y, g),
                  children: [
                    w && /* @__PURE__ */ a.jsx("span", { className: "project-tab-page", "data-tab-page": w.page, "aria-hidden": "true", children: w.page }),
                    /* @__PURE__ */ a.jsx(nS, { id: g.id, revision: g.revision, images: e.images }),
                    /* @__PURE__ */ a.jsx("span", { className: "project-tab-name", children: g.name }),
                    j ? /* @__PURE__ */ a.jsx("span", { className: "sr-only", children: `, ${j}` }) : null,
                    g.changed ? /* @__PURE__ */ a.jsx("span", { className: "project-tab-marker", "data-tab-marker": g.id, role: "img", "aria-label": u("tabs.changed") }) : null
                  ]
                }
              ),
              /* @__PURE__ */ a.jsx(
                Za,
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
function rS(e, t) {
  let n = [], o = null;
  const r = (s) => {
    o = s, s(n);
  };
  return ze("project-tabs", t, /* @__PURE__ */ a.jsx(oS, { host: e, bind: r })), {
    setTabs(s) {
      n = s, o?.(s);
    }
  };
}
const Mc = (e) => e.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase();
function sS(e) {
  return e.map((t) => ({
    item: t,
    text: Mc(t.label),
    extra: Mc(`${t.group} ${t.keywords ?? ""}`)
  }));
}
function Eu(e, t) {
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
function aS(e, t, n = 60) {
  const o = Mc(t.trim()).split(/\s+/).filter(Boolean);
  if (!o.length) return e.slice(0, n).map((s) => s.item);
  const r = [];
  for (const { item: s, text: i, extra: c } of e) {
    let l = 0;
    for (const d of o)
      if (l += Math.min(Eu(i, d), 4 + Eu(c, d)), !Number.isFinite(l)) break;
    Number.isFinite(l) && r.push({ item: s, rank: l });
  }
  return r.sort((s, i) => s.rank - i.rank).slice(0, n).map((s) => s.item);
}
function iS(e) {
  return e === "canvas" ? u("shortcuts.canvasOnly") : e === "tabs" ? u("shortcuts.inTabs") : e === "tree" ? u("shortcuts.inTree") : e === "text" ? u("shortcuts.inText") : "";
}
function cS() {
  return /* @__PURE__ */ a.jsxs(pe, { gap: "sm", id: "shortcut-list", children: [
    wf.map(({ id: e, label: t, bindings: n }) => /* @__PURE__ */ a.jsxs(we, { gap: "xs", justify: "space-between", className: "shortcut-row", children: [
      /* @__PURE__ */ a.jsx(X, { size: "sm", children: u(t) }),
      /* @__PURE__ */ a.jsx(we, { gap: 4, children: n.map(({ keys: o, scope: r }) => /* @__PURE__ */ a.jsxs("span", { className: "shortcut-binding", children: [
        iS(r),
        " ",
        /* @__PURE__ */ a.jsx(Xn, { size: "sm", children: Rd(o) })
      ] }, o)) })
    ] }, e)),
    /* @__PURE__ */ a.jsx(X, { size: "sm", children: u("canvas.resizeHelp") }),
    /* @__PURE__ */ a.jsx(X, { size: "sm", children: u("properties.scrub") }),
    /* @__PURE__ */ a.jsxs(we, { justify: "space-between", children: [
      /* @__PURE__ */ a.jsx(X, { size: "sm", children: u("canvas.zoomLabel") }),
      /* @__PURE__ */ a.jsxs(Xn, { size: "sm", children: [
        Rd("Mod"),
        " + ",
        u("shortcuts.wheel")
      ] })
    ] })
  ] });
}
function lS({ commands: e, choose: t }) {
  const [n, o] = m.useState(""), [r, s] = m.useState(0), i = m.useRef(null), c = m.useMemo(() => sS(e), [e]), l = m.useMemo(() => aS(c, n), [c, n]);
  return m.useLayoutEffect(() => {
    i.current?.children[r]?.scrollIntoView({ block: "nearest" });
  }, [r, l]), /* @__PURE__ */ a.jsxs(pe, { gap: "sm", children: [
    /* @__PURE__ */ a.jsx(
      Ke,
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
      ln,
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
          d.hint && /* @__PURE__ */ a.jsx(Xn, { size: "xs", children: d.hint })
        ]
      },
      d.id
    )) }),
    !l.length && /* @__PURE__ */ a.jsx(X, { role: "status", size: "sm", c: "dimmed", children: u("commands.empty") }),
    /* @__PURE__ */ a.jsxs(we, { gap: "xs", justify: "flex-end", children: [
      /* @__PURE__ */ a.jsx(Xn, { children: "↵" }),
      /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", children: u("commands.choose") }),
      /* @__PURE__ */ a.jsx(Xn, { children: "Esc" }),
      /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", children: u("common.close") })
    ] })
  ] });
}
function dS(e) {
  let t = !1, n = () => {
  };
  function o() {
    Te();
    const [r, s] = m.useState(null);
    m.useLayoutEffect(() => {
      n = (c) => {
        t = c !== null, s(c);
      };
    }, []);
    const i = () => n(null);
    return /* @__PURE__ */ a.jsx(
      tt,
      {
        opened: r !== null,
        onClose: i,
        size: "lg",
        id: "command-dialog",
        transitionProps: { duration: 0 },
        title: u(r === "shortcuts" ? "shortcuts.title" : "commands.title"),
        closeButtonProps: { "aria-label": u("common.close") },
        children: r === "shortcuts" ? /* @__PURE__ */ a.jsx(cS, {}) : r && /* @__PURE__ */ a.jsx(lS, { commands: r, choose: (c) => {
          i(), requestAnimationFrame(() => c.run());
        } })
      }
    );
  }
  return ze("command-palette", e, /* @__PURE__ */ a.jsx(o, {})), {
    isOpen: () => t,
    open: (r) => n(r),
    shortcuts: () => n("shortcuts")
  };
}
const es = (e) => /* @__PURE__ */ a.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" }), Pu = {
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
function Sm({ kind: e, operation: t }) {
  return e === "undone" ? u("activity.undone") : e === "redone" ? u("activity.redone") : e === "batchApplied" ? u("activity.batch") : t && Object.hasOwn(Pu, t) ? u(Pu[t]) : u("activity.changed");
}
function km(e) {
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
function uS() {
  Te();
  const e = xf("agents");
  return e.length === 0 ? null : /* @__PURE__ */ a.jsxs("section", { className: "activity-presence", children: [
    /* @__PURE__ */ a.jsx("strong", { children: lt("agents.connected", e.length) }),
    /* @__PURE__ */ a.jsx("ul", { children: e.map(({ name: t, tool: n }, o) => /* @__PURE__ */ a.jsxs("li", { children: [
      es(n ? "pulse" : "robot"),
      /* @__PURE__ */ a.jsx("bdi", { title: t, children: t || u("activity.agent") }),
      n && /* @__PURE__ */ a.jsx("bdi", { className: "activity-tool", title: n, children: n })
    ] }, o)) })
  ] });
}
function Cm(e) {
  const t = e === "pseudo" ? "en" : e;
  return {
    short: new Intl.DateTimeFormat(t, { timeStyle: "medium" }),
    full: new Intl.DateTimeFormat(t, { dateStyle: "medium", timeStyle: "medium" })
  };
}
const fS = m.memo(function({ entry: t, workspace: n, dates: o, onAction: r }) {
  Te();
  const s = m.useId(), i = t.source === "cli" ? "cli" : t.actor.kind, c = km(i), l = i === "human" && t.actor.detail === "reference UI" ? null : t.actor.detail, d = t.recordedAt ? new Date(t.recordedAt) : null, f = t.layerName || t.layerId, p = t.actor.kind === "agent" && (t.kind === "applied" || t.kind === "batchApplied"), h = f && u("activity.focus", { layer: f });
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
        /* @__PURE__ */ a.jsx("strong", { className: "activity-operation", children: Sm(t) }),
        t.layerId && h && /* @__PURE__ */ a.jsx(
          te,
          {
            className: "activity-focus",
            type: "button",
            size: "compact-xs",
            color: "gray",
            variant: "subtle",
            title: t.canFocus ? h : u("activity.layerMissing"),
            "aria-label": h,
            disabled: !t.canFocus,
            leftSection: es("crosshair"),
            onClick: () => {
              r?.(), Md().focus(t);
            },
            children: /* @__PURE__ */ a.jsx("bdi", { children: f })
          }
        ),
        p && /* @__PURE__ */ a.jsxs("div", { className: "activity-revert", children: [
          /* @__PURE__ */ a.jsx(
            te,
            {
              className: "activity-undo",
              type: "button",
              size: "compact-xs",
              variant: "default",
              disabled: !t.canUndo,
              "aria-describedby": t.canUndo ? void 0 : s,
              leftSection: es("arrow-counter-clockwise"),
              onClick: () => {
                r?.(), Md().undo(t);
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
function Nm({ scope: e, onAction: t }) {
  Te();
  const n = xf(e), o = kr(), r = m.useMemo(() => Cm(o), [o]);
  return /* @__PURE__ */ a.jsxs("div", { className: "activity-view", children: [
    /* @__PURE__ */ a.jsx(uS, {}),
    n.length === 0 ? /* @__PURE__ */ a.jsxs("p", { className: "activity-empty", children: [
      es("pulse"),
      u(e === "workspace" ? "activity.emptyWorkspace" : "activity.emptyProject")
    ] }) : /* @__PURE__ */ a.jsx("ol", { className: "activity-feed", "aria-label": u(e === "workspace" ? "activity.workspace" : "activity.tab"), children: n.map((s) => /* @__PURE__ */ a.jsx(
      fS,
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
function pS() {
  Te();
  const [e, t] = m.useState(!1), n = m.useCallback(() => t(!1), []);
  return /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    /* @__PURE__ */ a.jsx(
      te,
      {
        id: "home-activity-toggle",
        type: "button",
        variant: "default",
        leftSection: es("pulse"),
        "aria-haspopup": "dialog",
        "aria-expanded": e,
        onClick: () => t(!0),
        children: u("activity.tab")
      }
    ),
    /* @__PURE__ */ a.jsx(
      tt,
      {
        opened: e,
        onClose: n,
        title: u("activity.workspace"),
        closeButtonProps: { "aria-label": u("common.close") },
        size: "sm",
        centered: !0,
        children: e && /* @__PURE__ */ a.jsx("div", { id: "home-activity", children: /* @__PURE__ */ a.jsx(Nm, { scope: "workspace", onAction: n }) })
      }
    )
  ] });
}
const Jn = (e) => /* @__PURE__ */ a.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" });
function ts(e) {
  return e.name ?? (e.type === "text" ? e.text : e.type) ?? e.type;
}
function hS(e) {
  return e.type === "shape" ? { rect: "ph-square", ellipse: "ph-circle", line: "ph-line-segment", path: "ph-bezier-curve" }[tl(e) ?? ""] ?? "ph-shapes" : { text: "ph-text-t", image: "ph-image", svg: "ph-pen-nib", group: "ph-stack" }[e.type] ?? "ph-square";
}
function mS({ layer: e, offset: t, source: n }) {
  const o = m.useRef(null), r = m.useRef(n);
  r.current = n;
  const s = n && Pv(e) ? Tv(e, n, t) : null, [i, c] = m.useState(!1), [l, d] = m.useState(() => s ? Id(s) : null);
  return m.useEffect(() => {
    if (!o.current || typeof IntersectionObserver > "u") return;
    const f = new IntersectionObserver((p) => c(p.some((h) => h.isIntersecting)));
    return f.observe(o.current), () => f.disconnect();
  }, []), m.useEffect(() => {
    if (!s) {
      d(null);
      return;
    }
    const f = Id(s);
    if (f) {
      d(f);
      return;
    }
    if (!i) return;
    const p = n.project;
    return Rv(p, s, () => {
      const h = r.current;
      return h && h.project === p ? Mv(e, h, t) : null;
    }, d);
  }, [s, i]), /* @__PURE__ */ a.jsxs(oe, { ref: o, className: "layer-icon", "data-thumbnail": l ? "" : void 0, children: [
    Jn(hS(e)),
    l ? /* @__PURE__ */ a.jsx("img", { className: "layer-thumb", src: l, alt: "", draggable: !1 }) : null
  ] });
}
function Ys({ name: e, label: t }) {
  return /* @__PURE__ */ a.jsx("span", { className: "layer-mark", role: "img", title: u(t), "aria-label": u(t), children: Jn(e) });
}
function gS({ layer: e, finish: t }) {
  const n = m.useRef(null), o = m.useRef(!1);
  m.useEffect(() => {
    n.current?.focus(), n.current?.select();
  }, []);
  const r = (s) => {
    o.current || (o.current = !0, t(s ? n.current?.value.trim() ?? "" : null));
  };
  return /* @__PURE__ */ a.jsx(
    Ke,
    {
      ref: n,
      size: "xs",
      autoFocus: !0,
      defaultValue: ts(e),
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
function vS({ layer: e, depth: t, parent: n, offset: o, inheritedGuard: r, snapshot: s, commands: i, elementProps: c, renaming: l, startRename: d, finishRename: f, expanded: p, hasChildren: h, toggleExpanded: v }) {
  const [g, y] = m.useState(!1), [w, x] = m.useState(!1), N = m.useRef(null);
  m.useEffect(() => () => {
    N.current && clearTimeout(N.current.timer);
  }, []);
  const j = s.selectedIds.includes(e.id), k = !r && Yr(e), T = r || !!ba(e), A = !r && !e.protected && !e.readOnly, L = (I, P) => {
    j || i.select(e.id, !1), i.contextMenu?.(e.id, I, P);
  }, C = () => {
    N.current && clearTimeout(N.current.timer);
  };
  return /* @__PURE__ */ a.jsx(
    oe,
    {
      ...c,
      className: `${c.className} layer${j ? " selected" : ""}${T ? " guarded" : ""}${e.visible === !1 ? " hidden-layer" : ""}${g ? " dragging" : ""}${w ? " drop-target" : ""}`,
      "data-id": e.id,
      "data-type": e.type,
      "data-parent": n ?? "",
      style: { ...c.style, "--layer-depth": t },
      draggable: k,
      onClick: (I) => {
        if (N.current?.fired) {
          N.current = null;
          return;
        }
        c.onClick(I), i.select(e.id, I.shiftKey || I.ctrlKey || I.metaKey);
      },
      onContextMenu: (I) => {
        I.preventDefault(), L(I.clientX, I.clientY);
      },
      onPointerDown: (I) => {
        if (I.pointerType !== "touch" || !i.contextMenu) return;
        C();
        const P = I.clientX, z = I.clientY;
        N.current = { x: P, y: z, fired: !1, timer: setTimeout(() => {
          N.current && (N.current.fired = !0), L(P, z);
        }, 450) };
      },
      onPointerMove: (I) => {
        N.current && Math.hypot(I.clientX - N.current.x, I.clientY - N.current.y) > 8 && C();
      },
      onPointerUp: C,
      onPointerCancel: C,
      onDragStart: (I) => {
        I.dataTransfer.setData("text/plain", e.id), y(!0);
      },
      onDragEnd: () => {
        y(!1), x(!1);
      },
      onDragOver: (I) => {
        I.preventDefault(), x(!0);
      },
      onDragLeave: () => x(!1),
      onDrop: (I) => {
        I.preventDefault(), x(!1);
        const P = I.dataTransfer.getData("text/plain");
        if (!P || P === e.id || !s.document) return;
        const z = $e(Me(s.document)), D = n ? z.find((V) => V.layer.id === n)?.layer : null, F = D?.type === "group" ? D.children ?? [] : Me(s.document), _ = Math.max(0, F.findIndex((V) => V.id === e.id) + 1);
        i.reorder(P, e.id, e.type === "group" ? { at: "in", parent: e.id } : n ? { at: "in", parent: n, index: _ } : { at: "root", index: _ });
      },
      children: /* @__PURE__ */ a.jsxs(we, { gap: 6, wrap: "nowrap", children: [
        h ? /* @__PURE__ */ a.jsx(
          cn,
          {
            className: "layer-control layer-caret",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-layer-toggle": e.id,
            title: u(p ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-label": u(p ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-expanded": p,
            onClick: (I) => {
              I.stopPropagation(), v();
            },
            children: Jn(p ? "ph-caret-down" : "ph-caret-right")
          }
        ) : /* @__PURE__ */ a.jsx("span", { className: "layer-caret", "aria-hidden": "true" }),
        /* @__PURE__ */ a.jsx(mS, { layer: e, offset: o, source: s.thumbnails ?? null }),
        /* @__PURE__ */ a.jsx(oe, { style: { flex: 1, minWidth: 0 }, children: l ? /* @__PURE__ */ a.jsx(gS, { layer: e, finish: (I) => {
          f(), I !== null && I !== (e.name ?? "") && i.rename(e.id, I);
        } }) : /* @__PURE__ */ a.jsx(
          X,
          {
            component: "span",
            className: "name",
            size: "sm",
            truncate: !0,
            title: ba(e) ?? u("layers.renameHint"),
            onDoubleClick: (I) => {
              I.stopPropagation(), k && d();
            },
            children: ts(e)
          }
        ) }),
        /* @__PURE__ */ a.jsx("span", { className: "layer-slot", children: A ? /* @__PURE__ */ a.jsx(
          cn,
          {
            className: "layer-control layer-lock",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-on": e.locked ? "" : void 0,
            title: u(e.locked ? "layers.unlock" : "layers.lock"),
            "aria-label": u(e.locked ? "layers.unlock" : "layers.lock"),
            "aria-pressed": !!e.locked,
            onClick: (I) => {
              I.stopPropagation(), i.toggleLocked(e.id);
            },
            children: Jn(e.locked ? "ph-lock" : "ph-lock-open")
          }
        ) : e.protected ? /* @__PURE__ */ a.jsx(Ys, { name: "ph-shield-check", label: "layers.protectedMark" }) : e.readOnly ? /* @__PURE__ */ a.jsx(Ys, { name: "ph-shield", label: "layers.readOnlyMark" }) : e.locked ? /* @__PURE__ */ a.jsx(Ys, { name: "ph-lock", label: "layers.lockedMark" }) : null }),
        /* @__PURE__ */ a.jsx("span", { className: "layer-slot", children: k ? /* @__PURE__ */ a.jsx(
          cn,
          {
            className: "layer-control layer-eye",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-on": e.visible === !1 ? "" : void 0,
            title: u(e.visible === !1 ? "layers.show" : "layers.hide"),
            "aria-label": u(e.visible === !1 ? "layers.show" : "layers.hide"),
            onClick: (I) => {
              I.stopPropagation(), i.toggleVisibility(e.id);
            },
            children: Jn(e.visible === !1 ? "ph-eye-slash" : "ph-eye")
          }
        ) : e.visible === !1 ? /* @__PURE__ */ a.jsx(Ys, { name: "ph-eye-slash", label: "layers.hiddenMark" }) : null })
      ] })
    }
  );
}
function yS({ snapshot: e, commands: t }) {
  Te();
  const [n, o] = m.useState(null), [r, s] = m.useState({}), i = e.document ? Me(e.document) : [], c = m.useMemo(() => {
    const p = e.query.trim().toLowerCase(), h = (y) => ts(y).toLowerCase().includes(p) || y.type === "group" && (y.children ?? []).some(h), v = (y, w) => {
      const x = y.transform;
      return w && !x.rotation && !x.flipHorizontal && !x.flipVertical ? { x: w.x + x.x, y: w.y + x.y } : null;
    }, g = (y, w, x, N) => [...y].reverse().filter((j) => !p || h(j)).map((j) => ({
      value: j.id,
      label: ts(j),
      layer: j,
      parent: w,
      guarded: x,
      offset: N,
      ...j.type === "group" ? { children: g(j.children ?? [], j.id, x || !Yr(j), v(j, N)) } : {}
    }));
    return g(e.document ? Me(e.document) : [], null, !1, { x: 0, y: 0 });
  }, [e.document, e.query]), l = m.useMemo(() => {
    const p = /* @__PURE__ */ new Map(), h = (v) => {
      for (const g of v)
        p.set(g.value, g), g.children && h(g.children);
    };
    return h(c), p;
  }, [c]), d = m.useMemo(() => Object.fromEntries([...l.keys()].map((p) => [p, r[p] ?? !0])), [l, r]), f = Uh({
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
    Ei,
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
        if (v && (p.key === "F2" && (p.preventDefault(), p.stopPropagation(), !v.guarded && Yr(v.layer) && o(v.value)), (p.key === "Enter" || p.key === " ") && (p.preventDefault(), p.stopPropagation(), t.select(v.value, p.shiftKey || p.ctrlKey || p.metaKey)), p.key === "F10" && p.shiftKey)) {
          p.preventDefault(), p.stopPropagation(), e.selectedIds.includes(v.value) || t.select(v.value, !1);
          const g = (h.classList.contains("layer") ? h : h.querySelector(".layer")).getBoundingClientRect();
          t.contextMenu?.(v.value, g.left + 24, g.top + 24);
        }
      },
      renderNode: ({ node: p, level: h, elementProps: v, expanded: g, hasChildren: y }) => {
        const { layer: w, parent: x, guarded: N, offset: j } = p;
        return /* @__PURE__ */ a.jsx(
          vS,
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
            hasChildren: y,
            toggleExpanded: () => f.toggleExpanded(w.id)
          }
        );
      }
    }
  ) : /* @__PURE__ */ a.jsx(oe, { component: "ul", id: "layers", role: "tree", "aria-label": u("layers.tab"), m: 0, p: 0, style: { listStyle: "none" }, children: /* @__PURE__ */ a.jsx(oe, { component: "li", className: `layers-empty${i.length ? " compact" : ""}`, p: "md", children: /* @__PURE__ */ a.jsxs(pe, { gap: "xs", align: "center", children: [
    /* @__PURE__ */ a.jsx(oe, { children: Jn(i.length ? "ph-magnifying-glass" : "ph-stack-simple") }),
    /* @__PURE__ */ a.jsx(X, { fw: 600, children: u(i.length ? "layers.noMatching" : "layers.none") }),
    /* @__PURE__ */ a.jsx(X, { size: "sm", c: "dimmed", children: u(i.length ? "layers.trySearch" : "layers.emptyHint") })
  ] }) }) });
}
function bS({ snapshot: e }) {
  Te();
  const t = [...e.history?.entries ?? []].reverse(), n = e.history?.position ?? 0, o = t.find((c) => c.position === n), r = kr(), s = m.useMemo(() => Cm(r), [r]), i = new Map(e.document ? $e(Me(e.document)).map(({ layer: c }) => [c.id, ts(c).slice(0, 100)]) : []);
  return /* @__PURE__ */ a.jsxs(oe, { component: "ol", id: "history", m: 0, children: [
    t.length === 0 ? /* @__PURE__ */ a.jsx(oe, { component: "li", className: "history-empty", children: /* @__PURE__ */ a.jsx(X, { size: "sm", c: "dimmed", children: u("history.empty") }) }) : null,
    t.map((c) => {
      const l = c.position > n, d = c === o, f = c.recordedAt ? new Date(c.recordedAt) : null, p = Sm({ kind: c.kind, operation: c.operation?.op }), h = c.outcome, v = [.../* @__PURE__ */ new Set([...h?.created ?? [], ...h?.changed ?? [], ...h?.removed ?? []])], g = v.length === 1 ? i.get(v[0]) : null, y = g ? `${p} · ${g}` : p, w = c.actor.detail === "reference UI" ? null : c.actor.detail, x = [km(c.actor.kind), w].filter(Boolean).join(" · ");
      return /* @__PURE__ */ a.jsxs(
        oe,
        {
          component: "li",
          "aria-current": d ? "step" : void 0,
          className: `history-entry${l ? " undone" : ""}${d ? " current" : ""}`,
          children: [
            /* @__PURE__ */ a.jsx("span", { className: "history-position", children: c.position }),
            /* @__PURE__ */ a.jsxs("span", { className: "history-text", children: [
              /* @__PURE__ */ a.jsx(X, { component: "span", className: "history-kind", size: "sm", truncate: !0, title: y, children: p }),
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
function wS({ snapshot: e, commands: t }) {
  Te();
  const [n, o] = m.useState(e.dock ?? "properties");
  m.useEffect(() => {
    e.dock && o(e.dock);
  }, [e.dock]);
  const r = e.document ? $e(Me(e.document)) : [], s = r.filter((d) => e.selectedIds.includes(d.layer.id)), i = s.length > 0 && s.every((d) => {
    if (!Yr(d.layer)) return !1;
    let f = d.parent;
    for (; f; ) {
      const p = r.find((h) => h.layer.id === f);
      if (!p || !Yr(p.layer)) return !1;
      f = p.parent;
    }
    return !0;
  }), c = i && s.length > 1, l = (d) => {
    (d === "properties" || d === "layers" || d === "history" || d === "activity") && (o(d), t.showDock(d));
  };
  return /* @__PURE__ */ a.jsxs(
    ct,
    {
      value: n,
      onChange: l,
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "structure-tabs",
      classNames: { root: "structure-tabs-root", list: "structure-tab-list", tab: "structure-tab", panel: "structure-tab-panel" },
      children: [
        /* @__PURE__ */ a.jsxs(ct.List, { "aria-label": u("structure.tabsLabel"), children: [
          /* @__PURE__ */ a.jsx(ct.Tab, { id: "properties-tab", value: "properties", children: u("properties.tab") }),
          /* @__PURE__ */ a.jsx(ct.Tab, { id: "layers-tab", value: "layers", children: u("layers.tab") }),
          /* @__PURE__ */ a.jsx(ct.Tab, { id: "history-tab", value: "history", children: u("history.tab") }),
          /* @__PURE__ */ a.jsx(ct.Tab, { id: "activity-tab", value: "activity", "aria-controls": "activity-view", children: u("activity.tab") })
        ] }),
        /* @__PURE__ */ a.jsx(ct.Panel, { value: "properties", id: "properties-panel", className: "dock-view", children: /* @__PURE__ */ a.jsx("div", { id: "advanced-inspector" }) }),
        /* @__PURE__ */ a.jsx(ct.Panel, { value: "layers", id: "layers-view", className: "dock-view", children: /* @__PURE__ */ a.jsxs(pe, { className: "layers-content", gap: "xs", children: [
          /* @__PURE__ */ a.jsx(
            Ke,
            {
              id: "layer-search",
              value: e.query,
              disabled: Tu(e.document),
              placeholder: u(Tu(e.document) ? "layers.noSearch" : "layers.searchPlaceholder"),
              "aria-label": u("layers.searchPlaceholder"),
              onChange: (d) => t.setQuery(d.currentTarget.value)
            }
          ),
          /* @__PURE__ */ a.jsx(yS, { snapshot: e, commands: t }),
          /* @__PURE__ */ a.jsxs(we, { className: "structure-actions", gap: "xs", wrap: "nowrap", hidden: !i, children: [
            /* @__PURE__ */ a.jsx(
              te,
              {
                id: "group-layers",
                variant: "default",
                size: "xs",
                hidden: !c,
                disabled: !c,
                leftSection: Jn("ph-stack"),
                onClick: t.groupSelection,
                children: u("layers.groupButton")
              }
            ),
            /* @__PURE__ */ a.jsx(
              te,
              {
                id: "delete-layer",
                variant: "subtle",
                color: "red",
                size: "xs",
                hidden: !i,
                disabled: !i,
                leftSection: Jn("ph-trash"),
                onClick: t.deleteSelection,
                children: u("layers.deleteButton")
              }
            )
          ] })
        ] }) }),
        /* @__PURE__ */ a.jsx(ct.Panel, { value: "history", id: "history-view", className: "dock-view", children: /* @__PURE__ */ a.jsx(bS, { snapshot: e }) }),
        /* @__PURE__ */ a.jsx(ct.Panel, { value: "activity", id: "activity-view", "aria-labelledby": "activity-tab", className: "dock-view", children: n === "activity" && /* @__PURE__ */ a.jsx(Nm, { scope: "project" }) })
      ]
    }
  );
}
function Tu(e) {
  return !e || Me(e).length === 0;
}
function xS(e, t, n) {
  let o = (i) => {
  };
  function r() {
    const [i, c] = m.useState(t);
    return m.useEffect(() => (o = (l) => c({ ...l }), () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ a.jsx(wS, { snapshot: i, commands: n });
  }
  const s = ze("structure", e, /* @__PURE__ */ a.jsx(r, {}));
  return { setSnapshot: (i) => o(i), destroy: s };
}
function Em(e) {
  return typeof e != "string" || !/^#[\da-f]{6}([\da-f]{2})?$/i.test(e) ? null : e.toLowerCase().replace(/^(#[\da-f]{6})ff$/, "$1");
}
function jS(e) {
  const t = /* @__PURE__ */ new Set(), n = (r) => {
    const s = Em(r);
    s && t.add(s);
  }, o = (r) => {
    if (typeof r == "string" && n(r), r && typeof r == "object" && "stops" in r && Array.isArray(r.stops))
      for (const s of r.stops) n(s?.color);
  };
  o(e.canvas.background);
  for (const { layer: r } of $e(Me(e))) {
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
function SS(e, t) {
  const n = Em(t);
  return n ? [n, ...e.filter((o) => o !== n)].slice(0, 8) : e;
}
let Ic = [], Ra = null, Pm = null;
function Tm(e) {
  Ra !== e && (Ra = e, Pm = null);
}
function kS({ choose: e }) {
  const t = Pm ??= Ra ? jS(Ra) : [];
  return /* @__PURE__ */ a.jsx(pn.Autosize, { mah: 144, children: [["recent", Ic], ["document", t]].map(([n, o]) => o.length > 0 && /* @__PURE__ */ a.jsxs(pe, { gap: 4, mb: 4, "data-swatches": n, children: [
    /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", children: u(n === "recent" ? "paint.recent" : "paint.document") }),
    /* @__PURE__ */ a.jsx(we, { gap: 4, role: "group", "aria-label": u(n === "recent" ? "paint.recent" : "paint.document"), children: o.map((r) => /* @__PURE__ */ a.jsx(
      To,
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
function Ru(e) {
  return typeof e == "string" ? e : JSON.stringify(e, null, 2);
}
function Ma(e) {
  return Array.isArray(e) ? `[${e.map(Ma).join(",")}]` : e && typeof e == "object" ? `{${Object.keys(e).sort().map(
    (t) => `${JSON.stringify(t)}:${Ma(e[t])}`
  ).join(",")}}` : JSON.stringify(e);
}
function Mu(e, t) {
  if (typeof e == "string" && typeof t == "string") {
    const n = (o) => {
      const r = /^#([\da-f]{6})([\da-f]{2})?$/i.exec(o);
      return r ? `${r[1].toLowerCase()}${(r[2] ?? "ff").toLowerCase()}` : o;
    };
    return n(e) === n(t);
  }
  return Ma(e) === Ma(t);
}
function Rm({ id: e, label: t, value: n, className: o, compact: r = !1, disabled: s = !1, onCommit: i, clear: c }) {
  Te();
  const l = typeof n == "string" ? n : "#000000", [d, f] = m.useState(typeof n == "string" ? "solid" : "json"), [p, h] = m.useState(l), [v, g] = m.useState(Ru(n)), [y, w] = m.useState(!1), [x, N] = m.useState(""), [j, k] = m.useState(!1), [T, A] = m.useState(!1), L = m.useRef(n);
  function C(D) {
    let F = D.trim();
    if (!/^#[\da-f]{6}(?:[\da-f]{2})?$/i.test(F)) {
      w(!0);
      return;
    }
    w(!1), typeof L.current == "string" && /^#[\da-f]{6}$/i.test(L.current) && /^#([\da-f]{6})ff$/i.test(F) && (F = F.slice(0, 7)), N(""), !Mu(L.current, F) && (Ic = SS(Ic, F), L.current = F, i(F));
  }
  function I() {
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
    w(!1), !Mu(L.current, F) && (L.current = F, i(F));
  }
  const P = /* @__PURE__ */ a.jsxs(pe, { gap: "xs", className: "paint-input", "data-paint-editor": e, "data-unapplied-paint": y || void 0, children: [
    /* @__PURE__ */ a.jsx(
      So,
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
      /* @__PURE__ */ a.jsxs(we, { align: "end", wrap: "nowrap", gap: "xs", children: [
        /* @__PURE__ */ a.jsx(
          ys,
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
              cn,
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
          te,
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
      T && !s && /* @__PURE__ */ a.jsx(kS, { choose: (D) => {
        h(D), C(D), A(!1);
      } })
    ] }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsx(
        jo,
        {
          id: `${e}-json`,
          classNames: { input: o ? `${o} paint-json` : "paint-json" },
          label: t,
          value: v,
          onChange: (D) => {
            g(D.currentTarget.value), w(D.currentTarget.value !== Ru(L.current));
          },
          minRows: 4,
          autosize: !0,
          disabled: s,
          error: x || void 0,
          "aria-label": t,
          "data-paint-json": e
        }
      ),
      /* @__PURE__ */ a.jsxs(we, { justify: "space-between", align: "center", children: [
        /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", children: u("paint.jsonHint") }),
        /* @__PURE__ */ a.jsxs(we, { gap: "xs", children: [
          /* @__PURE__ */ a.jsx(te, { id: `${e}-apply-json`, type: "button", size: "xs", variant: "light", disabled: s, onClick: I, children: u("paint.applyJson") }),
          c ? /* @__PURE__ */ a.jsx(
            te,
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
  const z = typeof n == "string" ? { backgroundColor: n } : { background: "linear-gradient(135deg, var(--color-accent) 0 50%, var(--color-surface-subtle) 50% 100%)" };
  return /* @__PURE__ */ a.jsxs(
    Rt,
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
        /* @__PURE__ */ a.jsx(Rt.Target, { children: /* @__PURE__ */ a.jsx(
          cn,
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
            "data-unapplied-paint": y || void 0,
            onClick: () => k((D) => !D),
            children: /* @__PURE__ */ a.jsx("span", { className: "paint-swatch", "aria-hidden": "true", style: z })
          }
        ) }),
        /* @__PURE__ */ a.jsx(Rt.Dropdown, { className: "paint-popover", "data-paint-popover": e, children: P })
      ]
    }
  );
}
let CS = 0;
function NS(e, t) {
  return ze(`paint-${++CS}`, e, /* @__PURE__ */ a.jsx(Rm, { ...t }));
}
let Mm = 0;
function Pi(e) {
  return JSON.stringify([e.project, e.document, e.layer]);
}
function Im(e) {
  const t = e.runs.every(Dc) && e.runs.map((n) => n.text).join("") === e.text;
  return { capture: structuredClone(e), rows: e.runs.map((n) => ({ key: ++Mm, raw: structuredClone(n), legacy: !t || !Dc(n) })), error: "", pending: !1 };
}
function Ac(e = "") {
  return { key: ++Mm, raw: { text: e } };
}
function da(e) {
  return !e.legacy && !!e.raw && typeof e.raw == "object" && !Array.isArray(e.raw) && typeof e.raw.text == "string";
}
function Dc(e) {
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
  return !(n != null && !ES(n));
}
function ES(e) {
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
function PS(e, t, n) {
  const o = structuredClone(e);
  return n === void 0 ? delete o[t] : o[t] = structuredClone(n), o;
}
function Ko(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function cc(e, t) {
  return Object.fromEntries(Object.entries(structuredClone(e)).filter(([n]) => !t.includes(n)));
}
function Iu(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  for (const o of e) {
    if (!Ko(o) || typeof o.offset != "number" || !Number.isFinite(o.offset)) continue;
    const r = o.offset;
    t.has(r) && n.add(r), t.set(r, o);
  }
  for (const o of n) t.delete(o);
  return t;
}
function TS(e, t) {
  if (!Ko(e) || !Ko(t) || e.kind !== t.kind || !["linear", "radial"].includes(String(t.kind))) return structuredClone(t);
  const n = t.kind === "radial", o = {
    ...cc(e, n ? ["kind", "center", "radius", "stops"] : ["kind", "angle", "stops"]),
    ...structuredClone(t)
  };
  if (Array.isArray(e.stops) && Array.isArray(t.stops)) {
    const r = Iu(e.stops), s = Iu(t.stops);
    o.stops = t.stops.map((i) => {
      if (!Ko(i) || typeof i.offset != "number" || !s.has(i.offset)) return structuredClone(i);
      const c = r.get(i.offset);
      return { ...c ? cc(c, ["offset", "color", "alpha"]) : {}, ...structuredClone(i) };
    });
  }
  if (n && Ko(e.center)) {
    const r = cc(e.center, ["x", "y"]);
    Ko(t.center) ? o.center = { ...r, ...structuredClone(t.center) } : !Object.hasOwn(t, "center") && Object.keys(r).length && (o.center = { ...r, x: 0.5, y: 0.5 });
  }
  return o;
}
function Lc(e) {
  return JSON.stringify(e.rows.map((t) => t.raw)) !== JSON.stringify(e.capture.runs);
}
function RS(e) {
  if (!Lc(e)) return null;
  const t = e.rows.map((o) => structuredClone(o.raw)), n = { op: "update", id: e.capture.layer, runs: t };
  if (t.length && e.rows.every(da) && t.every(Dc)) {
    const o = t.map((r) => r.text).join("");
    o !== e.capture.text && Object.assign(n, { text: o });
  }
  return n;
}
function MS(e) {
  Te();
  const [, t] = m.useState(0), n = m.useRef(null), o = Pi(e.capture), r = e.drafts.get(o), s = e.disabled || !!r?.pending || !!r?.reconcile, i = () => t((g) => g + 1), c = (g) => requestAnimationFrame(() => {
    (n.current ?? [...document.querySelectorAll("[data-runs-editor]")].find((w) => w.dataset.runsIdentity === o))?.querySelector(g)?.focus();
  }), l = (g) => {
    e.drafts.set(o, g), i();
  }, d = () => {
    l(Im(e.capture)), c("#runs-add");
  }, f = (g, y, w) => {
    if (!r || s) return;
    const x = r.rows[g];
    da(x) && (x.raw = PS(x.raw, y, w), r.error = "", l(r));
  };
  async function p() {
    if (!r || s || !Lc(r)) return;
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
  function v(g, y, w, x, N) {
    const j = g[w], k = j != null, T = `run-${r.rows[y].key}-${w}`, A = `${u("runs.row", { number: y + 1 })}: ${u(x)}`;
    return /* @__PURE__ */ a.jsxs(pe, { gap: 4, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ a.jsx(
        Zo,
        {
          "aria-label": `${A}: ${u("runs.mode")}`,
          label: u(x),
          size: "xs",
          value: k ? "value" : "inherit",
          data: [{ value: "inherit", label: u("runs.inherit") }, { value: "value", label: u("runs.override") }],
          disabled: s,
          onChange: (L) => f(y, w, L === "inherit" ? void 0 : N)
        }
      ),
      w === "fontFamily" ? /* @__PURE__ */ a.jsx(wj, { host: e.fonts, label: A, value: String(k ? j : N), disabled: s || !k, onCommit: (L) => f(y, w, L) }) : w === "fontStyle" ? /* @__PURE__ */ a.jsx(
        Zo,
        {
          id: T,
          "aria-label": A,
          size: "xs",
          value: String(k ? j : N),
          disabled: s || !k,
          data: [{ value: "normal", label: u("runs.normal") }, { value: "italic", label: u("runs.italic") }],
          onChange: (L) => f(y, w, L)
        }
      ) : /* @__PURE__ */ a.jsx(
        Ke,
        {
          id: T,
          "aria-label": A,
          size: "xs",
          type: "number",
          value: String(k ? j : N),
          disabled: s || !k,
          onChange: (L) => {
            const C = L.currentTarget.value;
            f(y, w, C === "" ? "" : Number(C));
          }
        }
      )
    ] }, w);
  }
  return /* @__PURE__ */ a.jsx("div", { ref: n, className: "runs-editor", "data-runs-editor": !0, "data-runs-identity": o, onKeyDown: (g) => g.stopPropagation(), children: /* @__PURE__ */ a.jsxs(pe, { gap: "xs", children: [
    /* @__PURE__ */ a.jsx(X, { fw: 600, children: u("runs.title") }),
    /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", children: u("runs.help") }),
    r ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      r.capture.version !== e.capture.version && /* @__PURE__ */ a.jsx(X, { size: "xs", c: "orange", role: "status", children: u("runs.conflict") }),
      /* @__PURE__ */ a.jsx(ut, { "aria-label": u("runs.title"), style: { tableLayout: "fixed", width: "100%" }, children: /* @__PURE__ */ a.jsx(ut.Tbody, { children: r.rows.map((g, y) => /* @__PURE__ */ a.jsx(ut.Tr, { "data-run-row": g.key, children: /* @__PURE__ */ a.jsx(ut.Td, { style: { padding: "8px 0" }, children: /* @__PURE__ */ a.jsxs(pe, { gap: "xs", children: [
        /* @__PURE__ */ a.jsxs(we, { justify: "space-between", gap: 4, children: [
          /* @__PURE__ */ a.jsx(X, { size: "sm", fw: 600, children: u("runs.row", { number: y + 1 }) }),
          /* @__PURE__ */ a.jsxs(we, { gap: 4, wrap: "wrap", children: [
            [[-1, "runs.up"], [1, "runs.down"]].map(([w, x]) => /* @__PURE__ */ a.jsx(
              te,
              {
                size: "compact-xs",
                variant: "subtle",
                "aria-label": `${u(x)}: ${y + 1}`,
                "data-run-move": w,
                disabled: s || y + w < 0 || y + w >= r.rows.length,
                onClick: () => {
                  [r.rows[y], r.rows[y + w]] = [r.rows[y + w], r.rows[y]], l(r), c(`[data-run-row="${g.key}"] textarea`);
                },
                children: u(x)
              },
              w
            )),
            /* @__PURE__ */ a.jsx(
              te,
              {
                size: "compact-xs",
                variant: "subtle",
                color: "red",
                "aria-label": `${u("runs.delete")}: ${y + 1}`,
                "data-run-delete": !0,
                disabled: s,
                onClick: () => {
                  r.rows.splice(y, 1), l(r), c(r.rows.length ? `[data-run-row="${r.rows[Math.min(y, r.rows.length - 1)].key}"] textarea` : "#runs-add");
                },
                children: u("runs.delete")
              }
            )
          ] })
        ] }),
        da(g) ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx(
            jo,
            {
              "data-run-text": !0,
              "aria-label": `${u("runs.text")}: ${y + 1}`,
              label: u("runs.text"),
              value: g.raw.text,
              autosize: !0,
              minRows: 2,
              disabled: s,
              onChange: (w) => f(y, "text", w.currentTarget.value)
            }
          ),
          /* @__PURE__ */ a.jsxs(Sn, { cols: 2, spacing: "xs", children: [
            v(g.raw, y, "fontFamily", "editor.fontFamily", e.layer.fontFamily),
            v(g.raw, y, "fontSize", "properties.fontSize", e.layer.fontSize),
            v(g.raw, y, "fontWeight", "properties.weight", e.layer.fontWeight ?? 400),
            v(g.raw, y, "fontStyle", "properties.style", e.layer.fontStyle ?? "normal"),
            v(g.raw, y, "letterSpacing", "properties.letterSpacing", e.layer.letterSpacing ?? 0)
          ] }),
          /* @__PURE__ */ a.jsx(
            Zo,
            {
              size: "xs",
              label: u("properties.colour"),
              "aria-label": `${u("runs.fillMode")}: ${y + 1}`,
              "data-run-fill-mode": !0,
              value: Object.hasOwn(g.raw, "color") ? g.raw.color === null ? "none" : "value" : "inherit",
              disabled: s,
              data: [{ value: "inherit", label: u("runs.inherit") }, { value: "none", label: u("runs.noFill") }, { value: "value", label: u("runs.override") }],
              onChange: (w) => f(y, "color", w === "inherit" ? void 0 : w === "none" ? null : e.layer.color ?? "#000000")
            }
          ),
          Object.hasOwn(g.raw, "color") && g.raw.color !== null && /* @__PURE__ */ a.jsx(
            Rm,
            {
              id: `run-${g.key}-paint`,
              label: `${u("properties.colour")}: ${y + 1}`,
              value: g.raw.color,
              disabled: s,
              onCommit: (w) => f(y, "color", TS(r.rows[y].raw.color, w))
            },
            `${g.key}-${typeof g.raw.color}`
          )
        ] }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx(X, { size: "xs", c: "orange", children: u("runs.unsupported") }),
          /* @__PURE__ */ a.jsx(jo, { "aria-label": `${u("runs.raw")}: ${y + 1}`, value: JSON.stringify(g.raw, null, 2), readOnly: !0, autosize: !0, maxRows: 6 })
        ] })
      ] }) }) }, g.key)) }) }),
      /* @__PURE__ */ a.jsxs(we, { gap: "xs", children: [
        /* @__PURE__ */ a.jsx(te, { id: "runs-add", size: "xs", variant: "light", disabled: s, onClick: () => {
          const g = Ac(r.rows.length === 0 && r.capture.runs.length === 0 ? r.capture.text : "");
          r.rows.push(g), l(r), c(`[data-run-row="${g.key}"] textarea`);
        }, children: u("runs.add") }),
        /* @__PURE__ */ a.jsx(te, { id: "runs-clear", size: "xs", variant: "light", disabled: s || !r.rows.length, onClick: () => {
          r.rows = [], l(r), c("#runs-add");
        }, children: u("runs.clear") }),
        r.rows.some((g) => !da(g)) && /* @__PURE__ */ a.jsx(te, { id: "runs-replace", size: "xs", variant: "light", disabled: s, onClick: () => {
          const g = Ac(r.capture.text);
          r.rows = [g], l(r), c(`[data-run-row="${g.key}"] textarea`);
        }, children: u("runs.replace") })
      ] }),
      r.error && /* @__PURE__ */ a.jsx(X, { id: "runs-error", role: "alert", tabIndex: -1, size: "xs", c: "red", children: r.error }),
      (r.error || r.capture.version !== e.capture.version) && /* @__PURE__ */ a.jsx(te, { id: "runs-reload", size: "xs", variant: "light", disabled: r.pending, onClick: () => {
        h();
      }, children: u("runs.reload") }),
      /* @__PURE__ */ a.jsxs(we, { gap: "xs", children: [
        /* @__PURE__ */ a.jsx(te, { id: "runs-apply", size: "xs", disabled: s || !Lc(r), loading: r.pending, onClick: () => {
          p();
        }, children: u("runs.apply") }),
        /* @__PURE__ */ a.jsx(te, { id: "runs-cancel", size: "xs", variant: "default", disabled: r.pending, onClick: () => {
          e.drafts.delete(o), i(), c("#runs-edit");
        }, children: u("runs.cancel") })
      ] })
    ] }) : /* @__PURE__ */ a.jsx(te, { id: "runs-edit", size: "xs", variant: "light", disabled: e.disabled, onClick: d, children: u("runs.edit") })
  ] }) });
}
let IS = 0;
function AS(e, t) {
  return ze(`text-runs-${++IS}`, e, /* @__PURE__ */ a.jsx(MS, { ...t }));
}
function DS({ assets: e, value: t, disabled: n = !1, onChange: o, onUpload: r }) {
  Te();
  const [s, i] = m.useState(null), [c, l] = m.useState(t);
  m.useEffect(() => l(t), [t]);
  const d = e.filter((p) => p.mediaType.startsWith("image/")), f = [
    { value: "", label: u("canvas.backgroundImageNone") },
    ...d.map((p) => ({
      value: p.id,
      label: `${p.path.split("/").at(-1) ?? p.path} (${p.mediaType})`
    }))
  ];
  return /* @__PURE__ */ a.jsxs(pe, { gap: "xs", className: "canvas-image-input", children: [
    /* @__PURE__ */ a.jsx(
      to,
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
      to,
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
    /* @__PURE__ */ a.jsxs(we, { align: "end", gap: "xs", children: [
      /* @__PURE__ */ a.jsx(
        pi,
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
        te,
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
let LS = 0;
function OS(e, t) {
  return ze(
    `canvas-image-${++LS}`,
    e,
    /* @__PURE__ */ a.jsx(DS, { ...t })
  );
}
const $S = [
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
function zS({ value: e, disabled: t, onChange: n }) {
  return Te(), /* @__PURE__ */ a.jsx(
    no.Group,
    {
      id: "canvas-anchor-group",
      name: "canvas-anchor",
      value: e,
      onChange: (o) => n(o),
      children: /* @__PURE__ */ a.jsx(Sn, { cols: 3, className: "canvas-size-anchor-grid", children: $S.map((o) => /* @__PURE__ */ a.jsx(
        no,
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
function FS(e, t, n, o) {
  let r = (c, l) => {
  };
  function s() {
    const [c, l] = m.useState(t), [d, f] = m.useState(n);
    return m.useEffect(() => (r = (p, h) => {
      l(p), f(h);
    }, () => {
      r = () => {
      };
    }), []), /* @__PURE__ */ a.jsx(zS, { value: c, disabled: d, onChange: o });
  }
  const i = ze("canvas-anchor-picker", e, /* @__PURE__ */ a.jsx(s, {}));
  return { setState: (c, l) => r(c, l), destroy: i };
}
function _S(e, t, n, o) {
  const r = o.altKey ? 0.1 : o.shiftKey ? 10 : 1, s = e + Math.trunc(t / 3) * (n.step ?? 1) * r;
  return Math.max(n.min ?? -1 / 0, Math.min(n.max ?? 1 / 0, Number(s.toFixed(6))));
}
function BS(e, t, n, o, r) {
  const s = n.value, i = n.valueAsNumber;
  if (!Number.isFinite(i) || n.disabled || e.button !== 0 || !e.isPrimary) return () => {
  };
  e.preventDefault();
  const c = new AbortController(), l = { signal: c.signal }, d = (h) => {
    c.signal.aborted || (c.abort(), delete t.dataset.scrubbing, t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), !h || !n.isConnected || n.disabled || n.valueAsNumber === i ? n.value = s : r(n.value));
  }, f = () => d(!1), p = (h) => {
    if (h.pointerId !== e.pointerId) return;
    const v = h.clientX - e.clientX;
    n.value = Math.abs(v) < 3 ? s : String(_S(i, v, o, h));
  };
  return t.dataset.scrubbing = "", t.setPointerCapture(e.pointerId), t.addEventListener("pointermove", p, l), t.addEventListener("pointerup", (h) => {
    h.pointerId === e.pointerId && (p(h), d(!0));
  }, l), t.addEventListener("lostpointercapture", f, l), t.addEventListener("pointercancel", f, l), window.addEventListener("blur", f, l), window.addEventListener("keydown", (h) => {
    h.key === "Escape" && (h.preventDefault(), h.stopImmediatePropagation(), f());
  }, { ...l, capture: !0 }), f;
}
const Qo = (e) => typeof e == "function" ? e() : e;
function VS(e) {
  Te();
  const t = Qo(e.label), n = e.title === void 0 ? void 0 : Qo(e.title), o = m.useRef(e.value), r = m.useRef(null), s = m.useRef(null);
  m.useEffect(() => () => s.current?.(), []);
  const i = (l) => {
    l !== o.current && (o.current = l, e.onCommit(l));
  };
  if (e.options)
    return /* @__PURE__ */ a.jsx(
      to,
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
        data: e.options.map((l) => ({ value: l.value, label: Qo(l.label) })),
        classNames: e.className ? { input: e.className } : void 0,
        onChange: (l) => i(l.currentTarget.value)
      }
    );
  if (e.type === "textarea")
    return /* @__PURE__ */ a.jsx(
      jo,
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
        !r.current || !e.scrub || (s.current?.(), s.current = BS(l.nativeEvent, l.currentTarget, r.current, e.scrub, i));
      },
      children: t
    }
  ) : t;
  return /* @__PURE__ */ a.jsx(
    Ke,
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
function HS(e) {
  Te();
  const t = Qo(e.label), n = e.title === void 0 ? void 0 : Qo(e.title), o = /* @__PURE__ */ a.jsx(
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
      leftSection: e.icon ? /* @__PURE__ */ a.jsx("i", { className: `ph ${e.icon}`, "aria-hidden": "true" }) : void 0,
      onClick: e.onClick,
      children: /* @__PURE__ */ a.jsx("span", { className: e.iconOnly ? "sr-only" : "toolbar-label", children: t })
    }
  );
  return e.tooltip ? /* @__PURE__ */ a.jsx(Ro, { label: t, openDelay: 350, position: "bottom", withArrow: !0, children: o }) : o;
}
let Jl = 0;
function qS(e) {
  Te();
  const [t, n] = m.useState(e.checked);
  return m.useEffect(() => {
    n(e.checked);
  }, [e.checked]), /* @__PURE__ */ a.jsx(
    dn,
    {
      id: e.id,
      label: Qo(e.label),
      checked: t,
      disabled: e.disabled,
      classNames: e.className ? { input: e.className } : void 0,
      onChange: (o) => {
        n(o.currentTarget.checked), e.onChange(o.currentTarget.checked);
      }
    }
  );
}
function qr(e, t) {
  return ze(`inspector-checkbox-${++Jl}`, e, /* @__PURE__ */ a.jsx(qS, { ...t }));
}
function vt(e, t) {
  return ze(`inspector-field-${++Jl}`, e, /* @__PURE__ */ a.jsx(VS, { ...t }));
}
function dt(e, t) {
  return ze(`inspector-button-${++Jl}`, e, /* @__PURE__ */ a.jsx(HS, { ...t }));
}
const Au = {
  brightness: "brightness(1.45)",
  contrast: "contrast(2)",
  saturation: "saturate(0.1)",
  blur: "blur(2px)",
  dropShadow: "drop-shadow(3px 4px 2px #172033aa)",
  hueRotate: "hue-rotate(135deg)",
  invert: "invert(1)",
  grain: "none"
};
function Du({ blend: e = "normal", effect: t }) {
  return /* @__PURE__ */ a.jsxs("div", { "aria-hidden": "true", style: {
    width: "100%",
    height: 38,
    position: "relative",
    isolation: "isolate",
    borderRadius: 4,
    background: "linear-gradient(115deg,#273760 0%,#488bc5 52%,#c9e6d7 100%)",
    filter: t && t !== "dropShadow" ? Au[t] : void 0
  }, children: [
    /* @__PURE__ */ a.jsx("div", { style: {
      position: "absolute",
      inset: "10% 18%",
      borderRadius: "100% 20% 85% 20%",
      background: "linear-gradient(135deg,#ffd25c,#dc3952)",
      mixBlendMode: e,
      filter: t === "dropShadow" ? Au.dropShadow : void 0
    } }),
    t === "grain" && /* @__PURE__ */ a.jsx("div", { style: {
      position: "absolute",
      inset: 0,
      background: "radial-gradient(#fff9 15%, transparent 36%) 0 0/3px 3px, radial-gradient(#0008 12%, transparent 35%) 0 0/5px 5px"
    } })
  ] });
}
function WS(e) {
  Te();
  const [t, n] = m.useState(!1), o = u(e.kind === "blend" ? "blend.preview" : "effects.preview");
  return /* @__PURE__ */ a.jsxs(
    Rt,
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
        /* @__PURE__ */ a.jsx(Rt.Target, { children: /* @__PURE__ */ a.jsx(
          te,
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
        /* @__PURE__ */ a.jsx(Rt.Dropdown, { "aria-label": o, children: /* @__PURE__ */ a.jsxs(pn.Autosize, { mah: "min(25rem, 65dvh)", children: [
          e.kind === "effects" && /* @__PURE__ */ a.jsx(X, { size: "xs", c: "dimmed", mb: "xs", children: u("effects.sampleHint") }),
          /* @__PURE__ */ a.jsx(Sn, { cols: 3, spacing: 4, children: (e.kind === "blend" ? jf : Hr).map((r) => {
            const s = e.kind === "blend" ? u(`blend.${r}`) : u(`effects.${r}`);
            return /* @__PURE__ */ a.jsx(
              $t,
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
                children: /* @__PURE__ */ a.jsxs(pe, { gap: 4, children: [
                  e.kind === "blend" ? /* @__PURE__ */ a.jsx(Du, { blend: r }) : /* @__PURE__ */ a.jsx(Du, { effect: r }),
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
let US = 0;
function Am(e, t) {
  const n = document.createElement("div");
  return e.append(n), ze(`appearance-${++US}`, n, /* @__PURE__ */ a.jsx(WS, { ...t }));
}
function KS({ state: e, onClose: t }) {
  return Te(), m.useEffect(() => {
    e.open && document.querySelector("#context-menu button[role=menuitem]:not(:disabled)")?.focus();
  }, [e.open, e.items]), /* @__PURE__ */ a.jsx(
    $t,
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
      children: /* @__PURE__ */ a.jsx(pe, { gap: 4, children: e.items.map((n, o) => n.kind === "separator" ? /* @__PURE__ */ a.jsx(fi, { role: "separator" }, `separator-${o}`) : /* @__PURE__ */ a.jsx(
        te,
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
function GS(e) {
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
    }), []), /* @__PURE__ */ a.jsx(KS, { state: i, onClose: () => o({ ...n, open: !1 }) });
  }
  const s = ze("context-menu", e, /* @__PURE__ */ a.jsx(r, {}));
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
const Hn = 200, Dm = "assemblash-home-v1";
function YS() {
  try {
    const e = JSON.parse(localStorage.getItem(Dm) ?? "null");
    return { sort: e?.sort === "name" ? "name" : "modified", templatesOnly: e?.templatesOnly === !0 };
  } catch {
    return { sort: "modified", templatesOnly: !1 };
  }
}
function Zl(e) {
  return JSON.stringify([e.projects, e.unreadable]);
}
class XS {
  state = {
    visible: !1,
    ...YS(),
    query: "",
    limit: Hn,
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
    const n = t?.projects.some((o) => vc(o) === null);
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
    if (this.scrollTop = 0, this.update({ ...t, limit: Hn }), t.sort !== void 0 || t.templatesOnly !== void 0) {
      const { sort: n, templatesOnly: o } = this.state;
      try {
        localStorage.setItem(Dm, JSON.stringify({ sort: n, templatesOnly: o }));
      } catch {
      }
    }
    this.refresh();
  }
  showMore() {
    this.update({ limit: this.state.limit + Hn }), this.refresh();
  }
  /** Reuse the unfiltered workspace list for the default view. It has one
   * extra row so Show more does not require a separate count request. */
  async refresh(t, n = !1) {
    if (!this.state.visible || n && this.request) return;
    this.request?.abort();
    const o = new AbortController();
    this.request = o, n || this.update({ loading: !0, error: null });
    const { query: r, sort: s, templatesOnly: i, limit: c } = this.state, l = t && !r.trim() && s === "modified" && !i && (c === Hn || t.projects.length < Hn + 1);
    try {
      const d = l ? t : await Ga(r.trim(), c + 1, {
        sort: s,
        templatesOnly: i,
        signal: o.signal
      });
      if (o.signal.aborted) return;
      const f = Zl(d), p = d.projects.length > c;
      if (f === this.key && p === this.state.more && this.state.list?.projects.length === Math.min(c, d.projects.length)) {
        (this.state.loading || this.state.error) && this.update({ loading: !1, error: null });
        return;
      }
      this.key = f;
      const h = d.projects.length > 0 ? d.projects.some((v) => vc(v) === null) : this.state.legacy;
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
class Lm {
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
        const o = Gr(t.source, n.signal).then((r) => {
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
const qe = (e) => /* @__PURE__ */ a.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" });
function JS(e) {
  return e ? e.consent === null ? u("home.ask") : e.consent === "off" ? u("home.off") : e.latest ? e.newer ? u("home.newer", { version: e.latest }) : u("home.current") : u("home.unchecked") : u("home.unavailable");
}
function ZS({ host: e, first: t }) {
  Te();
  const { agents: n, update: o, fontCount: r, defaultPack: s } = Iv(), i = (c) => c === null ? u("home.unavailable") : be(c);
  return /* @__PURE__ */ a.jsxs("aside", { className: "home-workspace", "aria-labelledby": "home-workspace-title", children: [
    /* @__PURE__ */ a.jsx("h2", { id: "home-workspace-title", children: u("home.workspace") }),
    /* @__PURE__ */ a.jsxs("dl", { children: [
      /* @__PURE__ */ a.jsxs("div", { children: [
        /* @__PURE__ */ a.jsxs("dt", { children: [
          qe("robot"),
          u("home.agents")
        ] }),
        /* @__PURE__ */ a.jsx("dd", { id: "home-agents", children: i(n) })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { children: [
        /* @__PURE__ */ a.jsxs("dt", { children: [
          qe("text-aa"),
          u("home.families")
        ] }),
        /* @__PURE__ */ a.jsx("dd", { id: "home-fonts", children: i(r) })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { children: [
        /* @__PURE__ */ a.jsxs("dt", { children: [
          qe("arrows-clockwise"),
          u("home.updates")
        ] }),
        /* @__PURE__ */ a.jsx("dd", { id: "home-updates", children: JS(o) })
      ] })
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "home-connect", children: [
      t && /* @__PURE__ */ a.jsx("p", { children: u("home.mcpHelp") }),
      /* @__PURE__ */ a.jsx(te, { id: "home-copy", type: "button", variant: "default", leftSection: qe("copy"), onClick: e.copyConfig, children: u("home.copy") }),
      /* @__PURE__ */ a.jsx(te, { id: "home-connect", type: "button", variant: "subtle", color: "gray", onClick: e.agents, children: u("home.connect") })
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "home-font-actions", children: [
      r === 0 && s && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx("p", { children: u("fonts.noneInstalled") }),
        /* @__PURE__ */ a.jsx(
          te,
          {
            id: "home-install-default",
            type: "button",
            variant: "default",
            disabled: s.disabled,
            leftSection: qe("download-simple"),
            onClick: () => {
              s.install();
            },
            children: s.installing ? u("fonts.installingDefault") : u("fonts.installDefaultPack")
          }
        ),
        /* @__PURE__ */ a.jsx("small", { className: s.error ? "home-error" : "", children: s.description })
      ] }),
      /* @__PURE__ */ a.jsx(te, { id: "home-manage-fonts", type: "button", color: "gray", variant: "subtle", onClick: e.fonts, children: u("home.manageFonts") })
    ] })
  ] });
}
function QS({ host: e }) {
  return /* @__PURE__ */ a.jsxs("section", { className: "home-start", "aria-labelledby": "home-start-title", children: [
    /* @__PURE__ */ a.jsx("h2", { id: "home-start-title", children: u("home.quickStart") }),
    /* @__PURE__ */ a.jsx("div", { className: "home-presets", children: Tj.map(({ id: t, preset: n, label: o }) => /* @__PURE__ */ a.jsxs(
      ln,
      {
        type: "button",
        className: "home-preset",
        "data-preset": t,
        onClick: () => e.create(n),
        children: [
          /* @__PURE__ */ a.jsx("span", { className: "home-format", "aria-hidden": "true", children: n ? /* @__PURE__ */ a.jsx("span", { style: { aspectRatio: `${n.width} / ${n.height}` } }) : qe("sliders-horizontal") }),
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
const ek = m.memo(function({ project: t, host: n, thumbnails: o, date: r, disambiguate: s }) {
  Te();
  const { id: i, width: c, height: l, layers: d, modifiedMs: f, version: p, documentId: h } = t, v = t.name || i, g = f == null ? null : new Date(f), y = s && v !== i ? `${v} (${i})` : v, w = m.useRef(null), [x, N] = m.useState(!1), [j, k] = m.useState(!1);
  m.useEffect(() => {
    x && k(!0);
  }, [x]);
  const [T, A] = m.useState(!1), L = u("home.actions", { name: y }), C = vc(t);
  m.useLayoutEffect(() => {
    if (w.current && C) return o.watch(w.current, i, C);
  }, [o, C, i, h, p, f, c, l]);
  const I = () => n.duplicate(i, t.name ?? null), P = () => n.export(i), z = () => n.open(i), D = () => n.remove(i, t.name ?? null), F = /* @__PURE__ */ a.jsx(
    cn,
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
      children: qe("dots-three")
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
        /* @__PURE__ */ a.jsxs(ln, { type: "button", className: "home-open", title: y, "aria-label": u("home.open", { name: y }), onClick: z, children: [
          /* @__PURE__ */ a.jsxs("span", { className: "home-preview", children: [
            qe("image-square"),
            /* @__PURE__ */ a.jsx("img", { ref: w, alt: "", decoding: "async" })
          ] }),
          /* @__PURE__ */ a.jsxs("span", { className: "home-caption", children: [
            /* @__PURE__ */ a.jsx("strong", { children: y }),
            /* @__PURE__ */ a.jsxs("span", { className: "home-meta", children: [
              c !== void 0 && l !== void 0 && /* @__PURE__ */ a.jsxs("span", { children: [
                be(c),
                " × ",
                be(l),
                " px"
              ] }),
              /* @__PURE__ */ a.jsx("span", { children: lt("projects.layerCount", d) })
            ] }),
            g && Number.isFinite(g.valueOf()) && /* @__PURE__ */ a.jsx("time", { dateTime: g.toISOString(), children: r.format(g) })
          ] })
        ] }),
        T && /* @__PURE__ */ a.jsx("div", { className: "home-quick", children: /* @__PURE__ */ a.jsx(cn.Group, { "aria-label": L, children: [
          ["open", "folder-open", u("projects.openLabel"), z],
          ["duplicate", "copy", u("home.duplicate"), I],
          ["export", "export", u("export.openButton"), P],
          ["delete", "trash", u("common.delete"), D]
        ].map(([_, V, R, E]) => /* @__PURE__ */ a.jsx(
          cn,
          {
            "data-home-quick": _,
            type: "button",
            tabIndex: -1,
            title: R,
            "aria-label": R,
            variant: "default",
            size: 32,
            onClick: E,
            children: qe(V)
          },
          _
        )) }) }),
        t.isTemplate && /* @__PURE__ */ a.jsx(
          te,
          {
            className: "home-use-template",
            type: "button",
            size: "compact-xs",
            variant: "default",
            onClick: I,
            leftSection: qe("copy"),
            children: u("home.useTemplate")
          }
        ),
        /* @__PURE__ */ a.jsx("div", { className: "home-actions", children: x ? /* @__PURE__ */ a.jsxs(mn, { position: "bottom-end", shadow: "md", opened: j, onChange: k, withinPortal: !0, returnFocus: !0, children: [
          /* @__PURE__ */ a.jsx(mn.Target, { children: F }),
          /* @__PURE__ */ a.jsxs(mn.Dropdown, { children: [
            /* @__PURE__ */ a.jsx(mn.Item, { "data-home-action": "open", leftSection: qe("folder-open"), onClick: z, children: u("projects.openLabel") }),
            /* @__PURE__ */ a.jsx(mn.Item, { "data-home-action": "duplicate", leftSection: qe("copy"), onClick: I, children: u("home.duplicate") }),
            /* @__PURE__ */ a.jsx(mn.Item, { "data-home-action": "rename", leftSection: qe("pencil-simple"), onClick: () => n.rename(i, t.name ?? null), children: u("projects.rename") }),
            /* @__PURE__ */ a.jsx(mn.Item, { "data-home-action": "export", leftSection: qe("export"), onClick: P, children: u("export.openButton") }),
            /* @__PURE__ */ a.jsx(mn.Divider, {}),
            /* @__PURE__ */ a.jsx(mn.Item, { "data-home-action": "delete", leftSection: qe("trash"), color: "red", onClick: D, children: u("common.delete") })
          ] })
        ] }) : F })
      ]
    }
  );
});
function tk({ model: e, host: t, thumbnails: n, root: o }) {
  Te();
  const r = m.useSyncExternalStore(e.subscribe, e.snapshot), { visible: s, query: i, sort: c, templatesOnly: l, list: d, more: f, loading: p, error: h, legacy: v } = r, g = m.useRef(!0), y = kr(), w = m.useMemo(() => new Intl.DateTimeFormat(
    y === "pseudo" ? "en" : y,
    { dateStyle: "medium", timeStyle: "short" }
  ), [y]), x = m.useMemo(() => {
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
        /* @__PURE__ */ a.jsx(pS, {}),
        /* @__PURE__ */ a.jsx(
          te,
          {
            id: "empty-create",
            type: "button",
            className: "button button-primary",
            variant: "filled",
            leftSection: qe("plus"),
            onClick: () => t.create(null),
            children: u("editor.createProject")
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ a.jsx(QS, { host: t }),
    /* @__PURE__ */ a.jsxs("div", { className: "home-columns", children: [
      /* @__PURE__ */ a.jsxs("section", { className: "home-gallery", "aria-labelledby": "home-projects-title", "aria-busy": p, children: [
        /* @__PURE__ */ a.jsxs("div", { className: "home-toolbar", children: [
          /* @__PURE__ */ a.jsx("h2", { id: "home-projects-title", children: u("home.projects") }),
          /* @__PURE__ */ a.jsx(
            Ke,
            {
              id: "home-search",
              type: "search",
              autoComplete: "off",
              leftSection: qe("magnifying-glass"),
              placeholder: u("home.search"),
              "aria-label": u("home.search"),
              value: i,
              onChange: (T) => e.setQuery({ query: T.currentTarget.value })
            }
          ),
          !v && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            /* @__PURE__ */ a.jsx(
              te,
              {
                id: "home-templates",
                type: "button",
                variant: l ? "light" : "default",
                "aria-pressed": l,
                leftSection: qe(l ? "check" : "squares-four"),
                onClick: () => e.setQuery({ templatesOnly: !l }),
                children: u("home.filter")
              }
            ),
            /* @__PURE__ */ a.jsx(
              to,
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
          /* @__PURE__ */ a.jsx(te, { type: "button", variant: "default", onClick: () => {
            e.refresh();
          }, children: u("home.retry") })
        ] }),
        N && /* @__PURE__ */ a.jsxs("div", { className: "home-message", children: [
          qe(k ? "magnifying-glass" : "folder-open"),
          /* @__PURE__ */ a.jsx("p", { children: k ? u("home.noResults") : u("home.empty") }),
          k && /* @__PURE__ */ a.jsx(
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
        /* @__PURE__ */ a.jsxs("div", { className: "home-grid", children: [
          d?.unreadable.map(({ id: T, reason: A }) => /* @__PURE__ */ a.jsxs("article", { className: "home-card home-unreadable", "data-home-unreadable": T, "aria-disabled": "true", children: [
            qe("warning-circle"),
            /* @__PURE__ */ a.jsx("strong", { children: T }),
            /* @__PURE__ */ a.jsx("span", { children: u("projects.unreadable") }),
            /* @__PURE__ */ a.jsx("small", { children: A })
          ] }, T)),
          d?.projects.map((T) => /* @__PURE__ */ a.jsx(
            ek,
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
      /* @__PURE__ */ a.jsx(ZS, { host: t, first: j })
    ] })
  ] });
}
function nk(e) {
  ze("studio-home", e.root, /* @__PURE__ */ a.jsx(tk, { ...e }));
}
function Lu(e, t, n) {
  let o = -1, r = -1;
  for (const s of e) {
    if (s.y >= n) break;
    s.y + s.height <= t || (o < 0 && (o = s.index), r = s.index);
  }
  return o < 0 ? null : { first: o, last: r };
}
function ok(e, t) {
  if (!e.length) return null;
  const n = t.y, o = t.y + t.height, r = Lu(e, n, o), s = (p) => {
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
  const c = e.length - 1, l = e.findIndex((p) => p.y >= o), d = r ? { first: Math.max(0, r.first - 1), last: Math.min(c, r.last + 1) } : l < 0 ? { first: c, last: c } : { first: Math.max(0, l - 1), last: l }, f = Lu(e, n - t.height, o + t.height) ?? d;
  return {
    visible: i,
    near: d,
    mounted: { first: Math.min(d.first, f.first), last: Math.max(d.last, f.last) }
  };
}
function Om(e, t, n) {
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
function rk(e) {
  const { view: t, window: n, density: o } = e, r = e.zoom * o, s = t.y + t.height / 2, i = ({ slot: f }) => Math.max(0, f.y - s, s - f.y - f.height), c = (f, p) => p !== null && f.index >= p.first && f.index <= p.last, l = [...e.pages].sort((f, p) => i(f) - i(p) || f.slot.index - p.slot.index), d = [[], [], [], []];
  for (const f of l) {
    const { slot: p, shown: h } = f, v = c(p, n.visible);
    if (!v && !c(p, n.near)) continue;
    const g = am(f, r), y = { pageId: f.pageId, scale: g, region: null, idle: !v && !e.moving }, w = h.current && h.scale !== null;
    if (e.moving) {
      h.scale === null && d[v ? 0 : 3].push(y);
      continue;
    }
    if (!v) {
      (!w || h.scale !== g) && d[3].push(y);
      continue;
    }
    if (w || d[0].push(y), e.regions && im(g, r)) {
      const x = Om(f, p, t), N = x && lm(f, x, r, Math.round(e.margin * o));
      x && N && !h.sharp(N, x) && d[1].push({ pageId: f.pageId, scale: N.scale, region: N, idle: !1 });
    }
    w && h.scale !== g && d[h.scale < g ? 1 : 2].push(y);
  }
  return d.flat();
}
const sk = 2;
class ak {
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
      if (t.idle ? this.running.size > 0 || !this.quiet() : this.running.size >= sk) break;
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
const Ia = [500, 1e3, 2e3, 4e3, 8e3];
class ik {
  failures = /* @__PURE__ */ new Map();
  /** Records a failed request. Returns the time of the next try, or null for none. */
  failed(t, n, o, r) {
    const s = (this.failures.get(t)?.count ?? 0) + 1;
    return this.failures.set(t, { page: n, count: s, at: o + (Ia[s - 1] ?? 0), final: r }), this.next(t);
  }
  /** When a request can be sent: 0 for one that has not failed, null for never. */
  next(t) {
    const n = this.failures.get(t);
    return n ? n.final || n.count > Ia.length ? null : n.at : 0;
  }
  /** The page came into view: its failed requests can be sent now. A refused one stays refused. */
  seen(t) {
    for (const [n, o] of this.failures) o.page === t && !o.final && this.failures.delete(n);
  }
  clear() {
    this.failures.clear();
  }
}
const ck = 64 * 1024 * 1024;
class lk {
  entries = /* @__PURE__ */ new Map();
  pages = /* @__PURE__ */ new Map();
  limit;
  createUrl;
  revokeUrl;
  total = 0;
  contents = 0;
  constructor(t = {}) {
    this.limit = t.limit ?? ck, this.createUrl = t.createUrl ?? ((n) => URL.createObjectURL(n)), this.revokeUrl = t.revokeUrl ?? ((n) => URL.revokeObjectURL(n));
  }
  get bytes() {
    return this.total;
  }
  get size() {
    return this.entries.size;
  }
  /**
   * States the version that a page has now, and returns its content. With
   * `changed` the content is new although the version can be the same.
   */
  note(t, n, o = !1) {
    const r = this.pages.get(t);
    if (r && r.version === n && !o) return r.content;
    const s = ++this.contents;
    return this.pages.set(t, { version: n, content: s, since: s }), this.drop((i) => i.page === t), s;
  }
  /** The content of a page now, or null for a page that was never noted. */
  content(t) {
    return this.pages.get(t)?.content ?? null;
  }
  /** Whether an image of `content` can still show: no certain change came after it. */
  usable(t, n) {
    const o = this.pages.get(t);
    return o !== void 0 && n >= o.since;
  }
  /** The content of each page that `matches` can have changed, also when its version is the same. */
  doubt(t = () => !0) {
    for (const [n, o] of this.pages) t(n) && (o.content = ++this.contents);
  }
  /** Keeps an image, unless its page certainly has other content now. Returns its URL, or null. */
  put(t, n, o, r) {
    if (!this.usable(t, n)) return null;
    const s = `${t}
${o}`, i = this.entries.get(s);
    if (i && i.content > n) return null;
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
    for (const r of this.entries.values())
      if (r.page === t)
        if (!o || r.content > o.content) o = r;
        else {
          if (r.content < o.content) continue;
          (o.scale < n ? r.scale > o.scale : r.scale >= n && r.scale < o.scale) && (o = r);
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
  drop(t) {
    for (const [n, o] of [...this.entries]) t(o) && this.remove(n, o);
  }
  remove(t, n) {
    this.entries.delete(t), this.total -= n.bytes, this.revokeUrl(n.url);
  }
}
const dk = 132, uk = 96;
function Xs(e, t, n, o) {
  const r = document.createElement("button");
  r.type = "button", r.className = `page-stack-button ${e}`;
  const s = document.createElement("i");
  return s.className = `ph ${t}`, s.setAttribute("aria-hidden", "true"), r.append(s), o && r.append(o), r.addEventListener("click", (i) => {
    i.stopPropagation(), n();
  }), r;
}
function Dr(e, t) {
  e.title !== t && (e.title = t, e.setAttribute("aria-label", t));
}
function Js(e, t, n, o, r) {
  e.style.left = `${t}px`, e.style.top = `${n}px`, o !== void 0 && (e.style.width = `${o}px`), r !== void 0 && (e.style.height = `${r}px`);
}
class Jt {
  constructor(t, n) {
    this.root = t, this.host = n, this.queue = new ak({
      quiet: () => !n.loading() && this.viewNow?.moving === !1,
      onIdle: () => this.drawState()
    }), this.add = Xs("page-add-below", "ph-plus", () => n.addAt(this.layoutNow?.stack.slots.length ?? 0), " ");
  }
  root;
  host;
  store = new lk();
  queue;
  mounted = /* @__PURE__ */ new Map();
  add;
  layoutNow = null;
  viewNow = null;
  retries = new ik();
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
    for (const c of t.pages)
      c.pageId !== t.active && this.store.note(Jt.key(t.project, c.pageId), c.version);
    const o = new Map(t.stack.slots.map((c) => [c.pageId, c]));
    for (const c of [...this.mounted.values()]) {
      const l = o.get(c.pageId);
      !l || c.ghost === null != (c.pageId === t.active) || c.name === null != (t.stack.slots.length === 1) || c.insert === null != (l.index === t.stack.slots.length - 1) ? this.unmount(c) : this.position(c, l);
    }
    Dr(this.add, this.host.text("addTitle", 0));
    const r = this.host.text("add", 0);
    this.add.lastChild.textContent !== r && (this.add.lastChild.textContent = r);
    const s = t.stack.slots[t.stack.slots.length - 1], i = Math.max(140, s?.width ?? t.width);
    Js(this.add, (t.width - i) / 2, t.stack.addY, i);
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
    const r = ok(o, t.rect);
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
      d && !l.inView && this.retries.seen(Jt.key(n.project, l.pageId)), l.inView = d;
    }
    (c || [...this.mounted.values()].some((l) => this.hasActions(l) && !l.actions.parentElement)) && this.order(), this.request(n, t, r);
  }
  /** The stored pixels of a page as it is now: the URL and the scale, or null. */
  held(t, n, o) {
    const r = Jt.key(t, n), s = this.store.best(r, o);
    return s && s.content === this.store.content(r) ? { url: s.url, scale: s.scale } : null;
  }
  /** The content of any page can have changed. The visible pages are asked for again now, the others when they show. */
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
  /** Drops the pixels of a project. */
  forget(t) {
    this.store.forget((n) => n.startsWith(`${t}
`));
  }
  // --- elements ---------------------------------------------------------------
  nodes(t) {
    return [t.name, this.hasActions(t) ? t.actions : null, t.insert, t.ghost].filter((n) => n !== null);
  }
  /** A page too narrow for its label and its buttons shows the label only. */
  hasActions(t) {
    return t.name === null || t.slot.width >= dk;
  }
  mount(t, n) {
    const { pageId: o } = t, r = () => this.mounted.get(o)?.slot.index ?? t.index, s = n.stack.slots.length, i = o === n.active;
    let c = null;
    s > 1 && (c = document.createElement("div"), c.className = i ? "page-name active" : "page-name");
    const l = document.createElement("div");
    l.className = "page-actions";
    const d = Xs("page-duplicate", "ph-copy", () => this.host.duplicate(o)), f = Xs("page-add-after", "ph-plus", () => this.host.addAt(r() + 1));
    l.append(d, f);
    const p = t.index < s - 1 ? Xs("page-insert", "ph-plus", () => this.host.addAt(r() + 1)) : null;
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
      t.name.textContent !== s && (t.name.textContent = s), Js(t.name, n.x, n.y - 34);
    }
    this.hasActions(t) || t.actions.remove(), Dr(t.duplicate, this.host.text("duplicate", r)), Dr(t.addAfter, this.host.text("addAfter", r)), t.actions.style.top = `${n.y - 34}px`, t.actions.style.right = `${o.width - n.x - n.width}px`, t.insert && (Dr(t.insert, this.host.text("insert", r)), Js(t.insert, o.width / 2 - 12, n.y + n.height + 8)), t.ghost && (Dr(t.ghost, this.host.text("show", r)), Js(t.ghost, n.x, n.y, n.width, n.height));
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
      const h = Jt.key(r, f.pageId);
      this.showStored(f, h, n);
      const v = this.store.content(h), g = (y) => y !== null && y.content === v;
      s.push({
        pageId: f.pageId,
        width: p.width,
        height: p.height,
        slot: f.slot,
        shown: {
          scale: f.base?.scale ?? null,
          current: g(f.base),
          sharp: (y, w) => g(f.region) && Math.abs(f.region.scale - y.scale) <= y.scale * 1e-9 && dm(f.region.region, w, p, 0.5 / y.scale)
        }
      }), f.region && !n.moving && !Om(p, f.slot, n.rect) && this.dropRegion(f);
    }
    const c = rk({
      pages: s,
      window: o,
      view: n.rect,
      zoom: n.zoom,
      density: n.density,
      moving: n.moving,
      regions: this.host.regions(),
      margin: uk
    }), l = [], d = Date.now();
    for (const f of c) {
      const p = i.get(f.pageId), h = Jt.key(r, f.pageId), v = this.store.content(h);
      if (v === null) continue;
      const { region: g, scale: y } = f, w = [h, v, y, ...g ? [g.x, g.y, g.w, g.h] : []].join(`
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
              j = await this.host.fetch(r, p, y, g, N);
            } catch (k) {
              if (N.aborted) return;
              const T = this.retries.failed(w, h, Date.now(), this.host.refused(k));
              T !== null && this.lookAgain(T);
              return;
            }
            N.aborted || (g ? await this.showRegion(f.pageId, h, v, g, j, N) : this.store.put(h, v, y, j) !== null && this.arrived(f.pageId, h));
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
    o?.ghost && this.viewNow && this.layoutNow && n === Jt.key(this.layoutNow.project, t) && this.showStored(o, n, this.viewNow);
  }
  /** Shows the best stored image of a page, when it is better than the one that shows. */
  showStored(t, n, o) {
    if (!this.layoutNow.pages.find((p) => p.pageId === t.pageId) || !t.ghost) return;
    const s = o.zoom * o.density, i = this.store.best(n, Math.min(1, s));
    if (!i) return;
    const c = t.base;
    if (c && (c.content > i.content || c.content === i.content && c.scale === i.scale) || c && c.content === i.content && o.moving && c.scale > i.scale || t.loading === i.url) return;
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
const fk = {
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
}, pk = {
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
function hk({ title: e, initiallyOpen: t, bodyElement: n }) {
  Te();
  const o = `section-${e}`, [r, s] = m.useState(() => {
    const l = $r(o);
    return l === "open" || l !== "closed" && t ? e : null;
  }), i = fk[e], c = i ? u(i) : e;
  return /* @__PURE__ */ a.jsx(
    Re,
    {
      value: r,
      onChange: (l) => {
        s(l), jr(o, l ? "open" : "closed");
      },
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "dock-accordion",
      classNames: { item: "dock-section", control: "dock-section-control", panel: "dock-section-panel", content: "dock-section-content" },
      children: /* @__PURE__ */ a.jsxs(Re.Item, { value: e, children: [
        /* @__PURE__ */ a.jsx(Re.Control, { children: /* @__PURE__ */ a.jsxs(we, { gap: "xs", wrap: "nowrap", children: [
          /* @__PURE__ */ a.jsx("span", { className: "dock-section-icon", children: /* @__PURE__ */ a.jsx("i", { className: `ph ${pk[e] ?? "ph-sliders-horizontal"}`, "aria-hidden": "true" }) }),
          /* @__PURE__ */ a.jsx(X, { component: "span", className: "dock-section-heading", children: c })
        ] }) }),
        /* @__PURE__ */ a.jsx(Re.Panel, { children: /* @__PURE__ */ a.jsx("div", { ref: (l) => {
          l && n.parentElement !== l && l.append(n);
        } }) })
      ] })
    }
  );
}
let mk = 0;
function gk(e, t, n) {
  const o = document.createElement("div");
  o.className = "dock-section-host", e.append(o);
  const r = document.createElement("div");
  r.className = "dock-section-body";
  const s = `inspector-section-${++mk}`, i = ze(
    s,
    o,
    /* @__PURE__ */ a.jsx(hk, { title: t, initiallyOpen: n, bodyElement: r })
  );
  return {
    body: r,
    destroy() {
      i(), o.remove();
    }
  };
}
const vk = Ha().catch((e) => ({ error: e })), yk = Sf().catch(() => null), bk = Av();
function Ql(e) {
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
let b = Ql(null);
function ed(e) {
  return {
    state: Ql(e),
    layerQuery: "",
    historySnapshot: null,
    activeDock: "layers",
    templateDraft: null,
    canvasDrafts: /* @__PURE__ */ new Map(),
    thumbnailRevision: 0
  };
}
const re = new Kj(), jt = new Pj(), ur = /* @__PURE__ */ new Map(), kn = [];
let Oc = 0;
jt.onSettled = (e) => {
  !e.ok && !e.superseded && Oc++, kn.push({
    label: e.label,
    ok: e.ok,
    superseded: e.superseded,
    at: performance.now() - e.waitedMs,
    waitedMs: e.waitedMs,
    ranMs: e.ranMs,
    previewSettledAt: null
  }), kn.length > 50 && kn.shift(), zm();
};
function $c(e, t) {
  Fv(e, t);
}
let $m = !1;
jt.onActiveChange = (e, t) => {
  $m = e, !t && (e ? (Dv("info"), $c("ph-circle-notch", "save.working")) : Lv() !== "error" && $c("ph-check-circle", "save.allChangesSaved"));
};
function wk() {
  for (let e = kn.length - 1; e >= 0; e--) {
    const t = kn[e];
    if (t && t.previewSettledAt === null) {
      t.previewSettledAt = performance.now();
      break;
    }
  }
  zm();
}
const xk = new URLSearchParams(window.location.search).has("perf");
window.__assemblashPerf = kn;
function zm() {
  if (!xk) return;
  let e = document.getElementById("assemblash-perf");
  e || (e = document.createElement("div"), e.id = "assemblash-perf", e.setAttribute(
    "style",
    "position:fixed;bottom:8px;left:8px;z-index:9999;font:11px/1.5 ui-monospace,monospace;background:rgba(0,0,0,.82);color:#eee;padding:6px 9px;border-radius:6px;pointer-events:none;white-space:pre"
  ), document.body.append(e));
  const t = kn[kn.length - 1], n = t && t.previewSettledAt !== null ? `${Math.round(t.previewSettledAt - t.at)}ms` : "…";
  e.textContent = t ? `${t.label}: waited ${t.waitedMs}ms, ran ${t.ranMs ?? "–"}ms, settled ${n}
queue ${jt.size}, records ${kn.length}` : "no interactions yet";
}
const td = "#3366cc";
function jk(e) {
  return typeof e == "string" ? e : null;
}
const Fm = "#111111", _m = 2, Sk = ["rect", "ellipse"];
function kk(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.shape;
    if (typeof n == "string") return n;
  }
  return null;
}
function Ou(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
function Ck(e) {
  if (e.type !== "image") return null;
  const t = e.crop;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t, o = n.x, r = n.y, s = n.width, i = n.height;
    if (typeof o == "number" && typeof r == "number" && typeof s == "number" && typeof i == "number")
      return { x: o, y: r, width: s, height: i };
  }
  return null;
}
function Nk(e) {
  return e.type !== "image" && e.type !== "svg" ? null : (b.document?.assets ?? []).find((t) => t.id === e.asset) ?? null;
}
let Nt = null, nd = 0, wt = null, yo = [], en = null, ns = null;
function J(e) {
  const t = document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function $u(e) {
  const t = document.createElement("span");
  return t.dataset.i18n = e, t.textContent = u(e), t;
}
const Ze = Vj(), er = dS(J("command-palette-root"));
let os = "", Qt = null, fr = "layers";
const Ek = xS(J("structure-panel"), {
  document: null,
  selectedIds: [],
  query: os,
  history: Qt,
  dock: fr
}, {
  setQuery(e) {
    os = e, Dt();
  },
  select(e, t) {
    b.selection = t ? b.selection.includes(e) ? b.selection.filter((n) => n !== e) : [...b.selection, e] : [e], Dt(), mt(), ht(), window.matchMedia("(max-width: 720px)").matches && ss()?.type !== "text" && hn(!1);
  },
  toggleVisibility(e) {
    const t = b.document && $e(Me(b.document)).find((n) => n.layer.id === e)?.layer;
    t && he(t.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: e, visible: t.visible === !1 });
  },
  toggleLocked(e) {
    const t = b.document && $e(Me(b.document)).find((n) => n.layer.id === e)?.layer;
    t && he(t.locked ? "unlock layer" : "lock layer", { op: "setLocked", id: e, locked: !t.locked });
  },
  rename(e, t) {
    he("rename layer", { op: "rename", id: e, name: t || void 0 });
  },
  reorder(e, t, n) {
    const o = n.at === "root" ? { at: "root", index: n.index } : { at: "in", parent: n.parent, index: n.index };
    he("reorder layer", { op: "reorder", id: e, to: o });
  },
  groupSelection() {
    b.selection.length < 2 || he("group", { op: "group", ids: [...b.selection] });
  },
  deleteSelection() {
    ds();
  },
  undo() {
    S.undo.click();
  },
  redo() {
    S.redo.click();
  },
  showDock(e) {
    uo(e);
  },
  contextMenu(e, t, n) {
    mt(), ht(), us(t, n);
  }
});
function Bm() {
  return S.canvas.dataset.view !== "moving" && S.canvas.dataset.view !== "loading" && !b.drag && !wt && !b.editingText && !S.overlay.querySelector(".selection-marquee");
}
uy(Bm);
fy(() => jt.active);
const Et = GS(J("context-menu-root")), S = {
  newProject: J("new-project"),
  home: J("home-button"),
  projectAdd: J("project-add"),
  projectMenu: J("project-menu"),
  workspace: J("workspace"),
  renameProject: J("rename-project"),
  duplicateProject: J("duplicate-project"),
  deleteProject: J("delete-project"),
  reload: J("reload"),
  get search() {
    return J("project-search");
  },
  canvasEmpty: J("canvas-empty"),
  canvas: J("canvas"),
  canvasImage: J("canvas-image"),
  overlay: J("overlay"),
  pageStack: J("page-stack"),
  structure: J("structure-panel"),
  layers: J("layers"),
  layerSearch: J("layer-search"),
  inspector: J("inspector"),
  advancedInspector: J("advanced-inspector"),
  propertiesPanel: J("properties-panel"),
  propertiesTab: J("properties-tab"),
  history: J("history"),
  layersTab: J("layers-tab"),
  historyTab: J("history-tab"),
  layersView: J("layers-view"),
  historyView: J("history-view"),
  historyShortcut: J("history-shortcut"),
  statusChromeRoot: J("status-chrome-root"),
  version: J("version"),
  selectTool: J("select-tool"),
  addPanel: J("add-panel"),
  addPanelTitle: J("add-panel-title"),
  addPanelClose: J("add-panel-close"),
  dockToggle: J("dock-toggle"),
  addText: J("add-text"),
  addShape: J("add-shape"),
  addImage: J("add-image"),
  addFonts: J("add-fonts"),
  uploadFeedback: J("upload-feedback"),
  openTemplates: J("open-templates"),
  deleteLayer: J("delete-layer"),
  groupLayers: J("group-layers"),
  undo: J("undo"),
  redo: J("redo"),
  exportButton: J("export"),
  shutdown: J("shutdown"),
  agents: J("agents"),
  positionPopover: J("position-popover"),
  positionClose: J("position-close"),
  positionFields: J("position-fields"),
  contextMenu: J("context-menu"),
  stageViewport: J("stage-viewport"),
  canvasControlsRoot: J("canvas-controls-root"),
  stage: J("stage"),
  zoomOut: J("zoom-out"),
  zoomValue: J("zoom-value"),
  zoomIn: J("zoom-in"),
  zoom100: J("zoom-100"),
  zoomFit: J("zoom-fit"),
  editCanvas: J("edit-canvas"),
  panelsToggle: J("panels-toggle"),
  get templatesPanel() {
    return J("templates");
  },
  templatesToggle: J("templates-toggle"),
  get templatesClose() {
    return J("templates-close");
  },
  settings: J("settings"),
  settingsForm: J("settings-form"),
  settingFollow: J("setting-follow"),
  settingLanguage: J("setting-language"),
  settingsFontsOpen: J("settings-fonts-open"),
  settingUpdateCheck: J("setting-update-check"),
  updateNote: J("update-note"),
  canvasHints: J("canvas-hints")
}, od = sj(J("selection-tools-root"), S.stageViewport, Rs);
Ov(
  S.statusChromeRoot,
  (e) => {
    Gm(e);
  },
  (e) => {
    kf(Um, e), Ef(null);
  }
);
$v(J("agents-indicator-root"));
const io = Jj({
  openProject: (e) => Ba(e),
  search: () => {
    xe("search", async () => {
      await zi(void 0, !0);
    });
  },
  openPageSet: (e) => {
    Ge(), xe("open page set", () => xC(e));
  },
  openChanged: (e) => {
    const t = S.projectMenu.parentElement, n = S.projectMenu.contains(document.activeElement);
    t.toggleAttribute("data-open", e), S.projectAdd.setAttribute("aria-expanded", String(e)), !e && n && S.projectAdd.focus();
  }
}, document.querySelector(".project-combobox"));
S.projectAdd.addEventListener("click", () => io.setOpen());
S.projectMenu.addEventListener("keydown", (e) => {
  e.key !== "Escape" || !S.projectMenu.parentElement.hasAttribute("data-open") || (e.preventDefault(), e.stopPropagation(), io.setOpen(!1), S.projectAdd.focus());
});
S.projectMenu.addEventListener("focusout", (e) => {
  if (!S.projectMenu.parentElement.hasAttribute("data-open")) return;
  const t = e.relatedTarget;
  !(t instanceof Node) || S.projectMenu.contains(t) || S.projectAdd.contains(t) || io.setOpen(!1);
});
const Pk = Aj(), Vm = Oj();
function js(e, t, n, o) {
  Pk.request(e, t, n, o);
}
function ve(e, t = "info") {
  Hv(e, t);
}
const Un = { families: [], faces: [] };
let ua = null;
const Bn = /* @__PURE__ */ new Map();
let zu = "";
async function xe(e, t) {
  await jt.enqueue({ label: e, coalesceKey: null, run: t, onError: (n) => At(e, n) });
}
function qt() {
  return b.project && b.document ? { project: b.project, document: b.document.id } : null;
}
function Ss(e) {
  return b.project === e.project && b.document?.id === e.document;
}
function Ve(e) {
  const t = et.get(e.project);
  return t ? Yv(t, e.document) : so(e.project) === e.document ? e.document : null;
}
function co(e) {
  if (b.document && Ss(e)) return b.document;
  throw new He(b.project === e.project ? "editNotSentPage" : "editNotSent", "edit not sent", null);
}
function ks(e, t) {
  const n = qt();
  n && xe(e, async () => t(n, co(n)));
}
const Tk = {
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
function Cs(e) {
  const t = nm(e);
  if (t) return t;
  const n = Tk[e.code];
  return n ? u(n) : `${e.message} (${e.code})`;
}
function At(e, t) {
  $c("ph-warning-circle", "save.needsAttention"), t instanceof He ? ve(Cs(t), "error") : ve(u("errors.unexpected", { message: String(t) }), "error");
}
J("add-template-section").append(J("templates-mantine-mount"));
const In = tS({
  project: () => b.project,
  document: () => b.document,
  say: ve,
  guard: xe,
  refresh: () => Le()
}), tn = new XS(), Wr = new Lm(S.canvasEmpty), pr = Ej({
  project: () => b.project,
  document: () => b.document,
  say: ve,
  guard: xe,
  refresh: () => Le(),
  fontsChanged: (e) => {
    _v(e.families.length);
    const t = JSON.stringify(e);
    ua !== null && ua !== t && (Wr.invalidate(), wo.invalidate()), ua = t, Un.families = [...e.families], Un.faces = [...e.faces], ht();
  }
}, J("fonts-mantine-mount")), Rk = pr.reload().catch(() => {
  ua = "";
}), Hm = Q0({
  project: () => b.project,
  document: () => b.document,
  pageSet: () => {
    const e = re.active?.group;
    return e ? { set: e.set, count: e.count } : null;
  },
  say: ve,
  guard: xe
}), qm = Mj({
  create: async (e, t, n, o) => {
    let r = !1;
    return await xe("create", async () => {
      jd() && (await Vv(e, t, n, o, e), r = !0, await Bg(e) && ve(u("projects.created", { id: e })));
    }), r;
  }
}), zc = O0({ say: ve });
nk({
  root: S.canvasEmpty,
  model: tn,
  thumbnails: Wr,
  host: {
    create: (e) => qm.open(e),
    open: Ba,
    duplicate: Sd,
    rename: Hg,
    remove: qg,
    export: (e) => {
      xe("export project", async () => {
        await zs(e), re.active?.id === e && b.project === e && b.document && Hm.open();
      });
    },
    fonts: () => {
      xe("fonts", () => Co());
    },
    agents: () => {
      zc.open();
    },
    copyConfig: () => {
      zc.copyConfig();
    }
  }
});
S.agents.addEventListener("click", () => {
  Ze.isOpen() && Ze.close();
}, { capture: !0 });
const Wm = "assemblash-follow-v1";
function rs() {
  return Nf(Wm) !== "off";
}
function Mk(e = "settings-agents") {
  S.settingFollow.checked = rs();
  const t = kr(), n = t === "pseudo" ? "en" : t;
  S.settingLanguage.value = n, Ze.open(e, { follow: rs(), language: n });
}
S.settings.addEventListener("click", () => Mk());
S.settingLanguage.value = kr();
S.settingLanguage.addEventListener("change", () => {
  Yy(S.settingLanguage.value);
});
Ky(() => {
  Ao();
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
  e && (S.canvasImage.alt = u("canvas.previewAlt", { name: e })), b.document && (S.version.textContent = be(Pe(b.document)), ol(
    `${be(Math.round(b.document.canvas.width))} × ${be(Math.round(b.document.canvas.height))}`
  ), yr());
});
S.settingFollow.addEventListener("change", () => {
  kf(Wm, S.settingFollow.checked ? "on" : "off"), S.settingFollow.checked && Gn(!0);
});
S.settingsFontsOpen.addEventListener("click", () => {
  Ze.close(), xe("fonts", () => Co(!0));
});
const Um = "assemblash-update-banner-v1";
async function Km() {
  let e;
  try {
    e = await bf();
  } catch {
    return;
  }
  rd(e);
}
function rd(e) {
  an.status(e), Kv(e), S.settingUpdateCheck.checked = e.consent === "notify", Gv(e.consent === null);
  const t = Nf(Um), n = e.newer && !!e.latest && t !== e.latest;
  Ef(n && e.latest ? {
    version: e.latest,
    text: u("updates.versionAvailable", { latest: e.latest, current: e.current }),
    notesUrl: e.notesUrl ?? null
  } : null);
}
async function Gm(e) {
  try {
    const t = await Bv(e);
    rd(t), ve(t.consent === "notify" ? u("updates.checkOn") : u("updates.checkOff"));
  } catch (t) {
    At(u("updates.saveChoiceFailed"), t), Km();
  }
}
S.settingUpdateCheck.addEventListener("change", () => {
  Gm(S.settingUpdateCheck.checked ? "notify" : "off");
});
S.settingsForm.addEventListener("submit", (e) => {
  e.submitter?.value === "cancel" && Ze.close();
});
function ss() {
  if (!b.document || b.selection.length !== 1) return null;
  const e = b.selection[0];
  return $e(Me(b.document)).find(({ layer: t }) => t.id === e)?.layer ?? null;
}
function Ft() {
  if (!b.document) return [];
  const e = new Set(b.selection);
  return $e(Me(b.document)).map(({ layer: t }) => t).filter((t) => e.has(t.id));
}
function hr(e, t = !1) {
  const n = ba(e);
  if (n && (!t || e.protected || e.readOnly)) return n;
  if (!b.document) return null;
  const o = $e(Me(b.document));
  let r = o.find((s) => s.layer.id === e.id)?.parent;
  for (; r; ) {
    const s = o.find((c) => c.layer.id === r);
    if (!s) break;
    const i = ba(s.layer);
    if (i) return i;
    r = s.parent;
  }
  return null;
}
function Qe(e) {
  return hr(e) === null;
}
function Fc() {
  if (!b.document || b.selection.length === 0) return !1;
  const e = $e(Me(b.document)), t = new Set(b.selection);
  return b.selection.every((n) => {
    const o = e.find((s) => s.layer.id === n);
    if (!o || !Qe(o.layer) || !fd(e, o.parent) || o.layer.transform.width <= 0 || o.layer.transform.height <= 0) return !1;
    let r = o.parent;
    for (; r; ) {
      if (t.has(r)) return !1;
      r = e.find((s) => s.layer.id === r)?.parent ?? null;
    }
    return !0;
  });
}
function Ik(e, t) {
  let n = 0, o = { x: 0, y: 0 };
  const r = () => {
    window.clearTimeout(n), n = 0;
  };
  e.addEventListener("pointerdown", (s) => {
    s.pointerType !== "touch" && s.pointerType !== "pen" || (o = { x: s.clientX, y: s.clientY }, n = window.setTimeout(() => {
      us(o.x, o.y), navigator.vibrate?.(20);
    }, 550));
  }), e.addEventListener("pointermove", (s) => {
    Math.hypot(s.clientX - o.x, s.clientY - o.y) > 8 && r();
  }), e.addEventListener("pointerup", r), e.addEventListener("pointercancel", r);
}
let Fu = null, _c;
const Ym = "assemblash-pan-hint-v1";
function Ak() {
  try {
    return window.sessionStorage.getItem(Ym) !== null;
  } catch {
    return !1;
  }
}
function Dk() {
  window.clearTimeout(_c), S.canvasHints.hidden = !0;
  try {
    window.sessionStorage.setItem(Ym, "panned");
  } catch {
  }
}
function Lk() {
  !b.project || Fu === b.project || Ak() || (Fu = b.project, S.canvasHints.hidden = !1, window.clearTimeout(_c), _c = window.setTimeout(() => {
    S.canvasHints.hidden = !0;
  }, 5e3));
}
let fa = 0;
async function Le(e = null) {
  Ge();
  const t = b.project;
  if (!t) return;
  const n = ++fa, o = await Ns(t, e);
  if (n !== fa || b.project !== t) return;
  const r = await ll(t, o);
  n !== fa || b.project !== t || Ok(t, r);
}
const et = /* @__PURE__ */ new Map(), Bc = /* @__PURE__ */ new Map();
let Xm = 0, as = !1;
function _u(e, t) {
  return JSON.stringify(e?.pages.map((n) => n.pageId === t ? [n.pageId] : [n.pageId, n.width, n.height, n.version]) ?? null);
}
async function Ns(e, t = null) {
  const n = ++Xm, o = await ny(e), r = e === b.project ? b.document?.id ?? null : null, s = _u(et.get(e), r);
  n > (Bc.get(e) ?? 0) && (Bc.set(e, n), et.set(e, o), o && !is.has(e) && is.set(e, o), sl(e, o?.root ?? null));
  const i = et.get(e) ?? null, c = t !== null && i?.pages.some((d) => d.pageId === t), l = oy(i, c ? t : so(e) ?? al(e));
  return e === b.project && (r && hs(e, Ve({ project: e, document: r })), Aa(), Jm(), r && !S.canvas.hidden && !pt && _u(i, r) !== s && yr()), l;
}
const is = /* @__PURE__ */ new Map(), _r = /* @__PURE__ */ new Map();
function Ti(e) {
  Ns(e).then((t) => {
    e === b.project && b.document && t !== so(e) && xe("follow pages", () => Le());
  }).catch((t) => At("pages", t));
}
function Bu(e) {
  _r.set(e, (_r.get(e) ?? 0) + 1), Ns(e).then((t) => {
    const n = et.get(e), o = is.get(e), r = _r.get(e);
    _r.delete(e), n && is.set(e, n), e === b.project && ((!n || !o || r !== 1 || Ay(o, n)) && St.doubt(), b.document && t !== so(e) && xe("follow pages", () => Le()));
  }).catch((t) => At("pages", t));
}
function sd() {
  St.doubt(), b.project && et.get(b.project) && Ti(b.project);
}
function ad(e) {
  St.forget(e), is.delete(e), _r.delete(e), et.delete(e), Bc.set(e, Xm), sl(e, null), hs(e, null);
}
function Ok(e, t) {
  b.document && b.document.id !== t.id && (zk(t.id), re.active && dg(re.active.record), b.drag && za(b.drag), b.drag = null, b.selection = [], Mt());
  const n = Ve({ project: e, document: t.id });
  hs(e, n), al(e) !== n && Xa(e, n), lo(t, !1, !0), Aa();
}
function Jm() {
  if (!b.project) return;
  const e = et.get(b.project);
  e ? (S.undo.disabled = !e.canUndo, S.redo.disabled = !e.canRedo) : Qt && (S.undo.disabled = Qt.position === 0, S.redo.disabled = Qt.position >= Qt.head);
}
function $k(e, t) {
  const n = et.get(e) ?? null;
  et.set(t, n), sl(t, n?.root ?? null), hs(t, so(e)), Xa(t, al(e));
}
function nn() {
  const e = b.project ? et.get(b.project) : null;
  return e ? e.pages.map((t) => t.pageId) : b.document ? [b.document.id] : [];
}
function Cn() {
  return b.project ? so(b.project) ?? et.get(b.project)?.root ?? b.document?.id ?? null : null;
}
function Aa() {
  const e = b.project ? et.get(b.project) ?? null : null, t = b.project ? so(b.project) : null;
  ly({
    index: dy(e, t),
    count: e ? Math.max(e.pages.length, 1) : 1,
    busy: as,
    open: !!(b.project && b.document)
  });
}
function Ri() {
  const e = b.project ? et.get(b.project) : null, t = b.document;
  return e?.pages.some((n) => n.pageId === t?.id) ? e.pages : t ? [{ pageId: t.id, width: t.canvas.width, height: t.canvas.height, version: Pe(t) }] : [];
}
function Zm(e) {
  if (!b.document) return { left: 0, right: 0, top: 0, bottom: 0 };
  const t = window.devicePixelRatio || 1, { extents: n } = cl(Ri(), b.document.id, e, e.scale, t), o = (r) => Math.ceil(r * t - 1e-6) / t;
  return { left: o(n.side), right: o(n.side), top: o(n.top), bottom: o(n.bottom) };
}
function Qm(e, t) {
  return { left: e.left + t.left, right: e.right + t.right, top: e.top + t.top, bottom: e.bottom + t.bottom };
}
function zk(e) {
  const t = Cn();
  if (!b.document || !t || t === e || S.canvas.hidden) return;
  if (un(), Ls(), b.zoom === null || !b.pan || !Ur) {
    b.pan = null;
    return;
  }
  const n = cl(Ri(), t, Ur, Ur.scale, window.devicePixelRatio || 1).slots.find((o) => o.pageId === e);
  n && (b.pan = { x: b.pan.x + n.x, y: b.pan.y + n.y });
}
const St = new Jt(S.pageStack, {
  fetch: (e, t, n, o, r) => Eo(
    rr(e, t.version, n, { pageId: t.pageId, encode: "fast", ...o ? { region: o } : {} }),
    r
  ),
  refused: wa,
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
    xe("show page", () => id(e));
  },
  duplicate: (e) => {
    as || xe("duplicate page", () => tg(e));
  },
  addAt: (e) => {
    as || xe("add page", () => eg(e));
  },
  regions: () => mr,
  loading: () => Ts.pendingKey !== null || vn.pendingKey !== null
});
function Fk(e) {
  const t = b.document;
  if (!b.project || !t) {
    St.layout(null);
    return;
  }
  const n = Ri(), o = cl(n, t.id, e, e.scale, window.devicePixelRatio || 1);
  St.layout({ project: b.project, pages: n, active: t.id, stack: o, width: e.width });
}
function Es(e = pt !== null || Zn !== 0) {
  if (!b.document || S.canvas.hidden || !yn) return;
  const t = pt, n = t ? t.zoom / t.from : 1, o = t ? {
    x: (t.view.left - t.left - t.x) / n,
    y: (t.view.top - t.top - t.y) / n,
    width: t.view.width / n,
    height: t.view.height / n
  } : { x: yn.left - ko.x, y: yn.top - ko.y, width: Hc.width, height: Hc.height };
  St.look({ rect: o, zoom: cd * n, density: window.devicePixelRatio || 1, moving: e });
}
async function eg(e) {
  await Ps(
    { action: "insert", at: e },
    (t) => t.pageIds[0] ?? null,
    (t) => u("pages.added", { index: ng(t, t.pageIds[0]) })
  );
}
async function tg(e) {
  await Ps(
    { action: "duplicate", pageId: e },
    (t) => t.pageIds[0] ?? null,
    (t) => u("pages.duplicated", { index: ng(t, t.pageIds[0]) })
  );
}
async function id(e) {
  if (!b.project) return;
  await Le(e);
  const n = nn();
  ve(u("pages.shown", { index: n.indexOf(Cn() ?? "") + 1, count: n.length }));
}
async function Ps(e, t, n) {
  const o = b.project;
  if (o) {
    as = !0, Aa();
    try {
      const r = await ay(o, e, nn());
      await Le(t(r)), ve(n(r));
    } finally {
      as = !1, Aa();
    }
  }
}
function ng(e, t) {
  return t ? e.pages.indexOf(t) + 1 : 0;
}
const Nn = document.createElement("input");
Nn.type = "file";
Nn.multiple = !0;
Nn.accept = "image/png,image/jpeg,image/webp,image/gif";
Nn.hidden = !0;
document.body.append(Nn);
Nn.addEventListener("change", () => {
  const e = [...Nn.files ?? []];
  Nn.value = "", e.length && ks("add images as pages", async (t) => {
    const n = [];
    for (const r of e) n.push((await Ka(t.project, Ve(t), r)).asset.id);
    const o = nn().indexOf(t.document) + 1;
    await Ps(
      { action: "insertImages", assets: n, at: o },
      (r) => r.pageIds[0] ?? null,
      (r) => lt("pages.imagesAdded", r.pageIds.length)
    );
  });
});
py({
  previous: () => {
    xe("show page", () => Hu(-1));
  },
  next: () => {
    xe("show page", () => Hu(1));
  },
  add: () => {
    xe("add page", () => eg(nn().indexOf(Cn() ?? "") + 1));
  },
  // These three name the page that the person saw, also when the action waits.
  duplicate: () => {
    const e = Cn();
    e && xe("duplicate page", () => tg(e));
  },
  addImages: () => Nn.click(),
  moveUp: () => Vu(-1),
  moveDown: () => Vu(1),
  remove: () => {
    const e = b.project, t = Cn();
    t && xe("remove page", () => _k(e, t));
  }
});
async function _k(e, t) {
  const n = e !== null && e === b.project ? et.get(e) : null, o = nn().indexOf(t);
  if (!n || o < 0 || !window.confirm(u("pages.removeConfirm", { index: o + 1 }))) return;
  const r = t === Cn() ? Dy(n, t) : null;
  await Ps(
    { action: "remove", pageId: t },
    () => r,
    () => u("pages.removed")
  );
}
function Vu(e) {
  const t = Cn();
  t && xe("move page", async () => {
    const n = nn().indexOf(t), o = n + e;
    n < 0 || o < 0 || o >= nn().length || await Ps(
      { action: "move", pageId: t, to: o },
      () => t,
      () => u("pages.moved", { index: o + 1 })
    );
  });
}
async function Hu(e) {
  const t = nn()[nn().indexOf(Cn() ?? "") + e];
  t && await id(t);
}
function lo(e, t = !1, n = !1) {
  const o = t && !b.selection.length && b.document?.id === e.id && JSON.stringify(b.document.canvas) === JSON.stringify(e.canvas) && JSON.stringify(b.document.assets) === JSON.stringify(e.assets), r = b.drag?.mode === "resize" ? b.drag : wt;
  r && (e.id !== b.document?.id || Pe(e) !== r.version) && Ge(), e !== qu && (qu = e, Pn += 1, Af());
  const s = b.document;
  b.document = e, Tm(e);
  const i = s !== e && (!s || Pe(s) !== Pe(e) || JSON.stringify(s) !== JSON.stringify(e));
  b.project && St.store.note(Jt.key(b.project, e.id), Pe(e), i && s?.id === e.id), re.active && i && (re.active.record.thumbnailRevision++, Wt()), Pf(b.project, e), b.selection = b.selection.filter(
    (d) => $e(Me(e)).some(({ layer: f }) => f.id === d)
  ), S.version.textContent = be(Pe(e)), S.canvasEmpty.hidden = !0, S.canvas.hidden = !1, S.canvasControlsRoot.hidden = !1, Gc && (Gc = !1, oo(!0, !1)), Lk(), ol(
    `${be(Math.round(e.canvas.width))} × ${be(Math.round(e.canvas.height))}`
  ), b.slots = e.slots ?? [], en !== null && Pe(e) !== en && Mt();
  const c = `${b.project ?? ""}
${e.canvas.width}
${e.canvas.height}`, l = c !== qc;
  qc = c, qk(e), yr(), dd(), l ? An() : ud(), Dt(), mt(), o || ht(), og(n);
}
function og(e = !1) {
  !e && b.project && et.get(b.project) && Ti(b.project), Bk().catch((t) => At("presets", t)), nC().catch((t) => At("history", t));
}
let Vc = 0;
async function Bk() {
  if (!b.project) return;
  const e = ++Vc, t = await ey(b.project);
  e === Vc && (b.presets = t);
}
const Vk = 110, rg = 96, Hk = 96;
let pt = null, En = 0, Zn = 0, cd = 1, ko = { x: 0, y: 0 }, ld = null, Hc = { width: 0, height: 0 }, Ur = null, yn = null, qc = null;
function Zt() {
  S.canvas.dataset.view = pt !== null || Zn !== 0 ? "moving" : Ts.pendingKey !== null || vn.pendingKey !== null ? "loading" : "settled";
}
function sg() {
  Zt(), St.pump();
}
const Ts = new sm({ onIdle: sg }), vn = new sm({ onIdle: sg });
let Lr = 0, Da = null, Pn = 0, qu = null, mr = !1, Wu = null, Br = null, Tn = null, bo = null, pa = null;
async function ag() {
  await Promise.all([Ts.idle(), vn.idle(), St.idle()]);
}
function qk(e) {
  if (!b.project) return;
  const t = Jt.key(b.project, e.id);
  if (pa === t) return;
  const n = pa !== null;
  if (pa = t, !n) return;
  gr(), La(null), Tn = null;
  const o = St.held(b.project, e.id, Io());
  o && (La(o.url), Tn = { project: b.project, revision: Pn, scale: o.scale });
}
function La(e) {
  const t = S.canvasImage.src;
  e === null ? S.canvasImage.removeAttribute("src") : S.canvasImage.src = e, t.startsWith("blob:") && t !== e && !St.store.owns(t) && URL.revokeObjectURL(t);
}
function dd(e = 0) {
  if (!b.project || !b.document) return;
  const t = b.project, n = Pe(b.document), o = Pn, r = Io(), s = Ri().length > 1 ? Jt.key(t, b.document.id) : null, i = s === null ? null : St.store.content(s);
  Da = r, Lr += 1;
  const c = Lr;
  Ts.request(`${t}
${n}
${r}
${Lr}`, async (l) => {
    let d;
    try {
      d = await Eo(rr(t, n, r, { encode: "fast" }), l);
    } catch (p) {
      if (l.aborted || Tf(p)) return;
      e === 0 && At("preview", p);
      const h = wa(p) ? void 0 : Ia[e];
      if (h === void 0) {
        Lr === c && !wa(p) && (Da = null);
        return;
      }
      window.setTimeout(() => {
        Lr === c && b.project === t && Pn === o && dd(e + 1);
      }, h);
      return;
    }
    const f = b.document;
    l.aborted || b.project !== t || !f || Pn !== o || (La((s !== null && i !== null ? St.store.put(s, i, r, d) : null) ?? URL.createObjectURL(d)), Tn = { project: t, revision: o, scale: r }, !b.drag && (en === null || n >= en) && Mt(), S.canvasImage.dataset.previewName = f.name ?? t, S.canvasImage.alt = u("canvas.previewAlt", { name: f.name ?? t }), bo && !cg() && gr(), lg(), wk());
  }), Zt();
}
function Wk() {
  !b.document || Io() === Da || dd();
}
function Rs() {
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
function Ms(e = Rs()) {
  if (!b.document) return 1;
  const t = Math.max(1, S.stageViewport.clientWidth - e.left - e.right), n = Math.max(1, S.stageViewport.clientHeight - e.top - e.bottom);
  return Math.min(
    t / b.document.canvas.width,
    n / b.document.canvas.height,
    1
  );
}
function Is() {
  return b.zoom ?? Ms();
}
function Io() {
  if (!b.document) return 1;
  const e = Math.max(1, window.devicePixelRatio || 1);
  return am(b.document.canvas, Is() * e);
}
function ig() {
  return cd * (window.devicePixelRatio || 1);
}
function cg() {
  return !mr || !b.document || S.canvas.hidden ? !1 : im(Io(), ig());
}
function gr() {
  const e = bo;
  bo = null, e && (e.image.remove(), URL.revokeObjectURL(e.url));
}
function lg() {
  const e = bo;
  if (!e) return;
  const t = b.document !== null && e.project === b.project && e.revision === Pn, n = Tn !== null && Tn.project === e.project && Tn.revision === e.revision;
  e.image.hidden = !(t || n);
}
function Uu() {
  mr && (mr = !1, console.warn("the engine does not render preview regions; the editor shows the whole-canvas preview only"), gr());
}
function ud() {
  if (!b.project || !b.document || S.canvas.hidden || !cg()) {
    vn.cancel();
    const f = b.document ? Io() : 0;
    (!mr || !b.document || S.canvas.hidden || Tn !== null && Tn.scale >= f) && gr(), Zt();
    return;
  }
  const e = b.project, t = { width: b.document.canvas.width, height: b.document.canvas.height }, n = Pe(b.document), o = Pn, r = window.devicePixelRatio || 1, s = ig(), i = cm(t, md(S.canvas), vr()), c = i && lm(t, i, s, Math.round(Hk * r));
  if (!i || !c) {
    vn.cancel(), gr(), Zt();
    return;
  }
  const l = bo;
  if (l && l.project === e && l.revision === o && Math.abs(l.region.scale - c.scale) <= c.scale * 1e-9 && dm(l.region, i, t, 0.5 / c.scale)) {
    vn.cancel(), Zt();
    return;
  }
  const d = [e, o, c.scale, c.x, c.y, c.w, c.h].join(`
`);
  if (d === Wu) {
    vn.cancel(), Zt();
    return;
  }
  vn.request(d, async (f) => {
    let p;
    try {
      const x = await Eo(
        rr(e, n, c.scale, { region: c, encode: "fast" }),
        f
      ), N = hj(new Uint8Array(await x.slice(0, 24).arrayBuffer()));
      if (N && !bu(N, c.pixels)) {
        Uu();
        return;
      }
      p = URL.createObjectURL(x);
    } catch (x) {
      if (f.aborted || Tf(x)) return;
      x instanceof He && x.code === "previewTooLarge" ? Wu = d : wa(x) ? At("preview", x) : Uk(d, x);
      return;
    }
    const h = document.createElement("img");
    h.id = "canvas-region", h.alt = "", h.draggable = !1, h.src = p;
    const v = await h.decode().then(() => !0, () => !1), g = f.aborted || b.project !== e || !b.document || Pn !== o, y = v && bu({ width: h.naturalWidth, height: h.naturalHeight }, c.pixels);
    if (v && !y && Uu(), g || !y) {
      URL.revokeObjectURL(p);
      return;
    }
    h.style.left = `${c.x / t.width * 100}%`, h.style.top = `${c.y / t.height * 100}%`, h.style.width = `${c.w / t.width * 100}%`, h.style.height = `${c.h / t.height * 100}%`, h.dataset.version = String(n), h.dataset.scale = String(c.scale), h.dataset.region = [c.x, c.y, c.w, c.h].join(",");
    const w = bo;
    bo = { project: e, revision: o, region: c, url: p, image: h }, Br = null, lg(), S.canvasImage.after(h), w && (w.image.remove(), URL.revokeObjectURL(w.url));
  }), Zt();
}
function Uk(e, t) {
  const n = { key: e, count: Br?.key === e ? Br.count + 1 : 1 };
  n.count === 1 && At("preview", t);
  const o = Ia[n.count - 1];
  Br = o === void 0 ? null : n, o !== void 0 && window.setTimeout(() => {
    Br === n && Zn === 0 && ud();
  }, o);
}
function Kk() {
  b.document && cm(b.document.canvas, md(S.canvas), vr()) && Wk(), ud();
}
function Dt() {
  Ek.setSnapshot({
    document: b.document,
    selectedIds: b.selection,
    query: os,
    history: Qt,
    dock: fr,
    thumbnails: Gk()
  });
}
let Ku = null, Gu = null;
function Gk() {
  return b.project !== Ku && (Ku = b.project, hy(b.project)), !b.project || !b.document || (b.document !== Gu && (Gu = b.document, Af()), $e(Me(b.document)).length > my) ? null : {
    project: b.project,
    version: Pe(b.document),
    canvas: { width: b.document.canvas.width, height: b.document.canvas.height }
  };
}
function cs(e, t) {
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
function fd(e, t) {
  let n = t;
  for (; n; ) {
    const o = e.find((r) => r.layer.id === n);
    if (!o || o.layer.transform.flipHorizontal || o.layer.transform.flipVertical) return null;
    n = o.parent;
  }
  return cs(e, t);
}
function mt() {
  if (od.reposition(), S.overlay.replaceChildren(), !b.document) return;
  const { width: e, height: t } = b.document.canvas, n = $e(Me(b.document)), o = n.flatMap(({ layer: l, parent: d }) => {
    const f = fd(n, d);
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
      f.shiftKey || f.ctrlKey || f.metaKey ? b.selection = b.selection.includes(l.layer.id) ? b.selection.filter((p) => p !== l.layer.id) : [...b.selection, l.layer.id] : b.selection.includes(l.layer.id) || (b.selection = [l.layer.id]), Dt(), ht(), mt();
    }), d.addEventListener("dblclick", (f) => {
      f.stopPropagation(), l.layer.type === "text" && br(l.layer);
    }), d.addEventListener("contextmenu", (f) => {
      f.preventDefault(), b.selection.includes(l.layer.id) || (b.selection = [l.layer.id]), Dt(), ht(), mt(), us(f.clientX, f.clientY);
    }), Ik(d), S.overlay.append(d);
  }
  const r = o.filter(({ layer: l }) => b.selection.includes(l.id));
  if (r.length === 0) return;
  mg(r.map(({ layer: l }) => l.id));
  const s = r.length === 1 ? {
    x: r[0].x,
    y: r[0].y,
    width: r[0].width,
    height: r[0].height
  } : Gl(r.map((l) => ({
    x: l.x,
    y: l.y,
    width: l.width,
    height: l.height,
    rotation: l.layer.transform.rotation ?? 0
  }))), i = document.createElement("div");
  if (i.className = "handle-box", i.style.left = `${s.x / e * 100}%`, i.style.top = `${s.y / t * 100}%`, i.style.width = `${s.width / e * 100}%`, i.style.height = `${s.height / t * 100}%`, i.style.transformOrigin = "center", r.length === 1 && (i.style.transform = `rotate(${r[0]?.layer.transform.rotation ?? 0}deg)`), i.dataset.ids = b.selection.join(","), i.addEventListener("contextmenu", (l) => {
    l.preventDefault(), l.stopPropagation(), us(l.clientX, l.clientY);
  }), r.every(({ layer: l }) => Qe(l))) {
    i.addEventListener("pointerdown", (d) => dc(d, r, s, "move")), i.addEventListener("dblclick", (d) => {
      d.stopPropagation();
      const f = r.length === 1 && r[0]?.layer.type === "text" ? r[0].layer : null;
      f && br(f);
    }), Fc() || (i.title = u("canvas.resizeUnavailable"));
    for (const d of Fc() ? ["nw", "n", "ne", "e", "se", "s", "sw", "w"] : []) {
      const f = document.createElement("button");
      f.type = "button", f.className = `resize-handle handle-${d}`, f.dataset.handle = d, f.dataset.resizeHandle = d, f.setAttribute("aria-label", u("canvas.resizeHandle", { handle: d })), f.title = u("canvas.resizeHelp"), f.setAttribute("aria-description", f.title), f.dataset.i18nAttr = "title:canvas.resizeHelp;aria-description:canvas.resizeHelp", f.addEventListener("pointerdown", (p) => {
        p.stopPropagation(), dc(p, r, s, "resize", d);
      }), i.append(f);
    }
    const l = document.createElement("button");
    l.type = "button", l.className = "rotation-handle", l.setAttribute("aria-label", u("canvas.rotateSelection")), l.dataset.i18nAttr = "aria-label:canvas.rotateSelection", l.innerHTML = '<i class="ph ph-arrow-clockwise" aria-hidden="true"></i>', l.addEventListener("pointerdown", (d) => {
      d.stopPropagation(), dc(d, r, s, "rotate");
    }), i.append(l);
  } else
    i.classList.add("guarded"), i.title = r.map(({ layer: l }) => hr(l)).filter(Boolean).join("; ");
  S.overlay.append(i);
}
let Oa = null;
function dg(e) {
  if (!b.document) return;
  const t = Oa?.();
  t ? e.canvasDrafts.set(b.document.id, t) : e.canvasDrafts.delete(b.document.id);
}
function Yk(e) {
  const t = qt();
  if (!b.document || !t) return;
  const n = b.document.canvas, o = re.active?.record.canvasDrafts.get(t.document), r = document.createElement("form");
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
  ke.push(vt(s, {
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
  })), ke.push(vt(i, {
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
  let g = o?.background ?? n.background ?? "#ffffff", y = n.backgroundImage ?? null, w = o?.transparent ?? n.background == null, x = o?.anchor ?? "top-left";
  Oa = () => c && l && d && !d.disabled ? { width: c.value, height: l.value, background: g, transparent: w, anchor: x } : void 0, ha(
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
  let j = qr(f, N());
  ke.push(() => j());
  function k() {
    pl(() => {
      j(), j = qr(f, N());
    });
  }
  const T = FS(p, x, !0, (C) => {
    x = C, L();
  });
  ke.push(T.destroy), ke.push(OS(r.querySelector("#canvas-background-image-mount"), {
    assets: b.document.assets ?? [],
    value: y,
    onChange(C) {
      y = C, he(C ? "set canvas background image" : "clear canvas background image", C ? { op: "updateCanvas", backgroundImage: C } : { op: "updateCanvas", clearBackgroundImage: !0 }, void 0, t);
    },
    onUpload(C) {
      xe("upload canvas background image", async () => {
        co(t);
        const I = await Ka(t.project, Ve(t), C), P = {
          op: "updateCanvas",
          backgroundImage: { asset: I.asset.id, fit: y?.fit ?? "fill" }
        }, z = await ro(t.project, Ve(t), P, I.version);
        ve(u("status.editDone", { version: z.version })), z.document ? lo(z.document) : await Le();
      });
    }
  })), ke.push(dt(v, {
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
      h.disabled = !A(), T.setState(x, !A()), d.disabled = !A() && Yu(w ? null : g, n.background ?? null);
    }
  }
  r.addEventListener("input", L), r.addEventListener("change", L), r.addEventListener("submit", (C) => {
    if (C.preventDefault(), L(), !d || d.disabled || !r.reportValidity() || !c || !l) return;
    const I = w ? null : g, P = {
      op: "updateCanvas",
      ...A() ? { width: Number(c.value), height: Number(l.value), anchor: x } : {},
      ...Yu(I, n.background ?? null) ? {} : { background: I }
    }, z = re.active?.record.canvasDrafts, D = Oa?.();
    d.disabled = !0, z?.delete(t.document), he("update canvas", P, () => {
      D && !Ss(t) && z?.set(t.document, D);
    }, t);
  }), L(), e.append(r);
}
function ls(e, t) {
  const n = gk(
    e,
    t,
    !["Clip and mirror", "Appearance", "Effects", "Presets", "Slots"].includes(t)
  );
  return fg.push(n.destroy), n.body;
}
const ug = [], ke = [], fg = [];
let Kn = 0;
function ha(e, t, n, o, r, s, i, c, l = !1) {
  ke.push(NS(e, { id: t, label: n, value: o, disabled: r, onCommit: s, className: i, clear: c, compact: l }));
}
function Yu(e, t) {
  return JSON.stringify(e) === JSON.stringify(t);
}
function Xu(e, t) {
  const n = kj({ store: () => Un }, (o) => {
    he("change font", { op: "update", id: e.id, fontFamily: o });
  });
  return ug.push(n), n.setFamily(e.fontFamily), n.setDisabled(t), n;
}
let Ju = "";
function Xk(e) {
  const t = e.map((n) => n.id).join(",");
  t !== Ju && e.length === 1 && e[0]?.type === "text" && (uo("properties"), window.matchMedia("(max-width: 720px)").matches && !tr() && hn(!0)), Ju = t;
}
function ht() {
  pl(Jk);
}
function Jk() {
  Oa = null;
  for (const P of ug.splice(0)) P.destroy();
  for (const P of ke.splice(0)) P();
  for (const P of fg.splice(0)) P();
  Tc(S.inspector), Tc(S.advancedInspector), S.inspector.replaceChildren(), S.advancedInspector.replaceChildren();
  let e = S.advancedInspector;
  const t = (P) => (e = ls(S.advancedInspector, P), e), n = Ft(), o = n.length === 1 ? n[0] ?? null : null;
  Xk(n);
  const r = n.map((P) => P.id).join(",");
  if (r !== zu && (Bn.clear(), zu = r), S.deleteLayer.disabled = n.length === 0 || n.some((P) => !Qe(P)), S.groupLayers.disabled = n.length < 2 || n.some((P) => !Qe(P)), yd(n), S.inspector.hidden = n.length === 0, od.set(n.length ? bd(n) : [], n.some((P) => !!P.protected)), n.length === 0) {
    const P = document.createElement("p");
    if (P.className = "empty-panel-copy", P.dataset.i18n = b.document ? "editor.setCanvasHint" : "editor.openProjectHint", P.textContent = u(b.document ? "editor.setCanvasHint" : "editor.openProjectHint"), e.append(P), b.document) {
      const z = ls(S.advancedInspector, "Canvas");
      Yk(z);
    }
    return;
  }
  const s = n.some((P) => !Qe(P));
  let i = 0;
  const c = (P, z, D, F = s, _ = "toolbar-action", V, R = !1) => {
    const E = document.createElement("span");
    return E.className = "inspector-button-host", E.style.display = "contents", ke.push(dt(E, {
      id: `inspector-action-${++i}`,
      label: () => u(P),
      icon: z,
      className: _,
      iconOnly: R,
      tooltip: !0,
      disabled: F,
      onMount(M) {
        V?.(M);
      },
      onClick: D
    })), E;
  };
  if (o?.type === "text") {
    const P = document.createElement("label");
    P.className = "toolbar-field toolbar-font", P.append($u("editor.fontFamily")), P.firstElementChild?.classList.add("sr-only");
    const z = Xu(o, s);
    P.append(z.root), S.inspector.append(P);
    const D = document.createElement("span");
    D.className = "toolbar-field toolbar-number", ke.push(vt(D, {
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
        he("change font size", {
          op: "update",
          id: o.id,
          fontSize: Number(V)
        });
      }
    })), S.inspector.append(D);
    const F = document.createElement("div");
    F.className = "toolbar-paint", ha(
      F,
      "text-color",
      u("editor.textColour"),
      o.color ?? "#000000",
      s,
      (V) => {
        he("change colour", { op: "update", id: o.id, color: V });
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
      }[V], M = c(E, R, () => {
        he(`align text ${V}`, { op: "update", id: o.id, align: V });
      }, s, "icon-button toolbar-icon", ($) => {
        const H = (o.align ?? "left") === V;
        $.dataset.textAlign = V, $.classList.toggle("selected", H), $.setAttribute("aria-pressed", String(H));
      }, !0);
      S.inspector.append(M);
    }
    const _ = document.createElement("span");
    _.className = "toolbar-divider", S.inspector.append(_);
  } else {
    const P = document.createElement("span");
    P.className = "selection-label", n.length === 1 ? P.textContent = o?.type ?? u("editor.layerGeneric") : (P.dataset.i18nCount = "editor.layerCount", P.dataset.count = String(n.length), P.textContent = lt("editor.layerCount", n.length)), S.inspector.append(P);
  }
  const l = n.map((P) => P.id);
  if (S.inspector.append(
    c("editor.centreHorizontally", "ph-align-center-horizontal", () => {
      he("centre horizontally", { op: "centerOnCanvas", ids: l, axis: "horizontal" });
    }, s, "toolbar-action toolbar-compact"),
    c("editor.centreVertically", "ph-align-center-vertical", () => {
      he("centre vertically", { op: "centerOnCanvas", ids: l, axis: "vertical" });
    }, s, "toolbar-action toolbar-compact"),
    c("position.title", "ph-bounding-box", () => Dn(), !1, "toolbar-action position-button")
  ), l.length > 1 && S.inspector.append(c("layers.groupButton", "ph-stack", () => {
    he("group", { op: "group", ids: l });
  })), S.inspector.append(c("editor.duplicate", "ph-copy", () => {
    xt("duplicate", l.map((P) => ({ op: "duplicate", id: P })));
  })), !o) {
    const P = document.createElement("p");
    P.className = "empty-panel-copy";
    const z = n.filter((F) => F.type === "text"), D = z.length > 1 && new Set(z.map((F) => F.fontFamily)).size > 1;
    P.dataset.i18n = D ? "properties.mixedFonts" : "editor.selectionCountHint", P.textContent = D ? u("properties.mixedFonts") : u("editor.selectionCountHint", { count: n.length }), e.append(P);
    return;
  }
  const d = hr(o);
  if (d) {
    const P = document.createElement("p");
    P.className = "guarded-note", P.textContent = d, e.append(P);
  }
  const f = (P, z, D, F = "number", _, V, R = !1) => {
    const E = document.createElement("div");
    E.className = "field", ke.push(vt(E, {
      id: V ?? `field-${P.replaceAll(".", "-")}`,
      label: () => u(P),
      value: z,
      type: F,
      className: V,
      disabled: d !== null || R,
      list: _,
      scrub: P === "properties.fontSize" ? { min: 1 } : P === "properties.cornerRadius" || P === "properties.clipRadius" ? { min: 0 } : void 0,
      onCommit(M) {
        if (M === z) return;
        const $ = D(M);
        $ && he(`change ${u(P)}`, $);
      }
    })), e.append(E);
  }, p = (P, z, D, F, _, V = !1) => {
    const R = document.createElement("div");
    R.className = "field", ke.push(vt(R, {
      id: z,
      label: () => u(P),
      value: D,
      className: z,
      disabled: d !== null || V,
      options: F,
      onCommit: _
    })), e.append(R);
  }, h = (P, z, D, F, _) => {
    const V = document.createElement("div");
    V.className = "field paint-field", ha(
      V,
      z,
      u(P),
      D,
      d !== null,
      (R) => {
        he(`change ${u(P)}`, F(R));
      },
      z,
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
    P.style.display = "contents", ke.push(dt(P, {
      id: "edit-layer-text",
      label: () => u("canvas.editText"),
      icon: "ph-pencil-simple",
      className: "wide-action edit-text-button",
      disabled: d !== null,
      onClick: () => br(o)
    })), e.append(P);
    const z = Un.families.includes(o.fontFamily), D = document.createElement("div");
    D.className = "current-font-summary";
    const F = document.createElement("strong");
    F.className = "current-font-family", F.textContent = o.fontFamily;
    const _ = document.createElement("span");
    if (_.className = "current-font-face", _.textContent = `${o.fontWeight ?? 400} · ${o.fontStyle ?? "normal"} · ${o.fontSize} px`, D.append(F, _), z) {
      const O = document.createElement("span");
      O.className = "current-font-specimen";
      const Y = Un.faces.find(
        (Q) => Q.family === o.fontFamily && Q.weight === (o.fontWeight ?? 400) && Q.style === (o.fontStyle ?? "normal")
      );
      if (Y)
        fm(O, Y);
      else {
        const Q = document.createElement("span");
        Q.className = "font-specimen-status", Q.textContent = u("fonts.previewUnavailable"), O.append(Q);
      }
      D.append(O);
    } else {
      const O = document.createElement("p");
      O.className = "current-font-status", O.dataset.i18n = "properties.fontMissing", O.textContent = u("properties.fontMissing");
      const Y = document.createElement("span");
      Y.style.display = "contents", ke.push(dt(Y, {
        id: "install-fonts",
        label: () => u("fonts.installFonts"),
        className: "small",
        onClick: () => {
          xe("fonts", () => Co(!0));
        }
      })), D.append(O, Y);
    }
    e.append(D);
    const V = document.createElement("label");
    V.className = "field", V.append($u("properties.font"));
    const R = Xu(o, d !== null);
    V.append(R.root), e.append(V), f("properties.fontSize", String(o.fontSize), (O) => ({ op: "update", id: o.id, fontSize: Number(O) })), f("properties.lineHeight", String(o.lineHeight ?? 1.2), (O) => ({ op: "update", id: o.id, lineHeight: Number(O) })), f("properties.paragraphSpacing", String(o.paragraphSpacing ?? 0), (O) => ({ op: "update", id: o.id, paragraphSpacing: Number(O) }));
    const E = pm(o.fontFamily, Un.faces);
    if (E.length) {
      const O = o.fontWeight ?? 400, Y = o.fontStyle ?? "normal", Q = [.../* @__PURE__ */ new Set([
        ...E.filter((ae) => ae.style === Y).map((ae) => ae.weight),
        O
      ])].sort((ae, ie) => ae - ie);
      p(
        "properties.weight",
        "font-weight",
        String(O),
        Q.map((ae) => ({ value: String(ae), label: String(ae) })),
        (ae) => {
          he("change Weight", { op: "update", id: o.id, fontWeight: Number(ae) });
        }
      );
    } else
      f("properties.weight", String(o.fontWeight ?? 400), (O) => ({ op: "update", id: o.id, fontWeight: Number(O) }));
    f("properties.letterSpacing", String(o.letterSpacing ?? 0), (O) => ({ op: "update", id: o.id, letterSpacing: Number(O) }));
    const M = o.fontStyle ?? "normal", $ = o.fontWeight ?? 400, H = E.filter((O) => O.weight === $).map((O) => O.style === "oblique" ? "italic" : O.style), K = E.length ? [.../* @__PURE__ */ new Set([...H, M])] : [M];
    if (p(
      "properties.style",
      "font-style",
      o.fontStyle ?? "normal",
      K.map((O) => ({ value: O, label: O })),
      (O) => {
        he("change font style", { op: "update", id: o.id, fontStyle: O });
      }
    ), p(
      "properties.verticalAlign",
      "vertical-align",
      o.verticalAlign ?? "top",
      ["top", "middle", "bottom"].map((O) => ({ value: O, label: O })),
      (O) => {
        he("change vertical align", { op: "update", id: o.id, verticalAlign: O });
      }
    ), h(
      "properties.colour",
      "text-fill",
      o.color ?? "#000000",
      (O) => ({ op: "update", id: o.id, color: O })
    ), h(
      "properties.strokeColour",
      "text-stroke",
      o.stroke?.color ?? "#000000",
      (O) => ({ op: "update", id: o.id, stroke: { color: O, width: o.stroke?.width ?? 1 } }),
      { className: "text-stroke-none", disabled: !o.stroke, onClear: () => {
        he("clear text stroke", { op: "update", id: o.id, stroke: null });
      } }
    ), f("properties.strokeWidth", String(o.stroke?.width ?? 1), (O) => ({ op: "update", id: o.id, stroke: { color: o.stroke?.color ?? "#000000", width: Number(O) } })), b.project && b.document) {
      const O = ef(b.project, b.document, o), Y = document.createElement("div");
      e.append(Y), ke.push(AS(Y, {
        capture: O,
        layer: o,
        drafts: ur,
        disabled: d !== null,
        fonts: { store: () => Un },
        submit: aC,
        reload: async () => {
          const Q = await jt.outcome("reload runs", async () => {
            if (b.project !== O.project || b.document?.id !== O.document) throw new Error(u("runs.notSent"));
            const ae = await nl(O.project, Ve(O));
            if (b.project !== O.project || b.document?.id !== O.document) throw new Error(u("runs.notSent"));
            const ie = $e(Me(ae)).find((ce) => ce.layer.id === O.layer)?.layer;
            if (!ie || ie.type !== "text") throw new Error(u("runs.notSent"));
            ur.set(Pi(O), Im(ef(O.project, ae, ie))), lo(ae);
          });
          return Q.status === "refused" ? String(Q.error) : null;
        }
      }));
    }
  }
  t("Transform");
  const v = document.createElement("div");
  v.className = "property-grid";
  const g = (P, z, D) => {
    const F = `transform-${P.split(".").at(-1)}`, _ = document.createElement("div");
    _.className = "field", ke.push(vt(_, {
      id: F,
      label: () => u(P),
      value: z,
      type: "number",
      scrub: P === "properties.opacity" ? { min: 0, max: 1, step: 0.01 } : P === "properties.width" || P === "properties.height" ? { min: 1 } : {},
      className: F,
      disabled: d !== null,
      onCommit(V) {
        const R = D(V);
        R && he(`change ${u(P)}`, R);
      }
    })), v.append(_);
  }, y = o.transform;
  if (g("properties.x", String(y.x), (P) => Zu(o, Number(P), y.y)), g("properties.y", String(y.y), (P) => Zu(o, y.x, Number(P))), g("properties.width", String(y.width), (P) => Qu(o, Number(P), y.height)), g("properties.height", String(y.height), (P) => Qu(o, y.width, Number(P))), g("properties.rotation", String(y.rotation ?? 0), (P) => ({ op: "rotate", id: o.id, degrees: Number(P) })), g("properties.opacity", String(o.opacity ?? 1), (P) => ({ op: "update", id: o.id, opacity: Number(P) })), e.append(v), (o.type === "image" || o.type === "svg") && (e = t("Media"), p(
    "properties.fit",
    "layer-fit",
    o.fit ?? "fill",
    gy.map((P) => ({ value: P, label: P })),
    (P) => {
      he("change fit", { op: "update", id: o.id, fit: P });
    }
  ), o.type === "image")) {
    const P = Ck(o), z = Nk(o), D = z?.width ?? null, F = z?.height ?? null, _ = typeof D == "number" && D > 0 && typeof F == "number" && F > 0, V = document.createElement("p");
    V.className = "hint";
    const R = _ ? "canvas.cropAvailableHint" : "canvas.cropUnavailableHint";
    V.dataset.i18n = R, V.textContent = u(R), e.append(V);
    const E = P ?? { x: 0, y: 0, width: D ?? 0, height: F ?? 0 }, M = (O, Y, Q, ae) => {
      f(O, String(Q), (ie) => ae(Number(ie)), "number", void 0, Y, !_);
    }, $ = (O) => !Number.isFinite(O.x) || !Number.isFinite(O.y) || !(O.width > 0) || !(O.height > 0) ? null : { op: "update", id: o.id, crop: O };
    M("canvas.cropX", "crop-x", E.x, (O) => $({ ...E, x: O })), M("canvas.cropY", "crop-y", E.y, (O) => $({ ...E, y: O })), M("canvas.cropWidth", "crop-width", E.width, (O) => $({ ...E, width: O })), M("canvas.cropHeight", "crop-height", E.height, (O) => $({ ...E, height: O }));
    const H = document.createElement("div");
    H.className = "field";
    const K = document.createElement("span");
    K.style.display = "contents", ke.push(dt(K, {
      id: "clear-image-crop",
      label: () => u("canvas.clearCrop"),
      title: () => u("canvas.wholeImage"),
      className: "small crop-clear",
      disabled: d !== null || P === null,
      onClick: () => {
        he("clear crop", { op: "update", id: o.id, crop: null });
      }
    })), H.append(K), e.append(H);
  }
  const w = Xv(o);
  if (w) {
    e = t("Generated");
    const P = document.createElement("p");
    if (P.className = "hint", P.dataset.i18n = "generated.inspectorHint", P.textContent = u("generated.inspectorHint"), e.append(P), w.kind === "chart") {
      const F = typeof w.spec.type == "string" ? w.spec.type : "bar";
      p(
        "generated.chartType",
        "generated-layer-chart-type",
        F,
        yf.map((_) => ({ value: _, label: u(bm[_]) })),
        (_) => {
          _ !== F && ks("change chart type", async (V, R) => {
            const E = await Ld(
              V.project,
              Ve(V),
              o.id,
              { chartType: _ },
              Pe(R)
            );
            ve(u("generated.regeneratedVersion", { version: E.version })), await Le();
          });
        }
      );
    }
    const z = document.createElement("div");
    z.className = "field";
    const D = document.createElement("span");
    D.style.display = "contents", ke.push(dt(D, {
      id: "generated-layer-replace-spec",
      label: () => u("generated.replaceSpec"),
      title: () => u("generated.replaceSpecTitle"),
      className: "small",
      disabled: d !== null,
      onClick: () => {
        const F = qt();
        F && Vm.replace(w.kind, w.spec, (_) => Og("replace generated spec", async () => {
          const V = co(F);
          if (!("spec" in _)) return;
          const R = await Ld(
            F.project,
            Ve(F),
            o.id,
            { spec: _.spec },
            Pe(V)
          );
          ve(u("generated.regeneratedVersion", { version: R.version })), await Le();
        }));
      }
    })), z.append(D), e.append(z);
  }
  if (o.type === "shape") {
    e = t("Shape");
    const P = tl(o), z = o.stroke?.color ?? Fm, D = o.stroke?.width ?? _m, F = (O, Y, Q, ae, ie, ce) => {
      const B = document.createElement("div");
      B.className = "field shape-field";
      const fe = document.createElement("span");
      fe.dataset.i18n = O, fe.textContent = u(O);
      const Z = document.createElement("span");
      Z.className = "shape-paint", ha(
        Z,
        Y,
        u(O),
        Q,
        d !== null,
        (W) => {
          he(`change ${u(O)}`, ie(W));
        },
        Y,
        {
          label: u("canvas.none"),
          className: `small ${Y}-none`,
          title: u("canvas.removeColor", { label: u(O).toLowerCase() }),
          disabled: !ae,
          onClear: () => {
            he(`clear ${u(O)}`, ce());
          }
        }
      ), ae || (Z.title = u("canvas.noColor", { label: u(O).toLowerCase() })), B.append(fe, Z), e.append(B);
    };
    F(
      "properties.fill",
      "shape-fill",
      o.fill ?? td,
      !!o.fill,
      (O) => ({ op: "update", id: o.id, fill: O }),
      () => ({ op: "update", id: o.id, fill: null })
    ), F(
      "properties.stroke",
      "shape-stroke",
      z,
      !!o.stroke,
      (O) => ({ op: "update", id: o.id, stroke: { color: O, width: D } }),
      () => ({ op: "update", id: o.id, stroke: null })
    ), f(
      "properties.strokeWidth",
      String(D),
      (O) => ({
        op: "update",
        id: o.id,
        stroke: { color: z, width: Number(O) }
      }),
      "number",
      void 0,
      "shape-stroke-width"
    ), P === "rect" && f(
      "properties.cornerRadius",
      String(Jv(o)),
      (O) => ({ op: "update", id: o.id, cornerRadius: Number(O) }),
      "number",
      void 0,
      "shape-corner-radius"
    );
    const _ = (O, Y) => {
      const Q = Bn.get(Y);
      if (!Q) return;
      const ae = document.createElement("span");
      ae.className = `control-error ${Y}-note`, ae.textContent = Q, O.append(ae);
    }, V = (O) => (Y) => {
      Bn.set(
        O,
        Y instanceof He ? Cs(Y) : String(Y)
      ), ht();
    }, R = document.createElement("div");
    R.className = "field shape-field shape-path";
    const E = o.shape, M = P === "path" && typeof E.d == "string" ? E.d : "";
    ke.push(vt(R, {
      id: "shape-path-d",
      label: () => u("canvas.pathData"),
      type: "textarea",
      value: M,
      className: "shape-path-d",
      rows: 3,
      maxLength: 2048,
      disabled: d !== null,
      onCommit: (O) => {
        const Y = O.trim();
        !Y || Y === M || (Bn.delete("path-d"), he("set path data", {
          op: "update",
          id: o.id,
          shape: { kind: "path", d: Y }
        }, V("path-d")));
      }
    })), _(R, "path-d"), e.append(R);
    const $ = document.createElement("div");
    $.className = "field shape-field shape-dash-row";
    const H = (o.stroke?.dashArray ?? []).join(", ");
    ke.push(vt($, {
      id: "shape-dash",
      label: () => u("canvas.dashPattern"),
      type: "text",
      value: H,
      className: "shape-dash",
      placeholder: u("canvas.dashExample"),
      disabled: d !== null,
      onCommit: (O) => {
        const Y = O.trim();
        Bn.delete("dash");
        const Q = Y ? Y.split(",").map((ie) => Number(ie.trim())) : [];
        if (Q.some((ie) => !Number.isFinite(ie) || ie <= 0)) {
          Bn.set("dash", u("canvas.dashPositiveError")), ht();
          return;
        }
        if (Q.length > Dd) {
          Bn.set("dash", u("canvas.dashMaxError", { count: Dd })), ht();
          return;
        }
        const ae = {
          ...o.stroke ?? { color: z, width: D },
          dashArray: Q.length ? Q : null
        };
        he("change dash pattern", { op: "update", id: o.id, stroke: ae }, V("dash"));
      }
    })), _($, "dash"), e.append($);
    const K = (O, Y, Q, ae) => {
      const ie = o.stroke?.[Q], ce = typeof ie == "string" ? ie : null, B = ce && !ae.includes(ce) ? [...ae, ce] : [...ae];
      p(O, Y, ce ?? ae[0] ?? "", B.map((fe) => ({ value: fe, label: fe })), (fe) => {
        const Z = {
          ...o.stroke ?? { color: z, width: D },
          [Q]: fe
        };
        he(`change ${u(O).toLowerCase()}`, { op: "update", id: o.id, stroke: Z });
      });
    };
    if (K("properties.lineCap", "shape-stroke-cap", "lineCap", ["butt", "round", "square"]), K("properties.lineJoin", "shape-stroke-join", "lineJoin", ["miter", "round", "bevel"]), P === "line") {
      const O = (Y, Q, ae) => {
        const ie = E[ae], ce = typeof ie == "string" && ie !== "none" && !["arrow", "circle"].includes(ie) ? ["none", "arrow", "circle", ie] : ["none", "arrow", "circle"];
        p(
          Y,
          Q,
          typeof ie == "string" ? ie : "none",
          ce.map((B) => ({ value: B, label: B })),
          (B) => {
            he(`change ${u(Y).toLowerCase()}`, {
              op: "update",
              id: o.id,
              [ae]: B
            });
          }
        );
      };
      O("properties.markerStart", "shape-marker-start", "markerStart"), O("properties.markerEnd", "shape-marker-end", "markerEnd");
    }
  }
  e = t("Clip and mirror");
  const x = kk(o), N = [...Sk];
  x && !N.includes(x) && N.push(x), p("properties.clip", "clip-shape", x ?? "none", ["none", ...N].map((P) => ({ value: P, label: P })), (P) => {
    if (P === (x ?? "none")) return;
    const z = P === "none" ? null : P === "rect" ? { shape: "rect", cornerRadius: Ou(o) } : { shape: P };
    he("change clip", { op: "update", id: o.id, clip: z });
  }), x === "rect" && f(
    "properties.clipRadius",
    String(Ou(o)),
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
  const k = (P, z, D, F) => {
    const _ = document.createElement("div");
    _.className = "field checkbox", ke.push(qr(_, {
      id: z,
      label: () => u(P),
      checked: F,
      disabled: d !== null,
      className: z,
      onChange: (V) => {
        he(u(P).toLowerCase(), { op: "update", id: o.id, [D]: V });
      }
    })), j.append(_);
  };
  k("properties.flipHorizontal", "flip-horizontal", "flipHorizontal", o.transform.flipHorizontal ?? !1), k("properties.flipVertical", "flip-vertical", "flipVertical", o.transform.flipVertical ?? !1), e.append(j), e = t("Appearance");
  const T = o.blendMode ?? "normal", A = (P) => {
    he("change blend mode", { op: "update", id: o.id, blendMode: P });
  };
  p(
    "properties.blendMode",
    "blend-mode",
    T,
    jf.map((P) => ({ value: P, label: () => u(`blend.${P}`) })),
    A
  ), ke.push(Am(e, {
    kind: "blend",
    current: T,
    disabled: d !== null,
    choose: A
  })), Zk(S.advancedInspector, o, d !== null), Qk(S.advancedInspector, o, d !== null), eC(S.advancedInspector, o);
  const L = document.createElement("div");
  L.className = "property-flags";
  const C = document.createElement("div");
  C.className = "field checkbox", ke.push(qr(C, {
    id: "layer-visible",
    label: () => u("properties.visible"),
    checked: o.visible ?? !0,
    disabled: d !== null,
    onChange: (P) => {
      he("show/hide", { op: "setVisible", id: o.id, visible: P });
    }
  }));
  const I = document.createElement("div");
  I.className = "field checkbox", ke.push(qr(I, {
    id: "layer-locked",
    label: () => u("properties.locked"),
    checked: o.locked ?? !1,
    disabled: hr(o, !0) !== null,
    onChange: (P) => {
      he(P ? "lock layer" : "unlock layer", { op: "setLocked", id: o.id, locked: P });
    }
  })), L.append(C, I), e.append(L);
}
function lc(e) {
  const t = Hr.find((n) => n === e);
  return t ? u(`effects.${t}`) : e.replace(/([A-Z])/g, " $1").replace(/^./, (n) => n.toUpperCase());
}
function Zk(e, t, n) {
  const o = t.effects ?? [], r = ls(e, "Effects"), s = (p) => {
    he("effects", { op: "update", id: t.id, effects: p });
  };
  for (const [p, h] of o.entries()) {
    const v = document.createElement("div");
    v.className = "effect-row", v.dataset.effect = h.type;
    const g = document.createElement("span");
    g.className = "effect-name", g.textContent = lc(h.type), Hr.some((j) => j === h.type) && (g.dataset.i18n = `effects.${h.type}`), v.append(g);
    const y = Qv(h);
    y.length > 1 && v.classList.add("multi");
    const w = (j) => {
      const k = document.createElement("span");
      k.className = "effect-input-host";
      const T = `effect-${t.id}-${p}-${j.name}`;
      return ke.push(vt(k, {
        id: T,
        label: () => `${lc(h.type)} ${j.name === "degrees" ? u("effects.degrees") : h.type === "invert" && j.name === "amount" ? u("effects.amount") : j.name}`,
        value: String(j.value),
        type: j.kind === "color" ? "text" : "number",
        step: j.kind === "number" ? j.name === "degrees" ? "1" : "0.05" : void 0,
        disabled: n,
        onMount: (A) => {
          A.dataset.field = j.name;
        },
        onCommit: (A) => {
          const L = j.kind === "color" ? A.trim() : Number(A);
          typeof L == "number" && !Number.isFinite(L) || L !== j.value && s(o.map((C, I) => I === p ? { ...C, [j.name]: L } : C));
        }
      })), k;
    };
    if (y.length === 1 && y[0])
      v.append(w(y[0]));
    else if (y.length > 1) {
      const j = document.createElement("span");
      j.className = "effect-fields";
      for (const k of y) {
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
      return C.style.display = "contents", ke.push(dt(C, {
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
  const c = (p) => s([...o, cy(p)]);
  let l = Hr[0] ?? "brightness";
  const d = document.createElement("span");
  ke.push(vt(d, {
    id: `effect-chooser-${t.id}`,
    label: () => u("effects.choose"),
    value: l,
    className: "effect-chooser",
    disabled: n,
    options: Hr.map((p) => ({ value: p, label: () => lc(p) })),
    onCommit: (p) => {
      l = p;
    }
  }));
  const f = document.createElement("span");
  f.style.display = "contents", ke.push(dt(f, {
    id: `effect-add-${t.id}`,
    className: "effect-add",
    icon: "ph-plus",
    label: () => u("effects.add"),
    disabled: n,
    onClick: () => {
      const p = S.advancedInspector.querySelector(".effect-chooser");
      p && (l = p.value), c(l);
    }
  })), i.append(d, f), r.append(i), ke.push(Am(r, { kind: "effects", disabled: n, choose: c }));
}
function Qk(e, t, n) {
  const o = ls(e, "Presets");
  if (b.presets.length === 0) {
    const i = document.createElement("p");
    i.className = "hint", i.dataset.i18n = "presets.none", i.textContent = u("presets.none"), o.append(i);
  }
  for (const i of b.presets) {
    const c = document.createElement("div");
    c.className = "preset-row";
    const l = document.createElement("span");
    l.className = "effect-name", l.textContent = i.name, i.description && (l.title = i.description), c.append(l);
    const d = document.createElement("span");
    d.style.display = "contents", ke.push(dt(d, {
      id: `preset-apply-${++Kn}`,
      label: () => u("common.apply"),
      className: "small",
      disabled: n,
      onClick: () => {
        he(`apply ${i.name}`, {
          op: "applyPreset",
          id: t.id,
          preset: i.name
        });
      }
    })), c.append(d);
    const f = document.createElement("span");
    f.style.display = "contents", ke.push(dt(f, {
      id: `preset-remove-${++Kn}`,
      label: () => u("common.delete"),
      className: "small",
      onClick: () => {
        he(`delete ${i.name}`, {
          op: "deletePreset",
          name: i.name
        });
      }
    })), c.append(f), o.append(c);
  }
  const r = document.createElement("div");
  r.className = "inspector-add-row";
  const s = document.createElement("span");
  s.style.display = "contents", ke.push(dt(s, {
    id: `preset-save-${++Kn}`,
    label: () => u("presets.saveStyle"),
    onClick: () => {
      const i = qt();
      js("presets.saveTitle", "presets.name", "presets.saveButton", (c) => {
        he(`define ${c}`, {
          op: "definePreset",
          preset: { name: c, properties: vy(t) }
        }, void 0, i);
      });
    }
  })), r.append(s), o.append(r);
}
function eC(e, t) {
  const n = ls(e, "Slots");
  for (const c of b.slots) {
    const l = document.createElement("div");
    l.className = "slot-row";
    const d = document.createElement("span");
    d.className = "effect-name", d.textContent = `${c.name}${c.required ? " *" : ""}`, d.title = c.description ?? `${c.kind ?? "text"} → ${c.layer}`, c.layer === t.id && d.classList.add("slot-on-this-layer"), l.append(d);
    const f = document.createElement("span");
    f.style.display = "contents", ke.push(dt(f, {
      id: `slot-edit-${++Kn}`,
      label: () => u("common.edit"),
      className: "small slot-edit",
      title: () => u("slots.editHint", { name: c.name }),
      onMount(h) {
        h.dataset.slot = c.name, h.dataset.slotName = c.name;
      },
      onClick: () => tC(l, c)
    })), l.append(f);
    const p = document.createElement("span");
    p.style.display = "contents", ke.push(dt(p, {
      id: `slot-remove-${++Kn}`,
      label: () => u("common.remove"),
      className: "small",
      onClick: () => {
        he(`remove slot ${c.name}`, {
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
  s.style.display = "contents", ke.push(vt(s, {
    id: `slot-kind-${++Kn}`,
    label: () => u("slots.kind"),
    value: r,
    className: "slot-kind-select",
    options: ["text", "image", "color"].map((c) => ({ value: c, label: c })),
    onCommit: (c) => {
      r = c;
    }
  }));
  const i = document.createElement("span");
  i.style.display = "contents", ke.push(dt(i, {
    id: `slot-offer-${++Kn}`,
    label: () => u("slots.offer"),
    onClick: () => {
      const c = qt();
      js("slots.createTitle", "slots.name", "slots.createButton", (l) => {
        he(`offer ${l}`, {
          op: "defineSlot",
          slot: { name: l, layer: t.id, kind: r }
        }, void 0, c);
      });
    }
  })), o.append(s, i), n.append(o);
}
function tC(e, t) {
  e.replaceChildren();
  const n = document.createElement("span"), o = document.createElement("span"), r = document.createElement("span"), s = document.createElement("span"), i = document.createElement("span");
  for (const d of [n, o, r, s, i]) d.style.display = "contents";
  e.append(n, o, r, s, i);
  const c = ++Kn;
  ke.push(vt(n, {
    id: `slot-edit-name-${c}`,
    label: () => u("slots.name"),
    value: t.name,
    className: "slot-edit-name",
    onCommit: () => {
    }
  })), ke.push(vt(o, {
    id: `slot-edit-kind-${c}`,
    label: () => u("slots.kind"),
    value: t.kind ?? "text",
    className: "slot-edit-kind",
    options: ["text", "image", "color"].map((d) => ({ value: d, label: d })),
    onCommit: () => {
    }
  })), ke.push(vt(r, {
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
      ht();
      return;
    }
    const f = e.querySelector(".slot-edit-name")?.value.trim() ?? "";
    f && he(`update slot ${t.name}`, {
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
  ke.push(dt(s, {
    id: `slot-edit-save-${c}`,
    label: () => u("common.save"),
    className: "small slot-edit-save",
    onClick: () => l(!0)
  })), ke.push(dt(i, {
    id: `slot-edit-cancel-${c}`,
    label: () => u("common.cancel"),
    className: "small",
    onClick: () => l(!1)
  })), e.addEventListener("keydown", (d) => {
    d.key === "Enter" && (d.preventDefault(), l(!0)), d.key === "Escape" && (d.preventDefault(), d.stopPropagation(), l(!1));
  }), e.querySelector(".slot-edit-name")?.focus();
}
let Wc = 0;
async function nC() {
  if (!b.project) return;
  const e = ++Wc, t = await ty(b.project);
  e === Wc && (Qt = t, Ao(), Dt(), Jm());
}
function Zu(e, t, n) {
  const o = t - e.transform.x, r = n - e.transform.y;
  return o === 0 && r === 0 ? null : { op: "move", id: e.id, dx: o, dy: r };
}
function Qu(e, t, n) {
  return t === e.transform.width && n === e.transform.height ? null : { op: "resize", id: e.id, width: t, height: n };
}
function oC(e) {
  if (!("id" in e) || e.op !== "update") return null;
  const t = e.id;
  if (typeof t != "string") return null;
  const n = Object.keys(e).filter((o) => o !== "op" && o !== "id" && o !== "expectedVersion").sort();
  return n.length > 0 ? `update:${t}:${n.join(",")}` : null;
}
function rC(e) {
  if (!b.document) return !1;
  let t = !1;
  for (const n of e)
    if (n.op === "move" || n.op === "resize" || n.op === "rotate") {
      const o = $e(Me(b.document)).find(({ layer: r }) => r.id === n.id)?.layer;
      if (!o) continue;
      n.op === "move" ? (o.transform.x += n.dx, o.transform.y += n.dy) : n.op === "resize" ? (o.transform.width = n.width, o.transform.height = n.height) : o.transform.rotation = n.degrees, t = !0;
    }
  return t && (mt(), Ya() && yd(Ft())), t;
}
function sC() {
  const e = qt(), t = b.document ? structuredClone(b.document) : null;
  return () => {
    if (!t || !e || !Ss(e)) return;
    const n = b.document;
    if (n && Pe(n) === Pe(t)) {
      Mt(), b.document = t, Dt(), mt(), ht();
      return;
    }
    xe("reload", Le);
  };
}
function pg(e, t) {
  if (!Ss(e)) return () => {
  };
  const n = sC();
  return rC(t), n;
}
function ef(e, t, n) {
  return { project: e, document: t.id, layer: n.id, version: Pe(t), text: n.text, runs: n.runs ?? [] };
}
async function aC(e) {
  const t = RS(e);
  if (!t) return { status: "applied" };
  let n = !1;
  const o = await jt.outcome("apply runs", async () => {
    const r = e.capture;
    if (b.project !== r.project || b.document?.id !== r.document || b.selection.length !== 1 || b.selection[0] !== r.layer) throw new Error(u("runs.notSent"));
    const s = $e(Me(b.document)).find((l) => l.layer.id === r.layer)?.layer;
    if (!s || hr(s)) throw new Error(u("runs.notSent"));
    const i = await ro(r.project, Ve(r), t, r.version);
    n = !0;
    const c = i.document ?? await nl(r.project, Ve(r));
    if (b.project !== r.project || b.document?.id !== r.document) throw new Error(u("runs.notSent"));
    ur.delete(Pi(r)), lo(c), ve(u("status.editDone", { version: i.version }));
  });
  return o.status === "applied" ? { status: "applied" } : (At("apply runs", o.error), { status: n ? "committed" : o.error instanceof He ? "refused" : "unknown", error: n ? u("runs.committed") : o.error instanceof He ? Cs(o.error) : `${u("runs.failed")} ${String(o.error)}` });
}
async function he(e, t, n, o = qt()) {
  if (!o) return;
  const r = pg(o, [t]);
  let s = !1;
  await jt.enqueue({
    label: e,
    coalesceKey: oC(t),
    run: async () => {
      const i = co(o), c = await ro(
        o.project,
        Ve(o),
        t,
        Pe(i)
      );
      s = !0, ve(u("status.editDone", { version: c.version })), c.created?.length && (b.selection = c.created), c.document ? lo(c.document) : await Le();
    },
    onError: (i) => {
      s || r(), n && n(i), At(e, i);
    },
    onSuperseded: r
  });
}
async function iC(e, t) {
  await xt(e, t);
}
async function xt(e, t, n, o = n ?? qt()) {
  if (!o || t.length === 0) return;
  const r = pg(o, t);
  let s = !1;
  await jt.enqueue({
    label: e,
    coalesceKey: null,
    run: async () => {
      const i = co(o);
      if (n && !As(n)) {
        r(), Mt(), ve(u("status.editNotSent"), "error");
        return;
      }
      const c = await Wv(
        o.project,
        Ve(o),
        e,
        t,
        n?.version ?? Pe(i)
      );
      s = !0, c.created?.length && (b.selection = c.created), ve(u("status.editDone", { version: c.version })), c.document ? lo(c.document) : await Le();
    },
    onError: (i) => {
      s || r(), At(e, i);
    }
  });
}
function dc(e, t, n, o, r) {
  if (e.preventDefault(), !b.document || S.canvas.getBoundingClientRect().width === 0 || b.drag && b.drag.pointerId !== e.pointerId || o === "resize" && !Fc()) return;
  Ge();
  const s = S.canvas;
  if (b.drag = {
    ids: t.map(({ layer: i }) => i.id),
    mode: o,
    handle: r,
    startX: e.clientX,
    startY: e.clientY,
    pointerId: e.pointerId,
    capture: s,
    project: b.project,
    document: b.document.id,
    version: Pe(b.document),
    generation: ++nd,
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
  }, !cC(b.drag)) {
    en !== null && Mt(), tf(b.drag);
    const i = Nt;
    !b.drag.previewActive && i && i.pending.then(() => {
      b.drag && Nt === i && tf(b.drag);
    });
  }
  try {
    s.setPointerCapture?.(e.pointerId);
  } catch {
    e.isTrusted && Ge();
  }
}
function cC(e) {
  return e.mode !== "move" || !b.document || ns === null || en !== Pe(b.document) ? !1 : (e.adoptedDelta = ns, e.previewActive = !0, hd(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0), !0);
}
function pd(e) {
  return !b.project || !b.document ? null : `${b.project}:${Pn}:${[...e].sort().join(",")}`;
}
function hg() {
  const e = Nt;
  if (Nt = null, !!e) {
    e.baseUrl && !yo.includes(e.baseUrl) && URL.revokeObjectURL(e.baseUrl), e.selectionUrl && !yo.includes(e.selectionUrl) && URL.revokeObjectURL(e.selectionUrl);
    for (const t of e.items ?? []) yo.includes(t.url) || URL.revokeObjectURL(t.url);
  }
}
async function mg(e) {
  const t = pd(e);
  if (!t || !b.project || !b.document) return;
  if (Nt?.key === t) return Nt.pending;
  hg();
  const n = b.project, o = Pe(b.document), r = Io(), s = {
    key: t,
    pending: Promise.resolve()
  };
  return Nt = s, s.pending = Promise.all([
    Gr(rr(n, o, r, { exclude: e, encode: "fast" })),
    Gr(rr(n, o, r, { only: e, encode: "fast" }))
  ]).then(([i, c]) => {
    if (Nt !== s) {
      URL.revokeObjectURL(i), URL.revokeObjectURL(c);
      return;
    }
    s.baseUrl = i, s.selectionUrl = c;
  }).catch(() => {
    Nt === s && (Nt = null);
  }), s.pending;
}
function tf(e) {
  if (e.mode === "resize") {
    Fa(e);
    return;
  }
  const t = Nt;
  if (e.previewActive || t?.key !== pd(e.ids) || !t.baseUrl || !t.selectionUrl) return;
  const n = document.createElement("img");
  n.id = "drag-preview-base", n.className = "drag-preview-image", n.alt = "", n.src = t.baseUrl;
  const o = document.createElement("img");
  o.id = "drag-preview-selection", o.className = "drag-preview-image drag-preview-selection", o.alt = "", o.src = t.selectionUrl, S.overlay.before(n, o), S.canvasImage.classList.add("drag-preview-hidden"), yo = [t.baseUrl, t.selectionUrl], e.previewActive = !0, hd(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
}
function Mt() {
  document.getElementById("drag-preview-base")?.remove(), document.getElementById("drag-preview-selection")?.remove(), document.querySelectorAll("[data-resize-preview-item]").forEach((e) => e.remove()), S.canvasImage.classList.remove("drag-preview-hidden");
  for (const e of yo) URL.revokeObjectURL(e);
  yo = [], en = null, ns = null, hg();
}
function $a(e) {
  return e.handle?.length === 2 && e.origins.length === 1 && e.origins[0]?.layer.type === "image" ? !e.shift : e.shift;
}
function As(e) {
  if (e.cancelled || e.generation !== nd || !Ss(e) || !b.document || Pe(b.document) !== e.version) return !1;
  const t = $e(Me(b.document));
  return e.ids.every((n) => {
    const o = t.find((r) => r.layer.id === n);
    return o && Qe(o.layer) && fd(t, o.parent) !== null;
  });
}
function za(e) {
  e.capture.hasPointerCapture?.(e.pointerId) && e.capture.releasePointerCapture(e.pointerId);
}
function Ge() {
  const e = b.drag?.mode === "resize" ? b.drag : wt;
  e && (e.cancelled = !0, nd += 1, b.drag === e && (b.drag = null), wt = null, za(e), Mt(), delete S.canvas.dataset.resizePreview, mt());
}
function gg(e, t, n) {
  const o = ej(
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
function vg(e, t) {
  return e.origins.map((n) => ({ origin: n, next: e.origins.length === 1 ? t : rm(
    { x: n.absoluteX, y: n.absoluteY, width: n.width, height: n.height },
    e.bounds,
    t,
    !0
  ) }));
}
function lC(e, t) {
  const n = e.origins[0];
  if (e.origins.length !== 1 || n?.layer.type !== "text" || $a(e) || e.handle !== "e" && e.handle !== "w" || t.width === e.bounds.width || e.measurement?.width === t.width && e.measurement.epoch === e.epoch) return;
  const o = { width: t.width, epoch: e.epoch, pending: Promise.resolve(), height: void 0 };
  e.measurement = o, o.pending = Mf(e.project, n.id, t.width).then((r) => {
    if (!As(e) || e.measurement !== o || e.epoch !== o.epoch || $a(e)) return;
    const s = Math.max(1, Math.ceil(r.height));
    Number.isFinite(s) && (o.height = s, b.drag === e && Mi(e));
  }).catch(() => {
  });
}
function Vr(e) {
  (e.previewActive || en !== null || document.querySelector(".drag-preview-image")) && Mt(), e.previewActive = !1, S.canvas.dataset.resizePreview = "handles-only";
}
function Fa(e) {
  if (!b.document || e.cancelled || !As(e)) return;
  const t = e.next, n = tj(b.document, e.ids), o = t ? vg(e, t) : [], r = o.some(({ origin: d, next: f }) => [
    { x: d.absoluteX, y: d.absoluteY, width: d.width, height: d.height },
    f
  ].some((p) => {
    const h = Pa({ ...p, rotation: d.rotation });
    return h.x < 0 || h.y < 0 || h.x + h.width > b.document.canvas.width || h.y + h.height > b.document.canvas.height;
  })), s = S.canvasImage.getBoundingClientRect(), i = s.width === b.document.canvas.width && s.height === b.document.canvas.height;
  if (!t || !n || r || !i) {
    Vr(e);
    return;
  }
  const c = Nt;
  if (!c || c.key !== pd(e.ids) || !c.baseUrl) {
    Vr(e), mg(e.ids).then(() => {
      b.drag === e && Fa(e);
    });
    return;
  }
  if (!c.items) {
    Vr(e), c.itemsPending ??= (async () => {
      const d = [];
      try {
        for (const f of n) d.push({ id: f.id, url: await Gr(rr(e.project, e.version, Io(), { only: [f.id], encode: "fast" })) });
        if (Nt !== c) {
          for (const f of d) URL.revokeObjectURL(f.url);
          return;
        }
        c.items = d, b.drag === e && Fa(e);
      } catch {
        for (const f of d) URL.revokeObjectURL(f.url);
      }
    })();
    return;
  }
  const l = c.items.map((d) => {
    const f = o.find(({ origin: p }) => p.id === d.id);
    return nj(
      f.origin.layer,
      { x: f.origin.absoluteX, y: f.origin.absoluteY, width: f.origin.width, height: f.origin.height },
      f.next
    );
  });
  if (l.some((d) => !d)) {
    Vr(e);
    return;
  }
  if (!e.previewActive) {
    const d = document.createElement("img");
    d.id = "drag-preview-base", d.className = "drag-preview-image", d.alt = "", d.src = c.baseUrl, d.style.objectFit = "contain", S.overlay.before(d);
    for (const f of c.items) {
      const p = document.createElement("img");
      p.className = "drag-preview-image drag-preview-selection", p.dataset.resizePreviewItem = f.id, p.alt = "", p.src = f.url, p.style.objectFit = "contain", S.overlay.before(p);
    }
    S.canvasImage.classList.add("drag-preview-hidden"), yo = [c.baseUrl, ...c.items.map((f) => f.url)], e.previewActive = !0;
  }
  for (let d = 0; d < c.items.length; d += 1) {
    const f = document.querySelector(`[data-resize-preview-item="${CSS.escape(c.items[d].id)}"]`), p = l[d];
    f.style.transformOrigin = "0 0", f.style.transform = `matrix(${p[0]},${p[1]},${p[2]},${p[3]},${p[4] * s.width / b.document.canvas.width},${p[5] * s.height / b.document.canvas.height})`;
  }
  S.canvas.dataset.resizePreview = "items";
}
function Mi(e) {
  if (!As(e)) {
    Ge();
    return;
  }
  const t = gg(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
  if (e.invalid = t === null, e.next = t ?? void 0, !t) {
    Vr(e);
    return;
  }
  lC(e, t);
  const n = S.overlay.querySelector(".handle-box");
  n && b.document && (n.style.left = `${t.x / b.document.canvas.width * 100}%`, n.style.top = `${t.y / b.document.canvas.height * 100}%`, n.style.width = `${t.width / b.document.canvas.width * 100}%`, n.style.height = `${t.height / b.document.canvas.height * 100}%`), Fa(e);
}
function hd(e, t, n) {
  if (e.mode === "resize") {
    Mi(e);
    return;
  }
  if (!b.document || !e.previewActive) return;
  const o = document.getElementById("drag-preview-selection");
  if (!o) return;
  const r = b.document.canvas;
  if (o.style.transformOrigin = "0 0", e.mode === "move")
    o.style.transform = `translate(${((e.adoptedDelta?.x ?? 0) + t) / r.width * 100}%, ${((e.adoptedDelta?.y ?? 0) + n) / r.height * 100}%)`;
  else {
    const s = S.canvas.getBoundingClientRect(), i = s.left + (e.bounds.x + e.bounds.width / 2) / r.width * s.width, c = s.top + (e.bounds.y + e.bounds.height / 2) / r.height * s.height, l = Math.atan2(e.startY - c, e.startX - i), d = Math.atan2(e.startY + n / bn() - c, e.startX + t / bn() - i);
    o.style.transformOrigin = `${(e.bounds.x + e.bounds.width / 2) / r.width * 100}% ${(e.bounds.y + e.bounds.height / 2) / r.height * 100}%`, o.style.transform = `rotate(${(d - l) * 180 / Math.PI}deg)`;
  }
}
function bn() {
  const e = S.canvas.getBoundingClientRect();
  return b.document && e.width !== 0 ? b.document.canvas.width / e.width : 1;
}
function yg(e) {
  const t = b.drag;
  if (t?.mode !== "resize") return !1;
  if (e.key === "Escape")
    return e.preventDefault(), Ge(), !0;
  if (e.key !== "Shift" && e.key !== "Alt") return !1;
  const n = e.key === "Shift" ? e.type === "keydown" : e.shiftKey, o = e.key === "Alt" ? e.type === "keydown" : e.altKey;
  return (n !== t.shift || o !== t.alt) && (t.shift = n, t.alt = o, t.epoch += 1, t.measurement = void 0, Mi(t)), !0;
}
window.addEventListener("pointermove", (e) => {
  const t = b.drag;
  if (!t || !b.document || e.pointerId !== t.pointerId) return;
  let n = (e.clientX - t.startX) * bn(), o = (e.clientY - t.startY) * bn();
  S.overlay.querySelectorAll(".smart-guide").forEach((s) => s.remove()), t.mode === "move" && ({ dx: n, dy: o } = dC(n, o, t.bounds, t.ids, bn())), t.mode === "resize" && (t.shift !== e.shiftKey || t.alt !== e.altKey) && (t.shift = e.shiftKey, t.alt = e.altKey, t.epoch += 1, t.measurement = void 0), t.lastDelta = { x: n, y: o }, hd(t, n, o);
  const r = S.overlay.querySelector(".handle-box");
  if (r) {
    if (t.mode === "move")
      r.style.left = `${(t.bounds.x + n) / b.document.canvas.width * 100}%`, r.style.top = `${(t.bounds.y + o) / b.document.canvas.height * 100}%`;
    else if (t.mode === "rotate") {
      const s = S.canvas.getBoundingClientRect(), i = s.left + (t.bounds.x + t.bounds.width / 2) / b.document.canvas.width * s.width, c = s.top + (t.bounds.y + t.bounds.height / 2) / b.document.canvas.height * s.height, l = (Math.atan2(e.clientY - c, e.clientX - i) - Math.atan2(t.startY - c, t.startX - i)) * 180 / Math.PI;
      r.style.transform = `rotate(${(t.origins.length === 1 ? t.origins[0].rotation : 0) + l}deg)`;
    }
  }
});
window.addEventListener("pointerup", async (e) => {
  const t = b.drag;
  if (!t || e.pointerId !== t.pointerId) return;
  if (t.mode === "resize") {
    if ((t.shift !== e.shiftKey || t.alt !== e.altKey) && (t.shift = e.shiftKey, t.alt = e.altKey, t.epoch += 1, t.measurement = void 0), t.lastDelta = { x: (e.clientX - t.startX) * bn(), y: (e.clientY - t.startY) * bn() }, Mi(t), b.drag = null, wt = t, za(t), await t.measurement?.pending, !As(t) || t.invalid) {
      wt === t && Ge();
      return;
    }
    const r = gg(t, t.lastDelta.x, t.lastDelta.y);
    if (!r) {
      Ge();
      return;
    }
    if (r.x === t.bounds.x && r.y === t.bounds.y && r.width === t.bounds.width && r.height === t.bounds.height) {
      wt = null, Mt(), mt();
      return;
    }
    const s = [];
    for (const { origin: i, next: c } of vg(t, r)) {
      const l = c.x - i.absoluteX, d = c.y - i.absoluteY;
      (l !== 0 || d !== 0) && s.push({ op: "move", id: i.id, dx: l, dy: d }), (c.width !== i.width || c.height !== i.height) && s.push({ op: "resize", id: i.id, width: c.width, height: c.height });
    }
    if (wt = null, !s.length) {
      Mt(), mt();
      return;
    }
    en = t.previewActive ? t.version + 1 : null, ns = null, await xt("resize selection", s, t), delete S.canvas.dataset.resizePreview;
    return;
  }
  b.drag = null, za(t);
  const n = Math.round(t.lastDelta?.x ?? (e.clientX - t.startX) * bn()), o = Math.round(t.lastDelta?.y ?? (e.clientY - t.startY) * bn());
  if (n === 0 && o === 0) {
    en === null && Mt();
    return;
  }
  if (en = Pe(b.document) + 1, ns = t.mode === "move" ? { x: (t.adoptedDelta?.x ?? 0) + n, y: (t.adoptedDelta?.y ?? 0) + o } : null, t.mode === "move")
    xt("move selection", t.ids.map((r) => ({ op: "move", id: r, dx: n, dy: o })), void 0, t);
  else {
    const r = S.canvas.getBoundingClientRect(), s = r.left + (t.bounds.x + t.bounds.width / 2) / b.document.canvas.width * r.width, i = r.top + (t.bounds.y + t.bounds.height / 2) / b.document.canvas.height * r.height, c = (Math.atan2(e.clientY - i, e.clientX - s) - Math.atan2(t.startY - i, t.startX - s)) * 180 / Math.PI;
    xt("rotate selection", t.origins.map((l) => ({ op: "rotate", id: l.id, degrees: Math.round((l.rotation + c) * 10) / 10 })), void 0, t);
  }
});
window.addEventListener("pointercancel", (e) => {
  b.drag?.pointerId === e.pointerId && Ge();
});
window.addEventListener("lostpointercapture", (e) => {
  b.drag?.pointerId === e.pointerId && Ge();
}, !0);
window.addEventListener("blur", Ge);
function dC(e, t, n, o, r) {
  if (!b.document) return { dx: e, dy: t };
  const s = 6 * r, i = $e(Me(b.document));
  let c = n;
  if (o.length === 1) {
    const C = i.find(({ layer: P }) => P.id === o[0]), I = C ? cs(i, C.parent) : null;
    C && I && (c = Pa({
      x: C.layer.transform.x + I.x,
      y: C.layer.transform.y + I.y,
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
  ], f = [0, b.document.canvas.width / 2, b.document.canvas.width], p = [0, b.document.canvas.height / 2, b.document.canvas.height], h = [];
  for (const { layer: C, parent: I } of i) {
    if (o.includes(C.id)) continue;
    const P = cs(i, I);
    if (!P) continue;
    const z = Pa({
      x: C.transform.x + P.x,
      y: C.transform.y + P.y,
      width: C.transform.width,
      height: C.transform.height,
      rotation: C.transform.rotation ?? 0
    });
    h.push({
      left: z.x,
      right: z.x + z.width,
      top: z.y,
      bottom: z.y + z.height
    }), f.push(z.x, z.x + z.width / 2, z.x + z.width), p.push(z.y, z.y + z.height / 2, z.y + z.height);
  }
  const v = (C, I) => {
    let P = null;
    for (const z of C) for (const D of I) {
      const F = D - z;
      Math.abs(F) <= s && (!P || Math.abs(F) < Math.abs(P.delta)) && (P = { delta: F, target: D });
    }
    return P;
  }, g = v(l, f), y = v(d, p);
  g && (e += g.delta, qo("vertical", g.target)), y && (t += y.delta, qo("horizontal", y.target));
  const w = c.x + e, x = w + c.width, N = h.filter((C) => C.right <= w + s).sort((C, I) => I.right - C.right)[0], j = h.filter((C) => C.left >= x - s).sort((C, I) => C.left - I.left)[0];
  if (N && j) {
    const I = N.right + (j.left - N.right - c.width) / 2 - w;
    Math.abs(I) <= s && (e += I, qo("vertical", N.right), qo("vertical", j.left));
  }
  const k = c.y + t, T = k + c.height, A = h.filter((C) => C.bottom <= k + s).sort((C, I) => I.bottom - C.bottom)[0], L = h.filter((C) => C.top >= T - s).sort((C, I) => C.top - I.top)[0];
  if (A && L) {
    const I = A.bottom + (L.top - A.bottom - c.height) / 2 - k;
    Math.abs(I) <= s && (t += I, qo("horizontal", A.bottom), qo("horizontal", L.top));
  }
  return { dx: e, dy: t };
}
function qo(e, t) {
  if (!b.document) return;
  const n = document.createElement("div");
  n.className = `smart-guide ${e}`, e === "vertical" ? n.style.left = `${t / b.document.canvas.width * 100}%` : n.style.top = `${t / b.document.canvas.height * 100}%`, S.overlay.append(n);
}
function Ds() {
  if (!b.document) return [];
  const e = $e(Me(b.document));
  return e.flatMap(({ layer: t, parent: n }) => {
    if (!b.selection.includes(t.id)) return [];
    const o = cs(e, n);
    return o ? [{
      layer: t,
      x: t.transform.x + o.x,
      y: t.transform.y + o.y,
      width: t.transform.width,
      height: t.transform.height
    }] : [];
  });
}
function uC(e = Ds()) {
  if (e.length === 0) return null;
  if (e.length === 1) {
    const t = e[0];
    return { x: t.x, y: t.y, width: t.width, height: t.height };
  }
  return Gl(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function bg(e = Ds()) {
  return e.length === 0 ? null : Gl(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function md(e) {
  const t = e.getBoundingClientRect();
  return { left: t.left, top: t.top, width: t.width, height: t.height };
}
function vr() {
  const e = S.stageViewport.getBoundingClientRect();
  return {
    left: e.left + S.stageViewport.clientLeft,
    top: e.top + S.stageViewport.clientTop,
    width: S.stageViewport.clientWidth,
    height: S.stageViewport.clientHeight
  };
}
function fC() {
  const e = vr();
  return { x: e.left + e.width / 2, y: e.top + e.height / 2 };
}
function wg() {
  if (!b.document) return;
  od.reposition(), S.stageViewport.classList.add("has-canvas"), S.stageViewport.classList.toggle("at-fit", b.zoom === null), S.stage.classList.add("has-canvas");
  const e = Rs(), t = Yl(b.document.canvas, b.zoom ?? Ms(e)), n = vr();
  Hc = { width: n.width, height: n.height };
  const o = um(n, e, rg, window.devicePixelRatio || 1), r = Qm(o, Zm(t));
  ld = { insets: e, margins: r, pasteboard: o }, cd = t.scale, Ur = t, ko = { x: e.left + r.left, y: e.top + r.top }, S.canvas.style.width = `${t.width}px`, S.canvas.style.height = `${t.height}px`, S.canvas.style.margin = `${r.top}px ${r.right}px ${r.bottom}px ${r.left}px`, S.canvas.style.setProperty("--canvas-scale", String(t.scale)), S.stage.style.width = `${e.left + r.left + t.width + r.right + e.right}px`, S.stage.style.height = `${e.top + r.top + t.height + r.bottom + e.bottom}px`, Fk(t);
}
function pC() {
  S.stageViewport.classList.remove("has-canvas", "at-fit"), S.stage.classList.remove("has-canvas"), S.stage.style.width = "", S.stage.style.height = "", S.canvas.style.margin = "";
}
let uc = null;
function hC() {
  const e = window.devicePixelRatio || 1;
  if (uc?.density !== e) {
    const t = document.createElement("div");
    t.className = "stage-scroll-probe", t.style.cssText = "position:absolute;top:0;left:0;width:100px;height:100px;overflow:scroll;visibility:hidden;contain:strict", document.body.append(t), uc = { density: e, x: t.offsetWidth - t.clientWidth, y: t.offsetHeight - t.clientHeight }, t.remove();
  }
  return uc;
}
function mC() {
  if (!b.document) return { x: 0, y: 0 };
  const e = Rs(), t = Yl(b.document.canvas, b.zoom ?? Ms(e));
  return {
    x: e.left + (S.stageViewport.clientWidth - e.left - e.right - t.width) / 2,
    y: e.top + (S.stageViewport.clientHeight - e.top - e.bottom - t.height) / 2
  };
}
function gd(e) {
  const t = window.devicePixelRatio || 1, n = (o) => Math.round(o * t) / t;
  S.stageViewport.scrollLeft = n(ko.x - e.x), S.stageViewport.scrollTop = n(ko.y - e.y), yn = { left: S.stageViewport.scrollLeft, top: S.stageViewport.scrollTop }, Es(!0);
}
function Ls() {
  if (!b.document || !yn) return !1;
  const e = S.stageViewport.scrollLeft, t = S.stageViewport.scrollTop;
  return Math.abs(e - yn.left) < 0.75 && Math.abs(t - yn.top) < 0.75 ? !1 : (yn = { left: e, top: t }, b.pan = { x: ko.x - e, y: ko.y - t }, !0);
}
function vd(e) {
  const t = e === null ? u("canvas.zoomFit") : `${be(Math.round(e * 100))}%`;
  S.zoomValue.textContent !== t && (S.zoomValue.textContent = t);
}
function yr() {
  b.document && (un(), Ls(), wg(), gd(b.pan ?? mC()), vd(b.zoom), S.zoomValue.title = b.zoom === null ? u("canvas.zoomFitPercent", { percent: be(Math.round(Ms() * 100)) }) : u("canvas.zoomResetFit"), Es());
}
function Ii() {
  !b.document || S.canvas.hidden || (b.zoom === null && (b.pan = null), yr(), An());
}
function xg() {
  En !== 0 && window.cancelAnimationFrame(En), En = 0, pt = null, S.canvas.style.transform = "", S.canvas.classList.remove("camera-moving"), window.clearTimeout(Zn), Zn = 0, Ts.clearWaiting(), vn.clearWaiting(), qc = null, yn = null, ld = null, Ur = null, St.layout(null), Zt();
}
function An() {
  window.clearTimeout(Zn), Zn = window.setTimeout(() => {
    Zn = 0, un(), Kk(), Es(), Zt();
  }, Vk), Zt();
}
function Ai() {
  if (!b.document || S.canvas.hidden) return null;
  const e = pt;
  if (e) {
    if (e.stale) {
      const o = S.canvas.getBoundingClientRect();
      e.left = o.left - e.painted.x, e.top = o.top - e.painted.y, e.view = vr(), e.stale = !1;
    }
    return e;
  }
  const t = md(S.canvas);
  if (t.width <= 0 || t.height <= 0) return null;
  const n = Is();
  return pt = {
    left: t.left,
    top: t.top,
    width: t.width,
    height: t.height,
    view: vr(),
    from: n,
    zoom: n,
    x: 0,
    y: 0,
    painted: { x: 0, y: 0 },
    zoomed: !1,
    stale: !1
  }, S.canvas.classList.add("camera-moving"), pt;
}
function jg(e) {
  const t = ld;
  if (!t || !b.document) return;
  const n = e.zoomed ? Yl(b.document.canvas, e.zoom) : { width: e.width, height: e.height };
  let o = e.view, r = t.margins;
  if (e.zoomed && b.zoom === null) {
    const c = hC();
    o = { ...o, width: Math.max(1, o.width - c.x), height: Math.max(1, o.height - c.y) }, r = um(o, t.insets, rg, window.devicePixelRatio || 1);
  } else e.zoomed && (r = t.pasteboard);
  e.zoomed && "scale" in n && (r = Qm(r, Zm(n)));
  const s = fj(o, n, t.insets, r), i = (c, l) => Math.min(l.max, Math.max(l.min, c));
  e.x = i(e.left + e.x, s.left) - e.left, e.y = i(e.top + e.y, s.top) - e.top;
}
function Sg() {
  En === 0 && (En = window.requestAnimationFrame(() => {
    En = 0, gC();
  }));
}
function gC() {
  const e = pt;
  e && (S.canvas.style.transform = `translate3d(${e.x}px, ${e.y}px, 0) scale(${e.zoom / e.from})`, e.painted = { x: e.x, y: e.y }, e.zoomed && vd(e.zoom), Es(!0));
}
function vC(e, t, n) {
  const o = Ai();
  o && (kg(o, o.zoom * e, t, n), Sg(), An());
}
function kg(e, t, n, o) {
  const r = Ta(t), s = r / e.zoom;
  s !== 1 && (e.x = n - e.left - (n - e.left - e.x) * s, e.y = o - e.top - (o - e.top - e.y) * s, e.zoom = r, e.zoomed = !0), jg(e);
}
function yC(e, t) {
  const n = Ai();
  if (!n) {
    S.stageViewport.scrollLeft -= e, S.stageViewport.scrollTop -= t;
    return;
  }
  (e !== 0 || t !== 0) && Dk(), n.x += e, n.y += t, jg(n), Sg(), An();
}
function un() {
  const e = pt;
  e && (e.stale && Ai(), pt = null, En !== 0 && window.cancelAnimationFrame(En), En = 0, S.canvas.style.transform = "", S.canvas.classList.remove("camera-moving"), b.document && (e.zoomed && (b.zoom = e.zoom), b.pan = {
    x: e.left + e.x - e.view.left,
    y: e.top + e.y - e.view.top
  }, wg(), gd(b.pan), vd(b.zoom), S.zoomValue.title = b.zoom === null ? u("canvas.zoomFitPercent", { percent: be(Math.round(Ms() * 100)) }) : u("canvas.zoomResetFit"), Zt()));
}
function Er(e, t = fC()) {
  if (!b.document) return;
  if (un(), e === null) {
    b.zoom = null, b.pan = null, yr(), An();
    return;
  }
  const n = Ai();
  n ? (kg(n, e, t.x, t.y), n.zoomed = !0, n.zoom = Ta(n.zoom), un()) : (b.zoom = Ta(e), yr()), An();
}
function br(e) {
  const t = qt();
  if (!b.document || !t || !Qe(e)) return;
  S.overlay.querySelector(".inline-text-editor")?.remove();
  const n = $e(Me(b.document)), o = n.find(({ layer: l }) => l.id === e.id), r = cs(n, o?.parent ?? null);
  if (!r) return;
  const s = document.createElement("textarea");
  s.className = "inline-text-editor", s.value = e.text, s.setAttribute("aria-label", u("canvas.editText")), s.dataset.i18nAttr = "aria-label:canvas.editText", s.style.left = `${(e.transform.x + r.x) / b.document.canvas.width * 100}%`, s.style.top = `${(e.transform.y + r.y) / b.document.canvas.height * 100}%`, s.style.width = `${e.transform.width / b.document.canvas.width * 100}%`, s.style.height = `${e.transform.height / b.document.canvas.height * 100}%`, s.style.transformOrigin = "center", s.style.transform = `rotate(${e.transform.rotation ?? 0}deg)`, s.style.fontFamily = e.fontFamily, s.style.fontSize = `max(12px, calc(${e.fontSize}px * var(--canvas-scale, 1)))`, s.style.lineHeight = String(e.lineHeight ?? 1.2), s.style.textAlign = e.align ?? "left", s.style.color = jk(e.color) ?? "#000000", S.overlay.append(s), b.editingText = { id: e.id, original: e.text }, s.focus(), s.select();
  let i = !1;
  const c = (l) => {
    if (i) return;
    i = !0;
    const d = s.value;
    s.remove(), b.editingText = null, l && d !== e.text ? he("edit text", { op: "update", id: e.id, text: d }, void 0, t) : mt();
  };
  s.addEventListener("keydown", (l) => {
    l.key === "Escape" ? (l.preventDefault(), c(!1)) : l.key === "Enter" && (l.ctrlKey || l.metaKey) && (l.preventDefault(), c(!0));
  }), s.addEventListener("blur", () => c(!0));
}
function yd(e) {
  pl(() => bC(e));
}
function bC(e) {
  for (const r of fc) r();
  fc = [];
  const t = Ds(), n = uC(t);
  if (!n || e.length === 0) return;
  const o = [
    ["X", n.x, "x"],
    ["Y", n.y, "y"],
    ["W", n.width, "width"],
    ["H", n.height, "height"],
    ["°", e.length === 1 ? e[0]?.transform.rotation ?? 0 : 0, "rotation"]
  ];
  for (const [r, s, i] of o) {
    const c = vt(S.positionFields, {
      id: `position-${i}`,
      label: r,
      type: "number",
      scrub: i === "width" || i === "height" ? { min: 1 } : {},
      value: String(Math.round(s * 10) / 10),
      className: "position-field-input",
      disabled: e.some((l) => !Qe(l)) || i === "rotation" && e.length > 1,
      onCommit: async (l) => {
        const d = Number(l);
        if (Number.isFinite(d))
          if (i === "x" || i === "y") {
            const f = i === "x" ? d - n.x : 0, p = i === "y" ? d - n.y : 0;
            xt("position selection", e.map((h) => ({ op: "move", id: h.id, dx: f, dy: p })));
          } else if (i === "rotation" && e[0])
            he("rotate layer", { op: "rotate", id: e[0].id, degrees: d });
          else {
            if (i === "width" && e.length === 1 && e[0]?.type === "text" && b.project)
              try {
                const h = qt(), v = await Mf(b.project, e[0].id, d);
                xt("resize text box", [{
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
              } : rm(h, n, f), g = v.x - h.x, y = v.y - h.y;
              (g || y) && p.push({ op: "move", id: h.layer.id, dx: g, dy: y }), p.push({
                op: "resize",
                id: h.layer.id,
                width: v.width,
                height: v.height
              });
            }
            xt("resize selection", p);
          }
      }
    });
    fc.push(c);
  }
}
let fc = [];
function Dn(e) {
  const t = e ?? !Ya();
  if (yy(t), !t) return;
  yd(Ft());
  const o = S.inspector.querySelector(".position-button")?.getBoundingClientRect(), r = S.inspector.getBoundingClientRect().left + 8, s = S.structure.getBoundingClientRect().left, i = (o?.right ?? r + 320) - 320;
  S.positionPopover.style.left = `${Math.max(r, Math.min(s - 332, i))}px`, S.positionPopover.style.top = `${Math.min(window.innerHeight - 520, (o?.bottom ?? 100) + 8)}px`, S.positionPopover.querySelector("[data-canvas-anchor]")?.focus();
}
const Cg = "assemblash-layer-clipboard-v1";
function _a() {
  if (!b.project || !b.document || b.selection.length === 0) return !1;
  const e = $e(Me(b.document)), t = new Set(b.selection), n = e.filter(({ layer: o, parent: r }) => t.has(o.id) && (!r || !t.has(r))).map(({ layer: o }) => structuredClone(o));
  return sessionStorage.setItem(Cg, JSON.stringify({ project: b.project, layers: n })), ve(lt("editor.copiedLayers", n.length)), n.length > 0;
}
function Ng() {
  if (!b.project) return null;
  try {
    const e = JSON.parse(sessionStorage.getItem(Cg) ?? "null");
    return e?.project === b.project && Array.isArray(e.layers) ? e.layers : null;
  } catch {
    return null;
  }
}
function Eg() {
  const e = Ng();
  if (!e || !b.project) {
    ve(u("editor.nothingToPaste"), "error");
    return;
  }
  xt("paste layers", [{
    op: "insertLayerTree",
    sourceProject: b.project,
    layers: e,
    position: { at: "root" },
    offsetX: 20,
    offsetY: 20
  }]);
}
function ds(e = "delete selection") {
  const t = Ft();
  t.length === 0 || t.some((n) => !Qe(n)) || xt(e, t.map((n) => ({ op: "delete", id: n.id })));
}
function Zs(e) {
  if (!b.document || b.selection.length !== 1) return;
  const t = b.selection[0], n = $e(Me(b.document)), o = n.find(({ layer: d }) => d.id === t);
  if (!o || !Qe(o.layer)) return;
  const r = o.parent ? n.find(({ layer: d }) => d.id === o.parent)?.layer : null, s = r?.type === "group" ? r.children ?? [] : Me(b.document), i = s.findIndex((d) => d.id === t);
  let c = i;
  if (e === "front" && (c = s.length - 1), e === "forward" && (c = Math.min(s.length - 1, i + 1)), e === "backward" && (c = Math.max(0, i - 1)), e === "back" && (c = 0), c === i) return;
  const l = o.parent ? { at: "in", parent: o.parent, index: c } : { at: "root", index: c };
  he(`send ${e}`, { op: "reorder", id: t, to: l });
}
function us(e, t) {
  Et.open(bd(Ft()), e, t);
}
function bd(e) {
  const t = e.length > 0 && e.every(Qe), n = e.length === 1 ? e[0] : null, o = [], r = (c, l, d, f = !1) => {
    o.push({ kind: "item", key: c, icon: l, disabled: f, run: d });
  }, s = () => {
    o.push({ kind: "separator" });
  };
  n?.type === "text" && (r("context.editText", "ph-pencil-simple", () => br(n), !t), s()), r("context.cut", "ph-scissors", () => {
    _a() && ds("cut layers");
  }, !t), r("context.copy", "ph-copy", () => {
    _a();
  }, e.length === 0), r("context.paste", "ph-clipboard-text", Eg, !Ng()), r("context.duplicate", "ph-copy-simple", () => {
    xt("duplicate", e.map((c) => ({ op: "duplicate", id: c.id })));
  }, !t), r("context.delete", "ph-trash", () => ds(), !t), s(), r("context.bringFront", "ph-arrow-line-up", () => Zs("front"), !n || !t), r("context.bringForward", "ph-arrow-up", () => Zs("forward"), !n || !t), r("context.sendBackward", "ph-arrow-down", () => Zs("backward"), !n || !t), r("context.sendBack", "ph-arrow-line-down", () => Zs("back"), !n || !t), s(), r("context.group", "ph-stack", () => {
    he("group", { op: "group", ids: e.map((c) => c.id) });
  }, e.length < 2 || !t), r("context.ungroup", "ph-stack-minus", () => {
    n && he("ungroup", { op: "ungroup", id: n.id });
  }, n?.type !== "group" || !t);
  const i = e.length > 0 && e.every((c) => c.locked);
  return r(i ? "context.unlock" : "context.lock", i ? "ph-lock-open" : "ph-lock", () => {
    const c = e.filter((l) => !!l.locked === i).map((l) => ({ op: "setLocked", id: l.id, locked: !i }));
    n && c[0] ? he(i ? "unlock layer" : "lock layer", c[0]) : c.length && xt(i ? "unlock layers" : "lock layers", c);
  }, !e.length || e.some((c) => hr(c, !0) !== null)), r(n?.visible === !1 ? "context.show" : "context.hide", n?.visible === !1 ? "ph-eye" : "ph-eye-slash", () => {
    n && he(n.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: n.id, visible: n.visible === !1 });
  }, !n || !t), r("context.rename", "ph-pencil-simple", () => {
    if (!n) return;
    uo("layers");
    const c = S.layers.querySelector(`[data-id="${CSS.escape(n.id)}"]`);
    c && (c.focus(), c.dispatchEvent(new KeyboardEvent("keydown", { key: "F2", bubbles: !0 })));
  }, !n || !t), s(), r("context.alignLeft", "ph-align-left-simple", () => Wo("left"), !t), r("context.alignHorizontalCenters", "ph-align-center-horizontal", () => Wo("centerHorizontal"), !t), r("context.alignRight", "ph-align-right-simple", () => Wo("right"), !t), r("context.alignTop", "ph-align-top-simple", () => Wo("top"), !t), r("context.alignVerticalMiddles", "ph-align-center-vertical", () => Wo("centerVertical"), !t), r("context.alignBottom", "ph-align-bottom-simple", () => Wo("bottom"), !t), r("context.distributeHorizontally", "ph-columns", () => {
    he("distribute horizontally", { op: "distribute", ids: e.map((c) => c.id), axis: "horizontal" });
  }, !t || e.length < 3), r("context.distributeVertically", "ph-rows", () => {
    he("distribute vertically", { op: "distribute", ids: e.map((c) => c.id), axis: "vertical" });
  }, !t || e.length < 3), o;
}
function Wo(e) {
  if (!b.document) return;
  const t = Ft(), n = t.map((i) => i.id);
  if (t.length !== 1) {
    he("align selection", { op: "align", ids: n, edge: e });
    return;
  }
  const o = bg(Ds());
  if (!o) return;
  let r = 0, s = 0;
  e === "left" && (r = -o.x), e === "centerHorizontal" && (r = b.document.canvas.width / 2 - (o.x + o.width / 2)), e === "right" && (r = b.document.canvas.width - (o.x + o.width)), e === "top" && (s = -o.y), e === "centerVertical" && (s = b.document.canvas.height / 2 - (o.y + o.height / 2)), e === "bottom" && (s = b.document.canvas.height - (o.y + o.height)), (r !== 0 || s !== 0) && he("align layer to canvas", { op: "move", id: t[0].id, dx: r, dy: s });
}
function Ba(e) {
  Ge(), xe("open", () => zs(e));
}
const Os = /* @__PURE__ */ new Map();
let Pg = [];
function Di(e) {
  return e.record.state.document?.name ?? Os.get(e.id) ?? e.id;
}
const Tg = J("project-tabs-root"), wo = new Lm(Tg, () => !jt.active && Bm()), wC = rS({
  images: wo,
  activate: (e) => {
    re.active?.id !== e && (Ge(), xe("switch tab", () => zs(e)));
  },
  close: (e) => {
    Ge(), xe("close tab", () => jC(e));
  },
  move: (e, t) => {
    re.move(e, t) && (Wt(), Rn());
  }
}, Tg);
function Wt() {
  wC.setTabs(re.all.map((e) => ({
    id: e.id,
    name: Di(e),
    active: e === re.active,
    changed: e.changed,
    group: e.group,
    revision: e.record.state.document ? e.record.thumbnailRevision : null
  }))), S.home.setAttribute("aria-pressed", String(re.active === null));
}
async function xC(e) {
  const n = (await by(e)).pages.map((s) => s.project), o = Yj(n, re.all.map((s) => s.id));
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
    for (const s of o.toOpen) r.push([s, await ll(s, so(s))]);
  } catch (s) {
    for (const [i] of r) await If(i).catch(() => !1);
    throw s;
  }
  $s();
  for (const [s, i] of r) {
    const { entry: c } = re.open(s, () => ed(s));
    c.record.state.document = i, c.record.thumbnailRevision++;
  }
  re.arrange(o.order), re.setGroup(e, o.pages), await wr(re.find(o.pages[0])), Rn(), ve(u("pageSets.opened", { set: e, count: o.pages.length }));
}
let Uc = Promise.resolve();
function Rg(e) {
  e.layerQuery = os, e.historySnapshot = Qt, e.activeDock = fr, e.addSection = S.addPanel.classList.contains("collapsed") ? null : ps, e.templateDraft = In.draft(), e.templateOpen = e.addSection === "add-template-section" && S.openTemplates.hidden, dg(e);
}
an.configure({
  status: rd,
  discard: jm,
  canSave: qj,
  failedWrites: () => Oc,
  async save(e, t) {
    const n = await jt.outcome("save tabs", async () => {
      if (Oc !== t || b.drag || wt || b.editingText || document.querySelector("[data-scrubbing], [data-unapplied-paint]") || [...ur.values()].some((s) => s.pending))
        throw new Error("unfinished edit");
      un(), Ls(), re.active && Rg(re.active.record);
      const o = Mg();
      await Uc, await Rf(o);
      const r = Xl(await Sf());
      if (r.active !== o.active || JSON.stringify(r.projects) !== JSON.stringify(o.projects))
        throw new Error("the workspace did not confirm the open tabs");
      Hj({
        identity: e,
        active: o.active,
        home: !re.active,
        runs: [...ur.values()],
        tabs: re.all.map(({ id: s, changed: i, group: c, record: l }) => {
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
function Mg() {
  const e = re.serialize();
  return e.active === null && It !== null && re.has(It) && (e.active = It), e;
}
function Rn() {
  const e = Mg();
  Uc = Uc.then(() => Rf(e)).catch((t) => {
    console.error("could not save the open tabs", t);
  });
}
function $s() {
  LC();
  const e = re.active;
  if (!e) return;
  const t = e.record;
  Ge(), un(), Ls(), xg(), Rg(t), b.drag = null, Et.close(), Dn(!1), Mt(), Ig(), fa++, Vc++, Wc++, Bn.clear();
}
function Ig() {
  La(null), pa = null, delete S.canvasImage.dataset.previewName, Da = null, Tn = null, gr();
}
function xo(e) {
  re.activate(e?.id ?? null), e && (rl(e.id), tn.snapshot().visible && (tn.hide(), ps === "add-fonts-section" && fn()), S.canvasEmpty.hidden = !0), It = null;
  const t = e?.record;
  if (b = t?.state ?? Ql(null), Tm(b.document), Pf(b.project, b.document), os = t?.layerQuery ?? "", Qt = t?.historySnapshot ?? null, fr = t?.activeDock ?? "layers", t && !nf) {
    nf = !0;
    const n = $r("view");
    if ((n === "history" || n === "activity" || n === "properties") && (fr = n), !Bt()) {
      const o = $r("drawer");
      o === "closed" ? t.addSection = null : o && fs.some(([r]) => r === o) && (t.addSection = o);
    }
    S.structure.classList.toggle("dock-closed", $r("dock") === "closed"), S.dockToggle.setAttribute("aria-expanded", String(Oi())), Gc = $r("panels") === "hidden";
  }
  if (Ao(), io.setCurrentProject(e?.id ?? null), t && t.addSection !== void 0) {
    if (t.addSection === null) fn();
    else if (t.addSection !== ps || S.addPanel.classList.contains("collapsed")) {
      const n = fs.find(([o]) => o === t.addSection);
      n && Pr(n[0], n[2]);
    }
  }
  Wt();
}
async function zs(e) {
  const t = re.active, n = It;
  if (e && !re.has(e) && !jd()) return;
  if (t && t.id === e) {
    b.selection = [], Mt(), await Kc();
    return;
  }
  if ($s(), e === null) {
    xo(null), or(), Rn();
    return;
  }
  const o = re.find(e);
  if (o) {
    await wr(o), Rn();
    return;
  }
  const { entry: r } = re.open(e, () => ed(e));
  try {
    xo(r), await Kc();
  } catch (s) {
    throw re.close(r.id), xo(null), It = n, t && re.has(t.id) ? await wr(t).catch(() => or()) : or(), s;
  }
  Wt(), Rn();
}
async function wr(e) {
  xo(e);
  const t = e.record;
  if (!b.document) {
    await Kc(t.templateDraft);
    return;
  }
  try {
    await Le();
  } catch (n) {
    throw lo(b.document), n;
  }
  await In.projectChanged(t.templateDraft), t.addSection === "add-template-section" && $i(t.templateOpen), Li(), Wt(), ve(u("projects.opened", { name: Di(e) }));
}
async function jC(e) {
  const t = re.find(e);
  if (!t) return;
  const n = Di(t), o = re.active === t;
  o && $s();
  const { next: r } = re.close(e);
  It === e && (It = re.all[0]?.id ?? null), wo.forget(e), Wt();
  const s = il(e);
  o && await ag(), await s, ad(e), await If(e), o && (r ? await wr(r) : (xo(null), or())), Rn(), ve(u("tabs.closed", { name: n }));
}
async function SC(e) {
  const t = re.find(e);
  if (!t) return;
  const n = re.active === t;
  n && $s();
  const { next: o } = re.close(e);
  It === e && (It = re.all[0]?.id ?? null), wo.forget(e), il(e), ad(e), Xa(e, null), n && (o ? await wr(o) : (xo(null), or())), Wt(), Rn();
}
async function kC(e, t, n) {
  const o = n ? { projects: n.tabs.map((s) => s.id), active: n.active } : Xl(t);
  for (const s of o.projects)
    if (!(re.has(s) || e && e.size <= Hn && !e.has(s)))
      try {
        const i = await ll(s, await Ns(s));
        hs(s, Ve({ project: s, document: i.id }));
        const { entry: c } = re.open(s, () => ed(s));
        c.record.state.document = i;
        const l = n?.tabs.find((d) => d.id === s && d.document === i.id);
        if (l && n) {
          c.changed = l.changed, c.group = l.group, c.record.state.selection = l.selection, c.record.state.pan = l.pan, c.record.state.zoom = l.zoom === null ? null : Ta(l.zoom), c.record.layerQuery = l.layerQuery, c.record.activeDock = l.activeDock, c.record.addSection = l.addSection, c.record.templateOpen = l.templateOpen, c.record.canvasDrafts = new Map(l.pageCanvases ?? []), l.canvas && c.record.canvasDrafts.set(i.id, l.canvas), l.template && (c.record.templateDraft = { ...l.template, values: new Map(l.template.values) });
          for (const d of n.runs)
            d.capture?.project !== s || d.capture.document !== i.id || !Array.isArray(d.rows) || (d.rows = d.rows.map((f) => ({ ...f, key: Ac().key })), ur.set(Pi(d.capture), d));
        }
      } catch (i) {
        console.error(`could not restore the tab of ${s}`, i);
      }
  if (re.size === 0) return;
  const r = re.find(o.active) ?? re.all[0];
  try {
    await wr(r);
  } catch (s) {
    At("open", s);
  }
  Wt(), Rn();
}
function Li() {
  S.renameProject.disabled = !b.project, S.duplicateProject.disabled = !b.project, S.deleteProject.disabled = !b.project, S.reload.disabled = !b.project;
}
async function Kc(e = null) {
  try {
    await Le();
  } catch (t) {
    const n = t instanceof He ? t.details : null, o = n && typeof n.pid == "number" ? n.pid : null;
    if (!(t instanceof He) || t.code !== "projectLocked" || o === null || !b.project)
      throw t;
    const r = Os.get(b.project) ?? b.project;
    if (!window.confirm(u("projects.recoverLockConfirm", { pid: o, tab: r }))) throw t;
    await ry(b.project, o), await Le(), ve(u("projects.recovered"));
  }
  if (await In.projectChanged(e), Li(), Wt(), ve(u("projects.opened", { name: b.document?.name ?? b.project ?? "" })), b.project)
    try {
      const t = await sy(b.project);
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
S.reload.addEventListener("click", () => {
  xe("reload", async () => {
    await Le(), ve(u("projects.refreshed"));
  });
});
S.newProject.addEventListener("click", () => {
  io.setOpen(!1), qm.open();
});
let It = null;
async function Ag() {
  const e = re.active;
  e && ($s(), xo(null), It = e.id, or());
}
function wd() {
  if (!re.active) {
    S.canvasEmpty.scrollTop = 0;
    return;
  }
  Ge(), xe("home", Ag);
}
S.home.addEventListener("click", wd);
J("home-logo").addEventListener("click", wd);
S.agents.addEventListener("click", () => {
  zc.open();
});
const fs = [
  ["add-text-section", "toolbar.textButton", S.addText],
  ["add-shape-section", "toolbar.elementsButton", S.addShape],
  ["add-upload-section", "toolbar.uploadsButton", S.addImage],
  ["add-template-section", "toolbar.templatesButton", S.templatesToggle],
  ["add-fonts-section", "toolbar.fontsButton", S.addFonts]
];
function Dg(e) {
  for (const t of [S.selectTool, S.addText, S.addShape, S.addImage, S.templatesToggle, S.addFonts]) {
    const n = t === e;
    t.classList.toggle("active", n), t.setAttribute("aria-pressed", String(n));
  }
}
let ps = "add-text-section", nf = !1, Gc = !1;
function Bt() {
  return window.matchMedia("(max-width: 900px)").matches;
}
function Oi() {
  return Bt() ? S.structure.classList.contains("mobile-open") : !S.structure.classList.contains("dock-closed");
}
function hn(e) {
  e && oo(!1, !1), Bt() ? S.structure.classList.toggle("mobile-open", e) : (S.structure.classList.toggle("dock-closed", !e), b.project && jr("dock", e ? "open" : "closed")), S.dockToggle.setAttribute("aria-expanded", String(Oi()));
}
function tr() {
  return S.workspace.classList.contains("panels-hidden");
}
function oo(e, t = !0) {
  if (e === tr() || e && S.canvas.hidden) return;
  const n = document.activeElement, o = S.templatesPanel, r = n instanceof HTMLElement && [S.addPanel, S.structure, S.inspector, document.getElementById("selection-tools-root"), S.selectTool.closest(".toolrail"), S.positionPopover, o].some((s) => s?.contains(n));
  S.workspace.classList.toggle("panels-hidden", e), b.project && jr("panels", e ? "hidden" : "shown"), qv(e), e && (Dn(!1), o.classList.contains("open") && (In.setOpen(!1), S.openTemplates.hidden = !1), r && (S.canvas.hidden ? S.panelsToggle.getClientRects().length > 0 ? S.panelsToggle : S.home : S.canvas).focus()), t && ve(e ? u("panels.hiddenStatus", { keys: Cf("panels.toggle") }) : u("panels.shownStatus"));
}
let Kr = null;
function Pr(e = "add-text-section", t = S.addText) {
  oo(!1, !1), ps = e, b.project && !Bt() && jr("drawer", e), pr.setVisible(e === "add-fonts-section");
  const n = document.activeElement;
  n instanceof HTMLButtonElement && !S.addPanel.contains(n) ? Kr = n : (S.addPanel.classList.contains("collapsed") || !Kr) && (Kr = t), S.addPanel.classList.remove("collapsed"), Bt() && hn(!1);
  const o = fs.find(([r]) => r === e)?.[1] ?? "toolbar.textButton";
  S.addPanelTitle.dataset.i18n = o, S.addPanelTitle.textContent = u(o);
  for (const [r] of fs) {
    const s = document.getElementById(r);
    s && (s.hidden = r !== e);
  }
  $i(e === "add-template-section"), S.addPanel.scrollTop = 0, Dg(t);
}
function $i(e = !0) {
  const t = e && In.isVisible();
  In.setOpen(t), S.openTemplates.hidden = t;
}
function fn() {
  b.project && !Bt() && jr("drawer", "closed"), pr.setVisible(!1), S.addPanel.classList.add("collapsed"), Dg(S.selectTool);
}
function CC() {
  const e = Kr;
  fn(), Kr = null, e && e.isConnected && e.getClientRects().length > 0 ? e.focus() : S.canvas.hidden || S.canvas.focus();
}
S.addPanelClose.addEventListener("click", fn);
S.addText.addEventListener("click", () => Pr("add-text-section", S.addText));
S.addShape.addEventListener("click", () => Pr("add-shape-section", S.addShape));
S.addImage.addEventListener("click", () => Pr("add-upload-section", S.addImage));
S.templatesToggle.addEventListener("click", () => Pr("add-template-section", S.templatesToggle));
S.addFonts.addEventListener("click", () => {
  xe("fonts", () => Co());
});
async function Co(e = !1) {
  Pr("add-fonts-section", S.addFonts), await pr.reload(), e && pr.focusInstall();
}
async function NC(e) {
  try {
    return ((await vf()).packs.mono ?? []).find((n) => e.includes(n));
  } catch {
    return;
  }
}
async function EC(e, t) {
  const n = await Ry(), o = (e === "caption" ? await NC(n) : void 0) ?? n[0];
  if (!o) {
    ve(u("fonts.noneInstalled"), "error"), await Co(!0);
    return;
  }
  if (!t) return;
  const r = co(t), s = {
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
  }, l = (await ro(
    t.project,
    Ve(t),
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
    Pe(r)
  )).created?.[0];
  l && (b.selection = [l]);
  const d = { plain: "text.plain", heading: "text.heading", subheading: "text.subheading", body: "text.body", caption: "text.caption" }[e];
  ve(u("editor.addedText", { preset: u(d) })), await Le();
  const f = ss();
  f?.type === "text" && br(f);
}
async function PC(e, t, n) {
  const o = {
    rect: { width: 320, height: 240 },
    ellipse: { width: 320, height: 240 },
    line: { width: 400, height: 24 }
  }[e], r = {
    x: Math.round((n.canvas.width - o.width) / 2),
    y: Math.round((n.canvas.height - o.height) / 2),
    width: o.width,
    height: o.height
  }, s = e === "line" ? { stroke: { color: Fm, width: _m } } : { fill: td }, i = e === "rect" ? { kind: "rect", cornerRadius: 0 } : { kind: e }, l = (await ro(
    t.project,
    Ve(t),
    {
      op: "create",
      position: { at: "root" },
      transform: r,
      type: "shape",
      shape: i,
      ...s
    },
    Pe(n)
  )).created?.[0];
  l && (b.selection = [l]);
  const d = { rect: "shapes.rectangle", ellipse: "shapes.ellipse", line: "shapes.line" }[e];
  ve(u("editor.addedShape", { kind: u(d) })), await Le();
}
async function TC(e, t) {
  const n = co(t), o = 320, r = 240, s = {
    x: Math.round((n.canvas.width - o) / 2),
    y: Math.round((n.canvas.height - r) / 2),
    width: o,
    height: r
  }, c = (await ro(
    t.project,
    Ve(t),
    {
      op: "create",
      position: { at: "root" },
      transform: s,
      type: "shape",
      shape: { kind: "path", d: e },
      fill: td
    },
    Pe(n)
  )).created?.[0];
  c && (b.selection = [c]), ve(u("editor.addedPath")), await Le();
}
S.addPanel.addEventListener("click", (e) => {
  const t = e.target, o = t.closest("[data-text-preset]")?.dataset.textPreset, r = qt();
  o && xe(`add ${o}`, () => EC(o, r));
  const s = t.closest("[data-shape]")?.dataset.shape;
  (s === "rect" || s === "ellipse" || s === "line") && ks(`add ${s}`, (i, c) => PC(s, i, c)), s === "path" && r && js("editor.addPathTitle", "editor.pathDataLabel", "editor.addPathButton", (i) => {
    xe("add path", () => TC(i, r));
  });
});
S.undo.addEventListener("click", () => {
  xe("undo", () => Lg("undo", Df));
});
S.redo.addEventListener("click", () => {
  xe("redo", () => Lg("redo", Ly));
});
async function Lg(e, t) {
  const n = b.project;
  if (!n) return;
  const o = nn(), r = Cn(), s = await t(n);
  if (await Ns(n), b.project !== n) return;
  const i = et.get(n)?.root, c = i && r ? wy(i, o, nn(), r, s.pageId ?? null) : null;
  if (c?.list) {
    await Le(c.page), ve(u(e === "undo" ? "status.undoPagesDone" : "status.redoPagesDone"));
    return;
  }
  ve(u(e === "undo" ? "status.undoDone" : "status.redoDone", { version: s.version })), c && c.page !== r ? await id(c.page) : await Le();
}
S.exportButton.addEventListener("click", () => Hm.open());
xy((e) => Yc(
  e,
  e.type === "image/svg+xml" || e.name.toLowerCase().endsWith(".svg") ? "svg" : "image"
));
jy(RC);
function RC(e) {
  ks("add asset", async (t, n) => {
    const { width: o, height: r } = om(e, n.canvas), s = {
      x: Math.round((n.canvas.width - o) / 2),
      y: Math.round((n.canvas.height - r) / 2),
      width: o,
      height: r
    }, i = e.mediaType === "image/svg+xml" ? { op: "create", position: { at: "root" }, transform: s, type: "svg", asset: e.id } : { op: "create", position: { at: "root" }, transform: s, type: "image", asset: e.id, fit: "contain" }, c = await ro(t.project, Ve(t), i, Pe(n));
    c.created?.length && (b.selection = c.created), ve(u("uploads.addedVersion", { name: Oy(e), version: c.version })), await Le();
  });
}
function Og(e, t) {
  return new Promise((n, o) => {
    jt.enqueue({
      label: e,
      coalesceKey: null,
      run: async () => {
        try {
          await t(), n();
        } catch (r) {
          const s = r instanceof He ? r.code === "malformedRequest" ? r.message : Cs(r) : String(r);
          o(new Error(s));
        }
      },
      onError: (r) => o(r instanceof Error ? r : new Error(String(r)))
    });
  });
}
J("open-generated").addEventListener("click", () => {
  const e = qt();
  if (!e) {
    ve(u("generated.needsProject"), "error");
    return;
  }
  Vm.insert((t) => Og("insert generated layer", async () => {
    const n = co(e), o = await Sy(e.project, Ve(e), t, Pe(n));
    b.selection = [o.layer], ve(u("generated.addedVersion", { version: o.version })), await Le();
  }));
});
function Yc(e, t, n) {
  e && ks(t === "svg" ? "add vector" : "add image", async (o, r) => {
    S.uploadFeedback.textContent = u("uploads.uploading", { name: e.name });
    try {
      const s = await Ka(o.project, Ve(o), e), i = s.asset.mediaType === "image/svg+xml" || t === "svg", { width: c, height: l } = om(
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
      }, h = await ro(
        o.project,
        Ve(o),
        p,
        s.version
      );
      h.created?.length && (b.selection = h.created), ve(u("uploads.addedVersion", { name: e.name, version: h.version })), S.uploadFeedback.textContent = u("uploads.added", { name: e.name }), await Le();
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
  if (!t || !b.document) return;
  const n = S.canvas.getBoundingClientRect();
  if (e.clientX < n.left || e.clientX > n.right || e.clientY < n.top || e.clientY > n.bottom) {
    Yc(t, t.type === "image/svg+xml" ? "svg" : "image");
    return;
  }
  const o = {
    x: (e.clientX - n.left) / n.width * b.document.canvas.width - 150,
    y: (e.clientY - n.top) / n.height * b.document.canvas.height - 100
  };
  Yc(t, t.type === "image/svg+xml" ? "svg" : "image", o);
});
function uo(e) {
  fr = e, b.project && jr("view", e), Dt();
}
S.historyShortcut.addEventListener("click", () => uo("history"));
S.dockToggle.addEventListener("click", () => {
  const e = !Oi();
  hn(e), e && (Bt() && fn(), S.layersTab.focus());
});
S.selectTool.addEventListener("click", () => {
  b.document && (fn(), In.setOpen(!1), Bt() && hn(!1), S.canvas.focus());
});
S.positionClose.addEventListener("click", () => Dn(!1));
S.positionPopover.addEventListener("click", (e) => {
  const t = e.target.closest(
    "[data-canvas-anchor], [data-layout]"
  ), n = t?.dataset.canvasAnchor;
  if (n && !t.disabled && b.selection.length > 0 && b.document) {
    const i = Ds(), c = bg(i);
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
    const f = [], p = d.horizontal === "left" ? 0 : d.horizontal === "right" ? b.document.canvas.width - c.width : (b.document.canvas.width - c.width) / 2, h = d.vertical === "top" ? 0 : d.vertical === "bottom" ? b.document.canvas.height - c.height : (b.document.canvas.height - c.height) / 2;
    for (const v of Ft())
      f.push({ op: "move", id: v.id, dx: p - c.x, dy: h - c.y });
    Dn(!1), iC(`place layer ${t.title.toLowerCase()}`, f);
    return;
  }
  const o = t?.dataset.layout;
  if (!o || t.disabled || b.selection.length === 0) return;
  const r = [...b.selection];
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
  s && (Dn(!1), he("arrange layers", s));
});
document.addEventListener("pointerdown", (e) => {
  const t = e.target;
  Ya() && !S.positionPopover.contains(t) && !S.inspector.contains(t) && Dn(!1), Et.isOpen() && !S.contextMenu.contains(t) && Et.close();
});
S.openTemplates.addEventListener("click", () => {
  if (!In.isVisible()) {
    ve(u("editor.noSlotsHint")), fn(), uo("properties"), hn(!0);
    return;
  }
  $i(!0), S.templatesPanel.scrollIntoView({ block: "nearest" });
});
S.templatesClose.addEventListener("click", () => $i(!1));
S.zoomOut.addEventListener("click", () => Er(Is() / 1.2));
S.zoomIn.addEventListener("click", () => Er(Is() * 1.2));
S.zoomValue.addEventListener("click", () => Er(null));
S.zoom100.addEventListener("click", () => Er(1));
S.zoomFit.addEventListener("click", () => Er(null));
S.panelsToggle.addEventListener("click", () => oo(!tr()));
S.editCanvas.addEventListener("click", () => {
  Et.close(), b.selection = [], Dt(), mt(), ht(), uo("properties"), oo(!1, !1), hn(!0);
});
S.stageViewport.addEventListener("wheel", (e) => {
  if (!(e.ctrlKey || e.metaKey) || (e.preventDefault(), b.drag || S.overlay.querySelector(".selection-marquee"))) return;
  const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? e.deltaY * 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? e.deltaY * S.stageViewport.clientHeight : e.deltaY, n = Math.exp(-t * Math.log(1.1) / 100);
  vC(n, e.clientX, e.clientY);
}, { passive: !1 });
S.stageViewport.addEventListener("scroll", () => {
  !b.document || S.canvas.hidden || !Ls() || (pt && (pt.stale = !0), An(), pt || Es(!0));
}, { passive: !0 });
function $g() {
  S.structure.classList.remove("mobile-open"), Bt() && (pr.setVisible(!1), S.addPanel.classList.add("collapsed")), S.dockToggle.setAttribute("aria-expanded", String(Oi()));
}
const MC = new MutationObserver(Ii);
for (const e of [S.workspace, S.addPanel, S.structure])
  MC.observe(e, { attributes: !0, attributeFilter: ["class"] });
const pc = S.statusChromeRoot.querySelector(".notice-stack");
pc && new ResizeObserver(() => {
  const e = pc.offsetHeight;
  S.workspace.style.setProperty("--notice-height", `${e}px`), S.workspace.toggleAttribute("data-notice", e > 0), Ii();
}).observe(pc);
window.addEventListener("resize", () => {
  Ii(), $g();
});
const IC = new ResizeObserver(Ii);
IC.observe(S.stageViewport);
$g();
let xr = !1, Yo = null, xd = !1, zg = !1, nr = null;
window.addEventListener("keydown", (e) => {
  ["Shift", "Control", "Alt", "Meta"].includes(e.key) || (xd = !0);
}, { capture: !0 });
window.addEventListener("pointerdown", () => {
  xd = !1;
}, { capture: !0 });
window.addEventListener("focusin", () => {
  zg = xd;
}, { capture: !0 });
S.stageViewport.addEventListener("pointermove", (e) => {
  e.pointerType !== "touch" && (nr = { x: e.clientX, y: e.clientY });
}, { passive: !0 });
S.stageViewport.addEventListener("pointerleave", () => {
  nr = null;
});
S.canvas.addEventListener("blur", () => {
  delete S.canvas.dataset.pointerFocus;
});
function AC() {
  if (!nr) return !1;
  const e = document.elementFromPoint(nr.x, nr.y);
  return e !== null && S.stageViewport.contains(e);
}
function DC(e) {
  e.pointerType !== "touch" && (nr = { x: e.clientX, y: e.clientY }), !(!b.document || S.canvas.hidden) && (Va(e.target) || (S.canvas.dataset.pointerFocus = "", document.activeElement !== S.canvas && S.canvas.focus({ preventScroll: !0 })));
}
window.addEventListener("keyup", (e) => {
  yg(e) || e.code === "Space" && (xr && e.preventDefault(), xr = !1, S.stageViewport.classList.remove("pan-ready"));
});
window.addEventListener("blur", () => {
  xr = !1, S.stageViewport.classList.remove("pan-ready"), Yo?.();
});
S.stageViewport.addEventListener("pointerdown", (e) => {
  if (DC(e), e.button !== 1 && !(xr && e.button === 0)) {
    un();
    return;
  }
  e.preventDefault(), e.stopPropagation(), Yo?.();
  let t = { x: e.clientX, y: e.clientY };
  S.stageViewport.classList.add("panning");
  const n = (s) => {
    s.pointerId === e.pointerId && (yC(s.clientX - t.x, s.clientY - t.y), t = { x: s.clientX, y: s.clientY });
  }, o = () => {
    window.removeEventListener("pointermove", n), window.removeEventListener("pointerup", r), window.removeEventListener("pointercancel", r), window.removeEventListener("blur", o), S.stageViewport.classList.remove("panning"), Yo === o && (Yo = null), pt && (un(), An());
  }, r = (s) => {
    if (s.pointerId !== e.pointerId || (o(), e.button !== 0 || s.type !== "pointerup")) return;
    const i = (c) => {
      c.preventDefault(), c.stopPropagation();
    };
    window.addEventListener("click", i, { capture: !0, once: !0 }), window.setTimeout(() => window.removeEventListener("click", i, { capture: !0 }), 0);
  };
  Yo = o, window.addEventListener("pointermove", n), window.addEventListener("pointerup", r), window.addEventListener("pointercancel", r), window.addEventListener("blur", o, { once: !0 });
}, { capture: !0 });
const LC = oj(
  S.stage,
  S.overlay,
  () => !!(b.document && !b.drag && !wt && !b.editingText && !xr && !Yo && !Et.isOpen() && !Ya()),
  (e, t) => {
    !e.length && !b.selection.length || (b.selection = t ? [.../* @__PURE__ */ new Set([...b.selection, ...e])] : e, Dt(), ht(), mt());
  }
), OC = 'button, a[href], summary, [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="tab"], [role="treeitem"]', Fg = 'dialog, [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]';
function $C(e) {
  if (!b.document || S.canvas.hidden || b.editingText || Ze.isOpen() || Et.isOpen()) return !1;
  const t = e instanceof Element ? e : null;
  return !t || t === document.body || t === document.documentElement ? !0 : Va(t) || t.closest(Fg) ? !1 : t === S.canvas || !zg && AC() ? !0 : S.stageViewport.contains(t) && !t.closest(OC);
}
function Va(e) {
  const t = e;
  return t ? t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable : !1;
}
function _g() {
  if (b.drag || wt || b.editingText || Ze.isOpen() || er.isOpen()) return;
  const e = [], t = (s, i, c, l = "commands.actions") => {
    const d = wf.find((f) => f.label === s);
    e.push({
      id: s,
      label: u(s),
      group: u(l),
      icon: i,
      run: c,
      hint: d ? Cf(d.id) : void 0
    });
  };
  t("projects.newButton", "ph-plus", () => S.newProject.click()), t("settings.openButton", "ph-gear-six", () => S.settings.click()), t("shortcuts.title", "ph-keyboard", er.shortcuts), t("agents.dialogTitle", "ph-plugs-connected", () => S.agents.click()), t("fonts.openTools", "ph-text-aa", () => {
    xe("fonts", () => Co());
  });
  const n = b.document;
  if (n) {
    t("home.button", "ph-house", wd), t("export.openButton", "ph-export", () => S.exportButton.click()), t("projects.reloadButton", "ph-arrows-clockwise", () => S.reload.click()), S.undo.disabled || t("history.undo", "ph-arrow-counter-clockwise", () => S.undo.click()), S.redo.disabled || t("history.redo", "ph-arrow-clockwise", () => S.redo.click()), t("shortcuts.panelsToggle", "ph-sidebar", () => S.panelsToggle.click()), t("editor.canvasSizeBackground", "ph-frame-corners", () => S.editCanvas.click());
    for (const [s, i] of [
      ["properties", "properties.tab"],
      ["layers", "layers.tab"],
      ["history", "history.tab"],
      ["activity", "activity.tab"]
    ])
      t(i, "ph-sidebar-simple", () => {
        Bt() && fn(), hn(!0), uo(s);
      });
    for (const [, s, i] of fs)
      i !== S.addFonts && t(s, "ph-plus", () => i.click());
    for (const s of bd(Ft()))
      s.kind === "item" && !s.disabled && t(s.key, s.icon, s.run, "editor.selectionTools");
    t("canvas.zoomFitButton", "ph-corners-out", () => S.zoomFit.click(), "canvas.zoomLabel");
    for (const s of [25, 50, 100, 200, 400, 800])
      e.push({
        id: `zoom-${s}`,
        group: u("canvas.zoomLabel"),
        label: `${s}%`,
        icon: "ph-magnifying-glass",
        run: () => Er(s / 100)
      });
  }
  for (const s of re.all)
    e.push({
      id: `tab-${s.id}`,
      group: u("commands.open"),
      label: Di(s),
      icon: "ph-tabs",
      keywords: s.id,
      run: () => {
        s !== re.active && Ba(s.id);
      }
    });
  for (const s of Pg) {
    const i = s.name || s.id;
    re.has(s.id) || e.push({
      id: `project-${s.id}`,
      group: u("projects.recentLabel"),
      label: i,
      keywords: s.id,
      icon: "ph-folder-open",
      run: () => Ba(s.id)
    }), s.isTemplate && e.push({
      id: `template-${s.id}`,
      group: u("home.useTemplate"),
      label: i,
      keywords: s.id,
      icon: "ph-copy",
      run: () => Sd(s.id, i)
    });
  }
  if (n)
    for (const [s, { layer: i }] of $e(Me(n)).entries())
      e.push({
        id: `layer-${i.id}`,
        group: u("layers.tab"),
        icon: "ph-stack",
        label: Ug(i, s),
        keywords: i.type === "text" ? i.text.slice(0, 160) : i.type,
        run: () => {
          b.document?.id === n.id && Kg(i.id);
        }
      });
  const o = ss(), r = o?.type === "text" && Qe(o);
  for (const s of Un.families)
    e.push({
      id: `font-${s}`,
      group: u(r ? "commands.font" : "commands.browseFont"),
      label: s,
      icon: "ph-text-aa",
      run: () => {
        r && o === ss() && Qe(o) ? o.fontFamily !== s && he("change font", { op: "update", id: o.id, fontFamily: s }) : xe("fonts", async () => {
          await Co();
          const i = document.querySelector(`#font-list [data-family="${CSS.escape(s)}"]`);
          i && (i.tabIndex = -1, i.focus());
        });
      }
    });
  Et.close(), Dn(!1), er.open(e);
}
J("command-palette").addEventListener("click", _g);
window.addEventListener("keydown", (e) => {
  if (er.isOpen() || an.busy() || e.isComposing || e.defaultPrevented) return;
  const t = (d) => Ad(d, e).length > 0, n = e.target instanceof Element && e.target.closest(Fg);
  if (!n && !Ze.isOpen() && !b.editingText && !b.drag && !wt && (t("commands") || t("shortcuts") && !Va(e.target))) {
    e.preventDefault(), t("commands") ? _g() : er.shortcuts();
    return;
  }
  if (!b.project && e.key !== "Escape" || n && !Ze.isOpen() && !Et.isOpen() || yg(e)) return;
  if (e.key === "Escape" && wt) {
    e.preventDefault(), Ge();
    return;
  }
  const o = Ad("panels.toggle", e);
  if (o.includes("global")) {
    e.preventDefault(), oo(!tr());
    return;
  }
  if (Va(e.target)) return;
  if (o.includes("canvas") && e.target === S.canvas && !S.canvas.hidden && !b.editingText && !Ze.isOpen() && !Et.isOpen() && !S.templatesPanel.classList.contains("open") && !(document.activeElement instanceof Element && document.activeElement.closest("[data-resize-handle], .rotation-handle"))) {
    e.preventDefault(), oo(!tr());
    return;
  }
  if (e.target instanceof Element && e.target.closest("button[data-text-align]") && (e.key === "Enter" || e.code === "Space")) return;
  if (e.code === "Space") {
    if (!$C(e.target)) return;
    xr = !0, S.stageViewport.classList.add("pan-ready"), e.preventDefault();
    return;
  }
  if (t("undo") || t("redo")) {
    e.preventDefault(), (e.shiftKey ? S.redo : S.undo).click();
    return;
  }
  if (t("copy")) {
    e.preventDefault(), _a();
    return;
  }
  if (t("cut")) {
    e.preventDefault(), Ft().every(Qe) && _a() && ds("cut layers");
    return;
  }
  if (t("paste")) {
    e.preventDefault(), Eg();
    return;
  }
  if (t("duplicate")) {
    e.preventDefault();
    const d = Ft();
    d.length && d.every(Qe) && xt("duplicate", d.map((f) => ({ op: "duplicate", id: f.id })));
    return;
  }
  if (t("group") || t("ungroup")) {
    e.preventDefault();
    const d = Ft();
    if (e.shiftKey) {
      const f = d.length === 1 && d[0]?.type === "group" ? d[0] : null;
      f && he("ungroup", { op: "ungroup", id: f.id });
    } else d.length > 1 && d.every(Qe) && he("group", { op: "group", ids: d.map((f) => f.id) });
    return;
  }
  if (t("context")) {
    e.preventDefault();
    const d = S.canvas.getBoundingClientRect();
    us(d.left + d.width / 2, d.top + d.height / 2);
    return;
  }
  if (e.key === "Escape") {
    if (Et.isOpen()) {
      Et.close(), S.canvas.focus();
      return;
    }
    if (Ze.isOpen()) {
      Ze.close();
      return;
    }
    if (!S.addPanel.classList.contains("collapsed") && !tr()) {
      e.preventDefault(), CC();
      return;
    }
    b.selection = [], Et.close(), Dn(!1), Dt(), mt(), ht();
    return;
  }
  const r = ss(), s = Ft();
  if (t("edit") && r?.type === "text" && Qe(r)) {
    e.preventDefault(), br(r);
    return;
  }
  if (s.length === 0 || s.some((d) => !Qe(d))) return;
  if (t("delete")) {
    e.preventDefault(), ds();
    return;
  }
  const i = e.shiftKey ? 10 : 1, l = {
    ArrowLeft: [-i, 0],
    ArrowRight: [i, 0],
    ArrowUp: [0, -i],
    ArrowDown: [0, i]
  }[e.key];
  l && (t("nudge") || t("nudgeLarge")) && (e.preventDefault(), xt("nudge selection", s.map((d) => ({
    op: "move",
    id: d.id,
    dx: l[0],
    dy: l[1]
  }))));
});
function or() {
  Ge(), oo(!1, !1), ol(null), S.canvas.hidden = !0, S.canvasControlsRoot.hidden = !0, S.canvasHints.hidden = !0, xg(), pC(), Ig(), ps === "add-fonts-section" && fn(), In.setOpen(!1), S.canvasEmpty.hidden = !1, tn.show(), Li(), S.undo.disabled = !0, S.redo.disabled = !0, S.version.textContent = "–", Dt(), mt(), ht();
}
function jd() {
  return re.size < dr ? !0 : (ve(u("home.tabLimit", { max: dr }), "error"), !1);
}
async function Bg(e) {
  try {
    return await zi(e), !0;
  } catch (t) {
    const n = t instanceof He ? Cs(t) : String(t);
    return ve(u("home.createdClosed", { id: e, error: n }), "error"), tn.refresh(), !1;
  }
}
async function Vg(e, t) {
  try {
    await Promise.all([Wr.pause(e), wo.pause(e), il(e), ag()]);
    const n = await t();
    return Wr.forget(e), wo.forget(e), tn.forget(e), Os.delete(e), n;
  } catch (n) {
    throw rl(e), Wr.resume(e), wo.resume(e), n;
  }
}
function Hg(e, t) {
  js("projects.renameTitle", "common.name", "projects.rename", (n) => {
    xe("rename project", async () => {
      const o = await Vg(e, () => My(e, n));
      ve(u("projects.renamed", { oldName: t ?? e, newName: n }));
      const r = re.find(e);
      r && re.rename(e, o.project) && (r.record.state.project = o.project, $k(e, o.project), ad(e), Xa(e, null), It === e && (It = o.project), rl(o.project), Rn()), await zi(), r && re.active === r && (io.setCurrentProject(o.project), await Le()), Wt();
    });
  });
}
function Sd(e, t) {
  js("projects.duplicateTitle", "common.name", "projects.duplicate", (n) => {
    xe("copy project", async () => {
      if (!jd()) return;
      const o = await ky(e, n);
      await Bg(o.id) && ve(u("projects.duplicated", { name: t ?? e, newName: o.id }));
    });
  });
}
function qg(e, t) {
  const n = t && t !== e ? `${t} (${e})` : e, o = u("projects.deleteConfirm", { name: n });
  window.confirm(o) && xe("delete project", async () => {
    await Vg(e, () => $y(e)), await SC(e), ve(u("projects.deleted", { name: n })), await zi();
  });
}
S.renameProject.addEventListener("click", () => {
  const e = b.project;
  e && (Ze.isOpen() && Ze.close(), Hg(e, b.document?.name ?? null));
});
S.duplicateProject.addEventListener("click", () => {
  const e = b.project;
  e && (Ze.isOpen() && Ze.close(), Sd(e, b.document?.name ?? null));
});
S.deleteProject.addEventListener("click", () => {
  const e = b.project;
  e && (Ze.isOpen() && Ze.close(), qg(e, b.document?.name ?? null));
});
function Ha(e = Hn + 1) {
  return Ga("", e, { sort: "modified" });
}
async function Wg() {
  try {
    io.setPageSets(await iy());
  } catch (e) {
    console.error("could not read the page sets", e);
  }
}
async function zi(e, t = !1) {
  e && (S.search.value = "");
  const n = S.search.value.trim(), o = await (n ? Ga(n) : Ha());
  kd(o.projects, n, o.unreadable), t || (Wg(), e ? await zs(e) : await tn.refresh(n ? void 0 : o));
}
function kd(e, t, n = []) {
  Gg = Zl({ projects: [...e], unreadable: [...n] }), t || (Pg = e);
  for (const o of e) o.name && Os.set(o.id, o.name);
  io.setProjects(e, t, b.project, n);
}
let qa = [], wn = [], Fi = !1, ma = 0, ga = !1;
function Ug(e, t) {
  if (e.name) return e.name;
  const n = tl(e), o = n === "rect" ? "shapes.rectangle" : n === "ellipse" ? "shapes.ellipse" : n === "path" ? "shapes.path" : n === "line" ? "shapes.line" : e.type === "text" ? "toolbar.textButton" : "editor.layerGeneric";
  return `${u(o)} ${be(t + 1)}`;
}
function of(e) {
  const t = /* @__PURE__ */ new Map();
  for (const [n, { layer: o }] of $e(Me(e)).entries())
    t.set(o.id, Ug(o, n));
  return t;
}
function Ao() {
  const e = b.document, t = /* @__PURE__ */ new Map();
  function n(o) {
    const r = re.find(o.project)?.record.state.document;
    if (!(!r || r.id !== o.documentId))
      return t.has(r) || t.set(r, of(r)), t.get(r);
  }
  Zv({
    agents: qa,
    polling: Fi,
    workspace: I0(wn, Os, e ? void 0 : n),
    project: e && b.project ? A0(wn, b.project, e.id, Qt, of(e)) : []
  });
}
function Xc(e) {
  qa = e, yc(e.length);
}
async function rf(e) {
  return b.project !== e.project && await zs(e.project), b.project !== e.project ? !1 : !b.document || b.document.id !== e.documentId ? (ve(u("activity.layerMissing"), "error"), !1) : !0;
}
function Kg(e) {
  const t = b.document && Cy(b.document, e);
  if (!t) {
    ve(u("activity.layerMissing"), "error");
    return;
  }
  b.selection = [e], mt(), ht(), Dt(), Bt() && hn(!1), un();
  const n = Is(), o = Rs();
  b.pan = {
    x: (S.stageViewport.clientWidth + o.left - o.right) / 2 - (t.x + t.width / 2) * n,
    y: (S.stageViewport.clientHeight + o.top - o.bottom) / 2 - (t.y + t.height / 2) * n
  }, gd(b.pan), An(), S.canvas.focus({ preventScroll: !0 });
}
zv({
  open() {
    if (!b.project) {
      Ny();
      return;
    }
    Bt() && fn(), hn(!0), uo("activity"), document.getElementById("activity-tab")?.focus();
  },
  focus(e) {
    xe("focus layer", async () => {
      !e.canFocus || !e.layerId || !await rf(e) || Kg(e.layerId);
    });
  },
  undo(e) {
    xe("undo agent step", async () => {
      if (!(!e.canUndo || !await rf(e))) {
        try {
          const t = await Df(e.project, {
            agentTransaction: e.transaction,
            expectedVersion: e.version
          });
          ve(u("status.undoDone", { version: t.version }));
        } catch (t) {
          if (t instanceof He && (t.code === "agentStepChanged" || t.code === "versionConflict")) {
            await Le(), Cd(), ve(u("activity.agentStepChanged"), "error");
            return;
          }
          throw t;
        }
        await Le();
      }
    });
  }
});
async function Cd() {
  const e = ++ma, t = wn, n = qa;
  try {
    const o = await Ey();
    if (e !== ma || o.type !== "snapshot") return;
    n === qa && Xc(o.agents);
    const r = wn;
    wn = M0(o.activity, t, r);
    for (const { id: s, record: i } of re.all) {
      const c = wn.find((l) => l.project === s && l.documentId === i.state.document?.id);
      c && !r.some((l) => l.transaction === c.transaction && l.project === s) && Gn(!1, { project: s, documentId: c.documentId, edit: c });
    }
    Ao();
  } catch {
    e === ma && Fi && Yg();
  }
}
function zC(e) {
  switch (e.type) {
    case "agents":
      Xc(e.agents), Iy(e.agents);
      return;
    case "snapshot":
      ma++, Xc(e.agents), wn = e.activity.slice().reverse(), Gn(ga), ga && sd(), ga = !0;
      break;
    case "project": {
      const t = e.activity;
      wn = R0(wn, t);
      const n = b.project === t.project && Qn();
      if (Gn(!1, { project: t.project, documentId: t.documentId, edit: t }), t.project === b.project && b.document && t.documentId !== b.document.id && Bu(t.project), n) return;
      break;
    }
    case "assets":
      Gn(!1, e);
      break;
    case "workspace":
      b.project && Bu(b.project), Cd(), Gn(!0);
      return;
  }
  Ao();
}
let Gg = "", sf = !0;
async function Yg() {
  if (sf)
    try {
      const { count: e } = await Py();
      (!ga || Fi) && yc(e);
    } catch (e) {
      e instanceof He && e.code.startsWith("http4") && (sf = !1, yc(null));
    }
}
let xn = null;
function FC(e) {
  return e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || e instanceof HTMLElement && e.isContentEditable;
}
document.addEventListener("input", (e) => {
  e.target === S.search || e.target instanceof Node && S.canvasEmpty.contains(e.target) || FC(e.target) && (xn = e.target);
}, !0);
document.addEventListener("change", (e) => {
  e.target === xn && (xn = null);
}, !0);
document.addEventListener("focusout", (e) => {
  e.target === xn && (xn = null);
}, !0);
function _C() {
  return xn instanceof Node && !xn.isConnected && (xn = null), xn !== null;
}
function Xg() {
  return document.visibilityState === "visible" && !an.busy() && !er.isOpen() && !document.querySelector("[data-scrubbing]") && !b.drag && !wt && !pt && !b.editingText && !_C() && rs() && !document.body.classList.contains("stopped");
}
function Qn() {
  return !$m && Xg();
}
const Pt = /* @__PURE__ */ new Map();
let Fs = !1, Jc = 0, Zc, Qc = !1, Or = 0;
function Gn(e, t) {
  if (rs()) {
    if (e)
      for (const { id: n, record: o } of re.all) {
        const r = o.state.document;
        r && !Pt.has(n) && Pt.set(n, { project: n, documentId: r.id });
      }
    t && re.has(t.project) && Pt.set(t.project, t), (!t || t.project !== b.project) && (Fs = !0, Jc++), _i();
  }
}
function _i(e = 0) {
  Qc || document.visibilityState !== "visible" || !rs() || !Fs && !Pt.size || (window.clearTimeout(Zc), !e && Qn() ? HC() : Zc = window.setTimeout(() => _i(), e || 100));
}
document.addEventListener("visibilitychange", () => {
  !b.project && document.visibilityState === "visible" ? Gn(!1) : _i(), b.project && document.visibilityState === "visible" && sd();
});
async function BC(e) {
  const { project: t, documentId: n, edit: o } = e, r = re.find(t), s = r?.record.state.document;
  if (!r || !s || n !== s.id) return;
  const i = r === re.active, c = i ? Qt : r.record.historySnapshot;
  if (o && o.transaction === c?.entries.at(-1)?.transaction && o.version === Pe(s)) return;
  const l = await jt.outcome(i ? "follow" : "follow tab", async () => {
    const d = await nl(t, Ve({ project: t, document: n }));
    if (re.find(t) !== r || d.id !== n) return;
    if (!Xg() || jt.size) {
      Pt.get(t) === e && Pt.set(t, { ...e });
      return;
    }
    const f = Pe(s) === Pe(d) && JSON.stringify(s) === JSON.stringify(d);
    if (r === re.active)
      f ? og() : lo(d, !0), o?.actor.kind === "agent" && o.version === Pe(d) && Uv([...o.created, ...o.changed], o.actor.detail ?? null, f ? s : d);
    else {
      if (f) return;
      const p = r.record;
      p.state.document = d, p.thumbnailRevision++;
      const h = new Set($e(Me(d)).map(({ layer: v }) => v.id));
      p.state.selection = p.state.selection.filter((v) => h.has(v)), p.historySnapshot = null, re.markChanged(t), b.project || Ao(), Wt();
    }
  }, { background: !0 });
  if (l.status === "refused") {
    const d = l.error;
    if (d instanceof He && d.code === "noSuchProject") {
      Fs = !0;
      return;
    }
    if (d instanceof He && d.code === "noSuchPage") {
      r === re.active && Ti(t);
      return;
    }
    throw d;
  }
}
async function VC() {
  const e = Jc, t = S.search.value.trim(), n = await Ha();
  if (!Qn()) return;
  if (tn.refresh(n, !0), !S.projectMenu.parentElement.hasAttribute("data-open")) {
    const s = t ? await Ga(t) : n;
    if (!Qn() || t !== S.search.value.trim()) return;
    Zl(s) !== Gg && kd(s.projects, t, s.unreadable);
  }
  let o = n.projects, r = Hn + 1;
  for (; o.length === r && re.all.some((s) => !o.some((i) => i.id === s.id)); )
    if (r *= 2, o = (await Ha(r)).projects, !Qn()) return;
  for (const { id: s, record: i } of re.all) {
    const c = i.state.document, l = o.find((d) => d.id === s);
    c && l && l.documentId === c.id && l.version !== Pe(c) && !Pt.has(s) && Pt.set(s, { project: s, documentId: c.id });
  }
  e === Jc && (Fs = !1);
}
async function HC() {
  Qc = !0;
  try {
    const e = b.project && Pt.get(b.project), t = [...Pt.values()];
    e && t.sort((n, o) => +(o === e) - +(n === e));
    for (const n of t) {
      if (!Qn()) break;
      Pt.get(n.project) === n && (await BC(n), Pt.get(n.project) === n && Qn() && Pt.delete(n.project));
    }
    Fs && Qn() && await VC(), Or = 0;
  } catch {
    Or = Math.min(5e3, Or ? Or * 2 : 300);
  } finally {
    Qc = !1, _i(Or);
  }
}
const qC = D0({
  receive: zC,
  polling(e) {
    Fi = e, Ao(), sd();
  },
  poll() {
    document.visibilityState === "visible" && (Cd(), Gn(!1), b.project && et.get(b.project) && Ti(b.project));
  }
});
S.shutdown.addEventListener("click", () => {
  window.confirm(u("projects.stopConfirm")) && xe("stop", async () => {
    await Ty(), qC(), window.clearTimeout(Zc), S.shutdown.disabled = !0, document.body.classList.add("stopped"), ve(u("app.stopped"));
  });
});
xe("start", async () => {
  const [e, t] = await Promise.all([bk, yk]), n = Xl(t).projects.length === 0 ? requestAnimationFrame(() => tn.showLoading()) : null, o = await vk;
  n !== null && cancelAnimationFrame(n), S.shutdown.hidden = !e.canShutdown, mr = pj(e.version), J("setting-version").textContent = e.version, J("setting-executable").textContent = e.executable ?? "—";
  const r = Wg();
  Yg(), Km();
  const s = "error" in o ? null : o;
  s && kd(s.projects, "", s.unreadable);
  const i = await Wj();
  await kC(s ? new Set(s.projects.map((c) => c.id)) : null, t, i?.view), i?.view.home && re.active && await Ag(), re.active || (Wt(), Li(), "error" in o ? tn.showError(o.error) : tn.show(o)), await Promise.all([r, Rk]), i ? i.view.tabs.some((c) => re.find(c.id)?.record.state.document?.id !== c.document) ? ve(u("updates.partial"), "error") : (jm(), ve(
    u(i.rolledBack ? "updates.restored" : "updates.completed", { version: e.version }),
    i.rolledBack ? "error" : "info"
  )) : ve(u("status.ready", { version: e.version }));
});
