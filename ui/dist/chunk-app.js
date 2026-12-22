import { m as Mp, n as nl, c as Qn, u as rt, a as Ci, b as Tp, d as Xb, O as Ya, g as Yo, F as Jb, e as Zb, f as Rp, A as Ip, P as _t, i as Qb, h as Ei, j as Jl, C as Ap, k as Lp, l as $p, R as Dp, o as Op, s as zp, p as ey, q as ty, r as ny, t as oy, v as ry, w as sy, x as ay, y as iy, z as cy, B as ly, D as Ru, E as dy, G as Ec, H as uy, I as fy, J as py, K as Iu, L as Au, M as hy, N as Xa, Q as _e, S as my, T as Te, U as Ja, V as gy, W as Vo, X as Fp, Y as vy, Z as Za, _ as Ni, $ as ol, a0 as by, a1 as _p, a2 as yy, a3 as Lu, a4 as xy, a5 as wy, a6 as jy, a7 as Bp, a8 as Ia, a9 as ln, aa as Sy, ab as ky, ac as Vp, ad as Cy, ae as Pi, af as Ey, ag as Ny, ah as Py, ai as My, aj as Ty, ak as Hp, al as Xo, am as Zl, an as Ry, ao as Mi, ap as Ql, aq as Iy, ar as qp, as as bs, at as $u, au as Du, av as Up, aw as Be, ax as Ie, ay as ks, az as Qa, aA as Ay, aB as Ly, aC as Ou, aD as $y, aE as ed, aF as Dy, aG as Wp, aH as ys, aI as rl, aJ as Ti, aK as ei, aL as In, aM as Oy, aN as us, aO as Kr, aP as Kp, aQ as zy, aR as Fy, aS as zu, aT as Fu, aU as _y, aV as By, aW as Vy, aX as Gp, aY as Ho, aZ as Yp, a_ as Hy, a$ as Ri, b0 as _u, b1 as qy, b2 as Uy, b3 as Wy, b4 as Ky, b5 as Bu, b6 as Gy, b7 as Yy, b8 as Xp, b9 as Jp, ba as Ws, bb as Zp, bc as Wn, bd as Xy, be as Qp, bf as Jy, bg as Zy, bh as eh, bi as Qy, bj as td, bk as ex, bl as Jo, bm as nd, bn as Ks, bo as tx, bp as nx, bq as ox, br as rx, bs as sx, bt as th, bu as od, bv as ax, bw as ix, bx as cx, by as rd, bz as lx, bA as dx, bB as ux, bC as nh, bD as fx, bE as px, bF as oh, bG as hx, bH as mx, bI as rh, bJ as gx, bK as sd, bL as sh, bM as ad, bN as vx, bO as bx, bP as ah, bQ as yx, bR as xx, bS as id, bT as Ii, bU as wx, bV as ih, bW as jx, bX as Sx, bY as kx, bZ as Vu, b_ as Cx, b$ as Kn, c0 as Ex, c1 as Nx, c2 as Px, c3 as ch, c4 as Mx, c5 as Tx, c6 as Rx, c7 as Ix, c8 as Ax, c9 as Lx, ca as $x, cb as Dx, cc as Ox, cd as zx, ce as Fx, cf as _x, cg as Bx, ch as sl, ci as Vx, cj as Hx, ck as qx, cl as Ux, cm as Hu, cn as Wx } from "./chunk-main.js";
import { K as ti, r as m, M as Kx, z as Ai, p as Pr, t as zn, N as Gx, O as Yx, f as ye, u as ie, C as lh, F as Zo, Q as cd, j as i, B as ae, a as Fe, c as We, x as Ze, b as tn, S as zt, E as Xx, i as Gn, V as Li, D as ni, P as Xt, v as dh, W as uh, X as Jx, Y as Zx, Z as Qx, _ as ld, $ as dd, U as Sn, a0 as ko, d as bt, w as Rt, g as mt, k as Qe, I as Qt, a1 as oi, l as ew, H as $i, a2 as Gr, h as fh, a3 as tw, e as Di, A as pn, R as pr, a4 as qu, a5 as Aa, L as ph, m as qe, n as Ae, T as J, o as re, G as je, a6 as nw, J as ud } from "./chunk-mantine-root.js";
import { u as ow, I as Wt, T as Uu, S as pe } from "./chunk-Title.js";
import { t as f, formatCount as Ke, formatNumber as ge, getLocale as bo, readNumber as hh, numberText as rw, setLocale as sw } from "./i18n.js";
function ri(e, t) {
  return (n) => {
    if (typeof n != "string" || n.trim().length === 0) throw new Error(t);
    return `${e}-${n}`;
  };
}
function aw(e, t) {
  return e in t ? ti(t[e]) : ti(e);
}
function iw(e, t) {
  const n = e.map((o) => ({
    value: o,
    px: aw(o, t)
  }));
  return n.sort((o, r) => o.px - r.px), n;
}
function yr(e) {
  return typeof e == "object" && e !== null ? "base" in e ? e.base : void 0 : e;
}
function ho(e, t, n) {
  return t === void 0 && n === void 0 ? e : t !== void 0 && n === void 0 ? Math.max(e, t) : Math.min(t === void 0 && n !== void 0 ? e : Math.max(e, t), n);
}
function cw(e, t) {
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
function gr(e) {
  const t = m.useRef(e);
  return m.useEffect(() => {
    t.current = e;
  }), m.useMemo(() => ((...n) => t.current?.(...n)), []);
}
function Oi(e, t) {
  const { delay: n, flushOnUnmount: o, leading: r, maxWait: s } = typeof t == "number" ? {
    delay: t,
    flushOnUnmount: !1,
    leading: !1,
    maxWait: void 0
  } : t, a = gr(e), c = m.useRef(0), l = m.useRef(0), d = m.useRef(null), u = m.useMemo(() => {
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
      const w = () => {
        c.current !== 0 && (g(), a(...h));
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
    a,
    n,
    r,
    s
  ]);
  return m.useEffect(() => () => {
    o ? u.flush() : u.cancel();
  }, [u, o]), u;
}
function lw(e, t) {
  return Kx("(prefers-color-scheme: dark)", e === "dark", t) ? "dark" : "light";
}
const dw = (e) => (e + 1) % 1e6;
function uw() {
  const [, e] = m.useReducer(dw, 0);
  return e;
}
function fw(e, t, n) {
  const o = m.useEffectEvent(t);
  m.useEffect(() => (window.addEventListener(e, o, n), () => window.removeEventListener(e, o, n)), [e]);
}
function mh(e) {
  return {
    x: ho(e.x, 0, 1),
    y: ho(e.y, 0, 1)
  };
}
function gh(e, t, n = "ltr") {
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
              const L = ho((j - N.left) / N.width, 0, 1);
              e({
                x: n === "ltr" ? L : 1 - L,
                y: ho((k - N.top) / N.height, 0, 1)
              });
            }
          }
        });
      }, p = () => {
        document.addEventListener("mousemove", w), document.addEventListener("mouseup", g), document.addEventListener("touchmove", C, { passive: !1 }), document.addEventListener("touchend", g);
      }, h = () => {
        document.removeEventListener("mousemove", w), document.removeEventListener("mouseup", g), document.removeEventListener("touchmove", C), document.removeEventListener("touchend", g);
      }, v = () => {
        !r.current && o.current && (r.current = !0, typeof t?.onScrubStart == "function" && t.onScrubStart(), l(!0), p());
      }, g = () => {
        r.current && o.current && (r.current = !1, l(!1), h(), setTimeout(() => {
          typeof t?.onScrubEnd == "function" && t.onScrubEnd();
        }, 0));
      }, y = (j) => {
        v(), j.preventDefault(), w(j);
      }, w = (j) => u({
        x: j.clientX,
        y: j.clientY
      }), x = (j) => {
        j.cancelable && j.preventDefault(), v(), C(j);
      }, C = (j) => {
        j.cancelable && j.preventDefault(), u({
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
    active: c
  };
}
function pw(e, t) {
  if (!e || !t) return !1;
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n += 1) if (!cw(e[n], t[n])) return !1;
  return !0;
}
function hw(e) {
  const t = m.useRef([]), n = m.useRef(0);
  return pw(t.current, e) || (t.current = e, n.current += 1), [n.current];
}
function Wu(e, t) {
  m.useEffect(e, hw(t));
}
function mw(e, t, n = { autoInvoke: !1 }) {
  const o = m.useRef(null), r = gr(e), s = m.useCallback((...c) => {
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
function gw(e) {
  const t = m.useRef(void 0);
  return m.useEffect(() => {
    t.current = e;
  }, [e]), t.current;
}
function vw() {
  const [e, t] = m.useState(!1);
  return Ai(() => {
    t(typeof window < "u" && !bw() && "EyeDropper" in window);
  }, []), {
    supported: e,
    open: m.useCallback((n = {}) => e ? new window.EyeDropper().open(n) : Promise.resolve(void 0), [e])
  };
}
function bw() {
  return navigator.userAgent.includes("OPR");
}
function yw(e, t, n) {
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
function xw() {
  const [e, t] = m.useState(!1);
  return m.useEffect(() => t(!0), []), e;
}
function ww(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function Nc(e) {
  return e.current ? e.current.scrollHeight : "auto";
}
function si(e) {
  return typeof e == "number" && e > 0;
}
function jw({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    height: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, c = m.useEffectEvent(() => o?.()), l = m.useEffectEvent(() => n?.()), d = m.useRef(null), [u, p] = m.useState(r ? {} : a), [h, v] = m.useState(r ? "entered" : "exited"), g = (j) => {
    zn.flushSync(() => p(j));
  }, y = (j) => {
    g((k) => ({
      ...k,
      ...j
    }));
  }, w = (j) => {
    const k = e ?? ww(j);
    return { transition: `height ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, x = m.useRef(0);
  Pr(() => {
    x.current += 1;
    const j = x.current, k = () => x.current === j;
    e !== 0 && c(), r ? window.requestAnimationFrame(() => {
      !k() || !d.current || (zn.flushSync(() => v("entering")), y({
        willChange: "height",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !d.current) return;
        const N = Nc(d);
        if (!si(N)) {
          g({}), v("entered"), l();
          return;
        }
        y({
          ...w(N),
          height: N
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!k() || !d.current) return;
      zn.flushSync(() => v("exiting"));
      const N = Nc(d);
      if (!si(N)) {
        g(a), v("exited"), l();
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
        const k = Nc(d);
        k === u.height ? g({}) : y({ height: k }), v("entered"), l();
      } else u.height === 0 && (g(a), v("exited"), l());
  };
  return {
    state: h,
    getCollapseProps: (j) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: Mp(d, j?.ref),
      onTransitionEnd: C,
      style: {
        boxSizing: "border-box",
        ...j?.style,
        ...u
      }
    })
  };
}
function Sw(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function Pc(e) {
  return e.current ? e.current.scrollWidth : "auto";
}
function kw({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    width: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, c = m.useEffectEvent(() => o?.()), l = m.useEffectEvent(() => n?.()), d = m.useRef(null), [u, p] = m.useState(r ? {} : a), [h, v] = m.useState(r ? "entered" : "exited"), g = (j) => {
    zn.flushSync(() => p(j));
  }, y = (j) => {
    g((k) => ({
      ...k,
      ...j
    }));
  }, w = (j) => {
    const k = e ?? Sw(j);
    return { transition: `width ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, x = m.useRef(0);
  Pr(() => {
    x.current += 1;
    const j = x.current, k = () => x.current === j;
    e !== 0 && c(), r ? window.requestAnimationFrame(() => {
      !k() || !d.current || (zn.flushSync(() => v("entering")), y({
        willChange: "width",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !d.current) return;
        const N = Pc(d);
        if (!si(N)) {
          g({}), v("entered"), l();
          return;
        }
        y({
          ...w(N),
          width: N
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!k() || !d.current) return;
      zn.flushSync(() => v("exiting"));
      const N = Pc(d);
      if (!si(N)) {
        g(a), v("exited"), l();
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
        const k = Pc(d);
        k === u.width ? g({}) : y({ width: k }), v("entered"), l();
      } else u.width === 0 && (g(a), v("exited"), l());
  };
  return {
    state: h,
    getCollapseProps: (j) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: Mp(d, j?.ref),
      onTransitionEnd: C,
      style: {
        boxSizing: "border-box",
        ...j?.style,
        ...u
      }
    })
  };
}
function vh() {
  return typeof process < "u" && process.env, "development";
}
function bh(e) {
  const t = /* @__PURE__ */ new Map();
  return (...n) => {
    const o = JSON.stringify(n);
    if (t.has(o)) return t.get(o);
    const r = e(...n);
    return t.set(o, r), r;
  };
}
function Cw(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
function La(e, t = document) {
  const n = t.querySelector(e);
  if (n) return n;
  const o = t.querySelectorAll("*");
  for (let r = 0; r < o.length; r += 1) {
    const s = o[r];
    if (s.shadowRoot) {
      const a = La(e, s.shadowRoot);
      if (a) return a;
    }
  }
  return null;
}
function An(e, t = document) {
  const n = [], o = t.querySelectorAll(e);
  n.push(...Array.from(o));
  const r = t.querySelectorAll("*");
  for (let s = 0; s < r.length; s += 1) {
    const a = r[s];
    if (a.shadowRoot) {
      const c = An(e, a.shadowRoot);
      n.push(...c);
    }
  }
  return n;
}
function yn(e) {
  if (!e) return document;
  const t = e.getRootNode();
  return t instanceof ShadowRoot || t instanceof Document ? t : document;
}
function Gs(e, t) {
  return typeof e == "boolean" ? e : t.autoContrast;
}
function Ku(e) {
  const t = document.createElement("style");
  return t.setAttribute("data-mantine-styles", "inline"), t.innerHTML = "*, *::before, *::after {transition: none !important;}", t.setAttribute("data-mantine-disable-transition", "true"), e && t.setAttribute("nonce", e), document.head.appendChild(t), () => document.querySelectorAll("[data-mantine-disable-transition]").forEach((o) => o.remove());
}
function Ew({ keepTransitions: e } = {}) {
  const t = m.useRef(nl), n = m.useRef(-1), o = m.use(Gx), r = Yx(), s = m.useRef(r?.());
  if (!o) throw new Error("[@mantine/core] MantineProvider was not found in tree");
  const a = (p) => {
    o.setColorScheme(p), t.current = e ? () => {
    } : Ku(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, c = () => {
    o.clearColorScheme(), t.current = e ? () => {
    } : Ku(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, l = lw("light", { getInitialValueInEffect: !1 }), d = o.colorScheme === "auto" ? l : o.colorScheme, u = m.useCallback(() => a(d === "light" ? "dark" : "light"), [a, d]);
  return m.useEffect(() => () => {
    t.current?.(), window.clearTimeout(n.current);
  }, []), {
    colorScheme: o.colorScheme,
    setColorScheme: a,
    clearColorScheme: c,
    toggleColorScheme: u
  };
}
function ai(e, t) {
  return Array.isArray(e) ? [...e].reduce((n, o) => ({
    ...n,
    ...ai(o, t)
  }), {}) : typeof e == "function" ? e(t) : e ?? {};
}
const Nw = {
  transitionDuration: 200,
  transitionTimingFunction: "ease",
  animateOpacity: !0,
  orientation: "vertical",
  keepMounted: !0,
  keepMountedMode: "activity"
}, yh = ye((e) => {
  const { children: t, expanded: n, transitionDuration: o, transitionTimingFunction: r, style: s, onTransitionEnd: a, onTransitionStart: c, animateOpacity: l, keepMounted: d, keepMountedMode: u, ref: p, orientation: h, ...v } = ie("Collapse", Nw, e), g = lh(), y = Zo(), w = cd(), x = y.respectReducedMotion && w ? 0 : o, C = (h === "horizontal" ? kw : jw)({
    expanded: n,
    transitionDuration: x,
    transitionTimingFunction: r,
    onTransitionEnd: a,
    onTransitionStart: c,
    keepMounted: !1
  });
  if (x === 0)
    return d === !0 && (u === "display-none" || g !== "test") ? u === "display-none" ? /* @__PURE__ */ i.jsx(ae, {
      ...v,
      style: {
        ...ai(s, y),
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
        transition: l ? `opacity ${x}ms ${r}` : "none",
        ...ai(s, y),
        ...d && u === "display-none" && j ? { display: "none" } : {}
      },
      ref: p
    }),
    children: k
  });
});
yh.displayName = "@mantine/core/Collapse";
const [Pw, nn] = Qn("ScrollArea.Root component was not found in tree");
function yo(e, t) {
  const n = m.useEffectEvent(t);
  Ai(() => {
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
function Mw(e) {
  const { style: t, ...n } = e, o = nn(), [r, s] = m.useState(0), [a, c] = m.useState(0), l = !!(r && a);
  return yo(o.scrollbarX, () => {
    const d = o.scrollbarX?.offsetHeight || 0;
    o.onCornerHeightChange(d), c(d);
  }), yo(o.scrollbarY, () => {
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
function Tw(e) {
  const t = nn(), n = !!(t.scrollbarX && t.scrollbarY);
  return t.type !== "scroll" && n ? /* @__PURE__ */ i.jsx(Mw, { ...e }) : null;
}
const Rw = {
  scrollHideDelay: 1e3,
  type: "hover"
};
function xh(e) {
  const { type: t, scrollHideDelay: n, scrollbars: o, getStyles: r, ref: s, ...a } = ie("ScrollAreaRoot", Rw, e), [c, l] = m.useState(null), [d, u] = m.useState(null), [p, h] = m.useState(null), [v, g] = m.useState(null), [y, w] = m.useState(null), [x, C] = m.useState(0), [j, k] = m.useState(0), [N, L] = m.useState(!1), [O, M] = m.useState(!1), $ = rt(s, l);
  return /* @__PURE__ */ i.jsx(Pw, {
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
      onScrollbarYChange: w,
      scrollbarYEnabled: O,
      onScrollbarYEnabledChange: M,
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
xh.displayName = "@mantine/core/ScrollAreaRoot";
function wh(e, t) {
  const n = e / t;
  return Number.isNaN(n) ? 0 : n;
}
function zi(e) {
  const t = wh(e.viewport, e.content), n = e.scrollbar.paddingStart + e.scrollbar.paddingEnd, o = (e.scrollbar.size - n) * t;
  return Math.max(o, 18);
}
function jh(e, t) {
  return (n) => {
    if (e[0] === e[1] || t[0] === t[1]) return t[0];
    const o = (t[1] - t[0]) / (e[1] - e[0]);
    return t[0] + o * (n - e[0]);
  };
}
function Iw(e, [t, n]) {
  return Math.min(n, Math.max(t, e));
}
function Gu(e, t, n = "ltr") {
  const o = zi(t), r = t.scrollbar.paddingStart + t.scrollbar.paddingEnd, s = t.scrollbar.size - r, a = t.content - t.viewport, c = s - o, l = Iw(e, n === "ltr" ? [0, a] : [a * -1, 0]);
  return jh([0, a], [0, c])(l);
}
function Aw(e, t, n, o = "ltr") {
  const r = zi(n), s = r / 2, a = t || s, c = r - a, l = n.scrollbar.paddingStart + a, d = n.scrollbar.size - n.scrollbar.paddingEnd - c, u = n.content - n.viewport, p = o === "ltr" ? [0, u] : [u * -1, 0];
  return jh([l, d], p)(e);
}
function Sh(e, t) {
  return e > 0 && e < t;
}
function co(e) {
  return e ? parseInt(e, 10) : 0;
}
function $o(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return (o) => {
    e?.(o), (n === !1 || !o.defaultPrevented) && t?.(o);
  };
}
const [Lw, kh] = Qn("ScrollAreaScrollbar was not found in tree");
function Ch(e) {
  const { sizes: t, hasThumb: n, onThumbChange: o, onThumbPointerUp: r, onThumbPointerDown: s, onThumbPositionChange: a, onDragScroll: c, onWheelScroll: l, onResize: d, ref: u, ...p } = e, h = nn(), [v, g] = m.useState(null), y = rt(u, g), w = m.useRef(null), x = m.useRef(""), { viewport: C } = h, j = t.content - t.viewport, k = m.useEffectEvent(l), N = gr(a), L = Oi(d, 10), O = (M) => {
    if (w.current) {
      const $ = M.clientX - w.current.left, T = M.clientY - w.current.top;
      c({
        x: $,
        y: T
      });
    }
  };
  return m.useEffect(() => {
    const M = ($) => {
      const T = $.target;
      v?.contains(T) && k($, j);
    };
    return document.addEventListener("wheel", M, { passive: !1 }), () => document.removeEventListener("wheel", M, { passive: !1 });
  }, [
    C,
    v,
    j
  ]), m.useEffect(N, [t, N]), yo(v, L), yo(h.content, L), /* @__PURE__ */ i.jsx(Lw, {
    value: {
      scrollbar: v,
      hasThumb: n,
      onThumbChange: gr(o),
      onThumbPointerUp: gr(r),
      onThumbPositionChange: N,
      onThumbPointerDown: gr(s)
    },
    children: /* @__PURE__ */ i.jsx("div", {
      ...p,
      ref: y,
      "data-mantine-scrollbar": !0,
      style: {
        position: "absolute",
        ...p.style
      },
      onPointerDown: $o(e.onPointerDown, (M) => {
        M.preventDefault(), M.button === 0 && (M.target.setPointerCapture(M.pointerId), w.current = v.getBoundingClientRect(), x.current = document.body.style.webkitUserSelect, document.body.style.webkitUserSelect = "none", O(M));
      }),
      onPointerMove: $o(e.onPointerMove, O),
      onPointerUp: $o(e.onPointerUp, (M) => {
        const $ = M.target;
        $.hasPointerCapture(M.pointerId) && (M.preventDefault(), $.releasePointerCapture(M.pointerId));
      }),
      onLostPointerCapture: () => {
        document.body.style.webkitUserSelect = x.current, w.current = null;
      }
    })
  });
}
const Eh = (e) => {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = nn(), [c, l] = m.useState(), d = m.useRef(null), u = rt(r, d, a.onScrollbarXChange);
  return m.useEffect(() => {
    d.current && l(getComputedStyle(d.current));
  }, [d]), /* @__PURE__ */ i.jsx(Ch, {
    "data-orientation": "horizontal",
    ...s,
    ref: u,
    sizes: t,
    style: {
      ...o,
      "--sa-thumb-width": `${zi(t)}px`
    },
    onThumbPointerDown: (p) => e.onThumbPointerDown(p.x),
    onDragScroll: (p) => e.onDragScroll(p.x),
    onWheelScroll: (p, h) => {
      if (a.viewport) {
        const v = a.viewport.scrollLeft + p.deltaX;
        e.onWheelScroll(v), Sh(v, h) && p.preventDefault();
      }
    },
    onResize: () => {
      d.current && a.viewport && c && n({
        content: a.viewport.scrollWidth,
        viewport: a.viewport.offsetWidth,
        scrollbar: {
          size: d.current.clientWidth,
          paddingStart: co(c.paddingLeft),
          paddingEnd: co(c.paddingRight)
        }
      });
    }
  });
};
Eh.displayName = "@mantine/core/ScrollAreaScrollbarX";
function Nh(e) {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = nn(), [c, l] = m.useState(), d = m.useRef(null), u = rt(r, d, a.onScrollbarYChange);
  return m.useEffect(() => {
    d.current && l(window.getComputedStyle(d.current));
  }, []), /* @__PURE__ */ i.jsx(Ch, {
    ...s,
    "data-orientation": "vertical",
    ref: u,
    sizes: t,
    style: {
      "--sa-thumb-height": `${zi(t)}px`,
      ...o
    },
    onThumbPointerDown: (p) => e.onThumbPointerDown(p.y),
    onDragScroll: (p) => e.onDragScroll(p.y),
    onWheelScroll: (p, h) => {
      if (a.viewport) {
        const v = a.viewport.scrollTop + p.deltaY;
        e.onWheelScroll(v), Sh(v, h) && p.preventDefault();
      }
    },
    onResize: () => {
      d.current && a.viewport && c && n({
        content: a.viewport.scrollHeight,
        viewport: a.viewport.offsetHeight,
        scrollbar: {
          size: d.current.clientHeight,
          paddingStart: co(c.paddingTop),
          paddingEnd: co(c.paddingBottom)
        }
      });
    }
  });
}
Nh.displayName = "@mantine/core/ScrollAreaScrollbarY";
function Fi(e) {
  const { orientation: t = "vertical", ...n } = e, { dir: o } = Ci(), r = nn(), s = m.useRef(null), a = m.useRef(0), [c, l] = m.useState({
    content: 0,
    viewport: 0,
    scrollbar: {
      size: 0,
      paddingStart: 0,
      paddingEnd: 0
    }
  }), d = wh(c.viewport, c.content), u = {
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
  }, p = (h, v) => Aw(h, a.current, c, v);
  return t === "horizontal" ? /* @__PURE__ */ i.jsx(Eh, {
    ...u,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const h = r.viewport.scrollLeft, v = Gu(h, c, o);
        s.current.style.transform = `translate3d(${v}px, 0, 0)`;
      }
    },
    onWheelScroll: (h) => {
      r.viewport && (r.viewport.scrollLeft = h);
    },
    onDragScroll: (h) => {
      r.viewport && (r.viewport.scrollLeft = p(h, o));
    }
  }) : t === "vertical" ? /* @__PURE__ */ i.jsx(Nh, {
    ...u,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const h = r.viewport.scrollTop, v = Gu(h, c);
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
Fi.displayName = "@mantine/core/ScrollAreaScrollbarVisible";
function fd(e) {
  const t = nn(), { forceMount: n, ...o } = e, [r, s] = m.useState(!1), a = e.orientation === "horizontal", c = Oi(() => {
    if (t.viewport) {
      const l = t.viewport.offsetWidth < t.viewport.scrollWidth, d = t.viewport.offsetHeight < t.viewport.scrollHeight;
      s(a ? l : d);
    }
  }, 10);
  return yo(t.viewport, c), yo(t.content, c), n || r ? /* @__PURE__ */ i.jsx(Fi, {
    "data-state": r ? "visible" : "hidden",
    ...o
  }) : null;
}
fd.displayName = "@mantine/core/ScrollAreaScrollbarAuto";
function Ph(e) {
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
  }, [o.scrollArea, o.scrollHideDelay]), t || r ? /* @__PURE__ */ i.jsx(fd, {
    "data-state": r ? "visible" : "hidden",
    ...n
  }) : null;
}
Ph.displayName = "@mantine/core/ScrollAreaScrollbarHover";
function $w(e) {
  const { forceMount: t, ...n } = e, o = nn(), r = e.orientation === "horizontal", [s, a] = m.useState("hidden"), c = Oi(() => a("idle"), 100);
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
  ]), t || s !== "hidden" ? /* @__PURE__ */ i.jsx(Fi, {
    "data-state": s === "hidden" ? "hidden" : "visible",
    ...n,
    onPointerEnter: $o(e.onPointerEnter, () => a("interacting")),
    onPointerLeave: $o(e.onPointerLeave, () => a("idle"))
  }) : null;
}
function al(e) {
  const { forceMount: t, ...n } = e, o = nn(), { onScrollbarXEnabledChange: r, onScrollbarYEnabledChange: s } = o, a = e.orientation === "horizontal";
  return m.useEffect(() => (a ? r(!0) : s(!0), () => {
    a ? r(!1) : s(!1);
  }), [
    a,
    r,
    s
  ]), o.type === "hover" ? /* @__PURE__ */ i.jsx(Ph, {
    ...n,
    forceMount: t
  }) : o.type === "scroll" ? /* @__PURE__ */ i.jsx($w, {
    ...n,
    forceMount: t
  }) : o.type === "auto" ? /* @__PURE__ */ i.jsx(fd, {
    ...n,
    forceMount: t
  }) : o.type === "always" ? /* @__PURE__ */ i.jsx(Fi, { ...n }) : null;
}
al.displayName = "@mantine/core/ScrollAreaScrollbar";
function Dw(e, t = () => {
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
function Mh(e) {
  const { style: t, ref: n, ...o } = e, r = nn(), s = kh(), { onThumbPositionChange: a } = s, c = rt(n, s.onThumbChange), l = m.useRef(void 0), d = Oi(() => {
    l.current && (l.current(), l.current = void 0);
  }, 100);
  return m.useEffect(() => {
    const { viewport: u } = r;
    if (u) {
      const p = () => {
        if (d(), !l.current) {
          const h = Dw(u, a);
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
Mh.displayName = "@mantine/core/ScrollAreaThumb";
function il(e) {
  const { forceMount: t, ...n } = e, o = kh();
  return t || o.hasThumb ? /* @__PURE__ */ i.jsx(Mh, { ...n }) : null;
}
il.displayName = "@mantine/core/ScrollAreaThumb";
function Th({ children: e, style: t, ref: n, onWheel: o, ...r }) {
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
Th.displayName = "@mantine/core/ScrollAreaViewport";
var pd = {
  root: "m_d57069b5",
  content: "m_b1336c6",
  viewport: "m_c0783ff9",
  viewportInner: "m_f8f631dd",
  scrollbar: "m_c44ba933",
  thumb: "m_d8b5e363",
  corner: "m_21657268"
};
const Rh = {
  scrollHideDelay: 1e3,
  type: "hover",
  scrollbars: "xy"
}, Ih = We((e, { scrollbarSize: t, overscrollBehavior: n, scrollbars: o }) => {
  let r = n;
  return n && o && (o === "x" ? r = `${n} auto` : o === "y" && (r = `auto ${n}`)), { root: {
    "--scrollarea-scrollbar-size": Ze(t),
    "--scrollarea-over-scroll-behavior": r
  } };
}), Pn = ye((e) => {
  const t = ie("ScrollArea", Rh, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, scrollbarSize: c, vars: l, type: d, scrollHideDelay: u, viewportProps: p, viewportRef: h, onScrollPositionChange: v, children: g, offsetScrollbars: y, scrollbars: w, onBottomReached: x, onTopReached: C, onLeftReached: j, onRightReached: k, overscrollBehavior: N, startScrollPosition: L, verticalScrollbarPosition: O, attributes: M, ...$ } = t, [T, B] = m.useState(!1), [F, _] = m.useState(!1), [D, V] = m.useState(!1), R = m.useRef(!0), E = m.useRef(!1), I = m.useRef(!0), P = m.useRef(!1), z = Fe({
    name: "ScrollArea",
    props: t,
    classes: pd,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: M,
    vars: l,
    varsResolver: Ih
  }), H = m.useRef(null), [A, q] = m.useState(null), X = m.useCallback((se) => {
    q((ue) => ue === se ? ue : se);
  }, []), ne = Tp([
    h,
    H,
    X
  ]);
  return yo(y === "present" ? A : null, () => {
    const se = H.current;
    se && (_(se.scrollHeight > se.clientHeight), V(se.scrollWidth > se.clientWidth));
  }), Ai(() => {
    L && H.current && H.current.scrollTo({
      left: L.x ?? 0,
      top: L.y ?? 0
    });
  }, []), /* @__PURE__ */ i.jsxs(xh, {
    getStyles: z,
    type: d === "never" ? "always" : d,
    scrollHideDelay: u,
    scrollbars: w,
    ...z("root"),
    ...$,
    children: [
      /* @__PURE__ */ i.jsx(Th, {
        ...p,
        ...z("viewport", { style: p?.style }),
        ref: ne,
        "data-offset-scrollbars": y === !0 ? "xy" : y || void 0,
        "data-scrollbars": w || void 0,
        "data-vertical-scrollbar-position": O || void 0,
        "data-horizontal-hidden": y === "present" && !D ? "true" : void 0,
        "data-vertical-hidden": y === "present" && !F ? "true" : void 0,
        onScroll: (se) => {
          p?.onScroll?.(se), v?.({
            x: se.currentTarget.scrollLeft,
            y: se.currentTarget.scrollTop
          });
          const { scrollTop: ue, scrollHeight: fe, clientHeight: Ee, scrollLeft: te, scrollWidth: G, clientWidth: ce } = se.currentTarget, he = ue - (fe - Ee) >= -0.8, ve = ue === 0;
          he && !E.current && x?.(), ve && !R.current && C?.(), E.current = he, R.current = ve;
          const ee = te - (G - ce) >= -0.8, K = te === 0;
          ee && !P.current && k?.(), K && !I.current && j?.(), P.current = ee, I.current = K;
        },
        children: g
      }),
      (w === "xy" || w === "x") && /* @__PURE__ */ i.jsx(al, {
        ...z("scrollbar"),
        orientation: "horizontal",
        "data-vertical-scrollbar-position": O || void 0,
        "data-hidden": d === "never" || y === "present" && !D ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => B(!0),
        onMouseLeave: () => B(!1),
        children: /* @__PURE__ */ i.jsx(il, { ...z("thumb") })
      }),
      (w === "xy" || w === "y") && /* @__PURE__ */ i.jsx(al, {
        ...z("scrollbar"),
        orientation: "vertical",
        "data-vertical-scrollbar-position": O || void 0,
        "data-hidden": d === "never" || y === "present" && !F ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => B(!0),
        onMouseLeave: () => B(!1),
        children: /* @__PURE__ */ i.jsx(il, { ...z("thumb") })
      }),
      /* @__PURE__ */ i.jsx(Tw, {
        ...z("corner"),
        "data-vertical-scrollbar-position": O || void 0,
        "data-hovered": T || void 0,
        "data-hidden": d === "never" || void 0
      })
    ]
  });
});
Pn.displayName = "@mantine/core/ScrollArea";
const hd = ye((e) => {
  const { children: t, classNames: n, styles: o, scrollbarSize: r, scrollHideDelay: s, type: a, dir: c, offsetScrollbars: l, overscrollBehavior: d, viewportRef: u, onScrollPositionChange: p, unstyled: h, variant: v, viewportProps: g, scrollbars: y, style: w, vars: x, onBottomReached: C, onTopReached: j, startScrollPosition: k, verticalScrollbarPosition: N, onOverflowChange: L, ...O } = ie("ScrollAreaAutosize", Rh, e), M = m.useRef(null), [$, T] = m.useState(null), B = m.useCallback((R) => {
    T((E) => E === R ? E : R);
  }, []), F = Tp([
    u,
    M,
    B
  ]), _ = m.useRef(!1), D = m.useRef(!1), V = m.useEffectEvent(() => {
    const R = M.current;
    if (!R || !L) return;
    const E = R.scrollHeight > R.clientHeight;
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
      children: /* @__PURE__ */ i.jsx(Pn, {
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
Pn.classes = pd;
Pn.varsResolver = Ih;
hd.displayName = "@mantine/core/ScrollAreaAutosize";
hd.classes = pd;
Pn.Autosize = hd;
const Ow = {
  duration: 100,
  transition: "fade"
};
function Yu(e, t) {
  return {
    ...Ow,
    ...t,
    ...e
  };
}
const [zw, eo] = Qn("ModalBase component was not found in tree");
function Fw({ opened: e, transitionDuration: t }) {
  const [n, o] = m.useState(e), r = m.useRef(-1), s = cd() ? 0 : t;
  return m.useEffect(() => (e ? (o(!0), window.clearTimeout(r.current)) : s === 0 ? o(!1) : r.current = window.setTimeout(() => o(!1), s), () => window.clearTimeout(r.current)), [e, s]), n;
}
function _w({ id: e, transitionProps: t, opened: n, trapFocus: o, closeOnEscape: r, onClose: s, returnFocus: a, handledEscapeEvents: c }) {
  const l = tn(e), [d, u] = m.useState(!1), [p, h] = m.useState(!1), v = typeof t?.duration == "number" ? t?.duration : 200, g = Fw({
    opened: n,
    transitionDuration: v
  });
  return fw("keydown", (y) => {
    y.key === "Escape" && r && !y.isComposing && n && !c?.has(y) && y.target?.getAttribute("data-mantine-stop-propagation") !== "true" && (c?.add(y), s());
  }, { capture: !0 }), Xb({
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
var xn = function() {
  return xn = Object.assign || function(t) {
    for (var n, o = 1, r = arguments.length; o < r; o++) {
      n = arguments[o];
      for (var s in n) Object.prototype.hasOwnProperty.call(n, s) && (t[s] = n[s]);
    }
    return t;
  }, xn.apply(this, arguments);
};
function Ah(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
function Bw(e, t, n) {
  if (n || arguments.length === 2) for (var o = 0, r = t.length, s; o < r; o++)
    (s || !(o in t)) && (s || (s = Array.prototype.slice.call(t, 0, o)), s[o] = t[o]);
  return e.concat(s || Array.prototype.slice.call(t));
}
var $a = "right-scroll-bar-position", Da = "width-before-scroll-bar", Vw = "with-scroll-bars-hidden", Hw = "--removed-body-scroll-bar-size";
function Mc(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function qw(e, t) {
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
var Uw = typeof window < "u" ? m.useLayoutEffect : m.useEffect, Xu = /* @__PURE__ */ new WeakMap();
function Ww(e, t) {
  var n = qw(null, function(o) {
    return e.forEach(function(r) {
      return Mc(r, o);
    });
  });
  return Uw(function() {
    var o = Xu.get(n);
    if (o) {
      var r = new Set(o), s = new Set(e), a = n.current;
      r.forEach(function(c) {
        s.has(c) || Mc(c, null);
      }), s.forEach(function(c) {
        r.has(c) || Mc(c, a);
      });
    }
    Xu.set(n, e);
  }, [e]), n;
}
function Kw(e) {
  return e;
}
function Gw(e, t) {
  t === void 0 && (t = Kw);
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
function Yw(e) {
  e === void 0 && (e = {});
  var t = Gw(null);
  return t.options = xn({ async: !0, ssr: !1 }, e), t;
}
var Lh = function(e) {
  var t = e.sideCar, n = Ah(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var o = t.read();
  if (!o)
    throw new Error("Sidecar medium not found");
  return m.createElement(o, xn({}, n));
};
Lh.isSideCarExport = !0;
function Xw(e, t) {
  return e.useMedium(t), Lh;
}
var $h = Yw(), Tc = function() {
}, _i = m.forwardRef(function(e, t) {
  var n = m.useRef(null), o = m.useState({
    onScrollCapture: Tc,
    onWheelCapture: Tc,
    onTouchMoveCapture: Tc
  }), r = o[0], s = o[1], a = e.forwardProps, c = e.children, l = e.className, d = e.removeScrollBar, u = e.enabled, p = e.shards, h = e.sideCar, v = e.noRelative, g = e.noIsolation, y = e.inert, w = e.allowPinchZoom, x = e.as, C = x === void 0 ? "div" : x, j = e.gapMode, k = Ah(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), N = h, L = Ww([n, t]), O = xn(xn({}, k), r);
  return m.createElement(
    m.Fragment,
    null,
    u && m.createElement(N, { sideCar: $h, removeScrollBar: d, shards: p, noRelative: v, noIsolation: g, inert: y, setCallbacks: s, allowPinchZoom: !!w, lockRef: n, gapMode: j }),
    a ? m.cloneElement(m.Children.only(c), xn(xn({}, O), { ref: L })) : m.createElement(C, xn({}, O, { className: l, ref: L }), c)
  );
});
_i.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
_i.classNames = {
  fullWidth: Da,
  zeroRight: $a
};
var Jw = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function Zw() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = Jw();
  return t && e.setAttribute("nonce", t), e;
}
function Qw(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function e0(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var t0 = function() {
  var e = 0, t = null;
  return {
    add: function(n) {
      e == 0 && (t = Zw()) && (Qw(t, n), e0(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, n0 = function() {
  var e = t0();
  return function(t, n) {
    m.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && n]);
  };
}, Dh = function() {
  var e = n0(), t = function(n) {
    var o = n.styles, r = n.dynamic;
    return e(o, r), null;
  };
  return t;
}, o0 = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, Rc = function(e) {
  return parseInt(e || "", 10) || 0;
}, r0 = function(e) {
  var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], o = t[e === "padding" ? "paddingTop" : "marginTop"], r = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [Rc(n), Rc(o), Rc(r)];
}, s0 = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return o0;
  var t = r0(e), n = document.documentElement.clientWidth, o = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, o - n + t[2] - t[0])
  };
}, a0 = Dh(), xr = "data-scroll-locked", i0 = function(e, t, n, o) {
  var r = e.left, s = e.top, a = e.right, c = e.gap;
  return n === void 0 && (n = "margin"), `
  .`.concat(Vw, ` {
   overflow: hidden `).concat(o, `;
   padding-right: `).concat(c, "px ").concat(o, `;
  }
  body[`).concat(xr, `] {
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
  
  .`).concat($a, ` {
    right: `).concat(c, "px ").concat(o, `;
  }
  
  .`).concat(Da, ` {
    margin-right: `).concat(c, "px ").concat(o, `;
  }
  
  .`).concat($a, " .").concat($a, ` {
    right: 0 `).concat(o, `;
  }
  
  .`).concat(Da, " .").concat(Da, ` {
    margin-right: 0 `).concat(o, `;
  }
  
  body[`).concat(xr, `] {
    `).concat(Hw, ": ").concat(c, `px;
  }
`);
}, Ju = function() {
  var e = parseInt(document.body.getAttribute(xr) || "0", 10);
  return isFinite(e) ? e : 0;
}, c0 = function() {
  m.useEffect(function() {
    return document.body.setAttribute(xr, (Ju() + 1).toString()), function() {
      var e = Ju() - 1;
      e <= 0 ? document.body.removeAttribute(xr) : document.body.setAttribute(xr, e.toString());
    };
  }, []);
}, l0 = function(e) {
  var t = e.noRelative, n = e.noImportant, o = e.gapMode, r = o === void 0 ? "margin" : o;
  c0();
  var s = m.useMemo(function() {
    return s0(r);
  }, [r]);
  return m.createElement(a0, { styles: i0(s, !t, r, n ? "" : "!important") });
}, cl = !1;
if (typeof window < "u")
  try {
    var va = Object.defineProperty({}, "passive", {
      get: function() {
        return cl = !0, !0;
      }
    });
    window.addEventListener("test", va, va), window.removeEventListener("test", va, va);
  } catch {
    cl = !1;
  }
var cr = cl ? { passive: !1 } : !1, d0 = function(e) {
  return e.tagName === "TEXTAREA";
}, Oh = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var n = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    n[t] !== "hidden" && // contains scroll inside self
    !(n.overflowY === n.overflowX && !d0(e) && n[t] === "visible")
  );
}, u0 = function(e) {
  return Oh(e, "overflowY");
}, f0 = function(e) {
  return Oh(e, "overflowX");
}, Zu = function(e, t) {
  var n = t.ownerDocument, o = t;
  do {
    typeof ShadowRoot < "u" && o instanceof ShadowRoot && (o = o.host);
    var r = zh(e, o);
    if (r) {
      var s = Fh(e, o), a = s[1], c = s[2];
      if (a > c)
        return !0;
    }
    o = o.parentNode;
  } while (o && o !== n.body);
  return !1;
}, p0 = function(e) {
  var t = e.scrollTop, n = e.scrollHeight, o = e.clientHeight;
  return [
    t,
    n,
    o
  ];
}, h0 = function(e) {
  var t = e.scrollLeft, n = e.scrollWidth, o = e.clientWidth;
  return [
    t,
    n,
    o
  ];
}, zh = function(e, t) {
  return e === "v" ? u0(t) : f0(t);
}, Fh = function(e, t) {
  return e === "v" ? p0(t) : h0(t);
}, m0 = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, g0 = function(e, t, n, o, r) {
  var s = m0(e, window.getComputedStyle(t).direction), a = s * o, c = n.target, l = t.contains(c), d = !1, u = a > 0, p = 0, h = 0;
  do {
    if (!c)
      break;
    var v = Fh(e, c), g = v[0], y = v[1], w = v[2], x = y - w - s * g;
    (g || x) && zh(e, c) && (p += x, h += g);
    var C = c.parentNode;
    c = C && C.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? C.host : C;
  } while (
    // portaled content
    !l && c !== document.body || // self content
    l && (t.contains(c) || t === c)
  );
  return (u && Math.abs(p) < 1 || !u && Math.abs(h) < 1) && (d = !0), d;
}, ba = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, Qu = function(e) {
  return [e.deltaX, e.deltaY];
}, ef = function(e) {
  return e && "current" in e ? e.current : e;
}, v0 = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, b0 = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, y0 = 0, lr = [];
function x0(e) {
  var t = m.useRef([]), n = m.useRef([0, 0]), o = m.useRef(), r = m.useState(y0++)[0], s = m.useState(Dh)[0], a = m.useRef(e);
  m.useEffect(function() {
    a.current = e;
  }, [e]), m.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(r));
      var y = Bw([e.lockRef.current], (e.shards || []).map(ef), !0).filter(Boolean);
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
      return !a.current.allowPinchZoom;
    var x = ba(y), C = n.current, j = "deltaX" in y ? y.deltaX : C[0] - x[0], k = "deltaY" in y ? y.deltaY : C[1] - x[1], N, L = y.target, O = Math.abs(j) > Math.abs(k) ? "h" : "v";
    if ("touches" in y && O === "h" && L.type === "range")
      return !1;
    var M = window.getSelection(), $ = M && M.anchorNode, T = $ ? $ === L || $.contains(L) : !1;
    if (T)
      return !1;
    var B = Zu(O, L);
    if (!B)
      return !0;
    if (B ? N = O : (N = O === "v" ? "h" : "v", B = Zu(O, L)), !B)
      return !1;
    if (!o.current && "changedTouches" in y && (j || k) && (o.current = N), !N)
      return !0;
    var F = o.current || N;
    return g0(F, w, y, F === "h" ? j : k);
  }, []), l = m.useCallback(function(y) {
    var w = y;
    if (!(!lr.length || lr[lr.length - 1] !== s)) {
      var x = "deltaY" in w ? Qu(w) : ba(w), C = t.current.filter(function(N) {
        return N.name === w.type && (N.target === w.target || w.target === N.shadowParent) && v0(N.delta, x);
      })[0];
      if (C && C.should) {
        w.cancelable && w.preventDefault();
        return;
      }
      if (!C) {
        var j = (a.current.shards || []).map(ef).filter(Boolean).filter(function(N) {
          return N.contains(w.target);
        }), k = j.length > 0 ? c(w, j[0]) : !a.current.noIsolation;
        k && w.cancelable && w.preventDefault();
      }
    }
  }, []), d = m.useCallback(function(y, w, x, C) {
    var j = { name: y, delta: w, target: x, should: C, shadowParent: w0(x) };
    t.current.push(j), setTimeout(function() {
      t.current = t.current.filter(function(k) {
        return k !== j;
      });
    }, 1);
  }, []), u = m.useCallback(function(y) {
    n.current = ba(y), o.current = void 0;
  }, []), p = m.useCallback(function(y) {
    d(y.type, Qu(y), y.target, c(y, e.lockRef.current));
  }, []), h = m.useCallback(function(y) {
    d(y.type, ba(y), y.target, c(y, e.lockRef.current));
  }, []);
  m.useEffect(function() {
    return lr.push(s), e.setCallbacks({
      onScrollCapture: p,
      onWheelCapture: p,
      onTouchMoveCapture: h
    }), document.addEventListener("wheel", l, cr), document.addEventListener("touchmove", l, cr), document.addEventListener("touchstart", u, cr), function() {
      lr = lr.filter(function(y) {
        return y !== s;
      }), document.removeEventListener("wheel", l, cr), document.removeEventListener("touchmove", l, cr), document.removeEventListener("touchstart", u, cr);
    };
  }, []);
  var v = e.removeScrollBar, g = e.inert;
  return m.createElement(
    m.Fragment,
    null,
    g ? m.createElement(s, { styles: b0(r) }) : null,
    v ? m.createElement(l0, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function w0(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const j0 = Xw($h, x0);
var _h = m.forwardRef(function(e, t) {
  return m.createElement(_i, xn({}, e, { ref: t, sideCar: j0 }));
});
_h.classNames = _i.classNames;
function Bh({ keepMounted: e, keepMountedMode: t = "activity", opened: n, onClose: o, id: r, transitionProps: s, onExitTransitionEnd: a, onEnterTransitionEnd: c, trapFocus: l, closeOnEscape: d, returnFocus: u, closeOnClickOutside: p, withinPortal: h, portalProps: v, lockScroll: g, children: y, zIndex: w, shadow: x, padding: C, __vars: j, unstyled: k, removeScrollProps: N, __handledEscapeEvents: L, ...O }) {
  const { _id: M, titleMounted: $, bodyMounted: T, shouldLockScroll: B, setTitleMounted: F, setBodyMounted: _ } = _w({
    id: r,
    transitionProps: s,
    opened: n,
    trapFocus: l,
    closeOnEscape: d,
    onClose: o,
    returnFocus: u,
    handledEscapeEvents: L
  }), { key: D, ...V } = N || {};
  return /* @__PURE__ */ i.jsx(Ya, {
    ...v,
    withinPortal: h,
    children: /* @__PURE__ */ i.jsx(zw, {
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
        getTitleId: () => `${M}-title`,
        getBodyId: () => `${M}-body`,
        titleMounted: $,
        bodyMounted: T,
        setTitleMounted: F,
        setBodyMounted: _,
        trapFocus: l,
        closeOnEscape: d,
        zIndex: w,
        unstyled: k
      },
      children: /* @__PURE__ */ i.jsx(_h, {
        enabled: B && g,
        ...V,
        children: /* @__PURE__ */ i.jsx(ae, {
          ...O,
          id: M,
          __vars: {
            ...j,
            "--mb-z-index": (w || Yo("modal")).toString(),
            "--mb-shadow": Xx(x),
            "--mb-padding": zt(C)
          },
          children: y
        })
      }, D)
    })
  });
}
Bh.displayName = "@mantine/core/ModalBase";
function S0() {
  const e = eo();
  return m.useEffect(() => (e.setBodyMounted(!0), () => e.setBodyMounted(!1)), []), e.getBodyId();
}
var Mr = {
  title: "m_615af6c9",
  header: "m_b5489c3c",
  inner: "m_60c222c7",
  content: "m_fd1ab0aa",
  close: "m_606cb269",
  body: "m_5df29311"
};
function Vh({ className: e, ...t }) {
  const n = S0(), o = eo();
  return /* @__PURE__ */ i.jsx(ae, {
    id: n,
    className: Gn({ [Mr.body]: !o.unstyled }, e),
    ...t
  });
}
Vh.displayName = "@mantine/core/ModalBaseBody";
function Hh({ className: e, onClick: t, ...n }) {
  const o = eo();
  return /* @__PURE__ */ i.jsx(Li, {
    ...n,
    onClick: (r) => {
      o.onClose(), t?.(r);
    },
    className: Gn({ [Mr.close]: !o.unstyled }, e),
    unstyled: o.unstyled
  });
}
Hh.displayName = "@mantine/core/ModalBaseCloseButton";
function qh({ transitionProps: e, className: t, innerProps: n, onKeyDown: o, style: r, ref: s, ...a }) {
  const c = eo();
  return /* @__PURE__ */ i.jsx(ni, {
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
      className: Gn({ [Mr.inner]: !c.unstyled }, n.className),
      children: /* @__PURE__ */ i.jsx(Jb, {
        active: c.opened && c.trapFocus,
        innerRef: s,
        children: /* @__PURE__ */ i.jsx(Xt, {
          ...a,
          component: "section",
          role: "dialog",
          tabIndex: -1,
          "aria-modal": !0,
          "aria-describedby": c.bodyMounted ? c.getBodyId() : void 0,
          "aria-labelledby": c.titleMounted ? c.getTitleId() : void 0,
          style: [r, l],
          className: Gn({ [Mr.content]: !c.unstyled }, t),
          unstyled: c.unstyled,
          children: a.children
        })
      })
    })
  });
}
qh.displayName = "@mantine/core/ModalBaseContent";
function Uh({ className: e, ...t }) {
  const n = eo();
  return /* @__PURE__ */ i.jsx(ae, {
    component: "header",
    className: Gn({ [Mr.header]: !n.unstyled }, e),
    ...t
  });
}
Uh.displayName = "@mantine/core/ModalBaseHeader";
const k0 = {
  duration: 200,
  timingFunction: "ease",
  transition: "fade"
};
function C0(e) {
  const t = eo();
  return {
    ...k0,
    ...t.transitionProps,
    ...e
  };
}
function Wh({ onClick: e, transitionProps: t, style: n, visible: o, ...r }) {
  const s = eo(), a = C0(t);
  return /* @__PURE__ */ i.jsx(ni, {
    mounted: o !== void 0 ? o : s.opened,
    ...a,
    transition: "fade",
    children: (c) => /* @__PURE__ */ i.jsx(Zb, {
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
Wh.displayName = "@mantine/core/ModalBaseOverlay";
function E0() {
  const e = eo();
  return m.useEffect(() => (e.setTitleMounted(!0), () => e.setTitleMounted(!1)), []), e.getTitleId();
}
function Kh({ className: e, ...t }) {
  const n = E0(), o = eo();
  return /* @__PURE__ */ i.jsx(ae, {
    component: "h2",
    className: Gn({ [Mr.title]: !o.unstyled }, e),
    id: n,
    ...t
  });
}
Kh.displayName = "@mantine/core/ModalBaseTitle";
function N0({ children: e }) {
  return /* @__PURE__ */ i.jsx(i.Fragment, { children: e });
}
const P0 = {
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
var Gh = { root: "m_8bffd616" };
const Do = dh((e) => {
  const t = ie("Flex", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, gap: l, rowGap: d, columnGap: u, align: p, justify: h, wrap: v, direction: g, attributes: y, ...w } = t, x = Fe({
    name: "Flex",
    classes: Gh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: c
  }), C = Zo(), j = uh(), k = Jx({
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
    data: P0
  }), N = Zx(), L = N && k.hasResponsiveStyles ? Qx(k.styles, k.media) : j;
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [k.hasResponsiveStyles && /* @__PURE__ */ i.jsx(ld, {
    selector: `.${L}`,
    styles: k.styles,
    media: k.media,
    deduplicate: N
  }), /* @__PURE__ */ i.jsx(ae, {
    ...x("root", {
      className: L,
      style: dd(k.inlineStyles)
    }),
    ...w
  })] });
});
Do.classes = Gh;
Do.displayName = "@mantine/core/Flex";
function M0(e, t) {
  if (!t || !e) return !1;
  let n = t.parentNode;
  for (; n != null; ) {
    if (n === e) return !0;
    n = n.parentNode;
  }
  return !1;
}
function T0({ target: e, parent: t, ref: n, displayAfterTransitionEnd: o, onTransitionStart: r, onTransitionEnd: s }) {
  const a = m.useRef(-1), c = m.useRef(e), [l, d] = m.useState(!1), [u, p] = m.useState(typeof o == "boolean" ? o : !1), h = () => {
    if (!e || !t || !n.current) return;
    const w = e.getBoundingClientRect(), x = t.getBoundingClientRect(), C = t.offsetWidth === 0 ? 1 : x.width / t.offsetWidth, j = t.offsetHeight === 0 ? 1 : x.height / t.offsetHeight, k = window.getComputedStyle(e), N = window.getComputedStyle(t), L = co(k.borderTopWidth) + co(N.borderTopWidth), O = co(k.borderLeftWidth) + co(N.borderLeftWidth), M = {
      top: (w.top - x.top) / j - L,
      left: (w.left - x.left) / C - O,
      width: w.width / C,
      height: w.height / j
    };
    n.current.style.transform = `translateY(${M.top}px) translateX(${M.left}px)`, n.current.style.width = `${M.width}px`, n.current.style.height = `${M.height}px`;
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
      const w = (x) => {
        M0(x.target, t) && (v(), p(!1));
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
  }, [s]), mw(() => {
    vh() !== "test" && d(!0);
  }, 20, { autoInvoke: !0 }), yw((w) => {
    w.forEach((x) => {
      x.type === "attributes" && x.attributeName === "dir" && v();
    });
  }, {
    attributes: !0,
    attributeFilter: ["dir"]
  }, () => document.documentElement), {
    initialized: l,
    hidden: u
  };
}
var Yh = { root: "m_96b553a6" };
const Xh = We((e, { transitionDuration: t }, { shouldReduceMotion: n }) => ({ root: { "--transition-duration": e.respectReducedMotion && n ? "0ms" : typeof t == "number" ? `${t}ms` : t || "150ms" } })), Bi = ye((e) => {
  const t = ie("FloatingIndicator", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, target: l, parent: d, transitionDuration: u, mod: p, displayAfterTransitionEnd: h, onTransitionStart: v, onTransitionEnd: g, attributes: y, ref: w, ...x } = t, C = cd(), j = Fe({
    name: "FloatingIndicator",
    classes: Yh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: c,
    varsResolver: Xh,
    stylesCtx: { shouldReduceMotion: C }
  }), k = m.useRef(null), { initialized: N, hidden: L } = T0({
    target: l,
    parent: d,
    ref: k,
    displayAfterTransitionEnd: h,
    onTransitionStart: v,
    onTransitionEnd: g
  }), O = rt(w, k);
  return !l || !d ? null : /* @__PURE__ */ i.jsx(ae, {
    ref: O,
    mod: [{
      initialized: N,
      hidden: L
    }, p],
    ...j("root"),
    ...x
  });
});
Bi.displayName = "@mantine/core/FloatingIndicator";
Bi.classes = Yh;
Bi.varsResolver = Xh;
const [R0, md] = Qn("Accordion component was not found in the tree"), [I0, Jh] = Qn("Accordion.Item component was not found in the tree");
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
const gd = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, chevron: a, icon: c, onClick: l, onKeyDown: d, children: u, disabled: p, mod: h, ...v } = ie("AccordionControl", null, e), { value: g } = Jh(), y = md(), w = y.isItemActive(g), x = typeof y.order == "number", C = `h${y.order}`, j = /* @__PURE__ */ i.jsxs(Sn, {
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
    onKeyDown: Rp({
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
  return x ? /* @__PURE__ */ i.jsx(C, {
    ...y.getStyles("itemTitle", {
      classNames: t,
      styles: r
    }),
    children: j
  }) : j;
});
gd.displayName = "@mantine/core/AccordionControl";
gd.classes = Ys;
const vd = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, value: a, mod: c, ...l } = ie("AccordionItem", null, e), d = md();
  return /* @__PURE__ */ i.jsx(I0, {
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
vd.displayName = "@mantine/core/AccordionItem";
vd.classes = Ys;
const bd = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, keepMounted: c, keepMountedMode: l, ...d } = ie("AccordionPanel", null, e), { value: u } = Jh(), p = md();
  return /* @__PURE__ */ i.jsx(yh, {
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
bd.displayName = "@mantine/core/AccordionPanel";
bd.classes = Ys;
const A0 = {
  multiple: !1,
  loop: !0,
  disableChevronRotation: !1,
  disableCollapse: !1,
  chevronPosition: "right",
  variant: "default",
  chevronSize: "auto",
  chevronIconSize: 16,
  keepMountedMode: "activity"
}, Zh = We((e, { transitionDuration: t, chevronSize: n, radius: o }) => ({ root: {
  "--accordion-transition-duration": t === void 0 ? void 0 : `${t}ms`,
  "--accordion-chevron-size": n === void 0 ? void 0 : Ze(n),
  "--accordion-radius": o === void 0 ? void 0 : Rt(o)
} })), $e = ko((e) => {
  const t = ie("Accordion", A0, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, children: l, multiple: d, value: u, defaultValue: p, onChange: h, id: v, loop: g, transitionDuration: y, disableChevronRotation: w, disableCollapse: x, chevronPosition: C, chevronSize: j, order: k, chevron: N, variant: L, radius: O, chevronIconSize: M, attributes: $, keepMounted: T, keepMountedMode: B, ...F } = t, _ = tn(v), [D, V] = bt({
    value: u,
    defaultValue: p,
    finalValue: d ? [] : null,
    onChange: h
  }), R = (P) => Array.isArray(D) ? D.includes(P) : P === D, E = (P) => {
    if (!Array.isArray(D) && x && P === D) return;
    const z = Array.isArray(D) ? D.includes(P) ? D.filter((H) => H !== P) : [...D, P] : P === D ? null : P;
    V(z);
  }, I = Fe({
    name: "Accordion",
    classes: Ys,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: $,
    vars: c,
    varsResolver: Zh
  });
  return /* @__PURE__ */ i.jsx(R0, {
    value: {
      isItemActive: R,
      onChange: E,
      getControlId: ri(`${_}-control`, "Accordion.Item component was rendered with invalid value or without value"),
      getRegionId: ri(`${_}-panel`, "Accordion.Item component was rendered with invalid value or without value"),
      chevron: N === null ? null : N || /* @__PURE__ */ i.jsx(Ip, { size: M }),
      transitionDuration: y,
      disableChevronRotation: w,
      chevronPosition: C,
      order: k,
      loop: g,
      getStyles: I,
      variant: L,
      unstyled: a,
      keepMounted: T,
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
$e.classes = Ys;
$e.varsResolver = Zh;
$e.displayName = "@mantine/core/Accordion";
$e.Item = vd;
$e.Panel = bd;
$e.Control = gd;
$e.Chevron = Ip;
var Qh = {
  root: "m_66836ed3",
  wrapper: "m_a5d60502",
  body: "m_667c2793",
  title: "m_6a03f287",
  label: "m_698f4f23",
  icon: "m_667f2a6a",
  message: "m_7fa78076",
  closeButton: "m_87f54839"
};
const em = We((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
  const s = e.variantColorResolver({
    color: n || e.primaryColor,
    theme: e,
    variant: o || "light",
    autoContrast: r
  });
  return { root: {
    "--alert-radius": t === void 0 ? void 0 : Rt(t),
    "--alert-bg": n || o ? s.background : void 0,
    "--alert-color": s.color,
    "--alert-bd": n || o ? s.border : void 0
  } };
}), Xs = ye((e) => {
  const t = ie("Alert", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, radius: l, color: d, title: u, children: p, id: h, icon: v, withCloseButton: g, onClose: y, closeButtonLabel: w, variant: x, autoContrast: C, role: j, attributes: k, ...N } = t, L = Fe({
    name: "Alert",
    classes: Qh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    vars: c,
    varsResolver: em
  }), O = tn(h), M = u && `${O}-title` || void 0, $ = `${O}-body`;
  return /* @__PURE__ */ i.jsx(ae, {
    id: O,
    ...L("root", { variant: x }),
    variant: x,
    ...N,
    role: j || "alert",
    "aria-describedby": p ? $ : void 0,
    "aria-labelledby": u ? M : void 0,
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
              id: M,
              ...L("label"),
              children: u
            })
          }), p && /* @__PURE__ */ i.jsx("div", {
            id: $,
            ...L("message"),
            "data-variant": x,
            children: p
          })]
        }),
        g && /* @__PURE__ */ i.jsx(Li, {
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
Xs.classes = Qh;
Xs.varsResolver = em;
Xs.displayName = "@mantine/core/Alert";
function tm(e) {
  return typeof e == "string" ? {
    value: e,
    label: e
  } : typeof e == "object" && "value" in e && !("label" in e) ? {
    value: e.value,
    label: `${e.value}`,
    disabled: e.disabled
  } : typeof e == "object" && "group" in e ? {
    group: e.group,
    items: e.items.map((t) => tm(t))
  } : typeof e == "number" || typeof e == "bigint" || typeof e == "boolean" ? {
    value: e,
    label: `${e}`
  } : e;
}
function nm(e) {
  return e ? e.map((t) => tm(t)) : [];
}
function om(e) {
  return e.reduce((t, n) => "group" in n ? {
    ...t,
    ...om(n.items)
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
const L0 = { error: null }, rm = We((e, { size: t, color: n }) => ({ chevron: {
  "--combobox-chevron-size": Qe(t, "combobox-chevron-size"),
  "--combobox-chevron-color": n ? mt(n, e) : void 0
} })), Js = ye((e) => {
  const t = ie("ComboboxChevron", L0, e), { size: n, error: o, style: r, className: s, classNames: a, styles: c, unstyled: l, vars: d, attributes: u, mod: p, ...h } = t, v = Fe({
    name: "ComboboxChevron",
    classes: kt,
    props: t,
    style: r,
    className: s,
    classNames: a,
    styles: c,
    unstyled: l,
    vars: d,
    varsResolver: rm,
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
Js.classes = kt;
Js.varsResolver = rm;
Js.displayName = "@mantine/core/ComboboxChevron";
const [$0, Kt] = Qn("Combobox component was not found in tree");
function sm({ onMouseDown: e, onClick: t, onClear: n, ...o }) {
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
sm.displayName = "@mantine/core/ComboboxClearButton";
const yd = ye((e) => {
  const { classNames: t, styles: n, className: o, style: r, hidden: s, ...a } = ie("ComboboxDropdown", null, e), c = Kt();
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
yd.classes = kt;
yd.displayName = "@mantine/core/ComboboxDropdown";
const D0 = { refProp: "ref" }, am = ye((e) => {
  const { children: t, refProp: n, ref: o } = ie("ComboboxDropdownTarget", D0, e);
  if (Kt(), !Qb(t)) throw new Error("Combobox.DropdownTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return /* @__PURE__ */ i.jsx(_t.Target, {
    ref: o,
    refProp: n,
    children: t
  });
});
am.displayName = "@mantine/core/ComboboxDropdownTarget";
const xd = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ComboboxEmpty", null, e), c = Kt();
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
xd.classes = kt;
xd.displayName = "@mantine/core/ComboboxEmpty";
function wd({ onKeyDown: e, onClick: t, withKeyboardNavigation: n, withAriaAttributes: o, withExpandedAttribute: r, targetType: s, autoComplete: a }) {
  const c = Kt(), [l, d] = m.useState(null), u = (v) => {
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
const O0 = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, im = ye((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: c, ref: l, ...d } = ie("ComboboxEventsTarget", O0, e), u = Ei(t);
  if (!u) throw new Error("Combobox.EventsTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const p = Kt(), h = wd({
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
    [n]: rt(l, p.store.targetRef, Jl(u))
  });
});
im.displayName = "@mantine/core/ComboboxEventsTarget";
const jd = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ComboboxFooter", null, e), c = Kt();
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
jd.classes = kt;
jd.displayName = "@mantine/core/ComboboxFooter";
const Sd = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, label: c, id: l, ...d } = ie("ComboboxGroup", null, e), u = Kt(), p = tn(l), h = c != null && c !== !1 && c !== "";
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
Sd.classes = kt;
Sd.displayName = "@mantine/core/ComboboxGroup";
const kd = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ComboboxHeader", null, e), c = Kt();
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
kd.classes = kt;
kd.displayName = "@mantine/core/ComboboxHeader";
function cm({ value: e, valuesDivider: t = ",", ...n }) {
  return /* @__PURE__ */ i.jsx("input", {
    type: "hidden",
    value: Array.isArray(e) ? e.join(t) : e ? `${e}` : "",
    ...n
  });
}
cm.displayName = "@mantine/core/ComboboxHiddenInput";
const Cd = ye((e) => {
  const t = ie("ComboboxOption", null, e), { classNames: n, className: o, style: r, styles: s, vars: a, onClick: c, id: l, active: d, onMouseDown: u, onMouseOver: p, disabled: h, selected: v, mod: g, ...y } = t, w = Kt(), x = m.useId(), C = l || x;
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
      h ? j.preventDefault() : (w.onOptionSubmit?.(t.value, t), c?.(j));
    },
    onMouseDown: (j) => {
      j.preventDefault(), u?.(j);
    },
    onMouseOver: (j) => {
      w.resetSelectionOnOptionHover && w.store.resetSelectedOption(), p?.(j);
    }
  });
});
Cd.classes = kt;
Cd.displayName = "@mantine/core/ComboboxOption";
const Ed = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, id: s, onMouseDown: a, labelledBy: c, ...l } = ie("ComboboxOptions", null, e), d = Kt(), u = tn(s);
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
Ed.classes = kt;
Ed.displayName = "@mantine/core/ComboboxOptions";
const z0 = {
  withAriaAttributes: !0,
  withKeyboardNavigation: !0
}, Nd = ye((e) => {
  const { classNames: t, styles: n, unstyled: o, vars: r, withAriaAttributes: s, onKeyDown: a, onClick: c, withKeyboardNavigation: l, size: d, ref: u, ...p } = ie("ComboboxSearch", z0, e), h = Kt(), v = h.getStyles("search"), g = wd({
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
Nd.classes = kt;
Nd.displayName = "@mantine/core/ComboboxSearch";
const F0 = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, lm = ye((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: c, ref: l, ...d } = ie("ComboboxTarget", F0, e), u = Ei(t);
  if (!u) throw new Error("Combobox.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const p = Kt(), h = wd({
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
lm.displayName = "@mantine/core/ComboboxTarget";
function _0(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function B0(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function V0(e) {
  for (let t = 0; t < e.length; t += 1) if (!e[t].hasAttribute("data-combobox-disabled")) return t;
  return -1;
}
function Pd({ defaultOpened: e, opened: t, onOpenedChange: n, onDropdownClose: o, onDropdownOpen: r, loop: s = !0, scrollBehavior: a = "instant" } = {}) {
  const [c, l] = bt({
    value: t,
    defaultValue: e,
    finalValue: !1,
    onChange: n
  }), d = m.useRef(null), u = m.useRef(-1), p = m.useRef(null), h = m.useRef(null), v = m.useRef(-1), g = m.useRef(-1), y = m.useRef(-1), w = m.useCallback((R = "unknown") => {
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
  ]), C = m.useCallback((R = "unknown") => {
    c ? x(R) : w(R);
  }, [
    x,
    w,
    c
  ]), j = m.useCallback(() => {
    const R = yn(h.current);
    La(`#${d.current} [data-combobox-selected]`, R)?.removeAttribute("data-combobox-selected");
  }, []), k = m.useCallback((R) => {
    const E = yn(h.current), I = La(`#${d.current}`, E), P = I ? An("[data-combobox-option]", I) : null;
    if (!P) return null;
    const z = R >= P.length ? 0 : R < 0 ? P.length - 1 : R;
    return u.current = z, P?.[z] && !P[z].hasAttribute("data-combobox-disabled") ? (j(), P[z].setAttribute("data-combobox-selected", "true"), P[z].scrollIntoView({
      block: "nearest",
      behavior: a
    }), P[z].id) : null;
  }, [a, j]), N = m.useCallback(() => {
    const R = yn(h.current), E = La(`#${d.current} [data-combobox-active]`, R);
    if (E) {
      const I = An(`#${d.current} [data-combobox-option]`, R).findIndex((P) => P === E);
      return k(I);
    }
    return k(0);
  }, [k]), L = m.useCallback(() => {
    const R = yn(h.current), E = An(`#${d.current} [data-combobox-option]`, R);
    return k(B0(u.current, E, s));
  }, [k, s]), O = m.useCallback(() => {
    const R = yn(h.current), E = An(`#${d.current} [data-combobox-option]`, R);
    return k(_0(u.current, E, s));
  }, [k, s]), M = m.useCallback(() => {
    const R = yn(h.current), E = An(`#${d.current} [data-combobox-option]`, R);
    return k(V0(E));
  }, [k]), $ = m.useCallback((R = "selected", E) => {
    if (typeof R == "number") {
      u.current = R;
      const I = yn(h.current), P = An(`#${d.current} [data-combobox-option]`, I);
      E?.scrollIntoView && P[R]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
      return;
    }
    y.current = window.setTimeout(() => {
      const I = yn(h.current), P = An(`#${d.current} [data-combobox-option]`, I), z = P.findIndex((H) => H.hasAttribute(`data-combobox-${R}`));
      u.current = z, E?.scrollIntoView && P[z]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
    }, 0);
  }, []), T = m.useCallback(() => {
    u.current = -1, j();
  }, [j]), B = m.useCallback(() => {
    const R = yn(h.current);
    An(`#${d.current} [data-combobox-option]`, R)?.[u.current]?.click();
  }, []), F = m.useCallback((R) => {
    d.current = R;
  }, []), _ = m.useCallback(() => {
    v.current = window.setTimeout(() => p.current?.focus(), 0);
  }, []), D = m.useCallback(() => {
    g.current = window.setTimeout(() => h.current?.focus(), 0);
  }, []), V = m.useCallback(() => u.current, []);
  return m.useEffect(() => () => {
    window.clearTimeout(v.current), window.clearTimeout(g.current), window.clearTimeout(y.current);
  }, []), {
    dropdownOpened: c,
    openDropdown: w,
    closeDropdown: x,
    toggleDropdown: C,
    selectedOptionIndex: u.current,
    getSelectedOptionIndex: V,
    selectOption: k,
    selectFirstOption: M,
    selectActiveOption: N,
    selectNextOption: L,
    selectPreviousOption: O,
    resetSelectedOption: T,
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
const H0 = {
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
}, dm = We((e, { size: t, dropdownPadding: n }) => ({
  options: {
    "--combobox-option-fz": oi(t),
    "--combobox-option-padding": Qe(t, "combobox-option-padding")
  },
  dropdown: {
    "--combobox-padding": n === void 0 ? void 0 : Ze(n),
    "--combobox-option-fz": oi(t),
    "--combobox-option-padding": Qe(t, "combobox-option-padding")
  }
})), Re = (e) => {
  const t = ie("Combobox", H0, e), { classNames: n, styles: o, unstyled: r, children: s, store: a, vars: c, onOptionSubmit: l, onClose: d, size: u, dropdownPadding: p, resetSelectionOnOptionHover: h, __staticSelector: v, readOnly: g, attributes: y, floatingHeight: w, middlewares: x, ...C } = t, j = w === "viewport" ? {
    ...x,
    flip: !1,
    size: {
      ...typeof x?.size == "object" ? x.size : {},
      padding: typeof x?.size == "object" && x.size.padding !== void 0 ? x.size.padding : 10,
      apply: ({ availableHeight: M, availableWidth: $, elements: T, ...B }) => {
        T.floating.style.setProperty("--combobox-floating-max-height", `${M}px`);
        const F = x?.size;
        typeof F == "object" && F.apply ? F.apply({
          availableHeight: M,
          availableWidth: $,
          elements: T,
          ...B
        }) : F && Object.assign(T.floating.style, {
          maxWidth: `${$}px`,
          maxHeight: `${M}px`
        });
      }
    }
  } : x, k = Pd(), N = a || k, L = Fe({
    name: v || "Combobox",
    classes: kt,
    props: t,
    classNames: n,
    styles: o,
    unstyled: r,
    attributes: y,
    vars: c,
    varsResolver: dm
  }), O = () => {
    d?.(), N.closeDropdown();
  };
  return /* @__PURE__ */ i.jsx($0, {
    value: {
      getStyles: L,
      store: N,
      onOptionSubmit: l,
      size: u,
      resetSelectionOnOptionHover: h,
      readOnly: g,
      floatingHeight: w
    },
    children: /* @__PURE__ */ i.jsx(_t, {
      opened: N.dropdownOpened,
      ...C,
      middlewares: j,
      onChange: (M) => !M && O(),
      withRoles: !1,
      unstyled: r,
      children: s
    })
  });
}, q0 = (e) => e;
Re.extend = q0;
Re.classes = kt;
Re.varsResolver = dm;
Re.displayName = "@mantine/core/Combobox";
Re.Target = lm;
Re.Dropdown = yd;
Re.Options = Ed;
Re.Option = Cd;
Re.Search = Nd;
Re.Empty = xd;
Re.Chevron = Js;
Re.Footer = jd;
Re.Header = kd;
Re.EventsTarget = im;
Re.DropdownTarget = am;
Re.Group = Sd;
Re.ClearButton = sm;
Re.HiddenInput = cm;
function um({ children: e, role: t }) {
  const n = m.use(ew);
  return n ? /* @__PURE__ */ i.jsx("div", {
    role: t,
    "aria-labelledby": n.labelId,
    "aria-describedby": n.describedBy,
    children: e
  }) : /* @__PURE__ */ i.jsx(i.Fragment, { children: e });
}
const Md = m.createContext(null), U0 = { hiddenInputValuesSeparator: "," }, Td = ko(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, readOnly: c, name: l, hiddenInputValuesSeparator: d, hiddenInputProps: u, maxSelectedValues: p, disabled: h, ...v } = ie("CheckboxGroup", U0, e), [g, y] = bt({
    value: t,
    defaultValue: n,
    finalValue: [],
    onChange: o
  }), w = (j) => {
    const k = typeof j == "string" ? j : j.currentTarget.value;
    if (c) return;
    const N = g.includes(k);
    !N && p && g.length >= p || y(N ? g.filter((L) => L !== k) : [...g, k]);
  }, x = (j) => {
    if (h) return !0;
    if (!p) return !1;
    const k = g.includes(j), N = g.length >= p;
    return !k && N;
  }, C = g.join(d);
  return /* @__PURE__ */ i.jsx(Md, {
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
      children: [/* @__PURE__ */ i.jsx(um, {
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
Td.classes = Qt.Wrapper.classes;
Td.displayName = "@mantine/core/CheckboxGroup";
var fm = { card: "m_26775b0a" };
const pm = m.createContext(null), W0 = { withBorder: !0 }, hm = We((e, { radius: t }) => ({ card: { "--card-radius": Rt(t) } })), Vi = ye((e) => {
  const t = ie("CheckboxCard", W0, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, checked: l, mod: d, withBorder: u, value: p, onClick: h, defaultChecked: v, onChange: g, indeterminate: y, attributes: w, ...x } = t, C = Fe({
    name: "CheckboxCard",
    classes: fm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: w,
    vars: c,
    varsResolver: hm,
    rootSelector: "card"
  }), j = m.use(Md), k = typeof l == "boolean" ? l : j ? j.value.includes(p || "") : void 0, [N, L] = bt({
    value: k,
    defaultValue: v,
    finalValue: !1,
    onChange: g
  });
  return /* @__PURE__ */ i.jsx(pm, {
    value: {
      checked: N,
      indeterminate: y
    },
    children: /* @__PURE__ */ i.jsx(Sn, {
      mod: [{
        "with-border": u,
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
Vi.displayName = "@mantine/core/CheckboxCard";
Vi.classes = fm;
Vi.varsResolver = hm;
var mm = {
  indicator: "m_5e5256ee",
  icon: "m_1b1c543a",
  "indicator--outline": "m_76e20374"
};
const K0 = {
  icon: Ap,
  variant: "filled",
  radius: "sm"
}, gm = We((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const c = $i({
    color: n || e.primaryColor,
    theme: e
  }), l = c.isThemeColor && c.shade === void 0 ? `var(--mantine-color-${c.color}-outline)` : c.color;
  return { indicator: {
    "--checkbox-size": Qe(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : Rt(t),
    "--checkbox-color": s === "outline" ? l : mt(n, e),
    "--checkbox-icon-color": r ? mt(r, e) : Gs(a, e) ? Gr({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), Hi = ye((e) => {
  const t = ie("CheckboxIndicator", K0, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, icon: l, indeterminate: d, radius: u, color: p, iconColor: h, autoContrast: v, checked: g, mod: y, variant: w, disabled: x, attributes: C, ...j } = t, k = Fe({
    name: "CheckboxIndicator",
    classes: mm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: C,
    vars: c,
    varsResolver: gm,
    rootSelector: "indicator"
  }), N = m.use(pm), L = typeof d == "boolean" ? d : N?.indeterminate, O = typeof g == "boolean" || typeof d == "boolean" ? g || d : N?.checked || N?.indeterminate || !1;
  return /* @__PURE__ */ i.jsx(ae, {
    ...k("indicator", { variant: w }),
    variant: w,
    mod: [{
      checked: O,
      disabled: x
    }, y],
    ...j,
    children: /* @__PURE__ */ i.jsx(l, {
      indeterminate: L,
      ...k("icon")
    })
  });
});
Hi.displayName = "@mantine/core/CheckboxIndicator";
Hi.classes = mm;
Hi.varsResolver = gm;
var vm = {
  root: "m_5f75b09e",
  body: "m_5f6e695e",
  labelWrapper: "m_d3ea56bb",
  label: "m_8ee546b8",
  description: "m_328f68c0",
  error: "m_8e8a99cc"
};
const G0 = vm;
function Rd({ __staticSelector: e, __stylesApiProps: t, className: n, classNames: o, styles: r, unstyled: s, children: a, label: c, description: l, id: d, disabled: u, error: p, size: h, labelPosition: v = "left", bodyElement: g = "div", labelElement: y = "label", variant: w, style: x, vars: C, mod: j, attributes: k, ...N }) {
  const L = Fe({
    name: e,
    props: t,
    className: n,
    style: x,
    classes: vm,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: k
  }), O = l ? `${d}-description` : void 0, M = p && typeof p != "boolean" ? `${d}-error` : void 0;
  return /* @__PURE__ */ i.jsx(ae, {
    ...L("root"),
    __vars: {
      "--label-fz": oi(h),
      "--label-lh": Qe(h, "label-lh")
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
            id: M,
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
Rd.displayName = "@mantine/core/InlineInput";
var bm = {
  root: "m_bf2d988c",
  inner: "m_26062bec",
  input: "m_26063560",
  icon: "m_bf295423",
  "input--outline": "m_215c4542"
};
const Y0 = {
  labelPosition: "right",
  icon: Ap,
  withErrorStyles: !0,
  variant: "filled",
  radius: "sm"
}, ym = We((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const c = $i({
    color: n || e.primaryColor,
    theme: e
  }), l = c.isThemeColor && c.shade === void 0 ? `var(--mantine-color-${c.color}-outline)` : c.color;
  return { root: {
    "--checkbox-size": Qe(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : Rt(t),
    "--checkbox-color": s === "outline" ? l : mt(n, e),
    "--checkbox-icon-color": r ? mt(r, e) : Gs(a, e) ? Gr({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), gn = ye((e) => {
  const t = ie("Checkbox", Y0, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, color: l, label: d, id: u, size: p, radius: h, wrapperProps: v, checked: g, labelPosition: y, description: w, error: x, disabled: C, variant: j, indeterminate: k, icon: N, rootRef: L, iconColor: O, onChange: M, autoContrast: $, mod: T, attributes: B, readOnly: F, onClick: _, withErrorStyles: D, ref: V, ...R } = t, E = m.useRef(null), I = m.use(Md), P = p || I?.size, z = Fe({
    name: "Checkbox",
    props: t,
    classes: bm,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: B,
    vars: c,
    varsResolver: ym
  }), { styleProps: H, rest: A } = fh(R), q = tn(u), X = [
    w ? `${q}-description` : void 0,
    x && typeof x != "boolean" ? `${q}-error` : void 0,
    A["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, ne = {
    checked: I?.value.includes(A.value) ?? g,
    onChange: (fe) => {
      F || (I?.onChange(fe), M?.(fe));
    }
  }, se = I?.isDisabled?.(A.value) ?? !1, ue = C || se;
  return m.useEffect(() => {
    E.current && (E.current.indeterminate = k || !1, k ? E.current.setAttribute("data-indeterminate", "true") : E.current.removeAttribute("data-indeterminate"));
  }, [k]), /* @__PURE__ */ i.jsx(Rd, {
    ...z("root"),
    __staticSelector: "Checkbox",
    __stylesApiProps: t,
    id: q,
    size: P,
    labelPosition: y,
    label: d,
    description: w,
    error: x,
    disabled: ue,
    classNames: n,
    styles: s,
    unstyled: a,
    "data-checked": ne.checked || g || void 0,
    variant: j,
    ref: L,
    mod: T,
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
          error: !!x,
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
  ...bm,
  ...G0
};
gn.varsResolver = ym;
gn.displayName = "@mantine/core/Checkbox";
gn.Group = Td;
gn.Indicator = Hi;
gn.Card = Vi;
function Cs(e) {
  return "group" in e;
}
function xm({ options: e, search: t, limit: n }) {
  const o = t.trim().toLowerCase(), r = [];
  for (let s = 0; s < e.length; s += 1) {
    const a = e[s];
    if (r.length === n) return r;
    Cs(a) && r.push({
      group: a.group,
      items: xm({
        options: a.items,
        search: t,
        limit: n - r.length
      })
    }), Cs(a) || a.label.toLowerCase().includes(o) && r.push(a);
  }
  return r;
}
function X0(e) {
  if (e.length === 0) return !0;
  for (const t of e)
    if (!("group" in t) || t.items.length > 0) return !1;
  return !0;
}
function wm(e, t = /* @__PURE__ */ new Set()) {
  if (Array.isArray(e))
    for (const n of e) if (Cs(n)) wm(n.items, t);
    else {
      if (typeof n.value > "u") throw new Error("[@mantine/core] Each option must have value property");
      if (t.has(n.value)) throw new Error(`[@mantine/core] Duplicate options are not supported. Option with value "${n.value}" was provided more than once`);
      t.add(n.value);
    }
}
function J0(e, t) {
  return Array.isArray(e) ? e.includes(t) : e === t;
}
function jm({ data: e, withCheckIcon: t, withAlignedLabels: n, value: o, checkIconPosition: r, unstyled: s, renderOption: a }) {
  if (!Cs(e)) {
    const l = J0(o, e.value), d = t && (l ? /* @__PURE__ */ i.jsx(Lp, { className: kt.optionsDropdownCheckIcon }) : n ? /* @__PURE__ */ i.jsx("div", { className: kt.optionsDropdownCheckPlaceholder }) : null), u = /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
      r === "left" && d,
      /* @__PURE__ */ i.jsx("span", { children: e.label }),
      r === "right" && d
    ] });
    return /* @__PURE__ */ i.jsx(Re.Option, {
      value: e.value,
      disabled: e.disabled,
      className: Gn({ [kt.optionsDropdownOption]: !s }),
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
  const c = e.items.map((l) => /* @__PURE__ */ i.jsx(jm, {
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
function Z0({ data: e, hidden: t, hiddenWhenEmpty: n, filter: o, search: r, limit: s, maxDropdownHeight: a, floatingHeight: c, withScrollArea: l = !0, filterOptions: d = !0, withCheckIcon: u = !1, withAlignedLabels: p = !1, value: h, checkIconPosition: v, nothingFoundMessage: g, unstyled: y, labelId: w, renderOption: x, scrollAreaProps: C, "aria-label": j }) {
  const k = Kt();
  wm(e);
  const N = typeof r == "string" ? (o || xm)({
    options: e,
    search: d ? r : "",
    limit: s ?? 1 / 0
  }) : e, L = X0(N), O = N.map((M, $) => /* @__PURE__ */ i.jsx(jm, {
    data: M,
    withCheckIcon: u,
    withAlignedLabels: p,
    value: h,
    checkIconPosition: v,
    unstyled: y,
    renderOption: x
  }, Cs(M) ? `group-${typeof M.group == "string" ? M.group : $}` : `${M.value}`));
  return /* @__PURE__ */ i.jsx(Re.Dropdown, {
    hidden: t || n && L,
    "data-composed": !0,
    children: /* @__PURE__ */ i.jsxs(Re.Options, {
      labelledBy: w,
      "aria-label": j,
      children: [l ? /* @__PURE__ */ i.jsx(Pn.Autosize, {
        mah: (c ?? k.floatingHeight) === "viewport" ? "var(--combobox-floating-options-max-height)" : a ?? 220,
        type: "scroll",
        scrollbarSize: "var(--combobox-padding)",
        offsetScrollbars: "y",
        ...C,
        children: O
      }) : O, L && g && /* @__PURE__ */ i.jsx(Re.Empty, { children: g })]
    })
  });
}
function Q0(e) {
  const t = e.currentTarget;
  return yn(t).activeElement !== t;
}
var Sm = {
  root: "m_de3d2490",
  colorOverlay: "m_862f3d1b",
  shadowOverlay: "m_98ae7f22",
  alphaOverlay: "m_95709ac0",
  childrenOverlay: "m_93e74e3"
};
const tf = { withShadow: !0 }, km = We((e, { radius: t, size: n }) => ({ root: {
  "--cs-radius": t === void 0 ? void 0 : Rt(t),
  "--cs-size": Ze(n)
} })), Qo = dh((e) => {
  const t = ie("ColorSwatch", tf, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, color: l, radius: d, withShadow: u, children: p, attributes: h, ...v } = ie("ColorSwatch", tf, t), g = Fe({
    name: "ColorSwatch",
    props: t,
    classes: Sm,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: h,
    vars: c,
    varsResolver: km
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
Qo.classes = Sm;
Qo.varsResolver = km;
Qo.displayName = "@mantine/core/ColorSwatch";
function Jt(e, t = 0, n = 10 ** t) {
  return Math.round(n * e) / n;
}
function ej({ h: e, s: t, l: n, a: o }) {
  const r = t * ((n < 50 ? n : 100 - n) / 100);
  return {
    h: e,
    s: r > 0 ? 2 * r / (n + r) * 100 : 0,
    v: n + r,
    a: o
  };
}
const tj = {
  grad: 360 / 400,
  turn: 360,
  rad: 360 / (Math.PI * 2)
};
function nj(e, t = "deg") {
  return Number(e) * (tj[t] || 1);
}
const oj = /hsla?\(?\s*(-?\d*\.?\d+)(deg|rad|grad|turn)?[,\s]+(-?\d*\.?\d+)%?[,\s]+(-?\d*\.?\d+)%?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function nf(e) {
  const t = oj.exec(e);
  return t ? ej({
    h: nj(t[1], t[2]),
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
function ll({ r: e, g: t, b: n, a: o }) {
  const r = Math.max(e, t, n), s = r - Math.min(e, t, n), a = s ? r === e ? (t - n) / s : r === t ? 2 + (n - e) / s : 4 + (e - t) / s : 0;
  return {
    h: Jt(60 * (a < 0 ? a + 6 : a), 3),
    s: Jt(r ? s / r * 100 : 0, 3),
    v: Jt(r / 255 * 100, 3),
    a: o
  };
}
function dl(e) {
  const t = e[0] === "#" ? e.slice(1) : e;
  return t.length === 3 ? ll({
    r: parseInt(t[0] + t[0], 16),
    g: parseInt(t[1] + t[1], 16),
    b: parseInt(t[2] + t[2], 16),
    a: 1
  }) : ll({
    r: parseInt(t.slice(0, 2), 16),
    g: parseInt(t.slice(2, 4), 16),
    b: parseInt(t.slice(4, 6), 16),
    a: 1
  });
}
function rj(e) {
  const t = e[0] === "#" ? e.slice(1) : e, n = (s) => Jt(parseInt(s, 16) / 255, 3);
  if (t.length === 4) {
    const s = t.slice(0, 3), a = n(t[3] + t[3]);
    return {
      ...dl(s),
      a
    };
  }
  const o = t.slice(0, 6), r = n(t.slice(6, 8));
  return {
    ...dl(o),
    a: r
  };
}
const sj = /rgba?\(?\s*(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function of(e) {
  const t = sj.exec(e);
  return t ? ll({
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
const Cm = {
  hex: /^#?([0-9A-F]{3}){1,2}$/i,
  hexa: /^#?([0-9A-F]{4}){1,2}$/i,
  rgb: /^rgb\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  rgba: /^rgba\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  hsl: /hsl\(\s*(\d+)\s*,\s*(\d+(?:\.\d+)?%)\s*,\s*(\d+(?:\.\d+)?%)\)/i,
  hsla: /^hsla\((\d+),\s*([\d.]+)%,\s*([\d.]+)%,\s*(\d*(?:\.\d+)?)\)$/i
}, aj = {
  hex: dl,
  hexa: rj,
  rgb: of,
  rgba: of,
  hsl: nf,
  hsla: nf
};
function fs(e) {
  for (const [, t] of Object.entries(Cm)) if (t.test(e)) return !0;
  return !1;
}
function Ao(e) {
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
  for (const [n, o] of Object.entries(Cm)) if (o.test(t)) return aj[n](t);
  return {
    h: 0,
    s: 0,
    v: 0,
    a: 1
  };
}
const qi = m.createContext(null);
function Id({ position: e, ...t }) {
  return /* @__PURE__ */ i.jsx(ae, {
    __vars: {
      "--thumb-y-offset": `${e.y * 100}%`,
      "--thumb-x-offset": `${e.x * 100}%`
    },
    ...t
  });
}
Id.displayName = "@mantine/core/ColorPickerThumb";
var Ui = {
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
  const t = ie("ColorSlider", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, onChange: l, onChangeEnd: d, maxValue: u, round: p, size: h = "md", focusable: v = !0, value: g, overlays: y, thumbColor: w = "transparent", onScrubStart: x, onScrubEnd: C, __staticSelector: j = "ColorPicker", attributes: k, ref: N, ...L } = t, O = Fe({
    name: j,
    classes: Ui,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    rootSelector: "slider"
  }), M = m.use(qi)?.getStyles || O, $ = Zo(), [T, B] = m.useState({
    y: 0,
    x: g / u
  }), F = m.useRef(T), _ = (I) => p ? Math.round(I * u) : I * u, { ref: D } = gh(({ x: I, y: P }) => {
    F.current = {
      x: I,
      y: P
    }, l?.(_(I));
  }, {
    onScrubEnd: () => {
      const { x: I } = F.current;
      d?.(_(I)), C?.();
    },
    onScrubStart: x
  });
  Pr(() => {
    B({
      y: 0,
      x: g / u
    });
  }, [g]);
  const V = (I, P) => {
    I.preventDefault();
    const z = mh(P);
    l?.(_(z.x)), d?.(_(z.x));
  }, R = (I) => {
    switch (I.key) {
      case "ArrowRight":
        V(I, {
          x: T.x + 0.05,
          y: T.y
        });
        break;
      case "ArrowLeft":
        V(I, {
          x: T.x - 0.05,
          y: T.y
        });
    }
  }, E = y.map((I, P) => /* @__PURE__ */ m.createElement("div", {
    ...M("sliderOverlay"),
    style: I,
    key: P
  }));
  return /* @__PURE__ */ i.jsxs(ae, {
    ...L,
    ref: rt(D, N),
    ...M("slider"),
    size: h,
    role: "slider",
    "aria-valuenow": g,
    "aria-valuemax": u,
    "aria-valuemin": 0,
    tabIndex: v ? 0 : -1,
    onKeyDown: R,
    "data-focus-ring": $.focusRing,
    __vars: { "--cp-thumb-size": `var(--cp-thumb-size-${h})` },
    children: [E, /* @__PURE__ */ i.jsx(Id, {
      position: T,
      ...M("thumb", { style: {
        top: Ze(1),
        background: w
      } })
    })]
  });
});
Yr.displayName = "@mantine/core/ColorSlider";
Yr.classes = Ui;
const ij = { __staticSelector: "AlphaSlider" }, Ad = ye((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = ie("AlphaSlider", ij, e);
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
        backgroundSize: `${Ze(8)} ${Ze(8)}`,
        backgroundPosition: `0 0, 0 ${Ze(4)}, ${Ze(4)} ${Ze(-4)}, ${Ze(-4)} 0`
      },
      { backgroundImage: `linear-gradient(90deg, transparent, ${r})` },
      { boxShadow: `rgba(0, 0, 0, .1) 0 0 0 ${Ze(1)} inset, rgb(0, 0, 0, .15) 0 0 ${Ze(4)} inset` }
    ]
  });
});
Ad.displayName = "@mantine/core/AlphaSlider";
Ad.classes = Yr.classes;
function Em({ h: e, s: t, v: n, a: o }) {
  const r = e / 360 * 6, s = t / 100, a = n / 100, c = Math.floor(r), l = a * (1 - s), d = a * (1 - (r - c) * s), u = a * (1 - (1 - r + c) * s), p = c % 6;
  return {
    r: Jt([
      a,
      d,
      l,
      l,
      u,
      a
    ][p] * 255),
    g: Jt([
      u,
      a,
      a,
      d,
      l,
      l
    ][p] * 255),
    b: Jt([
      l,
      l,
      u,
      a,
      a,
      d
    ][p] * 255),
    a: Jt(o, 2)
  };
}
function rf(e, t) {
  const { r: n, g: o, b: r, a: s } = Em(e);
  return t ? `rgba(${n}, ${o}, ${r}, ${Jt(s, 2)})` : `rgb(${n}, ${o}, ${r})`;
}
function sf({ h: e, s: t, v: n, a: o }, r) {
  const s = (200 - t) * n / 100, a = {
    h: Math.round(e),
    s: Math.round(s > 0 && s < 200 ? t * n / 100 / (s <= 100 ? s : 200 - s) * 100 : 0),
    l: Math.round(s / 2)
  };
  return r ? `hsla(${a.h}, ${a.s}%, ${a.l}%, ${Jt(o, 2)})` : `hsl(${a.h}, ${a.s}%, ${a.l}%)`;
}
function Oa(e) {
  const t = e.toString(16);
  return t.length < 2 ? `0${t}` : t;
}
function Nm(e) {
  const { r: t, g: n, b: o } = Em(e);
  return `#${Oa(t)}${Oa(n)}${Oa(o)}`;
}
function cj(e) {
  const t = Math.round(e.a * 255);
  return `${Nm(e)}${Oa(t)}`;
}
const Ic = {
  hex: Nm,
  hexa: (e) => cj(e),
  rgb: (e) => rf(e, !1),
  rgba: (e) => rf(e, !0),
  hsl: (e) => sf(e, !1),
  hsla: (e) => sf(e, !0)
};
function an(e, t) {
  return t ? e in Ic ? Ic[e](t) : Ic.hex(t) : "#000000";
}
const lj = { __staticSelector: "HueSlider" }, Ld = ye((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = ie("HueSlider", lj, e);
  return /* @__PURE__ */ i.jsx(Yr, {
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
Ld.displayName = "@mantine/core/HueSlider";
Ld.classes = Yr.classes;
function Pm({ className: e, onChange: t, onChangeEnd: n, value: o, saturationLabel: r, focusable: s = !0, size: a, color: c, onScrubStart: l, onScrubEnd: d, ...u }) {
  const { getStyles: p } = m.use(qi), [h, v] = m.useState({
    x: o.s / 100,
    y: 1 - o.v / 100
  }), g = m.useRef(h), { ref: y } = gh(({ x: C, y: j }) => {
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
  const w = (C, j) => {
    C.preventDefault();
    const k = mh(j);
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
    ...u,
    role: "slider",
    "aria-label": r,
    "aria-valuenow": h.x,
    "aria-valuetext": an("rgba", o),
    tabIndex: s ? 0 : -1,
    onKeyDown: x,
    children: [
      /* @__PURE__ */ i.jsx("div", { ...p("saturationOverlay", { style: { backgroundColor: `hsl(${o.h}, 100%, 50%)` } }) }),
      /* @__PURE__ */ i.jsx("div", { ...p("saturationOverlay", { style: { backgroundImage: "linear-gradient(90deg, #fff, transparent)" } }) }),
      /* @__PURE__ */ i.jsx("div", { ...p("saturationOverlay", { style: { backgroundImage: "linear-gradient(0deg, #000, transparent)" } }) }),
      /* @__PURE__ */ i.jsx(Id, {
        position: h,
        ...p("thumb", { style: { backgroundColor: c } })
      })
    ]
  });
}
Pm.displayName = "@mantine/core/Saturation";
function Mm({ className: e, datatype: t, setValue: n, onChangeEnd: o, size: r, focusable: s, data: a, swatchesPerRow: c, value: l, ...d }) {
  const u = m.use(qi), p = a.map((h, v) => /* @__PURE__ */ m.createElement(Qo, {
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
  }, l === h && /* @__PURE__ */ i.jsx(Lp, {
    size: "35%",
    color: tw(h) < 0.5 ? "white" : "black"
  })));
  return /* @__PURE__ */ i.jsx(ae, {
    ...u.getStyles("swatches"),
    ...d,
    children: p
  });
}
Mm.displayName = "@mantine/core/Swatches";
const dj = {
  swatchesPerRow: 7,
  withPicker: !0,
  focusable: !0,
  size: "md",
  __staticSelector: "ColorPicker"
}, Tm = We((e, { size: t, swatchesPerRow: n }) => ({ wrapper: {
  "--cp-preview-size": Qe(t, "cp-preview-size"),
  "--cp-width": Qe(t, "cp-width"),
  "--cp-body-spacing": zt(t),
  "--cp-swatch-size": `${100 / n}%`,
  "--cp-thumb-size": Qe(t, "cp-thumb-size"),
  "--cp-saturation-height": Qe(t, "cp-saturation-height")
} })), Wi = ye((e) => {
  const t = ie("ColorPicker", dj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, format: l = "hex", value: d, defaultValue: u, onChange: p, onChangeEnd: h, withPicker: v, size: g, saturationLabel: y, hueLabel: w, alphaLabel: x, focusable: C, swatches: j, swatchesPerRow: k, fullWidth: N, onColorSwatchClick: L, __staticSelector: O, mod: M, attributes: $, name: T, hiddenInputProps: B, ...F } = t, _ = Fe({
    name: O,
    props: t,
    classes: Ui,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: $,
    rootSelector: "wrapper",
    vars: c,
    varsResolver: Tm
  }), D = m.useRef(l || "hex"), V = m.useRef(""), R = m.useRef(-1), E = m.useRef(!1), I = l === "hexa" || l === "rgba" || l === "hsla", [P, z, H] = bt({
    value: d,
    defaultValue: u,
    finalValue: "#FFFFFF",
    onChange: p
  }), [A, q] = m.useState(Ao(P)), X = () => {
    window.clearTimeout(R.current), E.current = !0;
  }, ne = () => {
    window.clearTimeout(R.current), R.current = window.setTimeout(() => {
      E.current = !1;
    }, 200);
  }, se = (ue) => {
    q((fe) => {
      const Ee = {
        ...fe,
        ...ue
      };
      return V.current = an(D.current, Ee), Ee;
    }), z(V.current);
  };
  return Pr(() => {
    typeof d == "string" && fs(d) && !E.current && q(Ao(d));
  }, [d]), Pr(() => {
    D.current = l || "hex", z(an(D.current, A));
  }, [l]), /* @__PURE__ */ i.jsx(qi, {
    value: {
      getStyles: _,
      unstyled: a
    },
    children: /* @__PURE__ */ i.jsxs(ae, {
      ..._("wrapper"),
      size: g,
      mod: [{ "full-width": N }, M],
      ...F,
      children: [
        T && /* @__PURE__ */ i.jsx("input", {
          type: "hidden",
          name: T,
          value: P,
          ...B
        }),
        v && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [/* @__PURE__ */ i.jsx(Pm, {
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
            children: [/* @__PURE__ */ i.jsx(Ld, {
              value: A.h,
              onChange: (ue) => se({ h: ue }),
              onChangeEnd: (ue) => h?.(an(D.current, {
                ...A,
                h: ue
              })),
              size: g,
              focusable: C,
              "aria-label": w,
              onScrubStart: X,
              onScrubEnd: ne
            }), I && /* @__PURE__ */ i.jsx(Ad, {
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
              "aria-label": x,
              onScrubStart: X,
              onScrubEnd: ne
            })]
          }), I && /* @__PURE__ */ i.jsx(Qo, {
            color: P,
            radius: "sm",
            size: "var(--cp-preview-size)",
            ..._("preview")
          })]
        })] }),
        Array.isArray(j) && /* @__PURE__ */ i.jsx(Mm, {
          data: j,
          swatchesPerRow: k,
          focusable: C,
          setValue: z,
          value: P,
          onChangeEnd: (ue) => {
            const fe = an(l, Ao(ue));
            L?.(fe), h?.(fe), H || q(Ao(ue));
          }
        })
      ]
    })
  });
});
Wi.classes = Ui;
Wi.varsResolver = Tm;
Wi.displayName = "@mantine/core/ColorPicker";
function uj({ style: e, ...t }) {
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
var af = {
  eyeDropperIcon: "m_b077c2bc",
  eyeDropperButton: "m_66a028b5",
  colorPreview: "m_c5ccdcab",
  dropdown: "m_5ece2cd7"
};
const cf = {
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
}, Rm = We((e, { size: t }) => ({
  eyeDropperIcon: { "--ci-eye-dropper-icon-size": Qe(t, "ci-eye-dropper-icon-size") },
  eyeDropperButton: { "--ci-button-size": Qe(t, "ci-button-size") },
  colorPreview: { "--ci-preview-size": Qe(t, "ci-preview-size") }
})), Zs = ye((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "ColorInput"
  ], cf, e), { classNames: n, styles: o, unstyled: r, disallowInput: s, fixOnBlur: a, popoverProps: c, withPreview: l, withEyeDropper: d, eyeDropperIcon: u, closeOnColorSwatchClick: p, eyeDropperButtonProps: h, value: v, defaultValue: g, onChange: y, onChangeEnd: w, onClick: x, onFocus: C, onBlur: j, inputProps: k, format: N = "hex", wrapperProps: L, readOnly: O, withPicker: M, swatches: $, disabled: T, leftSection: B, rightSection: F, swatchesPerRow: _, fullWidth: D, ...V } = ow("ColorInput", cf, e), R = Fe({
    name: "ColorInput",
    props: t,
    classes: af,
    classNames: n,
    styles: o,
    unstyled: r,
    rootSelector: "wrapper",
    vars: t.vars,
    varsResolver: Rm
  }), { resolvedClassNames: E, resolvedStyles: I } = Di({
    classNames: n,
    styles: o,
    props: t
  }), [P, z] = m.useState(!1), [H, A] = m.useState(""), [q, X] = bt({
    value: v,
    defaultValue: g,
    finalValue: "",
    onChange: y
  }), { supported: ne, open: se } = vw(), ue = /* @__PURE__ */ i.jsx(pn, {
    ...h,
    ...R("eyeDropperButton", {
      className: h?.className,
      style: h?.style
    }),
    variant: "subtle",
    color: "gray",
    unstyled: r,
    onClick: () => se().then((G) => {
      if (G?.sRGBHex) {
        const ce = an(N, Ao(G.sRGBHex));
        X(ce), w?.(ce);
      }
    }).catch(() => {
    }),
    children: u || /* @__PURE__ */ i.jsx(uj, { ...R("eyeDropperIcon") })
  }), fe = (G) => {
    C?.(G), z(!0);
  }, Ee = (G) => {
    a && X(H), j?.(G), z(!1);
  }, te = (G) => {
    x?.(G), z(!0);
  };
  return m.useEffect(() => {
    (fs(q) || q.trim() === "") && A(q);
  }, [q]), Pr(() => {
    fs(q) && X(an(N, Ao(q)));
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
      disabled: O || M === !1 && (!Array.isArray($) || $.length === 0),
      children: [/* @__PURE__ */ i.jsx(_t.Target, { children: /* @__PURE__ */ i.jsx(Qt, {
        autoComplete: "off",
        ...V,
        ...k,
        classNames: E,
        styles: I,
        disabled: T,
        __staticSelector: "ColorInput",
        onFocus: fe,
        onBlur: Ee,
        onClick: te,
        spellCheck: !1,
        value: q,
        onChange: (G) => {
          const ce = G.currentTarget.value;
          X(ce), fs(ce) && w?.(an(N, Ao(ce)));
        },
        leftSection: B || (l ? /* @__PURE__ */ i.jsx(Qo, {
          color: fs(q) ? q : "#fff",
          size: "var(--ci-preview-size)",
          ...R("colorPreview")
        }) : null),
        readOnly: s || O,
        pointer: s,
        unstyled: r,
        rightSection: F || (d && !T && !O && ne ? ue : null)
      }) }), /* @__PURE__ */ i.jsx(_t.Dropdown, {
        onMouseDown: (G) => G.preventDefault(),
        className: af.dropdown,
        children: /* @__PURE__ */ i.jsx(Wi, {
          __staticSelector: "ColorInput",
          value: q,
          onChange: X,
          onChangeEnd: w,
          format: N,
          swatches: $,
          swatchesPerRow: _,
          withPicker: M,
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
Zs.classes = Wt.classes;
Zs.varsResolver = Rm;
Zs.displayName = "@mantine/core/ColorInput";
var Im = {
  root: "m_3eebeb36",
  label: "m_9e365f20"
};
const fj = { orientation: "horizontal" }, Am = We((e, { color: t, variant: n, size: o }) => ({ root: {
  "--divider-color": t ? mt(t, e) : void 0,
  "--divider-border-style": n,
  "--divider-size": Qe(o, "divider-size")
} })), Ki = ye((e) => {
  const t = ie("Divider", fj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, color: l, orientation: d, label: u, labelPosition: p, mod: h, attributes: v, ...g } = t, y = Fe({
    name: "Divider",
    classes: Im,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: v,
    vars: c,
    varsResolver: Am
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
Ki.classes = Im;
Ki.varsResolver = Am;
Ki.displayName = "@mantine/core/Divider";
const Lm = ko((e) => {
  const { onChange: t, children: n, multiple: o, accept: r, name: s, form: a, resetRef: c, disabled: l, capture: d, inputProps: u, ref: p, ...h } = ie("FileButton", null, e), v = m.useRef(null), g = () => {
    !l && v.current?.click();
  }, y = (x) => {
    if (x.currentTarget.files === null) return t(o ? [] : null);
    t(o ? Array.from(x.currentTarget.files) : x.currentTarget.files[0] || null);
  };
  return $p(c, () => {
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
Lm.displayName = "@mantine/core/FileButton";
const pj = ({ value: e }) => /* @__PURE__ */ i.jsx("div", {
  style: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },
  children: Array.isArray(e) ? e.map((t) => t.name).join(", ") : e?.name
}), hj = {
  valueComponent: pj,
  size: "sm"
}, Gi = ko((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "FileInput"
  ], hj, e), { unstyled: n, vars: o, onChange: r, value: s, defaultValue: a, multiple: c, accept: l, name: d, form: u, valueComponent: p, clearable: h, clearSectionMode: v, clearButtonProps: g, readOnly: y, capture: w, fileInputProps: x, rightSection: C, size: j, placeholder: k, component: N, resetRef: L, classNames: O, styles: M, attributes: $, ...T } = t, B = m.useRef(null), { resolvedClassNames: F, resolvedStyles: _ } = Di({
    classNames: O,
    styles: M,
    props: t
  }), [D, V] = bt({
    value: s,
    defaultValue: a,
    onChange: r,
    finalValue: c ? [] : null
  }), R = Array.isArray(D) ? D.length !== 0 : D !== null, E = /* @__PURE__ */ i.jsx(Li, {
    ...g,
    variant: "subtle",
    onClick: () => V(c ? [] : null),
    size: j,
    unstyled: n
  }), I = h && R && !y;
  return m.useEffect(() => {
    (Array.isArray(D) && D.length === 0 || D === null) && B.current?.();
  }, [D]), /* @__PURE__ */ i.jsx(Lm, {
    onChange: V,
    multiple: c,
    accept: l,
    name: d,
    form: u,
    resetRef: rt(B, L),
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
      ...T,
      __staticSelector: "FileInput",
      multiline: !0,
      type: "button",
      pointer: !0,
      __stylesApiProps: t,
      unstyled: n,
      size: j,
      classNames: O,
      styles: M,
      attributes: $,
      children: R ? /* @__PURE__ */ i.jsx(p, { value: D }) : /* @__PURE__ */ i.jsx(Qt.Placeholder, {
        __staticSelector: "FileInput",
        classNames: F,
        styles: _,
        attributes: $,
        children: k
      })
    })
  });
});
Gi.classes = Wt.classes;
Gi.displayName = "@mantine/core/FileInput";
const mj = [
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
], lf = {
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
function df(e) {
  Object.keys(lf).forEach((t) => {
    e.style.setProperty(t, lf[t], "important");
  });
}
function gj(e) {
  const t = window.getComputedStyle(e);
  if (t === null) return null;
  const n = {};
  for (const o of mj) n[o] = t[o];
  return n.boxSizing === "" ? null : {
    sizingStyle: n,
    paddingSize: parseFloat(n.paddingBottom) + parseFloat(n.paddingTop),
    borderSize: parseFloat(n.borderBottomWidth) + parseFloat(n.borderTopWidth)
  };
}
let it = null;
function vj(e, t, n = 1, o = 1 / 0) {
  it || (it = document.createElement("textarea"), it.setAttribute("tabindex", "-1"), it.setAttribute("aria-hidden", "true"), it.setAttribute("aria-label", "autosize measurement"), df(it)), it.parentNode === null && document.body.appendChild(it);
  const { paddingSize: r, borderSize: s, sizingStyle: a } = e, { boxSizing: c } = a;
  Object.keys(a).forEach((h) => {
    it.style[h] = a[h];
  }), df(it), it.value = t;
  let l = c === "border-box" ? it.scrollHeight + s : it.scrollHeight - r;
  it.value = t, l = c === "border-box" ? it.scrollHeight + s : it.scrollHeight - r, it.value = "x";
  const d = it.scrollHeight - r;
  let u = d * n;
  c === "border-box" && (u = u + r + s), l = Math.max(u, l);
  let p = d * o;
  return c === "border-box" && (p = p + r + s), l = Math.min(p, l), [l, d];
}
function bj({ maxRows: e, minRows: t, onChange: n, ref: o, ...r }) {
  const s = r.value !== void 0, a = m.useRef(null), c = rt(a, o), l = m.useRef(0), d = m.useRef(0), u = () => {
    const v = a.current;
    if (!v) return;
    const g = gj(v);
    if (!g) return;
    const [y] = vj(g, v.value || v.placeholder || "x", t, e);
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
const qo = ye((e) => {
  const { autosize: t, maxRows: n, minRows: o, __staticSelector: r, resize: s, bottomSection: a, bottomSectionProps: c, ...l } = ie([
    "Input",
    "InputWrapper",
    "Textarea"
  ], null, e), d = t && vh() !== "test", u = d ? {
    maxRows: n,
    minRows: o
  } : {};
  return /* @__PURE__ */ i.jsx(Wt, {
    component: d ? bj : "textarea",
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
qo.classes = Wt.classes;
qo.displayName = "@mantine/core/Textarea";
const [yj, Xr] = Qn("Modal component was not found in tree");
var to = {
  root: "m_9df02822",
  content: "m_54c44539",
  inner: "m_1f958f16",
  header: "m_d0e2b9cd"
};
const Yi = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalBody", null, e), c = Xr();
  return /* @__PURE__ */ i.jsx(Vh, {
    ...c.getStyles("body", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Yi.classes = to;
Yi.displayName = "@mantine/core/ModalBody";
const Xi = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalCloseButton", null, e), c = Xr();
  return /* @__PURE__ */ i.jsx(Hh, {
    ...c.getStyles("close", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Xi.classes = to;
Xi.displayName = "@mantine/core/ModalCloseButton";
const Ji = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, __hidden: c, ...l } = ie("ModalContent", null, e), d = Xr(), u = d.scrollAreaComponent || N0;
  return /* @__PURE__ */ i.jsx(qh, {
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
Ji.classes = to;
Ji.displayName = "@mantine/core/ModalContent";
const Zi = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalHeader", null, e), c = Xr();
  return /* @__PURE__ */ i.jsx(Uh, {
    ...c.getStyles("header", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Zi.classes = to;
Zi.displayName = "@mantine/core/ModalHeader";
const Qi = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalOverlay", null, e), c = Xr();
  return /* @__PURE__ */ i.jsx(Wh, {
    ...c.getStyles("overlay", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Qi.classes = to;
Qi.displayName = "@mantine/core/ModalOverlay";
const xj = {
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
}, $m = We((e, { radius: t, size: n, yOffset: o, xOffset: r }) => ({ root: {
  "--modal-radius": t === void 0 ? void 0 : Rt(t),
  "--modal-size": Qe(n, "modal-size"),
  "--modal-y-offset": Ze(o),
  "--modal-x-offset": Ze(r)
} })), Qs = ye((e) => {
  const t = ie("ModalRoot", xj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, yOffset: l, scrollAreaComponent: d, radius: u, fullScreen: p, centered: h, xOffset: v, __staticSelector: g, attributes: y, ...w } = t, x = Fe({
    name: g,
    classes: to,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: c,
    varsResolver: $m
  });
  return /* @__PURE__ */ i.jsx(yj, {
    value: {
      yOffset: l,
      scrollAreaComponent: d,
      getStyles: x,
      fullScreen: p
    },
    children: /* @__PURE__ */ i.jsx(Bh, {
      ...x("root"),
      "data-full-screen": p || void 0,
      "data-centered": h || void 0,
      "data-offset-scrollbars": d === Pn.Autosize || void 0,
      unstyled: a,
      ...w
    })
  });
});
Qs.classes = to;
Qs.varsResolver = $m;
Qs.displayName = "@mantine/core/ModalRoot";
const Dm = m.createContext(null);
function Om({ children: e }) {
  const [t, n] = m.useState([]), [o, r] = m.useState(Yo("modal")), [s] = m.useState(() => /* @__PURE__ */ new WeakSet());
  return /* @__PURE__ */ i.jsx(Dm, {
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
Om.displayName = "@mantine/core/ModalStack";
const ec = ye((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalTitle", null, e), c = Xr();
  return /* @__PURE__ */ i.jsx(Kh, {
    ...c.getStyles("title", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
ec.classes = to;
ec.displayName = "@mantine/core/ModalTitle";
const wj = {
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
  const { title: t, withOverlay: n, overlayProps: o, withCloseButton: r, closeButtonProps: s, children: a, radius: c, opened: l, stackId: d, zIndex: u, ...p } = ie("Modal", wj, e), h = m.use(Dm), v = !!t || r, g = h && d ? {
    closeOnEscape: h.currentId === d,
    trapFocus: h.currentId === d,
    zIndex: h.getZIndex(d),
    __handledEscapeEvents: h.handledEscapeEvents
  } : {}, y = n === !1 ? !1 : d && h ? h.currentId === d : l;
  return m.useEffect(() => {
    h && d && (l ? h.addModal(d, u || Yo("modal")) : h.removeModal(d));
  }, [
    l,
    d,
    u
  ]), /* @__PURE__ */ i.jsxs(Qs, {
    radius: c,
    opened: l,
    zIndex: h && d ? h.getZIndex(d) : u,
    ...p,
    ...g,
    children: [n && /* @__PURE__ */ i.jsx(Qi, {
      visible: y,
      transitionProps: h && d ? { duration: 0 } : void 0,
      ...o
    }), /* @__PURE__ */ i.jsxs(Ji, {
      radius: c,
      __hidden: h && d && l ? d !== h.currentId : !1,
      children: [v && /* @__PURE__ */ i.jsxs(Zi, { children: [t && /* @__PURE__ */ i.jsx(ec, { children: t }), r && /* @__PURE__ */ i.jsx(Xi, { ...s })] }), /* @__PURE__ */ i.jsx(Yi, { children: a })]
    })]
  });
});
pt.classes = to;
pt.displayName = "@mantine/core/Modal";
pt.Root = Qs;
pt.Overlay = Qi;
pt.Content = Ji;
pt.Body = Yi;
pt.Header = Zi;
pt.Title = ec;
pt.CloseButton = Xi;
pt.Stack = Om;
function jj(e, t) {
  const n = t.trim().toLowerCase();
  if (n === "") return;
  const o = Object.values(e).filter((r) => !r.disabled && r.label.trim().toLowerCase() === n);
  return o.length === 1 ? o[0] : void 0;
}
function Sj(e) {
  return "group" in e;
}
function $d({ data: e }) {
  if (Sj(e)) {
    const r = e.items.map((s) => /* @__PURE__ */ i.jsx($d, { data: s }, s.value));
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
$d.displayName = "@mantine/core/NativeSelectOption";
const kj = {
  size: "sm",
  rightSectionPointerEvents: "none"
}, xo = ye((e) => {
  const { data: t, children: n, size: o, error: r, rightSection: s, unstyled: a, ...c } = ie([
    "Input",
    "InputWrapper",
    "NativeSelect"
  ], kj, e), l = nm(t).map((d, u) => /* @__PURE__ */ i.jsx($d, { data: d }, u));
  return /* @__PURE__ */ i.jsx(Wt, {
    component: "select",
    ...c,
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
    children: n || l
  });
});
xo.classes = Wt.classes;
xo.displayName = "@mantine/core/NativeSelect";
function zm(e, t) {
  var n = {};
  for (var o in e)
    Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
var Tr;
(function(e) {
  e.event = "event", e.props = "prop";
})(Tr || (Tr = {}));
function ao() {
}
function Cj(e) {
  var t, n = void 0;
  return function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t && o.length === t.length && o.every(function(s, a) {
      return s === t[a];
    }) || (t = o, n = e.apply(void 0, o)), n;
  };
}
function Es(e) {
  return !!(e || "").match(/\d/);
}
function lo(e) {
  return e == null;
}
function Ej(e) {
  return typeof e == "number" && isNaN(e);
}
function Fm(e) {
  return lo(e) || Ej(e) || typeof e == "number" && !isFinite(e);
}
function _m(e) {
  return e.replace(/[-[\]/{}()*+?.\\^$|]/g, "\\$&");
}
function Nj(e) {
  switch (e) {
    case "lakh":
      return /(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g;
    case "wan":
      return /(\d)(?=(\d{4})+(?!\d))/g;
    default:
      return /(\d)(?=(\d{3})+(?!\d))/g;
  }
}
function Pj(e, t, n) {
  var o = Nj(n), r = e.search(/[1-9]/);
  return r = r === -1 ? e.length : r, e.substring(0, r) + e.substring(r, e.length).replace(o, "$1" + t);
}
function uf(e) {
  var t = m.useRef(e);
  t.current = e;
  var n = m.useRef(function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t.current.apply(t, o);
  });
  return n.current;
}
function Dd(e, t) {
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
function Mj(e) {
  if (!e)
    return e;
  var t = e[0] === "-";
  t && (e = e.substring(1, e.length));
  var n = e.split("."), o = n[0].replace(/^0+/, "") || "0", r = n[1] || "";
  return (t ? "-" : "") + o + (r ? "." + r : "");
}
function Bm(e, t, n) {
  for (var o = "", r = n ? "0" : "", s = 0; s <= t - 1; s++)
    o += e[s] || r;
  return o;
}
function ff(e, t) {
  return Array(t + 1).join(e);
}
function Vm(e) {
  var t = e + "", n = t[0] === "-" ? "-" : "";
  n && (t = t.substring(1));
  var o = t.split(/[eE]/g), r = o[0], s = o[1];
  if (s = Number(s), !s)
    return n + r;
  r = r.replace(".", "");
  var a = 1 + s, c = r.length;
  return a < 0 ? r = "0." + ff("0", Math.abs(a)) + r : a >= c ? r = r + ff("0", a - c) : r = (r.substring(0, a) || "0") + "." + r.substring(a), n + r;
}
function pf(e, t, n) {
  if (["", "-"].indexOf(e) !== -1)
    return e;
  var o = (e.indexOf(".") !== -1 || n) && t, r = Dd(e), s = r.beforeDecimal, a = r.afterDecimal, c = r.hasNegation, l = parseFloat("0." + (a || "0")), d = a.length <= t ? "0." + a : l.toFixed(t), u = d.split("."), p = s;
  s && Number(u[0]) && (p = s.split("").reverse().reduce(function(y, w, x) {
    return y.length > x ? (Number(y[0]) + Number(w)).toString() + y.substring(1, y.length) : w + y;
  }, u[0]));
  var h = Bm(u[1] || "", t, n), v = c ? "-" : "", g = o ? "." : "";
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
var Hm = Cj(function(e, t) {
  for (var n = 0, o = 0, r = e.length, s = t.length; e[n] === t[n] && n < r; )
    n++;
  for (; e[r - 1 - o] === t[s - 1 - o] && s - o > n && r - o > n; )
    o++;
  return {
    from: { start: n, end: r - o },
    to: { start: n, end: s - o }
  };
}), Tj = function(e, t) {
  var n = Math.min(e.selectionStart, t);
  return {
    from: { start: n, end: e.selectionEnd },
    to: { start: n, end: t }
  };
};
function Rj(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function Ac(e) {
  return Math.max(e.selectionStart, e.selectionEnd);
}
function Ij() {
  return typeof navigator < "u" && !(navigator.platform && /iPhone|iPod/.test(navigator.platform));
}
function Aj(e) {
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
function Lj(e) {
  var t = e.currentValue, n = e.formattedValue, o = e.currentValueIndex, r = e.formattedValueIndex;
  return t[o] === n[r];
}
function $j(e, t, n, o, r, s, a) {
  a === void 0 && (a = Lj);
  var c = r.findIndex(function(k) {
    return k;
  }), l = e.slice(0, c);
  !t && !n.startsWith(l) && (t = l, n = l + n, o = o + l.length);
  for (var d = n.length, u = e.length, p = {}, h = new Array(d), v = 0; v < d; v++) {
    h[v] = -1;
    for (var g = 0, y = u; g < y; g++) {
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
  var C = x === d || h[x] === -1 ? u : h[x];
  for (x = o - 1; x > 0 && h[x] === -1; )
    x--;
  var j = x === -1 || h[x] === -1 ? 0 : h[x] + 1;
  return j > C ? C : o - j < C - o ? j : C;
}
function hf(e, t, n, o) {
  var r = e.length;
  if (t = Rj(t, 0, r), o === "left") {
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
function Dj(e) {
  for (var t = Array.from({ length: e.length + 1 }).map(function() {
    return !0;
  }), n = 0, o = t.length; n < o; n++)
    t[n] = !!(Es(e[n]) || Es(e[n - 1]));
  return t;
}
function qm(e, t, n, o, r, s) {
  s === void 0 && (s = ao);
  var a = uf(function(g, y) {
    var w, x;
    return Fm(g) ? (x = "", w = "") : typeof g == "number" || y ? (x = typeof g == "number" ? Vm(g) : g, w = o(x)) : (x = r(g, void 0), w = o(x)), { formattedValue: w, numAsString: x };
  }), c = m.useState(function() {
    return a(lo(e) ? t : e, n);
  }), l = c[0], d = c[1], u = uf(function(g, y) {
    g.formattedValue !== l.formattedValue && d({
      formattedValue: g.formattedValue,
      numAsString: g.value
    }), s(g, y);
  }), p = e, h = n;
  lo(e) && (p = l.numAsString, h = !0);
  var v = a(p, h);
  return m.useMemo(function() {
    d(v);
  }, [v.formattedValue]), m.useEffect(function() {
    if (!lo(t) && lo(e) && l.formattedValue !== "") {
      var g = parseFloat(l.numAsString);
      u({
        formattedValue: l.formattedValue,
        value: l.numAsString,
        floatValue: isNaN(g) ? void 0 : g
      }, { event: void 0, source: Tr.props });
    }
  }, []), [l, u];
}
function Oj(e) {
  return e.replace(/[^0-9]/g, "");
}
function zj(e) {
  return e;
}
function Fj(e) {
  var t = e.type;
  t === void 0 && (t = "text");
  var n = e.displayType;
  n === void 0 && (n = "input");
  var o = e.customInput, r = e.renderText, s = e.getInputRef, a = e.format;
  a === void 0 && (a = zj);
  var c = e.removeFormatting;
  c === void 0 && (c = Oj);
  var l = e.defaultValue, d = e.valueIsNumericString, u = e.onValueChange, p = e.isAllowed, h = e.onChange;
  h === void 0 && (h = ao);
  var v = e.onKeyDown;
  v === void 0 && (v = ao);
  var g = e.onMouseUp;
  g === void 0 && (g = ao);
  var y = e.onFocus;
  y === void 0 && (y = ao);
  var w = e.onBlur;
  w === void 0 && (w = ao);
  var x = e.value, C = e.getCaretBoundary;
  C === void 0 && (C = Dj);
  var j = e.isValidInputCharacter;
  j === void 0 && (j = Es);
  var k = e.isCharacterSame, N = zm(e, ["type", "displayType", "customInput", "renderText", "getInputRef", "format", "removeFormatting", "defaultValue", "valueIsNumericString", "onValueChange", "isAllowed", "onChange", "onKeyDown", "onMouseUp", "onFocus", "onBlur", "value", "getCaretBoundary", "isValidInputCharacter", "isCharacterSame"]), L = qm(x, l, !!d, a, c, u), O = L[0], M = O.formattedValue, $ = O.numAsString, T = L[1], B = m.useRef(), F = m.useRef({ formattedValue: M, numAsString: $ }), _ = function(U, Y) {
    F.current = { formattedValue: U.formattedValue, numAsString: U.value }, T(U, Y);
  }, D = m.useState(!1), V = D[0], R = D[1], E = m.useRef(null), I = m.useRef({
    setCaretTimeout: null,
    focusTimeout: null
  });
  m.useEffect(function() {
    return R(!0), function() {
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
    return hf(U, Y, C(U), oe);
  }, q = function(U, Y, oe) {
    var Pe = C(Y), De = $j(Y, M, U, oe, Pe, j, k);
    return De = hf(Y, De, Pe), De;
  }, X = function(U) {
    var Y = U.formattedValue;
    Y === void 0 && (Y = "");
    var oe = U.input, Pe = U.source, De = U.event, we = U.numAsString, ke;
    if (oe) {
      var st = U.inputValue || oe.value, Ve = Ac(oe);
      oe.value = Y, ke = q(st, Y, Ve), ke !== void 0 && H(oe, ke, Y);
    }
    Y !== M && _(z(Y, we), { event: De, source: Pe });
  };
  m.useEffect(function() {
    var U = F.current, Y = U.formattedValue, oe = U.numAsString;
    (M !== Y || $ !== oe) && _(z(M, $), {
      event: void 0,
      source: Tr.props
    });
  }, [M, $]);
  var ne = E.current ? Ac(E.current) : void 0, se = typeof window < "u" ? m.useLayoutEffect : m.useEffect;
  se(function() {
    var U = E.current;
    if (M !== F.current.formattedValue && U) {
      var Y = q(F.current.formattedValue, M, ne);
      U.value = M, H(U, Y, M);
    }
  }, [M]);
  var ue = function(U, Y, oe) {
    var Pe = Y.target, De = B.current ? Tj(B.current, Pe.selectionEnd) : Hm(M, U), we = Object.assign(Object.assign({}, De), { lastValue: M }), ke = c(U, we), st = P(ke);
    if (ke = c(st, void 0), p && !p(z(st, ke))) {
      var Ve = Y.target, Se = Ac(Ve), jt = q(U, M, Se);
      return Ve.value = M, H(Ve, jt, M), !1;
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
  }, Ee = function(U) {
    var Y = U.target, oe = Y.value, Pe = ue(oe, U, Tr.event);
    Pe && h(U), B.current = void 0;
  }, te = function(U) {
    var Y = U.target, oe = U.key, Pe = Y.selectionStart, De = Y.selectionEnd, we = Y.value;
    we === void 0 && (we = "");
    var ke;
    oe === "ArrowLeft" || oe === "Backspace" ? ke = Math.max(Pe - 1, 0) : oe === "ArrowRight" ? ke = Math.min(Pe + 1, we.length) : oe === "Delete" && (ke = Pe);
    var st = 0;
    oe === "Delete" && Pe === De && (st = 1);
    var Ve = oe === "ArrowLeft" || oe === "ArrowRight";
    if (ke === void 0 || Pe !== De && !Ve) {
      v(U), fe(Y, st);
      return;
    }
    var Se = ke;
    if (Ve) {
      var jt = oe === "ArrowLeft" ? "left" : "right";
      Se = A(we, ke, jt), Se !== ke && U.preventDefault();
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
    E.current = null, clearTimeout(I.current.focusTimeout), clearTimeout(I.current.setCaretTimeout), w(U);
  }, ve = V && Ij() ? "numeric" : void 0, ee = Object.assign({ inputMode: ve }, N, {
    type: t,
    value: M,
    onChange: Ee,
    onKeyDown: te,
    onMouseUp: G,
    onFocus: ce,
    onBlur: he
  });
  if (n === "text")
    return r ? pr.createElement(pr.Fragment, null, r(M, N) || null) : pr.createElement("span", Object.assign({}, N, { ref: s }), M);
  if (o) {
    var K = o;
    return pr.createElement(K, Object.assign({}, ee, { ref: s }));
  }
  return pr.createElement("input", Object.assign({}, ee, { ref: s }));
}
function mf(e, t) {
  var n = t.decimalScale, o = t.fixedDecimalScale, r = t.prefix;
  r === void 0 && (r = "");
  var s = t.suffix;
  s === void 0 && (s = "");
  var a = t.allowNegative, c = t.thousandsGroupStyle;
  if (c === void 0 && (c = "thousand"), e === "" || e === "-")
    return e;
  var l = tc(t), d = l.thousandSeparator, u = l.decimalSeparator, p = n !== 0 && e.indexOf(".") !== -1 || n && o, h = Dd(e, a), v = h.beforeDecimal, g = h.afterDecimal, y = h.addNegation;
  return n !== void 0 && (g = Bm(g, n, !!o)), d && (v = Pj(v, d, c)), r && (v = r + v), s && (g = g + s), y && (v = "-" + v), e = v + (p && u || "") + g, e;
}
function tc(e) {
  var t = e.decimalSeparator;
  t === void 0 && (t = ".");
  var n = e.thousandSeparator, o = e.allowedDecimalSeparators;
  return n === !0 && (n = ","), o || (o = [t, "."]), {
    decimalSeparator: t,
    thousandSeparator: n,
    allowedDecimalSeparators: o
  };
}
function _j(e, t) {
  e === void 0 && (e = "");
  var n = new RegExp("(-)"), o = new RegExp("(-)(.)*(-)"), r = n.test(e), s = o.test(e);
  return e = e.replace(/-/g, ""), r && !s && t && (e = "-" + e), e;
}
function Bj(e, t) {
  return new RegExp("(^-)|[0-9]|" + _m(e), "g");
}
function Vj(e, t, n) {
  return e === "" ? !0 : !t?.match(/\d/) && !n?.match(/\d/) && typeof e == "string" && !isNaN(Number(e));
}
function Hj(e, t, n) {
  var o;
  t === void 0 && (t = Aj(e));
  var r = n.allowNegative, s = n.prefix;
  s === void 0 && (s = "");
  var a = n.suffix;
  a === void 0 && (a = "");
  var c = n.decimalScale, l = t.from, d = t.to, u = d.start, p = d.end, h = tc(n), v = h.allowedDecimalSeparators, g = h.decimalSeparator, y = e[p] === g;
  if (Es(e) && (e === s || e === a) && t.lastValue === "")
    return e;
  if (p - u === 1 && v.indexOf(e[u]) !== -1) {
    var w = c === 0 ? "" : g;
    e = e.substring(0, u) + w + e.substring(u + 1, e.length);
  }
  var x = function(E, I, P) {
    var z = !1, H = !1;
    s.startsWith("-") ? z = !1 : E.startsWith("--") ? (z = !1, H = !0) : a.startsWith("-") && E.length === a.length ? z = !1 : E[0] === "-" && (z = !0);
    var A = z ? 1 : 0;
    return H && (A = 2), A && (E = E.substring(A), I -= A, P -= A), { value: E, start: I, end: P, hasNegation: z };
  }, C = x(e, u, p), j = C.hasNegation;
  o = C, e = o.value, u = o.start, p = o.end;
  var k = x(t.lastValue, l.start, l.end), N = k.start, L = k.end, O = k.value, M = e.substring(u, p);
  e.length && O.length && (N > O.length - a.length || L < s.length) && !(M && a.startsWith(M)) && (e = O);
  var $ = 0;
  e.startsWith(s) ? $ += s.length : u < s.length && ($ = u), e = e.substring($), p -= $;
  var T = e.length, B = e.length - a.length;
  e.endsWith(a) ? T = B : (p > B || p > e.length - a.length) && (T = p), e = e.substring(0, T), e = _j(j ? "-" + e : e, r), e = (e.match(Bj(g)) || []).join("");
  var F = e.indexOf(g);
  e = e.replace(new RegExp(_m(g), "g"), function(E, I) {
    return I === F ? "." : "";
  });
  var _ = Dd(e, r), D = _.beforeDecimal, V = _.afterDecimal, R = _.addNegation;
  return d.end - d.start < l.end - l.start && D === "" && y && !parseFloat(V) && (e = R ? "-" : ""), e;
}
function qj(e, t) {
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
function Uj(e) {
  var t = tc(e), n = t.thousandSeparator, o = t.decimalSeparator, r = e.prefix;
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
function Wj(e) {
  e = Uj(e), e.decimalSeparator, e.allowedDecimalSeparators, e.thousandsGroupStyle;
  var t = e.suffix, n = e.allowNegative, o = e.allowLeadingZeros, r = e.onKeyDown;
  r === void 0 && (r = ao);
  var s = e.onBlur;
  s === void 0 && (s = ao);
  var a = e.thousandSeparator, c = e.decimalScale, l = e.fixedDecimalScale, d = e.prefix;
  d === void 0 && (d = "");
  var u = e.defaultValue, p = e.value, h = e.valueIsNumericString, v = e.onValueChange, g = zm(e, ["decimalSeparator", "allowedDecimalSeparators", "thousandsGroupStyle", "suffix", "allowNegative", "allowLeadingZeros", "onKeyDown", "onBlur", "thousandSeparator", "decimalScale", "fixedDecimalScale", "prefix", "defaultValue", "value", "valueIsNumericString", "onValueChange"]), y = tc(e), w = y.decimalSeparator, x = y.allowedDecimalSeparators, C = function(R) {
    return mf(R, e);
  }, j = function(R, E) {
    return Hj(R, E, e);
  }, k = lo(p) ? u : p, N = h ?? Vj(k, d, t);
  lo(p) ? lo(u) || (N = N || typeof u == "number") : N = N || typeof p == "number";
  var L = function(R) {
    return Fm(R) ? R : (typeof R == "number" && (R = Vm(R)), N && typeof c == "number" ? pf(R, c, !!l) : R);
  }, O = qm(L(p), L(u), !!N, C, j, v), M = O[0], $ = M.numAsString, T = M.formattedValue, B = O[1], F = function(R) {
    var E = R.target, I = R.key, P = E.selectionStart, z = E.selectionEnd, H = E.value;
    if (H === void 0 && (H = ""), (I === "Backspace" || I === "Delete") && z < d.length && H !== "-") {
      R.preventDefault();
      return;
    }
    if (P !== z) {
      r(R);
      return;
    }
    I === "Backspace" && H[0] === "-" && P === d.length + 1 && n && Ro(E, 1), c && l && (I === "Backspace" && H[P - 1] === w ? (Ro(E, P - 1), R.preventDefault()) : I === "Delete" && H[P] === w && R.preventDefault()), x?.includes(I) && H[P] === w && Ro(E, P + 1);
    var A = a === !0 ? "," : a;
    I === "Backspace" && H[P - 1] === A && Ro(E, P - 1), I === "Delete" && H[P] === A && Ro(E, P + 1), r(R);
  }, _ = function(R) {
    var E = $;
    if (E.match(/\d/g) || (E = ""), o || (E = Mj(E)), l && c && (E = pf(E, c, l)), E !== $) {
      var I = mf(E, e);
      B({
        formattedValue: I,
        value: E,
        floatValue: parseFloat(E)
      }, {
        event: R,
        source: Tr.event
      });
    }
    s(R);
  }, D = function(R) {
    return R === w ? !0 : Es(R);
  }, V = function(R) {
    var E = R.currentValue, I = R.lastValue, P = R.formattedValue, z = R.currentValueIndex, H = R.formattedValueIndex, A = E[z], q = P[H], X = Hm(I, E), ne = X.to, se = function(ue) {
      return j(ue).indexOf(".") + d.length;
    };
    return p === 0 && l && c && E[ne.start] === w && se(E) < z && se(P) > H ? !1 : z >= ne.start && z < ne.end && x && x.includes(A) && q === w ? !0 : A === q;
  };
  return Object.assign(Object.assign({}, g), {
    value: T,
    valueIsNumericString: !1,
    isValidInputCharacter: D,
    isCharacterSame: V,
    onValueChange: B,
    format: C,
    removeFormatting: j,
    getCaretBoundary: function(R) {
      return qj(R, e);
    },
    onKeyDown: F,
    onBlur: _
  });
}
function Kj(e) {
  var t = Wj(e);
  return pr.createElement(Fj, Object.assign({}, t));
}
function gf(e, t) {
  return /\d/.test(e) || e === t;
}
function Gj(e, t, n, o) {
  let r = 0;
  for (let s = 0; s < t && s < e.length; s += 1) gf(e[s], o) && (r += 1);
  if (r === 0) return Math.min(t, n.length);
  for (let s = 0; s < n.length; s += 1) if (gf(n[s], o) && (r -= 1, r === 0))
    return s + 1;
  return n.length;
}
function Yj(e, t) {
  let n = 0;
  for (; t + n < e.length && /\d/.test(e[t + n]); ) n += 1;
  return n;
}
function Xj(e, { decimalSeparator: t, thousandSeparator: n, allowedDecimalSeparators: o, thousandsGroupStyle: r }) {
  const s = new Set([...o, t].filter((v) => v.length === 1)), a = e.split(""), c = a.reduce((v, g, y) => (s.has(g) && v.push(y), v), []);
  if (c.length === 0) return e;
  const l = c[c.length - 1], d = a[l], u = c.filter((v) => a[v] === d).length, p = r === "wan" ? 4 : 3;
  let h = -1;
  return u === 1 && (d === t ? h = l : d === n ? h = Yj(e, l + 1) === p ? -1 : l : h = l), a.map((v, g) => g === h ? t : s.has(v) && v !== n ? "" : v).join("");
}
function vf({ direction: e, style: t, ...n }) {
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
var ul = {
  root: "m_e2f5cd4e",
  controls: "m_95e17d22",
  control: "m_80b4b171"
};
const Jj = /^(0\.0*|-0(\.0*)?)$/, bf = /^-?0\d+(\.\d+)?\.?$/, Zj = /\.\d*0$/, Um = /^-?\d+\.$/;
function fl(e) {
  return typeof e == "string" && e !== "" && !Number.isNaN(Number(e));
}
function Lc(e) {
  return typeof e == "bigint";
}
function $c(e) {
  return typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : e === "" || fl(e) && Number(e) < Number.MAX_SAFE_INTEGER;
}
function Wm(e, t) {
  return e === "" || e === "-" || !t && e.startsWith("-") ? !1 : /^-?\d+$/.test(e);
}
function Dc(e, t) {
  return typeof e == "bigint" ? !0 : e === "" || Wm(e, t);
}
function ps(e) {
  if (!/^-?\d+$/.test(e)) return null;
  try {
    return BigInt(e);
  } catch {
    return null;
  }
}
function ya(e) {
  if (typeof e == "bigint") return e;
  if (typeof e == "number" && Number.isFinite(e) && Number.isInteger(e)) return BigInt(e);
}
function za(e, t, n) {
  return t !== void 0 && e < t ? t : n !== void 0 && e > n ? n : e;
}
function Qj(e) {
  return e.toString().replace(".", "").length;
}
function eS(e, t) {
  return (typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : !Number.isNaN(Number(e))) && !Number.isNaN(e) && Qj(t) < 14 && t !== "";
}
function tS(e, t, n) {
  return e === void 0 ? !0 : (t === void 0 || e >= t) && (n === void 0 || e <= n);
}
const Oc = {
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
}, Km = We((e, { size: t }) => ({ controls: { "--ni-chevron-size": Qe(t, "ni-chevron-size") } }));
function yf(e, t) {
  return t ? `${e}.` : e;
}
function nS(e, t) {
  const n = Um.test(e), o = t.trim ? e.replace(/^0+(?=\d)/, "") : e, r = parseFloat(o);
  if (Number.isNaN(r)) return o;
  if (!t.clamp) return t.trim ? yf(r, n) : e;
  const s = r > Number.MAX_SAFE_INTEGER && t.max !== void 0 ? t.max : ho(r, t.min, t.max);
  return !t.trim && s === r ? e : yf(s, n);
}
function oS(e, t) {
  if (e === "" || e === "-") return e;
  const n = ps(e);
  return n === null ? e : t.clampBehavior === "blur" ? za(n, t.min, t.max) : n;
}
const Rr = ko((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "NumberInput"
  ], Oc, e), { className: n, classNames: o, styles: r, unstyled: s, vars: a, onChange: c, onValueChange: l, value: d, defaultValue: u, max: p, min: h, step: v, hideControls: g, rightSection: y, isAllowed: w, clampBehavior: x, onBlur: C, allowDecimal: j, decimalScale: k, onKeyDown: N, onKeyDownCapture: L, handlersRef: O, startValue: M, disabled: $, rightSectionPointerEvents: T, allowNegative: B, readOnly: F, size: _, rightSectionWidth: D, stepHoldInterval: V, stepHoldDelay: R, allowLeadingZeros: E, withKeyboardEvents: I, trimLeadingZeroesOnBlur: P, allowedDecimalSeparators: z, selectAllOnFocus: H, onMinReached: A, onMaxReached: q, onFocus: X, attributes: ne, ref: se, ...ue } = t, fe = B ?? !0, Ee = E ?? !0, te = Fe({
    name: "NumberInput",
    classes: ul,
    props: t,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: ne,
    vars: a,
    varsResolver: Km
  }), { resolvedClassNames: G, resolvedStyles: ce } = Di({
    classNames: o,
    styles: r,
    props: t
  }), he = m.useRef(Lc(d) || Lc(u) ? "bigint" : "number");
  Lc(d) ? he.current = "bigint" : typeof d == "number" && (he.current = "number");
  const ve = he.current === "bigint", [ee, K] = bt({
    value: d,
    defaultValue: u,
    finalValue: "",
    onChange: c
  }), U = R !== void 0 && V !== void 0, Y = m.useRef(null), oe = m.useRef(null), Pe = m.useRef(0), De = typeof h == "number" ? h : void 0, we = typeof p == "number" ? p : void 0, ke = typeof v == "number" ? v : Oc.step, st = typeof M == "number" ? M : Oc.startValue, Ve = ya(h), Se = ya(p), jt = ya(v) ?? BigInt(1), Oe = ya(M) ?? BigInt(0), tt = (Q) => !Wm(Q, fe) || Ee && bf.test(Q) ? Q : ps(Q) ?? Q, bn = (Q) => {
    const le = Number(Q);
    return Number.isSafeInteger(le) ? le : void 0;
  }, It = (Q, le) => {
    le.source === "event" && K(ve ? tt(Q.value) : eS(Q.floatValue, Q.value) && !Jj.test(Q.value) && !(Ee && bf.test(Q.value)) && !Zj.test(Q.value) && !Um.test(Q.value) ? Q.floatValue : Q.value), l?.(Q, le);
  }, rn = (Q) => {
    const le = String(Q).match(/(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/);
    return le ? Math.max(0, (le[1] ? le[1].length : 0) - (le[2] ? +le[2] : 0)) : 0;
  }, At = (Q) => {
    Y.current && typeof Q < "u" && Y.current.setSelectionRange(Q, Q);
  }, no = m.useRef(nl);
  no.current = () => {
    if (ve) {
      if (!Dc(ee, fe)) return;
      let Je;
      const Ue = ee;
      if (typeof Ue == "bigint") {
        const Ye = Ue + jt;
        Se !== void 0 && Ye > Se && q?.(), Je = Se !== void 0 && Ye > Se ? Se : Ye;
      } else if (typeof Ue == "string" && Ue !== "") {
        const Ye = ps(Ue);
        if (Ye === null) return;
        const Lt = Ye + jt;
        Se !== void 0 && Lt > Se && q?.(), Je = Se !== void 0 && Lt > Se ? Se : Lt;
      } else Je = za(Oe, Ve, Se);
      const Me = Je.toString();
      K(Je), l?.({
        floatValue: bn(Je),
        formattedValue: Me,
        value: Me
      }, { source: "increment" }), setTimeout(() => At(Y.current?.value.length), 0);
      return;
    }
    if (!$c(ee)) return;
    let Q;
    const le = rn(ee), ht = rn(ke), Yt = Math.max(le, ht), Le = 10 ** Yt;
    if (!fl(ee) && (typeof ee != "number" || Number.isNaN(ee))) Q = ho(st, De, we);
    else if (we !== void 0) {
      const Je = (Math.round(Number(ee) * Le) + Math.round(ke * Le)) / Le;
      Je > we && q?.(), Q = Je <= we ? Je : we;
    } else Q = (Math.round(Number(ee) * Le) + Math.round(ke * Le)) / Le;
    const He = Q.toFixed(Yt);
    K(parseFloat(He)), l?.({
      floatValue: parseFloat(He),
      formattedValue: He,
      value: He
    }, { source: "increment" }), setTimeout(() => At(Y.current?.value.length), 0);
  };
  const oo = m.useRef(nl);
  oo.current = () => {
    if (ve) {
      if (!Dc(ee, fe)) return;
      let Ue;
      const Me = Ve !== void 0 ? Ve : fe ? void 0 : BigInt(0), Ye = ee;
      if (typeof Ye == "bigint") {
        const sn = Ye - jt;
        Me !== void 0 && sn < Me && A?.(), Ue = Me !== void 0 && sn < Me ? Me : sn;
      } else if (typeof Ye == "string" && Ye !== "") {
        const sn = ps(Ye);
        if (sn === null) return;
        const ar = sn - jt;
        Me !== void 0 && ar < Me && A?.(), Ue = Me !== void 0 && ar < Me ? Me : ar;
      } else Ue = za(Oe, Me, Se);
      const Lt = Ue.toString();
      K(Ue), l?.({
        floatValue: bn(Ue),
        formattedValue: Lt,
        value: Lt
      }, { source: "decrement" }), setTimeout(() => At(Y.current?.value.length), 0);
      return;
    }
    if (!$c(ee)) return;
    let Q;
    const le = De !== void 0 ? De : fe ? Number.MIN_SAFE_INTEGER : 0, ht = rn(ee), Yt = rn(ke), Le = Math.max(ht, Yt), He = 10 ** Le;
    if (!fl(ee) && typeof ee != "number" || Number.isNaN(ee)) Q = ho(st, le, we);
    else {
      const Ue = (Math.round(Number(ee) * He) - Math.round(ke * He)) / He;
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
    const le = Q.clipboardData.getData("text"), ht = ue.decimalSeparator || ".", Yt = ue.thousandSeparator === !0 ? "," : ue.thousandSeparator === !1 ? void 0 : ue.thousandSeparator, Le = Xj(le, {
      decimalSeparator: ht,
      thousandSeparator: Yt,
      allowedDecimalSeparators: z || [".", ","],
      thousandsGroupStyle: ue.thousandsGroupStyle
    });
    if (Le !== le) {
      Q.preventDefault();
      const He = Y.current;
      if (He) {
        const Je = He.selectionStart ?? 0, Ue = He.selectionEnd ?? 0, Me = He.value, Ye = Me.substring(0, Je) + Le + Me.substring(Ue);
        Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set?.call(He, Ye), He.dispatchEvent(new Event("change", { bubbles: !0 }));
        const Lt = Je + Le.length;
        setTimeout(() => At(Gj(Ye, Lt, He.value, ht)), 0);
      }
    }
    ue.onPaste?.(Q);
  }, Gt = (Q) => {
    N?.(Q), !(F || !I) && (Q.key === "ArrowUp" && (Q.preventDefault(), no.current?.()), Q.key === "ArrowDown" && (Q.preventDefault(), oo.current?.()));
  }, Mo = (Q) => {
    if (L?.(Q), Q.key === "Backspace") {
      const le = Y.current;
      le && le.selectionStart === 0 && le.selectionStart === le.selectionEnd && (Q.preventDefault(), window.setTimeout(() => At(0), 0));
    }
  }, sr = (Q) => {
    H && window.setTimeout(() => Y.current?.select(), 0), X?.(Q);
  }, To = (Q) => {
    let le = ee;
    ve ? (x === "blur" && typeof le == "bigint" && (le = za(le, Ve, Se)), P && typeof le == "string" && (le = oS(le, {
      min: Ve,
      max: Se,
      clampBehavior: x
    }))) : typeof le == "number" ? x === "blur" && (le = ho(le, De, we)) : typeof le == "string" && (le = nS(le, {
      min: De,
      max: we,
      trim: !!P && rn(le) < 15,
      clamp: x === "blur"
    })), ee !== le && K(le), C?.(Q);
  };
  $p(O, {
    increment: no.current,
    decrement: oo.current
  });
  const Tn = (Q) => {
    Q ? no.current?.() : oo.current?.(), Pe.current += 1;
  }, W = (Q) => {
    if (Tn(Q), U) {
      const le = typeof V == "number" ? V : V(Pe.current);
      oe.current = window.setTimeout(() => W(Q), le);
    }
  }, xe = (Q, le) => {
    Q.preventDefault(), Y.current?.focus(), Tn(le), U && (oe.current = window.setTimeout(() => W(le), R));
  }, ze = () => {
    oe.current && window.clearTimeout(oe.current), oe.current = null, Pe.current = 0;
  }, Rn = /* @__PURE__ */ i.jsxs("div", {
    ...te("controls"),
    children: [/* @__PURE__ */ i.jsx(Sn, {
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
      children: /* @__PURE__ */ i.jsx(vf, { direction: "up" })
    }), /* @__PURE__ */ i.jsx(Sn, {
      ...te("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: $ || typeof ee == "number" && De !== void 0 && ee <= De || typeof ee == "bigint" && Ve !== void 0 && ee <= Ve,
      mod: { direction: "down" },
      onMouseDown: (Q) => Q.preventDefault(),
      onPointerDown: (Q) => {
        xe(Q, !1);
      },
      onPointerUp: ze,
      onPointerLeave: ze,
      children: /* @__PURE__ */ i.jsx(vf, { direction: "down" })
    })]
  });
  return /* @__PURE__ */ i.jsx(Wt, {
    component: Kj,
    allowNegative: B,
    className: Gn(ul.root, n),
    size: _,
    ...ue,
    inputMode: ve ? "numeric" : "decimal",
    readOnly: F,
    disabled: $,
    value: typeof ee == "bigint" ? ee.toString() : ee,
    getInputRef: rt(se, Y),
    onValueChange: It,
    rightSection: g || F || !(ve ? Dc(ee, fe) : $c(ee)) ? y : y || Rn,
    classNames: G,
    styles: ce,
    unstyled: s,
    __staticSelector: "NumberInput",
    decimalScale: ve ? 0 : j ? k : 0,
    onPaste: at,
    onFocus: sr,
    onKeyDown: Gt,
    onKeyDownCapture: Mo,
    rightSectionPointerEvents: T ?? ($ ? "none" : void 0),
    rightSectionWidth: D ?? `var(--ni-right-section-width-${_ || "sm"})`,
    allowLeadingZeros: E,
    allowedDecimalSeparators: z,
    onBlur: To,
    attributes: ne,
    isAllowed: (Q) => {
      if (!(!w || w(Q))) return !1;
      if (x !== "strict") return !0;
      if (!ve) return tS(Q.floatValue, De, we);
      if (Q.value === "" || Q.value === "-") return !0;
      const le = ps(Q.value);
      return le === null ? !0 : (Ve === void 0 || le >= Ve) && (Se === void 0 || le <= Se);
    }
  });
});
Rr.classes = {
  ...Wt.classes,
  ...ul
};
Rr.varsResolver = Km;
Rr.displayName = "@mantine/core/NumberInput";
const Od = m.createContext(null), zd = ko(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, name: c, readOnly: l, disabled: d, ...u } = ie("RadioGroup", null, e), p = tn(c), [h, v] = bt({
    value: t,
    defaultValue: n,
    finalValue: "",
    onChange: o
  }), g = (y) => !l && v(typeof y == "string" ? y : y.currentTarget.value);
  return /* @__PURE__ */ i.jsx(Od, {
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
      children: /* @__PURE__ */ i.jsx(um, {
        role: "radiogroup",
        children: a
      })
    })
  });
}));
zd.classes = Qt.Wrapper.classes;
zd.displayName = "@mantine/core/RadioGroup";
var Gm = { card: "m_9dc8ae12" };
const Ym = m.createContext(null), rS = { withBorder: !0 }, Xm = We((e, { radius: t }) => ({ card: { "--card-radius": Rt(t) } })), nc = ye((e) => {
  const t = ie("RadioCard", rS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, checked: l, mod: d, withBorder: u, value: p, onClick: h, name: v, onKeyDown: g, attributes: y, ...w } = t, x = Fe({
    name: "RadioCard",
    classes: Gm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: c,
    varsResolver: Xm,
    rootSelector: "card"
  }), { dir: C } = Ci(), j = m.use(Od), k = typeof l == "boolean" ? l : j?.value === p || !1, N = v || j?.name, L = (O) => {
    if (g?.(O), !!N && [
      "ArrowDown",
      "ArrowUp",
      "ArrowLeft",
      "ArrowRight"
    ].includes(O.nativeEvent.code)) {
      O.preventDefault();
      const M = Array.from(document.querySelectorAll(`[role="radio"][name="${N}"]`)), $ = M.findIndex((F) => F === O.target), T = $ + 1 >= M.length ? 0 : $ + 1, B = $ - 1 < 0 ? M.length - 1 : $ - 1;
      O.nativeEvent.code === "ArrowDown" && (M[T].focus(), M[T].click()), O.nativeEvent.code === "ArrowUp" && (M[B].focus(), M[B].click()), O.nativeEvent.code === "ArrowLeft" && (M[C === "ltr" ? B : T].focus(), M[C === "ltr" ? B : T].click()), O.nativeEvent.code === "ArrowRight" && (M[C === "ltr" ? T : B].focus(), M[C === "ltr" ? T : B].click());
    }
  };
  return /* @__PURE__ */ i.jsx(Ym, {
    value: { checked: k },
    children: /* @__PURE__ */ i.jsx(Sn, {
      mod: [{
        "with-border": u,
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
nc.displayName = "@mantine/core/RadioCard";
nc.classes = Gm;
nc.varsResolver = Xm;
var Jm = {
  indicator: "m_717d7ff6",
  icon: "m_3e4da632",
  "indicator--outline": "m_2980836c"
};
const sS = { icon: Dp }, Zm = We((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const c = $i({
    color: n || e.primaryColor,
    theme: e
  }), l = c.isThemeColor && c.shade === void 0 ? `var(--mantine-color-${c.color}-outline)` : c.color;
  return { indicator: {
    "--radio-size": Qe(o, "radio-size"),
    "--radio-radius": t === void 0 ? void 0 : Rt(t),
    "--radio-color": s === "outline" ? l : mt(n, e),
    "--radio-icon-size": typeof o == "number" ? `calc(${Qe(o, "radio-size")} * 0.4)` : Qe(o, "radio-icon-size"),
    "--radio-icon-color": r ? mt(r, e) : Gs(a, e) ? Gr({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), oc = ye((e) => {
  const t = ie("RadioIndicator", sS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, icon: l, radius: d, color: u, iconColor: p, autoContrast: h, checked: v, mod: g, variant: y, disabled: w, attributes: x, ...C } = t, j = Fe({
    name: "RadioIndicator",
    classes: Jm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: x,
    vars: c,
    varsResolver: Zm,
    rootSelector: "indicator"
  }), k = m.use(Ym), N = typeof v == "boolean" ? v : k?.checked || !1;
  return /* @__PURE__ */ i.jsx(ae, {
    ...j("indicator", { variant: y }),
    variant: y,
    mod: [{
      checked: N,
      disabled: w
    }, g],
    ...C,
    children: /* @__PURE__ */ i.jsx(l, { ...j("icon") })
  });
});
oc.displayName = "@mantine/core/RadioIndicator";
oc.classes = Jm;
oc.varsResolver = Zm;
var Qm = {
  root: "m_f3f1af94",
  inner: "m_89c4f5e4",
  icon: "m_f3ed6b2b",
  radio: "m_8a3dbb89",
  "radio--outline": "m_1bfe9d39"
};
const aS = {
  labelPosition: "right",
  withErrorStyles: !0
}, eg = We((e, { size: t, radius: n, color: o, iconColor: r, variant: s, autoContrast: a }) => {
  const c = $i({
    color: o || e.primaryColor,
    theme: e
  }), l = c.isThemeColor && c.shade === void 0 ? `var(--mantine-color-${c.color}-outline)` : c.color;
  return { root: {
    "--radio-size": Qe(t, "radio-size"),
    "--radio-radius": n === void 0 ? void 0 : Rt(n),
    "--radio-color": s === "outline" ? l : mt(o, e),
    "--radio-icon-color": r ? mt(r, e) : Gs(a, e) ? Gr({
      color: o,
      theme: e,
      autoContrast: a
    }) : void 0,
    "--radio-icon-size": Qe(t, "radio-icon-size")
  } };
}), wo = ye((e) => {
  const t = ie("Radio", aS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, id: l, size: d, label: u, labelPosition: p, description: h, error: v, radius: g, color: y, variant: w, disabled: x, wrapperProps: C, icon: j = Dp, rootRef: k, iconColor: N, onChange: L, mod: O, attributes: M, withErrorStyles: $, checked: T, ...B } = t, F = Fe({
    name: "Radio",
    classes: Qm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: M,
    vars: c,
    varsResolver: eg
  }), _ = m.use(Od), D = _?.size ?? d, V = t.size ? d : D, { styleProps: R, rest: E } = fh(B), I = tn(l), P = [
    h ? `${I}-description` : void 0,
    v && typeof v != "boolean" ? `${I}-error` : void 0,
    E["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, z = _ ? _.value === E.value : void 0, H = {
    checked: z ?? T,
    name: E.name ?? _?.name,
    onChange: (A) => {
      _?.onChange(A), L?.(A);
    },
    disabled: _?.disabled ?? x
  };
  return /* @__PURE__ */ i.jsx(Rd, {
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
    "data-checked": (z ?? T) || void 0,
    variant: w,
    ref: k,
    mod: O,
    attributes: M,
    ...R,
    ...C,
    children: /* @__PURE__ */ i.jsxs(ae, {
      ...F("inner"),
      mod: { "label-position": p },
      children: [/* @__PURE__ */ i.jsx(ae, {
        ...F("radio", {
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
        ...F("icon"),
        "aria-hidden": !0
      })]
    })
  });
});
wo.classes = Qm;
wo.varsResolver = eg;
wo.displayName = "@mantine/core/Radio";
wo.Group = zd;
wo.Card = nc;
wo.Indicator = oc;
function iS({ offset: e, position: t, defaultOpened: n }) {
  const [o, r] = m.useState(n), s = m.useRef(null), { x: a, y: c, elements: l, refs: d, update: u, placement: p } = Op({
    placement: t,
    middleware: [zp({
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
      const w = ey(d.floating.current);
      return w.forEach((x) => {
        x.addEventListener("scroll", u);
      }), () => {
        y.removeEventListener("mousemove", g), w.forEach((x) => {
          x.removeEventListener("scroll", u);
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
var rc = {
  tooltip: "m_1b3c8819",
  arrow: "m_f898399f"
};
const cS = {
  refProp: "ref",
  withinPortal: !0,
  offset: 10,
  position: "right",
  zIndex: Yo("popover")
}, tg = We((e, { radius: t, color: n }) => ({ tooltip: {
  "--tooltip-radius": t === void 0 ? void 0 : Rt(t),
  "--tooltip-bg": n ? mt(n, e) : void 0,
  "--tooltip-color": n ? "var(--mantine-color-white)" : void 0
} })), sc = ye((e) => {
  const t = ie("TooltipFloating", cS, e), { children: n, refProp: o, withinPortal: r, style: s, className: a, classNames: c, styles: l, unstyled: d, radius: u, color: p, label: h, offset: v, position: g, multiline: y, zIndex: w, disabled: x, defaultOpened: C, variant: j, vars: k, portalProps: N, attributes: L, ref: O, ...M } = t, $ = Zo(), T = Fe({
    name: "TooltipFloating",
    props: t,
    classes: rc,
    className: a,
    style: s,
    classNames: c,
    styles: l,
    unstyled: d,
    attributes: L,
    rootSelector: "tooltip",
    vars: k,
    varsResolver: tg
  }), { handleMouseMove: B, x: F, y: _, opened: D, boundaryRef: V, floating: R, setOpened: E } = iS({
    offset: v,
    position: g,
    defaultOpened: C
  }), I = Ei(n);
  if (!I) throw new Error("[@mantine/core] Tooltip.Floating component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const P = rt(V, Jl(I), O), z = I.props, H = (q) => {
    z.onMouseEnter?.(q), B(q), E(!0);
  }, A = (q) => {
    z.onMouseLeave?.(q), E(!1);
  };
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [/* @__PURE__ */ i.jsx(Ya, {
    ...N,
    withinPortal: r,
    children: /* @__PURE__ */ i.jsx(ae, {
      ...M,
      ...T("tooltip", { style: {
        ...ai(s, $),
        zIndex: w,
        display: !x && D ? "block" : "none",
        top: Number.isFinite(_) ? Math.round(_) : "",
        left: Number.isFinite(F) ? Math.round(F) : ""
      } }),
      variant: j,
      ref: R,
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
sc.classes = rc;
sc.varsResolver = tg;
sc.displayName = "@mantine/core/TooltipFloating";
const ng = m.createContext({ withinGroup: !1 }), lS = {
  openDelay: 0,
  closeDelay: 0
};
function Fd(e) {
  const { openDelay: t, closeDelay: n, children: o } = ie("TooltipGroup", lS, e);
  return /* @__PURE__ */ i.jsx(ng, {
    value: { withinGroup: !0 },
    children: /* @__PURE__ */ i.jsx(ty, {
      delay: {
        open: t,
        close: n
      },
      children: o
    })
  });
}
Fd.displayName = "@mantine/core/TooltipGroup";
Fd.extend = (e) => e;
function dS(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function uS(e) {
  const t = dS(e.middlewares), n = [ly(e.offset)];
  return t.shift && n.push(zp(typeof t.shift == "boolean" ? { padding: 8 } : {
    padding: 8,
    ...t.shift
  })), t.flip && n.push(typeof t.flip == "boolean" ? Ru() : Ru(t.flip)), n.push(dy({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), t.inline ? n.push(typeof t.inline == "boolean" ? Ec() : Ec(t.inline)) : e.inline && n.push(Ec()), n;
}
function fS(e) {
  const [t, n] = m.useState(e.defaultOpened), o = typeof e.opened == "boolean" ? e.opened : t, r = m.use(ng).withinGroup, s = tn(), a = m.useCallback((N) => {
    n(N), N && w(s);
  }, [s]), { x: c, y: l, context: d, refs: u, placement: p, middlewareData: { arrow: { x: h, y: v } = {} } } = Op({
    strategy: e.strategy,
    placement: e.position,
    open: o,
    onOpenChange: a,
    middleware: uS(e),
    whileElementsMounted: uy
  }), { delay: g, currentId: y, setCurrentId: w } = ny(d, { id: s }), { getReferenceProps: x, getFloatingProps: C } = oy([
    ry(d, {
      enabled: e.events?.hover,
      delay: r ? g : {
        open: e.openDelay,
        close: e.closeDelay
      },
      mouseOnly: !e.events?.touch,
      handleClose: e.interactive ? sy() : null
    }),
    ay(d, {
      enabled: e.events?.focus,
      visibleOnly: !0
    }),
    iy(d, { role: "tooltip" }),
    cy(d, { enabled: typeof e.opened > "u" })
  ]), j = m.useRef(p);
  Ai(() => {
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
    getReferenceProps: x,
    isGroupPhase: k,
    opened: o,
    placement: p
  };
}
const pS = {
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
}, og = We((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
  const s = e.variantColorResolver({
    theme: e,
    color: n || e.primaryColor,
    autoContrast: r,
    variant: o || "filled"
  });
  return { tooltip: {
    "--tooltip-radius": t === void 0 ? void 0 : Rt(t),
    "--tooltip-bg": n ? s.background : void 0,
    "--tooltip-color": n ? s.color : void 0
  } };
}), er = ye((e) => {
  const t = ie("Tooltip", pS, e), { children: n, position: o, refProp: r, label: s, openDelay: a, closeDelay: c, onPositionChange: l, opened: d, defaultOpened: u, withinPortal: p, radius: h, color: v, classNames: g, styles: y, unstyled: w, style: x, className: C, withArrow: j, arrowSize: k, arrowOffset: N, arrowRadius: L, arrowPosition: O, offset: M, transitionProps: $, multiline: T, events: B, interactive: F, zIndex: _, disabled: D, onClick: V, onMouseEnter: R, onMouseLeave: E, inline: I, variant: P, keepMounted: z, vars: H, portalProps: A, mod: q, floatingStrategy: X, middlewares: ne, autoContrast: se, attributes: ue, target: fe, ref: Ee, ...te } = t, { dir: G } = Ci(), ce = m.useRef(null), he = fS({
    position: fy(G, o),
    closeDelay: c,
    openDelay: a,
    onPositionChange: l,
    opened: d,
    defaultOpened: u,
    events: B,
    interactive: F,
    arrowRef: ce,
    arrowOffset: N,
    offset: typeof M == "number" ? M + (j ? k / 2 : 0) : M,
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
    classes: rc,
    className: C,
    style: x,
    classNames: g,
    styles: y,
    unstyled: w,
    attributes: ue,
    rootSelector: "tooltip",
    vars: H,
    varsResolver: og
  }), ee = Ei(n);
  if (!fe && !ee) throw new Error("[@mantine/core] Tooltip component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const K = ve("tooltip"), U = F && !D && !!he.opened, Y = O === "merge" && j ? py({
    position: he.placement,
    dir: G
  }) : void 0;
  if (fe) {
    const we = Yu($, {
      duration: 100,
      transition: "fade"
    });
    return /* @__PURE__ */ i.jsx(i.Fragment, { children: /* @__PURE__ */ i.jsx(Ya, {
      ...A,
      withinPortal: p,
      children: /* @__PURE__ */ i.jsx(ni, {
        ...we,
        keepMounted: z,
        mounted: !D && !!he.opened,
        duration: he.isGroupPhase ? 10 : we.duration,
        children: (ke) => /* @__PURE__ */ i.jsxs(ae, {
          ...te,
          "data-fixed": X === "fixed" || void 0,
          variant: P,
          mod: [{
            multiline: T,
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
          children: [s, /* @__PURE__ */ i.jsx(Iu, {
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
  const oe = ee.props, Pe = rt(he.reference, Jl(ee), Ee), De = Yu($, {
    duration: 100,
    transition: "fade"
  });
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [/* @__PURE__ */ i.jsx(Ya, {
    ...A,
    withinPortal: p,
    children: /* @__PURE__ */ i.jsx(ni, {
      ...De,
      keepMounted: z,
      mounted: !D && !!he.opened,
      duration: he.isGroupPhase ? 10 : De.duration,
      children: (we) => /* @__PURE__ */ i.jsxs(ae, {
        ...te,
        "data-fixed": X === "fixed" || void 0,
        variant: P,
        mod: [{
          multiline: T,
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
        children: [s, /* @__PURE__ */ i.jsx(Iu, {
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
    onMouseEnter: R,
    onMouseLeave: E,
    onMouseMove: t.onMouseMove,
    onPointerDown: t.onPointerDown,
    onPointerEnter: t.onPointerEnter,
    ...oe,
    className: Gn(C, oe.className),
    [r]: Pe
  }))] });
});
er.classes = rc;
er.varsResolver = og;
er.displayName = "@mantine/core/Tooltip";
er.Floating = sc;
er.Group = Fd;
var rg = {
  root: "m_cf365364",
  indicator: "m_9e182ccd",
  label: "m_1738fcb2",
  input: "m_1714d588",
  control: "m_69686b9b",
  innerLabel: "m_78882f40"
};
const hS = { withItemsBorders: !0 }, sg = We((e, { radius: t, color: n, transitionDuration: o, size: r, transitionTimingFunction: s }) => ({ root: {
  "--sc-radius": t === void 0 ? void 0 : Rt(t),
  "--sc-color": n ? mt(n, e) : void 0,
  "--sc-shadow": n ? void 0 : "var(--mantine-shadow-xs)",
  "--sc-transition-duration": o === void 0 ? void 0 : `${o}ms`,
  "--sc-transition-timing-function": s,
  "--sc-padding": Qe(r, "sc-padding"),
  "--sc-font-size": oi(r)
} })), jo = ko((e) => {
  const t = ie("SegmentedControl", hS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, data: l, value: d, defaultValue: u, onChange: p, size: h, name: v, disabled: g, readOnly: y, fullWidth: w, orientation: x, radius: C, color: j, transitionDuration: k, transitionTimingFunction: N, variant: L, autoContrast: O, withItemsBorders: M, mod: $, attributes: T, ref: B, ...F } = t, _ = Fe({
    name: "SegmentedControl",
    props: t,
    classes: rg,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: T,
    vars: c,
    varsResolver: sg
  }), D = Zo(), V = l.map((te) => Cw(te) ? {
    label: `${te}`,
    value: te
  } : te), R = xw(), [E, I] = m.useState(qu()), [P, z] = m.useState(null), [H, A] = m.useState({}), q = (te, G) => {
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
      orientation: x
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
    __vars: { "--sc-label-color": j !== void 0 ? Gr({
      color: j,
      theme: D,
      autoContrast: O
    }) : void 0 },
    key: `${te.value}-label`
  }, /* @__PURE__ */ i.jsx("span", {
    ..._("innerLabel"),
    children: te.label
  })))), Ee = rt(B, z);
  return Wu(() => {
    I(qu());
  }, [l.length]), Wu(() => {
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
    ref: Ee,
    mod: [{
      "full-width": w,
      orientation: x,
      initialized: R,
      "with-items-borders": M
    }, $],
    ...F,
    role: "radiogroup",
    "data-disabled": g,
    children: [typeof X < "u" && /* @__PURE__ */ i.jsx(Bi, {
      target: H[`${X}`],
      parent: P,
      component: "span",
      transitionDuration: "var(--sc-transition-duration)",
      ..._("indicator")
    }, E), fe]
  });
});
jo.classes = rg;
jo.varsResolver = sg;
jo.displayName = "@mantine/core/SegmentedControl";
const mS = {
  size: "sm",
  withCheckIcon: !0,
  allowDeselect: !0,
  checkIconPosition: "left",
  openOnFocus: !0
}, wr = ko((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "Select"
  ], mS, e), { classNames: n, styles: o, unstyled: r, vars: s, dropdownOpened: a, defaultDropdownOpened: c, onDropdownClose: l, onDropdownOpen: d, onFocus: u, onBlur: p, onClick: h, onChange: v, data: g, value: y, defaultValue: w, selectFirstOptionOnChange: x, selectFirstOptionOnDropdownOpen: C, onOptionSubmit: j, comboboxProps: k, readOnly: N, disabled: L, filter: O, limit: M, withScrollArea: $, maxDropdownHeight: T, floatingHeight: B, size: F, searchable: _, rightSection: D, checkIconPosition: V, withCheckIcon: R, withAlignedLabels: E, nothingFoundMessage: I, name: P, form: z, searchValue: H, defaultSearchValue: A, onSearchChange: q, allowDeselect: X, error: ne, rightSectionPointerEvents: se, id: ue, clearable: fe, clearSectionMode: Ee, clearButtonProps: te, hiddenInputProps: G, renderOption: ce, onClear: he, autoComplete: ve, scrollAreaProps: ee, __defaultRightSection: K, __clearSection: U, __clearable: Y, chevronColor: oe, autoSelectOnBlur: Pe, openOnFocus: De, attributes: we, ...ke } = t, st = m.useMemo(() => nm(g), [g]), Ve = m.useRef({}), Se = m.useMemo(() => om(st), [st]), jt = tn(ue), [Oe, tt, bn] = bt({
    value: y,
    defaultValue: w,
    finalValue: null,
    onChange: v
  }), It = Oe != null ? `${Oe}` in Se ? Se[`${Oe}`] : Ve.current[`${Oe}`] : void 0, rn = gw(It), [At, no, oo] = bt({
    value: H,
    defaultValue: A,
    finalValue: It ? It.label : "",
    onChange: q
  }), at = Pd({
    opened: a,
    defaultOpened: c,
    onDropdownOpen: () => {
      d?.(), C ? at.selectFirstOption() : at.updateSelectedOptionIndex("active", { scrollIntoView: !0 });
    },
    onDropdownClose: () => {
      l?.(), setTimeout(at.resetSelectedOption, 0);
    }
  }), Gt = (W) => {
    no(W), at.resetSelectedOption();
  }, { resolvedClassNames: Mo, resolvedStyles: sr } = Di({
    props: t,
    styles: o,
    classNames: n
  });
  m.useEffect(() => {
    x && at.selectFirstOption();
  }, [x, At]), m.useEffect(() => {
    y === null && Gt(""), y != null && It && (rn?.value !== It.value || rn?.label !== It.label) && Gt(It.label);
  }, [y, It]), m.useEffect(() => {
    !bn && !oo && Gt(Oe != null ? `${Oe}` in Se ? Se[`${Oe}`]?.label : Ve.current[`${Oe}`]?.label || "" : "");
  }, [Se, Oe]), m.useEffect(() => {
    Oe && `${Oe}` in Se && (Ve.current[`${Oe}`] = Se[`${Oe}`]);
  }, [Se, Oe]);
  const To = /* @__PURE__ */ i.jsx(Re.ClearButton, {
    ...te,
    onClear: () => {
      tt(null, null), Gt(""), he?.();
    }
  }), Tn = fe && Oe != null && !L && !N;
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [/* @__PURE__ */ i.jsxs(Re, {
    store: at,
    __staticSelector: "Select",
    classNames: Mo,
    styles: sr,
    unstyled: r,
    readOnly: N,
    size: F,
    attributes: we,
    floatingHeight: B,
    keepMounted: Pe,
    onOptionSubmit: (W) => {
      j?.(W);
      const xe = X && `${Se[W].value}` == `${Oe}` ? null : Se[W], ze = xe ? xe.value : null;
      ze !== Oe && tt(ze, xe), !bn && Gt(ze != null && xe?.label || ""), at.closeDropdown();
    },
    ...k,
    children: [/* @__PURE__ */ i.jsx(Re.Target, {
      targetType: _ ? "input" : "button",
      autoComplete: ve,
      withExpandedAttribute: !0,
      children: /* @__PURE__ */ i.jsx(Wt, {
        id: jt,
        __defaultRightSection: /* @__PURE__ */ i.jsx(Re.Chevron, {
          size: F,
          error: ne,
          unstyled: r,
          color: oe
        }),
        __clearSection: To,
        __clearable: Tn,
        __clearSectionMode: Ee,
        rightSection: D,
        rightSectionPointerEvents: se || "none",
        ...ke,
        size: F,
        __staticSelector: "Select",
        disabled: L,
        readOnly: N || !_,
        value: At,
        onChange: (W) => {
          if (Q0(W)) {
            if (!N) {
              const xe = jj(Se, W.currentTarget.value);
              xe && `${xe.value}` != `${Oe}` && (tt(xe.value, xe), !bn && Gt(xe.label));
            }
            return;
          }
          Gt(W.currentTarget.value), at.openDropdown(), x && at.selectFirstOption();
        },
        onFocus: (W) => {
          De && _ && at.openDropdown(), u?.(W);
        },
        onBlur: (W) => {
          Pe && at.clickSelectedOption(), at.closeDropdown();
          const xe = Oe != null && (`${Oe}` in Se ? Se[`${Oe}`] : Ve.current[`${Oe}`]);
          Gt(xe && xe.label || ""), p?.(W);
        },
        onClick: (W) => {
          _ ? at.openDropdown() : at.toggleDropdown(), h?.(W);
        },
        classNames: Mo,
        styles: sr,
        unstyled: r,
        pointer: !_,
        error: ne,
        attributes: we
      })
    }), /* @__PURE__ */ i.jsx(Z0, {
      data: st,
      hidden: N || L,
      filter: O,
      search: At,
      limit: M,
      hiddenWhenEmpty: !I,
      withScrollArea: $,
      maxDropdownHeight: T,
      filterOptions: !!_ && It?.label !== At,
      value: Oe,
      checkIconPosition: V,
      withCheckIcon: R,
      withAlignedLabels: E,
      nothingFoundMessage: I,
      unstyled: r,
      labelId: ke.label ? `${jt}-label` : void 0,
      "aria-label": ke.label ? void 0 : ke["aria-label"],
      renderOption: ce,
      scrollAreaProps: ee
    })]
  }), /* @__PURE__ */ i.jsx(Re.HiddenInput, {
    value: Oe,
    name: P,
    form: z,
    disabled: L,
    ...G
  })] });
});
wr.classes = {
  ...Wt.classes,
  ...Re.classes
};
wr.displayName = "@mantine/core/Select";
function ag(e) {
  if (e !== void 0)
    return typeof e == "number" ? Ze(e) : e;
}
function gS({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = Zo(), c = t === void 0 ? e : t, l = o !== void 0, d = dd({
    "--sg-spacing-x": zt(yr(e)),
    "--sg-spacing-y": zt(yr(c)),
    "--sg-auto-rows": r,
    ...l ? { "--sg-min-col-width": ag(o) } : { "--sg-cols": yr(n)?.toString() }
  }), u = Aa(a.breakpoints).reduce((h, v) => (h[v] || (h[v] = {}), typeof e == "object" && e[v] !== void 0 && (h[v]["--sg-spacing-x"] = zt(e[v])), typeof c == "object" && c[v] !== void 0 && (h[v]["--sg-spacing-y"] = zt(c[v])), !l && typeof n == "object" && n[v] !== void 0 && (h[v]["--sg-cols"] = n[v]), h), {}), p = iw(Aa(u), a.breakpoints).filter((h) => Aa(u[h.value]).length > 0).map((h) => ({
    query: `(min-width: ${a.breakpoints[h.value]})`,
    styles: u[h.value]
  }));
  return /* @__PURE__ */ i.jsx(ld, {
    styles: d,
    media: p,
    selector: s
  });
}
function zc(e) {
  return typeof e == "object" && e !== null ? Aa(e) : [];
}
function vS(e) {
  return e.sort((t, n) => ti(t) - ti(n));
}
function bS({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o }) {
  return vS(Array.from(/* @__PURE__ */ new Set([
    ...zc(e),
    ...zc(t),
    ...o !== void 0 ? [] : zc(n)
  ])));
}
function yS({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = t === void 0 ? e : t, c = o !== void 0, l = dd({
    "--sg-spacing-x": zt(yr(e)),
    "--sg-spacing-y": zt(yr(a)),
    "--sg-auto-rows": r,
    ...c ? { "--sg-min-col-width": ag(o) } : { "--sg-cols": yr(n)?.toString() }
  }), d = bS({
    spacing: e,
    verticalSpacing: t,
    cols: n,
    minColWidth: o
  }), u = d.reduce((h, v) => (h[v] || (h[v] = {}), typeof e == "object" && e[v] !== void 0 && (h[v]["--sg-spacing-x"] = zt(e[v])), typeof a == "object" && a[v] !== void 0 && (h[v]["--sg-spacing-y"] = zt(a[v])), !c && typeof n == "object" && n[v] !== void 0 && (h[v]["--sg-cols"] = n[v]), h), {}), p = d.map((h) => ({
    query: `simple-grid (min-width: ${h})`,
    styles: u[h]
  }));
  return /* @__PURE__ */ i.jsx(ld, {
    styles: l,
    container: p,
    selector: s
  });
}
var ig = {
  container: "m_925c2d2c",
  root: "m_2415a157"
};
const xS = {
  cols: 1,
  spacing: "md",
  type: "media"
}, Fn = ye((e) => {
  const t = ie("SimpleGrid", xS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, cols: l, verticalSpacing: d, spacing: u, type: p, minColWidth: h, autoFlow: v, autoRows: g, attributes: y, ...w } = t, x = Fe({
    name: "SimpleGrid",
    classes: ig,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: c
  }), C = uh(), j = h !== void 0 ? v || "auto-fill" : void 0;
  return p === "container" ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [/* @__PURE__ */ i.jsx(yS, {
    ...t,
    selector: `.${C}`
  }), /* @__PURE__ */ i.jsx("div", {
    ...x("container"),
    children: /* @__PURE__ */ i.jsx(ae, {
      ...x("root", { className: C }),
      ...w,
      "data-auto-cols": j
    })
  })] }) : /* @__PURE__ */ i.jsxs(i.Fragment, { children: [/* @__PURE__ */ i.jsx(gS, {
    ...t,
    selector: `.${C}`
  }), /* @__PURE__ */ i.jsx(ae, {
    ...x("root", { className: C }),
    ...w,
    "data-auto-cols": j
  })] });
});
Fn.classes = ig;
Fn.displayName = "@mantine/core/SimpleGrid";
const [wS, jS] = Qn("Table component was not found in the tree");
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
function SS(e, t) {
  if (!t) return;
  const n = {};
  return t.columnBorder && e.withColumnBorders && (n["data-with-column-border"] = !0), t.rowBorder && e.withRowBorders && (n["data-with-row-border"] = !0), t.striped && e.striped && (n["data-striped"] = e.striped), t.highlightOnHover && e.highlightOnHover && (n["data-hover"] = !0), t.captionSide && e.captionSide && (n["data-side"] = e.captionSide), t.stickyHeader && e.stickyHeader && (n["data-sticky"] = !0), n;
}
function tr(e, t) {
  const n = `Table${e.charAt(0).toUpperCase()}${e.slice(1)}`, o = ye((r) => {
    const s = ie(n, {}, r), { classNames: a, className: c, style: l, styles: d, ...u } = s, p = jS();
    return /* @__PURE__ */ i.jsx(ae, {
      component: e,
      ...SS(p, t),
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
  return o.displayName = `@mantine/core/${n}`, o.classes = ea, o;
}
const pl = tr("th", { columnBorder: !0 }), cg = tr("td", { columnBorder: !0 }), Fa = tr("tr", {
  rowBorder: !0,
  striped: !0,
  highlightOnHover: !0
}), lg = tr("thead", { stickyHeader: !0 }), dg = tr("tbody"), ug = tr("tfoot"), fg = tr("caption", { captionSide: !0 }), kS = { type: "scrollarea" }, pg = We((e, { minWidth: t, maxHeight: n, type: o }) => ({ scrollContainer: {
  "--table-min-width": Ze(t),
  "--table-max-height": Ze(n),
  "--table-overflow": o === "native" ? "auto" : void 0
} })), ac = ye((e) => {
  const t = ie("TableScrollContainer", kS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, children: l, minWidth: d, maxHeight: u, type: p, scrollAreaProps: h, attributes: v, ...g } = t, y = Fe({
    name: "TableScrollContainer",
    classes: ea,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: v,
    vars: c,
    varsResolver: pg,
    rootSelector: "scrollContainer"
  });
  return /* @__PURE__ */ i.jsx(ae, {
    component: p === "scrollarea" ? Pn : "div",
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
ac.classes = ea;
ac.varsResolver = pg;
ac.displayName = "@mantine/core/TableScrollContainer";
function _d({ data: e }) {
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    e.caption && /* @__PURE__ */ i.jsx(fg, { children: e.caption }),
    e.head && /* @__PURE__ */ i.jsx(lg, { children: /* @__PURE__ */ i.jsx(Fa, { children: e.head.map((t, n) => /* @__PURE__ */ i.jsx(pl, { children: t }, n)) }) }),
    e.body && /* @__PURE__ */ i.jsx(dg, { children: e.body.map((t, n) => /* @__PURE__ */ i.jsx(Fa, { children: t.map((o, r) => /* @__PURE__ */ i.jsx(cg, { children: o }, r)) }, n)) }),
    e.foot && /* @__PURE__ */ i.jsx(ug, { children: /* @__PURE__ */ i.jsx(Fa, { children: e.foot.map((t, n) => /* @__PURE__ */ i.jsx(pl, { children: t }, n)) }) })
  ] });
}
_d.displayName = "@mantine/core/TableDataRenderer";
const CS = {
  withRowBorders: !0,
  verticalSpacing: 7
}, hg = We((e, { layout: t, captionSide: n, horizontalSpacing: o, verticalSpacing: r, borderColor: s, stripedColor: a, highlightOnHoverColor: c, striped: l, highlightOnHover: d, stickyHeaderOffset: u, stickyHeader: p }) => ({ table: {
  "--table-layout": t,
  "--table-caption-side": n,
  "--table-horizontal-spacing": zt(o),
  "--table-vertical-spacing": zt(r),
  "--table-border-color": s ? mt(s, e) : void 0,
  "--table-striped-color": l && a ? mt(a, e) : void 0,
  "--table-highlight-on-hover-color": d && c ? mt(c, e) : void 0,
  "--table-sticky-header-offset": p ? Ze(u) : void 0
} })), vt = ye((e) => {
  const t = ie("Table", CS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, horizontalSpacing: l, verticalSpacing: d, captionSide: u, stripedColor: p, highlightOnHoverColor: h, striped: v, highlightOnHover: g, withColumnBorders: y, withRowBorders: w, withTableBorder: x, borderColor: C, layout: j, data: k, children: N, stickyHeader: L, stickyHeaderOffset: O, mod: M, tabularNums: $, attributes: T, ...B } = t, F = Fe({
    name: "Table",
    props: t,
    className: o,
    style: r,
    classes: ea,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: T,
    rootSelector: "table",
    vars: c,
    varsResolver: hg,
    stable: !0
  }), _ = v === !0 ? "odd" : v || void 0, D = u || "bottom", V = m.useMemo(() => ({
    getStyles: F,
    stickyHeader: L,
    striped: _,
    highlightOnHover: g,
    withColumnBorders: y,
    withRowBorders: w,
    captionSide: D
  }), [
    F,
    L,
    _,
    g,
    y,
    w,
    D
  ]);
  return /* @__PURE__ */ i.jsx(wS, {
    value: V,
    children: /* @__PURE__ */ i.jsx(ae, {
      component: "table",
      mod: [{
        withTableBorder: x,
        tabularNums: $
      }, M],
      ...F("table"),
      ...B,
      children: N || !!k && /* @__PURE__ */ i.jsx(_d, { data: k })
    })
  });
});
vt.classes = ea;
vt.varsResolver = hg;
vt.displayName = "@mantine/core/Table";
vt.Td = cg;
vt.Th = pl;
vt.Tr = Fa;
vt.Thead = lg;
vt.Tbody = dg;
vt.Tfoot = ug;
vt.Caption = fg;
vt.ScrollContainer = ac;
vt.DataRenderer = _d;
const [ES, Bd] = Qn("Tabs component was not found in the tree");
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
const Vd = ye((e) => {
  const t = ie("TabsList", null, e), { children: n, className: o, grow: r, justify: s, classNames: a, styles: c, style: l, mod: d, ...u } = t, p = Bd();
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
Vd.classes = ta;
Vd.displayName = "@mantine/core/TabsList";
const Hd = ye((e) => {
  const t = ie("TabsPanel", null, e), { children: n, className: o, value: r, classNames: s, styles: a, style: c, mod: l, keepMounted: d, ...u } = t, p = lh(), h = Bd();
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
      style: [c, v ? void 0 : { display: "none" }],
      props: t
    }),
    mod: [{ orientation: h.orientation }, l],
    role: "tabpanel",
    id: h.getPanelId(r),
    "aria-labelledby": h.getTabId(r),
    ...u,
    children: w
  });
});
Hd.classes = ta;
Hd.displayName = "@mantine/core/TabsPanel";
const qd = ye((e) => {
  const t = ie("TabsTab", null, e), { className: n, children: o, rightSection: r, leftSection: s, value: a, onClick: c, onKeyDown: l, disabled: d, color: u, style: p, classNames: h, styles: v, vars: g, mod: y, tabIndex: w, ...x } = t, C = Zo(), { dir: j } = Ci(), k = Bd(), N = a === k.value, L = (M) => {
    k.onChange(k.allowTabDeactivation && a === k.value ? null : a), c?.(M);
  }, O = {
    classNames: h,
    styles: v,
    props: t
  };
  return /* @__PURE__ */ i.jsxs(Sn, {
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
    __vars: { "--tabs-color": u ? mt(u, C) : void 0 },
    onKeyDown: Rp({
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
qd.classes = ta;
qd.displayName = "@mantine/core/TabsTab";
const xf = "Tabs.Tab or Tabs.Panel component was rendered with invalid value or without value", NS = {
  keepMounted: !0,
  keepMountedMode: "activity",
  orientation: "horizontal",
  loop: !0,
  activateTabWithKeyboard: !0,
  variant: "default",
  placement: "left"
}, mg = We((e, { radius: t, color: n, autoContrast: o }) => ({ root: {
  "--tabs-radius": Rt(t),
  "--tabs-color": mt(n, e),
  "--tabs-text-color": Gs(o, e) ? Gr({
    color: n,
    theme: e,
    autoContrast: o
  }) : void 0
} })), gt = ye((e) => {
  const t = ie("Tabs", NS, e), { defaultValue: n, value: o, onChange: r, orientation: s, children: a, loop: c, id: l, activateTabWithKeyboard: d, allowTabDeactivation: u, variant: p, color: h, radius: v, inverted: g, placement: y, keepMounted: w, keepMountedMode: x, classNames: C, styles: j, unstyled: k, className: N, style: L, vars: O, autoContrast: M, mod: $, attributes: T, ...B } = t, F = tn(l), _ = m.useRef(/* @__PURE__ */ new Set()), D = uw(), V = m.useCallback((P, z) => {
    const H = _.current;
    z && !H.has(P) ? (H.add(P), D()) : !z && H.has(P) && (H.delete(P), D());
  }, []), [R, E] = bt({
    value: o,
    defaultValue: n,
    finalValue: null,
    onChange: r
  }), I = Fe({
    name: "Tabs",
    props: t,
    classes: ta,
    className: N,
    style: L,
    classNames: C,
    styles: j,
    unstyled: k,
    attributes: T,
    vars: O,
    varsResolver: mg
  });
  return /* @__PURE__ */ i.jsx(ES, {
    value: {
      placement: y,
      value: R,
      orientation: s,
      id: F,
      loop: c,
      activateTabWithKeyboard: d,
      getTabId: ri(`${F}-tab`, xf),
      getPanelId: ri(`${F}-panel`, xf),
      onChange: E,
      allowTabDeactivation: u,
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
gt.classes = ta;
gt.varsResolver = mg;
gt.displayName = "@mantine/core/Tabs";
gt.Tab = qd;
gt.Panel = Hd;
gt.List = Vd;
const et = ye((e) => {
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
et.classes = Wt.classes;
et.displayName = "@mantine/core/TextInput";
function Ns(e, t) {
  for (const n of t) {
    if (n.value === e) return n;
    if (Array.isArray(n.children)) {
      const o = Ns(e, n.children);
      if (o) return o;
    }
  }
  return null;
}
function ii(e, t, n = []) {
  const o = Ns(e, t);
  return o ? !Array.isArray(o.children) || o.children.length === 0 ? [o.value] : (o.children.forEach((r) => {
    Array.isArray(r.children) && r.children.length > 0 ? ii(r.value, t, n) : n.push(r.value);
  }), n) : n;
}
function gg(e) {
  return e.reduce((t, n) => (Array.isArray(n.children) && n.children.length > 0 ? t.push(...gg(n.children)) : t.push(n.value), t), []);
}
function ic(e, t, n = []) {
  const o = [];
  for (const r of e) if (Array.isArray(r.children) && r.children.length > 0) {
    const s = ic(r.children, t, n);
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
function PS(e, t, n) {
  return n.length === 0 ? !1 : n.includes(e) ? !0 : ic(t, n).result.some((o) => o.value === e && o.checked);
}
const MS = bh(PS);
function TS(e, t, n) {
  return n.length === 0 ? !1 : ic(t, n).result.some((o) => o.value === e && o.indeterminate);
}
const RS = bh(TS);
function vg(e, t, n, o = {}) {
  return t.forEach((r) => {
    o[r.value] = r.value in e ? e[r.value] : r.value === n, Array.isArray(r.children) && vg(e, r.children, n, o);
  }), o;
}
function IS(e, t, n) {
  if (n) return e;
  const o = [];
  return e.forEach((r) => o.push(...ii(r, t))), Array.from(new Set(o));
}
function bg(e) {
  const t = [];
  for (const n of e)
    t.push(n.value), Array.isArray(n.children) && n.children.length > 0 && t.push(...bg(n.children));
  return t;
}
function yg({ initialSelectedState: e = [], expandedState: t, initialCheckedState: n = [], checkedState: o, initialExpandedState: r = {}, selectedState: s, multiple: a = !1, onNodeCollapse: c, onNodeExpand: l, onCheckedStateChange: d, onSelectedStateChange: u, onExpandedStateChange: p, onLoadChildren: h, checkStrictly: v = !1 } = {}) {
  const [g, y] = m.useState([]), [w, x] = bt({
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
  }), [L, O] = m.useState(null), M = m.useRef(/* @__PURE__ */ new Set()), $ = m.useRef(/* @__PURE__ */ new Set()), [T, B] = m.useState([]), [F, _] = m.useState({}), D = m.useCallback((K) => {
    x(vg(w, K, C)), N(IS(k, K, v)), y(K);
  }, [
    C,
    k,
    w,
    v
  ]), V = m.useCallback(async (K) => {
    if (h && !(M.current.has(K) || $.current.has(K))) {
      M.current.add(K), B(Array.from(M.current)), _((U) => {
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
        M.current.delete(K), B(Array.from(M.current));
      }
    }
  }, [h]), R = m.useCallback((K) => {
    if (!h) return;
    const U = Ns(K, g);
    U && U.hasChildren && !Array.isArray(U.children) && V(K);
  }, [
    h,
    g,
    V
  ]), E = m.useCallback((K) => {
    const U = {
      ...w,
      [K]: !w[K]
    };
    U[K] ? l?.(K) : c?.(K), U[K] && R(K), x(U);
  }, [
    c,
    l,
    w,
    R
  ]), I = m.useCallback((K) => {
    w[K] !== !1 && c?.(K), x({
      ...w,
      [K]: !1
    });
  }, [c, w]), P = m.useCallback((K) => {
    w[K] !== !0 && l?.(K), R(K), x({
      ...w,
      [K]: !0
    });
  }, [
    l,
    w,
    R
  ]), z = m.useCallback(() => {
    const K = { ...w };
    Object.keys(K).forEach((U) => {
      K[U] = !0, R(U);
    }), x(K);
  }, [w, R]), H = m.useCallback(() => {
    const K = { ...w };
    Object.keys(K).forEach((U) => {
      K[U] = !1;
    }), x(K);
  }, [w]), A = m.useCallback((K) => {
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
      const U = ii(K, g);
      N(Array.from(/* @__PURE__ */ new Set([...k, ...U])));
    }
  }, [
    g,
    k,
    v
  ]), ue = m.useCallback((K) => {
    if (v) N(k.filter((U) => U !== K));
    else {
      const U = ii(K, g);
      N(k.filter((Y) => !U.includes(Y)));
    }
  }, [
    g,
    k,
    v
  ]), fe = m.useCallback(() => {
    N(v ? bg(g) : gg(g));
  }, [g, v]), Ee = m.useCallback(() => {
    N([]);
  }, []), te = m.useCallback(() => v ? k.map((K) => {
    const U = Ns(K, g);
    return {
      checked: !0,
      indeterminate: !1,
      value: K,
      hasChildren: U ? Array.isArray(U.children) && U.children.length > 0 || !!U.hasChildren : !1
    };
  }) : ic(g, k).result, [
    v,
    k,
    g
  ]), G = m.useCallback((K) => v ? k.includes(K) : MS(K, g, k), [
    v,
    k,
    g
  ]), ce = m.useCallback((K) => v ? !1 : RS(K, g, k), [
    v,
    k,
    g
  ]), he = m.useCallback((K) => T.includes(K), [T]), ve = m.useCallback((K) => F[K] || null, [F]), ee = m.useCallback((K) => {
    $.current.delete(K), _((U) => {
      if (!(K in U)) return U;
      const Y = { ...U };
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
    expandAllNodes: z,
    collapseAllNodes: H,
    setExpandedState: x,
    checkNode: se,
    uncheckNode: ue,
    checkAllNodes: fe,
    uncheckAllNodes: Ee,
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
    w,
    C,
    k,
    L,
    D,
    E,
    I,
    P,
    z,
    H,
    x,
    se,
    ue,
    fe,
    Ee,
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
function AS(e, t, n) {
  const o = Ns(t, e);
  if (!o || !o.children) return !1;
  function r(s) {
    for (const a of s)
      if (a.value === n || a.children && r(a.children)) return !0;
    return !1;
  }
  return r(o.children);
}
function LS(e, t, n, o) {
  const r = t.getBoundingClientRect(), s = e.clientY - r.top, a = r.height;
  return n ? o ? s < a * 0.5 ? "before" : "inside" : s < a * 0.25 ? "before" : s > a * 0.75 ? "after" : "inside" : s < a * 0.5 ? "before" : "after";
}
const $S = {
  elementProps: {},
  dragHandleProps: void 0
};
function DS({ nodeValue: e, hasChildren: t, isExpanded: n, data: o, onDragDrop: r, dragStateRef: s, allowDrop: a, withDragHandle: c }) {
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
        if (!w || w === e || AS(o, w, e)) return;
        const x = y.currentTarget, C = LS(y, x, t, n);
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
        C && C.removeAttribute("data-drag-over"), s.current.draggedValue = null, s.current.currentDropTarget = null, c && d(!1);
      }
    },
    dragHandleProps: c ? { onMouseDown: () => d(!0) } : void 0
  } : $S;
}
function wf(e, t, n) {
  if (!e || !t) return [];
  const o = n.indexOf(e), r = n.indexOf(t), s = Math.min(o, r), a = Math.max(o, r);
  return n.slice(s, a + 1);
}
function OS(e, t) {
  for (let n = e; n && n !== t; ) {
    if (n.style.display === "none") return !1;
    n = n.parentElement;
  }
  return !0;
}
function Ud({ node: e, getStyles: t, rootIndex: n, controller: o, expandOnClick: r, selectOnClick: s, isSubtree: a, level: c = 1, renderNode: l, flatValues: d, allowRangeSelection: u, expandOnSpace: p, checkOnSpace: h, keepMounted: v, onDragDrop: g, allowDrop: y, withDragHandle: w, dragStateRef: x, data: C }) {
  const j = m.useRef(null), k = Array.isArray(e.children) && e.children.length > 0, N = !!e.hasChildren && !k, L = k || N, O = o.isNodeLoading(e.value), M = o.getNodeLoadError(e.value), $ = o.expandedState[e.value] || !1, T = (e.children || []).map((I) => /* @__PURE__ */ i.jsx(Ud, {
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
    withDragHandle: w,
    dragStateRef: x,
    data: C
  }, I.value)), { elementProps: B, dragHandleProps: F } = DS({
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
        const P = Au(I.currentTarget, "[role=treeitem]");
        P?.setAttribute("data-focus-ring", "true"), P?.focus();
      }
    }
    if (I.nativeEvent.code === "ArrowDown" || I.nativeEvent.code === "ArrowUp") {
      const P = Au(I.currentTarget, "[data-tree-root]");
      if (!P) return;
      I.stopPropagation(), I.preventDefault();
      const z = Array.from(P.querySelectorAll("[role=treeitem]")).filter((X) => OS(X, P)), H = z.indexOf(I.currentTarget);
      if (H === -1) return;
      const A = I.nativeEvent.code === "ArrowDown" ? H + 1 : H - 1, q = z[A];
      if (q?.setAttribute("data-focus-ring", "true"), q?.focus(), I.shiftKey) {
        const X = z[A];
        X && o.setSelectedState(wf(o.anchorNode, X.dataset.value, d));
      }
    }
    I.nativeEvent.code === "Space" && (p && (I.stopPropagation(), I.preventDefault(), o.toggleExpanded(e.value)), h && (I.stopPropagation(), I.preventDefault(), o.isNodeChecked(e.value) ? o.uncheckNode(e.value) : o.checkNode(e.value)));
  }, D = (I) => {
    I.stopPropagation(), u && I.shiftKey && o.anchorNode ? (o.setSelectedState(wf(o.anchorNode, e.value, d)), j.current?.focus()) : (r && o.toggleExpanded(e.value), s && o.select(e.value), j.current?.focus());
  }, V = o.selectedState.includes(e.value), R = {
    ...t("label"),
    onClick: D,
    "data-selected": V || void 0,
    "data-value": e.value,
    ...B
  }, E = $ && O && T.length === 0;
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
        loadError: M,
        elementProps: R,
        dragHandleProps: F
      }) : /* @__PURE__ */ i.jsx("div", {
        ...R,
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
            children: /* @__PURE__ */ i.jsx(ph, {
              size: 16,
              style: { marginInlineStart: 4 }
            })
          })
        })
      }),
      v && T.length > 0 ? /* @__PURE__ */ i.jsx(m.Activity, {
        mode: $ ? "visible" : "hidden",
        children: /* @__PURE__ */ i.jsx(ae, {
          component: "ul",
          role: "group",
          ...t("subtree"),
          "data-level": c,
          children: T
        })
      }) : $ && T.length > 0 && /* @__PURE__ */ i.jsx(ae, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": c,
        children: T
      })
    ]
  });
}
Ud.displayName = "@mantine/core/TreeNode";
var xg = {
  root: "m_f698e191",
  subtree: "m_75f3ecf",
  node: "m_f6970eb1",
  label: "m_dc283425",
  flatLine: "m_c03b303c",
  flatLineClosing: "m_bf7448d9"
};
function wg(e) {
  return e.reduce((t, n) => (t.push(n.value), n.children && t.push(...wg(n.children)), t), []);
}
const zS = {
  expandOnClick: !0,
  allowRangeSelection: !0,
  expandOnSpace: !0
}, jg = We((e, { levelOffset: t }) => ({ root: { "--level-offset": zt(t) } })), cc = ye((e) => {
  const t = ie("Tree", zS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: c, data: l, expandOnClick: d, tree: u, renderNode: p, selectOnClick: h, clearSelectionOnOutsideClick: v, allowRangeSelection: g, expandOnSpace: y, levelOffset: w, checkOnSpace: x, keepMounted: C, onDragDrop: j, allowDrop: k, withDragHandle: N, withLines: L, attributes: O, ref: M, ...$ } = t, T = yg(), B = u || T, F = m.useRef({
    draggedValue: null,
    currentDropTarget: null
  }), _ = Fe({
    name: "Tree",
    classes: xg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: O,
    vars: c,
    varsResolver: jg
  }), D = hy(() => v && B.clearSelected()), V = rt(M, D), R = m.useMemo(() => wg(l), [l]);
  m.useEffect(() => {
    B.initialize(l);
  }, [l]);
  const E = l.map((I, P) => /* @__PURE__ */ i.jsx(Ud, {
    node: I,
    getStyles: _,
    rootIndex: P,
    expandOnClick: d,
    selectOnClick: h,
    controller: B,
    renderNode: p,
    flatValues: R,
    allowRangeSelection: g,
    expandOnSpace: y,
    checkOnSpace: x,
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
cc.displayName = "@mantine/core/Tree";
cc.classes = xg;
cc.varsResolver = jg;
function FS(e) {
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
function Sg(e, t) {
  const { created: n = [], changed: o = [], removed: r = [] } = e ?? {}, s = (l) => t ? t.has(l) : !r.includes(l), a = n.find(s) ?? o.find(s), c = a ?? r[0] ?? n[0] ?? o[0];
  return { layerId: c, layerName: c && t?.get(c), canFocus: !!a };
}
function kg(e, t, n) {
  const { project: o, documentId: r, transaction: s, version: a, actor: c, source: l, recordedAt: d, operation: u } = e, p = FS(u);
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
    ...Sg(e, n),
    canUndo: t && c.kind === "agent" && (p === "applied" || p === "batchApplied")
  };
}
function _S(e, t) {
  return [t, ...e.filter(
    (n) => n.transaction !== t.transaction || n.documentId !== t.documentId || n.project !== t.project
  ).slice(0, 49)];
}
function BS(e, t, n) {
  const o = e.slice().reverse();
  if (t === n) return o;
  const r = [];
  for (const s of n) {
    if (t.includes(s) || o.some((a) => a.project === s.project && a.documentId === s.documentId && a.transaction === s.transaction)) break;
    r.push(s);
  }
  return r.concat(o).slice(0, 50);
}
function VS(e, t, n) {
  const o = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
  return e.map((a) => {
    const c = kg(a, !o.has(a.project), n?.(a));
    c.projectName = t.get(a.project), o.add(a.project);
    const l = r.get(a.project) ?? /* @__PURE__ */ new Set();
    if (c.layerId && l.has(c.layerId) && (c.canFocus = !1), (a.operation === "undo" || a.operation === "redo") && s.add(a.project), !s.has(a.project)) for (const d of a.removed) l.add(d);
    return r.set(a.project, l), c;
  });
}
function HS(e, t, n, o, r) {
  const s = e.filter((d) => d.project === t && d.documentId === n), a = new Map(s.map((d) => [d.transaction, d])), c = o?.sequence ?? 0, l = s.filter((d) => d.sequence > c).map((d, u) => kg(d, u === 0, r));
  if (o)
    for (let d = o.entries.length - 1; d >= 0 && l.length < 50; d--) {
      const u = o.entries[d], { transaction: p, position: h, actor: v, kind: g, recordedAt: y, operation: w, outcome: x } = u, C = a.get(p), j = l.length === 0;
      l.push({
        project: t,
        documentId: n,
        transaction: p,
        version: h,
        actor: v,
        kind: g,
        recordedAt: y,
        operation: C?.operation ?? w?.op,
        source: C?.source,
        ...Sg(x ?? C, r),
        canUndo: j && o.sequence === void 0 ? void 0 : j && v.kind === "agent" && (g === "applied" || g === "batchApplied")
      });
    }
  return l;
}
function qS(e) {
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
function jf(e) {
  return !e.includes("'") && !/[\r\n]/.test(e) ? `'${e}'` : JSON.stringify(e);
}
function Cg(e) {
  const t = ["mcp", "--workspace", e.workspace], n = JSON.stringify(
    { mcpServers: { assemblash: { command: e.executable, args: t } } },
    null,
    2
  ), o = [
    "[mcp_servers.assemblash]",
    `command = ${jf(e.executable)}`,
    `args = [${t.map(jf).join(", ")}]`
  ].join(`
`);
  return [
    { id: "json", title: f("agents.jsonTitle"), hint: f("agents.jsonHint"), text: n },
    { id: "codex", title: f("agents.codexTitle"), hint: f("agents.codexHint"), text: o },
    { id: "url", title: f("agents.urlTitle"), hint: f("agents.urlHint"), text: e.mcpUrl }
  ];
}
async function Eg(e) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(e);
    return;
  }
  const t = document.createElement("textarea");
  t.value = e, t.setAttribute("readonly", ""), t.style.position = "fixed", t.style.opacity = "0", document.body.append(t), t.select();
  const n = document.execCommand("copy");
  if (t.remove(), !n) throw new Error(f("agents.copyRefused"));
}
function US({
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
  const c = n === null ? [] : Cg(n);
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
          /* @__PURE__ */ i.jsx(Uu, { order: 2, size: "h2", m: 0, children: f("agents.dialogTitle") })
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
            /* @__PURE__ */ i.jsx(Uu, { order: 3, size: "h4", m: 0, children: l.title }),
            /* @__PURE__ */ i.jsxs(
              re,
              {
                size: "xs",
                variant: "light",
                className: "agent-copy",
                onClick: () => {
                  Eg(l.text).then(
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
function WS(e) {
  const t = document.createElement("div");
  t.dataset.island = "agents", document.body.append(t);
  const n = { current: null };
  qe("agents", t, /* @__PURE__ */ i.jsx(US, { host: e, controller: n }));
  async function o() {
    try {
      const s = await Xa();
      n.current?.(s);
    } catch (s) {
      const a = s instanceof _e ? s.message : String(s);
      e.say(f("agents.openError", { error: a }), "error");
      return;
    }
  }
  async function r() {
    try {
      const a = Cg(await Xa()).find((c) => c.id === "json");
      await Eg(a.text), e.say(f("agents.copied", { title: f("home.mcpConfig") }));
    } catch (s) {
      e.say(f("agents.copyError", { error: String(s) }), "error");
    }
  }
  return { open: o, copyConfig: r };
}
const Ng = [
  { id: "png", label: "PNG", detail: "export.pngDetail", icon: "ph-image" },
  { id: "svg", label: "SVG", detail: "export.svgDetail", icon: "ph-file-svg" },
  { id: "pdf", label: "PDF", detail: "export.pdfDetail", icon: "ph-file-pdf" },
  { id: "jpeg", label: "JPEG", detail: "export.jpegDetail", icon: "ph-file-jpg" },
  { id: "webp", label: "WebP", detail: "export.webpDetail", icon: "ph-file-image" }
];
function Pg(e) {
  return e === "jpeg" ? "jpg" : e;
}
const Sf = "original", xa = 90, _a = "raster", Ba = "canvas", kf = 25.4 / 72, wa = 0.1, KS = [
  { id: "raster", label: "export.pdfModeRaster", detail: "export.pdfModeRasterDetail", icon: "ph-image" },
  { id: "vector", label: "export.pdfModeVector", detail: "export.pdfModeVectorDetail", icon: "ph-bezier-curve" }
], GS = [
  { id: "canvas", label: "export.pageSizeCanvas", icon: "ph-frame-corners" },
  { id: "a4", label: "export.pageSizeA4", icon: "ph-file" },
  { id: "a3", label: "export.pageSizeA3", icon: "ph-files" },
  { id: "letter", label: "export.pageSizeLetter", icon: "ph-file-text" }
], YS = {
  a4: [210, 297],
  a3: [297, 420],
  letter: [215.9, 279.4]
};
function Fc(e, t) {
  const n = e.canvas.width, o = e.canvas.height, r = n > o;
  if (t === "canvas") {
    const y = n * kf, w = o * kf;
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
  const [s, a] = YS[t], c = r ? a : s, l = r ? s : a;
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
  const d = Math.min(c / n, l / o), u = n * d, p = o * d, h = Math.max(0, (c - u) / 2), v = Math.max(0, (l - p) / 2), g = h >= wa || v >= wa;
  return {
    pageSize: t,
    pageWidthMm: c,
    pageHeightMm: l,
    artworkWidthMm: u,
    artworkHeightMm: p,
    padXMm: g && h >= wa ? h : 0,
    padYMm: g && v >= wa ? v : 0,
    hasPadding: g,
    landscape: r
  };
}
function XS(e) {
  return Math.round(e * 10) / 10;
}
const JS = /^page\s+(\d+)(?:,\s*layer\s+([^:]+))?:\s*rasterized effect\s*\((.+)\)$/;
function ZS(e) {
  if (!e || e.length === 0) return [];
  const t = [];
  for (const n of e) {
    if (n.code !== "pdfVectorFallback") continue;
    const o = JS.exec(n.message.trim()), r = o ? Number(o[1]) : null, s = o?.[2]?.trim() || null, a = n.layerId ?? s, c = o?.[3]?.trim() || null, l = n.project ?? null;
    t.push({ page: r, layerId: a, project: l, reason: c, message: n.message });
  }
  return t;
}
function Cf(e) {
  const t = e.canvas.bleed;
  return t ? [t.top, t.right, t.bottom, t.left].some((n) => typeof n == "number" && n > 0) : !1;
}
function QS(e, t) {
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
        pdfMode: e.pdfMode ?? _a,
        pageSize: e.pageSize ?? Ba
      };
      return e.pageSet && (n.pages = e.pageSet), n;
    }
  }
}
function ek(e, t, n, o, r = !1) {
  if (e === "svg" && !r)
    return {
      url: my(t, Te(n)),
      filename: `${o}.svg`
    };
  const s = Pg(e);
  return { url: Ja(t, o, s), filename: `${o}.${s}` };
}
const _c = [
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
], tk = 60;
function nk(e) {
  return !e || e.pages.length === 0 ? null : {
    named: gy(e),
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
function ok(e, t) {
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
function ja(e) {
  const t = [...new Set(e)].sort((o, r) => o - r), n = [];
  for (let o = 0; o < t.length; o += 1) {
    const r = t[o];
    for (; t[o + 1] === t[o] + 1; ) o += 1;
    const s = t[o];
    n.push(r === s ? `${r}` : `${r}-${s}`);
  }
  return n.join(",");
}
function Ef(e, t) {
  return e.filter((n) => t.has(n.id)).map((n) => n.number);
}
function rk(e, t, n) {
  return e === "auto" ? t ? "all" : "this" : e === "set" ? t && n ? "set" : t ? "all" : "this" : e;
}
function sk(e, t, n, o) {
  return t === "all" ? [...e] : t === "selected" ? e.filter((r) => o.has(r.id)) : e.filter((r) => r.id === n);
}
function ak(e, t) {
  return new Set(e.filter((n) => t.has(n.id)).map((n) => n.id));
}
function Nf(e, t) {
  return t === null || e.length === 0 ? 1 : t / Math.max(...e.map((n) => Math.max(n.width, n.height)));
}
function Sa(e, t) {
  return {
    width: Math.max(1, Math.round(e.width * t)),
    height: Math.max(1, Math.round(e.height * t))
  };
}
function ik(e) {
  return e.some((t) => t.width !== e[0].width || t.height !== e[0].height);
}
function Mg(e, t) {
  const n = String(t.at(-1)?.number ?? 0).length;
  return e.slice(0, tk - 1 - n);
}
function ck(e, t, n) {
  const o = String(t.at(-1)?.number ?? 0).length, r = Mg(e, t);
  return t.map((s) => `${r}-${String(s.number).padStart(o, "0")}.${n}`);
}
function lk(e, t, n) {
  const o = e.pages.map((r) => r.id);
  return e.named ? {
    pageIds: t.map((r) => r.id),
    expectedPages: o,
    ...!n && t.length > 1 ? { separateFiles: !0 } : {}
  } : { expectedPages: o };
}
const dk = 144;
function uk(e, t) {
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
function fk({ text: e, retry: t }) {
  return /* @__PURE__ */ i.jsx(Xs, { id: "export-pages-error", color: "red", role: "alert", children: /* @__PURE__ */ i.jsxs(je, { justify: "space-between", gap: "sm", children: [
    /* @__PURE__ */ i.jsx(J, { size: "sm", children: e }),
    /* @__PURE__ */ i.jsx(re, { type: "button", size: "compact-sm", variant: "default", onClick: t, children: f("export.pagesRetry") })
  ] }) });
}
function pk(e) {
  const { pages: t, scope: n, selected: o } = e;
  return /* @__PURE__ */ i.jsxs(pe, { gap: "xs", children: [
    /* @__PURE__ */ i.jsx(J, { fw: 600, children: f("export.pages") }),
    /* @__PURE__ */ i.jsx(je, { id: "export-pages", role: "radiogroup", "aria-label": f("export.pages"), grow: !0, gap: "xs", onKeyDown: e.onKeyDown, children: e.options.map((r) => /* @__PURE__ */ i.jsx(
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
          et,
          {
            id: "export-range",
            label: f("export.range"),
            placeholder: `1-${t.length}`,
            value: e.range,
            error: e.problem ? uk(e.problem, t.length) : null,
            autoComplete: "off",
            onChange: (r) => e.onRange(r.currentTarget.value),
            style: { flex: "1 1 14rem" }
          }
        ),
        /* @__PURE__ */ i.jsx(J, { id: "export-selected-count", size: "sm", "aria-live": "polite", "data-count": o.size, children: Ke("export.selectedCount", o.size, { total: ge(t.length) }) })
      ] }),
      /* @__PURE__ */ i.jsx("div", { id: "export-page-list", role: "group", "aria-label": f("export.pagesSelected"), className: "export-page-list", children: t.map((r) => {
        const s = f("pages.pageName", { index: ge(r.number) }), a = Math.min(1, dk / Math.max(r.width, r.height));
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
const hk = {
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
function Pf(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function ro(e, t = "?") {
  return typeof e == "string" && e.length > 0 ? e : t;
}
function Mf(e) {
  return typeof e == "number" ? ge(e) : "?";
}
function Tg(e) {
  const t = hk[e.code];
  if (t) return f(t);
  const n = Pf(e.details);
  switch (e.code) {
    case "pageSetNotFound":
      return f("refusals.pageSetNotFound", { set: ro(n.name) });
    case "pageSetMalformed":
      return f("refusals.pageSetMalformed", { set: ro(n.set) });
    case "pageSetMemberMissing": {
      const r = (Array.isArray(n.missing) ? n.missing : []).map((s) => ro(Pf(s).name)).join(", ");
      return f("refusals.pageSetMemberMissing", { set: ro(n.set), names: r || "?" });
    }
    case "pageSetLoop": {
      const o = Array.isArray(n.chain) ? n.chain.map((r) => ro(r)) : [];
      return f("refusals.pageSetLoop", { set: o[0] ?? "?", chain: o.join(" → ") || "?" });
    }
    case "pageSetDuplicatePage": {
      const o = (r) => typeof r == "number" ? String(r + 1) : "?";
      return f("refusals.pageSetDuplicatePage", {
        set: ro(n.set),
        project: ro(n.project),
        first: o(n.first),
        second: o(n.second)
      });
    }
    case "projectNameNotFree":
      return f(
        n.reason === "unfinishedCopy" ? "refusals.projectNameUnfinishedCopy" : n.reason === "claimed" ? "refusals.projectNameClaimed" : "refusals.projectNameLeftovers",
        { project: ro(n.id) }
      );
    case "exportPageLimitExceeded":
    case "pdfPageLimitExceeded":
      return f("refusals.exportPageLimit", { count: Mf(n.pages), limit: Mf(n.limit) });
    case "exportPixelLimitExceeded":
    case "pdfPixelLimitExceeded":
      return f("refusals.exportPixelLimit");
    default:
      return null;
  }
}
const mk = 4294967295, gk = 65535, vk = 33, hl = 30, ml = 46, bk = Uint32Array.from({ length: 256 }, (e, t) => {
  let n = t;
  for (let o = 0; o < 8; o += 1) n = n & 1 ? n >>> 1 ^ 3988292384 : n >>> 1;
  return n >>> 0;
});
function yk(e) {
  let t = 4294967295;
  for (let n = 0; n < e.length; n += 1)
    t = bk[(t ^ e[n]) & 255] ^ t >>> 8;
  return (t ^ 4294967295) >>> 0;
}
function xk(e) {
  return e.reduce(
    (t, n) => t + hl + ml + 2 * n.name.length + n.data.size,
    22
  );
}
async function wk(e) {
  if (xk(e) > mk || e.length > gk)
    throw new RangeError("the files are too large for one ZIP");
  const t = [], n = [];
  let o = 0, r = 0;
  for (const a of e) {
    const c = new TextEncoder().encode(a.name), l = yk(new Uint8Array(await a.data.arrayBuffer())), d = (h, v) => {
      h.setUint16(v, 20, !0), h.setUint16(v + 8, vk, !0), h.setUint32(v + 10, l, !0), h.setUint32(v + 14, a.data.size, !0), h.setUint32(v + 18, a.data.size, !0), h.setUint16(v + 22, c.length, !0);
    }, u = new DataView(new ArrayBuffer(hl));
    u.setUint32(0, 67324752, !0), d(u, 4), t.push(u.buffer, c, a.data);
    const p = new DataView(new ArrayBuffer(ml));
    p.setUint32(0, 33639248, !0), p.setUint16(4, 20, !0), d(p, 6), p.setUint32(42, o, !0), n.push(p.buffer, c), o += hl + c.length + a.data.size, r += ml + c.length;
  }
  const s = new DataView(new ArrayBuffer(22));
  return s.setUint32(0, 101010256, !0), s.setUint16(8, e.length, !0), s.setUint16(10, e.length, !0), s.setUint32(12, r, !0), s.setUint32(16, o, !0), new Blob([...t, ...n, s.buffer], { type: "application/zip" });
}
const jk = 0.5;
function os(e, t = !1) {
  return {
    textAlign: "left",
    cursor: t ? "not-allowed" : "pointer",
    // A disabled choice must look disabled, not only act disabled (1.17.0).
    // The same factor applies in both themes: it dims the label and the box.
    opacity: t ? jk : 1,
    ...e ? {
      backgroundColor: "var(--color-accent-soft)",
      color: "var(--color-ink)",
      borderColor: "var(--color-accent)",
      boxShadow: "inset 3px 0 var(--color-accent)"
    } : {}
  };
}
function Sk(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Bc(e) {
  return e.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "assemblash-export";
}
function kk(e) {
  return e < 1024 ? f("export.bytes", { count: ge(e) }) : e < 1024 * 1024 ? `${ge(Math.round(e / 102.4) / 10)} KB` : `${ge(Math.round(e / (1024 * 1024) * 10) / 10)} MB`;
}
function rs(e) {
  return Ng.find((t) => t.id === e)?.label ?? e.toUpperCase();
}
function Tf(e) {
  return e instanceof _e ? Tg(e) ?? `${e.message} (${e.code})` : f("errors.unexpected", { message: String(e) });
}
function Et(e) {
  return ge(XS(e));
}
function Ck(e) {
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
function ss(e) {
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
const Rf = 3;
function Ek({ layout: e, page: t, note: n }) {
  const c = e.pageWidthMm > 0 && e.pageHeightMm > 0 ? Math.min(44 / e.pageWidthMm, 36 / e.pageHeightMm) : 1, l = Math.max(4, e.pageWidthMm * c), d = Math.max(4, e.pageHeightMm * c), u = (52 - l) / 2, p = (44 - d) / 2, h = Math.max(2, e.artworkWidthMm * c), v = Math.max(2, e.artworkHeightMm * c), g = (52 - h) / 2, y = (44 - v) / 2, w = e.pageSize === "canvas" ? f("export.pagePreviewCanvasSize", {
    width: Et(e.pageWidthMm),
    height: Et(e.pageHeightMm),
    ptWidth: ge(t.width),
    ptHeight: ge(t.height)
  }) : f("export.pagePreviewSize", {
    width: Et(e.pageWidthMm),
    height: Et(e.pageHeightMm)
  }), x = e.hasPadding ? e.padYMm > 0 ? f("export.pagePreviewPadVertical", {
    width: Et(e.artworkWidthMm),
    height: Et(e.artworkHeightMm),
    pad: Et(e.padYMm)
  }) : f("export.pagePreviewPadHorizontal", {
    width: Et(e.artworkWidthMm),
    height: Et(e.artworkHeightMm),
    pad: Et(e.padXMm)
  }) : f("export.pagePreviewExact");
  return /* @__PURE__ */ i.jsx(Xt, { id: "export-page-preview", "data-has-padding": e.hasPadding ? "true" : "false", withBorder: !0, p: "xs", style: {
    backgroundColor: "var(--color-surface-subtle)",
    color: "var(--color-ink)",
    borderColor: "var(--color-line)"
  }, children: /* @__PURE__ */ i.jsxs(je, { gap: "sm", align: "center", wrap: "nowrap", children: [
    /* @__PURE__ */ i.jsxs("svg", { width: 52, height: 44, viewBox: "0 0 52 44", role: "img", "aria-label": f("export.pagePreviewAlt"), style: { flexShrink: 0 }, children: [
      /* @__PURE__ */ i.jsx("rect", { x: u, y: p, width: l, height: d, fill: "#ffffff", stroke: "var(--color-line-strong)", strokeWidth: 1, rx: 1 }),
      /* @__PURE__ */ i.jsx("rect", { x: g, y, width: h, height: v, fill: "var(--color-accent-soft)", stroke: "var(--color-accent)", strokeWidth: 1 })
    ] }),
    /* @__PURE__ */ i.jsxs(pe, { gap: 2, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ i.jsx(J, { id: "export-page-size-mm", size: "sm", fw: 600, children: w }),
      /* @__PURE__ */ i.jsx(J, { id: "export-page-padding", size: "xs", children: x }),
      n ? /* @__PURE__ */ i.jsx(J, { id: "export-page-mixed", size: "xs", children: n }) : null
    ] })
  ] }) });
}
function Nk({ host: e, controller: t }) {
  const [n, o] = m.useState("png"), [r, s] = m.useState(Sf), [a, c] = m.useState(xa), [l, d] = m.useState(!1), [u, p] = m.useState("auto"), [h, v] = m.useState({ status: "loading" }), [g, y] = m.useState(null), [w, x] = m.useState(/* @__PURE__ */ new Set()), [C, j] = m.useState(""), [k, N] = m.useState(null), [L, O] = m.useState(_a), [M, $] = m.useState(Ba), [T, B] = m.useState("assemblash-export"), [F, _] = m.useState(null), [D, V] = m.useState([]), [R, E] = m.useState(null), [I, P] = m.useState(!1), [z, H] = m.useState(!1), [A, q] = m.useState(null), [X, ne] = m.useState(null);
  Ae();
  const se = m.useRef(null), ue = m.useRef(0), fe = m.useRef(0), Ee = e.document(), te = e.pageSet(), G = n === "pdf", ce = n === "svg" || G && L === "vector", he = _c.find((W) => W.id === r) ?? _c[0], ve = h.status === "ready" ? h.list : null, ee = ve !== null && ve.pages.length > 1, K = rk(u, G, te !== null), U = K === "set" && te !== null, Y = U || !ve ? null : ee ? sk(ve.pages, K === "set" ? "all" : K, g, w) : [...ve.pages], oe = Y?.[0] ?? (Ee ? { width: Ee.canvas.width, height: Ee.canvas.height } : null), Pe = oe ? { canvas: { width: oe.width, height: oe.height } } : null, De = Y !== null && ik(Y), we = Y ? Y.some((W) => W.bleed) || !ee && Ee !== null && Cf(Ee) : Ee !== null && Cf(Ee), ke = !G && Y !== null && Y.length > 1, st = G && Pe ? Fc(Pe, M) : null, Ve = ee && K === "selected" ? k ?? (w.size === 0 ? { kind: "empty", value: "" } : null) : null, Se = h.status !== "ready" || Ve !== null || Y !== null && Y.length === 0;
  function jt(W) {
    const xe = Y?.length ? Y : oe ? [oe] : [];
    return ce ? 1 : Nf(xe, W);
  }
  function Oe() {
    se.current && URL.revokeObjectURL(se.current), se.current = null, ne(null), E(null), _(null), V([]);
  }
  function tt() {
    ue.current += 1, P(!1), Oe();
  }
  async function bn(W, xe, ze) {
    fe.current += 1;
    const Rn = fe.current;
    v({ status: "loading" });
    try {
      const Q = nk(await Fp(W));
      if (Rn !== fe.current) return;
      const le = Q?.pages ?? [], ht = e.document()?.id, Yt = le.find((He) => He.id === xe) ?? le.find((He) => He.id === ht) ?? le[0] ?? null, Le = ak(le, ze);
      y(Yt?.id ?? null), x(Le), j(ja(Ef(le, Le))), N(null), v({ status: "ready", list: Q });
    } catch (Q) {
      Rn === fe.current && v({ status: "failed", text: Tf(Q) });
    }
  }
  function It(W) {
    W !== K && (tt(), p(W), W === "selected" && ve && w.size === 0 && g && rn(/* @__PURE__ */ new Set([g])));
  }
  function rn(W) {
    x(W), j(ve ? ja(Ef(ve.pages, W)) : ""), N(null);
  }
  function At(W, xe) {
    tt();
    const ze = new Set(w);
    xe ? ze.add(W) : ze.delete(W), rn(ze);
  }
  function no(W) {
    if (tt(), j(W), !ve) return;
    const xe = ok(W, ve.pages.length);
    N(xe.ok ? null : xe.problem), xe.ok ? x(new Set(xe.numbers.map((ze) => ve.pages[ze - 1].id))) : xe.problem.kind === "empty" && x(/* @__PURE__ */ new Set());
  }
  function oo() {
    if (!oe || !Pe) return f("export.noProject");
    if (h.status === "loading") return f("export.pagesLoading");
    if (h.status === "failed") return "";
    if (U && te)
      return L === "vector" ? f("export.pageSetVectorSummary", { count: ge(te.count), set: te.set }) : f("export.pageSetSummary", { count: ge(te.count), set: te.set });
    if (Ve || Y && Y.length === 0) return f("export.noPages");
    if (ke && Y) {
      const Le = ck(Bc(T), Y, Pg(n)), He = Le.length > Rf ? `${Le.slice(0, Rf - 1).join(", ")} … ${Le.at(-1)}` : Le.join(", ");
      return `${Ke("export.batchSummary", Le.length, { format: rs(n), pages: ja(Y.map((Je) => Je.number)) })} ${He}`;
    }
    const W = Sa(oe, jt(he.longEdge)), xe = `${ge(W.width)} × ${ge(W.height)}`;
    if (n === "svg") return `${xe} · ${f("export.svgSummary")}`;
    if (!G) return `${xe} · ${f("export.imageSummary", { format: rs(n) })}`;
    const ze = Fc(Pe, M), Rn = Et(ze.pageWidthMm), Q = Et(ze.pageHeightMm), le = L === "vector" ? f("export.vectorPdfSummary", { width: Rn, height: Q }) : f("export.rasterPdfSummary", { pixels: xe, width: Rn, height: Q }), ht = Y ?? null;
    return ht ? `${ee ? Ke("export.pdfPagesNumbered", ht.length, { pages: ja(ht.map((Le) => Le.number)) }) : Ke("export.pdfPages", ht.length)} · ${le}` : le;
  }
  m.useEffect(() => {
    const W = () => {
      const xe = e.document(), ze = e.project();
      if (!xe || !ze) {
        e.say(f("export.projectRequired"), "error");
        return;
      }
      tt(), B(Bc(xe.name ?? ze)), o("png"), s(Sf), c(xa), d(!1), p("auto"), O(_a), $(Ba), q(ze), H(!0), bn(ze, xe.id, /* @__PURE__ */ new Set());
    };
    return t.current = W, window.addEventListener("assemblash:export-open", W), () => {
      window.removeEventListener("assemblash:export-open", W), t.current = null, se.current && URL.revokeObjectURL(se.current);
    };
  }, [t, e]);
  function at(W) {
    W !== n && (tt(), o(W), W === "pdf" && s("original"));
  }
  async function Gt(W) {
    if (W.preventDefault(), I || Se || !W.currentTarget.reportValidity()) return;
    const xe = e.document();
    if (!A || !xe || !oe) return;
    if (e.project() !== A) {
      Tn();
      return;
    }
    const ze = jt(he.longEdge), Rn = Sa(oe, ze), Q = rs(n), le = Bc(T);
    B(le);
    const ht = ke && Y ? Mg(le, Y) : le, Yt = {
      ...QS({
        format: n,
        quality: a,
        pageSet: U && te ? te.set : null,
        pdfMode: L,
        pageSize: M
      }),
      ...G && l && we ? { print: !0 } : {},
      ...ve && Y ? lk(ve, Y, G) : {}
    }, Le = n === "svg" && !ve?.named;
    n === "svg" && (Yt.format = "svg");
    const He = ek(n, A, xe, ht, !Le);
    tt();
    const Je = ue.current, Ue = () => Je !== ue.current;
    P(!0), await e.guard(f("export.openButton"), async () => {
      if (!Ue())
        try {
          const Me = Le ? { path: "", ...Rn, bytes: 0 } : await vy(A, ht, ze, Yt), Ye = Me.files && Me.files.length > 1 ? Me.files : null, Lt = Ye ? Ye.length : G && Me.pages !== void 0 ? Me.pages : null;
          if (Lt !== null ? e.say(Ke("export.exportedCount", Lt, { format: Q })) : Le || e.say(f("export.exported", { width: ge(Me.width), height: ge(Me.height), format: Q })), Ue()) return;
          let sn, ar = He.filename;
          if (Ye) {
            const ir = [];
            for (const Cc of Ye) {
              const ga = Cc.path.slice(Cc.path.lastIndexOf("/") + 1), Tu = ga.lastIndexOf(".");
              if (ir.push({ name: ga, data: await Za(Ja(A, ga.slice(0, Tu), ga.slice(Tu + 1)), Cc) }), Ue()) return;
            }
            sn = await wk(ir), ar = `${ht}.zip`;
          } else
            sn = Le ? await Ni(He.url) : await Za(He.url, Me);
          if (Ue()) return;
          se.current = URL.createObjectURL(sn), ne({ url: se.current, filename: ar }), V(ZS(Me.warnings).map((ir) => (
            // Only a page set has pages of more than one project.
            U || ir.project !== A ? ir : { ...ir, project: null }
          )));
          const kc = kk(Le || Ye ? sn.size : Me.bytes);
          E(Ye ? Ke("export.readyFiles", Ye.length, { format: Q, size: kc }) : Lt !== null ? Ke("export.readyCount", Lt, { format: Q, size: kc }) : `${ge(Me.width)} × ${ge(Me.height)} ${f("export.ready", { format: Q, size: kc })}`), Le && e.say(f("export.exported", { width: ge(Me.width), height: ge(Me.height), format: Q }));
        } catch (Me) {
          throw Ue() || (_({ code: Me instanceof _e ? Me.code : "unexpected", text: Tf(Me) }), Me instanceof _e && (Me.code === "pageListChanged" || Me.code === "noSuchPage") && await bn(A, g, w)), Me;
        }
    }), Ue() || P(!1);
  }
  const Mo = U && te ? te.count : Y?.length ?? 1, sr = I ? Mo > 1 ? f("export.renderingPages", { count: ge(Mo) }) : f("export.renderingSize", (() => {
    const W = oe ? Sa(oe, jt(he.longEdge)) : { width: 0, height: 0 };
    return { width: ge(W.width), height: ge(W.height) };
  })()) : R ?? oo(), To = ee && ve ? [
    { id: "this", icon: "ph-file", label: f("export.pagesCurrent", { page: ge(ve.pages.find((W) => W.id === g)?.number ?? 1) }) },
    { id: "selected", icon: "ph-check-square", label: f("export.pagesSelected") },
    { id: "all", icon: "ph-files", label: Ke("export.pagesAll", ve.pages.length) }
  ] : [{ id: "this", icon: "ph-file", label: f("export.pagesThis") }];
  G && te && To.push({ id: "set", icon: "ph-stack", label: f("export.pagesSet", { count: ge(te.count), set: te.set }) });
  const Tn = () => {
    fe.current += 1, H(!1), tt();
  };
  return /* @__PURE__ */ i.jsx(pt, { id: "export-dialog", "data-state": z ? "open" : "closed", opened: z, onClose: Tn, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, children: /* @__PURE__ */ i.jsx("div", { className: "export-mantine-root", children: /* @__PURE__ */ i.jsx("form", { id: "export-form", onSubmit: (W) => {
    Gt(W);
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
              at(W), s(xe), c(xa), d(!1), u === "set" && p("auto"), O(_a), $(Ba), tt();
            },
            children: [
              rs(W),
              " · ",
              ze
            ]
          },
          W + xe
        ))
      ] }),
      /* @__PURE__ */ i.jsx(J, { fw: 600, children: f("export.format") }),
      /* @__PURE__ */ i.jsx(Fn, { id: "export-formats", role: "radiogroup", "aria-label": f("export.format"), cols: { base: 2, xs: 3, md: 5 }, spacing: "xs", onKeyDown: ss, children: Ng.map((W) => /* @__PURE__ */ i.jsx(Xt, { component: "button", type: "button", "data-format": W.id, role: "radio", "aria-checked": n === W.id, withBorder: !0, p: "xs", style: os(n === W.id), onClick: () => at(W.id), children: /* @__PURE__ */ i.jsxs(pe, { gap: 4, children: [
        /* @__PURE__ */ i.jsxs(je, { gap: "xs", children: [
          /* @__PURE__ */ i.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ i.jsx("b", { children: W.label })
        ] }),
        /* @__PURE__ */ i.jsx(J, { size: "xs", children: f(W.detail) })
      ] }) }, W.id)) })
    ] }),
    z && h.status === "failed" && A ? /* @__PURE__ */ i.jsx(fk, { text: h.text, retry: () => {
      tt(), bn(A, g ?? Ee?.id ?? null, w);
    } }) : null,
    z && A && To.length > 1 ? /* @__PURE__ */ i.jsx(
      pk,
      {
        project: A,
        pages: ve?.pages ?? [],
        options: To,
        scope: ee || K === "set" ? K : "this",
        selected: w,
        range: C,
        problem: Ve,
        choiceStyle: os,
        onKeyDown: ss,
        onScope: It,
        onToggle: At,
        onRange: no
      }
    ) : null,
    n === "pdf" ? /* @__PURE__ */ i.jsxs(pe, { gap: "xs", children: [
      /* @__PURE__ */ i.jsx(J, { fw: 600, children: f("export.pdfMode") }),
      /* @__PURE__ */ i.jsx(Fn, { id: "export-pdf-mode", role: "radiogroup", "aria-label": f("export.pdfMode"), cols: 2, spacing: "xs", onKeyDown: ss, children: KS.map((W) => /* @__PURE__ */ i.jsx(Xt, { component: "button", type: "button", "data-pdf-mode": W.id, role: "radio", "aria-checked": L === W.id, withBorder: !0, p: "xs", style: os(L === W.id), onClick: () => {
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
      /* @__PURE__ */ i.jsx(Fn, { id: "export-page-size", role: "radiogroup", "aria-label": f("export.pageSize"), cols: { base: 2, xs: 4 }, spacing: "xs", onKeyDown: ss, children: GS.map((W) => {
        const xe = Pe ? Fc(Pe, W.id) : null;
        return /* @__PURE__ */ i.jsx(Xt, { component: "button", type: "button", "data-page-size": W.id, role: "radio", "aria-checked": M === W.id, withBorder: !0, p: "xs", style: os(M === W.id), onClick: () => {
          tt(), $(W.id);
        }, children: /* @__PURE__ */ i.jsxs(pe, { gap: 4, children: [
          /* @__PURE__ */ i.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
            /* @__PURE__ */ i.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ i.jsx("b", { children: f(W.label) })
          ] }),
          /* @__PURE__ */ i.jsx(J, { size: "xs", children: xe ? f("export.pageSizeMm", { width: Et(xe.pageWidthMm), height: Et(xe.pageHeightMm) }) : "" })
        ] }) }, W.id);
      }) }),
      st && oe ? /* @__PURE__ */ i.jsx(
        Ek,
        {
          layout: st,
          page: oe,
          note: De && Y ? f("export.pagesMixed", { page: ge(Y[0].number) }) : null
        }
      ) : null
    ] }) : null,
    /* @__PURE__ */ i.jsxs(pe, { id: "export-resolution-row", "aria-disabled": ce, gap: "xs", children: [
      /* @__PURE__ */ i.jsx(J, { fw: 600, children: f("export.resolution") }),
      /* @__PURE__ */ i.jsx(je, { id: "export-options", role: "radiogroup", "aria-label": f("export.resolution"), "aria-disabled": ce, grow: !0, onKeyDown: ss, children: _c.map((W) => {
        const xe = oe ? Sa(oe, Nf(Y?.length ? Y : [oe], W.longEdge)) : null;
        return /* @__PURE__ */ i.jsx(Xt, { component: "button", type: "button", "data-resolution": W.id, disabled: ce, role: "radio", "aria-checked": r === W.id && !ce, withBorder: !0, p: "xs", style: os(r === W.id && !ce, ce), onClick: () => {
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
    n === "jpeg" ? /* @__PURE__ */ i.jsx(Rr, { id: "export-quality", label: f("export.quality"), description: f("export.qualityHint"), value: a, min: 1, max: 100, step: 1, clampBehavior: "strict", allowDecimal: !1, required: !0, onChange: (W) => {
      tt(), c(typeof W == "number" ? W : Number(W) || xa);
    } }) : null,
    n === "pdf" && we ? /* @__PURE__ */ i.jsx(gn, { id: "export-print", label: f("export.print"), description: f("export.printHint"), checked: l, onChange: (W) => {
      tt(), d(W.currentTarget.checked);
    } }) : null,
    /* @__PURE__ */ i.jsx(et, { id: "export-name", label: f("export.fileName"), value: T, onChange: (W) => {
      tt(), B(W.currentTarget.value);
    }, pattern: "[A-Za-z0-9_-]+", maxLength: 60, required: !0 }),
    D.length > 0 ? /* @__PURE__ */ i.jsx(Xt, { id: "export-warnings", role: "status", "aria-label": f("export.warningsLabel"), withBorder: !0, p: "sm", style: {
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
          children: Ck(W)
        },
        `${W.page ?? ""}-${W.project ?? ""}-${W.layerId ?? ""}-${xe}`
      )) })
    ] }) }) : null,
    F ? /* @__PURE__ */ i.jsx(J, { id: "export-error", role: "alert", c: "red", fw: 500, "data-error-code": F.code, children: F.text }) : null,
    /* @__PURE__ */ i.jsxs("div", { className: "export-footer", children: [
      /* @__PURE__ */ i.jsx(J, { id: "export-summary", "aria-live": "polite", size: "sm", fw: 500, children: sr }),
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
          I ? f("export.rendering") : f("export.confirm", { format: rs(n) })
        ] })
      ] })
    ] })
  ] }) }) }) });
}
function Pk(e) {
  const t = Sk("export-dialog-mount"), n = { current: null };
  return qe("export", t, /* @__PURE__ */ i.jsx(Nk, { host: e, controller: n })), { open: () => {
    n.current ? n.current() : queueMicrotask(() => n.current?.());
  } };
}
function If(e, t, n) {
  const o = n * Math.PI / 180, r = Math.sin(o), s = Math.cos(o);
  return { x: e * s - t * r, y: e * r + t * s };
}
function Wd(e) {
  const t = e.rotation * Math.PI / 180, n = Math.abs(Math.sin(t)), o = Math.abs(Math.cos(t)), r = e.width * o + e.height * n, s = e.width * n + e.height * o, a = e.x + e.width / 2, c = e.y + e.height / 2;
  return {
    x: a - r / 2,
    y: c - s / 2,
    width: r,
    height: s
  };
}
function lc(e) {
  if (e.length === 0) return { x: 0, y: 0, width: 0, height: 0 };
  const t = e.map(Wd), n = Math.min(...t.map((a) => a.x)), o = Math.min(...t.map((a) => a.y)), r = Math.max(...t.map((a) => a.x + a.width)), s = Math.max(...t.map((a) => a.y + a.height));
  return { x: n, y: o, width: r - n, height: s - o };
}
function Rg(e, t) {
  const n = e.width ?? 0, o = e.height ?? 0;
  if (!(n > 0) || !(o > 0)) return { width: 300, height: 200 };
  const r = Math.min(t.width / n, t.height / o, 1);
  return {
    width: Math.max(1, Math.round(n * r)),
    height: Math.max(1, Math.round(o * r))
  };
}
function Ig(e, t, n, o = !1) {
  const r = n.width / (o ? t.width : Math.max(1, t.width)), s = n.height / (o ? t.height : Math.max(1, t.height)), a = n.x + (e.x + e.width / 2 - t.x) * r, c = n.y + (e.y + e.height / 2 - t.y) * s, l = o ? e.width * r : Math.max(1, e.width * r), d = o ? e.height * s : Math.max(1, e.height * s);
  return {
    x: a - l / 2,
    y: c - d / 2,
    width: l,
    height: d
  };
}
function Vc(e) {
  const t = new DataView(new ArrayBuffer(8));
  return t.setFloat64(0, e), t.setBigUint64(0, t.getBigUint64(0) + 1n), t.getFloat64(0);
}
function Mk(e, t, n, o, r, s, a = [e]) {
  if (![e.x, e.y, e.width, e.height, t, o, r].every(Number.isFinite)) return null;
  const c = n.includes("e") ? 1 : n.includes("w") ? -1 : 0, l = n.includes("s") ? 1 : n.includes("n") ? -1 : 0, d = If(o, r, -t), u = c * d.x * (s.centre ? 2 : 1), p = l * d.y * (s.centre ? 2 : 1);
  if (u === 0 && p === 0) return { ...e };
  if (!(e.width > 0 && e.height > 0) || a.length === 0 || a.some((M) => !Number.isFinite(M.width) || !Number.isFinite(M.height) || M.width <= 0 || M.height <= 0)) return null;
  const h = 1 + u / e.width, v = 1 + p / e.height;
  if (![h, v].every(Number.isFinite)) return null;
  const g = Math.max(...a.map((M) => Math.min(1, M.width) / M.width)), y = Math.max(...a.map((M) => Math.min(1, M.height) / M.height));
  let w, x;
  if (s.ratio) {
    const M = c && l ? Math.abs(h - 1) >= Math.abs(v - 1) ? h : v : c ? h : v;
    w = x = Math.max(M, g, y);
  } else
    w = c ? Math.max(h, g) : 1, x = l ? Math.max(v, y) : 1;
  for (let M = 0; M < 4; M += 1) {
    const $ = a.some((B) => B.width * w < Math.min(1, B.width)), T = a.some((B) => B.height * x < Math.min(1, B.height));
    if (!$ && !T) break;
    s.ratio ? w = x = Vc(w) : ($ && (w = Vc(w)), T && (x = Vc(x)));
  }
  if (w === 1 && x === 1) return { ...e };
  const C = e.width * w, j = e.height * x, k = If(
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
  return a.some((M) => {
    const $ = M.width * L, T = M.height * O;
    return !Number.isFinite($) || !Number.isFinite(T) || $ < Math.min(1, M.width) || T < Math.min(1, M.height);
  }) ? null : N;
}
function Tk(e, t) {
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
function Rk(e, t, n) {
  const o = (e.transform.rotation ?? 0) * Math.PI / 180, r = Math.cos(o), s = Math.sin(o), a = e.transform.flipHorizontal ? -1 : 1, c = e.transform.flipVertical ? -1 : 1, l = (n.width - t.width) / 2, d = (n.height - t.height) / 2, u = n.x - t.x, p = n.y - t.y;
  if (e.type === "text" || e.type === "group") {
    const k = r * a * l - s * c * d, N = s * a * l + r * c * d, L = e.type === "group" && (a < 0 || c < 0), O = [1, 0, 0, 1, u + (L ? 0 : l) - k, p + (L ? 0 : d) - N];
    return O.every(Number.isFinite) ? O : null;
  }
  const h = n.width / t.width, v = n.height / t.height, g = r * r * h + s * s * v, y = r * s * (h - v), w = s * s * h + r * r * v, x = t.x + t.width / 2, C = t.y + t.height / 2, j = [g, y, y, w, n.x + n.width / 2 - g * x - y * C, n.y + n.height / 2 - y * x - w * C];
  return j.every(Number.isFinite) ? j : null;
}
class Ag {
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
function Ik(e, t, n, o) {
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
    const g = (w) => Math.hypot(w.clientX - d.x, w.clientY - d.y) > 3, y = (w) => {
      const x = Math.min(l.right, Math.max(l.left, w.clientX)), C = Math.min(l.bottom, Math.max(l.top, w.clientY));
      return {
        left: Math.min(d.x, x),
        top: Math.min(d.y, C),
        right: Math.max(d.x, x),
        bottom: Math.max(d.y, C)
      };
    };
    window.addEventListener("pointermove", (w) => {
      if (w.pointerId !== a.pointerId || !h && !g(w)) return;
      if (!c || !n()) return v();
      h || (h = document.createElement("div"), h.className = "selection-marquee", t.append(h));
      const x = y(w);
      h.style.left = `${100 * (x.left - l.left) / l.width}%`, h.style.top = `${100 * (x.top - l.top) / l.height}%`, h.style.width = `${100 * (x.right - x.left) / l.width}%`, h.style.height = `${100 * (x.bottom - x.top) / l.height}%`;
    }, p), window.addEventListener("pointerup", (w) => {
      if (w.pointerId !== a.pointerId || (v(), w.button !== 0 || !n())) return;
      if (!h && !g(w)) {
        s(document.elementFromPoint(w.clientX, w.clientY)) && o([], !1);
        return;
      }
      if (!c) return;
      const x = y(w), C = [...t.querySelectorAll(".layer-hitbox")].filter((j) => {
        const k = j.getBoundingClientRect();
        return k.right >= x.left && k.left <= x.right && k.bottom >= x.top && k.top <= x.bottom;
      }).map((j) => j.dataset.id).filter((j) => !!j);
      o(C, a.shiftKey);
    }, p), window.addEventListener("pointercancel", v, p), window.addEventListener("blur", v, p), window.addEventListener("wheel", v, { ...p, capture: !0, passive: !0 }), window.addEventListener("pointerdown", v, { ...p, capture: !0 });
  }), () => r?.();
}
const Hc = ["context.duplicate", "context.lock", "context.unlock", "context.bringForward", "context.sendBackward", "context.delete"];
function Ak({ commands: e, protectedLayer: t }) {
  return Ae(), /* @__PURE__ */ i.jsx("div", { role: "group", "aria-label": f("editor.selectionTools"), className: "selection-tools float-surface", children: e.map((n) => {
    const o = t && (n.key === "context.lock" || n.key === "context.unlock"), r = f(o ? "layers.protectedMark" : n.key);
    return /* @__PURE__ */ i.jsx(er, { label: r, openDelay: 350, withArrow: !0, children: /* @__PURE__ */ i.jsx(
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
function Lk(e, t, n) {
  let o = 0;
  const r = () => {
    o = 0, e.style.pointerEvents = "";
    const c = t.querySelector(".handle-box")?.getBoundingClientRect(), l = e.firstElementChild;
    if (!c || !l) {
      e.hidden = !0;
      return;
    }
    e.hidden = !1;
    const d = t.getBoundingClientRect(), u = n(), p = d.left + u.left, h = d.left + t.clientWidth - u.right, v = d.top + u.top, g = d.top + t.clientHeight - u.bottom, { width: y, height: w } = l.getBoundingClientRect(), x = c.top - w - 46, C = c.bottom + 14, j = x >= v ? x : C;
    if (c.right <= p || c.left >= h || c.bottom <= v || c.top >= g || y > h - p || j + w > g) {
      e.hidden = !0;
      return;
    }
    const k = Math.max(p, Math.min(h - y, (c.left + c.right - y) / 2));
    e.style.left = `${Math.round(k - d.left)}px`, e.style.top = `${Math.round(j - d.top)}px`;
  }, s = () => {
    o || !e.firstElementChild || (e.style.pointerEvents = "none", o = requestAnimationFrame(r));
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
      const d = c.filter((u) => u.kind === "item" && Hc.includes(u.key));
      d.sort((u, p) => Hc.indexOf(u.key) - Hc.indexOf(p.key)), a = qe("selection-tools", e, /* @__PURE__ */ i.jsx(Ak, { commands: d, protectedLayer: l })), s();
    }
  };
}
const $k = 0.1, Dk = 8, Ok = [0.125, 0.1768, 0.25, 0.3536, 0.5, 0.7071, 1], zk = 2048, Fk = 4096, _k = 32;
function ci(e) {
  return Number.isFinite(e) ? Math.min(Dk, Math.max($k, e)) : 1;
}
function Lg(e, t, n = zk) {
  const o = Math.max(e.width, e.height), r = Ok, s = Number.isFinite(t) && t > 0 ? Math.min(1, t) : 1;
  let a = r.find((c) => c >= s - 1e-9) ?? 1;
  if (Number.isFinite(o) && o > 0 && o * a > n) {
    const c = r.filter((l) => o * l <= n);
    a = c.length > 0 ? c[c.length - 1] : Math.max(1e-4, Math.floor(n / o * 1e4) / 1e4);
  }
  return a;
}
function $g(e, t) {
  return Number.isFinite(t) && t > e * 1.001;
}
function Dg(e, t, n) {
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
function Og(e, t, n, o = 0, r = Fk) {
  if (![e.width, e.height, t.x, t.y, t.width, t.height, n].every(Number.isFinite) || e.width <= 0 || e.height <= 0 || t.width <= 0 || t.height <= 0 || n <= 0) return null;
  let s = Math.fround(Math.min(n, _k));
  const a = Math.min(e.width, t.x + t.width) - Math.max(0, t.x), c = Math.min(e.height, t.y + t.height) - Math.max(0, t.y);
  if (a <= 0 || c <= 0) return null;
  const l = Math.max(a, c) * s;
  if (l > r - 2 && (s = Math.fround(s * ((r - 2) / l))), !(s > 0)) return null;
  const d = (y, w, x) => {
    const C = Math.floor(x * s + 1e-9);
    if (C < 1) return null;
    const j = Math.min(C, Math.max(0, Math.floor(y * s + 1e-9))), k = Math.min(C, Math.max(0, Math.ceil((y + w) * s - 1e-9)));
    if (k <= j) return null;
    const N = Math.max(0, Math.floor((r - (k - j)) / 2)), L = Math.max(0, Math.min(Math.round(o), N));
    return { from: Math.max(0, j - L), to: Math.min(C, k + L) };
  }, u = d(t.x, t.width, e.width), p = d(t.y, t.height, e.height);
  if (!u || !p) return null;
  const h = (y, w, x) => {
    const C = y / s;
    let j = (w - y) / s;
    for (let k = 0; k < 8 && C + j > x; k += 1) j *= 1 - 2 ** -52;
    return C + j > x && (j = Math.max(0, x - C) * (1 - 2 ** -40)), { start: C, length: j };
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
function zg(e, t, n, o = 0) {
  const r = Math.max(0, t.x), s = Math.max(0, t.y), a = Math.min(n.width, t.x + t.width), c = Math.min(n.height, t.y + t.height);
  return e.x <= r + o && e.y <= s + o && e.x + e.w >= a - o && e.y + e.h >= c - o;
}
function Kd(e, t) {
  const n = e.width >= e.height, o = n ? e.width : e.height, r = Math.max(1, Math.round(o * t)), s = r / o;
  return {
    width: n ? r : e.width * s,
    height: n ? e.height * s : r,
    scale: s
  };
}
function Fg(e, t, n, o) {
  const r = Number.isFinite(o) && o > 0 ? o : 1, s = (d) => Math.floor(d * r + 1e-6) / r, a = (d, u, p, h) => {
    const v = Math.max(0, u - p - h), g = Math.max(0, v - Math.max(0, Math.min(n, v / 2))), y = d + p;
    return { before: Math.max(0, s(y + g) - y), after: s(g) };
  }, c = a(e.left, e.width, t.left, t.right), l = a(e.top, e.height, t.top, t.bottom);
  return { left: c.before, right: c.after, top: l.before, bottom: l.after };
}
function Bk(e, t, n, o) {
  const r = (s, a, c, l, d) => {
    const u = s + l;
    return { min: Math.min(u, s + a - d - c), max: u };
  };
  return {
    left: r(e.left, e.width, t.width, n.left + o.left, n.right + o.right),
    top: r(e.top, e.height, t.height, n.top + o.top, n.bottom + o.bottom)
  };
}
function Vk(e) {
  if (typeof e != "string") return !1;
  const t = /^v?(\d+)\.(\d+)\.(\d+)(?![\d.])/.exec(e.trim());
  if (!t) return !1;
  const [n, o, r] = [Number(t[1]), Number(t[2]), Number(t[3])];
  return n !== 1 ? n > 1 : o !== 16 ? o > 16 : r >= 1;
}
function Hk(e) {
  const t = [137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82];
  if (e.length < 24 || t.some((o, r) => e[r] !== o)) return null;
  const n = (o) => (e[o] << 24 | e[o + 1] << 16 | e[o + 2] << 8 | e[o + 3]) >>> 0;
  return { width: n(16), height: n(20) };
}
function Af(e, t) {
  return Math.abs(e.width - t.width) <= 1 && Math.abs(e.height - t.height) <= 1;
}
const qk = "Aa Bb 0123", dr = /* @__PURE__ */ new Map(), gl = /* @__PURE__ */ new WeakMap(), vl = /* @__PURE__ */ new WeakSet();
function Uk(e) {
  let t = dr.get(e);
  if (!t && (t = Ni(e).catch((n) => {
    throw dr.delete(e), n;
  }), dr.set(e, t), dr.size > 64)) {
    const n = dr.keys().next().value;
    n && dr.delete(n);
  }
  return t;
}
function bl(e) {
  for (const t of e.querySelectorAll("img[data-font-specimen]")) {
    const n = gl.get(t);
    n && URL.revokeObjectURL(n), gl.delete(t), vl.add(t), t.removeAttribute("src");
  }
}
function Wk(e, t, n) {
  const o = window.document.createElement("span");
  o.className = "font-specimen";
  const r = window.document.createElement("img");
  r.className = "font-specimen-image", r.dataset.fontSpecimen = "", r.alt = "", r.setAttribute("aria-hidden", "true");
  const s = window.document.createElement("span");
  s.className = "font-specimen-status", s.hidden = !0, o.append(r, s), e.append(o), Uk(t).then((a) => {
    if (!r.isConnected || vl.has(r)) return;
    const c = URL.createObjectURL(a);
    gl.set(r, c), r.src = c, s.hidden = !0;
  }).catch(() => {
    !r.isConnected || vl.has(r) || (s.textContent = f(n), s.hidden = !1);
  });
}
function Kk(e) {
  return e.find((t) => t.weight === 400 && t.style === "normal") ?? e.find((t) => t.style === "normal") ?? e[0] ?? null;
}
function _g(e, t, n = qk) {
  Wk(e, ol(t, n), "fonts.previewUnavailable");
}
function Bg(e, t) {
  return t.filter((n) => n.family === e).sort((n, o) => n.weight - o.weight);
}
let Gk = 0;
function Yk({ host: e, value: t, disabled: n, label: o, onCommit: r }) {
  const s = m.useMemo(() => ({ initialFamily: t, initialDisabled: n }), []);
  return m.useEffect(() => {
    s.setFamily?.(t), s.setDisabled?.(n);
  }, [s, t, n]), s.label = o, /* @__PURE__ */ i.jsx("span", { className: "font-selector", children: /* @__PURE__ */ i.jsx(Vg, { host: e, actions: s, onCommit: r }) });
}
let Xk = 0;
function Jk(e, t) {
  const n = e.trim().toLowerCase();
  return n ? t.families.find((o) => o.toLowerCase() === n) ?? null : null;
}
function Zk({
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
      return t && _g(c, t), () => bl(c);
  }, [t]), /* @__PURE__ */ i.jsx("li", { ref: a, id: r, "data-family": e, className: n ? "active" : void 0, "aria-selected": o, onMouseDown: s, children: /* @__PURE__ */ i.jsxs(Re.Option, { value: e, active: n, selected: o, children: [
    /* @__PURE__ */ i.jsx("span", { className: "font-selector-family", children: e }),
    /* @__PURE__ */ i.jsx(J, { component: "span", size: "xs", c: "dimmed", className: "font-selector-faces", children: t ? `${t.style === "italic" ? f("fonts.styleItalic") : f("fonts.styleNormal")} ${ge(t.weight)}` : f("fonts.facesUnknown") }),
    !t && /* @__PURE__ */ i.jsx("span", { className: "font-specimen-status", children: f("fonts.previewUnavailable") })
  ] }) });
}
function Vg({
  host: e,
  onCommit: t,
  actions: n
}) {
  Ae();
  const [o, r] = m.useState(n.initialFamily), [s, a] = m.useState(!1), [c, l] = m.useState(n.initialDisabled), [d, u] = m.useState(-1), p = m.useRef(null), h = m.useRef(""), v = m.useMemo(() => `font-selector-options-${++Xk}`, []), g = Pd({
    loop: !0,
    onDropdownClose: () => u(-1)
  }), y = e.store(), w = o.trim().toLowerCase(), x = w ? y.families.filter((M) => M.toLowerCase().includes(w)) : y.families, C = m.useCallback(() => {
    g.closeDropdown(), u(-1);
  }, [g]), j = m.useCallback((M) => {
    h.current = M, r(M), a(!1), C(), p.current?.blur(), t(M);
  }, [C, t]), k = m.useCallback(() => {
    C();
    const M = p.current?.value.trim() ?? "";
    if (!M || M.toLowerCase() === h.current.toLowerCase()) return;
    const $ = Jk(M, e.store());
    if (!$) {
      a(!0);
      return;
    }
    h.current = $, r($), a(!1), t($);
  }, [C, e, t]), N = m.useCallback(() => {
    r(p.current?.value ?? ""), a(!1), u(-1), g.openDropdown();
  }, [g]), L = m.useCallback((M) => {
    p.current = M, M && (M.onfocus = () => zn.flushSync(() => N()), M.onblur = k, M.oninput = () => {
      zn.flushSync(() => {
        r(M.value), a(!1), u(-1), g.openDropdown();
      });
    }, M.onkeydown = ($) => zn.flushSync(() => O($)));
  }, [n, k, N, O]);
  n.setFamily = (M) => {
    h.current = M, r(M), a(!1);
  }, n.setDisabled = (M) => {
    l(M), M && C();
  };
  function O(M) {
    if (M.key === "ArrowDown" || M.key === "ArrowUp") {
      M.preventDefault(), g.dropdownOpened || g.openDropdown(), x.length && u(($) => {
        const T = M.key === "ArrowDown" ? 1 : -1;
        return ($ + T + x.length) % x.length;
      });
      return;
    }
    if (M.key === "Enter" && g.dropdownOpened && d >= 0) {
      const $ = x[d];
      $ && (M.preventDefault(), j($));
      return;
    }
    M.key === "Escape" && g.dropdownOpened && (M.preventDefault(), M.stopPropagation(), C());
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
              onChange: (M) => {
                r(M.currentTarget.value), a(!1), u(-1), g.openDropdown();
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
                /* @__PURE__ */ i.jsx(J, { component: "p", size: "xs", fw: 700, c: "dimmed", id: `${v}-heading`, className: "font-selector-heading", "data-i18n": "fonts.selectorHeading", children: f("fonts.selectorHeading") }),
                /* @__PURE__ */ i.jsxs(Re.Options, { id: v, role: "listbox", children: [
                  x.map((M, $) => {
                    const T = Bg(M, y.faces);
                    return /* @__PURE__ */ i.jsx(
                      Zk,
                      {
                        id: `${v}-${$}`,
                        family: M,
                        face: Kk(T),
                        active: $ === d,
                        selected: $ === d,
                        onMouseDown: (B) => {
                          B.preventDefault(), j(M);
                        }
                      },
                      M
                    );
                  }),
                  x.length === 0 && /* @__PURE__ */ i.jsx(Re.Empty, { className: "font-selector-none", children: /* @__PURE__ */ i.jsx(J, { component: "span", size: "xs", c: "dimmed", "data-i18n": "fonts.noFamilyMatches", children: f("fonts.noFamilyMatches") }) })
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
function Qk(e, t) {
  const n = window.document.createElement("span");
  n.className = "font-selector";
  const o = {
    initialFamily: "",
    initialDisabled: !1
  }, r = qe(
    `font-selector-${++Gk}`,
    n,
    /* @__PURE__ */ i.jsx(Vg, { host: e, onCommit: t, actions: o })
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
const Lf = "Aa Bb 0123";
function as(e) {
  if (e.length <= 1) return e[0] ?? "";
  const t = bo();
  return new Intl.ListFormat(t === "pseudo" ? "en" : t, {
    style: "long",
    type: "conjunction"
  }).format(e);
}
function $f(e) {
  const t = e / 1048576;
  return t >= 10 ? `${ge(Math.round(t))} MB` : `${ge(Math.max(0.1, Math.round(t * 10) / 10))} MB`;
}
const ur = /* @__PURE__ */ new Map();
function eC(e) {
  let t = ur.get(e);
  if (!t && (t = Ni(e).catch((n) => {
    throw ur.delete(e), n;
  }), ur.set(e, t), ur.size > 64)) {
    const n = ur.keys().next().value;
    n && ur.delete(n);
  }
  return t;
}
function Df({
  url: e,
  unavailable: t,
  generation: n
}) {
  const [o, r] = m.useState(""), [s, a] = m.useState(!1);
  return m.useEffect(() => {
    let c = !0, l = "";
    return r(""), a(!1), eC(e).then((d) => {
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
function tC({ host: e, controller: t }) {
  const [n, o] = m.useState([]), [r, s] = m.useState([]), [a, c] = m.useState(Lf), [l, d] = m.useState(Lf), [u, p] = m.useState([]), [h, v] = m.useState(null), [g, y] = m.useState(null), [w, x] = m.useState(!1), [C, j] = m.useState(""), [k, N] = m.useState(!1), [L, O] = m.useState(0), [M, $] = m.useState(null), T = Ae(), [B, F] = m.useState(!1), _ = m.useRef(n), D = m.useRef(null), V = m.useRef(null), R = m.useRef(void 0);
  _.current = n;
  const E = m.useCallback((G, ce) => {
    _.current = G, o(G), s(ce), e.fontsChanged({ families: G, faces: ce });
  }, [e]), I = m.useCallback(async () => {
    const G = await by();
    E([...G.families], [...G.faces]);
  }, [E]);
  m.useLayoutEffect(() => (t.reload = I, t.focusInstall = () => D.current?.focus(), t.hasFamilies = () => _.current.length > 0, t.setVisible = F, () => {
    window.clearTimeout(R.current), t.reload = async () => {
    }, t.focusInstall = () => {
    }, t.hasFamilies = () => !1, t.setVisible = () => {
    };
  }), [t, I]);
  const P = m.useRef(null), z = m.useCallback(() => (P.current ??= _p().then((G) => (v(G), G)).catch((G) => {
    throw P.current = null, G;
  }), P.current), []);
  m.useEffect(() => {
    z().catch(() => v(null));
  }, [z]);
  const H = m.useCallback(async () => {
    try {
      const G = await z(), ce = G.packs.default ?? [], he = G.families.filter((ve) => ce.includes(ve.family)).reduce((ve, ee) => ve + ee.bytes, 0);
      j(ce.length ? f("fonts.defaultPackDescription", { names: as(ce), bytes: $f(he) }) : f("fonts.noDefaultPack")), N(!1);
    } catch (G) {
      j(G instanceof _e ? f("fonts.packDescribeErrorCode", { error: G.message, code: G.code }) : f("fonts.packDescribeError")), N(!0);
    }
  }, [z]);
  m.useEffect(() => {
    n.length || H();
  }, [n.length, H, T]), m.useEffect(() => {
    if (!B || g) return;
    let G = !0;
    return yy().then((ce) => {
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
      x(!0), e.say(f("fonts.downloadingDefault"));
      try {
        const G = await Lu("default");
        await I(), await A(), e.say(f("fonts.installedFamilies", { names: as(G.families) }));
      } finally {
        x(!1);
      }
    });
  }, [e, A, I]), X = w || h !== null && (h.packs.default ?? []).length === 0;
  if (m.useEffect(() => {
    xy({
      description: C,
      error: k,
      disabled: X,
      installing: w,
      install: q
    });
  }, [C, k, X, w, q]), !B) return null;
  const ne = (G) => {
    e.guard(f("fonts.installNamedPack", { pack: G }), async () => {
      try {
        await Lu(G), await I(), await A(), e.say(f("fonts.installedNamedPack", { pack: G }));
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
          const U = await jy(K);
          he += 1;
          const Y = [...new Set(U.imported.map((oe) => oe.family))];
          ve.push(Y.length ? `${K.name} → ${as(Y)}` : f("fonts.importedFile", { file: K.name }));
        } catch (U) {
          ve.push(U instanceof _e ? `${K.name}: ${U.message} (${U.code})` : `${K.name}: ${String(U)}`);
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
      const ce = await wy(G);
      p([Ke("fonts.removedFiles", ce.removed, { family: G })]), await I(), await A(), e.say(f("fonts.removedFromStore", { family: G }));
    });
  }, fe = (G) => {
    d(G), window.clearTimeout(R.current), R.current = window.setTimeout(() => {
      const ce = G.trim();
      !ce || [...ce].some((he) => /[\u0000-\u001f\u007f]/u.test(he)) || c(ce);
    }, 180);
  }, Ee = h ? ["text", "display", "mono", ...Object.keys(h.packs).filter((G) => !["default", "text", "display", "mono"].includes(G)).sort()] : [], te = n.length === 0;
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
            /* @__PURE__ */ i.jsx("span", { id: "install-default-label", children: w ? f("fonts.installingDefault") : f("fonts.installDefaultPack") }),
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
          Df,
          {
            url: ol(ve, a),
            unavailable: "fonts.previewUnavailable",
            generation: L + T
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
        hidden: Ee.length === 0,
        value: M,
        onChange: $,
        keepMounted: !0,
        keepMountedMode: "display-none",
        children: /* @__PURE__ */ i.jsxs($e.Item, { value: "packs", children: [
          /* @__PURE__ */ i.jsx($e.Control, { children: f("fonts.morePacks") }),
          /* @__PURE__ */ i.jsx($e.Panel, { children: /* @__PURE__ */ i.jsx(pe, { id: "font-pack-options", "data-testid": "font-pack-options", className: "font-pack-options", gap: "sm", children: Ee.map((G) => {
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
                  /* @__PURE__ */ i.jsx(J, { component: "span", size: "xs", c: "dimmed", children: he.length ? f("fonts.namedPackDownload", { names: as(ce), bytes: $f(ve) }) : f("fonts.namedPackInstalled", { names: as(ce) }) }),
                  /* @__PURE__ */ i.jsx(je, { gap: "xs", wrap: "wrap", className: "font-pack-samples", children: ce.map((ee) => {
                    const K = r.filter((oe) => oe.family === ee).find((oe) => oe.weight === 400 && oe.style === "normal") ?? r.find((oe) => oe.family === ee), U = g?.[ee], Y = K ? ol(K) : U ? `/catalogue-specimens/${U.src.replace(/^\.\//u, "")}` : null;
                    return /* @__PURE__ */ i.jsxs("span", { className: "font-pack-family", children: [
                      /* @__PURE__ */ i.jsx(J, { component: "span", size: "xs", fw: 700, className: "font-pack-family-name", children: ee }),
                      Y ? /* @__PURE__ */ i.jsx(
                        Df,
                        {
                          url: Y,
                          unavailable: K ? "fonts.previewUnavailable" : "fonts.cataloguePreviewUnavailable",
                          generation: L + T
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
function nC(e, t) {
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
  return qe("font-manager", t, /* @__PURE__ */ i.jsx(tC, { host: e, controller: n })), n;
}
class oC {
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
const Hg = { size: "1080x1080", width: 1080, height: 1080, label: "common.square" }, qg = { size: "1920x1080", width: 1920, height: 1080, label: "common.landscape" }, Ug = { size: "2480x3508", width: 2480, height: 3508, label: "home.a4" }, Wg = { size: "1200x1800", width: 1200, height: 1800, label: "home.poster" }, rC = [
  { id: "square", label: "home.instagram", preset: Hg },
  { id: "slide", label: "home.slide", preset: qg },
  { id: "a4", label: "home.a4", preset: Ug },
  { id: "poster", label: "home.poster", preset: Wg },
  { id: "custom", label: "home.custom", preset: null }
], Of = [
  Hg,
  qg,
  { size: "1080x1350", width: 1080, height: 1350, label: "common.portrait" },
  { size: "1080x1920", width: 1080, height: 1920, label: "common.story" },
  Ug,
  Wg
];
function sC({
  host: e,
  controller: t
}) {
  const [n, o] = m.useState(!1), [r, s] = m.useState(""), [a, c] = m.useState(1080), [l, d] = m.useState(1080), [u, p] = m.useState("#ffffff"), [h, v] = m.useState("1080x1080"), [g, y] = m.useState(!1);
  Ae(), m.useEffect(() => (t.current = (x = Of[0]) => {
    s(""), c(x?.width ?? 1080), d(x?.height ?? 1080), p("#ffffff"), v(x?.size ?? ""), o(!0);
  }, () => {
    t.current = null;
  }), [t]);
  async function w(x) {
    x.preventDefault();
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
      children: /* @__PURE__ */ i.jsx("form", { id: "new-project-form", onSubmit: (x) => {
        w(x);
      }, children: /* @__PURE__ */ i.jsxs(pe, { gap: "md", children: [
        /* @__PURE__ */ i.jsx(
          et,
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
        /* @__PURE__ */ i.jsxs(pe, { gap: "xs", children: [
          /* @__PURE__ */ i.jsx(J, { fw: 600, children: f("canvas.label") }),
          /* @__PURE__ */ i.jsx(Fn, { id: "canvas-presets", cols: { base: 2, sm: 3 }, children: Of.map((x) => /* @__PURE__ */ i.jsx(
            re,
            {
              type: "button",
              "data-size": x.size,
              variant: h === x.size ? "light" : "default",
              onClick: () => {
                c(x.width), d(x.height), v(x.size);
              },
              children: f(x.label)
            },
            x.size
          )) })
        ] }),
        /* @__PURE__ */ i.jsxs(je, { grow: !0, align: "start", children: [
          /* @__PURE__ */ i.jsx(
            Rr,
            {
              id: "new-project-width",
              label: f("common.width"),
              value: a,
              onChange: (x) => {
                c(x), v("");
              },
              min: 1,
              allowDecimal: !1,
              required: !0
            }
          ),
          /* @__PURE__ */ i.jsx(
            Rr,
            {
              id: "new-project-height",
              label: f("common.height"),
              value: l,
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
function aC(e) {
  const t = document.getElementById("new-project-dialog-mount");
  if (!t) throw new Error("missing element #new-project-dialog-mount");
  const n = { current: null };
  return qe("project-create", t, /* @__PURE__ */ i.jsx(sC, { host: e, controller: n })), { open: (o) => n.current?.(o) };
}
function iC({ controller: e }) {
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
    const w = t?.submit;
    u(), w?.(y);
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
function cC() {
  const e = window.document.createElement("div");
  e.dataset.island = "name-prompt", window.document.body.append(e);
  const t = {};
  qe("name-prompt", e, /* @__PURE__ */ i.jsx(iC, { controller: t }));
  const n = t.open;
  if (!n) throw new Error("Mantine name prompt failed to mount");
  return {
    request(o, r, s, a) {
      n({ titleKey: o, labelKey: r, confirmKey: s, submit: a });
    }
  };
}
const lC = {
  chart: "generated.kindChart",
  table: "generated.kindTable",
  qr: "generated.kindQr"
}, Kg = {
  bar: "generated.typeBar",
  column: "generated.typeColumn",
  line: "generated.typeLine",
  area: "generated.typeArea",
  pie: "generated.typePie",
  donut: "generated.typeDonut",
  scatter: "generated.typeScatter"
};
function zf(e) {
  return e === "qr" ? "data" : "csv";
}
function dC({ controller: e }) {
  Ae();
  const [t, n] = m.useState(null), [o, r] = m.useState(!1), [s, a] = m.useState("chart"), [c, l] = m.useState("csv"), [d, u] = m.useState("bar"), [p, h] = m.useState(""), [v, g] = m.useState(null), [y, w] = m.useState(""), [x, C] = m.useState(""), [j, k] = m.useState(null), [N, L] = m.useState(!1), O = m.useCallback(() => {
    r(!1), n(null), k(null), L(!1);
  }, []);
  e.open = (F) => {
    n(F), a(F.kind), l(F.mode === "replace" ? "json" : zf(F.kind)), u("bar"), h(""), g(null), w(F.spec), C(""), k(null), L(!1), r(!0);
  };
  const M = async () => {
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
      if (!x) throw new Error(f("generated.dataRequired"));
      return { spec: { kind: "qr", data: x } };
    }
    if (!v) throw new Error(f("generated.fileRequired"));
    const F = await v.text();
    return s === "chart" ? { csv: { kind: "chart", chartType: d, text: F, ...p.trim() ? { title: p.trim() } : {} } } : { csv: { kind: "table", text: F } };
  }, $ = async (F) => {
    if (F.preventDefault(), !t || N) return;
    k(null);
    let _;
    try {
      _ = await M();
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
  }, T = t?.mode === "replace", B = s === "qr" ? [{ value: "data", label: f("generated.sourceData") }, { value: "json", label: f("generated.sourceJson") }] : [{ value: "csv", label: f("generated.sourceCsv") }, { value: "json", label: f("generated.sourceJson") }];
  return /* @__PURE__ */ i.jsx(
    pt,
    {
      id: "generated-dialog",
      "data-state": o ? "open" : "closed",
      opened: o,
      onClose: O,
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
      children: /* @__PURE__ */ i.jsx("form", { onSubmit: (F) => {
        $(F);
      }, children: /* @__PURE__ */ i.jsxs(pe, { gap: "sm", children: [
        T ? null : /* @__PURE__ */ i.jsx(
          jo,
          {
            id: "generated-kind",
            fullWidth: !0,
            value: s,
            onChange: (F) => {
              const _ = F;
              a(_), l(zf(_)), k(null);
            },
            data: ["chart", "table", "qr"].map((F) => ({ value: F, label: f(lC[F]) }))
          }
        ),
        T ? null : /* @__PURE__ */ i.jsx(
          jo,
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
            Gi,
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
              xo,
              {
                id: "generated-chart-type",
                label: f("generated.chartType"),
                value: d,
                onChange: (F) => u(F.currentTarget.value),
                data: Bp.map((F) => ({ value: F, label: f(Kg[F]) }))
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
            value: x,
            onChange: (F) => C(F.currentTarget.value),
            autoComplete: "off"
          }
        ) : null,
        c === "json" ? /* @__PURE__ */ i.jsx(
          qo,
          {
            id: "generated-spec",
            label: f("generated.specJson"),
            description: f("generated.specJsonHint"),
            value: y,
            onChange: (F) => w(F.currentTarget.value),
            autosize: !0,
            minRows: 8,
            maxRows: 18,
            styles: { input: { fontFamily: "var(--mantine-font-family-monospace)", fontSize: "0.8rem" } }
          }
        ) : null,
        j ? /* @__PURE__ */ i.jsx(Xs, { id: "generated-error", color: "red", variant: "light", children: j }) : null,
        /* @__PURE__ */ i.jsxs(Do, { justify: "flex-end", gap: "sm", mt: "sm", children: [
          /* @__PURE__ */ i.jsx(re, { type: "button", variant: "default", onClick: O, children: f("common.cancel") }),
          /* @__PURE__ */ i.jsx(re, { id: "generated-confirm", type: "submit", loading: N, children: f(T ? "generated.replaceConfirm" : "generated.insertConfirm") })
        ] })
      ] }) })
    }
  );
}
function uC() {
  const e = window.document.createElement("div");
  e.dataset.island = "generated-dialog", window.document.body.append(e);
  const t = {};
  qe("generated-dialog", e, /* @__PURE__ */ i.jsx(dC, { controller: t }));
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
let Io, Ir = { phase: "idle" };
const yl = /* @__PURE__ */ new Set();
let Va = null;
const wn = {
  configure(e) {
    Io = e;
  },
  subscribe(e) {
    return yl.add(e), () => {
      yl.delete(e);
    };
  },
  snapshot: () => Ir,
  busy: () => Ir.phase !== "idle",
  status(e) {
    cn({ status: e });
  },
  cancel() {
    Va?.abort();
  }
};
function cn(e) {
  Ir = { ...Ir, ...e };
  for (const t of yl) t();
}
function Gg(e) {
  switch (e instanceof _e ? e.code : "") {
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
async function fC() {
  if (!wn.busy()) {
    cn({ phase: "checking", error: void 0, note: void 0 });
    try {
      const e = await Ia("check");
      Io.status(e), cn({ phase: "idle", note: e.newer ? void 0 : "updates.current" });
    } catch (e) {
      cn({ phase: "idle", error: Gg(e) });
    }
  }
}
function Yg(e, t, n) {
  const o = t.studio?.restart;
  return !!o && e.requestId === o.requestId && t.current === (o.rolledBack ? e.current : e.target) && e.workspace === n.workspace && e.executable === n.executable && !n.tokenRequired;
}
async function pC(e) {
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
      if (Yg(e, o, r)) return !0;
    } catch {
    }
  }
  return !1;
}
async function hC() {
  const e = Ir.status;
  if (wn.busy() || !e?.studio?.canInstall || !e.newer || !e.latest) return;
  if (Io.canSave && !Io.canSave()) {
    cn({ phase: "idle", error: "updates.saveFailed", note: void 0 });
    return;
  }
  const t = [...crypto.getRandomValues(new Uint8Array(16))].map((r) => r.toString(16).padStart(2, "0")).join(""), n = new AbortController(), o = Io.failedWrites();
  Va = n, cn({ phase: "downloading", error: void 0, note: void 0 });
  try {
    const r = await Xa(), s = { requestId: t, current: e.current, target: e.latest, workspace: r.workspace, executable: r.executable };
    if ((await Ia("install", t, e.latest, n.signal)).phase !== "ready") throw new Error();
    n.signal.throwIfAborted(), Va = null, cn({ phase: "saving" }), await Io.save(s, o), cn({ phase: "restarting" });
    try {
      await Ia("restart", t);
    } catch (c) {
      if (c instanceof _e) throw c;
    }
    if (cn({ phase: "reconnecting" }), await pC(s)) {
      window.location.reload();
      return;
    }
    cn({ phase: "idle", error: "updates.reconnectFailed" });
  } catch (r) {
    await Ia("cancel", t).catch(() => {
    }), Io.discard();
    const s = n.signal.aborted;
    cn({
      phase: "idle",
      error: s ? void 0 : Ir.phase === "saving" ? "updates.saveFailed" : Gg(r),
      note: s ? "updates.cancelled" : void 0
    });
  } finally {
    Va = null;
  }
}
function mC(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function gC({ controller: e }) {
  const { status: t, phase: n, error: o, note: r } = m.useSyncExternalStore(wn.subscribe, wn.snapshot), s = t?.studio, a = n !== "idle", { colorScheme: c, setColorScheme: l } = Ew(), [d, u] = m.useState(!1), [p, h] = m.useState("settings-agents");
  Ae();
  const v = m.useRef(null), g = m.useRef(null), y = m.useRef(null);
  function w(j = "settings-agents", k) {
    h(j), k && (v.current && (v.current.checked = k.follow), g.current && (g.current.value = k.language)), u(!0);
  }
  function x() {
    wn.busy() || u(!1);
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
          /* @__PURE__ */ i.jsx(xo, { id: "setting-language", ref: g, label: /* @__PURE__ */ i.jsx("span", { "data-i18n": "settings.languageLabel", children: f("settings.languageLabel") }), defaultValue: "en", data: [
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
                jo,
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
                  fC();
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
                  hC();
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
                onClick: wn.cancel,
                children: f("common.cancel")
              }
            )
          ] }),
          /* @__PURE__ */ i.jsxs(je, { gap: "xs", "aria-live": "polite", hidden: !a && !o && !r, children: [
            a && /* @__PURE__ */ i.jsx(ph, { size: "xs" }),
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
function vC() {
  const e = mC("settings-dialog-mount"), t = { current: null };
  return qe("settings", e, /* @__PURE__ */ i.jsx(gC, { controller: t })), {
    open: (n, o) => t.current?.open(n, o),
    close: () => t.current?.close(),
    isOpen: () => t.current?.isOpen() ?? !1
  };
}
const hr = ["margins", "bleed"], li = [
  "width",
  "height",
  ...hr.flatMap((e) => ln.map((t) => `${e}.${t}`))
], xl = () => ({ texts: {} }), Xg = (e, t) => JSON.stringify(e) === JSON.stringify(t);
function Ar(e, t) {
  if (t === "width" || t === "height") return String(e[t]);
  const [n, o] = t.split(".");
  return Sy(e[n])[o];
}
function Lr(e, t, n) {
  return e.texts[n]?.text ?? Ar(t, n);
}
function Jg(e, t) {
  if (e.bad) return !1;
  const n = e.text.trim();
  return n === t || n !== "" && t !== "" && Number(n) === Number(t);
}
function Ff(e, t, n, o, r) {
  const s = Ar(t, n), a = { text: o, base: e.texts[n]?.base ?? s, ...r ? { bad: r } : {} };
  Jg(a, s) ? delete e.texts[n] : e.texts[n] = a;
}
function wl(e, t, n, o) {
  const r = t.background ?? null;
  Xg(o ? null : n, r) ? delete e.background : e.background = { color: n, transparent: o, base: e.background ? e.background.base : r };
}
function Zg(e, t) {
  for (const n of li) {
    const o = e.texts[n];
    o && Jg(o, Ar(t, n)) && delete e.texts[n];
  }
  e.background && wl(e, t, e.background.color, e.background.transparent);
}
function qc(e) {
  return !e.background && e.badColor === void 0 && Object.keys(e.texts).length === 0;
}
function di(e) {
  return !!(e.texts.width || e.texts.height);
}
function bC(e, t, n) {
  const o = ln.map((r) => `${n}.${r}`);
  return {
    changed: o.some((r) => e.texts[r]),
    allEmpty: o.every((r) => !e.texts[r]?.bad && Lr(e, t, r).trim() === "")
  };
}
function yC(e, t, n) {
  const o = e.texts[n];
  if (n !== "width" && n !== "height" && !o?.bad && Lr(e, t, n).trim() === "") {
    const a = bC(e, t, n.split(".")[0]);
    return a.changed && !a.allEmpty ? "side" : null;
  }
  if (!o) return null;
  const r = o.text.trim(), s = Number(r);
  return n === "width" || n === "height" ? o.bad || r === "" || !Number.isFinite(s) || s <= 0 ? "dimension" : null : o.bad || !Number.isFinite(s) || s < 0 ? "inset" : null;
}
function xC(e, t) {
  const n = li.filter((o) => {
    const r = e.texts[o];
    return r && r.base !== Ar(t, o);
  });
  return e.background && !Xg(e.background.base, t.background ?? null) && n.push("background"), n;
}
function ka(e, t, n) {
  const o = ln.filter((r) => !e.texts[`${n}.${r}`]?.bad).map((r) => Lr(e, t, `${n}.${r}`).trim());
  return o.every((r) => r === o[0]);
}
function Qg(e, t) {
  const n = (s) => {
    if (!ln.some((l) => e.texts[`${s}.${l}`])) return {};
    const a = Object.fromEntries(ln.map((l) => [l, Lr(e, t, `${s}.${l}`)])), c = ky(a);
    return { [s]: c && { ...t[s], ...c } };
  }, { width: o, height: r } = e.texts;
  return {
    op: "updateCanvas",
    ...o ? { width: Number(o.text) } : {},
    ...r ? { height: Number(r.text) } : {},
    ...di(e) ? { anchor: e.anchor ?? "top-left" } : {},
    ...e.background ? { background: e.background.transparent ? null : e.background.color } : {},
    ...n("margins"),
    ...n("bleed")
  };
}
function wC(e, t) {
  const n = Qg(e, t);
  if (!("margins" in n) && !di(e)) return null;
  const o = "margins" in n ? n.margins : t.margins;
  if (!o) return null;
  const r = n.width ?? t.width, s = n.height ?? t.height, a = (o.left ?? 0) + (o.right ?? 0), c = (o.top ?? 0) + (o.bottom ?? 0);
  return a >= r ? { axis: "width", total: a, size: r } : c >= s ? { axis: "height", total: c, size: s } : null;
}
function jC(e, t) {
  return structuredClone({ ...e, ...t, texts: { ...e.texts, ...t?.texts } });
}
function SC(e, t) {
  const n = e ? structuredClone(e) : xl();
  return Zg(n, t), n;
}
function _f(e) {
  const t = e && typeof e == "object" ? e.texts : null;
  return typeof t == "object" && t !== null;
}
const Ps = "assemblash-restart-v1";
function kC(e) {
  const t = JSON.stringify(e);
  if (sessionStorage.setItem(Ps, t), sessionStorage.getItem(Ps) !== t) throw new Error("could not save the view");
}
function CC() {
  const e = `${Ps}.probe`;
  try {
    sessionStorage.setItem(e, "1");
    const t = sessionStorage.getItem(e) === "1";
    return sessionStorage.removeItem(e), t;
  } catch {
    return !1;
  }
}
function ev() {
  try {
    sessionStorage.removeItem(Ps);
  } catch {
  }
}
async function EC() {
  try {
    const e = sessionStorage.getItem(Ps);
    if (!e) return null;
    const t = JSON.parse(e);
    if (!t.identity || !Array.isArray(t.tabs) || !Array.isArray(t.runs)) return null;
    const [n, o] = await Promise.all([Vp(), Xa()]);
    if (!Yg(t.identity, n, o)) return null;
    for (const s of t.tabs)
      if (!Array.isArray(s.selection) || !s.selection.every((a) => typeof a == "string") || typeof s.layerQuery != "string" || !["history", "properties", "activity", "layers"].includes(s.activeDock) || s.pageCanvases !== void 0 && !(Array.isArray(s.pageCanvases) && s.pageCanvases.every(Array.isArray)) || s.pan && (!Number.isFinite(s.pan.x) || !Number.isFinite(s.pan.y)) || s.zoom !== null && !Number.isFinite(s.zoom) || s.template && (!Array.isArray(s.template.batch) || !Array.isArray(s.template.values) || !s.template.values.every((a) => Array.isArray(a) && a.every((c) => typeof c == "string")))) return null;
    let r = !1;
    for (const s of t.tabs) {
      s.canvas && !_f(s.canvas) && (delete s.canvas, r = !0);
      const a = s.pageCanvases?.filter(([, c]) => _f(c));
      a && a.length !== s.pageCanvases.length && (s.pageCanvases = a, r = !0);
    }
    return { view: t, rolledBack: n.studio?.restart?.rolledBack ?? !1, canvasDropped: r };
  } catch {
    return null;
  }
}
function NC(e, t) {
  const n = new Set(t), o = e.filter((a) => !n.has(a)), r = e.findIndex((a) => n.has(a)), s = r < 0 ? o.length : e.slice(0, r).filter((a) => !n.has(a)).length;
  return [...o.slice(0, s), ...t, ...o.slice(s)];
}
const $r = 64;
class PC {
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
    if (this.entries.length >= $r) throw new RangeError(`at most ${$r} tabs`);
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
function Gd(e) {
  const t = { projects: [], active: null };
  if (!e || typeof e != "object" || Array.isArray(e)) return t;
  const n = e.projects;
  if (!Array.isArray(n)) return t;
  const o = [];
  for (const s of n)
    if (!(typeof s != "string" || s.length === 0 || o.includes(s)) && (o.push(s), o.length === $r))
      break;
  const r = e.active;
  return {
    projects: o,
    active: typeof r == "string" && o.includes(r) ? r : o[0] ?? null
  };
}
function MC(e, t) {
  const n = t.trim().toLocaleLowerCase();
  return e.filter((o) => !n || o.toLocaleLowerCase().includes(n));
}
function TC(e, t, n = $r) {
  if (e.length === 0) return { kind: "empty" };
  const o = e.filter((r) => !t.includes(r));
  return t.length + o.length > n ? { kind: "tooMany", count: e.length, max: n } : { kind: "open", pages: [...e], toOpen: o, order: NC(t, e) };
}
const Uc = {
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
function RC({ host: e, controller: t, boundary: n }) {
  const [o, r] = m.useState({
    projects: [],
    query: "",
    currentProject: null,
    unreadable: []
  }), [s, a] = m.useState(""), c = m.useRef(""), [l, d] = m.useState(f("projects.searchPlaceholder")), [u, p] = m.useState(!1), [h, v] = m.useState(-1), [g, y] = m.useState(t.pageSets), w = Ae(), x = m.useRef(null), C = m.useRef(!1), j = m.useRef(void 0), k = m.useRef(o);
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
    e.openChanged?.(u), u && C.current && x.current?.focus(), C.current = !1;
  }, [u]), m.useEffect(() => {
    if (s) return;
    const E = o.currentProject ? o.projects.find((I) => I.id === o.currentProject) : void 0;
    d(E?.name ?? E?.id ?? (o.projects.length ? f("projects.searchPlaceholder") : f("projects.none")));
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
    k.current = I, r(I), d(E.name ?? E.id), c.current = "", a(""), x.current && (x.current.value = ""), x.current?.blur(), N(!1), e.openProject(E.id);
  }
  function O(E) {
    c.current = E, a(E), window.clearTimeout(j.current), j.current = window.setTimeout(() => e.search(E.trim()), 150);
  }
  function M(E) {
    c.current = "", a(""), x.current && (x.current.value = ""), x.current?.blur(), N(!1), e.openPageSet(E);
  }
  const $ = MC(g, s), T = o.projects.length + $.length, B = (E) => E < o.projects.length ? `project-option-${E}` : `page-set-option-${E - o.projects.length}`;
  function F(E) {
    if (u || N(!0), T === 0) return;
    const I = E > 0 ? 0 : T - 1, P = h < 0 ? I : Math.max(0, Math.min(T - 1, h + E));
    v(P), window.requestAnimationFrame(() => {
      document.getElementById(B(P))?.scrollIntoView({ block: "nearest" });
    });
  }
  const _ = s.trim().toLocaleLowerCase(), D = o.unreadable.filter((E) => !_ || E.id.toLocaleLowerCase().includes(_)), V = o.projects.length === 0 && $.length === 0 && D.length === 0 ? o.query ? f("projects.noMatching") : f("projects.none") : "", R = u && h >= 0 && h < T ? B(h) : void 0;
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx("i", { className: "ph ph-magnifying-glass", "aria-hidden": "true" }),
    /* @__PURE__ */ i.jsx(
      et,
      {
        id: "project-search",
        "data-current-project": o.currentProject ?? "",
        ref: x,
        type: "search",
        autoComplete: "off",
        defaultValue: "",
        placeholder: l,
        "aria-label": f("projects.searchPlaceholder"),
        "aria-controls": "project-options",
        "aria-expanded": u,
        "aria-autocomplete": "list",
        "aria-activedescendant": R,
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
          const I = x.current?.value ?? c.current;
          I !== c.current && (c.current = I, a(I));
          const P = h >= o.projects.length ? $[h - o.projects.length] : void 0;
          if (P) {
            E.preventDefault(), M(P);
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
              styles: Uc,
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
              styles: Uc,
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
              styles: Uc,
              type: "button",
              variant: "subtle",
              title: f("pageSets.openLabel", { set: E }),
              "data-page-set": E,
              role: "option",
              "aria-selected": !1,
              onClick: () => M(E),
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
function IC(e, t) {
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
      RC,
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
function AC(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Bf(e) {
  return e.kind ?? "text";
}
const LC = 384;
function $C({ host: e, projectController: t }) {
  const [n, o] = m.useState([]), [r, s] = m.useState(() => /* @__PURE__ */ new Map()), [a, c] = m.useState([]), [l, d] = m.useState(""), [u, p] = m.useState([]), [h, v] = m.useState(!1), [g, y] = m.useState(!1);
  Ae();
  const [w, x] = m.useState(null), C = m.useRef([]), j = m.useRef(h);
  j.current = h;
  const k = m.useRef(null), N = m.useRef(null);
  function L() {
    for (const R of C.current) URL.revokeObjectURL(R);
    C.current = [];
  }
  function O() {
    const R = {};
    for (const E of n) {
      const I = r.get(E.name);
      I && (R[E.name] = I);
    }
    return R;
  }
  function M(R, E) {
    s((I) => new Map(I).set(R, E));
  }
  async function $(R, E) {
    L(), p([]);
    const I = E.previews;
    if (I && I.length === E.variants.length) {
      p(E.variants.map((z, H) => ({ variant: z, url: I[H] ?? "" })));
      return;
    }
    const P = await Promise.all(E.variants.map(async (z) => {
      const H = URL.createObjectURL(await Za(Ja(R, z.name), z));
      return C.current.push(H), { variant: z, url: H };
    }));
    p(P);
  }
  async function T(R) {
    await e.guard(f("templates.downloadButton"), async () => {
      const E = e.project();
      if (!E) return;
      const I = URL.createObjectURL(await Za(Ja(E, R.name), R)), P = document.createElement("a");
      P.href = I, P.download = `${R.name}.png`, P.click(), setTimeout(() => URL.revokeObjectURL(I), 1e3);
    });
  }
  async function B(R, E) {
    await e.guard(R, async () => {
      const I = e.project();
      if (!I) return;
      const P = await Ey(I, E, 1, LC);
      await $(I, P), e.say(Ke("templates.renderedCount", P.variants.length, {
        what: R,
        version: ge(P.templateVersion)
      }));
    });
  }
  async function F(R = null) {
    const E = e.project();
    if (s(/* @__PURE__ */ new Map()), c([]), d(""), L(), p([]), !E) {
      o([]), j.current = !1, v(!1);
      return;
    }
    const I = await Cy(E), P = I.isTemplate ? I.slots : [];
    o(P), j.current = P.length > 0, v(P.length > 0);
    const z = /* @__PURE__ */ new Map();
    for (const H of P)
      Bf(H) === "color" && z.set(H.name, "#000000");
    if (R) {
      for (const [H, A] of R.values)
        P.some((q) => q.name === H) && z.set(H, A);
      c([...R.batch]), d(R.variantName);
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
  async function _(R) {
    const E = R.currentTarget.files?.[0];
    R.currentTarget.value = "", E && await e.guard(f("templates.loadValues"), async () => {
      if (E.name.toLowerCase().endsWith(".csv")) {
        const z = e.project();
        if (!z) return;
        const H = await Ny(z, await E.text());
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
  async function D(R) {
    const E = R.currentTarget.files?.[0];
    R.currentTarget.value = "";
    const I = w;
    if (x(null), !E || !I) return;
    const P = e.project();
    P && await e.guard(f("templates.importImage"), async () => {
      const z = await Pi(P, null, E);
      M(I, z.asset.id), await e.refresh(), s((H) => new Map(H)), e.say(f("templates.importedImage", { file: E.name, slot: I }));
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
        /* @__PURE__ */ i.jsx(pe, { id: "slot-form", gap: "sm", children: n.map((R) => {
          const E = Bf(R), I = r.get(R.name) ?? (E === "color" ? "#000000" : "");
          return /* @__PURE__ */ i.jsxs(pe, { gap: 4, "data-slot": R.name, children: [
            E === "image" ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
              /* @__PURE__ */ i.jsx(wr, { label: `${R.name}${R.required ? " *" : ""}`, title: R.description ?? void 0, "data-slot": R.name, value: r.get(R.name) ?? "", onChange: (P) => M(R.name, P ?? ""), data: [{ value: "", label: f(V.length ? "templates.leaveAsIs" : "templates.noImages") }, ...V.map((P) => ({ value: P.id, label: P.path }))] }),
              /* @__PURE__ */ i.jsx(re, { type: "button", size: "xs", variant: "default", onClick: () => {
                x(R.name), k.current?.click();
              }, children: f("templates.importButton") })
            ] }) : E === "color" ? /* @__PURE__ */ i.jsx(et, { type: "color", label: `${R.name}${R.required ? " *" : ""}`, title: R.description ?? void 0, "data-slot": R.name, value: I, onChange: (P) => M(R.name, P.currentTarget.value) }) : /* @__PURE__ */ i.jsx(et, { label: `${R.name}${R.required ? " *" : ""}`, title: R.description ?? void 0, "data-slot": R.name, value: I, onChange: (P) => M(R.name, P.currentTarget.value) }),
            R.description && /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: R.description })
          ] }, R.name);
        }) }),
        /* @__PURE__ */ i.jsx("input", { ref: k, id: "slot-image-file", type: "file", accept: "image/*,.svg", hidden: !0, onChange: (R) => {
          D(R);
        } }),
        /* @__PURE__ */ i.jsxs(je, { align: "end", wrap: "wrap", children: [
          /* @__PURE__ */ i.jsx(re, { id: "preview-variant", type: "button", onClick: () => {
            B(f("templates.preview"), [{ name: "preview", values: O() }]);
          }, children: f("templates.preview") }),
          /* @__PURE__ */ i.jsx(et, { id: "variant-name", label: f("templates.variantName"), value: l, onChange: (R) => d(R.currentTarget.value) }),
          /* @__PURE__ */ i.jsx(re, { id: "add-variant", type: "button", variant: "default", onClick: () => {
            const R = l.trim();
            if (!R) {
              e.say(f("templates.variantNameRequired"), "error");
              return;
            }
            c((E) => [...E, { name: R, values: O() }]), d(""), e.say(f("templates.addedToBatch", { name: R }));
          }, children: f("templates.addToBatch") })
        ] })
      ] }),
      /* @__PURE__ */ i.jsxs(pe, { gap: "sm", children: [
        /* @__PURE__ */ i.jsx(J, { component: "h3", fw: 600, children: f("templates.batch") }),
        /* @__PURE__ */ i.jsx(pe, { component: "ol", id: "variant-rows", gap: "xs", m: 0, p: 0, children: a.map((R, E) => /* @__PURE__ */ i.jsx(Xt, { component: "li", withBorder: !0, p: "xs", children: /* @__PURE__ */ i.jsxs(je, { justify: "space-between", align: "flex-start", wrap: "nowrap", children: [
          /* @__PURE__ */ i.jsxs(pe, { gap: 2, style: { minWidth: 0 }, children: [
            /* @__PURE__ */ i.jsx(J, { fw: 600, children: R.name }),
            /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: Object.entries(R.values).map(([I, P]) => `${I}=${P}`).join("  ") })
          ] }),
          /* @__PURE__ */ i.jsx(re, { type: "button", size: "xs", variant: "subtle", onClick: () => c((I) => I.filter((P, z) => z !== E)), children: f("templates.removeButton") })
        ] }) }, `${E}-${R.name}`)) }),
        /* @__PURE__ */ i.jsx("input", { ref: N, id: "values-file", type: "file", accept: "application/json,.json,text/csv,.csv", hidden: !0, onChange: (R) => {
          _(R);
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
        /* @__PURE__ */ i.jsx("div", { id: "gallery", style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(12rem, 1fr))", gap: "var(--mantine-spacing-sm)" }, children: u.map(({ variant: R, url: E }) => /* @__PURE__ */ i.jsxs(Xt, { component: "figure", withBorder: !0, p: "sm", m: 0, children: [
          /* @__PURE__ */ i.jsx("img", { src: E, alt: f("templates.variantAlt", { name: R.name }), decoding: "async", style: { display: "block", width: "100%", height: "auto" } }),
          /* @__PURE__ */ i.jsxs(pe, { component: "figcaption", gap: 4, mt: "sm", children: [
            /* @__PURE__ */ i.jsx(J, { component: "strong", children: R.name }),
            /* @__PURE__ */ i.jsx(J, { size: "xs", children: f("templates.bytesSize", { width: ge(R.width), height: ge(R.height), bytes: ge(R.bytes) }) }),
            /* @__PURE__ */ i.jsx(J, { component: "code", size: "xs", title: R.hash, children: R.hash.replace(/^sha256:/, "").slice(0, 12) }),
            /* @__PURE__ */ i.jsx(re, { type: "button", variant: "default", size: "xs", onClick: () => {
              T(R);
            }, children: f("templates.downloadButton") })
          ] })
        ] }, `${R.name}-${R.hash}`)) })
      ] })
    ] })
  ] });
}
function DC(e) {
  const t = AC("templates-mantine-mount"), n = { current: null };
  return qe("templates", t, /* @__PURE__ */ i.jsx($C, { host: e, projectController: n })), {
    projectChanged: async (o) => {
      await n.current?.projectChanged(o);
    },
    draft: () => n.current?.draft() ?? { values: /* @__PURE__ */ new Map(), batch: [], variantName: "" },
    setOpen: (o) => n.current?.setOpen(o),
    isVisible: () => n.current?.isVisible() ?? !1
  };
}
function Vf(e, t) {
  return !!(e?.group && t?.group && e.group.set === t.group.set);
}
const Wc = "application/x-assemblash-tab";
function OC({ images: e, id: t, revision: n }) {
  const o = m.useRef(null);
  return m.useEffect(() => {
    if (n !== null && o.current)
      return e.watch(o.current, t, `${Py(t)}?view=tab`);
  }, [e, t, n]), /* @__PURE__ */ i.jsx("span", { className: "project-tab-thumb", "aria-hidden": "true", children: /* @__PURE__ */ i.jsx("img", { ref: o, alt: "", "data-tab-thumbnail": t, draggable: !1 }) });
}
function zC({ host: e, bind: t }) {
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
  }, p = (g, y, w) => {
    const x = g.key === "ArrowLeft" ? -1 : g.key === "ArrowRight" ? 1 : 0;
    if ((x !== 0 || ["Home", "End", "Delete"].includes(g.key)) && g.stopPropagation(), x !== 0 && g.altKey && g.shiftKey) {
      g.preventDefault(), a.current = w.id, e.move(w.id, y + x);
      return;
    }
    x !== 0 ? (g.preventDefault(), u(y + x)) : g.key === "Home" || g.key === "End" ? (g.preventDefault(), u(g.key === "Home" ? 0 : n.length - 1)) : g.key === "Delete" && (g.preventDefault(), e.close(w.id));
  }, h = (g, y) => {
    g.button === 1 && (g.preventDefault(), e.close(y));
  }, v = (g, y) => {
    const w = g.currentTarget.getBoundingClientRect();
    return g.clientX > w.left + w.width / 2 ? y + 1 : y;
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
        const w = g.group, x = !!w && !Vf(n[y - 1], g), C = !!w && !Vf(g, n[y + 1]), j = w ? f("tabs.page", { page: w.page, count: w.count, set: w.set }) : "", k = [g.name, j, g.changed ? f("tabs.changed") : ""].filter(Boolean).join(" — ");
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
              N.dataTransfer.setData(Wc, g.id), N.dataTransfer.effectAllowed = "move";
            },
            onDragOver: (N) => {
              N.dataTransfer.types.includes(Wc) && (N.preventDefault(), N.dataTransfer.dropEffect = "move", s(v(N, y)));
            },
            onDrop: (N) => {
              const L = N.dataTransfer.getData(Wc);
              if (s(null), !L) return;
              N.preventDefault();
              const O = n.findIndex(($) => $.id === L);
              let M = v(N, y);
              O >= 0 && O < M && (M -= 1), e.move(L, M);
            },
            onDragEnd: () => s(null),
            children: [
              x && w ? /* @__PURE__ */ i.jsxs("span", { className: "project-tab-group-label", "data-group-label": w.set, title: f("tabs.groupLabel", { set: w.set }), children: [
                /* @__PURE__ */ i.jsx("i", { className: "ph ph-files", "aria-hidden": "true" }),
                w.set
              ] }) : null,
              /* @__PURE__ */ i.jsxs(
                Sn,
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
                    /* @__PURE__ */ i.jsx(OC, { id: g.id, revision: g.revision, images: e.images }),
                    /* @__PURE__ */ i.jsx("span", { className: "project-tab-name", children: g.name }),
                    j ? /* @__PURE__ */ i.jsx("span", { className: "sr-only", children: `, ${j}` }) : null,
                    g.changed ? /* @__PURE__ */ i.jsx("span", { className: "project-tab-marker", "data-tab-marker": g.id, role: "img", "aria-label": f("tabs.changed") }) : null
                  ]
                }
              ),
              /* @__PURE__ */ i.jsx(
                Li,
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
function FC(e, t) {
  let n = [], o = null;
  const r = (s) => {
    o = s, s(n);
  };
  return qe("project-tabs", t, /* @__PURE__ */ i.jsx(zC, { host: e, bind: r })), {
    setTabs(s) {
      n = s, o?.(s);
    }
  };
}
const _C = 3;
class BC {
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
    if (!r.moved && Math.hypot(t - this.start.x, n - this.start.y) <= _C) return;
    const s = this.stage.page(r.axis);
    if (!s) return this.cancel();
    r.moved = !0, r.pointer = { x: t, y: n }, r.position = this.stage.overRuler(r.axis, t, n) ? null : My(r.axis === "vertical" ? t : n, s.from, s.scale, s.size), o && (this.saidRemoval = r.position === null, this.stage.draw(r));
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
let tv = null;
const jl = /* @__PURE__ */ new Set();
function Hf(e) {
  tv = e;
  for (const t of jl) t();
}
function VC(e) {
  return jl.add(e), () => {
    jl.delete(e);
  };
}
function nv(e) {
  switch (e.fault) {
    case "duplicate":
      return f("guides.duplicate");
    case "outside":
      return f("guides.outside", { size: ge(e.size) });
    case "tooMany":
      return f("guides.tooMany", { limit: ge(Ty) });
    case "gone":
      return f("guides.gone");
    case "unreadable":
      return f("guides.unreadable");
  }
}
const Kc = (e) => f(e === "vertical" ? "guides.vertical" : "guides.horizontal");
function HC({ guide: e, outside: t, name: n, edit: o, refused: r, after: s }) {
  const a = rw(e.position), [c, l] = m.useState(a), [d, u] = m.useState(null), p = m.useRef(!1), h = (g, y) => {
    if (p.current) return;
    if (g === a) return u(null);
    const w = hh(g);
    if (w === e.position)
      return l(a), u(null);
    const x = w === null ? f("guides.notANumber") : o({ kind: "move", guide: e, position: w });
    if (x || w === null) {
      if (y) return u(x);
      l(a), u(null), x && r(x);
      return;
    }
    p.current = !0, y && s({ ...e, position: w });
  }, v = f("guides.position", { axis: Kc(e.axis) });
  return /* @__PURE__ */ i.jsxs(je, { gap: "xs", wrap: "nowrap", align: "flex-start", className: "guide-row", "data-guide": n, "data-axis": e.axis, children: [
    /* @__PURE__ */ i.jsx(J, { component: "span", size: "xs", className: "guide-axis", children: Kc(e.axis) }),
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
        "aria-label": f("guides.removeOne", { axis: Kc(e.axis), position: ge(e.position) }),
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
function qC({ edit: e }) {
  const [t, n] = m.useState("vertical"), [o, r] = m.useState(""), [s, a] = m.useState(null);
  return /* @__PURE__ */ i.jsxs("form", { className: "guide-add", onSubmit: (c) => {
    c.preventDefault();
    const l = hh(o), d = l === null ? f("guides.notANumber") : e({ kind: "add", axis: t, position: l });
    a(d), d || r("");
  }, children: [
    /* @__PURE__ */ i.jsx(
      jo,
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
function UC({ edit: e, refused: t }) {
  Ae();
  const n = m.useSyncExternalStore(VC, () => tv), { rulers: o } = m.useSyncExternalStore(Hp, Xo), r = m.useRef(null), s = m.useRef(null);
  if (m.useEffect(() => {
    const p = s.current;
    if (!p || !r.current) return;
    s.current = null;
    const h = [...r.current.querySelectorAll(".guide-row")];
    (("row" in p ? h.find((y) => y.dataset.guide === p.row) : h[Math.min(p.index, h.length - 1)])?.querySelector("row" in p ? "input" : ".guide-remove") ?? r.current.querySelector("#guide-new-position"))?.focus();
  }), !n) return null;
  const { canvas: a } = n, c = Zl(a), l = /* @__PURE__ */ new Map(), d = [...c].sort((p, h) => p.axis === h.axis ? p.position - h.position : p.axis === "vertical" ? -1 : 1).map((p) => {
    const h = `${p.axis}:${p.position}`, v = l.get(h) ?? 0;
    return l.set(h, v + 1), { guide: p, name: `${h}:${v}` };
  }), u = Ry(a);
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
        onClick: () => Mi("rulers"),
        children: f("view.rulers")
      }
    ),
    u ? /* @__PURE__ */ i.jsx(J, { size: "xs", role: "status", children: f("guides.unreadable") }) : /* @__PURE__ */ i.jsx(qC, { edit: e }, bo()),
    d.length > 0 && /* @__PURE__ */ i.jsx("div", { role: "group", "aria-label": f("guides.section"), className: "guide-list", children: d.map(({ guide: p, name: h }, v) => /* @__PURE__ */ i.jsx(
      HC,
      {
        name: h,
        guide: p,
        outside: !Ql(a, p),
        edit: e,
        refused: t,
        after: (g) => {
          s.current = g ? { row: `${g.axis}:${g.position}:0` } : { index: v };
        }
      },
      `${bo()}:${h}`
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
function WC(e, t, n) {
  return qe("guide-panel", e, /* @__PURE__ */ i.jsx(UC, { edit: t, refused: n }));
}
const qf = 6, KC = 3, kn = 1e-6, hs = { guide: 0, margin: 1, page: 2, layer: 3 };
function ov(e, t, n, o, r) {
  for (const s of e) {
    if (s.visible === !1 || t.has(s.id)) continue;
    const { transform: a } = s, c = a.rotation ?? 0;
    r.push(Wd({ x: a.x + n, y: a.y + o, width: a.width, height: a.height, rotation: c })), s.type === "group" && c === 0 && !a.flipHorizontal && !a.flipVertical && ov(s.children ?? [], t, n + a.x, o + a.y, r);
  }
  return r;
}
function Uf(e) {
  const t = [];
  for (const n of e.filter(({ at: o }) => Number.isFinite(o)).sort((o, r) => o.at - r.at || o.rank - r.rank)) {
    const o = t[t.length - 1];
    !o || n.at - o.at > kn ? t.push(n) : n.rank < o.rank && (t[t.length - 1] = n);
  }
  return t;
}
function Wf(e, t) {
  const n = t.map(({ start: a }) => a), o = t.map(({ start: a, size: c }) => a + c), r = (a) => ({ at: a, rank: hs.layer }), s = (a) => a.filter(Number.isFinite).sort((c, l) => c - l);
  return {
    edges: Uf([...e, ...n.map(r), ...o.map(r)]),
    centres: Uf([...e, ...t.map(({ start: a, size: c }) => r(a + c / 2))]),
    starts: s(n),
    ends: s(o)
  };
}
function rv({ canvas: e, layers: t, moving: n, guides: o, margins: r, view: s }) {
  const { width: a, height: c } = e, l = (x) => [0, x / 2, x].map((C) => ({ at: C, rank: hs.page })), d = l(a), u = l(c);
  if (o)
    for (const x of Zl(e))
      Ql(e, x) && (x.axis === "vertical" ? d : u).push({ at: x.position, rank: hs.guide });
  const p = r ? Iy(e) : null;
  if (p) {
    for (const x of [p.left, a - p.right]) d.push({ at: x, rank: hs.margin });
    for (const x of [p.top, c - p.bottom]) u.push({ at: x, rank: hs.margin });
  }
  const h = Math.max(0, s?.x ?? 0), v = Math.min(a, s ? s.x + s.width : a), g = Math.max(0, s?.y ?? 0), y = Math.min(c, s ? s.y + s.height : c), w = ov(t, n, 0, 0, []).filter((x) => !s || x.x < v && x.x + x.width > h && x.y < y && x.y + x.height > g);
  return {
    x: Wf(d, w.map((x) => ({ start: x.x, size: x.width }))),
    y: Wf(u, w.map((x) => ({ start: x.y, size: x.height })))
  };
}
function ui(e, t, n) {
  let o = 0, r = e.length;
  for (; o < r; ) {
    const s = o + r >> 1;
    n(e[s]) < t ? o = s + 1 : r = s;
  }
  return o;
}
const Kf = (e) => e;
function sv(e, t) {
  let n = null;
  for (const [o, { value: r, lines: s }] of e.entries()) {
    const a = ui(s, r, (c) => c.at);
    for (const c of [s[a - 1], s[a]]) {
      if (!c) continue;
      const l = Math.abs(c.at - r);
      l > t || (!n || l < n.distance - kn || l <= n.distance + kn && c.rank < n.rank) && (n = { edge: o, at: c.at, distance: l, rank: c.rank });
    }
  }
  return n;
}
function Sl(e, t) {
  const n = e[ui(e, t - kn, (o) => o.at)];
  return n && n.at <= t + kn ? n.at : void 0;
}
function GC(e, { axis: t, at: n }) {
  const { edges: o, centres: r } = t === "vertical" ? e.x : e.y;
  return Sl(o, n) !== void 0 || Sl(r, n) !== void 0;
}
function Gf(e, t, n, o, r) {
  const s = [0, t / 2, t], a = [o.edges, o.centres, o.edges], c = sv(s.map((p, h) => ({ value: e + p + n, lines: a[h] })), r);
  if (c) {
    const p = c.at - (e + s[c.edge]), h = s.flatMap((v, g) => Sl(a[g], e + v + p) ?? []);
    return { delta: p, at: [...new Set(h)] };
  }
  const l = e + n, d = o.ends[ui(o.ends, l + r + kn, Kf) - 1], u = o.starts[ui(o.starts, l + t - r - kn, Kf)];
  if (d !== void 0 && u !== void 0 && u - d >= t) {
    const p = d + (u - d - t) / 2;
    if (Math.abs(p - l) <= r) return { delta: p - e, at: [d, u] };
  }
  return { delta: Math.round(n) + 0, at: [] };
}
const kl = (e, t) => [
  ...e.map((n) => ({ axis: "vertical", at: n })),
  ...t.map((n) => ({ axis: "horizontal", at: n }))
];
function YC(e, t, n, o, r) {
  if (!o) return { dx: Math.round(t) + 0, dy: Math.round(n) + 0, marks: [] };
  const s = Gf(e.x, e.width, t, o.x, r), a = Gf(e.y, e.height, n, o.y, r);
  return { dx: s.delta, dy: a.delta, marks: kl(s.at, a.at) };
}
function XC(e, t, n, o, { ratio: r, centre: s }, a, c) {
  const l = (h, v, g, y, w) => {
    if (g === 0 || v <= 0) return null;
    const x = g > 0 ? h + v : h, C = g > 0 ? h : h + v, j = sv((s ? [x + y, C - y] : [x + y]).map((L) => ({ value: L, lines: w.edges })), c);
    if (!j) return null;
    const k = j.edge === 0 ? j.at - x : C - j.at, N = 1 + g * k * (s ? 2 : 1) / v;
    return N * v < Math.min(1, v) ? null : { delta: k, at: j.at, distance: j.distance, factor: N };
  }, d = { x: t.includes("e") ? 1 : t.includes("w") ? -1 : 0, y: t.includes("s") ? 1 : t.includes("n") ? -1 : 0 };
  if (r && d.x && d.y && e.width > 0 && e.height > 0) {
    const h = s ? 2 : 1, v = 1 + d.x * n * h / e.width, g = 1 + d.y * o * h / e.height, y = Math.abs(v - 1) >= Math.abs(g - 1) ? v : g, w = (k, N, L) => k * (L - 1) * N / h, x = l(e.x, e.width, d.x, w(d.x, e.width, y), a.x), C = l(e.y, e.height, d.y, w(d.y, e.height, y), a.y), j = x && (!C || x.distance <= C.distance + kn) ? x : C;
    return j ? {
      dx: w(d.x, e.width, j.factor),
      dy: w(d.y, e.height, j.factor),
      marks: kl(j === x ? [j.at] : [], j === x ? [] : [j.at])
    } : { dx: n, dy: o, marks: [] };
  }
  const u = l(e.x, e.width, d.x, n, a.x), p = l(e.y, e.height, d.y, o, a.y);
  return { dx: u?.delta ?? n, dy: p?.delta ?? o, marks: kl(u ? [u.at] : [], p ? [p.at] : []) };
}
function JC(e, t) {
  return t.filter(({ axis: n, at: o }) => {
    const [r, s] = n === "vertical" ? [e.x, e.width] : [e.y, e.height];
    return Math.abs(r - o) <= kn || Math.abs(r + s - o) <= kn;
  });
}
const Cl = (e) => e.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase();
function ZC(e) {
  return e.map((t) => ({
    item: t,
    text: Cl(t.label),
    extra: Cl(`${t.group} ${t.keywords ?? ""}`)
  }));
}
function Yf(e, t) {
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
function QC(e, t, n = 60) {
  const o = Cl(t.trim()).split(/\s+/).filter(Boolean);
  if (!o.length) return e.slice(0, n).map((s) => s.item);
  const r = [];
  for (const { item: s, text: a, extra: c } of e) {
    let l = 0;
    for (const d of o)
      if (l += Math.min(Yf(a, d), 4 + Yf(c, d)), !Number.isFinite(l)) break;
    Number.isFinite(l) && r.push({ item: s, rank: l });
  }
  return r.sort((s, a) => s.rank - a.rank).slice(0, n).map((s) => s.item);
}
function e1(e) {
  return e === "canvas" ? f("shortcuts.canvasOnly") : e === "tabs" ? f("shortcuts.inTabs") : e === "tree" ? f("shortcuts.inTree") : e === "text" ? f("shortcuts.inText") : "";
}
function t1() {
  return /* @__PURE__ */ i.jsxs(pe, { gap: "sm", id: "shortcut-list", children: [
    qp.map(({ id: e, label: t, bindings: n }) => /* @__PURE__ */ i.jsxs(je, { gap: "xs", justify: "space-between", className: "shortcut-row", children: [
      /* @__PURE__ */ i.jsx(J, { size: "sm", children: f(t) }),
      /* @__PURE__ */ i.jsx(je, { gap: 4, children: n.map(({ keys: o, scope: r }) => /* @__PURE__ */ i.jsxs("span", { className: "shortcut-binding", children: [
        e1(r),
        " ",
        /* @__PURE__ */ i.jsx(bs, { size: "sm", children: $u(o) })
      ] }, o)) })
    ] }, e)),
    /* @__PURE__ */ i.jsx(J, { size: "sm", children: f("canvas.resizeHelp") }),
    /* @__PURE__ */ i.jsx(J, { size: "sm", children: f("properties.scrub") }),
    /* @__PURE__ */ i.jsxs(je, { justify: "space-between", children: [
      /* @__PURE__ */ i.jsx(J, { size: "sm", children: f("canvas.zoomLabel") }),
      /* @__PURE__ */ i.jsxs(bs, { size: "sm", children: [
        $u("Mod"),
        " + ",
        f("shortcuts.wheel")
      ] })
    ] })
  ] });
}
function n1({ commands: e, choose: t }) {
  const [n, o] = m.useState(""), [r, s] = m.useState(0), a = m.useRef(null), c = m.useMemo(() => ZC(e), [e]), l = m.useMemo(() => QC(c, n), [c, n]);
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
      Sn,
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
          d.hint && /* @__PURE__ */ i.jsx(bs, { size: "xs", children: d.hint })
        ]
      },
      d.id
    )) }),
    !l.length && /* @__PURE__ */ i.jsx(J, { role: "status", size: "sm", c: "dimmed", children: f("commands.empty") }),
    /* @__PURE__ */ i.jsxs(je, { gap: "xs", justify: "flex-end", children: [
      /* @__PURE__ */ i.jsx(bs, { children: "↵" }),
      /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: f("commands.choose") }),
      /* @__PURE__ */ i.jsx(bs, { children: "Esc" }),
      /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: f("common.close") })
    ] })
  ] });
}
function o1(e) {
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
        children: r === "shortcuts" ? /* @__PURE__ */ i.jsx(t1, {}) : r && /* @__PURE__ */ i.jsx(n1, { commands: r, choose: (c) => {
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
const Ms = (e) => /* @__PURE__ */ i.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" }), Xf = {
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
function av({ kind: e, operation: t }) {
  return e === "undone" ? f("activity.undone") : e === "redone" ? f("activity.redone") : e === "batchApplied" ? f("activity.batch") : t && Object.hasOwn(Xf, t) ? f(Xf[t]) : f("activity.changed");
}
function iv(e) {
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
function r1() {
  Ae();
  const e = Up("agents");
  return e.length === 0 ? null : /* @__PURE__ */ i.jsxs("section", { className: "activity-presence", children: [
    /* @__PURE__ */ i.jsx("strong", { children: Ke("agents.connected", e.length) }),
    /* @__PURE__ */ i.jsx("ul", { children: e.map(({ name: t, tool: n }, o) => /* @__PURE__ */ i.jsxs("li", { children: [
      Ms(n ? "pulse" : "robot"),
      /* @__PURE__ */ i.jsx("bdi", { title: t, children: t || f("activity.agent") }),
      n && /* @__PURE__ */ i.jsx("bdi", { className: "activity-tool", title: n, children: n })
    ] }, o)) })
  ] });
}
function cv(e) {
  const t = e === "pseudo" ? "en" : e;
  return {
    short: new Intl.DateTimeFormat(t, { timeStyle: "medium" }),
    full: new Intl.DateTimeFormat(t, { dateStyle: "medium", timeStyle: "medium" })
  };
}
const s1 = m.memo(function({ entry: t, workspace: n, dates: o, onAction: r }) {
  Ae();
  const s = m.useId(), a = t.source === "cli" ? "cli" : t.actor.kind, c = iv(a), l = a === "human" && t.actor.detail === "reference UI" ? null : t.actor.detail, d = t.recordedAt ? new Date(t.recordedAt) : null, u = t.layerName || t.layerId, p = t.actor.kind === "agent" && (t.kind === "applied" || t.kind === "batchApplied"), h = u && f("activity.focus", { layer: u });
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
        /* @__PURE__ */ i.jsx("strong", { className: "activity-operation", children: av(t) }),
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
            leftSection: Ms("crosshair"),
            onClick: () => {
              r?.(), Du().focus(t);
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
              leftSection: Ms("arrow-counter-clockwise"),
              onClick: () => {
                r?.(), Du().undo(t);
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
function lv({ scope: e, onAction: t }) {
  Ae();
  const n = Up(e), o = bo(), r = m.useMemo(() => cv(o), [o]);
  return /* @__PURE__ */ i.jsxs("div", { className: "activity-view", children: [
    /* @__PURE__ */ i.jsx(r1, {}),
    n.length === 0 ? /* @__PURE__ */ i.jsxs("p", { className: "activity-empty", children: [
      Ms("pulse"),
      f(e === "workspace" ? "activity.emptyWorkspace" : "activity.emptyProject")
    ] }) : /* @__PURE__ */ i.jsx("ol", { className: "activity-feed", "aria-label": f(e === "workspace" ? "activity.workspace" : "activity.tab"), children: n.map((s) => /* @__PURE__ */ i.jsx(
      s1,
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
function a1() {
  Ae();
  const [e, t] = m.useState(!1), n = m.useCallback(() => t(!1), []);
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx(
      re,
      {
        id: "home-activity-toggle",
        type: "button",
        variant: "default",
        leftSection: Ms("pulse"),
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
        children: e && /* @__PURE__ */ i.jsx("div", { id: "home-activity", children: /* @__PURE__ */ i.jsx(lv, { scope: "workspace", onAction: n }) })
      }
    )
  ] });
}
const mo = (e) => /* @__PURE__ */ i.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" });
function Ts(e) {
  return e.name ?? (e.type === "text" ? e.text : e.type) ?? e.type;
}
function i1(e) {
  return e.type === "shape" ? { rect: "ph-square", ellipse: "ph-circle", line: "ph-line-segment", path: "ph-bezier-curve" }[ed(e) ?? ""] ?? "ph-shapes" : { text: "ph-text-t", image: "ph-image", svg: "ph-pen-nib", group: "ph-stack" }[e.type] ?? "ph-square";
}
function c1({ layer: e, offset: t, source: n }) {
  const o = m.useRef(null), r = m.useRef(n);
  r.current = n;
  const s = n && Ay(e) ? Ly(e, n, t) : null, [a, c] = m.useState(!1), [l, d] = m.useState(() => s ? Ou(s) : null);
  return m.useEffect(() => {
    if (!o.current || typeof IntersectionObserver > "u") return;
    const u = new IntersectionObserver((p) => c(p.some((h) => h.isIntersecting)));
    return u.observe(o.current), () => u.disconnect();
  }, []), m.useEffect(() => {
    if (!s) {
      d(null);
      return;
    }
    const u = Ou(s);
    if (u) {
      d(u);
      return;
    }
    if (!a) return;
    const p = n.project;
    return $y(p, s, () => {
      const h = r.current;
      return h && h.project === p ? Dy(e, h, t) : null;
    }, d);
  }, [s, a]), /* @__PURE__ */ i.jsxs(ae, { ref: o, className: "layer-icon", "data-thumbnail": l ? "" : void 0, children: [
    mo(i1(e)),
    l ? /* @__PURE__ */ i.jsx("img", { className: "layer-thumb", src: l, alt: "", draggable: !1 }) : null
  ] });
}
function Ca({ name: e, label: t }) {
  return /* @__PURE__ */ i.jsx("span", { className: "layer-mark", role: "img", title: f(t), "aria-label": f(t), children: mo(e) });
}
function l1({ layer: e, finish: t }) {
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
      defaultValue: Ts(e),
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
function d1({ layer: e, depth: t, parent: n, offset: o, inheritedGuard: r, snapshot: s, commands: a, elementProps: c, renaming: l, startRename: d, finishRename: u, expanded: p, hasChildren: h, toggleExpanded: v }) {
  const [g, y] = m.useState(!1), [w, x] = m.useState(!1), C = m.useRef(null);
  m.useEffect(() => () => {
    C.current && clearTimeout(C.current.timer);
  }, []);
  const j = s.selectedIds.includes(e.id), k = !r && ks(e), N = r || !!Qa(e), L = !r && !e.protected && !e.readOnly, O = ($, T) => {
    j || a.select(e.id, !1), a.contextMenu?.(e.id, $, T);
  }, M = () => {
    C.current && clearTimeout(C.current.timer);
  };
  return /* @__PURE__ */ i.jsx(
    ae,
    {
      ...c,
      className: `${c.className} layer${j ? " selected" : ""}${N ? " guarded" : ""}${e.visible === !1 ? " hidden-layer" : ""}${g ? " dragging" : ""}${w ? " drop-target" : ""}`,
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
        M();
        const T = $.clientX, B = $.clientY;
        C.current = { x: T, y: B, fired: !1, timer: setTimeout(() => {
          C.current && (C.current.fired = !0), O(T, B);
        }, 450) };
      },
      onPointerMove: ($) => {
        C.current && Math.hypot($.clientX - C.current.x, $.clientY - C.current.y) > 8 && M();
      },
      onPointerUp: M,
      onPointerCancel: M,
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
        const T = $.dataTransfer.getData("text/plain");
        if (!T || T === e.id || !s.document) return;
        const B = Be(Ie(s.document)), F = n ? B.find((V) => V.layer.id === n)?.layer : null, _ = F?.type === "group" ? F.children ?? [] : Ie(s.document), D = Math.max(0, _.findIndex((V) => V.id === e.id) + 1);
        a.reorder(T, e.id, e.type === "group" ? { at: "in", parent: e.id } : n ? { at: "in", parent: n, index: D } : { at: "root", index: D });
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
            children: mo(p ? "ph-caret-down" : "ph-caret-right")
          }
        ) : /* @__PURE__ */ i.jsx("span", { className: "layer-caret", "aria-hidden": "true" }),
        /* @__PURE__ */ i.jsx(c1, { layer: e, offset: o, source: s.thumbnails ?? null }),
        /* @__PURE__ */ i.jsx(ae, { style: { flex: 1, minWidth: 0 }, children: l ? /* @__PURE__ */ i.jsx(l1, { layer: e, finish: ($) => {
          u(), $ !== null && $ !== (e.name ?? "") && a.rename(e.id, $);
        } }) : /* @__PURE__ */ i.jsx(
          J,
          {
            component: "span",
            className: "name",
            size: "sm",
            truncate: !0,
            title: Qa(e) ?? f("layers.renameHint"),
            onDoubleClick: ($) => {
              $.stopPropagation(), k && d();
            },
            children: Ts(e)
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
            children: mo(e.locked ? "ph-lock" : "ph-lock-open")
          }
        ) : e.protected ? /* @__PURE__ */ i.jsx(Ca, { name: "ph-shield-check", label: "layers.protectedMark" }) : e.readOnly ? /* @__PURE__ */ i.jsx(Ca, { name: "ph-shield", label: "layers.readOnlyMark" }) : e.locked ? /* @__PURE__ */ i.jsx(Ca, { name: "ph-lock", label: "layers.lockedMark" }) : null }),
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
            children: mo(e.visible === !1 ? "ph-eye-slash" : "ph-eye")
          }
        ) : e.visible === !1 ? /* @__PURE__ */ i.jsx(Ca, { name: "ph-eye-slash", label: "layers.hiddenMark" }) : null })
      ] })
    }
  );
}
function u1({ snapshot: e, commands: t }) {
  Ae();
  const [n, o] = m.useState(null), [r, s] = m.useState({}), a = e.document ? Ie(e.document) : [], c = m.useMemo(() => {
    const p = e.query.trim().toLowerCase(), h = (y) => Ts(y).toLowerCase().includes(p) || y.type === "group" && (y.children ?? []).some(h), v = (y, w) => {
      const x = y.transform;
      return w && !x.rotation && !x.flipHorizontal && !x.flipVertical ? { x: w.x + x.x, y: w.y + x.y } : null;
    }, g = (y, w, x, C) => [...y].reverse().filter((j) => !p || h(j)).map((j) => ({
      value: j.id,
      label: Ts(j),
      layer: j,
      parent: w,
      guarded: x,
      offset: C,
      ...j.type === "group" ? { children: g(j.children ?? [], j.id, x || !ks(j), v(j, C)) } : {}
    }));
    return g(e.document ? Ie(e.document) : [], null, !1, { x: 0, y: 0 });
  }, [e.document, e.query]), l = m.useMemo(() => {
    const p = /* @__PURE__ */ new Map(), h = (v) => {
      for (const g of v)
        p.set(g.value, g), g.children && h(g.children);
    };
    return h(c), p;
  }, [c]), d = m.useMemo(() => Object.fromEntries([...l.keys()].map((p) => [p, r[p] ?? !0])), [l, r]), u = yg({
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
    cc,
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
        if (v && (p.key === "F2" && (p.preventDefault(), p.stopPropagation(), !v.guarded && ks(v.layer) && o(v.value)), (p.key === "Enter" || p.key === " ") && (p.preventDefault(), p.stopPropagation(), t.select(v.value, p.shiftKey || p.ctrlKey || p.metaKey)), p.key === "F10" && p.shiftKey)) {
          p.preventDefault(), p.stopPropagation(), e.selectedIds.includes(v.value) || t.select(v.value, !1);
          const g = (h.classList.contains("layer") ? h : h.querySelector(".layer")).getBoundingClientRect();
          t.contextMenu?.(v.value, g.left + 24, g.top + 24);
        }
      },
      renderNode: ({ node: p, level: h, elementProps: v, expanded: g, hasChildren: y }) => {
        const { layer: w, parent: x, guarded: C, offset: j } = p;
        return /* @__PURE__ */ i.jsx(
          d1,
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
            toggleExpanded: () => u.toggleExpanded(w.id)
          }
        );
      }
    }
  ) : /* @__PURE__ */ i.jsx(ae, { component: "ul", id: "layers", role: "tree", "aria-label": f("layers.tab"), m: 0, p: 0, style: { listStyle: "none" }, children: /* @__PURE__ */ i.jsx(ae, { component: "li", className: `layers-empty${a.length ? " compact" : ""}`, p: "md", children: /* @__PURE__ */ i.jsxs(pe, { gap: "xs", align: "center", children: [
    /* @__PURE__ */ i.jsx(ae, { children: mo(a.length ? "ph-magnifying-glass" : "ph-stack-simple") }),
    /* @__PURE__ */ i.jsx(J, { fw: 600, children: f(a.length ? "layers.noMatching" : "layers.none") }),
    /* @__PURE__ */ i.jsx(J, { size: "sm", c: "dimmed", children: f(a.length ? "layers.trySearch" : "layers.emptyHint") })
  ] }) }) });
}
function f1({ snapshot: e }) {
  Ae();
  const t = [...e.history?.entries ?? []].reverse(), n = e.history?.position ?? 0, o = t.find((c) => c.position === n), r = bo(), s = m.useMemo(() => cv(r), [r]), a = new Map(e.document ? Be(Ie(e.document)).map(({ layer: c }) => [c.id, Ts(c).slice(0, 100)]) : []);
  return /* @__PURE__ */ i.jsxs(ae, { component: "ol", id: "history", m: 0, children: [
    t.length === 0 ? /* @__PURE__ */ i.jsx(ae, { component: "li", className: "history-empty", children: /* @__PURE__ */ i.jsx(J, { size: "sm", c: "dimmed", children: f("history.empty") }) }) : null,
    t.map((c) => {
      const l = c.position > n, d = c === o, u = c.recordedAt ? new Date(c.recordedAt) : null, p = av({ kind: c.kind, operation: c.operation?.op }), h = c.outcome, v = [.../* @__PURE__ */ new Set([...h?.created ?? [], ...h?.changed ?? [], ...h?.removed ?? []])], g = v.length === 1 ? a.get(v[0]) : null, y = g ? `${p} · ${g}` : p, w = c.actor.detail === "reference UI" ? null : c.actor.detail, x = [iv(c.actor.kind), w].filter(Boolean).join(" · ");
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
              /* @__PURE__ */ i.jsxs(J, { component: "span", className: "history-actor", size: "xs", truncate: !0, title: x, children: [
                x,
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
function p1({ snapshot: e, commands: t }) {
  Ae();
  const [n, o] = m.useState(e.dock ?? "properties");
  m.useEffect(() => {
    e.dock && o(e.dock);
  }, [e.dock]);
  const r = e.document ? Be(Ie(e.document)) : [], s = r.filter((d) => e.selectedIds.includes(d.layer.id)), a = s.length > 0 && s.every((d) => {
    if (!ks(d.layer)) return !1;
    let u = d.parent;
    for (; u; ) {
      const p = r.find((h) => h.layer.id === u);
      if (!p || !ks(p.layer)) return !1;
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
              disabled: Jf(e.document),
              placeholder: f(Jf(e.document) ? "layers.noSearch" : "layers.searchPlaceholder"),
              "aria-label": f("layers.searchPlaceholder"),
              onChange: (d) => t.setQuery(d.currentTarget.value)
            }
          ),
          /* @__PURE__ */ i.jsx(u1, { snapshot: e, commands: t }),
          /* @__PURE__ */ i.jsxs(je, { className: "structure-actions", gap: "xs", wrap: "nowrap", hidden: !a, children: [
            /* @__PURE__ */ i.jsx(
              re,
              {
                id: "group-layers",
                variant: "default",
                size: "xs",
                hidden: !c,
                disabled: !c,
                leftSection: mo("ph-stack"),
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
                leftSection: mo("ph-trash"),
                onClick: t.deleteSelection,
                children: f("layers.deleteButton")
              }
            )
          ] })
        ] }) }),
        /* @__PURE__ */ i.jsx(gt.Panel, { value: "history", id: "history-view", className: "dock-view", children: /* @__PURE__ */ i.jsx(f1, { snapshot: e }) }),
        /* @__PURE__ */ i.jsx(gt.Panel, { value: "activity", id: "activity-view", "aria-labelledby": "activity-tab", className: "dock-view", children: n === "activity" && /* @__PURE__ */ i.jsx(lv, { scope: "project" }) })
      ]
    }
  );
}
function Jf(e) {
  return !e || Ie(e).length === 0;
}
function h1(e, t, n) {
  let o = (a) => {
  };
  function r() {
    const [a, c] = m.useState(t);
    return m.useEffect(() => (o = (l) => c({ ...l }), () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ i.jsx(p1, { snapshot: a, commands: n });
  }
  const s = qe("structure", e, /* @__PURE__ */ i.jsx(r, {}));
  return { setSnapshot: (a) => o(a), destroy: s };
}
function dv(e) {
  return typeof e != "string" || !/^#[\da-f]{6}([\da-f]{2})?$/i.test(e) ? null : e.toLowerCase().replace(/^(#[\da-f]{6})ff$/, "$1");
}
function m1(e) {
  const t = /* @__PURE__ */ new Set(), n = (r) => {
    const s = dv(r);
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
function g1(e, t) {
  const n = dv(t);
  return n ? [n, ...e.filter((o) => o !== n)].slice(0, 8) : e;
}
let El = [], fi = null, uv = null;
function fv(e) {
  fi !== e && (fi = e, uv = null);
}
function v1({ choose: e }) {
  const t = uv ??= fi ? m1(fi) : [];
  return /* @__PURE__ */ i.jsx(Pn.Autosize, { mah: 144, children: [["recent", El], ["document", t]].map(([n, o]) => o.length > 0 && /* @__PURE__ */ i.jsxs(pe, { gap: 4, mb: 4, "data-swatches": n, children: [
    /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", children: f(n === "recent" ? "paint.recent" : "paint.document") }),
    /* @__PURE__ */ i.jsx(je, { gap: 4, role: "group", "aria-label": f(n === "recent" ? "paint.recent" : "paint.document"), children: o.map((r) => /* @__PURE__ */ i.jsx(
      Qo,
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
const Zf = /^#[\da-f]{6}(?:[\da-f]{2})?$/i;
function Qf(e) {
  return typeof e == "string" ? e : JSON.stringify(e, null, 2);
}
function pi(e) {
  return Array.isArray(e) ? `[${e.map(pi).join(",")}]` : e && typeof e == "object" ? `{${Object.keys(e).sort().map(
    (t) => `${JSON.stringify(t)}:${pi(e[t])}`
  ).join(",")}}` : JSON.stringify(e);
}
function ep(e, t) {
  if (typeof e == "string" && typeof t == "string") {
    const n = (o) => {
      const r = /^#([\da-f]{6})([\da-f]{2})?$/i.exec(o);
      return r ? `${r[1].toLowerCase()}${(r[2] ?? "ff").toLowerCase()}` : o;
    };
    return n(e) === n(t);
  }
  return pi(e) === pi(t);
}
function pv({ id: e, label: t, value: n, className: o, compact: r = !1, disabled: s = !1, onCommit: a, badText: c, onBadText: l, clear: d }) {
  Ae();
  const u = typeof n == "string" ? n : "#000000", [p, h] = m.useState(typeof n == "string" || c !== void 0 ? "solid" : "json"), [v, g] = m.useState(c ?? u), [y, w] = m.useState(Qf(n)), [x, C] = m.useState(c !== void 0), [j, k] = m.useState(""), [N, L] = m.useState(!1), [O, M] = m.useState(!1), $ = m.useRef(n);
  m.useEffect(() => {
    l?.(p === "solid" && !Zf.test(v.trim()) ? v : void 0);
  }, [p, v]);
  function T(D) {
    let V = D.trim();
    if (!Zf.test(V)) {
      C(!0);
      return;
    }
    C(!1), typeof $.current == "string" && /^#[\da-f]{6}$/i.test($.current) && /^#([\da-f]{6})ff$/i.test(V) && (V = V.slice(0, 7)), k(""), !ep($.current, V) && (El = g1(El, V), $.current = V, a(V));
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
    C(!1), !ep($.current, V) && ($.current = V, a(V));
  }
  const F = /* @__PURE__ */ i.jsxs(pe, { gap: "xs", className: "paint-input", "data-paint-editor": e, "data-unapplied-paint": x || void 0, children: [
    /* @__PURE__ */ i.jsx(
      jo,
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
            onChangeEnd: T,
            onBlur: (D) => T(D.currentTarget.value),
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
                onClick: () => M(!O),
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
      O && !s && /* @__PURE__ */ i.jsx(v1, { choose: (D) => {
        g(D), T(D), M(!1);
      } })
    ] }) : /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
      /* @__PURE__ */ i.jsx(
        qo,
        {
          id: `${e}-json`,
          classNames: { input: o ? `${o} paint-json` : "paint-json" },
          label: t,
          value: y,
          onChange: (D) => {
            w(D.currentTarget.value), C(D.currentTarget.value !== Qf($.current));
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
            "data-unapplied-paint": x || void 0,
            onClick: () => L((D) => !D),
            children: /* @__PURE__ */ i.jsx("span", { className: "paint-swatch", "aria-hidden": "true", style: _ })
          }
        ) }),
        /* @__PURE__ */ i.jsx(_t.Dropdown, { className: "paint-popover", "data-paint-popover": e, children: F })
      ]
    }
  );
}
let b1 = 0;
function hv(e, t) {
  return qe(`paint-${++b1}`, e, /* @__PURE__ */ i.jsx(pv, { ...t }));
}
let mv = 0;
function dc(e) {
  return JSON.stringify([e.project, e.document, e.layer]);
}
function gv(e) {
  const t = e.runs.every(Pl) && e.runs.map((n) => n.text).join("") === e.text;
  return { capture: structuredClone(e), rows: e.runs.map((n) => ({ key: ++mv, raw: structuredClone(n), legacy: !t || !Pl(n) })), error: "", pending: !1 };
}
function Nl(e = "") {
  return { key: ++mv, raw: { text: e } };
}
function Ha(e) {
  return !e.legacy && !!e.raw && typeof e.raw == "object" && !Array.isArray(e.raw) && typeof e.raw.text == "string";
}
function Pl(e) {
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
function x1(e, t, n) {
  const o = structuredClone(e);
  return n === void 0 ? delete o[t] : o[t] = structuredClone(n), o;
}
function mr(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Gc(e, t) {
  return Object.fromEntries(Object.entries(structuredClone(e)).filter(([n]) => !t.includes(n)));
}
function tp(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  for (const o of e) {
    if (!mr(o) || typeof o.offset != "number" || !Number.isFinite(o.offset)) continue;
    const r = o.offset;
    t.has(r) && n.add(r), t.set(r, o);
  }
  for (const o of n) t.delete(o);
  return t;
}
function w1(e, t) {
  if (!mr(e) || !mr(t) || e.kind !== t.kind || !["linear", "radial"].includes(String(t.kind))) return structuredClone(t);
  const n = t.kind === "radial", o = {
    ...Gc(e, n ? ["kind", "center", "radius", "stops"] : ["kind", "angle", "stops"]),
    ...structuredClone(t)
  };
  if (Array.isArray(e.stops) && Array.isArray(t.stops)) {
    const r = tp(e.stops), s = tp(t.stops);
    o.stops = t.stops.map((a) => {
      if (!mr(a) || typeof a.offset != "number" || !s.has(a.offset)) return structuredClone(a);
      const c = r.get(a.offset);
      return { ...c ? Gc(c, ["offset", "color", "alpha"]) : {}, ...structuredClone(a) };
    });
  }
  if (n && mr(e.center)) {
    const r = Gc(e.center, ["x", "y"]);
    mr(t.center) ? o.center = { ...r, ...structuredClone(t.center) } : !Object.hasOwn(t, "center") && Object.keys(r).length && (o.center = { ...r, x: 0.5, y: 0.5 });
  }
  return o;
}
function Ml(e) {
  return JSON.stringify(e.rows.map((t) => t.raw)) !== JSON.stringify(e.capture.runs);
}
function j1(e) {
  if (!Ml(e)) return null;
  const t = e.rows.map((o) => structuredClone(o.raw)), n = { op: "update", id: e.capture.layer, runs: t };
  if (t.length && e.rows.every(Ha) && t.every(Pl)) {
    const o = t.map((r) => r.text).join("");
    o !== e.capture.text && Object.assign(n, { text: o });
  }
  return n;
}
function S1(e) {
  Ae();
  const [, t] = m.useState(0), n = m.useRef(null), o = dc(e.capture), r = e.drafts.get(o), s = e.disabled || !!r?.pending || !!r?.reconcile, a = () => t((g) => g + 1), c = (g) => requestAnimationFrame(() => {
    (n.current ?? [...document.querySelectorAll("[data-runs-editor]")].find((w) => w.dataset.runsIdentity === o))?.querySelector(g)?.focus();
  }), l = (g) => {
    e.drafts.set(o, g), a();
  }, d = () => {
    l(gv(e.capture)), c("#runs-add");
  }, u = (g, y, w) => {
    if (!r || s) return;
    const x = r.rows[g];
    Ha(x) && (x.raw = x1(x.raw, y, w), r.error = "", l(r));
  };
  async function p() {
    if (!r || s || !Ml(r)) return;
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
  function v(g, y, w, x, C) {
    const j = g[w], k = j != null, N = `run-${r.rows[y].key}-${w}`, L = `${f("runs.row", { number: y + 1 })}: ${f(x)}`;
    return /* @__PURE__ */ i.jsxs(pe, { gap: 4, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ i.jsx(
        wr,
        {
          "aria-label": `${L}: ${f("runs.mode")}`,
          label: f(x),
          size: "xs",
          value: k ? "value" : "inherit",
          data: [{ value: "inherit", label: f("runs.inherit") }, { value: "value", label: f("runs.override") }],
          disabled: s,
          onChange: (O) => u(y, w, O === "inherit" ? void 0 : C)
        }
      ),
      w === "fontFamily" ? /* @__PURE__ */ i.jsx(Yk, { host: e.fonts, label: L, value: String(k ? j : C), disabled: s || !k, onCommit: (O) => u(y, w, O) }) : w === "fontStyle" ? /* @__PURE__ */ i.jsx(
        wr,
        {
          id: N,
          "aria-label": L,
          size: "xs",
          value: String(k ? j : C),
          disabled: s || !k,
          data: [{ value: "normal", label: f("runs.normal") }, { value: "italic", label: f("runs.italic") }],
          onChange: (O) => u(y, w, O)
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
            const M = O.currentTarget.value;
            u(y, w, M === "" ? "" : Number(M));
          }
        }
      )
    ] }, w);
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
            [[-1, "runs.up"], [1, "runs.down"]].map(([w, x]) => /* @__PURE__ */ i.jsx(
              re,
              {
                size: "compact-xs",
                variant: "subtle",
                "aria-label": `${f(x)}: ${y + 1}`,
                "data-run-move": w,
                disabled: s || y + w < 0 || y + w >= r.rows.length,
                onClick: () => {
                  [r.rows[y], r.rows[y + w]] = [r.rows[y + w], r.rows[y]], l(r), c(`[data-run-row="${g.key}"] textarea`);
                },
                children: f(x)
              },
              w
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
        Ha(g) ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
          /* @__PURE__ */ i.jsx(
            qo,
            {
              "data-run-text": !0,
              "aria-label": `${f("runs.text")}: ${y + 1}`,
              label: f("runs.text"),
              value: g.raw.text,
              autosize: !0,
              minRows: 2,
              disabled: s,
              onChange: (w) => u(y, "text", w.currentTarget.value)
            }
          ),
          /* @__PURE__ */ i.jsxs(Fn, { cols: 2, spacing: "xs", children: [
            v(g.raw, y, "fontFamily", "editor.fontFamily", e.layer.fontFamily),
            v(g.raw, y, "fontSize", "properties.fontSize", e.layer.fontSize),
            v(g.raw, y, "fontWeight", "properties.weight", e.layer.fontWeight ?? 400),
            v(g.raw, y, "fontStyle", "properties.style", e.layer.fontStyle ?? "normal"),
            v(g.raw, y, "letterSpacing", "properties.letterSpacing", e.layer.letterSpacing ?? 0)
          ] }),
          /* @__PURE__ */ i.jsx(
            wr,
            {
              size: "xs",
              label: f("properties.colour"),
              "aria-label": `${f("runs.fillMode")}: ${y + 1}`,
              "data-run-fill-mode": !0,
              value: Object.hasOwn(g.raw, "color") ? g.raw.color === null ? "none" : "value" : "inherit",
              disabled: s,
              data: [{ value: "inherit", label: f("runs.inherit") }, { value: "none", label: f("runs.noFill") }, { value: "value", label: f("runs.override") }],
              onChange: (w) => u(y, "color", w === "inherit" ? void 0 : w === "none" ? null : e.layer.color ?? "#000000")
            }
          ),
          Object.hasOwn(g.raw, "color") && g.raw.color !== null && /* @__PURE__ */ i.jsx(
            pv,
            {
              id: `run-${g.key}-paint`,
              label: `${f("properties.colour")}: ${y + 1}`,
              value: g.raw.color,
              disabled: s,
              onCommit: (w) => u(y, "color", w1(r.rows[y].raw.color, w))
            },
            `${g.key}-${typeof g.raw.color}`
          )
        ] }) : /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
          /* @__PURE__ */ i.jsx(J, { size: "xs", c: "orange", children: f("runs.unsupported") }),
          /* @__PURE__ */ i.jsx(qo, { "aria-label": `${f("runs.raw")}: ${y + 1}`, value: JSON.stringify(g.raw, null, 2), readOnly: !0, autosize: !0, maxRows: 6 })
        ] })
      ] }) }) }, g.key)) }) }),
      /* @__PURE__ */ i.jsxs(je, { gap: "xs", children: [
        /* @__PURE__ */ i.jsx(re, { id: "runs-add", size: "xs", variant: "light", disabled: s, onClick: () => {
          const g = Nl(r.rows.length === 0 && r.capture.runs.length === 0 ? r.capture.text : "");
          r.rows.push(g), l(r), c(`[data-run-row="${g.key}"] textarea`);
        }, children: f("runs.add") }),
        /* @__PURE__ */ i.jsx(re, { id: "runs-clear", size: "xs", variant: "light", disabled: s || !r.rows.length, onClick: () => {
          r.rows = [], l(r), c("#runs-add");
        }, children: f("runs.clear") }),
        r.rows.some((g) => !Ha(g)) && /* @__PURE__ */ i.jsx(re, { id: "runs-replace", size: "xs", variant: "light", disabled: s, onClick: () => {
          const g = Nl(r.capture.text);
          r.rows = [g], l(r), c(`[data-run-row="${g.key}"] textarea`);
        }, children: f("runs.replace") })
      ] }),
      r.error && /* @__PURE__ */ i.jsx(J, { id: "runs-error", role: "alert", tabIndex: -1, size: "xs", c: "red", children: r.error }),
      (r.error || r.capture.version !== e.capture.version) && /* @__PURE__ */ i.jsx(re, { id: "runs-reload", size: "xs", variant: "light", disabled: r.pending, onClick: () => {
        h();
      }, children: f("runs.reload") }),
      /* @__PURE__ */ i.jsxs(je, { gap: "xs", children: [
        /* @__PURE__ */ i.jsx(re, { id: "runs-apply", size: "xs", disabled: s || !Ml(r), loading: r.pending, onClick: () => {
          p();
        }, children: f("runs.apply") }),
        /* @__PURE__ */ i.jsx(re, { id: "runs-cancel", size: "xs", variant: "default", disabled: r.pending, onClick: () => {
          e.drafts.delete(o), a(), c("#runs-edit");
        }, children: f("runs.cancel") })
      ] })
    ] }) : /* @__PURE__ */ i.jsx(re, { id: "runs-edit", size: "xs", variant: "light", disabled: e.disabled, onClick: d, children: f("runs.edit") })
  ] }) });
}
let k1 = 0;
function C1(e, t) {
  return qe(`text-runs-${++k1}`, e, /* @__PURE__ */ i.jsx(S1, { ...t }));
}
function E1({ assets: e, value: t, disabled: n = !1, onChange: o, onUpload: r }) {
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
      xo,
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
      xo,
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
        Gi,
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
let N1 = 0;
function P1(e, t) {
  return qe(
    `canvas-image-${++N1}`,
    e,
    /* @__PURE__ */ i.jsx(E1, { ...t })
  );
}
const M1 = [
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
  return Ae(), /* @__PURE__ */ i.jsx(
    wo.Group,
    {
      id: "canvas-anchor-group",
      name: "canvas-anchor",
      value: e,
      onChange: (o) => n(o),
      children: /* @__PURE__ */ i.jsx(Fn, { cols: 3, className: "canvas-size-anchor-grid", children: M1.map((o) => /* @__PURE__ */ i.jsx(
        wo,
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
function R1(e, t, n, o) {
  let r = (c, l) => {
  };
  function s() {
    const [c, l] = m.useState(t), [d, u] = m.useState(n);
    return m.useEffect(() => (r = (p, h) => {
      l(p), u(h);
    }, () => {
      r = () => {
      };
    }), []), /* @__PURE__ */ i.jsx(T1, { value: c, disabled: d, onChange: o });
  }
  const a = qe("canvas-anchor-picker", e, /* @__PURE__ */ i.jsx(s, {}));
  return { setState: (c, l) => r(c, l), destroy: a };
}
function I1(e, t, n, o) {
  const r = o.altKey ? 0.1 : o.shiftKey ? 10 : 1, s = e + Math.trunc(t / 3) * (n.step ?? 1) * r;
  return Math.max(n.min ?? -1 / 0, Math.min(n.max ?? 1 / 0, Number(s.toFixed(6))));
}
function A1(e, t, n, o, r) {
  const s = n.value, a = n.valueAsNumber;
  if (!Number.isFinite(a) || n.disabled || e.button !== 0 || !e.isPrimary) return () => {
  };
  e.preventDefault();
  const c = new AbortController(), l = { signal: c.signal }, d = (h) => {
    c.signal.aborted || (c.abort(), delete t.dataset.scrubbing, t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), !h || !n.isConnected || n.disabled || n.valueAsNumber === a ? n.value = s : r(n.value));
  }, u = () => d(!1), p = (h) => {
    if (h.pointerId !== e.pointerId) return;
    const v = h.clientX - e.clientX;
    n.value = Math.abs(v) < 3 ? s : String(I1(a, v, o, h));
  };
  return t.dataset.scrubbing = "", t.setPointerCapture(e.pointerId), t.addEventListener("pointermove", p, l), t.addEventListener("pointerup", (h) => {
    h.pointerId === e.pointerId && (p(h), d(!0));
  }, l), t.addEventListener("lostpointercapture", u, l), t.addEventListener("pointercancel", u, l), window.addEventListener("blur", u, l), window.addEventListener("keydown", (h) => {
    h.key === "Escape" && (h.preventDefault(), h.stopImmediatePropagation(), u());
  }, { ...l, capture: !0 }), u;
}
const jr = (e) => typeof e == "function" ? e() : e;
function L1(e) {
  Ae();
  const t = jr(e.label), n = e.title === void 0 ? void 0 : jr(e.title), o = m.useRef(e.value), r = m.useRef(null), s = m.useRef(null);
  m.useEffect(() => () => s.current?.(), []);
  const a = (l) => {
    l !== o.current && (o.current = l, e.onCommit(l));
  };
  if (e.options)
    return /* @__PURE__ */ i.jsx(
      xo,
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
        data: e.options.map((l) => ({ value: l.value, label: jr(l.label) })),
        classNames: e.className ? { input: e.className } : void 0,
        onChange: (l) => a(l.currentTarget.value)
      }
    );
  if (e.type === "textarea")
    return /* @__PURE__ */ i.jsx(
      qo,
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
        !r.current || !e.scrub || (s.current?.(), s.current = A1(l.nativeEvent, l.currentTarget, r.current, e.scrub, a));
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
function $1(e) {
  Ae();
  const t = jr(e.label), n = e.title === void 0 ? void 0 : jr(e.title), o = /* @__PURE__ */ i.jsx(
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
  return e.tooltip ? /* @__PURE__ */ i.jsx(er, { label: t, openDelay: 350, position: "bottom", withArrow: !0, children: o }) : o;
}
let Yd = 0;
function D1(e) {
  Ae();
  const [t, n] = m.useState(e.checked);
  return m.useEffect(() => {
    n(e.checked);
  }, [e.checked]), /* @__PURE__ */ i.jsx(
    gn,
    {
      id: e.id,
      label: jr(e.label),
      checked: t,
      disabled: e.disabled,
      classNames: e.className ? { input: e.className } : void 0,
      onChange: (o) => {
        n(o.currentTarget.checked), e.onChange(o.currentTarget.checked);
      }
    }
  );
}
function xs(e, t) {
  return qe(`inspector-checkbox-${++Yd}`, e, /* @__PURE__ */ i.jsx(D1, { ...t }));
}
function Pt(e, t) {
  return qe(`inspector-field-${++Yd}`, e, /* @__PURE__ */ i.jsx(L1, { ...t }));
}
function ct(e, t) {
  return qe(`inspector-button-${++Yd}`, e, /* @__PURE__ */ i.jsx($1, { ...t }));
}
const np = {
  brightness: "brightness(1.45)",
  contrast: "contrast(2)",
  saturation: "saturate(0.1)",
  blur: "blur(2px)",
  dropShadow: "drop-shadow(3px 4px 2px #172033aa)",
  hueRotate: "hue-rotate(135deg)",
  invert: "invert(1)",
  grain: "none"
};
function op({ blend: e = "normal", effect: t }) {
  return /* @__PURE__ */ i.jsxs("div", { "aria-hidden": "true", style: {
    width: "100%",
    height: 38,
    position: "relative",
    isolation: "isolate",
    borderRadius: 4,
    background: "linear-gradient(115deg,#273760 0%,#488bc5 52%,#c9e6d7 100%)",
    filter: t && t !== "dropShadow" ? np[t] : void 0
  }, children: [
    /* @__PURE__ */ i.jsx("div", { style: {
      position: "absolute",
      inset: "10% 18%",
      borderRadius: "100% 20% 85% 20%",
      background: "linear-gradient(135deg,#ffd25c,#dc3952)",
      mixBlendMode: e,
      filter: t === "dropShadow" ? np.dropShadow : void 0
    } }),
    t === "grain" && /* @__PURE__ */ i.jsx("div", { style: {
      position: "absolute",
      inset: 0,
      background: "radial-gradient(#fff9 15%, transparent 36%) 0 0/3px 3px, radial-gradient(#0008 12%, transparent 35%) 0 0/5px 5px"
    } })
  ] });
}
function O1(e) {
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
        /* @__PURE__ */ i.jsx(_t.Dropdown, { "aria-label": o, children: /* @__PURE__ */ i.jsxs(Pn.Autosize, { mah: "min(25rem, 65dvh)", children: [
          e.kind === "effects" && /* @__PURE__ */ i.jsx(J, { size: "xs", c: "dimmed", mb: "xs", children: f("effects.sampleHint") }),
          /* @__PURE__ */ i.jsx(Fn, { cols: 3, spacing: 4, children: (e.kind === "blend" ? Wp : ys).map((r) => {
            const s = e.kind === "blend" ? f(`blend.${r}`) : f(`effects.${r}`);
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
                  e.kind === "blend" ? /* @__PURE__ */ i.jsx(op, { blend: r }) : /* @__PURE__ */ i.jsx(op, { effect: r }),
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
let z1 = 0;
function vv(e, t) {
  const n = document.createElement("div");
  return e.append(n), qe(`appearance-${++z1}`, n, /* @__PURE__ */ i.jsx(O1, { ...t }));
}
function F1({ state: e, onClose: t }) {
  return Ae(), m.useEffect(() => {
    e.open && document.querySelector("#context-menu button[role=menuitem]:not(:disabled)")?.focus();
  }, [e.open, e.items]), /* @__PURE__ */ i.jsx(
    Xt,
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
      children: /* @__PURE__ */ i.jsx(pe, { gap: 4, children: e.items.map((n, o) => n.kind === "separator" ? /* @__PURE__ */ i.jsx(Ki, { role: "separator" }, `separator-${o}`) : /* @__PURE__ */ i.jsx(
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
function _1(e) {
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
    }), []), /* @__PURE__ */ i.jsx(F1, { state: a, onClose: () => o({ ...n, open: !1 }) });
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
const io = 200, bv = "assemblash-home-v1";
function B1() {
  try {
    const e = JSON.parse(localStorage.getItem(bv) ?? "null");
    return { sort: e?.sort === "name" ? "name" : "modified", templatesOnly: e?.templatesOnly === !0 };
  } catch {
    return { sort: "modified", templatesOnly: !1 };
  }
}
function Xd(e) {
  return JSON.stringify([e.projects, e.unreadable]);
}
class V1 {
  state = {
    visible: !1,
    ...B1(),
    query: "",
    limit: io,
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
    const n = t?.projects.some((o) => rl(o) === null);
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
    if (this.scrollTop = 0, this.update({ ...t, limit: io }), t.sort !== void 0 || t.templatesOnly !== void 0) {
      const { sort: n, templatesOnly: o } = this.state;
      try {
        localStorage.setItem(bv, JSON.stringify({ sort: n, templatesOnly: o }));
      } catch {
      }
    }
    this.refresh();
  }
  showMore() {
    this.update({ limit: this.state.limit + io }), this.refresh();
  }
  /** Reuse the unfiltered workspace list for the default view. It has one
   * extra row so Show more does not require a separate count request. */
  async refresh(t, n = !1) {
    if (!this.state.visible || n && this.request) return;
    this.request?.abort();
    const o = new AbortController();
    this.request = o, n || this.update({ loading: !0, error: null });
    const { query: r, sort: s, templatesOnly: a, limit: c } = this.state, l = t && !r.trim() && s === "modified" && !a && (c === io || t.projects.length < io + 1);
    try {
      const d = l ? t : await Ti(r.trim(), c + 1, {
        sort: s,
        templatesOnly: a,
        signal: o.signal
      });
      if (o.signal.aborted) return;
      const u = Xd(d), p = d.projects.length > c;
      if (u === this.key && p === this.state.more && this.state.list?.projects.length === Math.min(c, d.projects.length)) {
        (this.state.loading || this.state.error) && this.update({ loading: !1, error: null });
        return;
      }
      this.key = u;
      const h = d.projects.length > 0 ? d.projects.some((v) => rl(v) === null) : this.state.legacy;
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
class yv {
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
        const o = ei(t.source, n.signal).then((r) => {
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
function H1(e) {
  return e ? e.consent === null ? f("home.ask") : e.consent === "off" ? f("home.off") : e.latest ? e.newer ? f("home.newer", { version: e.latest }) : f("home.current") : f("home.unchecked") : f("home.unavailable");
}
function q1({ host: e, first: t }) {
  Ae();
  const { agents: n, update: o, fontCount: r, defaultPack: s } = Oy(), a = (c) => c === null ? f("home.unavailable") : ge(c);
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
        /* @__PURE__ */ i.jsx("dd", { id: "home-updates", children: H1(o) })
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
function U1({ host: e }) {
  return /* @__PURE__ */ i.jsxs("section", { className: "home-start", "aria-labelledby": "home-start-title", children: [
    /* @__PURE__ */ i.jsx("h2", { id: "home-start-title", children: f("home.quickStart") }),
    /* @__PURE__ */ i.jsx("div", { className: "home-presets", children: rC.map(({ id: t, preset: n, label: o }) => /* @__PURE__ */ i.jsxs(
      Sn,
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
const W1 = m.memo(function({ project: t, host: n, thumbnails: o, date: r, disambiguate: s }) {
  Ae();
  const { id: a, width: c, height: l, layers: d, modifiedMs: u, version: p, documentId: h } = t, v = t.name || a, g = u == null ? null : new Date(u), y = s && v !== a ? `${v} (${a})` : v, w = m.useRef(null), [x, C] = m.useState(!1), [j, k] = m.useState(!1);
  m.useEffect(() => {
    x && k(!0);
  }, [x]);
  const [N, L] = m.useState(!1), O = f("home.actions", { name: y }), M = rl(t);
  m.useLayoutEffect(() => {
    if (w.current && M) return o.watch(w.current, a, M);
  }, [o, M, a, h, p, u, c, l]);
  const $ = () => n.duplicate(a, t.name ?? null), T = () => n.export(a), B = () => n.open(a), F = () => n.remove(a, t.name ?? null), _ = /* @__PURE__ */ i.jsx(
    pn,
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
        /* @__PURE__ */ i.jsxs(Sn, { type: "button", className: "home-open", title: y, "aria-label": f("home.open", { name: y }), onClick: B, children: [
          /* @__PURE__ */ i.jsxs("span", { className: "home-preview", children: [
            nt("image-square"),
            /* @__PURE__ */ i.jsx("img", { ref: w, alt: "", decoding: "async" })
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
          ["export", "export", f("export.openButton"), T],
          ["delete", "trash", f("common.delete"), F]
        ].map(([D, V, R, E]) => /* @__PURE__ */ i.jsx(
          pn,
          {
            "data-home-quick": D,
            type: "button",
            tabIndex: -1,
            title: R,
            "aria-label": R,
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
        /* @__PURE__ */ i.jsx("div", { className: "home-actions", children: x ? /* @__PURE__ */ i.jsxs(In, { position: "bottom-end", shadow: "md", opened: j, onChange: k, withinPortal: !0, returnFocus: !0, children: [
          /* @__PURE__ */ i.jsx(In.Target, { children: _ }),
          /* @__PURE__ */ i.jsxs(In.Dropdown, { children: [
            /* @__PURE__ */ i.jsx(In.Item, { "data-home-action": "open", leftSection: nt("folder-open"), onClick: B, children: f("projects.openLabel") }),
            /* @__PURE__ */ i.jsx(In.Item, { "data-home-action": "duplicate", leftSection: nt("copy"), onClick: $, children: f("home.duplicate") }),
            /* @__PURE__ */ i.jsx(In.Item, { "data-home-action": "rename", leftSection: nt("pencil-simple"), onClick: () => n.rename(a, t.name ?? null), children: f("projects.rename") }),
            /* @__PURE__ */ i.jsx(In.Item, { "data-home-action": "export", leftSection: nt("export"), onClick: T, children: f("export.openButton") }),
            /* @__PURE__ */ i.jsx(In.Divider, {}),
            /* @__PURE__ */ i.jsx(In.Item, { "data-home-action": "delete", leftSection: nt("trash"), color: "red", onClick: F, children: f("common.delete") })
          ] })
        ] }) : _ })
      ]
    }
  );
});
function K1({ model: e, host: t, thumbnails: n, root: o }) {
  Ae();
  const r = m.useSyncExternalStore(e.subscribe, e.snapshot), { visible: s, query: a, sort: c, templatesOnly: l, list: d, more: u, loading: p, error: h, legacy: v } = r, g = m.useRef(!0), y = bo(), w = m.useMemo(() => new Intl.DateTimeFormat(
    y === "pseudo" ? "en" : y,
    { dateStyle: "medium", timeStyle: "short" }
  ), [y]), x = m.useMemo(() => {
    const N = /* @__PURE__ */ new Set(), L = /* @__PURE__ */ new Set();
    for (const O of d?.projects ?? []) {
      const M = O.name || O.id;
      N.has(M) && L.add(M), N.add(M);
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
        /* @__PURE__ */ i.jsx(a1, {}),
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
    /* @__PURE__ */ i.jsx(U1, { host: t }),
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
              xo,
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
            W1,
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
      /* @__PURE__ */ i.jsx(q1, { host: t, first: j })
    ] })
  ] });
}
function G1(e) {
  qe("studio-home", e.root, /* @__PURE__ */ i.jsx(K1, { ...e }));
}
function rp(e, t, n) {
  let o = -1, r = -1;
  for (const s of e) {
    if (s.y >= n) break;
    s.y + s.height <= t || (o < 0 && (o = s.index), r = s.index);
  }
  return o < 0 ? null : { first: o, last: r };
}
function Y1(e, t) {
  if (!e.length) return null;
  const n = t.y, o = t.y + t.height, r = rp(e, n, o), s = (p) => {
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
  const c = e.length - 1, l = e.findIndex((p) => p.y >= o), d = r ? { first: Math.max(0, r.first - 1), last: Math.min(c, r.last + 1) } : l < 0 ? { first: c, last: c } : { first: Math.max(0, l - 1), last: l }, u = rp(e, n - t.height, o + t.height) ?? d;
  return {
    visible: a,
    near: d,
    mounted: { first: Math.min(d.first, u.first), last: Math.max(d.last, u.last) }
  };
}
function xv(e, t, n) {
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
function X1(e) {
  const { view: t, window: n, density: o } = e, r = e.zoom * o, s = t.y + t.height / 2, a = ({ slot: u }) => Math.max(0, u.y - s, s - u.y - u.height), c = (u, p) => p !== null && u.index >= p.first && u.index <= p.last, l = [...e.pages].sort((u, p) => a(u) - a(p) || u.slot.index - p.slot.index), d = [[], [], [], []];
  for (const u of l) {
    const { slot: p, shown: h } = u, v = c(p, n.visible);
    if (!v && !c(p, n.near)) continue;
    const g = Lg(u, r), y = { pageId: u.pageId, scale: g, region: null, idle: !v && !e.moving }, w = h.current && h.scale !== null;
    if (e.moving) {
      h.scale === null && d[v ? 0 : 3].push(y);
      continue;
    }
    if (!v) {
      (!w || h.scale !== g) && d[3].push(y);
      continue;
    }
    if (w || d[0].push(y), e.regions && $g(g, r)) {
      const x = xv(u, p, t), C = x && Og(u, x, r, Math.round(e.margin * o));
      x && C && !h.sharp(C, x) && d[1].push({ pageId: u.pageId, scale: C.scale, region: C, idle: !1 });
    }
    w && h.scale !== g && d[h.scale < g ? 1 : 2].push(y);
  }
  return d.flat();
}
const J1 = 2;
class Z1 {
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
      if (t.idle ? this.running.size > 0 || !this.quiet() : this.running.size >= J1) break;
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
const Rs = [500, 1e3, 2e3, 4e3, 8e3], Q1 = 100;
class eE {
  failures = /* @__PURE__ */ new Map();
  /** Records a failed request. Returns the time of the next try, or null for none. */
  failed(t, n, o, r) {
    const s = (this.failures.get(t)?.count ?? 0) + 1;
    this.failures.delete(t), this.failures.set(t, { page: n, count: s, at: o + (Rs[s - 1] ?? 0), final: r });
    for (const a of this.failures.keys()) {
      if (this.failures.size <= Q1) break;
      this.failures.delete(a);
    }
    return this.next(t);
  }
  /** When a request can be sent: 0 for one that has not failed, null for never. */
  next(t) {
    const n = this.failures.get(t);
    return n ? n.final || n.count > Rs.length ? null : n.at : 0;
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
const tE = 64 * 1024 * 1024;
class nE {
  entries = /* @__PURE__ */ new Map();
  pages = /* @__PURE__ */ new Map();
  limit;
  createUrl;
  revokeUrl;
  total = 0;
  names = 0;
  constructor(t = {}) {
    this.limit = t.limit ?? tE, this.createUrl = t.createUrl ?? ((n) => URL.createObjectURL(n)), this.revokeUrl = t.revokeUrl ?? ((n) => URL.revokeObjectURL(n));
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
const oE = 132, rE = 96;
function Ea(e, t, n, o) {
  const r = document.createElement("button");
  r.type = "button", r.className = `page-stack-button ${e}`;
  const s = document.createElement("i");
  return s.className = `ph ${t}`, s.setAttribute("aria-hidden", "true"), r.append(s), o && r.append(o), r.addEventListener("click", (a) => {
    a.stopPropagation(), n();
  }), r;
}
function is(e, t) {
  e.title !== t && (e.title = t, e.setAttribute("aria-label", t));
}
function Na(e, t, n, o, r) {
  e.style.left = `${t}px`, e.style.top = `${n}px`, o !== void 0 && (e.style.width = `${o}px`), r !== void 0 && (e.style.height = `${r}px`);
}
class dn {
  constructor(t, n) {
    this.root = t, this.host = n, this.queue = new Z1({
      quiet: () => !n.loading() && this.viewNow?.moving === !1,
      onIdle: () => this.drawState()
    }), this.add = Ea("page-add-below", "ph-plus", () => n.addAt(this.layoutNow?.stack.slots.length ?? 0), " ");
  }
  root;
  host;
  store = new nE();
  queue;
  mounted = /* @__PURE__ */ new Map();
  add;
  layoutNow = null;
  viewNow = null;
  retries = new eE();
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
    is(this.add, this.host.text("addTitle", 0));
    const r = this.host.text("add", 0);
    this.add.lastChild.textContent !== r && (this.add.lastChild.textContent = r);
    const s = t.stack.slots[t.stack.slots.length - 1], a = Math.max(140, s?.width ?? t.width);
    Na(this.add, (t.width - a) / 2, t.stack.addY, a);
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
    const r = Y1(o, t.rect);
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
    return t.name === null || t.slot.width >= oE;
  }
  mount(t, n) {
    const { pageId: o } = t, r = () => this.mounted.get(o)?.slot.index ?? t.index, s = n.stack.slots.length, a = o === n.active;
    let c = null;
    s > 1 && (c = document.createElement("div"), c.className = a ? "page-name active" : "page-name");
    const l = document.createElement("div");
    l.className = "page-actions";
    const d = Ea("page-duplicate", "ph-copy", () => this.host.duplicate(o)), u = Ea("page-add-after", "ph-plus", () => this.host.addAt(r() + 1));
    l.append(d, u);
    const p = t.index < s - 1 ? Ea("page-insert", "ph-plus", () => this.host.addAt(r() + 1)) : null;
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
      t.name.textContent !== a && (t.name.textContent = a), Na(t.name, n.x, r);
    }
    this.hasActions(t) || t.actions.remove(), is(t.duplicate, this.host.text("duplicate", s)), is(t.addAfter, this.host.text("addAfter", s)), t.actions.style.top = `${r}px`, t.actions.style.right = `${o.width - n.x - n.width}px`, t.insert && (is(t.insert, this.host.text("insert", s)), Na(t.insert, o.width / 2 - 12, n.y + n.height + 8)), t.ghost && (is(t.ghost, this.host.text("show", s)), Na(t.ghost, n.x, n.y, n.width, n.height));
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
          sharp: (y, w) => g(u.region) && Math.abs(u.region.scale - y.scale) <= y.scale * 1e-9 && zg(u.region.region, w, p, 0.5 / y.scale)
        }
      }), u.region && !n.moving && !xv(p, u.slot, n.rect) && this.dropRegion(u);
    }
    const c = X1({
      pages: s,
      window: o,
      view: n.rect,
      zoom: n.zoom,
      density: n.density,
      moving: n.moving,
      regions: this.host.regions(),
      margin: rE
    }), l = [], d = Date.now();
    for (const u of c) {
      const p = a.get(u.pageId), h = dn.key(r, u.pageId), v = this.store.content(h);
      if (v === null) continue;
      const { region: g, scale: y } = u, w = [h, v, y, ...g ? [g.x, g.y, g.w, g.h] : []].join(`
`), x = this.retries.next(w);
      if (x !== null) {
        if (x > d) {
          this.lookAgain(x);
          continue;
        }
        l.push({
          key: w,
          idle: u.idle,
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
const sE = {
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
}, aE = {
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
function iE({ title: e, initiallyOpen: t, bodyElement: n }) {
  Ae();
  const o = `section-${e}`, [r, s] = m.useState(() => {
    const l = us(o);
    return l === "open" || l !== "closed" && t ? e : null;
  }), a = sE[e], c = a ? f(a) : e;
  return /* @__PURE__ */ i.jsx(
    $e,
    {
      value: r,
      onChange: (l) => {
        s(l), Kr(o, l ? "open" : "closed");
      },
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "dock-accordion",
      classNames: { item: "dock-section", control: "dock-section-control", panel: "dock-section-panel", content: "dock-section-content" },
      children: /* @__PURE__ */ i.jsxs($e.Item, { value: e, children: [
        /* @__PURE__ */ i.jsx($e.Control, { children: /* @__PURE__ */ i.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
          /* @__PURE__ */ i.jsx("span", { className: "dock-section-icon", children: /* @__PURE__ */ i.jsx("i", { className: `ph ${aE[e] ?? "ph-sliders-horizontal"}`, "aria-hidden": "true" }) }),
          /* @__PURE__ */ i.jsx(J, { component: "span", className: "dock-section-heading", children: c })
        ] }) }),
        /* @__PURE__ */ i.jsx($e.Panel, { children: /* @__PURE__ */ i.jsx("div", { ref: (l) => {
          l && n.parentElement !== l && l.append(n);
        } }) })
      ] })
    }
  );
}
let cE = 0;
function lE(e, t, n) {
  const o = document.createElement("div");
  o.className = "dock-section-host", e.append(o);
  const r = document.createElement("div");
  r.className = "dock-section-body";
  const s = `inspector-section-${++cE}`, a = qe(
    s,
    o,
    /* @__PURE__ */ i.jsx(iE, { title: t, initiallyOpen: n, bodyElement: r })
  );
  return {
    body: r,
    destroy() {
      a(), o.remove();
    }
  };
}
const dE = Si().catch((e) => ({ error: e })), uE = Kp().catch(() => null), fE = zy();
function Jd(e) {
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
let b = Jd(null);
function Zd(e) {
  return {
    state: Jd(e),
    layerQuery: "",
    historySnapshot: null,
    activeDock: "layers",
    templateDraft: null,
    canvasDrafts: /* @__PURE__ */ new Map(),
    thumbnailRevision: 0
  };
}
const de = new PC(), Mt = new oC(), Dr = /* @__PURE__ */ new Map(), _n = [];
let Tl = 0;
Mt.onSettled = (e) => {
  !e.ok && !e.superseded && Tl++, _n.push({
    label: e.label,
    ok: e.ok,
    superseded: e.superseded,
    at: performance.now() - e.waitedMs,
    waitedMs: e.waitedMs,
    ranMs: e.ranMs,
    previewSettledAt: null
  }), _n.length > 50 && _n.shift(), kv();
};
function Rl(e, t) {
  Uy(e, t);
}
let Il = !1, Is = !1, wv = 0, jv = 0;
function Sv() {
  Is = !0, jv = wv;
}
let Pa = null;
Mt.onActiveChange = (e, t) => {
  e && !Il && (Is = !1, t || (Pa = zu() === "error" ? Fu() : null)), Il = e, !t && (e ? (Is || Fy("info"), Rl("ph-circle-notch", "save.working")) : zu() !== "error" && (Pa !== null && Fu() === Pa && be(""), Pa = null, Rl("ph-check-circle", "save.allChangesSaved")));
};
function pE() {
  for (let e = _n.length - 1; e >= 0; e--) {
    const t = _n[e];
    if (t && t.previewSettledAt === null) {
      t.previewSettledAt = performance.now();
      break;
    }
  }
  kv();
}
const hE = new URLSearchParams(window.location.search).has("perf");
window.__assemblashPerf = _n;
function kv() {
  if (!hE) return;
  let e = document.getElementById("assemblash-perf");
  e || (e = document.createElement("div"), e.id = "assemblash-perf", e.setAttribute(
    "style",
    "position:fixed;bottom:8px;left:8px;z-index:9999;font:11px/1.5 ui-monospace,monospace;background:rgba(0,0,0,.82);color:#eee;padding:6px 9px;border-radius:6px;pointer-events:none;white-space:pre"
  ), document.body.append(e));
  const t = _n[_n.length - 1], n = t && t.previewSettledAt !== null ? `${Math.round(t.previewSettledAt - t.at)}ms` : "…";
  e.textContent = t ? `${t.label}: waited ${t.waitedMs}ms, ran ${t.ranMs ?? "–"}ms, settled ${n}
queue ${Mt.size}, records ${_n.length}` : "no interactions yet";
}
const Qd = "#3366cc";
function mE(e) {
  return typeof e == "string" ? e : null;
}
const Cv = "#111111", Ev = 2, gE = ["rect", "ellipse"];
function vE(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.shape;
    if (typeof n == "string") return n;
  }
  return null;
}
function sp(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
function bE(e) {
  if (e.type !== "image") return null;
  const t = e.crop;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t, o = n.x, r = n.y, s = n.width, a = n.height;
    if (typeof o == "number" && typeof r == "number" && typeof s == "number" && typeof a == "number")
      return { x: o, y: r, width: s, height: a };
  }
  return null;
}
function yE(e) {
  return e.type !== "image" && e.type !== "svg" ? null : (b.document?.assets ?? []).find((t) => t.id === e.asset) ?? null;
}
let $t = null, eu = 0, St = null, Oo = [], hn = null, As = null;
function Z(e) {
  const t = document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function ap(e) {
  const t = document.createElement("span");
  return t.dataset.i18n = e, t.textContent = f(e), t;
}
const lt = vC(), Sr = o1(Z("command-palette-root"));
let Ls = "", fn = null, Or = "layers";
const xE = h1(Z("structure-panel"), {
  document: null,
  selectedIds: [],
  query: Ls,
  history: fn,
  dock: Or
}, {
  setQuery(e) {
    Ls = e, Tt();
  },
  select(e, t) {
    b.selection = t ? b.selection.includes(e) ? b.selection.filter((n) => n !== e) : [...b.selection, e] : [e], Tt(), ft(), ut(), window.matchMedia("(max-width: 720px)").matches && Ds()?.type !== "text" && Mn(!1);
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
    Vs();
  },
  undo() {
    S.undo.click();
  },
  redo() {
    S.redo.click();
  },
  showDock(e) {
    Po(e);
  },
  contextMenu(e, t, n) {
    ft(), ut(), Hs(t, n);
  }
});
function Nv() {
  return S.canvas.dataset.view !== "moving" && S.canvas.dataset.view !== "loading" && !b.drag && !St && !b.editingText && !S.overlay.querySelector(".selection-marquee");
}
yx(Nv);
xx(() => Mt.active);
const Dt = _1(Z("context-menu-root")), S = {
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
}, tu = Lk(Z("selection-tools-root"), S.stageViewport, es);
_y(
  S.statusChromeRoot,
  (e) => {
    Lv(e);
  },
  (e) => {
    Gp(Iv, e), eh(null);
  }
);
By(Z("agents-indicator-root"));
const Co = IC({
  openProject: (e) => wi(e),
  search: () => {
    Ne("search", async () => {
      await jc(void 0, !0);
    });
  },
  openPageSet: (e) => {
    Ut(), Ne("open page set", () => vN(e));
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
const wE = cC(), Pv = uC();
function na(e, t, n, o) {
  wE.request(e, t, n, o);
}
function be(e, t = "info") {
  Vy(e, t);
}
const uo = { families: [], faces: [] };
let qa = null;
const so = /* @__PURE__ */ new Map();
let ip = "";
async function Ne(e, t) {
  await Mt.enqueue({
    label: e,
    coalesceKey: null,
    run: async () => {
      const n = xt();
      try {
        await t();
      } catch (o) {
        throw n && wt(n) && o instanceof _e && o.code === "versionConflict" && await Fs(n).catch(() => {
        }), o;
      }
    },
    onError: (n) => qt(e, n)
  });
}
function xt() {
  return b.project && b.document ? { project: b.project, document: b.document.id } : null;
}
function wt(e) {
  return b.project === e.project && b.document?.id === e.document;
}
function Xe(e) {
  const t = ot.get(e.project);
  return t ? sx(t, e.document) : Jo(e.project) === e.document ? e.document : null;
}
function nr(e) {
  if (b.document && wt(e)) return b.document;
  throw new _e(b.project === e.project ? "editNotSentPage" : "editNotSent", "edit not sent", null);
}
function oa(e, t) {
  const n = xt();
  n && Ne(e, async () => t(n, nr(n)));
}
const jE = {
  editNotSent: "status.editNotSent",
  editNotSentPage: "status.editNotSentPage",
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
  const t = Tg(e);
  if (t) return t;
  const n = jE[e.code];
  return n ? f(n) : `${e.message} (${e.code})`;
}
function qt(e, t) {
  Sv(), Rl("ph-warning-circle", "save.needsAttention"), t instanceof _e ? be(Jr(t), "error") : t instanceof Qp ? be(nv(t), "error") : be(f("errors.unexpected", { message: String(t) }), "error");
}
Z("add-template-section").append(Z("templates-mantine-mount"));
const Yn = DC({
  project: () => b.project,
  document: () => b.document,
  say: be,
  guard: Ne,
  refresh: () => Ge()
}), mn = new V1(), ws = new yv(S.canvasEmpty), zr = nC({
  project: () => b.project,
  document: () => b.document,
  say: be,
  guard: Ne,
  refresh: () => Ge(),
  fontsChanged: (e) => {
    Wy(e.families.length);
    const t = JSON.stringify(e);
    qa !== null && qa !== t && (ws.invalidate(), _o.invalidate()), qa = t, uo.families = [...e.families], uo.faces = [...e.faces], ut();
  }
}, Z("fonts-mantine-mount")), SE = zr.reload().catch(() => {
  qa = "";
}), Mv = Pk({
  project: () => b.project,
  document: () => b.document,
  pageSet: () => {
    const e = de.active?.group;
    return e ? { set: e.set, count: e.count } : null;
  },
  say: be,
  guard: Ne
}), Tv = aC({
  create: async (e, t, n, o) => {
    let r = !1;
    return await Ne("create", async () => {
      Eu() && (await Gy(e, t, n, o, e), r = !0, await _b(e) && be(f("projects.created", { id: e })));
    }), r;
  }
}), Al = WS({ say: be });
G1({
  root: S.canvasEmpty,
  model: mn,
  thumbnails: ws,
  host: {
    create: (e) => Tv.open(e),
    open: wi,
    duplicate: Nu,
    rename: Vb,
    remove: Hb,
    export: (e) => {
      Ne("export project", async () => {
        await pa(e), de.active?.id === e && b.project === e && b.document && Mv.open();
      });
    },
    fonts: () => {
      Ne("fonts", () => Go());
    },
    agents: () => {
      Al.open();
    },
    copyConfig: () => {
      Al.copyConfig();
    }
  }
});
S.agents.addEventListener("click", () => {
  lt.isOpen() && lt.close();
}, { capture: !0 });
const Rv = "assemblash-follow-v1";
function $s() {
  return Jp(Rv) !== "off";
}
function kE(e = "settings-agents") {
  S.settingFollow.checked = $s();
  const t = bo(), n = t === "pseudo" ? "en" : t;
  S.settingLanguage.value = n, lt.open(e, { follow: $s(), language: n });
}
S.settings.addEventListener("click", () => kE());
S.settingLanguage.value = bo();
S.settingLanguage.addEventListener("change", () => {
  sw(S.settingLanguage.value);
});
nw(() => {
  rr();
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
  e && (S.canvasImage.alt = f("canvas.previewAlt", { name: e })), b.document && (S.version.textContent = ge(Te(b.document)), od(
    `${ge(Math.round(b.document.canvas.width))} × ${ge(Math.round(b.document.canvas.height))}`
  ), Hr());
});
S.settingFollow.addEventListener("change", () => {
  Gp(Rv, S.settingFollow.checked ? "on" : "off"), S.settingFollow.checked && On(!0);
});
S.settingsFontsOpen.addEventListener("click", () => {
  lt.close(), Ne("fonts", () => Go(!0));
});
const Iv = "assemblash-update-banner-v1";
async function Av() {
  let e;
  try {
    e = await Vp();
  } catch {
    return;
  }
  nu(e);
}
function nu(e) {
  wn.status(e), Jy(e), S.settingUpdateCheck.checked = e.consent === "notify", Zy(e.consent === null);
  const t = Jp(Iv), n = e.newer && !!e.latest && t !== e.latest;
  eh(n && e.latest ? {
    version: e.latest,
    text: f("updates.versionAvailable", { latest: e.latest, current: e.current }),
    notesUrl: e.notesUrl ?? null
  } : null);
}
async function Lv(e) {
  try {
    const t = await Ky(e);
    nu(t), be(t.consent === "notify" ? f("updates.checkOn") : f("updates.checkOff"));
  } catch (t) {
    qt(f("updates.saveChoiceFailed"), t), Av();
  }
}
S.settingUpdateCheck.addEventListener("change", () => {
  Lv(S.settingUpdateCheck.checked ? "notify" : "off");
});
S.settingsForm.addEventListener("submit", (e) => {
  e.submitter?.value === "cancel" && lt.close();
});
function Ds() {
  if (!b.document || b.selection.length !== 1) return null;
  const e = b.selection[0];
  return Be(Ie(b.document)).find(({ layer: t }) => t.id === e)?.layer ?? null;
}
function Zt() {
  if (!b.document) return [];
  const e = new Set(b.selection);
  return Be(Ie(b.document)).map(({ layer: t }) => t).filter((t) => e.has(t.id));
}
function Fr(e, t = !1) {
  const n = Qa(e);
  if (n && (!t || e.protected || e.readOnly)) return n;
  if (!b.document) return null;
  const o = Be(Ie(b.document));
  let r = o.find((s) => s.layer.id === e.id)?.parent;
  for (; r; ) {
    const s = o.find((c) => c.layer.id === r);
    if (!s) break;
    const a = Qa(s.layer);
    if (a) return a;
    r = s.parent;
  }
  return null;
}
function dt(e) {
  return Fr(e) === null;
}
function Ll() {
  if (!b.document || b.selection.length === 0) return !1;
  const e = Be(Ie(b.document)), t = new Set(b.selection);
  return b.selection.every((n) => {
    const o = e.find((s) => s.layer.id === n);
    if (!o || !dt(o.layer) || !du(e, o.parent) || o.layer.transform.width <= 0 || o.layer.transform.height <= 0) return !1;
    let r = o.parent;
    for (; r; ) {
      if (t.has(r)) return !1;
      r = e.find((s) => s.layer.id === r)?.parent ?? null;
    }
    return !0;
  });
}
function CE(e, t) {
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
let cp = null, $l;
const $v = "assemblash-pan-hint-v1";
function EE() {
  try {
    return window.sessionStorage.getItem($v) !== null;
  } catch {
    return !1;
  }
}
function NE() {
  window.clearTimeout($l), S.canvasHints.hidden = !0;
  try {
    window.sessionStorage.setItem($v, "panned");
  } catch {
  }
}
function PE() {
  !b.project || cp === b.project || EE() || (cp = b.project, S.canvasHints.hidden = !1, window.clearTimeout($l), $l = window.setTimeout(() => {
    S.canvasHints.hidden = !0;
  }, 5e3));
}
let Ua = 0;
async function Ge(e = null, t = !1) {
  const n = b.project;
  if (!n) return;
  const o = ++Ua, r = await uc(n, e);
  if (o !== Ua || b.project !== n) return;
  const s = await (t ? Ws : id)(n, r);
  o !== Ua || b.project !== n || TE(n, s);
}
const ot = /* @__PURE__ */ new Map(), Dv = new Qy();
let Os = !1;
function lp(e, t) {
  return JSON.stringify(e?.pages.map((n) => n.pageId === t ? [n.pageId] : [n.pageId, n.width, n.height, n.revision ?? n.version]) ?? null);
}
async function uc(e, t = null) {
  const n = Dv.start(e);
  let o;
  try {
    o = await Fp(e);
  } catch (d) {
    throw n(!1), d;
  }
  const r = e === b.project ? b.document?.id ?? null : null, s = lp(ot.get(e), r);
  n(!0) && (ot.set(e, o), td(e, o?.root ?? null), o && r && Ct.note(e, o.pages, r, !0));
  const a = ot.get(e) ?? null, c = t !== null && a?.pages.some((d) => d.pageId === t), l = ex(a, c ? t : Jo(e) ?? nd(e));
  return e === b.project && (r && Ks(e, Xe({ project: e, document: r })), hi(), Ov(), r && !S.canvas.hidden && !yt && lp(a, r) !== s && Hr()), l;
}
function Zr(e, t = 0) {
  uc(e).then((n) => {
    e !== b.project || !b.document || (n !== Jo(e) ? Ne("follow pages", () => Ge()) : ha && ME(e, b.document.id));
  }).catch((n) => {
    t === 0 && qt("pages", n);
    const o = Ho(n) ? void 0 : Rs[t];
    o !== void 0 && window.setTimeout(() => {
      e === b.project && Zr(e, t + 1);
    }, o);
  });
}
let dp = null;
function ME(e, t) {
  const n = ot.get(e)?.pages.find((r) => r.pageId === t)?.revision, o = `${e}
${t}
${n}`;
  n === void 0 || dp === o || (dp = o, On(!1, { project: e, documentId: t }));
}
function js() {
  Ct.doubt(), b.project && ot.get(b.project) && Zr(b.project);
}
function ou(e) {
  Ct.forget(e), ot.delete(e), Dv.release(e), td(e, null), Ks(e, null);
}
function TE(e, t) {
  b.document && b.document.id !== t.id && (IE(t.id), Ft?.keep(), b.drag && Bs(b.drag), b.drag = null, b.selection = [], Vt());
  const n = Xe({ project: e, document: t.id });
  Ks(e, n), nd(e) !== n && Ii(e, n), Eo(t, !0), hi();
}
function Ov() {
  if (!b.project) return;
  const e = ot.get(b.project);
  e ? (S.undo.disabled = !e.canUndo, S.redo.disabled = !e.canRedo) : fn && (S.undo.disabled = fn.position === 0, S.redo.disabled = fn.position >= fn.head);
}
function RE(e, t) {
  const n = ot.get(e) ?? null;
  ot.set(t, n), td(t, n?.root ?? null), Ks(t, Jo(e)), Ii(t, nd(e));
}
function vn() {
  const e = b.project ? ot.get(b.project) : null;
  return e ? e.pages.map((t) => t.pageId) : b.document ? [b.document.id] : [];
}
function Bn() {
  return b.project ? Jo(b.project) ?? ot.get(b.project)?.root ?? b.document?.id ?? null : null;
}
function hi() {
  const e = b.project ? ot.get(b.project) ?? null : null, t = b.project ? Jo(b.project) : null;
  ix({
    index: cx(e, t),
    count: e ? Math.max(e.pages.length, 1) : 1,
    busy: Os,
    open: !!(b.project && b.document)
  });
}
function fc() {
  const e = b.project ? ot.get(b.project) : null, t = b.document;
  return e?.pages.some((n) => n.pageId === t?.id) ? e.pages : t ? [{ pageId: t.id, width: t.canvas.width, height: t.canvas.height, version: Te(t) }] : [];
}
function zv(e) {
  if (!b.document) return { left: 0, right: 0, top: 0, bottom: 0 };
  const t = window.devicePixelRatio || 1, { extents: n } = ad(fc(), b.document.id, e, e.scale, t), o = (r) => Math.ceil(r * t - 1e-6) / t;
  return { left: o(n.side), right: o(n.side), top: o(n.top), bottom: o(n.bottom) };
}
function Fv(e, t) {
  return { left: e.left + t.left, right: e.right + t.right, top: e.top + t.top, bottom: e.bottom + t.bottom };
}
function IE(e) {
  const t = Bn();
  if (!b.document || !t || t === e || S.canvas.hidden) return;
  if (En(), da(), b.zoom === null || !b.pan || !zo) {
    b.pan = null;
    return;
  }
  const n = ad(fc(), t, zo, zo.scale, window.devicePixelRatio || 1).slots.find((o) => o.pageId === e);
  n && (b.pan = { x: b.pan.x + n.x, y: b.pan.y + n.y });
}
const Ct = new dn(S.pageStack, {
  fetch: (e, t, n, o, r) => Yp(
    Vo(e, t.version, n, { pageId: t.pageId, encode: "fast", ...o ? { region: o } : {} }),
    r
  ),
  outdated: (e) => Zr(e),
  refused: Ho,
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
    Ne("show page", () => su(e));
  },
  duplicate: (e) => {
    Os || Ne("duplicate page", () => Wv(e));
  },
  addAt: (e) => {
    Os || Ne("add page", () => Uv(e));
  },
  regions: () => _r,
  loading: () => sa.pendingKey !== null || Ln.pendingKey !== null
});
function _v(e) {
  const t = b.document;
  if (!b.project || !t) {
    Ct.layout(null);
    return;
  }
  const n = fc(), o = ad(n, t.id, e, e.scale, window.devicePixelRatio || 1), r = n === ot.get(b.project)?.pages, s = Xo().bleed ? (vx(t.canvas)?.top ?? 0) * e.scale : 0, a = s >= 4 && s <= 36 ? s : 0;
  Ct.layout({ project: b.project, pages: n, listed: r, active: t.id, stack: o, width: e.width, labelRise: a });
}
function Qr(e = yt !== null || go !== 0) {
  if (!b.document || S.canvas.hidden || !$n) return;
  const t = yt, n = t ? t.zoom / t.from : 1, o = t ? {
    x: (t.view.left - t.left - t.x) / n,
    y: (t.view.top - t.top - t.y) / n,
    width: t.view.width / n,
    height: t.view.height / n
  } : { x: $n.left - Uo.x, y: $n.top - Uo.y, width: zl.width, height: zl.height };
  Bv.draw(b.document.canvas, {
    x: -o.x * n,
    y: -o.y * n,
    scale: mi * n,
    width: o.width * n,
    height: o.height * n
  }), Ct.look({ rect: o, zoom: mi * n, density: window.devicePixelRatio || 1, moving: e }), Xn.viewChanged(), b.drag?.moved && Vr(b.drag);
}
const Bv = new Hy(Z("rulers"), Z("page-marks"));
function Vv() {
  S.workspace.classList.toggle("show-rulers", Xo().rulers);
}
Vv();
Hp(() => {
  Vv(), zo && _v(zo), Qr(), zs();
});
let Dl = null, Lo = null;
const fo = document.createElement("div");
fo.id = "guide-readout";
fo.setAttribute("aria-hidden", "true");
fo.hidden = !0;
document.body.append(fo);
function ru(e) {
  return Lo && wt(Lo.target) ? { ...e.canvas, guides: Lo.list } : e.canvas;
}
function Hv(e, t) {
  return document.elementsFromPoint(e, t).find((n) => n instanceof HTMLElement && n.matches(".layer-hitbox, #overlay")) ?? null;
}
const Xn = new BC({
  target: xt,
  isShown: (e) => wt(e) && !S.canvas.hidden,
  page(e) {
    const t = S.canvas.getBoundingClientRect();
    if (!b.document || t.width === 0) return null;
    const { width: n, height: o } = b.document.canvas;
    return e === "vertical" ? { from: t.left, scale: t.width / n, size: n } : { from: t.top, scale: t.height / o, size: o };
  },
  overRuler(e, t, n) {
    if (!Xo().rulers) return !1;
    const o = Z("rulers").getBoundingClientRect();
    return e === "vertical" ? t < o.left + Bu : n < o.top + Bu;
  },
  capture(e, t) {
    try {
      t ? S.canvas.setPointerCapture(e) : S.canvas.hasPointerCapture(e) && S.canvas.releasePointerCapture(e);
    } catch {
    }
  },
  draw(e) {
    Dl = e, zs();
  },
  commit(e, t) {
    const n = qv(e, t);
    n && qt("edit guides", n);
  },
  click(e) {
    const t = Hv(e.clientX, e.clientY);
    if (t?.matches(".layer-hitbox")) {
      const { clientX: n, clientY: o, shiftKey: r, ctrlKey: s, metaKey: a } = e;
      t.dispatchEvent(new PointerEvent("pointerdown", { bubbles: !0, cancelable: !0, clientX: n, clientY: o, shiftKey: r, ctrlKey: s, metaKey: a }));
    } else b.selection.length && !e.shiftKey && !e.ctrlKey && !e.metaKey && (b.selection = [], Tt(), ut(), ft());
  }
});
function qv(e, t) {
  if (b.document && wt(t))
    try {
      const o = tx(e, ru(b.document));
      Lo = { target: t, list: o };
    } catch (o) {
      if (o instanceof Qp) return o;
      throw o;
    }
  const n = Lo;
  return e.kind === "add" && !Xo().guides && Mi("guides"), zs(), me("edit guides", (o) => nx(e, o.canvas), void 0, t, () => !0).finally(() => {
    Lo === n && (Lo = null, zs());
  }), null;
}
function zs() {
  S.overlay.querySelectorAll(".guide-grip").forEach((l) => l.remove());
  const e = b.document, t = xt();
  if (fo.hidden = !Dl, !e || !t) return Hf(null);
  const n = ru(e), o = Zl(n), r = Dl, s = r?.guide ? o.filter((l) => JSON.stringify(l) !== JSON.stringify(r.guide)) : o;
  Bv.drawGuides(n, s, r && r.position !== null ? { axis: r.axis, position: r.position } : null), r && (fo.textContent = r.position !== null ? f("guides.readout", { position: ge(r.position) }) : f(r.guide ? "guides.releaseRemoves" : "guides.releaseCancels"), fo.style.left = `${r.pointer.x + 14}px`, fo.style.top = `${r.pointer.y + 14}px`);
  const { rulers: a, guides: c } = Xo();
  if (a && c) {
    const l = S.overlay.querySelector(".handle-box");
    for (const d of s.filter((u) => Ql(n, u))) {
      const u = document.createElement("div");
      u.className = `guide-grip guide-grip-${d.axis}`, u.dataset.position = String(d.position), u.style.setProperty("--at", ah(n, d)), u.append(document.createElement("span")), u.addEventListener("pointerdown", (p) => Xn.begin(p, d.axis, d));
      for (const p of ["dblclick", "contextmenu"])
        u.addEventListener(p, (h) => {
          if (!(h instanceof MouseEvent)) return;
          h.preventDefault(), h.stopPropagation();
          const { clientX: v, clientY: g } = h;
          Hv(v, g)?.dispatchEvent(new MouseEvent(p, { bubbles: !0, cancelable: !0, clientX: v, clientY: g }));
        });
      S.overlay.insertBefore(u, l);
    }
  }
  Hf({ page: `${t.project}:${t.document}`, canvas: n });
}
Z("rulers").addEventListener("pointerdown", (e) => {
  const t = e.target instanceof Element ? e.target.closest(".ruler") : null;
  t && Xn.begin(e, t.classList.contains("ruler-top") ? "horizontal" : "vertical", null);
});
async function Uv(e) {
  await ra(
    { action: "insert", at: e },
    (t) => t.pageIds[0] ?? null,
    (t) => f("pages.added", { index: Kv(t, t.pageIds[0]) })
  );
}
async function Wv(e) {
  await ra(
    { action: "duplicate", pageId: e },
    (t) => t.pageIds[0] ?? null,
    (t) => f("pages.duplicated", { index: Kv(t, t.pageIds[0]) })
  );
}
async function su(e) {
  if (!b.project) return;
  await Ge(e, !0);
  const n = vn();
  be(f("pages.shown", { index: n.indexOf(Bn() ?? "") + 1, count: n.length }));
}
async function ra(e, t, n) {
  const o = b.project;
  if (o) {
    Os = !0, hi();
    try {
      const r = await hx(o, e, vn());
      await Ge(t(r)), be(n(r));
    } finally {
      Os = !1, hi();
    }
  }
}
function Kv(e, t) {
  return t ? e.pages.indexOf(t) + 1 : 0;
}
const Vn = document.createElement("input");
Vn.type = "file";
Vn.multiple = !0;
Vn.accept = "image/png,image/jpeg,image/webp,image/gif";
Vn.hidden = !0;
document.body.append(Vn);
Vn.addEventListener("change", () => {
  const e = [...Vn.files ?? []];
  Vn.value = "", e.length && oa("add images as pages", async (t) => {
    const n = [];
    for (const r of e) n.push((await Pi(t.project, Xe(t), r)).asset.id);
    const o = vn().indexOf(t.document) + 1;
    await ra(
      { action: "insertImages", assets: n, at: o },
      (r) => r.pageIds[0] ?? null,
      (r) => Ke("pages.imagesAdded", r.pageIds.length)
    );
  });
});
wx({
  previous: () => {
    Ne("show page", () => fp(-1));
  },
  next: () => {
    Ne("show page", () => fp(1));
  },
  add: () => {
    Ne("add page", () => Uv(vn().indexOf(Bn() ?? "") + 1));
  },
  // These three name the page that the person saw, also when the action waits.
  duplicate: () => {
    const e = Bn();
    e && Ne("duplicate page", () => Wv(e));
  },
  addImages: () => Vn.click(),
  moveUp: () => up(-1),
  moveDown: () => up(1),
  remove: () => {
    const e = b.project, t = Bn();
    t && Ne("remove page", () => AE(e, t));
  }
});
async function AE(e, t) {
  const n = e !== null && e === b.project ? ot.get(e) : null, o = vn().indexOf(t);
  if (!n || o < 0 || !window.confirm(f("pages.removeConfirm", { index: o + 1 }))) return;
  const r = t === Bn() ? Ux(n, t) : null;
  await ra(
    { action: "remove", pageId: t },
    () => r,
    () => f("pages.removed")
  );
}
function up(e) {
  const t = Bn();
  t && Ne("move page", async () => {
    const n = vn().indexOf(t), o = n + e;
    n < 0 || o < 0 || o >= vn().length || await ra(
      { action: "move", pageId: t, to: o },
      () => t,
      () => f("pages.moved", { index: o + 1 })
    );
  });
}
async function fp(e) {
  const t = vn()[vn().indexOf(Bn() ?? "") + e];
  t && await su(t);
}
function Eo(e, t = !1) {
  b.document && e.id !== b.document.id && Wo(), vr && Te(e) === vr.version && (vr.revision ?? Wn(e)) === Wn(e) && pu(vr.from, No(e)), e !== pp && (pp = e, jn += 1, ih());
  const n = b.document;
  b.document = e, hu(e), Xn.pageChanged(), fv(e);
  const o = n !== e && (!n || Te(n) !== Te(e) || JSON.stringify(n) !== JSON.stringify(e));
  b.project && ot.get(b.project)?.pages.find((c) => c.pageId === e.id)?.revision === void 0 && Ct.store.note(dn.key(b.project, e.id), { version: Te(e) }, o && n?.id === e.id), de.active && o && (de.active.record.thumbnailRevision++, on()), th(b.project, e), b.selection = b.selection.filter(
    (c) => Be(Ie(e)).some(({ layer: l }) => l.id === c)
  ), S.version.textContent = ge(Te(e)), S.canvasEmpty.hidden = !0, S.canvas.hidden = !1, S.canvasControlsRoot.hidden = !1, Ul && (Ul = !1, So(!0, !1)), PE(), od(
    `${ge(Math.round(e.canvas.width))} × ${ge(Math.round(e.canvas.height))}`
  ), b.slots = e.slots ?? [];
  const { drag: r } = b;
  (hn !== null || r && o) && Te(e) !== hn && (Vt(), r && (r.previewActive = !1, r.adoptedDelta = void 0));
  const s = `${b.project ?? ""}
${e.canvas.width}
${e.canvas.height}`, a = s !== Fl;
  Fl = s, OE(e), Hr(), iu(), a ? Jn() : cu(), Tt(), ft(), hb(), Ft?.form.isConnected && !b.selection.length && Ft.target.project === b.project && Ft.target.document === e.id ? Ft.follow(e) : ut(), Gv(t);
}
function Gv(e = !1) {
  !e && b.project && ot.get(b.project) && Zr(b.project), LE().catch((t) => qt("presets", t)), XE().catch((t) => qt("history", t));
}
let Ol = 0;
async function LE() {
  if (!b.project) return;
  const e = ++Ol, t = await dx(b.project);
  e === Ol && (b.presets = t);
}
const $E = 110, Yv = 96, DE = 96;
let yt = null, Hn = 0, go = 0, mi = 1, Uo = { x: 0, y: 0 }, au = null, zl = { width: 0, height: 0 }, zo = null, $n = null, Fl = null;
function un() {
  S.canvas.dataset.view = yt !== null || go !== 0 ? "moving" : sa.pendingKey !== null || Ln.pendingKey !== null ? "loading" : "settled";
}
function Xv() {
  un(), Ct.pump();
}
const sa = new Ag({ onIdle: Xv }), Ln = new Ag({ onIdle: Xv });
let cs = 0, gi = null, jn = 0, pp = null, _r = !1, hp = null, ms = null, qn = null, Fo = null, Wa = null;
async function Jv() {
  await Promise.all([sa.idle(), Ln.idle(), Ct.idle()]);
}
function OE(e) {
  if (!b.project) return;
  const t = dn.key(b.project, e.id);
  if (Wa === t) return;
  const n = Wa !== null;
  if (Wa = t, !n) return;
  Br(), vi(null), qn = null;
  const o = Ct.held(b.project, e.id, or());
  o && (vi(o.url), qn = { project: b.project, revision: jn, scale: o.scale });
}
function vi(e) {
  const t = S.canvasImage.src;
  e === null ? S.canvasImage.removeAttribute("src") : S.canvasImage.src = e, t.startsWith("blob:") && t !== e && !Ct.store.owns(t) && URL.revokeObjectURL(t);
}
function iu(e = 0) {
  if (!b.project || !b.document) return;
  const t = b.project, n = Te(b.document), o = jn, r = or(), s = fc().length > 1 ? dn.key(t, b.document.id) : null, a = s === null ? null : Ct.store.content(s);
  gi = r, cs += 1;
  const c = cs;
  sa.request(`${t}
${n}
${r}
${cs}`, async (l) => {
    let d;
    try {
      d = await Yp(Vo(t, n, r, { encode: "fast" }), l);
    } catch (g) {
      if (l.aborted || nh(g)) return;
      e === 0 && qt("preview", g);
      const y = Ho(g) ? void 0 : Rs[e];
      if (y === void 0) {
        cs === c && !Ho(g) && (gi = null);
        return;
      }
      window.setTimeout(() => {
        cs === c && b.project === t && jn === o && iu(e + 1);
      }, y);
      return;
    }
    const u = b.document;
    if (l.aborted || b.project !== t || !u || jn !== o)
      return;
    const { blob: p, revision: h } = d, v = s !== null && a !== null ? Ct.store.answered(s, a, h) : null;
    vi((s !== null && v !== null ? Ct.store.put(s, v, r, p) : null) ?? URL.createObjectURL(p)), qn = { project: t, revision: o, scale: r }, !b.drag && (hn === null || n >= hn) && Vt(), S.canvasImage.dataset.previewName = u.name ?? t, S.canvasImage.alt = f("canvas.previewAlt", { name: u.name ?? t }), Fo && !Qv() && Br(), eb(), pE();
  }), un();
}
function zE() {
  !b.document || or() === gi || iu();
}
function es() {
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
function aa(e = es()) {
  if (!b.document) return 1;
  const t = Math.max(1, S.stageViewport.clientWidth - e.left - e.right), n = Math.max(1, S.stageViewport.clientHeight - e.top - e.bottom);
  return Math.min(
    t / b.document.canvas.width,
    n / b.document.canvas.height,
    1
  );
}
function ia() {
  return b.zoom ?? aa();
}
function or() {
  if (!b.document) return 1;
  const e = Math.max(1, window.devicePixelRatio || 1);
  return Lg(b.document.canvas, ia() * e);
}
function Zv() {
  return mi * (window.devicePixelRatio || 1);
}
function Qv() {
  return !_r || !b.document || S.canvas.hidden ? !1 : $g(or(), Zv());
}
function Br() {
  const e = Fo;
  Fo = null, e && (e.image.remove(), URL.revokeObjectURL(e.url));
}
function eb() {
  const e = Fo;
  if (!e) return;
  const t = b.document !== null && e.project === b.project && e.revision === jn, n = qn !== null && qn.project === e.project && qn.revision === e.revision;
  e.image.hidden = !(t || n);
}
function mp() {
  _r && (_r = !1, console.warn("the engine does not render preview regions; the editor shows the whole-canvas preview only"), Br());
}
function cu() {
  if (!b.project || !b.document || S.canvas.hidden || !Qv()) {
    Ln.cancel();
    const u = b.document ? or() : 0;
    (!_r || !b.document || S.canvas.hidden || qn !== null && qn.scale >= u) && Br(), un();
    return;
  }
  const e = b.project, t = { width: b.document.canvas.width, height: b.document.canvas.height }, n = Te(b.document), o = jn, r = window.devicePixelRatio || 1, s = Zv(), a = Dg(t, yu(S.canvas), Ko()), c = a && Og(t, a, s, Math.round(DE * r));
  if (!a || !c) {
    Ln.cancel(), Br(), un();
    return;
  }
  const l = Fo;
  if (l && l.project === e && l.revision === o && Math.abs(l.region.scale - c.scale) <= c.scale * 1e-9 && zg(l.region, a, t, 0.5 / c.scale)) {
    Ln.cancel(), un();
    return;
  }
  const d = [e, o, c.scale, c.x, c.y, c.w, c.h].join(`
`);
  if (d === hp) {
    Ln.cancel(), un();
    return;
  }
  Ln.request(d, async (u) => {
    let p;
    try {
      const x = await Ni(
        Vo(e, n, c.scale, { region: c, encode: "fast" }),
        u
      ), C = Hk(new Uint8Array(await x.slice(0, 24).arrayBuffer()));
      if (C && !Af(C, c.pixels)) {
        mp();
        return;
      }
      p = URL.createObjectURL(x);
    } catch (x) {
      if (u.aborted || nh(x)) return;
      x instanceof _e && x.code === "previewTooLarge" ? hp = d : Ho(x) ? qt("preview", x) : FE(d, x);
      return;
    }
    const h = document.createElement("img");
    h.id = "canvas-region", h.alt = "", h.draggable = !1, h.src = p;
    const v = await h.decode().then(() => !0, () => !1), g = u.aborted || b.project !== e || !b.document || jn !== o, y = v && Af({ width: h.naturalWidth, height: h.naturalHeight }, c.pixels);
    if (v && !y && mp(), g || !y) {
      URL.revokeObjectURL(p);
      return;
    }
    h.style.left = `${c.x / t.width * 100}%`, h.style.top = `${c.y / t.height * 100}%`, h.style.width = `${c.w / t.width * 100}%`, h.style.height = `${c.h / t.height * 100}%`, h.dataset.version = String(n), h.dataset.scale = String(c.scale), h.dataset.region = [c.x, c.y, c.w, c.h].join(",");
    const w = Fo;
    Fo = { project: e, revision: o, region: c, url: p, image: h }, ms = null, eb(), S.canvasImage.after(h), w && (w.image.remove(), URL.revokeObjectURL(w.url));
  }), un();
}
function FE(e, t) {
  const n = { key: e, count: ms?.key === e ? ms.count + 1 : 1 };
  n.count === 1 && qt("preview", t);
  const o = Rs[n.count - 1];
  ms = o === void 0 ? null : n, o !== void 0 && window.setTimeout(() => {
    ms === n && go === 0 && cu();
  }, o);
}
function _E() {
  b.document && Dg(b.document.canvas, yu(S.canvas), Ko()) && zE(), cu();
}
function Tt() {
  xE.setSnapshot({
    document: b.document,
    selectedIds: b.selection,
    query: Ls,
    history: fn,
    dock: Or,
    thumbnails: BE()
  });
}
let gp = null, vp = null;
function BE() {
  return b.project !== gp && (gp = b.project, jx(b.project)), !b.project || !b.document || (b.document !== vp && (vp = b.document, ih()), Be(Ie(b.document)).length > Sx) ? null : {
    project: b.project,
    version: Te(b.document),
    canvas: { width: b.document.canvas.width, height: b.document.canvas.height }
  };
}
function lu(e, t) {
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
function du(e, t) {
  let n = t;
  for (; n; ) {
    const o = e.find((r) => r.layer.id === n);
    if (!o || o.layer.transform.flipHorizontal || o.layer.transform.flipVertical) return null;
    n = o.parent;
  }
  return lu(e, t);
}
function ft() {
  if (tu.reposition(), S.overlay.replaceChildren(), zs(), !b.document) return;
  const { width: e, height: t } = b.document.canvas, n = Be(Ie(b.document)), o = n.flatMap(({ layer: l, parent: d }) => {
    const u = du(n, d);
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
      u.shiftKey || u.ctrlKey || u.metaKey ? b.selection = b.selection.includes(l.layer.id) ? b.selection.filter((p) => p !== l.layer.id) : [...b.selection, l.layer.id] : b.selection.includes(l.layer.id) || (b.selection = [l.layer.id]), Tt(), ut(), ft();
    }), d.addEventListener("dblclick", (u) => {
      u.stopPropagation(), l.layer.type === "text" && qr(l.layer);
    }), d.addEventListener("contextmenu", (u) => {
      u.preventDefault(), b.selection.includes(l.layer.id) || (b.selection = [l.layer.id]), Tt(), ut(), ft(), Hs(u.clientX, u.clientY);
    }), CE(d), S.overlay.append(d);
  }
  const r = o.filter(({ layer: l }) => b.selection.includes(l.id));
  if (r.length === 0) return;
  gu(r.map(({ layer: l }) => l.id));
  const s = r.length === 1 ? {
    x: r[0].x,
    y: r[0].y,
    width: r[0].width,
    height: r[0].height
  } : lc(r.map((l) => ({
    x: l.x,
    y: l.y,
    width: l.width,
    height: l.height,
    rotation: l.layer.transform.rotation ?? 0
  }))), a = document.createElement("div");
  if (a.className = "handle-box", a.style.left = `${s.x / e * 100}%`, a.style.top = `${s.y / t * 100}%`, a.style.width = `${s.width / e * 100}%`, a.style.height = `${s.height / t * 100}%`, a.style.transformOrigin = "center", r.length === 1 && (a.style.transform = `rotate(${r[0]?.layer.transform.rotation ?? 0}deg)`), a.dataset.ids = b.selection.join(","), a.addEventListener("contextmenu", (l) => {
    l.preventDefault(), l.stopPropagation(), Hs(l.clientX, l.clientY);
  }), r.every(({ layer: l }) => dt(l))) {
    a.addEventListener("pointerdown", (d) => Zc(d, r, "move")), a.addEventListener("dblclick", (d) => {
      d.stopPropagation();
      const u = r.length === 1 && r[0]?.layer.type === "text" ? r[0].layer : null;
      u && qr(u);
    }), Ll() || (a.title = f("canvas.resizeUnavailable"));
    for (const d of Ll() ? ["nw", "n", "ne", "e", "se", "s", "sw", "w"] : []) {
      const u = document.createElement("button");
      u.type = "button", u.className = `resize-handle handle-${d}`, u.dataset.handle = d, u.dataset.resizeHandle = d, u.setAttribute("aria-label", f("canvas.resizeHandle", { handle: d })), u.title = f("canvas.resizeHelp"), u.setAttribute("aria-description", u.title), u.dataset.i18nAttr = "title:canvas.resizeHelp;aria-description:canvas.resizeHelp", u.addEventListener("pointerdown", (p) => {
        p.stopPropagation(), Zc(p, r, "resize", d);
      }), a.append(u);
    }
    const l = document.createElement("button");
    l.type = "button", l.className = "rotation-handle", l.setAttribute("aria-label", f("canvas.rotateSelection")), l.dataset.i18nAttr = "aria-label:canvas.rotateSelection", l.innerHTML = '<i class="ph ph-arrow-clockwise" aria-hidden="true"></i>', l.addEventListener("pointerdown", (d) => {
      d.stopPropagation(), Zc(d, r, "rotate");
    }), a.append(l);
  } else
    a.classList.add("guarded"), a.title = r.map(({ layer: l }) => Fr(l)).filter(Boolean).join("; ");
  S.overlay.append(a);
}
let Ft = null, Ma = null;
const VE = {
  dimension: "canvas.invalidDimension",
  inset: "canvas.invalidInset",
  side: "canvas.emptySide"
}, Ta = {
  margins: { label: "canvas.margins", hint: "canvas.marginsHint", clear: "canvas.clearMargins" },
  bleed: { label: "canvas.bleed", hint: "canvas.bleedHint", clear: "canvas.clearBleed" }
};
function HE(e) {
  const t = xt();
  if (!b.document || !t) return;
  let n = b.document.canvas, o = b.document.assets ?? [];
  const r = de.active?.record.canvasDrafts;
  let s = SC(r?.get(t.document), n);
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
    ...hr.map((P) => `<fieldset class="canvas-insets" id="canvas-${P}" aria-describedby="canvas-${P}-hint"><legend data-i18n="${Ta[P].label}"></legend><p id="canvas-${P}-hint" class="hint" data-i18n="${Ta[P].hint}"></p><div id="canvas-${P}-linked-mount"></div><div class="property-grid">${ln.map((z) => `<div class="field" id="canvas-${P}-${z}-mount"></div>`).join("")}</div><div id="canvas-${P}-clear-mount"></div></fieldset>`),
    '<p id="canvas-overtaken" class="hint" role="status" hidden></p>',
    '<p id="canvas-error" class="control-error" role="alert" hidden></p>',
    '<div class="canvas-actions"><div id="canvas-reset-mount"></div><div id="canvas-apply-mount"></div></div>'
  ].join("");
  for (const P of a.querySelectorAll(".canvas-insets [data-i18n]"))
    P.textContent = f(P.dataset.i18n);
  const c = (P) => a.querySelector(`#${P}`), l = (P) => {
    let z = P();
    return Ce.push(() => z()), () => ud(() => {
      z(), z = P();
    });
  }, d = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
  let p = null, h = null;
  const v = (P, z) => {
    P.disabled = !z, z ? P.removeAttribute("data-disabled") : P.setAttribute("data-disabled", "true");
  }, g = (P) => P === "width" ? f("canvas.widthPx") : P === "height" ? f("canvas.heightPx") : f(`canvas.side.${P.split(".")[1]}`);
  for (const P of li) {
    const z = `canvas-${P.replace(".", "-")}`;
    Ce.push(Pt(c(`${z}-mount`), {
      id: z,
      label: () => g(P),
      value: Lr(s, n, P),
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
  const y = { margins: ka(s, n, "margins"), bleed: ka(s, n, "bleed") }, w = {}, x = Object.fromEntries(hr.map((P) => [P, l(() => xs(c(`canvas-${P}-linked-mount`), {
    id: `canvas-${P}-linked`,
    label: () => f("canvas.sidesLinked"),
    checked: y[P],
    onChange(z) {
      if (y[P] = z, !z || ka(s, n, P)) return;
      const H = ln.filter((X) => !s.texts[`${P}.${X}`]?.bad), A = [w[P], ...H].find((X) => X && H.includes(X));
      if (!A) return;
      const q = Lr(s, n, `${P}.${A}`);
      for (const X of ln) C(`${P}.${X}`, q);
      V();
    }
  }))]));
  for (const P of hr)
    Ce.push(ct(c(`canvas-${P}-clear-mount`), {
      id: `canvas-${P}-clear`,
      label: () => f(Ta[P].clear),
      variant: "subtle",
      onClick() {
        for (const z of ln) C(`${P}.${z}`, "");
        V();
      }
    }));
  function C(P, z) {
    const H = d.get(P);
    H && (H.value = z), Ff(s, n, P, z, !1);
  }
  let j = "#ffffff", k = !1;
  const N = () => {
    j = s.background?.color ?? n.background ?? "#ffffff", k = s.background?.transparent ?? n.background == null;
  };
  N();
  const L = l(() => hv(c("canvas-background-paint"), {
    id: "canvas-background",
    label: f("common.background"),
    value: j,
    disabled: !1,
    badText: s.badColor,
    onBadText(P) {
      P === void 0 ? delete s.badColor : s.badColor = P, D();
    },
    onCommit(P) {
      j = P, k && (k = !1, O()), wl(s, n, j, k), D();
    }
  })), O = l(() => xs(c("canvas-transparent-mount"), {
    id: "canvas-transparent",
    label: () => f("canvas.transparentBackground"),
    checked: k,
    onChange(P) {
      k = P, P && s.badColor !== void 0 && (delete s.badColor, L()), wl(s, n, j, k), D();
    }
  }));
  let M = n.backgroundImage ?? null;
  const $ = l(() => P1(c("canvas-background-image-mount"), {
    assets: o,
    value: M,
    onChange(P) {
      M = P, me(P ? "set canvas background image" : "clear canvas background image", P ? { op: "updateCanvas", backgroundImage: P } : { op: "updateCanvas", clearBackgroundImage: !0 }, void 0, t);
    },
    onUpload(P) {
      Ne("upload canvas background image", async () => {
        nr(t);
        const z = await Pi(t.project, Xe(t), P), H = {
          op: "updateCanvas",
          backgroundImage: { asset: z.asset.id, fit: M?.fit ?? "fill" }
        }, A = await Kn(t.project, Xe(t), H, z.version);
        be(f("status.editDone", { version: A.version })), A.document ? Eo(A.document) : await Ge();
      });
    }
  })), T = R1(c("canvas-size-anchor-grid"), s.anchor ?? "top-left", !0, (P) => {
    s.anchor = P, D();
  });
  Ce.push(T.destroy);
  const B = a.querySelector(".canvas-anchor-fieldset"), F = c("canvas-overtaken"), _ = c("canvas-error");
  Ma?.document === t.document && (_.textContent = Ma.message, _.hidden = !1), Ma = null, Ce.push(ct(c("canvas-reset-mount"), {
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
  })), Ce.push(ct(c("canvas-apply-mount"), {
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
    if (!p || !h || d.size < li.length) return;
    for (const [H, A] of d) {
      const q = yC(s, n, H);
      A.setCustomValidity(q ? f(VE[q]) : "");
    }
    a.querySelector("input[data-paint-solid]")?.setCustomValidity(s.badColor === void 0 ? "" : f("canvas.invalidColor")), B.disabled = !di(s), T.setState(s.anchor ?? "top-left", !di(s));
    const P = xC(s, n).map((H) => {
      if (H === "background") {
        const q = n.background ?? null, X = q === null ? f("canvas.transparentBackground") : typeof q == "string" ? q : f("paint.gradient");
        return `${f("common.background")}: ${X}`;
      }
      return `${H.includes(".") ? `${f(Ta[H.split(".")[0]].label)} ` : ""}${g(H)}: ${Ar(n, H) || "–"}`;
    }), z = P.length ? f("canvas.overtaken", { fields: P.join(", ") }) : "";
    F.textContent !== z && (F.textContent = z), F.hidden = !z, v(p, !qc(s)), v(h, !qc(s));
  }
  function V() {
    _.hidden = !0, _.textContent = "", D();
  }
  const R = (P) => {
    const z = P.target, H = z instanceof HTMLInputElement ? u.get(z) : void 0;
    if (H && z instanceof HTMLInputElement) {
      (P.type === "input" || !s.texts[H]?.bad) && Ff(s, n, H, z.value, z.validity.badInput);
      const A = hr.find((q) => H.startsWith(`${q}.`));
      if (A && P.type === "input" && (w[A] = H.split(".")[1]), A && y[A] && P.type === "input" && !z.validity.badInput)
        for (const q of ln) `${A}.${q}` !== H && C(`${A}.${q}`, z.value);
    }
    V();
  };
  a.addEventListener("input", R), a.addEventListener("change", R), a.addEventListener("reset", (P) => {
    P.preventDefault();
    const z = s.badColor !== void 0;
    s = xl(), _.hidden = !0, z && L(), b.document?.id === t.document && I(b.document), d.get("width")?.focus();
  }), a.addEventListener("submit", (P) => {
    if (P.preventDefault(), D(), !p || p.disabled || !a.reportValidity()) return;
    const z = wC(s, n);
    if (z) {
      _.textContent = f(
        z.axis === "width" ? "canvas.noSafeWidth" : "canvas.noSafeHeight",
        { total: ge(z.total), size: ge(z.size) }
      ), _.hidden = !1;
      return;
    }
    const H = s, A = Object.keys(H.texts).length > 0;
    s = xl(), V(), E(), me("update canvas", (q) => Qg(H, q.canvas), (q) => {
      const ne = wt(t) && Ft?.target.document === t.document;
      ne && Ft.keep(), r?.set(t.document, jC(H, r.get(t.document))), ne && (A && q instanceof _e && Ho(q) && (Ma = { document: t.document, message: Jr(q) }), Ft = null, ut());
    }, t, (q, X) => JSON.stringify(q.canvas) === JSON.stringify(X.canvas));
  });
  function E() {
    qc(s) ? r?.delete(t.document) : r?.set(t.document, structuredClone(s));
  }
  function I(P) {
    const z = { color: j, transparent: k }, H = n;
    n = P.canvas, Zg(s, n);
    for (const [q, X] of d) {
      const ne = Ar(n, q);
      !s.texts[q] && (X.value !== ne || X.validity.badInput) && (X.value = ne);
    }
    for (const q of hr) {
      const X = ka(s, n, q), ne = ln.some((se) => s.texts[`${q}.${se}`]);
      X === y[q] || X && (ne || JSON.stringify(H[q]) === JSON.stringify(n[q])) || (y[q] = X, x[q]());
    }
    N(), !Xc(z.color, j) && !a.querySelector("[data-unapplied-paint]") && L(), z.transparent !== k && O();
    const A = n.backgroundImage ?? null;
    (!Xc(A, M) || !Xc(o, P.assets ?? [])) && (M = A, o = P.assets ?? [], $()), D();
  }
  Ft = { target: t, form: a, follow: I, keep: E }, D(), e.append(a);
}
function kr(e, t) {
  const n = lE(
    e,
    t,
    !["Clip and mirror", "Appearance", "Effects", "Presets", "Slots"].includes(t)
  );
  return nb.push(n.destroy), n.body;
}
const tb = [], Ce = [], nb = [];
let po = 0;
function Yc(e, t, n, o, r, s, a, c, l = !1) {
  Ce.push(hv(e, { id: t, label: n, value: o, disabled: r, onCommit: s, className: a, clear: c, compact: l }));
}
function Xc(e, t) {
  return JSON.stringify(e) === JSON.stringify(t);
}
function bp(e, t) {
  const n = Qk({ store: () => uo }, (o) => {
    me("change font", { op: "update", id: e.id, fontFamily: o });
  });
  return tb.push(n), n.setFamily(e.fontFamily), n.setDisabled(t), n;
}
let yp = "";
function qE(e) {
  const t = e.map((n) => n.id).join(",");
  t !== yp && e.length === 1 && e[0]?.type === "text" && (Po("properties"), window.matchMedia("(max-width: 720px)").matches && !Cr() && Mn(!0)), yp = t;
}
function ut() {
  ud(UE);
}
function UE() {
  Ft?.keep(), Ft = null;
  for (const T of tb.splice(0)) T.destroy();
  for (const T of Ce.splice(0)) T();
  for (const T of nb.splice(0)) T();
  bl(S.inspector), bl(S.advancedInspector), S.inspector.replaceChildren(), S.advancedInspector.replaceChildren();
  let e = S.advancedInspector;
  const t = (T) => (e = kr(S.advancedInspector, T), e), n = Zt(), o = n.length === 1 ? n[0] ?? null : null;
  qE(n);
  const r = n.map((T) => T.id).join(",");
  if (r !== ip && (so.clear(), ip = r), S.deleteLayer.disabled = n.length === 0 || n.some((T) => !dt(T)), S.groupLayers.disabled = n.length < 2 || n.some((T) => !dt(T)), ju(n), S.inspector.hidden = n.length === 0, tu.set(n.length ? Su(n) : [], n.some((T) => !!T.protected)), n.length === 0) {
    const T = document.createElement("p");
    if (T.className = "empty-panel-copy", T.dataset.i18n = b.document ? "editor.setCanvasHint" : "editor.openProjectHint", T.textContent = f(b.document ? "editor.setCanvasHint" : "editor.openProjectHint"), e.append(T), b.document) {
      const B = kr(S.advancedInspector, "Canvas");
      HE(B);
      const F = xt();
      F && Ce.push(WC(kr(S.advancedInspector, "Guides"), (_) => {
        const D = qv(_, F);
        return D && nv(D);
      }, (_) => be(_, "error")));
    }
    return;
  }
  const s = n.some((T) => !dt(T));
  let a = 0;
  const c = (T, B, F, _ = s, D = "toolbar-action", V, R = !1) => {
    const E = document.createElement("span");
    return E.className = "inspector-button-host", E.style.display = "contents", Ce.push(ct(E, {
      id: `inspector-action-${++a}`,
      label: () => f(T),
      icon: B,
      className: D,
      iconOnly: R,
      tooltip: !0,
      disabled: _,
      onMount(I) {
        V?.(I);
      },
      onClick: F
    })), E;
  };
  if (o?.type === "text") {
    const T = document.createElement("label");
    T.className = "toolbar-field toolbar-font", T.append(ap("editor.fontFamily")), T.firstElementChild?.classList.add("sr-only");
    const B = bp(o, s);
    T.append(B.root), S.inspector.append(T);
    const F = document.createElement("span");
    F.className = "toolbar-field toolbar-number", Ce.push(Pt(F, {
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
    _.className = "toolbar-paint", Yc(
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
    const T = document.createElement("span");
    T.className = "selection-label", n.length === 1 ? T.textContent = o?.type ?? f("editor.layerGeneric") : (T.dataset.i18nCount = "editor.layerCount", T.dataset.count = String(n.length), T.textContent = Ke("editor.layerCount", n.length)), S.inspector.append(T);
  }
  const l = n.map((T) => T.id);
  if (S.inspector.append(
    c("editor.centreHorizontally", "ph-align-center-horizontal", () => {
      me("centre horizontally", { op: "centerOnCanvas", ids: l, axis: "horizontal" });
    }, s, "toolbar-action toolbar-compact"),
    c("editor.centreVertically", "ph-align-center-vertical", () => {
      me("centre vertically", { op: "centerOnCanvas", ids: l, axis: "vertical" });
    }, s, "toolbar-action toolbar-compact"),
    c("position.title", "ph-bounding-box", () => Zn(), !1, "toolbar-action position-button")
  ), l.length > 1 && S.inspector.append(c("layers.groupButton", "ph-stack", () => {
    me("group", { op: "group", ids: l });
  })), S.inspector.append(c("editor.duplicate", "ph-copy", () => {
    Bt("duplicate", l.map((T) => ({ op: "duplicate", id: T })));
  })), !o) {
    const T = document.createElement("p");
    T.className = "empty-panel-copy";
    const B = n.filter((_) => _.type === "text"), F = B.length > 1 && new Set(B.map((_) => _.fontFamily)).size > 1;
    T.dataset.i18n = F ? "properties.mixedFonts" : "editor.selectionCountHint", T.textContent = F ? f("properties.mixedFonts") : f("editor.selectionCountHint", { count: n.length }), e.append(T);
    return;
  }
  const d = Fr(o);
  if (d) {
    const T = document.createElement("p");
    T.className = "guarded-note", T.textContent = d, e.append(T);
  }
  const u = (T, B, F, _ = "number", D, V, R = !1) => {
    const E = document.createElement("div");
    E.className = "field", Ce.push(Pt(E, {
      id: V ?? `field-${T.replaceAll(".", "-")}`,
      label: () => f(T),
      value: B,
      type: _,
      className: V,
      disabled: d !== null || R,
      list: D,
      scrub: T === "properties.fontSize" ? { min: 1 } : T === "properties.cornerRadius" || T === "properties.clipRadius" ? { min: 0 } : void 0,
      onCommit(I) {
        if (I === B) return;
        const P = F(I);
        P && me(`change ${f(T)}`, P);
      }
    })), e.append(E);
  }, p = (T, B, F, _, D, V = !1) => {
    const R = document.createElement("div");
    R.className = "field", Ce.push(Pt(R, {
      id: B,
      label: () => f(T),
      value: F,
      className: B,
      disabled: d !== null || V,
      options: _,
      onCommit: D
    })), e.append(R);
  }, h = (T, B, F, _, D) => {
    const V = document.createElement("div");
    V.className = "field paint-field", Yc(
      V,
      B,
      f(T),
      F,
      d !== null,
      (R) => {
        me(`change ${f(T)}`, _(R));
      },
      B,
      D ? {
        label: f("canvas.none"),
        className: D.className,
        title: f("canvas.removeColor", { label: f(T).toLowerCase() }),
        disabled: D.disabled,
        onClear: D.onClear
      } : void 0
    ), e.append(V);
  };
  if (o.type === "text") {
    e = t("Typography");
    const T = document.createElement("span");
    T.style.display = "contents", Ce.push(ct(T, {
      id: "edit-layer-text",
      label: () => f("canvas.editText"),
      icon: "ph-pencil-simple",
      className: "wide-action edit-text-button",
      disabled: d !== null,
      onClick: () => qr(o)
    })), e.append(T);
    const B = uo.families.includes(o.fontFamily), F = document.createElement("div");
    F.className = "current-font-summary";
    const _ = document.createElement("strong");
    _.className = "current-font-family", _.textContent = o.fontFamily;
    const D = document.createElement("span");
    if (D.className = "current-font-face", D.textContent = `${o.fontWeight ?? 400} · ${o.fontStyle ?? "normal"} · ${o.fontSize} px`, F.append(_, D), B) {
      const A = document.createElement("span");
      A.className = "current-font-specimen";
      const q = uo.faces.find(
        (X) => X.family === o.fontFamily && X.weight === (o.fontWeight ?? 400) && X.style === (o.fontStyle ?? "normal")
      );
      if (q)
        _g(A, q);
      else {
        const X = document.createElement("span");
        X.className = "font-specimen-status", X.textContent = f("fonts.previewUnavailable"), A.append(X);
      }
      F.append(A);
    } else {
      const A = document.createElement("p");
      A.className = "current-font-status", A.dataset.i18n = "properties.fontMissing", A.textContent = f("properties.fontMissing");
      const q = document.createElement("span");
      q.style.display = "contents", Ce.push(ct(q, {
        id: "install-fonts",
        label: () => f("fonts.installFonts"),
        className: "small",
        onClick: () => {
          Ne("fonts", () => Go(!0));
        }
      })), F.append(A, q);
    }
    e.append(F);
    const V = document.createElement("label");
    V.className = "field", V.append(ap("properties.font"));
    const R = bp(o, d !== null);
    V.append(R.root), e.append(V), u("properties.fontSize", String(o.fontSize), (A) => ({ op: "update", id: o.id, fontSize: Number(A) })), u("properties.lineHeight", String(o.lineHeight ?? 1.2), (A) => ({ op: "update", id: o.id, lineHeight: Number(A) })), u("properties.paragraphSpacing", String(o.paragraphSpacing ?? 0), (A) => ({ op: "update", id: o.id, paragraphSpacing: Number(A) }));
    const E = Bg(o.fontFamily, uo.faces);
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
      const A = jp(b.project, b.document, o), q = document.createElement("div");
      e.append(q), Ce.push(C1(q, {
        capture: A,
        layer: o,
        drafts: Dr,
        disabled: d !== null,
        fonts: { store: () => uo },
        submit: eN,
        reload: async () => {
          const X = await Mt.outcome("reload runs", async () => {
            if (b.project !== A.project || b.document?.id !== A.document) throw new Error(f("runs.notSent"));
            const ne = await Ws(A.project, Xe(A));
            if (b.project !== A.project || b.document?.id !== A.document) throw new Error(f("runs.notSent"));
            const se = Be(Ie(ne)).find((ue) => ue.layer.id === A.layer)?.layer;
            if (!se || se.type !== "text") throw new Error(f("runs.notSent"));
            Dr.set(dc(A), gv(jp(A.project, ne, se))), Eo(ne);
          });
          return X.status === "refused" ? String(X.error) : null;
        }
      }));
    }
  }
  t("Transform");
  const v = document.createElement("div");
  v.className = "property-grid";
  const g = (T, B, F) => {
    const _ = `transform-${T.split(".").at(-1)}`, D = document.createElement("div");
    D.className = "field", Ce.push(Pt(D, {
      id: _,
      label: () => f(T),
      value: B,
      type: "number",
      scrub: T === "properties.opacity" ? { min: 0, max: 1, step: 0.01 } : T === "properties.width" || T === "properties.height" ? { min: 1 } : {},
      className: _,
      disabled: d !== null,
      onCommit(V) {
        const R = F(V);
        R && me(`change ${f(T)}`, R);
      }
    })), v.append(D);
  }, y = o.transform;
  if (g("properties.x", String(y.x), (T) => xp(o, Number(T), y.y)), g("properties.y", String(y.y), (T) => xp(o, y.x, Number(T))), g("properties.width", String(y.width), (T) => wp(o, Number(T), y.height)), g("properties.height", String(y.height), (T) => wp(o, y.width, Number(T))), g("properties.rotation", String(y.rotation ?? 0), (T) => ({ op: "rotate", id: o.id, degrees: Number(T) })), g("properties.opacity", String(o.opacity ?? 1), (T) => ({ op: "update", id: o.id, opacity: Number(T) })), e.append(v), (o.type === "image" || o.type === "svg") && (e = t("Media"), p(
    "properties.fit",
    "layer-fit",
    o.fit ?? "fill",
    kx.map((T) => ({ value: T, label: T })),
    (T) => {
      me("change fit", { op: "update", id: o.id, fit: T });
    }
  ), o.type === "image")) {
    const T = bE(o), B = yE(o), F = B?.width ?? null, _ = B?.height ?? null, D = typeof F == "number" && F > 0 && typeof _ == "number" && _ > 0, V = document.createElement("p");
    V.className = "hint";
    const R = D ? "canvas.cropAvailableHint" : "canvas.cropUnavailableHint";
    V.dataset.i18n = R, V.textContent = f(R), e.append(V);
    const E = T ?? { x: 0, y: 0, width: F ?? 0, height: _ ?? 0 }, I = (A, q, X, ne) => {
      u(A, String(X), (se) => ne(Number(se)), "number", void 0, q, !D);
    }, P = (A) => !Number.isFinite(A.x) || !Number.isFinite(A.y) || !(A.width > 0) || !(A.height > 0) ? null : { op: "update", id: o.id, crop: A };
    I("canvas.cropX", "crop-x", E.x, (A) => P({ ...E, x: A })), I("canvas.cropY", "crop-y", E.y, (A) => P({ ...E, y: A })), I("canvas.cropWidth", "crop-width", E.width, (A) => P({ ...E, width: A })), I("canvas.cropHeight", "crop-height", E.height, (A) => P({ ...E, height: A }));
    const z = document.createElement("div");
    z.className = "field";
    const H = document.createElement("span");
    H.style.display = "contents", Ce.push(ct(H, {
      id: "clear-image-crop",
      label: () => f("canvas.clearCrop"),
      title: () => f("canvas.wholeImage"),
      className: "small crop-clear",
      disabled: d !== null || T === null,
      onClick: () => {
        me("clear crop", { op: "update", id: o.id, crop: null });
      }
    })), z.append(H), e.append(z);
  }
  const w = ox(o);
  if (w) {
    e = t("Generated");
    const T = document.createElement("p");
    if (T.className = "hint", T.dataset.i18n = "generated.inspectorHint", T.textContent = f("generated.inspectorHint"), e.append(T), w.kind === "chart") {
      const _ = typeof w.spec.type == "string" ? w.spec.type : "bar";
      p(
        "generated.chartType",
        "generated-layer-chart-type",
        _,
        Bp.map((D) => ({ value: D, label: f(Kg[D]) })),
        (D) => {
          D !== _ && oa("change chart type", async (V, R) => {
            const E = await Hu(
              V.project,
              Xe(V),
              o.id,
              { chartType: D },
              Te(R)
            );
            be(f("generated.regeneratedVersion", { version: E.version })), await Ge();
          });
        }
      );
    }
    const B = document.createElement("div");
    B.className = "field";
    const F = document.createElement("span");
    F.style.display = "contents", Ce.push(ct(F, {
      id: "generated-layer-replace-spec",
      label: () => f("generated.replaceSpec"),
      title: () => f("generated.replaceSpecTitle"),
      className: "small",
      disabled: d !== null,
      onClick: () => {
        const _ = xt();
        _ && Pv.replace(w.kind, w.spec, (D) => Lb("replace generated spec", async () => {
          const V = nr(_);
          if (!("spec" in D)) return;
          const R = await Hu(
            _.project,
            Xe(_),
            o.id,
            { spec: D.spec },
            Te(V)
          );
          be(f("generated.regeneratedVersion", { version: R.version })), await Ge();
        }));
      }
    })), B.append(F), e.append(B);
  }
  if (o.type === "shape") {
    e = t("Shape");
    const T = ed(o), B = o.stroke?.color ?? Cv, F = o.stroke?.width ?? Ev, _ = (A, q, X, ne, se, ue) => {
      const fe = document.createElement("div");
      fe.className = "field shape-field";
      const Ee = document.createElement("span");
      Ee.dataset.i18n = A, Ee.textContent = f(A);
      const te = document.createElement("span");
      te.className = "shape-paint", Yc(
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
      ), ne || (te.title = f("canvas.noColor", { label: f(A).toLowerCase() })), fe.append(Ee, te), e.append(fe);
    };
    _(
      "properties.fill",
      "shape-fill",
      o.fill ?? Qd,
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
    ), T === "rect" && u(
      "properties.cornerRadius",
      String(rx(o)),
      (A) => ({ op: "update", id: o.id, cornerRadius: Number(A) }),
      "number",
      void 0,
      "shape-corner-radius"
    );
    const D = (A, q) => {
      const X = so.get(q);
      if (!X) return;
      const ne = document.createElement("span");
      ne.className = `control-error ${q}-note`, ne.textContent = X, A.append(ne);
    }, V = (A) => (q) => {
      so.set(
        A,
        q instanceof _e ? Jr(q) : String(q)
      ), ut();
    }, R = document.createElement("div");
    R.className = "field shape-field shape-path";
    const E = o.shape, I = T === "path" && typeof E.d == "string" ? E.d : "";
    Ce.push(Pt(R, {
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
        !q || q === I || (so.delete("path-d"), me("set path data", {
          op: "update",
          id: o.id,
          shape: { kind: "path", d: q }
        }, V("path-d")));
      }
    })), D(R, "path-d"), e.append(R);
    const P = document.createElement("div");
    P.className = "field shape-field shape-dash-row";
    const z = (o.stroke?.dashArray ?? []).join(", ");
    Ce.push(Pt(P, {
      id: "shape-dash",
      label: () => f("canvas.dashPattern"),
      type: "text",
      value: z,
      className: "shape-dash",
      placeholder: f("canvas.dashExample"),
      disabled: d !== null,
      onCommit: (A) => {
        const q = A.trim();
        so.delete("dash");
        const X = q ? q.split(",").map((se) => Number(se.trim())) : [];
        if (X.some((se) => !Number.isFinite(se) || se <= 0)) {
          so.set("dash", f("canvas.dashPositiveError")), ut();
          return;
        }
        if (X.length > Vu) {
          so.set("dash", f("canvas.dashMaxError", { count: Vu })), ut();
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
      p(A, q, ue ?? ne[0] ?? "", fe.map((Ee) => ({ value: Ee, label: Ee })), (Ee) => {
        const te = {
          ...o.stroke ?? { color: B, width: F },
          [X]: Ee
        };
        me(`change ${f(A).toLowerCase()}`, { op: "update", id: o.id, stroke: te });
      });
    };
    if (H("properties.lineCap", "shape-stroke-cap", "lineCap", ["butt", "round", "square"]), H("properties.lineJoin", "shape-stroke-join", "lineJoin", ["miter", "round", "bevel"]), T === "line") {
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
  const x = vE(o), C = [...gE];
  x && !C.includes(x) && C.push(x), p("properties.clip", "clip-shape", x ?? "none", ["none", ...C].map((T) => ({ value: T, label: T })), (T) => {
    if (T === (x ?? "none")) return;
    const B = T === "none" ? null : T === "rect" ? { shape: "rect", cornerRadius: sp(o) } : { shape: T };
    me("change clip", { op: "update", id: o.id, clip: B });
  }), x === "rect" && u(
    "properties.clipRadius",
    String(sp(o)),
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
  const k = (T, B, F, _) => {
    const D = document.createElement("div");
    D.className = "field checkbox", Ce.push(xs(D, {
      id: B,
      label: () => f(T),
      checked: _,
      disabled: d !== null,
      className: B,
      onChange: (V) => {
        me(f(T).toLowerCase(), { op: "update", id: o.id, [F]: V });
      }
    })), j.append(D);
  };
  k("properties.flipHorizontal", "flip-horizontal", "flipHorizontal", o.transform.flipHorizontal ?? !1), k("properties.flipVertical", "flip-vertical", "flipVertical", o.transform.flipVertical ?? !1), e.append(j), e = t("Appearance");
  const N = o.blendMode ?? "normal", L = (T) => {
    me("change blend mode", { op: "update", id: o.id, blendMode: T });
  };
  p(
    "properties.blendMode",
    "blend-mode",
    N,
    Wp.map((T) => ({ value: T, label: () => f(`blend.${T}`) })),
    L
  ), Ce.push(vv(e, {
    kind: "blend",
    current: N,
    disabled: d !== null,
    choose: L
  })), WE(S.advancedInspector, o, d !== null), KE(S.advancedInspector, o, d !== null), GE(S.advancedInspector, o);
  const O = document.createElement("div");
  O.className = "property-flags";
  const M = document.createElement("div");
  M.className = "field checkbox", Ce.push(xs(M, {
    id: "layer-visible",
    label: () => f("properties.visible"),
    checked: o.visible ?? !0,
    disabled: d !== null,
    onChange: (T) => {
      me("show/hide", { op: "setVisible", id: o.id, visible: T });
    }
  }));
  const $ = document.createElement("div");
  $.className = "field checkbox", Ce.push(xs($, {
    id: "layer-locked",
    label: () => f("properties.locked"),
    checked: o.locked ?? !1,
    disabled: Fr(o, !0) !== null,
    onChange: (T) => {
      me(T ? "lock layer" : "unlock layer", { op: "setLocked", id: o.id, locked: T });
    }
  })), O.append(M, $), e.append(O);
}
function Jc(e) {
  const t = ys.find((n) => n === e);
  return t ? f(`effects.${t}`) : e.replace(/([A-Z])/g, " $1").replace(/^./, (n) => n.toUpperCase());
}
function WE(e, t, n) {
  const o = t.effects ?? [], r = kr(e, "Effects"), s = (p) => {
    me("effects", { op: "update", id: t.id, effects: p });
  };
  for (const [p, h] of o.entries()) {
    const v = document.createElement("div");
    v.className = "effect-row", v.dataset.effect = h.type;
    const g = document.createElement("span");
    g.className = "effect-name", g.textContent = Jc(h.type), ys.some((j) => j === h.type) && (g.dataset.i18n = `effects.${h.type}`), v.append(g);
    const y = lx(h);
    y.length > 1 && v.classList.add("multi");
    const w = (j) => {
      const k = document.createElement("span");
      k.className = "effect-input-host";
      const N = `effect-${t.id}-${p}-${j.name}`;
      return Ce.push(Pt(k, {
        id: N,
        label: () => `${Jc(h.type)} ${j.name === "degrees" ? f("effects.degrees") : h.type === "invert" && j.name === "amount" ? f("effects.amount") : j.name}`,
        value: String(j.value),
        type: j.kind === "color" ? "text" : "number",
        step: j.kind === "number" ? j.name === "degrees" ? "1" : "0.05" : void 0,
        disabled: n,
        onMount: (L) => {
          L.dataset.field = j.name;
        },
        onCommit: (L) => {
          const O = j.kind === "color" ? L.trim() : Number(L);
          typeof O == "number" && !Number.isFinite(O) || O !== j.value && s(o.map((M, $) => $ === p ? { ...M, [j.name]: O } : M));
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
      const M = document.createElement("span");
      return M.style.display = "contents", Ce.push(ct(M, {
        id: `effect-action-${t.id}-${p}-${j}`,
        className: j,
        label: k,
        title: k,
        icon: N,
        disabled: L,
        onClick: O
      })), M;
    };
    v.append(
      C("small effect-up", f("effects.moveUp", { effect: h.type }), "ph-arrow-up", n || p === 0, () => x(p - 1)),
      C("small effect-down", f("effects.moveDown", { effect: h.type }), "ph-arrow-down", n || p === o.length - 1, () => x(p + 1)),
      C("small effect-remove", f("effects.remove"), "ph-trash", n, () => s(o.filter((j, k) => k !== p)))
    ), r.append(v);
  }
  const a = document.createElement("div");
  a.className = "effect-add-row";
  const c = (p) => s([...o, gx(p)]);
  let l = ys[0] ?? "brightness";
  const d = document.createElement("span");
  Ce.push(Pt(d, {
    id: `effect-chooser-${t.id}`,
    label: () => f("effects.choose"),
    value: l,
    className: "effect-chooser",
    disabled: n,
    options: ys.map((p) => ({ value: p, label: () => Jc(p) })),
    onCommit: (p) => {
      l = p;
    }
  }));
  const u = document.createElement("span");
  u.style.display = "contents", Ce.push(ct(u, {
    id: `effect-add-${t.id}`,
    className: "effect-add",
    icon: "ph-plus",
    label: () => f("effects.add"),
    disabled: n,
    onClick: () => {
      const p = S.advancedInspector.querySelector(".effect-chooser");
      p && (l = p.value), c(l);
    }
  })), a.append(d, u), r.append(a), Ce.push(vv(r, { kind: "effects", disabled: n, choose: c }));
}
function KE(e, t, n) {
  const o = kr(e, "Presets");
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
    d.style.display = "contents", Ce.push(ct(d, {
      id: `preset-apply-${++po}`,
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
    u.style.display = "contents", Ce.push(ct(u, {
      id: `preset-remove-${++po}`,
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
  s.style.display = "contents", Ce.push(ct(s, {
    id: `preset-save-${++po}`,
    label: () => f("presets.saveStyle"),
    onClick: () => {
      const a = xt();
      na("presets.saveTitle", "presets.name", "presets.saveButton", (c) => {
        me(`define ${c}`, {
          op: "definePreset",
          preset: { name: c, properties: Cx(t) }
        }, void 0, a);
      });
    }
  })), r.append(s), o.append(r);
}
function GE(e, t) {
  const n = kr(e, "Slots");
  for (const c of b.slots) {
    const l = document.createElement("div");
    l.className = "slot-row";
    const d = document.createElement("span");
    d.className = "effect-name", d.textContent = `${c.name}${c.required ? " *" : ""}`, d.title = c.description ?? `${c.kind ?? "text"} → ${c.layer}`, c.layer === t.id && d.classList.add("slot-on-this-layer"), l.append(d);
    const u = document.createElement("span");
    u.style.display = "contents", Ce.push(ct(u, {
      id: `slot-edit-${++po}`,
      label: () => f("common.edit"),
      className: "small slot-edit",
      title: () => f("slots.editHint", { name: c.name }),
      onMount(h) {
        h.dataset.slot = c.name, h.dataset.slotName = c.name;
      },
      onClick: () => YE(l, c)
    })), l.append(u);
    const p = document.createElement("span");
    p.style.display = "contents", Ce.push(ct(p, {
      id: `slot-remove-${++po}`,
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
  s.style.display = "contents", Ce.push(Pt(s, {
    id: `slot-kind-${++po}`,
    label: () => f("slots.kind"),
    value: r,
    className: "slot-kind-select",
    options: ["text", "image", "color"].map((c) => ({ value: c, label: c })),
    onCommit: (c) => {
      r = c;
    }
  }));
  const a = document.createElement("span");
  a.style.display = "contents", Ce.push(ct(a, {
    id: `slot-offer-${++po}`,
    label: () => f("slots.offer"),
    onClick: () => {
      const c = xt();
      na("slots.createTitle", "slots.name", "slots.createButton", (l) => {
        me(`offer ${l}`, {
          op: "defineSlot",
          slot: { name: l, layer: t.id, kind: r }
        }, void 0, c);
      });
    }
  })), o.append(s, a), n.append(o);
}
function YE(e, t) {
  e.replaceChildren();
  const n = document.createElement("span"), o = document.createElement("span"), r = document.createElement("span"), s = document.createElement("span"), a = document.createElement("span");
  for (const d of [n, o, r, s, a]) d.style.display = "contents";
  e.append(n, o, r, s, a);
  const c = ++po;
  Ce.push(Pt(n, {
    id: `slot-edit-name-${c}`,
    label: () => f("slots.name"),
    value: t.name,
    className: "slot-edit-name",
    onCommit: () => {
    }
  })), Ce.push(Pt(o, {
    id: `slot-edit-kind-${c}`,
    label: () => f("slots.kind"),
    value: t.kind ?? "text",
    className: "slot-edit-kind",
    options: ["text", "image", "color"].map((d) => ({ value: d, label: d })),
    onCommit: () => {
    }
  })), Ce.push(Pt(r, {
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
  Ce.push(ct(s, {
    id: `slot-edit-save-${c}`,
    label: () => f("common.save"),
    className: "small slot-edit-save",
    onClick: () => l(!0)
  })), Ce.push(ct(a, {
    id: `slot-edit-cancel-${c}`,
    label: () => f("common.cancel"),
    className: "small",
    onClick: () => l(!1)
  })), e.addEventListener("keydown", (d) => {
    d.key === "Enter" && (d.preventDefault(), l(!0)), d.key === "Escape" && (d.preventDefault(), d.stopPropagation(), l(!1));
  }), e.querySelector(".slot-edit-name")?.focus();
}
let _l = 0;
async function XE() {
  if (!b.project) return;
  const e = ++_l, t = await ux(b.project);
  e === _l && (fn = t, rr(), Tt(), Ov());
}
function xp(e, t, n) {
  const o = t - e.transform.x, r = n - e.transform.y;
  return o === 0 && r === 0 ? null : { op: "move", id: e.id, dx: o, dy: r };
}
function wp(e, t, n) {
  return t === e.transform.width && n === e.transform.height ? null : { op: "resize", id: e.id, width: t, height: n };
}
function JE(e) {
  if (!("id" in e) || e.op !== "update") return null;
  const t = e.id;
  if (typeof t != "string") return null;
  const n = Object.keys(e).filter((o) => o !== "op" && o !== "id" && o !== "expectedVersion").sort();
  return n.length > 0 ? `update:${t}:${n.join(",")}` : null;
}
const Cn = /* @__PURE__ */ new Set(), Bl = /* @__PURE__ */ new Set(), gs = /* @__PURE__ */ new WeakMap(), No = (e) => gs.get(e) ?? e;
function bi(e, t) {
  const n = new Map(Be(Ie(e)).map((o) => [o.layer.id, o]));
  return new Map(t.map((o) => {
    const r = n.get(o);
    if (!r) return [o, ""];
    const s = [];
    for (let a = n.get(r.parent ?? ""); a; a = n.get(a.parent ?? "")) {
      const { id: c, transform: l, visible: d, locked: u, protected: p, readOnly: h } = a.layer;
      s.push([c, l, d, u, p, h]);
    }
    return [o, JSON.stringify([r.layer, s])];
  }));
}
function uu(e, t) {
  if (!e || !t.length || !b.document || !wt(e)) return null;
  const n = No(b.document);
  return { target: e, ids: t, seen: bi(n, t), broken: !1, checked: n };
}
function fu(e, t) {
  if (e.broken) return !1;
  if (e.checked === t) return !0;
  const n = bi(t, e.ids);
  return e.ids.every((o) => n.get(o) && n.get(o) === e.seen.get(o)) ? (e.checked = t, !0) : !1;
}
function ob() {
  return [...[...Cn].map(({ basis: e }) => e), ...Bl, b.drag?.basis, St?.basis].filter((e) => e != null);
}
function pu(e, t) {
  if (e.id === t.id)
    for (const n of ob()) {
      if (n.broken || n.target.project !== b.project || n.target.document !== t.id) continue;
      const o = bi(e, n.ids), r = bi(t, n.ids);
      for (const s of n.ids) n.seen.get(s) === o.get(s) && n.seen.set(s, r.get(s));
      n.checked = null;
    }
}
let vr = null;
async function rb(e, t, n) {
  vr = e && { from: e, version: t.version, revision: t.revision ?? null };
  try {
    await n();
  } finally {
    vr = null;
  }
}
function ca(e) {
  return e.operations.some(({ op: t }) => t === "move" || t === "resize" || t === "rotate");
}
function sb(e) {
  if (Cn.delete(e), e.dropped = !0, !ca(e) || !e.basis) return;
  const t = new Map(b.document && wt(e.target) ? Be(Ie(b.document)).map(({ layer: r, parent: s }) => [r.id, s]) : []), n = (r, s) => {
    for (let a = r; a; a = t.get(a)) if (a === s) return !0;
    return !1;
  }, o = [...Cn];
  for (const r of ob()) {
    if (r.broken || r.target.project !== e.target.project || r.target.document !== e.target.document || !r.ids.some((a) => e.basis.ids.some((c) => n(a, c) || n(c, a)))) continue;
    r.broken = !0;
    const s = o.find((a) => a.basis === r);
    s && sb(s);
  }
}
function hu(e) {
  const t = [...Cn].filter((o) => o.target.project === b.project && o.target.document === e.id && ca(o));
  if (!t.length && !gs.has(e)) return !1;
  if (!gs.has(e)) {
    const o = structuredClone(e);
    Zp(o, Wn(e)), gs.set(e, o);
  }
  const n = new Map(Be(Ie(e)).map(({ layer: o }) => [o.id, o]));
  for (const { layer: o } of Be(Ie(gs.get(e)))) {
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
function ab(e, t, n = uu(e, ZE(t))) {
  const o = { target: e, operations: t, basis: n, dropped: !1, started: ++wv };
  return Cn.add(o), b.document && wt(e) && ca(o) && hu(b.document) && (ft(), Ri() && ju(Zt())), o;
}
function ZE(e) {
  return [...new Set(e.flatMap((t) => {
    const { id: n, ids: o } = t;
    return [n, ...Array.isArray(o) ? o : []].filter((r) => typeof r == "string");
  }))];
}
async function QE(e, t) {
  const n = Cn.has(e) && ca(e);
  if (sb(e), !(!b.document || !wt(e.target)) && (n && (Vt(), hu(b.document), Tt(), ft(), b.drag && (b.drag.previewActive = !1), hb()), ut(), !(Ho(t) && !(t instanceof _e && ["versionConflict", "saveUncertain"].includes(t.code)))))
    try {
      await Fs(e.target);
    } catch {
    }
}
async function Fs(e) {
  const t = await Ws(e.project, Xe(e));
  return wt(e) && Eo(t), No(t);
}
async function ib(e, t, n = () => !0) {
  if (e.dropped) return null;
  const { target: o, basis: r } = e;
  let s, a, c = r !== null;
  try {
    a = No(nr(o));
    const l = (d) => {
      if (r && !(fu(r, d) && n(d))) throw new _e("layersChanged", "edit not made", null);
    };
    l(a);
    for (let d = 2; ; d--)
      try {
        s = await t(a, (u) => {
          a = u, c = !0;
        });
        break;
      } catch (u) {
        if (!r || d === 0 || !(u instanceof _e && u.code === "versionConflict")) throw u;
        a = await Fs(o), l(a);
      }
  } catch (l) {
    throw await QE(e, l), l;
  }
  return Cn.delete(e), s.created?.length && (b.selection = s.created), (!Is || e.started > jv) && (Is = !1, be(f("status.editDone", { version: s.version }))), s.document ? wt(o) && (c && pu(a, s.document), Eo(s.document)) : await rb(c ? a : null, s, () => Ge()), s;
}
function jp(e, t, n) {
  return { project: e, document: t.id, layer: n.id, version: Te(t), text: n.text, runs: n.runs ?? [] };
}
async function eN(e) {
  const t = j1(e);
  if (!t) return { status: "applied" };
  let n = !1;
  const o = await Mt.outcome("apply runs", async () => {
    const r = e.capture;
    if (b.project !== r.project || b.document?.id !== r.document || b.selection.length !== 1 || b.selection[0] !== r.layer) throw new Error(f("runs.notSent"));
    const s = Be(Ie(b.document)).find((d) => d.layer.id === r.layer)?.layer;
    if (!s || Fr(s)) throw new Error(f("runs.notSent"));
    const a = No(b.document), c = await Kn(
      r.project,
      Xe(r),
      t,
      r.version,
      !1,
      Te(a) === r.version ? Wn(a) : null
    );
    n = !0;
    const l = c.document ?? await Ws(r.project, Xe(r));
    if (b.project !== r.project || b.document?.id !== r.document) throw new Error(f("runs.notSent"));
    Dr.delete(dc(r)), pu(a, l), Eo(l), be(f("status.editDone", { version: c.version }));
  });
  return o.status === "applied" ? { status: "applied" } : (qt("apply runs", o.error), { status: n ? "committed" : o.error instanceof _e ? "refused" : "unknown", error: n ? f("runs.committed") : o.error instanceof _e ? Jr(o.error) : `${f("runs.failed")} ${String(o.error)}` });
}
async function me(e, t, n, o = xt(), r = () => !1) {
  if (!o) return;
  const s = typeof t == "function", a = ab(o, s ? [] : [t]);
  await Mt.enqueue({
    label: e,
    coalesceKey: s ? null : JE(t),
    run: async () => {
      await ib(a, (c, l) => s ? tN(o, c, (d) => (l(d), Kn(o.project, Xe(o), t(d), Te(d), !1, Wn(d))), r) : Kn(o.project, Xe(o), t, Te(c), !1, a.basis ? Wn(c) : null));
    },
    onError: (c) => {
      n && n(c), qt(e, c);
    },
    onSuperseded: () => {
      Cn.delete(a);
    }
  });
}
async function tN(e, t, n, o) {
  let r = Wn(t) === null ? await Fs(e) : t;
  for (let s = 2; ; s--)
    try {
      return await n(r);
    } catch (a) {
      if (!(a instanceof _e && a.code === "versionConflict")) throw a;
      const c = await Fs(e);
      if (s === 0 || !o(r, c)) throw a;
      r = c;
    }
}
async function nN(e, t) {
  await Bt(e, t);
}
async function Bt(e, t, n = xt(), o, r) {
  if (!n || t.length === 0) return;
  const s = ab(n, t, o);
  await Mt.enqueue({
    label: e,
    coalesceKey: null,
    run: async () => {
      await ib(s, (a) => Ex(
        n.project,
        Xe(n),
        e,
        t,
        Te(a),
        s.basis ? Wn(a) : null
      ), r);
    },
    onError: (a) => qt(e, a)
  });
}
function cb(e) {
  const t = lc(e.map(({ layer: o, x: r, y: s, width: a, height: c }) => ({ x: r, y: s, width: a, height: c, rotation: o.transform.rotation ?? 0 }))), n = e.length === 1 ? e[0] : null;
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
function Zc(e, t, n, o) {
  if (e.button !== 0 || (e.preventDefault(), !b.document || S.canvas.getBoundingClientRect().width === 0) || b.drag && b.drag.pointerId !== e.pointerId || n === "resize" && !Ll()) return;
  Wo();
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
    basis: uu(xt(), t.map(({ layer: a }) => a.id)),
    generation: ++eu,
    shift: e.shiftKey,
    alt: e.altKey,
    epoch: 0,
    moved: !1,
    pointer: { x: e.clientX, y: e.clientY },
    start: { left: s.left, top: s.top, scale: vu() },
    free: e.ctrlKey || e.metaKey,
    marks: [],
    turn: 0,
    ...cb(t),
    preserveSelectionScale: n === "resize" && t.length === 1 && t[0]?.layer.type === "text"
  }, !oN(b.drag)) {
    hn !== null && Vt(), Vl(b.drag);
    const a = $t;
    !b.drag.previewActive && a && a.pending.then(() => {
      b.drag && $t === a && Vl(b.drag);
    });
  }
  try {
    r.setPointerCapture?.(e.pointerId);
  } catch {
    e.isTrusted && Ut();
  }
}
function oN(e) {
  return e.mode !== "move" || !b.document || As === null || hn !== Te(b.document) ? !1 : (e.adoptedDelta = As, e.previewActive = !0, mc(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0), !0);
}
function mu(e) {
  return !b.project || !b.document ? null : `${b.project}:${jn}:${[...e].sort().join(",")}`;
}
function lb() {
  const e = $t;
  if ($t = null, !!e) {
    e.baseUrl && !Oo.includes(e.baseUrl) && URL.revokeObjectURL(e.baseUrl), e.selectionUrl && !Oo.includes(e.selectionUrl) && URL.revokeObjectURL(e.selectionUrl);
    for (const t of e.items ?? []) Oo.includes(t.url) || URL.revokeObjectURL(t.url);
  }
}
async function gu(e) {
  const t = mu(e);
  if (!t || !b.project || !b.document) return;
  if ($t?.key === t) return $t.pending;
  lb();
  const n = b.project, o = Te(b.document), r = or(), s = {
    key: t,
    pending: Promise.resolve()
  };
  return $t = s, s.pending = Promise.all([
    ei(Vo(n, o, r, { exclude: e, encode: "fast" })),
    ei(Vo(n, o, r, { only: e, encode: "fast" }))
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
function Vl(e) {
  if (e.mode === "resize") {
    yi(e);
    return;
  }
  const t = $t;
  if (e.previewActive || t?.key !== mu(e.ids) || !t.baseUrl || !t.selectionUrl) return;
  const n = document.createElement("img");
  n.id = "drag-preview-base", n.className = "drag-preview-image", n.alt = "", n.src = t.baseUrl;
  const o = document.createElement("img");
  o.id = "drag-preview-selection", o.className = "drag-preview-image drag-preview-selection", o.alt = "", o.src = t.selectionUrl, S.overlay.before(n, o), S.canvasImage.classList.add("drag-preview-hidden"), Oo = [t.baseUrl, t.selectionUrl], e.previewActive = !0, mc(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
}
function Vt() {
  document.getElementById("drag-preview-base")?.remove(), document.getElementById("drag-preview-selection")?.remove(), document.querySelectorAll("[data-resize-preview-item]").forEach((e) => e.remove()), S.canvasImage.classList.remove("drag-preview-hidden");
  for (const e of Oo) URL.revokeObjectURL(e);
  Oo = [], hn = null, As = null, lb();
}
function _s(e) {
  return e.handle?.length === 2 && e.origins.length === 1 && e.origins[0]?.layer.type === "image" ? !e.shift : e.shift;
}
function pc(e) {
  return !e.cancelled && e.generation === eu && wt(e) && b.document !== null && e.basis !== null && fu(e.basis, No(b.document));
}
function Bs(e) {
  e.capture.hasPointerCapture?.(e.pointerId) && e.capture.releasePointerCapture(e.pointerId);
}
function Wo() {
  const e = b.drag?.mode === "resize" ? b.drag : St;
  e && (e.cancelled = !0, eu += 1, b.drag === e && (b.drag = null), St = null, Bs(e), Vt(), delete S.canvas.dataset.resizePreview, ft());
}
function Ut() {
  const e = b.drag;
  if (!e || e.mode === "resize") return Wo();
  e.cancelled = !0, b.drag = null, Bs(e), e.adoptedDelta ? mc(e, 0, 0) : Vt(), ft();
}
function db(e, t, n) {
  const o = Mk(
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
function ub(e, t) {
  return e.origins.map((n) => ({ origin: n, next: e.origins.length === 1 ? t : Ig(
    { x: n.absoluteX, y: n.absoluteY, width: n.width, height: n.height },
    e.bounds,
    t,
    !0
  ) }));
}
function rN(e, t) {
  const n = e.origins[0];
  if (e.origins.length !== 1 || n?.layer.type !== "text" || _s(e) || e.handle !== "e" && e.handle !== "w" || t.width === e.bounds.width || e.measurement?.width === t.width && e.measurement.epoch === e.epoch) return;
  const o = { width: t.width, epoch: e.epoch, pending: Promise.resolve(), height: void 0 };
  e.measurement = o, o.pending = rh(e.project, n.id, t.width).then((r) => {
    if (!pc(e) || e.measurement !== o || e.epoch !== o.epoch || _s(e)) return;
    const s = Math.max(1, Math.ceil(r.height));
    Number.isFinite(s) && (o.height = s, b.drag === e && hc(e));
  }).catch(() => {
  });
}
function vs(e) {
  (e.previewActive || hn !== null || document.querySelector(".drag-preview-image")) && Vt(), e.previewActive = !1, S.canvas.dataset.resizePreview = "handles-only";
}
function yi(e) {
  if (!b.document || e.cancelled || !pc(e)) return;
  const t = e.next, n = Tk(b.document, e.ids), o = t ? ub(e, t) : [], r = o.some(({ origin: u, next: p }) => [
    { x: u.absoluteX, y: u.absoluteY, width: u.width, height: u.height },
    p
  ].some((h) => {
    const v = Wd({ ...h, rotation: u.rotation });
    return v.x < 0 || v.y < 0 || v.x + v.width > b.document.canvas.width || v.y + v.height > b.document.canvas.height;
  })), s = S.canvasImage.getBoundingClientRect(), a = s.width === b.document.canvas.width && s.height === b.document.canvas.height, c = [...Cn].some((u) => wt(u.target) && ca(u));
  if (!t || !n || r || !a || c) {
    vs(e);
    return;
  }
  const l = $t;
  if (!l || l.key !== mu(e.ids) || !l.baseUrl) {
    vs(e), gu(e.ids).then(() => {
      b.drag === e && yi(e);
    });
    return;
  }
  if (!l.items) {
    vs(e), l.itemsPending ??= (async () => {
      const u = [];
      try {
        for (const p of n) u.push({ id: p.id, url: await ei(Vo(e.project, e.version, or(), { only: [p.id], encode: "fast" })) });
        if ($t !== l) {
          for (const p of u) URL.revokeObjectURL(p.url);
          return;
        }
        l.items = u, b.drag === e && yi(e);
      } catch {
        for (const p of u) URL.revokeObjectURL(p.url);
      }
    })();
    return;
  }
  const d = l.items.map((u) => {
    const p = o.find(({ origin: h }) => h.id === u.id);
    return Rk(
      p.origin.layer,
      { x: p.origin.absoluteX, y: p.origin.absoluteY, width: p.origin.width, height: p.origin.height },
      p.next
    );
  });
  if (d.some((u) => !u)) {
    vs(e);
    return;
  }
  if (!e.previewActive) {
    const u = document.createElement("img");
    u.id = "drag-preview-base", u.className = "drag-preview-image", u.alt = "", u.src = l.baseUrl, u.style.objectFit = "contain", S.overlay.before(u);
    for (const p of l.items) {
      const h = document.createElement("img");
      h.className = "drag-preview-image drag-preview-selection", h.dataset.resizePreviewItem = p.id, h.alt = "", h.src = p.url, h.style.objectFit = "contain", S.overlay.before(h);
    }
    S.canvasImage.classList.add("drag-preview-hidden"), Oo = [l.baseUrl, ...l.items.map((p) => p.url)], e.previewActive = !0;
  }
  for (let u = 0; u < l.items.length; u += 1) {
    const p = document.querySelector(`[data-resize-preview-item="${CSS.escape(l.items[u].id)}"]`), h = d[u];
    p.style.transformOrigin = "0 0", p.style.transform = `matrix(${h[0]},${h[1]},${h[2]},${h[3]},${h[4] * s.width / b.document.canvas.width},${h[5] * s.height / b.document.canvas.height})`;
  }
  S.canvas.dataset.resizePreview = "items";
}
function hc(e) {
  if (!pc(e)) {
    bu(e);
    return;
  }
  const t = db(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
  if (e.invalid = t === null, e.next = t ?? void 0, !t) {
    vs(e);
    return;
  }
  rN(e, t);
  const n = S.overlay.querySelector(".handle-box");
  n && b.document && (n.style.left = `${t.x / b.document.canvas.width * 100}%`, n.style.top = `${t.y / b.document.canvas.height * 100}%`, n.style.width = `${t.width / b.document.canvas.width * 100}%`, n.style.height = `${t.height / b.document.canvas.height * 100}%`), yi(e);
}
function mc(e, t, n) {
  if (e.mode === "resize") {
    hc(e);
    return;
  }
  if (!b.document || !e.previewActive) return;
  const o = document.getElementById("drag-preview-selection");
  if (!o) return;
  const r = b.document.canvas;
  o.style.transformOrigin = "0 0", e.mode === "move" ? o.style.transform = `translate(${((e.adoptedDelta?.x ?? 0) + t) / r.width * 100}%, ${((e.adoptedDelta?.y ?? 0) + n) / r.height * 100}%)` : (o.style.transformOrigin = `${(e.bounds.x + e.bounds.width / 2) / r.width * 100}% ${(e.bounds.y + e.bounds.height / 2) / r.height * 100}%`, o.style.transform = `rotate(${e.turn}deg)`);
}
function vu() {
  const e = S.canvas.getBoundingClientRect();
  return b.document && e.width !== 0 ? b.document.canvas.width / e.width : 1;
}
function fb(e) {
  const t = b.drag;
  if (!t) return !1;
  const n = e.type === "keydown";
  if (e.key === "Escape")
    return n && (e.preventDefault(), Ut()), !0;
  if (e.key === "Control" || e.key === "Meta") {
    const o = n || e.ctrlKey || e.metaKey;
    return o !== t.free && (t.free = o, Vr(t)), !0;
  }
  return e.key !== "Shift" && e.key !== "Alt" ? !1 : (pb(t, e.key === "Shift" ? n : e.shiftKey, e.key === "Alt" ? n : e.altKey), Vr(t), !0);
}
function pb(e, t, n) {
  e.shift === t && e.alt === n || (e.shift = t, e.alt = n, e.epoch += 1, e.measurement = void 0);
}
function sN() {
  const e = Ko(), t = es(), n = S.canvas.getBoundingClientRect(), o = vu(), r = Math.floor((e.left + t.left - n.left) * o), s = Math.floor((e.top + t.top - n.top) * o);
  return {
    x: r,
    y: s,
    width: Math.ceil((e.left + e.width - t.right - n.left) * o) - r,
    height: Math.ceil((e.top + e.height - t.bottom - n.top) * o) - s
  };
}
function Sp(e) {
  const { snap: t, guides: n, margins: o } = Xo();
  if (!b.document || e.free || !t || e.mode === "resize" && e.origins.some(({ rotation: c }) => c % 360 !== 0)) return null;
  const r = ru(b.document), s = sN(), a = `${jn}:${n}:${o}:${Object.values(s).join()}:${r === b.document.canvas ? "" : JSON.stringify(r.guides)}`;
  return e.snap?.key !== a && (e.snap = { key: a, lines: rv({ canvas: r, layers: Ie(b.document), moving: new Set(e.ids), guides: n, margins: o, view: s }) }), e.snap.lines;
}
function kp({ marks: e, ids: t }) {
  return (n) => {
    if (!e.length) return !0;
    const o = rv({ canvas: n.canvas, layers: Ie(n), moving: new Set(t), guides: !0, margins: !0 });
    return e.every((r) => GC(o, r));
  };
}
function aN(e) {
  if (!b.document || !wt(e)) return !1;
  const t = Be(Ie(b.document)), n = e.ids.flatMap((o) => {
    const r = t.find(({ layer: u }) => u.id === o), s = r ? du(t, r.parent) : null;
    if (!r || !s || !dt(r.layer)) return [];
    const { x: a, y: c, width: l, height: d } = r.layer.transform;
    return [{ layer: r.layer, x: a + s.x, y: c + s.y, width: l, height: d }];
  });
  return n.length !== e.ids.length ? !1 : (Object.assign(e, cb(n)), !0);
}
function bu(e) {
  const t = e.cancelled || e.basis?.broken || !wt(e);
  b.drag ? Ut() : Wo(), !t && (Sv(), be(f("status.layersChanged"), "error"));
}
function hb() {
  const e = b.drag ?? St;
  if (!(!e || !b.document)) {
    if (!e.basis || !fu(e.basis, No(b.document)) || !aN(e)) {
      bu(e);
      return;
    }
    if (e.version = Te(b.document), e.snap = void 0, b.drag !== e) return hc(e);
    !e.previewActive && e.mode !== "resize" && gu(e.ids).then(() => {
      b.drag === e && Vl(e);
    }), e.moved && Vr(e);
  }
}
let ls = { key: "", nodes: [] };
function mb(e) {
  if (!b.document) return;
  const { canvas: t } = b.document, n = e.map(({ axis: o, at: r }) => `${o}${r}`).join();
  if (!(n === ls.key && ls.nodes.every((o) => o.isConnected))) {
    for (const o of ls.nodes) o.remove();
    ls = { key: n, nodes: e.map(({ axis: o, at: r }) => {
      const s = document.createElement("div");
      return s.className = `smart-guide ${o}`, s.dataset.position = String(r), s.dataset.paper = bx(t.background) ? "dark" : "light", s.style[o === "vertical" ? "left" : "top"] = ah(t, { axis: o, position: r }), s;
    }) }, S.overlay.append(...ls.nodes);
  }
}
function Vr(e, t) {
  if (!b.document || (t && (e.pointer = { x: t.clientX, y: t.clientY }, e.free = t.ctrlKey || t.metaKey, e.mode === "resize" && pb(e, t.shiftKey, t.altKey)), !e.moved && Math.hypot(e.pointer.x - e.startX, e.pointer.y - e.startY) <= KC)) return;
  const n = S.canvas.getBoundingClientRect();
  if (n.width === 0) return;
  e.moved = !0;
  const o = vu(), { start: r } = e, s = (d, u, p, h) => o === r.scale ? (d - u - (p - h)) * o : (d - p) * o - (u - h) * r.scale;
  let a = s(e.pointer.x, e.startX, n.left, r.left), c = s(e.pointer.y, e.startY, n.top, r.top);
  if (e.marks = [], e.mode === "move")
    ({ dx: a, dy: c, marks: e.marks } = YC(e.box, a, c, Sp(e), qf * o));
  else if (e.mode === "resize") {
    const d = Sp(e);
    d && ({ dx: a, dy: c, marks: e.marks } = XC(e.box, e.handle ?? "se", a, c, { ratio: _s(e), centre: e.alt }, d, qf * o));
  } else {
    const d = { x: e.bounds.x + e.bounds.width / 2, y: e.bounds.y + e.bounds.height / 2 }, u = { x: (e.startX - r.left) * r.scale - d.x, y: (e.startY - r.top) * r.scale - d.y };
    e.turn = (Math.atan2(u.y + c, u.x + a) - Math.atan2(u.y, u.x)) * 180 / Math.PI;
  }
  if (e.lastDelta = { x: a, y: c }, mc(e, a, c), e.mode === "resize") {
    if (b.drag !== e) return;
    e.marks = e.next ? JC(e.next, e.marks) : [];
  }
  mb(e.marks);
  const l = S.overlay.querySelector(".handle-box");
  l && (e.mode === "move" ? (l.style.left = `${(e.bounds.x + a) / b.document.canvas.width * 100}%`, l.style.top = `${(e.bounds.y + c) / b.document.canvas.height * 100}%`) : e.mode === "rotate" && (l.style.transform = `rotate(${(e.origins.length === 1 ? e.origins[0].rotation : 0) + e.turn}deg)`));
}
function gb(e) {
  if (!b.document || e.length < 2) return [...e];
  const t = new Map(Be(Ie(b.document)).map(({ layer: n, parent: o }) => [n.id, o]));
  return e.filter((n) => {
    for (let o = t.get(n); o; o = t.get(o)) if (e.includes(o)) return !1;
    return !0;
  });
}
window.addEventListener("pointermove", (e) => {
  b.drag && e.pointerId === b.drag.pointerId && Vr(b.drag, e);
});
window.addEventListener("pointerup", async (e) => {
  const t = b.drag;
  if (!t || e.pointerId !== t.pointerId || (Vr(t, e), b.drag !== t)) return;
  if (mb([]), t.mode === "resize") {
    if (t.lastDelta ??= { x: 0, y: 0 }, hc(t), b.drag = null, St = t, Bs(t), await t.measurement?.pending, St !== t) return;
    if (!pc(t)) {
      bu(t);
      return;
    }
    if (t.invalid) {
      Wo();
      return;
    }
    const s = db(t, t.lastDelta.x, t.lastDelta.y);
    if (!s) {
      Wo();
      return;
    }
    if (s.x === t.bounds.x && s.y === t.bounds.y && s.width === t.bounds.width && s.height === t.bounds.height) {
      St = null, Vt(), ft();
      return;
    }
    const a = [];
    for (const { origin: c, next: l } of ub(t, s)) {
      const d = l.x - c.absoluteX, u = l.y - c.absoluteY;
      (d !== 0 || u !== 0) && a.push({ op: "move", id: c.id, dx: d, dy: u }), (l.width !== c.width || l.height !== c.height) && a.push({ op: "resize", id: c.id, width: l.width, height: l.height });
    }
    if (St = null, !a.length) {
      Vt(), ft();
      return;
    }
    hn = t.previewActive ? t.version + 1 : null, As = null, await Bt("resize selection", a, t, t.basis, kp(t)), delete S.canvas.dataset.resizePreview;
    return;
  }
  b.drag = null, Bs(t);
  const { x: n, y: o } = t.lastDelta ?? { x: 0, y: 0 }, r = t.mode === "move" ? n === 0 && o === 0 ? [] : gb(t.ids).map((s) => ({ op: "move", id: s, dx: n, dy: o })) : t.turn ? t.origins.map((s) => ({ op: "rotate", id: s.id, degrees: Math.round((s.rotation + t.turn) * 10) / 10 })) : [];
  if (!r.length) {
    hn === null && Vt();
    return;
  }
  hn = Te(b.document) + 1, As = t.mode === "move" ? { x: (t.adoptedDelta?.x ?? 0) + n, y: (t.adoptedDelta?.y ?? 0) + o } : null, Bt(t.mode === "move" ? "move selection" : "rotate selection", r, t, t.basis, kp(t));
});
window.addEventListener("pointercancel", (e) => {
  b.drag?.pointerId === e.pointerId && Ut();
});
window.addEventListener("lostpointercapture", (e) => {
  b.drag?.pointerId === e.pointerId && Ut();
}, !0);
window.addEventListener("blur", Ut);
function la() {
  if (!b.document) return [];
  const e = Be(Ie(b.document));
  return e.flatMap(({ layer: t, parent: n }) => {
    if (!b.selection.includes(t.id)) return [];
    const o = lu(e, n);
    return o ? [{
      layer: t,
      x: t.transform.x + o.x,
      y: t.transform.y + o.y,
      width: t.transform.width,
      height: t.transform.height
    }] : [];
  });
}
function iN(e = la()) {
  if (e.length === 0) return null;
  if (e.length === 1) {
    const t = e[0];
    return { x: t.x, y: t.y, width: t.width, height: t.height };
  }
  return lc(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function vb(e = la()) {
  return e.length === 0 ? null : lc(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function yu(e) {
  const t = e.getBoundingClientRect();
  return { left: t.left, top: t.top, width: t.width, height: t.height };
}
function Ko() {
  const e = S.stageViewport.getBoundingClientRect();
  return {
    left: e.left + S.stageViewport.clientLeft,
    top: e.top + S.stageViewport.clientTop,
    width: S.stageViewport.clientWidth,
    height: S.stageViewport.clientHeight
  };
}
function cN() {
  const e = Ko();
  return { x: e.left + e.width / 2, y: e.top + e.height / 2 };
}
function bb() {
  if (!b.document) return;
  tu.reposition(), S.stageViewport.classList.add("has-canvas"), S.stageViewport.classList.toggle("at-fit", b.zoom === null), S.stage.classList.add("has-canvas");
  const e = es(), t = Kd(b.document.canvas, b.zoom ?? aa(e)), n = Ko();
  zl = { width: n.width, height: n.height };
  const o = Fg(n, e, Yv, window.devicePixelRatio || 1), r = Fv(o, zv(t));
  au = { insets: e, margins: r, pasteboard: o }, mi = t.scale, zo = t, Uo = { x: e.left + r.left, y: e.top + r.top }, S.canvas.style.width = `${t.width}px`, S.canvas.style.height = `${t.height}px`, S.canvas.style.margin = `${r.top}px ${r.right}px ${r.bottom}px ${r.left}px`, S.canvas.style.setProperty("--canvas-scale", String(t.scale)), S.stage.style.width = `${e.left + r.left + t.width + r.right + e.right}px`, S.stage.style.height = `${e.top + r.top + t.height + r.bottom + e.bottom}px`, _v(t);
}
function lN() {
  S.stageViewport.classList.remove("has-canvas", "at-fit"), S.stage.classList.remove("has-canvas"), S.stage.style.width = "", S.stage.style.height = "", S.canvas.style.margin = "";
}
let Qc = null;
function dN() {
  const e = window.devicePixelRatio || 1;
  if (Qc?.density !== e) {
    const t = document.createElement("div");
    t.className = "stage-scroll-probe", t.style.cssText = "position:absolute;top:0;left:0;width:100px;height:100px;overflow:scroll;visibility:hidden;contain:strict", document.body.append(t), Qc = { density: e, x: t.offsetWidth - t.clientWidth, y: t.offsetHeight - t.clientHeight }, t.remove();
  }
  return Qc;
}
function uN() {
  if (!b.document) return { x: 0, y: 0 };
  const e = es(), t = Kd(b.document.canvas, b.zoom ?? aa(e));
  return {
    x: e.left + (S.stageViewport.clientWidth - e.left - e.right - t.width) / 2,
    y: e.top + (S.stageViewport.clientHeight - e.top - e.bottom - t.height) / 2
  };
}
function xu(e) {
  const t = window.devicePixelRatio || 1, n = (o) => Math.round(o * t) / t;
  S.stageViewport.scrollLeft = n(Uo.x - e.x), S.stageViewport.scrollTop = n(Uo.y - e.y), $n = { left: S.stageViewport.scrollLeft, top: S.stageViewport.scrollTop }, Qr(!0);
}
function da() {
  if (!b.document || !$n) return !1;
  const e = S.stageViewport.scrollLeft, t = S.stageViewport.scrollTop;
  return Math.abs(e - $n.left) < 0.75 && Math.abs(t - $n.top) < 0.75 ? !1 : ($n = { left: e, top: t }, b.pan = { x: Uo.x - e, y: Uo.y - t }, !0);
}
function wu(e) {
  const t = e === null ? f("canvas.zoomFit") : `${ge(Math.round(e * 100))}%`;
  S.zoomValue.textContent !== t && (S.zoomValue.textContent = t);
}
function Hr() {
  b.document && (En(), da(), bb(), xu(b.pan ?? uN()), wu(b.zoom), S.zoomValue.title = b.zoom === null ? f("canvas.zoomFitPercent", { percent: ge(Math.round(aa() * 100)) }) : f("canvas.zoomResetFit"), Qr());
}
function gc() {
  !b.document || S.canvas.hidden || (b.zoom === null && (b.pan = null), Hr(), Jn());
}
function yb() {
  Hn !== 0 && window.cancelAnimationFrame(Hn), Hn = 0, yt = null, S.canvas.style.transform = "", S.canvas.classList.remove("camera-moving"), window.clearTimeout(go), go = 0, sa.clearWaiting(), Ln.clearWaiting(), Fl = null, $n = null, au = null, zo = null, Ct.layout(null), un();
}
function Jn() {
  window.clearTimeout(go), go = window.setTimeout(() => {
    go = 0, En(), _E(), Qr(), un();
  }, $E), un();
}
function vc() {
  if (!b.document || S.canvas.hidden) return null;
  const e = yt;
  if (e) {
    if (e.stale) {
      const o = S.canvas.getBoundingClientRect();
      e.left = o.left - e.painted.x, e.top = o.top - e.painted.y, e.view = Ko(), e.stale = !1;
    }
    return e;
  }
  const t = yu(S.canvas);
  if (t.width <= 0 || t.height <= 0) return null;
  const n = ia();
  return yt = {
    left: t.left,
    top: t.top,
    width: t.width,
    height: t.height,
    view: Ko(),
    from: n,
    zoom: n,
    x: 0,
    y: 0,
    painted: { x: 0, y: 0 },
    zoomed: !1,
    stale: !1
  }, S.canvas.classList.add("camera-moving"), yt;
}
function xb(e) {
  const t = au;
  if (!t || !b.document) return;
  const n = e.zoomed ? Kd(b.document.canvas, e.zoom) : { width: e.width, height: e.height };
  let o = e.view, r = t.margins;
  if (e.zoomed && b.zoom === null) {
    const c = dN();
    o = { ...o, width: Math.max(1, o.width - c.x), height: Math.max(1, o.height - c.y) }, r = Fg(o, t.insets, Yv, window.devicePixelRatio || 1);
  } else e.zoomed && (r = t.pasteboard);
  e.zoomed && "scale" in n && (r = Fv(r, zv(n)));
  const s = Bk(o, n, t.insets, r), a = (c, l) => Math.min(l.max, Math.max(l.min, c));
  e.x = a(e.left + e.x, s.left) - e.left, e.y = a(e.top + e.y, s.top) - e.top;
}
function wb() {
  Hn === 0 && (Hn = window.requestAnimationFrame(() => {
    Hn = 0, fN();
  }));
}
function fN() {
  const e = yt;
  e && (S.canvas.style.transform = `translate3d(${e.x}px, ${e.y}px, 0) scale(${e.zoom / e.from})`, e.painted = { x: e.x, y: e.y }, e.zoomed && wu(e.zoom), Qr(!0));
}
function pN(e, t, n) {
  const o = vc();
  o && (jb(o, o.zoom * e, t, n), wb(), Jn());
}
function jb(e, t, n, o) {
  const r = ci(t), s = r / e.zoom;
  s !== 1 && (e.x = n - e.left - (n - e.left - e.x) * s, e.y = o - e.top - (o - e.top - e.y) * s, e.zoom = r, e.zoomed = !0), xb(e);
}
function hN(e, t) {
  const n = vc();
  if (!n) {
    S.stageViewport.scrollLeft -= e, S.stageViewport.scrollTop -= t;
    return;
  }
  (e !== 0 || t !== 0) && NE(), n.x += e, n.y += t, xb(n), wb(), Jn();
}
function En() {
  const e = yt;
  e && (e.stale && vc(), yt = null, Hn !== 0 && window.cancelAnimationFrame(Hn), Hn = 0, S.canvas.style.transform = "", S.canvas.classList.remove("camera-moving"), b.document && (e.zoomed && (b.zoom = e.zoom), b.pan = {
    x: e.left + e.x - e.view.left,
    y: e.top + e.y - e.view.top
  }, bb(), xu(b.pan), wu(b.zoom), S.zoomValue.title = b.zoom === null ? f("canvas.zoomFitPercent", { percent: ge(Math.round(aa() * 100)) }) : f("canvas.zoomResetFit"), un()));
}
function ts(e, t = cN()) {
  if (!b.document) return;
  if (En(), e === null) {
    b.zoom = null, b.pan = null, Hr(), Jn();
    return;
  }
  const n = vc();
  n ? (jb(n, e, t.x, t.y), n.zoomed = !0, n.zoom = ci(n.zoom), En()) : (b.zoom = ci(e), Hr()), Jn();
}
function qr(e) {
  const t = xt();
  if (!b.document || !t || !dt(e)) return;
  S.overlay.querySelector(".inline-text-editor")?.remove();
  const n = Be(Ie(b.document)), o = n.find(({ layer: l }) => l.id === e.id), r = lu(n, o?.parent ?? null);
  if (!r) return;
  const s = document.createElement("textarea");
  s.className = "inline-text-editor", s.value = e.text, s.setAttribute("aria-label", f("canvas.editText")), s.dataset.i18nAttr = "aria-label:canvas.editText", s.style.left = `${(e.transform.x + r.x) / b.document.canvas.width * 100}%`, s.style.top = `${(e.transform.y + r.y) / b.document.canvas.height * 100}%`, s.style.width = `${e.transform.width / b.document.canvas.width * 100}%`, s.style.height = `${e.transform.height / b.document.canvas.height * 100}%`, s.style.transformOrigin = "center", s.style.transform = `rotate(${e.transform.rotation ?? 0}deg)`, s.style.fontFamily = e.fontFamily, s.style.fontSize = `max(12px, calc(${e.fontSize}px * var(--canvas-scale, 1)))`, s.style.lineHeight = String(e.lineHeight ?? 1.2), s.style.textAlign = e.align ?? "left", s.style.color = mE(e.color) ?? "#000000", S.overlay.append(s), b.editingText = { id: e.id, original: e.text }, s.focus(), s.select();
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
function ju(e) {
  ud(() => mN(e));
}
function mN(e) {
  for (const r of el) r();
  el = [];
  const t = la(), n = iN(t);
  if (!n || e.length === 0) return;
  const o = [
    ["X", n.x, "x"],
    ["Y", n.y, "y"],
    ["W", n.width, "width"],
    ["H", n.height, "height"],
    ["°", e.length === 1 ? e[0]?.transform.rotation ?? 0 : 0, "rotation"]
  ];
  for (const [r, s, a] of o) {
    const c = Pt(S.positionFields, {
      id: `position-${a}`,
      label: r,
      type: "number",
      scrub: a === "width" || a === "height" ? { min: 1 } : {},
      value: String(Math.round(s * 10) / 10),
      className: "position-field-input",
      disabled: e.some((l) => !dt(l)) || a === "rotation" && e.length > 1,
      onCommit: async (l) => {
        const d = Number(l);
        if (Number.isFinite(d))
          if (a === "x" || a === "y") {
            const u = a === "x" ? d - n.x : 0, p = a === "y" ? d - n.y : 0;
            Bt("position selection", e.map((h) => ({ op: "move", id: h.id, dx: u, dy: p })));
          } else if (a === "rotation" && e[0])
            me("rotate layer", { op: "rotate", id: e[0].id, degrees: d });
          else {
            if (a === "width" && e.length === 1 && e[0]?.type === "text" && b.project) {
              const h = xt(), v = uu(h, [e[0].id]);
              v && Bl.add(v);
              try {
                const g = await rh(b.project, e[0].id, d);
                Bt("resize text box", [{
                  op: "resize",
                  id: e[0].id,
                  width: Math.max(1, d),
                  height: Math.max(1, Math.ceil(g.height))
                }], h, v);
                return;
              } catch {
              } finally {
                v && Bl.delete(v);
              }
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
              } : Ig(h, n, u), g = v.x - h.x, y = v.y - h.y;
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
    el.push(c);
  }
}
let el = [];
function Zn(e) {
  const t = e ?? !Ri();
  if (Nx(t), !t) return;
  ju(Zt());
  const o = S.inspector.querySelector(".position-button")?.getBoundingClientRect(), r = S.inspector.getBoundingClientRect().left + 8, s = S.structure.getBoundingClientRect().left, a = (o?.right ?? r + 320) - 320;
  S.positionPopover.style.left = `${Math.max(r, Math.min(s - 332, a))}px`, S.positionPopover.style.top = `${Math.min(window.innerHeight - 520, (o?.bottom ?? 100) + 8)}px`, S.positionPopover.querySelector("[data-canvas-anchor]")?.focus();
}
const Sb = "assemblash-layer-clipboard-v1";
function xi() {
  if (!b.project || !b.document || b.selection.length === 0) return !1;
  const e = Be(Ie(b.document)), t = new Set(b.selection), n = e.filter(({ layer: o, parent: r }) => t.has(o.id) && (!r || !t.has(r))).map(({ layer: o }) => structuredClone(o));
  return sessionStorage.setItem(Sb, JSON.stringify({ project: b.project, layers: n })), be(Ke("editor.copiedLayers", n.length)), n.length > 0;
}
function kb() {
  if (!b.project) return null;
  try {
    const e = JSON.parse(sessionStorage.getItem(Sb) ?? "null");
    return e?.project === b.project && Array.isArray(e.layers) ? e.layers : null;
  } catch {
    return null;
  }
}
function Cb() {
  const e = kb();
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
function Vs(e = "delete selection") {
  const t = Zt();
  t.length === 0 || t.some((n) => !dt(n)) || Bt(e, t.map((n) => ({ op: "delete", id: n.id })));
}
function Ra(e) {
  if (!b.document || b.selection.length !== 1) return;
  const t = b.selection[0], n = Be(Ie(b.document)), o = n.find(({ layer: d }) => d.id === t);
  if (!o || !dt(o.layer)) return;
  const r = o.parent ? n.find(({ layer: d }) => d.id === o.parent)?.layer : null, s = r?.type === "group" ? r.children ?? [] : Ie(b.document), a = s.findIndex((d) => d.id === t);
  let c = a;
  if (e === "front" && (c = s.length - 1), e === "forward" && (c = Math.min(s.length - 1, a + 1)), e === "backward" && (c = Math.max(0, a - 1)), e === "back" && (c = 0), c === a) return;
  const l = o.parent ? { at: "in", parent: o.parent, index: c } : { at: "root", index: c };
  me(`send ${e}`, { op: "reorder", id: t, to: l });
}
function Hs(e, t) {
  Dt.open(Su(Zt()), e, t);
}
function Su(e) {
  const t = e.length > 0 && e.every(dt), n = e.length === 1 ? e[0] : null, o = [], r = (c, l, d, u = !1) => {
    o.push({ kind: "item", key: c, icon: l, disabled: u, run: d });
  }, s = () => {
    o.push({ kind: "separator" });
  };
  n?.type === "text" && (r("context.editText", "ph-pencil-simple", () => qr(n), !t), s()), r("context.cut", "ph-scissors", () => {
    xi() && Vs("cut layers");
  }, !t), r("context.copy", "ph-copy", () => {
    xi();
  }, e.length === 0), r("context.paste", "ph-clipboard-text", Cb, !kb()), r("context.duplicate", "ph-copy-simple", () => {
    Bt("duplicate", e.map((c) => ({ op: "duplicate", id: c.id })));
  }, !t), r("context.delete", "ph-trash", () => Vs(), !t), s(), r("context.bringFront", "ph-arrow-line-up", () => Ra("front"), !n || !t), r("context.bringForward", "ph-arrow-up", () => Ra("forward"), !n || !t), r("context.sendBackward", "ph-arrow-down", () => Ra("backward"), !n || !t), r("context.sendBack", "ph-arrow-line-down", () => Ra("back"), !n || !t), s(), r("context.group", "ph-stack", () => {
    me("group", { op: "group", ids: e.map((c) => c.id) });
  }, e.length < 2 || !t), r("context.ungroup", "ph-stack-minus", () => {
    n && me("ungroup", { op: "ungroup", id: n.id });
  }, n?.type !== "group" || !t);
  const a = e.length > 0 && e.every((c) => c.locked);
  return r(a ? "context.unlock" : "context.lock", a ? "ph-lock-open" : "ph-lock", () => {
    const c = e.filter((l) => !!l.locked === a).map((l) => ({ op: "setLocked", id: l.id, locked: !a }));
    n && c[0] ? me(a ? "unlock layer" : "lock layer", c[0]) : c.length && Bt(a ? "unlock layers" : "lock layers", c);
  }, !e.length || e.some((c) => Fr(c, !0) !== null)), r(n?.visible === !1 ? "context.show" : "context.hide", n?.visible === !1 ? "ph-eye" : "ph-eye-slash", () => {
    n && me(n.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: n.id, visible: n.visible === !1 });
  }, !n || !t), r("context.rename", "ph-pencil-simple", () => {
    if (!n) return;
    Po("layers");
    const c = S.layers.querySelector(`[data-id="${CSS.escape(n.id)}"]`);
    c && (c.focus(), c.dispatchEvent(new KeyboardEvent("keydown", { key: "F2", bubbles: !0 })));
  }, !n || !t), s(), r("context.alignLeft", "ph-align-left-simple", () => fr("left"), !t), r("context.alignHorizontalCenters", "ph-align-center-horizontal", () => fr("centerHorizontal"), !t), r("context.alignRight", "ph-align-right-simple", () => fr("right"), !t), r("context.alignTop", "ph-align-top-simple", () => fr("top"), !t), r("context.alignVerticalMiddles", "ph-align-center-vertical", () => fr("centerVertical"), !t), r("context.alignBottom", "ph-align-bottom-simple", () => fr("bottom"), !t), r("context.distributeHorizontally", "ph-columns", () => {
    me("distribute horizontally", { op: "distribute", ids: e.map((c) => c.id), axis: "horizontal" });
  }, !t || e.length < 3), r("context.distributeVertically", "ph-rows", () => {
    me("distribute vertically", { op: "distribute", ids: e.map((c) => c.id), axis: "vertical" });
  }, !t || e.length < 3), o;
}
function fr(e) {
  if (!b.document) return;
  const t = Zt(), n = t.map((a) => a.id);
  if (t.length !== 1) {
    me("align selection", { op: "align", ids: n, edge: e });
    return;
  }
  const o = vb(la());
  if (!o) return;
  let r = 0, s = 0;
  e === "left" && (r = -o.x), e === "centerHorizontal" && (r = b.document.canvas.width / 2 - (o.x + o.width / 2)), e === "right" && (r = b.document.canvas.width - (o.x + o.width)), e === "top" && (s = -o.y), e === "centerVertical" && (s = b.document.canvas.height / 2 - (o.y + o.height / 2)), e === "bottom" && (s = b.document.canvas.height - (o.y + o.height)), (r !== 0 || s !== 0) && me("align layer to canvas", { op: "move", id: t[0].id, dx: r, dy: s });
}
function wi(e) {
  Ut(), Ne("open", () => pa(e));
}
const ua = /* @__PURE__ */ new Map();
let Eb = [];
function bc(e) {
  return e.record.state.document?.name ?? ua.get(e.id) ?? e.id;
}
const Nb = Z("project-tabs-root"), _o = new yv(Nb, () => !Mt.active && Nv()), gN = FC({
  images: _o,
  activate: (e) => {
    de.active?.id !== e && (Ut(), Ne("switch tab", () => pa(e)));
  },
  close: (e) => {
    Ut(), Ne("close tab", () => bN(e));
  },
  move: (e, t) => {
    de.move(e, t) && (on(), Un());
  }
}, Nb);
function on() {
  gN.setTabs(de.all.map((e) => ({
    id: e.id,
    name: bc(e),
    active: e === de.active,
    changed: e.changed,
    group: e.group,
    revision: e.record.state.document ? e.record.thumbnailRevision : null
  }))), S.home.setAttribute("aria-pressed", String(de.active === null));
}
async function vN(e) {
  const n = (await Px(e)).pages.map((s) => s.project), o = TC(n, de.all.map((s) => s.id));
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
    for (const s of o.toOpen) r.push([s, await id(s, Jo(s))]);
  } catch (s) {
    for (const [a] of r) await sh(a).catch(() => !1);
    throw s;
  }
  fa();
  for (const [s, a] of r) {
    const { entry: c } = de.open(s, () => Zd(s));
    c.record.state.document = a, c.record.thumbnailRevision++;
  }
  de.arrange(o.order), de.setGroup(e, o.pages), await Ur(de.find(o.pages[0])), Un(), be(f("pageSets.opened", { set: e, count: o.pages.length }));
}
let Hl = Promise.resolve();
function Pb(e) {
  e.layerQuery = Ls, e.historySnapshot = fn, e.activeDock = Or, e.addSection = S.addPanel.classList.contains("collapsed") ? null : Us, e.templateDraft = Yn.draft(), e.templateOpen = e.addSection === "add-template-section" && S.openTemplates.hidden, Ft?.keep();
}
wn.configure({
  status: nu,
  discard: ev,
  canSave: CC,
  failedWrites: () => Tl,
  async save(e, t) {
    const n = await Mt.outcome("save tabs", async () => {
      if (Tl !== t || b.drag || St || b.editingText || document.querySelector("[data-scrubbing], [data-unapplied-paint]") || [...Dr.values()].some((s) => s.pending))
        throw new Error("unfinished edit");
      En(), da(), de.active && Pb(de.active.record);
      const o = Mb();
      await Hl, await oh(o);
      const r = Gd(await Kp());
      if (r.active !== o.active || JSON.stringify(r.projects) !== JSON.stringify(o.projects))
        throw new Error("the workspace did not confirm the open tabs");
      kC({
        identity: e,
        active: o.active,
        home: !de.active,
        runs: [...Dr.values()],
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
function Mb() {
  const e = de.serialize();
  return e.active === null && Ht !== null && de.has(Ht) && (e.active = Ht), e;
}
function Un() {
  const e = Mb();
  Hl = Hl.then(() => oh(e)).catch((t) => {
    console.error("could not save the open tabs", t);
  });
}
function fa() {
  RN();
  const e = de.active;
  if (!e) return;
  const t = e.record;
  Ut(), Xn.cancel(), En(), da(), yb(), Pb(t), b.drag = null, Dt.close(), Zn(!1), Vt(), Tb(), Ua++, Ol++, _l++, so.clear();
}
function Tb() {
  vi(null), Wa = null, delete S.canvasImage.dataset.previewName, gi = null, qn = null, Br();
}
function Bo(e) {
  de.activate(e?.id ?? null), e && (rd(e.id), mn.snapshot().visible && (mn.hide(), Us === "add-fonts-section" && Nn()), S.canvasEmpty.hidden = !0), Ht = null;
  const t = e?.record;
  if (b = t?.state ?? Jd(null), fv(b.document), th(b.project, b.document), Ls = t?.layerQuery ?? "", fn = t?.historySnapshot ?? null, Or = t?.activeDock ?? "layers", t && !Cp) {
    Cp = !0;
    const n = us("view");
    if ((n === "history" || n === "activity" || n === "properties") && (Or = n), !en()) {
      const o = us("drawer");
      o === "closed" ? t.addSection = null : o && qs.some(([r]) => r === o) && (t.addSection = o);
    }
    S.structure.classList.toggle("dock-closed", us("dock") === "closed"), S.dockToggle.setAttribute("aria-expanded", String(xc())), Ul = us("panels") === "hidden";
  }
  if (rr(), Co.setCurrentProject(e?.id ?? null), t && t.addSection !== void 0) {
    if (t.addSection === null) Nn();
    else if (t.addSection !== Us || S.addPanel.classList.contains("collapsed")) {
      const n = qs.find(([o]) => o === t.addSection);
      n && ns(n[0], n[2]);
    }
  }
  on();
}
async function pa(e) {
  const t = de.active, n = Ht;
  if (e && !de.has(e) && !Eu()) return;
  if (t && t.id === e) {
    b.selection = [], Vt(), await ql();
    return;
  }
  if (fa(), e === null) {
    Bo(null), Nr(), Un();
    return;
  }
  const o = de.find(e);
  if (o) {
    await Ur(o), Un();
    return;
  }
  const { entry: r } = de.open(e, () => Zd(e));
  try {
    Bo(r), await ql();
  } catch (s) {
    throw de.close(r.id), Bo(null), Ht = n, t && de.has(t.id) ? await Ur(t).catch(() => Nr()) : Nr(), s;
  }
  on(), Un();
}
async function Ur(e) {
  Bo(e);
  const t = e.record;
  if (!b.document) {
    await ql(t.templateDraft);
    return;
  }
  try {
    await Ge();
  } catch (n) {
    throw Eo(b.document), n;
  }
  await Yn.projectChanged(t.templateDraft), t.addSection === "add-template-section" && wc(t.templateOpen), yc(), on(), be(f("projects.opened", { name: bc(e) }));
}
async function bN(e) {
  const t = de.find(e);
  if (!t) return;
  const n = bc(t), o = de.active === t;
  o && fa();
  const { next: r } = de.close(e);
  Ht === e && (Ht = de.all[0]?.id ?? null), _o.forget(e), on();
  const s = sd(e);
  o && await Jv(), await s, ou(e), await sh(e), o && (r ? await Ur(r) : (Bo(null), Nr())), Un(), be(f("tabs.closed", { name: n }));
}
async function yN(e) {
  const t = de.find(e);
  if (!t) return;
  const n = de.active === t;
  n && fa();
  const { next: o } = de.close(e);
  Ht === e && (Ht = de.all[0]?.id ?? null), _o.forget(e), sd(e), ou(e), Ii(e, null), n && (o ? await Ur(o) : (Bo(null), Nr())), on(), Un();
}
async function xN(e, t, n) {
  const o = n ? { projects: n.tabs.map((s) => s.id), active: n.active } : Gd(t);
  for (const s of o.projects)
    if (!(de.has(s) || e && e.size <= io && !e.has(s)))
      try {
        const a = await id(s, await uc(s));
        Ks(s, Xe({ project: s, document: a.id }));
        const { entry: c } = de.open(s, () => Zd(s));
        c.record.state.document = a;
        const l = n?.tabs.find((d) => d.id === s && d.document === a.id);
        if (l && n) {
          c.changed = l.changed, c.group = l.group, c.record.state.selection = l.selection, c.record.state.pan = l.pan, c.record.state.zoom = l.zoom === null ? null : ci(l.zoom), c.record.layerQuery = l.layerQuery, c.record.activeDock = l.activeDock, c.record.addSection = l.addSection, c.record.templateOpen = l.templateOpen, c.record.canvasDrafts = new Map(l.pageCanvases ?? []), l.canvas && c.record.canvasDrafts.set(a.id, l.canvas), l.template && (c.record.templateDraft = { ...l.template, values: new Map(l.template.values) });
          for (const d of n.runs)
            d.capture?.project !== s || d.capture.document !== a.id || !Array.isArray(d.rows) || (d.rows = d.rows.map((u) => ({ ...u, key: Nl().key })), Dr.set(dc(d.capture), d));
        }
      } catch (a) {
        console.error(`could not restore the tab of ${s}`, a);
      }
  if (de.size === 0) return;
  const r = de.find(o.active) ?? de.all[0];
  try {
    await Ur(r);
  } catch (s) {
    qt("open", s);
  }
  on(), Un();
}
function yc() {
  S.renameProject.disabled = !b.project, S.duplicateProject.disabled = !b.project, S.deleteProject.disabled = !b.project, S.reload.disabled = !b.project;
}
async function ql(e = null) {
  try {
    await Ge();
  } catch (t) {
    const n = t instanceof _e ? t.details : null, o = n && typeof n.pid == "number" ? n.pid : null;
    if (!(t instanceof _e) || t.code !== "projectLocked" || o === null || !b.project)
      throw t;
    const r = ua.get(b.project) ?? b.project;
    if (!window.confirm(f("projects.recoverLockConfirm", { pid: o, tab: r }))) throw t;
    await fx(b.project, o), await Ge(), be(f("projects.recovered"));
  }
  if (await Yn.projectChanged(e), yc(), on(), be(f("projects.opened", { name: b.document?.name ?? b.project ?? "" })), b.project)
    try {
      const t = await px(b.project);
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
  Ne("reload", async () => {
    await Ge(), be(f("projects.refreshed"));
  });
});
S.newProject.addEventListener("click", () => {
  Co.setOpen(!1), Tv.open();
});
let Ht = null;
async function Rb() {
  const e = de.active;
  e && (fa(), Bo(null), Ht = e.id, Nr());
}
function ku() {
  if (!de.active) {
    S.canvasEmpty.scrollTop = 0;
    return;
  }
  Ut(), Ne("home", Rb);
}
S.home.addEventListener("click", ku);
Z("home-logo").addEventListener("click", ku);
S.agents.addEventListener("click", () => {
  Al.open();
});
const qs = [
  ["add-text-section", "toolbar.textButton", S.addText],
  ["add-shape-section", "toolbar.elementsButton", S.addShape],
  ["add-upload-section", "toolbar.uploadsButton", S.addImage],
  ["add-template-section", "toolbar.templatesButton", S.templatesToggle],
  ["add-fonts-section", "toolbar.fontsButton", S.addFonts]
];
function Ib(e) {
  for (const t of [S.selectTool, S.addText, S.addShape, S.addImage, S.templatesToggle, S.addFonts]) {
    const n = t === e;
    t.classList.toggle("active", n), t.setAttribute("aria-pressed", String(n));
  }
}
let Us = "add-text-section", Cp = !1, Ul = !1;
function en() {
  return window.matchMedia("(max-width: 900px)").matches;
}
function xc() {
  return en() ? S.structure.classList.contains("mobile-open") : !S.structure.classList.contains("dock-closed");
}
function Mn(e) {
  e && So(!1, !1), en() ? S.structure.classList.toggle("mobile-open", e) : (S.structure.classList.toggle("dock-closed", !e), b.project && Kr("dock", e ? "open" : "closed")), S.dockToggle.setAttribute("aria-expanded", String(xc()));
}
function Cr() {
  return S.workspace.classList.contains("panels-hidden");
}
function So(e, t = !0) {
  if (e === Cr() || e && S.canvas.hidden) return;
  const n = document.activeElement, o = S.templatesPanel, r = n instanceof HTMLElement && [S.addPanel, S.structure, S.inspector, document.getElementById("selection-tools-root"), S.selectTool.closest(".toolrail"), S.positionPopover, o].some((s) => s?.contains(n));
  S.workspace.classList.toggle("panels-hidden", e), b.project && Kr("panels", e ? "hidden" : "shown"), Yy(e), e && (Zn(!1), o.classList.contains("open") && (Yn.setOpen(!1), S.openTemplates.hidden = !1), r && (S.canvas.hidden ? S.panelsToggle.getClientRects().length > 0 ? S.panelsToggle : S.home : S.canvas).focus()), t && be(e ? f("panels.hiddenStatus", { keys: Xp("panels.toggle") }) : f("panels.shownStatus"));
}
let Ss = null;
function ns(e = "add-text-section", t = S.addText) {
  So(!1, !1), Us = e, b.project && !en() && Kr("drawer", e), zr.setVisible(e === "add-fonts-section");
  const n = document.activeElement;
  n instanceof HTMLButtonElement && !S.addPanel.contains(n) ? Ss = n : (S.addPanel.classList.contains("collapsed") || !Ss) && (Ss = t), S.addPanel.classList.remove("collapsed"), en() && Mn(!1);
  const o = qs.find(([r]) => r === e)?.[1] ?? "toolbar.textButton";
  S.addPanelTitle.dataset.i18n = o, S.addPanelTitle.textContent = f(o);
  for (const [r] of qs) {
    const s = document.getElementById(r);
    s && (s.hidden = r !== e);
  }
  wc(e === "add-template-section"), S.addPanel.scrollTop = 0, Ib(t);
}
function wc(e = !0) {
  const t = e && Yn.isVisible();
  Yn.setOpen(t), S.openTemplates.hidden = t;
}
function Nn() {
  b.project && !en() && Kr("drawer", "closed"), zr.setVisible(!1), S.addPanel.classList.add("collapsed"), Ib(S.selectTool);
}
function wN() {
  const e = Ss;
  Nn(), Ss = null, e && e.isConnected && e.getClientRects().length > 0 ? e.focus() : S.canvas.hidden || S.canvas.focus();
}
S.addPanelClose.addEventListener("click", Nn);
S.addText.addEventListener("click", () => ns("add-text-section", S.addText));
S.addShape.addEventListener("click", () => ns("add-shape-section", S.addShape));
S.addImage.addEventListener("click", () => ns("add-upload-section", S.addImage));
S.templatesToggle.addEventListener("click", () => ns("add-template-section", S.templatesToggle));
S.addFonts.addEventListener("click", () => {
  Ne("fonts", () => Go());
});
async function Go(e = !1) {
  ns("add-fonts-section", S.addFonts), await zr.reload(), e && zr.focusInstall();
}
async function jN(e) {
  try {
    return ((await _p()).packs.mono ?? []).find((n) => e.includes(n));
  } catch {
    return;
  }
}
async function SN(e, t) {
  const n = await Hx(), o = (e === "caption" ? await jN(n) : void 0) ?? n[0];
  if (!o) {
    be(f("fonts.noneInstalled"), "error"), await Go(!0);
    return;
  }
  if (!t) return;
  const r = nr(t), s = {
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
  }, l = (await Kn(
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
    Te(r)
  )).created?.[0];
  l && (b.selection = [l]);
  const d = { plain: "text.plain", heading: "text.heading", subheading: "text.subheading", body: "text.body", caption: "text.caption" }[e];
  be(f("editor.addedText", { preset: f(d) })), await Ge();
  const u = Ds();
  u?.type === "text" && qr(u);
}
async function kN(e, t, n) {
  const o = {
    rect: { width: 320, height: 240 },
    ellipse: { width: 320, height: 240 },
    line: { width: 400, height: 24 }
  }[e], r = {
    x: Math.round((n.canvas.width - o.width) / 2),
    y: Math.round((n.canvas.height - o.height) / 2),
    width: o.width,
    height: o.height
  }, s = e === "line" ? { stroke: { color: Cv, width: Ev } } : { fill: Qd }, a = e === "rect" ? { kind: "rect", cornerRadius: 0 } : { kind: e }, l = (await Kn(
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
    Te(n)
  )).created?.[0];
  l && (b.selection = [l]);
  const d = { rect: "shapes.rectangle", ellipse: "shapes.ellipse", line: "shapes.line" }[e];
  be(f("editor.addedShape", { kind: f(d) })), await Ge();
}
async function CN(e, t) {
  const n = nr(t), o = 320, r = 240, s = {
    x: Math.round((n.canvas.width - o) / 2),
    y: Math.round((n.canvas.height - r) / 2),
    width: o,
    height: r
  }, c = (await Kn(
    t.project,
    Xe(t),
    {
      op: "create",
      position: { at: "root" },
      transform: s,
      type: "shape",
      shape: { kind: "path", d: e },
      fill: Qd
    },
    Te(n)
  )).created?.[0];
  c && (b.selection = [c]), be(f("editor.addedPath")), await Ge();
}
S.addPanel.addEventListener("click", (e) => {
  const t = e.target, o = t.closest("[data-text-preset]")?.dataset.textPreset, r = xt();
  o && Ne(`add ${o}`, () => SN(o, r));
  const s = t.closest("[data-shape]")?.dataset.shape;
  (s === "rect" || s === "ellipse" || s === "line") && oa(`add ${s}`, (a, c) => kN(s, a, c)), s === "path" && r && na("editor.addPathTitle", "editor.pathDataLabel", "editor.addPathButton", (a) => {
    Ne("add path", () => CN(a, r));
  });
});
S.undo.addEventListener("click", () => {
  const e = [...Cn].at(-1);
  Ne("undo", async () => {
    e?.dropped || await Ab("undo", ch);
  });
});
S.redo.addEventListener("click", () => {
  Ne("redo", () => Ab("redo", Mx));
});
async function Ab(e, t) {
  const n = b.project;
  if (!n) return;
  const o = vn(), r = Bn(), s = b.document && No(b.document), a = await t(n);
  if (await uc(n), b.project !== n) return;
  const c = ot.get(n)?.root, l = c && r ? Tx(c, o, vn(), r, a.pageId ?? null) : null;
  if (l?.list) {
    await Ge(l.page), be(f(e === "undo" ? "status.undoPagesDone" : "status.redoPagesDone"));
    return;
  }
  if (be(f(e === "undo" ? "status.undoDone" : "status.redoDone", { version: a.version })), l && l.page !== r) await su(l.page);
  else {
    const d = s && a.version === Te(s) + (e === "undo" ? -1 : 1);
    await rb(d ? s : null, a, () => Ge());
  }
}
S.exportButton.addEventListener("click", () => Mv.open());
Rx((e) => Wl(
  e,
  e.type === "image/svg+xml" || e.name.toLowerCase().endsWith(".svg") ? "svg" : "image"
));
Ix(EN);
function EN(e) {
  oa("add asset", async (t, n) => {
    const { width: o, height: r } = Rg(e, n.canvas), s = {
      x: Math.round((n.canvas.width - o) / 2),
      y: Math.round((n.canvas.height - r) / 2),
      width: o,
      height: r
    }, a = e.mediaType === "image/svg+xml" ? { op: "create", position: { at: "root" }, transform: s, type: "svg", asset: e.id } : { op: "create", position: { at: "root" }, transform: s, type: "image", asset: e.id, fit: "contain" }, c = await Kn(t.project, Xe(t), a, Te(n));
    c.created?.length && (b.selection = c.created), be(f("uploads.addedVersion", { name: Wx(e), version: c.version })), await Ge();
  });
}
function Lb(e, t) {
  return new Promise((n, o) => {
    Mt.enqueue({
      label: e,
      coalesceKey: null,
      run: async () => {
        try {
          await t(), n();
        } catch (r) {
          const s = r instanceof _e ? r.code === "malformedRequest" ? r.message : Jr(r) : String(r);
          o(new Error(s));
        }
      },
      onError: (r) => o(r instanceof Error ? r : new Error(String(r)))
    });
  });
}
Z("open-generated").addEventListener("click", () => {
  const e = xt();
  if (!e) {
    be(f("generated.needsProject"), "error");
    return;
  }
  Pv.insert((t) => Lb("insert generated layer", async () => {
    const n = nr(e), o = await Ax(e.project, Xe(e), t, Te(n));
    b.selection = [o.layer], be(f("generated.addedVersion", { version: o.version })), await Ge();
  }));
});
function Wl(e, t, n) {
  e && oa(t === "svg" ? "add vector" : "add image", async (o, r) => {
    S.uploadFeedback.textContent = f("uploads.uploading", { name: e.name });
    try {
      const s = await Pi(o.project, Xe(o), e), a = s.asset.mediaType === "image/svg+xml" || t === "svg", { width: c, height: l } = Rg(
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
      }, h = await Kn(
        o.project,
        Xe(o),
        p,
        s.version
      );
      h.created?.length && (b.selection = h.created), be(f("uploads.addedVersion", { name: e.name, version: h.version })), S.uploadFeedback.textContent = f("uploads.added", { name: e.name }), await Ge();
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
    Wl(t, t.type === "image/svg+xml" ? "svg" : "image");
    return;
  }
  const o = {
    x: (e.clientX - n.left) / n.width * b.document.canvas.width - 150,
    y: (e.clientY - n.top) / n.height * b.document.canvas.height - 100
  };
  Wl(t, t.type === "image/svg+xml" ? "svg" : "image", o);
});
function Po(e) {
  Or = e, b.project && Kr("view", e), Tt();
}
S.historyShortcut.addEventListener("click", () => Po("history"));
S.dockToggle.addEventListener("click", () => {
  const e = !xc();
  Mn(e), e && (en() && Nn(), S.layersTab.focus());
});
S.selectTool.addEventListener("click", () => {
  b.document && (Nn(), Yn.setOpen(!1), en() && Mn(!1), S.canvas.focus());
});
S.positionClose.addEventListener("click", () => Zn(!1));
S.positionPopover.addEventListener("click", (e) => {
  const t = e.target.closest(
    "[data-canvas-anchor], [data-layout]"
  ), n = t?.dataset.canvasAnchor;
  if (n && !t.disabled && b.selection.length > 0 && b.document) {
    const a = la(), c = vb(a);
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
    Zn(!1), nN(`place layer ${t.title.toLowerCase()}`, u);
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
  s && (Zn(!1), me("arrange layers", s));
});
document.addEventListener("pointerdown", (e) => {
  const t = e.target;
  Ri() && !S.positionPopover.contains(t) && !S.inspector.contains(t) && Zn(!1), Dt.isOpen() && !S.contextMenu.contains(t) && Dt.close();
});
S.openTemplates.addEventListener("click", () => {
  if (!Yn.isVisible()) {
    be(f("editor.noSlotsHint")), Nn(), Po("properties"), Mn(!0);
    return;
  }
  wc(!0), S.templatesPanel.scrollIntoView({ block: "nearest" });
});
S.templatesClose.addEventListener("click", () => wc(!1));
S.zoomOut.addEventListener("click", () => ts(ia() / 1.2));
S.zoomIn.addEventListener("click", () => ts(ia() * 1.2));
S.zoomValue.addEventListener("click", () => ts(null));
S.zoom100.addEventListener("click", () => ts(1));
S.zoomFit.addEventListener("click", () => ts(null));
S.panelsToggle.addEventListener("click", () => So(!Cr()));
S.editCanvas.addEventListener("click", () => {
  Dt.close(), b.selection = [], Tt(), ft(), ut(), Po("properties"), So(!1, !1), Mn(!0);
});
function $b(e) {
  if (!(e.ctrlKey || e.metaKey) || (e.preventDefault(), b.drag || Xn.active || S.overlay.querySelector(".selection-marquee"))) return;
  const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? e.deltaY * 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? e.deltaY * S.stageViewport.clientHeight : e.deltaY, n = Math.exp(-t * Math.log(1.1) / 100);
  pN(n, e.clientX, e.clientY);
}
S.stageViewport.addEventListener("wheel", $b, { passive: !1 });
Z("rulers").addEventListener("wheel", (e) => {
  if (e.ctrlKey || e.metaKey) $b(e);
  else {
    const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? S.stageViewport.clientHeight : 1, [n, o] = e.shiftKey && e.deltaX === 0 ? [e.deltaY, 0] : [e.deltaX, e.deltaY];
    S.stageViewport.scrollBy(n * t, o * t);
  }
}, { passive: !1 });
S.stageViewport.addEventListener("scroll", () => {
  !b.document || S.canvas.hidden || !da() || (yt && (yt.stale = !0), Jn(), yt || Qr(!0));
}, { passive: !0 });
function Db() {
  S.structure.classList.remove("mobile-open"), en() && (zr.setVisible(!1), S.addPanel.classList.add("collapsed")), S.dockToggle.setAttribute("aria-expanded", String(xc()));
}
const NN = new MutationObserver(gc);
for (const e of [S.workspace, S.addPanel, S.structure])
  NN.observe(e, { attributes: !0, attributeFilter: ["class"] });
const tl = S.statusChromeRoot.querySelector(".notice-stack");
tl && new ResizeObserver(() => {
  const e = tl.offsetHeight;
  S.workspace.style.setProperty("--notice-height", `${e}px`), S.workspace.toggleAttribute("data-notice", e > 0), gc();
}).observe(tl);
window.addEventListener("resize", () => {
  gc(), Db();
});
const PN = new ResizeObserver(gc);
PN.observe(S.stageViewport);
Db();
let Wr = !1, br = null, Cu = !1, Ob = !1, Er = null;
window.addEventListener("keydown", (e) => {
  ["Shift", "Control", "Alt", "Meta"].includes(e.key) || (Cu = !0);
}, { capture: !0 });
window.addEventListener("pointerdown", () => {
  Cu = !1;
}, { capture: !0 });
window.addEventListener("focusin", () => {
  Ob = Cu;
}, { capture: !0 });
S.stageViewport.addEventListener("pointermove", (e) => {
  e.pointerType !== "touch" && (Er = { x: e.clientX, y: e.clientY });
}, { passive: !0 });
S.stageViewport.addEventListener("pointerleave", () => {
  Er = null;
});
S.canvas.addEventListener("blur", () => {
  delete S.canvas.dataset.pointerFocus;
});
function MN() {
  if (!Er) return !1;
  const e = document.elementFromPoint(Er.x, Er.y);
  return e !== null && S.stageViewport.contains(e);
}
function TN(e) {
  e.pointerType !== "touch" && (Er = { x: e.clientX, y: e.clientY }), !(!b.document || S.canvas.hidden) && (ji(e.target) || (S.canvas.dataset.pointerFocus = "", document.activeElement !== S.canvas && S.canvas.focus({ preventScroll: !0 })));
}
window.addEventListener("keyup", (e) => {
  fb(e) || e.code === "Space" && (Wr && e.preventDefault(), Wr = !1, S.stageViewport.classList.remove("pan-ready"));
});
window.addEventListener("blur", () => {
  Wr = !1, S.stageViewport.classList.remove("pan-ready"), br?.();
});
S.stageViewport.addEventListener("pointerdown", (e) => {
  if (TN(e), e.button !== 1 && !(Wr && e.button === 0)) {
    En();
    return;
  }
  e.preventDefault(), e.stopPropagation(), br?.();
  let t = { x: e.clientX, y: e.clientY };
  S.stageViewport.classList.add("panning");
  const n = (s) => {
    s.pointerId === e.pointerId && (hN(s.clientX - t.x, s.clientY - t.y), t = { x: s.clientX, y: s.clientY });
  }, o = () => {
    window.removeEventListener("pointermove", n), window.removeEventListener("pointerup", r), window.removeEventListener("pointercancel", r), window.removeEventListener("blur", o), S.stageViewport.classList.remove("panning"), br === o && (br = null), yt && (En(), Jn());
  }, r = (s) => {
    if (s.pointerId !== e.pointerId || (o(), e.button !== 0 || s.type !== "pointerup")) return;
    const a = (c) => {
      c.preventDefault(), c.stopPropagation();
    };
    window.addEventListener("click", a, { capture: !0, once: !0 }), window.setTimeout(() => window.removeEventListener("click", a, { capture: !0 }), 0);
  };
  br = o, window.addEventListener("pointermove", n), window.addEventListener("pointerup", r), window.addEventListener("pointercancel", r), window.addEventListener("blur", o, { once: !0 });
}, { capture: !0 });
const RN = Ik(
  S.stage,
  S.overlay,
  () => !!(b.document && !b.drag && !St && !Xn.active && !b.editingText && !Wr && !br && !Dt.isOpen() && !Ri()),
  (e, t) => {
    !e.length && !b.selection.length || (b.selection = t ? [.../* @__PURE__ */ new Set([...b.selection, ...e])] : e, Tt(), ut(), ft());
  }
), IN = 'button, a[href], summary, [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="tab"], [role="treeitem"]', zb = 'dialog, [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]';
function AN(e) {
  if (!b.document || S.canvas.hidden || b.editingText || lt.isOpen() || Dt.isOpen()) return !1;
  const t = e instanceof Element ? e : null;
  return !t || t === document.body || t === document.documentElement ? !0 : ji(t) || t.closest(zb) ? !1 : t === S.canvas || !Ob && MN() ? !0 : S.stageViewport.contains(t) && !t.closest(IN);
}
function ji(e) {
  const t = e;
  return t ? t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable : !1;
}
function Fb() {
  if (b.drag || St || b.editingText || lt.isOpen() || Sr.isOpen()) return;
  const e = [], t = (s, a, c, l = "commands.actions", d) => {
    const u = qp.find((p) => p.label === s);
    e.push({
      id: s,
      label: f(s),
      group: f(l),
      icon: a,
      run: c,
      keywords: d,
      hint: u ? Xp(u.id) : void 0
    });
  };
  t("projects.newButton", "ph-plus", () => S.newProject.click()), t("settings.openButton", "ph-gear-six", () => S.settings.click()), t("shortcuts.title", "ph-keyboard", Sr.shortcuts), t("agents.dialogTitle", "ph-plugs-connected", () => S.agents.click()), t("fonts.openTools", "ph-text-aa", () => {
    Ne("fonts", () => Go());
  });
  const n = b.document;
  if (n) {
    t("home.button", "ph-house", ku), t("export.openButton", "ph-export", () => S.exportButton.click()), t("projects.reloadButton", "ph-arrows-clockwise", () => S.reload.click()), S.undo.disabled || t("history.undo", "ph-arrow-counter-clockwise", () => S.undo.click()), S.redo.disabled || t("history.redo", "ph-arrow-clockwise", () => S.redo.click()), t("shortcuts.panelsToggle", "ph-sidebar", () => S.panelsToggle.click());
    const s = `guide ${f("guides.section")}`;
    t("editor.canvasSizeBackground", "ph-frame-corners", () => S.editCanvas.click(), void 0, s), t("guides.add", "ph-line-segments", () => {
      S.editCanvas.click();
      const a = document.querySelector("#guide-new-position");
      a?.focus(), a?.scrollIntoView({ block: "center" });
    }, void 0, s);
    for (const { name: a, label: c, icon: l } of Lx)
      t(c, l, () => Mi(a), "view.menu", a === "guides" ? s : void 0);
    for (const [a, c] of [
      ["properties", "properties.tab"],
      ["layers", "layers.tab"],
      ["history", "history.tab"],
      ["activity", "activity.tab"]
    ])
      t(c, "ph-sidebar-simple", () => {
        en() && Nn(), Mn(!0), Po(a);
      });
    for (const [, a, c] of qs)
      c !== S.addFonts && t(a, "ph-plus", () => c.click());
    for (const a of Su(Zt()))
      a.kind === "item" && !a.disabled && t(a.key, a.icon, a.run, "editor.selectionTools");
    t("canvas.zoomFitButton", "ph-corners-out", () => S.zoomFit.click(), "canvas.zoomLabel");
    for (const a of [25, 50, 100, 200, 400, 800])
      e.push({
        id: `zoom-${a}`,
        group: f("canvas.zoomLabel"),
        label: `${a}%`,
        icon: "ph-magnifying-glass",
        run: () => ts(a / 100)
      });
  }
  for (const s of de.all)
    e.push({
      id: `tab-${s.id}`,
      group: f("commands.open"),
      label: bc(s),
      icon: "ph-tabs",
      keywords: s.id,
      run: () => {
        s !== de.active && wi(s.id);
      }
    });
  for (const s of Eb) {
    const a = s.name || s.id;
    de.has(s.id) || e.push({
      id: `project-${s.id}`,
      group: f("projects.recentLabel"),
      label: a,
      keywords: s.id,
      icon: "ph-folder-open",
      run: () => wi(s.id)
    }), s.isTemplate && e.push({
      id: `template-${s.id}`,
      group: f("home.useTemplate"),
      label: a,
      keywords: s.id,
      icon: "ph-copy",
      run: () => Nu(s.id, a)
    });
  }
  if (n)
    for (const [s, { layer: a }] of Be(Ie(n)).entries())
      e.push({
        id: `layer-${a.id}`,
        group: f("layers.tab"),
        icon: "ph-stack",
        label: Ub(a, s),
        keywords: a.type === "text" ? a.text.slice(0, 160) : a.type,
        run: () => {
          b.document?.id === n.id && Wb(a.id);
        }
      });
  const o = Ds(), r = o?.type === "text" && dt(o);
  for (const s of uo.families)
    e.push({
      id: `font-${s}`,
      group: f(r ? "commands.font" : "commands.browseFont"),
      label: s,
      icon: "ph-text-aa",
      run: () => {
        r && o === Ds() && dt(o) ? o.fontFamily !== s && me("change font", { op: "update", id: o.id, fontFamily: s }) : Ne("fonts", async () => {
          await Go();
          const a = document.querySelector(`#font-list [data-family="${CSS.escape(s)}"]`);
          a && (a.tabIndex = -1, a.focus());
        });
      }
    });
  Dt.close(), Zn(!1), Sr.open(e);
}
Z("command-palette").addEventListener("click", Fb);
window.addEventListener("keydown", (e) => {
  if (Sr.isOpen() || wn.busy() || e.isComposing || e.defaultPrevented) return;
  if (Xn.active) {
    e.preventDefault(), e.key === "Escape" && Xn.cancel();
    return;
  }
  if (b.drag) {
    fb(e) || e.preventDefault();
    return;
  }
  const t = (u) => _u(u, e).length > 0, n = e.target instanceof Element && e.target.closest(zb);
  if (!n && !lt.isOpen() && !b.editingText && !b.drag && !St && (t("commands") || t("shortcuts") && !ji(e.target))) {
    e.preventDefault(), t("commands") ? Fb() : Sr.shortcuts();
    return;
  }
  if (!b.project && e.key !== "Escape" || n && !lt.isOpen() && !Dt.isOpen()) return;
  if (e.key === "Escape" && St) {
    e.preventDefault(), Wo();
    return;
  }
  const o = _u("panels.toggle", e);
  if (o.includes("global")) {
    e.preventDefault(), So(!Cr());
    return;
  }
  const r = (t("undo") || t("redo")) && e.target instanceof Element && e.target.matches("[data-untouched]");
  if (ji(e.target) && !r) return;
  if (o.includes("canvas") && e.target === S.canvas && !S.canvas.hidden && !b.editingText && !lt.isOpen() && !Dt.isOpen() && !S.templatesPanel.classList.contains("open") && !(document.activeElement instanceof Element && document.activeElement.closest("[data-resize-handle], .rotation-handle"))) {
    e.preventDefault(), So(!Cr());
    return;
  }
  if (e.target instanceof Element && e.target.closest("button[data-text-align]") && (e.key === "Enter" || e.code === "Space")) return;
  if (e.code === "Space") {
    if (!AN(e.target)) return;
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
    e.preventDefault(), xi();
    return;
  }
  if (t("cut")) {
    e.preventDefault(), Zt().every(dt) && xi() && Vs("cut layers");
    return;
  }
  if (t("paste")) {
    e.preventDefault(), Cb();
    return;
  }
  if (t("duplicate")) {
    e.preventDefault();
    const u = Zt();
    u.length && u.every(dt) && Bt("duplicate", u.map((p) => ({ op: "duplicate", id: p.id })));
    return;
  }
  if (t("group") || t("ungroup")) {
    e.preventDefault();
    const u = Zt();
    if (e.shiftKey) {
      const p = u.length === 1 && u[0]?.type === "group" ? u[0] : null;
      p && me("ungroup", { op: "ungroup", id: p.id });
    } else u.length > 1 && u.every(dt) && me("group", { op: "group", ids: u.map((p) => p.id) });
    return;
  }
  if (t("context")) {
    e.preventDefault();
    const u = S.canvas.getBoundingClientRect();
    Hs(u.left + u.width / 2, u.top + u.height / 2);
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
    if (!S.addPanel.classList.contains("collapsed") && !Cr()) {
      e.preventDefault(), wN();
      return;
    }
    b.selection = [], Dt.close(), Zn(!1), Tt(), ft(), ut();
    return;
  }
  const s = Ds(), a = Zt();
  if (t("edit") && s?.type === "text" && dt(s)) {
    e.preventDefault(), qr(s);
    return;
  }
  if (a.length === 0 || a.some((u) => !dt(u))) return;
  if (t("delete")) {
    e.preventDefault(), Vs();
    return;
  }
  const c = e.shiftKey ? 10 : 1, d = {
    ArrowLeft: [-c, 0],
    ArrowRight: [c, 0],
    ArrowUp: [0, -c],
    ArrowDown: [0, c]
  }[e.key];
  d && (t("nudge") || t("nudgeLarge")) && (e.preventDefault(), Bt("nudge selection", gb(a.map((u) => u.id)).map((u) => ({
    op: "move",
    id: u,
    dx: d[0],
    dy: d[1]
  }))));
});
function Nr() {
  Ut(), So(!1, !1), od(null), S.canvas.hidden = !0, S.canvasControlsRoot.hidden = !0, S.canvasHints.hidden = !0, yb(), lN(), Tb(), Us === "add-fonts-section" && Nn(), Yn.setOpen(!1), S.canvasEmpty.hidden = !1, mn.show(), yc(), S.undo.disabled = !0, S.redo.disabled = !0, S.version.textContent = "–", Tt(), ft(), ut();
}
function Eu() {
  return de.size < $r ? !0 : (be(f("home.tabLimit", { max: $r }), "error"), !1);
}
async function _b(e) {
  try {
    return await jc(e), !0;
  } catch (t) {
    const n = t instanceof _e ? Jr(t) : String(t);
    return be(f("home.createdClosed", { id: e, error: n }), "error"), mn.refresh(), !1;
  }
}
async function Bb(e, t) {
  try {
    await Promise.all([ws.pause(e), _o.pause(e), sd(e), Jv()]);
    const n = await t();
    return ws.forget(e), _o.forget(e), mn.forget(e), ua.delete(e), n;
  } catch (n) {
    throw rd(e), ws.resume(e), _o.resume(e), n;
  }
}
function Vb(e, t) {
  na("projects.renameTitle", "common.name", "projects.rename", (n) => {
    Ne("rename project", async () => {
      const o = await Bb(e, () => $x(e, n));
      be(f("projects.renamed", { oldName: t ?? e, newName: n }));
      const r = de.find(e);
      r && de.rename(e, o.project) && (r.record.state.project = o.project, RE(e, o.project), ou(e), Ii(e, null), Ht === e && (Ht = o.project), rd(o.project), Un()), await jc(), r && de.active === r && (Co.setCurrentProject(o.project), await Ge()), on();
    });
  });
}
function Nu(e, t) {
  na("projects.duplicateTitle", "common.name", "projects.duplicate", (n) => {
    Ne("copy project", async () => {
      if (!Eu()) return;
      const o = await Dx(e, n);
      await _b(o.id) && be(f("projects.duplicated", { name: t ?? e, newName: o.id }));
    });
  });
}
function Hb(e, t) {
  const n = t && t !== e ? `${t} (${e})` : e, o = f("projects.deleteConfirm", { name: n });
  window.confirm(o) && Ne("delete project", async () => {
    await Bb(e, () => Ox(e)), await yN(e), be(f("projects.deleted", { name: n })), await jc();
  });
}
S.renameProject.addEventListener("click", () => {
  const e = b.project;
  e && (lt.isOpen() && lt.close(), Vb(e, b.document?.name ?? null));
});
S.duplicateProject.addEventListener("click", () => {
  const e = b.project;
  e && (lt.isOpen() && lt.close(), Nu(e, b.document?.name ?? null));
});
S.deleteProject.addEventListener("click", () => {
  const e = b.project;
  e && (lt.isOpen() && lt.close(), Hb(e, b.document?.name ?? null));
});
function Si(e = io + 1) {
  return Ti("", e, { sort: "modified" });
}
async function qb() {
  try {
    Co.setPageSets(await mx());
  } catch (e) {
    console.error("could not read the page sets", e);
  }
}
async function jc(e, t = !1) {
  e && (S.search.value = "");
  const n = S.search.value.trim(), o = await (n ? Ti(n) : Si());
  Pu(o.projects, n, o.unreadable), t || (qb(), e ? await pa(e) : await mn.refresh(n ? void 0 : o));
}
function Pu(e, t, n = []) {
  Kb = Xd({ projects: [...e], unreadable: [...n] }), t || (Eb = e);
  for (const o of e) o.name && ua.set(o.id, o.name);
  Co.setProjects(e, t, b.project, n);
}
let ki = [], Dn = [], ha = !1, Ka = 0, Ga = !1;
function Ub(e, t) {
  if (e.name) return e.name;
  const n = ed(e), o = n === "rect" ? "shapes.rectangle" : n === "ellipse" ? "shapes.ellipse" : n === "path" ? "shapes.path" : n === "line" ? "shapes.line" : e.type === "text" ? "toolbar.textButton" : "editor.layerGeneric";
  return `${f(o)} ${ge(t + 1)}`;
}
function Ep(e) {
  const t = /* @__PURE__ */ new Map();
  for (const [n, { layer: o }] of Be(Ie(e)).entries())
    t.set(o.id, Ub(o, n));
  return t;
}
function rr() {
  const e = b.document, t = /* @__PURE__ */ new Map();
  function n(o) {
    const r = de.find(o.project)?.record.state.document;
    if (!(!r || r.id !== o.documentId))
      return t.has(r) || t.set(r, Ep(r)), t.get(r);
  }
  ax({
    agents: ki,
    polling: ha,
    workspace: VS(Dn, ua, e ? void 0 : n),
    project: e && b.project ? HS(Dn, b.project, e.id, fn, Ep(e)) : []
  });
}
function Kl(e) {
  ki = e, sl(e.length);
}
async function Np(e) {
  return b.project !== e.project && await pa(e.project), b.project !== e.project ? !1 : !b.document || b.document.id !== e.documentId ? (be(f("activity.layerMissing"), "error"), !1) : !0;
}
function Wb(e) {
  const t = b.document && zx(b.document, e);
  if (!t) {
    be(f("activity.layerMissing"), "error");
    return;
  }
  b.selection = [e], ft(), ut(), Tt(), en() && Mn(!1), En();
  const n = ia(), o = es();
  b.pan = {
    x: (S.stageViewport.clientWidth + o.left - o.right) / 2 - (t.x + t.width / 2) * n,
    y: (S.stageViewport.clientHeight + o.top - o.bottom) / 2 - (t.y + t.height / 2) * n
  }, xu(b.pan), Jn(), S.canvas.focus({ preventScroll: !0 });
}
qy({
  open() {
    if (!b.project) {
      Fx();
      return;
    }
    en() && Nn(), Mn(!0), Po("activity"), document.getElementById("activity-tab")?.focus();
  },
  focus(e) {
    Ne("focus layer", async () => {
      !e.canFocus || !e.layerId || !await Np(e) || Wb(e.layerId);
    });
  },
  undo(e) {
    Ne("undo agent step", async () => {
      if (!(!e.canUndo || !await Np(e))) {
        try {
          const t = await ch(e.project, {
            agentTransaction: e.transaction,
            expectedVersion: e.version
          });
          be(f("status.undoDone", { version: t.version }));
        } catch (t) {
          if (t instanceof _e && (t.code === "agentStepChanged" || t.code === "versionConflict")) {
            await Ge(), Mu(), be(f("activity.agentStepChanged"), "error");
            return;
          }
          throw t;
        }
        await Ge();
      }
    });
  }
});
async function Mu() {
  const e = ++Ka, t = Dn, n = ki;
  try {
    const o = await _x();
    if (e !== Ka || o.type !== "snapshot") return;
    n === ki && Kl(o.agents);
    const r = Dn;
    Dn = BS(o.activity, t, r);
    for (const { id: s, record: a } of de.all) {
      const c = Dn.find((l) => l.project === s && l.documentId === a.state.document?.id);
      c && !r.some((l) => l.transaction === c.transaction && l.project === s) && On(!1, { project: s, documentId: c.documentId, edit: c });
    }
    rr();
  } catch {
    e === Ka && ha && Gb();
  }
}
function LN(e) {
  switch (e.type) {
    case "agents":
      Kl(e.agents), qx(e.agents);
      return;
    case "snapshot":
      Ka++, Kl(e.agents), Dn = e.activity.slice().reverse(), On(Ga), Ga && js(), Ga = !0;
      break;
    case "project": {
      const t = e.activity;
      Dn = _S(Dn, t);
      const n = b.project === t.project && vo();
      if (On(!1, { project: t.project, documentId: t.documentId, edit: t }), t.project === b.project && b.document && t.documentId !== b.document.id && js(), n) return;
      break;
    }
    case "assets":
      On(!1, e);
      break;
    case "workspace":
      js(), Mu(), On(!0);
      return;
  }
  rr();
}
let Kb = "", Pp = !0;
async function Gb() {
  if (Pp)
    try {
      const { count: e } = await Bx();
      (!Ga || ha) && sl(e);
    } catch (e) {
      e instanceof _e && e.code.startsWith("http4") && (Pp = !1, sl(null));
    }
}
let Nt = null;
function $N(e) {
  return e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || e instanceof HTMLElement && e.isContentEditable;
}
document.addEventListener("input", (e) => {
  e.target === S.search || e.target instanceof Node && S.canvasEmpty.contains(e.target) || $N(e.target) && (Nt = e.target);
}, !0);
document.addEventListener("change", (e) => {
  e.target === Nt && (Nt = null);
}, !0);
document.addEventListener("focusout", (e) => {
  e.target === Nt && (Nt = null);
}, !0);
function DN() {
  return Nt instanceof Node && !Nt.isConnected && (Nt = null), Nt instanceof HTMLInputElement && Nt.type === "number" && Ft?.form.contains(Nt) || Nt instanceof Element && Nt.closest("#guides-panel") ? !1 : Nt !== null;
}
function Yb() {
  return document.visibilityState === "visible" && !wn.busy() && !Sr.isOpen() && !document.querySelector("[data-scrubbing]") && !b.drag && !St && !yt && !b.editingText && !DN() && $s() && !document.body.classList.contains("stopped");
}
function vo() {
  return !Il && Yb();
}
const Ot = /* @__PURE__ */ new Map();
let ma = !1, Gl = 0, Yl, Xl = !1, ds = 0;
function On(e, t) {
  if ($s()) {
    if (e)
      for (const { id: n, record: o } of de.all) {
        const r = o.state.document;
        r && !Ot.has(n) && Ot.set(n, { project: n, documentId: r.id });
      }
    t && de.has(t.project) && Ot.set(t.project, t), (!t || t.project !== b.project) && (ma = !0, Gl++), Sc();
  }
}
function Sc(e = 0) {
  Xl || document.visibilityState !== "visible" || !$s() || !ma && !Ot.size || (window.clearTimeout(Yl), !e && vo() ? FN() : Yl = window.setTimeout(() => Sc(), e || 100));
}
document.addEventListener("visibilitychange", () => {
  !b.project && document.visibilityState === "visible" ? On(!1) : Sc(), b.project && document.visibilityState === "visible" && js();
});
async function ON(e) {
  const { project: t, documentId: n, edit: o } = e, r = de.find(t), s = r?.record.state.document;
  if (!r || !s || n !== s.id) return;
  const a = r === de.active, c = a ? fn : r.record.historySnapshot;
  if (o && o.transaction === c?.entries.at(-1)?.transaction && o.version === Te(s)) return;
  const l = await Mt.outcome(a ? "follow" : "follow tab", async () => {
    const d = await Ws(t, Xe({ project: t, document: n }));
    if (de.find(t) !== r || d.id !== n) return;
    if (!Yb() || Mt.size) {
      Ot.get(t) === e && Ot.set(t, { ...e });
      return;
    }
    const u = Te(s) === Te(d) && JSON.stringify(s) === JSON.stringify(d);
    if (u && Zp(s, Wn(d)), r === de.active)
      u ? Gv() : Eo(d), o?.actor.kind === "agent" && o.version === Te(d) && Xy([...o.created, ...o.changed], o.actor.detail ?? null, u ? s : d);
    else {
      if (u) return;
      const p = r.record;
      p.state.document = d, p.thumbnailRevision++;
      const h = new Set(Be(Ie(d)).map(({ layer: v }) => v.id));
      p.state.selection = p.state.selection.filter((v) => h.has(v)), p.historySnapshot = null, de.markChanged(t), b.project || rr(), on();
    }
  }, { background: !0 });
  if (l.status === "refused") {
    const d = l.error;
    if (d instanceof _e && d.code === "noSuchProject") {
      ma = !0;
      return;
    }
    if (d instanceof _e && d.code === "noSuchPage") {
      r === de.active && Zr(t);
      return;
    }
    throw d;
  }
}
async function zN() {
  const e = Gl, t = S.search.value.trim(), n = await Si();
  if (!vo()) return;
  if (mn.refresh(n, !0), !S.projectMenu.parentElement.hasAttribute("data-open")) {
    const s = t ? await Ti(t) : n;
    if (!vo() || t !== S.search.value.trim()) return;
    Xd(s) !== Kb && Pu(s.projects, t, s.unreadable);
  }
  let o = n.projects, r = io + 1;
  for (; o.length === r && de.all.some((s) => !o.some((a) => a.id === s.id)); )
    if (r *= 2, o = (await Si(r)).projects, !vo()) return;
  for (const { id: s, record: a } of de.all) {
    const c = a.state.document, l = o.find((d) => d.id === s);
    c && l && l.documentId === c.id && l.version !== Te(c) && !Ot.has(s) && Ot.set(s, { project: s, documentId: c.id });
  }
  e === Gl && (ma = !1);
}
async function FN() {
  Xl = !0;
  try {
    const e = b.project && Ot.get(b.project), t = [...Ot.values()];
    e && t.sort((n, o) => +(o === e) - +(n === e));
    for (const n of t) {
      if (!vo()) break;
      Ot.get(n.project) === n && (await ON(n), Ot.get(n.project) === n && vo() && Ot.delete(n.project));
    }
    ma && vo() && await zN(), ds = 0;
  } catch {
    ds = Math.min(5e3, ds ? ds * 2 : 300);
  } finally {
    Xl = !1, Sc(ds);
  }
}
const _N = qS({
  receive: LN,
  polling(e) {
    ha = e, rr(), js();
  },
  poll() {
    document.visibilityState === "visible" && (Mu(), On(!1), b.project && ot.get(b.project) && Zr(b.project));
  }
});
S.shutdown.addEventListener("click", () => {
  window.confirm(f("projects.stopConfirm")) && Ne("stop", async () => {
    await Vx(), _N(), window.clearTimeout(Yl), S.shutdown.disabled = !0, document.body.classList.add("stopped"), be(f("app.stopped"));
  });
});
Ne("start", async () => {
  const [e, t] = await Promise.all([fE, uE]), n = Gd(t).projects.length === 0 ? requestAnimationFrame(() => mn.showLoading()) : null, o = await dE;
  n !== null && cancelAnimationFrame(n), S.shutdown.hidden = !e.canShutdown, _r = Vk(e.version), Z("setting-version").textContent = e.version, Z("setting-executable").textContent = e.executable ?? "—";
  const r = qb();
  Gb(), Av();
  const s = "error" in o ? null : o;
  s && Pu(s.projects, "", s.unreadable);
  const a = await EC();
  if (await xN(s ? new Set(s.projects.map((c) => c.id)) : null, t, a?.view), a?.view.home && de.active && await Rb(), de.active || (on(), yc(), "error" in o ? mn.showError(o.error) : mn.show(o)), await Promise.all([r, SE]), a) {
    const c = a.canvasDropped ? ` ${f("updates.canvasDropped")}` : "";
    a.view.tabs.some((l) => de.find(l.id)?.record.state.document?.id !== l.document) ? be(`${f("updates.partial")}${c}`, "error") : (ev(), be(
      `${f(a.rolledBack ? "updates.restored" : "updates.completed", { version: e.version })}${c}`,
      a.rolledBack ? "error" : "info"
    ));
  } else be(f("status.ready", { version: e.version }));
});
