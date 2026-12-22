import { m as Op, n as ic, c as Zn, u as ot, a as Pi, b as zp, d as iy, O as Ja, g as Yo, F as ly, e as cy, f as Fp, A as _p, P as Ft, i as dy, h as Ti, j as ad, C as Bp, k as Vp, l as Hp, R as Up, o as qp, s as Wp, p as uy, q as fy, r as py, t as hy, v as my, w as gy, x as vy, y as by, z as yy, B as xy, D as Fu, E as wy, G as Ml, H as jy, I as Sy, J as ky, K as _u, L as Bu, M as Cy, N as Za, Q as Ie, S as Ey, T as Te, U as Qa, V as Ny, W as _o, X as Kp, Y as Py, Z as ei, _ as Ri, $ as lc, a0 as Ty, a1 as Gp, a2 as Ry, a3 as Vu, a4 as My, a5 as Iy, a6 as Ay, a7 as Yp, a8 as Aa, a9 as un, aa as Ly, ab as $y, ac as Xp, ad as Dy, ae as id, af as Oy, ag as zy, ah as Fy, ai as _y, aj as By, ak as Jp, al as Xo, am as ld, an as Vy, ao as Mi, ap as cd, aq as Hy, ar as Zp, as as ys, at as Hu, au as Uu, av as Qp, aw as Fe, ax as Re, ay as Cs, az as ti, aA as Uy, aB as qy, aC as qu, aD as Wy, aE as dd, aF as Ky, aG as eh, aH as xs, aI as cc, aJ as Ii, aK as ni, aL as Ln, aM as Gy, aN as ps, aO as Kr, aP as th, aQ as Yy, aR as Xy, aS as Wu, aT as Ku, aU as Jy, aV as Zy, aW as Qy, aX as nh, aY as Bo, aZ as oh, a_ as ex, a$ as Ai, b0 as Gu, b1 as tx, b2 as nx, b3 as ox, b4 as rx, b5 as Yu, b6 as sx, b7 as Jo, b8 as Vt, b9 as ax, ba as rh, bb as sh, bc as Ws, bd as ah, be as ix, bf as ih, bg as Li, bh as lx, bi as cx, bj as lh, bk as dx, bl as ud, bm as ux, bn as Zo, bo as fd, bp as fx, bq as px, br as hx, bs as mx, bt as ch, bu as pd, bv as gx, bw as vx, bx, by as hd, bz as yx, bA as xx, bB as wx, bC as dh, bD as jx, bE as Sx, bF as uh, bG as kx, bH as Cx, bI as md, bJ as fh, bK as gd, bL as Ex, bM as Ks, bN as Nx, bO as ph, bP as hh, bQ as Px, bR as Tx, bS as vd, bT as $i, bU as Rx, bV as Mx, bW as mh, bX as Ix, bY as Ax, bZ as Lx, b_ as Xu, b$ as Ju, c0 as $x, c1 as gh, c2 as Dx, c3 as Ox, c4 as zx, c5 as Fx, c6 as _x, c7 as Bx, c8 as Vx, c9 as Hx, ca as Ux, cb as qx, cc as Wx, cd as Kx, ce as vh, cf as Gx, cg as Yx, ch as Xx, ci as dc, cj as Jx, ck as Zx, cl as Qx, cm as ew, cn as tw, co as nw } from "./chunk-main.js";
import { K as oi, r as m, M as ow, z as Di, p as Tr, t as _n, N as rw, O as sw, f as ye, u as ie, C as bh, F as Qo, Q as bd, j as i, B as ae, a as _e, c as We, x as Xe, b as on, S as Ot, E as aw, i as Kn, V as Oi, D as ri, P as Xt, v as yh, W as xh, X as iw, Y as lw, Z as cw, _ as yd, $ as xd, U as En, a0 as ko, d as xt, w as Tt, g as mt, k as Je, I as Qt, a1 as si, l as dw, H as zi, a2 as Gr, h as wh, a3 as uw, e as Fi, A as mn, R as hr, a4 as Zu, a5 as La, L as jh, m as Ue, n as Ae, T as X, o as re, G as je, a6 as fw, J as wd } from "./chunk-mantine-root.js";
import { u as pw, I as Wt, T as Qu, S as pe } from "./chunk-Title.js";
import { t as u, formatCount as Ke, formatNumber as ve, getLocale as bo, readNumber as Sh, numberText as hw, setLocale as mw } from "./i18n.js";
function ai(e, t) {
  return (n) => {
    if (typeof n != "string" || n.trim().length === 0) throw new Error(t);
    return `${e}-${n}`;
  };
}
function gw(e, t) {
  return e in t ? oi(t[e]) : oi(e);
}
function vw(e, t) {
  const n = e.map((o) => ({
    value: o,
    px: gw(o, t)
  }));
  return n.sort((o, r) => o.px - r.px), n;
}
function xr(e) {
  return typeof e == "object" && e !== null ? "base" in e ? e.base : void 0 : e;
}
function po(e, t, n) {
  return t === void 0 && n === void 0 ? e : t !== void 0 && n === void 0 ? Math.max(e, t) : Math.min(t === void 0 && n !== void 0 ? e : Math.max(e, t), n);
}
function bw(e, t) {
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
function vr(e) {
  const t = m.useRef(e);
  return m.useEffect(() => {
    t.current = e;
  }), m.useMemo(() => ((...n) => t.current?.(...n)), []);
}
function _i(e, t) {
  const { delay: n, flushOnUnmount: o, leading: r, maxWait: s } = typeof t == "number" ? {
    delay: t,
    flushOnUnmount: !1,
    leading: !1,
    maxWait: void 0
  } : t, a = vr(e), l = m.useRef(0), c = m.useRef(0), d = m.useRef(null), f = m.useMemo(() => {
    const p = Object.assign((...h) => {
      window.clearTimeout(l.current), d.current = h;
      const v = p._isFirstCall;
      p._isFirstCall = !1;
      function g() {
        window.clearTimeout(l.current), window.clearTimeout(c.current), l.current = 0, c.current = 0, p._isFirstCall = !0, p._hasPendingCallback = !1;
      }
      function y() {
        s !== void 0 && c.current === 0 && (c.current = window.setTimeout(() => {
          if (l.current !== 0) {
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
          l.current !== 0 && (g(), a(...h));
        }, k = () => {
          g();
        };
        p.flush = j, p.cancel = k, l.current = window.setTimeout(C, n), y();
        return;
      }
      if (r && !v) {
        p._hasPendingCallback = !0;
        const C = () => {
          l.current !== 0 && (g(), a(...h));
        }, j = () => {
          g();
        };
        p.flush = C, p.cancel = j;
        const k = () => {
          g();
        };
        l.current = window.setTimeout(k, n), y();
        return;
      }
      p._hasPendingCallback = !0;
      const w = () => {
        l.current !== 0 && (g(), a(...h));
      }, x = () => {
        g();
      };
      p.flush = w, p.cancel = x, l.current = window.setTimeout(w, n), y();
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
function yw(e, t) {
  return ow("(prefers-color-scheme: dark)", e === "dark", t) ? "dark" : "light";
}
const xw = (e) => (e + 1) % 1e6;
function ww() {
  const [, e] = m.useReducer(xw, 0);
  return e;
}
function jw(e, t, n) {
  const o = m.useEffectEvent(t);
  m.useEffect(() => (window.addEventListener(e, o, n), () => window.removeEventListener(e, o, n)), [e]);
}
function kh(e) {
  return {
    x: po(e.x, 0, 1),
    y: po(e.y, 0, 1)
  };
}
function Ch(e, t, n = "ltr") {
  const o = m.useRef(!1), r = m.useRef(!1), s = m.useRef(0), a = m.useRef(null), [l, c] = m.useState(!1);
  return m.useEffect(() => (o.current = !0, () => {
    a.current?.();
  }), []), {
    ref: m.useCallback((d) => {
      const f = ({ x: j, y: k }) => {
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
        document.addEventListener("mousemove", w), document.addEventListener("mouseup", g), document.addEventListener("touchmove", C, { passive: !1 }), document.addEventListener("touchend", g);
      }, h = () => {
        document.removeEventListener("mousemove", w), document.removeEventListener("mouseup", g), document.removeEventListener("touchmove", C), document.removeEventListener("touchend", g);
      }, v = () => {
        !r.current && o.current && (r.current = !0, typeof t?.onScrubStart == "function" && t.onScrubStart(), c(!0), p());
      }, g = () => {
        r.current && o.current && (r.current = !1, c(!1), h(), setTimeout(() => {
          typeof t?.onScrubEnd == "function" && t.onScrubEnd();
        }, 0));
      }, y = (j) => {
        v(), j.preventDefault(), w(j);
      }, w = (j) => f({
        x: j.clientX,
        y: j.clientY
      }), x = (j) => {
        j.cancelable && j.preventDefault(), v(), C(j);
      }, C = (j) => {
        j.cancelable && j.preventDefault(), f({
          x: j.changedTouches[0].clientX,
          y: j.changedTouches[0].clientY
        });
      };
      return d?.addEventListener("mousedown", y), d?.addEventListener("touchstart", x, { passive: !1 }), a.current = () => {
        h(), cancelAnimationFrame(s.current);
      }, () => {
        d && (d.removeEventListener("mousedown", y), d.removeEventListener("touchstart", x));
      };
    }, [n, e]),
    active: l
  };
}
function Sw(e, t) {
  if (!e || !t) return !1;
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n += 1) if (!bw(e[n], t[n])) return !1;
  return !0;
}
function kw(e) {
  const t = m.useRef([]), n = m.useRef(0);
  return Sw(t.current, e) || (t.current = e, n.current += 1), [n.current];
}
function ef(e, t) {
  m.useEffect(e, kw(t));
}
function Cw(e, t, n = { autoInvoke: !1 }) {
  const o = m.useRef(null), r = vr(e), s = m.useCallback((...l) => {
    o.current || (o.current = window.setTimeout(() => {
      r(...l), o.current = null;
    }, t));
  }, [t]), a = m.useCallback(() => {
    o.current && (window.clearTimeout(o.current), o.current = null);
  }, []);
  return m.useEffect(() => (n.autoInvoke && s(), a), [a, s]), {
    start: s,
    clear: a
  };
}
function Ew(e) {
  const t = m.useRef(void 0);
  return m.useEffect(() => {
    t.current = e;
  }, [e]), t.current;
}
function Nw() {
  const [e, t] = m.useState(!1);
  return Di(() => {
    t(typeof window < "u" && !Pw() && "EyeDropper" in window);
  }, []), {
    supported: e,
    open: m.useCallback((n = {}) => e ? new window.EyeDropper().open(n) : Promise.resolve(void 0), [e])
  };
}
function Pw() {
  return navigator.userAgent.includes("OPR");
}
function Tw(e, t, n) {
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
function Rw() {
  const [e, t] = m.useState(!1);
  return m.useEffect(() => t(!0), []), e;
}
function Mw(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function Il(e) {
  return e.current ? e.current.scrollHeight : "auto";
}
function ii(e) {
  return typeof e == "number" && e > 0;
}
function Iw({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    height: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, l = m.useEffectEvent(() => o?.()), c = m.useEffectEvent(() => n?.()), d = m.useRef(null), [f, p] = m.useState(r ? {} : a), [h, v] = m.useState(r ? "entered" : "exited"), g = (j) => {
    _n.flushSync(() => p(j));
  }, y = (j) => {
    g((k) => ({
      ...k,
      ...j
    }));
  }, w = (j) => {
    const k = e ?? Mw(j);
    return { transition: `height ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, x = m.useRef(0);
  Tr(() => {
    x.current += 1;
    const j = x.current, k = () => x.current === j;
    e !== 0 && l(), r ? window.requestAnimationFrame(() => {
      !k() || !d.current || (_n.flushSync(() => v("entering")), y({
        willChange: "height",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !d.current) return;
        const N = Il(d);
        if (!ii(N)) {
          g({}), v("entered"), c();
          return;
        }
        y({
          ...w(N),
          height: N
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!k() || !d.current) return;
      _n.flushSync(() => v("exiting"));
      const N = Il(d);
      if (!ii(N)) {
        g(a), v("exited"), c();
        return;
      }
      y({
        ...w(N),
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
        const k = Il(d);
        k === f.height ? g({}) : y({ height: k }), v("entered"), c();
      } else f.height === 0 && (g(a), v("exited"), c());
  };
  return {
    state: h,
    getCollapseProps: (j) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: Op(d, j?.ref),
      onTransitionEnd: C,
      style: {
        boxSizing: "border-box",
        ...j?.style,
        ...f
      }
    })
  };
}
function Aw(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function Al(e) {
  return e.current ? e.current.scrollWidth : "auto";
}
function Lw({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    width: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, l = m.useEffectEvent(() => o?.()), c = m.useEffectEvent(() => n?.()), d = m.useRef(null), [f, p] = m.useState(r ? {} : a), [h, v] = m.useState(r ? "entered" : "exited"), g = (j) => {
    _n.flushSync(() => p(j));
  }, y = (j) => {
    g((k) => ({
      ...k,
      ...j
    }));
  }, w = (j) => {
    const k = e ?? Aw(j);
    return { transition: `width ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, x = m.useRef(0);
  Tr(() => {
    x.current += 1;
    const j = x.current, k = () => x.current === j;
    e !== 0 && l(), r ? window.requestAnimationFrame(() => {
      !k() || !d.current || (_n.flushSync(() => v("entering")), y({
        willChange: "width",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !d.current) return;
        const N = Al(d);
        if (!ii(N)) {
          g({}), v("entered"), c();
          return;
        }
        y({
          ...w(N),
          width: N
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!k() || !d.current) return;
      _n.flushSync(() => v("exiting"));
      const N = Al(d);
      if (!ii(N)) {
        g(a), v("exited"), c();
        return;
      }
      y({
        ...w(N),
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
        const k = Al(d);
        k === f.width ? g({}) : y({ width: k }), v("entered"), c();
      } else f.width === 0 && (g(a), v("exited"), c());
  };
  return {
    state: h,
    getCollapseProps: (j) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: Op(d, j?.ref),
      onTransitionEnd: C,
      style: {
        boxSizing: "border-box",
        ...j?.style,
        ...f
      }
    })
  };
}
function Eh() {
  return typeof process < "u" && process.env, "development";
}
function Nh(e) {
  const t = /* @__PURE__ */ new Map();
  return (...n) => {
    const o = JSON.stringify(n);
    if (t.has(o)) return t.get(o);
    const r = e(...n);
    return t.set(o, r), r;
  };
}
function $w(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
function $a(e, t = document) {
  const n = t.querySelector(e);
  if (n) return n;
  const o = t.querySelectorAll("*");
  for (let r = 0; r < o.length; r += 1) {
    const s = o[r];
    if (s.shadowRoot) {
      const a = $a(e, s.shadowRoot);
      if (a) return a;
    }
  }
  return null;
}
function $n(e, t = document) {
  const n = [], o = t.querySelectorAll(e);
  n.push(...Array.from(o));
  const r = t.querySelectorAll("*");
  for (let s = 0; s < r.length; s += 1) {
    const a = r[s];
    if (a.shadowRoot) {
      const l = $n(e, a.shadowRoot);
      n.push(...l);
    }
  }
  return n;
}
function wn(e) {
  if (!e) return document;
  const t = e.getRootNode();
  return t instanceof ShadowRoot || t instanceof Document ? t : document;
}
function Gs(e, t) {
  return typeof e == "boolean" ? e : t.autoContrast;
}
function tf(e) {
  const t = document.createElement("style");
  return t.setAttribute("data-mantine-styles", "inline"), t.innerHTML = "*, *::before, *::after {transition: none !important;}", t.setAttribute("data-mantine-disable-transition", "true"), e && t.setAttribute("nonce", e), document.head.appendChild(t), () => document.querySelectorAll("[data-mantine-disable-transition]").forEach((o) => o.remove());
}
function Dw({ keepTransitions: e } = {}) {
  const t = m.useRef(ic), n = m.useRef(-1), o = m.use(rw), r = sw(), s = m.useRef(r?.());
  if (!o) throw new Error("[@mantine/core] MantineProvider was not found in tree");
  const a = (p) => {
    o.setColorScheme(p), t.current = e ? () => {
    } : tf(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, l = () => {
    o.clearColorScheme(), t.current = e ? () => {
    } : tf(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, c = yw("light", { getInitialValueInEffect: !1 }), d = o.colorScheme === "auto" ? c : o.colorScheme, f = m.useCallback(() => a(d === "light" ? "dark" : "light"), [a, d]);
  return m.useEffect(() => () => {
    t.current?.(), window.clearTimeout(n.current);
  }, []), {
    colorScheme: o.colorScheme,
    setColorScheme: a,
    clearColorScheme: l,
    toggleColorScheme: f
  };
}
function li(e, t) {
  return Array.isArray(e) ? [...e].reduce((n, o) => ({
    ...n,
    ...li(o, t)
  }), {}) : typeof e == "function" ? e(t) : e ?? {};
}
const Ow = {
  transitionDuration: 200,
  transitionTimingFunction: "ease",
  animateOpacity: !0,
  orientation: "vertical",
  keepMounted: !0,
  keepMountedMode: "activity"
}, Ph = ye((e) => {
  const { children: t, expanded: n, transitionDuration: o, transitionTimingFunction: r, style: s, onTransitionEnd: a, onTransitionStart: l, animateOpacity: c, keepMounted: d, keepMountedMode: f, ref: p, orientation: h, ...v } = ie("Collapse", Ow, e), g = bh(), y = Qo(), w = bd(), x = y.respectReducedMotion && w ? 0 : o, C = (h === "horizontal" ? Lw : Iw)({
    expanded: n,
    transitionDuration: x,
    transitionTimingFunction: r,
    onTransitionEnd: a,
    onTransitionStart: l,
    keepMounted: !1
  });
  if (x === 0)
    return d === !0 && (f === "display-none" || g !== "test") ? f === "display-none" ? /* @__PURE__ */ i.jsx(ae, {
      ...v,
      style: {
        ...li(s, y),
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
        opacity: n || !c ? 1 : 0,
        transition: c ? `opacity ${x}ms ${r}` : "none",
        ...li(s, y),
        ...d && f === "display-none" && j ? { display: "none" } : {}
      },
      ref: p
    }),
    children: k
  });
});
Ph.displayName = "@mantine/core/Collapse";
const [zw, rn] = Zn("ScrollArea.Root component was not found in tree");
function yo(e, t) {
  const n = m.useEffectEvent(t);
  Di(() => {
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
function Fw(e) {
  const { style: t, ...n } = e, o = rn(), [r, s] = m.useState(0), [a, l] = m.useState(0), c = !!(r && a);
  return yo(o.scrollbarX, () => {
    const d = o.scrollbarX?.offsetHeight || 0;
    o.onCornerHeightChange(d), l(d);
  }), yo(o.scrollbarY, () => {
    const d = o.scrollbarY?.offsetWidth || 0;
    o.onCornerWidthChange(d), s(d);
  }), c ? /* @__PURE__ */ i.jsx("div", {
    ...n,
    style: {
      ...t,
      width: r,
      height: a
    }
  }) : null;
}
function _w(e) {
  const t = rn(), n = !!(t.scrollbarX && t.scrollbarY);
  return t.type !== "scroll" && n ? /* @__PURE__ */ i.jsx(Fw, { ...e }) : null;
}
const Bw = {
  scrollHideDelay: 1e3,
  type: "hover"
};
function Th(e) {
  const { type: t, scrollHideDelay: n, scrollbars: o, getStyles: r, ref: s, ...a } = ie("ScrollAreaRoot", Bw, e), [l, c] = m.useState(null), [d, f] = m.useState(null), [p, h] = m.useState(null), [v, g] = m.useState(null), [y, w] = m.useState(null), [x, C] = m.useState(0), [j, k] = m.useState(0), [N, L] = m.useState(!1), [O, T] = m.useState(!1), $ = ot(s, c);
  return /* @__PURE__ */ i.jsx(zw, {
    value: {
      type: t,
      scrollHideDelay: n,
      scrollArea: l,
      viewport: d,
      onViewportChange: f,
      content: p,
      onContentChange: h,
      scrollbarX: v,
      onScrollbarXChange: g,
      scrollbarXEnabled: N,
      onScrollbarXEnabledChange: L,
      scrollbarY: y,
      onScrollbarYChange: w,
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
        "--sa-corner-width": o !== "xy" ? "0px" : `${x}px`,
        "--sa-corner-height": o !== "xy" ? "0px" : `${j}px`
      }
    })
  });
}
Th.displayName = "@mantine/core/ScrollAreaRoot";
function Rh(e, t) {
  const n = e / t;
  return Number.isNaN(n) ? 0 : n;
}
function Bi(e) {
  const t = Rh(e.viewport, e.content), n = e.scrollbar.paddingStart + e.scrollbar.paddingEnd, o = (e.scrollbar.size - n) * t;
  return Math.max(o, 18);
}
function Mh(e, t) {
  return (n) => {
    if (e[0] === e[1] || t[0] === t[1]) return t[0];
    const o = (t[1] - t[0]) / (e[1] - e[0]);
    return t[0] + o * (n - e[0]);
  };
}
function Vw(e, [t, n]) {
  return Math.min(n, Math.max(t, e));
}
function nf(e, t, n = "ltr") {
  const o = Bi(t), r = t.scrollbar.paddingStart + t.scrollbar.paddingEnd, s = t.scrollbar.size - r, a = t.content - t.viewport, l = s - o, c = Vw(e, n === "ltr" ? [0, a] : [a * -1, 0]);
  return Mh([0, a], [0, l])(c);
}
function Hw(e, t, n, o = "ltr") {
  const r = Bi(n), s = r / 2, a = t || s, l = r - a, c = n.scrollbar.paddingStart + a, d = n.scrollbar.size - n.scrollbar.paddingEnd - l, f = n.content - n.viewport, p = o === "ltr" ? [0, f] : [f * -1, 0];
  return Mh([c, d], p)(e);
}
function Ih(e, t) {
  return e > 0 && e < t;
}
function io(e) {
  return e ? parseInt(e, 10) : 0;
}
function Ao(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return (o) => {
    e?.(o), (n === !1 || !o.defaultPrevented) && t?.(o);
  };
}
const [Uw, Ah] = Zn("ScrollAreaScrollbar was not found in tree");
function Lh(e) {
  const { sizes: t, hasThumb: n, onThumbChange: o, onThumbPointerUp: r, onThumbPointerDown: s, onThumbPositionChange: a, onDragScroll: l, onWheelScroll: c, onResize: d, ref: f, ...p } = e, h = rn(), [v, g] = m.useState(null), y = ot(f, g), w = m.useRef(null), x = m.useRef(""), { viewport: C } = h, j = t.content - t.viewport, k = m.useEffectEvent(c), N = vr(a), L = _i(d, 10), O = (T) => {
    if (w.current) {
      const $ = T.clientX - w.current.left, R = T.clientY - w.current.top;
      l({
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
  ]), m.useEffect(N, [t, N]), yo(v, L), yo(h.content, L), /* @__PURE__ */ i.jsx(Uw, {
    value: {
      scrollbar: v,
      hasThumb: n,
      onThumbChange: vr(o),
      onThumbPointerUp: vr(r),
      onThumbPositionChange: N,
      onThumbPointerDown: vr(s)
    },
    children: /* @__PURE__ */ i.jsx("div", {
      ...p,
      ref: y,
      "data-mantine-scrollbar": !0,
      style: {
        position: "absolute",
        ...p.style
      },
      onPointerDown: Ao(e.onPointerDown, (T) => {
        T.preventDefault(), T.button === 0 && (T.target.setPointerCapture(T.pointerId), w.current = v.getBoundingClientRect(), x.current = document.body.style.webkitUserSelect, document.body.style.webkitUserSelect = "none", O(T));
      }),
      onPointerMove: Ao(e.onPointerMove, O),
      onPointerUp: Ao(e.onPointerUp, (T) => {
        const $ = T.target;
        $.hasPointerCapture(T.pointerId) && (T.preventDefault(), $.releasePointerCapture(T.pointerId));
      }),
      onLostPointerCapture: () => {
        document.body.style.webkitUserSelect = x.current, w.current = null;
      }
    })
  });
}
const $h = (e) => {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = rn(), [l, c] = m.useState(), d = m.useRef(null), f = ot(r, d, a.onScrollbarXChange);
  return m.useEffect(() => {
    d.current && c(getComputedStyle(d.current));
  }, [d]), /* @__PURE__ */ i.jsx(Lh, {
    "data-orientation": "horizontal",
    ...s,
    ref: f,
    sizes: t,
    style: {
      ...o,
      "--sa-thumb-width": `${Bi(t)}px`
    },
    onThumbPointerDown: (p) => e.onThumbPointerDown(p.x),
    onDragScroll: (p) => e.onDragScroll(p.x),
    onWheelScroll: (p, h) => {
      if (a.viewport) {
        const v = a.viewport.scrollLeft + p.deltaX;
        e.onWheelScroll(v), Ih(v, h) && p.preventDefault();
      }
    },
    onResize: () => {
      d.current && a.viewport && l && n({
        content: a.viewport.scrollWidth,
        viewport: a.viewport.offsetWidth,
        scrollbar: {
          size: d.current.clientWidth,
          paddingStart: io(l.paddingLeft),
          paddingEnd: io(l.paddingRight)
        }
      });
    }
  });
};
$h.displayName = "@mantine/core/ScrollAreaScrollbarX";
function Dh(e) {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = rn(), [l, c] = m.useState(), d = m.useRef(null), f = ot(r, d, a.onScrollbarYChange);
  return m.useEffect(() => {
    d.current && c(window.getComputedStyle(d.current));
  }, []), /* @__PURE__ */ i.jsx(Lh, {
    ...s,
    "data-orientation": "vertical",
    ref: f,
    sizes: t,
    style: {
      "--sa-thumb-height": `${Bi(t)}px`,
      ...o
    },
    onThumbPointerDown: (p) => e.onThumbPointerDown(p.y),
    onDragScroll: (p) => e.onDragScroll(p.y),
    onWheelScroll: (p, h) => {
      if (a.viewport) {
        const v = a.viewport.scrollTop + p.deltaY;
        e.onWheelScroll(v), Ih(v, h) && p.preventDefault();
      }
    },
    onResize: () => {
      d.current && a.viewport && l && n({
        content: a.viewport.scrollHeight,
        viewport: a.viewport.offsetHeight,
        scrollbar: {
          size: d.current.clientHeight,
          paddingStart: io(l.paddingTop),
          paddingEnd: io(l.paddingBottom)
        }
      });
    }
  });
}
Dh.displayName = "@mantine/core/ScrollAreaScrollbarY";
function Vi(e) {
  const { orientation: t = "vertical", ...n } = e, { dir: o } = Pi(), r = rn(), s = m.useRef(null), a = m.useRef(0), [l, c] = m.useState({
    content: 0,
    viewport: 0,
    scrollbar: {
      size: 0,
      paddingStart: 0,
      paddingEnd: 0
    }
  }), d = Rh(l.viewport, l.content), f = {
    ...n,
    sizes: l,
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
  }, p = (h, v) => Hw(h, a.current, l, v);
  return t === "horizontal" ? /* @__PURE__ */ i.jsx($h, {
    ...f,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const h = r.viewport.scrollLeft, v = nf(h, l, o);
        s.current.style.transform = `translate3d(${v}px, 0, 0)`;
      }
    },
    onWheelScroll: (h) => {
      r.viewport && (r.viewport.scrollLeft = h);
    },
    onDragScroll: (h) => {
      r.viewport && (r.viewport.scrollLeft = p(h, o));
    }
  }) : t === "vertical" ? /* @__PURE__ */ i.jsx(Dh, {
    ...f,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const h = r.viewport.scrollTop, v = nf(h, l);
        l.scrollbar.size === 0 ? s.current.style.setProperty("--thumb-opacity", "0") : s.current.style.setProperty("--thumb-opacity", "1"), s.current.style.transform = `translate3d(0, ${v}px, 0)`;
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
Vi.displayName = "@mantine/core/ScrollAreaScrollbarVisible";
function jd(e) {
  const t = rn(), { forceMount: n, ...o } = e, [r, s] = m.useState(!1), a = e.orientation === "horizontal", l = _i(() => {
    if (t.viewport) {
      const c = t.viewport.offsetWidth < t.viewport.scrollWidth, d = t.viewport.offsetHeight < t.viewport.scrollHeight;
      s(a ? c : d);
    }
  }, 10);
  return yo(t.viewport, l), yo(t.content, l), n || r ? /* @__PURE__ */ i.jsx(Vi, {
    "data-state": r ? "visible" : "hidden",
    ...o
  }) : null;
}
jd.displayName = "@mantine/core/ScrollAreaScrollbarAuto";
function Oh(e) {
  const { forceMount: t, ...n } = e, o = rn(), [r, s] = m.useState(!1);
  return m.useEffect(() => {
    const { scrollArea: a } = o;
    let l = 0;
    if (a) {
      const c = () => {
        window.clearTimeout(l), s(!0);
      }, d = () => {
        l = window.setTimeout(() => s(!1), o.scrollHideDelay);
      };
      return a.addEventListener("pointerenter", c), a.addEventListener("pointerleave", d), () => {
        window.clearTimeout(l), a.removeEventListener("pointerenter", c), a.removeEventListener("pointerleave", d);
      };
    }
  }, [o.scrollArea, o.scrollHideDelay]), t || r ? /* @__PURE__ */ i.jsx(jd, {
    "data-state": r ? "visible" : "hidden",
    ...n
  }) : null;
}
Oh.displayName = "@mantine/core/ScrollAreaScrollbarHover";
function qw(e) {
  const { forceMount: t, ...n } = e, o = rn(), r = e.orientation === "horizontal", [s, a] = m.useState("hidden"), l = _i(() => a("idle"), 100);
  return m.useEffect(() => {
    if (s === "idle") {
      const c = window.setTimeout(() => a("hidden"), o.scrollHideDelay);
      return () => window.clearTimeout(c);
    }
  }, [s, o.scrollHideDelay]), m.useEffect(() => {
    const { viewport: c } = o, d = r ? "scrollLeft" : "scrollTop";
    if (c) {
      let f = c[d];
      const p = () => {
        const h = c[d];
        f !== h && (a("scrolling"), l()), f = h;
      };
      return c.addEventListener("scroll", p), () => c.removeEventListener("scroll", p);
    }
  }, [
    o.viewport,
    r,
    l
  ]), t || s !== "hidden" ? /* @__PURE__ */ i.jsx(Vi, {
    "data-state": s === "hidden" ? "hidden" : "visible",
    ...n,
    onPointerEnter: Ao(e.onPointerEnter, () => a("interacting")),
    onPointerLeave: Ao(e.onPointerLeave, () => a("idle"))
  }) : null;
}
function uc(e) {
  const { forceMount: t, ...n } = e, o = rn(), { onScrollbarXEnabledChange: r, onScrollbarYEnabledChange: s } = o, a = e.orientation === "horizontal";
  return m.useEffect(() => (a ? r(!0) : s(!0), () => {
    a ? r(!1) : s(!1);
  }), [
    a,
    r,
    s
  ]), o.type === "hover" ? /* @__PURE__ */ i.jsx(Oh, {
    ...n,
    forceMount: t
  }) : o.type === "scroll" ? /* @__PURE__ */ i.jsx(qw, {
    ...n,
    forceMount: t
  }) : o.type === "auto" ? /* @__PURE__ */ i.jsx(jd, {
    ...n,
    forceMount: t
  }) : o.type === "always" ? /* @__PURE__ */ i.jsx(Vi, { ...n }) : null;
}
uc.displayName = "@mantine/core/ScrollAreaScrollbar";
function Ww(e, t = () => {
}) {
  let n = {
    left: e.scrollLeft,
    top: e.scrollTop
  }, o = 0;
  return (function r() {
    const s = {
      left: e.scrollLeft,
      top: e.scrollTop
    }, a = n.left !== s.left, l = n.top !== s.top;
    (a || l) && t(), n = s, o = window.requestAnimationFrame(r);
  })(), () => window.cancelAnimationFrame(o);
}
function zh(e) {
  const { style: t, ref: n, ...o } = e, r = rn(), s = Ah(), { onThumbPositionChange: a } = s, l = ot(n, s.onThumbChange), c = m.useRef(void 0), d = _i(() => {
    c.current && (c.current(), c.current = void 0);
  }, 100);
  return m.useEffect(() => {
    const { viewport: f } = r;
    if (f) {
      const p = () => {
        if (d(), !c.current) {
          const h = Ww(f, a);
          c.current = h, a();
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
    ref: l,
    style: {
      width: "var(--sa-thumb-width)",
      height: "var(--sa-thumb-height)",
      ...t
    },
    onPointerDownCapture: Ao(e.onPointerDownCapture, (f) => {
      const p = f.target.getBoundingClientRect(), h = f.clientX - p.left, v = f.clientY - p.top;
      s.onThumbPointerDown({
        x: h,
        y: v
      });
    }),
    onPointerUp: Ao(e.onPointerUp, s.onThumbPointerUp)
  });
}
zh.displayName = "@mantine/core/ScrollAreaThumb";
function fc(e) {
  const { forceMount: t, ...n } = e, o = Ah();
  return t || o.hasThumb ? /* @__PURE__ */ i.jsx(zh, { ...n }) : null;
}
fc.displayName = "@mantine/core/ScrollAreaThumb";
function Fh({ children: e, style: t, ref: n, onWheel: o, ...r }) {
  const s = rn(), a = ot(n, s.onViewportChange), l = (c) => {
    if (o?.(c), s.scrollbarXEnabled && s.viewport && c.shiftKey) {
      const { scrollTop: d, scrollHeight: f, clientHeight: p, scrollWidth: h, clientWidth: v } = s.viewport, g = d < 1, y = d >= f - p - 1;
      h > v && (g || y) && c.stopPropagation();
    }
  };
  return /* @__PURE__ */ i.jsx(ae, {
    ...r,
    ref: a,
    onWheel: l,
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
Fh.displayName = "@mantine/core/ScrollAreaViewport";
var Sd = {
  root: "m_d57069b5",
  content: "m_b1336c6",
  viewport: "m_c0783ff9",
  viewportInner: "m_f8f631dd",
  scrollbar: "m_c44ba933",
  thumb: "m_d8b5e363",
  corner: "m_21657268"
};
const _h = {
  scrollHideDelay: 1e3,
  type: "hover",
  scrollbars: "xy"
}, Bh = We((e, { scrollbarSize: t, overscrollBehavior: n, scrollbars: o }) => {
  let r = n;
  return n && o && (o === "x" ? r = `${n} auto` : o === "y" && (r = `auto ${n}`)), { root: {
    "--scrollarea-scrollbar-size": Xe(t),
    "--scrollarea-over-scroll-behavior": r
  } };
}), Rn = ye((e) => {
  const t = ie("ScrollArea", _h, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, scrollbarSize: l, vars: c, type: d, scrollHideDelay: f, viewportProps: p, viewportRef: h, onScrollPositionChange: v, children: g, offsetScrollbars: y, scrollbars: w, onBottomReached: x, onTopReached: C, onLeftReached: j, onRightReached: k, overscrollBehavior: N, startScrollPosition: L, verticalScrollbarPosition: O, attributes: T, ...$ } = t, [R, B] = m.useState(!1), [z, _] = m.useState(!1), [D, V] = m.useState(!1), M = m.useRef(!0), E = m.useRef(!1), I = m.useRef(!0), P = m.useRef(!1), F = _e({
    name: "ScrollArea",
    props: t,
    classes: Sd,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: T,
    vars: c,
    varsResolver: Bh
  }), H = m.useRef(null), [A, U] = m.useState(null), J = m.useCallback((se) => {
    U((ue) => ue === se ? ue : se);
  }, []), te = zp([
    h,
    H,
    J
  ]);
  return yo(y === "present" ? A : null, () => {
    const se = H.current;
    se && (_(se.scrollHeight > se.clientHeight), V(se.scrollWidth > se.clientWidth));
  }), Di(() => {
    L && H.current && H.current.scrollTo({
      left: L.x ?? 0,
      top: L.y ?? 0
    });
  }, []), /* @__PURE__ */ i.jsxs(Th, {
    getStyles: F,
    type: d === "never" ? "always" : d,
    scrollHideDelay: f,
    scrollbars: w,
    ...F("root"),
    ...$,
    children: [
      /* @__PURE__ */ i.jsx(Fh, {
        ...p,
        ...F("viewport", { style: p?.style }),
        ref: te,
        "data-offset-scrollbars": y === !0 ? "xy" : y || void 0,
        "data-scrollbars": w || void 0,
        "data-vertical-scrollbar-position": O || void 0,
        "data-horizontal-hidden": y === "present" && !D ? "true" : void 0,
        "data-vertical-hidden": y === "present" && !z ? "true" : void 0,
        onScroll: (se) => {
          p?.onScroll?.(se), v?.({
            x: se.currentTarget.scrollLeft,
            y: se.currentTarget.scrollTop
          });
          const { scrollTop: ue, scrollHeight: fe, clientHeight: Ee, scrollLeft: ne, scrollWidth: G, clientWidth: le } = se.currentTarget, me = ue - (fe - Ee) >= -0.8, be = ue === 0;
          me && !E.current && x?.(), be && !M.current && C?.(), E.current = me, M.current = be;
          const ee = ne - (G - le) >= -0.8, K = ne === 0;
          ee && !P.current && k?.(), K && !I.current && j?.(), P.current = ee, I.current = K;
        },
        children: g
      }),
      (w === "xy" || w === "x") && /* @__PURE__ */ i.jsx(uc, {
        ...F("scrollbar"),
        orientation: "horizontal",
        "data-vertical-scrollbar-position": O || void 0,
        "data-hidden": d === "never" || y === "present" && !D ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => B(!0),
        onMouseLeave: () => B(!1),
        children: /* @__PURE__ */ i.jsx(fc, { ...F("thumb") })
      }),
      (w === "xy" || w === "y") && /* @__PURE__ */ i.jsx(uc, {
        ...F("scrollbar"),
        orientation: "vertical",
        "data-vertical-scrollbar-position": O || void 0,
        "data-hidden": d === "never" || y === "present" && !z ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => B(!0),
        onMouseLeave: () => B(!1),
        children: /* @__PURE__ */ i.jsx(fc, { ...F("thumb") })
      }),
      /* @__PURE__ */ i.jsx(_w, {
        ...F("corner"),
        "data-vertical-scrollbar-position": O || void 0,
        "data-hovered": R || void 0,
        "data-hidden": d === "never" || void 0
      })
    ]
  });
});
Rn.displayName = "@mantine/core/ScrollArea";
const kd = ye((e) => {
  const { children: t, classNames: n, styles: o, scrollbarSize: r, scrollHideDelay: s, type: a, dir: l, offsetScrollbars: c, overscrollBehavior: d, viewportRef: f, onScrollPositionChange: p, unstyled: h, variant: v, viewportProps: g, scrollbars: y, style: w, vars: x, onBottomReached: C, onTopReached: j, startScrollPosition: k, verticalScrollbarPosition: N, onOverflowChange: L, ...O } = ie("ScrollAreaAutosize", _h, e), T = m.useRef(null), [$, R] = m.useState(null), B = m.useCallback((M) => {
    R((E) => E === M ? E : M);
  }, []), z = zp([
    f,
    T,
    B
  ]), _ = m.useRef(!1), D = m.useRef(!1), V = m.useEffectEvent(() => {
    const M = T.current;
    if (!M || !L) return;
    const E = M.scrollHeight > M.clientHeight;
    E !== _.current && (D.current ? L(E) : (D.current = !0, E && L(!0)), _.current = E);
  });
  return yo(L ? $ : null, V), /* @__PURE__ */ i.jsx(ae, {
    ...O,
    variant: v,
    style: [{
      display: "flex",
      overflow: "hidden"
    }, w],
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
      children: /* @__PURE__ */ i.jsx(Rn, {
        classNames: n,
        styles: o,
        scrollHideDelay: s,
        scrollbarSize: r,
        type: a,
        dir: l,
        offsetScrollbars: c,
        overscrollBehavior: d,
        viewportRef: z,
        onScrollPositionChange: p,
        unstyled: h,
        variant: v,
        viewportProps: g,
        vars: x,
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
Rn.classes = Sd;
Rn.varsResolver = Bh;
kd.displayName = "@mantine/core/ScrollAreaAutosize";
kd.classes = Sd;
Rn.Autosize = kd;
const Kw = {
  duration: 100,
  transition: "fade"
};
function of(e, t) {
  return {
    ...Kw,
    ...t,
    ...e
  };
}
const [Gw, Qn] = Zn("ModalBase component was not found in tree");
function Yw({ opened: e, transitionDuration: t }) {
  const [n, o] = m.useState(e), r = m.useRef(-1), s = bd() ? 0 : t;
  return m.useEffect(() => (e ? (o(!0), window.clearTimeout(r.current)) : s === 0 ? o(!1) : r.current = window.setTimeout(() => o(!1), s), () => window.clearTimeout(r.current)), [e, s]), n;
}
function Xw({ id: e, transitionProps: t, opened: n, trapFocus: o, closeOnEscape: r, onClose: s, returnFocus: a, handledEscapeEvents: l }) {
  const c = on(e), [d, f] = m.useState(!1), [p, h] = m.useState(!1), v = typeof t?.duration == "number" ? t?.duration : 200, g = Yw({
    opened: n,
    transitionDuration: v
  });
  return jw("keydown", (y) => {
    y.key === "Escape" && r && !y.isComposing && n && !l?.has(y) && y.target?.getAttribute("data-mantine-stop-propagation") !== "true" && (l?.add(y), s());
  }, { capture: !0 }), iy({
    opened: n,
    shouldReturnFocus: o && a
  }), {
    _id: c,
    titleMounted: d,
    bodyMounted: p,
    shouldLockScroll: g,
    setTitleMounted: f,
    setBodyMounted: h
  };
}
var jn = function() {
  return jn = Object.assign || function(t) {
    for (var n, o = 1, r = arguments.length; o < r; o++) {
      n = arguments[o];
      for (var s in n) Object.prototype.hasOwnProperty.call(n, s) && (t[s] = n[s]);
    }
    return t;
  }, jn.apply(this, arguments);
};
function Vh(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
function Jw(e, t, n) {
  if (n || arguments.length === 2) for (var o = 0, r = t.length, s; o < r; o++)
    (s || !(o in t)) && (s || (s = Array.prototype.slice.call(t, 0, o)), s[o] = t[o]);
  return e.concat(s || Array.prototype.slice.call(t));
}
var Da = "right-scroll-bar-position", Oa = "width-before-scroll-bar", Zw = "with-scroll-bars-hidden", Qw = "--removed-body-scroll-bar-size";
function Ll(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function e0(e, t) {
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
var t0 = typeof window < "u" ? m.useLayoutEffect : m.useEffect, rf = /* @__PURE__ */ new WeakMap();
function n0(e, t) {
  var n = e0(null, function(o) {
    return e.forEach(function(r) {
      return Ll(r, o);
    });
  });
  return t0(function() {
    var o = rf.get(n);
    if (o) {
      var r = new Set(o), s = new Set(e), a = n.current;
      r.forEach(function(l) {
        s.has(l) || Ll(l, null);
      }), s.forEach(function(l) {
        r.has(l) || Ll(l, a);
      });
    }
    rf.set(n, e);
  }, [e]), n;
}
function o0(e) {
  return e;
}
function r0(e, t) {
  t === void 0 && (t = o0);
  var n = [], o = !1, r = {
    read: function() {
      if (o)
        throw new Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
      return n.length ? n[n.length - 1] : e;
    },
    useMedium: function(s) {
      var a = t(s, o);
      return n.push(a), function() {
        n = n.filter(function(l) {
          return l !== a;
        });
      };
    },
    assignSyncMedium: function(s) {
      for (o = !0; n.length; ) {
        var a = n;
        n = [], a.forEach(s);
      }
      n = {
        push: function(l) {
          return s(l);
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
        var l = n;
        n = [], l.forEach(s), a = n;
      }
      var c = function() {
        var f = a;
        a = [], f.forEach(s);
      }, d = function() {
        return Promise.resolve().then(c);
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
function s0(e) {
  e === void 0 && (e = {});
  var t = r0(null);
  return t.options = jn({ async: !0, ssr: !1 }, e), t;
}
var Hh = function(e) {
  var t = e.sideCar, n = Vh(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var o = t.read();
  if (!o)
    throw new Error("Sidecar medium not found");
  return m.createElement(o, jn({}, n));
};
Hh.isSideCarExport = !0;
function a0(e, t) {
  return e.useMedium(t), Hh;
}
var Uh = s0(), $l = function() {
}, Hi = m.forwardRef(function(e, t) {
  var n = m.useRef(null), o = m.useState({
    onScrollCapture: $l,
    onWheelCapture: $l,
    onTouchMoveCapture: $l
  }), r = o[0], s = o[1], a = e.forwardProps, l = e.children, c = e.className, d = e.removeScrollBar, f = e.enabled, p = e.shards, h = e.sideCar, v = e.noRelative, g = e.noIsolation, y = e.inert, w = e.allowPinchZoom, x = e.as, C = x === void 0 ? "div" : x, j = e.gapMode, k = Vh(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), N = h, L = n0([n, t]), O = jn(jn({}, k), r);
  return m.createElement(
    m.Fragment,
    null,
    f && m.createElement(N, { sideCar: Uh, removeScrollBar: d, shards: p, noRelative: v, noIsolation: g, inert: y, setCallbacks: s, allowPinchZoom: !!w, lockRef: n, gapMode: j }),
    a ? m.cloneElement(m.Children.only(l), jn(jn({}, O), { ref: L })) : m.createElement(C, jn({}, O, { className: c, ref: L }), l)
  );
});
Hi.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
Hi.classNames = {
  fullWidth: Oa,
  zeroRight: Da
};
var i0 = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function l0() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = i0();
  return t && e.setAttribute("nonce", t), e;
}
function c0(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function d0(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var u0 = function() {
  var e = 0, t = null;
  return {
    add: function(n) {
      e == 0 && (t = l0()) && (c0(t, n), d0(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, f0 = function() {
  var e = u0();
  return function(t, n) {
    m.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && n]);
  };
}, qh = function() {
  var e = f0(), t = function(n) {
    var o = n.styles, r = n.dynamic;
    return e(o, r), null;
  };
  return t;
}, p0 = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, Dl = function(e) {
  return parseInt(e || "", 10) || 0;
}, h0 = function(e) {
  var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], o = t[e === "padding" ? "paddingTop" : "marginTop"], r = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [Dl(n), Dl(o), Dl(r)];
}, m0 = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return p0;
  var t = h0(e), n = document.documentElement.clientWidth, o = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, o - n + t[2] - t[0])
  };
}, g0 = qh(), wr = "data-scroll-locked", v0 = function(e, t, n, o) {
  var r = e.left, s = e.top, a = e.right, l = e.gap;
  return n === void 0 && (n = "margin"), `
  .`.concat(Zw, ` {
   overflow: hidden `).concat(o, `;
   padding-right: `).concat(l, "px ").concat(o, `;
  }
  body[`).concat(wr, `] {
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
    margin-right: `).concat(l, "px ").concat(o, `;
    `),
    n === "padding" && "padding-right: ".concat(l, "px ").concat(o, ";")
  ].filter(Boolean).join(""), `
  }
  
  .`).concat(Da, ` {
    right: `).concat(l, "px ").concat(o, `;
  }
  
  .`).concat(Oa, ` {
    margin-right: `).concat(l, "px ").concat(o, `;
  }
  
  .`).concat(Da, " .").concat(Da, ` {
    right: 0 `).concat(o, `;
  }
  
  .`).concat(Oa, " .").concat(Oa, ` {
    margin-right: 0 `).concat(o, `;
  }
  
  body[`).concat(wr, `] {
    `).concat(Qw, ": ").concat(l, `px;
  }
`);
}, sf = function() {
  var e = parseInt(document.body.getAttribute(wr) || "0", 10);
  return isFinite(e) ? e : 0;
}, b0 = function() {
  m.useEffect(function() {
    return document.body.setAttribute(wr, (sf() + 1).toString()), function() {
      var e = sf() - 1;
      e <= 0 ? document.body.removeAttribute(wr) : document.body.setAttribute(wr, e.toString());
    };
  }, []);
}, y0 = function(e) {
  var t = e.noRelative, n = e.noImportant, o = e.gapMode, r = o === void 0 ? "margin" : o;
  b0();
  var s = m.useMemo(function() {
    return m0(r);
  }, [r]);
  return m.createElement(g0, { styles: v0(s, !t, r, n ? "" : "!important") });
}, pc = !1;
if (typeof window < "u")
  try {
    var ba = Object.defineProperty({}, "passive", {
      get: function() {
        return pc = !0, !0;
      }
    });
    window.addEventListener("test", ba, ba), window.removeEventListener("test", ba, ba);
  } catch {
    pc = !1;
  }
var cr = pc ? { passive: !1 } : !1, x0 = function(e) {
  return e.tagName === "TEXTAREA";
}, Wh = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var n = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    n[t] !== "hidden" && // contains scroll inside self
    !(n.overflowY === n.overflowX && !x0(e) && n[t] === "visible")
  );
}, w0 = function(e) {
  return Wh(e, "overflowY");
}, j0 = function(e) {
  return Wh(e, "overflowX");
}, af = function(e, t) {
  var n = t.ownerDocument, o = t;
  do {
    typeof ShadowRoot < "u" && o instanceof ShadowRoot && (o = o.host);
    var r = Kh(e, o);
    if (r) {
      var s = Gh(e, o), a = s[1], l = s[2];
      if (a > l)
        return !0;
    }
    o = o.parentNode;
  } while (o && o !== n.body);
  return !1;
}, S0 = function(e) {
  var t = e.scrollTop, n = e.scrollHeight, o = e.clientHeight;
  return [
    t,
    n,
    o
  ];
}, k0 = function(e) {
  var t = e.scrollLeft, n = e.scrollWidth, o = e.clientWidth;
  return [
    t,
    n,
    o
  ];
}, Kh = function(e, t) {
  return e === "v" ? w0(t) : j0(t);
}, Gh = function(e, t) {
  return e === "v" ? S0(t) : k0(t);
}, C0 = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, E0 = function(e, t, n, o, r) {
  var s = C0(e, window.getComputedStyle(t).direction), a = s * o, l = n.target, c = t.contains(l), d = !1, f = a > 0, p = 0, h = 0;
  do {
    if (!l)
      break;
    var v = Gh(e, l), g = v[0], y = v[1], w = v[2], x = y - w - s * g;
    (g || x) && Kh(e, l) && (p += x, h += g);
    var C = l.parentNode;
    l = C && C.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? C.host : C;
  } while (
    // portaled content
    !c && l !== document.body || // self content
    c && (t.contains(l) || t === l)
  );
  return (f && Math.abs(p) < 1 || !f && Math.abs(h) < 1) && (d = !0), d;
}, ya = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, lf = function(e) {
  return [e.deltaX, e.deltaY];
}, cf = function(e) {
  return e && "current" in e ? e.current : e;
}, N0 = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, P0 = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, T0 = 0, dr = [];
function R0(e) {
  var t = m.useRef([]), n = m.useRef([0, 0]), o = m.useRef(), r = m.useState(T0++)[0], s = m.useState(qh)[0], a = m.useRef(e);
  m.useEffect(function() {
    a.current = e;
  }, [e]), m.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(r));
      var y = Jw([e.lockRef.current], (e.shards || []).map(cf), !0).filter(Boolean);
      return y.forEach(function(w) {
        return w.classList.add("allow-interactivity-".concat(r));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(r)), y.forEach(function(w) {
          return w.classList.remove("allow-interactivity-".concat(r));
        });
      };
    }
  }, [e.inert, e.lockRef.current, e.shards]);
  var l = m.useCallback(function(y, w) {
    if ("touches" in y && y.touches.length === 2 || y.type === "wheel" && y.ctrlKey)
      return !a.current.allowPinchZoom;
    var x = ya(y), C = n.current, j = "deltaX" in y ? y.deltaX : C[0] - x[0], k = "deltaY" in y ? y.deltaY : C[1] - x[1], N, L = y.target, O = Math.abs(j) > Math.abs(k) ? "h" : "v";
    if ("touches" in y && O === "h" && L.type === "range")
      return !1;
    var T = window.getSelection(), $ = T && T.anchorNode, R = $ ? $ === L || $.contains(L) : !1;
    if (R)
      return !1;
    var B = af(O, L);
    if (!B)
      return !0;
    if (B ? N = O : (N = O === "v" ? "h" : "v", B = af(O, L)), !B)
      return !1;
    if (!o.current && "changedTouches" in y && (j || k) && (o.current = N), !N)
      return !0;
    var z = o.current || N;
    return E0(z, w, y, z === "h" ? j : k);
  }, []), c = m.useCallback(function(y) {
    var w = y;
    if (!(!dr.length || dr[dr.length - 1] !== s)) {
      var x = "deltaY" in w ? lf(w) : ya(w), C = t.current.filter(function(N) {
        return N.name === w.type && (N.target === w.target || w.target === N.shadowParent) && N0(N.delta, x);
      })[0];
      if (C && C.should) {
        w.cancelable && w.preventDefault();
        return;
      }
      if (!C) {
        var j = (a.current.shards || []).map(cf).filter(Boolean).filter(function(N) {
          return N.contains(w.target);
        }), k = j.length > 0 ? l(w, j[0]) : !a.current.noIsolation;
        k && w.cancelable && w.preventDefault();
      }
    }
  }, []), d = m.useCallback(function(y, w, x, C) {
    var j = { name: y, delta: w, target: x, should: C, shadowParent: M0(x) };
    t.current.push(j), setTimeout(function() {
      t.current = t.current.filter(function(k) {
        return k !== j;
      });
    }, 1);
  }, []), f = m.useCallback(function(y) {
    n.current = ya(y), o.current = void 0;
  }, []), p = m.useCallback(function(y) {
    d(y.type, lf(y), y.target, l(y, e.lockRef.current));
  }, []), h = m.useCallback(function(y) {
    d(y.type, ya(y), y.target, l(y, e.lockRef.current));
  }, []);
  m.useEffect(function() {
    return dr.push(s), e.setCallbacks({
      onScrollCapture: p,
      onWheelCapture: p,
      onTouchMoveCapture: h
    }), document.addEventListener("wheel", c, cr), document.addEventListener("touchmove", c, cr), document.addEventListener("touchstart", f, cr), function() {
      dr = dr.filter(function(y) {
        return y !== s;
      }), document.removeEventListener("wheel", c, cr), document.removeEventListener("touchmove", c, cr), document.removeEventListener("touchstart", f, cr);
    };
  }, []);
  var v = e.removeScrollBar, g = e.inert;
  return m.createElement(
    m.Fragment,
    null,
    g ? m.createElement(s, { styles: P0(r) }) : null,
    v ? m.createElement(y0, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function M0(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const I0 = a0(Uh, R0);
var Yh = m.forwardRef(function(e, t) {
  return m.createElement(Hi, jn({}, e, { ref: t, sideCar: I0 }));
});
Yh.classNames = Hi.classNames;
function Xh({ keepMounted: e, keepMountedMode: t = "activity", opened: n, onClose: o, id: r, transitionProps: s, onExitTransitionEnd: a, onEnterTransitionEnd: l, trapFocus: c, closeOnEscape: d, returnFocus: f, closeOnClickOutside: p, withinPortal: h, portalProps: v, lockScroll: g, children: y, zIndex: w, shadow: x, padding: C, __vars: j, unstyled: k, removeScrollProps: N, __handledEscapeEvents: L, ...O }) {
  const { _id: T, titleMounted: $, bodyMounted: R, shouldLockScroll: B, setTitleMounted: z, setBodyMounted: _ } = Xw({
    id: r,
    transitionProps: s,
    opened: n,
    trapFocus: c,
    closeOnEscape: d,
    onClose: o,
    returnFocus: f,
    handledEscapeEvents: L
  }), { key: D, ...V } = N || {};
  return /* @__PURE__ */ i.jsx(Ja, {
    ...v,
    withinPortal: h,
    children: /* @__PURE__ */ i.jsx(Gw, {
      value: {
        opened: n,
        onClose: o,
        closeOnClickOutside: p,
        onExitTransitionEnd: a,
        onEnterTransitionEnd: l,
        transitionProps: {
          ...s,
          keepMounted: e,
          keepMountedMode: t
        },
        getTitleId: () => `${T}-title`,
        getBodyId: () => `${T}-body`,
        titleMounted: $,
        bodyMounted: R,
        setTitleMounted: z,
        setBodyMounted: _,
        trapFocus: c,
        closeOnEscape: d,
        zIndex: w,
        unstyled: k
      },
      children: /* @__PURE__ */ i.jsx(Yh, {
        enabled: B && g,
        ...V,
        children: /* @__PURE__ */ i.jsx(ae, {
          ...O,
          id: T,
          __vars: {
            ...j,
            "--mb-z-index": (w || Yo("modal")).toString(),
            "--mb-shadow": aw(x),
            "--mb-padding": Ot(C)
          },
          children: y
        })
      }, D)
    })
  });
}
Xh.displayName = "@mantine/core/ModalBase";
function A0() {
  const e = Qn();
  return m.useEffect(() => (e.setBodyMounted(!0), () => e.setBodyMounted(!1)), []), e.getBodyId();
}
var Rr = {
  title: "m_615af6c9",
  header: "m_b5489c3c",
  inner: "m_60c222c7",
  content: "m_fd1ab0aa",
  close: "m_606cb269",
  body: "m_5df29311"
};
function Jh({ className: e, ...t }) {
  const n = A0(), o = Qn();
  return /* @__PURE__ */ i.jsx(ae, {
    id: n,
    className: Kn({ [Rr.body]: !o.unstyled }, e),
    ...t
  });
}
Jh.displayName = "@mantine/core/ModalBaseBody";
function Zh({ className: e, onClick: t, ...n }) {
  const o = Qn();
  return /* @__PURE__ */ i.jsx(Oi, {
    ...n,
    onClick: (r) => {
      o.onClose(), t?.(r);
    },
    className: Kn({ [Rr.close]: !o.unstyled }, e),
    unstyled: o.unstyled
  });
}
Zh.displayName = "@mantine/core/ModalBaseCloseButton";
function Qh({ transitionProps: e, className: t, innerProps: n, onKeyDown: o, style: r, ref: s, ...a }) {
  const l = Qn();
  return /* @__PURE__ */ i.jsx(ri, {
    mounted: l.opened,
    transition: "pop",
    ...l.transitionProps,
    onExited: () => {
      l.onExitTransitionEnd?.(), l.transitionProps?.onExited?.();
    },
    onEntered: () => {
      l.onEnterTransitionEnd?.(), l.transitionProps?.onEntered?.();
    },
    ...e,
    children: (c) => /* @__PURE__ */ i.jsx("div", {
      ...n,
      className: Kn({ [Rr.inner]: !l.unstyled }, n.className),
      children: /* @__PURE__ */ i.jsx(ly, {
        active: l.opened && l.trapFocus,
        innerRef: s,
        children: /* @__PURE__ */ i.jsx(Xt, {
          ...a,
          component: "section",
          role: "dialog",
          tabIndex: -1,
          "aria-modal": !0,
          "aria-describedby": l.bodyMounted ? l.getBodyId() : void 0,
          "aria-labelledby": l.titleMounted ? l.getTitleId() : void 0,
          style: [r, c],
          className: Kn({ [Rr.content]: !l.unstyled }, t),
          unstyled: l.unstyled,
          children: a.children
        })
      })
    })
  });
}
Qh.displayName = "@mantine/core/ModalBaseContent";
function em({ className: e, ...t }) {
  const n = Qn();
  return /* @__PURE__ */ i.jsx(ae, {
    component: "header",
    className: Kn({ [Rr.header]: !n.unstyled }, e),
    ...t
  });
}
em.displayName = "@mantine/core/ModalBaseHeader";
const L0 = {
  duration: 200,
  timingFunction: "ease",
  transition: "fade"
};
function $0(e) {
  const t = Qn();
  return {
    ...L0,
    ...t.transitionProps,
    ...e
  };
}
function tm({ onClick: e, transitionProps: t, style: n, visible: o, ...r }) {
  const s = Qn(), a = $0(t);
  return /* @__PURE__ */ i.jsx(ri, {
    mounted: o !== void 0 ? o : s.opened,
    ...a,
    transition: "fade",
    children: (l) => /* @__PURE__ */ i.jsx(cy, {
      fixed: !0,
      style: [n, l],
      zIndex: s.zIndex,
      unstyled: s.unstyled,
      onClick: (c) => {
        e?.(c), s.closeOnClickOutside && s.onClose();
      },
      ...r
    })
  });
}
tm.displayName = "@mantine/core/ModalBaseOverlay";
function D0() {
  const e = Qn();
  return m.useEffect(() => (e.setTitleMounted(!0), () => e.setTitleMounted(!1)), []), e.getTitleId();
}
function nm({ className: e, ...t }) {
  const n = D0(), o = Qn();
  return /* @__PURE__ */ i.jsx(ae, {
    component: "h2",
    className: Kn({ [Rr.title]: !o.unstyled }, e),
    id: n,
    ...t
  });
}
nm.displayName = "@mantine/core/ModalBaseTitle";
function O0({ children: e }) {
  return /* @__PURE__ */ i.jsx(i.Fragment, { children: e });
}
const z0 = {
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
var om = { root: "m_8bffd616" };
const Lo = yh((e) => {
  const t = ie("Flex", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: l, gap: c, rowGap: d, columnGap: f, align: p, justify: h, wrap: v, direction: g, attributes: y, ...w } = t, x = _e({
    name: "Flex",
    classes: om,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: l
  }), C = Qo(), j = xh(), k = iw({
    styleProps: {
      gap: c,
      rowGap: d,
      columnGap: f,
      align: p,
      justify: h,
      wrap: v,
      direction: g
    },
    theme: C,
    data: z0
  }), N = lw(), L = N && k.hasResponsiveStyles ? cw(k.styles, k.media) : j;
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [k.hasResponsiveStyles && /* @__PURE__ */ i.jsx(yd, {
    selector: `.${L}`,
    styles: k.styles,
    media: k.media,
    deduplicate: N
  }), /* @__PURE__ */ i.jsx(ae, {
    ...x("root", {
      className: L,
      style: xd(k.inlineStyles)
    }),
    ...w
  })] });
});
Lo.classes = om;
Lo.displayName = "@mantine/core/Flex";
function F0(e, t) {
  if (!t || !e) return !1;
  let n = t.parentNode;
  for (; n != null; ) {
    if (n === e) return !0;
    n = n.parentNode;
  }
  return !1;
}
function _0({ target: e, parent: t, ref: n, displayAfterTransitionEnd: o, onTransitionStart: r, onTransitionEnd: s }) {
  const a = m.useRef(-1), l = m.useRef(e), [c, d] = m.useState(!1), [f, p] = m.useState(typeof o == "boolean" ? o : !1), h = () => {
    if (!e || !t || !n.current) return;
    const w = e.getBoundingClientRect(), x = t.getBoundingClientRect(), C = t.offsetWidth === 0 ? 1 : x.width / t.offsetWidth, j = t.offsetHeight === 0 ? 1 : x.height / t.offsetHeight, k = window.getComputedStyle(e), N = window.getComputedStyle(t), L = io(k.borderTopWidth) + io(N.borderTopWidth), O = io(k.borderLeftWidth) + io(N.borderLeftWidth), T = {
      top: (w.top - x.top) / j - L,
      left: (w.left - x.left) / C - O,
      width: w.width / C,
      height: w.height / j
    };
    n.current.style.transform = `translateY(${T.top}px) translateX(${T.left}px)`, n.current.style.width = `${T.width}px`, n.current.style.height = `${T.height}px`;
  }, v = () => {
    window.clearTimeout(a.current), n.current && (n.current.style.transitionDuration = "0ms"), h(), a.current = window.setTimeout(() => {
      n.current && (n.current.style.transitionDuration = "");
    }, 30);
  }, g = m.useRef(null), y = m.useRef(null);
  return m.useEffect(() => {
    if (c && l.current !== e && r && r(), l.current = e, h(), e)
      return g.current = new ResizeObserver(v), g.current.observe(e), t && (y.current = new ResizeObserver(v), y.current.observe(t)), () => {
        g.current?.disconnect(), y.current?.disconnect();
      };
  }, [t, e]), m.useEffect(() => {
    if (t) {
      const w = (x) => {
        F0(x.target, t) && (v(), p(!1));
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
  }, [s]), Cw(() => {
    Eh() !== "test" && d(!0);
  }, 20, { autoInvoke: !0 }), Tw((w) => {
    w.forEach((x) => {
      x.type === "attributes" && x.attributeName === "dir" && v();
    });
  }, {
    attributes: !0,
    attributeFilter: ["dir"]
  }, () => document.documentElement), {
    initialized: c,
    hidden: f
  };
}
var rm = { root: "m_96b553a6" };
const sm = We((e, { transitionDuration: t }, { shouldReduceMotion: n }) => ({ root: { "--transition-duration": e.respectReducedMotion && n ? "0ms" : typeof t == "number" ? `${t}ms` : t || "150ms" } })), Ui = ye((e) => {
  const t = ie("FloatingIndicator", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: l, target: c, parent: d, transitionDuration: f, mod: p, displayAfterTransitionEnd: h, onTransitionStart: v, onTransitionEnd: g, attributes: y, ref: w, ...x } = t, C = bd(), j = _e({
    name: "FloatingIndicator",
    classes: rm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: l,
    varsResolver: sm,
    stylesCtx: { shouldReduceMotion: C }
  }), k = m.useRef(null), { initialized: N, hidden: L } = _0({
    target: c,
    parent: d,
    ref: k,
    displayAfterTransitionEnd: h,
    onTransitionStart: v,
    onTransitionEnd: g
  }), O = ot(w, k);
  return !c || !d ? null : /* @__PURE__ */ i.jsx(ae, {
    ref: O,
    mod: [{
      initialized: N,
      hidden: L
    }, p],
    ...j("root"),
    ...x
  });
});
Ui.displayName = "@mantine/core/FloatingIndicator";
Ui.classes = rm;
Ui.varsResolver = sm;
const [B0, Cd] = Zn("Accordion component was not found in the tree"), [V0, am] = Zn("Accordion.Item component was not found in the tree");
var Ys = {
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
const Ed = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, chevron: a, icon: l, onClick: c, onKeyDown: d, children: f, disabled: p, mod: h, ...v } = ie("AccordionControl", null, e), { value: g } = am(), y = Cd(), w = y.isItemActive(g), x = typeof y.order == "number", C = `h${y.order}`, j = /* @__PURE__ */ i.jsxs(En, {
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
      c?.(k), y.onChange(g);
    },
    type: "button",
    disabled: p,
    "aria-expanded": w,
    "aria-controls": y.getRegionId(g),
    id: y.getControlId(g),
    onKeyDown: Fp({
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
          rotate: !y.disableChevronRotation && w,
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
        children: f
      }),
      l && /* @__PURE__ */ i.jsx(ae, {
        component: "span",
        mod: { "chevron-position": y.chevronPosition },
        ...y.getStyles("icon", {
          classNames: t,
          styles: r
        }),
        children: l
      })
    ]
  });
  return x ? /* @__PURE__ */ i.jsx(C, {
    ...y.getStyles("itemTitle", {
      classNames: t,
      styles: r
    }),
    children: j
  }) : j;
});
Ed.displayName = "@mantine/core/AccordionControl";
Ed.classes = Ys;
const Nd = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, value: a, mod: l, ...c } = ie("AccordionItem", null, e), d = Cd();
  return /* @__PURE__ */ i.jsx(V0, {
    value: { value: a },
    children: /* @__PURE__ */ i.jsx(ae, {
      mod: [{ active: d.isItemActive(a) }, l],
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
Nd.displayName = "@mantine/core/AccordionItem";
Nd.classes = Ys;
const Pd = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, keepMounted: l, keepMountedMode: c, ...d } = ie("AccordionPanel", null, e), { value: f } = am(), p = Cd();
  return /* @__PURE__ */ i.jsx(Ph, {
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
    keepMounted: l ?? p.keepMounted,
    keepMountedMode: c ?? p.keepMountedMode,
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
Pd.displayName = "@mantine/core/AccordionPanel";
Pd.classes = Ys;
const H0 = {
  multiple: !1,
  loop: !0,
  disableChevronRotation: !1,
  disableCollapse: !1,
  chevronPosition: "right",
  variant: "default",
  chevronSize: "auto",
  chevronIconSize: 16,
  keepMountedMode: "activity"
}, im = We((e, { transitionDuration: t, chevronSize: n, radius: o }) => ({ root: {
  "--accordion-transition-duration": t === void 0 ? void 0 : `${t}ms`,
  "--accordion-chevron-size": n === void 0 ? void 0 : Xe(n),
  "--accordion-radius": o === void 0 ? void 0 : Tt(o)
} })), $e = ko((e) => {
  const t = ie("Accordion", H0, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: l, children: c, multiple: d, value: f, defaultValue: p, onChange: h, id: v, loop: g, transitionDuration: y, disableChevronRotation: w, disableCollapse: x, chevronPosition: C, chevronSize: j, order: k, chevron: N, variant: L, radius: O, chevronIconSize: T, attributes: $, keepMounted: R, keepMountedMode: B, ...z } = t, _ = on(v), [D, V] = xt({
    value: f,
    defaultValue: p,
    finalValue: d ? [] : null,
    onChange: h
  }), M = (P) => Array.isArray(D) ? D.includes(P) : P === D, E = (P) => {
    if (!Array.isArray(D) && x && P === D) return;
    const F = Array.isArray(D) ? D.includes(P) ? D.filter((H) => H !== P) : [...D, P] : P === D ? null : P;
    V(F);
  }, I = _e({
    name: "Accordion",
    classes: Ys,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: $,
    vars: l,
    varsResolver: im
  });
  return /* @__PURE__ */ i.jsx(B0, {
    value: {
      isItemActive: M,
      onChange: E,
      getControlId: ai(`${_}-control`, "Accordion.Item component was rendered with invalid value or without value"),
      getRegionId: ai(`${_}-panel`, "Accordion.Item component was rendered with invalid value or without value"),
      chevron: N === null ? null : N || /* @__PURE__ */ i.jsx(_p, { size: T }),
      transitionDuration: y,
      disableChevronRotation: w,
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
      ...z,
      variant: L,
      "data-accordion": !0,
      children: c
    })
  });
});
$e.classes = Ys;
$e.varsResolver = im;
$e.displayName = "@mantine/core/Accordion";
$e.Item = Nd;
$e.Panel = Pd;
$e.Control = Ed;
$e.Chevron = _p;
var lm = {
  root: "m_66836ed3",
  wrapper: "m_a5d60502",
  body: "m_667c2793",
  title: "m_6a03f287",
  label: "m_698f4f23",
  icon: "m_667f2a6a",
  message: "m_7fa78076",
  closeButton: "m_87f54839"
};
const cm = We((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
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
}), Xs = ye((e) => {
  const t = ie("Alert", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: l, radius: c, color: d, title: f, children: p, id: h, icon: v, withCloseButton: g, onClose: y, closeButtonLabel: w, variant: x, autoContrast: C, role: j, attributes: k, ...N } = t, L = _e({
    name: "Alert",
    classes: lm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    vars: l,
    varsResolver: cm
  }), O = on(h), T = f && `${O}-title` || void 0, $ = `${O}-body`;
  return /* @__PURE__ */ i.jsx(ae, {
    id: O,
    ...L("root", { variant: x }),
    variant: x,
    ...N,
    role: j || "alert",
    "aria-describedby": p ? $ : void 0,
    "aria-labelledby": f ? T : void 0,
    children: /* @__PURE__ */ i.jsxs("div", {
      ...L("wrapper"),
      children: [
        v && /* @__PURE__ */ i.jsx("div", {
          ...L("icon"),
          children: v
        }),
        /* @__PURE__ */ i.jsxs("div", {
          ...L("body"),
          children: [f && /* @__PURE__ */ i.jsx("div", {
            ...L("title"),
            "data-with-close-button": g || void 0,
            children: /* @__PURE__ */ i.jsx("span", {
              id: T,
              ...L("label"),
              children: f
            })
          }), p && /* @__PURE__ */ i.jsx("div", {
            id: $,
            ...L("message"),
            "data-variant": x,
            children: p
          })]
        }),
        g && /* @__PURE__ */ i.jsx(Oi, {
          ...L("closeButton"),
          onClick: y,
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
Xs.classes = lm;
Xs.varsResolver = cm;
Xs.displayName = "@mantine/core/Alert";
function dm(e) {
  return typeof e == "string" ? {
    value: e,
    label: e
  } : typeof e == "object" && "value" in e && !("label" in e) ? {
    value: e.value,
    label: `${e.value}`,
    disabled: e.disabled
  } : typeof e == "object" && "group" in e ? {
    group: e.group,
    items: e.items.map((t) => dm(t))
  } : typeof e == "number" || typeof e == "bigint" || typeof e == "boolean" ? {
    value: e,
    label: `${e}`
  } : e;
}
function um(e) {
  return e ? e.map((t) => dm(t)) : [];
}
function fm(e) {
  return e.reduce((t, n) => "group" in n ? {
    ...t,
    ...fm(n.items)
  } : (t[`${n.value}`] = n, t), {});
}
var kt = {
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
const U0 = { error: null }, pm = We((e, { size: t, color: n }) => ({ chevron: {
  "--combobox-chevron-size": Je(t, "combobox-chevron-size"),
  "--combobox-chevron-color": n ? mt(n, e) : void 0
} })), Js = ye((e) => {
  const t = ie("ComboboxChevron", U0, e), { size: n, error: o, style: r, className: s, classNames: a, styles: l, unstyled: c, vars: d, attributes: f, mod: p, ...h } = t, v = _e({
    name: "ComboboxChevron",
    classes: kt,
    props: t,
    style: r,
    className: s,
    classNames: a,
    styles: l,
    unstyled: c,
    vars: d,
    varsResolver: pm,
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
Js.classes = kt;
Js.varsResolver = pm;
Js.displayName = "@mantine/core/ComboboxChevron";
const [q0, Kt] = Zn("Combobox component was not found in tree");
function hm({ onMouseDown: e, onClick: t, onClear: n, ...o }) {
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
hm.displayName = "@mantine/core/ComboboxClearButton";
const Td = ye((e) => {
  const { classNames: t, styles: n, className: o, style: r, hidden: s, ...a } = ie("ComboboxDropdown", null, e), l = Kt();
  return /* @__PURE__ */ i.jsx(Ft.Dropdown, {
    ...a,
    role: "presentation",
    "data-hidden": s || void 0,
    "data-floating-height": l.floatingHeight || void 0,
    ...l.getStyles("dropdown", {
      className: o,
      style: r,
      classNames: t,
      styles: n
    })
  });
});
Td.classes = kt;
Td.displayName = "@mantine/core/ComboboxDropdown";
const W0 = { refProp: "ref" }, mm = ye((e) => {
  const { children: t, refProp: n, ref: o } = ie("ComboboxDropdownTarget", W0, e);
  if (Kt(), !dy(t)) throw new Error("Combobox.DropdownTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return /* @__PURE__ */ i.jsx(Ft.Target, {
    ref: o,
    refProp: n,
    children: t
  });
});
mm.displayName = "@mantine/core/ComboboxDropdownTarget";
const Rd = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ComboboxEmpty", null, e), l = Kt();
  return /* @__PURE__ */ i.jsx(ae, {
    ...l.getStyles("empty", {
      className: n,
      classNames: t,
      styles: r,
      style: o
    }),
    ...a
  });
});
Rd.classes = kt;
Rd.displayName = "@mantine/core/ComboboxEmpty";
function Md({ onKeyDown: e, onClick: t, withKeyboardNavigation: n, withAriaAttributes: o, withExpandedAttribute: r, targetType: s, autoComplete: a }) {
  const l = Kt(), [c, d] = m.useState(null), f = (v) => {
    if (e?.(v), !l.readOnly && n) {
      if (v.nativeEvent.isComposing) return;
      if (v.nativeEvent.code === "ArrowDown" && (v.preventDefault(), l.store.dropdownOpened ? d(l.store.selectNextOption()) : (l.store.openDropdown("keyboard"), d(l.store.selectActiveOption()), l.store.updateSelectedOptionIndex("selected", { scrollIntoView: !0 }))), v.nativeEvent.code === "ArrowUp" && (v.preventDefault(), l.store.dropdownOpened ? d(l.store.selectPreviousOption()) : (l.store.openDropdown("keyboard"), d(l.store.selectActiveOption()), l.store.updateSelectedOptionIndex("selected", { scrollIntoView: !0 }))), v.nativeEvent.code === "Enter" || v.nativeEvent.code === "NumpadEnter") {
        if (v.nativeEvent.keyCode === 229) return;
        const g = l.store.getSelectedOptionIndex();
        l.store.dropdownOpened && g !== -1 ? (v.preventDefault(), l.store.clickSelectedOption()) : s === "button" && (v.preventDefault(), l.store.openDropdown("keyboard"));
      }
      v.key === "Escape" && l.store.closeDropdown("keyboard"), v.nativeEvent.code === "Space" && s === "button" && (v.preventDefault(), l.store.toggleDropdown("keyboard"));
    }
  };
  return {
    ...o ? {
      ...r ? { role: "combobox" } : {},
      "aria-haspopup": "listbox",
      "aria-expanded": r ? !!(l.store.listId && l.store.dropdownOpened) : void 0,
      "aria-controls": l.store.dropdownOpened && l.store.listId ? l.store.listId : void 0,
      "aria-activedescendant": l.store.dropdownOpened && c || void 0,
      autoComplete: a,
      "data-expanded": l.store.dropdownOpened || void 0,
      "data-mantine-stop-propagation": l.store.dropdownOpened || void 0
    } : {},
    onKeyDown: f,
    onClick: (v) => {
      s === "button" && v.currentTarget.focus(), t?.(v);
    }
  };
}
const K0 = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, gm = ye((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: l, ref: c, ...d } = ie("ComboboxEventsTarget", K0, e), f = Ti(t);
  if (!f) throw new Error("Combobox.EventsTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const p = Kt(), h = Md({
    targetType: a,
    withAriaAttributes: r,
    withKeyboardNavigation: o,
    withExpandedAttribute: s,
    onKeyDown: f.props.onKeyDown,
    onClick: f.props.onClick,
    autoComplete: l
  });
  return m.cloneElement(f, {
    ...h,
    ...d,
    [n]: ot(c, p.store.targetRef, ad(f))
  });
});
gm.displayName = "@mantine/core/ComboboxEventsTarget";
const Id = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ComboboxFooter", null, e), l = Kt();
  return /* @__PURE__ */ i.jsx(ae, {
    ...l.getStyles("footer", {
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
Id.classes = kt;
Id.displayName = "@mantine/core/ComboboxFooter";
const Ad = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, label: l, id: c, ...d } = ie("ComboboxGroup", null, e), f = Kt(), p = on(c), h = l != null && l !== !1 && l !== "";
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
      children: l
    }), a]
  });
});
Ad.classes = kt;
Ad.displayName = "@mantine/core/ComboboxGroup";
const Ld = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ComboboxHeader", null, e), l = Kt();
  return /* @__PURE__ */ i.jsx(ae, {
    ...l.getStyles("header", {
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
Ld.classes = kt;
Ld.displayName = "@mantine/core/ComboboxHeader";
function vm({ value: e, valuesDivider: t = ",", ...n }) {
  return /* @__PURE__ */ i.jsx("input", {
    type: "hidden",
    value: Array.isArray(e) ? e.join(t) : e ? `${e}` : "",
    ...n
  });
}
vm.displayName = "@mantine/core/ComboboxHiddenInput";
const $d = ye((e) => {
  const t = ie("ComboboxOption", null, e), { classNames: n, className: o, style: r, styles: s, vars: a, onClick: l, id: c, active: d, onMouseDown: f, onMouseOver: p, disabled: h, selected: v, mod: g, ...y } = t, w = Kt(), x = m.useId(), C = c || x;
  return /* @__PURE__ */ i.jsx(ae, {
    ...w.getStyles("option", {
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
      h ? j.preventDefault() : (w.onOptionSubmit?.(t.value, t), l?.(j));
    },
    onMouseDown: (j) => {
      j.preventDefault(), f?.(j);
    },
    onMouseOver: (j) => {
      w.resetSelectionOnOptionHover && w.store.resetSelectedOption(), p?.(j);
    }
  });
});
$d.classes = kt;
$d.displayName = "@mantine/core/ComboboxOption";
const Dd = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, id: s, onMouseDown: a, labelledBy: l, ...c } = ie("ComboboxOptions", null, e), d = Kt(), f = on(s);
  return m.useEffect(() => {
    d.store.setListId(f);
  }, [f]), /* @__PURE__ */ i.jsx(ae, {
    ...d.getStyles("options", {
      className: n,
      style: o,
      classNames: t,
      styles: r
    }),
    ...c,
    id: f,
    role: "listbox",
    "aria-labelledby": l,
    onMouseDown: (p) => {
      p.preventDefault(), a?.(p);
    }
  });
});
Dd.classes = kt;
Dd.displayName = "@mantine/core/ComboboxOptions";
const G0 = {
  withAriaAttributes: !0,
  withKeyboardNavigation: !0
}, Od = ye((e) => {
  const { classNames: t, styles: n, unstyled: o, vars: r, withAriaAttributes: s, onKeyDown: a, onClick: l, withKeyboardNavigation: c, size: d, ref: f, ...p } = ie("ComboboxSearch", G0, e), h = Kt(), v = h.getStyles("search"), g = Md({
    targetType: "input",
    withAriaAttributes: s,
    withKeyboardNavigation: c,
    withExpandedAttribute: !1,
    onKeyDown: a,
    onClick: l,
    autoComplete: "off"
  });
  return /* @__PURE__ */ i.jsx(Qt, {
    ref: ot(f, h.store.searchRef),
    classNames: [{ input: v.className }, t],
    styles: [{ input: v.style }, n],
    size: d || h.size,
    ...g,
    ...p,
    __staticSelector: "Combobox"
  });
});
Od.classes = kt;
Od.displayName = "@mantine/core/ComboboxSearch";
const Y0 = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, bm = ye((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: l, ref: c, ...d } = ie("ComboboxTarget", Y0, e), f = Ti(t);
  if (!f) throw new Error("Combobox.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const p = Kt(), h = Md({
    targetType: a,
    withAriaAttributes: r,
    withKeyboardNavigation: o,
    withExpandedAttribute: s,
    onKeyDown: f.props.onKeyDown,
    onClick: f.props.onClick,
    autoComplete: l
  }), v = m.cloneElement(f, {
    ...h,
    ...d
  });
  return /* @__PURE__ */ i.jsx(Ft.Target, {
    refProp: n,
    ref: ot(c, p.store.targetRef),
    children: v
  });
});
bm.displayName = "@mantine/core/ComboboxTarget";
function X0(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function J0(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function Z0(e) {
  for (let t = 0; t < e.length; t += 1) if (!e[t].hasAttribute("data-combobox-disabled")) return t;
  return -1;
}
function zd({ defaultOpened: e, opened: t, onOpenedChange: n, onDropdownClose: o, onDropdownOpen: r, loop: s = !0, scrollBehavior: a = "instant" } = {}) {
  const [l, c] = xt({
    value: t,
    defaultValue: e,
    finalValue: !1,
    onChange: n
  }), d = m.useRef(null), f = m.useRef(-1), p = m.useRef(null), h = m.useRef(null), v = m.useRef(-1), g = m.useRef(-1), y = m.useRef(-1), w = m.useCallback((M = "unknown") => {
    l || (c(!0), r?.(M));
  }, [
    c,
    r,
    l
  ]), x = m.useCallback((M = "unknown") => {
    l && (c(!1), o?.(M));
  }, [
    c,
    o,
    l
  ]), C = m.useCallback((M = "unknown") => {
    l ? x(M) : w(M);
  }, [
    x,
    w,
    l
  ]), j = m.useCallback(() => {
    const M = wn(h.current);
    $a(`#${d.current} [data-combobox-selected]`, M)?.removeAttribute("data-combobox-selected");
  }, []), k = m.useCallback((M) => {
    const E = wn(h.current), I = $a(`#${d.current}`, E), P = I ? $n("[data-combobox-option]", I) : null;
    if (!P) return null;
    const F = M >= P.length ? 0 : M < 0 ? P.length - 1 : M;
    return f.current = F, P?.[F] && !P[F].hasAttribute("data-combobox-disabled") ? (j(), P[F].setAttribute("data-combobox-selected", "true"), P[F].scrollIntoView({
      block: "nearest",
      behavior: a
    }), P[F].id) : null;
  }, [a, j]), N = m.useCallback(() => {
    const M = wn(h.current), E = $a(`#${d.current} [data-combobox-active]`, M);
    if (E) {
      const I = $n(`#${d.current} [data-combobox-option]`, M).findIndex((P) => P === E);
      return k(I);
    }
    return k(0);
  }, [k]), L = m.useCallback(() => {
    const M = wn(h.current), E = $n(`#${d.current} [data-combobox-option]`, M);
    return k(J0(f.current, E, s));
  }, [k, s]), O = m.useCallback(() => {
    const M = wn(h.current), E = $n(`#${d.current} [data-combobox-option]`, M);
    return k(X0(f.current, E, s));
  }, [k, s]), T = m.useCallback(() => {
    const M = wn(h.current), E = $n(`#${d.current} [data-combobox-option]`, M);
    return k(Z0(E));
  }, [k]), $ = m.useCallback((M = "selected", E) => {
    if (typeof M == "number") {
      f.current = M;
      const I = wn(h.current), P = $n(`#${d.current} [data-combobox-option]`, I);
      E?.scrollIntoView && P[M]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
      return;
    }
    y.current = window.setTimeout(() => {
      const I = wn(h.current), P = $n(`#${d.current} [data-combobox-option]`, I), F = P.findIndex((H) => H.hasAttribute(`data-combobox-${M}`));
      f.current = F, E?.scrollIntoView && P[F]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
    }, 0);
  }, []), R = m.useCallback(() => {
    f.current = -1, j();
  }, [j]), B = m.useCallback(() => {
    const M = wn(h.current);
    $n(`#${d.current} [data-combobox-option]`, M)?.[f.current]?.click();
  }, []), z = m.useCallback((M) => {
    d.current = M;
  }, []), _ = m.useCallback(() => {
    v.current = window.setTimeout(() => p.current?.focus(), 0);
  }, []), D = m.useCallback(() => {
    g.current = window.setTimeout(() => h.current?.focus(), 0);
  }, []), V = m.useCallback(() => f.current, []);
  return m.useEffect(() => () => {
    window.clearTimeout(v.current), window.clearTimeout(g.current), window.clearTimeout(y.current);
  }, []), {
    dropdownOpened: l,
    openDropdown: w,
    closeDropdown: x,
    toggleDropdown: C,
    selectedOptionIndex: f.current,
    getSelectedOptionIndex: V,
    selectOption: k,
    selectFirstOption: T,
    selectActiveOption: N,
    selectNextOption: L,
    selectPreviousOption: O,
    resetSelectedOption: R,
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
const Q0 = {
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
}, ym = We((e, { size: t, dropdownPadding: n }) => ({
  options: {
    "--combobox-option-fz": si(t),
    "--combobox-option-padding": Je(t, "combobox-option-padding")
  },
  dropdown: {
    "--combobox-padding": n === void 0 ? void 0 : Xe(n),
    "--combobox-option-fz": si(t),
    "--combobox-option-padding": Je(t, "combobox-option-padding")
  }
})), Me = (e) => {
  const t = ie("Combobox", Q0, e), { classNames: n, styles: o, unstyled: r, children: s, store: a, vars: l, onOptionSubmit: c, onClose: d, size: f, dropdownPadding: p, resetSelectionOnOptionHover: h, __staticSelector: v, readOnly: g, attributes: y, floatingHeight: w, middlewares: x, ...C } = t, j = w === "viewport" ? {
    ...x,
    flip: !1,
    size: {
      ...typeof x?.size == "object" ? x.size : {},
      padding: typeof x?.size == "object" && x.size.padding !== void 0 ? x.size.padding : 10,
      apply: ({ availableHeight: T, availableWidth: $, elements: R, ...B }) => {
        R.floating.style.setProperty("--combobox-floating-max-height", `${T}px`);
        const z = x?.size;
        typeof z == "object" && z.apply ? z.apply({
          availableHeight: T,
          availableWidth: $,
          elements: R,
          ...B
        }) : z && Object.assign(R.floating.style, {
          maxWidth: `${$}px`,
          maxHeight: `${T}px`
        });
      }
    }
  } : x, k = zd(), N = a || k, L = _e({
    name: v || "Combobox",
    classes: kt,
    props: t,
    classNames: n,
    styles: o,
    unstyled: r,
    attributes: y,
    vars: l,
    varsResolver: ym
  }), O = () => {
    d?.(), N.closeDropdown();
  };
  return /* @__PURE__ */ i.jsx(q0, {
    value: {
      getStyles: L,
      store: N,
      onOptionSubmit: c,
      size: f,
      resetSelectionOnOptionHover: h,
      readOnly: g,
      floatingHeight: w
    },
    children: /* @__PURE__ */ i.jsx(Ft, {
      opened: N.dropdownOpened,
      ...C,
      middlewares: j,
      onChange: (T) => !T && O(),
      withRoles: !1,
      unstyled: r,
      children: s
    })
  });
}, ej = (e) => e;
Me.extend = ej;
Me.classes = kt;
Me.varsResolver = ym;
Me.displayName = "@mantine/core/Combobox";
Me.Target = bm;
Me.Dropdown = Td;
Me.Options = Dd;
Me.Option = $d;
Me.Search = Od;
Me.Empty = Rd;
Me.Chevron = Js;
Me.Footer = Id;
Me.Header = Ld;
Me.EventsTarget = gm;
Me.DropdownTarget = mm;
Me.Group = Ad;
Me.ClearButton = hm;
Me.HiddenInput = vm;
function xm({ children: e, role: t }) {
  const n = m.use(dw);
  return n ? /* @__PURE__ */ i.jsx("div", {
    role: t,
    "aria-labelledby": n.labelId,
    "aria-describedby": n.describedBy,
    children: e
  }) : /* @__PURE__ */ i.jsx(i.Fragment, { children: e });
}
const Fd = m.createContext(null), tj = { hiddenInputValuesSeparator: "," }, _d = ko(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, readOnly: l, name: c, hiddenInputValuesSeparator: d, hiddenInputProps: f, maxSelectedValues: p, disabled: h, ...v } = ie("CheckboxGroup", tj, e), [g, y] = xt({
    value: t,
    defaultValue: n,
    finalValue: [],
    onChange: o
  }), w = (j) => {
    const k = typeof j == "string" ? j : j.currentTarget.value;
    if (l) return;
    const N = g.includes(k);
    !N && p && g.length >= p || y(N ? g.filter((L) => L !== k) : [...g, k]);
  }, x = (j) => {
    if (h) return !0;
    if (!p) return !1;
    const k = g.includes(j), N = g.length >= p;
    return !k && N;
  }, C = g.join(d);
  return /* @__PURE__ */ i.jsx(Fd, {
    value: {
      value: g,
      onChange: w,
      size: r,
      isDisabled: x
    },
    children: /* @__PURE__ */ i.jsxs(Qt.Wrapper, {
      size: r,
      ...s,
      ...v,
      labelElement: "div",
      __staticSelector: "CheckboxGroup",
      children: [/* @__PURE__ */ i.jsx(xm, {
        role: "group",
        children: a
      }), /* @__PURE__ */ i.jsx("input", {
        type: "hidden",
        name: c,
        value: C,
        ...f
      })]
    })
  });
}));
_d.classes = Qt.Wrapper.classes;
_d.displayName = "@mantine/core/CheckboxGroup";
var wm = { card: "m_26775b0a" };
const jm = m.createContext(null), nj = { withBorder: !0 }, Sm = We((e, { radius: t }) => ({ card: { "--card-radius": Tt(t) } })), qi = ye((e) => {
  const t = ie("CheckboxCard", nj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: l, checked: c, mod: d, withBorder: f, value: p, onClick: h, defaultChecked: v, onChange: g, indeterminate: y, attributes: w, ...x } = t, C = _e({
    name: "CheckboxCard",
    classes: wm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: w,
    vars: l,
    varsResolver: Sm,
    rootSelector: "card"
  }), j = m.use(Fd), k = typeof c == "boolean" ? c : j ? j.value.includes(p || "") : void 0, [N, L] = xt({
    value: k,
    defaultValue: v,
    finalValue: !1,
    onChange: g
  });
  return /* @__PURE__ */ i.jsx(jm, {
    value: {
      checked: N,
      indeterminate: y
    },
    children: /* @__PURE__ */ i.jsx(En, {
      mod: [{
        "with-border": f,
        checked: N,
        indeterminate: y
      }, d],
      ...C("card"),
      ...x,
      role: "checkbox",
      "aria-checked": y ? "mixed" : N,
      onClick: (O) => {
        h?.(O), j?.onChange(p || ""), L(!N);
      }
    })
  });
});
qi.displayName = "@mantine/core/CheckboxCard";
qi.classes = wm;
qi.varsResolver = Sm;
var km = {
  indicator: "m_5e5256ee",
  icon: "m_1b1c543a",
  "indicator--outline": "m_76e20374"
};
const oj = {
  icon: Bp,
  variant: "filled",
  radius: "sm"
}, Cm = We((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const l = zi({
    color: n || e.primaryColor,
    theme: e
  }), c = l.isThemeColor && l.shade === void 0 ? `var(--mantine-color-${l.color}-outline)` : l.color;
  return { indicator: {
    "--checkbox-size": Je(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : Tt(t),
    "--checkbox-color": s === "outline" ? c : mt(n, e),
    "--checkbox-icon-color": r ? mt(r, e) : Gs(a, e) ? Gr({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), Wi = ye((e) => {
  const t = ie("CheckboxIndicator", oj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: l, icon: c, indeterminate: d, radius: f, color: p, iconColor: h, autoContrast: v, checked: g, mod: y, variant: w, disabled: x, attributes: C, ...j } = t, k = _e({
    name: "CheckboxIndicator",
    classes: km,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: C,
    vars: l,
    varsResolver: Cm,
    rootSelector: "indicator"
  }), N = m.use(jm), L = typeof d == "boolean" ? d : N?.indeterminate, O = typeof g == "boolean" || typeof d == "boolean" ? g || d : N?.checked || N?.indeterminate || !1;
  return /* @__PURE__ */ i.jsx(ae, {
    ...k("indicator", { variant: w }),
    variant: w,
    mod: [{
      checked: O,
      disabled: x
    }, y],
    ...j,
    children: /* @__PURE__ */ i.jsx(c, {
      indeterminate: L,
      ...k("icon")
    })
  });
});
Wi.displayName = "@mantine/core/CheckboxIndicator";
Wi.classes = km;
Wi.varsResolver = Cm;
var Em = {
  root: "m_5f75b09e",
  body: "m_5f6e695e",
  labelWrapper: "m_d3ea56bb",
  label: "m_8ee546b8",
  description: "m_328f68c0",
  error: "m_8e8a99cc"
};
const rj = Em;
function Bd({ __staticSelector: e, __stylesApiProps: t, className: n, classNames: o, styles: r, unstyled: s, children: a, label: l, description: c, id: d, disabled: f, error: p, size: h, labelPosition: v = "left", bodyElement: g = "div", labelElement: y = "label", variant: w, style: x, vars: C, mod: j, attributes: k, ...N }) {
  const L = _e({
    name: e,
    props: t,
    className: n,
    style: x,
    classes: Em,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: k
  }), O = c ? `${d}-description` : void 0, T = p && typeof p != "boolean" ? `${d}-error` : void 0;
  return /* @__PURE__ */ i.jsx(ae, {
    ...L("root"),
    __vars: {
      "--label-fz": si(h),
      "--label-lh": Je(h, "label-lh")
    },
    mod: [{ "label-position": v }, j],
    variant: w,
    size: h,
    ...N,
    children: /* @__PURE__ */ i.jsxs(ae, {
      component: g,
      htmlFor: g === "label" ? d : void 0,
      ...L("body"),
      children: [a, /* @__PURE__ */ i.jsxs("div", {
        ...L("labelWrapper"),
        "data-disabled": f || void 0,
        children: [
          l && /* @__PURE__ */ i.jsx(ae, {
            component: y,
            htmlFor: y === "label" ? d : void 0,
            ...L("label"),
            "data-disabled": f || void 0,
            children: l
          }),
          c && /* @__PURE__ */ i.jsx(Qt.Description, {
            id: O,
            size: h,
            __inheritStyles: !1,
            ...L("description"),
            children: c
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
Bd.displayName = "@mantine/core/InlineInput";
var Nm = {
  root: "m_bf2d988c",
  inner: "m_26062bec",
  input: "m_26063560",
  icon: "m_bf295423",
  "input--outline": "m_215c4542"
};
const sj = {
  labelPosition: "right",
  icon: Bp,
  withErrorStyles: !0,
  variant: "filled",
  radius: "sm"
}, Pm = We((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const l = zi({
    color: n || e.primaryColor,
    theme: e
  }), c = l.isThemeColor && l.shade === void 0 ? `var(--mantine-color-${l.color}-outline)` : l.color;
  return { root: {
    "--checkbox-size": Je(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : Tt(t),
    "--checkbox-color": s === "outline" ? c : mt(n, e),
    "--checkbox-icon-color": r ? mt(r, e) : Gs(a, e) ? Gr({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), bn = ye((e) => {
  const t = ie("Checkbox", sj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: l, color: c, label: d, id: f, size: p, radius: h, wrapperProps: v, checked: g, labelPosition: y, description: w, error: x, disabled: C, variant: j, indeterminate: k, icon: N, rootRef: L, iconColor: O, onChange: T, autoContrast: $, mod: R, attributes: B, readOnly: z, onClick: _, withErrorStyles: D, ref: V, ...M } = t, E = m.useRef(null), I = m.use(Fd), P = p || I?.size, F = _e({
    name: "Checkbox",
    props: t,
    classes: Nm,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: B,
    vars: l,
    varsResolver: Pm
  }), { styleProps: H, rest: A } = wh(M), U = on(f), J = [
    w ? `${U}-description` : void 0,
    x && typeof x != "boolean" ? `${U}-error` : void 0,
    A["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, te = {
    checked: I?.value.includes(A.value) ?? g,
    onChange: (fe) => {
      z || (I?.onChange(fe), T?.(fe));
    }
  }, se = I?.isDisabled?.(A.value) ?? !1, ue = C || se;
  return m.useEffect(() => {
    E.current && (E.current.indeterminate = k || !1, k ? E.current.setAttribute("data-indeterminate", "true") : E.current.removeAttribute("data-indeterminate"));
  }, [k]), /* @__PURE__ */ i.jsx(Bd, {
    ...F("root"),
    __staticSelector: "Checkbox",
    __stylesApiProps: t,
    id: U,
    size: P,
    labelPosition: y,
    label: d,
    description: w,
    error: x,
    disabled: ue,
    classNames: n,
    styles: s,
    unstyled: a,
    "data-checked": te.checked || g || void 0,
    variant: j,
    ref: L,
    mod: R,
    attributes: B,
    inert: A.inert,
    ...H,
    ...v,
    children: /* @__PURE__ */ i.jsxs(ae, {
      ...F("inner"),
      mod: { labelPosition: y },
      children: [/* @__PURE__ */ i.jsx(ae, {
        component: "input",
        id: U,
        ref: ot(E, V),
        mod: {
          error: !!x,
          "with-error-styles": D
        },
        ...F("input", {
          focusable: !0,
          variant: j
        }),
        ...A,
        ...te,
        "aria-describedby": J,
        disabled: ue,
        inert: A.inert,
        type: "checkbox",
        onClick: (fe) => {
          z && te.checked === void 0 && fe.preventDefault(), _?.(fe);
        }
      }), /* @__PURE__ */ i.jsx(N, {
        indeterminate: k,
        ...F("icon")
      })]
    })
  });
});
bn.classes = {
  ...Nm,
  ...rj
};
bn.varsResolver = Pm;
bn.displayName = "@mantine/core/Checkbox";
bn.Group = _d;
bn.Indicator = Wi;
bn.Card = qi;
function Es(e) {
  return "group" in e;
}
function Tm({ options: e, search: t, limit: n }) {
  const o = t.trim().toLowerCase(), r = [];
  for (let s = 0; s < e.length; s += 1) {
    const a = e[s];
    if (r.length === n) return r;
    Es(a) && r.push({
      group: a.group,
      items: Tm({
        options: a.items,
        search: t,
        limit: n - r.length
      })
    }), Es(a) || a.label.toLowerCase().includes(o) && r.push(a);
  }
  return r;
}
function aj(e) {
  if (e.length === 0) return !0;
  for (const t of e)
    if (!("group" in t) || t.items.length > 0) return !1;
  return !0;
}
function Rm(e, t = /* @__PURE__ */ new Set()) {
  if (Array.isArray(e))
    for (const n of e) if (Es(n)) Rm(n.items, t);
    else {
      if (typeof n.value > "u") throw new Error("[@mantine/core] Each option must have value property");
      if (t.has(n.value)) throw new Error(`[@mantine/core] Duplicate options are not supported. Option with value "${n.value}" was provided more than once`);
      t.add(n.value);
    }
}
function ij(e, t) {
  return Array.isArray(e) ? e.includes(t) : e === t;
}
function Mm({ data: e, withCheckIcon: t, withAlignedLabels: n, value: o, checkIconPosition: r, unstyled: s, renderOption: a }) {
  if (!Es(e)) {
    const c = ij(o, e.value), d = t && (c ? /* @__PURE__ */ i.jsx(Vp, { className: kt.optionsDropdownCheckIcon }) : n ? /* @__PURE__ */ i.jsx("div", { className: kt.optionsDropdownCheckPlaceholder }) : null), f = /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
      r === "left" && d,
      /* @__PURE__ */ i.jsx("span", { children: e.label }),
      r === "right" && d
    ] });
    return /* @__PURE__ */ i.jsx(Me.Option, {
      value: e.value,
      disabled: e.disabled,
      className: Kn({ [kt.optionsDropdownOption]: !s }),
      "data-reverse": r === "right" || void 0,
      "data-checked": c || void 0,
      "aria-selected": c,
      active: c,
      children: typeof a == "function" ? a({
        option: e,
        checked: c
      }) : f
    });
  }
  const l = e.items.map((c) => /* @__PURE__ */ i.jsx(Mm, {
    data: c,
    value: o,
    unstyled: s,
    withCheckIcon: t,
    withAlignedLabels: n,
    checkIconPosition: r,
    renderOption: a
  }, `${c.value}`));
  return /* @__PURE__ */ i.jsx(Me.Group, {
    label: e.group,
    children: l
  });
}
function lj({ data: e, hidden: t, hiddenWhenEmpty: n, filter: o, search: r, limit: s, maxDropdownHeight: a, floatingHeight: l, withScrollArea: c = !0, filterOptions: d = !0, withCheckIcon: f = !1, withAlignedLabels: p = !1, value: h, checkIconPosition: v, nothingFoundMessage: g, unstyled: y, labelId: w, renderOption: x, scrollAreaProps: C, "aria-label": j }) {
  const k = Kt();
  Rm(e);
  const N = typeof r == "string" ? (o || Tm)({
    options: e,
    search: d ? r : "",
    limit: s ?? 1 / 0
  }) : e, L = aj(N), O = N.map((T, $) => /* @__PURE__ */ i.jsx(Mm, {
    data: T,
    withCheckIcon: f,
    withAlignedLabels: p,
    value: h,
    checkIconPosition: v,
    unstyled: y,
    renderOption: x
  }, Es(T) ? `group-${typeof T.group == "string" ? T.group : $}` : `${T.value}`));
  return /* @__PURE__ */ i.jsx(Me.Dropdown, {
    hidden: t || n && L,
    "data-composed": !0,
    children: /* @__PURE__ */ i.jsxs(Me.Options, {
      labelledBy: w,
      "aria-label": j,
      children: [c ? /* @__PURE__ */ i.jsx(Rn.Autosize, {
        mah: (l ?? k.floatingHeight) === "viewport" ? "var(--combobox-floating-options-max-height)" : a ?? 220,
        type: "scroll",
        scrollbarSize: "var(--combobox-padding)",
        offsetScrollbars: "y",
        ...C,
        children: O
      }) : O, L && g && /* @__PURE__ */ i.jsx(Me.Empty, { children: g })]
    })
  });
}
function cj(e) {
  const t = e.currentTarget;
  return wn(t).activeElement !== t;
}
var Im = {
  root: "m_de3d2490",
  colorOverlay: "m_862f3d1b",
  shadowOverlay: "m_98ae7f22",
  alphaOverlay: "m_95709ac0",
  childrenOverlay: "m_93e74e3"
};
const df = { withShadow: !0 }, Am = We((e, { radius: t, size: n }) => ({ root: {
  "--cs-radius": t === void 0 ? void 0 : Tt(t),
  "--cs-size": Xe(n)
} })), er = yh((e) => {
  const t = ie("ColorSwatch", df, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: l, color: c, radius: d, withShadow: f, children: p, attributes: h, ...v } = ie("ColorSwatch", df, t), g = _e({
    name: "ColorSwatch",
    props: t,
    classes: Im,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: h,
    vars: l,
    varsResolver: Am
  });
  return /* @__PURE__ */ i.jsxs(ae, {
    ...g("root", { focusable: !0 }),
    ...v,
    children: [
      /* @__PURE__ */ i.jsx("span", { ...g("alphaOverlay") }),
      f && /* @__PURE__ */ i.jsx("span", { ...g("shadowOverlay") }),
      /* @__PURE__ */ i.jsx("span", { ...g("colorOverlay", { style: { backgroundColor: c } }) }),
      /* @__PURE__ */ i.jsx("span", {
        ...g("childrenOverlay"),
        children: p
      })
    ]
  });
});
er.classes = Im;
er.varsResolver = Am;
er.displayName = "@mantine/core/ColorSwatch";
function Jt(e, t = 0, n = 10 ** t) {
  return Math.round(n * e) / n;
}
function dj({ h: e, s: t, l: n, a: o }) {
  const r = t * ((n < 50 ? n : 100 - n) / 100);
  return {
    h: e,
    s: r > 0 ? 2 * r / (n + r) * 100 : 0,
    v: n + r,
    a: o
  };
}
const uj = {
  grad: 360 / 400,
  turn: 360,
  rad: 360 / (Math.PI * 2)
};
function fj(e, t = "deg") {
  return Number(e) * (uj[t] || 1);
}
const pj = /hsla?\(?\s*(-?\d*\.?\d+)(deg|rad|grad|turn)?[,\s]+(-?\d*\.?\d+)%?[,\s]+(-?\d*\.?\d+)%?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function uf(e) {
  const t = pj.exec(e);
  return t ? dj({
    h: fj(t[1], t[2]),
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
function hc({ r: e, g: t, b: n, a: o }) {
  const r = Math.max(e, t, n), s = r - Math.min(e, t, n), a = s ? r === e ? (t - n) / s : r === t ? 2 + (n - e) / s : 4 + (e - t) / s : 0;
  return {
    h: Jt(60 * (a < 0 ? a + 6 : a), 3),
    s: Jt(r ? s / r * 100 : 0, 3),
    v: Jt(r / 255 * 100, 3),
    a: o
  };
}
function mc(e) {
  const t = e[0] === "#" ? e.slice(1) : e;
  return t.length === 3 ? hc({
    r: parseInt(t[0] + t[0], 16),
    g: parseInt(t[1] + t[1], 16),
    b: parseInt(t[2] + t[2], 16),
    a: 1
  }) : hc({
    r: parseInt(t.slice(0, 2), 16),
    g: parseInt(t.slice(2, 4), 16),
    b: parseInt(t.slice(4, 6), 16),
    a: 1
  });
}
function hj(e) {
  const t = e[0] === "#" ? e.slice(1) : e, n = (s) => Jt(parseInt(s, 16) / 255, 3);
  if (t.length === 4) {
    const s = t.slice(0, 3), a = n(t[3] + t[3]);
    return {
      ...mc(s),
      a
    };
  }
  const o = t.slice(0, 6), r = n(t.slice(6, 8));
  return {
    ...mc(o),
    a: r
  };
}
const mj = /rgba?\(?\s*(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function ff(e) {
  const t = mj.exec(e);
  return t ? hc({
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
const Lm = {
  hex: /^#?([0-9A-F]{3}){1,2}$/i,
  hexa: /^#?([0-9A-F]{4}){1,2}$/i,
  rgb: /^rgb\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  rgba: /^rgba\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  hsl: /hsl\(\s*(\d+)\s*,\s*(\d+(?:\.\d+)?%)\s*,\s*(\d+(?:\.\d+)?%)\)/i,
  hsla: /^hsla\((\d+),\s*([\d.]+)%,\s*([\d.]+)%,\s*(\d*(?:\.\d+)?)\)$/i
}, gj = {
  hex: mc,
  hexa: hj,
  rgb: ff,
  rgba: ff,
  hsl: uf,
  hsla: uf
};
function hs(e) {
  for (const [, t] of Object.entries(Lm)) if (t.test(e)) return !0;
  return !1;
}
function Mo(e) {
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
  for (const [n, o] of Object.entries(Lm)) if (o.test(t)) return gj[n](t);
  return {
    h: 0,
    s: 0,
    v: 0,
    a: 1
  };
}
const Ki = m.createContext(null);
function Vd({ position: e, ...t }) {
  return /* @__PURE__ */ i.jsx(ae, {
    __vars: {
      "--thumb-y-offset": `${e.y * 100}%`,
      "--thumb-x-offset": `${e.x * 100}%`
    },
    ...t
  });
}
Vd.displayName = "@mantine/core/ColorPickerThumb";
var Gi = {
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
const Yr = ye((e) => {
  const t = ie("ColorSlider", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: l, onChange: c, onChangeEnd: d, maxValue: f, round: p, size: h = "md", focusable: v = !0, value: g, overlays: y, thumbColor: w = "transparent", onScrubStart: x, onScrubEnd: C, __staticSelector: j = "ColorPicker", attributes: k, ref: N, ...L } = t, O = _e({
    name: j,
    classes: Gi,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    rootSelector: "slider"
  }), T = m.use(Ki)?.getStyles || O, $ = Qo(), [R, B] = m.useState({
    y: 0,
    x: g / f
  }), z = m.useRef(R), _ = (I) => p ? Math.round(I * f) : I * f, { ref: D } = Ch(({ x: I, y: P }) => {
    z.current = {
      x: I,
      y: P
    }, c?.(_(I));
  }, {
    onScrubEnd: () => {
      const { x: I } = z.current;
      d?.(_(I)), C?.();
    },
    onScrubStart: x
  });
  Tr(() => {
    B({
      y: 0,
      x: g / f
    });
  }, [g]);
  const V = (I, P) => {
    I.preventDefault();
    const F = kh(P);
    c?.(_(F.x)), d?.(_(F.x));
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
    ref: ot(D, N),
    ...T("slider"),
    size: h,
    role: "slider",
    "aria-valuenow": g,
    "aria-valuemax": f,
    "aria-valuemin": 0,
    tabIndex: v ? 0 : -1,
    onKeyDown: M,
    "data-focus-ring": $.focusRing,
    __vars: { "--cp-thumb-size": `var(--cp-thumb-size-${h})` },
    children: [E, /* @__PURE__ */ i.jsx(Vd, {
      position: R,
      ...T("thumb", { style: {
        top: Xe(1),
        background: w
      } })
    })]
  });
});
Yr.displayName = "@mantine/core/ColorSlider";
Yr.classes = Gi;
const vj = { __staticSelector: "AlphaSlider" }, Hd = ye((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = ie("AlphaSlider", vj, e);
  return /* @__PURE__ */ i.jsx(Yr, {
    ...s,
    value: t,
    onChange: (a) => n?.(Jt(a, 2)),
    onChangeEnd: (a) => o?.(Jt(a, 2)),
    maxValue: 1,
    round: !1,
    "data-alpha": !0,
    overlays: [
      {
        backgroundImage: "linear-gradient(45deg, var(--slider-checkers) 25%, transparent 25%), linear-gradient(-45deg, var(--slider-checkers) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, var(--slider-checkers) 75%), linear-gradient(-45deg, var(--mantine-color-body) 75%, var(--slider-checkers) 75%)",
        backgroundSize: `${Xe(8)} ${Xe(8)}`,
        backgroundPosition: `0 0, 0 ${Xe(4)}, ${Xe(4)} ${Xe(-4)}, ${Xe(-4)} 0`
      },
      { backgroundImage: `linear-gradient(90deg, transparent, ${r})` },
      { boxShadow: `rgba(0, 0, 0, .1) 0 0 0 ${Xe(1)} inset, rgb(0, 0, 0, .15) 0 0 ${Xe(4)} inset` }
    ]
  });
});
Hd.displayName = "@mantine/core/AlphaSlider";
Hd.classes = Yr.classes;
function $m({ h: e, s: t, v: n, a: o }) {
  const r = e / 360 * 6, s = t / 100, a = n / 100, l = Math.floor(r), c = a * (1 - s), d = a * (1 - (r - l) * s), f = a * (1 - (1 - r + l) * s), p = l % 6;
  return {
    r: Jt([
      a,
      d,
      c,
      c,
      f,
      a
    ][p] * 255),
    g: Jt([
      f,
      a,
      a,
      d,
      c,
      c
    ][p] * 255),
    b: Jt([
      c,
      c,
      f,
      a,
      a,
      d
    ][p] * 255),
    a: Jt(o, 2)
  };
}
function pf(e, t) {
  const { r: n, g: o, b: r, a: s } = $m(e);
  return t ? `rgba(${n}, ${o}, ${r}, ${Jt(s, 2)})` : `rgb(${n}, ${o}, ${r})`;
}
function hf({ h: e, s: t, v: n, a: o }, r) {
  const s = (200 - t) * n / 100, a = {
    h: Math.round(e),
    s: Math.round(s > 0 && s < 200 ? t * n / 100 / (s <= 100 ? s : 200 - s) * 100 : 0),
    l: Math.round(s / 2)
  };
  return r ? `hsla(${a.h}, ${a.s}%, ${a.l}%, ${Jt(o, 2)})` : `hsl(${a.h}, ${a.s}%, ${a.l}%)`;
}
function za(e) {
  const t = e.toString(16);
  return t.length < 2 ? `0${t}` : t;
}
function Dm(e) {
  const { r: t, g: n, b: o } = $m(e);
  return `#${za(t)}${za(n)}${za(o)}`;
}
function bj(e) {
  const t = Math.round(e.a * 255);
  return `${Dm(e)}${za(t)}`;
}
const Ol = {
  hex: Dm,
  hexa: (e) => bj(e),
  rgb: (e) => pf(e, !1),
  rgba: (e) => pf(e, !0),
  hsl: (e) => hf(e, !1),
  hsla: (e) => hf(e, !0)
};
function cn(e, t) {
  return t ? e in Ol ? Ol[e](t) : Ol.hex(t) : "#000000";
}
const yj = { __staticSelector: "HueSlider" }, Ud = ye((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = ie("HueSlider", yj, e);
  return /* @__PURE__ */ i.jsx(Yr, {
    ...s,
    value: t,
    onChange: n,
    onChangeEnd: o,
    maxValue: 360,
    thumbColor: `hsl(${t}, 100%, 50%)`,
    round: !0,
    "data-hue": !0,
    overlays: [{ backgroundImage: "linear-gradient(to right,hsl(0,100%,50%),hsl(60,100%,50%),hsl(120,100%,50%),hsl(170,100%,50%),hsl(240,100%,50%),hsl(300,100%,50%),hsl(360,100%,50%))" }, { boxShadow: `rgba(0, 0, 0, .1) 0 0 0 ${Xe(1)} inset, rgb(0, 0, 0, .15) 0 0 ${Xe(4)} inset` }]
  });
});
Ud.displayName = "@mantine/core/HueSlider";
Ud.classes = Yr.classes;
function Om({ className: e, onChange: t, onChangeEnd: n, value: o, saturationLabel: r, focusable: s = !0, size: a, color: l, onScrubStart: c, onScrubEnd: d, ...f }) {
  const { getStyles: p } = m.use(Ki), [h, v] = m.useState({
    x: o.s / 100,
    y: 1 - o.v / 100
  }), g = m.useRef(h), { ref: y } = Ch(({ x: C, y: j }) => {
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
    onScrubStart: c
  });
  m.useEffect(() => {
    v({
      x: o.s / 100,
      y: 1 - o.v / 100
    });
  }, [o.s, o.v]);
  const w = (C, j) => {
    C.preventDefault();
    const k = kh(j);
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
  return /* @__PURE__ */ i.jsxs(ae, {
    ...p("saturation"),
    ref: y,
    ...f,
    role: "slider",
    "aria-label": r,
    "aria-valuenow": h.x,
    "aria-valuetext": cn("rgba", o),
    tabIndex: s ? 0 : -1,
    onKeyDown: x,
    children: [
      /* @__PURE__ */ i.jsx("div", { ...p("saturationOverlay", { style: { backgroundColor: `hsl(${o.h}, 100%, 50%)` } }) }),
      /* @__PURE__ */ i.jsx("div", { ...p("saturationOverlay", { style: { backgroundImage: "linear-gradient(90deg, #fff, transparent)" } }) }),
      /* @__PURE__ */ i.jsx("div", { ...p("saturationOverlay", { style: { backgroundImage: "linear-gradient(0deg, #000, transparent)" } }) }),
      /* @__PURE__ */ i.jsx(Vd, {
        position: h,
        ...p("thumb", { style: { backgroundColor: l } })
      })
    ]
  });
}
Om.displayName = "@mantine/core/Saturation";
function zm({ className: e, datatype: t, setValue: n, onChangeEnd: o, size: r, focusable: s, data: a, swatchesPerRow: l, value: c, ...d }) {
  const f = m.use(Ki), p = a.map((h, v) => /* @__PURE__ */ m.createElement(er, {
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
  }, c === h && /* @__PURE__ */ i.jsx(Vp, {
    size: "35%",
    color: uw(h) < 0.5 ? "white" : "black"
  })));
  return /* @__PURE__ */ i.jsx(ae, {
    ...f.getStyles("swatches"),
    ...d,
    children: p
  });
}
zm.displayName = "@mantine/core/Swatches";
const xj = {
  swatchesPerRow: 7,
  withPicker: !0,
  focusable: !0,
  size: "md",
  __staticSelector: "ColorPicker"
}, Fm = We((e, { size: t, swatchesPerRow: n }) => ({ wrapper: {
  "--cp-preview-size": Je(t, "cp-preview-size"),
  "--cp-width": Je(t, "cp-width"),
  "--cp-body-spacing": Ot(t),
  "--cp-swatch-size": `${100 / n}%`,
  "--cp-thumb-size": Je(t, "cp-thumb-size"),
  "--cp-saturation-height": Je(t, "cp-saturation-height")
} })), Yi = ye((e) => {
  const t = ie("ColorPicker", xj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: l, format: c = "hex", value: d, defaultValue: f, onChange: p, onChangeEnd: h, withPicker: v, size: g, saturationLabel: y, hueLabel: w, alphaLabel: x, focusable: C, swatches: j, swatchesPerRow: k, fullWidth: N, onColorSwatchClick: L, __staticSelector: O, mod: T, attributes: $, name: R, hiddenInputProps: B, ...z } = t, _ = _e({
    name: O,
    props: t,
    classes: Gi,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: $,
    rootSelector: "wrapper",
    vars: l,
    varsResolver: Fm
  }), D = m.useRef(c || "hex"), V = m.useRef(""), M = m.useRef(-1), E = m.useRef(!1), I = c === "hexa" || c === "rgba" || c === "hsla", [P, F, H] = xt({
    value: d,
    defaultValue: f,
    finalValue: "#FFFFFF",
    onChange: p
  }), [A, U] = m.useState(Mo(P)), J = () => {
    window.clearTimeout(M.current), E.current = !0;
  }, te = () => {
    window.clearTimeout(M.current), M.current = window.setTimeout(() => {
      E.current = !1;
    }, 200);
  }, se = (ue) => {
    U((fe) => {
      const Ee = {
        ...fe,
        ...ue
      };
      return V.current = cn(D.current, Ee), Ee;
    }), F(V.current);
  };
  return Tr(() => {
    typeof d == "string" && hs(d) && !E.current && U(Mo(d));
  }, [d]), Tr(() => {
    D.current = c || "hex", F(cn(D.current, A));
  }, [c]), /* @__PURE__ */ i.jsx(Ki, {
    value: {
      getStyles: _,
      unstyled: a
    },
    children: /* @__PURE__ */ i.jsxs(ae, {
      ..._("wrapper"),
      size: g,
      mod: [{ "full-width": N }, T],
      ...z,
      children: [
        R && /* @__PURE__ */ i.jsx("input", {
          type: "hidden",
          name: R,
          value: P,
          ...B
        }),
        v && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [/* @__PURE__ */ i.jsx(Om, {
          value: A,
          onChange: se,
          onChangeEnd: ({ s: ue, v: fe }) => h?.(cn(D.current, {
            ...A,
            s: ue,
            v: fe
          })),
          color: P,
          size: g,
          focusable: C,
          saturationLabel: y,
          onScrubStart: J,
          onScrubEnd: te
        }), /* @__PURE__ */ i.jsxs("div", {
          ..._("body"),
          children: [/* @__PURE__ */ i.jsxs("div", {
            ..._("sliders"),
            children: [/* @__PURE__ */ i.jsx(Ud, {
              value: A.h,
              onChange: (ue) => se({ h: ue }),
              onChangeEnd: (ue) => h?.(cn(D.current, {
                ...A,
                h: ue
              })),
              size: g,
              focusable: C,
              "aria-label": w,
              onScrubStart: J,
              onScrubEnd: te
            }), I && /* @__PURE__ */ i.jsx(Hd, {
              value: A.a,
              onChange: (ue) => se({ a: ue }),
              onChangeEnd: (ue) => {
                h?.(cn(D.current, {
                  ...A,
                  a: ue
                }));
              },
              size: g,
              color: cn("hex", A),
              focusable: C,
              "aria-label": x,
              onScrubStart: J,
              onScrubEnd: te
            })]
          }), I && /* @__PURE__ */ i.jsx(er, {
            color: P,
            radius: "sm",
            size: "var(--cp-preview-size)",
            ..._("preview")
          })]
        })] }),
        Array.isArray(j) && /* @__PURE__ */ i.jsx(zm, {
          data: j,
          swatchesPerRow: k,
          focusable: C,
          setValue: F,
          value: P,
          onChangeEnd: (ue) => {
            const fe = cn(c, Mo(ue));
            L?.(fe), h?.(fe), H || U(Mo(ue));
          }
        })
      ]
    })
  });
});
Yi.classes = Gi;
Yi.varsResolver = Fm;
Yi.displayName = "@mantine/core/ColorPicker";
function wj({ style: e, ...t }) {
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
var mf = {
  eyeDropperIcon: "m_b077c2bc",
  eyeDropperButton: "m_66a028b5",
  colorPreview: "m_c5ccdcab",
  dropdown: "m_5ece2cd7"
};
const gf = {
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
}, _m = We((e, { size: t }) => ({
  eyeDropperIcon: { "--ci-eye-dropper-icon-size": Je(t, "ci-eye-dropper-icon-size") },
  eyeDropperButton: { "--ci-button-size": Je(t, "ci-button-size") },
  colorPreview: { "--ci-preview-size": Je(t, "ci-preview-size") }
})), Zs = ye((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "ColorInput"
  ], gf, e), { classNames: n, styles: o, unstyled: r, disallowInput: s, fixOnBlur: a, popoverProps: l, withPreview: c, withEyeDropper: d, eyeDropperIcon: f, closeOnColorSwatchClick: p, eyeDropperButtonProps: h, value: v, defaultValue: g, onChange: y, onChangeEnd: w, onClick: x, onFocus: C, onBlur: j, inputProps: k, format: N = "hex", wrapperProps: L, readOnly: O, withPicker: T, swatches: $, disabled: R, leftSection: B, rightSection: z, swatchesPerRow: _, fullWidth: D, ...V } = pw("ColorInput", gf, e), M = _e({
    name: "ColorInput",
    props: t,
    classes: mf,
    classNames: n,
    styles: o,
    unstyled: r,
    rootSelector: "wrapper",
    vars: t.vars,
    varsResolver: _m
  }), { resolvedClassNames: E, resolvedStyles: I } = Fi({
    classNames: n,
    styles: o,
    props: t
  }), [P, F] = m.useState(!1), [H, A] = m.useState(""), [U, J] = xt({
    value: v,
    defaultValue: g,
    finalValue: "",
    onChange: y
  }), { supported: te, open: se } = Nw(), ue = /* @__PURE__ */ i.jsx(mn, {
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
        const le = cn(N, Mo(G.sRGBHex));
        J(le), w?.(le);
      }
    }).catch(() => {
    }),
    children: f || /* @__PURE__ */ i.jsx(wj, { ...M("eyeDropperIcon") })
  }), fe = (G) => {
    C?.(G), F(!0);
  }, Ee = (G) => {
    a && J(H), j?.(G), F(!1);
  }, ne = (G) => {
    x?.(G), F(!0);
  };
  return m.useEffect(() => {
    (hs(U) || U.trim() === "") && A(U);
  }, [U]), Tr(() => {
    hs(U) && J(cn(N, Mo(U)));
  }, [N]), /* @__PURE__ */ i.jsx(Qt.Wrapper, {
    ...L,
    classNames: E,
    styles: I,
    __staticSelector: "ColorInput",
    children: /* @__PURE__ */ i.jsxs(Ft, {
      __staticSelector: "ColorInput",
      position: "bottom-start",
      offset: 5,
      opened: P,
      width: D ? "target" : void 0,
      ...l,
      classNames: E,
      styles: I,
      unstyled: r,
      withRoles: !1,
      disabled: O || T === !1 && (!Array.isArray($) || $.length === 0),
      children: [/* @__PURE__ */ i.jsx(Ft.Target, { children: /* @__PURE__ */ i.jsx(Qt, {
        autoComplete: "off",
        ...V,
        ...k,
        classNames: E,
        styles: I,
        disabled: R,
        __staticSelector: "ColorInput",
        onFocus: fe,
        onBlur: Ee,
        onClick: ne,
        spellCheck: !1,
        value: U,
        onChange: (G) => {
          const le = G.currentTarget.value;
          J(le), hs(le) && w?.(cn(N, Mo(le)));
        },
        leftSection: B || (c ? /* @__PURE__ */ i.jsx(er, {
          color: hs(U) ? U : "#fff",
          size: "var(--ci-preview-size)",
          ...M("colorPreview")
        }) : null),
        readOnly: s || O,
        pointer: s,
        unstyled: r,
        rightSection: z || (d && !R && !O && te ? ue : null)
      }) }), /* @__PURE__ */ i.jsx(Ft.Dropdown, {
        onMouseDown: (G) => G.preventDefault(),
        className: mf.dropdown,
        children: /* @__PURE__ */ i.jsx(Yi, {
          __staticSelector: "ColorInput",
          value: U,
          onChange: J,
          onChangeEnd: w,
          format: N,
          swatches: $,
          swatchesPerRow: _,
          withPicker: T,
          size: k.size,
          focusable: !1,
          unstyled: r,
          styles: I,
          classNames: E,
          onColorSwatchClick: () => p && F(!1),
          attributes: L.attributes,
          fullWidth: D
        })
      })]
    })
  });
});
Zs.classes = Wt.classes;
Zs.varsResolver = _m;
Zs.displayName = "@mantine/core/ColorInput";
var Bm = {
  root: "m_3eebeb36",
  label: "m_9e365f20"
};
const jj = { orientation: "horizontal" }, Vm = We((e, { color: t, variant: n, size: o }) => ({ root: {
  "--divider-color": t ? mt(t, e) : void 0,
  "--divider-border-style": n,
  "--divider-size": Je(o, "divider-size")
} })), Xi = ye((e) => {
  const t = ie("Divider", jj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: l, color: c, orientation: d, label: f, labelPosition: p, mod: h, attributes: v, ...g } = t, y = _e({
    name: "Divider",
    classes: Bm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: v,
    vars: l,
    varsResolver: Vm
  });
  return /* @__PURE__ */ i.jsx(ae, {
    mod: [{
      orientation: d,
      withLabel: !!f
    }, h],
    role: "separator",
    ...y("root"),
    ...g,
    children: f && /* @__PURE__ */ i.jsx(ae, {
      component: "span",
      mod: { position: p },
      ...y("label"),
      children: f
    })
  });
});
Xi.classes = Bm;
Xi.varsResolver = Vm;
Xi.displayName = "@mantine/core/Divider";
const Hm = ko((e) => {
  const { onChange: t, children: n, multiple: o, accept: r, name: s, form: a, resetRef: l, disabled: c, capture: d, inputProps: f, ref: p, ...h } = ie("FileButton", null, e), v = m.useRef(null), g = () => {
    !c && v.current?.click();
  }, y = (x) => {
    if (x.currentTarget.files === null) return t(o ? [] : null);
    t(o ? Array.from(x.currentTarget.files) : x.currentTarget.files[0] || null);
  };
  return Hp(l, () => {
    v.current && (v.current.value = "");
  }), /* @__PURE__ */ i.jsxs(i.Fragment, { children: [/* @__PURE__ */ i.jsx("input", {
    style: { display: "none" },
    type: "file",
    accept: r,
    multiple: o,
    onChange: y,
    ref: ot(p, v),
    name: s,
    form: a,
    capture: d,
    ...f
  }), n({
    onClick: g,
    ...h
  })] });
});
Hm.displayName = "@mantine/core/FileButton";
const Sj = ({ value: e }) => /* @__PURE__ */ i.jsx("div", {
  style: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },
  children: Array.isArray(e) ? e.map((t) => t.name).join(", ") : e?.name
}), kj = {
  valueComponent: Sj,
  size: "sm"
}, Ji = ko((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "FileInput"
  ], kj, e), { unstyled: n, vars: o, onChange: r, value: s, defaultValue: a, multiple: l, accept: c, name: d, form: f, valueComponent: p, clearable: h, clearSectionMode: v, clearButtonProps: g, readOnly: y, capture: w, fileInputProps: x, rightSection: C, size: j, placeholder: k, component: N, resetRef: L, classNames: O, styles: T, attributes: $, ...R } = t, B = m.useRef(null), { resolvedClassNames: z, resolvedStyles: _ } = Fi({
    classNames: O,
    styles: T,
    props: t
  }), [D, V] = xt({
    value: s,
    defaultValue: a,
    onChange: r,
    finalValue: l ? [] : null
  }), M = Array.isArray(D) ? D.length !== 0 : D !== null, E = /* @__PURE__ */ i.jsx(Oi, {
    ...g,
    variant: "subtle",
    onClick: () => V(l ? [] : null),
    size: j,
    unstyled: n
  }), I = h && M && !y;
  return m.useEffect(() => {
    (Array.isArray(D) && D.length === 0 || D === null) && B.current?.();
  }, [D]), /* @__PURE__ */ i.jsx(Hm, {
    onChange: V,
    multiple: l,
    accept: c,
    name: d,
    form: f,
    resetRef: ot(B, L),
    disabled: y,
    capture: w,
    inputProps: x,
    children: (P) => /* @__PURE__ */ i.jsx(Wt, {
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
        classNames: z,
        styles: _,
        attributes: $,
        children: k
      })
    })
  });
});
Ji.classes = Wt.classes;
Ji.displayName = "@mantine/core/FileInput";
const Cj = [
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
], vf = {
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
function bf(e) {
  Object.keys(vf).forEach((t) => {
    e.style.setProperty(t, vf[t], "important");
  });
}
function Ej(e) {
  const t = window.getComputedStyle(e);
  if (t === null) return null;
  const n = {};
  for (const o of Cj) n[o] = t[o];
  return n.boxSizing === "" ? null : {
    sizingStyle: n,
    paddingSize: parseFloat(n.paddingBottom) + parseFloat(n.paddingTop),
    borderSize: parseFloat(n.borderBottomWidth) + parseFloat(n.borderTopWidth)
  };
}
let it = null;
function Nj(e, t, n = 1, o = 1 / 0) {
  it || (it = document.createElement("textarea"), it.setAttribute("tabindex", "-1"), it.setAttribute("aria-hidden", "true"), it.setAttribute("aria-label", "autosize measurement"), bf(it)), it.parentNode === null && document.body.appendChild(it);
  const { paddingSize: r, borderSize: s, sizingStyle: a } = e, { boxSizing: l } = a;
  Object.keys(a).forEach((h) => {
    it.style[h] = a[h];
  }), bf(it), it.value = t;
  let c = l === "border-box" ? it.scrollHeight + s : it.scrollHeight - r;
  it.value = t, c = l === "border-box" ? it.scrollHeight + s : it.scrollHeight - r, it.value = "x";
  const d = it.scrollHeight - r;
  let f = d * n;
  l === "border-box" && (f = f + r + s), c = Math.max(f, c);
  let p = d * o;
  return l === "border-box" && (p = p + r + s), c = Math.min(p, c), [c, d];
}
function Pj({ maxRows: e, minRows: t, onChange: n, ref: o, ...r }) {
  const s = r.value !== void 0, a = m.useRef(null), l = ot(a, o), c = m.useRef(0), d = m.useRef(0), f = () => {
    const v = a.current;
    if (!v) return;
    const g = Ej(v);
    if (!g) return;
    const [y] = Nj(g, v.value || v.placeholder || "x", t, e);
    c.current !== y && (c.current = y, v.style.setProperty("height", `${y}px`, "important"));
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
    const y = new ResizeObserver(() => {
      a.current && a.current.offsetWidth !== d.current && (d.current = a.current.offsetWidth, cancelAnimationFrame(g), g = requestAnimationFrame(p));
    });
    return y.observe(v), () => {
      cancelAnimationFrame(g), y.disconnect();
    };
  }, []), m.useEffect(() => {
    const v = () => f();
    return document.fonts.addEventListener("loadingdone", v), () => document.fonts.removeEventListener("loadingdone", v);
  }, []), m.useEffect(() => {
    const v = (g) => {
      if (a.current?.form === g.target && !s) {
        const y = a.current.value;
        requestAnimationFrame(() => {
          a.current && y !== a.current.value && f();
        });
      }
    };
    return document.body.addEventListener("reset", v), () => document.body.removeEventListener("reset", v);
  }, [s]), /* @__PURE__ */ i.jsx("textarea", {
    rows: t,
    ...r,
    onChange: h,
    ref: l
  });
}
const Vo = ye((e) => {
  const { autosize: t, maxRows: n, minRows: o, __staticSelector: r, resize: s, bottomSection: a, bottomSectionProps: l, ...c } = ie([
    "Input",
    "InputWrapper",
    "Textarea"
  ], null, e), d = t && Eh() !== "test", f = d ? {
    maxRows: n,
    minRows: o
  } : {};
  return /* @__PURE__ */ i.jsx(Wt, {
    component: d ? Pj : "textarea",
    ...c,
    __staticSelector: r || "Textarea",
    __bottomSection: a,
    __bottomSectionProps: l,
    multiline: !0,
    "data-no-overflow": t && n === void 0 || void 0,
    __vars: { "--input-resize": s },
    ...f
  });
});
Vo.classes = Wt.classes;
Vo.displayName = "@mantine/core/Textarea";
const [Tj, Xr] = Zn("Modal component was not found in tree");
var eo = {
  root: "m_9df02822",
  content: "m_54c44539",
  inner: "m_1f958f16",
  header: "m_d0e2b9cd"
};
const Zi = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalBody", null, e), l = Xr();
  return /* @__PURE__ */ i.jsx(Jh, {
    ...l.getStyles("body", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Zi.classes = eo;
Zi.displayName = "@mantine/core/ModalBody";
const Qi = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalCloseButton", null, e), l = Xr();
  return /* @__PURE__ */ i.jsx(Zh, {
    ...l.getStyles("close", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Qi.classes = eo;
Qi.displayName = "@mantine/core/ModalCloseButton";
const el = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, __hidden: l, ...c } = ie("ModalContent", null, e), d = Xr(), f = d.scrollAreaComponent || O0;
  return /* @__PURE__ */ i.jsx(Qh, {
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
    "data-hidden": l || void 0,
    ...c,
    children: /* @__PURE__ */ i.jsx(f, {
      style: { maxHeight: d.fullScreen ? "100dvh" : `calc(100dvh - (${Xe(d.yOffset)} * 2))` },
      children: a
    })
  });
});
el.classes = eo;
el.displayName = "@mantine/core/ModalContent";
const tl = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalHeader", null, e), l = Xr();
  return /* @__PURE__ */ i.jsx(em, {
    ...l.getStyles("header", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
tl.classes = eo;
tl.displayName = "@mantine/core/ModalHeader";
const nl = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalOverlay", null, e), l = Xr();
  return /* @__PURE__ */ i.jsx(tm, {
    ...l.getStyles("overlay", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
nl.classes = eo;
nl.displayName = "@mantine/core/ModalOverlay";
const Rj = {
  __staticSelector: "Modal",
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: Yo("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  yOffset: "5dvh"
}, Um = We((e, { radius: t, size: n, yOffset: o, xOffset: r }) => ({ root: {
  "--modal-radius": t === void 0 ? void 0 : Tt(t),
  "--modal-size": Je(n, "modal-size"),
  "--modal-y-offset": Xe(o),
  "--modal-x-offset": Xe(r)
} })), Qs = ye((e) => {
  const t = ie("ModalRoot", Rj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: l, yOffset: c, scrollAreaComponent: d, radius: f, fullScreen: p, centered: h, xOffset: v, __staticSelector: g, attributes: y, ...w } = t, x = _e({
    name: g,
    classes: eo,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: l,
    varsResolver: Um
  });
  return /* @__PURE__ */ i.jsx(Tj, {
    value: {
      yOffset: c,
      scrollAreaComponent: d,
      getStyles: x,
      fullScreen: p
    },
    children: /* @__PURE__ */ i.jsx(Xh, {
      ...x("root"),
      "data-full-screen": p || void 0,
      "data-centered": h || void 0,
      "data-offset-scrollbars": d === Rn.Autosize || void 0,
      unstyled: a,
      ...w
    })
  });
});
Qs.classes = eo;
Qs.varsResolver = Um;
Qs.displayName = "@mantine/core/ModalRoot";
const qm = m.createContext(null);
function Wm({ children: e }) {
  const [t, n] = m.useState([]), [o, r] = m.useState(Yo("modal")), [s] = m.useState(() => /* @__PURE__ */ new WeakSet());
  return /* @__PURE__ */ i.jsx(qm, {
    value: {
      stack: t,
      addModal: (a, l) => {
        n((c) => [.../* @__PURE__ */ new Set([...c, a])]), r((c) => typeof l == "number" && typeof c == "number" ? Math.max(c, l) : c);
      },
      removeModal: (a) => n((l) => l.filter((c) => c !== a)),
      getZIndex: (a) => `calc(${o} + ${t.indexOf(a)} + 1)`,
      currentId: t[t.length - 1],
      maxZIndex: o,
      handledEscapeEvents: s
    },
    children: e
  });
}
Wm.displayName = "@mantine/core/ModalStack";
const ol = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalTitle", null, e), l = Xr();
  return /* @__PURE__ */ i.jsx(nm, {
    ...l.getStyles("title", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
ol.classes = eo;
ol.displayName = "@mantine/core/ModalTitle";
const Mj = {
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: Yo("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  withOverlay: !0,
  withCloseButton: !0
}, pt = ye((e) => {
  const { title: t, withOverlay: n, overlayProps: o, withCloseButton: r, closeButtonProps: s, children: a, radius: l, opened: c, stackId: d, zIndex: f, ...p } = ie("Modal", Mj, e), h = m.use(qm), v = !!t || r, g = h && d ? {
    closeOnEscape: h.currentId === d,
    trapFocus: h.currentId === d,
    zIndex: h.getZIndex(d),
    __handledEscapeEvents: h.handledEscapeEvents
  } : {}, y = n === !1 ? !1 : d && h ? h.currentId === d : c;
  return m.useEffect(() => {
    h && d && (c ? h.addModal(d, f || Yo("modal")) : h.removeModal(d));
  }, [
    c,
    d,
    f
  ]), /* @__PURE__ */ i.jsxs(Qs, {
    radius: l,
    opened: c,
    zIndex: h && d ? h.getZIndex(d) : f,
    ...p,
    ...g,
    children: [n && /* @__PURE__ */ i.jsx(nl, {
      visible: y,
      transitionProps: h && d ? { duration: 0 } : void 0,
      ...o
    }), /* @__PURE__ */ i.jsxs(el, {
      radius: l,
      __hidden: h && d && c ? d !== h.currentId : !1,
      children: [v && /* @__PURE__ */ i.jsxs(tl, { children: [t && /* @__PURE__ */ i.jsx(ol, { children: t }), r && /* @__PURE__ */ i.jsx(Qi, { ...s })] }), /* @__PURE__ */ i.jsx(Zi, { children: a })]
    })]
  });
});
pt.classes = eo;
pt.displayName = "@mantine/core/Modal";
pt.Root = Qs;
pt.Overlay = nl;
pt.Content = el;
pt.Body = Zi;
pt.Header = tl;
pt.Title = ol;
pt.CloseButton = Qi;
pt.Stack = Wm;
function Ij(e, t) {
  const n = t.trim().toLowerCase();
  if (n === "") return;
  const o = Object.values(e).filter((r) => !r.disabled && r.label.trim().toLowerCase() === n);
  return o.length === 1 ? o[0] : void 0;
}
function Aj(e) {
  return "group" in e;
}
function qd({ data: e }) {
  if (Aj(e)) {
    const r = e.items.map((s) => /* @__PURE__ */ i.jsx(qd, { data: s }, s.value));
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
qd.displayName = "@mantine/core/NativeSelectOption";
const Lj = {
  size: "sm",
  rightSectionPointerEvents: "none"
}, xo = ye((e) => {
  const { data: t, children: n, size: o, error: r, rightSection: s, unstyled: a, ...l } = ie([
    "Input",
    "InputWrapper",
    "NativeSelect"
  ], Lj, e), c = um(t).map((d, f) => /* @__PURE__ */ i.jsx(qd, { data: d }, f));
  return /* @__PURE__ */ i.jsx(Wt, {
    component: "select",
    ...l,
    __staticSelector: "NativeSelect",
    size: o,
    pointer: !0,
    error: r,
    unstyled: a,
    rightSection: s || /* @__PURE__ */ i.jsx(Js, {
      size: o,
      error: r,
      unstyled: a
    }),
    children: n || c
  });
});
xo.classes = Wt.classes;
xo.displayName = "@mantine/core/NativeSelect";
function Km(e, t) {
  var n = {};
  for (var o in e)
    Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
var Mr;
(function(e) {
  e.event = "event", e.props = "prop";
})(Mr || (Mr = {}));
function so() {
}
function $j(e) {
  var t, n = void 0;
  return function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t && o.length === t.length && o.every(function(s, a) {
      return s === t[a];
    }) || (t = o, n = e.apply(void 0, o)), n;
  };
}
function Ns(e) {
  return !!(e || "").match(/\d/);
}
function lo(e) {
  return e == null;
}
function Dj(e) {
  return typeof e == "number" && isNaN(e);
}
function Gm(e) {
  return lo(e) || Dj(e) || typeof e == "number" && !isFinite(e);
}
function Ym(e) {
  return e.replace(/[-[\]/{}()*+?.\\^$|]/g, "\\$&");
}
function Oj(e) {
  switch (e) {
    case "lakh":
      return /(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g;
    case "wan":
      return /(\d)(?=(\d{4})+(?!\d))/g;
    default:
      return /(\d)(?=(\d{3})+(?!\d))/g;
  }
}
function zj(e, t, n) {
  var o = Oj(n), r = e.search(/[1-9]/);
  return r = r === -1 ? e.length : r, e.substring(0, r) + e.substring(r, e.length).replace(o, "$1" + t);
}
function yf(e) {
  var t = m.useRef(e);
  t.current = e;
  var n = m.useRef(function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t.current.apply(t, o);
  });
  return n.current;
}
function Wd(e, t) {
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
function Fj(e) {
  if (!e)
    return e;
  var t = e[0] === "-";
  t && (e = e.substring(1, e.length));
  var n = e.split("."), o = n[0].replace(/^0+/, "") || "0", r = n[1] || "";
  return (t ? "-" : "") + o + (r ? "." + r : "");
}
function Xm(e, t, n) {
  for (var o = "", r = n ? "0" : "", s = 0; s <= t - 1; s++)
    o += e[s] || r;
  return o;
}
function xf(e, t) {
  return Array(t + 1).join(e);
}
function Jm(e) {
  var t = e + "", n = t[0] === "-" ? "-" : "";
  n && (t = t.substring(1));
  var o = t.split(/[eE]/g), r = o[0], s = o[1];
  if (s = Number(s), !s)
    return n + r;
  r = r.replace(".", "");
  var a = 1 + s, l = r.length;
  return a < 0 ? r = "0." + xf("0", Math.abs(a)) + r : a >= l ? r = r + xf("0", a - l) : r = (r.substring(0, a) || "0") + "." + r.substring(a), n + r;
}
function wf(e, t, n) {
  if (["", "-"].indexOf(e) !== -1)
    return e;
  var o = (e.indexOf(".") !== -1 || n) && t, r = Wd(e), s = r.beforeDecimal, a = r.afterDecimal, l = r.hasNegation, c = parseFloat("0." + (a || "0")), d = a.length <= t ? "0." + a : c.toFixed(t), f = d.split("."), p = s;
  s && Number(f[0]) && (p = s.split("").reverse().reduce(function(y, w, x) {
    return y.length > x ? (Number(y[0]) + Number(w)).toString() + y.substring(1, y.length) : w + y;
  }, f[0]));
  var h = Xm(f[1] || "", t, n), v = l ? "-" : "", g = o ? "." : "";
  return "" + v + p + g + h;
}
function To(e, t) {
  if (e.value = e.value, e !== null) {
    if (e.createTextRange) {
      var n = e.createTextRange();
      return n.move("character", t), n.select(), !0;
    }
    return e.selectionStart || e.selectionStart === 0 ? (e.focus(), e.setSelectionRange(t, t), !0) : (e.focus(), !1);
  }
}
var Zm = $j(function(e, t) {
  for (var n = 0, o = 0, r = e.length, s = t.length; e[n] === t[n] && n < r; )
    n++;
  for (; e[r - 1 - o] === t[s - 1 - o] && s - o > n && r - o > n; )
    o++;
  return {
    from: { start: n, end: r - o },
    to: { start: n, end: s - o }
  };
}), _j = function(e, t) {
  var n = Math.min(e.selectionStart, t);
  return {
    from: { start: n, end: e.selectionEnd },
    to: { start: n, end: t }
  };
};
function Bj(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function zl(e) {
  return Math.max(e.selectionStart, e.selectionEnd);
}
function Vj() {
  return typeof navigator < "u" && !(navigator.platform && /iPhone|iPod/.test(navigator.platform));
}
function Hj(e) {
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
function Uj(e) {
  var t = e.currentValue, n = e.formattedValue, o = e.currentValueIndex, r = e.formattedValueIndex;
  return t[o] === n[r];
}
function qj(e, t, n, o, r, s, a) {
  a === void 0 && (a = Uj);
  var l = r.findIndex(function(k) {
    return k;
  }), c = e.slice(0, l);
  !t && !n.startsWith(c) && (t = c, n = c + n, o = o + c.length);
  for (var d = n.length, f = e.length, p = {}, h = new Array(d), v = 0; v < d; v++) {
    h[v] = -1;
    for (var g = 0, y = f; g < y; g++) {
      var w = a({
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
  var C = x === d || h[x] === -1 ? f : h[x];
  for (x = o - 1; x > 0 && h[x] === -1; )
    x--;
  var j = x === -1 || h[x] === -1 ? 0 : h[x] + 1;
  return j > C ? C : o - j < C - o ? j : C;
}
function jf(e, t, n, o) {
  var r = e.length;
  if (t = Bj(t, 0, r), o === "left") {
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
function Wj(e) {
  for (var t = Array.from({ length: e.length + 1 }).map(function() {
    return !0;
  }), n = 0, o = t.length; n < o; n++)
    t[n] = !!(Ns(e[n]) || Ns(e[n - 1]));
  return t;
}
function Qm(e, t, n, o, r, s) {
  s === void 0 && (s = so);
  var a = yf(function(g, y) {
    var w, x;
    return Gm(g) ? (x = "", w = "") : typeof g == "number" || y ? (x = typeof g == "number" ? Jm(g) : g, w = o(x)) : (x = r(g, void 0), w = o(x)), { formattedValue: w, numAsString: x };
  }), l = m.useState(function() {
    return a(lo(e) ? t : e, n);
  }), c = l[0], d = l[1], f = yf(function(g, y) {
    g.formattedValue !== c.formattedValue && d({
      formattedValue: g.formattedValue,
      numAsString: g.value
    }), s(g, y);
  }), p = e, h = n;
  lo(e) && (p = c.numAsString, h = !0);
  var v = a(p, h);
  return m.useMemo(function() {
    d(v);
  }, [v.formattedValue]), m.useEffect(function() {
    if (!lo(t) && lo(e) && c.formattedValue !== "") {
      var g = parseFloat(c.numAsString);
      f({
        formattedValue: c.formattedValue,
        value: c.numAsString,
        floatValue: isNaN(g) ? void 0 : g
      }, { event: void 0, source: Mr.props });
    }
  }, []), [c, f];
}
function Kj(e) {
  return e.replace(/[^0-9]/g, "");
}
function Gj(e) {
  return e;
}
function Yj(e) {
  var t = e.type;
  t === void 0 && (t = "text");
  var n = e.displayType;
  n === void 0 && (n = "input");
  var o = e.customInput, r = e.renderText, s = e.getInputRef, a = e.format;
  a === void 0 && (a = Gj);
  var l = e.removeFormatting;
  l === void 0 && (l = Kj);
  var c = e.defaultValue, d = e.valueIsNumericString, f = e.onValueChange, p = e.isAllowed, h = e.onChange;
  h === void 0 && (h = so);
  var v = e.onKeyDown;
  v === void 0 && (v = so);
  var g = e.onMouseUp;
  g === void 0 && (g = so);
  var y = e.onFocus;
  y === void 0 && (y = so);
  var w = e.onBlur;
  w === void 0 && (w = so);
  var x = e.value, C = e.getCaretBoundary;
  C === void 0 && (C = Wj);
  var j = e.isValidInputCharacter;
  j === void 0 && (j = Ns);
  var k = e.isCharacterSame, N = Km(e, ["type", "displayType", "customInput", "renderText", "getInputRef", "format", "removeFormatting", "defaultValue", "valueIsNumericString", "onValueChange", "isAllowed", "onChange", "onKeyDown", "onMouseUp", "onFocus", "onBlur", "value", "getCaretBoundary", "isValidInputCharacter", "isCharacterSame"]), L = Qm(x, c, !!d, a, l, f), O = L[0], T = O.formattedValue, $ = O.numAsString, R = L[1], B = m.useRef(), z = m.useRef({ formattedValue: T, numAsString: $ }), _ = function(q, Y) {
    z.current = { formattedValue: q.formattedValue, numAsString: q.value }, R(q, Y);
  }, D = m.useState(!1), V = D[0], M = D[1], E = m.useRef(null), I = m.useRef({
    setCaretTimeout: null,
    focusTimeout: null
  });
  m.useEffect(function() {
    return M(!0), function() {
      clearTimeout(I.current.setCaretTimeout), clearTimeout(I.current.focusTimeout);
    };
  }, []);
  var P = a, F = function(q, Y) {
    var oe = parseFloat(Y);
    return {
      formattedValue: q,
      value: Y,
      floatValue: isNaN(oe) ? void 0 : oe
    };
  }, H = function(q, Y, oe) {
    q.selectionStart === 0 && q.selectionEnd === q.value.length || (To(q, Y), I.current.setCaretTimeout = setTimeout(function() {
      q.value === oe && q.selectionStart !== Y && To(q, Y);
    }, 0));
  }, A = function(q, Y, oe) {
    return jf(q, Y, C(q), oe);
  }, U = function(q, Y, oe) {
    var Ne = C(Y), De = qj(Y, T, q, oe, Ne, j, k);
    return De = jf(Y, De, Ne), De;
  }, J = function(q) {
    var Y = q.formattedValue;
    Y === void 0 && (Y = "");
    var oe = q.input, Ne = q.source, De = q.event, we = q.numAsString, ke;
    if (oe) {
      var rt = q.inputValue || oe.value, Be = zl(oe);
      oe.value = Y, ke = U(rt, Y, Be), ke !== void 0 && H(oe, ke, Y);
    }
    Y !== T && _(F(Y, we), { event: De, source: Ne });
  };
  m.useEffect(function() {
    var q = z.current, Y = q.formattedValue, oe = q.numAsString;
    (T !== Y || $ !== oe) && _(F(T, $), {
      event: void 0,
      source: Mr.props
    });
  }, [T, $]);
  var te = E.current ? zl(E.current) : void 0, se = typeof window < "u" ? m.useLayoutEffect : m.useEffect;
  se(function() {
    var q = E.current;
    if (T !== z.current.formattedValue && q) {
      var Y = U(z.current.formattedValue, T, te);
      q.value = T, H(q, Y, T);
    }
  }, [T]);
  var ue = function(q, Y, oe) {
    var Ne = Y.target, De = B.current ? _j(B.current, Ne.selectionEnd) : Zm(T, q), we = Object.assign(Object.assign({}, De), { lastValue: T }), ke = l(q, we), rt = P(ke);
    if (ke = l(rt, void 0), p && !p(F(rt, ke))) {
      var Be = Y.target, Se = zl(Be), St = U(q, T, Se);
      return Be.value = T, H(Be, St, T), !1;
    }
    return J({
      formattedValue: rt,
      numAsString: ke,
      inputValue: q,
      event: Y,
      source: oe,
      input: Y.target
    }), !0;
  }, fe = function(q, Y) {
    Y === void 0 && (Y = 0);
    var oe = q.selectionStart, Ne = q.selectionEnd;
    B.current = { selectionStart: oe, selectionEnd: Ne + Y };
  }, Ee = function(q) {
    var Y = q.target, oe = Y.value, Ne = ue(oe, q, Mr.event);
    Ne && h(q), B.current = void 0;
  }, ne = function(q) {
    var Y = q.target, oe = q.key, Ne = Y.selectionStart, De = Y.selectionEnd, we = Y.value;
    we === void 0 && (we = "");
    var ke;
    oe === "ArrowLeft" || oe === "Backspace" ? ke = Math.max(Ne - 1, 0) : oe === "ArrowRight" ? ke = Math.min(Ne + 1, we.length) : oe === "Delete" && (ke = Ne);
    var rt = 0;
    oe === "Delete" && Ne === De && (rt = 1);
    var Be = oe === "ArrowLeft" || oe === "ArrowRight";
    if (ke === void 0 || Ne !== De && !Be) {
      v(q), fe(Y, rt);
      return;
    }
    var Se = ke;
    if (Be) {
      var St = oe === "ArrowLeft" ? "left" : "right";
      Se = A(we, ke, St), Se !== ke && q.preventDefault();
    } else oe === "Delete" && !j(we[ke]) ? Se = A(we, ke, "right") : oe === "Backspace" && !j(we[ke]) && (Se = A(we, ke, "left"));
    Se !== ke && H(Y, Se, we), v(q), fe(Y, rt);
  }, G = function(q) {
    var Y = q.target, oe = function() {
      var Ne = Y.selectionStart, De = Y.selectionEnd, we = Y.value;
      if (we === void 0 && (we = ""), Ne === De) {
        var ke = A(we, Ne);
        ke !== Ne && H(Y, ke, we);
      }
    };
    oe(), requestAnimationFrame(function() {
      oe();
    }), g(q), fe(Y);
  }, le = function(q) {
    q.persist && q.persist();
    var Y = q.target, oe = q.currentTarget;
    E.current = Y, I.current.focusTimeout = setTimeout(function() {
      var Ne = Y.selectionStart, De = Y.selectionEnd, we = Y.value;
      we === void 0 && (we = "");
      var ke = A(we, Ne);
      ke !== Ne && !(Ne === 0 && De === we.length) && H(Y, ke, we), y(Object.assign(Object.assign({}, q), { currentTarget: oe }));
    }, 0);
  }, me = function(q) {
    E.current = null, clearTimeout(I.current.focusTimeout), clearTimeout(I.current.setCaretTimeout), w(q);
  }, be = V && Vj() ? "numeric" : void 0, ee = Object.assign({ inputMode: be }, N, {
    type: t,
    value: T,
    onChange: Ee,
    onKeyDown: ne,
    onMouseUp: G,
    onFocus: le,
    onBlur: me
  });
  if (n === "text")
    return r ? hr.createElement(hr.Fragment, null, r(T, N) || null) : hr.createElement("span", Object.assign({}, N, { ref: s }), T);
  if (o) {
    var K = o;
    return hr.createElement(K, Object.assign({}, ee, { ref: s }));
  }
  return hr.createElement("input", Object.assign({}, ee, { ref: s }));
}
function Sf(e, t) {
  var n = t.decimalScale, o = t.fixedDecimalScale, r = t.prefix;
  r === void 0 && (r = "");
  var s = t.suffix;
  s === void 0 && (s = "");
  var a = t.allowNegative, l = t.thousandsGroupStyle;
  if (l === void 0 && (l = "thousand"), e === "" || e === "-")
    return e;
  var c = rl(t), d = c.thousandSeparator, f = c.decimalSeparator, p = n !== 0 && e.indexOf(".") !== -1 || n && o, h = Wd(e, a), v = h.beforeDecimal, g = h.afterDecimal, y = h.addNegation;
  return n !== void 0 && (g = Xm(g, n, !!o)), d && (v = zj(v, d, l)), r && (v = r + v), s && (g = g + s), y && (v = "-" + v), e = v + (p && f || "") + g, e;
}
function rl(e) {
  var t = e.decimalSeparator;
  t === void 0 && (t = ".");
  var n = e.thousandSeparator, o = e.allowedDecimalSeparators;
  return n === !0 && (n = ","), o || (o = [t, "."]), {
    decimalSeparator: t,
    thousandSeparator: n,
    allowedDecimalSeparators: o
  };
}
function Xj(e, t) {
  e === void 0 && (e = "");
  var n = new RegExp("(-)"), o = new RegExp("(-)(.)*(-)"), r = n.test(e), s = o.test(e);
  return e = e.replace(/-/g, ""), r && !s && t && (e = "-" + e), e;
}
function Jj(e, t) {
  return new RegExp("(^-)|[0-9]|" + Ym(e), "g");
}
function Zj(e, t, n) {
  return e === "" ? !0 : !t?.match(/\d/) && !n?.match(/\d/) && typeof e == "string" && !isNaN(Number(e));
}
function Qj(e, t, n) {
  var o;
  t === void 0 && (t = Hj(e));
  var r = n.allowNegative, s = n.prefix;
  s === void 0 && (s = "");
  var a = n.suffix;
  a === void 0 && (a = "");
  var l = n.decimalScale, c = t.from, d = t.to, f = d.start, p = d.end, h = rl(n), v = h.allowedDecimalSeparators, g = h.decimalSeparator, y = e[p] === g;
  if (Ns(e) && (e === s || e === a) && t.lastValue === "")
    return e;
  if (p - f === 1 && v.indexOf(e[f]) !== -1) {
    var w = l === 0 ? "" : g;
    e = e.substring(0, f) + w + e.substring(f + 1, e.length);
  }
  var x = function(E, I, P) {
    var F = !1, H = !1;
    s.startsWith("-") ? F = !1 : E.startsWith("--") ? (F = !1, H = !0) : a.startsWith("-") && E.length === a.length ? F = !1 : E[0] === "-" && (F = !0);
    var A = F ? 1 : 0;
    return H && (A = 2), A && (E = E.substring(A), I -= A, P -= A), { value: E, start: I, end: P, hasNegation: F };
  }, C = x(e, f, p), j = C.hasNegation;
  o = C, e = o.value, f = o.start, p = o.end;
  var k = x(t.lastValue, c.start, c.end), N = k.start, L = k.end, O = k.value, T = e.substring(f, p);
  e.length && O.length && (N > O.length - a.length || L < s.length) && !(T && a.startsWith(T)) && (e = O);
  var $ = 0;
  e.startsWith(s) ? $ += s.length : f < s.length && ($ = f), e = e.substring($), p -= $;
  var R = e.length, B = e.length - a.length;
  e.endsWith(a) ? R = B : (p > B || p > e.length - a.length) && (R = p), e = e.substring(0, R), e = Xj(j ? "-" + e : e, r), e = (e.match(Jj(g)) || []).join("");
  var z = e.indexOf(g);
  e = e.replace(new RegExp(Ym(g), "g"), function(E, I) {
    return I === z ? "." : "";
  });
  var _ = Wd(e, r), D = _.beforeDecimal, V = _.afterDecimal, M = _.addNegation;
  return d.end - d.start < c.end - c.start && D === "" && y && !parseFloat(V) && (e = M ? "-" : ""), e;
}
function eS(e, t) {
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
function tS(e) {
  var t = rl(e), n = t.thousandSeparator, o = t.decimalSeparator, r = e.prefix;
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
function nS(e) {
  e = tS(e), e.decimalSeparator, e.allowedDecimalSeparators, e.thousandsGroupStyle;
  var t = e.suffix, n = e.allowNegative, o = e.allowLeadingZeros, r = e.onKeyDown;
  r === void 0 && (r = so);
  var s = e.onBlur;
  s === void 0 && (s = so);
  var a = e.thousandSeparator, l = e.decimalScale, c = e.fixedDecimalScale, d = e.prefix;
  d === void 0 && (d = "");
  var f = e.defaultValue, p = e.value, h = e.valueIsNumericString, v = e.onValueChange, g = Km(e, ["decimalSeparator", "allowedDecimalSeparators", "thousandsGroupStyle", "suffix", "allowNegative", "allowLeadingZeros", "onKeyDown", "onBlur", "thousandSeparator", "decimalScale", "fixedDecimalScale", "prefix", "defaultValue", "value", "valueIsNumericString", "onValueChange"]), y = rl(e), w = y.decimalSeparator, x = y.allowedDecimalSeparators, C = function(M) {
    return Sf(M, e);
  }, j = function(M, E) {
    return Qj(M, E, e);
  }, k = lo(p) ? f : p, N = h ?? Zj(k, d, t);
  lo(p) ? lo(f) || (N = N || typeof f == "number") : N = N || typeof p == "number";
  var L = function(M) {
    return Gm(M) ? M : (typeof M == "number" && (M = Jm(M)), N && typeof l == "number" ? wf(M, l, !!c) : M);
  }, O = Qm(L(p), L(f), !!N, C, j, v), T = O[0], $ = T.numAsString, R = T.formattedValue, B = O[1], z = function(M) {
    var E = M.target, I = M.key, P = E.selectionStart, F = E.selectionEnd, H = E.value;
    if (H === void 0 && (H = ""), (I === "Backspace" || I === "Delete") && F < d.length && H !== "-") {
      M.preventDefault();
      return;
    }
    if (P !== F) {
      r(M);
      return;
    }
    I === "Backspace" && H[0] === "-" && P === d.length + 1 && n && To(E, 1), l && c && (I === "Backspace" && H[P - 1] === w ? (To(E, P - 1), M.preventDefault()) : I === "Delete" && H[P] === w && M.preventDefault()), x?.includes(I) && H[P] === w && To(E, P + 1);
    var A = a === !0 ? "," : a;
    I === "Backspace" && H[P - 1] === A && To(E, P - 1), I === "Delete" && H[P] === A && To(E, P + 1), r(M);
  }, _ = function(M) {
    var E = $;
    if (E.match(/\d/g) || (E = ""), o || (E = Fj(E)), c && l && (E = wf(E, l, c)), E !== $) {
      var I = Sf(E, e);
      B({
        formattedValue: I,
        value: E,
        floatValue: parseFloat(E)
      }, {
        event: M,
        source: Mr.event
      });
    }
    s(M);
  }, D = function(M) {
    return M === w ? !0 : Ns(M);
  }, V = function(M) {
    var E = M.currentValue, I = M.lastValue, P = M.formattedValue, F = M.currentValueIndex, H = M.formattedValueIndex, A = E[F], U = P[H], J = Zm(I, E), te = J.to, se = function(ue) {
      return j(ue).indexOf(".") + d.length;
    };
    return p === 0 && c && l && E[te.start] === w && se(E) < F && se(P) > H ? !1 : F >= te.start && F < te.end && x && x.includes(A) && U === w ? !0 : A === U;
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
      return eS(M, e);
    },
    onKeyDown: z,
    onBlur: _
  });
}
function oS(e) {
  var t = nS(e);
  return hr.createElement(Yj, Object.assign({}, t));
}
function kf(e, t) {
  return /\d/.test(e) || e === t;
}
function rS(e, t, n, o) {
  let r = 0;
  for (let s = 0; s < t && s < e.length; s += 1) kf(e[s], o) && (r += 1);
  if (r === 0) return Math.min(t, n.length);
  for (let s = 0; s < n.length; s += 1) if (kf(n[s], o) && (r -= 1, r === 0))
    return s + 1;
  return n.length;
}
function sS(e, t) {
  let n = 0;
  for (; t + n < e.length && /\d/.test(e[t + n]); ) n += 1;
  return n;
}
function aS(e, { decimalSeparator: t, thousandSeparator: n, allowedDecimalSeparators: o, thousandsGroupStyle: r }) {
  const s = new Set([...o, t].filter((v) => v.length === 1)), a = e.split(""), l = a.reduce((v, g, y) => (s.has(g) && v.push(y), v), []);
  if (l.length === 0) return e;
  const c = l[l.length - 1], d = a[c], f = l.filter((v) => a[v] === d).length, p = r === "wan" ? 4 : 3;
  let h = -1;
  return f === 1 && (d === t ? h = c : d === n ? h = sS(e, c + 1) === p ? -1 : c : h = c), a.map((v, g) => g === h ? t : s.has(v) && v !== n ? "" : v).join("");
}
function Cf({ direction: e, style: t, ...n }) {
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
var gc = {
  root: "m_e2f5cd4e",
  controls: "m_95e17d22",
  control: "m_80b4b171"
};
const iS = /^(0\.0*|-0(\.0*)?)$/, Ef = /^-?0\d+(\.\d+)?\.?$/, lS = /\.\d*0$/, eg = /^-?\d+\.$/;
function vc(e) {
  return typeof e == "string" && e !== "" && !Number.isNaN(Number(e));
}
function Fl(e) {
  return typeof e == "bigint";
}
function _l(e) {
  return typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : e === "" || vc(e) && Number(e) < Number.MAX_SAFE_INTEGER;
}
function tg(e, t) {
  return e === "" || e === "-" || !t && e.startsWith("-") ? !1 : /^-?\d+$/.test(e);
}
function Bl(e, t) {
  return typeof e == "bigint" ? !0 : e === "" || tg(e, t);
}
function ms(e) {
  if (!/^-?\d+$/.test(e)) return null;
  try {
    return BigInt(e);
  } catch {
    return null;
  }
}
function xa(e) {
  if (typeof e == "bigint") return e;
  if (typeof e == "number" && Number.isFinite(e) && Number.isInteger(e)) return BigInt(e);
}
function Fa(e, t, n) {
  return t !== void 0 && e < t ? t : n !== void 0 && e > n ? n : e;
}
function cS(e) {
  return e.toString().replace(".", "").length;
}
function dS(e, t) {
  return (typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : !Number.isNaN(Number(e))) && !Number.isNaN(e) && cS(t) < 14 && t !== "";
}
function uS(e, t, n) {
  return e === void 0 ? !0 : (t === void 0 || e >= t) && (n === void 0 || e <= n);
}
const Vl = {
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
}, ng = We((e, { size: t }) => ({ controls: { "--ni-chevron-size": Je(t, "ni-chevron-size") } }));
function Nf(e, t) {
  return t ? `${e}.` : e;
}
function fS(e, t) {
  const n = eg.test(e), o = t.trim ? e.replace(/^0+(?=\d)/, "") : e, r = parseFloat(o);
  if (Number.isNaN(r)) return o;
  if (!t.clamp) return t.trim ? Nf(r, n) : e;
  const s = r > Number.MAX_SAFE_INTEGER && t.max !== void 0 ? t.max : po(r, t.min, t.max);
  return !t.trim && s === r ? e : Nf(s, n);
}
function pS(e, t) {
  if (e === "" || e === "-") return e;
  const n = ms(e);
  return n === null ? e : t.clampBehavior === "blur" ? Fa(n, t.min, t.max) : n;
}
const Ir = ko((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "NumberInput"
  ], Vl, e), { className: n, classNames: o, styles: r, unstyled: s, vars: a, onChange: l, onValueChange: c, value: d, defaultValue: f, max: p, min: h, step: v, hideControls: g, rightSection: y, isAllowed: w, clampBehavior: x, onBlur: C, allowDecimal: j, decimalScale: k, onKeyDown: N, onKeyDownCapture: L, handlersRef: O, startValue: T, disabled: $, rightSectionPointerEvents: R, allowNegative: B, readOnly: z, size: _, rightSectionWidth: D, stepHoldInterval: V, stepHoldDelay: M, allowLeadingZeros: E, withKeyboardEvents: I, trimLeadingZeroesOnBlur: P, allowedDecimalSeparators: F, selectAllOnFocus: H, onMinReached: A, onMaxReached: U, onFocus: J, attributes: te, ref: se, ...ue } = t, fe = B ?? !0, Ee = E ?? !0, ne = _e({
    name: "NumberInput",
    classes: gc,
    props: t,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: te,
    vars: a,
    varsResolver: ng
  }), { resolvedClassNames: G, resolvedStyles: le } = Fi({
    classNames: o,
    styles: r,
    props: t
  }), me = m.useRef(Fl(d) || Fl(f) ? "bigint" : "number");
  Fl(d) ? me.current = "bigint" : typeof d == "number" && (me.current = "number");
  const be = me.current === "bigint", [ee, K] = xt({
    value: d,
    defaultValue: f,
    finalValue: "",
    onChange: l
  }), q = M !== void 0 && V !== void 0, Y = m.useRef(null), oe = m.useRef(null), Ne = m.useRef(0), De = typeof h == "number" ? h : void 0, we = typeof p == "number" ? p : void 0, ke = typeof v == "number" ? v : Vl.step, rt = typeof T == "number" ? T : Vl.startValue, Be = xa(h), Se = xa(p), St = xa(v) ?? BigInt(1), Oe = xa(T) ?? BigInt(0), Qe = (Q) => !tg(Q, fe) || Ee && Ef.test(Q) ? Q : ms(Q) ?? Q, xn = (Q) => {
    const ce = Number(Q);
    return Number.isSafeInteger(ce) ? ce : void 0;
  }, Rt = (Q, ce) => {
    ce.source === "event" && K(be ? Qe(Q.value) : dS(Q.floatValue, Q.value) && !iS.test(Q.value) && !(Ee && Ef.test(Q.value)) && !lS.test(Q.value) && !eg.test(Q.value) ? Q.floatValue : Q.value), c?.(Q, ce);
  }, an = (Q) => {
    const ce = String(Q).match(/(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/);
    return ce ? Math.max(0, (ce[1] ? ce[1].length : 0) - (ce[2] ? +ce[2] : 0)) : 0;
  }, Mt = (Q) => {
    Y.current && typeof Q < "u" && Y.current.setSelectionRange(Q, Q);
  }, to = m.useRef(ic);
  to.current = () => {
    if (be) {
      if (!Bl(ee, fe)) return;
      let Ye;
      const qe = ee;
      if (typeof qe == "bigint") {
        const Ge = qe + St;
        Se !== void 0 && Ge > Se && U?.(), Ye = Se !== void 0 && Ge > Se ? Se : Ge;
      } else if (typeof qe == "string" && qe !== "") {
        const Ge = ms(qe);
        if (Ge === null) return;
        const It = Ge + St;
        Se !== void 0 && It > Se && U?.(), Ye = Se !== void 0 && It > Se ? Se : It;
      } else Ye = Fa(Oe, Be, Se);
      const Pe = Ye.toString();
      K(Ye), c?.({
        floatValue: xn(Ye),
        formattedValue: Pe,
        value: Pe
      }, { source: "increment" }), setTimeout(() => Mt(Y.current?.value.length), 0);
      return;
    }
    if (!_l(ee)) return;
    let Q;
    const ce = an(ee), ht = an(ke), Yt = Math.max(ce, ht), Le = 10 ** Yt;
    if (!vc(ee) && (typeof ee != "number" || Number.isNaN(ee))) Q = po(rt, De, we);
    else if (we !== void 0) {
      const Ye = (Math.round(Number(ee) * Le) + Math.round(ke * Le)) / Le;
      Ye > we && U?.(), Q = Ye <= we ? Ye : we;
    } else Q = (Math.round(Number(ee) * Le) + Math.round(ke * Le)) / Le;
    const Ve = Q.toFixed(Yt);
    K(parseFloat(Ve)), c?.({
      floatValue: parseFloat(Ve),
      formattedValue: Ve,
      value: Ve
    }, { source: "increment" }), setTimeout(() => Mt(Y.current?.value.length), 0);
  };
  const no = m.useRef(ic);
  no.current = () => {
    if (be) {
      if (!Bl(ee, fe)) return;
      let qe;
      const Pe = Be !== void 0 ? Be : fe ? void 0 : BigInt(0), Ge = ee;
      if (typeof Ge == "bigint") {
        const ln = Ge - St;
        Pe !== void 0 && ln < Pe && A?.(), qe = Pe !== void 0 && ln < Pe ? Pe : ln;
      } else if (typeof Ge == "string" && Ge !== "") {
        const ln = ms(Ge);
        if (ln === null) return;
        const ir = ln - St;
        Pe !== void 0 && ir < Pe && A?.(), qe = Pe !== void 0 && ir < Pe ? Pe : ir;
      } else qe = Fa(Oe, Pe, Se);
      const It = qe.toString();
      K(qe), c?.({
        floatValue: xn(qe),
        formattedValue: It,
        value: It
      }, { source: "decrement" }), setTimeout(() => Mt(Y.current?.value.length), 0);
      return;
    }
    if (!_l(ee)) return;
    let Q;
    const ce = De !== void 0 ? De : fe ? Number.MIN_SAFE_INTEGER : 0, ht = an(ee), Yt = an(ke), Le = Math.max(ht, Yt), Ve = 10 ** Le;
    if (!vc(ee) && typeof ee != "number" || Number.isNaN(ee)) Q = po(rt, ce, we);
    else {
      const qe = (Math.round(Number(ee) * Ve) - Math.round(ke * Ve)) / Ve;
      ce !== void 0 && qe < ce && A?.(), Q = ce !== void 0 && qe < ce ? ce : qe;
    }
    const Ye = Q.toFixed(Le);
    K(parseFloat(Ye)), c?.({
      floatValue: parseFloat(Ye),
      formattedValue: Ye,
      value: Ye
    }, { source: "decrement" }), setTimeout(() => Mt(Y.current?.value.length), 0);
  };
  const st = (Q) => {
    const ce = Q.clipboardData.getData("text"), ht = ue.decimalSeparator || ".", Yt = ue.thousandSeparator === !0 ? "," : ue.thousandSeparator === !1 ? void 0 : ue.thousandSeparator, Le = aS(ce, {
      decimalSeparator: ht,
      thousandSeparator: Yt,
      allowedDecimalSeparators: F || [".", ","],
      thousandsGroupStyle: ue.thousandsGroupStyle
    });
    if (Le !== ce) {
      Q.preventDefault();
      const Ve = Y.current;
      if (Ve) {
        const Ye = Ve.selectionStart ?? 0, qe = Ve.selectionEnd ?? 0, Pe = Ve.value, Ge = Pe.substring(0, Ye) + Le + Pe.substring(qe);
        Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set?.call(Ve, Ge), Ve.dispatchEvent(new Event("change", { bubbles: !0 }));
        const It = Ye + Le.length;
        setTimeout(() => Mt(rS(Ge, It, Ve.value, ht)), 0);
      }
    }
    ue.onPaste?.(Q);
  }, Gt = (Q) => {
    N?.(Q), !(z || !I) && (Q.key === "ArrowUp" && (Q.preventDefault(), to.current?.()), Q.key === "ArrowDown" && (Q.preventDefault(), no.current?.()));
  }, No = (Q) => {
    if (L?.(Q), Q.key === "Backspace") {
      const ce = Y.current;
      ce && ce.selectionStart === 0 && ce.selectionStart === ce.selectionEnd && (Q.preventDefault(), window.setTimeout(() => Mt(0), 0));
    }
  }, ar = (Q) => {
    H && window.setTimeout(() => Y.current?.select(), 0), J?.(Q);
  }, Po = (Q) => {
    let ce = ee;
    be ? (x === "blur" && typeof ce == "bigint" && (ce = Fa(ce, Be, Se)), P && typeof ce == "string" && (ce = pS(ce, {
      min: Be,
      max: Se,
      clampBehavior: x
    }))) : typeof ce == "number" ? x === "blur" && (ce = po(ce, De, we)) : typeof ce == "string" && (ce = fS(ce, {
      min: De,
      max: we,
      trim: !!P && an(ce) < 15,
      clamp: x === "blur"
    })), ee !== ce && K(ce), C?.(Q);
  };
  Hp(O, {
    increment: to.current,
    decrement: no.current
  });
  const In = (Q) => {
    Q ? to.current?.() : no.current?.(), Ne.current += 1;
  }, W = (Q) => {
    if (In(Q), q) {
      const ce = typeof V == "number" ? V : V(Ne.current);
      oe.current = window.setTimeout(() => W(Q), ce);
    }
  }, xe = (Q, ce) => {
    Q.preventDefault(), Y.current?.focus(), In(ce), q && (oe.current = window.setTimeout(() => W(ce), M));
  }, ze = () => {
    oe.current && window.clearTimeout(oe.current), oe.current = null, Ne.current = 0;
  }, An = /* @__PURE__ */ i.jsxs("div", {
    ...ne("controls"),
    children: [/* @__PURE__ */ i.jsx(En, {
      ...ne("control"),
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
      children: /* @__PURE__ */ i.jsx(Cf, { direction: "up" })
    }), /* @__PURE__ */ i.jsx(En, {
      ...ne("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: $ || typeof ee == "number" && De !== void 0 && ee <= De || typeof ee == "bigint" && Be !== void 0 && ee <= Be,
      mod: { direction: "down" },
      onMouseDown: (Q) => Q.preventDefault(),
      onPointerDown: (Q) => {
        xe(Q, !1);
      },
      onPointerUp: ze,
      onPointerLeave: ze,
      children: /* @__PURE__ */ i.jsx(Cf, { direction: "down" })
    })]
  });
  return /* @__PURE__ */ i.jsx(Wt, {
    component: oS,
    allowNegative: B,
    className: Kn(gc.root, n),
    size: _,
    ...ue,
    inputMode: be ? "numeric" : "decimal",
    readOnly: z,
    disabled: $,
    value: typeof ee == "bigint" ? ee.toString() : ee,
    getInputRef: ot(se, Y),
    onValueChange: Rt,
    rightSection: g || z || !(be ? Bl(ee, fe) : _l(ee)) ? y : y || An,
    classNames: G,
    styles: le,
    unstyled: s,
    __staticSelector: "NumberInput",
    decimalScale: be ? 0 : j ? k : 0,
    onPaste: st,
    onFocus: ar,
    onKeyDown: Gt,
    onKeyDownCapture: No,
    rightSectionPointerEvents: R ?? ($ ? "none" : void 0),
    rightSectionWidth: D ?? `var(--ni-right-section-width-${_ || "sm"})`,
    allowLeadingZeros: E,
    allowedDecimalSeparators: F,
    onBlur: Po,
    attributes: te,
    isAllowed: (Q) => {
      if (!(!w || w(Q))) return !1;
      if (x !== "strict") return !0;
      if (!be) return uS(Q.floatValue, De, we);
      if (Q.value === "" || Q.value === "-") return !0;
      const ce = ms(Q.value);
      return ce === null ? !0 : (Be === void 0 || ce >= Be) && (Se === void 0 || ce <= Se);
    }
  });
});
Ir.classes = {
  ...Wt.classes,
  ...gc
};
Ir.varsResolver = ng;
Ir.displayName = "@mantine/core/NumberInput";
const Kd = m.createContext(null), Gd = ko(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, name: l, readOnly: c, disabled: d, ...f } = ie("RadioGroup", null, e), p = on(l), [h, v] = xt({
    value: t,
    defaultValue: n,
    finalValue: "",
    onChange: o
  }), g = (y) => !c && v(typeof y == "string" ? y : y.currentTarget.value);
  return /* @__PURE__ */ i.jsx(Kd, {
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
      ...f,
      labelElement: "div",
      __staticSelector: "RadioGroup",
      children: /* @__PURE__ */ i.jsx(xm, {
        role: "radiogroup",
        children: a
      })
    })
  });
}));
Gd.classes = Qt.Wrapper.classes;
Gd.displayName = "@mantine/core/RadioGroup";
var og = { card: "m_9dc8ae12" };
const rg = m.createContext(null), hS = { withBorder: !0 }, sg = We((e, { radius: t }) => ({ card: { "--card-radius": Tt(t) } })), sl = ye((e) => {
  const t = ie("RadioCard", hS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: l, checked: c, mod: d, withBorder: f, value: p, onClick: h, name: v, onKeyDown: g, attributes: y, ...w } = t, x = _e({
    name: "RadioCard",
    classes: og,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: l,
    varsResolver: sg,
    rootSelector: "card"
  }), { dir: C } = Pi(), j = m.use(Kd), k = typeof c == "boolean" ? c : j?.value === p || !1, N = v || j?.name, L = (O) => {
    if (g?.(O), !!N && [
      "ArrowDown",
      "ArrowUp",
      "ArrowLeft",
      "ArrowRight"
    ].includes(O.nativeEvent.code)) {
      O.preventDefault();
      const T = Array.from(document.querySelectorAll(`[role="radio"][name="${N}"]`)), $ = T.findIndex((z) => z === O.target), R = $ + 1 >= T.length ? 0 : $ + 1, B = $ - 1 < 0 ? T.length - 1 : $ - 1;
      O.nativeEvent.code === "ArrowDown" && (T[R].focus(), T[R].click()), O.nativeEvent.code === "ArrowUp" && (T[B].focus(), T[B].click()), O.nativeEvent.code === "ArrowLeft" && (T[C === "ltr" ? B : R].focus(), T[C === "ltr" ? B : R].click()), O.nativeEvent.code === "ArrowRight" && (T[C === "ltr" ? R : B].focus(), T[C === "ltr" ? R : B].click());
    }
  };
  return /* @__PURE__ */ i.jsx(rg, {
    value: { checked: k },
    children: /* @__PURE__ */ i.jsx(En, {
      mod: [{
        "with-border": f,
        checked: k
      }, d],
      ...x("card"),
      ...w,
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
sl.displayName = "@mantine/core/RadioCard";
sl.classes = og;
sl.varsResolver = sg;
var ag = {
  indicator: "m_717d7ff6",
  icon: "m_3e4da632",
  "indicator--outline": "m_2980836c"
};
const mS = { icon: Up }, ig = We((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const l = zi({
    color: n || e.primaryColor,
    theme: e
  }), c = l.isThemeColor && l.shade === void 0 ? `var(--mantine-color-${l.color}-outline)` : l.color;
  return { indicator: {
    "--radio-size": Je(o, "radio-size"),
    "--radio-radius": t === void 0 ? void 0 : Tt(t),
    "--radio-color": s === "outline" ? c : mt(n, e),
    "--radio-icon-size": typeof o == "number" ? `calc(${Je(o, "radio-size")} * 0.4)` : Je(o, "radio-icon-size"),
    "--radio-icon-color": r ? mt(r, e) : Gs(a, e) ? Gr({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), al = ye((e) => {
  const t = ie("RadioIndicator", mS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: l, icon: c, radius: d, color: f, iconColor: p, autoContrast: h, checked: v, mod: g, variant: y, disabled: w, attributes: x, ...C } = t, j = _e({
    name: "RadioIndicator",
    classes: ag,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: x,
    vars: l,
    varsResolver: ig,
    rootSelector: "indicator"
  }), k = m.use(rg), N = typeof v == "boolean" ? v : k?.checked || !1;
  return /* @__PURE__ */ i.jsx(ae, {
    ...j("indicator", { variant: y }),
    variant: y,
    mod: [{
      checked: N,
      disabled: w
    }, g],
    ...C,
    children: /* @__PURE__ */ i.jsx(c, { ...j("icon") })
  });
});
al.displayName = "@mantine/core/RadioIndicator";
al.classes = ag;
al.varsResolver = ig;
var lg = {
  root: "m_f3f1af94",
  inner: "m_89c4f5e4",
  icon: "m_f3ed6b2b",
  radio: "m_8a3dbb89",
  "radio--outline": "m_1bfe9d39"
};
const gS = {
  labelPosition: "right",
  withErrorStyles: !0
}, cg = We((e, { size: t, radius: n, color: o, iconColor: r, variant: s, autoContrast: a }) => {
  const l = zi({
    color: o || e.primaryColor,
    theme: e
  }), c = l.isThemeColor && l.shade === void 0 ? `var(--mantine-color-${l.color}-outline)` : l.color;
  return { root: {
    "--radio-size": Je(t, "radio-size"),
    "--radio-radius": n === void 0 ? void 0 : Tt(n),
    "--radio-color": s === "outline" ? c : mt(o, e),
    "--radio-icon-color": r ? mt(r, e) : Gs(a, e) ? Gr({
      color: o,
      theme: e,
      autoContrast: a
    }) : void 0,
    "--radio-icon-size": Je(t, "radio-icon-size")
  } };
}), wo = ye((e) => {
  const t = ie("Radio", gS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: l, id: c, size: d, label: f, labelPosition: p, description: h, error: v, radius: g, color: y, variant: w, disabled: x, wrapperProps: C, icon: j = Up, rootRef: k, iconColor: N, onChange: L, mod: O, attributes: T, withErrorStyles: $, checked: R, ...B } = t, z = _e({
    name: "Radio",
    classes: lg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: T,
    vars: l,
    varsResolver: cg
  }), _ = m.use(Kd), D = _?.size ?? d, V = t.size ? d : D, { styleProps: M, rest: E } = wh(B), I = on(c), P = [
    h ? `${I}-description` : void 0,
    v && typeof v != "boolean" ? `${I}-error` : void 0,
    E["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, F = _ ? _.value === E.value : void 0, H = {
    checked: F ?? R,
    name: E.name ?? _?.name,
    onChange: (A) => {
      _?.onChange(A), L?.(A);
    },
    disabled: _?.disabled ?? x
  };
  return /* @__PURE__ */ i.jsx(Bd, {
    ...z("root"),
    __staticSelector: "Radio",
    __stylesApiProps: t,
    id: I,
    size: V,
    labelPosition: p,
    label: f,
    description: h,
    error: v,
    disabled: H.disabled,
    classNames: n,
    styles: s,
    unstyled: a,
    "data-checked": (F ?? R) || void 0,
    variant: w,
    ref: k,
    mod: O,
    attributes: T,
    ...M,
    ...C,
    children: /* @__PURE__ */ i.jsxs(ae, {
      ...z("inner"),
      mod: { "label-position": p },
      children: [/* @__PURE__ */ i.jsx(ae, {
        ...z("radio", {
          focusable: !0,
          variant: w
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
        ...z("icon"),
        "aria-hidden": !0
      })]
    })
  });
});
wo.classes = lg;
wo.varsResolver = cg;
wo.displayName = "@mantine/core/Radio";
wo.Group = Gd;
wo.Card = sl;
wo.Indicator = al;
function vS({ offset: e, position: t, defaultOpened: n }) {
  const [o, r] = m.useState(n), s = m.useRef(null), { x: a, y: l, elements: c, refs: d, update: f, placement: p } = qp({
    placement: t,
    middleware: [Wp({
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
  }, [c.reference]);
  return m.useEffect(() => {
    if (d.floating.current) {
      const y = s.current;
      y.addEventListener("mousemove", g);
      const w = uy(d.floating.current);
      return w.forEach((x) => {
        x.addEventListener("scroll", f);
      }), () => {
        y.removeEventListener("mousemove", g), w.forEach((x) => {
          x.removeEventListener("scroll", f);
        });
      };
    }
  }, [
    c.reference,
    d.floating.current,
    f,
    g,
    o
  ]), {
    handleMouseMove: g,
    x: a,
    y: l,
    opened: o,
    setOpened: r,
    boundaryRef: s,
    floating: d.setFloating
  };
}
var il = {
  tooltip: "m_1b3c8819",
  arrow: "m_f898399f"
};
const bS = {
  refProp: "ref",
  withinPortal: !0,
  offset: 10,
  position: "right",
  zIndex: Yo("popover")
}, dg = We((e, { radius: t, color: n }) => ({ tooltip: {
  "--tooltip-radius": t === void 0 ? void 0 : Tt(t),
  "--tooltip-bg": n ? mt(n, e) : void 0,
  "--tooltip-color": n ? "var(--mantine-color-white)" : void 0
} })), ll = ye((e) => {
  const t = ie("TooltipFloating", bS, e), { children: n, refProp: o, withinPortal: r, style: s, className: a, classNames: l, styles: c, unstyled: d, radius: f, color: p, label: h, offset: v, position: g, multiline: y, zIndex: w, disabled: x, defaultOpened: C, variant: j, vars: k, portalProps: N, attributes: L, ref: O, ...T } = t, $ = Qo(), R = _e({
    name: "TooltipFloating",
    props: t,
    classes: il,
    className: a,
    style: s,
    classNames: l,
    styles: c,
    unstyled: d,
    attributes: L,
    rootSelector: "tooltip",
    vars: k,
    varsResolver: dg
  }), { handleMouseMove: B, x: z, y: _, opened: D, boundaryRef: V, floating: M, setOpened: E } = vS({
    offset: v,
    position: g,
    defaultOpened: C
  }), I = Ti(n);
  if (!I) throw new Error("[@mantine/core] Tooltip.Floating component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const P = ot(V, ad(I), O), F = I.props, H = (U) => {
    F.onMouseEnter?.(U), B(U), E(!0);
  }, A = (U) => {
    F.onMouseLeave?.(U), E(!1);
  };
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [/* @__PURE__ */ i.jsx(Ja, {
    ...N,
    withinPortal: r,
    children: /* @__PURE__ */ i.jsx(ae, {
      ...T,
      ...R("tooltip", { style: {
        ...li(s, $),
        zIndex: w,
        display: !x && D ? "block" : "none",
        top: Number.isFinite(_) ? Math.round(_) : "",
        left: Number.isFinite(z) ? Math.round(z) : ""
      } }),
      variant: j,
      ref: M,
      mod: { multiline: y },
      children: h
    })
  }), m.cloneElement(I, {
    ...F,
    [o]: P,
    onMouseEnter: H,
    onMouseLeave: A
  })] });
});
ll.classes = il;
ll.varsResolver = dg;
ll.displayName = "@mantine/core/TooltipFloating";
const ug = m.createContext({ withinGroup: !1 }), yS = {
  openDelay: 0,
  closeDelay: 0
};
function Yd(e) {
  const { openDelay: t, closeDelay: n, children: o } = ie("TooltipGroup", yS, e);
  return /* @__PURE__ */ i.jsx(ug, {
    value: { withinGroup: !0 },
    children: /* @__PURE__ */ i.jsx(fy, {
      delay: {
        open: t,
        close: n
      },
      children: o
    })
  });
}
Yd.displayName = "@mantine/core/TooltipGroup";
Yd.extend = (e) => e;
function xS(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function wS(e) {
  const t = xS(e.middlewares), n = [xy(e.offset)];
  return t.shift && n.push(Wp(typeof t.shift == "boolean" ? { padding: 8 } : {
    padding: 8,
    ...t.shift
  })), t.flip && n.push(typeof t.flip == "boolean" ? Fu() : Fu(t.flip)), n.push(wy({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), t.inline ? n.push(typeof t.inline == "boolean" ? Ml() : Ml(t.inline)) : e.inline && n.push(Ml()), n;
}
function jS(e) {
  const [t, n] = m.useState(e.defaultOpened), o = typeof e.opened == "boolean" ? e.opened : t, r = m.use(ug).withinGroup, s = on(), a = m.useCallback((N) => {
    n(N), N && w(s);
  }, [s]), { x: l, y: c, context: d, refs: f, placement: p, middlewareData: { arrow: { x: h, y: v } = {} } } = qp({
    strategy: e.strategy,
    placement: e.position,
    open: o,
    onOpenChange: a,
    middleware: wS(e),
    whileElementsMounted: jy
  }), { delay: g, currentId: y, setCurrentId: w } = py(d, { id: s }), { getReferenceProps: x, getFloatingProps: C } = hy([
    my(d, {
      enabled: e.events?.hover,
      delay: r ? g : {
        open: e.openDelay,
        close: e.closeDelay
      },
      mouseOnly: !e.events?.touch,
      handleClose: e.interactive ? gy() : null
    }),
    vy(d, {
      enabled: e.events?.focus,
      visibleOnly: !0
    }),
    by(d, { role: "tooltip" }),
    yy(d, { enabled: typeof e.opened > "u" })
  ]), j = m.useRef(p);
  Di(() => {
    j.current !== p && (j.current = p, e.onPositionChange?.(p));
  }, [p]);
  const k = o && y && y !== s;
  return {
    x: l,
    y: c,
    arrowX: h,
    arrowY: v,
    reference: f.setReference,
    floating: f.setFloating,
    getFloatingProps: C,
    getReferenceProps: x,
    isGroupPhase: k,
    opened: o,
    placement: p
  };
}
const SS = {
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
  zIndex: Yo("popover"),
  middlewares: {
    flip: !0,
    shift: !0,
    inline: !1
  }
}, fg = We((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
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
}), tr = ye((e) => {
  const t = ie("Tooltip", SS, e), { children: n, position: o, refProp: r, label: s, openDelay: a, closeDelay: l, onPositionChange: c, opened: d, defaultOpened: f, withinPortal: p, radius: h, color: v, classNames: g, styles: y, unstyled: w, style: x, className: C, withArrow: j, arrowSize: k, arrowOffset: N, arrowRadius: L, arrowPosition: O, offset: T, transitionProps: $, multiline: R, events: B, interactive: z, zIndex: _, disabled: D, onClick: V, onMouseEnter: M, onMouseLeave: E, inline: I, variant: P, keepMounted: F, vars: H, portalProps: A, mod: U, floatingStrategy: J, middlewares: te, autoContrast: se, attributes: ue, target: fe, ref: Ee, ...ne } = t, { dir: G } = Pi(), le = m.useRef(null), me = jS({
    position: Sy(G, o),
    closeDelay: l,
    openDelay: a,
    onPositionChange: c,
    opened: d,
    defaultOpened: f,
    events: B,
    interactive: z,
    arrowRef: le,
    arrowOffset: N,
    offset: typeof T == "number" ? T + (j ? k / 2 : 0) : T,
    inline: I,
    strategy: J,
    middlewares: te
  });
  m.useEffect(() => {
    const we = fe instanceof HTMLElement ? fe : typeof fe == "string" ? document.querySelector(fe) : fe?.current || null;
    we && me.reference(we);
  }, [fe, me]);
  const be = _e({
    name: "Tooltip",
    props: t,
    classes: il,
    className: C,
    style: x,
    classNames: g,
    styles: y,
    unstyled: w,
    attributes: ue,
    rootSelector: "tooltip",
    vars: H,
    varsResolver: fg
  }), ee = Ti(n);
  if (!fe && !ee) throw new Error("[@mantine/core] Tooltip component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const K = be("tooltip"), q = z && !D && !!me.opened, Y = O === "merge" && j ? ky({
    position: me.placement,
    dir: G
  }) : void 0;
  if (fe) {
    const we = of($, {
      duration: 100,
      transition: "fade"
    });
    return /* @__PURE__ */ i.jsx(i.Fragment, { children: /* @__PURE__ */ i.jsx(Ja, {
      ...A,
      withinPortal: p,
      children: /* @__PURE__ */ i.jsx(ri, {
        ...we,
        keepMounted: F,
        mounted: !D && !!me.opened,
        duration: me.isGroupPhase ? 10 : we.duration,
        children: (ke) => /* @__PURE__ */ i.jsxs(ae, {
          ...ne,
          "data-fixed": J === "fixed" || void 0,
          variant: P,
          mod: [{
            multiline: R,
            interactive: q
          }, U],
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
          children: [s, /* @__PURE__ */ i.jsx(_u, {
            ref: le,
            arrowX: me.arrowX,
            arrowY: me.arrowY,
            visible: j,
            position: me.placement,
            arrowSize: k,
            arrowOffset: N,
            arrowRadius: L,
            arrowPosition: O,
            ...be("arrow")
          })]
        })
      })
    }) });
  }
  const oe = ee.props, Ne = ot(me.reference, ad(ee), Ee), De = of($, {
    duration: 100,
    transition: "fade"
  });
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [/* @__PURE__ */ i.jsx(Ja, {
    ...A,
    withinPortal: p,
    children: /* @__PURE__ */ i.jsx(ri, {
      ...De,
      keepMounted: F,
      mounted: !D && !!me.opened,
      duration: me.isGroupPhase ? 10 : De.duration,
      children: (we) => /* @__PURE__ */ i.jsxs(ae, {
        ...ne,
        "data-fixed": J === "fixed" || void 0,
        variant: P,
        mod: [{
          multiline: R,
          interactive: q
        }, U],
        ...me.getFloatingProps({
          ref: me.floating,
          className: be("tooltip").className,
          style: {
            ...be("tooltip").style,
            ...we,
            ...Y,
            zIndex: _,
            top: me.y ?? 0,
            left: me.x ?? 0
          }
        }),
        children: [s, /* @__PURE__ */ i.jsx(_u, {
          ref: le,
          arrowX: me.arrowX,
          arrowY: me.arrowY,
          visible: j,
          position: me.placement,
          arrowSize: k,
          arrowOffset: N,
          arrowRadius: L,
          arrowPosition: O,
          ...be("arrow")
        })]
      })
    })
  }), m.cloneElement(ee, me.getReferenceProps({
    onClick: V,
    onMouseEnter: M,
    onMouseLeave: E,
    onMouseMove: t.onMouseMove,
    onPointerDown: t.onPointerDown,
    onPointerEnter: t.onPointerEnter,
    ...oe,
    className: Kn(C, oe.className),
    [r]: Ne
  }))] });
});
tr.classes = il;
tr.varsResolver = fg;
tr.displayName = "@mantine/core/Tooltip";
tr.Floating = ll;
tr.Group = Yd;
var pg = {
  root: "m_cf365364",
  indicator: "m_9e182ccd",
  label: "m_1738fcb2",
  input: "m_1714d588",
  control: "m_69686b9b",
  innerLabel: "m_78882f40"
};
const kS = { withItemsBorders: !0 }, hg = We((e, { radius: t, color: n, transitionDuration: o, size: r, transitionTimingFunction: s }) => ({ root: {
  "--sc-radius": t === void 0 ? void 0 : Tt(t),
  "--sc-color": n ? mt(n, e) : void 0,
  "--sc-shadow": n ? void 0 : "var(--mantine-shadow-xs)",
  "--sc-transition-duration": o === void 0 ? void 0 : `${o}ms`,
  "--sc-transition-timing-function": s,
  "--sc-padding": Je(r, "sc-padding"),
  "--sc-font-size": si(r)
} })), jo = ko((e) => {
  const t = ie("SegmentedControl", kS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: l, data: c, value: d, defaultValue: f, onChange: p, size: h, name: v, disabled: g, readOnly: y, fullWidth: w, orientation: x, radius: C, color: j, transitionDuration: k, transitionTimingFunction: N, variant: L, autoContrast: O, withItemsBorders: T, mod: $, attributes: R, ref: B, ...z } = t, _ = _e({
    name: "SegmentedControl",
    props: t,
    classes: pg,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: R,
    vars: l,
    varsResolver: hg
  }), D = Qo(), V = c.map((ne) => $w(ne) ? {
    label: `${ne}`,
    value: ne
  } : ne), M = Rw(), [E, I] = m.useState(Zu()), [P, F] = m.useState(null), [H, A] = m.useState({}), U = (ne, G) => {
    ne === null || H[G] === ne || (H[G] = ne, A({ ...H }));
  }, [J, te] = xt({
    value: d,
    defaultValue: f,
    finalValue: Array.isArray(c) ? V.find((ne) => !ne.disabled)?.value ?? c[0]?.value ?? null : null,
    onChange: p
  }), se = on(v), ue = V.map((ne) => `${ne.value}`), fe = V.map((ne) => /* @__PURE__ */ m.createElement(ae, {
    ..._("control"),
    mod: {
      active: J === ne.value,
      orientation: x
    },
    key: `${ne.value}`
  }, /* @__PURE__ */ m.createElement("input", {
    ..._("input"),
    disabled: g || ne.disabled,
    type: "radio",
    name: se,
    value: `${ne.value}`,
    id: `${se}-${ne.value}`,
    checked: J === ne.value,
    onChange: () => !y && te(ne.value),
    "data-focus-ring": D.focusRing,
    key: `${ne.value}-input`
  }), /* @__PURE__ */ m.createElement(ae, {
    component: "label",
    ..._("label"),
    mod: {
      active: J === ne.value && !(g || ne.disabled),
      disabled: g || ne.disabled,
      "read-only": y
    },
    htmlFor: `${se}-${ne.value}`,
    ref: (G) => U(G, `${ne.value}`),
    __vars: { "--sc-label-color": j !== void 0 ? Gr({
      color: j,
      theme: D,
      autoContrast: O
    }) : void 0 },
    key: `${ne.value}-label`
  }, /* @__PURE__ */ i.jsx("span", {
    ..._("innerLabel"),
    children: ne.label
  })))), Ee = ot(B, F);
  return ef(() => {
    I(Zu());
  }, [c.length]), ef(() => {
    A((ne) => {
      const G = {};
      return ue.forEach((le) => {
        le in ne && (G[le] = ne[le]);
      }), Object.keys(G).length === Object.keys(ne).length ? ne : G;
    });
  }, [ue]), c.length === 0 ? null : /* @__PURE__ */ i.jsxs(ae, {
    ..._("root"),
    variant: L,
    size: h,
    ref: Ee,
    mod: [{
      "full-width": w,
      orientation: x,
      initialized: M,
      "with-items-borders": T
    }, $],
    ...z,
    role: "radiogroup",
    "data-disabled": g,
    children: [typeof J < "u" && /* @__PURE__ */ i.jsx(Ui, {
      target: H[`${J}`],
      parent: P,
      component: "span",
      transitionDuration: "var(--sc-transition-duration)",
      ..._("indicator")
    }, E), fe]
  });
});
jo.classes = pg;
jo.varsResolver = hg;
jo.displayName = "@mantine/core/SegmentedControl";
const CS = {
  size: "sm",
  withCheckIcon: !0,
  allowDeselect: !0,
  checkIconPosition: "left",
  openOnFocus: !0
}, jr = ko((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "Select"
  ], CS, e), { classNames: n, styles: o, unstyled: r, vars: s, dropdownOpened: a, defaultDropdownOpened: l, onDropdownClose: c, onDropdownOpen: d, onFocus: f, onBlur: p, onClick: h, onChange: v, data: g, value: y, defaultValue: w, selectFirstOptionOnChange: x, selectFirstOptionOnDropdownOpen: C, onOptionSubmit: j, comboboxProps: k, readOnly: N, disabled: L, filter: O, limit: T, withScrollArea: $, maxDropdownHeight: R, floatingHeight: B, size: z, searchable: _, rightSection: D, checkIconPosition: V, withCheckIcon: M, withAlignedLabels: E, nothingFoundMessage: I, name: P, form: F, searchValue: H, defaultSearchValue: A, onSearchChange: U, allowDeselect: J, error: te, rightSectionPointerEvents: se, id: ue, clearable: fe, clearSectionMode: Ee, clearButtonProps: ne, hiddenInputProps: G, renderOption: le, onClear: me, autoComplete: be, scrollAreaProps: ee, __defaultRightSection: K, __clearSection: q, __clearable: Y, chevronColor: oe, autoSelectOnBlur: Ne, openOnFocus: De, attributes: we, ...ke } = t, rt = m.useMemo(() => um(g), [g]), Be = m.useRef({}), Se = m.useMemo(() => fm(rt), [rt]), St = on(ue), [Oe, Qe, xn] = xt({
    value: y,
    defaultValue: w,
    finalValue: null,
    onChange: v
  }), Rt = Oe != null ? `${Oe}` in Se ? Se[`${Oe}`] : Be.current[`${Oe}`] : void 0, an = Ew(Rt), [Mt, to, no] = xt({
    value: H,
    defaultValue: A,
    finalValue: Rt ? Rt.label : "",
    onChange: U
  }), st = zd({
    opened: a,
    defaultOpened: l,
    onDropdownOpen: () => {
      d?.(), C ? st.selectFirstOption() : st.updateSelectedOptionIndex("active", { scrollIntoView: !0 });
    },
    onDropdownClose: () => {
      c?.(), setTimeout(st.resetSelectedOption, 0);
    }
  }), Gt = (W) => {
    to(W), st.resetSelectedOption();
  }, { resolvedClassNames: No, resolvedStyles: ar } = Fi({
    props: t,
    styles: o,
    classNames: n
  });
  m.useEffect(() => {
    x && st.selectFirstOption();
  }, [x, Mt]), m.useEffect(() => {
    y === null && Gt(""), y != null && Rt && (an?.value !== Rt.value || an?.label !== Rt.label) && Gt(Rt.label);
  }, [y, Rt]), m.useEffect(() => {
    !xn && !no && Gt(Oe != null ? `${Oe}` in Se ? Se[`${Oe}`]?.label : Be.current[`${Oe}`]?.label || "" : "");
  }, [Se, Oe]), m.useEffect(() => {
    Oe && `${Oe}` in Se && (Be.current[`${Oe}`] = Se[`${Oe}`]);
  }, [Se, Oe]);
  const Po = /* @__PURE__ */ i.jsx(Me.ClearButton, {
    ...ne,
    onClear: () => {
      Qe(null, null), Gt(""), me?.();
    }
  }), In = fe && Oe != null && !L && !N;
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [/* @__PURE__ */ i.jsxs(Me, {
    store: st,
    __staticSelector: "Select",
    classNames: No,
    styles: ar,
    unstyled: r,
    readOnly: N,
    size: z,
    attributes: we,
    floatingHeight: B,
    keepMounted: Ne,
    onOptionSubmit: (W) => {
      j?.(W);
      const xe = J && `${Se[W].value}` == `${Oe}` ? null : Se[W], ze = xe ? xe.value : null;
      ze !== Oe && Qe(ze, xe), !xn && Gt(ze != null && xe?.label || ""), st.closeDropdown();
    },
    ...k,
    children: [/* @__PURE__ */ i.jsx(Me.Target, {
      targetType: _ ? "input" : "button",
      autoComplete: be,
      withExpandedAttribute: !0,
      children: /* @__PURE__ */ i.jsx(Wt, {
        id: St,
        __defaultRightSection: /* @__PURE__ */ i.jsx(Me.Chevron, {
          size: z,
          error: te,
          unstyled: r,
          color: oe
        }),
        __clearSection: Po,
        __clearable: In,
        __clearSectionMode: Ee,
        rightSection: D,
        rightSectionPointerEvents: se || "none",
        ...ke,
        size: z,
        __staticSelector: "Select",
        disabled: L,
        readOnly: N || !_,
        value: Mt,
        onChange: (W) => {
          if (cj(W)) {
            if (!N) {
              const xe = Ij(Se, W.currentTarget.value);
              xe && `${xe.value}` != `${Oe}` && (Qe(xe.value, xe), !xn && Gt(xe.label));
            }
            return;
          }
          Gt(W.currentTarget.value), st.openDropdown(), x && st.selectFirstOption();
        },
        onFocus: (W) => {
          De && _ && st.openDropdown(), f?.(W);
        },
        onBlur: (W) => {
          Ne && st.clickSelectedOption(), st.closeDropdown();
          const xe = Oe != null && (`${Oe}` in Se ? Se[`${Oe}`] : Be.current[`${Oe}`]);
          Gt(xe && xe.label || ""), p?.(W);
        },
        onClick: (W) => {
          _ ? st.openDropdown() : st.toggleDropdown(), h?.(W);
        },
        classNames: No,
        styles: ar,
        unstyled: r,
        pointer: !_,
        error: te,
        attributes: we
      })
    }), /* @__PURE__ */ i.jsx(lj, {
      data: rt,
      hidden: N || L,
      filter: O,
      search: Mt,
      limit: T,
      hiddenWhenEmpty: !I,
      withScrollArea: $,
      maxDropdownHeight: R,
      filterOptions: !!_ && Rt?.label !== Mt,
      value: Oe,
      checkIconPosition: V,
      withCheckIcon: M,
      withAlignedLabels: E,
      nothingFoundMessage: I,
      unstyled: r,
      labelId: ke.label ? `${St}-label` : void 0,
      "aria-label": ke.label ? void 0 : ke["aria-label"],
      renderOption: le,
      scrollAreaProps: ee
    })]
  }), /* @__PURE__ */ i.jsx(Me.HiddenInput, {
    value: Oe,
    name: P,
    form: F,
    disabled: L,
    ...G
  })] });
});
jr.classes = {
  ...Wt.classes,
  ...Me.classes
};
jr.displayName = "@mantine/core/Select";
function mg(e) {
  if (e !== void 0)
    return typeof e == "number" ? Xe(e) : e;
}
function ES({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = Qo(), l = t === void 0 ? e : t, c = o !== void 0, d = xd({
    "--sg-spacing-x": Ot(xr(e)),
    "--sg-spacing-y": Ot(xr(l)),
    "--sg-auto-rows": r,
    ...c ? { "--sg-min-col-width": mg(o) } : { "--sg-cols": xr(n)?.toString() }
  }), f = La(a.breakpoints).reduce((h, v) => (h[v] || (h[v] = {}), typeof e == "object" && e[v] !== void 0 && (h[v]["--sg-spacing-x"] = Ot(e[v])), typeof l == "object" && l[v] !== void 0 && (h[v]["--sg-spacing-y"] = Ot(l[v])), !c && typeof n == "object" && n[v] !== void 0 && (h[v]["--sg-cols"] = n[v]), h), {}), p = vw(La(f), a.breakpoints).filter((h) => La(f[h.value]).length > 0).map((h) => ({
    query: `(min-width: ${a.breakpoints[h.value]})`,
    styles: f[h.value]
  }));
  return /* @__PURE__ */ i.jsx(yd, {
    styles: d,
    media: p,
    selector: s
  });
}
function Hl(e) {
  return typeof e == "object" && e !== null ? La(e) : [];
}
function NS(e) {
  return e.sort((t, n) => oi(t) - oi(n));
}
function PS({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o }) {
  return NS(Array.from(/* @__PURE__ */ new Set([
    ...Hl(e),
    ...Hl(t),
    ...o !== void 0 ? [] : Hl(n)
  ])));
}
function TS({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = t === void 0 ? e : t, l = o !== void 0, c = xd({
    "--sg-spacing-x": Ot(xr(e)),
    "--sg-spacing-y": Ot(xr(a)),
    "--sg-auto-rows": r,
    ...l ? { "--sg-min-col-width": mg(o) } : { "--sg-cols": xr(n)?.toString() }
  }), d = PS({
    spacing: e,
    verticalSpacing: t,
    cols: n,
    minColWidth: o
  }), f = d.reduce((h, v) => (h[v] || (h[v] = {}), typeof e == "object" && e[v] !== void 0 && (h[v]["--sg-spacing-x"] = Ot(e[v])), typeof a == "object" && a[v] !== void 0 && (h[v]["--sg-spacing-y"] = Ot(a[v])), !l && typeof n == "object" && n[v] !== void 0 && (h[v]["--sg-cols"] = n[v]), h), {}), p = d.map((h) => ({
    query: `simple-grid (min-width: ${h})`,
    styles: f[h]
  }));
  return /* @__PURE__ */ i.jsx(yd, {
    styles: c,
    container: p,
    selector: s
  });
}
var gg = {
  container: "m_925c2d2c",
  root: "m_2415a157"
};
const RS = {
  cols: 1,
  spacing: "md",
  type: "media"
}, Bn = ye((e) => {
  const t = ie("SimpleGrid", RS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: l, cols: c, verticalSpacing: d, spacing: f, type: p, minColWidth: h, autoFlow: v, autoRows: g, attributes: y, ...w } = t, x = _e({
    name: "SimpleGrid",
    classes: gg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: l
  }), C = xh(), j = h !== void 0 ? v || "auto-fill" : void 0;
  return p === "container" ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [/* @__PURE__ */ i.jsx(TS, {
    ...t,
    selector: `.${C}`
  }), /* @__PURE__ */ i.jsx("div", {
    ...x("container"),
    children: /* @__PURE__ */ i.jsx(ae, {
      ...x("root", { className: C }),
      ...w,
      "data-auto-cols": j
    })
  })] }) : /* @__PURE__ */ i.jsxs(i.Fragment, { children: [/* @__PURE__ */ i.jsx(ES, {
    ...t,
    selector: `.${C}`
  }), /* @__PURE__ */ i.jsx(ae, {
    ...x("root", { className: C }),
    ...w,
    "data-auto-cols": j
  })] });
});
Bn.classes = gg;
Bn.displayName = "@mantine/core/SimpleGrid";
const [MS, IS] = Zn("Table component was not found in the tree");
var ea = {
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
function AS(e, t) {
  if (!t) return;
  const n = {};
  return t.columnBorder && e.withColumnBorders && (n["data-with-column-border"] = !0), t.rowBorder && e.withRowBorders && (n["data-with-row-border"] = !0), t.striped && e.striped && (n["data-striped"] = e.striped), t.highlightOnHover && e.highlightOnHover && (n["data-hover"] = !0), t.captionSide && e.captionSide && (n["data-side"] = e.captionSide), t.stickyHeader && e.stickyHeader && (n["data-sticky"] = !0), n;
}
function nr(e, t) {
  const n = `Table${e.charAt(0).toUpperCase()}${e.slice(1)}`, o = ye((r) => {
    const s = ie(n, {}, r), { classNames: a, className: l, style: c, styles: d, ...f } = s, p = IS();
    return /* @__PURE__ */ i.jsx(ae, {
      component: e,
      ...AS(p, t),
      ...p.getStyles(e, {
        className: l,
        classNames: a,
        style: c,
        styles: d,
        props: s
      }),
      ...f
    });
  });
  return o.displayName = `@mantine/core/${n}`, o.classes = ea, o;
}
const bc = nr("th", { columnBorder: !0 }), vg = nr("td", { columnBorder: !0 }), _a = nr("tr", {
  rowBorder: !0,
  striped: !0,
  highlightOnHover: !0
}), bg = nr("thead", { stickyHeader: !0 }), yg = nr("tbody"), xg = nr("tfoot"), wg = nr("caption", { captionSide: !0 }), LS = { type: "scrollarea" }, jg = We((e, { minWidth: t, maxHeight: n, type: o }) => ({ scrollContainer: {
  "--table-min-width": Xe(t),
  "--table-max-height": Xe(n),
  "--table-overflow": o === "native" ? "auto" : void 0
} })), cl = ye((e) => {
  const t = ie("TableScrollContainer", LS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: l, children: c, minWidth: d, maxHeight: f, type: p, scrollAreaProps: h, attributes: v, ...g } = t, y = _e({
    name: "TableScrollContainer",
    classes: ea,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: v,
    vars: l,
    varsResolver: jg,
    rootSelector: "scrollContainer"
  });
  return /* @__PURE__ */ i.jsx(ae, {
    component: p === "scrollarea" ? Rn : "div",
    ...p === "scrollarea" ? f ? {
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
      children: c
    })
  });
});
cl.classes = ea;
cl.varsResolver = jg;
cl.displayName = "@mantine/core/TableScrollContainer";
function Xd({ data: e }) {
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    e.caption && /* @__PURE__ */ i.jsx(wg, { children: e.caption }),
    e.head && /* @__PURE__ */ i.jsx(bg, { children: /* @__PURE__ */ i.jsx(_a, { children: e.head.map((t, n) => /* @__PURE__ */ i.jsx(bc, { children: t }, n)) }) }),
    e.body && /* @__PURE__ */ i.jsx(yg, { children: e.body.map((t, n) => /* @__PURE__ */ i.jsx(_a, { children: t.map((o, r) => /* @__PURE__ */ i.jsx(vg, { children: o }, r)) }, n)) }),
    e.foot && /* @__PURE__ */ i.jsx(xg, { children: /* @__PURE__ */ i.jsx(_a, { children: e.foot.map((t, n) => /* @__PURE__ */ i.jsx(bc, { children: t }, n)) }) })
  ] });
}
Xd.displayName = "@mantine/core/TableDataRenderer";
const $S = {
  withRowBorders: !0,
  verticalSpacing: 7
}, Sg = We((e, { layout: t, captionSide: n, horizontalSpacing: o, verticalSpacing: r, borderColor: s, stripedColor: a, highlightOnHoverColor: l, striped: c, highlightOnHover: d, stickyHeaderOffset: f, stickyHeader: p }) => ({ table: {
  "--table-layout": t,
  "--table-caption-side": n,
  "--table-horizontal-spacing": Ot(o),
  "--table-vertical-spacing": Ot(r),
  "--table-border-color": s ? mt(s, e) : void 0,
  "--table-striped-color": c && a ? mt(a, e) : void 0,
  "--table-highlight-on-hover-color": d && l ? mt(l, e) : void 0,
  "--table-sticky-header-offset": p ? Xe(f) : void 0
} })), bt = ye((e) => {
  const t = ie("Table", $S, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: l, horizontalSpacing: c, verticalSpacing: d, captionSide: f, stripedColor: p, highlightOnHoverColor: h, striped: v, highlightOnHover: g, withColumnBorders: y, withRowBorders: w, withTableBorder: x, borderColor: C, layout: j, data: k, children: N, stickyHeader: L, stickyHeaderOffset: O, mod: T, tabularNums: $, attributes: R, ...B } = t, z = _e({
    name: "Table",
    props: t,
    className: o,
    style: r,
    classes: ea,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: R,
    rootSelector: "table",
    vars: l,
    varsResolver: Sg,
    stable: !0
  }), _ = v === !0 ? "odd" : v || void 0, D = f || "bottom", V = m.useMemo(() => ({
    getStyles: z,
    stickyHeader: L,
    striped: _,
    highlightOnHover: g,
    withColumnBorders: y,
    withRowBorders: w,
    captionSide: D
  }), [
    z,
    L,
    _,
    g,
    y,
    w,
    D
  ]);
  return /* @__PURE__ */ i.jsx(MS, {
    value: V,
    children: /* @__PURE__ */ i.jsx(ae, {
      component: "table",
      mod: [{
        withTableBorder: x,
        tabularNums: $
      }, T],
      ...z("table"),
      ...B,
      children: N || !!k && /* @__PURE__ */ i.jsx(Xd, { data: k })
    })
  });
});
bt.classes = ea;
bt.varsResolver = Sg;
bt.displayName = "@mantine/core/Table";
bt.Td = vg;
bt.Th = bc;
bt.Tr = _a;
bt.Thead = bg;
bt.Tbody = yg;
bt.Tfoot = xg;
bt.Caption = wg;
bt.ScrollContainer = cl;
bt.DataRenderer = Xd;
const [DS, Jd] = Zn("Tabs component was not found in the tree");
var ta = {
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
const Zd = ye((e) => {
  const t = ie("TabsList", null, e), { children: n, className: o, grow: r, justify: s, classNames: a, styles: l, style: c, mod: d, ...f } = t, p = Jd();
  return /* @__PURE__ */ i.jsx(ae, {
    ...p.getStyles("list", {
      className: o,
      style: c,
      classNames: a,
      styles: l,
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
Zd.classes = ta;
Zd.displayName = "@mantine/core/TabsList";
const Qd = ye((e) => {
  const t = ie("TabsPanel", null, e), { children: n, className: o, value: r, classNames: s, styles: a, style: l, mod: c, keepMounted: d, ...f } = t, p = bh(), h = Jd();
  m.useEffect(() => (h.setMountedPanel(r, !0), () => {
    h.setMountedPanel(r, !1);
  }), [r]);
  const v = h.value === r, g = h.keepMounted || d, y = h.keepMountedMode !== "display-none", w = g && y && p !== "test" ? /* @__PURE__ */ i.jsx(m.Activity, {
    mode: v ? "visible" : "hidden",
    children: n
  }) : g || v ? n : null;
  return /* @__PURE__ */ i.jsx(ae, {
    ...h.getStyles("panel", {
      className: o,
      classNames: s,
      styles: a,
      style: [l, v ? void 0 : { display: "none" }],
      props: t
    }),
    mod: [{ orientation: h.orientation }, c],
    role: "tabpanel",
    id: h.getPanelId(r),
    "aria-labelledby": h.getTabId(r),
    ...f,
    children: w
  });
});
Qd.classes = ta;
Qd.displayName = "@mantine/core/TabsPanel";
const eu = ye((e) => {
  const t = ie("TabsTab", null, e), { className: n, children: o, rightSection: r, leftSection: s, value: a, onClick: l, onKeyDown: c, disabled: d, color: f, style: p, classNames: h, styles: v, vars: g, mod: y, tabIndex: w, ...x } = t, C = Qo(), { dir: j } = Pi(), k = Jd(), N = a === k.value, L = (T) => {
    k.onChange(k.allowTabDeactivation && a === k.value ? null : a), l?.(T);
  }, O = {
    classNames: h,
    styles: v,
    props: t
  };
  return /* @__PURE__ */ i.jsxs(En, {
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
    tabIndex: w !== void 0 ? w : N || k.value === null ? 0 : -1,
    "aria-controls": k.mountedPanels.current.has(a) ? k.getPanelId(a) : void 0,
    onClick: L,
    __vars: { "--tabs-color": f ? mt(f, C) : void 0 },
    onKeyDown: Fp({
      siblingSelector: '[role="tab"]',
      parentSelector: '[role="tablist"]',
      activateOnFocus: k.activateTabWithKeyboard,
      loop: k.loop,
      orientation: k.orientation || "horizontal",
      dir: j,
      onKeyDown: c
    }),
    ...x,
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
eu.classes = ta;
eu.displayName = "@mantine/core/TabsTab";
const Pf = "Tabs.Tab or Tabs.Panel component was rendered with invalid value or without value", OS = {
  keepMounted: !0,
  keepMountedMode: "activity",
  orientation: "horizontal",
  loop: !0,
  activateTabWithKeyboard: !0,
  variant: "default",
  placement: "left"
}, kg = We((e, { radius: t, color: n, autoContrast: o }) => ({ root: {
  "--tabs-radius": Tt(t),
  "--tabs-color": mt(n, e),
  "--tabs-text-color": Gs(o, e) ? Gr({
    color: n,
    theme: e,
    autoContrast: o
  }) : void 0
} })), vt = ye((e) => {
  const t = ie("Tabs", OS, e), { defaultValue: n, value: o, onChange: r, orientation: s, children: a, loop: l, id: c, activateTabWithKeyboard: d, allowTabDeactivation: f, variant: p, color: h, radius: v, inverted: g, placement: y, keepMounted: w, keepMountedMode: x, classNames: C, styles: j, unstyled: k, className: N, style: L, vars: O, autoContrast: T, mod: $, attributes: R, ...B } = t, z = on(c), _ = m.useRef(/* @__PURE__ */ new Set()), D = ww(), V = m.useCallback((P, F) => {
    const H = _.current;
    F && !H.has(P) ? (H.add(P), D()) : !F && H.has(P) && (H.delete(P), D());
  }, []), [M, E] = xt({
    value: o,
    defaultValue: n,
    finalValue: null,
    onChange: r
  }), I = _e({
    name: "Tabs",
    props: t,
    classes: ta,
    className: N,
    style: L,
    classNames: C,
    styles: j,
    unstyled: k,
    attributes: R,
    vars: O,
    varsResolver: kg
  });
  return /* @__PURE__ */ i.jsx(DS, {
    value: {
      placement: y,
      value: M,
      orientation: s,
      id: z,
      loop: l,
      activateTabWithKeyboard: d,
      getTabId: ai(`${z}-tab`, Pf),
      getPanelId: ai(`${z}-panel`, Pf),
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
      mountedPanels: _,
      setMountedPanel: V
    },
    children: /* @__PURE__ */ i.jsx(ae, {
      id: z,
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
vt.classes = ta;
vt.varsResolver = kg;
vt.displayName = "@mantine/core/Tabs";
vt.Tab = eu;
vt.Panel = Qd;
vt.List = Zd;
const Ze = ye((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "TextInput"
  ], null, e);
  return /* @__PURE__ */ i.jsx(Wt, {
    component: "input",
    ...t,
    __staticSelector: "TextInput"
  });
});
Ze.classes = Wt.classes;
Ze.displayName = "@mantine/core/TextInput";
function Ps(e, t) {
  for (const n of t) {
    if (n.value === e) return n;
    if (Array.isArray(n.children)) {
      const o = Ps(e, n.children);
      if (o) return o;
    }
  }
  return null;
}
function ci(e, t, n = []) {
  const o = Ps(e, t);
  return o ? !Array.isArray(o.children) || o.children.length === 0 ? [o.value] : (o.children.forEach((r) => {
    Array.isArray(r.children) && r.children.length > 0 ? ci(r.value, t, n) : n.push(r.value);
  }), n) : n;
}
function Cg(e) {
  return e.reduce((t, n) => (Array.isArray(n.children) && n.children.length > 0 ? t.push(...Cg(n.children)) : t.push(n.value), t), []);
}
function dl(e, t, n = []) {
  const o = [];
  for (const r of e) if (Array.isArray(r.children) && r.children.length > 0) {
    const s = dl(r.children, t, n);
    if (s.currentTreeChecked.length === r.children.length) {
      const a = s.currentTreeChecked.every((c) => c.checked), l = {
        checked: a,
        indeterminate: !a,
        value: r.value,
        hasChildren: !0
      };
      o.push(l), n.push(l);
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
function zS(e, t, n) {
  return n.length === 0 ? !1 : n.includes(e) ? !0 : dl(t, n).result.some((o) => o.value === e && o.checked);
}
const FS = Nh(zS);
function _S(e, t, n) {
  return n.length === 0 ? !1 : dl(t, n).result.some((o) => o.value === e && o.indeterminate);
}
const BS = Nh(_S);
function Eg(e, t, n, o = {}) {
  return t.forEach((r) => {
    o[r.value] = r.value in e ? e[r.value] : r.value === n, Array.isArray(r.children) && Eg(e, r.children, n, o);
  }), o;
}
function VS(e, t, n) {
  if (n) return e;
  const o = [];
  return e.forEach((r) => o.push(...ci(r, t))), Array.from(new Set(o));
}
function Ng(e) {
  const t = [];
  for (const n of e)
    t.push(n.value), Array.isArray(n.children) && n.children.length > 0 && t.push(...Ng(n.children));
  return t;
}
function Pg({ initialSelectedState: e = [], expandedState: t, initialCheckedState: n = [], checkedState: o, initialExpandedState: r = {}, selectedState: s, multiple: a = !1, onNodeCollapse: l, onNodeExpand: c, onCheckedStateChange: d, onSelectedStateChange: f, onExpandedStateChange: p, onLoadChildren: h, checkStrictly: v = !1 } = {}) {
  const [g, y] = m.useState([]), [w, x] = xt({
    value: t,
    defaultValue: r,
    finalValue: {},
    onChange: p
  }), [C, j] = xt({
    value: s,
    defaultValue: e,
    finalValue: [],
    onChange: f
  }), [k, N] = xt({
    value: o,
    defaultValue: n,
    finalValue: [],
    onChange: d
  }), [L, O] = m.useState(null), T = m.useRef(/* @__PURE__ */ new Set()), $ = m.useRef(/* @__PURE__ */ new Set()), [R, B] = m.useState([]), [z, _] = m.useState({}), D = m.useCallback((K) => {
    x(Eg(w, K, C)), N(VS(k, K, v)), y(K);
  }, [
    C,
    k,
    w,
    v
  ]), V = m.useCallback(async (K) => {
    if (h && !(T.current.has(K) || $.current.has(K))) {
      T.current.add(K), B(Array.from(T.current)), _((q) => {
        if (!(K in q)) return q;
        const Y = { ...q };
        return delete Y[K], Y;
      });
      try {
        await h(K), $.current.add(K);
      } catch (q) {
        const Y = q instanceof Error ? q : new Error(String(q));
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
    const q = Ps(K, g);
    q && q.hasChildren && !Array.isArray(q.children) && V(K);
  }, [
    h,
    g,
    V
  ]), E = m.useCallback((K) => {
    const q = {
      ...w,
      [K]: !w[K]
    };
    q[K] ? c?.(K) : l?.(K), q[K] && M(K), x(q);
  }, [
    l,
    c,
    w,
    M
  ]), I = m.useCallback((K) => {
    w[K] !== !1 && l?.(K), x({
      ...w,
      [K]: !1
    });
  }, [l, w]), P = m.useCallback((K) => {
    w[K] !== !0 && c?.(K), M(K), x({
      ...w,
      [K]: !0
    });
  }, [
    c,
    w,
    M
  ]), F = m.useCallback(() => {
    const K = { ...w };
    Object.keys(K).forEach((q) => {
      K[q] = !0, M(q);
    }), x(K);
  }, [w, M]), H = m.useCallback(() => {
    const K = { ...w };
    Object.keys(K).forEach((q) => {
      K[q] = !1;
    }), x(K);
  }, [w]), A = m.useCallback((K) => {
    if (!a)
      return C.includes(K) ? (O(null), []) : (O(K), [K]);
    if (C.includes(K))
      return O(null), C.filter((q) => q !== K);
    O(K), j([...C, K]);
  }, [C]), U = m.useCallback((K) => {
    O(K), j(a ? C.includes(K) ? C : [...C, K] : [K]);
  }, [C]), J = m.useCallback((K) => {
    L === K && O(null), j(C.filter((q) => q !== K));
  }, [C]), te = m.useCallback(() => {
    j([]), O(null);
  }, []), se = m.useCallback((K) => {
    if (v)
      k.includes(K) || N([...k, K]);
    else {
      const q = ci(K, g);
      N(Array.from(/* @__PURE__ */ new Set([...k, ...q])));
    }
  }, [
    g,
    k,
    v
  ]), ue = m.useCallback((K) => {
    if (v) N(k.filter((q) => q !== K));
    else {
      const q = ci(K, g);
      N(k.filter((Y) => !q.includes(Y)));
    }
  }, [
    g,
    k,
    v
  ]), fe = m.useCallback(() => {
    N(v ? Ng(g) : Cg(g));
  }, [g, v]), Ee = m.useCallback(() => {
    N([]);
  }, []), ne = m.useCallback(() => v ? k.map((K) => {
    const q = Ps(K, g);
    return {
      checked: !0,
      indeterminate: !1,
      value: K,
      hasChildren: q ? Array.isArray(q.children) && q.children.length > 0 || !!q.hasChildren : !1
    };
  }) : dl(g, k).result, [
    v,
    k,
    g
  ]), G = m.useCallback((K) => v ? k.includes(K) : FS(K, g, k), [
    v,
    k,
    g
  ]), le = m.useCallback((K) => v ? !1 : BS(K, g, k), [
    v,
    k,
    g
  ]), me = m.useCallback((K) => R.includes(K), [R]), be = m.useCallback((K) => z[K] || null, [z]), ee = m.useCallback((K) => {
    $.current.delete(K), _((q) => {
      if (!(K in q)) return q;
      const Y = { ...q };
      return delete Y[K], Y;
    });
  }, []);
  return m.useMemo(() => ({
    checkStrictly: v,
    multiple: a,
    expandedState: w,
    selectedState: C,
    checkedState: k,
    anchorNode: L,
    initialize: D,
    toggleExpanded: E,
    collapse: I,
    expand: P,
    expandAllNodes: F,
    collapseAllNodes: H,
    setExpandedState: x,
    checkNode: se,
    uncheckNode: ue,
    checkAllNodes: fe,
    uncheckAllNodes: Ee,
    setCheckedState: N,
    toggleSelected: A,
    select: U,
    deselect: J,
    clearSelected: te,
    setSelectedState: j,
    getCheckedNodes: ne,
    isNodeChecked: G,
    isNodeIndeterminate: le,
    isNodeLoading: me,
    getNodeLoadError: be,
    loadNode: V,
    invalidateNode: ee
  }), [
    v,
    a,
    w,
    C,
    k,
    L,
    D,
    E,
    I,
    P,
    F,
    H,
    x,
    se,
    ue,
    fe,
    Ee,
    N,
    A,
    U,
    J,
    te,
    j,
    ne,
    G,
    le,
    me,
    be,
    V,
    ee
  ]);
}
function HS(e, t, n) {
  const o = Ps(t, e);
  if (!o || !o.children) return !1;
  function r(s) {
    for (const a of s)
      if (a.value === n || a.children && r(a.children)) return !0;
    return !1;
  }
  return r(o.children);
}
function US(e, t, n, o) {
  const r = t.getBoundingClientRect(), s = e.clientY - r.top, a = r.height;
  return n ? o ? s < a * 0.5 ? "before" : "inside" : s < a * 0.25 ? "before" : s > a * 0.75 ? "after" : "inside" : s < a * 0.5 ? "before" : "after";
}
const qS = {
  elementProps: {},
  dragHandleProps: void 0
};
function WS({ nodeValue: e, hasChildren: t, isExpanded: n, data: o, onDragDrop: r, dragStateRef: s, allowDrop: a, withDragHandle: l }) {
  const [c, d] = m.useState(!1);
  return m.useEffect(() => {
    if (!l || !c) return;
    const y = () => d(!1);
    return window.addEventListener("mouseup", y), () => window.removeEventListener("mouseup", y);
  }, [l, c]), r ? {
    elementProps: {
      draggable: l ? c : !0,
      onDragStart: (y) => {
        if (l && !c) return;
        y.stopPropagation(), y.dataTransfer.effectAllowed = "move", y.dataTransfer.setData("text/plain", e), s.current.draggedValue = e;
        const w = y.currentTarget, x = w.closest("[role=treeitem]");
        x && x.setAttribute("data-dragging", "true"), requestAnimationFrame(() => {
          w.setAttribute("data-dragging", "true");
        });
      },
      onDragOver: (y) => {
        const w = s.current.draggedValue;
        if (!w || w === e || HS(o, w, e)) return;
        const x = y.currentTarget, C = US(y, x, t, n);
        if (a && !a({
          draggedNode: w,
          targetNode: e,
          position: C
        })) {
          const k = s.current.currentDropTarget;
          k && k !== x && k.removeAttribute("data-drag-over"), x.removeAttribute("data-drag-over"), s.current.currentDropTarget = null;
          return;
        }
        y.preventDefault(), y.stopPropagation(), y.dataTransfer.dropEffect = "move";
        const j = s.current.currentDropTarget;
        j && j !== x && j.removeAttribute("data-drag-over"), x.setAttribute("data-drag-over", C), s.current.currentDropTarget = x;
      },
      onDragLeave: (y) => {
        const w = y.currentTarget, x = y.relatedTarget;
        x && w.contains(x) || (w.removeAttribute("data-drag-over"), s.current.currentDropTarget === w && (s.current.currentDropTarget = null));
      },
      onDrop: (y) => {
        y.preventDefault(), y.stopPropagation();
        const w = y.currentTarget, x = w.getAttribute("data-drag-over");
        w.removeAttribute("data-drag-over");
        const C = s.current.draggedValue;
        if (C && x && C !== e) {
          const j = {
            draggedNode: C,
            targetNode: e,
            position: x
          };
          (!a || a(j)) && r(j);
        }
        s.current.draggedValue = null, s.current.currentDropTarget = null;
      },
      onDragEnd: (y) => {
        const w = y.currentTarget;
        w.removeAttribute("data-dragging");
        const x = w.closest("[role=treeitem]");
        x && x.removeAttribute("data-dragging");
        const C = s.current.currentDropTarget;
        C && C.removeAttribute("data-drag-over"), s.current.draggedValue = null, s.current.currentDropTarget = null, l && d(!1);
      }
    },
    dragHandleProps: l ? { onMouseDown: () => d(!0) } : void 0
  } : qS;
}
function Tf(e, t, n) {
  if (!e || !t) return [];
  const o = n.indexOf(e), r = n.indexOf(t), s = Math.min(o, r), a = Math.max(o, r);
  return n.slice(s, a + 1);
}
function KS(e, t) {
  for (let n = e; n && n !== t; ) {
    if (n.style.display === "none") return !1;
    n = n.parentElement;
  }
  return !0;
}
function tu({ node: e, getStyles: t, rootIndex: n, controller: o, expandOnClick: r, selectOnClick: s, isSubtree: a, level: l = 1, renderNode: c, flatValues: d, allowRangeSelection: f, expandOnSpace: p, checkOnSpace: h, keepMounted: v, onDragDrop: g, allowDrop: y, withDragHandle: w, dragStateRef: x, data: C }) {
  const j = m.useRef(null), k = Array.isArray(e.children) && e.children.length > 0, N = !!e.hasChildren && !k, L = k || N, O = o.isNodeLoading(e.value), T = o.getNodeLoadError(e.value), $ = o.expandedState[e.value] || !1, R = (e.children || []).map((I) => /* @__PURE__ */ i.jsx(tu, {
    node: I,
    flatValues: d,
    getStyles: t,
    rootIndex: void 0,
    level: l + 1,
    controller: o,
    expandOnClick: r,
    isSubtree: !0,
    renderNode: c,
    selectOnClick: s,
    allowRangeSelection: f,
    expandOnSpace: p,
    checkOnSpace: h,
    keepMounted: v,
    onDragDrop: g,
    allowDrop: y,
    withDragHandle: w,
    dragStateRef: x,
    data: C
  }, I.value)), { elementProps: B, dragHandleProps: z } = WS({
    nodeValue: e.value,
    hasChildren: L,
    isExpanded: $,
    data: C,
    onDragDrop: g,
    dragStateRef: x,
    allowDrop: y,
    withDragHandle: w
  }), _ = (I) => {
    if (I.nativeEvent.code === "ArrowRight")
      if (I.stopPropagation(), I.preventDefault(), $) {
        const P = I.currentTarget.querySelector("[role=treeitem]");
        P?.setAttribute("data-focus-ring", "true"), P?.focus();
      } else o.expand(e.value);
    if (I.nativeEvent.code === "ArrowLeft") {
      if (I.stopPropagation(), I.preventDefault(), $ && L) o.collapse(e.value);
      else if (a) {
        const P = Bu(I.currentTarget, "[role=treeitem]");
        P?.setAttribute("data-focus-ring", "true"), P?.focus();
      }
    }
    if (I.nativeEvent.code === "ArrowDown" || I.nativeEvent.code === "ArrowUp") {
      const P = Bu(I.currentTarget, "[data-tree-root]");
      if (!P) return;
      I.stopPropagation(), I.preventDefault();
      const F = Array.from(P.querySelectorAll("[role=treeitem]")).filter((J) => KS(J, P)), H = F.indexOf(I.currentTarget);
      if (H === -1) return;
      const A = I.nativeEvent.code === "ArrowDown" ? H + 1 : H - 1, U = F[A];
      if (U?.setAttribute("data-focus-ring", "true"), U?.focus(), I.shiftKey) {
        const J = F[A];
        J && o.setSelectedState(Tf(o.anchorNode, J.dataset.value, d));
      }
    }
    I.nativeEvent.code === "Space" && (p && (I.stopPropagation(), I.preventDefault(), o.toggleExpanded(e.value)), h && (I.stopPropagation(), I.preventDefault(), o.isNodeChecked(e.value) ? o.uncheckNode(e.value) : o.checkNode(e.value)));
  }, D = (I) => {
    I.stopPropagation(), f && I.shiftKey && o.anchorNode ? (o.setSelectedState(Tf(o.anchorNode, e.value, d)), j.current?.focus()) : (r && o.toggleExpanded(e.value), s && o.select(e.value), j.current?.focus());
  }, V = o.selectedState.includes(e.value), M = {
    ...t("label"),
    onClick: D,
    "data-selected": V || void 0,
    "data-value": e.value,
    ...B
  }, E = $ && O && R.length === 0;
  return /* @__PURE__ */ i.jsxs("li", {
    ...t("node", { style: { "--label-offset": `calc(var(--level-offset) * ${l - 1})` } }),
    role: "treeitem",
    "aria-selected": V,
    "data-value": e.value,
    "data-selected": V || void 0,
    "data-level": l,
    tabIndex: n === 0 ? 0 : -1,
    onKeyDown: _,
    onBlur: (I) => {
      I.currentTarget.contains(I.relatedTarget) || I.currentTarget.removeAttribute("data-focus-ring");
    },
    ref: j,
    children: [
      typeof c == "function" ? c({
        node: e,
        level: l,
        selected: V,
        isRoot: l === 1,
        tree: o,
        expanded: $,
        hasChildren: L,
        isLoading: O,
        loadError: T,
        elementProps: M,
        dragHandleProps: z
      }) : /* @__PURE__ */ i.jsx("div", {
        ...M,
        children: e.label
      }),
      E && /* @__PURE__ */ i.jsx(ae, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": l,
        children: /* @__PURE__ */ i.jsx("li", {
          ...t("node", { style: { "--label-offset": `calc(var(--level-offset) * ${l})` } }),
          children: /* @__PURE__ */ i.jsx("div", {
            ...t("label"),
            children: /* @__PURE__ */ i.jsx(jh, {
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
          "data-level": l,
          children: R
        })
      }) : $ && R.length > 0 && /* @__PURE__ */ i.jsx(ae, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": l,
        children: R
      })
    ]
  });
}
tu.displayName = "@mantine/core/TreeNode";
var Tg = {
  root: "m_f698e191",
  subtree: "m_75f3ecf",
  node: "m_f6970eb1",
  label: "m_dc283425",
  flatLine: "m_c03b303c",
  flatLineClosing: "m_bf7448d9"
};
function Rg(e) {
  return e.reduce((t, n) => (t.push(n.value), n.children && t.push(...Rg(n.children)), t), []);
}
const GS = {
  expandOnClick: !0,
  allowRangeSelection: !0,
  expandOnSpace: !0
}, Mg = We((e, { levelOffset: t }) => ({ root: { "--level-offset": Ot(t) } })), ul = ye((e) => {
  const t = ie("Tree", GS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: l, data: c, expandOnClick: d, tree: f, renderNode: p, selectOnClick: h, clearSelectionOnOutsideClick: v, allowRangeSelection: g, expandOnSpace: y, levelOffset: w, checkOnSpace: x, keepMounted: C, onDragDrop: j, allowDrop: k, withDragHandle: N, withLines: L, attributes: O, ref: T, ...$ } = t, R = Pg(), B = f || R, z = m.useRef({
    draggedValue: null,
    currentDropTarget: null
  }), _ = _e({
    name: "Tree",
    classes: Tg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: O,
    vars: l,
    varsResolver: Mg
  }), D = Cy(() => v && B.clearSelected()), V = ot(T, D), M = m.useMemo(() => Rg(c), [c]);
  m.useEffect(() => {
    B.initialize(c);
  }, [c]);
  const E = c.map((I, P) => /* @__PURE__ */ i.jsx(tu, {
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
    checkOnSpace: x,
    keepMounted: C,
    onDragDrop: j,
    allowDrop: k,
    withDragHandle: N,
    dragStateRef: z,
    data: c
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
ul.displayName = "@mantine/core/Tree";
ul.classes = Tg;
ul.varsResolver = Mg;
function YS(e) {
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
function Ig(e, t) {
  const { created: n = [], changed: o = [], removed: r = [] } = e ?? {}, s = (c) => t ? t.has(c) : !r.includes(c), a = n.find(s) ?? o.find(s), l = a ?? r[0] ?? n[0] ?? o[0];
  return { layerId: l, layerName: l && t?.get(l), canFocus: !!a };
}
function Ag(e, t, n) {
  const { project: o, documentId: r, transaction: s, version: a, actor: l, source: c, recordedAt: d, operation: f } = e, p = YS(f);
  return {
    project: o,
    documentId: r,
    transaction: s,
    version: a,
    actor: l,
    source: c,
    recordedAt: d,
    operation: f,
    kind: p,
    ...Ig(e, n),
    canUndo: t && l.kind === "agent" && (p === "applied" || p === "batchApplied")
  };
}
function XS(e, t) {
  return [t, ...e.filter(
    (n) => n.transaction !== t.transaction || n.documentId !== t.documentId || n.project !== t.project
  ).slice(0, 49)];
}
function JS(e, t, n) {
  const o = e.slice().reverse();
  if (t === n) return o;
  const r = [];
  for (const s of n) {
    if (t.includes(s) || o.some((a) => a.project === s.project && a.documentId === s.documentId && a.transaction === s.transaction)) break;
    r.push(s);
  }
  return r.concat(o).slice(0, 50);
}
function ZS(e, t, n) {
  const o = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
  return e.map((a) => {
    const l = Ag(a, !o.has(a.project), n?.(a));
    l.projectName = t.get(a.project), o.add(a.project);
    const c = r.get(a.project) ?? /* @__PURE__ */ new Set();
    if (l.layerId && c.has(l.layerId) && (l.canFocus = !1), (a.operation === "undo" || a.operation === "redo") && s.add(a.project), !s.has(a.project)) for (const d of a.removed) c.add(d);
    return r.set(a.project, c), l;
  });
}
function QS(e, t, n, o, r) {
  const s = e.filter((d) => d.project === t && d.documentId === n), a = new Map(s.map((d) => [d.transaction, d])), l = o?.sequence ?? 0, c = s.filter((d) => d.sequence > l).map((d, f) => Ag(d, f === 0, r));
  if (o)
    for (let d = o.entries.length - 1; d >= 0 && c.length < 50; d--) {
      const f = o.entries[d], { transaction: p, position: h, actor: v, kind: g, recordedAt: y, operation: w, outcome: x } = f, C = a.get(p), j = c.length === 0;
      c.push({
        project: t,
        documentId: n,
        transaction: p,
        version: h,
        actor: v,
        kind: g,
        recordedAt: y,
        operation: C?.operation ?? w?.op,
        source: C?.source,
        ...Ig(x ?? C, r),
        canUndo: j && o.sequence === void 0 ? void 0 : j && v.kind === "agent" && (g === "applied" || g === "batchApplied")
      });
    }
  return c;
}
function ek(e) {
  let t = null, n, o, r, s = 0, a = !1;
  function l() {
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
    const f = t;
    f.onopen = () => {
      f === t && (window.clearTimeout(r), r = window.setTimeout(l, 3e3));
    }, f.onerror = () => {
      f === t && c();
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
          l(), e.receive(h);
      }
    };
  }
  return d(), () => {
    a = !0, window.clearTimeout(n), window.clearTimeout(r), window.clearInterval(o), t?.close(), t = null;
  };
}
function Rf(e) {
  return !e.includes("'") && !/[\r\n]/.test(e) ? `'${e}'` : JSON.stringify(e);
}
function Lg(e) {
  const t = ["mcp", "--workspace", e.workspace], n = JSON.stringify(
    { mcpServers: { assemblash: { command: e.executable, args: t } } },
    null,
    2
  ), o = [
    "[mcp_servers.assemblash]",
    `command = ${Rf(e.executable)}`,
    `args = [${t.map(Rf).join(", ")}]`
  ].join(`
`);
  return [
    { id: "json", title: u("agents.jsonTitle"), hint: u("agents.jsonHint"), text: n },
    { id: "codex", title: u("agents.codexTitle"), hint: u("agents.codexHint"), text: o },
    { id: "url", title: u("agents.urlTitle"), hint: u("agents.urlHint"), text: e.mcpUrl }
  ];
}
async function $g(e) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(e);
    return;
  }
  const t = document.createElement("textarea");
  t.value = e, t.setAttribute("readonly", ""), t.style.position = "fixed", t.style.opacity = "0", document.body.append(t), t.select();
  const n = document.execCommand("copy");
  if (t.remove(), !n) throw new Error(u("agents.copyRefused"));
}
function tk({
  host: e,
  controller: t
}) {
  Ae();
  const [n, o] = m.useState(null), [r, s] = m.useState(!1), a = m.useRef(e);
  a.current = e, m.useEffect(() => (t.current = (c) => {
    o(c), s(!0);
  }, () => {
    t.current = null;
  }), [t]);
  const l = n === null ? [] : Lg(n);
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
        /* @__PURE__ */ i.jsx(Lo, { align: "center", justify: "between", gap: "3", mb: "md", children: /* @__PURE__ */ i.jsxs("div", { children: [
          /* @__PURE__ */ i.jsx(X, { component: "p", size: "xs", fw: 600, mb: 4, style: { letterSpacing: "0.08em" }, children: u("agents.protocol") }),
          /* @__PURE__ */ i.jsx(Qu, { order: 2, size: "h2", m: 0, children: u("agents.dialogTitle") })
        ] }) }),
        /* @__PURE__ */ i.jsx(X, { component: "p", size: "sm", c: "dimmed", mb: "sm", children: u("agents.introLocal") }),
        /* @__PURE__ */ i.jsx(X, { component: "p", size: "sm", c: "dimmed", mb: "md", children: u("agents.introConfig") }),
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
        /* @__PURE__ */ i.jsx(pe, { id: "agents-blocks", gap: "md", children: l.map((c) => /* @__PURE__ */ i.jsxs(pe, { component: "section", className: "agent-block", "data-block": c.id, gap: "xs", children: [
          /* @__PURE__ */ i.jsxs(Lo, { align: "center", justify: "between", gap: "md", my: "sm", children: [
            /* @__PURE__ */ i.jsx(Qu, { order: 3, size: "h4", m: 0, children: c.title }),
            /* @__PURE__ */ i.jsxs(
              re,
              {
                size: "xs",
                variant: "light",
                className: "agent-copy",
                onClick: () => {
                  $g(c.text).then(
                    () => a.current.say(u("agents.copied", { title: c.title })),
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
          /* @__PURE__ */ i.jsx(X, { component: "p", size: "xs", c: "dimmed", mb: "xs", children: c.hint }),
          /* @__PURE__ */ i.jsx("pre", { className: "agents-config", children: /* @__PURE__ */ i.jsx("code", { children: c.text }) })
        ] }, c.id)) }),
        /* @__PURE__ */ i.jsx(Lo, { justify: "flex-end", gap: "md", mt: "lg", children: /* @__PURE__ */ i.jsx(re, { id: "agents-done", onClick: () => s(!1), children: u("common.done") }) })
      ]
    }
  );
}
function nk(e) {
  const t = document.createElement("div");
  t.dataset.island = "agents", document.body.append(t);
  const n = { current: null };
  Ue("agents", t, /* @__PURE__ */ i.jsx(tk, { host: e, controller: n }));
  async function o() {
    try {
      const s = await Za();
      n.current?.(s);
    } catch (s) {
      const a = s instanceof Ie ? s.message : String(s);
      e.say(u("agents.openError", { error: a }), "error");
      return;
    }
  }
  async function r() {
    try {
      const a = Lg(await Za()).find((l) => l.id === "json");
      await $g(a.text), e.say(u("agents.copied", { title: u("home.mcpConfig") }));
    } catch (s) {
      e.say(u("agents.copyError", { error: String(s) }), "error");
    }
  }
  return { open: o, copyConfig: r };
}
const Dg = [
  { id: "png", label: "PNG", detail: "export.pngDetail", icon: "ph-image" },
  { id: "svg", label: "SVG", detail: "export.svgDetail", icon: "ph-file-svg" },
  { id: "pdf", label: "PDF", detail: "export.pdfDetail", icon: "ph-file-pdf" },
  { id: "jpeg", label: "JPEG", detail: "export.jpegDetail", icon: "ph-file-jpg" },
  { id: "webp", label: "WebP", detail: "export.webpDetail", icon: "ph-file-image" }
];
function Og(e) {
  return e === "jpeg" ? "jpg" : e;
}
const Mf = "original", wa = 90, Ba = "raster", Va = "canvas", If = 25.4 / 72, ja = 0.1, ok = [
  { id: "raster", label: "export.pdfModeRaster", detail: "export.pdfModeRasterDetail", icon: "ph-image" },
  { id: "vector", label: "export.pdfModeVector", detail: "export.pdfModeVectorDetail", icon: "ph-bezier-curve" }
], rk = [
  { id: "canvas", label: "export.pageSizeCanvas", icon: "ph-frame-corners" },
  { id: "a4", label: "export.pageSizeA4", icon: "ph-file" },
  { id: "a3", label: "export.pageSizeA3", icon: "ph-files" },
  { id: "letter", label: "export.pageSizeLetter", icon: "ph-file-text" }
], sk = {
  a4: [210, 297],
  a3: [297, 420],
  letter: [215.9, 279.4]
};
function Ul(e, t) {
  const n = e.canvas.width, o = e.canvas.height, r = n > o;
  if (t === "canvas") {
    const y = n * If, w = o * If;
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
  const [s, a] = sk[t], l = r ? a : s, c = r ? s : a;
  if (n <= 0 || o <= 0)
    return {
      pageSize: t,
      pageWidthMm: l,
      pageHeightMm: c,
      artworkWidthMm: l,
      artworkHeightMm: c,
      padXMm: 0,
      padYMm: 0,
      hasPadding: !1,
      landscape: r
    };
  const d = Math.min(l / n, c / o), f = n * d, p = o * d, h = Math.max(0, (l - f) / 2), v = Math.max(0, (c - p) / 2), g = h >= ja || v >= ja;
  return {
    pageSize: t,
    pageWidthMm: l,
    pageHeightMm: c,
    artworkWidthMm: f,
    artworkHeightMm: p,
    padXMm: g && h >= ja ? h : 0,
    padYMm: g && v >= ja ? v : 0,
    hasPadding: g,
    landscape: r
  };
}
function ak(e) {
  return Math.round(e * 10) / 10;
}
const ik = /^page\s+(\d+)(?:,\s*layer\s+([^:]+))?:\s*rasterized effect\s*\((.+)\)$/;
function lk(e) {
  if (!e || e.length === 0) return [];
  const t = [];
  for (const n of e) {
    if (n.code !== "pdfVectorFallback") continue;
    const o = ik.exec(n.message.trim()), r = o ? Number(o[1]) : null, s = o?.[2]?.trim() || null, a = n.layerId ?? s, l = o?.[3]?.trim() || null, c = n.project ?? null;
    t.push({ page: r, layerId: a, project: c, reason: l, message: n.message });
  }
  return t;
}
function Af(e) {
  const t = e.canvas.bleed;
  return t ? [t.top, t.right, t.bottom, t.left].some((n) => typeof n == "number" && n > 0) : !1;
}
function ck(e, t) {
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
        pdfMode: e.pdfMode ?? Ba,
        pageSize: e.pageSize ?? Va
      };
      return e.pageSet && (n.pages = e.pageSet), n;
    }
  }
}
function dk(e, t, n, o, r = !1) {
  if (e === "svg" && !r)
    return {
      url: Ey(t, Te(n)),
      filename: `${o}.svg`
    };
  const s = Og(e);
  return { url: Qa(t, o, s), filename: `${o}.${s}` };
}
const ql = [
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
], uk = 60;
function fk(e) {
  return !e || e.pages.length === 0 ? null : {
    named: Ny(e),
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
function pk(e, t) {
  const n = (a, l) => ({ ok: !1, problem: { kind: a, value: l } });
  if (e.trim() === "") return n("empty", "");
  const o = [];
  for (const a of e.split(",")) {
    const l = a.indexOf("-"), c = l < 0 ? [a, a] : [a.slice(0, l), a.slice(l + 1)], [d, f] = c.map((p) => /^[0-9]+$/.test(p.trim()) ? Number(p.trim()) : 0);
    if (d < 1 || f < 1) return n("notANumber", a.trim());
    if (d > f) return n("reversed", a.trim());
    o.push([d, f]);
  }
  const r = o.find(([, a]) => a > t);
  if (r) return n("outOfRange", String(r[1]));
  const s = /* @__PURE__ */ new Set();
  for (const [a, l] of o)
    for (let c = a; c <= l; c += 1) s.add(c);
  return { ok: !0, numbers: [...s].sort((a, l) => a - l) };
}
function Sa(e) {
  const t = [...new Set(e)].sort((o, r) => o - r), n = [];
  for (let o = 0; o < t.length; o += 1) {
    const r = t[o];
    for (; t[o + 1] === t[o] + 1; ) o += 1;
    const s = t[o];
    n.push(r === s ? `${r}` : `${r}-${s}`);
  }
  return n.join(",");
}
function Lf(e, t) {
  return e.filter((n) => t.has(n.id)).map((n) => n.number);
}
function hk(e, t, n) {
  return e === "auto" ? t ? "all" : "this" : e === "set" ? t && n ? "set" : t ? "all" : "this" : e;
}
function mk(e, t, n, o) {
  return t === "all" ? [...e] : t === "selected" ? e.filter((r) => o.has(r.id)) : e.filter((r) => r.id === n);
}
function gk(e, t) {
  return new Set(e.filter((n) => t.has(n.id)).map((n) => n.id));
}
function $f(e, t) {
  return t === null || e.length === 0 ? 1 : t / Math.max(...e.map((n) => Math.max(n.width, n.height)));
}
function ka(e, t) {
  return {
    width: Math.max(1, Math.round(e.width * t)),
    height: Math.max(1, Math.round(e.height * t))
  };
}
function vk(e) {
  return e.some((t) => t.width !== e[0].width || t.height !== e[0].height);
}
function zg(e, t) {
  const n = String(t.at(-1)?.number ?? 0).length;
  return e.slice(0, uk - 1 - n);
}
function bk(e, t, n) {
  const o = String(t.at(-1)?.number ?? 0).length, r = zg(e, t);
  return t.map((s) => `${r}-${String(s.number).padStart(o, "0")}.${n}`);
}
function yk(e, t, n) {
  const o = e.pages.map((r) => r.id);
  return e.named ? {
    pageIds: t.map((r) => r.id),
    expectedPages: o,
    ...!n && t.length > 1 ? { separateFiles: !0 } : {}
  } : { expectedPages: o };
}
const xk = 144;
function wk(e, t) {
  switch (e.kind) {
    case "empty":
      return u("export.rangeEmpty");
    case "notANumber":
      return u("export.rangeNotANumber", { value: e.value || "?" });
    case "reversed":
      return u("export.rangeReversed", { value: e.value });
    case "outOfRange":
      return u("export.rangeOutOfRange", { value: e.value, count: ve(t) });
  }
}
function jk({ text: e, retry: t }) {
  return /* @__PURE__ */ i.jsx(Xs, { id: "export-pages-error", color: "red", role: "alert", children: /* @__PURE__ */ i.jsxs(je, { justify: "space-between", gap: "sm", children: [
    /* @__PURE__ */ i.jsx(X, { size: "sm", children: e }),
    /* @__PURE__ */ i.jsx(re, { type: "button", size: "compact-sm", variant: "default", onClick: t, children: u("export.pagesRetry") })
  ] }) });
}
function Sk(e) {
  const { pages: t, scope: n, selected: o } = e;
  return /* @__PURE__ */ i.jsxs(pe, { gap: "xs", children: [
    /* @__PURE__ */ i.jsx(X, { fw: 600, children: u("export.pages") }),
    /* @__PURE__ */ i.jsx(je, { id: "export-pages", role: "radiogroup", "aria-label": u("export.pages"), grow: !0, gap: "xs", onKeyDown: e.onKeyDown, children: e.options.map((r) => /* @__PURE__ */ i.jsx(
      Xt,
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
          Ze,
          {
            id: "export-range",
            label: u("export.range"),
            placeholder: `1-${t.length}`,
            value: e.range,
            error: e.problem ? wk(e.problem, t.length) : null,
            autoComplete: "off",
            onChange: (r) => e.onRange(r.currentTarget.value),
            style: { flex: "1 1 14rem" }
          }
        ),
        /* @__PURE__ */ i.jsx(X, { id: "export-selected-count", size: "sm", "aria-live": "polite", "data-count": o.size, children: Ke("export.selectedCount", o.size, { total: ve(t.length) }) })
      ] }),
      /* @__PURE__ */ i.jsx("div", { id: "export-page-list", role: "group", "aria-label": u("export.pagesSelected"), className: "export-page-list", children: t.map((r) => {
        const s = u("pages.pageName", { index: ve(r.number) }), a = Math.min(1, xk / Math.max(r.width, r.height));
        return /* @__PURE__ */ i.jsxs("label", { className: "export-page", "data-page-id": r.id, "data-checked": o.has(r.id), children: [
          /* @__PURE__ */ i.jsx("span", { className: "export-page-image", children: /* @__PURE__ */ i.jsx("img", { loading: "lazy", decoding: "async", alt: "", src: _o(e.project, r.version, a, { pageId: r.id, encode: "fast" }) }) }),
          /* @__PURE__ */ i.jsx(
            bn,
            {
              size: "xs",
              checked: o.has(r.id),
              label: ve(r.number),
              "aria-label": s,
              onChange: (l) => e.onToggle(r.id, l.currentTarget.checked)
            }
          )
        ] }, r.id);
      }) })
    ] }) : null
  ] });
}
const kk = {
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
function Df(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function oo(e, t = "?") {
  return typeof e == "string" && e.length > 0 ? e : t;
}
function Of(e) {
  return typeof e == "number" ? ve(e) : "?";
}
function Fg(e) {
  const t = kk[e.code];
  if (t) return u(t);
  const n = Df(e.details);
  switch (e.code) {
    case "pageSetNotFound":
      return u("refusals.pageSetNotFound", { set: oo(n.name) });
    case "pageSetMalformed":
      return u("refusals.pageSetMalformed", { set: oo(n.set) });
    case "pageSetMemberMissing": {
      const r = (Array.isArray(n.missing) ? n.missing : []).map((s) => oo(Df(s).name)).join(", ");
      return u("refusals.pageSetMemberMissing", { set: oo(n.set), names: r || "?" });
    }
    case "pageSetLoop": {
      const o = Array.isArray(n.chain) ? n.chain.map((r) => oo(r)) : [];
      return u("refusals.pageSetLoop", { set: o[0] ?? "?", chain: o.join(" → ") || "?" });
    }
    case "pageSetDuplicatePage": {
      const o = (r) => typeof r == "number" ? String(r + 1) : "?";
      return u("refusals.pageSetDuplicatePage", {
        set: oo(n.set),
        project: oo(n.project),
        first: o(n.first),
        second: o(n.second)
      });
    }
    case "projectNameNotFree":
      return u(
        n.reason === "unfinishedCopy" ? "refusals.projectNameUnfinishedCopy" : n.reason === "claimed" ? "refusals.projectNameClaimed" : "refusals.projectNameLeftovers",
        { project: oo(n.id) }
      );
    case "exportPageLimitExceeded":
    case "pdfPageLimitExceeded":
      return u("refusals.exportPageLimit", { count: Of(n.pages), limit: Of(n.limit) });
    case "exportPixelLimitExceeded":
    case "pdfPixelLimitExceeded":
      return u("refusals.exportPixelLimit");
    default:
      return null;
  }
}
const Ck = 4294967295, Ek = 65535, Nk = 33, yc = 30, xc = 46, Pk = Uint32Array.from({ length: 256 }, (e, t) => {
  let n = t;
  for (let o = 0; o < 8; o += 1) n = n & 1 ? n >>> 1 ^ 3988292384 : n >>> 1;
  return n >>> 0;
});
function Tk(e) {
  let t = 4294967295;
  for (let n = 0; n < e.length; n += 1)
    t = Pk[(t ^ e[n]) & 255] ^ t >>> 8;
  return (t ^ 4294967295) >>> 0;
}
function Rk(e) {
  return e.reduce(
    (t, n) => t + yc + xc + 2 * n.name.length + n.data.size,
    22
  );
}
async function Mk(e) {
  if (Rk(e) > Ck || e.length > Ek)
    throw new RangeError("the files are too large for one ZIP");
  const t = [], n = [];
  let o = 0, r = 0;
  for (const a of e) {
    const l = new TextEncoder().encode(a.name), c = Tk(new Uint8Array(await a.data.arrayBuffer())), d = (h, v) => {
      h.setUint16(v, 20, !0), h.setUint16(v + 8, Nk, !0), h.setUint32(v + 10, c, !0), h.setUint32(v + 14, a.data.size, !0), h.setUint32(v + 18, a.data.size, !0), h.setUint16(v + 22, l.length, !0);
    }, f = new DataView(new ArrayBuffer(yc));
    f.setUint32(0, 67324752, !0), d(f, 4), t.push(f.buffer, l, a.data);
    const p = new DataView(new ArrayBuffer(xc));
    p.setUint32(0, 33639248, !0), p.setUint16(4, 20, !0), d(p, 6), p.setUint32(42, o, !0), n.push(p.buffer, l), o += yc + l.length + a.data.size, r += xc + l.length;
  }
  const s = new DataView(new ArrayBuffer(22));
  return s.setUint32(0, 101010256, !0), s.setUint16(8, e.length, !0), s.setUint16(10, e.length, !0), s.setUint32(12, r, !0), s.setUint32(16, o, !0), new Blob([...t, ...n, s.buffer], { type: "application/zip" });
}
const Ik = 0.5;
function rs(e, t = !1) {
  return {
    textAlign: "left",
    cursor: t ? "not-allowed" : "pointer",
    // A disabled choice must look disabled, not only act disabled (1.17.0).
    // The same factor applies in both themes: it dims the label and the box.
    opacity: t ? Ik : 1,
    ...e ? {
      backgroundColor: "var(--color-accent-soft)",
      color: "var(--color-ink)",
      borderColor: "var(--color-accent)",
      boxShadow: "inset 3px 0 var(--color-accent)"
    } : {}
  };
}
function Ak(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Wl(e) {
  return e.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "assemblash-export";
}
function Lk(e) {
  return e < 1024 ? u("export.bytes", { count: ve(e) }) : e < 1024 * 1024 ? `${ve(Math.round(e / 102.4) / 10)} KB` : `${ve(Math.round(e / (1024 * 1024) * 10) / 10)} MB`;
}
function ss(e) {
  return Dg.find((t) => t.id === e)?.label ?? e.toUpperCase();
}
function zf(e) {
  return e instanceof Ie ? Fg(e) ?? `${e.message} (${e.code})` : u("errors.unexpected", { message: String(e) });
}
function Et(e) {
  return ve(ak(e));
}
function $k(e) {
  if (e.page !== null && e.reason !== null) {
    const t = ve(e.page);
    return e.project && e.layerId ? u("export.vectorFallbackPageProjectLayer", {
      page: t,
      project: e.project,
      layer: e.layerId,
      reason: e.reason
    }) : e.layerId ? u("export.vectorFallbackPageLayer", { page: t, layer: e.layerId, reason: e.reason }) : e.project ? u("export.vectorFallbackPageProject", { page: t, project: e.project, reason: e.reason }) : u("export.vectorFallbackPage", { page: t, reason: e.reason });
  }
  return e.project ? `${e.project}: ${e.message}` : e.message;
}
function as(e) {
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
const Ff = 3;
function Dk({ layout: e, page: t, note: n }) {
  const l = e.pageWidthMm > 0 && e.pageHeightMm > 0 ? Math.min(44 / e.pageWidthMm, 36 / e.pageHeightMm) : 1, c = Math.max(4, e.pageWidthMm * l), d = Math.max(4, e.pageHeightMm * l), f = (52 - c) / 2, p = (44 - d) / 2, h = Math.max(2, e.artworkWidthMm * l), v = Math.max(2, e.artworkHeightMm * l), g = (52 - h) / 2, y = (44 - v) / 2, w = e.pageSize === "canvas" ? u("export.pagePreviewCanvasSize", {
    width: Et(e.pageWidthMm),
    height: Et(e.pageHeightMm),
    ptWidth: ve(t.width),
    ptHeight: ve(t.height)
  }) : u("export.pagePreviewSize", {
    width: Et(e.pageWidthMm),
    height: Et(e.pageHeightMm)
  }), x = e.hasPadding ? e.padYMm > 0 ? u("export.pagePreviewPadVertical", {
    width: Et(e.artworkWidthMm),
    height: Et(e.artworkHeightMm),
    pad: Et(e.padYMm)
  }) : u("export.pagePreviewPadHorizontal", {
    width: Et(e.artworkWidthMm),
    height: Et(e.artworkHeightMm),
    pad: Et(e.padXMm)
  }) : u("export.pagePreviewExact");
  return /* @__PURE__ */ i.jsx(Xt, { id: "export-page-preview", "data-has-padding": e.hasPadding ? "true" : "false", withBorder: !0, p: "xs", style: {
    backgroundColor: "var(--color-surface-subtle)",
    color: "var(--color-ink)",
    borderColor: "var(--color-line)"
  }, children: /* @__PURE__ */ i.jsxs(je, { gap: "sm", align: "center", wrap: "nowrap", children: [
    /* @__PURE__ */ i.jsxs("svg", { width: 52, height: 44, viewBox: "0 0 52 44", role: "img", "aria-label": u("export.pagePreviewAlt"), style: { flexShrink: 0 }, children: [
      /* @__PURE__ */ i.jsx("rect", { x: f, y: p, width: c, height: d, fill: "#ffffff", stroke: "var(--color-line-strong)", strokeWidth: 1, rx: 1 }),
      /* @__PURE__ */ i.jsx("rect", { x: g, y, width: h, height: v, fill: "var(--color-accent-soft)", stroke: "var(--color-accent)", strokeWidth: 1 })
    ] }),
    /* @__PURE__ */ i.jsxs(pe, { gap: 2, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ i.jsx(X, { id: "export-page-size-mm", size: "sm", fw: 600, children: w }),
      /* @__PURE__ */ i.jsx(X, { id: "export-page-padding", size: "xs", children: x }),
      n ? /* @__PURE__ */ i.jsx(X, { id: "export-page-mixed", size: "xs", children: n }) : null
    ] })
  ] }) });
}
function Ok({ host: e, controller: t }) {
  const [n, o] = m.useState("png"), [r, s] = m.useState(Mf), [a, l] = m.useState(wa), [c, d] = m.useState(!1), [f, p] = m.useState("auto"), [h, v] = m.useState({ status: "loading" }), [g, y] = m.useState(null), [w, x] = m.useState(/* @__PURE__ */ new Set()), [C, j] = m.useState(""), [k, N] = m.useState(null), [L, O] = m.useState(Ba), [T, $] = m.useState(Va), [R, B] = m.useState("assemblash-export"), [z, _] = m.useState(null), [D, V] = m.useState([]), [M, E] = m.useState(null), [I, P] = m.useState(!1), [F, H] = m.useState(!1), [A, U] = m.useState(null), [J, te] = m.useState(null);
  Ae();
  const se = m.useRef(null), ue = m.useRef(0), fe = m.useRef(0), Ee = e.document(), ne = e.pageSet(), G = n === "pdf", le = n === "svg" || G && L === "vector", me = ql.find((W) => W.id === r) ?? ql[0], be = h.status === "ready" ? h.list : null, ee = be !== null && be.pages.length > 1, K = hk(f, G, ne !== null), q = K === "set" && ne !== null, Y = q || !be ? null : ee ? mk(be.pages, K === "set" ? "all" : K, g, w) : [...be.pages], oe = Y?.[0] ?? (Ee ? { width: Ee.canvas.width, height: Ee.canvas.height } : null), Ne = oe ? { canvas: { width: oe.width, height: oe.height } } : null, De = Y !== null && vk(Y), we = Y ? Y.some((W) => W.bleed) || !ee && Ee !== null && Af(Ee) : Ee !== null && Af(Ee), ke = !G && Y !== null && Y.length > 1, rt = G && Ne ? Ul(Ne, T) : null, Be = ee && K === "selected" ? k ?? (w.size === 0 ? { kind: "empty", value: "" } : null) : null, Se = h.status !== "ready" || Be !== null || Y !== null && Y.length === 0;
  function St(W) {
    const xe = Y?.length ? Y : oe ? [oe] : [];
    return le ? 1 : $f(xe, W);
  }
  function Oe() {
    se.current && URL.revokeObjectURL(se.current), se.current = null, te(null), E(null), _(null), V([]);
  }
  function Qe() {
    ue.current += 1, P(!1), Oe();
  }
  async function xn(W, xe, ze) {
    fe.current += 1;
    const An = fe.current;
    v({ status: "loading" });
    try {
      const Q = fk(await Kp(W));
      if (An !== fe.current) return;
      const ce = Q?.pages ?? [], ht = e.document()?.id, Yt = ce.find((Ve) => Ve.id === xe) ?? ce.find((Ve) => Ve.id === ht) ?? ce[0] ?? null, Le = gk(ce, ze);
      y(Yt?.id ?? null), x(Le), j(Sa(Lf(ce, Le))), N(null), v({ status: "ready", list: Q });
    } catch (Q) {
      An === fe.current && v({ status: "failed", text: zf(Q) });
    }
  }
  function Rt(W) {
    W !== K && (Qe(), p(W), W === "selected" && be && w.size === 0 && g && an(/* @__PURE__ */ new Set([g])));
  }
  function an(W) {
    x(W), j(be ? Sa(Lf(be.pages, W)) : ""), N(null);
  }
  function Mt(W, xe) {
    Qe();
    const ze = new Set(w);
    xe ? ze.add(W) : ze.delete(W), an(ze);
  }
  function to(W) {
    if (Qe(), j(W), !be) return;
    const xe = pk(W, be.pages.length);
    N(xe.ok ? null : xe.problem), xe.ok ? x(new Set(xe.numbers.map((ze) => be.pages[ze - 1].id))) : xe.problem.kind === "empty" && x(/* @__PURE__ */ new Set());
  }
  function no() {
    if (!oe || !Ne) return u("export.noProject");
    if (h.status === "loading") return u("export.pagesLoading");
    if (h.status === "failed") return "";
    if (q && ne)
      return L === "vector" ? u("export.pageSetVectorSummary", { count: ve(ne.count), set: ne.set }) : u("export.pageSetSummary", { count: ve(ne.count), set: ne.set });
    if (Be || Y && Y.length === 0) return u("export.noPages");
    if (ke && Y) {
      const Le = bk(Wl(R), Y, Og(n)), Ve = Le.length > Ff ? `${Le.slice(0, Ff - 1).join(", ")} … ${Le.at(-1)}` : Le.join(", ");
      return `${Ke("export.batchSummary", Le.length, { format: ss(n), pages: Sa(Y.map((Ye) => Ye.number)) })} ${Ve}`;
    }
    const W = ka(oe, St(me.longEdge)), xe = `${ve(W.width)} × ${ve(W.height)}`;
    if (n === "svg") return `${xe} · ${u("export.svgSummary")}`;
    if (!G) return `${xe} · ${u("export.imageSummary", { format: ss(n) })}`;
    const ze = Ul(Ne, T), An = Et(ze.pageWidthMm), Q = Et(ze.pageHeightMm), ce = L === "vector" ? u("export.vectorPdfSummary", { width: An, height: Q }) : u("export.rasterPdfSummary", { pixels: xe, width: An, height: Q }), ht = Y ?? null;
    return ht ? `${ee ? Ke("export.pdfPagesNumbered", ht.length, { pages: Sa(ht.map((Le) => Le.number)) }) : Ke("export.pdfPages", ht.length)} · ${ce}` : ce;
  }
  m.useEffect(() => {
    const W = () => {
      const xe = e.document(), ze = e.project();
      if (!xe || !ze) {
        e.say(u("export.projectRequired"), "error");
        return;
      }
      Qe(), B(Wl(xe.name ?? ze)), o("png"), s(Mf), l(wa), d(!1), p("auto"), O(Ba), $(Va), U(ze), H(!0), xn(ze, xe.id, /* @__PURE__ */ new Set());
    };
    return t.current = W, window.addEventListener("assemblash:export-open", W), () => {
      window.removeEventListener("assemblash:export-open", W), t.current = null, se.current && URL.revokeObjectURL(se.current);
    };
  }, [t, e]);
  function st(W) {
    W !== n && (Qe(), o(W), W === "pdf" && s("original"));
  }
  async function Gt(W) {
    if (W.preventDefault(), I || Se || !W.currentTarget.reportValidity()) return;
    const xe = e.document();
    if (!A || !xe || !oe) return;
    if (e.project() !== A) {
      In();
      return;
    }
    const ze = St(me.longEdge), An = ka(oe, ze), Q = ss(n), ce = Wl(R);
    B(ce);
    const ht = ke && Y ? zg(ce, Y) : ce, Yt = {
      ...ck({
        format: n,
        quality: a,
        pageSet: q && ne ? ne.set : null,
        pdfMode: L,
        pageSize: T
      }),
      ...G && c && we ? { print: !0 } : {},
      ...be && Y ? yk(be, Y, G) : {}
    }, Le = n === "svg" && !be?.named;
    n === "svg" && (Yt.format = "svg");
    const Ve = dk(n, A, xe, ht, !Le);
    Qe();
    const Ye = ue.current, qe = () => Ye !== ue.current;
    P(!0), await e.guard(u("export.openButton"), async () => {
      if (!qe())
        try {
          const Pe = Le ? { path: "", ...An, bytes: 0 } : await Py(A, ht, ze, Yt), Ge = Pe.files && Pe.files.length > 1 ? Pe.files : null, It = Ge ? Ge.length : G && Pe.pages !== void 0 ? Pe.pages : null;
          if (It !== null ? e.say(Ke("export.exportedCount", It, { format: Q })) : Le || e.say(u("export.exported", { width: ve(Pe.width), height: ve(Pe.height), format: Q })), qe()) return;
          let ln, ir = Ve.filename;
          if (Ge) {
            const lr = [];
            for (const Rl of Ge) {
              const va = Rl.path.slice(Rl.path.lastIndexOf("/") + 1), zu = va.lastIndexOf(".");
              if (lr.push({ name: va, data: await ei(Qa(A, va.slice(0, zu), va.slice(zu + 1)), Rl) }), qe()) return;
            }
            ln = await Mk(lr), ir = `${ht}.zip`;
          } else
            ln = Le ? await Ri(Ve.url) : await ei(Ve.url, Pe);
          if (qe()) return;
          se.current = URL.createObjectURL(ln), te({ url: se.current, filename: ir }), V(lk(Pe.warnings).map((lr) => (
            // Only a page set has pages of more than one project.
            q || lr.project !== A ? lr : { ...lr, project: null }
          )));
          const Tl = Lk(Le || Ge ? ln.size : Pe.bytes);
          E(Ge ? Ke("export.readyFiles", Ge.length, { format: Q, size: Tl }) : It !== null ? Ke("export.readyCount", It, { format: Q, size: Tl }) : `${ve(Pe.width)} × ${ve(Pe.height)} ${u("export.ready", { format: Q, size: Tl })}`), Le && e.say(u("export.exported", { width: ve(Pe.width), height: ve(Pe.height), format: Q }));
        } catch (Pe) {
          throw qe() || (_({ code: Pe instanceof Ie ? Pe.code : "unexpected", text: zf(Pe) }), Pe instanceof Ie && (Pe.code === "pageListChanged" || Pe.code === "noSuchPage") && await xn(A, g, w)), Pe;
        }
    }), qe() || P(!1);
  }
  const No = q && ne ? ne.count : Y?.length ?? 1, ar = I ? No > 1 ? u("export.renderingPages", { count: ve(No) }) : u("export.renderingSize", (() => {
    const W = oe ? ka(oe, St(me.longEdge)) : { width: 0, height: 0 };
    return { width: ve(W.width), height: ve(W.height) };
  })()) : M ?? no(), Po = ee && be ? [
    { id: "this", icon: "ph-file", label: u("export.pagesCurrent", { page: ve(be.pages.find((W) => W.id === g)?.number ?? 1) }) },
    { id: "selected", icon: "ph-check-square", label: u("export.pagesSelected") },
    { id: "all", icon: "ph-files", label: Ke("export.pagesAll", be.pages.length) }
  ] : [{ id: "this", icon: "ph-file", label: u("export.pagesThis") }];
  G && ne && Po.push({ id: "set", icon: "ph-stack", label: u("export.pagesSet", { count: ve(ne.count), set: ne.set }) });
  const In = () => {
    fe.current += 1, H(!1), Qe();
  };
  return /* @__PURE__ */ i.jsx(pt, { id: "export-dialog", "data-state": F ? "open" : "closed", opened: F, onClose: In, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, children: /* @__PURE__ */ i.jsx("div", { className: "export-mantine-root", children: /* @__PURE__ */ i.jsx("form", { id: "export-form", onSubmit: (W) => {
    Gt(W);
  }, children: /* @__PURE__ */ i.jsxs(pe, { gap: "sm", children: [
    /* @__PURE__ */ i.jsxs(je, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsx(X, { size: "xs", c: "dimmed", children: u("export.eyebrow") }),
        /* @__PURE__ */ i.jsx(X, { component: "h2", fw: 700, size: "lg", children: u("export.title") })
      ] }),
      /* @__PURE__ */ i.jsx(re, { type: "button", variant: "subtle", "aria-label": u("common.close"), onClick: In, children: "×" })
    ] }),
    /* @__PURE__ */ i.jsxs(pe, { gap: "xs", children: [
      /* @__PURE__ */ i.jsxs(je, { gap: "xs", role: "group", "aria-label": u("export.presets"), id: "export-presets", children: [
        /* @__PURE__ */ i.jsx(X, { size: "xs", c: "dimmed", children: u("export.presets") }),
        [
          ["png", "original", u("export.original")],
          ["jpeg", "2k", "2K"],
          ["png", "4k", "4K"],
          ["pdf", "original", u("export.original")]
        ].map(([W, xe, ze]) => /* @__PURE__ */ i.jsxs(
          re,
          {
            "data-preset": W + "-" + xe,
            type: "button",
            size: "compact-xs",
            disabled: I,
            variant: "light",
            onClick: () => {
              st(W), s(xe), l(wa), d(!1), f === "set" && p("auto"), O(Ba), $(Va), Qe();
            },
            children: [
              ss(W),
              " · ",
              ze
            ]
          },
          W + xe
        ))
      ] }),
      /* @__PURE__ */ i.jsx(X, { fw: 600, children: u("export.format") }),
      /* @__PURE__ */ i.jsx(Bn, { id: "export-formats", role: "radiogroup", "aria-label": u("export.format"), cols: { base: 2, xs: 3, md: 5 }, spacing: "xs", onKeyDown: as, children: Dg.map((W) => /* @__PURE__ */ i.jsx(Xt, { component: "button", type: "button", "data-format": W.id, role: "radio", "aria-checked": n === W.id, withBorder: !0, p: "xs", style: rs(n === W.id), onClick: () => st(W.id), children: /* @__PURE__ */ i.jsxs(pe, { gap: 4, children: [
        /* @__PURE__ */ i.jsxs(je, { gap: "xs", children: [
          /* @__PURE__ */ i.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ i.jsx("b", { children: W.label })
        ] }),
        /* @__PURE__ */ i.jsx(X, { size: "xs", children: u(W.detail) })
      ] }) }, W.id)) })
    ] }),
    F && h.status === "failed" && A ? /* @__PURE__ */ i.jsx(jk, { text: h.text, retry: () => {
      Qe(), xn(A, g ?? Ee?.id ?? null, w);
    } }) : null,
    F && A && Po.length > 1 ? /* @__PURE__ */ i.jsx(
      Sk,
      {
        project: A,
        pages: be?.pages ?? [],
        options: Po,
        scope: ee || K === "set" ? K : "this",
        selected: w,
        range: C,
        problem: Be,
        choiceStyle: rs,
        onKeyDown: as,
        onScope: Rt,
        onToggle: Mt,
        onRange: to
      }
    ) : null,
    n === "pdf" ? /* @__PURE__ */ i.jsxs(pe, { gap: "xs", children: [
      /* @__PURE__ */ i.jsx(X, { fw: 600, children: u("export.pdfMode") }),
      /* @__PURE__ */ i.jsx(Bn, { id: "export-pdf-mode", role: "radiogroup", "aria-label": u("export.pdfMode"), cols: 2, spacing: "xs", onKeyDown: as, children: ok.map((W) => /* @__PURE__ */ i.jsx(Xt, { component: "button", type: "button", "data-pdf-mode": W.id, role: "radio", "aria-checked": L === W.id, withBorder: !0, p: "xs", style: rs(L === W.id), onClick: () => {
        Qe(), O(W.id);
      }, children: /* @__PURE__ */ i.jsxs(pe, { gap: 4, children: [
        /* @__PURE__ */ i.jsxs(je, { gap: "xs", children: [
          /* @__PURE__ */ i.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ i.jsx("b", { children: u(W.label) })
        ] }),
        /* @__PURE__ */ i.jsx(X, { size: "xs", children: u(W.detail) })
      ] }) }, W.id)) })
    ] }) : null,
    n === "pdf" ? /* @__PURE__ */ i.jsxs(pe, { gap: "xs", children: [
      /* @__PURE__ */ i.jsx(X, { fw: 600, children: u("export.pageSize") }),
      /* @__PURE__ */ i.jsx(Bn, { id: "export-page-size", role: "radiogroup", "aria-label": u("export.pageSize"), cols: { base: 2, xs: 4 }, spacing: "xs", onKeyDown: as, children: rk.map((W) => {
        const xe = Ne ? Ul(Ne, W.id) : null;
        return /* @__PURE__ */ i.jsx(Xt, { component: "button", type: "button", "data-page-size": W.id, role: "radio", "aria-checked": T === W.id, withBorder: !0, p: "xs", style: rs(T === W.id), onClick: () => {
          Qe(), $(W.id);
        }, children: /* @__PURE__ */ i.jsxs(pe, { gap: 4, children: [
          /* @__PURE__ */ i.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
            /* @__PURE__ */ i.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ i.jsx("b", { children: u(W.label) })
          ] }),
          /* @__PURE__ */ i.jsx(X, { size: "xs", children: xe ? u("export.pageSizeMm", { width: Et(xe.pageWidthMm), height: Et(xe.pageHeightMm) }) : "" })
        ] }) }, W.id);
      }) }),
      rt && oe ? /* @__PURE__ */ i.jsx(
        Dk,
        {
          layout: rt,
          page: oe,
          note: De && Y ? u("export.pagesMixed", { page: ve(Y[0].number) }) : null
        }
      ) : null
    ] }) : null,
    /* @__PURE__ */ i.jsxs(pe, { id: "export-resolution-row", "aria-disabled": le, gap: "xs", children: [
      /* @__PURE__ */ i.jsx(X, { fw: 600, children: u("export.resolution") }),
      /* @__PURE__ */ i.jsx(je, { id: "export-options", role: "radiogroup", "aria-label": u("export.resolution"), "aria-disabled": le, grow: !0, onKeyDown: as, children: ql.map((W) => {
        const xe = oe ? ka(oe, $f(Y?.length ? Y : [oe], W.longEdge)) : null;
        return /* @__PURE__ */ i.jsx(Xt, { component: "button", type: "button", "data-resolution": W.id, disabled: le, role: "radio", "aria-checked": r === W.id && !le, withBorder: !0, p: "xs", style: rs(r === W.id && !le, le), onClick: () => {
          s(W.id), Qe();
        }, children: /* @__PURE__ */ i.jsxs(pe, { gap: 4, children: [
          /* @__PURE__ */ i.jsxs(je, { gap: "xs", children: [
            /* @__PURE__ */ i.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ i.jsx("b", { children: W.id === "original" ? u("export.original") : W.id === "8k" ? u("export.resolution8k") : W.label })
          ] }),
          /* @__PURE__ */ i.jsx(X, { size: "sm", children: xe ? `${ve(xe.width)} × ${ve(xe.height)}` : u(W.id === "original" ? "export.documentSize" : `export.longEdge${W.id}`) })
        ] }) }, W.id);
      }) })
    ] }),
    n === "jpeg" ? /* @__PURE__ */ i.jsx(Ir, { id: "export-quality", label: u("export.quality"), description: u("export.qualityHint"), value: a, min: 1, max: 100, step: 1, clampBehavior: "strict", allowDecimal: !1, required: !0, onChange: (W) => {
      Qe(), l(typeof W == "number" ? W : Number(W) || wa);
    } }) : null,
    n === "pdf" && we ? /* @__PURE__ */ i.jsx(bn, { id: "export-print", label: u("export.print"), description: u("export.printHint"), checked: c, onChange: (W) => {
      Qe(), d(W.currentTarget.checked);
    } }) : null,
    /* @__PURE__ */ i.jsx(Ze, { id: "export-name", label: u("export.fileName"), value: R, onChange: (W) => {
      Qe(), B(W.currentTarget.value);
    }, pattern: "[A-Za-z0-9_-]+", maxLength: 60, required: !0 }),
    D.length > 0 ? /* @__PURE__ */ i.jsx(Xt, { id: "export-warnings", role: "status", "aria-label": u("export.warningsLabel"), withBorder: !0, p: "sm", style: {
      backgroundColor: "var(--color-surface-subtle)",
      color: "var(--color-ink)",
      borderColor: "var(--color-line)",
      borderLeft: "3px solid var(--color-accent)"
    }, children: /* @__PURE__ */ i.jsxs(pe, { gap: 6, children: [
      /* @__PURE__ */ i.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
        /* @__PURE__ */ i.jsx("i", { className: "ph ph-warning", "aria-hidden": "true", style: { color: "var(--color-accent)" } }),
        /* @__PURE__ */ i.jsx(X, { size: "sm", fw: 600, children: Ke("export.vectorFallbackHeading", D.length) })
      ] }),
      /* @__PURE__ */ i.jsx("ul", { style: { margin: 0, paddingLeft: "1.25rem", fontSize: "var(--text-sm)" }, children: D.map((W, xe) => /* @__PURE__ */ i.jsx(
        "li",
        {
          "data-warning-code": "pdfVectorFallback",
          "data-warning-page": W.page ?? "",
          "data-warning-layer": W.layerId ?? "",
          "data-warning-project": W.project ?? "",
          children: $k(W)
        },
        `${W.page ?? ""}-${W.project ?? ""}-${W.layerId ?? ""}-${xe}`
      )) })
    ] }) }) : null,
    z ? /* @__PURE__ */ i.jsx(X, { id: "export-error", role: "alert", c: "red", fw: 500, "data-error-code": z.code, children: z.text }) : null,
    /* @__PURE__ */ i.jsxs("div", { className: "export-footer", children: [
      /* @__PURE__ */ i.jsx(X, { id: "export-summary", "aria-live": "polite", size: "sm", fw: 500, children: ar }),
      /* @__PURE__ */ i.jsxs(je, { justify: "flex-end", gap: "xs", children: [
        /* @__PURE__ */ i.jsxs(re, { id: "export-download", component: "a", href: J?.url ?? "#", download: J?.filename, hidden: !J, variant: "default", children: [
          /* @__PURE__ */ i.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
          " ",
          u("common.download")
        ] }),
        /* @__PURE__ */ i.jsx(re, { id: "export-cancel", type: "button", variant: "default", onClick: In, children: u("common.cancel") }),
        /* @__PURE__ */ i.jsxs(re, { id: "export-confirm", type: "submit", loading: I, disabled: Se, value: "default", children: [
          /* @__PURE__ */ i.jsx("i", { className: `ph ${I ? "ph-circle-notch" : "ph-export"}`, "aria-hidden": "true" }),
          " ",
          I ? u("export.rendering") : u("export.confirm", { format: ss(n) })
        ] })
      ] })
    ] })
  ] }) }) }) });
}
function zk(e) {
  const t = Ak("export-dialog-mount"), n = { current: null };
  return Ue("export", t, /* @__PURE__ */ i.jsx(Ok, { host: e, controller: n })), { open: () => {
    n.current ? n.current() : queueMicrotask(() => n.current?.());
  } };
}
function _f(e, t, n) {
  const o = n * Math.PI / 180, r = Math.sin(o), s = Math.cos(o);
  return { x: e * s - t * r, y: e * r + t * s };
}
function nu(e) {
  const t = e.rotation * Math.PI / 180, n = Math.abs(Math.sin(t)), o = Math.abs(Math.cos(t)), r = e.width * o + e.height * n, s = e.width * n + e.height * o, a = e.x + e.width / 2, l = e.y + e.height / 2;
  return {
    x: a - r / 2,
    y: l - s / 2,
    width: r,
    height: s
  };
}
function fl(e) {
  if (e.length === 0) return { x: 0, y: 0, width: 0, height: 0 };
  const t = e.map(nu), n = Math.min(...t.map((a) => a.x)), o = Math.min(...t.map((a) => a.y)), r = Math.max(...t.map((a) => a.x + a.width)), s = Math.max(...t.map((a) => a.y + a.height));
  return { x: n, y: o, width: r - n, height: s - o };
}
function Fk(e, t) {
  const n = e.width ?? 0, o = e.height ?? 0;
  if (!(n > 0) || !(o > 0)) return { width: 300, height: 200 };
  const r = Math.min(t.width / n, t.height / o, 1);
  return {
    width: Math.max(1, Math.round(n * r)),
    height: Math.max(1, Math.round(o * r))
  };
}
function _g(e, t, n, o = !1) {
  const r = n.width / (o ? t.width : Math.max(1, t.width)), s = n.height / (o ? t.height : Math.max(1, t.height)), a = n.x + (e.x + e.width / 2 - t.x) * r, l = n.y + (e.y + e.height / 2 - t.y) * s, c = o ? e.width * r : Math.max(1, e.width * r), d = o ? e.height * s : Math.max(1, e.height * s);
  return {
    x: a - c / 2,
    y: l - d / 2,
    width: c,
    height: d
  };
}
function Kl(e) {
  const t = new DataView(new ArrayBuffer(8));
  return t.setFloat64(0, e), t.setBigUint64(0, t.getBigUint64(0) + 1n), t.getFloat64(0);
}
function _k(e, t, n, o, r, s, a = [e]) {
  if (![e.x, e.y, e.width, e.height, t, o, r].every(Number.isFinite)) return null;
  const l = n.includes("e") ? 1 : n.includes("w") ? -1 : 0, c = n.includes("s") ? 1 : n.includes("n") ? -1 : 0, d = _f(o, r, -t), f = l * d.x * (s.centre ? 2 : 1), p = c * d.y * (s.centre ? 2 : 1);
  if (f === 0 && p === 0) return { ...e };
  if (!(e.width > 0 && e.height > 0) || a.length === 0 || a.some((T) => !Number.isFinite(T.width) || !Number.isFinite(T.height) || T.width <= 0 || T.height <= 0)) return null;
  const h = 1 + f / e.width, v = 1 + p / e.height;
  if (![h, v].every(Number.isFinite)) return null;
  const g = Math.max(...a.map((T) => Math.min(1, T.width) / T.width)), y = Math.max(...a.map((T) => Math.min(1, T.height) / T.height));
  let w, x;
  if (s.ratio) {
    const T = l && c ? Math.abs(h - 1) >= Math.abs(v - 1) ? h : v : l ? h : v;
    w = x = Math.max(T, g, y);
  } else
    w = l ? Math.max(h, g) : 1, x = c ? Math.max(v, y) : 1;
  for (let T = 0; T < 4; T += 1) {
    const $ = a.some((B) => B.width * w < Math.min(1, B.width)), R = a.some((B) => B.height * x < Math.min(1, B.height));
    if (!$ && !R) break;
    s.ratio ? w = x = Kl(w) : ($ && (w = Kl(w)), R && (x = Kl(x)));
  }
  if (w === 1 && x === 1) return { ...e };
  const C = e.width * w, j = e.height * x, k = _f(
    s.centre ? 0 : l * (C - e.width) / 2,
    s.centre ? 0 : c * (j - e.height) / 2,
    t
  ), N = {
    x: e.x + e.width / 2 + k.x - C / 2,
    y: e.y + e.height / 2 + k.y - j / 2,
    width: C,
    height: j
  };
  if (t === 0 && (N.x = s.centre || l === 0 ? e.x + (e.width - C) / 2 : l > 0 ? e.x : e.x + e.width - C, N.y = s.centre || c === 0 ? e.y + (e.height - j) / 2 : c > 0 ? e.y : e.y + e.height - j), !Object.values(N).every(Number.isFinite) || C <= 0 || j <= 0) return null;
  const L = N.width / e.width, O = N.height / e.height;
  return a.some((T) => {
    const $ = T.width * L, R = T.height * O;
    return !Number.isFinite($) || !Number.isFinite(R) || $ < Math.min(1, T.width) || R < Math.min(1, T.height);
  }) ? null : N;
}
function Bk(e, t) {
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
      const l = a.shape;
      if (a.stroke || typeof a.fill != "string" || typeof l != "object" || l === null || !("kind" in l) || l.kind !== "rect" || "cornerRadius" in l && l.cornerRadius !== 0) return null;
    } else return null;
  }
  return s;
}
function Vk(e, t, n) {
  const o = (e.transform.rotation ?? 0) * Math.PI / 180, r = Math.cos(o), s = Math.sin(o), a = e.transform.flipHorizontal ? -1 : 1, l = e.transform.flipVertical ? -1 : 1, c = (n.width - t.width) / 2, d = (n.height - t.height) / 2, f = n.x - t.x, p = n.y - t.y;
  if (e.type === "text" || e.type === "group") {
    const k = r * a * c - s * l * d, N = s * a * c + r * l * d, L = e.type === "group" && (a < 0 || l < 0), O = [1, 0, 0, 1, f + (L ? 0 : c) - k, p + (L ? 0 : d) - N];
    return O.every(Number.isFinite) ? O : null;
  }
  const h = n.width / t.width, v = n.height / t.height, g = r * r * h + s * s * v, y = r * s * (h - v), w = s * s * h + r * r * v, x = t.x + t.width / 2, C = t.y + t.height / 2, j = [g, y, y, w, n.x + n.width / 2 - g * x - y * C, n.y + n.height / 2 - y * x - w * C];
  return j.every(Number.isFinite) ? j : null;
}
class Bg {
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
function Hk(e, t, n, o) {
  let r = null;
  const s = (a) => a === e || a === t || a instanceof Element && a.matches(".page-name");
  return e.addEventListener("pointerdown", (a) => {
    if (r) {
      r();
      return;
    }
    if (!s(a.target) || a.button !== 0 || !a.isPrimary || !n()) return;
    a.preventDefault();
    const l = a.target === t, c = t.getBoundingClientRect(), d = { x: a.clientX, y: a.clientY }, f = new AbortController(), p = { signal: f.signal };
    let h;
    const v = () => {
      f.abort(), h?.remove(), r = null;
    };
    r = v;
    const g = (w) => Math.hypot(w.clientX - d.x, w.clientY - d.y) > 3, y = (w) => {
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
      if (!l || !n()) return v();
      h || (h = document.createElement("div"), h.className = "selection-marquee", t.append(h));
      const x = y(w);
      h.style.left = `${100 * (x.left - c.left) / c.width}%`, h.style.top = `${100 * (x.top - c.top) / c.height}%`, h.style.width = `${100 * (x.right - x.left) / c.width}%`, h.style.height = `${100 * (x.bottom - x.top) / c.height}%`;
    }, p), window.addEventListener("pointerup", (w) => {
      if (w.pointerId !== a.pointerId || (v(), w.button !== 0 || !n())) return;
      if (!h && !g(w)) {
        s(document.elementFromPoint(w.clientX, w.clientY)) && o([], !1);
        return;
      }
      if (!l) return;
      const x = y(w), C = [...t.querySelectorAll(".layer-hitbox")].filter((j) => {
        const k = j.getBoundingClientRect();
        return k.right >= x.left && k.left <= x.right && k.bottom >= x.top && k.top <= x.bottom;
      }).map((j) => j.dataset.id).filter((j) => !!j);
      o(C, a.shiftKey);
    }, p), window.addEventListener("pointercancel", v, p), window.addEventListener("blur", v, p), window.addEventListener("wheel", v, { ...p, capture: !0, passive: !0 }), window.addEventListener("pointerdown", v, { ...p, capture: !0 });
  }), () => r?.();
}
const Gl = ["context.duplicate", "context.lock", "context.unlock", "context.bringForward", "context.sendBackward", "context.delete"];
function Uk({ commands: e, protectedLayer: t }) {
  return Ae(), /* @__PURE__ */ i.jsx("div", { role: "group", "aria-label": u("editor.selectionTools"), className: "selection-tools float-surface", children: e.map((n) => {
    const o = t && (n.key === "context.lock" || n.key === "context.unlock"), r = u(o ? "layers.protectedMark" : n.key);
    return /* @__PURE__ */ i.jsx(tr, { label: r, openDelay: 350, withArrow: !0, children: /* @__PURE__ */ i.jsx(
      mn,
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
function qk(e, t, n) {
  let o = 0;
  const r = () => {
    o = 0, e.style.pointerEvents = "";
    const l = t.querySelector(".handle-box")?.getBoundingClientRect(), c = e.firstElementChild;
    if (!l || !c) {
      e.hidden = !0;
      return;
    }
    e.hidden = !1;
    const d = t.getBoundingClientRect(), f = n(), p = d.left + f.left, h = d.left + t.clientWidth - f.right, v = d.top + f.top, g = d.top + t.clientHeight - f.bottom, { width: y, height: w } = c.getBoundingClientRect(), x = l.top - w - 46, C = l.bottom + 14, j = x >= v ? x : C;
    if (l.right <= p || l.left >= h || l.bottom <= v || l.top >= g || y > h - p || j + w > g) {
      e.hidden = !0;
      return;
    }
    const k = Math.max(p, Math.min(h - y, (l.left + l.right - y) / 2));
    e.style.left = `${Math.round(k - d.left)}px`, e.style.top = `${Math.round(j - d.top)}px`;
  }, s = () => {
    o || !e.firstElementChild || (e.style.pointerEvents = "none", o = requestAnimationFrame(r));
  };
  t.addEventListener("scroll", s, { passive: !0 }), window.addEventListener("resize", s);
  let a;
  return {
    reposition: s,
    set(l, c) {
      if (!l.length) {
        e.hidden = !0, a?.(), a = void 0;
        return;
      }
      const d = l.filter((f) => f.kind === "item" && Gl.includes(f.key));
      d.sort((f, p) => Gl.indexOf(f.key) - Gl.indexOf(p.key)), a = Ue("selection-tools", e, /* @__PURE__ */ i.jsx(Uk, { commands: d, protectedLayer: c })), s();
    }
  };
}
const Wk = 0.1, Kk = 8, Gk = [0.125, 0.1768, 0.25, 0.3536, 0.5, 0.7071, 1], Yk = 2048, Xk = 4096, Jk = 32;
function di(e) {
  return Number.isFinite(e) ? Math.min(Kk, Math.max(Wk, e)) : 1;
}
function Vg(e, t, n = Yk) {
  const o = Math.max(e.width, e.height), r = Gk, s = Number.isFinite(t) && t > 0 ? Math.min(1, t) : 1;
  let a = r.find((l) => l >= s - 1e-9) ?? 1;
  if (Number.isFinite(o) && o > 0 && o * a > n) {
    const l = r.filter((c) => o * c <= n);
    a = l.length > 0 ? l[l.length - 1] : Math.max(1e-4, Math.floor(n / o * 1e4) / 1e4);
  }
  return a;
}
function Hg(e, t) {
  return Number.isFinite(t) && t > e * 1.001;
}
function Ug(e, t, n) {
  if (t.width <= 0 || t.height <= 0) return null;
  const o = Math.max(t.left, n.left), r = Math.max(t.top, n.top), s = Math.min(t.left + t.width, n.left + n.width), a = Math.min(t.top + t.height, n.top + n.height);
  if (s <= o || a <= r) return null;
  const l = e.width / t.width, c = e.height / t.height;
  return {
    x: (o - t.left) * l,
    y: (r - t.top) * c,
    width: (s - o) * l,
    height: (a - r) * c
  };
}
function qg(e, t, n, o = 0, r = Xk) {
  if (![e.width, e.height, t.x, t.y, t.width, t.height, n].every(Number.isFinite) || e.width <= 0 || e.height <= 0 || t.width <= 0 || t.height <= 0 || n <= 0) return null;
  let s = Math.fround(Math.min(n, Jk));
  const a = Math.min(e.width, t.x + t.width) - Math.max(0, t.x), l = Math.min(e.height, t.y + t.height) - Math.max(0, t.y);
  if (a <= 0 || l <= 0) return null;
  const c = Math.max(a, l) * s;
  if (c > r - 2 && (s = Math.fround(s * ((r - 2) / c))), !(s > 0)) return null;
  const d = (y, w, x) => {
    const C = Math.floor(x * s + 1e-9);
    if (C < 1) return null;
    const j = Math.min(C, Math.max(0, Math.floor(y * s + 1e-9))), k = Math.min(C, Math.max(0, Math.ceil((y + w) * s - 1e-9)));
    if (k <= j) return null;
    const N = Math.max(0, Math.floor((r - (k - j)) / 2)), L = Math.max(0, Math.min(Math.round(o), N));
    return { from: Math.max(0, j - L), to: Math.min(C, k + L) };
  }, f = d(t.x, t.width, e.width), p = d(t.y, t.height, e.height);
  if (!f || !p) return null;
  const h = (y, w, x) => {
    const C = y / s;
    let j = (w - y) / s;
    for (let k = 0; k < 8 && C + j > x; k += 1) j *= 1 - 2 ** -52;
    return C + j > x && (j = Math.max(0, x - C) * (1 - 2 ** -40)), { start: C, length: j };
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
function Wg(e, t, n, o = 0) {
  const r = Math.max(0, t.x), s = Math.max(0, t.y), a = Math.min(n.width, t.x + t.width), l = Math.min(n.height, t.y + t.height);
  return e.x <= r + o && e.y <= s + o && e.x + e.w >= a - o && e.y + e.h >= l - o;
}
function ou(e, t) {
  const n = e.width >= e.height, o = n ? e.width : e.height, r = Math.max(1, Math.round(o * t)), s = r / o;
  return {
    width: n ? r : e.width * s,
    height: n ? e.height * s : r,
    scale: s
  };
}
function Kg(e, t, n, o) {
  const r = Number.isFinite(o) && o > 0 ? o : 1, s = (d) => Math.floor(d * r + 1e-6) / r, a = (d, f, p, h) => {
    const v = Math.max(0, f - p - h), g = Math.max(0, v - Math.max(0, Math.min(n, v / 2))), y = d + p;
    return { before: Math.max(0, s(y + g) - y), after: s(g) };
  }, l = a(e.left, e.width, t.left, t.right), c = a(e.top, e.height, t.top, t.bottom);
  return { left: l.before, right: l.after, top: c.before, bottom: c.after };
}
function Zk(e, t, n, o) {
  const r = (s, a, l, c, d) => {
    const f = s + c;
    return { min: Math.min(f, s + a - d - l), max: f };
  };
  return {
    left: r(e.left, e.width, t.width, n.left + o.left, n.right + o.right),
    top: r(e.top, e.height, t.height, n.top + o.top, n.bottom + o.bottom)
  };
}
function Qk(e) {
  if (typeof e != "string") return !1;
  const t = /^v?(\d+)\.(\d+)\.(\d+)(?![\d.])/.exec(e.trim());
  if (!t) return !1;
  const [n, o, r] = [Number(t[1]), Number(t[2]), Number(t[3])];
  return n !== 1 ? n > 1 : o !== 16 ? o > 16 : r >= 1;
}
function eC(e) {
  const t = [137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82];
  if (e.length < 24 || t.some((o, r) => e[r] !== o)) return null;
  const n = (o) => (e[o] << 24 | e[o + 1] << 16 | e[o + 2] << 8 | e[o + 3]) >>> 0;
  return { width: n(16), height: n(20) };
}
function Bf(e, t) {
  return Math.abs(e.width - t.width) <= 1 && Math.abs(e.height - t.height) <= 1;
}
const tC = "Aa Bb 0123", ur = /* @__PURE__ */ new Map(), wc = /* @__PURE__ */ new WeakMap(), jc = /* @__PURE__ */ new WeakSet();
function nC(e) {
  let t = ur.get(e);
  if (!t && (t = Ri(e).catch((n) => {
    throw ur.delete(e), n;
  }), ur.set(e, t), ur.size > 64)) {
    const n = ur.keys().next().value;
    n && ur.delete(n);
  }
  return t;
}
function Sc(e) {
  for (const t of e.querySelectorAll("img[data-font-specimen]")) {
    const n = wc.get(t);
    n && URL.revokeObjectURL(n), wc.delete(t), jc.add(t), t.removeAttribute("src");
  }
}
function oC(e, t, n) {
  const o = window.document.createElement("span");
  o.className = "font-specimen";
  const r = window.document.createElement("img");
  r.className = "font-specimen-image", r.dataset.fontSpecimen = "", r.alt = "", r.setAttribute("aria-hidden", "true");
  const s = window.document.createElement("span");
  s.className = "font-specimen-status", s.hidden = !0, o.append(r, s), e.append(o), nC(t).then((a) => {
    if (!r.isConnected || jc.has(r)) return;
    const l = URL.createObjectURL(a);
    wc.set(r, l), r.src = l, s.hidden = !0;
  }).catch(() => {
    !r.isConnected || jc.has(r) || (s.textContent = u(n), s.hidden = !1);
  });
}
function rC(e) {
  return e.find((t) => t.weight === 400 && t.style === "normal") ?? e.find((t) => t.style === "normal") ?? e[0] ?? null;
}
function Gg(e, t, n = tC) {
  oC(e, lc(t, n), "fonts.previewUnavailable");
}
function Yg(e, t) {
  return t.filter((n) => n.family === e).sort((n, o) => n.weight - o.weight);
}
let sC = 0;
function aC({ host: e, value: t, disabled: n, label: o, onCommit: r }) {
  const s = m.useMemo(() => ({ initialFamily: t, initialDisabled: n }), []);
  return m.useEffect(() => {
    s.setFamily?.(t), s.setDisabled?.(n);
  }, [s, t, n]), s.label = o, /* @__PURE__ */ i.jsx("span", { className: "font-selector", children: /* @__PURE__ */ i.jsx(Xg, { host: e, actions: s, onCommit: r }) });
}
let iC = 0;
function lC(e, t) {
  const n = e.trim().toLowerCase();
  return n ? t.families.find((o) => o.toLowerCase() === n) ?? null : null;
}
function cC({
  family: e,
  face: t,
  active: n,
  selected: o,
  id: r,
  onMouseDown: s
}) {
  const a = m.useRef(null);
  return m.useLayoutEffect(() => {
    const l = a.current;
    if (l)
      return t && Gg(l, t), () => Sc(l);
  }, [t]), /* @__PURE__ */ i.jsx("li", { ref: a, id: r, "data-family": e, className: n ? "active" : void 0, "aria-selected": o, onMouseDown: s, children: /* @__PURE__ */ i.jsxs(Me.Option, { value: e, active: n, selected: o, children: [
    /* @__PURE__ */ i.jsx("span", { className: "font-selector-family", children: e }),
    /* @__PURE__ */ i.jsx(X, { component: "span", size: "xs", c: "dimmed", className: "font-selector-faces", children: t ? `${t.style === "italic" ? u("fonts.styleItalic") : u("fonts.styleNormal")} ${ve(t.weight)}` : u("fonts.facesUnknown") }),
    !t && /* @__PURE__ */ i.jsx("span", { className: "font-specimen-status", children: u("fonts.previewUnavailable") })
  ] }) });
}
function Xg({
  host: e,
  onCommit: t,
  actions: n
}) {
  Ae();
  const [o, r] = m.useState(n.initialFamily), [s, a] = m.useState(!1), [l, c] = m.useState(n.initialDisabled), [d, f] = m.useState(-1), p = m.useRef(null), h = m.useRef(""), v = m.useMemo(() => `font-selector-options-${++iC}`, []), g = zd({
    loop: !0,
    onDropdownClose: () => f(-1)
  }), y = e.store(), w = o.trim().toLowerCase(), x = w ? y.families.filter((T) => T.toLowerCase().includes(w)) : y.families, C = m.useCallback(() => {
    g.closeDropdown(), f(-1);
  }, [g]), j = m.useCallback((T) => {
    h.current = T, r(T), a(!1), C(), p.current?.blur(), t(T);
  }, [C, t]), k = m.useCallback(() => {
    C();
    const T = p.current?.value.trim() ?? "";
    if (!T || T.toLowerCase() === h.current.toLowerCase()) return;
    const $ = lC(T, e.store());
    if (!$) {
      a(!0);
      return;
    }
    h.current = $, r($), a(!1), t($);
  }, [C, e, t]), N = m.useCallback(() => {
    r(p.current?.value ?? ""), a(!1), f(-1), g.openDropdown();
  }, [g]), L = m.useCallback((T) => {
    p.current = T, T && (T.onfocus = () => _n.flushSync(() => N()), T.onblur = k, T.oninput = () => {
      _n.flushSync(() => {
        r(T.value), a(!1), f(-1), g.openDropdown();
      });
    }, T.onkeydown = ($) => _n.flushSync(() => O($)));
  }, [n, k, N, O]);
  n.setFamily = (T) => {
    h.current = T, r(T), a(!1);
  }, n.setDisabled = (T) => {
    c(T), T && C();
  };
  function O(T) {
    if (T.key === "ArrowDown" || T.key === "ArrowUp") {
      T.preventDefault(), g.dropdownOpened || g.openDropdown(), x.length && f(($) => {
        const R = T.key === "ArrowDown" ? 1 : -1;
        return ($ + R + x.length) % x.length;
      });
      return;
    }
    if (T.key === "Enter" && g.dropdownOpened && d >= 0) {
      const $ = x[d];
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
            Ze,
            {
              ref: L,
              value: o,
              autoComplete: "off",
              disabled: l,
              role: "combobox",
              "aria-autocomplete": "list",
              "aria-label": n.label ?? u("editor.fontFamily"),
              "aria-expanded": g.dropdownOpened,
              "aria-controls": v,
              "aria-activedescendant": d >= 0 ? `${v}-${d}` : void 0,
              onChange: (T) => {
                r(T.currentTarget.value), a(!1), f(-1), g.openDropdown();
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
                /* @__PURE__ */ i.jsx(X, { component: "p", size: "xs", fw: 700, c: "dimmed", id: `${v}-heading`, className: "font-selector-heading", "data-i18n": "fonts.selectorHeading", children: u("fonts.selectorHeading") }),
                /* @__PURE__ */ i.jsxs(Me.Options, { id: v, role: "listbox", children: [
                  x.map((T, $) => {
                    const R = Yg(T, y.faces);
                    return /* @__PURE__ */ i.jsx(
                      cC,
                      {
                        id: `${v}-${$}`,
                        family: T,
                        face: rC(R),
                        active: $ === d,
                        selected: $ === d,
                        onMouseDown: (B) => {
                          B.preventDefault(), j(T);
                        }
                      },
                      T
                    );
                  }),
                  x.length === 0 && /* @__PURE__ */ i.jsx(Me.Empty, { className: "font-selector-none", children: /* @__PURE__ */ i.jsx(X, { component: "span", size: "xs", c: "dimmed", "data-i18n": "fonts.noFamilyMatches", children: u("fonts.noFamilyMatches") }) })
                ] })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ i.jsx(X, { component: "p", size: "xs", c: "dimmed", className: "font-selector-message", "data-i18n": "fonts.notInstalled", hidden: !s, children: u("fonts.notInstalled") })
  ] });
}
function dC(e, t) {
  const n = window.document.createElement("span");
  n.className = "font-selector";
  const o = {
    initialFamily: "",
    initialDisabled: !1
  }, r = Ue(
    `font-selector-${++sC}`,
    n,
    /* @__PURE__ */ i.jsx(Xg, { host: e, onCommit: t, actions: o })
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
const Vf = "Aa Bb 0123";
function is(e) {
  if (e.length <= 1) return e[0] ?? "";
  const t = bo();
  return new Intl.ListFormat(t === "pseudo" ? "en" : t, {
    style: "long",
    type: "conjunction"
  }).format(e);
}
function Hf(e) {
  const t = e / 1048576;
  return t >= 10 ? `${ve(Math.round(t))} MB` : `${ve(Math.max(0.1, Math.round(t * 10) / 10))} MB`;
}
const fr = /* @__PURE__ */ new Map();
function uC(e) {
  let t = fr.get(e);
  if (!t && (t = Ri(e).catch((n) => {
    throw fr.delete(e), n;
  }), fr.set(e, t), fr.size > 64)) {
    const n = fr.keys().next().value;
    n && fr.delete(n);
  }
  return t;
}
function Uf({
  url: e,
  unavailable: t,
  generation: n
}) {
  const [o, r] = m.useState(""), [s, a] = m.useState(!1);
  return m.useEffect(() => {
    let l = !0, c = "";
    return r(""), a(!1), uC(e).then((d) => {
      l && (c = URL.createObjectURL(d), r(c));
    }).catch(() => {
      l && a(!0);
    }), () => {
      l = !1, c && URL.revokeObjectURL(c);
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
function fC({ host: e, controller: t }) {
  const [n, o] = m.useState([]), [r, s] = m.useState([]), [a, l] = m.useState(Vf), [c, d] = m.useState(Vf), [f, p] = m.useState([]), [h, v] = m.useState(null), [g, y] = m.useState(null), [w, x] = m.useState(!1), [C, j] = m.useState(""), [k, N] = m.useState(!1), [L, O] = m.useState(0), [T, $] = m.useState(null), R = Ae(), [B, z] = m.useState(!1), _ = m.useRef(n), D = m.useRef(null), V = m.useRef(null), M = m.useRef(void 0);
  _.current = n;
  const E = m.useCallback((G, le) => {
    _.current = G, o(G), s(le), e.fontsChanged({ families: G, faces: le });
  }, [e]), I = m.useCallback(async () => {
    const G = await Ty();
    E([...G.families], [...G.faces]);
  }, [E]);
  m.useLayoutEffect(() => (t.reload = I, t.focusInstall = () => D.current?.focus(), t.hasFamilies = () => _.current.length > 0, t.setVisible = z, () => {
    window.clearTimeout(M.current), t.reload = async () => {
    }, t.focusInstall = () => {
    }, t.hasFamilies = () => !1, t.setVisible = () => {
    };
  }), [t, I]);
  const P = m.useRef(null), F = m.useCallback(() => (P.current ??= Gp().then((G) => (v(G), G)).catch((G) => {
    throw P.current = null, G;
  }), P.current), []);
  m.useEffect(() => {
    F().catch(() => v(null));
  }, [F]);
  const H = m.useCallback(async () => {
    try {
      const G = await F(), le = G.packs.default ?? [], me = G.families.filter((be) => le.includes(be.family)).reduce((be, ee) => be + ee.bytes, 0);
      j(le.length ? u("fonts.defaultPackDescription", { names: is(le), bytes: Hf(me) }) : u("fonts.noDefaultPack")), N(!1);
    } catch (G) {
      j(G instanceof Ie ? u("fonts.packDescribeErrorCode", { error: G.message, code: G.code }) : u("fonts.packDescribeError")), N(!0);
    }
  }, [F]);
  m.useEffect(() => {
    n.length || H();
  }, [n.length, H, R]), m.useEffect(() => {
    if (!B || g) return;
    let G = !0;
    return Ry().then((le) => {
      G && y(le);
    }).catch(() => {
      G && y({});
    }), () => {
      G = !1;
    };
  }, [B, g]);
  const A = m.useCallback(async () => {
    e.project() && await e.refresh();
  }, [e]), U = m.useCallback(async () => {
    await e.guard(u("fonts.installFonts"), async () => {
      x(!0), e.say(u("fonts.downloadingDefault"));
      try {
        const G = await Vu("default");
        await I(), await A(), e.say(u("fonts.installedFamilies", { names: is(G.families) }));
      } finally {
        x(!1);
      }
    });
  }, [e, A, I]), J = w || h !== null && (h.packs.default ?? []).length === 0;
  if (m.useEffect(() => {
    My({
      description: C,
      error: k,
      disabled: J,
      installing: w,
      install: U
    });
  }, [C, k, J, w, U]), !B) return null;
  const te = (G) => {
    e.guard(u("fonts.installNamedPack", { pack: G }), async () => {
      try {
        await Vu(G), await I(), await A(), e.say(u("fonts.installedNamedPack", { pack: G }));
      } finally {
        O((le) => le + 1);
      }
    });
  }, se = (G) => {
    const le = [...G ?? []];
    V.current && (V.current.value = ""), le.length && e.guard(u("fonts.importFont"), async () => {
      p([]);
      let me = 0;
      const be = [];
      for (const K of le)
        try {
          const q = await Ay(K);
          me += 1;
          const Y = [...new Set(q.imported.map((oe) => oe.family))];
          be.push(Y.length ? `${K.name} → ${is(Y)}` : u("fonts.importedFile", { file: K.name }));
        } catch (q) {
          be.push(q instanceof Ie ? `${K.name}: ${q.message} (${q.code})` : `${K.name}: ${String(q)}`);
        }
      p(be), await I(), me && await A();
      const ee = le.length - me;
      me ? e.say(Ke("fonts.importResult", me, {
        refused: ee ? Ke("fonts.refusedCount", ee) : ""
      })) : e.say(u("fonts.noneImported", { refused: Ke("fonts.refusedCount", ee) }), "error");
    });
  }, ue = (G) => {
    window.confirm(u("fonts.confirmRemove", { family: G })) && e.guard(u("fonts.removeAction", { family: G }), async () => {
      p([]);
      const le = await Iy(G);
      p([Ke("fonts.removedFiles", le.removed, { family: G })]), await I(), await A(), e.say(u("fonts.removedFromStore", { family: G }));
    });
  }, fe = (G) => {
    d(G), window.clearTimeout(M.current), M.current = window.setTimeout(() => {
      const le = G.trim();
      !le || [...le].some((me) => /[\u0000-\u001f\u007f]/u.test(me)) || l(le);
    }, 180);
  }, Ee = h ? ["text", "display", "mono", ...Object.keys(h.packs).filter((G) => !["default", "text", "display", "mono"].includes(G)).sort()] : [], ne = n.length === 0;
  return /* @__PURE__ */ i.jsxs(pe, { gap: "md", "data-testid": "font-manager", children: [
    /* @__PURE__ */ i.jsx(ae, { id: "font-empty", "data-testid": "font-empty", hidden: !ne, children: /* @__PURE__ */ i.jsxs(pe, { gap: "sm", children: [
      /* @__PURE__ */ i.jsx(X, { component: "p", size: "sm", children: u("fonts.noneInstalled") }),
      /* @__PURE__ */ i.jsx(X, { component: "p", className: "font-install-copy", size: "sm", c: "dimmed", children: u("fonts.defaultPackCopy") }),
      /* @__PURE__ */ i.jsx(
        re,
        {
          id: "install-default",
          "data-testid": "install-default",
          ref: D,
          disabled: J,
          onClick: () => {
            U();
          },
          children: /* @__PURE__ */ i.jsxs(pe, { gap: 2, children: [
            /* @__PURE__ */ i.jsx("span", { id: "install-default-label", children: w ? u("fonts.installingDefault") : u("fonts.installDefaultPack") }),
            /* @__PURE__ */ i.jsx(X, { id: "install-default-detail", component: "span", size: "xs", c: k ? "red" : void 0, children: C })
          ] })
        }
      )
    ] }) }),
    /* @__PURE__ */ i.jsx(
      Ze,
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
        hidden: ne,
        onChange: (G) => fe(G.currentTarget.value)
      }
    ),
    /* @__PURE__ */ i.jsx("ul", { id: "font-list", "data-testid": "font-list", className: "font-list", hidden: ne, children: n.map((G) => {
      const le = r.filter((ee) => ee.family === G), me = le.map(
        (ee) => `${ee.style === "italic" ? u("fonts.styleItalic") : u("fonts.styleNormal")} ${ve(ee.weight)}`
      ).join(", "), be = le.find((ee) => ee.weight === 400 && ee.style === "normal") ?? le.find((ee) => ee.style === "normal") ?? le[0];
      return /* @__PURE__ */ i.jsxs("li", { className: "font-family", "data-family": G, children: [
        /* @__PURE__ */ i.jsxs(je, { className: "font-family-head", justify: "space-between", align: "flex-start", gap: "sm", wrap: "nowrap", children: [
          /* @__PURE__ */ i.jsxs("div", { className: "font-family-text", children: [
            /* @__PURE__ */ i.jsx("strong", { children: G }),
            /* @__PURE__ */ i.jsx("span", { className: "font-faces", children: Ke("fonts.faceCount", le.length, { described: me }) })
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
        be ? /* @__PURE__ */ i.jsx(
          Uf,
          {
            url: lc(be, a),
            unavailable: "fonts.previewUnavailable",
            generation: L + R
          }
        ) : /* @__PURE__ */ i.jsx("span", { className: "font-specimen-status", children: u("fonts.previewUnavailable") })
      ] }, G);
    }) }),
    /* @__PURE__ */ i.jsx(
      $e,
      {
        id: "font-pack-section",
        "data-testid": "font-pack-section",
        className: "font-pack-section",
        hidden: Ee.length === 0,
        value: T,
        onChange: $,
        keepMounted: !0,
        keepMountedMode: "display-none",
        children: /* @__PURE__ */ i.jsxs($e.Item, { value: "packs", children: [
          /* @__PURE__ */ i.jsx($e.Control, { children: u("fonts.morePacks") }),
          /* @__PURE__ */ i.jsx($e.Panel, { children: /* @__PURE__ */ i.jsx(pe, { id: "font-pack-options", "data-testid": "font-pack-options", className: "font-pack-options", gap: "sm", children: Ee.map((G) => {
            const le = h?.packs[G] ?? [], me = le.filter((ee) => !n.includes(ee)), be = h?.families.filter((ee) => me.includes(ee.family)).reduce((ee, K) => ee + K.bytes, 0) ?? 0;
            return /* @__PURE__ */ i.jsx(
              re,
              {
                "data-pack": G,
                "data-testid": `font-pack-${G}`,
                className: "font-pack-button",
                variant: "default",
                disabled: me.length === 0,
                onClick: () => te(G),
                children: /* @__PURE__ */ i.jsxs(pe, { gap: "xs", align: "stretch", children: [
                  /* @__PURE__ */ i.jsx("strong", { children: u("fonts.namedPackTitle", { pack: G }) }),
                  /* @__PURE__ */ i.jsx(X, { component: "span", size: "xs", c: "dimmed", children: me.length ? u("fonts.namedPackDownload", { names: is(le), bytes: Hf(be) }) : u("fonts.namedPackInstalled", { names: is(le) }) }),
                  /* @__PURE__ */ i.jsx(je, { gap: "xs", wrap: "wrap", className: "font-pack-samples", children: le.map((ee) => {
                    const K = r.filter((oe) => oe.family === ee).find((oe) => oe.weight === 400 && oe.style === "normal") ?? r.find((oe) => oe.family === ee), q = g?.[ee], Y = K ? lc(K) : q ? `/catalogue-specimens/${q.src.replace(/^\.\//u, "")}` : null;
                    return /* @__PURE__ */ i.jsxs("span", { className: "font-pack-family", children: [
                      /* @__PURE__ */ i.jsx(X, { component: "span", size: "xs", fw: 700, className: "font-pack-family-name", children: ee }),
                      Y ? /* @__PURE__ */ i.jsx(
                        Uf,
                        {
                          url: Y,
                          unavailable: K ? "fonts.previewUnavailable" : "fonts.cataloguePreviewUnavailable",
                          generation: L + R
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
    /* @__PURE__ */ i.jsx("div", { id: "font-feedback", "data-testid": "font-feedback", className: "font-feedback", "aria-live": "polite", children: f.map((G, le) => /* @__PURE__ */ i.jsx("p", { children: G }, `${le}-${G}`)) })
  ] });
}
function pC(e, t) {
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
  return Ue("font-manager", t, /* @__PURE__ */ i.jsx(fC, { host: e, controller: n })), n;
}
class hC {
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
const Jg = { size: "1080x1080", width: 1080, height: 1080, label: "common.square" }, Zg = { size: "1920x1080", width: 1920, height: 1080, label: "common.landscape" }, Qg = { size: "2480x3508", width: 2480, height: 3508, label: "home.a4" }, ev = { size: "1200x1800", width: 1200, height: 1800, label: "home.poster" }, mC = [
  { id: "square", label: "home.instagram", preset: Jg },
  { id: "slide", label: "home.slide", preset: Zg },
  { id: "a4", label: "home.a4", preset: Qg },
  { id: "poster", label: "home.poster", preset: ev },
  { id: "custom", label: "home.custom", preset: null }
], qf = [
  Jg,
  Zg,
  { size: "1080x1350", width: 1080, height: 1350, label: "common.portrait" },
  { size: "1080x1920", width: 1080, height: 1920, label: "common.story" },
  Qg,
  ev
];
function gC({
  host: e,
  controller: t
}) {
  const [n, o] = m.useState(!1), [r, s] = m.useState(""), [a, l] = m.useState(1080), [c, d] = m.useState(1080), [f, p] = m.useState("#ffffff"), [h, v] = m.useState("1080x1080"), [g, y] = m.useState(!1);
  Ae(), m.useEffect(() => (t.current = (x = qf[0]) => {
    s(""), l(x?.width ?? 1080), d(x?.height ?? 1080), p("#ffffff"), v(x?.size ?? ""), o(!0);
  }, () => {
    t.current = null;
  }), [t]);
  async function w(x) {
    x.preventDefault();
    const C = r.trim(), j = Number(a), k = Number(c);
    if (!(!C || !Number.isFinite(j) || !Number.isFinite(k)) && !(j <= 0 || k <= 0 || g)) {
      y(!0);
      try {
        await e.create(C, j, k, f) && o(!1);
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
      title: u("dialogs.newProjectTitle"),
      centered: !0,
      size: "lg",
      children: /* @__PURE__ */ i.jsx("form", { id: "new-project-form", onSubmit: (x) => {
        w(x);
      }, children: /* @__PURE__ */ i.jsxs(pe, { gap: "md", children: [
        /* @__PURE__ */ i.jsx(
          Ze,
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
        /* @__PURE__ */ i.jsxs(pe, { gap: "xs", children: [
          /* @__PURE__ */ i.jsx(X, { fw: 600, children: u("canvas.label") }),
          /* @__PURE__ */ i.jsx(Bn, { id: "canvas-presets", cols: { base: 2, sm: 3 }, children: qf.map((x) => /* @__PURE__ */ i.jsx(
            re,
            {
              type: "button",
              "data-size": x.size,
              variant: h === x.size ? "light" : "default",
              onClick: () => {
                l(x.width), d(x.height), v(x.size);
              },
              children: u(x.label)
            },
            x.size
          )) })
        ] }),
        /* @__PURE__ */ i.jsxs(je, { grow: !0, align: "start", children: [
          /* @__PURE__ */ i.jsx(
            Ir,
            {
              id: "new-project-width",
              label: u("common.width"),
              value: a,
              onChange: (x) => {
                l(x), v("");
              },
              min: 1,
              allowDecimal: !1,
              required: !0
            }
          ),
          /* @__PURE__ */ i.jsx(
            Ir,
            {
              id: "new-project-height",
              label: u("common.height"),
              value: c,
              onChange: (x) => {
                d(x), v("");
              },
              min: 1,
              allowDecimal: !1,
              required: !0
            }
          ),
          /* @__PURE__ */ i.jsx(
            Zs,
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
function vC(e) {
  const t = document.getElementById("new-project-dialog-mount");
  if (!t) throw new Error("missing element #new-project-dialog-mount");
  const n = { current: null };
  return Ue("project-create", t, /* @__PURE__ */ i.jsx(gC, { host: e, controller: n })), { open: (o) => n.current?.(o) };
}
function bC({ controller: e }) {
  const [t, n] = m.useState(null), [o, r] = m.useState(!1);
  Ae();
  const [s, a] = m.useState(""), l = m.useRef(null), c = m.useRef(null), d = m.useRef(null), f = m.useCallback(() => {
    r(!1), n(null), a("");
  }, []), p = m.useCallback((v) => {
    v.preventDefault();
    const g = l.current;
    if (!g?.reportValidity()) return;
    const y = g.value.trim();
    if (!y) return;
    const w = t?.submit;
    f(), w?.(y);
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
      onEnterTransitionEnd: () => l.current?.focus(),
      ref: (v) => {
        v && Object.defineProperty(v, "open", {
          configurable: !0,
          get: () => o
        });
      },
      children: [
        /* @__PURE__ */ i.jsx(X, { component: "p", size: "xs", fw: 600, mb: "xs", style: { letterSpacing: "0.08em" }, children: u("dialogs.documentSetup") }),
        /* @__PURE__ */ i.jsxs(
          "form",
          {
            ref: c,
            onSubmit: p,
            onKeyDown: (v) => {
              v.key === "Enter" && (v.preventDefault(), c.current && d.current && c.current.requestSubmit(d.current));
            },
            children: [
              /* @__PURE__ */ i.jsx(
                Ze,
                {
                  id: "name-dialog-input",
                  ref: l,
                  label: /* @__PURE__ */ i.jsx("span", { id: "name-dialog-label", children: t ? u(t.labelKey) : u("common.name") }),
                  value: s,
                  onChange: (v) => a(v.currentTarget.value),
                  autoComplete: "off",
                  maxLength: 80,
                  required: !0,
                  autoFocus: !0
                }
              ),
              /* @__PURE__ */ i.jsxs(Lo, { justify: "flex-end", gap: "sm", mt: "lg", children: [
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
function yC() {
  const e = window.document.createElement("div");
  e.dataset.island = "name-prompt", window.document.body.append(e);
  const t = {};
  Ue("name-prompt", e, /* @__PURE__ */ i.jsx(bC, { controller: t }));
  const n = t.open;
  if (!n) throw new Error("Mantine name prompt failed to mount");
  return {
    request(o, r, s, a) {
      n({ titleKey: o, labelKey: r, confirmKey: s, submit: a });
    }
  };
}
const xC = {
  chart: "generated.kindChart",
  table: "generated.kindTable",
  qr: "generated.kindQr"
}, tv = {
  bar: "generated.typeBar",
  column: "generated.typeColumn",
  line: "generated.typeLine",
  area: "generated.typeArea",
  pie: "generated.typePie",
  donut: "generated.typeDonut",
  scatter: "generated.typeScatter"
};
function Wf(e) {
  return e === "qr" ? "data" : "csv";
}
function wC({ controller: e }) {
  Ae();
  const [t, n] = m.useState(null), [o, r] = m.useState(!1), [s, a] = m.useState("chart"), [l, c] = m.useState("csv"), [d, f] = m.useState("bar"), [p, h] = m.useState(""), [v, g] = m.useState(null), [y, w] = m.useState(""), [x, C] = m.useState(""), [j, k] = m.useState(null), [N, L] = m.useState(!1), O = m.useCallback(() => {
    r(!1), n(null), k(null), L(!1);
  }, []);
  e.open = (z) => {
    n(z), a(z.kind), c(z.mode === "replace" ? "json" : Wf(z.kind)), f("bar"), h(""), g(null), w(z.spec), C(""), k(null), L(!1), r(!0);
  };
  const T = async () => {
    if (l === "json") {
      let _;
      try {
        _ = JSON.parse(y);
      } catch {
        throw new Error(u("generated.invalidJson"));
      }
      if (!_ || typeof _ != "object" || Array.isArray(_))
        throw new Error(u("generated.invalidJson"));
      return { spec: { ..._, kind: s } };
    }
    if (l === "data") {
      if (!x) throw new Error(u("generated.dataRequired"));
      return { spec: { kind: "qr", data: x } };
    }
    if (!v) throw new Error(u("generated.fileRequired"));
    const z = await v.text();
    return s === "chart" ? { csv: { kind: "chart", chartType: d, text: z, ...p.trim() ? { title: p.trim() } : {} } } : { csv: { kind: "table", text: z } };
  }, $ = async (z) => {
    if (z.preventDefault(), !t || N) return;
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
  }, R = t?.mode === "replace", B = s === "qr" ? [{ value: "data", label: u("generated.sourceData") }, { value: "json", label: u("generated.sourceJson") }] : [{ value: "csv", label: u("generated.sourceCsv") }, { value: "json", label: u("generated.sourceJson") }];
  return /* @__PURE__ */ i.jsx(
    pt,
    {
      id: "generated-dialog",
      "data-state": o ? "open" : "closed",
      opened: o,
      onClose: O,
      title: u(R ? "generated.replaceTitle" : "generated.insertTitle"),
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
      children: /* @__PURE__ */ i.jsx("form", { onSubmit: (z) => {
        $(z);
      }, children: /* @__PURE__ */ i.jsxs(pe, { gap: "sm", children: [
        R ? null : /* @__PURE__ */ i.jsx(
          jo,
          {
            id: "generated-kind",
            fullWidth: !0,
            value: s,
            onChange: (z) => {
              const _ = z;
              a(_), c(Wf(_)), k(null);
            },
            data: ["chart", "table", "qr"].map((z) => ({ value: z, label: u(xC[z]) }))
          }
        ),
        R ? null : /* @__PURE__ */ i.jsx(
          jo,
          {
            id: "generated-source",
            fullWidth: !0,
            size: "xs",
            value: l,
            onChange: (z) => {
              c(z), k(null);
            },
            data: B
          }
        ),
        l === "csv" ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
          /* @__PURE__ */ i.jsx(
            Ji,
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
              xo,
              {
                id: "generated-chart-type",
                label: u("generated.chartType"),
                value: d,
                onChange: (z) => f(z.currentTarget.value),
                data: Yp.map((z) => ({ value: z, label: u(tv[z]) }))
              }
            ),
            /* @__PURE__ */ i.jsx(
              Ze,
              {
                id: "generated-title",
                label: u("generated.chartTitle"),
                value: p,
                onChange: (z) => h(z.currentTarget.value),
                maxLength: 200
              }
            )
          ] }) : null
        ] }) : null,
        l === "data" ? /* @__PURE__ */ i.jsx(
          Ze,
          {
            id: "generated-qr-data",
            label: u("generated.qrData"),
            description: u("generated.qrDataHint"),
            value: x,
            onChange: (z) => C(z.currentTarget.value),
            autoComplete: "off"
          }
        ) : null,
        l === "json" ? /* @__PURE__ */ i.jsx(
          Vo,
          {
            id: "generated-spec",
            label: u("generated.specJson"),
            description: u("generated.specJsonHint"),
            value: y,
            onChange: (z) => w(z.currentTarget.value),
            autosize: !0,
            minRows: 8,
            maxRows: 18,
            styles: { input: { fontFamily: "var(--mantine-font-family-monospace)", fontSize: "0.8rem" } }
          }
        ) : null,
        j ? /* @__PURE__ */ i.jsx(Xs, { id: "generated-error", color: "red", variant: "light", children: j }) : null,
        /* @__PURE__ */ i.jsxs(Lo, { justify: "flex-end", gap: "sm", mt: "sm", children: [
          /* @__PURE__ */ i.jsx(re, { type: "button", variant: "default", onClick: O, children: u("common.cancel") }),
          /* @__PURE__ */ i.jsx(re, { id: "generated-confirm", type: "submit", loading: N, children: u(R ? "generated.replaceConfirm" : "generated.insertConfirm") })
        ] })
      ] }) })
    }
  );
}
function jC() {
  const e = window.document.createElement("div");
  e.dataset.island = "generated-dialog", window.document.body.append(e);
  const t = {};
  Ue("generated-dialog", e, /* @__PURE__ */ i.jsx(wC, { controller: t }));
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
let Ro, Ar = { phase: "idle" };
const kc = /* @__PURE__ */ new Set();
let Ha = null;
const Sn = {
  configure(e) {
    Ro = e;
  },
  subscribe(e) {
    return kc.add(e), () => {
      kc.delete(e);
    };
  },
  snapshot: () => Ar,
  busy: () => Ar.phase !== "idle",
  status(e) {
    dn({ status: e });
  },
  cancel() {
    Ha?.abort();
  }
};
function dn(e) {
  Ar = { ...Ar, ...e };
  for (const t of kc) t();
}
function nv(e) {
  switch (e instanceof Ie ? e.code : "") {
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
async function SC() {
  if (!Sn.busy()) {
    dn({ phase: "checking", error: void 0, note: void 0 });
    try {
      const e = await Aa("check");
      Ro.status(e), dn({ phase: "idle", note: e.newer ? void 0 : "updates.current" });
    } catch (e) {
      dn({ phase: "idle", error: nv(e) });
    }
  }
}
function ov(e, t, n) {
  const o = t.studio?.restart;
  return !!o && e.requestId === o.requestId && t.current === (o.rolledBack ? e.current : e.target) && e.workspace === n.workspace && e.executable === n.executable && !n.tokenRequired;
}
async function kC(e) {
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
      if (ov(e, o, r)) return !0;
    } catch {
    }
  }
  return !1;
}
async function CC() {
  const e = Ar.status;
  if (Sn.busy() || !e?.studio?.canInstall || !e.newer || !e.latest) return;
  if (Ro.canSave && !Ro.canSave()) {
    dn({ phase: "idle", error: "updates.saveFailed", note: void 0 });
    return;
  }
  const t = [...crypto.getRandomValues(new Uint8Array(16))].map((r) => r.toString(16).padStart(2, "0")).join(""), n = new AbortController(), o = Ro.failedWrites();
  Ha = n, dn({ phase: "downloading", error: void 0, note: void 0 });
  try {
    const r = await Za(), s = { requestId: t, current: e.current, target: e.latest, workspace: r.workspace, executable: r.executable };
    if ((await Aa("install", t, e.latest, n.signal)).phase !== "ready") throw new Error();
    n.signal.throwIfAborted(), Ha = null, dn({ phase: "saving" }), await Ro.save(s, o), dn({ phase: "restarting" });
    try {
      await Aa("restart", t);
    } catch (l) {
      if (l instanceof Ie) throw l;
    }
    if (dn({ phase: "reconnecting" }), await kC(s)) {
      window.location.reload();
      return;
    }
    dn({ phase: "idle", error: "updates.reconnectFailed" });
  } catch (r) {
    await Aa("cancel", t).catch(() => {
    }), Ro.discard();
    const s = n.signal.aborted;
    dn({
      phase: "idle",
      error: s ? void 0 : Ar.phase === "saving" ? "updates.saveFailed" : nv(r),
      note: s ? "updates.cancelled" : void 0
    });
  } finally {
    Ha = null;
  }
}
function EC(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function NC({ controller: e }) {
  const { status: t, phase: n, error: o, note: r } = m.useSyncExternalStore(Sn.subscribe, Sn.snapshot), s = t?.studio, a = n !== "idle", { colorScheme: l, setColorScheme: c } = Dw(), [d, f] = m.useState(!1), [p, h] = m.useState("settings-agents");
  Ae();
  const v = m.useRef(null), g = m.useRef(null), y = m.useRef(null);
  function w(j = "settings-agents", k) {
    h(j), k && (v.current && (v.current.checked = k.follow), g.current && (g.current.value = k.language)), f(!0);
  }
  function x() {
    Sn.busy() || f(!1);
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
  function C(j) {
    j.preventDefault(), j.nativeEvent.submitter?.value === "cancel" && x();
  }
  return /* @__PURE__ */ i.jsx(pt, { ref: y, id: "settings-dialog", "data-state": d ? "open" : "closed", opened: d, onClose: x, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, keepMountedMode: "display-none", children: /* @__PURE__ */ i.jsx("form", { id: "settings-form", onSubmit: C, children: /* @__PURE__ */ i.jsxs(pe, { gap: "md", children: [
    /* @__PURE__ */ i.jsxs(je, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsx(X, { size: "xs", c: "dimmed", children: u("settings.preferences") }),
        /* @__PURE__ */ i.jsx(X, { component: "h2", fw: 700, children: u("settings.openButton") })
      ] }),
      /* @__PURE__ */ i.jsx(re, { id: "settings-close", type: "submit", value: "cancel", variant: "subtle", disabled: a, title: u("common.close"), "aria-label": u("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ i.jsxs($e, { value: p, onChange: (j) => {
      a || h(j);
    }, variant: "separated", keepMounted: !0, keepMountedMode: "display-none", children: [
      /* @__PURE__ */ i.jsxs($e.Item, { id: "settings-agents", className: "settings-section", value: "settings-agents", children: [
        /* @__PURE__ */ i.jsx($e.Control, { children: /* @__PURE__ */ i.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ i.jsx("i", { className: "ph ph-robot", "aria-hidden": "true" }),
          /* @__PURE__ */ i.jsxs(pe, { gap: 0, children: [
            /* @__PURE__ */ i.jsx(X, { size: "xs", c: "dimmed", children: u("settings.collaboration") }),
            /* @__PURE__ */ i.jsx(X, { id: "settings-agents-heading", fw: 600, children: u("settings.aiAgents") })
          ] })
        ] }) }),
        /* @__PURE__ */ i.jsx($e.Panel, { children: /* @__PURE__ */ i.jsxs(pe, { gap: "sm", children: [
          /* @__PURE__ */ i.jsx(re, { id: "agents", type: "button", leftSection: /* @__PURE__ */ i.jsx("i", { className: "ph ph-plugs-connected", "aria-hidden": "true" }), children: u("agents.dialogTitle") }),
          /* @__PURE__ */ i.jsx(bn, { id: "setting-follow", ref: v, defaultChecked: !0, label: u("agents.followChanges") }),
          /* @__PURE__ */ i.jsx(X, { size: "sm", c: "dimmed", children: u("agents.followHint") })
        ] }) })
      ] }),
      /* @__PURE__ */ i.jsxs($e.Item, { id: "settings-document", className: "settings-section", value: "settings-document", children: [
        /* @__PURE__ */ i.jsx($e.Control, { children: /* @__PURE__ */ i.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ i.jsx("i", { className: "ph ph-file", "aria-hidden": "true" }),
          /* @__PURE__ */ i.jsxs(pe, { gap: 0, children: [
            /* @__PURE__ */ i.jsx(X, { size: "xs", c: "dimmed", children: u("settings.project") }),
            /* @__PURE__ */ i.jsx(X, { id: "settings-document-heading", fw: 600, children: u("settings.projectActions") })
          ] })
        ] }) }),
        /* @__PURE__ */ i.jsx($e.Panel, { children: /* @__PURE__ */ i.jsxs(pe, { gap: "sm", children: [
          /* @__PURE__ */ i.jsx(re, { id: "rename-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ i.jsx("i", { className: "ph ph-pencil-simple", "aria-hidden": "true" }), children: u("projects.renameButton") }),
          /* @__PURE__ */ i.jsx(re, { id: "duplicate-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ i.jsx("i", { className: "ph ph-copy", "aria-hidden": "true" }), children: u("projects.duplicateButton") }),
          /* @__PURE__ */ i.jsx(re, { id: "reload", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ i.jsx("i", { className: "ph ph-arrows-clockwise", "aria-hidden": "true" }), children: u("projects.reloadButton") }),
          /* @__PURE__ */ i.jsx(re, { id: "delete-project", type: "button", color: "red", variant: "light", disabled: !0, leftSection: /* @__PURE__ */ i.jsx("i", { className: "ph ph-trash", "aria-hidden": "true" }), children: u("projects.deleteButton") })
        ] }) })
      ] }),
      /* @__PURE__ */ i.jsxs($e.Item, { id: "settings-fonts", className: "settings-section", value: "settings-fonts", children: [
        /* @__PURE__ */ i.jsx($e.Control, { children: /* @__PURE__ */ i.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ i.jsx("i", { className: "ph ph-text-aa", "aria-hidden": "true" }),
          /* @__PURE__ */ i.jsxs(pe, { gap: 0, children: [
            /* @__PURE__ */ i.jsx(X, { size: "xs", c: "dimmed", children: u("settings.workspace") }),
            /* @__PURE__ */ i.jsx(X, { id: "settings-fonts-heading", fw: 600, children: u("toolbar.fontsButton") })
          ] })
        ] }) }),
        /* @__PURE__ */ i.jsx($e.Panel, { children: /* @__PURE__ */ i.jsxs(pe, { gap: "sm", children: [
          /* @__PURE__ */ i.jsx(X, { className: "hint", size: "sm", c: "dimmed", children: u("fonts.settingsHint") }),
          /* @__PURE__ */ i.jsx(re, { id: "settings-fonts-open", type: "button", variant: "default", leftSection: /* @__PURE__ */ i.jsx("i", { className: "ph ph-arrow-square-out", "aria-hidden": "true" }), children: u("fonts.openTools") })
        ] }) })
      ] }),
      /* @__PURE__ */ i.jsxs($e.Item, { id: "settings-application", className: "settings-section", value: "settings-application", children: [
        /* @__PURE__ */ i.jsx($e.Control, { children: /* @__PURE__ */ i.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ i.jsx("i", { className: "ph ph-gear-six", "aria-hidden": "true" }),
          /* @__PURE__ */ i.jsxs(pe, { gap: 0, children: [
            /* @__PURE__ */ i.jsx(X, { size: "xs", c: "dimmed", children: u("settings.application") }),
            /* @__PURE__ */ i.jsx(X, { id: "settings-application-heading", fw: 600, children: u("settings.updatesControl") })
          ] })
        ] }) }),
        /* @__PURE__ */ i.jsx($e.Panel, { children: /* @__PURE__ */ i.jsxs(pe, { gap: "sm", children: [
          /* @__PURE__ */ i.jsx(xo, { id: "setting-language", ref: g, label: /* @__PURE__ */ i.jsx("span", { "data-i18n": "settings.languageLabel", children: u("settings.languageLabel") }), defaultValue: "en", data: [
            { value: "en", label: u("settings.languageEnglish") },
            { value: "fr", label: u("settings.languageFrench") },
            { value: "de", label: u("settings.languageGerman") }
          ] }),
          /* @__PURE__ */ i.jsx(
            Qt.Wrapper,
            {
              id: "setting-appearance-wrapper",
              label: u("settings.appearance"),
              labelElement: "div",
              labelProps: { id: "setting-appearance-label" },
              children: /* @__PURE__ */ i.jsx(
                jo,
                {
                  id: "setting-appearance",
                  name: "setting-appearance",
                  "aria-labelledby": "setting-appearance-label",
                  fullWidth: !0,
                  value: l === "auto" ? "system" : l,
                  onChange: (j) => {
                    j === "system" ? c("auto") : (j === "light" || j === "dark") && c(j);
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
            /* @__PURE__ */ i.jsxs(X, { size: "sm", children: [
              /* @__PURE__ */ i.jsx("span", { "data-i18n": "settings.version", children: u("settings.version") }),
              " ",
              /* @__PURE__ */ i.jsx("code", { id: "setting-version" })
            ] }),
            /* @__PURE__ */ i.jsxs(X, { size: "sm", children: [
              /* @__PURE__ */ i.jsx("span", { "data-i18n": "settings.executable", children: u("settings.executable") }),
              " ",
              /* @__PURE__ */ i.jsx("code", { id: "setting-executable", style: { wordBreak: "break-all" } })
            ] })
          ] }),
          /* @__PURE__ */ i.jsx(re, { id: "shutdown", type: "button", color: "red", variant: "light", hidden: !0, leftSection: /* @__PURE__ */ i.jsx("i", { className: "ph ph-power", "aria-hidden": "true" }), children: u("app.stop") })
        ] }) })
      ] }),
      /* @__PURE__ */ i.jsxs($e.Item, { id: "settings-updates", className: "settings-section", value: "settings-updates", children: [
        /* @__PURE__ */ i.jsx($e.Control, { children: /* @__PURE__ */ i.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ i.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
          /* @__PURE__ */ i.jsx(X, { fw: 600, children: u("updates.title") })
        ] }) }),
        /* @__PURE__ */ i.jsx($e.Panel, { children: /* @__PURE__ */ i.jsxs(pe, { gap: "sm", "aria-busy": a, children: [
          /* @__PURE__ */ i.jsxs(je, { gap: "lg", children: [
            /* @__PURE__ */ i.jsxs(pe, { gap: 0, children: [
              /* @__PURE__ */ i.jsx(X, { size: "xs", c: "dimmed", children: u("updates.installed") }),
              /* @__PURE__ */ i.jsx(X, { fw: 600, id: "update-installed", children: t?.current ?? "—" })
            ] }),
            /* @__PURE__ */ i.jsxs(pe, { gap: 0, children: [
              /* @__PURE__ */ i.jsx(X, { size: "xs", c: "dimmed", children: u("updates.available") }),
              /* @__PURE__ */ i.jsx(X, { fw: 600, id: "update-available", children: t?.latest ?? u("updates.unknown") })
            ] }),
            /* @__PURE__ */ i.jsxs(pe, { gap: 0, children: [
              /* @__PURE__ */ i.jsx(X, { size: "xs", c: "dimmed", children: u("updates.installation") }),
              /* @__PURE__ */ i.jsx(X, { fw: 600, id: "update-owner", children: s ? u(`updates.owner.${s.owner}`) : u("updates.owner.hosted") })
            ] })
          ] }),
          s?.owner === "managed" && /* @__PURE__ */ i.jsx(X, { size: "sm", children: u("updates.managed", { manager: s.manager ?? "" }) }),
          s?.owner === "repair" && /* @__PURE__ */ i.jsx(X, { size: "sm", children: u("updates.repair") }),
          !s && /* @__PURE__ */ i.jsx(X, { size: "sm", children: u("updates.unavailable") }),
          s?.canInstall && t?.newer && /* @__PURE__ */ i.jsx(X, { size: "sm", children: u("updates.explain") }),
          /* @__PURE__ */ i.jsxs(je, { gap: "xs", children: [
            /* @__PURE__ */ i.jsx(
              re,
              {
                id: "update-check-now",
                type: "button",
                variant: "default",
                disabled: !s || a,
                onClick: () => {
                  SC();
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
                  CC();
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
                onClick: Sn.cancel,
                children: u("common.cancel")
              }
            )
          ] }),
          /* @__PURE__ */ i.jsxs(je, { gap: "xs", "aria-live": "polite", hidden: !a && !o && !r, children: [
            a && /* @__PURE__ */ i.jsx(jh, { size: "xs" }),
            /* @__PURE__ */ i.jsx(X, { id: "update-note", size: "sm", role: o ? "alert" : "status", c: o ? "red" : void 0, children: a ? u(`updates.phase.${n}`) : o ? u(o) : r ? u(r) : "" })
          ] }),
          /* @__PURE__ */ i.jsx(
            bn,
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
function PC() {
  const e = EC("settings-dialog-mount"), t = { current: null };
  return Ue("settings", e, /* @__PURE__ */ i.jsx(NC, { controller: t })), {
    open: (n, o) => t.current?.open(n, o),
    close: () => t.current?.close(),
    isOpen: () => t.current?.isOpen() ?? !1
  };
}
const mr = ["margins", "bleed"], ui = [
  "width",
  "height",
  ...mr.flatMap((e) => un.map((t) => `${e}.${t}`))
], Cc = () => ({ texts: {} }), rv = (e, t) => JSON.stringify(e) === JSON.stringify(t);
function Lr(e, t) {
  if (t === "width" || t === "height") return String(e[t]);
  const [n, o] = t.split(".");
  return Ly(e[n])[o];
}
function $r(e, t, n) {
  return e.texts[n]?.text ?? Lr(t, n);
}
function sv(e, t) {
  if (e.bad) return !1;
  const n = e.text.trim();
  return n === t || n !== "" && t !== "" && Number(n) === Number(t);
}
function Kf(e, t, n, o, r) {
  const s = Lr(t, n), a = { text: o, base: e.texts[n]?.base ?? s, ...r ? { bad: r } : {} };
  sv(a, s) ? delete e.texts[n] : e.texts[n] = a;
}
function Ec(e, t, n, o) {
  const r = t.background ?? null;
  rv(o ? null : n, r) ? delete e.background : e.background = { color: n, transparent: o, base: e.background ? e.background.base : r };
}
function av(e, t) {
  for (const n of ui) {
    const o = e.texts[n];
    o && sv(o, Lr(t, n)) && delete e.texts[n];
  }
  e.background && Ec(e, t, e.background.color, e.background.transparent);
}
function Yl(e) {
  return !e.background && e.badColor === void 0 && Object.keys(e.texts).length === 0;
}
function fi(e) {
  return !!(e.texts.width || e.texts.height);
}
function TC(e, t, n) {
  const o = un.map((r) => `${n}.${r}`);
  return {
    changed: o.some((r) => e.texts[r]),
    allEmpty: o.every((r) => !e.texts[r]?.bad && $r(e, t, r).trim() === "")
  };
}
function RC(e, t, n) {
  const o = e.texts[n];
  if (n !== "width" && n !== "height" && !o?.bad && $r(e, t, n).trim() === "") {
    const a = TC(e, t, n.split(".")[0]);
    return a.changed && !a.allEmpty ? "side" : null;
  }
  if (!o) return null;
  const r = o.text.trim(), s = Number(r);
  return n === "width" || n === "height" ? o.bad || r === "" || !Number.isFinite(s) || s <= 0 ? "dimension" : null : o.bad || !Number.isFinite(s) || s < 0 ? "inset" : null;
}
function MC(e, t) {
  const n = ui.filter((o) => {
    const r = e.texts[o];
    return r && r.base !== Lr(t, o);
  });
  return e.background && !rv(e.background.base, t.background ?? null) && n.push("background"), n;
}
function Ca(e, t, n) {
  const o = un.filter((r) => !e.texts[`${n}.${r}`]?.bad).map((r) => $r(e, t, `${n}.${r}`).trim());
  return o.every((r) => r === o[0]);
}
function iv(e, t) {
  const n = (s) => {
    if (!un.some((c) => e.texts[`${s}.${c}`])) return {};
    const a = Object.fromEntries(un.map((c) => [c, $r(e, t, `${s}.${c}`)])), l = $y(a);
    return { [s]: l && { ...t[s], ...l } };
  }, { width: o, height: r } = e.texts;
  return {
    op: "updateCanvas",
    ...o ? { width: Number(o.text) } : {},
    ...r ? { height: Number(r.text) } : {},
    ...fi(e) ? { anchor: e.anchor ?? "top-left" } : {},
    ...e.background ? { background: e.background.transparent ? null : e.background.color } : {},
    ...n("margins"),
    ...n("bleed")
  };
}
function IC(e, t) {
  const n = iv(e, t);
  if (!("margins" in n) && !fi(e)) return null;
  const o = "margins" in n ? n.margins : t.margins;
  if (!o) return null;
  const r = n.width ?? t.width, s = n.height ?? t.height, a = (o.left ?? 0) + (o.right ?? 0), l = (o.top ?? 0) + (o.bottom ?? 0);
  return a >= r ? { axis: "width", total: a, size: r } : l >= s ? { axis: "height", total: l, size: s } : null;
}
function AC(e, t) {
  return structuredClone({ ...e, ...t, texts: { ...e.texts, ...t?.texts } });
}
function LC(e, t) {
  const n = e ? structuredClone(e) : Cc();
  return av(n, t), n;
}
function Gf(e) {
  const t = e && typeof e == "object" ? e.texts : null;
  return typeof t == "object" && t !== null;
}
const Ts = "assemblash-restart-v1";
function $C(e) {
  const t = JSON.stringify(e);
  if (sessionStorage.setItem(Ts, t), sessionStorage.getItem(Ts) !== t) throw new Error("could not save the view");
}
function DC() {
  const e = `${Ts}.probe`;
  try {
    sessionStorage.setItem(e, "1");
    const t = sessionStorage.getItem(e) === "1";
    return sessionStorage.removeItem(e), t;
  } catch {
    return !1;
  }
}
function lv() {
  try {
    sessionStorage.removeItem(Ts);
  } catch {
  }
}
async function OC() {
  try {
    const e = sessionStorage.getItem(Ts);
    if (!e) return null;
    const t = JSON.parse(e);
    if (!t.identity || !Array.isArray(t.tabs) || !Array.isArray(t.runs)) return null;
    const [n, o] = await Promise.all([Xp(), Za()]);
    if (!ov(t.identity, n, o)) return null;
    for (const s of t.tabs)
      if (!Array.isArray(s.selection) || !s.selection.every((a) => typeof a == "string") || typeof s.layerQuery != "string" || !["history", "properties", "activity", "layers"].includes(s.activeDock) || s.pageCanvases !== void 0 && !(Array.isArray(s.pageCanvases) && s.pageCanvases.every(Array.isArray)) || s.pan && (!Number.isFinite(s.pan.x) || !Number.isFinite(s.pan.y)) || s.zoom !== null && !Number.isFinite(s.zoom) || s.template && (!Array.isArray(s.template.batch) || !Array.isArray(s.template.values) || !s.template.values.every((a) => Array.isArray(a) && a.every((l) => typeof l == "string")))) return null;
    let r = !1;
    for (const s of t.tabs) {
      s.canvas && !Gf(s.canvas) && (delete s.canvas, r = !0);
      const a = s.pageCanvases?.filter(([, l]) => Gf(l));
      a && a.length !== s.pageCanvases.length && (s.pageCanvases = a, r = !0);
    }
    return { view: t, rolledBack: n.studio?.restart?.rolledBack ?? !1, canvasDropped: r };
  } catch {
    return null;
  }
}
function zC(e, t) {
  const n = new Set(t), o = e.filter((a) => !n.has(a)), r = e.findIndex((a) => n.has(a)), s = r < 0 ? o.length : e.slice(0, r).filter((a) => !n.has(a)).length;
  return [...o.slice(0, s), ...t, ...o.slice(s)];
}
const Dr = 64;
class FC {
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
    if (this.entries.length >= Dr) throw new RangeError(`at most ${Dr} tabs`);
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
function ru(e) {
  const t = { projects: [], active: null };
  if (!e || typeof e != "object" || Array.isArray(e)) return t;
  const n = e.projects;
  if (!Array.isArray(n)) return t;
  const o = [];
  for (const s of n)
    if (!(typeof s != "string" || s.length === 0 || o.includes(s)) && (o.push(s), o.length === Dr))
      break;
  const r = e.active;
  return {
    projects: o,
    active: typeof r == "string" && o.includes(r) ? r : o[0] ?? null
  };
}
function _C(e, t) {
  const n = t.trim().toLocaleLowerCase();
  return e.filter((o) => !n || o.toLocaleLowerCase().includes(n));
}
function BC(e, t, n = Dr) {
  if (e.length === 0) return { kind: "empty" };
  const o = e.filter((r) => !t.includes(r));
  return t.length + o.length > n ? { kind: "tooMany", count: e.length, max: n } : { kind: "open", pages: [...e], toOpen: o, order: zC(t, e) };
}
const Xl = {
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
function VC({ host: e, controller: t, boundary: n }) {
  const [o, r] = m.useState({
    projects: [],
    query: "",
    currentProject: null,
    unreadable: []
  }), [s, a] = m.useState(""), l = m.useRef(""), [c, d] = m.useState(u("projects.searchPlaceholder")), [f, p] = m.useState(!1), [h, v] = m.useState(-1), [g, y] = m.useState(t.pageSets), w = Ae(), x = m.useRef(null), C = m.useRef(!1), j = m.useRef(void 0), k = m.useRef(o);
  k.current = o, m.useEffect(() => (t.setProjects = (E) => {
    if (k.current = E, r(E), v(-1), !E.query) {
      const I = E.currentProject ? E.projects.find((P) => P.id === E.currentProject) : void 0;
      d(I?.name ?? I?.id ?? (E.projects.length ? u("projects.searchPlaceholder") : u("projects.none")));
    }
  }, t.setCurrentProject = (E) => {
    const I = k.current, P = { ...I, currentProject: E };
    k.current = P, r(P);
    const F = E ? I.projects.find((H) => H.id === E) : void 0;
    d(F?.name ?? F?.id ?? (I.projects.length ? u("projects.searchPlaceholder") : u("projects.none")));
  }, t.setPageSets = (E) => y(E), y(t.pageSets), t.focus = () => x.current?.focus(), t.setOpen = (E) => {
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
    e.openChanged?.(f), f && C.current && x.current?.focus(), C.current = !1;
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
  function N(E) {
    p(E), E || v(-1);
  }
  function L(E) {
    const I = { ...k.current, currentProject: E.id };
    k.current = I, r(I), d(E.name ?? E.id), l.current = "", a(""), x.current && (x.current.value = ""), x.current?.blur(), N(!1), e.openProject(E.id);
  }
  function O(E) {
    l.current = E, a(E), window.clearTimeout(j.current), j.current = window.setTimeout(() => e.search(E.trim()), 150);
  }
  function T(E) {
    l.current = "", a(""), x.current && (x.current.value = ""), x.current?.blur(), N(!1), e.openPageSet(E);
  }
  const $ = _C(g, s), R = o.projects.length + $.length, B = (E) => E < o.projects.length ? `project-option-${E}` : `page-set-option-${E - o.projects.length}`;
  function z(E) {
    if (f || N(!0), R === 0) return;
    const I = E > 0 ? 0 : R - 1, P = h < 0 ? I : Math.max(0, Math.min(R - 1, h + E));
    v(P), window.requestAnimationFrame(() => {
      document.getElementById(B(P))?.scrollIntoView({ block: "nearest" });
    });
  }
  const _ = s.trim().toLocaleLowerCase(), D = o.unreadable.filter((E) => !_ || E.id.toLocaleLowerCase().includes(_)), V = o.projects.length === 0 && $.length === 0 && D.length === 0 ? o.query ? u("projects.noMatching") : u("projects.none") : "", M = f && h >= 0 && h < R ? B(h) : void 0;
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx("i", { className: "ph ph-magnifying-glass", "aria-hidden": "true" }),
    /* @__PURE__ */ i.jsx(
      Ze,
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
        "aria-expanded": f,
        "aria-autocomplete": "list",
        "aria-activedescendant": M,
        role: "combobox",
        onChange: (E) => O(E.currentTarget.value),
        onFocus: () => N(!0),
        onKeyDown: (E) => {
          if (E.key === "ArrowDown" || E.key === "ArrowUp") {
            E.preventDefault(), z(E.key === "ArrowDown" ? 1 : -1);
            return;
          }
          if (E.key === "Escape") {
            N(!1);
            return;
          }
          if (E.key !== "Enter") return;
          const I = x.current?.value ?? l.current;
          I !== l.current && (l.current = I, a(I));
          const P = h >= o.projects.length ? $[h - o.projects.length] : void 0;
          if (P) {
            E.preventDefault(), T(P);
            return;
          }
          const F = o.projects[h], H = I.trim().toLocaleLowerCase(), U = o.projects.find(
            (J) => J.id.toLocaleLowerCase() === H || (J.name ?? J.id).toLocaleLowerCase() === H
          ) ?? F;
          U && (E.preventDefault(), L(U));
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
          const E = !f;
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
        "aria-label": u("projects.optionsLabel"),
        hidden: !f,
        children: [
          f && o.projects.map((E, I) => /* @__PURE__ */ i.jsxs(
            re,
            {
              id: `project-option-${I}`,
              className: `project-option${I === h ? " active" : ""}`,
              styles: Xl,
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
          f && D.map((E) => /* @__PURE__ */ i.jsxs(
            re,
            {
              className: "project-option project-option-unreadable",
              styles: Xl,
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
                /* @__PURE__ */ i.jsx("span", { className: "project-option-count", children: u("projects.unreadable") })
              ]
            },
            `unreadable:${E.id}`
          )),
          f && $.length > 0 ? /* @__PURE__ */ i.jsx("p", { className: "project-options-heading", role: "presentation", children: u("pageSets.heading") }) : null,
          f && $.map((E, I) => /* @__PURE__ */ i.jsxs(
            re,
            {
              id: `page-set-option-${I}`,
              className: `project-option page-set-option${o.projects.length + I === h ? " active" : ""}`,
              styles: Xl,
              type: "button",
              variant: "subtle",
              title: u("pageSets.openLabel", { set: E }),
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
                /* @__PURE__ */ i.jsx("span", { className: "project-option-count", children: u("pageSets.option") })
              ]
            },
            `set:${E}`
          )),
          f && V ? /* @__PURE__ */ i.jsx("p", { className: "project-options-empty", children: V }) : null
        ]
      }
    )
  ] });
}
function HC(e, t) {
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
  }, o = Ue(
    "project-picker",
    t,
    /* @__PURE__ */ i.jsx(
      VC,
      {
        host: e,
        controller: n,
        boundary: t.closest(".project-control") ?? t
      }
    )
  );
  function r(s, a, l, c = []) {
    n.setProjects({ projects: s, query: a, currentProject: l, unreadable: c });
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
function UC(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Yf(e) {
  return e.kind ?? "text";
}
const qC = 384;
function WC({ host: e, projectController: t }) {
  const [n, o] = m.useState([]), [r, s] = m.useState(() => /* @__PURE__ */ new Map()), [a, l] = m.useState([]), [c, d] = m.useState(""), [f, p] = m.useState([]), [h, v] = m.useState(!1), [g, y] = m.useState(!1);
  Ae();
  const [w, x] = m.useState(null), C = m.useRef([]), j = m.useRef(h);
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
      p(E.variants.map((F, H) => ({ variant: F, url: I[H] ?? "" })));
      return;
    }
    const P = await Promise.all(E.variants.map(async (F) => {
      const H = URL.createObjectURL(await ei(Qa(M, F.name), F));
      return C.current.push(H), { variant: F, url: H };
    }));
    p(P);
  }
  async function R(M) {
    await e.guard(u("templates.downloadButton"), async (E) => {
      const I = URL.createObjectURL(await ei(Qa(E, M.name), M)), P = document.createElement("a");
      P.href = I, P.download = `${M.name}.png`, P.click(), setTimeout(() => URL.revokeObjectURL(I), 1e3);
    });
  }
  async function B(M, E) {
    await e.guard(M, async (I) => {
      const P = await Oy(I, E, 1, qC);
      await $(I, P), e.say(Ke("templates.renderedCount", P.variants.length, {
        what: M,
        version: ve(P.templateVersion)
      }));
    });
  }
  async function z(M = null) {
    const E = e.project();
    if (s(/* @__PURE__ */ new Map()), l([]), d(""), L(), p([]), !E) {
      o([]), j.current = !1, v(!1);
      return;
    }
    const I = await Dy(E), P = I.isTemplate ? I.slots : [];
    o(P), j.current = P.length > 0, v(P.length > 0);
    const F = /* @__PURE__ */ new Map();
    for (const H of P)
      Yf(H) === "color" && F.set(H.name, "#000000");
    if (M) {
      for (const [H, A] of M.values)
        P.some((U) => U.name === H) && F.set(H, A);
      l([...M.batch]), d(M.variantName);
    }
    s(F);
  }
  m.useLayoutEffect(() => {
    t.current = {
      projectChanged: z,
      draft: () => ({ values: new Map(r), batch: [...a], variantName: c }),
      setOpen: y,
      isVisible: () => j.current
    };
  }), m.useEffect(() => () => {
    t.current = null, L();
  }, [t]);
  async function _(M) {
    const E = M.currentTarget.files?.[0];
    M.currentTarget.value = "", E && await e.guard(u("templates.loadValues"), async (I) => {
      if (E.name.toLowerCase().endsWith(".csv")) {
        const H = await zy(I, await E.text());
        l(H), e.say(Ke("templates.loadedVariants", H.length, { file: E.name }));
        return;
      }
      const P = JSON.parse(await E.text());
      if (!Array.isArray(P)) throw new Error(u("templates.expectedArray"));
      const F = [];
      for (const H of P) {
        const A = H;
        if (typeof A.name != "string") throw new Error(u("templates.missingName"));
        const U = {};
        for (const [J, te] of Object.entries(A.values ?? {})) U[J] = String(te);
        F.push({ name: A.name, values: U });
      }
      l(F), e.say(Ke("templates.loadedVariants", F.length, { file: E.name }));
    });
  }
  async function D(M) {
    const E = M.currentTarget.files?.[0];
    M.currentTarget.value = "";
    const I = w;
    x(null), !(!E || !I) && await e.guard(u("templates.importImage"), async (P) => {
      const F = await id(P, null, E);
      T(I, F.asset.id), await e.refresh(), s((H) => new Map(H)), e.say(u("templates.importedImage", { file: E.name, slot: I }));
    });
  }
  const V = e.document()?.assets ?? [];
  return /* @__PURE__ */ i.jsxs(pe, { component: "section", id: "templates", className: g ? "templates open" : "templates", hidden: !h, gap: "md", "aria-label": u("templates.drawerLabel"), children: [
    /* @__PURE__ */ i.jsxs(je, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsx(X, { size: "xs", c: "dimmed", children: u("templates.workspace") }),
        /* @__PURE__ */ i.jsx(X, { component: "h2", fw: 700, children: u("templates.buildVariants") })
      ] }),
      /* @__PURE__ */ i.jsx(re, { id: "templates-close", type: "button", variant: "subtle", title: u("templates.close"), "aria-label": u("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 18rem), 1fr))", gap: "var(--mantine-spacing-md)" }, children: [
      /* @__PURE__ */ i.jsxs(pe, { gap: "sm", children: [
        /* @__PURE__ */ i.jsx(X, { component: "h3", fw: 600, children: u("templates.fillSlots") }),
        /* @__PURE__ */ i.jsx(pe, { id: "slot-form", gap: "sm", children: n.map((M) => {
          const E = Yf(M), I = r.get(M.name) ?? (E === "color" ? "#000000" : "");
          return /* @__PURE__ */ i.jsxs(pe, { gap: 4, "data-slot": M.name, children: [
            E === "image" ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
              /* @__PURE__ */ i.jsx(jr, { label: `${M.name}${M.required ? " *" : ""}`, title: M.description ?? void 0, "data-slot": M.name, value: r.get(M.name) ?? "", onChange: (P) => T(M.name, P ?? ""), data: [{ value: "", label: u(V.length ? "templates.leaveAsIs" : "templates.noImages") }, ...V.map((P) => ({ value: P.id, label: P.path }))] }),
              /* @__PURE__ */ i.jsx(re, { type: "button", size: "xs", variant: "default", onClick: () => {
                x(M.name), k.current?.click();
              }, children: u("templates.importButton") })
            ] }) : E === "color" ? /* @__PURE__ */ i.jsx(Ze, { type: "color", label: `${M.name}${M.required ? " *" : ""}`, title: M.description ?? void 0, "data-slot": M.name, value: I, onChange: (P) => T(M.name, P.currentTarget.value) }) : /* @__PURE__ */ i.jsx(Ze, { label: `${M.name}${M.required ? " *" : ""}`, title: M.description ?? void 0, "data-slot": M.name, value: I, onChange: (P) => T(M.name, P.currentTarget.value) }),
            M.description && /* @__PURE__ */ i.jsx(X, { size: "xs", c: "dimmed", children: M.description })
          ] }, M.name);
        }) }),
        /* @__PURE__ */ i.jsx("input", { ref: k, id: "slot-image-file", type: "file", accept: "image/*,.svg", hidden: !0, onChange: (M) => {
          D(M);
        } }),
        /* @__PURE__ */ i.jsxs(je, { align: "end", wrap: "wrap", children: [
          /* @__PURE__ */ i.jsx(re, { id: "preview-variant", type: "button", onClick: () => {
            B(u("templates.preview"), [{ name: "preview", values: O() }]);
          }, children: u("templates.preview") }),
          /* @__PURE__ */ i.jsx(Ze, { id: "variant-name", label: u("templates.variantName"), value: c, onChange: (M) => d(M.currentTarget.value) }),
          /* @__PURE__ */ i.jsx(re, { id: "add-variant", type: "button", variant: "default", onClick: () => {
            const M = c.trim();
            if (!M) {
              e.say(u("templates.variantNameRequired"), "error");
              return;
            }
            l((E) => [...E, { name: M, values: O() }]), d(""), e.say(u("templates.addedToBatch", { name: M }));
          }, children: u("templates.addToBatch") })
        ] })
      ] }),
      /* @__PURE__ */ i.jsxs(pe, { gap: "sm", children: [
        /* @__PURE__ */ i.jsx(X, { component: "h3", fw: 600, children: u("templates.batch") }),
        /* @__PURE__ */ i.jsx(pe, { component: "ol", id: "variant-rows", gap: "xs", m: 0, p: 0, children: a.map((M, E) => /* @__PURE__ */ i.jsx(Xt, { component: "li", withBorder: !0, p: "xs", children: /* @__PURE__ */ i.jsxs(je, { justify: "space-between", align: "flex-start", wrap: "nowrap", children: [
          /* @__PURE__ */ i.jsxs(pe, { gap: 2, style: { minWidth: 0 }, children: [
            /* @__PURE__ */ i.jsx(X, { fw: 600, children: M.name }),
            /* @__PURE__ */ i.jsx(X, { size: "xs", c: "dimmed", children: Object.entries(M.values).map(([I, P]) => `${I}=${P}`).join("  ") })
          ] }),
          /* @__PURE__ */ i.jsx(re, { type: "button", size: "xs", variant: "subtle", onClick: () => l((I) => I.filter((P, F) => F !== E)), children: u("templates.removeButton") })
        ] }) }, `${E}-${M.name}`)) }),
        /* @__PURE__ */ i.jsx("input", { ref: N, id: "values-file", type: "file", accept: "application/json,.json,text/csv,.csv", hidden: !0, onChange: (M) => {
          _(M);
        } }),
        /* @__PURE__ */ i.jsxs(je, { wrap: "wrap", children: [
          /* @__PURE__ */ i.jsx(re, { id: "load-values", type: "button", variant: "default", onClick: () => N.current?.click(), children: u("templates.loadJson") }),
          /* @__PURE__ */ i.jsx(re, { id: "render-batch", type: "button", disabled: !a.length, onClick: () => {
            B(u("templates.renderBatch"), a);
          }, children: a.length ? Ke("templates.renderVariants", a.length) : u("templates.renderBatch") }),
          /* @__PURE__ */ i.jsx(re, { id: "clear-batch", type: "button", variant: "default", disabled: !a.length, onClick: () => l([]), children: u("templates.clear") })
        ] })
      ] }),
      /* @__PURE__ */ i.jsxs(pe, { gap: "sm", children: [
        /* @__PURE__ */ i.jsx(X, { component: "h3", fw: 600, children: u("templates.renderedVariants") }),
        /* @__PURE__ */ i.jsx("div", { id: "gallery", style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(12rem, 1fr))", gap: "var(--mantine-spacing-sm)" }, children: f.map(({ variant: M, url: E }) => /* @__PURE__ */ i.jsxs(Xt, { component: "figure", withBorder: !0, p: "sm", m: 0, children: [
          /* @__PURE__ */ i.jsx("img", { src: E, alt: u("templates.variantAlt", { name: M.name }), decoding: "async", style: { display: "block", width: "100%", height: "auto" } }),
          /* @__PURE__ */ i.jsxs(pe, { component: "figcaption", gap: 4, mt: "sm", children: [
            /* @__PURE__ */ i.jsx(X, { component: "strong", children: M.name }),
            /* @__PURE__ */ i.jsx(X, { size: "xs", children: u("templates.bytesSize", { width: ve(M.width), height: ve(M.height), bytes: ve(M.bytes) }) }),
            /* @__PURE__ */ i.jsx(X, { component: "code", size: "xs", title: M.hash, children: M.hash.replace(/^sha256:/, "").slice(0, 12) }),
            /* @__PURE__ */ i.jsx(re, { type: "button", variant: "default", size: "xs", onClick: () => {
              R(M);
            }, children: u("templates.downloadButton") })
          ] })
        ] }, `${M.name}-${M.hash}`)) })
      ] })
    ] })
  ] });
}
function KC(e) {
  const t = UC("templates-mantine-mount"), n = { current: null };
  return Ue("templates", t, /* @__PURE__ */ i.jsx(WC, { host: e, projectController: n })), {
    projectChanged: async (o) => {
      await n.current?.projectChanged(o);
    },
    draft: () => n.current?.draft() ?? { values: /* @__PURE__ */ new Map(), batch: [], variantName: "" },
    setOpen: (o) => n.current?.setOpen(o),
    isVisible: () => n.current?.isVisible() ?? !1
  };
}
function Xf(e, t) {
  return !!(e?.group && t?.group && e.group.set === t.group.set);
}
const Jl = "application/x-assemblash-tab";
function GC({ images: e, id: t, revision: n }) {
  const o = m.useRef(null);
  return m.useEffect(() => {
    if (n !== null && o.current)
      return e.watch(o.current, t, `${Fy(t)}?view=tab`);
  }, [e, t, n]), /* @__PURE__ */ i.jsx("span", { className: "project-tab-thumb", "aria-hidden": "true", children: /* @__PURE__ */ i.jsx("img", { ref: o, alt: "", "data-tab-thumbnail": t, draggable: !1 }) });
}
function YC({ host: e, bind: t }) {
  Ae();
  const [n, o] = m.useState([]), [r, s] = m.useState(null), a = m.useRef(null), l = m.useRef(null);
  m.useEffect(() => {
    t(o);
  }, [t]), m.useEffect(() => {
    const g = a.current;
    g && (a.current = null, l.current?.querySelector(`[data-tab-id="${CSS.escape(g)}"]`)?.focus());
  }, [n]);
  const c = n.find((g) => g.active)?.id ?? null;
  if (m.useEffect(() => {
    c !== null && l.current?.querySelector(`[data-tab-id="${CSS.escape(c)}"]`)?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [c, n.length]), n.length === 0) return null;
  const d = n.some((g) => g.active), f = (g) => {
    const y = n[(g + n.length) % n.length];
    y && l.current?.querySelector(`[data-tab-id="${CSS.escape(y.id)}"]`)?.focus();
  }, p = (g, y, w) => {
    const x = g.key === "ArrowLeft" ? -1 : g.key === "ArrowRight" ? 1 : 0;
    if ((x !== 0 || ["Home", "End", "Delete"].includes(g.key)) && g.stopPropagation(), x !== 0 && g.altKey && g.shiftKey) {
      g.preventDefault(), a.current = w.id, e.move(w.id, y + x);
      return;
    }
    x !== 0 ? (g.preventDefault(), f(y + x)) : g.key === "Home" || g.key === "End" ? (g.preventDefault(), f(g.key === "Home" ? 0 : n.length - 1)) : g.key === "Delete" && (g.preventDefault(), e.close(w.id));
  }, h = (g, y) => {
    g.button === 1 && (g.preventDefault(), e.close(y));
  }, v = (g, y) => {
    const w = g.currentTarget.getBoundingClientRect();
    return g.clientX > w.left + w.width / 2 ? y + 1 : y;
  };
  return /* @__PURE__ */ i.jsx(
    "div",
    {
      ref: l,
      className: "project-tabs",
      role: "tablist",
      "aria-label": u("tabs.label"),
      title: u("tabs.reorderHint"),
      onDragLeave: (g) => {
        g.currentTarget.contains(g.relatedTarget) || s(null);
      },
      children: n.map((g, y) => {
        const w = g.group, x = !!w && !Xf(n[y - 1], g), C = !!w && !Xf(g, n[y + 1]), j = w ? u("tabs.page", { page: w.page, count: w.count, set: w.set }) : "", k = [g.name, j, g.changed ? u("tabs.changed") : ""].filter(Boolean).join(" — ");
        return /* @__PURE__ */ i.jsxs(
          "div",
          {
            className: "project-tab",
            "data-active": g.active || void 0,
            "data-changed": g.changed || void 0,
            "data-page-set": w?.set,
            "data-page-number": w?.page,
            "data-group-start": x || void 0,
            "data-group-end": C || void 0,
            "data-drop": r === y ? "before" : r === y + 1 && y === n.length - 1 ? "after" : void 0,
            draggable: !0,
            onDragStart: (N) => {
              N.dataTransfer.setData(Jl, g.id), N.dataTransfer.effectAllowed = "move";
            },
            onDragOver: (N) => {
              N.dataTransfer.types.includes(Jl) && (N.preventDefault(), N.dataTransfer.dropEffect = "move", s(v(N, y)));
            },
            onDrop: (N) => {
              const L = N.dataTransfer.getData(Jl);
              if (s(null), !L) return;
              N.preventDefault();
              const O = n.findIndex(($) => $.id === L);
              let T = v(N, y);
              O >= 0 && O < T && (T -= 1), e.move(L, T);
            },
            onDragEnd: () => s(null),
            children: [
              x && w ? /* @__PURE__ */ i.jsxs("span", { className: "project-tab-group-label", "data-group-label": w.set, title: u("tabs.groupLabel", { set: w.set }), children: [
                /* @__PURE__ */ i.jsx("i", { className: "ph ph-files", "aria-hidden": "true" }),
                w.set
              ] }) : null,
              /* @__PURE__ */ i.jsxs(
                En,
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
                    w && /* @__PURE__ */ i.jsx("span", { className: "project-tab-page", "data-tab-page": w.page, "aria-hidden": "true", children: w.page }),
                    /* @__PURE__ */ i.jsx(GC, { id: g.id, revision: g.revision, images: e.images }),
                    /* @__PURE__ */ i.jsx("span", { className: "project-tab-name", children: g.name }),
                    j ? /* @__PURE__ */ i.jsx("span", { className: "sr-only", children: `, ${j}` }) : null,
                    g.changed ? /* @__PURE__ */ i.jsx("span", { className: "project-tab-marker", "data-tab-marker": g.id, role: "img", "aria-label": u("tabs.changed") }) : null
                  ]
                }
              ),
              /* @__PURE__ */ i.jsx(
                Oi,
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
function XC(e, t) {
  let n = [], o = null;
  const r = (s) => {
    o = s, s(n);
  };
  return Ue("project-tabs", t, /* @__PURE__ */ i.jsx(YC, { host: e, bind: r })), {
    setTabs(s) {
      n = s, o?.(s);
    }
  };
}
const JC = 3;
class ZC {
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
    const s = { signal: this.listeners.signal }, a = (l) => (c) => {
      c.pointerId === this.pointerId && l(c);
    };
    window.addEventListener("pointermove", a((l) => this.place(l.clientX, l.clientY, !0)), s), window.addEventListener("pointerup", a((l) => this.release(l)), s), window.addEventListener("pointercancel", a(() => this.cancel()), s), window.addEventListener("lostpointercapture", a(() => this.cancel()), { ...s, capture: !0 }), window.addEventListener("blur", () => this.cancel(), s), this.stage.capture(t.pointerId, !0);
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
    if (!r.moved && Math.hypot(t - this.start.x, n - this.start.y) <= JC) return;
    const s = this.stage.page(r.axis);
    if (!s) return this.cancel();
    r.moved = !0, r.pointer = { x: t, y: n }, r.position = this.stage.overRuler(r.axis, t, n) ? null : _y(r.axis === "vertical" ? t : n, s.from, s.scale, s.size), o && (this.saidRemoval = r.position === null, this.stage.draw(r));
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
let cv = null;
const Nc = /* @__PURE__ */ new Set();
function Jf(e) {
  cv = e;
  for (const t of Nc) t();
}
function QC(e) {
  return Nc.add(e), () => {
    Nc.delete(e);
  };
}
function dv(e) {
  switch (e.fault) {
    case "duplicate":
      return u("guides.duplicate");
    case "outside":
      return u("guides.outside", { size: ve(e.size) });
    case "tooMany":
      return u("guides.tooMany", { limit: ve(By) });
    case "gone":
      return u("guides.gone");
    case "unreadable":
      return u("guides.unreadable");
  }
}
const Zl = (e) => u(e === "vertical" ? "guides.vertical" : "guides.horizontal");
function e1({ guide: e, outside: t, name: n, edit: o, refused: r, after: s }) {
  const a = hw(e.position), [l, c] = m.useState(a), [d, f] = m.useState(null), p = m.useRef(!1), h = (g, y) => {
    if (p.current) return;
    if (g === a) return f(null);
    const w = Sh(g);
    if (w === e.position)
      return c(a), f(null);
    const x = w === null ? u("guides.notANumber") : o({ kind: "move", guide: e, position: w });
    if (x || w === null) {
      if (y) return f(x);
      c(a), f(null), x && r(x);
      return;
    }
    p.current = !0, y && s({ ...e, position: w });
  }, v = u("guides.position", { axis: Zl(e.axis) });
  return /* @__PURE__ */ i.jsxs(je, { gap: "xs", wrap: "nowrap", align: "flex-start", className: "guide-row", "data-guide": n, "data-axis": e.axis, children: [
    /* @__PURE__ */ i.jsx(X, { component: "span", size: "xs", className: "guide-axis", children: Zl(e.axis) }),
    /* @__PURE__ */ i.jsx(
      Ze,
      {
        size: "xs",
        className: "guide-position",
        inputMode: "decimal",
        autoComplete: "off",
        value: l,
        "data-untouched": l === a ? "" : void 0,
        "aria-label": v,
        error: d,
        description: t ? u("guides.outsidePage") : void 0,
        onChange: (g) => {
          c(g.currentTarget.value), f(null);
        },
        onBlur: (g) => h(g.currentTarget.value, !1),
        onKeyDown: (g) => {
          g.key === "Enter" ? (g.preventDefault(), h(g.currentTarget.value, !0)) : g.key === "Escape" && (g.preventDefault(), g.stopPropagation(), c(a), f(null));
        }
      }
    ),
    /* @__PURE__ */ i.jsx(
      mn,
      {
        type: "button",
        size: 30,
        variant: "subtle",
        color: "gray",
        className: "guide-remove",
        title: u("guides.remove"),
        "aria-label": u("guides.removeOne", { axis: Zl(e.axis), position: ve(e.position) }),
        onClick: () => {
          p.current = !0;
          const g = o({ kind: "remove", guide: e });
          g ? (p.current = !1, f(g)) : s(null);
        },
        children: /* @__PURE__ */ i.jsx("i", { className: "ph ph-trash", "aria-hidden": "true" })
      }
    )
  ] });
}
function t1({ edit: e }) {
  const [t, n] = m.useState("vertical"), [o, r] = m.useState(""), [s, a] = m.useState(null);
  return /* @__PURE__ */ i.jsxs("form", { className: "guide-add", onSubmit: (l) => {
    l.preventDefault();
    const c = Sh(o), d = c === null ? u("guides.notANumber") : e({ kind: "add", axis: t, position: c });
    a(d), d || r("");
  }, children: [
    /* @__PURE__ */ i.jsx(
      jo,
      {
        id: "guide-axis",
        size: "xs",
        fullWidth: !0,
        value: t,
        "aria-label": u("guides.direction"),
        onChange: (l) => {
          n(l === "horizontal" ? "horizontal" : "vertical"), a(null);
        },
        data: [{ value: "vertical", label: u("guides.vertical") }, { value: "horizontal", label: u("guides.horizontal") }]
      }
    ),
    /* @__PURE__ */ i.jsx(
      Ze,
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
        onChange: (l) => {
          r(l.currentTarget.value), a(null);
        }
      }
    ),
    /* @__PURE__ */ i.jsx(re, { id: "guide-add", type: "submit", size: "xs", variant: "default", fullWidth: !0, children: u("guides.add") })
  ] });
}
function n1({ edit: e, refused: t }) {
  Ae();
  const n = m.useSyncExternalStore(QC, () => cv), { rulers: o } = m.useSyncExternalStore(Jp, Xo), r = m.useRef(null), s = m.useRef(null);
  if (m.useEffect(() => {
    const p = s.current;
    if (!p || !r.current) return;
    s.current = null;
    const h = [...r.current.querySelectorAll(".guide-row")];
    (("row" in p ? h.find((y) => y.dataset.guide === p.row) : h[Math.min(p.index, h.length - 1)])?.querySelector("row" in p ? "input" : ".guide-remove") ?? r.current.querySelector("#guide-new-position"))?.focus();
  }), !n) return null;
  const { canvas: a } = n, l = ld(a), c = /* @__PURE__ */ new Map(), d = [...l].sort((p, h) => p.axis === h.axis ? p.position - h.position : p.axis === "vertical" ? -1 : 1).map((p) => {
    const h = `${p.axis}:${p.position}`, v = c.get(h) ?? 0;
    return c.set(h, v + 1), { guide: p, name: `${h}:${v}` };
  }), f = Vy(a);
  return /* @__PURE__ */ i.jsxs(pe, { ref: r, gap: "xs", id: "guides-panel", children: [
    /* @__PURE__ */ i.jsx(X, { size: "xs", c: "dimmed", children: u("guides.hint") }),
    !o && /* @__PURE__ */ i.jsx(
      re,
      {
        id: "guides-show-rulers",
        type: "button",
        size: "xs",
        variant: "subtle",
        leftSection: /* @__PURE__ */ i.jsx("i", { className: "ph ph-ruler", "aria-hidden": "true" }),
        onClick: () => Mi("rulers"),
        children: u("view.rulers")
      }
    ),
    f ? /* @__PURE__ */ i.jsx(X, { size: "xs", role: "status", children: u("guides.unreadable") }) : /* @__PURE__ */ i.jsx(t1, { edit: e }, bo()),
    d.length > 0 && /* @__PURE__ */ i.jsx("div", { role: "group", "aria-label": u("guides.section"), className: "guide-list", children: d.map(({ guide: p, name: h }, v) => /* @__PURE__ */ i.jsx(
      e1,
      {
        name: h,
        guide: p,
        outside: !cd(a, p),
        edit: e,
        refused: t,
        after: (g) => {
          s.current = g ? { row: `${g.axis}:${g.position}:0` } : { index: v };
        }
      },
      `${bo()}:${h}`
    )) }),
    (d.length > 0 || f) && /* @__PURE__ */ i.jsx(
      re,
      {
        id: "guides-clear",
        type: "button",
        size: "xs",
        variant: "subtle",
        onClick: () => {
          e({ kind: "clear", guides: l }), s.current = { index: 0 };
        },
        children: u("guides.clear")
      }
    )
  ] }, n.page);
}
function o1(e, t, n) {
  return Ue("guide-panel", e, /* @__PURE__ */ i.jsx(n1, { edit: t, refused: n }));
}
const Zf = 6, r1 = 3, Nn = 1e-6, gs = { guide: 0, margin: 1, page: 2, layer: 3 };
function uv(e, t, n, o, r) {
  for (const s of e) {
    if (s.visible === !1 || t.has(s.id)) continue;
    const { transform: a } = s, l = a.rotation ?? 0;
    r.push(nu({ x: a.x + n, y: a.y + o, width: a.width, height: a.height, rotation: l })), s.type === "group" && l === 0 && !a.flipHorizontal && !a.flipVertical && uv(s.children ?? [], t, n + a.x, o + a.y, r);
  }
  return r;
}
function Qf(e) {
  const t = [];
  for (const n of e.filter(({ at: o }) => Number.isFinite(o)).sort((o, r) => o.at - r.at || o.rank - r.rank)) {
    const o = t[t.length - 1];
    !o || n.at - o.at > Nn ? t.push(n) : n.rank < o.rank && (t[t.length - 1] = n);
  }
  return t;
}
function ep(e, t) {
  const n = t.map(({ start: a }) => a), o = t.map(({ start: a, size: l }) => a + l), r = (a) => ({ at: a, rank: gs.layer }), s = (a) => a.filter(Number.isFinite).sort((l, c) => l - c);
  return {
    edges: Qf([...e, ...n.map(r), ...o.map(r)]),
    centres: Qf([...e, ...t.map(({ start: a, size: l }) => r(a + l / 2))]),
    starts: s(n),
    ends: s(o)
  };
}
function fv({ canvas: e, layers: t, moving: n, guides: o, margins: r, view: s }) {
  const { width: a, height: l } = e, c = (x) => [0, x / 2, x].map((C) => ({ at: C, rank: gs.page })), d = c(a), f = c(l);
  if (o)
    for (const x of ld(e))
      cd(e, x) && (x.axis === "vertical" ? d : f).push({ at: x.position, rank: gs.guide });
  const p = r ? Hy(e) : null;
  if (p) {
    for (const x of [p.left, a - p.right]) d.push({ at: x, rank: gs.margin });
    for (const x of [p.top, l - p.bottom]) f.push({ at: x, rank: gs.margin });
  }
  const h = Math.max(0, s?.x ?? 0), v = Math.min(a, s ? s.x + s.width : a), g = Math.max(0, s?.y ?? 0), y = Math.min(l, s ? s.y + s.height : l), w = uv(t, n, 0, 0, []).filter((x) => !s || x.x < v && x.x + x.width > h && x.y < y && x.y + x.height > g);
  return {
    x: ep(d, w.map((x) => ({ start: x.x, size: x.width }))),
    y: ep(f, w.map((x) => ({ start: x.y, size: x.height })))
  };
}
function pi(e, t, n) {
  let o = 0, r = e.length;
  for (; o < r; ) {
    const s = o + r >> 1;
    n(e[s]) < t ? o = s + 1 : r = s;
  }
  return o;
}
const tp = (e) => e;
function pv(e, t) {
  let n = null;
  for (const [o, { value: r, lines: s }] of e.entries()) {
    const a = pi(s, r, (l) => l.at);
    for (const l of [s[a - 1], s[a]]) {
      if (!l) continue;
      const c = Math.abs(l.at - r);
      c > t || (!n || c < n.distance - Nn || c <= n.distance + Nn && l.rank < n.rank) && (n = { edge: o, at: l.at, distance: c, rank: l.rank });
    }
  }
  return n;
}
function Pc(e, t) {
  const n = e[pi(e, t - Nn, (o) => o.at)];
  return n && n.at <= t + Nn ? n.at : void 0;
}
function s1(e, { axis: t, at: n }) {
  const { edges: o, centres: r } = t === "vertical" ? e.x : e.y;
  return Pc(o, n) !== void 0 || Pc(r, n) !== void 0;
}
function np(e, t, n, o, r) {
  const s = [0, t / 2, t], a = [o.edges, o.centres, o.edges], l = pv(s.map((p, h) => ({ value: e + p + n, lines: a[h] })), r);
  if (l) {
    const p = l.at - (e + s[l.edge]), h = s.flatMap((v, g) => Pc(a[g], e + v + p) ?? []);
    return { delta: p, at: [...new Set(h)] };
  }
  const c = e + n, d = o.ends[pi(o.ends, c + r + Nn, tp) - 1], f = o.starts[pi(o.starts, c + t - r - Nn, tp)];
  if (d !== void 0 && f !== void 0 && f - d >= t) {
    const p = d + (f - d - t) / 2;
    if (Math.abs(p - c) <= r) return { delta: p - e, at: [d, f] };
  }
  return { delta: Math.round(n) + 0, at: [] };
}
const Tc = (e, t) => [
  ...e.map((n) => ({ axis: "vertical", at: n })),
  ...t.map((n) => ({ axis: "horizontal", at: n }))
];
function a1(e, t, n, o, r) {
  if (!o) return { dx: Math.round(t) + 0, dy: Math.round(n) + 0, marks: [] };
  const s = np(e.x, e.width, t, o.x, r), a = np(e.y, e.height, n, o.y, r);
  return { dx: s.delta, dy: a.delta, marks: Tc(s.at, a.at) };
}
function i1(e, t, n, o, { ratio: r, centre: s }, a, l) {
  const c = (h, v, g, y, w) => {
    if (g === 0 || v <= 0) return null;
    const x = g > 0 ? h + v : h, C = g > 0 ? h : h + v, j = pv((s ? [x + y, C - y] : [x + y]).map((L) => ({ value: L, lines: w.edges })), l);
    if (!j) return null;
    const k = j.edge === 0 ? j.at - x : C - j.at, N = 1 + g * k * (s ? 2 : 1) / v;
    return N * v < Math.min(1, v) ? null : { delta: k, at: j.at, distance: j.distance, factor: N };
  }, d = { x: t.includes("e") ? 1 : t.includes("w") ? -1 : 0, y: t.includes("s") ? 1 : t.includes("n") ? -1 : 0 };
  if (r && d.x && d.y && e.width > 0 && e.height > 0) {
    const h = s ? 2 : 1, v = 1 + d.x * n * h / e.width, g = 1 + d.y * o * h / e.height, y = Math.abs(v - 1) >= Math.abs(g - 1) ? v : g, w = (k, N, L) => k * (L - 1) * N / h, x = c(e.x, e.width, d.x, w(d.x, e.width, y), a.x), C = c(e.y, e.height, d.y, w(d.y, e.height, y), a.y), j = x && (!C || x.distance <= C.distance + Nn) ? x : C;
    return j ? {
      dx: w(d.x, e.width, j.factor),
      dy: w(d.y, e.height, j.factor),
      marks: Tc(j === x ? [j.at] : [], j === x ? [] : [j.at])
    } : { dx: n, dy: o, marks: [] };
  }
  const f = c(e.x, e.width, d.x, n, a.x), p = c(e.y, e.height, d.y, o, a.y);
  return { dx: f?.delta ?? n, dy: p?.delta ?? o, marks: Tc(f ? [f.at] : [], p ? [p.at] : []) };
}
function l1(e, t) {
  return t.filter(({ axis: n, at: o }) => {
    const [r, s] = n === "vertical" ? [e.x, e.width] : [e.y, e.height];
    return Math.abs(r - o) <= Nn || Math.abs(r + s - o) <= Nn;
  });
}
const Rc = (e) => e.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase();
function c1(e) {
  return e.map((t) => ({
    item: t,
    text: Rc(t.label),
    extra: Rc(`${t.group} ${t.keywords ?? ""}`)
  }));
}
function op(e, t) {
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
function d1(e, t, n = 60) {
  const o = Rc(t.trim()).split(/\s+/).filter(Boolean);
  if (!o.length) return e.slice(0, n).map((s) => s.item);
  const r = [];
  for (const { item: s, text: a, extra: l } of e) {
    let c = 0;
    for (const d of o)
      if (c += Math.min(op(a, d), 4 + op(l, d)), !Number.isFinite(c)) break;
    Number.isFinite(c) && r.push({ item: s, rank: c });
  }
  return r.sort((s, a) => s.rank - a.rank).slice(0, n).map((s) => s.item);
}
function u1(e) {
  return e === "canvas" ? u("shortcuts.canvasOnly") : e === "tabs" ? u("shortcuts.inTabs") : e === "tree" ? u("shortcuts.inTree") : e === "text" ? u("shortcuts.inText") : "";
}
function f1() {
  return /* @__PURE__ */ i.jsxs(pe, { gap: "sm", id: "shortcut-list", children: [
    Zp.map(({ id: e, label: t, bindings: n }) => /* @__PURE__ */ i.jsxs(je, { gap: "xs", justify: "space-between", className: "shortcut-row", children: [
      /* @__PURE__ */ i.jsx(X, { size: "sm", children: u(t) }),
      /* @__PURE__ */ i.jsx(je, { gap: 4, children: n.map(({ keys: o, scope: r }) => /* @__PURE__ */ i.jsxs("span", { className: "shortcut-binding", children: [
        u1(r),
        " ",
        /* @__PURE__ */ i.jsx(ys, { size: "sm", children: Hu(o) })
      ] }, o)) })
    ] }, e)),
    /* @__PURE__ */ i.jsx(X, { size: "sm", children: u("canvas.resizeHelp") }),
    /* @__PURE__ */ i.jsx(X, { size: "sm", children: u("properties.scrub") }),
    /* @__PURE__ */ i.jsxs(je, { justify: "space-between", children: [
      /* @__PURE__ */ i.jsx(X, { size: "sm", children: u("canvas.zoomLabel") }),
      /* @__PURE__ */ i.jsxs(ys, { size: "sm", children: [
        Hu("Mod"),
        " + ",
        u("shortcuts.wheel")
      ] })
    ] })
  ] });
}
function p1({ commands: e, choose: t }) {
  const [n, o] = m.useState(""), [r, s] = m.useState(0), a = m.useRef(null), l = m.useMemo(() => c1(e), [e]), c = m.useMemo(() => d1(l, n), [l, n]);
  return m.useLayoutEffect(() => {
    a.current?.children[r]?.scrollIntoView({ block: "nearest" });
  }, [r, c]), /* @__PURE__ */ i.jsxs(pe, { gap: "sm", children: [
    /* @__PURE__ */ i.jsx(
      Ze,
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
        leftSection: /* @__PURE__ */ i.jsx("i", { className: "ph ph-magnifying-glass", "aria-hidden": "true" }),
        onChange: (d) => {
          o(d.currentTarget.value), s(0);
        },
        onKeyDown: (d) => {
          d.nativeEvent.isComposing || !c.length || (d.key === "ArrowUp" || d.key === "ArrowDown" ? (d.preventDefault(), s((r + (d.key === "ArrowUp" ? -1 : 1) + c.length) % c.length)) : d.key === "Enter" && c[r] && (d.preventDefault(), t(c[r])));
        }
      }
    ),
    /* @__PURE__ */ i.jsx("div", { id: "command-results", ref: a, role: "listbox", "aria-label": u("commands.title"), children: c.map((d, f) => /* @__PURE__ */ i.jsxs(
      En,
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
          /* @__PURE__ */ i.jsx(X, { component: "span", size: "sm", truncate: !0, title: d.label, children: d.label }),
          /* @__PURE__ */ i.jsx(X, { component: "span", size: "xs", c: "dimmed", truncate: !0, children: d.group }),
          d.hint && /* @__PURE__ */ i.jsx(ys, { size: "xs", children: d.hint })
        ]
      },
      d.id
    )) }),
    !c.length && /* @__PURE__ */ i.jsx(X, { role: "status", size: "sm", c: "dimmed", children: u("commands.empty") }),
    /* @__PURE__ */ i.jsxs(je, { gap: "xs", justify: "flex-end", children: [
      /* @__PURE__ */ i.jsx(ys, { children: "↵" }),
      /* @__PURE__ */ i.jsx(X, { size: "xs", c: "dimmed", children: u("commands.choose") }),
      /* @__PURE__ */ i.jsx(ys, { children: "Esc" }),
      /* @__PURE__ */ i.jsx(X, { size: "xs", c: "dimmed", children: u("common.close") })
    ] })
  ] });
}
function h1(e) {
  let t = !1, n = () => {
  };
  function o() {
    Ae();
    const [r, s] = m.useState(null);
    m.useLayoutEffect(() => {
      n = (l) => {
        t = l !== null, s(l);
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
        children: r === "shortcuts" ? /* @__PURE__ */ i.jsx(f1, {}) : r && /* @__PURE__ */ i.jsx(p1, { commands: r, choose: (l) => {
          a(), requestAnimationFrame(() => l.run());
        } })
      }
    );
  }
  return Ue("command-palette", e, /* @__PURE__ */ i.jsx(o, {})), {
    isOpen: () => t,
    open: (r) => n(r),
    shortcuts: () => n("shortcuts")
  };
}
const Rs = (e) => /* @__PURE__ */ i.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" }), rp = {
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
function hv({ kind: e, operation: t }) {
  return e === "undone" ? u("activity.undone") : e === "redone" ? u("activity.redone") : e === "batchApplied" ? u("activity.batch") : t && Object.hasOwn(rp, t) ? u(rp[t]) : u("activity.changed");
}
function mv(e) {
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
function m1() {
  Ae();
  const e = Qp("agents");
  return e.length === 0 ? null : /* @__PURE__ */ i.jsxs("section", { className: "activity-presence", children: [
    /* @__PURE__ */ i.jsx("strong", { children: Ke("agents.connected", e.length) }),
    /* @__PURE__ */ i.jsx("ul", { children: e.map(({ name: t, tool: n }, o) => /* @__PURE__ */ i.jsxs("li", { children: [
      Rs(n ? "pulse" : "robot"),
      /* @__PURE__ */ i.jsx("bdi", { title: t, children: t || u("activity.agent") }),
      n && /* @__PURE__ */ i.jsx("bdi", { className: "activity-tool", title: n, children: n })
    ] }, o)) })
  ] });
}
function gv(e) {
  const t = e === "pseudo" ? "en" : e;
  return {
    short: new Intl.DateTimeFormat(t, { timeStyle: "medium" }),
    full: new Intl.DateTimeFormat(t, { dateStyle: "medium", timeStyle: "medium" })
  };
}
const g1 = m.memo(function({ entry: t, workspace: n, dates: o, onAction: r }) {
  Ae();
  const s = m.useId(), a = t.source === "cli" ? "cli" : t.actor.kind, l = mv(a), c = a === "human" && t.actor.detail === "reference UI" ? null : t.actor.detail, d = t.recordedAt ? new Date(t.recordedAt) : null, f = t.layerName || t.layerId, p = t.actor.kind === "agent" && (t.kind === "applied" || t.kind === "batchApplied"), h = f && u("activity.focus", { layer: f });
  return /* @__PURE__ */ i.jsxs(
    "li",
    {
      className: "activity-row",
      "data-actor": a,
      "data-project": t.project,
      "data-transaction": t.transaction,
      children: [
        /* @__PURE__ */ i.jsxs("div", { className: "activity-byline", children: [
          /* @__PURE__ */ i.jsx("span", { className: "activity-badge", children: l }),
          a === "cli" && t.actor.kind === "agent" && /* @__PURE__ */ i.jsx("span", { className: "activity-badge", children: u("activity.agent") }),
          c && c !== l && /* @__PURE__ */ i.jsx("bdi", { className: "activity-name", title: c, children: c }),
          d && Number.isFinite(d.valueOf()) && /* @__PURE__ */ i.jsx("time", { dateTime: d.toISOString(), title: o.full.format(d), children: o.short.format(d) })
        ] }),
        n && /* @__PURE__ */ i.jsx("bdi", { className: "activity-project", title: t.project, children: t.projectName || t.project }),
        /* @__PURE__ */ i.jsx("strong", { className: "activity-operation", children: hv(t) }),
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
            leftSection: Rs("crosshair"),
            onClick: () => {
              r?.(), Uu().focus(t);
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
              leftSection: Rs("arrow-counter-clockwise"),
              onClick: () => {
                r?.(), Uu().undo(t);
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
function vv({ scope: e, onAction: t }) {
  Ae();
  const n = Qp(e), o = bo(), r = m.useMemo(() => gv(o), [o]);
  return /* @__PURE__ */ i.jsxs("div", { className: "activity-view", children: [
    /* @__PURE__ */ i.jsx(m1, {}),
    n.length === 0 ? /* @__PURE__ */ i.jsxs("p", { className: "activity-empty", children: [
      Rs("pulse"),
      u(e === "workspace" ? "activity.emptyWorkspace" : "activity.emptyProject")
    ] }) : /* @__PURE__ */ i.jsx("ol", { className: "activity-feed", "aria-label": u(e === "workspace" ? "activity.workspace" : "activity.tab"), children: n.map((s) => /* @__PURE__ */ i.jsx(
      g1,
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
function v1() {
  Ae();
  const [e, t] = m.useState(!1), n = m.useCallback(() => t(!1), []);
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx(
      re,
      {
        id: "home-activity-toggle",
        type: "button",
        variant: "default",
        leftSection: Rs("pulse"),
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
        children: e && /* @__PURE__ */ i.jsx("div", { id: "home-activity", children: /* @__PURE__ */ i.jsx(vv, { scope: "workspace", onAction: n }) })
      }
    )
  ] });
}
const ho = (e) => /* @__PURE__ */ i.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" });
function Ms(e) {
  return e.name ?? (e.type === "text" ? e.text : e.type) ?? e.type;
}
function b1(e) {
  return e.type === "shape" ? { rect: "ph-square", ellipse: "ph-circle", line: "ph-line-segment", path: "ph-bezier-curve" }[dd(e) ?? ""] ?? "ph-shapes" : { text: "ph-text-t", image: "ph-image", svg: "ph-pen-nib", group: "ph-stack" }[e.type] ?? "ph-square";
}
function y1({ layer: e, offset: t, source: n }) {
  const o = m.useRef(null), r = m.useRef(n);
  r.current = n;
  const s = n && Uy(e) ? qy(e, n, t) : null, [a, l] = m.useState(!1), [c, d] = m.useState(() => s ? qu(s) : null);
  return m.useEffect(() => {
    if (!o.current || typeof IntersectionObserver > "u") return;
    const f = new IntersectionObserver((p) => l(p.some((h) => h.isIntersecting)));
    return f.observe(o.current), () => f.disconnect();
  }, []), m.useEffect(() => {
    if (!s) {
      d(null);
      return;
    }
    const f = qu(s);
    if (f) {
      d(f);
      return;
    }
    if (!a) return;
    const p = n.project;
    return Wy(p, s, () => {
      const h = r.current;
      return h && h.project === p ? Ky(e, h, t) : null;
    }, d);
  }, [s, a]), /* @__PURE__ */ i.jsxs(ae, { ref: o, className: "layer-icon", "data-thumbnail": c ? "" : void 0, children: [
    ho(b1(e)),
    c ? /* @__PURE__ */ i.jsx("img", { className: "layer-thumb", src: c, alt: "", draggable: !1 }) : null
  ] });
}
function Ea({ name: e, label: t }) {
  return /* @__PURE__ */ i.jsx("span", { className: "layer-mark", role: "img", title: u(t), "aria-label": u(t), children: ho(e) });
}
function x1({ layer: e, finish: t }) {
  const n = m.useRef(null), o = m.useRef(!1);
  m.useEffect(() => {
    n.current?.focus(), n.current?.select();
  }, []);
  const r = (s) => {
    o.current || (o.current = !0, t(s ? n.current?.value.trim() ?? "" : null));
  };
  return /* @__PURE__ */ i.jsx(
    Ze,
    {
      ref: n,
      size: "xs",
      autoFocus: !0,
      defaultValue: Ms(e),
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
function w1({ layer: e, depth: t, parent: n, offset: o, inheritedGuard: r, snapshot: s, commands: a, elementProps: l, renaming: c, startRename: d, finishRename: f, expanded: p, hasChildren: h, toggleExpanded: v }) {
  const [g, y] = m.useState(!1), [w, x] = m.useState(!1), C = m.useRef(null);
  m.useEffect(() => () => {
    C.current && clearTimeout(C.current.timer);
  }, []);
  const j = s.selectedIds.includes(e.id), k = !r && Cs(e), N = r || !!ti(e), L = !r && !e.protected && !e.readOnly, O = ($, R) => {
    j || a.select(e.id, !1), a.contextMenu?.(e.id, $, R);
  }, T = () => {
    C.current && clearTimeout(C.current.timer);
  };
  return /* @__PURE__ */ i.jsx(
    ae,
    {
      ...l,
      className: `${l.className} layer${j ? " selected" : ""}${N ? " guarded" : ""}${e.visible === !1 ? " hidden-layer" : ""}${g ? " dragging" : ""}${w ? " drop-target" : ""}`,
      "data-id": e.id,
      "data-type": e.type,
      "data-parent": n ?? "",
      style: { ...l.style, "--layer-depth": t },
      draggable: k,
      onClick: ($) => {
        if (C.current?.fired) {
          C.current = null;
          return;
        }
        l.onClick($), a.select(e.id, $.shiftKey || $.ctrlKey || $.metaKey);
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
        y(!1), x(!1);
      },
      onDragOver: ($) => {
        $.preventDefault(), x(!0);
      },
      onDragLeave: () => x(!1),
      onDrop: ($) => {
        $.preventDefault(), x(!1);
        const R = $.dataTransfer.getData("text/plain");
        if (!R || R === e.id || !s.document) return;
        const B = Fe(Re(s.document)), z = n ? B.find((V) => V.layer.id === n)?.layer : null, _ = z?.type === "group" ? z.children ?? [] : Re(s.document), D = Math.max(0, _.findIndex((V) => V.id === e.id) + 1);
        a.reorder(R, e.id, e.type === "group" ? { at: "in", parent: e.id } : n ? { at: "in", parent: n, index: D } : { at: "root", index: D });
      },
      children: /* @__PURE__ */ i.jsxs(je, { gap: 6, wrap: "nowrap", children: [
        h ? /* @__PURE__ */ i.jsx(
          mn,
          {
            className: "layer-control layer-caret",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-layer-toggle": e.id,
            title: u(p ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-label": u(p ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-expanded": p,
            onClick: ($) => {
              $.stopPropagation(), v();
            },
            children: ho(p ? "ph-caret-down" : "ph-caret-right")
          }
        ) : /* @__PURE__ */ i.jsx("span", { className: "layer-caret", "aria-hidden": "true" }),
        /* @__PURE__ */ i.jsx(y1, { layer: e, offset: o, source: s.thumbnails ?? null }),
        /* @__PURE__ */ i.jsx(ae, { style: { flex: 1, minWidth: 0 }, children: c ? /* @__PURE__ */ i.jsx(x1, { layer: e, finish: ($) => {
          f(), $ !== null && $ !== (e.name ?? "") && a.rename(e.id, $);
        } }) : /* @__PURE__ */ i.jsx(
          X,
          {
            component: "span",
            className: "name",
            size: "sm",
            truncate: !0,
            title: ti(e) ?? u("layers.renameHint"),
            onDoubleClick: ($) => {
              $.stopPropagation(), k && d();
            },
            children: Ms(e)
          }
        ) }),
        /* @__PURE__ */ i.jsx("span", { className: "layer-slot", children: L ? /* @__PURE__ */ i.jsx(
          mn,
          {
            className: "layer-control layer-lock",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-on": e.locked ? "" : void 0,
            title: u(e.locked ? "layers.unlock" : "layers.lock"),
            "aria-label": u(e.locked ? "layers.unlock" : "layers.lock"),
            "aria-pressed": !!e.locked,
            onClick: ($) => {
              $.stopPropagation(), a.toggleLocked(e.id);
            },
            children: ho(e.locked ? "ph-lock" : "ph-lock-open")
          }
        ) : e.protected ? /* @__PURE__ */ i.jsx(Ea, { name: "ph-shield-check", label: "layers.protectedMark" }) : e.readOnly ? /* @__PURE__ */ i.jsx(Ea, { name: "ph-shield", label: "layers.readOnlyMark" }) : e.locked ? /* @__PURE__ */ i.jsx(Ea, { name: "ph-lock", label: "layers.lockedMark" }) : null }),
        /* @__PURE__ */ i.jsx("span", { className: "layer-slot", children: k ? /* @__PURE__ */ i.jsx(
          mn,
          {
            className: "layer-control layer-eye",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-on": e.visible === !1 ? "" : void 0,
            title: u(e.visible === !1 ? "layers.show" : "layers.hide"),
            "aria-label": u(e.visible === !1 ? "layers.show" : "layers.hide"),
            onClick: ($) => {
              $.stopPropagation(), a.toggleVisibility(e.id);
            },
            children: ho(e.visible === !1 ? "ph-eye-slash" : "ph-eye")
          }
        ) : e.visible === !1 ? /* @__PURE__ */ i.jsx(Ea, { name: "ph-eye-slash", label: "layers.hiddenMark" }) : null })
      ] })
    }
  );
}
function j1({ snapshot: e, commands: t }) {
  Ae();
  const [n, o] = m.useState(null), [r, s] = m.useState({}), a = e.document ? Re(e.document) : [], l = m.useMemo(() => {
    const p = e.query.trim().toLowerCase(), h = (y) => Ms(y).toLowerCase().includes(p) || y.type === "group" && (y.children ?? []).some(h), v = (y, w) => {
      const x = y.transform;
      return w && !x.rotation && !x.flipHorizontal && !x.flipVertical ? { x: w.x + x.x, y: w.y + x.y } : null;
    }, g = (y, w, x, C) => [...y].reverse().filter((j) => !p || h(j)).map((j) => ({
      value: j.id,
      label: Ms(j),
      layer: j,
      parent: w,
      guarded: x,
      offset: C,
      ...j.type === "group" ? { children: g(j.children ?? [], j.id, x || !Cs(j), v(j, C)) } : {}
    }));
    return g(e.document ? Re(e.document) : [], null, !1, { x: 0, y: 0 });
  }, [e.document, e.query]), c = m.useMemo(() => {
    const p = /* @__PURE__ */ new Map(), h = (v) => {
      for (const g of v)
        p.set(g.value, g), g.children && h(g.children);
    };
    return h(l), p;
  }, [l]), d = m.useMemo(() => Object.fromEntries([...c.keys()].map((p) => [p, r[p] ?? !0])), [c, r]), f = Pg({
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
  return l.length ? /* @__PURE__ */ i.jsx(
    ul,
    {
      id: "layers",
      "aria-label": u("layers.tab"),
      data: l,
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
        const v = c.get(h.dataset.value ?? "");
        if (v && (p.key === "F2" && (p.preventDefault(), p.stopPropagation(), !v.guarded && Cs(v.layer) && o(v.value)), (p.key === "Enter" || p.key === " ") && (p.preventDefault(), p.stopPropagation(), t.select(v.value, p.shiftKey || p.ctrlKey || p.metaKey)), p.key === "F10" && p.shiftKey)) {
          p.preventDefault(), p.stopPropagation(), e.selectedIds.includes(v.value) || t.select(v.value, !1);
          const g = (h.classList.contains("layer") ? h : h.querySelector(".layer")).getBoundingClientRect();
          t.contextMenu?.(v.value, g.left + 24, g.top + 24);
        }
      },
      renderNode: ({ node: p, level: h, elementProps: v, expanded: g, hasChildren: y }) => {
        const { layer: w, parent: x, guarded: C, offset: j } = p;
        return /* @__PURE__ */ i.jsx(
          w1,
          {
            layer: w,
            depth: h - 1,
            parent: x,
            offset: j,
            inheritedGuard: C,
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
  ) : /* @__PURE__ */ i.jsx(ae, { component: "ul", id: "layers", role: "tree", "aria-label": u("layers.tab"), m: 0, p: 0, style: { listStyle: "none" }, children: /* @__PURE__ */ i.jsx(ae, { component: "li", className: `layers-empty${a.length ? " compact" : ""}`, p: "md", children: /* @__PURE__ */ i.jsxs(pe, { gap: "xs", align: "center", children: [
    /* @__PURE__ */ i.jsx(ae, { children: ho(a.length ? "ph-magnifying-glass" : "ph-stack-simple") }),
    /* @__PURE__ */ i.jsx(X, { fw: 600, children: u(a.length ? "layers.noMatching" : "layers.none") }),
    /* @__PURE__ */ i.jsx(X, { size: "sm", c: "dimmed", children: u(a.length ? "layers.trySearch" : "layers.emptyHint") })
  ] }) }) });
}
function S1({ snapshot: e }) {
  Ae();
  const t = [...e.history?.entries ?? []].reverse(), n = e.history?.position ?? 0, o = t.find((l) => l.position === n), r = bo(), s = m.useMemo(() => gv(r), [r]), a = new Map(e.document ? Fe(Re(e.document)).map(({ layer: l }) => [l.id, Ms(l).slice(0, 100)]) : []);
  return /* @__PURE__ */ i.jsxs(ae, { component: "ol", id: "history", m: 0, children: [
    t.length === 0 ? /* @__PURE__ */ i.jsx(ae, { component: "li", className: "history-empty", children: /* @__PURE__ */ i.jsx(X, { size: "sm", c: "dimmed", children: u("history.empty") }) }) : null,
    t.map((l) => {
      const c = l.position > n, d = l === o, f = l.recordedAt ? new Date(l.recordedAt) : null, p = hv({ kind: l.kind, operation: l.operation?.op }), h = l.outcome, v = [.../* @__PURE__ */ new Set([...h?.created ?? [], ...h?.changed ?? [], ...h?.removed ?? []])], g = v.length === 1 ? a.get(v[0]) : null, y = g ? `${p} · ${g}` : p, w = l.actor.detail === "reference UI" ? null : l.actor.detail, x = [mv(l.actor.kind), w].filter(Boolean).join(" · ");
      return /* @__PURE__ */ i.jsxs(
        ae,
        {
          component: "li",
          "aria-current": d ? "step" : void 0,
          className: `history-entry${c ? " undone" : ""}${d ? " current" : ""}`,
          children: [
            /* @__PURE__ */ i.jsx("span", { className: "history-position", children: l.position }),
            /* @__PURE__ */ i.jsxs("span", { className: "history-text", children: [
              /* @__PURE__ */ i.jsx(X, { component: "span", className: "history-kind", size: "sm", truncate: !0, title: y, children: p }),
              g && /* @__PURE__ */ i.jsx(X, { component: "span", size: "xs", truncate: !0, title: g, children: g }),
              /* @__PURE__ */ i.jsxs(X, { component: "span", className: "history-actor", size: "xs", truncate: !0, title: x, children: [
                x,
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
        l.transaction
      );
    })
  ] });
}
function k1({ snapshot: e, commands: t }) {
  Ae();
  const [n, o] = m.useState(e.dock ?? "properties");
  m.useEffect(() => {
    e.dock && o(e.dock);
  }, [e.dock]);
  const r = e.document ? Fe(Re(e.document)) : [], s = r.filter((d) => e.selectedIds.includes(d.layer.id)), a = s.length > 0 && s.every((d) => {
    if (!Cs(d.layer)) return !1;
    let f = d.parent;
    for (; f; ) {
      const p = r.find((h) => h.layer.id === f);
      if (!p || !Cs(p.layer)) return !1;
      f = p.parent;
    }
    return !0;
  }), l = a && s.length > 1, c = (d) => {
    (d === "properties" || d === "layers" || d === "history" || d === "activity") && (o(d), t.showDock(d));
  };
  return /* @__PURE__ */ i.jsxs(
    vt,
    {
      value: n,
      onChange: c,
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
            Ze,
            {
              id: "layer-search",
              value: e.query,
              disabled: sp(e.document),
              placeholder: u(sp(e.document) ? "layers.noSearch" : "layers.searchPlaceholder"),
              "aria-label": u("layers.searchPlaceholder"),
              onChange: (d) => t.setQuery(d.currentTarget.value)
            }
          ),
          /* @__PURE__ */ i.jsx(j1, { snapshot: e, commands: t }),
          /* @__PURE__ */ i.jsxs(je, { className: "structure-actions", gap: "xs", wrap: "nowrap", hidden: !a, children: [
            /* @__PURE__ */ i.jsx(
              re,
              {
                id: "group-layers",
                variant: "default",
                size: "xs",
                hidden: !l,
                disabled: !l,
                leftSection: ho("ph-stack"),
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
                leftSection: ho("ph-trash"),
                onClick: t.deleteSelection,
                children: u("layers.deleteButton")
              }
            )
          ] })
        ] }) }),
        /* @__PURE__ */ i.jsx(vt.Panel, { value: "history", id: "history-view", className: "dock-view", children: /* @__PURE__ */ i.jsx(S1, { snapshot: e }) }),
        /* @__PURE__ */ i.jsx(vt.Panel, { value: "activity", id: "activity-view", "aria-labelledby": "activity-tab", className: "dock-view", children: n === "activity" && /* @__PURE__ */ i.jsx(vv, { scope: "project" }) })
      ]
    }
  );
}
function sp(e) {
  return !e || Re(e).length === 0;
}
function C1(e, t, n) {
  let o = (a) => {
  };
  function r() {
    const [a, l] = m.useState(t);
    return m.useEffect(() => (o = (c) => l({ ...c }), () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ i.jsx(k1, { snapshot: a, commands: n });
  }
  const s = Ue("structure", e, /* @__PURE__ */ i.jsx(r, {}));
  return { setSnapshot: (a) => o(a), destroy: s };
}
function bv(e) {
  return typeof e != "string" || !/^#[\da-f]{6}([\da-f]{2})?$/i.test(e) ? null : e.toLowerCase().replace(/^(#[\da-f]{6})ff$/, "$1");
}
function E1(e) {
  const t = /* @__PURE__ */ new Set(), n = (r) => {
    const s = bv(r);
    s && t.add(s);
  }, o = (r) => {
    if (typeof r == "string" && n(r), r && typeof r == "object" && "stops" in r && Array.isArray(r.stops))
      for (const s of r.stops) n(s?.color);
  };
  o(e.canvas.background);
  for (const { layer: r } of Fe(Re(e))) {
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
function N1(e, t) {
  const n = bv(t);
  return n ? [n, ...e.filter((o) => o !== n)].slice(0, 8) : e;
}
let Mc = [], hi = null, yv = null;
function xv(e) {
  hi !== e && (hi = e, yv = null);
}
function P1({ choose: e }) {
  const t = yv ??= hi ? E1(hi) : [];
  return /* @__PURE__ */ i.jsx(Rn.Autosize, { mah: 144, children: [["recent", Mc], ["document", t]].map(([n, o]) => o.length > 0 && /* @__PURE__ */ i.jsxs(pe, { gap: 4, mb: 4, "data-swatches": n, children: [
    /* @__PURE__ */ i.jsx(X, { size: "xs", c: "dimmed", children: u(n === "recent" ? "paint.recent" : "paint.document") }),
    /* @__PURE__ */ i.jsx(je, { gap: 4, role: "group", "aria-label": u(n === "recent" ? "paint.recent" : "paint.document"), children: o.map((r) => /* @__PURE__ */ i.jsx(
      er,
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
const ap = /^#[\da-f]{6}(?:[\da-f]{2})?$/i;
function ip(e) {
  return typeof e == "string" ? e : JSON.stringify(e, null, 2);
}
function mi(e) {
  return Array.isArray(e) ? `[${e.map(mi).join(",")}]` : e && typeof e == "object" ? `{${Object.keys(e).sort().map(
    (t) => `${JSON.stringify(t)}:${mi(e[t])}`
  ).join(",")}}` : JSON.stringify(e);
}
function lp(e, t) {
  if (typeof e == "string" && typeof t == "string") {
    const n = (o) => {
      const r = /^#([\da-f]{6})([\da-f]{2})?$/i.exec(o);
      return r ? `${r[1].toLowerCase()}${(r[2] ?? "ff").toLowerCase()}` : o;
    };
    return n(e) === n(t);
  }
  return mi(e) === mi(t);
}
function wv({ id: e, label: t, value: n, className: o, compact: r = !1, disabled: s = !1, onCommit: a, badText: l, onBadText: c, clear: d }) {
  Ae();
  const f = typeof n == "string" ? n : "#000000", [p, h] = m.useState(typeof n == "string" || l !== void 0 ? "solid" : "json"), [v, g] = m.useState(l ?? f), [y, w] = m.useState(ip(n)), [x, C] = m.useState(l !== void 0), [j, k] = m.useState(""), [N, L] = m.useState(!1), [O, T] = m.useState(!1), $ = m.useRef(n);
  m.useEffect(() => {
    c?.(p === "solid" && !ap.test(v.trim()) ? v : void 0);
  }, [p, v]);
  function R(D) {
    let V = D.trim();
    if (!ap.test(V)) {
      C(!0);
      return;
    }
    C(!1), typeof $.current == "string" && /^#[\da-f]{6}$/i.test($.current) && /^#([\da-f]{6})ff$/i.test(V) && (V = V.slice(0, 7)), k(""), !lp($.current, V) && (Mc = N1(Mc, V), $.current = V, a(V));
  }
  function B() {
    let D;
    try {
      D = JSON.parse(y);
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
    C(!1), !lp($.current, V) && ($.current = V, a(V));
  }
  const z = /* @__PURE__ */ i.jsxs(pe, { gap: "xs", className: "paint-input", "data-paint-editor": e, "data-unapplied-paint": x || void 0, children: [
    /* @__PURE__ */ i.jsx(
      jo,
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
          Zs,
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
              mn,
              {
                variant: "subtle",
                size: "sm",
                type: "button",
                disabled: s,
                "aria-expanded": O,
                "data-swatches-trigger": e,
                "aria-label": u("paint.swatches"),
                title: u("paint.swatches"),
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
      O && !s && /* @__PURE__ */ i.jsx(P1, { choose: (D) => {
        g(D), R(D), T(!1);
      } })
    ] }) : /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
      /* @__PURE__ */ i.jsx(
        Vo,
        {
          id: `${e}-json`,
          classNames: { input: o ? `${o} paint-json` : "paint-json" },
          label: t,
          value: y,
          onChange: (D) => {
            w(D.currentTarget.value), C(D.currentTarget.value !== ip($.current));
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
        /* @__PURE__ */ i.jsx(X, { size: "xs", c: "dimmed", children: u("paint.jsonHint") }),
        /* @__PURE__ */ i.jsxs(je, { gap: "xs", children: [
          /* @__PURE__ */ i.jsx(re, { id: `${e}-apply-json`, type: "button", size: "xs", variant: "light", disabled: s, onClick: B, children: u("paint.applyJson") }),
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
    j ? /* @__PURE__ */ i.jsx(X, { size: "xs", c: "red", role: "alert", children: j }) : null
  ] });
  if (!r) return z;
  const _ = typeof n == "string" ? { backgroundColor: n } : { background: "linear-gradient(135deg, var(--color-accent) 0 50%, var(--color-surface-subtle) 50% 100%)" };
  return /* @__PURE__ */ i.jsxs(
    Ft,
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
        /* @__PURE__ */ i.jsx(Ft.Target, { children: /* @__PURE__ */ i.jsx(
          mn,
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
            onClick: () => L((D) => !D),
            children: /* @__PURE__ */ i.jsx("span", { className: "paint-swatch", "aria-hidden": "true", style: _ })
          }
        ) }),
        /* @__PURE__ */ i.jsx(Ft.Dropdown, { className: "paint-popover", "data-paint-popover": e, children: z })
      ]
    }
  );
}
let T1 = 0;
function jv(e, t) {
  return Ue(`paint-${++T1}`, e, /* @__PURE__ */ i.jsx(wv, { ...t }));
}
let Sv = 0;
function pl(e) {
  return JSON.stringify([e.project, e.document, e.layer]);
}
function kv(e) {
  const t = e.runs.every(Ac) && e.runs.map((n) => n.text).join("") === e.text;
  return { capture: structuredClone(e), rows: e.runs.map((n) => ({ key: ++Sv, raw: structuredClone(n), legacy: !t || !Ac(n) })), error: "", pending: !1 };
}
function Ic(e = "") {
  return { key: ++Sv, raw: { text: e } };
}
function Ua(e) {
  return !e.legacy && !!e.raw && typeof e.raw == "object" && !Array.isArray(e.raw) && typeof e.raw.text == "string";
}
function Ac(e) {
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
  return !(n != null && !R1(n));
}
function R1(e) {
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
function gr(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Ql(e, t) {
  return Object.fromEntries(Object.entries(structuredClone(e)).filter(([n]) => !t.includes(n)));
}
function cp(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  for (const o of e) {
    if (!gr(o) || typeof o.offset != "number" || !Number.isFinite(o.offset)) continue;
    const r = o.offset;
    t.has(r) && n.add(r), t.set(r, o);
  }
  for (const o of n) t.delete(o);
  return t;
}
function I1(e, t) {
  if (!gr(e) || !gr(t) || e.kind !== t.kind || !["linear", "radial"].includes(String(t.kind))) return structuredClone(t);
  const n = t.kind === "radial", o = {
    ...Ql(e, n ? ["kind", "center", "radius", "stops"] : ["kind", "angle", "stops"]),
    ...structuredClone(t)
  };
  if (Array.isArray(e.stops) && Array.isArray(t.stops)) {
    const r = cp(e.stops), s = cp(t.stops);
    o.stops = t.stops.map((a) => {
      if (!gr(a) || typeof a.offset != "number" || !s.has(a.offset)) return structuredClone(a);
      const l = r.get(a.offset);
      return { ...l ? Ql(l, ["offset", "color", "alpha"]) : {}, ...structuredClone(a) };
    });
  }
  if (n && gr(e.center)) {
    const r = Ql(e.center, ["x", "y"]);
    gr(t.center) ? o.center = { ...r, ...structuredClone(t.center) } : !Object.hasOwn(t, "center") && Object.keys(r).length && (o.center = { ...r, x: 0.5, y: 0.5 });
  }
  return o;
}
function Lc(e) {
  return JSON.stringify(e.rows.map((t) => t.raw)) !== JSON.stringify(e.capture.runs);
}
function A1(e) {
  if (!Lc(e)) return null;
  const t = e.rows.map((o) => structuredClone(o.raw)), n = { op: "update", id: e.capture.layer, runs: t };
  if (t.length && e.rows.every(Ua) && t.every(Ac)) {
    const o = t.map((r) => r.text).join("");
    o !== e.capture.text && Object.assign(n, { text: o });
  }
  return n;
}
function L1(e) {
  Ae();
  const [, t] = m.useState(0), n = m.useRef(null), o = pl(e.capture), r = e.drafts.get(o), s = e.disabled || !!r?.pending || !!r?.reconcile, a = () => t((g) => g + 1), l = (g) => requestAnimationFrame(() => {
    (n.current ?? [...document.querySelectorAll("[data-runs-editor]")].find((w) => w.dataset.runsIdentity === o))?.querySelector(g)?.focus();
  }), c = (g) => {
    e.drafts.set(o, g), a();
  }, d = () => {
    c(kv(e.capture)), l("#runs-add");
  }, f = (g, y, w) => {
    if (!r || s) return;
    const x = r.rows[g];
    Ua(x) && (x.raw = M1(x.raw, y, w), r.error = "", c(r));
  };
  async function p() {
    if (!r || s || !Lc(r)) return;
    r.pending = !0, r.error = "", c(r);
    const g = await e.submit(r);
    r.pending = !1, g.status === "applied" ? e.drafts.delete(o) : (r.error = g.error, r.reconcile = g.status === "committed" || g.status === "unknown"), a(), l(g.status === "applied" ? "#runs-edit" : "#runs-error");
  }
  async function h() {
    if (!r || r.pending) return;
    r.pending = !0, c(r);
    const g = await e.reload();
    g ? (r.pending = !1, r.error = g, c(r), l("#runs-error")) : l("textarea[data-run-text], #runs-add");
  }
  function v(g, y, w, x, C) {
    const j = g[w], k = j != null, N = `run-${r.rows[y].key}-${w}`, L = `${u("runs.row", { number: y + 1 })}: ${u(x)}`;
    return /* @__PURE__ */ i.jsxs(pe, { gap: 4, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ i.jsx(
        jr,
        {
          "aria-label": `${L}: ${u("runs.mode")}`,
          label: u(x),
          size: "xs",
          value: k ? "value" : "inherit",
          data: [{ value: "inherit", label: u("runs.inherit") }, { value: "value", label: u("runs.override") }],
          disabled: s,
          onChange: (O) => f(y, w, O === "inherit" ? void 0 : C)
        }
      ),
      w === "fontFamily" ? /* @__PURE__ */ i.jsx(aC, { host: e.fonts, label: L, value: String(k ? j : C), disabled: s || !k, onCommit: (O) => f(y, w, O) }) : w === "fontStyle" ? /* @__PURE__ */ i.jsx(
        jr,
        {
          id: N,
          "aria-label": L,
          size: "xs",
          value: String(k ? j : C),
          disabled: s || !k,
          data: [{ value: "normal", label: u("runs.normal") }, { value: "italic", label: u("runs.italic") }],
          onChange: (O) => f(y, w, O)
        }
      ) : /* @__PURE__ */ i.jsx(
        Ze,
        {
          id: N,
          "aria-label": L,
          size: "xs",
          type: "number",
          value: String(k ? j : C),
          disabled: s || !k,
          onChange: (O) => {
            const T = O.currentTarget.value;
            f(y, w, T === "" ? "" : Number(T));
          }
        }
      )
    ] }, w);
  }
  return /* @__PURE__ */ i.jsx("div", { ref: n, className: "runs-editor", "data-runs-editor": !0, "data-runs-identity": o, onKeyDown: (g) => g.stopPropagation(), children: /* @__PURE__ */ i.jsxs(pe, { gap: "xs", children: [
    /* @__PURE__ */ i.jsx(X, { fw: 600, children: u("runs.title") }),
    /* @__PURE__ */ i.jsx(X, { size: "xs", c: "dimmed", children: u("runs.help") }),
    r ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
      r.capture.version !== e.capture.version && /* @__PURE__ */ i.jsx(X, { size: "xs", c: "orange", role: "status", children: u("runs.conflict") }),
      /* @__PURE__ */ i.jsx(bt, { "aria-label": u("runs.title"), style: { tableLayout: "fixed", width: "100%" }, children: /* @__PURE__ */ i.jsx(bt.Tbody, { children: r.rows.map((g, y) => /* @__PURE__ */ i.jsx(bt.Tr, { "data-run-row": g.key, children: /* @__PURE__ */ i.jsx(bt.Td, { style: { padding: "8px 0" }, children: /* @__PURE__ */ i.jsxs(pe, { gap: "xs", children: [
        /* @__PURE__ */ i.jsxs(je, { justify: "space-between", gap: 4, children: [
          /* @__PURE__ */ i.jsx(X, { size: "sm", fw: 600, children: u("runs.row", { number: y + 1 }) }),
          /* @__PURE__ */ i.jsxs(je, { gap: 4, wrap: "wrap", children: [
            [[-1, "runs.up"], [1, "runs.down"]].map(([w, x]) => /* @__PURE__ */ i.jsx(
              re,
              {
                size: "compact-xs",
                variant: "subtle",
                "aria-label": `${u(x)}: ${y + 1}`,
                "data-run-move": w,
                disabled: s || y + w < 0 || y + w >= r.rows.length,
                onClick: () => {
                  [r.rows[y], r.rows[y + w]] = [r.rows[y + w], r.rows[y]], c(r), l(`[data-run-row="${g.key}"] textarea`);
                },
                children: u(x)
              },
              w
            )),
            /* @__PURE__ */ i.jsx(
              re,
              {
                size: "compact-xs",
                variant: "subtle",
                color: "red",
                "aria-label": `${u("runs.delete")}: ${y + 1}`,
                "data-run-delete": !0,
                disabled: s,
                onClick: () => {
                  r.rows.splice(y, 1), c(r), l(r.rows.length ? `[data-run-row="${r.rows[Math.min(y, r.rows.length - 1)].key}"] textarea` : "#runs-add");
                },
                children: u("runs.delete")
              }
            )
          ] })
        ] }),
        Ua(g) ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
          /* @__PURE__ */ i.jsx(
            Vo,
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
          /* @__PURE__ */ i.jsxs(Bn, { cols: 2, spacing: "xs", children: [
            v(g.raw, y, "fontFamily", "editor.fontFamily", e.layer.fontFamily),
            v(g.raw, y, "fontSize", "properties.fontSize", e.layer.fontSize),
            v(g.raw, y, "fontWeight", "properties.weight", e.layer.fontWeight ?? 400),
            v(g.raw, y, "fontStyle", "properties.style", e.layer.fontStyle ?? "normal"),
            v(g.raw, y, "letterSpacing", "properties.letterSpacing", e.layer.letterSpacing ?? 0)
          ] }),
          /* @__PURE__ */ i.jsx(
            jr,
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
          Object.hasOwn(g.raw, "color") && g.raw.color !== null && /* @__PURE__ */ i.jsx(
            wv,
            {
              id: `run-${g.key}-paint`,
              label: `${u("properties.colour")}: ${y + 1}`,
              value: g.raw.color,
              disabled: s,
              onCommit: (w) => f(y, "color", I1(r.rows[y].raw.color, w))
            },
            `${g.key}-${typeof g.raw.color}`
          )
        ] }) : /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
          /* @__PURE__ */ i.jsx(X, { size: "xs", c: "orange", children: u("runs.unsupported") }),
          /* @__PURE__ */ i.jsx(Vo, { "aria-label": `${u("runs.raw")}: ${y + 1}`, value: JSON.stringify(g.raw, null, 2), readOnly: !0, autosize: !0, maxRows: 6 })
        ] })
      ] }) }) }, g.key)) }) }),
      /* @__PURE__ */ i.jsxs(je, { gap: "xs", children: [
        /* @__PURE__ */ i.jsx(re, { id: "runs-add", size: "xs", variant: "light", disabled: s, onClick: () => {
          const g = Ic(r.rows.length === 0 && r.capture.runs.length === 0 ? r.capture.text : "");
          r.rows.push(g), c(r), l(`[data-run-row="${g.key}"] textarea`);
        }, children: u("runs.add") }),
        /* @__PURE__ */ i.jsx(re, { id: "runs-clear", size: "xs", variant: "light", disabled: s || !r.rows.length, onClick: () => {
          r.rows = [], c(r), l("#runs-add");
        }, children: u("runs.clear") }),
        r.rows.some((g) => !Ua(g)) && /* @__PURE__ */ i.jsx(re, { id: "runs-replace", size: "xs", variant: "light", disabled: s, onClick: () => {
          const g = Ic(r.capture.text);
          r.rows = [g], c(r), l(`[data-run-row="${g.key}"] textarea`);
        }, children: u("runs.replace") })
      ] }),
      r.error && /* @__PURE__ */ i.jsx(X, { id: "runs-error", role: "alert", tabIndex: -1, size: "xs", c: "red", children: r.error }),
      (r.error || r.capture.version !== e.capture.version) && /* @__PURE__ */ i.jsx(re, { id: "runs-reload", size: "xs", variant: "light", disabled: r.pending, onClick: () => {
        h();
      }, children: u("runs.reload") }),
      /* @__PURE__ */ i.jsxs(je, { gap: "xs", children: [
        /* @__PURE__ */ i.jsx(re, { id: "runs-apply", size: "xs", disabled: s || !Lc(r), loading: r.pending, onClick: () => {
          p();
        }, children: u("runs.apply") }),
        /* @__PURE__ */ i.jsx(re, { id: "runs-cancel", size: "xs", variant: "default", disabled: r.pending, onClick: () => {
          e.drafts.delete(o), a(), l("#runs-edit");
        }, children: u("runs.cancel") })
      ] })
    ] }) : /* @__PURE__ */ i.jsx(re, { id: "runs-edit", size: "xs", variant: "light", disabled: e.disabled, onClick: d, children: u("runs.edit") })
  ] }) });
}
let $1 = 0;
function D1(e, t) {
  return Ue(`text-runs-${++$1}`, e, /* @__PURE__ */ i.jsx(L1, { ...t }));
}
function O1({ assets: e, value: t, disabled: n = !1, onChange: o, onUpload: r }) {
  Ae();
  const [s, a] = m.useState(null), [l, c] = m.useState(t);
  m.useEffect(() => c(t), [t]);
  const d = e.filter((p) => p.mediaType.startsWith("image/")), f = [
    { value: "", label: u("canvas.backgroundImageNone") },
    ...d.map((p) => ({
      value: p.id,
      label: `${p.path.split("/").at(-1) ?? p.path} (${p.mediaType})`
    }))
  ];
  return /* @__PURE__ */ i.jsxs(pe, { gap: "xs", className: "canvas-image-input", children: [
    /* @__PURE__ */ i.jsx(
      xo,
      {
        id: "canvas-background-image",
        label: u("canvas.backgroundImage"),
        value: l?.asset ?? "",
        data: f,
        disabled: n,
        onChange: (p) => {
          const h = p.currentTarget.value, v = h ? { asset: h, fit: l?.fit ?? "fill" } : null;
          c(v), o(v);
        }
      }
    ),
    /* @__PURE__ */ i.jsx(
      xo,
      {
        id: "canvas-background-image-fit",
        label: u("canvas.backgroundImageFit"),
        value: l?.fit ?? "fill",
        disabled: n || !l,
        data: [
          { value: "fill", label: u("canvas.imageFitFill") },
          { value: "contain", label: u("canvas.imageFitContain") },
          { value: "cover", label: u("canvas.imageFitCover") }
        ],
        onChange: (p) => {
          if (!l) return;
          const h = { ...l, fit: p.currentTarget.value };
          c(h), o(h);
        }
      }
    ),
    /* @__PURE__ */ i.jsxs(je, { align: "end", gap: "xs", children: [
      /* @__PURE__ */ i.jsx(
        Ji,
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
      l ? /* @__PURE__ */ i.jsx(
        re,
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
let z1 = 0;
function F1(e, t) {
  return Ue(
    `canvas-image-${++z1}`,
    e,
    /* @__PURE__ */ i.jsx(O1, { ...t })
  );
}
const _1 = [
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
function B1({ value: e, disabled: t, onChange: n }) {
  return Ae(), /* @__PURE__ */ i.jsx(
    wo.Group,
    {
      id: "canvas-anchor-group",
      name: "canvas-anchor",
      value: e,
      onChange: (o) => n(o),
      children: /* @__PURE__ */ i.jsx(Bn, { cols: 3, className: "canvas-size-anchor-grid", children: _1.map((o) => /* @__PURE__ */ i.jsx(
        wo,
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
function V1(e, t, n, o) {
  let r = (l, c) => {
  };
  function s() {
    const [l, c] = m.useState(t), [d, f] = m.useState(n);
    return m.useEffect(() => (r = (p, h) => {
      c(p), f(h);
    }, () => {
      r = () => {
      };
    }), []), /* @__PURE__ */ i.jsx(B1, { value: l, disabled: d, onChange: o });
  }
  const a = Ue("canvas-anchor-picker", e, /* @__PURE__ */ i.jsx(s, {}));
  return { setState: (l, c) => r(l, c), destroy: a };
}
function H1(e, t, n, o) {
  const r = o.altKey ? 0.1 : o.shiftKey ? 10 : 1, s = e + Math.trunc(t / 3) * (n.step ?? 1) * r;
  return Math.max(n.min ?? -1 / 0, Math.min(n.max ?? 1 / 0, Number(s.toFixed(6))));
}
function U1(e, t, n, o, r) {
  const s = n.value, a = n.valueAsNumber;
  if (!Number.isFinite(a) || n.disabled || e.button !== 0 || !e.isPrimary) return () => {
  };
  e.preventDefault();
  const l = new AbortController(), c = { signal: l.signal }, d = (h) => {
    l.signal.aborted || (l.abort(), delete t.dataset.scrubbing, t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), !h || !n.isConnected || n.disabled || n.valueAsNumber === a ? n.value = s : r(n.value));
  }, f = () => d(!1), p = (h) => {
    if (h.pointerId !== e.pointerId) return;
    const v = h.clientX - e.clientX;
    n.value = Math.abs(v) < 3 ? s : String(H1(a, v, o, h));
  };
  return t.dataset.scrubbing = "", t.setPointerCapture(e.pointerId), t.addEventListener("pointermove", p, c), t.addEventListener("pointerup", (h) => {
    h.pointerId === e.pointerId && (p(h), d(!0));
  }, c), t.addEventListener("lostpointercapture", f, c), t.addEventListener("pointercancel", f, c), window.addEventListener("blur", f, c), window.addEventListener("keydown", (h) => {
    h.key === "Escape" && (h.preventDefault(), h.stopImmediatePropagation(), f());
  }, { ...c, capture: !0 }), f;
}
const Sr = (e) => typeof e == "function" ? e() : e;
function q1(e) {
  Ae();
  const t = Sr(e.label), n = e.title === void 0 ? void 0 : Sr(e.title), o = m.useRef(e.value), r = m.useRef(null), s = m.useRef(null);
  m.useEffect(() => () => s.current?.(), []);
  const a = (c) => {
    c !== o.current && (o.current = c, e.onCommit(c));
  };
  if (e.options)
    return /* @__PURE__ */ i.jsx(
      xo,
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
        data: e.options.map((c) => ({ value: c.value, label: Sr(c.label) })),
        classNames: e.className ? { input: e.className } : void 0,
        onChange: (c) => a(c.currentTarget.value)
      }
    );
  if (e.type === "textarea")
    return /* @__PURE__ */ i.jsx(
      Vo,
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
  const l = e.scrub && !e.disabled ? /* @__PURE__ */ i.jsx(
    "span",
    {
      className: "scrub-label",
      "data-scrub": e.id,
      title: u("properties.scrub"),
      onPointerDown: (c) => {
        !r.current || !e.scrub || (s.current?.(), s.current = U1(c.nativeEvent, c.currentTarget, r.current, e.scrub, a));
      },
      children: t
    }
  ) : t;
  return /* @__PURE__ */ i.jsx(
    Ze,
    {
      ref: (c) => {
        r.current = c, c && e.onMount?.(c);
      },
      id: e.id,
      label: l,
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
function W1(e) {
  Ae();
  const t = Sr(e.label), n = e.title === void 0 ? void 0 : Sr(e.title), o = /* @__PURE__ */ i.jsx(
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
  return e.tooltip ? /* @__PURE__ */ i.jsx(tr, { label: t, openDelay: 350, position: "bottom", withArrow: !0, children: o }) : o;
}
let su = 0;
function K1(e) {
  Ae();
  const [t, n] = m.useState(e.checked);
  return m.useEffect(() => {
    n(e.checked);
  }, [e.checked]), /* @__PURE__ */ i.jsx(
    bn,
    {
      id: e.id,
      label: Sr(e.label),
      checked: t,
      disabled: e.disabled,
      classNames: e.className ? { input: e.className } : void 0,
      onChange: (o) => {
        n(o.currentTarget.checked), e.onChange(o.currentTarget.checked);
      }
    }
  );
}
function ws(e, t) {
  return Ue(`inspector-checkbox-${++su}`, e, /* @__PURE__ */ i.jsx(K1, { ...t }));
}
function Nt(e, t) {
  return Ue(`inspector-field-${++su}`, e, /* @__PURE__ */ i.jsx(q1, { ...t }));
}
function lt(e, t) {
  return Ue(`inspector-button-${++su}`, e, /* @__PURE__ */ i.jsx(W1, { ...t }));
}
const dp = {
  brightness: "brightness(1.45)",
  contrast: "contrast(2)",
  saturation: "saturate(0.1)",
  blur: "blur(2px)",
  dropShadow: "drop-shadow(3px 4px 2px #172033aa)",
  hueRotate: "hue-rotate(135deg)",
  invert: "invert(1)",
  grain: "none"
};
function up({ blend: e = "normal", effect: t }) {
  return /* @__PURE__ */ i.jsxs("div", { "aria-hidden": "true", style: {
    width: "100%",
    height: 38,
    position: "relative",
    isolation: "isolate",
    borderRadius: 4,
    background: "linear-gradient(115deg,#273760 0%,#488bc5 52%,#c9e6d7 100%)",
    filter: t && t !== "dropShadow" ? dp[t] : void 0
  }, children: [
    /* @__PURE__ */ i.jsx("div", { style: {
      position: "absolute",
      inset: "10% 18%",
      borderRadius: "100% 20% 85% 20%",
      background: "linear-gradient(135deg,#ffd25c,#dc3952)",
      mixBlendMode: e,
      filter: t === "dropShadow" ? dp.dropShadow : void 0
    } }),
    t === "grain" && /* @__PURE__ */ i.jsx("div", { style: {
      position: "absolute",
      inset: 0,
      background: "radial-gradient(#fff9 15%, transparent 36%) 0 0/3px 3px, radial-gradient(#0008 12%, transparent 35%) 0 0/5px 5px"
    } })
  ] });
}
function G1(e) {
  Ae();
  const [t, n] = m.useState(!1), o = u(e.kind === "blend" ? "blend.preview" : "effects.preview");
  return /* @__PURE__ */ i.jsxs(
    Ft,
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
        /* @__PURE__ */ i.jsx(Ft.Target, { children: /* @__PURE__ */ i.jsx(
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
        /* @__PURE__ */ i.jsx(Ft.Dropdown, { "aria-label": o, children: /* @__PURE__ */ i.jsxs(Rn.Autosize, { mah: "min(25rem, 65dvh)", children: [
          e.kind === "effects" && /* @__PURE__ */ i.jsx(X, { size: "xs", c: "dimmed", mb: "xs", children: u("effects.sampleHint") }),
          /* @__PURE__ */ i.jsx(Bn, { cols: 3, spacing: 4, children: (e.kind === "blend" ? eh : xs).map((r) => {
            const s = e.kind === "blend" ? u(`blend.${r}`) : u(`effects.${r}`);
            return /* @__PURE__ */ i.jsx(
              Xt,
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
                  e.kind === "blend" ? /* @__PURE__ */ i.jsx(up, { blend: r }) : /* @__PURE__ */ i.jsx(up, { effect: r }),
                  /* @__PURE__ */ i.jsx(X, { component: "span", size: "xs", style: { overflowWrap: "anywhere" }, children: s })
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
let Y1 = 0;
function Cv(e, t) {
  const n = document.createElement("div");
  return e.append(n), Ue(`appearance-${++Y1}`, n, /* @__PURE__ */ i.jsx(G1, { ...t }));
}
function X1({ state: e, onClose: t }) {
  Ae(), m.useEffect(() => {
    e.open && document.querySelector("#context-menu button[role=menuitem]:not(:disabled)")?.focus();
  }, [e.open, e.items]);
  const n = m.useRef(null);
  return m.useLayoutEffect(() => {
    const o = n.current;
    o && (o.style.top = `${Math.max(8, Math.min(e.y, window.innerHeight - o.offsetHeight - 8))}px`);
  }, [e]), /* @__PURE__ */ i.jsx(
    Xt,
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
      children: /* @__PURE__ */ i.jsx(pe, { gap: 4, children: e.items.map((o, r) => o.kind === "separator" ? /* @__PURE__ */ i.jsx(Xi, { role: "separator" }, `separator-${r}`) : /* @__PURE__ */ i.jsx(
        re,
        {
          type: "button",
          role: "menuitem",
          className: "context-menu-item",
          variant: "subtle",
          disabled: o.disabled,
          leftSection: /* @__PURE__ */ i.jsx("i", { className: `ph ${o.icon}`, "aria-hidden": "true" }),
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
function J1(e) {
  const t = { open: !1, items: [], x: 8, y: 8 };
  let n = t, o = (a) => {
  };
  function r() {
    const [a, l] = m.useState(t);
    return m.useEffect(() => (o = (c) => {
      n = c, l(c);
    }, () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ i.jsx(X1, { state: a, onClose: () => o({ ...n, open: !1 }) });
  }
  const s = Ue("context-menu", e, /* @__PURE__ */ i.jsx(r, {}));
  return {
    open(a, l, c) {
      const d = { open: !0, items: a, x: Math.min(window.innerWidth - 240, Math.max(8, l)), y: Math.max(8, c) };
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
const ao = 200, Ev = "assemblash-home-v1";
function Z1() {
  try {
    const e = JSON.parse(localStorage.getItem(Ev) ?? "null");
    return { sort: e?.sort === "name" ? "name" : "modified", templatesOnly: e?.templatesOnly === !0 };
  } catch {
    return { sort: "modified", templatesOnly: !1 };
  }
}
function au(e) {
  return JSON.stringify([e.projects, e.unreadable]);
}
class Q1 {
  state = {
    visible: !1,
    ...Z1(),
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
    const n = t?.projects.some((o) => cc(o) === null);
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
        localStorage.setItem(Ev, JSON.stringify({ sort: n, templatesOnly: o }));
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
    const { query: r, sort: s, templatesOnly: a, limit: l } = this.state, c = t && !r.trim() && s === "modified" && !a && (l === ao || t.projects.length < ao + 1);
    try {
      const d = c ? t : await Ii(r.trim(), l + 1, {
        sort: s,
        templatesOnly: a,
        signal: o.signal
      });
      if (o.signal.aborted) return;
      const f = au(d), p = d.projects.length > l;
      if (f === this.key && p === this.state.more && this.state.list?.projects.length === Math.min(l, d.projects.length)) {
        (this.state.loading || this.state.error) && this.update({ loading: !1, error: null });
        return;
      }
      this.key = f;
      const h = d.projects.length > 0 ? d.projects.some((v) => cc(v) === null) : this.state.legacy;
      this.update({
        list: { projects: d.projects.slice(0, l), unreadable: d.unreadable },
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
class Nv {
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
        const o = ni(t.source, n.signal).then((r) => {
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
function eE(e) {
  return e ? e.consent === null ? u("home.ask") : e.consent === "off" ? u("home.off") : e.latest ? e.newer ? u("home.newer", { version: e.latest }) : u("home.current") : u("home.unchecked") : u("home.unavailable");
}
function tE({ host: e, first: t }) {
  Ae();
  const { agents: n, update: o, fontCount: r, defaultPack: s } = Gy(), a = (l) => l === null ? u("home.unavailable") : ve(l);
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
        /* @__PURE__ */ i.jsx("dd", { id: "home-updates", children: eE(o) })
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "home-connect", children: [
      t && /* @__PURE__ */ i.jsx("p", { children: u("home.mcpHelp") }),
      /* @__PURE__ */ i.jsx(re, { id: "home-copy", type: "button", variant: "default", leftSection: tt("copy"), onClick: e.copyConfig, children: u("home.copy") }),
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
            leftSection: tt("download-simple"),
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
function nE({ host: e }) {
  return /* @__PURE__ */ i.jsxs("section", { className: "home-start", "aria-labelledby": "home-start-title", children: [
    /* @__PURE__ */ i.jsx("h2", { id: "home-start-title", children: u("home.quickStart") }),
    /* @__PURE__ */ i.jsx("div", { className: "home-presets", children: mC.map(({ id: t, preset: n, label: o }) => /* @__PURE__ */ i.jsxs(
      En,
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
const oE = m.memo(function({ project: t, host: n, thumbnails: o, date: r, disambiguate: s }) {
  Ae();
  const { id: a, width: l, height: c, layers: d, modifiedMs: f, version: p, documentId: h } = t, v = t.name || a, g = f == null ? null : new Date(f), y = s && v !== a ? `${v} (${a})` : v, w = m.useRef(null), [x, C] = m.useState(!1), [j, k] = m.useState(!1);
  m.useEffect(() => {
    x && k(!0);
  }, [x]);
  const [N, L] = m.useState(!1), O = u("home.actions", { name: y }), T = cc(t);
  m.useLayoutEffect(() => {
    if (w.current && T) return o.watch(w.current, a, T);
  }, [o, T, a, h, p, f, l, c]);
  const $ = () => n.duplicate(a, t.name ?? null), R = () => n.export(a), B = () => n.open(a), z = () => n.remove(a, t.name ?? null), _ = /* @__PURE__ */ i.jsx(
    mn,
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
      onKeyDown: (D) => {
        D.key === "ArrowDown" && !j && (D.preventDefault(), D.currentTarget.click());
      },
      children: tt("dots-three")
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
        /* @__PURE__ */ i.jsxs(En, { type: "button", className: "home-open", title: y, "aria-label": u("home.open", { name: y }), onClick: B, children: [
          /* @__PURE__ */ i.jsxs("span", { className: "home-preview", children: [
            tt("image-square"),
            /* @__PURE__ */ i.jsx("img", { ref: w, alt: "", decoding: "async" })
          ] }),
          /* @__PURE__ */ i.jsxs("span", { className: "home-caption", children: [
            /* @__PURE__ */ i.jsx("strong", { children: y }),
            /* @__PURE__ */ i.jsxs("span", { className: "home-meta", children: [
              l !== void 0 && c !== void 0 && /* @__PURE__ */ i.jsxs("span", { children: [
                ve(l),
                " × ",
                ve(c),
                " px"
              ] }),
              /* @__PURE__ */ i.jsx("span", { children: Ke("projects.layerCount", d) })
            ] }),
            g && Number.isFinite(g.valueOf()) && /* @__PURE__ */ i.jsx("time", { dateTime: g.toISOString(), children: r.format(g) })
          ] })
        ] }),
        N && /* @__PURE__ */ i.jsx("div", { className: "home-quick", children: /* @__PURE__ */ i.jsx(mn.Group, { "aria-label": O, children: [
          ["open", "folder-open", u("projects.openLabel"), B],
          ["duplicate", "copy", u("home.duplicate"), $],
          ["export", "export", u("export.openButton"), R],
          ["delete", "trash", u("common.delete"), z]
        ].map(([D, V, M, E]) => /* @__PURE__ */ i.jsx(
          mn,
          {
            "data-home-quick": D,
            type: "button",
            tabIndex: -1,
            title: M,
            "aria-label": M,
            variant: "default",
            size: 32,
            onClick: E,
            children: tt(V)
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
            leftSection: tt("copy"),
            children: u("home.useTemplate")
          }
        ),
        /* @__PURE__ */ i.jsx("div", { className: "home-actions", children: x ? /* @__PURE__ */ i.jsxs(Ln, { position: "bottom-end", shadow: "md", opened: j, onChange: k, withinPortal: !0, returnFocus: !0, children: [
          /* @__PURE__ */ i.jsx(Ln.Target, { children: _ }),
          /* @__PURE__ */ i.jsxs(Ln.Dropdown, { children: [
            /* @__PURE__ */ i.jsx(Ln.Item, { "data-home-action": "open", leftSection: tt("folder-open"), onClick: B, children: u("projects.openLabel") }),
            /* @__PURE__ */ i.jsx(Ln.Item, { "data-home-action": "duplicate", leftSection: tt("copy"), onClick: $, children: u("home.duplicate") }),
            /* @__PURE__ */ i.jsx(Ln.Item, { "data-home-action": "rename", leftSection: tt("pencil-simple"), onClick: () => n.rename(a, t.name ?? null), children: u("projects.rename") }),
            /* @__PURE__ */ i.jsx(Ln.Item, { "data-home-action": "export", leftSection: tt("export"), onClick: R, children: u("export.openButton") }),
            /* @__PURE__ */ i.jsx(Ln.Divider, {}),
            /* @__PURE__ */ i.jsx(Ln.Item, { "data-home-action": "delete", leftSection: tt("trash"), color: "red", onClick: z, children: u("common.delete") })
          ] })
        ] }) : _ })
      ]
    }
  );
});
function rE({ model: e, host: t, thumbnails: n, root: o }) {
  Ae();
  const r = m.useSyncExternalStore(e.subscribe, e.snapshot), { visible: s, query: a, sort: l, templatesOnly: c, list: d, more: f, loading: p, error: h, legacy: v } = r, g = m.useRef(!0), y = bo(), w = m.useMemo(() => new Intl.DateTimeFormat(
    y === "pseudo" ? "en" : y,
    { dateStyle: "medium", timeStyle: "short" }
  ), [y]), x = m.useMemo(() => {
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
  }, [s, e, o, a, l, c]), !s) return null;
  const C = d !== null && !d.projects.length && !d.unreadable.length && !h && !p, j = C && !a.trim() && !c, k = !!a.trim() || c;
  return /* @__PURE__ */ i.jsxs("div", { className: "home-content", "data-first-use": j || void 0, children: [
    /* @__PURE__ */ i.jsxs("header", { className: "home-heading", children: [
      /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsx("h1", { children: j ? u("home.welcome") : u("home.title") }),
        j && /* @__PURE__ */ i.jsx("p", { children: u("home.welcomeHelp") })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "home-heading-actions", children: [
        /* @__PURE__ */ i.jsx(v1, {}),
        /* @__PURE__ */ i.jsx(
          re,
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
    /* @__PURE__ */ i.jsx(nE, { host: t }),
    /* @__PURE__ */ i.jsxs("div", { className: "home-columns", children: [
      /* @__PURE__ */ i.jsxs("section", { className: "home-gallery", "aria-labelledby": "home-projects-title", "aria-busy": p, children: [
        /* @__PURE__ */ i.jsxs("div", { className: "home-toolbar", children: [
          /* @__PURE__ */ i.jsx("h2", { id: "home-projects-title", children: u("home.projects") }),
          /* @__PURE__ */ i.jsx(
            Ze,
            {
              id: "home-search",
              type: "search",
              autoComplete: "off",
              leftSection: tt("magnifying-glass"),
              placeholder: u("home.search"),
              "aria-label": u("home.search"),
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
                variant: c ? "light" : "default",
                "aria-pressed": c,
                leftSection: tt(c ? "check" : "squares-four"),
                onClick: () => e.setQuery({ templatesOnly: !c }),
                children: u("home.filter")
              }
            ),
            /* @__PURE__ */ i.jsx(
              xo,
              {
                id: "home-sort",
                "aria-label": u("home.sort"),
                value: l,
                data: [{ value: "modified", label: u("home.modified") }, { value: "name", label: u("home.name") }],
                onChange: (N) => e.setQuery({ sort: N.currentTarget.value === "name" ? "name" : "modified" })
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
          tt(k ? "magnifying-glass" : "folder-open"),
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
          d?.unreadable.map(({ id: N, reason: L }) => /* @__PURE__ */ i.jsxs("article", { className: "home-card home-unreadable", "data-home-unreadable": N, "aria-disabled": "true", children: [
            tt("warning-circle"),
            /* @__PURE__ */ i.jsx("strong", { children: N }),
            /* @__PURE__ */ i.jsx("span", { children: u("projects.unreadable") }),
            /* @__PURE__ */ i.jsx("small", { children: L })
          ] }, N)),
          d?.projects.map((N) => /* @__PURE__ */ i.jsx(
            oE,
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
      /* @__PURE__ */ i.jsx(tE, { host: t, first: j })
    ] })
  ] });
}
function sE(e) {
  Ue("studio-home", e.root, /* @__PURE__ */ i.jsx(rE, { ...e }));
}
function fp(e, t, n) {
  let o = -1, r = -1;
  for (const s of e) {
    if (s.y >= n) break;
    s.y + s.height <= t || (o < 0 && (o = s.index), r = s.index);
  }
  return o < 0 ? null : { first: o, last: r };
}
function aE(e, t) {
  if (!e.length) return null;
  const n = t.y, o = t.y + t.height, r = fp(e, n, o), s = (p) => {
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
  const l = e.length - 1, c = e.findIndex((p) => p.y >= o), d = r ? { first: Math.max(0, r.first - 1), last: Math.min(l, r.last + 1) } : c < 0 ? { first: l, last: l } : { first: Math.max(0, c - 1), last: c }, f = fp(e, n - t.height, o + t.height) ?? d;
  return {
    visible: a,
    near: d,
    mounted: { first: Math.min(d.first, f.first), last: Math.max(d.last, f.last) }
  };
}
function Pv(e, t, n) {
  const o = Math.max(t.x, n.x), r = Math.max(t.y, n.y), s = Math.min(t.x + t.width, n.x + n.width), a = Math.min(t.y + t.height, n.y + n.height);
  if (s <= o || a <= r) return null;
  const l = e.width / t.width, c = e.height / t.height;
  return {
    x: (o - t.x) * l,
    y: (r - t.y) * c,
    width: (s - o) * l,
    height: (a - r) * c
  };
}
function iE(e) {
  const { view: t, window: n, density: o } = e, r = e.zoom * o, s = t.y + t.height / 2, a = ({ slot: f }) => Math.max(0, f.y - s, s - f.y - f.height), l = (f, p) => p !== null && f.index >= p.first && f.index <= p.last, c = [...e.pages].sort((f, p) => a(f) - a(p) || f.slot.index - p.slot.index), d = [[], [], [], []];
  for (const f of c) {
    const { slot: p, shown: h } = f, v = l(p, n.visible);
    if (!v && !l(p, n.near)) continue;
    const g = Vg(f, r), y = { pageId: f.pageId, scale: g, region: null, idle: !v && !e.moving }, w = h.current && h.scale !== null;
    if (e.moving) {
      h.scale === null && d[v ? 0 : 3].push(y);
      continue;
    }
    if (!v) {
      (!w || h.scale !== g) && d[3].push(y);
      continue;
    }
    if (w || d[0].push(y), e.regions && Hg(g, r)) {
      const x = Pv(f, p, t), C = x && qg(f, x, r, Math.round(e.margin * o));
      x && C && !h.sharp(C, x) && d[1].push({ pageId: f.pageId, scale: C.scale, region: C, idle: !1 });
    }
    w && h.scale !== g && d[h.scale < g ? 1 : 2].push(y);
  }
  return d.flat();
}
const lE = 2;
class cE {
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
      if (t.idle ? this.running.size > 0 || !this.quiet() : this.running.size >= lE) break;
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
const Is = [500, 1e3, 2e3, 4e3, 8e3], dE = 100;
class uE {
  failures = /* @__PURE__ */ new Map();
  /** Records a failed request. Returns the time of the next try, or null for none. */
  failed(t, n, o, r) {
    const s = (this.failures.get(t)?.count ?? 0) + 1;
    this.failures.delete(t), this.failures.set(t, { page: n, count: s, at: o + (Is[s - 1] ?? 0), final: r });
    for (const a of this.failures.keys()) {
      if (this.failures.size <= dE) break;
      this.failures.delete(a);
    }
    return this.next(t);
  }
  /** When a request can be sent: 0 for one that has not failed, null for never. */
  next(t) {
    const n = this.failures.get(t);
    return n ? n.final || n.count > Is.length ? null : n.at : 0;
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
const fE = 64 * 1024 * 1024;
class pE {
  entries = /* @__PURE__ */ new Map();
  pages = /* @__PURE__ */ new Map();
  limit;
  createUrl;
  revokeUrl;
  total = 0;
  names = 0;
  constructor(t = {}) {
    this.limit = t.limit ?? fE, this.createUrl = t.createUrl ?? ((n) => URL.createObjectURL(n)), this.revokeUrl = t.revokeUrl ?? ((n) => URL.revokeObjectURL(n));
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
    const l = o ?? this.newName();
    return this.pages.set(t, { version: n, named: o !== void 0, current: l, known: [l] }), this.drop((c) => c.page === t && c.content !== l), l;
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
    const l = { page: t, content: n, scale: o, url: this.createUrl(r), bytes: r.size, image: null };
    this.entries.set(s, l), this.total += l.bytes;
    for (const [c, d] of this.entries) {
      if (this.total <= this.limit || d === l) break;
      this.remove(c, d);
    }
    return l.url;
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
const hE = 132, mE = 96;
function Na(e, t, n, o) {
  const r = document.createElement("button");
  r.type = "button", r.className = `page-stack-button ${e}`;
  const s = document.createElement("i");
  return s.className = `ph ${t}`, s.setAttribute("aria-hidden", "true"), r.append(s), o && r.append(o), r.addEventListener("click", (a) => {
    a.stopPropagation(), n();
  }), r;
}
function ls(e, t) {
  e.title !== t && (e.title = t, e.setAttribute("aria-label", t));
}
function Pa(e, t, n, o, r) {
  e.style.left = `${t}px`, e.style.top = `${n}px`, o !== void 0 && (e.style.width = `${o}px`), r !== void 0 && (e.style.height = `${r}px`);
}
class fn {
  constructor(t, n) {
    this.root = t, this.host = n, this.queue = new cE({
      quiet: () => !n.loading() && this.viewNow?.moving === !1,
      onIdle: () => this.drawState()
    }), this.add = Na("page-add-below", "ph-plus", () => n.addAt(this.layoutNow?.stack.slots.length ?? 0), " ");
  }
  root;
  host;
  store = new pE();
  queue;
  mounted = /* @__PURE__ */ new Map();
  add;
  layoutNow = null;
  viewNow = null;
  retries = new uE();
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
      for (const l of [...this.mounted.values()]) this.unmount(l);
      this.clearRetries(), t && this.store.doubt((l) => l.startsWith(`${t.project}
`));
    }
    if (!t) {
      this.viewNow = null, this.queue.want([], { keep: !0 }), this.root.replaceChildren();
      return;
    }
    this.note(t.project, t.pages, t.active, t.listed);
    const o = new Map(t.stack.slots.map((l) => [l.pageId, l]));
    for (const l of [...this.mounted.values()]) {
      const c = o.get(l.pageId);
      !c || l.ghost === null != (l.pageId === t.active) || l.name === null != (t.stack.slots.length === 1) || l.insert === null != (c.index === t.stack.slots.length - 1) ? this.unmount(l) : this.position(l, c);
    }
    ls(this.add, this.host.text("addTitle", 0));
    const r = this.host.text("add", 0);
    this.add.lastChild.textContent !== r && (this.add.lastChild.textContent = r);
    const s = t.stack.slots[t.stack.slots.length - 1], a = Math.max(140, s?.width ?? t.width);
    Pa(this.add, (t.width - a) / 2, t.stack.addY, a);
  }
  /**
   * States the pages that a project has now. With `listed` they are its page
   * list: each other page of the project is gone and gives its pictures back.
   */
  note(t, n, o, r) {
    const s = /* @__PURE__ */ new Set();
    for (const l of n) {
      const c = fn.key(t, l.pageId);
      if (s.add(c), l.pageId === o && l.revision === void 0) continue;
      const d = this.store.content(c);
      this.store.note(c, l) !== d && this.retries.forget((f) => f === c);
    }
    if (!r) return;
    const a = (l) => l.startsWith(`${t}
`) && !s.has(l);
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
    const r = aE(o, t.rect);
    if (!r) return;
    const s = document.activeElement, a = /* @__PURE__ */ new Set();
    for (const c of o) {
      const d = this.mounted.get(c.pageId);
      (c.index >= r.mounted.first && c.index <= r.mounted.last || d && s !== null && this.nodes(d).some((p) => p.contains(s))) && a.add(c.pageId);
    }
    let l = this.add.parentElement !== this.root;
    for (const c of [...this.mounted.values()])
      a.has(c.pageId) || this.unmount(c);
    for (const c of o)
      !a.has(c.pageId) || this.mounted.has(c.pageId) || (this.mount(c, n), l = !0);
    for (const c of this.mounted.values()) {
      const d = r.visible !== null && c.slot.index >= r.visible.first && c.slot.index <= r.visible.last;
      d && !c.inView && this.retries.seen(fn.key(n.project, c.pageId)), c.inView = d;
    }
    (l || [...this.mounted.values()].some((c) => this.hasActions(c) && !c.actions.parentElement)) && this.order(), this.request(n, t, r);
  }
  /** The stored pixels of a page as it is now, or newer than its page list: the URL and the scale, or null. */
  held(t, n, o) {
    const r = fn.key(t, n), s = this.store.best(r, o), a = this.store.content(r);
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
    return t.name === null || t.slot.width >= hE;
  }
  mount(t, n) {
    const { pageId: o } = t, r = () => this.mounted.get(o)?.slot.index ?? t.index, s = n.stack.slots.length, a = o === n.active;
    let l = null;
    s > 1 && (l = document.createElement("div"), l.className = a ? "page-name active" : "page-name");
    const c = document.createElement("div");
    c.className = "page-actions";
    const d = Na("page-duplicate", "ph-copy", () => this.host.duplicate(o)), f = Na("page-add-after", "ph-plus", () => this.host.addAt(r() + 1));
    c.append(d, f);
    const p = t.index < s - 1 ? Na("page-insert", "ph-plus", () => this.host.addAt(r() + 1)) : null;
    let h = null;
    a || (h = document.createElement("button"), h.type = "button", h.className = "page-ghost", h.dataset.pageId = o, h.addEventListener("click", (g) => {
      g.stopPropagation(), this.host.show(o);
    }));
    const v = { pageId: o, name: l, actions: c, duplicate: d, addAfter: f, insert: p, ghost: h, base: null, region: null, loading: null, slot: t, inView: !1 };
    this.mounted.set(o, v), this.position(v, t);
  }
  position(t, n) {
    const o = this.layoutNow, r = n.y - 34 - (n.pageId === o.active ? o.labelRise : 0);
    t.slot = n;
    const s = n.index + 1;
    if (t.name) {
      const a = this.host.text("name", s);
      t.name.textContent !== a && (t.name.textContent = a), Pa(t.name, n.x, r);
    }
    this.hasActions(t) || t.actions.remove(), ls(t.duplicate, this.host.text("duplicate", s)), ls(t.addAfter, this.host.text("addAfter", s)), t.actions.style.top = `${r}px`, t.actions.style.right = `${o.width - n.x - n.width}px`, t.insert && (ls(t.insert, this.host.text("insert", s)), Pa(t.insert, o.width / 2 - 12, n.y + n.height + 8)), t.ghost && (ls(t.ghost, this.host.text("show", s)), Pa(t.ghost, n.x, n.y, n.width, n.height));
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
      const h = fn.key(r, f.pageId);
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
          sharp: (y, w) => g(f.region) && Math.abs(f.region.scale - y.scale) <= y.scale * 1e-9 && Wg(f.region.region, w, p, 0.5 / y.scale)
        }
      }), f.region && !n.moving && !Pv(p, f.slot, n.rect) && this.dropRegion(f);
    }
    const l = iE({
      pages: s,
      window: o,
      view: n.rect,
      zoom: n.zoom,
      density: n.density,
      moving: n.moving,
      regions: this.host.regions(),
      margin: mE
    }), c = [], d = Date.now();
    for (const f of l) {
      const p = a.get(f.pageId), h = fn.key(r, f.pageId), v = this.store.content(h);
      if (v === null) continue;
      const { region: g, scale: y } = f, w = [h, v, y, ...g ? [g.x, g.y, g.w, g.h] : []].join(`
`), x = this.retries.next(w);
      if (x !== null) {
        if (x > d) {
          this.lookAgain(x);
          continue;
        }
        c.push({
          key: w,
          idle: f.idle,
          run: async (C) => {
            let j;
            try {
              j = await this.host.fetch(r, p, y, g, C);
            } catch (N) {
              if (C.aborted) return;
              const L = this.retries.failed(w, h, Date.now(), this.host.refused(N));
              L !== null && this.lookAgain(L);
              return;
            }
            if (C.aborted) return;
            const k = this.store.answered(h, v, j.revision);
            j.revision !== null && k !== null && k !== this.store.content(h) && this.host.outdated(r), k !== null && (g ? await this.showRegion(f.pageId, h, k, g, j.blob, C) : this.store.put(h, k, y, j.blob) !== null && this.arrived(f.pageId, h));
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
    o?.ghost && this.viewNow && this.layoutNow && n === fn.key(this.layoutNow.project, t) && this.showStored(o, n, this.viewNow);
  }
  /** Shows the best stored image of a page, when it is better than the one that shows. */
  showStored(t, n, o) {
    if (!this.layoutNow.pages.find((p) => p.pageId === t.pageId) || !t.ghost) return;
    const s = o.zoom * o.density, a = this.store.best(n, Math.min(1, s));
    if (!a) return;
    const l = t.base;
    if (l && (l.content === a.content ? l.scale === a.scale : this.store.rank(n, l.content) > this.store.rank(n, a.content)) || l && l.content === a.content && o.moving && l.scale > a.scale || t.loading === a.url) return;
    t.loading = a.url;
    const c = a.image ?? document.createElement("img");
    a.image || (c.alt = "", c.draggable = !1, c.decoding = "async", c.src = a.url, a.image = c);
    const d = { image: c, content: a.content, scale: a.scale }, f = () => {
      t.loading = null, t.base?.image.remove(), t.base = d, t.ghost.prepend(c), this.matchRegion(t);
    };
    if (!l || c.complete) {
      f();
      return;
    }
    c.decode().then(() => !0, () => !1).then((p) => {
      t.loading !== a.url || this.mounted.get(t.pageId) !== t || (p ? f() : t.loading = null);
    });
  }
  async showRegion(t, n, o, r, s, a) {
    const l = URL.createObjectURL(s), c = document.createElement("img");
    c.className = "page-region", c.alt = "", c.draggable = !1, c.src = l;
    const d = await c.decode().then(() => !0, () => !1), f = this.mounted.get(t), p = this.layoutNow?.pages.find((h) => h.pageId === t);
    if (!d || a.aborted || !f?.ghost || !p || !this.store.usable(n, o)) {
      URL.revokeObjectURL(l);
      return;
    }
    c.style.left = `${r.x / p.width * 100}%`, c.style.top = `${r.y / p.height * 100}%`, c.style.width = `${r.w / p.width * 100}%`, c.style.height = `${r.h / p.height * 100}%`, c.dataset.scale = String(r.scale), this.dropRegion(f), f.region = { image: c, content: o, scale: r.scale, region: r, url: l }, f.ghost.append(c), this.matchRegion(f);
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
const gE = {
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
}, vE = {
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
function bE({ title: e, initiallyOpen: t, bodyElement: n }) {
  Ae();
  const o = `section-${e}`, [r, s] = m.useState(() => {
    const c = ps(o);
    return c === "open" || c !== "closed" && t ? e : null;
  }), a = gE[e], l = a ? u(a) : e;
  return /* @__PURE__ */ i.jsx(
    $e,
    {
      value: r,
      onChange: (c) => {
        s(c), Kr(o, c ? "open" : "closed");
      },
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "dock-accordion",
      classNames: { item: "dock-section", control: "dock-section-control", panel: "dock-section-panel", content: "dock-section-content" },
      children: /* @__PURE__ */ i.jsxs($e.Item, { value: e, children: [
        /* @__PURE__ */ i.jsx($e.Control, { children: /* @__PURE__ */ i.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
          /* @__PURE__ */ i.jsx("span", { className: "dock-section-icon", children: /* @__PURE__ */ i.jsx("i", { className: `ph ${vE[e] ?? "ph-sliders-horizontal"}`, "aria-hidden": "true" }) }),
          /* @__PURE__ */ i.jsx(X, { component: "span", className: "dock-section-heading", children: l })
        ] }) }),
        /* @__PURE__ */ i.jsx($e.Panel, { children: /* @__PURE__ */ i.jsx("div", { ref: (c) => {
          c && n.parentElement !== c && c.append(n);
        } }) })
      ] })
    }
  );
}
let yE = 0;
function xE(e, t, n) {
  const o = document.createElement("div");
  o.className = "dock-section-host", e.append(o);
  const r = document.createElement("div");
  r.className = "dock-section-body";
  const s = `inspector-section-${++yE}`, a = Ue(
    s,
    o,
    /* @__PURE__ */ i.jsx(bE, { title: t, initiallyOpen: n, bodyElement: r })
  );
  return {
    body: r,
    destroy() {
      a(), o.remove();
    }
  };
}
const wE = Ei().catch((e) => ({ error: e })), jE = th().catch(() => null), SE = Yy();
function iu(e) {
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
let b = iu(null);
function lu(e) {
  return {
    state: iu(e),
    layerQuery: "",
    historySnapshot: null,
    activeDock: "layers",
    templateDraft: null,
    canvasDrafts: /* @__PURE__ */ new Map(),
    thumbnailRevision: 0
  };
}
const de = new FC(), Ht = new hC(), Or = /* @__PURE__ */ new Map(), Vn = [];
let $c = 0;
Ht.onSettled = (e) => {
  !e.ok && !e.superseded && $c++, Vn.push({
    label: e.label,
    ok: e.ok,
    superseded: e.superseded,
    at: performance.now() - e.waitedMs,
    waitedMs: e.waitedMs,
    ranMs: e.ranMs,
    previewSettledAt: null
  }), Vn.length > 50 && Vn.shift(), Iv();
};
function Dc(e, t) {
  nx(e, t);
}
let Oc = !1, As = !1, Tv = 0, Rv = 0;
function Mv() {
  As = !0, Rv = Tv;
}
let Ta = null;
Ht.onActiveChange = (e, t) => {
  e && !Oc && (As = !1, t || (Ta = Wu() === "error" ? Ku() : null)), Oc = e, !t && (e ? (As || Xy("info"), Dc("ph-circle-notch", "save.working")) : Wu() !== "error" && (Ta !== null && Ku() === Ta && he(""), Ta = null, Dc("ph-check-circle", "save.allChangesSaved")));
};
function kE() {
  for (let e = Vn.length - 1; e >= 0; e--) {
    const t = Vn[e];
    if (t && t.previewSettledAt === null) {
      t.previewSettledAt = performance.now();
      break;
    }
  }
  Iv();
}
const CE = new URLSearchParams(window.location.search).has("perf");
window.__assemblashPerf = Vn;
function Iv() {
  if (!CE) return;
  let e = document.getElementById("assemblash-perf");
  e || (e = document.createElement("div"), e.id = "assemblash-perf", e.setAttribute(
    "style",
    "position:fixed;bottom:8px;left:8px;z-index:9999;font:11px/1.5 ui-monospace,monospace;background:rgba(0,0,0,.82);color:#eee;padding:6px 9px;border-radius:6px;pointer-events:none;white-space:pre"
  ), document.body.append(e));
  const t = Vn[Vn.length - 1], n = t && t.previewSettledAt !== null ? `${Math.round(t.previewSettledAt - t.at)}ms` : "…";
  e.textContent = t ? `${t.label}: waited ${t.waitedMs}ms, ran ${t.ranMs ?? "–"}ms, settled ${n}
queue ${Ht.size}, records ${Vn.length}` : "no interactions yet";
}
const cu = "#3366cc";
function EE(e) {
  return typeof e == "string" ? e : null;
}
const Av = "#111111", Lv = 2, NE = ["rect", "ellipse"];
function PE(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.shape;
    if (typeof n == "string") return n;
  }
  return null;
}
function pp(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
function TE(e) {
  if (e.type !== "image") return null;
  const t = e.crop;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t, o = n.x, r = n.y, s = n.width, a = n.height;
    if (typeof o == "number" && typeof r == "number" && typeof s == "number" && typeof a == "number")
      return { x: o, y: r, width: s, height: a };
  }
  return null;
}
function RE(e) {
  return e.type !== "image" && e.type !== "svg" ? null : (b.document?.assets ?? []).find((t) => t.id === e.asset) ?? null;
}
let Lt = null, du = 0, yt = null, $o = [], gn = null, Ls = null;
function Z(e) {
  const t = document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function hp(e) {
  const t = document.createElement("span");
  return t.dataset.i18n = e, t.textContent = u(e), t;
}
const ct = PC(), kr = h1(Z("command-palette-root"));
let $s = "", hn = null, zr = "layers";
const ME = C1(Z("structure-panel"), {
  document: null,
  selectedIds: [],
  query: $s,
  history: hn,
  dock: zr
}, {
  setQuery(e) {
    $s = e, Pt();
  },
  select(e, t) {
    b.selection = t ? b.selection.includes(e) ? b.selection.filter((n) => n !== e) : [...b.selection, e] : [e], Pt(), at(), ut(), window.matchMedia("(max-width: 720px)").matches && Os()?.type !== "text" && Mn(!1);
  },
  toggleVisibility(e) {
    const t = b.document && Fe(Re(b.document)).find((n) => n.layer.id === e)?.layer;
    t && ge(t.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: e, visible: t.visible === !1 });
  },
  toggleLocked(e) {
    const t = b.document && Fe(Re(b.document)).find((n) => n.layer.id === e)?.layer;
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
    b.selection.length < 2 || ge("group", { op: "group", ids: [...b.selection] });
  },
  deleteSelection() {
    Vs();
  },
  undo() {
    S.undo.click();
  },
  redo() {
    S.redo.click();
  },
  showDock(e) {
    Eo(e);
  },
  contextMenu(e, t, n) {
    at(), ut(), Hs(t, n);
  }
});
function $v() {
  return S.canvas.dataset.view !== "moving" && S.canvas.dataset.view !== "loading" && !b.drag && !yt && !b.editingText && !S.overlay.querySelector(".selection-marquee");
}
Px($v);
Tx(() => Ht.active);
const $t = J1(Z("context-menu-root")), S = {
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
}, uu = qk(Z("selection-tools-root"), S.stageViewport, ts);
Jy(
  S.statusChromeRoot,
  (e) => {
    Uv(e);
  },
  (e) => {
    nh(Vv, e), lh(null);
  }
);
Zy(Z("agents-indicator-root"));
const Co = HC({
  openProject: (e) => ki(e),
  search: () => {
    He("search", async () => {
      await Nl(void 0, !0);
    });
  },
  openPageSet: (e) => {
    qt(), He("open page set", () => RN(e));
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
const IE = yC(), Dv = jC();
function na(e, t, n, o) {
  IE.request(e, t, n, o);
}
function he(e, t = "info") {
  Qy(e, t);
}
const co = { families: [], faces: [] };
let qa = null;
const ro = /* @__PURE__ */ new Map();
let mp = "";
async function He(e, t, n = !1) {
  await Ht.enqueue({
    label: e,
    coalesceKey: null,
    background: n,
    run: async () => {
      const o = gt();
      try {
        await t();
      } catch (r) {
        const s = r instanceof Li;
        throw o && ft(o) && (s || r instanceof Ie && r.code === "versionConflict") && await jt().then(() => {
          s && (r.pageRead = !0);
        }, () => {
        }), r;
      }
    },
    onError: (o) => Ut(e, o)
  });
}
function gt() {
  return b.project && b.document ? { project: b.project, document: b.document.id } : null;
}
function ft(e) {
  return b.project === e.project && b.document?.id === e.document;
}
function et(e) {
  const t = nt.get(e.project);
  return t ? px(t, e.document) : Zo(e.project) === e.document ? e.document : null;
}
function Ov(e) {
  if (b.project !== e) throw new Ie("editNotSent", "edit not sent", null);
}
function AE(e) {
  if (Ov(e.project), b.document && ft(e)) return b.document;
  throw new Ie("editNotSentPage", "edit not sent", null);
}
function Ho(e, t, n = gt(), o) {
  return n ? ca(e, la(n, []), t, { done: o }) : Promise.resolve(!1);
}
const LE = {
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
  pageNotSupported: "pages.generatedRootOnly"
};
function Jr(e) {
  const t = Fg(e);
  if (t) return t;
  const n = LE[e.code];
  return n ? u(n) : `${e.message} (${e.code})`;
}
function zv(e) {
  return u(e.pageRead ? "errors.connectionCut" : "errors.connectionCutUnknown");
}
function Ut(e, t) {
  Mv(), Dc("ph-warning-circle", "save.needsAttention"), t instanceof Ie ? he(Jr(t), "error") : t instanceof Iu ? he(u("fonts.noneInstalled"), "error") : t instanceof ih ? he(dv(t), "error") : t instanceof Li ? he(zv(t), "error") : he(u("errors.unexpected", { message: String(t) }), "error");
}
Z("add-template-section").append(Z("templates-mantine-mount"));
const Gn = KC({
  project: () => b.project,
  document: () => b.document,
  say: he,
  guard: es,
  refresh: () => jt()
}), vn = new Q1(), js = new Nv(S.canvasEmpty), Fr = pC({
  project: () => b.project,
  document: () => b.document,
  say: he,
  guard: He,
  refresh: () => jt(),
  fontsChanged: (e) => {
    ox(e.families.length);
    const t = JSON.stringify(e);
    qa !== null && qa !== t && (js.invalidate(), zo.invalidate()), qa = t, co.families = [...e.families], co.faces = [...e.faces], ut();
  }
}, Z("fonts-mantine-mount")), $E = Fr.reload().catch(() => {
  qa = "";
}), Fv = zk({
  project: () => b.project,
  document: () => b.document,
  pageSet: () => {
    const e = de.active?.group;
    return e ? { set: e.set, count: e.count } : null;
  },
  say: he,
  guard: He
}), _v = vC({
  create: async (e, t, n, o) => {
    let r = !1;
    return await He("create", async () => {
      Lu() && (await sx(e, t, n, o, e), r = !0, await Jb(e) && he(u("projects.created", { id: e })));
    }), r;
  }
}), zc = nk({ say: he });
sE({
  root: S.canvasEmpty,
  model: vn,
  thumbnails: js,
  host: {
    create: (e) => _v.open(e),
    open: ki,
    duplicate: $u,
    rename: Qb,
    remove: ey,
    export: (e) => {
      He("export project", async () => {
        await ha(e), de.active?.id === e && b.project === e && b.document && Fv.open();
      });
    },
    fonts: () => {
      He("fonts", () => Go());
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
  ct.isOpen() && ct.close();
}, { capture: !0 });
const Bv = "assemblash-follow-v1";
function Ds() {
  return sh(Bv) !== "off";
}
function DE(e = "settings-agents") {
  S.settingFollow.checked = Ds();
  const t = bo(), n = t === "pseudo" ? "en" : t;
  S.settingLanguage.value = n, ct.open(e, { follow: Ds(), language: n });
}
S.settings.addEventListener("click", () => DE());
S.settingLanguage.value = bo();
S.settingLanguage.addEventListener("change", () => {
  mw(S.settingLanguage.value);
});
fw(() => {
  sr();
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
  e && (S.canvasImage.alt = u("canvas.previewAlt", { name: e })), b.document && (S.version.textContent = ve(Te(b.document)), pd(
    `${ve(Math.round(b.document.canvas.width))} × ${ve(Math.round(b.document.canvas.height))}`
  ), Ur());
});
S.settingFollow.addEventListener("change", () => {
  nh(Bv, S.settingFollow.checked ? "on" : "off"), S.settingFollow.checked && Fn(!0);
});
S.settingsFontsOpen.addEventListener("click", () => {
  ct.close(), He("fonts", () => Go(!0));
});
const Vv = "assemblash-update-banner-v1";
async function Hv() {
  let e;
  try {
    e = await Xp();
  } catch {
    return;
  }
  fu(e);
}
function fu(e) {
  Sn.status(e), lx(e), S.settingUpdateCheck.checked = e.consent === "notify", cx(e.consent === null);
  const t = sh(Vv), n = e.newer && !!e.latest && t !== e.latest;
  lh(n && e.latest ? {
    version: e.latest,
    text: u("updates.versionAvailable", { latest: e.latest, current: e.current }),
    notesUrl: e.notesUrl ?? null
  } : null);
}
async function Uv(e) {
  try {
    const t = await rx(e);
    fu(t), he(t.consent === "notify" ? u("updates.checkOn") : u("updates.checkOff"));
  } catch (t) {
    Ut(u("updates.saveChoiceFailed"), t), Hv();
  }
}
S.settingUpdateCheck.addEventListener("change", () => {
  Uv(S.settingUpdateCheck.checked ? "notify" : "off");
});
S.settingsForm.addEventListener("submit", (e) => {
  e.submitter?.value === "cancel" && ct.close();
});
function Os() {
  if (!b.document || b.selection.length !== 1) return null;
  const e = b.selection[0];
  return Fe(Re(b.document)).find(({ layer: t }) => t.id === e)?.layer ?? null;
}
function Zt() {
  if (!b.document) return [];
  const e = new Set(b.selection);
  return Fe(Re(b.document)).map(({ layer: t }) => t).filter((t) => e.has(t.id));
}
function _r(e, t = !1) {
  const n = ti(e);
  if (n && (!t || e.protected || e.readOnly)) return n;
  if (!b.document) return null;
  const o = Fe(Re(b.document));
  let r = o.find((s) => s.layer.id === e.id)?.parent;
  for (; r; ) {
    const s = o.find((l) => l.layer.id === r);
    if (!s) break;
    const a = ti(s.layer);
    if (a) return a;
    r = s.parent;
  }
  return null;
}
function dt(e) {
  return _r(e) === null;
}
function Fc() {
  if (!b.document || b.selection.length === 0) return !1;
  const e = Fe(Re(b.document)), t = new Set(b.selection);
  return b.selection.every((n) => {
    const o = e.find((s) => s.layer.id === n);
    if (!o || !dt(o.layer) || !xu(e, o.parent) || o.layer.transform.width <= 0 || o.layer.transform.height <= 0) return !1;
    let r = o.parent;
    for (; r; ) {
      if (t.has(r)) return !1;
      r = e.find((s) => s.layer.id === r)?.parent ?? null;
    }
    return !0;
  });
}
function OE(e, t) {
  let n = 0, o = { x: 0, y: 0 };
  const r = () => {
    window.clearTimeout(n), n = 0;
  };
  e.addEventListener("pointerdown", (s) => {
    s.pointerType !== "touch" && s.pointerType !== "pen" || (o = { x: s.clientX, y: s.clientY }, n = window.setTimeout(() => {
      Hs(o.x, o.y), navigator.vibrate?.(20);
    }, 550));
  }), e.addEventListener("pointermove", (s) => {
    Math.hypot(s.clientX - o.x, s.clientY - o.y) > 8 && r();
  }), e.addEventListener("pointerup", r), e.addEventListener("pointercancel", r);
}
let gp = null, _c;
const qv = "assemblash-pan-hint-v1";
function zE() {
  try {
    return window.sessionStorage.getItem(qv) !== null;
  } catch {
    return !1;
  }
}
function FE() {
  window.clearTimeout(_c), S.canvasHints.hidden = !0;
  try {
    window.sessionStorage.setItem(qv, "panned");
  } catch {
  }
}
function _E() {
  !b.project || gp === b.project || zE() || (gp = b.project, S.canvasHints.hidden = !1, window.clearTimeout(_c), _c = window.setTimeout(() => {
    S.canvasHints.hidden = !0;
  }, 5e3));
}
let Wa = 0;
async function jt(e = null, t = !1) {
  const n = b.project;
  if (!n) return;
  const o = ++Wa, r = await hl(n, e);
  if (o !== Wa || b.project !== n) return;
  const s = await (t ? Ws : vd)(n, r);
  o !== Wa || b.project !== n || VE(n, s);
}
const nt = /* @__PURE__ */ new Map(), Wv = new dx();
let zs = !1;
function vp(e, t) {
  return JSON.stringify(e?.pages.map((n) => n.pageId === t ? [n.pageId] : [n.pageId, n.width, n.height, n.revision ?? n.version]) ?? null);
}
async function hl(e, t = null) {
  const n = Wv.start(e);
  let o;
  try {
    o = await Kp(e);
  } catch (d) {
    throw n(!1), d;
  }
  const r = e === b.project ? b.document?.id ?? null : null, s = vp(nt.get(e), r);
  n(!0) && (nt.set(e, o), ud(e, o?.root ?? null), o && r && Ct.note(e, o.pages, r, !0));
  const a = nt.get(e) ?? null, l = t !== null && a?.pages.some((d) => d.pageId === t), c = ux(a, l ? t : Zo(e) ?? fd(e));
  return e === b.project && (r && Ks(e, et({ project: e, document: r })), gi(), Kv(), r && !S.canvas.hidden && !wt && vp(a, r) !== s && Ur()), c;
}
function Zr(e, t = 0) {
  hl(e).then((n) => {
    e !== b.project || !b.document || (n !== Zo(e) ? He("follow pages", () => jt(), !0) : ma && BE(e, b.document.id));
  }).catch((n) => {
    t === 0 && Ut("pages", n);
    const o = Bo(n) ? void 0 : Is[t];
    o !== void 0 && window.setTimeout(() => {
      e === b.project && Zr(e, t + 1);
    }, o);
  });
}
let bp = null;
function BE(e, t) {
  const n = nt.get(e)?.pages.find((r) => r.pageId === t)?.revision, o = `${e}
${t}
${n}`;
  n === void 0 || bp === o || (bp = o, Fn(!1, { project: e, documentId: t }));
}
function Ss() {
  Ct.doubt(), b.project && nt.get(b.project) && Zr(b.project);
}
function pu(e) {
  Ct.forget(e), nt.delete(e), Wv.release(e), ud(e, null), Ks(e, null);
}
function VE(e, t) {
  b.document && b.document.id !== t.id && (UE(t.id), zt?.keep(), b.drag && Bs(b.drag), b.drag = null, b.selection = [], _t());
  const n = et({ project: e, document: t.id });
  Ks(e, n), fd(e) !== n && $i(e, n), or(t, !0), gi();
}
function Kv() {
  if (!b.project) return;
  const e = nt.get(b.project);
  e ? (S.undo.disabled = !e.canUndo, S.redo.disabled = !e.canRedo) : hn && (S.undo.disabled = hn.position === 0, S.redo.disabled = hn.position >= hn.head);
}
function HE(e, t) {
  const n = nt.get(e) ?? null;
  nt.set(t, n), ud(t, n?.root ?? null), Ks(t, Zo(e)), $i(t, fd(e));
}
function mo() {
  const e = b.project ? nt.get(b.project) : null;
  return e ? e.pages.map((t) => t.pageId) : b.document ? [b.document.id] : [];
}
function kn() {
  return b.project ? Zo(b.project) ?? nt.get(b.project)?.root ?? b.document?.id ?? null : null;
}
function gi() {
  const e = b.project ? nt.get(b.project) ?? null : null, t = b.project ? Zo(b.project) : null;
  vx({
    index: bx(e, t),
    count: e ? Math.max(e.pages.length, 1) : 1,
    busy: zs,
    open: !!(b.project && b.document)
  });
}
function ml() {
  const e = b.project ? nt.get(b.project) : null, t = b.document;
  return e?.pages.some((n) => n.pageId === t?.id) ? e.pages : t ? [{ pageId: t.id, width: t.canvas.width, height: t.canvas.height, version: Te(t) }] : [];
}
function Gv(e) {
  if (!b.document) return { left: 0, right: 0, top: 0, bottom: 0 };
  const t = window.devicePixelRatio || 1, { extents: n } = gd(ml(), b.document.id, e, e.scale, t), o = (r) => Math.ceil(r * t - 1e-6) / t;
  return { left: o(n.side), right: o(n.side), top: o(n.top), bottom: o(n.bottom) };
}
function Yv(e, t) {
  return { left: e.left + t.left, right: e.right + t.right, top: e.top + t.top, bottom: e.bottom + t.bottom };
}
function UE(e) {
  const t = kn();
  if (!b.document || !t || t === e || S.canvas.hidden) return;
  if (Pn(), ua(), b.zoom === null || !b.pan || !Do) {
    b.pan = null;
    return;
  }
  const n = gd(ml(), t, Do, Do.scale, window.devicePixelRatio || 1).slots.find((o) => o.pageId === e);
  n && (b.pan = { x: b.pan.x + n.x, y: b.pan.y + n.y });
}
const Ct = new fn(S.pageStack, {
  fetch: (e, t, n, o, r) => oh(
    _o(e, t.version, n, { pageId: t.pageId, encode: "fast", ...o ? { region: o } : {} }),
    r
  ),
  outdated: (e) => Zr(e),
  refused: Bo,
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
    es("show page", () => mu(e), !1);
  },
  duplicate: (e) => {
    zs || ob(e);
  },
  addAt: (e) => {
    zs || nb(e > 0 ? mo()[e - 1] ?? null : null);
  },
  regions: () => Br,
  loading: () => ra.pendingKey !== null || Dn.pendingKey !== null
});
function Xv(e) {
  const t = b.document;
  if (!b.project || !t) {
    Ct.layout(null);
    return;
  }
  const n = ml(), o = gd(n, t.id, e, e.scale, window.devicePixelRatio || 1), r = n === nt.get(b.project)?.pages, s = Xo().bleed ? (Ex(t.canvas)?.top ?? 0) * e.scale : 0, a = s >= 4 && s <= 36 ? s : 0;
  Ct.layout({ project: b.project, pages: n, listed: r, active: t.id, stack: o, width: e.width, labelRise: a });
}
function Qr(e = wt !== null || go !== 0) {
  if (!b.document || S.canvas.hidden || !On) return;
  const t = wt, n = t ? t.zoom / t.from : 1, o = t ? {
    x: (t.view.left - t.left - t.x) / n,
    y: (t.view.top - t.top - t.y) / n,
    width: t.view.width / n,
    height: t.view.height / n
  } : { x: On.left - Uo.x, y: On.top - Uo.y, width: Uc.width, height: Uc.height };
  Jv.draw(b.document.canvas, {
    x: -o.x * n,
    y: -o.y * n,
    scale: vi * n,
    width: o.width * n,
    height: o.height * n
  }), Ct.look({ rect: o, zoom: vi * n, density: window.devicePixelRatio || 1, moving: e }), Yn.viewChanged(), b.drag?.moved && Hr(b.drag);
}
const Jv = new ex(Z("rulers"), Z("page-marks"));
function Zv() {
  S.workspace.classList.toggle("show-rulers", Xo().rulers);
}
Zv();
Jp(() => {
  Zv(), Do && Xv(Do), Qr(), Fs();
});
let Bc = null, Io = null;
const uo = document.createElement("div");
uo.id = "guide-readout";
uo.setAttribute("aria-hidden", "true");
uo.hidden = !0;
document.body.append(uo);
function hu(e) {
  return Io && ft(Io.target) ? { ...e.canvas, guides: Io.list } : e.canvas;
}
function Qv(e, t) {
  return document.elementsFromPoint(e, t).find((n) => n instanceof HTMLElement && n.matches(".layer-hitbox, #overlay")) ?? null;
}
const Yn = new ZC({
  target: gt,
  isShown: (e) => ft(e) && !S.canvas.hidden,
  page(e) {
    const t = S.canvas.getBoundingClientRect();
    if (!b.document || t.width === 0) return null;
    const { width: n, height: o } = b.document.canvas;
    return e === "vertical" ? { from: t.left, scale: t.width / n, size: n } : { from: t.top, scale: t.height / o, size: o };
  },
  overRuler(e, t, n) {
    if (!Xo().rulers) return !1;
    const o = Z("rulers").getBoundingClientRect();
    return e === "vertical" ? t < o.left + Yu : n < o.top + Yu;
  },
  capture(e, t) {
    try {
      t ? S.canvas.setPointerCapture(e) : S.canvas.hasPointerCapture(e) && S.canvas.releasePointerCapture(e);
    } catch {
    }
  },
  draw(e) {
    Bc = e, Fs();
  },
  commit(e, t) {
    const n = eb(e, t);
    n && Ut("edit guides", n);
  },
  click(e) {
    const t = Qv(e.clientX, e.clientY);
    if (t?.matches(".layer-hitbox")) {
      const { clientX: n, clientY: o, shiftKey: r, ctrlKey: s, metaKey: a } = e;
      t.dispatchEvent(new PointerEvent("pointerdown", { bubbles: !0, cancelable: !0, clientX: n, clientY: o, shiftKey: r, ctrlKey: s, metaKey: a }));
    } else b.selection.length && !e.shiftKey && !e.ctrlKey && !e.metaKey && (b.selection = [], Pt(), ut(), at());
  }
});
function eb(e, t) {
  if (b.document && ft(t))
    try {
      const o = Rx(e, hu(b.document));
      Io = { target: t, list: o };
    } catch (o) {
      if (o instanceof ih) return o;
      throw o;
    }
  const n = Io;
  return e.kind === "add" && !Xo().guides && Mi("guides"), Fs(), ge("edit guides", (o) => fx(e, o.canvas), void 0, t).finally(() => {
    Io === n && (Io = null, Fs());
  }), null;
}
function Fs() {
  S.overlay.querySelectorAll(".guide-grip").forEach((c) => c.remove());
  const e = b.document, t = gt();
  if (uo.hidden = !Bc, !e || !t) return Jf(null);
  const n = hu(e), o = ld(n), r = Bc, s = r?.guide ? o.filter((c) => JSON.stringify(c) !== JSON.stringify(r.guide)) : o;
  Jv.drawGuides(n, s, r && r.position !== null ? { axis: r.axis, position: r.position } : null), r && (uo.textContent = r.position !== null ? u("guides.readout", { position: ve(r.position) }) : u(r.guide ? "guides.releaseRemoves" : "guides.releaseCancels"), uo.style.left = `${r.pointer.x + 14}px`, uo.style.top = `${r.pointer.y + 14}px`);
  const { rulers: a, guides: l } = Xo();
  if (a && l) {
    const c = S.overlay.querySelector(".handle-box");
    for (const d of s.filter((f) => cd(n, f))) {
      const f = document.createElement("div");
      f.className = `guide-grip guide-grip-${d.axis}`, f.dataset.position = String(d.position), f.style.setProperty("--at", ph(n, d)), f.append(document.createElement("span")), f.addEventListener("pointerdown", (p) => Yn.begin(p, d.axis, d));
      for (const p of ["dblclick", "contextmenu"])
        f.addEventListener(p, (h) => {
          if (!(h instanceof MouseEvent)) return;
          h.preventDefault(), h.stopPropagation();
          const { clientX: v, clientY: g } = h;
          Qv(v, g)?.dispatchEvent(new MouseEvent(p, { bubbles: !0, cancelable: !0, clientX: v, clientY: g }));
        });
      S.overlay.insertBefore(f, c);
    }
  }
  Jf({ page: `${t.project}:${t.document}`, canvas: n });
}
Z("rulers").addEventListener("pointerdown", (e) => {
  const t = e.target instanceof Element ? e.target.closest(".ruler") : null;
  t && Yn.begin(e, t.classList.contains("ruler-top") ? "horizontal" : "vertical", null);
});
async function es(e, t, n = !0) {
  const o = b.project;
  o && (Gc += Number(n), await He(e, async () => {
    Ov(o), await t(o);
  }).finally(() => {
    Gc -= Number(n);
  }));
}
const Vc = /* @__PURE__ */ new Set();
function tb(e, t, n) {
  for (const o of Vc)
    o.project === e && o.pages.join() === t.join() && (o.pages = n);
}
function oa(e, t) {
  if (!b.project) return;
  const n = { project: b.project, pages: mo() };
  Vc.add(n), es(e, async (o) => {
    try {
      const r = t(n.pages, o);
      if (!r) return;
      zs = !0, gi();
      const s = n.pages, a = await Zx(o, await r.change, s);
      tb(o, s, a.pages), await jt(r.show(a)), he(r.message(a));
    } finally {
      Vc.delete(n), zs = !1, gi();
    }
  });
}
function nb(e) {
  oa("add page", (t) => ({
    change: { action: "insert", at: e === null ? 0 : t.indexOf(e) + 1 },
    show: (n) => n.pageIds[0] ?? null,
    message: (n) => u("pages.added", { index: rb(n, n.pageIds[0]) })
  }));
}
function ob(e) {
  oa("duplicate page", () => ({
    change: { action: "duplicate", pageId: e },
    show: (t) => t.pageIds[0] ?? null,
    message: (t) => u("pages.duplicated", { index: rb(t, t.pageIds[0]) })
  }));
}
async function mu(e) {
  if (!b.project) return;
  await jt(e, !0);
  const n = mo();
  he(u("pages.shown", { index: n.indexOf(kn() ?? "") + 1, count: n.length }));
}
function rb(e, t) {
  return t ? e.pages.indexOf(t) + 1 : 0;
}
const Hn = document.createElement("input");
Hn.type = "file";
Hn.multiple = !0;
Hn.accept = "image/png,image/jpeg,image/webp,image/gif";
Hn.hidden = !0;
document.body.append(Hn);
Hn.addEventListener("change", () => {
  const e = [...Hn.files ?? []];
  if (Hn.value = "", !e.length) return;
  const t = kn();
  t && oa("add images as pages", (n, o) => ({
    change: (async () => {
      const r = [];
      for (const s of e) r.push((await id(o, et({ project: o, document: t }), s)).asset.id);
      return { action: "insertImages", assets: r, at: n.indexOf(t) + 1 };
    })(),
    show: (r) => r.pageIds[0] ?? null,
    message: (r) => Ke("pages.imagesAdded", r.pageIds.length)
  }));
});
Mx({
  previous: () => xp(-1),
  next: () => xp(1),
  // These name the page that the person saw, also when the action waits.
  add: () => nb(kn()),
  duplicate: () => {
    const e = kn();
    e && ob(e);
  },
  addImages: () => Hn.click(),
  moveUp: () => yp(-1),
  moveDown: () => yp(1),
  remove: () => {
    const e = kn();
    e && qE(e);
  }
});
function qE(e) {
  oa("remove page", (t, n) => {
    const o = t.indexOf(e), r = nt.get(n);
    if (!r || o < 0) throw new Ie("pageListChanged", "the page is not in the list", null);
    if (!window.confirm(u("pages.removeConfirm", { index: o + 1 }))) return null;
    const s = e === kn() ? ew(r, e) : null;
    return { change: { action: "remove", pageId: e }, show: () => s, message: () => u("pages.removed") };
  });
}
function yp(e) {
  const t = kn();
  t && oa("move page", (n) => {
    const o = n.indexOf(t), r = o + e;
    return o < 0 || r < 0 || r >= n.length ? null : { change: { action: "move", pageId: t, to: r }, show: () => t, message: () => u("pages.moved", { index: r + 1 }) };
  });
}
function xp(e) {
  es("show page", async () => {
    const t = mo()[mo().indexOf(kn() ?? "") + e];
    t && await mu(t);
  }, !1);
}
function or(e, t = !1) {
  b.document && e.id !== b.document.id && (qo(), ji?.());
  const n = document.activeElement;
  b.selection.length && n instanceof HTMLElement && [S.inspector, S.advancedInspector, S.positionFields].some((c) => c.contains(n)) && n.blur(), br && Te(e) === br.version && (br.revision ?? Vt(e)) === Vt(e) && mb(br.from, yn(e)), e !== wp && (wp = e, Cn += 1, mh());
  const o = b.document;
  b.document = e, wu(e), Yn.pageChanged(), xv(e);
  const r = o !== e && (!o || Te(o) !== Te(e) || JSON.stringify(o) !== JSON.stringify(e));
  b.project && nt.get(b.project)?.pages.find((c) => c.pageId === e.id)?.revision === void 0 && Ct.store.note(fn.key(b.project, e.id), { version: Te(e) }, r && o?.id === e.id), de.active && r && (de.active.record.thumbnailRevision++, sn()), ch(b.project, e), b.selection = b.selection.filter(
    (c) => Fe(Re(e)).some(({ layer: d }) => d.id === c)
  ), S.version.textContent = ve(Te(e)), S.canvasEmpty.hidden = !0, S.canvas.hidden = !1, S.canvasControlsRoot.hidden = !1, ed && (ed = !1, So(!0, !1)), _E(), pd(
    `${ve(Math.round(e.canvas.width))} × ${ve(Math.round(e.canvas.height))}`
  ), b.slots = e.slots ?? [];
  const { drag: s } = b;
  (gn !== null || s && r) && Te(e) !== gn && (_t(), s && (s.previewActive = !1, s.adoptedDelta = void 0));
  const a = `${b.project ?? ""}
${e.canvas.width}
${e.canvas.height}`, l = a !== qc;
  qc = a, YE(e), Ur(), vu(), l ? Xn() : bu(), Pt(), at(), Sb(), zt?.form.isConnected && !b.selection.length && zt.target.project === b.project && zt.target.document === e.id ? zt.follow(e) : ut(), sb(t);
}
function sb(e = !1) {
  !e && b.project && nt.get(b.project) && Zr(b.project), WE().catch((t) => Ut("presets", t)), lN().catch((t) => Ut("history", t));
}
let Hc = 0;
async function WE() {
  if (!b.project) return;
  const e = ++Hc, t = await xx(b.project);
  e === Hc && (b.presets = t);
}
const KE = 110, ab = 96, GE = 96;
let wt = null, Un = 0, go = 0, vi = 1, Uo = { x: 0, y: 0 }, gu = null, Uc = { width: 0, height: 0 }, Do = null, On = null, qc = null;
function pn() {
  S.canvas.dataset.view = wt !== null || go !== 0 ? "moving" : ra.pendingKey !== null || Dn.pendingKey !== null ? "loading" : "settled";
}
function ib() {
  pn(), Ct.pump();
}
const ra = new Bg({ onIdle: ib }), Dn = new Bg({ onIdle: ib });
let cs = 0, bi = null, Cn = 0, wp = null, Br = !1, jp = null, vs = null, qn = null, Oo = null, Ka = null;
async function lb() {
  await Promise.all([ra.idle(), Dn.idle(), Ct.idle()]);
}
function YE(e) {
  if (!b.project) return;
  const t = fn.key(b.project, e.id);
  if (Ka === t) return;
  const n = Ka !== null;
  if (Ka = t, !n) return;
  Vr(), yi(null), qn = null;
  const o = Ct.held(b.project, e.id, rr());
  o && (yi(o.url), qn = { project: b.project, revision: Cn, scale: o.scale });
}
function yi(e) {
  const t = S.canvasImage.src;
  e === null ? S.canvasImage.removeAttribute("src") : S.canvasImage.src = e, t.startsWith("blob:") && t !== e && !Ct.store.owns(t) && URL.revokeObjectURL(t);
}
function vu(e = 0) {
  if (!b.project || !b.document) return;
  const t = b.project, n = Te(b.document), o = Cn, r = rr(), s = ml().length > 1 ? fn.key(t, b.document.id) : null, a = s === null ? null : Ct.store.content(s);
  bi = r, cs += 1;
  const l = cs;
  ra.request(`${t}
${n}
${r}
${cs}`, async (c) => {
    let d;
    try {
      d = await oh(_o(t, n, r, { encode: "fast" }), c);
    } catch (g) {
      if (c.aborted || dh(g)) return;
      e === 0 && Ut("preview", g);
      const y = Bo(g) ? void 0 : Is[e];
      if (y === void 0) {
        cs === l && !Bo(g) && (bi = null);
        return;
      }
      window.setTimeout(() => {
        cs === l && b.project === t && Cn === o && vu(e + 1);
      }, y);
      return;
    }
    const f = b.document;
    if (c.aborted || b.project !== t || !f || Cn !== o)
      return;
    const { blob: p, revision: h } = d, v = s !== null && a !== null ? Ct.store.answered(s, a, h) : null;
    yi((s !== null && v !== null ? Ct.store.put(s, v, r, p) : null) ?? URL.createObjectURL(p)), qn = { project: t, revision: o, scale: r }, !b.drag && (gn === null || n >= gn) && _t(), S.canvasImage.dataset.previewName = f.name ?? t, S.canvasImage.alt = u("canvas.previewAlt", { name: f.name ?? t }), Oo && !db() && Vr(), ub(), kE();
  }), pn();
}
function XE() {
  !b.document || rr() === bi || vu();
}
function ts() {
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
function sa(e = ts()) {
  if (!b.document) return 1;
  const t = Math.max(1, S.stageViewport.clientWidth - e.left - e.right), n = Math.max(1, S.stageViewport.clientHeight - e.top - e.bottom);
  return Math.min(
    t / b.document.canvas.width,
    n / b.document.canvas.height,
    1
  );
}
function aa() {
  return b.zoom ?? sa();
}
function rr() {
  if (!b.document) return 1;
  const e = Math.max(1, window.devicePixelRatio || 1);
  return Vg(b.document.canvas, aa() * e);
}
function cb() {
  return vi * (window.devicePixelRatio || 1);
}
function db() {
  return !Br || !b.document || S.canvas.hidden ? !1 : Hg(rr(), cb());
}
function Vr() {
  const e = Oo;
  Oo = null, e && (e.image.remove(), URL.revokeObjectURL(e.url));
}
function ub() {
  const e = Oo;
  if (!e) return;
  const t = b.document !== null && e.project === b.project && e.revision === Cn, n = qn !== null && qn.project === e.project && qn.revision === e.revision;
  e.image.hidden = !(t || n);
}
function Sp() {
  Br && (Br = !1, console.warn("the engine does not render preview regions; the editor shows the whole-canvas preview only"), Vr());
}
function bu() {
  if (!b.project || !b.document || S.canvas.hidden || !db()) {
    Dn.cancel();
    const f = b.document ? rr() : 0;
    (!Br || !b.document || S.canvas.hidden || qn !== null && qn.scale >= f) && Vr(), pn();
    return;
  }
  const e = b.project, t = { width: b.document.canvas.width, height: b.document.canvas.height }, n = Te(b.document), o = Cn, r = window.devicePixelRatio || 1, s = cb(), a = Ug(t, Eu(S.canvas), Wo()), l = a && qg(t, a, s, Math.round(GE * r));
  if (!a || !l) {
    Dn.cancel(), Vr(), pn();
    return;
  }
  const c = Oo;
  if (c && c.project === e && c.revision === o && Math.abs(c.region.scale - l.scale) <= l.scale * 1e-9 && Wg(c.region, a, t, 0.5 / l.scale)) {
    Dn.cancel(), pn();
    return;
  }
  const d = [e, o, l.scale, l.x, l.y, l.w, l.h].join(`
`);
  if (d === jp) {
    Dn.cancel(), pn();
    return;
  }
  Dn.request(d, async (f) => {
    let p;
    try {
      const x = await Ri(
        _o(e, n, l.scale, { region: l, encode: "fast" }),
        f
      ), C = eC(new Uint8Array(await x.slice(0, 24).arrayBuffer()));
      if (C && !Bf(C, l.pixels)) {
        Sp();
        return;
      }
      p = URL.createObjectURL(x);
    } catch (x) {
      if (f.aborted || dh(x)) return;
      x instanceof Ie && x.code === "previewTooLarge" ? jp = d : Bo(x) ? Ut("preview", x) : JE(d, x);
      return;
    }
    const h = document.createElement("img");
    h.id = "canvas-region", h.alt = "", h.draggable = !1, h.src = p;
    const v = await h.decode().then(() => !0, () => !1), g = f.aborted || b.project !== e || !b.document || Cn !== o, y = v && Bf({ width: h.naturalWidth, height: h.naturalHeight }, l.pixels);
    if (v && !y && Sp(), g || !y) {
      URL.revokeObjectURL(p);
      return;
    }
    h.style.left = `${l.x / t.width * 100}%`, h.style.top = `${l.y / t.height * 100}%`, h.style.width = `${l.w / t.width * 100}%`, h.style.height = `${l.h / t.height * 100}%`, h.dataset.version = String(n), h.dataset.scale = String(l.scale), h.dataset.region = [l.x, l.y, l.w, l.h].join(",");
    const w = Oo;
    Oo = { project: e, revision: o, region: l, url: p, image: h }, vs = null, ub(), S.canvasImage.after(h), w && (w.image.remove(), URL.revokeObjectURL(w.url));
  }), pn();
}
function JE(e, t) {
  const n = { key: e, count: vs?.key === e ? vs.count + 1 : 1 };
  n.count === 1 && Ut("preview", t);
  const o = Is[n.count - 1];
  vs = o === void 0 ? null : n, o !== void 0 && window.setTimeout(() => {
    vs === n && go === 0 && bu();
  }, o);
}
function ZE() {
  b.document && Ug(b.document.canvas, Eu(S.canvas), Wo()) && XE(), bu();
}
function Pt() {
  ME.setSnapshot({
    document: b.document,
    selectedIds: b.selection,
    query: $s,
    history: hn,
    dock: zr,
    thumbnails: QE()
  });
}
let kp = null, Cp = null;
function QE() {
  return b.project !== kp && (kp = b.project, Ix(b.project)), !b.project || !b.document || (b.document !== Cp && (Cp = b.document, mh()), Fe(Re(b.document)).length > Ax) ? null : {
    project: b.project,
    version: Te(b.document),
    canvas: { width: b.document.canvas.width, height: b.document.canvas.height }
  };
}
function yu(e, t) {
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
function xu(e, t) {
  let n = t;
  for (; n; ) {
    const o = e.find((r) => r.layer.id === n);
    if (!o || o.layer.transform.flipHorizontal || o.layer.transform.flipVertical) return null;
    n = o.parent;
  }
  return yu(e, t);
}
function at() {
  uu.reposition();
  for (const c of [...S.overlay.children])
    (!b.editingText || !c.matches(".inline-text-editor")) && c.remove();
  if (Fs(), !b.document) return;
  const { width: e, height: t } = b.document.canvas, n = Fe(Re(b.document)), o = n.flatMap(({ layer: c, parent: d }) => {
    const f = xu(n, d);
    return f ? [{
      layer: c,
      x: c.transform.x + f.x,
      y: c.transform.y + f.y,
      width: c.transform.width,
      height: c.transform.height
    }] : [];
  });
  for (const c of o) {
    const d = document.createElement("div");
    d.className = "layer-hitbox", d.dataset.id = c.layer.id, d.style.left = `${c.x / e * 100}%`, d.style.top = `${c.y / t * 100}%`, d.style.width = `${c.width / e * 100}%`, d.style.height = `${c.height / t * 100}%`, d.style.transformOrigin = "center", d.style.transform = `rotate(${c.layer.transform.rotation ?? 0}deg)`, d.addEventListener("pointerdown", (f) => {
      f.shiftKey || f.ctrlKey || f.metaKey ? b.selection = b.selection.includes(c.layer.id) ? b.selection.filter((p) => p !== c.layer.id) : [...b.selection, c.layer.id] : b.selection.includes(c.layer.id) || (b.selection = [c.layer.id]), Pt(), ut(), at();
    }), d.addEventListener("dblclick", (f) => {
      f.stopPropagation(), c.layer.type === "text" && Ko(c.layer);
    }), d.addEventListener("contextmenu", (f) => {
      f.preventDefault(), b.selection.includes(c.layer.id) || (b.selection = [c.layer.id]), Pt(), ut(), at(), Hs(f.clientX, f.clientY);
    }), OE(d), S.overlay.append(d);
  }
  const r = o.filter(({ layer: c }) => b.selection.includes(c.id));
  if (r.length === 0) return;
  Su(r.map(({ layer: c }) => c.id));
  const s = r.length === 1 ? {
    x: r[0].x,
    y: r[0].y,
    width: r[0].width,
    height: r[0].height
  } : fl(r.map((c) => ({
    x: c.x,
    y: c.y,
    width: c.width,
    height: c.height,
    rotation: c.layer.transform.rotation ?? 0
  }))), a = document.createElement("div");
  if (a.className = "handle-box", a.style.left = `${s.x / e * 100}%`, a.style.top = `${s.y / t * 100}%`, a.style.width = `${s.width / e * 100}%`, a.style.height = `${s.height / t * 100}%`, a.style.transformOrigin = "center", r.length === 1 && (a.style.transform = `rotate(${r[0]?.layer.transform.rotation ?? 0}deg)`), a.dataset.ids = b.selection.join(","), a.addEventListener("contextmenu", (c) => {
    c.preventDefault(), c.stopPropagation(), Hs(c.clientX, c.clientY);
  }), r.every(({ layer: c }) => dt(c))) {
    a.addEventListener("pointerdown", (d) => oc(d, r, "move")), a.addEventListener("dblclick", (d) => {
      d.stopPropagation();
      const f = r.length === 1 && r[0]?.layer.type === "text" ? r[0].layer : null;
      f && Ko(f);
    }), Fc() || (a.title = u("canvas.resizeUnavailable"));
    for (const d of Fc() ? ["nw", "n", "ne", "e", "se", "s", "sw", "w"] : []) {
      const f = document.createElement("button");
      f.type = "button", f.className = `resize-handle handle-${d}`, f.dataset.handle = d, f.dataset.resizeHandle = d, f.setAttribute("aria-label", u("canvas.resizeHandle", { handle: d })), f.title = u("canvas.resizeHelp"), f.setAttribute("aria-description", f.title), f.dataset.i18nAttr = "title:canvas.resizeHelp;aria-description:canvas.resizeHelp", f.addEventListener("pointerdown", (p) => {
        p.stopPropagation(), oc(p, r, "resize", d);
      }), a.append(f);
    }
    const c = document.createElement("button");
    c.type = "button", c.className = "rotation-handle", c.setAttribute("aria-label", u("canvas.rotateSelection")), c.dataset.i18nAttr = "aria-label:canvas.rotateSelection", c.innerHTML = '<i class="ph ph-arrow-clockwise" aria-hidden="true"></i>', c.addEventListener("pointerdown", (d) => {
      d.stopPropagation(), oc(d, r, "rotate");
    }), a.append(c);
  } else
    a.classList.add("guarded"), a.title = r.map(({ layer: c }) => _r(c)).filter(Boolean).join("; ");
  S.overlay.append(a);
}
S.canvas.addEventListener("dblclick", (e) => {
  if (e.target !== S.canvas) return;
  const { clientX: t, clientY: n } = e;
  document.elementsFromPoint(t, n).find((o) => o.matches(".handle-box, .layer-hitbox"))?.dispatchEvent(new MouseEvent("dblclick", { cancelable: !0, clientX: t, clientY: n }));
});
let zt = null, Ra = null;
const eN = {
  dimension: "canvas.invalidDimension",
  inset: "canvas.invalidInset",
  side: "canvas.emptySide"
}, Ma = {
  margins: { label: "canvas.margins", hint: "canvas.marginsHint", clear: "canvas.clearMargins" },
  bleed: { label: "canvas.bleed", hint: "canvas.bleedHint", clear: "canvas.clearBleed" }
};
function tN(e) {
  const t = gt();
  if (!b.document || !t) return;
  let n = b.document.canvas, o = b.document.assets ?? [];
  const r = de.active?.record.canvasDrafts;
  let s = LC(r?.get(t.document), n);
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
    ...mr.map((P) => `<fieldset class="canvas-insets" id="canvas-${P}" aria-describedby="canvas-${P}-hint"><legend data-i18n="${Ma[P].label}"></legend><p id="canvas-${P}-hint" class="hint" data-i18n="${Ma[P].hint}"></p><div id="canvas-${P}-linked-mount"></div><div class="property-grid">${un.map((F) => `<div class="field" id="canvas-${P}-${F}-mount"></div>`).join("")}</div><div id="canvas-${P}-clear-mount"></div></fieldset>`),
    '<p id="canvas-overtaken" class="hint" role="status" hidden></p>',
    '<p id="canvas-error" class="control-error" role="alert" hidden></p>',
    '<div class="canvas-actions"><div id="canvas-reset-mount"></div><div id="canvas-apply-mount"></div></div>'
  ].join("");
  for (const P of a.querySelectorAll(".canvas-insets [data-i18n]"))
    P.textContent = u(P.dataset.i18n);
  const l = (P) => a.querySelector(`#${P}`), c = (P) => {
    let F = P();
    return Ce.push(() => F()), () => wd(() => {
      F(), F = P();
    });
  }, d = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map();
  let p = null, h = null;
  const v = (P, F) => {
    P.disabled = !F, F ? P.removeAttribute("data-disabled") : P.setAttribute("data-disabled", "true");
  }, g = (P) => P === "width" ? u("canvas.widthPx") : P === "height" ? u("canvas.heightPx") : u(`canvas.side.${P.split(".")[1]}`);
  for (const P of ui) {
    const F = `canvas-${P.replace(".", "-")}`;
    Ce.push(Nt(l(`${F}-mount`), {
      id: F,
      label: () => g(P),
      value: $r(s, n, P),
      type: "number",
      step: "any",
      ...P.includes(".") ? {} : { min: 0 },
      onMount(H) {
        if (d.get(P) === H) return;
        const A = H;
        d.set(P, A), f.set(A, P), D();
      },
      onCommit: () => {
      }
    }));
  }
  const y = { margins: Ca(s, n, "margins"), bleed: Ca(s, n, "bleed") }, w = {}, x = Object.fromEntries(mr.map((P) => [P, c(() => ws(l(`canvas-${P}-linked-mount`), {
    id: `canvas-${P}-linked`,
    label: () => u("canvas.sidesLinked"),
    checked: y[P],
    onChange(F) {
      if (y[P] = F, !F || Ca(s, n, P)) return;
      const H = un.filter((J) => !s.texts[`${P}.${J}`]?.bad), A = [w[P], ...H].find((J) => J && H.includes(J));
      if (!A) return;
      const U = $r(s, n, `${P}.${A}`);
      for (const J of un) C(`${P}.${J}`, U);
      V();
    }
  }))]));
  for (const P of mr)
    Ce.push(lt(l(`canvas-${P}-clear-mount`), {
      id: `canvas-${P}-clear`,
      label: () => u(Ma[P].clear),
      variant: "subtle",
      onClick() {
        for (const F of un) C(`${P}.${F}`, "");
        V();
      }
    }));
  function C(P, F) {
    const H = d.get(P);
    H && (H.value = F), Kf(s, n, P, F, !1);
  }
  let j = "#ffffff", k = !1;
  const N = () => {
    j = s.background?.color ?? n.background ?? "#ffffff", k = s.background?.transparent ?? n.background == null;
  };
  N();
  const L = c(() => jv(l("canvas-background-paint"), {
    id: "canvas-background",
    label: u("common.background"),
    value: j,
    disabled: !1,
    badText: s.badColor,
    onBadText(P) {
      P === void 0 ? delete s.badColor : s.badColor = P, D();
    },
    onCommit(P) {
      j = P, k && (k = !1, O()), Ec(s, n, j, k), D();
    }
  })), O = c(() => ws(l("canvas-transparent-mount"), {
    id: "canvas-transparent",
    label: () => u("canvas.transparentBackground"),
    checked: k,
    onChange(P) {
      k = P, P && s.badColor !== void 0 && (delete s.badColor, L()), Ec(s, n, j, k), D();
    }
  }));
  let T = n.backgroundImage ?? null;
  const $ = c(() => F1(l("canvas-background-image-mount"), {
    assets: o,
    value: T,
    onChange(P) {
      T = P, ge(P ? "set canvas background image" : "clear canvas background image", P ? { op: "updateCanvas", backgroundImage: P } : { op: "updateCanvas", clearBackgroundImage: !0 }, void 0, t);
    },
    onUpload(P) {
      const F = T?.fit ?? "fill";
      Ho("upload canvas background image", async (H, A) => {
        const U = await Ub(H, A, P);
        return Jo(H.project, et(H), { op: "updateCanvas", backgroundImage: { asset: U.id, fit: F } }, Te(A));
      }, t);
    }
  })), R = V1(l("canvas-size-anchor-grid"), s.anchor ?? "top-left", !0, (P) => {
    s.anchor = P, D();
  });
  Ce.push(R.destroy);
  const B = a.querySelector(".canvas-anchor-fieldset"), z = l("canvas-overtaken"), _ = l("canvas-error");
  Ra?.document === t.document && (_.textContent = Ra.message, _.hidden = !1), Ra = null, Ce.push(lt(l("canvas-reset-mount"), {
    id: "canvas-reset",
    type: "reset",
    label: () => u("canvas.reset"),
    title: () => u("canvas.resetHint"),
    disabled: !0,
    onMount: (P) => {
      h = P, D();
    },
    onClick: () => {
    }
  })), Ce.push(lt(l("canvas-apply-mount"), {
    id: "canvas-apply",
    type: "submit",
    label: () => u("canvas.applyChanges"),
    className: "primary",
    disabled: !0,
    onMount: (P) => {
      p = P, D();
    },
    onClick: () => {
    }
  }));
  function D() {
    if (!p || !h || d.size < ui.length) return;
    for (const [H, A] of d) {
      const U = RC(s, n, H);
      A.setCustomValidity(U ? u(eN[U]) : "");
    }
    a.querySelector("input[data-paint-solid]")?.setCustomValidity(s.badColor === void 0 ? "" : u("canvas.invalidColor")), B.disabled = !fi(s), R.setState(s.anchor ?? "top-left", !fi(s));
    const P = MC(s, n).map((H) => {
      if (H === "background") {
        const U = n.background ?? null, J = U === null ? u("canvas.transparentBackground") : typeof U == "string" ? U : u("paint.gradient");
        return `${u("common.background")}: ${J}`;
      }
      return `${H.includes(".") ? `${u(Ma[H.split(".")[0]].label)} ` : ""}${g(H)}: ${Lr(n, H) || "–"}`;
    }), F = P.length ? u("canvas.overtaken", { fields: P.join(", ") }) : "";
    z.textContent !== F && (z.textContent = F), z.hidden = !F, v(p, !Yl(s)), v(h, !Yl(s));
  }
  function V() {
    _.hidden = !0, _.textContent = "", D();
  }
  const M = (P) => {
    const F = P.target, H = F instanceof HTMLInputElement ? f.get(F) : void 0;
    if (H && F instanceof HTMLInputElement) {
      (P.type === "input" || !s.texts[H]?.bad) && Kf(s, n, H, F.value, F.validity.badInput);
      const A = mr.find((U) => H.startsWith(`${U}.`));
      if (A && P.type === "input" && (w[A] = H.split(".")[1]), A && y[A] && P.type === "input" && !F.validity.badInput)
        for (const U of un) `${A}.${U}` !== H && C(`${A}.${U}`, F.value);
    }
    V();
  };
  a.addEventListener("input", M), a.addEventListener("change", M), a.addEventListener("reset", (P) => {
    P.preventDefault();
    const F = s.badColor !== void 0;
    s = Cc(), _.hidden = !0, F && L(), b.document?.id === t.document && I(b.document), d.get("width")?.focus();
  }), a.addEventListener("submit", (P) => {
    if (P.preventDefault(), D(), !p || p.disabled || !a.reportValidity()) return;
    const F = IC(s, n);
    if (F) {
      _.textContent = u(
        F.axis === "width" ? "canvas.noSafeWidth" : "canvas.noSafeHeight",
        { total: ve(F.total), size: ve(F.size) }
      ), _.hidden = !1;
      return;
    }
    const H = s, A = Object.keys(H.texts).length > 0;
    s = Cc(), V(), E(), ge("update canvas", (U) => iv(H, U.canvas), (U) => {
      const te = ft(t) && zt?.target.document === t.document;
      te && zt.keep(), r?.set(t.document, AC(H, r.get(t.document))), te && (A && U instanceof Ie && Bo(U) && (Ra = { document: t.document, message: Jr(U) }), zt = null, ut());
    }, t);
  });
  function E() {
    Yl(s) ? r?.delete(t.document) : r?.set(t.document, structuredClone(s));
  }
  function I(P) {
    const F = { color: j, transparent: k }, H = n;
    n = P.canvas, av(s, n);
    for (const [U, J] of d) {
      const te = Lr(n, U);
      !s.texts[U] && (J.value !== te || J.validity.badInput) && (J.value = te);
    }
    for (const U of mr) {
      const J = Ca(s, n, U), te = un.some((se) => s.texts[`${U}.${se}`]);
      J === y[U] || J && (te || JSON.stringify(H[U]) === JSON.stringify(n[U])) || (y[U] = J, x[U]());
    }
    N(), !tc(F.color, j) && !a.querySelector("[data-unapplied-paint]") && L(), F.transparent !== k && O();
    const A = n.backgroundImage ?? null;
    (!tc(A, T) || !tc(o, P.assets ?? [])) && (T = A, o = P.assets ?? [], $()), D();
  }
  zt = { target: t, form: a, follow: I, keep: E }, D(), e.append(a);
}
function Cr(e, t) {
  const n = xE(
    e,
    t,
    !["Clip and mirror", "Appearance", "Effects", "Presets", "Slots"].includes(t)
  );
  return pb.push(n.destroy), n.body;
}
const fb = [], Ce = [], pb = [];
let fo = 0;
function ec(e, t, n, o, r, s, a, l, c = !1) {
  Ce.push(jv(e, { id: t, label: n, value: o, disabled: r, onCommit: s, className: a, clear: l, compact: c }));
}
function tc(e, t) {
  return JSON.stringify(e) === JSON.stringify(t);
}
function Ep(e, t) {
  const n = dC({ store: () => co }, (o) => {
    ge("change font", { op: "update", id: e.id, fontFamily: o });
  });
  return fb.push(n), n.setFamily(e.fontFamily), n.setDisabled(t), n;
}
let Np = "";
function nN(e) {
  const t = e.map((n) => n.id).join(",");
  t !== Np && e.length === 1 && e[0]?.type === "text" && (Eo("properties"), window.matchMedia("(max-width: 720px)").matches && !Er() && Mn(!0)), Np = t;
}
function ut() {
  wd(oN);
}
function oN() {
  zt?.keep(), zt = null;
  for (const R of fb.splice(0)) R.destroy();
  for (const R of Ce.splice(0)) R();
  for (const R of pb.splice(0)) R();
  Sc(S.inspector), Sc(S.advancedInspector), S.inspector.replaceChildren(), S.advancedInspector.replaceChildren();
  let e = S.advancedInspector;
  const t = (R) => (e = Cr(S.advancedInspector, R), e), n = Zt(), o = n.length === 1 ? n[0] ?? null : null;
  nN(n);
  const r = n.map((R) => R.id).join(",");
  if (r !== mp && (ro.clear(), mp = r), S.deleteLayer.disabled = n.length === 0 || n.some((R) => !dt(R)), S.groupLayers.disabled = n.length < 2 || n.some((R) => !dt(R)), Tu(n), S.inspector.hidden = n.length === 0, uu.set(n.length ? Ru(n) : [], n.some((R) => !!R.protected)), n.length === 0) {
    const R = document.createElement("p");
    if (R.className = "empty-panel-copy", R.dataset.i18n = b.document ? "editor.setCanvasHint" : "editor.openProjectHint", R.textContent = u(b.document ? "editor.setCanvasHint" : "editor.openProjectHint"), e.append(R), b.document) {
      const B = Cr(S.advancedInspector, "Canvas");
      tN(B);
      const z = gt();
      z && Ce.push(o1(Cr(S.advancedInspector, "Guides"), (_) => {
        const D = eb(_, z);
        return D && dv(D);
      }, (_) => he(_, "error")));
    }
    return;
  }
  const s = n.some((R) => !dt(R));
  let a = 0;
  const l = (R, B, z, _ = s, D = "toolbar-action", V, M = !1) => {
    const E = document.createElement("span");
    return E.className = "inspector-button-host", E.style.display = "contents", Ce.push(lt(E, {
      id: `inspector-action-${++a}`,
      label: () => u(R),
      icon: B,
      className: D,
      iconOnly: M,
      tooltip: !0,
      disabled: _,
      onMount(I) {
        V?.(I);
      },
      onClick: z
    })), E;
  };
  if (o?.type === "text") {
    const R = document.createElement("label");
    R.className = "toolbar-field toolbar-font", R.append(hp("editor.fontFamily")), R.firstElementChild?.classList.add("sr-only");
    const B = Ep(o, s);
    R.append(B.root), S.inspector.append(R);
    const z = document.createElement("span");
    z.className = "toolbar-field toolbar-number", Ce.push(Nt(z, {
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
    })), S.inspector.append(z);
    const _ = document.createElement("div");
    _.className = "toolbar-paint", ec(
      _,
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
      }[V], I = l(E, M, () => {
        ge(`align text ${V}`, { op: "update", id: o.id, align: V });
      }, s, "icon-button toolbar-icon", (P) => {
        const F = (o.align ?? "left") === V;
        P.dataset.textAlign = V, P.classList.toggle("selected", F), P.setAttribute("aria-pressed", String(F));
      }, !0);
      S.inspector.append(I);
    }
    const D = document.createElement("span");
    D.className = "toolbar-divider", S.inspector.append(D);
  } else {
    const R = document.createElement("span");
    R.className = "selection-label", n.length === 1 ? R.textContent = o?.type ?? u("editor.layerGeneric") : (R.dataset.i18nCount = "editor.layerCount", R.dataset.count = String(n.length), R.textContent = Ke("editor.layerCount", n.length)), S.inspector.append(R);
  }
  const c = n.map((R) => R.id);
  if (S.inspector.append(
    l("editor.centreHorizontally", "ph-align-center-horizontal", () => {
      ge("centre horizontally", { op: "centerOnCanvas", ids: c, axis: "horizontal" });
    }, s, "toolbar-action toolbar-compact"),
    l("editor.centreVertically", "ph-align-center-vertical", () => {
      ge("centre vertically", { op: "centerOnCanvas", ids: c, axis: "vertical" });
    }, s, "toolbar-action toolbar-compact"),
    l("position.title", "ph-bounding-box", () => Jn(), !1, "toolbar-action position-button")
  ), c.length > 1 && S.inspector.append(l("layers.groupButton", "ph-stack", () => {
    ge("group", { op: "group", ids: c });
  })), S.inspector.append(l("editor.duplicate", "ph-copy", () => {
    tn("duplicate", c.map((R) => ({ op: "duplicate", id: R })));
  })), !o) {
    const R = document.createElement("p");
    R.className = "empty-panel-copy";
    const B = n.filter((_) => _.type === "text"), z = B.length > 1 && new Set(B.map((_) => _.fontFamily)).size > 1;
    R.dataset.i18n = z ? "properties.mixedFonts" : "editor.selectionCountHint", R.textContent = z ? u("properties.mixedFonts") : u("editor.selectionCountHint", { count: n.length }), e.append(R);
    return;
  }
  const d = _r(o);
  if (d) {
    const R = document.createElement("p");
    R.className = "guarded-note", R.textContent = d, e.append(R);
  }
  const f = (R, B, z, _ = "number", D, V, M = !1) => {
    const E = document.createElement("div");
    E.className = "field", Ce.push(Nt(E, {
      id: V ?? `field-${R.replaceAll(".", "-")}`,
      label: () => u(R),
      value: B,
      type: _,
      className: V,
      disabled: d !== null || M,
      list: D,
      scrub: R === "properties.fontSize" ? { min: 1 } : R === "properties.cornerRadius" || R === "properties.clipRadius" ? { min: 0 } : void 0,
      onCommit(I) {
        if (I === B) return;
        const P = z(I);
        P && ge(`change ${u(R)}`, P);
      }
    })), e.append(E);
  }, p = (R, B, z, _, D, V = !1) => {
    const M = document.createElement("div");
    M.className = "field", Ce.push(Nt(M, {
      id: B,
      label: () => u(R),
      value: z,
      className: B,
      disabled: d !== null || V,
      options: _,
      onCommit: D
    })), e.append(M);
  }, h = (R, B, z, _, D) => {
    const V = document.createElement("div");
    V.className = "field paint-field", ec(
      V,
      B,
      u(R),
      z,
      d !== null,
      (M) => {
        ge(`change ${u(R)}`, _(M));
      },
      B,
      D ? {
        label: u("canvas.none"),
        className: D.className,
        title: u("canvas.removeColor", { label: u(R).toLowerCase() }),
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
      label: () => u("canvas.editText"),
      icon: "ph-pencil-simple",
      className: "wide-action edit-text-button",
      disabled: d !== null,
      onClick: () => Ko(o)
    })), e.append(R);
    const B = co.families.includes(o.fontFamily), z = document.createElement("div");
    z.className = "current-font-summary";
    const _ = document.createElement("strong");
    _.className = "current-font-family", _.textContent = o.fontFamily;
    const D = document.createElement("span");
    if (D.className = "current-font-face", D.textContent = `${o.fontWeight ?? 400} · ${o.fontStyle ?? "normal"} · ${o.fontSize} px`, z.append(_, D), B) {
      const A = document.createElement("span");
      A.className = "current-font-specimen";
      const U = co.faces.find(
        (J) => J.family === o.fontFamily && J.weight === (o.fontWeight ?? 400) && J.style === (o.fontStyle ?? "normal")
      );
      if (U)
        Gg(A, U);
      else {
        const J = document.createElement("span");
        J.className = "font-specimen-status", J.textContent = u("fonts.previewUnavailable"), A.append(J);
      }
      z.append(A);
    } else {
      const A = document.createElement("p");
      A.className = "current-font-status", A.dataset.i18n = "properties.fontMissing", A.textContent = u("properties.fontMissing");
      const U = document.createElement("span");
      U.style.display = "contents", Ce.push(lt(U, {
        id: "install-fonts",
        label: () => u("fonts.installFonts"),
        className: "small",
        onClick: () => {
          He("fonts", () => Go(!0));
        }
      })), z.append(A, U);
    }
    e.append(z);
    const V = document.createElement("label");
    V.className = "field", V.append(hp("properties.font"));
    const M = Ep(o, d !== null);
    V.append(M.root), e.append(V), f("properties.fontSize", String(o.fontSize), (A) => ({ op: "update", id: o.id, fontSize: Number(A) })), f("properties.lineHeight", String(o.lineHeight ?? 1.2), (A) => ({ op: "update", id: o.id, lineHeight: Number(A) })), f("properties.paragraphSpacing", String(o.paragraphSpacing ?? 0), (A) => ({ op: "update", id: o.id, paragraphSpacing: Number(A) }));
    const E = Yg(o.fontFamily, co.faces);
    if (E.length) {
      const A = o.fontWeight ?? 400, U = o.fontStyle ?? "normal", J = [.../* @__PURE__ */ new Set([
        ...E.filter((te) => te.style === U).map((te) => te.weight),
        A
      ])].sort((te, se) => te - se);
      p(
        "properties.weight",
        "font-weight",
        String(A),
        J.map((te) => ({ value: String(te), label: String(te) })),
        (te) => {
          ge("change Weight", { op: "update", id: o.id, fontWeight: Number(te) });
        }
      );
    } else
      f("properties.weight", String(o.fontWeight ?? 400), (A) => ({ op: "update", id: o.id, fontWeight: Number(A) }));
    f("properties.letterSpacing", String(o.letterSpacing ?? 0), (A) => ({ op: "update", id: o.id, letterSpacing: Number(A) }));
    const I = o.fontStyle ?? "normal", P = o.fontWeight ?? 400, F = E.filter((A) => A.weight === P).map((A) => A.style === "oblique" ? "italic" : A.style), H = E.length ? [.../* @__PURE__ */ new Set([...F, I])] : [I];
    if (p(
      "properties.style",
      "font-style",
      o.fontStyle ?? "normal",
      H.map((A) => ({ value: A, label: A })),
      (A) => {
        ge("change font style", { op: "update", id: o.id, fontStyle: A });
      }
    ), p(
      "properties.verticalAlign",
      "vertical-align",
      o.verticalAlign ?? "top",
      ["top", "middle", "bottom"].map((A) => ({ value: A, label: A })),
      (A) => {
        ge("change vertical align", { op: "update", id: o.id, verticalAlign: A });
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
        ge("clear text stroke", { op: "update", id: o.id, stroke: null });
      } }
    ), f("properties.strokeWidth", String(o.stroke?.width ?? 1), (A) => ({ op: "update", id: o.id, stroke: { color: o.stroke?.color ?? "#000000", width: Number(A) } })), b.project && b.document) {
      const A = Rp(b.project, b.document, o), U = document.createElement("div");
      e.append(U), Ce.push(D1(U, {
        capture: A,
        layer: o,
        drafts: Or,
        disabled: d !== null,
        fonts: { store: () => co },
        submit: pN,
        reload: async () => {
          const J = await Ht.outcome("reload runs", async () => {
            if (b.project !== A.project || b.document?.id !== A.document) throw new Error(u("runs.notSent"));
            const te = await Ws(A.project, et(A));
            if (b.project !== A.project || b.document?.id !== A.document) throw new Error(u("runs.notSent"));
            const se = Fe(Re(te)).find((ue) => ue.layer.id === A.layer)?.layer;
            if (!se || se.type !== "text") throw new Error(u("runs.notSent"));
            Or.set(pl(A), kv(Rp(A.project, te, se))), or(te);
          });
          return J.status === "refused" ? String(J.error) : null;
        }
      }));
    }
  }
  t("Transform");
  const v = document.createElement("div");
  v.className = "property-grid";
  const g = (R, B, z) => {
    const _ = `transform-${R.split(".").at(-1)}`, D = document.createElement("div");
    D.className = "field", Ce.push(Nt(D, {
      id: _,
      label: () => u(R),
      value: B,
      type: "number",
      scrub: R === "properties.opacity" ? { min: 0, max: 1, step: 0.01 } : R === "properties.width" || R === "properties.height" ? { min: 1 } : {},
      className: _,
      disabled: d !== null,
      onCommit(V) {
        const M = z(V);
        M && ge(`change ${u(R)}`, M);
      }
    })), v.append(D);
  }, y = o.transform;
  if (g("properties.x", String(y.x), (R) => Pp(o, Number(R), y.y)), g("properties.y", String(y.y), (R) => Pp(o, y.x, Number(R))), g("properties.width", String(y.width), (R) => Tp(o, Number(R), y.height)), g("properties.height", String(y.height), (R) => Tp(o, y.width, Number(R))), g("properties.rotation", String(y.rotation ?? 0), (R) => ({ op: "rotate", id: o.id, degrees: Number(R) })), g("properties.opacity", String(o.opacity ?? 1), (R) => ({ op: "update", id: o.id, opacity: Number(R) })), e.append(v), (o.type === "image" || o.type === "svg") && (e = t("Media"), p(
    "properties.fit",
    "layer-fit",
    o.fit ?? "fill",
    Lx.map((R) => ({ value: R, label: R })),
    (R) => {
      ge("change fit", { op: "update", id: o.id, fit: R });
    }
  ), o.type === "image")) {
    const R = TE(o), B = RE(o), z = B?.width ?? null, _ = B?.height ?? null, D = typeof z == "number" && z > 0 && typeof _ == "number" && _ > 0, V = document.createElement("p");
    V.className = "hint";
    const M = D ? "canvas.cropAvailableHint" : "canvas.cropUnavailableHint";
    V.dataset.i18n = M, V.textContent = u(M), e.append(V);
    const E = R ?? { x: 0, y: 0, width: z ?? 0, height: _ ?? 0 }, I = (A, U, J, te) => {
      f(A, String(J), (se) => te(Number(se)), "number", void 0, U, !D);
    }, P = (A) => !Number.isFinite(A.x) || !Number.isFinite(A.y) || !(A.width > 0) || !(A.height > 0) ? null : { op: "update", id: o.id, crop: A };
    I("canvas.cropX", "crop-x", E.x, (A) => P({ ...E, x: A })), I("canvas.cropY", "crop-y", E.y, (A) => P({ ...E, y: A })), I("canvas.cropWidth", "crop-width", E.width, (A) => P({ ...E, width: A })), I("canvas.cropHeight", "crop-height", E.height, (A) => P({ ...E, height: A }));
    const F = document.createElement("div");
    F.className = "field";
    const H = document.createElement("span");
    H.style.display = "contents", Ce.push(lt(H, {
      id: "clear-image-crop",
      label: () => u("canvas.clearCrop"),
      title: () => u("canvas.wholeImage"),
      className: "small crop-clear",
      disabled: d !== null || R === null,
      onClick: () => {
        ge("clear crop", { op: "update", id: o.id, crop: null });
      }
    })), F.append(H), e.append(F);
  }
  const w = hx(o);
  if (w) {
    e = t("Generated");
    const R = document.createElement("p");
    if (R.className = "hint", R.dataset.i18n = "generated.inspectorHint", R.textContent = u("generated.inspectorHint"), e.append(R), w.kind === "chart") {
      const _ = typeof w.spec.type == "string" ? w.spec.type : "bar";
      p(
        "generated.chartType",
        "generated-layer-chart-type",
        _,
        Yp.map((D) => ({ value: D, label: u(tv[D]) })),
        (D) => {
          D !== _ && Ho(
            "change chart type",
            (V, M) => Xu(
              V.project,
              et(V),
              o.id,
              { chartType: D },
              Te(M)
            ),
            void 0,
            (V) => he(u("generated.regeneratedVersion", { version: V.version }))
          );
        }
      );
    }
    const B = document.createElement("div");
    B.className = "field";
    const z = document.createElement("span");
    z.style.display = "contents", Ce.push(lt(z, {
      id: "generated-layer-replace-spec",
      label: () => u("generated.replaceSpec"),
      title: () => u("generated.replaceSpecTitle"),
      className: "small",
      disabled: d !== null,
      onClick: () => {
        const _ = gt();
        _ && Dv.replace(w.kind, w.spec, (D) => "spec" in D ? qb(
          "replace generated spec",
          _,
          (V, M) => Xu(
            V.project,
            et(V),
            o.id,
            { spec: D.spec },
            Te(M)
          ),
          (V) => he(u("generated.regeneratedVersion", { version: V.version }))
        ) : Promise.resolve());
      }
    })), B.append(z), e.append(B);
  }
  if (o.type === "shape") {
    e = t("Shape");
    const R = dd(o), B = o.stroke?.color ?? Av, z = o.stroke?.width ?? Lv, _ = (A, U, J, te, se, ue) => {
      const fe = document.createElement("div");
      fe.className = "field shape-field";
      const Ee = document.createElement("span");
      Ee.dataset.i18n = A, Ee.textContent = u(A);
      const ne = document.createElement("span");
      ne.className = "shape-paint", ec(
        ne,
        U,
        u(A),
        J,
        d !== null,
        (G) => {
          ge(`change ${u(A)}`, se(G));
        },
        U,
        {
          label: u("canvas.none"),
          className: `small ${U}-none`,
          title: u("canvas.removeColor", { label: u(A).toLowerCase() }),
          disabled: !te,
          onClear: () => {
            ge(`clear ${u(A)}`, ue());
          }
        }
      ), te || (ne.title = u("canvas.noColor", { label: u(A).toLowerCase() })), fe.append(Ee, ne), e.append(fe);
    };
    _(
      "properties.fill",
      "shape-fill",
      o.fill ?? cu,
      !!o.fill,
      (A) => ({ op: "update", id: o.id, fill: A }),
      () => ({ op: "update", id: o.id, fill: null })
    ), _(
      "properties.stroke",
      "shape-stroke",
      B,
      !!o.stroke,
      (A) => ({ op: "update", id: o.id, stroke: { color: A, width: z } }),
      () => ({ op: "update", id: o.id, stroke: null })
    ), f(
      "properties.strokeWidth",
      String(z),
      (A) => ({
        op: "update",
        id: o.id,
        stroke: { color: B, width: Number(A) }
      }),
      "number",
      void 0,
      "shape-stroke-width"
    ), R === "rect" && f(
      "properties.cornerRadius",
      String(mx(o)),
      (A) => ({ op: "update", id: o.id, cornerRadius: Number(A) }),
      "number",
      void 0,
      "shape-corner-radius"
    );
    const D = (A, U) => {
      const J = ro.get(U);
      if (!J) return;
      const te = document.createElement("span");
      te.className = `control-error ${U}-note`, te.textContent = J, A.append(te);
    }, V = (A) => (U) => {
      ro.set(
        A,
        U instanceof Ie ? Jr(U) : String(U)
      ), ut();
    }, M = document.createElement("div");
    M.className = "field shape-field shape-path";
    const E = o.shape, I = R === "path" && typeof E.d == "string" ? E.d : "";
    Ce.push(Nt(M, {
      id: "shape-path-d",
      label: () => u("canvas.pathData"),
      type: "textarea",
      value: I,
      className: "shape-path-d",
      rows: 3,
      maxLength: 2048,
      disabled: d !== null,
      onCommit: (A) => {
        const U = A.trim();
        !U || U === I || (ro.delete("path-d"), ge("set path data", {
          op: "update",
          id: o.id,
          shape: { kind: "path", d: U }
        }, V("path-d")));
      }
    })), D(M, "path-d"), e.append(M);
    const P = document.createElement("div");
    P.className = "field shape-field shape-dash-row";
    const F = (o.stroke?.dashArray ?? []).join(", ");
    Ce.push(Nt(P, {
      id: "shape-dash",
      label: () => u("canvas.dashPattern"),
      type: "text",
      value: F,
      className: "shape-dash",
      placeholder: u("canvas.dashExample"),
      disabled: d !== null,
      onCommit: (A) => {
        const U = A.trim();
        ro.delete("dash");
        const J = U ? U.split(",").map((se) => Number(se.trim())) : [];
        if (J.some((se) => !Number.isFinite(se) || se <= 0)) {
          ro.set("dash", u("canvas.dashPositiveError")), ut();
          return;
        }
        if (J.length > Ju) {
          ro.set("dash", u("canvas.dashMaxError", { count: Ju })), ut();
          return;
        }
        const te = {
          ...o.stroke ?? { color: B, width: z },
          dashArray: J.length ? J : null
        };
        ge("change dash pattern", { op: "update", id: o.id, stroke: te }, V("dash"));
      }
    })), D(P, "dash"), e.append(P);
    const H = (A, U, J, te) => {
      const se = o.stroke?.[J], ue = typeof se == "string" ? se : null, fe = ue && !te.includes(ue) ? [...te, ue] : [...te];
      p(A, U, ue ?? te[0] ?? "", fe.map((Ee) => ({ value: Ee, label: Ee })), (Ee) => {
        const ne = {
          ...o.stroke ?? { color: B, width: z },
          [J]: Ee
        };
        ge(`change ${u(A).toLowerCase()}`, { op: "update", id: o.id, stroke: ne });
      });
    };
    if (H("properties.lineCap", "shape-stroke-cap", "lineCap", ["butt", "round", "square"]), H("properties.lineJoin", "shape-stroke-join", "lineJoin", ["miter", "round", "bevel"]), R === "line") {
      const A = (U, J, te) => {
        const se = E[te], ue = typeof se == "string" && se !== "none" && !["arrow", "circle"].includes(se) ? ["none", "arrow", "circle", se] : ["none", "arrow", "circle"];
        p(
          U,
          J,
          typeof se == "string" ? se : "none",
          ue.map((fe) => ({ value: fe, label: fe })),
          (fe) => {
            ge(`change ${u(U).toLowerCase()}`, {
              op: "update",
              id: o.id,
              [te]: fe
            });
          }
        );
      };
      A("properties.markerStart", "shape-marker-start", "markerStart"), A("properties.markerEnd", "shape-marker-end", "markerEnd");
    }
  }
  e = t("Clip and mirror");
  const x = PE(o), C = [...NE];
  x && !C.includes(x) && C.push(x), p("properties.clip", "clip-shape", x ?? "none", ["none", ...C].map((R) => ({ value: R, label: R })), (R) => {
    if (R === (x ?? "none")) return;
    const B = R === "none" ? null : R === "rect" ? { shape: "rect", cornerRadius: pp(o) } : { shape: R };
    ge("change clip", { op: "update", id: o.id, clip: B });
  }), x === "rect" && f(
    "properties.clipRadius",
    String(pp(o)),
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
  const k = (R, B, z, _) => {
    const D = document.createElement("div");
    D.className = "field checkbox", Ce.push(ws(D, {
      id: B,
      label: () => u(R),
      checked: _,
      disabled: d !== null,
      className: B,
      onChange: (V) => {
        ge(u(R).toLowerCase(), { op: "update", id: o.id, [z]: V });
      }
    })), j.append(D);
  };
  k("properties.flipHorizontal", "flip-horizontal", "flipHorizontal", o.transform.flipHorizontal ?? !1), k("properties.flipVertical", "flip-vertical", "flipVertical", o.transform.flipVertical ?? !1), e.append(j), e = t("Appearance");
  const N = o.blendMode ?? "normal", L = (R) => {
    ge("change blend mode", { op: "update", id: o.id, blendMode: R });
  };
  p(
    "properties.blendMode",
    "blend-mode",
    N,
    eh.map((R) => ({ value: R, label: () => u(`blend.${R}`) })),
    L
  ), Ce.push(Cv(e, {
    kind: "blend",
    current: N,
    disabled: d !== null,
    choose: L
  })), rN(S.advancedInspector, o, d !== null), sN(S.advancedInspector, o, d !== null), aN(S.advancedInspector, o);
  const O = document.createElement("div");
  O.className = "property-flags";
  const T = document.createElement("div");
  T.className = "field checkbox", Ce.push(ws(T, {
    id: "layer-visible",
    label: () => u("properties.visible"),
    checked: o.visible ?? !0,
    disabled: d !== null,
    onChange: (R) => {
      ge("show/hide", { op: "setVisible", id: o.id, visible: R });
    }
  }));
  const $ = document.createElement("div");
  $.className = "field checkbox", Ce.push(ws($, {
    id: "layer-locked",
    label: () => u("properties.locked"),
    checked: o.locked ?? !1,
    disabled: _r(o, !0) !== null,
    onChange: (R) => {
      ge(R ? "lock layer" : "unlock layer", { op: "setLocked", id: o.id, locked: R });
    }
  })), O.append(T, $), e.append(O);
}
function nc(e) {
  const t = xs.find((n) => n === e);
  return t ? u(`effects.${t}`) : e.replace(/([A-Z])/g, " $1").replace(/^./, (n) => n.toUpperCase());
}
function rN(e, t, n) {
  const o = t.effects ?? [], r = Cr(e, "Effects"), s = (p) => {
    ge("effects", { op: "update", id: t.id, effects: p });
  };
  for (const [p, h] of o.entries()) {
    const v = document.createElement("div");
    v.className = "effect-row", v.dataset.effect = h.type;
    const g = document.createElement("span");
    g.className = "effect-name", g.textContent = nc(h.type), xs.some((j) => j === h.type) && (g.dataset.i18n = `effects.${h.type}`), v.append(g);
    const y = yx(h);
    y.length > 1 && v.classList.add("multi");
    const w = (j) => {
      const k = document.createElement("span");
      k.className = "effect-input-host";
      const N = `effect-${t.id}-${p}-${j.name}`;
      return Ce.push(Nt(k, {
        id: N,
        label: () => `${nc(h.type)} ${j.name === "degrees" ? u("effects.degrees") : h.type === "invert" && j.name === "amount" ? u("effects.amount") : j.name}`,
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
      v.append(w(y[0]));
    else if (y.length > 1) {
      const j = document.createElement("span");
      j.className = "effect-fields";
      for (const k of y) {
        const N = document.createElement("label");
        N.className = "effect-field";
        const L = document.createElement("span");
        L.textContent = k.name, N.append(L, w(k)), j.append(N);
      }
      v.append(j);
    }
    const x = (j) => {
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
      C("small effect-up", u("effects.moveUp", { effect: h.type }), "ph-arrow-up", n || p === 0, () => x(p - 1)),
      C("small effect-down", u("effects.moveDown", { effect: h.type }), "ph-arrow-down", n || p === o.length - 1, () => x(p + 1)),
      C("small effect-remove", u("effects.remove"), "ph-trash", n, () => s(o.filter((j, k) => k !== p)))
    ), r.append(v);
  }
  const a = document.createElement("div");
  a.className = "effect-add-row";
  const l = (p) => s([...o, Cx(p)]);
  let c = xs[0] ?? "brightness";
  const d = document.createElement("span");
  Ce.push(Nt(d, {
    id: `effect-chooser-${t.id}`,
    label: () => u("effects.choose"),
    value: c,
    className: "effect-chooser",
    disabled: n,
    options: xs.map((p) => ({ value: p, label: () => nc(p) })),
    onCommit: (p) => {
      c = p;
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
      p && (c = p.value), l(c);
    }
  })), a.append(d, f), r.append(a), Ce.push(Cv(r, { kind: "effects", disabled: n, choose: l }));
}
function sN(e, t, n) {
  const o = Cr(e, "Presets");
  if (b.presets.length === 0) {
    const a = document.createElement("p");
    a.className = "hint", a.dataset.i18n = "presets.none", a.textContent = u("presets.none"), o.append(a);
  }
  for (const a of b.presets) {
    const l = document.createElement("div");
    l.className = "preset-row";
    const c = document.createElement("span");
    c.className = "effect-name", c.textContent = a.name, a.description && (c.title = a.description), l.append(c);
    const d = document.createElement("span");
    d.style.display = "contents", Ce.push(lt(d, {
      id: `preset-apply-${++fo}`,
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
    })), l.append(d);
    const f = document.createElement("span");
    f.style.display = "contents", Ce.push(lt(f, {
      id: `preset-remove-${++fo}`,
      label: () => u("common.delete"),
      className: "small",
      onClick: () => {
        ge(`delete ${a.name}`, {
          op: "deletePreset",
          name: a.name
        });
      }
    })), l.append(f), o.append(l);
  }
  const r = document.createElement("div");
  r.className = "inspector-add-row";
  const s = document.createElement("span");
  s.style.display = "contents", Ce.push(lt(s, {
    id: `preset-save-${++fo}`,
    label: () => u("presets.saveStyle"),
    onClick: () => {
      const a = gt();
      na("presets.saveTitle", "presets.name", "presets.saveButton", (l) => {
        ge(`define ${l}`, {
          op: "definePreset",
          preset: { name: l, properties: $x(t) }
        }, void 0, a);
      });
    }
  })), r.append(s), o.append(r);
}
function aN(e, t) {
  const n = Cr(e, "Slots");
  for (const l of b.slots) {
    const c = document.createElement("div");
    c.className = "slot-row";
    const d = document.createElement("span");
    d.className = "effect-name", d.textContent = `${l.name}${l.required ? " *" : ""}`, d.title = l.description ?? `${l.kind ?? "text"} → ${l.layer}`, l.layer === t.id && d.classList.add("slot-on-this-layer"), c.append(d);
    const f = document.createElement("span");
    f.style.display = "contents", Ce.push(lt(f, {
      id: `slot-edit-${++fo}`,
      label: () => u("common.edit"),
      className: "small slot-edit",
      title: () => u("slots.editHint", { name: l.name }),
      onMount(h) {
        h.dataset.slot = l.name, h.dataset.slotName = l.name;
      },
      onClick: () => iN(c, l)
    })), c.append(f);
    const p = document.createElement("span");
    p.style.display = "contents", Ce.push(lt(p, {
      id: `slot-remove-${++fo}`,
      label: () => u("common.remove"),
      className: "small",
      onClick: () => {
        ge(`remove slot ${l.name}`, {
          op: "removeSlot",
          name: l.name
        });
      }
    })), c.append(p), n.append(c);
  }
  const o = document.createElement("div");
  o.className = "inspector-add-row";
  let r = t.type === "image" ? "image" : "text";
  const s = document.createElement("span");
  s.style.display = "contents", Ce.push(Nt(s, {
    id: `slot-kind-${++fo}`,
    label: () => u("slots.kind"),
    value: r,
    className: "slot-kind-select",
    options: ["text", "image", "color"].map((l) => ({ value: l, label: l })),
    onCommit: (l) => {
      r = l;
    }
  }));
  const a = document.createElement("span");
  a.style.display = "contents", Ce.push(lt(a, {
    id: `slot-offer-${++fo}`,
    label: () => u("slots.offer"),
    onClick: () => {
      const l = gt();
      na("slots.createTitle", "slots.name", "slots.createButton", (c) => {
        ge(`offer ${c}`, {
          op: "defineSlot",
          slot: { name: c, layer: t.id, kind: r }
        }, void 0, l);
      });
    }
  })), o.append(s, a), n.append(o);
}
function iN(e, t) {
  e.replaceChildren();
  const n = document.createElement("span"), o = document.createElement("span"), r = document.createElement("span"), s = document.createElement("span"), a = document.createElement("span");
  for (const d of [n, o, r, s, a]) d.style.display = "contents";
  e.append(n, o, r, s, a);
  const l = ++fo;
  Ce.push(Nt(n, {
    id: `slot-edit-name-${l}`,
    label: () => u("slots.name"),
    value: t.name,
    className: "slot-edit-name",
    onCommit: () => {
    }
  })), Ce.push(Nt(o, {
    id: `slot-edit-kind-${l}`,
    label: () => u("slots.kind"),
    value: t.kind ?? "text",
    className: "slot-edit-kind",
    options: ["text", "image", "color"].map((d) => ({ value: d, label: d })),
    onCommit: () => {
    }
  })), Ce.push(Nt(r, {
    id: `slot-edit-layer-${l}`,
    label: () => u("slots.layerId"),
    title: () => u("slots.layerIdHint"),
    value: t.layer,
    className: "slot-edit-layer",
    onCommit: () => {
    }
  }));
  const c = (d) => {
    if (!d) {
      ut();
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
  Ce.push(lt(s, {
    id: `slot-edit-save-${l}`,
    label: () => u("common.save"),
    className: "small slot-edit-save",
    onClick: () => c(!0)
  })), Ce.push(lt(a, {
    id: `slot-edit-cancel-${l}`,
    label: () => u("common.cancel"),
    className: "small",
    onClick: () => c(!1)
  })), e.addEventListener("keydown", (d) => {
    d.key === "Enter" && (d.preventDefault(), c(!0)), d.key === "Escape" && (d.preventDefault(), d.stopPropagation(), c(!1));
  }), e.querySelector(".slot-edit-name")?.focus();
}
let Wc = 0;
async function lN() {
  if (!b.project) return;
  const e = ++Wc, t = await wx(b.project);
  e === Wc && (hn = t, sr(), Pt(), Kv());
}
function Pp(e, t, n) {
  const o = t - e.transform.x, r = n - e.transform.y;
  return o === 0 && r === 0 ? null : { op: "move", id: e.id, dx: o, dy: r };
}
function Tp(e, t, n) {
  return t === e.transform.width && n === e.transform.height ? null : { op: "resize", id: e.id, width: t, height: n };
}
function cN(e) {
  if (!("id" in e) || e.op !== "update") return null;
  const t = e.id;
  if (typeof t != "string") return null;
  const n = Object.keys(e).filter((o) => o !== "op" && o !== "id" && o !== "expectedVersion").sort();
  return n.length > 0 ? `update:${t}:${n.join(",")}` : null;
}
const en = /* @__PURE__ */ new Set(), Kc = /* @__PURE__ */ new Set();
let Gc = 0;
const Ga = /* @__PURE__ */ new WeakMap();
function yn(e) {
  let t = Ga.get(e);
  return t || (t = structuredClone(e), ah(t, Vt(e)), Ga.set(e, t), Ga.set(t, t)), t;
}
window.addEventListener("beforeunload", (e) => {
  (en.size || Gc) && e.preventDefault();
});
function xi(e, t) {
  if (!t) return /* @__PURE__ */ new Map([["page", Vt(e) ?? String(Te(e))]]);
  const n = new Map(Fe(Re(e)).map((o) => [o.layer.id, o]));
  return new Map(t.map((o) => {
    const r = [];
    for (let s = n.get(o); s; s = n.get(s.parent ?? "")) {
      const { id: a, transform: l, visible: c, locked: d, protected: f, readOnly: p } = s.layer;
      r.push([a, l, c, d, f, p]);
    }
    return [o, r.length ? JSON.stringify(r) : ""];
  }));
}
function gl(e, t = null) {
  if (!e || !b.document || !ft(e)) return null;
  const n = yn(b.document);
  return { target: e, ids: t, seen: xi(n, t), broken: !1, checked: n };
}
function vl(e, t) {
  if (e.broken) return !1;
  if (e.checked === t) return !0;
  const n = xi(t, e.ids);
  return [...e.seen].every(([o, r]) => r && n.get(o) === r) ? (e.checked = t, !0) : !1;
}
function hb() {
  return [...[...en].map(({ basis: e }) => e), ...Kc, b.drag?.basis, yt?.basis].filter((e) => e != null);
}
function mb(e, t) {
  if (e.id === t.id)
    for (const n of hb()) {
      if (n.broken || n.target.project !== b.project || n.target.document !== t.id) continue;
      const o = xi(e, n.ids), r = xi(t, n.ids);
      for (const s of n.seen.keys()) n.seen.get(s) === o.get(s) && n.seen.set(s, r.get(s));
      n.checked = null;
    }
}
let br = null;
async function Yc(e, t, n) {
  br = e && { from: e, version: t.version, revision: t.revision ?? null };
  try {
    await n();
  } finally {
    br = null;
  }
}
function ia(e) {
  return e.operations.some(({ op: t }) => t === "move" || t === "resize" || t === "rotate");
}
function Xc(e) {
  if (en.delete(e), e.dropped = !0, !ia(e) || !e.basis) return;
  const t = new Map(b.document && ft(e.target) ? Fe(Re(b.document)).map(({ layer: r, parent: s }) => [r.id, s]) : []), n = (r, s) => {
    for (let a = r; a; a = t.get(a)) if (a === s) return !0;
    return !1;
  }, o = [...en];
  for (const r of hb()) {
    if (r.broken || r.target.project !== e.target.project || r.target.document !== e.target.document) continue;
    const s = o.find((a) => a.basis === r);
    (s?.layers ?? r.ids ?? []).some((a) => e.layers.some((l) => n(a, l) || n(l, a))) && (r.broken = !0, s && Xc(s));
  }
}
function wu(e) {
  const t = [...en].filter((o) => o.target.project === b.project && o.target.document === e.id && ia(o));
  if (!t.length && !Ga.has(e)) return !1;
  const n = new Map(Fe(Re(e)).map(({ layer: o }) => [o.id, o]));
  for (const { layer: o } of Fe(Re(yn(e)))) {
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
function la(e, t, n = gl(e)) {
  const o = { target: e, operations: t, layers: dN(t), basis: n, dropped: !1, started: ++Tv };
  return en.add(o), b.document && ft(e) && ia(o) && wu(b.document) && (at(), Ai() && Tu(Zt())), o;
}
function dN(e) {
  return [...new Set(e.flatMap((t) => {
    const { id: n, ids: o } = t;
    return [n, ...Array.isArray(o) ? o : []].filter((r) => typeof r == "string");
  }))];
}
async function uN(e, t) {
  const n = en.has(e) && ia(e);
  if (Xc(e), !b.document || !ft(e.target) || (n && (_t(), wu(b.document), Pt(), at(), b.drag && (b.drag.previewActive = !1), Sb()), ut(), Bo(t) && !(t instanceof Ie && ["versionConflict", "saveUncertain"].includes(t.code)))) return;
  let o;
  try {
    o = await gb(e.target);
  } catch {
    return;
  }
  if (t instanceof Li) {
    t.pageRead = !0;
    for (const r of [...en])
      r.target.project === e.target.project && r.target.document === e.target.document && r.basis && !vl(r.basis, o) && Xc(r);
  }
}
async function gb(e) {
  const t = await Ws(e.project, et(e));
  return ft(e) && or(t), yn(t);
}
async function fN(e, t, n = () => !0) {
  if (e.dropped) throw new Ie("editDropped", "an edit before this one was not saved", null);
  const { target: o, basis: r } = e, s = !!r?.ids;
  let a, l;
  try {
    l = yn(AE(o));
    const c = (d) => {
      if (!r) throw new Ie("editNotSentPage", "edit not sent", null);
      if (!vl(r, d) || !n(d)) throw new Ie(s ? "layersChanged" : "versionConflict", "edit not made", null);
    };
    c(l);
    for (let d = 2; ; d--)
      try {
        a = await t(o, l);
        break;
      } catch (f) {
        if (!s || d === 0 || !(f instanceof Ie && f.code === "versionConflict")) throw f;
        l = await gb(o), c(l);
      }
  } catch (c) {
    throw await uN(e, c), c;
  }
  if (en.delete(e), a.created?.length && ft(o) && (b.selection = a.created), !a.document) await Yc(l, a, () => jt());
  else if (ft(o)) {
    const { document: c } = a;
    await Yc(l, a, async () => or(c));
  }
  return a;
}
async function ca(e, t, n, { key: o = null, needs: r, done: s, onRefusal: a, silent: l = !1 } = {}) {
  let c = !1;
  return await Ht.enqueue({
    label: e,
    coalesceKey: o,
    run: async () => {
      const d = await fN(t, n, r);
      c = !0, (s || !As || t.started > Rv) && (As = !1, s ? s(d) : he(u("status.editDone", { version: d.version })));
    },
    onError: (d) => {
      !(t.dropped && d instanceof Ie && d.code === "editDropped") && !l && Ut(e, d), a?.(d);
    },
    onSuperseded: () => {
      en.delete(t);
    }
  }), c;
}
function Rp(e, t, n) {
  return { project: e, document: t.id, layer: n.id, version: Te(t), revision: Vt(yn(t)) ?? void 0, text: n.text, runs: n.runs ?? [] };
}
async function pN(e) {
  const t = A1(e);
  if (!t) return { status: "applied" };
  let n = !1;
  const o = await Ht.outcome("apply runs", async () => {
    const r = e.capture;
    if (b.project !== r.project || b.document?.id !== r.document || b.selection.length !== 1 || b.selection[0] !== r.layer) throw new Error(u("runs.notSent"));
    const s = Fe(Re(b.document)).find((d) => d.layer.id === r.layer)?.layer;
    if (!s || _r(s)) throw new Error(u("runs.notSent"));
    const a = yn(b.document), l = await Jo(r.project, et(r), t, r.version, !1, r.revision ?? null);
    n = !0;
    const c = l.document ?? await Ws(r.project, et(r));
    if (b.project !== r.project || b.document?.id !== r.document) throw new Error(u("runs.notSent"));
    Or.delete(pl(r)), mb(a, c), or(c), he(u("status.editDone", { version: l.version }));
  });
  return o.status === "applied" ? { status: "applied" } : (Ut("apply runs", o.error), { status: n ? "committed" : o.error instanceof Ie ? "refused" : "unknown", error: n ? u("runs.committed") : o.error instanceof Ie ? Jr(o.error) : `${u("runs.failed")} ${String(o.error)}` });
}
async function ge(e, t, n, o = gt(), r) {
  if (!o) return;
  const s = typeof t == "function";
  await ca(
    e,
    la(o, s ? [] : [t], r),
    (a, l) => Jo(a.project, et(a), s ? t(l) : t, Te(l), !1, Vt(l)),
    { key: s || r ? null : cN(t), onRefusal: n }
  );
}
async function hN(e, t) {
  await tn(e, t);
}
async function tn(e, t, n = gt(), o, r) {
  !n || t.length === 0 || await ca(
    e,
    la(n, t, o),
    (s, a) => gh(s.project, et(s), e, t, Te(a), Vt(a)),
    { needs: r }
  );
}
function vb(e) {
  const t = fl(e.map(({ layer: o, x: r, y: s, width: a, height: l }) => ({ x: r, y: s, width: a, height: l, rotation: o.transform.rotation ?? 0 }))), n = e.length === 1 ? e[0] : null;
  return {
    // The handles of one layer turn with it, so they use its own box.
    bounds: n ? { x: n.x, y: n.y, width: n.width, height: n.height } : t,
    box: t,
    origins: e.map(({ layer: o, x: r, y: s, width: a, height: l }) => ({
      id: o.id,
      x: o.transform.x,
      y: o.transform.y,
      absoluteX: r,
      absoluteY: s,
      width: a,
      height: l,
      rotation: o.transform.rotation ?? 0,
      layer: structuredClone(o)
    }))
  };
}
function oc(e, t, n, o) {
  if (e.button !== 0 || (e.preventDefault(), !b.document || S.canvas.getBoundingClientRect().width === 0) || b.drag && b.drag.pointerId !== e.pointerId || n === "resize" && !Fc()) return;
  qo();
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
    version: Te(b.document),
    basis: gl(gt(), t.map(({ layer: a }) => a.id)),
    generation: ++du,
    shift: e.shiftKey,
    alt: e.altKey,
    epoch: 0,
    moved: !1,
    pointer: { x: e.clientX, y: e.clientY },
    start: { left: s.left, top: s.top, scale: ku() },
    free: e.ctrlKey || e.metaKey,
    marks: [],
    turn: 0,
    ...vb(t),
    preserveSelectionScale: n === "resize" && t.length === 1 && t[0]?.layer.type === "text"
  }, !mN(b.drag)) {
    gn !== null && _t(), Jc(b.drag);
    const a = Lt;
    !b.drag.previewActive && a && a.pending.then(() => {
      b.drag && Lt === a && Jc(b.drag);
    });
  }
  try {
    r.setPointerCapture?.(e.pointerId);
  } catch {
    e.isTrusted && qt();
  }
}
function mN(e) {
  return e.mode !== "move" || !b.document || Ls === null || gn !== Te(b.document) ? !1 : (e.adoptedDelta = Ls, e.previewActive = !0, xl(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0), !0);
}
function ju(e) {
  return !b.project || !b.document ? null : `${b.project}:${Cn}:${[...e].sort().join(",")}`;
}
function bb() {
  const e = Lt;
  if (Lt = null, !!e) {
    e.baseUrl && !$o.includes(e.baseUrl) && URL.revokeObjectURL(e.baseUrl), e.selectionUrl && !$o.includes(e.selectionUrl) && URL.revokeObjectURL(e.selectionUrl);
    for (const t of e.items ?? []) $o.includes(t.url) || URL.revokeObjectURL(t.url);
  }
}
async function Su(e) {
  const t = ju(e);
  if (!t || !b.project || !b.document) return;
  if (Lt?.key === t) return Lt.pending;
  bb();
  const n = b.project, o = Te(b.document), r = rr(), s = {
    key: t,
    pending: Promise.resolve()
  };
  return Lt = s, s.pending = Promise.all([
    ni(_o(n, o, r, { exclude: e, encode: "fast" })),
    ni(_o(n, o, r, { only: e, encode: "fast" }))
  ]).then(([a, l]) => {
    if (Lt !== s) {
      URL.revokeObjectURL(a), URL.revokeObjectURL(l);
      return;
    }
    s.baseUrl = a, s.selectionUrl = l;
  }).catch(() => {
    Lt === s && (Lt = null);
  }), s.pending;
}
function Jc(e) {
  if (e.mode === "resize") {
    wi(e);
    return;
  }
  const t = Lt;
  if (e.previewActive || t?.key !== ju(e.ids) || !t.baseUrl || !t.selectionUrl) return;
  const n = document.createElement("img");
  n.id = "drag-preview-base", n.className = "drag-preview-image", n.alt = "", n.src = t.baseUrl;
  const o = document.createElement("img");
  o.id = "drag-preview-selection", o.className = "drag-preview-image drag-preview-selection", o.alt = "", o.src = t.selectionUrl, S.overlay.before(n, o), S.canvasImage.classList.add("drag-preview-hidden"), $o = [t.baseUrl, t.selectionUrl], e.previewActive = !0, xl(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
}
function _t() {
  document.getElementById("drag-preview-base")?.remove(), document.getElementById("drag-preview-selection")?.remove(), document.querySelectorAll("[data-resize-preview-item]").forEach((e) => e.remove()), S.canvasImage.classList.remove("drag-preview-hidden");
  for (const e of $o) URL.revokeObjectURL(e);
  $o = [], gn = null, Ls = null, bb();
}
function _s(e) {
  return e.handle?.length === 2 && e.origins.length === 1 && e.origins[0]?.layer.type === "image" ? !e.shift : e.shift;
}
function bl(e) {
  return !e.cancelled && e.generation === du && ft(e) && b.document !== null && e.basis !== null && vl(e.basis, yn(b.document));
}
function Bs(e) {
  e.capture.hasPointerCapture?.(e.pointerId) && e.capture.releasePointerCapture(e.pointerId);
}
function qo() {
  const e = b.drag?.mode === "resize" ? b.drag : yt;
  e && (e.cancelled = !0, du += 1, b.drag === e && (b.drag = null), yt = null, Bs(e), _t(), delete S.canvas.dataset.resizePreview, at());
}
function qt() {
  const e = b.drag;
  if (!e || e.mode === "resize") return qo();
  e.cancelled = !0, b.drag = null, Bs(e), e.adoptedDelta ? xl(e, 0, 0) : _t(), at();
}
function yb(e, t, n) {
  const o = _k(
    e.bounds,
    e.origins.length === 1 ? e.origins[0].rotation : 0,
    e.handle ?? "se",
    t,
    n,
    { ratio: _s(e), centre: e.alt },
    e.origins
  ), r = e.measurement;
  return o && r?.height !== void 0 && r.width === o.width && r.epoch === e.epoch && !_s(e) && (o.y += (o.height - r.height) / 2, o.height = r.height), o && Object.values(o).every(Number.isFinite) ? o : null;
}
function xb(e, t) {
  return e.origins.map((n) => ({ origin: n, next: e.origins.length === 1 ? t : _g(
    { x: n.absoluteX, y: n.absoluteY, width: n.width, height: n.height },
    e.bounds,
    t,
    !0
  ) }));
}
function gN(e, t) {
  const n = e.origins[0];
  if (e.origins.length !== 1 || n?.layer.type !== "text" || _s(e) || e.handle !== "e" && e.handle !== "w" || t.width === e.bounds.width || e.measurement?.width === t.width && e.measurement.epoch === e.epoch) return;
  const o = { width: t.width, epoch: e.epoch, pending: Promise.resolve(), height: void 0 };
  e.measurement = o, o.pending = hh(e.project, n.id, t.width).then((r) => {
    if (!bl(e) || e.measurement !== o || e.epoch !== o.epoch || _s(e)) return;
    const s = Math.max(1, Math.ceil(r.height));
    Number.isFinite(s) && (o.height = s, b.drag === e && yl(e));
  }).catch(() => {
  });
}
function bs(e) {
  (e.previewActive || gn !== null || document.querySelector(".drag-preview-image")) && _t(), e.previewActive = !1, S.canvas.dataset.resizePreview = "handles-only";
}
function wi(e) {
  if (!b.document || e.cancelled || !bl(e)) return;
  const t = e.next, n = Bk(b.document, e.ids), o = t ? xb(e, t) : [], r = o.some(({ origin: f, next: p }) => [
    { x: f.absoluteX, y: f.absoluteY, width: f.width, height: f.height },
    p
  ].some((h) => {
    const v = nu({ ...h, rotation: f.rotation });
    return v.x < 0 || v.y < 0 || v.x + v.width > b.document.canvas.width || v.y + v.height > b.document.canvas.height;
  })), s = S.canvasImage.getBoundingClientRect(), a = s.width === b.document.canvas.width && s.height === b.document.canvas.height, l = [...en].some((f) => ft(f.target) && ia(f));
  if (!t || !n || r || !a || l) {
    bs(e);
    return;
  }
  const c = Lt;
  if (!c || c.key !== ju(e.ids) || !c.baseUrl) {
    bs(e), Su(e.ids).then(() => {
      b.drag === e && wi(e);
    });
    return;
  }
  if (!c.items) {
    bs(e), c.itemsPending ??= (async () => {
      const f = [];
      try {
        for (const p of n) f.push({ id: p.id, url: await ni(_o(e.project, e.version, rr(), { only: [p.id], encode: "fast" })) });
        if (Lt !== c) {
          for (const p of f) URL.revokeObjectURL(p.url);
          return;
        }
        c.items = f, b.drag === e && wi(e);
      } catch {
        for (const p of f) URL.revokeObjectURL(p.url);
      }
    })();
    return;
  }
  const d = c.items.map((f) => {
    const p = o.find(({ origin: h }) => h.id === f.id);
    return Vk(
      p.origin.layer,
      { x: p.origin.absoluteX, y: p.origin.absoluteY, width: p.origin.width, height: p.origin.height },
      p.next
    );
  });
  if (d.some((f) => !f)) {
    bs(e);
    return;
  }
  if (!e.previewActive) {
    const f = document.createElement("img");
    f.id = "drag-preview-base", f.className = "drag-preview-image", f.alt = "", f.src = c.baseUrl, f.style.objectFit = "contain", S.overlay.before(f);
    for (const p of c.items) {
      const h = document.createElement("img");
      h.className = "drag-preview-image drag-preview-selection", h.dataset.resizePreviewItem = p.id, h.alt = "", h.src = p.url, h.style.objectFit = "contain", S.overlay.before(h);
    }
    S.canvasImage.classList.add("drag-preview-hidden"), $o = [c.baseUrl, ...c.items.map((p) => p.url)], e.previewActive = !0;
  }
  for (let f = 0; f < c.items.length; f += 1) {
    const p = document.querySelector(`[data-resize-preview-item="${CSS.escape(c.items[f].id)}"]`), h = d[f];
    p.style.transformOrigin = "0 0", p.style.transform = `matrix(${h[0]},${h[1]},${h[2]},${h[3]},${h[4] * s.width / b.document.canvas.width},${h[5] * s.height / b.document.canvas.height})`;
  }
  S.canvas.dataset.resizePreview = "items";
}
function yl(e) {
  if (!bl(e)) {
    Cu(e);
    return;
  }
  const t = yb(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
  if (e.invalid = t === null, e.next = t ?? void 0, !t) {
    bs(e);
    return;
  }
  gN(e, t);
  const n = S.overlay.querySelector(".handle-box");
  n && b.document && (n.style.left = `${t.x / b.document.canvas.width * 100}%`, n.style.top = `${t.y / b.document.canvas.height * 100}%`, n.style.width = `${t.width / b.document.canvas.width * 100}%`, n.style.height = `${t.height / b.document.canvas.height * 100}%`), wi(e);
}
function xl(e, t, n) {
  if (e.mode === "resize") {
    yl(e);
    return;
  }
  if (!b.document || !e.previewActive) return;
  const o = document.getElementById("drag-preview-selection");
  if (!o) return;
  const r = b.document.canvas;
  o.style.transformOrigin = "0 0", e.mode === "move" ? o.style.transform = `translate(${((e.adoptedDelta?.x ?? 0) + t) / r.width * 100}%, ${((e.adoptedDelta?.y ?? 0) + n) / r.height * 100}%)` : (o.style.transformOrigin = `${(e.bounds.x + e.bounds.width / 2) / r.width * 100}% ${(e.bounds.y + e.bounds.height / 2) / r.height * 100}%`, o.style.transform = `rotate(${e.turn}deg)`);
}
function ku() {
  const e = S.canvas.getBoundingClientRect();
  return b.document && e.width !== 0 ? b.document.canvas.width / e.width : 1;
}
function wb(e) {
  const t = b.drag;
  if (!t) return !1;
  const n = e.type === "keydown";
  if (e.key === "Escape")
    return n && (e.preventDefault(), qt()), !0;
  if (e.key === "Control" || e.key === "Meta") {
    const o = n || e.ctrlKey || e.metaKey;
    return o !== t.free && (t.free = o, Hr(t)), !0;
  }
  return e.key !== "Shift" && e.key !== "Alt" ? !1 : (jb(t, e.key === "Shift" ? n : e.shiftKey, e.key === "Alt" ? n : e.altKey), Hr(t), !0);
}
function jb(e, t, n) {
  e.shift === t && e.alt === n || (e.shift = t, e.alt = n, e.epoch += 1, e.measurement = void 0);
}
function vN() {
  const e = Wo(), t = ts(), n = S.canvas.getBoundingClientRect(), o = ku(), r = Math.floor((e.left + t.left - n.left) * o), s = Math.floor((e.top + t.top - n.top) * o);
  return {
    x: r,
    y: s,
    width: Math.ceil((e.left + e.width - t.right - n.left) * o) - r,
    height: Math.ceil((e.top + e.height - t.bottom - n.top) * o) - s
  };
}
function Mp(e) {
  const { snap: t, guides: n, margins: o } = Xo();
  if (!b.document || e.free || !t || e.mode === "resize" && e.origins.some(({ rotation: l }) => l % 360 !== 0)) return null;
  const r = hu(b.document), s = vN(), a = `${Cn}:${n}:${o}:${Object.values(s).join()}:${r === b.document.canvas ? "" : JSON.stringify(r.guides)}`;
  return e.snap?.key !== a && (e.snap = { key: a, lines: fv({ canvas: r, layers: Re(b.document), moving: new Set(e.ids), guides: n, margins: o, view: s }) }), e.snap.lines;
}
function Ip({ marks: e, ids: t }) {
  return (n) => {
    if (!e.length) return !0;
    const o = fv({ canvas: n.canvas, layers: Re(n), moving: new Set(t), guides: !0, margins: !0 });
    return e.every((r) => s1(o, r));
  };
}
function bN(e) {
  if (!b.document || !ft(e)) return !1;
  const t = Fe(Re(b.document)), n = e.ids.flatMap((o) => {
    const r = t.find(({ layer: f }) => f.id === o), s = r ? xu(t, r.parent) : null;
    if (!r || !s || !dt(r.layer)) return [];
    const { x: a, y: l, width: c, height: d } = r.layer.transform;
    return [{ layer: r.layer, x: a + s.x, y: l + s.y, width: c, height: d }];
  });
  return n.length !== e.ids.length ? !1 : (Object.assign(e, vb(n)), !0);
}
function Cu(e) {
  const t = e.cancelled || e.basis?.broken || !ft(e);
  b.drag ? qt() : qo(), !t && (Mv(), he(u("status.layersChanged"), "error"));
}
function Sb() {
  const e = b.drag ?? yt;
  if (!(!e || !b.document)) {
    if (!e.basis || !vl(e.basis, yn(b.document)) || !bN(e)) {
      Cu(e);
      return;
    }
    if (e.version = Te(b.document), e.snap = void 0, b.drag !== e) return yl(e);
    !e.previewActive && e.mode !== "resize" && Su(e.ids).then(() => {
      b.drag === e && Jc(e);
    }), e.moved && Hr(e);
  }
}
let ds = { key: "", nodes: [] };
function kb(e) {
  if (!b.document) return;
  const { canvas: t } = b.document, n = e.map(({ axis: o, at: r }) => `${o}${r}`).join();
  if (!(n === ds.key && ds.nodes.every((o) => o.isConnected))) {
    for (const o of ds.nodes) o.remove();
    ds = { key: n, nodes: e.map(({ axis: o, at: r }) => {
      const s = document.createElement("div");
      return s.className = `smart-guide ${o}`, s.dataset.position = String(r), s.dataset.paper = Nx(t.background) ? "dark" : "light", s.style[o === "vertical" ? "left" : "top"] = ph(t, { axis: o, position: r }), s;
    }) }, S.overlay.append(...ds.nodes);
  }
}
function Hr(e, t) {
  if (!b.document || (t && (e.pointer = { x: t.clientX, y: t.clientY }, e.free = t.ctrlKey || t.metaKey, e.mode === "resize" && jb(e, t.shiftKey, t.altKey)), !e.moved && Math.hypot(e.pointer.x - e.startX, e.pointer.y - e.startY) <= r1)) return;
  const n = S.canvas.getBoundingClientRect();
  if (n.width === 0) return;
  e.moved = !0;
  const o = ku(), { start: r } = e, s = (d, f, p, h) => o === r.scale ? (d - f - (p - h)) * o : (d - p) * o - (f - h) * r.scale;
  let a = s(e.pointer.x, e.startX, n.left, r.left), l = s(e.pointer.y, e.startY, n.top, r.top);
  if (e.marks = [], e.mode === "move")
    ({ dx: a, dy: l, marks: e.marks } = a1(e.box, a, l, Mp(e), Zf * o));
  else if (e.mode === "resize") {
    const d = Mp(e);
    d && ({ dx: a, dy: l, marks: e.marks } = i1(e.box, e.handle ?? "se", a, l, { ratio: _s(e), centre: e.alt }, d, Zf * o));
  } else {
    const d = { x: e.bounds.x + e.bounds.width / 2, y: e.bounds.y + e.bounds.height / 2 }, f = { x: (e.startX - r.left) * r.scale - d.x, y: (e.startY - r.top) * r.scale - d.y };
    e.turn = (Math.atan2(f.y + l, f.x + a) - Math.atan2(f.y, f.x)) * 180 / Math.PI;
  }
  if (e.lastDelta = { x: a, y: l }, xl(e, a, l), e.mode === "resize") {
    if (b.drag !== e) return;
    e.marks = e.next ? l1(e.next, e.marks) : [];
  }
  kb(e.marks);
  const c = S.overlay.querySelector(".handle-box");
  c && (e.mode === "move" ? (c.style.left = `${(e.bounds.x + a) / b.document.canvas.width * 100}%`, c.style.top = `${(e.bounds.y + l) / b.document.canvas.height * 100}%`) : e.mode === "rotate" && (c.style.transform = `rotate(${(e.origins.length === 1 ? e.origins[0].rotation : 0) + e.turn}deg)`));
}
function Cb(e) {
  if (!b.document || e.length < 2) return [...e];
  const t = new Map(Fe(Re(b.document)).map(({ layer: n, parent: o }) => [n.id, o]));
  return e.filter((n) => {
    for (let o = t.get(n); o; o = t.get(o)) if (e.includes(o)) return !1;
    return !0;
  });
}
window.addEventListener("pointermove", (e) => {
  b.drag && e.pointerId === b.drag.pointerId && Hr(b.drag, e);
});
window.addEventListener("pointerup", async (e) => {
  const t = b.drag;
  if (!t || e.pointerId !== t.pointerId || (Hr(t, e), b.drag !== t)) return;
  if (kb([]), t.mode === "resize") {
    if (t.lastDelta ??= { x: 0, y: 0 }, yl(t), b.drag = null, yt = t, Bs(t), await t.measurement?.pending, yt !== t) return;
    if (!bl(t)) {
      Cu(t);
      return;
    }
    if (t.invalid) {
      qo();
      return;
    }
    const s = yb(t, t.lastDelta.x, t.lastDelta.y);
    if (!s) {
      qo();
      return;
    }
    if (s.x === t.bounds.x && s.y === t.bounds.y && s.width === t.bounds.width && s.height === t.bounds.height) {
      yt = null, _t(), at();
      return;
    }
    const a = [];
    for (const { origin: l, next: c } of xb(t, s)) {
      const d = c.x - l.absoluteX, f = c.y - l.absoluteY;
      (d !== 0 || f !== 0) && a.push({ op: "move", id: l.id, dx: d, dy: f }), (c.width !== l.width || c.height !== l.height) && a.push({ op: "resize", id: l.id, width: c.width, height: c.height });
    }
    if (yt = null, !a.length) {
      _t(), at();
      return;
    }
    gn = t.previewActive ? t.version + 1 : null, Ls = null, await tn("resize selection", a, t, t.basis, Ip(t)), delete S.canvas.dataset.resizePreview;
    return;
  }
  b.drag = null, Bs(t);
  const { x: n, y: o } = t.lastDelta ?? { x: 0, y: 0 }, r = t.mode === "move" ? n === 0 && o === 0 ? [] : Cb(t.ids).map((s) => ({ op: "move", id: s, dx: n, dy: o })) : t.turn ? t.origins.map((s) => ({ op: "rotate", id: s.id, degrees: Math.round((s.rotation + t.turn) * 10) / 10 })) : [];
  if (!r.length) {
    gn === null && _t();
    return;
  }
  gn = Te(b.document) + 1, Ls = t.mode === "move" ? { x: (t.adoptedDelta?.x ?? 0) + n, y: (t.adoptedDelta?.y ?? 0) + o } : null, tn(t.mode === "move" ? "move selection" : "rotate selection", r, t, t.basis, Ip(t));
});
window.addEventListener("pointercancel", (e) => {
  b.drag?.pointerId === e.pointerId && qt();
});
window.addEventListener("lostpointercapture", (e) => {
  b.drag?.pointerId === e.pointerId && qt();
}, !0);
window.addEventListener("blur", qt);
function da() {
  if (!b.document) return [];
  const e = Fe(Re(b.document));
  return e.flatMap(({ layer: t, parent: n }) => {
    if (!b.selection.includes(t.id)) return [];
    const o = yu(e, n);
    return o ? [{
      layer: t,
      x: t.transform.x + o.x,
      y: t.transform.y + o.y,
      width: t.transform.width,
      height: t.transform.height
    }] : [];
  });
}
function yN(e = da()) {
  if (e.length === 0) return null;
  if (e.length === 1) {
    const t = e[0];
    return { x: t.x, y: t.y, width: t.width, height: t.height };
  }
  return fl(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function Eb(e = da()) {
  return e.length === 0 ? null : fl(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function Eu(e) {
  const t = e.getBoundingClientRect();
  return { left: t.left, top: t.top, width: t.width, height: t.height };
}
function Wo() {
  const e = S.stageViewport.getBoundingClientRect();
  return {
    left: e.left + S.stageViewport.clientLeft,
    top: e.top + S.stageViewport.clientTop,
    width: S.stageViewport.clientWidth,
    height: S.stageViewport.clientHeight
  };
}
function xN() {
  const e = Wo();
  return { x: e.left + e.width / 2, y: e.top + e.height / 2 };
}
function Nb() {
  if (!b.document) return;
  uu.reposition(), S.stageViewport.classList.add("has-canvas"), S.stageViewport.classList.toggle("at-fit", b.zoom === null), S.stage.classList.add("has-canvas");
  const e = ts(), t = ou(b.document.canvas, b.zoom ?? sa(e)), n = Wo();
  Uc = { width: n.width, height: n.height };
  const o = Kg(n, e, ab, window.devicePixelRatio || 1), r = Yv(o, Gv(t));
  gu = { insets: e, margins: r, pasteboard: o }, vi = t.scale, Do = t, Uo = { x: e.left + r.left, y: e.top + r.top }, S.canvas.style.width = `${t.width}px`, S.canvas.style.height = `${t.height}px`, S.canvas.style.margin = `${r.top}px ${r.right}px ${r.bottom}px ${r.left}px`, S.canvas.style.setProperty("--canvas-scale", String(t.scale)), S.stage.style.width = `${e.left + r.left + t.width + r.right + e.right}px`, S.stage.style.height = `${e.top + r.top + t.height + r.bottom + e.bottom}px`, Xv(t);
}
function wN() {
  S.stageViewport.classList.remove("has-canvas", "at-fit"), S.stage.classList.remove("has-canvas"), S.stage.style.width = "", S.stage.style.height = "", S.canvas.style.margin = "";
}
let rc = null;
function jN() {
  const e = window.devicePixelRatio || 1;
  if (rc?.density !== e) {
    const t = document.createElement("div");
    t.className = "stage-scroll-probe", t.style.cssText = "position:absolute;top:0;left:0;width:100px;height:100px;overflow:scroll;visibility:hidden;contain:strict", document.body.append(t), rc = { density: e, x: t.offsetWidth - t.clientWidth, y: t.offsetHeight - t.clientHeight }, t.remove();
  }
  return rc;
}
function SN() {
  if (!b.document) return { x: 0, y: 0 };
  const e = ts(), t = ou(b.document.canvas, b.zoom ?? sa(e));
  return {
    x: e.left + (S.stageViewport.clientWidth - e.left - e.right - t.width) / 2,
    y: e.top + (S.stageViewport.clientHeight - e.top - e.bottom - t.height) / 2
  };
}
function Nu(e) {
  const t = window.devicePixelRatio || 1, n = (o) => Math.round(o * t) / t;
  S.stageViewport.scrollLeft = n(Uo.x - e.x), S.stageViewport.scrollTop = n(Uo.y - e.y), On = { left: S.stageViewport.scrollLeft, top: S.stageViewport.scrollTop }, Qr(!0);
}
function ua() {
  if (!b.document || !On) return !1;
  const e = S.stageViewport.scrollLeft, t = S.stageViewport.scrollTop;
  return Math.abs(e - On.left) < 0.75 && Math.abs(t - On.top) < 0.75 ? !1 : (On = { left: e, top: t }, b.pan = { x: Uo.x - e, y: Uo.y - t }, !0);
}
function Pu(e) {
  const t = e === null ? u("canvas.zoomFit") : `${ve(Math.round(e * 100))}%`;
  S.zoomValue.textContent !== t && (S.zoomValue.textContent = t);
}
function Ur() {
  b.document && (Pn(), ua(), Nb(), Nu(b.pan ?? SN()), Pu(b.zoom), S.zoomValue.title = b.zoom === null ? u("canvas.zoomFitPercent", { percent: ve(Math.round(sa() * 100)) }) : u("canvas.zoomResetFit"), Qr());
}
function wl() {
  !b.document || S.canvas.hidden || (b.zoom === null && (b.pan = null), Ur(), Xn());
}
function Pb() {
  Un !== 0 && window.cancelAnimationFrame(Un), Un = 0, wt = null, S.canvas.style.transform = "", S.canvas.classList.remove("camera-moving"), window.clearTimeout(go), go = 0, ra.clearWaiting(), Dn.clearWaiting(), qc = null, On = null, gu = null, Do = null, Ct.layout(null), pn();
}
function Xn() {
  window.clearTimeout(go), go = window.setTimeout(() => {
    go = 0, Pn(), ZE(), Qr(), pn();
  }, KE), pn();
}
function jl() {
  if (!b.document || S.canvas.hidden) return null;
  const e = wt;
  if (e) {
    if (e.stale) {
      const o = S.canvas.getBoundingClientRect();
      e.left = o.left - e.painted.x, e.top = o.top - e.painted.y, e.view = Wo(), e.stale = !1;
    }
    return e;
  }
  const t = Eu(S.canvas);
  if (t.width <= 0 || t.height <= 0) return null;
  const n = aa();
  return wt = {
    left: t.left,
    top: t.top,
    width: t.width,
    height: t.height,
    view: Wo(),
    from: n,
    zoom: n,
    x: 0,
    y: 0,
    painted: { x: 0, y: 0 },
    zoomed: !1,
    stale: !1
  }, S.canvas.classList.add("camera-moving"), wt;
}
function Tb(e) {
  const t = gu;
  if (!t || !b.document) return;
  const n = e.zoomed ? ou(b.document.canvas, e.zoom) : { width: e.width, height: e.height };
  let o = e.view, r = t.margins;
  if (e.zoomed && b.zoom === null) {
    const l = jN();
    o = { ...o, width: Math.max(1, o.width - l.x), height: Math.max(1, o.height - l.y) }, r = Kg(o, t.insets, ab, window.devicePixelRatio || 1);
  } else e.zoomed && (r = t.pasteboard);
  e.zoomed && "scale" in n && (r = Yv(r, Gv(n)));
  const s = Zk(o, n, t.insets, r), a = (l, c) => Math.min(c.max, Math.max(c.min, l));
  e.x = a(e.left + e.x, s.left) - e.left, e.y = a(e.top + e.y, s.top) - e.top;
}
function Rb() {
  Un === 0 && (Un = window.requestAnimationFrame(() => {
    Un = 0, kN();
  }));
}
function kN() {
  const e = wt;
  e && (S.canvas.style.transform = `translate3d(${e.x}px, ${e.y}px, 0) scale(${e.zoom / e.from})`, e.painted = { x: e.x, y: e.y }, e.zoomed && Pu(e.zoom), Qr(!0));
}
function CN(e, t, n) {
  const o = jl();
  o && (Mb(o, o.zoom * e, t, n), Rb(), Xn());
}
function Mb(e, t, n, o) {
  const r = di(t), s = r / e.zoom;
  s !== 1 && (e.x = n - e.left - (n - e.left - e.x) * s, e.y = o - e.top - (o - e.top - e.y) * s, e.zoom = r, e.zoomed = !0), Tb(e);
}
function EN(e, t) {
  const n = jl();
  if (!n) {
    S.stageViewport.scrollLeft -= e, S.stageViewport.scrollTop -= t;
    return;
  }
  (e !== 0 || t !== 0) && FE(), n.x += e, n.y += t, Tb(n), Rb(), Xn();
}
function Pn() {
  const e = wt;
  e && (e.stale && jl(), wt = null, Un !== 0 && window.cancelAnimationFrame(Un), Un = 0, S.canvas.style.transform = "", S.canvas.classList.remove("camera-moving"), b.document && (e.zoomed && (b.zoom = e.zoom), b.pan = {
    x: e.left + e.x - e.view.left,
    y: e.top + e.y - e.view.top
  }, Nb(), Nu(b.pan), Pu(b.zoom), S.zoomValue.title = b.zoom === null ? u("canvas.zoomFitPercent", { percent: ve(Math.round(sa() * 100)) }) : u("canvas.zoomResetFit"), pn()));
}
function ns(e, t = xN()) {
  if (!b.document) return;
  if (Pn(), e === null) {
    b.zoom = null, b.pan = null, Ur(), Xn();
    return;
  }
  const n = jl();
  n ? (Mb(n, e, t.x, t.y), n.zoomed = !0, n.zoom = di(n.zoom), Pn()) : (b.zoom = di(e), Ur()), Xn();
}
function Ko(e) {
  const t = gt();
  if (!b.document || !t || !dt(e)) return;
  const n = Fe(Re(b.document)), o = n.find(({ layer: h }) => h.id === e.id), r = yu(n, o?.parent ?? null), s = gl(t);
  if (!r || !s) return;
  S.overlay.querySelector(".inline-text-editor")?.remove();
  const a = NN(t, e.id);
  let l = us.has(a);
  const c = document.createElement("textarea");
  c.className = "inline-text-editor", c.value = us.get(a) ?? e.text, c.setAttribute("aria-label", u("canvas.editText")), c.dataset.i18nAttr = "aria-label:canvas.editText", c.style.left = `${(e.transform.x + r.x) / b.document.canvas.width * 100}%`, c.style.top = `${(e.transform.y + r.y) / b.document.canvas.height * 100}%`, c.style.width = `${e.transform.width / b.document.canvas.width * 100}%`, c.style.height = `${e.transform.height / b.document.canvas.height * 100}%`, c.style.transformOrigin = "center", c.style.transform = `rotate(${e.transform.rotation ?? 0}deg)`, c.style.fontFamily = e.fontFamily, c.style.fontSize = `max(12px, calc(${e.fontSize}px * var(--canvas-scale, 1)))`, c.style.lineHeight = String(e.lineHeight ?? 1.2), c.style.textAlign = e.align ?? "left", c.style.color = EE(e.color) ?? "#000000", S.overlay.append(c);
  const d = b;
  d.editingText = { id: e.id, original: e.text }, Kc.add(s), c.focus(), c.select();
  let f = !1;
  const p = (h) => {
    if (f) return;
    f = !0;
    const v = c.value;
    if (c.remove(), d.editingText = null, ji = null, Kc.delete(s), h === "leave" && l && v !== e.text) {
      us.set(a, v), he(u("status.textKept"), "error"), at();
      return;
    }
    if (us.delete(a), h === "discard" || v === e.text) return at();
    ge("edit text", { op: "update", id: e.id, text: v }, (g) => {
      const y = b.document && ft(t) ? b.document : null, w = y && Fe(Re(y)).find((x) => x.layer.id === e.id)?.layer;
      if (!(w?.type === "text" && w.text === v)) {
        if (y && !w) {
          he(u("status.textLayerGone", { text: v }), "error");
          return;
        }
        us.set(a, v), w?.type === "text" && !b.drag && !yt && !b.editingText && !Ht.size && Ko(w), b.editingText?.id !== e.id ? he(u("status.textKept"), "error") : g instanceof Ie && g.code === "versionConflict" && he(u("status.textKeptOpen"), "error");
      }
    }, t, s);
  };
  ji = () => p("leave"), c.addEventListener("input", () => {
    l = !1;
  }), c.addEventListener("keydown", (h) => {
    h.key === "Escape" ? (h.preventDefault(), p("discard")) : h.key === "Enter" && (h.ctrlKey || h.metaKey) && (h.preventDefault(), p("save"));
  }), c.addEventListener("blur", () => p("leave"));
}
let ji = null;
const us = /* @__PURE__ */ new Map(), NN = (e, t) => `${e.project}
${e.document}
${t}`;
function Tu(e) {
  wd(() => PN(e));
}
function PN(e) {
  for (const r of sc) r();
  sc = [];
  const t = da(), n = yN(t);
  if (!n || e.length === 0) return;
  const o = [
    ["X", n.x, "x"],
    ["Y", n.y, "y"],
    ["W", n.width, "width"],
    ["H", n.height, "height"],
    ["°", e.length === 1 ? e[0]?.transform.rotation ?? 0 : 0, "rotation"]
  ];
  for (const [r, s, a] of o) {
    const l = Nt(S.positionFields, {
      id: `position-${a}`,
      label: r,
      type: "number",
      scrub: a === "width" || a === "height" ? { min: 1 } : {},
      value: String(Math.round(s * 10) / 10),
      className: "position-field-input",
      disabled: e.some((c) => !dt(c)) || a === "rotation" && e.length > 1,
      onCommit: async (c) => {
        const d = Number(c);
        if (Number.isFinite(d))
          if (a === "x" || a === "y") {
            const f = a === "x" ? d - n.x : 0, p = a === "y" ? d - n.y : 0;
            tn("position selection", e.map((h) => ({ op: "move", id: h.id, dx: f, dy: p })));
          } else if (a === "rotation" && e[0])
            ge("rotate layer", { op: "rotate", id: e[0].id, degrees: d });
          else {
            if (a === "width" && e.length === 1 && e[0]?.type === "text") {
              const { id: h, transform: { height: v } } = e[0], g = Math.max(1, d);
              Ho("resize text box", async (y, w) => {
                const x = await hh(y.project, h, d).then((C) => Math.max(1, Math.ceil(C.height)), () => v);
                return gh(
                  y.project,
                  et(y),
                  "resize text box",
                  [{ op: "resize", id: h, width: g, height: x }],
                  Te(w),
                  Vt(w)
                );
              });
              return;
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
              } : _g(h, n, f), g = v.x - h.x, y = v.y - h.y;
              (g || y) && p.push({ op: "move", id: h.layer.id, dx: g, dy: y }), p.push({
                op: "resize",
                id: h.layer.id,
                width: v.width,
                height: v.height
              });
            }
            tn("resize selection", p);
          }
      }
    });
    sc.push(l);
  }
}
let sc = [];
function Jn(e) {
  const t = e ?? !Ai();
  if (Dx(t), !t) return;
  Tu(Zt());
  const o = S.inspector.querySelector(".position-button")?.getBoundingClientRect(), r = S.inspector.getBoundingClientRect().left + 8, s = S.structure.getBoundingClientRect().left, a = (o?.right ?? r + 320) - 320;
  S.positionPopover.style.left = `${Math.max(r, Math.min(s - 332, a))}px`, S.positionPopover.style.top = `${Math.min(window.innerHeight - 520, (o?.bottom ?? 100) + 8)}px`, S.positionPopover.querySelector("[data-canvas-anchor]")?.focus();
}
const Ib = "assemblash-layer-clipboard-v1";
function Si() {
  if (!b.project || !b.document || b.selection.length === 0) return !1;
  const e = Fe(Re(b.document)), t = new Set(b.selection), n = e.filter(({ layer: o, parent: r }) => t.has(o.id) && (!r || !t.has(r))).map(({ layer: o }) => structuredClone(o));
  return sessionStorage.setItem(Ib, JSON.stringify({ project: b.project, layers: n })), he(Ke("editor.copiedLayers", n.length)), n.length > 0;
}
function Ab() {
  if (!b.project) return null;
  try {
    const e = JSON.parse(sessionStorage.getItem(Ib) ?? "null");
    return e?.project === b.project && Array.isArray(e.layers) ? e.layers : null;
  } catch {
    return null;
  }
}
function Lb() {
  const e = Ab();
  if (!e || !b.project) {
    he(u("editor.nothingToPaste"), "error");
    return;
  }
  tn("paste layers", [{
    op: "insertLayerTree",
    sourceProject: b.project,
    layers: e,
    position: { at: "root" },
    offsetX: 20,
    offsetY: 20
  }]);
}
function Vs(e = "delete selection") {
  const t = Zt();
  t.length === 0 || t.some((n) => !dt(n)) || tn(e, t.map((n) => ({ op: "delete", id: n.id })));
}
function Ia(e) {
  if (!b.document || b.selection.length !== 1) return;
  const t = b.selection[0], n = Fe(Re(b.document)), o = n.find(({ layer: d }) => d.id === t);
  if (!o || !dt(o.layer)) return;
  const r = o.parent ? n.find(({ layer: d }) => d.id === o.parent)?.layer : null, s = r?.type === "group" ? r.children ?? [] : Re(b.document), a = s.findIndex((d) => d.id === t);
  let l = a;
  if (e === "front" && (l = s.length - 1), e === "forward" && (l = Math.min(s.length - 1, a + 1)), e === "backward" && (l = Math.max(0, a - 1)), e === "back" && (l = 0), l === a) return;
  const c = o.parent ? { at: "in", parent: o.parent, index: l } : { at: "root", index: l };
  ge(`send ${e}`, { op: "reorder", id: t, to: c });
}
function Hs(e, t) {
  $t.open(Ru(Zt()), e, t);
}
function Ru(e) {
  const t = e.length > 0 && e.every(dt), n = e.length === 1 ? e[0] : null, o = [], r = (l, c, d, f = !1) => {
    o.push({ kind: "item", key: l, icon: c, disabled: f, run: d });
  }, s = () => {
    o.push({ kind: "separator" });
  };
  n?.type === "text" && (r("context.editText", "ph-pencil-simple", () => Ko(n), !t), s()), r("context.cut", "ph-scissors", () => {
    Si() && Vs("cut layers");
  }, !t), r("context.copy", "ph-copy", () => {
    Si();
  }, e.length === 0), r("context.paste", "ph-clipboard-text", Lb, !Ab()), r("context.duplicate", "ph-copy-simple", () => {
    tn("duplicate", e.map((l) => ({ op: "duplicate", id: l.id })));
  }, !t), r("context.delete", "ph-trash", () => Vs(), !t), s(), r("context.bringFront", "ph-arrow-line-up", () => Ia("front"), !n || !t), r("context.bringForward", "ph-arrow-up", () => Ia("forward"), !n || !t), r("context.sendBackward", "ph-arrow-down", () => Ia("backward"), !n || !t), r("context.sendBack", "ph-arrow-line-down", () => Ia("back"), !n || !t), s(), r("context.group", "ph-stack", () => {
    ge("group", { op: "group", ids: e.map((l) => l.id) });
  }, e.length < 2 || !t), r("context.ungroup", "ph-stack-minus", () => {
    n && ge("ungroup", { op: "ungroup", id: n.id });
  }, n?.type !== "group" || !t);
  const a = e.length > 0 && e.every((l) => l.locked);
  return r(a ? "context.unlock" : "context.lock", a ? "ph-lock-open" : "ph-lock", () => {
    const l = e.filter((c) => !!c.locked === a).map((c) => ({ op: "setLocked", id: c.id, locked: !a }));
    n && l[0] ? ge(a ? "unlock layer" : "lock layer", l[0]) : l.length && tn(a ? "unlock layers" : "lock layers", l);
  }, !e.length || e.some((l) => _r(l, !0) !== null)), r(n?.visible === !1 ? "context.show" : "context.hide", n?.visible === !1 ? "ph-eye" : "ph-eye-slash", () => {
    n && ge(n.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: n.id, visible: n.visible === !1 });
  }, !n || !t), r("context.rename", "ph-pencil-simple", () => {
    if (!n) return;
    Eo("layers");
    const l = S.layers.querySelector(`[data-id="${CSS.escape(n.id)}"]`);
    l && (l.focus(), l.dispatchEvent(new KeyboardEvent("keydown", { key: "F2", bubbles: !0 })));
  }, !n || !t), s(), r("context.alignLeft", "ph-align-left-simple", () => pr("left"), !t), r("context.alignHorizontalCenters", "ph-align-center-horizontal", () => pr("centerHorizontal"), !t), r("context.alignRight", "ph-align-right-simple", () => pr("right"), !t), r("context.alignTop", "ph-align-top-simple", () => pr("top"), !t), r("context.alignVerticalMiddles", "ph-align-center-vertical", () => pr("centerVertical"), !t), r("context.alignBottom", "ph-align-bottom-simple", () => pr("bottom"), !t), r("context.distributeHorizontally", "ph-columns", () => {
    ge("distribute horizontally", { op: "distribute", ids: e.map((l) => l.id), axis: "horizontal" });
  }, !t || e.length < 3), r("context.distributeVertically", "ph-rows", () => {
    ge("distribute vertically", { op: "distribute", ids: e.map((l) => l.id), axis: "vertical" });
  }, !t || e.length < 3), o;
}
function pr(e) {
  if (!b.document) return;
  const t = Zt(), n = t.map((a) => a.id);
  if (t.length !== 1) {
    ge("align selection", { op: "align", ids: n, edge: e });
    return;
  }
  const o = Eb(da());
  if (!o) return;
  let r = 0, s = 0;
  e === "left" && (r = -o.x), e === "centerHorizontal" && (r = b.document.canvas.width / 2 - (o.x + o.width / 2)), e === "right" && (r = b.document.canvas.width - (o.x + o.width)), e === "top" && (s = -o.y), e === "centerVertical" && (s = b.document.canvas.height / 2 - (o.y + o.height / 2)), e === "bottom" && (s = b.document.canvas.height - (o.y + o.height)), (r !== 0 || s !== 0) && ge("align layer to canvas", { op: "move", id: t[0].id, dx: r, dy: s });
}
function ki(e) {
  qt(), He("open", () => ha(e));
}
const fa = /* @__PURE__ */ new Map();
let $b = [];
function Sl(e) {
  return e.record.state.document?.name ?? fa.get(e.id) ?? e.id;
}
const Db = Z("project-tabs-root"), zo = new Nv(Db, () => !Ht.active && $v()), TN = XC({
  images: zo,
  activate: (e) => {
    de.active?.id !== e && (qt(), He("switch tab", () => ha(e)));
  },
  close: (e) => {
    qt(), He("close tab", () => MN(e));
  },
  move: (e, t) => {
    de.move(e, t) && (sn(), Wn());
  }
}, Db);
function sn() {
  TN.setTabs(de.all.map((e) => ({
    id: e.id,
    name: Sl(e),
    active: e === de.active,
    changed: e.changed,
    group: e.group,
    revision: e.record.state.document ? e.record.thumbnailRevision : null
  }))), S.home.setAttribute("aria-pressed", String(de.active === null));
}
async function RN(e) {
  const n = (await Ox(e)).pages.map((s) => s.project), o = BC(n, de.all.map((s) => s.id));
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
    for (const s of o.toOpen) r.push([s, await vd(s, Zo(s))]);
  } catch (s) {
    for (const [a] of r) await fh(a).catch(() => !1);
    throw s;
  }
  pa();
  for (const [s, a] of r) {
    const { entry: l } = de.open(s, () => lu(s));
    l.record.state.document = a, l.record.thumbnailRevision++;
  }
  de.arrange(o.order), de.setGroup(e, o.pages), await qr(de.find(o.pages[0])), Wn(), he(u("pageSets.opened", { set: e, count: o.pages.length }));
}
let Zc = Promise.resolve();
function Ob(e) {
  e.layerQuery = $s, e.historySnapshot = hn, e.activeDock = zr, e.addSection = S.addPanel.classList.contains("collapsed") ? null : qs, e.templateDraft = Gn.draft(), e.templateOpen = e.addSection === "add-template-section" && S.openTemplates.hidden, zt?.keep();
}
Sn.configure({
  status: fu,
  discard: lv,
  canSave: DC,
  failedWrites: () => $c,
  async save(e, t) {
    const n = await Ht.outcome("save tabs", async () => {
      if ($c !== t || b.drag || yt || b.editingText || document.querySelector("[data-scrubbing], [data-unapplied-paint]") || [...Or.values()].some((s) => s.pending))
        throw new Error("unfinished edit");
      Pn(), ua(), de.active && Ob(de.active.record);
      const o = zb();
      await Zc, await uh(o);
      const r = ru(await th());
      if (r.active !== o.active || JSON.stringify(r.projects) !== JSON.stringify(o.projects))
        throw new Error("the workspace did not confirm the open tabs");
      $C({
        identity: e,
        active: o.active,
        home: !de.active,
        runs: [...Or.values()],
        tabs: de.all.map(({ id: s, changed: a, group: l, record: c }) => {
          if (!c.state.document) throw new Error("tab still loading");
          const { selection: d, zoom: f, pan: p } = c.state, h = c.templateDraft, v = c.state.document.id;
          return {
            id: s,
            document: v,
            changed: a,
            group: l,
            selection: d,
            zoom: f,
            pan: p,
            layerQuery: c.layerQuery,
            activeDock: c.activeDock,
            addSection: c.addSection,
            templateOpen: c.templateOpen,
            canvas: c.canvasDrafts.get(v),
            pageCanvases: [...c.canvasDrafts].filter(([g]) => g !== v),
            template: h ? { ...h, values: [...h.values] } : void 0
          };
        })
      });
    }, { background: !0 });
    if (n.status !== "applied") throw n.error;
  }
});
function zb() {
  const e = de.serialize();
  return e.active === null && Bt !== null && de.has(Bt) && (e.active = Bt), e;
}
function Wn() {
  const e = zb();
  Zc = Zc.then(() => uh(e)).catch((t) => {
    console.error("could not save the open tabs", t);
  });
}
function pa() {
  qN(), ji?.();
  const e = de.active;
  if (!e) return;
  const t = e.record;
  qt(), Yn.cancel(), Pn(), ua(), Pb(), Ob(t), b.drag = null, $t.close(), Jn(!1), _t(), Fb(), Wa++, Hc++, Wc++, ro.clear();
}
function Fb() {
  yi(null), Ka = null, delete S.canvasImage.dataset.previewName, bi = null, qn = null, Vr();
}
function Fo(e) {
  de.activate(e?.id ?? null), e && (hd(e.id), vn.snapshot().visible && (vn.hide(), qs === "add-fonts-section" && Tn()), S.canvasEmpty.hidden = !0), Bt = null;
  const t = e?.record;
  if (b = t?.state ?? iu(null), xv(b.document), ch(b.project, b.document), $s = t?.layerQuery ?? "", hn = t?.historySnapshot ?? null, zr = t?.activeDock ?? "layers", t && !Ap) {
    Ap = !0;
    const n = ps("view");
    if ((n === "history" || n === "activity" || n === "properties") && (zr = n), !nn()) {
      const o = ps("drawer");
      o === "closed" ? t.addSection = null : o && Us.some(([r]) => r === o) && (t.addSection = o);
    }
    S.structure.classList.toggle("dock-closed", ps("dock") === "closed"), S.dockToggle.setAttribute("aria-expanded", String(Cl())), ed = ps("panels") === "hidden";
  }
  if (sr(), Co.setCurrentProject(e?.id ?? null), t && t.addSection !== void 0) {
    if (t.addSection === null) Tn();
    else if (t.addSection !== qs || S.addPanel.classList.contains("collapsed")) {
      const n = Us.find(([o]) => o === t.addSection);
      n && os(n[0], n[2]);
    }
  }
  sn();
}
async function ha(e) {
  const t = de.active, n = Bt;
  if (e && !de.has(e) && !Lu()) return;
  if (t && t.id === e) {
    b.selection = [], _t(), await Qc();
    return;
  }
  if (pa(), e === null) {
    Fo(null), Pr(), Wn();
    return;
  }
  const o = de.find(e);
  if (o) {
    await qr(o), Wn();
    return;
  }
  const { entry: r } = de.open(e, () => lu(e));
  try {
    Fo(r), await Qc();
  } catch (s) {
    throw de.close(r.id), Fo(null), Bt = n, t && de.has(t.id) ? await qr(t).catch(() => Pr()) : Pr(), s;
  }
  sn(), Wn();
}
async function qr(e) {
  Fo(e);
  const t = e.record;
  if (!b.document) {
    await Qc(t.templateDraft);
    return;
  }
  try {
    await jt();
  } catch (n) {
    throw or(b.document), n;
  }
  await Gn.projectChanged(t.templateDraft), t.addSection === "add-template-section" && El(t.templateOpen), kl(), sn(), he(u("projects.opened", { name: Sl(e) }));
}
async function MN(e) {
  const t = de.find(e);
  if (!t) return;
  const n = Sl(t), o = de.active === t;
  o && pa();
  const { next: r } = de.close(e);
  Bt === e && (Bt = de.all[0]?.id ?? null), zo.forget(e), sn();
  const s = md(e);
  o && await lb(), await s, pu(e), await fh(e), o && (r ? await qr(r) : (Fo(null), Pr())), Wn(), he(u("tabs.closed", { name: n }));
}
async function IN(e) {
  const t = de.find(e);
  if (!t) return;
  const n = de.active === t;
  n && pa();
  const { next: o } = de.close(e);
  Bt === e && (Bt = de.all[0]?.id ?? null), zo.forget(e), md(e), pu(e), $i(e, null), n && (o ? await qr(o) : (Fo(null), Pr())), sn(), Wn();
}
async function AN(e, t, n) {
  const o = n ? { projects: n.tabs.map((s) => s.id), active: n.active } : ru(t);
  for (const s of o.projects)
    if (!(de.has(s) || e && e.size <= ao && !e.has(s)))
      try {
        const a = await vd(s, await hl(s));
        Ks(s, et({ project: s, document: a.id }));
        const { entry: l } = de.open(s, () => lu(s));
        l.record.state.document = a;
        const c = n?.tabs.find((d) => d.id === s && d.document === a.id);
        if (c && n) {
          l.changed = c.changed, l.group = c.group, l.record.state.selection = c.selection, l.record.state.pan = c.pan, l.record.state.zoom = c.zoom === null ? null : di(c.zoom), l.record.layerQuery = c.layerQuery, l.record.activeDock = c.activeDock, l.record.addSection = c.addSection, l.record.templateOpen = c.templateOpen, l.record.canvasDrafts = new Map(c.pageCanvases ?? []), c.canvas && l.record.canvasDrafts.set(a.id, c.canvas), c.template && (l.record.templateDraft = { ...c.template, values: new Map(c.template.values) });
          for (const d of n.runs)
            d.capture?.project !== s || d.capture.document !== a.id || !Array.isArray(d.rows) || (d.rows = d.rows.map((f) => ({ ...f, key: Ic().key })), Or.set(pl(d.capture), d));
        }
      } catch (a) {
        console.error(`could not restore the tab of ${s}`, a);
      }
  if (de.size === 0) return;
  const r = de.find(o.active) ?? de.all[0];
  try {
    await qr(r);
  } catch (s) {
    Ut("open", s);
  }
  sn(), Wn();
}
function kl() {
  S.renameProject.disabled = !b.project, S.duplicateProject.disabled = !b.project, S.deleteProject.disabled = !b.project, S.reload.disabled = !b.project;
}
async function Qc(e = null) {
  try {
    await jt();
  } catch (t) {
    const n = t instanceof Ie ? t.details : null, o = n && typeof n.pid == "number" ? n.pid : null;
    if (!(t instanceof Ie) || t.code !== "projectLocked" || o === null || !b.project)
      throw t;
    const r = fa.get(b.project) ?? b.project;
    if (!window.confirm(u("projects.recoverLockConfirm", { pid: o, tab: r }))) throw t;
    await jx(b.project, o), await jt(), he(u("projects.recovered"));
  }
  if (await Gn.projectChanged(e), kl(), sn(), he(u("projects.opened", { name: b.document?.name ?? b.project ?? "" })), b.project)
    try {
      const t = await Sx(b.project);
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
S.reload.addEventListener("click", () => {
  He("reload", async () => {
    await jt(), he(u("projects.refreshed"));
  });
});
S.newProject.addEventListener("click", () => {
  Co.setOpen(!1), _v.open();
});
let Bt = null;
async function _b() {
  const e = de.active;
  e && (pa(), Fo(null), Bt = e.id, Pr());
}
function Mu() {
  if (!de.active) {
    S.canvasEmpty.scrollTop = 0;
    return;
  }
  qt(), He("home", _b);
}
S.home.addEventListener("click", Mu);
Z("home-logo").addEventListener("click", Mu);
S.agents.addEventListener("click", () => {
  zc.open();
});
const Us = [
  ["add-text-section", "toolbar.textButton", S.addText],
  ["add-shape-section", "toolbar.elementsButton", S.addShape],
  ["add-upload-section", "toolbar.uploadsButton", S.addImage],
  ["add-template-section", "toolbar.templatesButton", S.templatesToggle],
  ["add-fonts-section", "toolbar.fontsButton", S.addFonts]
];
function Bb(e) {
  for (const t of [S.selectTool, S.addText, S.addShape, S.addImage, S.templatesToggle, S.addFonts]) {
    const n = t === e;
    t.classList.toggle("active", n), t.setAttribute("aria-pressed", String(n));
  }
}
let qs = "add-text-section", Ap = !1, ed = !1;
function nn() {
  return window.matchMedia("(max-width: 900px)").matches;
}
function Cl() {
  return nn() ? S.structure.classList.contains("mobile-open") : !S.structure.classList.contains("dock-closed");
}
function Mn(e) {
  e && So(!1, !1), nn() ? S.structure.classList.toggle("mobile-open", e) : (S.structure.classList.toggle("dock-closed", !e), b.project && Kr("dock", e ? "open" : "closed")), S.dockToggle.setAttribute("aria-expanded", String(Cl()));
}
function Er() {
  return S.workspace.classList.contains("panels-hidden");
}
function So(e, t = !0) {
  if (e === Er() || e && S.canvas.hidden) return;
  const n = document.activeElement, o = S.templatesPanel, r = n instanceof HTMLElement && [S.addPanel, S.structure, S.inspector, document.getElementById("selection-tools-root"), S.selectTool.closest(".toolrail"), S.positionPopover, o].some((s) => s?.contains(n));
  S.workspace.classList.toggle("panels-hidden", e), b.project && Kr("panels", e ? "hidden" : "shown"), ax(e), e && (Jn(!1), o.classList.contains("open") && (Gn.setOpen(!1), S.openTemplates.hidden = !1), r && (S.canvas.hidden ? S.panelsToggle.getClientRects().length > 0 ? S.panelsToggle : S.home : S.canvas).focus()), t && he(e ? u("panels.hiddenStatus", { keys: rh("panels.toggle") }) : u("panels.shownStatus"));
}
let ks = null;
function os(e = "add-text-section", t = S.addText) {
  So(!1, !1), qs = e, b.project && !nn() && Kr("drawer", e), Fr.setVisible(e === "add-fonts-section");
  const n = document.activeElement;
  n instanceof HTMLButtonElement && !S.addPanel.contains(n) ? ks = n : (S.addPanel.classList.contains("collapsed") || !ks) && (ks = t), S.addPanel.classList.remove("collapsed"), nn() && Mn(!1);
  const o = Us.find(([r]) => r === e)?.[1] ?? "toolbar.textButton";
  S.addPanelTitle.dataset.i18n = o, S.addPanelTitle.textContent = u(o);
  for (const [r] of Us) {
    const s = document.getElementById(r);
    s && (s.hidden = r !== e);
  }
  El(e === "add-template-section"), S.addPanel.scrollTop = 0, Bb(t);
}
function El(e = !0) {
  const t = e && Gn.isVisible();
  Gn.setOpen(t), S.openTemplates.hidden = t;
}
function Tn() {
  b.project && !nn() && Kr("drawer", "closed"), Fr.setVisible(!1), S.addPanel.classList.add("collapsed"), Bb(S.selectTool);
}
function LN() {
  const e = ks;
  Tn(), ks = null, e && e.isConnected && e.getClientRects().length > 0 ? e.focus() : S.canvas.hidden || S.canvas.focus();
}
S.addPanelClose.addEventListener("click", Tn);
S.addText.addEventListener("click", () => os("add-text-section", S.addText));
S.addShape.addEventListener("click", () => os("add-shape-section", S.addShape));
S.addImage.addEventListener("click", () => os("add-upload-section", S.addImage));
S.templatesToggle.addEventListener("click", () => os("add-template-section", S.templatesToggle));
S.addFonts.addEventListener("click", () => {
  He("fonts", () => Go());
});
async function Go(e = !1) {
  os("add-fonts-section", S.addFonts), await Fr.reload(), e && Fr.focusInstall();
}
async function $N(e) {
  try {
    return ((await Gp()).packs.mono ?? []).find((n) => e.includes(n));
  } catch {
    return;
  }
}
class Iu extends Error {
}
async function DN(e) {
  const t = gt();
  t && await ca(`add ${e}`, la(t, []), (n, o) => ON(e, n, o), {
    done: () => {
      const n = { plain: "text.plain", heading: "text.heading", subheading: "text.subheading", body: "text.body", caption: "text.caption" }[e];
      he(u("editor.addedText", { preset: u(n) }));
      const o = Os();
      o?.type === "text" && Ko(o);
    },
    // Text needs a font, and this is a browser: sending somebody to a command
    // line for the one thing the page just refused to do is the defect, not
    // the fix. The panel that installs fonts opens instead, on the button,
    // where the full explanation of the install is written.
    onRefusal: (n) => {
      n instanceof Iu && Go(!0).catch((o) => Ut("fonts", o));
    }
  });
}
async function ON(e, t, n) {
  const o = await zx(), r = (e === "caption" ? await $N(o) : void 0) ?? o[0];
  if (!r) throw new Iu();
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
  return Jo(
    t.project,
    et(t),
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
    Te(n),
    !1,
    Vt(n)
  );
}
async function zN(e, t, n) {
  const o = {
    rect: { width: 320, height: 240 },
    ellipse: { width: 320, height: 240 },
    line: { width: 400, height: 24 }
  }[e], r = {
    x: Math.round((n.canvas.width - o.width) / 2),
    y: Math.round((n.canvas.height - o.height) / 2),
    width: o.width,
    height: o.height
  }, s = e === "line" ? { stroke: { color: Av, width: Lv } } : { fill: cu }, a = e === "rect" ? { kind: "rect", cornerRadius: 0 } : { kind: e };
  return Jo(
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
    Te(n),
    !1,
    Vt(n)
  );
}
async function FN(e, t, n) {
  const s = {
    x: Math.round((n.canvas.width - 320) / 2),
    y: Math.round((n.canvas.height - 240) / 2),
    width: 320,
    height: 240
  };
  return Jo(
    t.project,
    et(t),
    {
      op: "create",
      position: { at: "root" },
      transform: s,
      type: "shape",
      shape: { kind: "path", d: e },
      fill: cu
    },
    Te(n),
    !1,
    Vt(n)
  );
}
S.addPanel.addEventListener("click", (e) => {
  const t = e.target, o = t.closest("[data-text-preset]")?.dataset.textPreset, r = gt();
  o && DN(o);
  const s = t.closest("[data-shape]")?.dataset.shape;
  if (s === "rect" || s === "ellipse" || s === "line") {
    const a = { rect: "shapes.rectangle", ellipse: "shapes.ellipse", line: "shapes.line" }[s];
    Ho(
      `add ${s}`,
      (l, c) => zN(s, l, c),
      r,
      () => he(u("editor.addedShape", { kind: u(a) }))
    );
  }
  s === "path" && r && na("editor.addPathTitle", "editor.pathDataLabel", "editor.addPathButton", (a) => {
    Ho("add path", (l, c) => FN(a, l, c), r, () => he(u("editor.addedPath")));
  });
});
S.undo.addEventListener("click", () => {
  const e = [...en].at(-1);
  es("undo", async (t) => {
    e?.dropped || await Vb(t, "undo", vh);
  });
});
S.redo.addEventListener("click", () => {
  es("redo", (e) => Vb(e, "redo", tw));
});
async function Vb(e, t, n) {
  const o = mo(), r = kn(), s = b.document && yn(b.document), a = await n(e);
  if (await hl(e), b.project !== e) return;
  const l = nt.get(e)?.root, c = l && r ? Fx(l, o, mo(), r, a.pageId ?? null) : null;
  if (c?.list) {
    tb(e, o, mo()), await jt(c.page), he(u(t === "undo" ? "status.undoPagesDone" : "status.redoPagesDone"));
    return;
  }
  if (he(u(t === "undo" ? "status.undoDone" : "status.redoDone", { version: a.version })), c && c.page !== r) await mu(c.page);
  else {
    const d = s && a.version === Te(s) + (t === "undo" ? -1 : 1);
    await Yc(d ? s : null, a, () => jt());
  }
}
S.exportButton.addEventListener("click", () => Fv.open());
_x((e) => td(
  e,
  e.type === "image/svg+xml" || e.name.toLowerCase().endsWith(".svg") ? "svg" : "image"
));
Bx(_N);
function _N(e) {
  Ho(
    "add asset",
    (t, n) => Hb(t, n, e, Vt(n)),
    void 0,
    (t) => he(u("uploads.addedVersion", { name: nw(e), version: t.version }))
  );
}
function Hb(e, t, n, o, r = n.mediaType === "image/svg+xml", s) {
  const { width: a, height: l } = Fk(n, t.canvas), c = {
    x: Math.round(s?.x ?? (t.canvas.width - a) / 2),
    y: Math.round(s?.y ?? (t.canvas.height - l) / 2),
    width: a,
    height: l
  };
  return Jo(e.project, et(e), {
    op: "create",
    position: { at: "root" },
    transform: c,
    asset: n.id,
    ...r ? { type: "svg" } : { type: "image", fit: "contain" }
  }, Te(t), !1, o);
}
async function Ub(e, t, n) {
  const { asset: o, version: r } = await id(e.project, et(e), n);
  if (r !== Te(t)) throw new Ie("versionConflict", "edit not made", null);
  return o;
}
function qb(e, t, n, o) {
  return new Promise((r, s) => {
    ca(e, la(t, []), n, {
      done: o,
      silent: !0,
      onRefusal: (a) => s(new Error(a instanceof Ie ? a.code === "malformedRequest" ? a.message : Jr(a) : a instanceof Li ? zv(a) : String(a)))
    }).then((a) => {
      a && r();
    });
  });
}
Z("open-generated").addEventListener("click", () => {
  const e = gt();
  if (!e) {
    he(u("generated.needsProject"), "error");
    return;
  }
  Dv.insert((t) => qb("insert generated layer", e, async (n, o) => {
    const r = await Vx(n.project, et(n), t, Te(o));
    return { version: r.version, created: [r.layer] };
  }, (n) => he(u("generated.addedVersion", { version: n.version }))));
});
function td(e, t, n) {
  e && Ho(t === "svg" ? "add vector" : "add image", async (o, r) => {
    S.uploadFeedback.textContent = u("uploads.uploading", { name: e.name });
    const s = await Ub(o, r, e);
    return Hb(o, r, s, null, s.mediaType === "image/svg+xml" || t === "svg", n);
  }, void 0, (o) => {
    he(u("uploads.addedVersion", { name: e.name, version: o.version }));
  }).then((o) => {
    S.uploadFeedback.textContent = u(o ? "uploads.added" : "uploads.failed", { name: e.name });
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
    td(t, t.type === "image/svg+xml" ? "svg" : "image");
    return;
  }
  const o = {
    x: (e.clientX - n.left) / n.width * b.document.canvas.width - 150,
    y: (e.clientY - n.top) / n.height * b.document.canvas.height - 100
  };
  td(t, t.type === "image/svg+xml" ? "svg" : "image", o);
});
function Eo(e) {
  zr = e, b.project && Kr("view", e), Pt();
}
S.historyShortcut.addEventListener("click", () => Eo("history"));
S.dockToggle.addEventListener("click", () => {
  const e = !Cl();
  Mn(e), e && (nn() && Tn(), S.layersTab.focus());
});
S.selectTool.addEventListener("click", () => {
  b.document && (Tn(), Gn.setOpen(!1), nn() && Mn(!1), S.canvas.focus());
});
S.positionClose.addEventListener("click", () => Jn(!1));
S.positionPopover.addEventListener("click", (e) => {
  const t = e.target.closest(
    "[data-canvas-anchor], [data-layout]"
  ), n = t?.dataset.canvasAnchor;
  if (n && !t.disabled && b.selection.length > 0 && b.document) {
    const a = da(), l = Eb(a);
    if (!l) return;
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
    const f = [], p = d.horizontal === "left" ? 0 : d.horizontal === "right" ? b.document.canvas.width - l.width : (b.document.canvas.width - l.width) / 2, h = d.vertical === "top" ? 0 : d.vertical === "bottom" ? b.document.canvas.height - l.height : (b.document.canvas.height - l.height) / 2;
    for (const v of Zt())
      f.push({ op: "move", id: v.id, dx: p - l.x, dy: h - l.y });
    Jn(!1), hN(`place layer ${t.title.toLowerCase()}`, f);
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
  s && (Jn(!1), ge("arrange layers", s));
});
document.addEventListener("pointerdown", (e) => {
  const t = e.target;
  Ai() && !S.positionPopover.contains(t) && !S.inspector.contains(t) && Jn(!1), $t.isOpen() && !S.contextMenu.contains(t) && $t.close();
});
S.openTemplates.addEventListener("click", () => {
  if (!Gn.isVisible()) {
    he(u("editor.noSlotsHint")), Tn(), Eo("properties"), Mn(!0);
    return;
  }
  El(!0), S.templatesPanel.scrollIntoView({ block: "nearest" });
});
S.templatesClose.addEventListener("click", () => El(!1));
S.zoomOut.addEventListener("click", () => ns(aa() / 1.2));
S.zoomIn.addEventListener("click", () => ns(aa() * 1.2));
S.zoomValue.addEventListener("click", () => ns(null));
S.zoom100.addEventListener("click", () => ns(1));
S.zoomFit.addEventListener("click", () => ns(null));
S.panelsToggle.addEventListener("click", () => So(!Er()));
S.editCanvas.addEventListener("click", () => {
  $t.close(), b.selection = [], Pt(), at(), ut(), Eo("properties"), So(!1, !1), Mn(!0);
});
function Wb(e) {
  if (!(e.ctrlKey || e.metaKey) || (e.preventDefault(), b.drag || Yn.active || S.overlay.querySelector(".selection-marquee"))) return;
  const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? e.deltaY * 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? e.deltaY * S.stageViewport.clientHeight : e.deltaY, n = Math.exp(-t * Math.log(1.1) / 100);
  CN(n, e.clientX, e.clientY);
}
S.stageViewport.addEventListener("wheel", Wb, { passive: !1 });
Z("rulers").addEventListener("wheel", (e) => {
  if (e.ctrlKey || e.metaKey) Wb(e);
  else {
    const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? S.stageViewport.clientHeight : 1, [n, o] = e.shiftKey && e.deltaX === 0 ? [e.deltaY, 0] : [e.deltaX, e.deltaY];
    S.stageViewport.scrollBy(n * t, o * t);
  }
}, { passive: !1 });
S.stageViewport.addEventListener("scroll", () => {
  !b.document || S.canvas.hidden || !ua() || (wt && (wt.stale = !0), Xn(), wt || Qr(!0));
}, { passive: !0 });
function Kb() {
  S.structure.classList.remove("mobile-open"), nn() && (Fr.setVisible(!1), S.addPanel.classList.add("collapsed")), S.dockToggle.setAttribute("aria-expanded", String(Cl()));
}
const BN = new MutationObserver(wl);
for (const e of [S.workspace, S.addPanel, S.structure])
  BN.observe(e, { attributes: !0, attributeFilter: ["class"] });
const ac = S.statusChromeRoot.querySelector(".notice-stack");
ac && new ResizeObserver(() => {
  const e = ac.offsetHeight;
  S.workspace.style.setProperty("--notice-height", `${e}px`), S.workspace.toggleAttribute("data-notice", e > 0), wl();
}).observe(ac);
window.addEventListener("resize", () => {
  wl(), Kb();
});
const VN = new ResizeObserver(wl);
VN.observe(S.stageViewport);
Kb();
let Wr = !1, yr = null, Au = !1, Gb = !1, Nr = null;
window.addEventListener("keydown", (e) => {
  ["Shift", "Control", "Alt", "Meta"].includes(e.key) || (Au = !0);
}, { capture: !0 });
window.addEventListener("pointerdown", () => {
  Au = !1;
}, { capture: !0 });
window.addEventListener("focusin", () => {
  Gb = Au;
}, { capture: !0 });
S.stageViewport.addEventListener("pointermove", (e) => {
  e.pointerType !== "touch" && (Nr = { x: e.clientX, y: e.clientY });
}, { passive: !0 });
S.stageViewport.addEventListener("pointerleave", () => {
  Nr = null;
});
S.canvas.addEventListener("blur", () => {
  delete S.canvas.dataset.pointerFocus;
});
function HN() {
  if (!Nr) return !1;
  const e = document.elementFromPoint(Nr.x, Nr.y);
  return e !== null && S.stageViewport.contains(e);
}
function UN(e) {
  e.pointerType !== "touch" && (Nr = { x: e.clientX, y: e.clientY }), !(!b.document || S.canvas.hidden) && (Ci(e.target) || (S.canvas.dataset.pointerFocus = "", document.activeElement !== S.canvas && S.canvas.focus({ preventScroll: !0 })));
}
window.addEventListener("keyup", (e) => {
  wb(e) || e.code === "Space" && (Wr && e.preventDefault(), Wr = !1, S.stageViewport.classList.remove("pan-ready"));
});
window.addEventListener("blur", () => {
  Wr = !1, S.stageViewport.classList.remove("pan-ready"), yr?.();
});
S.stageViewport.addEventListener("pointerdown", (e) => {
  if (UN(e), e.button !== 1 && !(Wr && e.button === 0)) {
    Pn();
    return;
  }
  e.preventDefault(), e.stopPropagation(), yr?.();
  let t = { x: e.clientX, y: e.clientY };
  S.stageViewport.classList.add("panning");
  const n = (s) => {
    s.pointerId === e.pointerId && (EN(s.clientX - t.x, s.clientY - t.y), t = { x: s.clientX, y: s.clientY });
  }, o = () => {
    window.removeEventListener("pointermove", n), window.removeEventListener("pointerup", r), window.removeEventListener("pointercancel", r), window.removeEventListener("blur", o), S.stageViewport.classList.remove("panning"), yr === o && (yr = null), wt && (Pn(), Xn());
  }, r = (s) => {
    if (s.pointerId !== e.pointerId || (o(), e.button !== 0 || s.type !== "pointerup")) return;
    const a = (l) => {
      l.preventDefault(), l.stopPropagation();
    };
    window.addEventListener("click", a, { capture: !0, once: !0 }), window.setTimeout(() => window.removeEventListener("click", a, { capture: !0 }), 0);
  };
  yr = o, window.addEventListener("pointermove", n), window.addEventListener("pointerup", r), window.addEventListener("pointercancel", r), window.addEventListener("blur", o, { once: !0 });
}, { capture: !0 });
const qN = Hk(
  S.stage,
  S.overlay,
  () => !!(b.document && !b.drag && !yt && !Yn.active && !b.editingText && !Wr && !yr && !$t.isOpen() && !Ai()),
  (e, t) => {
    !e.length && !b.selection.length || (b.selection = t ? [.../* @__PURE__ */ new Set([...b.selection, ...e])] : e, Pt(), ut(), at());
  }
), WN = 'button, a[href], summary, [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="tab"], [role="treeitem"]', Yb = 'dialog, [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]';
function KN(e) {
  if (!b.document || S.canvas.hidden || b.editingText || ct.isOpen() || $t.isOpen()) return !1;
  const t = e instanceof Element ? e : null;
  return !t || t === document.body || t === document.documentElement ? !0 : Ci(t) || t.closest(Yb) ? !1 : t === S.canvas || !Gb && HN() ? !0 : S.stageViewport.contains(t) && !t.closest(WN);
}
function Ci(e) {
  const t = e;
  return t ? t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable : !1;
}
function Xb() {
  if (b.drag || yt || b.editingText || ct.isOpen() || kr.isOpen()) return;
  const e = [], t = (s, a, l, c = "commands.actions", d) => {
    const f = Zp.find((p) => p.label === s);
    e.push({
      id: s,
      label: u(s),
      group: u(c),
      icon: a,
      run: l,
      keywords: d,
      hint: f ? rh(f.id) : void 0
    });
  };
  t("projects.newButton", "ph-plus", () => S.newProject.click()), t("settings.openButton", "ph-gear-six", () => S.settings.click()), t("shortcuts.title", "ph-keyboard", kr.shortcuts), t("agents.dialogTitle", "ph-plugs-connected", () => S.agents.click()), t("fonts.openTools", "ph-text-aa", () => {
    He("fonts", () => Go());
  });
  const n = b.document;
  if (n) {
    t("home.button", "ph-house", Mu), t("export.openButton", "ph-export", () => S.exportButton.click()), t("projects.reloadButton", "ph-arrows-clockwise", () => S.reload.click()), S.undo.disabled || t("history.undo", "ph-arrow-counter-clockwise", () => S.undo.click()), S.redo.disabled || t("history.redo", "ph-arrow-clockwise", () => S.redo.click()), t("shortcuts.panelsToggle", "ph-sidebar", () => S.panelsToggle.click());
    const s = `guide ${u("guides.section")}`;
    t("editor.canvasSizeBackground", "ph-frame-corners", () => S.editCanvas.click(), void 0, s), t("guides.add", "ph-line-segments", () => {
      S.editCanvas.click();
      const a = document.querySelector("#guide-new-position");
      a?.focus(), a?.scrollIntoView({ block: "center" });
    }, void 0, s);
    for (const { name: a, label: l, icon: c } of Hx)
      t(l, c, () => Mi(a), "view.menu", a === "guides" ? s : void 0);
    for (const [a, l] of [
      ["properties", "properties.tab"],
      ["layers", "layers.tab"],
      ["history", "history.tab"],
      ["activity", "activity.tab"]
    ])
      t(l, "ph-sidebar-simple", () => {
        nn() && Tn(), Mn(!0), Eo(a);
      });
    for (const [, a, l] of Us)
      l !== S.addFonts && t(a, "ph-plus", () => l.click());
    for (const a of Ru(Zt()))
      a.kind === "item" && !a.disabled && t(a.key, a.icon, a.run, "editor.selectionTools");
    t("canvas.zoomFitButton", "ph-corners-out", () => S.zoomFit.click(), "canvas.zoomLabel");
    for (const a of [25, 50, 100, 200, 400, 800])
      e.push({
        id: `zoom-${a}`,
        group: u("canvas.zoomLabel"),
        label: `${a}%`,
        icon: "ph-magnifying-glass",
        run: () => ns(a / 100)
      });
  }
  for (const s of de.all)
    e.push({
      id: `tab-${s.id}`,
      group: u("commands.open"),
      label: Sl(s),
      icon: "ph-tabs",
      keywords: s.id,
      run: () => {
        s !== de.active && ki(s.id);
      }
    });
  for (const s of $b) {
    const a = s.name || s.id;
    de.has(s.id) || e.push({
      id: `project-${s.id}`,
      group: u("projects.recentLabel"),
      label: a,
      keywords: s.id,
      icon: "ph-folder-open",
      run: () => ki(s.id)
    }), s.isTemplate && e.push({
      id: `template-${s.id}`,
      group: u("home.useTemplate"),
      label: a,
      keywords: s.id,
      icon: "ph-copy",
      run: () => $u(s.id, a)
    });
  }
  if (n)
    for (const [s, { layer: a }] of Fe(Re(n)).entries())
      e.push({
        id: `layer-${a.id}`,
        group: u("layers.tab"),
        icon: "ph-stack",
        label: ny(a, s),
        keywords: a.type === "text" ? a.text.slice(0, 160) : a.type,
        run: () => {
          b.document?.id === n.id && oy(a.id);
        }
      });
  const o = Os(), r = o?.type === "text" && dt(o);
  for (const s of co.families)
    e.push({
      id: `font-${s}`,
      group: u(r ? "commands.font" : "commands.browseFont"),
      label: s,
      icon: "ph-text-aa",
      run: () => {
        r && o === Os() && dt(o) ? o.fontFamily !== s && ge("change font", { op: "update", id: o.id, fontFamily: s }) : He("fonts", async () => {
          await Go();
          const a = document.querySelector(`#font-list [data-family="${CSS.escape(s)}"]`);
          a && (a.tabIndex = -1, a.focus());
        });
      }
    });
  $t.close(), Jn(!1), kr.open(e);
}
Z("command-palette").addEventListener("click", Xb);
window.addEventListener("keydown", (e) => {
  if (kr.isOpen() || Sn.busy() || e.isComposing || e.defaultPrevented) return;
  if (Yn.active) {
    e.preventDefault(), e.key === "Escape" && Yn.cancel();
    return;
  }
  if (b.drag) {
    wb(e) || e.preventDefault();
    return;
  }
  const t = (f) => Gu(f, e).length > 0, n = e.target instanceof Element && e.target.closest(Yb);
  if (!n && !ct.isOpen() && !b.editingText && !b.drag && !yt && (t("commands") || t("shortcuts") && !Ci(e.target))) {
    e.preventDefault(), t("commands") ? Xb() : kr.shortcuts();
    return;
  }
  if (!b.project && e.key !== "Escape" || n && !ct.isOpen() && !$t.isOpen()) return;
  if (e.key === "Escape" && yt) {
    e.preventDefault(), qo();
    return;
  }
  const o = Gu("panels.toggle", e);
  if (o.includes("global")) {
    e.preventDefault(), So(!Er());
    return;
  }
  const r = (t("undo") || t("redo")) && e.target instanceof Element && e.target.matches("[data-untouched]");
  if (Ci(e.target) && !r) return;
  if (o.includes("canvas") && e.target === S.canvas && !S.canvas.hidden && !b.editingText && !ct.isOpen() && !$t.isOpen() && !S.templatesPanel.classList.contains("open") && !(document.activeElement instanceof Element && document.activeElement.closest("[data-resize-handle], .rotation-handle"))) {
    e.preventDefault(), So(!Er());
    return;
  }
  if (e.target instanceof Element && e.target.closest("button[data-text-align]") && (e.key === "Enter" || e.code === "Space")) return;
  if (e.code === "Space") {
    if (!KN(e.target)) return;
    Wr = !0, S.stageViewport.classList.add("pan-ready"), e.preventDefault();
    return;
  }
  if (t("rulers")) {
    if (S.canvas.hidden) return;
    e.preventDefault(), Mi("rulers");
    return;
  }
  if (t("undo") || t("redo")) {
    e.preventDefault(), (e.shiftKey ? S.redo : S.undo).click();
    return;
  }
  if (t("copy")) {
    e.preventDefault(), Si();
    return;
  }
  if (t("cut")) {
    e.preventDefault(), Zt().every(dt) && Si() && Vs("cut layers");
    return;
  }
  if (t("paste")) {
    e.preventDefault(), Lb();
    return;
  }
  if (t("duplicate")) {
    e.preventDefault();
    const f = Zt();
    f.length && f.every(dt) && tn("duplicate", f.map((p) => ({ op: "duplicate", id: p.id })));
    return;
  }
  if (t("group") || t("ungroup")) {
    e.preventDefault();
    const f = Zt();
    if (e.shiftKey) {
      const p = f.length === 1 && f[0]?.type === "group" ? f[0] : null;
      p && ge("ungroup", { op: "ungroup", id: p.id });
    } else f.length > 1 && f.every(dt) && ge("group", { op: "group", ids: f.map((p) => p.id) });
    return;
  }
  if (t("context")) {
    e.preventDefault();
    const f = S.canvas.getBoundingClientRect();
    Hs(f.left + f.width / 2, f.top + f.height / 2);
    return;
  }
  if (e.key === "Escape") {
    if ($t.isOpen()) {
      $t.close(), S.canvas.focus();
      return;
    }
    if (ct.isOpen()) {
      ct.close();
      return;
    }
    if (!S.addPanel.classList.contains("collapsed") && !Er()) {
      e.preventDefault(), LN();
      return;
    }
    b.selection = [], $t.close(), Jn(!1), Pt(), at(), ut();
    return;
  }
  const s = Os(), a = Zt();
  if (t("edit") && s?.type === "text" && dt(s)) {
    e.preventDefault(), Ko(s);
    return;
  }
  if (a.length === 0 || a.some((f) => !dt(f))) return;
  if (t("delete")) {
    e.preventDefault(), Vs();
    return;
  }
  const l = e.shiftKey ? 10 : 1, d = {
    ArrowLeft: [-l, 0],
    ArrowRight: [l, 0],
    ArrowUp: [0, -l],
    ArrowDown: [0, l]
  }[e.key];
  if (d && (t("nudge") || t("nudgeLarge"))) {
    e.preventDefault();
    const f = Cb(a.map((h) => h.id)), p = gt();
    tn("nudge selection", f.map((h) => ({ op: "move", id: h, dx: d[0], dy: d[1] })), p, gl(p, f));
  }
});
function Pr() {
  qt(), So(!1, !1), pd(null), S.canvas.hidden = !0, S.canvasControlsRoot.hidden = !0, S.canvasHints.hidden = !0, Pb(), wN(), Fb(), qs === "add-fonts-section" && Tn(), Gn.setOpen(!1), S.canvasEmpty.hidden = !1, vn.show(), kl(), S.undo.disabled = !0, S.redo.disabled = !0, S.version.textContent = "–", Pt(), at(), ut();
}
function Lu() {
  return de.size < Dr ? !0 : (he(u("home.tabLimit", { max: Dr }), "error"), !1);
}
async function Jb(e) {
  try {
    return await Nl(e), !0;
  } catch (t) {
    const n = t instanceof Ie ? Jr(t) : String(t);
    return he(u("home.createdClosed", { id: e, error: n }), "error"), vn.refresh(), !1;
  }
}
async function Zb(e, t) {
  try {
    await Promise.all([js.pause(e), zo.pause(e), md(e), lb()]);
    const n = await t();
    return js.forget(e), zo.forget(e), vn.forget(e), fa.delete(e), n;
  } catch (n) {
    throw hd(e), js.resume(e), zo.resume(e), n;
  }
}
function Qb(e, t) {
  na("projects.renameTitle", "common.name", "projects.rename", (n) => {
    He("rename project", async () => {
      const o = await Zb(e, () => Ux(e, n));
      he(u("projects.renamed", { oldName: t ?? e, newName: n }));
      const r = de.find(e);
      r && de.rename(e, o.project) && (r.record.state.project = o.project, HE(e, o.project), pu(e), $i(e, null), Bt === e && (Bt = o.project), hd(o.project), Wn()), await Nl(), r && de.active === r && (Co.setCurrentProject(o.project), await jt()), sn();
    });
  });
}
function $u(e, t) {
  na("projects.duplicateTitle", "common.name", "projects.duplicate", (n) => {
    He("copy project", async () => {
      if (!Lu()) return;
      const o = await qx(e, n);
      await Jb(o.id) && he(u("projects.duplicated", { name: t ?? e, newName: o.id }));
    });
  });
}
function ey(e, t) {
  const n = t && t !== e ? `${t} (${e})` : e, o = u("projects.deleteConfirm", { name: n });
  window.confirm(o) && He("delete project", async () => {
    await Zb(e, () => Wx(e)), await IN(e), he(u("projects.deleted", { name: n })), await Nl();
  });
}
S.renameProject.addEventListener("click", () => {
  const e = b.project;
  e && (ct.isOpen() && ct.close(), Qb(e, b.document?.name ?? null));
});
S.duplicateProject.addEventListener("click", () => {
  const e = b.project;
  e && (ct.isOpen() && ct.close(), $u(e, b.document?.name ?? null));
});
S.deleteProject.addEventListener("click", () => {
  const e = b.project;
  e && (ct.isOpen() && ct.close(), ey(e, b.document?.name ?? null));
});
function Ei(e = ao + 1) {
  return Ii("", e, { sort: "modified" });
}
async function ty() {
  try {
    Co.setPageSets(await kx());
  } catch (e) {
    console.error("could not read the page sets", e);
  }
}
async function Nl(e, t = !1) {
  e && (S.search.value = "");
  const n = S.search.value.trim(), o = await (n ? Ii(n) : Ei());
  Du(o.projects, n, o.unreadable), t || (ty(), e ? await ha(e) : await vn.refresh(n ? void 0 : o));
}
function Du(e, t, n = []) {
  ry = au({ projects: [...e], unreadable: [...n] }), t || ($b = e);
  for (const o of e) o.name && fa.set(o.id, o.name);
  Co.setProjects(e, t, b.project, n);
}
let Ni = [], zn = [], ma = !1, Ya = 0, Xa = !1;
function ny(e, t) {
  if (e.name) return e.name;
  const n = dd(e), o = n === "rect" ? "shapes.rectangle" : n === "ellipse" ? "shapes.ellipse" : n === "path" ? "shapes.path" : n === "line" ? "shapes.line" : e.type === "text" ? "toolbar.textButton" : "editor.layerGeneric";
  return `${u(o)} ${ve(t + 1)}`;
}
function Lp(e) {
  const t = /* @__PURE__ */ new Map();
  for (const [n, { layer: o }] of Fe(Re(e)).entries())
    t.set(o.id, ny(o, n));
  return t;
}
function sr() {
  const e = b.document, t = /* @__PURE__ */ new Map();
  function n(o) {
    const r = de.find(o.project)?.record.state.document;
    if (!(!r || r.id !== o.documentId))
      return t.has(r) || t.set(r, Lp(r)), t.get(r);
  }
  gx({
    agents: Ni,
    polling: ma,
    workspace: ZS(zn, fa, e ? void 0 : n),
    project: e && b.project ? QS(zn, b.project, e.id, hn, Lp(e)) : []
  });
}
function nd(e) {
  Ni = e, dc(e.length);
}
async function $p(e) {
  return b.project !== e.project && await ha(e.project), b.project !== e.project ? !1 : !b.document || b.document.id !== e.documentId ? (he(u("activity.layerMissing"), "error"), !1) : !0;
}
function oy(e) {
  const t = b.document && Kx(b.document, e);
  if (!t) {
    he(u("activity.layerMissing"), "error");
    return;
  }
  b.selection = [e], at(), ut(), Pt(), nn() && Mn(!1), Pn();
  const n = aa(), o = ts();
  b.pan = {
    x: (S.stageViewport.clientWidth + o.left - o.right) / 2 - (t.x + t.width / 2) * n,
    y: (S.stageViewport.clientHeight + o.top - o.bottom) / 2 - (t.y + t.height / 2) * n
  }, Nu(b.pan), Xn(), S.canvas.focus({ preventScroll: !0 });
}
tx({
  open() {
    if (!b.project) {
      Gx();
      return;
    }
    nn() && Tn(), Mn(!0), Eo("activity"), document.getElementById("activity-tab")?.focus();
  },
  focus(e) {
    He("focus layer", async () => {
      !e.canFocus || !e.layerId || !await $p(e) || oy(e.layerId);
    });
  },
  undo(e) {
    He("undo agent step", async () => {
      if (!(!e.canUndo || !await $p(e))) {
        try {
          const t = await vh(e.project, {
            agentTransaction: e.transaction,
            expectedVersion: e.version
          });
          he(u("status.undoDone", { version: t.version }));
        } catch (t) {
          if (t instanceof Ie && (t.code === "agentStepChanged" || t.code === "versionConflict")) {
            await jt(), Ou(), he(u("activity.agentStepChanged"), "error");
            return;
          }
          throw t;
        }
        await jt();
      }
    });
  }
});
async function Ou() {
  const e = ++Ya, t = zn, n = Ni;
  try {
    const o = await Yx();
    if (e !== Ya || o.type !== "snapshot") return;
    n === Ni && nd(o.agents);
    const r = zn;
    zn = JS(o.activity, t, r);
    for (const { id: s, record: a } of de.all) {
      const l = zn.find((c) => c.project === s && c.documentId === a.state.document?.id);
      l && !r.some((c) => c.transaction === l.transaction && c.project === s) && Fn(!1, { project: s, documentId: l.documentId, edit: l });
    }
    sr();
  } catch {
    e === Ya && ma && sy();
  }
}
function GN(e) {
  switch (e.type) {
    case "agents":
      nd(e.agents), Qx(e.agents);
      return;
    case "snapshot":
      Ya++, nd(e.agents), zn = e.activity.slice().reverse(), Fn(Xa), Xa && Ss(), Xa = !0;
      break;
    case "project": {
      const t = e.activity;
      zn = XS(zn, t);
      const n = b.project === t.project && vo();
      if (Fn(!1, { project: t.project, documentId: t.documentId, edit: t }), t.project === b.project && b.document && t.documentId !== b.document.id && Ss(), n) return;
      break;
    }
    case "assets":
      Fn(!1, e);
      break;
    case "workspace":
      Ss(), Ou(), Fn(!0);
      return;
  }
  sr();
}
let ry = "", Dp = !0;
async function sy() {
  if (Dp)
    try {
      const { count: e } = await Xx();
      (!Xa || ma) && dc(e);
    } catch (e) {
      e instanceof Ie && e.code.startsWith("http4") && (Dp = !1, dc(null));
    }
}
let At = null;
function YN(e) {
  return e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || e instanceof HTMLElement && e.isContentEditable;
}
document.addEventListener("input", (e) => {
  e.target === S.search || e.target instanceof Node && S.canvasEmpty.contains(e.target) || YN(e.target) && (At = e.target);
}, !0);
document.addEventListener("change", (e) => {
  e.target === At && (At = null);
}, !0);
document.addEventListener("focusout", (e) => {
  e.target === At && (At = null);
}, !0);
function XN() {
  return At !== document.activeElement && (At = null), At instanceof HTMLInputElement && At.type === "number" && zt?.form.contains(At) || At instanceof Element && At.closest("#guides-panel") ? !1 : At !== null;
}
function ay() {
  return document.visibilityState === "visible" && !Sn.busy() && !kr.isOpen() && !document.querySelector("[data-scrubbing]") && !b.drag && !yt && !wt && !b.editingText && !XN() && Ds() && !document.body.classList.contains("stopped");
}
function vo() {
  return !Oc && ay();
}
const Dt = /* @__PURE__ */ new Map();
let ga = !1, od = 0, rd, sd = !1, fs = 0;
function Fn(e, t) {
  if (Ds()) {
    if (e)
      for (const { id: n, record: o } of de.all) {
        const r = o.state.document;
        r && !Dt.has(n) && Dt.set(n, { project: n, documentId: r.id });
      }
    t && de.has(t.project) && Dt.set(t.project, t), (!t || t.project !== b.project) && (ga = !0, od++), Pl();
  }
}
function Pl(e = 0) {
  sd || document.visibilityState !== "visible" || !Ds() || !ga && !Dt.size || (window.clearTimeout(rd), !e && vo() ? QN() : rd = window.setTimeout(() => Pl(), e || 100));
}
document.addEventListener("visibilitychange", () => {
  !b.project && document.visibilityState === "visible" ? Fn(!1) : Pl(), b.project && document.visibilityState === "visible" && Ss();
});
async function JN(e) {
  const { project: t, documentId: n, edit: o } = e, r = de.find(t), s = r?.record.state.document;
  if (!r || !s || n !== s.id) return;
  const a = r === de.active, l = a ? hn : r.record.historySnapshot;
  if (o && o.transaction === l?.entries.at(-1)?.transaction && o.version === Te(s)) return;
  const c = await Ht.outcome(a ? "follow" : "follow tab", async () => {
    const d = await Ws(t, et({ project: t, document: n }));
    if (de.find(t) !== r || d.id !== n) return;
    if (!ay() || Ht.size) {
      Dt.get(t) === e && Dt.set(t, { ...e });
      return;
    }
    const f = Te(s) === Te(d) && JSON.stringify(s) === JSON.stringify(d);
    if (f) for (const p of [s, yn(s)]) ah(p, Vt(d));
    if (r === de.active)
      f ? sb() : or(d), o?.actor.kind === "agent" && o.version === Te(d) && ix([...o.created, ...o.changed], o.actor.detail ?? null, f ? s : d);
    else {
      if (f) return;
      const p = r.record;
      p.state.document = d, p.thumbnailRevision++;
      const h = new Set(Fe(Re(d)).map(({ layer: v }) => v.id));
      p.state.selection = p.state.selection.filter((v) => h.has(v)), p.historySnapshot = null, de.markChanged(t), b.project || sr(), sn();
    }
  }, { background: !0 });
  if (c.status === "refused") {
    const d = c.error;
    if (d instanceof Ie && d.code === "noSuchProject") {
      ga = !0;
      return;
    }
    if (d instanceof Ie && d.code === "noSuchPage") {
      r === de.active && Zr(t);
      return;
    }
    throw d;
  }
}
async function ZN() {
  const e = od, t = S.search.value.trim(), n = await Ei();
  if (!vo()) return;
  if (vn.refresh(n, !0), !S.projectMenu.parentElement.hasAttribute("data-open")) {
    const s = t ? await Ii(t) : n;
    if (!vo() || t !== S.search.value.trim()) return;
    au(s) !== ry && Du(s.projects, t, s.unreadable);
  }
  let o = n.projects, r = ao + 1;
  for (; o.length === r && de.all.some((s) => !o.some((a) => a.id === s.id)); )
    if (r *= 2, o = (await Ei(r)).projects, !vo()) return;
  for (const { id: s, record: a } of de.all) {
    const l = a.state.document, c = o.find((d) => d.id === s);
    l && c && c.documentId === l.id && c.version !== Te(l) && !Dt.has(s) && Dt.set(s, { project: s, documentId: l.id });
  }
  e === od && (ga = !1);
}
async function QN() {
  sd = !0;
  try {
    const e = b.project && Dt.get(b.project), t = [...Dt.values()];
    e && t.sort((n, o) => +(o === e) - +(n === e));
    for (const n of t) {
      if (!vo()) break;
      Dt.get(n.project) === n && (await JN(n), Dt.get(n.project) === n && vo() && Dt.delete(n.project));
    }
    ga && vo() && await ZN(), fs = 0;
  } catch {
    fs = Math.min(5e3, fs ? fs * 2 : 300);
  } finally {
    sd = !1, Pl(fs);
  }
}
const eP = ek({
  receive: GN,
  polling(e) {
    ma = e, sr(), Ss();
  },
  poll() {
    document.visibilityState === "visible" && (Ou(), Fn(!1), b.project && nt.get(b.project) && Zr(b.project));
  }
});
S.shutdown.addEventListener("click", () => {
  window.confirm(u("projects.stopConfirm")) && He("stop", async () => {
    await Jx(), eP(), window.clearTimeout(rd), S.shutdown.disabled = !0, document.body.classList.add("stopped"), he(u("app.stopped"));
  });
});
He("start", async () => {
  const [e, t] = await Promise.all([SE, jE]), n = ru(t).projects.length === 0 ? requestAnimationFrame(() => vn.showLoading()) : null, o = await wE;
  n !== null && cancelAnimationFrame(n), S.shutdown.hidden = !e.canShutdown, Br = Qk(e.version), Z("setting-version").textContent = e.version, Z("setting-executable").textContent = e.executable ?? "—";
  const r = ty();
  sy(), Hv();
  const s = "error" in o ? null : o;
  s && Du(s.projects, "", s.unreadable);
  const a = await OC();
  if (await AN(s ? new Set(s.projects.map((l) => l.id)) : null, t, a?.view), a?.view.home && de.active && await _b(), de.active || (sn(), kl(), "error" in o ? vn.showError(o.error) : vn.show(o)), await Promise.all([r, $E]), a) {
    const l = a.canvasDropped ? ` ${u("updates.canvasDropped")}` : "";
    a.view.tabs.some((c) => de.find(c.id)?.record.state.document?.id !== c.document) ? he(`${u("updates.partial")}${l}`, "error") : (lv(), he(
      `${u(a.rolledBack ? "updates.restored" : "updates.completed", { version: e.version })}${l}`,
      a.rolledBack ? "error" : "info"
    ));
  } else he(u("status.ready", { version: e.version }));
});
