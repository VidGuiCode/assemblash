import { m as Df, n as Dc, c as Gn, u as rt, a as ci, b as $f, d as Dv, O as Ia, g as Fo, F as $v, e as Ov, f as Of, A as zf, P as zt, i as zv, h as li, j as Sl, C as Ff, k as _f, l as Bf, R as Vf, o as Hf, s as qf, p as Fv, q as _v, r as Bv, t as Vv, v as Hv, w as qv, x as Uv, y as Wv, z as Kv, B as Gv, D as Kd, E as Yv, G as ac, H as Xv, I as Jv, J as Zv, K as Gd, L as Yd, M as Qv, N as Ma, Q as Ye, S as eb, T as Ie, U as Aa, V as tb, W as Lo, X as Uf, Y as nb, Z as La, _ as di, $ as $c, a0 as ob, a1 as Wf, a2 as rb, a3 as Xd, a4 as sb, a5 as ab, a6 as ib, a7 as Kf, a8 as ha, a9 as cn, aa as cb, ab as lb, ac as Gf, ad as db, ae as ui, af as ub, ag as fb, ah as pb, ai as Yf, aj as os, ak as Jd, al as Zd, am as Xf, an as qe, ao as $e, ap as ls, aq as Da, ar as hb, as as mb, at as Qd, au as gb, av as kl, aw as vb, ax as Jf, ay as rs, az as Oc, aA as fi, aB as $a, aC as Pn, aD as bb, aE as Zr, aF as Dr, aG as Zf, aH as yb, aI as xb, aJ as wb, aK as jb, aL as Sb, aM as Qf, aN as mr, aO as ep, aP as kb, aQ as Cb, aR as pi, aS as eu, aT as tp, aU as Eb, aV as Nb, aW as Pb, aX as Tb, aY as np, aZ as Rb, a_ as Ib, a$ as go, b0 as Mb, b1 as op, b2 as Ab, b3 as rp, b4 as hi, b5 as Lb, b6 as Db, b7 as $b, b8 as sp, b9 as Ob, ba as Cl, bb as zb, bc as _o, bd as El, be as Ps, bf as Fb, bg as ap, bh as Nl, bi as _b, bj as Bb, bk as Vb, bl as Hb, bm as qb, bn as Pl, bo as ip, bp as Ub, bq as Wb, br as Kb, bs as Gb, bt as Yb, bu as cp, bv as Xb, bw as Jb, bx as lp, by as Zb, bz as Tl, bA as dp, bB as Rl, bC as Qb, bD as ey, bE as ty, bF as Il, bG as mi, bH as ny, bI as up, bJ as oy, bK as ry, bL as sy, bM as tu, bN as ay, bO as iy, bP as cy, bQ as ly, bR as dy, bS as uy, bT as fy, bU as py, bV as hy, bW as my, bX as fp, bY as gy, bZ as vy, b_ as by, b$ as zc, c0 as yy, c1 as xy, c2 as wy, c3 as jy, c4 as Sy, c5 as nu, c6 as ky, c7 as Cy, c8 as Ey } from "./chunk-main.js";
import { K as Oa, r as m, M as Ny, z as gi, p as gr, t as Dn, N as Py, O as Ty, f as ve, u as ie, C as pp, F as Bo, Q as Ml, j as i, B as ae, a as Fe, c as Ue, x as Je, b as Qt, S as $t, E as Ry, i as qn, V as vi, D as za, P as Kt, v as hp, W as mp, X as Iy, Y as My, Z as Ay, _ as Al, $ as Ll, U as wn, a0 as vo, d as bt, w as Tt, g as ht, k as Ze, I as Xt, a1 as Fa, l as Ly, H as bi, a2 as $r, h as gp, a3 as Dy, e as yi, A as xn, R as nr, a4 as ou, a5 as ma, L as vp, m as We, n as Me, T as J, o as se, G as je, a6 as $y, J as Dl } from "./chunk-mantine-root.js";
import { u as Oy, I as Vt, T as ru, S as he } from "./chunk-Title.js";
import { t as u, formatCount as Ke, formatNumber as ye, getLocale as Or, setLocale as zy } from "./i18n.js";
function _a(e, t) {
  return (n) => {
    if (typeof n != "string" || n.trim().length === 0) throw new Error(t);
    return `${e}-${n}`;
  };
}
function Fy(e, t) {
  return e in t ? Oa(t[e]) : Oa(e);
}
function _y(e, t) {
  const n = e.map((o) => ({
    value: o,
    px: Fy(o, t)
  }));
  return n.sort((o, r) => o.px - r.px), n;
}
function ir(e) {
  return typeof e == "object" && e !== null ? "base" in e ? e.base : void 0 : e;
}
function io(e, t, n) {
  return t === void 0 && n === void 0 ? e : t !== void 0 && n === void 0 ? Math.max(e, t) : Math.min(t === void 0 && n !== void 0 ? e : Math.max(e, t), n);
}
function By(e, t) {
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
function sr(e) {
  const t = m.useRef(e);
  return m.useEffect(() => {
    t.current = e;
  }), m.useMemo(() => ((...n) => t.current?.(...n)), []);
}
function xi(e, t) {
  const { delay: n, flushOnUnmount: o, leading: r, maxWait: s } = typeof t == "number" ? {
    delay: t,
    flushOnUnmount: !1,
    leading: !1,
    maxWait: void 0
  } : t, a = sr(e), c = m.useRef(0), l = m.useRef(0), d = m.useRef(null), f = m.useMemo(() => {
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
function Vy(e, t) {
  return Ny("(prefers-color-scheme: dark)", e === "dark", t) ? "dark" : "light";
}
const Hy = (e) => (e + 1) % 1e6;
function qy() {
  const [, e] = m.useReducer(Hy, 0);
  return e;
}
function Uy(e, t, n) {
  const o = m.useEffectEvent(t);
  m.useEffect(() => (window.addEventListener(e, o, n), () => window.removeEventListener(e, o, n)), [e]);
}
function bp(e) {
  return {
    x: io(e.x, 0, 1),
    y: io(e.y, 0, 1)
  };
}
function yp(e, t, n = "ltr") {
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
              const D = io((j - R.left) / R.width, 0, 1);
              e({
                x: n === "ltr" ? D : 1 - D,
                y: io((k - R.top) / R.height, 0, 1)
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
function Wy(e, t) {
  if (!e || !t) return !1;
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n += 1) if (!By(e[n], t[n])) return !1;
  return !0;
}
function Ky(e) {
  const t = m.useRef([]), n = m.useRef(0);
  return Wy(t.current, e) || (t.current = e, n.current += 1), [n.current];
}
function su(e, t) {
  m.useEffect(e, Ky(t));
}
function Gy(e, t, n = { autoInvoke: !1 }) {
  const o = m.useRef(null), r = sr(e), s = m.useCallback((...c) => {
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
function Yy(e) {
  const t = m.useRef(void 0);
  return m.useEffect(() => {
    t.current = e;
  }, [e]), t.current;
}
function Xy() {
  const [e, t] = m.useState(!1);
  return gi(() => {
    t(typeof window < "u" && !Jy() && "EyeDropper" in window);
  }, []), {
    supported: e,
    open: m.useCallback((n = {}) => e ? new window.EyeDropper().open(n) : Promise.resolve(void 0), [e])
  };
}
function Jy() {
  return navigator.userAgent.includes("OPR");
}
function Zy(e, t, n) {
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
function Qy() {
  const [e, t] = m.useState(!1);
  return m.useEffect(() => t(!0), []), e;
}
function ex(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function ic(e) {
  return e.current ? e.current.scrollHeight : "auto";
}
function Ba(e) {
  return typeof e == "number" && e > 0;
}
function tx({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    height: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, c = m.useEffectEvent(() => o?.()), l = m.useEffectEvent(() => n?.()), d = m.useRef(null), [f, p] = m.useState(r ? {} : a), [h, v] = m.useState(r ? "entered" : "exited"), g = (j) => {
    Dn.flushSync(() => p(j));
  }, b = (j) => {
    g((k) => ({
      ...k,
      ...j
    }));
  }, x = (j) => {
    const k = e ?? ex(j);
    return { transition: `height ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, w = m.useRef(0);
  gr(() => {
    w.current += 1;
    const j = w.current, k = () => w.current === j;
    e !== 0 && c(), r ? window.requestAnimationFrame(() => {
      !k() || !d.current || (Dn.flushSync(() => v("entering")), b({
        willChange: "height",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !d.current) return;
        const R = ic(d);
        if (!Ba(R)) {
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
      Dn.flushSync(() => v("exiting"));
      const R = ic(d);
      if (!Ba(R)) {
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
        const k = ic(d);
        k === f.height ? g({}) : b({ height: k }), v("entered"), l();
      } else f.height === 0 && (g(a), v("exited"), l());
  };
  return {
    state: h,
    getCollapseProps: (j) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: Df(d, j?.ref),
      onTransitionEnd: C,
      style: {
        boxSizing: "border-box",
        ...j?.style,
        ...f
      }
    })
  };
}
function nx(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function cc(e) {
  return e.current ? e.current.scrollWidth : "auto";
}
function ox({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    width: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, c = m.useEffectEvent(() => o?.()), l = m.useEffectEvent(() => n?.()), d = m.useRef(null), [f, p] = m.useState(r ? {} : a), [h, v] = m.useState(r ? "entered" : "exited"), g = (j) => {
    Dn.flushSync(() => p(j));
  }, b = (j) => {
    g((k) => ({
      ...k,
      ...j
    }));
  }, x = (j) => {
    const k = e ?? nx(j);
    return { transition: `width ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, w = m.useRef(0);
  gr(() => {
    w.current += 1;
    const j = w.current, k = () => w.current === j;
    e !== 0 && c(), r ? window.requestAnimationFrame(() => {
      !k() || !d.current || (Dn.flushSync(() => v("entering")), b({
        willChange: "width",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !d.current) return;
        const R = cc(d);
        if (!Ba(R)) {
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
      Dn.flushSync(() => v("exiting"));
      const R = cc(d);
      if (!Ba(R)) {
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
        const k = cc(d);
        k === f.width ? g({}) : b({ width: k }), v("entered"), l();
      } else f.width === 0 && (g(a), v("exited"), l());
  };
  return {
    state: h,
    getCollapseProps: (j) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: Df(d, j?.ref),
      onTransitionEnd: C,
      style: {
        boxSizing: "border-box",
        ...j?.style,
        ...f
      }
    })
  };
}
function xp() {
  return typeof process < "u" && process.env, "development";
}
function wp(e) {
  const t = /* @__PURE__ */ new Map();
  return (...n) => {
    const o = JSON.stringify(n);
    if (t.has(o)) return t.get(o);
    const r = e(...n);
    return t.set(o, r), r;
  };
}
function rx(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
function ga(e, t = document) {
  const n = t.querySelector(e);
  if (n) return n;
  const o = t.querySelectorAll("*");
  for (let r = 0; r < o.length; r += 1) {
    const s = o[r];
    if (s.shadowRoot) {
      const a = ga(e, s.shadowRoot);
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
function vn(e) {
  if (!e) return document;
  const t = e.getRootNode();
  return t instanceof ShadowRoot || t instanceof Document ? t : document;
}
function Ts(e, t) {
  return typeof e == "boolean" ? e : t.autoContrast;
}
function au(e) {
  const t = document.createElement("style");
  return t.setAttribute("data-mantine-styles", "inline"), t.innerHTML = "*, *::before, *::after {transition: none !important;}", t.setAttribute("data-mantine-disable-transition", "true"), e && t.setAttribute("nonce", e), document.head.appendChild(t), () => document.querySelectorAll("[data-mantine-disable-transition]").forEach((o) => o.remove());
}
function sx({ keepTransitions: e } = {}) {
  const t = m.useRef(Dc), n = m.useRef(-1), o = m.use(Py), r = Ty(), s = m.useRef(r?.());
  if (!o) throw new Error("[@mantine/core] MantineProvider was not found in tree");
  const a = (p) => {
    o.setColorScheme(p), t.current = e ? () => {
    } : au(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, c = () => {
    o.clearColorScheme(), t.current = e ? () => {
    } : au(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, l = Vy("light", { getInitialValueInEffect: !1 }), d = o.colorScheme === "auto" ? l : o.colorScheme, f = m.useCallback(() => a(d === "light" ? "dark" : "light"), [a, d]);
  return m.useEffect(() => () => {
    t.current?.(), window.clearTimeout(n.current);
  }, []), {
    colorScheme: o.colorScheme,
    setColorScheme: a,
    clearColorScheme: c,
    toggleColorScheme: f
  };
}
function Va(e, t) {
  return Array.isArray(e) ? [...e].reduce((n, o) => ({
    ...n,
    ...Va(o, t)
  }), {}) : typeof e == "function" ? e(t) : e ?? {};
}
const ax = {
  transitionDuration: 200,
  transitionTimingFunction: "ease",
  animateOpacity: !0,
  orientation: "vertical",
  keepMounted: !0,
  keepMountedMode: "activity"
}, jp = ve((e) => {
  const { children: t, expanded: n, transitionDuration: o, transitionTimingFunction: r, style: s, onTransitionEnd: a, onTransitionStart: c, animateOpacity: l, keepMounted: d, keepMountedMode: f, ref: p, orientation: h, ...v } = ie("Collapse", ax, e), g = pp(), b = Bo(), x = Ml(), w = b.respectReducedMotion && x ? 0 : o, C = (h === "horizontal" ? ox : tx)({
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
        ...Va(s, b),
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
        ...Va(s, b),
        ...d && f === "display-none" && j ? { display: "none" } : {}
      },
      ref: p
    }),
    children: k
  });
});
jp.displayName = "@mantine/core/Collapse";
const [ix, en] = Gn("ScrollArea.Root component was not found in tree");
function fo(e, t) {
  const n = m.useEffectEvent(t);
  gi(() => {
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
function cx(e) {
  const { style: t, ...n } = e, o = en(), [r, s] = m.useState(0), [a, c] = m.useState(0), l = !!(r && a);
  return fo(o.scrollbarX, () => {
    const d = o.scrollbarX?.offsetHeight || 0;
    o.onCornerHeightChange(d), c(d);
  }), fo(o.scrollbarY, () => {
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
function lx(e) {
  const t = en(), n = !!(t.scrollbarX && t.scrollbarY);
  return t.type !== "scroll" && n ? /* @__PURE__ */ i.jsx(cx, { ...e }) : null;
}
const dx = {
  scrollHideDelay: 1e3,
  type: "hover"
};
function Sp(e) {
  const { type: t, scrollHideDelay: n, scrollbars: o, getStyles: r, ref: s, ...a } = ie("ScrollAreaRoot", dx, e), [c, l] = m.useState(null), [d, f] = m.useState(null), [p, h] = m.useState(null), [v, g] = m.useState(null), [b, x] = m.useState(null), [w, C] = m.useState(0), [j, k] = m.useState(0), [R, D] = m.useState(!1), [O, E] = m.useState(!1), A = rt(s, l);
  return /* @__PURE__ */ i.jsx(ix, {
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
      onScrollbarXEnabledChange: D,
      scrollbarY: b,
      onScrollbarYChange: x,
      scrollbarYEnabled: O,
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
Sp.displayName = "@mantine/core/ScrollAreaRoot";
function kp(e, t) {
  const n = e / t;
  return Number.isNaN(n) ? 0 : n;
}
function wi(e) {
  const t = kp(e.viewport, e.content), n = e.scrollbar.paddingStart + e.scrollbar.paddingEnd, o = (e.scrollbar.size - n) * t;
  return Math.max(o, 18);
}
function Cp(e, t) {
  return (n) => {
    if (e[0] === e[1] || t[0] === t[1]) return t[0];
    const o = (t[1] - t[0]) / (e[1] - e[0]);
    return t[0] + o * (n - e[0]);
  };
}
function ux(e, [t, n]) {
  return Math.min(n, Math.max(t, e));
}
function iu(e, t, n = "ltr") {
  const o = wi(t), r = t.scrollbar.paddingStart + t.scrollbar.paddingEnd, s = t.scrollbar.size - r, a = t.content - t.viewport, c = s - o, l = ux(e, n === "ltr" ? [0, a] : [a * -1, 0]);
  return Cp([0, a], [0, c])(l);
}
function fx(e, t, n, o = "ltr") {
  const r = wi(n), s = r / 2, a = t || s, c = r - a, l = n.scrollbar.paddingStart + a, d = n.scrollbar.size - n.scrollbar.paddingEnd - c, f = n.content - n.viewport, p = o === "ltr" ? [0, f] : [f * -1, 0];
  return Cp([l, d], p)(e);
}
function Ep(e, t) {
  return e > 0 && e < t;
}
function oo(e) {
  return e ? parseInt(e, 10) : 0;
}
function No(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return (o) => {
    e?.(o), (n === !1 || !o.defaultPrevented) && t?.(o);
  };
}
const [px, Np] = Gn("ScrollAreaScrollbar was not found in tree");
function Pp(e) {
  const { sizes: t, hasThumb: n, onThumbChange: o, onThumbPointerUp: r, onThumbPointerDown: s, onThumbPositionChange: a, onDragScroll: c, onWheelScroll: l, onResize: d, ref: f, ...p } = e, h = en(), [v, g] = m.useState(null), b = rt(f, g), x = m.useRef(null), w = m.useRef(""), { viewport: C } = h, j = t.content - t.viewport, k = m.useEffectEvent(l), R = sr(a), D = xi(d, 10), O = (E) => {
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
  ]), m.useEffect(R, [t, R]), fo(v, D), fo(h.content, D), /* @__PURE__ */ i.jsx(px, {
    value: {
      scrollbar: v,
      hasThumb: n,
      onThumbChange: sr(o),
      onThumbPointerUp: sr(r),
      onThumbPositionChange: R,
      onThumbPointerDown: sr(s)
    },
    children: /* @__PURE__ */ i.jsx("div", {
      ...p,
      ref: b,
      "data-mantine-scrollbar": !0,
      style: {
        position: "absolute",
        ...p.style
      },
      onPointerDown: No(e.onPointerDown, (E) => {
        E.preventDefault(), E.button === 0 && (E.target.setPointerCapture(E.pointerId), x.current = v.getBoundingClientRect(), w.current = document.body.style.webkitUserSelect, document.body.style.webkitUserSelect = "none", O(E));
      }),
      onPointerMove: No(e.onPointerMove, O),
      onPointerUp: No(e.onPointerUp, (E) => {
        const A = E.target;
        A.hasPointerCapture(E.pointerId) && (E.preventDefault(), A.releasePointerCapture(E.pointerId));
      }),
      onLostPointerCapture: () => {
        document.body.style.webkitUserSelect = w.current, x.current = null;
      }
    })
  });
}
const Tp = (e) => {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = en(), [c, l] = m.useState(), d = m.useRef(null), f = rt(r, d, a.onScrollbarXChange);
  return m.useEffect(() => {
    d.current && l(getComputedStyle(d.current));
  }, [d]), /* @__PURE__ */ i.jsx(Pp, {
    "data-orientation": "horizontal",
    ...s,
    ref: f,
    sizes: t,
    style: {
      ...o,
      "--sa-thumb-width": `${wi(t)}px`
    },
    onThumbPointerDown: (p) => e.onThumbPointerDown(p.x),
    onDragScroll: (p) => e.onDragScroll(p.x),
    onWheelScroll: (p, h) => {
      if (a.viewport) {
        const v = a.viewport.scrollLeft + p.deltaX;
        e.onWheelScroll(v), Ep(v, h) && p.preventDefault();
      }
    },
    onResize: () => {
      d.current && a.viewport && c && n({
        content: a.viewport.scrollWidth,
        viewport: a.viewport.offsetWidth,
        scrollbar: {
          size: d.current.clientWidth,
          paddingStart: oo(c.paddingLeft),
          paddingEnd: oo(c.paddingRight)
        }
      });
    }
  });
};
Tp.displayName = "@mantine/core/ScrollAreaScrollbarX";
function Rp(e) {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = en(), [c, l] = m.useState(), d = m.useRef(null), f = rt(r, d, a.onScrollbarYChange);
  return m.useEffect(() => {
    d.current && l(window.getComputedStyle(d.current));
  }, []), /* @__PURE__ */ i.jsx(Pp, {
    ...s,
    "data-orientation": "vertical",
    ref: f,
    sizes: t,
    style: {
      "--sa-thumb-height": `${wi(t)}px`,
      ...o
    },
    onThumbPointerDown: (p) => e.onThumbPointerDown(p.y),
    onDragScroll: (p) => e.onDragScroll(p.y),
    onWheelScroll: (p, h) => {
      if (a.viewport) {
        const v = a.viewport.scrollTop + p.deltaY;
        e.onWheelScroll(v), Ep(v, h) && p.preventDefault();
      }
    },
    onResize: () => {
      d.current && a.viewport && c && n({
        content: a.viewport.scrollHeight,
        viewport: a.viewport.offsetHeight,
        scrollbar: {
          size: d.current.clientHeight,
          paddingStart: oo(c.paddingTop),
          paddingEnd: oo(c.paddingBottom)
        }
      });
    }
  });
}
Rp.displayName = "@mantine/core/ScrollAreaScrollbarY";
function ji(e) {
  const { orientation: t = "vertical", ...n } = e, { dir: o } = ci(), r = en(), s = m.useRef(null), a = m.useRef(0), [c, l] = m.useState({
    content: 0,
    viewport: 0,
    scrollbar: {
      size: 0,
      paddingStart: 0,
      paddingEnd: 0
    }
  }), d = kp(c.viewport, c.content), f = {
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
  }, p = (h, v) => fx(h, a.current, c, v);
  return t === "horizontal" ? /* @__PURE__ */ i.jsx(Tp, {
    ...f,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const h = r.viewport.scrollLeft, v = iu(h, c, o);
        s.current.style.transform = `translate3d(${v}px, 0, 0)`;
      }
    },
    onWheelScroll: (h) => {
      r.viewport && (r.viewport.scrollLeft = h);
    },
    onDragScroll: (h) => {
      r.viewport && (r.viewport.scrollLeft = p(h, o));
    }
  }) : t === "vertical" ? /* @__PURE__ */ i.jsx(Rp, {
    ...f,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const h = r.viewport.scrollTop, v = iu(h, c);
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
ji.displayName = "@mantine/core/ScrollAreaScrollbarVisible";
function $l(e) {
  const t = en(), { forceMount: n, ...o } = e, [r, s] = m.useState(!1), a = e.orientation === "horizontal", c = xi(() => {
    if (t.viewport) {
      const l = t.viewport.offsetWidth < t.viewport.scrollWidth, d = t.viewport.offsetHeight < t.viewport.scrollHeight;
      s(a ? l : d);
    }
  }, 10);
  return fo(t.viewport, c), fo(t.content, c), n || r ? /* @__PURE__ */ i.jsx(ji, {
    "data-state": r ? "visible" : "hidden",
    ...o
  }) : null;
}
$l.displayName = "@mantine/core/ScrollAreaScrollbarAuto";
function Ip(e) {
  const { forceMount: t, ...n } = e, o = en(), [r, s] = m.useState(!1);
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
  }, [o.scrollArea, o.scrollHideDelay]), t || r ? /* @__PURE__ */ i.jsx($l, {
    "data-state": r ? "visible" : "hidden",
    ...n
  }) : null;
}
Ip.displayName = "@mantine/core/ScrollAreaScrollbarHover";
function hx(e) {
  const { forceMount: t, ...n } = e, o = en(), r = e.orientation === "horizontal", [s, a] = m.useState("hidden"), c = xi(() => a("idle"), 100);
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
  ]), t || s !== "hidden" ? /* @__PURE__ */ i.jsx(ji, {
    "data-state": s === "hidden" ? "hidden" : "visible",
    ...n,
    onPointerEnter: No(e.onPointerEnter, () => a("interacting")),
    onPointerLeave: No(e.onPointerLeave, () => a("idle"))
  }) : null;
}
function Fc(e) {
  const { forceMount: t, ...n } = e, o = en(), { onScrollbarXEnabledChange: r, onScrollbarYEnabledChange: s } = o, a = e.orientation === "horizontal";
  return m.useEffect(() => (a ? r(!0) : s(!0), () => {
    a ? r(!1) : s(!1);
  }), [
    a,
    r,
    s
  ]), o.type === "hover" ? /* @__PURE__ */ i.jsx(Ip, {
    ...n,
    forceMount: t
  }) : o.type === "scroll" ? /* @__PURE__ */ i.jsx(hx, {
    ...n,
    forceMount: t
  }) : o.type === "auto" ? /* @__PURE__ */ i.jsx($l, {
    ...n,
    forceMount: t
  }) : o.type === "always" ? /* @__PURE__ */ i.jsx(ji, { ...n }) : null;
}
Fc.displayName = "@mantine/core/ScrollAreaScrollbar";
function mx(e, t = () => {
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
function Mp(e) {
  const { style: t, ref: n, ...o } = e, r = en(), s = Np(), { onThumbPositionChange: a } = s, c = rt(n, s.onThumbChange), l = m.useRef(void 0), d = xi(() => {
    l.current && (l.current(), l.current = void 0);
  }, 100);
  return m.useEffect(() => {
    const { viewport: f } = r;
    if (f) {
      const p = () => {
        if (d(), !l.current) {
          const h = mx(f, a);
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
Mp.displayName = "@mantine/core/ScrollAreaThumb";
function _c(e) {
  const { forceMount: t, ...n } = e, o = Np();
  return t || o.hasThumb ? /* @__PURE__ */ i.jsx(Mp, { ...n }) : null;
}
_c.displayName = "@mantine/core/ScrollAreaThumb";
function Ap({ children: e, style: t, ref: n, onWheel: o, ...r }) {
  const s = en(), a = rt(n, s.onViewportChange), c = (l) => {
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
Ap.displayName = "@mantine/core/ScrollAreaViewport";
var Ol = {
  root: "m_d57069b5",
  content: "m_b1336c6",
  viewport: "m_c0783ff9",
  viewportInner: "m_f8f631dd",
  scrollbar: "m_c44ba933",
  thumb: "m_d8b5e363",
  corner: "m_21657268"
};
const Lp = {
  scrollHideDelay: 1e3,
  type: "hover",
  scrollbars: "xy"
}, Dp = Ue((e, { scrollbarSize: t, overscrollBehavior: n, scrollbars: o }) => {
  let r = n;
  return n && o && (o === "x" ? r = `${n} auto` : o === "y" && (r = `auto ${n}`)), { root: {
    "--scrollarea-scrollbar-size": Je(t),
    "--scrollarea-over-scroll-behavior": r
  } };
}), kn = ve((e) => {
  const t = ie("ScrollArea", Lp, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, scrollbarSize: c, vars: l, type: d, scrollHideDelay: f, viewportProps: p, viewportRef: h, onScrollPositionChange: v, children: g, offsetScrollbars: b, scrollbars: x, onBottomReached: w, onTopReached: C, onLeftReached: j, onRightReached: k, overscrollBehavior: R, startScrollPosition: D, verticalScrollbarPosition: O, attributes: E, ...A } = t, [P, _] = m.useState(!1), [F, B] = m.useState(!1), [$, V] = m.useState(!1), I = m.useRef(!0), N = m.useRef(!1), M = m.useRef(!0), T = m.useRef(!1), z = Fe({
    name: "ScrollArea",
    props: t,
    classes: Ol,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: E,
    vars: l,
    varsResolver: Dp
  }), H = m.useRef(null), [L, q] = m.useState(null), X = m.useCallback((re) => {
    q((ue) => ue === re ? ue : re);
  }, []), ne = $f([
    h,
    H,
    X
  ]);
  return fo(b === "present" ? L : null, () => {
    const re = H.current;
    re && (B(re.scrollHeight > re.clientHeight), V(re.scrollWidth > re.clientWidth));
  }), gi(() => {
    D && H.current && H.current.scrollTo({
      left: D.x ?? 0,
      top: D.y ?? 0
    });
  }, []), /* @__PURE__ */ i.jsxs(Sp, {
    getStyles: z,
    type: d === "never" ? "always" : d,
    scrollHideDelay: f,
    scrollbars: x,
    ...z("root"),
    ...A,
    children: [
      /* @__PURE__ */ i.jsx(Ap, {
        ...p,
        ...z("viewport", { style: p?.style }),
        ref: ne,
        "data-offset-scrollbars": b === !0 ? "xy" : b || void 0,
        "data-scrollbars": x || void 0,
        "data-vertical-scrollbar-position": O || void 0,
        "data-horizontal-hidden": b === "present" && !$ ? "true" : void 0,
        "data-vertical-hidden": b === "present" && !F ? "true" : void 0,
        onScroll: (re) => {
          p?.onScroll?.(re), v?.({
            x: re.currentTarget.scrollLeft,
            y: re.currentTarget.scrollTop
          });
          const { scrollTop: ue, scrollHeight: fe, clientHeight: Ee, scrollLeft: te, scrollWidth: G, clientWidth: ce } = re.currentTarget, pe = ue - (fe - Ee) >= -0.8, me = ue === 0;
          pe && !N.current && w?.(), me && !I.current && C?.(), N.current = pe, I.current = me;
          const ee = te - (G - ce) >= -0.8, K = te === 0;
          ee && !T.current && k?.(), K && !M.current && j?.(), T.current = ee, M.current = K;
        },
        children: g
      }),
      (x === "xy" || x === "x") && /* @__PURE__ */ i.jsx(Fc, {
        ...z("scrollbar"),
        orientation: "horizontal",
        "data-vertical-scrollbar-position": O || void 0,
        "data-hidden": d === "never" || b === "present" && !$ ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => _(!0),
        onMouseLeave: () => _(!1),
        children: /* @__PURE__ */ i.jsx(_c, { ...z("thumb") })
      }),
      (x === "xy" || x === "y") && /* @__PURE__ */ i.jsx(Fc, {
        ...z("scrollbar"),
        orientation: "vertical",
        "data-vertical-scrollbar-position": O || void 0,
        "data-hidden": d === "never" || b === "present" && !F ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => _(!0),
        onMouseLeave: () => _(!1),
        children: /* @__PURE__ */ i.jsx(_c, { ...z("thumb") })
      }),
      /* @__PURE__ */ i.jsx(lx, {
        ...z("corner"),
        "data-vertical-scrollbar-position": O || void 0,
        "data-hovered": P || void 0,
        "data-hidden": d === "never" || void 0
      })
    ]
  });
});
kn.displayName = "@mantine/core/ScrollArea";
const zl = ve((e) => {
  const { children: t, classNames: n, styles: o, scrollbarSize: r, scrollHideDelay: s, type: a, dir: c, offsetScrollbars: l, overscrollBehavior: d, viewportRef: f, onScrollPositionChange: p, unstyled: h, variant: v, viewportProps: g, scrollbars: b, style: x, vars: w, onBottomReached: C, onTopReached: j, startScrollPosition: k, verticalScrollbarPosition: R, onOverflowChange: D, ...O } = ie("ScrollAreaAutosize", Lp, e), E = m.useRef(null), [A, P] = m.useState(null), _ = m.useCallback((I) => {
    P((N) => N === I ? N : I);
  }, []), F = $f([
    f,
    E,
    _
  ]), B = m.useRef(!1), $ = m.useRef(!1), V = m.useEffectEvent(() => {
    const I = E.current;
    if (!I || !D) return;
    const N = I.scrollHeight > I.clientHeight;
    N !== B.current && ($.current ? D(N) : ($.current = !0, N && D(!0)), B.current = N);
  });
  return fo(D ? A : null, V), /* @__PURE__ */ i.jsx(ae, {
    ...O,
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
        viewportRef: F,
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
kn.classes = Ol;
kn.varsResolver = Dp;
zl.displayName = "@mantine/core/ScrollAreaAutosize";
zl.classes = Ol;
kn.Autosize = zl;
const gx = {
  duration: 100,
  transition: "fade"
};
function cu(e, t) {
  return {
    ...gx,
    ...t,
    ...e
  };
}
const [vx, Yn] = Gn("ModalBase component was not found in tree");
function bx({ opened: e, transitionDuration: t }) {
  const [n, o] = m.useState(e), r = m.useRef(-1), s = Ml() ? 0 : t;
  return m.useEffect(() => (e ? (o(!0), window.clearTimeout(r.current)) : s === 0 ? o(!1) : r.current = window.setTimeout(() => o(!1), s), () => window.clearTimeout(r.current)), [e, s]), n;
}
function yx({ id: e, transitionProps: t, opened: n, trapFocus: o, closeOnEscape: r, onClose: s, returnFocus: a, handledEscapeEvents: c }) {
  const l = Qt(e), [d, f] = m.useState(!1), [p, h] = m.useState(!1), v = typeof t?.duration == "number" ? t?.duration : 200, g = bx({
    opened: n,
    transitionDuration: v
  });
  return Uy("keydown", (b) => {
    b.key === "Escape" && r && !b.isComposing && n && !c?.has(b) && b.target?.getAttribute("data-mantine-stop-propagation") !== "true" && (c?.add(b), s());
  }, { capture: !0 }), Dv({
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
var bn = function() {
  return bn = Object.assign || function(t) {
    for (var n, o = 1, r = arguments.length; o < r; o++) {
      n = arguments[o];
      for (var s in n) Object.prototype.hasOwnProperty.call(n, s) && (t[s] = n[s]);
    }
    return t;
  }, bn.apply(this, arguments);
};
function $p(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
function xx(e, t, n) {
  if (n || arguments.length === 2) for (var o = 0, r = t.length, s; o < r; o++)
    (s || !(o in t)) && (s || (s = Array.prototype.slice.call(t, 0, o)), s[o] = t[o]);
  return e.concat(s || Array.prototype.slice.call(t));
}
var va = "right-scroll-bar-position", ba = "width-before-scroll-bar", wx = "with-scroll-bars-hidden", jx = "--removed-body-scroll-bar-size";
function lc(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function Sx(e, t) {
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
var kx = typeof window < "u" ? m.useLayoutEffect : m.useEffect, lu = /* @__PURE__ */ new WeakMap();
function Cx(e, t) {
  var n = Sx(null, function(o) {
    return e.forEach(function(r) {
      return lc(r, o);
    });
  });
  return kx(function() {
    var o = lu.get(n);
    if (o) {
      var r = new Set(o), s = new Set(e), a = n.current;
      r.forEach(function(c) {
        s.has(c) || lc(c, null);
      }), s.forEach(function(c) {
        r.has(c) || lc(c, a);
      });
    }
    lu.set(n, e);
  }, [e]), n;
}
function Ex(e) {
  return e;
}
function Nx(e, t) {
  t === void 0 && (t = Ex);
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
function Px(e) {
  e === void 0 && (e = {});
  var t = Nx(null);
  return t.options = bn({ async: !0, ssr: !1 }, e), t;
}
var Op = function(e) {
  var t = e.sideCar, n = $p(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var o = t.read();
  if (!o)
    throw new Error("Sidecar medium not found");
  return m.createElement(o, bn({}, n));
};
Op.isSideCarExport = !0;
function Tx(e, t) {
  return e.useMedium(t), Op;
}
var zp = Px(), dc = function() {
}, Si = m.forwardRef(function(e, t) {
  var n = m.useRef(null), o = m.useState({
    onScrollCapture: dc,
    onWheelCapture: dc,
    onTouchMoveCapture: dc
  }), r = o[0], s = o[1], a = e.forwardProps, c = e.children, l = e.className, d = e.removeScrollBar, f = e.enabled, p = e.shards, h = e.sideCar, v = e.noRelative, g = e.noIsolation, b = e.inert, x = e.allowPinchZoom, w = e.as, C = w === void 0 ? "div" : w, j = e.gapMode, k = $p(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), R = h, D = Cx([n, t]), O = bn(bn({}, k), r);
  return m.createElement(
    m.Fragment,
    null,
    f && m.createElement(R, { sideCar: zp, removeScrollBar: d, shards: p, noRelative: v, noIsolation: g, inert: b, setCallbacks: s, allowPinchZoom: !!x, lockRef: n, gapMode: j }),
    a ? m.cloneElement(m.Children.only(c), bn(bn({}, O), { ref: D })) : m.createElement(C, bn({}, O, { className: l, ref: D }), c)
  );
});
Si.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
Si.classNames = {
  fullWidth: ba,
  zeroRight: va
};
var Rx = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function Ix() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = Rx();
  return t && e.setAttribute("nonce", t), e;
}
function Mx(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function Ax(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var Lx = function() {
  var e = 0, t = null;
  return {
    add: function(n) {
      e == 0 && (t = Ix()) && (Mx(t, n), Ax(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, Dx = function() {
  var e = Lx();
  return function(t, n) {
    m.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && n]);
  };
}, Fp = function() {
  var e = Dx(), t = function(n) {
    var o = n.styles, r = n.dynamic;
    return e(o, r), null;
  };
  return t;
}, $x = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, uc = function(e) {
  return parseInt(e || "", 10) || 0;
}, Ox = function(e) {
  var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], o = t[e === "padding" ? "paddingTop" : "marginTop"], r = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [uc(n), uc(o), uc(r)];
}, zx = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return $x;
  var t = Ox(e), n = document.documentElement.clientWidth, o = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, o - n + t[2] - t[0])
  };
}, Fx = Fp(), cr = "data-scroll-locked", _x = function(e, t, n, o) {
  var r = e.left, s = e.top, a = e.right, c = e.gap;
  return n === void 0 && (n = "margin"), `
  .`.concat(wx, ` {
   overflow: hidden `).concat(o, `;
   padding-right: `).concat(c, "px ").concat(o, `;
  }
  body[`).concat(cr, `] {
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
  
  .`).concat(va, ` {
    right: `).concat(c, "px ").concat(o, `;
  }
  
  .`).concat(ba, ` {
    margin-right: `).concat(c, "px ").concat(o, `;
  }
  
  .`).concat(va, " .").concat(va, ` {
    right: 0 `).concat(o, `;
  }
  
  .`).concat(ba, " .").concat(ba, ` {
    margin-right: 0 `).concat(o, `;
  }
  
  body[`).concat(cr, `] {
    `).concat(jx, ": ").concat(c, `px;
  }
`);
}, du = function() {
  var e = parseInt(document.body.getAttribute(cr) || "0", 10);
  return isFinite(e) ? e : 0;
}, Bx = function() {
  m.useEffect(function() {
    return document.body.setAttribute(cr, (du() + 1).toString()), function() {
      var e = du() - 1;
      e <= 0 ? document.body.removeAttribute(cr) : document.body.setAttribute(cr, e.toString());
    };
  }, []);
}, Vx = function(e) {
  var t = e.noRelative, n = e.noImportant, o = e.gapMode, r = o === void 0 ? "margin" : o;
  Bx();
  var s = m.useMemo(function() {
    return zx(r);
  }, [r]);
  return m.createElement(Fx, { styles: _x(s, !t, r, n ? "" : "!important") });
}, Bc = !1;
if (typeof window < "u")
  try {
    var ea = Object.defineProperty({}, "passive", {
      get: function() {
        return Bc = !0, !0;
      }
    });
    window.addEventListener("test", ea, ea), window.removeEventListener("test", ea, ea);
  } catch {
    Bc = !1;
  }
var Xo = Bc ? { passive: !1 } : !1, Hx = function(e) {
  return e.tagName === "TEXTAREA";
}, _p = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var n = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    n[t] !== "hidden" && // contains scroll inside self
    !(n.overflowY === n.overflowX && !Hx(e) && n[t] === "visible")
  );
}, qx = function(e) {
  return _p(e, "overflowY");
}, Ux = function(e) {
  return _p(e, "overflowX");
}, uu = function(e, t) {
  var n = t.ownerDocument, o = t;
  do {
    typeof ShadowRoot < "u" && o instanceof ShadowRoot && (o = o.host);
    var r = Bp(e, o);
    if (r) {
      var s = Vp(e, o), a = s[1], c = s[2];
      if (a > c)
        return !0;
    }
    o = o.parentNode;
  } while (o && o !== n.body);
  return !1;
}, Wx = function(e) {
  var t = e.scrollTop, n = e.scrollHeight, o = e.clientHeight;
  return [
    t,
    n,
    o
  ];
}, Kx = function(e) {
  var t = e.scrollLeft, n = e.scrollWidth, o = e.clientWidth;
  return [
    t,
    n,
    o
  ];
}, Bp = function(e, t) {
  return e === "v" ? qx(t) : Ux(t);
}, Vp = function(e, t) {
  return e === "v" ? Wx(t) : Kx(t);
}, Gx = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, Yx = function(e, t, n, o, r) {
  var s = Gx(e, window.getComputedStyle(t).direction), a = s * o, c = n.target, l = t.contains(c), d = !1, f = a > 0, p = 0, h = 0;
  do {
    if (!c)
      break;
    var v = Vp(e, c), g = v[0], b = v[1], x = v[2], w = b - x - s * g;
    (g || w) && Bp(e, c) && (p += w, h += g);
    var C = c.parentNode;
    c = C && C.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? C.host : C;
  } while (
    // portaled content
    !l && c !== document.body || // self content
    l && (t.contains(c) || t === c)
  );
  return (f && Math.abs(p) < 1 || !f && Math.abs(h) < 1) && (d = !0), d;
}, ta = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, fu = function(e) {
  return [e.deltaX, e.deltaY];
}, pu = function(e) {
  return e && "current" in e ? e.current : e;
}, Xx = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, Jx = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, Zx = 0, Jo = [];
function Qx(e) {
  var t = m.useRef([]), n = m.useRef([0, 0]), o = m.useRef(), r = m.useState(Zx++)[0], s = m.useState(Fp)[0], a = m.useRef(e);
  m.useEffect(function() {
    a.current = e;
  }, [e]), m.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(r));
      var b = xx([e.lockRef.current], (e.shards || []).map(pu), !0).filter(Boolean);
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
    var w = ta(b), C = n.current, j = "deltaX" in b ? b.deltaX : C[0] - w[0], k = "deltaY" in b ? b.deltaY : C[1] - w[1], R, D = b.target, O = Math.abs(j) > Math.abs(k) ? "h" : "v";
    if ("touches" in b && O === "h" && D.type === "range")
      return !1;
    var E = window.getSelection(), A = E && E.anchorNode, P = A ? A === D || A.contains(D) : !1;
    if (P)
      return !1;
    var _ = uu(O, D);
    if (!_)
      return !0;
    if (_ ? R = O : (R = O === "v" ? "h" : "v", _ = uu(O, D)), !_)
      return !1;
    if (!o.current && "changedTouches" in b && (j || k) && (o.current = R), !R)
      return !0;
    var F = o.current || R;
    return Yx(F, x, b, F === "h" ? j : k);
  }, []), l = m.useCallback(function(b) {
    var x = b;
    if (!(!Jo.length || Jo[Jo.length - 1] !== s)) {
      var w = "deltaY" in x ? fu(x) : ta(x), C = t.current.filter(function(R) {
        return R.name === x.type && (R.target === x.target || x.target === R.shadowParent) && Xx(R.delta, w);
      })[0];
      if (C && C.should) {
        x.cancelable && x.preventDefault();
        return;
      }
      if (!C) {
        var j = (a.current.shards || []).map(pu).filter(Boolean).filter(function(R) {
          return R.contains(x.target);
        }), k = j.length > 0 ? c(x, j[0]) : !a.current.noIsolation;
        k && x.cancelable && x.preventDefault();
      }
    }
  }, []), d = m.useCallback(function(b, x, w, C) {
    var j = { name: b, delta: x, target: w, should: C, shadowParent: ew(w) };
    t.current.push(j), setTimeout(function() {
      t.current = t.current.filter(function(k) {
        return k !== j;
      });
    }, 1);
  }, []), f = m.useCallback(function(b) {
    n.current = ta(b), o.current = void 0;
  }, []), p = m.useCallback(function(b) {
    d(b.type, fu(b), b.target, c(b, e.lockRef.current));
  }, []), h = m.useCallback(function(b) {
    d(b.type, ta(b), b.target, c(b, e.lockRef.current));
  }, []);
  m.useEffect(function() {
    return Jo.push(s), e.setCallbacks({
      onScrollCapture: p,
      onWheelCapture: p,
      onTouchMoveCapture: h
    }), document.addEventListener("wheel", l, Xo), document.addEventListener("touchmove", l, Xo), document.addEventListener("touchstart", f, Xo), function() {
      Jo = Jo.filter(function(b) {
        return b !== s;
      }), document.removeEventListener("wheel", l, Xo), document.removeEventListener("touchmove", l, Xo), document.removeEventListener("touchstart", f, Xo);
    };
  }, []);
  var v = e.removeScrollBar, g = e.inert;
  return m.createElement(
    m.Fragment,
    null,
    g ? m.createElement(s, { styles: Jx(r) }) : null,
    v ? m.createElement(Vx, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function ew(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const tw = Tx(zp, Qx);
var Hp = m.forwardRef(function(e, t) {
  return m.createElement(Si, bn({}, e, { ref: t, sideCar: tw }));
});
Hp.classNames = Si.classNames;
function qp({ keepMounted: e, keepMountedMode: t = "activity", opened: n, onClose: o, id: r, transitionProps: s, onExitTransitionEnd: a, onEnterTransitionEnd: c, trapFocus: l, closeOnEscape: d, returnFocus: f, closeOnClickOutside: p, withinPortal: h, portalProps: v, lockScroll: g, children: b, zIndex: x, shadow: w, padding: C, __vars: j, unstyled: k, removeScrollProps: R, __handledEscapeEvents: D, ...O }) {
  const { _id: E, titleMounted: A, bodyMounted: P, shouldLockScroll: _, setTitleMounted: F, setBodyMounted: B } = yx({
    id: r,
    transitionProps: s,
    opened: n,
    trapFocus: l,
    closeOnEscape: d,
    onClose: o,
    returnFocus: f,
    handledEscapeEvents: D
  }), { key: $, ...V } = R || {};
  return /* @__PURE__ */ i.jsx(Ia, {
    ...v,
    withinPortal: h,
    children: /* @__PURE__ */ i.jsx(vx, {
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
        setTitleMounted: F,
        setBodyMounted: B,
        trapFocus: l,
        closeOnEscape: d,
        zIndex: x,
        unstyled: k
      },
      children: /* @__PURE__ */ i.jsx(Hp, {
        enabled: _ && g,
        ...V,
        children: /* @__PURE__ */ i.jsx(ae, {
          ...O,
          id: E,
          __vars: {
            ...j,
            "--mb-z-index": (x || Fo("modal")).toString(),
            "--mb-shadow": Ry(w),
            "--mb-padding": $t(C)
          },
          children: b
        })
      }, $)
    })
  });
}
qp.displayName = "@mantine/core/ModalBase";
function nw() {
  const e = Yn();
  return m.useEffect(() => (e.setBodyMounted(!0), () => e.setBodyMounted(!1)), []), e.getBodyId();
}
var vr = {
  title: "m_615af6c9",
  header: "m_b5489c3c",
  inner: "m_60c222c7",
  content: "m_fd1ab0aa",
  close: "m_606cb269",
  body: "m_5df29311"
};
function Up({ className: e, ...t }) {
  const n = nw(), o = Yn();
  return /* @__PURE__ */ i.jsx(ae, {
    id: n,
    className: qn({ [vr.body]: !o.unstyled }, e),
    ...t
  });
}
Up.displayName = "@mantine/core/ModalBaseBody";
function Wp({ className: e, onClick: t, ...n }) {
  const o = Yn();
  return /* @__PURE__ */ i.jsx(vi, {
    ...n,
    onClick: (r) => {
      o.onClose(), t?.(r);
    },
    className: qn({ [vr.close]: !o.unstyled }, e),
    unstyled: o.unstyled
  });
}
Wp.displayName = "@mantine/core/ModalBaseCloseButton";
function Kp({ transitionProps: e, className: t, innerProps: n, onKeyDown: o, style: r, ref: s, ...a }) {
  const c = Yn();
  return /* @__PURE__ */ i.jsx(za, {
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
      className: qn({ [vr.inner]: !c.unstyled }, n.className),
      children: /* @__PURE__ */ i.jsx($v, {
        active: c.opened && c.trapFocus,
        innerRef: s,
        children: /* @__PURE__ */ i.jsx(Kt, {
          ...a,
          component: "section",
          role: "dialog",
          tabIndex: -1,
          "aria-modal": !0,
          "aria-describedby": c.bodyMounted ? c.getBodyId() : void 0,
          "aria-labelledby": c.titleMounted ? c.getTitleId() : void 0,
          style: [r, l],
          className: qn({ [vr.content]: !c.unstyled }, t),
          unstyled: c.unstyled,
          children: a.children
        })
      })
    })
  });
}
Kp.displayName = "@mantine/core/ModalBaseContent";
function Gp({ className: e, ...t }) {
  const n = Yn();
  return /* @__PURE__ */ i.jsx(ae, {
    component: "header",
    className: qn({ [vr.header]: !n.unstyled }, e),
    ...t
  });
}
Gp.displayName = "@mantine/core/ModalBaseHeader";
const ow = {
  duration: 200,
  timingFunction: "ease",
  transition: "fade"
};
function rw(e) {
  const t = Yn();
  return {
    ...ow,
    ...t.transitionProps,
    ...e
  };
}
function Yp({ onClick: e, transitionProps: t, style: n, visible: o, ...r }) {
  const s = Yn(), a = rw(t);
  return /* @__PURE__ */ i.jsx(za, {
    mounted: o !== void 0 ? o : s.opened,
    ...a,
    transition: "fade",
    children: (c) => /* @__PURE__ */ i.jsx(Ov, {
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
Yp.displayName = "@mantine/core/ModalBaseOverlay";
function sw() {
  const e = Yn();
  return m.useEffect(() => (e.setTitleMounted(!0), () => e.setTitleMounted(!1)), []), e.getTitleId();
}
function Xp({ className: e, ...t }) {
  const n = sw(), o = Yn();
  return /* @__PURE__ */ i.jsx(ae, {
    component: "h2",
    className: qn({ [vr.title]: !o.unstyled }, e),
    id: n,
    ...t
  });
}
Xp.displayName = "@mantine/core/ModalBaseTitle";
function aw({ children: e }) {
  return /* @__PURE__ */ i.jsx(i.Fragment, { children: e });
}
const iw = {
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
var Jp = { root: "m_8bffd616" };
const Po = hp((e) => {
  const t = ie("Flex", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, gap: l, rowGap: d, columnGap: f, align: p, justify: h, wrap: v, direction: g, attributes: b, ...x } = t, w = Fe({
    name: "Flex",
    classes: Jp,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: c
  }), C = Bo(), j = mp(), k = Iy({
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
    data: iw
  }), R = My(), D = R && k.hasResponsiveStyles ? Ay(k.styles, k.media) : j;
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [k.hasResponsiveStyles && /* @__PURE__ */ i.jsx(Al, {
    selector: `.${D}`,
    styles: k.styles,
    media: k.media,
    deduplicate: R
  }), /* @__PURE__ */ i.jsx(ae, {
    ...w("root", {
      className: D,
      style: Ll(k.inlineStyles)
    }),
    ...x
  })] });
});
Po.classes = Jp;
Po.displayName = "@mantine/core/Flex";
function cw(e, t) {
  if (!t || !e) return !1;
  let n = t.parentNode;
  for (; n != null; ) {
    if (n === e) return !0;
    n = n.parentNode;
  }
  return !1;
}
function lw({ target: e, parent: t, ref: n, displayAfterTransitionEnd: o, onTransitionStart: r, onTransitionEnd: s }) {
  const a = m.useRef(-1), c = m.useRef(e), [l, d] = m.useState(!1), [f, p] = m.useState(typeof o == "boolean" ? o : !1), h = () => {
    if (!e || !t || !n.current) return;
    const x = e.getBoundingClientRect(), w = t.getBoundingClientRect(), C = t.offsetWidth === 0 ? 1 : w.width / t.offsetWidth, j = t.offsetHeight === 0 ? 1 : w.height / t.offsetHeight, k = window.getComputedStyle(e), R = window.getComputedStyle(t), D = oo(k.borderTopWidth) + oo(R.borderTopWidth), O = oo(k.borderLeftWidth) + oo(R.borderLeftWidth), E = {
      top: (x.top - w.top) / j - D,
      left: (x.left - w.left) / C - O,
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
        cw(w.target, t) && (v(), p(!1));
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
  }, [s]), Gy(() => {
    xp() !== "test" && d(!0);
  }, 20, { autoInvoke: !0 }), Zy((x) => {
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
var Zp = { root: "m_96b553a6" };
const Qp = Ue((e, { transitionDuration: t }, { shouldReduceMotion: n }) => ({ root: { "--transition-duration": e.respectReducedMotion && n ? "0ms" : typeof t == "number" ? `${t}ms` : t || "150ms" } })), ki = ve((e) => {
  const t = ie("FloatingIndicator", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, target: l, parent: d, transitionDuration: f, mod: p, displayAfterTransitionEnd: h, onTransitionStart: v, onTransitionEnd: g, attributes: b, ref: x, ...w } = t, C = Ml(), j = Fe({
    name: "FloatingIndicator",
    classes: Zp,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: c,
    varsResolver: Qp,
    stylesCtx: { shouldReduceMotion: C }
  }), k = m.useRef(null), { initialized: R, hidden: D } = lw({
    target: l,
    parent: d,
    ref: k,
    displayAfterTransitionEnd: h,
    onTransitionStart: v,
    onTransitionEnd: g
  }), O = rt(x, k);
  return !l || !d ? null : /* @__PURE__ */ i.jsx(ae, {
    ref: O,
    mod: [{
      initialized: R,
      hidden: D
    }, p],
    ...j("root"),
    ...w
  });
});
ki.displayName = "@mantine/core/FloatingIndicator";
ki.classes = Zp;
ki.varsResolver = Qp;
const [dw, Fl] = Gn("Accordion component was not found in the tree"), [uw, eh] = Gn("Accordion.Item component was not found in the tree");
var Rs = {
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
const _l = ve((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, chevron: a, icon: c, onClick: l, onKeyDown: d, children: f, disabled: p, mod: h, ...v } = ie("AccordionControl", null, e), { value: g } = eh(), b = Fl(), x = b.isItemActive(g), w = typeof b.order == "number", C = `h${b.order}`, j = /* @__PURE__ */ i.jsxs(wn, {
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
    onKeyDown: Of({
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
_l.displayName = "@mantine/core/AccordionControl";
_l.classes = Rs;
const Bl = ve((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, value: a, mod: c, ...l } = ie("AccordionItem", null, e), d = Fl();
  return /* @__PURE__ */ i.jsx(uw, {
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
Bl.displayName = "@mantine/core/AccordionItem";
Bl.classes = Rs;
const Vl = ve((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, keepMounted: c, keepMountedMode: l, ...d } = ie("AccordionPanel", null, e), { value: f } = eh(), p = Fl();
  return /* @__PURE__ */ i.jsx(jp, {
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
Vl.displayName = "@mantine/core/AccordionPanel";
Vl.classes = Rs;
const fw = {
  multiple: !1,
  loop: !0,
  disableChevronRotation: !1,
  disableCollapse: !1,
  chevronPosition: "right",
  variant: "default",
  chevronSize: "auto",
  chevronIconSize: 16,
  keepMountedMode: "activity"
}, th = Ue((e, { transitionDuration: t, chevronSize: n, radius: o }) => ({ root: {
  "--accordion-transition-duration": t === void 0 ? void 0 : `${t}ms`,
  "--accordion-chevron-size": n === void 0 ? void 0 : Je(n),
  "--accordion-radius": o === void 0 ? void 0 : Tt(o)
} })), Le = vo((e) => {
  const t = ie("Accordion", fw, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, children: l, multiple: d, value: f, defaultValue: p, onChange: h, id: v, loop: g, transitionDuration: b, disableChevronRotation: x, disableCollapse: w, chevronPosition: C, chevronSize: j, order: k, chevron: R, variant: D, radius: O, chevronIconSize: E, attributes: A, keepMounted: P, keepMountedMode: _, ...F } = t, B = Qt(v), [$, V] = bt({
    value: f,
    defaultValue: p,
    finalValue: d ? [] : null,
    onChange: h
  }), I = (T) => Array.isArray($) ? $.includes(T) : T === $, N = (T) => {
    if (!Array.isArray($) && w && T === $) return;
    const z = Array.isArray($) ? $.includes(T) ? $.filter((H) => H !== T) : [...$, T] : T === $ ? null : T;
    V(z);
  }, M = Fe({
    name: "Accordion",
    classes: Rs,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: A,
    vars: c,
    varsResolver: th
  });
  return /* @__PURE__ */ i.jsx(dw, {
    value: {
      isItemActive: I,
      onChange: N,
      getControlId: _a(`${B}-control`, "Accordion.Item component was rendered with invalid value or without value"),
      getRegionId: _a(`${B}-panel`, "Accordion.Item component was rendered with invalid value or without value"),
      chevron: R === null ? null : R || /* @__PURE__ */ i.jsx(zf, { size: E }),
      transitionDuration: b,
      disableChevronRotation: x,
      chevronPosition: C,
      order: k,
      loop: g,
      getStyles: M,
      variant: D,
      unstyled: a,
      keepMounted: P,
      keepMountedMode: _
    },
    children: /* @__PURE__ */ i.jsx(ae, {
      ...M("root"),
      id: B,
      ...F,
      variant: D,
      "data-accordion": !0,
      children: l
    })
  });
});
Le.classes = Rs;
Le.varsResolver = th;
Le.displayName = "@mantine/core/Accordion";
Le.Item = Bl;
Le.Panel = Vl;
Le.Control = _l;
Le.Chevron = zf;
var nh = {
  root: "m_66836ed3",
  wrapper: "m_a5d60502",
  body: "m_667c2793",
  title: "m_6a03f287",
  label: "m_698f4f23",
  icon: "m_667f2a6a",
  message: "m_7fa78076",
  closeButton: "m_87f54839"
};
const oh = Ue((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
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
}), Is = ve((e) => {
  const t = ie("Alert", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, radius: l, color: d, title: f, children: p, id: h, icon: v, withCloseButton: g, onClose: b, closeButtonLabel: x, variant: w, autoContrast: C, role: j, attributes: k, ...R } = t, D = Fe({
    name: "Alert",
    classes: nh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    vars: c,
    varsResolver: oh
  }), O = Qt(h), E = f && `${O}-title` || void 0, A = `${O}-body`;
  return /* @__PURE__ */ i.jsx(ae, {
    id: O,
    ...D("root", { variant: w }),
    variant: w,
    ...R,
    role: j || "alert",
    "aria-describedby": p ? A : void 0,
    "aria-labelledby": f ? E : void 0,
    children: /* @__PURE__ */ i.jsxs("div", {
      ...D("wrapper"),
      children: [
        v && /* @__PURE__ */ i.jsx("div", {
          ...D("icon"),
          children: v
        }),
        /* @__PURE__ */ i.jsxs("div", {
          ...D("body"),
          children: [f && /* @__PURE__ */ i.jsx("div", {
            ...D("title"),
            "data-with-close-button": g || void 0,
            children: /* @__PURE__ */ i.jsx("span", {
              id: E,
              ...D("label"),
              children: f
            })
          }), p && /* @__PURE__ */ i.jsx("div", {
            id: A,
            ...D("message"),
            "data-variant": w,
            children: p
          })]
        }),
        g && /* @__PURE__ */ i.jsx(vi, {
          ...D("closeButton"),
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
Is.classes = nh;
Is.varsResolver = oh;
Is.displayName = "@mantine/core/Alert";
function rh(e) {
  return typeof e == "string" ? {
    value: e,
    label: e
  } : typeof e == "object" && "value" in e && !("label" in e) ? {
    value: e.value,
    label: `${e.value}`,
    disabled: e.disabled
  } : typeof e == "object" && "group" in e ? {
    group: e.group,
    items: e.items.map((t) => rh(t))
  } : typeof e == "number" || typeof e == "bigint" || typeof e == "boolean" ? {
    value: e,
    label: `${e}`
  } : e;
}
function sh(e) {
  return e ? e.map((t) => rh(t)) : [];
}
function ah(e) {
  return e.reduce((t, n) => "group" in n ? {
    ...t,
    ...ah(n.items)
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
const pw = { error: null }, ih = Ue((e, { size: t, color: n }) => ({ chevron: {
  "--combobox-chevron-size": Ze(t, "combobox-chevron-size"),
  "--combobox-chevron-color": n ? ht(n, e) : void 0
} })), Ms = ve((e) => {
  const t = ie("ComboboxChevron", pw, e), { size: n, error: o, style: r, className: s, classNames: a, styles: c, unstyled: l, vars: d, attributes: f, mod: p, ...h } = t, v = Fe({
    name: "ComboboxChevron",
    classes: jt,
    props: t,
    style: r,
    className: s,
    classNames: a,
    styles: c,
    unstyled: l,
    vars: d,
    varsResolver: ih,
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
Ms.classes = jt;
Ms.varsResolver = ih;
Ms.displayName = "@mantine/core/ComboboxChevron";
const [hw, Ht] = Gn("Combobox component was not found in tree");
function ch({ onMouseDown: e, onClick: t, onClear: n, ...o }) {
  return /* @__PURE__ */ i.jsx(Xt.ClearButton, {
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
ch.displayName = "@mantine/core/ComboboxClearButton";
const Hl = ve((e) => {
  const { classNames: t, styles: n, className: o, style: r, hidden: s, ...a } = ie("ComboboxDropdown", null, e), c = Ht();
  return /* @__PURE__ */ i.jsx(zt.Dropdown, {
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
Hl.classes = jt;
Hl.displayName = "@mantine/core/ComboboxDropdown";
const mw = { refProp: "ref" }, lh = ve((e) => {
  const { children: t, refProp: n, ref: o } = ie("ComboboxDropdownTarget", mw, e);
  if (Ht(), !zv(t)) throw new Error("Combobox.DropdownTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return /* @__PURE__ */ i.jsx(zt.Target, {
    ref: o,
    refProp: n,
    children: t
  });
});
lh.displayName = "@mantine/core/ComboboxDropdownTarget";
const ql = ve((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ComboboxEmpty", null, e), c = Ht();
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
ql.classes = jt;
ql.displayName = "@mantine/core/ComboboxEmpty";
function Ul({ onKeyDown: e, onClick: t, withKeyboardNavigation: n, withAriaAttributes: o, withExpandedAttribute: r, targetType: s, autoComplete: a }) {
  const c = Ht(), [l, d] = m.useState(null), f = (v) => {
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
const gw = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, dh = ve((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: c, ref: l, ...d } = ie("ComboboxEventsTarget", gw, e), f = li(t);
  if (!f) throw new Error("Combobox.EventsTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const p = Ht(), h = Ul({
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
    [n]: rt(l, p.store.targetRef, Sl(f))
  });
});
dh.displayName = "@mantine/core/ComboboxEventsTarget";
const Wl = ve((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ComboboxFooter", null, e), c = Ht();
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
Wl.classes = jt;
Wl.displayName = "@mantine/core/ComboboxFooter";
const Kl = ve((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, label: c, id: l, ...d } = ie("ComboboxGroup", null, e), f = Ht(), p = Qt(l), h = c != null && c !== !1 && c !== "";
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
Kl.classes = jt;
Kl.displayName = "@mantine/core/ComboboxGroup";
const Gl = ve((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ComboboxHeader", null, e), c = Ht();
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
Gl.classes = jt;
Gl.displayName = "@mantine/core/ComboboxHeader";
function uh({ value: e, valuesDivider: t = ",", ...n }) {
  return /* @__PURE__ */ i.jsx("input", {
    type: "hidden",
    value: Array.isArray(e) ? e.join(t) : e ? `${e}` : "",
    ...n
  });
}
uh.displayName = "@mantine/core/ComboboxHiddenInput";
const Yl = ve((e) => {
  const t = ie("ComboboxOption", null, e), { classNames: n, className: o, style: r, styles: s, vars: a, onClick: c, id: l, active: d, onMouseDown: f, onMouseOver: p, disabled: h, selected: v, mod: g, ...b } = t, x = Ht(), w = m.useId(), C = l || w;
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
Yl.classes = jt;
Yl.displayName = "@mantine/core/ComboboxOption";
const Xl = ve((e) => {
  const { classNames: t, className: n, style: o, styles: r, id: s, onMouseDown: a, labelledBy: c, ...l } = ie("ComboboxOptions", null, e), d = Ht(), f = Qt(s);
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
Xl.classes = jt;
Xl.displayName = "@mantine/core/ComboboxOptions";
const vw = {
  withAriaAttributes: !0,
  withKeyboardNavigation: !0
}, Jl = ve((e) => {
  const { classNames: t, styles: n, unstyled: o, vars: r, withAriaAttributes: s, onKeyDown: a, onClick: c, withKeyboardNavigation: l, size: d, ref: f, ...p } = ie("ComboboxSearch", vw, e), h = Ht(), v = h.getStyles("search"), g = Ul({
    targetType: "input",
    withAriaAttributes: s,
    withKeyboardNavigation: l,
    withExpandedAttribute: !1,
    onKeyDown: a,
    onClick: c,
    autoComplete: "off"
  });
  return /* @__PURE__ */ i.jsx(Xt, {
    ref: rt(f, h.store.searchRef),
    classNames: [{ input: v.className }, t],
    styles: [{ input: v.style }, n],
    size: d || h.size,
    ...g,
    ...p,
    __staticSelector: "Combobox"
  });
});
Jl.classes = jt;
Jl.displayName = "@mantine/core/ComboboxSearch";
const bw = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, fh = ve((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: c, ref: l, ...d } = ie("ComboboxTarget", bw, e), f = li(t);
  if (!f) throw new Error("Combobox.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const p = Ht(), h = Ul({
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
  return /* @__PURE__ */ i.jsx(zt.Target, {
    refProp: n,
    ref: rt(l, p.store.targetRef),
    children: v
  });
});
fh.displayName = "@mantine/core/ComboboxTarget";
function yw(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function xw(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function ww(e) {
  for (let t = 0; t < e.length; t += 1) if (!e[t].hasAttribute("data-combobox-disabled")) return t;
  return -1;
}
function Zl({ defaultOpened: e, opened: t, onOpenedChange: n, onDropdownClose: o, onDropdownOpen: r, loop: s = !0, scrollBehavior: a = "instant" } = {}) {
  const [c, l] = bt({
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
    const I = vn(h.current);
    ga(`#${d.current} [data-combobox-selected]`, I)?.removeAttribute("data-combobox-selected");
  }, []), k = m.useCallback((I) => {
    const N = vn(h.current), M = ga(`#${d.current}`, N), T = M ? Tn("[data-combobox-option]", M) : null;
    if (!T) return null;
    const z = I >= T.length ? 0 : I < 0 ? T.length - 1 : I;
    return f.current = z, T?.[z] && !T[z].hasAttribute("data-combobox-disabled") ? (j(), T[z].setAttribute("data-combobox-selected", "true"), T[z].scrollIntoView({
      block: "nearest",
      behavior: a
    }), T[z].id) : null;
  }, [a, j]), R = m.useCallback(() => {
    const I = vn(h.current), N = ga(`#${d.current} [data-combobox-active]`, I);
    if (N) {
      const M = Tn(`#${d.current} [data-combobox-option]`, I).findIndex((T) => T === N);
      return k(M);
    }
    return k(0);
  }, [k]), D = m.useCallback(() => {
    const I = vn(h.current), N = Tn(`#${d.current} [data-combobox-option]`, I);
    return k(xw(f.current, N, s));
  }, [k, s]), O = m.useCallback(() => {
    const I = vn(h.current), N = Tn(`#${d.current} [data-combobox-option]`, I);
    return k(yw(f.current, N, s));
  }, [k, s]), E = m.useCallback(() => {
    const I = vn(h.current), N = Tn(`#${d.current} [data-combobox-option]`, I);
    return k(ww(N));
  }, [k]), A = m.useCallback((I = "selected", N) => {
    if (typeof I == "number") {
      f.current = I;
      const M = vn(h.current), T = Tn(`#${d.current} [data-combobox-option]`, M);
      N?.scrollIntoView && T[I]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
      return;
    }
    b.current = window.setTimeout(() => {
      const M = vn(h.current), T = Tn(`#${d.current} [data-combobox-option]`, M), z = T.findIndex((H) => H.hasAttribute(`data-combobox-${I}`));
      f.current = z, N?.scrollIntoView && T[z]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
    }, 0);
  }, []), P = m.useCallback(() => {
    f.current = -1, j();
  }, [j]), _ = m.useCallback(() => {
    const I = vn(h.current);
    Tn(`#${d.current} [data-combobox-option]`, I)?.[f.current]?.click();
  }, []), F = m.useCallback((I) => {
    d.current = I;
  }, []), B = m.useCallback(() => {
    v.current = window.setTimeout(() => p.current?.focus(), 0);
  }, []), $ = m.useCallback(() => {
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
    selectNextOption: D,
    selectPreviousOption: O,
    resetSelectedOption: P,
    updateSelectedOptionIndex: A,
    listId: d.current,
    setListId: F,
    clickSelectedOption: _,
    searchRef: p,
    focusSearchInput: B,
    targetRef: h,
    focusTarget: $
  };
}
const jw = {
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
}, ph = Ue((e, { size: t, dropdownPadding: n }) => ({
  options: {
    "--combobox-option-fz": Fa(t),
    "--combobox-option-padding": Ze(t, "combobox-option-padding")
  },
  dropdown: {
    "--combobox-padding": n === void 0 ? void 0 : Je(n),
    "--combobox-option-fz": Fa(t),
    "--combobox-option-padding": Ze(t, "combobox-option-padding")
  }
})), Re = (e) => {
  const t = ie("Combobox", jw, e), { classNames: n, styles: o, unstyled: r, children: s, store: a, vars: c, onOptionSubmit: l, onClose: d, size: f, dropdownPadding: p, resetSelectionOnOptionHover: h, __staticSelector: v, readOnly: g, attributes: b, floatingHeight: x, middlewares: w, ...C } = t, j = x === "viewport" ? {
    ...w,
    flip: !1,
    size: {
      ...typeof w?.size == "object" ? w.size : {},
      padding: typeof w?.size == "object" && w.size.padding !== void 0 ? w.size.padding : 10,
      apply: ({ availableHeight: E, availableWidth: A, elements: P, ..._ }) => {
        P.floating.style.setProperty("--combobox-floating-max-height", `${E}px`);
        const F = w?.size;
        typeof F == "object" && F.apply ? F.apply({
          availableHeight: E,
          availableWidth: A,
          elements: P,
          ..._
        }) : F && Object.assign(P.floating.style, {
          maxWidth: `${A}px`,
          maxHeight: `${E}px`
        });
      }
    }
  } : w, k = Zl(), R = a || k, D = Fe({
    name: v || "Combobox",
    classes: jt,
    props: t,
    classNames: n,
    styles: o,
    unstyled: r,
    attributes: b,
    vars: c,
    varsResolver: ph
  }), O = () => {
    d?.(), R.closeDropdown();
  };
  return /* @__PURE__ */ i.jsx(hw, {
    value: {
      getStyles: D,
      store: R,
      onOptionSubmit: l,
      size: f,
      resetSelectionOnOptionHover: h,
      readOnly: g,
      floatingHeight: x
    },
    children: /* @__PURE__ */ i.jsx(zt, {
      opened: R.dropdownOpened,
      ...C,
      middlewares: j,
      onChange: (E) => !E && O(),
      withRoles: !1,
      unstyled: r,
      children: s
    })
  });
}, Sw = (e) => e;
Re.extend = Sw;
Re.classes = jt;
Re.varsResolver = ph;
Re.displayName = "@mantine/core/Combobox";
Re.Target = fh;
Re.Dropdown = Hl;
Re.Options = Xl;
Re.Option = Yl;
Re.Search = Jl;
Re.Empty = ql;
Re.Chevron = Ms;
Re.Footer = Wl;
Re.Header = Gl;
Re.EventsTarget = dh;
Re.DropdownTarget = lh;
Re.Group = Kl;
Re.ClearButton = ch;
Re.HiddenInput = uh;
function hh({ children: e, role: t }) {
  const n = m.use(Ly);
  return n ? /* @__PURE__ */ i.jsx("div", {
    role: t,
    "aria-labelledby": n.labelId,
    "aria-describedby": n.describedBy,
    children: e
  }) : /* @__PURE__ */ i.jsx(i.Fragment, { children: e });
}
const Ql = m.createContext(null), kw = { hiddenInputValuesSeparator: "," }, ed = vo(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, readOnly: c, name: l, hiddenInputValuesSeparator: d, hiddenInputProps: f, maxSelectedValues: p, disabled: h, ...v } = ie("CheckboxGroup", kw, e), [g, b] = bt({
    value: t,
    defaultValue: n,
    finalValue: [],
    onChange: o
  }), x = (j) => {
    const k = typeof j == "string" ? j : j.currentTarget.value;
    if (c) return;
    const R = g.includes(k);
    !R && p && g.length >= p || b(R ? g.filter((D) => D !== k) : [...g, k]);
  }, w = (j) => {
    if (h) return !0;
    if (!p) return !1;
    const k = g.includes(j), R = g.length >= p;
    return !k && R;
  }, C = g.join(d);
  return /* @__PURE__ */ i.jsx(Ql, {
    value: {
      value: g,
      onChange: x,
      size: r,
      isDisabled: w
    },
    children: /* @__PURE__ */ i.jsxs(Xt.Wrapper, {
      size: r,
      ...s,
      ...v,
      labelElement: "div",
      __staticSelector: "CheckboxGroup",
      children: [/* @__PURE__ */ i.jsx(hh, {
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
ed.classes = Xt.Wrapper.classes;
ed.displayName = "@mantine/core/CheckboxGroup";
var mh = { card: "m_26775b0a" };
const gh = m.createContext(null), Cw = { withBorder: !0 }, vh = Ue((e, { radius: t }) => ({ card: { "--card-radius": Tt(t) } })), Ci = ve((e) => {
  const t = ie("CheckboxCard", Cw, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, checked: l, mod: d, withBorder: f, value: p, onClick: h, defaultChecked: v, onChange: g, indeterminate: b, attributes: x, ...w } = t, C = Fe({
    name: "CheckboxCard",
    classes: mh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: x,
    vars: c,
    varsResolver: vh,
    rootSelector: "card"
  }), j = m.use(Ql), k = typeof l == "boolean" ? l : j ? j.value.includes(p || "") : void 0, [R, D] = bt({
    value: k,
    defaultValue: v,
    finalValue: !1,
    onChange: g
  });
  return /* @__PURE__ */ i.jsx(gh, {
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
      onClick: (O) => {
        h?.(O), j?.onChange(p || ""), D(!R);
      }
    })
  });
});
Ci.displayName = "@mantine/core/CheckboxCard";
Ci.classes = mh;
Ci.varsResolver = vh;
var bh = {
  indicator: "m_5e5256ee",
  icon: "m_1b1c543a",
  "indicator--outline": "m_76e20374"
};
const Ew = {
  icon: Ff,
  variant: "filled",
  radius: "sm"
}, yh = Ue((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const c = bi({
    color: n || e.primaryColor,
    theme: e
  }), l = c.isThemeColor && c.shade === void 0 ? `var(--mantine-color-${c.color}-outline)` : c.color;
  return { indicator: {
    "--checkbox-size": Ze(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : Tt(t),
    "--checkbox-color": s === "outline" ? l : ht(n, e),
    "--checkbox-icon-color": r ? ht(r, e) : Ts(a, e) ? $r({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), Ei = ve((e) => {
  const t = ie("CheckboxIndicator", Ew, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, icon: l, indeterminate: d, radius: f, color: p, iconColor: h, autoContrast: v, checked: g, mod: b, variant: x, disabled: w, attributes: C, ...j } = t, k = Fe({
    name: "CheckboxIndicator",
    classes: bh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: C,
    vars: c,
    varsResolver: yh,
    rootSelector: "indicator"
  }), R = m.use(gh), D = typeof d == "boolean" ? d : R?.indeterminate, O = typeof g == "boolean" || typeof d == "boolean" ? g || d : R?.checked || R?.indeterminate || !1;
  return /* @__PURE__ */ i.jsx(ae, {
    ...k("indicator", { variant: x }),
    variant: x,
    mod: [{
      checked: O,
      disabled: w
    }, b],
    ...j,
    children: /* @__PURE__ */ i.jsx(l, {
      indeterminate: D,
      ...k("icon")
    })
  });
});
Ei.displayName = "@mantine/core/CheckboxIndicator";
Ei.classes = bh;
Ei.varsResolver = yh;
var xh = {
  root: "m_5f75b09e",
  body: "m_5f6e695e",
  labelWrapper: "m_d3ea56bb",
  label: "m_8ee546b8",
  description: "m_328f68c0",
  error: "m_8e8a99cc"
};
const Nw = xh;
function td({ __staticSelector: e, __stylesApiProps: t, className: n, classNames: o, styles: r, unstyled: s, children: a, label: c, description: l, id: d, disabled: f, error: p, size: h, labelPosition: v = "left", bodyElement: g = "div", labelElement: b = "label", variant: x, style: w, vars: C, mod: j, attributes: k, ...R }) {
  const D = Fe({
    name: e,
    props: t,
    className: n,
    style: w,
    classes: xh,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: k
  }), O = l ? `${d}-description` : void 0, E = p && typeof p != "boolean" ? `${d}-error` : void 0;
  return /* @__PURE__ */ i.jsx(ae, {
    ...D("root"),
    __vars: {
      "--label-fz": Fa(h),
      "--label-lh": Ze(h, "label-lh")
    },
    mod: [{ "label-position": v }, j],
    variant: x,
    size: h,
    ...R,
    children: /* @__PURE__ */ i.jsxs(ae, {
      component: g,
      htmlFor: g === "label" ? d : void 0,
      ...D("body"),
      children: [a, /* @__PURE__ */ i.jsxs("div", {
        ...D("labelWrapper"),
        "data-disabled": f || void 0,
        children: [
          c && /* @__PURE__ */ i.jsx(ae, {
            component: b,
            htmlFor: b === "label" ? d : void 0,
            ...D("label"),
            "data-disabled": f || void 0,
            children: c
          }),
          l && /* @__PURE__ */ i.jsx(Xt.Description, {
            id: O,
            size: h,
            __inheritStyles: !1,
            ...D("description"),
            children: l
          }),
          p && typeof p != "boolean" && /* @__PURE__ */ i.jsx(Xt.Error, {
            id: E,
            size: h,
            __inheritStyles: !1,
            ...D("error"),
            children: p
          })
        ]
      })]
    })
  });
}
td.displayName = "@mantine/core/InlineInput";
var wh = {
  root: "m_bf2d988c",
  inner: "m_26062bec",
  input: "m_26063560",
  icon: "m_bf295423",
  "input--outline": "m_215c4542"
};
const Pw = {
  labelPosition: "right",
  icon: Ff,
  withErrorStyles: !0,
  variant: "filled",
  radius: "sm"
}, jh = Ue((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const c = bi({
    color: n || e.primaryColor,
    theme: e
  }), l = c.isThemeColor && c.shade === void 0 ? `var(--mantine-color-${c.color}-outline)` : c.color;
  return { root: {
    "--checkbox-size": Ze(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : Tt(t),
    "--checkbox-color": s === "outline" ? l : ht(n, e),
    "--checkbox-icon-color": r ? ht(r, e) : Ts(a, e) ? $r({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), hn = ve((e) => {
  const t = ie("Checkbox", Pw, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, color: l, label: d, id: f, size: p, radius: h, wrapperProps: v, checked: g, labelPosition: b, description: x, error: w, disabled: C, variant: j, indeterminate: k, icon: R, rootRef: D, iconColor: O, onChange: E, autoContrast: A, mod: P, attributes: _, readOnly: F, onClick: B, withErrorStyles: $, ref: V, ...I } = t, N = m.useRef(null), M = m.use(Ql), T = p || M?.size, z = Fe({
    name: "Checkbox",
    props: t,
    classes: wh,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: _,
    vars: c,
    varsResolver: jh
  }), { styleProps: H, rest: L } = gp(I), q = Qt(f), X = [
    x ? `${q}-description` : void 0,
    w && typeof w != "boolean" ? `${q}-error` : void 0,
    L["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, ne = {
    checked: M?.value.includes(L.value) ?? g,
    onChange: (fe) => {
      F || (M?.onChange(fe), E?.(fe));
    }
  }, re = M?.isDisabled?.(L.value) ?? !1, ue = C || re;
  return m.useEffect(() => {
    N.current && (N.current.indeterminate = k || !1, k ? N.current.setAttribute("data-indeterminate", "true") : N.current.removeAttribute("data-indeterminate"));
  }, [k]), /* @__PURE__ */ i.jsx(td, {
    ...z("root"),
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
    ref: D,
    mod: P,
    attributes: _,
    inert: L.inert,
    ...H,
    ...v,
    children: /* @__PURE__ */ i.jsxs(ae, {
      ...z("inner"),
      mod: { labelPosition: b },
      children: [/* @__PURE__ */ i.jsx(ae, {
        component: "input",
        id: q,
        ref: rt(N, V),
        mod: {
          error: !!w,
          "with-error-styles": $
        },
        ...z("input", {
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
          F && ne.checked === void 0 && fe.preventDefault(), B?.(fe);
        }
      }), /* @__PURE__ */ i.jsx(R, {
        indeterminate: k,
        ...z("icon")
      })]
    })
  });
});
hn.classes = {
  ...wh,
  ...Nw
};
hn.varsResolver = jh;
hn.displayName = "@mantine/core/Checkbox";
hn.Group = ed;
hn.Indicator = Ei;
hn.Card = Ci;
function ds(e) {
  return "group" in e;
}
function Sh({ options: e, search: t, limit: n }) {
  const o = t.trim().toLowerCase(), r = [];
  for (let s = 0; s < e.length; s += 1) {
    const a = e[s];
    if (r.length === n) return r;
    ds(a) && r.push({
      group: a.group,
      items: Sh({
        options: a.items,
        search: t,
        limit: n - r.length
      })
    }), ds(a) || a.label.toLowerCase().includes(o) && r.push(a);
  }
  return r;
}
function Tw(e) {
  if (e.length === 0) return !0;
  for (const t of e)
    if (!("group" in t) || t.items.length > 0) return !1;
  return !0;
}
function kh(e, t = /* @__PURE__ */ new Set()) {
  if (Array.isArray(e))
    for (const n of e) if (ds(n)) kh(n.items, t);
    else {
      if (typeof n.value > "u") throw new Error("[@mantine/core] Each option must have value property");
      if (t.has(n.value)) throw new Error(`[@mantine/core] Duplicate options are not supported. Option with value "${n.value}" was provided more than once`);
      t.add(n.value);
    }
}
function Rw(e, t) {
  return Array.isArray(e) ? e.includes(t) : e === t;
}
function Ch({ data: e, withCheckIcon: t, withAlignedLabels: n, value: o, checkIconPosition: r, unstyled: s, renderOption: a }) {
  if (!ds(e)) {
    const l = Rw(o, e.value), d = t && (l ? /* @__PURE__ */ i.jsx(_f, { className: jt.optionsDropdownCheckIcon }) : n ? /* @__PURE__ */ i.jsx("div", { className: jt.optionsDropdownCheckPlaceholder }) : null), f = /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
      r === "left" && d,
      /* @__PURE__ */ i.jsx("span", { children: e.label }),
      r === "right" && d
    ] });
    return /* @__PURE__ */ i.jsx(Re.Option, {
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
  const c = e.items.map((l) => /* @__PURE__ */ i.jsx(Ch, {
    data: l,
    value: o,
    unstyled: s,
    withCheckIcon: t,
    withAlignedLabels: n,
    checkIconPosition: r,
    renderOption: a
  }, `${l.value}`));
  return /* @__PURE__ */ i.jsx(Re.Group, {
    label: e.group,
    children: c
  });
}
function Iw({ data: e, hidden: t, hiddenWhenEmpty: n, filter: o, search: r, limit: s, maxDropdownHeight: a, floatingHeight: c, withScrollArea: l = !0, filterOptions: d = !0, withCheckIcon: f = !1, withAlignedLabels: p = !1, value: h, checkIconPosition: v, nothingFoundMessage: g, unstyled: b, labelId: x, renderOption: w, scrollAreaProps: C, "aria-label": j }) {
  const k = Ht();
  kh(e);
  const R = typeof r == "string" ? (o || Sh)({
    options: e,
    search: d ? r : "",
    limit: s ?? 1 / 0
  }) : e, D = Tw(R), O = R.map((E, A) => /* @__PURE__ */ i.jsx(Ch, {
    data: E,
    withCheckIcon: f,
    withAlignedLabels: p,
    value: h,
    checkIconPosition: v,
    unstyled: b,
    renderOption: w
  }, ds(E) ? `group-${typeof E.group == "string" ? E.group : A}` : `${E.value}`));
  return /* @__PURE__ */ i.jsx(Re.Dropdown, {
    hidden: t || n && D,
    "data-composed": !0,
    children: /* @__PURE__ */ i.jsxs(Re.Options, {
      labelledBy: x,
      "aria-label": j,
      children: [l ? /* @__PURE__ */ i.jsx(kn.Autosize, {
        mah: (c ?? k.floatingHeight) === "viewport" ? "var(--combobox-floating-options-max-height)" : a ?? 220,
        type: "scroll",
        scrollbarSize: "var(--combobox-padding)",
        offsetScrollbars: "y",
        ...C,
        children: O
      }) : O, D && g && /* @__PURE__ */ i.jsx(Re.Empty, { children: g })]
    })
  });
}
function Mw(e) {
  const t = e.currentTarget;
  return vn(t).activeElement !== t;
}
var Eh = {
  root: "m_de3d2490",
  colorOverlay: "m_862f3d1b",
  shadowOverlay: "m_98ae7f22",
  alphaOverlay: "m_95709ac0",
  childrenOverlay: "m_93e74e3"
};
const hu = { withShadow: !0 }, Nh = Ue((e, { radius: t, size: n }) => ({ root: {
  "--cs-radius": t === void 0 ? void 0 : Tt(t),
  "--cs-size": Je(n)
} })), Vo = hp((e) => {
  const t = ie("ColorSwatch", hu, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, color: l, radius: d, withShadow: f, children: p, attributes: h, ...v } = ie("ColorSwatch", hu, t), g = Fe({
    name: "ColorSwatch",
    props: t,
    classes: Eh,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: h,
    vars: c,
    varsResolver: Nh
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
Vo.classes = Eh;
Vo.varsResolver = Nh;
Vo.displayName = "@mantine/core/ColorSwatch";
function Gt(e, t = 0, n = 10 ** t) {
  return Math.round(n * e) / n;
}
function Aw({ h: e, s: t, l: n, a: o }) {
  const r = t * ((n < 50 ? n : 100 - n) / 100);
  return {
    h: e,
    s: r > 0 ? 2 * r / (n + r) * 100 : 0,
    v: n + r,
    a: o
  };
}
const Lw = {
  grad: 360 / 400,
  turn: 360,
  rad: 360 / (Math.PI * 2)
};
function Dw(e, t = "deg") {
  return Number(e) * (Lw[t] || 1);
}
const $w = /hsla?\(?\s*(-?\d*\.?\d+)(deg|rad|grad|turn)?[,\s]+(-?\d*\.?\d+)%?[,\s]+(-?\d*\.?\d+)%?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function mu(e) {
  const t = $w.exec(e);
  return t ? Aw({
    h: Dw(t[1], t[2]),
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
function Vc({ r: e, g: t, b: n, a: o }) {
  const r = Math.max(e, t, n), s = r - Math.min(e, t, n), a = s ? r === e ? (t - n) / s : r === t ? 2 + (n - e) / s : 4 + (e - t) / s : 0;
  return {
    h: Gt(60 * (a < 0 ? a + 6 : a), 3),
    s: Gt(r ? s / r * 100 : 0, 3),
    v: Gt(r / 255 * 100, 3),
    a: o
  };
}
function Hc(e) {
  const t = e[0] === "#" ? e.slice(1) : e;
  return t.length === 3 ? Vc({
    r: parseInt(t[0] + t[0], 16),
    g: parseInt(t[1] + t[1], 16),
    b: parseInt(t[2] + t[2], 16),
    a: 1
  }) : Vc({
    r: parseInt(t.slice(0, 2), 16),
    g: parseInt(t.slice(2, 4), 16),
    b: parseInt(t.slice(4, 6), 16),
    a: 1
  });
}
function Ow(e) {
  const t = e[0] === "#" ? e.slice(1) : e, n = (s) => Gt(parseInt(s, 16) / 255, 3);
  if (t.length === 4) {
    const s = t.slice(0, 3), a = n(t[3] + t[3]);
    return {
      ...Hc(s),
      a
    };
  }
  const o = t.slice(0, 6), r = n(t.slice(6, 8));
  return {
    ...Hc(o),
    a: r
  };
}
const zw = /rgba?\(?\s*(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function gu(e) {
  const t = zw.exec(e);
  return t ? Vc({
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
const Ph = {
  hex: /^#?([0-9A-F]{3}){1,2}$/i,
  hexa: /^#?([0-9A-F]{4}){1,2}$/i,
  rgb: /^rgb\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  rgba: /^rgba\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  hsl: /hsl\(\s*(\d+)\s*,\s*(\d+(?:\.\d+)?%)\s*,\s*(\d+(?:\.\d+)?%)\)/i,
  hsla: /^hsla\((\d+),\s*([\d.]+)%,\s*([\d.]+)%,\s*(\d*(?:\.\d+)?)\)$/i
}, Fw = {
  hex: Hc,
  hexa: Ow,
  rgb: gu,
  rgba: gu,
  hsl: mu,
  hsla: mu
};
function Qr(e) {
  for (const [, t] of Object.entries(Ph)) if (t.test(e)) return !0;
  return !1;
}
function Eo(e) {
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
  for (const [n, o] of Object.entries(Ph)) if (o.test(t)) return Fw[n](t);
  return {
    h: 0,
    s: 0,
    v: 0,
    a: 1
  };
}
const Ni = m.createContext(null);
function nd({ position: e, ...t }) {
  return /* @__PURE__ */ i.jsx(ae, {
    __vars: {
      "--thumb-y-offset": `${e.y * 100}%`,
      "--thumb-x-offset": `${e.x * 100}%`
    },
    ...t
  });
}
nd.displayName = "@mantine/core/ColorPickerThumb";
var Pi = {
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
const zr = ve((e) => {
  const t = ie("ColorSlider", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, onChange: l, onChangeEnd: d, maxValue: f, round: p, size: h = "md", focusable: v = !0, value: g, overlays: b, thumbColor: x = "transparent", onScrubStart: w, onScrubEnd: C, __staticSelector: j = "ColorPicker", attributes: k, ref: R, ...D } = t, O = Fe({
    name: j,
    classes: Pi,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    rootSelector: "slider"
  }), E = m.use(Ni)?.getStyles || O, A = Bo(), [P, _] = m.useState({
    y: 0,
    x: g / f
  }), F = m.useRef(P), B = (M) => p ? Math.round(M * f) : M * f, { ref: $ } = yp(({ x: M, y: T }) => {
    F.current = {
      x: M,
      y: T
    }, l?.(B(M));
  }, {
    onScrubEnd: () => {
      const { x: M } = F.current;
      d?.(B(M)), C?.();
    },
    onScrubStart: w
  });
  gr(() => {
    _({
      y: 0,
      x: g / f
    });
  }, [g]);
  const V = (M, T) => {
    M.preventDefault();
    const z = bp(T);
    l?.(B(z.x)), d?.(B(z.x));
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
    ...D,
    ref: rt($, R),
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
    children: [N, /* @__PURE__ */ i.jsx(nd, {
      position: P,
      ...E("thumb", { style: {
        top: Je(1),
        background: x
      } })
    })]
  });
});
zr.displayName = "@mantine/core/ColorSlider";
zr.classes = Pi;
const _w = { __staticSelector: "AlphaSlider" }, od = ve((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = ie("AlphaSlider", _w, e);
  return /* @__PURE__ */ i.jsx(zr, {
    ...s,
    value: t,
    onChange: (a) => n?.(Gt(a, 2)),
    onChangeEnd: (a) => o?.(Gt(a, 2)),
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
od.displayName = "@mantine/core/AlphaSlider";
od.classes = zr.classes;
function Th({ h: e, s: t, v: n, a: o }) {
  const r = e / 360 * 6, s = t / 100, a = n / 100, c = Math.floor(r), l = a * (1 - s), d = a * (1 - (r - c) * s), f = a * (1 - (1 - r + c) * s), p = c % 6;
  return {
    r: Gt([
      a,
      d,
      l,
      l,
      f,
      a
    ][p] * 255),
    g: Gt([
      f,
      a,
      a,
      d,
      l,
      l
    ][p] * 255),
    b: Gt([
      l,
      l,
      f,
      a,
      a,
      d
    ][p] * 255),
    a: Gt(o, 2)
  };
}
function vu(e, t) {
  const { r: n, g: o, b: r, a: s } = Th(e);
  return t ? `rgba(${n}, ${o}, ${r}, ${Gt(s, 2)})` : `rgb(${n}, ${o}, ${r})`;
}
function bu({ h: e, s: t, v: n, a: o }, r) {
  const s = (200 - t) * n / 100, a = {
    h: Math.round(e),
    s: Math.round(s > 0 && s < 200 ? t * n / 100 / (s <= 100 ? s : 200 - s) * 100 : 0),
    l: Math.round(s / 2)
  };
  return r ? `hsla(${a.h}, ${a.s}%, ${a.l}%, ${Gt(o, 2)})` : `hsl(${a.h}, ${a.s}%, ${a.l}%)`;
}
function ya(e) {
  const t = e.toString(16);
  return t.length < 2 ? `0${t}` : t;
}
function Rh(e) {
  const { r: t, g: n, b: o } = Th(e);
  return `#${ya(t)}${ya(n)}${ya(o)}`;
}
function Bw(e) {
  const t = Math.round(e.a * 255);
  return `${Rh(e)}${ya(t)}`;
}
const fc = {
  hex: Rh,
  hexa: (e) => Bw(e),
  rgb: (e) => vu(e, !1),
  rgba: (e) => vu(e, !0),
  hsl: (e) => bu(e, !1),
  hsla: (e) => bu(e, !0)
};
function sn(e, t) {
  return t ? e in fc ? fc[e](t) : fc.hex(t) : "#000000";
}
const Vw = { __staticSelector: "HueSlider" }, rd = ve((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = ie("HueSlider", Vw, e);
  return /* @__PURE__ */ i.jsx(zr, {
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
rd.displayName = "@mantine/core/HueSlider";
rd.classes = zr.classes;
function Ih({ className: e, onChange: t, onChangeEnd: n, value: o, saturationLabel: r, focusable: s = !0, size: a, color: c, onScrubStart: l, onScrubEnd: d, ...f }) {
  const { getStyles: p } = m.use(Ni), [h, v] = m.useState({
    x: o.s / 100,
    y: 1 - o.v / 100
  }), g = m.useRef(h), { ref: b } = yp(({ x: C, y: j }) => {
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
    const k = bp(j);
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
      /* @__PURE__ */ i.jsx(nd, {
        position: h,
        ...p("thumb", { style: { backgroundColor: c } })
      })
    ]
  });
}
Ih.displayName = "@mantine/core/Saturation";
function Mh({ className: e, datatype: t, setValue: n, onChangeEnd: o, size: r, focusable: s, data: a, swatchesPerRow: c, value: l, ...d }) {
  const f = m.use(Ni), p = a.map((h, v) => /* @__PURE__ */ m.createElement(Vo, {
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
  }, l === h && /* @__PURE__ */ i.jsx(_f, {
    size: "35%",
    color: Dy(h) < 0.5 ? "white" : "black"
  })));
  return /* @__PURE__ */ i.jsx(ae, {
    ...f.getStyles("swatches"),
    ...d,
    children: p
  });
}
Mh.displayName = "@mantine/core/Swatches";
const Hw = {
  swatchesPerRow: 7,
  withPicker: !0,
  focusable: !0,
  size: "md",
  __staticSelector: "ColorPicker"
}, Ah = Ue((e, { size: t, swatchesPerRow: n }) => ({ wrapper: {
  "--cp-preview-size": Ze(t, "cp-preview-size"),
  "--cp-width": Ze(t, "cp-width"),
  "--cp-body-spacing": $t(t),
  "--cp-swatch-size": `${100 / n}%`,
  "--cp-thumb-size": Ze(t, "cp-thumb-size"),
  "--cp-saturation-height": Ze(t, "cp-saturation-height")
} })), Ti = ve((e) => {
  const t = ie("ColorPicker", Hw, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, format: l = "hex", value: d, defaultValue: f, onChange: p, onChangeEnd: h, withPicker: v, size: g, saturationLabel: b, hueLabel: x, alphaLabel: w, focusable: C, swatches: j, swatchesPerRow: k, fullWidth: R, onColorSwatchClick: D, __staticSelector: O, mod: E, attributes: A, name: P, hiddenInputProps: _, ...F } = t, B = Fe({
    name: O,
    props: t,
    classes: Pi,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: A,
    rootSelector: "wrapper",
    vars: c,
    varsResolver: Ah
  }), $ = m.useRef(l || "hex"), V = m.useRef(""), I = m.useRef(-1), N = m.useRef(!1), M = l === "hexa" || l === "rgba" || l === "hsla", [T, z, H] = bt({
    value: d,
    defaultValue: f,
    finalValue: "#FFFFFF",
    onChange: p
  }), [L, q] = m.useState(Eo(T)), X = () => {
    window.clearTimeout(I.current), N.current = !0;
  }, ne = () => {
    window.clearTimeout(I.current), I.current = window.setTimeout(() => {
      N.current = !1;
    }, 200);
  }, re = (ue) => {
    q((fe) => {
      const Ee = {
        ...fe,
        ...ue
      };
      return V.current = sn($.current, Ee), Ee;
    }), z(V.current);
  };
  return gr(() => {
    typeof d == "string" && Qr(d) && !N.current && q(Eo(d));
  }, [d]), gr(() => {
    $.current = l || "hex", z(sn($.current, L));
  }, [l]), /* @__PURE__ */ i.jsx(Ni, {
    value: {
      getStyles: B,
      unstyled: a
    },
    children: /* @__PURE__ */ i.jsxs(ae, {
      ...B("wrapper"),
      size: g,
      mod: [{ "full-width": R }, E],
      ...F,
      children: [
        P && /* @__PURE__ */ i.jsx("input", {
          type: "hidden",
          name: P,
          value: T,
          ..._
        }),
        v && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [/* @__PURE__ */ i.jsx(Ih, {
          value: L,
          onChange: re,
          onChangeEnd: ({ s: ue, v: fe }) => h?.(sn($.current, {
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
            children: [/* @__PURE__ */ i.jsx(rd, {
              value: L.h,
              onChange: (ue) => re({ h: ue }),
              onChangeEnd: (ue) => h?.(sn($.current, {
                ...L,
                h: ue
              })),
              size: g,
              focusable: C,
              "aria-label": x,
              onScrubStart: X,
              onScrubEnd: ne
            }), M && /* @__PURE__ */ i.jsx(od, {
              value: L.a,
              onChange: (ue) => re({ a: ue }),
              onChangeEnd: (ue) => {
                h?.(sn($.current, {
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
          }), M && /* @__PURE__ */ i.jsx(Vo, {
            color: T,
            radius: "sm",
            size: "var(--cp-preview-size)",
            ...B("preview")
          })]
        })] }),
        Array.isArray(j) && /* @__PURE__ */ i.jsx(Mh, {
          data: j,
          swatchesPerRow: k,
          focusable: C,
          setValue: z,
          value: T,
          onChangeEnd: (ue) => {
            const fe = sn(l, Eo(ue));
            D?.(fe), h?.(fe), H || q(Eo(ue));
          }
        })
      ]
    })
  });
});
Ti.classes = Pi;
Ti.varsResolver = Ah;
Ti.displayName = "@mantine/core/ColorPicker";
function qw({ style: e, ...t }) {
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
var yu = {
  eyeDropperIcon: "m_b077c2bc",
  eyeDropperButton: "m_66a028b5",
  colorPreview: "m_c5ccdcab",
  dropdown: "m_5ece2cd7"
};
const xu = {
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
}, Lh = Ue((e, { size: t }) => ({
  eyeDropperIcon: { "--ci-eye-dropper-icon-size": Ze(t, "ci-eye-dropper-icon-size") },
  eyeDropperButton: { "--ci-button-size": Ze(t, "ci-button-size") },
  colorPreview: { "--ci-preview-size": Ze(t, "ci-preview-size") }
})), As = ve((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "ColorInput"
  ], xu, e), { classNames: n, styles: o, unstyled: r, disallowInput: s, fixOnBlur: a, popoverProps: c, withPreview: l, withEyeDropper: d, eyeDropperIcon: f, closeOnColorSwatchClick: p, eyeDropperButtonProps: h, value: v, defaultValue: g, onChange: b, onChangeEnd: x, onClick: w, onFocus: C, onBlur: j, inputProps: k, format: R = "hex", wrapperProps: D, readOnly: O, withPicker: E, swatches: A, disabled: P, leftSection: _, rightSection: F, swatchesPerRow: B, fullWidth: $, ...V } = Oy("ColorInput", xu, e), I = Fe({
    name: "ColorInput",
    props: t,
    classes: yu,
    classNames: n,
    styles: o,
    unstyled: r,
    rootSelector: "wrapper",
    vars: t.vars,
    varsResolver: Lh
  }), { resolvedClassNames: N, resolvedStyles: M } = yi({
    classNames: n,
    styles: o,
    props: t
  }), [T, z] = m.useState(!1), [H, L] = m.useState(""), [q, X] = bt({
    value: v,
    defaultValue: g,
    finalValue: "",
    onChange: b
  }), { supported: ne, open: re } = Xy(), ue = /* @__PURE__ */ i.jsx(xn, {
    ...h,
    ...I("eyeDropperButton", {
      className: h?.className,
      style: h?.style
    }),
    variant: "subtle",
    color: "gray",
    unstyled: r,
    onClick: () => re().then((G) => {
      if (G?.sRGBHex) {
        const ce = sn(R, Eo(G.sRGBHex));
        X(ce), x?.(ce);
      }
    }).catch(() => {
    }),
    children: f || /* @__PURE__ */ i.jsx(qw, { ...I("eyeDropperIcon") })
  }), fe = (G) => {
    C?.(G), z(!0);
  }, Ee = (G) => {
    a && X(H), j?.(G), z(!1);
  }, te = (G) => {
    w?.(G), z(!0);
  };
  return m.useEffect(() => {
    (Qr(q) || q.trim() === "") && L(q);
  }, [q]), gr(() => {
    Qr(q) && X(sn(R, Eo(q)));
  }, [R]), /* @__PURE__ */ i.jsx(Xt.Wrapper, {
    ...D,
    classNames: N,
    styles: M,
    __staticSelector: "ColorInput",
    children: /* @__PURE__ */ i.jsxs(zt, {
      __staticSelector: "ColorInput",
      position: "bottom-start",
      offset: 5,
      opened: T,
      width: $ ? "target" : void 0,
      ...c,
      classNames: N,
      styles: M,
      unstyled: r,
      withRoles: !1,
      disabled: O || E === !1 && (!Array.isArray(A) || A.length === 0),
      children: [/* @__PURE__ */ i.jsx(zt.Target, { children: /* @__PURE__ */ i.jsx(Xt, {
        autoComplete: "off",
        ...V,
        ...k,
        classNames: N,
        styles: M,
        disabled: P,
        __staticSelector: "ColorInput",
        onFocus: fe,
        onBlur: Ee,
        onClick: te,
        spellCheck: !1,
        value: q,
        onChange: (G) => {
          const ce = G.currentTarget.value;
          X(ce), Qr(ce) && x?.(sn(R, Eo(ce)));
        },
        leftSection: _ || (l ? /* @__PURE__ */ i.jsx(Vo, {
          color: Qr(q) ? q : "#fff",
          size: "var(--ci-preview-size)",
          ...I("colorPreview")
        }) : null),
        readOnly: s || O,
        pointer: s,
        unstyled: r,
        rightSection: F || (d && !P && !O && ne ? ue : null)
      }) }), /* @__PURE__ */ i.jsx(zt.Dropdown, {
        onMouseDown: (G) => G.preventDefault(),
        className: yu.dropdown,
        children: /* @__PURE__ */ i.jsx(Ti, {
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
          onColorSwatchClick: () => p && z(!1),
          attributes: D.attributes,
          fullWidth: $
        })
      })]
    })
  });
});
As.classes = Vt.classes;
As.varsResolver = Lh;
As.displayName = "@mantine/core/ColorInput";
var Dh = {
  root: "m_3eebeb36",
  label: "m_9e365f20"
};
const Uw = { orientation: "horizontal" }, $h = Ue((e, { color: t, variant: n, size: o }) => ({ root: {
  "--divider-color": t ? ht(t, e) : void 0,
  "--divider-border-style": n,
  "--divider-size": Ze(o, "divider-size")
} })), Ri = ve((e) => {
  const t = ie("Divider", Uw, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, color: l, orientation: d, label: f, labelPosition: p, mod: h, attributes: v, ...g } = t, b = Fe({
    name: "Divider",
    classes: Dh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: v,
    vars: c,
    varsResolver: $h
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
Ri.classes = Dh;
Ri.varsResolver = $h;
Ri.displayName = "@mantine/core/Divider";
const Oh = vo((e) => {
  const { onChange: t, children: n, multiple: o, accept: r, name: s, form: a, resetRef: c, disabled: l, capture: d, inputProps: f, ref: p, ...h } = ie("FileButton", null, e), v = m.useRef(null), g = () => {
    !l && v.current?.click();
  }, b = (w) => {
    if (w.currentTarget.files === null) return t(o ? [] : null);
    t(o ? Array.from(w.currentTarget.files) : w.currentTarget.files[0] || null);
  };
  return Bf(c, () => {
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
Oh.displayName = "@mantine/core/FileButton";
const Ww = ({ value: e }) => /* @__PURE__ */ i.jsx("div", {
  style: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },
  children: Array.isArray(e) ? e.map((t) => t.name).join(", ") : e?.name
}), Kw = {
  valueComponent: Ww,
  size: "sm"
}, Ii = vo((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "FileInput"
  ], Kw, e), { unstyled: n, vars: o, onChange: r, value: s, defaultValue: a, multiple: c, accept: l, name: d, form: f, valueComponent: p, clearable: h, clearSectionMode: v, clearButtonProps: g, readOnly: b, capture: x, fileInputProps: w, rightSection: C, size: j, placeholder: k, component: R, resetRef: D, classNames: O, styles: E, attributes: A, ...P } = t, _ = m.useRef(null), { resolvedClassNames: F, resolvedStyles: B } = yi({
    classNames: O,
    styles: E,
    props: t
  }), [$, V] = bt({
    value: s,
    defaultValue: a,
    onChange: r,
    finalValue: c ? [] : null
  }), I = Array.isArray($) ? $.length !== 0 : $ !== null, N = /* @__PURE__ */ i.jsx(vi, {
    ...g,
    variant: "subtle",
    onClick: () => V(c ? [] : null),
    size: j,
    unstyled: n
  }), M = h && I && !b;
  return m.useEffect(() => {
    (Array.isArray($) && $.length === 0 || $ === null) && _.current?.();
  }, [$]), /* @__PURE__ */ i.jsx(Oh, {
    onChange: V,
    multiple: c,
    accept: l,
    name: d,
    form: f,
    resetRef: rt(_, D),
    disabled: b,
    capture: x,
    inputProps: w,
    children: (T) => /* @__PURE__ */ i.jsx(Vt, {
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
      classNames: O,
      styles: E,
      attributes: A,
      children: I ? /* @__PURE__ */ i.jsx(p, { value: $ }) : /* @__PURE__ */ i.jsx(Xt.Placeholder, {
        __staticSelector: "FileInput",
        classNames: F,
        styles: B,
        attributes: A,
        children: k
      })
    })
  });
});
Ii.classes = Vt.classes;
Ii.displayName = "@mantine/core/FileInput";
const Gw = [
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
], wu = {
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
function ju(e) {
  Object.keys(wu).forEach((t) => {
    e.style.setProperty(t, wu[t], "important");
  });
}
function Yw(e) {
  const t = window.getComputedStyle(e);
  if (t === null) return null;
  const n = {};
  for (const o of Gw) n[o] = t[o];
  return n.boxSizing === "" ? null : {
    sizingStyle: n,
    paddingSize: parseFloat(n.paddingBottom) + parseFloat(n.paddingTop),
    borderSize: parseFloat(n.borderBottomWidth) + parseFloat(n.borderTopWidth)
  };
}
let ct = null;
function Xw(e, t, n = 1, o = 1 / 0) {
  ct || (ct = document.createElement("textarea"), ct.setAttribute("tabindex", "-1"), ct.setAttribute("aria-hidden", "true"), ct.setAttribute("aria-label", "autosize measurement"), ju(ct)), ct.parentNode === null && document.body.appendChild(ct);
  const { paddingSize: r, borderSize: s, sizingStyle: a } = e, { boxSizing: c } = a;
  Object.keys(a).forEach((h) => {
    ct.style[h] = a[h];
  }), ju(ct), ct.value = t;
  let l = c === "border-box" ? ct.scrollHeight + s : ct.scrollHeight - r;
  ct.value = t, l = c === "border-box" ? ct.scrollHeight + s : ct.scrollHeight - r, ct.value = "x";
  const d = ct.scrollHeight - r;
  let f = d * n;
  c === "border-box" && (f = f + r + s), l = Math.max(f, l);
  let p = d * o;
  return c === "border-box" && (p = p + r + s), l = Math.min(p, l), [l, d];
}
function Jw({ maxRows: e, minRows: t, onChange: n, ref: o, ...r }) {
  const s = r.value !== void 0, a = m.useRef(null), c = rt(a, o), l = m.useRef(0), d = m.useRef(0), f = () => {
    const v = a.current;
    if (!v) return;
    const g = Yw(v);
    if (!g) return;
    const [b] = Xw(g, v.value || v.placeholder || "x", t, e);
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
const Do = ve((e) => {
  const { autosize: t, maxRows: n, minRows: o, __staticSelector: r, resize: s, bottomSection: a, bottomSectionProps: c, ...l } = ie([
    "Input",
    "InputWrapper",
    "Textarea"
  ], null, e), d = t && xp() !== "test", f = d ? {
    maxRows: n,
    minRows: o
  } : {};
  return /* @__PURE__ */ i.jsx(Vt, {
    component: d ? Jw : "textarea",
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
Do.classes = Vt.classes;
Do.displayName = "@mantine/core/Textarea";
const [Zw, Fr] = Gn("Modal component was not found in tree");
var Xn = {
  root: "m_9df02822",
  content: "m_54c44539",
  inner: "m_1f958f16",
  header: "m_d0e2b9cd"
};
const Mi = ve((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalBody", null, e), c = Fr();
  return /* @__PURE__ */ i.jsx(Up, {
    ...c.getStyles("body", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Mi.classes = Xn;
Mi.displayName = "@mantine/core/ModalBody";
const Ai = ve((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalCloseButton", null, e), c = Fr();
  return /* @__PURE__ */ i.jsx(Wp, {
    ...c.getStyles("close", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Ai.classes = Xn;
Ai.displayName = "@mantine/core/ModalCloseButton";
const Li = ve((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, __hidden: c, ...l } = ie("ModalContent", null, e), d = Fr(), f = d.scrollAreaComponent || aw;
  return /* @__PURE__ */ i.jsx(Kp, {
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
      style: { maxHeight: d.fullScreen ? "100dvh" : `calc(100dvh - (${Je(d.yOffset)} * 2))` },
      children: a
    })
  });
});
Li.classes = Xn;
Li.displayName = "@mantine/core/ModalContent";
const Di = ve((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalHeader", null, e), c = Fr();
  return /* @__PURE__ */ i.jsx(Gp, {
    ...c.getStyles("header", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Di.classes = Xn;
Di.displayName = "@mantine/core/ModalHeader";
const $i = ve((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalOverlay", null, e), c = Fr();
  return /* @__PURE__ */ i.jsx(Yp, {
    ...c.getStyles("overlay", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
$i.classes = Xn;
$i.displayName = "@mantine/core/ModalOverlay";
const Qw = {
  __staticSelector: "Modal",
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: Fo("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  yOffset: "5dvh"
}, zh = Ue((e, { radius: t, size: n, yOffset: o, xOffset: r }) => ({ root: {
  "--modal-radius": t === void 0 ? void 0 : Tt(t),
  "--modal-size": Ze(n, "modal-size"),
  "--modal-y-offset": Je(o),
  "--modal-x-offset": Je(r)
} })), Ls = ve((e) => {
  const t = ie("ModalRoot", Qw, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, yOffset: l, scrollAreaComponent: d, radius: f, fullScreen: p, centered: h, xOffset: v, __staticSelector: g, attributes: b, ...x } = t, w = Fe({
    name: g,
    classes: Xn,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: c,
    varsResolver: zh
  });
  return /* @__PURE__ */ i.jsx(Zw, {
    value: {
      yOffset: l,
      scrollAreaComponent: d,
      getStyles: w,
      fullScreen: p
    },
    children: /* @__PURE__ */ i.jsx(qp, {
      ...w("root"),
      "data-full-screen": p || void 0,
      "data-centered": h || void 0,
      "data-offset-scrollbars": d === kn.Autosize || void 0,
      unstyled: a,
      ...x
    })
  });
});
Ls.classes = Xn;
Ls.varsResolver = zh;
Ls.displayName = "@mantine/core/ModalRoot";
const Fh = m.createContext(null);
function _h({ children: e }) {
  const [t, n] = m.useState([]), [o, r] = m.useState(Fo("modal")), [s] = m.useState(() => /* @__PURE__ */ new WeakSet());
  return /* @__PURE__ */ i.jsx(Fh, {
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
_h.displayName = "@mantine/core/ModalStack";
const Oi = ve((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalTitle", null, e), c = Fr();
  return /* @__PURE__ */ i.jsx(Xp, {
    ...c.getStyles("title", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Oi.classes = Xn;
Oi.displayName = "@mantine/core/ModalTitle";
const e0 = {
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: Fo("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  withOverlay: !0,
  withCloseButton: !0
}, ft = ve((e) => {
  const { title: t, withOverlay: n, overlayProps: o, withCloseButton: r, closeButtonProps: s, children: a, radius: c, opened: l, stackId: d, zIndex: f, ...p } = ie("Modal", e0, e), h = m.use(Fh), v = !!t || r, g = h && d ? {
    closeOnEscape: h.currentId === d,
    trapFocus: h.currentId === d,
    zIndex: h.getZIndex(d),
    __handledEscapeEvents: h.handledEscapeEvents
  } : {}, b = n === !1 ? !1 : d && h ? h.currentId === d : l;
  return m.useEffect(() => {
    h && d && (l ? h.addModal(d, f || Fo("modal")) : h.removeModal(d));
  }, [
    l,
    d,
    f
  ]), /* @__PURE__ */ i.jsxs(Ls, {
    radius: c,
    opened: l,
    zIndex: h && d ? h.getZIndex(d) : f,
    ...p,
    ...g,
    children: [n && /* @__PURE__ */ i.jsx($i, {
      visible: b,
      transitionProps: h && d ? { duration: 0 } : void 0,
      ...o
    }), /* @__PURE__ */ i.jsxs(Li, {
      radius: c,
      __hidden: h && d && l ? d !== h.currentId : !1,
      children: [v && /* @__PURE__ */ i.jsxs(Di, { children: [t && /* @__PURE__ */ i.jsx(Oi, { children: t }), r && /* @__PURE__ */ i.jsx(Ai, { ...s })] }), /* @__PURE__ */ i.jsx(Mi, { children: a })]
    })]
  });
});
ft.classes = Xn;
ft.displayName = "@mantine/core/Modal";
ft.Root = Ls;
ft.Overlay = $i;
ft.Content = Li;
ft.Body = Mi;
ft.Header = Di;
ft.Title = Oi;
ft.CloseButton = Ai;
ft.Stack = _h;
function t0(e, t) {
  const n = t.trim().toLowerCase();
  if (n === "") return;
  const o = Object.values(e).filter((r) => !r.disabled && r.label.trim().toLowerCase() === n);
  return o.length === 1 ? o[0] : void 0;
}
function n0(e) {
  return "group" in e;
}
function sd({ data: e }) {
  if (n0(e)) {
    const r = e.items.map((s) => /* @__PURE__ */ i.jsx(sd, { data: s }, s.value));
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
sd.displayName = "@mantine/core/NativeSelectOption";
const o0 = {
  size: "sm",
  rightSectionPointerEvents: "none"
}, po = ve((e) => {
  const { data: t, children: n, size: o, error: r, rightSection: s, unstyled: a, ...c } = ie([
    "Input",
    "InputWrapper",
    "NativeSelect"
  ], o0, e), l = sh(t).map((d, f) => /* @__PURE__ */ i.jsx(sd, { data: d }, f));
  return /* @__PURE__ */ i.jsx(Vt, {
    component: "select",
    ...c,
    __staticSelector: "NativeSelect",
    size: o,
    pointer: !0,
    error: r,
    unstyled: a,
    rightSection: s || /* @__PURE__ */ i.jsx(Ms, {
      size: o,
      error: r,
      unstyled: a
    }),
    children: n || l
  });
});
po.classes = Vt.classes;
po.displayName = "@mantine/core/NativeSelect";
function Bh(e, t) {
  var n = {};
  for (var o in e)
    Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
var br;
(function(e) {
  e.event = "event", e.props = "prop";
})(br || (br = {}));
function to() {
}
function r0(e) {
  var t, n = void 0;
  return function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t && o.length === t.length && o.every(function(s, a) {
      return s === t[a];
    }) || (t = o, n = e.apply(void 0, o)), n;
  };
}
function us(e) {
  return !!(e || "").match(/\d/);
}
function ro(e) {
  return e == null;
}
function s0(e) {
  return typeof e == "number" && isNaN(e);
}
function Vh(e) {
  return ro(e) || s0(e) || typeof e == "number" && !isFinite(e);
}
function Hh(e) {
  return e.replace(/[-[\]/{}()*+?.\\^$|]/g, "\\$&");
}
function a0(e) {
  switch (e) {
    case "lakh":
      return /(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g;
    case "wan":
      return /(\d)(?=(\d{4})+(?!\d))/g;
    default:
      return /(\d)(?=(\d{3})+(?!\d))/g;
  }
}
function i0(e, t, n) {
  var o = a0(n), r = e.search(/[1-9]/);
  return r = r === -1 ? e.length : r, e.substring(0, r) + e.substring(r, e.length).replace(o, "$1" + t);
}
function Su(e) {
  var t = m.useRef(e);
  t.current = e;
  var n = m.useRef(function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t.current.apply(t, o);
  });
  return n.current;
}
function ad(e, t) {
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
function c0(e) {
  if (!e)
    return e;
  var t = e[0] === "-";
  t && (e = e.substring(1, e.length));
  var n = e.split("."), o = n[0].replace(/^0+/, "") || "0", r = n[1] || "";
  return (t ? "-" : "") + o + (r ? "." + r : "");
}
function qh(e, t, n) {
  for (var o = "", r = n ? "0" : "", s = 0; s <= t - 1; s++)
    o += e[s] || r;
  return o;
}
function ku(e, t) {
  return Array(t + 1).join(e);
}
function Uh(e) {
  var t = e + "", n = t[0] === "-" ? "-" : "";
  n && (t = t.substring(1));
  var o = t.split(/[eE]/g), r = o[0], s = o[1];
  if (s = Number(s), !s)
    return n + r;
  r = r.replace(".", "");
  var a = 1 + s, c = r.length;
  return a < 0 ? r = "0." + ku("0", Math.abs(a)) + r : a >= c ? r = r + ku("0", a - c) : r = (r.substring(0, a) || "0") + "." + r.substring(a), n + r;
}
function Cu(e, t, n) {
  if (["", "-"].indexOf(e) !== -1)
    return e;
  var o = (e.indexOf(".") !== -1 || n) && t, r = ad(e), s = r.beforeDecimal, a = r.afterDecimal, c = r.hasNegation, l = parseFloat("0." + (a || "0")), d = a.length <= t ? "0." + a : l.toFixed(t), f = d.split("."), p = s;
  s && Number(f[0]) && (p = s.split("").reverse().reduce(function(b, x, w) {
    return b.length > w ? (Number(b[0]) + Number(x)).toString() + b.substring(1, b.length) : x + b;
  }, f[0]));
  var h = qh(f[1] || "", t, n), v = c ? "-" : "", g = o ? "." : "";
  return "" + v + p + g + h;
}
function ko(e, t) {
  if (e.value = e.value, e !== null) {
    if (e.createTextRange) {
      var n = e.createTextRange();
      return n.move("character", t), n.select(), !0;
    }
    return e.selectionStart || e.selectionStart === 0 ? (e.focus(), e.setSelectionRange(t, t), !0) : (e.focus(), !1);
  }
}
var Wh = r0(function(e, t) {
  for (var n = 0, o = 0, r = e.length, s = t.length; e[n] === t[n] && n < r; )
    n++;
  for (; e[r - 1 - o] === t[s - 1 - o] && s - o > n && r - o > n; )
    o++;
  return {
    from: { start: n, end: r - o },
    to: { start: n, end: s - o }
  };
}), l0 = function(e, t) {
  var n = Math.min(e.selectionStart, t);
  return {
    from: { start: n, end: e.selectionEnd },
    to: { start: n, end: t }
  };
};
function d0(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function pc(e) {
  return Math.max(e.selectionStart, e.selectionEnd);
}
function u0() {
  return typeof navigator < "u" && !(navigator.platform && /iPhone|iPod/.test(navigator.platform));
}
function f0(e) {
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
function p0(e) {
  var t = e.currentValue, n = e.formattedValue, o = e.currentValueIndex, r = e.formattedValueIndex;
  return t[o] === n[r];
}
function h0(e, t, n, o, r, s, a) {
  a === void 0 && (a = p0);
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
function Eu(e, t, n, o) {
  var r = e.length;
  if (t = d0(t, 0, r), o === "left") {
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
function m0(e) {
  for (var t = Array.from({ length: e.length + 1 }).map(function() {
    return !0;
  }), n = 0, o = t.length; n < o; n++)
    t[n] = !!(us(e[n]) || us(e[n - 1]));
  return t;
}
function Kh(e, t, n, o, r, s) {
  s === void 0 && (s = to);
  var a = Su(function(g, b) {
    var x, w;
    return Vh(g) ? (w = "", x = "") : typeof g == "number" || b ? (w = typeof g == "number" ? Uh(g) : g, x = o(w)) : (w = r(g, void 0), x = o(w)), { formattedValue: x, numAsString: w };
  }), c = m.useState(function() {
    return a(ro(e) ? t : e, n);
  }), l = c[0], d = c[1], f = Su(function(g, b) {
    g.formattedValue !== l.formattedValue && d({
      formattedValue: g.formattedValue,
      numAsString: g.value
    }), s(g, b);
  }), p = e, h = n;
  ro(e) && (p = l.numAsString, h = !0);
  var v = a(p, h);
  return m.useMemo(function() {
    d(v);
  }, [v.formattedValue]), m.useEffect(function() {
    if (!ro(t) && ro(e) && l.formattedValue !== "") {
      var g = parseFloat(l.numAsString);
      f({
        formattedValue: l.formattedValue,
        value: l.numAsString,
        floatValue: isNaN(g) ? void 0 : g
      }, { event: void 0, source: br.props });
    }
  }, []), [l, f];
}
function g0(e) {
  return e.replace(/[^0-9]/g, "");
}
function v0(e) {
  return e;
}
function b0(e) {
  var t = e.type;
  t === void 0 && (t = "text");
  var n = e.displayType;
  n === void 0 && (n = "input");
  var o = e.customInput, r = e.renderText, s = e.getInputRef, a = e.format;
  a === void 0 && (a = v0);
  var c = e.removeFormatting;
  c === void 0 && (c = g0);
  var l = e.defaultValue, d = e.valueIsNumericString, f = e.onValueChange, p = e.isAllowed, h = e.onChange;
  h === void 0 && (h = to);
  var v = e.onKeyDown;
  v === void 0 && (v = to);
  var g = e.onMouseUp;
  g === void 0 && (g = to);
  var b = e.onFocus;
  b === void 0 && (b = to);
  var x = e.onBlur;
  x === void 0 && (x = to);
  var w = e.value, C = e.getCaretBoundary;
  C === void 0 && (C = m0);
  var j = e.isValidInputCharacter;
  j === void 0 && (j = us);
  var k = e.isCharacterSame, R = Bh(e, ["type", "displayType", "customInput", "renderText", "getInputRef", "format", "removeFormatting", "defaultValue", "valueIsNumericString", "onValueChange", "isAllowed", "onChange", "onKeyDown", "onMouseUp", "onFocus", "onBlur", "value", "getCaretBoundary", "isValidInputCharacter", "isCharacterSame"]), D = Kh(w, l, !!d, a, c, f), O = D[0], E = O.formattedValue, A = O.numAsString, P = D[1], _ = m.useRef(), F = m.useRef({ formattedValue: E, numAsString: A }), B = function(U, Y) {
    F.current = { formattedValue: U.formattedValue, numAsString: U.value }, P(U, Y);
  }, $ = m.useState(!1), V = $[0], I = $[1], N = m.useRef(null), M = m.useRef({
    setCaretTimeout: null,
    focusTimeout: null
  });
  m.useEffect(function() {
    return I(!0), function() {
      clearTimeout(M.current.setCaretTimeout), clearTimeout(M.current.focusTimeout);
    };
  }, []);
  var T = a, z = function(U, Y) {
    var oe = parseFloat(Y);
    return {
      formattedValue: U,
      value: Y,
      floatValue: isNaN(oe) ? void 0 : oe
    };
  }, H = function(U, Y, oe) {
    U.selectionStart === 0 && U.selectionEnd === U.value.length || (ko(U, Y), M.current.setCaretTimeout = setTimeout(function() {
      U.value === oe && U.selectionStart !== Y && ko(U, Y);
    }, 0));
  }, L = function(U, Y, oe) {
    return Eu(U, Y, C(U), oe);
  }, q = function(U, Y, oe) {
    var Pe = C(Y), De = h0(Y, E, U, oe, Pe, j, k);
    return De = Eu(Y, De, Pe), De;
  }, X = function(U) {
    var Y = U.formattedValue;
    Y === void 0 && (Y = "");
    var oe = U.input, Pe = U.source, De = U.event, we = U.numAsString, ke;
    if (oe) {
      var st = U.inputValue || oe.value, _e = pc(oe);
      oe.value = Y, ke = q(st, Y, _e), ke !== void 0 && H(oe, ke, Y);
    }
    Y !== E && B(z(Y, we), { event: De, source: Pe });
  };
  m.useEffect(function() {
    var U = F.current, Y = U.formattedValue, oe = U.numAsString;
    (E !== Y || A !== oe) && B(z(E, A), {
      event: void 0,
      source: br.props
    });
  }, [E, A]);
  var ne = N.current ? pc(N.current) : void 0, re = typeof window < "u" ? m.useLayoutEffect : m.useEffect;
  re(function() {
    var U = N.current;
    if (E !== F.current.formattedValue && U) {
      var Y = q(F.current.formattedValue, E, ne);
      U.value = E, H(U, Y, E);
    }
  }, [E]);
  var ue = function(U, Y, oe) {
    var Pe = Y.target, De = _.current ? l0(_.current, Pe.selectionEnd) : Wh(E, U), we = Object.assign(Object.assign({}, De), { lastValue: E }), ke = c(U, we), st = T(ke);
    if (ke = c(st, void 0), p && !p(z(st, ke))) {
      var _e = Y.target, Se = pc(_e), wt = q(U, E, Se);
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
  }, Ee = function(U) {
    var Y = U.target, oe = Y.value, Pe = ue(oe, U, br.event);
    Pe && h(U), _.current = void 0;
  }, te = function(U) {
    var Y = U.target, oe = U.key, Pe = Y.selectionStart, De = Y.selectionEnd, we = Y.value;
    we === void 0 && (we = "");
    var ke;
    oe === "ArrowLeft" || oe === "Backspace" ? ke = Math.max(Pe - 1, 0) : oe === "ArrowRight" ? ke = Math.min(Pe + 1, we.length) : oe === "Delete" && (ke = Pe);
    var st = 0;
    oe === "Delete" && Pe === De && (st = 1);
    var _e = oe === "ArrowLeft" || oe === "ArrowRight";
    if (ke === void 0 || Pe !== De && !_e) {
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
      var Pe = Y.selectionStart, De = Y.selectionEnd, we = Y.value;
      if (we === void 0 && (we = ""), Pe === De) {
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
      var Pe = Y.selectionStart, De = Y.selectionEnd, we = Y.value;
      we === void 0 && (we = "");
      var ke = L(we, Pe);
      ke !== Pe && !(Pe === 0 && De === we.length) && H(Y, ke, we), b(Object.assign(Object.assign({}, U), { currentTarget: oe }));
    }, 0);
  }, pe = function(U) {
    N.current = null, clearTimeout(M.current.focusTimeout), clearTimeout(M.current.setCaretTimeout), x(U);
  }, me = V && u0() ? "numeric" : void 0, ee = Object.assign({ inputMode: me }, R, {
    type: t,
    value: E,
    onChange: Ee,
    onKeyDown: te,
    onMouseUp: G,
    onFocus: ce,
    onBlur: pe
  });
  if (n === "text")
    return r ? nr.createElement(nr.Fragment, null, r(E, R) || null) : nr.createElement("span", Object.assign({}, R, { ref: s }), E);
  if (o) {
    var K = o;
    return nr.createElement(K, Object.assign({}, ee, { ref: s }));
  }
  return nr.createElement("input", Object.assign({}, ee, { ref: s }));
}
function Nu(e, t) {
  var n = t.decimalScale, o = t.fixedDecimalScale, r = t.prefix;
  r === void 0 && (r = "");
  var s = t.suffix;
  s === void 0 && (s = "");
  var a = t.allowNegative, c = t.thousandsGroupStyle;
  if (c === void 0 && (c = "thousand"), e === "" || e === "-")
    return e;
  var l = zi(t), d = l.thousandSeparator, f = l.decimalSeparator, p = n !== 0 && e.indexOf(".") !== -1 || n && o, h = ad(e, a), v = h.beforeDecimal, g = h.afterDecimal, b = h.addNegation;
  return n !== void 0 && (g = qh(g, n, !!o)), d && (v = i0(v, d, c)), r && (v = r + v), s && (g = g + s), b && (v = "-" + v), e = v + (p && f || "") + g, e;
}
function zi(e) {
  var t = e.decimalSeparator;
  t === void 0 && (t = ".");
  var n = e.thousandSeparator, o = e.allowedDecimalSeparators;
  return n === !0 && (n = ","), o || (o = [t, "."]), {
    decimalSeparator: t,
    thousandSeparator: n,
    allowedDecimalSeparators: o
  };
}
function y0(e, t) {
  e === void 0 && (e = "");
  var n = new RegExp("(-)"), o = new RegExp("(-)(.)*(-)"), r = n.test(e), s = o.test(e);
  return e = e.replace(/-/g, ""), r && !s && t && (e = "-" + e), e;
}
function x0(e, t) {
  return new RegExp("(^-)|[0-9]|" + Hh(e), "g");
}
function w0(e, t, n) {
  return e === "" ? !0 : !t?.match(/\d/) && !n?.match(/\d/) && typeof e == "string" && !isNaN(Number(e));
}
function j0(e, t, n) {
  var o;
  t === void 0 && (t = f0(e));
  var r = n.allowNegative, s = n.prefix;
  s === void 0 && (s = "");
  var a = n.suffix;
  a === void 0 && (a = "");
  var c = n.decimalScale, l = t.from, d = t.to, f = d.start, p = d.end, h = zi(n), v = h.allowedDecimalSeparators, g = h.decimalSeparator, b = e[p] === g;
  if (us(e) && (e === s || e === a) && t.lastValue === "")
    return e;
  if (p - f === 1 && v.indexOf(e[f]) !== -1) {
    var x = c === 0 ? "" : g;
    e = e.substring(0, f) + x + e.substring(f + 1, e.length);
  }
  var w = function(N, M, T) {
    var z = !1, H = !1;
    s.startsWith("-") ? z = !1 : N.startsWith("--") ? (z = !1, H = !0) : a.startsWith("-") && N.length === a.length ? z = !1 : N[0] === "-" && (z = !0);
    var L = z ? 1 : 0;
    return H && (L = 2), L && (N = N.substring(L), M -= L, T -= L), { value: N, start: M, end: T, hasNegation: z };
  }, C = w(e, f, p), j = C.hasNegation;
  o = C, e = o.value, f = o.start, p = o.end;
  var k = w(t.lastValue, l.start, l.end), R = k.start, D = k.end, O = k.value, E = e.substring(f, p);
  e.length && O.length && (R > O.length - a.length || D < s.length) && !(E && a.startsWith(E)) && (e = O);
  var A = 0;
  e.startsWith(s) ? A += s.length : f < s.length && (A = f), e = e.substring(A), p -= A;
  var P = e.length, _ = e.length - a.length;
  e.endsWith(a) ? P = _ : (p > _ || p > e.length - a.length) && (P = p), e = e.substring(0, P), e = y0(j ? "-" + e : e, r), e = (e.match(x0(g)) || []).join("");
  var F = e.indexOf(g);
  e = e.replace(new RegExp(Hh(g), "g"), function(N, M) {
    return M === F ? "." : "";
  });
  var B = ad(e, r), $ = B.beforeDecimal, V = B.afterDecimal, I = B.addNegation;
  return d.end - d.start < l.end - l.start && $ === "" && b && !parseFloat(V) && (e = I ? "-" : ""), e;
}
function S0(e, t) {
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
function k0(e) {
  var t = zi(e), n = t.thousandSeparator, o = t.decimalSeparator, r = e.prefix;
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
function C0(e) {
  e = k0(e), e.decimalSeparator, e.allowedDecimalSeparators, e.thousandsGroupStyle;
  var t = e.suffix, n = e.allowNegative, o = e.allowLeadingZeros, r = e.onKeyDown;
  r === void 0 && (r = to);
  var s = e.onBlur;
  s === void 0 && (s = to);
  var a = e.thousandSeparator, c = e.decimalScale, l = e.fixedDecimalScale, d = e.prefix;
  d === void 0 && (d = "");
  var f = e.defaultValue, p = e.value, h = e.valueIsNumericString, v = e.onValueChange, g = Bh(e, ["decimalSeparator", "allowedDecimalSeparators", "thousandsGroupStyle", "suffix", "allowNegative", "allowLeadingZeros", "onKeyDown", "onBlur", "thousandSeparator", "decimalScale", "fixedDecimalScale", "prefix", "defaultValue", "value", "valueIsNumericString", "onValueChange"]), b = zi(e), x = b.decimalSeparator, w = b.allowedDecimalSeparators, C = function(I) {
    return Nu(I, e);
  }, j = function(I, N) {
    return j0(I, N, e);
  }, k = ro(p) ? f : p, R = h ?? w0(k, d, t);
  ro(p) ? ro(f) || (R = R || typeof f == "number") : R = R || typeof p == "number";
  var D = function(I) {
    return Vh(I) ? I : (typeof I == "number" && (I = Uh(I)), R && typeof c == "number" ? Cu(I, c, !!l) : I);
  }, O = Kh(D(p), D(f), !!R, C, j, v), E = O[0], A = E.numAsString, P = E.formattedValue, _ = O[1], F = function(I) {
    var N = I.target, M = I.key, T = N.selectionStart, z = N.selectionEnd, H = N.value;
    if (H === void 0 && (H = ""), (M === "Backspace" || M === "Delete") && z < d.length && H !== "-") {
      I.preventDefault();
      return;
    }
    if (T !== z) {
      r(I);
      return;
    }
    M === "Backspace" && H[0] === "-" && T === d.length + 1 && n && ko(N, 1), c && l && (M === "Backspace" && H[T - 1] === x ? (ko(N, T - 1), I.preventDefault()) : M === "Delete" && H[T] === x && I.preventDefault()), w?.includes(M) && H[T] === x && ko(N, T + 1);
    var L = a === !0 ? "," : a;
    M === "Backspace" && H[T - 1] === L && ko(N, T - 1), M === "Delete" && H[T] === L && ko(N, T + 1), r(I);
  }, B = function(I) {
    var N = A;
    if (N.match(/\d/g) || (N = ""), o || (N = c0(N)), l && c && (N = Cu(N, c, l)), N !== A) {
      var M = Nu(N, e);
      _({
        formattedValue: M,
        value: N,
        floatValue: parseFloat(N)
      }, {
        event: I,
        source: br.event
      });
    }
    s(I);
  }, $ = function(I) {
    return I === x ? !0 : us(I);
  }, V = function(I) {
    var N = I.currentValue, M = I.lastValue, T = I.formattedValue, z = I.currentValueIndex, H = I.formattedValueIndex, L = N[z], q = T[H], X = Wh(M, N), ne = X.to, re = function(ue) {
      return j(ue).indexOf(".") + d.length;
    };
    return p === 0 && l && c && N[ne.start] === x && re(N) < z && re(T) > H ? !1 : z >= ne.start && z < ne.end && w && w.includes(L) && q === x ? !0 : L === q;
  };
  return Object.assign(Object.assign({}, g), {
    value: P,
    valueIsNumericString: !1,
    isValidInputCharacter: $,
    isCharacterSame: V,
    onValueChange: _,
    format: C,
    removeFormatting: j,
    getCaretBoundary: function(I) {
      return S0(I, e);
    },
    onKeyDown: F,
    onBlur: B
  });
}
function E0(e) {
  var t = C0(e);
  return nr.createElement(b0, Object.assign({}, t));
}
function Pu(e, t) {
  return /\d/.test(e) || e === t;
}
function N0(e, t, n, o) {
  let r = 0;
  for (let s = 0; s < t && s < e.length; s += 1) Pu(e[s], o) && (r += 1);
  if (r === 0) return Math.min(t, n.length);
  for (let s = 0; s < n.length; s += 1) if (Pu(n[s], o) && (r -= 1, r === 0))
    return s + 1;
  return n.length;
}
function P0(e, t) {
  let n = 0;
  for (; t + n < e.length && /\d/.test(e[t + n]); ) n += 1;
  return n;
}
function T0(e, { decimalSeparator: t, thousandSeparator: n, allowedDecimalSeparators: o, thousandsGroupStyle: r }) {
  const s = new Set([...o, t].filter((v) => v.length === 1)), a = e.split(""), c = a.reduce((v, g, b) => (s.has(g) && v.push(b), v), []);
  if (c.length === 0) return e;
  const l = c[c.length - 1], d = a[l], f = c.filter((v) => a[v] === d).length, p = r === "wan" ? 4 : 3;
  let h = -1;
  return f === 1 && (d === t ? h = l : d === n ? h = P0(e, l + 1) === p ? -1 : l : h = l), a.map((v, g) => g === h ? t : s.has(v) && v !== n ? "" : v).join("");
}
function Tu({ direction: e, style: t, ...n }) {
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
var qc = {
  root: "m_e2f5cd4e",
  controls: "m_95e17d22",
  control: "m_80b4b171"
};
const R0 = /^(0\.0*|-0(\.0*)?)$/, Ru = /^-?0\d+(\.\d+)?\.?$/, I0 = /\.\d*0$/, Gh = /^-?\d+\.$/;
function Uc(e) {
  return typeof e == "string" && e !== "" && !Number.isNaN(Number(e));
}
function hc(e) {
  return typeof e == "bigint";
}
function mc(e) {
  return typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : e === "" || Uc(e) && Number(e) < Number.MAX_SAFE_INTEGER;
}
function Yh(e, t) {
  return e === "" || e === "-" || !t && e.startsWith("-") ? !1 : /^-?\d+$/.test(e);
}
function gc(e, t) {
  return typeof e == "bigint" ? !0 : e === "" || Yh(e, t);
}
function es(e) {
  if (!/^-?\d+$/.test(e)) return null;
  try {
    return BigInt(e);
  } catch {
    return null;
  }
}
function na(e) {
  if (typeof e == "bigint") return e;
  if (typeof e == "number" && Number.isFinite(e) && Number.isInteger(e)) return BigInt(e);
}
function xa(e, t, n) {
  return t !== void 0 && e < t ? t : n !== void 0 && e > n ? n : e;
}
function M0(e) {
  return e.toString().replace(".", "").length;
}
function A0(e, t) {
  return (typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : !Number.isNaN(Number(e))) && !Number.isNaN(e) && M0(t) < 14 && t !== "";
}
function L0(e, t, n) {
  return e === void 0 ? !0 : (t === void 0 || e >= t) && (n === void 0 || e <= n);
}
const vc = {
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
}, Xh = Ue((e, { size: t }) => ({ controls: { "--ni-chevron-size": Ze(t, "ni-chevron-size") } }));
function Iu(e, t) {
  return t ? `${e}.` : e;
}
function D0(e, t) {
  const n = Gh.test(e), o = t.trim ? e.replace(/^0+(?=\d)/, "") : e, r = parseFloat(o);
  if (Number.isNaN(r)) return o;
  if (!t.clamp) return t.trim ? Iu(r, n) : e;
  const s = r > Number.MAX_SAFE_INTEGER && t.max !== void 0 ? t.max : io(r, t.min, t.max);
  return !t.trim && s === r ? e : Iu(s, n);
}
function $0(e, t) {
  if (e === "" || e === "-") return e;
  const n = es(e);
  return n === null ? e : t.clampBehavior === "blur" ? xa(n, t.min, t.max) : n;
}
const yr = vo((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "NumberInput"
  ], vc, e), { className: n, classNames: o, styles: r, unstyled: s, vars: a, onChange: c, onValueChange: l, value: d, defaultValue: f, max: p, min: h, step: v, hideControls: g, rightSection: b, isAllowed: x, clampBehavior: w, onBlur: C, allowDecimal: j, decimalScale: k, onKeyDown: R, onKeyDownCapture: D, handlersRef: O, startValue: E, disabled: A, rightSectionPointerEvents: P, allowNegative: _, readOnly: F, size: B, rightSectionWidth: $, stepHoldInterval: V, stepHoldDelay: I, allowLeadingZeros: N, withKeyboardEvents: M, trimLeadingZeroesOnBlur: T, allowedDecimalSeparators: z, selectAllOnFocus: H, onMinReached: L, onMaxReached: q, onFocus: X, attributes: ne, ref: re, ...ue } = t, fe = _ ?? !0, Ee = N ?? !0, te = Fe({
    name: "NumberInput",
    classes: qc,
    props: t,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: ne,
    vars: a,
    varsResolver: Xh
  }), { resolvedClassNames: G, resolvedStyles: ce } = yi({
    classNames: o,
    styles: r,
    props: t
  }), pe = m.useRef(hc(d) || hc(f) ? "bigint" : "number");
  hc(d) ? pe.current = "bigint" : typeof d == "number" && (pe.current = "number");
  const me = pe.current === "bigint", [ee, K] = bt({
    value: d,
    defaultValue: f,
    finalValue: "",
    onChange: c
  }), U = I !== void 0 && V !== void 0, Y = m.useRef(null), oe = m.useRef(null), Pe = m.useRef(0), De = typeof h == "number" ? h : void 0, we = typeof p == "number" ? p : void 0, ke = typeof v == "number" ? v : vc.step, st = typeof E == "number" ? E : vc.startValue, _e = na(h), Se = na(p), wt = na(v) ?? BigInt(1), Oe = na(E) ?? BigInt(0), Qe = (Q) => !Yh(Q, fe) || Ee && Ru.test(Q) ? Q : es(Q) ?? Q, gn = (Q) => {
    const le = Number(Q);
    return Number.isSafeInteger(le) ? le : void 0;
  }, Rt = (Q, le) => {
    le.source === "event" && K(me ? Qe(Q.value) : A0(Q.floatValue, Q.value) && !R0.test(Q.value) && !(Ee && Ru.test(Q.value)) && !I0.test(Q.value) && !Gh.test(Q.value) ? Q.floatValue : Q.value), l?.(Q, le);
  }, on = (Q) => {
    const le = String(Q).match(/(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/);
    return le ? Math.max(0, (le[1] ? le[1].length : 0) - (le[2] ? +le[2] : 0)) : 0;
  }, It = (Q) => {
    Y.current && typeof Q < "u" && Y.current.setSelectionRange(Q, Q);
  }, Jn = m.useRef(Dc);
  Jn.current = () => {
    if (me) {
      if (!gc(ee, fe)) return;
      let Xe;
      const He = ee;
      if (typeof He == "bigint") {
        const Ge = He + wt;
        Se !== void 0 && Ge > Se && q?.(), Xe = Se !== void 0 && Ge > Se ? Se : Ge;
      } else if (typeof He == "string" && He !== "") {
        const Ge = es(He);
        if (Ge === null) return;
        const Mt = Ge + wt;
        Se !== void 0 && Mt > Se && q?.(), Xe = Se !== void 0 && Mt > Se ? Se : Mt;
      } else Xe = xa(Oe, _e, Se);
      const Te = Xe.toString();
      K(Xe), l?.({
        floatValue: gn(Xe),
        formattedValue: Te,
        value: Te
      }, { source: "increment" }), setTimeout(() => It(Y.current?.value.length), 0);
      return;
    }
    if (!mc(ee)) return;
    let Q;
    const le = on(ee), pt = on(ke), Ut = Math.max(le, pt), Ae = 10 ** Ut;
    if (!Uc(ee) && (typeof ee != "number" || Number.isNaN(ee))) Q = io(st, De, we);
    else if (we !== void 0) {
      const Xe = (Math.round(Number(ee) * Ae) + Math.round(ke * Ae)) / Ae;
      Xe > we && q?.(), Q = Xe <= we ? Xe : we;
    } else Q = (Math.round(Number(ee) * Ae) + Math.round(ke * Ae)) / Ae;
    const Be = Q.toFixed(Ut);
    K(parseFloat(Be)), l?.({
      floatValue: parseFloat(Be),
      formattedValue: Be,
      value: Be
    }, { source: "increment" }), setTimeout(() => It(Y.current?.value.length), 0);
  };
  const Zn = m.useRef(Dc);
  Zn.current = () => {
    if (me) {
      if (!gc(ee, fe)) return;
      let He;
      const Te = _e !== void 0 ? _e : fe ? void 0 : BigInt(0), Ge = ee;
      if (typeof Ge == "bigint") {
        const rn = Ge - wt;
        Te !== void 0 && rn < Te && L?.(), He = Te !== void 0 && rn < Te ? Te : rn;
      } else if (typeof Ge == "string" && Ge !== "") {
        const rn = es(Ge);
        if (rn === null) return;
        const Go = rn - wt;
        Te !== void 0 && Go < Te && L?.(), He = Te !== void 0 && Go < Te ? Te : Go;
      } else He = xa(Oe, Te, Se);
      const Mt = He.toString();
      K(He), l?.({
        floatValue: gn(He),
        formattedValue: Mt,
        value: Mt
      }, { source: "decrement" }), setTimeout(() => It(Y.current?.value.length), 0);
      return;
    }
    if (!mc(ee)) return;
    let Q;
    const le = De !== void 0 ? De : fe ? Number.MIN_SAFE_INTEGER : 0, pt = on(ee), Ut = on(ke), Ae = Math.max(pt, Ut), Be = 10 ** Ae;
    if (!Uc(ee) && typeof ee != "number" || Number.isNaN(ee)) Q = io(st, le, we);
    else {
      const He = (Math.round(Number(ee) * Be) - Math.round(ke * Be)) / Be;
      le !== void 0 && He < le && L?.(), Q = le !== void 0 && He < le ? le : He;
    }
    const Xe = Q.toFixed(Ae);
    K(parseFloat(Xe)), l?.({
      floatValue: parseFloat(Xe),
      formattedValue: Xe,
      value: Xe
    }, { source: "decrement" }), setTimeout(() => It(Y.current?.value.length), 0);
  };
  const at = (Q) => {
    const le = Q.clipboardData.getData("text"), pt = ue.decimalSeparator || ".", Ut = ue.thousandSeparator === !0 ? "," : ue.thousandSeparator === !1 ? void 0 : ue.thousandSeparator, Ae = T0(le, {
      decimalSeparator: pt,
      thousandSeparator: Ut,
      allowedDecimalSeparators: z || [".", ","],
      thousandsGroupStyle: ue.thousandsGroupStyle
    });
    if (Ae !== le) {
      Q.preventDefault();
      const Be = Y.current;
      if (Be) {
        const Xe = Be.selectionStart ?? 0, He = Be.selectionEnd ?? 0, Te = Be.value, Ge = Te.substring(0, Xe) + Ae + Te.substring(He);
        Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set?.call(Be, Ge), Be.dispatchEvent(new Event("change", { bubbles: !0 }));
        const Mt = Xe + Ae.length;
        setTimeout(() => It(N0(Ge, Mt, Be.value, pt)), 0);
      }
    }
    ue.onPaste?.(Q);
  }, qt = (Q) => {
    R?.(Q), !(F || !M) && (Q.key === "ArrowUp" && (Q.preventDefault(), Jn.current?.()), Q.key === "ArrowDown" && (Q.preventDefault(), Zn.current?.()));
  }, jo = (Q) => {
    if (D?.(Q), Q.key === "Backspace") {
      const le = Y.current;
      le && le.selectionStart === 0 && le.selectionStart === le.selectionEnd && (Q.preventDefault(), window.setTimeout(() => It(0), 0));
    }
  }, Ko = (Q) => {
    H && window.setTimeout(() => Y.current?.select(), 0), X?.(Q);
  }, So = (Q) => {
    let le = ee;
    me ? (w === "blur" && typeof le == "bigint" && (le = xa(le, _e, Se)), T && typeof le == "string" && (le = $0(le, {
      min: _e,
      max: Se,
      clampBehavior: w
    }))) : typeof le == "number" ? w === "blur" && (le = io(le, De, we)) : typeof le == "string" && (le = D0(le, {
      min: De,
      max: we,
      trim: !!T && on(le) < 15,
      clamp: w === "blur"
    })), ee !== le && K(le), C?.(Q);
  };
  Bf(O, {
    increment: Jn.current,
    decrement: Zn.current
  });
  const En = (Q) => {
    Q ? Jn.current?.() : Zn.current?.(), Pe.current += 1;
  }, W = (Q) => {
    if (En(Q), U) {
      const le = typeof V == "number" ? V : V(Pe.current);
      oe.current = window.setTimeout(() => W(Q), le);
    }
  }, be = (Q, le) => {
    Q.preventDefault(), Y.current?.focus(), En(le), U && (oe.current = window.setTimeout(() => W(le), I));
  }, ze = () => {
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
        be(Q, !0);
      },
      onPointerUp: ze,
      onPointerLeave: ze,
      children: /* @__PURE__ */ i.jsx(Tu, { direction: "up" })
    }), /* @__PURE__ */ i.jsx(wn, {
      ...te("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: A || typeof ee == "number" && De !== void 0 && ee <= De || typeof ee == "bigint" && _e !== void 0 && ee <= _e,
      mod: { direction: "down" },
      onMouseDown: (Q) => Q.preventDefault(),
      onPointerDown: (Q) => {
        be(Q, !1);
      },
      onPointerUp: ze,
      onPointerLeave: ze,
      children: /* @__PURE__ */ i.jsx(Tu, { direction: "down" })
    })]
  });
  return /* @__PURE__ */ i.jsx(Vt, {
    component: E0,
    allowNegative: _,
    className: qn(qc.root, n),
    size: B,
    ...ue,
    inputMode: me ? "numeric" : "decimal",
    readOnly: F,
    disabled: A,
    value: typeof ee == "bigint" ? ee.toString() : ee,
    getInputRef: rt(re, Y),
    onValueChange: Rt,
    rightSection: g || F || !(me ? gc(ee, fe) : mc(ee)) ? b : b || Nn,
    classNames: G,
    styles: ce,
    unstyled: s,
    __staticSelector: "NumberInput",
    decimalScale: me ? 0 : j ? k : 0,
    onPaste: at,
    onFocus: Ko,
    onKeyDown: qt,
    onKeyDownCapture: jo,
    rightSectionPointerEvents: P ?? (A ? "none" : void 0),
    rightSectionWidth: $ ?? `var(--ni-right-section-width-${B || "sm"})`,
    allowLeadingZeros: N,
    allowedDecimalSeparators: z,
    onBlur: So,
    attributes: ne,
    isAllowed: (Q) => {
      if (!(!x || x(Q))) return !1;
      if (w !== "strict") return !0;
      if (!me) return L0(Q.floatValue, De, we);
      if (Q.value === "" || Q.value === "-") return !0;
      const le = es(Q.value);
      return le === null ? !0 : (_e === void 0 || le >= _e) && (Se === void 0 || le <= Se);
    }
  });
});
yr.classes = {
  ...Vt.classes,
  ...qc
};
yr.varsResolver = Xh;
yr.displayName = "@mantine/core/NumberInput";
const id = m.createContext(null), cd = vo(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, name: c, readOnly: l, disabled: d, ...f } = ie("RadioGroup", null, e), p = Qt(c), [h, v] = bt({
    value: t,
    defaultValue: n,
    finalValue: "",
    onChange: o
  }), g = (b) => !l && v(typeof b == "string" ? b : b.currentTarget.value);
  return /* @__PURE__ */ i.jsx(id, {
    value: {
      value: h,
      onChange: g,
      size: r,
      name: p,
      disabled: d
    },
    children: /* @__PURE__ */ i.jsx(Xt.Wrapper, {
      size: r,
      ...s,
      ...f,
      labelElement: "div",
      __staticSelector: "RadioGroup",
      children: /* @__PURE__ */ i.jsx(hh, {
        role: "radiogroup",
        children: a
      })
    })
  });
}));
cd.classes = Xt.Wrapper.classes;
cd.displayName = "@mantine/core/RadioGroup";
var Jh = { card: "m_9dc8ae12" };
const Zh = m.createContext(null), O0 = { withBorder: !0 }, Qh = Ue((e, { radius: t }) => ({ card: { "--card-radius": Tt(t) } })), Fi = ve((e) => {
  const t = ie("RadioCard", O0, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, checked: l, mod: d, withBorder: f, value: p, onClick: h, name: v, onKeyDown: g, attributes: b, ...x } = t, w = Fe({
    name: "RadioCard",
    classes: Jh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: c,
    varsResolver: Qh,
    rootSelector: "card"
  }), { dir: C } = ci(), j = m.use(id), k = typeof l == "boolean" ? l : j?.value === p || !1, R = v || j?.name, D = (O) => {
    if (g?.(O), !!R && [
      "ArrowDown",
      "ArrowUp",
      "ArrowLeft",
      "ArrowRight"
    ].includes(O.nativeEvent.code)) {
      O.preventDefault();
      const E = Array.from(document.querySelectorAll(`[role="radio"][name="${R}"]`)), A = E.findIndex((F) => F === O.target), P = A + 1 >= E.length ? 0 : A + 1, _ = A - 1 < 0 ? E.length - 1 : A - 1;
      O.nativeEvent.code === "ArrowDown" && (E[P].focus(), E[P].click()), O.nativeEvent.code === "ArrowUp" && (E[_].focus(), E[_].click()), O.nativeEvent.code === "ArrowLeft" && (E[C === "ltr" ? _ : P].focus(), E[C === "ltr" ? _ : P].click()), O.nativeEvent.code === "ArrowRight" && (E[C === "ltr" ? P : _].focus(), E[C === "ltr" ? P : _].click());
    }
  };
  return /* @__PURE__ */ i.jsx(Zh, {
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
      onClick: (O) => {
        h?.(O), j?.onChange(p || "");
      },
      onKeyDown: D
    })
  });
});
Fi.displayName = "@mantine/core/RadioCard";
Fi.classes = Jh;
Fi.varsResolver = Qh;
var em = {
  indicator: "m_717d7ff6",
  icon: "m_3e4da632",
  "indicator--outline": "m_2980836c"
};
const z0 = { icon: Vf }, tm = Ue((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const c = bi({
    color: n || e.primaryColor,
    theme: e
  }), l = c.isThemeColor && c.shade === void 0 ? `var(--mantine-color-${c.color}-outline)` : c.color;
  return { indicator: {
    "--radio-size": Ze(o, "radio-size"),
    "--radio-radius": t === void 0 ? void 0 : Tt(t),
    "--radio-color": s === "outline" ? l : ht(n, e),
    "--radio-icon-size": typeof o == "number" ? `calc(${Ze(o, "radio-size")} * 0.4)` : Ze(o, "radio-icon-size"),
    "--radio-icon-color": r ? ht(r, e) : Ts(a, e) ? $r({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), _i = ve((e) => {
  const t = ie("RadioIndicator", z0, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, icon: l, radius: d, color: f, iconColor: p, autoContrast: h, checked: v, mod: g, variant: b, disabled: x, attributes: w, ...C } = t, j = Fe({
    name: "RadioIndicator",
    classes: em,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: w,
    vars: c,
    varsResolver: tm,
    rootSelector: "indicator"
  }), k = m.use(Zh), R = typeof v == "boolean" ? v : k?.checked || !1;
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
_i.displayName = "@mantine/core/RadioIndicator";
_i.classes = em;
_i.varsResolver = tm;
var nm = {
  root: "m_f3f1af94",
  inner: "m_89c4f5e4",
  icon: "m_f3ed6b2b",
  radio: "m_8a3dbb89",
  "radio--outline": "m_1bfe9d39"
};
const F0 = {
  labelPosition: "right",
  withErrorStyles: !0
}, om = Ue((e, { size: t, radius: n, color: o, iconColor: r, variant: s, autoContrast: a }) => {
  const c = bi({
    color: o || e.primaryColor,
    theme: e
  }), l = c.isThemeColor && c.shade === void 0 ? `var(--mantine-color-${c.color}-outline)` : c.color;
  return { root: {
    "--radio-size": Ze(t, "radio-size"),
    "--radio-radius": n === void 0 ? void 0 : Tt(n),
    "--radio-color": s === "outline" ? l : ht(o, e),
    "--radio-icon-color": r ? ht(r, e) : Ts(a, e) ? $r({
      color: o,
      theme: e,
      autoContrast: a
    }) : void 0,
    "--radio-icon-size": Ze(t, "radio-icon-size")
  } };
}), ho = ve((e) => {
  const t = ie("Radio", F0, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, id: l, size: d, label: f, labelPosition: p, description: h, error: v, radius: g, color: b, variant: x, disabled: w, wrapperProps: C, icon: j = Vf, rootRef: k, iconColor: R, onChange: D, mod: O, attributes: E, withErrorStyles: A, checked: P, ..._ } = t, F = Fe({
    name: "Radio",
    classes: nm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: E,
    vars: c,
    varsResolver: om
  }), B = m.use(id), $ = B?.size ?? d, V = t.size ? d : $, { styleProps: I, rest: N } = gp(_), M = Qt(l), T = [
    h ? `${M}-description` : void 0,
    v && typeof v != "boolean" ? `${M}-error` : void 0,
    N["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, z = B ? B.value === N.value : void 0, H = {
    checked: z ?? P,
    name: N.name ?? B?.name,
    onChange: (L) => {
      B?.onChange(L), D?.(L);
    },
    disabled: B?.disabled ?? w
  };
  return /* @__PURE__ */ i.jsx(td, {
    ...F("root"),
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
    "data-checked": (z ?? P) || void 0,
    variant: x,
    ref: k,
    mod: O,
    attributes: E,
    ...I,
    ...C,
    children: /* @__PURE__ */ i.jsxs(ae, {
      ...F("inner"),
      mod: { "label-position": p },
      children: [/* @__PURE__ */ i.jsx(ae, {
        ...F("radio", {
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
        ...F("icon"),
        "aria-hidden": !0
      })]
    })
  });
});
ho.classes = nm;
ho.varsResolver = om;
ho.displayName = "@mantine/core/Radio";
ho.Group = cd;
ho.Card = Fi;
ho.Indicator = _i;
function _0({ offset: e, position: t, defaultOpened: n }) {
  const [o, r] = m.useState(n), s = m.useRef(null), { x: a, y: c, elements: l, refs: d, update: f, placement: p } = Hf({
    placement: t,
    middleware: [qf({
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
      const x = Fv(d.floating.current);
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
var Bi = {
  tooltip: "m_1b3c8819",
  arrow: "m_f898399f"
};
const B0 = {
  refProp: "ref",
  withinPortal: !0,
  offset: 10,
  position: "right",
  zIndex: Fo("popover")
}, rm = Ue((e, { radius: t, color: n }) => ({ tooltip: {
  "--tooltip-radius": t === void 0 ? void 0 : Tt(t),
  "--tooltip-bg": n ? ht(n, e) : void 0,
  "--tooltip-color": n ? "var(--mantine-color-white)" : void 0
} })), Vi = ve((e) => {
  const t = ie("TooltipFloating", B0, e), { children: n, refProp: o, withinPortal: r, style: s, className: a, classNames: c, styles: l, unstyled: d, radius: f, color: p, label: h, offset: v, position: g, multiline: b, zIndex: x, disabled: w, defaultOpened: C, variant: j, vars: k, portalProps: R, attributes: D, ref: O, ...E } = t, A = Bo(), P = Fe({
    name: "TooltipFloating",
    props: t,
    classes: Bi,
    className: a,
    style: s,
    classNames: c,
    styles: l,
    unstyled: d,
    attributes: D,
    rootSelector: "tooltip",
    vars: k,
    varsResolver: rm
  }), { handleMouseMove: _, x: F, y: B, opened: $, boundaryRef: V, floating: I, setOpened: N } = _0({
    offset: v,
    position: g,
    defaultOpened: C
  }), M = li(n);
  if (!M) throw new Error("[@mantine/core] Tooltip.Floating component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const T = rt(V, Sl(M), O), z = M.props, H = (q) => {
    z.onMouseEnter?.(q), _(q), N(!0);
  }, L = (q) => {
    z.onMouseLeave?.(q), N(!1);
  };
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [/* @__PURE__ */ i.jsx(Ia, {
    ...R,
    withinPortal: r,
    children: /* @__PURE__ */ i.jsx(ae, {
      ...E,
      ...P("tooltip", { style: {
        ...Va(s, A),
        zIndex: x,
        display: !w && $ ? "block" : "none",
        top: Number.isFinite(B) ? Math.round(B) : "",
        left: Number.isFinite(F) ? Math.round(F) : ""
      } }),
      variant: j,
      ref: I,
      mod: { multiline: b },
      children: h
    })
  }), m.cloneElement(M, {
    ...z,
    [o]: T,
    onMouseEnter: H,
    onMouseLeave: L
  })] });
});
Vi.classes = Bi;
Vi.varsResolver = rm;
Vi.displayName = "@mantine/core/TooltipFloating";
const sm = m.createContext({ withinGroup: !1 }), V0 = {
  openDelay: 0,
  closeDelay: 0
};
function ld(e) {
  const { openDelay: t, closeDelay: n, children: o } = ie("TooltipGroup", V0, e);
  return /* @__PURE__ */ i.jsx(sm, {
    value: { withinGroup: !0 },
    children: /* @__PURE__ */ i.jsx(_v, {
      delay: {
        open: t,
        close: n
      },
      children: o
    })
  });
}
ld.displayName = "@mantine/core/TooltipGroup";
ld.extend = (e) => e;
function H0(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function q0(e) {
  const t = H0(e.middlewares), n = [Gv(e.offset)];
  return t.shift && n.push(qf(typeof t.shift == "boolean" ? { padding: 8 } : {
    padding: 8,
    ...t.shift
  })), t.flip && n.push(typeof t.flip == "boolean" ? Kd() : Kd(t.flip)), n.push(Yv({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), t.inline ? n.push(typeof t.inline == "boolean" ? ac() : ac(t.inline)) : e.inline && n.push(ac()), n;
}
function U0(e) {
  const [t, n] = m.useState(e.defaultOpened), o = typeof e.opened == "boolean" ? e.opened : t, r = m.use(sm).withinGroup, s = Qt(), a = m.useCallback((R) => {
    n(R), R && x(s);
  }, [s]), { x: c, y: l, context: d, refs: f, placement: p, middlewareData: { arrow: { x: h, y: v } = {} } } = Hf({
    strategy: e.strategy,
    placement: e.position,
    open: o,
    onOpenChange: a,
    middleware: q0(e),
    whileElementsMounted: Xv
  }), { delay: g, currentId: b, setCurrentId: x } = Bv(d, { id: s }), { getReferenceProps: w, getFloatingProps: C } = Vv([
    Hv(d, {
      enabled: e.events?.hover,
      delay: r ? g : {
        open: e.openDelay,
        close: e.closeDelay
      },
      mouseOnly: !e.events?.touch,
      handleClose: e.interactive ? qv() : null
    }),
    Uv(d, {
      enabled: e.events?.focus,
      visibleOnly: !0
    }),
    Wv(d, { role: "tooltip" }),
    Kv(d, { enabled: typeof e.opened > "u" })
  ]), j = m.useRef(p);
  gi(() => {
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
const W0 = {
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
  zIndex: Fo("popover"),
  middlewares: {
    flip: !0,
    shift: !0,
    inline: !1
  }
}, am = Ue((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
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
}), Ho = ve((e) => {
  const t = ie("Tooltip", W0, e), { children: n, position: o, refProp: r, label: s, openDelay: a, closeDelay: c, onPositionChange: l, opened: d, defaultOpened: f, withinPortal: p, radius: h, color: v, classNames: g, styles: b, unstyled: x, style: w, className: C, withArrow: j, arrowSize: k, arrowOffset: R, arrowRadius: D, arrowPosition: O, offset: E, transitionProps: A, multiline: P, events: _, interactive: F, zIndex: B, disabled: $, onClick: V, onMouseEnter: I, onMouseLeave: N, inline: M, variant: T, keepMounted: z, vars: H, portalProps: L, mod: q, floatingStrategy: X, middlewares: ne, autoContrast: re, attributes: ue, target: fe, ref: Ee, ...te } = t, { dir: G } = ci(), ce = m.useRef(null), pe = U0({
    position: Jv(G, o),
    closeDelay: c,
    openDelay: a,
    onPositionChange: l,
    opened: d,
    defaultOpened: f,
    events: _,
    interactive: F,
    arrowRef: ce,
    arrowOffset: R,
    offset: typeof E == "number" ? E + (j ? k / 2 : 0) : E,
    inline: M,
    strategy: X,
    middlewares: ne
  });
  m.useEffect(() => {
    const we = fe instanceof HTMLElement ? fe : typeof fe == "string" ? document.querySelector(fe) : fe?.current || null;
    we && pe.reference(we);
  }, [fe, pe]);
  const me = Fe({
    name: "Tooltip",
    props: t,
    classes: Bi,
    className: C,
    style: w,
    classNames: g,
    styles: b,
    unstyled: x,
    attributes: ue,
    rootSelector: "tooltip",
    vars: H,
    varsResolver: am
  }), ee = li(n);
  if (!fe && !ee) throw new Error("[@mantine/core] Tooltip component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const K = me("tooltip"), U = F && !$ && !!pe.opened, Y = O === "merge" && j ? Zv({
    position: pe.placement,
    dir: G
  }) : void 0;
  if (fe) {
    const we = cu(A, {
      duration: 100,
      transition: "fade"
    });
    return /* @__PURE__ */ i.jsx(i.Fragment, { children: /* @__PURE__ */ i.jsx(Ia, {
      ...L,
      withinPortal: p,
      children: /* @__PURE__ */ i.jsx(za, {
        ...we,
        keepMounted: z,
        mounted: !$ && !!pe.opened,
        duration: pe.isGroupPhase ? 10 : we.duration,
        children: (ke) => /* @__PURE__ */ i.jsxs(ae, {
          ...te,
          "data-fixed": X === "fixed" || void 0,
          variant: T,
          mod: [{
            multiline: P,
            interactive: U
          }, q],
          ...K,
          ...pe.getFloatingProps({
            ref: pe.floating,
            className: K.className,
            style: {
              ...K.style,
              ...ke,
              ...Y,
              zIndex: B,
              top: pe.y ?? 0,
              left: pe.x ?? 0
            }
          }),
          children: [s, /* @__PURE__ */ i.jsx(Gd, {
            ref: ce,
            arrowX: pe.arrowX,
            arrowY: pe.arrowY,
            visible: j,
            position: pe.placement,
            arrowSize: k,
            arrowOffset: R,
            arrowRadius: D,
            arrowPosition: O,
            ...me("arrow")
          })]
        })
      })
    }) });
  }
  const oe = ee.props, Pe = rt(pe.reference, Sl(ee), Ee), De = cu(A, {
    duration: 100,
    transition: "fade"
  });
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [/* @__PURE__ */ i.jsx(Ia, {
    ...L,
    withinPortal: p,
    children: /* @__PURE__ */ i.jsx(za, {
      ...De,
      keepMounted: z,
      mounted: !$ && !!pe.opened,
      duration: pe.isGroupPhase ? 10 : De.duration,
      children: (we) => /* @__PURE__ */ i.jsxs(ae, {
        ...te,
        "data-fixed": X === "fixed" || void 0,
        variant: T,
        mod: [{
          multiline: P,
          interactive: U
        }, q],
        ...pe.getFloatingProps({
          ref: pe.floating,
          className: me("tooltip").className,
          style: {
            ...me("tooltip").style,
            ...we,
            ...Y,
            zIndex: B,
            top: pe.y ?? 0,
            left: pe.x ?? 0
          }
        }),
        children: [s, /* @__PURE__ */ i.jsx(Gd, {
          ref: ce,
          arrowX: pe.arrowX,
          arrowY: pe.arrowY,
          visible: j,
          position: pe.placement,
          arrowSize: k,
          arrowOffset: R,
          arrowRadius: D,
          arrowPosition: O,
          ...me("arrow")
        })]
      })
    })
  }), m.cloneElement(ee, pe.getReferenceProps({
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
Ho.classes = Bi;
Ho.varsResolver = am;
Ho.displayName = "@mantine/core/Tooltip";
Ho.Floating = Vi;
Ho.Group = ld;
var im = {
  root: "m_cf365364",
  indicator: "m_9e182ccd",
  label: "m_1738fcb2",
  input: "m_1714d588",
  control: "m_69686b9b",
  innerLabel: "m_78882f40"
};
const K0 = { withItemsBorders: !0 }, cm = Ue((e, { radius: t, color: n, transitionDuration: o, size: r, transitionTimingFunction: s }) => ({ root: {
  "--sc-radius": t === void 0 ? void 0 : Tt(t),
  "--sc-color": n ? ht(n, e) : void 0,
  "--sc-shadow": n ? void 0 : "var(--mantine-shadow-xs)",
  "--sc-transition-duration": o === void 0 ? void 0 : `${o}ms`,
  "--sc-transition-timing-function": s,
  "--sc-padding": Ze(r, "sc-padding"),
  "--sc-font-size": Fa(r)
} })), $o = vo((e) => {
  const t = ie("SegmentedControl", K0, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, data: l, value: d, defaultValue: f, onChange: p, size: h, name: v, disabled: g, readOnly: b, fullWidth: x, orientation: w, radius: C, color: j, transitionDuration: k, transitionTimingFunction: R, variant: D, autoContrast: O, withItemsBorders: E, mod: A, attributes: P, ref: _, ...F } = t, B = Fe({
    name: "SegmentedControl",
    props: t,
    classes: im,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: P,
    vars: c,
    varsResolver: cm
  }), $ = Bo(), V = l.map((te) => rx(te) ? {
    label: `${te}`,
    value: te
  } : te), I = Qy(), [N, M] = m.useState(ou()), [T, z] = m.useState(null), [H, L] = m.useState({}), q = (te, G) => {
    te === null || H[G] === te || (H[G] = te, L({ ...H }));
  }, [X, ne] = bt({
    value: d,
    defaultValue: f,
    finalValue: Array.isArray(l) ? V.find((te) => !te.disabled)?.value ?? l[0]?.value ?? null : null,
    onChange: p
  }), re = Qt(v), ue = V.map((te) => `${te.value}`), fe = V.map((te) => /* @__PURE__ */ m.createElement(ae, {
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
    name: re,
    value: `${te.value}`,
    id: `${re}-${te.value}`,
    checked: X === te.value,
    onChange: () => !b && ne(te.value),
    "data-focus-ring": $.focusRing,
    key: `${te.value}-input`
  }), /* @__PURE__ */ m.createElement(ae, {
    component: "label",
    ...B("label"),
    mod: {
      active: X === te.value && !(g || te.disabled),
      disabled: g || te.disabled,
      "read-only": b
    },
    htmlFor: `${re}-${te.value}`,
    ref: (G) => q(G, `${te.value}`),
    __vars: { "--sc-label-color": j !== void 0 ? $r({
      color: j,
      theme: $,
      autoContrast: O
    }) : void 0 },
    key: `${te.value}-label`
  }, /* @__PURE__ */ i.jsx("span", {
    ...B("innerLabel"),
    children: te.label
  })))), Ee = rt(_, z);
  return su(() => {
    M(ou());
  }, [l.length]), su(() => {
    L((te) => {
      const G = {};
      return ue.forEach((ce) => {
        ce in te && (G[ce] = te[ce]);
      }), Object.keys(G).length === Object.keys(te).length ? te : G;
    });
  }, [ue]), l.length === 0 ? null : /* @__PURE__ */ i.jsxs(ae, {
    ...B("root"),
    variant: D,
    size: h,
    ref: Ee,
    mod: [{
      "full-width": x,
      orientation: w,
      initialized: I,
      "with-items-borders": E
    }, A],
    ...F,
    role: "radiogroup",
    "data-disabled": g,
    children: [typeof X < "u" && /* @__PURE__ */ i.jsx(ki, {
      target: H[`${X}`],
      parent: T,
      component: "span",
      transitionDuration: "var(--sc-transition-duration)",
      ...B("indicator")
    }, N), fe]
  });
});
$o.classes = im;
$o.varsResolver = cm;
$o.displayName = "@mantine/core/SegmentedControl";
const G0 = {
  size: "sm",
  withCheckIcon: !0,
  allowDeselect: !0,
  checkIconPosition: "left",
  openOnFocus: !0
}, lr = vo((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "Select"
  ], G0, e), { classNames: n, styles: o, unstyled: r, vars: s, dropdownOpened: a, defaultDropdownOpened: c, onDropdownClose: l, onDropdownOpen: d, onFocus: f, onBlur: p, onClick: h, onChange: v, data: g, value: b, defaultValue: x, selectFirstOptionOnChange: w, selectFirstOptionOnDropdownOpen: C, onOptionSubmit: j, comboboxProps: k, readOnly: R, disabled: D, filter: O, limit: E, withScrollArea: A, maxDropdownHeight: P, floatingHeight: _, size: F, searchable: B, rightSection: $, checkIconPosition: V, withCheckIcon: I, withAlignedLabels: N, nothingFoundMessage: M, name: T, form: z, searchValue: H, defaultSearchValue: L, onSearchChange: q, allowDeselect: X, error: ne, rightSectionPointerEvents: re, id: ue, clearable: fe, clearSectionMode: Ee, clearButtonProps: te, hiddenInputProps: G, renderOption: ce, onClear: pe, autoComplete: me, scrollAreaProps: ee, __defaultRightSection: K, __clearSection: U, __clearable: Y, chevronColor: oe, autoSelectOnBlur: Pe, openOnFocus: De, attributes: we, ...ke } = t, st = m.useMemo(() => sh(g), [g]), _e = m.useRef({}), Se = m.useMemo(() => ah(st), [st]), wt = Qt(ue), [Oe, Qe, gn] = bt({
    value: b,
    defaultValue: x,
    finalValue: null,
    onChange: v
  }), Rt = Oe != null ? `${Oe}` in Se ? Se[`${Oe}`] : _e.current[`${Oe}`] : void 0, on = Yy(Rt), [It, Jn, Zn] = bt({
    value: H,
    defaultValue: L,
    finalValue: Rt ? Rt.label : "",
    onChange: q
  }), at = Zl({
    opened: a,
    defaultOpened: c,
    onDropdownOpen: () => {
      d?.(), C ? at.selectFirstOption() : at.updateSelectedOptionIndex("active", { scrollIntoView: !0 });
    },
    onDropdownClose: () => {
      l?.(), setTimeout(at.resetSelectedOption, 0);
    }
  }), qt = (W) => {
    Jn(W), at.resetSelectedOption();
  }, { resolvedClassNames: jo, resolvedStyles: Ko } = yi({
    props: t,
    styles: o,
    classNames: n
  });
  m.useEffect(() => {
    w && at.selectFirstOption();
  }, [w, It]), m.useEffect(() => {
    b === null && qt(""), b != null && Rt && (on?.value !== Rt.value || on?.label !== Rt.label) && qt(Rt.label);
  }, [b, Rt]), m.useEffect(() => {
    !gn && !Zn && qt(Oe != null ? `${Oe}` in Se ? Se[`${Oe}`]?.label : _e.current[`${Oe}`]?.label || "" : "");
  }, [Se, Oe]), m.useEffect(() => {
    Oe && `${Oe}` in Se && (_e.current[`${Oe}`] = Se[`${Oe}`]);
  }, [Se, Oe]);
  const So = /* @__PURE__ */ i.jsx(Re.ClearButton, {
    ...te,
    onClear: () => {
      Qe(null, null), qt(""), pe?.();
    }
  }), En = fe && Oe != null && !D && !R;
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [/* @__PURE__ */ i.jsxs(Re, {
    store: at,
    __staticSelector: "Select",
    classNames: jo,
    styles: Ko,
    unstyled: r,
    readOnly: R,
    size: F,
    attributes: we,
    floatingHeight: _,
    keepMounted: Pe,
    onOptionSubmit: (W) => {
      j?.(W);
      const be = X && `${Se[W].value}` == `${Oe}` ? null : Se[W], ze = be ? be.value : null;
      ze !== Oe && Qe(ze, be), !gn && qt(ze != null && be?.label || ""), at.closeDropdown();
    },
    ...k,
    children: [/* @__PURE__ */ i.jsx(Re.Target, {
      targetType: B ? "input" : "button",
      autoComplete: me,
      withExpandedAttribute: !0,
      children: /* @__PURE__ */ i.jsx(Vt, {
        id: wt,
        __defaultRightSection: /* @__PURE__ */ i.jsx(Re.Chevron, {
          size: F,
          error: ne,
          unstyled: r,
          color: oe
        }),
        __clearSection: So,
        __clearable: En,
        __clearSectionMode: Ee,
        rightSection: $,
        rightSectionPointerEvents: re || "none",
        ...ke,
        size: F,
        __staticSelector: "Select",
        disabled: D,
        readOnly: R || !B,
        value: It,
        onChange: (W) => {
          if (Mw(W)) {
            if (!R) {
              const be = t0(Se, W.currentTarget.value);
              be && `${be.value}` != `${Oe}` && (Qe(be.value, be), !gn && qt(be.label));
            }
            return;
          }
          qt(W.currentTarget.value), at.openDropdown(), w && at.selectFirstOption();
        },
        onFocus: (W) => {
          De && B && at.openDropdown(), f?.(W);
        },
        onBlur: (W) => {
          Pe && at.clickSelectedOption(), at.closeDropdown();
          const be = Oe != null && (`${Oe}` in Se ? Se[`${Oe}`] : _e.current[`${Oe}`]);
          qt(be && be.label || ""), p?.(W);
        },
        onClick: (W) => {
          B ? at.openDropdown() : at.toggleDropdown(), h?.(W);
        },
        classNames: jo,
        styles: Ko,
        unstyled: r,
        pointer: !B,
        error: ne,
        attributes: we
      })
    }), /* @__PURE__ */ i.jsx(Iw, {
      data: st,
      hidden: R || D,
      filter: O,
      search: It,
      limit: E,
      hiddenWhenEmpty: !M,
      withScrollArea: A,
      maxDropdownHeight: P,
      filterOptions: !!B && Rt?.label !== It,
      value: Oe,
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
  }), /* @__PURE__ */ i.jsx(Re.HiddenInput, {
    value: Oe,
    name: T,
    form: z,
    disabled: D,
    ...G
  })] });
});
lr.classes = {
  ...Vt.classes,
  ...Re.classes
};
lr.displayName = "@mantine/core/Select";
function lm(e) {
  if (e !== void 0)
    return typeof e == "number" ? Je(e) : e;
}
function Y0({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = Bo(), c = t === void 0 ? e : t, l = o !== void 0, d = Ll({
    "--sg-spacing-x": $t(ir(e)),
    "--sg-spacing-y": $t(ir(c)),
    "--sg-auto-rows": r,
    ...l ? { "--sg-min-col-width": lm(o) } : { "--sg-cols": ir(n)?.toString() }
  }), f = ma(a.breakpoints).reduce((h, v) => (h[v] || (h[v] = {}), typeof e == "object" && e[v] !== void 0 && (h[v]["--sg-spacing-x"] = $t(e[v])), typeof c == "object" && c[v] !== void 0 && (h[v]["--sg-spacing-y"] = $t(c[v])), !l && typeof n == "object" && n[v] !== void 0 && (h[v]["--sg-cols"] = n[v]), h), {}), p = _y(ma(f), a.breakpoints).filter((h) => ma(f[h.value]).length > 0).map((h) => ({
    query: `(min-width: ${a.breakpoints[h.value]})`,
    styles: f[h.value]
  }));
  return /* @__PURE__ */ i.jsx(Al, {
    styles: d,
    media: p,
    selector: s
  });
}
function bc(e) {
  return typeof e == "object" && e !== null ? ma(e) : [];
}
function X0(e) {
  return e.sort((t, n) => Oa(t) - Oa(n));
}
function J0({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o }) {
  return X0(Array.from(/* @__PURE__ */ new Set([
    ...bc(e),
    ...bc(t),
    ...o !== void 0 ? [] : bc(n)
  ])));
}
function Z0({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = t === void 0 ? e : t, c = o !== void 0, l = Ll({
    "--sg-spacing-x": $t(ir(e)),
    "--sg-spacing-y": $t(ir(a)),
    "--sg-auto-rows": r,
    ...c ? { "--sg-min-col-width": lm(o) } : { "--sg-cols": ir(n)?.toString() }
  }), d = J0({
    spacing: e,
    verticalSpacing: t,
    cols: n,
    minColWidth: o
  }), f = d.reduce((h, v) => (h[v] || (h[v] = {}), typeof e == "object" && e[v] !== void 0 && (h[v]["--sg-spacing-x"] = $t(e[v])), typeof a == "object" && a[v] !== void 0 && (h[v]["--sg-spacing-y"] = $t(a[v])), !c && typeof n == "object" && n[v] !== void 0 && (h[v]["--sg-cols"] = n[v]), h), {}), p = d.map((h) => ({
    query: `simple-grid (min-width: ${h})`,
    styles: f[h]
  }));
  return /* @__PURE__ */ i.jsx(Al, {
    styles: l,
    container: p,
    selector: s
  });
}
var dm = {
  container: "m_925c2d2c",
  root: "m_2415a157"
};
const Q0 = {
  cols: 1,
  spacing: "md",
  type: "media"
}, $n = ve((e) => {
  const t = ie("SimpleGrid", Q0, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, cols: l, verticalSpacing: d, spacing: f, type: p, minColWidth: h, autoFlow: v, autoRows: g, attributes: b, ...x } = t, w = Fe({
    name: "SimpleGrid",
    classes: dm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: c
  }), C = mp(), j = h !== void 0 ? v || "auto-fill" : void 0;
  return p === "container" ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [/* @__PURE__ */ i.jsx(Z0, {
    ...t,
    selector: `.${C}`
  }), /* @__PURE__ */ i.jsx("div", {
    ...w("container"),
    children: /* @__PURE__ */ i.jsx(ae, {
      ...w("root", { className: C }),
      ...x,
      "data-auto-cols": j
    })
  })] }) : /* @__PURE__ */ i.jsxs(i.Fragment, { children: [/* @__PURE__ */ i.jsx(Y0, {
    ...t,
    selector: `.${C}`
  }), /* @__PURE__ */ i.jsx(ae, {
    ...w("root", { className: C }),
    ...x,
    "data-auto-cols": j
  })] });
});
$n.classes = dm;
$n.displayName = "@mantine/core/SimpleGrid";
const [ej, tj] = Gn("Table component was not found in the tree");
var Ds = {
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
function nj(e, t) {
  if (!t) return;
  const n = {};
  return t.columnBorder && e.withColumnBorders && (n["data-with-column-border"] = !0), t.rowBorder && e.withRowBorders && (n["data-with-row-border"] = !0), t.striped && e.striped && (n["data-striped"] = e.striped), t.highlightOnHover && e.highlightOnHover && (n["data-hover"] = !0), t.captionSide && e.captionSide && (n["data-side"] = e.captionSide), t.stickyHeader && e.stickyHeader && (n["data-sticky"] = !0), n;
}
function qo(e, t) {
  const n = `Table${e.charAt(0).toUpperCase()}${e.slice(1)}`, o = ve((r) => {
    const s = ie(n, {}, r), { classNames: a, className: c, style: l, styles: d, ...f } = s, p = tj();
    return /* @__PURE__ */ i.jsx(ae, {
      component: e,
      ...nj(p, t),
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
  return o.displayName = `@mantine/core/${n}`, o.classes = Ds, o;
}
const Wc = qo("th", { columnBorder: !0 }), um = qo("td", { columnBorder: !0 }), wa = qo("tr", {
  rowBorder: !0,
  striped: !0,
  highlightOnHover: !0
}), fm = qo("thead", { stickyHeader: !0 }), pm = qo("tbody"), hm = qo("tfoot"), mm = qo("caption", { captionSide: !0 }), oj = { type: "scrollarea" }, gm = Ue((e, { minWidth: t, maxHeight: n, type: o }) => ({ scrollContainer: {
  "--table-min-width": Je(t),
  "--table-max-height": Je(n),
  "--table-overflow": o === "native" ? "auto" : void 0
} })), Hi = ve((e) => {
  const t = ie("TableScrollContainer", oj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, children: l, minWidth: d, maxHeight: f, type: p, scrollAreaProps: h, attributes: v, ...g } = t, b = Fe({
    name: "TableScrollContainer",
    classes: Ds,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: v,
    vars: c,
    varsResolver: gm,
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
Hi.classes = Ds;
Hi.varsResolver = gm;
Hi.displayName = "@mantine/core/TableScrollContainer";
function dd({ data: e }) {
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    e.caption && /* @__PURE__ */ i.jsx(mm, { children: e.caption }),
    e.head && /* @__PURE__ */ i.jsx(fm, { children: /* @__PURE__ */ i.jsx(wa, { children: e.head.map((t, n) => /* @__PURE__ */ i.jsx(Wc, { children: t }, n)) }) }),
    e.body && /* @__PURE__ */ i.jsx(pm, { children: e.body.map((t, n) => /* @__PURE__ */ i.jsx(wa, { children: t.map((o, r) => /* @__PURE__ */ i.jsx(um, { children: o }, r)) }, n)) }),
    e.foot && /* @__PURE__ */ i.jsx(hm, { children: /* @__PURE__ */ i.jsx(wa, { children: e.foot.map((t, n) => /* @__PURE__ */ i.jsx(Wc, { children: t }, n)) }) })
  ] });
}
dd.displayName = "@mantine/core/TableDataRenderer";
const rj = {
  withRowBorders: !0,
  verticalSpacing: 7
}, vm = Ue((e, { layout: t, captionSide: n, horizontalSpacing: o, verticalSpacing: r, borderColor: s, stripedColor: a, highlightOnHoverColor: c, striped: l, highlightOnHover: d, stickyHeaderOffset: f, stickyHeader: p }) => ({ table: {
  "--table-layout": t,
  "--table-caption-side": n,
  "--table-horizontal-spacing": $t(o),
  "--table-vertical-spacing": $t(r),
  "--table-border-color": s ? ht(s, e) : void 0,
  "--table-striped-color": l && a ? ht(a, e) : void 0,
  "--table-highlight-on-hover-color": d && c ? ht(c, e) : void 0,
  "--table-sticky-header-offset": p ? Je(f) : void 0
} })), vt = ve((e) => {
  const t = ie("Table", rj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, horizontalSpacing: l, verticalSpacing: d, captionSide: f, stripedColor: p, highlightOnHoverColor: h, striped: v, highlightOnHover: g, withColumnBorders: b, withRowBorders: x, withTableBorder: w, borderColor: C, layout: j, data: k, children: R, stickyHeader: D, stickyHeaderOffset: O, mod: E, tabularNums: A, attributes: P, ..._ } = t, F = Fe({
    name: "Table",
    props: t,
    className: o,
    style: r,
    classes: Ds,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: P,
    rootSelector: "table",
    vars: c,
    varsResolver: vm,
    stable: !0
  }), B = v === !0 ? "odd" : v || void 0, $ = f || "bottom", V = m.useMemo(() => ({
    getStyles: F,
    stickyHeader: D,
    striped: B,
    highlightOnHover: g,
    withColumnBorders: b,
    withRowBorders: x,
    captionSide: $
  }), [
    F,
    D,
    B,
    g,
    b,
    x,
    $
  ]);
  return /* @__PURE__ */ i.jsx(ej, {
    value: V,
    children: /* @__PURE__ */ i.jsx(ae, {
      component: "table",
      mod: [{
        withTableBorder: w,
        tabularNums: A
      }, E],
      ...F("table"),
      ..._,
      children: R || !!k && /* @__PURE__ */ i.jsx(dd, { data: k })
    })
  });
});
vt.classes = Ds;
vt.varsResolver = vm;
vt.displayName = "@mantine/core/Table";
vt.Td = um;
vt.Th = Wc;
vt.Tr = wa;
vt.Thead = fm;
vt.Tbody = pm;
vt.Tfoot = hm;
vt.Caption = mm;
vt.ScrollContainer = Hi;
vt.DataRenderer = dd;
const [sj, ud] = Gn("Tabs component was not found in the tree");
var $s = {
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
const fd = ve((e) => {
  const t = ie("TabsList", null, e), { children: n, className: o, grow: r, justify: s, classNames: a, styles: c, style: l, mod: d, ...f } = t, p = ud();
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
fd.classes = $s;
fd.displayName = "@mantine/core/TabsList";
const pd = ve((e) => {
  const t = ie("TabsPanel", null, e), { children: n, className: o, value: r, classNames: s, styles: a, style: c, mod: l, keepMounted: d, ...f } = t, p = pp(), h = ud();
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
pd.classes = $s;
pd.displayName = "@mantine/core/TabsPanel";
const hd = ve((e) => {
  const t = ie("TabsTab", null, e), { className: n, children: o, rightSection: r, leftSection: s, value: a, onClick: c, onKeyDown: l, disabled: d, color: f, style: p, classNames: h, styles: v, vars: g, mod: b, tabIndex: x, ...w } = t, C = Bo(), { dir: j } = ci(), k = ud(), R = a === k.value, D = (E) => {
    k.onChange(k.allowTabDeactivation && a === k.value ? null : a), c?.(E);
  }, O = {
    classNames: h,
    styles: v,
    props: t
  };
  return /* @__PURE__ */ i.jsxs(wn, {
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
    onClick: D,
    __vars: { "--tabs-color": f ? ht(f, C) : void 0 },
    onKeyDown: Of({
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
        ...k.getStyles("tabSection", O),
        "data-position": "left",
        children: s
      }),
      o && /* @__PURE__ */ i.jsx("span", {
        ...k.getStyles("tabLabel", O),
        children: o
      }),
      r && /* @__PURE__ */ i.jsx("span", {
        ...k.getStyles("tabSection", O),
        "data-position": "right",
        children: r
      })
    ]
  });
});
hd.classes = $s;
hd.displayName = "@mantine/core/TabsTab";
const Mu = "Tabs.Tab or Tabs.Panel component was rendered with invalid value or without value", aj = {
  keepMounted: !0,
  keepMountedMode: "activity",
  orientation: "horizontal",
  loop: !0,
  activateTabWithKeyboard: !0,
  variant: "default",
  placement: "left"
}, bm = Ue((e, { radius: t, color: n, autoContrast: o }) => ({ root: {
  "--tabs-radius": Tt(t),
  "--tabs-color": ht(n, e),
  "--tabs-text-color": Ts(o, e) ? $r({
    color: n,
    theme: e,
    autoContrast: o
  }) : void 0
} })), gt = ve((e) => {
  const t = ie("Tabs", aj, e), { defaultValue: n, value: o, onChange: r, orientation: s, children: a, loop: c, id: l, activateTabWithKeyboard: d, allowTabDeactivation: f, variant: p, color: h, radius: v, inverted: g, placement: b, keepMounted: x, keepMountedMode: w, classNames: C, styles: j, unstyled: k, className: R, style: D, vars: O, autoContrast: E, mod: A, attributes: P, ..._ } = t, F = Qt(l), B = m.useRef(/* @__PURE__ */ new Set()), $ = qy(), V = m.useCallback((T, z) => {
    const H = B.current;
    z && !H.has(T) ? (H.add(T), $()) : !z && H.has(T) && (H.delete(T), $());
  }, []), [I, N] = bt({
    value: o,
    defaultValue: n,
    finalValue: null,
    onChange: r
  }), M = Fe({
    name: "Tabs",
    props: t,
    classes: $s,
    className: R,
    style: D,
    classNames: C,
    styles: j,
    unstyled: k,
    attributes: P,
    vars: O,
    varsResolver: bm
  });
  return /* @__PURE__ */ i.jsx(sj, {
    value: {
      placement: b,
      value: I,
      orientation: s,
      id: F,
      loop: c,
      activateTabWithKeyboard: d,
      getTabId: _a(`${F}-tab`, Mu),
      getPanelId: _a(`${F}-panel`, Mu),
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
      id: F,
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
gt.classes = $s;
gt.varsResolver = bm;
gt.displayName = "@mantine/core/Tabs";
gt.Tab = hd;
gt.Panel = pd;
gt.List = fd;
const nt = ve((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "TextInput"
  ], null, e);
  return /* @__PURE__ */ i.jsx(Vt, {
    component: "input",
    ...t,
    __staticSelector: "TextInput"
  });
});
nt.classes = Vt.classes;
nt.displayName = "@mantine/core/TextInput";
function fs(e, t) {
  for (const n of t) {
    if (n.value === e) return n;
    if (Array.isArray(n.children)) {
      const o = fs(e, n.children);
      if (o) return o;
    }
  }
  return null;
}
function Ha(e, t, n = []) {
  const o = fs(e, t);
  return o ? !Array.isArray(o.children) || o.children.length === 0 ? [o.value] : (o.children.forEach((r) => {
    Array.isArray(r.children) && r.children.length > 0 ? Ha(r.value, t, n) : n.push(r.value);
  }), n) : n;
}
function ym(e) {
  return e.reduce((t, n) => (Array.isArray(n.children) && n.children.length > 0 ? t.push(...ym(n.children)) : t.push(n.value), t), []);
}
function qi(e, t, n = []) {
  const o = [];
  for (const r of e) if (Array.isArray(r.children) && r.children.length > 0) {
    const s = qi(r.children, t, n);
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
function ij(e, t, n) {
  return n.length === 0 ? !1 : n.includes(e) ? !0 : qi(t, n).result.some((o) => o.value === e && o.checked);
}
const cj = wp(ij);
function lj(e, t, n) {
  return n.length === 0 ? !1 : qi(t, n).result.some((o) => o.value === e && o.indeterminate);
}
const dj = wp(lj);
function xm(e, t, n, o = {}) {
  return t.forEach((r) => {
    o[r.value] = r.value in e ? e[r.value] : r.value === n, Array.isArray(r.children) && xm(e, r.children, n, o);
  }), o;
}
function uj(e, t, n) {
  if (n) return e;
  const o = [];
  return e.forEach((r) => o.push(...Ha(r, t))), Array.from(new Set(o));
}
function wm(e) {
  const t = [];
  for (const n of e)
    t.push(n.value), Array.isArray(n.children) && n.children.length > 0 && t.push(...wm(n.children));
  return t;
}
function jm({ initialSelectedState: e = [], expandedState: t, initialCheckedState: n = [], checkedState: o, initialExpandedState: r = {}, selectedState: s, multiple: a = !1, onNodeCollapse: c, onNodeExpand: l, onCheckedStateChange: d, onSelectedStateChange: f, onExpandedStateChange: p, onLoadChildren: h, checkStrictly: v = !1 } = {}) {
  const [g, b] = m.useState([]), [x, w] = bt({
    value: t,
    defaultValue: r,
    finalValue: {},
    onChange: p
  }), [C, j] = bt({
    value: s,
    defaultValue: e,
    finalValue: [],
    onChange: f
  }), [k, R] = bt({
    value: o,
    defaultValue: n,
    finalValue: [],
    onChange: d
  }), [D, O] = m.useState(null), E = m.useRef(/* @__PURE__ */ new Set()), A = m.useRef(/* @__PURE__ */ new Set()), [P, _] = m.useState([]), [F, B] = m.useState({}), $ = m.useCallback((K) => {
    w(xm(x, K, C)), R(uj(k, K, v)), b(K);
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
    const U = fs(K, g);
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
  ]), z = m.useCallback(() => {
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
      return C.includes(K) ? (O(null), []) : (O(K), [K]);
    if (C.includes(K))
      return O(null), C.filter((U) => U !== K);
    O(K), j([...C, K]);
  }, [C]), q = m.useCallback((K) => {
    O(K), j(a ? C.includes(K) ? C : [...C, K] : [K]);
  }, [C]), X = m.useCallback((K) => {
    D === K && O(null), j(C.filter((U) => U !== K));
  }, [C]), ne = m.useCallback(() => {
    j([]), O(null);
  }, []), re = m.useCallback((K) => {
    if (v)
      k.includes(K) || R([...k, K]);
    else {
      const U = Ha(K, g);
      R(Array.from(/* @__PURE__ */ new Set([...k, ...U])));
    }
  }, [
    g,
    k,
    v
  ]), ue = m.useCallback((K) => {
    if (v) R(k.filter((U) => U !== K));
    else {
      const U = Ha(K, g);
      R(k.filter((Y) => !U.includes(Y)));
    }
  }, [
    g,
    k,
    v
  ]), fe = m.useCallback(() => {
    R(v ? wm(g) : ym(g));
  }, [g, v]), Ee = m.useCallback(() => {
    R([]);
  }, []), te = m.useCallback(() => v ? k.map((K) => {
    const U = fs(K, g);
    return {
      checked: !0,
      indeterminate: !1,
      value: K,
      hasChildren: U ? Array.isArray(U.children) && U.children.length > 0 || !!U.hasChildren : !1
    };
  }) : qi(g, k).result, [
    v,
    k,
    g
  ]), G = m.useCallback((K) => v ? k.includes(K) : cj(K, g, k), [
    v,
    k,
    g
  ]), ce = m.useCallback((K) => v ? !1 : dj(K, g, k), [
    v,
    k,
    g
  ]), pe = m.useCallback((K) => P.includes(K), [P]), me = m.useCallback((K) => F[K] || null, [F]), ee = m.useCallback((K) => {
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
    anchorNode: D,
    initialize: $,
    toggleExpanded: N,
    collapse: M,
    expand: T,
    expandAllNodes: z,
    collapseAllNodes: H,
    setExpandedState: w,
    checkNode: re,
    uncheckNode: ue,
    checkAllNodes: fe,
    uncheckAllNodes: Ee,
    setCheckedState: R,
    toggleSelected: L,
    select: q,
    deselect: X,
    clearSelected: ne,
    setSelectedState: j,
    getCheckedNodes: te,
    isNodeChecked: G,
    isNodeIndeterminate: ce,
    isNodeLoading: pe,
    getNodeLoadError: me,
    loadNode: V,
    invalidateNode: ee
  }), [
    v,
    a,
    x,
    C,
    k,
    D,
    $,
    N,
    M,
    T,
    z,
    H,
    w,
    re,
    ue,
    fe,
    Ee,
    R,
    L,
    q,
    X,
    ne,
    j,
    te,
    G,
    ce,
    pe,
    me,
    V,
    ee
  ]);
}
function fj(e, t, n) {
  const o = fs(t, e);
  if (!o || !o.children) return !1;
  function r(s) {
    for (const a of s)
      if (a.value === n || a.children && r(a.children)) return !0;
    return !1;
  }
  return r(o.children);
}
function pj(e, t, n, o) {
  const r = t.getBoundingClientRect(), s = e.clientY - r.top, a = r.height;
  return n ? o ? s < a * 0.5 ? "before" : "inside" : s < a * 0.25 ? "before" : s > a * 0.75 ? "after" : "inside" : s < a * 0.5 ? "before" : "after";
}
const hj = {
  elementProps: {},
  dragHandleProps: void 0
};
function mj({ nodeValue: e, hasChildren: t, isExpanded: n, data: o, onDragDrop: r, dragStateRef: s, allowDrop: a, withDragHandle: c }) {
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
        if (!x || x === e || fj(o, x, e)) return;
        const w = b.currentTarget, C = pj(b, w, t, n);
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
  } : hj;
}
function Au(e, t, n) {
  if (!e || !t) return [];
  const o = n.indexOf(e), r = n.indexOf(t), s = Math.min(o, r), a = Math.max(o, r);
  return n.slice(s, a + 1);
}
function gj(e, t) {
  for (let n = e; n && n !== t; ) {
    if (n.style.display === "none") return !1;
    n = n.parentElement;
  }
  return !0;
}
function md({ node: e, getStyles: t, rootIndex: n, controller: o, expandOnClick: r, selectOnClick: s, isSubtree: a, level: c = 1, renderNode: l, flatValues: d, allowRangeSelection: f, expandOnSpace: p, checkOnSpace: h, keepMounted: v, onDragDrop: g, allowDrop: b, withDragHandle: x, dragStateRef: w, data: C }) {
  const j = m.useRef(null), k = Array.isArray(e.children) && e.children.length > 0, R = !!e.hasChildren && !k, D = k || R, O = o.isNodeLoading(e.value), E = o.getNodeLoadError(e.value), A = o.expandedState[e.value] || !1, P = (e.children || []).map((M) => /* @__PURE__ */ i.jsx(md, {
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
  }, M.value)), { elementProps: _, dragHandleProps: F } = mj({
    nodeValue: e.value,
    hasChildren: D,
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
      if (M.stopPropagation(), M.preventDefault(), A && D) o.collapse(e.value);
      else if (a) {
        const T = Yd(M.currentTarget, "[role=treeitem]");
        T?.setAttribute("data-focus-ring", "true"), T?.focus();
      }
    }
    if (M.nativeEvent.code === "ArrowDown" || M.nativeEvent.code === "ArrowUp") {
      const T = Yd(M.currentTarget, "[data-tree-root]");
      if (!T) return;
      M.stopPropagation(), M.preventDefault();
      const z = Array.from(T.querySelectorAll("[role=treeitem]")).filter((X) => gj(X, T)), H = z.indexOf(M.currentTarget);
      if (H === -1) return;
      const L = M.nativeEvent.code === "ArrowDown" ? H + 1 : H - 1, q = z[L];
      if (q?.setAttribute("data-focus-ring", "true"), q?.focus(), M.shiftKey) {
        const X = z[L];
        X && o.setSelectedState(Au(o.anchorNode, X.dataset.value, d));
      }
    }
    M.nativeEvent.code === "Space" && (p && (M.stopPropagation(), M.preventDefault(), o.toggleExpanded(e.value)), h && (M.stopPropagation(), M.preventDefault(), o.isNodeChecked(e.value) ? o.uncheckNode(e.value) : o.checkNode(e.value)));
  }, $ = (M) => {
    M.stopPropagation(), f && M.shiftKey && o.anchorNode ? (o.setSelectedState(Au(o.anchorNode, e.value, d)), j.current?.focus()) : (r && o.toggleExpanded(e.value), s && o.select(e.value), j.current?.focus());
  }, V = o.selectedState.includes(e.value), I = {
    ...t("label"),
    onClick: $,
    "data-selected": V || void 0,
    "data-value": e.value,
    ..._
  }, N = A && O && P.length === 0;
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
        hasChildren: D,
        isLoading: O,
        loadError: E,
        elementProps: I,
        dragHandleProps: F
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
            children: /* @__PURE__ */ i.jsx(vp, {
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
md.displayName = "@mantine/core/TreeNode";
var Sm = {
  root: "m_f698e191",
  subtree: "m_75f3ecf",
  node: "m_f6970eb1",
  label: "m_dc283425",
  flatLine: "m_c03b303c",
  flatLineClosing: "m_bf7448d9"
};
function km(e) {
  return e.reduce((t, n) => (t.push(n.value), n.children && t.push(...km(n.children)), t), []);
}
const vj = {
  expandOnClick: !0,
  allowRangeSelection: !0,
  expandOnSpace: !0
}, Cm = Ue((e, { levelOffset: t }) => ({ root: { "--level-offset": $t(t) } })), Ui = ve((e) => {
  const t = ie("Tree", vj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, data: l, expandOnClick: d, tree: f, renderNode: p, selectOnClick: h, clearSelectionOnOutsideClick: v, allowRangeSelection: g, expandOnSpace: b, levelOffset: x, checkOnSpace: w, keepMounted: C, onDragDrop: j, allowDrop: k, withDragHandle: R, withLines: D, attributes: O, ref: E, ...A } = t, P = jm(), _ = f || P, F = m.useRef({
    draggedValue: null,
    currentDropTarget: null
  }), B = Fe({
    name: "Tree",
    classes: Sm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: O,
    vars: c,
    varsResolver: Cm
  }), $ = Qv(() => v && _.clearSelected()), V = rt(E, $), I = m.useMemo(() => km(l), [l]);
  m.useEffect(() => {
    _.initialize(l);
  }, [l]);
  const N = l.map((M, T) => /* @__PURE__ */ i.jsx(md, {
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
    dragStateRef: F,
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
    "data-with-lines": D || void 0,
    children: N
  });
});
Ui.displayName = "@mantine/core/Tree";
Ui.classes = Sm;
Ui.varsResolver = Cm;
function bj(e) {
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
function Em(e, t) {
  const { created: n = [], changed: o = [], removed: r = [] } = e ?? {}, s = (l) => t ? t.has(l) : !r.includes(l), a = n.find(s) ?? o.find(s), c = a ?? r[0] ?? n[0] ?? o[0];
  return { layerId: c, layerName: c && t?.get(c), canFocus: !!a };
}
function Nm(e, t, n) {
  const { project: o, documentId: r, transaction: s, version: a, actor: c, source: l, recordedAt: d, operation: f } = e, p = bj(f);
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
    ...Em(e, n),
    canUndo: t && c.kind === "agent" && (p === "applied" || p === "batchApplied")
  };
}
function yj(e, t) {
  return [t, ...e.filter(
    (n) => n.transaction !== t.transaction || n.documentId !== t.documentId || n.project !== t.project
  ).slice(0, 49)];
}
function xj(e, t, n) {
  const o = e.slice().reverse();
  if (t === n) return o;
  const r = [];
  for (const s of n) {
    if (t.includes(s) || o.some((a) => a.project === s.project && a.documentId === s.documentId && a.transaction === s.transaction)) break;
    r.push(s);
  }
  return r.concat(o).slice(0, 50);
}
function wj(e, t, n) {
  const o = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
  return e.map((a) => {
    const c = Nm(a, !o.has(a.project), n?.(a));
    c.projectName = t.get(a.project), o.add(a.project);
    const l = r.get(a.project) ?? /* @__PURE__ */ new Set();
    if (c.layerId && l.has(c.layerId) && (c.canFocus = !1), (a.operation === "undo" || a.operation === "redo") && s.add(a.project), !s.has(a.project)) for (const d of a.removed) l.add(d);
    return r.set(a.project, l), c;
  });
}
function jj(e, t, n, o, r) {
  const s = e.filter((d) => d.project === t && d.documentId === n), a = new Map(s.map((d) => [d.transaction, d])), c = o?.sequence ?? 0, l = s.filter((d) => d.sequence > c).map((d, f) => Nm(d, f === 0, r));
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
        ...Em(w ?? C, r),
        canUndo: j && o.sequence === void 0 ? void 0 : j && v.kind === "agent" && (g === "applied" || g === "batchApplied")
      });
    }
  return l;
}
function Sj(e) {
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
function Lu(e) {
  return !e.includes("'") && !/[\r\n]/.test(e) ? `'${e}'` : JSON.stringify(e);
}
function Pm(e) {
  const t = ["mcp", "--workspace", e.workspace], n = JSON.stringify(
    { mcpServers: { assemblash: { command: e.executable, args: t } } },
    null,
    2
  ), o = [
    "[mcp_servers.assemblash]",
    `command = ${Lu(e.executable)}`,
    `args = [${t.map(Lu).join(", ")}]`
  ].join(`
`);
  return [
    { id: "json", title: u("agents.jsonTitle"), hint: u("agents.jsonHint"), text: n },
    { id: "codex", title: u("agents.codexTitle"), hint: u("agents.codexHint"), text: o },
    { id: "url", title: u("agents.urlTitle"), hint: u("agents.urlHint"), text: e.mcpUrl }
  ];
}
async function Tm(e) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(e);
    return;
  }
  const t = document.createElement("textarea");
  t.value = e, t.setAttribute("readonly", ""), t.style.position = "fixed", t.style.opacity = "0", document.body.append(t), t.select();
  const n = document.execCommand("copy");
  if (t.remove(), !n) throw new Error(u("agents.copyRefused"));
}
function kj({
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
  const c = n === null ? [] : Pm(n);
  return /* @__PURE__ */ i.jsxs(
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
        /* @__PURE__ */ i.jsx(Po, { align: "center", justify: "between", gap: "3", mb: "md", children: /* @__PURE__ */ i.jsxs("div", { children: [
          /* @__PURE__ */ i.jsx(J, { component: "p", size: "xs", fw: 600, mb: 4, style: { letterSpacing: "0.08em" }, children: u("agents.protocol") }),
          /* @__PURE__ */ i.jsx(ru, { order: 2, size: "h2", m: 0, children: u("agents.dialogTitle") })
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
        /* @__PURE__ */ i.jsx(he, { id: "agents-blocks", gap: "md", children: c.map((l) => /* @__PURE__ */ i.jsxs(he, { component: "section", className: "agent-block", "data-block": l.id, gap: "xs", children: [
          /* @__PURE__ */ i.jsxs(Po, { align: "center", justify: "between", gap: "md", my: "sm", children: [
            /* @__PURE__ */ i.jsx(ru, { order: 3, size: "h4", m: 0, children: l.title }),
            /* @__PURE__ */ i.jsxs(
              se,
              {
                size: "xs",
                variant: "light",
                className: "agent-copy",
                onClick: () => {
                  Tm(l.text).then(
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
        /* @__PURE__ */ i.jsx(Po, { justify: "flex-end", gap: "md", mt: "lg", children: /* @__PURE__ */ i.jsx(se, { id: "agents-done", onClick: () => s(!1), children: u("common.done") }) })
      ]
    }
  );
}
function Cj(e) {
  const t = document.createElement("div");
  t.dataset.island = "agents", document.body.append(t);
  const n = { current: null };
  We("agents", t, /* @__PURE__ */ i.jsx(kj, { host: e, controller: n }));
  async function o() {
    try {
      const s = await Ma();
      n.current?.(s);
    } catch (s) {
      const a = s instanceof Ye ? s.message : String(s);
      e.say(u("agents.openError", { error: a }), "error");
      return;
    }
  }
  async function r() {
    try {
      const a = Pm(await Ma()).find((c) => c.id === "json");
      await Tm(a.text), e.say(u("agents.copied", { title: u("home.mcpConfig") }));
    } catch (s) {
      e.say(u("agents.copyError", { error: String(s) }), "error");
    }
  }
  return { open: o, copyConfig: r };
}
const Rm = [
  { id: "png", label: "PNG", detail: "export.pngDetail", icon: "ph-image" },
  { id: "svg", label: "SVG", detail: "export.svgDetail", icon: "ph-file-svg" },
  { id: "pdf", label: "PDF", detail: "export.pdfDetail", icon: "ph-file-pdf" },
  { id: "jpeg", label: "JPEG", detail: "export.jpegDetail", icon: "ph-file-jpg" },
  { id: "webp", label: "WebP", detail: "export.webpDetail", icon: "ph-file-image" }
];
function Im(e) {
  return e === "jpeg" ? "jpg" : e;
}
const Du = "original", oa = 90, ja = "raster", Sa = "canvas", $u = 25.4 / 72, ra = 0.1, Ej = [
  { id: "raster", label: "export.pdfModeRaster", detail: "export.pdfModeRasterDetail", icon: "ph-image" },
  { id: "vector", label: "export.pdfModeVector", detail: "export.pdfModeVectorDetail", icon: "ph-bezier-curve" }
], Nj = [
  { id: "canvas", label: "export.pageSizeCanvas", icon: "ph-frame-corners" },
  { id: "a4", label: "export.pageSizeA4", icon: "ph-file" },
  { id: "a3", label: "export.pageSizeA3", icon: "ph-files" },
  { id: "letter", label: "export.pageSizeLetter", icon: "ph-file-text" }
], Pj = {
  a4: [210, 297],
  a3: [297, 420],
  letter: [215.9, 279.4]
};
function yc(e, t) {
  const n = e.canvas.width, o = e.canvas.height, r = n > o;
  if (t === "canvas") {
    const b = n * $u, x = o * $u;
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
  const [s, a] = Pj[t], c = r ? a : s, l = r ? s : a;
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
  const d = Math.min(c / n, l / o), f = n * d, p = o * d, h = Math.max(0, (c - f) / 2), v = Math.max(0, (l - p) / 2), g = h >= ra || v >= ra;
  return {
    pageSize: t,
    pageWidthMm: c,
    pageHeightMm: l,
    artworkWidthMm: f,
    artworkHeightMm: p,
    padXMm: g && h >= ra ? h : 0,
    padYMm: g && v >= ra ? v : 0,
    hasPadding: g,
    landscape: r
  };
}
function Tj(e) {
  return Math.round(e * 10) / 10;
}
const Rj = /^page\s+(\d+)(?:,\s*layer\s+([^:]+))?:\s*rasterized effect\s*\((.+)\)$/;
function Ij(e) {
  if (!e || e.length === 0) return [];
  const t = [];
  for (const n of e) {
    if (n.code !== "pdfVectorFallback") continue;
    const o = Rj.exec(n.message.trim()), r = o ? Number(o[1]) : null, s = o?.[2]?.trim() || null, a = n.layerId ?? s, c = o?.[3]?.trim() || null, l = n.project ?? null;
    t.push({ page: r, layerId: a, project: l, reason: c, message: n.message });
  }
  return t;
}
function Ou(e) {
  const t = e.canvas.bleed;
  return t ? [t.top, t.right, t.bottom, t.left].some((n) => typeof n == "number" && n > 0) : !1;
}
function Mj(e, t) {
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
        pdfMode: e.pdfMode ?? ja,
        pageSize: e.pageSize ?? Sa
      };
      return e.pageSet && (n.pages = e.pageSet), n;
    }
  }
}
function Aj(e, t, n, o, r = !1) {
  if (e === "svg" && !r)
    return {
      url: eb(t, Ie(n)),
      filename: `${o}.svg`
    };
  const s = Im(e);
  return { url: Aa(t, o, s), filename: `${o}.${s}` };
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
], Lj = 60;
function Dj(e) {
  return !e || e.pages.length === 0 ? null : {
    named: tb(e),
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
function $j(e, t) {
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
function sa(e) {
  const t = [...new Set(e)].sort((o, r) => o - r), n = [];
  for (let o = 0; o < t.length; o += 1) {
    const r = t[o];
    for (; t[o + 1] === t[o] + 1; ) o += 1;
    const s = t[o];
    n.push(r === s ? `${r}` : `${r}-${s}`);
  }
  return n.join(",");
}
function zu(e, t) {
  return e.filter((n) => t.has(n.id)).map((n) => n.number);
}
function Oj(e, t, n) {
  return e === "auto" ? t ? "all" : "this" : e === "set" ? t && n ? "set" : t ? "all" : "this" : e;
}
function zj(e, t, n, o) {
  return t === "all" ? [...e] : t === "selected" ? e.filter((r) => o.has(r.id)) : e.filter((r) => r.id === n);
}
function Fj(e, t) {
  return new Set(e.filter((n) => t.has(n.id)).map((n) => n.id));
}
function Fu(e, t) {
  return t === null || e.length === 0 ? 1 : t / Math.max(...e.map((n) => Math.max(n.width, n.height)));
}
function aa(e, t) {
  return {
    width: Math.max(1, Math.round(e.width * t)),
    height: Math.max(1, Math.round(e.height * t))
  };
}
function _j(e) {
  return e.some((t) => t.width !== e[0].width || t.height !== e[0].height);
}
function Mm(e, t) {
  const n = String(t.at(-1)?.number ?? 0).length;
  return e.slice(0, Lj - 1 - n);
}
function Bj(e, t, n) {
  const o = String(t.at(-1)?.number ?? 0).length, r = Mm(e, t);
  return t.map((s) => `${r}-${String(s.number).padStart(o, "0")}.${n}`);
}
function Vj(e, t, n) {
  const o = e.pages.map((r) => r.id);
  return e.named ? {
    pageIds: t.map((r) => r.id),
    expectedPages: o,
    ...!n && t.length > 1 ? { separateFiles: !0 } : {}
  } : { expectedPages: o };
}
const Hj = 144;
function qj(e, t) {
  switch (e.kind) {
    case "empty":
      return u("export.rangeEmpty");
    case "notANumber":
      return u("export.rangeNotANumber", { value: e.value || "?" });
    case "reversed":
      return u("export.rangeReversed", { value: e.value });
    case "outOfRange":
      return u("export.rangeOutOfRange", { value: e.value, count: ye(t) });
  }
}
function Uj({ text: e, retry: t }) {
  return /* @__PURE__ */ i.jsx(Is, { id: "export-pages-error", color: "red", role: "alert", children: /* @__PURE__ */ i.jsxs(je, { justify: "space-between", gap: "sm", children: [
    /* @__PURE__ */ i.jsx(J, { size: "sm", children: e }),
    /* @__PURE__ */ i.jsx(se, { type: "button", size: "compact-sm", variant: "default", onClick: t, children: u("export.pagesRetry") })
  ] }) });
}
function Wj(e) {
  const { pages: t, scope: n, selected: o } = e;
  return /* @__PURE__ */ i.jsxs(he, { gap: "xs", children: [
    /* @__PURE__ */ i.jsx(J, { fw: 600, children: u("export.pages") }),
    /* @__PURE__ */ i.jsx(je, { id: "export-pages", role: "radiogroup", "aria-label": u("export.pages"), grow: !0, gap: "xs", onKeyDown: e.onKeyDown, children: e.options.map((r) => /* @__PURE__ */ i.jsx(
      Kt,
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
    n === "selected" ? /* @__PURE__ */ i.jsxs(he, { gap: "xs", children: [
      /* @__PURE__ */ i.jsxs(je, { align: "flex-end", justify: "space-between", gap: "sm", children: [
        /* @__PURE__ */ i.jsx(
          nt,
          {
            id: "export-range",
            label: u("export.range"),
            placeholder: `1-${t.length}`,
            value: e.range,
            error: e.problem ? qj(e.problem, t.length) : null,
            autoComplete: "off",
            onChange: (r) => e.onRange(r.currentTarget.value),
            style: { flex: "1 1 14rem" }
          }
        ),
        /* @__PURE__ */ i.jsx(J, { id: "export-selected-count", size: "sm", "aria-live": "polite", "data-count": o.size, children: Ke("export.selectedCount", o.size, { total: ye(t.length) }) })
      ] }),
      /* @__PURE__ */ i.jsx("div", { id: "export-page-list", role: "group", "aria-label": u("export.pagesSelected"), className: "export-page-list", children: t.map((r) => {
        const s = u("pages.pageName", { index: ye(r.number) }), a = Math.min(1, Hj / Math.max(r.width, r.height));
        return /* @__PURE__ */ i.jsxs("label", { className: "export-page", "data-page-id": r.id, "data-checked": o.has(r.id), children: [
          /* @__PURE__ */ i.jsx("span", { className: "export-page-image", children: /* @__PURE__ */ i.jsx("img", { loading: "lazy", decoding: "async", alt: "", src: Lo(e.project, r.version, a, { pageId: r.id, encode: "fast" }) }) }),
          /* @__PURE__ */ i.jsx(
            hn,
            {
              size: "xs",
              checked: o.has(r.id),
              label: ye(r.number),
              "aria-label": s,
              onChange: (c) => e.onToggle(r.id, c.currentTarget.checked)
            }
          )
        ] }, r.id);
      }) })
    ] }) : null
  ] });
}
const Kj = {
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
function _u(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function Qn(e, t = "?") {
  return typeof e == "string" && e.length > 0 ? e : t;
}
function Bu(e) {
  return typeof e == "number" ? ye(e) : "?";
}
function Am(e) {
  const t = Kj[e.code];
  if (t) return u(t);
  const n = _u(e.details);
  switch (e.code) {
    case "pageSetNotFound":
      return u("refusals.pageSetNotFound", { set: Qn(n.name) });
    case "pageSetMalformed":
      return u("refusals.pageSetMalformed", { set: Qn(n.set) });
    case "pageSetMemberMissing": {
      const r = (Array.isArray(n.missing) ? n.missing : []).map((s) => Qn(_u(s).name)).join(", ");
      return u("refusals.pageSetMemberMissing", { set: Qn(n.set), names: r || "?" });
    }
    case "pageSetLoop": {
      const o = Array.isArray(n.chain) ? n.chain.map((r) => Qn(r)) : [];
      return u("refusals.pageSetLoop", { set: o[0] ?? "?", chain: o.join(" → ") || "?" });
    }
    case "pageSetDuplicatePage": {
      const o = (r) => typeof r == "number" ? String(r + 1) : "?";
      return u("refusals.pageSetDuplicatePage", {
        set: Qn(n.set),
        project: Qn(n.project),
        first: o(n.first),
        second: o(n.second)
      });
    }
    case "projectNameNotFree":
      return u(
        n.reason === "unfinishedCopy" ? "refusals.projectNameUnfinishedCopy" : n.reason === "claimed" ? "refusals.projectNameClaimed" : "refusals.projectNameLeftovers",
        { project: Qn(n.id) }
      );
    case "exportPageLimitExceeded":
    case "pdfPageLimitExceeded":
      return u("refusals.exportPageLimit", { count: Bu(n.pages), limit: Bu(n.limit) });
    case "exportPixelLimitExceeded":
    case "pdfPixelLimitExceeded":
      return u("refusals.exportPixelLimit");
    default:
      return null;
  }
}
const Gj = 4294967295, Yj = 65535, Xj = 33, Kc = 30, Gc = 46, Jj = Uint32Array.from({ length: 256 }, (e, t) => {
  let n = t;
  for (let o = 0; o < 8; o += 1) n = n & 1 ? n >>> 1 ^ 3988292384 : n >>> 1;
  return n >>> 0;
});
function Zj(e) {
  let t = 4294967295;
  for (let n = 0; n < e.length; n += 1)
    t = Jj[(t ^ e[n]) & 255] ^ t >>> 8;
  return (t ^ 4294967295) >>> 0;
}
function Qj(e) {
  return e.reduce(
    (t, n) => t + Kc + Gc + 2 * n.name.length + n.data.size,
    22
  );
}
async function eS(e) {
  if (Qj(e) > Gj || e.length > Yj)
    throw new RangeError("the files are too large for one ZIP");
  const t = [], n = [];
  let o = 0, r = 0;
  for (const a of e) {
    const c = new TextEncoder().encode(a.name), l = Zj(new Uint8Array(await a.data.arrayBuffer())), d = (h, v) => {
      h.setUint16(v, 20, !0), h.setUint16(v + 8, Xj, !0), h.setUint32(v + 10, l, !0), h.setUint32(v + 14, a.data.size, !0), h.setUint32(v + 18, a.data.size, !0), h.setUint16(v + 22, c.length, !0);
    }, f = new DataView(new ArrayBuffer(Kc));
    f.setUint32(0, 67324752, !0), d(f, 4), t.push(f.buffer, c, a.data);
    const p = new DataView(new ArrayBuffer(Gc));
    p.setUint32(0, 33639248, !0), p.setUint16(4, 20, !0), d(p, 6), p.setUint32(42, o, !0), n.push(p.buffer, c), o += Kc + c.length + a.data.size, r += Gc + c.length;
  }
  const s = new DataView(new ArrayBuffer(22));
  return s.setUint32(0, 101010256, !0), s.setUint16(8, e.length, !0), s.setUint16(10, e.length, !0), s.setUint32(12, r, !0), s.setUint32(16, o, !0), new Blob([...t, ...n, s.buffer], { type: "application/zip" });
}
const tS = 0.5;
function Ur(e, t = !1) {
  return {
    textAlign: "left",
    cursor: t ? "not-allowed" : "pointer",
    // A disabled choice must look disabled, not only act disabled (1.17.0).
    // The same factor applies in both themes: it dims the label and the box.
    opacity: t ? tS : 1,
    ...e ? {
      backgroundColor: "var(--color-accent-soft)",
      color: "var(--color-ink)",
      borderColor: "var(--color-accent)",
      boxShadow: "inset 3px 0 var(--color-accent)"
    } : {}
  };
}
function nS(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function wc(e) {
  return e.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "assemblash-export";
}
function oS(e) {
  return e < 1024 ? u("export.bytes", { count: ye(e) }) : e < 1024 * 1024 ? `${ye(Math.round(e / 102.4) / 10)} KB` : `${ye(Math.round(e / (1024 * 1024) * 10) / 10)} MB`;
}
function Wr(e) {
  return Rm.find((t) => t.id === e)?.label ?? e.toUpperCase();
}
function Vu(e) {
  return e instanceof Ye ? Am(e) ?? `${e.message} (${e.code})` : u("errors.unexpected", { message: String(e) });
}
function kt(e) {
  return ye(Tj(e));
}
function rS(e) {
  if (e.page !== null && e.reason !== null) {
    const t = ye(e.page);
    return e.project && e.layerId ? u("export.vectorFallbackPageProjectLayer", {
      page: t,
      project: e.project,
      layer: e.layerId,
      reason: e.reason
    }) : e.layerId ? u("export.vectorFallbackPageLayer", { page: t, layer: e.layerId, reason: e.reason }) : e.project ? u("export.vectorFallbackPageProject", { page: t, project: e.project, reason: e.reason }) : u("export.vectorFallbackPage", { page: t, reason: e.reason });
  }
  return e.project ? `${e.project}: ${e.message}` : e.message;
}
function Kr(e) {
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
const Hu = 3;
function sS({ layout: e, page: t, note: n }) {
  const c = e.pageWidthMm > 0 && e.pageHeightMm > 0 ? Math.min(44 / e.pageWidthMm, 36 / e.pageHeightMm) : 1, l = Math.max(4, e.pageWidthMm * c), d = Math.max(4, e.pageHeightMm * c), f = (52 - l) / 2, p = (44 - d) / 2, h = Math.max(2, e.artworkWidthMm * c), v = Math.max(2, e.artworkHeightMm * c), g = (52 - h) / 2, b = (44 - v) / 2, x = e.pageSize === "canvas" ? u("export.pagePreviewCanvasSize", {
    width: kt(e.pageWidthMm),
    height: kt(e.pageHeightMm),
    ptWidth: ye(t.width),
    ptHeight: ye(t.height)
  }) : u("export.pagePreviewSize", {
    width: kt(e.pageWidthMm),
    height: kt(e.pageHeightMm)
  }), w = e.hasPadding ? e.padYMm > 0 ? u("export.pagePreviewPadVertical", {
    width: kt(e.artworkWidthMm),
    height: kt(e.artworkHeightMm),
    pad: kt(e.padYMm)
  }) : u("export.pagePreviewPadHorizontal", {
    width: kt(e.artworkWidthMm),
    height: kt(e.artworkHeightMm),
    pad: kt(e.padXMm)
  }) : u("export.pagePreviewExact");
  return /* @__PURE__ */ i.jsx(Kt, { id: "export-page-preview", "data-has-padding": e.hasPadding ? "true" : "false", withBorder: !0, p: "xs", style: {
    backgroundColor: "var(--color-surface-subtle)",
    color: "var(--color-ink)",
    borderColor: "var(--color-line)"
  }, children: /* @__PURE__ */ i.jsxs(je, { gap: "sm", align: "center", wrap: "nowrap", children: [
    /* @__PURE__ */ i.jsxs("svg", { width: 52, height: 44, viewBox: "0 0 52 44", role: "img", "aria-label": u("export.pagePreviewAlt"), style: { flexShrink: 0 }, children: [
      /* @__PURE__ */ i.jsx("rect", { x: f, y: p, width: l, height: d, fill: "#ffffff", stroke: "var(--color-line-strong)", strokeWidth: 1, rx: 1 }),
      /* @__PURE__ */ i.jsx("rect", { x: g, y: b, width: h, height: v, fill: "var(--color-accent-soft)", stroke: "var(--color-accent)", strokeWidth: 1 })
    ] }),
    /* @__PURE__ */ i.jsxs(he, { gap: 2, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ i.jsx(J, { id: "export-page-size-mm", size: "sm", fw: 600, children: x }),
      /* @__PURE__ */ i.jsx(J, { id: "export-page-padding", size: "xs", children: w }),
      n ? /* @__PURE__ */ i.jsx(J, { id: "export-page-mixed", size: "xs", children: n }) : null
    ] })
  ] }) });
}
function aS({ host: e, controller: t }) {
  const [n, o] = m.useState("png"), [r, s] = m.useState(Du), [a, c] = m.useState(oa), [l, d] = m.useState(!1), [f, p] = m.useState("auto"), [h, v] = m.useState({ status: "loading" }), [g, b] = m.useState(null), [x, w] = m.useState(/* @__PURE__ */ new Set()), [C, j] = m.useState(""), [k, R] = m.useState(null), [D, O] = m.useState(ja), [E, A] = m.useState(Sa), [P, _] = m.useState("assemblash-export"), [F, B] = m.useState(null), [$, V] = m.useState([]), [I, N] = m.useState(null), [M, T] = m.useState(!1), [z, H] = m.useState(!1), [L, q] = m.useState(null), [X, ne] = m.useState(null);
  Me();
  const re = m.useRef(null), ue = m.useRef(0), fe = m.useRef(0), Ee = e.document(), te = e.pageSet(), G = n === "pdf", ce = n === "svg" || G && D === "vector", pe = xc.find((W) => W.id === r) ?? xc[0], me = h.status === "ready" ? h.list : null, ee = me !== null && me.pages.length > 1, K = Oj(f, G, te !== null), U = K === "set" && te !== null, Y = U || !me ? null : ee ? zj(me.pages, K === "set" ? "all" : K, g, x) : [...me.pages], oe = Y?.[0] ?? (Ee ? { width: Ee.canvas.width, height: Ee.canvas.height } : null), Pe = oe ? { canvas: { width: oe.width, height: oe.height } } : null, De = Y !== null && _j(Y), we = Y ? Y.some((W) => W.bleed) || !ee && Ee !== null && Ou(Ee) : Ee !== null && Ou(Ee), ke = !G && Y !== null && Y.length > 1, st = G && Pe ? yc(Pe, E) : null, _e = ee && K === "selected" ? k ?? (x.size === 0 ? { kind: "empty", value: "" } : null) : null, Se = h.status !== "ready" || _e !== null || Y !== null && Y.length === 0;
  function wt(W) {
    const be = Y?.length ? Y : oe ? [oe] : [];
    return ce ? 1 : Fu(be, W);
  }
  function Oe() {
    re.current && URL.revokeObjectURL(re.current), re.current = null, ne(null), N(null), B(null), V([]);
  }
  function Qe() {
    ue.current += 1, T(!1), Oe();
  }
  async function gn(W, be, ze) {
    fe.current += 1;
    const Nn = fe.current;
    v({ status: "loading" });
    try {
      const Q = Dj(await Uf(W));
      if (Nn !== fe.current) return;
      const le = Q?.pages ?? [], pt = e.document()?.id, Ut = le.find((Be) => Be.id === be) ?? le.find((Be) => Be.id === pt) ?? le[0] ?? null, Ae = Fj(le, ze);
      b(Ut?.id ?? null), w(Ae), j(sa(zu(le, Ae))), R(null), v({ status: "ready", list: Q });
    } catch (Q) {
      Nn === fe.current && v({ status: "failed", text: Vu(Q) });
    }
  }
  function Rt(W) {
    W !== K && (Qe(), p(W), W === "selected" && me && x.size === 0 && g && on(/* @__PURE__ */ new Set([g])));
  }
  function on(W) {
    w(W), j(me ? sa(zu(me.pages, W)) : ""), R(null);
  }
  function It(W, be) {
    Qe();
    const ze = new Set(x);
    be ? ze.add(W) : ze.delete(W), on(ze);
  }
  function Jn(W) {
    if (Qe(), j(W), !me) return;
    const be = $j(W, me.pages.length);
    R(be.ok ? null : be.problem), be.ok ? w(new Set(be.numbers.map((ze) => me.pages[ze - 1].id))) : be.problem.kind === "empty" && w(/* @__PURE__ */ new Set());
  }
  function Zn() {
    if (!oe || !Pe) return u("export.noProject");
    if (h.status === "loading") return u("export.pagesLoading");
    if (h.status === "failed") return "";
    if (U && te)
      return D === "vector" ? u("export.pageSetVectorSummary", { count: ye(te.count), set: te.set }) : u("export.pageSetSummary", { count: ye(te.count), set: te.set });
    if (_e || Y && Y.length === 0) return u("export.noPages");
    if (ke && Y) {
      const Ae = Bj(wc(P), Y, Im(n)), Be = Ae.length > Hu ? `${Ae.slice(0, Hu - 1).join(", ")} … ${Ae.at(-1)}` : Ae.join(", ");
      return `${Ke("export.batchSummary", Ae.length, { format: Wr(n), pages: sa(Y.map((Xe) => Xe.number)) })} ${Be}`;
    }
    const W = aa(oe, wt(pe.longEdge)), be = `${ye(W.width)} × ${ye(W.height)}`;
    if (n === "svg") return `${be} · ${u("export.svgSummary")}`;
    if (!G) return `${be} · ${u("export.imageSummary", { format: Wr(n) })}`;
    const ze = yc(Pe, E), Nn = kt(ze.pageWidthMm), Q = kt(ze.pageHeightMm), le = D === "vector" ? u("export.vectorPdfSummary", { width: Nn, height: Q }) : u("export.rasterPdfSummary", { pixels: be, width: Nn, height: Q }), pt = Y ?? null;
    return pt ? `${ee ? Ke("export.pdfPagesNumbered", pt.length, { pages: sa(pt.map((Ae) => Ae.number)) }) : Ke("export.pdfPages", pt.length)} · ${le}` : le;
  }
  m.useEffect(() => {
    const W = () => {
      const be = e.document(), ze = e.project();
      if (!be || !ze) {
        e.say(u("export.projectRequired"), "error");
        return;
      }
      Qe(), _(wc(be.name ?? ze)), o("png"), s(Du), c(oa), d(!1), p("auto"), O(ja), A(Sa), q(ze), H(!0), gn(ze, be.id, /* @__PURE__ */ new Set());
    };
    return t.current = W, window.addEventListener("assemblash:export-open", W), () => {
      window.removeEventListener("assemblash:export-open", W), t.current = null, re.current && URL.revokeObjectURL(re.current);
    };
  }, [t, e]);
  function at(W) {
    W !== n && (Qe(), o(W), W === "pdf" && s("original"));
  }
  async function qt(W) {
    if (W.preventDefault(), M || Se || !W.currentTarget.reportValidity()) return;
    const be = e.document();
    if (!L || !be || !oe) return;
    if (e.project() !== L) {
      En();
      return;
    }
    const ze = wt(pe.longEdge), Nn = aa(oe, ze), Q = Wr(n), le = wc(P);
    _(le);
    const pt = ke && Y ? Mm(le, Y) : le, Ut = {
      ...Mj({
        format: n,
        quality: a,
        pageSet: U && te ? te.set : null,
        pdfMode: D,
        pageSize: E
      }),
      ...G && l && we ? { print: !0 } : {},
      ...me && Y ? Vj(me, Y, G) : {}
    }, Ae = n === "svg" && !me?.named;
    n === "svg" && (Ut.format = "svg");
    const Be = Aj(n, L, be, pt, !Ae);
    Qe();
    const Xe = ue.current, He = () => Xe !== ue.current;
    T(!0), await e.guard(u("export.openButton"), async () => {
      if (!He())
        try {
          const Te = Ae ? { path: "", ...Nn, bytes: 0 } : await nb(L, pt, ze, Ut), Ge = Te.files && Te.files.length > 1 ? Te.files : null, Mt = Ge ? Ge.length : G && Te.pages !== void 0 ? Te.pages : null;
          if (Mt !== null ? e.say(Ke("export.exportedCount", Mt, { format: Q })) : Ae || e.say(u("export.exported", { width: ye(Te.width), height: ye(Te.height), format: Q })), He()) return;
          let rn, Go = Be.filename;
          if (Ge) {
            const Yo = [];
            for (const sc of Ge) {
              const Qs = sc.path.slice(sc.path.lastIndexOf("/") + 1), Wd = Qs.lastIndexOf(".");
              if (Yo.push({ name: Qs, data: await La(Aa(L, Qs.slice(0, Wd), Qs.slice(Wd + 1)), sc) }), He()) return;
            }
            rn = await eS(Yo), Go = `${pt}.zip`;
          } else
            rn = Ae ? await di(Be.url) : await La(Be.url, Te);
          if (He()) return;
          re.current = URL.createObjectURL(rn), ne({ url: re.current, filename: Go }), V(Ij(Te.warnings).map((Yo) => (
            // Only a page set has pages of more than one project.
            U || Yo.project !== L ? Yo : { ...Yo, project: null }
          )));
          const rc = oS(Ae || Ge ? rn.size : Te.bytes);
          N(Ge ? Ke("export.readyFiles", Ge.length, { format: Q, size: rc }) : Mt !== null ? Ke("export.readyCount", Mt, { format: Q, size: rc }) : `${ye(Te.width)} × ${ye(Te.height)} ${u("export.ready", { format: Q, size: rc })}`), Ae && e.say(u("export.exported", { width: ye(Te.width), height: ye(Te.height), format: Q }));
        } catch (Te) {
          throw He() || (B({ code: Te instanceof Ye ? Te.code : "unexpected", text: Vu(Te) }), Te instanceof Ye && (Te.code === "pageListChanged" || Te.code === "noSuchPage") && await gn(L, g, x)), Te;
        }
    }), He() || T(!1);
  }
  const jo = U && te ? te.count : Y?.length ?? 1, Ko = M ? jo > 1 ? u("export.renderingPages", { count: ye(jo) }) : u("export.renderingSize", (() => {
    const W = oe ? aa(oe, wt(pe.longEdge)) : { width: 0, height: 0 };
    return { width: ye(W.width), height: ye(W.height) };
  })()) : I ?? Zn(), So = ee && me ? [
    { id: "this", icon: "ph-file", label: u("export.pagesCurrent", { page: ye(me.pages.find((W) => W.id === g)?.number ?? 1) }) },
    { id: "selected", icon: "ph-check-square", label: u("export.pagesSelected") },
    { id: "all", icon: "ph-files", label: Ke("export.pagesAll", me.pages.length) }
  ] : [{ id: "this", icon: "ph-file", label: u("export.pagesThis") }];
  G && te && So.push({ id: "set", icon: "ph-stack", label: u("export.pagesSet", { count: ye(te.count), set: te.set }) });
  const En = () => {
    fe.current += 1, H(!1), Qe();
  };
  return /* @__PURE__ */ i.jsx(ft, { id: "export-dialog", "data-state": z ? "open" : "closed", opened: z, onClose: En, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, children: /* @__PURE__ */ i.jsx("div", { className: "export-mantine-root", children: /* @__PURE__ */ i.jsx("form", { id: "export-form", onSubmit: (W) => {
    qt(W);
  }, children: /* @__PURE__ */ i.jsxs(he, { gap: "sm", children: [
    /* @__PURE__ */ i.jsxs(je, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: u("export.eyebrow") }),
        /* @__PURE__ */ i.jsx(J, { component: "h2", fw: 700, size: "lg", children: u("export.title") })
      ] }),
      /* @__PURE__ */ i.jsx(se, { type: "button", variant: "subtle", "aria-label": u("common.close"), onClick: En, children: "×" })
    ] }),
    /* @__PURE__ */ i.jsxs(he, { gap: "xs", children: [
      /* @__PURE__ */ i.jsxs(je, { gap: "xs", role: "group", "aria-label": u("export.presets"), id: "export-presets", children: [
        /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: u("export.presets") }),
        [
          ["png", "original", u("export.original")],
          ["jpeg", "2k", "2K"],
          ["png", "4k", "4K"],
          ["pdf", "original", u("export.original")]
        ].map(([W, be, ze]) => /* @__PURE__ */ i.jsxs(
          se,
          {
            "data-preset": W + "-" + be,
            type: "button",
            size: "compact-xs",
            disabled: M,
            variant: "light",
            onClick: () => {
              at(W), s(be), c(oa), d(!1), f === "set" && p("auto"), O(ja), A(Sa), Qe();
            },
            children: [
              Wr(W),
              " · ",
              ze
            ]
          },
          W + be
        ))
      ] }),
      /* @__PURE__ */ i.jsx(J, { fw: 600, children: u("export.format") }),
      /* @__PURE__ */ i.jsx($n, { id: "export-formats", role: "radiogroup", "aria-label": u("export.format"), cols: { base: 2, xs: 3, md: 5 }, spacing: "xs", onKeyDown: Kr, children: Rm.map((W) => /* @__PURE__ */ i.jsx(Kt, { component: "button", type: "button", "data-format": W.id, role: "radio", "aria-checked": n === W.id, withBorder: !0, p: "xs", style: Ur(n === W.id), onClick: () => at(W.id), children: /* @__PURE__ */ i.jsxs(he, { gap: 4, children: [
        /* @__PURE__ */ i.jsxs(je, { gap: "xs", children: [
          /* @__PURE__ */ i.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ i.jsx("b", { children: W.label })
        ] }),
        /* @__PURE__ */ i.jsx(J, { size: "xs", children: u(W.detail) })
      ] }) }, W.id)) })
    ] }),
    z && h.status === "failed" && L ? /* @__PURE__ */ i.jsx(Uj, { text: h.text, retry: () => {
      Qe(), gn(L, g ?? Ee?.id ?? null, x);
    } }) : null,
    z && L && So.length > 1 ? /* @__PURE__ */ i.jsx(
      Wj,
      {
        project: L,
        pages: me?.pages ?? [],
        options: So,
        scope: ee || K === "set" ? K : "this",
        selected: x,
        range: C,
        problem: _e,
        choiceStyle: Ur,
        onKeyDown: Kr,
        onScope: Rt,
        onToggle: It,
        onRange: Jn
      }
    ) : null,
    n === "pdf" ? /* @__PURE__ */ i.jsxs(he, { gap: "xs", children: [
      /* @__PURE__ */ i.jsx(J, { fw: 600, children: u("export.pdfMode") }),
      /* @__PURE__ */ i.jsx($n, { id: "export-pdf-mode", role: "radiogroup", "aria-label": u("export.pdfMode"), cols: 2, spacing: "xs", onKeyDown: Kr, children: Ej.map((W) => /* @__PURE__ */ i.jsx(Kt, { component: "button", type: "button", "data-pdf-mode": W.id, role: "radio", "aria-checked": D === W.id, withBorder: !0, p: "xs", style: Ur(D === W.id), onClick: () => {
        Qe(), O(W.id);
      }, children: /* @__PURE__ */ i.jsxs(he, { gap: 4, children: [
        /* @__PURE__ */ i.jsxs(je, { gap: "xs", children: [
          /* @__PURE__ */ i.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ i.jsx("b", { children: u(W.label) })
        ] }),
        /* @__PURE__ */ i.jsx(J, { size: "xs", children: u(W.detail) })
      ] }) }, W.id)) })
    ] }) : null,
    n === "pdf" ? /* @__PURE__ */ i.jsxs(he, { gap: "xs", children: [
      /* @__PURE__ */ i.jsx(J, { fw: 600, children: u("export.pageSize") }),
      /* @__PURE__ */ i.jsx($n, { id: "export-page-size", role: "radiogroup", "aria-label": u("export.pageSize"), cols: { base: 2, xs: 4 }, spacing: "xs", onKeyDown: Kr, children: Nj.map((W) => {
        const be = Pe ? yc(Pe, W.id) : null;
        return /* @__PURE__ */ i.jsx(Kt, { component: "button", type: "button", "data-page-size": W.id, role: "radio", "aria-checked": E === W.id, withBorder: !0, p: "xs", style: Ur(E === W.id), onClick: () => {
          Qe(), A(W.id);
        }, children: /* @__PURE__ */ i.jsxs(he, { gap: 4, children: [
          /* @__PURE__ */ i.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
            /* @__PURE__ */ i.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ i.jsx("b", { children: u(W.label) })
          ] }),
          /* @__PURE__ */ i.jsx(J, { size: "xs", children: be ? u("export.pageSizeMm", { width: kt(be.pageWidthMm), height: kt(be.pageHeightMm) }) : "" })
        ] }) }, W.id);
      }) }),
      st && oe ? /* @__PURE__ */ i.jsx(
        sS,
        {
          layout: st,
          page: oe,
          note: De && Y ? u("export.pagesMixed", { page: ye(Y[0].number) }) : null
        }
      ) : null
    ] }) : null,
    /* @__PURE__ */ i.jsxs(he, { id: "export-resolution-row", "aria-disabled": ce, gap: "xs", children: [
      /* @__PURE__ */ i.jsx(J, { fw: 600, children: u("export.resolution") }),
      /* @__PURE__ */ i.jsx(je, { id: "export-options", role: "radiogroup", "aria-label": u("export.resolution"), "aria-disabled": ce, grow: !0, onKeyDown: Kr, children: xc.map((W) => {
        const be = oe ? aa(oe, Fu(Y?.length ? Y : [oe], W.longEdge)) : null;
        return /* @__PURE__ */ i.jsx(Kt, { component: "button", type: "button", "data-resolution": W.id, disabled: ce, role: "radio", "aria-checked": r === W.id && !ce, withBorder: !0, p: "xs", style: Ur(r === W.id && !ce, ce), onClick: () => {
          s(W.id), Qe();
        }, children: /* @__PURE__ */ i.jsxs(he, { gap: 4, children: [
          /* @__PURE__ */ i.jsxs(je, { gap: "xs", children: [
            /* @__PURE__ */ i.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ i.jsx("b", { children: W.id === "original" ? u("export.original") : W.id === "8k" ? u("export.resolution8k") : W.label })
          ] }),
          /* @__PURE__ */ i.jsx(J, { size: "sm", children: be ? `${ye(be.width)} × ${ye(be.height)}` : u(W.id === "original" ? "export.documentSize" : `export.longEdge${W.id}`) })
        ] }) }, W.id);
      }) })
    ] }),
    n === "jpeg" ? /* @__PURE__ */ i.jsx(yr, { id: "export-quality", label: u("export.quality"), description: u("export.qualityHint"), value: a, min: 1, max: 100, step: 1, clampBehavior: "strict", allowDecimal: !1, required: !0, onChange: (W) => {
      Qe(), c(typeof W == "number" ? W : Number(W) || oa);
    } }) : null,
    n === "pdf" && we ? /* @__PURE__ */ i.jsx(hn, { id: "export-print", label: u("export.print"), description: u("export.printHint"), checked: l, onChange: (W) => {
      Qe(), d(W.currentTarget.checked);
    } }) : null,
    /* @__PURE__ */ i.jsx(nt, { id: "export-name", label: u("export.fileName"), value: P, onChange: (W) => {
      Qe(), _(W.currentTarget.value);
    }, pattern: "[A-Za-z0-9_-]+", maxLength: 60, required: !0 }),
    $.length > 0 ? /* @__PURE__ */ i.jsx(Kt, { id: "export-warnings", role: "status", "aria-label": u("export.warningsLabel"), withBorder: !0, p: "sm", style: {
      backgroundColor: "var(--color-surface-subtle)",
      color: "var(--color-ink)",
      borderColor: "var(--color-line)",
      borderLeft: "3px solid var(--color-accent)"
    }, children: /* @__PURE__ */ i.jsxs(he, { gap: 6, children: [
      /* @__PURE__ */ i.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
        /* @__PURE__ */ i.jsx("i", { className: "ph ph-warning", "aria-hidden": "true", style: { color: "var(--color-accent)" } }),
        /* @__PURE__ */ i.jsx(J, { size: "sm", fw: 600, children: Ke("export.vectorFallbackHeading", $.length) })
      ] }),
      /* @__PURE__ */ i.jsx("ul", { style: { margin: 0, paddingLeft: "1.25rem", fontSize: "var(--text-sm)" }, children: $.map((W, be) => /* @__PURE__ */ i.jsx(
        "li",
        {
          "data-warning-code": "pdfVectorFallback",
          "data-warning-page": W.page ?? "",
          "data-warning-layer": W.layerId ?? "",
          "data-warning-project": W.project ?? "",
          children: rS(W)
        },
        `${W.page ?? ""}-${W.project ?? ""}-${W.layerId ?? ""}-${be}`
      )) })
    ] }) }) : null,
    F ? /* @__PURE__ */ i.jsx(J, { id: "export-error", role: "alert", c: "red", fw: 500, "data-error-code": F.code, children: F.text }) : null,
    /* @__PURE__ */ i.jsxs("div", { className: "export-footer", children: [
      /* @__PURE__ */ i.jsx(J, { id: "export-summary", "aria-live": "polite", size: "sm", fw: 500, children: Ko }),
      /* @__PURE__ */ i.jsxs(je, { justify: "flex-end", gap: "xs", children: [
        /* @__PURE__ */ i.jsxs(se, { id: "export-download", component: "a", href: X?.url ?? "#", download: X?.filename, hidden: !X, variant: "default", children: [
          /* @__PURE__ */ i.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
          " ",
          u("common.download")
        ] }),
        /* @__PURE__ */ i.jsx(se, { id: "export-cancel", type: "button", variant: "default", onClick: En, children: u("common.cancel") }),
        /* @__PURE__ */ i.jsxs(se, { id: "export-confirm", type: "submit", loading: M, disabled: Se, value: "default", children: [
          /* @__PURE__ */ i.jsx("i", { className: `ph ${M ? "ph-circle-notch" : "ph-export"}`, "aria-hidden": "true" }),
          " ",
          M ? u("export.rendering") : u("export.confirm", { format: Wr(n) })
        ] })
      ] })
    ] })
  ] }) }) }) });
}
function iS(e) {
  const t = nS("export-dialog-mount"), n = { current: null };
  return We("export", t, /* @__PURE__ */ i.jsx(aS, { host: e, controller: n })), { open: () => {
    n.current ? n.current() : queueMicrotask(() => n.current?.());
  } };
}
function qu(e, t, n) {
  const o = n * Math.PI / 180, r = Math.sin(o), s = Math.cos(o);
  return { x: e * s - t * r, y: e * r + t * s };
}
function qa(e) {
  const t = e.rotation * Math.PI / 180, n = Math.abs(Math.sin(t)), o = Math.abs(Math.cos(t)), r = e.width * o + e.height * n, s = e.width * n + e.height * o, a = e.x + e.width / 2, c = e.y + e.height / 2;
  return {
    x: a - r / 2,
    y: c - s / 2,
    width: r,
    height: s
  };
}
function gd(e) {
  if (e.length === 0) return { x: 0, y: 0, width: 0, height: 0 };
  const t = e.map(qa), n = Math.min(...t.map((a) => a.x)), o = Math.min(...t.map((a) => a.y)), r = Math.max(...t.map((a) => a.x + a.width)), s = Math.max(...t.map((a) => a.y + a.height));
  return { x: n, y: o, width: r - n, height: s - o };
}
function Lm(e, t) {
  const n = e.width ?? 0, o = e.height ?? 0;
  if (!(n > 0) || !(o > 0)) return { width: 300, height: 200 };
  const r = Math.min(t.width / n, t.height / o, 1);
  return {
    width: Math.max(1, Math.round(n * r)),
    height: Math.max(1, Math.round(o * r))
  };
}
function Dm(e, t, n, o = !1) {
  const r = n.width / (o ? t.width : Math.max(1, t.width)), s = n.height / (o ? t.height : Math.max(1, t.height)), a = n.x + (e.x + e.width / 2 - t.x) * r, c = n.y + (e.y + e.height / 2 - t.y) * s, l = o ? e.width * r : Math.max(1, e.width * r), d = o ? e.height * s : Math.max(1, e.height * s);
  return {
    x: a - l / 2,
    y: c - d / 2,
    width: l,
    height: d
  };
}
function jc(e) {
  const t = new DataView(new ArrayBuffer(8));
  return t.setFloat64(0, e), t.setBigUint64(0, t.getBigUint64(0) + 1n), t.getFloat64(0);
}
function cS(e, t, n, o, r, s, a = [e]) {
  if (![e.x, e.y, e.width, e.height, t, o, r].every(Number.isFinite)) return null;
  const c = n.includes("e") ? 1 : n.includes("w") ? -1 : 0, l = n.includes("s") ? 1 : n.includes("n") ? -1 : 0, d = qu(o, r, -t), f = c * d.x * (s.centre ? 2 : 1), p = l * d.y * (s.centre ? 2 : 1);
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
    s.ratio ? x = w = jc(x) : (A && (x = jc(x)), P && (w = jc(w)));
  }
  if (x === 1 && w === 1) return { ...e };
  const C = e.width * x, j = e.height * w, k = qu(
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
  const D = R.width / e.width, O = R.height / e.height;
  return a.some((E) => {
    const A = E.width * D, P = E.height * O;
    return !Number.isFinite(A) || !Number.isFinite(P) || A < Math.min(1, E.width) || P < Math.min(1, E.height);
  }) ? null : R;
}
function lS(e, t) {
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
function dS(e, t, n) {
  const o = (e.transform.rotation ?? 0) * Math.PI / 180, r = Math.cos(o), s = Math.sin(o), a = e.transform.flipHorizontal ? -1 : 1, c = e.transform.flipVertical ? -1 : 1, l = (n.width - t.width) / 2, d = (n.height - t.height) / 2, f = n.x - t.x, p = n.y - t.y;
  if (e.type === "text" || e.type === "group") {
    const k = r * a * l - s * c * d, R = s * a * l + r * c * d, D = e.type === "group" && (a < 0 || c < 0), O = [1, 0, 0, 1, f + (D ? 0 : l) - k, p + (D ? 0 : d) - R];
    return O.every(Number.isFinite) ? O : null;
  }
  const h = n.width / t.width, v = n.height / t.height, g = r * r * h + s * s * v, b = r * s * (h - v), x = s * s * h + r * r * v, w = t.x + t.width / 2, C = t.y + t.height / 2, j = [g, b, b, x, n.x + n.width / 2 - g * w - b * C, n.y + n.height / 2 - b * w - x * C];
  return j.every(Number.isFinite) ? j : null;
}
class $m {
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
function uS(e, t, n, o) {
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
const Sc = ["context.duplicate", "context.lock", "context.unlock", "context.bringForward", "context.sendBackward", "context.delete"];
function fS({ commands: e, protectedLayer: t }) {
  return Me(), /* @__PURE__ */ i.jsx("div", { role: "group", "aria-label": u("editor.selectionTools"), className: "selection-tools float-surface", children: e.map((n) => {
    const o = t && (n.key === "context.lock" || n.key === "context.unlock"), r = u(o ? "layers.protectedMark" : n.key);
    return /* @__PURE__ */ i.jsx(Ho, { label: r, openDelay: 350, withArrow: !0, children: /* @__PURE__ */ i.jsx(
      xn,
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
function pS(e, t, n) {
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
      const d = c.filter((f) => f.kind === "item" && Sc.includes(f.key));
      d.sort((f, p) => Sc.indexOf(f.key) - Sc.indexOf(p.key)), a = We("selection-tools", e, /* @__PURE__ */ i.jsx(fS, { commands: d, protectedLayer: l })), o || (o = requestAnimationFrame(r));
    }
  };
}
const hS = 0.1, mS = 8, gS = [0.125, 0.1768, 0.25, 0.3536, 0.5, 0.7071, 1], vS = 2048, bS = 4096, yS = 32;
function Ua(e) {
  return Number.isFinite(e) ? Math.min(mS, Math.max(hS, e)) : 1;
}
function Om(e, t, n = vS) {
  const o = Math.max(e.width, e.height), r = gS, s = Number.isFinite(t) && t > 0 ? Math.min(1, t) : 1;
  let a = r.find((c) => c >= s - 1e-9) ?? 1;
  if (Number.isFinite(o) && o > 0 && o * a > n) {
    const c = r.filter((l) => o * l <= n);
    a = c.length > 0 ? c[c.length - 1] : Math.max(1e-4, Math.floor(n / o * 1e4) / 1e4);
  }
  return a;
}
function zm(e, t) {
  return Number.isFinite(t) && t > e * 1.001;
}
function Fm(e, t, n) {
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
function _m(e, t, n, o = 0, r = bS) {
  if (![e.width, e.height, t.x, t.y, t.width, t.height, n].every(Number.isFinite) || e.width <= 0 || e.height <= 0 || t.width <= 0 || t.height <= 0 || n <= 0) return null;
  let s = Math.fround(Math.min(n, yS));
  const a = Math.min(e.width, t.x + t.width) - Math.max(0, t.x), c = Math.min(e.height, t.y + t.height) - Math.max(0, t.y);
  if (a <= 0 || c <= 0) return null;
  const l = Math.max(a, c) * s;
  if (l > r - 2 && (s = Math.fround(s * ((r - 2) / l))), !(s > 0)) return null;
  const d = (b, x, w) => {
    const C = Math.floor(w * s + 1e-9);
    if (C < 1) return null;
    const j = Math.min(C, Math.max(0, Math.floor(b * s + 1e-9))), k = Math.min(C, Math.max(0, Math.ceil((b + x) * s - 1e-9)));
    if (k <= j) return null;
    const R = Math.max(0, Math.floor((r - (k - j)) / 2)), D = Math.max(0, Math.min(Math.round(o), R));
    return { from: Math.max(0, j - D), to: Math.min(C, k + D) };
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
function Bm(e, t, n, o = 0) {
  const r = Math.max(0, t.x), s = Math.max(0, t.y), a = Math.min(n.width, t.x + t.width), c = Math.min(n.height, t.y + t.height);
  return e.x <= r + o && e.y <= s + o && e.x + e.w >= a - o && e.y + e.h >= c - o;
}
function vd(e, t) {
  const n = e.width >= e.height, o = n ? e.width : e.height, r = Math.max(1, Math.round(o * t)), s = r / o;
  return {
    width: n ? r : e.width * s,
    height: n ? e.height * s : r,
    scale: s
  };
}
function Vm(e, t, n, o) {
  const r = Number.isFinite(o) && o > 0 ? o : 1, s = (d) => Math.floor(d * r + 1e-6) / r, a = (d, f, p, h) => {
    const v = Math.max(0, f - p - h), g = Math.max(0, v - Math.max(0, Math.min(n, v / 2))), b = d + p;
    return { before: Math.max(0, s(b + g) - b), after: s(g) };
  }, c = a(e.left, e.width, t.left, t.right), l = a(e.top, e.height, t.top, t.bottom);
  return { left: c.before, right: c.after, top: l.before, bottom: l.after };
}
function xS(e, t, n, o) {
  const r = (s, a, c, l, d) => {
    const f = s + l;
    return { min: Math.min(f, s + a - d - c), max: f };
  };
  return {
    left: r(e.left, e.width, t.width, n.left + o.left, n.right + o.right),
    top: r(e.top, e.height, t.height, n.top + o.top, n.bottom + o.bottom)
  };
}
function wS(e) {
  if (typeof e != "string") return !1;
  const t = /^v?(\d+)\.(\d+)\.(\d+)(?![\d.])/.exec(e.trim());
  if (!t) return !1;
  const [n, o, r] = [Number(t[1]), Number(t[2]), Number(t[3])];
  return n !== 1 ? n > 1 : o !== 16 ? o > 16 : r >= 1;
}
function jS(e) {
  const t = [137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82];
  if (e.length < 24 || t.some((o, r) => e[r] !== o)) return null;
  const n = (o) => (e[o] << 24 | e[o + 1] << 16 | e[o + 2] << 8 | e[o + 3]) >>> 0;
  return { width: n(16), height: n(20) };
}
function Uu(e, t) {
  return Math.abs(e.width - t.width) <= 1 && Math.abs(e.height - t.height) <= 1;
}
const SS = "Aa Bb 0123", Zo = /* @__PURE__ */ new Map(), Yc = /* @__PURE__ */ new WeakMap(), Xc = /* @__PURE__ */ new WeakSet();
function kS(e) {
  let t = Zo.get(e);
  if (!t && (t = di(e).catch((n) => {
    throw Zo.delete(e), n;
  }), Zo.set(e, t), Zo.size > 64)) {
    const n = Zo.keys().next().value;
    n && Zo.delete(n);
  }
  return t;
}
function Jc(e) {
  for (const t of e.querySelectorAll("img[data-font-specimen]")) {
    const n = Yc.get(t);
    n && URL.revokeObjectURL(n), Yc.delete(t), Xc.add(t), t.removeAttribute("src");
  }
}
function CS(e, t, n) {
  const o = window.document.createElement("span");
  o.className = "font-specimen";
  const r = window.document.createElement("img");
  r.className = "font-specimen-image", r.dataset.fontSpecimen = "", r.alt = "", r.setAttribute("aria-hidden", "true");
  const s = window.document.createElement("span");
  s.className = "font-specimen-status", s.hidden = !0, o.append(r, s), e.append(o), kS(t).then((a) => {
    if (!r.isConnected || Xc.has(r)) return;
    const c = URL.createObjectURL(a);
    Yc.set(r, c), r.src = c, s.hidden = !0;
  }).catch(() => {
    !r.isConnected || Xc.has(r) || (s.textContent = u(n), s.hidden = !1);
  });
}
function ES(e) {
  return e.find((t) => t.weight === 400 && t.style === "normal") ?? e.find((t) => t.style === "normal") ?? e[0] ?? null;
}
function Hm(e, t, n = SS) {
  CS(e, $c(t, n), "fonts.previewUnavailable");
}
function qm(e, t) {
  return t.filter((n) => n.family === e).sort((n, o) => n.weight - o.weight);
}
let NS = 0;
function PS({ host: e, value: t, disabled: n, label: o, onCommit: r }) {
  const s = m.useMemo(() => ({ initialFamily: t, initialDisabled: n }), []);
  return m.useEffect(() => {
    s.setFamily?.(t), s.setDisabled?.(n);
  }, [s, t, n]), s.label = o, /* @__PURE__ */ i.jsx("span", { className: "font-selector", children: /* @__PURE__ */ i.jsx(Um, { host: e, actions: s, onCommit: r }) });
}
let TS = 0;
function RS(e, t) {
  const n = e.trim().toLowerCase();
  return n ? t.families.find((o) => o.toLowerCase() === n) ?? null : null;
}
function IS({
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
      return t && Hm(c, t), () => Jc(c);
  }, [t]), /* @__PURE__ */ i.jsx("li", { ref: a, id: r, "data-family": e, className: n ? "active" : void 0, "aria-selected": o, onMouseDown: s, children: /* @__PURE__ */ i.jsxs(Re.Option, { value: e, active: n, selected: o, children: [
    /* @__PURE__ */ i.jsx("span", { className: "font-selector-family", children: e }),
    /* @__PURE__ */ i.jsx(J, { component: "span", size: "xs", c: "dimmed", className: "font-selector-faces", children: t ? `${t.style === "italic" ? u("fonts.styleItalic") : u("fonts.styleNormal")} ${ye(t.weight)}` : u("fonts.facesUnknown") }),
    !t && /* @__PURE__ */ i.jsx("span", { className: "font-specimen-status", children: u("fonts.previewUnavailable") })
  ] }) });
}
function Um({
  host: e,
  onCommit: t,
  actions: n
}) {
  Me();
  const [o, r] = m.useState(n.initialFamily), [s, a] = m.useState(!1), [c, l] = m.useState(n.initialDisabled), [d, f] = m.useState(-1), p = m.useRef(null), h = m.useRef(""), v = m.useMemo(() => `font-selector-options-${++TS}`, []), g = Zl({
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
    const A = RS(E, e.store());
    if (!A) {
      a(!0);
      return;
    }
    h.current = A, r(A), a(!1), t(A);
  }, [C, e, t]), R = m.useCallback(() => {
    r(p.current?.value ?? ""), a(!1), f(-1), g.openDropdown();
  }, [g]), D = m.useCallback((E) => {
    p.current = E, E && (E.onfocus = () => Dn.flushSync(() => R()), E.onblur = k, E.oninput = () => {
      Dn.flushSync(() => {
        r(E.value), a(!1), f(-1), g.openDropdown();
      });
    }, E.onkeydown = (A) => Dn.flushSync(() => O(A)));
  }, [n, k, R, O]);
  n.setFamily = (E) => {
    h.current = E, r(E), a(!1);
  }, n.setDisabled = (E) => {
    l(E), E && C();
  };
  function O(E) {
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
      Re,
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
          /* @__PURE__ */ i.jsx(Re.Target, { withKeyboardNavigation: !1, withAriaAttributes: !1, children: /* @__PURE__ */ i.jsx(
            nt,
            {
              ref: D,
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
            Re.Dropdown,
            {
              className: "font-selector-list",
              hidden: !g.dropdownOpened,
              "aria-labelledby": `${v}-heading`,
              children: [
                /* @__PURE__ */ i.jsx(J, { component: "p", size: "xs", fw: 700, c: "dimmed", id: `${v}-heading`, className: "font-selector-heading", "data-i18n": "fonts.selectorHeading", children: u("fonts.selectorHeading") }),
                /* @__PURE__ */ i.jsxs(Re.Options, { id: v, role: "listbox", children: [
                  w.map((E, A) => {
                    const P = qm(E, b.faces);
                    return /* @__PURE__ */ i.jsx(
                      IS,
                      {
                        id: `${v}-${A}`,
                        family: E,
                        face: ES(P),
                        active: A === d,
                        selected: A === d,
                        onMouseDown: (_) => {
                          _.preventDefault(), j(E);
                        }
                      },
                      E
                    );
                  }),
                  w.length === 0 && /* @__PURE__ */ i.jsx(Re.Empty, { className: "font-selector-none", children: /* @__PURE__ */ i.jsx(J, { component: "span", size: "xs", c: "dimmed", "data-i18n": "fonts.noFamilyMatches", children: u("fonts.noFamilyMatches") }) })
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
function MS(e, t) {
  const n = window.document.createElement("span");
  n.className = "font-selector";
  const o = {
    initialFamily: "",
    initialDisabled: !1
  }, r = We(
    `font-selector-${++NS}`,
    n,
    /* @__PURE__ */ i.jsx(Um, { host: e, onCommit: t, actions: o })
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
const Wu = "Aa Bb 0123";
function Gr(e) {
  if (e.length <= 1) return e[0] ?? "";
  const t = Or();
  return new Intl.ListFormat(t === "pseudo" ? "en" : t, {
    style: "long",
    type: "conjunction"
  }).format(e);
}
function Ku(e) {
  const t = e / 1048576;
  return t >= 10 ? `${ye(Math.round(t))} MB` : `${ye(Math.max(0.1, Math.round(t * 10) / 10))} MB`;
}
const Qo = /* @__PURE__ */ new Map();
function AS(e) {
  let t = Qo.get(e);
  if (!t && (t = di(e).catch((n) => {
    throw Qo.delete(e), n;
  }), Qo.set(e, t), Qo.size > 64)) {
    const n = Qo.keys().next().value;
    n && Qo.delete(n);
  }
  return t;
}
function Gu({
  url: e,
  unavailable: t,
  generation: n
}) {
  const [o, r] = m.useState(""), [s, a] = m.useState(!1);
  return m.useEffect(() => {
    let c = !0, l = "";
    return r(""), a(!1), AS(e).then((d) => {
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
function LS({ host: e, controller: t }) {
  const [n, o] = m.useState([]), [r, s] = m.useState([]), [a, c] = m.useState(Wu), [l, d] = m.useState(Wu), [f, p] = m.useState([]), [h, v] = m.useState(null), [g, b] = m.useState(null), [x, w] = m.useState(!1), [C, j] = m.useState(""), [k, R] = m.useState(!1), [D, O] = m.useState(0), [E, A] = m.useState(null), P = Me(), [_, F] = m.useState(!1), B = m.useRef(n), $ = m.useRef(null), V = m.useRef(null), I = m.useRef(void 0);
  B.current = n;
  const N = m.useCallback((G, ce) => {
    B.current = G, o(G), s(ce), e.fontsChanged({ families: G, faces: ce });
  }, [e]), M = m.useCallback(async () => {
    const G = await ob();
    N([...G.families], [...G.faces]);
  }, [N]);
  m.useLayoutEffect(() => (t.reload = M, t.focusInstall = () => $.current?.focus(), t.hasFamilies = () => B.current.length > 0, t.setVisible = F, () => {
    window.clearTimeout(I.current), t.reload = async () => {
    }, t.focusInstall = () => {
    }, t.hasFamilies = () => !1, t.setVisible = () => {
    };
  }), [t, M]);
  const T = m.useRef(null), z = m.useCallback(() => (T.current ??= Wf().then((G) => (v(G), G)).catch((G) => {
    throw T.current = null, G;
  }), T.current), []);
  m.useEffect(() => {
    z().catch(() => v(null));
  }, [z]);
  const H = m.useCallback(async () => {
    try {
      const G = await z(), ce = G.packs.default ?? [], pe = G.families.filter((me) => ce.includes(me.family)).reduce((me, ee) => me + ee.bytes, 0);
      j(ce.length ? u("fonts.defaultPackDescription", { names: Gr(ce), bytes: Ku(pe) }) : u("fonts.noDefaultPack")), R(!1);
    } catch (G) {
      j(G instanceof Ye ? u("fonts.packDescribeErrorCode", { error: G.message, code: G.code }) : u("fonts.packDescribeError")), R(!0);
    }
  }, [z]);
  m.useEffect(() => {
    n.length || H();
  }, [n.length, H, P]), m.useEffect(() => {
    if (!_ || g) return;
    let G = !0;
    return rb().then((ce) => {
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
        const G = await Xd("default");
        await M(), await L(), e.say(u("fonts.installedFamilies", { names: Gr(G.families) }));
      } finally {
        w(!1);
      }
    });
  }, [e, L, M]), X = x || h !== null && (h.packs.default ?? []).length === 0;
  if (m.useEffect(() => {
    sb({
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
        await Xd(G), await M(), await L(), e.say(u("fonts.installedNamedPack", { pack: G }));
      } finally {
        O((ce) => ce + 1);
      }
    });
  }, re = (G) => {
    const ce = [...G ?? []];
    V.current && (V.current.value = ""), ce.length && e.guard(u("fonts.importFont"), async () => {
      p([]);
      let pe = 0;
      const me = [];
      for (const K of ce)
        try {
          const U = await ib(K);
          pe += 1;
          const Y = [...new Set(U.imported.map((oe) => oe.family))];
          me.push(Y.length ? `${K.name} → ${Gr(Y)}` : u("fonts.importedFile", { file: K.name }));
        } catch (U) {
          me.push(U instanceof Ye ? `${K.name}: ${U.message} (${U.code})` : `${K.name}: ${String(U)}`);
        }
      p(me), await M(), pe && await L();
      const ee = ce.length - pe;
      pe ? e.say(Ke("fonts.importResult", pe, {
        refused: ee ? Ke("fonts.refusedCount", ee) : ""
      })) : e.say(u("fonts.noneImported", { refused: Ke("fonts.refusedCount", ee) }), "error");
    });
  }, ue = (G) => {
    window.confirm(u("fonts.confirmRemove", { family: G })) && e.guard(u("fonts.removeAction", { family: G }), async () => {
      p([]);
      const ce = await ab(G);
      p([Ke("fonts.removedFiles", ce.removed, { family: G })]), await M(), await L(), e.say(u("fonts.removedFromStore", { family: G }));
    });
  }, fe = (G) => {
    d(G), window.clearTimeout(I.current), I.current = window.setTimeout(() => {
      const ce = G.trim();
      !ce || [...ce].some((pe) => /[\u0000-\u001f\u007f]/u.test(pe)) || c(ce);
    }, 180);
  }, Ee = h ? ["text", "display", "mono", ...Object.keys(h.packs).filter((G) => !["default", "text", "display", "mono"].includes(G)).sort()] : [], te = n.length === 0;
  return /* @__PURE__ */ i.jsxs(he, { gap: "md", "data-testid": "font-manager", children: [
    /* @__PURE__ */ i.jsx(ae, { id: "font-empty", "data-testid": "font-empty", hidden: !te, children: /* @__PURE__ */ i.jsxs(he, { gap: "sm", children: [
      /* @__PURE__ */ i.jsx(J, { component: "p", size: "sm", children: u("fonts.noneInstalled") }),
      /* @__PURE__ */ i.jsx(J, { component: "p", className: "font-install-copy", size: "sm", c: "dimmed", children: u("fonts.defaultPackCopy") }),
      /* @__PURE__ */ i.jsx(
        se,
        {
          id: "install-default",
          "data-testid": "install-default",
          ref: $,
          disabled: X,
          onClick: () => {
            q();
          },
          children: /* @__PURE__ */ i.jsxs(he, { gap: 2, children: [
            /* @__PURE__ */ i.jsx("span", { id: "install-default-label", children: x ? u("fonts.installingDefault") : u("fonts.installDefaultPack") }),
            /* @__PURE__ */ i.jsx(J, { id: "install-default-detail", component: "span", size: "xs", c: k ? "red" : void 0, children: C })
          ] })
        }
      )
    ] }) }),
    /* @__PURE__ */ i.jsx(
      nt,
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
      const ce = r.filter((ee) => ee.family === G), pe = ce.map(
        (ee) => `${ee.style === "italic" ? u("fonts.styleItalic") : u("fonts.styleNormal")} ${ye(ee.weight)}`
      ).join(", "), me = ce.find((ee) => ee.weight === 400 && ee.style === "normal") ?? ce.find((ee) => ee.style === "normal") ?? ce[0];
      return /* @__PURE__ */ i.jsxs("li", { className: "font-family", "data-family": G, children: [
        /* @__PURE__ */ i.jsxs(je, { className: "font-family-head", justify: "space-between", align: "flex-start", gap: "sm", wrap: "nowrap", children: [
          /* @__PURE__ */ i.jsxs("div", { className: "font-family-text", children: [
            /* @__PURE__ */ i.jsx("strong", { children: G }),
            /* @__PURE__ */ i.jsx("span", { className: "font-faces", children: Ke("fonts.faceCount", ce.length, { described: pe }) })
          ] }),
          /* @__PURE__ */ i.jsx(
            se,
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
        me ? /* @__PURE__ */ i.jsx(
          Gu,
          {
            url: $c(me, a),
            unavailable: "fonts.previewUnavailable",
            generation: D + P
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
        hidden: Ee.length === 0,
        value: E,
        onChange: A,
        keepMounted: !0,
        keepMountedMode: "display-none",
        children: /* @__PURE__ */ i.jsxs(Le.Item, { value: "packs", children: [
          /* @__PURE__ */ i.jsx(Le.Control, { children: u("fonts.morePacks") }),
          /* @__PURE__ */ i.jsx(Le.Panel, { children: /* @__PURE__ */ i.jsx(he, { id: "font-pack-options", "data-testid": "font-pack-options", className: "font-pack-options", gap: "sm", children: Ee.map((G) => {
            const ce = h?.packs[G] ?? [], pe = ce.filter((ee) => !n.includes(ee)), me = h?.families.filter((ee) => pe.includes(ee.family)).reduce((ee, K) => ee + K.bytes, 0) ?? 0;
            return /* @__PURE__ */ i.jsx(
              se,
              {
                "data-pack": G,
                "data-testid": `font-pack-${G}`,
                className: "font-pack-button",
                variant: "default",
                disabled: pe.length === 0,
                onClick: () => ne(G),
                children: /* @__PURE__ */ i.jsxs(he, { gap: "xs", align: "stretch", children: [
                  /* @__PURE__ */ i.jsx("strong", { children: u("fonts.namedPackTitle", { pack: G }) }),
                  /* @__PURE__ */ i.jsx(J, { component: "span", size: "xs", c: "dimmed", children: pe.length ? u("fonts.namedPackDownload", { names: Gr(ce), bytes: Ku(me) }) : u("fonts.namedPackInstalled", { names: Gr(ce) }) }),
                  /* @__PURE__ */ i.jsx(je, { gap: "xs", wrap: "wrap", className: "font-pack-samples", children: ce.map((ee) => {
                    const K = r.filter((oe) => oe.family === ee).find((oe) => oe.weight === 400 && oe.style === "normal") ?? r.find((oe) => oe.family === ee), U = g?.[ee], Y = K ? $c(K) : U ? `/catalogue-specimens/${U.src.replace(/^\.\//u, "")}` : null;
                    return /* @__PURE__ */ i.jsxs("span", { className: "font-pack-family", children: [
                      /* @__PURE__ */ i.jsx(J, { component: "span", size: "xs", fw: 700, className: "font-pack-family-name", children: ee }),
                      Y ? /* @__PURE__ */ i.jsx(
                        Gu,
                        {
                          url: Y,
                          unavailable: K ? "fonts.previewUnavailable" : "fonts.cataloguePreviewUnavailable",
                          generation: D + P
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
      se,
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
        onChange: (G) => re(G.currentTarget.files)
      }
    ),
    /* @__PURE__ */ i.jsx("div", { id: "font-feedback", "data-testid": "font-feedback", className: "font-feedback", "aria-live": "polite", children: f.map((G, ce) => /* @__PURE__ */ i.jsx("p", { children: G }, `${ce}-${G}`)) })
  ] });
}
function DS(e, t) {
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
  return We("font-manager", t, /* @__PURE__ */ i.jsx(LS, { host: e, controller: n })), n;
}
class $S {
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
const Wm = { size: "1080x1080", width: 1080, height: 1080, label: "common.square" }, Km = { size: "1920x1080", width: 1920, height: 1080, label: "common.landscape" }, Gm = { size: "2480x3508", width: 2480, height: 3508, label: "home.a4" }, Ym = { size: "1200x1800", width: 1200, height: 1800, label: "home.poster" }, OS = [
  { id: "square", label: "home.instagram", preset: Wm },
  { id: "slide", label: "home.slide", preset: Km },
  { id: "a4", label: "home.a4", preset: Gm },
  { id: "poster", label: "home.poster", preset: Ym },
  { id: "custom", label: "home.custom", preset: null }
], Yu = [
  Wm,
  Km,
  { size: "1080x1350", width: 1080, height: 1350, label: "common.portrait" },
  { size: "1080x1920", width: 1080, height: 1920, label: "common.story" },
  Gm,
  Ym
];
function zS({
  host: e,
  controller: t
}) {
  const [n, o] = m.useState(!1), [r, s] = m.useState(""), [a, c] = m.useState(1080), [l, d] = m.useState(1080), [f, p] = m.useState("#ffffff"), [h, v] = m.useState("1080x1080"), [g, b] = m.useState(!1);
  Me(), m.useEffect(() => (t.current = (w = Yu[0]) => {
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
    ft,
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
      }, children: /* @__PURE__ */ i.jsxs(he, { gap: "md", children: [
        /* @__PURE__ */ i.jsx(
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
        /* @__PURE__ */ i.jsxs(he, { gap: "xs", children: [
          /* @__PURE__ */ i.jsx(J, { fw: 600, children: u("canvas.label") }),
          /* @__PURE__ */ i.jsx($n, { id: "canvas-presets", cols: { base: 2, sm: 3 }, children: Yu.map((w) => /* @__PURE__ */ i.jsx(
            se,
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
            yr,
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
            yr,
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
            As,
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
          /* @__PURE__ */ i.jsx(se, { id: "new-project-cancel", type: "button", variant: "default", onClick: () => o(!1), children: u("common.cancel") }),
          /* @__PURE__ */ i.jsx(se, { id: "create-project-confirm", type: "submit", loading: g, children: u("dialogs.createProject") })
        ] })
      ] }) })
    }
  );
}
function FS(e) {
  const t = document.getElementById("new-project-dialog-mount");
  if (!t) throw new Error("missing element #new-project-dialog-mount");
  const n = { current: null };
  return We("project-create", t, /* @__PURE__ */ i.jsx(zS, { host: e, controller: n })), { open: (o) => n.current?.(o) };
}
function _S({ controller: e }) {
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
    ft,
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
                nt,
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
              /* @__PURE__ */ i.jsxs(Po, { justify: "flex-end", gap: "sm", mt: "lg", children: [
                /* @__PURE__ */ i.jsx(se, { type: "button", variant: "default", onClick: f, children: u("common.cancel") }),
                /* @__PURE__ */ i.jsx(se, { id: "name-dialog-confirm", ref: d, type: "submit", children: t ? u(t.confirmKey) : u("common.save") })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function BS() {
  const e = window.document.createElement("div");
  e.dataset.island = "name-prompt", window.document.body.append(e);
  const t = {};
  We("name-prompt", e, /* @__PURE__ */ i.jsx(_S, { controller: t }));
  const n = t.open;
  if (!n) throw new Error("Mantine name prompt failed to mount");
  return {
    request(o, r, s, a) {
      n({ titleKey: o, labelKey: r, confirmKey: s, submit: a });
    }
  };
}
const VS = {
  chart: "generated.kindChart",
  table: "generated.kindTable",
  qr: "generated.kindQr"
}, Xm = {
  bar: "generated.typeBar",
  column: "generated.typeColumn",
  line: "generated.typeLine",
  area: "generated.typeArea",
  pie: "generated.typePie",
  donut: "generated.typeDonut",
  scatter: "generated.typeScatter"
};
function Xu(e) {
  return e === "qr" ? "data" : "csv";
}
function HS({ controller: e }) {
  Me();
  const [t, n] = m.useState(null), [o, r] = m.useState(!1), [s, a] = m.useState("chart"), [c, l] = m.useState("csv"), [d, f] = m.useState("bar"), [p, h] = m.useState(""), [v, g] = m.useState(null), [b, x] = m.useState(""), [w, C] = m.useState(""), [j, k] = m.useState(null), [R, D] = m.useState(!1), O = m.useCallback(() => {
    r(!1), n(null), k(null), D(!1);
  }, []);
  e.open = (F) => {
    n(F), a(F.kind), l(F.mode === "replace" ? "json" : Xu(F.kind)), f("bar"), h(""), g(null), x(F.spec), C(""), k(null), D(!1), r(!0);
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
    const F = await v.text();
    return s === "chart" ? { csv: { kind: "chart", chartType: d, text: F, ...p.trim() ? { title: p.trim() } : {} } } : { csv: { kind: "table", text: F } };
  }, A = async (F) => {
    if (F.preventDefault(), !t || R) return;
    k(null);
    let B;
    try {
      B = await E();
    } catch ($) {
      k($ instanceof Error ? $.message : String($));
      return;
    }
    D(!0);
    try {
      await t.submit(B), O();
    } catch ($) {
      D(!1), k($ instanceof Error ? $.message : String($));
    }
  }, P = t?.mode === "replace", _ = s === "qr" ? [{ value: "data", label: u("generated.sourceData") }, { value: "json", label: u("generated.sourceJson") }] : [{ value: "csv", label: u("generated.sourceCsv") }, { value: "json", label: u("generated.sourceJson") }];
  return /* @__PURE__ */ i.jsx(
    ft,
    {
      id: "generated-dialog",
      "data-state": o ? "open" : "closed",
      opened: o,
      onClose: O,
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
      children: /* @__PURE__ */ i.jsx("form", { onSubmit: (F) => {
        A(F);
      }, children: /* @__PURE__ */ i.jsxs(he, { gap: "sm", children: [
        P ? null : /* @__PURE__ */ i.jsx(
          $o,
          {
            id: "generated-kind",
            fullWidth: !0,
            value: s,
            onChange: (F) => {
              const B = F;
              a(B), l(Xu(B)), k(null);
            },
            data: ["chart", "table", "qr"].map((F) => ({ value: F, label: u(VS[F]) }))
          }
        ),
        P ? null : /* @__PURE__ */ i.jsx(
          $o,
          {
            id: "generated-source",
            fullWidth: !0,
            size: "xs",
            value: c,
            onChange: (F) => {
              l(F), k(null);
            },
            data: _
          }
        ),
        c === "csv" ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
          /* @__PURE__ */ i.jsx(
            Ii,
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
              po,
              {
                id: "generated-chart-type",
                label: u("generated.chartType"),
                value: d,
                onChange: (F) => f(F.currentTarget.value),
                data: Kf.map((F) => ({ value: F, label: u(Xm[F]) }))
              }
            ),
            /* @__PURE__ */ i.jsx(
              nt,
              {
                id: "generated-title",
                label: u("generated.chartTitle"),
                value: p,
                onChange: (F) => h(F.currentTarget.value),
                maxLength: 200
              }
            )
          ] }) : null
        ] }) : null,
        c === "data" ? /* @__PURE__ */ i.jsx(
          nt,
          {
            id: "generated-qr-data",
            label: u("generated.qrData"),
            description: u("generated.qrDataHint"),
            value: w,
            onChange: (F) => C(F.currentTarget.value),
            autoComplete: "off"
          }
        ) : null,
        c === "json" ? /* @__PURE__ */ i.jsx(
          Do,
          {
            id: "generated-spec",
            label: u("generated.specJson"),
            description: u("generated.specJsonHint"),
            value: b,
            onChange: (F) => x(F.currentTarget.value),
            autosize: !0,
            minRows: 8,
            maxRows: 18,
            styles: { input: { fontFamily: "var(--mantine-font-family-monospace)", fontSize: "0.8rem" } }
          }
        ) : null,
        j ? /* @__PURE__ */ i.jsx(Is, { id: "generated-error", color: "red", variant: "light", children: j }) : null,
        /* @__PURE__ */ i.jsxs(Po, { justify: "flex-end", gap: "sm", mt: "sm", children: [
          /* @__PURE__ */ i.jsx(se, { type: "button", variant: "default", onClick: O, children: u("common.cancel") }),
          /* @__PURE__ */ i.jsx(se, { id: "generated-confirm", type: "submit", loading: R, children: u(P ? "generated.replaceConfirm" : "generated.insertConfirm") })
        ] })
      ] }) })
    }
  );
}
function qS() {
  const e = window.document.createElement("div");
  e.dataset.island = "generated-dialog", window.document.body.append(e);
  const t = {};
  We("generated-dialog", e, /* @__PURE__ */ i.jsx(HS, { controller: t }));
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
let Co, xr = { phase: "idle" };
const Zc = /* @__PURE__ */ new Set();
let ka = null;
const yn = {
  configure(e) {
    Co = e;
  },
  subscribe(e) {
    return Zc.add(e), () => {
      Zc.delete(e);
    };
  },
  snapshot: () => xr,
  busy: () => xr.phase !== "idle",
  status(e) {
    an({ status: e });
  },
  cancel() {
    ka?.abort();
  }
};
function an(e) {
  xr = { ...xr, ...e };
  for (const t of Zc) t();
}
function Jm(e) {
  switch (e instanceof Ye ? e.code : "") {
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
async function US() {
  if (!yn.busy()) {
    an({ phase: "checking", error: void 0, note: void 0 });
    try {
      const e = await ha("check");
      Co.status(e), an({ phase: "idle", note: e.newer ? void 0 : "updates.current" });
    } catch (e) {
      an({ phase: "idle", error: Jm(e) });
    }
  }
}
function Zm(e, t, n) {
  const o = t.studio?.restart;
  return !!o && e.requestId === o.requestId && t.current === (o.rolledBack ? e.current : e.target) && e.workspace === n.workspace && e.executable === n.executable && !n.tokenRequired;
}
async function WS(e) {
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
      if (Zm(e, o, r)) return !0;
    } catch {
    }
  }
  return !1;
}
async function KS() {
  const e = xr.status;
  if (yn.busy() || !e?.studio?.canInstall || !e.newer || !e.latest) return;
  if (Co.canSave && !Co.canSave()) {
    an({ phase: "idle", error: "updates.saveFailed", note: void 0 });
    return;
  }
  const t = [...crypto.getRandomValues(new Uint8Array(16))].map((r) => r.toString(16).padStart(2, "0")).join(""), n = new AbortController(), o = Co.failedWrites();
  ka = n, an({ phase: "downloading", error: void 0, note: void 0 });
  try {
    const r = await Ma(), s = { requestId: t, current: e.current, target: e.latest, workspace: r.workspace, executable: r.executable };
    if ((await ha("install", t, e.latest, n.signal)).phase !== "ready") throw new Error();
    n.signal.throwIfAborted(), ka = null, an({ phase: "saving" }), await Co.save(s, o), an({ phase: "restarting" });
    try {
      await ha("restart", t);
    } catch (c) {
      if (c instanceof Ye) throw c;
    }
    if (an({ phase: "reconnecting" }), await WS(s)) {
      window.location.reload();
      return;
    }
    an({ phase: "idle", error: "updates.reconnectFailed" });
  } catch (r) {
    await ha("cancel", t).catch(() => {
    }), Co.discard();
    const s = n.signal.aborted;
    an({
      phase: "idle",
      error: s ? void 0 : xr.phase === "saving" ? "updates.saveFailed" : Jm(r),
      note: s ? "updates.cancelled" : void 0
    });
  } finally {
    ka = null;
  }
}
function GS(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function YS({ controller: e }) {
  const { status: t, phase: n, error: o, note: r } = m.useSyncExternalStore(yn.subscribe, yn.snapshot), s = t?.studio, a = n !== "idle", { colorScheme: c, setColorScheme: l } = sx(), [d, f] = m.useState(!1), [p, h] = m.useState("settings-agents");
  Me();
  const v = m.useRef(null), g = m.useRef(null), b = m.useRef(null);
  function x(j = "settings-agents", k) {
    h(j), k && (v.current && (v.current.checked = k.follow), g.current && (g.current.value = k.language)), f(!0);
  }
  function w() {
    yn.busy() || f(!1);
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
  return /* @__PURE__ */ i.jsx(ft, { ref: b, id: "settings-dialog", "data-state": d ? "open" : "closed", opened: d, onClose: w, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, keepMountedMode: "display-none", children: /* @__PURE__ */ i.jsx("form", { id: "settings-form", onSubmit: C, children: /* @__PURE__ */ i.jsxs(he, { gap: "md", children: [
    /* @__PURE__ */ i.jsxs(je, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: u("settings.preferences") }),
        /* @__PURE__ */ i.jsx(J, { component: "h2", fw: 700, children: u("settings.openButton") })
      ] }),
      /* @__PURE__ */ i.jsx(se, { id: "settings-close", type: "submit", value: "cancel", variant: "subtle", disabled: a, title: u("common.close"), "aria-label": u("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ i.jsxs(Le, { value: p, onChange: (j) => {
      a || h(j);
    }, variant: "separated", keepMounted: !0, keepMountedMode: "display-none", children: [
      /* @__PURE__ */ i.jsxs(Le.Item, { id: "settings-agents", className: "settings-section", value: "settings-agents", children: [
        /* @__PURE__ */ i.jsx(Le.Control, { children: /* @__PURE__ */ i.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ i.jsx("i", { className: "ph ph-robot", "aria-hidden": "true" }),
          /* @__PURE__ */ i.jsxs(he, { gap: 0, children: [
            /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: u("settings.collaboration") }),
            /* @__PURE__ */ i.jsx(J, { id: "settings-agents-heading", fw: 600, children: u("settings.aiAgents") })
          ] })
        ] }) }),
        /* @__PURE__ */ i.jsx(Le.Panel, { children: /* @__PURE__ */ i.jsxs(he, { gap: "sm", children: [
          /* @__PURE__ */ i.jsx(se, { id: "agents", type: "button", leftSection: /* @__PURE__ */ i.jsx("i", { className: "ph ph-plugs-connected", "aria-hidden": "true" }), children: u("agents.dialogTitle") }),
          /* @__PURE__ */ i.jsx(hn, { id: "setting-follow", ref: v, defaultChecked: !0, label: u("agents.followChanges") }),
          /* @__PURE__ */ i.jsx(J, { size: "sm", c: "dimmed", children: u("agents.followHint") })
        ] }) })
      ] }),
      /* @__PURE__ */ i.jsxs(Le.Item, { id: "settings-document", className: "settings-section", value: "settings-document", children: [
        /* @__PURE__ */ i.jsx(Le.Control, { children: /* @__PURE__ */ i.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ i.jsx("i", { className: "ph ph-file", "aria-hidden": "true" }),
          /* @__PURE__ */ i.jsxs(he, { gap: 0, children: [
            /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: u("settings.project") }),
            /* @__PURE__ */ i.jsx(J, { id: "settings-document-heading", fw: 600, children: u("settings.projectActions") })
          ] })
        ] }) }),
        /* @__PURE__ */ i.jsx(Le.Panel, { children: /* @__PURE__ */ i.jsxs(he, { gap: "sm", children: [
          /* @__PURE__ */ i.jsx(se, { id: "rename-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ i.jsx("i", { className: "ph ph-pencil-simple", "aria-hidden": "true" }), children: u("projects.renameButton") }),
          /* @__PURE__ */ i.jsx(se, { id: "duplicate-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ i.jsx("i", { className: "ph ph-copy", "aria-hidden": "true" }), children: u("projects.duplicateButton") }),
          /* @__PURE__ */ i.jsx(se, { id: "reload", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ i.jsx("i", { className: "ph ph-arrows-clockwise", "aria-hidden": "true" }), children: u("projects.reloadButton") }),
          /* @__PURE__ */ i.jsx(se, { id: "delete-project", type: "button", color: "red", variant: "light", disabled: !0, leftSection: /* @__PURE__ */ i.jsx("i", { className: "ph ph-trash", "aria-hidden": "true" }), children: u("projects.deleteButton") })
        ] }) })
      ] }),
      /* @__PURE__ */ i.jsxs(Le.Item, { id: "settings-fonts", className: "settings-section", value: "settings-fonts", children: [
        /* @__PURE__ */ i.jsx(Le.Control, { children: /* @__PURE__ */ i.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ i.jsx("i", { className: "ph ph-text-aa", "aria-hidden": "true" }),
          /* @__PURE__ */ i.jsxs(he, { gap: 0, children: [
            /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: u("settings.workspace") }),
            /* @__PURE__ */ i.jsx(J, { id: "settings-fonts-heading", fw: 600, children: u("toolbar.fontsButton") })
          ] })
        ] }) }),
        /* @__PURE__ */ i.jsx(Le.Panel, { children: /* @__PURE__ */ i.jsxs(he, { gap: "sm", children: [
          /* @__PURE__ */ i.jsx(J, { className: "hint", size: "sm", c: "dimmed", children: u("fonts.settingsHint") }),
          /* @__PURE__ */ i.jsx(se, { id: "settings-fonts-open", type: "button", variant: "default", leftSection: /* @__PURE__ */ i.jsx("i", { className: "ph ph-arrow-square-out", "aria-hidden": "true" }), children: u("fonts.openTools") })
        ] }) })
      ] }),
      /* @__PURE__ */ i.jsxs(Le.Item, { id: "settings-application", className: "settings-section", value: "settings-application", children: [
        /* @__PURE__ */ i.jsx(Le.Control, { children: /* @__PURE__ */ i.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ i.jsx("i", { className: "ph ph-gear-six", "aria-hidden": "true" }),
          /* @__PURE__ */ i.jsxs(he, { gap: 0, children: [
            /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: u("settings.application") }),
            /* @__PURE__ */ i.jsx(J, { id: "settings-application-heading", fw: 600, children: u("settings.updatesControl") })
          ] })
        ] }) }),
        /* @__PURE__ */ i.jsx(Le.Panel, { children: /* @__PURE__ */ i.jsxs(he, { gap: "sm", children: [
          /* @__PURE__ */ i.jsx(po, { id: "setting-language", ref: g, label: /* @__PURE__ */ i.jsx("span", { "data-i18n": "settings.languageLabel", children: u("settings.languageLabel") }), defaultValue: "en", data: [
            { value: "en", label: u("settings.languageEnglish") },
            { value: "fr", label: u("settings.languageFrench") },
            { value: "de", label: u("settings.languageGerman") }
          ] }),
          /* @__PURE__ */ i.jsx(
            Xt.Wrapper,
            {
              id: "setting-appearance-wrapper",
              label: u("settings.appearance"),
              labelElement: "div",
              labelProps: { id: "setting-appearance-label" },
              children: /* @__PURE__ */ i.jsx(
                $o,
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
          /* @__PURE__ */ i.jsxs(he, { id: "setting-program", gap: 2, children: [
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
          /* @__PURE__ */ i.jsx(se, { id: "shutdown", type: "button", color: "red", variant: "light", hidden: !0, leftSection: /* @__PURE__ */ i.jsx("i", { className: "ph ph-power", "aria-hidden": "true" }), children: u("app.stop") })
        ] }) })
      ] }),
      /* @__PURE__ */ i.jsxs(Le.Item, { id: "settings-updates", className: "settings-section", value: "settings-updates", children: [
        /* @__PURE__ */ i.jsx(Le.Control, { children: /* @__PURE__ */ i.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ i.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
          /* @__PURE__ */ i.jsx(J, { fw: 600, children: u("updates.title") })
        ] }) }),
        /* @__PURE__ */ i.jsx(Le.Panel, { children: /* @__PURE__ */ i.jsxs(he, { gap: "sm", "aria-busy": a, children: [
          /* @__PURE__ */ i.jsxs(je, { gap: "lg", children: [
            /* @__PURE__ */ i.jsxs(he, { gap: 0, children: [
              /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: u("updates.installed") }),
              /* @__PURE__ */ i.jsx(J, { fw: 600, id: "update-installed", children: t?.current ?? "—" })
            ] }),
            /* @__PURE__ */ i.jsxs(he, { gap: 0, children: [
              /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: u("updates.available") }),
              /* @__PURE__ */ i.jsx(J, { fw: 600, id: "update-available", children: t?.latest ?? u("updates.unknown") })
            ] }),
            /* @__PURE__ */ i.jsxs(he, { gap: 0, children: [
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
              se,
              {
                id: "update-check-now",
                type: "button",
                variant: "default",
                disabled: !s || a,
                onClick: () => {
                  US();
                },
                children: u("updates.checkNow")
              }
            ),
            s?.canInstall && t?.newer && /* @__PURE__ */ i.jsx(
              se,
              {
                id: "update-restart",
                type: "button",
                disabled: a,
                onClick: () => {
                  KS();
                },
                children: u("updates.install")
              }
            ),
            n === "downloading" && /* @__PURE__ */ i.jsx(
              se,
              {
                type: "button",
                variant: "subtle",
                id: "update-cancel",
                onClick: yn.cancel,
                children: u("common.cancel")
              }
            )
          ] }),
          /* @__PURE__ */ i.jsxs(je, { gap: "xs", "aria-live": "polite", hidden: !a && !o && !r, children: [
            a && /* @__PURE__ */ i.jsx(vp, { size: "xs" }),
            /* @__PURE__ */ i.jsx(J, { id: "update-note", size: "sm", role: o ? "alert" : "status", c: o ? "red" : void 0, children: a ? u(`updates.phase.${n}`) : o ? u(o) : r ? u(r) : "" })
          ] }),
          /* @__PURE__ */ i.jsx(
            hn,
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
function XS() {
  const e = GS("settings-dialog-mount"), t = { current: null };
  return We("settings", e, /* @__PURE__ */ i.jsx(YS, { controller: t })), {
    open: (n, o) => t.current?.open(n, o),
    close: () => t.current?.close(),
    isOpen: () => t.current?.isOpen() ?? !1
  };
}
const or = ["margins", "bleed"], Wa = [
  "width",
  "height",
  ...or.flatMap((e) => cn.map((t) => `${e}.${t}`))
], Qc = () => ({ texts: {} }), Qm = (e, t) => JSON.stringify(e) === JSON.stringify(t);
function wr(e, t) {
  if (t === "width" || t === "height") return String(e[t]);
  const [n, o] = t.split(".");
  return cb(e[n])[o];
}
function jr(e, t, n) {
  return e.texts[n]?.text ?? wr(t, n);
}
function eg(e, t) {
  if (e.bad) return !1;
  const n = e.text.trim();
  return n === t || n !== "" && t !== "" && Number(n) === Number(t);
}
function Ju(e, t, n, o, r) {
  const s = wr(t, n), a = { text: o, base: e.texts[n]?.base ?? s, ...r ? { bad: r } : {} };
  eg(a, s) ? delete e.texts[n] : e.texts[n] = a;
}
function el(e, t, n, o) {
  const r = t.background ?? null;
  Qm(o ? null : n, r) ? delete e.background : e.background = { color: n, transparent: o, base: e.background ? e.background.base : r };
}
function tg(e, t) {
  for (const n of Wa) {
    const o = e.texts[n];
    o && eg(o, wr(t, n)) && delete e.texts[n];
  }
  e.background && el(e, t, e.background.color, e.background.transparent);
}
function kc(e) {
  return !e.background && e.badColor === void 0 && Object.keys(e.texts).length === 0;
}
function Ka(e) {
  return !!(e.texts.width || e.texts.height);
}
function JS(e, t, n) {
  const o = cn.map((r) => `${n}.${r}`);
  return {
    changed: o.some((r) => e.texts[r]),
    allEmpty: o.every((r) => !e.texts[r]?.bad && jr(e, t, r).trim() === "")
  };
}
function ZS(e, t, n) {
  const o = e.texts[n];
  if (n !== "width" && n !== "height" && !o?.bad && jr(e, t, n).trim() === "") {
    const a = JS(e, t, n.split(".")[0]);
    return a.changed && !a.allEmpty ? "side" : null;
  }
  if (!o) return null;
  const r = o.text.trim(), s = Number(r);
  return n === "width" || n === "height" ? o.bad || r === "" || !Number.isFinite(s) || s <= 0 ? "dimension" : null : o.bad || !Number.isFinite(s) || s < 0 ? "inset" : null;
}
function QS(e, t) {
  const n = Wa.filter((o) => {
    const r = e.texts[o];
    return r && r.base !== wr(t, o);
  });
  return e.background && !Qm(e.background.base, t.background ?? null) && n.push("background"), n;
}
function ia(e, t, n) {
  const o = cn.filter((r) => !e.texts[`${n}.${r}`]?.bad).map((r) => jr(e, t, `${n}.${r}`).trim());
  return o.every((r) => r === o[0]);
}
function ng(e, t) {
  const n = (s) => {
    if (!cn.some((l) => e.texts[`${s}.${l}`])) return {};
    const a = Object.fromEntries(cn.map((l) => [l, jr(e, t, `${s}.${l}`)])), c = lb(a);
    return { [s]: c && { ...t[s], ...c } };
  }, { width: o, height: r } = e.texts;
  return {
    op: "updateCanvas",
    ...o ? { width: Number(o.text) } : {},
    ...r ? { height: Number(r.text) } : {},
    ...Ka(e) ? { anchor: e.anchor ?? "top-left" } : {},
    ...e.background ? { background: e.background.transparent ? null : e.background.color } : {},
    ...n("margins"),
    ...n("bleed")
  };
}
function ek(e, t) {
  const n = ng(e, t);
  if (!("margins" in n) && !Ka(e)) return null;
  const o = "margins" in n ? n.margins : t.margins;
  if (!o) return null;
  const r = n.width ?? t.width, s = n.height ?? t.height, a = (o.left ?? 0) + (o.right ?? 0), c = (o.top ?? 0) + (o.bottom ?? 0);
  return a >= r ? { axis: "width", total: a, size: r } : c >= s ? { axis: "height", total: c, size: s } : null;
}
function tk(e, t) {
  return structuredClone({ ...e, ...t, texts: { ...e.texts, ...t?.texts } });
}
function nk(e, t) {
  const n = e ? structuredClone(e) : Qc();
  return tg(n, t), n;
}
function Zu(e) {
  const t = e && typeof e == "object" ? e.texts : null;
  return typeof t == "object" && t !== null;
}
const ps = "assemblash-restart-v1";
function ok(e) {
  const t = JSON.stringify(e);
  if (sessionStorage.setItem(ps, t), sessionStorage.getItem(ps) !== t) throw new Error("could not save the view");
}
function rk() {
  const e = `${ps}.probe`;
  try {
    sessionStorage.setItem(e, "1");
    const t = sessionStorage.getItem(e) === "1";
    return sessionStorage.removeItem(e), t;
  } catch {
    return !1;
  }
}
function og() {
  try {
    sessionStorage.removeItem(ps);
  } catch {
  }
}
async function sk() {
  try {
    const e = sessionStorage.getItem(ps);
    if (!e) return null;
    const t = JSON.parse(e);
    if (!t.identity || !Array.isArray(t.tabs) || !Array.isArray(t.runs)) return null;
    const [n, o] = await Promise.all([Gf(), Ma()]);
    if (!Zm(t.identity, n, o)) return null;
    for (const s of t.tabs)
      if (!Array.isArray(s.selection) || !s.selection.every((a) => typeof a == "string") || typeof s.layerQuery != "string" || !["history", "properties", "activity", "layers"].includes(s.activeDock) || s.pageCanvases !== void 0 && !(Array.isArray(s.pageCanvases) && s.pageCanvases.every(Array.isArray)) || s.pan && (!Number.isFinite(s.pan.x) || !Number.isFinite(s.pan.y)) || s.zoom !== null && !Number.isFinite(s.zoom) || s.template && (!Array.isArray(s.template.batch) || !Array.isArray(s.template.values) || !s.template.values.every((a) => Array.isArray(a) && a.every((c) => typeof c == "string")))) return null;
    let r = !1;
    for (const s of t.tabs) {
      s.canvas && !Zu(s.canvas) && (delete s.canvas, r = !0);
      const a = s.pageCanvases?.filter(([, c]) => Zu(c));
      a && a.length !== s.pageCanvases.length && (s.pageCanvases = a, r = !0);
    }
    return { view: t, rolledBack: n.studio?.restart?.rolledBack ?? !1, canvasDropped: r };
  } catch {
    return null;
  }
}
function ak(e, t) {
  const n = new Set(t), o = e.filter((a) => !n.has(a)), r = e.findIndex((a) => n.has(a)), s = r < 0 ? o.length : e.slice(0, r).filter((a) => !n.has(a)).length;
  return [...o.slice(0, s), ...t, ...o.slice(s)];
}
const Sr = 64;
class ik {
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
    if (this.entries.length >= Sr) throw new RangeError(`at most ${Sr} tabs`);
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
function bd(e) {
  const t = { projects: [], active: null };
  if (!e || typeof e != "object" || Array.isArray(e)) return t;
  const n = e.projects;
  if (!Array.isArray(n)) return t;
  const o = [];
  for (const s of n)
    if (!(typeof s != "string" || s.length === 0 || o.includes(s)) && (o.push(s), o.length === Sr))
      break;
  const r = e.active;
  return {
    projects: o,
    active: typeof r == "string" && o.includes(r) ? r : o[0] ?? null
  };
}
function ck(e, t) {
  const n = t.trim().toLocaleLowerCase();
  return e.filter((o) => !n || o.toLocaleLowerCase().includes(n));
}
function lk(e, t, n = Sr) {
  if (e.length === 0) return { kind: "empty" };
  const o = e.filter((r) => !t.includes(r));
  return t.length + o.length > n ? { kind: "tooMany", count: e.length, max: n } : { kind: "open", pages: [...e], toOpen: o, order: ak(t, e) };
}
const Cc = {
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
function dk({ host: e, controller: t, boundary: n }) {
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
    const z = N ? M.projects.find((H) => H.id === N) : void 0;
    d(z?.name ?? z?.id ?? (M.projects.length ? u("projects.searchPlaceholder") : u("projects.none")));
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
  function D(N) {
    const M = { ...k.current, currentProject: N.id };
    k.current = M, r(M), d(N.name ?? N.id), c.current = "", a(""), w.current && (w.current.value = ""), w.current?.blur(), R(!1), e.openProject(N.id);
  }
  function O(N) {
    c.current = N, a(N), window.clearTimeout(j.current), j.current = window.setTimeout(() => e.search(N.trim()), 150);
  }
  function E(N) {
    c.current = "", a(""), w.current && (w.current.value = ""), w.current?.blur(), R(!1), e.openPageSet(N);
  }
  const A = ck(g, s), P = o.projects.length + A.length, _ = (N) => N < o.projects.length ? `project-option-${N}` : `page-set-option-${N - o.projects.length}`;
  function F(N) {
    if (f || R(!0), P === 0) return;
    const M = N > 0 ? 0 : P - 1, T = h < 0 ? M : Math.max(0, Math.min(P - 1, h + N));
    v(T), window.requestAnimationFrame(() => {
      document.getElementById(_(T))?.scrollIntoView({ block: "nearest" });
    });
  }
  const B = s.trim().toLocaleLowerCase(), $ = o.unreadable.filter((N) => !B || N.id.toLocaleLowerCase().includes(B)), V = o.projects.length === 0 && A.length === 0 && $.length === 0 ? o.query ? u("projects.noMatching") : u("projects.none") : "", I = f && h >= 0 && h < P ? _(h) : void 0;
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx("i", { className: "ph ph-magnifying-glass", "aria-hidden": "true" }),
    /* @__PURE__ */ i.jsx(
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
        "aria-activedescendant": I,
        role: "combobox",
        onChange: (N) => O(N.currentTarget.value),
        onFocus: () => R(!0),
        onKeyDown: (N) => {
          if (N.key === "ArrowDown" || N.key === "ArrowUp") {
            N.preventDefault(), F(N.key === "ArrowDown" ? 1 : -1);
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
          const z = o.projects[h], H = M.trim().toLocaleLowerCase(), q = o.projects.find(
            (X) => X.id.toLocaleLowerCase() === H || (X.name ?? X.id).toLocaleLowerCase() === H
          ) ?? z;
          q && (N.preventDefault(), D(q));
        }
      }
    ),
    /* @__PURE__ */ i.jsx(
      se,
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
            se,
            {
              id: `project-option-${M}`,
              className: `project-option${M === h ? " active" : ""}`,
              styles: Cc,
              type: "button",
              variant: "subtle",
              title: N.name ?? N.id,
              "data-project-id": N.id,
              role: "option",
              "aria-selected": N.id === o.currentProject,
              onClick: () => D(N),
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
          f && $.map((N) => /* @__PURE__ */ i.jsxs(
            se,
            {
              className: "project-option project-option-unreadable",
              styles: Cc,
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
            se,
            {
              id: `page-set-option-${M}`,
              className: `project-option page-set-option${o.projects.length + M === h ? " active" : ""}`,
              styles: Cc,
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
function uk(e, t) {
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
    /* @__PURE__ */ i.jsx(
      dk,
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
function fk(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Qu(e) {
  return e.kind ?? "text";
}
const pk = 384;
function hk({ host: e, projectController: t }) {
  const [n, o] = m.useState([]), [r, s] = m.useState(() => /* @__PURE__ */ new Map()), [a, c] = m.useState([]), [l, d] = m.useState(""), [f, p] = m.useState([]), [h, v] = m.useState(!1), [g, b] = m.useState(!1);
  Me();
  const [x, w] = m.useState(null), C = m.useRef([]), j = m.useRef(h);
  j.current = h;
  const k = m.useRef(null), R = m.useRef(null);
  function D() {
    for (const I of C.current) URL.revokeObjectURL(I);
    C.current = [];
  }
  function O() {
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
    D(), p([]);
    const M = N.previews;
    if (M && M.length === N.variants.length) {
      p(N.variants.map((z, H) => ({ variant: z, url: M[H] ?? "" })));
      return;
    }
    const T = await Promise.all(N.variants.map(async (z) => {
      const H = URL.createObjectURL(await La(Aa(I, z.name), z));
      return C.current.push(H), { variant: z, url: H };
    }));
    p(T);
  }
  async function P(I) {
    await e.guard(u("templates.downloadButton"), async () => {
      const N = e.project();
      if (!N) return;
      const M = URL.createObjectURL(await La(Aa(N, I.name), I)), T = document.createElement("a");
      T.href = M, T.download = `${I.name}.png`, T.click(), setTimeout(() => URL.revokeObjectURL(M), 1e3);
    });
  }
  async function _(I, N) {
    await e.guard(I, async () => {
      const M = e.project();
      if (!M) return;
      const T = await ub(M, N, 1, pk);
      await A(M, T), e.say(Ke("templates.renderedCount", T.variants.length, {
        what: I,
        version: ye(T.templateVersion)
      }));
    });
  }
  async function F(I = null) {
    const N = e.project();
    if (s(/* @__PURE__ */ new Map()), c([]), d(""), D(), p([]), !N) {
      o([]), j.current = !1, v(!1);
      return;
    }
    const M = await db(N), T = M.isTemplate ? M.slots : [];
    o(T), j.current = T.length > 0, v(T.length > 0);
    const z = /* @__PURE__ */ new Map();
    for (const H of T)
      Qu(H) === "color" && z.set(H.name, "#000000");
    if (I) {
      for (const [H, L] of I.values)
        T.some((q) => q.name === H) && z.set(H, L);
      c([...I.batch]), d(I.variantName);
    }
    s(z);
  }
  m.useLayoutEffect(() => {
    t.current = {
      projectChanged: F,
      draft: () => ({ values: new Map(r), batch: [...a], variantName: l }),
      setOpen: b,
      isVisible: () => j.current
    };
  }), m.useEffect(() => () => {
    t.current = null, D();
  }, [t]);
  async function B(I) {
    const N = I.currentTarget.files?.[0];
    I.currentTarget.value = "", N && await e.guard(u("templates.loadValues"), async () => {
      if (N.name.toLowerCase().endsWith(".csv")) {
        const z = e.project();
        if (!z) return;
        const H = await fb(z, await N.text());
        c(H), e.say(Ke("templates.loadedVariants", H.length, { file: N.name }));
        return;
      }
      const M = JSON.parse(await N.text());
      if (!Array.isArray(M)) throw new Error(u("templates.expectedArray"));
      const T = [];
      for (const z of M) {
        const H = z;
        if (typeof H.name != "string") throw new Error(u("templates.missingName"));
        const L = {};
        for (const [q, X] of Object.entries(H.values ?? {})) L[q] = String(X);
        T.push({ name: H.name, values: L });
      }
      c(T), e.say(Ke("templates.loadedVariants", T.length, { file: N.name }));
    });
  }
  async function $(I) {
    const N = I.currentTarget.files?.[0];
    I.currentTarget.value = "";
    const M = x;
    if (w(null), !N || !M) return;
    const T = e.project();
    T && await e.guard(u("templates.importImage"), async () => {
      const z = await ui(T, null, N);
      E(M, z.asset.id), await e.refresh(), s((H) => new Map(H)), e.say(u("templates.importedImage", { file: N.name, slot: M }));
    });
  }
  const V = e.document()?.assets ?? [];
  return /* @__PURE__ */ i.jsxs(he, { component: "section", id: "templates", className: g ? "templates open" : "templates", hidden: !h, gap: "md", "aria-label": u("templates.drawerLabel"), children: [
    /* @__PURE__ */ i.jsxs(je, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: u("templates.workspace") }),
        /* @__PURE__ */ i.jsx(J, { component: "h2", fw: 700, children: u("templates.buildVariants") })
      ] }),
      /* @__PURE__ */ i.jsx(se, { id: "templates-close", type: "button", variant: "subtle", title: u("templates.close"), "aria-label": u("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 18rem), 1fr))", gap: "var(--mantine-spacing-md)" }, children: [
      /* @__PURE__ */ i.jsxs(he, { gap: "sm", children: [
        /* @__PURE__ */ i.jsx(J, { component: "h3", fw: 600, children: u("templates.fillSlots") }),
        /* @__PURE__ */ i.jsx(he, { id: "slot-form", gap: "sm", children: n.map((I) => {
          const N = Qu(I), M = r.get(I.name) ?? (N === "color" ? "#000000" : "");
          return /* @__PURE__ */ i.jsxs(he, { gap: 4, "data-slot": I.name, children: [
            N === "image" ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
              /* @__PURE__ */ i.jsx(lr, { label: `${I.name}${I.required ? " *" : ""}`, title: I.description ?? void 0, "data-slot": I.name, value: r.get(I.name) ?? "", onChange: (T) => E(I.name, T ?? ""), data: [{ value: "", label: u(V.length ? "templates.leaveAsIs" : "templates.noImages") }, ...V.map((T) => ({ value: T.id, label: T.path }))] }),
              /* @__PURE__ */ i.jsx(se, { type: "button", size: "xs", variant: "default", onClick: () => {
                w(I.name), k.current?.click();
              }, children: u("templates.importButton") })
            ] }) : N === "color" ? /* @__PURE__ */ i.jsx(nt, { type: "color", label: `${I.name}${I.required ? " *" : ""}`, title: I.description ?? void 0, "data-slot": I.name, value: M, onChange: (T) => E(I.name, T.currentTarget.value) }) : /* @__PURE__ */ i.jsx(nt, { label: `${I.name}${I.required ? " *" : ""}`, title: I.description ?? void 0, "data-slot": I.name, value: M, onChange: (T) => E(I.name, T.currentTarget.value) }),
            I.description && /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: I.description })
          ] }, I.name);
        }) }),
        /* @__PURE__ */ i.jsx("input", { ref: k, id: "slot-image-file", type: "file", accept: "image/*,.svg", hidden: !0, onChange: (I) => {
          $(I);
        } }),
        /* @__PURE__ */ i.jsxs(je, { align: "end", wrap: "wrap", children: [
          /* @__PURE__ */ i.jsx(se, { id: "preview-variant", type: "button", onClick: () => {
            _(u("templates.preview"), [{ name: "preview", values: O() }]);
          }, children: u("templates.preview") }),
          /* @__PURE__ */ i.jsx(nt, { id: "variant-name", label: u("templates.variantName"), value: l, onChange: (I) => d(I.currentTarget.value) }),
          /* @__PURE__ */ i.jsx(se, { id: "add-variant", type: "button", variant: "default", onClick: () => {
            const I = l.trim();
            if (!I) {
              e.say(u("templates.variantNameRequired"), "error");
              return;
            }
            c((N) => [...N, { name: I, values: O() }]), d(""), e.say(u("templates.addedToBatch", { name: I }));
          }, children: u("templates.addToBatch") })
        ] })
      ] }),
      /* @__PURE__ */ i.jsxs(he, { gap: "sm", children: [
        /* @__PURE__ */ i.jsx(J, { component: "h3", fw: 600, children: u("templates.batch") }),
        /* @__PURE__ */ i.jsx(he, { component: "ol", id: "variant-rows", gap: "xs", m: 0, p: 0, children: a.map((I, N) => /* @__PURE__ */ i.jsx(Kt, { component: "li", withBorder: !0, p: "xs", children: /* @__PURE__ */ i.jsxs(je, { justify: "space-between", align: "flex-start", wrap: "nowrap", children: [
          /* @__PURE__ */ i.jsxs(he, { gap: 2, style: { minWidth: 0 }, children: [
            /* @__PURE__ */ i.jsx(J, { fw: 600, children: I.name }),
            /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: Object.entries(I.values).map(([M, T]) => `${M}=${T}`).join("  ") })
          ] }),
          /* @__PURE__ */ i.jsx(se, { type: "button", size: "xs", variant: "subtle", onClick: () => c((M) => M.filter((T, z) => z !== N)), children: u("templates.removeButton") })
        ] }) }, `${N}-${I.name}`)) }),
        /* @__PURE__ */ i.jsx("input", { ref: R, id: "values-file", type: "file", accept: "application/json,.json,text/csv,.csv", hidden: !0, onChange: (I) => {
          B(I);
        } }),
        /* @__PURE__ */ i.jsxs(je, { wrap: "wrap", children: [
          /* @__PURE__ */ i.jsx(se, { id: "load-values", type: "button", variant: "default", onClick: () => R.current?.click(), children: u("templates.loadJson") }),
          /* @__PURE__ */ i.jsx(se, { id: "render-batch", type: "button", disabled: !a.length, onClick: () => {
            _(u("templates.renderBatch"), a);
          }, children: a.length ? Ke("templates.renderVariants", a.length) : u("templates.renderBatch") }),
          /* @__PURE__ */ i.jsx(se, { id: "clear-batch", type: "button", variant: "default", disabled: !a.length, onClick: () => c([]), children: u("templates.clear") })
        ] })
      ] }),
      /* @__PURE__ */ i.jsxs(he, { gap: "sm", children: [
        /* @__PURE__ */ i.jsx(J, { component: "h3", fw: 600, children: u("templates.renderedVariants") }),
        /* @__PURE__ */ i.jsx("div", { id: "gallery", style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(12rem, 1fr))", gap: "var(--mantine-spacing-sm)" }, children: f.map(({ variant: I, url: N }) => /* @__PURE__ */ i.jsxs(Kt, { component: "figure", withBorder: !0, p: "sm", m: 0, children: [
          /* @__PURE__ */ i.jsx("img", { src: N, alt: u("templates.variantAlt", { name: I.name }), decoding: "async", style: { display: "block", width: "100%", height: "auto" } }),
          /* @__PURE__ */ i.jsxs(he, { component: "figcaption", gap: 4, mt: "sm", children: [
            /* @__PURE__ */ i.jsx(J, { component: "strong", children: I.name }),
            /* @__PURE__ */ i.jsx(J, { size: "xs", children: u("templates.bytesSize", { width: ye(I.width), height: ye(I.height), bytes: ye(I.bytes) }) }),
            /* @__PURE__ */ i.jsx(J, { component: "code", size: "xs", title: I.hash, children: I.hash.replace(/^sha256:/, "").slice(0, 12) }),
            /* @__PURE__ */ i.jsx(se, { type: "button", variant: "default", size: "xs", onClick: () => {
              P(I);
            }, children: u("templates.downloadButton") })
          ] })
        ] }, `${I.name}-${I.hash}`)) })
      ] })
    ] })
  ] });
}
function mk(e) {
  const t = fk("templates-mantine-mount"), n = { current: null };
  return We("templates", t, /* @__PURE__ */ i.jsx(hk, { host: e, projectController: n })), {
    projectChanged: async (o) => {
      await n.current?.projectChanged(o);
    },
    draft: () => n.current?.draft() ?? { values: /* @__PURE__ */ new Map(), batch: [], variantName: "" },
    setOpen: (o) => n.current?.setOpen(o),
    isVisible: () => n.current?.isVisible() ?? !1
  };
}
function ef(e, t) {
  return !!(e?.group && t?.group && e.group.set === t.group.set);
}
const Ec = "application/x-assemblash-tab";
function gk({ images: e, id: t, revision: n }) {
  const o = m.useRef(null);
  return m.useEffect(() => {
    if (n !== null && o.current)
      return e.watch(o.current, t, `${pb(t)}?view=tab`);
  }, [e, t, n]), /* @__PURE__ */ i.jsx("span", { className: "project-tab-thumb", "aria-hidden": "true", children: /* @__PURE__ */ i.jsx("img", { ref: o, alt: "", "data-tab-thumbnail": t, draggable: !1 }) });
}
function vk({ host: e, bind: t }) {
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
        const x = g.group, w = !!x && !ef(n[b - 1], g), C = !!x && !ef(g, n[b + 1]), j = x ? u("tabs.page", { page: x.page, count: x.count, set: x.set }) : "", k = [g.name, j, g.changed ? u("tabs.changed") : ""].filter(Boolean).join(" — ");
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
              R.dataTransfer.setData(Ec, g.id), R.dataTransfer.effectAllowed = "move";
            },
            onDragOver: (R) => {
              R.dataTransfer.types.includes(Ec) && (R.preventDefault(), R.dataTransfer.dropEffect = "move", s(v(R, b)));
            },
            onDrop: (R) => {
              const D = R.dataTransfer.getData(Ec);
              if (s(null), !D) return;
              R.preventDefault();
              const O = n.findIndex((A) => A.id === D);
              let E = v(R, b);
              O >= 0 && O < E && (E -= 1), e.move(D, E);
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
                    /* @__PURE__ */ i.jsx(gk, { id: g.id, revision: g.revision, images: e.images }),
                    /* @__PURE__ */ i.jsx("span", { className: "project-tab-name", children: g.name }),
                    j ? /* @__PURE__ */ i.jsx("span", { className: "sr-only", children: `, ${j}` }) : null,
                    g.changed ? /* @__PURE__ */ i.jsx("span", { className: "project-tab-marker", "data-tab-marker": g.id, role: "img", "aria-label": u("tabs.changed") }) : null
                  ]
                }
              ),
              /* @__PURE__ */ i.jsx(
                vi,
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
function bk(e, t) {
  let n = [], o = null;
  const r = (s) => {
    o = s, s(n);
  };
  return We("project-tabs", t, /* @__PURE__ */ i.jsx(vk, { host: e, bind: r })), {
    setTabs(s) {
      n = s, o?.(s);
    }
  };
}
const tl = (e) => e.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase();
function yk(e) {
  return e.map((t) => ({
    item: t,
    text: tl(t.label),
    extra: tl(`${t.group} ${t.keywords ?? ""}`)
  }));
}
function tf(e, t) {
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
function xk(e, t, n = 60) {
  const o = tl(t.trim()).split(/\s+/).filter(Boolean);
  if (!o.length) return e.slice(0, n).map((s) => s.item);
  const r = [];
  for (const { item: s, text: a, extra: c } of e) {
    let l = 0;
    for (const d of o)
      if (l += Math.min(tf(a, d), 4 + tf(c, d)), !Number.isFinite(l)) break;
    Number.isFinite(l) && r.push({ item: s, rank: l });
  }
  return r.sort((s, a) => s.rank - a.rank).slice(0, n).map((s) => s.item);
}
function wk(e) {
  return e === "canvas" ? u("shortcuts.canvasOnly") : e === "tabs" ? u("shortcuts.inTabs") : e === "tree" ? u("shortcuts.inTree") : e === "text" ? u("shortcuts.inText") : "";
}
function jk() {
  return /* @__PURE__ */ i.jsxs(he, { gap: "sm", id: "shortcut-list", children: [
    Yf.map(({ id: e, label: t, bindings: n }) => /* @__PURE__ */ i.jsxs(je, { gap: "xs", justify: "space-between", className: "shortcut-row", children: [
      /* @__PURE__ */ i.jsx(J, { size: "sm", children: u(t) }),
      /* @__PURE__ */ i.jsx(je, { gap: 4, children: n.map(({ keys: o, scope: r }) => /* @__PURE__ */ i.jsxs("span", { className: "shortcut-binding", children: [
        wk(r),
        " ",
        /* @__PURE__ */ i.jsx(os, { size: "sm", children: Jd(o) })
      ] }, o)) })
    ] }, e)),
    /* @__PURE__ */ i.jsx(J, { size: "sm", children: u("canvas.resizeHelp") }),
    /* @__PURE__ */ i.jsx(J, { size: "sm", children: u("properties.scrub") }),
    /* @__PURE__ */ i.jsxs(je, { justify: "space-between", children: [
      /* @__PURE__ */ i.jsx(J, { size: "sm", children: u("canvas.zoomLabel") }),
      /* @__PURE__ */ i.jsxs(os, { size: "sm", children: [
        Jd("Mod"),
        " + ",
        u("shortcuts.wheel")
      ] })
    ] })
  ] });
}
function Sk({ commands: e, choose: t }) {
  const [n, o] = m.useState(""), [r, s] = m.useState(0), a = m.useRef(null), c = m.useMemo(() => yk(e), [e]), l = m.useMemo(() => xk(c, n), [c, n]);
  return m.useLayoutEffect(() => {
    a.current?.children[r]?.scrollIntoView({ block: "nearest" });
  }, [r, l]), /* @__PURE__ */ i.jsxs(he, { gap: "sm", children: [
    /* @__PURE__ */ i.jsx(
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
          d.hint && /* @__PURE__ */ i.jsx(os, { size: "xs", children: d.hint })
        ]
      },
      d.id
    )) }),
    !l.length && /* @__PURE__ */ i.jsx(J, { role: "status", size: "sm", c: "dimmed", children: u("commands.empty") }),
    /* @__PURE__ */ i.jsxs(je, { gap: "xs", justify: "flex-end", children: [
      /* @__PURE__ */ i.jsx(os, { children: "↵" }),
      /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: u("commands.choose") }),
      /* @__PURE__ */ i.jsx(os, { children: "Esc" }),
      /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: u("common.close") })
    ] })
  ] });
}
function kk(e) {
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
      ft,
      {
        opened: r !== null,
        onClose: a,
        size: "lg",
        id: "command-dialog",
        transitionProps: { duration: 0 },
        title: u(r === "shortcuts" ? "shortcuts.title" : "commands.title"),
        closeButtonProps: { "aria-label": u("common.close") },
        children: r === "shortcuts" ? /* @__PURE__ */ i.jsx(jk, {}) : r && /* @__PURE__ */ i.jsx(Sk, { commands: r, choose: (c) => {
          a(), requestAnimationFrame(() => c.run());
        } })
      }
    );
  }
  return We("command-palette", e, /* @__PURE__ */ i.jsx(o, {})), {
    isOpen: () => t,
    open: (r) => n(r),
    shortcuts: () => n("shortcuts")
  };
}
const hs = (e) => /* @__PURE__ */ i.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" }), nf = {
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
function rg({ kind: e, operation: t }) {
  return e === "undone" ? u("activity.undone") : e === "redone" ? u("activity.redone") : e === "batchApplied" ? u("activity.batch") : t && Object.hasOwn(nf, t) ? u(nf[t]) : u("activity.changed");
}
function sg(e) {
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
function Ck() {
  Me();
  const e = Xf("agents");
  return e.length === 0 ? null : /* @__PURE__ */ i.jsxs("section", { className: "activity-presence", children: [
    /* @__PURE__ */ i.jsx("strong", { children: Ke("agents.connected", e.length) }),
    /* @__PURE__ */ i.jsx("ul", { children: e.map(({ name: t, tool: n }, o) => /* @__PURE__ */ i.jsxs("li", { children: [
      hs(n ? "pulse" : "robot"),
      /* @__PURE__ */ i.jsx("bdi", { title: t, children: t || u("activity.agent") }),
      n && /* @__PURE__ */ i.jsx("bdi", { className: "activity-tool", title: n, children: n })
    ] }, o)) })
  ] });
}
function ag(e) {
  const t = e === "pseudo" ? "en" : e;
  return {
    short: new Intl.DateTimeFormat(t, { timeStyle: "medium" }),
    full: new Intl.DateTimeFormat(t, { dateStyle: "medium", timeStyle: "medium" })
  };
}
const Ek = m.memo(function({ entry: t, workspace: n, dates: o, onAction: r }) {
  Me();
  const s = m.useId(), a = t.source === "cli" ? "cli" : t.actor.kind, c = sg(a), l = a === "human" && t.actor.detail === "reference UI" ? null : t.actor.detail, d = t.recordedAt ? new Date(t.recordedAt) : null, f = t.layerName || t.layerId, p = t.actor.kind === "agent" && (t.kind === "applied" || t.kind === "batchApplied"), h = f && u("activity.focus", { layer: f });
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
        /* @__PURE__ */ i.jsx("strong", { className: "activity-operation", children: rg(t) }),
        t.layerId && h && /* @__PURE__ */ i.jsx(
          se,
          {
            className: "activity-focus",
            type: "button",
            size: "compact-xs",
            color: "gray",
            variant: "subtle",
            title: t.canFocus ? h : u("activity.layerMissing"),
            "aria-label": h,
            disabled: !t.canFocus,
            leftSection: hs("crosshair"),
            onClick: () => {
              r?.(), Zd().focus(t);
            },
            children: /* @__PURE__ */ i.jsx("bdi", { children: f })
          }
        ),
        p && /* @__PURE__ */ i.jsxs("div", { className: "activity-revert", children: [
          /* @__PURE__ */ i.jsx(
            se,
            {
              className: "activity-undo",
              type: "button",
              size: "compact-xs",
              variant: "default",
              disabled: !t.canUndo,
              "aria-describedby": t.canUndo ? void 0 : s,
              leftSection: hs("arrow-counter-clockwise"),
              onClick: () => {
                r?.(), Zd().undo(t);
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
function ig({ scope: e, onAction: t }) {
  Me();
  const n = Xf(e), o = Or(), r = m.useMemo(() => ag(o), [o]);
  return /* @__PURE__ */ i.jsxs("div", { className: "activity-view", children: [
    /* @__PURE__ */ i.jsx(Ck, {}),
    n.length === 0 ? /* @__PURE__ */ i.jsxs("p", { className: "activity-empty", children: [
      hs("pulse"),
      u(e === "workspace" ? "activity.emptyWorkspace" : "activity.emptyProject")
    ] }) : /* @__PURE__ */ i.jsx("ol", { className: "activity-feed", "aria-label": u(e === "workspace" ? "activity.workspace" : "activity.tab"), children: n.map((s) => /* @__PURE__ */ i.jsx(
      Ek,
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
function Nk() {
  Me();
  const [e, t] = m.useState(!1), n = m.useCallback(() => t(!1), []);
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx(
      se,
      {
        id: "home-activity-toggle",
        type: "button",
        variant: "default",
        leftSection: hs("pulse"),
        "aria-haspopup": "dialog",
        "aria-expanded": e,
        onClick: () => t(!0),
        children: u("activity.tab")
      }
    ),
    /* @__PURE__ */ i.jsx(
      ft,
      {
        opened: e,
        onClose: n,
        title: u("activity.workspace"),
        closeButtonProps: { "aria-label": u("common.close") },
        size: "sm",
        centered: !0,
        children: e && /* @__PURE__ */ i.jsx("div", { id: "home-activity", children: /* @__PURE__ */ i.jsx(ig, { scope: "workspace", onAction: n }) })
      }
    )
  ] });
}
const co = (e) => /* @__PURE__ */ i.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" });
function ms(e) {
  return e.name ?? (e.type === "text" ? e.text : e.type) ?? e.type;
}
function Pk(e) {
  return e.type === "shape" ? { rect: "ph-square", ellipse: "ph-circle", line: "ph-line-segment", path: "ph-bezier-curve" }[kl(e) ?? ""] ?? "ph-shapes" : { text: "ph-text-t", image: "ph-image", svg: "ph-pen-nib", group: "ph-stack" }[e.type] ?? "ph-square";
}
function Tk({ layer: e, offset: t, source: n }) {
  const o = m.useRef(null), r = m.useRef(n);
  r.current = n;
  const s = n && hb(e) ? mb(e, n, t) : null, [a, c] = m.useState(!1), [l, d] = m.useState(() => s ? Qd(s) : null);
  return m.useEffect(() => {
    if (!o.current || typeof IntersectionObserver > "u") return;
    const f = new IntersectionObserver((p) => c(p.some((h) => h.isIntersecting)));
    return f.observe(o.current), () => f.disconnect();
  }, []), m.useEffect(() => {
    if (!s) {
      d(null);
      return;
    }
    const f = Qd(s);
    if (f) {
      d(f);
      return;
    }
    if (!a) return;
    const p = n.project;
    return gb(p, s, () => {
      const h = r.current;
      return h && h.project === p ? vb(e, h, t) : null;
    }, d);
  }, [s, a]), /* @__PURE__ */ i.jsxs(ae, { ref: o, className: "layer-icon", "data-thumbnail": l ? "" : void 0, children: [
    co(Pk(e)),
    l ? /* @__PURE__ */ i.jsx("img", { className: "layer-thumb", src: l, alt: "", draggable: !1 }) : null
  ] });
}
function ca({ name: e, label: t }) {
  return /* @__PURE__ */ i.jsx("span", { className: "layer-mark", role: "img", title: u(t), "aria-label": u(t), children: co(e) });
}
function Rk({ layer: e, finish: t }) {
  const n = m.useRef(null), o = m.useRef(!1);
  m.useEffect(() => {
    n.current?.focus(), n.current?.select();
  }, []);
  const r = (s) => {
    o.current || (o.current = !0, t(s ? n.current?.value.trim() ?? "" : null));
  };
  return /* @__PURE__ */ i.jsx(
    nt,
    {
      ref: n,
      size: "xs",
      autoFocus: !0,
      defaultValue: ms(e),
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
function Ik({ layer: e, depth: t, parent: n, offset: o, inheritedGuard: r, snapshot: s, commands: a, elementProps: c, renaming: l, startRename: d, finishRename: f, expanded: p, hasChildren: h, toggleExpanded: v }) {
  const [g, b] = m.useState(!1), [x, w] = m.useState(!1), C = m.useRef(null);
  m.useEffect(() => () => {
    C.current && clearTimeout(C.current.timer);
  }, []);
  const j = s.selectedIds.includes(e.id), k = !r && ls(e), R = r || !!Da(e), D = !r && !e.protected && !e.readOnly, O = (A, P) => {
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
        A.preventDefault(), O(A.clientX, A.clientY);
      },
      onPointerDown: (A) => {
        if (A.pointerType !== "touch" || !a.contextMenu) return;
        E();
        const P = A.clientX, _ = A.clientY;
        C.current = { x: P, y: _, fired: !1, timer: setTimeout(() => {
          C.current && (C.current.fired = !0), O(P, _);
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
        const _ = qe($e(s.document)), F = n ? _.find((V) => V.layer.id === n)?.layer : null, B = F?.type === "group" ? F.children ?? [] : $e(s.document), $ = Math.max(0, B.findIndex((V) => V.id === e.id) + 1);
        a.reorder(P, e.id, e.type === "group" ? { at: "in", parent: e.id } : n ? { at: "in", parent: n, index: $ } : { at: "root", index: $ });
      },
      children: /* @__PURE__ */ i.jsxs(je, { gap: 6, wrap: "nowrap", children: [
        h ? /* @__PURE__ */ i.jsx(
          xn,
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
            children: co(p ? "ph-caret-down" : "ph-caret-right")
          }
        ) : /* @__PURE__ */ i.jsx("span", { className: "layer-caret", "aria-hidden": "true" }),
        /* @__PURE__ */ i.jsx(Tk, { layer: e, offset: o, source: s.thumbnails ?? null }),
        /* @__PURE__ */ i.jsx(ae, { style: { flex: 1, minWidth: 0 }, children: l ? /* @__PURE__ */ i.jsx(Rk, { layer: e, finish: (A) => {
          f(), A !== null && A !== (e.name ?? "") && a.rename(e.id, A);
        } }) : /* @__PURE__ */ i.jsx(
          J,
          {
            component: "span",
            className: "name",
            size: "sm",
            truncate: !0,
            title: Da(e) ?? u("layers.renameHint"),
            onDoubleClick: (A) => {
              A.stopPropagation(), k && d();
            },
            children: ms(e)
          }
        ) }),
        /* @__PURE__ */ i.jsx("span", { className: "layer-slot", children: D ? /* @__PURE__ */ i.jsx(
          xn,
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
            children: co(e.locked ? "ph-lock" : "ph-lock-open")
          }
        ) : e.protected ? /* @__PURE__ */ i.jsx(ca, { name: "ph-shield-check", label: "layers.protectedMark" }) : e.readOnly ? /* @__PURE__ */ i.jsx(ca, { name: "ph-shield", label: "layers.readOnlyMark" }) : e.locked ? /* @__PURE__ */ i.jsx(ca, { name: "ph-lock", label: "layers.lockedMark" }) : null }),
        /* @__PURE__ */ i.jsx("span", { className: "layer-slot", children: k ? /* @__PURE__ */ i.jsx(
          xn,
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
            children: co(e.visible === !1 ? "ph-eye-slash" : "ph-eye")
          }
        ) : e.visible === !1 ? /* @__PURE__ */ i.jsx(ca, { name: "ph-eye-slash", label: "layers.hiddenMark" }) : null })
      ] })
    }
  );
}
function Mk({ snapshot: e, commands: t }) {
  Me();
  const [n, o] = m.useState(null), [r, s] = m.useState({}), a = e.document ? $e(e.document) : [], c = m.useMemo(() => {
    const p = e.query.trim().toLowerCase(), h = (b) => ms(b).toLowerCase().includes(p) || b.type === "group" && (b.children ?? []).some(h), v = (b, x) => {
      const w = b.transform;
      return x && !w.rotation && !w.flipHorizontal && !w.flipVertical ? { x: x.x + w.x, y: x.y + w.y } : null;
    }, g = (b, x, w, C) => [...b].reverse().filter((j) => !p || h(j)).map((j) => ({
      value: j.id,
      label: ms(j),
      layer: j,
      parent: x,
      guarded: w,
      offset: C,
      ...j.type === "group" ? { children: g(j.children ?? [], j.id, w || !ls(j), v(j, C)) } : {}
    }));
    return g(e.document ? $e(e.document) : [], null, !1, { x: 0, y: 0 });
  }, [e.document, e.query]), l = m.useMemo(() => {
    const p = /* @__PURE__ */ new Map(), h = (v) => {
      for (const g of v)
        p.set(g.value, g), g.children && h(g.children);
    };
    return h(c), p;
  }, [c]), d = m.useMemo(() => Object.fromEntries([...l.keys()].map((p) => [p, r[p] ?? !0])), [l, r]), f = jm({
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
    Ui,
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
        if (v && (p.key === "F2" && (p.preventDefault(), p.stopPropagation(), !v.guarded && ls(v.layer) && o(v.value)), (p.key === "Enter" || p.key === " ") && (p.preventDefault(), p.stopPropagation(), t.select(v.value, p.shiftKey || p.ctrlKey || p.metaKey)), p.key === "F10" && p.shiftKey)) {
          p.preventDefault(), p.stopPropagation(), e.selectedIds.includes(v.value) || t.select(v.value, !1);
          const g = (h.classList.contains("layer") ? h : h.querySelector(".layer")).getBoundingClientRect();
          t.contextMenu?.(v.value, g.left + 24, g.top + 24);
        }
      },
      renderNode: ({ node: p, level: h, elementProps: v, expanded: g, hasChildren: b }) => {
        const { layer: x, parent: w, guarded: C, offset: j } = p;
        return /* @__PURE__ */ i.jsx(
          Ik,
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
  ) : /* @__PURE__ */ i.jsx(ae, { component: "ul", id: "layers", role: "tree", "aria-label": u("layers.tab"), m: 0, p: 0, style: { listStyle: "none" }, children: /* @__PURE__ */ i.jsx(ae, { component: "li", className: `layers-empty${a.length ? " compact" : ""}`, p: "md", children: /* @__PURE__ */ i.jsxs(he, { gap: "xs", align: "center", children: [
    /* @__PURE__ */ i.jsx(ae, { children: co(a.length ? "ph-magnifying-glass" : "ph-stack-simple") }),
    /* @__PURE__ */ i.jsx(J, { fw: 600, children: u(a.length ? "layers.noMatching" : "layers.none") }),
    /* @__PURE__ */ i.jsx(J, { size: "sm", c: "dimmed", children: u(a.length ? "layers.trySearch" : "layers.emptyHint") })
  ] }) }) });
}
function Ak({ snapshot: e }) {
  Me();
  const t = [...e.history?.entries ?? []].reverse(), n = e.history?.position ?? 0, o = t.find((c) => c.position === n), r = Or(), s = m.useMemo(() => ag(r), [r]), a = new Map(e.document ? qe($e(e.document)).map(({ layer: c }) => [c.id, ms(c).slice(0, 100)]) : []);
  return /* @__PURE__ */ i.jsxs(ae, { component: "ol", id: "history", m: 0, children: [
    t.length === 0 ? /* @__PURE__ */ i.jsx(ae, { component: "li", className: "history-empty", children: /* @__PURE__ */ i.jsx(J, { size: "sm", c: "dimmed", children: u("history.empty") }) }) : null,
    t.map((c) => {
      const l = c.position > n, d = c === o, f = c.recordedAt ? new Date(c.recordedAt) : null, p = rg({ kind: c.kind, operation: c.operation?.op }), h = c.outcome, v = [.../* @__PURE__ */ new Set([...h?.created ?? [], ...h?.changed ?? [], ...h?.removed ?? []])], g = v.length === 1 ? a.get(v[0]) : null, b = g ? `${p} · ${g}` : p, x = c.actor.detail === "reference UI" ? null : c.actor.detail, w = [sg(c.actor.kind), x].filter(Boolean).join(" · ");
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
function Lk({ snapshot: e, commands: t }) {
  Me();
  const [n, o] = m.useState(e.dock ?? "properties");
  m.useEffect(() => {
    e.dock && o(e.dock);
  }, [e.dock]);
  const r = e.document ? qe($e(e.document)) : [], s = r.filter((d) => e.selectedIds.includes(d.layer.id)), a = s.length > 0 && s.every((d) => {
    if (!ls(d.layer)) return !1;
    let f = d.parent;
    for (; f; ) {
      const p = r.find((h) => h.layer.id === f);
      if (!p || !ls(p.layer)) return !1;
      f = p.parent;
    }
    return !0;
  }), c = a && s.length > 1, l = (d) => {
    (d === "properties" || d === "layers" || d === "history" || d === "activity") && (o(d), t.showDock(d));
  };
  return /* @__PURE__ */ i.jsxs(
    gt,
    {
      value: n,
      onChange: l,
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "structure-tabs",
      classNames: { root: "structure-tabs-root", list: "structure-tab-list", tab: "structure-tab", panel: "structure-tab-panel" },
      children: [
        /* @__PURE__ */ i.jsxs(gt.List, { "aria-label": u("structure.tabsLabel"), children: [
          /* @__PURE__ */ i.jsx(gt.Tab, { id: "properties-tab", value: "properties", children: u("properties.tab") }),
          /* @__PURE__ */ i.jsx(gt.Tab, { id: "layers-tab", value: "layers", children: u("layers.tab") }),
          /* @__PURE__ */ i.jsx(gt.Tab, { id: "history-tab", value: "history", children: u("history.tab") }),
          /* @__PURE__ */ i.jsx(gt.Tab, { id: "activity-tab", value: "activity", "aria-controls": "activity-view", children: u("activity.tab") })
        ] }),
        /* @__PURE__ */ i.jsx(gt.Panel, { value: "properties", id: "properties-panel", className: "dock-view", children: /* @__PURE__ */ i.jsx("div", { id: "advanced-inspector" }) }),
        /* @__PURE__ */ i.jsx(gt.Panel, { value: "layers", id: "layers-view", className: "dock-view", children: /* @__PURE__ */ i.jsxs(he, { className: "layers-content", gap: "xs", children: [
          /* @__PURE__ */ i.jsx(
            nt,
            {
              id: "layer-search",
              value: e.query,
              disabled: of(e.document),
              placeholder: u(of(e.document) ? "layers.noSearch" : "layers.searchPlaceholder"),
              "aria-label": u("layers.searchPlaceholder"),
              onChange: (d) => t.setQuery(d.currentTarget.value)
            }
          ),
          /* @__PURE__ */ i.jsx(Mk, { snapshot: e, commands: t }),
          /* @__PURE__ */ i.jsxs(je, { className: "structure-actions", gap: "xs", wrap: "nowrap", hidden: !a, children: [
            /* @__PURE__ */ i.jsx(
              se,
              {
                id: "group-layers",
                variant: "default",
                size: "xs",
                hidden: !c,
                disabled: !c,
                leftSection: co("ph-stack"),
                onClick: t.groupSelection,
                children: u("layers.groupButton")
              }
            ),
            /* @__PURE__ */ i.jsx(
              se,
              {
                id: "delete-layer",
                variant: "subtle",
                color: "red",
                size: "xs",
                hidden: !a,
                disabled: !a,
                leftSection: co("ph-trash"),
                onClick: t.deleteSelection,
                children: u("layers.deleteButton")
              }
            )
          ] })
        ] }) }),
        /* @__PURE__ */ i.jsx(gt.Panel, { value: "history", id: "history-view", className: "dock-view", children: /* @__PURE__ */ i.jsx(Ak, { snapshot: e }) }),
        /* @__PURE__ */ i.jsx(gt.Panel, { value: "activity", id: "activity-view", "aria-labelledby": "activity-tab", className: "dock-view", children: n === "activity" && /* @__PURE__ */ i.jsx(ig, { scope: "project" }) })
      ]
    }
  );
}
function of(e) {
  return !e || $e(e).length === 0;
}
function Dk(e, t, n) {
  let o = (a) => {
  };
  function r() {
    const [a, c] = m.useState(t);
    return m.useEffect(() => (o = (l) => c({ ...l }), () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ i.jsx(Lk, { snapshot: a, commands: n });
  }
  const s = We("structure", e, /* @__PURE__ */ i.jsx(r, {}));
  return { setSnapshot: (a) => o(a), destroy: s };
}
function cg(e) {
  return typeof e != "string" || !/^#[\da-f]{6}([\da-f]{2})?$/i.test(e) ? null : e.toLowerCase().replace(/^(#[\da-f]{6})ff$/, "$1");
}
function $k(e) {
  const t = /* @__PURE__ */ new Set(), n = (r) => {
    const s = cg(r);
    s && t.add(s);
  }, o = (r) => {
    if (typeof r == "string" && n(r), r && typeof r == "object" && "stops" in r && Array.isArray(r.stops))
      for (const s of r.stops) n(s?.color);
  };
  o(e.canvas.background);
  for (const { layer: r } of qe($e(e))) {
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
function Ok(e, t) {
  const n = cg(t);
  return n ? [n, ...e.filter((o) => o !== n)].slice(0, 8) : e;
}
let nl = [], Ga = null, lg = null;
function dg(e) {
  Ga !== e && (Ga = e, lg = null);
}
function zk({ choose: e }) {
  const t = lg ??= Ga ? $k(Ga) : [];
  return /* @__PURE__ */ i.jsx(kn.Autosize, { mah: 144, children: [["recent", nl], ["document", t]].map(([n, o]) => o.length > 0 && /* @__PURE__ */ i.jsxs(he, { gap: 4, mb: 4, "data-swatches": n, children: [
    /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: u(n === "recent" ? "paint.recent" : "paint.document") }),
    /* @__PURE__ */ i.jsx(je, { gap: 4, role: "group", "aria-label": u(n === "recent" ? "paint.recent" : "paint.document"), children: o.map((r) => /* @__PURE__ */ i.jsx(
      Vo,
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
const rf = /^#[\da-f]{6}(?:[\da-f]{2})?$/i;
function sf(e) {
  return typeof e == "string" ? e : JSON.stringify(e, null, 2);
}
function Ya(e) {
  return Array.isArray(e) ? `[${e.map(Ya).join(",")}]` : e && typeof e == "object" ? `{${Object.keys(e).sort().map(
    (t) => `${JSON.stringify(t)}:${Ya(e[t])}`
  ).join(",")}}` : JSON.stringify(e);
}
function af(e, t) {
  if (typeof e == "string" && typeof t == "string") {
    const n = (o) => {
      const r = /^#([\da-f]{6})([\da-f]{2})?$/i.exec(o);
      return r ? `${r[1].toLowerCase()}${(r[2] ?? "ff").toLowerCase()}` : o;
    };
    return n(e) === n(t);
  }
  return Ya(e) === Ya(t);
}
function ug({ id: e, label: t, value: n, className: o, compact: r = !1, disabled: s = !1, onCommit: a, badText: c, onBadText: l, clear: d }) {
  Me();
  const f = typeof n == "string" ? n : "#000000", [p, h] = m.useState(typeof n == "string" || c !== void 0 ? "solid" : "json"), [v, g] = m.useState(c ?? f), [b, x] = m.useState(sf(n)), [w, C] = m.useState(c !== void 0), [j, k] = m.useState(""), [R, D] = m.useState(!1), [O, E] = m.useState(!1), A = m.useRef(n);
  m.useEffect(() => {
    l?.(p === "solid" && !rf.test(v.trim()) ? v : void 0);
  }, [p, v]);
  function P($) {
    let V = $.trim();
    if (!rf.test(V)) {
      C(!0);
      return;
    }
    C(!1), typeof A.current == "string" && /^#[\da-f]{6}$/i.test(A.current) && /^#([\da-f]{6})ff$/i.test(V) && (V = V.slice(0, 7)), k(""), !af(A.current, V) && (nl = Ok(nl, V), A.current = V, a(V));
  }
  function _() {
    let $;
    try {
      $ = JSON.parse(b);
    } catch {
      k(u("paint.jsonSyntaxError"));
      return;
    }
    if (!$ || typeof $ != "object" || Array.isArray($) || !("kind" in $)) {
      k(u("paint.jsonObjectError"));
      return;
    }
    k("");
    const V = $;
    C(!1), !af(A.current, V) && (A.current = V, a(V));
  }
  const F = /* @__PURE__ */ i.jsxs(he, { gap: "xs", className: "paint-input", "data-paint-editor": e, "data-unapplied-paint": w || void 0, children: [
    /* @__PURE__ */ i.jsx(
      $o,
      {
        "aria-label": t,
        value: p,
        onChange: ($) => h($),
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
          As,
          {
            id: `${e}-solid`,
            classNames: o ? { input: o } : void 0,
            label: t,
            value: v,
            format: "hexa",
            fixOnBlur: !1,
            disabled: s,
            onChange: ($) => g($),
            onChangeEnd: P,
            onBlur: ($) => P($.currentTarget.value),
            "aria-label": t,
            "data-paint-solid": e,
            rightSection: /* @__PURE__ */ i.jsx(
              xn,
              {
                variant: "subtle",
                size: "sm",
                type: "button",
                disabled: s,
                "aria-expanded": O,
                "data-swatches-trigger": e,
                "aria-label": u("paint.swatches"),
                title: u("paint.swatches"),
                onClick: () => E(!O),
                children: /* @__PURE__ */ i.jsx("i", { className: "ph ph-swatches", "aria-hidden": "true" })
              }
            ),
            style: { flex: 1 }
          }
        ),
        d ? /* @__PURE__ */ i.jsx(
          se,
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
      O && !s && /* @__PURE__ */ i.jsx(zk, { choose: ($) => {
        g($), P($), E(!1);
      } })
    ] }) : /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
      /* @__PURE__ */ i.jsx(
        Do,
        {
          id: `${e}-json`,
          classNames: { input: o ? `${o} paint-json` : "paint-json" },
          label: t,
          value: b,
          onChange: ($) => {
            x($.currentTarget.value), C($.currentTarget.value !== sf(A.current));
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
          /* @__PURE__ */ i.jsx(se, { id: `${e}-apply-json`, type: "button", size: "xs", variant: "light", disabled: s, onClick: _, children: u("paint.applyJson") }),
          d ? /* @__PURE__ */ i.jsx(
            se,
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
  if (!r) return F;
  const B = typeof n == "string" ? { backgroundColor: n } : { background: "linear-gradient(135deg, var(--color-accent) 0 50%, var(--color-surface-subtle) 50% 100%)" };
  return /* @__PURE__ */ i.jsxs(
    zt,
    {
      id: e,
      opened: R,
      onChange: D,
      position: "bottom-start",
      offset: 6,
      width: "min(20rem, calc(100vw - 1rem))",
      withinPortal: !0,
      trapFocus: !0,
      returnFocus: !0,
      zIndex: 400,
      shadow: "md",
      children: [
        /* @__PURE__ */ i.jsx(zt.Target, { children: /* @__PURE__ */ i.jsx(
          xn,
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
            onClick: () => D(($) => !$),
            children: /* @__PURE__ */ i.jsx("span", { className: "paint-swatch", "aria-hidden": "true", style: B })
          }
        ) }),
        /* @__PURE__ */ i.jsx(zt.Dropdown, { className: "paint-popover", "data-paint-popover": e, children: F })
      ]
    }
  );
}
let Fk = 0;
function fg(e, t) {
  return We(`paint-${++Fk}`, e, /* @__PURE__ */ i.jsx(ug, { ...t }));
}
let pg = 0;
function Wi(e) {
  return JSON.stringify([e.project, e.document, e.layer]);
}
function hg(e) {
  const t = e.runs.every(rl) && e.runs.map((n) => n.text).join("") === e.text;
  return { capture: structuredClone(e), rows: e.runs.map((n) => ({ key: ++pg, raw: structuredClone(n), legacy: !t || !rl(n) })), error: "", pending: !1 };
}
function ol(e = "") {
  return { key: ++pg, raw: { text: e } };
}
function Ca(e) {
  return !e.legacy && !!e.raw && typeof e.raw == "object" && !Array.isArray(e.raw) && typeof e.raw.text == "string";
}
function rl(e) {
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
  return !(n != null && !_k(n));
}
function _k(e) {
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
function Bk(e, t, n) {
  const o = structuredClone(e);
  return n === void 0 ? delete o[t] : o[t] = structuredClone(n), o;
}
function rr(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Nc(e, t) {
  return Object.fromEntries(Object.entries(structuredClone(e)).filter(([n]) => !t.includes(n)));
}
function cf(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  for (const o of e) {
    if (!rr(o) || typeof o.offset != "number" || !Number.isFinite(o.offset)) continue;
    const r = o.offset;
    t.has(r) && n.add(r), t.set(r, o);
  }
  for (const o of n) t.delete(o);
  return t;
}
function Vk(e, t) {
  if (!rr(e) || !rr(t) || e.kind !== t.kind || !["linear", "radial"].includes(String(t.kind))) return structuredClone(t);
  const n = t.kind === "radial", o = {
    ...Nc(e, n ? ["kind", "center", "radius", "stops"] : ["kind", "angle", "stops"]),
    ...structuredClone(t)
  };
  if (Array.isArray(e.stops) && Array.isArray(t.stops)) {
    const r = cf(e.stops), s = cf(t.stops);
    o.stops = t.stops.map((a) => {
      if (!rr(a) || typeof a.offset != "number" || !s.has(a.offset)) return structuredClone(a);
      const c = r.get(a.offset);
      return { ...c ? Nc(c, ["offset", "color", "alpha"]) : {}, ...structuredClone(a) };
    });
  }
  if (n && rr(e.center)) {
    const r = Nc(e.center, ["x", "y"]);
    rr(t.center) ? o.center = { ...r, ...structuredClone(t.center) } : !Object.hasOwn(t, "center") && Object.keys(r).length && (o.center = { ...r, x: 0.5, y: 0.5 });
  }
  return o;
}
function sl(e) {
  return JSON.stringify(e.rows.map((t) => t.raw)) !== JSON.stringify(e.capture.runs);
}
function Hk(e) {
  if (!sl(e)) return null;
  const t = e.rows.map((o) => structuredClone(o.raw)), n = { op: "update", id: e.capture.layer, runs: t };
  if (t.length && e.rows.every(Ca) && t.every(rl)) {
    const o = t.map((r) => r.text).join("");
    o !== e.capture.text && Object.assign(n, { text: o });
  }
  return n;
}
function qk(e) {
  Me();
  const [, t] = m.useState(0), n = m.useRef(null), o = Wi(e.capture), r = e.drafts.get(o), s = e.disabled || !!r?.pending || !!r?.reconcile, a = () => t((g) => g + 1), c = (g) => requestAnimationFrame(() => {
    (n.current ?? [...document.querySelectorAll("[data-runs-editor]")].find((x) => x.dataset.runsIdentity === o))?.querySelector(g)?.focus();
  }), l = (g) => {
    e.drafts.set(o, g), a();
  }, d = () => {
    l(hg(e.capture)), c("#runs-add");
  }, f = (g, b, x) => {
    if (!r || s) return;
    const w = r.rows[g];
    Ca(w) && (w.raw = Bk(w.raw, b, x), r.error = "", l(r));
  };
  async function p() {
    if (!r || s || !sl(r)) return;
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
    const j = g[x], k = j != null, R = `run-${r.rows[b].key}-${x}`, D = `${u("runs.row", { number: b + 1 })}: ${u(w)}`;
    return /* @__PURE__ */ i.jsxs(he, { gap: 4, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ i.jsx(
        lr,
        {
          "aria-label": `${D}: ${u("runs.mode")}`,
          label: u(w),
          size: "xs",
          value: k ? "value" : "inherit",
          data: [{ value: "inherit", label: u("runs.inherit") }, { value: "value", label: u("runs.override") }],
          disabled: s,
          onChange: (O) => f(b, x, O === "inherit" ? void 0 : C)
        }
      ),
      x === "fontFamily" ? /* @__PURE__ */ i.jsx(PS, { host: e.fonts, label: D, value: String(k ? j : C), disabled: s || !k, onCommit: (O) => f(b, x, O) }) : x === "fontStyle" ? /* @__PURE__ */ i.jsx(
        lr,
        {
          id: R,
          "aria-label": D,
          size: "xs",
          value: String(k ? j : C),
          disabled: s || !k,
          data: [{ value: "normal", label: u("runs.normal") }, { value: "italic", label: u("runs.italic") }],
          onChange: (O) => f(b, x, O)
        }
      ) : /* @__PURE__ */ i.jsx(
        nt,
        {
          id: R,
          "aria-label": D,
          size: "xs",
          type: "number",
          value: String(k ? j : C),
          disabled: s || !k,
          onChange: (O) => {
            const E = O.currentTarget.value;
            f(b, x, E === "" ? "" : Number(E));
          }
        }
      )
    ] }, x);
  }
  return /* @__PURE__ */ i.jsx("div", { ref: n, className: "runs-editor", "data-runs-editor": !0, "data-runs-identity": o, onKeyDown: (g) => g.stopPropagation(), children: /* @__PURE__ */ i.jsxs(he, { gap: "xs", children: [
    /* @__PURE__ */ i.jsx(J, { fw: 600, children: u("runs.title") }),
    /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: u("runs.help") }),
    r ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
      r.capture.version !== e.capture.version && /* @__PURE__ */ i.jsx(J, { size: "xs", c: "orange", role: "status", children: u("runs.conflict") }),
      /* @__PURE__ */ i.jsx(vt, { "aria-label": u("runs.title"), style: { tableLayout: "fixed", width: "100%" }, children: /* @__PURE__ */ i.jsx(vt.Tbody, { children: r.rows.map((g, b) => /* @__PURE__ */ i.jsx(vt.Tr, { "data-run-row": g.key, children: /* @__PURE__ */ i.jsx(vt.Td, { style: { padding: "8px 0" }, children: /* @__PURE__ */ i.jsxs(he, { gap: "xs", children: [
        /* @__PURE__ */ i.jsxs(je, { justify: "space-between", gap: 4, children: [
          /* @__PURE__ */ i.jsx(J, { size: "sm", fw: 600, children: u("runs.row", { number: b + 1 }) }),
          /* @__PURE__ */ i.jsxs(je, { gap: 4, wrap: "wrap", children: [
            [[-1, "runs.up"], [1, "runs.down"]].map(([x, w]) => /* @__PURE__ */ i.jsx(
              se,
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
              se,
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
        Ca(g) ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
          /* @__PURE__ */ i.jsx(
            Do,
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
          /* @__PURE__ */ i.jsxs($n, { cols: 2, spacing: "xs", children: [
            v(g.raw, b, "fontFamily", "editor.fontFamily", e.layer.fontFamily),
            v(g.raw, b, "fontSize", "properties.fontSize", e.layer.fontSize),
            v(g.raw, b, "fontWeight", "properties.weight", e.layer.fontWeight ?? 400),
            v(g.raw, b, "fontStyle", "properties.style", e.layer.fontStyle ?? "normal"),
            v(g.raw, b, "letterSpacing", "properties.letterSpacing", e.layer.letterSpacing ?? 0)
          ] }),
          /* @__PURE__ */ i.jsx(
            lr,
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
            ug,
            {
              id: `run-${g.key}-paint`,
              label: `${u("properties.colour")}: ${b + 1}`,
              value: g.raw.color,
              disabled: s,
              onCommit: (x) => f(b, "color", Vk(r.rows[b].raw.color, x))
            },
            `${g.key}-${typeof g.raw.color}`
          )
        ] }) : /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
          /* @__PURE__ */ i.jsx(J, { size: "xs", c: "orange", children: u("runs.unsupported") }),
          /* @__PURE__ */ i.jsx(Do, { "aria-label": `${u("runs.raw")}: ${b + 1}`, value: JSON.stringify(g.raw, null, 2), readOnly: !0, autosize: !0, maxRows: 6 })
        ] })
      ] }) }) }, g.key)) }) }),
      /* @__PURE__ */ i.jsxs(je, { gap: "xs", children: [
        /* @__PURE__ */ i.jsx(se, { id: "runs-add", size: "xs", variant: "light", disabled: s, onClick: () => {
          const g = ol(r.rows.length === 0 && r.capture.runs.length === 0 ? r.capture.text : "");
          r.rows.push(g), l(r), c(`[data-run-row="${g.key}"] textarea`);
        }, children: u("runs.add") }),
        /* @__PURE__ */ i.jsx(se, { id: "runs-clear", size: "xs", variant: "light", disabled: s || !r.rows.length, onClick: () => {
          r.rows = [], l(r), c("#runs-add");
        }, children: u("runs.clear") }),
        r.rows.some((g) => !Ca(g)) && /* @__PURE__ */ i.jsx(se, { id: "runs-replace", size: "xs", variant: "light", disabled: s, onClick: () => {
          const g = ol(r.capture.text);
          r.rows = [g], l(r), c(`[data-run-row="${g.key}"] textarea`);
        }, children: u("runs.replace") })
      ] }),
      r.error && /* @__PURE__ */ i.jsx(J, { id: "runs-error", role: "alert", tabIndex: -1, size: "xs", c: "red", children: r.error }),
      (r.error || r.capture.version !== e.capture.version) && /* @__PURE__ */ i.jsx(se, { id: "runs-reload", size: "xs", variant: "light", disabled: r.pending, onClick: () => {
        h();
      }, children: u("runs.reload") }),
      /* @__PURE__ */ i.jsxs(je, { gap: "xs", children: [
        /* @__PURE__ */ i.jsx(se, { id: "runs-apply", size: "xs", disabled: s || !sl(r), loading: r.pending, onClick: () => {
          p();
        }, children: u("runs.apply") }),
        /* @__PURE__ */ i.jsx(se, { id: "runs-cancel", size: "xs", variant: "default", disabled: r.pending, onClick: () => {
          e.drafts.delete(o), a(), c("#runs-edit");
        }, children: u("runs.cancel") })
      ] })
    ] }) : /* @__PURE__ */ i.jsx(se, { id: "runs-edit", size: "xs", variant: "light", disabled: e.disabled, onClick: d, children: u("runs.edit") })
  ] }) });
}
let Uk = 0;
function Wk(e, t) {
  return We(`text-runs-${++Uk}`, e, /* @__PURE__ */ i.jsx(qk, { ...t }));
}
function Kk({ assets: e, value: t, disabled: n = !1, onChange: o, onUpload: r }) {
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
  return /* @__PURE__ */ i.jsxs(he, { gap: "xs", className: "canvas-image-input", children: [
    /* @__PURE__ */ i.jsx(
      po,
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
      po,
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
        Ii,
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
        se,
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
let Gk = 0;
function Yk(e, t) {
  return We(
    `canvas-image-${++Gk}`,
    e,
    /* @__PURE__ */ i.jsx(Kk, { ...t })
  );
}
const Xk = [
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
function Jk({ value: e, disabled: t, onChange: n }) {
  return Me(), /* @__PURE__ */ i.jsx(
    ho.Group,
    {
      id: "canvas-anchor-group",
      name: "canvas-anchor",
      value: e,
      onChange: (o) => n(o),
      children: /* @__PURE__ */ i.jsx($n, { cols: 3, className: "canvas-size-anchor-grid", children: Xk.map((o) => /* @__PURE__ */ i.jsx(
        ho,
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
function Zk(e, t, n, o) {
  let r = (c, l) => {
  };
  function s() {
    const [c, l] = m.useState(t), [d, f] = m.useState(n);
    return m.useEffect(() => (r = (p, h) => {
      l(p), f(h);
    }, () => {
      r = () => {
      };
    }), []), /* @__PURE__ */ i.jsx(Jk, { value: c, disabled: d, onChange: o });
  }
  const a = We("canvas-anchor-picker", e, /* @__PURE__ */ i.jsx(s, {}));
  return { setState: (c, l) => r(c, l), destroy: a };
}
function Qk(e, t, n, o) {
  const r = o.altKey ? 0.1 : o.shiftKey ? 10 : 1, s = e + Math.trunc(t / 3) * (n.step ?? 1) * r;
  return Math.max(n.min ?? -1 / 0, Math.min(n.max ?? 1 / 0, Number(s.toFixed(6))));
}
function eC(e, t, n, o, r) {
  const s = n.value, a = n.valueAsNumber;
  if (!Number.isFinite(a) || n.disabled || e.button !== 0 || !e.isPrimary) return () => {
  };
  e.preventDefault();
  const c = new AbortController(), l = { signal: c.signal }, d = (h) => {
    c.signal.aborted || (c.abort(), delete t.dataset.scrubbing, t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), !h || !n.isConnected || n.disabled || n.valueAsNumber === a ? n.value = s : r(n.value));
  }, f = () => d(!1), p = (h) => {
    if (h.pointerId !== e.pointerId) return;
    const v = h.clientX - e.clientX;
    n.value = Math.abs(v) < 3 ? s : String(Qk(a, v, o, h));
  };
  return t.dataset.scrubbing = "", t.setPointerCapture(e.pointerId), t.addEventListener("pointermove", p, l), t.addEventListener("pointerup", (h) => {
    h.pointerId === e.pointerId && (p(h), d(!0));
  }, l), t.addEventListener("lostpointercapture", f, l), t.addEventListener("pointercancel", f, l), window.addEventListener("blur", f, l), window.addEventListener("keydown", (h) => {
    h.key === "Escape" && (h.preventDefault(), h.stopImmediatePropagation(), f());
  }, { ...l, capture: !0 }), f;
}
const dr = (e) => typeof e == "function" ? e() : e;
function tC(e) {
  Me();
  const t = dr(e.label), n = e.title === void 0 ? void 0 : dr(e.title), o = m.useRef(e.value), r = m.useRef(null), s = m.useRef(null);
  m.useEffect(() => () => s.current?.(), []);
  const a = (l) => {
    l !== o.current && (o.current = l, e.onCommit(l));
  };
  if (e.options)
    return /* @__PURE__ */ i.jsx(
      po,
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
        data: e.options.map((l) => ({ value: l.value, label: dr(l.label) })),
        classNames: e.className ? { input: e.className } : void 0,
        onChange: (l) => a(l.currentTarget.value)
      }
    );
  if (e.type === "textarea")
    return /* @__PURE__ */ i.jsx(
      Do,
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
        !r.current || !e.scrub || (s.current?.(), s.current = eC(l.nativeEvent, l.currentTarget, r.current, e.scrub, a));
      },
      children: t
    }
  ) : t;
  return /* @__PURE__ */ i.jsx(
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
        l.nativeEvent.type === "change" && a(l.currentTarget.value);
      },
      onBlur: (l) => a(l.currentTarget.value),
      onKeyDown: (l) => {
        l.key === "Enter" && (l.preventDefault(), a(l.currentTarget.value));
      }
    }
  );
}
function nC(e) {
  Me();
  const t = dr(e.label), n = e.title === void 0 ? void 0 : dr(e.title), o = /* @__PURE__ */ i.jsx(
    se,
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
  return e.tooltip ? /* @__PURE__ */ i.jsx(Ho, { label: t, openDelay: 350, position: "bottom", withArrow: !0, children: o }) : o;
}
let yd = 0;
function oC(e) {
  Me();
  const [t, n] = m.useState(e.checked);
  return m.useEffect(() => {
    n(e.checked);
  }, [e.checked]), /* @__PURE__ */ i.jsx(
    hn,
    {
      id: e.id,
      label: dr(e.label),
      checked: t,
      disabled: e.disabled,
      classNames: e.className ? { input: e.className } : void 0,
      onChange: (o) => {
        n(o.currentTarget.checked), e.onChange(o.currentTarget.checked);
      }
    }
  );
}
function ss(e, t) {
  return We(`inspector-checkbox-${++yd}`, e, /* @__PURE__ */ i.jsx(oC, { ...t }));
}
function Ct(e, t) {
  return We(`inspector-field-${++yd}`, e, /* @__PURE__ */ i.jsx(tC, { ...t }));
}
function lt(e, t) {
  return We(`inspector-button-${++yd}`, e, /* @__PURE__ */ i.jsx(nC, { ...t }));
}
const lf = {
  brightness: "brightness(1.45)",
  contrast: "contrast(2)",
  saturation: "saturate(0.1)",
  blur: "blur(2px)",
  dropShadow: "drop-shadow(3px 4px 2px #172033aa)",
  hueRotate: "hue-rotate(135deg)",
  invert: "invert(1)",
  grain: "none"
};
function df({ blend: e = "normal", effect: t }) {
  return /* @__PURE__ */ i.jsxs("div", { "aria-hidden": "true", style: {
    width: "100%",
    height: 38,
    position: "relative",
    isolation: "isolate",
    borderRadius: 4,
    background: "linear-gradient(115deg,#273760 0%,#488bc5 52%,#c9e6d7 100%)",
    filter: t && t !== "dropShadow" ? lf[t] : void 0
  }, children: [
    /* @__PURE__ */ i.jsx("div", { style: {
      position: "absolute",
      inset: "10% 18%",
      borderRadius: "100% 20% 85% 20%",
      background: "linear-gradient(135deg,#ffd25c,#dc3952)",
      mixBlendMode: e,
      filter: t === "dropShadow" ? lf.dropShadow : void 0
    } }),
    t === "grain" && /* @__PURE__ */ i.jsx("div", { style: {
      position: "absolute",
      inset: 0,
      background: "radial-gradient(#fff9 15%, transparent 36%) 0 0/3px 3px, radial-gradient(#0008 12%, transparent 35%) 0 0/5px 5px"
    } })
  ] });
}
function rC(e) {
  Me();
  const [t, n] = m.useState(!1), o = u(e.kind === "blend" ? "blend.preview" : "effects.preview");
  return /* @__PURE__ */ i.jsxs(
    zt,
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
        /* @__PURE__ */ i.jsx(zt.Target, { children: /* @__PURE__ */ i.jsx(
          se,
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
        /* @__PURE__ */ i.jsx(zt.Dropdown, { "aria-label": o, children: /* @__PURE__ */ i.jsxs(kn.Autosize, { mah: "min(25rem, 65dvh)", children: [
          e.kind === "effects" && /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", mb: "xs", children: u("effects.sampleHint") }),
          /* @__PURE__ */ i.jsx($n, { cols: 3, spacing: 4, children: (e.kind === "blend" ? Jf : rs).map((r) => {
            const s = e.kind === "blend" ? u(`blend.${r}`) : u(`effects.${r}`);
            return /* @__PURE__ */ i.jsx(
              Kt,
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
                children: /* @__PURE__ */ i.jsxs(he, { gap: 4, children: [
                  e.kind === "blend" ? /* @__PURE__ */ i.jsx(df, { blend: r }) : /* @__PURE__ */ i.jsx(df, { effect: r }),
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
let sC = 0;
function mg(e, t) {
  const n = document.createElement("div");
  return e.append(n), We(`appearance-${++sC}`, n, /* @__PURE__ */ i.jsx(rC, { ...t }));
}
function aC({ state: e, onClose: t }) {
  return Me(), m.useEffect(() => {
    e.open && document.querySelector("#context-menu button[role=menuitem]:not(:disabled)")?.focus();
  }, [e.open, e.items]), /* @__PURE__ */ i.jsx(
    Kt,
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
      children: /* @__PURE__ */ i.jsx(he, { gap: 4, children: e.items.map((n, o) => n.kind === "separator" ? /* @__PURE__ */ i.jsx(Ri, { role: "separator" }, `separator-${o}`) : /* @__PURE__ */ i.jsx(
        se,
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
function iC(e) {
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
    }), []), /* @__PURE__ */ i.jsx(aC, { state: a, onClose: () => o({ ...n, open: !1 }) });
  }
  const s = We("context-menu", e, /* @__PURE__ */ i.jsx(r, {}));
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
const no = 200, gg = "assemblash-home-v1";
function cC() {
  try {
    const e = JSON.parse(localStorage.getItem(gg) ?? "null");
    return { sort: e?.sort === "name" ? "name" : "modified", templatesOnly: e?.templatesOnly === !0 };
  } catch {
    return { sort: "modified", templatesOnly: !1 };
  }
}
function xd(e) {
  return JSON.stringify([e.projects, e.unreadable]);
}
class lC {
  state = {
    visible: !1,
    ...cC(),
    query: "",
    limit: no,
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
    const n = t?.projects.some((o) => Oc(o) === null);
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
    if (this.scrollTop = 0, this.update({ ...t, limit: no }), t.sort !== void 0 || t.templatesOnly !== void 0) {
      const { sort: n, templatesOnly: o } = this.state;
      try {
        localStorage.setItem(gg, JSON.stringify({ sort: n, templatesOnly: o }));
      } catch {
      }
    }
    this.refresh();
  }
  showMore() {
    this.update({ limit: this.state.limit + no }), this.refresh();
  }
  /** Reuse the unfiltered workspace list for the default view. It has one
   * extra row so Show more does not require a separate count request. */
  async refresh(t, n = !1) {
    if (!this.state.visible || n && this.request) return;
    this.request?.abort();
    const o = new AbortController();
    this.request = o, n || this.update({ loading: !0, error: null });
    const { query: r, sort: s, templatesOnly: a, limit: c } = this.state, l = t && !r.trim() && s === "modified" && !a && (c === no || t.projects.length < no + 1);
    try {
      const d = l ? t : await fi(r.trim(), c + 1, {
        sort: s,
        templatesOnly: a,
        signal: o.signal
      });
      if (o.signal.aborted) return;
      const f = xd(d), p = d.projects.length > c;
      if (f === this.key && p === this.state.more && this.state.list?.projects.length === Math.min(c, d.projects.length)) {
        (this.state.loading || this.state.error) && this.update({ loading: !1, error: null });
        return;
      }
      this.key = f;
      const h = d.projects.length > 0 ? d.projects.some((v) => Oc(v) === null) : this.state.legacy;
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
class vg {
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
        const o = $a(t.source, n.signal).then((r) => {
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
const tt = (e) => /* @__PURE__ */ i.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" });
function dC(e) {
  return e ? e.consent === null ? u("home.ask") : e.consent === "off" ? u("home.off") : e.latest ? e.newer ? u("home.newer", { version: e.latest }) : u("home.current") : u("home.unchecked") : u("home.unavailable");
}
function uC({ host: e, first: t }) {
  Me();
  const { agents: n, update: o, fontCount: r, defaultPack: s } = bb(), a = (c) => c === null ? u("home.unavailable") : ye(c);
  return /* @__PURE__ */ i.jsxs("aside", { className: "home-workspace", "aria-labelledby": "home-workspace-title", children: [
    /* @__PURE__ */ i.jsx("h2", { id: "home-workspace-title", children: u("home.workspace") }),
    /* @__PURE__ */ i.jsxs("dl", { children: [
      /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsxs("dt", { children: [
          tt("robot"),
          u("home.agents")
        ] }),
        /* @__PURE__ */ i.jsx("dd", { id: "home-agents", children: a(n) })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsxs("dt", { children: [
          tt("text-aa"),
          u("home.families")
        ] }),
        /* @__PURE__ */ i.jsx("dd", { id: "home-fonts", children: a(r) })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsxs("dt", { children: [
          tt("arrows-clockwise"),
          u("home.updates")
        ] }),
        /* @__PURE__ */ i.jsx("dd", { id: "home-updates", children: dC(o) })
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "home-connect", children: [
      t && /* @__PURE__ */ i.jsx("p", { children: u("home.mcpHelp") }),
      /* @__PURE__ */ i.jsx(se, { id: "home-copy", type: "button", variant: "default", leftSection: tt("copy"), onClick: e.copyConfig, children: u("home.copy") }),
      /* @__PURE__ */ i.jsx(se, { id: "home-connect", type: "button", variant: "subtle", color: "gray", onClick: e.agents, children: u("home.connect") })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "home-font-actions", children: [
      r === 0 && s && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
        /* @__PURE__ */ i.jsx("p", { children: u("fonts.noneInstalled") }),
        /* @__PURE__ */ i.jsx(
          se,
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
        /* @__PURE__ */ i.jsx("small", { className: s.error ? "home-error" : "", children: s.description })
      ] }),
      /* @__PURE__ */ i.jsx(se, { id: "home-manage-fonts", type: "button", color: "gray", variant: "subtle", onClick: e.fonts, children: u("home.manageFonts") })
    ] })
  ] });
}
function fC({ host: e }) {
  return /* @__PURE__ */ i.jsxs("section", { className: "home-start", "aria-labelledby": "home-start-title", children: [
    /* @__PURE__ */ i.jsx("h2", { id: "home-start-title", children: u("home.quickStart") }),
    /* @__PURE__ */ i.jsx("div", { className: "home-presets", children: OS.map(({ id: t, preset: n, label: o }) => /* @__PURE__ */ i.jsxs(
      wn,
      {
        type: "button",
        className: "home-preset",
        "data-preset": t,
        onClick: () => e.create(n),
        children: [
          /* @__PURE__ */ i.jsx("span", { className: "home-format", "aria-hidden": "true", children: n ? /* @__PURE__ */ i.jsx("span", { style: { aspectRatio: `${n.width} / ${n.height}` } }) : tt("sliders-horizontal") }),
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
const pC = m.memo(function({ project: t, host: n, thumbnails: o, date: r, disambiguate: s }) {
  Me();
  const { id: a, width: c, height: l, layers: d, modifiedMs: f, version: p, documentId: h } = t, v = t.name || a, g = f == null ? null : new Date(f), b = s && v !== a ? `${v} (${a})` : v, x = m.useRef(null), [w, C] = m.useState(!1), [j, k] = m.useState(!1);
  m.useEffect(() => {
    w && k(!0);
  }, [w]);
  const [R, D] = m.useState(!1), O = u("home.actions", { name: b }), E = Oc(t);
  m.useLayoutEffect(() => {
    if (x.current && E) return o.watch(x.current, a, E);
  }, [o, E, a, h, p, f, c, l]);
  const A = () => n.duplicate(a, t.name ?? null), P = () => n.export(a), _ = () => n.open(a), F = () => n.remove(a, t.name ?? null), B = /* @__PURE__ */ i.jsx(
    xn,
    {
      type: "button",
      className: "home-menu",
      variant: "default",
      size: 30,
      title: O,
      "aria-label": O,
      "aria-haspopup": "menu",
      autoFocus: w,
      "aria-expanded": w ? void 0 : !1,
      onClick: w ? void 0 : () => C(!0),
      onKeyDown: ($) => {
        $.key === "ArrowDown" && !j && ($.preventDefault(), $.currentTarget.click());
      },
      children: tt("dots-three")
    }
  );
  return /* @__PURE__ */ i.jsxs(
    "article",
    {
      className: "home-card",
      "data-home-project": a,
      onPointerEnter: ($) => D($.pointerType === "mouse"),
      onPointerLeave: () => D(!1),
      children: [
        /* @__PURE__ */ i.jsxs(wn, { type: "button", className: "home-open", title: b, "aria-label": u("home.open", { name: b }), onClick: _, children: [
          /* @__PURE__ */ i.jsxs("span", { className: "home-preview", children: [
            tt("image-square"),
            /* @__PURE__ */ i.jsx("img", { ref: x, alt: "", decoding: "async" })
          ] }),
          /* @__PURE__ */ i.jsxs("span", { className: "home-caption", children: [
            /* @__PURE__ */ i.jsx("strong", { children: b }),
            /* @__PURE__ */ i.jsxs("span", { className: "home-meta", children: [
              c !== void 0 && l !== void 0 && /* @__PURE__ */ i.jsxs("span", { children: [
                ye(c),
                " × ",
                ye(l),
                " px"
              ] }),
              /* @__PURE__ */ i.jsx("span", { children: Ke("projects.layerCount", d) })
            ] }),
            g && Number.isFinite(g.valueOf()) && /* @__PURE__ */ i.jsx("time", { dateTime: g.toISOString(), children: r.format(g) })
          ] })
        ] }),
        R && /* @__PURE__ */ i.jsx("div", { className: "home-quick", children: /* @__PURE__ */ i.jsx(xn.Group, { "aria-label": O, children: [
          ["open", "folder-open", u("projects.openLabel"), _],
          ["duplicate", "copy", u("home.duplicate"), A],
          ["export", "export", u("export.openButton"), P],
          ["delete", "trash", u("common.delete"), F]
        ].map(([$, V, I, N]) => /* @__PURE__ */ i.jsx(
          xn,
          {
            "data-home-quick": $,
            type: "button",
            tabIndex: -1,
            title: I,
            "aria-label": I,
            variant: "default",
            size: 32,
            onClick: N,
            children: tt(V)
          },
          $
        )) }) }),
        t.isTemplate && /* @__PURE__ */ i.jsx(
          se,
          {
            className: "home-use-template",
            type: "button",
            size: "compact-xs",
            variant: "default",
            onClick: A,
            leftSection: tt("copy"),
            children: u("home.useTemplate")
          }
        ),
        /* @__PURE__ */ i.jsx("div", { className: "home-actions", children: w ? /* @__PURE__ */ i.jsxs(Pn, { position: "bottom-end", shadow: "md", opened: j, onChange: k, withinPortal: !0, returnFocus: !0, children: [
          /* @__PURE__ */ i.jsx(Pn.Target, { children: B }),
          /* @__PURE__ */ i.jsxs(Pn.Dropdown, { children: [
            /* @__PURE__ */ i.jsx(Pn.Item, { "data-home-action": "open", leftSection: tt("folder-open"), onClick: _, children: u("projects.openLabel") }),
            /* @__PURE__ */ i.jsx(Pn.Item, { "data-home-action": "duplicate", leftSection: tt("copy"), onClick: A, children: u("home.duplicate") }),
            /* @__PURE__ */ i.jsx(Pn.Item, { "data-home-action": "rename", leftSection: tt("pencil-simple"), onClick: () => n.rename(a, t.name ?? null), children: u("projects.rename") }),
            /* @__PURE__ */ i.jsx(Pn.Item, { "data-home-action": "export", leftSection: tt("export"), onClick: P, children: u("export.openButton") }),
            /* @__PURE__ */ i.jsx(Pn.Divider, {}),
            /* @__PURE__ */ i.jsx(Pn.Item, { "data-home-action": "delete", leftSection: tt("trash"), color: "red", onClick: F, children: u("common.delete") })
          ] })
        ] }) : B })
      ]
    }
  );
});
function hC({ model: e, host: t, thumbnails: n, root: o }) {
  Me();
  const r = m.useSyncExternalStore(e.subscribe, e.snapshot), { visible: s, query: a, sort: c, templatesOnly: l, list: d, more: f, loading: p, error: h, legacy: v } = r, g = m.useRef(!0), b = Or(), x = m.useMemo(() => new Intl.DateTimeFormat(
    b === "pseudo" ? "en" : b,
    { dateStyle: "medium", timeStyle: "short" }
  ), [b]), w = m.useMemo(() => {
    const R = /* @__PURE__ */ new Set(), D = /* @__PURE__ */ new Set();
    for (const O of d?.projects ?? []) {
      const E = O.name || O.id;
      R.has(E) && D.add(E), R.add(E);
    }
    return D;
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
        /* @__PURE__ */ i.jsx(Nk, {}),
        /* @__PURE__ */ i.jsx(
          se,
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
    /* @__PURE__ */ i.jsx(fC, { host: t }),
    /* @__PURE__ */ i.jsxs("div", { className: "home-columns", children: [
      /* @__PURE__ */ i.jsxs("section", { className: "home-gallery", "aria-labelledby": "home-projects-title", "aria-busy": p, children: [
        /* @__PURE__ */ i.jsxs("div", { className: "home-toolbar", children: [
          /* @__PURE__ */ i.jsx("h2", { id: "home-projects-title", children: u("home.projects") }),
          /* @__PURE__ */ i.jsx(
            nt,
            {
              id: "home-search",
              type: "search",
              autoComplete: "off",
              leftSection: tt("magnifying-glass"),
              placeholder: u("home.search"),
              "aria-label": u("home.search"),
              value: a,
              onChange: (R) => e.setQuery({ query: R.currentTarget.value })
            }
          ),
          !v && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsx(
              se,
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
            /* @__PURE__ */ i.jsx(
              po,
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
          /* @__PURE__ */ i.jsx(se, { type: "button", variant: "default", onClick: () => {
            e.refresh();
          }, children: u("home.retry") })
        ] }),
        C && /* @__PURE__ */ i.jsxs("div", { className: "home-message", children: [
          tt(k ? "magnifying-glass" : "folder-open"),
          /* @__PURE__ */ i.jsx("p", { children: k ? u("home.noResults") : u("home.empty") }),
          k && /* @__PURE__ */ i.jsx(
            se,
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
          d?.unreadable.map(({ id: R, reason: D }) => /* @__PURE__ */ i.jsxs("article", { className: "home-card home-unreadable", "data-home-unreadable": R, "aria-disabled": "true", children: [
            tt("warning-circle"),
            /* @__PURE__ */ i.jsx("strong", { children: R }),
            /* @__PURE__ */ i.jsx("span", { children: u("projects.unreadable") }),
            /* @__PURE__ */ i.jsx("small", { children: D })
          ] }, R)),
          d?.projects.map((R) => /* @__PURE__ */ i.jsx(
            pC,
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
          se,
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
      /* @__PURE__ */ i.jsx(uC, { host: t, first: j })
    ] })
  ] });
}
function mC(e) {
  We("studio-home", e.root, /* @__PURE__ */ i.jsx(hC, { ...e }));
}
function uf(e, t, n) {
  let o = -1, r = -1;
  for (const s of e) {
    if (s.y >= n) break;
    s.y + s.height <= t || (o < 0 && (o = s.index), r = s.index);
  }
  return o < 0 ? null : { first: o, last: r };
}
function gC(e, t) {
  if (!e.length) return null;
  const n = t.y, o = t.y + t.height, r = uf(e, n, o), s = (p) => {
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
  const c = e.length - 1, l = e.findIndex((p) => p.y >= o), d = r ? { first: Math.max(0, r.first - 1), last: Math.min(c, r.last + 1) } : l < 0 ? { first: c, last: c } : { first: Math.max(0, l - 1), last: l }, f = uf(e, n - t.height, o + t.height) ?? d;
  return {
    visible: a,
    near: d,
    mounted: { first: Math.min(d.first, f.first), last: Math.max(d.last, f.last) }
  };
}
function bg(e, t, n) {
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
function vC(e) {
  const { view: t, window: n, density: o } = e, r = e.zoom * o, s = t.y + t.height / 2, a = ({ slot: f }) => Math.max(0, f.y - s, s - f.y - f.height), c = (f, p) => p !== null && f.index >= p.first && f.index <= p.last, l = [...e.pages].sort((f, p) => a(f) - a(p) || f.slot.index - p.slot.index), d = [[], [], [], []];
  for (const f of l) {
    const { slot: p, shown: h } = f, v = c(p, n.visible);
    if (!v && !c(p, n.near)) continue;
    const g = Om(f, r), b = { pageId: f.pageId, scale: g, region: null, idle: !v && !e.moving }, x = h.current && h.scale !== null;
    if (e.moving) {
      h.scale === null && d[v ? 0 : 3].push(b);
      continue;
    }
    if (!v) {
      (!x || h.scale !== g) && d[3].push(b);
      continue;
    }
    if (x || d[0].push(b), e.regions && zm(g, r)) {
      const w = bg(f, p, t), C = w && _m(f, w, r, Math.round(e.margin * o));
      w && C && !h.sharp(C, w) && d[1].push({ pageId: f.pageId, scale: C.scale, region: C, idle: !1 });
    }
    x && h.scale !== g && d[h.scale < g ? 1 : 2].push(b);
  }
  return d.flat();
}
const bC = 2;
class yC {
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
      if (t.idle ? this.running.size > 0 || !this.quiet() : this.running.size >= bC) break;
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
const gs = [500, 1e3, 2e3, 4e3, 8e3], xC = 100;
class wC {
  failures = /* @__PURE__ */ new Map();
  /** Records a failed request. Returns the time of the next try, or null for none. */
  failed(t, n, o, r) {
    const s = (this.failures.get(t)?.count ?? 0) + 1;
    this.failures.delete(t), this.failures.set(t, { page: n, count: s, at: o + (gs[s - 1] ?? 0), final: r });
    for (const a of this.failures.keys()) {
      if (this.failures.size <= xC) break;
      this.failures.delete(a);
    }
    return this.next(t);
  }
  /** When a request can be sent: 0 for one that has not failed, null for never. */
  next(t) {
    const n = this.failures.get(t);
    return n ? n.final || n.count > gs.length ? null : n.at : 0;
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
const jC = 64 * 1024 * 1024;
class SC {
  entries = /* @__PURE__ */ new Map();
  pages = /* @__PURE__ */ new Map();
  limit;
  createUrl;
  revokeUrl;
  total = 0;
  names = 0;
  constructor(t = {}) {
    this.limit = t.limit ?? jC, this.createUrl = t.createUrl ?? ((n) => URL.createObjectURL(n)), this.revokeUrl = t.revokeUrl ?? ((n) => URL.revokeObjectURL(n));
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
const kC = 132, CC = 96;
function la(e, t, n, o) {
  const r = document.createElement("button");
  r.type = "button", r.className = `page-stack-button ${e}`;
  const s = document.createElement("i");
  return s.className = `ph ${t}`, s.setAttribute("aria-hidden", "true"), r.append(s), o && r.append(o), r.addEventListener("click", (a) => {
    a.stopPropagation(), n();
  }), r;
}
function Yr(e, t) {
  e.title !== t && (e.title = t, e.setAttribute("aria-label", t));
}
function da(e, t, n, o, r) {
  e.style.left = `${t}px`, e.style.top = `${n}px`, o !== void 0 && (e.style.width = `${o}px`), r !== void 0 && (e.style.height = `${r}px`);
}
class ln {
  constructor(t, n) {
    this.root = t, this.host = n, this.queue = new yC({
      quiet: () => !n.loading() && this.viewNow?.moving === !1,
      onIdle: () => this.drawState()
    }), this.add = la("page-add-below", "ph-plus", () => n.addAt(this.layoutNow?.stack.slots.length ?? 0), " ");
  }
  root;
  host;
  store = new SC();
  queue;
  mounted = /* @__PURE__ */ new Map();
  add;
  layoutNow = null;
  viewNow = null;
  retries = new wC();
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
    Yr(this.add, this.host.text("addTitle", 0));
    const r = this.host.text("add", 0);
    this.add.lastChild.textContent !== r && (this.add.lastChild.textContent = r);
    const s = t.stack.slots[t.stack.slots.length - 1], a = Math.max(140, s?.width ?? t.width);
    da(this.add, (t.width - a) / 2, t.stack.addY, a);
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
    const r = gC(o, t.rect);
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
    return t.name === null || t.slot.width >= kC;
  }
  mount(t, n) {
    const { pageId: o } = t, r = () => this.mounted.get(o)?.slot.index ?? t.index, s = n.stack.slots.length, a = o === n.active;
    let c = null;
    s > 1 && (c = document.createElement("div"), c.className = a ? "page-name active" : "page-name");
    const l = document.createElement("div");
    l.className = "page-actions";
    const d = la("page-duplicate", "ph-copy", () => this.host.duplicate(o)), f = la("page-add-after", "ph-plus", () => this.host.addAt(r() + 1));
    l.append(d, f);
    const p = t.index < s - 1 ? la("page-insert", "ph-plus", () => this.host.addAt(r() + 1)) : null;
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
      t.name.textContent !== a && (t.name.textContent = a), da(t.name, n.x, r);
    }
    this.hasActions(t) || t.actions.remove(), Yr(t.duplicate, this.host.text("duplicate", s)), Yr(t.addAfter, this.host.text("addAfter", s)), t.actions.style.top = `${r}px`, t.actions.style.right = `${o.width - n.x - n.width}px`, t.insert && (Yr(t.insert, this.host.text("insert", s)), da(t.insert, o.width / 2 - 12, n.y + n.height + 8)), t.ghost && (Yr(t.ghost, this.host.text("show", s)), da(t.ghost, n.x, n.y, n.width, n.height));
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
          sharp: (b, x) => g(f.region) && Math.abs(f.region.scale - b.scale) <= b.scale * 1e-9 && Bm(f.region.region, x, p, 0.5 / b.scale)
        }
      }), f.region && !n.moving && !bg(p, f.slot, n.rect) && this.dropRegion(f);
    }
    const c = vC({
      pages: s,
      window: o,
      view: n.rect,
      zoom: n.zoom,
      density: n.density,
      moving: n.moving,
      regions: this.host.regions(),
      margin: CC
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
              const D = this.retries.failed(x, h, Date.now(), this.host.refused(R));
              D !== null && this.lookAgain(D);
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
const EC = {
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
}, NC = {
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
function PC({ title: e, initiallyOpen: t, bodyElement: n }) {
  Me();
  const o = `section-${e}`, [r, s] = m.useState(() => {
    const l = Zr(o);
    return l === "open" || l !== "closed" && t ? e : null;
  }), a = EC[e], c = a ? u(a) : e;
  return /* @__PURE__ */ i.jsx(
    Le,
    {
      value: r,
      onChange: (l) => {
        s(l), Dr(o, l ? "open" : "closed");
      },
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "dock-accordion",
      classNames: { item: "dock-section", control: "dock-section-control", panel: "dock-section-panel", content: "dock-section-content" },
      children: /* @__PURE__ */ i.jsxs(Le.Item, { value: e, children: [
        /* @__PURE__ */ i.jsx(Le.Control, { children: /* @__PURE__ */ i.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
          /* @__PURE__ */ i.jsx("span", { className: "dock-section-icon", children: /* @__PURE__ */ i.jsx("i", { className: `ph ${NC[e] ?? "ph-sliders-horizontal"}`, "aria-hidden": "true" }) }),
          /* @__PURE__ */ i.jsx(J, { component: "span", className: "dock-section-heading", children: c })
        ] }) }),
        /* @__PURE__ */ i.jsx(Le.Panel, { children: /* @__PURE__ */ i.jsx("div", { ref: (l) => {
          l && n.parentElement !== l && l.append(n);
        } }) })
      ] })
    }
  );
}
let TC = 0;
function RC(e, t, n) {
  const o = document.createElement("div");
  o.className = "dock-section-host", e.append(o);
  const r = document.createElement("div");
  r.className = "dock-section-body";
  const s = `inspector-section-${++TC}`, a = We(
    s,
    o,
    /* @__PURE__ */ i.jsx(PC, { title: t, initiallyOpen: n, bodyElement: r })
  );
  return {
    body: r,
    destroy() {
      a(), o.remove();
    }
  };
}
const IC = ai().catch((e) => ({ error: e })), MC = Zf().catch(() => null), AC = yb();
function wd(e) {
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
let y = wd(null);
function jd(e) {
  return {
    state: wd(e),
    layerQuery: "",
    historySnapshot: null,
    activeDock: "layers",
    templateDraft: null,
    canvasDrafts: /* @__PURE__ */ new Map(),
    thumbnailRevision: 0
  };
}
const de = new ik(), Pt = new $S(), kr = /* @__PURE__ */ new Map(), On = [];
let al = 0;
Pt.onSettled = (e) => {
  !e.ok && !e.superseded && al++, On.push({
    label: e.label,
    ok: e.ok,
    superseded: e.superseded,
    at: performance.now() - e.waitedMs,
    waitedMs: e.waitedMs,
    ranMs: e.ranMs,
    previewSettledAt: null
  }), On.length > 50 && On.shift(), xg();
};
function il(e, t) {
  Nb(e, t);
}
let yg = !1;
Pt.onActiveChange = (e, t) => {
  yg = e, !t && (e ? (xb("info"), il("ph-circle-notch", "save.working")) : wb() !== "error" && il("ph-check-circle", "save.allChangesSaved"));
};
function LC() {
  for (let e = On.length - 1; e >= 0; e--) {
    const t = On[e];
    if (t && t.previewSettledAt === null) {
      t.previewSettledAt = performance.now();
      break;
    }
  }
  xg();
}
const DC = new URLSearchParams(window.location.search).has("perf");
window.__assemblashPerf = On;
function xg() {
  if (!DC) return;
  let e = document.getElementById("assemblash-perf");
  e || (e = document.createElement("div"), e.id = "assemblash-perf", e.setAttribute(
    "style",
    "position:fixed;bottom:8px;left:8px;z-index:9999;font:11px/1.5 ui-monospace,monospace;background:rgba(0,0,0,.82);color:#eee;padding:6px 9px;border-radius:6px;pointer-events:none;white-space:pre"
  ), document.body.append(e));
  const t = On[On.length - 1], n = t && t.previewSettledAt !== null ? `${Math.round(t.previewSettledAt - t.at)}ms` : "…";
  e.textContent = t ? `${t.label}: waited ${t.waitedMs}ms, ran ${t.ranMs ?? "–"}ms, settled ${n}
queue ${Pt.size}, records ${On.length}` : "no interactions yet";
}
const Sd = "#3366cc";
function $C(e) {
  return typeof e == "string" ? e : null;
}
const wg = "#111111", jg = 2, OC = ["rect", "ellipse"];
function zC(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.shape;
    if (typeof n == "string") return n;
  }
  return null;
}
function ff(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
function FC(e) {
  if (e.type !== "image") return null;
  const t = e.crop;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t, o = n.x, r = n.y, s = n.width, a = n.height;
    if (typeof o == "number" && typeof r == "number" && typeof s == "number" && typeof a == "number")
      return { x: o, y: r, width: s, height: a };
  }
  return null;
}
function _C(e) {
  return e.type !== "image" && e.type !== "svg" ? null : (y.document?.assets ?? []).find((t) => t.id === e.asset) ?? null;
}
let At = null, kd = 0, Et = null, To = [], fn = null, vs = null;
function Z(e) {
  const t = document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function pf(e) {
  const t = document.createElement("span");
  return t.dataset.i18n = e, t.textContent = u(e), t;
}
const dt = XS(), ur = kk(Z("command-palette-root"));
let bs = "", un = null, Cr = "layers";
const BC = Dk(Z("structure-panel"), {
  document: null,
  selectedIds: [],
  query: bs,
  history: un,
  dock: Cr
}, {
  setQuery(e) {
    bs = e, Bt();
  },
  select(e, t) {
    y.selection = t ? y.selection.includes(e) ? y.selection.filter((n) => n !== e) : [...y.selection, e] : [e], Bt(), xt(), mt(), window.matchMedia("(max-width: 720px)").matches && xs()?.type !== "text" && Cn(!1);
  },
  toggleVisibility(e) {
    const t = y.document && qe($e(y.document)).find((n) => n.layer.id === e)?.layer;
    t && ge(t.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: e, visible: t.visible === !1 });
  },
  toggleLocked(e) {
    const t = y.document && qe($e(y.document)).find((n) => n.layer.id === e)?.layer;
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
    ks();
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
    xt(), mt(), Cs(t, n);
  }
});
function Sg() {
  return S.canvas.dataset.view !== "moving" && S.canvas.dataset.view !== "loading" && !y.drag && !Et && !y.editingText && !S.overlay.querySelector(".selection-marquee");
}
ey(Sg);
ty(() => Pt.active);
const Lt = iC(Z("context-menu-root")), S = {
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
}, Cd = pS(Z("selection-tools-root"), S.stageViewport, Vs);
jb(
  S.statusChromeRoot,
  (e) => {
    Rg(e);
  },
  (e) => {
    Qf(Pg, e), sp(null);
  }
);
Sb(Z("agents-indicator-root"));
const bo = uk({
  openProject: (e) => ri(e),
  search: () => {
    Ce("search", async () => {
      await nc(void 0, !0);
    });
  },
  openPageSet: (e) => {
    it(), Ce("open page set", () => O1(e));
  },
  openChanged: (e) => {
    const t = S.projectMenu.parentElement, n = S.projectMenu.contains(document.activeElement);
    t.toggleAttribute("data-open", e), S.projectAdd.setAttribute("aria-expanded", String(e)), !e && n && S.projectAdd.focus();
  }
}, document.querySelector(".project-combobox"));
S.projectAdd.addEventListener("click", () => bo.setOpen());
S.projectMenu.addEventListener("keydown", (e) => {
  e.key !== "Escape" || !S.projectMenu.parentElement.hasAttribute("data-open") || (e.preventDefault(), e.stopPropagation(), bo.setOpen(!1), S.projectAdd.focus());
});
S.projectMenu.addEventListener("focusout", (e) => {
  if (!S.projectMenu.parentElement.hasAttribute("data-open")) return;
  const t = e.relatedTarget;
  !(t instanceof Node) || S.projectMenu.contains(t) || S.projectAdd.contains(t) || bo.setOpen(!1);
});
const VC = BS(), kg = qS();
function Os(e, t, n, o) {
  VC.request(e, t, n, o);
}
function xe(e, t = "info") {
  Ib(e, t);
}
const so = { families: [], faces: [] };
let Ea = null;
const eo = /* @__PURE__ */ new Map();
let hf = "";
async function Ce(e, t) {
  await Pt.enqueue({ label: e, coalesceKey: null, run: t, onError: (n) => Jt(e, n) });
}
function tn() {
  return y.project && y.document ? { project: y.project, document: y.document.id } : null;
}
function zs(e) {
  return y.project === e.project && y.document?.id === e.document;
}
function et(e) {
  const t = ot.get(e.project);
  return t ? Fb(t, e.document) : _o(e.project) === e.document ? e.document : null;
}
function yo(e) {
  if (y.document && zs(e)) return y.document;
  throw new Ye(y.project === e.project ? "editNotSentPage" : "editNotSent", "edit not sent", null);
}
function Fs(e, t) {
  const n = tn();
  n && Ce(e, async () => t(n, yo(n)));
}
const HC = {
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
function _r(e) {
  const t = Am(e);
  if (t) return t;
  const n = HC[e.code];
  return n ? u(n) : `${e.message} (${e.code})`;
}
function Jt(e, t) {
  il("ph-warning-circle", "save.needsAttention"), t instanceof Ye ? xe(_r(t), "error") : xe(u("errors.unexpected", { message: String(t) }), "error");
}
Z("add-template-section").append(Z("templates-mantine-mount"));
const Un = mk({
  project: () => y.project,
  document: () => y.document,
  say: xe,
  guard: Ce,
  refresh: () => Ve()
}), pn = new lC(), as = new vg(S.canvasEmpty), Er = DS({
  project: () => y.project,
  document: () => y.document,
  say: xe,
  guard: Ce,
  refresh: () => Ve(),
  fontsChanged: (e) => {
    Pb(e.families.length);
    const t = JSON.stringify(e);
    Ea !== null && Ea !== t && (as.invalidate(), Mo.invalidate()), Ea = t, so.families = [...e.families], so.faces = [...e.faces], mt();
  }
}, Z("fonts-mantine-mount")), qC = Er.reload().catch(() => {
  Ea = "";
}), Cg = iS({
  project: () => y.project,
  document: () => y.document,
  pageSet: () => {
    const e = de.active?.group;
    return e ? { set: e.set, count: e.count } : null;
  },
  say: xe,
  guard: Ce
}), Eg = FS({
  create: async (e, t, n, o) => {
    let r = !1;
    return await Ce("create", async () => {
      Vd() && (await Rb(e, t, n, o, e), r = !0, await Cv(e) && xe(u("projects.created", { id: e })));
    }), r;
  }
}), cl = Cj({ say: xe });
mC({
  root: S.canvasEmpty,
  model: pn,
  thumbnails: as,
  host: {
    create: (e) => Eg.open(e),
    open: ri,
    duplicate: Hd,
    rename: Nv,
    remove: Pv,
    export: (e) => {
      Ce("export project", async () => {
        await Xs(e), de.active?.id === e && y.project === e && y.document && Cg.open();
      });
    },
    fonts: () => {
      Ce("fonts", () => zo());
    },
    agents: () => {
      cl.open();
    },
    copyConfig: () => {
      cl.copyConfig();
    }
  }
});
S.agents.addEventListener("click", () => {
  dt.isOpen() && dt.close();
}, { capture: !0 });
const Ng = "assemblash-follow-v1";
function ys() {
  return rp(Ng) !== "off";
}
function UC(e = "settings-agents") {
  S.settingFollow.checked = ys();
  const t = Or(), n = t === "pseudo" ? "en" : t;
  S.settingLanguage.value = n, dt.open(e, { follow: ys(), language: n });
}
S.settings.addEventListener("click", () => UC());
S.settingLanguage.value = Or();
S.settingLanguage.addEventListener("change", () => {
  zy(S.settingLanguage.value);
});
$y(() => {
  Wo();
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
  e && (S.canvasImage.alt = u("canvas.previewAlt", { name: e })), y.document && (S.version.textContent = ye(Ie(y.document)), Nl(
    `${ye(Math.round(y.document.canvas.width))} × ${ye(Math.round(y.document.canvas.height))}`
  ), Ir());
});
S.settingFollow.addEventListener("change", () => {
  Qf(Ng, S.settingFollow.checked ? "on" : "off"), S.settingFollow.checked && Ln(!0);
});
S.settingsFontsOpen.addEventListener("click", () => {
  dt.close(), Ce("fonts", () => zo(!0));
});
const Pg = "assemblash-update-banner-v1";
async function Tg() {
  let e;
  try {
    e = await Gf();
  } catch {
    return;
  }
  Ed(e);
}
function Ed(e) {
  yn.status(e), Db(e), S.settingUpdateCheck.checked = e.consent === "notify", $b(e.consent === null);
  const t = rp(Pg), n = e.newer && !!e.latest && t !== e.latest;
  sp(n && e.latest ? {
    version: e.latest,
    text: u("updates.versionAvailable", { latest: e.latest, current: e.current }),
    notesUrl: e.notesUrl ?? null
  } : null);
}
async function Rg(e) {
  try {
    const t = await Tb(e);
    Ed(t), xe(t.consent === "notify" ? u("updates.checkOn") : u("updates.checkOff"));
  } catch (t) {
    Jt(u("updates.saveChoiceFailed"), t), Tg();
  }
}
S.settingUpdateCheck.addEventListener("change", () => {
  Rg(S.settingUpdateCheck.checked ? "notify" : "off");
});
S.settingsForm.addEventListener("submit", (e) => {
  e.submitter?.value === "cancel" && dt.close();
});
function xs() {
  if (!y.document || y.selection.length !== 1) return null;
  const e = y.selection[0];
  return qe($e(y.document)).find(({ layer: t }) => t.id === e)?.layer ?? null;
}
function Yt() {
  if (!y.document) return [];
  const e = new Set(y.selection);
  return qe($e(y.document)).map(({ layer: t }) => t).filter((t) => e.has(t.id));
}
function Nr(e, t = !1) {
  const n = Da(e);
  if (n && (!t || e.protected || e.readOnly)) return n;
  if (!y.document) return null;
  const o = qe($e(y.document));
  let r = o.find((s) => s.layer.id === e.id)?.parent;
  for (; r; ) {
    const s = o.find((c) => c.layer.id === r);
    if (!s) break;
    const a = Da(s.layer);
    if (a) return a;
    r = s.parent;
  }
  return null;
}
function ut(e) {
  return Nr(e) === null;
}
function ll() {
  if (!y.document || y.selection.length === 0) return !1;
  const e = qe($e(y.document)), t = new Set(y.selection);
  return y.selection.every((n) => {
    const o = e.find((s) => s.layer.id === n);
    if (!o || !ut(o.layer) || !Md(e, o.parent) || o.layer.transform.width <= 0 || o.layer.transform.height <= 0) return !1;
    let r = o.parent;
    for (; r; ) {
      if (t.has(r)) return !1;
      r = e.find((s) => s.layer.id === r)?.parent ?? null;
    }
    return !0;
  });
}
function WC(e, t) {
  let n = 0, o = { x: 0, y: 0 };
  const r = () => {
    window.clearTimeout(n), n = 0;
  };
  e.addEventListener("pointerdown", (s) => {
    s.pointerType !== "touch" && s.pointerType !== "pen" || (o = { x: s.clientX, y: s.clientY }, n = window.setTimeout(() => {
      Cs(o.x, o.y), navigator.vibrate?.(20);
    }, 550));
  }), e.addEventListener("pointermove", (s) => {
    Math.hypot(s.clientX - o.x, s.clientY - o.y) > 8 && r();
  }), e.addEventListener("pointerup", r), e.addEventListener("pointercancel", r);
}
let mf = null, dl;
const Ig = "assemblash-pan-hint-v1";
function KC() {
  try {
    return window.sessionStorage.getItem(Ig) !== null;
  } catch {
    return !1;
  }
}
function GC() {
  window.clearTimeout(dl), S.canvasHints.hidden = !0;
  try {
    window.sessionStorage.setItem(Ig, "panned");
  } catch {
  }
}
function YC() {
  !y.project || mf === y.project || KC() || (mf = y.project, S.canvasHints.hidden = !1, window.clearTimeout(dl), dl = window.setTimeout(() => {
    S.canvasHints.hidden = !0;
  }, 5e3));
}
let Na = 0;
async function Ve(e = null, t = !1) {
  it();
  const n = y.project;
  if (!n) return;
  const o = ++Na, r = await Ki(n, e);
  if (o !== Na || y.project !== n) return;
  const s = await (t ? hi : Il)(n, r);
  o !== Na || y.project !== n || JC(n, s);
}
const ot = /* @__PURE__ */ new Map(), Mg = new Ob();
let ws = !1;
function gf(e, t) {
  return JSON.stringify(e?.pages.map((n) => n.pageId === t ? [n.pageId] : [n.pageId, n.width, n.height, n.revision ?? n.version]) ?? null);
}
async function Ki(e, t = null) {
  const n = Mg.start(e);
  let o;
  try {
    o = await Uf(e);
  } catch (d) {
    throw n(!1), d;
  }
  const r = e === y.project ? y.document?.id ?? null : null, s = gf(ot.get(e), r);
  n(!0) && (ot.set(e, o), Cl(e, o?.root ?? null), o && r && St.note(e, o.pages, r, !0));
  const a = ot.get(e) ?? null, c = t !== null && a?.pages.some((d) => d.pageId === t), l = zb(a, c ? t : _o(e) ?? El(e));
  return e === y.project && (r && Ps(e, et({ project: e, document: r })), Xa(), Ag(), r && !S.canvas.hidden && !yt && gf(a, r) !== s && Ir()), l;
}
function Br(e, t = 0) {
  Ki(e).then((n) => {
    e !== y.project || !y.document || (n !== _o(e) ? Ce("follow pages", () => Ve()) : Js && XC(e, y.document.id));
  }).catch((n) => {
    t === 0 && Jt("pages", n);
    const o = mr(n) ? void 0 : gs[t];
    o !== void 0 && window.setTimeout(() => {
      e === y.project && Br(e, t + 1);
    }, o);
  });
}
let vf = null;
function XC(e, t) {
  const n = ot.get(e)?.pages.find((r) => r.pageId === t)?.revision, o = `${e}
${t}
${n}`;
  n === void 0 || vf === o || (vf = o, Ln(!1, { project: e, documentId: t }));
}
function is() {
  St.doubt(), y.project && ot.get(y.project) && Br(y.project);
}
function Nd(e) {
  St.forget(e), ot.delete(e), Mg.release(e), Cl(e, null), Ps(e, null);
}
function JC(e, t) {
  y.document && y.document.id !== t.id && (QC(t.id), Ot?.keep(), y.drag && ti(y.drag), y.drag = null, y.selection = [], Ft());
  const n = et({ project: e, document: t.id });
  Ps(e, n), El(e) !== n && mi(e, n), xo(t, !0), Xa();
}
function Ag() {
  if (!y.project) return;
  const e = ot.get(y.project);
  e ? (S.undo.disabled = !e.canUndo, S.redo.disabled = !e.canRedo) : un && (S.undo.disabled = un.position === 0, S.redo.disabled = un.position >= un.head);
}
function ZC(e, t) {
  const n = ot.get(e) ?? null;
  ot.set(t, n), Cl(t, n?.root ?? null), Ps(t, _o(e)), mi(t, El(e));
}
function mn() {
  const e = y.project ? ot.get(y.project) : null;
  return e ? e.pages.map((t) => t.pageId) : y.document ? [y.document.id] : [];
}
function zn() {
  return y.project ? _o(y.project) ?? ot.get(y.project)?.root ?? y.document?.id ?? null : null;
}
function Xa() {
  const e = y.project ? ot.get(y.project) ?? null : null, t = y.project ? _o(y.project) : null;
  Hb({
    index: qb(e, t),
    count: e ? Math.max(e.pages.length, 1) : 1,
    busy: ws,
    open: !!(y.project && y.document)
  });
}
function Gi() {
  const e = y.project ? ot.get(y.project) : null, t = y.document;
  return e?.pages.some((n) => n.pageId === t?.id) ? e.pages : t ? [{ pageId: t.id, width: t.canvas.width, height: t.canvas.height, version: Ie(t) }] : [];
}
function Lg(e) {
  if (!y.document) return { left: 0, right: 0, top: 0, bottom: 0 };
  const t = window.devicePixelRatio || 1, { extents: n } = Rl(Gi(), y.document.id, e, e.scale, t), o = (r) => Math.ceil(r * t - 1e-6) / t;
  return { left: o(n.side), right: o(n.side), top: o(n.top), bottom: o(n.bottom) };
}
function Dg(e, t) {
  return { left: e.left + t.left, right: e.right + t.right, top: e.top + t.top, bottom: e.bottom + t.bottom };
}
function QC(e) {
  const t = zn();
  if (!y.document || !t || t === e || S.canvas.hidden) return;
  if (jn(), Ks(), y.zoom === null || !y.pan || !Ro) {
    y.pan = null;
    return;
  }
  const n = Rl(Gi(), t, Ro, Ro.scale, window.devicePixelRatio || 1).slots.find((o) => o.pageId === e);
  n && (y.pan = { x: y.pan.x + n.x, y: y.pan.y + n.y });
}
const St = new ln(S.pageStack, {
  fetch: (e, t, n, o, r) => ep(
    Lo(e, t.version, n, { pageId: t.pageId, encode: "fast", ...o ? { region: o } : {} }),
    r
  ),
  outdated: (e) => Br(e),
  refused: mr,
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
    Ce("show page", () => Pd(e));
  },
  duplicate: (e) => {
    ws || Ce("duplicate page", () => Fg(e));
  },
  addAt: (e) => {
    ws || Ce("add page", () => zg(e));
  },
  regions: () => Pr,
  loading: () => Bs.pendingKey !== null || Rn.pendingKey !== null
});
function $g(e) {
  const t = y.document;
  if (!y.project || !t) {
    St.layout(null);
    return;
  }
  const n = Gi(), o = Rl(n, t.id, e, e.scale, window.devicePixelRatio || 1), r = n === ot.get(y.project)?.pages, s = np().bleed ? (Qb(t.canvas)?.top ?? 0) * e.scale : 0, a = s >= 4 && s <= 36 ? s : 0;
  St.layout({ project: y.project, pages: n, listed: r, active: t.id, stack: o, width: e.width, labelRise: a });
}
function Vr(e = yt !== null || lo !== 0) {
  if (!y.document || S.canvas.hidden || !In) return;
  const t = yt, n = t ? t.zoom / t.from : 1, o = t ? {
    x: (t.view.left - t.left - t.x) / n,
    y: (t.view.top - t.top - t.y) / n,
    width: t.view.width / n,
    height: t.view.height / n
  } : { x: In.left - Oo.x, y: In.top - Oo.y, width: fl.width, height: fl.height };
  e1.draw(y.document.canvas, {
    x: -o.x * n,
    y: -o.y * n,
    scale: Ja * n,
    width: o.width * n,
    height: o.height * n
  }), St.look({ rect: o, zoom: Ja * n, density: window.devicePixelRatio || 1, moving: e });
}
const e1 = new kb(Z("rulers"), Z("page-marks"));
function Og() {
  S.workspace.classList.toggle("show-rulers", np().rulers);
}
Og();
Cb(() => {
  Og(), Ro && $g(Ro), Vr();
});
async function zg(e) {
  await _s(
    { action: "insert", at: e },
    (t) => t.pageIds[0] ?? null,
    (t) => u("pages.added", { index: _g(t, t.pageIds[0]) })
  );
}
async function Fg(e) {
  await _s(
    { action: "duplicate", pageId: e },
    (t) => t.pageIds[0] ?? null,
    (t) => u("pages.duplicated", { index: _g(t, t.pageIds[0]) })
  );
}
async function Pd(e) {
  if (!y.project) return;
  await Ve(e, !0);
  const n = mn();
  xe(u("pages.shown", { index: n.indexOf(zn() ?? "") + 1, count: n.length }));
}
async function _s(e, t, n) {
  const o = y.project;
  if (o) {
    ws = !0, Xa();
    try {
      const r = await Xb(o, e, mn());
      await Ve(t(r)), xe(n(r));
    } finally {
      ws = !1, Xa();
    }
  }
}
function _g(e, t) {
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
  Fn.value = "", e.length && Fs("add images as pages", async (t) => {
    const n = [];
    for (const r of e) n.push((await ui(t.project, et(t), r)).asset.id);
    const o = mn().indexOf(t.document) + 1;
    await _s(
      { action: "insertImages", assets: n, at: o },
      (r) => r.pageIds[0] ?? null,
      (r) => Ke("pages.imagesAdded", r.pageIds.length)
    );
  });
});
ny({
  previous: () => {
    Ce("show page", () => yf(-1));
  },
  next: () => {
    Ce("show page", () => yf(1));
  },
  add: () => {
    Ce("add page", () => zg(mn().indexOf(zn() ?? "") + 1));
  },
  // These three name the page that the person saw, also when the action waits.
  duplicate: () => {
    const e = zn();
    e && Ce("duplicate page", () => Fg(e));
  },
  addImages: () => Fn.click(),
  moveUp: () => bf(-1),
  moveDown: () => bf(1),
  remove: () => {
    const e = y.project, t = zn();
    t && Ce("remove page", () => t1(e, t));
  }
});
async function t1(e, t) {
  const n = e !== null && e === y.project ? ot.get(e) : null, o = mn().indexOf(t);
  if (!n || o < 0 || !window.confirm(u("pages.removeConfirm", { index: o + 1 }))) return;
  const r = t === zn() ? Sy(n, t) : null;
  await _s(
    { action: "remove", pageId: t },
    () => r,
    () => u("pages.removed")
  );
}
function bf(e) {
  const t = zn();
  t && Ce("move page", async () => {
    const n = mn().indexOf(t), o = n + e;
    n < 0 || o < 0 || o >= mn().length || await _s(
      { action: "move", pageId: t, to: o },
      () => t,
      () => u("pages.moved", { index: o + 1 })
    );
  });
}
async function yf(e) {
  const t = mn()[mn().indexOf(zn() ?? "") + e];
  t && await Pd(t);
}
function xo(e, t = !1) {
  const n = y.drag?.mode === "resize" ? y.drag : Et;
  n && (e.id !== y.document?.id || Ie(e) !== n.version) && it(), e !== xf && (xf = e, Bn += 1, up());
  const o = y.document;
  y.document = e, dg(e);
  const r = o !== e && (!o || Ie(o) !== Ie(e) || JSON.stringify(o) !== JSON.stringify(e));
  y.project && ot.get(y.project)?.pages.find((c) => c.pageId === e.id)?.revision === void 0 && St.store.note(ln.key(y.project, e.id), { version: Ie(e) }, r && o?.id === e.id), de.active && r && (de.active.record.thumbnailRevision++, nn()), ap(y.project, e), y.selection = y.selection.filter(
    (c) => qe($e(e)).some(({ layer: l }) => l.id === c)
  ), S.version.textContent = ye(Ie(e)), S.canvasEmpty.hidden = !0, S.canvas.hidden = !1, S.canvasControlsRoot.hidden = !1, vl && (vl = !1, mo(!0, !1)), YC(), Nl(
    `${ye(Math.round(e.canvas.width))} × ${ye(Math.round(e.canvas.height))}`
  ), y.slots = e.slots ?? [], fn !== null && Ie(e) !== fn && Ft();
  const s = `${y.project ?? ""}
${e.canvas.width}
${e.canvas.height}`, a = s !== pl;
  pl = s, s1(e), Ir(), Rd(), a ? Wn() : Id(), Bt(), xt(), Ot?.form.isConnected && !y.selection.length && Ot.target.project === y.project && Ot.target.document === e.id ? Ot.follow(e) : mt(), Bg(t);
}
function Bg(e = !1) {
  !e && y.project && ot.get(y.project) && Br(y.project), n1().catch((t) => Jt("presets", t)), b1().catch((t) => Jt("history", t));
}
let ul = 0;
async function n1() {
  if (!y.project) return;
  const e = ++ul, t = await Wb(y.project);
  e === ul && (y.presets = t);
}
const o1 = 110, Vg = 96, r1 = 96;
let yt = null, _n = 0, lo = 0, Ja = 1, Oo = { x: 0, y: 0 }, Td = null, fl = { width: 0, height: 0 }, Ro = null, In = null, pl = null;
function dn() {
  S.canvas.dataset.view = yt !== null || lo !== 0 ? "moving" : Bs.pendingKey !== null || Rn.pendingKey !== null ? "loading" : "settled";
}
function Hg() {
  dn(), St.pump();
}
const Bs = new $m({ onIdle: Hg }), Rn = new $m({ onIdle: Hg });
let Xr = 0, Za = null, Bn = 0, xf = null, Pr = !1, wf = null, ts = null, Vn = null, Io = null, Pa = null;
async function qg() {
  await Promise.all([Bs.idle(), Rn.idle(), St.idle()]);
}
function s1(e) {
  if (!y.project) return;
  const t = ln.key(y.project, e.id);
  if (Pa === t) return;
  const n = Pa !== null;
  if (Pa = t, !n) return;
  Tr(), Qa(null), Vn = null;
  const o = St.held(y.project, e.id, Uo());
  o && (Qa(o.url), Vn = { project: y.project, revision: Bn, scale: o.scale });
}
function Qa(e) {
  const t = S.canvasImage.src;
  e === null ? S.canvasImage.removeAttribute("src") : S.canvasImage.src = e, t.startsWith("blob:") && t !== e && !St.store.owns(t) && URL.revokeObjectURL(t);
}
function Rd(e = 0) {
  if (!y.project || !y.document) return;
  const t = y.project, n = Ie(y.document), o = Bn, r = Uo(), s = Gi().length > 1 ? ln.key(t, y.document.id) : null, a = s === null ? null : St.store.content(s);
  Za = r, Xr += 1;
  const c = Xr;
  Bs.request(`${t}
${n}
${r}
${Xr}`, async (l) => {
    let d;
    try {
      d = await ep(Lo(t, n, r, { encode: "fast" }), l);
    } catch (g) {
      if (l.aborted || ip(g)) return;
      e === 0 && Jt("preview", g);
      const b = mr(g) ? void 0 : gs[e];
      if (b === void 0) {
        Xr === c && !mr(g) && (Za = null);
        return;
      }
      window.setTimeout(() => {
        Xr === c && y.project === t && Bn === o && Rd(e + 1);
      }, b);
      return;
    }
    const f = y.document;
    if (l.aborted || y.project !== t || !f || Bn !== o)
      return;
    const { blob: p, revision: h } = d, v = s !== null && a !== null ? St.store.answered(s, a, h) : null;
    Qa((s !== null && v !== null ? St.store.put(s, v, r, p) : null) ?? URL.createObjectURL(p)), Vn = { project: t, revision: o, scale: r }, !y.drag && (fn === null || n >= fn) && Ft(), S.canvasImage.dataset.previewName = f.name ?? t, S.canvasImage.alt = u("canvas.previewAlt", { name: f.name ?? t }), Io && !Wg() && Tr(), Kg(), LC();
  }), dn();
}
function a1() {
  !y.document || Uo() === Za || Rd();
}
function Vs() {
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
function Hs(e = Vs()) {
  if (!y.document) return 1;
  const t = Math.max(1, S.stageViewport.clientWidth - e.left - e.right), n = Math.max(1, S.stageViewport.clientHeight - e.top - e.bottom);
  return Math.min(
    t / y.document.canvas.width,
    n / y.document.canvas.height,
    1
  );
}
function qs() {
  return y.zoom ?? Hs();
}
function Uo() {
  if (!y.document) return 1;
  const e = Math.max(1, window.devicePixelRatio || 1);
  return Om(y.document.canvas, qs() * e);
}
function Ug() {
  return Ja * (window.devicePixelRatio || 1);
}
function Wg() {
  return !Pr || !y.document || S.canvas.hidden ? !1 : zm(Uo(), Ug());
}
function Tr() {
  const e = Io;
  Io = null, e && (e.image.remove(), URL.revokeObjectURL(e.url));
}
function Kg() {
  const e = Io;
  if (!e) return;
  const t = y.document !== null && e.project === y.project && e.revision === Bn, n = Vn !== null && Vn.project === e.project && Vn.revision === e.revision;
  e.image.hidden = !(t || n);
}
function jf() {
  Pr && (Pr = !1, console.warn("the engine does not render preview regions; the editor shows the whole-canvas preview only"), Tr());
}
function Id() {
  if (!y.project || !y.document || S.canvas.hidden || !Wg()) {
    Rn.cancel();
    const f = y.document ? Uo() : 0;
    (!Pr || !y.document || S.canvas.hidden || Vn !== null && Vn.scale >= f) && Tr(), dn();
    return;
  }
  const e = y.project, t = { width: y.document.canvas.width, height: y.document.canvas.height }, n = Ie(y.document), o = Bn, r = window.devicePixelRatio || 1, s = Ug(), a = Fm(t, Dd(S.canvas), Rr()), c = a && _m(t, a, s, Math.round(r1 * r));
  if (!a || !c) {
    Rn.cancel(), Tr(), dn();
    return;
  }
  const l = Io;
  if (l && l.project === e && l.revision === o && Math.abs(l.region.scale - c.scale) <= c.scale * 1e-9 && Bm(l.region, a, t, 0.5 / c.scale)) {
    Rn.cancel(), dn();
    return;
  }
  const d = [e, o, c.scale, c.x, c.y, c.w, c.h].join(`
`);
  if (d === wf) {
    Rn.cancel(), dn();
    return;
  }
  Rn.request(d, async (f) => {
    let p;
    try {
      const w = await di(
        Lo(e, n, c.scale, { region: c, encode: "fast" }),
        f
      ), C = jS(new Uint8Array(await w.slice(0, 24).arrayBuffer()));
      if (C && !Uu(C, c.pixels)) {
        jf();
        return;
      }
      p = URL.createObjectURL(w);
    } catch (w) {
      if (f.aborted || ip(w)) return;
      w instanceof Ye && w.code === "previewTooLarge" ? wf = d : mr(w) ? Jt("preview", w) : i1(d, w);
      return;
    }
    const h = document.createElement("img");
    h.id = "canvas-region", h.alt = "", h.draggable = !1, h.src = p;
    const v = await h.decode().then(() => !0, () => !1), g = f.aborted || y.project !== e || !y.document || Bn !== o, b = v && Uu({ width: h.naturalWidth, height: h.naturalHeight }, c.pixels);
    if (v && !b && jf(), g || !b) {
      URL.revokeObjectURL(p);
      return;
    }
    h.style.left = `${c.x / t.width * 100}%`, h.style.top = `${c.y / t.height * 100}%`, h.style.width = `${c.w / t.width * 100}%`, h.style.height = `${c.h / t.height * 100}%`, h.dataset.version = String(n), h.dataset.scale = String(c.scale), h.dataset.region = [c.x, c.y, c.w, c.h].join(",");
    const x = Io;
    Io = { project: e, revision: o, region: c, url: p, image: h }, ts = null, Kg(), S.canvasImage.after(h), x && (x.image.remove(), URL.revokeObjectURL(x.url));
  }), dn();
}
function i1(e, t) {
  const n = { key: e, count: ts?.key === e ? ts.count + 1 : 1 };
  n.count === 1 && Jt("preview", t);
  const o = gs[n.count - 1];
  ts = o === void 0 ? null : n, o !== void 0 && window.setTimeout(() => {
    ts === n && lo === 0 && Id();
  }, o);
}
function c1() {
  y.document && Fm(y.document.canvas, Dd(S.canvas), Rr()) && a1(), Id();
}
function Bt() {
  BC.setSnapshot({
    document: y.document,
    selectedIds: y.selection,
    query: bs,
    history: un,
    dock: Cr,
    thumbnails: l1()
  });
}
let Sf = null, kf = null;
function l1() {
  return y.project !== Sf && (Sf = y.project, oy(y.project)), !y.project || !y.document || (y.document !== kf && (kf = y.document, up()), qe($e(y.document)).length > ry) ? null : {
    project: y.project,
    version: Ie(y.document),
    canvas: { width: y.document.canvas.width, height: y.document.canvas.height }
  };
}
function js(e, t) {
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
function Md(e, t) {
  let n = t;
  for (; n; ) {
    const o = e.find((r) => r.layer.id === n);
    if (!o || o.layer.transform.flipHorizontal || o.layer.transform.flipVertical) return null;
    n = o.parent;
  }
  return js(e, t);
}
function xt() {
  if (Cd.reposition(), S.overlay.replaceChildren(), !y.document) return;
  const { width: e, height: t } = y.document.canvas, n = qe($e(y.document)), o = n.flatMap(({ layer: l, parent: d }) => {
    const f = Md(n, d);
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
      f.shiftKey || f.ctrlKey || f.metaKey ? y.selection = y.selection.includes(l.layer.id) ? y.selection.filter((p) => p !== l.layer.id) : [...y.selection, l.layer.id] : y.selection.includes(l.layer.id) || (y.selection = [l.layer.id]), Bt(), mt(), xt();
    }), d.addEventListener("dblclick", (f) => {
      f.stopPropagation(), l.layer.type === "text" && Mr(l.layer);
    }), d.addEventListener("contextmenu", (f) => {
      f.preventDefault(), y.selection.includes(l.layer.id) || (y.selection = [l.layer.id]), Bt(), mt(), xt(), Cs(f.clientX, f.clientY);
    }), WC(d), S.overlay.append(d);
  }
  const r = o.filter(({ layer: l }) => y.selection.includes(l.id));
  if (r.length === 0) return;
  Zg(r.map(({ layer: l }) => l.id));
  const s = r.length === 1 ? {
    x: r[0].x,
    y: r[0].y,
    width: r[0].width,
    height: r[0].height
  } : gd(r.map((l) => ({
    x: l.x,
    y: l.y,
    width: l.width,
    height: l.height,
    rotation: l.layer.transform.rotation ?? 0
  }))), a = document.createElement("div");
  if (a.className = "handle-box", a.style.left = `${s.x / e * 100}%`, a.style.top = `${s.y / t * 100}%`, a.style.width = `${s.width / e * 100}%`, a.style.height = `${s.height / t * 100}%`, a.style.transformOrigin = "center", r.length === 1 && (a.style.transform = `rotate(${r[0]?.layer.transform.rotation ?? 0}deg)`), a.dataset.ids = y.selection.join(","), a.addEventListener("contextmenu", (l) => {
    l.preventDefault(), l.stopPropagation(), Cs(l.clientX, l.clientY);
  }), r.every(({ layer: l }) => ut(l))) {
    a.addEventListener("pointerdown", (d) => Ic(d, r, s, "move")), a.addEventListener("dblclick", (d) => {
      d.stopPropagation();
      const f = r.length === 1 && r[0]?.layer.type === "text" ? r[0].layer : null;
      f && Mr(f);
    }), ll() || (a.title = u("canvas.resizeUnavailable"));
    for (const d of ll() ? ["nw", "n", "ne", "e", "se", "s", "sw", "w"] : []) {
      const f = document.createElement("button");
      f.type = "button", f.className = `resize-handle handle-${d}`, f.dataset.handle = d, f.dataset.resizeHandle = d, f.setAttribute("aria-label", u("canvas.resizeHandle", { handle: d })), f.title = u("canvas.resizeHelp"), f.setAttribute("aria-description", f.title), f.dataset.i18nAttr = "title:canvas.resizeHelp;aria-description:canvas.resizeHelp", f.addEventListener("pointerdown", (p) => {
        p.stopPropagation(), Ic(p, r, s, "resize", d);
      }), a.append(f);
    }
    const l = document.createElement("button");
    l.type = "button", l.className = "rotation-handle", l.setAttribute("aria-label", u("canvas.rotateSelection")), l.dataset.i18nAttr = "aria-label:canvas.rotateSelection", l.innerHTML = '<i class="ph ph-arrow-clockwise" aria-hidden="true"></i>', l.addEventListener("pointerdown", (d) => {
      d.stopPropagation(), Ic(d, r, s, "rotate");
    }), a.append(l);
  } else
    a.classList.add("guarded"), a.title = r.map(({ layer: l }) => Nr(l)).filter(Boolean).join("; ");
  S.overlay.append(a);
}
let Ot = null, ua = null;
const d1 = {
  dimension: "canvas.invalidDimension",
  inset: "canvas.invalidInset",
  side: "canvas.emptySide"
}, fa = {
  margins: { label: "canvas.margins", hint: "canvas.marginsHint", clear: "canvas.clearMargins" },
  bleed: { label: "canvas.bleed", hint: "canvas.bleedHint", clear: "canvas.clearBleed" }
};
function u1(e) {
  const t = tn();
  if (!y.document || !t) return;
  let n = y.document.canvas, o = y.document.assets ?? [];
  const r = de.active?.record.canvasDrafts;
  let s = nk(r?.get(t.document), n);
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
    ...or.map((T) => `<fieldset class="canvas-insets" id="canvas-${T}" aria-describedby="canvas-${T}-hint"><legend data-i18n="${fa[T].label}"></legend><p id="canvas-${T}-hint" class="hint" data-i18n="${fa[T].hint}"></p><div id="canvas-${T}-linked-mount"></div><div class="property-grid">${cn.map((z) => `<div class="field" id="canvas-${T}-${z}-mount"></div>`).join("")}</div><div id="canvas-${T}-clear-mount"></div></fieldset>`),
    '<p id="canvas-overtaken" class="hint" role="status" hidden></p>',
    '<p id="canvas-error" class="control-error" role="alert" hidden></p>',
    '<div class="canvas-actions"><div id="canvas-reset-mount"></div><div id="canvas-apply-mount"></div></div>'
  ].join("");
  for (const T of a.querySelectorAll(".canvas-insets [data-i18n]"))
    T.textContent = u(T.dataset.i18n);
  const c = (T) => a.querySelector(`#${T}`), l = (T) => {
    let z = T();
    return Ne.push(() => z()), () => Dl(() => {
      z(), z = T();
    });
  }, d = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map();
  let p = null, h = null;
  const v = (T, z) => {
    T.disabled = !z, z ? T.removeAttribute("data-disabled") : T.setAttribute("data-disabled", "true");
  }, g = (T) => T === "width" ? u("canvas.widthPx") : T === "height" ? u("canvas.heightPx") : u(`canvas.side.${T.split(".")[1]}`);
  for (const T of Wa) {
    const z = `canvas-${T.replace(".", "-")}`;
    Ne.push(Ct(c(`${z}-mount`), {
      id: z,
      label: () => g(T),
      value: jr(s, n, T),
      type: "number",
      step: "any",
      ...T.includes(".") ? {} : { min: 0 },
      onMount(H) {
        if (d.get(T) === H) return;
        const L = H;
        d.set(T, L), f.set(L, T), $();
      },
      onCommit: () => {
      }
    }));
  }
  const b = { margins: ia(s, n, "margins"), bleed: ia(s, n, "bleed") }, x = {}, w = Object.fromEntries(or.map((T) => [T, l(() => ss(c(`canvas-${T}-linked-mount`), {
    id: `canvas-${T}-linked`,
    label: () => u("canvas.sidesLinked"),
    checked: b[T],
    onChange(z) {
      if (b[T] = z, !z || ia(s, n, T)) return;
      const H = cn.filter((X) => !s.texts[`${T}.${X}`]?.bad), L = [x[T], ...H].find((X) => X && H.includes(X));
      if (!L) return;
      const q = jr(s, n, `${T}.${L}`);
      for (const X of cn) C(`${T}.${X}`, q);
      V();
    }
  }))]));
  for (const T of or)
    Ne.push(lt(c(`canvas-${T}-clear-mount`), {
      id: `canvas-${T}-clear`,
      label: () => u(fa[T].clear),
      variant: "subtle",
      onClick() {
        for (const z of cn) C(`${T}.${z}`, "");
        V();
      }
    }));
  function C(T, z) {
    const H = d.get(T);
    H && (H.value = z), Ju(s, n, T, z, !1);
  }
  let j = "#ffffff", k = !1;
  const R = () => {
    j = s.background?.color ?? n.background ?? "#ffffff", k = s.background?.transparent ?? n.background == null;
  };
  R();
  const D = l(() => fg(c("canvas-background-paint"), {
    id: "canvas-background",
    label: u("common.background"),
    value: j,
    disabled: !1,
    badText: s.badColor,
    onBadText(T) {
      T === void 0 ? delete s.badColor : s.badColor = T, $();
    },
    onCommit(T) {
      j = T, k && (k = !1, O()), el(s, n, j, k), $();
    }
  })), O = l(() => ss(c("canvas-transparent-mount"), {
    id: "canvas-transparent",
    label: () => u("canvas.transparentBackground"),
    checked: k,
    onChange(T) {
      k = T, T && s.badColor !== void 0 && (delete s.badColor, D()), el(s, n, j, k), $();
    }
  }));
  let E = n.backgroundImage ?? null;
  const A = l(() => Yk(c("canvas-background-image-mount"), {
    assets: o,
    value: E,
    onChange(T) {
      E = T, ge(T ? "set canvas background image" : "clear canvas background image", T ? { op: "updateCanvas", backgroundImage: T } : { op: "updateCanvas", clearBackgroundImage: !0 }, void 0, t);
    },
    onUpload(T) {
      Ce("upload canvas background image", async () => {
        yo(t);
        const z = await ui(t.project, et(t), T), H = {
          op: "updateCanvas",
          backgroundImage: { asset: z.asset.id, fit: E?.fit ?? "fill" }
        }, L = await go(t.project, et(t), H, z.version);
        xe(u("status.editDone", { version: L.version })), L.document ? xo(L.document) : await Ve();
      });
    }
  })), P = Zk(c("canvas-size-anchor-grid"), s.anchor ?? "top-left", !0, (T) => {
    s.anchor = T, $();
  });
  Ne.push(P.destroy);
  const _ = a.querySelector(".canvas-anchor-fieldset"), F = c("canvas-overtaken"), B = c("canvas-error");
  ua?.document === t.document && (B.textContent = ua.message, B.hidden = !1), ua = null, Ne.push(lt(c("canvas-reset-mount"), {
    id: "canvas-reset",
    type: "reset",
    label: () => u("canvas.reset"),
    title: () => u("canvas.resetHint"),
    disabled: !0,
    onMount: (T) => {
      h = T, $();
    },
    onClick: () => {
    }
  })), Ne.push(lt(c("canvas-apply-mount"), {
    id: "canvas-apply",
    type: "submit",
    label: () => u("canvas.applyChanges"),
    className: "primary",
    disabled: !0,
    onMount: (T) => {
      p = T, $();
    },
    onClick: () => {
    }
  }));
  function $() {
    if (!p || !h || d.size < Wa.length) return;
    for (const [H, L] of d) {
      const q = ZS(s, n, H);
      L.setCustomValidity(q ? u(d1[q]) : "");
    }
    a.querySelector("input[data-paint-solid]")?.setCustomValidity(s.badColor === void 0 ? "" : u("canvas.invalidColor")), _.disabled = !Ka(s), P.setState(s.anchor ?? "top-left", !Ka(s));
    const T = QS(s, n).map((H) => {
      if (H === "background") {
        const q = n.background ?? null, X = q === null ? u("canvas.transparentBackground") : typeof q == "string" ? q : u("paint.gradient");
        return `${u("common.background")}: ${X}`;
      }
      return `${H.includes(".") ? `${u(fa[H.split(".")[0]].label)} ` : ""}${g(H)}: ${wr(n, H) || "–"}`;
    }), z = T.length ? u("canvas.overtaken", { fields: T.join(", ") }) : "";
    F.textContent !== z && (F.textContent = z), F.hidden = !z, v(p, !kc(s)), v(h, !kc(s));
  }
  function V() {
    B.hidden = !0, $();
  }
  const I = (T) => {
    const z = T.target, H = z instanceof HTMLInputElement ? f.get(z) : void 0;
    if (H && z instanceof HTMLInputElement) {
      (T.type === "input" || !s.texts[H]?.bad) && Ju(s, n, H, z.value, z.validity.badInput);
      const L = or.find((q) => H.startsWith(`${q}.`));
      if (L && T.type === "input" && (x[L] = H.split(".")[1]), L && b[L] && T.type === "input" && !z.validity.badInput)
        for (const q of cn) `${L}.${q}` !== H && C(`${L}.${q}`, z.value);
    }
    V();
  };
  a.addEventListener("input", I), a.addEventListener("change", I), a.addEventListener("reset", (T) => {
    T.preventDefault();
    const z = s.badColor !== void 0;
    s = Qc(), B.hidden = !0, z && D(), y.document?.id === t.document && M(y.document), d.get("width")?.focus();
  }), a.addEventListener("submit", (T) => {
    if (T.preventDefault(), $(), !p || p.disabled || !a.reportValidity()) return;
    const z = ek(s, n);
    if (z) {
      B.textContent = u(
        z.axis === "width" ? "canvas.noSafeWidth" : "canvas.noSafeHeight",
        { total: ye(z.total), size: ye(z.size) }
      ), B.hidden = !1;
      return;
    }
    const H = s, L = Object.keys(H.texts).length > 0;
    s = Qc(), $(), N(), ge("update canvas", (q) => ng(H, q.canvas), (q) => {
      const ne = zs(t) && Ot?.target.document === t.document;
      ne && Ot.keep(), r?.set(t.document, tk(H, r.get(t.document))), ne && (L && q instanceof Ye && mr(q) && (ua = { document: t.document, message: _r(q) }), Ot = null, mt());
    }, t);
  });
  function N() {
    kc(s) ? r?.delete(t.document) : r?.set(t.document, structuredClone(s));
  }
  function M(T) {
    const z = { color: j, transparent: k }, H = n;
    n = T.canvas, tg(s, n);
    for (const [q, X] of d) {
      const ne = wr(n, q);
      !s.texts[q] && (X.value !== ne || X.validity.badInput) && (X.value = ne);
    }
    for (const q of or) {
      const X = ia(s, n, q), ne = cn.some((re) => s.texts[`${q}.${re}`]);
      X === b[q] || X && (ne || JSON.stringify(H[q]) === JSON.stringify(n[q])) || (b[q] = X, w[q]());
    }
    R(), !Tc(z.color, j) && !a.querySelector("[data-unapplied-paint]") && D(), z.transparent !== k && O();
    const L = n.backgroundImage ?? null;
    (!Tc(L, E) || !Tc(o, T.assets ?? [])) && (E = L, o = T.assets ?? [], A()), $();
  }
  Ot = { target: t, form: a, follow: M, keep: N }, $(), e.append(a);
}
function Ss(e, t) {
  const n = RC(
    e,
    t,
    !["Clip and mirror", "Appearance", "Effects", "Presets", "Slots"].includes(t)
  );
  return Yg.push(n.destroy), n.body;
}
const Gg = [], Ne = [], Yg = [];
let ao = 0;
function Pc(e, t, n, o, r, s, a, c, l = !1) {
  Ne.push(fg(e, { id: t, label: n, value: o, disabled: r, onCommit: s, className: a, clear: c, compact: l }));
}
function Tc(e, t) {
  return JSON.stringify(e) === JSON.stringify(t);
}
function Cf(e, t) {
  const n = MS({ store: () => so }, (o) => {
    ge("change font", { op: "update", id: e.id, fontFamily: o });
  });
  return Gg.push(n), n.setFamily(e.fontFamily), n.setDisabled(t), n;
}
let Ef = "";
function f1(e) {
  const t = e.map((n) => n.id).join(",");
  t !== Ef && e.length === 1 && e[0]?.type === "text" && (wo("properties"), window.matchMedia("(max-width: 720px)").matches && !fr() && Cn(!0)), Ef = t;
}
function mt() {
  Dl(p1);
}
function p1() {
  Ot?.keep(), Ot = null;
  for (const P of Gg.splice(0)) P.destroy();
  for (const P of Ne.splice(0)) P();
  for (const P of Yg.splice(0)) P();
  Jc(S.inspector), Jc(S.advancedInspector), S.inspector.replaceChildren(), S.advancedInspector.replaceChildren();
  let e = S.advancedInspector;
  const t = (P) => (e = Ss(S.advancedInspector, P), e), n = Yt(), o = n.length === 1 ? n[0] ?? null : null;
  f1(n);
  const r = n.map((P) => P.id).join(",");
  if (r !== hf && (eo.clear(), hf = r), S.deleteLayer.disabled = n.length === 0 || n.some((P) => !ut(P)), S.groupLayers.disabled = n.length < 2 || n.some((P) => !ut(P)), zd(n), S.inspector.hidden = n.length === 0, Cd.set(n.length ? Fd(n) : [], n.some((P) => !!P.protected)), n.length === 0) {
    const P = document.createElement("p");
    if (P.className = "empty-panel-copy", P.dataset.i18n = y.document ? "editor.setCanvasHint" : "editor.openProjectHint", P.textContent = u(y.document ? "editor.setCanvasHint" : "editor.openProjectHint"), e.append(P), y.document) {
      const _ = Ss(S.advancedInspector, "Canvas");
      u1(_);
    }
    return;
  }
  const s = n.some((P) => !ut(P));
  let a = 0;
  const c = (P, _, F, B = s, $ = "toolbar-action", V, I = !1) => {
    const N = document.createElement("span");
    return N.className = "inspector-button-host", N.style.display = "contents", Ne.push(lt(N, {
      id: `inspector-action-${++a}`,
      label: () => u(P),
      icon: _,
      className: $,
      iconOnly: I,
      tooltip: !0,
      disabled: B,
      onMount(M) {
        V?.(M);
      },
      onClick: F
    })), N;
  };
  if (o?.type === "text") {
    const P = document.createElement("label");
    P.className = "toolbar-field toolbar-font", P.append(pf("editor.fontFamily")), P.firstElementChild?.classList.add("sr-only");
    const _ = Cf(o, s);
    P.append(_.root), S.inspector.append(P);
    const F = document.createElement("span");
    F.className = "toolbar-field toolbar-number", Ne.push(Ct(F, {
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
    })), S.inspector.append(F);
    const B = document.createElement("div");
    B.className = "toolbar-paint", Pc(
      B,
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
        ge(`align text ${V}`, { op: "update", id: o.id, align: V });
      }, s, "icon-button toolbar-icon", (T) => {
        const z = (o.align ?? "left") === V;
        T.dataset.textAlign = V, T.classList.toggle("selected", z), T.setAttribute("aria-pressed", String(z));
      }, !0);
      S.inspector.append(M);
    }
    const $ = document.createElement("span");
    $.className = "toolbar-divider", S.inspector.append($);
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
    c("position.title", "ph-bounding-box", () => Kn(), !1, "toolbar-action position-button")
  ), l.length > 1 && S.inspector.append(c("layers.groupButton", "ph-stack", () => {
    ge("group", { op: "group", ids: l });
  })), S.inspector.append(c("editor.duplicate", "ph-copy", () => {
    Nt("duplicate", l.map((P) => ({ op: "duplicate", id: P })));
  })), !o) {
    const P = document.createElement("p");
    P.className = "empty-panel-copy";
    const _ = n.filter((B) => B.type === "text"), F = _.length > 1 && new Set(_.map((B) => B.fontFamily)).size > 1;
    P.dataset.i18n = F ? "properties.mixedFonts" : "editor.selectionCountHint", P.textContent = F ? u("properties.mixedFonts") : u("editor.selectionCountHint", { count: n.length }), e.append(P);
    return;
  }
  const d = Nr(o);
  if (d) {
    const P = document.createElement("p");
    P.className = "guarded-note", P.textContent = d, e.append(P);
  }
  const f = (P, _, F, B = "number", $, V, I = !1) => {
    const N = document.createElement("div");
    N.className = "field", Ne.push(Ct(N, {
      id: V ?? `field-${P.replaceAll(".", "-")}`,
      label: () => u(P),
      value: _,
      type: B,
      className: V,
      disabled: d !== null || I,
      list: $,
      scrub: P === "properties.fontSize" ? { min: 1 } : P === "properties.cornerRadius" || P === "properties.clipRadius" ? { min: 0 } : void 0,
      onCommit(M) {
        if (M === _) return;
        const T = F(M);
        T && ge(`change ${u(P)}`, T);
      }
    })), e.append(N);
  }, p = (P, _, F, B, $, V = !1) => {
    const I = document.createElement("div");
    I.className = "field", Ne.push(Ct(I, {
      id: _,
      label: () => u(P),
      value: F,
      className: _,
      disabled: d !== null || V,
      options: B,
      onCommit: $
    })), e.append(I);
  }, h = (P, _, F, B, $) => {
    const V = document.createElement("div");
    V.className = "field paint-field", Pc(
      V,
      _,
      u(P),
      F,
      d !== null,
      (I) => {
        ge(`change ${u(P)}`, B(I));
      },
      _,
      $ ? {
        label: u("canvas.none"),
        className: $.className,
        title: u("canvas.removeColor", { label: u(P).toLowerCase() }),
        disabled: $.disabled,
        onClear: $.onClear
      } : void 0
    ), e.append(V);
  };
  if (o.type === "text") {
    e = t("Typography");
    const P = document.createElement("span");
    P.style.display = "contents", Ne.push(lt(P, {
      id: "edit-layer-text",
      label: () => u("canvas.editText"),
      icon: "ph-pencil-simple",
      className: "wide-action edit-text-button",
      disabled: d !== null,
      onClick: () => Mr(o)
    })), e.append(P);
    const _ = so.families.includes(o.fontFamily), F = document.createElement("div");
    F.className = "current-font-summary";
    const B = document.createElement("strong");
    B.className = "current-font-family", B.textContent = o.fontFamily;
    const $ = document.createElement("span");
    if ($.className = "current-font-face", $.textContent = `${o.fontWeight ?? 400} · ${o.fontStyle ?? "normal"} · ${o.fontSize} px`, F.append(B, $), _) {
      const L = document.createElement("span");
      L.className = "current-font-specimen";
      const q = so.faces.find(
        (X) => X.family === o.fontFamily && X.weight === (o.fontWeight ?? 400) && X.style === (o.fontStyle ?? "normal")
      );
      if (q)
        Hm(L, q);
      else {
        const X = document.createElement("span");
        X.className = "font-specimen-status", X.textContent = u("fonts.previewUnavailable"), L.append(X);
      }
      F.append(L);
    } else {
      const L = document.createElement("p");
      L.className = "current-font-status", L.dataset.i18n = "properties.fontMissing", L.textContent = u("properties.fontMissing");
      const q = document.createElement("span");
      q.style.display = "contents", Ne.push(lt(q, {
        id: "install-fonts",
        label: () => u("fonts.installFonts"),
        className: "small",
        onClick: () => {
          Ce("fonts", () => zo(!0));
        }
      })), F.append(L, q);
    }
    e.append(F);
    const V = document.createElement("label");
    V.className = "field", V.append(pf("properties.font"));
    const I = Cf(o, d !== null);
    V.append(I.root), e.append(V), f("properties.fontSize", String(o.fontSize), (L) => ({ op: "update", id: o.id, fontSize: Number(L) })), f("properties.lineHeight", String(o.lineHeight ?? 1.2), (L) => ({ op: "update", id: o.id, lineHeight: Number(L) })), f("properties.paragraphSpacing", String(o.paragraphSpacing ?? 0), (L) => ({ op: "update", id: o.id, paragraphSpacing: Number(L) }));
    const N = qm(o.fontFamily, so.faces);
    if (N.length) {
      const L = o.fontWeight ?? 400, q = o.fontStyle ?? "normal", X = [.../* @__PURE__ */ new Set([
        ...N.filter((ne) => ne.style === q).map((ne) => ne.weight),
        L
      ])].sort((ne, re) => ne - re);
      p(
        "properties.weight",
        "font-weight",
        String(L),
        X.map((ne) => ({ value: String(ne), label: String(ne) })),
        (ne) => {
          ge("change Weight", { op: "update", id: o.id, fontWeight: Number(ne) });
        }
      );
    } else
      f("properties.weight", String(o.fontWeight ?? 400), (L) => ({ op: "update", id: o.id, fontWeight: Number(L) }));
    f("properties.letterSpacing", String(o.letterSpacing ?? 0), (L) => ({ op: "update", id: o.id, letterSpacing: Number(L) }));
    const M = o.fontStyle ?? "normal", T = o.fontWeight ?? 400, z = N.filter((L) => L.weight === T).map((L) => L.style === "oblique" ? "italic" : L.style), H = N.length ? [.../* @__PURE__ */ new Set([...z, M])] : [M];
    if (p(
      "properties.style",
      "font-style",
      o.fontStyle ?? "normal",
      H.map((L) => ({ value: L, label: L })),
      (L) => {
        ge("change font style", { op: "update", id: o.id, fontStyle: L });
      }
    ), p(
      "properties.verticalAlign",
      "vertical-align",
      o.verticalAlign ?? "top",
      ["top", "middle", "bottom"].map((L) => ({ value: L, label: L })),
      (L) => {
        ge("change vertical align", { op: "update", id: o.id, verticalAlign: L });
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
        ge("clear text stroke", { op: "update", id: o.id, stroke: null });
      } }
    ), f("properties.strokeWidth", String(o.stroke?.width ?? 1), (L) => ({ op: "update", id: o.id, stroke: { color: o.stroke?.color ?? "#000000", width: Number(L) } })), y.project && y.document) {
      const L = Tf(y.project, y.document, o), q = document.createElement("div");
      e.append(q), Ne.push(Wk(q, {
        capture: L,
        layer: o,
        drafts: kr,
        disabled: d !== null,
        fonts: { store: () => so },
        submit: j1,
        reload: async () => {
          const X = await Pt.outcome("reload runs", async () => {
            if (y.project !== L.project || y.document?.id !== L.document) throw new Error(u("runs.notSent"));
            const ne = await hi(L.project, et(L));
            if (y.project !== L.project || y.document?.id !== L.document) throw new Error(u("runs.notSent"));
            const re = qe($e(ne)).find((ue) => ue.layer.id === L.layer)?.layer;
            if (!re || re.type !== "text") throw new Error(u("runs.notSent"));
            kr.set(Wi(L), hg(Tf(L.project, ne, re))), xo(ne);
          });
          return X.status === "refused" ? String(X.error) : null;
        }
      }));
    }
  }
  t("Transform");
  const v = document.createElement("div");
  v.className = "property-grid";
  const g = (P, _, F) => {
    const B = `transform-${P.split(".").at(-1)}`, $ = document.createElement("div");
    $.className = "field", Ne.push(Ct($, {
      id: B,
      label: () => u(P),
      value: _,
      type: "number",
      scrub: P === "properties.opacity" ? { min: 0, max: 1, step: 0.01 } : P === "properties.width" || P === "properties.height" ? { min: 1 } : {},
      className: B,
      disabled: d !== null,
      onCommit(V) {
        const I = F(V);
        I && ge(`change ${u(P)}`, I);
      }
    })), v.append($);
  }, b = o.transform;
  if (g("properties.x", String(b.x), (P) => Nf(o, Number(P), b.y)), g("properties.y", String(b.y), (P) => Nf(o, b.x, Number(P))), g("properties.width", String(b.width), (P) => Pf(o, Number(P), b.height)), g("properties.height", String(b.height), (P) => Pf(o, b.width, Number(P))), g("properties.rotation", String(b.rotation ?? 0), (P) => ({ op: "rotate", id: o.id, degrees: Number(P) })), g("properties.opacity", String(o.opacity ?? 1), (P) => ({ op: "update", id: o.id, opacity: Number(P) })), e.append(v), (o.type === "image" || o.type === "svg") && (e = t("Media"), p(
    "properties.fit",
    "layer-fit",
    o.fit ?? "fill",
    sy.map((P) => ({ value: P, label: P })),
    (P) => {
      ge("change fit", { op: "update", id: o.id, fit: P });
    }
  ), o.type === "image")) {
    const P = FC(o), _ = _C(o), F = _?.width ?? null, B = _?.height ?? null, $ = typeof F == "number" && F > 0 && typeof B == "number" && B > 0, V = document.createElement("p");
    V.className = "hint";
    const I = $ ? "canvas.cropAvailableHint" : "canvas.cropUnavailableHint";
    V.dataset.i18n = I, V.textContent = u(I), e.append(V);
    const N = P ?? { x: 0, y: 0, width: F ?? 0, height: B ?? 0 }, M = (L, q, X, ne) => {
      f(L, String(X), (re) => ne(Number(re)), "number", void 0, q, !$);
    }, T = (L) => !Number.isFinite(L.x) || !Number.isFinite(L.y) || !(L.width > 0) || !(L.height > 0) ? null : { op: "update", id: o.id, crop: L };
    M("canvas.cropX", "crop-x", N.x, (L) => T({ ...N, x: L })), M("canvas.cropY", "crop-y", N.y, (L) => T({ ...N, y: L })), M("canvas.cropWidth", "crop-width", N.width, (L) => T({ ...N, width: L })), M("canvas.cropHeight", "crop-height", N.height, (L) => T({ ...N, height: L }));
    const z = document.createElement("div");
    z.className = "field";
    const H = document.createElement("span");
    H.style.display = "contents", Ne.push(lt(H, {
      id: "clear-image-crop",
      label: () => u("canvas.clearCrop"),
      title: () => u("canvas.wholeImage"),
      className: "small crop-clear",
      disabled: d !== null || P === null,
      onClick: () => {
        ge("clear crop", { op: "update", id: o.id, crop: null });
      }
    })), z.append(H), e.append(z);
  }
  const x = _b(o);
  if (x) {
    e = t("Generated");
    const P = document.createElement("p");
    if (P.className = "hint", P.dataset.i18n = "generated.inspectorHint", P.textContent = u("generated.inspectorHint"), e.append(P), x.kind === "chart") {
      const B = typeof x.spec.type == "string" ? x.spec.type : "bar";
      p(
        "generated.chartType",
        "generated-layer-chart-type",
        B,
        Kf.map(($) => ({ value: $, label: u(Xm[$]) })),
        ($) => {
          $ !== B && Fs("change chart type", async (V, I) => {
            const N = await nu(
              V.project,
              et(V),
              o.id,
              { chartType: $ },
              Ie(I)
            );
            xe(u("generated.regeneratedVersion", { version: N.version })), await Ve();
          });
        }
      );
    }
    const _ = document.createElement("div");
    _.className = "field";
    const F = document.createElement("span");
    F.style.display = "contents", Ne.push(lt(F, {
      id: "generated-layer-replace-spec",
      label: () => u("generated.replaceSpec"),
      title: () => u("generated.replaceSpecTitle"),
      className: "small",
      disabled: d !== null,
      onClick: () => {
        const B = tn();
        B && kg.replace(x.kind, x.spec, ($) => yv("replace generated spec", async () => {
          const V = yo(B);
          if (!("spec" in $)) return;
          const I = await nu(
            B.project,
            et(B),
            o.id,
            { spec: $.spec },
            Ie(V)
          );
          xe(u("generated.regeneratedVersion", { version: I.version })), await Ve();
        }));
      }
    })), _.append(F), e.append(_);
  }
  if (o.type === "shape") {
    e = t("Shape");
    const P = kl(o), _ = o.stroke?.color ?? wg, F = o.stroke?.width ?? jg, B = (L, q, X, ne, re, ue) => {
      const fe = document.createElement("div");
      fe.className = "field shape-field";
      const Ee = document.createElement("span");
      Ee.dataset.i18n = L, Ee.textContent = u(L);
      const te = document.createElement("span");
      te.className = "shape-paint", Pc(
        te,
        q,
        u(L),
        X,
        d !== null,
        (G) => {
          ge(`change ${u(L)}`, re(G));
        },
        q,
        {
          label: u("canvas.none"),
          className: `small ${q}-none`,
          title: u("canvas.removeColor", { label: u(L).toLowerCase() }),
          disabled: !ne,
          onClear: () => {
            ge(`clear ${u(L)}`, ue());
          }
        }
      ), ne || (te.title = u("canvas.noColor", { label: u(L).toLowerCase() })), fe.append(Ee, te), e.append(fe);
    };
    B(
      "properties.fill",
      "shape-fill",
      o.fill ?? Sd,
      !!o.fill,
      (L) => ({ op: "update", id: o.id, fill: L }),
      () => ({ op: "update", id: o.id, fill: null })
    ), B(
      "properties.stroke",
      "shape-stroke",
      _,
      !!o.stroke,
      (L) => ({ op: "update", id: o.id, stroke: { color: L, width: F } }),
      () => ({ op: "update", id: o.id, stroke: null })
    ), f(
      "properties.strokeWidth",
      String(F),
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
      String(Bb(o)),
      (L) => ({ op: "update", id: o.id, cornerRadius: Number(L) }),
      "number",
      void 0,
      "shape-corner-radius"
    );
    const $ = (L, q) => {
      const X = eo.get(q);
      if (!X) return;
      const ne = document.createElement("span");
      ne.className = `control-error ${q}-note`, ne.textContent = X, L.append(ne);
    }, V = (L) => (q) => {
      eo.set(
        L,
        q instanceof Ye ? _r(q) : String(q)
      ), mt();
    }, I = document.createElement("div");
    I.className = "field shape-field shape-path";
    const N = o.shape, M = P === "path" && typeof N.d == "string" ? N.d : "";
    Ne.push(Ct(I, {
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
        !q || q === M || (eo.delete("path-d"), ge("set path data", {
          op: "update",
          id: o.id,
          shape: { kind: "path", d: q }
        }, V("path-d")));
      }
    })), $(I, "path-d"), e.append(I);
    const T = document.createElement("div");
    T.className = "field shape-field shape-dash-row";
    const z = (o.stroke?.dashArray ?? []).join(", ");
    Ne.push(Ct(T, {
      id: "shape-dash",
      label: () => u("canvas.dashPattern"),
      type: "text",
      value: z,
      className: "shape-dash",
      placeholder: u("canvas.dashExample"),
      disabled: d !== null,
      onCommit: (L) => {
        const q = L.trim();
        eo.delete("dash");
        const X = q ? q.split(",").map((re) => Number(re.trim())) : [];
        if (X.some((re) => !Number.isFinite(re) || re <= 0)) {
          eo.set("dash", u("canvas.dashPositiveError")), mt();
          return;
        }
        if (X.length > tu) {
          eo.set("dash", u("canvas.dashMaxError", { count: tu })), mt();
          return;
        }
        const ne = {
          ...o.stroke ?? { color: _, width: F },
          dashArray: X.length ? X : null
        };
        ge("change dash pattern", { op: "update", id: o.id, stroke: ne }, V("dash"));
      }
    })), $(T, "dash"), e.append(T);
    const H = (L, q, X, ne) => {
      const re = o.stroke?.[X], ue = typeof re == "string" ? re : null, fe = ue && !ne.includes(ue) ? [...ne, ue] : [...ne];
      p(L, q, ue ?? ne[0] ?? "", fe.map((Ee) => ({ value: Ee, label: Ee })), (Ee) => {
        const te = {
          ...o.stroke ?? { color: _, width: F },
          [X]: Ee
        };
        ge(`change ${u(L).toLowerCase()}`, { op: "update", id: o.id, stroke: te });
      });
    };
    if (H("properties.lineCap", "shape-stroke-cap", "lineCap", ["butt", "round", "square"]), H("properties.lineJoin", "shape-stroke-join", "lineJoin", ["miter", "round", "bevel"]), P === "line") {
      const L = (q, X, ne) => {
        const re = N[ne], ue = typeof re == "string" && re !== "none" && !["arrow", "circle"].includes(re) ? ["none", "arrow", "circle", re] : ["none", "arrow", "circle"];
        p(
          q,
          X,
          typeof re == "string" ? re : "none",
          ue.map((fe) => ({ value: fe, label: fe })),
          (fe) => {
            ge(`change ${u(q).toLowerCase()}`, {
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
  const w = zC(o), C = [...OC];
  w && !C.includes(w) && C.push(w), p("properties.clip", "clip-shape", w ?? "none", ["none", ...C].map((P) => ({ value: P, label: P })), (P) => {
    if (P === (w ?? "none")) return;
    const _ = P === "none" ? null : P === "rect" ? { shape: "rect", cornerRadius: ff(o) } : { shape: P };
    ge("change clip", { op: "update", id: o.id, clip: _ });
  }), w === "rect" && f(
    "properties.clipRadius",
    String(ff(o)),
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
  const k = (P, _, F, B) => {
    const $ = document.createElement("div");
    $.className = "field checkbox", Ne.push(ss($, {
      id: _,
      label: () => u(P),
      checked: B,
      disabled: d !== null,
      className: _,
      onChange: (V) => {
        ge(u(P).toLowerCase(), { op: "update", id: o.id, [F]: V });
      }
    })), j.append($);
  };
  k("properties.flipHorizontal", "flip-horizontal", "flipHorizontal", o.transform.flipHorizontal ?? !1), k("properties.flipVertical", "flip-vertical", "flipVertical", o.transform.flipVertical ?? !1), e.append(j), e = t("Appearance");
  const R = o.blendMode ?? "normal", D = (P) => {
    ge("change blend mode", { op: "update", id: o.id, blendMode: P });
  };
  p(
    "properties.blendMode",
    "blend-mode",
    R,
    Jf.map((P) => ({ value: P, label: () => u(`blend.${P}`) })),
    D
  ), Ne.push(mg(e, {
    kind: "blend",
    current: R,
    disabled: d !== null,
    choose: D
  })), h1(S.advancedInspector, o, d !== null), m1(S.advancedInspector, o, d !== null), g1(S.advancedInspector, o);
  const O = document.createElement("div");
  O.className = "property-flags";
  const E = document.createElement("div");
  E.className = "field checkbox", Ne.push(ss(E, {
    id: "layer-visible",
    label: () => u("properties.visible"),
    checked: o.visible ?? !0,
    disabled: d !== null,
    onChange: (P) => {
      ge("show/hide", { op: "setVisible", id: o.id, visible: P });
    }
  }));
  const A = document.createElement("div");
  A.className = "field checkbox", Ne.push(ss(A, {
    id: "layer-locked",
    label: () => u("properties.locked"),
    checked: o.locked ?? !1,
    disabled: Nr(o, !0) !== null,
    onChange: (P) => {
      ge(P ? "lock layer" : "unlock layer", { op: "setLocked", id: o.id, locked: P });
    }
  })), O.append(E, A), e.append(O);
}
function Rc(e) {
  const t = rs.find((n) => n === e);
  return t ? u(`effects.${t}`) : e.replace(/([A-Z])/g, " $1").replace(/^./, (n) => n.toUpperCase());
}
function h1(e, t, n) {
  const o = t.effects ?? [], r = Ss(e, "Effects"), s = (p) => {
    ge("effects", { op: "update", id: t.id, effects: p });
  };
  for (const [p, h] of o.entries()) {
    const v = document.createElement("div");
    v.className = "effect-row", v.dataset.effect = h.type;
    const g = document.createElement("span");
    g.className = "effect-name", g.textContent = Rc(h.type), rs.some((j) => j === h.type) && (g.dataset.i18n = `effects.${h.type}`), v.append(g);
    const b = Ub(h);
    b.length > 1 && v.classList.add("multi");
    const x = (j) => {
      const k = document.createElement("span");
      k.className = "effect-input-host";
      const R = `effect-${t.id}-${p}-${j.name}`;
      return Ne.push(Ct(k, {
        id: R,
        label: () => `${Rc(h.type)} ${j.name === "degrees" ? u("effects.degrees") : h.type === "invert" && j.name === "amount" ? u("effects.amount") : j.name}`,
        value: String(j.value),
        type: j.kind === "color" ? "text" : "number",
        step: j.kind === "number" ? j.name === "degrees" ? "1" : "0.05" : void 0,
        disabled: n,
        onMount: (D) => {
          D.dataset.field = j.name;
        },
        onCommit: (D) => {
          const O = j.kind === "color" ? D.trim() : Number(D);
          typeof O == "number" && !Number.isFinite(O) || O !== j.value && s(o.map((E, A) => A === p ? { ...E, [j.name]: O } : E));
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
        const D = document.createElement("span");
        D.textContent = k.name, R.append(D, x(k)), j.append(R);
      }
      v.append(j);
    }
    const w = (j) => {
      const k = [...o], R = k[p], D = k[j];
      !R || !D || (k[p] = D, k[j] = R, s(k));
    }, C = (j, k, R, D, O) => {
      const E = document.createElement("span");
      return E.style.display = "contents", Ne.push(lt(E, {
        id: `effect-action-${t.id}-${p}-${j}`,
        className: j,
        label: k,
        title: k,
        icon: R,
        disabled: D,
        onClick: O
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
  const c = (p) => s([...o, Zb(p)]);
  let l = rs[0] ?? "brightness";
  const d = document.createElement("span");
  Ne.push(Ct(d, {
    id: `effect-chooser-${t.id}`,
    label: () => u("effects.choose"),
    value: l,
    className: "effect-chooser",
    disabled: n,
    options: rs.map((p) => ({ value: p, label: () => Rc(p) })),
    onCommit: (p) => {
      l = p;
    }
  }));
  const f = document.createElement("span");
  f.style.display = "contents", Ne.push(lt(f, {
    id: `effect-add-${t.id}`,
    className: "effect-add",
    icon: "ph-plus",
    label: () => u("effects.add"),
    disabled: n,
    onClick: () => {
      const p = S.advancedInspector.querySelector(".effect-chooser");
      p && (l = p.value), c(l);
    }
  })), a.append(d, f), r.append(a), Ne.push(mg(r, { kind: "effects", disabled: n, choose: c }));
}
function m1(e, t, n) {
  const o = Ss(e, "Presets");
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
    d.style.display = "contents", Ne.push(lt(d, {
      id: `preset-apply-${++ao}`,
      label: () => u("common.apply"),
      className: "small",
      disabled: n,
      onClick: () => {
        ge(`apply ${a.name}`, {
          op: "applyPreset",
          id: t.id,
          preset: a.name
        });
      }
    })), c.append(d);
    const f = document.createElement("span");
    f.style.display = "contents", Ne.push(lt(f, {
      id: `preset-remove-${++ao}`,
      label: () => u("common.delete"),
      className: "small",
      onClick: () => {
        ge(`delete ${a.name}`, {
          op: "deletePreset",
          name: a.name
        });
      }
    })), c.append(f), o.append(c);
  }
  const r = document.createElement("div");
  r.className = "inspector-add-row";
  const s = document.createElement("span");
  s.style.display = "contents", Ne.push(lt(s, {
    id: `preset-save-${++ao}`,
    label: () => u("presets.saveStyle"),
    onClick: () => {
      const a = tn();
      Os("presets.saveTitle", "presets.name", "presets.saveButton", (c) => {
        ge(`define ${c}`, {
          op: "definePreset",
          preset: { name: c, properties: ay(t) }
        }, void 0, a);
      });
    }
  })), r.append(s), o.append(r);
}
function g1(e, t) {
  const n = Ss(e, "Slots");
  for (const c of y.slots) {
    const l = document.createElement("div");
    l.className = "slot-row";
    const d = document.createElement("span");
    d.className = "effect-name", d.textContent = `${c.name}${c.required ? " *" : ""}`, d.title = c.description ?? `${c.kind ?? "text"} → ${c.layer}`, c.layer === t.id && d.classList.add("slot-on-this-layer"), l.append(d);
    const f = document.createElement("span");
    f.style.display = "contents", Ne.push(lt(f, {
      id: `slot-edit-${++ao}`,
      label: () => u("common.edit"),
      className: "small slot-edit",
      title: () => u("slots.editHint", { name: c.name }),
      onMount(h) {
        h.dataset.slot = c.name, h.dataset.slotName = c.name;
      },
      onClick: () => v1(l, c)
    })), l.append(f);
    const p = document.createElement("span");
    p.style.display = "contents", Ne.push(lt(p, {
      id: `slot-remove-${++ao}`,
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
  s.style.display = "contents", Ne.push(Ct(s, {
    id: `slot-kind-${++ao}`,
    label: () => u("slots.kind"),
    value: r,
    className: "slot-kind-select",
    options: ["text", "image", "color"].map((c) => ({ value: c, label: c })),
    onCommit: (c) => {
      r = c;
    }
  }));
  const a = document.createElement("span");
  a.style.display = "contents", Ne.push(lt(a, {
    id: `slot-offer-${++ao}`,
    label: () => u("slots.offer"),
    onClick: () => {
      const c = tn();
      Os("slots.createTitle", "slots.name", "slots.createButton", (l) => {
        ge(`offer ${l}`, {
          op: "defineSlot",
          slot: { name: l, layer: t.id, kind: r }
        }, void 0, c);
      });
    }
  })), o.append(s, a), n.append(o);
}
function v1(e, t) {
  e.replaceChildren();
  const n = document.createElement("span"), o = document.createElement("span"), r = document.createElement("span"), s = document.createElement("span"), a = document.createElement("span");
  for (const d of [n, o, r, s, a]) d.style.display = "contents";
  e.append(n, o, r, s, a);
  const c = ++ao;
  Ne.push(Ct(n, {
    id: `slot-edit-name-${c}`,
    label: () => u("slots.name"),
    value: t.name,
    className: "slot-edit-name",
    onCommit: () => {
    }
  })), Ne.push(Ct(o, {
    id: `slot-edit-kind-${c}`,
    label: () => u("slots.kind"),
    value: t.kind ?? "text",
    className: "slot-edit-kind",
    options: ["text", "image", "color"].map((d) => ({ value: d, label: d })),
    onCommit: () => {
    }
  })), Ne.push(Ct(r, {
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
      mt();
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
  Ne.push(lt(s, {
    id: `slot-edit-save-${c}`,
    label: () => u("common.save"),
    className: "small slot-edit-save",
    onClick: () => l(!0)
  })), Ne.push(lt(a, {
    id: `slot-edit-cancel-${c}`,
    label: () => u("common.cancel"),
    className: "small",
    onClick: () => l(!1)
  })), e.addEventListener("keydown", (d) => {
    d.key === "Enter" && (d.preventDefault(), l(!0)), d.key === "Escape" && (d.preventDefault(), d.stopPropagation(), l(!1));
  }), e.querySelector(".slot-edit-name")?.focus();
}
let hl = 0;
async function b1() {
  if (!y.project) return;
  const e = ++hl, t = await Kb(y.project);
  e === hl && (un = t, Wo(), Bt(), Ag());
}
function Nf(e, t, n) {
  const o = t - e.transform.x, r = n - e.transform.y;
  return o === 0 && r === 0 ? null : { op: "move", id: e.id, dx: o, dy: r };
}
function Pf(e, t, n) {
  return t === e.transform.width && n === e.transform.height ? null : { op: "resize", id: e.id, width: t, height: n };
}
function y1(e) {
  if (!("id" in e) || e.op !== "update") return null;
  const t = e.id;
  if (typeof t != "string") return null;
  const n = Object.keys(e).filter((o) => o !== "op" && o !== "id" && o !== "expectedVersion").sort();
  return n.length > 0 ? `update:${t}:${n.join(",")}` : null;
}
function x1(e) {
  if (!y.document) return !1;
  let t = !1;
  for (const n of e)
    if (n.op === "move" || n.op === "resize" || n.op === "rotate") {
      const o = qe($e(y.document)).find(({ layer: r }) => r.id === n.id)?.layer;
      if (!o) continue;
      n.op === "move" ? (o.transform.x += n.dx, o.transform.y += n.dy) : n.op === "resize" ? (o.transform.width = n.width, o.transform.height = n.height) : o.transform.rotation = n.degrees, t = !0;
    }
  return t && (xt(), pi() && zd(Yt())), t;
}
function w1() {
  const e = tn(), t = y.document ? structuredClone(y.document) : null;
  return () => {
    if (!t || !e || !zs(e)) return;
    const n = y.document;
    if (n && Ie(n) === Ie(t)) {
      Ft(), y.document = t, Bt(), xt(), mt();
      return;
    }
    Ce("reload", Ve);
  };
}
function Xg(e, t) {
  if (!zs(e)) return () => {
  };
  const n = w1();
  return x1(t), n;
}
function Tf(e, t, n) {
  return { project: e, document: t.id, layer: n.id, version: Ie(t), text: n.text, runs: n.runs ?? [] };
}
async function j1(e) {
  const t = Hk(e);
  if (!t) return { status: "applied" };
  let n = !1;
  const o = await Pt.outcome("apply runs", async () => {
    const r = e.capture;
    if (y.project !== r.project || y.document?.id !== r.document || y.selection.length !== 1 || y.selection[0] !== r.layer) throw new Error(u("runs.notSent"));
    const s = qe($e(y.document)).find((l) => l.layer.id === r.layer)?.layer;
    if (!s || Nr(s)) throw new Error(u("runs.notSent"));
    const a = await go(r.project, et(r), t, r.version);
    n = !0;
    const c = a.document ?? await hi(r.project, et(r));
    if (y.project !== r.project || y.document?.id !== r.document) throw new Error(u("runs.notSent"));
    kr.delete(Wi(r)), xo(c), xe(u("status.editDone", { version: a.version }));
  });
  return o.status === "applied" ? { status: "applied" } : (Jt("apply runs", o.error), { status: n ? "committed" : o.error instanceof Ye ? "refused" : "unknown", error: n ? u("runs.committed") : o.error instanceof Ye ? _r(o.error) : `${u("runs.failed")} ${String(o.error)}` });
}
async function ge(e, t, n, o = tn()) {
  if (!o) return;
  const r = Xg(o, typeof t == "function" ? [] : [t]);
  let s = !1;
  await Pt.enqueue({
    label: e,
    coalesceKey: typeof t == "function" ? null : y1(t),
    run: async () => {
      const a = yo(o), c = await go(
        o.project,
        et(o),
        typeof t == "function" ? t(a) : t,
        Ie(a)
      );
      s = !0, xe(u("status.editDone", { version: c.version })), c.created?.length && (y.selection = c.created), c.document ? xo(c.document) : await Ve();
    },
    onError: (a) => {
      s || r(), n && n(a), Jt(e, a);
    },
    onSuperseded: r
  });
}
async function S1(e, t) {
  await Nt(e, t);
}
async function Nt(e, t, n, o = n ?? tn()) {
  if (!o || t.length === 0) return;
  const r = Xg(o, t);
  let s = !1;
  await Pt.enqueue({
    label: e,
    coalesceKey: null,
    run: async () => {
      const a = yo(o);
      if (n && !Us(n)) {
        r(), Ft(), xe(u("status.editNotSent"), "error");
        return;
      }
      const c = await Ab(
        o.project,
        et(o),
        e,
        t,
        n?.version ?? Ie(a)
      );
      s = !0, c.created?.length && (y.selection = c.created), xe(u("status.editDone", { version: c.version })), c.document ? xo(c.document) : await Ve();
    },
    onError: (a) => {
      s || r(), Jt(e, a);
    }
  });
}
function Ic(e, t, n, o, r) {
  if (e.preventDefault(), !y.document || S.canvas.getBoundingClientRect().width === 0 || y.drag && y.drag.pointerId !== e.pointerId || o === "resize" && !ll()) return;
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
    version: Ie(y.document),
    generation: ++kd,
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
  }, !k1(y.drag)) {
    fn !== null && Ft(), Rf(y.drag);
    const a = At;
    !y.drag.previewActive && a && a.pending.then(() => {
      y.drag && At === a && Rf(y.drag);
    });
  }
  try {
    s.setPointerCapture?.(e.pointerId);
  } catch {
    e.isTrusted && it();
  }
}
function k1(e) {
  return e.mode !== "move" || !y.document || vs === null || fn !== Ie(y.document) ? !1 : (e.adoptedDelta = vs, e.previewActive = !0, Ld(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0), !0);
}
function Ad(e) {
  return !y.project || !y.document ? null : `${y.project}:${Bn}:${[...e].sort().join(",")}`;
}
function Jg() {
  const e = At;
  if (At = null, !!e) {
    e.baseUrl && !To.includes(e.baseUrl) && URL.revokeObjectURL(e.baseUrl), e.selectionUrl && !To.includes(e.selectionUrl) && URL.revokeObjectURL(e.selectionUrl);
    for (const t of e.items ?? []) To.includes(t.url) || URL.revokeObjectURL(t.url);
  }
}
async function Zg(e) {
  const t = Ad(e);
  if (!t || !y.project || !y.document) return;
  if (At?.key === t) return At.pending;
  Jg();
  const n = y.project, o = Ie(y.document), r = Uo(), s = {
    key: t,
    pending: Promise.resolve()
  };
  return At = s, s.pending = Promise.all([
    $a(Lo(n, o, r, { exclude: e, encode: "fast" })),
    $a(Lo(n, o, r, { only: e, encode: "fast" }))
  ]).then(([a, c]) => {
    if (At !== s) {
      URL.revokeObjectURL(a), URL.revokeObjectURL(c);
      return;
    }
    s.baseUrl = a, s.selectionUrl = c;
  }).catch(() => {
    At === s && (At = null);
  }), s.pending;
}
function Rf(e) {
  if (e.mode === "resize") {
    ni(e);
    return;
  }
  const t = At;
  if (e.previewActive || t?.key !== Ad(e.ids) || !t.baseUrl || !t.selectionUrl) return;
  const n = document.createElement("img");
  n.id = "drag-preview-base", n.className = "drag-preview-image", n.alt = "", n.src = t.baseUrl;
  const o = document.createElement("img");
  o.id = "drag-preview-selection", o.className = "drag-preview-image drag-preview-selection", o.alt = "", o.src = t.selectionUrl, S.overlay.before(n, o), S.canvasImage.classList.add("drag-preview-hidden"), To = [t.baseUrl, t.selectionUrl], e.previewActive = !0, Ld(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
}
function Ft() {
  document.getElementById("drag-preview-base")?.remove(), document.getElementById("drag-preview-selection")?.remove(), document.querySelectorAll("[data-resize-preview-item]").forEach((e) => e.remove()), S.canvasImage.classList.remove("drag-preview-hidden");
  for (const e of To) URL.revokeObjectURL(e);
  To = [], fn = null, vs = null, Jg();
}
function ei(e) {
  return e.handle?.length === 2 && e.origins.length === 1 && e.origins[0]?.layer.type === "image" ? !e.shift : e.shift;
}
function Us(e) {
  if (e.cancelled || e.generation !== kd || !zs(e) || !y.document || Ie(y.document) !== e.version) return !1;
  const t = qe($e(y.document));
  return e.ids.every((n) => {
    const o = t.find((r) => r.layer.id === n);
    return o && ut(o.layer) && Md(t, o.parent) !== null;
  });
}
function ti(e) {
  e.capture.hasPointerCapture?.(e.pointerId) && e.capture.releasePointerCapture(e.pointerId);
}
function it() {
  const e = y.drag?.mode === "resize" ? y.drag : Et;
  e && (e.cancelled = !0, kd += 1, y.drag === e && (y.drag = null), Et = null, ti(e), Ft(), delete S.canvas.dataset.resizePreview, xt());
}
function Qg(e, t, n) {
  const o = cS(
    e.bounds,
    e.origins.length === 1 ? e.origins[0].rotation : 0,
    e.handle ?? "se",
    t,
    n,
    { ratio: ei(e), centre: e.alt },
    e.origins
  ), r = e.measurement;
  return o && r?.height !== void 0 && r.width === o.width && r.epoch === e.epoch && !ei(e) && (o.y += (o.height - r.height) / 2, o.height = r.height), o && Object.values(o).every(Number.isFinite) ? o : null;
}
function ev(e, t) {
  return e.origins.map((n) => ({ origin: n, next: e.origins.length === 1 ? t : Dm(
    { x: n.absoluteX, y: n.absoluteY, width: n.width, height: n.height },
    e.bounds,
    t,
    !0
  ) }));
}
function C1(e, t) {
  const n = e.origins[0];
  if (e.origins.length !== 1 || n?.layer.type !== "text" || ei(e) || e.handle !== "e" && e.handle !== "w" || t.width === e.bounds.width || e.measurement?.width === t.width && e.measurement.epoch === e.epoch) return;
  const o = { width: t.width, epoch: e.epoch, pending: Promise.resolve(), height: void 0 };
  e.measurement = o, o.pending = lp(e.project, n.id, t.width).then((r) => {
    if (!Us(e) || e.measurement !== o || e.epoch !== o.epoch || ei(e)) return;
    const s = Math.max(1, Math.ceil(r.height));
    Number.isFinite(s) && (o.height = s, y.drag === e && Yi(e));
  }).catch(() => {
  });
}
function ns(e) {
  (e.previewActive || fn !== null || document.querySelector(".drag-preview-image")) && Ft(), e.previewActive = !1, S.canvas.dataset.resizePreview = "handles-only";
}
function ni(e) {
  if (!y.document || e.cancelled || !Us(e)) return;
  const t = e.next, n = lS(y.document, e.ids), o = t ? ev(e, t) : [], r = o.some(({ origin: d, next: f }) => [
    { x: d.absoluteX, y: d.absoluteY, width: d.width, height: d.height },
    f
  ].some((p) => {
    const h = qa({ ...p, rotation: d.rotation });
    return h.x < 0 || h.y < 0 || h.x + h.width > y.document.canvas.width || h.y + h.height > y.document.canvas.height;
  })), s = S.canvasImage.getBoundingClientRect(), a = s.width === y.document.canvas.width && s.height === y.document.canvas.height;
  if (!t || !n || r || !a) {
    ns(e);
    return;
  }
  const c = At;
  if (!c || c.key !== Ad(e.ids) || !c.baseUrl) {
    ns(e), Zg(e.ids).then(() => {
      y.drag === e && ni(e);
    });
    return;
  }
  if (!c.items) {
    ns(e), c.itemsPending ??= (async () => {
      const d = [];
      try {
        for (const f of n) d.push({ id: f.id, url: await $a(Lo(e.project, e.version, Uo(), { only: [f.id], encode: "fast" })) });
        if (At !== c) {
          for (const f of d) URL.revokeObjectURL(f.url);
          return;
        }
        c.items = d, y.drag === e && ni(e);
      } catch {
        for (const f of d) URL.revokeObjectURL(f.url);
      }
    })();
    return;
  }
  const l = c.items.map((d) => {
    const f = o.find(({ origin: p }) => p.id === d.id);
    return dS(
      f.origin.layer,
      { x: f.origin.absoluteX, y: f.origin.absoluteY, width: f.origin.width, height: f.origin.height },
      f.next
    );
  });
  if (l.some((d) => !d)) {
    ns(e);
    return;
  }
  if (!e.previewActive) {
    const d = document.createElement("img");
    d.id = "drag-preview-base", d.className = "drag-preview-image", d.alt = "", d.src = c.baseUrl, d.style.objectFit = "contain", S.overlay.before(d);
    for (const f of c.items) {
      const p = document.createElement("img");
      p.className = "drag-preview-image drag-preview-selection", p.dataset.resizePreviewItem = f.id, p.alt = "", p.src = f.url, p.style.objectFit = "contain", S.overlay.before(p);
    }
    S.canvasImage.classList.add("drag-preview-hidden"), To = [c.baseUrl, ...c.items.map((f) => f.url)], e.previewActive = !0;
  }
  for (let d = 0; d < c.items.length; d += 1) {
    const f = document.querySelector(`[data-resize-preview-item="${CSS.escape(c.items[d].id)}"]`), p = l[d];
    f.style.transformOrigin = "0 0", f.style.transform = `matrix(${p[0]},${p[1]},${p[2]},${p[3]},${p[4] * s.width / y.document.canvas.width},${p[5] * s.height / y.document.canvas.height})`;
  }
  S.canvas.dataset.resizePreview = "items";
}
function Yi(e) {
  if (!Us(e)) {
    it();
    return;
  }
  const t = Qg(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
  if (e.invalid = t === null, e.next = t ?? void 0, !t) {
    ns(e);
    return;
  }
  C1(e, t);
  const n = S.overlay.querySelector(".handle-box");
  n && y.document && (n.style.left = `${t.x / y.document.canvas.width * 100}%`, n.style.top = `${t.y / y.document.canvas.height * 100}%`, n.style.width = `${t.width / y.document.canvas.width * 100}%`, n.style.height = `${t.height / y.document.canvas.height * 100}%`), ni(e);
}
function Ld(e, t, n) {
  if (e.mode === "resize") {
    Yi(e);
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
function tv(e) {
  const t = y.drag;
  if (t?.mode !== "resize") return !1;
  if (e.key === "Escape")
    return e.preventDefault(), it(), !0;
  if (e.key !== "Shift" && e.key !== "Alt") return !1;
  const n = e.key === "Shift" ? e.type === "keydown" : e.shiftKey, o = e.key === "Alt" ? e.type === "keydown" : e.altKey;
  return (n !== t.shift || o !== t.alt) && (t.shift = n, t.alt = o, t.epoch += 1, t.measurement = void 0, Yi(t)), !0;
}
window.addEventListener("pointermove", (e) => {
  const t = y.drag;
  if (!t || !y.document || e.pointerId !== t.pointerId) return;
  let n = (e.clientX - t.startX) * Mn(), o = (e.clientY - t.startY) * Mn();
  S.overlay.querySelectorAll(".smart-guide").forEach((s) => s.remove()), t.mode === "move" && ({ dx: n, dy: o } = E1(n, o, t.bounds, t.ids, Mn())), t.mode === "resize" && (t.shift !== e.shiftKey || t.alt !== e.altKey) && (t.shift = e.shiftKey, t.alt = e.altKey, t.epoch += 1, t.measurement = void 0), t.lastDelta = { x: n, y: o }, Ld(t, n, o);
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
    if ((t.shift !== e.shiftKey || t.alt !== e.altKey) && (t.shift = e.shiftKey, t.alt = e.altKey, t.epoch += 1, t.measurement = void 0), t.lastDelta = { x: (e.clientX - t.startX) * Mn(), y: (e.clientY - t.startY) * Mn() }, Yi(t), y.drag = null, Et = t, ti(t), await t.measurement?.pending, !Us(t) || t.invalid) {
      Et === t && it();
      return;
    }
    const r = Qg(t, t.lastDelta.x, t.lastDelta.y);
    if (!r) {
      it();
      return;
    }
    if (r.x === t.bounds.x && r.y === t.bounds.y && r.width === t.bounds.width && r.height === t.bounds.height) {
      Et = null, Ft(), xt();
      return;
    }
    const s = [];
    for (const { origin: a, next: c } of ev(t, r)) {
      const l = c.x - a.absoluteX, d = c.y - a.absoluteY;
      (l !== 0 || d !== 0) && s.push({ op: "move", id: a.id, dx: l, dy: d }), (c.width !== a.width || c.height !== a.height) && s.push({ op: "resize", id: a.id, width: c.width, height: c.height });
    }
    if (Et = null, !s.length) {
      Ft(), xt();
      return;
    }
    fn = t.previewActive ? t.version + 1 : null, vs = null, await Nt("resize selection", s, t), delete S.canvas.dataset.resizePreview;
    return;
  }
  y.drag = null, ti(t);
  const n = Math.round(t.lastDelta?.x ?? (e.clientX - t.startX) * Mn()), o = Math.round(t.lastDelta?.y ?? (e.clientY - t.startY) * Mn());
  if (n === 0 && o === 0) {
    fn === null && Ft();
    return;
  }
  if (fn = Ie(y.document) + 1, vs = t.mode === "move" ? { x: (t.adoptedDelta?.x ?? 0) + n, y: (t.adoptedDelta?.y ?? 0) + o } : null, t.mode === "move")
    Nt("move selection", t.ids.map((r) => ({ op: "move", id: r, dx: n, dy: o })), void 0, t);
  else {
    const r = S.canvas.getBoundingClientRect(), s = r.left + (t.bounds.x + t.bounds.width / 2) / y.document.canvas.width * r.width, a = r.top + (t.bounds.y + t.bounds.height / 2) / y.document.canvas.height * r.height, c = (Math.atan2(e.clientY - a, e.clientX - s) - Math.atan2(t.startY - a, t.startX - s)) * 180 / Math.PI;
    Nt("rotate selection", t.origins.map((l) => ({ op: "rotate", id: l.id, degrees: Math.round((l.rotation + c) * 10) / 10 })), void 0, t);
  }
});
window.addEventListener("pointercancel", (e) => {
  y.drag?.pointerId === e.pointerId && it();
});
window.addEventListener("lostpointercapture", (e) => {
  y.drag?.pointerId === e.pointerId && it();
}, !0);
window.addEventListener("blur", it);
function E1(e, t, n, o, r) {
  if (!y.document) return { dx: e, dy: t };
  const s = 6 * r, a = qe($e(y.document));
  let c = n;
  if (o.length === 1) {
    const E = a.find(({ layer: P }) => P.id === o[0]), A = E ? js(a, E.parent) : null;
    E && A && (c = qa({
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
    const P = js(a, A);
    if (!P) continue;
    const _ = qa({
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
    for (const _ of E) for (const F of A) {
      const B = F - _;
      Math.abs(B) <= s && (!P || Math.abs(B) < Math.abs(P.delta)) && (P = { delta: B, target: F });
    }
    return P;
  }, g = v(l, f), b = v(d, p);
  g && (e += g.delta, er("vertical", g.target)), b && (t += b.delta, er("horizontal", b.target));
  const x = c.x + e, w = x + c.width, C = h.filter((E) => E.right <= x + s).sort((E, A) => A.right - E.right)[0], j = h.filter((E) => E.left >= w - s).sort((E, A) => E.left - A.left)[0];
  if (C && j) {
    const A = C.right + (j.left - C.right - c.width) / 2 - x;
    Math.abs(A) <= s && (e += A, er("vertical", C.right), er("vertical", j.left));
  }
  const k = c.y + t, R = k + c.height, D = h.filter((E) => E.bottom <= k + s).sort((E, A) => A.bottom - E.bottom)[0], O = h.filter((E) => E.top >= R - s).sort((E, A) => E.top - A.top)[0];
  if (D && O) {
    const A = D.bottom + (O.top - D.bottom - c.height) / 2 - k;
    Math.abs(A) <= s && (t += A, er("horizontal", D.bottom), er("horizontal", O.top));
  }
  return { dx: e, dy: t };
}
function er(e, t) {
  if (!y.document) return;
  const n = document.createElement("div");
  n.className = `smart-guide ${e}`, e === "vertical" ? n.style.left = `${t / y.document.canvas.width * 100}%` : n.style.top = `${t / y.document.canvas.height * 100}%`, S.overlay.append(n);
}
function Ws() {
  if (!y.document) return [];
  const e = qe($e(y.document));
  return e.flatMap(({ layer: t, parent: n }) => {
    if (!y.selection.includes(t.id)) return [];
    const o = js(e, n);
    return o ? [{
      layer: t,
      x: t.transform.x + o.x,
      y: t.transform.y + o.y,
      width: t.transform.width,
      height: t.transform.height
    }] : [];
  });
}
function N1(e = Ws()) {
  if (e.length === 0) return null;
  if (e.length === 1) {
    const t = e[0];
    return { x: t.x, y: t.y, width: t.width, height: t.height };
  }
  return gd(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function nv(e = Ws()) {
  return e.length === 0 ? null : gd(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function Dd(e) {
  const t = e.getBoundingClientRect();
  return { left: t.left, top: t.top, width: t.width, height: t.height };
}
function Rr() {
  const e = S.stageViewport.getBoundingClientRect();
  return {
    left: e.left + S.stageViewport.clientLeft,
    top: e.top + S.stageViewport.clientTop,
    width: S.stageViewport.clientWidth,
    height: S.stageViewport.clientHeight
  };
}
function P1() {
  const e = Rr();
  return { x: e.left + e.width / 2, y: e.top + e.height / 2 };
}
function ov() {
  if (!y.document) return;
  Cd.reposition(), S.stageViewport.classList.add("has-canvas"), S.stageViewport.classList.toggle("at-fit", y.zoom === null), S.stage.classList.add("has-canvas");
  const e = Vs(), t = vd(y.document.canvas, y.zoom ?? Hs(e)), n = Rr();
  fl = { width: n.width, height: n.height };
  const o = Vm(n, e, Vg, window.devicePixelRatio || 1), r = Dg(o, Lg(t));
  Td = { insets: e, margins: r, pasteboard: o }, Ja = t.scale, Ro = t, Oo = { x: e.left + r.left, y: e.top + r.top }, S.canvas.style.width = `${t.width}px`, S.canvas.style.height = `${t.height}px`, S.canvas.style.margin = `${r.top}px ${r.right}px ${r.bottom}px ${r.left}px`, S.canvas.style.setProperty("--canvas-scale", String(t.scale)), S.stage.style.width = `${e.left + r.left + t.width + r.right + e.right}px`, S.stage.style.height = `${e.top + r.top + t.height + r.bottom + e.bottom}px`, $g(t);
}
function T1() {
  S.stageViewport.classList.remove("has-canvas", "at-fit"), S.stage.classList.remove("has-canvas"), S.stage.style.width = "", S.stage.style.height = "", S.canvas.style.margin = "";
}
let Mc = null;
function R1() {
  const e = window.devicePixelRatio || 1;
  if (Mc?.density !== e) {
    const t = document.createElement("div");
    t.className = "stage-scroll-probe", t.style.cssText = "position:absolute;top:0;left:0;width:100px;height:100px;overflow:scroll;visibility:hidden;contain:strict", document.body.append(t), Mc = { density: e, x: t.offsetWidth - t.clientWidth, y: t.offsetHeight - t.clientHeight }, t.remove();
  }
  return Mc;
}
function I1() {
  if (!y.document) return { x: 0, y: 0 };
  const e = Vs(), t = vd(y.document.canvas, y.zoom ?? Hs(e));
  return {
    x: e.left + (S.stageViewport.clientWidth - e.left - e.right - t.width) / 2,
    y: e.top + (S.stageViewport.clientHeight - e.top - e.bottom - t.height) / 2
  };
}
function $d(e) {
  const t = window.devicePixelRatio || 1, n = (o) => Math.round(o * t) / t;
  S.stageViewport.scrollLeft = n(Oo.x - e.x), S.stageViewport.scrollTop = n(Oo.y - e.y), In = { left: S.stageViewport.scrollLeft, top: S.stageViewport.scrollTop }, Vr(!0);
}
function Ks() {
  if (!y.document || !In) return !1;
  const e = S.stageViewport.scrollLeft, t = S.stageViewport.scrollTop;
  return Math.abs(e - In.left) < 0.75 && Math.abs(t - In.top) < 0.75 ? !1 : (In = { left: e, top: t }, y.pan = { x: Oo.x - e, y: Oo.y - t }, !0);
}
function Od(e) {
  const t = e === null ? u("canvas.zoomFit") : `${ye(Math.round(e * 100))}%`;
  S.zoomValue.textContent !== t && (S.zoomValue.textContent = t);
}
function Ir() {
  y.document && (jn(), Ks(), ov(), $d(y.pan ?? I1()), Od(y.zoom), S.zoomValue.title = y.zoom === null ? u("canvas.zoomFitPercent", { percent: ye(Math.round(Hs() * 100)) }) : u("canvas.zoomResetFit"), Vr());
}
function Xi() {
  !y.document || S.canvas.hidden || (y.zoom === null && (y.pan = null), Ir(), Wn());
}
function rv() {
  _n !== 0 && window.cancelAnimationFrame(_n), _n = 0, yt = null, S.canvas.style.transform = "", S.canvas.classList.remove("camera-moving"), window.clearTimeout(lo), lo = 0, Bs.clearWaiting(), Rn.clearWaiting(), pl = null, In = null, Td = null, Ro = null, St.layout(null), dn();
}
function Wn() {
  window.clearTimeout(lo), lo = window.setTimeout(() => {
    lo = 0, jn(), c1(), Vr(), dn();
  }, o1), dn();
}
function Ji() {
  if (!y.document || S.canvas.hidden) return null;
  const e = yt;
  if (e) {
    if (e.stale) {
      const o = S.canvas.getBoundingClientRect();
      e.left = o.left - e.painted.x, e.top = o.top - e.painted.y, e.view = Rr(), e.stale = !1;
    }
    return e;
  }
  const t = Dd(S.canvas);
  if (t.width <= 0 || t.height <= 0) return null;
  const n = qs();
  return yt = {
    left: t.left,
    top: t.top,
    width: t.width,
    height: t.height,
    view: Rr(),
    from: n,
    zoom: n,
    x: 0,
    y: 0,
    painted: { x: 0, y: 0 },
    zoomed: !1,
    stale: !1
  }, S.canvas.classList.add("camera-moving"), yt;
}
function sv(e) {
  const t = Td;
  if (!t || !y.document) return;
  const n = e.zoomed ? vd(y.document.canvas, e.zoom) : { width: e.width, height: e.height };
  let o = e.view, r = t.margins;
  if (e.zoomed && y.zoom === null) {
    const c = R1();
    o = { ...o, width: Math.max(1, o.width - c.x), height: Math.max(1, o.height - c.y) }, r = Vm(o, t.insets, Vg, window.devicePixelRatio || 1);
  } else e.zoomed && (r = t.pasteboard);
  e.zoomed && "scale" in n && (r = Dg(r, Lg(n)));
  const s = xS(o, n, t.insets, r), a = (c, l) => Math.min(l.max, Math.max(l.min, c));
  e.x = a(e.left + e.x, s.left) - e.left, e.y = a(e.top + e.y, s.top) - e.top;
}
function av() {
  _n === 0 && (_n = window.requestAnimationFrame(() => {
    _n = 0, M1();
  }));
}
function M1() {
  const e = yt;
  e && (S.canvas.style.transform = `translate3d(${e.x}px, ${e.y}px, 0) scale(${e.zoom / e.from})`, e.painted = { x: e.x, y: e.y }, e.zoomed && Od(e.zoom), Vr(!0));
}
function A1(e, t, n) {
  const o = Ji();
  o && (iv(o, o.zoom * e, t, n), av(), Wn());
}
function iv(e, t, n, o) {
  const r = Ua(t), s = r / e.zoom;
  s !== 1 && (e.x = n - e.left - (n - e.left - e.x) * s, e.y = o - e.top - (o - e.top - e.y) * s, e.zoom = r, e.zoomed = !0), sv(e);
}
function L1(e, t) {
  const n = Ji();
  if (!n) {
    S.stageViewport.scrollLeft -= e, S.stageViewport.scrollTop -= t;
    return;
  }
  (e !== 0 || t !== 0) && GC(), n.x += e, n.y += t, sv(n), av(), Wn();
}
function jn() {
  const e = yt;
  e && (e.stale && Ji(), yt = null, _n !== 0 && window.cancelAnimationFrame(_n), _n = 0, S.canvas.style.transform = "", S.canvas.classList.remove("camera-moving"), y.document && (e.zoomed && (y.zoom = e.zoom), y.pan = {
    x: e.left + e.x - e.view.left,
    y: e.top + e.y - e.view.top
  }, ov(), $d(y.pan), Od(y.zoom), S.zoomValue.title = y.zoom === null ? u("canvas.zoomFitPercent", { percent: ye(Math.round(Hs() * 100)) }) : u("canvas.zoomResetFit"), dn()));
}
function Hr(e, t = P1()) {
  if (!y.document) return;
  if (jn(), e === null) {
    y.zoom = null, y.pan = null, Ir(), Wn();
    return;
  }
  const n = Ji();
  n ? (iv(n, e, t.x, t.y), n.zoomed = !0, n.zoom = Ua(n.zoom), jn()) : (y.zoom = Ua(e), Ir()), Wn();
}
function Mr(e) {
  const t = tn();
  if (!y.document || !t || !ut(e)) return;
  S.overlay.querySelector(".inline-text-editor")?.remove();
  const n = qe($e(y.document)), o = n.find(({ layer: l }) => l.id === e.id), r = js(n, o?.parent ?? null);
  if (!r) return;
  const s = document.createElement("textarea");
  s.className = "inline-text-editor", s.value = e.text, s.setAttribute("aria-label", u("canvas.editText")), s.dataset.i18nAttr = "aria-label:canvas.editText", s.style.left = `${(e.transform.x + r.x) / y.document.canvas.width * 100}%`, s.style.top = `${(e.transform.y + r.y) / y.document.canvas.height * 100}%`, s.style.width = `${e.transform.width / y.document.canvas.width * 100}%`, s.style.height = `${e.transform.height / y.document.canvas.height * 100}%`, s.style.transformOrigin = "center", s.style.transform = `rotate(${e.transform.rotation ?? 0}deg)`, s.style.fontFamily = e.fontFamily, s.style.fontSize = `max(12px, calc(${e.fontSize}px * var(--canvas-scale, 1)))`, s.style.lineHeight = String(e.lineHeight ?? 1.2), s.style.textAlign = e.align ?? "left", s.style.color = $C(e.color) ?? "#000000", S.overlay.append(s), y.editingText = { id: e.id, original: e.text }, s.focus(), s.select();
  let a = !1;
  const c = (l) => {
    if (a) return;
    a = !0;
    const d = s.value;
    s.remove(), y.editingText = null, l && d !== e.text ? ge("edit text", { op: "update", id: e.id, text: d }, void 0, t) : xt();
  };
  s.addEventListener("keydown", (l) => {
    l.key === "Escape" ? (l.preventDefault(), c(!1)) : l.key === "Enter" && (l.ctrlKey || l.metaKey) && (l.preventDefault(), c(!0));
  }), s.addEventListener("blur", () => c(!0));
}
function zd(e) {
  Dl(() => D1(e));
}
function D1(e) {
  for (const r of Ac) r();
  Ac = [];
  const t = Ws(), n = N1(t);
  if (!n || e.length === 0) return;
  const o = [
    ["X", n.x, "x"],
    ["Y", n.y, "y"],
    ["W", n.width, "width"],
    ["H", n.height, "height"],
    ["°", e.length === 1 ? e[0]?.transform.rotation ?? 0 : 0, "rotation"]
  ];
  for (const [r, s, a] of o) {
    const c = Ct(S.positionFields, {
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
            Nt("position selection", e.map((h) => ({ op: "move", id: h.id, dx: f, dy: p })));
          } else if (a === "rotation" && e[0])
            ge("rotate layer", { op: "rotate", id: e[0].id, degrees: d });
          else {
            if (a === "width" && e.length === 1 && e[0]?.type === "text" && y.project)
              try {
                const h = tn(), v = await lp(y.project, e[0].id, d);
                Nt("resize text box", [{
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
              } : Dm(h, n, f), g = v.x - h.x, b = v.y - h.y;
              (g || b) && p.push({ op: "move", id: h.layer.id, dx: g, dy: b }), p.push({
                op: "resize",
                id: h.layer.id,
                width: v.width,
                height: v.height
              });
            }
            Nt("resize selection", p);
          }
      }
    });
    Ac.push(c);
  }
}
let Ac = [];
function Kn(e) {
  const t = e ?? !pi();
  if (iy(t), !t) return;
  zd(Yt());
  const o = S.inspector.querySelector(".position-button")?.getBoundingClientRect(), r = S.inspector.getBoundingClientRect().left + 8, s = S.structure.getBoundingClientRect().left, a = (o?.right ?? r + 320) - 320;
  S.positionPopover.style.left = `${Math.max(r, Math.min(s - 332, a))}px`, S.positionPopover.style.top = `${Math.min(window.innerHeight - 520, (o?.bottom ?? 100) + 8)}px`, S.positionPopover.querySelector("[data-canvas-anchor]")?.focus();
}
const cv = "assemblash-layer-clipboard-v1";
function oi() {
  if (!y.project || !y.document || y.selection.length === 0) return !1;
  const e = qe($e(y.document)), t = new Set(y.selection), n = e.filter(({ layer: o, parent: r }) => t.has(o.id) && (!r || !t.has(r))).map(({ layer: o }) => structuredClone(o));
  return sessionStorage.setItem(cv, JSON.stringify({ project: y.project, layers: n })), xe(Ke("editor.copiedLayers", n.length)), n.length > 0;
}
function lv() {
  if (!y.project) return null;
  try {
    const e = JSON.parse(sessionStorage.getItem(cv) ?? "null");
    return e?.project === y.project && Array.isArray(e.layers) ? e.layers : null;
  } catch {
    return null;
  }
}
function dv() {
  const e = lv();
  if (!e || !y.project) {
    xe(u("editor.nothingToPaste"), "error");
    return;
  }
  Nt("paste layers", [{
    op: "insertLayerTree",
    sourceProject: y.project,
    layers: e,
    position: { at: "root" },
    offsetX: 20,
    offsetY: 20
  }]);
}
function ks(e = "delete selection") {
  const t = Yt();
  t.length === 0 || t.some((n) => !ut(n)) || Nt(e, t.map((n) => ({ op: "delete", id: n.id })));
}
function pa(e) {
  if (!y.document || y.selection.length !== 1) return;
  const t = y.selection[0], n = qe($e(y.document)), o = n.find(({ layer: d }) => d.id === t);
  if (!o || !ut(o.layer)) return;
  const r = o.parent ? n.find(({ layer: d }) => d.id === o.parent)?.layer : null, s = r?.type === "group" ? r.children ?? [] : $e(y.document), a = s.findIndex((d) => d.id === t);
  let c = a;
  if (e === "front" && (c = s.length - 1), e === "forward" && (c = Math.min(s.length - 1, a + 1)), e === "backward" && (c = Math.max(0, a - 1)), e === "back" && (c = 0), c === a) return;
  const l = o.parent ? { at: "in", parent: o.parent, index: c } : { at: "root", index: c };
  ge(`send ${e}`, { op: "reorder", id: t, to: l });
}
function Cs(e, t) {
  Lt.open(Fd(Yt()), e, t);
}
function Fd(e) {
  const t = e.length > 0 && e.every(ut), n = e.length === 1 ? e[0] : null, o = [], r = (c, l, d, f = !1) => {
    o.push({ kind: "item", key: c, icon: l, disabled: f, run: d });
  }, s = () => {
    o.push({ kind: "separator" });
  };
  n?.type === "text" && (r("context.editText", "ph-pencil-simple", () => Mr(n), !t), s()), r("context.cut", "ph-scissors", () => {
    oi() && ks("cut layers");
  }, !t), r("context.copy", "ph-copy", () => {
    oi();
  }, e.length === 0), r("context.paste", "ph-clipboard-text", dv, !lv()), r("context.duplicate", "ph-copy-simple", () => {
    Nt("duplicate", e.map((c) => ({ op: "duplicate", id: c.id })));
  }, !t), r("context.delete", "ph-trash", () => ks(), !t), s(), r("context.bringFront", "ph-arrow-line-up", () => pa("front"), !n || !t), r("context.bringForward", "ph-arrow-up", () => pa("forward"), !n || !t), r("context.sendBackward", "ph-arrow-down", () => pa("backward"), !n || !t), r("context.sendBack", "ph-arrow-line-down", () => pa("back"), !n || !t), s(), r("context.group", "ph-stack", () => {
    ge("group", { op: "group", ids: e.map((c) => c.id) });
  }, e.length < 2 || !t), r("context.ungroup", "ph-stack-minus", () => {
    n && ge("ungroup", { op: "ungroup", id: n.id });
  }, n?.type !== "group" || !t);
  const a = e.length > 0 && e.every((c) => c.locked);
  return r(a ? "context.unlock" : "context.lock", a ? "ph-lock-open" : "ph-lock", () => {
    const c = e.filter((l) => !!l.locked === a).map((l) => ({ op: "setLocked", id: l.id, locked: !a }));
    n && c[0] ? ge(a ? "unlock layer" : "lock layer", c[0]) : c.length && Nt(a ? "unlock layers" : "lock layers", c);
  }, !e.length || e.some((c) => Nr(c, !0) !== null)), r(n?.visible === !1 ? "context.show" : "context.hide", n?.visible === !1 ? "ph-eye" : "ph-eye-slash", () => {
    n && ge(n.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: n.id, visible: n.visible === !1 });
  }, !n || !t), r("context.rename", "ph-pencil-simple", () => {
    if (!n) return;
    wo("layers");
    const c = S.layers.querySelector(`[data-id="${CSS.escape(n.id)}"]`);
    c && (c.focus(), c.dispatchEvent(new KeyboardEvent("keydown", { key: "F2", bubbles: !0 })));
  }, !n || !t), s(), r("context.alignLeft", "ph-align-left-simple", () => tr("left"), !t), r("context.alignHorizontalCenters", "ph-align-center-horizontal", () => tr("centerHorizontal"), !t), r("context.alignRight", "ph-align-right-simple", () => tr("right"), !t), r("context.alignTop", "ph-align-top-simple", () => tr("top"), !t), r("context.alignVerticalMiddles", "ph-align-center-vertical", () => tr("centerVertical"), !t), r("context.alignBottom", "ph-align-bottom-simple", () => tr("bottom"), !t), r("context.distributeHorizontally", "ph-columns", () => {
    ge("distribute horizontally", { op: "distribute", ids: e.map((c) => c.id), axis: "horizontal" });
  }, !t || e.length < 3), r("context.distributeVertically", "ph-rows", () => {
    ge("distribute vertically", { op: "distribute", ids: e.map((c) => c.id), axis: "vertical" });
  }, !t || e.length < 3), o;
}
function tr(e) {
  if (!y.document) return;
  const t = Yt(), n = t.map((a) => a.id);
  if (t.length !== 1) {
    ge("align selection", { op: "align", ids: n, edge: e });
    return;
  }
  const o = nv(Ws());
  if (!o) return;
  let r = 0, s = 0;
  e === "left" && (r = -o.x), e === "centerHorizontal" && (r = y.document.canvas.width / 2 - (o.x + o.width / 2)), e === "right" && (r = y.document.canvas.width - (o.x + o.width)), e === "top" && (s = -o.y), e === "centerVertical" && (s = y.document.canvas.height / 2 - (o.y + o.height / 2)), e === "bottom" && (s = y.document.canvas.height - (o.y + o.height)), (r !== 0 || s !== 0) && ge("align layer to canvas", { op: "move", id: t[0].id, dx: r, dy: s });
}
function ri(e) {
  it(), Ce("open", () => Xs(e));
}
const Gs = /* @__PURE__ */ new Map();
let uv = [];
function Zi(e) {
  return e.record.state.document?.name ?? Gs.get(e.id) ?? e.id;
}
const fv = Z("project-tabs-root"), Mo = new vg(fv, () => !Pt.active && Sg()), $1 = bk({
  images: Mo,
  activate: (e) => {
    de.active?.id !== e && (it(), Ce("switch tab", () => Xs(e)));
  },
  close: (e) => {
    it(), Ce("close tab", () => z1(e));
  },
  move: (e, t) => {
    de.move(e, t) && (nn(), Hn());
  }
}, fv);
function nn() {
  $1.setTabs(de.all.map((e) => ({
    id: e.id,
    name: Zi(e),
    active: e === de.active,
    changed: e.changed,
    group: e.group,
    revision: e.record.state.document ? e.record.thumbnailRevision : null
  }))), S.home.setAttribute("aria-pressed", String(de.active === null));
}
async function O1(e) {
  const n = (await cy(e)).pages.map((s) => s.project), o = lk(n, de.all.map((s) => s.id));
  if (o.kind === "empty") {
    xe(u("pageSets.empty", { set: e }), "error");
    return;
  }
  if (o.kind === "tooMany") {
    xe(u("pageSets.tooMany", { set: e, count: o.count, max: o.max }), "error");
    return;
  }
  const r = [];
  try {
    for (const s of o.toOpen) r.push([s, await Il(s, _o(s))]);
  } catch (s) {
    for (const [a] of r) await dp(a).catch(() => !1);
    throw s;
  }
  Ys();
  for (const [s, a] of r) {
    const { entry: c } = de.open(s, () => jd(s));
    c.record.state.document = a, c.record.thumbnailRevision++;
  }
  de.arrange(o.order), de.setGroup(e, o.pages), await Ar(de.find(o.pages[0])), Hn(), xe(u("pageSets.opened", { set: e, count: o.pages.length }));
}
let ml = Promise.resolve();
function pv(e) {
  e.layerQuery = bs, e.historySnapshot = un, e.activeDock = Cr, e.addSection = S.addPanel.classList.contains("collapsed") ? null : Ns, e.templateDraft = Un.draft(), e.templateOpen = e.addSection === "add-template-section" && S.openTemplates.hidden, Ot?.keep();
}
yn.configure({
  status: Ed,
  discard: og,
  canSave: rk,
  failedWrites: () => al,
  async save(e, t) {
    const n = await Pt.outcome("save tabs", async () => {
      if (al !== t || y.drag || Et || y.editingText || document.querySelector("[data-scrubbing], [data-unapplied-paint]") || [...kr.values()].some((s) => s.pending))
        throw new Error("unfinished edit");
      jn(), Ks(), de.active && pv(de.active.record);
      const o = hv();
      await ml, await cp(o);
      const r = bd(await Zf());
      if (r.active !== o.active || JSON.stringify(r.projects) !== JSON.stringify(o.projects))
        throw new Error("the workspace did not confirm the open tabs");
      ok({
        identity: e,
        active: o.active,
        home: !de.active,
        runs: [...kr.values()],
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
function hv() {
  const e = de.serialize();
  return e.active === null && _t !== null && de.has(_t) && (e.active = _t), e;
}
function Hn() {
  const e = hv();
  ml = ml.then(() => cp(e)).catch((t) => {
    console.error("could not save the open tabs", t);
  });
}
function Ys() {
  J1();
  const e = de.active;
  if (!e) return;
  const t = e.record;
  it(), jn(), Ks(), rv(), pv(t), y.drag = null, Lt.close(), Kn(!1), Ft(), mv(), Na++, ul++, hl++, eo.clear();
}
function mv() {
  Qa(null), Pa = null, delete S.canvasImage.dataset.previewName, Za = null, Vn = null, Tr();
}
function Ao(e) {
  de.activate(e?.id ?? null), e && (Pl(e.id), pn.snapshot().visible && (pn.hide(), Ns === "add-fonts-section" && Sn()), S.canvasEmpty.hidden = !0), _t = null;
  const t = e?.record;
  if (y = t?.state ?? wd(null), dg(y.document), ap(y.project, y.document), bs = t?.layerQuery ?? "", un = t?.historySnapshot ?? null, Cr = t?.activeDock ?? "layers", t && !If) {
    If = !0;
    const n = Zr("view");
    if ((n === "history" || n === "activity" || n === "properties") && (Cr = n), !Zt()) {
      const o = Zr("drawer");
      o === "closed" ? t.addSection = null : o && Es.some(([r]) => r === o) && (t.addSection = o);
    }
    S.structure.classList.toggle("dock-closed", Zr("dock") === "closed"), S.dockToggle.setAttribute("aria-expanded", String(ec())), vl = Zr("panels") === "hidden";
  }
  if (Wo(), bo.setCurrentProject(e?.id ?? null), t && t.addSection !== void 0) {
    if (t.addSection === null) Sn();
    else if (t.addSection !== Ns || S.addPanel.classList.contains("collapsed")) {
      const n = Es.find(([o]) => o === t.addSection);
      n && qr(n[0], n[2]);
    }
  }
  nn();
}
async function Xs(e) {
  const t = de.active, n = _t;
  if (e && !de.has(e) && !Vd()) return;
  if (t && t.id === e) {
    y.selection = [], Ft(), await gl();
    return;
  }
  if (Ys(), e === null) {
    Ao(null), hr(), Hn();
    return;
  }
  const o = de.find(e);
  if (o) {
    await Ar(o), Hn();
    return;
  }
  const { entry: r } = de.open(e, () => jd(e));
  try {
    Ao(r), await gl();
  } catch (s) {
    throw de.close(r.id), Ao(null), _t = n, t && de.has(t.id) ? await Ar(t).catch(() => hr()) : hr(), s;
  }
  nn(), Hn();
}
async function Ar(e) {
  Ao(e);
  const t = e.record;
  if (!y.document) {
    await gl(t.templateDraft);
    return;
  }
  try {
    await Ve();
  } catch (n) {
    throw xo(y.document), n;
  }
  await Un.projectChanged(t.templateDraft), t.addSection === "add-template-section" && tc(t.templateOpen), Qi(), nn(), xe(u("projects.opened", { name: Zi(e) }));
}
async function z1(e) {
  const t = de.find(e);
  if (!t) return;
  const n = Zi(t), o = de.active === t;
  o && Ys();
  const { next: r } = de.close(e);
  _t === e && (_t = de.all[0]?.id ?? null), Mo.forget(e), nn();
  const s = Tl(e);
  o && await qg(), await s, Nd(e), await dp(e), o && (r ? await Ar(r) : (Ao(null), hr())), Hn(), xe(u("tabs.closed", { name: n }));
}
async function F1(e) {
  const t = de.find(e);
  if (!t) return;
  const n = de.active === t;
  n && Ys();
  const { next: o } = de.close(e);
  _t === e && (_t = de.all[0]?.id ?? null), Mo.forget(e), Tl(e), Nd(e), mi(e, null), n && (o ? await Ar(o) : (Ao(null), hr())), nn(), Hn();
}
async function _1(e, t, n) {
  const o = n ? { projects: n.tabs.map((s) => s.id), active: n.active } : bd(t);
  for (const s of o.projects)
    if (!(de.has(s) || e && e.size <= no && !e.has(s)))
      try {
        const a = await Il(s, await Ki(s));
        Ps(s, et({ project: s, document: a.id }));
        const { entry: c } = de.open(s, () => jd(s));
        c.record.state.document = a;
        const l = n?.tabs.find((d) => d.id === s && d.document === a.id);
        if (l && n) {
          c.changed = l.changed, c.group = l.group, c.record.state.selection = l.selection, c.record.state.pan = l.pan, c.record.state.zoom = l.zoom === null ? null : Ua(l.zoom), c.record.layerQuery = l.layerQuery, c.record.activeDock = l.activeDock, c.record.addSection = l.addSection, c.record.templateOpen = l.templateOpen, c.record.canvasDrafts = new Map(l.pageCanvases ?? []), l.canvas && c.record.canvasDrafts.set(a.id, l.canvas), l.template && (c.record.templateDraft = { ...l.template, values: new Map(l.template.values) });
          for (const d of n.runs)
            d.capture?.project !== s || d.capture.document !== a.id || !Array.isArray(d.rows) || (d.rows = d.rows.map((f) => ({ ...f, key: ol().key })), kr.set(Wi(d.capture), d));
        }
      } catch (a) {
        console.error(`could not restore the tab of ${s}`, a);
      }
  if (de.size === 0) return;
  const r = de.find(o.active) ?? de.all[0];
  try {
    await Ar(r);
  } catch (s) {
    Jt("open", s);
  }
  nn(), Hn();
}
function Qi() {
  S.renameProject.disabled = !y.project, S.duplicateProject.disabled = !y.project, S.deleteProject.disabled = !y.project, S.reload.disabled = !y.project;
}
async function gl(e = null) {
  try {
    await Ve();
  } catch (t) {
    const n = t instanceof Ye ? t.details : null, o = n && typeof n.pid == "number" ? n.pid : null;
    if (!(t instanceof Ye) || t.code !== "projectLocked" || o === null || !y.project)
      throw t;
    const r = Gs.get(y.project) ?? y.project;
    if (!window.confirm(u("projects.recoverLockConfirm", { pid: o, tab: r }))) throw t;
    await Gb(y.project, o), await Ve(), xe(u("projects.recovered"));
  }
  if (await Un.projectChanged(e), Qi(), nn(), xe(u("projects.opened", { name: y.document?.name ?? y.project ?? "" })), y.project)
    try {
      const t = await Yb(y.project);
      if (t.reclaimedLock) {
        const { pid: n, host: o } = t.reclaimedLock;
        xe(
          u("projects.reclaimedLock", { pid: n, host: o })
        );
      }
    } catch (t) {
      console.error("could not check for an automatically reclaimed lock", t);
    }
}
S.reload.addEventListener("click", () => {
  Ce("reload", async () => {
    await Ve(), xe(u("projects.refreshed"));
  });
});
S.newProject.addEventListener("click", () => {
  bo.setOpen(!1), Eg.open();
});
let _t = null;
async function gv() {
  const e = de.active;
  e && (Ys(), Ao(null), _t = e.id, hr());
}
function _d() {
  if (!de.active) {
    S.canvasEmpty.scrollTop = 0;
    return;
  }
  it(), Ce("home", gv);
}
S.home.addEventListener("click", _d);
Z("home-logo").addEventListener("click", _d);
S.agents.addEventListener("click", () => {
  cl.open();
});
const Es = [
  ["add-text-section", "toolbar.textButton", S.addText],
  ["add-shape-section", "toolbar.elementsButton", S.addShape],
  ["add-upload-section", "toolbar.uploadsButton", S.addImage],
  ["add-template-section", "toolbar.templatesButton", S.templatesToggle],
  ["add-fonts-section", "toolbar.fontsButton", S.addFonts]
];
function vv(e) {
  for (const t of [S.selectTool, S.addText, S.addShape, S.addImage, S.templatesToggle, S.addFonts]) {
    const n = t === e;
    t.classList.toggle("active", n), t.setAttribute("aria-pressed", String(n));
  }
}
let Ns = "add-text-section", If = !1, vl = !1;
function Zt() {
  return window.matchMedia("(max-width: 900px)").matches;
}
function ec() {
  return Zt() ? S.structure.classList.contains("mobile-open") : !S.structure.classList.contains("dock-closed");
}
function Cn(e) {
  e && mo(!1, !1), Zt() ? S.structure.classList.toggle("mobile-open", e) : (S.structure.classList.toggle("dock-closed", !e), y.project && Dr("dock", e ? "open" : "closed")), S.dockToggle.setAttribute("aria-expanded", String(ec()));
}
function fr() {
  return S.workspace.classList.contains("panels-hidden");
}
function mo(e, t = !0) {
  if (e === fr() || e && S.canvas.hidden) return;
  const n = document.activeElement, o = S.templatesPanel, r = n instanceof HTMLElement && [S.addPanel, S.structure, S.inspector, document.getElementById("selection-tools-root"), S.selectTool.closest(".toolrail"), S.positionPopover, o].some((s) => s?.contains(n));
  S.workspace.classList.toggle("panels-hidden", e), y.project && Dr("panels", e ? "hidden" : "shown"), Mb(e), e && (Kn(!1), o.classList.contains("open") && (Un.setOpen(!1), S.openTemplates.hidden = !1), r && (S.canvas.hidden ? S.panelsToggle.getClientRects().length > 0 ? S.panelsToggle : S.home : S.canvas).focus()), t && xe(e ? u("panels.hiddenStatus", { keys: op("panels.toggle") }) : u("panels.shownStatus"));
}
let cs = null;
function qr(e = "add-text-section", t = S.addText) {
  mo(!1, !1), Ns = e, y.project && !Zt() && Dr("drawer", e), Er.setVisible(e === "add-fonts-section");
  const n = document.activeElement;
  n instanceof HTMLButtonElement && !S.addPanel.contains(n) ? cs = n : (S.addPanel.classList.contains("collapsed") || !cs) && (cs = t), S.addPanel.classList.remove("collapsed"), Zt() && Cn(!1);
  const o = Es.find(([r]) => r === e)?.[1] ?? "toolbar.textButton";
  S.addPanelTitle.dataset.i18n = o, S.addPanelTitle.textContent = u(o);
  for (const [r] of Es) {
    const s = document.getElementById(r);
    s && (s.hidden = r !== e);
  }
  tc(e === "add-template-section"), S.addPanel.scrollTop = 0, vv(t);
}
function tc(e = !0) {
  const t = e && Un.isVisible();
  Un.setOpen(t), S.openTemplates.hidden = t;
}
function Sn() {
  y.project && !Zt() && Dr("drawer", "closed"), Er.setVisible(!1), S.addPanel.classList.add("collapsed"), vv(S.selectTool);
}
function B1() {
  const e = cs;
  Sn(), cs = null, e && e.isConnected && e.getClientRects().length > 0 ? e.focus() : S.canvas.hidden || S.canvas.focus();
}
S.addPanelClose.addEventListener("click", Sn);
S.addText.addEventListener("click", () => qr("add-text-section", S.addText));
S.addShape.addEventListener("click", () => qr("add-shape-section", S.addShape));
S.addImage.addEventListener("click", () => qr("add-upload-section", S.addImage));
S.templatesToggle.addEventListener("click", () => qr("add-template-section", S.templatesToggle));
S.addFonts.addEventListener("click", () => {
  Ce("fonts", () => zo());
});
async function zo(e = !1) {
  qr("add-fonts-section", S.addFonts), await Er.reload(), e && Er.focusInstall();
}
async function V1(e) {
  try {
    return ((await Wf()).packs.mono ?? []).find((n) => e.includes(n));
  } catch {
    return;
  }
}
async function H1(e, t) {
  const n = await xy(), o = (e === "caption" ? await V1(n) : void 0) ?? n[0];
  if (!o) {
    xe(u("fonts.noneInstalled"), "error"), await zo(!0);
    return;
  }
  if (!t) return;
  const r = yo(t), s = {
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
  }, l = (await go(
    t.project,
    et(t),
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
    Ie(r)
  )).created?.[0];
  l && (y.selection = [l]);
  const d = { plain: "text.plain", heading: "text.heading", subheading: "text.subheading", body: "text.body", caption: "text.caption" }[e];
  xe(u("editor.addedText", { preset: u(d) })), await Ve();
  const f = xs();
  f?.type === "text" && Mr(f);
}
async function q1(e, t, n) {
  const o = {
    rect: { width: 320, height: 240 },
    ellipse: { width: 320, height: 240 },
    line: { width: 400, height: 24 }
  }[e], r = {
    x: Math.round((n.canvas.width - o.width) / 2),
    y: Math.round((n.canvas.height - o.height) / 2),
    width: o.width,
    height: o.height
  }, s = e === "line" ? { stroke: { color: wg, width: jg } } : { fill: Sd }, a = e === "rect" ? { kind: "rect", cornerRadius: 0 } : { kind: e }, l = (await go(
    t.project,
    et(t),
    {
      op: "create",
      position: { at: "root" },
      transform: r,
      type: "shape",
      shape: a,
      ...s
    },
    Ie(n)
  )).created?.[0];
  l && (y.selection = [l]);
  const d = { rect: "shapes.rectangle", ellipse: "shapes.ellipse", line: "shapes.line" }[e];
  xe(u("editor.addedShape", { kind: u(d) })), await Ve();
}
async function U1(e, t) {
  const n = yo(t), o = 320, r = 240, s = {
    x: Math.round((n.canvas.width - o) / 2),
    y: Math.round((n.canvas.height - r) / 2),
    width: o,
    height: r
  }, c = (await go(
    t.project,
    et(t),
    {
      op: "create",
      position: { at: "root" },
      transform: s,
      type: "shape",
      shape: { kind: "path", d: e },
      fill: Sd
    },
    Ie(n)
  )).created?.[0];
  c && (y.selection = [c]), xe(u("editor.addedPath")), await Ve();
}
S.addPanel.addEventListener("click", (e) => {
  const t = e.target, o = t.closest("[data-text-preset]")?.dataset.textPreset, r = tn();
  o && Ce(`add ${o}`, () => H1(o, r));
  const s = t.closest("[data-shape]")?.dataset.shape;
  (s === "rect" || s === "ellipse" || s === "line") && Fs(`add ${s}`, (a, c) => q1(s, a, c)), s === "path" && r && Os("editor.addPathTitle", "editor.pathDataLabel", "editor.addPathButton", (a) => {
    Ce("add path", () => U1(a, r));
  });
});
S.undo.addEventListener("click", () => {
  Ce("undo", () => bv("undo", fp));
});
S.redo.addEventListener("click", () => {
  Ce("redo", () => bv("redo", ky));
});
async function bv(e, t) {
  const n = y.project;
  if (!n) return;
  const o = mn(), r = zn(), s = await t(n);
  if (await Ki(n), y.project !== n) return;
  const a = ot.get(n)?.root, c = a && r ? ly(a, o, mn(), r, s.pageId ?? null) : null;
  if (c?.list) {
    await Ve(c.page), xe(u(e === "undo" ? "status.undoPagesDone" : "status.redoPagesDone"));
    return;
  }
  xe(u(e === "undo" ? "status.undoDone" : "status.redoDone", { version: s.version })), c && c.page !== r ? await Pd(c.page) : await Ve();
}
S.exportButton.addEventListener("click", () => Cg.open());
dy((e) => bl(
  e,
  e.type === "image/svg+xml" || e.name.toLowerCase().endsWith(".svg") ? "svg" : "image"
));
uy(W1);
function W1(e) {
  Fs("add asset", async (t, n) => {
    const { width: o, height: r } = Lm(e, n.canvas), s = {
      x: Math.round((n.canvas.width - o) / 2),
      y: Math.round((n.canvas.height - r) / 2),
      width: o,
      height: r
    }, a = e.mediaType === "image/svg+xml" ? { op: "create", position: { at: "root" }, transform: s, type: "svg", asset: e.id } : { op: "create", position: { at: "root" }, transform: s, type: "image", asset: e.id, fit: "contain" }, c = await go(t.project, et(t), a, Ie(n));
    c.created?.length && (y.selection = c.created), xe(u("uploads.addedVersion", { name: Cy(e), version: c.version })), await Ve();
  });
}
function yv(e, t) {
  return new Promise((n, o) => {
    Pt.enqueue({
      label: e,
      coalesceKey: null,
      run: async () => {
        try {
          await t(), n();
        } catch (r) {
          const s = r instanceof Ye ? r.code === "malformedRequest" ? r.message : _r(r) : String(r);
          o(new Error(s));
        }
      },
      onError: (r) => o(r instanceof Error ? r : new Error(String(r)))
    });
  });
}
Z("open-generated").addEventListener("click", () => {
  const e = tn();
  if (!e) {
    xe(u("generated.needsProject"), "error");
    return;
  }
  kg.insert((t) => yv("insert generated layer", async () => {
    const n = yo(e), o = await fy(e.project, et(e), t, Ie(n));
    y.selection = [o.layer], xe(u("generated.addedVersion", { version: o.version })), await Ve();
  }));
});
function bl(e, t, n) {
  e && Fs(t === "svg" ? "add vector" : "add image", async (o, r) => {
    S.uploadFeedback.textContent = u("uploads.uploading", { name: e.name });
    try {
      const s = await ui(o.project, et(o), e), a = s.asset.mediaType === "image/svg+xml" || t === "svg", { width: c, height: l } = Lm(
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
      }, h = await go(
        o.project,
        et(o),
        p,
        s.version
      );
      h.created?.length && (y.selection = h.created), xe(u("uploads.addedVersion", { name: e.name, version: h.version })), S.uploadFeedback.textContent = u("uploads.added", { name: e.name }), await Ve();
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
    bl(t, t.type === "image/svg+xml" ? "svg" : "image");
    return;
  }
  const o = {
    x: (e.clientX - n.left) / n.width * y.document.canvas.width - 150,
    y: (e.clientY - n.top) / n.height * y.document.canvas.height - 100
  };
  bl(t, t.type === "image/svg+xml" ? "svg" : "image", o);
});
function wo(e) {
  Cr = e, y.project && Dr("view", e), Bt();
}
S.historyShortcut.addEventListener("click", () => wo("history"));
S.dockToggle.addEventListener("click", () => {
  const e = !ec();
  Cn(e), e && (Zt() && Sn(), S.layersTab.focus());
});
S.selectTool.addEventListener("click", () => {
  y.document && (Sn(), Un.setOpen(!1), Zt() && Cn(!1), S.canvas.focus());
});
S.positionClose.addEventListener("click", () => Kn(!1));
S.positionPopover.addEventListener("click", (e) => {
  const t = e.target.closest(
    "[data-canvas-anchor], [data-layout]"
  ), n = t?.dataset.canvasAnchor;
  if (n && !t.disabled && y.selection.length > 0 && y.document) {
    const a = Ws(), c = nv(a);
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
    for (const v of Yt())
      f.push({ op: "move", id: v.id, dx: p - c.x, dy: h - c.y });
    Kn(!1), S1(`place layer ${t.title.toLowerCase()}`, f);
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
  s && (Kn(!1), ge("arrange layers", s));
});
document.addEventListener("pointerdown", (e) => {
  const t = e.target;
  pi() && !S.positionPopover.contains(t) && !S.inspector.contains(t) && Kn(!1), Lt.isOpen() && !S.contextMenu.contains(t) && Lt.close();
});
S.openTemplates.addEventListener("click", () => {
  if (!Un.isVisible()) {
    xe(u("editor.noSlotsHint")), Sn(), wo("properties"), Cn(!0);
    return;
  }
  tc(!0), S.templatesPanel.scrollIntoView({ block: "nearest" });
});
S.templatesClose.addEventListener("click", () => tc(!1));
S.zoomOut.addEventListener("click", () => Hr(qs() / 1.2));
S.zoomIn.addEventListener("click", () => Hr(qs() * 1.2));
S.zoomValue.addEventListener("click", () => Hr(null));
S.zoom100.addEventListener("click", () => Hr(1));
S.zoomFit.addEventListener("click", () => Hr(null));
S.panelsToggle.addEventListener("click", () => mo(!fr()));
S.editCanvas.addEventListener("click", () => {
  Lt.close(), y.selection = [], Bt(), xt(), mt(), wo("properties"), mo(!1, !1), Cn(!0);
});
function xv(e) {
  if (!(e.ctrlKey || e.metaKey) || (e.preventDefault(), y.drag || S.overlay.querySelector(".selection-marquee"))) return;
  const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? e.deltaY * 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? e.deltaY * S.stageViewport.clientHeight : e.deltaY, n = Math.exp(-t * Math.log(1.1) / 100);
  A1(n, e.clientX, e.clientY);
}
S.stageViewport.addEventListener("wheel", xv, { passive: !1 });
Z("rulers").addEventListener("wheel", (e) => {
  if (e.ctrlKey || e.metaKey) xv(e);
  else {
    const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? S.stageViewport.clientHeight : 1, [n, o] = e.shiftKey && e.deltaX === 0 ? [e.deltaY, 0] : [e.deltaX, e.deltaY];
    S.stageViewport.scrollBy(n * t, o * t);
  }
}, { passive: !1 });
S.stageViewport.addEventListener("scroll", () => {
  !y.document || S.canvas.hidden || !Ks() || (yt && (yt.stale = !0), Wn(), yt || Vr(!0));
}, { passive: !0 });
function wv() {
  S.structure.classList.remove("mobile-open"), Zt() && (Er.setVisible(!1), S.addPanel.classList.add("collapsed")), S.dockToggle.setAttribute("aria-expanded", String(ec()));
}
const K1 = new MutationObserver(Xi);
for (const e of [S.workspace, S.addPanel, S.structure])
  K1.observe(e, { attributes: !0, attributeFilter: ["class"] });
const Lc = S.statusChromeRoot.querySelector(".notice-stack");
Lc && new ResizeObserver(() => {
  const e = Lc.offsetHeight;
  S.workspace.style.setProperty("--notice-height", `${e}px`), S.workspace.toggleAttribute("data-notice", e > 0), Xi();
}).observe(Lc);
window.addEventListener("resize", () => {
  Xi(), wv();
});
const G1 = new ResizeObserver(Xi);
G1.observe(S.stageViewport);
wv();
let Lr = !1, ar = null, Bd = !1, jv = !1, pr = null;
window.addEventListener("keydown", (e) => {
  ["Shift", "Control", "Alt", "Meta"].includes(e.key) || (Bd = !0);
}, { capture: !0 });
window.addEventListener("pointerdown", () => {
  Bd = !1;
}, { capture: !0 });
window.addEventListener("focusin", () => {
  jv = Bd;
}, { capture: !0 });
S.stageViewport.addEventListener("pointermove", (e) => {
  e.pointerType !== "touch" && (pr = { x: e.clientX, y: e.clientY });
}, { passive: !0 });
S.stageViewport.addEventListener("pointerleave", () => {
  pr = null;
});
S.canvas.addEventListener("blur", () => {
  delete S.canvas.dataset.pointerFocus;
});
function Y1() {
  if (!pr) return !1;
  const e = document.elementFromPoint(pr.x, pr.y);
  return e !== null && S.stageViewport.contains(e);
}
function X1(e) {
  e.pointerType !== "touch" && (pr = { x: e.clientX, y: e.clientY }), !(!y.document || S.canvas.hidden) && (si(e.target) || (S.canvas.dataset.pointerFocus = "", document.activeElement !== S.canvas && S.canvas.focus({ preventScroll: !0 })));
}
window.addEventListener("keyup", (e) => {
  tv(e) || e.code === "Space" && (Lr && e.preventDefault(), Lr = !1, S.stageViewport.classList.remove("pan-ready"));
});
window.addEventListener("blur", () => {
  Lr = !1, S.stageViewport.classList.remove("pan-ready"), ar?.();
});
S.stageViewport.addEventListener("pointerdown", (e) => {
  if (X1(e), e.button !== 1 && !(Lr && e.button === 0)) {
    jn();
    return;
  }
  e.preventDefault(), e.stopPropagation(), ar?.();
  let t = { x: e.clientX, y: e.clientY };
  S.stageViewport.classList.add("panning");
  const n = (s) => {
    s.pointerId === e.pointerId && (L1(s.clientX - t.x, s.clientY - t.y), t = { x: s.clientX, y: s.clientY });
  }, o = () => {
    window.removeEventListener("pointermove", n), window.removeEventListener("pointerup", r), window.removeEventListener("pointercancel", r), window.removeEventListener("blur", o), S.stageViewport.classList.remove("panning"), ar === o && (ar = null), yt && (jn(), Wn());
  }, r = (s) => {
    if (s.pointerId !== e.pointerId || (o(), e.button !== 0 || s.type !== "pointerup")) return;
    const a = (c) => {
      c.preventDefault(), c.stopPropagation();
    };
    window.addEventListener("click", a, { capture: !0, once: !0 }), window.setTimeout(() => window.removeEventListener("click", a, { capture: !0 }), 0);
  };
  ar = o, window.addEventListener("pointermove", n), window.addEventListener("pointerup", r), window.addEventListener("pointercancel", r), window.addEventListener("blur", o, { once: !0 });
}, { capture: !0 });
const J1 = uS(
  S.stage,
  S.overlay,
  () => !!(y.document && !y.drag && !Et && !y.editingText && !Lr && !ar && !Lt.isOpen() && !pi()),
  (e, t) => {
    !e.length && !y.selection.length || (y.selection = t ? [.../* @__PURE__ */ new Set([...y.selection, ...e])] : e, Bt(), mt(), xt());
  }
), Z1 = 'button, a[href], summary, [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="tab"], [role="treeitem"]', Sv = 'dialog, [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]';
function Q1(e) {
  if (!y.document || S.canvas.hidden || y.editingText || dt.isOpen() || Lt.isOpen()) return !1;
  const t = e instanceof Element ? e : null;
  return !t || t === document.body || t === document.documentElement ? !0 : si(t) || t.closest(Sv) ? !1 : t === S.canvas || !jv && Y1() ? !0 : S.stageViewport.contains(t) && !t.closest(Z1);
}
function si(e) {
  const t = e;
  return t ? t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable : !1;
}
function kv() {
  if (y.drag || Et || y.editingText || dt.isOpen() || ur.isOpen()) return;
  const e = [], t = (s, a, c, l = "commands.actions") => {
    const d = Yf.find((f) => f.label === s);
    e.push({
      id: s,
      label: u(s),
      group: u(l),
      icon: a,
      run: c,
      hint: d ? op(d.id) : void 0
    });
  };
  t("projects.newButton", "ph-plus", () => S.newProject.click()), t("settings.openButton", "ph-gear-six", () => S.settings.click()), t("shortcuts.title", "ph-keyboard", ur.shortcuts), t("agents.dialogTitle", "ph-plugs-connected", () => S.agents.click()), t("fonts.openTools", "ph-text-aa", () => {
    Ce("fonts", () => zo());
  });
  const n = y.document;
  if (n) {
    t("home.button", "ph-house", _d), t("export.openButton", "ph-export", () => S.exportButton.click()), t("projects.reloadButton", "ph-arrows-clockwise", () => S.reload.click()), S.undo.disabled || t("history.undo", "ph-arrow-counter-clockwise", () => S.undo.click()), S.redo.disabled || t("history.redo", "ph-arrow-clockwise", () => S.redo.click()), t("shortcuts.panelsToggle", "ph-sidebar", () => S.panelsToggle.click()), t("editor.canvasSizeBackground", "ph-frame-corners", () => S.editCanvas.click());
    for (const { name: s, label: a, icon: c } of py) t(a, c, () => tp(s), "view.menu");
    for (const [s, a] of [
      ["properties", "properties.tab"],
      ["layers", "layers.tab"],
      ["history", "history.tab"],
      ["activity", "activity.tab"]
    ])
      t(a, "ph-sidebar-simple", () => {
        Zt() && Sn(), Cn(!0), wo(s);
      });
    for (const [, s, a] of Es)
      a !== S.addFonts && t(s, "ph-plus", () => a.click());
    for (const s of Fd(Yt()))
      s.kind === "item" && !s.disabled && t(s.key, s.icon, s.run, "editor.selectionTools");
    t("canvas.zoomFitButton", "ph-corners-out", () => S.zoomFit.click(), "canvas.zoomLabel");
    for (const s of [25, 50, 100, 200, 400, 800])
      e.push({
        id: `zoom-${s}`,
        group: u("canvas.zoomLabel"),
        label: `${s}%`,
        icon: "ph-magnifying-glass",
        run: () => Hr(s / 100)
      });
  }
  for (const s of de.all)
    e.push({
      id: `tab-${s.id}`,
      group: u("commands.open"),
      label: Zi(s),
      icon: "ph-tabs",
      keywords: s.id,
      run: () => {
        s !== de.active && ri(s.id);
      }
    });
  for (const s of uv) {
    const a = s.name || s.id;
    de.has(s.id) || e.push({
      id: `project-${s.id}`,
      group: u("projects.recentLabel"),
      label: a,
      keywords: s.id,
      icon: "ph-folder-open",
      run: () => ri(s.id)
    }), s.isTemplate && e.push({
      id: `template-${s.id}`,
      group: u("home.useTemplate"),
      label: a,
      keywords: s.id,
      icon: "ph-copy",
      run: () => Hd(s.id, a)
    });
  }
  if (n)
    for (const [s, { layer: a }] of qe($e(n)).entries())
      e.push({
        id: `layer-${a.id}`,
        group: u("layers.tab"),
        icon: "ph-stack",
        label: Rv(a, s),
        keywords: a.type === "text" ? a.text.slice(0, 160) : a.type,
        run: () => {
          y.document?.id === n.id && Iv(a.id);
        }
      });
  const o = xs(), r = o?.type === "text" && ut(o);
  for (const s of so.families)
    e.push({
      id: `font-${s}`,
      group: u(r ? "commands.font" : "commands.browseFont"),
      label: s,
      icon: "ph-text-aa",
      run: () => {
        r && o === xs() && ut(o) ? o.fontFamily !== s && ge("change font", { op: "update", id: o.id, fontFamily: s }) : Ce("fonts", async () => {
          await zo();
          const a = document.querySelector(`#font-list [data-family="${CSS.escape(s)}"]`);
          a && (a.tabIndex = -1, a.focus());
        });
      }
    });
  Lt.close(), Kn(!1), ur.open(e);
}
Z("command-palette").addEventListener("click", kv);
window.addEventListener("keydown", (e) => {
  if (ur.isOpen() || yn.busy() || e.isComposing || e.defaultPrevented) return;
  const t = (d) => eu(d, e).length > 0, n = e.target instanceof Element && e.target.closest(Sv);
  if (!n && !dt.isOpen() && !y.editingText && !y.drag && !Et && (t("commands") || t("shortcuts") && !si(e.target))) {
    e.preventDefault(), t("commands") ? kv() : ur.shortcuts();
    return;
  }
  if (!y.project && e.key !== "Escape" || n && !dt.isOpen() && !Lt.isOpen() || tv(e)) return;
  if (e.key === "Escape" && Et) {
    e.preventDefault(), it();
    return;
  }
  const o = eu("panels.toggle", e);
  if (o.includes("global")) {
    e.preventDefault(), mo(!fr());
    return;
  }
  if (si(e.target)) return;
  if (o.includes("canvas") && e.target === S.canvas && !S.canvas.hidden && !y.editingText && !dt.isOpen() && !Lt.isOpen() && !S.templatesPanel.classList.contains("open") && !(document.activeElement instanceof Element && document.activeElement.closest("[data-resize-handle], .rotation-handle"))) {
    e.preventDefault(), mo(!fr());
    return;
  }
  if (e.target instanceof Element && e.target.closest("button[data-text-align]") && (e.key === "Enter" || e.code === "Space")) return;
  if (e.code === "Space") {
    if (!Q1(e.target)) return;
    Lr = !0, S.stageViewport.classList.add("pan-ready"), e.preventDefault();
    return;
  }
  if (t("rulers")) {
    if (S.canvas.hidden) return;
    e.preventDefault(), tp("rulers");
    return;
  }
  if (t("undo") || t("redo")) {
    e.preventDefault(), (e.shiftKey ? S.redo : S.undo).click();
    return;
  }
  if (t("copy")) {
    e.preventDefault(), oi();
    return;
  }
  if (t("cut")) {
    e.preventDefault(), Yt().every(ut) && oi() && ks("cut layers");
    return;
  }
  if (t("paste")) {
    e.preventDefault(), dv();
    return;
  }
  if (t("duplicate")) {
    e.preventDefault();
    const d = Yt();
    d.length && d.every(ut) && Nt("duplicate", d.map((f) => ({ op: "duplicate", id: f.id })));
    return;
  }
  if (t("group") || t("ungroup")) {
    e.preventDefault();
    const d = Yt();
    if (e.shiftKey) {
      const f = d.length === 1 && d[0]?.type === "group" ? d[0] : null;
      f && ge("ungroup", { op: "ungroup", id: f.id });
    } else d.length > 1 && d.every(ut) && ge("group", { op: "group", ids: d.map((f) => f.id) });
    return;
  }
  if (t("context")) {
    e.preventDefault();
    const d = S.canvas.getBoundingClientRect();
    Cs(d.left + d.width / 2, d.top + d.height / 2);
    return;
  }
  if (e.key === "Escape") {
    if (Lt.isOpen()) {
      Lt.close(), S.canvas.focus();
      return;
    }
    if (dt.isOpen()) {
      dt.close();
      return;
    }
    if (!S.addPanel.classList.contains("collapsed") && !fr()) {
      e.preventDefault(), B1();
      return;
    }
    y.selection = [], Lt.close(), Kn(!1), Bt(), xt(), mt();
    return;
  }
  const r = xs(), s = Yt();
  if (t("edit") && r?.type === "text" && ut(r)) {
    e.preventDefault(), Mr(r);
    return;
  }
  if (s.length === 0 || s.some((d) => !ut(d))) return;
  if (t("delete")) {
    e.preventDefault(), ks();
    return;
  }
  const a = e.shiftKey ? 10 : 1, l = {
    ArrowLeft: [-a, 0],
    ArrowRight: [a, 0],
    ArrowUp: [0, -a],
    ArrowDown: [0, a]
  }[e.key];
  l && (t("nudge") || t("nudgeLarge")) && (e.preventDefault(), Nt("nudge selection", s.map((d) => ({
    op: "move",
    id: d.id,
    dx: l[0],
    dy: l[1]
  }))));
});
function hr() {
  it(), mo(!1, !1), Nl(null), S.canvas.hidden = !0, S.canvasControlsRoot.hidden = !0, S.canvasHints.hidden = !0, rv(), T1(), mv(), Ns === "add-fonts-section" && Sn(), Un.setOpen(!1), S.canvasEmpty.hidden = !1, pn.show(), Qi(), S.undo.disabled = !0, S.redo.disabled = !0, S.version.textContent = "–", Bt(), xt(), mt();
}
function Vd() {
  return de.size < Sr ? !0 : (xe(u("home.tabLimit", { max: Sr }), "error"), !1);
}
async function Cv(e) {
  try {
    return await nc(e), !0;
  } catch (t) {
    const n = t instanceof Ye ? _r(t) : String(t);
    return xe(u("home.createdClosed", { id: e, error: n }), "error"), pn.refresh(), !1;
  }
}
async function Ev(e, t) {
  try {
    await Promise.all([as.pause(e), Mo.pause(e), Tl(e), qg()]);
    const n = await t();
    return as.forget(e), Mo.forget(e), pn.forget(e), Gs.delete(e), n;
  } catch (n) {
    throw Pl(e), as.resume(e), Mo.resume(e), n;
  }
}
function Nv(e, t) {
  Os("projects.renameTitle", "common.name", "projects.rename", (n) => {
    Ce("rename project", async () => {
      const o = await Ev(e, () => wy(e, n));
      xe(u("projects.renamed", { oldName: t ?? e, newName: n }));
      const r = de.find(e);
      r && de.rename(e, o.project) && (r.record.state.project = o.project, ZC(e, o.project), Nd(e), mi(e, null), _t === e && (_t = o.project), Pl(o.project), Hn()), await nc(), r && de.active === r && (bo.setCurrentProject(o.project), await Ve()), nn();
    });
  });
}
function Hd(e, t) {
  Os("projects.duplicateTitle", "common.name", "projects.duplicate", (n) => {
    Ce("copy project", async () => {
      if (!Vd()) return;
      const o = await hy(e, n);
      await Cv(o.id) && xe(u("projects.duplicated", { name: t ?? e, newName: o.id }));
    });
  });
}
function Pv(e, t) {
  const n = t && t !== e ? `${t} (${e})` : e, o = u("projects.deleteConfirm", { name: n });
  window.confirm(o) && Ce("delete project", async () => {
    await Ev(e, () => Ey(e)), await F1(e), xe(u("projects.deleted", { name: n })), await nc();
  });
}
S.renameProject.addEventListener("click", () => {
  const e = y.project;
  e && (dt.isOpen() && dt.close(), Nv(e, y.document?.name ?? null));
});
S.duplicateProject.addEventListener("click", () => {
  const e = y.project;
  e && (dt.isOpen() && dt.close(), Hd(e, y.document?.name ?? null));
});
S.deleteProject.addEventListener("click", () => {
  const e = y.project;
  e && (dt.isOpen() && dt.close(), Pv(e, y.document?.name ?? null));
});
function ai(e = no + 1) {
  return fi("", e, { sort: "modified" });
}
async function Tv() {
  try {
    bo.setPageSets(await Jb());
  } catch (e) {
    console.error("could not read the page sets", e);
  }
}
async function nc(e, t = !1) {
  e && (S.search.value = "");
  const n = S.search.value.trim(), o = await (n ? fi(n) : ai());
  qd(o.projects, n, o.unreadable), t || (Tv(), e ? await Xs(e) : await pn.refresh(n ? void 0 : o));
}
function qd(e, t, n = []) {
  Mv = xd({ projects: [...e], unreadable: [...n] }), t || (uv = e);
  for (const o of e) o.name && Gs.set(o.id, o.name);
  bo.setProjects(e, t, y.project, n);
}
let ii = [], An = [], Js = !1, Ta = 0, Ra = !1;
function Rv(e, t) {
  if (e.name) return e.name;
  const n = kl(e), o = n === "rect" ? "shapes.rectangle" : n === "ellipse" ? "shapes.ellipse" : n === "path" ? "shapes.path" : n === "line" ? "shapes.line" : e.type === "text" ? "toolbar.textButton" : "editor.layerGeneric";
  return `${u(o)} ${ye(t + 1)}`;
}
function Mf(e) {
  const t = /* @__PURE__ */ new Map();
  for (const [n, { layer: o }] of qe($e(e)).entries())
    t.set(o.id, Rv(o, n));
  return t;
}
function Wo() {
  const e = y.document, t = /* @__PURE__ */ new Map();
  function n(o) {
    const r = de.find(o.project)?.record.state.document;
    if (!(!r || r.id !== o.documentId))
      return t.has(r) || t.set(r, Mf(r)), t.get(r);
  }
  Vb({
    agents: ii,
    polling: Js,
    workspace: wj(An, Gs, e ? void 0 : n),
    project: e && y.project ? jj(An, y.project, e.id, un, Mf(e)) : []
  });
}
function yl(e) {
  ii = e, zc(e.length);
}
async function Af(e) {
  return y.project !== e.project && await Xs(e.project), y.project !== e.project ? !1 : !y.document || y.document.id !== e.documentId ? (xe(u("activity.layerMissing"), "error"), !1) : !0;
}
function Iv(e) {
  const t = y.document && my(y.document, e);
  if (!t) {
    xe(u("activity.layerMissing"), "error");
    return;
  }
  y.selection = [e], xt(), mt(), Bt(), Zt() && Cn(!1), jn();
  const n = qs(), o = Vs();
  y.pan = {
    x: (S.stageViewport.clientWidth + o.left - o.right) / 2 - (t.x + t.width / 2) * n,
    y: (S.stageViewport.clientHeight + o.top - o.bottom) / 2 - (t.y + t.height / 2) * n
  }, $d(y.pan), Wn(), S.canvas.focus({ preventScroll: !0 });
}
Eb({
  open() {
    if (!y.project) {
      gy();
      return;
    }
    Zt() && Sn(), Cn(!0), wo("activity"), document.getElementById("activity-tab")?.focus();
  },
  focus(e) {
    Ce("focus layer", async () => {
      !e.canFocus || !e.layerId || !await Af(e) || Iv(e.layerId);
    });
  },
  undo(e) {
    Ce("undo agent step", async () => {
      if (!(!e.canUndo || !await Af(e))) {
        try {
          const t = await fp(e.project, {
            agentTransaction: e.transaction,
            expectedVersion: e.version
          });
          xe(u("status.undoDone", { version: t.version }));
        } catch (t) {
          if (t instanceof Ye && (t.code === "agentStepChanged" || t.code === "versionConflict")) {
            await Ve(), Ud(), xe(u("activity.agentStepChanged"), "error");
            return;
          }
          throw t;
        }
        await Ve();
      }
    });
  }
});
async function Ud() {
  const e = ++Ta, t = An, n = ii;
  try {
    const o = await vy();
    if (e !== Ta || o.type !== "snapshot") return;
    n === ii && yl(o.agents);
    const r = An;
    An = xj(o.activity, t, r);
    for (const { id: s, record: a } of de.all) {
      const c = An.find((l) => l.project === s && l.documentId === a.state.document?.id);
      c && !r.some((l) => l.transaction === c.transaction && l.project === s) && Ln(!1, { project: s, documentId: c.documentId, edit: c });
    }
    Wo();
  } catch {
    e === Ta && Js && Av();
  }
}
function eE(e) {
  switch (e.type) {
    case "agents":
      yl(e.agents), jy(e.agents);
      return;
    case "snapshot":
      Ta++, yl(e.agents), An = e.activity.slice().reverse(), Ln(Ra), Ra && is(), Ra = !0;
      break;
    case "project": {
      const t = e.activity;
      An = yj(An, t);
      const n = y.project === t.project && uo();
      if (Ln(!1, { project: t.project, documentId: t.documentId, edit: t }), t.project === y.project && y.document && t.documentId !== y.document.id && is(), n) return;
      break;
    }
    case "assets":
      Ln(!1, e);
      break;
    case "workspace":
      is(), Ud(), Ln(!0);
      return;
  }
  Wo();
}
let Mv = "", Lf = !0;
async function Av() {
  if (Lf)
    try {
      const { count: e } = await by();
      (!Ra || Js) && zc(e);
    } catch (e) {
      e instanceof Ye && e.code.startsWith("http4") && (Lf = !1, zc(null));
    }
}
let Wt = null;
function tE(e) {
  return e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || e instanceof HTMLElement && e.isContentEditable;
}
document.addEventListener("input", (e) => {
  e.target === S.search || e.target instanceof Node && S.canvasEmpty.contains(e.target) || tE(e.target) && (Wt = e.target);
}, !0);
document.addEventListener("change", (e) => {
  e.target === Wt && (Wt = null);
}, !0);
document.addEventListener("focusout", (e) => {
  e.target === Wt && (Wt = null);
}, !0);
function nE() {
  return Wt instanceof Node && !Wt.isConnected && (Wt = null), Wt instanceof HTMLInputElement && Wt.type === "number" && Ot?.form.contains(Wt) ? !1 : Wt !== null;
}
function Lv() {
  return document.visibilityState === "visible" && !yn.busy() && !ur.isOpen() && !document.querySelector("[data-scrubbing]") && !y.drag && !Et && !yt && !y.editingText && !nE() && ys() && !document.body.classList.contains("stopped");
}
function uo() {
  return !yg && Lv();
}
const Dt = /* @__PURE__ */ new Map();
let Zs = !1, xl = 0, wl, jl = !1, Jr = 0;
function Ln(e, t) {
  if (ys()) {
    if (e)
      for (const { id: n, record: o } of de.all) {
        const r = o.state.document;
        r && !Dt.has(n) && Dt.set(n, { project: n, documentId: r.id });
      }
    t && de.has(t.project) && Dt.set(t.project, t), (!t || t.project !== y.project) && (Zs = !0, xl++), oc();
  }
}
function oc(e = 0) {
  jl || document.visibilityState !== "visible" || !ys() || !Zs && !Dt.size || (window.clearTimeout(wl), !e && uo() ? sE() : wl = window.setTimeout(() => oc(), e || 100));
}
document.addEventListener("visibilitychange", () => {
  !y.project && document.visibilityState === "visible" ? Ln(!1) : oc(), y.project && document.visibilityState === "visible" && is();
});
async function oE(e) {
  const { project: t, documentId: n, edit: o } = e, r = de.find(t), s = r?.record.state.document;
  if (!r || !s || n !== s.id) return;
  const a = r === de.active, c = a ? un : r.record.historySnapshot;
  if (o && o.transaction === c?.entries.at(-1)?.transaction && o.version === Ie(s)) return;
  const l = await Pt.outcome(a ? "follow" : "follow tab", async () => {
    const d = await hi(t, et({ project: t, document: n }));
    if (de.find(t) !== r || d.id !== n) return;
    if (!Lv() || Pt.size) {
      Dt.get(t) === e && Dt.set(t, { ...e });
      return;
    }
    const f = Ie(s) === Ie(d) && JSON.stringify(s) === JSON.stringify(d);
    if (r === de.active)
      f ? Bg() : xo(d), o?.actor.kind === "agent" && o.version === Ie(d) && Lb([...o.created, ...o.changed], o.actor.detail ?? null, f ? s : d);
    else {
      if (f) return;
      const p = r.record;
      p.state.document = d, p.thumbnailRevision++;
      const h = new Set(qe($e(d)).map(({ layer: v }) => v.id));
      p.state.selection = p.state.selection.filter((v) => h.has(v)), p.historySnapshot = null, de.markChanged(t), y.project || Wo(), nn();
    }
  }, { background: !0 });
  if (l.status === "refused") {
    const d = l.error;
    if (d instanceof Ye && d.code === "noSuchProject") {
      Zs = !0;
      return;
    }
    if (d instanceof Ye && d.code === "noSuchPage") {
      r === de.active && Br(t);
      return;
    }
    throw d;
  }
}
async function rE() {
  const e = xl, t = S.search.value.trim(), n = await ai();
  if (!uo()) return;
  if (pn.refresh(n, !0), !S.projectMenu.parentElement.hasAttribute("data-open")) {
    const s = t ? await fi(t) : n;
    if (!uo() || t !== S.search.value.trim()) return;
    xd(s) !== Mv && qd(s.projects, t, s.unreadable);
  }
  let o = n.projects, r = no + 1;
  for (; o.length === r && de.all.some((s) => !o.some((a) => a.id === s.id)); )
    if (r *= 2, o = (await ai(r)).projects, !uo()) return;
  for (const { id: s, record: a } of de.all) {
    const c = a.state.document, l = o.find((d) => d.id === s);
    c && l && l.documentId === c.id && l.version !== Ie(c) && !Dt.has(s) && Dt.set(s, { project: s, documentId: c.id });
  }
  e === xl && (Zs = !1);
}
async function sE() {
  jl = !0;
  try {
    const e = y.project && Dt.get(y.project), t = [...Dt.values()];
    e && t.sort((n, o) => +(o === e) - +(n === e));
    for (const n of t) {
      if (!uo()) break;
      Dt.get(n.project) === n && (await oE(n), Dt.get(n.project) === n && uo() && Dt.delete(n.project));
    }
    Zs && uo() && await rE(), Jr = 0;
  } catch {
    Jr = Math.min(5e3, Jr ? Jr * 2 : 300);
  } finally {
    jl = !1, oc(Jr);
  }
}
const aE = Sj({
  receive: eE,
  polling(e) {
    Js = e, Wo(), is();
  },
  poll() {
    document.visibilityState === "visible" && (Ud(), Ln(!1), y.project && ot.get(y.project) && Br(y.project));
  }
});
S.shutdown.addEventListener("click", () => {
  window.confirm(u("projects.stopConfirm")) && Ce("stop", async () => {
    await yy(), aE(), window.clearTimeout(wl), S.shutdown.disabled = !0, document.body.classList.add("stopped"), xe(u("app.stopped"));
  });
});
Ce("start", async () => {
  const [e, t] = await Promise.all([AC, MC]), n = bd(t).projects.length === 0 ? requestAnimationFrame(() => pn.showLoading()) : null, o = await IC;
  n !== null && cancelAnimationFrame(n), S.shutdown.hidden = !e.canShutdown, Pr = wS(e.version), Z("setting-version").textContent = e.version, Z("setting-executable").textContent = e.executable ?? "—";
  const r = Tv();
  Av(), Tg();
  const s = "error" in o ? null : o;
  s && qd(s.projects, "", s.unreadable);
  const a = await sk();
  if (await _1(s ? new Set(s.projects.map((c) => c.id)) : null, t, a?.view), a?.view.home && de.active && await gv(), de.active || (nn(), Qi(), "error" in o ? pn.showError(o.error) : pn.show(o)), await Promise.all([r, qC]), a) {
    const c = a.canvasDropped ? ` ${u("updates.canvasDropped")}` : "";
    a.view.tabs.some((l) => de.find(l.id)?.record.state.document?.id !== l.document) ? xe(`${u("updates.partial")}${c}`, "error") : (og(), xe(
      `${u(a.rolledBack ? "updates.restored" : "updates.completed", { version: e.version })}${c}`,
      a.rolledBack ? "error" : "info"
    ));
  } else xe(u("status.ready", { version: e.version }));
});
