import { m as cp, n as Gc, c as Jn, u as rt, a as vi, b as lp, d as Cb, O as Ha, g as Wo, F as Eb, e as Nb, f as dp, A as up, P as _t, i as Pb, h as bi, j as _l, C as fp, k as pp, l as hp, R as mp, o as gp, s as vp, p as Tb, q as Rb, r as Mb, t as Ib, v as Ab, w as Lb, x as $b, y as Db, z as Ob, B as zb, D as pu, E as Fb, G as bc, H as _b, I as Bb, J as Vb, K as hu, L as mu, M as Hb, N as qa, Q as Ge, S as qb, T as Re, U as Ua, V as Ub, W as Vo, X as bp, Y as Wb, Z as Wa, _ as yi, $ as Yc, a0 as Kb, a1 as yp, a2 as Gb, a3 as gu, a4 as Yb, a5 as Xb, a6 as Jb, a7 as xp, a8 as Ea, a9 as ln, aa as Zb, ab as Qb, ac as wp, ad as ey, ae as xi, af as ty, ag as ny, ah as oy, ai as ry, aj as sy, ak as jp, al as Ko, am as Bl, an as ay, ao as wi, ap as Vl, aq as iy, ar as Sp, as as hs, at as vu, au as bu, av as kp, aw as Be, ax as Ie, ay as ws, az as Ka, aA as cy, aB as ly, aC as yu, aD as dy, aE as Hl, aF as uy, aG as Cp, aH as ms, aI as Xc, aJ as ji, aK as Ga, aL as Mn, aM as fy, aN as ls, aO as Wr, aP as Ep, aQ as py, aR as hy, aS as my, aT as gy, aU as vy, aV as Np, aW as kr, aX as Pp, aY as by, aZ as Si, a_ as xu, a$ as yy, b0 as xy, b1 as wy, b2 as jy, b3 as wu, b4 as Sy, b5 as ky, b6 as Un, b7 as Cy, b8 as Tp, b9 as Rp, ba as Bs, bb as Mp, bc as Lo, bd as Ey, be as Ip, bf as Ny, bg as Py, bh as Ap, bi as Ty, bj as ql, bk as Ry, bl as Go, bm as Ul, bn as Vs, bo as My, bp as Iy, bq as Ay, br as Lp, bs as Wl, bt as Ly, bu as $y, bv as Dy, bw as Oy, bx as zy, by as Fy, bz as Kl, bA as $p, bB as _y, bC as By, bD as Vy, bE as Hy, bF as qy, bG as Dp, bH as Uy, bI as Wy, bJ as Op, bK as Ky, bL as Gl, bM as zp, bN as Yl, bO as Gy, bP as Fp, bQ as Yy, bR as Xy, bS as Xl, bT as ki, bU as Jy, bV as _p, bW as Zy, bX as Qy, bY as ex, bZ as ju, b_ as tx, b$ as nx, c0 as ox, c1 as rx, c2 as sx, c3 as ax, c4 as ix, c5 as cx, c6 as lx, c7 as dx, c8 as Bp, c9 as ux, ca as fx, cb as px, cc as Jc, cd as hx, ce as mx, cf as gx, cg as vx, ch as bx, ci as Su, cj as yx, ck as xx, cl as wx } from "./chunk-main.js";
import { K as Ya, r as m, M as jx, z as Ci, p as Cr, t as On, N as Sx, O as kx, f as ye, u as ie, C as Vp, F as Yo, Q as Jl, j as i, B as ae, a as Fe, c as We, x as Ze, b as tn, S as zt, E as Cx, i as Wn, V as Ei, D as Xa, P as Yt, v as Hp, W as qp, X as Ex, Y as Nx, Z as Px, _ as Zl, $ as Ql, U as kn, a0 as ko, d as bt, w as Mt, g as mt, k as Qe, I as Qt, a1 as Ja, l as Tx, H as Ni, a2 as Kr, h as Up, a3 as Rx, e as Pi, A as pn, R as dr, a4 as ku, a5 as Na, L as Wp, m as qe, n as Ae, T as J, o as re, G as je, a6 as Mx, J as ed } from "./chunk-mantine-root.js";
import { u as Ix, I as Ut, T as Cu, S as pe } from "./chunk-Title.js";
import { t as f, formatCount as Ke, formatNumber as ge, getLocale as vo, readNumber as Kp, numberText as Ax, setLocale as Lx } from "./i18n.js";
function Za(e, t) {
  return (n) => {
    if (typeof n != "string" || n.trim().length === 0) throw new Error(t);
    return `${e}-${n}`;
  };
}
function $x(e, t) {
  return e in t ? Ya(t[e]) : Ya(e);
}
function Dx(e, t) {
  const n = e.map((o) => ({
    value: o,
    px: $x(o, t)
  }));
  return n.sort((o, r) => o.px - r.px), n;
}
function mr(e) {
  return typeof e == "object" && e !== null ? "base" in e ? e.base : void 0 : e;
}
function po(e, t, n) {
  return t === void 0 && n === void 0 ? e : t !== void 0 && n === void 0 ? Math.max(e, t) : Math.min(t === void 0 && n !== void 0 ? e : Math.max(e, t), n);
}
function Ox(e, t) {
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
function pr(e) {
  const t = m.useRef(e);
  return m.useEffect(() => {
    t.current = e;
  }), m.useMemo(() => ((...n) => t.current?.(...n)), []);
}
function Ti(e, t) {
  const { delay: n, flushOnUnmount: o, leading: r, maxWait: s } = typeof t == "number" ? {
    delay: t,
    flushOnUnmount: !1,
    leading: !1,
    maxWait: void 0
  } : t, a = pr(e), c = m.useRef(0), l = m.useRef(0), d = m.useRef(null), u = m.useMemo(() => {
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
        p.flush = j, p.cancel = k, c.current = window.setTimeout(C, n), y();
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
        c.current = window.setTimeout(k, n), y();
        return;
      }
      p._hasPendingCallback = !0;
      const x = () => {
        c.current !== 0 && (g(), a(...h));
      }, w = () => {
        g();
      };
      p.flush = x, p.cancel = w, c.current = window.setTimeout(x, n), y();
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
    o ? u.flush() : u.cancel();
  }, [u, o]), u;
}
function zx(e, t) {
  return jx("(prefers-color-scheme: dark)", e === "dark", t) ? "dark" : "light";
}
const Fx = (e) => (e + 1) % 1e6;
function _x() {
  const [, e] = m.useReducer(Fx, 0);
  return e;
}
function Bx(e, t, n) {
  const o = m.useEffectEvent(t);
  m.useEffect(() => (window.addEventListener(e, o, n), () => window.removeEventListener(e, o, n)), [e]);
}
function Gp(e) {
  return {
    x: po(e.x, 0, 1),
    y: po(e.y, 0, 1)
  };
}
function Yp(e, t, n = "ltr") {
  const o = m.useRef(!1), r = m.useRef(!1), s = m.useRef(0), a = m.useRef(null), [c, l] = m.useState(!1);
  return m.useEffect(() => (o.current = !0, () => {
    a.current?.();
  }), []), {
    ref: m.useCallback((d) => {
      const u = ({ x: j, y: k }) => {
        cancelAnimationFrame(s.current), s.current = requestAnimationFrame(() => {
          if (o.current && d) {
            d.style.userSelect = "none";
            const N = d.getBoundingClientRect();
            if (N.width && N.height) {
              const L = po((j - N.left) / N.width, 0, 1);
              e({
                x: n === "ltr" ? L : 1 - L,
                y: po((k - N.top) / N.height, 0, 1)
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
      }, y = (j) => {
        v(), j.preventDefault(), x(j);
      }, x = (j) => u({
        x: j.clientX,
        y: j.clientY
      }), w = (j) => {
        j.cancelable && j.preventDefault(), v(), C(j);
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
    active: c
  };
}
function Vx(e, t) {
  if (!e || !t) return !1;
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n += 1) if (!Ox(e[n], t[n])) return !1;
  return !0;
}
function Hx(e) {
  const t = m.useRef([]), n = m.useRef(0);
  return Vx(t.current, e) || (t.current = e, n.current += 1), [n.current];
}
function Eu(e, t) {
  m.useEffect(e, Hx(t));
}
function qx(e, t, n = { autoInvoke: !1 }) {
  const o = m.useRef(null), r = pr(e), s = m.useCallback((...c) => {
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
function Ux(e) {
  const t = m.useRef(void 0);
  return m.useEffect(() => {
    t.current = e;
  }, [e]), t.current;
}
function Wx() {
  const [e, t] = m.useState(!1);
  return Ci(() => {
    t(typeof window < "u" && !Kx() && "EyeDropper" in window);
  }, []), {
    supported: e,
    open: m.useCallback((n = {}) => e ? new window.EyeDropper().open(n) : Promise.resolve(void 0), [e])
  };
}
function Kx() {
  return navigator.userAgent.includes("OPR");
}
function Gx(e, t, n) {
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
function Yx() {
  const [e, t] = m.useState(!1);
  return m.useEffect(() => t(!0), []), e;
}
function Xx(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function yc(e) {
  return e.current ? e.current.scrollHeight : "auto";
}
function Qa(e) {
  return typeof e == "number" && e > 0;
}
function Jx({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    height: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, c = m.useEffectEvent(() => o?.()), l = m.useEffectEvent(() => n?.()), d = m.useRef(null), [u, p] = m.useState(r ? {} : a), [h, v] = m.useState(r ? "entered" : "exited"), g = (j) => {
    On.flushSync(() => p(j));
  }, y = (j) => {
    g((k) => ({
      ...k,
      ...j
    }));
  }, x = (j) => {
    const k = e ?? Xx(j);
    return { transition: `height ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, w = m.useRef(0);
  Cr(() => {
    w.current += 1;
    const j = w.current, k = () => w.current === j;
    e !== 0 && c(), r ? window.requestAnimationFrame(() => {
      !k() || !d.current || (On.flushSync(() => v("entering")), y({
        willChange: "height",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !d.current) return;
        const N = yc(d);
        if (!Qa(N)) {
          g({}), v("entered"), l();
          return;
        }
        y({
          ...x(N),
          height: N
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!k() || !d.current) return;
      On.flushSync(() => v("exiting"));
      const N = yc(d);
      if (!Qa(N)) {
        g(a), v("exited"), l();
        return;
      }
      y({
        ...x(N),
        willChange: "height",
        height: N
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
        const k = yc(d);
        k === u.height ? g({}) : y({ height: k }), v("entered"), l();
      } else u.height === 0 && (g(a), v("exited"), l());
  };
  return {
    state: h,
    getCollapseProps: (j) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: cp(d, j?.ref),
      onTransitionEnd: C,
      style: {
        boxSizing: "border-box",
        ...j?.style,
        ...u
      }
    })
  };
}
function Zx(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function xc(e) {
  return e.current ? e.current.scrollWidth : "auto";
}
function Qx({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    width: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, c = m.useEffectEvent(() => o?.()), l = m.useEffectEvent(() => n?.()), d = m.useRef(null), [u, p] = m.useState(r ? {} : a), [h, v] = m.useState(r ? "entered" : "exited"), g = (j) => {
    On.flushSync(() => p(j));
  }, y = (j) => {
    g((k) => ({
      ...k,
      ...j
    }));
  }, x = (j) => {
    const k = e ?? Zx(j);
    return { transition: `width ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, w = m.useRef(0);
  Cr(() => {
    w.current += 1;
    const j = w.current, k = () => w.current === j;
    e !== 0 && c(), r ? window.requestAnimationFrame(() => {
      !k() || !d.current || (On.flushSync(() => v("entering")), y({
        willChange: "width",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !d.current) return;
        const N = xc(d);
        if (!Qa(N)) {
          g({}), v("entered"), l();
          return;
        }
        y({
          ...x(N),
          width: N
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!k() || !d.current) return;
      On.flushSync(() => v("exiting"));
      const N = xc(d);
      if (!Qa(N)) {
        g(a), v("exited"), l();
        return;
      }
      y({
        ...x(N),
        willChange: "width",
        width: N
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
        const k = xc(d);
        k === u.width ? g({}) : y({ width: k }), v("entered"), l();
      } else u.width === 0 && (g(a), v("exited"), l());
  };
  return {
    state: h,
    getCollapseProps: (j) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: cp(d, j?.ref),
      onTransitionEnd: C,
      style: {
        boxSizing: "border-box",
        ...j?.style,
        ...u
      }
    })
  };
}
function Xp() {
  return typeof process < "u" && process.env, "development";
}
function Jp(e) {
  const t = /* @__PURE__ */ new Map();
  return (...n) => {
    const o = JSON.stringify(n);
    if (t.has(o)) return t.get(o);
    const r = e(...n);
    return t.set(o, r), r;
  };
}
function ew(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
function Pa(e, t = document) {
  const n = t.querySelector(e);
  if (n) return n;
  const o = t.querySelectorAll("*");
  for (let r = 0; r < o.length; r += 1) {
    const s = o[r];
    if (s.shadowRoot) {
      const a = Pa(e, s.shadowRoot);
      if (a) return a;
    }
  }
  return null;
}
function In(e, t = document) {
  const n = [], o = t.querySelectorAll(e);
  n.push(...Array.from(o));
  const r = t.querySelectorAll("*");
  for (let s = 0; s < r.length; s += 1) {
    const a = r[s];
    if (a.shadowRoot) {
      const c = In(e, a.shadowRoot);
      n.push(...c);
    }
  }
  return n;
}
function xn(e) {
  if (!e) return document;
  const t = e.getRootNode();
  return t instanceof ShadowRoot || t instanceof Document ? t : document;
}
function Hs(e, t) {
  return typeof e == "boolean" ? e : t.autoContrast;
}
function Nu(e) {
  const t = document.createElement("style");
  return t.setAttribute("data-mantine-styles", "inline"), t.innerHTML = "*, *::before, *::after {transition: none !important;}", t.setAttribute("data-mantine-disable-transition", "true"), e && t.setAttribute("nonce", e), document.head.appendChild(t), () => document.querySelectorAll("[data-mantine-disable-transition]").forEach((o) => o.remove());
}
function tw({ keepTransitions: e } = {}) {
  const t = m.useRef(Gc), n = m.useRef(-1), o = m.use(Sx), r = kx(), s = m.useRef(r?.());
  if (!o) throw new Error("[@mantine/core] MantineProvider was not found in tree");
  const a = (p) => {
    o.setColorScheme(p), t.current = e ? () => {
    } : Nu(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, c = () => {
    o.clearColorScheme(), t.current = e ? () => {
    } : Nu(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, l = zx("light", { getInitialValueInEffect: !1 }), d = o.colorScheme === "auto" ? l : o.colorScheme, u = m.useCallback(() => a(d === "light" ? "dark" : "light"), [a, d]);
  return m.useEffect(() => () => {
    t.current?.(), window.clearTimeout(n.current);
  }, []), {
    colorScheme: o.colorScheme,
    setColorScheme: a,
    clearColorScheme: c,
    toggleColorScheme: u
  };
}
function ei(e, t) {
  return Array.isArray(e) ? [...e].reduce((n, o) => ({
    ...n,
    ...ei(o, t)
  }), {}) : typeof e == "function" ? e(t) : e ?? {};
}
const nw = {
  transitionDuration: 200,
  transitionTimingFunction: "ease",
  animateOpacity: !0,
  orientation: "vertical",
  keepMounted: !0,
  keepMountedMode: "activity"
}, Zp = ye((e) => {
  const { children: t, expanded: n, transitionDuration: o, transitionTimingFunction: r, style: s, onTransitionEnd: a, onTransitionStart: c, animateOpacity: l, keepMounted: d, keepMountedMode: u, ref: p, orientation: h, ...v } = ie("Collapse", nw, e), g = Vp(), y = Yo(), x = Jl(), w = y.respectReducedMotion && x ? 0 : o, C = (h === "horizontal" ? Qx : Jx)({
    expanded: n,
    transitionDuration: w,
    transitionTimingFunction: r,
    onTransitionEnd: a,
    onTransitionStart: c,
    keepMounted: !1
  });
  if (w === 0)
    return d === !0 && (u === "display-none" || g !== "test") ? u === "display-none" ? /* @__PURE__ */ i.jsx(ae, {
      ...v,
      style: {
        ...ei(s, y),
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
  return d === !1 ? k = j ? null : t : d === !0 ? k = u === "display-none" ? t : /* @__PURE__ */ i.jsx(m.Activity, {
    mode: j ? "hidden" : "visible",
    children: t
  }) : k = t, /* @__PURE__ */ i.jsx(ae, {
    ...v,
    ...C.getCollapseProps({
      style: {
        opacity: n || !l ? 1 : 0,
        transition: l ? `opacity ${w}ms ${r}` : "none",
        ...ei(s, y),
        ...d && u === "display-none" && j ? { display: "none" } : {}
      },
      ref: p
    }),
    children: k
  });
});
Zp.displayName = "@mantine/core/Collapse";
const [ow, nn] = Jn("ScrollArea.Root component was not found in tree");
function bo(e, t) {
  const n = m.useEffectEvent(t);
  Ci(() => {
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
function rw(e) {
  const { style: t, ...n } = e, o = nn(), [r, s] = m.useState(0), [a, c] = m.useState(0), l = !!(r && a);
  return bo(o.scrollbarX, () => {
    const d = o.scrollbarX?.offsetHeight || 0;
    o.onCornerHeightChange(d), c(d);
  }), bo(o.scrollbarY, () => {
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
function sw(e) {
  const t = nn(), n = !!(t.scrollbarX && t.scrollbarY);
  return t.type !== "scroll" && n ? /* @__PURE__ */ i.jsx(rw, { ...e }) : null;
}
const aw = {
  scrollHideDelay: 1e3,
  type: "hover"
};
function Qp(e) {
  const { type: t, scrollHideDelay: n, scrollbars: o, getStyles: r, ref: s, ...a } = ie("ScrollAreaRoot", aw, e), [c, l] = m.useState(null), [d, u] = m.useState(null), [p, h] = m.useState(null), [v, g] = m.useState(null), [y, x] = m.useState(null), [w, C] = m.useState(0), [j, k] = m.useState(0), [N, L] = m.useState(!1), [O, T] = m.useState(!1), $ = rt(s, l);
  return /* @__PURE__ */ i.jsx(ow, {
    value: {
      type: t,
      scrollHideDelay: n,
      scrollArea: c,
      viewport: d,
      onViewportChange: u,
      content: p,
      onContentChange: h,
      scrollbarX: v,
      onScrollbarXChange: g,
      scrollbarXEnabled: N,
      onScrollbarXEnabledChange: L,
      scrollbarY: y,
      onScrollbarYChange: x,
      scrollbarYEnabled: O,
      onScrollbarYEnabledChange: T,
      onCornerWidthChange: C,
      onCornerHeightChange: k,
      getStyles: r
    },
    children: /* @__PURE__ */ i.jsx(ae, {
      ...a,
      ref: $,
      __vars: {
        "--sa-corner-width": o !== "xy" ? "0px" : `${w}px`,
        "--sa-corner-height": o !== "xy" ? "0px" : `${j}px`
      }
    })
  });
}
Qp.displayName = "@mantine/core/ScrollAreaRoot";
function eh(e, t) {
  const n = e / t;
  return Number.isNaN(n) ? 0 : n;
}
function Ri(e) {
  const t = eh(e.viewport, e.content), n = e.scrollbar.paddingStart + e.scrollbar.paddingEnd, o = (e.scrollbar.size - n) * t;
  return Math.max(o, 18);
}
function th(e, t) {
  return (n) => {
    if (e[0] === e[1] || t[0] === t[1]) return t[0];
    const o = (t[1] - t[0]) / (e[1] - e[0]);
    return t[0] + o * (n - e[0]);
  };
}
function iw(e, [t, n]) {
  return Math.min(n, Math.max(t, e));
}
function Pu(e, t, n = "ltr") {
  const o = Ri(t), r = t.scrollbar.paddingStart + t.scrollbar.paddingEnd, s = t.scrollbar.size - r, a = t.content - t.viewport, c = s - o, l = iw(e, n === "ltr" ? [0, a] : [a * -1, 0]);
  return th([0, a], [0, c])(l);
}
function cw(e, t, n, o = "ltr") {
  const r = Ri(n), s = r / 2, a = t || s, c = r - a, l = n.scrollbar.paddingStart + a, d = n.scrollbar.size - n.scrollbar.paddingEnd - c, u = n.content - n.viewport, p = o === "ltr" ? [0, u] : [u * -1, 0];
  return th([l, d], p)(e);
}
function nh(e, t) {
  return e > 0 && e < t;
}
function io(e) {
  return e ? parseInt(e, 10) : 0;
}
function $o(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return (o) => {
    e?.(o), (n === !1 || !o.defaultPrevented) && t?.(o);
  };
}
const [lw, oh] = Jn("ScrollAreaScrollbar was not found in tree");
function rh(e) {
  const { sizes: t, hasThumb: n, onThumbChange: o, onThumbPointerUp: r, onThumbPointerDown: s, onThumbPositionChange: a, onDragScroll: c, onWheelScroll: l, onResize: d, ref: u, ...p } = e, h = nn(), [v, g] = m.useState(null), y = rt(u, g), x = m.useRef(null), w = m.useRef(""), { viewport: C } = h, j = t.content - t.viewport, k = m.useEffectEvent(l), N = pr(a), L = Ti(d, 10), O = (T) => {
    if (x.current) {
      const $ = T.clientX - x.current.left, R = T.clientY - x.current.top;
      c({
        x: $,
        y: R
      });
    }
  };
  return m.useEffect(() => {
    const T = ($) => {
      const R = $.target;
      v?.contains(R) && k($, j);
    };
    return document.addEventListener("wheel", T, { passive: !1 }), () => document.removeEventListener("wheel", T, { passive: !1 });
  }, [
    C,
    v,
    j
  ]), m.useEffect(N, [t, N]), bo(v, L), bo(h.content, L), /* @__PURE__ */ i.jsx(lw, {
    value: {
      scrollbar: v,
      hasThumb: n,
      onThumbChange: pr(o),
      onThumbPointerUp: pr(r),
      onThumbPositionChange: N,
      onThumbPointerDown: pr(s)
    },
    children: /* @__PURE__ */ i.jsx("div", {
      ...p,
      ref: y,
      "data-mantine-scrollbar": !0,
      style: {
        position: "absolute",
        ...p.style
      },
      onPointerDown: $o(e.onPointerDown, (T) => {
        T.preventDefault(), T.button === 0 && (T.target.setPointerCapture(T.pointerId), x.current = v.getBoundingClientRect(), w.current = document.body.style.webkitUserSelect, document.body.style.webkitUserSelect = "none", O(T));
      }),
      onPointerMove: $o(e.onPointerMove, O),
      onPointerUp: $o(e.onPointerUp, (T) => {
        const $ = T.target;
        $.hasPointerCapture(T.pointerId) && (T.preventDefault(), $.releasePointerCapture(T.pointerId));
      }),
      onLostPointerCapture: () => {
        document.body.style.webkitUserSelect = w.current, x.current = null;
      }
    })
  });
}
const sh = (e) => {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = nn(), [c, l] = m.useState(), d = m.useRef(null), u = rt(r, d, a.onScrollbarXChange);
  return m.useEffect(() => {
    d.current && l(getComputedStyle(d.current));
  }, [d]), /* @__PURE__ */ i.jsx(rh, {
    "data-orientation": "horizontal",
    ...s,
    ref: u,
    sizes: t,
    style: {
      ...o,
      "--sa-thumb-width": `${Ri(t)}px`
    },
    onThumbPointerDown: (p) => e.onThumbPointerDown(p.x),
    onDragScroll: (p) => e.onDragScroll(p.x),
    onWheelScroll: (p, h) => {
      if (a.viewport) {
        const v = a.viewport.scrollLeft + p.deltaX;
        e.onWheelScroll(v), nh(v, h) && p.preventDefault();
      }
    },
    onResize: () => {
      d.current && a.viewport && c && n({
        content: a.viewport.scrollWidth,
        viewport: a.viewport.offsetWidth,
        scrollbar: {
          size: d.current.clientWidth,
          paddingStart: io(c.paddingLeft),
          paddingEnd: io(c.paddingRight)
        }
      });
    }
  });
};
sh.displayName = "@mantine/core/ScrollAreaScrollbarX";
function ah(e) {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = nn(), [c, l] = m.useState(), d = m.useRef(null), u = rt(r, d, a.onScrollbarYChange);
  return m.useEffect(() => {
    d.current && l(window.getComputedStyle(d.current));
  }, []), /* @__PURE__ */ i.jsx(rh, {
    ...s,
    "data-orientation": "vertical",
    ref: u,
    sizes: t,
    style: {
      "--sa-thumb-height": `${Ri(t)}px`,
      ...o
    },
    onThumbPointerDown: (p) => e.onThumbPointerDown(p.y),
    onDragScroll: (p) => e.onDragScroll(p.y),
    onWheelScroll: (p, h) => {
      if (a.viewport) {
        const v = a.viewport.scrollTop + p.deltaY;
        e.onWheelScroll(v), nh(v, h) && p.preventDefault();
      }
    },
    onResize: () => {
      d.current && a.viewport && c && n({
        content: a.viewport.scrollHeight,
        viewport: a.viewport.offsetHeight,
        scrollbar: {
          size: d.current.clientHeight,
          paddingStart: io(c.paddingTop),
          paddingEnd: io(c.paddingBottom)
        }
      });
    }
  });
}
ah.displayName = "@mantine/core/ScrollAreaScrollbarY";
function Mi(e) {
  const { orientation: t = "vertical", ...n } = e, { dir: o } = vi(), r = nn(), s = m.useRef(null), a = m.useRef(0), [c, l] = m.useState({
    content: 0,
    viewport: 0,
    scrollbar: {
      size: 0,
      paddingStart: 0,
      paddingEnd: 0
    }
  }), d = eh(c.viewport, c.content), u = {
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
  }, p = (h, v) => cw(h, a.current, c, v);
  return t === "horizontal" ? /* @__PURE__ */ i.jsx(sh, {
    ...u,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const h = r.viewport.scrollLeft, v = Pu(h, c, o);
        s.current.style.transform = `translate3d(${v}px, 0, 0)`;
      }
    },
    onWheelScroll: (h) => {
      r.viewport && (r.viewport.scrollLeft = h);
    },
    onDragScroll: (h) => {
      r.viewport && (r.viewport.scrollLeft = p(h, o));
    }
  }) : t === "vertical" ? /* @__PURE__ */ i.jsx(ah, {
    ...u,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const h = r.viewport.scrollTop, v = Pu(h, c);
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
Mi.displayName = "@mantine/core/ScrollAreaScrollbarVisible";
function td(e) {
  const t = nn(), { forceMount: n, ...o } = e, [r, s] = m.useState(!1), a = e.orientation === "horizontal", c = Ti(() => {
    if (t.viewport) {
      const l = t.viewport.offsetWidth < t.viewport.scrollWidth, d = t.viewport.offsetHeight < t.viewport.scrollHeight;
      s(a ? l : d);
    }
  }, 10);
  return bo(t.viewport, c), bo(t.content, c), n || r ? /* @__PURE__ */ i.jsx(Mi, {
    "data-state": r ? "visible" : "hidden",
    ...o
  }) : null;
}
td.displayName = "@mantine/core/ScrollAreaScrollbarAuto";
function ih(e) {
  const { forceMount: t, ...n } = e, o = nn(), [r, s] = m.useState(!1);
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
  }, [o.scrollArea, o.scrollHideDelay]), t || r ? /* @__PURE__ */ i.jsx(td, {
    "data-state": r ? "visible" : "hidden",
    ...n
  }) : null;
}
ih.displayName = "@mantine/core/ScrollAreaScrollbarHover";
function dw(e) {
  const { forceMount: t, ...n } = e, o = nn(), r = e.orientation === "horizontal", [s, a] = m.useState("hidden"), c = Ti(() => a("idle"), 100);
  return m.useEffect(() => {
    if (s === "idle") {
      const l = window.setTimeout(() => a("hidden"), o.scrollHideDelay);
      return () => window.clearTimeout(l);
    }
  }, [s, o.scrollHideDelay]), m.useEffect(() => {
    const { viewport: l } = o, d = r ? "scrollLeft" : "scrollTop";
    if (l) {
      let u = l[d];
      const p = () => {
        const h = l[d];
        u !== h && (a("scrolling"), c()), u = h;
      };
      return l.addEventListener("scroll", p), () => l.removeEventListener("scroll", p);
    }
  }, [
    o.viewport,
    r,
    c
  ]), t || s !== "hidden" ? /* @__PURE__ */ i.jsx(Mi, {
    "data-state": s === "hidden" ? "hidden" : "visible",
    ...n,
    onPointerEnter: $o(e.onPointerEnter, () => a("interacting")),
    onPointerLeave: $o(e.onPointerLeave, () => a("idle"))
  }) : null;
}
function Zc(e) {
  const { forceMount: t, ...n } = e, o = nn(), { onScrollbarXEnabledChange: r, onScrollbarYEnabledChange: s } = o, a = e.orientation === "horizontal";
  return m.useEffect(() => (a ? r(!0) : s(!0), () => {
    a ? r(!1) : s(!1);
  }), [
    a,
    r,
    s
  ]), o.type === "hover" ? /* @__PURE__ */ i.jsx(ih, {
    ...n,
    forceMount: t
  }) : o.type === "scroll" ? /* @__PURE__ */ i.jsx(dw, {
    ...n,
    forceMount: t
  }) : o.type === "auto" ? /* @__PURE__ */ i.jsx(td, {
    ...n,
    forceMount: t
  }) : o.type === "always" ? /* @__PURE__ */ i.jsx(Mi, { ...n }) : null;
}
Zc.displayName = "@mantine/core/ScrollAreaScrollbar";
function uw(e, t = () => {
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
function ch(e) {
  const { style: t, ref: n, ...o } = e, r = nn(), s = oh(), { onThumbPositionChange: a } = s, c = rt(n, s.onThumbChange), l = m.useRef(void 0), d = Ti(() => {
    l.current && (l.current(), l.current = void 0);
  }, 100);
  return m.useEffect(() => {
    const { viewport: u } = r;
    if (u) {
      const p = () => {
        if (d(), !l.current) {
          const h = uw(u, a);
          l.current = h, a();
        }
      };
      return a(), u.addEventListener("scroll", p), () => u.removeEventListener("scroll", p);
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
    onPointerDownCapture: $o(e.onPointerDownCapture, (u) => {
      const p = u.target.getBoundingClientRect(), h = u.clientX - p.left, v = u.clientY - p.top;
      s.onThumbPointerDown({
        x: h,
        y: v
      });
    }),
    onPointerUp: $o(e.onPointerUp, s.onThumbPointerUp)
  });
}
ch.displayName = "@mantine/core/ScrollAreaThumb";
function Qc(e) {
  const { forceMount: t, ...n } = e, o = oh();
  return t || o.hasThumb ? /* @__PURE__ */ i.jsx(ch, { ...n }) : null;
}
Qc.displayName = "@mantine/core/ScrollAreaThumb";
function lh({ children: e, style: t, ref: n, onWheel: o, ...r }) {
  const s = nn(), a = rt(n, s.onViewportChange), c = (l) => {
    if (o?.(l), s.scrollbarXEnabled && s.viewport && l.shiftKey) {
      const { scrollTop: d, scrollHeight: u, clientHeight: p, scrollWidth: h, clientWidth: v } = s.viewport, g = d < 1, y = d >= u - p - 1;
      h > v && (g || y) && l.stopPropagation();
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
lh.displayName = "@mantine/core/ScrollAreaViewport";
var nd = {
  root: "m_d57069b5",
  content: "m_b1336c6",
  viewport: "m_c0783ff9",
  viewportInner: "m_f8f631dd",
  scrollbar: "m_c44ba933",
  thumb: "m_d8b5e363",
  corner: "m_21657268"
};
const dh = {
  scrollHideDelay: 1e3,
  type: "hover",
  scrollbars: "xy"
}, uh = We((e, { scrollbarSize: t, overscrollBehavior: n, scrollbars: o }) => {
  let r = n;
  return n && o && (o === "x" ? r = `${n} auto` : o === "y" && (r = `auto ${n}`)), { root: {
    "--scrollarea-scrollbar-size": Ze(t),
    "--scrollarea-over-scroll-behavior": r
  } };
}), Nn = ye((e) => {
  const t = ie("ScrollArea", dh, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, scrollbarSize: c, vars: l, type: d, scrollHideDelay: u, viewportProps: p, viewportRef: h, onScrollPositionChange: v, children: g, offsetScrollbars: y, scrollbars: x, onBottomReached: w, onTopReached: C, onLeftReached: j, onRightReached: k, overscrollBehavior: N, startScrollPosition: L, verticalScrollbarPosition: O, attributes: T, ...$ } = t, [R, B] = m.useState(!1), [F, _] = m.useState(!1), [D, V] = m.useState(!1), M = m.useRef(!0), E = m.useRef(!1), I = m.useRef(!0), P = m.useRef(!1), z = Fe({
    name: "ScrollArea",
    props: t,
    classes: nd,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: T,
    vars: l,
    varsResolver: uh
  }), H = m.useRef(null), [A, q] = m.useState(null), X = m.useCallback((se) => {
    q((ue) => ue === se ? ue : se);
  }, []), ne = lp([
    h,
    H,
    X
  ]);
  return bo(y === "present" ? A : null, () => {
    const se = H.current;
    se && (_(se.scrollHeight > se.clientHeight), V(se.scrollWidth > se.clientWidth));
  }), Ci(() => {
    L && H.current && H.current.scrollTo({
      left: L.x ?? 0,
      top: L.y ?? 0
    });
  }, []), /* @__PURE__ */ i.jsxs(Qp, {
    getStyles: z,
    type: d === "never" ? "always" : d,
    scrollHideDelay: u,
    scrollbars: x,
    ...z("root"),
    ...$,
    children: [
      /* @__PURE__ */ i.jsx(lh, {
        ...p,
        ...z("viewport", { style: p?.style }),
        ref: ne,
        "data-offset-scrollbars": y === !0 ? "xy" : y || void 0,
        "data-scrollbars": x || void 0,
        "data-vertical-scrollbar-position": O || void 0,
        "data-horizontal-hidden": y === "present" && !D ? "true" : void 0,
        "data-vertical-hidden": y === "present" && !F ? "true" : void 0,
        onScroll: (se) => {
          p?.onScroll?.(se), v?.({
            x: se.currentTarget.scrollLeft,
            y: se.currentTarget.scrollTop
          });
          const { scrollTop: ue, scrollHeight: fe, clientHeight: Ne, scrollLeft: te, scrollWidth: G, clientWidth: ce } = se.currentTarget, he = ue - (fe - Ne) >= -0.8, ve = ue === 0;
          he && !E.current && w?.(), ve && !M.current && C?.(), E.current = he, M.current = ve;
          const ee = te - (G - ce) >= -0.8, K = te === 0;
          ee && !P.current && k?.(), K && !I.current && j?.(), P.current = ee, I.current = K;
        },
        children: g
      }),
      (x === "xy" || x === "x") && /* @__PURE__ */ i.jsx(Zc, {
        ...z("scrollbar"),
        orientation: "horizontal",
        "data-vertical-scrollbar-position": O || void 0,
        "data-hidden": d === "never" || y === "present" && !D ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => B(!0),
        onMouseLeave: () => B(!1),
        children: /* @__PURE__ */ i.jsx(Qc, { ...z("thumb") })
      }),
      (x === "xy" || x === "y") && /* @__PURE__ */ i.jsx(Zc, {
        ...z("scrollbar"),
        orientation: "vertical",
        "data-vertical-scrollbar-position": O || void 0,
        "data-hidden": d === "never" || y === "present" && !F ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => B(!0),
        onMouseLeave: () => B(!1),
        children: /* @__PURE__ */ i.jsx(Qc, { ...z("thumb") })
      }),
      /* @__PURE__ */ i.jsx(sw, {
        ...z("corner"),
        "data-vertical-scrollbar-position": O || void 0,
        "data-hovered": R || void 0,
        "data-hidden": d === "never" || void 0
      })
    ]
  });
});
Nn.displayName = "@mantine/core/ScrollArea";
const od = ye((e) => {
  const { children: t, classNames: n, styles: o, scrollbarSize: r, scrollHideDelay: s, type: a, dir: c, offsetScrollbars: l, overscrollBehavior: d, viewportRef: u, onScrollPositionChange: p, unstyled: h, variant: v, viewportProps: g, scrollbars: y, style: x, vars: w, onBottomReached: C, onTopReached: j, startScrollPosition: k, verticalScrollbarPosition: N, onOverflowChange: L, ...O } = ie("ScrollAreaAutosize", dh, e), T = m.useRef(null), [$, R] = m.useState(null), B = m.useCallback((M) => {
    R((E) => E === M ? E : M);
  }, []), F = lp([
    u,
    T,
    B
  ]), _ = m.useRef(!1), D = m.useRef(!1), V = m.useEffectEvent(() => {
    const M = T.current;
    if (!M || !L) return;
    const E = M.scrollHeight > M.clientHeight;
    E !== _.current && (D.current ? L(E) : (D.current = !0, E && L(!0)), _.current = E);
  });
  return bo(L ? $ : null, V), /* @__PURE__ */ i.jsx(ae, {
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
      children: /* @__PURE__ */ i.jsx(Nn, {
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
        scrollbars: y,
        onBottomReached: C,
        onTopReached: j,
        startScrollPosition: k,
        verticalScrollbarPosition: N,
        "data-autosize": "true",
        children: t
      })
    })
  });
});
Nn.classes = nd;
Nn.varsResolver = uh;
od.displayName = "@mantine/core/ScrollAreaAutosize";
od.classes = nd;
Nn.Autosize = od;
const fw = {
  duration: 100,
  transition: "fade"
};
function Tu(e, t) {
  return {
    ...fw,
    ...t,
    ...e
  };
}
const [pw, Zn] = Jn("ModalBase component was not found in tree");
function hw({ opened: e, transitionDuration: t }) {
  const [n, o] = m.useState(e), r = m.useRef(-1), s = Jl() ? 0 : t;
  return m.useEffect(() => (e ? (o(!0), window.clearTimeout(r.current)) : s === 0 ? o(!1) : r.current = window.setTimeout(() => o(!1), s), () => window.clearTimeout(r.current)), [e, s]), n;
}
function mw({ id: e, transitionProps: t, opened: n, trapFocus: o, closeOnEscape: r, onClose: s, returnFocus: a, handledEscapeEvents: c }) {
  const l = tn(e), [d, u] = m.useState(!1), [p, h] = m.useState(!1), v = typeof t?.duration == "number" ? t?.duration : 200, g = hw({
    opened: n,
    transitionDuration: v
  });
  return Bx("keydown", (y) => {
    y.key === "Escape" && r && !y.isComposing && n && !c?.has(y) && y.target?.getAttribute("data-mantine-stop-propagation") !== "true" && (c?.add(y), s());
  }, { capture: !0 }), Cb({
    opened: n,
    shouldReturnFocus: o && a
  }), {
    _id: l,
    titleMounted: d,
    bodyMounted: p,
    shouldLockScroll: g,
    setTitleMounted: u,
    setBodyMounted: h
  };
}
var wn = function() {
  return wn = Object.assign || function(t) {
    for (var n, o = 1, r = arguments.length; o < r; o++) {
      n = arguments[o];
      for (var s in n) Object.prototype.hasOwnProperty.call(n, s) && (t[s] = n[s]);
    }
    return t;
  }, wn.apply(this, arguments);
};
function fh(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
function gw(e, t, n) {
  if (n || arguments.length === 2) for (var o = 0, r = t.length, s; o < r; o++)
    (s || !(o in t)) && (s || (s = Array.prototype.slice.call(t, 0, o)), s[o] = t[o]);
  return e.concat(s || Array.prototype.slice.call(t));
}
var Ta = "right-scroll-bar-position", Ra = "width-before-scroll-bar", vw = "with-scroll-bars-hidden", bw = "--removed-body-scroll-bar-size";
function wc(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function yw(e, t) {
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
var xw = typeof window < "u" ? m.useLayoutEffect : m.useEffect, Ru = /* @__PURE__ */ new WeakMap();
function ww(e, t) {
  var n = yw(null, function(o) {
    return e.forEach(function(r) {
      return wc(r, o);
    });
  });
  return xw(function() {
    var o = Ru.get(n);
    if (o) {
      var r = new Set(o), s = new Set(e), a = n.current;
      r.forEach(function(c) {
        s.has(c) || wc(c, null);
      }), s.forEach(function(c) {
        r.has(c) || wc(c, a);
      });
    }
    Ru.set(n, e);
  }, [e]), n;
}
function jw(e) {
  return e;
}
function Sw(e, t) {
  t === void 0 && (t = jw);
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
        var u = a;
        a = [], u.forEach(s);
      }, d = function() {
        return Promise.resolve().then(l);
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
function kw(e) {
  e === void 0 && (e = {});
  var t = Sw(null);
  return t.options = wn({ async: !0, ssr: !1 }, e), t;
}
var ph = function(e) {
  var t = e.sideCar, n = fh(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var o = t.read();
  if (!o)
    throw new Error("Sidecar medium not found");
  return m.createElement(o, wn({}, n));
};
ph.isSideCarExport = !0;
function Cw(e, t) {
  return e.useMedium(t), ph;
}
var hh = kw(), jc = function() {
}, Ii = m.forwardRef(function(e, t) {
  var n = m.useRef(null), o = m.useState({
    onScrollCapture: jc,
    onWheelCapture: jc,
    onTouchMoveCapture: jc
  }), r = o[0], s = o[1], a = e.forwardProps, c = e.children, l = e.className, d = e.removeScrollBar, u = e.enabled, p = e.shards, h = e.sideCar, v = e.noRelative, g = e.noIsolation, y = e.inert, x = e.allowPinchZoom, w = e.as, C = w === void 0 ? "div" : w, j = e.gapMode, k = fh(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), N = h, L = ww([n, t]), O = wn(wn({}, k), r);
  return m.createElement(
    m.Fragment,
    null,
    u && m.createElement(N, { sideCar: hh, removeScrollBar: d, shards: p, noRelative: v, noIsolation: g, inert: y, setCallbacks: s, allowPinchZoom: !!x, lockRef: n, gapMode: j }),
    a ? m.cloneElement(m.Children.only(c), wn(wn({}, O), { ref: L })) : m.createElement(C, wn({}, O, { className: l, ref: L }), c)
  );
});
Ii.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
Ii.classNames = {
  fullWidth: Ra,
  zeroRight: Ta
};
var Ew = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function Nw() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = Ew();
  return t && e.setAttribute("nonce", t), e;
}
function Pw(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function Tw(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var Rw = function() {
  var e = 0, t = null;
  return {
    add: function(n) {
      e == 0 && (t = Nw()) && (Pw(t, n), Tw(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, Mw = function() {
  var e = Rw();
  return function(t, n) {
    m.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && n]);
  };
}, mh = function() {
  var e = Mw(), t = function(n) {
    var o = n.styles, r = n.dynamic;
    return e(o, r), null;
  };
  return t;
}, Iw = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, Sc = function(e) {
  return parseInt(e || "", 10) || 0;
}, Aw = function(e) {
  var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], o = t[e === "padding" ? "paddingTop" : "marginTop"], r = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [Sc(n), Sc(o), Sc(r)];
}, Lw = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return Iw;
  var t = Aw(e), n = document.documentElement.clientWidth, o = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, o - n + t[2] - t[0])
  };
}, $w = mh(), gr = "data-scroll-locked", Dw = function(e, t, n, o) {
  var r = e.left, s = e.top, a = e.right, c = e.gap;
  return n === void 0 && (n = "margin"), `
  .`.concat(vw, ` {
   overflow: hidden `).concat(o, `;
   padding-right: `).concat(c, "px ").concat(o, `;
  }
  body[`).concat(gr, `] {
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
  
  .`).concat(Ta, ` {
    right: `).concat(c, "px ").concat(o, `;
  }
  
  .`).concat(Ra, ` {
    margin-right: `).concat(c, "px ").concat(o, `;
  }
  
  .`).concat(Ta, " .").concat(Ta, ` {
    right: 0 `).concat(o, `;
  }
  
  .`).concat(Ra, " .").concat(Ra, ` {
    margin-right: 0 `).concat(o, `;
  }
  
  body[`).concat(gr, `] {
    `).concat(bw, ": ").concat(c, `px;
  }
`);
}, Mu = function() {
  var e = parseInt(document.body.getAttribute(gr) || "0", 10);
  return isFinite(e) ? e : 0;
}, Ow = function() {
  m.useEffect(function() {
    return document.body.setAttribute(gr, (Mu() + 1).toString()), function() {
      var e = Mu() - 1;
      e <= 0 ? document.body.removeAttribute(gr) : document.body.setAttribute(gr, e.toString());
    };
  }, []);
}, zw = function(e) {
  var t = e.noRelative, n = e.noImportant, o = e.gapMode, r = o === void 0 ? "margin" : o;
  Ow();
  var s = m.useMemo(function() {
    return Lw(r);
  }, [r]);
  return m.createElement($w, { styles: Dw(s, !t, r, n ? "" : "!important") });
}, el = !1;
if (typeof window < "u")
  try {
    var fa = Object.defineProperty({}, "passive", {
      get: function() {
        return el = !0, !0;
      }
    });
    window.addEventListener("test", fa, fa), window.removeEventListener("test", fa, fa);
  } catch {
    el = !1;
  }
var rr = el ? { passive: !1 } : !1, Fw = function(e) {
  return e.tagName === "TEXTAREA";
}, gh = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var n = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    n[t] !== "hidden" && // contains scroll inside self
    !(n.overflowY === n.overflowX && !Fw(e) && n[t] === "visible")
  );
}, _w = function(e) {
  return gh(e, "overflowY");
}, Bw = function(e) {
  return gh(e, "overflowX");
}, Iu = function(e, t) {
  var n = t.ownerDocument, o = t;
  do {
    typeof ShadowRoot < "u" && o instanceof ShadowRoot && (o = o.host);
    var r = vh(e, o);
    if (r) {
      var s = bh(e, o), a = s[1], c = s[2];
      if (a > c)
        return !0;
    }
    o = o.parentNode;
  } while (o && o !== n.body);
  return !1;
}, Vw = function(e) {
  var t = e.scrollTop, n = e.scrollHeight, o = e.clientHeight;
  return [
    t,
    n,
    o
  ];
}, Hw = function(e) {
  var t = e.scrollLeft, n = e.scrollWidth, o = e.clientWidth;
  return [
    t,
    n,
    o
  ];
}, vh = function(e, t) {
  return e === "v" ? _w(t) : Bw(t);
}, bh = function(e, t) {
  return e === "v" ? Vw(t) : Hw(t);
}, qw = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, Uw = function(e, t, n, o, r) {
  var s = qw(e, window.getComputedStyle(t).direction), a = s * o, c = n.target, l = t.contains(c), d = !1, u = a > 0, p = 0, h = 0;
  do {
    if (!c)
      break;
    var v = bh(e, c), g = v[0], y = v[1], x = v[2], w = y - x - s * g;
    (g || w) && vh(e, c) && (p += w, h += g);
    var C = c.parentNode;
    c = C && C.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? C.host : C;
  } while (
    // portaled content
    !l && c !== document.body || // self content
    l && (t.contains(c) || t === c)
  );
  return (u && Math.abs(p) < 1 || !u && Math.abs(h) < 1) && (d = !0), d;
}, pa = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, Au = function(e) {
  return [e.deltaX, e.deltaY];
}, Lu = function(e) {
  return e && "current" in e ? e.current : e;
}, Ww = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, Kw = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, Gw = 0, sr = [];
function Yw(e) {
  var t = m.useRef([]), n = m.useRef([0, 0]), o = m.useRef(), r = m.useState(Gw++)[0], s = m.useState(mh)[0], a = m.useRef(e);
  m.useEffect(function() {
    a.current = e;
  }, [e]), m.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(r));
      var y = gw([e.lockRef.current], (e.shards || []).map(Lu), !0).filter(Boolean);
      return y.forEach(function(x) {
        return x.classList.add("allow-interactivity-".concat(r));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(r)), y.forEach(function(x) {
          return x.classList.remove("allow-interactivity-".concat(r));
        });
      };
    }
  }, [e.inert, e.lockRef.current, e.shards]);
  var c = m.useCallback(function(y, x) {
    if ("touches" in y && y.touches.length === 2 || y.type === "wheel" && y.ctrlKey)
      return !a.current.allowPinchZoom;
    var w = pa(y), C = n.current, j = "deltaX" in y ? y.deltaX : C[0] - w[0], k = "deltaY" in y ? y.deltaY : C[1] - w[1], N, L = y.target, O = Math.abs(j) > Math.abs(k) ? "h" : "v";
    if ("touches" in y && O === "h" && L.type === "range")
      return !1;
    var T = window.getSelection(), $ = T && T.anchorNode, R = $ ? $ === L || $.contains(L) : !1;
    if (R)
      return !1;
    var B = Iu(O, L);
    if (!B)
      return !0;
    if (B ? N = O : (N = O === "v" ? "h" : "v", B = Iu(O, L)), !B)
      return !1;
    if (!o.current && "changedTouches" in y && (j || k) && (o.current = N), !N)
      return !0;
    var F = o.current || N;
    return Uw(F, x, y, F === "h" ? j : k);
  }, []), l = m.useCallback(function(y) {
    var x = y;
    if (!(!sr.length || sr[sr.length - 1] !== s)) {
      var w = "deltaY" in x ? Au(x) : pa(x), C = t.current.filter(function(N) {
        return N.name === x.type && (N.target === x.target || x.target === N.shadowParent) && Ww(N.delta, w);
      })[0];
      if (C && C.should) {
        x.cancelable && x.preventDefault();
        return;
      }
      if (!C) {
        var j = (a.current.shards || []).map(Lu).filter(Boolean).filter(function(N) {
          return N.contains(x.target);
        }), k = j.length > 0 ? c(x, j[0]) : !a.current.noIsolation;
        k && x.cancelable && x.preventDefault();
      }
    }
  }, []), d = m.useCallback(function(y, x, w, C) {
    var j = { name: y, delta: x, target: w, should: C, shadowParent: Xw(w) };
    t.current.push(j), setTimeout(function() {
      t.current = t.current.filter(function(k) {
        return k !== j;
      });
    }, 1);
  }, []), u = m.useCallback(function(y) {
    n.current = pa(y), o.current = void 0;
  }, []), p = m.useCallback(function(y) {
    d(y.type, Au(y), y.target, c(y, e.lockRef.current));
  }, []), h = m.useCallback(function(y) {
    d(y.type, pa(y), y.target, c(y, e.lockRef.current));
  }, []);
  m.useEffect(function() {
    return sr.push(s), e.setCallbacks({
      onScrollCapture: p,
      onWheelCapture: p,
      onTouchMoveCapture: h
    }), document.addEventListener("wheel", l, rr), document.addEventListener("touchmove", l, rr), document.addEventListener("touchstart", u, rr), function() {
      sr = sr.filter(function(y) {
        return y !== s;
      }), document.removeEventListener("wheel", l, rr), document.removeEventListener("touchmove", l, rr), document.removeEventListener("touchstart", u, rr);
    };
  }, []);
  var v = e.removeScrollBar, g = e.inert;
  return m.createElement(
    m.Fragment,
    null,
    g ? m.createElement(s, { styles: Kw(r) }) : null,
    v ? m.createElement(zw, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function Xw(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const Jw = Cw(hh, Yw);
var yh = m.forwardRef(function(e, t) {
  return m.createElement(Ii, wn({}, e, { ref: t, sideCar: Jw }));
});
yh.classNames = Ii.classNames;
function xh({ keepMounted: e, keepMountedMode: t = "activity", opened: n, onClose: o, id: r, transitionProps: s, onExitTransitionEnd: a, onEnterTransitionEnd: c, trapFocus: l, closeOnEscape: d, returnFocus: u, closeOnClickOutside: p, withinPortal: h, portalProps: v, lockScroll: g, children: y, zIndex: x, shadow: w, padding: C, __vars: j, unstyled: k, removeScrollProps: N, __handledEscapeEvents: L, ...O }) {
  const { _id: T, titleMounted: $, bodyMounted: R, shouldLockScroll: B, setTitleMounted: F, setBodyMounted: _ } = mw({
    id: r,
    transitionProps: s,
    opened: n,
    trapFocus: l,
    closeOnEscape: d,
    onClose: o,
    returnFocus: u,
    handledEscapeEvents: L
  }), { key: D, ...V } = N || {};
  return /* @__PURE__ */ i.jsx(Ha, {
    ...v,
    withinPortal: h,
    children: /* @__PURE__ */ i.jsx(pw, {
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
        getTitleId: () => `${T}-title`,
        getBodyId: () => `${T}-body`,
        titleMounted: $,
        bodyMounted: R,
        setTitleMounted: F,
        setBodyMounted: _,
        trapFocus: l,
        closeOnEscape: d,
        zIndex: x,
        unstyled: k
      },
      children: /* @__PURE__ */ i.jsx(yh, {
        enabled: B && g,
        ...V,
        children: /* @__PURE__ */ i.jsx(ae, {
          ...O,
          id: T,
          __vars: {
            ...j,
            "--mb-z-index": (x || Wo("modal")).toString(),
            "--mb-shadow": Cx(w),
            "--mb-padding": zt(C)
          },
          children: y
        })
      }, D)
    })
  });
}
xh.displayName = "@mantine/core/ModalBase";
function Zw() {
  const e = Zn();
  return m.useEffect(() => (e.setBodyMounted(!0), () => e.setBodyMounted(!1)), []), e.getBodyId();
}
var Er = {
  title: "m_615af6c9",
  header: "m_b5489c3c",
  inner: "m_60c222c7",
  content: "m_fd1ab0aa",
  close: "m_606cb269",
  body: "m_5df29311"
};
function wh({ className: e, ...t }) {
  const n = Zw(), o = Zn();
  return /* @__PURE__ */ i.jsx(ae, {
    id: n,
    className: Wn({ [Er.body]: !o.unstyled }, e),
    ...t
  });
}
wh.displayName = "@mantine/core/ModalBaseBody";
function jh({ className: e, onClick: t, ...n }) {
  const o = Zn();
  return /* @__PURE__ */ i.jsx(Ei, {
    ...n,
    onClick: (r) => {
      o.onClose(), t?.(r);
    },
    className: Wn({ [Er.close]: !o.unstyled }, e),
    unstyled: o.unstyled
  });
}
jh.displayName = "@mantine/core/ModalBaseCloseButton";
function Sh({ transitionProps: e, className: t, innerProps: n, onKeyDown: o, style: r, ref: s, ...a }) {
  const c = Zn();
  return /* @__PURE__ */ i.jsx(Xa, {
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
      className: Wn({ [Er.inner]: !c.unstyled }, n.className),
      children: /* @__PURE__ */ i.jsx(Eb, {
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
          className: Wn({ [Er.content]: !c.unstyled }, t),
          unstyled: c.unstyled,
          children: a.children
        })
      })
    })
  });
}
Sh.displayName = "@mantine/core/ModalBaseContent";
function kh({ className: e, ...t }) {
  const n = Zn();
  return /* @__PURE__ */ i.jsx(ae, {
    component: "header",
    className: Wn({ [Er.header]: !n.unstyled }, e),
    ...t
  });
}
kh.displayName = "@mantine/core/ModalBaseHeader";
const Qw = {
  duration: 200,
  timingFunction: "ease",
  transition: "fade"
};
function e0(e) {
  const t = Zn();
  return {
    ...Qw,
    ...t.transitionProps,
    ...e
  };
}
function Ch({ onClick: e, transitionProps: t, style: n, visible: o, ...r }) {
  const s = Zn(), a = e0(t);
  return /* @__PURE__ */ i.jsx(Xa, {
    mounted: o !== void 0 ? o : s.opened,
    ...a,
    transition: "fade",
    children: (c) => /* @__PURE__ */ i.jsx(Nb, {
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
Ch.displayName = "@mantine/core/ModalBaseOverlay";
function t0() {
  const e = Zn();
  return m.useEffect(() => (e.setTitleMounted(!0), () => e.setTitleMounted(!1)), []), e.getTitleId();
}
function Eh({ className: e, ...t }) {
  const n = t0(), o = Zn();
  return /* @__PURE__ */ i.jsx(ae, {
    component: "h2",
    className: Wn({ [Er.title]: !o.unstyled }, e),
    id: n,
    ...t
  });
}
Eh.displayName = "@mantine/core/ModalBaseTitle";
function n0({ children: e }) {
  return /* @__PURE__ */ i.jsx(i.Fragment, { children: e });
}
const o0 = {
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
var Nh = { root: "m_8bffd616" };
const Do = Hp((e) => {
  const t = ie("Flex", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, gap: l, rowGap: d, columnGap: u, align: p, justify: h, wrap: v, direction: g, attributes: y, ...x } = t, w = Fe({
    name: "Flex",
    classes: Nh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: c
  }), C = Yo(), j = qp(), k = Ex({
    styleProps: {
      gap: l,
      rowGap: d,
      columnGap: u,
      align: p,
      justify: h,
      wrap: v,
      direction: g
    },
    theme: C,
    data: o0
  }), N = Nx(), L = N && k.hasResponsiveStyles ? Px(k.styles, k.media) : j;
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [k.hasResponsiveStyles && /* @__PURE__ */ i.jsx(Zl, {
    selector: `.${L}`,
    styles: k.styles,
    media: k.media,
    deduplicate: N
  }), /* @__PURE__ */ i.jsx(ae, {
    ...w("root", {
      className: L,
      style: Ql(k.inlineStyles)
    }),
    ...x
  })] });
});
Do.classes = Nh;
Do.displayName = "@mantine/core/Flex";
function r0(e, t) {
  if (!t || !e) return !1;
  let n = t.parentNode;
  for (; n != null; ) {
    if (n === e) return !0;
    n = n.parentNode;
  }
  return !1;
}
function s0({ target: e, parent: t, ref: n, displayAfterTransitionEnd: o, onTransitionStart: r, onTransitionEnd: s }) {
  const a = m.useRef(-1), c = m.useRef(e), [l, d] = m.useState(!1), [u, p] = m.useState(typeof o == "boolean" ? o : !1), h = () => {
    if (!e || !t || !n.current) return;
    const x = e.getBoundingClientRect(), w = t.getBoundingClientRect(), C = t.offsetWidth === 0 ? 1 : w.width / t.offsetWidth, j = t.offsetHeight === 0 ? 1 : w.height / t.offsetHeight, k = window.getComputedStyle(e), N = window.getComputedStyle(t), L = io(k.borderTopWidth) + io(N.borderTopWidth), O = io(k.borderLeftWidth) + io(N.borderLeftWidth), T = {
      top: (x.top - w.top) / j - L,
      left: (x.left - w.left) / C - O,
      width: x.width / C,
      height: x.height / j
    };
    n.current.style.transform = `translateY(${T.top}px) translateX(${T.left}px)`, n.current.style.width = `${T.width}px`, n.current.style.height = `${T.height}px`;
  }, v = () => {
    window.clearTimeout(a.current), n.current && (n.current.style.transitionDuration = "0ms"), h(), a.current = window.setTimeout(() => {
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
      const x = (w) => {
        r0(w.target, t) && (v(), p(!1));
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
  }, [s]), qx(() => {
    Xp() !== "test" && d(!0);
  }, 20, { autoInvoke: !0 }), Gx((x) => {
    x.forEach((w) => {
      w.type === "attributes" && w.attributeName === "dir" && v();
    });
  }, {
    attributes: !0,
    attributeFilter: ["dir"]
  }, () => document.documentElement), {
    initialized: l,
    hidden: u
  };
}
var Ph = { root: "m_96b553a6" };
const Th = We((e, { transitionDuration: t }, { shouldReduceMotion: n }) => ({ root: { "--transition-duration": e.respectReducedMotion && n ? "0ms" : typeof t == "number" ? `${t}ms` : t || "150ms" } })), Ai = ye((e) => {
  const t = ie("FloatingIndicator", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, target: l, parent: d, transitionDuration: u, mod: p, displayAfterTransitionEnd: h, onTransitionStart: v, onTransitionEnd: g, attributes: y, ref: x, ...w } = t, C = Jl(), j = Fe({
    name: "FloatingIndicator",
    classes: Ph,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: c,
    varsResolver: Th,
    stylesCtx: { shouldReduceMotion: C }
  }), k = m.useRef(null), { initialized: N, hidden: L } = s0({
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
      initialized: N,
      hidden: L
    }, p],
    ...j("root"),
    ...w
  });
});
Ai.displayName = "@mantine/core/FloatingIndicator";
Ai.classes = Ph;
Ai.varsResolver = Th;
const [a0, rd] = Jn("Accordion component was not found in the tree"), [i0, Rh] = Jn("Accordion.Item component was not found in the tree");
var qs = {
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
const sd = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, chevron: a, icon: c, onClick: l, onKeyDown: d, children: u, disabled: p, mod: h, ...v } = ie("AccordionControl", null, e), { value: g } = Rh(), y = rd(), x = y.isItemActive(g), w = typeof y.order == "number", C = `h${y.order}`, j = /* @__PURE__ */ i.jsxs(kn, {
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
      l?.(k), y.onChange(g);
    },
    type: "button",
    disabled: p,
    "aria-expanded": x,
    "aria-controls": y.getRegionId(g),
    id: y.getControlId(g),
    onKeyDown: dp({
      siblingSelector: "[data-accordion-control]",
      parentSelector: "[data-accordion]",
      activateOnFocus: !1,
      loop: y.loop,
      orientation: "vertical",
      onKeyDown: d
    }),
    ...v,
    children: [
      /* @__PURE__ */ i.jsx(ae, {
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
      /* @__PURE__ */ i.jsx("span", {
        ...y.getStyles("label", {
          classNames: t,
          styles: r
        }),
        children: u
      }),
      c && /* @__PURE__ */ i.jsx(ae, {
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
  return w ? /* @__PURE__ */ i.jsx(C, {
    ...y.getStyles("itemTitle", {
      classNames: t,
      styles: r
    }),
    children: j
  }) : j;
});
sd.displayName = "@mantine/core/AccordionControl";
sd.classes = qs;
const ad = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, value: a, mod: c, ...l } = ie("AccordionItem", null, e), d = rd();
  return /* @__PURE__ */ i.jsx(i0, {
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
ad.displayName = "@mantine/core/AccordionItem";
ad.classes = qs;
const id = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, keepMounted: c, keepMountedMode: l, ...d } = ie("AccordionPanel", null, e), { value: u } = Rh(), p = rd();
  return /* @__PURE__ */ i.jsx(Zp, {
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
id.displayName = "@mantine/core/AccordionPanel";
id.classes = qs;
const c0 = {
  multiple: !1,
  loop: !0,
  disableChevronRotation: !1,
  disableCollapse: !1,
  chevronPosition: "right",
  variant: "default",
  chevronSize: "auto",
  chevronIconSize: 16,
  keepMountedMode: "activity"
}, Mh = We((e, { transitionDuration: t, chevronSize: n, radius: o }) => ({ root: {
  "--accordion-transition-duration": t === void 0 ? void 0 : `${t}ms`,
  "--accordion-chevron-size": n === void 0 ? void 0 : Ze(n),
  "--accordion-radius": o === void 0 ? void 0 : Mt(o)
} })), $e = ko((e) => {
  const t = ie("Accordion", c0, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, children: l, multiple: d, value: u, defaultValue: p, onChange: h, id: v, loop: g, transitionDuration: y, disableChevronRotation: x, disableCollapse: w, chevronPosition: C, chevronSize: j, order: k, chevron: N, variant: L, radius: O, chevronIconSize: T, attributes: $, keepMounted: R, keepMountedMode: B, ...F } = t, _ = tn(v), [D, V] = bt({
    value: u,
    defaultValue: p,
    finalValue: d ? [] : null,
    onChange: h
  }), M = (P) => Array.isArray(D) ? D.includes(P) : P === D, E = (P) => {
    if (!Array.isArray(D) && w && P === D) return;
    const z = Array.isArray(D) ? D.includes(P) ? D.filter((H) => H !== P) : [...D, P] : P === D ? null : P;
    V(z);
  }, I = Fe({
    name: "Accordion",
    classes: qs,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: $,
    vars: c,
    varsResolver: Mh
  });
  return /* @__PURE__ */ i.jsx(a0, {
    value: {
      isItemActive: M,
      onChange: E,
      getControlId: Za(`${_}-control`, "Accordion.Item component was rendered with invalid value or without value"),
      getRegionId: Za(`${_}-panel`, "Accordion.Item component was rendered with invalid value or without value"),
      chevron: N === null ? null : N || /* @__PURE__ */ i.jsx(up, { size: T }),
      transitionDuration: y,
      disableChevronRotation: x,
      chevronPosition: C,
      order: k,
      loop: g,
      getStyles: I,
      variant: L,
      unstyled: a,
      keepMounted: R,
      keepMountedMode: B
    },
    children: /* @__PURE__ */ i.jsx(ae, {
      ...I("root"),
      id: _,
      ...F,
      variant: L,
      "data-accordion": !0,
      children: l
    })
  });
});
$e.classes = qs;
$e.varsResolver = Mh;
$e.displayName = "@mantine/core/Accordion";
$e.Item = ad;
$e.Panel = id;
$e.Control = sd;
$e.Chevron = up;
var Ih = {
  root: "m_66836ed3",
  wrapper: "m_a5d60502",
  body: "m_667c2793",
  title: "m_6a03f287",
  label: "m_698f4f23",
  icon: "m_667f2a6a",
  message: "m_7fa78076",
  closeButton: "m_87f54839"
};
const Ah = We((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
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
}), Us = ye((e) => {
  const t = ie("Alert", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, radius: l, color: d, title: u, children: p, id: h, icon: v, withCloseButton: g, onClose: y, closeButtonLabel: x, variant: w, autoContrast: C, role: j, attributes: k, ...N } = t, L = Fe({
    name: "Alert",
    classes: Ih,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    vars: c,
    varsResolver: Ah
  }), O = tn(h), T = u && `${O}-title` || void 0, $ = `${O}-body`;
  return /* @__PURE__ */ i.jsx(ae, {
    id: O,
    ...L("root", { variant: w }),
    variant: w,
    ...N,
    role: j || "alert",
    "aria-describedby": p ? $ : void 0,
    "aria-labelledby": u ? T : void 0,
    children: /* @__PURE__ */ i.jsxs("div", {
      ...L("wrapper"),
      children: [
        v && /* @__PURE__ */ i.jsx("div", {
          ...L("icon"),
          children: v
        }),
        /* @__PURE__ */ i.jsxs("div", {
          ...L("body"),
          children: [u && /* @__PURE__ */ i.jsx("div", {
            ...L("title"),
            "data-with-close-button": g || void 0,
            children: /* @__PURE__ */ i.jsx("span", {
              id: T,
              ...L("label"),
              children: u
            })
          }), p && /* @__PURE__ */ i.jsx("div", {
            id: $,
            ...L("message"),
            "data-variant": w,
            children: p
          })]
        }),
        g && /* @__PURE__ */ i.jsx(Ei, {
          ...L("closeButton"),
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
Us.classes = Ih;
Us.varsResolver = Ah;
Us.displayName = "@mantine/core/Alert";
function Lh(e) {
  return typeof e == "string" ? {
    value: e,
    label: e
  } : typeof e == "object" && "value" in e && !("label" in e) ? {
    value: e.value,
    label: `${e.value}`,
    disabled: e.disabled
  } : typeof e == "object" && "group" in e ? {
    group: e.group,
    items: e.items.map((t) => Lh(t))
  } : typeof e == "number" || typeof e == "bigint" || typeof e == "boolean" ? {
    value: e,
    label: `${e}`
  } : e;
}
function $h(e) {
  return e ? e.map((t) => Lh(t)) : [];
}
function Dh(e) {
  return e.reduce((t, n) => "group" in n ? {
    ...t,
    ...Dh(n.items)
  } : (t[`${n.value}`] = n, t), {});
}
var wt = {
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
const l0 = { error: null }, Oh = We((e, { size: t, color: n }) => ({ chevron: {
  "--combobox-chevron-size": Qe(t, "combobox-chevron-size"),
  "--combobox-chevron-color": n ? mt(n, e) : void 0
} })), Ws = ye((e) => {
  const t = ie("ComboboxChevron", l0, e), { size: n, error: o, style: r, className: s, classNames: a, styles: c, unstyled: l, vars: d, attributes: u, mod: p, ...h } = t, v = Fe({
    name: "ComboboxChevron",
    classes: wt,
    props: t,
    style: r,
    className: s,
    classNames: a,
    styles: c,
    unstyled: l,
    vars: d,
    varsResolver: Oh,
    attributes: u,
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
Ws.classes = wt;
Ws.varsResolver = Oh;
Ws.displayName = "@mantine/core/ComboboxChevron";
const [d0, Wt] = Jn("Combobox component was not found in tree");
function zh({ onMouseDown: e, onClick: t, onClear: n, ...o }) {
  return /* @__PURE__ */ i.jsx(Qt.ClearButton, {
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
zh.displayName = "@mantine/core/ComboboxClearButton";
const cd = ye((e) => {
  const { classNames: t, styles: n, className: o, style: r, hidden: s, ...a } = ie("ComboboxDropdown", null, e), c = Wt();
  return /* @__PURE__ */ i.jsx(_t.Dropdown, {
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
cd.classes = wt;
cd.displayName = "@mantine/core/ComboboxDropdown";
const u0 = { refProp: "ref" }, Fh = ye((e) => {
  const { children: t, refProp: n, ref: o } = ie("ComboboxDropdownTarget", u0, e);
  if (Wt(), !Pb(t)) throw new Error("Combobox.DropdownTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return /* @__PURE__ */ i.jsx(_t.Target, {
    ref: o,
    refProp: n,
    children: t
  });
});
Fh.displayName = "@mantine/core/ComboboxDropdownTarget";
const ld = ye((e) => {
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
ld.classes = wt;
ld.displayName = "@mantine/core/ComboboxEmpty";
function dd({ onKeyDown: e, onClick: t, withKeyboardNavigation: n, withAriaAttributes: o, withExpandedAttribute: r, targetType: s, autoComplete: a }) {
  const c = Wt(), [l, d] = m.useState(null), u = (v) => {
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
    onKeyDown: u,
    onClick: (v) => {
      s === "button" && v.currentTarget.focus(), t?.(v);
    }
  };
}
const f0 = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, _h = ye((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: c, ref: l, ...d } = ie("ComboboxEventsTarget", f0, e), u = bi(t);
  if (!u) throw new Error("Combobox.EventsTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const p = Wt(), h = dd({
    targetType: a,
    withAriaAttributes: r,
    withKeyboardNavigation: o,
    withExpandedAttribute: s,
    onKeyDown: u.props.onKeyDown,
    onClick: u.props.onClick,
    autoComplete: c
  });
  return m.cloneElement(u, {
    ...h,
    ...d,
    [n]: rt(l, p.store.targetRef, _l(u))
  });
});
_h.displayName = "@mantine/core/ComboboxEventsTarget";
const ud = ye((e) => {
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
ud.classes = wt;
ud.displayName = "@mantine/core/ComboboxFooter";
const fd = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, label: c, id: l, ...d } = ie("ComboboxGroup", null, e), u = Wt(), p = tn(l), h = c != null && c !== !1 && c !== "";
  return /* @__PURE__ */ i.jsxs(ae, {
    role: "group",
    "aria-labelledby": h ? p : void 0,
    ...u.getStyles("group", {
      className: n,
      classNames: t,
      style: o,
      styles: r
    }),
    ...d,
    children: [h && /* @__PURE__ */ i.jsx("div", {
      id: p,
      ...u.getStyles("groupLabel", {
        classNames: t,
        styles: r
      }),
      children: c
    }), a]
  });
});
fd.classes = wt;
fd.displayName = "@mantine/core/ComboboxGroup";
const pd = ye((e) => {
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
pd.classes = wt;
pd.displayName = "@mantine/core/ComboboxHeader";
function Bh({ value: e, valuesDivider: t = ",", ...n }) {
  return /* @__PURE__ */ i.jsx("input", {
    type: "hidden",
    value: Array.isArray(e) ? e.join(t) : e ? `${e}` : "",
    ...n
  });
}
Bh.displayName = "@mantine/core/ComboboxHiddenInput";
const hd = ye((e) => {
  const t = ie("ComboboxOption", null, e), { classNames: n, className: o, style: r, styles: s, vars: a, onClick: c, id: l, active: d, onMouseDown: u, onMouseOver: p, disabled: h, selected: v, mod: g, ...y } = t, x = Wt(), w = m.useId(), C = l || w;
  return /* @__PURE__ */ i.jsx(ae, {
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
        "combobox-selected": v
      },
      g
    ],
    role: "option",
    onClick: (j) => {
      h ? j.preventDefault() : (x.onOptionSubmit?.(t.value, t), c?.(j));
    },
    onMouseDown: (j) => {
      j.preventDefault(), u?.(j);
    },
    onMouseOver: (j) => {
      x.resetSelectionOnOptionHover && x.store.resetSelectedOption(), p?.(j);
    }
  });
});
hd.classes = wt;
hd.displayName = "@mantine/core/ComboboxOption";
const md = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, id: s, onMouseDown: a, labelledBy: c, ...l } = ie("ComboboxOptions", null, e), d = Wt(), u = tn(s);
  return m.useEffect(() => {
    d.store.setListId(u);
  }, [u]), /* @__PURE__ */ i.jsx(ae, {
    ...d.getStyles("options", {
      className: n,
      style: o,
      classNames: t,
      styles: r
    }),
    ...l,
    id: u,
    role: "listbox",
    "aria-labelledby": c,
    onMouseDown: (p) => {
      p.preventDefault(), a?.(p);
    }
  });
});
md.classes = wt;
md.displayName = "@mantine/core/ComboboxOptions";
const p0 = {
  withAriaAttributes: !0,
  withKeyboardNavigation: !0
}, gd = ye((e) => {
  const { classNames: t, styles: n, unstyled: o, vars: r, withAriaAttributes: s, onKeyDown: a, onClick: c, withKeyboardNavigation: l, size: d, ref: u, ...p } = ie("ComboboxSearch", p0, e), h = Wt(), v = h.getStyles("search"), g = dd({
    targetType: "input",
    withAriaAttributes: s,
    withKeyboardNavigation: l,
    withExpandedAttribute: !1,
    onKeyDown: a,
    onClick: c,
    autoComplete: "off"
  });
  return /* @__PURE__ */ i.jsx(Qt, {
    ref: rt(u, h.store.searchRef),
    classNames: [{ input: v.className }, t],
    styles: [{ input: v.style }, n],
    size: d || h.size,
    ...g,
    ...p,
    __staticSelector: "Combobox"
  });
});
gd.classes = wt;
gd.displayName = "@mantine/core/ComboboxSearch";
const h0 = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, Vh = ye((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: c, ref: l, ...d } = ie("ComboboxTarget", h0, e), u = bi(t);
  if (!u) throw new Error("Combobox.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const p = Wt(), h = dd({
    targetType: a,
    withAriaAttributes: r,
    withKeyboardNavigation: o,
    withExpandedAttribute: s,
    onKeyDown: u.props.onKeyDown,
    onClick: u.props.onClick,
    autoComplete: c
  }), v = m.cloneElement(u, {
    ...h,
    ...d
  });
  return /* @__PURE__ */ i.jsx(_t.Target, {
    refProp: n,
    ref: rt(l, p.store.targetRef),
    children: v
  });
});
Vh.displayName = "@mantine/core/ComboboxTarget";
function m0(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function g0(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function v0(e) {
  for (let t = 0; t < e.length; t += 1) if (!e[t].hasAttribute("data-combobox-disabled")) return t;
  return -1;
}
function vd({ defaultOpened: e, opened: t, onOpenedChange: n, onDropdownClose: o, onDropdownOpen: r, loop: s = !0, scrollBehavior: a = "instant" } = {}) {
  const [c, l] = bt({
    value: t,
    defaultValue: e,
    finalValue: !1,
    onChange: n
  }), d = m.useRef(null), u = m.useRef(-1), p = m.useRef(null), h = m.useRef(null), v = m.useRef(-1), g = m.useRef(-1), y = m.useRef(-1), x = m.useCallback((M = "unknown") => {
    c || (l(!0), r?.(M));
  }, [
    l,
    r,
    c
  ]), w = m.useCallback((M = "unknown") => {
    c && (l(!1), o?.(M));
  }, [
    l,
    o,
    c
  ]), C = m.useCallback((M = "unknown") => {
    c ? w(M) : x(M);
  }, [
    w,
    x,
    c
  ]), j = m.useCallback(() => {
    const M = xn(h.current);
    Pa(`#${d.current} [data-combobox-selected]`, M)?.removeAttribute("data-combobox-selected");
  }, []), k = m.useCallback((M) => {
    const E = xn(h.current), I = Pa(`#${d.current}`, E), P = I ? In("[data-combobox-option]", I) : null;
    if (!P) return null;
    const z = M >= P.length ? 0 : M < 0 ? P.length - 1 : M;
    return u.current = z, P?.[z] && !P[z].hasAttribute("data-combobox-disabled") ? (j(), P[z].setAttribute("data-combobox-selected", "true"), P[z].scrollIntoView({
      block: "nearest",
      behavior: a
    }), P[z].id) : null;
  }, [a, j]), N = m.useCallback(() => {
    const M = xn(h.current), E = Pa(`#${d.current} [data-combobox-active]`, M);
    if (E) {
      const I = In(`#${d.current} [data-combobox-option]`, M).findIndex((P) => P === E);
      return k(I);
    }
    return k(0);
  }, [k]), L = m.useCallback(() => {
    const M = xn(h.current), E = In(`#${d.current} [data-combobox-option]`, M);
    return k(g0(u.current, E, s));
  }, [k, s]), O = m.useCallback(() => {
    const M = xn(h.current), E = In(`#${d.current} [data-combobox-option]`, M);
    return k(m0(u.current, E, s));
  }, [k, s]), T = m.useCallback(() => {
    const M = xn(h.current), E = In(`#${d.current} [data-combobox-option]`, M);
    return k(v0(E));
  }, [k]), $ = m.useCallback((M = "selected", E) => {
    if (typeof M == "number") {
      u.current = M;
      const I = xn(h.current), P = In(`#${d.current} [data-combobox-option]`, I);
      E?.scrollIntoView && P[M]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
      return;
    }
    y.current = window.setTimeout(() => {
      const I = xn(h.current), P = In(`#${d.current} [data-combobox-option]`, I), z = P.findIndex((H) => H.hasAttribute(`data-combobox-${M}`));
      u.current = z, E?.scrollIntoView && P[z]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
    }, 0);
  }, []), R = m.useCallback(() => {
    u.current = -1, j();
  }, [j]), B = m.useCallback(() => {
    const M = xn(h.current);
    In(`#${d.current} [data-combobox-option]`, M)?.[u.current]?.click();
  }, []), F = m.useCallback((M) => {
    d.current = M;
  }, []), _ = m.useCallback(() => {
    v.current = window.setTimeout(() => p.current?.focus(), 0);
  }, []), D = m.useCallback(() => {
    g.current = window.setTimeout(() => h.current?.focus(), 0);
  }, []), V = m.useCallback(() => u.current, []);
  return m.useEffect(() => () => {
    window.clearTimeout(v.current), window.clearTimeout(g.current), window.clearTimeout(y.current);
  }, []), {
    dropdownOpened: c,
    openDropdown: x,
    closeDropdown: w,
    toggleDropdown: C,
    selectedOptionIndex: u.current,
    getSelectedOptionIndex: V,
    selectOption: k,
    selectFirstOption: T,
    selectActiveOption: N,
    selectNextOption: L,
    selectPreviousOption: O,
    resetSelectedOption: R,
    updateSelectedOptionIndex: $,
    listId: d.current,
    setListId: F,
    clickSelectedOption: B,
    searchRef: p,
    focusSearchInput: _,
    targetRef: h,
    focusTarget: D
  };
}
const b0 = {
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
}, Hh = We((e, { size: t, dropdownPadding: n }) => ({
  options: {
    "--combobox-option-fz": Ja(t),
    "--combobox-option-padding": Qe(t, "combobox-option-padding")
  },
  dropdown: {
    "--combobox-padding": n === void 0 ? void 0 : Ze(n),
    "--combobox-option-fz": Ja(t),
    "--combobox-option-padding": Qe(t, "combobox-option-padding")
  }
})), Me = (e) => {
  const t = ie("Combobox", b0, e), { classNames: n, styles: o, unstyled: r, children: s, store: a, vars: c, onOptionSubmit: l, onClose: d, size: u, dropdownPadding: p, resetSelectionOnOptionHover: h, __staticSelector: v, readOnly: g, attributes: y, floatingHeight: x, middlewares: w, ...C } = t, j = x === "viewport" ? {
    ...w,
    flip: !1,
    size: {
      ...typeof w?.size == "object" ? w.size : {},
      padding: typeof w?.size == "object" && w.size.padding !== void 0 ? w.size.padding : 10,
      apply: ({ availableHeight: T, availableWidth: $, elements: R, ...B }) => {
        R.floating.style.setProperty("--combobox-floating-max-height", `${T}px`);
        const F = w?.size;
        typeof F == "object" && F.apply ? F.apply({
          availableHeight: T,
          availableWidth: $,
          elements: R,
          ...B
        }) : F && Object.assign(R.floating.style, {
          maxWidth: `${$}px`,
          maxHeight: `${T}px`
        });
      }
    }
  } : w, k = vd(), N = a || k, L = Fe({
    name: v || "Combobox",
    classes: wt,
    props: t,
    classNames: n,
    styles: o,
    unstyled: r,
    attributes: y,
    vars: c,
    varsResolver: Hh
  }), O = () => {
    d?.(), N.closeDropdown();
  };
  return /* @__PURE__ */ i.jsx(d0, {
    value: {
      getStyles: L,
      store: N,
      onOptionSubmit: l,
      size: u,
      resetSelectionOnOptionHover: h,
      readOnly: g,
      floatingHeight: x
    },
    children: /* @__PURE__ */ i.jsx(_t, {
      opened: N.dropdownOpened,
      ...C,
      middlewares: j,
      onChange: (T) => !T && O(),
      withRoles: !1,
      unstyled: r,
      children: s
    })
  });
}, y0 = (e) => e;
Me.extend = y0;
Me.classes = wt;
Me.varsResolver = Hh;
Me.displayName = "@mantine/core/Combobox";
Me.Target = Vh;
Me.Dropdown = cd;
Me.Options = md;
Me.Option = hd;
Me.Search = gd;
Me.Empty = ld;
Me.Chevron = Ws;
Me.Footer = ud;
Me.Header = pd;
Me.EventsTarget = _h;
Me.DropdownTarget = Fh;
Me.Group = fd;
Me.ClearButton = zh;
Me.HiddenInput = Bh;
function qh({ children: e, role: t }) {
  const n = m.use(Tx);
  return n ? /* @__PURE__ */ i.jsx("div", {
    role: t,
    "aria-labelledby": n.labelId,
    "aria-describedby": n.describedBy,
    children: e
  }) : /* @__PURE__ */ i.jsx(i.Fragment, { children: e });
}
const bd = m.createContext(null), x0 = { hiddenInputValuesSeparator: "," }, yd = ko(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, readOnly: c, name: l, hiddenInputValuesSeparator: d, hiddenInputProps: u, maxSelectedValues: p, disabled: h, ...v } = ie("CheckboxGroup", x0, e), [g, y] = bt({
    value: t,
    defaultValue: n,
    finalValue: [],
    onChange: o
  }), x = (j) => {
    const k = typeof j == "string" ? j : j.currentTarget.value;
    if (c) return;
    const N = g.includes(k);
    !N && p && g.length >= p || y(N ? g.filter((L) => L !== k) : [...g, k]);
  }, w = (j) => {
    if (h) return !0;
    if (!p) return !1;
    const k = g.includes(j), N = g.length >= p;
    return !k && N;
  }, C = g.join(d);
  return /* @__PURE__ */ i.jsx(bd, {
    value: {
      value: g,
      onChange: x,
      size: r,
      isDisabled: w
    },
    children: /* @__PURE__ */ i.jsxs(Qt.Wrapper, {
      size: r,
      ...s,
      ...v,
      labelElement: "div",
      __staticSelector: "CheckboxGroup",
      children: [/* @__PURE__ */ i.jsx(qh, {
        role: "group",
        children: a
      }), /* @__PURE__ */ i.jsx("input", {
        type: "hidden",
        name: l,
        value: C,
        ...u
      })]
    })
  });
}));
yd.classes = Qt.Wrapper.classes;
yd.displayName = "@mantine/core/CheckboxGroup";
var Uh = { card: "m_26775b0a" };
const Wh = m.createContext(null), w0 = { withBorder: !0 }, Kh = We((e, { radius: t }) => ({ card: { "--card-radius": Mt(t) } })), Li = ye((e) => {
  const t = ie("CheckboxCard", w0, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, checked: l, mod: d, withBorder: u, value: p, onClick: h, defaultChecked: v, onChange: g, indeterminate: y, attributes: x, ...w } = t, C = Fe({
    name: "CheckboxCard",
    classes: Uh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: x,
    vars: c,
    varsResolver: Kh,
    rootSelector: "card"
  }), j = m.use(bd), k = typeof l == "boolean" ? l : j ? j.value.includes(p || "") : void 0, [N, L] = bt({
    value: k,
    defaultValue: v,
    finalValue: !1,
    onChange: g
  });
  return /* @__PURE__ */ i.jsx(Wh, {
    value: {
      checked: N,
      indeterminate: y
    },
    children: /* @__PURE__ */ i.jsx(kn, {
      mod: [{
        "with-border": u,
        checked: N,
        indeterminate: y
      }, d],
      ...C("card"),
      ...w,
      role: "checkbox",
      "aria-checked": y ? "mixed" : N,
      onClick: (O) => {
        h?.(O), j?.onChange(p || ""), L(!N);
      }
    })
  });
});
Li.displayName = "@mantine/core/CheckboxCard";
Li.classes = Uh;
Li.varsResolver = Kh;
var Gh = {
  indicator: "m_5e5256ee",
  icon: "m_1b1c543a",
  "indicator--outline": "m_76e20374"
};
const j0 = {
  icon: fp,
  variant: "filled",
  radius: "sm"
}, Yh = We((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const c = Ni({
    color: n || e.primaryColor,
    theme: e
  }), l = c.isThemeColor && c.shade === void 0 ? `var(--mantine-color-${c.color}-outline)` : c.color;
  return { indicator: {
    "--checkbox-size": Qe(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : Mt(t),
    "--checkbox-color": s === "outline" ? l : mt(n, e),
    "--checkbox-icon-color": r ? mt(r, e) : Hs(a, e) ? Kr({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), $i = ye((e) => {
  const t = ie("CheckboxIndicator", j0, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, icon: l, indeterminate: d, radius: u, color: p, iconColor: h, autoContrast: v, checked: g, mod: y, variant: x, disabled: w, attributes: C, ...j } = t, k = Fe({
    name: "CheckboxIndicator",
    classes: Gh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: C,
    vars: c,
    varsResolver: Yh,
    rootSelector: "indicator"
  }), N = m.use(Wh), L = typeof d == "boolean" ? d : N?.indeterminate, O = typeof g == "boolean" || typeof d == "boolean" ? g || d : N?.checked || N?.indeterminate || !1;
  return /* @__PURE__ */ i.jsx(ae, {
    ...k("indicator", { variant: x }),
    variant: x,
    mod: [{
      checked: O,
      disabled: w
    }, y],
    ...j,
    children: /* @__PURE__ */ i.jsx(l, {
      indeterminate: L,
      ...k("icon")
    })
  });
});
$i.displayName = "@mantine/core/CheckboxIndicator";
$i.classes = Gh;
$i.varsResolver = Yh;
var Xh = {
  root: "m_5f75b09e",
  body: "m_5f6e695e",
  labelWrapper: "m_d3ea56bb",
  label: "m_8ee546b8",
  description: "m_328f68c0",
  error: "m_8e8a99cc"
};
const S0 = Xh;
function xd({ __staticSelector: e, __stylesApiProps: t, className: n, classNames: o, styles: r, unstyled: s, children: a, label: c, description: l, id: d, disabled: u, error: p, size: h, labelPosition: v = "left", bodyElement: g = "div", labelElement: y = "label", variant: x, style: w, vars: C, mod: j, attributes: k, ...N }) {
  const L = Fe({
    name: e,
    props: t,
    className: n,
    style: w,
    classes: Xh,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: k
  }), O = l ? `${d}-description` : void 0, T = p && typeof p != "boolean" ? `${d}-error` : void 0;
  return /* @__PURE__ */ i.jsx(ae, {
    ...L("root"),
    __vars: {
      "--label-fz": Ja(h),
      "--label-lh": Qe(h, "label-lh")
    },
    mod: [{ "label-position": v }, j],
    variant: x,
    size: h,
    ...N,
    children: /* @__PURE__ */ i.jsxs(ae, {
      component: g,
      htmlFor: g === "label" ? d : void 0,
      ...L("body"),
      children: [a, /* @__PURE__ */ i.jsxs("div", {
        ...L("labelWrapper"),
        "data-disabled": u || void 0,
        children: [
          c && /* @__PURE__ */ i.jsx(ae, {
            component: y,
            htmlFor: y === "label" ? d : void 0,
            ...L("label"),
            "data-disabled": u || void 0,
            children: c
          }),
          l && /* @__PURE__ */ i.jsx(Qt.Description, {
            id: O,
            size: h,
            __inheritStyles: !1,
            ...L("description"),
            children: l
          }),
          p && typeof p != "boolean" && /* @__PURE__ */ i.jsx(Qt.Error, {
            id: T,
            size: h,
            __inheritStyles: !1,
            ...L("error"),
            children: p
          })
        ]
      })]
    })
  });
}
xd.displayName = "@mantine/core/InlineInput";
var Jh = {
  root: "m_bf2d988c",
  inner: "m_26062bec",
  input: "m_26063560",
  icon: "m_bf295423",
  "input--outline": "m_215c4542"
};
const k0 = {
  labelPosition: "right",
  icon: fp,
  withErrorStyles: !0,
  variant: "filled",
  radius: "sm"
}, Zh = We((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const c = Ni({
    color: n || e.primaryColor,
    theme: e
  }), l = c.isThemeColor && c.shade === void 0 ? `var(--mantine-color-${c.color}-outline)` : c.color;
  return { root: {
    "--checkbox-size": Qe(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : Mt(t),
    "--checkbox-color": s === "outline" ? l : mt(n, e),
    "--checkbox-icon-color": r ? mt(r, e) : Hs(a, e) ? Kr({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), gn = ye((e) => {
  const t = ie("Checkbox", k0, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, color: l, label: d, id: u, size: p, radius: h, wrapperProps: v, checked: g, labelPosition: y, description: x, error: w, disabled: C, variant: j, indeterminate: k, icon: N, rootRef: L, iconColor: O, onChange: T, autoContrast: $, mod: R, attributes: B, readOnly: F, onClick: _, withErrorStyles: D, ref: V, ...M } = t, E = m.useRef(null), I = m.use(bd), P = p || I?.size, z = Fe({
    name: "Checkbox",
    props: t,
    classes: Jh,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: B,
    vars: c,
    varsResolver: Zh
  }), { styleProps: H, rest: A } = Up(M), q = tn(u), X = [
    x ? `${q}-description` : void 0,
    w && typeof w != "boolean" ? `${q}-error` : void 0,
    A["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, ne = {
    checked: I?.value.includes(A.value) ?? g,
    onChange: (fe) => {
      F || (I?.onChange(fe), T?.(fe));
    }
  }, se = I?.isDisabled?.(A.value) ?? !1, ue = C || se;
  return m.useEffect(() => {
    E.current && (E.current.indeterminate = k || !1, k ? E.current.setAttribute("data-indeterminate", "true") : E.current.removeAttribute("data-indeterminate"));
  }, [k]), /* @__PURE__ */ i.jsx(xd, {
    ...z("root"),
    __staticSelector: "Checkbox",
    __stylesApiProps: t,
    id: q,
    size: P,
    labelPosition: y,
    label: d,
    description: x,
    error: w,
    disabled: ue,
    classNames: n,
    styles: s,
    unstyled: a,
    "data-checked": ne.checked || g || void 0,
    variant: j,
    ref: L,
    mod: R,
    attributes: B,
    inert: A.inert,
    ...H,
    ...v,
    children: /* @__PURE__ */ i.jsxs(ae, {
      ...z("inner"),
      mod: { labelPosition: y },
      children: [/* @__PURE__ */ i.jsx(ae, {
        component: "input",
        id: q,
        ref: rt(E, V),
        mod: {
          error: !!w,
          "with-error-styles": D
        },
        ...z("input", {
          focusable: !0,
          variant: j
        }),
        ...A,
        ...ne,
        "aria-describedby": X,
        disabled: ue,
        inert: A.inert,
        type: "checkbox",
        onClick: (fe) => {
          F && ne.checked === void 0 && fe.preventDefault(), _?.(fe);
        }
      }), /* @__PURE__ */ i.jsx(N, {
        indeterminate: k,
        ...z("icon")
      })]
    })
  });
});
gn.classes = {
  ...Jh,
  ...S0
};
gn.varsResolver = Zh;
gn.displayName = "@mantine/core/Checkbox";
gn.Group = yd;
gn.Indicator = $i;
gn.Card = Li;
function js(e) {
  return "group" in e;
}
function Qh({ options: e, search: t, limit: n }) {
  const o = t.trim().toLowerCase(), r = [];
  for (let s = 0; s < e.length; s += 1) {
    const a = e[s];
    if (r.length === n) return r;
    js(a) && r.push({
      group: a.group,
      items: Qh({
        options: a.items,
        search: t,
        limit: n - r.length
      })
    }), js(a) || a.label.toLowerCase().includes(o) && r.push(a);
  }
  return r;
}
function C0(e) {
  if (e.length === 0) return !0;
  for (const t of e)
    if (!("group" in t) || t.items.length > 0) return !1;
  return !0;
}
function em(e, t = /* @__PURE__ */ new Set()) {
  if (Array.isArray(e))
    for (const n of e) if (js(n)) em(n.items, t);
    else {
      if (typeof n.value > "u") throw new Error("[@mantine/core] Each option must have value property");
      if (t.has(n.value)) throw new Error(`[@mantine/core] Duplicate options are not supported. Option with value "${n.value}" was provided more than once`);
      t.add(n.value);
    }
}
function E0(e, t) {
  return Array.isArray(e) ? e.includes(t) : e === t;
}
function tm({ data: e, withCheckIcon: t, withAlignedLabels: n, value: o, checkIconPosition: r, unstyled: s, renderOption: a }) {
  if (!js(e)) {
    const l = E0(o, e.value), d = t && (l ? /* @__PURE__ */ i.jsx(pp, { className: wt.optionsDropdownCheckIcon }) : n ? /* @__PURE__ */ i.jsx("div", { className: wt.optionsDropdownCheckPlaceholder }) : null), u = /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
      r === "left" && d,
      /* @__PURE__ */ i.jsx("span", { children: e.label }),
      r === "right" && d
    ] });
    return /* @__PURE__ */ i.jsx(Me.Option, {
      value: e.value,
      disabled: e.disabled,
      className: Wn({ [wt.optionsDropdownOption]: !s }),
      "data-reverse": r === "right" || void 0,
      "data-checked": l || void 0,
      "aria-selected": l,
      active: l,
      children: typeof a == "function" ? a({
        option: e,
        checked: l
      }) : u
    });
  }
  const c = e.items.map((l) => /* @__PURE__ */ i.jsx(tm, {
    data: l,
    value: o,
    unstyled: s,
    withCheckIcon: t,
    withAlignedLabels: n,
    checkIconPosition: r,
    renderOption: a
  }, `${l.value}`));
  return /* @__PURE__ */ i.jsx(Me.Group, {
    label: e.group,
    children: c
  });
}
function N0({ data: e, hidden: t, hiddenWhenEmpty: n, filter: o, search: r, limit: s, maxDropdownHeight: a, floatingHeight: c, withScrollArea: l = !0, filterOptions: d = !0, withCheckIcon: u = !1, withAlignedLabels: p = !1, value: h, checkIconPosition: v, nothingFoundMessage: g, unstyled: y, labelId: x, renderOption: w, scrollAreaProps: C, "aria-label": j }) {
  const k = Wt();
  em(e);
  const N = typeof r == "string" ? (o || Qh)({
    options: e,
    search: d ? r : "",
    limit: s ?? 1 / 0
  }) : e, L = C0(N), O = N.map((T, $) => /* @__PURE__ */ i.jsx(tm, {
    data: T,
    withCheckIcon: u,
    withAlignedLabels: p,
    value: h,
    checkIconPosition: v,
    unstyled: y,
    renderOption: w
  }, js(T) ? `group-${typeof T.group == "string" ? T.group : $}` : `${T.value}`));
  return /* @__PURE__ */ i.jsx(Me.Dropdown, {
    hidden: t || n && L,
    "data-composed": !0,
    children: /* @__PURE__ */ i.jsxs(Me.Options, {
      labelledBy: x,
      "aria-label": j,
      children: [l ? /* @__PURE__ */ i.jsx(Nn.Autosize, {
        mah: (c ?? k.floatingHeight) === "viewport" ? "var(--combobox-floating-options-max-height)" : a ?? 220,
        type: "scroll",
        scrollbarSize: "var(--combobox-padding)",
        offsetScrollbars: "y",
        ...C,
        children: O
      }) : O, L && g && /* @__PURE__ */ i.jsx(Me.Empty, { children: g })]
    })
  });
}
function P0(e) {
  const t = e.currentTarget;
  return xn(t).activeElement !== t;
}
var nm = {
  root: "m_de3d2490",
  colorOverlay: "m_862f3d1b",
  shadowOverlay: "m_98ae7f22",
  alphaOverlay: "m_95709ac0",
  childrenOverlay: "m_93e74e3"
};
const $u = { withShadow: !0 }, om = We((e, { radius: t, size: n }) => ({ root: {
  "--cs-radius": t === void 0 ? void 0 : Mt(t),
  "--cs-size": Ze(n)
} })), Xo = Hp((e) => {
  const t = ie("ColorSwatch", $u, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, color: l, radius: d, withShadow: u, children: p, attributes: h, ...v } = ie("ColorSwatch", $u, t), g = Fe({
    name: "ColorSwatch",
    props: t,
    classes: nm,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: h,
    vars: c,
    varsResolver: om
  });
  return /* @__PURE__ */ i.jsxs(ae, {
    ...g("root", { focusable: !0 }),
    ...v,
    children: [
      /* @__PURE__ */ i.jsx("span", { ...g("alphaOverlay") }),
      u && /* @__PURE__ */ i.jsx("span", { ...g("shadowOverlay") }),
      /* @__PURE__ */ i.jsx("span", { ...g("colorOverlay", { style: { backgroundColor: l } }) }),
      /* @__PURE__ */ i.jsx("span", {
        ...g("childrenOverlay"),
        children: p
      })
    ]
  });
});
Xo.classes = nm;
Xo.varsResolver = om;
Xo.displayName = "@mantine/core/ColorSwatch";
function Xt(e, t = 0, n = 10 ** t) {
  return Math.round(n * e) / n;
}
function T0({ h: e, s: t, l: n, a: o }) {
  const r = t * ((n < 50 ? n : 100 - n) / 100);
  return {
    h: e,
    s: r > 0 ? 2 * r / (n + r) * 100 : 0,
    v: n + r,
    a: o
  };
}
const R0 = {
  grad: 360 / 400,
  turn: 360,
  rad: 360 / (Math.PI * 2)
};
function M0(e, t = "deg") {
  return Number(e) * (R0[t] || 1);
}
const I0 = /hsla?\(?\s*(-?\d*\.?\d+)(deg|rad|grad|turn)?[,\s]+(-?\d*\.?\d+)%?[,\s]+(-?\d*\.?\d+)%?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function Du(e) {
  const t = I0.exec(e);
  return t ? T0({
    h: M0(t[1], t[2]),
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
function tl({ r: e, g: t, b: n, a: o }) {
  const r = Math.max(e, t, n), s = r - Math.min(e, t, n), a = s ? r === e ? (t - n) / s : r === t ? 2 + (n - e) / s : 4 + (e - t) / s : 0;
  return {
    h: Xt(60 * (a < 0 ? a + 6 : a), 3),
    s: Xt(r ? s / r * 100 : 0, 3),
    v: Xt(r / 255 * 100, 3),
    a: o
  };
}
function nl(e) {
  const t = e[0] === "#" ? e.slice(1) : e;
  return t.length === 3 ? tl({
    r: parseInt(t[0] + t[0], 16),
    g: parseInt(t[1] + t[1], 16),
    b: parseInt(t[2] + t[2], 16),
    a: 1
  }) : tl({
    r: parseInt(t.slice(0, 2), 16),
    g: parseInt(t.slice(2, 4), 16),
    b: parseInt(t.slice(4, 6), 16),
    a: 1
  });
}
function A0(e) {
  const t = e[0] === "#" ? e.slice(1) : e, n = (s) => Xt(parseInt(s, 16) / 255, 3);
  if (t.length === 4) {
    const s = t.slice(0, 3), a = n(t[3] + t[3]);
    return {
      ...nl(s),
      a
    };
  }
  const o = t.slice(0, 6), r = n(t.slice(6, 8));
  return {
    ...nl(o),
    a: r
  };
}
const L0 = /rgba?\(?\s*(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function Ou(e) {
  const t = L0.exec(e);
  return t ? tl({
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
const rm = {
  hex: /^#?([0-9A-F]{3}){1,2}$/i,
  hexa: /^#?([0-9A-F]{4}){1,2}$/i,
  rgb: /^rgb\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  rgba: /^rgba\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  hsl: /hsl\(\s*(\d+)\s*,\s*(\d+(?:\.\d+)?%)\s*,\s*(\d+(?:\.\d+)?%)\)/i,
  hsla: /^hsla\((\d+),\s*([\d.]+)%,\s*([\d.]+)%,\s*(\d*(?:\.\d+)?)\)$/i
}, $0 = {
  hex: nl,
  hexa: A0,
  rgb: Ou,
  rgba: Ou,
  hsl: Du,
  hsla: Du
};
function ds(e) {
  for (const [, t] of Object.entries(rm)) if (t.test(e)) return !0;
  return !1;
}
function Io(e) {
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
  for (const [n, o] of Object.entries(rm)) if (o.test(t)) return $0[n](t);
  return {
    h: 0,
    s: 0,
    v: 0,
    a: 1
  };
}
const Di = m.createContext(null);
function wd({ position: e, ...t }) {
  return /* @__PURE__ */ i.jsx(ae, {
    __vars: {
      "--thumb-y-offset": `${e.y * 100}%`,
      "--thumb-x-offset": `${e.x * 100}%`
    },
    ...t
  });
}
wd.displayName = "@mantine/core/ColorPickerThumb";
var Oi = {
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
const Gr = ye((e) => {
  const t = ie("ColorSlider", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, onChange: l, onChangeEnd: d, maxValue: u, round: p, size: h = "md", focusable: v = !0, value: g, overlays: y, thumbColor: x = "transparent", onScrubStart: w, onScrubEnd: C, __staticSelector: j = "ColorPicker", attributes: k, ref: N, ...L } = t, O = Fe({
    name: j,
    classes: Oi,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    rootSelector: "slider"
  }), T = m.use(Di)?.getStyles || O, $ = Yo(), [R, B] = m.useState({
    y: 0,
    x: g / u
  }), F = m.useRef(R), _ = (I) => p ? Math.round(I * u) : I * u, { ref: D } = Yp(({ x: I, y: P }) => {
    F.current = {
      x: I,
      y: P
    }, l?.(_(I));
  }, {
    onScrubEnd: () => {
      const { x: I } = F.current;
      d?.(_(I)), C?.();
    },
    onScrubStart: w
  });
  Cr(() => {
    B({
      y: 0,
      x: g / u
    });
  }, [g]);
  const V = (I, P) => {
    I.preventDefault();
    const z = Gp(P);
    l?.(_(z.x)), d?.(_(z.x));
  }, M = (I) => {
    switch (I.key) {
      case "ArrowRight":
        V(I, {
          x: R.x + 0.05,
          y: R.y
        });
        break;
      case "ArrowLeft":
        V(I, {
          x: R.x - 0.05,
          y: R.y
        });
    }
  }, E = y.map((I, P) => /* @__PURE__ */ m.createElement("div", {
    ...T("sliderOverlay"),
    style: I,
    key: P
  }));
  return /* @__PURE__ */ i.jsxs(ae, {
    ...L,
    ref: rt(D, N),
    ...T("slider"),
    size: h,
    role: "slider",
    "aria-valuenow": g,
    "aria-valuemax": u,
    "aria-valuemin": 0,
    tabIndex: v ? 0 : -1,
    onKeyDown: M,
    "data-focus-ring": $.focusRing,
    __vars: { "--cp-thumb-size": `var(--cp-thumb-size-${h})` },
    children: [E, /* @__PURE__ */ i.jsx(wd, {
      position: R,
      ...T("thumb", { style: {
        top: Ze(1),
        background: x
      } })
    })]
  });
});
Gr.displayName = "@mantine/core/ColorSlider";
Gr.classes = Oi;
const D0 = { __staticSelector: "AlphaSlider" }, jd = ye((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = ie("AlphaSlider", D0, e);
  return /* @__PURE__ */ i.jsx(Gr, {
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
jd.displayName = "@mantine/core/AlphaSlider";
jd.classes = Gr.classes;
function sm({ h: e, s: t, v: n, a: o }) {
  const r = e / 360 * 6, s = t / 100, a = n / 100, c = Math.floor(r), l = a * (1 - s), d = a * (1 - (r - c) * s), u = a * (1 - (1 - r + c) * s), p = c % 6;
  return {
    r: Xt([
      a,
      d,
      l,
      l,
      u,
      a
    ][p] * 255),
    g: Xt([
      u,
      a,
      a,
      d,
      l,
      l
    ][p] * 255),
    b: Xt([
      l,
      l,
      u,
      a,
      a,
      d
    ][p] * 255),
    a: Xt(o, 2)
  };
}
function zu(e, t) {
  const { r: n, g: o, b: r, a: s } = sm(e);
  return t ? `rgba(${n}, ${o}, ${r}, ${Xt(s, 2)})` : `rgb(${n}, ${o}, ${r})`;
}
function Fu({ h: e, s: t, v: n, a: o }, r) {
  const s = (200 - t) * n / 100, a = {
    h: Math.round(e),
    s: Math.round(s > 0 && s < 200 ? t * n / 100 / (s <= 100 ? s : 200 - s) * 100 : 0),
    l: Math.round(s / 2)
  };
  return r ? `hsla(${a.h}, ${a.s}%, ${a.l}%, ${Xt(o, 2)})` : `hsl(${a.h}, ${a.s}%, ${a.l}%)`;
}
function Ma(e) {
  const t = e.toString(16);
  return t.length < 2 ? `0${t}` : t;
}
function am(e) {
  const { r: t, g: n, b: o } = sm(e);
  return `#${Ma(t)}${Ma(n)}${Ma(o)}`;
}
function O0(e) {
  const t = Math.round(e.a * 255);
  return `${am(e)}${Ma(t)}`;
}
const kc = {
  hex: am,
  hexa: (e) => O0(e),
  rgb: (e) => zu(e, !1),
  rgba: (e) => zu(e, !0),
  hsl: (e) => Fu(e, !1),
  hsla: (e) => Fu(e, !0)
};
function an(e, t) {
  return t ? e in kc ? kc[e](t) : kc.hex(t) : "#000000";
}
const z0 = { __staticSelector: "HueSlider" }, Sd = ye((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = ie("HueSlider", z0, e);
  return /* @__PURE__ */ i.jsx(Gr, {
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
Sd.displayName = "@mantine/core/HueSlider";
Sd.classes = Gr.classes;
function im({ className: e, onChange: t, onChangeEnd: n, value: o, saturationLabel: r, focusable: s = !0, size: a, color: c, onScrubStart: l, onScrubEnd: d, ...u }) {
  const { getStyles: p } = m.use(Di), [h, v] = m.useState({
    x: o.s / 100,
    y: 1 - o.v / 100
  }), g = m.useRef(h), { ref: y } = Yp(({ x: C, y: j }) => {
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
    const k = Gp(j);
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
    ref: y,
    ...u,
    role: "slider",
    "aria-label": r,
    "aria-valuenow": h.x,
    "aria-valuetext": an("rgba", o),
    tabIndex: s ? 0 : -1,
    onKeyDown: w,
    children: [
      /* @__PURE__ */ i.jsx("div", { ...p("saturationOverlay", { style: { backgroundColor: `hsl(${o.h}, 100%, 50%)` } }) }),
      /* @__PURE__ */ i.jsx("div", { ...p("saturationOverlay", { style: { backgroundImage: "linear-gradient(90deg, #fff, transparent)" } }) }),
      /* @__PURE__ */ i.jsx("div", { ...p("saturationOverlay", { style: { backgroundImage: "linear-gradient(0deg, #000, transparent)" } }) }),
      /* @__PURE__ */ i.jsx(wd, {
        position: h,
        ...p("thumb", { style: { backgroundColor: c } })
      })
    ]
  });
}
im.displayName = "@mantine/core/Saturation";
function cm({ className: e, datatype: t, setValue: n, onChangeEnd: o, size: r, focusable: s, data: a, swatchesPerRow: c, value: l, ...d }) {
  const u = m.use(Di), p = a.map((h, v) => /* @__PURE__ */ m.createElement(Xo, {
    ...u.getStyles("swatch"),
    unstyled: u.unstyled,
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
  }, l === h && /* @__PURE__ */ i.jsx(pp, {
    size: "35%",
    color: Rx(h) < 0.5 ? "white" : "black"
  })));
  return /* @__PURE__ */ i.jsx(ae, {
    ...u.getStyles("swatches"),
    ...d,
    children: p
  });
}
cm.displayName = "@mantine/core/Swatches";
const F0 = {
  swatchesPerRow: 7,
  withPicker: !0,
  focusable: !0,
  size: "md",
  __staticSelector: "ColorPicker"
}, lm = We((e, { size: t, swatchesPerRow: n }) => ({ wrapper: {
  "--cp-preview-size": Qe(t, "cp-preview-size"),
  "--cp-width": Qe(t, "cp-width"),
  "--cp-body-spacing": zt(t),
  "--cp-swatch-size": `${100 / n}%`,
  "--cp-thumb-size": Qe(t, "cp-thumb-size"),
  "--cp-saturation-height": Qe(t, "cp-saturation-height")
} })), zi = ye((e) => {
  const t = ie("ColorPicker", F0, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, format: l = "hex", value: d, defaultValue: u, onChange: p, onChangeEnd: h, withPicker: v, size: g, saturationLabel: y, hueLabel: x, alphaLabel: w, focusable: C, swatches: j, swatchesPerRow: k, fullWidth: N, onColorSwatchClick: L, __staticSelector: O, mod: T, attributes: $, name: R, hiddenInputProps: B, ...F } = t, _ = Fe({
    name: O,
    props: t,
    classes: Oi,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: $,
    rootSelector: "wrapper",
    vars: c,
    varsResolver: lm
  }), D = m.useRef(l || "hex"), V = m.useRef(""), M = m.useRef(-1), E = m.useRef(!1), I = l === "hexa" || l === "rgba" || l === "hsla", [P, z, H] = bt({
    value: d,
    defaultValue: u,
    finalValue: "#FFFFFF",
    onChange: p
  }), [A, q] = m.useState(Io(P)), X = () => {
    window.clearTimeout(M.current), E.current = !0;
  }, ne = () => {
    window.clearTimeout(M.current), M.current = window.setTimeout(() => {
      E.current = !1;
    }, 200);
  }, se = (ue) => {
    q((fe) => {
      const Ne = {
        ...fe,
        ...ue
      };
      return V.current = an(D.current, Ne), Ne;
    }), z(V.current);
  };
  return Cr(() => {
    typeof d == "string" && ds(d) && !E.current && q(Io(d));
  }, [d]), Cr(() => {
    D.current = l || "hex", z(an(D.current, A));
  }, [l]), /* @__PURE__ */ i.jsx(Di, {
    value: {
      getStyles: _,
      unstyled: a
    },
    children: /* @__PURE__ */ i.jsxs(ae, {
      ..._("wrapper"),
      size: g,
      mod: [{ "full-width": N }, T],
      ...F,
      children: [
        R && /* @__PURE__ */ i.jsx("input", {
          type: "hidden",
          name: R,
          value: P,
          ...B
        }),
        v && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [/* @__PURE__ */ i.jsx(im, {
          value: A,
          onChange: se,
          onChangeEnd: ({ s: ue, v: fe }) => h?.(an(D.current, {
            ...A,
            s: ue,
            v: fe
          })),
          color: P,
          size: g,
          focusable: C,
          saturationLabel: y,
          onScrubStart: X,
          onScrubEnd: ne
        }), /* @__PURE__ */ i.jsxs("div", {
          ..._("body"),
          children: [/* @__PURE__ */ i.jsxs("div", {
            ..._("sliders"),
            children: [/* @__PURE__ */ i.jsx(Sd, {
              value: A.h,
              onChange: (ue) => se({ h: ue }),
              onChangeEnd: (ue) => h?.(an(D.current, {
                ...A,
                h: ue
              })),
              size: g,
              focusable: C,
              "aria-label": x,
              onScrubStart: X,
              onScrubEnd: ne
            }), I && /* @__PURE__ */ i.jsx(jd, {
              value: A.a,
              onChange: (ue) => se({ a: ue }),
              onChangeEnd: (ue) => {
                h?.(an(D.current, {
                  ...A,
                  a: ue
                }));
              },
              size: g,
              color: an("hex", A),
              focusable: C,
              "aria-label": w,
              onScrubStart: X,
              onScrubEnd: ne
            })]
          }), I && /* @__PURE__ */ i.jsx(Xo, {
            color: P,
            radius: "sm",
            size: "var(--cp-preview-size)",
            ..._("preview")
          })]
        })] }),
        Array.isArray(j) && /* @__PURE__ */ i.jsx(cm, {
          data: j,
          swatchesPerRow: k,
          focusable: C,
          setValue: z,
          value: P,
          onChangeEnd: (ue) => {
            const fe = an(l, Io(ue));
            L?.(fe), h?.(fe), H || q(Io(ue));
          }
        })
      ]
    })
  });
});
zi.classes = Oi;
zi.varsResolver = lm;
zi.displayName = "@mantine/core/ColorPicker";
function _0({ style: e, ...t }) {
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
var _u = {
  eyeDropperIcon: "m_b077c2bc",
  eyeDropperButton: "m_66a028b5",
  colorPreview: "m_c5ccdcab",
  dropdown: "m_5ece2cd7"
};
const Bu = {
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
}, dm = We((e, { size: t }) => ({
  eyeDropperIcon: { "--ci-eye-dropper-icon-size": Qe(t, "ci-eye-dropper-icon-size") },
  eyeDropperButton: { "--ci-button-size": Qe(t, "ci-button-size") },
  colorPreview: { "--ci-preview-size": Qe(t, "ci-preview-size") }
})), Ks = ye((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "ColorInput"
  ], Bu, e), { classNames: n, styles: o, unstyled: r, disallowInput: s, fixOnBlur: a, popoverProps: c, withPreview: l, withEyeDropper: d, eyeDropperIcon: u, closeOnColorSwatchClick: p, eyeDropperButtonProps: h, value: v, defaultValue: g, onChange: y, onChangeEnd: x, onClick: w, onFocus: C, onBlur: j, inputProps: k, format: N = "hex", wrapperProps: L, readOnly: O, withPicker: T, swatches: $, disabled: R, leftSection: B, rightSection: F, swatchesPerRow: _, fullWidth: D, ...V } = Ix("ColorInput", Bu, e), M = Fe({
    name: "ColorInput",
    props: t,
    classes: _u,
    classNames: n,
    styles: o,
    unstyled: r,
    rootSelector: "wrapper",
    vars: t.vars,
    varsResolver: dm
  }), { resolvedClassNames: E, resolvedStyles: I } = Pi({
    classNames: n,
    styles: o,
    props: t
  }), [P, z] = m.useState(!1), [H, A] = m.useState(""), [q, X] = bt({
    value: v,
    defaultValue: g,
    finalValue: "",
    onChange: y
  }), { supported: ne, open: se } = Wx(), ue = /* @__PURE__ */ i.jsx(pn, {
    ...h,
    ...M("eyeDropperButton", {
      className: h?.className,
      style: h?.style
    }),
    variant: "subtle",
    color: "gray",
    unstyled: r,
    onClick: () => se().then((G) => {
      if (G?.sRGBHex) {
        const ce = an(N, Io(G.sRGBHex));
        X(ce), x?.(ce);
      }
    }).catch(() => {
    }),
    children: u || /* @__PURE__ */ i.jsx(_0, { ...M("eyeDropperIcon") })
  }), fe = (G) => {
    C?.(G), z(!0);
  }, Ne = (G) => {
    a && X(H), j?.(G), z(!1);
  }, te = (G) => {
    w?.(G), z(!0);
  };
  return m.useEffect(() => {
    (ds(q) || q.trim() === "") && A(q);
  }, [q]), Cr(() => {
    ds(q) && X(an(N, Io(q)));
  }, [N]), /* @__PURE__ */ i.jsx(Qt.Wrapper, {
    ...L,
    classNames: E,
    styles: I,
    __staticSelector: "ColorInput",
    children: /* @__PURE__ */ i.jsxs(_t, {
      __staticSelector: "ColorInput",
      position: "bottom-start",
      offset: 5,
      opened: P,
      width: D ? "target" : void 0,
      ...c,
      classNames: E,
      styles: I,
      unstyled: r,
      withRoles: !1,
      disabled: O || T === !1 && (!Array.isArray($) || $.length === 0),
      children: [/* @__PURE__ */ i.jsx(_t.Target, { children: /* @__PURE__ */ i.jsx(Qt, {
        autoComplete: "off",
        ...V,
        ...k,
        classNames: E,
        styles: I,
        disabled: R,
        __staticSelector: "ColorInput",
        onFocus: fe,
        onBlur: Ne,
        onClick: te,
        spellCheck: !1,
        value: q,
        onChange: (G) => {
          const ce = G.currentTarget.value;
          X(ce), ds(ce) && x?.(an(N, Io(ce)));
        },
        leftSection: B || (l ? /* @__PURE__ */ i.jsx(Xo, {
          color: ds(q) ? q : "#fff",
          size: "var(--ci-preview-size)",
          ...M("colorPreview")
        }) : null),
        readOnly: s || O,
        pointer: s,
        unstyled: r,
        rightSection: F || (d && !R && !O && ne ? ue : null)
      }) }), /* @__PURE__ */ i.jsx(_t.Dropdown, {
        onMouseDown: (G) => G.preventDefault(),
        className: _u.dropdown,
        children: /* @__PURE__ */ i.jsx(zi, {
          __staticSelector: "ColorInput",
          value: q,
          onChange: X,
          onChangeEnd: x,
          format: N,
          swatches: $,
          swatchesPerRow: _,
          withPicker: T,
          size: k.size,
          focusable: !1,
          unstyled: r,
          styles: I,
          classNames: E,
          onColorSwatchClick: () => p && z(!1),
          attributes: L.attributes,
          fullWidth: D
        })
      })]
    })
  });
});
Ks.classes = Ut.classes;
Ks.varsResolver = dm;
Ks.displayName = "@mantine/core/ColorInput";
var um = {
  root: "m_3eebeb36",
  label: "m_9e365f20"
};
const B0 = { orientation: "horizontal" }, fm = We((e, { color: t, variant: n, size: o }) => ({ root: {
  "--divider-color": t ? mt(t, e) : void 0,
  "--divider-border-style": n,
  "--divider-size": Qe(o, "divider-size")
} })), Fi = ye((e) => {
  const t = ie("Divider", B0, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, color: l, orientation: d, label: u, labelPosition: p, mod: h, attributes: v, ...g } = t, y = Fe({
    name: "Divider",
    classes: um,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: v,
    vars: c,
    varsResolver: fm
  });
  return /* @__PURE__ */ i.jsx(ae, {
    mod: [{
      orientation: d,
      withLabel: !!u
    }, h],
    role: "separator",
    ...y("root"),
    ...g,
    children: u && /* @__PURE__ */ i.jsx(ae, {
      component: "span",
      mod: { position: p },
      ...y("label"),
      children: u
    })
  });
});
Fi.classes = um;
Fi.varsResolver = fm;
Fi.displayName = "@mantine/core/Divider";
const pm = ko((e) => {
  const { onChange: t, children: n, multiple: o, accept: r, name: s, form: a, resetRef: c, disabled: l, capture: d, inputProps: u, ref: p, ...h } = ie("FileButton", null, e), v = m.useRef(null), g = () => {
    !l && v.current?.click();
  }, y = (w) => {
    if (w.currentTarget.files === null) return t(o ? [] : null);
    t(o ? Array.from(w.currentTarget.files) : w.currentTarget.files[0] || null);
  };
  return hp(c, () => {
    v.current && (v.current.value = "");
  }), /* @__PURE__ */ i.jsxs(i.Fragment, { children: [/* @__PURE__ */ i.jsx("input", {
    style: { display: "none" },
    type: "file",
    accept: r,
    multiple: o,
    onChange: y,
    ref: rt(p, v),
    name: s,
    form: a,
    capture: d,
    ...u
  }), n({
    onClick: g,
    ...h
  })] });
});
pm.displayName = "@mantine/core/FileButton";
const V0 = ({ value: e }) => /* @__PURE__ */ i.jsx("div", {
  style: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },
  children: Array.isArray(e) ? e.map((t) => t.name).join(", ") : e?.name
}), H0 = {
  valueComponent: V0,
  size: "sm"
}, _i = ko((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "FileInput"
  ], H0, e), { unstyled: n, vars: o, onChange: r, value: s, defaultValue: a, multiple: c, accept: l, name: d, form: u, valueComponent: p, clearable: h, clearSectionMode: v, clearButtonProps: g, readOnly: y, capture: x, fileInputProps: w, rightSection: C, size: j, placeholder: k, component: N, resetRef: L, classNames: O, styles: T, attributes: $, ...R } = t, B = m.useRef(null), { resolvedClassNames: F, resolvedStyles: _ } = Pi({
    classNames: O,
    styles: T,
    props: t
  }), [D, V] = bt({
    value: s,
    defaultValue: a,
    onChange: r,
    finalValue: c ? [] : null
  }), M = Array.isArray(D) ? D.length !== 0 : D !== null, E = /* @__PURE__ */ i.jsx(Ei, {
    ...g,
    variant: "subtle",
    onClick: () => V(c ? [] : null),
    size: j,
    unstyled: n
  }), I = h && M && !y;
  return m.useEffect(() => {
    (Array.isArray(D) && D.length === 0 || D === null) && B.current?.();
  }, [D]), /* @__PURE__ */ i.jsx(pm, {
    onChange: V,
    multiple: c,
    accept: l,
    name: d,
    form: u,
    resetRef: rt(B, L),
    disabled: y,
    capture: x,
    inputProps: w,
    children: (P) => /* @__PURE__ */ i.jsx(Ut, {
      component: N || "button",
      rightSection: C,
      __clearSection: E,
      __clearable: I,
      __clearSectionMode: v,
      ...P,
      ...R,
      __staticSelector: "FileInput",
      multiline: !0,
      type: "button",
      pointer: !0,
      __stylesApiProps: t,
      unstyled: n,
      size: j,
      classNames: O,
      styles: T,
      attributes: $,
      children: M ? /* @__PURE__ */ i.jsx(p, { value: D }) : /* @__PURE__ */ i.jsx(Qt.Placeholder, {
        __staticSelector: "FileInput",
        classNames: F,
        styles: _,
        attributes: $,
        children: k
      })
    })
  });
});
_i.classes = Ut.classes;
_i.displayName = "@mantine/core/FileInput";
const q0 = [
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
], Vu = {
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
function Hu(e) {
  Object.keys(Vu).forEach((t) => {
    e.style.setProperty(t, Vu[t], "important");
  });
}
function U0(e) {
  const t = window.getComputedStyle(e);
  if (t === null) return null;
  const n = {};
  for (const o of q0) n[o] = t[o];
  return n.boxSizing === "" ? null : {
    sizingStyle: n,
    paddingSize: parseFloat(n.paddingBottom) + parseFloat(n.paddingTop),
    borderSize: parseFloat(n.borderBottomWidth) + parseFloat(n.borderTopWidth)
  };
}
let ct = null;
function W0(e, t, n = 1, o = 1 / 0) {
  ct || (ct = document.createElement("textarea"), ct.setAttribute("tabindex", "-1"), ct.setAttribute("aria-hidden", "true"), ct.setAttribute("aria-label", "autosize measurement"), Hu(ct)), ct.parentNode === null && document.body.appendChild(ct);
  const { paddingSize: r, borderSize: s, sizingStyle: a } = e, { boxSizing: c } = a;
  Object.keys(a).forEach((h) => {
    ct.style[h] = a[h];
  }), Hu(ct), ct.value = t;
  let l = c === "border-box" ? ct.scrollHeight + s : ct.scrollHeight - r;
  ct.value = t, l = c === "border-box" ? ct.scrollHeight + s : ct.scrollHeight - r, ct.value = "x";
  const d = ct.scrollHeight - r;
  let u = d * n;
  c === "border-box" && (u = u + r + s), l = Math.max(u, l);
  let p = d * o;
  return c === "border-box" && (p = p + r + s), l = Math.min(p, l), [l, d];
}
function K0({ maxRows: e, minRows: t, onChange: n, ref: o, ...r }) {
  const s = r.value !== void 0, a = m.useRef(null), c = rt(a, o), l = m.useRef(0), d = m.useRef(0), u = () => {
    const v = a.current;
    if (!v) return;
    const g = U0(v);
    if (!g) return;
    const [y] = W0(g, v.value || v.placeholder || "x", t, e);
    l.current !== y && (l.current = y, v.style.setProperty("height", `${y}px`, "important"));
  }, p = m.useEffectEvent(u), h = (v) => {
    s || u(), n?.(v);
  };
  return m.useLayoutEffect(u), m.useEffect(() => {
    const v = () => u();
    return window.addEventListener("resize", v), () => window.removeEventListener("resize", v);
  }, []), m.useEffect(() => {
    const v = a.current;
    if (!v || typeof ResizeObserver > "u") return;
    d.current = v.offsetWidth;
    let g = 0;
    const y = new ResizeObserver(() => {
      a.current && a.current.offsetWidth !== d.current && (d.current = a.current.offsetWidth, cancelAnimationFrame(g), g = requestAnimationFrame(p));
    });
    return y.observe(v), () => {
      cancelAnimationFrame(g), y.disconnect();
    };
  }, []), m.useEffect(() => {
    const v = () => u();
    return document.fonts.addEventListener("loadingdone", v), () => document.fonts.removeEventListener("loadingdone", v);
  }, []), m.useEffect(() => {
    const v = (g) => {
      if (a.current?.form === g.target && !s) {
        const y = a.current.value;
        requestAnimationFrame(() => {
          a.current && y !== a.current.value && u();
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
const Ho = ye((e) => {
  const { autosize: t, maxRows: n, minRows: o, __staticSelector: r, resize: s, bottomSection: a, bottomSectionProps: c, ...l } = ie([
    "Input",
    "InputWrapper",
    "Textarea"
  ], null, e), d = t && Xp() !== "test", u = d ? {
    maxRows: n,
    minRows: o
  } : {};
  return /* @__PURE__ */ i.jsx(Ut, {
    component: d ? K0 : "textarea",
    ...l,
    __staticSelector: r || "Textarea",
    __bottomSection: a,
    __bottomSectionProps: c,
    multiline: !0,
    "data-no-overflow": t && n === void 0 || void 0,
    __vars: { "--input-resize": s },
    ...u
  });
});
Ho.classes = Ut.classes;
Ho.displayName = "@mantine/core/Textarea";
const [G0, Yr] = Jn("Modal component was not found in tree");
var Qn = {
  root: "m_9df02822",
  content: "m_54c44539",
  inner: "m_1f958f16",
  header: "m_d0e2b9cd"
};
const Bi = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalBody", null, e), c = Yr();
  return /* @__PURE__ */ i.jsx(wh, {
    ...c.getStyles("body", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Bi.classes = Qn;
Bi.displayName = "@mantine/core/ModalBody";
const Vi = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalCloseButton", null, e), c = Yr();
  return /* @__PURE__ */ i.jsx(jh, {
    ...c.getStyles("close", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Vi.classes = Qn;
Vi.displayName = "@mantine/core/ModalCloseButton";
const Hi = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, __hidden: c, ...l } = ie("ModalContent", null, e), d = Yr(), u = d.scrollAreaComponent || n0;
  return /* @__PURE__ */ i.jsx(Sh, {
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
    children: /* @__PURE__ */ i.jsx(u, {
      style: { maxHeight: d.fullScreen ? "100dvh" : `calc(100dvh - (${Ze(d.yOffset)} * 2))` },
      children: a
    })
  });
});
Hi.classes = Qn;
Hi.displayName = "@mantine/core/ModalContent";
const qi = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalHeader", null, e), c = Yr();
  return /* @__PURE__ */ i.jsx(kh, {
    ...c.getStyles("header", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
qi.classes = Qn;
qi.displayName = "@mantine/core/ModalHeader";
const Ui = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalOverlay", null, e), c = Yr();
  return /* @__PURE__ */ i.jsx(Ch, {
    ...c.getStyles("overlay", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Ui.classes = Qn;
Ui.displayName = "@mantine/core/ModalOverlay";
const Y0 = {
  __staticSelector: "Modal",
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: Wo("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  yOffset: "5dvh"
}, hm = We((e, { radius: t, size: n, yOffset: o, xOffset: r }) => ({ root: {
  "--modal-radius": t === void 0 ? void 0 : Mt(t),
  "--modal-size": Qe(n, "modal-size"),
  "--modal-y-offset": Ze(o),
  "--modal-x-offset": Ze(r)
} })), Gs = ye((e) => {
  const t = ie("ModalRoot", Y0, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, yOffset: l, scrollAreaComponent: d, radius: u, fullScreen: p, centered: h, xOffset: v, __staticSelector: g, attributes: y, ...x } = t, w = Fe({
    name: g,
    classes: Qn,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: c,
    varsResolver: hm
  });
  return /* @__PURE__ */ i.jsx(G0, {
    value: {
      yOffset: l,
      scrollAreaComponent: d,
      getStyles: w,
      fullScreen: p
    },
    children: /* @__PURE__ */ i.jsx(xh, {
      ...w("root"),
      "data-full-screen": p || void 0,
      "data-centered": h || void 0,
      "data-offset-scrollbars": d === Nn.Autosize || void 0,
      unstyled: a,
      ...x
    })
  });
});
Gs.classes = Qn;
Gs.varsResolver = hm;
Gs.displayName = "@mantine/core/ModalRoot";
const mm = m.createContext(null);
function gm({ children: e }) {
  const [t, n] = m.useState([]), [o, r] = m.useState(Wo("modal")), [s] = m.useState(() => /* @__PURE__ */ new WeakSet());
  return /* @__PURE__ */ i.jsx(mm, {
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
gm.displayName = "@mantine/core/ModalStack";
const Wi = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalTitle", null, e), c = Yr();
  return /* @__PURE__ */ i.jsx(Eh, {
    ...c.getStyles("title", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Wi.classes = Qn;
Wi.displayName = "@mantine/core/ModalTitle";
const X0 = {
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: Wo("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  withOverlay: !0,
  withCloseButton: !0
}, pt = ye((e) => {
  const { title: t, withOverlay: n, overlayProps: o, withCloseButton: r, closeButtonProps: s, children: a, radius: c, opened: l, stackId: d, zIndex: u, ...p } = ie("Modal", X0, e), h = m.use(mm), v = !!t || r, g = h && d ? {
    closeOnEscape: h.currentId === d,
    trapFocus: h.currentId === d,
    zIndex: h.getZIndex(d),
    __handledEscapeEvents: h.handledEscapeEvents
  } : {}, y = n === !1 ? !1 : d && h ? h.currentId === d : l;
  return m.useEffect(() => {
    h && d && (l ? h.addModal(d, u || Wo("modal")) : h.removeModal(d));
  }, [
    l,
    d,
    u
  ]), /* @__PURE__ */ i.jsxs(Gs, {
    radius: c,
    opened: l,
    zIndex: h && d ? h.getZIndex(d) : u,
    ...p,
    ...g,
    children: [n && /* @__PURE__ */ i.jsx(Ui, {
      visible: y,
      transitionProps: h && d ? { duration: 0 } : void 0,
      ...o
    }), /* @__PURE__ */ i.jsxs(Hi, {
      radius: c,
      __hidden: h && d && l ? d !== h.currentId : !1,
      children: [v && /* @__PURE__ */ i.jsxs(qi, { children: [t && /* @__PURE__ */ i.jsx(Wi, { children: t }), r && /* @__PURE__ */ i.jsx(Vi, { ...s })] }), /* @__PURE__ */ i.jsx(Bi, { children: a })]
    })]
  });
});
pt.classes = Qn;
pt.displayName = "@mantine/core/Modal";
pt.Root = Gs;
pt.Overlay = Ui;
pt.Content = Hi;
pt.Body = Bi;
pt.Header = qi;
pt.Title = Wi;
pt.CloseButton = Vi;
pt.Stack = gm;
function J0(e, t) {
  const n = t.trim().toLowerCase();
  if (n === "") return;
  const o = Object.values(e).filter((r) => !r.disabled && r.label.trim().toLowerCase() === n);
  return o.length === 1 ? o[0] : void 0;
}
function Z0(e) {
  return "group" in e;
}
function kd({ data: e }) {
  if (Z0(e)) {
    const r = e.items.map((s) => /* @__PURE__ */ i.jsx(kd, { data: s }, s.value));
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
kd.displayName = "@mantine/core/NativeSelectOption";
const Q0 = {
  size: "sm",
  rightSectionPointerEvents: "none"
}, yo = ye((e) => {
  const { data: t, children: n, size: o, error: r, rightSection: s, unstyled: a, ...c } = ie([
    "Input",
    "InputWrapper",
    "NativeSelect"
  ], Q0, e), l = $h(t).map((d, u) => /* @__PURE__ */ i.jsx(kd, { data: d }, u));
  return /* @__PURE__ */ i.jsx(Ut, {
    component: "select",
    ...c,
    __staticSelector: "NativeSelect",
    size: o,
    pointer: !0,
    error: r,
    unstyled: a,
    rightSection: s || /* @__PURE__ */ i.jsx(Ws, {
      size: o,
      error: r,
      unstyled: a
    }),
    children: n || l
  });
});
yo.classes = Ut.classes;
yo.displayName = "@mantine/core/NativeSelect";
function vm(e, t) {
  var n = {};
  for (var o in e)
    Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
var Nr;
(function(e) {
  e.event = "event", e.props = "prop";
})(Nr || (Nr = {}));
function so() {
}
function ej(e) {
  var t, n = void 0;
  return function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t && o.length === t.length && o.every(function(s, a) {
      return s === t[a];
    }) || (t = o, n = e.apply(void 0, o)), n;
  };
}
function Ss(e) {
  return !!(e || "").match(/\d/);
}
function co(e) {
  return e == null;
}
function tj(e) {
  return typeof e == "number" && isNaN(e);
}
function bm(e) {
  return co(e) || tj(e) || typeof e == "number" && !isFinite(e);
}
function ym(e) {
  return e.replace(/[-[\]/{}()*+?.\\^$|]/g, "\\$&");
}
function nj(e) {
  switch (e) {
    case "lakh":
      return /(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g;
    case "wan":
      return /(\d)(?=(\d{4})+(?!\d))/g;
    default:
      return /(\d)(?=(\d{3})+(?!\d))/g;
  }
}
function oj(e, t, n) {
  var o = nj(n), r = e.search(/[1-9]/);
  return r = r === -1 ? e.length : r, e.substring(0, r) + e.substring(r, e.length).replace(o, "$1" + t);
}
function qu(e) {
  var t = m.useRef(e);
  t.current = e;
  var n = m.useRef(function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t.current.apply(t, o);
  });
  return n.current;
}
function Cd(e, t) {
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
function rj(e) {
  if (!e)
    return e;
  var t = e[0] === "-";
  t && (e = e.substring(1, e.length));
  var n = e.split("."), o = n[0].replace(/^0+/, "") || "0", r = n[1] || "";
  return (t ? "-" : "") + o + (r ? "." + r : "");
}
function xm(e, t, n) {
  for (var o = "", r = n ? "0" : "", s = 0; s <= t - 1; s++)
    o += e[s] || r;
  return o;
}
function Uu(e, t) {
  return Array(t + 1).join(e);
}
function wm(e) {
  var t = e + "", n = t[0] === "-" ? "-" : "";
  n && (t = t.substring(1));
  var o = t.split(/[eE]/g), r = o[0], s = o[1];
  if (s = Number(s), !s)
    return n + r;
  r = r.replace(".", "");
  var a = 1 + s, c = r.length;
  return a < 0 ? r = "0." + Uu("0", Math.abs(a)) + r : a >= c ? r = r + Uu("0", a - c) : r = (r.substring(0, a) || "0") + "." + r.substring(a), n + r;
}
function Wu(e, t, n) {
  if (["", "-"].indexOf(e) !== -1)
    return e;
  var o = (e.indexOf(".") !== -1 || n) && t, r = Cd(e), s = r.beforeDecimal, a = r.afterDecimal, c = r.hasNegation, l = parseFloat("0." + (a || "0")), d = a.length <= t ? "0." + a : l.toFixed(t), u = d.split("."), p = s;
  s && Number(u[0]) && (p = s.split("").reverse().reduce(function(y, x, w) {
    return y.length > w ? (Number(y[0]) + Number(x)).toString() + y.substring(1, y.length) : x + y;
  }, u[0]));
  var h = xm(u[1] || "", t, n), v = c ? "-" : "", g = o ? "." : "";
  return "" + v + p + g + h;
}
function Ro(e, t) {
  if (e.value = e.value, e !== null) {
    if (e.createTextRange) {
      var n = e.createTextRange();
      return n.move("character", t), n.select(), !0;
    }
    return e.selectionStart || e.selectionStart === 0 ? (e.focus(), e.setSelectionRange(t, t), !0) : (e.focus(), !1);
  }
}
var jm = ej(function(e, t) {
  for (var n = 0, o = 0, r = e.length, s = t.length; e[n] === t[n] && n < r; )
    n++;
  for (; e[r - 1 - o] === t[s - 1 - o] && s - o > n && r - o > n; )
    o++;
  return {
    from: { start: n, end: r - o },
    to: { start: n, end: s - o }
  };
}), sj = function(e, t) {
  var n = Math.min(e.selectionStart, t);
  return {
    from: { start: n, end: e.selectionEnd },
    to: { start: n, end: t }
  };
};
function aj(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function Cc(e) {
  return Math.max(e.selectionStart, e.selectionEnd);
}
function ij() {
  return typeof navigator < "u" && !(navigator.platform && /iPhone|iPod/.test(navigator.platform));
}
function cj(e) {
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
function lj(e) {
  var t = e.currentValue, n = e.formattedValue, o = e.currentValueIndex, r = e.formattedValueIndex;
  return t[o] === n[r];
}
function dj(e, t, n, o, r, s, a) {
  a === void 0 && (a = lj);
  var c = r.findIndex(function(k) {
    return k;
  }), l = e.slice(0, c);
  !t && !n.startsWith(l) && (t = l, n = l + n, o = o + l.length);
  for (var d = n.length, u = e.length, p = {}, h = new Array(d), v = 0; v < d; v++) {
    h[v] = -1;
    for (var g = 0, y = u; g < y; g++) {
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
  var C = w === d || h[w] === -1 ? u : h[w];
  for (w = o - 1; w > 0 && h[w] === -1; )
    w--;
  var j = w === -1 || h[w] === -1 ? 0 : h[w] + 1;
  return j > C ? C : o - j < C - o ? j : C;
}
function Ku(e, t, n, o) {
  var r = e.length;
  if (t = aj(t, 0, r), o === "left") {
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
function uj(e) {
  for (var t = Array.from({ length: e.length + 1 }).map(function() {
    return !0;
  }), n = 0, o = t.length; n < o; n++)
    t[n] = !!(Ss(e[n]) || Ss(e[n - 1]));
  return t;
}
function Sm(e, t, n, o, r, s) {
  s === void 0 && (s = so);
  var a = qu(function(g, y) {
    var x, w;
    return bm(g) ? (w = "", x = "") : typeof g == "number" || y ? (w = typeof g == "number" ? wm(g) : g, x = o(w)) : (w = r(g, void 0), x = o(w)), { formattedValue: x, numAsString: w };
  }), c = m.useState(function() {
    return a(co(e) ? t : e, n);
  }), l = c[0], d = c[1], u = qu(function(g, y) {
    g.formattedValue !== l.formattedValue && d({
      formattedValue: g.formattedValue,
      numAsString: g.value
    }), s(g, y);
  }), p = e, h = n;
  co(e) && (p = l.numAsString, h = !0);
  var v = a(p, h);
  return m.useMemo(function() {
    d(v);
  }, [v.formattedValue]), m.useEffect(function() {
    if (!co(t) && co(e) && l.formattedValue !== "") {
      var g = parseFloat(l.numAsString);
      u({
        formattedValue: l.formattedValue,
        value: l.numAsString,
        floatValue: isNaN(g) ? void 0 : g
      }, { event: void 0, source: Nr.props });
    }
  }, []), [l, u];
}
function fj(e) {
  return e.replace(/[^0-9]/g, "");
}
function pj(e) {
  return e;
}
function hj(e) {
  var t = e.type;
  t === void 0 && (t = "text");
  var n = e.displayType;
  n === void 0 && (n = "input");
  var o = e.customInput, r = e.renderText, s = e.getInputRef, a = e.format;
  a === void 0 && (a = pj);
  var c = e.removeFormatting;
  c === void 0 && (c = fj);
  var l = e.defaultValue, d = e.valueIsNumericString, u = e.onValueChange, p = e.isAllowed, h = e.onChange;
  h === void 0 && (h = so);
  var v = e.onKeyDown;
  v === void 0 && (v = so);
  var g = e.onMouseUp;
  g === void 0 && (g = so);
  var y = e.onFocus;
  y === void 0 && (y = so);
  var x = e.onBlur;
  x === void 0 && (x = so);
  var w = e.value, C = e.getCaretBoundary;
  C === void 0 && (C = uj);
  var j = e.isValidInputCharacter;
  j === void 0 && (j = Ss);
  var k = e.isCharacterSame, N = vm(e, ["type", "displayType", "customInput", "renderText", "getInputRef", "format", "removeFormatting", "defaultValue", "valueIsNumericString", "onValueChange", "isAllowed", "onChange", "onKeyDown", "onMouseUp", "onFocus", "onBlur", "value", "getCaretBoundary", "isValidInputCharacter", "isCharacterSame"]), L = Sm(w, l, !!d, a, c, u), O = L[0], T = O.formattedValue, $ = O.numAsString, R = L[1], B = m.useRef(), F = m.useRef({ formattedValue: T, numAsString: $ }), _ = function(U, Y) {
    F.current = { formattedValue: U.formattedValue, numAsString: U.value }, R(U, Y);
  }, D = m.useState(!1), V = D[0], M = D[1], E = m.useRef(null), I = m.useRef({
    setCaretTimeout: null,
    focusTimeout: null
  });
  m.useEffect(function() {
    return M(!0), function() {
      clearTimeout(I.current.setCaretTimeout), clearTimeout(I.current.focusTimeout);
    };
  }, []);
  var P = a, z = function(U, Y) {
    var oe = parseFloat(Y);
    return {
      formattedValue: U,
      value: Y,
      floatValue: isNaN(oe) ? void 0 : oe
    };
  }, H = function(U, Y, oe) {
    U.selectionStart === 0 && U.selectionEnd === U.value.length || (Ro(U, Y), I.current.setCaretTimeout = setTimeout(function() {
      U.value === oe && U.selectionStart !== Y && Ro(U, Y);
    }, 0));
  }, A = function(U, Y, oe) {
    return Ku(U, Y, C(U), oe);
  }, q = function(U, Y, oe) {
    var Pe = C(Y), De = dj(Y, T, U, oe, Pe, j, k);
    return De = Ku(Y, De, Pe), De;
  }, X = function(U) {
    var Y = U.formattedValue;
    Y === void 0 && (Y = "");
    var oe = U.input, Pe = U.source, De = U.event, we = U.numAsString, ke;
    if (oe) {
      var st = U.inputValue || oe.value, _e = Cc(oe);
      oe.value = Y, ke = q(st, Y, _e), ke !== void 0 && H(oe, ke, Y);
    }
    Y !== T && _(z(Y, we), { event: De, source: Pe });
  };
  m.useEffect(function() {
    var U = F.current, Y = U.formattedValue, oe = U.numAsString;
    (T !== Y || $ !== oe) && _(z(T, $), {
      event: void 0,
      source: Nr.props
    });
  }, [T, $]);
  var ne = E.current ? Cc(E.current) : void 0, se = typeof window < "u" ? m.useLayoutEffect : m.useEffect;
  se(function() {
    var U = E.current;
    if (T !== F.current.formattedValue && U) {
      var Y = q(F.current.formattedValue, T, ne);
      U.value = T, H(U, Y, T);
    }
  }, [T]);
  var ue = function(U, Y, oe) {
    var Pe = Y.target, De = B.current ? sj(B.current, Pe.selectionEnd) : jm(T, U), we = Object.assign(Object.assign({}, De), { lastValue: T }), ke = c(U, we), st = P(ke);
    if (ke = c(st, void 0), p && !p(z(st, ke))) {
      var _e = Y.target, Se = Cc(_e), xt = q(U, T, Se);
      return _e.value = T, H(_e, xt, T), !1;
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
    B.current = { selectionStart: oe, selectionEnd: Pe + Y };
  }, Ne = function(U) {
    var Y = U.target, oe = Y.value, Pe = ue(oe, U, Nr.event);
    Pe && h(U), B.current = void 0;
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
      var xt = oe === "ArrowLeft" ? "left" : "right";
      Se = A(we, ke, xt), Se !== ke && U.preventDefault();
    } else oe === "Delete" && !j(we[ke]) ? Se = A(we, ke, "right") : oe === "Backspace" && !j(we[ke]) && (Se = A(we, ke, "left"));
    Se !== ke && H(Y, Se, we), v(U), fe(Y, st);
  }, G = function(U) {
    var Y = U.target, oe = function() {
      var Pe = Y.selectionStart, De = Y.selectionEnd, we = Y.value;
      if (we === void 0 && (we = ""), Pe === De) {
        var ke = A(we, Pe);
        ke !== Pe && H(Y, ke, we);
      }
    };
    oe(), requestAnimationFrame(function() {
      oe();
    }), g(U), fe(Y);
  }, ce = function(U) {
    U.persist && U.persist();
    var Y = U.target, oe = U.currentTarget;
    E.current = Y, I.current.focusTimeout = setTimeout(function() {
      var Pe = Y.selectionStart, De = Y.selectionEnd, we = Y.value;
      we === void 0 && (we = "");
      var ke = A(we, Pe);
      ke !== Pe && !(Pe === 0 && De === we.length) && H(Y, ke, we), y(Object.assign(Object.assign({}, U), { currentTarget: oe }));
    }, 0);
  }, he = function(U) {
    E.current = null, clearTimeout(I.current.focusTimeout), clearTimeout(I.current.setCaretTimeout), x(U);
  }, ve = V && ij() ? "numeric" : void 0, ee = Object.assign({ inputMode: ve }, N, {
    type: t,
    value: T,
    onChange: Ne,
    onKeyDown: te,
    onMouseUp: G,
    onFocus: ce,
    onBlur: he
  });
  if (n === "text")
    return r ? dr.createElement(dr.Fragment, null, r(T, N) || null) : dr.createElement("span", Object.assign({}, N, { ref: s }), T);
  if (o) {
    var K = o;
    return dr.createElement(K, Object.assign({}, ee, { ref: s }));
  }
  return dr.createElement("input", Object.assign({}, ee, { ref: s }));
}
function Gu(e, t) {
  var n = t.decimalScale, o = t.fixedDecimalScale, r = t.prefix;
  r === void 0 && (r = "");
  var s = t.suffix;
  s === void 0 && (s = "");
  var a = t.allowNegative, c = t.thousandsGroupStyle;
  if (c === void 0 && (c = "thousand"), e === "" || e === "-")
    return e;
  var l = Ki(t), d = l.thousandSeparator, u = l.decimalSeparator, p = n !== 0 && e.indexOf(".") !== -1 || n && o, h = Cd(e, a), v = h.beforeDecimal, g = h.afterDecimal, y = h.addNegation;
  return n !== void 0 && (g = xm(g, n, !!o)), d && (v = oj(v, d, c)), r && (v = r + v), s && (g = g + s), y && (v = "-" + v), e = v + (p && u || "") + g, e;
}
function Ki(e) {
  var t = e.decimalSeparator;
  t === void 0 && (t = ".");
  var n = e.thousandSeparator, o = e.allowedDecimalSeparators;
  return n === !0 && (n = ","), o || (o = [t, "."]), {
    decimalSeparator: t,
    thousandSeparator: n,
    allowedDecimalSeparators: o
  };
}
function mj(e, t) {
  e === void 0 && (e = "");
  var n = new RegExp("(-)"), o = new RegExp("(-)(.)*(-)"), r = n.test(e), s = o.test(e);
  return e = e.replace(/-/g, ""), r && !s && t && (e = "-" + e), e;
}
function gj(e, t) {
  return new RegExp("(^-)|[0-9]|" + ym(e), "g");
}
function vj(e, t, n) {
  return e === "" ? !0 : !t?.match(/\d/) && !n?.match(/\d/) && typeof e == "string" && !isNaN(Number(e));
}
function bj(e, t, n) {
  var o;
  t === void 0 && (t = cj(e));
  var r = n.allowNegative, s = n.prefix;
  s === void 0 && (s = "");
  var a = n.suffix;
  a === void 0 && (a = "");
  var c = n.decimalScale, l = t.from, d = t.to, u = d.start, p = d.end, h = Ki(n), v = h.allowedDecimalSeparators, g = h.decimalSeparator, y = e[p] === g;
  if (Ss(e) && (e === s || e === a) && t.lastValue === "")
    return e;
  if (p - u === 1 && v.indexOf(e[u]) !== -1) {
    var x = c === 0 ? "" : g;
    e = e.substring(0, u) + x + e.substring(u + 1, e.length);
  }
  var w = function(E, I, P) {
    var z = !1, H = !1;
    s.startsWith("-") ? z = !1 : E.startsWith("--") ? (z = !1, H = !0) : a.startsWith("-") && E.length === a.length ? z = !1 : E[0] === "-" && (z = !0);
    var A = z ? 1 : 0;
    return H && (A = 2), A && (E = E.substring(A), I -= A, P -= A), { value: E, start: I, end: P, hasNegation: z };
  }, C = w(e, u, p), j = C.hasNegation;
  o = C, e = o.value, u = o.start, p = o.end;
  var k = w(t.lastValue, l.start, l.end), N = k.start, L = k.end, O = k.value, T = e.substring(u, p);
  e.length && O.length && (N > O.length - a.length || L < s.length) && !(T && a.startsWith(T)) && (e = O);
  var $ = 0;
  e.startsWith(s) ? $ += s.length : u < s.length && ($ = u), e = e.substring($), p -= $;
  var R = e.length, B = e.length - a.length;
  e.endsWith(a) ? R = B : (p > B || p > e.length - a.length) && (R = p), e = e.substring(0, R), e = mj(j ? "-" + e : e, r), e = (e.match(gj(g)) || []).join("");
  var F = e.indexOf(g);
  e = e.replace(new RegExp(ym(g), "g"), function(E, I) {
    return I === F ? "." : "";
  });
  var _ = Cd(e, r), D = _.beforeDecimal, V = _.afterDecimal, M = _.addNegation;
  return d.end - d.start < l.end - l.start && D === "" && y && !parseFloat(V) && (e = M ? "-" : ""), e;
}
function yj(e, t) {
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
function xj(e) {
  var t = Ki(e), n = t.thousandSeparator, o = t.decimalSeparator, r = e.prefix;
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
function wj(e) {
  e = xj(e), e.decimalSeparator, e.allowedDecimalSeparators, e.thousandsGroupStyle;
  var t = e.suffix, n = e.allowNegative, o = e.allowLeadingZeros, r = e.onKeyDown;
  r === void 0 && (r = so);
  var s = e.onBlur;
  s === void 0 && (s = so);
  var a = e.thousandSeparator, c = e.decimalScale, l = e.fixedDecimalScale, d = e.prefix;
  d === void 0 && (d = "");
  var u = e.defaultValue, p = e.value, h = e.valueIsNumericString, v = e.onValueChange, g = vm(e, ["decimalSeparator", "allowedDecimalSeparators", "thousandsGroupStyle", "suffix", "allowNegative", "allowLeadingZeros", "onKeyDown", "onBlur", "thousandSeparator", "decimalScale", "fixedDecimalScale", "prefix", "defaultValue", "value", "valueIsNumericString", "onValueChange"]), y = Ki(e), x = y.decimalSeparator, w = y.allowedDecimalSeparators, C = function(M) {
    return Gu(M, e);
  }, j = function(M, E) {
    return bj(M, E, e);
  }, k = co(p) ? u : p, N = h ?? vj(k, d, t);
  co(p) ? co(u) || (N = N || typeof u == "number") : N = N || typeof p == "number";
  var L = function(M) {
    return bm(M) ? M : (typeof M == "number" && (M = wm(M)), N && typeof c == "number" ? Wu(M, c, !!l) : M);
  }, O = Sm(L(p), L(u), !!N, C, j, v), T = O[0], $ = T.numAsString, R = T.formattedValue, B = O[1], F = function(M) {
    var E = M.target, I = M.key, P = E.selectionStart, z = E.selectionEnd, H = E.value;
    if (H === void 0 && (H = ""), (I === "Backspace" || I === "Delete") && z < d.length && H !== "-") {
      M.preventDefault();
      return;
    }
    if (P !== z) {
      r(M);
      return;
    }
    I === "Backspace" && H[0] === "-" && P === d.length + 1 && n && Ro(E, 1), c && l && (I === "Backspace" && H[P - 1] === x ? (Ro(E, P - 1), M.preventDefault()) : I === "Delete" && H[P] === x && M.preventDefault()), w?.includes(I) && H[P] === x && Ro(E, P + 1);
    var A = a === !0 ? "," : a;
    I === "Backspace" && H[P - 1] === A && Ro(E, P - 1), I === "Delete" && H[P] === A && Ro(E, P + 1), r(M);
  }, _ = function(M) {
    var E = $;
    if (E.match(/\d/g) || (E = ""), o || (E = rj(E)), l && c && (E = Wu(E, c, l)), E !== $) {
      var I = Gu(E, e);
      B({
        formattedValue: I,
        value: E,
        floatValue: parseFloat(E)
      }, {
        event: M,
        source: Nr.event
      });
    }
    s(M);
  }, D = function(M) {
    return M === x ? !0 : Ss(M);
  }, V = function(M) {
    var E = M.currentValue, I = M.lastValue, P = M.formattedValue, z = M.currentValueIndex, H = M.formattedValueIndex, A = E[z], q = P[H], X = jm(I, E), ne = X.to, se = function(ue) {
      return j(ue).indexOf(".") + d.length;
    };
    return p === 0 && l && c && E[ne.start] === x && se(E) < z && se(P) > H ? !1 : z >= ne.start && z < ne.end && w && w.includes(A) && q === x ? !0 : A === q;
  };
  return Object.assign(Object.assign({}, g), {
    value: R,
    valueIsNumericString: !1,
    isValidInputCharacter: D,
    isCharacterSame: V,
    onValueChange: B,
    format: C,
    removeFormatting: j,
    getCaretBoundary: function(M) {
      return yj(M, e);
    },
    onKeyDown: F,
    onBlur: _
  });
}
function jj(e) {
  var t = wj(e);
  return dr.createElement(hj, Object.assign({}, t));
}
function Yu(e, t) {
  return /\d/.test(e) || e === t;
}
function Sj(e, t, n, o) {
  let r = 0;
  for (let s = 0; s < t && s < e.length; s += 1) Yu(e[s], o) && (r += 1);
  if (r === 0) return Math.min(t, n.length);
  for (let s = 0; s < n.length; s += 1) if (Yu(n[s], o) && (r -= 1, r === 0))
    return s + 1;
  return n.length;
}
function kj(e, t) {
  let n = 0;
  for (; t + n < e.length && /\d/.test(e[t + n]); ) n += 1;
  return n;
}
function Cj(e, { decimalSeparator: t, thousandSeparator: n, allowedDecimalSeparators: o, thousandsGroupStyle: r }) {
  const s = new Set([...o, t].filter((v) => v.length === 1)), a = e.split(""), c = a.reduce((v, g, y) => (s.has(g) && v.push(y), v), []);
  if (c.length === 0) return e;
  const l = c[c.length - 1], d = a[l], u = c.filter((v) => a[v] === d).length, p = r === "wan" ? 4 : 3;
  let h = -1;
  return u === 1 && (d === t ? h = l : d === n ? h = kj(e, l + 1) === p ? -1 : l : h = l), a.map((v, g) => g === h ? t : s.has(v) && v !== n ? "" : v).join("");
}
function Xu({ direction: e, style: t, ...n }) {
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
var ol = {
  root: "m_e2f5cd4e",
  controls: "m_95e17d22",
  control: "m_80b4b171"
};
const Ej = /^(0\.0*|-0(\.0*)?)$/, Ju = /^-?0\d+(\.\d+)?\.?$/, Nj = /\.\d*0$/, km = /^-?\d+\.$/;
function rl(e) {
  return typeof e == "string" && e !== "" && !Number.isNaN(Number(e));
}
function Ec(e) {
  return typeof e == "bigint";
}
function Nc(e) {
  return typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : e === "" || rl(e) && Number(e) < Number.MAX_SAFE_INTEGER;
}
function Cm(e, t) {
  return e === "" || e === "-" || !t && e.startsWith("-") ? !1 : /^-?\d+$/.test(e);
}
function Pc(e, t) {
  return typeof e == "bigint" ? !0 : e === "" || Cm(e, t);
}
function us(e) {
  if (!/^-?\d+$/.test(e)) return null;
  try {
    return BigInt(e);
  } catch {
    return null;
  }
}
function ha(e) {
  if (typeof e == "bigint") return e;
  if (typeof e == "number" && Number.isFinite(e) && Number.isInteger(e)) return BigInt(e);
}
function Ia(e, t, n) {
  return t !== void 0 && e < t ? t : n !== void 0 && e > n ? n : e;
}
function Pj(e) {
  return e.toString().replace(".", "").length;
}
function Tj(e, t) {
  return (typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : !Number.isNaN(Number(e))) && !Number.isNaN(e) && Pj(t) < 14 && t !== "";
}
function Rj(e, t, n) {
  return e === void 0 ? !0 : (t === void 0 || e >= t) && (n === void 0 || e <= n);
}
const Tc = {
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
}, Em = We((e, { size: t }) => ({ controls: { "--ni-chevron-size": Qe(t, "ni-chevron-size") } }));
function Zu(e, t) {
  return t ? `${e}.` : e;
}
function Mj(e, t) {
  const n = km.test(e), o = t.trim ? e.replace(/^0+(?=\d)/, "") : e, r = parseFloat(o);
  if (Number.isNaN(r)) return o;
  if (!t.clamp) return t.trim ? Zu(r, n) : e;
  const s = r > Number.MAX_SAFE_INTEGER && t.max !== void 0 ? t.max : po(r, t.min, t.max);
  return !t.trim && s === r ? e : Zu(s, n);
}
function Ij(e, t) {
  if (e === "" || e === "-") return e;
  const n = us(e);
  return n === null ? e : t.clampBehavior === "blur" ? Ia(n, t.min, t.max) : n;
}
const Pr = ko((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "NumberInput"
  ], Tc, e), { className: n, classNames: o, styles: r, unstyled: s, vars: a, onChange: c, onValueChange: l, value: d, defaultValue: u, max: p, min: h, step: v, hideControls: g, rightSection: y, isAllowed: x, clampBehavior: w, onBlur: C, allowDecimal: j, decimalScale: k, onKeyDown: N, onKeyDownCapture: L, handlersRef: O, startValue: T, disabled: $, rightSectionPointerEvents: R, allowNegative: B, readOnly: F, size: _, rightSectionWidth: D, stepHoldInterval: V, stepHoldDelay: M, allowLeadingZeros: E, withKeyboardEvents: I, trimLeadingZeroesOnBlur: P, allowedDecimalSeparators: z, selectAllOnFocus: H, onMinReached: A, onMaxReached: q, onFocus: X, attributes: ne, ref: se, ...ue } = t, fe = B ?? !0, Ne = E ?? !0, te = Fe({
    name: "NumberInput",
    classes: ol,
    props: t,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: ne,
    vars: a,
    varsResolver: Em
  }), { resolvedClassNames: G, resolvedStyles: ce } = Pi({
    classNames: o,
    styles: r,
    props: t
  }), he = m.useRef(Ec(d) || Ec(u) ? "bigint" : "number");
  Ec(d) ? he.current = "bigint" : typeof d == "number" && (he.current = "number");
  const ve = he.current === "bigint", [ee, K] = bt({
    value: d,
    defaultValue: u,
    finalValue: "",
    onChange: c
  }), U = M !== void 0 && V !== void 0, Y = m.useRef(null), oe = m.useRef(null), Pe = m.useRef(0), De = typeof h == "number" ? h : void 0, we = typeof p == "number" ? p : void 0, ke = typeof v == "number" ? v : Tc.step, st = typeof T == "number" ? T : Tc.startValue, _e = ha(h), Se = ha(p), xt = ha(v) ?? BigInt(1), Oe = ha(T) ?? BigInt(0), tt = (Q) => !Cm(Q, fe) || Ne && Ju.test(Q) ? Q : us(Q) ?? Q, yn = (Q) => {
    const le = Number(Q);
    return Number.isSafeInteger(le) ? le : void 0;
  }, It = (Q, le) => {
    le.source === "event" && K(ve ? tt(Q.value) : Tj(Q.floatValue, Q.value) && !Ej.test(Q.value) && !(Ne && Ju.test(Q.value)) && !Nj.test(Q.value) && !km.test(Q.value) ? Q.floatValue : Q.value), l?.(Q, le);
  }, rn = (Q) => {
    const le = String(Q).match(/(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/);
    return le ? Math.max(0, (le[1] ? le[1].length : 0) - (le[2] ? +le[2] : 0)) : 0;
  }, At = (Q) => {
    Y.current && typeof Q < "u" && Y.current.setSelectionRange(Q, Q);
  }, to = m.useRef(Gc);
  to.current = () => {
    if (ve) {
      if (!Pc(ee, fe)) return;
      let Je;
      const Ue = ee;
      if (typeof Ue == "bigint") {
        const Ye = Ue + xt;
        Se !== void 0 && Ye > Se && q?.(), Je = Se !== void 0 && Ye > Se ? Se : Ye;
      } else if (typeof Ue == "string" && Ue !== "") {
        const Ye = us(Ue);
        if (Ye === null) return;
        const Lt = Ye + xt;
        Se !== void 0 && Lt > Se && q?.(), Je = Se !== void 0 && Lt > Se ? Se : Lt;
      } else Je = Ia(Oe, _e, Se);
      const Te = Je.toString();
      K(Je), l?.({
        floatValue: yn(Je),
        formattedValue: Te,
        value: Te
      }, { source: "increment" }), setTimeout(() => At(Y.current?.value.length), 0);
      return;
    }
    if (!Nc(ee)) return;
    let Q;
    const le = rn(ee), ht = rn(ke), Gt = Math.max(le, ht), Le = 10 ** Gt;
    if (!rl(ee) && (typeof ee != "number" || Number.isNaN(ee))) Q = po(st, De, we);
    else if (we !== void 0) {
      const Je = (Math.round(Number(ee) * Le) + Math.round(ke * Le)) / Le;
      Je > we && q?.(), Q = Je <= we ? Je : we;
    } else Q = (Math.round(Number(ee) * Le) + Math.round(ke * Le)) / Le;
    const Ve = Q.toFixed(Gt);
    K(parseFloat(Ve)), l?.({
      floatValue: parseFloat(Ve),
      formattedValue: Ve,
      value: Ve
    }, { source: "increment" }), setTimeout(() => At(Y.current?.value.length), 0);
  };
  const no = m.useRef(Gc);
  no.current = () => {
    if (ve) {
      if (!Pc(ee, fe)) return;
      let Ue;
      const Te = _e !== void 0 ? _e : fe ? void 0 : BigInt(0), Ye = ee;
      if (typeof Ye == "bigint") {
        const sn = Ye - xt;
        Te !== void 0 && sn < Te && A?.(), Ue = Te !== void 0 && sn < Te ? Te : sn;
      } else if (typeof Ye == "string" && Ye !== "") {
        const sn = us(Ye);
        if (sn === null) return;
        const nr = sn - xt;
        Te !== void 0 && nr < Te && A?.(), Ue = Te !== void 0 && nr < Te ? Te : nr;
      } else Ue = Ia(Oe, Te, Se);
      const Lt = Ue.toString();
      K(Ue), l?.({
        floatValue: yn(Ue),
        formattedValue: Lt,
        value: Lt
      }, { source: "decrement" }), setTimeout(() => At(Y.current?.value.length), 0);
      return;
    }
    if (!Nc(ee)) return;
    let Q;
    const le = De !== void 0 ? De : fe ? Number.MIN_SAFE_INTEGER : 0, ht = rn(ee), Gt = rn(ke), Le = Math.max(ht, Gt), Ve = 10 ** Le;
    if (!rl(ee) && typeof ee != "number" || Number.isNaN(ee)) Q = po(st, le, we);
    else {
      const Ue = (Math.round(Number(ee) * Ve) - Math.round(ke * Ve)) / Ve;
      le !== void 0 && Ue < le && A?.(), Q = le !== void 0 && Ue < le ? le : Ue;
    }
    const Je = Q.toFixed(Le);
    K(parseFloat(Je)), l?.({
      floatValue: parseFloat(Je),
      formattedValue: Je,
      value: Je
    }, { source: "decrement" }), setTimeout(() => At(Y.current?.value.length), 0);
  };
  const at = (Q) => {
    const le = Q.clipboardData.getData("text"), ht = ue.decimalSeparator || ".", Gt = ue.thousandSeparator === !0 ? "," : ue.thousandSeparator === !1 ? void 0 : ue.thousandSeparator, Le = Cj(le, {
      decimalSeparator: ht,
      thousandSeparator: Gt,
      allowedDecimalSeparators: z || [".", ","],
      thousandsGroupStyle: ue.thousandsGroupStyle
    });
    if (Le !== le) {
      Q.preventDefault();
      const Ve = Y.current;
      if (Ve) {
        const Je = Ve.selectionStart ?? 0, Ue = Ve.selectionEnd ?? 0, Te = Ve.value, Ye = Te.substring(0, Je) + Le + Te.substring(Ue);
        Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set?.call(Ve, Ye), Ve.dispatchEvent(new Event("change", { bubbles: !0 }));
        const Lt = Je + Le.length;
        setTimeout(() => At(Sj(Ye, Lt, Ve.value, ht)), 0);
      }
    }
    ue.onPaste?.(Q);
  }, Kt = (Q) => {
    N?.(Q), !(F || !I) && (Q.key === "ArrowUp" && (Q.preventDefault(), to.current?.()), Q.key === "ArrowDown" && (Q.preventDefault(), no.current?.()));
  }, Po = (Q) => {
    if (L?.(Q), Q.key === "Backspace") {
      const le = Y.current;
      le && le.selectionStart === 0 && le.selectionStart === le.selectionEnd && (Q.preventDefault(), window.setTimeout(() => At(0), 0));
    }
  }, tr = (Q) => {
    H && window.setTimeout(() => Y.current?.select(), 0), X?.(Q);
  }, To = (Q) => {
    let le = ee;
    ve ? (w === "blur" && typeof le == "bigint" && (le = Ia(le, _e, Se)), P && typeof le == "string" && (le = Ij(le, {
      min: _e,
      max: Se,
      clampBehavior: w
    }))) : typeof le == "number" ? w === "blur" && (le = po(le, De, we)) : typeof le == "string" && (le = Mj(le, {
      min: De,
      max: we,
      trim: !!P && rn(le) < 15,
      clamp: w === "blur"
    })), ee !== le && K(le), C?.(Q);
  };
  hp(O, {
    increment: to.current,
    decrement: no.current
  });
  const Tn = (Q) => {
    Q ? to.current?.() : no.current?.(), Pe.current += 1;
  }, W = (Q) => {
    if (Tn(Q), U) {
      const le = typeof V == "number" ? V : V(Pe.current);
      oe.current = window.setTimeout(() => W(Q), le);
    }
  }, xe = (Q, le) => {
    Q.preventDefault(), Y.current?.focus(), Tn(le), U && (oe.current = window.setTimeout(() => W(le), M));
  }, ze = () => {
    oe.current && window.clearTimeout(oe.current), oe.current = null, Pe.current = 0;
  }, Rn = /* @__PURE__ */ i.jsxs("div", {
    ...te("controls"),
    children: [/* @__PURE__ */ i.jsx(kn, {
      ...te("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: $ || typeof ee == "number" && we !== void 0 && ee >= we || typeof ee == "bigint" && Se !== void 0 && ee >= Se,
      mod: { direction: "up" },
      onMouseDown: (Q) => Q.preventDefault(),
      onPointerDown: (Q) => {
        xe(Q, !0);
      },
      onPointerUp: ze,
      onPointerLeave: ze,
      children: /* @__PURE__ */ i.jsx(Xu, { direction: "up" })
    }), /* @__PURE__ */ i.jsx(kn, {
      ...te("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: $ || typeof ee == "number" && De !== void 0 && ee <= De || typeof ee == "bigint" && _e !== void 0 && ee <= _e,
      mod: { direction: "down" },
      onMouseDown: (Q) => Q.preventDefault(),
      onPointerDown: (Q) => {
        xe(Q, !1);
      },
      onPointerUp: ze,
      onPointerLeave: ze,
      children: /* @__PURE__ */ i.jsx(Xu, { direction: "down" })
    })]
  });
  return /* @__PURE__ */ i.jsx(Ut, {
    component: jj,
    allowNegative: B,
    className: Wn(ol.root, n),
    size: _,
    ...ue,
    inputMode: ve ? "numeric" : "decimal",
    readOnly: F,
    disabled: $,
    value: typeof ee == "bigint" ? ee.toString() : ee,
    getInputRef: rt(se, Y),
    onValueChange: It,
    rightSection: g || F || !(ve ? Pc(ee, fe) : Nc(ee)) ? y : y || Rn,
    classNames: G,
    styles: ce,
    unstyled: s,
    __staticSelector: "NumberInput",
    decimalScale: ve ? 0 : j ? k : 0,
    onPaste: at,
    onFocus: tr,
    onKeyDown: Kt,
    onKeyDownCapture: Po,
    rightSectionPointerEvents: R ?? ($ ? "none" : void 0),
    rightSectionWidth: D ?? `var(--ni-right-section-width-${_ || "sm"})`,
    allowLeadingZeros: E,
    allowedDecimalSeparators: z,
    onBlur: To,
    attributes: ne,
    isAllowed: (Q) => {
      if (!(!x || x(Q))) return !1;
      if (w !== "strict") return !0;
      if (!ve) return Rj(Q.floatValue, De, we);
      if (Q.value === "" || Q.value === "-") return !0;
      const le = us(Q.value);
      return le === null ? !0 : (_e === void 0 || le >= _e) && (Se === void 0 || le <= Se);
    }
  });
});
Pr.classes = {
  ...Ut.classes,
  ...ol
};
Pr.varsResolver = Em;
Pr.displayName = "@mantine/core/NumberInput";
const Ed = m.createContext(null), Nd = ko(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, name: c, readOnly: l, disabled: d, ...u } = ie("RadioGroup", null, e), p = tn(c), [h, v] = bt({
    value: t,
    defaultValue: n,
    finalValue: "",
    onChange: o
  }), g = (y) => !l && v(typeof y == "string" ? y : y.currentTarget.value);
  return /* @__PURE__ */ i.jsx(Ed, {
    value: {
      value: h,
      onChange: g,
      size: r,
      name: p,
      disabled: d
    },
    children: /* @__PURE__ */ i.jsx(Qt.Wrapper, {
      size: r,
      ...s,
      ...u,
      labelElement: "div",
      __staticSelector: "RadioGroup",
      children: /* @__PURE__ */ i.jsx(qh, {
        role: "radiogroup",
        children: a
      })
    })
  });
}));
Nd.classes = Qt.Wrapper.classes;
Nd.displayName = "@mantine/core/RadioGroup";
var Nm = { card: "m_9dc8ae12" };
const Pm = m.createContext(null), Aj = { withBorder: !0 }, Tm = We((e, { radius: t }) => ({ card: { "--card-radius": Mt(t) } })), Gi = ye((e) => {
  const t = ie("RadioCard", Aj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, checked: l, mod: d, withBorder: u, value: p, onClick: h, name: v, onKeyDown: g, attributes: y, ...x } = t, w = Fe({
    name: "RadioCard",
    classes: Nm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: c,
    varsResolver: Tm,
    rootSelector: "card"
  }), { dir: C } = vi(), j = m.use(Ed), k = typeof l == "boolean" ? l : j?.value === p || !1, N = v || j?.name, L = (O) => {
    if (g?.(O), !!N && [
      "ArrowDown",
      "ArrowUp",
      "ArrowLeft",
      "ArrowRight"
    ].includes(O.nativeEvent.code)) {
      O.preventDefault();
      const T = Array.from(document.querySelectorAll(`[role="radio"][name="${N}"]`)), $ = T.findIndex((F) => F === O.target), R = $ + 1 >= T.length ? 0 : $ + 1, B = $ - 1 < 0 ? T.length - 1 : $ - 1;
      O.nativeEvent.code === "ArrowDown" && (T[R].focus(), T[R].click()), O.nativeEvent.code === "ArrowUp" && (T[B].focus(), T[B].click()), O.nativeEvent.code === "ArrowLeft" && (T[C === "ltr" ? B : R].focus(), T[C === "ltr" ? B : R].click()), O.nativeEvent.code === "ArrowRight" && (T[C === "ltr" ? R : B].focus(), T[C === "ltr" ? R : B].click());
    }
  };
  return /* @__PURE__ */ i.jsx(Pm, {
    value: { checked: k },
    children: /* @__PURE__ */ i.jsx(kn, {
      mod: [{
        "with-border": u,
        checked: k
      }, d],
      ...w("card"),
      ...x,
      role: "radio",
      "aria-checked": k,
      name: N,
      onClick: (O) => {
        h?.(O), j?.onChange(p || "");
      },
      onKeyDown: L
    })
  });
});
Gi.displayName = "@mantine/core/RadioCard";
Gi.classes = Nm;
Gi.varsResolver = Tm;
var Rm = {
  indicator: "m_717d7ff6",
  icon: "m_3e4da632",
  "indicator--outline": "m_2980836c"
};
const Lj = { icon: mp }, Mm = We((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const c = Ni({
    color: n || e.primaryColor,
    theme: e
  }), l = c.isThemeColor && c.shade === void 0 ? `var(--mantine-color-${c.color}-outline)` : c.color;
  return { indicator: {
    "--radio-size": Qe(o, "radio-size"),
    "--radio-radius": t === void 0 ? void 0 : Mt(t),
    "--radio-color": s === "outline" ? l : mt(n, e),
    "--radio-icon-size": typeof o == "number" ? `calc(${Qe(o, "radio-size")} * 0.4)` : Qe(o, "radio-icon-size"),
    "--radio-icon-color": r ? mt(r, e) : Hs(a, e) ? Kr({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), Yi = ye((e) => {
  const t = ie("RadioIndicator", Lj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, icon: l, radius: d, color: u, iconColor: p, autoContrast: h, checked: v, mod: g, variant: y, disabled: x, attributes: w, ...C } = t, j = Fe({
    name: "RadioIndicator",
    classes: Rm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: w,
    vars: c,
    varsResolver: Mm,
    rootSelector: "indicator"
  }), k = m.use(Pm), N = typeof v == "boolean" ? v : k?.checked || !1;
  return /* @__PURE__ */ i.jsx(ae, {
    ...j("indicator", { variant: y }),
    variant: y,
    mod: [{
      checked: N,
      disabled: x
    }, g],
    ...C,
    children: /* @__PURE__ */ i.jsx(l, { ...j("icon") })
  });
});
Yi.displayName = "@mantine/core/RadioIndicator";
Yi.classes = Rm;
Yi.varsResolver = Mm;
var Im = {
  root: "m_f3f1af94",
  inner: "m_89c4f5e4",
  icon: "m_f3ed6b2b",
  radio: "m_8a3dbb89",
  "radio--outline": "m_1bfe9d39"
};
const $j = {
  labelPosition: "right",
  withErrorStyles: !0
}, Am = We((e, { size: t, radius: n, color: o, iconColor: r, variant: s, autoContrast: a }) => {
  const c = Ni({
    color: o || e.primaryColor,
    theme: e
  }), l = c.isThemeColor && c.shade === void 0 ? `var(--mantine-color-${c.color}-outline)` : c.color;
  return { root: {
    "--radio-size": Qe(t, "radio-size"),
    "--radio-radius": n === void 0 ? void 0 : Mt(n),
    "--radio-color": s === "outline" ? l : mt(o, e),
    "--radio-icon-color": r ? mt(r, e) : Hs(a, e) ? Kr({
      color: o,
      theme: e,
      autoContrast: a
    }) : void 0,
    "--radio-icon-size": Qe(t, "radio-icon-size")
  } };
}), xo = ye((e) => {
  const t = ie("Radio", $j, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, id: l, size: d, label: u, labelPosition: p, description: h, error: v, radius: g, color: y, variant: x, disabled: w, wrapperProps: C, icon: j = mp, rootRef: k, iconColor: N, onChange: L, mod: O, attributes: T, withErrorStyles: $, checked: R, ...B } = t, F = Fe({
    name: "Radio",
    classes: Im,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: T,
    vars: c,
    varsResolver: Am
  }), _ = m.use(Ed), D = _?.size ?? d, V = t.size ? d : D, { styleProps: M, rest: E } = Up(B), I = tn(l), P = [
    h ? `${I}-description` : void 0,
    v && typeof v != "boolean" ? `${I}-error` : void 0,
    E["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, z = _ ? _.value === E.value : void 0, H = {
    checked: z ?? R,
    name: E.name ?? _?.name,
    onChange: (A) => {
      _?.onChange(A), L?.(A);
    },
    disabled: _?.disabled ?? w
  };
  return /* @__PURE__ */ i.jsx(xd, {
    ...F("root"),
    __staticSelector: "Radio",
    __stylesApiProps: t,
    id: I,
    size: V,
    labelPosition: p,
    label: u,
    description: h,
    error: v,
    disabled: H.disabled,
    classNames: n,
    styles: s,
    unstyled: a,
    "data-checked": (z ?? R) || void 0,
    variant: x,
    ref: k,
    mod: O,
    attributes: T,
    ...M,
    ...C,
    children: /* @__PURE__ */ i.jsxs(ae, {
      ...F("inner"),
      mod: { "label-position": p },
      children: [/* @__PURE__ */ i.jsx(ae, {
        ...F("radio", {
          focusable: !0,
          variant: x
        }),
        ...E,
        ...H,
        component: "input",
        mod: {
          error: !!v,
          "with-error-styles": $
        },
        id: I,
        type: "radio",
        "aria-describedby": P
      }), /* @__PURE__ */ i.jsx(j, {
        ...F("icon"),
        "aria-hidden": !0
      })]
    })
  });
});
xo.classes = Im;
xo.varsResolver = Am;
xo.displayName = "@mantine/core/Radio";
xo.Group = Nd;
xo.Card = Gi;
xo.Indicator = Yi;
function Dj({ offset: e, position: t, defaultOpened: n }) {
  const [o, r] = m.useState(n), s = m.useRef(null), { x: a, y: c, elements: l, refs: d, update: u, placement: p } = gp({
    placement: t,
    middleware: [vp({
      crossAxis: !0,
      padding: 5,
      rootBoundary: "document"
    })]
  }), h = p.includes("right") ? e : t.includes("left") ? e * -1 : 0, v = p.includes("bottom") ? e : t.includes("top") ? e * -1 : 0, g = m.useCallback(({ clientX: y, clientY: x }) => {
    !Number.isFinite(y) || !Number.isFinite(x) || d.setPositionReference({ getBoundingClientRect() {
      return {
        width: 0,
        height: 0,
        x: y,
        y: x,
        left: y + h,
        top: x + v,
        right: y,
        bottom: x
      };
    } });
  }, [l.reference]);
  return m.useEffect(() => {
    if (d.floating.current) {
      const y = s.current;
      y.addEventListener("mousemove", g);
      const x = Tb(d.floating.current);
      return x.forEach((w) => {
        w.addEventListener("scroll", u);
      }), () => {
        y.removeEventListener("mousemove", g), x.forEach((w) => {
          w.removeEventListener("scroll", u);
        });
      };
    }
  }, [
    l.reference,
    d.floating.current,
    u,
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
var Xi = {
  tooltip: "m_1b3c8819",
  arrow: "m_f898399f"
};
const Oj = {
  refProp: "ref",
  withinPortal: !0,
  offset: 10,
  position: "right",
  zIndex: Wo("popover")
}, Lm = We((e, { radius: t, color: n }) => ({ tooltip: {
  "--tooltip-radius": t === void 0 ? void 0 : Mt(t),
  "--tooltip-bg": n ? mt(n, e) : void 0,
  "--tooltip-color": n ? "var(--mantine-color-white)" : void 0
} })), Ji = ye((e) => {
  const t = ie("TooltipFloating", Oj, e), { children: n, refProp: o, withinPortal: r, style: s, className: a, classNames: c, styles: l, unstyled: d, radius: u, color: p, label: h, offset: v, position: g, multiline: y, zIndex: x, disabled: w, defaultOpened: C, variant: j, vars: k, portalProps: N, attributes: L, ref: O, ...T } = t, $ = Yo(), R = Fe({
    name: "TooltipFloating",
    props: t,
    classes: Xi,
    className: a,
    style: s,
    classNames: c,
    styles: l,
    unstyled: d,
    attributes: L,
    rootSelector: "tooltip",
    vars: k,
    varsResolver: Lm
  }), { handleMouseMove: B, x: F, y: _, opened: D, boundaryRef: V, floating: M, setOpened: E } = Dj({
    offset: v,
    position: g,
    defaultOpened: C
  }), I = bi(n);
  if (!I) throw new Error("[@mantine/core] Tooltip.Floating component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const P = rt(V, _l(I), O), z = I.props, H = (q) => {
    z.onMouseEnter?.(q), B(q), E(!0);
  }, A = (q) => {
    z.onMouseLeave?.(q), E(!1);
  };
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [/* @__PURE__ */ i.jsx(Ha, {
    ...N,
    withinPortal: r,
    children: /* @__PURE__ */ i.jsx(ae, {
      ...T,
      ...R("tooltip", { style: {
        ...ei(s, $),
        zIndex: x,
        display: !w && D ? "block" : "none",
        top: Number.isFinite(_) ? Math.round(_) : "",
        left: Number.isFinite(F) ? Math.round(F) : ""
      } }),
      variant: j,
      ref: M,
      mod: { multiline: y },
      children: h
    })
  }), m.cloneElement(I, {
    ...z,
    [o]: P,
    onMouseEnter: H,
    onMouseLeave: A
  })] });
});
Ji.classes = Xi;
Ji.varsResolver = Lm;
Ji.displayName = "@mantine/core/TooltipFloating";
const $m = m.createContext({ withinGroup: !1 }), zj = {
  openDelay: 0,
  closeDelay: 0
};
function Pd(e) {
  const { openDelay: t, closeDelay: n, children: o } = ie("TooltipGroup", zj, e);
  return /* @__PURE__ */ i.jsx($m, {
    value: { withinGroup: !0 },
    children: /* @__PURE__ */ i.jsx(Rb, {
      delay: {
        open: t,
        close: n
      },
      children: o
    })
  });
}
Pd.displayName = "@mantine/core/TooltipGroup";
Pd.extend = (e) => e;
function Fj(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function _j(e) {
  const t = Fj(e.middlewares), n = [zb(e.offset)];
  return t.shift && n.push(vp(typeof t.shift == "boolean" ? { padding: 8 } : {
    padding: 8,
    ...t.shift
  })), t.flip && n.push(typeof t.flip == "boolean" ? pu() : pu(t.flip)), n.push(Fb({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), t.inline ? n.push(typeof t.inline == "boolean" ? bc() : bc(t.inline)) : e.inline && n.push(bc()), n;
}
function Bj(e) {
  const [t, n] = m.useState(e.defaultOpened), o = typeof e.opened == "boolean" ? e.opened : t, r = m.use($m).withinGroup, s = tn(), a = m.useCallback((N) => {
    n(N), N && x(s);
  }, [s]), { x: c, y: l, context: d, refs: u, placement: p, middlewareData: { arrow: { x: h, y: v } = {} } } = gp({
    strategy: e.strategy,
    placement: e.position,
    open: o,
    onOpenChange: a,
    middleware: _j(e),
    whileElementsMounted: _b
  }), { delay: g, currentId: y, setCurrentId: x } = Mb(d, { id: s }), { getReferenceProps: w, getFloatingProps: C } = Ib([
    Ab(d, {
      enabled: e.events?.hover,
      delay: r ? g : {
        open: e.openDelay,
        close: e.closeDelay
      },
      mouseOnly: !e.events?.touch,
      handleClose: e.interactive ? Lb() : null
    }),
    $b(d, {
      enabled: e.events?.focus,
      visibleOnly: !0
    }),
    Db(d, { role: "tooltip" }),
    Ob(d, { enabled: typeof e.opened > "u" })
  ]), j = m.useRef(p);
  Ci(() => {
    j.current !== p && (j.current = p, e.onPositionChange?.(p));
  }, [p]);
  const k = o && y && y !== s;
  return {
    x: c,
    y: l,
    arrowX: h,
    arrowY: v,
    reference: u.setReference,
    floating: u.setFloating,
    getFloatingProps: C,
    getReferenceProps: w,
    isGroupPhase: k,
    opened: o,
    placement: p
  };
}
const Vj = {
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
  zIndex: Wo("popover"),
  middlewares: {
    flip: !0,
    shift: !0,
    inline: !1
  }
}, Dm = We((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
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
}), Jo = ye((e) => {
  const t = ie("Tooltip", Vj, e), { children: n, position: o, refProp: r, label: s, openDelay: a, closeDelay: c, onPositionChange: l, opened: d, defaultOpened: u, withinPortal: p, radius: h, color: v, classNames: g, styles: y, unstyled: x, style: w, className: C, withArrow: j, arrowSize: k, arrowOffset: N, arrowRadius: L, arrowPosition: O, offset: T, transitionProps: $, multiline: R, events: B, interactive: F, zIndex: _, disabled: D, onClick: V, onMouseEnter: M, onMouseLeave: E, inline: I, variant: P, keepMounted: z, vars: H, portalProps: A, mod: q, floatingStrategy: X, middlewares: ne, autoContrast: se, attributes: ue, target: fe, ref: Ne, ...te } = t, { dir: G } = vi(), ce = m.useRef(null), he = Bj({
    position: Bb(G, o),
    closeDelay: c,
    openDelay: a,
    onPositionChange: l,
    opened: d,
    defaultOpened: u,
    events: B,
    interactive: F,
    arrowRef: ce,
    arrowOffset: N,
    offset: typeof T == "number" ? T + (j ? k / 2 : 0) : T,
    inline: I,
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
    classes: Xi,
    className: C,
    style: w,
    classNames: g,
    styles: y,
    unstyled: x,
    attributes: ue,
    rootSelector: "tooltip",
    vars: H,
    varsResolver: Dm
  }), ee = bi(n);
  if (!fe && !ee) throw new Error("[@mantine/core] Tooltip component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const K = ve("tooltip"), U = F && !D && !!he.opened, Y = O === "merge" && j ? Vb({
    position: he.placement,
    dir: G
  }) : void 0;
  if (fe) {
    const we = Tu($, {
      duration: 100,
      transition: "fade"
    });
    return /* @__PURE__ */ i.jsx(i.Fragment, { children: /* @__PURE__ */ i.jsx(Ha, {
      ...A,
      withinPortal: p,
      children: /* @__PURE__ */ i.jsx(Xa, {
        ...we,
        keepMounted: z,
        mounted: !D && !!he.opened,
        duration: he.isGroupPhase ? 10 : we.duration,
        children: (ke) => /* @__PURE__ */ i.jsxs(ae, {
          ...te,
          "data-fixed": X === "fixed" || void 0,
          variant: P,
          mod: [{
            multiline: R,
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
              zIndex: _,
              top: he.y ?? 0,
              left: he.x ?? 0
            }
          }),
          children: [s, /* @__PURE__ */ i.jsx(hu, {
            ref: ce,
            arrowX: he.arrowX,
            arrowY: he.arrowY,
            visible: j,
            position: he.placement,
            arrowSize: k,
            arrowOffset: N,
            arrowRadius: L,
            arrowPosition: O,
            ...ve("arrow")
          })]
        })
      })
    }) });
  }
  const oe = ee.props, Pe = rt(he.reference, _l(ee), Ne), De = Tu($, {
    duration: 100,
    transition: "fade"
  });
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [/* @__PURE__ */ i.jsx(Ha, {
    ...A,
    withinPortal: p,
    children: /* @__PURE__ */ i.jsx(Xa, {
      ...De,
      keepMounted: z,
      mounted: !D && !!he.opened,
      duration: he.isGroupPhase ? 10 : De.duration,
      children: (we) => /* @__PURE__ */ i.jsxs(ae, {
        ...te,
        "data-fixed": X === "fixed" || void 0,
        variant: P,
        mod: [{
          multiline: R,
          interactive: U
        }, q],
        ...he.getFloatingProps({
          ref: he.floating,
          className: ve("tooltip").className,
          style: {
            ...ve("tooltip").style,
            ...we,
            ...Y,
            zIndex: _,
            top: he.y ?? 0,
            left: he.x ?? 0
          }
        }),
        children: [s, /* @__PURE__ */ i.jsx(hu, {
          ref: ce,
          arrowX: he.arrowX,
          arrowY: he.arrowY,
          visible: j,
          position: he.placement,
          arrowSize: k,
          arrowOffset: N,
          arrowRadius: L,
          arrowPosition: O,
          ...ve("arrow")
        })]
      })
    })
  }), m.cloneElement(ee, he.getReferenceProps({
    onClick: V,
    onMouseEnter: M,
    onMouseLeave: E,
    onMouseMove: t.onMouseMove,
    onPointerDown: t.onPointerDown,
    onPointerEnter: t.onPointerEnter,
    ...oe,
    className: Wn(C, oe.className),
    [r]: Pe
  }))] });
});
Jo.classes = Xi;
Jo.varsResolver = Dm;
Jo.displayName = "@mantine/core/Tooltip";
Jo.Floating = Ji;
Jo.Group = Pd;
var Om = {
  root: "m_cf365364",
  indicator: "m_9e182ccd",
  label: "m_1738fcb2",
  input: "m_1714d588",
  control: "m_69686b9b",
  innerLabel: "m_78882f40"
};
const Hj = { withItemsBorders: !0 }, zm = We((e, { radius: t, color: n, transitionDuration: o, size: r, transitionTimingFunction: s }) => ({ root: {
  "--sc-radius": t === void 0 ? void 0 : Mt(t),
  "--sc-color": n ? mt(n, e) : void 0,
  "--sc-shadow": n ? void 0 : "var(--mantine-shadow-xs)",
  "--sc-transition-duration": o === void 0 ? void 0 : `${o}ms`,
  "--sc-transition-timing-function": s,
  "--sc-padding": Qe(r, "sc-padding"),
  "--sc-font-size": Ja(r)
} })), wo = ko((e) => {
  const t = ie("SegmentedControl", Hj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, data: l, value: d, defaultValue: u, onChange: p, size: h, name: v, disabled: g, readOnly: y, fullWidth: x, orientation: w, radius: C, color: j, transitionDuration: k, transitionTimingFunction: N, variant: L, autoContrast: O, withItemsBorders: T, mod: $, attributes: R, ref: B, ...F } = t, _ = Fe({
    name: "SegmentedControl",
    props: t,
    classes: Om,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: R,
    vars: c,
    varsResolver: zm
  }), D = Yo(), V = l.map((te) => ew(te) ? {
    label: `${te}`,
    value: te
  } : te), M = Yx(), [E, I] = m.useState(ku()), [P, z] = m.useState(null), [H, A] = m.useState({}), q = (te, G) => {
    te === null || H[G] === te || (H[G] = te, A({ ...H }));
  }, [X, ne] = bt({
    value: d,
    defaultValue: u,
    finalValue: Array.isArray(l) ? V.find((te) => !te.disabled)?.value ?? l[0]?.value ?? null : null,
    onChange: p
  }), se = tn(v), ue = V.map((te) => `${te.value}`), fe = V.map((te) => /* @__PURE__ */ m.createElement(ae, {
    ..._("control"),
    mod: {
      active: X === te.value,
      orientation: w
    },
    key: `${te.value}`
  }, /* @__PURE__ */ m.createElement("input", {
    ..._("input"),
    disabled: g || te.disabled,
    type: "radio",
    name: se,
    value: `${te.value}`,
    id: `${se}-${te.value}`,
    checked: X === te.value,
    onChange: () => !y && ne(te.value),
    "data-focus-ring": D.focusRing,
    key: `${te.value}-input`
  }), /* @__PURE__ */ m.createElement(ae, {
    component: "label",
    ..._("label"),
    mod: {
      active: X === te.value && !(g || te.disabled),
      disabled: g || te.disabled,
      "read-only": y
    },
    htmlFor: `${se}-${te.value}`,
    ref: (G) => q(G, `${te.value}`),
    __vars: { "--sc-label-color": j !== void 0 ? Kr({
      color: j,
      theme: D,
      autoContrast: O
    }) : void 0 },
    key: `${te.value}-label`
  }, /* @__PURE__ */ i.jsx("span", {
    ..._("innerLabel"),
    children: te.label
  })))), Ne = rt(B, z);
  return Eu(() => {
    I(ku());
  }, [l.length]), Eu(() => {
    A((te) => {
      const G = {};
      return ue.forEach((ce) => {
        ce in te && (G[ce] = te[ce]);
      }), Object.keys(G).length === Object.keys(te).length ? te : G;
    });
  }, [ue]), l.length === 0 ? null : /* @__PURE__ */ i.jsxs(ae, {
    ..._("root"),
    variant: L,
    size: h,
    ref: Ne,
    mod: [{
      "full-width": x,
      orientation: w,
      initialized: M,
      "with-items-borders": T
    }, $],
    ...F,
    role: "radiogroup",
    "data-disabled": g,
    children: [typeof X < "u" && /* @__PURE__ */ i.jsx(Ai, {
      target: H[`${X}`],
      parent: P,
      component: "span",
      transitionDuration: "var(--sc-transition-duration)",
      ..._("indicator")
    }, E), fe]
  });
});
wo.classes = Om;
wo.varsResolver = zm;
wo.displayName = "@mantine/core/SegmentedControl";
const qj = {
  size: "sm",
  withCheckIcon: !0,
  allowDeselect: !0,
  checkIconPosition: "left",
  openOnFocus: !0
}, vr = ko((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "Select"
  ], qj, e), { classNames: n, styles: o, unstyled: r, vars: s, dropdownOpened: a, defaultDropdownOpened: c, onDropdownClose: l, onDropdownOpen: d, onFocus: u, onBlur: p, onClick: h, onChange: v, data: g, value: y, defaultValue: x, selectFirstOptionOnChange: w, selectFirstOptionOnDropdownOpen: C, onOptionSubmit: j, comboboxProps: k, readOnly: N, disabled: L, filter: O, limit: T, withScrollArea: $, maxDropdownHeight: R, floatingHeight: B, size: F, searchable: _, rightSection: D, checkIconPosition: V, withCheckIcon: M, withAlignedLabels: E, nothingFoundMessage: I, name: P, form: z, searchValue: H, defaultSearchValue: A, onSearchChange: q, allowDeselect: X, error: ne, rightSectionPointerEvents: se, id: ue, clearable: fe, clearSectionMode: Ne, clearButtonProps: te, hiddenInputProps: G, renderOption: ce, onClear: he, autoComplete: ve, scrollAreaProps: ee, __defaultRightSection: K, __clearSection: U, __clearable: Y, chevronColor: oe, autoSelectOnBlur: Pe, openOnFocus: De, attributes: we, ...ke } = t, st = m.useMemo(() => $h(g), [g]), _e = m.useRef({}), Se = m.useMemo(() => Dh(st), [st]), xt = tn(ue), [Oe, tt, yn] = bt({
    value: y,
    defaultValue: x,
    finalValue: null,
    onChange: v
  }), It = Oe != null ? `${Oe}` in Se ? Se[`${Oe}`] : _e.current[`${Oe}`] : void 0, rn = Ux(It), [At, to, no] = bt({
    value: H,
    defaultValue: A,
    finalValue: It ? It.label : "",
    onChange: q
  }), at = vd({
    opened: a,
    defaultOpened: c,
    onDropdownOpen: () => {
      d?.(), C ? at.selectFirstOption() : at.updateSelectedOptionIndex("active", { scrollIntoView: !0 });
    },
    onDropdownClose: () => {
      l?.(), setTimeout(at.resetSelectedOption, 0);
    }
  }), Kt = (W) => {
    to(W), at.resetSelectedOption();
  }, { resolvedClassNames: Po, resolvedStyles: tr } = Pi({
    props: t,
    styles: o,
    classNames: n
  });
  m.useEffect(() => {
    w && at.selectFirstOption();
  }, [w, At]), m.useEffect(() => {
    y === null && Kt(""), y != null && It && (rn?.value !== It.value || rn?.label !== It.label) && Kt(It.label);
  }, [y, It]), m.useEffect(() => {
    !yn && !no && Kt(Oe != null ? `${Oe}` in Se ? Se[`${Oe}`]?.label : _e.current[`${Oe}`]?.label || "" : "");
  }, [Se, Oe]), m.useEffect(() => {
    Oe && `${Oe}` in Se && (_e.current[`${Oe}`] = Se[`${Oe}`]);
  }, [Se, Oe]);
  const To = /* @__PURE__ */ i.jsx(Me.ClearButton, {
    ...te,
    onClear: () => {
      tt(null, null), Kt(""), he?.();
    }
  }), Tn = fe && Oe != null && !L && !N;
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [/* @__PURE__ */ i.jsxs(Me, {
    store: at,
    __staticSelector: "Select",
    classNames: Po,
    styles: tr,
    unstyled: r,
    readOnly: N,
    size: F,
    attributes: we,
    floatingHeight: B,
    keepMounted: Pe,
    onOptionSubmit: (W) => {
      j?.(W);
      const xe = X && `${Se[W].value}` == `${Oe}` ? null : Se[W], ze = xe ? xe.value : null;
      ze !== Oe && tt(ze, xe), !yn && Kt(ze != null && xe?.label || ""), at.closeDropdown();
    },
    ...k,
    children: [/* @__PURE__ */ i.jsx(Me.Target, {
      targetType: _ ? "input" : "button",
      autoComplete: ve,
      withExpandedAttribute: !0,
      children: /* @__PURE__ */ i.jsx(Ut, {
        id: xt,
        __defaultRightSection: /* @__PURE__ */ i.jsx(Me.Chevron, {
          size: F,
          error: ne,
          unstyled: r,
          color: oe
        }),
        __clearSection: To,
        __clearable: Tn,
        __clearSectionMode: Ne,
        rightSection: D,
        rightSectionPointerEvents: se || "none",
        ...ke,
        size: F,
        __staticSelector: "Select",
        disabled: L,
        readOnly: N || !_,
        value: At,
        onChange: (W) => {
          if (P0(W)) {
            if (!N) {
              const xe = J0(Se, W.currentTarget.value);
              xe && `${xe.value}` != `${Oe}` && (tt(xe.value, xe), !yn && Kt(xe.label));
            }
            return;
          }
          Kt(W.currentTarget.value), at.openDropdown(), w && at.selectFirstOption();
        },
        onFocus: (W) => {
          De && _ && at.openDropdown(), u?.(W);
        },
        onBlur: (W) => {
          Pe && at.clickSelectedOption(), at.closeDropdown();
          const xe = Oe != null && (`${Oe}` in Se ? Se[`${Oe}`] : _e.current[`${Oe}`]);
          Kt(xe && xe.label || ""), p?.(W);
        },
        onClick: (W) => {
          _ ? at.openDropdown() : at.toggleDropdown(), h?.(W);
        },
        classNames: Po,
        styles: tr,
        unstyled: r,
        pointer: !_,
        error: ne,
        attributes: we
      })
    }), /* @__PURE__ */ i.jsx(N0, {
      data: st,
      hidden: N || L,
      filter: O,
      search: At,
      limit: T,
      hiddenWhenEmpty: !I,
      withScrollArea: $,
      maxDropdownHeight: R,
      filterOptions: !!_ && It?.label !== At,
      value: Oe,
      checkIconPosition: V,
      withCheckIcon: M,
      withAlignedLabels: E,
      nothingFoundMessage: I,
      unstyled: r,
      labelId: ke.label ? `${xt}-label` : void 0,
      "aria-label": ke.label ? void 0 : ke["aria-label"],
      renderOption: ce,
      scrollAreaProps: ee
    })]
  }), /* @__PURE__ */ i.jsx(Me.HiddenInput, {
    value: Oe,
    name: P,
    form: z,
    disabled: L,
    ...G
  })] });
});
vr.classes = {
  ...Ut.classes,
  ...Me.classes
};
vr.displayName = "@mantine/core/Select";
function Fm(e) {
  if (e !== void 0)
    return typeof e == "number" ? Ze(e) : e;
}
function Uj({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = Yo(), c = t === void 0 ? e : t, l = o !== void 0, d = Ql({
    "--sg-spacing-x": zt(mr(e)),
    "--sg-spacing-y": zt(mr(c)),
    "--sg-auto-rows": r,
    ...l ? { "--sg-min-col-width": Fm(o) } : { "--sg-cols": mr(n)?.toString() }
  }), u = Na(a.breakpoints).reduce((h, v) => (h[v] || (h[v] = {}), typeof e == "object" && e[v] !== void 0 && (h[v]["--sg-spacing-x"] = zt(e[v])), typeof c == "object" && c[v] !== void 0 && (h[v]["--sg-spacing-y"] = zt(c[v])), !l && typeof n == "object" && n[v] !== void 0 && (h[v]["--sg-cols"] = n[v]), h), {}), p = Dx(Na(u), a.breakpoints).filter((h) => Na(u[h.value]).length > 0).map((h) => ({
    query: `(min-width: ${a.breakpoints[h.value]})`,
    styles: u[h.value]
  }));
  return /* @__PURE__ */ i.jsx(Zl, {
    styles: d,
    media: p,
    selector: s
  });
}
function Rc(e) {
  return typeof e == "object" && e !== null ? Na(e) : [];
}
function Wj(e) {
  return e.sort((t, n) => Ya(t) - Ya(n));
}
function Kj({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o }) {
  return Wj(Array.from(/* @__PURE__ */ new Set([
    ...Rc(e),
    ...Rc(t),
    ...o !== void 0 ? [] : Rc(n)
  ])));
}
function Gj({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = t === void 0 ? e : t, c = o !== void 0, l = Ql({
    "--sg-spacing-x": zt(mr(e)),
    "--sg-spacing-y": zt(mr(a)),
    "--sg-auto-rows": r,
    ...c ? { "--sg-min-col-width": Fm(o) } : { "--sg-cols": mr(n)?.toString() }
  }), d = Kj({
    spacing: e,
    verticalSpacing: t,
    cols: n,
    minColWidth: o
  }), u = d.reduce((h, v) => (h[v] || (h[v] = {}), typeof e == "object" && e[v] !== void 0 && (h[v]["--sg-spacing-x"] = zt(e[v])), typeof a == "object" && a[v] !== void 0 && (h[v]["--sg-spacing-y"] = zt(a[v])), !c && typeof n == "object" && n[v] !== void 0 && (h[v]["--sg-cols"] = n[v]), h), {}), p = d.map((h) => ({
    query: `simple-grid (min-width: ${h})`,
    styles: u[h]
  }));
  return /* @__PURE__ */ i.jsx(Zl, {
    styles: l,
    container: p,
    selector: s
  });
}
var _m = {
  container: "m_925c2d2c",
  root: "m_2415a157"
};
const Yj = {
  cols: 1,
  spacing: "md",
  type: "media"
}, zn = ye((e) => {
  const t = ie("SimpleGrid", Yj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, cols: l, verticalSpacing: d, spacing: u, type: p, minColWidth: h, autoFlow: v, autoRows: g, attributes: y, ...x } = t, w = Fe({
    name: "SimpleGrid",
    classes: _m,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: c
  }), C = qp(), j = h !== void 0 ? v || "auto-fill" : void 0;
  return p === "container" ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [/* @__PURE__ */ i.jsx(Gj, {
    ...t,
    selector: `.${C}`
  }), /* @__PURE__ */ i.jsx("div", {
    ...w("container"),
    children: /* @__PURE__ */ i.jsx(ae, {
      ...w("root", { className: C }),
      ...x,
      "data-auto-cols": j
    })
  })] }) : /* @__PURE__ */ i.jsxs(i.Fragment, { children: [/* @__PURE__ */ i.jsx(Uj, {
    ...t,
    selector: `.${C}`
  }), /* @__PURE__ */ i.jsx(ae, {
    ...w("root", { className: C }),
    ...x,
    "data-auto-cols": j
  })] });
});
zn.classes = _m;
zn.displayName = "@mantine/core/SimpleGrid";
const [Xj, Jj] = Jn("Table component was not found in the tree");
var Ys = {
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
function Zj(e, t) {
  if (!t) return;
  const n = {};
  return t.columnBorder && e.withColumnBorders && (n["data-with-column-border"] = !0), t.rowBorder && e.withRowBorders && (n["data-with-row-border"] = !0), t.striped && e.striped && (n["data-striped"] = e.striped), t.highlightOnHover && e.highlightOnHover && (n["data-hover"] = !0), t.captionSide && e.captionSide && (n["data-side"] = e.captionSide), t.stickyHeader && e.stickyHeader && (n["data-sticky"] = !0), n;
}
function Zo(e, t) {
  const n = `Table${e.charAt(0).toUpperCase()}${e.slice(1)}`, o = ye((r) => {
    const s = ie(n, {}, r), { classNames: a, className: c, style: l, styles: d, ...u } = s, p = Jj();
    return /* @__PURE__ */ i.jsx(ae, {
      component: e,
      ...Zj(p, t),
      ...p.getStyles(e, {
        className: c,
        classNames: a,
        style: l,
        styles: d,
        props: s
      }),
      ...u
    });
  });
  return o.displayName = `@mantine/core/${n}`, o.classes = Ys, o;
}
const sl = Zo("th", { columnBorder: !0 }), Bm = Zo("td", { columnBorder: !0 }), Aa = Zo("tr", {
  rowBorder: !0,
  striped: !0,
  highlightOnHover: !0
}), Vm = Zo("thead", { stickyHeader: !0 }), Hm = Zo("tbody"), qm = Zo("tfoot"), Um = Zo("caption", { captionSide: !0 }), Qj = { type: "scrollarea" }, Wm = We((e, { minWidth: t, maxHeight: n, type: o }) => ({ scrollContainer: {
  "--table-min-width": Ze(t),
  "--table-max-height": Ze(n),
  "--table-overflow": o === "native" ? "auto" : void 0
} })), Zi = ye((e) => {
  const t = ie("TableScrollContainer", Qj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, children: l, minWidth: d, maxHeight: u, type: p, scrollAreaProps: h, attributes: v, ...g } = t, y = Fe({
    name: "TableScrollContainer",
    classes: Ys,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: v,
    vars: c,
    varsResolver: Wm,
    rootSelector: "scrollContainer"
  });
  return /* @__PURE__ */ i.jsx(ae, {
    component: p === "scrollarea" ? Nn : "div",
    ...p === "scrollarea" ? u ? {
      offsetScrollbars: "xy",
      ...h
    } : {
      offsetScrollbars: "x",
      ...h
    } : {},
    ...y("scrollContainer"),
    ...g,
    children: /* @__PURE__ */ i.jsx("div", {
      ...y("scrollContainerInner"),
      children: l
    })
  });
});
Zi.classes = Ys;
Zi.varsResolver = Wm;
Zi.displayName = "@mantine/core/TableScrollContainer";
function Td({ data: e }) {
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    e.caption && /* @__PURE__ */ i.jsx(Um, { children: e.caption }),
    e.head && /* @__PURE__ */ i.jsx(Vm, { children: /* @__PURE__ */ i.jsx(Aa, { children: e.head.map((t, n) => /* @__PURE__ */ i.jsx(sl, { children: t }, n)) }) }),
    e.body && /* @__PURE__ */ i.jsx(Hm, { children: e.body.map((t, n) => /* @__PURE__ */ i.jsx(Aa, { children: t.map((o, r) => /* @__PURE__ */ i.jsx(Bm, { children: o }, r)) }, n)) }),
    e.foot && /* @__PURE__ */ i.jsx(qm, { children: /* @__PURE__ */ i.jsx(Aa, { children: e.foot.map((t, n) => /* @__PURE__ */ i.jsx(sl, { children: t }, n)) }) })
  ] });
}
Td.displayName = "@mantine/core/TableDataRenderer";
const eS = {
  withRowBorders: !0,
  verticalSpacing: 7
}, Km = We((e, { layout: t, captionSide: n, horizontalSpacing: o, verticalSpacing: r, borderColor: s, stripedColor: a, highlightOnHoverColor: c, striped: l, highlightOnHover: d, stickyHeaderOffset: u, stickyHeader: p }) => ({ table: {
  "--table-layout": t,
  "--table-caption-side": n,
  "--table-horizontal-spacing": zt(o),
  "--table-vertical-spacing": zt(r),
  "--table-border-color": s ? mt(s, e) : void 0,
  "--table-striped-color": l && a ? mt(a, e) : void 0,
  "--table-highlight-on-hover-color": d && c ? mt(c, e) : void 0,
  "--table-sticky-header-offset": p ? Ze(u) : void 0
} })), vt = ye((e) => {
  const t = ie("Table", eS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, horizontalSpacing: l, verticalSpacing: d, captionSide: u, stripedColor: p, highlightOnHoverColor: h, striped: v, highlightOnHover: g, withColumnBorders: y, withRowBorders: x, withTableBorder: w, borderColor: C, layout: j, data: k, children: N, stickyHeader: L, stickyHeaderOffset: O, mod: T, tabularNums: $, attributes: R, ...B } = t, F = Fe({
    name: "Table",
    props: t,
    className: o,
    style: r,
    classes: Ys,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: R,
    rootSelector: "table",
    vars: c,
    varsResolver: Km,
    stable: !0
  }), _ = v === !0 ? "odd" : v || void 0, D = u || "bottom", V = m.useMemo(() => ({
    getStyles: F,
    stickyHeader: L,
    striped: _,
    highlightOnHover: g,
    withColumnBorders: y,
    withRowBorders: x,
    captionSide: D
  }), [
    F,
    L,
    _,
    g,
    y,
    x,
    D
  ]);
  return /* @__PURE__ */ i.jsx(Xj, {
    value: V,
    children: /* @__PURE__ */ i.jsx(ae, {
      component: "table",
      mod: [{
        withTableBorder: w,
        tabularNums: $
      }, T],
      ...F("table"),
      ...B,
      children: N || !!k && /* @__PURE__ */ i.jsx(Td, { data: k })
    })
  });
});
vt.classes = Ys;
vt.varsResolver = Km;
vt.displayName = "@mantine/core/Table";
vt.Td = Bm;
vt.Th = sl;
vt.Tr = Aa;
vt.Thead = Vm;
vt.Tbody = Hm;
vt.Tfoot = qm;
vt.Caption = Um;
vt.ScrollContainer = Zi;
vt.DataRenderer = Td;
const [tS, Rd] = Jn("Tabs component was not found in the tree");
var Xs = {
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
const Md = ye((e) => {
  const t = ie("TabsList", null, e), { children: n, className: o, grow: r, justify: s, classNames: a, styles: c, style: l, mod: d, ...u } = t, p = Rd();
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
    ...u,
    children: n
  });
});
Md.classes = Xs;
Md.displayName = "@mantine/core/TabsList";
const Id = ye((e) => {
  const t = ie("TabsPanel", null, e), { children: n, className: o, value: r, classNames: s, styles: a, style: c, mod: l, keepMounted: d, ...u } = t, p = Vp(), h = Rd();
  m.useEffect(() => (h.setMountedPanel(r, !0), () => {
    h.setMountedPanel(r, !1);
  }), [r]);
  const v = h.value === r, g = h.keepMounted || d, y = h.keepMountedMode !== "display-none", x = g && y && p !== "test" ? /* @__PURE__ */ i.jsx(m.Activity, {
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
    ...u,
    children: x
  });
});
Id.classes = Xs;
Id.displayName = "@mantine/core/TabsPanel";
const Ad = ye((e) => {
  const t = ie("TabsTab", null, e), { className: n, children: o, rightSection: r, leftSection: s, value: a, onClick: c, onKeyDown: l, disabled: d, color: u, style: p, classNames: h, styles: v, vars: g, mod: y, tabIndex: x, ...w } = t, C = Yo(), { dir: j } = vi(), k = Rd(), N = a === k.value, L = (T) => {
    k.onChange(k.allowTabDeactivation && a === k.value ? null : a), c?.(T);
  }, O = {
    classNames: h,
    styles: v,
    props: t
  };
  return /* @__PURE__ */ i.jsxs(kn, {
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
      active: N,
      disabled: d,
      orientation: k.orientation,
      inverted: k.inverted,
      placement: k.orientation === "vertical" && k.placement
    }, y],
    role: "tab",
    id: k.getTabId(a),
    "aria-selected": N,
    tabIndex: x !== void 0 ? x : N || k.value === null ? 0 : -1,
    "aria-controls": k.mountedPanels.current.has(a) ? k.getPanelId(a) : void 0,
    onClick: L,
    __vars: { "--tabs-color": u ? mt(u, C) : void 0 },
    onKeyDown: dp({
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
Ad.classes = Xs;
Ad.displayName = "@mantine/core/TabsTab";
const Qu = "Tabs.Tab or Tabs.Panel component was rendered with invalid value or without value", nS = {
  keepMounted: !0,
  keepMountedMode: "activity",
  orientation: "horizontal",
  loop: !0,
  activateTabWithKeyboard: !0,
  variant: "default",
  placement: "left"
}, Gm = We((e, { radius: t, color: n, autoContrast: o }) => ({ root: {
  "--tabs-radius": Mt(t),
  "--tabs-color": mt(n, e),
  "--tabs-text-color": Hs(o, e) ? Kr({
    color: n,
    theme: e,
    autoContrast: o
  }) : void 0
} })), gt = ye((e) => {
  const t = ie("Tabs", nS, e), { defaultValue: n, value: o, onChange: r, orientation: s, children: a, loop: c, id: l, activateTabWithKeyboard: d, allowTabDeactivation: u, variant: p, color: h, radius: v, inverted: g, placement: y, keepMounted: x, keepMountedMode: w, classNames: C, styles: j, unstyled: k, className: N, style: L, vars: O, autoContrast: T, mod: $, attributes: R, ...B } = t, F = tn(l), _ = m.useRef(/* @__PURE__ */ new Set()), D = _x(), V = m.useCallback((P, z) => {
    const H = _.current;
    z && !H.has(P) ? (H.add(P), D()) : !z && H.has(P) && (H.delete(P), D());
  }, []), [M, E] = bt({
    value: o,
    defaultValue: n,
    finalValue: null,
    onChange: r
  }), I = Fe({
    name: "Tabs",
    props: t,
    classes: Xs,
    className: N,
    style: L,
    classNames: C,
    styles: j,
    unstyled: k,
    attributes: R,
    vars: O,
    varsResolver: Gm
  });
  return /* @__PURE__ */ i.jsx(tS, {
    value: {
      placement: y,
      value: M,
      orientation: s,
      id: F,
      loop: c,
      activateTabWithKeyboard: d,
      getTabId: Za(`${F}-tab`, Qu),
      getPanelId: Za(`${F}-panel`, Qu),
      onChange: E,
      allowTabDeactivation: u,
      variant: p,
      color: h,
      radius: v,
      inverted: g,
      keepMounted: x,
      keepMountedMode: w,
      unstyled: k,
      getStyles: I,
      mountedPanels: _,
      setMountedPanel: V
    },
    children: /* @__PURE__ */ i.jsx(ae, {
      id: F,
      variant: p,
      mod: [{
        orientation: s,
        inverted: s === "horizontal" && g,
        placement: s === "vertical" && y
      }, $],
      ...I("root"),
      ...B,
      children: a
    })
  });
});
gt.classes = Xs;
gt.varsResolver = Gm;
gt.displayName = "@mantine/core/Tabs";
gt.Tab = Ad;
gt.Panel = Id;
gt.List = Md;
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
function ks(e, t) {
  for (const n of t) {
    if (n.value === e) return n;
    if (Array.isArray(n.children)) {
      const o = ks(e, n.children);
      if (o) return o;
    }
  }
  return null;
}
function ti(e, t, n = []) {
  const o = ks(e, t);
  return o ? !Array.isArray(o.children) || o.children.length === 0 ? [o.value] : (o.children.forEach((r) => {
    Array.isArray(r.children) && r.children.length > 0 ? ti(r.value, t, n) : n.push(r.value);
  }), n) : n;
}
function Ym(e) {
  return e.reduce((t, n) => (Array.isArray(n.children) && n.children.length > 0 ? t.push(...Ym(n.children)) : t.push(n.value), t), []);
}
function Qi(e, t, n = []) {
  const o = [];
  for (const r of e) if (Array.isArray(r.children) && r.children.length > 0) {
    const s = Qi(r.children, t, n);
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
function oS(e, t, n) {
  return n.length === 0 ? !1 : n.includes(e) ? !0 : Qi(t, n).result.some((o) => o.value === e && o.checked);
}
const rS = Jp(oS);
function sS(e, t, n) {
  return n.length === 0 ? !1 : Qi(t, n).result.some((o) => o.value === e && o.indeterminate);
}
const aS = Jp(sS);
function Xm(e, t, n, o = {}) {
  return t.forEach((r) => {
    o[r.value] = r.value in e ? e[r.value] : r.value === n, Array.isArray(r.children) && Xm(e, r.children, n, o);
  }), o;
}
function iS(e, t, n) {
  if (n) return e;
  const o = [];
  return e.forEach((r) => o.push(...ti(r, t))), Array.from(new Set(o));
}
function Jm(e) {
  const t = [];
  for (const n of e)
    t.push(n.value), Array.isArray(n.children) && n.children.length > 0 && t.push(...Jm(n.children));
  return t;
}
function Zm({ initialSelectedState: e = [], expandedState: t, initialCheckedState: n = [], checkedState: o, initialExpandedState: r = {}, selectedState: s, multiple: a = !1, onNodeCollapse: c, onNodeExpand: l, onCheckedStateChange: d, onSelectedStateChange: u, onExpandedStateChange: p, onLoadChildren: h, checkStrictly: v = !1 } = {}) {
  const [g, y] = m.useState([]), [x, w] = bt({
    value: t,
    defaultValue: r,
    finalValue: {},
    onChange: p
  }), [C, j] = bt({
    value: s,
    defaultValue: e,
    finalValue: [],
    onChange: u
  }), [k, N] = bt({
    value: o,
    defaultValue: n,
    finalValue: [],
    onChange: d
  }), [L, O] = m.useState(null), T = m.useRef(/* @__PURE__ */ new Set()), $ = m.useRef(/* @__PURE__ */ new Set()), [R, B] = m.useState([]), [F, _] = m.useState({}), D = m.useCallback((K) => {
    w(Xm(x, K, C)), N(iS(k, K, v)), y(K);
  }, [
    C,
    k,
    x,
    v
  ]), V = m.useCallback(async (K) => {
    if (h && !(T.current.has(K) || $.current.has(K))) {
      T.current.add(K), B(Array.from(T.current)), _((U) => {
        if (!(K in U)) return U;
        const Y = { ...U };
        return delete Y[K], Y;
      });
      try {
        await h(K), $.current.add(K);
      } catch (U) {
        const Y = U instanceof Error ? U : new Error(String(U));
        _((oe) => ({
          ...oe,
          [K]: Y
        }));
      } finally {
        T.current.delete(K), B(Array.from(T.current));
      }
    }
  }, [h]), M = m.useCallback((K) => {
    if (!h) return;
    const U = ks(K, g);
    U && U.hasChildren && !Array.isArray(U.children) && V(K);
  }, [
    h,
    g,
    V
  ]), E = m.useCallback((K) => {
    const U = {
      ...x,
      [K]: !x[K]
    };
    U[K] ? l?.(K) : c?.(K), U[K] && M(K), w(U);
  }, [
    c,
    l,
    x,
    M
  ]), I = m.useCallback((K) => {
    x[K] !== !1 && c?.(K), w({
      ...x,
      [K]: !1
    });
  }, [c, x]), P = m.useCallback((K) => {
    x[K] !== !0 && l?.(K), M(K), w({
      ...x,
      [K]: !0
    });
  }, [
    l,
    x,
    M
  ]), z = m.useCallback(() => {
    const K = { ...x };
    Object.keys(K).forEach((U) => {
      K[U] = !0, M(U);
    }), w(K);
  }, [x, M]), H = m.useCallback(() => {
    const K = { ...x };
    Object.keys(K).forEach((U) => {
      K[U] = !1;
    }), w(K);
  }, [x]), A = m.useCallback((K) => {
    if (!a)
      return C.includes(K) ? (O(null), []) : (O(K), [K]);
    if (C.includes(K))
      return O(null), C.filter((U) => U !== K);
    O(K), j([...C, K]);
  }, [C]), q = m.useCallback((K) => {
    O(K), j(a ? C.includes(K) ? C : [...C, K] : [K]);
  }, [C]), X = m.useCallback((K) => {
    L === K && O(null), j(C.filter((U) => U !== K));
  }, [C]), ne = m.useCallback(() => {
    j([]), O(null);
  }, []), se = m.useCallback((K) => {
    if (v)
      k.includes(K) || N([...k, K]);
    else {
      const U = ti(K, g);
      N(Array.from(/* @__PURE__ */ new Set([...k, ...U])));
    }
  }, [
    g,
    k,
    v
  ]), ue = m.useCallback((K) => {
    if (v) N(k.filter((U) => U !== K));
    else {
      const U = ti(K, g);
      N(k.filter((Y) => !U.includes(Y)));
    }
  }, [
    g,
    k,
    v
  ]), fe = m.useCallback(() => {
    N(v ? Jm(g) : Ym(g));
  }, [g, v]), Ne = m.useCallback(() => {
    N([]);
  }, []), te = m.useCallback(() => v ? k.map((K) => {
    const U = ks(K, g);
    return {
      checked: !0,
      indeterminate: !1,
      value: K,
      hasChildren: U ? Array.isArray(U.children) && U.children.length > 0 || !!U.hasChildren : !1
    };
  }) : Qi(g, k).result, [
    v,
    k,
    g
  ]), G = m.useCallback((K) => v ? k.includes(K) : rS(K, g, k), [
    v,
    k,
    g
  ]), ce = m.useCallback((K) => v ? !1 : aS(K, g, k), [
    v,
    k,
    g
  ]), he = m.useCallback((K) => R.includes(K), [R]), ve = m.useCallback((K) => F[K] || null, [F]), ee = m.useCallback((K) => {
    $.current.delete(K), _((U) => {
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
    anchorNode: L,
    initialize: D,
    toggleExpanded: E,
    collapse: I,
    expand: P,
    expandAllNodes: z,
    collapseAllNodes: H,
    setExpandedState: w,
    checkNode: se,
    uncheckNode: ue,
    checkAllNodes: fe,
    uncheckAllNodes: Ne,
    setCheckedState: N,
    toggleSelected: A,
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
    L,
    D,
    E,
    I,
    P,
    z,
    H,
    w,
    se,
    ue,
    fe,
    Ne,
    N,
    A,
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
function cS(e, t, n) {
  const o = ks(t, e);
  if (!o || !o.children) return !1;
  function r(s) {
    for (const a of s)
      if (a.value === n || a.children && r(a.children)) return !0;
    return !1;
  }
  return r(o.children);
}
function lS(e, t, n, o) {
  const r = t.getBoundingClientRect(), s = e.clientY - r.top, a = r.height;
  return n ? o ? s < a * 0.5 ? "before" : "inside" : s < a * 0.25 ? "before" : s > a * 0.75 ? "after" : "inside" : s < a * 0.5 ? "before" : "after";
}
const dS = {
  elementProps: {},
  dragHandleProps: void 0
};
function uS({ nodeValue: e, hasChildren: t, isExpanded: n, data: o, onDragDrop: r, dragStateRef: s, allowDrop: a, withDragHandle: c }) {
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
        const x = y.currentTarget, w = x.closest("[role=treeitem]");
        w && w.setAttribute("data-dragging", "true"), requestAnimationFrame(() => {
          x.setAttribute("data-dragging", "true");
        });
      },
      onDragOver: (y) => {
        const x = s.current.draggedValue;
        if (!x || x === e || cS(o, x, e)) return;
        const w = y.currentTarget, C = lS(y, w, t, n);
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
        C && C.removeAttribute("data-drag-over"), s.current.draggedValue = null, s.current.currentDropTarget = null, c && d(!1);
      }
    },
    dragHandleProps: c ? { onMouseDown: () => d(!0) } : void 0
  } : dS;
}
function ef(e, t, n) {
  if (!e || !t) return [];
  const o = n.indexOf(e), r = n.indexOf(t), s = Math.min(o, r), a = Math.max(o, r);
  return n.slice(s, a + 1);
}
function fS(e, t) {
  for (let n = e; n && n !== t; ) {
    if (n.style.display === "none") return !1;
    n = n.parentElement;
  }
  return !0;
}
function Ld({ node: e, getStyles: t, rootIndex: n, controller: o, expandOnClick: r, selectOnClick: s, isSubtree: a, level: c = 1, renderNode: l, flatValues: d, allowRangeSelection: u, expandOnSpace: p, checkOnSpace: h, keepMounted: v, onDragDrop: g, allowDrop: y, withDragHandle: x, dragStateRef: w, data: C }) {
  const j = m.useRef(null), k = Array.isArray(e.children) && e.children.length > 0, N = !!e.hasChildren && !k, L = k || N, O = o.isNodeLoading(e.value), T = o.getNodeLoadError(e.value), $ = o.expandedState[e.value] || !1, R = (e.children || []).map((I) => /* @__PURE__ */ i.jsx(Ld, {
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
    allowRangeSelection: u,
    expandOnSpace: p,
    checkOnSpace: h,
    keepMounted: v,
    onDragDrop: g,
    allowDrop: y,
    withDragHandle: x,
    dragStateRef: w,
    data: C
  }, I.value)), { elementProps: B, dragHandleProps: F } = uS({
    nodeValue: e.value,
    hasChildren: L,
    isExpanded: $,
    data: C,
    onDragDrop: g,
    dragStateRef: w,
    allowDrop: y,
    withDragHandle: x
  }), _ = (I) => {
    if (I.nativeEvent.code === "ArrowRight")
      if (I.stopPropagation(), I.preventDefault(), $) {
        const P = I.currentTarget.querySelector("[role=treeitem]");
        P?.setAttribute("data-focus-ring", "true"), P?.focus();
      } else o.expand(e.value);
    if (I.nativeEvent.code === "ArrowLeft") {
      if (I.stopPropagation(), I.preventDefault(), $ && L) o.collapse(e.value);
      else if (a) {
        const P = mu(I.currentTarget, "[role=treeitem]");
        P?.setAttribute("data-focus-ring", "true"), P?.focus();
      }
    }
    if (I.nativeEvent.code === "ArrowDown" || I.nativeEvent.code === "ArrowUp") {
      const P = mu(I.currentTarget, "[data-tree-root]");
      if (!P) return;
      I.stopPropagation(), I.preventDefault();
      const z = Array.from(P.querySelectorAll("[role=treeitem]")).filter((X) => fS(X, P)), H = z.indexOf(I.currentTarget);
      if (H === -1) return;
      const A = I.nativeEvent.code === "ArrowDown" ? H + 1 : H - 1, q = z[A];
      if (q?.setAttribute("data-focus-ring", "true"), q?.focus(), I.shiftKey) {
        const X = z[A];
        X && o.setSelectedState(ef(o.anchorNode, X.dataset.value, d));
      }
    }
    I.nativeEvent.code === "Space" && (p && (I.stopPropagation(), I.preventDefault(), o.toggleExpanded(e.value)), h && (I.stopPropagation(), I.preventDefault(), o.isNodeChecked(e.value) ? o.uncheckNode(e.value) : o.checkNode(e.value)));
  }, D = (I) => {
    I.stopPropagation(), u && I.shiftKey && o.anchorNode ? (o.setSelectedState(ef(o.anchorNode, e.value, d)), j.current?.focus()) : (r && o.toggleExpanded(e.value), s && o.select(e.value), j.current?.focus());
  }, V = o.selectedState.includes(e.value), M = {
    ...t("label"),
    onClick: D,
    "data-selected": V || void 0,
    "data-value": e.value,
    ...B
  }, E = $ && O && R.length === 0;
  return /* @__PURE__ */ i.jsxs("li", {
    ...t("node", { style: { "--label-offset": `calc(var(--level-offset) * ${c - 1})` } }),
    role: "treeitem",
    "aria-selected": V,
    "data-value": e.value,
    "data-selected": V || void 0,
    "data-level": c,
    tabIndex: n === 0 ? 0 : -1,
    onKeyDown: _,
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
        expanded: $,
        hasChildren: L,
        isLoading: O,
        loadError: T,
        elementProps: M,
        dragHandleProps: F
      }) : /* @__PURE__ */ i.jsx("div", {
        ...M,
        children: e.label
      }),
      E && /* @__PURE__ */ i.jsx(ae, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": c,
        children: /* @__PURE__ */ i.jsx("li", {
          ...t("node", { style: { "--label-offset": `calc(var(--level-offset) * ${c})` } }),
          children: /* @__PURE__ */ i.jsx("div", {
            ...t("label"),
            children: /* @__PURE__ */ i.jsx(Wp, {
              size: 16,
              style: { marginInlineStart: 4 }
            })
          })
        })
      }),
      v && R.length > 0 ? /* @__PURE__ */ i.jsx(m.Activity, {
        mode: $ ? "visible" : "hidden",
        children: /* @__PURE__ */ i.jsx(ae, {
          component: "ul",
          role: "group",
          ...t("subtree"),
          "data-level": c,
          children: R
        })
      }) : $ && R.length > 0 && /* @__PURE__ */ i.jsx(ae, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": c,
        children: R
      })
    ]
  });
}
Ld.displayName = "@mantine/core/TreeNode";
var Qm = {
  root: "m_f698e191",
  subtree: "m_75f3ecf",
  node: "m_f6970eb1",
  label: "m_dc283425",
  flatLine: "m_c03b303c",
  flatLineClosing: "m_bf7448d9"
};
function eg(e) {
  return e.reduce((t, n) => (t.push(n.value), n.children && t.push(...eg(n.children)), t), []);
}
const pS = {
  expandOnClick: !0,
  allowRangeSelection: !0,
  expandOnSpace: !0
}, tg = We((e, { levelOffset: t }) => ({ root: { "--level-offset": zt(t) } })), ec = ye((e) => {
  const t = ie("Tree", pS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, data: l, expandOnClick: d, tree: u, renderNode: p, selectOnClick: h, clearSelectionOnOutsideClick: v, allowRangeSelection: g, expandOnSpace: y, levelOffset: x, checkOnSpace: w, keepMounted: C, onDragDrop: j, allowDrop: k, withDragHandle: N, withLines: L, attributes: O, ref: T, ...$ } = t, R = Zm(), B = u || R, F = m.useRef({
    draggedValue: null,
    currentDropTarget: null
  }), _ = Fe({
    name: "Tree",
    classes: Qm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: O,
    vars: c,
    varsResolver: tg
  }), D = Hb(() => v && B.clearSelected()), V = rt(T, D), M = m.useMemo(() => eg(l), [l]);
  m.useEffect(() => {
    B.initialize(l);
  }, [l]);
  const E = l.map((I, P) => /* @__PURE__ */ i.jsx(Ld, {
    node: I,
    getStyles: _,
    rootIndex: P,
    expandOnClick: d,
    selectOnClick: h,
    controller: B,
    renderNode: p,
    flatValues: M,
    allowRangeSelection: g,
    expandOnSpace: y,
    checkOnSpace: w,
    keepMounted: C,
    onDragDrop: j,
    allowDrop: k,
    withDragHandle: N,
    dragStateRef: F,
    data: l
  }, I.value));
  return /* @__PURE__ */ i.jsx(ae, {
    component: "ul",
    ref: V,
    ..._("root"),
    ...$,
    role: "tree",
    "aria-multiselectable": B.multiple,
    "data-tree-root": !0,
    "data-with-lines": L || void 0,
    children: E
  });
});
ec.displayName = "@mantine/core/Tree";
ec.classes = Qm;
ec.varsResolver = tg;
function hS(e) {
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
function ng(e, t) {
  const { created: n = [], changed: o = [], removed: r = [] } = e ?? {}, s = (l) => t ? t.has(l) : !r.includes(l), a = n.find(s) ?? o.find(s), c = a ?? r[0] ?? n[0] ?? o[0];
  return { layerId: c, layerName: c && t?.get(c), canFocus: !!a };
}
function og(e, t, n) {
  const { project: o, documentId: r, transaction: s, version: a, actor: c, source: l, recordedAt: d, operation: u } = e, p = hS(u);
  return {
    project: o,
    documentId: r,
    transaction: s,
    version: a,
    actor: c,
    source: l,
    recordedAt: d,
    operation: u,
    kind: p,
    ...ng(e, n),
    canUndo: t && c.kind === "agent" && (p === "applied" || p === "batchApplied")
  };
}
function mS(e, t) {
  return [t, ...e.filter(
    (n) => n.transaction !== t.transaction || n.documentId !== t.documentId || n.project !== t.project
  ).slice(0, 49)];
}
function gS(e, t, n) {
  const o = e.slice().reverse();
  if (t === n) return o;
  const r = [];
  for (const s of n) {
    if (t.includes(s) || o.some((a) => a.project === s.project && a.documentId === s.documentId && a.transaction === s.transaction)) break;
    r.push(s);
  }
  return r.concat(o).slice(0, 50);
}
function vS(e, t, n) {
  const o = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
  return e.map((a) => {
    const c = og(a, !o.has(a.project), n?.(a));
    c.projectName = t.get(a.project), o.add(a.project);
    const l = r.get(a.project) ?? /* @__PURE__ */ new Set();
    if (c.layerId && l.has(c.layerId) && (c.canFocus = !1), (a.operation === "undo" || a.operation === "redo") && s.add(a.project), !s.has(a.project)) for (const d of a.removed) l.add(d);
    return r.set(a.project, l), c;
  });
}
function bS(e, t, n, o, r) {
  const s = e.filter((d) => d.project === t && d.documentId === n), a = new Map(s.map((d) => [d.transaction, d])), c = o?.sequence ?? 0, l = s.filter((d) => d.sequence > c).map((d, u) => og(d, u === 0, r));
  if (o)
    for (let d = o.entries.length - 1; d >= 0 && l.length < 50; d--) {
      const u = o.entries[d], { transaction: p, position: h, actor: v, kind: g, recordedAt: y, operation: x, outcome: w } = u, C = a.get(p), j = l.length === 0;
      l.push({
        project: t,
        documentId: n,
        transaction: p,
        version: h,
        actor: v,
        kind: g,
        recordedAt: y,
        operation: C?.operation ?? x?.op,
        source: C?.source,
        ...ng(w ?? C, r),
        canUndo: j && o.sequence === void 0 ? void 0 : j && v.kind === "agent" && (g === "applied" || g === "batchApplied")
      });
    }
  return l;
}
function yS(e) {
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
    const u = t;
    u.onopen = () => {
      u === t && (window.clearTimeout(r), r = window.setTimeout(c, 3e3));
    }, u.onerror = () => {
      u === t && l();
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
          c(), e.receive(h);
      }
    };
  }
  return d(), () => {
    a = !0, window.clearTimeout(n), window.clearTimeout(r), window.clearInterval(o), t?.close(), t = null;
  };
}
function tf(e) {
  return !e.includes("'") && !/[\r\n]/.test(e) ? `'${e}'` : JSON.stringify(e);
}
function rg(e) {
  const t = ["mcp", "--workspace", e.workspace], n = JSON.stringify(
    { mcpServers: { assemblash: { command: e.executable, args: t } } },
    null,
    2
  ), o = [
    "[mcp_servers.assemblash]",
    `command = ${tf(e.executable)}`,
    `args = [${t.map(tf).join(", ")}]`
  ].join(`
`);
  return [
    { id: "json", title: f("agents.jsonTitle"), hint: f("agents.jsonHint"), text: n },
    { id: "codex", title: f("agents.codexTitle"), hint: f("agents.codexHint"), text: o },
    { id: "url", title: f("agents.urlTitle"), hint: f("agents.urlHint"), text: e.mcpUrl }
  ];
}
async function sg(e) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(e);
    return;
  }
  const t = document.createElement("textarea");
  t.value = e, t.setAttribute("readonly", ""), t.style.position = "fixed", t.style.opacity = "0", document.body.append(t), t.select();
  const n = document.execCommand("copy");
  if (t.remove(), !n) throw new Error(f("agents.copyRefused"));
}
function xS({
  host: e,
  controller: t
}) {
  Ae();
  const [n, o] = m.useState(null), [r, s] = m.useState(!1), a = m.useRef(e);
  a.current = e, m.useEffect(() => (t.current = (l) => {
    o(l), s(!0);
  }, () => {
    t.current = null;
  }), [t]);
  const c = n === null ? [] : rg(n);
  return /* @__PURE__ */ i.jsxs(
    pt,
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
        /* @__PURE__ */ i.jsx(Do, { align: "center", justify: "between", gap: "3", mb: "md", children: /* @__PURE__ */ i.jsxs("div", { children: [
          /* @__PURE__ */ i.jsx(J, { component: "p", size: "xs", fw: 600, mb: 4, style: { letterSpacing: "0.08em" }, children: f("agents.protocol") }),
          /* @__PURE__ */ i.jsx(Cu, { order: 2, size: "h2", m: 0, children: f("agents.dialogTitle") })
        ] }) }),
        /* @__PURE__ */ i.jsx(J, { component: "p", size: "sm", c: "dimmed", mb: "sm", children: f("agents.introLocal") }),
        /* @__PURE__ */ i.jsx(J, { component: "p", size: "sm", c: "dimmed", mb: "md", children: f("agents.introConfig") }),
        /* @__PURE__ */ i.jsxs("p", { id: "agents-token", hidden: n?.tokenRequired !== !0, children: [
          f("agents.tokenBeforeCommand"),
          " ",
          /* @__PURE__ */ i.jsx("code", { children: "assemblash token show" }),
          " ",
          f("agents.tokenBetweenCommands"),
          " ",
          /* @__PURE__ */ i.jsx("code", { children: "Authorization: Bearer <token>" }),
          f("agents.tokenAfterCommand")
        ] }),
        /* @__PURE__ */ i.jsx(pe, { id: "agents-blocks", gap: "md", children: c.map((l) => /* @__PURE__ */ i.jsxs(pe, { component: "section", className: "agent-block", "data-block": l.id, gap: "xs", children: [
          /* @__PURE__ */ i.jsxs(Do, { align: "center", justify: "between", gap: "md", my: "sm", children: [
            /* @__PURE__ */ i.jsx(Cu, { order: 3, size: "h4", m: 0, children: l.title }),
            /* @__PURE__ */ i.jsxs(
              re,
              {
                size: "xs",
                variant: "light",
                className: "agent-copy",
                onClick: () => {
                  sg(l.text).then(
                    () => a.current.say(f("agents.copied", { title: l.title })),
                    (d) => a.current.say(
                      f("agents.copyError", { error: String(d) }),
                      "error"
                    )
                  );
                },
                children: [
                  /* @__PURE__ */ i.jsx("i", { className: "ph ph-copy", "aria-hidden": "true" }),
                  " ",
                  f("agents.copyButton")
                ]
              }
            )
          ] }),
          /* @__PURE__ */ i.jsx(J, { component: "p", size: "xs", c: "dimmed", mb: "xs", children: l.hint }),
          /* @__PURE__ */ i.jsx("pre", { className: "agents-config", children: /* @__PURE__ */ i.jsx("code", { children: l.text }) })
        ] }, l.id)) }),
        /* @__PURE__ */ i.jsx(Do, { justify: "flex-end", gap: "md", mt: "lg", children: /* @__PURE__ */ i.jsx(re, { id: "agents-done", onClick: () => s(!1), children: f("common.done") }) })
      ]
    }
  );
}
function wS(e) {
  const t = document.createElement("div");
  t.dataset.island = "agents", document.body.append(t);
  const n = { current: null };
  qe("agents", t, /* @__PURE__ */ i.jsx(xS, { host: e, controller: n }));
  async function o() {
    try {
      const s = await qa();
      n.current?.(s);
    } catch (s) {
      const a = s instanceof Ge ? s.message : String(s);
      e.say(f("agents.openError", { error: a }), "error");
      return;
    }
  }
  async function r() {
    try {
      const a = rg(await qa()).find((c) => c.id === "json");
      await sg(a.text), e.say(f("agents.copied", { title: f("home.mcpConfig") }));
    } catch (s) {
      e.say(f("agents.copyError", { error: String(s) }), "error");
    }
  }
  return { open: o, copyConfig: r };
}
const ag = [
  { id: "png", label: "PNG", detail: "export.pngDetail", icon: "ph-image" },
  { id: "svg", label: "SVG", detail: "export.svgDetail", icon: "ph-file-svg" },
  { id: "pdf", label: "PDF", detail: "export.pdfDetail", icon: "ph-file-pdf" },
  { id: "jpeg", label: "JPEG", detail: "export.jpegDetail", icon: "ph-file-jpg" },
  { id: "webp", label: "WebP", detail: "export.webpDetail", icon: "ph-file-image" }
];
function ig(e) {
  return e === "jpeg" ? "jpg" : e;
}
const nf = "original", ma = 90, La = "raster", $a = "canvas", of = 25.4 / 72, ga = 0.1, jS = [
  { id: "raster", label: "export.pdfModeRaster", detail: "export.pdfModeRasterDetail", icon: "ph-image" },
  { id: "vector", label: "export.pdfModeVector", detail: "export.pdfModeVectorDetail", icon: "ph-bezier-curve" }
], SS = [
  { id: "canvas", label: "export.pageSizeCanvas", icon: "ph-frame-corners" },
  { id: "a4", label: "export.pageSizeA4", icon: "ph-file" },
  { id: "a3", label: "export.pageSizeA3", icon: "ph-files" },
  { id: "letter", label: "export.pageSizeLetter", icon: "ph-file-text" }
], kS = {
  a4: [210, 297],
  a3: [297, 420],
  letter: [215.9, 279.4]
};
function Mc(e, t) {
  const n = e.canvas.width, o = e.canvas.height, r = n > o;
  if (t === "canvas") {
    const y = n * of, x = o * of;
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
  const [s, a] = kS[t], c = r ? a : s, l = r ? s : a;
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
  const d = Math.min(c / n, l / o), u = n * d, p = o * d, h = Math.max(0, (c - u) / 2), v = Math.max(0, (l - p) / 2), g = h >= ga || v >= ga;
  return {
    pageSize: t,
    pageWidthMm: c,
    pageHeightMm: l,
    artworkWidthMm: u,
    artworkHeightMm: p,
    padXMm: g && h >= ga ? h : 0,
    padYMm: g && v >= ga ? v : 0,
    hasPadding: g,
    landscape: r
  };
}
function CS(e) {
  return Math.round(e * 10) / 10;
}
const ES = /^page\s+(\d+)(?:,\s*layer\s+([^:]+))?:\s*rasterized effect\s*\((.+)\)$/;
function NS(e) {
  if (!e || e.length === 0) return [];
  const t = [];
  for (const n of e) {
    if (n.code !== "pdfVectorFallback") continue;
    const o = ES.exec(n.message.trim()), r = o ? Number(o[1]) : null, s = o?.[2]?.trim() || null, a = n.layerId ?? s, c = o?.[3]?.trim() || null, l = n.project ?? null;
    t.push({ page: r, layerId: a, project: l, reason: c, message: n.message });
  }
  return t;
}
function rf(e) {
  const t = e.canvas.bleed;
  return t ? [t.top, t.right, t.bottom, t.left].some((n) => typeof n == "number" && n > 0) : !1;
}
function PS(e, t) {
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
        pdfMode: e.pdfMode ?? La,
        pageSize: e.pageSize ?? $a
      };
      return e.pageSet && (n.pages = e.pageSet), n;
    }
  }
}
function TS(e, t, n, o, r = !1) {
  if (e === "svg" && !r)
    return {
      url: qb(t, Re(n)),
      filename: `${o}.svg`
    };
  const s = ig(e);
  return { url: Ua(t, o, s), filename: `${o}.${s}` };
}
const Ic = [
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
], RS = 60;
function MS(e) {
  return !e || e.pages.length === 0 ? null : {
    named: Ub(e),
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
function IS(e, t) {
  const n = (a, c) => ({ ok: !1, problem: { kind: a, value: c } });
  if (e.trim() === "") return n("empty", "");
  const o = [];
  for (const a of e.split(",")) {
    const c = a.indexOf("-"), l = c < 0 ? [a, a] : [a.slice(0, c), a.slice(c + 1)], [d, u] = l.map((p) => /^[0-9]+$/.test(p.trim()) ? Number(p.trim()) : 0);
    if (d < 1 || u < 1) return n("notANumber", a.trim());
    if (d > u) return n("reversed", a.trim());
    o.push([d, u]);
  }
  const r = o.find(([, a]) => a > t);
  if (r) return n("outOfRange", String(r[1]));
  const s = /* @__PURE__ */ new Set();
  for (const [a, c] of o)
    for (let l = a; l <= c; l += 1) s.add(l);
  return { ok: !0, numbers: [...s].sort((a, c) => a - c) };
}
function va(e) {
  const t = [...new Set(e)].sort((o, r) => o - r), n = [];
  for (let o = 0; o < t.length; o += 1) {
    const r = t[o];
    for (; t[o + 1] === t[o] + 1; ) o += 1;
    const s = t[o];
    n.push(r === s ? `${r}` : `${r}-${s}`);
  }
  return n.join(",");
}
function sf(e, t) {
  return e.filter((n) => t.has(n.id)).map((n) => n.number);
}
function AS(e, t, n) {
  return e === "auto" ? t ? "all" : "this" : e === "set" ? t && n ? "set" : t ? "all" : "this" : e;
}
function LS(e, t, n, o) {
  return t === "all" ? [...e] : t === "selected" ? e.filter((r) => o.has(r.id)) : e.filter((r) => r.id === n);
}
function $S(e, t) {
  return new Set(e.filter((n) => t.has(n.id)).map((n) => n.id));
}
function af(e, t) {
  return t === null || e.length === 0 ? 1 : t / Math.max(...e.map((n) => Math.max(n.width, n.height)));
}
function ba(e, t) {
  return {
    width: Math.max(1, Math.round(e.width * t)),
    height: Math.max(1, Math.round(e.height * t))
  };
}
function DS(e) {
  return e.some((t) => t.width !== e[0].width || t.height !== e[0].height);
}
function cg(e, t) {
  const n = String(t.at(-1)?.number ?? 0).length;
  return e.slice(0, RS - 1 - n);
}
function OS(e, t, n) {
  const o = String(t.at(-1)?.number ?? 0).length, r = cg(e, t);
  return t.map((s) => `${r}-${String(s.number).padStart(o, "0")}.${n}`);
}
function zS(e, t, n) {
  const o = e.pages.map((r) => r.id);
  return e.named ? {
    pageIds: t.map((r) => r.id),
    expectedPages: o,
    ...!n && t.length > 1 ? { separateFiles: !0 } : {}
  } : { expectedPages: o };
}
const FS = 144;
function _S(e, t) {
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
function BS({ text: e, retry: t }) {
  return /* @__PURE__ */ i.jsx(Us, { id: "export-pages-error", color: "red", role: "alert", children: /* @__PURE__ */ i.jsxs(je, { justify: "space-between", gap: "sm", children: [
    /* @__PURE__ */ i.jsx(J, { size: "sm", children: e }),
    /* @__PURE__ */ i.jsx(re, { type: "button", size: "compact-sm", variant: "default", onClick: t, children: f("export.pagesRetry") })
  ] }) });
}
function VS(e) {
  const { pages: t, scope: n, selected: o } = e;
  return /* @__PURE__ */ i.jsxs(pe, { gap: "xs", children: [
    /* @__PURE__ */ i.jsx(J, { fw: 600, children: f("export.pages") }),
    /* @__PURE__ */ i.jsx(je, { id: "export-pages", role: "radiogroup", "aria-label": f("export.pages"), grow: !0, gap: "xs", onKeyDown: e.onKeyDown, children: e.options.map((r) => /* @__PURE__ */ i.jsx(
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
            label: f("export.range"),
            placeholder: `1-${t.length}`,
            value: e.range,
            error: e.problem ? _S(e.problem, t.length) : null,
            autoComplete: "off",
            onChange: (r) => e.onRange(r.currentTarget.value),
            style: { flex: "1 1 14rem" }
          }
        ),
        /* @__PURE__ */ i.jsx(J, { id: "export-selected-count", size: "sm", "aria-live": "polite", "data-count": o.size, children: Ke("export.selectedCount", o.size, { total: ge(t.length) }) })
      ] }),
      /* @__PURE__ */ i.jsx("div", { id: "export-page-list", role: "group", "aria-label": f("export.pagesSelected"), className: "export-page-list", children: t.map((r) => {
        const s = f("pages.pageName", { index: ge(r.number) }), a = Math.min(1, FS / Math.max(r.width, r.height));
        return /* @__PURE__ */ i.jsxs("label", { className: "export-page", "data-page-id": r.id, "data-checked": o.has(r.id), children: [
          /* @__PURE__ */ i.jsx("span", { className: "export-page-image", children: /* @__PURE__ */ i.jsx("img", { loading: "lazy", decoding: "async", alt: "", src: Vo(e.project, r.version, a, { pageId: r.id, encode: "fast" }) }) }),
          /* @__PURE__ */ i.jsx(
            gn,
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
const HS = {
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
function cf(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function oo(e, t = "?") {
  return typeof e == "string" && e.length > 0 ? e : t;
}
function lf(e) {
  return typeof e == "number" ? ge(e) : "?";
}
function lg(e) {
  const t = HS[e.code];
  if (t) return f(t);
  const n = cf(e.details);
  switch (e.code) {
    case "pageSetNotFound":
      return f("refusals.pageSetNotFound", { set: oo(n.name) });
    case "pageSetMalformed":
      return f("refusals.pageSetMalformed", { set: oo(n.set) });
    case "pageSetMemberMissing": {
      const r = (Array.isArray(n.missing) ? n.missing : []).map((s) => oo(cf(s).name)).join(", ");
      return f("refusals.pageSetMemberMissing", { set: oo(n.set), names: r || "?" });
    }
    case "pageSetLoop": {
      const o = Array.isArray(n.chain) ? n.chain.map((r) => oo(r)) : [];
      return f("refusals.pageSetLoop", { set: o[0] ?? "?", chain: o.join(" → ") || "?" });
    }
    case "pageSetDuplicatePage": {
      const o = (r) => typeof r == "number" ? String(r + 1) : "?";
      return f("refusals.pageSetDuplicatePage", {
        set: oo(n.set),
        project: oo(n.project),
        first: o(n.first),
        second: o(n.second)
      });
    }
    case "projectNameNotFree":
      return f(
        n.reason === "unfinishedCopy" ? "refusals.projectNameUnfinishedCopy" : n.reason === "claimed" ? "refusals.projectNameClaimed" : "refusals.projectNameLeftovers",
        { project: oo(n.id) }
      );
    case "exportPageLimitExceeded":
    case "pdfPageLimitExceeded":
      return f("refusals.exportPageLimit", { count: lf(n.pages), limit: lf(n.limit) });
    case "exportPixelLimitExceeded":
    case "pdfPixelLimitExceeded":
      return f("refusals.exportPixelLimit");
    default:
      return null;
  }
}
const qS = 4294967295, US = 65535, WS = 33, al = 30, il = 46, KS = Uint32Array.from({ length: 256 }, (e, t) => {
  let n = t;
  for (let o = 0; o < 8; o += 1) n = n & 1 ? n >>> 1 ^ 3988292384 : n >>> 1;
  return n >>> 0;
});
function GS(e) {
  let t = 4294967295;
  for (let n = 0; n < e.length; n += 1)
    t = KS[(t ^ e[n]) & 255] ^ t >>> 8;
  return (t ^ 4294967295) >>> 0;
}
function YS(e) {
  return e.reduce(
    (t, n) => t + al + il + 2 * n.name.length + n.data.size,
    22
  );
}
async function XS(e) {
  if (YS(e) > qS || e.length > US)
    throw new RangeError("the files are too large for one ZIP");
  const t = [], n = [];
  let o = 0, r = 0;
  for (const a of e) {
    const c = new TextEncoder().encode(a.name), l = GS(new Uint8Array(await a.data.arrayBuffer())), d = (h, v) => {
      h.setUint16(v, 20, !0), h.setUint16(v + 8, WS, !0), h.setUint32(v + 10, l, !0), h.setUint32(v + 14, a.data.size, !0), h.setUint32(v + 18, a.data.size, !0), h.setUint16(v + 22, c.length, !0);
    }, u = new DataView(new ArrayBuffer(al));
    u.setUint32(0, 67324752, !0), d(u, 4), t.push(u.buffer, c, a.data);
    const p = new DataView(new ArrayBuffer(il));
    p.setUint32(0, 33639248, !0), p.setUint16(4, 20, !0), d(p, 6), p.setUint32(42, o, !0), n.push(p.buffer, c), o += al + c.length + a.data.size, r += il + c.length;
  }
  const s = new DataView(new ArrayBuffer(22));
  return s.setUint32(0, 101010256, !0), s.setUint16(8, e.length, !0), s.setUint16(10, e.length, !0), s.setUint32(12, r, !0), s.setUint32(16, o, !0), new Blob([...t, ...n, s.buffer], { type: "application/zip" });
}
const JS = 0.5;
function ts(e, t = !1) {
  return {
    textAlign: "left",
    cursor: t ? "not-allowed" : "pointer",
    // A disabled choice must look disabled, not only act disabled (1.17.0).
    // The same factor applies in both themes: it dims the label and the box.
    opacity: t ? JS : 1,
    ...e ? {
      backgroundColor: "var(--color-accent-soft)",
      color: "var(--color-ink)",
      borderColor: "var(--color-accent)",
      boxShadow: "inset 3px 0 var(--color-accent)"
    } : {}
  };
}
function ZS(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Ac(e) {
  return e.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "assemblash-export";
}
function QS(e) {
  return e < 1024 ? f("export.bytes", { count: ge(e) }) : e < 1024 * 1024 ? `${ge(Math.round(e / 102.4) / 10)} KB` : `${ge(Math.round(e / (1024 * 1024) * 10) / 10)} MB`;
}
function ns(e) {
  return ag.find((t) => t.id === e)?.label ?? e.toUpperCase();
}
function df(e) {
  return e instanceof Ge ? lg(e) ?? `${e.message} (${e.code})` : f("errors.unexpected", { message: String(e) });
}
function kt(e) {
  return ge(CS(e));
}
function ek(e) {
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
function os(e) {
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
const uf = 3;
function tk({ layout: e, page: t, note: n }) {
  const c = e.pageWidthMm > 0 && e.pageHeightMm > 0 ? Math.min(44 / e.pageWidthMm, 36 / e.pageHeightMm) : 1, l = Math.max(4, e.pageWidthMm * c), d = Math.max(4, e.pageHeightMm * c), u = (52 - l) / 2, p = (44 - d) / 2, h = Math.max(2, e.artworkWidthMm * c), v = Math.max(2, e.artworkHeightMm * c), g = (52 - h) / 2, y = (44 - v) / 2, x = e.pageSize === "canvas" ? f("export.pagePreviewCanvasSize", {
    width: kt(e.pageWidthMm),
    height: kt(e.pageHeightMm),
    ptWidth: ge(t.width),
    ptHeight: ge(t.height)
  }) : f("export.pagePreviewSize", {
    width: kt(e.pageWidthMm),
    height: kt(e.pageHeightMm)
  }), w = e.hasPadding ? e.padYMm > 0 ? f("export.pagePreviewPadVertical", {
    width: kt(e.artworkWidthMm),
    height: kt(e.artworkHeightMm),
    pad: kt(e.padYMm)
  }) : f("export.pagePreviewPadHorizontal", {
    width: kt(e.artworkWidthMm),
    height: kt(e.artworkHeightMm),
    pad: kt(e.padXMm)
  }) : f("export.pagePreviewExact");
  return /* @__PURE__ */ i.jsx(Yt, { id: "export-page-preview", "data-has-padding": e.hasPadding ? "true" : "false", withBorder: !0, p: "xs", style: {
    backgroundColor: "var(--color-surface-subtle)",
    color: "var(--color-ink)",
    borderColor: "var(--color-line)"
  }, children: /* @__PURE__ */ i.jsxs(je, { gap: "sm", align: "center", wrap: "nowrap", children: [
    /* @__PURE__ */ i.jsxs("svg", { width: 52, height: 44, viewBox: "0 0 52 44", role: "img", "aria-label": f("export.pagePreviewAlt"), style: { flexShrink: 0 }, children: [
      /* @__PURE__ */ i.jsx("rect", { x: u, y: p, width: l, height: d, fill: "#ffffff", stroke: "var(--color-line-strong)", strokeWidth: 1, rx: 1 }),
      /* @__PURE__ */ i.jsx("rect", { x: g, y, width: h, height: v, fill: "var(--color-accent-soft)", stroke: "var(--color-accent)", strokeWidth: 1 })
    ] }),
    /* @__PURE__ */ i.jsxs(pe, { gap: 2, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ i.jsx(J, { id: "export-page-size-mm", size: "sm", fw: 600, children: x }),
      /* @__PURE__ */ i.jsx(J, { id: "export-page-padding", size: "xs", children: w }),
      n ? /* @__PURE__ */ i.jsx(J, { id: "export-page-mixed", size: "xs", children: n }) : null
    ] })
  ] }) });
}
function nk({ host: e, controller: t }) {
  const [n, o] = m.useState("png"), [r, s] = m.useState(nf), [a, c] = m.useState(ma), [l, d] = m.useState(!1), [u, p] = m.useState("auto"), [h, v] = m.useState({ status: "loading" }), [g, y] = m.useState(null), [x, w] = m.useState(/* @__PURE__ */ new Set()), [C, j] = m.useState(""), [k, N] = m.useState(null), [L, O] = m.useState(La), [T, $] = m.useState($a), [R, B] = m.useState("assemblash-export"), [F, _] = m.useState(null), [D, V] = m.useState([]), [M, E] = m.useState(null), [I, P] = m.useState(!1), [z, H] = m.useState(!1), [A, q] = m.useState(null), [X, ne] = m.useState(null);
  Ae();
  const se = m.useRef(null), ue = m.useRef(0), fe = m.useRef(0), Ne = e.document(), te = e.pageSet(), G = n === "pdf", ce = n === "svg" || G && L === "vector", he = Ic.find((W) => W.id === r) ?? Ic[0], ve = h.status === "ready" ? h.list : null, ee = ve !== null && ve.pages.length > 1, K = AS(u, G, te !== null), U = K === "set" && te !== null, Y = U || !ve ? null : ee ? LS(ve.pages, K === "set" ? "all" : K, g, x) : [...ve.pages], oe = Y?.[0] ?? (Ne ? { width: Ne.canvas.width, height: Ne.canvas.height } : null), Pe = oe ? { canvas: { width: oe.width, height: oe.height } } : null, De = Y !== null && DS(Y), we = Y ? Y.some((W) => W.bleed) || !ee && Ne !== null && rf(Ne) : Ne !== null && rf(Ne), ke = !G && Y !== null && Y.length > 1, st = G && Pe ? Mc(Pe, T) : null, _e = ee && K === "selected" ? k ?? (x.size === 0 ? { kind: "empty", value: "" } : null) : null, Se = h.status !== "ready" || _e !== null || Y !== null && Y.length === 0;
  function xt(W) {
    const xe = Y?.length ? Y : oe ? [oe] : [];
    return ce ? 1 : af(xe, W);
  }
  function Oe() {
    se.current && URL.revokeObjectURL(se.current), se.current = null, ne(null), E(null), _(null), V([]);
  }
  function tt() {
    ue.current += 1, P(!1), Oe();
  }
  async function yn(W, xe, ze) {
    fe.current += 1;
    const Rn = fe.current;
    v({ status: "loading" });
    try {
      const Q = MS(await bp(W));
      if (Rn !== fe.current) return;
      const le = Q?.pages ?? [], ht = e.document()?.id, Gt = le.find((Ve) => Ve.id === xe) ?? le.find((Ve) => Ve.id === ht) ?? le[0] ?? null, Le = $S(le, ze);
      y(Gt?.id ?? null), w(Le), j(va(sf(le, Le))), N(null), v({ status: "ready", list: Q });
    } catch (Q) {
      Rn === fe.current && v({ status: "failed", text: df(Q) });
    }
  }
  function It(W) {
    W !== K && (tt(), p(W), W === "selected" && ve && x.size === 0 && g && rn(/* @__PURE__ */ new Set([g])));
  }
  function rn(W) {
    w(W), j(ve ? va(sf(ve.pages, W)) : ""), N(null);
  }
  function At(W, xe) {
    tt();
    const ze = new Set(x);
    xe ? ze.add(W) : ze.delete(W), rn(ze);
  }
  function to(W) {
    if (tt(), j(W), !ve) return;
    const xe = IS(W, ve.pages.length);
    N(xe.ok ? null : xe.problem), xe.ok ? w(new Set(xe.numbers.map((ze) => ve.pages[ze - 1].id))) : xe.problem.kind === "empty" && w(/* @__PURE__ */ new Set());
  }
  function no() {
    if (!oe || !Pe) return f("export.noProject");
    if (h.status === "loading") return f("export.pagesLoading");
    if (h.status === "failed") return "";
    if (U && te)
      return L === "vector" ? f("export.pageSetVectorSummary", { count: ge(te.count), set: te.set }) : f("export.pageSetSummary", { count: ge(te.count), set: te.set });
    if (_e || Y && Y.length === 0) return f("export.noPages");
    if (ke && Y) {
      const Le = OS(Ac(R), Y, ig(n)), Ve = Le.length > uf ? `${Le.slice(0, uf - 1).join(", ")} … ${Le.at(-1)}` : Le.join(", ");
      return `${Ke("export.batchSummary", Le.length, { format: ns(n), pages: va(Y.map((Je) => Je.number)) })} ${Ve}`;
    }
    const W = ba(oe, xt(he.longEdge)), xe = `${ge(W.width)} × ${ge(W.height)}`;
    if (n === "svg") return `${xe} · ${f("export.svgSummary")}`;
    if (!G) return `${xe} · ${f("export.imageSummary", { format: ns(n) })}`;
    const ze = Mc(Pe, T), Rn = kt(ze.pageWidthMm), Q = kt(ze.pageHeightMm), le = L === "vector" ? f("export.vectorPdfSummary", { width: Rn, height: Q }) : f("export.rasterPdfSummary", { pixels: xe, width: Rn, height: Q }), ht = Y ?? null;
    return ht ? `${ee ? Ke("export.pdfPagesNumbered", ht.length, { pages: va(ht.map((Le) => Le.number)) }) : Ke("export.pdfPages", ht.length)} · ${le}` : le;
  }
  m.useEffect(() => {
    const W = () => {
      const xe = e.document(), ze = e.project();
      if (!xe || !ze) {
        e.say(f("export.projectRequired"), "error");
        return;
      }
      tt(), B(Ac(xe.name ?? ze)), o("png"), s(nf), c(ma), d(!1), p("auto"), O(La), $($a), q(ze), H(!0), yn(ze, xe.id, /* @__PURE__ */ new Set());
    };
    return t.current = W, window.addEventListener("assemblash:export-open", W), () => {
      window.removeEventListener("assemblash:export-open", W), t.current = null, se.current && URL.revokeObjectURL(se.current);
    };
  }, [t, e]);
  function at(W) {
    W !== n && (tt(), o(W), W === "pdf" && s("original"));
  }
  async function Kt(W) {
    if (W.preventDefault(), I || Se || !W.currentTarget.reportValidity()) return;
    const xe = e.document();
    if (!A || !xe || !oe) return;
    if (e.project() !== A) {
      Tn();
      return;
    }
    const ze = xt(he.longEdge), Rn = ba(oe, ze), Q = ns(n), le = Ac(R);
    B(le);
    const ht = ke && Y ? cg(le, Y) : le, Gt = {
      ...PS({
        format: n,
        quality: a,
        pageSet: U && te ? te.set : null,
        pdfMode: L,
        pageSize: T
      }),
      ...G && l && we ? { print: !0 } : {},
      ...ve && Y ? zS(ve, Y, G) : {}
    }, Le = n === "svg" && !ve?.named;
    n === "svg" && (Gt.format = "svg");
    const Ve = TS(n, A, xe, ht, !Le);
    tt();
    const Je = ue.current, Ue = () => Je !== ue.current;
    P(!0), await e.guard(f("export.openButton"), async () => {
      if (!Ue())
        try {
          const Te = Le ? { path: "", ...Rn, bytes: 0 } : await Wb(A, ht, ze, Gt), Ye = Te.files && Te.files.length > 1 ? Te.files : null, Lt = Ye ? Ye.length : G && Te.pages !== void 0 ? Te.pages : null;
          if (Lt !== null ? e.say(Ke("export.exportedCount", Lt, { format: Q })) : Le || e.say(f("export.exported", { width: ge(Te.width), height: ge(Te.height), format: Q })), Ue()) return;
          let sn, nr = Ve.filename;
          if (Ye) {
            const or = [];
            for (const vc of Ye) {
              const ua = vc.path.slice(vc.path.lastIndexOf("/") + 1), fu = ua.lastIndexOf(".");
              if (or.push({ name: ua, data: await Wa(Ua(A, ua.slice(0, fu), ua.slice(fu + 1)), vc) }), Ue()) return;
            }
            sn = await XS(or), nr = `${ht}.zip`;
          } else
            sn = Le ? await yi(Ve.url) : await Wa(Ve.url, Te);
          if (Ue()) return;
          se.current = URL.createObjectURL(sn), ne({ url: se.current, filename: nr }), V(NS(Te.warnings).map((or) => (
            // Only a page set has pages of more than one project.
            U || or.project !== A ? or : { ...or, project: null }
          )));
          const gc = QS(Le || Ye ? sn.size : Te.bytes);
          E(Ye ? Ke("export.readyFiles", Ye.length, { format: Q, size: gc }) : Lt !== null ? Ke("export.readyCount", Lt, { format: Q, size: gc }) : `${ge(Te.width)} × ${ge(Te.height)} ${f("export.ready", { format: Q, size: gc })}`), Le && e.say(f("export.exported", { width: ge(Te.width), height: ge(Te.height), format: Q }));
        } catch (Te) {
          throw Ue() || (_({ code: Te instanceof Ge ? Te.code : "unexpected", text: df(Te) }), Te instanceof Ge && (Te.code === "pageListChanged" || Te.code === "noSuchPage") && await yn(A, g, x)), Te;
        }
    }), Ue() || P(!1);
  }
  const Po = U && te ? te.count : Y?.length ?? 1, tr = I ? Po > 1 ? f("export.renderingPages", { count: ge(Po) }) : f("export.renderingSize", (() => {
    const W = oe ? ba(oe, xt(he.longEdge)) : { width: 0, height: 0 };
    return { width: ge(W.width), height: ge(W.height) };
  })()) : M ?? no(), To = ee && ve ? [
    { id: "this", icon: "ph-file", label: f("export.pagesCurrent", { page: ge(ve.pages.find((W) => W.id === g)?.number ?? 1) }) },
    { id: "selected", icon: "ph-check-square", label: f("export.pagesSelected") },
    { id: "all", icon: "ph-files", label: Ke("export.pagesAll", ve.pages.length) }
  ] : [{ id: "this", icon: "ph-file", label: f("export.pagesThis") }];
  G && te && To.push({ id: "set", icon: "ph-stack", label: f("export.pagesSet", { count: ge(te.count), set: te.set }) });
  const Tn = () => {
    fe.current += 1, H(!1), tt();
  };
  return /* @__PURE__ */ i.jsx(pt, { id: "export-dialog", "data-state": z ? "open" : "closed", opened: z, onClose: Tn, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, children: /* @__PURE__ */ i.jsx("div", { className: "export-mantine-root", children: /* @__PURE__ */ i.jsx("form", { id: "export-form", onSubmit: (W) => {
    Kt(W);
  }, children: /* @__PURE__ */ i.jsxs(pe, { gap: "sm", children: [
    /* @__PURE__ */ i.jsxs(je, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: f("export.eyebrow") }),
        /* @__PURE__ */ i.jsx(J, { component: "h2", fw: 700, size: "lg", children: f("export.title") })
      ] }),
      /* @__PURE__ */ i.jsx(re, { type: "button", variant: "subtle", "aria-label": f("common.close"), onClick: Tn, children: "×" })
    ] }),
    /* @__PURE__ */ i.jsxs(pe, { gap: "xs", children: [
      /* @__PURE__ */ i.jsxs(je, { gap: "xs", role: "group", "aria-label": f("export.presets"), id: "export-presets", children: [
        /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: f("export.presets") }),
        [
          ["png", "original", f("export.original")],
          ["jpeg", "2k", "2K"],
          ["png", "4k", "4K"],
          ["pdf", "original", f("export.original")]
        ].map(([W, xe, ze]) => /* @__PURE__ */ i.jsxs(
          re,
          {
            "data-preset": W + "-" + xe,
            type: "button",
            size: "compact-xs",
            disabled: I,
            variant: "light",
            onClick: () => {
              at(W), s(xe), c(ma), d(!1), u === "set" && p("auto"), O(La), $($a), tt();
            },
            children: [
              ns(W),
              " · ",
              ze
            ]
          },
          W + xe
        ))
      ] }),
      /* @__PURE__ */ i.jsx(J, { fw: 600, children: f("export.format") }),
      /* @__PURE__ */ i.jsx(zn, { id: "export-formats", role: "radiogroup", "aria-label": f("export.format"), cols: { base: 2, xs: 3, md: 5 }, spacing: "xs", onKeyDown: os, children: ag.map((W) => /* @__PURE__ */ i.jsx(Yt, { component: "button", type: "button", "data-format": W.id, role: "radio", "aria-checked": n === W.id, withBorder: !0, p: "xs", style: ts(n === W.id), onClick: () => at(W.id), children: /* @__PURE__ */ i.jsxs(pe, { gap: 4, children: [
        /* @__PURE__ */ i.jsxs(je, { gap: "xs", children: [
          /* @__PURE__ */ i.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ i.jsx("b", { children: W.label })
        ] }),
        /* @__PURE__ */ i.jsx(J, { size: "xs", children: f(W.detail) })
      ] }) }, W.id)) })
    ] }),
    z && h.status === "failed" && A ? /* @__PURE__ */ i.jsx(BS, { text: h.text, retry: () => {
      tt(), yn(A, g ?? Ne?.id ?? null, x);
    } }) : null,
    z && A && To.length > 1 ? /* @__PURE__ */ i.jsx(
      VS,
      {
        project: A,
        pages: ve?.pages ?? [],
        options: To,
        scope: ee || K === "set" ? K : "this",
        selected: x,
        range: C,
        problem: _e,
        choiceStyle: ts,
        onKeyDown: os,
        onScope: It,
        onToggle: At,
        onRange: to
      }
    ) : null,
    n === "pdf" ? /* @__PURE__ */ i.jsxs(pe, { gap: "xs", children: [
      /* @__PURE__ */ i.jsx(J, { fw: 600, children: f("export.pdfMode") }),
      /* @__PURE__ */ i.jsx(zn, { id: "export-pdf-mode", role: "radiogroup", "aria-label": f("export.pdfMode"), cols: 2, spacing: "xs", onKeyDown: os, children: jS.map((W) => /* @__PURE__ */ i.jsx(Yt, { component: "button", type: "button", "data-pdf-mode": W.id, role: "radio", "aria-checked": L === W.id, withBorder: !0, p: "xs", style: ts(L === W.id), onClick: () => {
        tt(), O(W.id);
      }, children: /* @__PURE__ */ i.jsxs(pe, { gap: 4, children: [
        /* @__PURE__ */ i.jsxs(je, { gap: "xs", children: [
          /* @__PURE__ */ i.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ i.jsx("b", { children: f(W.label) })
        ] }),
        /* @__PURE__ */ i.jsx(J, { size: "xs", children: f(W.detail) })
      ] }) }, W.id)) })
    ] }) : null,
    n === "pdf" ? /* @__PURE__ */ i.jsxs(pe, { gap: "xs", children: [
      /* @__PURE__ */ i.jsx(J, { fw: 600, children: f("export.pageSize") }),
      /* @__PURE__ */ i.jsx(zn, { id: "export-page-size", role: "radiogroup", "aria-label": f("export.pageSize"), cols: { base: 2, xs: 4 }, spacing: "xs", onKeyDown: os, children: SS.map((W) => {
        const xe = Pe ? Mc(Pe, W.id) : null;
        return /* @__PURE__ */ i.jsx(Yt, { component: "button", type: "button", "data-page-size": W.id, role: "radio", "aria-checked": T === W.id, withBorder: !0, p: "xs", style: ts(T === W.id), onClick: () => {
          tt(), $(W.id);
        }, children: /* @__PURE__ */ i.jsxs(pe, { gap: 4, children: [
          /* @__PURE__ */ i.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
            /* @__PURE__ */ i.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ i.jsx("b", { children: f(W.label) })
          ] }),
          /* @__PURE__ */ i.jsx(J, { size: "xs", children: xe ? f("export.pageSizeMm", { width: kt(xe.pageWidthMm), height: kt(xe.pageHeightMm) }) : "" })
        ] }) }, W.id);
      }) }),
      st && oe ? /* @__PURE__ */ i.jsx(
        tk,
        {
          layout: st,
          page: oe,
          note: De && Y ? f("export.pagesMixed", { page: ge(Y[0].number) }) : null
        }
      ) : null
    ] }) : null,
    /* @__PURE__ */ i.jsxs(pe, { id: "export-resolution-row", "aria-disabled": ce, gap: "xs", children: [
      /* @__PURE__ */ i.jsx(J, { fw: 600, children: f("export.resolution") }),
      /* @__PURE__ */ i.jsx(je, { id: "export-options", role: "radiogroup", "aria-label": f("export.resolution"), "aria-disabled": ce, grow: !0, onKeyDown: os, children: Ic.map((W) => {
        const xe = oe ? ba(oe, af(Y?.length ? Y : [oe], W.longEdge)) : null;
        return /* @__PURE__ */ i.jsx(Yt, { component: "button", type: "button", "data-resolution": W.id, disabled: ce, role: "radio", "aria-checked": r === W.id && !ce, withBorder: !0, p: "xs", style: ts(r === W.id && !ce, ce), onClick: () => {
          s(W.id), tt();
        }, children: /* @__PURE__ */ i.jsxs(pe, { gap: 4, children: [
          /* @__PURE__ */ i.jsxs(je, { gap: "xs", children: [
            /* @__PURE__ */ i.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ i.jsx("b", { children: W.id === "original" ? f("export.original") : W.id === "8k" ? f("export.resolution8k") : W.label })
          ] }),
          /* @__PURE__ */ i.jsx(J, { size: "sm", children: xe ? `${ge(xe.width)} × ${ge(xe.height)}` : f(W.id === "original" ? "export.documentSize" : `export.longEdge${W.id}`) })
        ] }) }, W.id);
      }) })
    ] }),
    n === "jpeg" ? /* @__PURE__ */ i.jsx(Pr, { id: "export-quality", label: f("export.quality"), description: f("export.qualityHint"), value: a, min: 1, max: 100, step: 1, clampBehavior: "strict", allowDecimal: !1, required: !0, onChange: (W) => {
      tt(), c(typeof W == "number" ? W : Number(W) || ma);
    } }) : null,
    n === "pdf" && we ? /* @__PURE__ */ i.jsx(gn, { id: "export-print", label: f("export.print"), description: f("export.printHint"), checked: l, onChange: (W) => {
      tt(), d(W.currentTarget.checked);
    } }) : null,
    /* @__PURE__ */ i.jsx(et, { id: "export-name", label: f("export.fileName"), value: R, onChange: (W) => {
      tt(), B(W.currentTarget.value);
    }, pattern: "[A-Za-z0-9_-]+", maxLength: 60, required: !0 }),
    D.length > 0 ? /* @__PURE__ */ i.jsx(Yt, { id: "export-warnings", role: "status", "aria-label": f("export.warningsLabel"), withBorder: !0, p: "sm", style: {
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
          children: ek(W)
        },
        `${W.page ?? ""}-${W.project ?? ""}-${W.layerId ?? ""}-${xe}`
      )) })
    ] }) }) : null,
    F ? /* @__PURE__ */ i.jsx(J, { id: "export-error", role: "alert", c: "red", fw: 500, "data-error-code": F.code, children: F.text }) : null,
    /* @__PURE__ */ i.jsxs("div", { className: "export-footer", children: [
      /* @__PURE__ */ i.jsx(J, { id: "export-summary", "aria-live": "polite", size: "sm", fw: 500, children: tr }),
      /* @__PURE__ */ i.jsxs(je, { justify: "flex-end", gap: "xs", children: [
        /* @__PURE__ */ i.jsxs(re, { id: "export-download", component: "a", href: X?.url ?? "#", download: X?.filename, hidden: !X, variant: "default", children: [
          /* @__PURE__ */ i.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
          " ",
          f("common.download")
        ] }),
        /* @__PURE__ */ i.jsx(re, { id: "export-cancel", type: "button", variant: "default", onClick: Tn, children: f("common.cancel") }),
        /* @__PURE__ */ i.jsxs(re, { id: "export-confirm", type: "submit", loading: I, disabled: Se, value: "default", children: [
          /* @__PURE__ */ i.jsx("i", { className: `ph ${I ? "ph-circle-notch" : "ph-export"}`, "aria-hidden": "true" }),
          " ",
          I ? f("export.rendering") : f("export.confirm", { format: ns(n) })
        ] })
      ] })
    ] })
  ] }) }) }) });
}
function ok(e) {
  const t = ZS("export-dialog-mount"), n = { current: null };
  return qe("export", t, /* @__PURE__ */ i.jsx(nk, { host: e, controller: n })), { open: () => {
    n.current ? n.current() : queueMicrotask(() => n.current?.());
  } };
}
function ff(e, t, n) {
  const o = n * Math.PI / 180, r = Math.sin(o), s = Math.cos(o);
  return { x: e * s - t * r, y: e * r + t * s };
}
function $d(e) {
  const t = e.rotation * Math.PI / 180, n = Math.abs(Math.sin(t)), o = Math.abs(Math.cos(t)), r = e.width * o + e.height * n, s = e.width * n + e.height * o, a = e.x + e.width / 2, c = e.y + e.height / 2;
  return {
    x: a - r / 2,
    y: c - s / 2,
    width: r,
    height: s
  };
}
function tc(e) {
  if (e.length === 0) return { x: 0, y: 0, width: 0, height: 0 };
  const t = e.map($d), n = Math.min(...t.map((a) => a.x)), o = Math.min(...t.map((a) => a.y)), r = Math.max(...t.map((a) => a.x + a.width)), s = Math.max(...t.map((a) => a.y + a.height));
  return { x: n, y: o, width: r - n, height: s - o };
}
function dg(e, t) {
  const n = e.width ?? 0, o = e.height ?? 0;
  if (!(n > 0) || !(o > 0)) return { width: 300, height: 200 };
  const r = Math.min(t.width / n, t.height / o, 1);
  return {
    width: Math.max(1, Math.round(n * r)),
    height: Math.max(1, Math.round(o * r))
  };
}
function ug(e, t, n, o = !1) {
  const r = n.width / (o ? t.width : Math.max(1, t.width)), s = n.height / (o ? t.height : Math.max(1, t.height)), a = n.x + (e.x + e.width / 2 - t.x) * r, c = n.y + (e.y + e.height / 2 - t.y) * s, l = o ? e.width * r : Math.max(1, e.width * r), d = o ? e.height * s : Math.max(1, e.height * s);
  return {
    x: a - l / 2,
    y: c - d / 2,
    width: l,
    height: d
  };
}
function Lc(e) {
  const t = new DataView(new ArrayBuffer(8));
  return t.setFloat64(0, e), t.setBigUint64(0, t.getBigUint64(0) + 1n), t.getFloat64(0);
}
function rk(e, t, n, o, r, s, a = [e]) {
  if (![e.x, e.y, e.width, e.height, t, o, r].every(Number.isFinite)) return null;
  const c = n.includes("e") ? 1 : n.includes("w") ? -1 : 0, l = n.includes("s") ? 1 : n.includes("n") ? -1 : 0, d = ff(o, r, -t), u = c * d.x * (s.centre ? 2 : 1), p = l * d.y * (s.centre ? 2 : 1);
  if (u === 0 && p === 0) return { ...e };
  if (!(e.width > 0 && e.height > 0) || a.length === 0 || a.some((T) => !Number.isFinite(T.width) || !Number.isFinite(T.height) || T.width <= 0 || T.height <= 0)) return null;
  const h = 1 + u / e.width, v = 1 + p / e.height;
  if (![h, v].every(Number.isFinite)) return null;
  const g = Math.max(...a.map((T) => Math.min(1, T.width) / T.width)), y = Math.max(...a.map((T) => Math.min(1, T.height) / T.height));
  let x, w;
  if (s.ratio) {
    const T = c && l ? Math.abs(h - 1) >= Math.abs(v - 1) ? h : v : c ? h : v;
    x = w = Math.max(T, g, y);
  } else
    x = c ? Math.max(h, g) : 1, w = l ? Math.max(v, y) : 1;
  for (let T = 0; T < 4; T += 1) {
    const $ = a.some((B) => B.width * x < Math.min(1, B.width)), R = a.some((B) => B.height * w < Math.min(1, B.height));
    if (!$ && !R) break;
    s.ratio ? x = w = Lc(x) : ($ && (x = Lc(x)), R && (w = Lc(w)));
  }
  if (x === 1 && w === 1) return { ...e };
  const C = e.width * x, j = e.height * w, k = ff(
    s.centre ? 0 : c * (C - e.width) / 2,
    s.centre ? 0 : l * (j - e.height) / 2,
    t
  ), N = {
    x: e.x + e.width / 2 + k.x - C / 2,
    y: e.y + e.height / 2 + k.y - j / 2,
    width: C,
    height: j
  };
  if (t === 0 && (N.x = s.centre || c === 0 ? e.x + (e.width - C) / 2 : c > 0 ? e.x : e.x + e.width - C, N.y = s.centre || l === 0 ? e.y + (e.height - j) / 2 : l > 0 ? e.y : e.y + e.height - j), !Object.values(N).every(Number.isFinite) || C <= 0 || j <= 0) return null;
  const L = N.width / e.width, O = N.height / e.height;
  return a.some((T) => {
    const $ = T.width * L, R = T.height * O;
    return !Number.isFinite($) || !Number.isFinite(R) || $ < Math.min(1, T.width) || R < Math.min(1, T.height);
  }) ? null : N;
}
function sk(e, t) {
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
function ak(e, t, n) {
  const o = (e.transform.rotation ?? 0) * Math.PI / 180, r = Math.cos(o), s = Math.sin(o), a = e.transform.flipHorizontal ? -1 : 1, c = e.transform.flipVertical ? -1 : 1, l = (n.width - t.width) / 2, d = (n.height - t.height) / 2, u = n.x - t.x, p = n.y - t.y;
  if (e.type === "text" || e.type === "group") {
    const k = r * a * l - s * c * d, N = s * a * l + r * c * d, L = e.type === "group" && (a < 0 || c < 0), O = [1, 0, 0, 1, u + (L ? 0 : l) - k, p + (L ? 0 : d) - N];
    return O.every(Number.isFinite) ? O : null;
  }
  const h = n.width / t.width, v = n.height / t.height, g = r * r * h + s * s * v, y = r * s * (h - v), x = s * s * h + r * r * v, w = t.x + t.width / 2, C = t.y + t.height / 2, j = [g, y, y, x, n.x + n.width / 2 - g * w - y * C, n.y + n.height / 2 - y * w - x * C];
  return j.every(Number.isFinite) ? j : null;
}
class fg {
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
function ik(e, t, n, o) {
  let r = null;
  const s = (a) => a === e || a === t || a instanceof Element && a.matches(".page-name");
  return e.addEventListener("pointerdown", (a) => {
    if (r) {
      r();
      return;
    }
    if (!s(a.target) || a.button !== 0 || !a.isPrimary || !n()) return;
    a.preventDefault();
    const c = a.target === t, l = t.getBoundingClientRect(), d = { x: a.clientX, y: a.clientY }, u = new AbortController(), p = { signal: u.signal };
    let h;
    const v = () => {
      u.abort(), h?.remove(), r = null;
    };
    r = v;
    const g = (x) => Math.hypot(x.clientX - d.x, x.clientY - d.y) > 3, y = (x) => {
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
      const w = y(x);
      h.style.left = `${100 * (w.left - l.left) / l.width}%`, h.style.top = `${100 * (w.top - l.top) / l.height}%`, h.style.width = `${100 * (w.right - w.left) / l.width}%`, h.style.height = `${100 * (w.bottom - w.top) / l.height}%`;
    }, p), window.addEventListener("pointerup", (x) => {
      if (x.pointerId !== a.pointerId || (v(), x.button !== 0 || !n())) return;
      if (!h && !g(x)) {
        s(document.elementFromPoint(x.clientX, x.clientY)) && o([], !1);
        return;
      }
      if (!c) return;
      const w = y(x), C = [...t.querySelectorAll(".layer-hitbox")].filter((j) => {
        const k = j.getBoundingClientRect();
        return k.right >= w.left && k.left <= w.right && k.bottom >= w.top && k.top <= w.bottom;
      }).map((j) => j.dataset.id).filter((j) => !!j);
      o(C, a.shiftKey);
    }, p), window.addEventListener("pointercancel", v, p), window.addEventListener("blur", v, p), window.addEventListener("wheel", v, { ...p, capture: !0, passive: !0 }), window.addEventListener("pointerdown", v, { ...p, capture: !0 });
  }), () => r?.();
}
const $c = ["context.duplicate", "context.lock", "context.unlock", "context.bringForward", "context.sendBackward", "context.delete"];
function ck({ commands: e, protectedLayer: t }) {
  return Ae(), /* @__PURE__ */ i.jsx("div", { role: "group", "aria-label": f("editor.selectionTools"), className: "selection-tools float-surface", children: e.map((n) => {
    const o = t && (n.key === "context.lock" || n.key === "context.unlock"), r = f(o ? "layers.protectedMark" : n.key);
    return /* @__PURE__ */ i.jsx(Jo, { label: r, openDelay: 350, withArrow: !0, children: /* @__PURE__ */ i.jsx(
      pn,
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
function lk(e, t, n) {
  let o = 0;
  const r = () => {
    o = 0;
    const c = t.querySelector(".handle-box")?.getBoundingClientRect(), l = e.firstElementChild;
    if (!c || !l) {
      e.hidden = !0;
      return;
    }
    e.hidden = !1;
    const d = t.getBoundingClientRect(), u = n(), p = d.left + u.left, h = d.left + t.clientWidth - u.right, v = d.top + u.top, g = d.top + t.clientHeight - u.bottom, { width: y, height: x } = l.getBoundingClientRect(), w = c.top - x - 46, C = c.bottom + 14, j = w >= v ? w : C;
    if (c.right <= p || c.left >= h || c.bottom <= v || c.top >= g || y > h - p || j + x > g) {
      e.hidden = !0;
      return;
    }
    const k = Math.max(p, Math.min(h - y, (c.left + c.right - y) / 2));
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
      const d = c.filter((u) => u.kind === "item" && $c.includes(u.key));
      d.sort((u, p) => $c.indexOf(u.key) - $c.indexOf(p.key)), a = qe("selection-tools", e, /* @__PURE__ */ i.jsx(ck, { commands: d, protectedLayer: l })), o || (o = requestAnimationFrame(r));
    }
  };
}
const dk = 0.1, uk = 8, fk = [0.125, 0.1768, 0.25, 0.3536, 0.5, 0.7071, 1], pk = 2048, hk = 4096, mk = 32;
function ni(e) {
  return Number.isFinite(e) ? Math.min(uk, Math.max(dk, e)) : 1;
}
function pg(e, t, n = pk) {
  const o = Math.max(e.width, e.height), r = fk, s = Number.isFinite(t) && t > 0 ? Math.min(1, t) : 1;
  let a = r.find((c) => c >= s - 1e-9) ?? 1;
  if (Number.isFinite(o) && o > 0 && o * a > n) {
    const c = r.filter((l) => o * l <= n);
    a = c.length > 0 ? c[c.length - 1] : Math.max(1e-4, Math.floor(n / o * 1e4) / 1e4);
  }
  return a;
}
function hg(e, t) {
  return Number.isFinite(t) && t > e * 1.001;
}
function mg(e, t, n) {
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
function gg(e, t, n, o = 0, r = hk) {
  if (![e.width, e.height, t.x, t.y, t.width, t.height, n].every(Number.isFinite) || e.width <= 0 || e.height <= 0 || t.width <= 0 || t.height <= 0 || n <= 0) return null;
  let s = Math.fround(Math.min(n, mk));
  const a = Math.min(e.width, t.x + t.width) - Math.max(0, t.x), c = Math.min(e.height, t.y + t.height) - Math.max(0, t.y);
  if (a <= 0 || c <= 0) return null;
  const l = Math.max(a, c) * s;
  if (l > r - 2 && (s = Math.fround(s * ((r - 2) / l))), !(s > 0)) return null;
  const d = (y, x, w) => {
    const C = Math.floor(w * s + 1e-9);
    if (C < 1) return null;
    const j = Math.min(C, Math.max(0, Math.floor(y * s + 1e-9))), k = Math.min(C, Math.max(0, Math.ceil((y + x) * s - 1e-9)));
    if (k <= j) return null;
    const N = Math.max(0, Math.floor((r - (k - j)) / 2)), L = Math.max(0, Math.min(Math.round(o), N));
    return { from: Math.max(0, j - L), to: Math.min(C, k + L) };
  }, u = d(t.x, t.width, e.width), p = d(t.y, t.height, e.height);
  if (!u || !p) return null;
  const h = (y, x, w) => {
    const C = y / s;
    let j = (x - y) / s;
    for (let k = 0; k < 8 && C + j > w; k += 1) j *= 1 - 2 ** -52;
    return C + j > w && (j = Math.max(0, w - C) * (1 - 2 ** -40)), { start: C, length: j };
  }, v = h(u.from, u.to, e.width), g = h(p.from, p.to, e.height);
  return v.length <= 0 || g.length <= 0 ? null : {
    x: v.start,
    y: g.start,
    w: v.length,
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
function vg(e, t, n, o = 0) {
  const r = Math.max(0, t.x), s = Math.max(0, t.y), a = Math.min(n.width, t.x + t.width), c = Math.min(n.height, t.y + t.height);
  return e.x <= r + o && e.y <= s + o && e.x + e.w >= a - o && e.y + e.h >= c - o;
}
function Dd(e, t) {
  const n = e.width >= e.height, o = n ? e.width : e.height, r = Math.max(1, Math.round(o * t)), s = r / o;
  return {
    width: n ? r : e.width * s,
    height: n ? e.height * s : r,
    scale: s
  };
}
function bg(e, t, n, o) {
  const r = Number.isFinite(o) && o > 0 ? o : 1, s = (d) => Math.floor(d * r + 1e-6) / r, a = (d, u, p, h) => {
    const v = Math.max(0, u - p - h), g = Math.max(0, v - Math.max(0, Math.min(n, v / 2))), y = d + p;
    return { before: Math.max(0, s(y + g) - y), after: s(g) };
  }, c = a(e.left, e.width, t.left, t.right), l = a(e.top, e.height, t.top, t.bottom);
  return { left: c.before, right: c.after, top: l.before, bottom: l.after };
}
function gk(e, t, n, o) {
  const r = (s, a, c, l, d) => {
    const u = s + l;
    return { min: Math.min(u, s + a - d - c), max: u };
  };
  return {
    left: r(e.left, e.width, t.width, n.left + o.left, n.right + o.right),
    top: r(e.top, e.height, t.height, n.top + o.top, n.bottom + o.bottom)
  };
}
function vk(e) {
  if (typeof e != "string") return !1;
  const t = /^v?(\d+)\.(\d+)\.(\d+)(?![\d.])/.exec(e.trim());
  if (!t) return !1;
  const [n, o, r] = [Number(t[1]), Number(t[2]), Number(t[3])];
  return n !== 1 ? n > 1 : o !== 16 ? o > 16 : r >= 1;
}
function bk(e) {
  const t = [137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82];
  if (e.length < 24 || t.some((o, r) => e[r] !== o)) return null;
  const n = (o) => (e[o] << 24 | e[o + 1] << 16 | e[o + 2] << 8 | e[o + 3]) >>> 0;
  return { width: n(16), height: n(20) };
}
function pf(e, t) {
  return Math.abs(e.width - t.width) <= 1 && Math.abs(e.height - t.height) <= 1;
}
const yk = "Aa Bb 0123", ar = /* @__PURE__ */ new Map(), cl = /* @__PURE__ */ new WeakMap(), ll = /* @__PURE__ */ new WeakSet();
function xk(e) {
  let t = ar.get(e);
  if (!t && (t = yi(e).catch((n) => {
    throw ar.delete(e), n;
  }), ar.set(e, t), ar.size > 64)) {
    const n = ar.keys().next().value;
    n && ar.delete(n);
  }
  return t;
}
function dl(e) {
  for (const t of e.querySelectorAll("img[data-font-specimen]")) {
    const n = cl.get(t);
    n && URL.revokeObjectURL(n), cl.delete(t), ll.add(t), t.removeAttribute("src");
  }
}
function wk(e, t, n) {
  const o = window.document.createElement("span");
  o.className = "font-specimen";
  const r = window.document.createElement("img");
  r.className = "font-specimen-image", r.dataset.fontSpecimen = "", r.alt = "", r.setAttribute("aria-hidden", "true");
  const s = window.document.createElement("span");
  s.className = "font-specimen-status", s.hidden = !0, o.append(r, s), e.append(o), xk(t).then((a) => {
    if (!r.isConnected || ll.has(r)) return;
    const c = URL.createObjectURL(a);
    cl.set(r, c), r.src = c, s.hidden = !0;
  }).catch(() => {
    !r.isConnected || ll.has(r) || (s.textContent = f(n), s.hidden = !1);
  });
}
function jk(e) {
  return e.find((t) => t.weight === 400 && t.style === "normal") ?? e.find((t) => t.style === "normal") ?? e[0] ?? null;
}
function yg(e, t, n = yk) {
  wk(e, Yc(t, n), "fonts.previewUnavailable");
}
function xg(e, t) {
  return t.filter((n) => n.family === e).sort((n, o) => n.weight - o.weight);
}
let Sk = 0;
function kk({ host: e, value: t, disabled: n, label: o, onCommit: r }) {
  const s = m.useMemo(() => ({ initialFamily: t, initialDisabled: n }), []);
  return m.useEffect(() => {
    s.setFamily?.(t), s.setDisabled?.(n);
  }, [s, t, n]), s.label = o, /* @__PURE__ */ i.jsx("span", { className: "font-selector", children: /* @__PURE__ */ i.jsx(wg, { host: e, actions: s, onCommit: r }) });
}
let Ck = 0;
function Ek(e, t) {
  const n = e.trim().toLowerCase();
  return n ? t.families.find((o) => o.toLowerCase() === n) ?? null : null;
}
function Nk({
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
      return t && yg(c, t), () => dl(c);
  }, [t]), /* @__PURE__ */ i.jsx("li", { ref: a, id: r, "data-family": e, className: n ? "active" : void 0, "aria-selected": o, onMouseDown: s, children: /* @__PURE__ */ i.jsxs(Me.Option, { value: e, active: n, selected: o, children: [
    /* @__PURE__ */ i.jsx("span", { className: "font-selector-family", children: e }),
    /* @__PURE__ */ i.jsx(J, { component: "span", size: "xs", c: "dimmed", className: "font-selector-faces", children: t ? `${t.style === "italic" ? f("fonts.styleItalic") : f("fonts.styleNormal")} ${ge(t.weight)}` : f("fonts.facesUnknown") }),
    !t && /* @__PURE__ */ i.jsx("span", { className: "font-specimen-status", children: f("fonts.previewUnavailable") })
  ] }) });
}
function wg({
  host: e,
  onCommit: t,
  actions: n
}) {
  Ae();
  const [o, r] = m.useState(n.initialFamily), [s, a] = m.useState(!1), [c, l] = m.useState(n.initialDisabled), [d, u] = m.useState(-1), p = m.useRef(null), h = m.useRef(""), v = m.useMemo(() => `font-selector-options-${++Ck}`, []), g = vd({
    loop: !0,
    onDropdownClose: () => u(-1)
  }), y = e.store(), x = o.trim().toLowerCase(), w = x ? y.families.filter((T) => T.toLowerCase().includes(x)) : y.families, C = m.useCallback(() => {
    g.closeDropdown(), u(-1);
  }, [g]), j = m.useCallback((T) => {
    h.current = T, r(T), a(!1), C(), p.current?.blur(), t(T);
  }, [C, t]), k = m.useCallback(() => {
    C();
    const T = p.current?.value.trim() ?? "";
    if (!T || T.toLowerCase() === h.current.toLowerCase()) return;
    const $ = Ek(T, e.store());
    if (!$) {
      a(!0);
      return;
    }
    h.current = $, r($), a(!1), t($);
  }, [C, e, t]), N = m.useCallback(() => {
    r(p.current?.value ?? ""), a(!1), u(-1), g.openDropdown();
  }, [g]), L = m.useCallback((T) => {
    p.current = T, T && (T.onfocus = () => On.flushSync(() => N()), T.onblur = k, T.oninput = () => {
      On.flushSync(() => {
        r(T.value), a(!1), u(-1), g.openDropdown();
      });
    }, T.onkeydown = ($) => On.flushSync(() => O($)));
  }, [n, k, N, O]);
  n.setFamily = (T) => {
    h.current = T, r(T), a(!1);
  }, n.setDisabled = (T) => {
    l(T), T && C();
  };
  function O(T) {
    if (T.key === "ArrowDown" || T.key === "ArrowUp") {
      T.preventDefault(), g.dropdownOpened || g.openDropdown(), w.length && u(($) => {
        const R = T.key === "ArrowDown" ? 1 : -1;
        return ($ + R + w.length) % w.length;
      });
      return;
    }
    if (T.key === "Enter" && g.dropdownOpened && d >= 0) {
      const $ = w[d];
      $ && (T.preventDefault(), j($));
      return;
    }
    T.key === "Escape" && g.dropdownOpened && (T.preventDefault(), T.stopPropagation(), C());
  }
  return m.useLayoutEffect(() => {
    d < 0 || document.getElementById(`${v}-${d}`)?.scrollIntoView({ block: "nearest" });
  }, [d, v]), /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsxs(
      Me,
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
          /* @__PURE__ */ i.jsx(Me.Target, { withKeyboardNavigation: !1, withAriaAttributes: !1, children: /* @__PURE__ */ i.jsx(
            et,
            {
              ref: L,
              value: o,
              autoComplete: "off",
              disabled: c,
              role: "combobox",
              "aria-autocomplete": "list",
              "aria-label": n.label ?? f("editor.fontFamily"),
              "aria-expanded": g.dropdownOpened,
              "aria-controls": v,
              "aria-activedescendant": d >= 0 ? `${v}-${d}` : void 0,
              onChange: (T) => {
                r(T.currentTarget.value), a(!1), u(-1), g.openDropdown();
              }
            }
          ) }),
          /* @__PURE__ */ i.jsxs(
            Me.Dropdown,
            {
              className: "font-selector-list",
              hidden: !g.dropdownOpened,
              "aria-labelledby": `${v}-heading`,
              children: [
                /* @__PURE__ */ i.jsx(J, { component: "p", size: "xs", fw: 700, c: "dimmed", id: `${v}-heading`, className: "font-selector-heading", "data-i18n": "fonts.selectorHeading", children: f("fonts.selectorHeading") }),
                /* @__PURE__ */ i.jsxs(Me.Options, { id: v, role: "listbox", children: [
                  w.map((T, $) => {
                    const R = xg(T, y.faces);
                    return /* @__PURE__ */ i.jsx(
                      Nk,
                      {
                        id: `${v}-${$}`,
                        family: T,
                        face: jk(R),
                        active: $ === d,
                        selected: $ === d,
                        onMouseDown: (B) => {
                          B.preventDefault(), j(T);
                        }
                      },
                      T
                    );
                  }),
                  w.length === 0 && /* @__PURE__ */ i.jsx(Me.Empty, { className: "font-selector-none", children: /* @__PURE__ */ i.jsx(J, { component: "span", size: "xs", c: "dimmed", "data-i18n": "fonts.noFamilyMatches", children: f("fonts.noFamilyMatches") }) })
                ] })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ i.jsx(J, { component: "p", size: "xs", c: "dimmed", className: "font-selector-message", "data-i18n": "fonts.notInstalled", hidden: !s, children: f("fonts.notInstalled") })
  ] });
}
function Pk(e, t) {
  const n = window.document.createElement("span");
  n.className = "font-selector";
  const o = {
    initialFamily: "",
    initialDisabled: !1
  }, r = qe(
    `font-selector-${++Sk}`,
    n,
    /* @__PURE__ */ i.jsx(wg, { host: e, onCommit: t, actions: o })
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
const hf = "Aa Bb 0123";
function rs(e) {
  if (e.length <= 1) return e[0] ?? "";
  const t = vo();
  return new Intl.ListFormat(t === "pseudo" ? "en" : t, {
    style: "long",
    type: "conjunction"
  }).format(e);
}
function mf(e) {
  const t = e / 1048576;
  return t >= 10 ? `${ge(Math.round(t))} MB` : `${ge(Math.max(0.1, Math.round(t * 10) / 10))} MB`;
}
const ir = /* @__PURE__ */ new Map();
function Tk(e) {
  let t = ir.get(e);
  if (!t && (t = yi(e).catch((n) => {
    throw ir.delete(e), n;
  }), ir.set(e, t), ir.size > 64)) {
    const n = ir.keys().next().value;
    n && ir.delete(n);
  }
  return t;
}
function gf({
  url: e,
  unavailable: t,
  generation: n
}) {
  const [o, r] = m.useState(""), [s, a] = m.useState(!1);
  return m.useEffect(() => {
    let c = !0, l = "";
    return r(""), a(!1), Tk(e).then((d) => {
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
    /* @__PURE__ */ i.jsx("span", { className: "font-specimen-status", hidden: !s, children: f(t) })
  ] });
}
function Rk({ host: e, controller: t }) {
  const [n, o] = m.useState([]), [r, s] = m.useState([]), [a, c] = m.useState(hf), [l, d] = m.useState(hf), [u, p] = m.useState([]), [h, v] = m.useState(null), [g, y] = m.useState(null), [x, w] = m.useState(!1), [C, j] = m.useState(""), [k, N] = m.useState(!1), [L, O] = m.useState(0), [T, $] = m.useState(null), R = Ae(), [B, F] = m.useState(!1), _ = m.useRef(n), D = m.useRef(null), V = m.useRef(null), M = m.useRef(void 0);
  _.current = n;
  const E = m.useCallback((G, ce) => {
    _.current = G, o(G), s(ce), e.fontsChanged({ families: G, faces: ce });
  }, [e]), I = m.useCallback(async () => {
    const G = await Kb();
    E([...G.families], [...G.faces]);
  }, [E]);
  m.useLayoutEffect(() => (t.reload = I, t.focusInstall = () => D.current?.focus(), t.hasFamilies = () => _.current.length > 0, t.setVisible = F, () => {
    window.clearTimeout(M.current), t.reload = async () => {
    }, t.focusInstall = () => {
    }, t.hasFamilies = () => !1, t.setVisible = () => {
    };
  }), [t, I]);
  const P = m.useRef(null), z = m.useCallback(() => (P.current ??= yp().then((G) => (v(G), G)).catch((G) => {
    throw P.current = null, G;
  }), P.current), []);
  m.useEffect(() => {
    z().catch(() => v(null));
  }, [z]);
  const H = m.useCallback(async () => {
    try {
      const G = await z(), ce = G.packs.default ?? [], he = G.families.filter((ve) => ce.includes(ve.family)).reduce((ve, ee) => ve + ee.bytes, 0);
      j(ce.length ? f("fonts.defaultPackDescription", { names: rs(ce), bytes: mf(he) }) : f("fonts.noDefaultPack")), N(!1);
    } catch (G) {
      j(G instanceof Ge ? f("fonts.packDescribeErrorCode", { error: G.message, code: G.code }) : f("fonts.packDescribeError")), N(!0);
    }
  }, [z]);
  m.useEffect(() => {
    n.length || H();
  }, [n.length, H, R]), m.useEffect(() => {
    if (!B || g) return;
    let G = !0;
    return Gb().then((ce) => {
      G && y(ce);
    }).catch(() => {
      G && y({});
    }), () => {
      G = !1;
    };
  }, [B, g]);
  const A = m.useCallback(async () => {
    e.project() && await e.refresh();
  }, [e]), q = m.useCallback(async () => {
    await e.guard(f("fonts.installFonts"), async () => {
      w(!0), e.say(f("fonts.downloadingDefault"));
      try {
        const G = await gu("default");
        await I(), await A(), e.say(f("fonts.installedFamilies", { names: rs(G.families) }));
      } finally {
        w(!1);
      }
    });
  }, [e, A, I]), X = x || h !== null && (h.packs.default ?? []).length === 0;
  if (m.useEffect(() => {
    Yb({
      description: C,
      error: k,
      disabled: X,
      installing: x,
      install: q
    });
  }, [C, k, X, x, q]), !B) return null;
  const ne = (G) => {
    e.guard(f("fonts.installNamedPack", { pack: G }), async () => {
      try {
        await gu(G), await I(), await A(), e.say(f("fonts.installedNamedPack", { pack: G }));
      } finally {
        O((ce) => ce + 1);
      }
    });
  }, se = (G) => {
    const ce = [...G ?? []];
    V.current && (V.current.value = ""), ce.length && e.guard(f("fonts.importFont"), async () => {
      p([]);
      let he = 0;
      const ve = [];
      for (const K of ce)
        try {
          const U = await Jb(K);
          he += 1;
          const Y = [...new Set(U.imported.map((oe) => oe.family))];
          ve.push(Y.length ? `${K.name} → ${rs(Y)}` : f("fonts.importedFile", { file: K.name }));
        } catch (U) {
          ve.push(U instanceof Ge ? `${K.name}: ${U.message} (${U.code})` : `${K.name}: ${String(U)}`);
        }
      p(ve), await I(), he && await A();
      const ee = ce.length - he;
      he ? e.say(Ke("fonts.importResult", he, {
        refused: ee ? Ke("fonts.refusedCount", ee) : ""
      })) : e.say(f("fonts.noneImported", { refused: Ke("fonts.refusedCount", ee) }), "error");
    });
  }, ue = (G) => {
    window.confirm(f("fonts.confirmRemove", { family: G })) && e.guard(f("fonts.removeAction", { family: G }), async () => {
      p([]);
      const ce = await Xb(G);
      p([Ke("fonts.removedFiles", ce.removed, { family: G })]), await I(), await A(), e.say(f("fonts.removedFromStore", { family: G }));
    });
  }, fe = (G) => {
    d(G), window.clearTimeout(M.current), M.current = window.setTimeout(() => {
      const ce = G.trim();
      !ce || [...ce].some((he) => /[\u0000-\u001f\u007f]/u.test(he)) || c(ce);
    }, 180);
  }, Ne = h ? ["text", "display", "mono", ...Object.keys(h.packs).filter((G) => !["default", "text", "display", "mono"].includes(G)).sort()] : [], te = n.length === 0;
  return /* @__PURE__ */ i.jsxs(pe, { gap: "md", "data-testid": "font-manager", children: [
    /* @__PURE__ */ i.jsx(ae, { id: "font-empty", "data-testid": "font-empty", hidden: !te, children: /* @__PURE__ */ i.jsxs(pe, { gap: "sm", children: [
      /* @__PURE__ */ i.jsx(J, { component: "p", size: "sm", children: f("fonts.noneInstalled") }),
      /* @__PURE__ */ i.jsx(J, { component: "p", className: "font-install-copy", size: "sm", c: "dimmed", children: f("fonts.defaultPackCopy") }),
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
            /* @__PURE__ */ i.jsx("span", { id: "install-default-label", children: x ? f("fonts.installingDefault") : f("fonts.installDefaultPack") }),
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
        label: f("fonts.customSample"),
        "aria-label": f("fonts.customSample"),
        value: l,
        maxLength: 64,
        hidden: te,
        onChange: (G) => fe(G.currentTarget.value)
      }
    ),
    /* @__PURE__ */ i.jsx("ul", { id: "font-list", "data-testid": "font-list", className: "font-list", hidden: te, children: n.map((G) => {
      const ce = r.filter((ee) => ee.family === G), he = ce.map(
        (ee) => `${ee.style === "italic" ? f("fonts.styleItalic") : f("fonts.styleNormal")} ${ge(ee.weight)}`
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
              "aria-label": f("fonts.removeFamily", { family: G }),
              onClick: () => ue(G),
              children: f("fonts.removeButton")
            }
          )
        ] }),
        ve ? /* @__PURE__ */ i.jsx(
          gf,
          {
            url: Yc(ve, a),
            unavailable: "fonts.previewUnavailable",
            generation: L + R
          }
        ) : /* @__PURE__ */ i.jsx("span", { className: "font-specimen-status", children: f("fonts.previewUnavailable") })
      ] }, G);
    }) }),
    /* @__PURE__ */ i.jsx(
      $e,
      {
        id: "font-pack-section",
        "data-testid": "font-pack-section",
        className: "font-pack-section",
        hidden: Ne.length === 0,
        value: T,
        onChange: $,
        keepMounted: !0,
        keepMountedMode: "display-none",
        children: /* @__PURE__ */ i.jsxs($e.Item, { value: "packs", children: [
          /* @__PURE__ */ i.jsx($e.Control, { children: f("fonts.morePacks") }),
          /* @__PURE__ */ i.jsx($e.Panel, { children: /* @__PURE__ */ i.jsx(pe, { id: "font-pack-options", "data-testid": "font-pack-options", className: "font-pack-options", gap: "sm", children: Ne.map((G) => {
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
                  /* @__PURE__ */ i.jsx("strong", { children: f("fonts.namedPackTitle", { pack: G }) }),
                  /* @__PURE__ */ i.jsx(J, { component: "span", size: "xs", c: "dimmed", children: he.length ? f("fonts.namedPackDownload", { names: rs(ce), bytes: mf(ve) }) : f("fonts.namedPackInstalled", { names: rs(ce) }) }),
                  /* @__PURE__ */ i.jsx(je, { gap: "xs", wrap: "wrap", className: "font-pack-samples", children: ce.map((ee) => {
                    const K = r.filter((oe) => oe.family === ee).find((oe) => oe.weight === 400 && oe.style === "normal") ?? r.find((oe) => oe.family === ee), U = g?.[ee], Y = K ? Yc(K) : U ? `/catalogue-specimens/${U.src.replace(/^\.\//u, "")}` : null;
                    return /* @__PURE__ */ i.jsxs("span", { className: "font-pack-family", children: [
                      /* @__PURE__ */ i.jsx(J, { component: "span", size: "xs", fw: 700, className: "font-pack-family-name", children: ee }),
                      Y ? /* @__PURE__ */ i.jsx(
                        gf,
                        {
                          url: Y,
                          unavailable: K ? "fonts.previewUnavailable" : "fonts.cataloguePreviewUnavailable",
                          generation: L + R
                        }
                      ) : g ? /* @__PURE__ */ i.jsx("span", { className: "font-specimen-status", children: f("fonts.cataloguePreviewUnavailable") }) : null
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
        children: f("fonts.importFile")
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
    /* @__PURE__ */ i.jsx("div", { id: "font-feedback", "data-testid": "font-feedback", className: "font-feedback", "aria-live": "polite", children: u.map((G, ce) => /* @__PURE__ */ i.jsx("p", { children: G }, `${ce}-${G}`)) })
  ] });
}
function Mk(e, t) {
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
  return qe("font-manager", t, /* @__PURE__ */ i.jsx(Rk, { host: e, controller: n })), n;
}
class Ik {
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
const jg = { size: "1080x1080", width: 1080, height: 1080, label: "common.square" }, Sg = { size: "1920x1080", width: 1920, height: 1080, label: "common.landscape" }, kg = { size: "2480x3508", width: 2480, height: 3508, label: "home.a4" }, Cg = { size: "1200x1800", width: 1200, height: 1800, label: "home.poster" }, Ak = [
  { id: "square", label: "home.instagram", preset: jg },
  { id: "slide", label: "home.slide", preset: Sg },
  { id: "a4", label: "home.a4", preset: kg },
  { id: "poster", label: "home.poster", preset: Cg },
  { id: "custom", label: "home.custom", preset: null }
], vf = [
  jg,
  Sg,
  { size: "1080x1350", width: 1080, height: 1350, label: "common.portrait" },
  { size: "1080x1920", width: 1080, height: 1920, label: "common.story" },
  kg,
  Cg
];
function Lk({
  host: e,
  controller: t
}) {
  const [n, o] = m.useState(!1), [r, s] = m.useState(""), [a, c] = m.useState(1080), [l, d] = m.useState(1080), [u, p] = m.useState("#ffffff"), [h, v] = m.useState("1080x1080"), [g, y] = m.useState(!1);
  Ae(), m.useEffect(() => (t.current = (w = vf[0]) => {
    s(""), c(w?.width ?? 1080), d(w?.height ?? 1080), p("#ffffff"), v(w?.size ?? ""), o(!0);
  }, () => {
    t.current = null;
  }), [t]);
  async function x(w) {
    w.preventDefault();
    const C = r.trim(), j = Number(a), k = Number(l);
    if (!(!C || !Number.isFinite(j) || !Number.isFinite(k)) && !(j <= 0 || k <= 0 || g)) {
      y(!0);
      try {
        await e.create(C, j, k, u) && o(!1);
      } finally {
        y(!1);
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
      title: f("dialogs.newProjectTitle"),
      centered: !0,
      size: "lg",
      children: /* @__PURE__ */ i.jsx("form", { id: "new-project-form", onSubmit: (w) => {
        x(w);
      }, children: /* @__PURE__ */ i.jsxs(pe, { gap: "md", children: [
        /* @__PURE__ */ i.jsx(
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
        /* @__PURE__ */ i.jsxs(pe, { gap: "xs", children: [
          /* @__PURE__ */ i.jsx(J, { fw: 600, children: f("canvas.label") }),
          /* @__PURE__ */ i.jsx(zn, { id: "canvas-presets", cols: { base: 2, sm: 3 }, children: vf.map((w) => /* @__PURE__ */ i.jsx(
            re,
            {
              type: "button",
              "data-size": w.size,
              variant: h === w.size ? "light" : "default",
              onClick: () => {
                c(w.width), d(w.height), v(w.size);
              },
              children: f(w.label)
            },
            w.size
          )) })
        ] }),
        /* @__PURE__ */ i.jsxs(je, { grow: !0, align: "start", children: [
          /* @__PURE__ */ i.jsx(
            Pr,
            {
              id: "new-project-width",
              label: f("common.width"),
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
            Pr,
            {
              id: "new-project-height",
              label: f("common.height"),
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
            Ks,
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
        /* @__PURE__ */ i.jsxs(je, { justify: "flex-end", children: [
          /* @__PURE__ */ i.jsx(re, { id: "new-project-cancel", type: "button", variant: "default", onClick: () => o(!1), children: f("common.cancel") }),
          /* @__PURE__ */ i.jsx(re, { id: "create-project-confirm", type: "submit", loading: g, children: f("dialogs.createProject") })
        ] })
      ] }) })
    }
  );
}
function $k(e) {
  const t = document.getElementById("new-project-dialog-mount");
  if (!t) throw new Error("missing element #new-project-dialog-mount");
  const n = { current: null };
  return qe("project-create", t, /* @__PURE__ */ i.jsx(Lk, { host: e, controller: n })), { open: (o) => n.current?.(o) };
}
function Dk({ controller: e }) {
  const [t, n] = m.useState(null), [o, r] = m.useState(!1);
  Ae();
  const [s, a] = m.useState(""), c = m.useRef(null), l = m.useRef(null), d = m.useRef(null), u = m.useCallback(() => {
    r(!1), n(null), a("");
  }, []), p = m.useCallback((v) => {
    v.preventDefault();
    const g = c.current;
    if (!g?.reportValidity()) return;
    const y = g.value.trim();
    if (!y) return;
    const x = t?.submit;
    u(), x?.(y);
  }, [u, t]), h = m.useCallback((v) => {
    n(v), a(""), r(!0);
  }, []);
  return e.open = h, /* @__PURE__ */ i.jsxs(
    pt,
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
      onEnterTransitionEnd: () => c.current?.focus(),
      ref: (v) => {
        v && Object.defineProperty(v, "open", {
          configurable: !0,
          get: () => o
        });
      },
      children: [
        /* @__PURE__ */ i.jsx(J, { component: "p", size: "xs", fw: 600, mb: "xs", style: { letterSpacing: "0.08em" }, children: f("dialogs.documentSetup") }),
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
                  label: /* @__PURE__ */ i.jsx("span", { id: "name-dialog-label", children: t ? f(t.labelKey) : f("common.name") }),
                  value: s,
                  onChange: (v) => a(v.currentTarget.value),
                  autoComplete: "off",
                  maxLength: 80,
                  required: !0,
                  autoFocus: !0
                }
              ),
              /* @__PURE__ */ i.jsxs(Do, { justify: "flex-end", gap: "sm", mt: "lg", children: [
                /* @__PURE__ */ i.jsx(re, { type: "button", variant: "default", onClick: u, children: f("common.cancel") }),
                /* @__PURE__ */ i.jsx(re, { id: "name-dialog-confirm", ref: d, type: "submit", children: t ? f(t.confirmKey) : f("common.save") })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function Ok() {
  const e = window.document.createElement("div");
  e.dataset.island = "name-prompt", window.document.body.append(e);
  const t = {};
  qe("name-prompt", e, /* @__PURE__ */ i.jsx(Dk, { controller: t }));
  const n = t.open;
  if (!n) throw new Error("Mantine name prompt failed to mount");
  return {
    request(o, r, s, a) {
      n({ titleKey: o, labelKey: r, confirmKey: s, submit: a });
    }
  };
}
const zk = {
  chart: "generated.kindChart",
  table: "generated.kindTable",
  qr: "generated.kindQr"
}, Eg = {
  bar: "generated.typeBar",
  column: "generated.typeColumn",
  line: "generated.typeLine",
  area: "generated.typeArea",
  pie: "generated.typePie",
  donut: "generated.typeDonut",
  scatter: "generated.typeScatter"
};
function bf(e) {
  return e === "qr" ? "data" : "csv";
}
function Fk({ controller: e }) {
  Ae();
  const [t, n] = m.useState(null), [o, r] = m.useState(!1), [s, a] = m.useState("chart"), [c, l] = m.useState("csv"), [d, u] = m.useState("bar"), [p, h] = m.useState(""), [v, g] = m.useState(null), [y, x] = m.useState(""), [w, C] = m.useState(""), [j, k] = m.useState(null), [N, L] = m.useState(!1), O = m.useCallback(() => {
    r(!1), n(null), k(null), L(!1);
  }, []);
  e.open = (F) => {
    n(F), a(F.kind), l(F.mode === "replace" ? "json" : bf(F.kind)), u("bar"), h(""), g(null), x(F.spec), C(""), k(null), L(!1), r(!0);
  };
  const T = async () => {
    if (c === "json") {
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
    if (c === "data") {
      if (!w) throw new Error(f("generated.dataRequired"));
      return { spec: { kind: "qr", data: w } };
    }
    if (!v) throw new Error(f("generated.fileRequired"));
    const F = await v.text();
    return s === "chart" ? { csv: { kind: "chart", chartType: d, text: F, ...p.trim() ? { title: p.trim() } : {} } } : { csv: { kind: "table", text: F } };
  }, $ = async (F) => {
    if (F.preventDefault(), !t || N) return;
    k(null);
    let _;
    try {
      _ = await T();
    } catch (D) {
      k(D instanceof Error ? D.message : String(D));
      return;
    }
    L(!0);
    try {
      await t.submit(_), O();
    } catch (D) {
      L(!1), k(D instanceof Error ? D.message : String(D));
    }
  }, R = t?.mode === "replace", B = s === "qr" ? [{ value: "data", label: f("generated.sourceData") }, { value: "json", label: f("generated.sourceJson") }] : [{ value: "csv", label: f("generated.sourceCsv") }, { value: "json", label: f("generated.sourceJson") }];
  return /* @__PURE__ */ i.jsx(
    pt,
    {
      id: "generated-dialog",
      "data-state": o ? "open" : "closed",
      opened: o,
      onClose: O,
      title: f(R ? "generated.replaceTitle" : "generated.insertTitle"),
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
      children: /* @__PURE__ */ i.jsx("form", { onSubmit: (F) => {
        $(F);
      }, children: /* @__PURE__ */ i.jsxs(pe, { gap: "sm", children: [
        R ? null : /* @__PURE__ */ i.jsx(
          wo,
          {
            id: "generated-kind",
            fullWidth: !0,
            value: s,
            onChange: (F) => {
              const _ = F;
              a(_), l(bf(_)), k(null);
            },
            data: ["chart", "table", "qr"].map((F) => ({ value: F, label: f(zk[F]) }))
          }
        ),
        R ? null : /* @__PURE__ */ i.jsx(
          wo,
          {
            id: "generated-source",
            fullWidth: !0,
            size: "xs",
            value: c,
            onChange: (F) => {
              l(F), k(null);
            },
            data: B
          }
        ),
        c === "csv" ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
          /* @__PURE__ */ i.jsx(
            _i,
            {
              id: "generated-csv",
              label: f("generated.csvFile"),
              description: f(s === "chart" ? "generated.csvChartHint" : "generated.csvTableHint"),
              accept: ".csv,text/csv",
              value: v,
              onChange: g,
              clearable: !0
            }
          ),
          s === "chart" ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsx(
              yo,
              {
                id: "generated-chart-type",
                label: f("generated.chartType"),
                value: d,
                onChange: (F) => u(F.currentTarget.value),
                data: xp.map((F) => ({ value: F, label: f(Eg[F]) }))
              }
            ),
            /* @__PURE__ */ i.jsx(
              et,
              {
                id: "generated-title",
                label: f("generated.chartTitle"),
                value: p,
                onChange: (F) => h(F.currentTarget.value),
                maxLength: 200
              }
            )
          ] }) : null
        ] }) : null,
        c === "data" ? /* @__PURE__ */ i.jsx(
          et,
          {
            id: "generated-qr-data",
            label: f("generated.qrData"),
            description: f("generated.qrDataHint"),
            value: w,
            onChange: (F) => C(F.currentTarget.value),
            autoComplete: "off"
          }
        ) : null,
        c === "json" ? /* @__PURE__ */ i.jsx(
          Ho,
          {
            id: "generated-spec",
            label: f("generated.specJson"),
            description: f("generated.specJsonHint"),
            value: y,
            onChange: (F) => x(F.currentTarget.value),
            autosize: !0,
            minRows: 8,
            maxRows: 18,
            styles: { input: { fontFamily: "var(--mantine-font-family-monospace)", fontSize: "0.8rem" } }
          }
        ) : null,
        j ? /* @__PURE__ */ i.jsx(Us, { id: "generated-error", color: "red", variant: "light", children: j }) : null,
        /* @__PURE__ */ i.jsxs(Do, { justify: "flex-end", gap: "sm", mt: "sm", children: [
          /* @__PURE__ */ i.jsx(re, { type: "button", variant: "default", onClick: O, children: f("common.cancel") }),
          /* @__PURE__ */ i.jsx(re, { id: "generated-confirm", type: "submit", loading: N, children: f(R ? "generated.replaceConfirm" : "generated.insertConfirm") })
        ] })
      ] }) })
    }
  );
}
function _k() {
  const e = window.document.createElement("div");
  e.dataset.island = "generated-dialog", window.document.body.append(e);
  const t = {};
  qe("generated-dialog", e, /* @__PURE__ */ i.jsx(Fk, { controller: t }));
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
let Mo, Tr = { phase: "idle" };
const ul = /* @__PURE__ */ new Set();
let Da = null;
const jn = {
  configure(e) {
    Mo = e;
  },
  subscribe(e) {
    return ul.add(e), () => {
      ul.delete(e);
    };
  },
  snapshot: () => Tr,
  busy: () => Tr.phase !== "idle",
  status(e) {
    cn({ status: e });
  },
  cancel() {
    Da?.abort();
  }
};
function cn(e) {
  Tr = { ...Tr, ...e };
  for (const t of ul) t();
}
function Ng(e) {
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
async function Bk() {
  if (!jn.busy()) {
    cn({ phase: "checking", error: void 0, note: void 0 });
    try {
      const e = await Ea("check");
      Mo.status(e), cn({ phase: "idle", note: e.newer ? void 0 : "updates.current" });
    } catch (e) {
      cn({ phase: "idle", error: Ng(e) });
    }
  }
}
function Pg(e, t, n) {
  const o = t.studio?.restart;
  return !!o && e.requestId === o.requestId && t.current === (o.rolledBack ? e.current : e.target) && e.workspace === n.workspace && e.executable === n.executable && !n.tokenRequired;
}
async function Vk(e) {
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
      if (Pg(e, o, r)) return !0;
    } catch {
    }
  }
  return !1;
}
async function Hk() {
  const e = Tr.status;
  if (jn.busy() || !e?.studio?.canInstall || !e.newer || !e.latest) return;
  if (Mo.canSave && !Mo.canSave()) {
    cn({ phase: "idle", error: "updates.saveFailed", note: void 0 });
    return;
  }
  const t = [...crypto.getRandomValues(new Uint8Array(16))].map((r) => r.toString(16).padStart(2, "0")).join(""), n = new AbortController(), o = Mo.failedWrites();
  Da = n, cn({ phase: "downloading", error: void 0, note: void 0 });
  try {
    const r = await qa(), s = { requestId: t, current: e.current, target: e.latest, workspace: r.workspace, executable: r.executable };
    if ((await Ea("install", t, e.latest, n.signal)).phase !== "ready") throw new Error();
    n.signal.throwIfAborted(), Da = null, cn({ phase: "saving" }), await Mo.save(s, o), cn({ phase: "restarting" });
    try {
      await Ea("restart", t);
    } catch (c) {
      if (c instanceof Ge) throw c;
    }
    if (cn({ phase: "reconnecting" }), await Vk(s)) {
      window.location.reload();
      return;
    }
    cn({ phase: "idle", error: "updates.reconnectFailed" });
  } catch (r) {
    await Ea("cancel", t).catch(() => {
    }), Mo.discard();
    const s = n.signal.aborted;
    cn({
      phase: "idle",
      error: s ? void 0 : Tr.phase === "saving" ? "updates.saveFailed" : Ng(r),
      note: s ? "updates.cancelled" : void 0
    });
  } finally {
    Da = null;
  }
}
function qk(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Uk({ controller: e }) {
  const { status: t, phase: n, error: o, note: r } = m.useSyncExternalStore(jn.subscribe, jn.snapshot), s = t?.studio, a = n !== "idle", { colorScheme: c, setColorScheme: l } = tw(), [d, u] = m.useState(!1), [p, h] = m.useState("settings-agents");
  Ae();
  const v = m.useRef(null), g = m.useRef(null), y = m.useRef(null);
  function x(j = "settings-agents", k) {
    h(j), k && (v.current && (v.current.checked = k.follow), g.current && (g.current.value = k.language)), u(!0);
  }
  function w() {
    jn.busy() || u(!1);
  }
  m.useLayoutEffect(() => {
    e.current = { open: x, close: w, isOpen: () => d };
  }), m.useLayoutEffect(() => {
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
  }, [d]), m.useEffect(() => () => {
    e.current = null;
  }, [e]);
  function C(j) {
    j.preventDefault(), j.nativeEvent.submitter?.value === "cancel" && w();
  }
  return /* @__PURE__ */ i.jsx(pt, { ref: y, id: "settings-dialog", "data-state": d ? "open" : "closed", opened: d, onClose: w, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, keepMountedMode: "display-none", children: /* @__PURE__ */ i.jsx("form", { id: "settings-form", onSubmit: C, children: /* @__PURE__ */ i.jsxs(pe, { gap: "md", children: [
    /* @__PURE__ */ i.jsxs(je, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: f("settings.preferences") }),
        /* @__PURE__ */ i.jsx(J, { component: "h2", fw: 700, children: f("settings.openButton") })
      ] }),
      /* @__PURE__ */ i.jsx(re, { id: "settings-close", type: "submit", value: "cancel", variant: "subtle", disabled: a, title: f("common.close"), "aria-label": f("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ i.jsxs($e, { value: p, onChange: (j) => {
      a || h(j);
    }, variant: "separated", keepMounted: !0, keepMountedMode: "display-none", children: [
      /* @__PURE__ */ i.jsxs($e.Item, { id: "settings-agents", className: "settings-section", value: "settings-agents", children: [
        /* @__PURE__ */ i.jsx($e.Control, { children: /* @__PURE__ */ i.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ i.jsx("i", { className: "ph ph-robot", "aria-hidden": "true" }),
          /* @__PURE__ */ i.jsxs(pe, { gap: 0, children: [
            /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: f("settings.collaboration") }),
            /* @__PURE__ */ i.jsx(J, { id: "settings-agents-heading", fw: 600, children: f("settings.aiAgents") })
          ] })
        ] }) }),
        /* @__PURE__ */ i.jsx($e.Panel, { children: /* @__PURE__ */ i.jsxs(pe, { gap: "sm", children: [
          /* @__PURE__ */ i.jsx(re, { id: "agents", type: "button", leftSection: /* @__PURE__ */ i.jsx("i", { className: "ph ph-plugs-connected", "aria-hidden": "true" }), children: f("agents.dialogTitle") }),
          /* @__PURE__ */ i.jsx(gn, { id: "setting-follow", ref: v, defaultChecked: !0, label: f("agents.followChanges") }),
          /* @__PURE__ */ i.jsx(J, { size: "sm", c: "dimmed", children: f("agents.followHint") })
        ] }) })
      ] }),
      /* @__PURE__ */ i.jsxs($e.Item, { id: "settings-document", className: "settings-section", value: "settings-document", children: [
        /* @__PURE__ */ i.jsx($e.Control, { children: /* @__PURE__ */ i.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ i.jsx("i", { className: "ph ph-file", "aria-hidden": "true" }),
          /* @__PURE__ */ i.jsxs(pe, { gap: 0, children: [
            /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: f("settings.project") }),
            /* @__PURE__ */ i.jsx(J, { id: "settings-document-heading", fw: 600, children: f("settings.projectActions") })
          ] })
        ] }) }),
        /* @__PURE__ */ i.jsx($e.Panel, { children: /* @__PURE__ */ i.jsxs(pe, { gap: "sm", children: [
          /* @__PURE__ */ i.jsx(re, { id: "rename-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ i.jsx("i", { className: "ph ph-pencil-simple", "aria-hidden": "true" }), children: f("projects.renameButton") }),
          /* @__PURE__ */ i.jsx(re, { id: "duplicate-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ i.jsx("i", { className: "ph ph-copy", "aria-hidden": "true" }), children: f("projects.duplicateButton") }),
          /* @__PURE__ */ i.jsx(re, { id: "reload", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ i.jsx("i", { className: "ph ph-arrows-clockwise", "aria-hidden": "true" }), children: f("projects.reloadButton") }),
          /* @__PURE__ */ i.jsx(re, { id: "delete-project", type: "button", color: "red", variant: "light", disabled: !0, leftSection: /* @__PURE__ */ i.jsx("i", { className: "ph ph-trash", "aria-hidden": "true" }), children: f("projects.deleteButton") })
        ] }) })
      ] }),
      /* @__PURE__ */ i.jsxs($e.Item, { id: "settings-fonts", className: "settings-section", value: "settings-fonts", children: [
        /* @__PURE__ */ i.jsx($e.Control, { children: /* @__PURE__ */ i.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ i.jsx("i", { className: "ph ph-text-aa", "aria-hidden": "true" }),
          /* @__PURE__ */ i.jsxs(pe, { gap: 0, children: [
            /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: f("settings.workspace") }),
            /* @__PURE__ */ i.jsx(J, { id: "settings-fonts-heading", fw: 600, children: f("toolbar.fontsButton") })
          ] })
        ] }) }),
        /* @__PURE__ */ i.jsx($e.Panel, { children: /* @__PURE__ */ i.jsxs(pe, { gap: "sm", children: [
          /* @__PURE__ */ i.jsx(J, { className: "hint", size: "sm", c: "dimmed", children: f("fonts.settingsHint") }),
          /* @__PURE__ */ i.jsx(re, { id: "settings-fonts-open", type: "button", variant: "default", leftSection: /* @__PURE__ */ i.jsx("i", { className: "ph ph-arrow-square-out", "aria-hidden": "true" }), children: f("fonts.openTools") })
        ] }) })
      ] }),
      /* @__PURE__ */ i.jsxs($e.Item, { id: "settings-application", className: "settings-section", value: "settings-application", children: [
        /* @__PURE__ */ i.jsx($e.Control, { children: /* @__PURE__ */ i.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ i.jsx("i", { className: "ph ph-gear-six", "aria-hidden": "true" }),
          /* @__PURE__ */ i.jsxs(pe, { gap: 0, children: [
            /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: f("settings.application") }),
            /* @__PURE__ */ i.jsx(J, { id: "settings-application-heading", fw: 600, children: f("settings.updatesControl") })
          ] })
        ] }) }),
        /* @__PURE__ */ i.jsx($e.Panel, { children: /* @__PURE__ */ i.jsxs(pe, { gap: "sm", children: [
          /* @__PURE__ */ i.jsx(yo, { id: "setting-language", ref: g, label: /* @__PURE__ */ i.jsx("span", { "data-i18n": "settings.languageLabel", children: f("settings.languageLabel") }), defaultValue: "en", data: [
            { value: "en", label: f("settings.languageEnglish") },
            { value: "fr", label: f("settings.languageFrench") },
            { value: "de", label: f("settings.languageGerman") }
          ] }),
          /* @__PURE__ */ i.jsx(
            Qt.Wrapper,
            {
              id: "setting-appearance-wrapper",
              label: f("settings.appearance"),
              labelElement: "div",
              labelProps: { id: "setting-appearance-label" },
              children: /* @__PURE__ */ i.jsx(
                wo,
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
                    { value: "system", label: f("settings.appearanceSystem") },
                    { value: "light", label: f("settings.appearanceLight") },
                    { value: "dark", label: f("settings.appearanceDark") }
                  ]
                }
              )
            }
          ),
          /* @__PURE__ */ i.jsxs(pe, { id: "setting-program", gap: 2, children: [
            /* @__PURE__ */ i.jsxs(J, { size: "sm", children: [
              /* @__PURE__ */ i.jsx("span", { "data-i18n": "settings.version", children: f("settings.version") }),
              " ",
              /* @__PURE__ */ i.jsx("code", { id: "setting-version" })
            ] }),
            /* @__PURE__ */ i.jsxs(J, { size: "sm", children: [
              /* @__PURE__ */ i.jsx("span", { "data-i18n": "settings.executable", children: f("settings.executable") }),
              " ",
              /* @__PURE__ */ i.jsx("code", { id: "setting-executable", style: { wordBreak: "break-all" } })
            ] })
          ] }),
          /* @__PURE__ */ i.jsx(re, { id: "shutdown", type: "button", color: "red", variant: "light", hidden: !0, leftSection: /* @__PURE__ */ i.jsx("i", { className: "ph ph-power", "aria-hidden": "true" }), children: f("app.stop") })
        ] }) })
      ] }),
      /* @__PURE__ */ i.jsxs($e.Item, { id: "settings-updates", className: "settings-section", value: "settings-updates", children: [
        /* @__PURE__ */ i.jsx($e.Control, { children: /* @__PURE__ */ i.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ i.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
          /* @__PURE__ */ i.jsx(J, { fw: 600, children: f("updates.title") })
        ] }) }),
        /* @__PURE__ */ i.jsx($e.Panel, { children: /* @__PURE__ */ i.jsxs(pe, { gap: "sm", "aria-busy": a, children: [
          /* @__PURE__ */ i.jsxs(je, { gap: "lg", children: [
            /* @__PURE__ */ i.jsxs(pe, { gap: 0, children: [
              /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: f("updates.installed") }),
              /* @__PURE__ */ i.jsx(J, { fw: 600, id: "update-installed", children: t?.current ?? "—" })
            ] }),
            /* @__PURE__ */ i.jsxs(pe, { gap: 0, children: [
              /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: f("updates.available") }),
              /* @__PURE__ */ i.jsx(J, { fw: 600, id: "update-available", children: t?.latest ?? f("updates.unknown") })
            ] }),
            /* @__PURE__ */ i.jsxs(pe, { gap: 0, children: [
              /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: f("updates.installation") }),
              /* @__PURE__ */ i.jsx(J, { fw: 600, id: "update-owner", children: s ? f(`updates.owner.${s.owner}`) : f("updates.owner.hosted") })
            ] })
          ] }),
          s?.owner === "managed" && /* @__PURE__ */ i.jsx(J, { size: "sm", children: f("updates.managed", { manager: s.manager ?? "" }) }),
          s?.owner === "repair" && /* @__PURE__ */ i.jsx(J, { size: "sm", children: f("updates.repair") }),
          !s && /* @__PURE__ */ i.jsx(J, { size: "sm", children: f("updates.unavailable") }),
          s?.canInstall && t?.newer && /* @__PURE__ */ i.jsx(J, { size: "sm", children: f("updates.explain") }),
          /* @__PURE__ */ i.jsxs(je, { gap: "xs", children: [
            /* @__PURE__ */ i.jsx(
              re,
              {
                id: "update-check-now",
                type: "button",
                variant: "default",
                disabled: !s || a,
                onClick: () => {
                  Bk();
                },
                children: f("updates.checkNow")
              }
            ),
            s?.canInstall && t?.newer && /* @__PURE__ */ i.jsx(
              re,
              {
                id: "update-restart",
                type: "button",
                disabled: a,
                onClick: () => {
                  Hk();
                },
                children: f("updates.install")
              }
            ),
            n === "downloading" && /* @__PURE__ */ i.jsx(
              re,
              {
                type: "button",
                variant: "subtle",
                id: "update-cancel",
                onClick: jn.cancel,
                children: f("common.cancel")
              }
            )
          ] }),
          /* @__PURE__ */ i.jsxs(je, { gap: "xs", "aria-live": "polite", hidden: !a && !o && !r, children: [
            a && /* @__PURE__ */ i.jsx(Wp, { size: "xs" }),
            /* @__PURE__ */ i.jsx(J, { id: "update-note", size: "sm", role: o ? "alert" : "status", c: o ? "red" : void 0, children: a ? f(`updates.phase.${n}`) : o ? f(o) : r ? f(r) : "" })
          ] }),
          /* @__PURE__ */ i.jsx(
            gn,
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
function Wk() {
  const e = qk("settings-dialog-mount"), t = { current: null };
  return qe("settings", e, /* @__PURE__ */ i.jsx(Uk, { controller: t })), {
    open: (n, o) => t.current?.open(n, o),
    close: () => t.current?.close(),
    isOpen: () => t.current?.isOpen() ?? !1
  };
}
const ur = ["margins", "bleed"], oi = [
  "width",
  "height",
  ...ur.flatMap((e) => ln.map((t) => `${e}.${t}`))
], fl = () => ({ texts: {} }), Tg = (e, t) => JSON.stringify(e) === JSON.stringify(t);
function Rr(e, t) {
  if (t === "width" || t === "height") return String(e[t]);
  const [n, o] = t.split(".");
  return Zb(e[n])[o];
}
function Mr(e, t, n) {
  return e.texts[n]?.text ?? Rr(t, n);
}
function Rg(e, t) {
  if (e.bad) return !1;
  const n = e.text.trim();
  return n === t || n !== "" && t !== "" && Number(n) === Number(t);
}
function yf(e, t, n, o, r) {
  const s = Rr(t, n), a = { text: o, base: e.texts[n]?.base ?? s, ...r ? { bad: r } : {} };
  Rg(a, s) ? delete e.texts[n] : e.texts[n] = a;
}
function pl(e, t, n, o) {
  const r = t.background ?? null;
  Tg(o ? null : n, r) ? delete e.background : e.background = { color: n, transparent: o, base: e.background ? e.background.base : r };
}
function Mg(e, t) {
  for (const n of oi) {
    const o = e.texts[n];
    o && Rg(o, Rr(t, n)) && delete e.texts[n];
  }
  e.background && pl(e, t, e.background.color, e.background.transparent);
}
function Dc(e) {
  return !e.background && e.badColor === void 0 && Object.keys(e.texts).length === 0;
}
function ri(e) {
  return !!(e.texts.width || e.texts.height);
}
function Kk(e, t, n) {
  const o = ln.map((r) => `${n}.${r}`);
  return {
    changed: o.some((r) => e.texts[r]),
    allEmpty: o.every((r) => !e.texts[r]?.bad && Mr(e, t, r).trim() === "")
  };
}
function Gk(e, t, n) {
  const o = e.texts[n];
  if (n !== "width" && n !== "height" && !o?.bad && Mr(e, t, n).trim() === "") {
    const a = Kk(e, t, n.split(".")[0]);
    return a.changed && !a.allEmpty ? "side" : null;
  }
  if (!o) return null;
  const r = o.text.trim(), s = Number(r);
  return n === "width" || n === "height" ? o.bad || r === "" || !Number.isFinite(s) || s <= 0 ? "dimension" : null : o.bad || !Number.isFinite(s) || s < 0 ? "inset" : null;
}
function Yk(e, t) {
  const n = oi.filter((o) => {
    const r = e.texts[o];
    return r && r.base !== Rr(t, o);
  });
  return e.background && !Tg(e.background.base, t.background ?? null) && n.push("background"), n;
}
function ya(e, t, n) {
  const o = ln.filter((r) => !e.texts[`${n}.${r}`]?.bad).map((r) => Mr(e, t, `${n}.${r}`).trim());
  return o.every((r) => r === o[0]);
}
function Ig(e, t) {
  const n = (s) => {
    if (!ln.some((l) => e.texts[`${s}.${l}`])) return {};
    const a = Object.fromEntries(ln.map((l) => [l, Mr(e, t, `${s}.${l}`)])), c = Qb(a);
    return { [s]: c && { ...t[s], ...c } };
  }, { width: o, height: r } = e.texts;
  return {
    op: "updateCanvas",
    ...o ? { width: Number(o.text) } : {},
    ...r ? { height: Number(r.text) } : {},
    ...ri(e) ? { anchor: e.anchor ?? "top-left" } : {},
    ...e.background ? { background: e.background.transparent ? null : e.background.color } : {},
    ...n("margins"),
    ...n("bleed")
  };
}
function Xk(e, t) {
  const n = Ig(e, t);
  if (!("margins" in n) && !ri(e)) return null;
  const o = "margins" in n ? n.margins : t.margins;
  if (!o) return null;
  const r = n.width ?? t.width, s = n.height ?? t.height, a = (o.left ?? 0) + (o.right ?? 0), c = (o.top ?? 0) + (o.bottom ?? 0);
  return a >= r ? { axis: "width", total: a, size: r } : c >= s ? { axis: "height", total: c, size: s } : null;
}
function Jk(e, t) {
  return structuredClone({ ...e, ...t, texts: { ...e.texts, ...t?.texts } });
}
function Zk(e, t) {
  const n = e ? structuredClone(e) : fl();
  return Mg(n, t), n;
}
function xf(e) {
  const t = e && typeof e == "object" ? e.texts : null;
  return typeof t == "object" && t !== null;
}
const Cs = "assemblash-restart-v1";
function Qk(e) {
  const t = JSON.stringify(e);
  if (sessionStorage.setItem(Cs, t), sessionStorage.getItem(Cs) !== t) throw new Error("could not save the view");
}
function eC() {
  const e = `${Cs}.probe`;
  try {
    sessionStorage.setItem(e, "1");
    const t = sessionStorage.getItem(e) === "1";
    return sessionStorage.removeItem(e), t;
  } catch {
    return !1;
  }
}
function Ag() {
  try {
    sessionStorage.removeItem(Cs);
  } catch {
  }
}
async function tC() {
  try {
    const e = sessionStorage.getItem(Cs);
    if (!e) return null;
    const t = JSON.parse(e);
    if (!t.identity || !Array.isArray(t.tabs) || !Array.isArray(t.runs)) return null;
    const [n, o] = await Promise.all([wp(), qa()]);
    if (!Pg(t.identity, n, o)) return null;
    for (const s of t.tabs)
      if (!Array.isArray(s.selection) || !s.selection.every((a) => typeof a == "string") || typeof s.layerQuery != "string" || !["history", "properties", "activity", "layers"].includes(s.activeDock) || s.pageCanvases !== void 0 && !(Array.isArray(s.pageCanvases) && s.pageCanvases.every(Array.isArray)) || s.pan && (!Number.isFinite(s.pan.x) || !Number.isFinite(s.pan.y)) || s.zoom !== null && !Number.isFinite(s.zoom) || s.template && (!Array.isArray(s.template.batch) || !Array.isArray(s.template.values) || !s.template.values.every((a) => Array.isArray(a) && a.every((c) => typeof c == "string")))) return null;
    let r = !1;
    for (const s of t.tabs) {
      s.canvas && !xf(s.canvas) && (delete s.canvas, r = !0);
      const a = s.pageCanvases?.filter(([, c]) => xf(c));
      a && a.length !== s.pageCanvases.length && (s.pageCanvases = a, r = !0);
    }
    return { view: t, rolledBack: n.studio?.restart?.rolledBack ?? !1, canvasDropped: r };
  } catch {
    return null;
  }
}
function nC(e, t) {
  const n = new Set(t), o = e.filter((a) => !n.has(a)), r = e.findIndex((a) => n.has(a)), s = r < 0 ? o.length : e.slice(0, r).filter((a) => !n.has(a)).length;
  return [...o.slice(0, s), ...t, ...o.slice(s)];
}
const Ir = 64;
class oC {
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
    if (this.entries.length >= Ir) throw new RangeError(`at most ${Ir} tabs`);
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
function Od(e) {
  const t = { projects: [], active: null };
  if (!e || typeof e != "object" || Array.isArray(e)) return t;
  const n = e.projects;
  if (!Array.isArray(n)) return t;
  const o = [];
  for (const s of n)
    if (!(typeof s != "string" || s.length === 0 || o.includes(s)) && (o.push(s), o.length === Ir))
      break;
  const r = e.active;
  return {
    projects: o,
    active: typeof r == "string" && o.includes(r) ? r : o[0] ?? null
  };
}
function rC(e, t) {
  const n = t.trim().toLocaleLowerCase();
  return e.filter((o) => !n || o.toLocaleLowerCase().includes(n));
}
function sC(e, t, n = Ir) {
  if (e.length === 0) return { kind: "empty" };
  const o = e.filter((r) => !t.includes(r));
  return t.length + o.length > n ? { kind: "tooMany", count: e.length, max: n } : { kind: "open", pages: [...e], toOpen: o, order: nC(t, e) };
}
const Oc = {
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
function aC({ host: e, controller: t, boundary: n }) {
  const [o, r] = m.useState({
    projects: [],
    query: "",
    currentProject: null,
    unreadable: []
  }), [s, a] = m.useState(""), c = m.useRef(""), [l, d] = m.useState(f("projects.searchPlaceholder")), [u, p] = m.useState(!1), [h, v] = m.useState(-1), [g, y] = m.useState(t.pageSets), x = Ae(), w = m.useRef(null), C = m.useRef(!1), j = m.useRef(void 0), k = m.useRef(o);
  k.current = o, m.useEffect(() => (t.setProjects = (E) => {
    if (k.current = E, r(E), v(-1), !E.query) {
      const I = E.currentProject ? E.projects.find((P) => P.id === E.currentProject) : void 0;
      d(I?.name ?? I?.id ?? (E.projects.length ? f("projects.searchPlaceholder") : f("projects.none")));
    }
  }, t.setCurrentProject = (E) => {
    const I = k.current, P = { ...I, currentProject: E };
    k.current = P, r(P);
    const z = E ? I.projects.find((H) => H.id === E) : void 0;
    d(z?.name ?? z?.id ?? (I.projects.length ? f("projects.searchPlaceholder") : f("projects.none")));
  }, t.setPageSets = (E) => y(E), y(t.pageSets), t.focus = () => w.current?.focus(), t.setOpen = (E) => {
    p((I) => {
      const P = E ?? !I;
      return P && !I && (C.current = !0), P;
    }), E === !1 && v(-1);
  }, () => {
    window.clearTimeout(j.current), t.setProjects = () => {
    }, t.setCurrentProject = () => {
    }, t.setPageSets = () => {
    }, t.focus = () => {
    }, t.setOpen = () => {
    };
  }), [t]), m.useEffect(() => {
    e.openChanged?.(u), u && C.current && w.current?.focus(), C.current = !1;
  }, [u]), m.useEffect(() => {
    if (s) return;
    const E = o.currentProject ? o.projects.find((I) => I.id === o.currentProject) : void 0;
    d(E?.name ?? E?.id ?? (o.projects.length ? f("projects.searchPlaceholder") : f("projects.none")));
  }, [x]), m.useEffect(() => {
    const E = (I) => {
      (!(I.target instanceof Node) || !n.contains(I.target)) && (p(!1), v(-1));
    };
    return document.addEventListener("pointerdown", E), () => document.removeEventListener("pointerdown", E);
  }, [n]);
  function N(E) {
    p(E), E || v(-1);
  }
  function L(E) {
    const I = { ...k.current, currentProject: E.id };
    k.current = I, r(I), d(E.name ?? E.id), c.current = "", a(""), w.current && (w.current.value = ""), w.current?.blur(), N(!1), e.openProject(E.id);
  }
  function O(E) {
    c.current = E, a(E), window.clearTimeout(j.current), j.current = window.setTimeout(() => e.search(E.trim()), 150);
  }
  function T(E) {
    c.current = "", a(""), w.current && (w.current.value = ""), w.current?.blur(), N(!1), e.openPageSet(E);
  }
  const $ = rC(g, s), R = o.projects.length + $.length, B = (E) => E < o.projects.length ? `project-option-${E}` : `page-set-option-${E - o.projects.length}`;
  function F(E) {
    if (u || N(!0), R === 0) return;
    const I = E > 0 ? 0 : R - 1, P = h < 0 ? I : Math.max(0, Math.min(R - 1, h + E));
    v(P), window.requestAnimationFrame(() => {
      document.getElementById(B(P))?.scrollIntoView({ block: "nearest" });
    });
  }
  const _ = s.trim().toLocaleLowerCase(), D = o.unreadable.filter((E) => !_ || E.id.toLocaleLowerCase().includes(_)), V = o.projects.length === 0 && $.length === 0 && D.length === 0 ? o.query ? f("projects.noMatching") : f("projects.none") : "", M = u && h >= 0 && h < R ? B(h) : void 0;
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
        "aria-label": f("projects.searchPlaceholder"),
        "aria-controls": "project-options",
        "aria-expanded": u,
        "aria-autocomplete": "list",
        "aria-activedescendant": M,
        role: "combobox",
        onChange: (E) => O(E.currentTarget.value),
        onFocus: () => N(!0),
        onKeyDown: (E) => {
          if (E.key === "ArrowDown" || E.key === "ArrowUp") {
            E.preventDefault(), F(E.key === "ArrowDown" ? 1 : -1);
            return;
          }
          if (E.key === "Escape") {
            N(!1);
            return;
          }
          if (E.key !== "Enter") return;
          const I = w.current?.value ?? c.current;
          I !== c.current && (c.current = I, a(I));
          const P = h >= o.projects.length ? $[h - o.projects.length] : void 0;
          if (P) {
            E.preventDefault(), T(P);
            return;
          }
          const z = o.projects[h], H = I.trim().toLocaleLowerCase(), q = o.projects.find(
            (X) => X.id.toLocaleLowerCase() === H || (X.name ?? X.id).toLocaleLowerCase() === H
          ) ?? z;
          q && (E.preventDefault(), L(q));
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
        "aria-label": f("projects.showButton"),
        "aria-controls": "project-options",
        "aria-expanded": u,
        onClick: () => {
          const E = !u;
          E && (C.current = !0), N(E);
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
        "aria-label": f("projects.optionsLabel"),
        hidden: !u,
        children: [
          u && o.projects.map((E, I) => /* @__PURE__ */ i.jsxs(
            re,
            {
              id: `project-option-${I}`,
              className: `project-option${I === h ? " active" : ""}`,
              styles: Oc,
              type: "button",
              variant: "subtle",
              title: E.name ?? E.id,
              "data-project-id": E.id,
              role: "option",
              "aria-selected": E.id === o.currentProject,
              onClick: () => L(E),
              children: [
                /* @__PURE__ */ i.jsx("strong", { children: E.name ?? E.id }),
                /* @__PURE__ */ i.jsx(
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
          u && D.map((E) => /* @__PURE__ */ i.jsxs(
            re,
            {
              className: "project-option project-option-unreadable",
              styles: Oc,
              type: "button",
              variant: "subtle",
              disabled: !0,
              title: E.reason,
              "data-unreadable-project": E.id,
              role: "option",
              "aria-disabled": "true",
              "aria-selected": !1,
              children: [
                /* @__PURE__ */ i.jsx("strong", { children: E.id }),
                /* @__PURE__ */ i.jsx("span", { className: "project-option-count", children: f("projects.unreadable") })
              ]
            },
            `unreadable:${E.id}`
          )),
          u && $.length > 0 ? /* @__PURE__ */ i.jsx("p", { className: "project-options-heading", role: "presentation", children: f("pageSets.heading") }) : null,
          u && $.map((E, I) => /* @__PURE__ */ i.jsxs(
            re,
            {
              id: `page-set-option-${I}`,
              className: `project-option page-set-option${o.projects.length + I === h ? " active" : ""}`,
              styles: Oc,
              type: "button",
              variant: "subtle",
              title: f("pageSets.openLabel", { set: E }),
              "data-page-set": E,
              role: "option",
              "aria-selected": !1,
              onClick: () => T(E),
              children: [
                /* @__PURE__ */ i.jsxs("strong", { children: [
                  /* @__PURE__ */ i.jsx("i", { className: "ph ph-files", "aria-hidden": "true" }),
                  " ",
                  E
                ] }),
                /* @__PURE__ */ i.jsx("span", { className: "project-option-count", children: f("pageSets.option") })
              ]
            },
            `set:${E}`
          )),
          u && V ? /* @__PURE__ */ i.jsx("p", { className: "project-options-empty", children: V }) : null
        ]
      }
    )
  ] });
}
function iC(e, t) {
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
  }, o = qe(
    "project-picker",
    t,
    /* @__PURE__ */ i.jsx(
      aC,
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
function cC(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function wf(e) {
  return e.kind ?? "text";
}
const lC = 384;
function dC({ host: e, projectController: t }) {
  const [n, o] = m.useState([]), [r, s] = m.useState(() => /* @__PURE__ */ new Map()), [a, c] = m.useState([]), [l, d] = m.useState(""), [u, p] = m.useState([]), [h, v] = m.useState(!1), [g, y] = m.useState(!1);
  Ae();
  const [x, w] = m.useState(null), C = m.useRef([]), j = m.useRef(h);
  j.current = h;
  const k = m.useRef(null), N = m.useRef(null);
  function L() {
    for (const M of C.current) URL.revokeObjectURL(M);
    C.current = [];
  }
  function O() {
    const M = {};
    for (const E of n) {
      const I = r.get(E.name);
      I && (M[E.name] = I);
    }
    return M;
  }
  function T(M, E) {
    s((I) => new Map(I).set(M, E));
  }
  async function $(M, E) {
    L(), p([]);
    const I = E.previews;
    if (I && I.length === E.variants.length) {
      p(E.variants.map((z, H) => ({ variant: z, url: I[H] ?? "" })));
      return;
    }
    const P = await Promise.all(E.variants.map(async (z) => {
      const H = URL.createObjectURL(await Wa(Ua(M, z.name), z));
      return C.current.push(H), { variant: z, url: H };
    }));
    p(P);
  }
  async function R(M) {
    await e.guard(f("templates.downloadButton"), async () => {
      const E = e.project();
      if (!E) return;
      const I = URL.createObjectURL(await Wa(Ua(E, M.name), M)), P = document.createElement("a");
      P.href = I, P.download = `${M.name}.png`, P.click(), setTimeout(() => URL.revokeObjectURL(I), 1e3);
    });
  }
  async function B(M, E) {
    await e.guard(M, async () => {
      const I = e.project();
      if (!I) return;
      const P = await ty(I, E, 1, lC);
      await $(I, P), e.say(Ke("templates.renderedCount", P.variants.length, {
        what: M,
        version: ge(P.templateVersion)
      }));
    });
  }
  async function F(M = null) {
    const E = e.project();
    if (s(/* @__PURE__ */ new Map()), c([]), d(""), L(), p([]), !E) {
      o([]), j.current = !1, v(!1);
      return;
    }
    const I = await ey(E), P = I.isTemplate ? I.slots : [];
    o(P), j.current = P.length > 0, v(P.length > 0);
    const z = /* @__PURE__ */ new Map();
    for (const H of P)
      wf(H) === "color" && z.set(H.name, "#000000");
    if (M) {
      for (const [H, A] of M.values)
        P.some((q) => q.name === H) && z.set(H, A);
      c([...M.batch]), d(M.variantName);
    }
    s(z);
  }
  m.useLayoutEffect(() => {
    t.current = {
      projectChanged: F,
      draft: () => ({ values: new Map(r), batch: [...a], variantName: l }),
      setOpen: y,
      isVisible: () => j.current
    };
  }), m.useEffect(() => () => {
    t.current = null, L();
  }, [t]);
  async function _(M) {
    const E = M.currentTarget.files?.[0];
    M.currentTarget.value = "", E && await e.guard(f("templates.loadValues"), async () => {
      if (E.name.toLowerCase().endsWith(".csv")) {
        const z = e.project();
        if (!z) return;
        const H = await ny(z, await E.text());
        c(H), e.say(Ke("templates.loadedVariants", H.length, { file: E.name }));
        return;
      }
      const I = JSON.parse(await E.text());
      if (!Array.isArray(I)) throw new Error(f("templates.expectedArray"));
      const P = [];
      for (const z of I) {
        const H = z;
        if (typeof H.name != "string") throw new Error(f("templates.missingName"));
        const A = {};
        for (const [q, X] of Object.entries(H.values ?? {})) A[q] = String(X);
        P.push({ name: H.name, values: A });
      }
      c(P), e.say(Ke("templates.loadedVariants", P.length, { file: E.name }));
    });
  }
  async function D(M) {
    const E = M.currentTarget.files?.[0];
    M.currentTarget.value = "";
    const I = x;
    if (w(null), !E || !I) return;
    const P = e.project();
    P && await e.guard(f("templates.importImage"), async () => {
      const z = await xi(P, null, E);
      T(I, z.asset.id), await e.refresh(), s((H) => new Map(H)), e.say(f("templates.importedImage", { file: E.name, slot: I }));
    });
  }
  const V = e.document()?.assets ?? [];
  return /* @__PURE__ */ i.jsxs(pe, { component: "section", id: "templates", className: g ? "templates open" : "templates", hidden: !h, gap: "md", "aria-label": f("templates.drawerLabel"), children: [
    /* @__PURE__ */ i.jsxs(je, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: f("templates.workspace") }),
        /* @__PURE__ */ i.jsx(J, { component: "h2", fw: 700, children: f("templates.buildVariants") })
      ] }),
      /* @__PURE__ */ i.jsx(re, { id: "templates-close", type: "button", variant: "subtle", title: f("templates.close"), "aria-label": f("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 18rem), 1fr))", gap: "var(--mantine-spacing-md)" }, children: [
      /* @__PURE__ */ i.jsxs(pe, { gap: "sm", children: [
        /* @__PURE__ */ i.jsx(J, { component: "h3", fw: 600, children: f("templates.fillSlots") }),
        /* @__PURE__ */ i.jsx(pe, { id: "slot-form", gap: "sm", children: n.map((M) => {
          const E = wf(M), I = r.get(M.name) ?? (E === "color" ? "#000000" : "");
          return /* @__PURE__ */ i.jsxs(pe, { gap: 4, "data-slot": M.name, children: [
            E === "image" ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
              /* @__PURE__ */ i.jsx(vr, { label: `${M.name}${M.required ? " *" : ""}`, title: M.description ?? void 0, "data-slot": M.name, value: r.get(M.name) ?? "", onChange: (P) => T(M.name, P ?? ""), data: [{ value: "", label: f(V.length ? "templates.leaveAsIs" : "templates.noImages") }, ...V.map((P) => ({ value: P.id, label: P.path }))] }),
              /* @__PURE__ */ i.jsx(re, { type: "button", size: "xs", variant: "default", onClick: () => {
                w(M.name), k.current?.click();
              }, children: f("templates.importButton") })
            ] }) : E === "color" ? /* @__PURE__ */ i.jsx(et, { type: "color", label: `${M.name}${M.required ? " *" : ""}`, title: M.description ?? void 0, "data-slot": M.name, value: I, onChange: (P) => T(M.name, P.currentTarget.value) }) : /* @__PURE__ */ i.jsx(et, { label: `${M.name}${M.required ? " *" : ""}`, title: M.description ?? void 0, "data-slot": M.name, value: I, onChange: (P) => T(M.name, P.currentTarget.value) }),
            M.description && /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: M.description })
          ] }, M.name);
        }) }),
        /* @__PURE__ */ i.jsx("input", { ref: k, id: "slot-image-file", type: "file", accept: "image/*,.svg", hidden: !0, onChange: (M) => {
          D(M);
        } }),
        /* @__PURE__ */ i.jsxs(je, { align: "end", wrap: "wrap", children: [
          /* @__PURE__ */ i.jsx(re, { id: "preview-variant", type: "button", onClick: () => {
            B(f("templates.preview"), [{ name: "preview", values: O() }]);
          }, children: f("templates.preview") }),
          /* @__PURE__ */ i.jsx(et, { id: "variant-name", label: f("templates.variantName"), value: l, onChange: (M) => d(M.currentTarget.value) }),
          /* @__PURE__ */ i.jsx(re, { id: "add-variant", type: "button", variant: "default", onClick: () => {
            const M = l.trim();
            if (!M) {
              e.say(f("templates.variantNameRequired"), "error");
              return;
            }
            c((E) => [...E, { name: M, values: O() }]), d(""), e.say(f("templates.addedToBatch", { name: M }));
          }, children: f("templates.addToBatch") })
        ] })
      ] }),
      /* @__PURE__ */ i.jsxs(pe, { gap: "sm", children: [
        /* @__PURE__ */ i.jsx(J, { component: "h3", fw: 600, children: f("templates.batch") }),
        /* @__PURE__ */ i.jsx(pe, { component: "ol", id: "variant-rows", gap: "xs", m: 0, p: 0, children: a.map((M, E) => /* @__PURE__ */ i.jsx(Yt, { component: "li", withBorder: !0, p: "xs", children: /* @__PURE__ */ i.jsxs(je, { justify: "space-between", align: "flex-start", wrap: "nowrap", children: [
          /* @__PURE__ */ i.jsxs(pe, { gap: 2, style: { minWidth: 0 }, children: [
            /* @__PURE__ */ i.jsx(J, { fw: 600, children: M.name }),
            /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: Object.entries(M.values).map(([I, P]) => `${I}=${P}`).join("  ") })
          ] }),
          /* @__PURE__ */ i.jsx(re, { type: "button", size: "xs", variant: "subtle", onClick: () => c((I) => I.filter((P, z) => z !== E)), children: f("templates.removeButton") })
        ] }) }, `${E}-${M.name}`)) }),
        /* @__PURE__ */ i.jsx("input", { ref: N, id: "values-file", type: "file", accept: "application/json,.json,text/csv,.csv", hidden: !0, onChange: (M) => {
          _(M);
        } }),
        /* @__PURE__ */ i.jsxs(je, { wrap: "wrap", children: [
          /* @__PURE__ */ i.jsx(re, { id: "load-values", type: "button", variant: "default", onClick: () => N.current?.click(), children: f("templates.loadJson") }),
          /* @__PURE__ */ i.jsx(re, { id: "render-batch", type: "button", disabled: !a.length, onClick: () => {
            B(f("templates.renderBatch"), a);
          }, children: a.length ? Ke("templates.renderVariants", a.length) : f("templates.renderBatch") }),
          /* @__PURE__ */ i.jsx(re, { id: "clear-batch", type: "button", variant: "default", disabled: !a.length, onClick: () => c([]), children: f("templates.clear") })
        ] })
      ] }),
      /* @__PURE__ */ i.jsxs(pe, { gap: "sm", children: [
        /* @__PURE__ */ i.jsx(J, { component: "h3", fw: 600, children: f("templates.renderedVariants") }),
        /* @__PURE__ */ i.jsx("div", { id: "gallery", style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(12rem, 1fr))", gap: "var(--mantine-spacing-sm)" }, children: u.map(({ variant: M, url: E }) => /* @__PURE__ */ i.jsxs(Yt, { component: "figure", withBorder: !0, p: "sm", m: 0, children: [
          /* @__PURE__ */ i.jsx("img", { src: E, alt: f("templates.variantAlt", { name: M.name }), decoding: "async", style: { display: "block", width: "100%", height: "auto" } }),
          /* @__PURE__ */ i.jsxs(pe, { component: "figcaption", gap: 4, mt: "sm", children: [
            /* @__PURE__ */ i.jsx(J, { component: "strong", children: M.name }),
            /* @__PURE__ */ i.jsx(J, { size: "xs", children: f("templates.bytesSize", { width: ge(M.width), height: ge(M.height), bytes: ge(M.bytes) }) }),
            /* @__PURE__ */ i.jsx(J, { component: "code", size: "xs", title: M.hash, children: M.hash.replace(/^sha256:/, "").slice(0, 12) }),
            /* @__PURE__ */ i.jsx(re, { type: "button", variant: "default", size: "xs", onClick: () => {
              R(M);
            }, children: f("templates.downloadButton") })
          ] })
        ] }, `${M.name}-${M.hash}`)) })
      ] })
    ] })
  ] });
}
function uC(e) {
  const t = cC("templates-mantine-mount"), n = { current: null };
  return qe("templates", t, /* @__PURE__ */ i.jsx(dC, { host: e, projectController: n })), {
    projectChanged: async (o) => {
      await n.current?.projectChanged(o);
    },
    draft: () => n.current?.draft() ?? { values: /* @__PURE__ */ new Map(), batch: [], variantName: "" },
    setOpen: (o) => n.current?.setOpen(o),
    isVisible: () => n.current?.isVisible() ?? !1
  };
}
function jf(e, t) {
  return !!(e?.group && t?.group && e.group.set === t.group.set);
}
const zc = "application/x-assemblash-tab";
function fC({ images: e, id: t, revision: n }) {
  const o = m.useRef(null);
  return m.useEffect(() => {
    if (n !== null && o.current)
      return e.watch(o.current, t, `${oy(t)}?view=tab`);
  }, [e, t, n]), /* @__PURE__ */ i.jsx("span", { className: "project-tab-thumb", "aria-hidden": "true", children: /* @__PURE__ */ i.jsx("img", { ref: o, alt: "", "data-tab-thumbnail": t, draggable: !1 }) });
}
function pC({ host: e, bind: t }) {
  Ae();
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
  const d = n.some((g) => g.active), u = (g) => {
    const y = n[(g + n.length) % n.length];
    y && c.current?.querySelector(`[data-tab-id="${CSS.escape(y.id)}"]`)?.focus();
  }, p = (g, y, x) => {
    const w = g.key === "ArrowLeft" ? -1 : g.key === "ArrowRight" ? 1 : 0;
    if ((w !== 0 || ["Home", "End", "Delete"].includes(g.key)) && g.stopPropagation(), w !== 0 && g.altKey && g.shiftKey) {
      g.preventDefault(), a.current = x.id, e.move(x.id, y + w);
      return;
    }
    w !== 0 ? (g.preventDefault(), u(y + w)) : g.key === "Home" || g.key === "End" ? (g.preventDefault(), u(g.key === "Home" ? 0 : n.length - 1)) : g.key === "Delete" && (g.preventDefault(), e.close(x.id));
  }, h = (g, y) => {
    g.button === 1 && (g.preventDefault(), e.close(y));
  }, v = (g, y) => {
    const x = g.currentTarget.getBoundingClientRect();
    return g.clientX > x.left + x.width / 2 ? y + 1 : y;
  };
  return /* @__PURE__ */ i.jsx(
    "div",
    {
      ref: c,
      className: "project-tabs",
      role: "tablist",
      "aria-label": f("tabs.label"),
      title: f("tabs.reorderHint"),
      onDragLeave: (g) => {
        g.currentTarget.contains(g.relatedTarget) || s(null);
      },
      children: n.map((g, y) => {
        const x = g.group, w = !!x && !jf(n[y - 1], g), C = !!x && !jf(g, n[y + 1]), j = x ? f("tabs.page", { page: x.page, count: x.count, set: x.set }) : "", k = [g.name, j, g.changed ? f("tabs.changed") : ""].filter(Boolean).join(" — ");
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
            "data-drop": r === y ? "before" : r === y + 1 && y === n.length - 1 ? "after" : void 0,
            draggable: !0,
            onDragStart: (N) => {
              N.dataTransfer.setData(zc, g.id), N.dataTransfer.effectAllowed = "move";
            },
            onDragOver: (N) => {
              N.dataTransfer.types.includes(zc) && (N.preventDefault(), N.dataTransfer.dropEffect = "move", s(v(N, y)));
            },
            onDrop: (N) => {
              const L = N.dataTransfer.getData(zc);
              if (s(null), !L) return;
              N.preventDefault();
              const O = n.findIndex(($) => $.id === L);
              let T = v(N, y);
              O >= 0 && O < T && (T -= 1), e.move(L, T);
            },
            onDragEnd: () => s(null),
            children: [
              w && x ? /* @__PURE__ */ i.jsxs("span", { className: "project-tab-group-label", "data-group-label": x.set, title: f("tabs.groupLabel", { set: x.set }), children: [
                /* @__PURE__ */ i.jsx("i", { className: "ph ph-files", "aria-hidden": "true" }),
                x.set
              ] }) : null,
              /* @__PURE__ */ i.jsxs(
                kn,
                {
                  className: "project-tab-button",
                  role: "tab",
                  id: `project-tab-${g.id}`,
                  "data-tab-id": g.id,
                  "aria-selected": g.active,
                  tabIndex: g.active || !d && y === 0 ? 0 : -1,
                  title: k,
                  onClick: () => e.activate(g.id),
                  onAuxClick: (N) => h(N, g.id),
                  onMouseDown: (N) => {
                    N.button === 1 && N.preventDefault();
                  },
                  onKeyDown: (N) => p(N, y, g),
                  children: [
                    x && /* @__PURE__ */ i.jsx("span", { className: "project-tab-page", "data-tab-page": x.page, "aria-hidden": "true", children: x.page }),
                    /* @__PURE__ */ i.jsx(fC, { id: g.id, revision: g.revision, images: e.images }),
                    /* @__PURE__ */ i.jsx("span", { className: "project-tab-name", children: g.name }),
                    j ? /* @__PURE__ */ i.jsx("span", { className: "sr-only", children: `, ${j}` }) : null,
                    g.changed ? /* @__PURE__ */ i.jsx("span", { className: "project-tab-marker", "data-tab-marker": g.id, role: "img", "aria-label": f("tabs.changed") }) : null
                  ]
                }
              ),
              /* @__PURE__ */ i.jsx(
                Ei,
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
function hC(e, t) {
  let n = [], o = null;
  const r = (s) => {
    o = s, s(n);
  };
  return qe("project-tabs", t, /* @__PURE__ */ i.jsx(pC, { host: e, bind: r })), {
    setTabs(s) {
      n = s, o?.(s);
    }
  };
}
const mC = 3;
class gC {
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
    const s = { signal: this.listeners.signal }, a = (c) => (l) => {
      l.pointerId === this.pointerId && c(l);
    };
    window.addEventListener("pointermove", a((c) => this.place(c.clientX, c.clientY, !0)), s), window.addEventListener("pointerup", a((c) => this.release(c)), s), window.addEventListener("pointercancel", a(() => this.cancel()), s), window.addEventListener("lostpointercapture", a(() => this.cancel()), { ...s, capture: !0 }), window.addEventListener("blur", () => this.cancel(), s), this.stage.capture(t.pointerId, !0);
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
    if (!r.moved && Math.hypot(t - this.start.x, n - this.start.y) <= mC) return;
    const s = this.stage.page(r.axis);
    if (!s) return this.cancel();
    r.moved = !0, r.pointer = { x: t, y: n }, r.position = this.stage.overRuler(r.axis, t, n) ? null : ry(r.axis === "vertical" ? t : n, s.from, s.scale, s.size), o && (this.saidRemoval = r.position === null, this.stage.draw(r));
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
let Lg = null;
const hl = /* @__PURE__ */ new Set();
function Sf(e) {
  Lg = e;
  for (const t of hl) t();
}
function vC(e) {
  return hl.add(e), () => {
    hl.delete(e);
  };
}
function $g(e) {
  switch (e.fault) {
    case "duplicate":
      return f("guides.duplicate");
    case "outside":
      return f("guides.outside", { size: ge(e.size) });
    case "tooMany":
      return f("guides.tooMany", { limit: ge(sy) });
    case "gone":
      return f("guides.gone");
    case "unreadable":
      return f("guides.unreadable");
  }
}
const Fc = (e) => f(e === "vertical" ? "guides.vertical" : "guides.horizontal");
function bC({ guide: e, outside: t, name: n, edit: o, refused: r, after: s }) {
  const a = Ax(e.position), [c, l] = m.useState(a), [d, u] = m.useState(null), p = m.useRef(!1), h = (g, y) => {
    if (p.current) return;
    if (g === a) return u(null);
    const x = Kp(g);
    if (x === e.position)
      return l(a), u(null);
    const w = x === null ? f("guides.notANumber") : o({ kind: "move", guide: e, position: x });
    if (w || x === null) {
      if (y) return u(w);
      l(a), u(null), w && r(w);
      return;
    }
    p.current = !0, y && s({ ...e, position: x });
  }, v = f("guides.position", { axis: Fc(e.axis) });
  return /* @__PURE__ */ i.jsxs(je, { gap: "xs", wrap: "nowrap", align: "flex-start", className: "guide-row", "data-guide": n, "data-axis": e.axis, children: [
    /* @__PURE__ */ i.jsx(J, { component: "span", size: "xs", className: "guide-axis", children: Fc(e.axis) }),
    /* @__PURE__ */ i.jsx(
      et,
      {
        size: "xs",
        className: "guide-position",
        inputMode: "decimal",
        autoComplete: "off",
        value: c,
        "data-untouched": c === a ? "" : void 0,
        "aria-label": v,
        error: d,
        description: t ? f("guides.outsidePage") : void 0,
        onChange: (g) => {
          l(g.currentTarget.value), u(null);
        },
        onBlur: (g) => h(g.currentTarget.value, !1),
        onKeyDown: (g) => {
          g.key === "Enter" ? (g.preventDefault(), h(g.currentTarget.value, !0)) : g.key === "Escape" && (g.preventDefault(), g.stopPropagation(), l(a), u(null));
        }
      }
    ),
    /* @__PURE__ */ i.jsx(
      pn,
      {
        type: "button",
        size: 30,
        variant: "subtle",
        color: "gray",
        className: "guide-remove",
        title: f("guides.remove"),
        "aria-label": f("guides.removeOne", { axis: Fc(e.axis), position: ge(e.position) }),
        onClick: () => {
          p.current = !0;
          const g = o({ kind: "remove", guide: e });
          g ? (p.current = !1, u(g)) : s(null);
        },
        children: /* @__PURE__ */ i.jsx("i", { className: "ph ph-trash", "aria-hidden": "true" })
      }
    )
  ] });
}
function yC({ edit: e }) {
  const [t, n] = m.useState("vertical"), [o, r] = m.useState(""), [s, a] = m.useState(null);
  return /* @__PURE__ */ i.jsxs("form", { className: "guide-add", onSubmit: (c) => {
    c.preventDefault();
    const l = Kp(o), d = l === null ? f("guides.notANumber") : e({ kind: "add", axis: t, position: l });
    a(d), d || r("");
  }, children: [
    /* @__PURE__ */ i.jsx(
      wo,
      {
        id: "guide-axis",
        size: "xs",
        fullWidth: !0,
        value: t,
        "aria-label": f("guides.direction"),
        onChange: (c) => {
          n(c === "horizontal" ? "horizontal" : "vertical"), a(null);
        },
        data: [{ value: "vertical", label: f("guides.vertical") }, { value: "horizontal", label: f("guides.horizontal") }]
      }
    ),
    /* @__PURE__ */ i.jsx(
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
        onChange: (c) => {
          r(c.currentTarget.value), a(null);
        }
      }
    ),
    /* @__PURE__ */ i.jsx(re, { id: "guide-add", type: "submit", size: "xs", variant: "default", fullWidth: !0, children: f("guides.add") })
  ] });
}
function xC({ edit: e, refused: t }) {
  Ae();
  const n = m.useSyncExternalStore(vC, () => Lg), { rulers: o } = m.useSyncExternalStore(jp, Ko), r = m.useRef(null), s = m.useRef(null);
  if (m.useEffect(() => {
    const p = s.current;
    if (!p || !r.current) return;
    s.current = null;
    const h = [...r.current.querySelectorAll(".guide-row")];
    (("row" in p ? h.find((y) => y.dataset.guide === p.row) : h[Math.min(p.index, h.length - 1)])?.querySelector("row" in p ? "input" : ".guide-remove") ?? r.current.querySelector("#guide-new-position"))?.focus();
  }), !n) return null;
  const { canvas: a } = n, c = Bl(a), l = /* @__PURE__ */ new Map(), d = [...c].sort((p, h) => p.axis === h.axis ? p.position - h.position : p.axis === "vertical" ? -1 : 1).map((p) => {
    const h = `${p.axis}:${p.position}`, v = l.get(h) ?? 0;
    return l.set(h, v + 1), { guide: p, name: `${h}:${v}` };
  }), u = ay(a);
  return /* @__PURE__ */ i.jsxs(pe, { ref: r, gap: "xs", id: "guides-panel", children: [
    /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: f("guides.hint") }),
    !o && /* @__PURE__ */ i.jsx(
      re,
      {
        id: "guides-show-rulers",
        type: "button",
        size: "xs",
        variant: "subtle",
        leftSection: /* @__PURE__ */ i.jsx("i", { className: "ph ph-ruler", "aria-hidden": "true" }),
        onClick: () => wi("rulers"),
        children: f("view.rulers")
      }
    ),
    u ? /* @__PURE__ */ i.jsx(J, { size: "xs", role: "status", children: f("guides.unreadable") }) : /* @__PURE__ */ i.jsx(yC, { edit: e }, vo()),
    d.length > 0 && /* @__PURE__ */ i.jsx("div", { role: "group", "aria-label": f("guides.section"), className: "guide-list", children: d.map(({ guide: p, name: h }, v) => /* @__PURE__ */ i.jsx(
      bC,
      {
        name: h,
        guide: p,
        outside: !Vl(a, p),
        edit: e,
        refused: t,
        after: (g) => {
          s.current = g ? { row: `${g.axis}:${g.position}:0` } : { index: v };
        }
      },
      `${vo()}:${h}`
    )) }),
    (d.length > 0 || u) && /* @__PURE__ */ i.jsx(
      re,
      {
        id: "guides-clear",
        type: "button",
        size: "xs",
        variant: "subtle",
        onClick: () => {
          e({ kind: "clear", guides: c }), s.current = { index: 0 };
        },
        children: f("guides.clear")
      }
    )
  ] }, n.page);
}
function wC(e, t, n) {
  return qe("guide-panel", e, /* @__PURE__ */ i.jsx(xC, { edit: t, refused: n }));
}
const kf = 6, jC = 3, Jt = 1e-6, cr = { guide: 0, margin: 1, page: 2, layer: 3 };
function Dg(e, t, n, o, r) {
  for (const s of e) {
    if (s.visible === !1 || t.has(s.id)) continue;
    const { transform: a } = s, c = a.rotation ?? 0;
    r.push($d({ x: a.x + n, y: a.y + o, width: a.width, height: a.height, rotation: c })), s.type === "group" && c === 0 && !a.flipHorizontal && !a.flipVertical && Dg(s.children ?? [], t, n + a.x, o + a.y, r);
  }
  return r;
}
function Cf(e, t, n) {
  const o = [];
  for (const s of e.filter(({ at: a }) => Number.isFinite(a)).sort((a, c) => a.at - c.at || a.rank - c.rank)) {
    const a = o[o.length - 1];
    !a || s.at - a.at > Jt ? o.push(s) : s.rank < a.rank && (o[o.length - 1] = s);
  }
  const r = (s) => s.filter(Number.isFinite).sort((a, c) => a - c);
  return { lines: o, starts: r(t), ends: r(n) };
}
function Og({ canvas: e, layers: t, moving: n, guides: o, margins: r }) {
  const { width: s, height: a } = e, c = (h) => [0, h / 2, h].map((v) => ({ at: v, rank: cr.page })), l = c(s), d = c(a);
  if (o)
    for (const h of Bl(e))
      Vl(e, h) && (h.axis === "vertical" ? l : d).push({ at: h.position, rank: cr.guide });
  const u = r ? iy(e) : null;
  if (u) {
    for (const h of [u.left, s - u.right]) l.push({ at: h, rank: cr.margin });
    for (const h of [u.top, a - u.bottom]) d.push({ at: h, rank: cr.margin });
  }
  const p = Dg(t, n, 0, 0, []);
  for (const h of p)
    for (const v of [0, 0.5, 1])
      l.push({ at: h.x + h.width * v, rank: cr.layer }), d.push({ at: h.y + h.height * v, rank: cr.layer });
  return {
    x: Cf(l, p.map((h) => h.x), p.map((h) => h.x + h.width)),
    y: Cf(d, p.map((h) => h.y), p.map((h) => h.y + h.height))
  };
}
function gs(e, t, n) {
  let o = 0, r = e.length;
  for (; o < r; ) {
    const s = o + r >> 1;
    n(e[s]) < t ? o = s + 1 : r = s;
  }
  return o;
}
const Ef = (e) => e;
function zg(e, { lines: t }, n) {
  let o = null;
  for (const [r, s] of e.entries()) {
    const a = gs(t, s, (c) => c.at);
    for (const c of [t[a - 1], t[a]]) {
      if (!c) continue;
      const l = Math.abs(c.at - s);
      l > n || (!o || l < o.distance - Jt || l <= o.distance + Jt && c.rank < o.rank) && (o = { edge: r, at: c.at, distance: l, rank: c.rank });
    }
  }
  return o;
}
function SC(e, { axis: t, at: n }) {
  const o = (t === "vertical" ? e.x : e.y).lines, r = o[gs(o, n - Jt, (s) => s.at)];
  return r !== void 0 && r.at <= n + Jt;
}
function Nf(e, t, n, o, r) {
  const s = [0, t / 2, t], a = zg(s.map((u) => e + u + n), o, r);
  if (a) {
    const u = a.at - (e + s[a.edge]), p = s.map((h) => e + h + u).flatMap((h) => {
      const v = o.lines[gs(o.lines, h - Jt, (g) => g.at)];
      return v && v.at <= h + Jt ? [v.at] : [];
    });
    return { delta: u, at: [...new Set(p)] };
  }
  const c = e + n, l = o.ends[gs(o.ends, c + r + Jt, Ef) - 1], d = o.starts[gs(o.starts, c + t - r - Jt, Ef)];
  if (l !== void 0 && d !== void 0 && d - l >= t) {
    const u = l + (d - l - t) / 2;
    if (Math.abs(u - c) <= r) return { delta: u - e, at: [l, d] };
  }
  return { delta: Math.round(n) + 0, at: [] };
}
const ml = (e, t) => [
  ...e.map((n) => ({ axis: "vertical", at: n })),
  ...t.map((n) => ({ axis: "horizontal", at: n }))
];
function kC(e, t, n, o, r) {
  if (!o) return { dx: Math.round(t) + 0, dy: Math.round(n) + 0, marks: [] };
  const s = Nf(e.x, e.width, t, o.x, r), a = Nf(e.y, e.height, n, o.y, r);
  return { dx: s.delta, dy: a.delta, marks: ml(s.at, a.at) };
}
function CC(e, t, n, o, { ratio: r, centre: s }, a, c) {
  const l = (h, v, g, y, x) => {
    if (g === 0 || v <= 0) return null;
    const w = g > 0 ? h + v : h, C = g > 0 ? h : h + v, j = zg(s ? [w + y, C - y] : [w + y], x, c);
    if (!j) return null;
    const k = j.edge === 0 ? j.at - w : C - j.at, N = 1 + g * k * (s ? 2 : 1) / v;
    return N * v < Math.min(1, v) ? null : { delta: k, at: j.at, distance: j.distance, factor: N };
  }, d = { x: t.includes("e") ? 1 : t.includes("w") ? -1 : 0, y: t.includes("s") ? 1 : t.includes("n") ? -1 : 0 };
  if (r && d.x && d.y && e.width > 0 && e.height > 0) {
    const h = s ? 2 : 1, v = 1 + d.x * n * h / e.width, g = 1 + d.y * o * h / e.height, y = Math.abs(v - 1) >= Math.abs(g - 1) ? v : g, x = (k, N, L) => k * (L - 1) * N / h, w = l(e.x, e.width, d.x, x(d.x, e.width, y), a.x), C = l(e.y, e.height, d.y, x(d.y, e.height, y), a.y), j = w && (!C || w.distance <= C.distance + Jt) ? w : C;
    return j ? {
      dx: x(d.x, e.width, j.factor),
      dy: x(d.y, e.height, j.factor),
      marks: ml(j === w ? [j.at] : [], j === w ? [] : [j.at])
    } : { dx: n, dy: o, marks: [] };
  }
  const u = l(e.x, e.width, d.x, n, a.x), p = l(e.y, e.height, d.y, o, a.y);
  return { dx: u?.delta ?? n, dy: p?.delta ?? o, marks: ml(u ? [u.at] : [], p ? [p.at] : []) };
}
function EC(e, t) {
  return t.filter(({ axis: n, at: o }) => {
    const [r, s] = n === "vertical" ? [e.x, e.width] : [e.y, e.height];
    return Math.abs(r - o) <= Jt || Math.abs(r + s - o) <= Jt;
  });
}
const gl = (e) => e.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase();
function NC(e) {
  return e.map((t) => ({
    item: t,
    text: gl(t.label),
    extra: gl(`${t.group} ${t.keywords ?? ""}`)
  }));
}
function Pf(e, t) {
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
function PC(e, t, n = 60) {
  const o = gl(t.trim()).split(/\s+/).filter(Boolean);
  if (!o.length) return e.slice(0, n).map((s) => s.item);
  const r = [];
  for (const { item: s, text: a, extra: c } of e) {
    let l = 0;
    for (const d of o)
      if (l += Math.min(Pf(a, d), 4 + Pf(c, d)), !Number.isFinite(l)) break;
    Number.isFinite(l) && r.push({ item: s, rank: l });
  }
  return r.sort((s, a) => s.rank - a.rank).slice(0, n).map((s) => s.item);
}
function TC(e) {
  return e === "canvas" ? f("shortcuts.canvasOnly") : e === "tabs" ? f("shortcuts.inTabs") : e === "tree" ? f("shortcuts.inTree") : e === "text" ? f("shortcuts.inText") : "";
}
function RC() {
  return /* @__PURE__ */ i.jsxs(pe, { gap: "sm", id: "shortcut-list", children: [
    Sp.map(({ id: e, label: t, bindings: n }) => /* @__PURE__ */ i.jsxs(je, { gap: "xs", justify: "space-between", className: "shortcut-row", children: [
      /* @__PURE__ */ i.jsx(J, { size: "sm", children: f(t) }),
      /* @__PURE__ */ i.jsx(je, { gap: 4, children: n.map(({ keys: o, scope: r }) => /* @__PURE__ */ i.jsxs("span", { className: "shortcut-binding", children: [
        TC(r),
        " ",
        /* @__PURE__ */ i.jsx(hs, { size: "sm", children: vu(o) })
      ] }, o)) })
    ] }, e)),
    /* @__PURE__ */ i.jsx(J, { size: "sm", children: f("canvas.resizeHelp") }),
    /* @__PURE__ */ i.jsx(J, { size: "sm", children: f("properties.scrub") }),
    /* @__PURE__ */ i.jsxs(je, { justify: "space-between", children: [
      /* @__PURE__ */ i.jsx(J, { size: "sm", children: f("canvas.zoomLabel") }),
      /* @__PURE__ */ i.jsxs(hs, { size: "sm", children: [
        vu("Mod"),
        " + ",
        f("shortcuts.wheel")
      ] })
    ] })
  ] });
}
function MC({ commands: e, choose: t }) {
  const [n, o] = m.useState(""), [r, s] = m.useState(0), a = m.useRef(null), c = m.useMemo(() => NC(e), [e]), l = m.useMemo(() => PC(c, n), [c, n]);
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
        "aria-label": f("commands.title"),
        placeholder: f("commands.placeholder"),
        leftSection: /* @__PURE__ */ i.jsx("i", { className: "ph ph-magnifying-glass", "aria-hidden": "true" }),
        onChange: (d) => {
          o(d.currentTarget.value), s(0);
        },
        onKeyDown: (d) => {
          d.nativeEvent.isComposing || !l.length || (d.key === "ArrowUp" || d.key === "ArrowDown" ? (d.preventDefault(), s((r + (d.key === "ArrowUp" ? -1 : 1) + l.length) % l.length)) : d.key === "Enter" && l[r] && (d.preventDefault(), t(l[r])));
        }
      }
    ),
    /* @__PURE__ */ i.jsx("div", { id: "command-results", ref: a, role: "listbox", "aria-label": f("commands.title"), children: l.map((d, u) => /* @__PURE__ */ i.jsxs(
      kn,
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
          /* @__PURE__ */ i.jsx("i", { className: `ph ${d.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ i.jsx(J, { component: "span", size: "sm", truncate: !0, title: d.label, children: d.label }),
          /* @__PURE__ */ i.jsx(J, { component: "span", size: "xs", c: "dimmed", truncate: !0, children: d.group }),
          d.hint && /* @__PURE__ */ i.jsx(hs, { size: "xs", children: d.hint })
        ]
      },
      d.id
    )) }),
    !l.length && /* @__PURE__ */ i.jsx(J, { role: "status", size: "sm", c: "dimmed", children: f("commands.empty") }),
    /* @__PURE__ */ i.jsxs(je, { gap: "xs", justify: "flex-end", children: [
      /* @__PURE__ */ i.jsx(hs, { children: "↵" }),
      /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: f("commands.choose") }),
      /* @__PURE__ */ i.jsx(hs, { children: "Esc" }),
      /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: f("common.close") })
    ] })
  ] });
}
function IC(e) {
  let t = !1, n = () => {
  };
  function o() {
    Ae();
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
        title: f(r === "shortcuts" ? "shortcuts.title" : "commands.title"),
        closeButtonProps: { "aria-label": f("common.close") },
        children: r === "shortcuts" ? /* @__PURE__ */ i.jsx(RC, {}) : r && /* @__PURE__ */ i.jsx(MC, { commands: r, choose: (c) => {
          a(), requestAnimationFrame(() => c.run());
        } })
      }
    );
  }
  return qe("command-palette", e, /* @__PURE__ */ i.jsx(o, {})), {
    isOpen: () => t,
    open: (r) => n(r),
    shortcuts: () => n("shortcuts")
  };
}
const Es = (e) => /* @__PURE__ */ i.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" }), Tf = {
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
function Fg({ kind: e, operation: t }) {
  return e === "undone" ? f("activity.undone") : e === "redone" ? f("activity.redone") : e === "batchApplied" ? f("activity.batch") : t && Object.hasOwn(Tf, t) ? f(Tf[t]) : f("activity.changed");
}
function _g(e) {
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
function AC() {
  Ae();
  const e = kp("agents");
  return e.length === 0 ? null : /* @__PURE__ */ i.jsxs("section", { className: "activity-presence", children: [
    /* @__PURE__ */ i.jsx("strong", { children: Ke("agents.connected", e.length) }),
    /* @__PURE__ */ i.jsx("ul", { children: e.map(({ name: t, tool: n }, o) => /* @__PURE__ */ i.jsxs("li", { children: [
      Es(n ? "pulse" : "robot"),
      /* @__PURE__ */ i.jsx("bdi", { title: t, children: t || f("activity.agent") }),
      n && /* @__PURE__ */ i.jsx("bdi", { className: "activity-tool", title: n, children: n })
    ] }, o)) })
  ] });
}
function Bg(e) {
  const t = e === "pseudo" ? "en" : e;
  return {
    short: new Intl.DateTimeFormat(t, { timeStyle: "medium" }),
    full: new Intl.DateTimeFormat(t, { dateStyle: "medium", timeStyle: "medium" })
  };
}
const LC = m.memo(function({ entry: t, workspace: n, dates: o, onAction: r }) {
  Ae();
  const s = m.useId(), a = t.source === "cli" ? "cli" : t.actor.kind, c = _g(a), l = a === "human" && t.actor.detail === "reference UI" ? null : t.actor.detail, d = t.recordedAt ? new Date(t.recordedAt) : null, u = t.layerName || t.layerId, p = t.actor.kind === "agent" && (t.kind === "applied" || t.kind === "batchApplied"), h = u && f("activity.focus", { layer: u });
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
          a === "cli" && t.actor.kind === "agent" && /* @__PURE__ */ i.jsx("span", { className: "activity-badge", children: f("activity.agent") }),
          l && l !== c && /* @__PURE__ */ i.jsx("bdi", { className: "activity-name", title: l, children: l }),
          d && Number.isFinite(d.valueOf()) && /* @__PURE__ */ i.jsx("time", { dateTime: d.toISOString(), title: o.full.format(d), children: o.short.format(d) })
        ] }),
        n && /* @__PURE__ */ i.jsx("bdi", { className: "activity-project", title: t.project, children: t.projectName || t.project }),
        /* @__PURE__ */ i.jsx("strong", { className: "activity-operation", children: Fg(t) }),
        t.layerId && h && /* @__PURE__ */ i.jsx(
          re,
          {
            className: "activity-focus",
            type: "button",
            size: "compact-xs",
            color: "gray",
            variant: "subtle",
            title: t.canFocus ? h : f("activity.layerMissing"),
            "aria-label": h,
            disabled: !t.canFocus,
            leftSection: Es("crosshair"),
            onClick: () => {
              r?.(), bu().focus(t);
            },
            children: /* @__PURE__ */ i.jsx("bdi", { children: u })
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
              leftSection: Es("arrow-counter-clockwise"),
              onClick: () => {
                r?.(), bu().undo(t);
              },
              children: f("activity.undo")
            }
          ),
          !t.canUndo && /* @__PURE__ */ i.jsx("small", { id: s, children: f(t.canUndo === void 0 ? "activity.unsupported" : "activity.laterChanges") })
        ] })
      ]
    }
  );
});
function Vg({ scope: e, onAction: t }) {
  Ae();
  const n = kp(e), o = vo(), r = m.useMemo(() => Bg(o), [o]);
  return /* @__PURE__ */ i.jsxs("div", { className: "activity-view", children: [
    /* @__PURE__ */ i.jsx(AC, {}),
    n.length === 0 ? /* @__PURE__ */ i.jsxs("p", { className: "activity-empty", children: [
      Es("pulse"),
      f(e === "workspace" ? "activity.emptyWorkspace" : "activity.emptyProject")
    ] }) : /* @__PURE__ */ i.jsx("ol", { className: "activity-feed", "aria-label": f(e === "workspace" ? "activity.workspace" : "activity.tab"), children: n.map((s) => /* @__PURE__ */ i.jsx(
      LC,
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
function $C() {
  Ae();
  const [e, t] = m.useState(!1), n = m.useCallback(() => t(!1), []);
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx(
      re,
      {
        id: "home-activity-toggle",
        type: "button",
        variant: "default",
        leftSection: Es("pulse"),
        "aria-haspopup": "dialog",
        "aria-expanded": e,
        onClick: () => t(!0),
        children: f("activity.tab")
      }
    ),
    /* @__PURE__ */ i.jsx(
      pt,
      {
        opened: e,
        onClose: n,
        title: f("activity.workspace"),
        closeButtonProps: { "aria-label": f("common.close") },
        size: "sm",
        centered: !0,
        children: e && /* @__PURE__ */ i.jsx("div", { id: "home-activity", children: /* @__PURE__ */ i.jsx(Vg, { scope: "workspace", onAction: n }) })
      }
    )
  ] });
}
const ho = (e) => /* @__PURE__ */ i.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" });
function Ns(e) {
  return e.name ?? (e.type === "text" ? e.text : e.type) ?? e.type;
}
function DC(e) {
  return e.type === "shape" ? { rect: "ph-square", ellipse: "ph-circle", line: "ph-line-segment", path: "ph-bezier-curve" }[Hl(e) ?? ""] ?? "ph-shapes" : { text: "ph-text-t", image: "ph-image", svg: "ph-pen-nib", group: "ph-stack" }[e.type] ?? "ph-square";
}
function OC({ layer: e, offset: t, source: n }) {
  const o = m.useRef(null), r = m.useRef(n);
  r.current = n;
  const s = n && cy(e) ? ly(e, n, t) : null, [a, c] = m.useState(!1), [l, d] = m.useState(() => s ? yu(s) : null);
  return m.useEffect(() => {
    if (!o.current || typeof IntersectionObserver > "u") return;
    const u = new IntersectionObserver((p) => c(p.some((h) => h.isIntersecting)));
    return u.observe(o.current), () => u.disconnect();
  }, []), m.useEffect(() => {
    if (!s) {
      d(null);
      return;
    }
    const u = yu(s);
    if (u) {
      d(u);
      return;
    }
    if (!a) return;
    const p = n.project;
    return dy(p, s, () => {
      const h = r.current;
      return h && h.project === p ? uy(e, h, t) : null;
    }, d);
  }, [s, a]), /* @__PURE__ */ i.jsxs(ae, { ref: o, className: "layer-icon", "data-thumbnail": l ? "" : void 0, children: [
    ho(DC(e)),
    l ? /* @__PURE__ */ i.jsx("img", { className: "layer-thumb", src: l, alt: "", draggable: !1 }) : null
  ] });
}
function xa({ name: e, label: t }) {
  return /* @__PURE__ */ i.jsx("span", { className: "layer-mark", role: "img", title: f(t), "aria-label": f(t), children: ho(e) });
}
function zC({ layer: e, finish: t }) {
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
      defaultValue: Ns(e),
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
function FC({ layer: e, depth: t, parent: n, offset: o, inheritedGuard: r, snapshot: s, commands: a, elementProps: c, renaming: l, startRename: d, finishRename: u, expanded: p, hasChildren: h, toggleExpanded: v }) {
  const [g, y] = m.useState(!1), [x, w] = m.useState(!1), C = m.useRef(null);
  m.useEffect(() => () => {
    C.current && clearTimeout(C.current.timer);
  }, []);
  const j = s.selectedIds.includes(e.id), k = !r && ws(e), N = r || !!Ka(e), L = !r && !e.protected && !e.readOnly, O = ($, R) => {
    j || a.select(e.id, !1), a.contextMenu?.(e.id, $, R);
  }, T = () => {
    C.current && clearTimeout(C.current.timer);
  };
  return /* @__PURE__ */ i.jsx(
    ae,
    {
      ...c,
      className: `${c.className} layer${j ? " selected" : ""}${N ? " guarded" : ""}${e.visible === !1 ? " hidden-layer" : ""}${g ? " dragging" : ""}${x ? " drop-target" : ""}`,
      "data-id": e.id,
      "data-type": e.type,
      "data-parent": n ?? "",
      style: { ...c.style, "--layer-depth": t },
      draggable: k,
      onClick: ($) => {
        if (C.current?.fired) {
          C.current = null;
          return;
        }
        c.onClick($), a.select(e.id, $.shiftKey || $.ctrlKey || $.metaKey);
      },
      onContextMenu: ($) => {
        $.preventDefault(), O($.clientX, $.clientY);
      },
      onPointerDown: ($) => {
        if ($.pointerType !== "touch" || !a.contextMenu) return;
        T();
        const R = $.clientX, B = $.clientY;
        C.current = { x: R, y: B, fired: !1, timer: setTimeout(() => {
          C.current && (C.current.fired = !0), O(R, B);
        }, 450) };
      },
      onPointerMove: ($) => {
        C.current && Math.hypot($.clientX - C.current.x, $.clientY - C.current.y) > 8 && T();
      },
      onPointerUp: T,
      onPointerCancel: T,
      onDragStart: ($) => {
        $.dataTransfer.setData("text/plain", e.id), y(!0);
      },
      onDragEnd: () => {
        y(!1), w(!1);
      },
      onDragOver: ($) => {
        $.preventDefault(), w(!0);
      },
      onDragLeave: () => w(!1),
      onDrop: ($) => {
        $.preventDefault(), w(!1);
        const R = $.dataTransfer.getData("text/plain");
        if (!R || R === e.id || !s.document) return;
        const B = Be(Ie(s.document)), F = n ? B.find((V) => V.layer.id === n)?.layer : null, _ = F?.type === "group" ? F.children ?? [] : Ie(s.document), D = Math.max(0, _.findIndex((V) => V.id === e.id) + 1);
        a.reorder(R, e.id, e.type === "group" ? { at: "in", parent: e.id } : n ? { at: "in", parent: n, index: D } : { at: "root", index: D });
      },
      children: /* @__PURE__ */ i.jsxs(je, { gap: 6, wrap: "nowrap", children: [
        h ? /* @__PURE__ */ i.jsx(
          pn,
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
              $.stopPropagation(), v();
            },
            children: ho(p ? "ph-caret-down" : "ph-caret-right")
          }
        ) : /* @__PURE__ */ i.jsx("span", { className: "layer-caret", "aria-hidden": "true" }),
        /* @__PURE__ */ i.jsx(OC, { layer: e, offset: o, source: s.thumbnails ?? null }),
        /* @__PURE__ */ i.jsx(ae, { style: { flex: 1, minWidth: 0 }, children: l ? /* @__PURE__ */ i.jsx(zC, { layer: e, finish: ($) => {
          u(), $ !== null && $ !== (e.name ?? "") && a.rename(e.id, $);
        } }) : /* @__PURE__ */ i.jsx(
          J,
          {
            component: "span",
            className: "name",
            size: "sm",
            truncate: !0,
            title: Ka(e) ?? f("layers.renameHint"),
            onDoubleClick: ($) => {
              $.stopPropagation(), k && d();
            },
            children: Ns(e)
          }
        ) }),
        /* @__PURE__ */ i.jsx("span", { className: "layer-slot", children: L ? /* @__PURE__ */ i.jsx(
          pn,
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
            children: ho(e.locked ? "ph-lock" : "ph-lock-open")
          }
        ) : e.protected ? /* @__PURE__ */ i.jsx(xa, { name: "ph-shield-check", label: "layers.protectedMark" }) : e.readOnly ? /* @__PURE__ */ i.jsx(xa, { name: "ph-shield", label: "layers.readOnlyMark" }) : e.locked ? /* @__PURE__ */ i.jsx(xa, { name: "ph-lock", label: "layers.lockedMark" }) : null }),
        /* @__PURE__ */ i.jsx("span", { className: "layer-slot", children: k ? /* @__PURE__ */ i.jsx(
          pn,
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
            children: ho(e.visible === !1 ? "ph-eye-slash" : "ph-eye")
          }
        ) : e.visible === !1 ? /* @__PURE__ */ i.jsx(xa, { name: "ph-eye-slash", label: "layers.hiddenMark" }) : null })
      ] })
    }
  );
}
function _C({ snapshot: e, commands: t }) {
  Ae();
  const [n, o] = m.useState(null), [r, s] = m.useState({}), a = e.document ? Ie(e.document) : [], c = m.useMemo(() => {
    const p = e.query.trim().toLowerCase(), h = (y) => Ns(y).toLowerCase().includes(p) || y.type === "group" && (y.children ?? []).some(h), v = (y, x) => {
      const w = y.transform;
      return x && !w.rotation && !w.flipHorizontal && !w.flipVertical ? { x: x.x + w.x, y: x.y + w.y } : null;
    }, g = (y, x, w, C) => [...y].reverse().filter((j) => !p || h(j)).map((j) => ({
      value: j.id,
      label: Ns(j),
      layer: j,
      parent: x,
      guarded: w,
      offset: C,
      ...j.type === "group" ? { children: g(j.children ?? [], j.id, w || !ws(j), v(j, C)) } : {}
    }));
    return g(e.document ? Ie(e.document) : [], null, !1, { x: 0, y: 0 });
  }, [e.document, e.query]), l = m.useMemo(() => {
    const p = /* @__PURE__ */ new Map(), h = (v) => {
      for (const g of v)
        p.set(g.value, g), g.children && h(g.children);
    };
    return h(c), p;
  }, [c]), d = m.useMemo(() => Object.fromEntries([...l.keys()].map((p) => [p, r[p] ?? !0])), [l, r]), u = Zm({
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
    ec,
    {
      id: "layers",
      "aria-label": f("layers.tab"),
      data: c,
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
        const v = l.get(h.dataset.value ?? "");
        if (v && (p.key === "F2" && (p.preventDefault(), p.stopPropagation(), !v.guarded && ws(v.layer) && o(v.value)), (p.key === "Enter" || p.key === " ") && (p.preventDefault(), p.stopPropagation(), t.select(v.value, p.shiftKey || p.ctrlKey || p.metaKey)), p.key === "F10" && p.shiftKey)) {
          p.preventDefault(), p.stopPropagation(), e.selectedIds.includes(v.value) || t.select(v.value, !1);
          const g = (h.classList.contains("layer") ? h : h.querySelector(".layer")).getBoundingClientRect();
          t.contextMenu?.(v.value, g.left + 24, g.top + 24);
        }
      },
      renderNode: ({ node: p, level: h, elementProps: v, expanded: g, hasChildren: y }) => {
        const { layer: x, parent: w, guarded: C, offset: j } = p;
        return /* @__PURE__ */ i.jsx(
          FC,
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
            hasChildren: y,
            toggleExpanded: () => u.toggleExpanded(x.id)
          }
        );
      }
    }
  ) : /* @__PURE__ */ i.jsx(ae, { component: "ul", id: "layers", role: "tree", "aria-label": f("layers.tab"), m: 0, p: 0, style: { listStyle: "none" }, children: /* @__PURE__ */ i.jsx(ae, { component: "li", className: `layers-empty${a.length ? " compact" : ""}`, p: "md", children: /* @__PURE__ */ i.jsxs(pe, { gap: "xs", align: "center", children: [
    /* @__PURE__ */ i.jsx(ae, { children: ho(a.length ? "ph-magnifying-glass" : "ph-stack-simple") }),
    /* @__PURE__ */ i.jsx(J, { fw: 600, children: f(a.length ? "layers.noMatching" : "layers.none") }),
    /* @__PURE__ */ i.jsx(J, { size: "sm", c: "dimmed", children: f(a.length ? "layers.trySearch" : "layers.emptyHint") })
  ] }) }) });
}
function BC({ snapshot: e }) {
  Ae();
  const t = [...e.history?.entries ?? []].reverse(), n = e.history?.position ?? 0, o = t.find((c) => c.position === n), r = vo(), s = m.useMemo(() => Bg(r), [r]), a = new Map(e.document ? Be(Ie(e.document)).map(({ layer: c }) => [c.id, Ns(c).slice(0, 100)]) : []);
  return /* @__PURE__ */ i.jsxs(ae, { component: "ol", id: "history", m: 0, children: [
    t.length === 0 ? /* @__PURE__ */ i.jsx(ae, { component: "li", className: "history-empty", children: /* @__PURE__ */ i.jsx(J, { size: "sm", c: "dimmed", children: f("history.empty") }) }) : null,
    t.map((c) => {
      const l = c.position > n, d = c === o, u = c.recordedAt ? new Date(c.recordedAt) : null, p = Fg({ kind: c.kind, operation: c.operation?.op }), h = c.outcome, v = [.../* @__PURE__ */ new Set([...h?.created ?? [], ...h?.changed ?? [], ...h?.removed ?? []])], g = v.length === 1 ? a.get(v[0]) : null, y = g ? `${p} · ${g}` : p, x = c.actor.detail === "reference UI" ? null : c.actor.detail, w = [_g(c.actor.kind), x].filter(Boolean).join(" · ");
      return /* @__PURE__ */ i.jsxs(
        ae,
        {
          component: "li",
          "aria-current": d ? "step" : void 0,
          className: `history-entry${l ? " undone" : ""}${d ? " current" : ""}`,
          children: [
            /* @__PURE__ */ i.jsx("span", { className: "history-position", children: c.position }),
            /* @__PURE__ */ i.jsxs("span", { className: "history-text", children: [
              /* @__PURE__ */ i.jsx(J, { component: "span", className: "history-kind", size: "sm", truncate: !0, title: y, children: p }),
              g && /* @__PURE__ */ i.jsx(J, { component: "span", size: "xs", truncate: !0, title: g, children: g }),
              /* @__PURE__ */ i.jsxs(J, { component: "span", className: "history-actor", size: "xs", truncate: !0, title: w, children: [
                w,
                u && Number.isFinite(u.getTime()) ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
                  " · ",
                  /* @__PURE__ */ i.jsx(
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
            d ? /* @__PURE__ */ i.jsx("span", { className: "history-now", children: f("history.current") }) : null
          ]
        },
        c.transaction
      );
    })
  ] });
}
function VC({ snapshot: e, commands: t }) {
  Ae();
  const [n, o] = m.useState(e.dock ?? "properties");
  m.useEffect(() => {
    e.dock && o(e.dock);
  }, [e.dock]);
  const r = e.document ? Be(Ie(e.document)) : [], s = r.filter((d) => e.selectedIds.includes(d.layer.id)), a = s.length > 0 && s.every((d) => {
    if (!ws(d.layer)) return !1;
    let u = d.parent;
    for (; u; ) {
      const p = r.find((h) => h.layer.id === u);
      if (!p || !ws(p.layer)) return !1;
      u = p.parent;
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
        /* @__PURE__ */ i.jsxs(gt.List, { "aria-label": f("structure.tabsLabel"), children: [
          /* @__PURE__ */ i.jsx(gt.Tab, { id: "properties-tab", value: "properties", children: f("properties.tab") }),
          /* @__PURE__ */ i.jsx(gt.Tab, { id: "layers-tab", value: "layers", children: f("layers.tab") }),
          /* @__PURE__ */ i.jsx(gt.Tab, { id: "history-tab", value: "history", children: f("history.tab") }),
          /* @__PURE__ */ i.jsx(gt.Tab, { id: "activity-tab", value: "activity", "aria-controls": "activity-view", children: f("activity.tab") })
        ] }),
        /* @__PURE__ */ i.jsx(gt.Panel, { value: "properties", id: "properties-panel", className: "dock-view", children: /* @__PURE__ */ i.jsx("div", { id: "advanced-inspector" }) }),
        /* @__PURE__ */ i.jsx(gt.Panel, { value: "layers", id: "layers-view", className: "dock-view", children: /* @__PURE__ */ i.jsxs(pe, { className: "layers-content", gap: "xs", children: [
          /* @__PURE__ */ i.jsx(
            et,
            {
              id: "layer-search",
              value: e.query,
              disabled: Rf(e.document),
              placeholder: f(Rf(e.document) ? "layers.noSearch" : "layers.searchPlaceholder"),
              "aria-label": f("layers.searchPlaceholder"),
              onChange: (d) => t.setQuery(d.currentTarget.value)
            }
          ),
          /* @__PURE__ */ i.jsx(_C, { snapshot: e, commands: t }),
          /* @__PURE__ */ i.jsxs(je, { className: "structure-actions", gap: "xs", wrap: "nowrap", hidden: !a, children: [
            /* @__PURE__ */ i.jsx(
              re,
              {
                id: "group-layers",
                variant: "default",
                size: "xs",
                hidden: !c,
                disabled: !c,
                leftSection: ho("ph-stack"),
                onClick: t.groupSelection,
                children: f("layers.groupButton")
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
                leftSection: ho("ph-trash"),
                onClick: t.deleteSelection,
                children: f("layers.deleteButton")
              }
            )
          ] })
        ] }) }),
        /* @__PURE__ */ i.jsx(gt.Panel, { value: "history", id: "history-view", className: "dock-view", children: /* @__PURE__ */ i.jsx(BC, { snapshot: e }) }),
        /* @__PURE__ */ i.jsx(gt.Panel, { value: "activity", id: "activity-view", "aria-labelledby": "activity-tab", className: "dock-view", children: n === "activity" && /* @__PURE__ */ i.jsx(Vg, { scope: "project" }) })
      ]
    }
  );
}
function Rf(e) {
  return !e || Ie(e).length === 0;
}
function HC(e, t, n) {
  let o = (a) => {
  };
  function r() {
    const [a, c] = m.useState(t);
    return m.useEffect(() => (o = (l) => c({ ...l }), () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ i.jsx(VC, { snapshot: a, commands: n });
  }
  const s = qe("structure", e, /* @__PURE__ */ i.jsx(r, {}));
  return { setSnapshot: (a) => o(a), destroy: s };
}
function Hg(e) {
  return typeof e != "string" || !/^#[\da-f]{6}([\da-f]{2})?$/i.test(e) ? null : e.toLowerCase().replace(/^(#[\da-f]{6})ff$/, "$1");
}
function qC(e) {
  const t = /* @__PURE__ */ new Set(), n = (r) => {
    const s = Hg(r);
    s && t.add(s);
  }, o = (r) => {
    if (typeof r == "string" && n(r), r && typeof r == "object" && "stops" in r && Array.isArray(r.stops))
      for (const s of r.stops) n(s?.color);
  };
  o(e.canvas.background);
  for (const { layer: r } of Be(Ie(e))) {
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
function UC(e, t) {
  const n = Hg(t);
  return n ? [n, ...e.filter((o) => o !== n)].slice(0, 8) : e;
}
let vl = [], si = null, qg = null;
function Ug(e) {
  si !== e && (si = e, qg = null);
}
function WC({ choose: e }) {
  const t = qg ??= si ? qC(si) : [];
  return /* @__PURE__ */ i.jsx(Nn.Autosize, { mah: 144, children: [["recent", vl], ["document", t]].map(([n, o]) => o.length > 0 && /* @__PURE__ */ i.jsxs(pe, { gap: 4, mb: 4, "data-swatches": n, children: [
    /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: f(n === "recent" ? "paint.recent" : "paint.document") }),
    /* @__PURE__ */ i.jsx(je, { gap: 4, role: "group", "aria-label": f(n === "recent" ? "paint.recent" : "paint.document"), children: o.map((r) => /* @__PURE__ */ i.jsx(
      Xo,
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
const Mf = /^#[\da-f]{6}(?:[\da-f]{2})?$/i;
function If(e) {
  return typeof e == "string" ? e : JSON.stringify(e, null, 2);
}
function ai(e) {
  return Array.isArray(e) ? `[${e.map(ai).join(",")}]` : e && typeof e == "object" ? `{${Object.keys(e).sort().map(
    (t) => `${JSON.stringify(t)}:${ai(e[t])}`
  ).join(",")}}` : JSON.stringify(e);
}
function Af(e, t) {
  if (typeof e == "string" && typeof t == "string") {
    const n = (o) => {
      const r = /^#([\da-f]{6})([\da-f]{2})?$/i.exec(o);
      return r ? `${r[1].toLowerCase()}${(r[2] ?? "ff").toLowerCase()}` : o;
    };
    return n(e) === n(t);
  }
  return ai(e) === ai(t);
}
function Wg({ id: e, label: t, value: n, className: o, compact: r = !1, disabled: s = !1, onCommit: a, badText: c, onBadText: l, clear: d }) {
  Ae();
  const u = typeof n == "string" ? n : "#000000", [p, h] = m.useState(typeof n == "string" || c !== void 0 ? "solid" : "json"), [v, g] = m.useState(c ?? u), [y, x] = m.useState(If(n)), [w, C] = m.useState(c !== void 0), [j, k] = m.useState(""), [N, L] = m.useState(!1), [O, T] = m.useState(!1), $ = m.useRef(n);
  m.useEffect(() => {
    l?.(p === "solid" && !Mf.test(v.trim()) ? v : void 0);
  }, [p, v]);
  function R(D) {
    let V = D.trim();
    if (!Mf.test(V)) {
      C(!0);
      return;
    }
    C(!1), typeof $.current == "string" && /^#[\da-f]{6}$/i.test($.current) && /^#([\da-f]{6})ff$/i.test(V) && (V = V.slice(0, 7)), k(""), !Af($.current, V) && (vl = UC(vl, V), $.current = V, a(V));
  }
  function B() {
    let D;
    try {
      D = JSON.parse(y);
    } catch {
      k(f("paint.jsonSyntaxError"));
      return;
    }
    if (!D || typeof D != "object" || Array.isArray(D) || !("kind" in D)) {
      k(f("paint.jsonObjectError"));
      return;
    }
    k("");
    const V = D;
    C(!1), !Af($.current, V) && ($.current = V, a(V));
  }
  const F = /* @__PURE__ */ i.jsxs(pe, { gap: "xs", className: "paint-input", "data-paint-editor": e, "data-unapplied-paint": w || void 0, children: [
    /* @__PURE__ */ i.jsx(
      wo,
      {
        "aria-label": t,
        value: p,
        onChange: (D) => h(D),
        data: [
          { value: "solid", label: f("paint.solid") },
          { value: "json", label: f("paint.json") }
        ],
        disabled: s,
        size: "xs"
      }
    ),
    p === "solid" ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
      /* @__PURE__ */ i.jsxs(je, { align: "end", wrap: "nowrap", gap: "xs", children: [
        /* @__PURE__ */ i.jsx(
          Ks,
          {
            id: `${e}-solid`,
            classNames: o ? { input: o } : void 0,
            label: t,
            value: v,
            format: "hexa",
            fixOnBlur: !1,
            disabled: s,
            onChange: (D) => g(D),
            onChangeEnd: R,
            onBlur: (D) => R(D.currentTarget.value),
            "aria-label": t,
            "data-paint-solid": e,
            rightSection: /* @__PURE__ */ i.jsx(
              pn,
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
      O && !s && /* @__PURE__ */ i.jsx(WC, { choose: (D) => {
        g(D), R(D), T(!1);
      } })
    ] }) : /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
      /* @__PURE__ */ i.jsx(
        Ho,
        {
          id: `${e}-json`,
          classNames: { input: o ? `${o} paint-json` : "paint-json" },
          label: t,
          value: y,
          onChange: (D) => {
            x(D.currentTarget.value), C(D.currentTarget.value !== If($.current));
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
        /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: f("paint.jsonHint") }),
        /* @__PURE__ */ i.jsxs(je, { gap: "xs", children: [
          /* @__PURE__ */ i.jsx(re, { id: `${e}-apply-json`, type: "button", size: "xs", variant: "light", disabled: s, onClick: B, children: f("paint.applyJson") }),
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
  if (!r) return F;
  const _ = typeof n == "string" ? { backgroundColor: n } : { background: "linear-gradient(135deg, var(--color-accent) 0 50%, var(--color-surface-subtle) 50% 100%)" };
  return /* @__PURE__ */ i.jsxs(
    _t,
    {
      id: e,
      opened: N,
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
        /* @__PURE__ */ i.jsx(_t.Target, { children: /* @__PURE__ */ i.jsx(
          pn,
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
            "data-unapplied-paint": w || void 0,
            onClick: () => L((D) => !D),
            children: /* @__PURE__ */ i.jsx("span", { className: "paint-swatch", "aria-hidden": "true", style: _ })
          }
        ) }),
        /* @__PURE__ */ i.jsx(_t.Dropdown, { className: "paint-popover", "data-paint-popover": e, children: F })
      ]
    }
  );
}
let KC = 0;
function Kg(e, t) {
  return qe(`paint-${++KC}`, e, /* @__PURE__ */ i.jsx(Wg, { ...t }));
}
let Gg = 0;
function nc(e) {
  return JSON.stringify([e.project, e.document, e.layer]);
}
function Yg(e) {
  const t = e.runs.every(yl) && e.runs.map((n) => n.text).join("") === e.text;
  return { capture: structuredClone(e), rows: e.runs.map((n) => ({ key: ++Gg, raw: structuredClone(n), legacy: !t || !yl(n) })), error: "", pending: !1 };
}
function bl(e = "") {
  return { key: ++Gg, raw: { text: e } };
}
function Oa(e) {
  return !e.legacy && !!e.raw && typeof e.raw == "object" && !Array.isArray(e.raw) && typeof e.raw.text == "string";
}
function yl(e) {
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
  return !(n != null && !GC(n));
}
function GC(e) {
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
function YC(e, t, n) {
  const o = structuredClone(e);
  return n === void 0 ? delete o[t] : o[t] = structuredClone(n), o;
}
function fr(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function _c(e, t) {
  return Object.fromEntries(Object.entries(structuredClone(e)).filter(([n]) => !t.includes(n)));
}
function Lf(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  for (const o of e) {
    if (!fr(o) || typeof o.offset != "number" || !Number.isFinite(o.offset)) continue;
    const r = o.offset;
    t.has(r) && n.add(r), t.set(r, o);
  }
  for (const o of n) t.delete(o);
  return t;
}
function XC(e, t) {
  if (!fr(e) || !fr(t) || e.kind !== t.kind || !["linear", "radial"].includes(String(t.kind))) return structuredClone(t);
  const n = t.kind === "radial", o = {
    ..._c(e, n ? ["kind", "center", "radius", "stops"] : ["kind", "angle", "stops"]),
    ...structuredClone(t)
  };
  if (Array.isArray(e.stops) && Array.isArray(t.stops)) {
    const r = Lf(e.stops), s = Lf(t.stops);
    o.stops = t.stops.map((a) => {
      if (!fr(a) || typeof a.offset != "number" || !s.has(a.offset)) return structuredClone(a);
      const c = r.get(a.offset);
      return { ...c ? _c(c, ["offset", "color", "alpha"]) : {}, ...structuredClone(a) };
    });
  }
  if (n && fr(e.center)) {
    const r = _c(e.center, ["x", "y"]);
    fr(t.center) ? o.center = { ...r, ...structuredClone(t.center) } : !Object.hasOwn(t, "center") && Object.keys(r).length && (o.center = { ...r, x: 0.5, y: 0.5 });
  }
  return o;
}
function xl(e) {
  return JSON.stringify(e.rows.map((t) => t.raw)) !== JSON.stringify(e.capture.runs);
}
function JC(e) {
  if (!xl(e)) return null;
  const t = e.rows.map((o) => structuredClone(o.raw)), n = { op: "update", id: e.capture.layer, runs: t };
  if (t.length && e.rows.every(Oa) && t.every(yl)) {
    const o = t.map((r) => r.text).join("");
    o !== e.capture.text && Object.assign(n, { text: o });
  }
  return n;
}
function ZC(e) {
  Ae();
  const [, t] = m.useState(0), n = m.useRef(null), o = nc(e.capture), r = e.drafts.get(o), s = e.disabled || !!r?.pending || !!r?.reconcile, a = () => t((g) => g + 1), c = (g) => requestAnimationFrame(() => {
    (n.current ?? [...document.querySelectorAll("[data-runs-editor]")].find((x) => x.dataset.runsIdentity === o))?.querySelector(g)?.focus();
  }), l = (g) => {
    e.drafts.set(o, g), a();
  }, d = () => {
    l(Yg(e.capture)), c("#runs-add");
  }, u = (g, y, x) => {
    if (!r || s) return;
    const w = r.rows[g];
    Oa(w) && (w.raw = YC(w.raw, y, x), r.error = "", l(r));
  };
  async function p() {
    if (!r || s || !xl(r)) return;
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
  function v(g, y, x, w, C) {
    const j = g[x], k = j != null, N = `run-${r.rows[y].key}-${x}`, L = `${f("runs.row", { number: y + 1 })}: ${f(w)}`;
    return /* @__PURE__ */ i.jsxs(pe, { gap: 4, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ i.jsx(
        vr,
        {
          "aria-label": `${L}: ${f("runs.mode")}`,
          label: f(w),
          size: "xs",
          value: k ? "value" : "inherit",
          data: [{ value: "inherit", label: f("runs.inherit") }, { value: "value", label: f("runs.override") }],
          disabled: s,
          onChange: (O) => u(y, x, O === "inherit" ? void 0 : C)
        }
      ),
      x === "fontFamily" ? /* @__PURE__ */ i.jsx(kk, { host: e.fonts, label: L, value: String(k ? j : C), disabled: s || !k, onCommit: (O) => u(y, x, O) }) : x === "fontStyle" ? /* @__PURE__ */ i.jsx(
        vr,
        {
          id: N,
          "aria-label": L,
          size: "xs",
          value: String(k ? j : C),
          disabled: s || !k,
          data: [{ value: "normal", label: f("runs.normal") }, { value: "italic", label: f("runs.italic") }],
          onChange: (O) => u(y, x, O)
        }
      ) : /* @__PURE__ */ i.jsx(
        et,
        {
          id: N,
          "aria-label": L,
          size: "xs",
          type: "number",
          value: String(k ? j : C),
          disabled: s || !k,
          onChange: (O) => {
            const T = O.currentTarget.value;
            u(y, x, T === "" ? "" : Number(T));
          }
        }
      )
    ] }, x);
  }
  return /* @__PURE__ */ i.jsx("div", { ref: n, className: "runs-editor", "data-runs-editor": !0, "data-runs-identity": o, onKeyDown: (g) => g.stopPropagation(), children: /* @__PURE__ */ i.jsxs(pe, { gap: "xs", children: [
    /* @__PURE__ */ i.jsx(J, { fw: 600, children: f("runs.title") }),
    /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: f("runs.help") }),
    r ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
      r.capture.version !== e.capture.version && /* @__PURE__ */ i.jsx(J, { size: "xs", c: "orange", role: "status", children: f("runs.conflict") }),
      /* @__PURE__ */ i.jsx(vt, { "aria-label": f("runs.title"), style: { tableLayout: "fixed", width: "100%" }, children: /* @__PURE__ */ i.jsx(vt.Tbody, { children: r.rows.map((g, y) => /* @__PURE__ */ i.jsx(vt.Tr, { "data-run-row": g.key, children: /* @__PURE__ */ i.jsx(vt.Td, { style: { padding: "8px 0" }, children: /* @__PURE__ */ i.jsxs(pe, { gap: "xs", children: [
        /* @__PURE__ */ i.jsxs(je, { justify: "space-between", gap: 4, children: [
          /* @__PURE__ */ i.jsx(J, { size: "sm", fw: 600, children: f("runs.row", { number: y + 1 }) }),
          /* @__PURE__ */ i.jsxs(je, { gap: 4, wrap: "wrap", children: [
            [[-1, "runs.up"], [1, "runs.down"]].map(([x, w]) => /* @__PURE__ */ i.jsx(
              re,
              {
                size: "compact-xs",
                variant: "subtle",
                "aria-label": `${f(w)}: ${y + 1}`,
                "data-run-move": x,
                disabled: s || y + x < 0 || y + x >= r.rows.length,
                onClick: () => {
                  [r.rows[y], r.rows[y + x]] = [r.rows[y + x], r.rows[y]], l(r), c(`[data-run-row="${g.key}"] textarea`);
                },
                children: f(w)
              },
              x
            )),
            /* @__PURE__ */ i.jsx(
              re,
              {
                size: "compact-xs",
                variant: "subtle",
                color: "red",
                "aria-label": `${f("runs.delete")}: ${y + 1}`,
                "data-run-delete": !0,
                disabled: s,
                onClick: () => {
                  r.rows.splice(y, 1), l(r), c(r.rows.length ? `[data-run-row="${r.rows[Math.min(y, r.rows.length - 1)].key}"] textarea` : "#runs-add");
                },
                children: f("runs.delete")
              }
            )
          ] })
        ] }),
        Oa(g) ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
          /* @__PURE__ */ i.jsx(
            Ho,
            {
              "data-run-text": !0,
              "aria-label": `${f("runs.text")}: ${y + 1}`,
              label: f("runs.text"),
              value: g.raw.text,
              autosize: !0,
              minRows: 2,
              disabled: s,
              onChange: (x) => u(y, "text", x.currentTarget.value)
            }
          ),
          /* @__PURE__ */ i.jsxs(zn, { cols: 2, spacing: "xs", children: [
            v(g.raw, y, "fontFamily", "editor.fontFamily", e.layer.fontFamily),
            v(g.raw, y, "fontSize", "properties.fontSize", e.layer.fontSize),
            v(g.raw, y, "fontWeight", "properties.weight", e.layer.fontWeight ?? 400),
            v(g.raw, y, "fontStyle", "properties.style", e.layer.fontStyle ?? "normal"),
            v(g.raw, y, "letterSpacing", "properties.letterSpacing", e.layer.letterSpacing ?? 0)
          ] }),
          /* @__PURE__ */ i.jsx(
            vr,
            {
              size: "xs",
              label: f("properties.colour"),
              "aria-label": `${f("runs.fillMode")}: ${y + 1}`,
              "data-run-fill-mode": !0,
              value: Object.hasOwn(g.raw, "color") ? g.raw.color === null ? "none" : "value" : "inherit",
              disabled: s,
              data: [{ value: "inherit", label: f("runs.inherit") }, { value: "none", label: f("runs.noFill") }, { value: "value", label: f("runs.override") }],
              onChange: (x) => u(y, "color", x === "inherit" ? void 0 : x === "none" ? null : e.layer.color ?? "#000000")
            }
          ),
          Object.hasOwn(g.raw, "color") && g.raw.color !== null && /* @__PURE__ */ i.jsx(
            Wg,
            {
              id: `run-${g.key}-paint`,
              label: `${f("properties.colour")}: ${y + 1}`,
              value: g.raw.color,
              disabled: s,
              onCommit: (x) => u(y, "color", XC(r.rows[y].raw.color, x))
            },
            `${g.key}-${typeof g.raw.color}`
          )
        ] }) : /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
          /* @__PURE__ */ i.jsx(J, { size: "xs", c: "orange", children: f("runs.unsupported") }),
          /* @__PURE__ */ i.jsx(Ho, { "aria-label": `${f("runs.raw")}: ${y + 1}`, value: JSON.stringify(g.raw, null, 2), readOnly: !0, autosize: !0, maxRows: 6 })
        ] })
      ] }) }) }, g.key)) }) }),
      /* @__PURE__ */ i.jsxs(je, { gap: "xs", children: [
        /* @__PURE__ */ i.jsx(re, { id: "runs-add", size: "xs", variant: "light", disabled: s, onClick: () => {
          const g = bl(r.rows.length === 0 && r.capture.runs.length === 0 ? r.capture.text : "");
          r.rows.push(g), l(r), c(`[data-run-row="${g.key}"] textarea`);
        }, children: f("runs.add") }),
        /* @__PURE__ */ i.jsx(re, { id: "runs-clear", size: "xs", variant: "light", disabled: s || !r.rows.length, onClick: () => {
          r.rows = [], l(r), c("#runs-add");
        }, children: f("runs.clear") }),
        r.rows.some((g) => !Oa(g)) && /* @__PURE__ */ i.jsx(re, { id: "runs-replace", size: "xs", variant: "light", disabled: s, onClick: () => {
          const g = bl(r.capture.text);
          r.rows = [g], l(r), c(`[data-run-row="${g.key}"] textarea`);
        }, children: f("runs.replace") })
      ] }),
      r.error && /* @__PURE__ */ i.jsx(J, { id: "runs-error", role: "alert", tabIndex: -1, size: "xs", c: "red", children: r.error }),
      (r.error || r.capture.version !== e.capture.version) && /* @__PURE__ */ i.jsx(re, { id: "runs-reload", size: "xs", variant: "light", disabled: r.pending, onClick: () => {
        h();
      }, children: f("runs.reload") }),
      /* @__PURE__ */ i.jsxs(je, { gap: "xs", children: [
        /* @__PURE__ */ i.jsx(re, { id: "runs-apply", size: "xs", disabled: s || !xl(r), loading: r.pending, onClick: () => {
          p();
        }, children: f("runs.apply") }),
        /* @__PURE__ */ i.jsx(re, { id: "runs-cancel", size: "xs", variant: "default", disabled: r.pending, onClick: () => {
          e.drafts.delete(o), a(), c("#runs-edit");
        }, children: f("runs.cancel") })
      ] })
    ] }) : /* @__PURE__ */ i.jsx(re, { id: "runs-edit", size: "xs", variant: "light", disabled: e.disabled, onClick: d, children: f("runs.edit") })
  ] }) });
}
let QC = 0;
function e1(e, t) {
  return qe(`text-runs-${++QC}`, e, /* @__PURE__ */ i.jsx(ZC, { ...t }));
}
function t1({ assets: e, value: t, disabled: n = !1, onChange: o, onUpload: r }) {
  Ae();
  const [s, a] = m.useState(null), [c, l] = m.useState(t);
  m.useEffect(() => l(t), [t]);
  const d = e.filter((p) => p.mediaType.startsWith("image/")), u = [
    { value: "", label: f("canvas.backgroundImageNone") },
    ...d.map((p) => ({
      value: p.id,
      label: `${p.path.split("/").at(-1) ?? p.path} (${p.mediaType})`
    }))
  ];
  return /* @__PURE__ */ i.jsxs(pe, { gap: "xs", className: "canvas-image-input", children: [
    /* @__PURE__ */ i.jsx(
      yo,
      {
        id: "canvas-background-image",
        label: f("canvas.backgroundImage"),
        value: c?.asset ?? "",
        data: u,
        disabled: n,
        onChange: (p) => {
          const h = p.currentTarget.value, v = h ? { asset: h, fit: c?.fit ?? "fill" } : null;
          l(v), o(v);
        }
      }
    ),
    /* @__PURE__ */ i.jsx(
      yo,
      {
        id: "canvas-background-image-fit",
        label: f("canvas.backgroundImageFit"),
        value: c?.fit ?? "fill",
        disabled: n || !c,
        data: [
          { value: "fill", label: f("canvas.imageFitFill") },
          { value: "contain", label: f("canvas.imageFitContain") },
          { value: "cover", label: f("canvas.imageFitCover") }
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
        _i,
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
          children: f("canvas.removeBackgroundImage")
        }
      ) : null
    ] })
  ] });
}
let n1 = 0;
function o1(e, t) {
  return qe(
    `canvas-image-${++n1}`,
    e,
    /* @__PURE__ */ i.jsx(t1, { ...t })
  );
}
const r1 = [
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
function s1({ value: e, disabled: t, onChange: n }) {
  return Ae(), /* @__PURE__ */ i.jsx(
    xo.Group,
    {
      id: "canvas-anchor-group",
      name: "canvas-anchor",
      value: e,
      onChange: (o) => n(o),
      children: /* @__PURE__ */ i.jsx(zn, { cols: 3, className: "canvas-size-anchor-grid", children: r1.map((o) => /* @__PURE__ */ i.jsx(
        xo,
        {
          value: o.value,
          label: /* @__PURE__ */ i.jsx("span", { title: f(o.key), children: o.glyph }),
          "aria-label": f(o.key),
          disabled: t,
          className: "canvas-anchor"
        },
        o.value
      )) })
    }
  );
}
function a1(e, t, n, o) {
  let r = (c, l) => {
  };
  function s() {
    const [c, l] = m.useState(t), [d, u] = m.useState(n);
    return m.useEffect(() => (r = (p, h) => {
      l(p), u(h);
    }, () => {
      r = () => {
      };
    }), []), /* @__PURE__ */ i.jsx(s1, { value: c, disabled: d, onChange: o });
  }
  const a = qe("canvas-anchor-picker", e, /* @__PURE__ */ i.jsx(s, {}));
  return { setState: (c, l) => r(c, l), destroy: a };
}
function i1(e, t, n, o) {
  const r = o.altKey ? 0.1 : o.shiftKey ? 10 : 1, s = e + Math.trunc(t / 3) * (n.step ?? 1) * r;
  return Math.max(n.min ?? -1 / 0, Math.min(n.max ?? 1 / 0, Number(s.toFixed(6))));
}
function c1(e, t, n, o, r) {
  const s = n.value, a = n.valueAsNumber;
  if (!Number.isFinite(a) || n.disabled || e.button !== 0 || !e.isPrimary) return () => {
  };
  e.preventDefault();
  const c = new AbortController(), l = { signal: c.signal }, d = (h) => {
    c.signal.aborted || (c.abort(), delete t.dataset.scrubbing, t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), !h || !n.isConnected || n.disabled || n.valueAsNumber === a ? n.value = s : r(n.value));
  }, u = () => d(!1), p = (h) => {
    if (h.pointerId !== e.pointerId) return;
    const v = h.clientX - e.clientX;
    n.value = Math.abs(v) < 3 ? s : String(i1(a, v, o, h));
  };
  return t.dataset.scrubbing = "", t.setPointerCapture(e.pointerId), t.addEventListener("pointermove", p, l), t.addEventListener("pointerup", (h) => {
    h.pointerId === e.pointerId && (p(h), d(!0));
  }, l), t.addEventListener("lostpointercapture", u, l), t.addEventListener("pointercancel", u, l), window.addEventListener("blur", u, l), window.addEventListener("keydown", (h) => {
    h.key === "Escape" && (h.preventDefault(), h.stopImmediatePropagation(), u());
  }, { ...l, capture: !0 }), u;
}
const br = (e) => typeof e == "function" ? e() : e;
function l1(e) {
  Ae();
  const t = br(e.label), n = e.title === void 0 ? void 0 : br(e.title), o = m.useRef(e.value), r = m.useRef(null), s = m.useRef(null);
  m.useEffect(() => () => s.current?.(), []);
  const a = (l) => {
    l !== o.current && (o.current = l, e.onCommit(l));
  };
  if (e.options)
    return /* @__PURE__ */ i.jsx(
      yo,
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
        data: e.options.map((l) => ({ value: l.value, label: br(l.label) })),
        classNames: e.className ? { input: e.className } : void 0,
        onChange: (l) => a(l.currentTarget.value)
      }
    );
  if (e.type === "textarea")
    return /* @__PURE__ */ i.jsx(
      Ho,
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
      title: f("properties.scrub"),
      onPointerDown: (l) => {
        !r.current || !e.scrub || (s.current?.(), s.current = c1(l.nativeEvent, l.currentTarget, r.current, e.scrub, a));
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
function d1(e) {
  Ae();
  const t = br(e.label), n = e.title === void 0 ? void 0 : br(e.title), o = /* @__PURE__ */ i.jsx(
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
  return e.tooltip ? /* @__PURE__ */ i.jsx(Jo, { label: t, openDelay: 350, position: "bottom", withArrow: !0, children: o }) : o;
}
let zd = 0;
function u1(e) {
  Ae();
  const [t, n] = m.useState(e.checked);
  return m.useEffect(() => {
    n(e.checked);
  }, [e.checked]), /* @__PURE__ */ i.jsx(
    gn,
    {
      id: e.id,
      label: br(e.label),
      checked: t,
      disabled: e.disabled,
      classNames: e.className ? { input: e.className } : void 0,
      onChange: (o) => {
        n(o.currentTarget.checked), e.onChange(o.currentTarget.checked);
      }
    }
  );
}
function vs(e, t) {
  return qe(`inspector-checkbox-${++zd}`, e, /* @__PURE__ */ i.jsx(u1, { ...t }));
}
function Et(e, t) {
  return qe(`inspector-field-${++zd}`, e, /* @__PURE__ */ i.jsx(l1, { ...t }));
}
function lt(e, t) {
  return qe(`inspector-button-${++zd}`, e, /* @__PURE__ */ i.jsx(d1, { ...t }));
}
const $f = {
  brightness: "brightness(1.45)",
  contrast: "contrast(2)",
  saturation: "saturate(0.1)",
  blur: "blur(2px)",
  dropShadow: "drop-shadow(3px 4px 2px #172033aa)",
  hueRotate: "hue-rotate(135deg)",
  invert: "invert(1)",
  grain: "none"
};
function Df({ blend: e = "normal", effect: t }) {
  return /* @__PURE__ */ i.jsxs("div", { "aria-hidden": "true", style: {
    width: "100%",
    height: 38,
    position: "relative",
    isolation: "isolate",
    borderRadius: 4,
    background: "linear-gradient(115deg,#273760 0%,#488bc5 52%,#c9e6d7 100%)",
    filter: t && t !== "dropShadow" ? $f[t] : void 0
  }, children: [
    /* @__PURE__ */ i.jsx("div", { style: {
      position: "absolute",
      inset: "10% 18%",
      borderRadius: "100% 20% 85% 20%",
      background: "linear-gradient(135deg,#ffd25c,#dc3952)",
      mixBlendMode: e,
      filter: t === "dropShadow" ? $f.dropShadow : void 0
    } }),
    t === "grain" && /* @__PURE__ */ i.jsx("div", { style: {
      position: "absolute",
      inset: 0,
      background: "radial-gradient(#fff9 15%, transparent 36%) 0 0/3px 3px, radial-gradient(#0008 12%, transparent 35%) 0 0/5px 5px"
    } })
  ] });
}
function f1(e) {
  Ae();
  const [t, n] = m.useState(!1), o = f(e.kind === "blend" ? "blend.preview" : "effects.preview");
  return /* @__PURE__ */ i.jsxs(
    _t,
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
        /* @__PURE__ */ i.jsx(_t.Target, { children: /* @__PURE__ */ i.jsx(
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
        /* @__PURE__ */ i.jsx(_t.Dropdown, { "aria-label": o, children: /* @__PURE__ */ i.jsxs(Nn.Autosize, { mah: "min(25rem, 65dvh)", children: [
          e.kind === "effects" && /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", mb: "xs", children: f("effects.sampleHint") }),
          /* @__PURE__ */ i.jsx(zn, { cols: 3, spacing: 4, children: (e.kind === "blend" ? Cp : ms).map((r) => {
            const s = e.kind === "blend" ? f(`blend.${r}`) : f(`effects.${r}`);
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
                  e.kind === "blend" ? /* @__PURE__ */ i.jsx(Df, { blend: r }) : /* @__PURE__ */ i.jsx(Df, { effect: r }),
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
let p1 = 0;
function Xg(e, t) {
  const n = document.createElement("div");
  return e.append(n), qe(`appearance-${++p1}`, n, /* @__PURE__ */ i.jsx(f1, { ...t }));
}
function h1({ state: e, onClose: t }) {
  return Ae(), m.useEffect(() => {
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
      children: /* @__PURE__ */ i.jsx(pe, { gap: 4, children: e.items.map((n, o) => n.kind === "separator" ? /* @__PURE__ */ i.jsx(Fi, { role: "separator" }, `separator-${o}`) : /* @__PURE__ */ i.jsx(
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
          children: f(n.key)
        },
        `${n.key}-${o}`
      )) })
    }
  );
}
function m1(e) {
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
    }), []), /* @__PURE__ */ i.jsx(h1, { state: a, onClose: () => o({ ...n, open: !1 }) });
  }
  const s = qe("context-menu", e, /* @__PURE__ */ i.jsx(r, {}));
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
const ao = 200, Jg = "assemblash-home-v1";
function g1() {
  try {
    const e = JSON.parse(localStorage.getItem(Jg) ?? "null");
    return { sort: e?.sort === "name" ? "name" : "modified", templatesOnly: e?.templatesOnly === !0 };
  } catch {
    return { sort: "modified", templatesOnly: !1 };
  }
}
function Fd(e) {
  return JSON.stringify([e.projects, e.unreadable]);
}
class v1 {
  state = {
    visible: !1,
    ...g1(),
    query: "",
    limit: ao,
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
    const n = t?.projects.some((o) => Xc(o) === null);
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
    if (this.scrollTop = 0, this.update({ ...t, limit: ao }), t.sort !== void 0 || t.templatesOnly !== void 0) {
      const { sort: n, templatesOnly: o } = this.state;
      try {
        localStorage.setItem(Jg, JSON.stringify({ sort: n, templatesOnly: o }));
      } catch {
      }
    }
    this.refresh();
  }
  showMore() {
    this.update({ limit: this.state.limit + ao }), this.refresh();
  }
  /** Reuse the unfiltered workspace list for the default view. It has one
   * extra row so Show more does not require a separate count request. */
  async refresh(t, n = !1) {
    if (!this.state.visible || n && this.request) return;
    this.request?.abort();
    const o = new AbortController();
    this.request = o, n || this.update({ loading: !0, error: null });
    const { query: r, sort: s, templatesOnly: a, limit: c } = this.state, l = t && !r.trim() && s === "modified" && !a && (c === ao || t.projects.length < ao + 1);
    try {
      const d = l ? t : await ji(r.trim(), c + 1, {
        sort: s,
        templatesOnly: a,
        signal: o.signal
      });
      if (o.signal.aborted) return;
      const u = Fd(d), p = d.projects.length > c;
      if (u === this.key && p === this.state.more && this.state.list?.projects.length === Math.min(c, d.projects.length)) {
        (this.state.loading || this.state.error) && this.update({ loading: !1, error: null });
        return;
      }
      this.key = u;
      const h = d.projects.length > 0 ? d.projects.some((v) => Xc(v) === null) : this.state.legacy;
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
class Zg {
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
        const o = Ga(t.source, n.signal).then((r) => {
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
function b1(e) {
  return e ? e.consent === null ? f("home.ask") : e.consent === "off" ? f("home.off") : e.latest ? e.newer ? f("home.newer", { version: e.latest }) : f("home.current") : f("home.unchecked") : f("home.unavailable");
}
function y1({ host: e, first: t }) {
  Ae();
  const { agents: n, update: o, fontCount: r, defaultPack: s } = fy(), a = (c) => c === null ? f("home.unavailable") : ge(c);
  return /* @__PURE__ */ i.jsxs("aside", { className: "home-workspace", "aria-labelledby": "home-workspace-title", children: [
    /* @__PURE__ */ i.jsx("h2", { id: "home-workspace-title", children: f("home.workspace") }),
    /* @__PURE__ */ i.jsxs("dl", { children: [
      /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsxs("dt", { children: [
          nt("robot"),
          f("home.agents")
        ] }),
        /* @__PURE__ */ i.jsx("dd", { id: "home-agents", children: a(n) })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsxs("dt", { children: [
          nt("text-aa"),
          f("home.families")
        ] }),
        /* @__PURE__ */ i.jsx("dd", { id: "home-fonts", children: a(r) })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsxs("dt", { children: [
          nt("arrows-clockwise"),
          f("home.updates")
        ] }),
        /* @__PURE__ */ i.jsx("dd", { id: "home-updates", children: b1(o) })
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "home-connect", children: [
      t && /* @__PURE__ */ i.jsx("p", { children: f("home.mcpHelp") }),
      /* @__PURE__ */ i.jsx(re, { id: "home-copy", type: "button", variant: "default", leftSection: nt("copy"), onClick: e.copyConfig, children: f("home.copy") }),
      /* @__PURE__ */ i.jsx(re, { id: "home-connect", type: "button", variant: "subtle", color: "gray", onClick: e.agents, children: f("home.connect") })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "home-font-actions", children: [
      r === 0 && s && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
        /* @__PURE__ */ i.jsx("p", { children: f("fonts.noneInstalled") }),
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
            children: s.installing ? f("fonts.installingDefault") : f("fonts.installDefaultPack")
          }
        ),
        /* @__PURE__ */ i.jsx("small", { className: s.error ? "home-error" : "", children: s.description })
      ] }),
      /* @__PURE__ */ i.jsx(re, { id: "home-manage-fonts", type: "button", color: "gray", variant: "subtle", onClick: e.fonts, children: f("home.manageFonts") })
    ] })
  ] });
}
function x1({ host: e }) {
  return /* @__PURE__ */ i.jsxs("section", { className: "home-start", "aria-labelledby": "home-start-title", children: [
    /* @__PURE__ */ i.jsx("h2", { id: "home-start-title", children: f("home.quickStart") }),
    /* @__PURE__ */ i.jsx("div", { className: "home-presets", children: Ak.map(({ id: t, preset: n, label: o }) => /* @__PURE__ */ i.jsxs(
      kn,
      {
        type: "button",
        className: "home-preset",
        "data-preset": t,
        onClick: () => e.create(n),
        children: [
          /* @__PURE__ */ i.jsx("span", { className: "home-format", "aria-hidden": "true", children: n ? /* @__PURE__ */ i.jsx("span", { style: { aspectRatio: `${n.width} / ${n.height}` } }) : nt("sliders-horizontal") }),
          /* @__PURE__ */ i.jsxs("span", { children: [
            /* @__PURE__ */ i.jsx("strong", { children: f(o) }),
            /* @__PURE__ */ i.jsx("small", { children: n ? `${n.width} × ${n.height} px` : f("home.dimensions") })
          ] })
        ]
      },
      t
    )) })
  ] });
}
const w1 = m.memo(function({ project: t, host: n, thumbnails: o, date: r, disambiguate: s }) {
  Ae();
  const { id: a, width: c, height: l, layers: d, modifiedMs: u, version: p, documentId: h } = t, v = t.name || a, g = u == null ? null : new Date(u), y = s && v !== a ? `${v} (${a})` : v, x = m.useRef(null), [w, C] = m.useState(!1), [j, k] = m.useState(!1);
  m.useEffect(() => {
    w && k(!0);
  }, [w]);
  const [N, L] = m.useState(!1), O = f("home.actions", { name: y }), T = Xc(t);
  m.useLayoutEffect(() => {
    if (x.current && T) return o.watch(x.current, a, T);
  }, [o, T, a, h, p, u, c, l]);
  const $ = () => n.duplicate(a, t.name ?? null), R = () => n.export(a), B = () => n.open(a), F = () => n.remove(a, t.name ?? null), _ = /* @__PURE__ */ i.jsx(
    pn,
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
      onPointerEnter: (D) => L(D.pointerType === "mouse"),
      onPointerLeave: () => L(!1),
      children: [
        /* @__PURE__ */ i.jsxs(kn, { type: "button", className: "home-open", title: y, "aria-label": f("home.open", { name: y }), onClick: B, children: [
          /* @__PURE__ */ i.jsxs("span", { className: "home-preview", children: [
            nt("image-square"),
            /* @__PURE__ */ i.jsx("img", { ref: x, alt: "", decoding: "async" })
          ] }),
          /* @__PURE__ */ i.jsxs("span", { className: "home-caption", children: [
            /* @__PURE__ */ i.jsx("strong", { children: y }),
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
        N && /* @__PURE__ */ i.jsx("div", { className: "home-quick", children: /* @__PURE__ */ i.jsx(pn.Group, { "aria-label": O, children: [
          ["open", "folder-open", f("projects.openLabel"), B],
          ["duplicate", "copy", f("home.duplicate"), $],
          ["export", "export", f("export.openButton"), R],
          ["delete", "trash", f("common.delete"), F]
        ].map(([D, V, M, E]) => /* @__PURE__ */ i.jsx(
          pn,
          {
            "data-home-quick": D,
            type: "button",
            tabIndex: -1,
            title: M,
            "aria-label": M,
            variant: "default",
            size: 32,
            onClick: E,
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
            onClick: $,
            leftSection: nt("copy"),
            children: f("home.useTemplate")
          }
        ),
        /* @__PURE__ */ i.jsx("div", { className: "home-actions", children: w ? /* @__PURE__ */ i.jsxs(Mn, { position: "bottom-end", shadow: "md", opened: j, onChange: k, withinPortal: !0, returnFocus: !0, children: [
          /* @__PURE__ */ i.jsx(Mn.Target, { children: _ }),
          /* @__PURE__ */ i.jsxs(Mn.Dropdown, { children: [
            /* @__PURE__ */ i.jsx(Mn.Item, { "data-home-action": "open", leftSection: nt("folder-open"), onClick: B, children: f("projects.openLabel") }),
            /* @__PURE__ */ i.jsx(Mn.Item, { "data-home-action": "duplicate", leftSection: nt("copy"), onClick: $, children: f("home.duplicate") }),
            /* @__PURE__ */ i.jsx(Mn.Item, { "data-home-action": "rename", leftSection: nt("pencil-simple"), onClick: () => n.rename(a, t.name ?? null), children: f("projects.rename") }),
            /* @__PURE__ */ i.jsx(Mn.Item, { "data-home-action": "export", leftSection: nt("export"), onClick: R, children: f("export.openButton") }),
            /* @__PURE__ */ i.jsx(Mn.Divider, {}),
            /* @__PURE__ */ i.jsx(Mn.Item, { "data-home-action": "delete", leftSection: nt("trash"), color: "red", onClick: F, children: f("common.delete") })
          ] })
        ] }) : _ })
      ]
    }
  );
});
function j1({ model: e, host: t, thumbnails: n, root: o }) {
  Ae();
  const r = m.useSyncExternalStore(e.subscribe, e.snapshot), { visible: s, query: a, sort: c, templatesOnly: l, list: d, more: u, loading: p, error: h, legacy: v } = r, g = m.useRef(!0), y = vo(), x = m.useMemo(() => new Intl.DateTimeFormat(
    y === "pseudo" ? "en" : y,
    { dateStyle: "medium", timeStyle: "short" }
  ), [y]), w = m.useMemo(() => {
    const N = /* @__PURE__ */ new Set(), L = /* @__PURE__ */ new Set();
    for (const O of d?.projects ?? []) {
      const T = O.name || O.id;
      N.has(T) && L.add(T), N.add(T);
    }
    return L;
  }, [d]);
  if (m.useLayoutEffect(() => {
    if (!s) return;
    g.current || (o.scrollTop = e.scrollTop), g.current = !1;
    const N = () => {
      e.scrollTop = o.scrollTop;
    };
    return o.addEventListener("scroll", N), () => o.removeEventListener("scroll", N);
  }, [s, e, o, a, c, l]), !s) return null;
  const C = d !== null && !d.projects.length && !d.unreadable.length && !h && !p, j = C && !a.trim() && !l, k = !!a.trim() || l;
  return /* @__PURE__ */ i.jsxs("div", { className: "home-content", "data-first-use": j || void 0, children: [
    /* @__PURE__ */ i.jsxs("header", { className: "home-heading", children: [
      /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsx("h1", { children: j ? f("home.welcome") : f("home.title") }),
        j && /* @__PURE__ */ i.jsx("p", { children: f("home.welcomeHelp") })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "home-heading-actions", children: [
        /* @__PURE__ */ i.jsx($C, {}),
        /* @__PURE__ */ i.jsx(
          re,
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
    /* @__PURE__ */ i.jsx(x1, { host: t }),
    /* @__PURE__ */ i.jsxs("div", { className: "home-columns", children: [
      /* @__PURE__ */ i.jsxs("section", { className: "home-gallery", "aria-labelledby": "home-projects-title", "aria-busy": p, children: [
        /* @__PURE__ */ i.jsxs("div", { className: "home-toolbar", children: [
          /* @__PURE__ */ i.jsx("h2", { id: "home-projects-title", children: f("home.projects") }),
          /* @__PURE__ */ i.jsx(
            et,
            {
              id: "home-search",
              type: "search",
              autoComplete: "off",
              leftSection: nt("magnifying-glass"),
              placeholder: f("home.search"),
              "aria-label": f("home.search"),
              value: a,
              onChange: (N) => e.setQuery({ query: N.currentTarget.value })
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
                children: f("home.filter")
              }
            ),
            /* @__PURE__ */ i.jsx(
              yo,
              {
                id: "home-sort",
                "aria-label": f("home.sort"),
                value: c,
                data: [{ value: "modified", label: f("home.modified") }, { value: "name", label: f("home.name") }],
                onChange: (N) => e.setQuery({ sort: N.currentTarget.value === "name" ? "name" : "modified" })
              }
            )
          ] })
        ] }),
        p && /* @__PURE__ */ i.jsx("p", { className: "home-loading", role: "status", children: f("home.loading") }),
        h && /* @__PURE__ */ i.jsxs("div", { role: "alert", className: "home-message home-error", children: [
          /* @__PURE__ */ i.jsx("p", { children: f("home.failed", { reason: h }) }),
          /* @__PURE__ */ i.jsx(re, { type: "button", variant: "default", onClick: () => {
            e.refresh();
          }, children: f("home.retry") })
        ] }),
        C && /* @__PURE__ */ i.jsxs("div", { className: "home-message", children: [
          nt(k ? "magnifying-glass" : "folder-open"),
          /* @__PURE__ */ i.jsx("p", { children: k ? f("home.noResults") : f("home.empty") }),
          k && /* @__PURE__ */ i.jsx(
            re,
            {
              id: "home-clear",
              type: "button",
              variant: "default",
              onClick: () => e.setQuery({ query: "", templatesOnly: !1 }),
              children: f("home.clear")
            }
          )
        ] }),
        /* @__PURE__ */ i.jsxs("div", { className: "home-grid", children: [
          d?.unreadable.map(({ id: N, reason: L }) => /* @__PURE__ */ i.jsxs("article", { className: "home-card home-unreadable", "data-home-unreadable": N, "aria-disabled": "true", children: [
            nt("warning-circle"),
            /* @__PURE__ */ i.jsx("strong", { children: N }),
            /* @__PURE__ */ i.jsx("span", { children: f("projects.unreadable") }),
            /* @__PURE__ */ i.jsx("small", { children: L })
          ] }, N)),
          d?.projects.map((N) => /* @__PURE__ */ i.jsx(
            w1,
            {
              project: N,
              disambiguate: w.has(N.name || N.id),
              host: t,
              thumbnails: n,
              date: x
            },
            N.id
          ))
        ] }),
        u && /* @__PURE__ */ i.jsx(
          re,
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
      /* @__PURE__ */ i.jsx(y1, { host: t, first: j })
    ] })
  ] });
}
function S1(e) {
  qe("studio-home", e.root, /* @__PURE__ */ i.jsx(j1, { ...e }));
}
function Of(e, t, n) {
  let o = -1, r = -1;
  for (const s of e) {
    if (s.y >= n) break;
    s.y + s.height <= t || (o < 0 && (o = s.index), r = s.index);
  }
  return o < 0 ? null : { first: o, last: r };
}
function k1(e, t) {
  if (!e.length) return null;
  const n = t.y, o = t.y + t.height, r = Of(e, n, o), s = (p) => {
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
  const c = e.length - 1, l = e.findIndex((p) => p.y >= o), d = r ? { first: Math.max(0, r.first - 1), last: Math.min(c, r.last + 1) } : l < 0 ? { first: c, last: c } : { first: Math.max(0, l - 1), last: l }, u = Of(e, n - t.height, o + t.height) ?? d;
  return {
    visible: a,
    near: d,
    mounted: { first: Math.min(d.first, u.first), last: Math.max(d.last, u.last) }
  };
}
function Qg(e, t, n) {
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
function C1(e) {
  const { view: t, window: n, density: o } = e, r = e.zoom * o, s = t.y + t.height / 2, a = ({ slot: u }) => Math.max(0, u.y - s, s - u.y - u.height), c = (u, p) => p !== null && u.index >= p.first && u.index <= p.last, l = [...e.pages].sort((u, p) => a(u) - a(p) || u.slot.index - p.slot.index), d = [[], [], [], []];
  for (const u of l) {
    const { slot: p, shown: h } = u, v = c(p, n.visible);
    if (!v && !c(p, n.near)) continue;
    const g = pg(u, r), y = { pageId: u.pageId, scale: g, region: null, idle: !v && !e.moving }, x = h.current && h.scale !== null;
    if (e.moving) {
      h.scale === null && d[v ? 0 : 3].push(y);
      continue;
    }
    if (!v) {
      (!x || h.scale !== g) && d[3].push(y);
      continue;
    }
    if (x || d[0].push(y), e.regions && hg(g, r)) {
      const w = Qg(u, p, t), C = w && gg(u, w, r, Math.round(e.margin * o));
      w && C && !h.sharp(C, w) && d[1].push({ pageId: u.pageId, scale: C.scale, region: C, idle: !1 });
    }
    x && h.scale !== g && d[h.scale < g ? 1 : 2].push(y);
  }
  return d.flat();
}
const E1 = 2;
class N1 {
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
      if (t.idle ? this.running.size > 0 || !this.quiet() : this.running.size >= E1) break;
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
const Ps = [500, 1e3, 2e3, 4e3, 8e3], P1 = 100;
class T1 {
  failures = /* @__PURE__ */ new Map();
  /** Records a failed request. Returns the time of the next try, or null for none. */
  failed(t, n, o, r) {
    const s = (this.failures.get(t)?.count ?? 0) + 1;
    this.failures.delete(t), this.failures.set(t, { page: n, count: s, at: o + (Ps[s - 1] ?? 0), final: r });
    for (const a of this.failures.keys()) {
      if (this.failures.size <= P1) break;
      this.failures.delete(a);
    }
    return this.next(t);
  }
  /** When a request can be sent: 0 for one that has not failed, null for never. */
  next(t) {
    const n = this.failures.get(t);
    return n ? n.final || n.count > Ps.length ? null : n.at : 0;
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
const R1 = 64 * 1024 * 1024;
class M1 {
  entries = /* @__PURE__ */ new Map();
  pages = /* @__PURE__ */ new Map();
  limit;
  createUrl;
  revokeUrl;
  total = 0;
  names = 0;
  constructor(t = {}) {
    this.limit = t.limit ?? R1, this.createUrl = t.createUrl ?? ((n) => URL.createObjectURL(n)), this.revokeUrl = t.revokeUrl ?? ((n) => URL.revokeObjectURL(n));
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
const I1 = 132, A1 = 96;
function wa(e, t, n, o) {
  const r = document.createElement("button");
  r.type = "button", r.className = `page-stack-button ${e}`;
  const s = document.createElement("i");
  return s.className = `ph ${t}`, s.setAttribute("aria-hidden", "true"), r.append(s), o && r.append(o), r.addEventListener("click", (a) => {
    a.stopPropagation(), n();
  }), r;
}
function ss(e, t) {
  e.title !== t && (e.title = t, e.setAttribute("aria-label", t));
}
function ja(e, t, n, o, r) {
  e.style.left = `${t}px`, e.style.top = `${n}px`, o !== void 0 && (e.style.width = `${o}px`), r !== void 0 && (e.style.height = `${r}px`);
}
class dn {
  constructor(t, n) {
    this.root = t, this.host = n, this.queue = new N1({
      quiet: () => !n.loading() && this.viewNow?.moving === !1,
      onIdle: () => this.drawState()
    }), this.add = wa("page-add-below", "ph-plus", () => n.addAt(this.layoutNow?.stack.slots.length ?? 0), " ");
  }
  root;
  host;
  store = new M1();
  queue;
  mounted = /* @__PURE__ */ new Map();
  add;
  layoutNow = null;
  viewNow = null;
  retries = new T1();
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
    ss(this.add, this.host.text("addTitle", 0));
    const r = this.host.text("add", 0);
    this.add.lastChild.textContent !== r && (this.add.lastChild.textContent = r);
    const s = t.stack.slots[t.stack.slots.length - 1], a = Math.max(140, s?.width ?? t.width);
    ja(this.add, (t.width - a) / 2, t.stack.addY, a);
  }
  /**
   * States the pages that a project has now. With `listed` they are its page
   * list: each other page of the project is gone and gives its pictures back.
   */
  note(t, n, o, r) {
    const s = /* @__PURE__ */ new Set();
    for (const c of n) {
      const l = dn.key(t, c.pageId);
      if (s.add(l), c.pageId === o && c.revision === void 0) continue;
      const d = this.store.content(l);
      this.store.note(l, c) !== d && this.retries.forget((u) => u === l);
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
    const r = k1(o, t.rect);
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
      d && !l.inView && this.retries.seen(dn.key(n.project, l.pageId)), l.inView = d;
    }
    (c || [...this.mounted.values()].some((l) => this.hasActions(l) && !l.actions.parentElement)) && this.order(), this.request(n, t, r);
  }
  /** The stored pixels of a page as it is now, or newer than its page list: the URL and the scale, or null. */
  held(t, n, o) {
    const r = dn.key(t, n), s = this.store.best(r, o), a = this.store.content(r);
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
    return t.name === null || t.slot.width >= I1;
  }
  mount(t, n) {
    const { pageId: o } = t, r = () => this.mounted.get(o)?.slot.index ?? t.index, s = n.stack.slots.length, a = o === n.active;
    let c = null;
    s > 1 && (c = document.createElement("div"), c.className = a ? "page-name active" : "page-name");
    const l = document.createElement("div");
    l.className = "page-actions";
    const d = wa("page-duplicate", "ph-copy", () => this.host.duplicate(o)), u = wa("page-add-after", "ph-plus", () => this.host.addAt(r() + 1));
    l.append(d, u);
    const p = t.index < s - 1 ? wa("page-insert", "ph-plus", () => this.host.addAt(r() + 1)) : null;
    let h = null;
    a || (h = document.createElement("button"), h.type = "button", h.className = "page-ghost", h.dataset.pageId = o, h.addEventListener("click", (g) => {
      g.stopPropagation(), this.host.show(o);
    }));
    const v = { pageId: o, name: c, actions: l, duplicate: d, addAfter: u, insert: p, ghost: h, base: null, region: null, loading: null, slot: t, inView: !1 };
    this.mounted.set(o, v), this.position(v, t);
  }
  position(t, n) {
    const o = this.layoutNow, r = n.y - 34 - (n.pageId === o.active ? o.labelRise : 0);
    t.slot = n;
    const s = n.index + 1;
    if (t.name) {
      const a = this.host.text("name", s);
      t.name.textContent !== a && (t.name.textContent = a), ja(t.name, n.x, r);
    }
    this.hasActions(t) || t.actions.remove(), ss(t.duplicate, this.host.text("duplicate", s)), ss(t.addAfter, this.host.text("addAfter", s)), t.actions.style.top = `${r}px`, t.actions.style.right = `${o.width - n.x - n.width}px`, t.insert && (ss(t.insert, this.host.text("insert", s)), ja(t.insert, o.width / 2 - 12, n.y + n.height + 8)), t.ghost && (ss(t.ghost, this.host.text("show", s)), ja(t.ghost, n.x, n.y, n.width, n.height));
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
      const h = dn.key(r, u.pageId);
      this.showStored(u, h, n);
      const v = this.store.content(h), g = (y) => y !== null && y.content === v;
      s.push({
        pageId: u.pageId,
        width: p.width,
        height: p.height,
        slot: u.slot,
        shown: {
          scale: u.base?.scale ?? null,
          current: g(u.base),
          sharp: (y, x) => g(u.region) && Math.abs(u.region.scale - y.scale) <= y.scale * 1e-9 && vg(u.region.region, x, p, 0.5 / y.scale)
        }
      }), u.region && !n.moving && !Qg(p, u.slot, n.rect) && this.dropRegion(u);
    }
    const c = C1({
      pages: s,
      window: o,
      view: n.rect,
      zoom: n.zoom,
      density: n.density,
      moving: n.moving,
      regions: this.host.regions(),
      margin: A1
    }), l = [], d = Date.now();
    for (const u of c) {
      const p = a.get(u.pageId), h = dn.key(r, u.pageId), v = this.store.content(h);
      if (v === null) continue;
      const { region: g, scale: y } = u, x = [h, v, y, ...g ? [g.x, g.y, g.w, g.h] : []].join(`
`), w = this.retries.next(x);
      if (w !== null) {
        if (w > d) {
          this.lookAgain(w);
          continue;
        }
        l.push({
          key: x,
          idle: u.idle,
          run: async (C) => {
            let j;
            try {
              j = await this.host.fetch(r, p, y, g, C);
            } catch (N) {
              if (C.aborted) return;
              const L = this.retries.failed(x, h, Date.now(), this.host.refused(N));
              L !== null && this.lookAgain(L);
              return;
            }
            if (C.aborted) return;
            const k = this.store.answered(h, v, j.revision);
            j.revision !== null && k !== null && k !== this.store.content(h) && this.host.outdated(r), k !== null && (g ? await this.showRegion(u.pageId, h, k, g, j.blob, C) : this.store.put(h, k, y, j.blob) !== null && this.arrived(u.pageId, h));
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
    o?.ghost && this.viewNow && this.layoutNow && n === dn.key(this.layoutNow.project, t) && this.showStored(o, n, this.viewNow);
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
    const d = { image: l, content: a.content, scale: a.scale }, u = () => {
      t.loading = null, t.base?.image.remove(), t.base = d, t.ghost.prepend(l), this.matchRegion(t);
    };
    if (!c || l.complete) {
      u();
      return;
    }
    l.decode().then(() => !0, () => !1).then((p) => {
      t.loading !== a.url || this.mounted.get(t.pageId) !== t || (p ? u() : t.loading = null);
    });
  }
  async showRegion(t, n, o, r, s, a) {
    const c = URL.createObjectURL(s), l = document.createElement("img");
    l.className = "page-region", l.alt = "", l.draggable = !1, l.src = c;
    const d = await l.decode().then(() => !0, () => !1), u = this.mounted.get(t), p = this.layoutNow?.pages.find((h) => h.pageId === t);
    if (!d || a.aborted || !u?.ghost || !p || !this.store.usable(n, o)) {
      URL.revokeObjectURL(c);
      return;
    }
    l.style.left = `${r.x / p.width * 100}%`, l.style.top = `${r.y / p.height * 100}%`, l.style.width = `${r.w / p.width * 100}%`, l.style.height = `${r.h / p.height * 100}%`, l.dataset.scale = String(r.scale), this.dropRegion(u), u.region = { image: l, content: o, scale: r.scale, region: r, url: c }, u.ghost.append(l), this.matchRegion(u);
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
const L1 = {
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
}, $1 = {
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
function D1({ title: e, initiallyOpen: t, bodyElement: n }) {
  Ae();
  const o = `section-${e}`, [r, s] = m.useState(() => {
    const l = ls(o);
    return l === "open" || l !== "closed" && t ? e : null;
  }), a = L1[e], c = a ? f(a) : e;
  return /* @__PURE__ */ i.jsx(
    $e,
    {
      value: r,
      onChange: (l) => {
        s(l), Wr(o, l ? "open" : "closed");
      },
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "dock-accordion",
      classNames: { item: "dock-section", control: "dock-section-control", panel: "dock-section-panel", content: "dock-section-content" },
      children: /* @__PURE__ */ i.jsxs($e.Item, { value: e, children: [
        /* @__PURE__ */ i.jsx($e.Control, { children: /* @__PURE__ */ i.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
          /* @__PURE__ */ i.jsx("span", { className: "dock-section-icon", children: /* @__PURE__ */ i.jsx("i", { className: `ph ${$1[e] ?? "ph-sliders-horizontal"}`, "aria-hidden": "true" }) }),
          /* @__PURE__ */ i.jsx(J, { component: "span", className: "dock-section-heading", children: c })
        ] }) }),
        /* @__PURE__ */ i.jsx($e.Panel, { children: /* @__PURE__ */ i.jsx("div", { ref: (l) => {
          l && n.parentElement !== l && l.append(n);
        } }) })
      ] })
    }
  );
}
let O1 = 0;
function z1(e, t, n) {
  const o = document.createElement("div");
  o.className = "dock-section-host", e.append(o);
  const r = document.createElement("div");
  r.className = "dock-section-body";
  const s = `inspector-section-${++O1}`, a = qe(
    s,
    o,
    /* @__PURE__ */ i.jsx(D1, { title: t, initiallyOpen: n, bodyElement: r })
  );
  return {
    body: r,
    destroy() {
      a(), o.remove();
    }
  };
}
const F1 = mi().catch((e) => ({ error: e })), _1 = Ep().catch(() => null), B1 = py();
function _d(e) {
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
let b = _d(null);
function Bd(e) {
  return {
    state: _d(e),
    layerQuery: "",
    historySnapshot: null,
    activeDock: "layers",
    templateDraft: null,
    canvasDrafts: /* @__PURE__ */ new Map(),
    thumbnailRevision: 0
  };
}
const de = new oC(), Tt = new Ik(), Ar = /* @__PURE__ */ new Map(), Fn = [];
let wl = 0;
Tt.onSettled = (e) => {
  !e.ok && !e.superseded && wl++, Fn.push({
    label: e.label,
    ok: e.ok,
    superseded: e.superseded,
    at: performance.now() - e.waitedMs,
    waitedMs: e.waitedMs,
    ranMs: e.ranMs,
    previewSettledAt: null
  }), Fn.length > 50 && Fn.shift(), tv();
};
function jl(e, t) {
  xy(e, t);
}
let ev = !1;
Tt.onActiveChange = (e, t) => {
  ev = e, !t && (e ? (hy("info"), jl("ph-circle-notch", "save.working")) : my() !== "error" && jl("ph-check-circle", "save.allChangesSaved"));
};
function V1() {
  for (let e = Fn.length - 1; e >= 0; e--) {
    const t = Fn[e];
    if (t && t.previewSettledAt === null) {
      t.previewSettledAt = performance.now();
      break;
    }
  }
  tv();
}
const H1 = new URLSearchParams(window.location.search).has("perf");
window.__assemblashPerf = Fn;
function tv() {
  if (!H1) return;
  let e = document.getElementById("assemblash-perf");
  e || (e = document.createElement("div"), e.id = "assemblash-perf", e.setAttribute(
    "style",
    "position:fixed;bottom:8px;left:8px;z-index:9999;font:11px/1.5 ui-monospace,monospace;background:rgba(0,0,0,.82);color:#eee;padding:6px 9px;border-radius:6px;pointer-events:none;white-space:pre"
  ), document.body.append(e));
  const t = Fn[Fn.length - 1], n = t && t.previewSettledAt !== null ? `${Math.round(t.previewSettledAt - t.at)}ms` : "…";
  e.textContent = t ? `${t.label}: waited ${t.waitedMs}ms, ran ${t.ranMs ?? "–"}ms, settled ${n}
queue ${Tt.size}, records ${Fn.length}` : "no interactions yet";
}
const Vd = "#3366cc";
function q1(e) {
  return typeof e == "string" ? e : null;
}
const nv = "#111111", ov = 2, U1 = ["rect", "ellipse"];
function W1(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.shape;
    if (typeof n == "string") return n;
  }
  return null;
}
function zf(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
function K1(e) {
  if (e.type !== "image") return null;
  const t = e.crop;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t, o = n.x, r = n.y, s = n.width, a = n.height;
    if (typeof o == "number" && typeof r == "number" && typeof s == "number" && typeof a == "number")
      return { x: o, y: r, width: s, height: a };
  }
  return null;
}
function G1(e) {
  return e.type !== "image" && e.type !== "svg" ? null : (b.document?.assets ?? []).find((t) => t.id === e.asset) ?? null;
}
let $t = null, Hd = 0, Nt = null, Oo = [], hn = null, Ts = null;
function Z(e) {
  const t = document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Ff(e) {
  const t = document.createElement("span");
  return t.dataset.i18n = e, t.textContent = f(e), t;
}
const dt = Wk(), yr = IC(Z("command-palette-root"));
let Rs = "", fn = null, Lr = "layers";
const Y1 = HC(Z("structure-panel"), {
  document: null,
  selectedIds: [],
  query: Rs,
  history: fn,
  dock: Lr
}, {
  setQuery(e) {
    Rs = e, Rt();
  },
  select(e, t) {
    b.selection = t ? b.selection.includes(e) ? b.selection.filter((n) => n !== e) : [...b.selection, e] : [e], Rt(), ft(), ut(), window.matchMedia("(max-width: 720px)").matches && Is()?.type !== "text" && Pn(!1);
  },
  toggleVisibility(e) {
    const t = b.document && Be(Ie(b.document)).find((n) => n.layer.id === e)?.layer;
    t && me(t.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: e, visible: t.visible === !1 });
  },
  toggleLocked(e) {
    const t = b.document && Be(Ie(b.document)).find((n) => n.layer.id === e)?.layer;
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
    b.selection.length < 2 || me("group", { op: "group", ids: [...b.selection] });
  },
  deleteSelection() {
    Os();
  },
  undo() {
    S.undo.click();
  },
  redo() {
    S.redo.click();
  },
  showDock(e) {
    No(e);
  },
  contextMenu(e, t, n) {
    ft(), ut(), zs(t, n);
  }
});
function rv() {
  return S.canvas.dataset.view !== "moving" && S.canvas.dataset.view !== "loading" && !b.drag && !Nt && !b.editingText && !S.overlay.querySelector(".selection-marquee");
}
Yy(rv);
Xy(() => Tt.active);
const Dt = m1(Z("context-menu-root")), S = {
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
}, qd = lk(Z("selection-tools-root"), S.stageViewport, ta);
gy(
  S.statusChromeRoot,
  (e) => {
    uv(e);
  },
  (e) => {
    Np(lv, e), Ap(null);
  }
);
vy(Z("agents-indicator-root"));
const Co = iC({
  openProject: (e) => pi(e),
  search: () => {
    Ee("search", async () => {
      await hc(void 0, !0);
    });
  },
  openPageSet: (e) => {
    qt(), Ee("open page set", () => qE(e));
  },
  openChanged: (e) => {
    const t = S.projectMenu.parentElement, n = S.projectMenu.contains(document.activeElement);
    t.toggleAttribute("data-open", e), S.projectAdd.setAttribute("aria-expanded", String(e)), !e && n && S.projectAdd.focus();
  }
}, document.querySelector(".project-combobox"));
S.projectAdd.addEventListener("click", () => Co.setOpen());
S.projectMenu.addEventListener("keydown", (e) => {
  e.key !== "Escape" || !S.projectMenu.parentElement.hasAttribute("data-open") || (e.preventDefault(), e.stopPropagation(), Co.setOpen(!1), S.projectAdd.focus());
});
S.projectMenu.addEventListener("focusout", (e) => {
  if (!S.projectMenu.parentElement.hasAttribute("data-open")) return;
  const t = e.relatedTarget;
  !(t instanceof Node) || S.projectMenu.contains(t) || S.projectAdd.contains(t) || Co.setOpen(!1);
});
const X1 = Ok(), sv = _k();
function Js(e, t, n, o) {
  X1.request(e, t, n, o);
}
function be(e, t = "info") {
  ky(e, t);
}
const lo = { families: [], faces: [] };
let za = null;
const ro = /* @__PURE__ */ new Map();
let _f = "";
async function Ee(e, t) {
  await Tt.enqueue({ label: e, coalesceKey: null, run: t, onError: (n) => Ht(e, n) });
}
function St() {
  return b.project && b.document ? { project: b.project, document: b.document.id } : null;
}
function bn(e) {
  return b.project === e.project && b.document?.id === e.document;
}
function Xe(e) {
  const t = ot.get(e.project);
  return t ? Ay(t, e.document) : Go(e.project) === e.document ? e.document : null;
}
function Eo(e) {
  if (b.document && bn(e)) return b.document;
  throw new Ge(b.project === e.project ? "editNotSentPage" : "editNotSent", "edit not sent", null);
}
function Zs(e, t) {
  const n = St();
  n && Ee(e, async () => t(n, Eo(n)));
}
const J1 = {
  editNotSent: "status.editNotSent",
  editNotSentPage: "status.editNotSentPage",
  agentStepChanged: "activity.agentStepChanged",
  unauthorized: "errors.unauthorized",
  noSuchProject: "errors.noSuchProject",
  projectExists: "errors.projectExists",
  versionConflict: "errors.versionConflict",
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
  pageNotSupported: "pages.generatedRootOnly"
};
function Xr(e) {
  const t = lg(e);
  if (t) return t;
  const n = J1[e.code];
  return n ? f(n) : `${e.message} (${e.code})`;
}
function Ht(e, t) {
  jl("ph-warning-circle", "save.needsAttention"), t instanceof Ge ? be(Xr(t), "error") : t instanceof Ip ? be($g(t), "error") : be(f("errors.unexpected", { message: String(t) }), "error");
}
Z("add-template-section").append(Z("templates-mantine-mount"));
const Kn = uC({
  project: () => b.project,
  document: () => b.document,
  say: be,
  guard: Ee,
  refresh: () => He()
}), mn = new v1(), bs = new Zg(S.canvasEmpty), $r = Mk({
  project: () => b.project,
  document: () => b.document,
  say: be,
  guard: Ee,
  refresh: () => He(),
  fontsChanged: (e) => {
    wy(e.families.length);
    const t = JSON.stringify(e);
    za !== null && za !== t && (bs.invalidate(), _o.invalidate()), za = t, lo.families = [...e.families], lo.faces = [...e.faces], ut();
  }
}, Z("fonts-mantine-mount")), Z1 = $r.reload().catch(() => {
  za = "";
}), av = ok({
  project: () => b.project,
  document: () => b.document,
  pageSet: () => {
    const e = de.active?.group;
    return e ? { set: e.set, count: e.count } : null;
  },
  say: be,
  guard: Ee
}), iv = $k({
  create: async (e, t, n, o) => {
    let r = !1;
    return await Ee("create", async () => {
      cu() && (await Sy(e, t, n, o, e), r = !0, await mb(e) && be(f("projects.created", { id: e })));
    }), r;
  }
}), Sl = wS({ say: be });
S1({
  root: S.canvasEmpty,
  model: mn,
  thumbnails: bs,
  host: {
    create: (e) => iv.open(e),
    open: pi,
    duplicate: lu,
    rename: vb,
    remove: bb,
    export: (e) => {
      Ee("export project", async () => {
        await ca(e), de.active?.id === e && b.project === e && b.document && av.open();
      });
    },
    fonts: () => {
      Ee("fonts", () => Uo());
    },
    agents: () => {
      Sl.open();
    },
    copyConfig: () => {
      Sl.copyConfig();
    }
  }
});
S.agents.addEventListener("click", () => {
  dt.isOpen() && dt.close();
}, { capture: !0 });
const cv = "assemblash-follow-v1";
function Ms() {
  return Rp(cv) !== "off";
}
function Q1(e = "settings-agents") {
  S.settingFollow.checked = Ms();
  const t = vo(), n = t === "pseudo" ? "en" : t;
  S.settingLanguage.value = n, dt.open(e, { follow: Ms(), language: n });
}
S.settings.addEventListener("click", () => Q1());
S.settingLanguage.value = vo();
S.settingLanguage.addEventListener("change", () => {
  Lx(S.settingLanguage.value);
});
Mx(() => {
  er();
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
  e && (S.canvasImage.alt = f("canvas.previewAlt", { name: e })), b.document && (S.version.textContent = ge(Re(b.document)), Wl(
    `${ge(Math.round(b.document.canvas.width))} × ${ge(Math.round(b.document.canvas.height))}`
  ), Vr());
});
S.settingFollow.addEventListener("change", () => {
  Np(cv, S.settingFollow.checked ? "on" : "off"), S.settingFollow.checked && Dn(!0);
});
S.settingsFontsOpen.addEventListener("click", () => {
  dt.close(), Ee("fonts", () => Uo(!0));
});
const lv = "assemblash-update-banner-v1";
async function dv() {
  let e;
  try {
    e = await wp();
  } catch {
    return;
  }
  Ud(e);
}
function Ud(e) {
  jn.status(e), Ny(e), S.settingUpdateCheck.checked = e.consent === "notify", Py(e.consent === null);
  const t = Rp(lv), n = e.newer && !!e.latest && t !== e.latest;
  Ap(n && e.latest ? {
    version: e.latest,
    text: f("updates.versionAvailable", { latest: e.latest, current: e.current }),
    notesUrl: e.notesUrl ?? null
  } : null);
}
async function uv(e) {
  try {
    const t = await jy(e);
    Ud(t), be(t.consent === "notify" ? f("updates.checkOn") : f("updates.checkOff"));
  } catch (t) {
    Ht(f("updates.saveChoiceFailed"), t), dv();
  }
}
S.settingUpdateCheck.addEventListener("change", () => {
  uv(S.settingUpdateCheck.checked ? "notify" : "off");
});
S.settingsForm.addEventListener("submit", (e) => {
  e.submitter?.value === "cancel" && dt.close();
});
function Is() {
  if (!b.document || b.selection.length !== 1) return null;
  const e = b.selection[0];
  return Be(Ie(b.document)).find(({ layer: t }) => t.id === e)?.layer ?? null;
}
function Zt() {
  if (!b.document) return [];
  const e = new Set(b.selection);
  return Be(Ie(b.document)).map(({ layer: t }) => t).filter((t) => e.has(t.id));
}
function Dr(e, t = !1) {
  const n = Ka(e);
  if (n && (!t || e.protected || e.readOnly)) return n;
  if (!b.document) return null;
  const o = Be(Ie(b.document));
  let r = o.find((s) => s.layer.id === e.id)?.parent;
  for (; r; ) {
    const s = o.find((c) => c.layer.id === r);
    if (!s) break;
    const a = Ka(s.layer);
    if (a) return a;
    r = s.parent;
  }
  return null;
}
function it(e) {
  return Dr(e) === null;
}
function kl() {
  if (!b.document || b.selection.length === 0) return !1;
  const e = Be(Ie(b.document)), t = new Set(b.selection);
  return b.selection.every((n) => {
    const o = e.find((s) => s.layer.id === n);
    if (!o || !it(o.layer) || !ac(e, o.parent) || o.layer.transform.width <= 0 || o.layer.transform.height <= 0) return !1;
    let r = o.parent;
    for (; r; ) {
      if (t.has(r)) return !1;
      r = e.find((s) => s.layer.id === r)?.parent ?? null;
    }
    return !0;
  });
}
function eE(e, t) {
  let n = 0, o = { x: 0, y: 0 };
  const r = () => {
    window.clearTimeout(n), n = 0;
  };
  e.addEventListener("pointerdown", (s) => {
    s.pointerType !== "touch" && s.pointerType !== "pen" || (o = { x: s.clientX, y: s.clientY }, n = window.setTimeout(() => {
      zs(o.x, o.y), navigator.vibrate?.(20);
    }, 550));
  }), e.addEventListener("pointermove", (s) => {
    Math.hypot(s.clientX - o.x, s.clientY - o.y) > 8 && r();
  }), e.addEventListener("pointerup", r), e.addEventListener("pointercancel", r);
}
let Bf = null, Cl;
const fv = "assemblash-pan-hint-v1";
function tE() {
  try {
    return window.sessionStorage.getItem(fv) !== null;
  } catch {
    return !1;
  }
}
function nE() {
  window.clearTimeout(Cl), S.canvasHints.hidden = !0;
  try {
    window.sessionStorage.setItem(fv, "panned");
  } catch {
  }
}
function oE() {
  !b.project || Bf === b.project || tE() || (Bf = b.project, S.canvasHints.hidden = !1, window.clearTimeout(Cl), Cl = window.setTimeout(() => {
    S.canvasHints.hidden = !0;
  }, 5e3));
}
let Fa = 0;
async function He(e = null, t = !1) {
  jo();
  const n = b.project;
  if (!n) return;
  const o = ++Fa, r = await oc(n, e);
  if (o !== Fa || b.project !== n) return;
  const s = await (t ? Bs : Xl)(n, r);
  o !== Fa || b.project !== n || sE(n, s);
}
const ot = /* @__PURE__ */ new Map(), pv = new Ty();
let As = !1;
function Vf(e, t) {
  return JSON.stringify(e?.pages.map((n) => n.pageId === t ? [n.pageId] : [n.pageId, n.width, n.height, n.revision ?? n.version]) ?? null);
}
async function oc(e, t = null) {
  const n = pv.start(e);
  let o;
  try {
    o = await bp(e);
  } catch (d) {
    throw n(!1), d;
  }
  const r = e === b.project ? b.document?.id ?? null : null, s = Vf(ot.get(e), r);
  n(!0) && (ot.set(e, o), ql(e, o?.root ?? null), o && r && jt.note(e, o.pages, r, !0));
  const a = ot.get(e) ?? null, c = t !== null && a?.pages.some((d) => d.pageId === t), l = Ry(a, c ? t : Go(e) ?? Ul(e));
  return e === b.project && (r && Vs(e, Xe({ project: e, document: r })), ii(), hv(), r && !S.canvas.hidden && !yt && Vf(a, r) !== s && Vr()), l;
}
function Jr(e, t = 0) {
  oc(e).then((n) => {
    e !== b.project || !b.document || (n !== Go(e) ? Ee("follow pages", () => He()) : la && rE(e, b.document.id));
  }).catch((n) => {
    t === 0 && Ht("pages", n);
    const o = kr(n) ? void 0 : Ps[t];
    o !== void 0 && window.setTimeout(() => {
      e === b.project && Jr(e, t + 1);
    }, o);
  });
}
let Hf = null;
function rE(e, t) {
  const n = ot.get(e)?.pages.find((r) => r.pageId === t)?.revision, o = `${e}
${t}
${n}`;
  n === void 0 || Hf === o || (Hf = o, Dn(!1, { project: e, documentId: t }));
}
function ys() {
  jt.doubt(), b.project && ot.get(b.project) && Jr(b.project);
}
function Wd(e) {
  jt.forget(e), ot.delete(e), pv.release(e), ql(e, null), Vs(e, null);
}
function sE(e, t) {
  b.document && b.document.id !== t.id && (iE(t.id), Ft?.keep(), b.drag && Ds(b.drag), b.drag = null, b.selection = [], Pt());
  const n = Xe({ project: e, document: t.id });
  Vs(e, n), Ul(e) !== n && ki(e, n), eo(t, !0), ii();
}
function hv() {
  if (!b.project) return;
  const e = ot.get(b.project);
  e ? (S.undo.disabled = !e.canUndo, S.redo.disabled = !e.canRedo) : fn && (S.undo.disabled = fn.position === 0, S.redo.disabled = fn.position >= fn.head);
}
function aE(e, t) {
  const n = ot.get(e) ?? null;
  ot.set(t, n), ql(t, n?.root ?? null), Vs(t, Go(e)), ki(t, Ul(e));
}
function vn() {
  const e = b.project ? ot.get(b.project) : null;
  return e ? e.pages.map((t) => t.pageId) : b.document ? [b.document.id] : [];
}
function _n() {
  return b.project ? Go(b.project) ?? ot.get(b.project)?.root ?? b.document?.id ?? null : null;
}
function ii() {
  const e = b.project ? ot.get(b.project) ?? null : null, t = b.project ? Go(b.project) : null;
  zy({
    index: Fy(e, t),
    count: e ? Math.max(e.pages.length, 1) : 1,
    busy: As,
    open: !!(b.project && b.document)
  });
}
function rc() {
  const e = b.project ? ot.get(b.project) : null, t = b.document;
  return e?.pages.some((n) => n.pageId === t?.id) ? e.pages : t ? [{ pageId: t.id, width: t.canvas.width, height: t.canvas.height, version: Re(t) }] : [];
}
function mv(e) {
  if (!b.document) return { left: 0, right: 0, top: 0, bottom: 0 };
  const t = window.devicePixelRatio || 1, { extents: n } = Yl(rc(), b.document.id, e, e.scale, t), o = (r) => Math.ceil(r * t - 1e-6) / t;
  return { left: o(n.side), right: o(n.side), top: o(n.top), bottom: o(n.bottom) };
}
function gv(e, t) {
  return { left: e.left + t.left, right: e.right + t.right, top: e.top + t.top, bottom: e.bottom + t.bottom };
}
function iE(e) {
  const t = _n();
  if (!b.document || !t || t === e || S.canvas.hidden) return;
  if (Cn(), sa(), b.zoom === null || !b.pan || !zo) {
    b.pan = null;
    return;
  }
  const n = Yl(rc(), t, zo, zo.scale, window.devicePixelRatio || 1).slots.find((o) => o.pageId === e);
  n && (b.pan = { x: b.pan.x + n.x, y: b.pan.y + n.y });
}
const jt = new dn(S.pageStack, {
  fetch: (e, t, n, o, r) => Pp(
    Vo(e, t.version, n, { pageId: t.pageId, encode: "fast", ...o ? { region: o } : {} }),
    r
  ),
  outdated: (e) => Jr(e),
  refused: kr,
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
    Ee("show page", () => Gd(e));
  },
  duplicate: (e) => {
    As || Ee("duplicate page", () => Sv(e));
  },
  addAt: (e) => {
    As || Ee("add page", () => jv(e));
  },
  regions: () => Or,
  loading: () => ea.pendingKey !== null || An.pendingKey !== null
});
function vv(e) {
  const t = b.document;
  if (!b.project || !t) {
    jt.layout(null);
    return;
  }
  const n = rc(), o = Yl(n, t.id, e, e.scale, window.devicePixelRatio || 1), r = n === ot.get(b.project)?.pages, s = Ko().bleed ? (Gy(t.canvas)?.top ?? 0) * e.scale : 0, a = s >= 4 && s <= 36 ? s : 0;
  jt.layout({ project: b.project, pages: n, listed: r, active: t.id, stack: o, width: e.width, labelRise: a });
}
function Zr(e = yt !== null || mo !== 0) {
  if (!b.document || S.canvas.hidden || !Ln) return;
  const t = yt, n = t ? t.zoom / t.from : 1, o = t ? {
    x: (t.view.left - t.left - t.x) / n,
    y: (t.view.top - t.top - t.y) / n,
    width: t.view.width / n,
    height: t.view.height / n
  } : { x: Ln.left - qo.x, y: Ln.top - qo.y, width: Pl.width, height: Pl.height };
  bv.draw(b.document.canvas, {
    x: -o.x * n,
    y: -o.y * n,
    scale: ci * n,
    width: o.width * n,
    height: o.height * n
  }), jt.look({ rect: o, zoom: ci * n, density: window.devicePixelRatio || 1, moving: e }), Gn.viewChanged(), b.drag?.moved && _r(b.drag);
}
const bv = new by(Z("rulers"), Z("page-marks"));
function yv() {
  S.workspace.classList.toggle("show-rulers", Ko().rulers);
}
yv();
jp(() => {
  yv(), zo && vv(zo), Zr(), Ls();
});
let El = null, Ao = null;
const uo = document.createElement("div");
uo.id = "guide-readout";
uo.setAttribute("aria-hidden", "true");
uo.hidden = !0;
document.body.append(uo);
function Kd(e) {
  return Ao && bn(Ao.target) ? { ...e.canvas, guides: Ao.list } : e.canvas;
}
function xv(e, t) {
  return document.elementsFromPoint(e, t).find((n) => n instanceof HTMLElement && n.matches(".layer-hitbox, #overlay")) ?? null;
}
const Gn = new gC({
  target: St,
  isShown: (e) => bn(e) && !S.canvas.hidden,
  page(e) {
    const t = S.canvas.getBoundingClientRect();
    if (!b.document || t.width === 0) return null;
    const { width: n, height: o } = b.document.canvas;
    return e === "vertical" ? { from: t.left, scale: t.width / n, size: n } : { from: t.top, scale: t.height / o, size: o };
  },
  overRuler(e, t, n) {
    if (!Ko().rulers) return !1;
    const o = Z("rulers").getBoundingClientRect();
    return e === "vertical" ? t < o.left + wu : n < o.top + wu;
  },
  capture(e, t) {
    try {
      t ? S.canvas.setPointerCapture(e) : S.canvas.hasPointerCapture(e) && S.canvas.releasePointerCapture(e);
    } catch {
    }
  },
  draw(e) {
    El = e, Ls();
  },
  commit(e, t) {
    const n = wv(e, t);
    n && Ht("edit guides", n);
  },
  click(e) {
    const t = xv(e.clientX, e.clientY);
    if (t?.matches(".layer-hitbox")) {
      const { clientX: n, clientY: o, shiftKey: r, ctrlKey: s, metaKey: a } = e;
      t.dispatchEvent(new PointerEvent("pointerdown", { bubbles: !0, cancelable: !0, clientX: n, clientY: o, shiftKey: r, ctrlKey: s, metaKey: a }));
    } else b.selection.length && !e.shiftKey && !e.ctrlKey && !e.metaKey && (b.selection = [], Rt(), ut(), ft());
  }
});
function wv(e, t) {
  if (b.document && bn(t))
    try {
      const o = My(e, Kd(b.document));
      Ao = { target: t, list: o };
    } catch (o) {
      if (o instanceof Ip) return o;
      throw o;
    }
  const n = Ao;
  return e.kind === "add" && !Ko().guides && wi("guides"), Ls(), me("edit guides", (o) => Iy(e, o.canvas), void 0, t, () => !0).finally(() => {
    Ao === n && (Ao = null, Ls());
  }), null;
}
function Ls() {
  S.overlay.querySelectorAll(".guide-grip").forEach((l) => l.remove());
  const e = b.document, t = St();
  if (uo.hidden = !El, !e || !t) return Sf(null);
  const n = Kd(e), o = Bl(n), r = El, s = r?.guide ? o.filter((l) => JSON.stringify(l) !== JSON.stringify(r.guide)) : o;
  bv.drawGuides(n, s, r && r.position !== null ? { axis: r.axis, position: r.position } : null), r && (uo.textContent = r.position !== null ? f("guides.readout", { position: ge(r.position) }) : f(r.guide ? "guides.releaseRemoves" : "guides.releaseCancels"), uo.style.left = `${r.pointer.x + 14}px`, uo.style.top = `${r.pointer.y + 14}px`);
  const { rulers: a, guides: c } = Ko();
  if (a && c) {
    const l = S.overlay.querySelector(".handle-box");
    for (const d of s.filter((u) => Vl(n, u))) {
      const u = document.createElement("div");
      u.className = `guide-grip guide-grip-${d.axis}`, u.dataset.position = String(d.position), u.style.setProperty("--at", Fp(n, d)), u.append(document.createElement("span")), u.addEventListener("pointerdown", (p) => Gn.begin(p, d.axis, d));
      for (const p of ["dblclick", "contextmenu"])
        u.addEventListener(p, (h) => {
          if (!(h instanceof MouseEvent)) return;
          h.preventDefault(), h.stopPropagation();
          const { clientX: v, clientY: g } = h;
          xv(v, g)?.dispatchEvent(new MouseEvent(p, { bubbles: !0, cancelable: !0, clientX: v, clientY: g }));
        });
      S.overlay.insertBefore(u, l);
    }
  }
  Sf({ page: `${t.project}:${t.document}`, canvas: n });
}
Z("rulers").addEventListener("pointerdown", (e) => {
  const t = e.target instanceof Element ? e.target.closest(".ruler") : null;
  t && Gn.begin(e, t.classList.contains("ruler-top") ? "horizontal" : "vertical", null);
});
async function jv(e) {
  await Qs(
    { action: "insert", at: e },
    (t) => t.pageIds[0] ?? null,
    (t) => f("pages.added", { index: kv(t, t.pageIds[0]) })
  );
}
async function Sv(e) {
  await Qs(
    { action: "duplicate", pageId: e },
    (t) => t.pageIds[0] ?? null,
    (t) => f("pages.duplicated", { index: kv(t, t.pageIds[0]) })
  );
}
async function Gd(e) {
  if (!b.project) return;
  await He(e, !0);
  const n = vn();
  be(f("pages.shown", { index: n.indexOf(_n() ?? "") + 1, count: n.length }));
}
async function Qs(e, t, n) {
  const o = b.project;
  if (o) {
    As = !0, ii();
    try {
      const r = await Uy(o, e, vn());
      await He(t(r)), be(n(r));
    } finally {
      As = !1, ii();
    }
  }
}
function kv(e, t) {
  return t ? e.pages.indexOf(t) + 1 : 0;
}
const Bn = document.createElement("input");
Bn.type = "file";
Bn.multiple = !0;
Bn.accept = "image/png,image/jpeg,image/webp,image/gif";
Bn.hidden = !0;
document.body.append(Bn);
Bn.addEventListener("change", () => {
  const e = [...Bn.files ?? []];
  Bn.value = "", e.length && Zs("add images as pages", async (t) => {
    const n = [];
    for (const r of e) n.push((await xi(t.project, Xe(t), r)).asset.id);
    const o = vn().indexOf(t.document) + 1;
    await Qs(
      { action: "insertImages", assets: n, at: o },
      (r) => r.pageIds[0] ?? null,
      (r) => Ke("pages.imagesAdded", r.pageIds.length)
    );
  });
});
Jy({
  previous: () => {
    Ee("show page", () => Uf(-1));
  },
  next: () => {
    Ee("show page", () => Uf(1));
  },
  add: () => {
    Ee("add page", () => jv(vn().indexOf(_n() ?? "") + 1));
  },
  // These three name the page that the person saw, also when the action waits.
  duplicate: () => {
    const e = _n();
    e && Ee("duplicate page", () => Sv(e));
  },
  addImages: () => Bn.click(),
  moveUp: () => qf(-1),
  moveDown: () => qf(1),
  remove: () => {
    const e = b.project, t = _n();
    t && Ee("remove page", () => cE(e, t));
  }
});
async function cE(e, t) {
  const n = e !== null && e === b.project ? ot.get(e) : null, o = vn().indexOf(t);
  if (!n || o < 0 || !window.confirm(f("pages.removeConfirm", { index: o + 1 }))) return;
  const r = t === _n() ? bx(n, t) : null;
  await Qs(
    { action: "remove", pageId: t },
    () => r,
    () => f("pages.removed")
  );
}
function qf(e) {
  const t = _n();
  t && Ee("move page", async () => {
    const n = vn().indexOf(t), o = n + e;
    n < 0 || o < 0 || o >= vn().length || await Qs(
      { action: "move", pageId: t, to: o },
      () => t,
      () => f("pages.moved", { index: o + 1 })
    );
  });
}
async function Uf(e) {
  const t = vn()[vn().indexOf(_n() ?? "") + e];
  t && await Gd(t);
}
function eo(e, t = !1) {
  const n = b.drag?.mode === "resize" ? b.drag : Nt;
  n && (e.id !== b.document?.id || Re(e) !== n.version) && jo(), e !== Wf && (Wf = e, Sn += 1, _p());
  const o = b.document;
  b.document = e, Gn.pageChanged(), Ug(e);
  const r = o !== e && (!o || Re(o) !== Re(e) || JSON.stringify(o) !== JSON.stringify(e));
  b.project && ot.get(b.project)?.pages.find((l) => l.pageId === e.id)?.revision === void 0 && jt.store.note(dn.key(b.project, e.id), { version: Re(e) }, r && o?.id === e.id), de.active && r && (de.active.record.thumbnailRevision++, on()), Lp(b.project, e), b.selection = b.selection.filter(
    (l) => Be(Ie(e)).some(({ layer: d }) => d.id === l)
  ), S.version.textContent = ge(Re(e)), S.canvasEmpty.hidden = !0, S.canvas.hidden = !1, S.canvasControlsRoot.hidden = !1, Ll && (Ll = !1, So(!0, !1)), oE(), Wl(
    `${ge(Math.round(e.canvas.width))} × ${ge(Math.round(e.canvas.height))}`
  ), b.slots = e.slots ?? [];
  const s = b.drag?.mode === "resize" ? null : b.drag;
  (hn !== null || s && r) && Re(e) !== hn && (Pt(), s && (s.previewActive = !1, s.adoptedDelta = void 0));
  const a = `${b.project ?? ""}
${e.canvas.width}
${e.canvas.height}`, c = a !== Tl;
  Tl = a, fE(e), Vr(), Xd(), c ? Yn() : Jd(), Rt(), ft(), Hv(), Ft?.form.isConnected && !b.selection.length && Ft.target.project === b.project && Ft.target.document === e.id ? Ft.follow(e) : ut(), Cv(t);
}
function Cv(e = !1) {
  !e && b.project && ot.get(b.project) && Jr(b.project), lE().catch((t) => Ht("presets", t)), CE().catch((t) => Ht("history", t));
}
let Nl = 0;
async function lE() {
  if (!b.project) return;
  const e = ++Nl, t = await By(b.project);
  e === Nl && (b.presets = t);
}
const dE = 110, Ev = 96, uE = 96;
let yt = null, Vn = 0, mo = 0, ci = 1, qo = { x: 0, y: 0 }, Yd = null, Pl = { width: 0, height: 0 }, zo = null, Ln = null, Tl = null;
function un() {
  S.canvas.dataset.view = yt !== null || mo !== 0 ? "moving" : ea.pendingKey !== null || An.pendingKey !== null ? "loading" : "settled";
}
function Nv() {
  un(), jt.pump();
}
const ea = new fg({ onIdle: Nv }), An = new fg({ onIdle: Nv });
let as = 0, li = null, Sn = 0, Wf = null, Or = !1, Kf = null, fs = null, Hn = null, Fo = null, _a = null;
async function Pv() {
  await Promise.all([ea.idle(), An.idle(), jt.idle()]);
}
function fE(e) {
  if (!b.project) return;
  const t = dn.key(b.project, e.id);
  if (_a === t) return;
  const n = _a !== null;
  if (_a = t, !n) return;
  zr(), di(null), Hn = null;
  const o = jt.held(b.project, e.id, Qo());
  o && (di(o.url), Hn = { project: b.project, revision: Sn, scale: o.scale });
}
function di(e) {
  const t = S.canvasImage.src;
  e === null ? S.canvasImage.removeAttribute("src") : S.canvasImage.src = e, t.startsWith("blob:") && t !== e && !jt.store.owns(t) && URL.revokeObjectURL(t);
}
function Xd(e = 0) {
  if (!b.project || !b.document) return;
  const t = b.project, n = Re(b.document), o = Sn, r = Qo(), s = rc().length > 1 ? dn.key(t, b.document.id) : null, a = s === null ? null : jt.store.content(s);
  li = r, as += 1;
  const c = as;
  ea.request(`${t}
${n}
${r}
${as}`, async (l) => {
    let d;
    try {
      d = await Pp(Vo(t, n, r, { encode: "fast" }), l);
    } catch (g) {
      if (l.aborted || $p(g)) return;
      e === 0 && Ht("preview", g);
      const y = kr(g) ? void 0 : Ps[e];
      if (y === void 0) {
        as === c && !kr(g) && (li = null);
        return;
      }
      window.setTimeout(() => {
        as === c && b.project === t && Sn === o && Xd(e + 1);
      }, y);
      return;
    }
    const u = b.document;
    if (l.aborted || b.project !== t || !u || Sn !== o)
      return;
    const { blob: p, revision: h } = d, v = s !== null && a !== null ? jt.store.answered(s, a, h) : null;
    di((s !== null && v !== null ? jt.store.put(s, v, r, p) : null) ?? URL.createObjectURL(p)), Hn = { project: t, revision: o, scale: r }, !b.drag && (hn === null || n >= hn) && Pt(), S.canvasImage.dataset.previewName = u.name ?? t, S.canvasImage.alt = f("canvas.previewAlt", { name: u.name ?? t }), Fo && !Rv() && zr(), Mv(), V1();
  }), un();
}
function pE() {
  !b.document || Qo() === li || Xd();
}
function ta() {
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
function na(e = ta()) {
  if (!b.document) return 1;
  const t = Math.max(1, S.stageViewport.clientWidth - e.left - e.right), n = Math.max(1, S.stageViewport.clientHeight - e.top - e.bottom);
  return Math.min(
    t / b.document.canvas.width,
    n / b.document.canvas.height,
    1
  );
}
function oa() {
  return b.zoom ?? na();
}
function Qo() {
  if (!b.document) return 1;
  const e = Math.max(1, window.devicePixelRatio || 1);
  return pg(b.document.canvas, oa() * e);
}
function Tv() {
  return ci * (window.devicePixelRatio || 1);
}
function Rv() {
  return !Or || !b.document || S.canvas.hidden ? !1 : hg(Qo(), Tv());
}
function zr() {
  const e = Fo;
  Fo = null, e && (e.image.remove(), URL.revokeObjectURL(e.url));
}
function Mv() {
  const e = Fo;
  if (!e) return;
  const t = b.document !== null && e.project === b.project && e.revision === Sn, n = Hn !== null && Hn.project === e.project && Hn.revision === e.revision;
  e.image.hidden = !(t || n);
}
function Gf() {
  Or && (Or = !1, console.warn("the engine does not render preview regions; the editor shows the whole-canvas preview only"), zr());
}
function Jd() {
  if (!b.project || !b.document || S.canvas.hidden || !Rv()) {
    An.cancel();
    const u = b.document ? Qo() : 0;
    (!Or || !b.document || S.canvas.hidden || Hn !== null && Hn.scale >= u) && zr(), un();
    return;
  }
  const e = b.project, t = { width: b.document.canvas.width, height: b.document.canvas.height }, n = Re(b.document), o = Sn, r = window.devicePixelRatio || 1, s = Tv(), a = mg(t, tu(S.canvas), Br()), c = a && gg(t, a, s, Math.round(uE * r));
  if (!a || !c) {
    An.cancel(), zr(), un();
    return;
  }
  const l = Fo;
  if (l && l.project === e && l.revision === o && Math.abs(l.region.scale - c.scale) <= c.scale * 1e-9 && vg(l.region, a, t, 0.5 / c.scale)) {
    An.cancel(), un();
    return;
  }
  const d = [e, o, c.scale, c.x, c.y, c.w, c.h].join(`
`);
  if (d === Kf) {
    An.cancel(), un();
    return;
  }
  An.request(d, async (u) => {
    let p;
    try {
      const w = await yi(
        Vo(e, n, c.scale, { region: c, encode: "fast" }),
        u
      ), C = bk(new Uint8Array(await w.slice(0, 24).arrayBuffer()));
      if (C && !pf(C, c.pixels)) {
        Gf();
        return;
      }
      p = URL.createObjectURL(w);
    } catch (w) {
      if (u.aborted || $p(w)) return;
      w instanceof Ge && w.code === "previewTooLarge" ? Kf = d : kr(w) ? Ht("preview", w) : hE(d, w);
      return;
    }
    const h = document.createElement("img");
    h.id = "canvas-region", h.alt = "", h.draggable = !1, h.src = p;
    const v = await h.decode().then(() => !0, () => !1), g = u.aborted || b.project !== e || !b.document || Sn !== o, y = v && pf({ width: h.naturalWidth, height: h.naturalHeight }, c.pixels);
    if (v && !y && Gf(), g || !y) {
      URL.revokeObjectURL(p);
      return;
    }
    h.style.left = `${c.x / t.width * 100}%`, h.style.top = `${c.y / t.height * 100}%`, h.style.width = `${c.w / t.width * 100}%`, h.style.height = `${c.h / t.height * 100}%`, h.dataset.version = String(n), h.dataset.scale = String(c.scale), h.dataset.region = [c.x, c.y, c.w, c.h].join(",");
    const x = Fo;
    Fo = { project: e, revision: o, region: c, url: p, image: h }, fs = null, Mv(), S.canvasImage.after(h), x && (x.image.remove(), URL.revokeObjectURL(x.url));
  }), un();
}
function hE(e, t) {
  const n = { key: e, count: fs?.key === e ? fs.count + 1 : 1 };
  n.count === 1 && Ht("preview", t);
  const o = Ps[n.count - 1];
  fs = o === void 0 ? null : n, o !== void 0 && window.setTimeout(() => {
    fs === n && mo === 0 && Jd();
  }, o);
}
function mE() {
  b.document && mg(b.document.canvas, tu(S.canvas), Br()) && pE(), Jd();
}
function Rt() {
  Y1.setSnapshot({
    document: b.document,
    selectedIds: b.selection,
    query: Rs,
    history: fn,
    dock: Lr,
    thumbnails: gE()
  });
}
let Yf = null, Xf = null;
function gE() {
  return b.project !== Yf && (Yf = b.project, Zy(b.project)), !b.project || !b.document || (b.document !== Xf && (Xf = b.document, _p()), Be(Ie(b.document)).length > Qy) ? null : {
    project: b.project,
    version: Re(b.document),
    canvas: { width: b.document.canvas.width, height: b.document.canvas.height }
  };
}
function sc(e, t) {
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
function ac(e, t) {
  let n = t;
  for (; n; ) {
    const o = e.find((r) => r.layer.id === n);
    if (!o || o.layer.transform.flipHorizontal || o.layer.transform.flipVertical) return null;
    n = o.parent;
  }
  return sc(e, t);
}
function ft() {
  if (qd.reposition(), S.overlay.replaceChildren(), Ls(), !b.document) return;
  const { width: e, height: t } = b.document.canvas, n = Be(Ie(b.document)), o = n.flatMap(({ layer: l, parent: d }) => {
    const u = ac(n, d);
    return u ? [{
      layer: l,
      x: l.transform.x + u.x,
      y: l.transform.y + u.y,
      width: l.transform.width,
      height: l.transform.height
    }] : [];
  });
  for (const l of o) {
    const d = document.createElement("div");
    d.className = "layer-hitbox", d.dataset.id = l.layer.id, d.style.left = `${l.x / e * 100}%`, d.style.top = `${l.y / t * 100}%`, d.style.width = `${l.width / e * 100}%`, d.style.height = `${l.height / t * 100}%`, d.style.transformOrigin = "center", d.style.transform = `rotate(${l.layer.transform.rotation ?? 0}deg)`, d.addEventListener("pointerdown", (u) => {
      u.shiftKey || u.ctrlKey || u.metaKey ? b.selection = b.selection.includes(l.layer.id) ? b.selection.filter((p) => p !== l.layer.id) : [...b.selection, l.layer.id] : b.selection.includes(l.layer.id) || (b.selection = [l.layer.id]), Rt(), ut(), ft();
    }), d.addEventListener("dblclick", (u) => {
      u.stopPropagation(), l.layer.type === "text" && Hr(l.layer);
    }), d.addEventListener("contextmenu", (u) => {
      u.preventDefault(), b.selection.includes(l.layer.id) || (b.selection = [l.layer.id]), Rt(), ut(), ft(), zs(u.clientX, u.clientY);
    }), eE(d), S.overlay.append(d);
  }
  const r = o.filter(({ layer: l }) => b.selection.includes(l.id));
  if (r.length === 0) return;
  Qd(r.map(({ layer: l }) => l.id));
  const s = r.length === 1 ? {
    x: r[0].x,
    y: r[0].y,
    width: r[0].width,
    height: r[0].height
  } : tc(r.map((l) => ({
    x: l.x,
    y: l.y,
    width: l.width,
    height: l.height,
    rotation: l.layer.transform.rotation ?? 0
  }))), a = document.createElement("div");
  if (a.className = "handle-box", a.style.left = `${s.x / e * 100}%`, a.style.top = `${s.y / t * 100}%`, a.style.width = `${s.width / e * 100}%`, a.style.height = `${s.height / t * 100}%`, a.style.transformOrigin = "center", r.length === 1 && (a.style.transform = `rotate(${r[0]?.layer.transform.rotation ?? 0}deg)`), a.dataset.ids = b.selection.join(","), a.addEventListener("contextmenu", (l) => {
    l.preventDefault(), l.stopPropagation(), zs(l.clientX, l.clientY);
  }), r.every(({ layer: l }) => it(l))) {
    a.addEventListener("pointerdown", (d) => qc(d, r, "move")), a.addEventListener("dblclick", (d) => {
      d.stopPropagation();
      const u = r.length === 1 && r[0]?.layer.type === "text" ? r[0].layer : null;
      u && Hr(u);
    }), kl() || (a.title = f("canvas.resizeUnavailable"));
    for (const d of kl() ? ["nw", "n", "ne", "e", "se", "s", "sw", "w"] : []) {
      const u = document.createElement("button");
      u.type = "button", u.className = `resize-handle handle-${d}`, u.dataset.handle = d, u.dataset.resizeHandle = d, u.setAttribute("aria-label", f("canvas.resizeHandle", { handle: d })), u.title = f("canvas.resizeHelp"), u.setAttribute("aria-description", u.title), u.dataset.i18nAttr = "title:canvas.resizeHelp;aria-description:canvas.resizeHelp", u.addEventListener("pointerdown", (p) => {
        p.stopPropagation(), qc(p, r, "resize", d);
      }), a.append(u);
    }
    const l = document.createElement("button");
    l.type = "button", l.className = "rotation-handle", l.setAttribute("aria-label", f("canvas.rotateSelection")), l.dataset.i18nAttr = "aria-label:canvas.rotateSelection", l.innerHTML = '<i class="ph ph-arrow-clockwise" aria-hidden="true"></i>', l.addEventListener("pointerdown", (d) => {
      d.stopPropagation(), qc(d, r, "rotate");
    }), a.append(l);
  } else
    a.classList.add("guarded"), a.title = r.map(({ layer: l }) => Dr(l)).filter(Boolean).join("; ");
  S.overlay.append(a);
}
let Ft = null, Sa = null;
const vE = {
  dimension: "canvas.invalidDimension",
  inset: "canvas.invalidInset",
  side: "canvas.emptySide"
}, ka = {
  margins: { label: "canvas.margins", hint: "canvas.marginsHint", clear: "canvas.clearMargins" },
  bleed: { label: "canvas.bleed", hint: "canvas.bleedHint", clear: "canvas.clearBleed" }
};
function bE(e) {
  const t = St();
  if (!b.document || !t) return;
  let n = b.document.canvas, o = b.document.assets ?? [];
  const r = de.active?.record.canvasDrafts;
  let s = Zk(r?.get(t.document), n);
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
    ...ur.map((P) => `<fieldset class="canvas-insets" id="canvas-${P}" aria-describedby="canvas-${P}-hint"><legend data-i18n="${ka[P].label}"></legend><p id="canvas-${P}-hint" class="hint" data-i18n="${ka[P].hint}"></p><div id="canvas-${P}-linked-mount"></div><div class="property-grid">${ln.map((z) => `<div class="field" id="canvas-${P}-${z}-mount"></div>`).join("")}</div><div id="canvas-${P}-clear-mount"></div></fieldset>`),
    '<p id="canvas-overtaken" class="hint" role="status" hidden></p>',
    '<p id="canvas-error" class="control-error" role="alert" hidden></p>',
    '<div class="canvas-actions"><div id="canvas-reset-mount"></div><div id="canvas-apply-mount"></div></div>'
  ].join("");
  for (const P of a.querySelectorAll(".canvas-insets [data-i18n]"))
    P.textContent = f(P.dataset.i18n);
  const c = (P) => a.querySelector(`#${P}`), l = (P) => {
    let z = P();
    return Ce.push(() => z()), () => ed(() => {
      z(), z = P();
    });
  }, d = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
  let p = null, h = null;
  const v = (P, z) => {
    P.disabled = !z, z ? P.removeAttribute("data-disabled") : P.setAttribute("data-disabled", "true");
  }, g = (P) => P === "width" ? f("canvas.widthPx") : P === "height" ? f("canvas.heightPx") : f(`canvas.side.${P.split(".")[1]}`);
  for (const P of oi) {
    const z = `canvas-${P.replace(".", "-")}`;
    Ce.push(Et(c(`${z}-mount`), {
      id: z,
      label: () => g(P),
      value: Mr(s, n, P),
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
  const y = { margins: ya(s, n, "margins"), bleed: ya(s, n, "bleed") }, x = {}, w = Object.fromEntries(ur.map((P) => [P, l(() => vs(c(`canvas-${P}-linked-mount`), {
    id: `canvas-${P}-linked`,
    label: () => f("canvas.sidesLinked"),
    checked: y[P],
    onChange(z) {
      if (y[P] = z, !z || ya(s, n, P)) return;
      const H = ln.filter((X) => !s.texts[`${P}.${X}`]?.bad), A = [x[P], ...H].find((X) => X && H.includes(X));
      if (!A) return;
      const q = Mr(s, n, `${P}.${A}`);
      for (const X of ln) C(`${P}.${X}`, q);
      V();
    }
  }))]));
  for (const P of ur)
    Ce.push(lt(c(`canvas-${P}-clear-mount`), {
      id: `canvas-${P}-clear`,
      label: () => f(ka[P].clear),
      variant: "subtle",
      onClick() {
        for (const z of ln) C(`${P}.${z}`, "");
        V();
      }
    }));
  function C(P, z) {
    const H = d.get(P);
    H && (H.value = z), yf(s, n, P, z, !1);
  }
  let j = "#ffffff", k = !1;
  const N = () => {
    j = s.background?.color ?? n.background ?? "#ffffff", k = s.background?.transparent ?? n.background == null;
  };
  N();
  const L = l(() => Kg(c("canvas-background-paint"), {
    id: "canvas-background",
    label: f("common.background"),
    value: j,
    disabled: !1,
    badText: s.badColor,
    onBadText(P) {
      P === void 0 ? delete s.badColor : s.badColor = P, D();
    },
    onCommit(P) {
      j = P, k && (k = !1, O()), pl(s, n, j, k), D();
    }
  })), O = l(() => vs(c("canvas-transparent-mount"), {
    id: "canvas-transparent",
    label: () => f("canvas.transparentBackground"),
    checked: k,
    onChange(P) {
      k = P, P && s.badColor !== void 0 && (delete s.badColor, L()), pl(s, n, j, k), D();
    }
  }));
  let T = n.backgroundImage ?? null;
  const $ = l(() => o1(c("canvas-background-image-mount"), {
    assets: o,
    value: T,
    onChange(P) {
      T = P, me(P ? "set canvas background image" : "clear canvas background image", P ? { op: "updateCanvas", backgroundImage: P } : { op: "updateCanvas", clearBackgroundImage: !0 }, void 0, t);
    },
    onUpload(P) {
      Ee("upload canvas background image", async () => {
        Eo(t);
        const z = await xi(t.project, Xe(t), P), H = {
          op: "updateCanvas",
          backgroundImage: { asset: z.asset.id, fit: T?.fit ?? "fill" }
        }, A = await Un(t.project, Xe(t), H, z.version);
        be(f("status.editDone", { version: A.version })), A.document ? eo(A.document) : await He();
      });
    }
  })), R = a1(c("canvas-size-anchor-grid"), s.anchor ?? "top-left", !0, (P) => {
    s.anchor = P, D();
  });
  Ce.push(R.destroy);
  const B = a.querySelector(".canvas-anchor-fieldset"), F = c("canvas-overtaken"), _ = c("canvas-error");
  Sa?.document === t.document && (_.textContent = Sa.message, _.hidden = !1), Sa = null, Ce.push(lt(c("canvas-reset-mount"), {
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
  })), Ce.push(lt(c("canvas-apply-mount"), {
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
    if (!p || !h || d.size < oi.length) return;
    for (const [H, A] of d) {
      const q = Gk(s, n, H);
      A.setCustomValidity(q ? f(vE[q]) : "");
    }
    a.querySelector("input[data-paint-solid]")?.setCustomValidity(s.badColor === void 0 ? "" : f("canvas.invalidColor")), B.disabled = !ri(s), R.setState(s.anchor ?? "top-left", !ri(s));
    const P = Yk(s, n).map((H) => {
      if (H === "background") {
        const q = n.background ?? null, X = q === null ? f("canvas.transparentBackground") : typeof q == "string" ? q : f("paint.gradient");
        return `${f("common.background")}: ${X}`;
      }
      return `${H.includes(".") ? `${f(ka[H.split(".")[0]].label)} ` : ""}${g(H)}: ${Rr(n, H) || "–"}`;
    }), z = P.length ? f("canvas.overtaken", { fields: P.join(", ") }) : "";
    F.textContent !== z && (F.textContent = z), F.hidden = !z, v(p, !Dc(s)), v(h, !Dc(s));
  }
  function V() {
    _.hidden = !0, _.textContent = "", D();
  }
  const M = (P) => {
    const z = P.target, H = z instanceof HTMLInputElement ? u.get(z) : void 0;
    if (H && z instanceof HTMLInputElement) {
      (P.type === "input" || !s.texts[H]?.bad) && yf(s, n, H, z.value, z.validity.badInput);
      const A = ur.find((q) => H.startsWith(`${q}.`));
      if (A && P.type === "input" && (x[A] = H.split(".")[1]), A && y[A] && P.type === "input" && !z.validity.badInput)
        for (const q of ln) `${A}.${q}` !== H && C(`${A}.${q}`, z.value);
    }
    V();
  };
  a.addEventListener("input", M), a.addEventListener("change", M), a.addEventListener("reset", (P) => {
    P.preventDefault();
    const z = s.badColor !== void 0;
    s = fl(), _.hidden = !0, z && L(), b.document?.id === t.document && I(b.document), d.get("width")?.focus();
  }), a.addEventListener("submit", (P) => {
    if (P.preventDefault(), D(), !p || p.disabled || !a.reportValidity()) return;
    const z = Xk(s, n);
    if (z) {
      _.textContent = f(
        z.axis === "width" ? "canvas.noSafeWidth" : "canvas.noSafeHeight",
        { total: ge(z.total), size: ge(z.size) }
      ), _.hidden = !1;
      return;
    }
    const H = s, A = Object.keys(H.texts).length > 0;
    s = fl(), V(), E(), me("update canvas", (q) => Ig(H, q.canvas), (q) => {
      const ne = bn(t) && Ft?.target.document === t.document;
      ne && Ft.keep(), r?.set(t.document, Jk(H, r.get(t.document))), ne && (A && q instanceof Ge && kr(q) && (Sa = { document: t.document, message: Xr(q) }), Ft = null, ut());
    }, t, (q, X) => JSON.stringify(q.canvas) === JSON.stringify(X.canvas));
  });
  function E() {
    Dc(s) ? r?.delete(t.document) : r?.set(t.document, structuredClone(s));
  }
  function I(P) {
    const z = { color: j, transparent: k }, H = n;
    n = P.canvas, Mg(s, n);
    for (const [q, X] of d) {
      const ne = Rr(n, q);
      !s.texts[q] && (X.value !== ne || X.validity.badInput) && (X.value = ne);
    }
    for (const q of ur) {
      const X = ya(s, n, q), ne = ln.some((se) => s.texts[`${q}.${se}`]);
      X === y[q] || X && (ne || JSON.stringify(H[q]) === JSON.stringify(n[q])) || (y[q] = X, w[q]());
    }
    N(), !Vc(z.color, j) && !a.querySelector("[data-unapplied-paint]") && L(), z.transparent !== k && O();
    const A = n.backgroundImage ?? null;
    (!Vc(A, T) || !Vc(o, P.assets ?? [])) && (T = A, o = P.assets ?? [], $()), D();
  }
  Ft = { target: t, form: a, follow: I, keep: E }, D(), e.append(a);
}
function xr(e, t) {
  const n = z1(
    e,
    t,
    !["Clip and mirror", "Appearance", "Effects", "Presets", "Slots"].includes(t)
  );
  return Av.push(n.destroy), n.body;
}
const Iv = [], Ce = [], Av = [];
let fo = 0;
function Bc(e, t, n, o, r, s, a, c, l = !1) {
  Ce.push(Kg(e, { id: t, label: n, value: o, disabled: r, onCommit: s, className: a, clear: c, compact: l }));
}
function Vc(e, t) {
  return JSON.stringify(e) === JSON.stringify(t);
}
function Jf(e, t) {
  const n = Pk({ store: () => lo }, (o) => {
    me("change font", { op: "update", id: e.id, fontFamily: o });
  });
  return Iv.push(n), n.setFamily(e.fontFamily), n.setDisabled(t), n;
}
let Zf = "";
function yE(e) {
  const t = e.map((n) => n.id).join(",");
  t !== Zf && e.length === 1 && e[0]?.type === "text" && (No("properties"), window.matchMedia("(max-width: 720px)").matches && !wr() && Pn(!0)), Zf = t;
}
function ut() {
  ed(xE);
}
function xE() {
  Ft?.keep(), Ft = null;
  for (const R of Iv.splice(0)) R.destroy();
  for (const R of Ce.splice(0)) R();
  for (const R of Av.splice(0)) R();
  dl(S.inspector), dl(S.advancedInspector), S.inspector.replaceChildren(), S.advancedInspector.replaceChildren();
  let e = S.advancedInspector;
  const t = (R) => (e = xr(S.advancedInspector, R), e), n = Zt(), o = n.length === 1 ? n[0] ?? null : null;
  yE(n);
  const r = n.map((R) => R.id).join(",");
  if (r !== _f && (ro.clear(), _f = r), S.deleteLayer.disabled = n.length === 0 || n.some((R) => !it(R)), S.groupLayers.disabled = n.length < 2 || n.some((R) => !it(R)), ru(n), S.inspector.hidden = n.length === 0, qd.set(n.length ? su(n) : [], n.some((R) => !!R.protected)), n.length === 0) {
    const R = document.createElement("p");
    if (R.className = "empty-panel-copy", R.dataset.i18n = b.document ? "editor.setCanvasHint" : "editor.openProjectHint", R.textContent = f(b.document ? "editor.setCanvasHint" : "editor.openProjectHint"), e.append(R), b.document) {
      const B = xr(S.advancedInspector, "Canvas");
      bE(B);
      const F = St();
      F && Ce.push(wC(xr(S.advancedInspector, "Guides"), (_) => {
        const D = wv(_, F);
        return D && $g(D);
      }, (_) => be(_, "error")));
    }
    return;
  }
  const s = n.some((R) => !it(R));
  let a = 0;
  const c = (R, B, F, _ = s, D = "toolbar-action", V, M = !1) => {
    const E = document.createElement("span");
    return E.className = "inspector-button-host", E.style.display = "contents", Ce.push(lt(E, {
      id: `inspector-action-${++a}`,
      label: () => f(R),
      icon: B,
      className: D,
      iconOnly: M,
      tooltip: !0,
      disabled: _,
      onMount(I) {
        V?.(I);
      },
      onClick: F
    })), E;
  };
  if (o?.type === "text") {
    const R = document.createElement("label");
    R.className = "toolbar-field toolbar-font", R.append(Ff("editor.fontFamily")), R.firstElementChild?.classList.add("sr-only");
    const B = Jf(o, s);
    R.append(B.root), S.inspector.append(R);
    const F = document.createElement("span");
    F.className = "toolbar-field toolbar-number", Ce.push(Et(F, {
      id: "toolbar-font-size",
      label: () => f("editor.fontSize"),
      title: () => f("editor.fontSize"),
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
    })), S.inspector.append(F);
    const _ = document.createElement("div");
    _.className = "toolbar-paint", Bc(
      _,
      "text-color",
      f("editor.textColour"),
      o.color ?? "#000000",
      s,
      (V) => {
        me("change colour", { op: "update", id: o.id, color: V });
      },
      "toolbar-colour",
      void 0,
      !0
    ), S.inspector.append(_);
    for (const [V, M] of [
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
      }[V], I = c(E, M, () => {
        me(`align text ${V}`, { op: "update", id: o.id, align: V });
      }, s, "icon-button toolbar-icon", (P) => {
        const z = (o.align ?? "left") === V;
        P.dataset.textAlign = V, P.classList.toggle("selected", z), P.setAttribute("aria-pressed", String(z));
      }, !0);
      S.inspector.append(I);
    }
    const D = document.createElement("span");
    D.className = "toolbar-divider", S.inspector.append(D);
  } else {
    const R = document.createElement("span");
    R.className = "selection-label", n.length === 1 ? R.textContent = o?.type ?? f("editor.layerGeneric") : (R.dataset.i18nCount = "editor.layerCount", R.dataset.count = String(n.length), R.textContent = Ke("editor.layerCount", n.length)), S.inspector.append(R);
  }
  const l = n.map((R) => R.id);
  if (S.inspector.append(
    c("editor.centreHorizontally", "ph-align-center-horizontal", () => {
      me("centre horizontally", { op: "centerOnCanvas", ids: l, axis: "horizontal" });
    }, s, "toolbar-action toolbar-compact"),
    c("editor.centreVertically", "ph-align-center-vertical", () => {
      me("centre vertically", { op: "centerOnCanvas", ids: l, axis: "vertical" });
    }, s, "toolbar-action toolbar-compact"),
    c("position.title", "ph-bounding-box", () => Xn(), !1, "toolbar-action position-button")
  ), l.length > 1 && S.inspector.append(c("layers.groupButton", "ph-stack", () => {
    me("group", { op: "group", ids: l });
  })), S.inspector.append(c("editor.duplicate", "ph-copy", () => {
    Bt("duplicate", l.map((R) => ({ op: "duplicate", id: R })));
  })), !o) {
    const R = document.createElement("p");
    R.className = "empty-panel-copy";
    const B = n.filter((_) => _.type === "text"), F = B.length > 1 && new Set(B.map((_) => _.fontFamily)).size > 1;
    R.dataset.i18n = F ? "properties.mixedFonts" : "editor.selectionCountHint", R.textContent = F ? f("properties.mixedFonts") : f("editor.selectionCountHint", { count: n.length }), e.append(R);
    return;
  }
  const d = Dr(o);
  if (d) {
    const R = document.createElement("p");
    R.className = "guarded-note", R.textContent = d, e.append(R);
  }
  const u = (R, B, F, _ = "number", D, V, M = !1) => {
    const E = document.createElement("div");
    E.className = "field", Ce.push(Et(E, {
      id: V ?? `field-${R.replaceAll(".", "-")}`,
      label: () => f(R),
      value: B,
      type: _,
      className: V,
      disabled: d !== null || M,
      list: D,
      scrub: R === "properties.fontSize" ? { min: 1 } : R === "properties.cornerRadius" || R === "properties.clipRadius" ? { min: 0 } : void 0,
      onCommit(I) {
        if (I === B) return;
        const P = F(I);
        P && me(`change ${f(R)}`, P);
      }
    })), e.append(E);
  }, p = (R, B, F, _, D, V = !1) => {
    const M = document.createElement("div");
    M.className = "field", Ce.push(Et(M, {
      id: B,
      label: () => f(R),
      value: F,
      className: B,
      disabled: d !== null || V,
      options: _,
      onCommit: D
    })), e.append(M);
  }, h = (R, B, F, _, D) => {
    const V = document.createElement("div");
    V.className = "field paint-field", Bc(
      V,
      B,
      f(R),
      F,
      d !== null,
      (M) => {
        me(`change ${f(R)}`, _(M));
      },
      B,
      D ? {
        label: f("canvas.none"),
        className: D.className,
        title: f("canvas.removeColor", { label: f(R).toLowerCase() }),
        disabled: D.disabled,
        onClear: D.onClear
      } : void 0
    ), e.append(V);
  };
  if (o.type === "text") {
    e = t("Typography");
    const R = document.createElement("span");
    R.style.display = "contents", Ce.push(lt(R, {
      id: "edit-layer-text",
      label: () => f("canvas.editText"),
      icon: "ph-pencil-simple",
      className: "wide-action edit-text-button",
      disabled: d !== null,
      onClick: () => Hr(o)
    })), e.append(R);
    const B = lo.families.includes(o.fontFamily), F = document.createElement("div");
    F.className = "current-font-summary";
    const _ = document.createElement("strong");
    _.className = "current-font-family", _.textContent = o.fontFamily;
    const D = document.createElement("span");
    if (D.className = "current-font-face", D.textContent = `${o.fontWeight ?? 400} · ${o.fontStyle ?? "normal"} · ${o.fontSize} px`, F.append(_, D), B) {
      const A = document.createElement("span");
      A.className = "current-font-specimen";
      const q = lo.faces.find(
        (X) => X.family === o.fontFamily && X.weight === (o.fontWeight ?? 400) && X.style === (o.fontStyle ?? "normal")
      );
      if (q)
        yg(A, q);
      else {
        const X = document.createElement("span");
        X.className = "font-specimen-status", X.textContent = f("fonts.previewUnavailable"), A.append(X);
      }
      F.append(A);
    } else {
      const A = document.createElement("p");
      A.className = "current-font-status", A.dataset.i18n = "properties.fontMissing", A.textContent = f("properties.fontMissing");
      const q = document.createElement("span");
      q.style.display = "contents", Ce.push(lt(q, {
        id: "install-fonts",
        label: () => f("fonts.installFonts"),
        className: "small",
        onClick: () => {
          Ee("fonts", () => Uo(!0));
        }
      })), F.append(A, q);
    }
    e.append(F);
    const V = document.createElement("label");
    V.className = "field", V.append(Ff("properties.font"));
    const M = Jf(o, d !== null);
    V.append(M.root), e.append(V), u("properties.fontSize", String(o.fontSize), (A) => ({ op: "update", id: o.id, fontSize: Number(A) })), u("properties.lineHeight", String(o.lineHeight ?? 1.2), (A) => ({ op: "update", id: o.id, lineHeight: Number(A) })), u("properties.paragraphSpacing", String(o.paragraphSpacing ?? 0), (A) => ({ op: "update", id: o.id, paragraphSpacing: Number(A) }));
    const E = xg(o.fontFamily, lo.faces);
    if (E.length) {
      const A = o.fontWeight ?? 400, q = o.fontStyle ?? "normal", X = [.../* @__PURE__ */ new Set([
        ...E.filter((ne) => ne.style === q).map((ne) => ne.weight),
        A
      ])].sort((ne, se) => ne - se);
      p(
        "properties.weight",
        "font-weight",
        String(A),
        X.map((ne) => ({ value: String(ne), label: String(ne) })),
        (ne) => {
          me("change Weight", { op: "update", id: o.id, fontWeight: Number(ne) });
        }
      );
    } else
      u("properties.weight", String(o.fontWeight ?? 400), (A) => ({ op: "update", id: o.id, fontWeight: Number(A) }));
    u("properties.letterSpacing", String(o.letterSpacing ?? 0), (A) => ({ op: "update", id: o.id, letterSpacing: Number(A) }));
    const I = o.fontStyle ?? "normal", P = o.fontWeight ?? 400, z = E.filter((A) => A.weight === P).map((A) => A.style === "oblique" ? "italic" : A.style), H = E.length ? [.../* @__PURE__ */ new Set([...z, I])] : [I];
    if (p(
      "properties.style",
      "font-style",
      o.fontStyle ?? "normal",
      H.map((A) => ({ value: A, label: A })),
      (A) => {
        me("change font style", { op: "update", id: o.id, fontStyle: A });
      }
    ), p(
      "properties.verticalAlign",
      "vertical-align",
      o.verticalAlign ?? "top",
      ["top", "middle", "bottom"].map((A) => ({ value: A, label: A })),
      (A) => {
        me("change vertical align", { op: "update", id: o.id, verticalAlign: A });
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
      (A) => ({ op: "update", id: o.id, stroke: { color: A, width: o.stroke?.width ?? 1 } }),
      { className: "text-stroke-none", disabled: !o.stroke, onClear: () => {
        me("clear text stroke", { op: "update", id: o.id, stroke: null });
      } }
    ), u("properties.strokeWidth", String(o.stroke?.width ?? 1), (A) => ({ op: "update", id: o.id, stroke: { color: o.stroke?.color ?? "#000000", width: Number(A) } })), b.project && b.document) {
      const A = tp(b.project, b.document, o), q = document.createElement("div");
      e.append(q), Ce.push(e1(q, {
        capture: A,
        layer: o,
        drafts: Ar,
        disabled: d !== null,
        fonts: { store: () => lo },
        submit: TE,
        reload: async () => {
          const X = await Tt.outcome("reload runs", async () => {
            if (b.project !== A.project || b.document?.id !== A.document) throw new Error(f("runs.notSent"));
            const ne = await Bs(A.project, Xe(A));
            if (b.project !== A.project || b.document?.id !== A.document) throw new Error(f("runs.notSent"));
            const se = Be(Ie(ne)).find((ue) => ue.layer.id === A.layer)?.layer;
            if (!se || se.type !== "text") throw new Error(f("runs.notSent"));
            Ar.set(nc(A), Yg(tp(A.project, ne, se))), eo(ne);
          });
          return X.status === "refused" ? String(X.error) : null;
        }
      }));
    }
  }
  t("Transform");
  const v = document.createElement("div");
  v.className = "property-grid";
  const g = (R, B, F) => {
    const _ = `transform-${R.split(".").at(-1)}`, D = document.createElement("div");
    D.className = "field", Ce.push(Et(D, {
      id: _,
      label: () => f(R),
      value: B,
      type: "number",
      scrub: R === "properties.opacity" ? { min: 0, max: 1, step: 0.01 } : R === "properties.width" || R === "properties.height" ? { min: 1 } : {},
      className: _,
      disabled: d !== null,
      onCommit(V) {
        const M = F(V);
        M && me(`change ${f(R)}`, M);
      }
    })), v.append(D);
  }, y = o.transform;
  if (g("properties.x", String(y.x), (R) => Qf(o, Number(R), y.y)), g("properties.y", String(y.y), (R) => Qf(o, y.x, Number(R))), g("properties.width", String(y.width), (R) => ep(o, Number(R), y.height)), g("properties.height", String(y.height), (R) => ep(o, y.width, Number(R))), g("properties.rotation", String(y.rotation ?? 0), (R) => ({ op: "rotate", id: o.id, degrees: Number(R) })), g("properties.opacity", String(o.opacity ?? 1), (R) => ({ op: "update", id: o.id, opacity: Number(R) })), e.append(v), (o.type === "image" || o.type === "svg") && (e = t("Media"), p(
    "properties.fit",
    "layer-fit",
    o.fit ?? "fill",
    ex.map((R) => ({ value: R, label: R })),
    (R) => {
      me("change fit", { op: "update", id: o.id, fit: R });
    }
  ), o.type === "image")) {
    const R = K1(o), B = G1(o), F = B?.width ?? null, _ = B?.height ?? null, D = typeof F == "number" && F > 0 && typeof _ == "number" && _ > 0, V = document.createElement("p");
    V.className = "hint";
    const M = D ? "canvas.cropAvailableHint" : "canvas.cropUnavailableHint";
    V.dataset.i18n = M, V.textContent = f(M), e.append(V);
    const E = R ?? { x: 0, y: 0, width: F ?? 0, height: _ ?? 0 }, I = (A, q, X, ne) => {
      u(A, String(X), (se) => ne(Number(se)), "number", void 0, q, !D);
    }, P = (A) => !Number.isFinite(A.x) || !Number.isFinite(A.y) || !(A.width > 0) || !(A.height > 0) ? null : { op: "update", id: o.id, crop: A };
    I("canvas.cropX", "crop-x", E.x, (A) => P({ ...E, x: A })), I("canvas.cropY", "crop-y", E.y, (A) => P({ ...E, y: A })), I("canvas.cropWidth", "crop-width", E.width, (A) => P({ ...E, width: A })), I("canvas.cropHeight", "crop-height", E.height, (A) => P({ ...E, height: A }));
    const z = document.createElement("div");
    z.className = "field";
    const H = document.createElement("span");
    H.style.display = "contents", Ce.push(lt(H, {
      id: "clear-image-crop",
      label: () => f("canvas.clearCrop"),
      title: () => f("canvas.wholeImage"),
      className: "small crop-clear",
      disabled: d !== null || R === null,
      onClick: () => {
        me("clear crop", { op: "update", id: o.id, crop: null });
      }
    })), z.append(H), e.append(z);
  }
  const x = Ly(o);
  if (x) {
    e = t("Generated");
    const R = document.createElement("p");
    if (R.className = "hint", R.dataset.i18n = "generated.inspectorHint", R.textContent = f("generated.inspectorHint"), e.append(R), x.kind === "chart") {
      const _ = typeof x.spec.type == "string" ? x.spec.type : "bar";
      p(
        "generated.chartType",
        "generated-layer-chart-type",
        _,
        xp.map((D) => ({ value: D, label: f(Eg[D]) })),
        (D) => {
          D !== _ && Zs("change chart type", async (V, M) => {
            const E = await Su(
              V.project,
              Xe(V),
              o.id,
              { chartType: D },
              Re(M)
            );
            be(f("generated.regeneratedVersion", { version: E.version })), await He();
          });
        }
      );
    }
    const B = document.createElement("div");
    B.className = "field";
    const F = document.createElement("span");
    F.style.display = "contents", Ce.push(lt(F, {
      id: "generated-layer-replace-spec",
      label: () => f("generated.replaceSpec"),
      title: () => f("generated.replaceSpecTitle"),
      className: "small",
      disabled: d !== null,
      onClick: () => {
        const _ = St();
        _ && sv.replace(x.kind, x.spec, (D) => lb("replace generated spec", async () => {
          const V = Eo(_);
          if (!("spec" in D)) return;
          const M = await Su(
            _.project,
            Xe(_),
            o.id,
            { spec: D.spec },
            Re(V)
          );
          be(f("generated.regeneratedVersion", { version: M.version })), await He();
        }));
      }
    })), B.append(F), e.append(B);
  }
  if (o.type === "shape") {
    e = t("Shape");
    const R = Hl(o), B = o.stroke?.color ?? nv, F = o.stroke?.width ?? ov, _ = (A, q, X, ne, se, ue) => {
      const fe = document.createElement("div");
      fe.className = "field shape-field";
      const Ne = document.createElement("span");
      Ne.dataset.i18n = A, Ne.textContent = f(A);
      const te = document.createElement("span");
      te.className = "shape-paint", Bc(
        te,
        q,
        f(A),
        X,
        d !== null,
        (G) => {
          me(`change ${f(A)}`, se(G));
        },
        q,
        {
          label: f("canvas.none"),
          className: `small ${q}-none`,
          title: f("canvas.removeColor", { label: f(A).toLowerCase() }),
          disabled: !ne,
          onClear: () => {
            me(`clear ${f(A)}`, ue());
          }
        }
      ), ne || (te.title = f("canvas.noColor", { label: f(A).toLowerCase() })), fe.append(Ne, te), e.append(fe);
    };
    _(
      "properties.fill",
      "shape-fill",
      o.fill ?? Vd,
      !!o.fill,
      (A) => ({ op: "update", id: o.id, fill: A }),
      () => ({ op: "update", id: o.id, fill: null })
    ), _(
      "properties.stroke",
      "shape-stroke",
      B,
      !!o.stroke,
      (A) => ({ op: "update", id: o.id, stroke: { color: A, width: F } }),
      () => ({ op: "update", id: o.id, stroke: null })
    ), u(
      "properties.strokeWidth",
      String(F),
      (A) => ({
        op: "update",
        id: o.id,
        stroke: { color: B, width: Number(A) }
      }),
      "number",
      void 0,
      "shape-stroke-width"
    ), R === "rect" && u(
      "properties.cornerRadius",
      String($y(o)),
      (A) => ({ op: "update", id: o.id, cornerRadius: Number(A) }),
      "number",
      void 0,
      "shape-corner-radius"
    );
    const D = (A, q) => {
      const X = ro.get(q);
      if (!X) return;
      const ne = document.createElement("span");
      ne.className = `control-error ${q}-note`, ne.textContent = X, A.append(ne);
    }, V = (A) => (q) => {
      ro.set(
        A,
        q instanceof Ge ? Xr(q) : String(q)
      ), ut();
    }, M = document.createElement("div");
    M.className = "field shape-field shape-path";
    const E = o.shape, I = R === "path" && typeof E.d == "string" ? E.d : "";
    Ce.push(Et(M, {
      id: "shape-path-d",
      label: () => f("canvas.pathData"),
      type: "textarea",
      value: I,
      className: "shape-path-d",
      rows: 3,
      maxLength: 2048,
      disabled: d !== null,
      onCommit: (A) => {
        const q = A.trim();
        !q || q === I || (ro.delete("path-d"), me("set path data", {
          op: "update",
          id: o.id,
          shape: { kind: "path", d: q }
        }, V("path-d")));
      }
    })), D(M, "path-d"), e.append(M);
    const P = document.createElement("div");
    P.className = "field shape-field shape-dash-row";
    const z = (o.stroke?.dashArray ?? []).join(", ");
    Ce.push(Et(P, {
      id: "shape-dash",
      label: () => f("canvas.dashPattern"),
      type: "text",
      value: z,
      className: "shape-dash",
      placeholder: f("canvas.dashExample"),
      disabled: d !== null,
      onCommit: (A) => {
        const q = A.trim();
        ro.delete("dash");
        const X = q ? q.split(",").map((se) => Number(se.trim())) : [];
        if (X.some((se) => !Number.isFinite(se) || se <= 0)) {
          ro.set("dash", f("canvas.dashPositiveError")), ut();
          return;
        }
        if (X.length > ju) {
          ro.set("dash", f("canvas.dashMaxError", { count: ju })), ut();
          return;
        }
        const ne = {
          ...o.stroke ?? { color: B, width: F },
          dashArray: X.length ? X : null
        };
        me("change dash pattern", { op: "update", id: o.id, stroke: ne }, V("dash"));
      }
    })), D(P, "dash"), e.append(P);
    const H = (A, q, X, ne) => {
      const se = o.stroke?.[X], ue = typeof se == "string" ? se : null, fe = ue && !ne.includes(ue) ? [...ne, ue] : [...ne];
      p(A, q, ue ?? ne[0] ?? "", fe.map((Ne) => ({ value: Ne, label: Ne })), (Ne) => {
        const te = {
          ...o.stroke ?? { color: B, width: F },
          [X]: Ne
        };
        me(`change ${f(A).toLowerCase()}`, { op: "update", id: o.id, stroke: te });
      });
    };
    if (H("properties.lineCap", "shape-stroke-cap", "lineCap", ["butt", "round", "square"]), H("properties.lineJoin", "shape-stroke-join", "lineJoin", ["miter", "round", "bevel"]), R === "line") {
      const A = (q, X, ne) => {
        const se = E[ne], ue = typeof se == "string" && se !== "none" && !["arrow", "circle"].includes(se) ? ["none", "arrow", "circle", se] : ["none", "arrow", "circle"];
        p(
          q,
          X,
          typeof se == "string" ? se : "none",
          ue.map((fe) => ({ value: fe, label: fe })),
          (fe) => {
            me(`change ${f(q).toLowerCase()}`, {
              op: "update",
              id: o.id,
              [ne]: fe
            });
          }
        );
      };
      A("properties.markerStart", "shape-marker-start", "markerStart"), A("properties.markerEnd", "shape-marker-end", "markerEnd");
    }
  }
  e = t("Clip and mirror");
  const w = W1(o), C = [...U1];
  w && !C.includes(w) && C.push(w), p("properties.clip", "clip-shape", w ?? "none", ["none", ...C].map((R) => ({ value: R, label: R })), (R) => {
    if (R === (w ?? "none")) return;
    const B = R === "none" ? null : R === "rect" ? { shape: "rect", cornerRadius: zf(o) } : { shape: R };
    me("change clip", { op: "update", id: o.id, clip: B });
  }), w === "rect" && u(
    "properties.clipRadius",
    String(zf(o)),
    (R) => ({
      op: "update",
      id: o.id,
      clip: { shape: "rect", cornerRadius: Number(R) }
    }),
    "number",
    void 0,
    "clip-radius"
  );
  const j = document.createElement("div");
  j.className = "property-flags";
  const k = (R, B, F, _) => {
    const D = document.createElement("div");
    D.className = "field checkbox", Ce.push(vs(D, {
      id: B,
      label: () => f(R),
      checked: _,
      disabled: d !== null,
      className: B,
      onChange: (V) => {
        me(f(R).toLowerCase(), { op: "update", id: o.id, [F]: V });
      }
    })), j.append(D);
  };
  k("properties.flipHorizontal", "flip-horizontal", "flipHorizontal", o.transform.flipHorizontal ?? !1), k("properties.flipVertical", "flip-vertical", "flipVertical", o.transform.flipVertical ?? !1), e.append(j), e = t("Appearance");
  const N = o.blendMode ?? "normal", L = (R) => {
    me("change blend mode", { op: "update", id: o.id, blendMode: R });
  };
  p(
    "properties.blendMode",
    "blend-mode",
    N,
    Cp.map((R) => ({ value: R, label: () => f(`blend.${R}`) })),
    L
  ), Ce.push(Xg(e, {
    kind: "blend",
    current: N,
    disabled: d !== null,
    choose: L
  })), wE(S.advancedInspector, o, d !== null), jE(S.advancedInspector, o, d !== null), SE(S.advancedInspector, o);
  const O = document.createElement("div");
  O.className = "property-flags";
  const T = document.createElement("div");
  T.className = "field checkbox", Ce.push(vs(T, {
    id: "layer-visible",
    label: () => f("properties.visible"),
    checked: o.visible ?? !0,
    disabled: d !== null,
    onChange: (R) => {
      me("show/hide", { op: "setVisible", id: o.id, visible: R });
    }
  }));
  const $ = document.createElement("div");
  $.className = "field checkbox", Ce.push(vs($, {
    id: "layer-locked",
    label: () => f("properties.locked"),
    checked: o.locked ?? !1,
    disabled: Dr(o, !0) !== null,
    onChange: (R) => {
      me(R ? "lock layer" : "unlock layer", { op: "setLocked", id: o.id, locked: R });
    }
  })), O.append(T, $), e.append(O);
}
function Hc(e) {
  const t = ms.find((n) => n === e);
  return t ? f(`effects.${t}`) : e.replace(/([A-Z])/g, " $1").replace(/^./, (n) => n.toUpperCase());
}
function wE(e, t, n) {
  const o = t.effects ?? [], r = xr(e, "Effects"), s = (p) => {
    me("effects", { op: "update", id: t.id, effects: p });
  };
  for (const [p, h] of o.entries()) {
    const v = document.createElement("div");
    v.className = "effect-row", v.dataset.effect = h.type;
    const g = document.createElement("span");
    g.className = "effect-name", g.textContent = Hc(h.type), ms.some((j) => j === h.type) && (g.dataset.i18n = `effects.${h.type}`), v.append(g);
    const y = _y(h);
    y.length > 1 && v.classList.add("multi");
    const x = (j) => {
      const k = document.createElement("span");
      k.className = "effect-input-host";
      const N = `effect-${t.id}-${p}-${j.name}`;
      return Ce.push(Et(k, {
        id: N,
        label: () => `${Hc(h.type)} ${j.name === "degrees" ? f("effects.degrees") : h.type === "invert" && j.name === "amount" ? f("effects.amount") : j.name}`,
        value: String(j.value),
        type: j.kind === "color" ? "text" : "number",
        step: j.kind === "number" ? j.name === "degrees" ? "1" : "0.05" : void 0,
        disabled: n,
        onMount: (L) => {
          L.dataset.field = j.name;
        },
        onCommit: (L) => {
          const O = j.kind === "color" ? L.trim() : Number(L);
          typeof O == "number" && !Number.isFinite(O) || O !== j.value && s(o.map((T, $) => $ === p ? { ...T, [j.name]: O } : T));
        }
      })), k;
    };
    if (y.length === 1 && y[0])
      v.append(x(y[0]));
    else if (y.length > 1) {
      const j = document.createElement("span");
      j.className = "effect-fields";
      for (const k of y) {
        const N = document.createElement("label");
        N.className = "effect-field";
        const L = document.createElement("span");
        L.textContent = k.name, N.append(L, x(k)), j.append(N);
      }
      v.append(j);
    }
    const w = (j) => {
      const k = [...o], N = k[p], L = k[j];
      !N || !L || (k[p] = L, k[j] = N, s(k));
    }, C = (j, k, N, L, O) => {
      const T = document.createElement("span");
      return T.style.display = "contents", Ce.push(lt(T, {
        id: `effect-action-${t.id}-${p}-${j}`,
        className: j,
        label: k,
        title: k,
        icon: N,
        disabled: L,
        onClick: O
      })), T;
    };
    v.append(
      C("small effect-up", f("effects.moveUp", { effect: h.type }), "ph-arrow-up", n || p === 0, () => w(p - 1)),
      C("small effect-down", f("effects.moveDown", { effect: h.type }), "ph-arrow-down", n || p === o.length - 1, () => w(p + 1)),
      C("small effect-remove", f("effects.remove"), "ph-trash", n, () => s(o.filter((j, k) => k !== p)))
    ), r.append(v);
  }
  const a = document.createElement("div");
  a.className = "effect-add-row";
  const c = (p) => s([...o, Ky(p)]);
  let l = ms[0] ?? "brightness";
  const d = document.createElement("span");
  Ce.push(Et(d, {
    id: `effect-chooser-${t.id}`,
    label: () => f("effects.choose"),
    value: l,
    className: "effect-chooser",
    disabled: n,
    options: ms.map((p) => ({ value: p, label: () => Hc(p) })),
    onCommit: (p) => {
      l = p;
    }
  }));
  const u = document.createElement("span");
  u.style.display = "contents", Ce.push(lt(u, {
    id: `effect-add-${t.id}`,
    className: "effect-add",
    icon: "ph-plus",
    label: () => f("effects.add"),
    disabled: n,
    onClick: () => {
      const p = S.advancedInspector.querySelector(".effect-chooser");
      p && (l = p.value), c(l);
    }
  })), a.append(d, u), r.append(a), Ce.push(Xg(r, { kind: "effects", disabled: n, choose: c }));
}
function jE(e, t, n) {
  const o = xr(e, "Presets");
  if (b.presets.length === 0) {
    const a = document.createElement("p");
    a.className = "hint", a.dataset.i18n = "presets.none", a.textContent = f("presets.none"), o.append(a);
  }
  for (const a of b.presets) {
    const c = document.createElement("div");
    c.className = "preset-row";
    const l = document.createElement("span");
    l.className = "effect-name", l.textContent = a.name, a.description && (l.title = a.description), c.append(l);
    const d = document.createElement("span");
    d.style.display = "contents", Ce.push(lt(d, {
      id: `preset-apply-${++fo}`,
      label: () => f("common.apply"),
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
    const u = document.createElement("span");
    u.style.display = "contents", Ce.push(lt(u, {
      id: `preset-remove-${++fo}`,
      label: () => f("common.delete"),
      className: "small",
      onClick: () => {
        me(`delete ${a.name}`, {
          op: "deletePreset",
          name: a.name
        });
      }
    })), c.append(u), o.append(c);
  }
  const r = document.createElement("div");
  r.className = "inspector-add-row";
  const s = document.createElement("span");
  s.style.display = "contents", Ce.push(lt(s, {
    id: `preset-save-${++fo}`,
    label: () => f("presets.saveStyle"),
    onClick: () => {
      const a = St();
      Js("presets.saveTitle", "presets.name", "presets.saveButton", (c) => {
        me(`define ${c}`, {
          op: "definePreset",
          preset: { name: c, properties: tx(t) }
        }, void 0, a);
      });
    }
  })), r.append(s), o.append(r);
}
function SE(e, t) {
  const n = xr(e, "Slots");
  for (const c of b.slots) {
    const l = document.createElement("div");
    l.className = "slot-row";
    const d = document.createElement("span");
    d.className = "effect-name", d.textContent = `${c.name}${c.required ? " *" : ""}`, d.title = c.description ?? `${c.kind ?? "text"} → ${c.layer}`, c.layer === t.id && d.classList.add("slot-on-this-layer"), l.append(d);
    const u = document.createElement("span");
    u.style.display = "contents", Ce.push(lt(u, {
      id: `slot-edit-${++fo}`,
      label: () => f("common.edit"),
      className: "small slot-edit",
      title: () => f("slots.editHint", { name: c.name }),
      onMount(h) {
        h.dataset.slot = c.name, h.dataset.slotName = c.name;
      },
      onClick: () => kE(l, c)
    })), l.append(u);
    const p = document.createElement("span");
    p.style.display = "contents", Ce.push(lt(p, {
      id: `slot-remove-${++fo}`,
      label: () => f("common.remove"),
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
  s.style.display = "contents", Ce.push(Et(s, {
    id: `slot-kind-${++fo}`,
    label: () => f("slots.kind"),
    value: r,
    className: "slot-kind-select",
    options: ["text", "image", "color"].map((c) => ({ value: c, label: c })),
    onCommit: (c) => {
      r = c;
    }
  }));
  const a = document.createElement("span");
  a.style.display = "contents", Ce.push(lt(a, {
    id: `slot-offer-${++fo}`,
    label: () => f("slots.offer"),
    onClick: () => {
      const c = St();
      Js("slots.createTitle", "slots.name", "slots.createButton", (l) => {
        me(`offer ${l}`, {
          op: "defineSlot",
          slot: { name: l, layer: t.id, kind: r }
        }, void 0, c);
      });
    }
  })), o.append(s, a), n.append(o);
}
function kE(e, t) {
  e.replaceChildren();
  const n = document.createElement("span"), o = document.createElement("span"), r = document.createElement("span"), s = document.createElement("span"), a = document.createElement("span");
  for (const d of [n, o, r, s, a]) d.style.display = "contents";
  e.append(n, o, r, s, a);
  const c = ++fo;
  Ce.push(Et(n, {
    id: `slot-edit-name-${c}`,
    label: () => f("slots.name"),
    value: t.name,
    className: "slot-edit-name",
    onCommit: () => {
    }
  })), Ce.push(Et(o, {
    id: `slot-edit-kind-${c}`,
    label: () => f("slots.kind"),
    value: t.kind ?? "text",
    className: "slot-edit-kind",
    options: ["text", "image", "color"].map((d) => ({ value: d, label: d })),
    onCommit: () => {
    }
  })), Ce.push(Et(r, {
    id: `slot-edit-layer-${c}`,
    label: () => f("slots.layerId"),
    title: () => f("slots.layerIdHint"),
    value: t.layer,
    className: "slot-edit-layer",
    onCommit: () => {
    }
  }));
  const l = (d) => {
    if (!d) {
      ut();
      return;
    }
    const u = e.querySelector(".slot-edit-name")?.value.trim() ?? "";
    u && me(`update slot ${t.name}`, {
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
  Ce.push(lt(s, {
    id: `slot-edit-save-${c}`,
    label: () => f("common.save"),
    className: "small slot-edit-save",
    onClick: () => l(!0)
  })), Ce.push(lt(a, {
    id: `slot-edit-cancel-${c}`,
    label: () => f("common.cancel"),
    className: "small",
    onClick: () => l(!1)
  })), e.addEventListener("keydown", (d) => {
    d.key === "Enter" && (d.preventDefault(), l(!0)), d.key === "Escape" && (d.preventDefault(), d.stopPropagation(), l(!1));
  }), e.querySelector(".slot-edit-name")?.focus();
}
let Rl = 0;
async function CE() {
  if (!b.project) return;
  const e = ++Rl, t = await Vy(b.project);
  e === Rl && (fn = t, er(), Rt(), hv());
}
function Qf(e, t, n) {
  const o = t - e.transform.x, r = n - e.transform.y;
  return o === 0 && r === 0 ? null : { op: "move", id: e.id, dx: o, dy: r };
}
function ep(e, t, n) {
  return t === e.transform.width && n === e.transform.height ? null : { op: "resize", id: e.id, width: t, height: n };
}
function EE(e) {
  if (!("id" in e) || e.op !== "update") return null;
  const t = e.id;
  if (typeof t != "string") return null;
  const n = Object.keys(e).filter((o) => o !== "op" && o !== "id" && o !== "expectedVersion").sort();
  return n.length > 0 ? `update:${t}:${n.join(",")}` : null;
}
function NE(e) {
  if (!b.document) return !1;
  let t = !1;
  for (const n of e)
    if (n.op === "move" || n.op === "resize" || n.op === "rotate") {
      const o = Be(Ie(b.document)).find(({ layer: r }) => r.id === n.id)?.layer;
      if (!o) continue;
      n.op === "move" ? (o.transform.x += n.dx, o.transform.y += n.dy) : n.op === "resize" ? (o.transform.width = n.width, o.transform.height = n.height) : o.transform.rotation = n.degrees, t = !0;
    }
  return t && (ft(), Si() && ru(Zt())), t;
}
function PE() {
  const e = St(), t = b.document ? structuredClone(b.document) : null;
  return t && b.document && Mp(t, Lo(b.document)), () => {
    if (!t || !e || !bn(e)) return;
    const n = b.document;
    if (n && Re(n) === Re(t) && Lo(n) === Lo(t)) {
      Pt(), b.document = t, Rt(), ft(), ut(), b.drag && (b.drag.previewActive = !1), Hv();
      return;
    }
    Ee("reload", He);
  };
}
function Lv(e, t) {
  if (!bn(e)) return () => {
  };
  const n = PE();
  return NE(t), n;
}
function tp(e, t, n) {
  return { project: e, document: t.id, layer: n.id, version: Re(t), text: n.text, runs: n.runs ?? [] };
}
async function TE(e) {
  const t = JC(e);
  if (!t) return { status: "applied" };
  let n = !1;
  const o = await Tt.outcome("apply runs", async () => {
    const r = e.capture;
    if (b.project !== r.project || b.document?.id !== r.document || b.selection.length !== 1 || b.selection[0] !== r.layer) throw new Error(f("runs.notSent"));
    const s = Be(Ie(b.document)).find((l) => l.layer.id === r.layer)?.layer;
    if (!s || Dr(s)) throw new Error(f("runs.notSent"));
    const a = await Un(r.project, Xe(r), t, r.version);
    n = !0;
    const c = a.document ?? await Bs(r.project, Xe(r));
    if (b.project !== r.project || b.document?.id !== r.document) throw new Error(f("runs.notSent"));
    Ar.delete(nc(r)), eo(c), be(f("status.editDone", { version: a.version }));
  });
  return o.status === "applied" ? { status: "applied" } : (Ht("apply runs", o.error), { status: n ? "committed" : o.error instanceof Ge ? "refused" : "unknown", error: n ? f("runs.committed") : o.error instanceof Ge ? Xr(o.error) : `${f("runs.failed")} ${String(o.error)}` });
}
async function me(e, t, n, o = St(), r = () => !1) {
  if (!o) return;
  const s = Lv(o, typeof t == "function" ? [] : [t]);
  let a = !1;
  await Tt.enqueue({
    label: e,
    coalesceKey: typeof t == "function" ? null : EE(t),
    run: async () => {
      const c = Eo(o), l = typeof t == "function" ? await $v(o, c, (d) => Un(o.project, Xe(o), t(d), Re(d), !1, Lo(d)), r) : await Un(o.project, Xe(o), t, Re(c));
      a = !0, be(f("status.editDone", { version: l.version })), l.created?.length && (b.selection = l.created), l.document ? eo(l.document) : await He();
    },
    onError: (c) => {
      a || s(), n && n(c), Ht(e, c);
    },
    onSuperseded: s
  });
}
async function $v(e, t, n, o) {
  const r = async () => {
    const a = await Bs(e.project, Xe(e));
    return bn(e) && eo(a), a;
  };
  let s = Lo(t) === null ? await r() : t;
  for (let a = 2; ; a--)
    try {
      return await n(s);
    } catch (c) {
      if (!(c instanceof Ge && c.code === "versionConflict")) throw c;
      const l = await r();
      if (a === 0 || !o(s, l)) throw c;
      s = l;
    }
}
async function RE(e, t) {
  await Bt(e, t);
}
async function Bt(e, t, n, o = n ?? St(), r) {
  if (!o || t.length === 0) return;
  const s = Lv(o, t);
  let a = !1;
  await Tt.enqueue({
    label: e,
    coalesceKey: null,
    run: async () => {
      const c = Eo(o);
      if (n && !Fr(n) || r && !r(c, !1)) {
        s(), Pt(), be(f(bn(o) ? "status.layersChanged" : "status.editNotSent"), "error");
        return;
      }
      const l = (u) => Dy(
        o.project,
        Xe(o),
        e,
        t,
        n?.version ?? Re(u),
        r ? Lo(u) : null
      ), d = r ? await $v(o, c, l, (u, p) => (!n || Fr(n)) && r(p, !0)) : await l(c);
      a = !0, d.created?.length && (b.selection = d.created), be(f("status.editDone", { version: d.version })), d.document ? eo(d.document) : await He();
    },
    onError: (c) => {
      a || s(), Ht(e, c);
    }
  });
}
function Dv(e) {
  const t = tc(e.map(({ layer: o, x: r, y: s, width: a, height: c }) => ({ x: r, y: s, width: a, height: c, rotation: o.transform.rotation ?? 0 }))), n = e.length === 1 ? e[0] : null;
  return {
    // The handles of one layer turn with it, so they use its own box.
    bounds: n ? { x: n.x, y: n.y, width: n.width, height: n.height } : t,
    box: t,
    origins: e.map(({ layer: o, x: r, y: s, width: a, height: c }) => ({
      id: o.id,
      x: o.transform.x,
      y: o.transform.y,
      absoluteX: r,
      absoluteY: s,
      width: a,
      height: c,
      rotation: o.transform.rotation ?? 0,
      layer: structuredClone(o)
    }))
  };
}
function qc(e, t, n, o) {
  if (e.button !== 0 || (e.preventDefault(), !b.document || S.canvas.getBoundingClientRect().width === 0) || b.drag && b.drag.pointerId !== e.pointerId || n === "resize" && !kl()) return;
  jo();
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
    version: Re(b.document),
    generation: ++Hd,
    shift: e.shiftKey,
    alt: e.altKey,
    epoch: 0,
    moved: !1,
    pointer: { x: e.clientX, y: e.clientY },
    start: { left: s.left, top: s.top, scale: _v() },
    free: e.ctrlKey || e.metaKey,
    marks: [],
    turn: 0,
    ...Dv(t),
    preserveSelectionScale: n === "resize" && t.length === 1 && t[0]?.layer.type === "text"
  }, !ME(b.drag)) {
    hn !== null && Pt(), Ml(b.drag);
    const a = $t;
    !b.drag.previewActive && a && a.pending.then(() => {
      b.drag && $t === a && Ml(b.drag);
    });
  }
  try {
    r.setPointerCapture?.(e.pointerId);
  } catch {
    e.isTrusted && qt();
  }
}
function ME(e) {
  return e.mode !== "move" || !b.document || Ts === null || hn !== Re(b.document) ? !1 : (e.adoptedDelta = Ts, e.previewActive = !0, ic(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0), !0);
}
function Zd(e) {
  return !b.project || !b.document ? null : `${b.project}:${Sn}:${[...e].sort().join(",")}`;
}
function Ov() {
  const e = $t;
  if ($t = null, !!e) {
    e.baseUrl && !Oo.includes(e.baseUrl) && URL.revokeObjectURL(e.baseUrl), e.selectionUrl && !Oo.includes(e.selectionUrl) && URL.revokeObjectURL(e.selectionUrl);
    for (const t of e.items ?? []) Oo.includes(t.url) || URL.revokeObjectURL(t.url);
  }
}
async function Qd(e) {
  const t = Zd(e);
  if (!t || !b.project || !b.document) return;
  if ($t?.key === t) return $t.pending;
  Ov();
  const n = b.project, o = Re(b.document), r = Qo(), s = {
    key: t,
    pending: Promise.resolve()
  };
  return $t = s, s.pending = Promise.all([
    Ga(Vo(n, o, r, { exclude: e, encode: "fast" })),
    Ga(Vo(n, o, r, { only: e, encode: "fast" }))
  ]).then(([a, c]) => {
    if ($t !== s) {
      URL.revokeObjectURL(a), URL.revokeObjectURL(c);
      return;
    }
    s.baseUrl = a, s.selectionUrl = c;
  }).catch(() => {
    $t === s && ($t = null);
  }), s.pending;
}
function Ml(e) {
  if (e.mode === "resize") {
    ui(e);
    return;
  }
  const t = $t;
  if (e.previewActive || t?.key !== Zd(e.ids) || !t.baseUrl || !t.selectionUrl) return;
  const n = document.createElement("img");
  n.id = "drag-preview-base", n.className = "drag-preview-image", n.alt = "", n.src = t.baseUrl;
  const o = document.createElement("img");
  o.id = "drag-preview-selection", o.className = "drag-preview-image drag-preview-selection", o.alt = "", o.src = t.selectionUrl, S.overlay.before(n, o), S.canvasImage.classList.add("drag-preview-hidden"), Oo = [t.baseUrl, t.selectionUrl], e.previewActive = !0, ic(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
}
function Pt() {
  document.getElementById("drag-preview-base")?.remove(), document.getElementById("drag-preview-selection")?.remove(), document.querySelectorAll("[data-resize-preview-item]").forEach((e) => e.remove()), S.canvasImage.classList.remove("drag-preview-hidden");
  for (const e of Oo) URL.revokeObjectURL(e);
  Oo = [], hn = null, Ts = null, Ov();
}
function $s(e) {
  return e.handle?.length === 2 && e.origins.length === 1 && e.origins[0]?.layer.type === "image" ? !e.shift : e.shift;
}
function Fr(e) {
  if (e.cancelled || e.generation !== Hd || !bn(e) || !b.document || Re(b.document) !== e.version) return !1;
  const t = Be(Ie(b.document));
  return e.ids.every((n) => {
    const o = t.find((r) => r.layer.id === n);
    return o && it(o.layer) && ac(t, o.parent) !== null;
  });
}
function Ds(e) {
  e.capture.hasPointerCapture?.(e.pointerId) && e.capture.releasePointerCapture(e.pointerId);
}
function jo() {
  const e = b.drag?.mode === "resize" ? b.drag : Nt;
  e && (e.cancelled = !0, Hd += 1, b.drag === e && (b.drag = null), Nt = null, Ds(e), Pt(), delete S.canvas.dataset.resizePreview, ft());
}
function qt() {
  const e = b.drag;
  if (!e || e.mode === "resize") return jo();
  e.cancelled = !0, b.drag = null, Ds(e), e.adoptedDelta ? ic(e, 0, 0) : Pt(), ft();
}
function zv(e, t, n) {
  const o = rk(
    e.bounds,
    e.origins.length === 1 ? e.origins[0].rotation : 0,
    e.handle ?? "se",
    t,
    n,
    { ratio: $s(e), centre: e.alt },
    e.origins
  ), r = e.measurement;
  return o && r?.height !== void 0 && r.width === o.width && r.epoch === e.epoch && !$s(e) && (o.y += (o.height - r.height) / 2, o.height = r.height), o && Object.values(o).every(Number.isFinite) ? o : null;
}
function Fv(e, t) {
  return e.origins.map((n) => ({ origin: n, next: e.origins.length === 1 ? t : ug(
    { x: n.absoluteX, y: n.absoluteY, width: n.width, height: n.height },
    e.bounds,
    t,
    !0
  ) }));
}
function IE(e, t) {
  const n = e.origins[0];
  if (e.origins.length !== 1 || n?.layer.type !== "text" || $s(e) || e.handle !== "e" && e.handle !== "w" || t.width === e.bounds.width || e.measurement?.width === t.width && e.measurement.epoch === e.epoch) return;
  const o = { width: t.width, epoch: e.epoch, pending: Promise.resolve(), height: void 0 };
  e.measurement = o, o.pending = Op(e.project, n.id, t.width).then((r) => {
    if (!Fr(e) || e.measurement !== o || e.epoch !== o.epoch || $s(e)) return;
    const s = Math.max(1, Math.ceil(r.height));
    Number.isFinite(s) && (o.height = s, b.drag === e && eu(e));
  }).catch(() => {
  });
}
function ps(e) {
  (e.previewActive || hn !== null || document.querySelector(".drag-preview-image")) && Pt(), e.previewActive = !1, S.canvas.dataset.resizePreview = "handles-only";
}
function ui(e) {
  if (!b.document || e.cancelled || !Fr(e)) return;
  const t = e.next, n = sk(b.document, e.ids), o = t ? Fv(e, t) : [], r = o.some(({ origin: d, next: u }) => [
    { x: d.absoluteX, y: d.absoluteY, width: d.width, height: d.height },
    u
  ].some((p) => {
    const h = $d({ ...p, rotation: d.rotation });
    return h.x < 0 || h.y < 0 || h.x + h.width > b.document.canvas.width || h.y + h.height > b.document.canvas.height;
  })), s = S.canvasImage.getBoundingClientRect(), a = s.width === b.document.canvas.width && s.height === b.document.canvas.height;
  if (!t || !n || r || !a) {
    ps(e);
    return;
  }
  const c = $t;
  if (!c || c.key !== Zd(e.ids) || !c.baseUrl) {
    ps(e), Qd(e.ids).then(() => {
      b.drag === e && ui(e);
    });
    return;
  }
  if (!c.items) {
    ps(e), c.itemsPending ??= (async () => {
      const d = [];
      try {
        for (const u of n) d.push({ id: u.id, url: await Ga(Vo(e.project, e.version, Qo(), { only: [u.id], encode: "fast" })) });
        if ($t !== c) {
          for (const u of d) URL.revokeObjectURL(u.url);
          return;
        }
        c.items = d, b.drag === e && ui(e);
      } catch {
        for (const u of d) URL.revokeObjectURL(u.url);
      }
    })();
    return;
  }
  const l = c.items.map((d) => {
    const u = o.find(({ origin: p }) => p.id === d.id);
    return ak(
      u.origin.layer,
      { x: u.origin.absoluteX, y: u.origin.absoluteY, width: u.origin.width, height: u.origin.height },
      u.next
    );
  });
  if (l.some((d) => !d)) {
    ps(e);
    return;
  }
  if (!e.previewActive) {
    const d = document.createElement("img");
    d.id = "drag-preview-base", d.className = "drag-preview-image", d.alt = "", d.src = c.baseUrl, d.style.objectFit = "contain", S.overlay.before(d);
    for (const u of c.items) {
      const p = document.createElement("img");
      p.className = "drag-preview-image drag-preview-selection", p.dataset.resizePreviewItem = u.id, p.alt = "", p.src = u.url, p.style.objectFit = "contain", S.overlay.before(p);
    }
    S.canvasImage.classList.add("drag-preview-hidden"), Oo = [c.baseUrl, ...c.items.map((u) => u.url)], e.previewActive = !0;
  }
  for (let d = 0; d < c.items.length; d += 1) {
    const u = document.querySelector(`[data-resize-preview-item="${CSS.escape(c.items[d].id)}"]`), p = l[d];
    u.style.transformOrigin = "0 0", u.style.transform = `matrix(${p[0]},${p[1]},${p[2]},${p[3]},${p[4] * s.width / b.document.canvas.width},${p[5] * s.height / b.document.canvas.height})`;
  }
  S.canvas.dataset.resizePreview = "items";
}
function eu(e) {
  if (!Fr(e)) {
    jo();
    return;
  }
  const t = zv(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
  if (e.invalid = t === null, e.next = t ?? void 0, !t) {
    ps(e);
    return;
  }
  IE(e, t);
  const n = S.overlay.querySelector(".handle-box");
  n && b.document && (n.style.left = `${t.x / b.document.canvas.width * 100}%`, n.style.top = `${t.y / b.document.canvas.height * 100}%`, n.style.width = `${t.width / b.document.canvas.width * 100}%`, n.style.height = `${t.height / b.document.canvas.height * 100}%`), ui(e);
}
function ic(e, t, n) {
  if (e.mode === "resize") {
    eu(e);
    return;
  }
  if (!b.document || !e.previewActive) return;
  const o = document.getElementById("drag-preview-selection");
  if (!o) return;
  const r = b.document.canvas;
  o.style.transformOrigin = "0 0", e.mode === "move" ? o.style.transform = `translate(${((e.adoptedDelta?.x ?? 0) + t) / r.width * 100}%, ${((e.adoptedDelta?.y ?? 0) + n) / r.height * 100}%)` : (o.style.transformOrigin = `${(e.bounds.x + e.bounds.width / 2) / r.width * 100}% ${(e.bounds.y + e.bounds.height / 2) / r.height * 100}%`, o.style.transform = `rotate(${e.turn}deg)`);
}
function _v() {
  const e = S.canvas.getBoundingClientRect();
  return b.document && e.width !== 0 ? b.document.canvas.width / e.width : 1;
}
function Bv(e) {
  const t = b.drag;
  if (!t) return !1;
  const n = e.type === "keydown";
  if (e.key === "Escape")
    return n && (e.preventDefault(), qt()), !0;
  if (e.key === "Control" || e.key === "Meta") {
    const o = n || e.ctrlKey || e.metaKey;
    return o !== t.free && (t.free = o, _r(t)), !0;
  }
  return e.key !== "Shift" && e.key !== "Alt" ? !1 : (Vv(t, e.key === "Shift" ? n : e.shiftKey, e.key === "Alt" ? n : e.altKey), _r(t), !0);
}
function Vv(e, t, n) {
  e.shift === t && e.alt === n || (e.shift = t, e.alt = n, e.epoch += 1, e.measurement = void 0);
}
function np(e) {
  const { snap: t, guides: n, margins: o } = Ko();
  if (!b.document || e.free || !t || e.mode === "resize" && e.origins.some(({ rotation: a }) => a % 360 !== 0)) return null;
  const r = Kd(b.document), s = `${Sn}:${n}:${o}:${r === b.document.canvas ? "" : JSON.stringify(r.guides)}`;
  return e.snap?.key !== s && (e.snap = { key: s, lines: Og({ canvas: r, layers: Ie(b.document), moving: new Set(e.ids), guides: n, margins: o }) }), e.snap.lines;
}
function op(e, t) {
  const { marks: n, origins: o, ids: r } = e;
  return (s, a) => {
    if (!a && !n.length) return !0;
    const c = Og({ canvas: s.canvas, layers: Ie(s), moving: new Set(r), guides: !0, margins: !0 }), l = Be(Ie(s)), d = (u, p) => Math.abs(u - p) < 1e-6;
    return n.every((u) => SC(c, u)) ? e.mode === "resize" && !a ? !0 : o.every((u) => {
      const p = l.find(({ layer: y }) => y.id === u.id), h = p ? sc(l, p.parent) : null;
      if (!p || !h) return !1;
      const { transform: v } = p.layer;
      if (v.width !== u.width || v.height !== u.height || (v.rotation ?? 0) !== u.rotation) return !1;
      const g = { x: v.x + h.x, y: v.y + h.y };
      return d(g.x, u.absoluteX) && d(g.y, u.absoluteY) || !a && d(g.x, u.absoluteX + t.x) && d(g.y, u.absoluteY + t.y);
    }) : !1;
  };
}
function AE(e) {
  if (!b.document || !bn(e)) return !1;
  const t = Be(Ie(b.document)), n = e.ids.flatMap((o) => {
    const r = t.find(({ layer: u }) => u.id === o), s = r ? ac(t, r.parent) : null;
    if (!r || !s || !it(r.layer)) return [];
    const { x: a, y: c, width: l, height: d } = r.layer.transform;
    return [{ layer: r.layer, x: a + s.x, y: c + s.y, width: l, height: d }];
  });
  return n.length !== e.ids.length ? !1 : (Object.assign(e, Dv(n)), !0);
}
function Hv() {
  const e = b.drag;
  if (!(!e || e.mode === "resize")) {
    if (e.snap = void 0, !AE(e)) {
      qt(), be(f("status.layersChanged"), "error");
      return;
    }
    e.previewActive || Qd(e.ids).then(() => {
      b.drag === e && Ml(e);
    }), e.moved && _r(e);
  }
}
let is = { key: "", nodes: [] };
function qv(e) {
  if (!b.document) return;
  const { canvas: t } = b.document, n = e.map(({ axis: o, at: r }) => `${o}${r}`).join();
  if (!(n === is.key && is.nodes.every((o) => o.isConnected))) {
    for (const o of is.nodes) o.remove();
    is = { key: n, nodes: e.map(({ axis: o, at: r }) => {
      const s = document.createElement("div");
      return s.className = `smart-guide ${o}`, s.dataset.position = String(r), s.style[o === "vertical" ? "left" : "top"] = Fp(t, { axis: o, position: r }), s;
    }) }, S.overlay.append(...is.nodes);
  }
}
function _r(e, t) {
  if (!b.document || (t && (e.pointer = { x: t.clientX, y: t.clientY }, e.free = t.ctrlKey || t.metaKey, e.mode === "resize" && Vv(e, t.shiftKey, t.altKey)), !e.moved && Math.hypot(e.pointer.x - e.startX, e.pointer.y - e.startY) <= jC)) return;
  const n = S.canvas.getBoundingClientRect();
  if (n.width === 0) return;
  e.moved = !0;
  const o = _v(), { start: r } = e, s = (d, u, p, h) => o === r.scale ? (d - u - (p - h)) * o : (d - p) * o - (u - h) * r.scale;
  let a = s(e.pointer.x, e.startX, n.left, r.left), c = s(e.pointer.y, e.startY, n.top, r.top);
  if (e.marks = [], e.mode === "move")
    ({ dx: a, dy: c, marks: e.marks } = kC(e.box, a, c, np(e), kf * o));
  else if (e.mode === "resize") {
    const d = np(e);
    d && ({ dx: a, dy: c, marks: e.marks } = CC(e.box, e.handle ?? "se", a, c, { ratio: $s(e), centre: e.alt }, d, kf * o));
  } else {
    const d = { x: e.bounds.x + e.bounds.width / 2, y: e.bounds.y + e.bounds.height / 2 }, u = { x: (e.startX - r.left) * r.scale - d.x, y: (e.startY - r.top) * r.scale - d.y };
    e.turn = (Math.atan2(u.y + c, u.x + a) - Math.atan2(u.y, u.x)) * 180 / Math.PI;
  }
  if (e.lastDelta = { x: a, y: c }, ic(e, a, c), e.mode === "resize") {
    if (b.drag !== e) return;
    e.marks = e.next ? EC(e.next, e.marks) : [];
  }
  qv(e.marks);
  const l = S.overlay.querySelector(".handle-box");
  l && (e.mode === "move" ? (l.style.left = `${(e.bounds.x + a) / b.document.canvas.width * 100}%`, l.style.top = `${(e.bounds.y + c) / b.document.canvas.height * 100}%`) : e.mode === "rotate" && (l.style.transform = `rotate(${(e.origins.length === 1 ? e.origins[0].rotation : 0) + e.turn}deg)`));
}
function Uv(e) {
  if (!b.document || e.length < 2) return [...e];
  const t = new Map(Be(Ie(b.document)).map(({ layer: n, parent: o }) => [n.id, o]));
  return e.filter((n) => {
    for (let o = t.get(n); o; o = t.get(o)) if (e.includes(o)) return !1;
    return !0;
  });
}
window.addEventListener("pointermove", (e) => {
  b.drag && e.pointerId === b.drag.pointerId && _r(b.drag, e);
});
window.addEventListener("pointerup", async (e) => {
  const t = b.drag;
  if (!t || e.pointerId !== t.pointerId || (_r(t, e), b.drag !== t)) return;
  if (qv([]), t.mode === "resize") {
    if (t.lastDelta ??= { x: 0, y: 0 }, eu(t), b.drag = null, Nt = t, Ds(t), await t.measurement?.pending, !Fr(t) || t.invalid) {
      Nt === t && jo();
      return;
    }
    const s = zv(t, t.lastDelta.x, t.lastDelta.y);
    if (!s) {
      jo();
      return;
    }
    if (s.x === t.bounds.x && s.y === t.bounds.y && s.width === t.bounds.width && s.height === t.bounds.height) {
      Nt = null, Pt(), ft();
      return;
    }
    const a = [];
    for (const { origin: c, next: l } of Fv(t, s)) {
      const d = l.x - c.absoluteX, u = l.y - c.absoluteY;
      (d !== 0 || u !== 0) && a.push({ op: "move", id: c.id, dx: d, dy: u }), (l.width !== c.width || l.height !== c.height) && a.push({ op: "resize", id: c.id, width: l.width, height: l.height });
    }
    if (Nt = null, !a.length) {
      Pt(), ft();
      return;
    }
    hn = t.previewActive ? t.version + 1 : null, Ts = null, await Bt("resize selection", a, t, t, op(t, { x: 0, y: 0 })), delete S.canvas.dataset.resizePreview;
    return;
  }
  b.drag = null, Ds(t);
  const { x: n, y: o } = t.lastDelta ?? { x: 0, y: 0 }, r = t.mode === "move" ? n === 0 && o === 0 ? [] : Uv(t.ids).map((s) => ({ op: "move", id: s, dx: n, dy: o })) : t.turn ? t.origins.map((s) => ({ op: "rotate", id: s.id, degrees: Math.round((s.rotation + t.turn) * 10) / 10 })) : [];
  if (!r.length) {
    hn === null && Pt();
    return;
  }
  hn = Re(b.document) + 1, Ts = t.mode === "move" ? { x: (t.adoptedDelta?.x ?? 0) + n, y: (t.adoptedDelta?.y ?? 0) + o } : null, Bt(
    t.mode === "move" ? "move selection" : "rotate selection",
    r,
    void 0,
    t,
    op(t, { x: n, y: o })
  );
});
window.addEventListener("pointercancel", (e) => {
  b.drag?.pointerId === e.pointerId && qt();
});
window.addEventListener("lostpointercapture", (e) => {
  b.drag?.pointerId === e.pointerId && qt();
}, !0);
window.addEventListener("blur", qt);
function ra() {
  if (!b.document) return [];
  const e = Be(Ie(b.document));
  return e.flatMap(({ layer: t, parent: n }) => {
    if (!b.selection.includes(t.id)) return [];
    const o = sc(e, n);
    return o ? [{
      layer: t,
      x: t.transform.x + o.x,
      y: t.transform.y + o.y,
      width: t.transform.width,
      height: t.transform.height
    }] : [];
  });
}
function LE(e = ra()) {
  if (e.length === 0) return null;
  if (e.length === 1) {
    const t = e[0];
    return { x: t.x, y: t.y, width: t.width, height: t.height };
  }
  return tc(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function Wv(e = ra()) {
  return e.length === 0 ? null : tc(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function tu(e) {
  const t = e.getBoundingClientRect();
  return { left: t.left, top: t.top, width: t.width, height: t.height };
}
function Br() {
  const e = S.stageViewport.getBoundingClientRect();
  return {
    left: e.left + S.stageViewport.clientLeft,
    top: e.top + S.stageViewport.clientTop,
    width: S.stageViewport.clientWidth,
    height: S.stageViewport.clientHeight
  };
}
function $E() {
  const e = Br();
  return { x: e.left + e.width / 2, y: e.top + e.height / 2 };
}
function Kv() {
  if (!b.document) return;
  qd.reposition(), S.stageViewport.classList.add("has-canvas"), S.stageViewport.classList.toggle("at-fit", b.zoom === null), S.stage.classList.add("has-canvas");
  const e = ta(), t = Dd(b.document.canvas, b.zoom ?? na(e)), n = Br();
  Pl = { width: n.width, height: n.height };
  const o = bg(n, e, Ev, window.devicePixelRatio || 1), r = gv(o, mv(t));
  Yd = { insets: e, margins: r, pasteboard: o }, ci = t.scale, zo = t, qo = { x: e.left + r.left, y: e.top + r.top }, S.canvas.style.width = `${t.width}px`, S.canvas.style.height = `${t.height}px`, S.canvas.style.margin = `${r.top}px ${r.right}px ${r.bottom}px ${r.left}px`, S.canvas.style.setProperty("--canvas-scale", String(t.scale)), S.stage.style.width = `${e.left + r.left + t.width + r.right + e.right}px`, S.stage.style.height = `${e.top + r.top + t.height + r.bottom + e.bottom}px`, vv(t);
}
function DE() {
  S.stageViewport.classList.remove("has-canvas", "at-fit"), S.stage.classList.remove("has-canvas"), S.stage.style.width = "", S.stage.style.height = "", S.canvas.style.margin = "";
}
let Uc = null;
function OE() {
  const e = window.devicePixelRatio || 1;
  if (Uc?.density !== e) {
    const t = document.createElement("div");
    t.className = "stage-scroll-probe", t.style.cssText = "position:absolute;top:0;left:0;width:100px;height:100px;overflow:scroll;visibility:hidden;contain:strict", document.body.append(t), Uc = { density: e, x: t.offsetWidth - t.clientWidth, y: t.offsetHeight - t.clientHeight }, t.remove();
  }
  return Uc;
}
function zE() {
  if (!b.document) return { x: 0, y: 0 };
  const e = ta(), t = Dd(b.document.canvas, b.zoom ?? na(e));
  return {
    x: e.left + (S.stageViewport.clientWidth - e.left - e.right - t.width) / 2,
    y: e.top + (S.stageViewport.clientHeight - e.top - e.bottom - t.height) / 2
  };
}
function nu(e) {
  const t = window.devicePixelRatio || 1, n = (o) => Math.round(o * t) / t;
  S.stageViewport.scrollLeft = n(qo.x - e.x), S.stageViewport.scrollTop = n(qo.y - e.y), Ln = { left: S.stageViewport.scrollLeft, top: S.stageViewport.scrollTop }, Zr(!0);
}
function sa() {
  if (!b.document || !Ln) return !1;
  const e = S.stageViewport.scrollLeft, t = S.stageViewport.scrollTop;
  return Math.abs(e - Ln.left) < 0.75 && Math.abs(t - Ln.top) < 0.75 ? !1 : (Ln = { left: e, top: t }, b.pan = { x: qo.x - e, y: qo.y - t }, !0);
}
function ou(e) {
  const t = e === null ? f("canvas.zoomFit") : `${ge(Math.round(e * 100))}%`;
  S.zoomValue.textContent !== t && (S.zoomValue.textContent = t);
}
function Vr() {
  b.document && (Cn(), sa(), Kv(), nu(b.pan ?? zE()), ou(b.zoom), S.zoomValue.title = b.zoom === null ? f("canvas.zoomFitPercent", { percent: ge(Math.round(na() * 100)) }) : f("canvas.zoomResetFit"), Zr());
}
function cc() {
  !b.document || S.canvas.hidden || (b.zoom === null && (b.pan = null), Vr(), Yn());
}
function Gv() {
  Vn !== 0 && window.cancelAnimationFrame(Vn), Vn = 0, yt = null, S.canvas.style.transform = "", S.canvas.classList.remove("camera-moving"), window.clearTimeout(mo), mo = 0, ea.clearWaiting(), An.clearWaiting(), Tl = null, Ln = null, Yd = null, zo = null, jt.layout(null), un();
}
function Yn() {
  window.clearTimeout(mo), mo = window.setTimeout(() => {
    mo = 0, Cn(), mE(), Zr(), un();
  }, dE), un();
}
function lc() {
  if (!b.document || S.canvas.hidden) return null;
  const e = yt;
  if (e) {
    if (e.stale) {
      const o = S.canvas.getBoundingClientRect();
      e.left = o.left - e.painted.x, e.top = o.top - e.painted.y, e.view = Br(), e.stale = !1;
    }
    return e;
  }
  const t = tu(S.canvas);
  if (t.width <= 0 || t.height <= 0) return null;
  const n = oa();
  return yt = {
    left: t.left,
    top: t.top,
    width: t.width,
    height: t.height,
    view: Br(),
    from: n,
    zoom: n,
    x: 0,
    y: 0,
    painted: { x: 0, y: 0 },
    zoomed: !1,
    stale: !1
  }, S.canvas.classList.add("camera-moving"), yt;
}
function Yv(e) {
  const t = Yd;
  if (!t || !b.document) return;
  const n = e.zoomed ? Dd(b.document.canvas, e.zoom) : { width: e.width, height: e.height };
  let o = e.view, r = t.margins;
  if (e.zoomed && b.zoom === null) {
    const c = OE();
    o = { ...o, width: Math.max(1, o.width - c.x), height: Math.max(1, o.height - c.y) }, r = bg(o, t.insets, Ev, window.devicePixelRatio || 1);
  } else e.zoomed && (r = t.pasteboard);
  e.zoomed && "scale" in n && (r = gv(r, mv(n)));
  const s = gk(o, n, t.insets, r), a = (c, l) => Math.min(l.max, Math.max(l.min, c));
  e.x = a(e.left + e.x, s.left) - e.left, e.y = a(e.top + e.y, s.top) - e.top;
}
function Xv() {
  Vn === 0 && (Vn = window.requestAnimationFrame(() => {
    Vn = 0, FE();
  }));
}
function FE() {
  const e = yt;
  e && (S.canvas.style.transform = `translate3d(${e.x}px, ${e.y}px, 0) scale(${e.zoom / e.from})`, e.painted = { x: e.x, y: e.y }, e.zoomed && ou(e.zoom), Zr(!0));
}
function _E(e, t, n) {
  const o = lc();
  o && (Jv(o, o.zoom * e, t, n), Xv(), Yn());
}
function Jv(e, t, n, o) {
  const r = ni(t), s = r / e.zoom;
  s !== 1 && (e.x = n - e.left - (n - e.left - e.x) * s, e.y = o - e.top - (o - e.top - e.y) * s, e.zoom = r, e.zoomed = !0), Yv(e);
}
function BE(e, t) {
  const n = lc();
  if (!n) {
    S.stageViewport.scrollLeft -= e, S.stageViewport.scrollTop -= t;
    return;
  }
  (e !== 0 || t !== 0) && nE(), n.x += e, n.y += t, Yv(n), Xv(), Yn();
}
function Cn() {
  const e = yt;
  e && (e.stale && lc(), yt = null, Vn !== 0 && window.cancelAnimationFrame(Vn), Vn = 0, S.canvas.style.transform = "", S.canvas.classList.remove("camera-moving"), b.document && (e.zoomed && (b.zoom = e.zoom), b.pan = {
    x: e.left + e.x - e.view.left,
    y: e.top + e.y - e.view.top
  }, Kv(), nu(b.pan), ou(b.zoom), S.zoomValue.title = b.zoom === null ? f("canvas.zoomFitPercent", { percent: ge(Math.round(na() * 100)) }) : f("canvas.zoomResetFit"), un()));
}
function Qr(e, t = $E()) {
  if (!b.document) return;
  if (Cn(), e === null) {
    b.zoom = null, b.pan = null, Vr(), Yn();
    return;
  }
  const n = lc();
  n ? (Jv(n, e, t.x, t.y), n.zoomed = !0, n.zoom = ni(n.zoom), Cn()) : (b.zoom = ni(e), Vr()), Yn();
}
function Hr(e) {
  const t = St();
  if (!b.document || !t || !it(e)) return;
  S.overlay.querySelector(".inline-text-editor")?.remove();
  const n = Be(Ie(b.document)), o = n.find(({ layer: l }) => l.id === e.id), r = sc(n, o?.parent ?? null);
  if (!r) return;
  const s = document.createElement("textarea");
  s.className = "inline-text-editor", s.value = e.text, s.setAttribute("aria-label", f("canvas.editText")), s.dataset.i18nAttr = "aria-label:canvas.editText", s.style.left = `${(e.transform.x + r.x) / b.document.canvas.width * 100}%`, s.style.top = `${(e.transform.y + r.y) / b.document.canvas.height * 100}%`, s.style.width = `${e.transform.width / b.document.canvas.width * 100}%`, s.style.height = `${e.transform.height / b.document.canvas.height * 100}%`, s.style.transformOrigin = "center", s.style.transform = `rotate(${e.transform.rotation ?? 0}deg)`, s.style.fontFamily = e.fontFamily, s.style.fontSize = `max(12px, calc(${e.fontSize}px * var(--canvas-scale, 1)))`, s.style.lineHeight = String(e.lineHeight ?? 1.2), s.style.textAlign = e.align ?? "left", s.style.color = q1(e.color) ?? "#000000", S.overlay.append(s), b.editingText = { id: e.id, original: e.text }, s.focus(), s.select();
  let a = !1;
  const c = (l) => {
    if (a) return;
    a = !0;
    const d = s.value;
    s.remove(), b.editingText = null, l && d !== e.text ? me("edit text", { op: "update", id: e.id, text: d }, void 0, t) : ft();
  };
  s.addEventListener("keydown", (l) => {
    l.key === "Escape" ? (l.preventDefault(), c(!1)) : l.key === "Enter" && (l.ctrlKey || l.metaKey) && (l.preventDefault(), c(!0));
  }), s.addEventListener("blur", () => c(!0));
}
function ru(e) {
  ed(() => VE(e));
}
function VE(e) {
  for (const r of Wc) r();
  Wc = [];
  const t = ra(), n = LE(t);
  if (!n || e.length === 0) return;
  const o = [
    ["X", n.x, "x"],
    ["Y", n.y, "y"],
    ["W", n.width, "width"],
    ["H", n.height, "height"],
    ["°", e.length === 1 ? e[0]?.transform.rotation ?? 0 : 0, "rotation"]
  ];
  for (const [r, s, a] of o) {
    const c = Et(S.positionFields, {
      id: `position-${a}`,
      label: r,
      type: "number",
      scrub: a === "width" || a === "height" ? { min: 1 } : {},
      value: String(Math.round(s * 10) / 10),
      className: "position-field-input",
      disabled: e.some((l) => !it(l)) || a === "rotation" && e.length > 1,
      onCommit: async (l) => {
        const d = Number(l);
        if (Number.isFinite(d))
          if (a === "x" || a === "y") {
            const u = a === "x" ? d - n.x : 0, p = a === "y" ? d - n.y : 0;
            Bt("position selection", e.map((h) => ({ op: "move", id: h.id, dx: u, dy: p })));
          } else if (a === "rotation" && e[0])
            me("rotate layer", { op: "rotate", id: e[0].id, degrees: d });
          else {
            if (a === "width" && e.length === 1 && e[0]?.type === "text" && b.project)
              try {
                const h = St(), v = await Op(b.project, e[0].id, d);
                Bt("resize text box", [{
                  op: "resize",
                  id: e[0].id,
                  width: Math.max(1, d),
                  height: Math.max(1, Math.ceil(v.height))
                }], void 0, h);
                return;
              } catch {
              }
            const u = {
              ...n,
              width: a === "width" ? Math.max(1, d) : n.width,
              height: a === "height" ? Math.max(1, d) : n.height
            }, p = [];
            for (const h of t) {
              const v = t.length === 1 ? {
                x: h.x,
                y: h.y,
                width: a === "width" ? u.width : h.width,
                height: a === "height" ? u.height : h.height
              } : ug(h, n, u), g = v.x - h.x, y = v.y - h.y;
              (g || y) && p.push({ op: "move", id: h.layer.id, dx: g, dy: y }), p.push({
                op: "resize",
                id: h.layer.id,
                width: v.width,
                height: v.height
              });
            }
            Bt("resize selection", p);
          }
      }
    });
    Wc.push(c);
  }
}
let Wc = [];
function Xn(e) {
  const t = e ?? !Si();
  if (nx(t), !t) return;
  ru(Zt());
  const o = S.inspector.querySelector(".position-button")?.getBoundingClientRect(), r = S.inspector.getBoundingClientRect().left + 8, s = S.structure.getBoundingClientRect().left, a = (o?.right ?? r + 320) - 320;
  S.positionPopover.style.left = `${Math.max(r, Math.min(s - 332, a))}px`, S.positionPopover.style.top = `${Math.min(window.innerHeight - 520, (o?.bottom ?? 100) + 8)}px`, S.positionPopover.querySelector("[data-canvas-anchor]")?.focus();
}
const Zv = "assemblash-layer-clipboard-v1";
function fi() {
  if (!b.project || !b.document || b.selection.length === 0) return !1;
  const e = Be(Ie(b.document)), t = new Set(b.selection), n = e.filter(({ layer: o, parent: r }) => t.has(o.id) && (!r || !t.has(r))).map(({ layer: o }) => structuredClone(o));
  return sessionStorage.setItem(Zv, JSON.stringify({ project: b.project, layers: n })), be(Ke("editor.copiedLayers", n.length)), n.length > 0;
}
function Qv() {
  if (!b.project) return null;
  try {
    const e = JSON.parse(sessionStorage.getItem(Zv) ?? "null");
    return e?.project === b.project && Array.isArray(e.layers) ? e.layers : null;
  } catch {
    return null;
  }
}
function eb() {
  const e = Qv();
  if (!e || !b.project) {
    be(f("editor.nothingToPaste"), "error");
    return;
  }
  Bt("paste layers", [{
    op: "insertLayerTree",
    sourceProject: b.project,
    layers: e,
    position: { at: "root" },
    offsetX: 20,
    offsetY: 20
  }]);
}
function Os(e = "delete selection") {
  const t = Zt();
  t.length === 0 || t.some((n) => !it(n)) || Bt(e, t.map((n) => ({ op: "delete", id: n.id })));
}
function Ca(e) {
  if (!b.document || b.selection.length !== 1) return;
  const t = b.selection[0], n = Be(Ie(b.document)), o = n.find(({ layer: d }) => d.id === t);
  if (!o || !it(o.layer)) return;
  const r = o.parent ? n.find(({ layer: d }) => d.id === o.parent)?.layer : null, s = r?.type === "group" ? r.children ?? [] : Ie(b.document), a = s.findIndex((d) => d.id === t);
  let c = a;
  if (e === "front" && (c = s.length - 1), e === "forward" && (c = Math.min(s.length - 1, a + 1)), e === "backward" && (c = Math.max(0, a - 1)), e === "back" && (c = 0), c === a) return;
  const l = o.parent ? { at: "in", parent: o.parent, index: c } : { at: "root", index: c };
  me(`send ${e}`, { op: "reorder", id: t, to: l });
}
function zs(e, t) {
  Dt.open(su(Zt()), e, t);
}
function su(e) {
  const t = e.length > 0 && e.every(it), n = e.length === 1 ? e[0] : null, o = [], r = (c, l, d, u = !1) => {
    o.push({ kind: "item", key: c, icon: l, disabled: u, run: d });
  }, s = () => {
    o.push({ kind: "separator" });
  };
  n?.type === "text" && (r("context.editText", "ph-pencil-simple", () => Hr(n), !t), s()), r("context.cut", "ph-scissors", () => {
    fi() && Os("cut layers");
  }, !t), r("context.copy", "ph-copy", () => {
    fi();
  }, e.length === 0), r("context.paste", "ph-clipboard-text", eb, !Qv()), r("context.duplicate", "ph-copy-simple", () => {
    Bt("duplicate", e.map((c) => ({ op: "duplicate", id: c.id })));
  }, !t), r("context.delete", "ph-trash", () => Os(), !t), s(), r("context.bringFront", "ph-arrow-line-up", () => Ca("front"), !n || !t), r("context.bringForward", "ph-arrow-up", () => Ca("forward"), !n || !t), r("context.sendBackward", "ph-arrow-down", () => Ca("backward"), !n || !t), r("context.sendBack", "ph-arrow-line-down", () => Ca("back"), !n || !t), s(), r("context.group", "ph-stack", () => {
    me("group", { op: "group", ids: e.map((c) => c.id) });
  }, e.length < 2 || !t), r("context.ungroup", "ph-stack-minus", () => {
    n && me("ungroup", { op: "ungroup", id: n.id });
  }, n?.type !== "group" || !t);
  const a = e.length > 0 && e.every((c) => c.locked);
  return r(a ? "context.unlock" : "context.lock", a ? "ph-lock-open" : "ph-lock", () => {
    const c = e.filter((l) => !!l.locked === a).map((l) => ({ op: "setLocked", id: l.id, locked: !a }));
    n && c[0] ? me(a ? "unlock layer" : "lock layer", c[0]) : c.length && Bt(a ? "unlock layers" : "lock layers", c);
  }, !e.length || e.some((c) => Dr(c, !0) !== null)), r(n?.visible === !1 ? "context.show" : "context.hide", n?.visible === !1 ? "ph-eye" : "ph-eye-slash", () => {
    n && me(n.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: n.id, visible: n.visible === !1 });
  }, !n || !t), r("context.rename", "ph-pencil-simple", () => {
    if (!n) return;
    No("layers");
    const c = S.layers.querySelector(`[data-id="${CSS.escape(n.id)}"]`);
    c && (c.focus(), c.dispatchEvent(new KeyboardEvent("keydown", { key: "F2", bubbles: !0 })));
  }, !n || !t), s(), r("context.alignLeft", "ph-align-left-simple", () => lr("left"), !t), r("context.alignHorizontalCenters", "ph-align-center-horizontal", () => lr("centerHorizontal"), !t), r("context.alignRight", "ph-align-right-simple", () => lr("right"), !t), r("context.alignTop", "ph-align-top-simple", () => lr("top"), !t), r("context.alignVerticalMiddles", "ph-align-center-vertical", () => lr("centerVertical"), !t), r("context.alignBottom", "ph-align-bottom-simple", () => lr("bottom"), !t), r("context.distributeHorizontally", "ph-columns", () => {
    me("distribute horizontally", { op: "distribute", ids: e.map((c) => c.id), axis: "horizontal" });
  }, !t || e.length < 3), r("context.distributeVertically", "ph-rows", () => {
    me("distribute vertically", { op: "distribute", ids: e.map((c) => c.id), axis: "vertical" });
  }, !t || e.length < 3), o;
}
function lr(e) {
  if (!b.document) return;
  const t = Zt(), n = t.map((a) => a.id);
  if (t.length !== 1) {
    me("align selection", { op: "align", ids: n, edge: e });
    return;
  }
  const o = Wv(ra());
  if (!o) return;
  let r = 0, s = 0;
  e === "left" && (r = -o.x), e === "centerHorizontal" && (r = b.document.canvas.width / 2 - (o.x + o.width / 2)), e === "right" && (r = b.document.canvas.width - (o.x + o.width)), e === "top" && (s = -o.y), e === "centerVertical" && (s = b.document.canvas.height / 2 - (o.y + o.height / 2)), e === "bottom" && (s = b.document.canvas.height - (o.y + o.height)), (r !== 0 || s !== 0) && me("align layer to canvas", { op: "move", id: t[0].id, dx: r, dy: s });
}
function pi(e) {
  qt(), Ee("open", () => ca(e));
}
const aa = /* @__PURE__ */ new Map();
let tb = [];
function dc(e) {
  return e.record.state.document?.name ?? aa.get(e.id) ?? e.id;
}
const nb = Z("project-tabs-root"), _o = new Zg(nb, () => !Tt.active && rv()), HE = hC({
  images: _o,
  activate: (e) => {
    de.active?.id !== e && (qt(), Ee("switch tab", () => ca(e)));
  },
  close: (e) => {
    qt(), Ee("close tab", () => UE(e));
  },
  move: (e, t) => {
    de.move(e, t) && (on(), qn());
  }
}, nb);
function on() {
  HE.setTabs(de.all.map((e) => ({
    id: e.id,
    name: dc(e),
    active: e === de.active,
    changed: e.changed,
    group: e.group,
    revision: e.record.state.document ? e.record.thumbnailRevision : null
  }))), S.home.setAttribute("aria-pressed", String(de.active === null));
}
async function qE(e) {
  const n = (await ox(e)).pages.map((s) => s.project), o = sC(n, de.all.map((s) => s.id));
  if (o.kind === "empty") {
    be(f("pageSets.empty", { set: e }), "error");
    return;
  }
  if (o.kind === "tooMany") {
    be(f("pageSets.tooMany", { set: e, count: o.count, max: o.max }), "error");
    return;
  }
  const r = [];
  try {
    for (const s of o.toOpen) r.push([s, await Xl(s, Go(s))]);
  } catch (s) {
    for (const [a] of r) await zp(a).catch(() => !1);
    throw s;
  }
  ia();
  for (const [s, a] of r) {
    const { entry: c } = de.open(s, () => Bd(s));
    c.record.state.document = a, c.record.thumbnailRevision++;
  }
  de.arrange(o.order), de.setGroup(e, o.pages), await qr(de.find(o.pages[0])), qn(), be(f("pageSets.opened", { set: e, count: o.pages.length }));
}
let Il = Promise.resolve();
function ob(e) {
  e.layerQuery = Rs, e.historySnapshot = fn, e.activeDock = Lr, e.addSection = S.addPanel.classList.contains("collapsed") ? null : _s, e.templateDraft = Kn.draft(), e.templateOpen = e.addSection === "add-template-section" && S.openTemplates.hidden, Ft?.keep();
}
jn.configure({
  status: Ud,
  discard: Ag,
  canSave: eC,
  failedWrites: () => wl,
  async save(e, t) {
    const n = await Tt.outcome("save tabs", async () => {
      if (wl !== t || b.drag || Nt || b.editingText || document.querySelector("[data-scrubbing], [data-unapplied-paint]") || [...Ar.values()].some((s) => s.pending))
        throw new Error("unfinished edit");
      Cn(), sa(), de.active && ob(de.active.record);
      const o = rb();
      await Il, await Dp(o);
      const r = Od(await Ep());
      if (r.active !== o.active || JSON.stringify(r.projects) !== JSON.stringify(o.projects))
        throw new Error("the workspace did not confirm the open tabs");
      Qk({
        identity: e,
        active: o.active,
        home: !de.active,
        runs: [...Ar.values()],
        tabs: de.all.map(({ id: s, changed: a, group: c, record: l }) => {
          if (!l.state.document) throw new Error("tab still loading");
          const { selection: d, zoom: u, pan: p } = l.state, h = l.templateDraft, v = l.state.document.id;
          return {
            id: s,
            document: v,
            changed: a,
            group: c,
            selection: d,
            zoom: u,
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
function rb() {
  const e = de.serialize();
  return e.active === null && Vt !== null && de.has(Vt) && (e.active = Vt), e;
}
function qn() {
  const e = rb();
  Il = Il.then(() => Dp(e)).catch((t) => {
    console.error("could not save the open tabs", t);
  });
}
function ia() {
  rN();
  const e = de.active;
  if (!e) return;
  const t = e.record;
  qt(), Gn.cancel(), Cn(), sa(), Gv(), ob(t), b.drag = null, Dt.close(), Xn(!1), Pt(), sb(), Fa++, Nl++, Rl++, ro.clear();
}
function sb() {
  di(null), _a = null, delete S.canvasImage.dataset.previewName, li = null, Hn = null, zr();
}
function Bo(e) {
  de.activate(e?.id ?? null), e && (Kl(e.id), mn.snapshot().visible && (mn.hide(), _s === "add-fonts-section" && En()), S.canvasEmpty.hidden = !0), Vt = null;
  const t = e?.record;
  if (b = t?.state ?? _d(null), Ug(b.document), Lp(b.project, b.document), Rs = t?.layerQuery ?? "", fn = t?.historySnapshot ?? null, Lr = t?.activeDock ?? "layers", t && !rp) {
    rp = !0;
    const n = ls("view");
    if ((n === "history" || n === "activity" || n === "properties") && (Lr = n), !en()) {
      const o = ls("drawer");
      o === "closed" ? t.addSection = null : o && Fs.some(([r]) => r === o) && (t.addSection = o);
    }
    S.structure.classList.toggle("dock-closed", ls("dock") === "closed"), S.dockToggle.setAttribute("aria-expanded", String(fc())), Ll = ls("panels") === "hidden";
  }
  if (er(), Co.setCurrentProject(e?.id ?? null), t && t.addSection !== void 0) {
    if (t.addSection === null) En();
    else if (t.addSection !== _s || S.addPanel.classList.contains("collapsed")) {
      const n = Fs.find(([o]) => o === t.addSection);
      n && es(n[0], n[2]);
    }
  }
  on();
}
async function ca(e) {
  const t = de.active, n = Vt;
  if (e && !de.has(e) && !cu()) return;
  if (t && t.id === e) {
    b.selection = [], Pt(), await Al();
    return;
  }
  if (ia(), e === null) {
    Bo(null), Sr(), qn();
    return;
  }
  const o = de.find(e);
  if (o) {
    await qr(o), qn();
    return;
  }
  const { entry: r } = de.open(e, () => Bd(e));
  try {
    Bo(r), await Al();
  } catch (s) {
    throw de.close(r.id), Bo(null), Vt = n, t && de.has(t.id) ? await qr(t).catch(() => Sr()) : Sr(), s;
  }
  on(), qn();
}
async function qr(e) {
  Bo(e);
  const t = e.record;
  if (!b.document) {
    await Al(t.templateDraft);
    return;
  }
  try {
    await He();
  } catch (n) {
    throw eo(b.document), n;
  }
  await Kn.projectChanged(t.templateDraft), t.addSection === "add-template-section" && pc(t.templateOpen), uc(), on(), be(f("projects.opened", { name: dc(e) }));
}
async function UE(e) {
  const t = de.find(e);
  if (!t) return;
  const n = dc(t), o = de.active === t;
  o && ia();
  const { next: r } = de.close(e);
  Vt === e && (Vt = de.all[0]?.id ?? null), _o.forget(e), on();
  const s = Gl(e);
  o && await Pv(), await s, Wd(e), await zp(e), o && (r ? await qr(r) : (Bo(null), Sr())), qn(), be(f("tabs.closed", { name: n }));
}
async function WE(e) {
  const t = de.find(e);
  if (!t) return;
  const n = de.active === t;
  n && ia();
  const { next: o } = de.close(e);
  Vt === e && (Vt = de.all[0]?.id ?? null), _o.forget(e), Gl(e), Wd(e), ki(e, null), n && (o ? await qr(o) : (Bo(null), Sr())), on(), qn();
}
async function KE(e, t, n) {
  const o = n ? { projects: n.tabs.map((s) => s.id), active: n.active } : Od(t);
  for (const s of o.projects)
    if (!(de.has(s) || e && e.size <= ao && !e.has(s)))
      try {
        const a = await Xl(s, await oc(s));
        Vs(s, Xe({ project: s, document: a.id }));
        const { entry: c } = de.open(s, () => Bd(s));
        c.record.state.document = a;
        const l = n?.tabs.find((d) => d.id === s && d.document === a.id);
        if (l && n) {
          c.changed = l.changed, c.group = l.group, c.record.state.selection = l.selection, c.record.state.pan = l.pan, c.record.state.zoom = l.zoom === null ? null : ni(l.zoom), c.record.layerQuery = l.layerQuery, c.record.activeDock = l.activeDock, c.record.addSection = l.addSection, c.record.templateOpen = l.templateOpen, c.record.canvasDrafts = new Map(l.pageCanvases ?? []), l.canvas && c.record.canvasDrafts.set(a.id, l.canvas), l.template && (c.record.templateDraft = { ...l.template, values: new Map(l.template.values) });
          for (const d of n.runs)
            d.capture?.project !== s || d.capture.document !== a.id || !Array.isArray(d.rows) || (d.rows = d.rows.map((u) => ({ ...u, key: bl().key })), Ar.set(nc(d.capture), d));
        }
      } catch (a) {
        console.error(`could not restore the tab of ${s}`, a);
      }
  if (de.size === 0) return;
  const r = de.find(o.active) ?? de.all[0];
  try {
    await qr(r);
  } catch (s) {
    Ht("open", s);
  }
  on(), qn();
}
function uc() {
  S.renameProject.disabled = !b.project, S.duplicateProject.disabled = !b.project, S.deleteProject.disabled = !b.project, S.reload.disabled = !b.project;
}
async function Al(e = null) {
  try {
    await He();
  } catch (t) {
    const n = t instanceof Ge ? t.details : null, o = n && typeof n.pid == "number" ? n.pid : null;
    if (!(t instanceof Ge) || t.code !== "projectLocked" || o === null || !b.project)
      throw t;
    const r = aa.get(b.project) ?? b.project;
    if (!window.confirm(f("projects.recoverLockConfirm", { pid: o, tab: r }))) throw t;
    await Hy(b.project, o), await He(), be(f("projects.recovered"));
  }
  if (await Kn.projectChanged(e), uc(), on(), be(f("projects.opened", { name: b.document?.name ?? b.project ?? "" })), b.project)
    try {
      const t = await qy(b.project);
      if (t.reclaimedLock) {
        const { pid: n, host: o } = t.reclaimedLock;
        be(
          f("projects.reclaimedLock", { pid: n, host: o })
        );
      }
    } catch (t) {
      console.error("could not check for an automatically reclaimed lock", t);
    }
}
S.reload.addEventListener("click", () => {
  Ee("reload", async () => {
    await He(), be(f("projects.refreshed"));
  });
});
S.newProject.addEventListener("click", () => {
  Co.setOpen(!1), iv.open();
});
let Vt = null;
async function ab() {
  const e = de.active;
  e && (ia(), Bo(null), Vt = e.id, Sr());
}
function au() {
  if (!de.active) {
    S.canvasEmpty.scrollTop = 0;
    return;
  }
  qt(), Ee("home", ab);
}
S.home.addEventListener("click", au);
Z("home-logo").addEventListener("click", au);
S.agents.addEventListener("click", () => {
  Sl.open();
});
const Fs = [
  ["add-text-section", "toolbar.textButton", S.addText],
  ["add-shape-section", "toolbar.elementsButton", S.addShape],
  ["add-upload-section", "toolbar.uploadsButton", S.addImage],
  ["add-template-section", "toolbar.templatesButton", S.templatesToggle],
  ["add-fonts-section", "toolbar.fontsButton", S.addFonts]
];
function ib(e) {
  for (const t of [S.selectTool, S.addText, S.addShape, S.addImage, S.templatesToggle, S.addFonts]) {
    const n = t === e;
    t.classList.toggle("active", n), t.setAttribute("aria-pressed", String(n));
  }
}
let _s = "add-text-section", rp = !1, Ll = !1;
function en() {
  return window.matchMedia("(max-width: 900px)").matches;
}
function fc() {
  return en() ? S.structure.classList.contains("mobile-open") : !S.structure.classList.contains("dock-closed");
}
function Pn(e) {
  e && So(!1, !1), en() ? S.structure.classList.toggle("mobile-open", e) : (S.structure.classList.toggle("dock-closed", !e), b.project && Wr("dock", e ? "open" : "closed")), S.dockToggle.setAttribute("aria-expanded", String(fc()));
}
function wr() {
  return S.workspace.classList.contains("panels-hidden");
}
function So(e, t = !0) {
  if (e === wr() || e && S.canvas.hidden) return;
  const n = document.activeElement, o = S.templatesPanel, r = n instanceof HTMLElement && [S.addPanel, S.structure, S.inspector, document.getElementById("selection-tools-root"), S.selectTool.closest(".toolrail"), S.positionPopover, o].some((s) => s?.contains(n));
  S.workspace.classList.toggle("panels-hidden", e), b.project && Wr("panels", e ? "hidden" : "shown"), Cy(e), e && (Xn(!1), o.classList.contains("open") && (Kn.setOpen(!1), S.openTemplates.hidden = !1), r && (S.canvas.hidden ? S.panelsToggle.getClientRects().length > 0 ? S.panelsToggle : S.home : S.canvas).focus()), t && be(e ? f("panels.hiddenStatus", { keys: Tp("panels.toggle") }) : f("panels.shownStatus"));
}
let xs = null;
function es(e = "add-text-section", t = S.addText) {
  So(!1, !1), _s = e, b.project && !en() && Wr("drawer", e), $r.setVisible(e === "add-fonts-section");
  const n = document.activeElement;
  n instanceof HTMLButtonElement && !S.addPanel.contains(n) ? xs = n : (S.addPanel.classList.contains("collapsed") || !xs) && (xs = t), S.addPanel.classList.remove("collapsed"), en() && Pn(!1);
  const o = Fs.find(([r]) => r === e)?.[1] ?? "toolbar.textButton";
  S.addPanelTitle.dataset.i18n = o, S.addPanelTitle.textContent = f(o);
  for (const [r] of Fs) {
    const s = document.getElementById(r);
    s && (s.hidden = r !== e);
  }
  pc(e === "add-template-section"), S.addPanel.scrollTop = 0, ib(t);
}
function pc(e = !0) {
  const t = e && Kn.isVisible();
  Kn.setOpen(t), S.openTemplates.hidden = t;
}
function En() {
  b.project && !en() && Wr("drawer", "closed"), $r.setVisible(!1), S.addPanel.classList.add("collapsed"), ib(S.selectTool);
}
function GE() {
  const e = xs;
  En(), xs = null, e && e.isConnected && e.getClientRects().length > 0 ? e.focus() : S.canvas.hidden || S.canvas.focus();
}
S.addPanelClose.addEventListener("click", En);
S.addText.addEventListener("click", () => es("add-text-section", S.addText));
S.addShape.addEventListener("click", () => es("add-shape-section", S.addShape));
S.addImage.addEventListener("click", () => es("add-upload-section", S.addImage));
S.templatesToggle.addEventListener("click", () => es("add-template-section", S.templatesToggle));
S.addFonts.addEventListener("click", () => {
  Ee("fonts", () => Uo());
});
async function Uo(e = !1) {
  es("add-fonts-section", S.addFonts), await $r.reload(), e && $r.focusInstall();
}
async function YE(e) {
  try {
    return ((await yp()).packs.mono ?? []).find((n) => e.includes(n));
  } catch {
    return;
  }
}
async function XE(e, t) {
  const n = await mx(), o = (e === "caption" ? await YE(n) : void 0) ?? n[0];
  if (!o) {
    be(f("fonts.noneInstalled"), "error"), await Uo(!0);
    return;
  }
  if (!t) return;
  const r = Eo(t), s = {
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
  }, l = (await Un(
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
  l && (b.selection = [l]);
  const d = { plain: "text.plain", heading: "text.heading", subheading: "text.subheading", body: "text.body", caption: "text.caption" }[e];
  be(f("editor.addedText", { preset: f(d) })), await He();
  const u = Is();
  u?.type === "text" && Hr(u);
}
async function JE(e, t, n) {
  const o = {
    rect: { width: 320, height: 240 },
    ellipse: { width: 320, height: 240 },
    line: { width: 400, height: 24 }
  }[e], r = {
    x: Math.round((n.canvas.width - o.width) / 2),
    y: Math.round((n.canvas.height - o.height) / 2),
    width: o.width,
    height: o.height
  }, s = e === "line" ? { stroke: { color: nv, width: ov } } : { fill: Vd }, a = e === "rect" ? { kind: "rect", cornerRadius: 0 } : { kind: e }, l = (await Un(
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
  l && (b.selection = [l]);
  const d = { rect: "shapes.rectangle", ellipse: "shapes.ellipse", line: "shapes.line" }[e];
  be(f("editor.addedShape", { kind: f(d) })), await He();
}
async function ZE(e, t) {
  const n = Eo(t), o = 320, r = 240, s = {
    x: Math.round((n.canvas.width - o) / 2),
    y: Math.round((n.canvas.height - r) / 2),
    width: o,
    height: r
  }, c = (await Un(
    t.project,
    Xe(t),
    {
      op: "create",
      position: { at: "root" },
      transform: s,
      type: "shape",
      shape: { kind: "path", d: e },
      fill: Vd
    },
    Re(n)
  )).created?.[0];
  c && (b.selection = [c]), be(f("editor.addedPath")), await He();
}
S.addPanel.addEventListener("click", (e) => {
  const t = e.target, o = t.closest("[data-text-preset]")?.dataset.textPreset, r = St();
  o && Ee(`add ${o}`, () => XE(o, r));
  const s = t.closest("[data-shape]")?.dataset.shape;
  (s === "rect" || s === "ellipse" || s === "line") && Zs(`add ${s}`, (a, c) => JE(s, a, c)), s === "path" && r && Js("editor.addPathTitle", "editor.pathDataLabel", "editor.addPathButton", (a) => {
    Ee("add path", () => ZE(a, r));
  });
});
S.undo.addEventListener("click", () => {
  Ee("undo", () => cb("undo", Bp));
});
S.redo.addEventListener("click", () => {
  Ee("redo", () => cb("redo", yx));
});
async function cb(e, t) {
  const n = b.project;
  if (!n) return;
  const o = vn(), r = _n(), s = await t(n);
  if (await oc(n), b.project !== n) return;
  const a = ot.get(n)?.root, c = a && r ? rx(a, o, vn(), r, s.pageId ?? null) : null;
  if (c?.list) {
    await He(c.page), be(f(e === "undo" ? "status.undoPagesDone" : "status.redoPagesDone"));
    return;
  }
  be(f(e === "undo" ? "status.undoDone" : "status.redoDone", { version: s.version })), c && c.page !== r ? await Gd(c.page) : await He();
}
S.exportButton.addEventListener("click", () => av.open());
sx((e) => $l(
  e,
  e.type === "image/svg+xml" || e.name.toLowerCase().endsWith(".svg") ? "svg" : "image"
));
ax(QE);
function QE(e) {
  Zs("add asset", async (t, n) => {
    const { width: o, height: r } = dg(e, n.canvas), s = {
      x: Math.round((n.canvas.width - o) / 2),
      y: Math.round((n.canvas.height - r) / 2),
      width: o,
      height: r
    }, a = e.mediaType === "image/svg+xml" ? { op: "create", position: { at: "root" }, transform: s, type: "svg", asset: e.id } : { op: "create", position: { at: "root" }, transform: s, type: "image", asset: e.id, fit: "contain" }, c = await Un(t.project, Xe(t), a, Re(n));
    c.created?.length && (b.selection = c.created), be(f("uploads.addedVersion", { name: xx(e), version: c.version })), await He();
  });
}
function lb(e, t) {
  return new Promise((n, o) => {
    Tt.enqueue({
      label: e,
      coalesceKey: null,
      run: async () => {
        try {
          await t(), n();
        } catch (r) {
          const s = r instanceof Ge ? r.code === "malformedRequest" ? r.message : Xr(r) : String(r);
          o(new Error(s));
        }
      },
      onError: (r) => o(r instanceof Error ? r : new Error(String(r)))
    });
  });
}
Z("open-generated").addEventListener("click", () => {
  const e = St();
  if (!e) {
    be(f("generated.needsProject"), "error");
    return;
  }
  sv.insert((t) => lb("insert generated layer", async () => {
    const n = Eo(e), o = await ix(e.project, Xe(e), t, Re(n));
    b.selection = [o.layer], be(f("generated.addedVersion", { version: o.version })), await He();
  }));
});
function $l(e, t, n) {
  e && Zs(t === "svg" ? "add vector" : "add image", async (o, r) => {
    S.uploadFeedback.textContent = f("uploads.uploading", { name: e.name });
    try {
      const s = await xi(o.project, Xe(o), e), a = s.asset.mediaType === "image/svg+xml" || t === "svg", { width: c, height: l } = dg(
        s.asset,
        r.canvas
      ), d = Math.round(n?.x ?? (r.canvas.width - c) / 2), u = Math.round(n?.y ?? (r.canvas.height - l) / 2), p = a ? {
        op: "create",
        position: { at: "root" },
        transform: { x: d, y: u, width: c, height: l },
        type: "svg",
        asset: s.asset.id
      } : {
        op: "create",
        position: { at: "root" },
        transform: { x: d, y: u, width: c, height: l },
        type: "image",
        asset: s.asset.id,
        fit: "contain"
      }, h = await Un(
        o.project,
        Xe(o),
        p,
        s.version
      );
      h.created?.length && (b.selection = h.created), be(f("uploads.addedVersion", { name: e.name, version: h.version })), S.uploadFeedback.textContent = f("uploads.added", { name: e.name }), await He();
    } catch (s) {
      throw S.uploadFeedback.textContent = f("uploads.failed", { name: e.name }), s;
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
    $l(t, t.type === "image/svg+xml" ? "svg" : "image");
    return;
  }
  const o = {
    x: (e.clientX - n.left) / n.width * b.document.canvas.width - 150,
    y: (e.clientY - n.top) / n.height * b.document.canvas.height - 100
  };
  $l(t, t.type === "image/svg+xml" ? "svg" : "image", o);
});
function No(e) {
  Lr = e, b.project && Wr("view", e), Rt();
}
S.historyShortcut.addEventListener("click", () => No("history"));
S.dockToggle.addEventListener("click", () => {
  const e = !fc();
  Pn(e), e && (en() && En(), S.layersTab.focus());
});
S.selectTool.addEventListener("click", () => {
  b.document && (En(), Kn.setOpen(!1), en() && Pn(!1), S.canvas.focus());
});
S.positionClose.addEventListener("click", () => Xn(!1));
S.positionPopover.addEventListener("click", (e) => {
  const t = e.target.closest(
    "[data-canvas-anchor], [data-layout]"
  ), n = t?.dataset.canvasAnchor;
  if (n && !t.disabled && b.selection.length > 0 && b.document) {
    const a = ra(), c = Wv(a);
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
    const u = [], p = d.horizontal === "left" ? 0 : d.horizontal === "right" ? b.document.canvas.width - c.width : (b.document.canvas.width - c.width) / 2, h = d.vertical === "top" ? 0 : d.vertical === "bottom" ? b.document.canvas.height - c.height : (b.document.canvas.height - c.height) / 2;
    for (const v of Zt())
      u.push({ op: "move", id: v.id, dx: p - c.x, dy: h - c.y });
    Xn(!1), RE(`place layer ${t.title.toLowerCase()}`, u);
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
  s && (Xn(!1), me("arrange layers", s));
});
document.addEventListener("pointerdown", (e) => {
  const t = e.target;
  Si() && !S.positionPopover.contains(t) && !S.inspector.contains(t) && Xn(!1), Dt.isOpen() && !S.contextMenu.contains(t) && Dt.close();
});
S.openTemplates.addEventListener("click", () => {
  if (!Kn.isVisible()) {
    be(f("editor.noSlotsHint")), En(), No("properties"), Pn(!0);
    return;
  }
  pc(!0), S.templatesPanel.scrollIntoView({ block: "nearest" });
});
S.templatesClose.addEventListener("click", () => pc(!1));
S.zoomOut.addEventListener("click", () => Qr(oa() / 1.2));
S.zoomIn.addEventListener("click", () => Qr(oa() * 1.2));
S.zoomValue.addEventListener("click", () => Qr(null));
S.zoom100.addEventListener("click", () => Qr(1));
S.zoomFit.addEventListener("click", () => Qr(null));
S.panelsToggle.addEventListener("click", () => So(!wr()));
S.editCanvas.addEventListener("click", () => {
  Dt.close(), b.selection = [], Rt(), ft(), ut(), No("properties"), So(!1, !1), Pn(!0);
});
function db(e) {
  if (!(e.ctrlKey || e.metaKey) || (e.preventDefault(), b.drag || Gn.active || S.overlay.querySelector(".selection-marquee"))) return;
  const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? e.deltaY * 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? e.deltaY * S.stageViewport.clientHeight : e.deltaY, n = Math.exp(-t * Math.log(1.1) / 100);
  _E(n, e.clientX, e.clientY);
}
S.stageViewport.addEventListener("wheel", db, { passive: !1 });
Z("rulers").addEventListener("wheel", (e) => {
  if (e.ctrlKey || e.metaKey) db(e);
  else {
    const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? S.stageViewport.clientHeight : 1, [n, o] = e.shiftKey && e.deltaX === 0 ? [e.deltaY, 0] : [e.deltaX, e.deltaY];
    S.stageViewport.scrollBy(n * t, o * t);
  }
}, { passive: !1 });
S.stageViewport.addEventListener("scroll", () => {
  !b.document || S.canvas.hidden || !sa() || (yt && (yt.stale = !0), Yn(), yt || Zr(!0));
}, { passive: !0 });
function ub() {
  S.structure.classList.remove("mobile-open"), en() && ($r.setVisible(!1), S.addPanel.classList.add("collapsed")), S.dockToggle.setAttribute("aria-expanded", String(fc()));
}
const eN = new MutationObserver(cc);
for (const e of [S.workspace, S.addPanel, S.structure])
  eN.observe(e, { attributes: !0, attributeFilter: ["class"] });
const Kc = S.statusChromeRoot.querySelector(".notice-stack");
Kc && new ResizeObserver(() => {
  const e = Kc.offsetHeight;
  S.workspace.style.setProperty("--notice-height", `${e}px`), S.workspace.toggleAttribute("data-notice", e > 0), cc();
}).observe(Kc);
window.addEventListener("resize", () => {
  cc(), ub();
});
const tN = new ResizeObserver(cc);
tN.observe(S.stageViewport);
ub();
let Ur = !1, hr = null, iu = !1, fb = !1, jr = null;
window.addEventListener("keydown", (e) => {
  ["Shift", "Control", "Alt", "Meta"].includes(e.key) || (iu = !0);
}, { capture: !0 });
window.addEventListener("pointerdown", () => {
  iu = !1;
}, { capture: !0 });
window.addEventListener("focusin", () => {
  fb = iu;
}, { capture: !0 });
S.stageViewport.addEventListener("pointermove", (e) => {
  e.pointerType !== "touch" && (jr = { x: e.clientX, y: e.clientY });
}, { passive: !0 });
S.stageViewport.addEventListener("pointerleave", () => {
  jr = null;
});
S.canvas.addEventListener("blur", () => {
  delete S.canvas.dataset.pointerFocus;
});
function nN() {
  if (!jr) return !1;
  const e = document.elementFromPoint(jr.x, jr.y);
  return e !== null && S.stageViewport.contains(e);
}
function oN(e) {
  e.pointerType !== "touch" && (jr = { x: e.clientX, y: e.clientY }), !(!b.document || S.canvas.hidden) && (hi(e.target) || (S.canvas.dataset.pointerFocus = "", document.activeElement !== S.canvas && S.canvas.focus({ preventScroll: !0 })));
}
window.addEventListener("keyup", (e) => {
  Bv(e) || e.code === "Space" && (Ur && e.preventDefault(), Ur = !1, S.stageViewport.classList.remove("pan-ready"));
});
window.addEventListener("blur", () => {
  Ur = !1, S.stageViewport.classList.remove("pan-ready"), hr?.();
});
S.stageViewport.addEventListener("pointerdown", (e) => {
  if (oN(e), e.button !== 1 && !(Ur && e.button === 0)) {
    Cn();
    return;
  }
  e.preventDefault(), e.stopPropagation(), hr?.();
  let t = { x: e.clientX, y: e.clientY };
  S.stageViewport.classList.add("panning");
  const n = (s) => {
    s.pointerId === e.pointerId && (BE(s.clientX - t.x, s.clientY - t.y), t = { x: s.clientX, y: s.clientY });
  }, o = () => {
    window.removeEventListener("pointermove", n), window.removeEventListener("pointerup", r), window.removeEventListener("pointercancel", r), window.removeEventListener("blur", o), S.stageViewport.classList.remove("panning"), hr === o && (hr = null), yt && (Cn(), Yn());
  }, r = (s) => {
    if (s.pointerId !== e.pointerId || (o(), e.button !== 0 || s.type !== "pointerup")) return;
    const a = (c) => {
      c.preventDefault(), c.stopPropagation();
    };
    window.addEventListener("click", a, { capture: !0, once: !0 }), window.setTimeout(() => window.removeEventListener("click", a, { capture: !0 }), 0);
  };
  hr = o, window.addEventListener("pointermove", n), window.addEventListener("pointerup", r), window.addEventListener("pointercancel", r), window.addEventListener("blur", o, { once: !0 });
}, { capture: !0 });
const rN = ik(
  S.stage,
  S.overlay,
  () => !!(b.document && !b.drag && !Nt && !Gn.active && !b.editingText && !Ur && !hr && !Dt.isOpen() && !Si()),
  (e, t) => {
    !e.length && !b.selection.length || (b.selection = t ? [.../* @__PURE__ */ new Set([...b.selection, ...e])] : e, Rt(), ut(), ft());
  }
), sN = 'button, a[href], summary, [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="tab"], [role="treeitem"]', pb = 'dialog, [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]';
function aN(e) {
  if (!b.document || S.canvas.hidden || b.editingText || dt.isOpen() || Dt.isOpen()) return !1;
  const t = e instanceof Element ? e : null;
  return !t || t === document.body || t === document.documentElement ? !0 : hi(t) || t.closest(pb) ? !1 : t === S.canvas || !fb && nN() ? !0 : S.stageViewport.contains(t) && !t.closest(sN);
}
function hi(e) {
  const t = e;
  return t ? t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable : !1;
}
function hb() {
  if (b.drag || Nt || b.editingText || dt.isOpen() || yr.isOpen()) return;
  const e = [], t = (s, a, c, l = "commands.actions", d) => {
    const u = Sp.find((p) => p.label === s);
    e.push({
      id: s,
      label: f(s),
      group: f(l),
      icon: a,
      run: c,
      keywords: d,
      hint: u ? Tp(u.id) : void 0
    });
  };
  t("projects.newButton", "ph-plus", () => S.newProject.click()), t("settings.openButton", "ph-gear-six", () => S.settings.click()), t("shortcuts.title", "ph-keyboard", yr.shortcuts), t("agents.dialogTitle", "ph-plugs-connected", () => S.agents.click()), t("fonts.openTools", "ph-text-aa", () => {
    Ee("fonts", () => Uo());
  });
  const n = b.document;
  if (n) {
    t("home.button", "ph-house", au), t("export.openButton", "ph-export", () => S.exportButton.click()), t("projects.reloadButton", "ph-arrows-clockwise", () => S.reload.click()), S.undo.disabled || t("history.undo", "ph-arrow-counter-clockwise", () => S.undo.click()), S.redo.disabled || t("history.redo", "ph-arrow-clockwise", () => S.redo.click()), t("shortcuts.panelsToggle", "ph-sidebar", () => S.panelsToggle.click());
    const s = `guide ${f("guides.section")}`;
    t("editor.canvasSizeBackground", "ph-frame-corners", () => S.editCanvas.click(), void 0, s), t("guides.add", "ph-line-segments", () => {
      S.editCanvas.click();
      const a = document.querySelector("#guide-new-position");
      a?.focus(), a?.scrollIntoView({ block: "center" });
    }, void 0, s);
    for (const { name: a, label: c, icon: l } of cx)
      t(c, l, () => wi(a), "view.menu", a === "guides" ? s : void 0);
    for (const [a, c] of [
      ["properties", "properties.tab"],
      ["layers", "layers.tab"],
      ["history", "history.tab"],
      ["activity", "activity.tab"]
    ])
      t(c, "ph-sidebar-simple", () => {
        en() && En(), Pn(!0), No(a);
      });
    for (const [, a, c] of Fs)
      c !== S.addFonts && t(a, "ph-plus", () => c.click());
    for (const a of su(Zt()))
      a.kind === "item" && !a.disabled && t(a.key, a.icon, a.run, "editor.selectionTools");
    t("canvas.zoomFitButton", "ph-corners-out", () => S.zoomFit.click(), "canvas.zoomLabel");
    for (const a of [25, 50, 100, 200, 400, 800])
      e.push({
        id: `zoom-${a}`,
        group: f("canvas.zoomLabel"),
        label: `${a}%`,
        icon: "ph-magnifying-glass",
        run: () => Qr(a / 100)
      });
  }
  for (const s of de.all)
    e.push({
      id: `tab-${s.id}`,
      group: f("commands.open"),
      label: dc(s),
      icon: "ph-tabs",
      keywords: s.id,
      run: () => {
        s !== de.active && pi(s.id);
      }
    });
  for (const s of tb) {
    const a = s.name || s.id;
    de.has(s.id) || e.push({
      id: `project-${s.id}`,
      group: f("projects.recentLabel"),
      label: a,
      keywords: s.id,
      icon: "ph-folder-open",
      run: () => pi(s.id)
    }), s.isTemplate && e.push({
      id: `template-${s.id}`,
      group: f("home.useTemplate"),
      label: a,
      keywords: s.id,
      icon: "ph-copy",
      run: () => lu(s.id, a)
    });
  }
  if (n)
    for (const [s, { layer: a }] of Be(Ie(n)).entries())
      e.push({
        id: `layer-${a.id}`,
        group: f("layers.tab"),
        icon: "ph-stack",
        label: xb(a, s),
        keywords: a.type === "text" ? a.text.slice(0, 160) : a.type,
        run: () => {
          b.document?.id === n.id && wb(a.id);
        }
      });
  const o = Is(), r = o?.type === "text" && it(o);
  for (const s of lo.families)
    e.push({
      id: `font-${s}`,
      group: f(r ? "commands.font" : "commands.browseFont"),
      label: s,
      icon: "ph-text-aa",
      run: () => {
        r && o === Is() && it(o) ? o.fontFamily !== s && me("change font", { op: "update", id: o.id, fontFamily: s }) : Ee("fonts", async () => {
          await Uo();
          const a = document.querySelector(`#font-list [data-family="${CSS.escape(s)}"]`);
          a && (a.tabIndex = -1, a.focus());
        });
      }
    });
  Dt.close(), Xn(!1), yr.open(e);
}
Z("command-palette").addEventListener("click", hb);
window.addEventListener("keydown", (e) => {
  if (yr.isOpen() || jn.busy() || e.isComposing || e.defaultPrevented) return;
  if (Gn.active) {
    e.preventDefault(), e.key === "Escape" && Gn.cancel();
    return;
  }
  if (b.drag) {
    Bv(e) || e.preventDefault();
    return;
  }
  const t = (u) => xu(u, e).length > 0, n = e.target instanceof Element && e.target.closest(pb);
  if (!n && !dt.isOpen() && !b.editingText && !b.drag && !Nt && (t("commands") || t("shortcuts") && !hi(e.target))) {
    e.preventDefault(), t("commands") ? hb() : yr.shortcuts();
    return;
  }
  if (!b.project && e.key !== "Escape" || n && !dt.isOpen() && !Dt.isOpen()) return;
  if (e.key === "Escape" && Nt) {
    e.preventDefault(), jo();
    return;
  }
  const o = xu("panels.toggle", e);
  if (o.includes("global")) {
    e.preventDefault(), So(!wr());
    return;
  }
  const r = (t("undo") || t("redo")) && e.target instanceof Element && e.target.matches("[data-untouched]");
  if (hi(e.target) && !r) return;
  if (o.includes("canvas") && e.target === S.canvas && !S.canvas.hidden && !b.editingText && !dt.isOpen() && !Dt.isOpen() && !S.templatesPanel.classList.contains("open") && !(document.activeElement instanceof Element && document.activeElement.closest("[data-resize-handle], .rotation-handle"))) {
    e.preventDefault(), So(!wr());
    return;
  }
  if (e.target instanceof Element && e.target.closest("button[data-text-align]") && (e.key === "Enter" || e.code === "Space")) return;
  if (e.code === "Space") {
    if (!aN(e.target)) return;
    Ur = !0, S.stageViewport.classList.add("pan-ready"), e.preventDefault();
    return;
  }
  if (t("rulers")) {
    if (S.canvas.hidden) return;
    e.preventDefault(), wi("rulers");
    return;
  }
  if (t("undo") || t("redo")) {
    e.preventDefault(), (e.shiftKey ? S.redo : S.undo).click();
    return;
  }
  if (t("copy")) {
    e.preventDefault(), fi();
    return;
  }
  if (t("cut")) {
    e.preventDefault(), Zt().every(it) && fi() && Os("cut layers");
    return;
  }
  if (t("paste")) {
    e.preventDefault(), eb();
    return;
  }
  if (t("duplicate")) {
    e.preventDefault();
    const u = Zt();
    u.length && u.every(it) && Bt("duplicate", u.map((p) => ({ op: "duplicate", id: p.id })));
    return;
  }
  if (t("group") || t("ungroup")) {
    e.preventDefault();
    const u = Zt();
    if (e.shiftKey) {
      const p = u.length === 1 && u[0]?.type === "group" ? u[0] : null;
      p && me("ungroup", { op: "ungroup", id: p.id });
    } else u.length > 1 && u.every(it) && me("group", { op: "group", ids: u.map((p) => p.id) });
    return;
  }
  if (t("context")) {
    e.preventDefault();
    const u = S.canvas.getBoundingClientRect();
    zs(u.left + u.width / 2, u.top + u.height / 2);
    return;
  }
  if (e.key === "Escape") {
    if (Dt.isOpen()) {
      Dt.close(), S.canvas.focus();
      return;
    }
    if (dt.isOpen()) {
      dt.close();
      return;
    }
    if (!S.addPanel.classList.contains("collapsed") && !wr()) {
      e.preventDefault(), GE();
      return;
    }
    b.selection = [], Dt.close(), Xn(!1), Rt(), ft(), ut();
    return;
  }
  const s = Is(), a = Zt();
  if (t("edit") && s?.type === "text" && it(s)) {
    e.preventDefault(), Hr(s);
    return;
  }
  if (a.length === 0 || a.some((u) => !it(u))) return;
  if (t("delete")) {
    e.preventDefault(), Os();
    return;
  }
  const c = e.shiftKey ? 10 : 1, d = {
    ArrowLeft: [-c, 0],
    ArrowRight: [c, 0],
    ArrowUp: [0, -c],
    ArrowDown: [0, c]
  }[e.key];
  d && (t("nudge") || t("nudgeLarge")) && (e.preventDefault(), Bt("nudge selection", Uv(a.map((u) => u.id)).map((u) => ({
    op: "move",
    id: u,
    dx: d[0],
    dy: d[1]
  }))));
});
function Sr() {
  qt(), So(!1, !1), Wl(null), S.canvas.hidden = !0, S.canvasControlsRoot.hidden = !0, S.canvasHints.hidden = !0, Gv(), DE(), sb(), _s === "add-fonts-section" && En(), Kn.setOpen(!1), S.canvasEmpty.hidden = !1, mn.show(), uc(), S.undo.disabled = !0, S.redo.disabled = !0, S.version.textContent = "–", Rt(), ft(), ut();
}
function cu() {
  return de.size < Ir ? !0 : (be(f("home.tabLimit", { max: Ir }), "error"), !1);
}
async function mb(e) {
  try {
    return await hc(e), !0;
  } catch (t) {
    const n = t instanceof Ge ? Xr(t) : String(t);
    return be(f("home.createdClosed", { id: e, error: n }), "error"), mn.refresh(), !1;
  }
}
async function gb(e, t) {
  try {
    await Promise.all([bs.pause(e), _o.pause(e), Gl(e), Pv()]);
    const n = await t();
    return bs.forget(e), _o.forget(e), mn.forget(e), aa.delete(e), n;
  } catch (n) {
    throw Kl(e), bs.resume(e), _o.resume(e), n;
  }
}
function vb(e, t) {
  Js("projects.renameTitle", "common.name", "projects.rename", (n) => {
    Ee("rename project", async () => {
      const o = await gb(e, () => gx(e, n));
      be(f("projects.renamed", { oldName: t ?? e, newName: n }));
      const r = de.find(e);
      r && de.rename(e, o.project) && (r.record.state.project = o.project, aE(e, o.project), Wd(e), ki(e, null), Vt === e && (Vt = o.project), Kl(o.project), qn()), await hc(), r && de.active === r && (Co.setCurrentProject(o.project), await He()), on();
    });
  });
}
function lu(e, t) {
  Js("projects.duplicateTitle", "common.name", "projects.duplicate", (n) => {
    Ee("copy project", async () => {
      if (!cu()) return;
      const o = await lx(e, n);
      await mb(o.id) && be(f("projects.duplicated", { name: t ?? e, newName: o.id }));
    });
  });
}
function bb(e, t) {
  const n = t && t !== e ? `${t} (${e})` : e, o = f("projects.deleteConfirm", { name: n });
  window.confirm(o) && Ee("delete project", async () => {
    await gb(e, () => wx(e)), await WE(e), be(f("projects.deleted", { name: n })), await hc();
  });
}
S.renameProject.addEventListener("click", () => {
  const e = b.project;
  e && (dt.isOpen() && dt.close(), vb(e, b.document?.name ?? null));
});
S.duplicateProject.addEventListener("click", () => {
  const e = b.project;
  e && (dt.isOpen() && dt.close(), lu(e, b.document?.name ?? null));
});
S.deleteProject.addEventListener("click", () => {
  const e = b.project;
  e && (dt.isOpen() && dt.close(), bb(e, b.document?.name ?? null));
});
function mi(e = ao + 1) {
  return ji("", e, { sort: "modified" });
}
async function yb() {
  try {
    Co.setPageSets(await Wy());
  } catch (e) {
    console.error("could not read the page sets", e);
  }
}
async function hc(e, t = !1) {
  e && (S.search.value = "");
  const n = S.search.value.trim(), o = await (n ? ji(n) : mi());
  du(o.projects, n, o.unreadable), t || (yb(), e ? await ca(e) : await mn.refresh(n ? void 0 : o));
}
function du(e, t, n = []) {
  jb = Fd({ projects: [...e], unreadable: [...n] }), t || (tb = e);
  for (const o of e) o.name && aa.set(o.id, o.name);
  Co.setProjects(e, t, b.project, n);
}
let gi = [], $n = [], la = !1, Ba = 0, Va = !1;
function xb(e, t) {
  if (e.name) return e.name;
  const n = Hl(e), o = n === "rect" ? "shapes.rectangle" : n === "ellipse" ? "shapes.ellipse" : n === "path" ? "shapes.path" : n === "line" ? "shapes.line" : e.type === "text" ? "toolbar.textButton" : "editor.layerGeneric";
  return `${f(o)} ${ge(t + 1)}`;
}
function sp(e) {
  const t = /* @__PURE__ */ new Map();
  for (const [n, { layer: o }] of Be(Ie(e)).entries())
    t.set(o.id, xb(o, n));
  return t;
}
function er() {
  const e = b.document, t = /* @__PURE__ */ new Map();
  function n(o) {
    const r = de.find(o.project)?.record.state.document;
    if (!(!r || r.id !== o.documentId))
      return t.has(r) || t.set(r, sp(r)), t.get(r);
  }
  Oy({
    agents: gi,
    polling: la,
    workspace: vS($n, aa, e ? void 0 : n),
    project: e && b.project ? bS($n, b.project, e.id, fn, sp(e)) : []
  });
}
function Dl(e) {
  gi = e, Jc(e.length);
}
async function ap(e) {
  return b.project !== e.project && await ca(e.project), b.project !== e.project ? !1 : !b.document || b.document.id !== e.documentId ? (be(f("activity.layerMissing"), "error"), !1) : !0;
}
function wb(e) {
  const t = b.document && dx(b.document, e);
  if (!t) {
    be(f("activity.layerMissing"), "error");
    return;
  }
  b.selection = [e], ft(), ut(), Rt(), en() && Pn(!1), Cn();
  const n = oa(), o = ta();
  b.pan = {
    x: (S.stageViewport.clientWidth + o.left - o.right) / 2 - (t.x + t.width / 2) * n,
    y: (S.stageViewport.clientHeight + o.top - o.bottom) / 2 - (t.y + t.height / 2) * n
  }, nu(b.pan), Yn(), S.canvas.focus({ preventScroll: !0 });
}
yy({
  open() {
    if (!b.project) {
      ux();
      return;
    }
    en() && En(), Pn(!0), No("activity"), document.getElementById("activity-tab")?.focus();
  },
  focus(e) {
    Ee("focus layer", async () => {
      !e.canFocus || !e.layerId || !await ap(e) || wb(e.layerId);
    });
  },
  undo(e) {
    Ee("undo agent step", async () => {
      if (!(!e.canUndo || !await ap(e))) {
        try {
          const t = await Bp(e.project, {
            agentTransaction: e.transaction,
            expectedVersion: e.version
          });
          be(f("status.undoDone", { version: t.version }));
        } catch (t) {
          if (t instanceof Ge && (t.code === "agentStepChanged" || t.code === "versionConflict")) {
            await He(), uu(), be(f("activity.agentStepChanged"), "error");
            return;
          }
          throw t;
        }
        await He();
      }
    });
  }
});
async function uu() {
  const e = ++Ba, t = $n, n = gi;
  try {
    const o = await fx();
    if (e !== Ba || o.type !== "snapshot") return;
    n === gi && Dl(o.agents);
    const r = $n;
    $n = gS(o.activity, t, r);
    for (const { id: s, record: a } of de.all) {
      const c = $n.find((l) => l.project === s && l.documentId === a.state.document?.id);
      c && !r.some((l) => l.transaction === c.transaction && l.project === s) && Dn(!1, { project: s, documentId: c.documentId, edit: c });
    }
    er();
  } catch {
    e === Ba && la && Sb();
  }
}
function iN(e) {
  switch (e.type) {
    case "agents":
      Dl(e.agents), vx(e.agents);
      return;
    case "snapshot":
      Ba++, Dl(e.agents), $n = e.activity.slice().reverse(), Dn(Va), Va && ys(), Va = !0;
      break;
    case "project": {
      const t = e.activity;
      $n = mS($n, t);
      const n = b.project === t.project && go();
      if (Dn(!1, { project: t.project, documentId: t.documentId, edit: t }), t.project === b.project && b.document && t.documentId !== b.document.id && ys(), n) return;
      break;
    }
    case "assets":
      Dn(!1, e);
      break;
    case "workspace":
      ys(), uu(), Dn(!0);
      return;
  }
  er();
}
let jb = "", ip = !0;
async function Sb() {
  if (ip)
    try {
      const { count: e } = await px();
      (!Va || la) && Jc(e);
    } catch (e) {
      e instanceof Ge && e.code.startsWith("http4") && (ip = !1, Jc(null));
    }
}
let Ct = null;
function cN(e) {
  return e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || e instanceof HTMLElement && e.isContentEditable;
}
document.addEventListener("input", (e) => {
  e.target === S.search || e.target instanceof Node && S.canvasEmpty.contains(e.target) || cN(e.target) && (Ct = e.target);
}, !0);
document.addEventListener("change", (e) => {
  e.target === Ct && (Ct = null);
}, !0);
document.addEventListener("focusout", (e) => {
  e.target === Ct && (Ct = null);
}, !0);
function lN() {
  return Ct instanceof Node && !Ct.isConnected && (Ct = null), Ct instanceof HTMLInputElement && Ct.type === "number" && Ft?.form.contains(Ct) || Ct instanceof Element && Ct.closest("#guides-panel") ? !1 : Ct !== null;
}
function kb() {
  return document.visibilityState === "visible" && !jn.busy() && !yr.isOpen() && !document.querySelector("[data-scrubbing]") && !b.drag && !Nt && !yt && !b.editingText && !lN() && Ms() && !document.body.classList.contains("stopped");
}
function go() {
  return !ev && kb();
}
const Ot = /* @__PURE__ */ new Map();
let da = !1, Ol = 0, zl, Fl = !1, cs = 0;
function Dn(e, t) {
  if (Ms()) {
    if (e)
      for (const { id: n, record: o } of de.all) {
        const r = o.state.document;
        r && !Ot.has(n) && Ot.set(n, { project: n, documentId: r.id });
      }
    t && de.has(t.project) && Ot.set(t.project, t), (!t || t.project !== b.project) && (da = !0, Ol++), mc();
  }
}
function mc(e = 0) {
  Fl || document.visibilityState !== "visible" || !Ms() || !da && !Ot.size || (window.clearTimeout(zl), !e && go() ? fN() : zl = window.setTimeout(() => mc(), e || 100));
}
document.addEventListener("visibilitychange", () => {
  !b.project && document.visibilityState === "visible" ? Dn(!1) : mc(), b.project && document.visibilityState === "visible" && ys();
});
async function dN(e) {
  const { project: t, documentId: n, edit: o } = e, r = de.find(t), s = r?.record.state.document;
  if (!r || !s || n !== s.id) return;
  const a = r === de.active, c = a ? fn : r.record.historySnapshot;
  if (o && o.transaction === c?.entries.at(-1)?.transaction && o.version === Re(s)) return;
  const l = await Tt.outcome(a ? "follow" : "follow tab", async () => {
    const d = await Bs(t, Xe({ project: t, document: n }));
    if (de.find(t) !== r || d.id !== n) return;
    if (!kb() || Tt.size) {
      Ot.get(t) === e && Ot.set(t, { ...e });
      return;
    }
    const u = Re(s) === Re(d) && JSON.stringify(s) === JSON.stringify(d);
    if (u && Mp(s, Lo(d)), r === de.active)
      u ? Cv() : eo(d), o?.actor.kind === "agent" && o.version === Re(d) && Ey([...o.created, ...o.changed], o.actor.detail ?? null, u ? s : d);
    else {
      if (u) return;
      const p = r.record;
      p.state.document = d, p.thumbnailRevision++;
      const h = new Set(Be(Ie(d)).map(({ layer: v }) => v.id));
      p.state.selection = p.state.selection.filter((v) => h.has(v)), p.historySnapshot = null, de.markChanged(t), b.project || er(), on();
    }
  }, { background: !0 });
  if (l.status === "refused") {
    const d = l.error;
    if (d instanceof Ge && d.code === "noSuchProject") {
      da = !0;
      return;
    }
    if (d instanceof Ge && d.code === "noSuchPage") {
      r === de.active && Jr(t);
      return;
    }
    throw d;
  }
}
async function uN() {
  const e = Ol, t = S.search.value.trim(), n = await mi();
  if (!go()) return;
  if (mn.refresh(n, !0), !S.projectMenu.parentElement.hasAttribute("data-open")) {
    const s = t ? await ji(t) : n;
    if (!go() || t !== S.search.value.trim()) return;
    Fd(s) !== jb && du(s.projects, t, s.unreadable);
  }
  let o = n.projects, r = ao + 1;
  for (; o.length === r && de.all.some((s) => !o.some((a) => a.id === s.id)); )
    if (r *= 2, o = (await mi(r)).projects, !go()) return;
  for (const { id: s, record: a } of de.all) {
    const c = a.state.document, l = o.find((d) => d.id === s);
    c && l && l.documentId === c.id && l.version !== Re(c) && !Ot.has(s) && Ot.set(s, { project: s, documentId: c.id });
  }
  e === Ol && (da = !1);
}
async function fN() {
  Fl = !0;
  try {
    const e = b.project && Ot.get(b.project), t = [...Ot.values()];
    e && t.sort((n, o) => +(o === e) - +(n === e));
    for (const n of t) {
      if (!go()) break;
      Ot.get(n.project) === n && (await dN(n), Ot.get(n.project) === n && go() && Ot.delete(n.project));
    }
    da && go() && await uN(), cs = 0;
  } catch {
    cs = Math.min(5e3, cs ? cs * 2 : 300);
  } finally {
    Fl = !1, mc(cs);
  }
}
const pN = yS({
  receive: iN,
  polling(e) {
    la = e, er(), ys();
  },
  poll() {
    document.visibilityState === "visible" && (uu(), Dn(!1), b.project && ot.get(b.project) && Jr(b.project));
  }
});
S.shutdown.addEventListener("click", () => {
  window.confirm(f("projects.stopConfirm")) && Ee("stop", async () => {
    await hx(), pN(), window.clearTimeout(zl), S.shutdown.disabled = !0, document.body.classList.add("stopped"), be(f("app.stopped"));
  });
});
Ee("start", async () => {
  const [e, t] = await Promise.all([B1, _1]), n = Od(t).projects.length === 0 ? requestAnimationFrame(() => mn.showLoading()) : null, o = await F1;
  n !== null && cancelAnimationFrame(n), S.shutdown.hidden = !e.canShutdown, Or = vk(e.version), Z("setting-version").textContent = e.version, Z("setting-executable").textContent = e.executable ?? "—";
  const r = yb();
  Sb(), dv();
  const s = "error" in o ? null : o;
  s && du(s.projects, "", s.unreadable);
  const a = await tC();
  if (await KE(s ? new Set(s.projects.map((c) => c.id)) : null, t, a?.view), a?.view.home && de.active && await ab(), de.active || (on(), uc(), "error" in o ? mn.showError(o.error) : mn.show(o)), await Promise.all([r, Z1]), a) {
    const c = a.canvasDropped ? ` ${f("updates.canvasDropped")}` : "";
    a.view.tabs.some((l) => de.find(l.id)?.record.state.document?.id !== l.document) ? be(`${f("updates.partial")}${c}`, "error") : (Ag(), be(
      `${f(a.rolledBack ? "updates.restored" : "updates.completed", { version: e.version })}${c}`,
      a.rolledBack ? "error" : "info"
    ));
  } else be(f("status.ready", { version: e.version }));
});
