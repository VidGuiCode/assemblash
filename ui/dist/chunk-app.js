import { m as Up, n as wc, c as eo, u as rt, a as Hi, b as Wp, d as bb, O as ci, g as nr, F as wb, e as xb, f as Kp, A as Gp, P as Wt, i as jb, h as qi, j as gd, C as Yp, k as Xp, l as Jp, R as Zp, o as Qp, s as eh, p as Sb, q as kb, r as Cb, t as Eb, v as Nb, w as Pb, x as Tb, y as Mb, z as Rb, B as Ib, D as Wu, E as Ab, G as ql, H as Lb, I as Db, J as $b, K as Ku, L as Gu, M as Ob, N as di, Q as Re, S as zb, T as Te, U as ui, V as Fb, W as Wo, X as th, Y as _b, Z as fi, _ as Ui, $ as xc, a0 as Bb, a1 as nh, a2 as Vb, a3 as Yu, a4 as Hb, a5 as qb, a6 as Ub, a7 as oh, a8 as Ua, a9 as hn, aa as Wb, ab as Kb, ac as rh, ad as Gb, ae as vd, af as Yb, ag as Xb, ah as Jb, ai as Zb, aj as Qb, ak as sh, al as or, am as yd, an as ew, ao as Wi, ap as bd, aq as tw, ar as ah, as as Ms, at as Xu, au as Ju, av as ih, aw as $e, ax as Me, ay as $s, az as pi, aA as nw, aB as ow, aC as Zu, aD as rw, aE as wd, aF as sw, aG as lh, aH as Rs, aI as jc, aJ as Ki, aK as hi, aL as $n, aM as aw, aN as ks, aO as os, aP as ch, aQ as iw, aR as lw, aS as Qu, aT as ef, aU as cw, aV as dw, aW as uw, aX as dh, aY as Ko, aZ as uh, a_ as fw, a$ as tf, b0 as pw, b1 as hw, b2 as mw, b3 as gw, b4 as nf, b5 as vw, b6 as rs, b7 as yw, b8 as fh, b9 as At, ba as rr, bb as ph, bc as na, bd as hh, be as bw, bf as mh, bg as Gi, bh as ww, bi as xw, bj as gh, bk as jw, bl as xd, bm as Sw, bn as sr, bo as jd, bp as kw, bq as Cw, br as Ew, bs as Nw, bt as vh, bu as Sd, bv as Pw, bw as Tw, bx as Mw, by as kd, bz as Rw, bA as Iw, bB as Aw, bC as yh, bD as Lw, bE as Dw, bF as bh, bG as $w, bH as Ow, bI as Cd, bJ as wh, bK as Ed, bL as zw, bM as oa, bN as Fw, bO as xh, bP as jh, bQ as _w, bR as Bw, bS as Nd, bT as Yi, bU as Vw, bV as Hw, bW as qw, bX as Sh, bY as Uw, bZ as Ww, b_ as Kw, b$ as of, c0 as rf, c1 as kh, c2 as Ch, c3 as Gw, c4 as Yw, c5 as Xw, c6 as Jw, c7 as Zw, c8 as Qw, c9 as ex, ca as tx, cb as nx, cc as ox, cd as rx, ce as Eh, cf as sx, cg as ax, ch as ix, ci as Sc, cj as lx, ck as cx, cl as dx, cm as ux, cn as fx, co as px } from "./chunk-main.js";
import { K as mi, r as v, M as hx, z as Xi, p as Dr, t as Vn, N as mx, O as gx, f as be, u as ie, C as Nh, F as ar, Q as Pd, j as l, B as ae, a as _e, c as We, x as Je, b as an, S as qt, E as vx, i as Yn, V as Ji, D as gi, P as en, v as Ph, W as Th, X as yx, Y as bx, Z as wx, _ as Td, $ as Md, U as Pn, a0 as No, d as wt, w as Dt, g as gt, k as Ze, I as nn, a1 as vi, l as xx, H as Zi, a2 as ss, h as Mh, a3 as jx, e as Qi, A as yn, R as xr, a4 as sf, a5 as Wa, L as Rh, m as qe, n as Ae, T as X, o as re, G as je, a6 as Sx, J as yi } from "./chunk-mantine-root.js";
import { u as kx, I as Xt, T as af, S as pe } from "./chunk-Title.js";
import { t as p, formatCount as Ke, formatNumber as ge, getLocale as xo, readNumber as Ih, numberText as Cx, setLocale as Ex } from "./i18n.js";
function bi(e, t) {
  return (n) => {
    if (typeof n != "string" || n.trim().length === 0) throw new Error(t);
    return `${e}-${n}`;
  };
}
function Nx(e, t) {
  return e in t ? mi(t[e]) : mi(e);
}
function Px(e, t) {
  const n = e.map((o) => ({
    value: o,
    px: Nx(o, t)
  }));
  return n.sort((o, r) => o.px - r.px), n;
}
function Nr(e) {
  return typeof e == "object" && e !== null ? "base" in e ? e.base : void 0 : e;
}
function mo(e, t, n) {
  return t === void 0 && n === void 0 ? e : t !== void 0 && n === void 0 ? Math.max(e, t) : Math.min(t === void 0 && n !== void 0 ? e : Math.max(e, t), n);
}
function Tx(e, t) {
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
function kr(e) {
  const t = v.useRef(e);
  return v.useEffect(() => {
    t.current = e;
  }), v.useMemo(() => ((...n) => t.current?.(...n)), []);
}
function el(e, t) {
  const { delay: n, flushOnUnmount: o, leading: r, maxWait: s } = typeof t == "number" ? {
    delay: t,
    flushOnUnmount: !1,
    leading: !1,
    maxWait: void 0
  } : t, a = kr(e), i = v.useRef(0), c = v.useRef(0), d = v.useRef(null), u = v.useMemo(() => {
    const f = Object.assign((...h) => {
      window.clearTimeout(i.current), d.current = h;
      const m = f._isFirstCall;
      f._isFirstCall = !1;
      function g() {
        window.clearTimeout(i.current), window.clearTimeout(c.current), i.current = 0, c.current = 0, f._isFirstCall = !0, f._hasPendingCallback = !1;
      }
      function y() {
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
        }, j = () => {
          i.current !== 0 && (g(), a(...h));
        }, k = () => {
          g();
        };
        f.flush = j, f.cancel = k, i.current = window.setTimeout(C, n), y();
        return;
      }
      if (r && !m) {
        f._hasPendingCallback = !0;
        const C = () => {
          i.current !== 0 && (g(), a(...h));
        }, j = () => {
          g();
        };
        f.flush = C, f.cancel = j;
        const k = () => {
          g();
        };
        i.current = window.setTimeout(k, n), y();
        return;
      }
      f._hasPendingCallback = !0;
      const x = () => {
        i.current !== 0 && (g(), a(...h));
      }, w = () => {
        g();
      };
      f.flush = x, f.cancel = w, i.current = window.setTimeout(x, n), y();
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
    o ? u.flush() : u.cancel();
  }, [u, o]), u;
}
function Mx(e, t) {
  return hx("(prefers-color-scheme: dark)", e === "dark", t) ? "dark" : "light";
}
const Rx = (e) => (e + 1) % 1e6;
function Ix() {
  const [, e] = v.useReducer(Rx, 0);
  return e;
}
function Ax(e, t, n) {
  const o = v.useEffectEvent(t);
  v.useEffect(() => (window.addEventListener(e, o, n), () => window.removeEventListener(e, o, n)), [e]);
}
function Ah(e) {
  return {
    x: mo(e.x, 0, 1),
    y: mo(e.y, 0, 1)
  };
}
function Lh(e, t, n = "ltr") {
  const o = v.useRef(!1), r = v.useRef(!1), s = v.useRef(0), a = v.useRef(null), [i, c] = v.useState(!1);
  return v.useEffect(() => (o.current = !0, () => {
    a.current?.();
  }), []), {
    ref: v.useCallback((d) => {
      const u = ({ x: j, y: k }) => {
        cancelAnimationFrame(s.current), s.current = requestAnimationFrame(() => {
          if (o.current && d) {
            d.style.userSelect = "none";
            const N = d.getBoundingClientRect();
            if (N.width && N.height) {
              const L = mo((j - N.left) / N.width, 0, 1);
              e({
                x: n === "ltr" ? L : 1 - L,
                y: mo((k - N.top) / N.height, 0, 1)
              });
            }
          }
        });
      }, f = () => {
        document.addEventListener("mousemove", x), document.addEventListener("mouseup", g), document.addEventListener("touchmove", C, { passive: !1 }), document.addEventListener("touchend", g);
      }, h = () => {
        document.removeEventListener("mousemove", x), document.removeEventListener("mouseup", g), document.removeEventListener("touchmove", C), document.removeEventListener("touchend", g);
      }, m = () => {
        !r.current && o.current && (r.current = !0, typeof t?.onScrubStart == "function" && t.onScrubStart(), c(!0), f());
      }, g = () => {
        r.current && o.current && (r.current = !1, c(!1), h(), setTimeout(() => {
          typeof t?.onScrubEnd == "function" && t.onScrubEnd();
        }, 0));
      }, y = (j) => {
        m(), j.preventDefault(), x(j);
      }, x = (j) => u({
        x: j.clientX,
        y: j.clientY
      }), w = (j) => {
        j.cancelable && j.preventDefault(), m(), C(j);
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
    active: i
  };
}
function Lx(e, t) {
  if (!e || !t) return !1;
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n += 1) if (!Tx(e[n], t[n])) return !1;
  return !0;
}
function Dx(e) {
  const t = v.useRef([]), n = v.useRef(0);
  return Lx(t.current, e) || (t.current = e, n.current += 1), [n.current];
}
function lf(e, t) {
  v.useEffect(e, Dx(t));
}
function $x(e, t, n = { autoInvoke: !1 }) {
  const o = v.useRef(null), r = kr(e), s = v.useCallback((...i) => {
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
function Ox(e) {
  const t = v.useRef(void 0);
  return v.useEffect(() => {
    t.current = e;
  }, [e]), t.current;
}
function zx() {
  const [e, t] = v.useState(!1);
  return Xi(() => {
    t(typeof window < "u" && !Fx() && "EyeDropper" in window);
  }, []), {
    supported: e,
    open: v.useCallback((n = {}) => e ? new window.EyeDropper().open(n) : Promise.resolve(void 0), [e])
  };
}
function Fx() {
  return navigator.userAgent.includes("OPR");
}
function _x(e, t, n) {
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
function Bx() {
  const [e, t] = v.useState(!1);
  return v.useEffect(() => t(!0), []), e;
}
function Vx(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function Ul(e) {
  return e.current ? e.current.scrollHeight : "auto";
}
function wi(e) {
  return typeof e == "number" && e > 0;
}
function Hx({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    height: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = v.useEffectEvent(() => o?.()), c = v.useEffectEvent(() => n?.()), d = v.useRef(null), [u, f] = v.useState(r ? {} : a), [h, m] = v.useState(r ? "entered" : "exited"), g = (j) => {
    Vn.flushSync(() => f(j));
  }, y = (j) => {
    g((k) => ({
      ...k,
      ...j
    }));
  }, x = (j) => {
    const k = e ?? Vx(j);
    return { transition: `height ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, w = v.useRef(0);
  Dr(() => {
    w.current += 1;
    const j = w.current, k = () => w.current === j;
    e !== 0 && i(), r ? window.requestAnimationFrame(() => {
      !k() || !d.current || (Vn.flushSync(() => m("entering")), y({
        willChange: "height",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !d.current) return;
        const N = Ul(d);
        if (!wi(N)) {
          g({}), m("entered"), c();
          return;
        }
        y({
          ...x(N),
          height: N
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!k() || !d.current) return;
      Vn.flushSync(() => m("exiting"));
      const N = Ul(d);
      if (!wi(N)) {
        g(a), m("exited"), c();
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
        const k = Ul(d);
        k === u.height ? g({}) : y({ height: k }), m("entered"), c();
      } else u.height === 0 && (g(a), m("exited"), c());
  };
  return {
    state: h,
    getCollapseProps: (j) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: Up(d, j?.ref),
      onTransitionEnd: C,
      style: {
        boxSizing: "border-box",
        ...j?.style,
        ...u
      }
    })
  };
}
function qx(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function Wl(e) {
  return e.current ? e.current.scrollWidth : "auto";
}
function Ux({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    width: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = v.useEffectEvent(() => o?.()), c = v.useEffectEvent(() => n?.()), d = v.useRef(null), [u, f] = v.useState(r ? {} : a), [h, m] = v.useState(r ? "entered" : "exited"), g = (j) => {
    Vn.flushSync(() => f(j));
  }, y = (j) => {
    g((k) => ({
      ...k,
      ...j
    }));
  }, x = (j) => {
    const k = e ?? qx(j);
    return { transition: `width ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, w = v.useRef(0);
  Dr(() => {
    w.current += 1;
    const j = w.current, k = () => w.current === j;
    e !== 0 && i(), r ? window.requestAnimationFrame(() => {
      !k() || !d.current || (Vn.flushSync(() => m("entering")), y({
        willChange: "width",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !d.current) return;
        const N = Wl(d);
        if (!wi(N)) {
          g({}), m("entered"), c();
          return;
        }
        y({
          ...x(N),
          width: N
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!k() || !d.current) return;
      Vn.flushSync(() => m("exiting"));
      const N = Wl(d);
      if (!wi(N)) {
        g(a), m("exited"), c();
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
        const k = Wl(d);
        k === u.width ? g({}) : y({ width: k }), m("entered"), c();
      } else u.width === 0 && (g(a), m("exited"), c());
  };
  return {
    state: h,
    getCollapseProps: (j) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: Up(d, j?.ref),
      onTransitionEnd: C,
      style: {
        boxSizing: "border-box",
        ...j?.style,
        ...u
      }
    })
  };
}
function Dh() {
  return typeof process < "u" && process.env, "development";
}
function $h(e) {
  const t = /* @__PURE__ */ new Map();
  return (...n) => {
    const o = JSON.stringify(n);
    if (t.has(o)) return t.get(o);
    const r = e(...n);
    return t.set(o, r), r;
  };
}
function Wx(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
function Ka(e, t = document) {
  const n = t.querySelector(e);
  if (n) return n;
  const o = t.querySelectorAll("*");
  for (let r = 0; r < o.length; r += 1) {
    const s = o[r];
    if (s.shadowRoot) {
      const a = Ka(e, s.shadowRoot);
      if (a) return a;
    }
  }
  return null;
}
function On(e, t = document) {
  const n = [], o = t.querySelectorAll(e);
  n.push(...Array.from(o));
  const r = t.querySelectorAll("*");
  for (let s = 0; s < r.length; s += 1) {
    const a = r[s];
    if (a.shadowRoot) {
      const i = On(e, a.shadowRoot);
      n.push(...i);
    }
  }
  return n;
}
function kn(e) {
  if (!e) return document;
  const t = e.getRootNode();
  return t instanceof ShadowRoot || t instanceof Document ? t : document;
}
function ra(e, t) {
  return typeof e == "boolean" ? e : t.autoContrast;
}
function cf(e) {
  const t = document.createElement("style");
  return t.setAttribute("data-mantine-styles", "inline"), t.innerHTML = "*, *::before, *::after {transition: none !important;}", t.setAttribute("data-mantine-disable-transition", "true"), e && t.setAttribute("nonce", e), document.head.appendChild(t), () => document.querySelectorAll("[data-mantine-disable-transition]").forEach((o) => o.remove());
}
function Kx({ keepTransitions: e } = {}) {
  const t = v.useRef(wc), n = v.useRef(-1), o = v.use(mx), r = gx(), s = v.useRef(r?.());
  if (!o) throw new Error("[@mantine/core] MantineProvider was not found in tree");
  const a = (f) => {
    o.setColorScheme(f), t.current = e ? () => {
    } : cf(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, i = () => {
    o.clearColorScheme(), t.current = e ? () => {
    } : cf(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, c = Mx("light", { getInitialValueInEffect: !1 }), d = o.colorScheme === "auto" ? c : o.colorScheme, u = v.useCallback(() => a(d === "light" ? "dark" : "light"), [a, d]);
  return v.useEffect(() => () => {
    t.current?.(), window.clearTimeout(n.current);
  }, []), {
    colorScheme: o.colorScheme,
    setColorScheme: a,
    clearColorScheme: i,
    toggleColorScheme: u
  };
}
function xi(e, t) {
  return Array.isArray(e) ? [...e].reduce((n, o) => ({
    ...n,
    ...xi(o, t)
  }), {}) : typeof e == "function" ? e(t) : e ?? {};
}
const Gx = {
  transitionDuration: 200,
  transitionTimingFunction: "ease",
  animateOpacity: !0,
  orientation: "vertical",
  keepMounted: !0,
  keepMountedMode: "activity"
}, Oh = be((e) => {
  const { children: t, expanded: n, transitionDuration: o, transitionTimingFunction: r, style: s, onTransitionEnd: a, onTransitionStart: i, animateOpacity: c, keepMounted: d, keepMountedMode: u, ref: f, orientation: h, ...m } = ie("Collapse", Gx, e), g = Nh(), y = ar(), x = Pd(), w = y.respectReducedMotion && x ? 0 : o, C = (h === "horizontal" ? Ux : Hx)({
    expanded: n,
    transitionDuration: w,
    transitionTimingFunction: r,
    onTransitionEnd: a,
    onTransitionStart: i,
    keepMounted: !1
  });
  if (w === 0)
    return d === !0 && (u === "display-none" || g !== "test") ? u === "display-none" ? /* @__PURE__ */ l.jsx(ae, {
      ...m,
      style: {
        ...xi(s, y),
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
  const j = C.state === "exited";
  let k;
  return d === !1 ? k = j ? null : t : d === !0 ? k = u === "display-none" ? t : /* @__PURE__ */ l.jsx(v.Activity, {
    mode: j ? "hidden" : "visible",
    children: t
  }) : k = t, /* @__PURE__ */ l.jsx(ae, {
    ...m,
    ...C.getCollapseProps({
      style: {
        opacity: n || !c ? 1 : 0,
        transition: c ? `opacity ${w}ms ${r}` : "none",
        ...xi(s, y),
        ...d && u === "display-none" && j ? { display: "none" } : {}
      },
      ref: f
    }),
    children: k
  });
});
Oh.displayName = "@mantine/core/Collapse";
const [Yx, ln] = eo("ScrollArea.Root component was not found in tree");
function jo(e, t) {
  const n = v.useEffectEvent(t);
  Xi(() => {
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
function Xx(e) {
  const { style: t, ...n } = e, o = ln(), [r, s] = v.useState(0), [a, i] = v.useState(0), c = !!(r && a);
  return jo(o.scrollbarX, () => {
    const d = o.scrollbarX?.offsetHeight || 0;
    o.onCornerHeightChange(d), i(d);
  }), jo(o.scrollbarY, () => {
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
function Jx(e) {
  const t = ln(), n = !!(t.scrollbarX && t.scrollbarY);
  return t.type !== "scroll" && n ? /* @__PURE__ */ l.jsx(Xx, { ...e }) : null;
}
const Zx = {
  scrollHideDelay: 1e3,
  type: "hover"
};
function zh(e) {
  const { type: t, scrollHideDelay: n, scrollbars: o, getStyles: r, ref: s, ...a } = ie("ScrollAreaRoot", Zx, e), [i, c] = v.useState(null), [d, u] = v.useState(null), [f, h] = v.useState(null), [m, g] = v.useState(null), [y, x] = v.useState(null), [w, C] = v.useState(0), [j, k] = v.useState(0), [N, L] = v.useState(!1), [O, T] = v.useState(!1), D = rt(s, c);
  return /* @__PURE__ */ l.jsx(Yx, {
    value: {
      type: t,
      scrollHideDelay: n,
      scrollArea: i,
      viewport: d,
      onViewportChange: u,
      content: f,
      onContentChange: h,
      scrollbarX: m,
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
    children: /* @__PURE__ */ l.jsx(ae, {
      ...a,
      ref: D,
      __vars: {
        "--sa-corner-width": o !== "xy" ? "0px" : `${w}px`,
        "--sa-corner-height": o !== "xy" ? "0px" : `${j}px`
      }
    })
  });
}
zh.displayName = "@mantine/core/ScrollAreaRoot";
function Fh(e, t) {
  const n = e / t;
  return Number.isNaN(n) ? 0 : n;
}
function tl(e) {
  const t = Fh(e.viewport, e.content), n = e.scrollbar.paddingStart + e.scrollbar.paddingEnd, o = (e.scrollbar.size - n) * t;
  return Math.max(o, 18);
}
function _h(e, t) {
  return (n) => {
    if (e[0] === e[1] || t[0] === t[1]) return t[0];
    const o = (t[1] - t[0]) / (e[1] - e[0]);
    return t[0] + o * (n - e[0]);
  };
}
function Qx(e, [t, n]) {
  return Math.min(n, Math.max(t, e));
}
function df(e, t, n = "ltr") {
  const o = tl(t), r = t.scrollbar.paddingStart + t.scrollbar.paddingEnd, s = t.scrollbar.size - r, a = t.content - t.viewport, i = s - o, c = Qx(e, n === "ltr" ? [0, a] : [a * -1, 0]);
  return _h([0, a], [0, i])(c);
}
function e0(e, t, n, o = "ltr") {
  const r = tl(n), s = r / 2, a = t || s, i = r - a, c = n.scrollbar.paddingStart + a, d = n.scrollbar.size - n.scrollbar.paddingEnd - i, u = n.content - n.viewport, f = o === "ltr" ? [0, u] : [u * -1, 0];
  return _h([c, d], f)(e);
}
function Bh(e, t) {
  return e > 0 && e < t;
}
function co(e) {
  return e ? parseInt(e, 10) : 0;
}
function zo(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return (o) => {
    e?.(o), (n === !1 || !o.defaultPrevented) && t?.(o);
  };
}
const [t0, Vh] = eo("ScrollAreaScrollbar was not found in tree");
function Hh(e) {
  const { sizes: t, hasThumb: n, onThumbChange: o, onThumbPointerUp: r, onThumbPointerDown: s, onThumbPositionChange: a, onDragScroll: i, onWheelScroll: c, onResize: d, ref: u, ...f } = e, h = ln(), [m, g] = v.useState(null), y = rt(u, g), x = v.useRef(null), w = v.useRef(""), { viewport: C } = h, j = t.content - t.viewport, k = v.useEffectEvent(c), N = kr(a), L = el(d, 10), O = (T) => {
    if (x.current) {
      const D = T.clientX - x.current.left, M = T.clientY - x.current.top;
      i({
        x: D,
        y: M
      });
    }
  };
  return v.useEffect(() => {
    const T = (D) => {
      const M = D.target;
      m?.contains(M) && k(D, j);
    };
    return document.addEventListener("wheel", T, { passive: !1 }), () => document.removeEventListener("wheel", T, { passive: !1 });
  }, [
    C,
    m,
    j
  ]), v.useEffect(N, [t, N]), jo(m, L), jo(h.content, L), /* @__PURE__ */ l.jsx(t0, {
    value: {
      scrollbar: m,
      hasThumb: n,
      onThumbChange: kr(o),
      onThumbPointerUp: kr(r),
      onThumbPositionChange: N,
      onThumbPointerDown: kr(s)
    },
    children: /* @__PURE__ */ l.jsx("div", {
      ...f,
      ref: y,
      "data-mantine-scrollbar": !0,
      style: {
        position: "absolute",
        ...f.style
      },
      onPointerDown: zo(e.onPointerDown, (T) => {
        T.preventDefault(), T.button === 0 && (T.target.setPointerCapture(T.pointerId), x.current = m.getBoundingClientRect(), w.current = document.body.style.webkitUserSelect, document.body.style.webkitUserSelect = "none", O(T));
      }),
      onPointerMove: zo(e.onPointerMove, O),
      onPointerUp: zo(e.onPointerUp, (T) => {
        const D = T.target;
        D.hasPointerCapture(T.pointerId) && (T.preventDefault(), D.releasePointerCapture(T.pointerId));
      }),
      onLostPointerCapture: () => {
        document.body.style.webkitUserSelect = w.current, x.current = null;
      }
    })
  });
}
const qh = (e) => {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = ln(), [i, c] = v.useState(), d = v.useRef(null), u = rt(r, d, a.onScrollbarXChange);
  return v.useEffect(() => {
    d.current && c(getComputedStyle(d.current));
  }, [d]), /* @__PURE__ */ l.jsx(Hh, {
    "data-orientation": "horizontal",
    ...s,
    ref: u,
    sizes: t,
    style: {
      ...o,
      "--sa-thumb-width": `${tl(t)}px`
    },
    onThumbPointerDown: (f) => e.onThumbPointerDown(f.x),
    onDragScroll: (f) => e.onDragScroll(f.x),
    onWheelScroll: (f, h) => {
      if (a.viewport) {
        const m = a.viewport.scrollLeft + f.deltaX;
        e.onWheelScroll(m), Bh(m, h) && f.preventDefault();
      }
    },
    onResize: () => {
      d.current && a.viewport && i && n({
        content: a.viewport.scrollWidth,
        viewport: a.viewport.offsetWidth,
        scrollbar: {
          size: d.current.clientWidth,
          paddingStart: co(i.paddingLeft),
          paddingEnd: co(i.paddingRight)
        }
      });
    }
  });
};
qh.displayName = "@mantine/core/ScrollAreaScrollbarX";
function Uh(e) {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = ln(), [i, c] = v.useState(), d = v.useRef(null), u = rt(r, d, a.onScrollbarYChange);
  return v.useEffect(() => {
    d.current && c(window.getComputedStyle(d.current));
  }, []), /* @__PURE__ */ l.jsx(Hh, {
    ...s,
    "data-orientation": "vertical",
    ref: u,
    sizes: t,
    style: {
      "--sa-thumb-height": `${tl(t)}px`,
      ...o
    },
    onThumbPointerDown: (f) => e.onThumbPointerDown(f.y),
    onDragScroll: (f) => e.onDragScroll(f.y),
    onWheelScroll: (f, h) => {
      if (a.viewport) {
        const m = a.viewport.scrollTop + f.deltaY;
        e.onWheelScroll(m), Bh(m, h) && f.preventDefault();
      }
    },
    onResize: () => {
      d.current && a.viewport && i && n({
        content: a.viewport.scrollHeight,
        viewport: a.viewport.offsetHeight,
        scrollbar: {
          size: d.current.clientHeight,
          paddingStart: co(i.paddingTop),
          paddingEnd: co(i.paddingBottom)
        }
      });
    }
  });
}
Uh.displayName = "@mantine/core/ScrollAreaScrollbarY";
function nl(e) {
  const { orientation: t = "vertical", ...n } = e, { dir: o } = Hi(), r = ln(), s = v.useRef(null), a = v.useRef(0), [i, c] = v.useState({
    content: 0,
    viewport: 0,
    scrollbar: {
      size: 0,
      paddingStart: 0,
      paddingEnd: 0
    }
  }), d = Fh(i.viewport, i.content), u = {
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
  }, f = (h, m) => e0(h, a.current, i, m);
  return t === "horizontal" ? /* @__PURE__ */ l.jsx(qh, {
    ...u,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const h = r.viewport.scrollLeft, m = df(h, i, o);
        s.current.style.transform = `translate3d(${m}px, 0, 0)`;
      }
    },
    onWheelScroll: (h) => {
      r.viewport && (r.viewport.scrollLeft = h);
    },
    onDragScroll: (h) => {
      r.viewport && (r.viewport.scrollLeft = f(h, o));
    }
  }) : t === "vertical" ? /* @__PURE__ */ l.jsx(Uh, {
    ...u,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const h = r.viewport.scrollTop, m = df(h, i);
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
nl.displayName = "@mantine/core/ScrollAreaScrollbarVisible";
function Rd(e) {
  const t = ln(), { forceMount: n, ...o } = e, [r, s] = v.useState(!1), a = e.orientation === "horizontal", i = el(() => {
    if (t.viewport) {
      const c = t.viewport.offsetWidth < t.viewport.scrollWidth, d = t.viewport.offsetHeight < t.viewport.scrollHeight;
      s(a ? c : d);
    }
  }, 10);
  return jo(t.viewport, i), jo(t.content, i), n || r ? /* @__PURE__ */ l.jsx(nl, {
    "data-state": r ? "visible" : "hidden",
    ...o
  }) : null;
}
Rd.displayName = "@mantine/core/ScrollAreaScrollbarAuto";
function Wh(e) {
  const { forceMount: t, ...n } = e, o = ln(), [r, s] = v.useState(!1);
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
  }, [o.scrollArea, o.scrollHideDelay]), t || r ? /* @__PURE__ */ l.jsx(Rd, {
    "data-state": r ? "visible" : "hidden",
    ...n
  }) : null;
}
Wh.displayName = "@mantine/core/ScrollAreaScrollbarHover";
function n0(e) {
  const { forceMount: t, ...n } = e, o = ln(), r = e.orientation === "horizontal", [s, a] = v.useState("hidden"), i = el(() => a("idle"), 100);
  return v.useEffect(() => {
    if (s === "idle") {
      const c = window.setTimeout(() => a("hidden"), o.scrollHideDelay);
      return () => window.clearTimeout(c);
    }
  }, [s, o.scrollHideDelay]), v.useEffect(() => {
    const { viewport: c } = o, d = r ? "scrollLeft" : "scrollTop";
    if (c) {
      let u = c[d];
      const f = () => {
        const h = c[d];
        u !== h && (a("scrolling"), i()), u = h;
      };
      return c.addEventListener("scroll", f), () => c.removeEventListener("scroll", f);
    }
  }, [
    o.viewport,
    r,
    i
  ]), t || s !== "hidden" ? /* @__PURE__ */ l.jsx(nl, {
    "data-state": s === "hidden" ? "hidden" : "visible",
    ...n,
    onPointerEnter: zo(e.onPointerEnter, () => a("interacting")),
    onPointerLeave: zo(e.onPointerLeave, () => a("idle"))
  }) : null;
}
function kc(e) {
  const { forceMount: t, ...n } = e, o = ln(), { onScrollbarXEnabledChange: r, onScrollbarYEnabledChange: s } = o, a = e.orientation === "horizontal";
  return v.useEffect(() => (a ? r(!0) : s(!0), () => {
    a ? r(!1) : s(!1);
  }), [
    a,
    r,
    s
  ]), o.type === "hover" ? /* @__PURE__ */ l.jsx(Wh, {
    ...n,
    forceMount: t
  }) : o.type === "scroll" ? /* @__PURE__ */ l.jsx(n0, {
    ...n,
    forceMount: t
  }) : o.type === "auto" ? /* @__PURE__ */ l.jsx(Rd, {
    ...n,
    forceMount: t
  }) : o.type === "always" ? /* @__PURE__ */ l.jsx(nl, { ...n }) : null;
}
kc.displayName = "@mantine/core/ScrollAreaScrollbar";
function o0(e, t = () => {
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
function Kh(e) {
  const { style: t, ref: n, ...o } = e, r = ln(), s = Vh(), { onThumbPositionChange: a } = s, i = rt(n, s.onThumbChange), c = v.useRef(void 0), d = el(() => {
    c.current && (c.current(), c.current = void 0);
  }, 100);
  return v.useEffect(() => {
    const { viewport: u } = r;
    if (u) {
      const f = () => {
        if (d(), !c.current) {
          const h = o0(u, a);
          c.current = h, a();
        }
      };
      return a(), u.addEventListener("scroll", f), () => u.removeEventListener("scroll", f);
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
    onPointerDownCapture: zo(e.onPointerDownCapture, (u) => {
      const f = u.target.getBoundingClientRect(), h = u.clientX - f.left, m = u.clientY - f.top;
      s.onThumbPointerDown({
        x: h,
        y: m
      });
    }),
    onPointerUp: zo(e.onPointerUp, s.onThumbPointerUp)
  });
}
Kh.displayName = "@mantine/core/ScrollAreaThumb";
function Cc(e) {
  const { forceMount: t, ...n } = e, o = Vh();
  return t || o.hasThumb ? /* @__PURE__ */ l.jsx(Kh, { ...n }) : null;
}
Cc.displayName = "@mantine/core/ScrollAreaThumb";
function Gh({ children: e, style: t, ref: n, onWheel: o, ...r }) {
  const s = ln(), a = rt(n, s.onViewportChange), i = (c) => {
    if (o?.(c), s.scrollbarXEnabled && s.viewport && c.shiftKey) {
      const { scrollTop: d, scrollHeight: u, clientHeight: f, scrollWidth: h, clientWidth: m } = s.viewport, g = d < 1, y = d >= u - f - 1;
      h > m && (g || y) && c.stopPropagation();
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
Gh.displayName = "@mantine/core/ScrollAreaViewport";
var Id = {
  root: "m_d57069b5",
  content: "m_b1336c6",
  viewport: "m_c0783ff9",
  viewportInner: "m_f8f631dd",
  scrollbar: "m_c44ba933",
  thumb: "m_d8b5e363",
  corner: "m_21657268"
};
const Yh = {
  scrollHideDelay: 1e3,
  type: "hover",
  scrollbars: "xy"
}, Xh = We((e, { scrollbarSize: t, overscrollBehavior: n, scrollbars: o }) => {
  let r = n;
  return n && o && (o === "x" ? r = `${n} auto` : o === "y" && (r = `auto ${n}`)), { root: {
    "--scrollarea-scrollbar-size": Je(t),
    "--scrollarea-over-scroll-behavior": r
  } };
}), In = be((e) => {
  const t = ie("ScrollArea", Yh, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, scrollbarSize: i, vars: c, type: d, scrollHideDelay: u, viewportProps: f, viewportRef: h, onScrollPositionChange: m, children: g, offsetScrollbars: y, scrollbars: x, onBottomReached: w, onTopReached: C, onLeftReached: j, onRightReached: k, overscrollBehavior: N, startScrollPosition: L, verticalScrollbarPosition: O, attributes: T, ...D } = t, [M, B] = v.useState(!1), [z, _] = v.useState(!1), [$, V] = v.useState(!1), R = v.useRef(!0), E = v.useRef(!1), I = v.useRef(!0), P = v.useRef(!1), F = _e({
    name: "ScrollArea",
    props: t,
    classes: Id,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: T,
    vars: c,
    varsResolver: Xh
  }), H = v.useRef(null), [A, q] = v.useState(null), J = v.useCallback((se) => {
    q((ue) => ue === se ? ue : se);
  }, []), te = Wp([
    h,
    H,
    J
  ]);
  return jo(y === "present" ? A : null, () => {
    const se = H.current;
    se && (_(se.scrollHeight > se.clientHeight), V(se.scrollWidth > se.clientWidth));
  }), Xi(() => {
    L && H.current && H.current.scrollTo({
      left: L.x ?? 0,
      top: L.y ?? 0
    });
  }, []), /* @__PURE__ */ l.jsxs(zh, {
    getStyles: F,
    type: d === "never" ? "always" : d,
    scrollHideDelay: u,
    scrollbars: x,
    ...F("root"),
    ...D,
    children: [
      /* @__PURE__ */ l.jsx(Gh, {
        ...f,
        ...F("viewport", { style: f?.style }),
        ref: te,
        "data-offset-scrollbars": y === !0 ? "xy" : y || void 0,
        "data-scrollbars": x || void 0,
        "data-vertical-scrollbar-position": O || void 0,
        "data-horizontal-hidden": y === "present" && !$ ? "true" : void 0,
        "data-vertical-hidden": y === "present" && !z ? "true" : void 0,
        onScroll: (se) => {
          f?.onScroll?.(se), m?.({
            x: se.currentTarget.scrollLeft,
            y: se.currentTarget.scrollTop
          });
          const { scrollTop: ue, scrollHeight: fe, clientHeight: Ee, scrollLeft: ne, scrollWidth: G, clientWidth: le } = se.currentTarget, me = ue - (fe - Ee) >= -0.8, ve = ue === 0;
          me && !E.current && w?.(), ve && !R.current && C?.(), E.current = me, R.current = ve;
          const ee = ne - (G - le) >= -0.8, K = ne === 0;
          ee && !P.current && k?.(), K && !I.current && j?.(), P.current = ee, I.current = K;
        },
        children: g
      }),
      (x === "xy" || x === "x") && /* @__PURE__ */ l.jsx(kc, {
        ...F("scrollbar"),
        orientation: "horizontal",
        "data-vertical-scrollbar-position": O || void 0,
        "data-hidden": d === "never" || y === "present" && !$ ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => B(!0),
        onMouseLeave: () => B(!1),
        children: /* @__PURE__ */ l.jsx(Cc, { ...F("thumb") })
      }),
      (x === "xy" || x === "y") && /* @__PURE__ */ l.jsx(kc, {
        ...F("scrollbar"),
        orientation: "vertical",
        "data-vertical-scrollbar-position": O || void 0,
        "data-hidden": d === "never" || y === "present" && !z ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => B(!0),
        onMouseLeave: () => B(!1),
        children: /* @__PURE__ */ l.jsx(Cc, { ...F("thumb") })
      }),
      /* @__PURE__ */ l.jsx(Jx, {
        ...F("corner"),
        "data-vertical-scrollbar-position": O || void 0,
        "data-hovered": M || void 0,
        "data-hidden": d === "never" || void 0
      })
    ]
  });
});
In.displayName = "@mantine/core/ScrollArea";
const Ad = be((e) => {
  const { children: t, classNames: n, styles: o, scrollbarSize: r, scrollHideDelay: s, type: a, dir: i, offsetScrollbars: c, overscrollBehavior: d, viewportRef: u, onScrollPositionChange: f, unstyled: h, variant: m, viewportProps: g, scrollbars: y, style: x, vars: w, onBottomReached: C, onTopReached: j, startScrollPosition: k, verticalScrollbarPosition: N, onOverflowChange: L, ...O } = ie("ScrollAreaAutosize", Yh, e), T = v.useRef(null), [D, M] = v.useState(null), B = v.useCallback((R) => {
    M((E) => E === R ? E : R);
  }, []), z = Wp([
    u,
    T,
    B
  ]), _ = v.useRef(!1), $ = v.useRef(!1), V = v.useEffectEvent(() => {
    const R = T.current;
    if (!R || !L) return;
    const E = R.scrollHeight > R.clientHeight;
    E !== _.current && ($.current ? L(E) : ($.current = !0, E && L(!0)), _.current = E);
  });
  return jo(L ? D : null, V), /* @__PURE__ */ l.jsx(ae, {
    ...O,
    variant: m,
    style: [{
      display: "flex",
      overflow: "hidden"
    }, x],
    children: /* @__PURE__ */ l.jsx(ae, {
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
      children: /* @__PURE__ */ l.jsx(In, {
        classNames: n,
        styles: o,
        scrollHideDelay: s,
        scrollbarSize: r,
        type: a,
        dir: i,
        offsetScrollbars: c,
        overscrollBehavior: d,
        viewportRef: z,
        onScrollPositionChange: f,
        unstyled: h,
        variant: m,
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
In.classes = Id;
In.varsResolver = Xh;
Ad.displayName = "@mantine/core/ScrollAreaAutosize";
Ad.classes = Id;
In.Autosize = Ad;
const r0 = {
  duration: 100,
  transition: "fade"
};
function uf(e, t) {
  return {
    ...r0,
    ...t,
    ...e
  };
}
const [s0, to] = eo("ModalBase component was not found in tree");
function a0({ opened: e, transitionDuration: t }) {
  const [n, o] = v.useState(e), r = v.useRef(-1), s = Pd() ? 0 : t;
  return v.useEffect(() => (e ? (o(!0), window.clearTimeout(r.current)) : s === 0 ? o(!1) : r.current = window.setTimeout(() => o(!1), s), () => window.clearTimeout(r.current)), [e, s]), n;
}
function i0({ id: e, transitionProps: t, opened: n, trapFocus: o, closeOnEscape: r, onClose: s, returnFocus: a, handledEscapeEvents: i }) {
  const c = an(e), [d, u] = v.useState(!1), [f, h] = v.useState(!1), m = typeof t?.duration == "number" ? t?.duration : 200, g = a0({
    opened: n,
    transitionDuration: m
  });
  return Ax("keydown", (y) => {
    y.key === "Escape" && r && !y.isComposing && n && !i?.has(y) && y.target?.getAttribute("data-mantine-stop-propagation") !== "true" && (i?.add(y), s());
  }, { capture: !0 }), bb({
    opened: n,
    shouldReturnFocus: o && a
  }), {
    _id: c,
    titleMounted: d,
    bodyMounted: f,
    shouldLockScroll: g,
    setTitleMounted: u,
    setBodyMounted: h
  };
}
var Cn = function() {
  return Cn = Object.assign || function(t) {
    for (var n, o = 1, r = arguments.length; o < r; o++) {
      n = arguments[o];
      for (var s in n) Object.prototype.hasOwnProperty.call(n, s) && (t[s] = n[s]);
    }
    return t;
  }, Cn.apply(this, arguments);
};
function Jh(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
function l0(e, t, n) {
  if (n || arguments.length === 2) for (var o = 0, r = t.length, s; o < r; o++)
    (s || !(o in t)) && (s || (s = Array.prototype.slice.call(t, 0, o)), s[o] = t[o]);
  return e.concat(s || Array.prototype.slice.call(t));
}
var Ga = "right-scroll-bar-position", Ya = "width-before-scroll-bar", c0 = "with-scroll-bars-hidden", d0 = "--removed-body-scroll-bar-size";
function Kl(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function u0(e, t) {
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
var f0 = typeof window < "u" ? v.useLayoutEffect : v.useEffect, ff = /* @__PURE__ */ new WeakMap();
function p0(e, t) {
  var n = u0(null, function(o) {
    return e.forEach(function(r) {
      return Kl(r, o);
    });
  });
  return f0(function() {
    var o = ff.get(n);
    if (o) {
      var r = new Set(o), s = new Set(e), a = n.current;
      r.forEach(function(i) {
        s.has(i) || Kl(i, null);
      }), s.forEach(function(i) {
        r.has(i) || Kl(i, a);
      });
    }
    ff.set(n, e);
  }, [e]), n;
}
function h0(e) {
  return e;
}
function m0(e, t) {
  t === void 0 && (t = h0);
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
function g0(e) {
  e === void 0 && (e = {});
  var t = m0(null);
  return t.options = Cn({ async: !0, ssr: !1 }, e), t;
}
var Zh = function(e) {
  var t = e.sideCar, n = Jh(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var o = t.read();
  if (!o)
    throw new Error("Sidecar medium not found");
  return v.createElement(o, Cn({}, n));
};
Zh.isSideCarExport = !0;
function v0(e, t) {
  return e.useMedium(t), Zh;
}
var Qh = g0(), Gl = function() {
}, ol = v.forwardRef(function(e, t) {
  var n = v.useRef(null), o = v.useState({
    onScrollCapture: Gl,
    onWheelCapture: Gl,
    onTouchMoveCapture: Gl
  }), r = o[0], s = o[1], a = e.forwardProps, i = e.children, c = e.className, d = e.removeScrollBar, u = e.enabled, f = e.shards, h = e.sideCar, m = e.noRelative, g = e.noIsolation, y = e.inert, x = e.allowPinchZoom, w = e.as, C = w === void 0 ? "div" : w, j = e.gapMode, k = Jh(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), N = h, L = p0([n, t]), O = Cn(Cn({}, k), r);
  return v.createElement(
    v.Fragment,
    null,
    u && v.createElement(N, { sideCar: Qh, removeScrollBar: d, shards: f, noRelative: m, noIsolation: g, inert: y, setCallbacks: s, allowPinchZoom: !!x, lockRef: n, gapMode: j }),
    a ? v.cloneElement(v.Children.only(i), Cn(Cn({}, O), { ref: L })) : v.createElement(C, Cn({}, O, { className: c, ref: L }), i)
  );
});
ol.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
ol.classNames = {
  fullWidth: Ya,
  zeroRight: Ga
};
var y0 = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function b0() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = y0();
  return t && e.setAttribute("nonce", t), e;
}
function w0(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function x0(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var j0 = function() {
  var e = 0, t = null;
  return {
    add: function(n) {
      e == 0 && (t = b0()) && (w0(t, n), x0(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, S0 = function() {
  var e = j0();
  return function(t, n) {
    v.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && n]);
  };
}, em = function() {
  var e = S0(), t = function(n) {
    var o = n.styles, r = n.dynamic;
    return e(o, r), null;
  };
  return t;
}, k0 = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, Yl = function(e) {
  return parseInt(e || "", 10) || 0;
}, C0 = function(e) {
  var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], o = t[e === "padding" ? "paddingTop" : "marginTop"], r = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [Yl(n), Yl(o), Yl(r)];
}, E0 = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return k0;
  var t = C0(e), n = document.documentElement.clientWidth, o = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, o - n + t[2] - t[0])
  };
}, N0 = em(), Pr = "data-scroll-locked", P0 = function(e, t, n, o) {
  var r = e.left, s = e.top, a = e.right, i = e.gap;
  return n === void 0 && (n = "margin"), `
  .`.concat(c0, ` {
   overflow: hidden `).concat(o, `;
   padding-right: `).concat(i, "px ").concat(o, `;
  }
  body[`).concat(Pr, `] {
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
  
  .`).concat(Ga, ` {
    right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(Ya, ` {
    margin-right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(Ga, " .").concat(Ga, ` {
    right: 0 `).concat(o, `;
  }
  
  .`).concat(Ya, " .").concat(Ya, ` {
    margin-right: 0 `).concat(o, `;
  }
  
  body[`).concat(Pr, `] {
    `).concat(d0, ": ").concat(i, `px;
  }
`);
}, pf = function() {
  var e = parseInt(document.body.getAttribute(Pr) || "0", 10);
  return isFinite(e) ? e : 0;
}, T0 = function() {
  v.useEffect(function() {
    return document.body.setAttribute(Pr, (pf() + 1).toString()), function() {
      var e = pf() - 1;
      e <= 0 ? document.body.removeAttribute(Pr) : document.body.setAttribute(Pr, e.toString());
    };
  }, []);
}, M0 = function(e) {
  var t = e.noRelative, n = e.noImportant, o = e.gapMode, r = o === void 0 ? "margin" : o;
  T0();
  var s = v.useMemo(function() {
    return E0(r);
  }, [r]);
  return v.createElement(N0, { styles: P0(s, !t, r, n ? "" : "!important") });
}, Ec = !1;
if (typeof window < "u")
  try {
    var Ta = Object.defineProperty({}, "passive", {
      get: function() {
        return Ec = !0, !0;
      }
    });
    window.addEventListener("test", Ta, Ta), window.removeEventListener("test", Ta, Ta);
  } catch {
    Ec = !1;
  }
var gr = Ec ? { passive: !1 } : !1, R0 = function(e) {
  return e.tagName === "TEXTAREA";
}, tm = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var n = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    n[t] !== "hidden" && // contains scroll inside self
    !(n.overflowY === n.overflowX && !R0(e) && n[t] === "visible")
  );
}, I0 = function(e) {
  return tm(e, "overflowY");
}, A0 = function(e) {
  return tm(e, "overflowX");
}, hf = function(e, t) {
  var n = t.ownerDocument, o = t;
  do {
    typeof ShadowRoot < "u" && o instanceof ShadowRoot && (o = o.host);
    var r = nm(e, o);
    if (r) {
      var s = om(e, o), a = s[1], i = s[2];
      if (a > i)
        return !0;
    }
    o = o.parentNode;
  } while (o && o !== n.body);
  return !1;
}, L0 = function(e) {
  var t = e.scrollTop, n = e.scrollHeight, o = e.clientHeight;
  return [
    t,
    n,
    o
  ];
}, D0 = function(e) {
  var t = e.scrollLeft, n = e.scrollWidth, o = e.clientWidth;
  return [
    t,
    n,
    o
  ];
}, nm = function(e, t) {
  return e === "v" ? I0(t) : A0(t);
}, om = function(e, t) {
  return e === "v" ? L0(t) : D0(t);
}, $0 = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, O0 = function(e, t, n, o, r) {
  var s = $0(e, window.getComputedStyle(t).direction), a = s * o, i = n.target, c = t.contains(i), d = !1, u = a > 0, f = 0, h = 0;
  do {
    if (!i)
      break;
    var m = om(e, i), g = m[0], y = m[1], x = m[2], w = y - x - s * g;
    (g || w) && nm(e, i) && (f += w, h += g);
    var C = i.parentNode;
    i = C && C.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? C.host : C;
  } while (
    // portaled content
    !c && i !== document.body || // self content
    c && (t.contains(i) || t === i)
  );
  return (u && Math.abs(f) < 1 || !u && Math.abs(h) < 1) && (d = !0), d;
}, Ma = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, mf = function(e) {
  return [e.deltaX, e.deltaY];
}, gf = function(e) {
  return e && "current" in e ? e.current : e;
}, z0 = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, F0 = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, _0 = 0, vr = [];
function B0(e) {
  var t = v.useRef([]), n = v.useRef([0, 0]), o = v.useRef(), r = v.useState(_0++)[0], s = v.useState(em)[0], a = v.useRef(e);
  v.useEffect(function() {
    a.current = e;
  }, [e]), v.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(r));
      var y = l0([e.lockRef.current], (e.shards || []).map(gf), !0).filter(Boolean);
      return y.forEach(function(x) {
        return x.classList.add("allow-interactivity-".concat(r));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(r)), y.forEach(function(x) {
          return x.classList.remove("allow-interactivity-".concat(r));
        });
      };
    }
  }, [e.inert, e.lockRef.current, e.shards]);
  var i = v.useCallback(function(y, x) {
    if ("touches" in y && y.touches.length === 2 || y.type === "wheel" && y.ctrlKey)
      return !a.current.allowPinchZoom;
    var w = Ma(y), C = n.current, j = "deltaX" in y ? y.deltaX : C[0] - w[0], k = "deltaY" in y ? y.deltaY : C[1] - w[1], N, L = y.target, O = Math.abs(j) > Math.abs(k) ? "h" : "v";
    if ("touches" in y && O === "h" && L.type === "range")
      return !1;
    var T = window.getSelection(), D = T && T.anchorNode, M = D ? D === L || D.contains(L) : !1;
    if (M)
      return !1;
    var B = hf(O, L);
    if (!B)
      return !0;
    if (B ? N = O : (N = O === "v" ? "h" : "v", B = hf(O, L)), !B)
      return !1;
    if (!o.current && "changedTouches" in y && (j || k) && (o.current = N), !N)
      return !0;
    var z = o.current || N;
    return O0(z, x, y, z === "h" ? j : k);
  }, []), c = v.useCallback(function(y) {
    var x = y;
    if (!(!vr.length || vr[vr.length - 1] !== s)) {
      var w = "deltaY" in x ? mf(x) : Ma(x), C = t.current.filter(function(N) {
        return N.name === x.type && (N.target === x.target || x.target === N.shadowParent) && z0(N.delta, w);
      })[0];
      if (C && C.should) {
        x.cancelable && x.preventDefault();
        return;
      }
      if (!C) {
        var j = (a.current.shards || []).map(gf).filter(Boolean).filter(function(N) {
          return N.contains(x.target);
        }), k = j.length > 0 ? i(x, j[0]) : !a.current.noIsolation;
        k && x.cancelable && x.preventDefault();
      }
    }
  }, []), d = v.useCallback(function(y, x, w, C) {
    var j = { name: y, delta: x, target: w, should: C, shadowParent: V0(w) };
    t.current.push(j), setTimeout(function() {
      t.current = t.current.filter(function(k) {
        return k !== j;
      });
    }, 1);
  }, []), u = v.useCallback(function(y) {
    n.current = Ma(y), o.current = void 0;
  }, []), f = v.useCallback(function(y) {
    d(y.type, mf(y), y.target, i(y, e.lockRef.current));
  }, []), h = v.useCallback(function(y) {
    d(y.type, Ma(y), y.target, i(y, e.lockRef.current));
  }, []);
  v.useEffect(function() {
    return vr.push(s), e.setCallbacks({
      onScrollCapture: f,
      onWheelCapture: f,
      onTouchMoveCapture: h
    }), document.addEventListener("wheel", c, gr), document.addEventListener("touchmove", c, gr), document.addEventListener("touchstart", u, gr), function() {
      vr = vr.filter(function(y) {
        return y !== s;
      }), document.removeEventListener("wheel", c, gr), document.removeEventListener("touchmove", c, gr), document.removeEventListener("touchstart", u, gr);
    };
  }, []);
  var m = e.removeScrollBar, g = e.inert;
  return v.createElement(
    v.Fragment,
    null,
    g ? v.createElement(s, { styles: F0(r) }) : null,
    m ? v.createElement(M0, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function V0(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const H0 = v0(Qh, B0);
var rm = v.forwardRef(function(e, t) {
  return v.createElement(ol, Cn({}, e, { ref: t, sideCar: H0 }));
});
rm.classNames = ol.classNames;
function sm({ keepMounted: e, keepMountedMode: t = "activity", opened: n, onClose: o, id: r, transitionProps: s, onExitTransitionEnd: a, onEnterTransitionEnd: i, trapFocus: c, closeOnEscape: d, returnFocus: u, closeOnClickOutside: f, withinPortal: h, portalProps: m, lockScroll: g, children: y, zIndex: x, shadow: w, padding: C, __vars: j, unstyled: k, removeScrollProps: N, __handledEscapeEvents: L, ...O }) {
  const { _id: T, titleMounted: D, bodyMounted: M, shouldLockScroll: B, setTitleMounted: z, setBodyMounted: _ } = i0({
    id: r,
    transitionProps: s,
    opened: n,
    trapFocus: c,
    closeOnEscape: d,
    onClose: o,
    returnFocus: u,
    handledEscapeEvents: L
  }), { key: $, ...V } = N || {};
  return /* @__PURE__ */ l.jsx(ci, {
    ...m,
    withinPortal: h,
    children: /* @__PURE__ */ l.jsx(s0, {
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
        getTitleId: () => `${T}-title`,
        getBodyId: () => `${T}-body`,
        titleMounted: D,
        bodyMounted: M,
        setTitleMounted: z,
        setBodyMounted: _,
        trapFocus: c,
        closeOnEscape: d,
        zIndex: x,
        unstyled: k
      },
      children: /* @__PURE__ */ l.jsx(rm, {
        enabled: B && g,
        ...V,
        children: /* @__PURE__ */ l.jsx(ae, {
          ...O,
          id: T,
          __vars: {
            ...j,
            "--mb-z-index": (x || nr("modal")).toString(),
            "--mb-shadow": vx(w),
            "--mb-padding": qt(C)
          },
          children: y
        })
      }, $)
    })
  });
}
sm.displayName = "@mantine/core/ModalBase";
function q0() {
  const e = to();
  return v.useEffect(() => (e.setBodyMounted(!0), () => e.setBodyMounted(!1)), []), e.getBodyId();
}
var $r = {
  title: "m_615af6c9",
  header: "m_b5489c3c",
  inner: "m_60c222c7",
  content: "m_fd1ab0aa",
  close: "m_606cb269",
  body: "m_5df29311"
};
function am({ className: e, ...t }) {
  const n = q0(), o = to();
  return /* @__PURE__ */ l.jsx(ae, {
    id: n,
    className: Yn({ [$r.body]: !o.unstyled }, e),
    ...t
  });
}
am.displayName = "@mantine/core/ModalBaseBody";
function im({ className: e, onClick: t, ...n }) {
  const o = to();
  return /* @__PURE__ */ l.jsx(Ji, {
    ...n,
    onClick: (r) => {
      o.onClose(), t?.(r);
    },
    className: Yn({ [$r.close]: !o.unstyled }, e),
    unstyled: o.unstyled
  });
}
im.displayName = "@mantine/core/ModalBaseCloseButton";
function lm({ transitionProps: e, className: t, innerProps: n, onKeyDown: o, style: r, ref: s, ...a }) {
  const i = to();
  return /* @__PURE__ */ l.jsx(gi, {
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
      className: Yn({ [$r.inner]: !i.unstyled }, n.className),
      children: /* @__PURE__ */ l.jsx(wb, {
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
          className: Yn({ [$r.content]: !i.unstyled }, t),
          unstyled: i.unstyled,
          children: a.children
        })
      })
    })
  });
}
lm.displayName = "@mantine/core/ModalBaseContent";
function cm({ className: e, ...t }) {
  const n = to();
  return /* @__PURE__ */ l.jsx(ae, {
    component: "header",
    className: Yn({ [$r.header]: !n.unstyled }, e),
    ...t
  });
}
cm.displayName = "@mantine/core/ModalBaseHeader";
const U0 = {
  duration: 200,
  timingFunction: "ease",
  transition: "fade"
};
function W0(e) {
  const t = to();
  return {
    ...U0,
    ...t.transitionProps,
    ...e
  };
}
function dm({ onClick: e, transitionProps: t, style: n, visible: o, ...r }) {
  const s = to(), a = W0(t);
  return /* @__PURE__ */ l.jsx(gi, {
    mounted: o !== void 0 ? o : s.opened,
    ...a,
    transition: "fade",
    children: (i) => /* @__PURE__ */ l.jsx(xb, {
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
dm.displayName = "@mantine/core/ModalBaseOverlay";
function K0() {
  const e = to();
  return v.useEffect(() => (e.setTitleMounted(!0), () => e.setTitleMounted(!1)), []), e.getTitleId();
}
function um({ className: e, ...t }) {
  const n = K0(), o = to();
  return /* @__PURE__ */ l.jsx(ae, {
    component: "h2",
    className: Yn({ [$r.title]: !o.unstyled }, e),
    id: n,
    ...t
  });
}
um.displayName = "@mantine/core/ModalBaseTitle";
function G0({ children: e }) {
  return /* @__PURE__ */ l.jsx(l.Fragment, { children: e });
}
const Y0 = {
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
var fm = { root: "m_8bffd616" };
const Fo = Ph((e) => {
  const t = ie("Flex", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, gap: c, rowGap: d, columnGap: u, align: f, justify: h, wrap: m, direction: g, attributes: y, ...x } = t, w = _e({
    name: "Flex",
    classes: fm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i
  }), C = ar(), j = Th(), k = yx({
    styleProps: {
      gap: c,
      rowGap: d,
      columnGap: u,
      align: f,
      justify: h,
      wrap: m,
      direction: g
    },
    theme: C,
    data: Y0
  }), N = bx(), L = N && k.hasResponsiveStyles ? wx(k.styles, k.media) : j;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [k.hasResponsiveStyles && /* @__PURE__ */ l.jsx(Td, {
    selector: `.${L}`,
    styles: k.styles,
    media: k.media,
    deduplicate: N
  }), /* @__PURE__ */ l.jsx(ae, {
    ...w("root", {
      className: L,
      style: Md(k.inlineStyles)
    }),
    ...x
  })] });
});
Fo.classes = fm;
Fo.displayName = "@mantine/core/Flex";
function X0(e, t) {
  if (!t || !e) return !1;
  let n = t.parentNode;
  for (; n != null; ) {
    if (n === e) return !0;
    n = n.parentNode;
  }
  return !1;
}
function J0({ target: e, parent: t, ref: n, displayAfterTransitionEnd: o, onTransitionStart: r, onTransitionEnd: s }) {
  const a = v.useRef(-1), i = v.useRef(e), [c, d] = v.useState(!1), [u, f] = v.useState(typeof o == "boolean" ? o : !1), h = () => {
    if (!e || !t || !n.current) return;
    const x = e.getBoundingClientRect(), w = t.getBoundingClientRect(), C = t.offsetWidth === 0 ? 1 : w.width / t.offsetWidth, j = t.offsetHeight === 0 ? 1 : w.height / t.offsetHeight, k = window.getComputedStyle(e), N = window.getComputedStyle(t), L = co(k.borderTopWidth) + co(N.borderTopWidth), O = co(k.borderLeftWidth) + co(N.borderLeftWidth), T = {
      top: (x.top - w.top) / j - L,
      left: (x.left - w.left) / C - O,
      width: x.width / C,
      height: x.height / j
    };
    n.current.style.transform = `translateY(${T.top}px) translateX(${T.left}px)`, n.current.style.width = `${T.width}px`, n.current.style.height = `${T.height}px`;
  }, m = () => {
    window.clearTimeout(a.current), n.current && (n.current.style.transitionDuration = "0ms"), h(), a.current = window.setTimeout(() => {
      n.current && (n.current.style.transitionDuration = "");
    }, 30);
  }, g = v.useRef(null), y = v.useRef(null);
  return v.useEffect(() => {
    if (c && i.current !== e && r && r(), i.current = e, h(), e)
      return g.current = new ResizeObserver(m), g.current.observe(e), t && (y.current = new ResizeObserver(m), y.current.observe(t)), () => {
        g.current?.disconnect(), y.current?.disconnect();
      };
  }, [t, e]), v.useEffect(() => {
    if (t) {
      const x = (w) => {
        X0(w.target, t) && (m(), f(!1));
      };
      return t.addEventListener("transitionend", x), () => {
        t.removeEventListener("transitionend", x);
      };
    }
  }, [t]), v.useEffect(() => {
    if (n.current && s) {
      const x = (w) => {
        w.propertyName === "transform" && s();
      };
      return n.current.addEventListener("transitionend", x), () => {
        n.current?.removeEventListener("transitionend", x);
      };
    }
  }, [s]), $x(() => {
    Dh() !== "test" && d(!0);
  }, 20, { autoInvoke: !0 }), _x((x) => {
    x.forEach((w) => {
      w.type === "attributes" && w.attributeName === "dir" && m();
    });
  }, {
    attributes: !0,
    attributeFilter: ["dir"]
  }, () => document.documentElement), {
    initialized: c,
    hidden: u
  };
}
var pm = { root: "m_96b553a6" };
const hm = We((e, { transitionDuration: t }, { shouldReduceMotion: n }) => ({ root: { "--transition-duration": e.respectReducedMotion && n ? "0ms" : typeof t == "number" ? `${t}ms` : t || "150ms" } })), rl = be((e) => {
  const t = ie("FloatingIndicator", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, target: c, parent: d, transitionDuration: u, mod: f, displayAfterTransitionEnd: h, onTransitionStart: m, onTransitionEnd: g, attributes: y, ref: x, ...w } = t, C = Pd(), j = _e({
    name: "FloatingIndicator",
    classes: pm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i,
    varsResolver: hm,
    stylesCtx: { shouldReduceMotion: C }
  }), k = v.useRef(null), { initialized: N, hidden: L } = J0({
    target: c,
    parent: d,
    ref: k,
    displayAfterTransitionEnd: h,
    onTransitionStart: m,
    onTransitionEnd: g
  }), O = rt(x, k);
  return !c || !d ? null : /* @__PURE__ */ l.jsx(ae, {
    ref: O,
    mod: [{
      initialized: N,
      hidden: L
    }, f],
    ...j("root"),
    ...w
  });
});
rl.displayName = "@mantine/core/FloatingIndicator";
rl.classes = pm;
rl.varsResolver = hm;
const [Z0, Ld] = eo("Accordion component was not found in the tree"), [Q0, mm] = eo("Accordion.Item component was not found in the tree");
var sa = {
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
const Dd = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, chevron: a, icon: i, onClick: c, onKeyDown: d, children: u, disabled: f, mod: h, ...m } = ie("AccordionControl", null, e), { value: g } = mm(), y = Ld(), x = y.isItemActive(g), w = typeof y.order == "number", C = `h${y.order}`, j = /* @__PURE__ */ l.jsxs(Pn, {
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
        disabled: f
      },
      h
    ],
    onClick: (k) => {
      c?.(k), y.onChange(g);
    },
    type: "button",
    disabled: f,
    "aria-expanded": x,
    "aria-controls": y.getRegionId(g),
    id: y.getControlId(g),
    onKeyDown: Kp({
      siblingSelector: "[data-accordion-control]",
      parentSelector: "[data-accordion]",
      activateOnFocus: !1,
      loop: y.loop,
      orientation: "vertical",
      onKeyDown: d
    }),
    ...m,
    children: [
      /* @__PURE__ */ l.jsx(ae, {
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
      /* @__PURE__ */ l.jsx("span", {
        ...y.getStyles("label", {
          classNames: t,
          styles: r
        }),
        children: u
      }),
      i && /* @__PURE__ */ l.jsx(ae, {
        component: "span",
        mod: { "chevron-position": y.chevronPosition },
        ...y.getStyles("icon", {
          classNames: t,
          styles: r
        }),
        children: i
      })
    ]
  });
  return w ? /* @__PURE__ */ l.jsx(C, {
    ...y.getStyles("itemTitle", {
      classNames: t,
      styles: r
    }),
    children: j
  }) : j;
});
Dd.displayName = "@mantine/core/AccordionControl";
Dd.classes = sa;
const $d = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, value: a, mod: i, ...c } = ie("AccordionItem", null, e), d = Ld();
  return /* @__PURE__ */ l.jsx(Q0, {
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
$d.displayName = "@mantine/core/AccordionItem";
$d.classes = sa;
const Od = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, keepMounted: i, keepMountedMode: c, ...d } = ie("AccordionPanel", null, e), { value: u } = mm(), f = Ld();
  return /* @__PURE__ */ l.jsx(Oh, {
    ...f.getStyles("panel", {
      className: n,
      classNames: t,
      style: o,
      styles: r
    }),
    expanded: f.isItemActive(u),
    transitionDuration: f.transitionDuration ?? 200,
    role: "region",
    id: f.getRegionId(u),
    "aria-labelledby": f.getControlId(u),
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
Od.displayName = "@mantine/core/AccordionPanel";
Od.classes = sa;
const ej = {
  multiple: !1,
  loop: !0,
  disableChevronRotation: !1,
  disableCollapse: !1,
  chevronPosition: "right",
  variant: "default",
  chevronSize: "auto",
  chevronIconSize: 16,
  keepMountedMode: "activity"
}, gm = We((e, { transitionDuration: t, chevronSize: n, radius: o }) => ({ root: {
  "--accordion-transition-duration": t === void 0 ? void 0 : `${t}ms`,
  "--accordion-chevron-size": n === void 0 ? void 0 : Je(n),
  "--accordion-radius": o === void 0 ? void 0 : Dt(o)
} })), De = No((e) => {
  const t = ie("Accordion", ej, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: c, multiple: d, value: u, defaultValue: f, onChange: h, id: m, loop: g, transitionDuration: y, disableChevronRotation: x, disableCollapse: w, chevronPosition: C, chevronSize: j, order: k, chevron: N, variant: L, radius: O, chevronIconSize: T, attributes: D, keepMounted: M, keepMountedMode: B, ...z } = t, _ = an(m), [$, V] = wt({
    value: u,
    defaultValue: f,
    finalValue: d ? [] : null,
    onChange: h
  }), R = (P) => Array.isArray($) ? $.includes(P) : P === $, E = (P) => {
    if (!Array.isArray($) && w && P === $) return;
    const F = Array.isArray($) ? $.includes(P) ? $.filter((H) => H !== P) : [...$, P] : P === $ ? null : P;
    V(F);
  }, I = _e({
    name: "Accordion",
    classes: sa,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: D,
    vars: i,
    varsResolver: gm
  });
  return /* @__PURE__ */ l.jsx(Z0, {
    value: {
      isItemActive: R,
      onChange: E,
      getControlId: bi(`${_}-control`, "Accordion.Item component was rendered with invalid value or without value"),
      getRegionId: bi(`${_}-panel`, "Accordion.Item component was rendered with invalid value or without value"),
      chevron: N === null ? null : N || /* @__PURE__ */ l.jsx(Gp, { size: T }),
      transitionDuration: y,
      disableChevronRotation: x,
      chevronPosition: C,
      order: k,
      loop: g,
      getStyles: I,
      variant: L,
      unstyled: a,
      keepMounted: M,
      keepMountedMode: B
    },
    children: /* @__PURE__ */ l.jsx(ae, {
      ...I("root"),
      id: _,
      ...z,
      variant: L,
      "data-accordion": !0,
      children: c
    })
  });
});
De.classes = sa;
De.varsResolver = gm;
De.displayName = "@mantine/core/Accordion";
De.Item = $d;
De.Panel = Od;
De.Control = Dd;
De.Chevron = Gp;
var vm = {
  root: "m_66836ed3",
  wrapper: "m_a5d60502",
  body: "m_667c2793",
  title: "m_6a03f287",
  label: "m_698f4f23",
  icon: "m_667f2a6a",
  message: "m_7fa78076",
  closeButton: "m_87f54839"
};
const ym = We((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
  const s = e.variantColorResolver({
    color: n || e.primaryColor,
    theme: e,
    variant: o || "light",
    autoContrast: r
  });
  return { root: {
    "--alert-radius": t === void 0 ? void 0 : Dt(t),
    "--alert-bg": n || o ? s.background : void 0,
    "--alert-color": s.color,
    "--alert-bd": n || o ? s.border : void 0
  } };
}), aa = be((e) => {
  const t = ie("Alert", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, radius: c, color: d, title: u, children: f, id: h, icon: m, withCloseButton: g, onClose: y, closeButtonLabel: x, variant: w, autoContrast: C, role: j, attributes: k, ...N } = t, L = _e({
    name: "Alert",
    classes: vm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    vars: i,
    varsResolver: ym
  }), O = an(h), T = u && `${O}-title` || void 0, D = `${O}-body`;
  return /* @__PURE__ */ l.jsx(ae, {
    id: O,
    ...L("root", { variant: w }),
    variant: w,
    ...N,
    role: j || "alert",
    "aria-describedby": f ? D : void 0,
    "aria-labelledby": u ? T : void 0,
    children: /* @__PURE__ */ l.jsxs("div", {
      ...L("wrapper"),
      children: [
        m && /* @__PURE__ */ l.jsx("div", {
          ...L("icon"),
          children: m
        }),
        /* @__PURE__ */ l.jsxs("div", {
          ...L("body"),
          children: [u && /* @__PURE__ */ l.jsx("div", {
            ...L("title"),
            "data-with-close-button": g || void 0,
            children: /* @__PURE__ */ l.jsx("span", {
              id: T,
              ...L("label"),
              children: u
            })
          }), f && /* @__PURE__ */ l.jsx("div", {
            id: D,
            ...L("message"),
            "data-variant": w,
            children: f
          })]
        }),
        g && /* @__PURE__ */ l.jsx(Ji, {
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
aa.classes = vm;
aa.varsResolver = ym;
aa.displayName = "@mantine/core/Alert";
function bm(e) {
  return typeof e == "string" ? {
    value: e,
    label: e
  } : typeof e == "object" && "value" in e && !("label" in e) ? {
    value: e.value,
    label: `${e.value}`,
    disabled: e.disabled
  } : typeof e == "object" && "group" in e ? {
    group: e.group,
    items: e.items.map((t) => bm(t))
  } : typeof e == "number" || typeof e == "bigint" || typeof e == "boolean" ? {
    value: e,
    label: `${e}`
  } : e;
}
function wm(e) {
  return e ? e.map((t) => bm(t)) : [];
}
function xm(e) {
  return e.reduce((t, n) => "group" in n ? {
    ...t,
    ...xm(n.items)
  } : (t[`${n.value}`] = n, t), {});
}
var Ct = {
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
const tj = { error: null }, jm = We((e, { size: t, color: n }) => ({ chevron: {
  "--combobox-chevron-size": Ze(t, "combobox-chevron-size"),
  "--combobox-chevron-color": n ? gt(n, e) : void 0
} })), ia = be((e) => {
  const t = ie("ComboboxChevron", tj, e), { size: n, error: o, style: r, className: s, classNames: a, styles: i, unstyled: c, vars: d, attributes: u, mod: f, ...h } = t, m = _e({
    name: "ComboboxChevron",
    classes: Ct,
    props: t,
    style: r,
    className: s,
    classNames: a,
    styles: i,
    unstyled: c,
    vars: d,
    varsResolver: jm,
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
ia.classes = Ct;
ia.varsResolver = jm;
ia.displayName = "@mantine/core/ComboboxChevron";
const [nj, Jt] = eo("Combobox component was not found in tree");
function Sm({ onMouseDown: e, onClick: t, onClear: n, ...o }) {
  return /* @__PURE__ */ l.jsx(nn.ClearButton, {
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
Sm.displayName = "@mantine/core/ComboboxClearButton";
const zd = be((e) => {
  const { classNames: t, styles: n, className: o, style: r, hidden: s, ...a } = ie("ComboboxDropdown", null, e), i = Jt();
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
zd.classes = Ct;
zd.displayName = "@mantine/core/ComboboxDropdown";
const oj = { refProp: "ref" }, km = be((e) => {
  const { children: t, refProp: n, ref: o } = ie("ComboboxDropdownTarget", oj, e);
  if (Jt(), !jb(t)) throw new Error("Combobox.DropdownTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return /* @__PURE__ */ l.jsx(Wt.Target, {
    ref: o,
    refProp: n,
    children: t
  });
});
km.displayName = "@mantine/core/ComboboxDropdownTarget";
const Fd = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ComboboxEmpty", null, e), i = Jt();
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
Fd.classes = Ct;
Fd.displayName = "@mantine/core/ComboboxEmpty";
function _d({ onKeyDown: e, onClick: t, withKeyboardNavigation: n, withAriaAttributes: o, withExpandedAttribute: r, targetType: s, autoComplete: a }) {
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
const rj = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, Cm = be((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: c, ...d } = ie("ComboboxEventsTarget", rj, e), u = qi(t);
  if (!u) throw new Error("Combobox.EventsTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const f = Jt(), h = _d({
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
    [n]: rt(c, f.store.targetRef, gd(u))
  });
});
Cm.displayName = "@mantine/core/ComboboxEventsTarget";
const Bd = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ComboboxFooter", null, e), i = Jt();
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
Bd.classes = Ct;
Bd.displayName = "@mantine/core/ComboboxFooter";
const Vd = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, label: i, id: c, ...d } = ie("ComboboxGroup", null, e), u = Jt(), f = an(c), h = i != null && i !== !1 && i !== "";
  return /* @__PURE__ */ l.jsxs(ae, {
    role: "group",
    "aria-labelledby": h ? f : void 0,
    ...u.getStyles("group", {
      className: n,
      classNames: t,
      style: o,
      styles: r
    }),
    ...d,
    children: [h && /* @__PURE__ */ l.jsx("div", {
      id: f,
      ...u.getStyles("groupLabel", {
        classNames: t,
        styles: r
      }),
      children: i
    }), a]
  });
});
Vd.classes = Ct;
Vd.displayName = "@mantine/core/ComboboxGroup";
const Hd = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ComboboxHeader", null, e), i = Jt();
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
Hd.classes = Ct;
Hd.displayName = "@mantine/core/ComboboxHeader";
function Em({ value: e, valuesDivider: t = ",", ...n }) {
  return /* @__PURE__ */ l.jsx("input", {
    type: "hidden",
    value: Array.isArray(e) ? e.join(t) : e ? `${e}` : "",
    ...n
  });
}
Em.displayName = "@mantine/core/ComboboxHiddenInput";
const qd = be((e) => {
  const t = ie("ComboboxOption", null, e), { classNames: n, className: o, style: r, styles: s, vars: a, onClick: i, id: c, active: d, onMouseDown: u, onMouseOver: f, disabled: h, selected: m, mod: g, ...y } = t, x = Jt(), w = v.useId(), C = c || w;
  return /* @__PURE__ */ l.jsx(ae, {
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
        "combobox-selected": m
      },
      g
    ],
    role: "option",
    onClick: (j) => {
      h ? j.preventDefault() : (x.onOptionSubmit?.(t.value, t), i?.(j));
    },
    onMouseDown: (j) => {
      j.preventDefault(), u?.(j);
    },
    onMouseOver: (j) => {
      x.resetSelectionOnOptionHover && x.store.resetSelectedOption(), f?.(j);
    }
  });
});
qd.classes = Ct;
qd.displayName = "@mantine/core/ComboboxOption";
const Ud = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, id: s, onMouseDown: a, labelledBy: i, ...c } = ie("ComboboxOptions", null, e), d = Jt(), u = an(s);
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
    onMouseDown: (f) => {
      f.preventDefault(), a?.(f);
    }
  });
});
Ud.classes = Ct;
Ud.displayName = "@mantine/core/ComboboxOptions";
const sj = {
  withAriaAttributes: !0,
  withKeyboardNavigation: !0
}, Wd = be((e) => {
  const { classNames: t, styles: n, unstyled: o, vars: r, withAriaAttributes: s, onKeyDown: a, onClick: i, withKeyboardNavigation: c, size: d, ref: u, ...f } = ie("ComboboxSearch", sj, e), h = Jt(), m = h.getStyles("search"), g = _d({
    targetType: "input",
    withAriaAttributes: s,
    withKeyboardNavigation: c,
    withExpandedAttribute: !1,
    onKeyDown: a,
    onClick: i,
    autoComplete: "off"
  });
  return /* @__PURE__ */ l.jsx(nn, {
    ref: rt(u, h.store.searchRef),
    classNames: [{ input: m.className }, t],
    styles: [{ input: m.style }, n],
    size: d || h.size,
    ...g,
    ...f,
    __staticSelector: "Combobox"
  });
});
Wd.classes = Ct;
Wd.displayName = "@mantine/core/ComboboxSearch";
const aj = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, Nm = be((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: c, ...d } = ie("ComboboxTarget", aj, e), u = qi(t);
  if (!u) throw new Error("Combobox.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const f = Jt(), h = _d({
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
    ref: rt(c, f.store.targetRef),
    children: m
  });
});
Nm.displayName = "@mantine/core/ComboboxTarget";
function ij(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function lj(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function cj(e) {
  for (let t = 0; t < e.length; t += 1) if (!e[t].hasAttribute("data-combobox-disabled")) return t;
  return -1;
}
function Kd({ defaultOpened: e, opened: t, onOpenedChange: n, onDropdownClose: o, onDropdownOpen: r, loop: s = !0, scrollBehavior: a = "instant" } = {}) {
  const [i, c] = wt({
    value: t,
    defaultValue: e,
    finalValue: !1,
    onChange: n
  }), d = v.useRef(null), u = v.useRef(-1), f = v.useRef(null), h = v.useRef(null), m = v.useRef(-1), g = v.useRef(-1), y = v.useRef(-1), x = v.useCallback((R = "unknown") => {
    i || (c(!0), r?.(R));
  }, [
    c,
    r,
    i
  ]), w = v.useCallback((R = "unknown") => {
    i && (c(!1), o?.(R));
  }, [
    c,
    o,
    i
  ]), C = v.useCallback((R = "unknown") => {
    i ? w(R) : x(R);
  }, [
    w,
    x,
    i
  ]), j = v.useCallback(() => {
    const R = kn(h.current);
    Ka(`#${d.current} [data-combobox-selected]`, R)?.removeAttribute("data-combobox-selected");
  }, []), k = v.useCallback((R) => {
    const E = kn(h.current), I = Ka(`#${d.current}`, E), P = I ? On("[data-combobox-option]", I) : null;
    if (!P) return null;
    const F = R >= P.length ? 0 : R < 0 ? P.length - 1 : R;
    return u.current = F, P?.[F] && !P[F].hasAttribute("data-combobox-disabled") ? (j(), P[F].setAttribute("data-combobox-selected", "true"), P[F].scrollIntoView({
      block: "nearest",
      behavior: a
    }), P[F].id) : null;
  }, [a, j]), N = v.useCallback(() => {
    const R = kn(h.current), E = Ka(`#${d.current} [data-combobox-active]`, R);
    if (E) {
      const I = On(`#${d.current} [data-combobox-option]`, R).findIndex((P) => P === E);
      return k(I);
    }
    return k(0);
  }, [k]), L = v.useCallback(() => {
    const R = kn(h.current), E = On(`#${d.current} [data-combobox-option]`, R);
    return k(lj(u.current, E, s));
  }, [k, s]), O = v.useCallback(() => {
    const R = kn(h.current), E = On(`#${d.current} [data-combobox-option]`, R);
    return k(ij(u.current, E, s));
  }, [k, s]), T = v.useCallback(() => {
    const R = kn(h.current), E = On(`#${d.current} [data-combobox-option]`, R);
    return k(cj(E));
  }, [k]), D = v.useCallback((R = "selected", E) => {
    if (typeof R == "number") {
      u.current = R;
      const I = kn(h.current), P = On(`#${d.current} [data-combobox-option]`, I);
      E?.scrollIntoView && P[R]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
      return;
    }
    y.current = window.setTimeout(() => {
      const I = kn(h.current), P = On(`#${d.current} [data-combobox-option]`, I), F = P.findIndex((H) => H.hasAttribute(`data-combobox-${R}`));
      u.current = F, E?.scrollIntoView && P[F]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
    }, 0);
  }, []), M = v.useCallback(() => {
    u.current = -1, j();
  }, [j]), B = v.useCallback(() => {
    const R = kn(h.current);
    On(`#${d.current} [data-combobox-option]`, R)?.[u.current]?.click();
  }, []), z = v.useCallback((R) => {
    d.current = R;
  }, []), _ = v.useCallback(() => {
    m.current = window.setTimeout(() => f.current?.focus(), 0);
  }, []), $ = v.useCallback(() => {
    g.current = window.setTimeout(() => h.current?.focus(), 0);
  }, []), V = v.useCallback(() => u.current, []);
  return v.useEffect(() => () => {
    window.clearTimeout(m.current), window.clearTimeout(g.current), window.clearTimeout(y.current);
  }, []), {
    dropdownOpened: i,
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
    resetSelectedOption: M,
    updateSelectedOptionIndex: D,
    listId: d.current,
    setListId: z,
    clickSelectedOption: B,
    searchRef: f,
    focusSearchInput: _,
    targetRef: h,
    focusTarget: $
  };
}
const dj = {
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
}, Pm = We((e, { size: t, dropdownPadding: n }) => ({
  options: {
    "--combobox-option-fz": vi(t),
    "--combobox-option-padding": Ze(t, "combobox-option-padding")
  },
  dropdown: {
    "--combobox-padding": n === void 0 ? void 0 : Je(n),
    "--combobox-option-fz": vi(t),
    "--combobox-option-padding": Ze(t, "combobox-option-padding")
  }
})), Ie = (e) => {
  const t = ie("Combobox", dj, e), { classNames: n, styles: o, unstyled: r, children: s, store: a, vars: i, onOptionSubmit: c, onClose: d, size: u, dropdownPadding: f, resetSelectionOnOptionHover: h, __staticSelector: m, readOnly: g, attributes: y, floatingHeight: x, middlewares: w, ...C } = t, j = x === "viewport" ? {
    ...w,
    flip: !1,
    size: {
      ...typeof w?.size == "object" ? w.size : {},
      padding: typeof w?.size == "object" && w.size.padding !== void 0 ? w.size.padding : 10,
      apply: ({ availableHeight: T, availableWidth: D, elements: M, ...B }) => {
        M.floating.style.setProperty("--combobox-floating-max-height", `${T}px`);
        const z = w?.size;
        typeof z == "object" && z.apply ? z.apply({
          availableHeight: T,
          availableWidth: D,
          elements: M,
          ...B
        }) : z && Object.assign(M.floating.style, {
          maxWidth: `${D}px`,
          maxHeight: `${T}px`
        });
      }
    }
  } : w, k = Kd(), N = a || k, L = _e({
    name: m || "Combobox",
    classes: Ct,
    props: t,
    classNames: n,
    styles: o,
    unstyled: r,
    attributes: y,
    vars: i,
    varsResolver: Pm
  }), O = () => {
    d?.(), N.closeDropdown();
  };
  return /* @__PURE__ */ l.jsx(nj, {
    value: {
      getStyles: L,
      store: N,
      onOptionSubmit: c,
      size: u,
      resetSelectionOnOptionHover: h,
      readOnly: g,
      floatingHeight: x
    },
    children: /* @__PURE__ */ l.jsx(Wt, {
      opened: N.dropdownOpened,
      ...C,
      middlewares: j,
      onChange: (T) => !T && O(),
      withRoles: !1,
      unstyled: r,
      children: s
    })
  });
}, uj = (e) => e;
Ie.extend = uj;
Ie.classes = Ct;
Ie.varsResolver = Pm;
Ie.displayName = "@mantine/core/Combobox";
Ie.Target = Nm;
Ie.Dropdown = zd;
Ie.Options = Ud;
Ie.Option = qd;
Ie.Search = Wd;
Ie.Empty = Fd;
Ie.Chevron = ia;
Ie.Footer = Bd;
Ie.Header = Hd;
Ie.EventsTarget = Cm;
Ie.DropdownTarget = km;
Ie.Group = Vd;
Ie.ClearButton = Sm;
Ie.HiddenInput = Em;
function Tm({ children: e, role: t }) {
  const n = v.use(xx);
  return n ? /* @__PURE__ */ l.jsx("div", {
    role: t,
    "aria-labelledby": n.labelId,
    "aria-describedby": n.describedBy,
    children: e
  }) : /* @__PURE__ */ l.jsx(l.Fragment, { children: e });
}
const Gd = v.createContext(null), fj = { hiddenInputValuesSeparator: "," }, Yd = No(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, readOnly: i, name: c, hiddenInputValuesSeparator: d, hiddenInputProps: u, maxSelectedValues: f, disabled: h, ...m } = ie("CheckboxGroup", fj, e), [g, y] = wt({
    value: t,
    defaultValue: n,
    finalValue: [],
    onChange: o
  }), x = (j) => {
    const k = typeof j == "string" ? j : j.currentTarget.value;
    if (i) return;
    const N = g.includes(k);
    !N && f && g.length >= f || y(N ? g.filter((L) => L !== k) : [...g, k]);
  }, w = (j) => {
    if (h) return !0;
    if (!f) return !1;
    const k = g.includes(j), N = g.length >= f;
    return !k && N;
  }, C = g.join(d);
  return /* @__PURE__ */ l.jsx(Gd, {
    value: {
      value: g,
      onChange: x,
      size: r,
      isDisabled: w
    },
    children: /* @__PURE__ */ l.jsxs(nn.Wrapper, {
      size: r,
      ...s,
      ...m,
      labelElement: "div",
      __staticSelector: "CheckboxGroup",
      children: [/* @__PURE__ */ l.jsx(Tm, {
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
Yd.classes = nn.Wrapper.classes;
Yd.displayName = "@mantine/core/CheckboxGroup";
var Mm = { card: "m_26775b0a" };
const Rm = v.createContext(null), pj = { withBorder: !0 }, Im = We((e, { radius: t }) => ({ card: { "--card-radius": Dt(t) } })), sl = be((e) => {
  const t = ie("CheckboxCard", pj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: c, mod: d, withBorder: u, value: f, onClick: h, defaultChecked: m, onChange: g, indeterminate: y, attributes: x, ...w } = t, C = _e({
    name: "CheckboxCard",
    classes: Mm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: x,
    vars: i,
    varsResolver: Im,
    rootSelector: "card"
  }), j = v.use(Gd), k = typeof c == "boolean" ? c : j ? j.value.includes(f || "") : void 0, [N, L] = wt({
    value: k,
    defaultValue: m,
    finalValue: !1,
    onChange: g
  });
  return /* @__PURE__ */ l.jsx(Rm, {
    value: {
      checked: N,
      indeterminate: y
    },
    children: /* @__PURE__ */ l.jsx(Pn, {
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
        h?.(O), j?.onChange(f || ""), L(!N);
      }
    })
  });
});
sl.displayName = "@mantine/core/CheckboxCard";
sl.classes = Mm;
sl.varsResolver = Im;
var Am = {
  indicator: "m_5e5256ee",
  icon: "m_1b1c543a",
  "indicator--outline": "m_76e20374"
};
const hj = {
  icon: Yp,
  variant: "filled",
  radius: "sm"
}, Lm = We((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = Zi({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--checkbox-size": Ze(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : Dt(t),
    "--checkbox-color": s === "outline" ? c : gt(n, e),
    "--checkbox-icon-color": r ? gt(r, e) : ra(a, e) ? ss({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), al = be((e) => {
  const t = ie("CheckboxIndicator", hj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: c, indeterminate: d, radius: u, color: f, iconColor: h, autoContrast: m, checked: g, mod: y, variant: x, disabled: w, attributes: C, ...j } = t, k = _e({
    name: "CheckboxIndicator",
    classes: Am,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: C,
    vars: i,
    varsResolver: Lm,
    rootSelector: "indicator"
  }), N = v.use(Rm), L = typeof d == "boolean" ? d : N?.indeterminate, O = typeof g == "boolean" || typeof d == "boolean" ? g || d : N?.checked || N?.indeterminate || !1;
  return /* @__PURE__ */ l.jsx(ae, {
    ...k("indicator", { variant: x }),
    variant: x,
    mod: [{
      checked: O,
      disabled: w
    }, y],
    ...j,
    children: /* @__PURE__ */ l.jsx(c, {
      indeterminate: L,
      ...k("icon")
    })
  });
});
al.displayName = "@mantine/core/CheckboxIndicator";
al.classes = Am;
al.varsResolver = Lm;
var Dm = {
  root: "m_5f75b09e",
  body: "m_5f6e695e",
  labelWrapper: "m_d3ea56bb",
  label: "m_8ee546b8",
  description: "m_328f68c0",
  error: "m_8e8a99cc"
};
const mj = Dm;
function Xd({ __staticSelector: e, __stylesApiProps: t, className: n, classNames: o, styles: r, unstyled: s, children: a, label: i, description: c, id: d, disabled: u, error: f, size: h, labelPosition: m = "left", bodyElement: g = "div", labelElement: y = "label", variant: x, style: w, vars: C, mod: j, attributes: k, ...N }) {
  const L = _e({
    name: e,
    props: t,
    className: n,
    style: w,
    classes: Dm,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: k
  }), O = c ? `${d}-description` : void 0, T = f && typeof f != "boolean" ? `${d}-error` : void 0;
  return /* @__PURE__ */ l.jsx(ae, {
    ...L("root"),
    __vars: {
      "--label-fz": vi(h),
      "--label-lh": Ze(h, "label-lh")
    },
    mod: [{ "label-position": m }, j],
    variant: x,
    size: h,
    ...N,
    children: /* @__PURE__ */ l.jsxs(ae, {
      component: g,
      htmlFor: g === "label" ? d : void 0,
      ...L("body"),
      children: [a, /* @__PURE__ */ l.jsxs("div", {
        ...L("labelWrapper"),
        "data-disabled": u || void 0,
        children: [
          i && /* @__PURE__ */ l.jsx(ae, {
            component: y,
            htmlFor: y === "label" ? d : void 0,
            ...L("label"),
            "data-disabled": u || void 0,
            children: i
          }),
          c && /* @__PURE__ */ l.jsx(nn.Description, {
            id: O,
            size: h,
            __inheritStyles: !1,
            ...L("description"),
            children: c
          }),
          f && typeof f != "boolean" && /* @__PURE__ */ l.jsx(nn.Error, {
            id: T,
            size: h,
            __inheritStyles: !1,
            ...L("error"),
            children: f
          })
        ]
      })]
    })
  });
}
Xd.displayName = "@mantine/core/InlineInput";
var $m = {
  root: "m_bf2d988c",
  inner: "m_26062bec",
  input: "m_26063560",
  icon: "m_bf295423",
  "input--outline": "m_215c4542"
};
const gj = {
  labelPosition: "right",
  icon: Yp,
  withErrorStyles: !0,
  variant: "filled",
  radius: "sm"
}, Om = We((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = Zi({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--checkbox-size": Ze(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : Dt(t),
    "--checkbox-color": s === "outline" ? c : gt(n, e),
    "--checkbox-icon-color": r ? gt(r, e) : ra(a, e) ? ss({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), jn = be((e) => {
  const t = ie("Checkbox", gj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, label: d, id: u, size: f, radius: h, wrapperProps: m, checked: g, labelPosition: y, description: x, error: w, disabled: C, variant: j, indeterminate: k, icon: N, rootRef: L, iconColor: O, onChange: T, autoContrast: D, mod: M, attributes: B, readOnly: z, onClick: _, withErrorStyles: $, ref: V, ...R } = t, E = v.useRef(null), I = v.use(Gd), P = f || I?.size, F = _e({
    name: "Checkbox",
    props: t,
    classes: $m,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: B,
    vars: i,
    varsResolver: Om
  }), { styleProps: H, rest: A } = Mh(R), q = an(u), J = [
    x ? `${q}-description` : void 0,
    w && typeof w != "boolean" ? `${q}-error` : void 0,
    A["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, te = {
    checked: I?.value.includes(A.value) ?? g,
    onChange: (fe) => {
      z || (I?.onChange(fe), T?.(fe));
    }
  }, se = I?.isDisabled?.(A.value) ?? !1, ue = C || se;
  return v.useEffect(() => {
    E.current && (E.current.indeterminate = k || !1, k ? E.current.setAttribute("data-indeterminate", "true") : E.current.removeAttribute("data-indeterminate"));
  }, [k]), /* @__PURE__ */ l.jsx(Xd, {
    ...F("root"),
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
    "data-checked": te.checked || g || void 0,
    variant: j,
    ref: L,
    mod: M,
    attributes: B,
    inert: A.inert,
    ...H,
    ...m,
    children: /* @__PURE__ */ l.jsxs(ae, {
      ...F("inner"),
      mod: { labelPosition: y },
      children: [/* @__PURE__ */ l.jsx(ae, {
        component: "input",
        id: q,
        ref: rt(E, V),
        mod: {
          error: !!w,
          "with-error-styles": $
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
      }), /* @__PURE__ */ l.jsx(N, {
        indeterminate: k,
        ...F("icon")
      })]
    })
  });
});
jn.classes = {
  ...$m,
  ...mj
};
jn.varsResolver = Om;
jn.displayName = "@mantine/core/Checkbox";
jn.Group = Yd;
jn.Indicator = al;
jn.Card = sl;
function Os(e) {
  return "group" in e;
}
function zm({ options: e, search: t, limit: n }) {
  const o = t.trim().toLowerCase(), r = [];
  for (let s = 0; s < e.length; s += 1) {
    const a = e[s];
    if (r.length === n) return r;
    Os(a) && r.push({
      group: a.group,
      items: zm({
        options: a.items,
        search: t,
        limit: n - r.length
      })
    }), Os(a) || a.label.toLowerCase().includes(o) && r.push(a);
  }
  return r;
}
function vj(e) {
  if (e.length === 0) return !0;
  for (const t of e)
    if (!("group" in t) || t.items.length > 0) return !1;
  return !0;
}
function Fm(e, t = /* @__PURE__ */ new Set()) {
  if (Array.isArray(e))
    for (const n of e) if (Os(n)) Fm(n.items, t);
    else {
      if (typeof n.value > "u") throw new Error("[@mantine/core] Each option must have value property");
      if (t.has(n.value)) throw new Error(`[@mantine/core] Duplicate options are not supported. Option with value "${n.value}" was provided more than once`);
      t.add(n.value);
    }
}
function yj(e, t) {
  return Array.isArray(e) ? e.includes(t) : e === t;
}
function _m({ data: e, withCheckIcon: t, withAlignedLabels: n, value: o, checkIconPosition: r, unstyled: s, renderOption: a }) {
  if (!Os(e)) {
    const c = yj(o, e.value), d = t && (c ? /* @__PURE__ */ l.jsx(Xp, { className: Ct.optionsDropdownCheckIcon }) : n ? /* @__PURE__ */ l.jsx("div", { className: Ct.optionsDropdownCheckPlaceholder }) : null), u = /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      r === "left" && d,
      /* @__PURE__ */ l.jsx("span", { children: e.label }),
      r === "right" && d
    ] });
    return /* @__PURE__ */ l.jsx(Ie.Option, {
      value: e.value,
      disabled: e.disabled,
      className: Yn({ [Ct.optionsDropdownOption]: !s }),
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
  const i = e.items.map((c) => /* @__PURE__ */ l.jsx(_m, {
    data: c,
    value: o,
    unstyled: s,
    withCheckIcon: t,
    withAlignedLabels: n,
    checkIconPosition: r,
    renderOption: a
  }, `${c.value}`));
  return /* @__PURE__ */ l.jsx(Ie.Group, {
    label: e.group,
    children: i
  });
}
function bj({ data: e, hidden: t, hiddenWhenEmpty: n, filter: o, search: r, limit: s, maxDropdownHeight: a, floatingHeight: i, withScrollArea: c = !0, filterOptions: d = !0, withCheckIcon: u = !1, withAlignedLabels: f = !1, value: h, checkIconPosition: m, nothingFoundMessage: g, unstyled: y, labelId: x, renderOption: w, scrollAreaProps: C, "aria-label": j }) {
  const k = Jt();
  Fm(e);
  const N = typeof r == "string" ? (o || zm)({
    options: e,
    search: d ? r : "",
    limit: s ?? 1 / 0
  }) : e, L = vj(N), O = N.map((T, D) => /* @__PURE__ */ l.jsx(_m, {
    data: T,
    withCheckIcon: u,
    withAlignedLabels: f,
    value: h,
    checkIconPosition: m,
    unstyled: y,
    renderOption: w
  }, Os(T) ? `group-${typeof T.group == "string" ? T.group : D}` : `${T.value}`));
  return /* @__PURE__ */ l.jsx(Ie.Dropdown, {
    hidden: t || n && L,
    "data-composed": !0,
    children: /* @__PURE__ */ l.jsxs(Ie.Options, {
      labelledBy: x,
      "aria-label": j,
      children: [c ? /* @__PURE__ */ l.jsx(In.Autosize, {
        mah: (i ?? k.floatingHeight) === "viewport" ? "var(--combobox-floating-options-max-height)" : a ?? 220,
        type: "scroll",
        scrollbarSize: "var(--combobox-padding)",
        offsetScrollbars: "y",
        ...C,
        children: O
      }) : O, L && g && /* @__PURE__ */ l.jsx(Ie.Empty, { children: g })]
    })
  });
}
function wj(e) {
  const t = e.currentTarget;
  return kn(t).activeElement !== t;
}
var Bm = {
  root: "m_de3d2490",
  colorOverlay: "m_862f3d1b",
  shadowOverlay: "m_98ae7f22",
  alphaOverlay: "m_95709ac0",
  childrenOverlay: "m_93e74e3"
};
const vf = { withShadow: !0 }, Vm = We((e, { radius: t, size: n }) => ({ root: {
  "--cs-radius": t === void 0 ? void 0 : Dt(t),
  "--cs-size": Je(n)
} })), ir = Ph((e) => {
  const t = ie("ColorSwatch", vf, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, radius: d, withShadow: u, children: f, attributes: h, ...m } = ie("ColorSwatch", vf, t), g = _e({
    name: "ColorSwatch",
    props: t,
    classes: Bm,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: h,
    vars: i,
    varsResolver: Vm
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
        children: f
      })
    ]
  });
});
ir.classes = Bm;
ir.varsResolver = Vm;
ir.displayName = "@mantine/core/ColorSwatch";
function tn(e, t = 0, n = 10 ** t) {
  return Math.round(n * e) / n;
}
function xj({ h: e, s: t, l: n, a: o }) {
  const r = t * ((n < 50 ? n : 100 - n) / 100);
  return {
    h: e,
    s: r > 0 ? 2 * r / (n + r) * 100 : 0,
    v: n + r,
    a: o
  };
}
const jj = {
  grad: 360 / 400,
  turn: 360,
  rad: 360 / (Math.PI * 2)
};
function Sj(e, t = "deg") {
  return Number(e) * (jj[t] || 1);
}
const kj = /hsla?\(?\s*(-?\d*\.?\d+)(deg|rad|grad|turn)?[,\s]+(-?\d*\.?\d+)%?[,\s]+(-?\d*\.?\d+)%?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function yf(e) {
  const t = kj.exec(e);
  return t ? xj({
    h: Sj(t[1], t[2]),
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
function Nc({ r: e, g: t, b: n, a: o }) {
  const r = Math.max(e, t, n), s = r - Math.min(e, t, n), a = s ? r === e ? (t - n) / s : r === t ? 2 + (n - e) / s : 4 + (e - t) / s : 0;
  return {
    h: tn(60 * (a < 0 ? a + 6 : a), 3),
    s: tn(r ? s / r * 100 : 0, 3),
    v: tn(r / 255 * 100, 3),
    a: o
  };
}
function Pc(e) {
  const t = e[0] === "#" ? e.slice(1) : e;
  return t.length === 3 ? Nc({
    r: parseInt(t[0] + t[0], 16),
    g: parseInt(t[1] + t[1], 16),
    b: parseInt(t[2] + t[2], 16),
    a: 1
  }) : Nc({
    r: parseInt(t.slice(0, 2), 16),
    g: parseInt(t.slice(2, 4), 16),
    b: parseInt(t.slice(4, 6), 16),
    a: 1
  });
}
function Cj(e) {
  const t = e[0] === "#" ? e.slice(1) : e, n = (s) => tn(parseInt(s, 16) / 255, 3);
  if (t.length === 4) {
    const s = t.slice(0, 3), a = n(t[3] + t[3]);
    return {
      ...Pc(s),
      a
    };
  }
  const o = t.slice(0, 6), r = n(t.slice(6, 8));
  return {
    ...Pc(o),
    a: r
  };
}
const Ej = /rgba?\(?\s*(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function bf(e) {
  const t = Ej.exec(e);
  return t ? Nc({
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
const Hm = {
  hex: /^#?([0-9A-F]{3}){1,2}$/i,
  hexa: /^#?([0-9A-F]{4}){1,2}$/i,
  rgb: /^rgb\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  rgba: /^rgba\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  hsl: /hsl\(\s*(\d+)\s*,\s*(\d+(?:\.\d+)?%)\s*,\s*(\d+(?:\.\d+)?%)\)/i,
  hsla: /^hsla\((\d+),\s*([\d.]+)%,\s*([\d.]+)%,\s*(\d*(?:\.\d+)?)\)$/i
}, Nj = {
  hex: Pc,
  hexa: Cj,
  rgb: bf,
  rgba: bf,
  hsl: yf,
  hsla: yf
};
function Cs(e) {
  for (const [, t] of Object.entries(Hm)) if (t.test(e)) return !0;
  return !1;
}
function $o(e) {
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
  for (const [n, o] of Object.entries(Hm)) if (o.test(t)) return Nj[n](t);
  return {
    h: 0,
    s: 0,
    v: 0,
    a: 1
  };
}
const il = v.createContext(null);
function Jd({ position: e, ...t }) {
  return /* @__PURE__ */ l.jsx(ae, {
    __vars: {
      "--thumb-y-offset": `${e.y * 100}%`,
      "--thumb-x-offset": `${e.x * 100}%`
    },
    ...t
  });
}
Jd.displayName = "@mantine/core/ColorPickerThumb";
var ll = {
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
const as = be((e) => {
  const t = ie("ColorSlider", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, onChange: c, onChangeEnd: d, maxValue: u, round: f, size: h = "md", focusable: m = !0, value: g, overlays: y, thumbColor: x = "transparent", onScrubStart: w, onScrubEnd: C, __staticSelector: j = "ColorPicker", attributes: k, ref: N, ...L } = t, O = _e({
    name: j,
    classes: ll,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    rootSelector: "slider"
  }), T = v.use(il)?.getStyles || O, D = ar(), [M, B] = v.useState({
    y: 0,
    x: g / u
  }), z = v.useRef(M), _ = (I) => f ? Math.round(I * u) : I * u, { ref: $ } = Lh(({ x: I, y: P }) => {
    z.current = {
      x: I,
      y: P
    }, c?.(_(I));
  }, {
    onScrubEnd: () => {
      const { x: I } = z.current;
      d?.(_(I)), C?.();
    },
    onScrubStart: w
  });
  Dr(() => {
    B({
      y: 0,
      x: g / u
    });
  }, [g]);
  const V = (I, P) => {
    I.preventDefault();
    const F = Ah(P);
    c?.(_(F.x)), d?.(_(F.x));
  }, R = (I) => {
    switch (I.key) {
      case "ArrowRight":
        V(I, {
          x: M.x + 0.05,
          y: M.y
        });
        break;
      case "ArrowLeft":
        V(I, {
          x: M.x - 0.05,
          y: M.y
        });
    }
  }, E = y.map((I, P) => /* @__PURE__ */ v.createElement("div", {
    ...T("sliderOverlay"),
    style: I,
    key: P
  }));
  return /* @__PURE__ */ l.jsxs(ae, {
    ...L,
    ref: rt($, N),
    ...T("slider"),
    size: h,
    role: "slider",
    "aria-valuenow": g,
    "aria-valuemax": u,
    "aria-valuemin": 0,
    tabIndex: m ? 0 : -1,
    onKeyDown: R,
    "data-focus-ring": D.focusRing,
    __vars: { "--cp-thumb-size": `var(--cp-thumb-size-${h})` },
    children: [E, /* @__PURE__ */ l.jsx(Jd, {
      position: M,
      ...T("thumb", { style: {
        top: Je(1),
        background: x
      } })
    })]
  });
});
as.displayName = "@mantine/core/ColorSlider";
as.classes = ll;
const Pj = { __staticSelector: "AlphaSlider" }, Zd = be((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = ie("AlphaSlider", Pj, e);
  return /* @__PURE__ */ l.jsx(as, {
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
Zd.displayName = "@mantine/core/AlphaSlider";
Zd.classes = as.classes;
function qm({ h: e, s: t, v: n, a: o }) {
  const r = e / 360 * 6, s = t / 100, a = n / 100, i = Math.floor(r), c = a * (1 - s), d = a * (1 - (r - i) * s), u = a * (1 - (1 - r + i) * s), f = i % 6;
  return {
    r: tn([
      a,
      d,
      c,
      c,
      u,
      a
    ][f] * 255),
    g: tn([
      u,
      a,
      a,
      d,
      c,
      c
    ][f] * 255),
    b: tn([
      c,
      c,
      u,
      a,
      a,
      d
    ][f] * 255),
    a: tn(o, 2)
  };
}
function wf(e, t) {
  const { r: n, g: o, b: r, a: s } = qm(e);
  return t ? `rgba(${n}, ${o}, ${r}, ${tn(s, 2)})` : `rgb(${n}, ${o}, ${r})`;
}
function xf({ h: e, s: t, v: n, a: o }, r) {
  const s = (200 - t) * n / 100, a = {
    h: Math.round(e),
    s: Math.round(s > 0 && s < 200 ? t * n / 100 / (s <= 100 ? s : 200 - s) * 100 : 0),
    l: Math.round(s / 2)
  };
  return r ? `hsla(${a.h}, ${a.s}%, ${a.l}%, ${tn(o, 2)})` : `hsl(${a.h}, ${a.s}%, ${a.l}%)`;
}
function Xa(e) {
  const t = e.toString(16);
  return t.length < 2 ? `0${t}` : t;
}
function Um(e) {
  const { r: t, g: n, b: o } = qm(e);
  return `#${Xa(t)}${Xa(n)}${Xa(o)}`;
}
function Tj(e) {
  const t = Math.round(e.a * 255);
  return `${Um(e)}${Xa(t)}`;
}
const Xl = {
  hex: Um,
  hexa: (e) => Tj(e),
  rgb: (e) => wf(e, !1),
  rgba: (e) => wf(e, !0),
  hsl: (e) => xf(e, !1),
  hsla: (e) => xf(e, !0)
};
function fn(e, t) {
  return t ? e in Xl ? Xl[e](t) : Xl.hex(t) : "#000000";
}
const Mj = { __staticSelector: "HueSlider" }, Qd = be((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = ie("HueSlider", Mj, e);
  return /* @__PURE__ */ l.jsx(as, {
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
Qd.displayName = "@mantine/core/HueSlider";
Qd.classes = as.classes;
function Wm({ className: e, onChange: t, onChangeEnd: n, value: o, saturationLabel: r, focusable: s = !0, size: a, color: i, onScrubStart: c, onScrubEnd: d, ...u }) {
  const { getStyles: f } = v.use(il), [h, m] = v.useState({
    x: o.s / 100,
    y: 1 - o.v / 100
  }), g = v.useRef(h), { ref: y } = Lh(({ x: C, y: j }) => {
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
  v.useEffect(() => {
    m({
      x: o.s / 100,
      y: 1 - o.v / 100
    });
  }, [o.s, o.v]);
  const x = (C, j) => {
    C.preventDefault();
    const k = Ah(j);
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
  return /* @__PURE__ */ l.jsxs(ae, {
    ...f("saturation"),
    ref: y,
    ...u,
    role: "slider",
    "aria-label": r,
    "aria-valuenow": h.x,
    "aria-valuetext": fn("rgba", o),
    tabIndex: s ? 0 : -1,
    onKeyDown: w,
    children: [
      /* @__PURE__ */ l.jsx("div", { ...f("saturationOverlay", { style: { backgroundColor: `hsl(${o.h}, 100%, 50%)` } }) }),
      /* @__PURE__ */ l.jsx("div", { ...f("saturationOverlay", { style: { backgroundImage: "linear-gradient(90deg, #fff, transparent)" } }) }),
      /* @__PURE__ */ l.jsx("div", { ...f("saturationOverlay", { style: { backgroundImage: "linear-gradient(0deg, #000, transparent)" } }) }),
      /* @__PURE__ */ l.jsx(Jd, {
        position: h,
        ...f("thumb", { style: { backgroundColor: i } })
      })
    ]
  });
}
Wm.displayName = "@mantine/core/Saturation";
function Km({ className: e, datatype: t, setValue: n, onChangeEnd: o, size: r, focusable: s, data: a, swatchesPerRow: i, value: c, ...d }) {
  const u = v.use(il), f = a.map((h, m) => /* @__PURE__ */ v.createElement(ir, {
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
  }, c === h && /* @__PURE__ */ l.jsx(Xp, {
    size: "35%",
    color: jx(h) < 0.5 ? "white" : "black"
  })));
  return /* @__PURE__ */ l.jsx(ae, {
    ...u.getStyles("swatches"),
    ...d,
    children: f
  });
}
Km.displayName = "@mantine/core/Swatches";
const Rj = {
  swatchesPerRow: 7,
  withPicker: !0,
  focusable: !0,
  size: "md",
  __staticSelector: "ColorPicker"
}, Gm = We((e, { size: t, swatchesPerRow: n }) => ({ wrapper: {
  "--cp-preview-size": Ze(t, "cp-preview-size"),
  "--cp-width": Ze(t, "cp-width"),
  "--cp-body-spacing": qt(t),
  "--cp-swatch-size": `${100 / n}%`,
  "--cp-thumb-size": Ze(t, "cp-thumb-size"),
  "--cp-saturation-height": Ze(t, "cp-saturation-height")
} })), cl = be((e) => {
  const t = ie("ColorPicker", Rj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, format: c = "hex", value: d, defaultValue: u, onChange: f, onChangeEnd: h, withPicker: m, size: g, saturationLabel: y, hueLabel: x, alphaLabel: w, focusable: C, swatches: j, swatchesPerRow: k, fullWidth: N, onColorSwatchClick: L, __staticSelector: O, mod: T, attributes: D, name: M, hiddenInputProps: B, ...z } = t, _ = _e({
    name: O,
    props: t,
    classes: ll,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: D,
    rootSelector: "wrapper",
    vars: i,
    varsResolver: Gm
  }), $ = v.useRef(c || "hex"), V = v.useRef(""), R = v.useRef(-1), E = v.useRef(!1), I = c === "hexa" || c === "rgba" || c === "hsla", [P, F, H] = wt({
    value: d,
    defaultValue: u,
    finalValue: "#FFFFFF",
    onChange: f
  }), [A, q] = v.useState($o(P)), J = () => {
    window.clearTimeout(R.current), E.current = !0;
  }, te = () => {
    window.clearTimeout(R.current), R.current = window.setTimeout(() => {
      E.current = !1;
    }, 200);
  }, se = (ue) => {
    q((fe) => {
      const Ee = {
        ...fe,
        ...ue
      };
      return V.current = fn($.current, Ee), Ee;
    }), F(V.current);
  };
  return Dr(() => {
    typeof d == "string" && Cs(d) && !E.current && q($o(d));
  }, [d]), Dr(() => {
    $.current = c || "hex", F(fn($.current, A));
  }, [c]), /* @__PURE__ */ l.jsx(il, {
    value: {
      getStyles: _,
      unstyled: a
    },
    children: /* @__PURE__ */ l.jsxs(ae, {
      ..._("wrapper"),
      size: g,
      mod: [{ "full-width": N }, T],
      ...z,
      children: [
        M && /* @__PURE__ */ l.jsx("input", {
          type: "hidden",
          name: M,
          value: P,
          ...B
        }),
        m && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(Wm, {
          value: A,
          onChange: se,
          onChangeEnd: ({ s: ue, v: fe }) => h?.(fn($.current, {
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
        }), /* @__PURE__ */ l.jsxs("div", {
          ..._("body"),
          children: [/* @__PURE__ */ l.jsxs("div", {
            ..._("sliders"),
            children: [/* @__PURE__ */ l.jsx(Qd, {
              value: A.h,
              onChange: (ue) => se({ h: ue }),
              onChangeEnd: (ue) => h?.(fn($.current, {
                ...A,
                h: ue
              })),
              size: g,
              focusable: C,
              "aria-label": x,
              onScrubStart: J,
              onScrubEnd: te
            }), I && /* @__PURE__ */ l.jsx(Zd, {
              value: A.a,
              onChange: (ue) => se({ a: ue }),
              onChangeEnd: (ue) => {
                h?.(fn($.current, {
                  ...A,
                  a: ue
                }));
              },
              size: g,
              color: fn("hex", A),
              focusable: C,
              "aria-label": w,
              onScrubStart: J,
              onScrubEnd: te
            })]
          }), I && /* @__PURE__ */ l.jsx(ir, {
            color: P,
            radius: "sm",
            size: "var(--cp-preview-size)",
            ..._("preview")
          })]
        })] }),
        Array.isArray(j) && /* @__PURE__ */ l.jsx(Km, {
          data: j,
          swatchesPerRow: k,
          focusable: C,
          setValue: F,
          value: P,
          onChangeEnd: (ue) => {
            const fe = fn(c, $o(ue));
            L?.(fe), h?.(fe), H || q($o(ue));
          }
        })
      ]
    })
  });
});
cl.classes = ll;
cl.varsResolver = Gm;
cl.displayName = "@mantine/core/ColorPicker";
function Ij({ style: e, ...t }) {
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
var jf = {
  eyeDropperIcon: "m_b077c2bc",
  eyeDropperButton: "m_66a028b5",
  colorPreview: "m_c5ccdcab",
  dropdown: "m_5ece2cd7"
};
const Sf = {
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
}, Ym = We((e, { size: t }) => ({
  eyeDropperIcon: { "--ci-eye-dropper-icon-size": Ze(t, "ci-eye-dropper-icon-size") },
  eyeDropperButton: { "--ci-button-size": Ze(t, "ci-button-size") },
  colorPreview: { "--ci-preview-size": Ze(t, "ci-preview-size") }
})), la = be((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "ColorInput"
  ], Sf, e), { classNames: n, styles: o, unstyled: r, disallowInput: s, fixOnBlur: a, popoverProps: i, withPreview: c, withEyeDropper: d, eyeDropperIcon: u, closeOnColorSwatchClick: f, eyeDropperButtonProps: h, value: m, defaultValue: g, onChange: y, onChangeEnd: x, onClick: w, onFocus: C, onBlur: j, inputProps: k, format: N = "hex", wrapperProps: L, readOnly: O, withPicker: T, swatches: D, disabled: M, leftSection: B, rightSection: z, swatchesPerRow: _, fullWidth: $, ...V } = kx("ColorInput", Sf, e), R = _e({
    name: "ColorInput",
    props: t,
    classes: jf,
    classNames: n,
    styles: o,
    unstyled: r,
    rootSelector: "wrapper",
    vars: t.vars,
    varsResolver: Ym
  }), { resolvedClassNames: E, resolvedStyles: I } = Qi({
    classNames: n,
    styles: o,
    props: t
  }), [P, F] = v.useState(!1), [H, A] = v.useState(""), [q, J] = wt({
    value: m,
    defaultValue: g,
    finalValue: "",
    onChange: y
  }), { supported: te, open: se } = zx(), ue = /* @__PURE__ */ l.jsx(yn, {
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
        const le = fn(N, $o(G.sRGBHex));
        J(le), x?.(le);
      }
    }).catch(() => {
    }),
    children: u || /* @__PURE__ */ l.jsx(Ij, { ...R("eyeDropperIcon") })
  }), fe = (G) => {
    C?.(G), F(!0);
  }, Ee = (G) => {
    a && J(H), j?.(G), F(!1);
  }, ne = (G) => {
    w?.(G), F(!0);
  };
  return v.useEffect(() => {
    (Cs(q) || q.trim() === "") && A(q);
  }, [q]), Dr(() => {
    Cs(q) && J(fn(N, $o(q)));
  }, [N]), /* @__PURE__ */ l.jsx(nn.Wrapper, {
    ...L,
    classNames: E,
    styles: I,
    __staticSelector: "ColorInput",
    children: /* @__PURE__ */ l.jsxs(Wt, {
      __staticSelector: "ColorInput",
      position: "bottom-start",
      offset: 5,
      opened: P,
      width: $ ? "target" : void 0,
      ...i,
      classNames: E,
      styles: I,
      unstyled: r,
      withRoles: !1,
      disabled: O || T === !1 && (!Array.isArray(D) || D.length === 0),
      children: [/* @__PURE__ */ l.jsx(Wt.Target, { children: /* @__PURE__ */ l.jsx(nn, {
        autoComplete: "off",
        ...V,
        ...k,
        classNames: E,
        styles: I,
        disabled: M,
        __staticSelector: "ColorInput",
        onFocus: fe,
        onBlur: Ee,
        onClick: ne,
        spellCheck: !1,
        value: q,
        onChange: (G) => {
          const le = G.currentTarget.value;
          J(le), Cs(le) && x?.(fn(N, $o(le)));
        },
        leftSection: B || (c ? /* @__PURE__ */ l.jsx(ir, {
          color: Cs(q) ? q : "#fff",
          size: "var(--ci-preview-size)",
          ...R("colorPreview")
        }) : null),
        readOnly: s || O,
        pointer: s,
        unstyled: r,
        rightSection: z || (d && !M && !O && te ? ue : null)
      }) }), /* @__PURE__ */ l.jsx(Wt.Dropdown, {
        onMouseDown: (G) => G.preventDefault(),
        className: jf.dropdown,
        children: /* @__PURE__ */ l.jsx(cl, {
          __staticSelector: "ColorInput",
          value: q,
          onChange: J,
          onChangeEnd: x,
          format: N,
          swatches: D,
          swatchesPerRow: _,
          withPicker: T,
          size: k.size,
          focusable: !1,
          unstyled: r,
          styles: I,
          classNames: E,
          onColorSwatchClick: () => f && F(!1),
          attributes: L.attributes,
          fullWidth: $
        })
      })]
    })
  });
});
la.classes = Xt.classes;
la.varsResolver = Ym;
la.displayName = "@mantine/core/ColorInput";
var Xm = {
  root: "m_3eebeb36",
  label: "m_9e365f20"
};
const Aj = { orientation: "horizontal" }, Jm = We((e, { color: t, variant: n, size: o }) => ({ root: {
  "--divider-color": t ? gt(t, e) : void 0,
  "--divider-border-style": n,
  "--divider-size": Ze(o, "divider-size")
} })), dl = be((e) => {
  const t = ie("Divider", Aj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, orientation: d, label: u, labelPosition: f, mod: h, attributes: m, ...g } = t, y = _e({
    name: "Divider",
    classes: Xm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: m,
    vars: i,
    varsResolver: Jm
  });
  return /* @__PURE__ */ l.jsx(ae, {
    mod: [{
      orientation: d,
      withLabel: !!u
    }, h],
    role: "separator",
    ...y("root"),
    ...g,
    children: u && /* @__PURE__ */ l.jsx(ae, {
      component: "span",
      mod: { position: f },
      ...y("label"),
      children: u
    })
  });
});
dl.classes = Xm;
dl.varsResolver = Jm;
dl.displayName = "@mantine/core/Divider";
const Zm = No((e) => {
  const { onChange: t, children: n, multiple: o, accept: r, name: s, form: a, resetRef: i, disabled: c, capture: d, inputProps: u, ref: f, ...h } = ie("FileButton", null, e), m = v.useRef(null), g = () => {
    !c && m.current?.click();
  }, y = (w) => {
    if (w.currentTarget.files === null) return t(o ? [] : null);
    t(o ? Array.from(w.currentTarget.files) : w.currentTarget.files[0] || null);
  };
  return Jp(i, () => {
    m.current && (m.current.value = "");
  }), /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx("input", {
    style: { display: "none" },
    type: "file",
    accept: r,
    multiple: o,
    onChange: y,
    ref: rt(f, m),
    name: s,
    form: a,
    capture: d,
    ...u
  }), n({
    onClick: g,
    ...h
  })] });
});
Zm.displayName = "@mantine/core/FileButton";
const Lj = ({ value: e }) => /* @__PURE__ */ l.jsx("div", {
  style: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },
  children: Array.isArray(e) ? e.map((t) => t.name).join(", ") : e?.name
}), Dj = {
  valueComponent: Lj,
  size: "sm"
}, ul = No((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "FileInput"
  ], Dj, e), { unstyled: n, vars: o, onChange: r, value: s, defaultValue: a, multiple: i, accept: c, name: d, form: u, valueComponent: f, clearable: h, clearSectionMode: m, clearButtonProps: g, readOnly: y, capture: x, fileInputProps: w, rightSection: C, size: j, placeholder: k, component: N, resetRef: L, classNames: O, styles: T, attributes: D, ...M } = t, B = v.useRef(null), { resolvedClassNames: z, resolvedStyles: _ } = Qi({
    classNames: O,
    styles: T,
    props: t
  }), [$, V] = wt({
    value: s,
    defaultValue: a,
    onChange: r,
    finalValue: i ? [] : null
  }), R = Array.isArray($) ? $.length !== 0 : $ !== null, E = /* @__PURE__ */ l.jsx(Ji, {
    ...g,
    variant: "subtle",
    onClick: () => V(i ? [] : null),
    size: j,
    unstyled: n
  }), I = h && R && !y;
  return v.useEffect(() => {
    (Array.isArray($) && $.length === 0 || $ === null) && B.current?.();
  }, [$]), /* @__PURE__ */ l.jsx(Zm, {
    onChange: V,
    multiple: i,
    accept: c,
    name: d,
    form: u,
    resetRef: rt(B, L),
    disabled: y,
    capture: x,
    inputProps: w,
    children: (P) => /* @__PURE__ */ l.jsx(Xt, {
      component: N || "button",
      rightSection: C,
      __clearSection: E,
      __clearable: I,
      __clearSectionMode: m,
      ...P,
      ...M,
      __staticSelector: "FileInput",
      multiline: !0,
      type: "button",
      pointer: !0,
      __stylesApiProps: t,
      unstyled: n,
      size: j,
      classNames: O,
      styles: T,
      attributes: D,
      children: R ? /* @__PURE__ */ l.jsx(f, { value: $ }) : /* @__PURE__ */ l.jsx(nn.Placeholder, {
        __staticSelector: "FileInput",
        classNames: z,
        styles: _,
        attributes: D,
        children: k
      })
    })
  });
});
ul.classes = Xt.classes;
ul.displayName = "@mantine/core/FileInput";
const $j = [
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
], kf = {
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
function Cf(e) {
  Object.keys(kf).forEach((t) => {
    e.style.setProperty(t, kf[t], "important");
  });
}
function Oj(e) {
  const t = window.getComputedStyle(e);
  if (t === null) return null;
  const n = {};
  for (const o of $j) n[o] = t[o];
  return n.boxSizing === "" ? null : {
    sizingStyle: n,
    paddingSize: parseFloat(n.paddingBottom) + parseFloat(n.paddingTop),
    borderSize: parseFloat(n.borderBottomWidth) + parseFloat(n.borderTopWidth)
  };
}
let lt = null;
function zj(e, t, n = 1, o = 1 / 0) {
  lt || (lt = document.createElement("textarea"), lt.setAttribute("tabindex", "-1"), lt.setAttribute("aria-hidden", "true"), lt.setAttribute("aria-label", "autosize measurement"), Cf(lt)), lt.parentNode === null && document.body.appendChild(lt);
  const { paddingSize: r, borderSize: s, sizingStyle: a } = e, { boxSizing: i } = a;
  Object.keys(a).forEach((h) => {
    lt.style[h] = a[h];
  }), Cf(lt), lt.value = t;
  let c = i === "border-box" ? lt.scrollHeight + s : lt.scrollHeight - r;
  lt.value = t, c = i === "border-box" ? lt.scrollHeight + s : lt.scrollHeight - r, lt.value = "x";
  const d = lt.scrollHeight - r;
  let u = d * n;
  i === "border-box" && (u = u + r + s), c = Math.max(u, c);
  let f = d * o;
  return i === "border-box" && (f = f + r + s), c = Math.min(f, c), [c, d];
}
function Fj({ maxRows: e, minRows: t, onChange: n, ref: o, ...r }) {
  const s = r.value !== void 0, a = v.useRef(null), i = rt(a, o), c = v.useRef(0), d = v.useRef(0), u = () => {
    const m = a.current;
    if (!m) return;
    const g = Oj(m);
    if (!g) return;
    const [y] = zj(g, m.value || m.placeholder || "x", t, e);
    c.current !== y && (c.current = y, m.style.setProperty("height", `${y}px`, "important"));
  }, f = v.useEffectEvent(u), h = (m) => {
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
    const y = new ResizeObserver(() => {
      a.current && a.current.offsetWidth !== d.current && (d.current = a.current.offsetWidth, cancelAnimationFrame(g), g = requestAnimationFrame(f));
    });
    return y.observe(m), () => {
      cancelAnimationFrame(g), y.disconnect();
    };
  }, []), v.useEffect(() => {
    const m = () => u();
    return document.fonts.addEventListener("loadingdone", m), () => document.fonts.removeEventListener("loadingdone", m);
  }, []), v.useEffect(() => {
    const m = (g) => {
      if (a.current?.form === g.target && !s) {
        const y = a.current.value;
        requestAnimationFrame(() => {
          a.current && y !== a.current.value && u();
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
const Go = be((e) => {
  const { autosize: t, maxRows: n, minRows: o, __staticSelector: r, resize: s, bottomSection: a, bottomSectionProps: i, ...c } = ie([
    "Input",
    "InputWrapper",
    "Textarea"
  ], null, e), d = t && Dh() !== "test", u = d ? {
    maxRows: n,
    minRows: o
  } : {};
  return /* @__PURE__ */ l.jsx(Xt, {
    component: d ? Fj : "textarea",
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
Go.classes = Xt.classes;
Go.displayName = "@mantine/core/Textarea";
const [_j, is] = eo("Modal component was not found in tree");
var no = {
  root: "m_9df02822",
  content: "m_54c44539",
  inner: "m_1f958f16",
  header: "m_d0e2b9cd"
};
const fl = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalBody", null, e), i = is();
  return /* @__PURE__ */ l.jsx(am, {
    ...i.getStyles("body", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
fl.classes = no;
fl.displayName = "@mantine/core/ModalBody";
const pl = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalCloseButton", null, e), i = is();
  return /* @__PURE__ */ l.jsx(im, {
    ...i.getStyles("close", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
pl.classes = no;
pl.displayName = "@mantine/core/ModalCloseButton";
const hl = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, __hidden: i, ...c } = ie("ModalContent", null, e), d = is(), u = d.scrollAreaComponent || G0;
  return /* @__PURE__ */ l.jsx(lm, {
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
hl.classes = no;
hl.displayName = "@mantine/core/ModalContent";
const ml = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalHeader", null, e), i = is();
  return /* @__PURE__ */ l.jsx(cm, {
    ...i.getStyles("header", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
ml.classes = no;
ml.displayName = "@mantine/core/ModalHeader";
const gl = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalOverlay", null, e), i = is();
  return /* @__PURE__ */ l.jsx(dm, {
    ...i.getStyles("overlay", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
gl.classes = no;
gl.displayName = "@mantine/core/ModalOverlay";
const Bj = {
  __staticSelector: "Modal",
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: nr("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  yOffset: "5dvh"
}, Qm = We((e, { radius: t, size: n, yOffset: o, xOffset: r }) => ({ root: {
  "--modal-radius": t === void 0 ? void 0 : Dt(t),
  "--modal-size": Ze(n, "modal-size"),
  "--modal-y-offset": Je(o),
  "--modal-x-offset": Je(r)
} })), ca = be((e) => {
  const t = ie("ModalRoot", Bj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, yOffset: c, scrollAreaComponent: d, radius: u, fullScreen: f, centered: h, xOffset: m, __staticSelector: g, attributes: y, ...x } = t, w = _e({
    name: g,
    classes: no,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i,
    varsResolver: Qm
  });
  return /* @__PURE__ */ l.jsx(_j, {
    value: {
      yOffset: c,
      scrollAreaComponent: d,
      getStyles: w,
      fullScreen: f
    },
    children: /* @__PURE__ */ l.jsx(sm, {
      ...w("root"),
      "data-full-screen": f || void 0,
      "data-centered": h || void 0,
      "data-offset-scrollbars": d === In.Autosize || void 0,
      unstyled: a,
      ...x
    })
  });
});
ca.classes = no;
ca.varsResolver = Qm;
ca.displayName = "@mantine/core/ModalRoot";
const eg = v.createContext(null);
function tg({ children: e }) {
  const [t, n] = v.useState([]), [o, r] = v.useState(nr("modal")), [s] = v.useState(() => /* @__PURE__ */ new WeakSet());
  return /* @__PURE__ */ l.jsx(eg, {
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
tg.displayName = "@mantine/core/ModalStack";
const vl = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalTitle", null, e), i = is();
  return /* @__PURE__ */ l.jsx(um, {
    ...i.getStyles("title", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
vl.classes = no;
vl.displayName = "@mantine/core/ModalTitle";
const Vj = {
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: nr("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  withOverlay: !0,
  withCloseButton: !0
}, ft = be((e) => {
  const { title: t, withOverlay: n, overlayProps: o, withCloseButton: r, closeButtonProps: s, children: a, radius: i, opened: c, stackId: d, zIndex: u, ...f } = ie("Modal", Vj, e), h = v.use(eg), m = !!t || r, g = h && d ? {
    closeOnEscape: h.currentId === d,
    trapFocus: h.currentId === d,
    zIndex: h.getZIndex(d),
    __handledEscapeEvents: h.handledEscapeEvents
  } : {}, y = n === !1 ? !1 : d && h ? h.currentId === d : c;
  return v.useEffect(() => {
    h && d && (c ? h.addModal(d, u || nr("modal")) : h.removeModal(d));
  }, [
    c,
    d,
    u
  ]), /* @__PURE__ */ l.jsxs(ca, {
    radius: i,
    opened: c,
    zIndex: h && d ? h.getZIndex(d) : u,
    ...f,
    ...g,
    children: [n && /* @__PURE__ */ l.jsx(gl, {
      visible: y,
      transitionProps: h && d ? { duration: 0 } : void 0,
      ...o
    }), /* @__PURE__ */ l.jsxs(hl, {
      radius: i,
      __hidden: h && d && c ? d !== h.currentId : !1,
      children: [m && /* @__PURE__ */ l.jsxs(ml, { children: [t && /* @__PURE__ */ l.jsx(vl, { children: t }), r && /* @__PURE__ */ l.jsx(pl, { ...s })] }), /* @__PURE__ */ l.jsx(fl, { children: a })]
    })]
  });
});
ft.classes = no;
ft.displayName = "@mantine/core/Modal";
ft.Root = ca;
ft.Overlay = gl;
ft.Content = hl;
ft.Body = fl;
ft.Header = ml;
ft.Title = vl;
ft.CloseButton = pl;
ft.Stack = tg;
function Hj(e, t) {
  const n = t.trim().toLowerCase();
  if (n === "") return;
  const o = Object.values(e).filter((r) => !r.disabled && r.label.trim().toLowerCase() === n);
  return o.length === 1 ? o[0] : void 0;
}
function qj(e) {
  return "group" in e;
}
function eu({ data: e }) {
  if (qj(e)) {
    const r = e.items.map((s) => /* @__PURE__ */ l.jsx(eu, { data: s }, s.value));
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
eu.displayName = "@mantine/core/NativeSelectOption";
const Uj = {
  size: "sm",
  rightSectionPointerEvents: "none"
}, So = be((e) => {
  const { data: t, children: n, size: o, error: r, rightSection: s, unstyled: a, ...i } = ie([
    "Input",
    "InputWrapper",
    "NativeSelect"
  ], Uj, e), c = wm(t).map((d, u) => /* @__PURE__ */ l.jsx(eu, { data: d }, u));
  return /* @__PURE__ */ l.jsx(Xt, {
    component: "select",
    ...i,
    __staticSelector: "NativeSelect",
    size: o,
    pointer: !0,
    error: r,
    unstyled: a,
    rightSection: s || /* @__PURE__ */ l.jsx(ia, {
      size: o,
      error: r,
      unstyled: a
    }),
    children: n || c
  });
});
So.classes = Xt.classes;
So.displayName = "@mantine/core/NativeSelect";
function ng(e, t) {
  var n = {};
  for (var o in e)
    Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
var Or;
(function(e) {
  e.event = "event", e.props = "prop";
})(Or || (Or = {}));
function io() {
}
function Wj(e) {
  var t, n = void 0;
  return function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t && o.length === t.length && o.every(function(s, a) {
      return s === t[a];
    }) || (t = o, n = e.apply(void 0, o)), n;
  };
}
function zs(e) {
  return !!(e || "").match(/\d/);
}
function uo(e) {
  return e == null;
}
function Kj(e) {
  return typeof e == "number" && isNaN(e);
}
function og(e) {
  return uo(e) || Kj(e) || typeof e == "number" && !isFinite(e);
}
function rg(e) {
  return e.replace(/[-[\]/{}()*+?.\\^$|]/g, "\\$&");
}
function Gj(e) {
  switch (e) {
    case "lakh":
      return /(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g;
    case "wan":
      return /(\d)(?=(\d{4})+(?!\d))/g;
    default:
      return /(\d)(?=(\d{3})+(?!\d))/g;
  }
}
function Yj(e, t, n) {
  var o = Gj(n), r = e.search(/[1-9]/);
  return r = r === -1 ? e.length : r, e.substring(0, r) + e.substring(r, e.length).replace(o, "$1" + t);
}
function Ef(e) {
  var t = v.useRef(e);
  t.current = e;
  var n = v.useRef(function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t.current.apply(t, o);
  });
  return n.current;
}
function tu(e, t) {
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
function Xj(e) {
  if (!e)
    return e;
  var t = e[0] === "-";
  t && (e = e.substring(1, e.length));
  var n = e.split("."), o = n[0].replace(/^0+/, "") || "0", r = n[1] || "";
  return (t ? "-" : "") + o + (r ? "." + r : "");
}
function sg(e, t, n) {
  for (var o = "", r = n ? "0" : "", s = 0; s <= t - 1; s++)
    o += e[s] || r;
  return o;
}
function Nf(e, t) {
  return Array(t + 1).join(e);
}
function ag(e) {
  var t = e + "", n = t[0] === "-" ? "-" : "";
  n && (t = t.substring(1));
  var o = t.split(/[eE]/g), r = o[0], s = o[1];
  if (s = Number(s), !s)
    return n + r;
  r = r.replace(".", "");
  var a = 1 + s, i = r.length;
  return a < 0 ? r = "0." + Nf("0", Math.abs(a)) + r : a >= i ? r = r + Nf("0", a - i) : r = (r.substring(0, a) || "0") + "." + r.substring(a), n + r;
}
function Pf(e, t, n) {
  if (["", "-"].indexOf(e) !== -1)
    return e;
  var o = (e.indexOf(".") !== -1 || n) && t, r = tu(e), s = r.beforeDecimal, a = r.afterDecimal, i = r.hasNegation, c = parseFloat("0." + (a || "0")), d = a.length <= t ? "0." + a : c.toFixed(t), u = d.split("."), f = s;
  s && Number(u[0]) && (f = s.split("").reverse().reduce(function(y, x, w) {
    return y.length > w ? (Number(y[0]) + Number(x)).toString() + y.substring(1, y.length) : x + y;
  }, u[0]));
  var h = sg(u[1] || "", t, n), m = i ? "-" : "", g = o ? "." : "";
  return "" + m + f + g + h;
}
function Lo(e, t) {
  if (e.value = e.value, e !== null) {
    if (e.createTextRange) {
      var n = e.createTextRange();
      return n.move("character", t), n.select(), !0;
    }
    return e.selectionStart || e.selectionStart === 0 ? (e.focus(), e.setSelectionRange(t, t), !0) : (e.focus(), !1);
  }
}
var ig = Wj(function(e, t) {
  for (var n = 0, o = 0, r = e.length, s = t.length; e[n] === t[n] && n < r; )
    n++;
  for (; e[r - 1 - o] === t[s - 1 - o] && s - o > n && r - o > n; )
    o++;
  return {
    from: { start: n, end: r - o },
    to: { start: n, end: s - o }
  };
}), Jj = function(e, t) {
  var n = Math.min(e.selectionStart, t);
  return {
    from: { start: n, end: e.selectionEnd },
    to: { start: n, end: t }
  };
};
function Zj(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function Jl(e) {
  return Math.max(e.selectionStart, e.selectionEnd);
}
function Qj() {
  return typeof navigator < "u" && !(navigator.platform && /iPhone|iPod/.test(navigator.platform));
}
function eS(e) {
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
function tS(e) {
  var t = e.currentValue, n = e.formattedValue, o = e.currentValueIndex, r = e.formattedValueIndex;
  return t[o] === n[r];
}
function nS(e, t, n, o, r, s, a) {
  a === void 0 && (a = tS);
  var i = r.findIndex(function(k) {
    return k;
  }), c = e.slice(0, i);
  !t && !n.startsWith(c) && (t = c, n = c + n, o = o + c.length);
  for (var d = n.length, u = e.length, f = {}, h = new Array(d), m = 0; m < d; m++) {
    h[m] = -1;
    for (var g = 0, y = u; g < y; g++) {
      var x = a({
        currentValue: n,
        lastValue: t,
        formattedValue: e,
        currentValueIndex: m,
        formattedValueIndex: g
      });
      if (x && f[g] !== !0) {
        h[m] = g, f[g] = !0;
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
function Tf(e, t, n, o) {
  var r = e.length;
  if (t = Zj(t, 0, r), o === "left") {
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
function oS(e) {
  for (var t = Array.from({ length: e.length + 1 }).map(function() {
    return !0;
  }), n = 0, o = t.length; n < o; n++)
    t[n] = !!(zs(e[n]) || zs(e[n - 1]));
  return t;
}
function lg(e, t, n, o, r, s) {
  s === void 0 && (s = io);
  var a = Ef(function(g, y) {
    var x, w;
    return og(g) ? (w = "", x = "") : typeof g == "number" || y ? (w = typeof g == "number" ? ag(g) : g, x = o(w)) : (w = r(g, void 0), x = o(w)), { formattedValue: x, numAsString: w };
  }), i = v.useState(function() {
    return a(uo(e) ? t : e, n);
  }), c = i[0], d = i[1], u = Ef(function(g, y) {
    g.formattedValue !== c.formattedValue && d({
      formattedValue: g.formattedValue,
      numAsString: g.value
    }), s(g, y);
  }), f = e, h = n;
  uo(e) && (f = c.numAsString, h = !0);
  var m = a(f, h);
  return v.useMemo(function() {
    d(m);
  }, [m.formattedValue]), v.useEffect(function() {
    if (!uo(t) && uo(e) && c.formattedValue !== "") {
      var g = parseFloat(c.numAsString);
      u({
        formattedValue: c.formattedValue,
        value: c.numAsString,
        floatValue: isNaN(g) ? void 0 : g
      }, { event: void 0, source: Or.props });
    }
  }, []), [c, u];
}
function rS(e) {
  return e.replace(/[^0-9]/g, "");
}
function sS(e) {
  return e;
}
function aS(e) {
  var t = e.type;
  t === void 0 && (t = "text");
  var n = e.displayType;
  n === void 0 && (n = "input");
  var o = e.customInput, r = e.renderText, s = e.getInputRef, a = e.format;
  a === void 0 && (a = sS);
  var i = e.removeFormatting;
  i === void 0 && (i = rS);
  var c = e.defaultValue, d = e.valueIsNumericString, u = e.onValueChange, f = e.isAllowed, h = e.onChange;
  h === void 0 && (h = io);
  var m = e.onKeyDown;
  m === void 0 && (m = io);
  var g = e.onMouseUp;
  g === void 0 && (g = io);
  var y = e.onFocus;
  y === void 0 && (y = io);
  var x = e.onBlur;
  x === void 0 && (x = io);
  var w = e.value, C = e.getCaretBoundary;
  C === void 0 && (C = oS);
  var j = e.isValidInputCharacter;
  j === void 0 && (j = zs);
  var k = e.isCharacterSame, N = ng(e, ["type", "displayType", "customInput", "renderText", "getInputRef", "format", "removeFormatting", "defaultValue", "valueIsNumericString", "onValueChange", "isAllowed", "onChange", "onKeyDown", "onMouseUp", "onFocus", "onBlur", "value", "getCaretBoundary", "isValidInputCharacter", "isCharacterSame"]), L = lg(w, c, !!d, a, i, u), O = L[0], T = O.formattedValue, D = O.numAsString, M = L[1], B = v.useRef(), z = v.useRef({ formattedValue: T, numAsString: D }), _ = function(U, Y) {
    z.current = { formattedValue: U.formattedValue, numAsString: U.value }, M(U, Y);
  }, $ = v.useState(!1), V = $[0], R = $[1], E = v.useRef(null), I = v.useRef({
    setCaretTimeout: null,
    focusTimeout: null
  });
  v.useEffect(function() {
    return R(!0), function() {
      clearTimeout(I.current.setCaretTimeout), clearTimeout(I.current.focusTimeout);
    };
  }, []);
  var P = a, F = function(U, Y) {
    var oe = parseFloat(Y);
    return {
      formattedValue: U,
      value: Y,
      floatValue: isNaN(oe) ? void 0 : oe
    };
  }, H = function(U, Y, oe) {
    U.selectionStart === 0 && U.selectionEnd === U.value.length || (Lo(U, Y), I.current.setCaretTimeout = setTimeout(function() {
      U.value === oe && U.selectionStart !== Y && Lo(U, Y);
    }, 0));
  }, A = function(U, Y, oe) {
    return Tf(U, Y, C(U), oe);
  }, q = function(U, Y, oe) {
    var Ne = C(Y), Oe = nS(Y, T, U, oe, Ne, j, k);
    return Oe = Tf(Y, Oe, Ne), Oe;
  }, J = function(U) {
    var Y = U.formattedValue;
    Y === void 0 && (Y = "");
    var oe = U.input, Ne = U.source, Oe = U.event, xe = U.numAsString, ke;
    if (oe) {
      var st = U.inputValue || oe.value, Be = Jl(oe);
      oe.value = Y, ke = q(st, Y, Be), ke !== void 0 && H(oe, ke, Y);
    }
    Y !== T && _(F(Y, xe), { event: Oe, source: Ne });
  };
  v.useEffect(function() {
    var U = z.current, Y = U.formattedValue, oe = U.numAsString;
    (T !== Y || D !== oe) && _(F(T, D), {
      event: void 0,
      source: Or.props
    });
  }, [T, D]);
  var te = E.current ? Jl(E.current) : void 0, se = typeof window < "u" ? v.useLayoutEffect : v.useEffect;
  se(function() {
    var U = E.current;
    if (T !== z.current.formattedValue && U) {
      var Y = q(z.current.formattedValue, T, te);
      U.value = T, H(U, Y, T);
    }
  }, [T]);
  var ue = function(U, Y, oe) {
    var Ne = Y.target, Oe = B.current ? Jj(B.current, Ne.selectionEnd) : ig(T, U), xe = Object.assign(Object.assign({}, Oe), { lastValue: T }), ke = i(U, xe), st = P(ke);
    if (ke = i(st, void 0), f && !f(F(st, ke))) {
      var Be = Y.target, Se = Jl(Be), kt = q(U, T, Se);
      return Be.value = T, H(Be, kt, T), !1;
    }
    return J({
      formattedValue: st,
      numAsString: ke,
      inputValue: U,
      event: Y,
      source: oe,
      input: Y.target
    }), !0;
  }, fe = function(U, Y) {
    Y === void 0 && (Y = 0);
    var oe = U.selectionStart, Ne = U.selectionEnd;
    B.current = { selectionStart: oe, selectionEnd: Ne + Y };
  }, Ee = function(U) {
    var Y = U.target, oe = Y.value, Ne = ue(oe, U, Or.event);
    Ne && h(U), B.current = void 0;
  }, ne = function(U) {
    var Y = U.target, oe = U.key, Ne = Y.selectionStart, Oe = Y.selectionEnd, xe = Y.value;
    xe === void 0 && (xe = "");
    var ke;
    oe === "ArrowLeft" || oe === "Backspace" ? ke = Math.max(Ne - 1, 0) : oe === "ArrowRight" ? ke = Math.min(Ne + 1, xe.length) : oe === "Delete" && (ke = Ne);
    var st = 0;
    oe === "Delete" && Ne === Oe && (st = 1);
    var Be = oe === "ArrowLeft" || oe === "ArrowRight";
    if (ke === void 0 || Ne !== Oe && !Be) {
      m(U), fe(Y, st);
      return;
    }
    var Se = ke;
    if (Be) {
      var kt = oe === "ArrowLeft" ? "left" : "right";
      Se = A(xe, ke, kt), Se !== ke && U.preventDefault();
    } else oe === "Delete" && !j(xe[ke]) ? Se = A(xe, ke, "right") : oe === "Backspace" && !j(xe[ke]) && (Se = A(xe, ke, "left"));
    Se !== ke && H(Y, Se, xe), m(U), fe(Y, st);
  }, G = function(U) {
    var Y = U.target, oe = function() {
      var Ne = Y.selectionStart, Oe = Y.selectionEnd, xe = Y.value;
      if (xe === void 0 && (xe = ""), Ne === Oe) {
        var ke = A(xe, Ne);
        ke !== Ne && H(Y, ke, xe);
      }
    };
    oe(), requestAnimationFrame(function() {
      oe();
    }), g(U), fe(Y);
  }, le = function(U) {
    U.persist && U.persist();
    var Y = U.target, oe = U.currentTarget;
    E.current = Y, I.current.focusTimeout = setTimeout(function() {
      var Ne = Y.selectionStart, Oe = Y.selectionEnd, xe = Y.value;
      xe === void 0 && (xe = "");
      var ke = A(xe, Ne);
      ke !== Ne && !(Ne === 0 && Oe === xe.length) && H(Y, ke, xe), y(Object.assign(Object.assign({}, U), { currentTarget: oe }));
    }, 0);
  }, me = function(U) {
    E.current = null, clearTimeout(I.current.focusTimeout), clearTimeout(I.current.setCaretTimeout), x(U);
  }, ve = V && Qj() ? "numeric" : void 0, ee = Object.assign({ inputMode: ve }, N, {
    type: t,
    value: T,
    onChange: Ee,
    onKeyDown: ne,
    onMouseUp: G,
    onFocus: le,
    onBlur: me
  });
  if (n === "text")
    return r ? xr.createElement(xr.Fragment, null, r(T, N) || null) : xr.createElement("span", Object.assign({}, N, { ref: s }), T);
  if (o) {
    var K = o;
    return xr.createElement(K, Object.assign({}, ee, { ref: s }));
  }
  return xr.createElement("input", Object.assign({}, ee, { ref: s }));
}
function Mf(e, t) {
  var n = t.decimalScale, o = t.fixedDecimalScale, r = t.prefix;
  r === void 0 && (r = "");
  var s = t.suffix;
  s === void 0 && (s = "");
  var a = t.allowNegative, i = t.thousandsGroupStyle;
  if (i === void 0 && (i = "thousand"), e === "" || e === "-")
    return e;
  var c = yl(t), d = c.thousandSeparator, u = c.decimalSeparator, f = n !== 0 && e.indexOf(".") !== -1 || n && o, h = tu(e, a), m = h.beforeDecimal, g = h.afterDecimal, y = h.addNegation;
  return n !== void 0 && (g = sg(g, n, !!o)), d && (m = Yj(m, d, i)), r && (m = r + m), s && (g = g + s), y && (m = "-" + m), e = m + (f && u || "") + g, e;
}
function yl(e) {
  var t = e.decimalSeparator;
  t === void 0 && (t = ".");
  var n = e.thousandSeparator, o = e.allowedDecimalSeparators;
  return n === !0 && (n = ","), o || (o = [t, "."]), {
    decimalSeparator: t,
    thousandSeparator: n,
    allowedDecimalSeparators: o
  };
}
function iS(e, t) {
  e === void 0 && (e = "");
  var n = new RegExp("(-)"), o = new RegExp("(-)(.)*(-)"), r = n.test(e), s = o.test(e);
  return e = e.replace(/-/g, ""), r && !s && t && (e = "-" + e), e;
}
function lS(e, t) {
  return new RegExp("(^-)|[0-9]|" + rg(e), "g");
}
function cS(e, t, n) {
  return e === "" ? !0 : !t?.match(/\d/) && !n?.match(/\d/) && typeof e == "string" && !isNaN(Number(e));
}
function dS(e, t, n) {
  var o;
  t === void 0 && (t = eS(e));
  var r = n.allowNegative, s = n.prefix;
  s === void 0 && (s = "");
  var a = n.suffix;
  a === void 0 && (a = "");
  var i = n.decimalScale, c = t.from, d = t.to, u = d.start, f = d.end, h = yl(n), m = h.allowedDecimalSeparators, g = h.decimalSeparator, y = e[f] === g;
  if (zs(e) && (e === s || e === a) && t.lastValue === "")
    return e;
  if (f - u === 1 && m.indexOf(e[u]) !== -1) {
    var x = i === 0 ? "" : g;
    e = e.substring(0, u) + x + e.substring(u + 1, e.length);
  }
  var w = function(E, I, P) {
    var F = !1, H = !1;
    s.startsWith("-") ? F = !1 : E.startsWith("--") ? (F = !1, H = !0) : a.startsWith("-") && E.length === a.length ? F = !1 : E[0] === "-" && (F = !0);
    var A = F ? 1 : 0;
    return H && (A = 2), A && (E = E.substring(A), I -= A, P -= A), { value: E, start: I, end: P, hasNegation: F };
  }, C = w(e, u, f), j = C.hasNegation;
  o = C, e = o.value, u = o.start, f = o.end;
  var k = w(t.lastValue, c.start, c.end), N = k.start, L = k.end, O = k.value, T = e.substring(u, f);
  e.length && O.length && (N > O.length - a.length || L < s.length) && !(T && a.startsWith(T)) && (e = O);
  var D = 0;
  e.startsWith(s) ? D += s.length : u < s.length && (D = u), e = e.substring(D), f -= D;
  var M = e.length, B = e.length - a.length;
  e.endsWith(a) ? M = B : (f > B || f > e.length - a.length) && (M = f), e = e.substring(0, M), e = iS(j ? "-" + e : e, r), e = (e.match(lS(g)) || []).join("");
  var z = e.indexOf(g);
  e = e.replace(new RegExp(rg(g), "g"), function(E, I) {
    return I === z ? "." : "";
  });
  var _ = tu(e, r), $ = _.beforeDecimal, V = _.afterDecimal, R = _.addNegation;
  return d.end - d.start < c.end - c.start && $ === "" && y && !parseFloat(V) && (e = R ? "-" : ""), e;
}
function uS(e, t) {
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
function fS(e) {
  var t = yl(e), n = t.thousandSeparator, o = t.decimalSeparator, r = e.prefix;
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
function pS(e) {
  e = fS(e), e.decimalSeparator, e.allowedDecimalSeparators, e.thousandsGroupStyle;
  var t = e.suffix, n = e.allowNegative, o = e.allowLeadingZeros, r = e.onKeyDown;
  r === void 0 && (r = io);
  var s = e.onBlur;
  s === void 0 && (s = io);
  var a = e.thousandSeparator, i = e.decimalScale, c = e.fixedDecimalScale, d = e.prefix;
  d === void 0 && (d = "");
  var u = e.defaultValue, f = e.value, h = e.valueIsNumericString, m = e.onValueChange, g = ng(e, ["decimalSeparator", "allowedDecimalSeparators", "thousandsGroupStyle", "suffix", "allowNegative", "allowLeadingZeros", "onKeyDown", "onBlur", "thousandSeparator", "decimalScale", "fixedDecimalScale", "prefix", "defaultValue", "value", "valueIsNumericString", "onValueChange"]), y = yl(e), x = y.decimalSeparator, w = y.allowedDecimalSeparators, C = function(R) {
    return Mf(R, e);
  }, j = function(R, E) {
    return dS(R, E, e);
  }, k = uo(f) ? u : f, N = h ?? cS(k, d, t);
  uo(f) ? uo(u) || (N = N || typeof u == "number") : N = N || typeof f == "number";
  var L = function(R) {
    return og(R) ? R : (typeof R == "number" && (R = ag(R)), N && typeof i == "number" ? Pf(R, i, !!c) : R);
  }, O = lg(L(f), L(u), !!N, C, j, m), T = O[0], D = T.numAsString, M = T.formattedValue, B = O[1], z = function(R) {
    var E = R.target, I = R.key, P = E.selectionStart, F = E.selectionEnd, H = E.value;
    if (H === void 0 && (H = ""), (I === "Backspace" || I === "Delete") && F < d.length && H !== "-") {
      R.preventDefault();
      return;
    }
    if (P !== F) {
      r(R);
      return;
    }
    I === "Backspace" && H[0] === "-" && P === d.length + 1 && n && Lo(E, 1), i && c && (I === "Backspace" && H[P - 1] === x ? (Lo(E, P - 1), R.preventDefault()) : I === "Delete" && H[P] === x && R.preventDefault()), w?.includes(I) && H[P] === x && Lo(E, P + 1);
    var A = a === !0 ? "," : a;
    I === "Backspace" && H[P - 1] === A && Lo(E, P - 1), I === "Delete" && H[P] === A && Lo(E, P + 1), r(R);
  }, _ = function(R) {
    var E = D;
    if (E.match(/\d/g) || (E = ""), o || (E = Xj(E)), c && i && (E = Pf(E, i, c)), E !== D) {
      var I = Mf(E, e);
      B({
        formattedValue: I,
        value: E,
        floatValue: parseFloat(E)
      }, {
        event: R,
        source: Or.event
      });
    }
    s(R);
  }, $ = function(R) {
    return R === x ? !0 : zs(R);
  }, V = function(R) {
    var E = R.currentValue, I = R.lastValue, P = R.formattedValue, F = R.currentValueIndex, H = R.formattedValueIndex, A = E[F], q = P[H], J = ig(I, E), te = J.to, se = function(ue) {
      return j(ue).indexOf(".") + d.length;
    };
    return f === 0 && c && i && E[te.start] === x && se(E) < F && se(P) > H ? !1 : F >= te.start && F < te.end && w && w.includes(A) && q === x ? !0 : A === q;
  };
  return Object.assign(Object.assign({}, g), {
    value: M,
    valueIsNumericString: !1,
    isValidInputCharacter: $,
    isCharacterSame: V,
    onValueChange: B,
    format: C,
    removeFormatting: j,
    getCaretBoundary: function(R) {
      return uS(R, e);
    },
    onKeyDown: z,
    onBlur: _
  });
}
function hS(e) {
  var t = pS(e);
  return xr.createElement(aS, Object.assign({}, t));
}
function Rf(e, t) {
  return /\d/.test(e) || e === t;
}
function mS(e, t, n, o) {
  let r = 0;
  for (let s = 0; s < t && s < e.length; s += 1) Rf(e[s], o) && (r += 1);
  if (r === 0) return Math.min(t, n.length);
  for (let s = 0; s < n.length; s += 1) if (Rf(n[s], o) && (r -= 1, r === 0))
    return s + 1;
  return n.length;
}
function gS(e, t) {
  let n = 0;
  for (; t + n < e.length && /\d/.test(e[t + n]); ) n += 1;
  return n;
}
function vS(e, { decimalSeparator: t, thousandSeparator: n, allowedDecimalSeparators: o, thousandsGroupStyle: r }) {
  const s = new Set([...o, t].filter((m) => m.length === 1)), a = e.split(""), i = a.reduce((m, g, y) => (s.has(g) && m.push(y), m), []);
  if (i.length === 0) return e;
  const c = i[i.length - 1], d = a[c], u = i.filter((m) => a[m] === d).length, f = r === "wan" ? 4 : 3;
  let h = -1;
  return u === 1 && (d === t ? h = c : d === n ? h = gS(e, c + 1) === f ? -1 : c : h = c), a.map((m, g) => g === h ? t : s.has(m) && m !== n ? "" : m).join("");
}
function If({ direction: e, style: t, ...n }) {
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
var Tc = {
  root: "m_e2f5cd4e",
  controls: "m_95e17d22",
  control: "m_80b4b171"
};
const yS = /^(0\.0*|-0(\.0*)?)$/, Af = /^-?0\d+(\.\d+)?\.?$/, bS = /\.\d*0$/, cg = /^-?\d+\.$/;
function Mc(e) {
  return typeof e == "string" && e !== "" && !Number.isNaN(Number(e));
}
function Zl(e) {
  return typeof e == "bigint";
}
function Ql(e) {
  return typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : e === "" || Mc(e) && Number(e) < Number.MAX_SAFE_INTEGER;
}
function dg(e, t) {
  return e === "" || e === "-" || !t && e.startsWith("-") ? !1 : /^-?\d+$/.test(e);
}
function ec(e, t) {
  return typeof e == "bigint" ? !0 : e === "" || dg(e, t);
}
function Es(e) {
  if (!/^-?\d+$/.test(e)) return null;
  try {
    return BigInt(e);
  } catch {
    return null;
  }
}
function Ra(e) {
  if (typeof e == "bigint") return e;
  if (typeof e == "number" && Number.isFinite(e) && Number.isInteger(e)) return BigInt(e);
}
function Ja(e, t, n) {
  return t !== void 0 && e < t ? t : n !== void 0 && e > n ? n : e;
}
function wS(e) {
  return e.toString().replace(".", "").length;
}
function xS(e, t) {
  return (typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : !Number.isNaN(Number(e))) && !Number.isNaN(e) && wS(t) < 14 && t !== "";
}
function jS(e, t, n) {
  return e === void 0 ? !0 : (t === void 0 || e >= t) && (n === void 0 || e <= n);
}
const tc = {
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
}, ug = We((e, { size: t }) => ({ controls: { "--ni-chevron-size": Ze(t, "ni-chevron-size") } }));
function Lf(e, t) {
  return t ? `${e}.` : e;
}
function SS(e, t) {
  const n = cg.test(e), o = t.trim ? e.replace(/^0+(?=\d)/, "") : e, r = parseFloat(o);
  if (Number.isNaN(r)) return o;
  if (!t.clamp) return t.trim ? Lf(r, n) : e;
  const s = r > Number.MAX_SAFE_INTEGER && t.max !== void 0 ? t.max : mo(r, t.min, t.max);
  return !t.trim && s === r ? e : Lf(s, n);
}
function kS(e, t) {
  if (e === "" || e === "-") return e;
  const n = Es(e);
  return n === null ? e : t.clampBehavior === "blur" ? Ja(n, t.min, t.max) : n;
}
const zr = No((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "NumberInput"
  ], tc, e), { className: n, classNames: o, styles: r, unstyled: s, vars: a, onChange: i, onValueChange: c, value: d, defaultValue: u, max: f, min: h, step: m, hideControls: g, rightSection: y, isAllowed: x, clampBehavior: w, onBlur: C, allowDecimal: j, decimalScale: k, onKeyDown: N, onKeyDownCapture: L, handlersRef: O, startValue: T, disabled: D, rightSectionPointerEvents: M, allowNegative: B, readOnly: z, size: _, rightSectionWidth: $, stepHoldInterval: V, stepHoldDelay: R, allowLeadingZeros: E, withKeyboardEvents: I, trimLeadingZeroesOnBlur: P, allowedDecimalSeparators: F, selectAllOnFocus: H, onMinReached: A, onMaxReached: q, onFocus: J, attributes: te, ref: se, ...ue } = t, fe = B ?? !0, Ee = E ?? !0, ne = _e({
    name: "NumberInput",
    classes: Tc,
    props: t,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: te,
    vars: a,
    varsResolver: ug
  }), { resolvedClassNames: G, resolvedStyles: le } = Qi({
    classNames: o,
    styles: r,
    props: t
  }), me = v.useRef(Zl(d) || Zl(u) ? "bigint" : "number");
  Zl(d) ? me.current = "bigint" : typeof d == "number" && (me.current = "number");
  const ve = me.current === "bigint", [ee, K] = wt({
    value: d,
    defaultValue: u,
    finalValue: "",
    onChange: i
  }), U = R !== void 0 && V !== void 0, Y = v.useRef(null), oe = v.useRef(null), Ne = v.useRef(0), Oe = typeof h == "number" ? h : void 0, xe = typeof f == "number" ? f : void 0, ke = typeof m == "number" ? m : tc.step, st = typeof T == "number" ? T : tc.startValue, Be = Ra(h), Se = Ra(f), kt = Ra(m) ?? BigInt(1), ze = Ra(T) ?? BigInt(0), et = (Q) => !dg(Q, fe) || Ee && Af.test(Q) ? Q : Es(Q) ?? Q, Sn = (Q) => {
    const ce = Number(Q);
    return Number.isSafeInteger(ce) ? ce : void 0;
  }, Ot = (Q, ce) => {
    ce.source === "event" && K(ve ? et(Q.value) : xS(Q.floatValue, Q.value) && !yS.test(Q.value) && !(Ee && Af.test(Q.value)) && !bS.test(Q.value) && !cg.test(Q.value) ? Q.floatValue : Q.value), c?.(Q, ce);
  }, dn = (Q) => {
    const ce = String(Q).match(/(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/);
    return ce ? Math.max(0, (ce[1] ? ce[1].length : 0) - (ce[2] ? +ce[2] : 0)) : 0;
  }, zt = (Q) => {
    Y.current && typeof Q < "u" && Y.current.setSelectionRange(Q, Q);
  }, oo = v.useRef(wc);
  oo.current = () => {
    if (ve) {
      if (!ec(ee, fe)) return;
      let Xe;
      const Ue = ee;
      if (typeof Ue == "bigint") {
        const Ge = Ue + kt;
        Se !== void 0 && Ge > Se && q?.(), Xe = Se !== void 0 && Ge > Se ? Se : Ge;
      } else if (typeof Ue == "string" && Ue !== "") {
        const Ge = Es(Ue);
        if (Ge === null) return;
        const Ft = Ge + kt;
        Se !== void 0 && Ft > Se && q?.(), Xe = Se !== void 0 && Ft > Se ? Se : Ft;
      } else Xe = Ja(ze, Be, Se);
      const Pe = Xe.toString();
      K(Xe), c?.({
        floatValue: Sn(Xe),
        formattedValue: Pe,
        value: Pe
      }, { source: "increment" }), setTimeout(() => zt(Y.current?.value.length), 0);
      return;
    }
    if (!Ql(ee)) return;
    let Q;
    const ce = dn(ee), pt = dn(ke), Qt = Math.max(ce, pt), Le = 10 ** Qt;
    if (!Mc(ee) && (typeof ee != "number" || Number.isNaN(ee))) Q = mo(st, Oe, xe);
    else if (xe !== void 0) {
      const Xe = (Math.round(Number(ee) * Le) + Math.round(ke * Le)) / Le;
      Xe > xe && q?.(), Q = Xe <= xe ? Xe : xe;
    } else Q = (Math.round(Number(ee) * Le) + Math.round(ke * Le)) / Le;
    const Ve = Q.toFixed(Qt);
    K(parseFloat(Ve)), c?.({
      floatValue: parseFloat(Ve),
      formattedValue: Ve,
      value: Ve
    }, { source: "increment" }), setTimeout(() => zt(Y.current?.value.length), 0);
  };
  const ro = v.useRef(wc);
  ro.current = () => {
    if (ve) {
      if (!ec(ee, fe)) return;
      let Ue;
      const Pe = Be !== void 0 ? Be : fe ? void 0 : BigInt(0), Ge = ee;
      if (typeof Ge == "bigint") {
        const un = Ge - kt;
        Pe !== void 0 && un < Pe && A?.(), Ue = Pe !== void 0 && un < Pe ? Pe : un;
      } else if (typeof Ge == "string" && Ge !== "") {
        const un = Es(Ge);
        if (un === null) return;
        const hr = un - kt;
        Pe !== void 0 && hr < Pe && A?.(), Ue = Pe !== void 0 && hr < Pe ? Pe : hr;
      } else Ue = Ja(ze, Pe, Se);
      const Ft = Ue.toString();
      K(Ue), c?.({
        floatValue: Sn(Ue),
        formattedValue: Ft,
        value: Ft
      }, { source: "decrement" }), setTimeout(() => zt(Y.current?.value.length), 0);
      return;
    }
    if (!Ql(ee)) return;
    let Q;
    const ce = Oe !== void 0 ? Oe : fe ? Number.MIN_SAFE_INTEGER : 0, pt = dn(ee), Qt = dn(ke), Le = Math.max(pt, Qt), Ve = 10 ** Le;
    if (!Mc(ee) && typeof ee != "number" || Number.isNaN(ee)) Q = mo(st, ce, xe);
    else {
      const Ue = (Math.round(Number(ee) * Ve) - Math.round(ke * Ve)) / Ve;
      ce !== void 0 && Ue < ce && A?.(), Q = ce !== void 0 && Ue < ce ? ce : Ue;
    }
    const Xe = Q.toFixed(Le);
    K(parseFloat(Xe)), c?.({
      floatValue: parseFloat(Xe),
      formattedValue: Xe,
      value: Xe
    }, { source: "decrement" }), setTimeout(() => zt(Y.current?.value.length), 0);
  };
  const at = (Q) => {
    const ce = Q.clipboardData.getData("text"), pt = ue.decimalSeparator || ".", Qt = ue.thousandSeparator === !0 ? "," : ue.thousandSeparator === !1 ? void 0 : ue.thousandSeparator, Le = vS(ce, {
      decimalSeparator: pt,
      thousandSeparator: Qt,
      allowedDecimalSeparators: F || [".", ","],
      thousandsGroupStyle: ue.thousandsGroupStyle
    });
    if (Le !== ce) {
      Q.preventDefault();
      const Ve = Y.current;
      if (Ve) {
        const Xe = Ve.selectionStart ?? 0, Ue = Ve.selectionEnd ?? 0, Pe = Ve.value, Ge = Pe.substring(0, Xe) + Le + Pe.substring(Ue);
        Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set?.call(Ve, Ge), Ve.dispatchEvent(new Event("change", { bubbles: !0 }));
        const Ft = Xe + Le.length;
        setTimeout(() => zt(mS(Ge, Ft, Ve.value, pt)), 0);
      }
    }
    ue.onPaste?.(Q);
  }, Zt = (Q) => {
    N?.(Q), !(z || !I) && (Q.key === "ArrowUp" && (Q.preventDefault(), oo.current?.()), Q.key === "ArrowDown" && (Q.preventDefault(), ro.current?.()));
  }, Io = (Q) => {
    if (L?.(Q), Q.key === "Backspace") {
      const ce = Y.current;
      ce && ce.selectionStart === 0 && ce.selectionStart === ce.selectionEnd && (Q.preventDefault(), window.setTimeout(() => zt(0), 0));
    }
  }, pr = (Q) => {
    H && window.setTimeout(() => Y.current?.select(), 0), J?.(Q);
  }, Ao = (Q) => {
    let ce = ee;
    ve ? (w === "blur" && typeof ce == "bigint" && (ce = Ja(ce, Be, Se)), P && typeof ce == "string" && (ce = kS(ce, {
      min: Be,
      max: Se,
      clampBehavior: w
    }))) : typeof ce == "number" ? w === "blur" && (ce = mo(ce, Oe, xe)) : typeof ce == "string" && (ce = SS(ce, {
      min: Oe,
      max: xe,
      trim: !!P && dn(ce) < 15,
      clamp: w === "blur"
    })), ee !== ce && K(ce), C?.(Q);
  };
  Jp(O, {
    increment: oo.current,
    decrement: ro.current
  });
  const Ln = (Q) => {
    Q ? oo.current?.() : ro.current?.(), Ne.current += 1;
  }, W = (Q) => {
    if (Ln(Q), U) {
      const ce = typeof V == "number" ? V : V(Ne.current);
      oe.current = window.setTimeout(() => W(Q), ce);
    }
  }, we = (Q, ce) => {
    Q.preventDefault(), Y.current?.focus(), Ln(ce), U && (oe.current = window.setTimeout(() => W(ce), R));
  }, Fe = () => {
    oe.current && window.clearTimeout(oe.current), oe.current = null, Ne.current = 0;
  }, Dn = /* @__PURE__ */ l.jsxs("div", {
    ...ne("controls"),
    children: [/* @__PURE__ */ l.jsx(Pn, {
      ...ne("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: D || typeof ee == "number" && xe !== void 0 && ee >= xe || typeof ee == "bigint" && Se !== void 0 && ee >= Se,
      mod: { direction: "up" },
      onMouseDown: (Q) => Q.preventDefault(),
      onPointerDown: (Q) => {
        we(Q, !0);
      },
      onPointerUp: Fe,
      onPointerLeave: Fe,
      children: /* @__PURE__ */ l.jsx(If, { direction: "up" })
    }), /* @__PURE__ */ l.jsx(Pn, {
      ...ne("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: D || typeof ee == "number" && Oe !== void 0 && ee <= Oe || typeof ee == "bigint" && Be !== void 0 && ee <= Be,
      mod: { direction: "down" },
      onMouseDown: (Q) => Q.preventDefault(),
      onPointerDown: (Q) => {
        we(Q, !1);
      },
      onPointerUp: Fe,
      onPointerLeave: Fe,
      children: /* @__PURE__ */ l.jsx(If, { direction: "down" })
    })]
  });
  return /* @__PURE__ */ l.jsx(Xt, {
    component: hS,
    allowNegative: B,
    className: Yn(Tc.root, n),
    size: _,
    ...ue,
    inputMode: ve ? "numeric" : "decimal",
    readOnly: z,
    disabled: D,
    value: typeof ee == "bigint" ? ee.toString() : ee,
    getInputRef: rt(se, Y),
    onValueChange: Ot,
    rightSection: g || z || !(ve ? ec(ee, fe) : Ql(ee)) ? y : y || Dn,
    classNames: G,
    styles: le,
    unstyled: s,
    __staticSelector: "NumberInput",
    decimalScale: ve ? 0 : j ? k : 0,
    onPaste: at,
    onFocus: pr,
    onKeyDown: Zt,
    onKeyDownCapture: Io,
    rightSectionPointerEvents: M ?? (D ? "none" : void 0),
    rightSectionWidth: $ ?? `var(--ni-right-section-width-${_ || "sm"})`,
    allowLeadingZeros: E,
    allowedDecimalSeparators: F,
    onBlur: Ao,
    attributes: te,
    isAllowed: (Q) => {
      if (!(!x || x(Q))) return !1;
      if (w !== "strict") return !0;
      if (!ve) return jS(Q.floatValue, Oe, xe);
      if (Q.value === "" || Q.value === "-") return !0;
      const ce = Es(Q.value);
      return ce === null ? !0 : (Be === void 0 || ce >= Be) && (Se === void 0 || ce <= Se);
    }
  });
});
zr.classes = {
  ...Xt.classes,
  ...Tc
};
zr.varsResolver = ug;
zr.displayName = "@mantine/core/NumberInput";
const nu = v.createContext(null), ou = No(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, name: i, readOnly: c, disabled: d, ...u } = ie("RadioGroup", null, e), f = an(i), [h, m] = wt({
    value: t,
    defaultValue: n,
    finalValue: "",
    onChange: o
  }), g = (y) => !c && m(typeof y == "string" ? y : y.currentTarget.value);
  return /* @__PURE__ */ l.jsx(nu, {
    value: {
      value: h,
      onChange: g,
      size: r,
      name: f,
      disabled: d
    },
    children: /* @__PURE__ */ l.jsx(nn.Wrapper, {
      size: r,
      ...s,
      ...u,
      labelElement: "div",
      __staticSelector: "RadioGroup",
      children: /* @__PURE__ */ l.jsx(Tm, {
        role: "radiogroup",
        children: a
      })
    })
  });
}));
ou.classes = nn.Wrapper.classes;
ou.displayName = "@mantine/core/RadioGroup";
var fg = { card: "m_9dc8ae12" };
const pg = v.createContext(null), CS = { withBorder: !0 }, hg = We((e, { radius: t }) => ({ card: { "--card-radius": Dt(t) } })), bl = be((e) => {
  const t = ie("RadioCard", CS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: c, mod: d, withBorder: u, value: f, onClick: h, name: m, onKeyDown: g, attributes: y, ...x } = t, w = _e({
    name: "RadioCard",
    classes: fg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i,
    varsResolver: hg,
    rootSelector: "card"
  }), { dir: C } = Hi(), j = v.use(nu), k = typeof c == "boolean" ? c : j?.value === f || !1, N = m || j?.name, L = (O) => {
    if (g?.(O), !!N && [
      "ArrowDown",
      "ArrowUp",
      "ArrowLeft",
      "ArrowRight"
    ].includes(O.nativeEvent.code)) {
      O.preventDefault();
      const T = Array.from(document.querySelectorAll(`[role="radio"][name="${N}"]`)), D = T.findIndex((z) => z === O.target), M = D + 1 >= T.length ? 0 : D + 1, B = D - 1 < 0 ? T.length - 1 : D - 1;
      O.nativeEvent.code === "ArrowDown" && (T[M].focus(), T[M].click()), O.nativeEvent.code === "ArrowUp" && (T[B].focus(), T[B].click()), O.nativeEvent.code === "ArrowLeft" && (T[C === "ltr" ? B : M].focus(), T[C === "ltr" ? B : M].click()), O.nativeEvent.code === "ArrowRight" && (T[C === "ltr" ? M : B].focus(), T[C === "ltr" ? M : B].click());
    }
  };
  return /* @__PURE__ */ l.jsx(pg, {
    value: { checked: k },
    children: /* @__PURE__ */ l.jsx(Pn, {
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
        h?.(O), j?.onChange(f || "");
      },
      onKeyDown: L
    })
  });
});
bl.displayName = "@mantine/core/RadioCard";
bl.classes = fg;
bl.varsResolver = hg;
var mg = {
  indicator: "m_717d7ff6",
  icon: "m_3e4da632",
  "indicator--outline": "m_2980836c"
};
const ES = { icon: Zp }, gg = We((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = Zi({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--radio-size": Ze(o, "radio-size"),
    "--radio-radius": t === void 0 ? void 0 : Dt(t),
    "--radio-color": s === "outline" ? c : gt(n, e),
    "--radio-icon-size": typeof o == "number" ? `calc(${Ze(o, "radio-size")} * 0.4)` : Ze(o, "radio-icon-size"),
    "--radio-icon-color": r ? gt(r, e) : ra(a, e) ? ss({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), wl = be((e) => {
  const t = ie("RadioIndicator", ES, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: c, radius: d, color: u, iconColor: f, autoContrast: h, checked: m, mod: g, variant: y, disabled: x, attributes: w, ...C } = t, j = _e({
    name: "RadioIndicator",
    classes: mg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: w,
    vars: i,
    varsResolver: gg,
    rootSelector: "indicator"
  }), k = v.use(pg), N = typeof m == "boolean" ? m : k?.checked || !1;
  return /* @__PURE__ */ l.jsx(ae, {
    ...j("indicator", { variant: y }),
    variant: y,
    mod: [{
      checked: N,
      disabled: x
    }, g],
    ...C,
    children: /* @__PURE__ */ l.jsx(c, { ...j("icon") })
  });
});
wl.displayName = "@mantine/core/RadioIndicator";
wl.classes = mg;
wl.varsResolver = gg;
var vg = {
  root: "m_f3f1af94",
  inner: "m_89c4f5e4",
  icon: "m_f3ed6b2b",
  radio: "m_8a3dbb89",
  "radio--outline": "m_1bfe9d39"
};
const NS = {
  labelPosition: "right",
  withErrorStyles: !0
}, yg = We((e, { size: t, radius: n, color: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = Zi({
    color: o || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--radio-size": Ze(t, "radio-size"),
    "--radio-radius": n === void 0 ? void 0 : Dt(n),
    "--radio-color": s === "outline" ? c : gt(o, e),
    "--radio-icon-color": r ? gt(r, e) : ra(a, e) ? ss({
      color: o,
      theme: e,
      autoContrast: a
    }) : void 0,
    "--radio-icon-size": Ze(t, "radio-icon-size")
  } };
}), ko = be((e) => {
  const t = ie("Radio", NS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, id: c, size: d, label: u, labelPosition: f, description: h, error: m, radius: g, color: y, variant: x, disabled: w, wrapperProps: C, icon: j = Zp, rootRef: k, iconColor: N, onChange: L, mod: O, attributes: T, withErrorStyles: D, checked: M, ...B } = t, z = _e({
    name: "Radio",
    classes: vg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: T,
    vars: i,
    varsResolver: yg
  }), _ = v.use(nu), $ = _?.size ?? d, V = t.size ? d : $, { styleProps: R, rest: E } = Mh(B), I = an(c), P = [
    h ? `${I}-description` : void 0,
    m && typeof m != "boolean" ? `${I}-error` : void 0,
    E["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, F = _ ? _.value === E.value : void 0, H = {
    checked: F ?? M,
    name: E.name ?? _?.name,
    onChange: (A) => {
      _?.onChange(A), L?.(A);
    },
    disabled: _?.disabled ?? w
  };
  return /* @__PURE__ */ l.jsx(Xd, {
    ...z("root"),
    __staticSelector: "Radio",
    __stylesApiProps: t,
    id: I,
    size: V,
    labelPosition: f,
    label: u,
    description: h,
    error: m,
    disabled: H.disabled,
    classNames: n,
    styles: s,
    unstyled: a,
    "data-checked": (F ?? M) || void 0,
    variant: x,
    ref: k,
    mod: O,
    attributes: T,
    ...R,
    ...C,
    children: /* @__PURE__ */ l.jsxs(ae, {
      ...z("inner"),
      mod: { "label-position": f },
      children: [/* @__PURE__ */ l.jsx(ae, {
        ...z("radio", {
          focusable: !0,
          variant: x
        }),
        ...E,
        ...H,
        component: "input",
        mod: {
          error: !!m,
          "with-error-styles": D
        },
        id: I,
        type: "radio",
        "aria-describedby": P
      }), /* @__PURE__ */ l.jsx(j, {
        ...z("icon"),
        "aria-hidden": !0
      })]
    })
  });
});
ko.classes = vg;
ko.varsResolver = yg;
ko.displayName = "@mantine/core/Radio";
ko.Group = ou;
ko.Card = bl;
ko.Indicator = wl;
function PS({ offset: e, position: t, defaultOpened: n }) {
  const [o, r] = v.useState(n), s = v.useRef(null), { x: a, y: i, elements: c, refs: d, update: u, placement: f } = Qp({
    placement: t,
    middleware: [eh({
      crossAxis: !0,
      padding: 5,
      rootBoundary: "document"
    })]
  }), h = f.includes("right") ? e : t.includes("left") ? e * -1 : 0, m = f.includes("bottom") ? e : t.includes("top") ? e * -1 : 0, g = v.useCallback(({ clientX: y, clientY: x }) => {
    !Number.isFinite(y) || !Number.isFinite(x) || d.setPositionReference({ getBoundingClientRect() {
      return {
        width: 0,
        height: 0,
        x: y,
        y: x,
        left: y + h,
        top: x + m,
        right: y,
        bottom: x
      };
    } });
  }, [c.reference]);
  return v.useEffect(() => {
    if (d.floating.current) {
      const y = s.current;
      y.addEventListener("mousemove", g);
      const x = Sb(d.floating.current);
      return x.forEach((w) => {
        w.addEventListener("scroll", u);
      }), () => {
        y.removeEventListener("mousemove", g), x.forEach((w) => {
          w.removeEventListener("scroll", u);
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
var xl = {
  tooltip: "m_1b3c8819",
  arrow: "m_f898399f"
};
const TS = {
  refProp: "ref",
  withinPortal: !0,
  offset: 10,
  position: "right",
  zIndex: nr("popover")
}, bg = We((e, { radius: t, color: n }) => ({ tooltip: {
  "--tooltip-radius": t === void 0 ? void 0 : Dt(t),
  "--tooltip-bg": n ? gt(n, e) : void 0,
  "--tooltip-color": n ? "var(--mantine-color-white)" : void 0
} })), jl = be((e) => {
  const t = ie("TooltipFloating", TS, e), { children: n, refProp: o, withinPortal: r, style: s, className: a, classNames: i, styles: c, unstyled: d, radius: u, color: f, label: h, offset: m, position: g, multiline: y, zIndex: x, disabled: w, defaultOpened: C, variant: j, vars: k, portalProps: N, attributes: L, ref: O, ...T } = t, D = ar(), M = _e({
    name: "TooltipFloating",
    props: t,
    classes: xl,
    className: a,
    style: s,
    classNames: i,
    styles: c,
    unstyled: d,
    attributes: L,
    rootSelector: "tooltip",
    vars: k,
    varsResolver: bg
  }), { handleMouseMove: B, x: z, y: _, opened: $, boundaryRef: V, floating: R, setOpened: E } = PS({
    offset: m,
    position: g,
    defaultOpened: C
  }), I = qi(n);
  if (!I) throw new Error("[@mantine/core] Tooltip.Floating component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const P = rt(V, gd(I), O), F = I.props, H = (q) => {
    F.onMouseEnter?.(q), B(q), E(!0);
  }, A = (q) => {
    F.onMouseLeave?.(q), E(!1);
  };
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(ci, {
    ...N,
    withinPortal: r,
    children: /* @__PURE__ */ l.jsx(ae, {
      ...T,
      ...M("tooltip", { style: {
        ...xi(s, D),
        zIndex: x,
        display: !w && $ ? "block" : "none",
        top: Number.isFinite(_) ? Math.round(_) : "",
        left: Number.isFinite(z) ? Math.round(z) : ""
      } }),
      variant: j,
      ref: R,
      mod: { multiline: y },
      children: h
    })
  }), v.cloneElement(I, {
    ...F,
    [o]: P,
    onMouseEnter: H,
    onMouseLeave: A
  })] });
});
jl.classes = xl;
jl.varsResolver = bg;
jl.displayName = "@mantine/core/TooltipFloating";
const wg = v.createContext({ withinGroup: !1 }), MS = {
  openDelay: 0,
  closeDelay: 0
};
function ru(e) {
  const { openDelay: t, closeDelay: n, children: o } = ie("TooltipGroup", MS, e);
  return /* @__PURE__ */ l.jsx(wg, {
    value: { withinGroup: !0 },
    children: /* @__PURE__ */ l.jsx(kb, {
      delay: {
        open: t,
        close: n
      },
      children: o
    })
  });
}
ru.displayName = "@mantine/core/TooltipGroup";
ru.extend = (e) => e;
function RS(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function IS(e) {
  const t = RS(e.middlewares), n = [Ib(e.offset)];
  return t.shift && n.push(eh(typeof t.shift == "boolean" ? { padding: 8 } : {
    padding: 8,
    ...t.shift
  })), t.flip && n.push(typeof t.flip == "boolean" ? Wu() : Wu(t.flip)), n.push(Ab({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), t.inline ? n.push(typeof t.inline == "boolean" ? ql() : ql(t.inline)) : e.inline && n.push(ql()), n;
}
function AS(e) {
  const [t, n] = v.useState(e.defaultOpened), o = typeof e.opened == "boolean" ? e.opened : t, r = v.use(wg).withinGroup, s = an(), a = v.useCallback((N) => {
    n(N), N && x(s);
  }, [s]), { x: i, y: c, context: d, refs: u, placement: f, middlewareData: { arrow: { x: h, y: m } = {} } } = Qp({
    strategy: e.strategy,
    placement: e.position,
    open: o,
    onOpenChange: a,
    middleware: IS(e),
    whileElementsMounted: Lb
  }), { delay: g, currentId: y, setCurrentId: x } = Cb(d, { id: s }), { getReferenceProps: w, getFloatingProps: C } = Eb([
    Nb(d, {
      enabled: e.events?.hover,
      delay: r ? g : {
        open: e.openDelay,
        close: e.closeDelay
      },
      mouseOnly: !e.events?.touch,
      handleClose: e.interactive ? Pb() : null
    }),
    Tb(d, {
      enabled: e.events?.focus,
      visibleOnly: !0
    }),
    Mb(d, { role: "tooltip" }),
    Rb(d, { enabled: typeof e.opened > "u" })
  ]), j = v.useRef(f);
  Xi(() => {
    j.current !== f && (j.current = f, e.onPositionChange?.(f));
  }, [f]);
  const k = o && y && y !== s;
  return {
    x: i,
    y: c,
    arrowX: h,
    arrowY: m,
    reference: u.setReference,
    floating: u.setFloating,
    getFloatingProps: C,
    getReferenceProps: w,
    isGroupPhase: k,
    opened: o,
    placement: f
  };
}
const LS = {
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
  zIndex: nr("popover"),
  middlewares: {
    flip: !0,
    shift: !0,
    inline: !1
  }
}, xg = We((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
  const s = e.variantColorResolver({
    theme: e,
    color: n || e.primaryColor,
    autoContrast: r,
    variant: o || "filled"
  });
  return { tooltip: {
    "--tooltip-radius": t === void 0 ? void 0 : Dt(t),
    "--tooltip-bg": n ? s.background : void 0,
    "--tooltip-color": n ? s.color : void 0
  } };
}), lr = be((e) => {
  const t = ie("Tooltip", LS, e), { children: n, position: o, refProp: r, label: s, openDelay: a, closeDelay: i, onPositionChange: c, opened: d, defaultOpened: u, withinPortal: f, radius: h, color: m, classNames: g, styles: y, unstyled: x, style: w, className: C, withArrow: j, arrowSize: k, arrowOffset: N, arrowRadius: L, arrowPosition: O, offset: T, transitionProps: D, multiline: M, events: B, interactive: z, zIndex: _, disabled: $, onClick: V, onMouseEnter: R, onMouseLeave: E, inline: I, variant: P, keepMounted: F, vars: H, portalProps: A, mod: q, floatingStrategy: J, middlewares: te, autoContrast: se, attributes: ue, target: fe, ref: Ee, ...ne } = t, { dir: G } = Hi(), le = v.useRef(null), me = AS({
    position: Db(G, o),
    closeDelay: i,
    openDelay: a,
    onPositionChange: c,
    opened: d,
    defaultOpened: u,
    events: B,
    interactive: z,
    arrowRef: le,
    arrowOffset: N,
    offset: typeof T == "number" ? T + (j ? k / 2 : 0) : T,
    inline: I,
    strategy: J,
    middlewares: te
  });
  v.useEffect(() => {
    const xe = fe instanceof HTMLElement ? fe : typeof fe == "string" ? document.querySelector(fe) : fe?.current || null;
    xe && me.reference(xe);
  }, [fe, me]);
  const ve = _e({
    name: "Tooltip",
    props: t,
    classes: xl,
    className: C,
    style: w,
    classNames: g,
    styles: y,
    unstyled: x,
    attributes: ue,
    rootSelector: "tooltip",
    vars: H,
    varsResolver: xg
  }), ee = qi(n);
  if (!fe && !ee) throw new Error("[@mantine/core] Tooltip component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const K = ve("tooltip"), U = z && !$ && !!me.opened, Y = O === "merge" && j ? $b({
    position: me.placement,
    dir: G
  }) : void 0;
  if (fe) {
    const xe = uf(D, {
      duration: 100,
      transition: "fade"
    });
    return /* @__PURE__ */ l.jsx(l.Fragment, { children: /* @__PURE__ */ l.jsx(ci, {
      ...A,
      withinPortal: f,
      children: /* @__PURE__ */ l.jsx(gi, {
        ...xe,
        keepMounted: F,
        mounted: !$ && !!me.opened,
        duration: me.isGroupPhase ? 10 : xe.duration,
        children: (ke) => /* @__PURE__ */ l.jsxs(ae, {
          ...ne,
          "data-fixed": J === "fixed" || void 0,
          variant: P,
          mod: [{
            multiline: M,
            interactive: U
          }, q],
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
          children: [s, /* @__PURE__ */ l.jsx(Ku, {
            ref: le,
            arrowX: me.arrowX,
            arrowY: me.arrowY,
            visible: j,
            position: me.placement,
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
  const oe = ee.props, Ne = rt(me.reference, gd(ee), Ee), Oe = uf(D, {
    duration: 100,
    transition: "fade"
  });
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(ci, {
    ...A,
    withinPortal: f,
    children: /* @__PURE__ */ l.jsx(gi, {
      ...Oe,
      keepMounted: F,
      mounted: !$ && !!me.opened,
      duration: me.isGroupPhase ? 10 : Oe.duration,
      children: (xe) => /* @__PURE__ */ l.jsxs(ae, {
        ...ne,
        "data-fixed": J === "fixed" || void 0,
        variant: P,
        mod: [{
          multiline: M,
          interactive: U
        }, q],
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
        children: [s, /* @__PURE__ */ l.jsx(Ku, {
          ref: le,
          arrowX: me.arrowX,
          arrowY: me.arrowY,
          visible: j,
          position: me.placement,
          arrowSize: k,
          arrowOffset: N,
          arrowRadius: L,
          arrowPosition: O,
          ...ve("arrow")
        })]
      })
    })
  }), v.cloneElement(ee, me.getReferenceProps({
    onClick: V,
    onMouseEnter: R,
    onMouseLeave: E,
    onMouseMove: t.onMouseMove,
    onPointerDown: t.onPointerDown,
    onPointerEnter: t.onPointerEnter,
    ...oe,
    className: Yn(C, oe.className),
    [r]: Ne
  }))] });
});
lr.classes = xl;
lr.varsResolver = xg;
lr.displayName = "@mantine/core/Tooltip";
lr.Floating = jl;
lr.Group = ru;
var jg = {
  root: "m_cf365364",
  indicator: "m_9e182ccd",
  label: "m_1738fcb2",
  input: "m_1714d588",
  control: "m_69686b9b",
  innerLabel: "m_78882f40"
};
const DS = { withItemsBorders: !0 }, Sg = We((e, { radius: t, color: n, transitionDuration: o, size: r, transitionTimingFunction: s }) => ({ root: {
  "--sc-radius": t === void 0 ? void 0 : Dt(t),
  "--sc-color": n ? gt(n, e) : void 0,
  "--sc-shadow": n ? void 0 : "var(--mantine-shadow-xs)",
  "--sc-transition-duration": o === void 0 ? void 0 : `${o}ms`,
  "--sc-transition-timing-function": s,
  "--sc-padding": Ze(r, "sc-padding"),
  "--sc-font-size": vi(r)
} })), Co = No((e) => {
  const t = ie("SegmentedControl", DS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: c, value: d, defaultValue: u, onChange: f, size: h, name: m, disabled: g, readOnly: y, fullWidth: x, orientation: w, radius: C, color: j, transitionDuration: k, transitionTimingFunction: N, variant: L, autoContrast: O, withItemsBorders: T, mod: D, attributes: M, ref: B, ...z } = t, _ = _e({
    name: "SegmentedControl",
    props: t,
    classes: jg,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: M,
    vars: i,
    varsResolver: Sg
  }), $ = ar(), V = c.map((ne) => Wx(ne) ? {
    label: `${ne}`,
    value: ne
  } : ne), R = Bx(), [E, I] = v.useState(sf()), [P, F] = v.useState(null), [H, A] = v.useState({}), q = (ne, G) => {
    ne === null || H[G] === ne || (H[G] = ne, A({ ...H }));
  }, [J, te] = wt({
    value: d,
    defaultValue: u,
    finalValue: Array.isArray(c) ? V.find((ne) => !ne.disabled)?.value ?? c[0]?.value ?? null : null,
    onChange: f
  }), se = an(m), ue = V.map((ne) => `${ne.value}`), fe = V.map((ne) => /* @__PURE__ */ v.createElement(ae, {
    ..._("control"),
    mod: {
      active: J === ne.value,
      orientation: w
    },
    key: `${ne.value}`
  }, /* @__PURE__ */ v.createElement("input", {
    ..._("input"),
    disabled: g || ne.disabled,
    type: "radio",
    name: se,
    value: `${ne.value}`,
    id: `${se}-${ne.value}`,
    checked: J === ne.value,
    onChange: () => !y && te(ne.value),
    "data-focus-ring": $.focusRing,
    key: `${ne.value}-input`
  }), /* @__PURE__ */ v.createElement(ae, {
    component: "label",
    ..._("label"),
    mod: {
      active: J === ne.value && !(g || ne.disabled),
      disabled: g || ne.disabled,
      "read-only": y
    },
    htmlFor: `${se}-${ne.value}`,
    ref: (G) => q(G, `${ne.value}`),
    __vars: { "--sc-label-color": j !== void 0 ? ss({
      color: j,
      theme: $,
      autoContrast: O
    }) : void 0 },
    key: `${ne.value}-label`
  }, /* @__PURE__ */ l.jsx("span", {
    ..._("innerLabel"),
    children: ne.label
  })))), Ee = rt(B, F);
  return lf(() => {
    I(sf());
  }, [c.length]), lf(() => {
    A((ne) => {
      const G = {};
      return ue.forEach((le) => {
        le in ne && (G[le] = ne[le]);
      }), Object.keys(G).length === Object.keys(ne).length ? ne : G;
    });
  }, [ue]), c.length === 0 ? null : /* @__PURE__ */ l.jsxs(ae, {
    ..._("root"),
    variant: L,
    size: h,
    ref: Ee,
    mod: [{
      "full-width": x,
      orientation: w,
      initialized: R,
      "with-items-borders": T
    }, D],
    ...z,
    role: "radiogroup",
    "data-disabled": g,
    children: [typeof J < "u" && /* @__PURE__ */ l.jsx(rl, {
      target: H[`${J}`],
      parent: P,
      component: "span",
      transitionDuration: "var(--sc-transition-duration)",
      ..._("indicator")
    }, E), fe]
  });
});
Co.classes = jg;
Co.varsResolver = Sg;
Co.displayName = "@mantine/core/SegmentedControl";
const $S = {
  size: "sm",
  withCheckIcon: !0,
  allowDeselect: !0,
  checkIconPosition: "left",
  openOnFocus: !0
}, Tr = No((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "Select"
  ], $S, e), { classNames: n, styles: o, unstyled: r, vars: s, dropdownOpened: a, defaultDropdownOpened: i, onDropdownClose: c, onDropdownOpen: d, onFocus: u, onBlur: f, onClick: h, onChange: m, data: g, value: y, defaultValue: x, selectFirstOptionOnChange: w, selectFirstOptionOnDropdownOpen: C, onOptionSubmit: j, comboboxProps: k, readOnly: N, disabled: L, filter: O, limit: T, withScrollArea: D, maxDropdownHeight: M, floatingHeight: B, size: z, searchable: _, rightSection: $, checkIconPosition: V, withCheckIcon: R, withAlignedLabels: E, nothingFoundMessage: I, name: P, form: F, searchValue: H, defaultSearchValue: A, onSearchChange: q, allowDeselect: J, error: te, rightSectionPointerEvents: se, id: ue, clearable: fe, clearSectionMode: Ee, clearButtonProps: ne, hiddenInputProps: G, renderOption: le, onClear: me, autoComplete: ve, scrollAreaProps: ee, __defaultRightSection: K, __clearSection: U, __clearable: Y, chevronColor: oe, autoSelectOnBlur: Ne, openOnFocus: Oe, attributes: xe, ...ke } = t, st = v.useMemo(() => wm(g), [g]), Be = v.useRef({}), Se = v.useMemo(() => xm(st), [st]), kt = an(ue), [ze, et, Sn] = wt({
    value: y,
    defaultValue: x,
    finalValue: null,
    onChange: m
  }), Ot = ze != null ? `${ze}` in Se ? Se[`${ze}`] : Be.current[`${ze}`] : void 0, dn = Ox(Ot), [zt, oo, ro] = wt({
    value: H,
    defaultValue: A,
    finalValue: Ot ? Ot.label : "",
    onChange: q
  }), at = Kd({
    opened: a,
    defaultOpened: i,
    onDropdownOpen: () => {
      d?.(), C ? at.selectFirstOption() : at.updateSelectedOptionIndex("active", { scrollIntoView: !0 });
    },
    onDropdownClose: () => {
      c?.(), setTimeout(at.resetSelectedOption, 0);
    }
  }), Zt = (W) => {
    oo(W), at.resetSelectedOption();
  }, { resolvedClassNames: Io, resolvedStyles: pr } = Qi({
    props: t,
    styles: o,
    classNames: n
  });
  v.useEffect(() => {
    w && at.selectFirstOption();
  }, [w, zt]), v.useEffect(() => {
    y === null && Zt(""), y != null && Ot && (dn?.value !== Ot.value || dn?.label !== Ot.label) && Zt(Ot.label);
  }, [y, Ot]), v.useEffect(() => {
    !Sn && !ro && Zt(ze != null ? `${ze}` in Se ? Se[`${ze}`]?.label : Be.current[`${ze}`]?.label || "" : "");
  }, [Se, ze]), v.useEffect(() => {
    ze && `${ze}` in Se && (Be.current[`${ze}`] = Se[`${ze}`]);
  }, [Se, ze]);
  const Ao = /* @__PURE__ */ l.jsx(Ie.ClearButton, {
    ...ne,
    onClear: () => {
      et(null, null), Zt(""), me?.();
    }
  }), Ln = fe && ze != null && !L && !N;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsxs(Ie, {
    store: at,
    __staticSelector: "Select",
    classNames: Io,
    styles: pr,
    unstyled: r,
    readOnly: N,
    size: z,
    attributes: xe,
    floatingHeight: B,
    keepMounted: Ne,
    onOptionSubmit: (W) => {
      j?.(W);
      const we = J && `${Se[W].value}` == `${ze}` ? null : Se[W], Fe = we ? we.value : null;
      Fe !== ze && et(Fe, we), !Sn && Zt(Fe != null && we?.label || ""), at.closeDropdown();
    },
    ...k,
    children: [/* @__PURE__ */ l.jsx(Ie.Target, {
      targetType: _ ? "input" : "button",
      autoComplete: ve,
      withExpandedAttribute: !0,
      children: /* @__PURE__ */ l.jsx(Xt, {
        id: kt,
        __defaultRightSection: /* @__PURE__ */ l.jsx(Ie.Chevron, {
          size: z,
          error: te,
          unstyled: r,
          color: oe
        }),
        __clearSection: Ao,
        __clearable: Ln,
        __clearSectionMode: Ee,
        rightSection: $,
        rightSectionPointerEvents: se || "none",
        ...ke,
        size: z,
        __staticSelector: "Select",
        disabled: L,
        readOnly: N || !_,
        value: zt,
        onChange: (W) => {
          if (wj(W)) {
            if (!N) {
              const we = Hj(Se, W.currentTarget.value);
              we && `${we.value}` != `${ze}` && (et(we.value, we), !Sn && Zt(we.label));
            }
            return;
          }
          Zt(W.currentTarget.value), at.openDropdown(), w && at.selectFirstOption();
        },
        onFocus: (W) => {
          Oe && _ && at.openDropdown(), u?.(W);
        },
        onBlur: (W) => {
          Ne && at.clickSelectedOption(), at.closeDropdown();
          const we = ze != null && (`${ze}` in Se ? Se[`${ze}`] : Be.current[`${ze}`]);
          Zt(we && we.label || ""), f?.(W);
        },
        onClick: (W) => {
          _ ? at.openDropdown() : at.toggleDropdown(), h?.(W);
        },
        classNames: Io,
        styles: pr,
        unstyled: r,
        pointer: !_,
        error: te,
        attributes: xe
      })
    }), /* @__PURE__ */ l.jsx(bj, {
      data: st,
      hidden: N || L,
      filter: O,
      search: zt,
      limit: T,
      hiddenWhenEmpty: !I,
      withScrollArea: D,
      maxDropdownHeight: M,
      filterOptions: !!_ && Ot?.label !== zt,
      value: ze,
      checkIconPosition: V,
      withCheckIcon: R,
      withAlignedLabels: E,
      nothingFoundMessage: I,
      unstyled: r,
      labelId: ke.label ? `${kt}-label` : void 0,
      "aria-label": ke.label ? void 0 : ke["aria-label"],
      renderOption: le,
      scrollAreaProps: ee
    })]
  }), /* @__PURE__ */ l.jsx(Ie.HiddenInput, {
    value: ze,
    name: P,
    form: F,
    disabled: L,
    ...G
  })] });
});
Tr.classes = {
  ...Xt.classes,
  ...Ie.classes
};
Tr.displayName = "@mantine/core/Select";
function kg(e) {
  if (e !== void 0)
    return typeof e == "number" ? Je(e) : e;
}
function OS({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = ar(), i = t === void 0 ? e : t, c = o !== void 0, d = Md({
    "--sg-spacing-x": qt(Nr(e)),
    "--sg-spacing-y": qt(Nr(i)),
    "--sg-auto-rows": r,
    ...c ? { "--sg-min-col-width": kg(o) } : { "--sg-cols": Nr(n)?.toString() }
  }), u = Wa(a.breakpoints).reduce((h, m) => (h[m] || (h[m] = {}), typeof e == "object" && e[m] !== void 0 && (h[m]["--sg-spacing-x"] = qt(e[m])), typeof i == "object" && i[m] !== void 0 && (h[m]["--sg-spacing-y"] = qt(i[m])), !c && typeof n == "object" && n[m] !== void 0 && (h[m]["--sg-cols"] = n[m]), h), {}), f = Px(Wa(u), a.breakpoints).filter((h) => Wa(u[h.value]).length > 0).map((h) => ({
    query: `(min-width: ${a.breakpoints[h.value]})`,
    styles: u[h.value]
  }));
  return /* @__PURE__ */ l.jsx(Td, {
    styles: d,
    media: f,
    selector: s
  });
}
function nc(e) {
  return typeof e == "object" && e !== null ? Wa(e) : [];
}
function zS(e) {
  return e.sort((t, n) => mi(t) - mi(n));
}
function FS({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o }) {
  return zS(Array.from(/* @__PURE__ */ new Set([
    ...nc(e),
    ...nc(t),
    ...o !== void 0 ? [] : nc(n)
  ])));
}
function _S({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = t === void 0 ? e : t, i = o !== void 0, c = Md({
    "--sg-spacing-x": qt(Nr(e)),
    "--sg-spacing-y": qt(Nr(a)),
    "--sg-auto-rows": r,
    ...i ? { "--sg-min-col-width": kg(o) } : { "--sg-cols": Nr(n)?.toString() }
  }), d = FS({
    spacing: e,
    verticalSpacing: t,
    cols: n,
    minColWidth: o
  }), u = d.reduce((h, m) => (h[m] || (h[m] = {}), typeof e == "object" && e[m] !== void 0 && (h[m]["--sg-spacing-x"] = qt(e[m])), typeof a == "object" && a[m] !== void 0 && (h[m]["--sg-spacing-y"] = qt(a[m])), !i && typeof n == "object" && n[m] !== void 0 && (h[m]["--sg-cols"] = n[m]), h), {}), f = d.map((h) => ({
    query: `simple-grid (min-width: ${h})`,
    styles: u[h]
  }));
  return /* @__PURE__ */ l.jsx(Td, {
    styles: c,
    container: f,
    selector: s
  });
}
var Cg = {
  container: "m_925c2d2c",
  root: "m_2415a157"
};
const BS = {
  cols: 1,
  spacing: "md",
  type: "media"
}, Hn = be((e) => {
  const t = ie("SimpleGrid", BS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, cols: c, verticalSpacing: d, spacing: u, type: f, minColWidth: h, autoFlow: m, autoRows: g, attributes: y, ...x } = t, w = _e({
    name: "SimpleGrid",
    classes: Cg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i
  }), C = Th(), j = h !== void 0 ? m || "auto-fill" : void 0;
  return f === "container" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(_S, {
    ...t,
    selector: `.${C}`
  }), /* @__PURE__ */ l.jsx("div", {
    ...w("container"),
    children: /* @__PURE__ */ l.jsx(ae, {
      ...w("root", { className: C }),
      ...x,
      "data-auto-cols": j
    })
  })] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(OS, {
    ...t,
    selector: `.${C}`
  }), /* @__PURE__ */ l.jsx(ae, {
    ...w("root", { className: C }),
    ...x,
    "data-auto-cols": j
  })] });
});
Hn.classes = Cg;
Hn.displayName = "@mantine/core/SimpleGrid";
const [VS, HS] = eo("Table component was not found in the tree");
var da = {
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
function qS(e, t) {
  if (!t) return;
  const n = {};
  return t.columnBorder && e.withColumnBorders && (n["data-with-column-border"] = !0), t.rowBorder && e.withRowBorders && (n["data-with-row-border"] = !0), t.striped && e.striped && (n["data-striped"] = e.striped), t.highlightOnHover && e.highlightOnHover && (n["data-hover"] = !0), t.captionSide && e.captionSide && (n["data-side"] = e.captionSide), t.stickyHeader && e.stickyHeader && (n["data-sticky"] = !0), n;
}
function cr(e, t) {
  const n = `Table${e.charAt(0).toUpperCase()}${e.slice(1)}`, o = be((r) => {
    const s = ie(n, {}, r), { classNames: a, className: i, style: c, styles: d, ...u } = s, f = HS();
    return /* @__PURE__ */ l.jsx(ae, {
      component: e,
      ...qS(f, t),
      ...f.getStyles(e, {
        className: i,
        classNames: a,
        style: c,
        styles: d,
        props: s
      }),
      ...u
    });
  });
  return o.displayName = `@mantine/core/${n}`, o.classes = da, o;
}
const Rc = cr("th", { columnBorder: !0 }), Eg = cr("td", { columnBorder: !0 }), Za = cr("tr", {
  rowBorder: !0,
  striped: !0,
  highlightOnHover: !0
}), Ng = cr("thead", { stickyHeader: !0 }), Pg = cr("tbody"), Tg = cr("tfoot"), Mg = cr("caption", { captionSide: !0 }), US = { type: "scrollarea" }, Rg = We((e, { minWidth: t, maxHeight: n, type: o }) => ({ scrollContainer: {
  "--table-min-width": Je(t),
  "--table-max-height": Je(n),
  "--table-overflow": o === "native" ? "auto" : void 0
} })), Sl = be((e) => {
  const t = ie("TableScrollContainer", US, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: c, minWidth: d, maxHeight: u, type: f, scrollAreaProps: h, attributes: m, ...g } = t, y = _e({
    name: "TableScrollContainer",
    classes: da,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: m,
    vars: i,
    varsResolver: Rg,
    rootSelector: "scrollContainer"
  });
  return /* @__PURE__ */ l.jsx(ae, {
    component: f === "scrollarea" ? In : "div",
    ...f === "scrollarea" ? u ? {
      offsetScrollbars: "xy",
      ...h
    } : {
      offsetScrollbars: "x",
      ...h
    } : {},
    ...y("scrollContainer"),
    ...g,
    children: /* @__PURE__ */ l.jsx("div", {
      ...y("scrollContainerInner"),
      children: c
    })
  });
});
Sl.classes = da;
Sl.varsResolver = Rg;
Sl.displayName = "@mantine/core/TableScrollContainer";
function su({ data: e }) {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    e.caption && /* @__PURE__ */ l.jsx(Mg, { children: e.caption }),
    e.head && /* @__PURE__ */ l.jsx(Ng, { children: /* @__PURE__ */ l.jsx(Za, { children: e.head.map((t, n) => /* @__PURE__ */ l.jsx(Rc, { children: t }, n)) }) }),
    e.body && /* @__PURE__ */ l.jsx(Pg, { children: e.body.map((t, n) => /* @__PURE__ */ l.jsx(Za, { children: t.map((o, r) => /* @__PURE__ */ l.jsx(Eg, { children: o }, r)) }, n)) }),
    e.foot && /* @__PURE__ */ l.jsx(Tg, { children: /* @__PURE__ */ l.jsx(Za, { children: e.foot.map((t, n) => /* @__PURE__ */ l.jsx(Rc, { children: t }, n)) }) })
  ] });
}
su.displayName = "@mantine/core/TableDataRenderer";
const WS = {
  withRowBorders: !0,
  verticalSpacing: 7
}, Ig = We((e, { layout: t, captionSide: n, horizontalSpacing: o, verticalSpacing: r, borderColor: s, stripedColor: a, highlightOnHoverColor: i, striped: c, highlightOnHover: d, stickyHeaderOffset: u, stickyHeader: f }) => ({ table: {
  "--table-layout": t,
  "--table-caption-side": n,
  "--table-horizontal-spacing": qt(o),
  "--table-vertical-spacing": qt(r),
  "--table-border-color": s ? gt(s, e) : void 0,
  "--table-striped-color": c && a ? gt(a, e) : void 0,
  "--table-highlight-on-hover-color": d && i ? gt(i, e) : void 0,
  "--table-sticky-header-offset": f ? Je(u) : void 0
} })), yt = be((e) => {
  const t = ie("Table", WS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, horizontalSpacing: c, verticalSpacing: d, captionSide: u, stripedColor: f, highlightOnHoverColor: h, striped: m, highlightOnHover: g, withColumnBorders: y, withRowBorders: x, withTableBorder: w, borderColor: C, layout: j, data: k, children: N, stickyHeader: L, stickyHeaderOffset: O, mod: T, tabularNums: D, attributes: M, ...B } = t, z = _e({
    name: "Table",
    props: t,
    className: o,
    style: r,
    classes: da,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: M,
    rootSelector: "table",
    vars: i,
    varsResolver: Ig,
    stable: !0
  }), _ = m === !0 ? "odd" : m || void 0, $ = u || "bottom", V = v.useMemo(() => ({
    getStyles: z,
    stickyHeader: L,
    striped: _,
    highlightOnHover: g,
    withColumnBorders: y,
    withRowBorders: x,
    captionSide: $
  }), [
    z,
    L,
    _,
    g,
    y,
    x,
    $
  ]);
  return /* @__PURE__ */ l.jsx(VS, {
    value: V,
    children: /* @__PURE__ */ l.jsx(ae, {
      component: "table",
      mod: [{
        withTableBorder: w,
        tabularNums: D
      }, T],
      ...z("table"),
      ...B,
      children: N || !!k && /* @__PURE__ */ l.jsx(su, { data: k })
    })
  });
});
yt.classes = da;
yt.varsResolver = Ig;
yt.displayName = "@mantine/core/Table";
yt.Td = Eg;
yt.Th = Rc;
yt.Tr = Za;
yt.Thead = Ng;
yt.Tbody = Pg;
yt.Tfoot = Tg;
yt.Caption = Mg;
yt.ScrollContainer = Sl;
yt.DataRenderer = su;
const [KS, au] = eo("Tabs component was not found in the tree");
var ua = {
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
const iu = be((e) => {
  const t = ie("TabsList", null, e), { children: n, className: o, grow: r, justify: s, classNames: a, styles: i, style: c, mod: d, ...u } = t, f = au();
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
    ...u,
    children: n
  });
});
iu.classes = ua;
iu.displayName = "@mantine/core/TabsList";
const lu = be((e) => {
  const t = ie("TabsPanel", null, e), { children: n, className: o, value: r, classNames: s, styles: a, style: i, mod: c, keepMounted: d, ...u } = t, f = Nh(), h = au();
  v.useEffect(() => (h.setMountedPanel(r, !0), () => {
    h.setMountedPanel(r, !1);
  }), [r]);
  const m = h.value === r, g = h.keepMounted || d, y = h.keepMountedMode !== "display-none", x = g && y && f !== "test" ? /* @__PURE__ */ l.jsx(v.Activity, {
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
    children: x
  });
});
lu.classes = ua;
lu.displayName = "@mantine/core/TabsPanel";
const cu = be((e) => {
  const t = ie("TabsTab", null, e), { className: n, children: o, rightSection: r, leftSection: s, value: a, onClick: i, onKeyDown: c, disabled: d, color: u, style: f, classNames: h, styles: m, vars: g, mod: y, tabIndex: x, ...w } = t, C = ar(), { dir: j } = Hi(), k = au(), N = a === k.value, L = (T) => {
    k.onChange(k.allowTabDeactivation && a === k.value ? null : a), i?.(T);
  }, O = {
    classNames: h,
    styles: m,
    props: t
  };
  return /* @__PURE__ */ l.jsxs(Pn, {
    ...k.getStyles("tab", {
      className: n,
      style: f,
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
    __vars: { "--tabs-color": u ? gt(u, C) : void 0 },
    onKeyDown: Kp({
      siblingSelector: '[role="tab"]',
      parentSelector: '[role="tablist"]',
      activateOnFocus: k.activateTabWithKeyboard,
      loop: k.loop,
      orientation: k.orientation || "horizontal",
      dir: j,
      onKeyDown: c
    }),
    ...w,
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
cu.classes = ua;
cu.displayName = "@mantine/core/TabsTab";
const Df = "Tabs.Tab or Tabs.Panel component was rendered with invalid value or without value", GS = {
  keepMounted: !0,
  keepMountedMode: "activity",
  orientation: "horizontal",
  loop: !0,
  activateTabWithKeyboard: !0,
  variant: "default",
  placement: "left"
}, Ag = We((e, { radius: t, color: n, autoContrast: o }) => ({ root: {
  "--tabs-radius": Dt(t),
  "--tabs-color": gt(n, e),
  "--tabs-text-color": ra(o, e) ? ss({
    color: n,
    theme: e,
    autoContrast: o
  }) : void 0
} })), vt = be((e) => {
  const t = ie("Tabs", GS, e), { defaultValue: n, value: o, onChange: r, orientation: s, children: a, loop: i, id: c, activateTabWithKeyboard: d, allowTabDeactivation: u, variant: f, color: h, radius: m, inverted: g, placement: y, keepMounted: x, keepMountedMode: w, classNames: C, styles: j, unstyled: k, className: N, style: L, vars: O, autoContrast: T, mod: D, attributes: M, ...B } = t, z = an(c), _ = v.useRef(/* @__PURE__ */ new Set()), $ = Ix(), V = v.useCallback((P, F) => {
    const H = _.current;
    F && !H.has(P) ? (H.add(P), $()) : !F && H.has(P) && (H.delete(P), $());
  }, []), [R, E] = wt({
    value: o,
    defaultValue: n,
    finalValue: null,
    onChange: r
  }), I = _e({
    name: "Tabs",
    props: t,
    classes: ua,
    className: N,
    style: L,
    classNames: C,
    styles: j,
    unstyled: k,
    attributes: M,
    vars: O,
    varsResolver: Ag
  });
  return /* @__PURE__ */ l.jsx(KS, {
    value: {
      placement: y,
      value: R,
      orientation: s,
      id: z,
      loop: i,
      activateTabWithKeyboard: d,
      getTabId: bi(`${z}-tab`, Df),
      getPanelId: bi(`${z}-panel`, Df),
      onChange: E,
      allowTabDeactivation: u,
      variant: f,
      color: h,
      radius: m,
      inverted: g,
      keepMounted: x,
      keepMountedMode: w,
      unstyled: k,
      getStyles: I,
      mountedPanels: _,
      setMountedPanel: V
    },
    children: /* @__PURE__ */ l.jsx(ae, {
      id: z,
      variant: f,
      mod: [{
        orientation: s,
        inverted: s === "horizontal" && g,
        placement: s === "vertical" && y
      }, D],
      ...I("root"),
      ...B,
      children: a
    })
  });
});
vt.classes = ua;
vt.varsResolver = Ag;
vt.displayName = "@mantine/core/Tabs";
vt.Tab = cu;
vt.Panel = lu;
vt.List = iu;
const Qe = be((e) => {
  const t = ie([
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
function Fs(e, t) {
  for (const n of t) {
    if (n.value === e) return n;
    if (Array.isArray(n.children)) {
      const o = Fs(e, n.children);
      if (o) return o;
    }
  }
  return null;
}
function ji(e, t, n = []) {
  const o = Fs(e, t);
  return o ? !Array.isArray(o.children) || o.children.length === 0 ? [o.value] : (o.children.forEach((r) => {
    Array.isArray(r.children) && r.children.length > 0 ? ji(r.value, t, n) : n.push(r.value);
  }), n) : n;
}
function Lg(e) {
  return e.reduce((t, n) => (Array.isArray(n.children) && n.children.length > 0 ? t.push(...Lg(n.children)) : t.push(n.value), t), []);
}
function kl(e, t, n = []) {
  const o = [];
  for (const r of e) if (Array.isArray(r.children) && r.children.length > 0) {
    const s = kl(r.children, t, n);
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
function YS(e, t, n) {
  return n.length === 0 ? !1 : n.includes(e) ? !0 : kl(t, n).result.some((o) => o.value === e && o.checked);
}
const XS = $h(YS);
function JS(e, t, n) {
  return n.length === 0 ? !1 : kl(t, n).result.some((o) => o.value === e && o.indeterminate);
}
const ZS = $h(JS);
function Dg(e, t, n, o = {}) {
  return t.forEach((r) => {
    o[r.value] = r.value in e ? e[r.value] : r.value === n, Array.isArray(r.children) && Dg(e, r.children, n, o);
  }), o;
}
function QS(e, t, n) {
  if (n) return e;
  const o = [];
  return e.forEach((r) => o.push(...ji(r, t))), Array.from(new Set(o));
}
function $g(e) {
  const t = [];
  for (const n of e)
    t.push(n.value), Array.isArray(n.children) && n.children.length > 0 && t.push(...$g(n.children));
  return t;
}
function Og({ initialSelectedState: e = [], expandedState: t, initialCheckedState: n = [], checkedState: o, initialExpandedState: r = {}, selectedState: s, multiple: a = !1, onNodeCollapse: i, onNodeExpand: c, onCheckedStateChange: d, onSelectedStateChange: u, onExpandedStateChange: f, onLoadChildren: h, checkStrictly: m = !1 } = {}) {
  const [g, y] = v.useState([]), [x, w] = wt({
    value: t,
    defaultValue: r,
    finalValue: {},
    onChange: f
  }), [C, j] = wt({
    value: s,
    defaultValue: e,
    finalValue: [],
    onChange: u
  }), [k, N] = wt({
    value: o,
    defaultValue: n,
    finalValue: [],
    onChange: d
  }), [L, O] = v.useState(null), T = v.useRef(/* @__PURE__ */ new Set()), D = v.useRef(/* @__PURE__ */ new Set()), [M, B] = v.useState([]), [z, _] = v.useState({}), $ = v.useCallback((K) => {
    w(Dg(x, K, C)), N(QS(k, K, m)), y(K);
  }, [
    C,
    k,
    x,
    m
  ]), V = v.useCallback(async (K) => {
    if (h && !(T.current.has(K) || D.current.has(K))) {
      T.current.add(K), B(Array.from(T.current)), _((U) => {
        if (!(K in U)) return U;
        const Y = { ...U };
        return delete Y[K], Y;
      });
      try {
        await h(K), D.current.add(K);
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
  }, [h]), R = v.useCallback((K) => {
    if (!h) return;
    const U = Fs(K, g);
    U && U.hasChildren && !Array.isArray(U.children) && V(K);
  }, [
    h,
    g,
    V
  ]), E = v.useCallback((K) => {
    const U = {
      ...x,
      [K]: !x[K]
    };
    U[K] ? c?.(K) : i?.(K), U[K] && R(K), w(U);
  }, [
    i,
    c,
    x,
    R
  ]), I = v.useCallback((K) => {
    x[K] !== !1 && i?.(K), w({
      ...x,
      [K]: !1
    });
  }, [i, x]), P = v.useCallback((K) => {
    x[K] !== !0 && c?.(K), R(K), w({
      ...x,
      [K]: !0
    });
  }, [
    c,
    x,
    R
  ]), F = v.useCallback(() => {
    const K = { ...x };
    Object.keys(K).forEach((U) => {
      K[U] = !0, R(U);
    }), w(K);
  }, [x, R]), H = v.useCallback(() => {
    const K = { ...x };
    Object.keys(K).forEach((U) => {
      K[U] = !1;
    }), w(K);
  }, [x]), A = v.useCallback((K) => {
    if (!a)
      return C.includes(K) ? (O(null), []) : (O(K), [K]);
    if (C.includes(K))
      return O(null), C.filter((U) => U !== K);
    O(K), j([...C, K]);
  }, [C]), q = v.useCallback((K) => {
    O(K), j(a ? C.includes(K) ? C : [...C, K] : [K]);
  }, [C]), J = v.useCallback((K) => {
    L === K && O(null), j(C.filter((U) => U !== K));
  }, [C]), te = v.useCallback(() => {
    j([]), O(null);
  }, []), se = v.useCallback((K) => {
    if (m)
      k.includes(K) || N([...k, K]);
    else {
      const U = ji(K, g);
      N(Array.from(/* @__PURE__ */ new Set([...k, ...U])));
    }
  }, [
    g,
    k,
    m
  ]), ue = v.useCallback((K) => {
    if (m) N(k.filter((U) => U !== K));
    else {
      const U = ji(K, g);
      N(k.filter((Y) => !U.includes(Y)));
    }
  }, [
    g,
    k,
    m
  ]), fe = v.useCallback(() => {
    N(m ? $g(g) : Lg(g));
  }, [g, m]), Ee = v.useCallback(() => {
    N([]);
  }, []), ne = v.useCallback(() => m ? k.map((K) => {
    const U = Fs(K, g);
    return {
      checked: !0,
      indeterminate: !1,
      value: K,
      hasChildren: U ? Array.isArray(U.children) && U.children.length > 0 || !!U.hasChildren : !1
    };
  }) : kl(g, k).result, [
    m,
    k,
    g
  ]), G = v.useCallback((K) => m ? k.includes(K) : XS(K, g, k), [
    m,
    k,
    g
  ]), le = v.useCallback((K) => m ? !1 : ZS(K, g, k), [
    m,
    k,
    g
  ]), me = v.useCallback((K) => M.includes(K), [M]), ve = v.useCallback((K) => z[K] || null, [z]), ee = v.useCallback((K) => {
    D.current.delete(K), _((U) => {
      if (!(K in U)) return U;
      const Y = { ...U };
      return delete Y[K], Y;
    });
  }, []);
  return v.useMemo(() => ({
    checkStrictly: m,
    multiple: a,
    expandedState: x,
    selectedState: C,
    checkedState: k,
    anchorNode: L,
    initialize: $,
    toggleExpanded: E,
    collapse: I,
    expand: P,
    expandAllNodes: F,
    collapseAllNodes: H,
    setExpandedState: w,
    checkNode: se,
    uncheckNode: ue,
    checkAllNodes: fe,
    uncheckAllNodes: Ee,
    setCheckedState: N,
    toggleSelected: A,
    select: q,
    deselect: J,
    clearSelected: te,
    setSelectedState: j,
    getCheckedNodes: ne,
    isNodeChecked: G,
    isNodeIndeterminate: le,
    isNodeLoading: me,
    getNodeLoadError: ve,
    loadNode: V,
    invalidateNode: ee
  }), [
    m,
    a,
    x,
    C,
    k,
    L,
    $,
    E,
    I,
    P,
    F,
    H,
    w,
    se,
    ue,
    fe,
    Ee,
    N,
    A,
    q,
    J,
    te,
    j,
    ne,
    G,
    le,
    me,
    ve,
    V,
    ee
  ]);
}
function ek(e, t, n) {
  const o = Fs(t, e);
  if (!o || !o.children) return !1;
  function r(s) {
    for (const a of s)
      if (a.value === n || a.children && r(a.children)) return !0;
    return !1;
  }
  return r(o.children);
}
function tk(e, t, n, o) {
  const r = t.getBoundingClientRect(), s = e.clientY - r.top, a = r.height;
  return n ? o ? s < a * 0.5 ? "before" : "inside" : s < a * 0.25 ? "before" : s > a * 0.75 ? "after" : "inside" : s < a * 0.5 ? "before" : "after";
}
const nk = {
  elementProps: {},
  dragHandleProps: void 0
};
function ok({ nodeValue: e, hasChildren: t, isExpanded: n, data: o, onDragDrop: r, dragStateRef: s, allowDrop: a, withDragHandle: i }) {
  const [c, d] = v.useState(!1);
  return v.useEffect(() => {
    if (!i || !c) return;
    const y = () => d(!1);
    return window.addEventListener("mouseup", y), () => window.removeEventListener("mouseup", y);
  }, [i, c]), r ? {
    elementProps: {
      draggable: i ? c : !0,
      onDragStart: (y) => {
        if (i && !c) return;
        y.stopPropagation(), y.dataTransfer.effectAllowed = "move", y.dataTransfer.setData("text/plain", e), s.current.draggedValue = e;
        const x = y.currentTarget, w = x.closest("[role=treeitem]");
        w && w.setAttribute("data-dragging", "true"), requestAnimationFrame(() => {
          x.setAttribute("data-dragging", "true");
        });
      },
      onDragOver: (y) => {
        const x = s.current.draggedValue;
        if (!x || x === e || ek(o, x, e)) return;
        const w = y.currentTarget, C = tk(y, w, t, n);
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
        C && C.removeAttribute("data-drag-over"), s.current.draggedValue = null, s.current.currentDropTarget = null, i && d(!1);
      }
    },
    dragHandleProps: i ? { onMouseDown: () => d(!0) } : void 0
  } : nk;
}
function $f(e, t, n) {
  if (!e || !t) return [];
  const o = n.indexOf(e), r = n.indexOf(t), s = Math.min(o, r), a = Math.max(o, r);
  return n.slice(s, a + 1);
}
function rk(e, t) {
  for (let n = e; n && n !== t; ) {
    if (n.style.display === "none") return !1;
    n = n.parentElement;
  }
  return !0;
}
function du({ node: e, getStyles: t, rootIndex: n, controller: o, expandOnClick: r, selectOnClick: s, isSubtree: a, level: i = 1, renderNode: c, flatValues: d, allowRangeSelection: u, expandOnSpace: f, checkOnSpace: h, keepMounted: m, onDragDrop: g, allowDrop: y, withDragHandle: x, dragStateRef: w, data: C }) {
  const j = v.useRef(null), k = Array.isArray(e.children) && e.children.length > 0, N = !!e.hasChildren && !k, L = k || N, O = o.isNodeLoading(e.value), T = o.getNodeLoadError(e.value), D = o.expandedState[e.value] || !1, M = (e.children || []).map((I) => /* @__PURE__ */ l.jsx(du, {
    node: I,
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
    expandOnSpace: f,
    checkOnSpace: h,
    keepMounted: m,
    onDragDrop: g,
    allowDrop: y,
    withDragHandle: x,
    dragStateRef: w,
    data: C
  }, I.value)), { elementProps: B, dragHandleProps: z } = ok({
    nodeValue: e.value,
    hasChildren: L,
    isExpanded: D,
    data: C,
    onDragDrop: g,
    dragStateRef: w,
    allowDrop: y,
    withDragHandle: x
  }), _ = (I) => {
    if (I.nativeEvent.code === "ArrowRight")
      if (I.stopPropagation(), I.preventDefault(), D) {
        const P = I.currentTarget.querySelector("[role=treeitem]");
        P?.setAttribute("data-focus-ring", "true"), P?.focus();
      } else o.expand(e.value);
    if (I.nativeEvent.code === "ArrowLeft") {
      if (I.stopPropagation(), I.preventDefault(), D && L) o.collapse(e.value);
      else if (a) {
        const P = Gu(I.currentTarget, "[role=treeitem]");
        P?.setAttribute("data-focus-ring", "true"), P?.focus();
      }
    }
    if (I.nativeEvent.code === "ArrowDown" || I.nativeEvent.code === "ArrowUp") {
      const P = Gu(I.currentTarget, "[data-tree-root]");
      if (!P) return;
      I.stopPropagation(), I.preventDefault();
      const F = Array.from(P.querySelectorAll("[role=treeitem]")).filter((J) => rk(J, P)), H = F.indexOf(I.currentTarget);
      if (H === -1) return;
      const A = I.nativeEvent.code === "ArrowDown" ? H + 1 : H - 1, q = F[A];
      if (q?.setAttribute("data-focus-ring", "true"), q?.focus(), I.shiftKey) {
        const J = F[A];
        J && o.setSelectedState($f(o.anchorNode, J.dataset.value, d));
      }
    }
    I.nativeEvent.code === "Space" && (f && (I.stopPropagation(), I.preventDefault(), o.toggleExpanded(e.value)), h && (I.stopPropagation(), I.preventDefault(), o.isNodeChecked(e.value) ? o.uncheckNode(e.value) : o.checkNode(e.value)));
  }, $ = (I) => {
    I.stopPropagation(), u && I.shiftKey && o.anchorNode ? (o.setSelectedState($f(o.anchorNode, e.value, d)), j.current?.focus()) : (r && o.toggleExpanded(e.value), s && o.select(e.value), j.current?.focus());
  }, V = o.selectedState.includes(e.value), R = {
    ...t("label"),
    onClick: $,
    "data-selected": V || void 0,
    "data-value": e.value,
    ...B
  }, E = D && O && M.length === 0;
  return /* @__PURE__ */ l.jsxs("li", {
    ...t("node", { style: { "--label-offset": `calc(var(--level-offset) * ${i - 1})` } }),
    role: "treeitem",
    "aria-selected": V,
    "data-value": e.value,
    "data-selected": V || void 0,
    "data-level": i,
    tabIndex: n === 0 ? 0 : -1,
    onKeyDown: _,
    onBlur: (I) => {
      I.currentTarget.contains(I.relatedTarget) || I.currentTarget.removeAttribute("data-focus-ring");
    },
    ref: j,
    children: [
      typeof c == "function" ? c({
        node: e,
        level: i,
        selected: V,
        isRoot: i === 1,
        tree: o,
        expanded: D,
        hasChildren: L,
        isLoading: O,
        loadError: T,
        elementProps: R,
        dragHandleProps: z
      }) : /* @__PURE__ */ l.jsx("div", {
        ...R,
        children: e.label
      }),
      E && /* @__PURE__ */ l.jsx(ae, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": i,
        children: /* @__PURE__ */ l.jsx("li", {
          ...t("node", { style: { "--label-offset": `calc(var(--level-offset) * ${i})` } }),
          children: /* @__PURE__ */ l.jsx("div", {
            ...t("label"),
            children: /* @__PURE__ */ l.jsx(Rh, {
              size: 16,
              style: { marginInlineStart: 4 }
            })
          })
        })
      }),
      m && M.length > 0 ? /* @__PURE__ */ l.jsx(v.Activity, {
        mode: D ? "visible" : "hidden",
        children: /* @__PURE__ */ l.jsx(ae, {
          component: "ul",
          role: "group",
          ...t("subtree"),
          "data-level": i,
          children: M
        })
      }) : D && M.length > 0 && /* @__PURE__ */ l.jsx(ae, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": i,
        children: M
      })
    ]
  });
}
du.displayName = "@mantine/core/TreeNode";
var zg = {
  root: "m_f698e191",
  subtree: "m_75f3ecf",
  node: "m_f6970eb1",
  label: "m_dc283425",
  flatLine: "m_c03b303c",
  flatLineClosing: "m_bf7448d9"
};
function Fg(e) {
  return e.reduce((t, n) => (t.push(n.value), n.children && t.push(...Fg(n.children)), t), []);
}
const sk = {
  expandOnClick: !0,
  allowRangeSelection: !0,
  expandOnSpace: !0
}, _g = We((e, { levelOffset: t }) => ({ root: { "--level-offset": qt(t) } })), Cl = be((e) => {
  const t = ie("Tree", sk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: c, expandOnClick: d, tree: u, renderNode: f, selectOnClick: h, clearSelectionOnOutsideClick: m, allowRangeSelection: g, expandOnSpace: y, levelOffset: x, checkOnSpace: w, keepMounted: C, onDragDrop: j, allowDrop: k, withDragHandle: N, withLines: L, attributes: O, ref: T, ...D } = t, M = Og(), B = u || M, z = v.useRef({
    draggedValue: null,
    currentDropTarget: null
  }), _ = _e({
    name: "Tree",
    classes: zg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: O,
    vars: i,
    varsResolver: _g
  }), $ = Ob(() => m && B.clearSelected()), V = rt(T, $), R = v.useMemo(() => Fg(c), [c]);
  v.useEffect(() => {
    B.initialize(c);
  }, [c]);
  const E = c.map((I, P) => /* @__PURE__ */ l.jsx(du, {
    node: I,
    getStyles: _,
    rootIndex: P,
    expandOnClick: d,
    selectOnClick: h,
    controller: B,
    renderNode: f,
    flatValues: R,
    allowRangeSelection: g,
    expandOnSpace: y,
    checkOnSpace: w,
    keepMounted: C,
    onDragDrop: j,
    allowDrop: k,
    withDragHandle: N,
    dragStateRef: z,
    data: c
  }, I.value));
  return /* @__PURE__ */ l.jsx(ae, {
    component: "ul",
    ref: V,
    ..._("root"),
    ...D,
    role: "tree",
    "aria-multiselectable": B.multiple,
    "data-tree-root": !0,
    "data-with-lines": L || void 0,
    children: E
  });
});
Cl.displayName = "@mantine/core/Tree";
Cl.classes = zg;
Cl.varsResolver = _g;
function ak(e) {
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
function Bg(e, t) {
  const { created: n = [], changed: o = [], removed: r = [] } = e ?? {}, s = (c) => t ? t.has(c) : !r.includes(c), a = n.find(s) ?? o.find(s), i = a ?? r[0] ?? n[0] ?? o[0];
  return { layerId: i, layerName: i && t?.get(i), canFocus: !!a };
}
function Vg(e, t, n) {
  const { project: o, documentId: r, transaction: s, version: a, actor: i, source: c, recordedAt: d, operation: u } = e, f = ak(u);
  return {
    project: o,
    documentId: r,
    transaction: s,
    version: a,
    actor: i,
    source: c,
    recordedAt: d,
    operation: u,
    kind: f,
    ...Bg(e, n),
    canUndo: t && i.kind === "agent" && (f === "applied" || f === "batchApplied")
  };
}
function ik(e, t) {
  return [t, ...e.filter(
    (n) => n.transaction !== t.transaction || n.documentId !== t.documentId || n.project !== t.project
  ).slice(0, 49)];
}
function lk(e, t, n) {
  const o = e.slice().reverse();
  if (t === n) return o;
  const r = [];
  for (const s of n) {
    if (t.includes(s) || o.some((a) => a.project === s.project && a.documentId === s.documentId && a.transaction === s.transaction)) break;
    r.push(s);
  }
  return r.concat(o).slice(0, 50);
}
function ck(e, t, n) {
  const o = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
  return e.map((a) => {
    const i = Vg(a, !o.has(a.project), n?.(a));
    i.projectName = t.get(a.project), o.add(a.project);
    const c = r.get(a.project) ?? /* @__PURE__ */ new Set();
    if (i.layerId && c.has(i.layerId) && (i.canFocus = !1), (a.operation === "undo" || a.operation === "redo") && s.add(a.project), !s.has(a.project)) for (const d of a.removed) c.add(d);
    return r.set(a.project, c), i;
  });
}
function dk(e, t, n, o, r) {
  const s = e.filter((d) => d.project === t && d.documentId === n), a = new Map(s.map((d) => [d.transaction, d])), i = o?.sequence ?? 0, c = s.filter((d) => d.sequence > i).map((d, u) => Vg(d, u === 0, r));
  if (o)
    for (let d = o.entries.length - 1; d >= 0 && c.length < 50; d--) {
      const u = o.entries[d], { transaction: f, position: h, actor: m, kind: g, recordedAt: y, operation: x, outcome: w } = u, C = a.get(f), j = c.length === 0;
      c.push({
        project: t,
        documentId: n,
        transaction: f,
        version: h,
        actor: m,
        kind: g,
        recordedAt: y,
        operation: C?.operation ?? x?.op,
        source: C?.source,
        ...Bg(w ?? C, r),
        canUndo: j && o.sequence === void 0 ? void 0 : j && m.kind === "agent" && (g === "applied" || g === "batchApplied")
      });
    }
  return c;
}
function uk(e) {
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
    }, u.onmessage = ({ data: f }) => {
      if (u !== t) return;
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
function Of(e) {
  return !e.includes("'") && !/[\r\n]/.test(e) ? `'${e}'` : JSON.stringify(e);
}
function Hg(e) {
  const t = ["mcp", "--workspace", e.workspace], n = JSON.stringify(
    { mcpServers: { assemblash: { command: e.executable, args: t } } },
    null,
    2
  ), o = [
    "[mcp_servers.assemblash]",
    `command = ${Of(e.executable)}`,
    `args = [${t.map(Of).join(", ")}]`
  ].join(`
`);
  return [
    { id: "json", title: p("agents.jsonTitle"), hint: p("agents.jsonHint"), text: n },
    { id: "codex", title: p("agents.codexTitle"), hint: p("agents.codexHint"), text: o },
    { id: "url", title: p("agents.urlTitle"), hint: p("agents.urlHint"), text: e.mcpUrl }
  ];
}
async function qg(e) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(e);
    return;
  }
  const t = document.createElement("textarea");
  t.value = e, t.setAttribute("readonly", ""), t.style.position = "fixed", t.style.opacity = "0", document.body.append(t), t.select();
  const n = document.execCommand("copy");
  if (t.remove(), !n) throw new Error(p("agents.copyRefused"));
}
function fk({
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
  const i = n === null ? [] : Hg(n);
  return /* @__PURE__ */ l.jsxs(
    ft,
    {
      id: "agents-dialog",
      "data-state": r ? "open" : "closed",
      opened: r,
      onClose: () => s(!1),
      title: p("agents.dialogTitle"),
      centered: !0,
      size: "min(720px, calc(100vw - 2rem))",
      padding: "lg",
      trapFocus: !0,
      closeOnEscape: !0,
      returnFocus: !0,
      children: [
        /* @__PURE__ */ l.jsx(Fo, { align: "center", justify: "between", gap: "3", mb: "md", children: /* @__PURE__ */ l.jsxs("div", { children: [
          /* @__PURE__ */ l.jsx(X, { component: "p", size: "xs", fw: 600, mb: 4, style: { letterSpacing: "0.08em" }, children: p("agents.protocol") }),
          /* @__PURE__ */ l.jsx(af, { order: 2, size: "h2", m: 0, children: p("agents.dialogTitle") })
        ] }) }),
        /* @__PURE__ */ l.jsx(X, { component: "p", size: "sm", c: "dimmed", mb: "sm", children: p("agents.introLocal") }),
        /* @__PURE__ */ l.jsx(X, { component: "p", size: "sm", c: "dimmed", mb: "md", children: p("agents.introConfig") }),
        /* @__PURE__ */ l.jsxs("p", { id: "agents-token", hidden: n?.tokenRequired !== !0, children: [
          p("agents.tokenBeforeCommand"),
          " ",
          /* @__PURE__ */ l.jsx("code", { children: "assemblash token show" }),
          " ",
          p("agents.tokenBetweenCommands"),
          " ",
          /* @__PURE__ */ l.jsx("code", { children: "Authorization: Bearer <token>" }),
          p("agents.tokenAfterCommand")
        ] }),
        /* @__PURE__ */ l.jsx(pe, { id: "agents-blocks", gap: "md", children: i.map((c) => /* @__PURE__ */ l.jsxs(pe, { component: "section", className: "agent-block", "data-block": c.id, gap: "xs", children: [
          /* @__PURE__ */ l.jsxs(Fo, { align: "center", justify: "between", gap: "md", my: "sm", children: [
            /* @__PURE__ */ l.jsx(af, { order: 3, size: "h4", m: 0, children: c.title }),
            /* @__PURE__ */ l.jsxs(
              re,
              {
                size: "xs",
                variant: "light",
                className: "agent-copy",
                onClick: () => {
                  qg(c.text).then(
                    () => a.current.say(p("agents.copied", { title: c.title })),
                    (d) => a.current.say(
                      p("agents.copyError", { error: String(d) }),
                      "error"
                    )
                  );
                },
                children: [
                  /* @__PURE__ */ l.jsx("i", { className: "ph ph-copy", "aria-hidden": "true" }),
                  " ",
                  p("agents.copyButton")
                ]
              }
            )
          ] }),
          /* @__PURE__ */ l.jsx(X, { component: "p", size: "xs", c: "dimmed", mb: "xs", children: c.hint }),
          /* @__PURE__ */ l.jsx("pre", { className: "agents-config", children: /* @__PURE__ */ l.jsx("code", { children: c.text }) })
        ] }, c.id)) }),
        /* @__PURE__ */ l.jsx(Fo, { justify: "flex-end", gap: "md", mt: "lg", children: /* @__PURE__ */ l.jsx(re, { id: "agents-done", onClick: () => s(!1), children: p("common.done") }) })
      ]
    }
  );
}
function pk(e) {
  const t = document.createElement("div");
  t.dataset.island = "agents", document.body.append(t);
  const n = { current: null };
  qe("agents", t, /* @__PURE__ */ l.jsx(fk, { host: e, controller: n }));
  async function o() {
    try {
      const s = await di();
      n.current?.(s);
    } catch (s) {
      const a = s instanceof Re ? s.message : String(s);
      e.say(p("agents.openError", { error: a }), "error");
      return;
    }
  }
  async function r() {
    try {
      const a = Hg(await di()).find((i) => i.id === "json");
      await qg(a.text), e.say(p("agents.copied", { title: p("home.mcpConfig") }));
    } catch (s) {
      e.say(p("agents.copyError", { error: String(s) }), "error");
    }
  }
  return { open: o, copyConfig: r };
}
const Ug = [
  { id: "png", label: "PNG", detail: "export.pngDetail", icon: "ph-image" },
  { id: "svg", label: "SVG", detail: "export.svgDetail", icon: "ph-file-svg" },
  { id: "pdf", label: "PDF", detail: "export.pdfDetail", icon: "ph-file-pdf" },
  { id: "jpeg", label: "JPEG", detail: "export.jpegDetail", icon: "ph-file-jpg" },
  { id: "webp", label: "WebP", detail: "export.webpDetail", icon: "ph-file-image" }
];
function Wg(e) {
  return e === "jpeg" ? "jpg" : e;
}
const zf = "original", Ia = 90, Qa = "raster", ei = "canvas", Ff = 25.4 / 72, Aa = 0.1, hk = [
  { id: "raster", label: "export.pdfModeRaster", detail: "export.pdfModeRasterDetail", icon: "ph-image" },
  { id: "vector", label: "export.pdfModeVector", detail: "export.pdfModeVectorDetail", icon: "ph-bezier-curve" }
], mk = [
  { id: "canvas", label: "export.pageSizeCanvas", icon: "ph-frame-corners" },
  { id: "a4", label: "export.pageSizeA4", icon: "ph-file" },
  { id: "a3", label: "export.pageSizeA3", icon: "ph-files" },
  { id: "letter", label: "export.pageSizeLetter", icon: "ph-file-text" }
], gk = {
  a4: [210, 297],
  a3: [297, 420],
  letter: [215.9, 279.4]
};
function oc(e, t) {
  const n = e.canvas.width, o = e.canvas.height, r = n > o;
  if (t === "canvas") {
    const y = n * Ff, x = o * Ff;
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
  const [s, a] = gk[t], i = r ? a : s, c = r ? s : a;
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
  const d = Math.min(i / n, c / o), u = n * d, f = o * d, h = Math.max(0, (i - u) / 2), m = Math.max(0, (c - f) / 2), g = h >= Aa || m >= Aa;
  return {
    pageSize: t,
    pageWidthMm: i,
    pageHeightMm: c,
    artworkWidthMm: u,
    artworkHeightMm: f,
    padXMm: g && h >= Aa ? h : 0,
    padYMm: g && m >= Aa ? m : 0,
    hasPadding: g,
    landscape: r
  };
}
function vk(e) {
  return Math.round(e * 10) / 10;
}
const yk = /^page\s+(\d+)(?:,\s*layer\s+([^:]+))?:\s*rasterized effect\s*\((.+)\)$/;
function bk(e) {
  if (!e || e.length === 0) return [];
  const t = [];
  for (const n of e) {
    if (n.code !== "pdfVectorFallback") continue;
    const o = yk.exec(n.message.trim()), r = o ? Number(o[1]) : null, s = o?.[2]?.trim() || null, a = n.layerId ?? s, i = o?.[3]?.trim() || null, c = n.project ?? null;
    t.push({ page: r, layerId: a, project: c, reason: i, message: n.message });
  }
  return t;
}
function _f(e) {
  const t = e.canvas.bleed;
  return t ? [t.top, t.right, t.bottom, t.left].some((n) => typeof n == "number" && n > 0) : !1;
}
function wk(e, t) {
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
        pdfMode: e.pdfMode ?? Qa,
        pageSize: e.pageSize ?? ei
      };
      return e.pageSet && (n.pages = e.pageSet), n;
    }
  }
}
function xk(e, t, n, o, r = !1) {
  if (e === "svg" && !r)
    return {
      url: zb(t, Te(n)),
      filename: `${o}.svg`
    };
  const s = Wg(e);
  return { url: ui(t, o, s), filename: `${o}.${s}` };
}
const rc = [
  {
    id: "original",
    label: p("export.original"),
    detail: p("export.documentSize"),
    longEdge: null,
    icon: "ph-frame-corners"
  },
  { id: "2k", label: "2K", detail: p("export.longEdge2k"), longEdge: 2048, icon: "ph-image" },
  { id: "4k", label: "4K", detail: p("export.longEdge4k"), longEdge: 3840, icon: "ph-image-square" },
  { id: "8k", label: p("export.resolution8k"), detail: p("export.longEdge8k"), longEdge: 7680, icon: "ph-sparkle" }
], jk = 60;
function Sk(e) {
  return !e || e.pages.length === 0 ? null : {
    named: Fb(e),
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
function kk(e, t) {
  const n = (a, i) => ({ ok: !1, problem: { kind: a, value: i } });
  if (e.trim() === "") return n("empty", "");
  const o = [];
  for (const a of e.split(",")) {
    const i = a.indexOf("-"), c = i < 0 ? [a, a] : [a.slice(0, i), a.slice(i + 1)], [d, u] = c.map((f) => /^[0-9]+$/.test(f.trim()) ? Number(f.trim()) : 0);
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
function La(e) {
  const t = [...new Set(e)].sort((o, r) => o - r), n = [];
  for (let o = 0; o < t.length; o += 1) {
    const r = t[o];
    for (; t[o + 1] === t[o] + 1; ) o += 1;
    const s = t[o];
    n.push(r === s ? `${r}` : `${r}-${s}`);
  }
  return n.join(",");
}
function Bf(e, t) {
  return e.filter((n) => t.has(n.id)).map((n) => n.number);
}
function Ck(e, t, n) {
  return e === "auto" ? t ? "all" : "this" : e === "set" ? t && n ? "set" : t ? "all" : "this" : e;
}
function Ek(e, t, n, o) {
  return t === "all" ? [...e] : t === "selected" ? e.filter((r) => o.has(r.id)) : e.filter((r) => r.id === n);
}
function Nk(e, t) {
  return new Set(e.filter((n) => t.has(n.id)).map((n) => n.id));
}
function Vf(e, t) {
  return t === null || e.length === 0 ? 1 : t / Math.max(...e.map((n) => Math.max(n.width, n.height)));
}
function Da(e, t) {
  return {
    width: Math.max(1, Math.round(e.width * t)),
    height: Math.max(1, Math.round(e.height * t))
  };
}
function Pk(e) {
  return e.some((t) => t.width !== e[0].width || t.height !== e[0].height);
}
function Kg(e, t) {
  const n = String(t.at(-1)?.number ?? 0).length;
  return e.slice(0, jk - 1 - n);
}
function Tk(e, t, n) {
  const o = String(t.at(-1)?.number ?? 0).length, r = Kg(e, t);
  return t.map((s) => `${r}-${String(s.number).padStart(o, "0")}.${n}`);
}
function Mk(e, t, n) {
  const o = e.pages.map((r) => r.id);
  return e.named ? {
    pageIds: t.map((r) => r.id),
    expectedPages: o,
    ...!n && t.length > 1 ? { separateFiles: !0 } : {}
  } : { expectedPages: o };
}
const Rk = 144;
function Ik(e, t) {
  switch (e.kind) {
    case "empty":
      return p("export.rangeEmpty");
    case "notANumber":
      return p("export.rangeNotANumber", { value: e.value || "?" });
    case "reversed":
      return p("export.rangeReversed", { value: e.value });
    case "outOfRange":
      return p("export.rangeOutOfRange", { value: e.value, count: ge(t) });
  }
}
function Ak({ text: e, retry: t }) {
  return /* @__PURE__ */ l.jsx(aa, { id: "export-pages-error", color: "red", role: "alert", children: /* @__PURE__ */ l.jsxs(je, { justify: "space-between", gap: "sm", children: [
    /* @__PURE__ */ l.jsx(X, { size: "sm", children: e }),
    /* @__PURE__ */ l.jsx(re, { type: "button", size: "compact-sm", variant: "default", onClick: t, children: p("export.pagesRetry") })
  ] }) });
}
function Lk(e) {
  const { pages: t, scope: n, selected: o } = e;
  return /* @__PURE__ */ l.jsxs(pe, { gap: "xs", children: [
    /* @__PURE__ */ l.jsx(X, { fw: 600, children: p("export.pages") }),
    /* @__PURE__ */ l.jsx(je, { id: "export-pages", role: "radiogroup", "aria-label": p("export.pages"), grow: !0, gap: "xs", onKeyDown: e.onKeyDown, children: e.options.map((r) => /* @__PURE__ */ l.jsx(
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
        children: /* @__PURE__ */ l.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${r.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx("b", { children: r.label })
        ] })
      },
      r.id
    )) }),
    n === "selected" ? /* @__PURE__ */ l.jsxs(pe, { gap: "xs", children: [
      /* @__PURE__ */ l.jsxs(je, { align: "flex-end", justify: "space-between", gap: "sm", children: [
        /* @__PURE__ */ l.jsx(
          Qe,
          {
            id: "export-range",
            label: p("export.range"),
            placeholder: `1-${t.length}`,
            value: e.range,
            error: e.problem ? Ik(e.problem, t.length) : null,
            autoComplete: "off",
            onChange: (r) => e.onRange(r.currentTarget.value),
            style: { flex: "1 1 14rem" }
          }
        ),
        /* @__PURE__ */ l.jsx(X, { id: "export-selected-count", size: "sm", "aria-live": "polite", "data-count": o.size, children: Ke("export.selectedCount", o.size, { total: ge(t.length) }) })
      ] }),
      /* @__PURE__ */ l.jsx("div", { id: "export-page-list", role: "group", "aria-label": p("export.pagesSelected"), className: "export-page-list", children: t.map((r) => {
        const s = p("pages.pageName", { index: ge(r.number) }), a = Math.min(1, Rk / Math.max(r.width, r.height));
        return /* @__PURE__ */ l.jsxs("label", { className: "export-page", "data-page-id": r.id, "data-checked": o.has(r.id), children: [
          /* @__PURE__ */ l.jsx("span", { className: "export-page-image", children: /* @__PURE__ */ l.jsx("img", { loading: "lazy", decoding: "async", alt: "", src: Wo(e.project, r.version, a, { pageId: r.id, encode: "fast" }) }) }),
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
const Dk = {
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
function Hf(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function so(e, t = "?") {
  return typeof e == "string" && e.length > 0 ? e : t;
}
function qf(e) {
  return typeof e == "number" ? ge(e) : "?";
}
function Gg(e) {
  const t = Dk[e.code];
  if (t) return p(t);
  const n = Hf(e.details);
  switch (e.code) {
    case "pageSetNotFound":
      return p("refusals.pageSetNotFound", { set: so(n.name) });
    case "pageSetMalformed":
      return p("refusals.pageSetMalformed", { set: so(n.set) });
    case "pageSetMemberMissing": {
      const r = (Array.isArray(n.missing) ? n.missing : []).map((s) => so(Hf(s).name)).join(", ");
      return p("refusals.pageSetMemberMissing", { set: so(n.set), names: r || "?" });
    }
    case "pageSetLoop": {
      const o = Array.isArray(n.chain) ? n.chain.map((r) => so(r)) : [];
      return p("refusals.pageSetLoop", { set: o[0] ?? "?", chain: o.join(" → ") || "?" });
    }
    case "pageSetDuplicatePage": {
      const o = (r) => typeof r == "number" ? String(r + 1) : "?";
      return p("refusals.pageSetDuplicatePage", {
        set: so(n.set),
        project: so(n.project),
        first: o(n.first),
        second: o(n.second)
      });
    }
    case "projectNameNotFree":
      return p(
        n.reason === "unfinishedCopy" ? "refusals.projectNameUnfinishedCopy" : n.reason === "claimed" ? "refusals.projectNameClaimed" : "refusals.projectNameLeftovers",
        { project: so(n.id) }
      );
    case "exportPageLimitExceeded":
    case "pdfPageLimitExceeded":
      return p("refusals.exportPageLimit", { count: qf(n.pages), limit: qf(n.limit) });
    case "exportPixelLimitExceeded":
    case "pdfPixelLimitExceeded":
      return p("refusals.exportPixelLimit");
    default:
      return null;
  }
}
const $k = 4294967295, Ok = 65535, zk = 33, Ic = 30, Ac = 46, Fk = Uint32Array.from({ length: 256 }, (e, t) => {
  let n = t;
  for (let o = 0; o < 8; o += 1) n = n & 1 ? n >>> 1 ^ 3988292384 : n >>> 1;
  return n >>> 0;
});
function _k(e) {
  let t = 4294967295;
  for (let n = 0; n < e.length; n += 1)
    t = Fk[(t ^ e[n]) & 255] ^ t >>> 8;
  return (t ^ 4294967295) >>> 0;
}
function Bk(e) {
  return e.reduce(
    (t, n) => t + Ic + Ac + 2 * n.name.length + n.data.size,
    22
  );
}
async function Vk(e) {
  if (Bk(e) > $k || e.length > Ok)
    throw new RangeError("the files are too large for one ZIP");
  const t = [], n = [];
  let o = 0, r = 0;
  for (const a of e) {
    const i = new TextEncoder().encode(a.name), c = _k(new Uint8Array(await a.data.arrayBuffer())), d = (h, m) => {
      h.setUint16(m, 20, !0), h.setUint16(m + 8, zk, !0), h.setUint32(m + 10, c, !0), h.setUint32(m + 14, a.data.size, !0), h.setUint32(m + 18, a.data.size, !0), h.setUint16(m + 22, i.length, !0);
    }, u = new DataView(new ArrayBuffer(Ic));
    u.setUint32(0, 67324752, !0), d(u, 4), t.push(u.buffer, i, a.data);
    const f = new DataView(new ArrayBuffer(Ac));
    f.setUint32(0, 33639248, !0), f.setUint16(4, 20, !0), d(f, 6), f.setUint32(42, o, !0), n.push(f.buffer, i), o += Ic + i.length + a.data.size, r += Ac + i.length;
  }
  const s = new DataView(new ArrayBuffer(22));
  return s.setUint32(0, 101010256, !0), s.setUint16(8, e.length, !0), s.setUint16(10, e.length, !0), s.setUint32(12, r, !0), s.setUint32(16, o, !0), new Blob([...t, ...n, s.buffer], { type: "application/zip" });
}
const Hk = 0.5;
function gs(e, t = !1) {
  return {
    textAlign: "left",
    cursor: t ? "not-allowed" : "pointer",
    // A disabled choice must look disabled, not only act disabled (1.17.0).
    // The same factor applies in both themes: it dims the label and the box.
    opacity: t ? Hk : 1,
    ...e ? {
      backgroundColor: "var(--color-accent-soft)",
      color: "var(--color-ink)",
      borderColor: "var(--color-accent)",
      boxShadow: "inset 3px 0 var(--color-accent)"
    } : {}
  };
}
function qk(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function sc(e) {
  return e.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "assemblash-export";
}
function Uk(e) {
  return e < 1024 ? p("export.bytes", { count: ge(e) }) : e < 1024 * 1024 ? `${ge(Math.round(e / 102.4) / 10)} KB` : `${ge(Math.round(e / (1024 * 1024) * 10) / 10)} MB`;
}
function vs(e) {
  return Ug.find((t) => t.id === e)?.label ?? e.toUpperCase();
}
function Uf(e) {
  return e instanceof Re ? Gg(e) ?? `${e.message} (${e.code})` : p("errors.unexpected", { message: String(e) });
}
function Tt(e) {
  return ge(vk(e));
}
function Wk(e) {
  if (e.page !== null && e.reason !== null) {
    const t = ge(e.page);
    return e.project && e.layerId ? p("export.vectorFallbackPageProjectLayer", {
      page: t,
      project: e.project,
      layer: e.layerId,
      reason: e.reason
    }) : e.layerId ? p("export.vectorFallbackPageLayer", { page: t, layer: e.layerId, reason: e.reason }) : e.project ? p("export.vectorFallbackPageProject", { page: t, project: e.project, reason: e.reason }) : p("export.vectorFallbackPage", { page: t, reason: e.reason });
  }
  return e.project ? `${e.project}: ${e.message}` : e.message;
}
function ys(e) {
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
const Wf = 3;
function Kk({ layout: e, page: t, note: n }) {
  const i = e.pageWidthMm > 0 && e.pageHeightMm > 0 ? Math.min(44 / e.pageWidthMm, 36 / e.pageHeightMm) : 1, c = Math.max(4, e.pageWidthMm * i), d = Math.max(4, e.pageHeightMm * i), u = (52 - c) / 2, f = (44 - d) / 2, h = Math.max(2, e.artworkWidthMm * i), m = Math.max(2, e.artworkHeightMm * i), g = (52 - h) / 2, y = (44 - m) / 2, x = e.pageSize === "canvas" ? p("export.pagePreviewCanvasSize", {
    width: Tt(e.pageWidthMm),
    height: Tt(e.pageHeightMm),
    ptWidth: ge(t.width),
    ptHeight: ge(t.height)
  }) : p("export.pagePreviewSize", {
    width: Tt(e.pageWidthMm),
    height: Tt(e.pageHeightMm)
  }), w = e.hasPadding ? e.padYMm > 0 ? p("export.pagePreviewPadVertical", {
    width: Tt(e.artworkWidthMm),
    height: Tt(e.artworkHeightMm),
    pad: Tt(e.padYMm)
  }) : p("export.pagePreviewPadHorizontal", {
    width: Tt(e.artworkWidthMm),
    height: Tt(e.artworkHeightMm),
    pad: Tt(e.padXMm)
  }) : p("export.pagePreviewExact");
  return /* @__PURE__ */ l.jsx(en, { id: "export-page-preview", "data-has-padding": e.hasPadding ? "true" : "false", withBorder: !0, p: "xs", style: {
    backgroundColor: "var(--color-surface-subtle)",
    color: "var(--color-ink)",
    borderColor: "var(--color-line)"
  }, children: /* @__PURE__ */ l.jsxs(je, { gap: "sm", align: "center", wrap: "nowrap", children: [
    /* @__PURE__ */ l.jsxs("svg", { width: 52, height: 44, viewBox: "0 0 52 44", role: "img", "aria-label": p("export.pagePreviewAlt"), style: { flexShrink: 0 }, children: [
      /* @__PURE__ */ l.jsx("rect", { x: u, y: f, width: c, height: d, fill: "#ffffff", stroke: "var(--color-line-strong)", strokeWidth: 1, rx: 1 }),
      /* @__PURE__ */ l.jsx("rect", { x: g, y, width: h, height: m, fill: "var(--color-accent-soft)", stroke: "var(--color-accent)", strokeWidth: 1 })
    ] }),
    /* @__PURE__ */ l.jsxs(pe, { gap: 2, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ l.jsx(X, { id: "export-page-size-mm", size: "sm", fw: 600, children: x }),
      /* @__PURE__ */ l.jsx(X, { id: "export-page-padding", size: "xs", children: w }),
      n ? /* @__PURE__ */ l.jsx(X, { id: "export-page-mixed", size: "xs", children: n }) : null
    ] })
  ] }) });
}
function Gk({ host: e, controller: t }) {
  const [n, o] = v.useState("png"), [r, s] = v.useState(zf), [a, i] = v.useState(Ia), [c, d] = v.useState(!1), [u, f] = v.useState("auto"), [h, m] = v.useState({ status: "loading" }), [g, y] = v.useState(null), [x, w] = v.useState(/* @__PURE__ */ new Set()), [C, j] = v.useState(""), [k, N] = v.useState(null), [L, O] = v.useState(Qa), [T, D] = v.useState(ei), [M, B] = v.useState("assemblash-export"), [z, _] = v.useState(null), [$, V] = v.useState([]), [R, E] = v.useState(null), [I, P] = v.useState(!1), [F, H] = v.useState(!1), [A, q] = v.useState(null), [J, te] = v.useState(null);
  Ae();
  const se = v.useRef(null), ue = v.useRef(0), fe = v.useRef(0), Ee = e.document(), ne = e.pageSet(), G = n === "pdf", le = n === "svg" || G && L === "vector", me = rc.find((W) => W.id === r) ?? rc[0], ve = h.status === "ready" ? h.list : null, ee = ve !== null && ve.pages.length > 1, K = Ck(u, G, ne !== null), U = K === "set" && ne !== null, Y = U || !ve ? null : ee ? Ek(ve.pages, K === "set" ? "all" : K, g, x) : [...ve.pages], oe = Y?.[0] ?? (Ee ? { width: Ee.canvas.width, height: Ee.canvas.height } : null), Ne = oe ? { canvas: { width: oe.width, height: oe.height } } : null, Oe = Y !== null && Pk(Y), xe = Y ? Y.some((W) => W.bleed) || !ee && Ee !== null && _f(Ee) : Ee !== null && _f(Ee), ke = !G && Y !== null && Y.length > 1, st = G && Ne ? oc(Ne, T) : null, Be = ee && K === "selected" ? k ?? (x.size === 0 ? { kind: "empty", value: "" } : null) : null, Se = h.status !== "ready" || Be !== null || Y !== null && Y.length === 0;
  function kt(W) {
    const we = Y?.length ? Y : oe ? [oe] : [];
    return le ? 1 : Vf(we, W);
  }
  function ze() {
    se.current && URL.revokeObjectURL(se.current), se.current = null, te(null), E(null), _(null), V([]);
  }
  function et() {
    ue.current += 1, P(!1), ze();
  }
  async function Sn(W, we, Fe) {
    fe.current += 1;
    const Dn = fe.current;
    m({ status: "loading" });
    try {
      const Q = Sk(await th(W));
      if (Dn !== fe.current) return;
      const ce = Q?.pages ?? [], pt = e.document()?.id, Qt = ce.find((Ve) => Ve.id === we) ?? ce.find((Ve) => Ve.id === pt) ?? ce[0] ?? null, Le = Nk(ce, Fe);
      y(Qt?.id ?? null), w(Le), j(La(Bf(ce, Le))), N(null), m({ status: "ready", list: Q });
    } catch (Q) {
      Dn === fe.current && m({ status: "failed", text: Uf(Q) });
    }
  }
  function Ot(W) {
    W !== K && (et(), f(W), W === "selected" && ve && x.size === 0 && g && dn(/* @__PURE__ */ new Set([g])));
  }
  function dn(W) {
    w(W), j(ve ? La(Bf(ve.pages, W)) : ""), N(null);
  }
  function zt(W, we) {
    et();
    const Fe = new Set(x);
    we ? Fe.add(W) : Fe.delete(W), dn(Fe);
  }
  function oo(W) {
    if (et(), j(W), !ve) return;
    const we = kk(W, ve.pages.length);
    N(we.ok ? null : we.problem), we.ok ? w(new Set(we.numbers.map((Fe) => ve.pages[Fe - 1].id))) : we.problem.kind === "empty" && w(/* @__PURE__ */ new Set());
  }
  function ro() {
    if (!oe || !Ne) return p("export.noProject");
    if (h.status === "loading") return p("export.pagesLoading");
    if (h.status === "failed") return "";
    if (U && ne)
      return L === "vector" ? p("export.pageSetVectorSummary", { count: ge(ne.count), set: ne.set }) : p("export.pageSetSummary", { count: ge(ne.count), set: ne.set });
    if (Be || Y && Y.length === 0) return p("export.noPages");
    if (ke && Y) {
      const Le = Tk(sc(M), Y, Wg(n)), Ve = Le.length > Wf ? `${Le.slice(0, Wf - 1).join(", ")} … ${Le.at(-1)}` : Le.join(", ");
      return `${Ke("export.batchSummary", Le.length, { format: vs(n), pages: La(Y.map((Xe) => Xe.number)) })} ${Ve}`;
    }
    const W = Da(oe, kt(me.longEdge)), we = `${ge(W.width)} × ${ge(W.height)}`;
    if (n === "svg") return `${we} · ${p("export.svgSummary")}`;
    if (!G) return `${we} · ${p("export.imageSummary", { format: vs(n) })}`;
    const Fe = oc(Ne, T), Dn = Tt(Fe.pageWidthMm), Q = Tt(Fe.pageHeightMm), ce = L === "vector" ? p("export.vectorPdfSummary", { width: Dn, height: Q }) : p("export.rasterPdfSummary", { pixels: we, width: Dn, height: Q }), pt = Y ?? null;
    return pt ? `${ee ? Ke("export.pdfPagesNumbered", pt.length, { pages: La(pt.map((Le) => Le.number)) }) : Ke("export.pdfPages", pt.length)} · ${ce}` : ce;
  }
  v.useEffect(() => {
    const W = () => {
      const we = e.document(), Fe = e.project();
      if (!we || !Fe) {
        e.say(p("export.projectRequired"), "error");
        return;
      }
      et(), B(sc(we.name ?? Fe)), o("png"), s(zf), i(Ia), d(!1), f("auto"), O(Qa), D(ei), q(Fe), H(!0), Sn(Fe, we.id, /* @__PURE__ */ new Set());
    };
    return t.current = W, window.addEventListener("assemblash:export-open", W), () => {
      window.removeEventListener("assemblash:export-open", W), t.current = null, se.current && URL.revokeObjectURL(se.current);
    };
  }, [t, e]);
  function at(W) {
    W !== n && (et(), o(W), W === "pdf" && s("original"));
  }
  async function Zt(W) {
    if (W.preventDefault(), I || Se || !W.currentTarget.reportValidity()) return;
    const we = e.document();
    if (!A || !we || !oe) return;
    if (e.project() !== A) {
      Ln();
      return;
    }
    const Fe = kt(me.longEdge), Dn = Da(oe, Fe), Q = vs(n), ce = sc(M);
    B(ce);
    const pt = ke && Y ? Kg(ce, Y) : ce, Qt = {
      ...wk({
        format: n,
        quality: a,
        pageSet: U && ne ? ne.set : null,
        pdfMode: L,
        pageSize: T
      }),
      ...G && c && xe ? { print: !0 } : {},
      ...ve && Y ? Mk(ve, Y, G) : {}
    }, Le = n === "svg" && !ve?.named;
    n === "svg" && (Qt.format = "svg");
    const Ve = xk(n, A, we, pt, !Le);
    et();
    const Xe = ue.current, Ue = () => Xe !== ue.current;
    P(!0), await e.guard(p("export.openButton"), async () => {
      if (!Ue())
        try {
          const Pe = Le ? { path: "", ...Dn, bytes: 0 } : await _b(A, pt, Fe, Qt), Ge = Pe.files && Pe.files.length > 1 ? Pe.files : null, Ft = Ge ? Ge.length : G && Pe.pages !== void 0 ? Pe.pages : null;
          if (Ft !== null ? e.say(Ke("export.exportedCount", Ft, { format: Q })) : Le || e.say(p("export.exported", { width: ge(Pe.width), height: ge(Pe.height), format: Q })), Ue()) return;
          let un, hr = Ve.filename;
          if (Ge) {
            const mr = [];
            for (const Hl of Ge) {
              const Pa = Hl.path.slice(Hl.path.lastIndexOf("/") + 1), Uu = Pa.lastIndexOf(".");
              if (mr.push({ name: Pa, data: await fi(ui(A, Pa.slice(0, Uu), Pa.slice(Uu + 1)), Hl) }), Ue()) return;
            }
            un = await Vk(mr), hr = `${pt}.zip`;
          } else
            un = Le ? await Ui(Ve.url) : await fi(Ve.url, Pe);
          if (Ue()) return;
          se.current = URL.createObjectURL(un), te({ url: se.current, filename: hr }), V(bk(Pe.warnings).map((mr) => (
            // Only a page set has pages of more than one project.
            U || mr.project !== A ? mr : { ...mr, project: null }
          )));
          const Vl = Uk(Le || Ge ? un.size : Pe.bytes);
          E(Ge ? Ke("export.readyFiles", Ge.length, { format: Q, size: Vl }) : Ft !== null ? Ke("export.readyCount", Ft, { format: Q, size: Vl }) : `${ge(Pe.width)} × ${ge(Pe.height)} ${p("export.ready", { format: Q, size: Vl })}`), Le && e.say(p("export.exported", { width: ge(Pe.width), height: ge(Pe.height), format: Q }));
        } catch (Pe) {
          throw Ue() || (_({ code: Pe instanceof Re ? Pe.code : "unexpected", text: Uf(Pe) }), Pe instanceof Re && (Pe.code === "pageListChanged" || Pe.code === "noSuchPage") && await Sn(A, g, x)), Pe;
        }
    }), Ue() || P(!1);
  }
  const Io = U && ne ? ne.count : Y?.length ?? 1, pr = I ? Io > 1 ? p("export.renderingPages", { count: ge(Io) }) : p("export.renderingSize", (() => {
    const W = oe ? Da(oe, kt(me.longEdge)) : { width: 0, height: 0 };
    return { width: ge(W.width), height: ge(W.height) };
  })()) : R ?? ro(), Ao = ee && ve ? [
    { id: "this", icon: "ph-file", label: p("export.pagesCurrent", { page: ge(ve.pages.find((W) => W.id === g)?.number ?? 1) }) },
    { id: "selected", icon: "ph-check-square", label: p("export.pagesSelected") },
    { id: "all", icon: "ph-files", label: Ke("export.pagesAll", ve.pages.length) }
  ] : [{ id: "this", icon: "ph-file", label: p("export.pagesThis") }];
  G && ne && Ao.push({ id: "set", icon: "ph-stack", label: p("export.pagesSet", { count: ge(ne.count), set: ne.set }) });
  const Ln = () => {
    fe.current += 1, H(!1), et();
  };
  return /* @__PURE__ */ l.jsx(ft, { id: "export-dialog", "data-state": F ? "open" : "closed", opened: F, onClose: Ln, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, children: /* @__PURE__ */ l.jsx("div", { className: "export-mantine-root", children: /* @__PURE__ */ l.jsx("form", { id: "export-form", onSubmit: (W) => {
    Zt(W);
  }, children: /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
    /* @__PURE__ */ l.jsxs(je, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: p("export.eyebrow") }),
        /* @__PURE__ */ l.jsx(X, { component: "h2", fw: 700, size: "lg", children: p("export.title") })
      ] }),
      /* @__PURE__ */ l.jsx(re, { type: "button", variant: "subtle", "aria-label": p("common.close"), onClick: Ln, children: "×" })
    ] }),
    /* @__PURE__ */ l.jsxs(pe, { gap: "xs", children: [
      /* @__PURE__ */ l.jsxs(je, { gap: "xs", role: "group", "aria-label": p("export.presets"), id: "export-presets", children: [
        /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: p("export.presets") }),
        [
          ["png", "original", p("export.original")],
          ["jpeg", "2k", "2K"],
          ["png", "4k", "4K"],
          ["pdf", "original", p("export.original")]
        ].map(([W, we, Fe]) => /* @__PURE__ */ l.jsxs(
          re,
          {
            "data-preset": W + "-" + we,
            type: "button",
            size: "compact-xs",
            disabled: I,
            variant: "light",
            onClick: () => {
              at(W), s(we), i(Ia), d(!1), u === "set" && f("auto"), O(Qa), D(ei), et();
            },
            children: [
              vs(W),
              " · ",
              Fe
            ]
          },
          W + we
        ))
      ] }),
      /* @__PURE__ */ l.jsx(X, { fw: 600, children: p("export.format") }),
      /* @__PURE__ */ l.jsx(Hn, { id: "export-formats", role: "radiogroup", "aria-label": p("export.format"), cols: { base: 2, xs: 3, md: 5 }, spacing: "xs", onKeyDown: ys, children: Ug.map((W) => /* @__PURE__ */ l.jsx(en, { component: "button", type: "button", "data-format": W.id, role: "radio", "aria-checked": n === W.id, withBorder: !0, p: "xs", style: gs(n === W.id), onClick: () => at(W.id), children: /* @__PURE__ */ l.jsxs(pe, { gap: 4, children: [
        /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx("b", { children: W.label })
        ] }),
        /* @__PURE__ */ l.jsx(X, { size: "xs", children: p(W.detail) })
      ] }) }, W.id)) })
    ] }),
    F && h.status === "failed" && A ? /* @__PURE__ */ l.jsx(Ak, { text: h.text, retry: () => {
      et(), Sn(A, g ?? Ee?.id ?? null, x);
    } }) : null,
    F && A && Ao.length > 1 ? /* @__PURE__ */ l.jsx(
      Lk,
      {
        project: A,
        pages: ve?.pages ?? [],
        options: Ao,
        scope: ee || K === "set" ? K : "this",
        selected: x,
        range: C,
        problem: Be,
        choiceStyle: gs,
        onKeyDown: ys,
        onScope: Ot,
        onToggle: zt,
        onRange: oo
      }
    ) : null,
    n === "pdf" ? /* @__PURE__ */ l.jsxs(pe, { gap: "xs", children: [
      /* @__PURE__ */ l.jsx(X, { fw: 600, children: p("export.pdfMode") }),
      /* @__PURE__ */ l.jsx(Hn, { id: "export-pdf-mode", role: "radiogroup", "aria-label": p("export.pdfMode"), cols: 2, spacing: "xs", onKeyDown: ys, children: hk.map((W) => /* @__PURE__ */ l.jsx(en, { component: "button", type: "button", "data-pdf-mode": W.id, role: "radio", "aria-checked": L === W.id, withBorder: !0, p: "xs", style: gs(L === W.id), onClick: () => {
        et(), O(W.id);
      }, children: /* @__PURE__ */ l.jsxs(pe, { gap: 4, children: [
        /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx("b", { children: p(W.label) })
        ] }),
        /* @__PURE__ */ l.jsx(X, { size: "xs", children: p(W.detail) })
      ] }) }, W.id)) })
    ] }) : null,
    n === "pdf" ? /* @__PURE__ */ l.jsxs(pe, { gap: "xs", children: [
      /* @__PURE__ */ l.jsx(X, { fw: 600, children: p("export.pageSize") }),
      /* @__PURE__ */ l.jsx(Hn, { id: "export-page-size", role: "radiogroup", "aria-label": p("export.pageSize"), cols: { base: 2, xs: 4 }, spacing: "xs", onKeyDown: ys, children: mk.map((W) => {
        const we = Ne ? oc(Ne, W.id) : null;
        return /* @__PURE__ */ l.jsx(en, { component: "button", type: "button", "data-page-size": W.id, role: "radio", "aria-checked": T === W.id, withBorder: !0, p: "xs", style: gs(T === W.id), onClick: () => {
          et(), D(W.id);
        }, children: /* @__PURE__ */ l.jsxs(pe, { gap: 4, children: [
          /* @__PURE__ */ l.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
            /* @__PURE__ */ l.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ l.jsx("b", { children: p(W.label) })
          ] }),
          /* @__PURE__ */ l.jsx(X, { size: "xs", children: we ? p("export.pageSizeMm", { width: Tt(we.pageWidthMm), height: Tt(we.pageHeightMm) }) : "" })
        ] }) }, W.id);
      }) }),
      st && oe ? /* @__PURE__ */ l.jsx(
        Kk,
        {
          layout: st,
          page: oe,
          note: Oe && Y ? p("export.pagesMixed", { page: ge(Y[0].number) }) : null
        }
      ) : null
    ] }) : null,
    /* @__PURE__ */ l.jsxs(pe, { id: "export-resolution-row", "aria-disabled": le, gap: "xs", children: [
      /* @__PURE__ */ l.jsx(X, { fw: 600, children: p("export.resolution") }),
      /* @__PURE__ */ l.jsx(je, { id: "export-options", role: "radiogroup", "aria-label": p("export.resolution"), "aria-disabled": le, grow: !0, onKeyDown: ys, children: rc.map((W) => {
        const we = oe ? Da(oe, Vf(Y?.length ? Y : [oe], W.longEdge)) : null;
        return /* @__PURE__ */ l.jsx(en, { component: "button", type: "button", "data-resolution": W.id, disabled: le, role: "radio", "aria-checked": r === W.id && !le, withBorder: !0, p: "xs", style: gs(r === W.id && !le, le), onClick: () => {
          s(W.id), et();
        }, children: /* @__PURE__ */ l.jsxs(pe, { gap: 4, children: [
          /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
            /* @__PURE__ */ l.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ l.jsx("b", { children: W.id === "original" ? p("export.original") : W.id === "8k" ? p("export.resolution8k") : W.label })
          ] }),
          /* @__PURE__ */ l.jsx(X, { size: "sm", children: we ? `${ge(we.width)} × ${ge(we.height)}` : p(W.id === "original" ? "export.documentSize" : `export.longEdge${W.id}`) })
        ] }) }, W.id);
      }) })
    ] }),
    n === "jpeg" ? /* @__PURE__ */ l.jsx(zr, { id: "export-quality", label: p("export.quality"), description: p("export.qualityHint"), value: a, min: 1, max: 100, step: 1, clampBehavior: "strict", allowDecimal: !1, required: !0, onChange: (W) => {
      et(), i(typeof W == "number" ? W : Number(W) || Ia);
    } }) : null,
    n === "pdf" && xe ? /* @__PURE__ */ l.jsx(jn, { id: "export-print", label: p("export.print"), description: p("export.printHint"), checked: c, onChange: (W) => {
      et(), d(W.currentTarget.checked);
    } }) : null,
    /* @__PURE__ */ l.jsx(Qe, { id: "export-name", label: p("export.fileName"), value: M, onChange: (W) => {
      et(), B(W.currentTarget.value);
    }, pattern: "[A-Za-z0-9_-]+", maxLength: 60, required: !0 }),
    $.length > 0 ? /* @__PURE__ */ l.jsx(en, { id: "export-warnings", role: "status", "aria-label": p("export.warningsLabel"), withBorder: !0, p: "sm", style: {
      backgroundColor: "var(--color-surface-subtle)",
      color: "var(--color-ink)",
      borderColor: "var(--color-line)",
      borderLeft: "3px solid var(--color-accent)"
    }, children: /* @__PURE__ */ l.jsxs(pe, { gap: 6, children: [
      /* @__PURE__ */ l.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
        /* @__PURE__ */ l.jsx("i", { className: "ph ph-warning", "aria-hidden": "true", style: { color: "var(--color-accent)" } }),
        /* @__PURE__ */ l.jsx(X, { size: "sm", fw: 600, children: Ke("export.vectorFallbackHeading", $.length) })
      ] }),
      /* @__PURE__ */ l.jsx("ul", { style: { margin: 0, paddingLeft: "1.25rem", fontSize: "var(--text-sm)" }, children: $.map((W, we) => /* @__PURE__ */ l.jsx(
        "li",
        {
          "data-warning-code": "pdfVectorFallback",
          "data-warning-page": W.page ?? "",
          "data-warning-layer": W.layerId ?? "",
          "data-warning-project": W.project ?? "",
          children: Wk(W)
        },
        `${W.page ?? ""}-${W.project ?? ""}-${W.layerId ?? ""}-${we}`
      )) })
    ] }) }) : null,
    z ? /* @__PURE__ */ l.jsx(X, { id: "export-error", role: "alert", c: "red", fw: 500, "data-error-code": z.code, children: z.text }) : null,
    /* @__PURE__ */ l.jsxs("div", { className: "export-footer", children: [
      /* @__PURE__ */ l.jsx(X, { id: "export-summary", "aria-live": "polite", size: "sm", fw: 500, children: pr }),
      /* @__PURE__ */ l.jsxs(je, { justify: "flex-end", gap: "xs", children: [
        /* @__PURE__ */ l.jsxs(re, { id: "export-download", component: "a", href: J?.url ?? "#", download: J?.filename, hidden: !J, variant: "default", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
          " ",
          p("common.download")
        ] }),
        /* @__PURE__ */ l.jsx(re, { id: "export-cancel", type: "button", variant: "default", onClick: Ln, children: p("common.cancel") }),
        /* @__PURE__ */ l.jsxs(re, { id: "export-confirm", type: "submit", loading: I, disabled: Se, value: "default", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${I ? "ph-circle-notch" : "ph-export"}`, "aria-hidden": "true" }),
          " ",
          I ? p("export.rendering") : p("export.confirm", { format: vs(n) })
        ] })
      ] })
    ] })
  ] }) }) }) });
}
function Yk(e) {
  const t = qk("export-dialog-mount"), n = { current: null };
  return qe("export", t, /* @__PURE__ */ l.jsx(Gk, { host: e, controller: n })), { open: () => {
    n.current ? n.current() : queueMicrotask(() => n.current?.());
  } };
}
function Kf(e, t, n) {
  const o = n * Math.PI / 180, r = Math.sin(o), s = Math.cos(o);
  return { x: e * s - t * r, y: e * r + t * s };
}
function uu(e) {
  const t = e.rotation * Math.PI / 180, n = Math.abs(Math.sin(t)), o = Math.abs(Math.cos(t)), r = e.width * o + e.height * n, s = e.width * n + e.height * o, a = e.x + e.width / 2, i = e.y + e.height / 2;
  return {
    x: a - r / 2,
    y: i - s / 2,
    width: r,
    height: s
  };
}
function El(e) {
  if (e.length === 0) return { x: 0, y: 0, width: 0, height: 0 };
  const t = e.map(uu), n = Math.min(...t.map((a) => a.x)), o = Math.min(...t.map((a) => a.y)), r = Math.max(...t.map((a) => a.x + a.width)), s = Math.max(...t.map((a) => a.y + a.height));
  return { x: n, y: o, width: r - n, height: s - o };
}
function Xk(e, t) {
  const n = e.width ?? 0, o = e.height ?? 0;
  if (!(n > 0) || !(o > 0)) return { width: 300, height: 200 };
  const r = Math.min(t.width / n, t.height / o, 1);
  return {
    width: Math.max(1, Math.round(n * r)),
    height: Math.max(1, Math.round(o * r))
  };
}
function Yg(e, t, n, o = !1) {
  const r = n.width / (o ? t.width : Math.max(1, t.width)), s = n.height / (o ? t.height : Math.max(1, t.height)), a = n.x + (e.x + e.width / 2 - t.x) * r, i = n.y + (e.y + e.height / 2 - t.y) * s, c = o ? e.width * r : Math.max(1, e.width * r), d = o ? e.height * s : Math.max(1, e.height * s);
  return {
    x: a - c / 2,
    y: i - d / 2,
    width: c,
    height: d
  };
}
function ac(e) {
  const t = new DataView(new ArrayBuffer(8));
  return t.setFloat64(0, e), t.setBigUint64(0, t.getBigUint64(0) + 1n), t.getFloat64(0);
}
function Jk(e, t, n, o, r, s, a = [e]) {
  if (![e.x, e.y, e.width, e.height, t, o, r].every(Number.isFinite)) return null;
  const i = n.includes("e") ? 1 : n.includes("w") ? -1 : 0, c = n.includes("s") ? 1 : n.includes("n") ? -1 : 0, d = Kf(o, r, -t), u = i * d.x * (s.centre ? 2 : 1), f = c * d.y * (s.centre ? 2 : 1);
  if (u === 0 && f === 0) return { ...e };
  if (!(e.width > 0 && e.height > 0) || a.length === 0 || a.some((T) => !Number.isFinite(T.width) || !Number.isFinite(T.height) || T.width <= 0 || T.height <= 0)) return null;
  const h = 1 + u / e.width, m = 1 + f / e.height;
  if (![h, m].every(Number.isFinite)) return null;
  const g = Math.max(...a.map((T) => Math.min(1, T.width) / T.width)), y = Math.max(...a.map((T) => Math.min(1, T.height) / T.height));
  let x, w;
  if (s.ratio) {
    const T = i && c ? Math.abs(h - 1) >= Math.abs(m - 1) ? h : m : i ? h : m;
    x = w = Math.max(T, g, y);
  } else
    x = i ? Math.max(h, g) : 1, w = c ? Math.max(m, y) : 1;
  for (let T = 0; T < 4; T += 1) {
    const D = a.some((B) => B.width * x < Math.min(1, B.width)), M = a.some((B) => B.height * w < Math.min(1, B.height));
    if (!D && !M) break;
    s.ratio ? x = w = ac(x) : (D && (x = ac(x)), M && (w = ac(w)));
  }
  if (x === 1 && w === 1) return { ...e };
  const C = e.width * x, j = e.height * w, k = Kf(
    s.centre ? 0 : i * (C - e.width) / 2,
    s.centre ? 0 : c * (j - e.height) / 2,
    t
  ), N = {
    x: e.x + e.width / 2 + k.x - C / 2,
    y: e.y + e.height / 2 + k.y - j / 2,
    width: C,
    height: j
  };
  if (t === 0 && (N.x = s.centre || i === 0 ? e.x + (e.width - C) / 2 : i > 0 ? e.x : e.x + e.width - C, N.y = s.centre || c === 0 ? e.y + (e.height - j) / 2 : c > 0 ? e.y : e.y + e.height - j), !Object.values(N).every(Number.isFinite) || C <= 0 || j <= 0) return null;
  const L = N.width / e.width, O = N.height / e.height;
  return a.some((T) => {
    const D = T.width * L, M = T.height * O;
    return !Number.isFinite(D) || !Number.isFinite(M) || D < Math.min(1, T.width) || M < Math.min(1, T.height);
  }) ? null : N;
}
function Zk(e, t) {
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
function Qk(e, t, n) {
  const o = (e.transform.rotation ?? 0) * Math.PI / 180, r = Math.cos(o), s = Math.sin(o), a = e.transform.flipHorizontal ? -1 : 1, i = e.transform.flipVertical ? -1 : 1, c = (n.width - t.width) / 2, d = (n.height - t.height) / 2, u = n.x - t.x, f = n.y - t.y;
  if (e.type === "text" || e.type === "group") {
    const k = r * a * c - s * i * d, N = s * a * c + r * i * d, L = e.type === "group" && (a < 0 || i < 0), O = [1, 0, 0, 1, u + (L ? 0 : c) - k, f + (L ? 0 : d) - N];
    return O.every(Number.isFinite) ? O : null;
  }
  const h = n.width / t.width, m = n.height / t.height, g = r * r * h + s * s * m, y = r * s * (h - m), x = s * s * h + r * r * m, w = t.x + t.width / 2, C = t.y + t.height / 2, j = [g, y, y, x, n.x + n.width / 2 - g * w - y * C, n.y + n.height / 2 - y * w - x * C];
  return j.every(Number.isFinite) ? j : null;
}
class Xg {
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
function eC(e, t, n, o) {
  let r = null;
  const s = (a) => a === e || a === t || a instanceof Element && a.matches(".page-name");
  return e.addEventListener("pointerdown", (a) => {
    if (r) {
      r();
      return;
    }
    if (!s(a.target) || a.button !== 0 || !a.isPrimary || !n()) return;
    a.preventDefault();
    const i = a.target === t, c = t.getBoundingClientRect(), d = { x: a.clientX, y: a.clientY }, u = new AbortController(), f = { signal: u.signal };
    let h;
    const m = () => {
      u.abort(), h?.remove(), r = null;
    };
    r = m;
    const g = (x) => Math.hypot(x.clientX - d.x, x.clientY - d.y) > 3, y = (x) => {
      const w = Math.min(c.right, Math.max(c.left, x.clientX)), C = Math.min(c.bottom, Math.max(c.top, x.clientY));
      return {
        left: Math.min(d.x, w),
        top: Math.min(d.y, C),
        right: Math.max(d.x, w),
        bottom: Math.max(d.y, C)
      };
    };
    window.addEventListener("pointermove", (x) => {
      if (x.pointerId !== a.pointerId || !h && !g(x)) return;
      if (!i || !n()) return m();
      h || (h = document.createElement("div"), h.className = "selection-marquee", t.append(h));
      const w = y(x);
      h.style.left = `${100 * (w.left - c.left) / c.width}%`, h.style.top = `${100 * (w.top - c.top) / c.height}%`, h.style.width = `${100 * (w.right - w.left) / c.width}%`, h.style.height = `${100 * (w.bottom - w.top) / c.height}%`;
    }, f), window.addEventListener("pointerup", (x) => {
      if (x.pointerId !== a.pointerId || (m(), x.button !== 0 || !n())) return;
      if (!h && !g(x)) {
        s(document.elementFromPoint(x.clientX, x.clientY)) && o([], !1);
        return;
      }
      if (!i) return;
      const w = y(x), C = [...t.querySelectorAll(".layer-hitbox")].filter((j) => {
        const k = j.getBoundingClientRect();
        return k.right >= w.left && k.left <= w.right && k.bottom >= w.top && k.top <= w.bottom;
      }).map((j) => j.dataset.id).filter((j) => !!j);
      o(C, a.shiftKey);
    }, f), window.addEventListener("pointercancel", m, f), window.addEventListener("blur", m, f), window.addEventListener("wheel", m, { ...f, capture: !0, passive: !0 }), window.addEventListener("pointerdown", m, { ...f, capture: !0 });
  }), () => r?.();
}
const ic = ["context.duplicate", "context.lock", "context.unlock", "context.bringForward", "context.sendBackward", "context.delete"];
function tC({ commands: e, protectedLayer: t, presses: n }) {
  return Ae(), /* @__PURE__ */ l.jsx(
    "div",
    {
      role: "group",
      "aria-label": p("editor.selectionTools"),
      className: "selection-tools float-surface",
      onPointerDown: (o) => n.down(o.nativeEvent),
      onKeyDown: (o) => n.down(o.nativeEvent),
      children: e.map((o) => {
        const r = t && (o.key === "context.lock" || o.key === "context.unlock"), s = p(r ? "layers.protectedMark" : o.key);
        return /* @__PURE__ */ l.jsx(lr, { label: s, openDelay: 350, withArrow: !0, children: /* @__PURE__ */ l.jsx(
          yn,
          {
            size: 30,
            variant: "subtle",
            color: o.key === "context.delete" ? "red" : "gray",
            "aria-label": s,
            "data-selection-action": o.key,
            disabled: o.disabled,
            onClick: (a) => n.click(a.nativeEvent),
            children: /* @__PURE__ */ l.jsx("i", { className: `ph ${r ? "ph-shield-check" : o.icon}`, "aria-hidden": "true" })
          }
        ) }, o.key);
      })
    }
  );
}
function nC(e, t, n, o) {
  let r = 0;
  const s = () => {
    r = 0, e.style.pointerEvents = "";
    const c = t.querySelector(".handle-box")?.getBoundingClientRect(), d = e.firstElementChild;
    if (!c || !d) {
      e.hidden = !0;
      return;
    }
    e.hidden = !1;
    const u = t.getBoundingClientRect(), f = n(), h = u.left + f.left, m = u.left + t.clientWidth - f.right, g = u.top + f.top, y = u.top + t.clientHeight - f.bottom, { width: x, height: w } = d.getBoundingClientRect(), C = c.top - w - 46, j = c.bottom + 14, k = C >= g ? C : j;
    if (c.right <= h || c.left >= m || c.bottom <= g || c.top >= y || x > m - h || k + w > y) {
      e.hidden = !0;
      return;
    }
    const N = Math.max(h, Math.min(m - x, (c.left + c.right - x) / 2));
    e.style.left = `${Math.round(N - u.left)}px`, e.style.top = `${Math.round(k - u.top)}px`;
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
      const u = c.filter((f) => f.kind === "item" && ic.includes(f.key));
      u.sort((f, h) => ic.indexOf(f.key) - ic.indexOf(h.key)), i = qe("selection-tools", e, /* @__PURE__ */ l.jsx(tC, { commands: u, protectedLayer: d, presses: o })), a();
    }
  };
}
function oC(e, t, n) {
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
  }), u = (m, g, y) => {
    g.up = !0, y || requestAnimationFrame(() => {
      o.get(m) === g && c(m);
    });
  }, f = (m) => m.key === " " || m.code === "Space" ? "Space" : m.key === "Enter" ? "Enter" : null, h = (m, g) => {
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
    const g = f(m);
    r = null, !m.repeat && (d(), g && c(g));
  }, !0), window.addEventListener("keyup", (m) => {
    const g = f(m);
    if (g === "Enter" && c(g), g !== "Space") return;
    const y = e(m.target), x = o.get(g);
    y ? s(g) : r = null, x && x.button === y ? u(g, x, !1) : c(g);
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
      const y = f(m);
      y === "Enter" && s(y), y && !m.repeat && h(y, g);
    },
    click(m) {
      const g = e(m.target);
      if (!g) return;
      if (!m.isTrusted) {
        t(g)?.run();
        return;
      }
      const y = m instanceof PointerEvent && m.pointerId >= 0 ? m.pointerId : null, x = y === null && m.detail > 0 ? [...o].filter(([j, k]) => typeof j == "number" && k.button === g).at(-1)?.[0] : void 0, w = y ?? x ?? r;
      if (r = null, w === null) {
        t(g)?.run();
        return;
      }
      const C = o.get(w);
      if (C)
        try {
          C.button === g && C.command?.run();
        } finally {
          c(w);
        }
    },
    held: a,
    commands: () => [...o.values()].flatMap(({ command: m }) => m ? [m] : [])
  };
}
const rC = 0.1, sC = 8, aC = [0.125, 0.1768, 0.25, 0.3536, 0.5, 0.7071, 1], iC = 2048, lC = 4096, cC = 32;
function Si(e) {
  return Number.isFinite(e) ? Math.min(sC, Math.max(rC, e)) : 1;
}
function Jg(e, t, n = iC) {
  const o = Math.max(e.width, e.height), r = aC, s = Number.isFinite(t) && t > 0 ? Math.min(1, t) : 1;
  let a = r.find((i) => i >= s - 1e-9) ?? 1;
  if (Number.isFinite(o) && o > 0 && o * a > n) {
    const i = r.filter((c) => o * c <= n);
    a = i.length > 0 ? i[i.length - 1] : Math.max(1e-4, Math.floor(n / o * 1e4) / 1e4);
  }
  return a;
}
function Zg(e, t) {
  return Number.isFinite(t) && t > e * 1.001;
}
function Qg(e, t, n) {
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
function ev(e, t, n, o = 0, r = lC) {
  if (![e.width, e.height, t.x, t.y, t.width, t.height, n].every(Number.isFinite) || e.width <= 0 || e.height <= 0 || t.width <= 0 || t.height <= 0 || n <= 0) return null;
  let s = Math.fround(Math.min(n, cC));
  const a = Math.min(e.width, t.x + t.width) - Math.max(0, t.x), i = Math.min(e.height, t.y + t.height) - Math.max(0, t.y);
  if (a <= 0 || i <= 0) return null;
  const c = Math.max(a, i) * s;
  if (c > r - 2 && (s = Math.fround(s * ((r - 2) / c))), !(s > 0)) return null;
  const d = (y, x, w) => {
    const C = Math.floor(w * s + 1e-9);
    if (C < 1) return null;
    const j = Math.min(C, Math.max(0, Math.floor(y * s + 1e-9))), k = Math.min(C, Math.max(0, Math.ceil((y + x) * s - 1e-9)));
    if (k <= j) return null;
    const N = Math.max(0, Math.floor((r - (k - j)) / 2)), L = Math.max(0, Math.min(Math.round(o), N));
    return { from: Math.max(0, j - L), to: Math.min(C, k + L) };
  }, u = d(t.x, t.width, e.width), f = d(t.y, t.height, e.height);
  if (!u || !f) return null;
  const h = (y, x, w) => {
    const C = y / s;
    let j = (x - y) / s;
    for (let k = 0; k < 8 && C + j > w; k += 1) j *= 1 - 2 ** -52;
    return C + j > w && (j = Math.max(0, w - C) * (1 - 2 ** -40)), { start: C, length: j };
  }, m = h(u.from, u.to, e.width), g = h(f.from, f.to, e.height);
  return m.length <= 0 || g.length <= 0 ? null : {
    x: m.start,
    y: g.start,
    w: m.length,
    h: g.length,
    scale: s,
    pixels: {
      x: u.from,
      y: f.from,
      width: u.to - u.from,
      height: f.to - f.from
    }
  };
}
function tv(e, t, n, o = 0) {
  const r = Math.max(0, t.x), s = Math.max(0, t.y), a = Math.min(n.width, t.x + t.width), i = Math.min(n.height, t.y + t.height);
  return e.x <= r + o && e.y <= s + o && e.x + e.w >= a - o && e.y + e.h >= i - o;
}
function fu(e, t) {
  const n = e.width >= e.height, o = n ? e.width : e.height, r = Math.max(1, Math.round(o * t)), s = r / o;
  return {
    width: n ? r : e.width * s,
    height: n ? e.height * s : r,
    scale: s
  };
}
function nv(e, t, n, o) {
  const r = Number.isFinite(o) && o > 0 ? o : 1, s = (d) => Math.floor(d * r + 1e-6) / r, a = (d, u, f, h) => {
    const m = Math.max(0, u - f - h), g = Math.max(0, m - Math.max(0, Math.min(n, m / 2))), y = d + f;
    return { before: Math.max(0, s(y + g) - y), after: s(g) };
  }, i = a(e.left, e.width, t.left, t.right), c = a(e.top, e.height, t.top, t.bottom);
  return { left: i.before, right: i.after, top: c.before, bottom: c.after };
}
function dC(e, t, n, o) {
  const r = (s, a, i, c, d) => {
    const u = s + c;
    return { min: Math.min(u, s + a - d - i), max: u };
  };
  return {
    left: r(e.left, e.width, t.width, n.left + o.left, n.right + o.right),
    top: r(e.top, e.height, t.height, n.top + o.top, n.bottom + o.bottom)
  };
}
function uC(e) {
  if (typeof e != "string") return !1;
  const t = /^v?(\d+)\.(\d+)\.(\d+)(?![\d.])/.exec(e.trim());
  if (!t) return !1;
  const [n, o, r] = [Number(t[1]), Number(t[2]), Number(t[3])];
  return n !== 1 ? n > 1 : o !== 16 ? o > 16 : r >= 1;
}
function fC(e) {
  const t = [137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82];
  if (e.length < 24 || t.some((o, r) => e[r] !== o)) return null;
  const n = (o) => (e[o] << 24 | e[o + 1] << 16 | e[o + 2] << 8 | e[o + 3]) >>> 0;
  return { width: n(16), height: n(20) };
}
function Gf(e, t) {
  return Math.abs(e.width - t.width) <= 1 && Math.abs(e.height - t.height) <= 1;
}
const pC = "Aa Bb 0123", yr = /* @__PURE__ */ new Map(), Lc = /* @__PURE__ */ new WeakMap(), Dc = /* @__PURE__ */ new WeakSet();
function hC(e) {
  let t = yr.get(e);
  if (!t && (t = Ui(e).catch((n) => {
    throw yr.delete(e), n;
  }), yr.set(e, t), yr.size > 64)) {
    const n = yr.keys().next().value;
    n && yr.delete(n);
  }
  return t;
}
function $c(e) {
  for (const t of e.querySelectorAll("img[data-font-specimen]")) {
    const n = Lc.get(t);
    n && URL.revokeObjectURL(n), Lc.delete(t), Dc.add(t), t.removeAttribute("src");
  }
}
function mC(e, t, n) {
  const o = window.document.createElement("span");
  o.className = "font-specimen";
  const r = window.document.createElement("img");
  r.className = "font-specimen-image", r.dataset.fontSpecimen = "", r.alt = "", r.setAttribute("aria-hidden", "true");
  const s = window.document.createElement("span");
  s.className = "font-specimen-status", s.hidden = !0, o.append(r, s), e.append(o), hC(t).then((a) => {
    if (!r.isConnected || Dc.has(r)) return;
    const i = URL.createObjectURL(a);
    Lc.set(r, i), r.src = i, s.hidden = !0;
  }).catch(() => {
    !r.isConnected || Dc.has(r) || (s.textContent = p(n), s.hidden = !1);
  });
}
function gC(e) {
  return e.find((t) => t.weight === 400 && t.style === "normal") ?? e.find((t) => t.style === "normal") ?? e[0] ?? null;
}
function ov(e, t, n = pC) {
  mC(e, xc(t, n), "fonts.previewUnavailable");
}
function rv(e, t) {
  return t.filter((n) => n.family === e).sort((n, o) => n.weight - o.weight);
}
let vC = 0;
function yC({ host: e, value: t, disabled: n, label: o, onCommit: r }) {
  const s = v.useMemo(() => ({ initialFamily: t, initialDisabled: n }), []);
  return v.useEffect(() => {
    s.setFamily?.(t), s.setDisabled?.(n);
  }, [s, t, n]), s.label = o, /* @__PURE__ */ l.jsx("span", { className: "font-selector", children: /* @__PURE__ */ l.jsx(sv, { host: e, actions: s, onCommit: r }) });
}
let bC = 0;
function wC(e, t) {
  const n = e.trim().toLowerCase();
  return n ? t.families.find((o) => o.toLowerCase() === n) ?? null : null;
}
function xC({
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
      return t && ov(i, t), () => $c(i);
  }, [t]), /* @__PURE__ */ l.jsx("li", { ref: a, id: r, "data-family": e, className: n ? "active" : void 0, "aria-selected": o, onMouseDown: s, children: /* @__PURE__ */ l.jsxs(Ie.Option, { value: e, active: n, selected: o, children: [
    /* @__PURE__ */ l.jsx("span", { className: "font-selector-family", children: e }),
    /* @__PURE__ */ l.jsx(X, { component: "span", size: "xs", c: "dimmed", className: "font-selector-faces", children: t ? `${t.style === "italic" ? p("fonts.styleItalic") : p("fonts.styleNormal")} ${ge(t.weight)}` : p("fonts.facesUnknown") }),
    !t && /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", children: p("fonts.previewUnavailable") })
  ] }) });
}
function sv({
  host: e,
  onCommit: t,
  actions: n
}) {
  Ae();
  const [o, r] = v.useState(n.initialFamily), [s, a] = v.useState(!1), [i, c] = v.useState(n.initialDisabled), [d, u] = v.useState(-1), f = v.useRef(null), h = v.useRef(""), m = v.useMemo(() => `font-selector-options-${++bC}`, []), g = Kd({
    loop: !0,
    onDropdownClose: () => u(-1)
  }), y = e.store(), x = o.trim().toLowerCase(), w = x ? y.families.filter((T) => T.toLowerCase().includes(x)) : y.families, C = v.useCallback(() => {
    g.closeDropdown(), u(-1);
  }, [g]), j = v.useCallback((T) => {
    h.current = T, r(T), a(!1), C(), f.current?.blur(), t(T);
  }, [C, t]), k = v.useCallback(() => {
    C();
    const T = f.current?.value.trim() ?? "";
    if (!T || T.toLowerCase() === h.current.toLowerCase()) return;
    const D = wC(T, e.store());
    if (!D) {
      a(!0);
      return;
    }
    h.current = D, r(D), a(!1), t(D);
  }, [C, e, t]), N = v.useCallback(() => {
    r(f.current?.value ?? ""), a(!1), u(-1), g.openDropdown();
  }, [g]), L = v.useCallback((T) => {
    f.current = T, T && (T.onfocus = () => Vn.flushSync(() => N()), T.onblur = k, T.oninput = () => {
      Vn.flushSync(() => {
        r(T.value), a(!1), u(-1), g.openDropdown();
      });
    }, T.onkeydown = (D) => Vn.flushSync(() => O(D)));
  }, [n, k, N, O]);
  n.setFamily = (T) => {
    h.current = T, r(T), a(!1);
  }, n.setDisabled = (T) => {
    c(T), T && C();
  };
  function O(T) {
    if (T.key === "ArrowDown" || T.key === "ArrowUp") {
      T.preventDefault(), g.dropdownOpened || g.openDropdown(), w.length && u((D) => {
        const M = T.key === "ArrowDown" ? 1 : -1;
        return (D + M + w.length) % w.length;
      });
      return;
    }
    if (T.key === "Enter" && g.dropdownOpened && d >= 0) {
      const D = w[d];
      D && (T.preventDefault(), j(D));
      return;
    }
    T.key === "Escape" && g.dropdownOpened && (T.preventDefault(), T.stopPropagation(), C());
  }
  return v.useLayoutEffect(() => {
    d < 0 || document.getElementById(`${m}-${d}`)?.scrollIntoView({ block: "nearest" });
  }, [d, m]), /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs(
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
          /* @__PURE__ */ l.jsx(Ie.Target, { withKeyboardNavigation: !1, withAriaAttributes: !1, children: /* @__PURE__ */ l.jsx(
            Qe,
            {
              ref: L,
              value: o,
              autoComplete: "off",
              disabled: i,
              role: "combobox",
              "aria-autocomplete": "list",
              "aria-label": n.label ?? p("editor.fontFamily"),
              "aria-expanded": g.dropdownOpened,
              "aria-controls": m,
              "aria-activedescendant": d >= 0 ? `${m}-${d}` : void 0,
              onChange: (T) => {
                r(T.currentTarget.value), a(!1), u(-1), g.openDropdown();
              }
            }
          ) }),
          /* @__PURE__ */ l.jsxs(
            Ie.Dropdown,
            {
              className: "font-selector-list",
              hidden: !g.dropdownOpened,
              "aria-labelledby": `${m}-heading`,
              children: [
                /* @__PURE__ */ l.jsx(X, { component: "p", size: "xs", fw: 700, c: "dimmed", id: `${m}-heading`, className: "font-selector-heading", "data-i18n": "fonts.selectorHeading", children: p("fonts.selectorHeading") }),
                /* @__PURE__ */ l.jsxs(Ie.Options, { id: m, role: "listbox", children: [
                  w.map((T, D) => {
                    const M = rv(T, y.faces);
                    return /* @__PURE__ */ l.jsx(
                      xC,
                      {
                        id: `${m}-${D}`,
                        family: T,
                        face: gC(M),
                        active: D === d,
                        selected: D === d,
                        onMouseDown: (B) => {
                          B.preventDefault(), j(T);
                        }
                      },
                      T
                    );
                  }),
                  w.length === 0 && /* @__PURE__ */ l.jsx(Ie.Empty, { className: "font-selector-none", children: /* @__PURE__ */ l.jsx(X, { component: "span", size: "xs", c: "dimmed", "data-i18n": "fonts.noFamilyMatches", children: p("fonts.noFamilyMatches") }) })
                ] })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ l.jsx(X, { component: "p", size: "xs", c: "dimmed", className: "font-selector-message", "data-i18n": "fonts.notInstalled", hidden: !s, children: p("fonts.notInstalled") })
  ] });
}
function jC(e, t) {
  const n = window.document.createElement("span");
  n.className = "font-selector";
  const o = {
    initialFamily: "",
    initialDisabled: !1
  }, r = qe(
    `font-selector-${++vC}`,
    n,
    /* @__PURE__ */ l.jsx(sv, { host: e, onCommit: t, actions: o })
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
const Yf = "Aa Bb 0123";
function bs(e) {
  if (e.length <= 1) return e[0] ?? "";
  const t = xo();
  return new Intl.ListFormat(t === "pseudo" ? "en" : t, {
    style: "long",
    type: "conjunction"
  }).format(e);
}
function Xf(e) {
  const t = e / 1048576;
  return t >= 10 ? `${ge(Math.round(t))} MB` : `${ge(Math.max(0.1, Math.round(t * 10) / 10))} MB`;
}
const br = /* @__PURE__ */ new Map();
function SC(e) {
  let t = br.get(e);
  if (!t && (t = Ui(e).catch((n) => {
    throw br.delete(e), n;
  }), br.set(e, t), br.size > 64)) {
    const n = br.keys().next().value;
    n && br.delete(n);
  }
  return t;
}
function Jf({
  url: e,
  unavailable: t,
  generation: n
}) {
  const [o, r] = v.useState(""), [s, a] = v.useState(!1);
  return v.useEffect(() => {
    let i = !0, c = "";
    return r(""), a(!1), SC(e).then((d) => {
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
    /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", hidden: !s, children: p(t) })
  ] });
}
function kC({ host: e, controller: t }) {
  const [n, o] = v.useState([]), [r, s] = v.useState([]), [a, i] = v.useState(Yf), [c, d] = v.useState(Yf), [u, f] = v.useState([]), [h, m] = v.useState(null), [g, y] = v.useState(null), [x, w] = v.useState(!1), [C, j] = v.useState(""), [k, N] = v.useState(!1), [L, O] = v.useState(0), [T, D] = v.useState(null), M = Ae(), [B, z] = v.useState(!1), _ = v.useRef(n), $ = v.useRef(null), V = v.useRef(null), R = v.useRef(void 0);
  _.current = n;
  const E = v.useCallback((G, le) => {
    _.current = G, o(G), s(le), e.fontsChanged({ families: G, faces: le });
  }, [e]), I = v.useCallback(async () => {
    const G = await Bb();
    E([...G.families], [...G.faces]);
  }, [E]);
  v.useLayoutEffect(() => (t.reload = I, t.focusInstall = () => $.current?.focus(), t.hasFamilies = () => _.current.length > 0, t.setVisible = z, () => {
    window.clearTimeout(R.current), t.reload = async () => {
    }, t.focusInstall = () => {
    }, t.hasFamilies = () => !1, t.setVisible = () => {
    };
  }), [t, I]);
  const P = v.useRef(null), F = v.useCallback(() => (P.current ??= nh().then((G) => (m(G), G)).catch((G) => {
    throw P.current = null, G;
  }), P.current), []);
  v.useEffect(() => {
    F().catch(() => m(null));
  }, [F]);
  const H = v.useCallback(async () => {
    try {
      const G = await F(), le = G.packs.default ?? [], me = G.families.filter((ve) => le.includes(ve.family)).reduce((ve, ee) => ve + ee.bytes, 0);
      j(le.length ? p("fonts.defaultPackDescription", { names: bs(le), bytes: Xf(me) }) : p("fonts.noDefaultPack")), N(!1);
    } catch (G) {
      j(G instanceof Re ? p("fonts.packDescribeErrorCode", { error: G.message, code: G.code }) : p("fonts.packDescribeError")), N(!0);
    }
  }, [F]);
  v.useEffect(() => {
    n.length || H();
  }, [n.length, H, M]), v.useEffect(() => {
    if (!B || g) return;
    let G = !0;
    return Vb().then((le) => {
      G && y(le);
    }).catch(() => {
      G && y({});
    }), () => {
      G = !1;
    };
  }, [B, g]);
  const A = v.useCallback(async () => {
    e.project() && await e.refresh();
  }, [e]), q = v.useCallback(async () => {
    await e.guard(p("fonts.installFonts"), async () => {
      w(!0), e.say(p("fonts.downloadingDefault"));
      try {
        const G = await Yu("default");
        await I(), await A(), e.say(p("fonts.installedFamilies", { names: bs(G.families) }));
      } finally {
        w(!1);
      }
    });
  }, [e, A, I]), J = x || h !== null && (h.packs.default ?? []).length === 0;
  if (v.useEffect(() => {
    Hb({
      description: C,
      error: k,
      disabled: J,
      installing: x,
      install: q
    });
  }, [C, k, J, x, q]), !B) return null;
  const te = (G) => {
    e.guard(p("fonts.installNamedPack", { pack: G }), async () => {
      try {
        await Yu(G), await I(), await A(), e.say(p("fonts.installedNamedPack", { pack: G }));
      } finally {
        O((le) => le + 1);
      }
    });
  }, se = (G) => {
    const le = [...G ?? []];
    V.current && (V.current.value = ""), le.length && e.guard(p("fonts.importFont"), async () => {
      f([]);
      let me = 0;
      const ve = [];
      for (const K of le)
        try {
          const U = await Ub(K);
          me += 1;
          const Y = [...new Set(U.imported.map((oe) => oe.family))];
          ve.push(Y.length ? `${K.name} → ${bs(Y)}` : p("fonts.importedFile", { file: K.name }));
        } catch (U) {
          ve.push(U instanceof Re ? `${K.name}: ${U.message} (${U.code})` : `${K.name}: ${String(U)}`);
        }
      f(ve), await I(), me && await A();
      const ee = le.length - me;
      me ? e.say(Ke("fonts.importResult", me, {
        refused: ee ? Ke("fonts.refusedCount", ee) : ""
      })) : e.say(p("fonts.noneImported", { refused: Ke("fonts.refusedCount", ee) }), "error");
    });
  }, ue = (G) => {
    window.confirm(p("fonts.confirmRemove", { family: G })) && e.guard(p("fonts.removeAction", { family: G }), async () => {
      f([]);
      const le = await qb(G);
      f([Ke("fonts.removedFiles", le.removed, { family: G })]), await I(), await A(), e.say(p("fonts.removedFromStore", { family: G }));
    });
  }, fe = (G) => {
    d(G), window.clearTimeout(R.current), R.current = window.setTimeout(() => {
      const le = G.trim();
      !le || [...le].some((me) => /[\u0000-\u001f\u007f]/u.test(me)) || i(le);
    }, 180);
  }, Ee = h ? ["text", "display", "mono", ...Object.keys(h.packs).filter((G) => !["default", "text", "display", "mono"].includes(G)).sort()] : [], ne = n.length === 0;
  return /* @__PURE__ */ l.jsxs(pe, { gap: "md", "data-testid": "font-manager", children: [
    /* @__PURE__ */ l.jsx(ae, { id: "font-empty", "data-testid": "font-empty", hidden: !ne, children: /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
      /* @__PURE__ */ l.jsx(X, { component: "p", size: "sm", children: p("fonts.noneInstalled") }),
      /* @__PURE__ */ l.jsx(X, { component: "p", className: "font-install-copy", size: "sm", c: "dimmed", children: p("fonts.defaultPackCopy") }),
      /* @__PURE__ */ l.jsx(
        re,
        {
          id: "install-default",
          "data-testid": "install-default",
          ref: $,
          disabled: J,
          onClick: () => {
            q();
          },
          children: /* @__PURE__ */ l.jsxs(pe, { gap: 2, children: [
            /* @__PURE__ */ l.jsx("span", { id: "install-default-label", children: x ? p("fonts.installingDefault") : p("fonts.installDefaultPack") }),
            /* @__PURE__ */ l.jsx(X, { id: "install-default-detail", component: "span", size: "xs", c: k ? "red" : void 0, children: C })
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
        label: p("fonts.customSample"),
        "aria-label": p("fonts.customSample"),
        value: c,
        maxLength: 64,
        hidden: ne,
        onChange: (G) => fe(G.currentTarget.value)
      }
    ),
    /* @__PURE__ */ l.jsx("ul", { id: "font-list", "data-testid": "font-list", className: "font-list", hidden: ne, children: n.map((G) => {
      const le = r.filter((ee) => ee.family === G), me = le.map(
        (ee) => `${ee.style === "italic" ? p("fonts.styleItalic") : p("fonts.styleNormal")} ${ge(ee.weight)}`
      ).join(", "), ve = le.find((ee) => ee.weight === 400 && ee.style === "normal") ?? le.find((ee) => ee.style === "normal") ?? le[0];
      return /* @__PURE__ */ l.jsxs("li", { className: "font-family", "data-family": G, children: [
        /* @__PURE__ */ l.jsxs(je, { className: "font-family-head", justify: "space-between", align: "flex-start", gap: "sm", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsxs("div", { className: "font-family-text", children: [
            /* @__PURE__ */ l.jsx("strong", { children: G }),
            /* @__PURE__ */ l.jsx("span", { className: "font-faces", children: Ke("fonts.faceCount", le.length, { described: me }) })
          ] }),
          /* @__PURE__ */ l.jsx(
            re,
            {
              size: "xs",
              color: "red",
              variant: "subtle",
              className: "small danger-action",
              "data-remove-family": G,
              "data-testid": `remove-font-${G}`,
              "aria-label": p("fonts.removeFamily", { family: G }),
              onClick: () => ue(G),
              children: p("fonts.removeButton")
            }
          )
        ] }),
        ve ? /* @__PURE__ */ l.jsx(
          Jf,
          {
            url: xc(ve, a),
            unavailable: "fonts.previewUnavailable",
            generation: L + M
          }
        ) : /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", children: p("fonts.previewUnavailable") })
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
        onChange: D,
        keepMounted: !0,
        keepMountedMode: "display-none",
        children: /* @__PURE__ */ l.jsxs(De.Item, { value: "packs", children: [
          /* @__PURE__ */ l.jsx(De.Control, { children: p("fonts.morePacks") }),
          /* @__PURE__ */ l.jsx(De.Panel, { children: /* @__PURE__ */ l.jsx(pe, { id: "font-pack-options", "data-testid": "font-pack-options", className: "font-pack-options", gap: "sm", children: Ee.map((G) => {
            const le = h?.packs[G] ?? [], me = le.filter((ee) => !n.includes(ee)), ve = h?.families.filter((ee) => me.includes(ee.family)).reduce((ee, K) => ee + K.bytes, 0) ?? 0;
            return /* @__PURE__ */ l.jsx(
              re,
              {
                "data-pack": G,
                "data-testid": `font-pack-${G}`,
                className: "font-pack-button",
                variant: "default",
                disabled: me.length === 0,
                onClick: () => te(G),
                children: /* @__PURE__ */ l.jsxs(pe, { gap: "xs", align: "stretch", children: [
                  /* @__PURE__ */ l.jsx("strong", { children: p("fonts.namedPackTitle", { pack: G }) }),
                  /* @__PURE__ */ l.jsx(X, { component: "span", size: "xs", c: "dimmed", children: me.length ? p("fonts.namedPackDownload", { names: bs(le), bytes: Xf(ve) }) : p("fonts.namedPackInstalled", { names: bs(le) }) }),
                  /* @__PURE__ */ l.jsx(je, { gap: "xs", wrap: "wrap", className: "font-pack-samples", children: le.map((ee) => {
                    const K = r.filter((oe) => oe.family === ee).find((oe) => oe.weight === 400 && oe.style === "normal") ?? r.find((oe) => oe.family === ee), U = g?.[ee], Y = K ? xc(K) : U ? `/catalogue-specimens/${U.src.replace(/^\.\//u, "")}` : null;
                    return /* @__PURE__ */ l.jsxs("span", { className: "font-pack-family", children: [
                      /* @__PURE__ */ l.jsx(X, { component: "span", size: "xs", fw: 700, className: "font-pack-family-name", children: ee }),
                      Y ? /* @__PURE__ */ l.jsx(
                        Jf,
                        {
                          url: Y,
                          unavailable: K ? "fonts.previewUnavailable" : "fonts.cataloguePreviewUnavailable",
                          generation: L + M
                        }
                      ) : g ? /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", children: p("fonts.cataloguePreviewUnavailable") }) : null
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
    /* @__PURE__ */ l.jsx(
      re,
      {
        id: "import-font",
        "data-testid": "import-font",
        variant: "default",
        leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-upload-simple", "aria-hidden": "true" }),
        onClick: () => V.current?.click(),
        children: p("fonts.importFile")
      }
    ),
    /* @__PURE__ */ l.jsx(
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
    /* @__PURE__ */ l.jsx("div", { id: "font-feedback", "data-testid": "font-feedback", className: "font-feedback", "aria-live": "polite", children: u.map((G, le) => /* @__PURE__ */ l.jsx("p", { children: G }, `${le}-${G}`)) })
  ] });
}
function CC(e, t) {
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
  return qe("font-manager", t, /* @__PURE__ */ l.jsx(kC, { host: e, controller: n })), n;
}
class EC {
  pending = [];
  running = null;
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
        settled: o,
        queuedAt: performance.now()
      }), this.running ? this.emitActive() : this.pump();
    });
  }
  async pump() {
    this.running = this.pending[0]?.action ?? null, this.emitActive();
    try {
      for (; ; ) {
        const t = this.pending.shift();
        if (!t) break;
        this.running = t.action;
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
const av = { size: "1080x1080", width: 1080, height: 1080, label: "common.square" }, iv = { size: "1920x1080", width: 1920, height: 1080, label: "common.landscape" }, lv = { size: "2480x3508", width: 2480, height: 3508, label: "home.a4" }, cv = { size: "1200x1800", width: 1200, height: 1800, label: "home.poster" }, NC = [
  { id: "square", label: "home.instagram", preset: av },
  { id: "slide", label: "home.slide", preset: iv },
  { id: "a4", label: "home.a4", preset: lv },
  { id: "poster", label: "home.poster", preset: cv },
  { id: "custom", label: "home.custom", preset: null }
], Zf = [
  av,
  iv,
  { size: "1080x1350", width: 1080, height: 1350, label: "common.portrait" },
  { size: "1080x1920", width: 1080, height: 1920, label: "common.story" },
  lv,
  cv
];
function PC({
  host: e,
  controller: t
}) {
  const [n, o] = v.useState(!1), [r, s] = v.useState(""), [a, i] = v.useState(1080), [c, d] = v.useState(1080), [u, f] = v.useState("#ffffff"), [h, m] = v.useState("1080x1080"), [g, y] = v.useState(!1);
  Ae(), v.useEffect(() => (t.current = (w = Zf[0]) => {
    s(""), i(w?.width ?? 1080), d(w?.height ?? 1080), f("#ffffff"), m(w?.size ?? ""), o(!0);
  }, () => {
    t.current = null;
  }), [t]);
  async function x(w) {
    w.preventDefault();
    const C = r.trim(), j = Number(a), k = Number(c);
    if (!(!C || !Number.isFinite(j) || !Number.isFinite(k)) && !(j <= 0 || k <= 0 || g)) {
      y(!0);
      try {
        await e.create(C, j, k, u) && o(!1);
      } finally {
        y(!1);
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
      title: p("dialogs.newProjectTitle"),
      centered: !0,
      size: "lg",
      children: /* @__PURE__ */ l.jsx("form", { id: "new-project-form", onSubmit: (w) => {
        x(w);
      }, children: /* @__PURE__ */ l.jsxs(pe, { gap: "md", children: [
        /* @__PURE__ */ l.jsx(
          Qe,
          {
            id: "new-project-name",
            label: p("common.name"),
            placeholder: p("dialogs.projectNamePlaceholder"),
            value: r,
            onChange: (w) => s(w.currentTarget.value),
            autoComplete: "off",
            required: !0,
            "data-autofocus": !0
          }
        ),
        /* @__PURE__ */ l.jsxs(pe, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx(X, { fw: 600, children: p("canvas.label") }),
          /* @__PURE__ */ l.jsx(Hn, { id: "canvas-presets", cols: { base: 2, sm: 3 }, children: Zf.map((w) => /* @__PURE__ */ l.jsx(
            re,
            {
              type: "button",
              "data-size": w.size,
              variant: h === w.size ? "light" : "default",
              onClick: () => {
                i(w.width), d(w.height), m(w.size);
              },
              children: p(w.label)
            },
            w.size
          )) })
        ] }),
        /* @__PURE__ */ l.jsxs(je, { grow: !0, align: "start", children: [
          /* @__PURE__ */ l.jsx(
            zr,
            {
              id: "new-project-width",
              label: p("common.width"),
              value: a,
              onChange: (w) => {
                i(w), m("");
              },
              min: 1,
              allowDecimal: !1,
              required: !0
            }
          ),
          /* @__PURE__ */ l.jsx(
            zr,
            {
              id: "new-project-height",
              label: p("common.height"),
              value: c,
              onChange: (w) => {
                d(w), m("");
              },
              min: 1,
              allowDecimal: !1,
              required: !0
            }
          ),
          /* @__PURE__ */ l.jsx(
            la,
            {
              id: "new-project-background",
              label: p("common.background"),
              value: u,
              onChange: f,
              format: "hex",
              required: !0
            }
          )
        ] }),
        /* @__PURE__ */ l.jsxs(je, { justify: "flex-end", children: [
          /* @__PURE__ */ l.jsx(re, { id: "new-project-cancel", type: "button", variant: "default", onClick: () => o(!1), children: p("common.cancel") }),
          /* @__PURE__ */ l.jsx(re, { id: "create-project-confirm", type: "submit", loading: g, children: p("dialogs.createProject") })
        ] })
      ] }) })
    }
  );
}
function TC(e) {
  const t = document.getElementById("new-project-dialog-mount");
  if (!t) throw new Error("missing element #new-project-dialog-mount");
  const n = { current: null };
  return qe("project-create", t, /* @__PURE__ */ l.jsx(PC, { host: e, controller: n })), { open: (o) => n.current?.(o) };
}
function MC({ controller: e }) {
  const [t, n] = v.useState(null), [o, r] = v.useState(!1);
  Ae();
  const [s, a] = v.useState(""), i = v.useRef(null), c = v.useRef(null), d = v.useRef(null), u = v.useCallback(() => {
    r(!1), n(null), a("");
  }, []), f = v.useCallback((m) => {
    m.preventDefault();
    const g = i.current;
    if (!g?.reportValidity()) return;
    const y = g.value.trim();
    if (!y) return;
    const x = t?.submit;
    u(), x?.(y);
  }, [u, t]), h = v.useCallback((m) => {
    n(m), a(""), r(!0);
  }, []);
  return e.open = h, /* @__PURE__ */ l.jsxs(
    ft,
    {
      id: "name-dialog",
      "data-state": o ? "open" : "closed",
      opened: o,
      onClose: u,
      title: t ? p(t.titleKey) : p("dialogs.nameItem"),
      centered: !0,
      size: "min(32rem, calc(100vw - 2rem))",
      padding: "lg",
      trapFocus: !0,
      closeOnEscape: !0,
      closeOnClickOutside: !1,
      returnFocus: !0,
      keepMounted: !0,
      keepMountedMode: "display-none",
      closeButtonProps: { "aria-label": p("common.close") },
      onEnterTransitionEnd: () => i.current?.focus(),
      ref: (m) => {
        m && Object.defineProperty(m, "open", {
          configurable: !0,
          get: () => o
        });
      },
      children: [
        /* @__PURE__ */ l.jsx(X, { component: "p", size: "xs", fw: 600, mb: "xs", style: { letterSpacing: "0.08em" }, children: p("dialogs.documentSetup") }),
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
                  label: /* @__PURE__ */ l.jsx("span", { id: "name-dialog-label", children: t ? p(t.labelKey) : p("common.name") }),
                  value: s,
                  onChange: (m) => a(m.currentTarget.value),
                  autoComplete: "off",
                  maxLength: 80,
                  required: !0,
                  autoFocus: !0
                }
              ),
              /* @__PURE__ */ l.jsxs(Fo, { justify: "flex-end", gap: "sm", mt: "lg", children: [
                /* @__PURE__ */ l.jsx(re, { type: "button", variant: "default", onClick: u, children: p("common.cancel") }),
                /* @__PURE__ */ l.jsx(re, { id: "name-dialog-confirm", ref: d, type: "submit", children: t ? p(t.confirmKey) : p("common.save") })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function RC() {
  const e = window.document.createElement("div");
  e.dataset.island = "name-prompt", window.document.body.append(e);
  const t = {};
  qe("name-prompt", e, /* @__PURE__ */ l.jsx(MC, { controller: t }));
  const n = t.open;
  if (!n) throw new Error("Mantine name prompt failed to mount");
  return {
    request(o, r, s, a) {
      n({ titleKey: o, labelKey: r, confirmKey: s, submit: a });
    }
  };
}
const IC = {
  chart: "generated.kindChart",
  table: "generated.kindTable",
  qr: "generated.kindQr"
}, dv = {
  bar: "generated.typeBar",
  column: "generated.typeColumn",
  line: "generated.typeLine",
  area: "generated.typeArea",
  pie: "generated.typePie",
  donut: "generated.typeDonut",
  scatter: "generated.typeScatter"
};
function Qf(e) {
  return e === "qr" ? "data" : "csv";
}
function AC({ controller: e }) {
  Ae();
  const [t, n] = v.useState(null), [o, r] = v.useState(!1), [s, a] = v.useState("chart"), [i, c] = v.useState("csv"), [d, u] = v.useState("bar"), [f, h] = v.useState(""), [m, g] = v.useState(null), [y, x] = v.useState(""), [w, C] = v.useState(""), [j, k] = v.useState(null), [N, L] = v.useState(!1), O = v.useCallback(() => {
    r(!1), n(null), k(null), L(!1);
  }, []);
  e.open = (z) => {
    n(z), a(z.kind), c(z.mode === "replace" ? "json" : Qf(z.kind)), u("bar"), h(""), g(null), x(z.spec), C(""), k(null), L(!1), r(!0);
  };
  const T = async () => {
    if (i === "json") {
      let _;
      try {
        _ = JSON.parse(y);
      } catch {
        throw new Error(p("generated.invalidJson"));
      }
      if (!_ || typeof _ != "object" || Array.isArray(_))
        throw new Error(p("generated.invalidJson"));
      return { spec: { ..._, kind: s } };
    }
    if (i === "data") {
      if (!w) throw new Error(p("generated.dataRequired"));
      return { spec: { kind: "qr", data: w } };
    }
    if (!m) throw new Error(p("generated.fileRequired"));
    const z = await m.text();
    return s === "chart" ? { csv: { kind: "chart", chartType: d, text: z, ...f.trim() ? { title: f.trim() } : {} } } : { csv: { kind: "table", text: z } };
  }, D = async (z) => {
    if (z.preventDefault(), !t || N) return;
    k(null);
    let _;
    try {
      _ = await T();
    } catch ($) {
      k($ instanceof Error ? $.message : String($));
      return;
    }
    L(!0);
    try {
      await t.submit(_), O();
    } catch ($) {
      L(!1), k($ instanceof Error ? $.message : String($));
    }
  }, M = t?.mode === "replace", B = s === "qr" ? [{ value: "data", label: p("generated.sourceData") }, { value: "json", label: p("generated.sourceJson") }] : [{ value: "csv", label: p("generated.sourceCsv") }, { value: "json", label: p("generated.sourceJson") }];
  return /* @__PURE__ */ l.jsx(
    ft,
    {
      id: "generated-dialog",
      "data-state": o ? "open" : "closed",
      opened: o,
      onClose: O,
      title: p(M ? "generated.replaceTitle" : "generated.insertTitle"),
      centered: !0,
      size: "min(36rem, calc(100vw - 2rem))",
      padding: "lg",
      trapFocus: !0,
      closeOnEscape: !0,
      closeOnClickOutside: !1,
      returnFocus: !0,
      keepMounted: !0,
      keepMountedMode: "display-none",
      closeButtonProps: { "aria-label": p("common.close") },
      children: /* @__PURE__ */ l.jsx("form", { onSubmit: (z) => {
        D(z);
      }, children: /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
        M ? null : /* @__PURE__ */ l.jsx(
          Co,
          {
            id: "generated-kind",
            fullWidth: !0,
            value: s,
            onChange: (z) => {
              const _ = z;
              a(_), c(Qf(_)), k(null);
            },
            data: ["chart", "table", "qr"].map((z) => ({ value: z, label: p(IC[z]) }))
          }
        ),
        M ? null : /* @__PURE__ */ l.jsx(
          Co,
          {
            id: "generated-source",
            fullWidth: !0,
            size: "xs",
            value: i,
            onChange: (z) => {
              c(z), k(null);
            },
            data: B
          }
        ),
        i === "csv" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(
            ul,
            {
              id: "generated-csv",
              label: p("generated.csvFile"),
              description: p(s === "chart" ? "generated.csvChartHint" : "generated.csvTableHint"),
              accept: ".csv,text/csv",
              value: m,
              onChange: g,
              clearable: !0
            }
          ),
          s === "chart" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
            /* @__PURE__ */ l.jsx(
              So,
              {
                id: "generated-chart-type",
                label: p("generated.chartType"),
                value: d,
                onChange: (z) => u(z.currentTarget.value),
                data: oh.map((z) => ({ value: z, label: p(dv[z]) }))
              }
            ),
            /* @__PURE__ */ l.jsx(
              Qe,
              {
                id: "generated-title",
                label: p("generated.chartTitle"),
                value: f,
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
            label: p("generated.qrData"),
            description: p("generated.qrDataHint"),
            value: w,
            onChange: (z) => C(z.currentTarget.value),
            autoComplete: "off"
          }
        ) : null,
        i === "json" ? /* @__PURE__ */ l.jsx(
          Go,
          {
            id: "generated-spec",
            label: p("generated.specJson"),
            description: p("generated.specJsonHint"),
            value: y,
            onChange: (z) => x(z.currentTarget.value),
            autosize: !0,
            minRows: 8,
            maxRows: 18,
            styles: { input: { fontFamily: "var(--mantine-font-family-monospace)", fontSize: "0.8rem" } }
          }
        ) : null,
        j ? /* @__PURE__ */ l.jsx(aa, { id: "generated-error", color: "red", variant: "light", children: j }) : null,
        /* @__PURE__ */ l.jsxs(Fo, { justify: "flex-end", gap: "sm", mt: "sm", children: [
          /* @__PURE__ */ l.jsx(re, { type: "button", variant: "default", onClick: O, children: p("common.cancel") }),
          /* @__PURE__ */ l.jsx(re, { id: "generated-confirm", type: "submit", loading: N, children: p(M ? "generated.replaceConfirm" : "generated.insertConfirm") })
        ] })
      ] }) })
    }
  );
}
function LC() {
  const e = window.document.createElement("div");
  e.dataset.island = "generated-dialog", window.document.body.append(e);
  const t = {};
  qe("generated-dialog", e, /* @__PURE__ */ l.jsx(AC, { controller: t }));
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
let Do, Fr = { phase: "idle" };
const Oc = /* @__PURE__ */ new Set();
let ti = null;
const En = {
  configure(e) {
    Do = e;
  },
  subscribe(e) {
    return Oc.add(e), () => {
      Oc.delete(e);
    };
  },
  snapshot: () => Fr,
  busy: () => Fr.phase !== "idle",
  status(e) {
    pn({ status: e });
  },
  cancel() {
    ti?.abort();
  }
};
function pn(e) {
  Fr = { ...Fr, ...e };
  for (const t of Oc) t();
}
function uv(e) {
  switch (e instanceof Re ? e.code : "") {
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
async function DC() {
  if (!En.busy()) {
    pn({ phase: "checking", error: void 0, note: void 0 });
    try {
      const e = await Ua("check");
      Do.status(e), pn({ phase: "idle", note: e.newer ? void 0 : "updates.current" });
    } catch (e) {
      pn({ phase: "idle", error: uv(e) });
    }
  }
}
function fv(e, t, n) {
  const o = t.studio?.restart;
  return !!o && e.requestId === o.requestId && t.current === (o.rolledBack ? e.current : e.target) && e.workspace === n.workspace && e.executable === n.executable && !n.tokenRequired;
}
async function $C(e) {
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
      if (fv(e, o, r)) return !0;
    } catch {
    }
  }
  return !1;
}
async function OC() {
  const e = Fr.status;
  if (En.busy() || !e?.studio?.canInstall || !e.newer || !e.latest) return;
  if (Do.canSave && !Do.canSave()) {
    pn({ phase: "idle", error: "updates.saveFailed", note: void 0 });
    return;
  }
  const t = [...crypto.getRandomValues(new Uint8Array(16))].map((r) => r.toString(16).padStart(2, "0")).join(""), n = new AbortController(), o = Do.failedWrites();
  ti = n, pn({ phase: "downloading", error: void 0, note: void 0 });
  try {
    const r = await di(), s = { requestId: t, current: e.current, target: e.latest, workspace: r.workspace, executable: r.executable };
    if ((await Ua("install", t, e.latest, n.signal)).phase !== "ready") throw new Error();
    n.signal.throwIfAborted(), ti = null, pn({ phase: "saving" }), await Do.save(s, o), pn({ phase: "restarting" });
    try {
      await Ua("restart", t);
    } catch (i) {
      if (i instanceof Re) throw i;
    }
    if (pn({ phase: "reconnecting" }), await $C(s)) {
      window.location.reload();
      return;
    }
    pn({ phase: "idle", error: "updates.reconnectFailed" });
  } catch (r) {
    await Ua("cancel", t).catch(() => {
    }), Do.discard();
    const s = n.signal.aborted;
    pn({
      phase: "idle",
      error: s ? void 0 : Fr.phase === "saving" ? "updates.saveFailed" : uv(r),
      note: s ? "updates.cancelled" : void 0
    });
  } finally {
    ti = null;
  }
}
function zC(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function FC({ controller: e }) {
  const { status: t, phase: n, error: o, note: r } = v.useSyncExternalStore(En.subscribe, En.snapshot), s = t?.studio, a = n !== "idle", { colorScheme: i, setColorScheme: c } = Kx(), [d, u] = v.useState(!1), [f, h] = v.useState("settings-agents");
  Ae();
  const m = v.useRef(null), g = v.useRef(null), y = v.useRef(null);
  function x(j = "settings-agents", k) {
    h(j), k && (m.current && (m.current.checked = k.follow), g.current && (g.current.value = k.language)), u(!0);
  }
  function w() {
    En.busy() || u(!1);
  }
  v.useLayoutEffect(() => {
    e.current = { open: x, close: w, isOpen: () => d };
  }), v.useLayoutEffect(() => {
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
  }, [d]), v.useEffect(() => () => {
    e.current = null;
  }, [e]);
  function C(j) {
    j.preventDefault(), j.nativeEvent.submitter?.value === "cancel" && w();
  }
  return /* @__PURE__ */ l.jsx(ft, { ref: y, id: "settings-dialog", "data-state": d ? "open" : "closed", opened: d, onClose: w, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, keepMountedMode: "display-none", children: /* @__PURE__ */ l.jsx("form", { id: "settings-form", onSubmit: C, children: /* @__PURE__ */ l.jsxs(pe, { gap: "md", children: [
    /* @__PURE__ */ l.jsxs(je, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: p("settings.preferences") }),
        /* @__PURE__ */ l.jsx(X, { component: "h2", fw: 700, children: p("settings.openButton") })
      ] }),
      /* @__PURE__ */ l.jsx(re, { id: "settings-close", type: "submit", value: "cancel", variant: "subtle", disabled: a, title: p("common.close"), "aria-label": p("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ l.jsxs(De, { value: f, onChange: (j) => {
      a || h(j);
    }, variant: "separated", keepMounted: !0, keepMountedMode: "display-none", children: [
      /* @__PURE__ */ l.jsxs(De.Item, { id: "settings-agents", className: "settings-section", value: "settings-agents", children: [
        /* @__PURE__ */ l.jsx(De.Control, { children: /* @__PURE__ */ l.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-robot", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(pe, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: p("settings.collaboration") }),
            /* @__PURE__ */ l.jsx(X, { id: "settings-agents-heading", fw: 600, children: p("settings.aiAgents") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(De.Panel, { children: /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(re, { id: "agents", type: "button", leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-plugs-connected", "aria-hidden": "true" }), children: p("agents.dialogTitle") }),
          /* @__PURE__ */ l.jsx(jn, { id: "setting-follow", ref: m, defaultChecked: !0, label: p("agents.followChanges") }),
          /* @__PURE__ */ l.jsx(X, { size: "sm", c: "dimmed", children: p("agents.followHint") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs(De.Item, { id: "settings-document", className: "settings-section", value: "settings-document", children: [
        /* @__PURE__ */ l.jsx(De.Control, { children: /* @__PURE__ */ l.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-file", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(pe, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: p("settings.project") }),
            /* @__PURE__ */ l.jsx(X, { id: "settings-document-heading", fw: 600, children: p("settings.projectActions") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(De.Panel, { children: /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(re, { id: "rename-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-pencil-simple", "aria-hidden": "true" }), children: p("projects.renameButton") }),
          /* @__PURE__ */ l.jsx(re, { id: "duplicate-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-copy", "aria-hidden": "true" }), children: p("projects.duplicateButton") }),
          /* @__PURE__ */ l.jsx(re, { id: "reload", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-arrows-clockwise", "aria-hidden": "true" }), children: p("projects.reloadButton") }),
          /* @__PURE__ */ l.jsx(re, { id: "delete-project", type: "button", color: "red", variant: "light", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-trash", "aria-hidden": "true" }), children: p("projects.deleteButton") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs(De.Item, { id: "settings-fonts", className: "settings-section", value: "settings-fonts", children: [
        /* @__PURE__ */ l.jsx(De.Control, { children: /* @__PURE__ */ l.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-text-aa", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(pe, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: p("settings.workspace") }),
            /* @__PURE__ */ l.jsx(X, { id: "settings-fonts-heading", fw: 600, children: p("toolbar.fontsButton") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(De.Panel, { children: /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(X, { className: "hint", size: "sm", c: "dimmed", children: p("fonts.settingsHint") }),
          /* @__PURE__ */ l.jsx(re, { id: "settings-fonts-open", type: "button", variant: "default", leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-arrow-square-out", "aria-hidden": "true" }), children: p("fonts.openTools") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs(De.Item, { id: "settings-application", className: "settings-section", value: "settings-application", children: [
        /* @__PURE__ */ l.jsx(De.Control, { children: /* @__PURE__ */ l.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-gear-six", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(pe, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: p("settings.application") }),
            /* @__PURE__ */ l.jsx(X, { id: "settings-application-heading", fw: 600, children: p("settings.updatesControl") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(De.Panel, { children: /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(So, { id: "setting-language", ref: g, label: /* @__PURE__ */ l.jsx("span", { "data-i18n": "settings.languageLabel", children: p("settings.languageLabel") }), defaultValue: "en", data: [
            { value: "en", label: p("settings.languageEnglish") },
            { value: "fr", label: p("settings.languageFrench") },
            { value: "de", label: p("settings.languageGerman") }
          ] }),
          /* @__PURE__ */ l.jsx(
            nn.Wrapper,
            {
              id: "setting-appearance-wrapper",
              label: p("settings.appearance"),
              labelElement: "div",
              labelProps: { id: "setting-appearance-label" },
              children: /* @__PURE__ */ l.jsx(
                Co,
                {
                  id: "setting-appearance",
                  name: "setting-appearance",
                  "aria-labelledby": "setting-appearance-label",
                  fullWidth: !0,
                  value: i === "auto" ? "system" : i,
                  onChange: (j) => {
                    j === "system" ? c("auto") : (j === "light" || j === "dark") && c(j);
                  },
                  data: [
                    { value: "system", label: p("settings.appearanceSystem") },
                    { value: "light", label: p("settings.appearanceLight") },
                    { value: "dark", label: p("settings.appearanceDark") }
                  ]
                }
              )
            }
          ),
          /* @__PURE__ */ l.jsxs(pe, { id: "setting-program", gap: 2, children: [
            /* @__PURE__ */ l.jsxs(X, { size: "sm", children: [
              /* @__PURE__ */ l.jsx("span", { "data-i18n": "settings.version", children: p("settings.version") }),
              " ",
              /* @__PURE__ */ l.jsx("code", { id: "setting-version" })
            ] }),
            /* @__PURE__ */ l.jsxs(X, { size: "sm", children: [
              /* @__PURE__ */ l.jsx("span", { "data-i18n": "settings.executable", children: p("settings.executable") }),
              " ",
              /* @__PURE__ */ l.jsx("code", { id: "setting-executable", style: { wordBreak: "break-all" } })
            ] })
          ] }),
          /* @__PURE__ */ l.jsx(re, { id: "shutdown", type: "button", color: "red", variant: "light", hidden: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-power", "aria-hidden": "true" }), children: p("app.stop") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs(De.Item, { id: "settings-updates", className: "settings-section", value: "settings-updates", children: [
        /* @__PURE__ */ l.jsx(De.Control, { children: /* @__PURE__ */ l.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx(X, { fw: 600, children: p("updates.title") })
        ] }) }),
        /* @__PURE__ */ l.jsx(De.Panel, { children: /* @__PURE__ */ l.jsxs(pe, { gap: "sm", "aria-busy": a, children: [
          /* @__PURE__ */ l.jsxs(je, { gap: "lg", children: [
            /* @__PURE__ */ l.jsxs(pe, { gap: 0, children: [
              /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: p("updates.installed") }),
              /* @__PURE__ */ l.jsx(X, { fw: 600, id: "update-installed", children: t?.current ?? "—" })
            ] }),
            /* @__PURE__ */ l.jsxs(pe, { gap: 0, children: [
              /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: p("updates.available") }),
              /* @__PURE__ */ l.jsx(X, { fw: 600, id: "update-available", children: t?.latest ?? p("updates.unknown") })
            ] }),
            /* @__PURE__ */ l.jsxs(pe, { gap: 0, children: [
              /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: p("updates.installation") }),
              /* @__PURE__ */ l.jsx(X, { fw: 600, id: "update-owner", children: s ? p(`updates.owner.${s.owner}`) : p("updates.owner.hosted") })
            ] })
          ] }),
          s?.owner === "managed" && /* @__PURE__ */ l.jsx(X, { size: "sm", children: p("updates.managed", { manager: s.manager ?? "" }) }),
          s?.owner === "repair" && /* @__PURE__ */ l.jsx(X, { size: "sm", children: p("updates.repair") }),
          !s && /* @__PURE__ */ l.jsx(X, { size: "sm", children: p("updates.unavailable") }),
          s?.canInstall && t?.newer && /* @__PURE__ */ l.jsx(X, { size: "sm", children: p("updates.explain") }),
          /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
            /* @__PURE__ */ l.jsx(
              re,
              {
                id: "update-check-now",
                type: "button",
                variant: "default",
                disabled: !s || a,
                onClick: () => {
                  DC();
                },
                children: p("updates.checkNow")
              }
            ),
            s?.canInstall && t?.newer && /* @__PURE__ */ l.jsx(
              re,
              {
                id: "update-restart",
                type: "button",
                disabled: a,
                onClick: () => {
                  OC();
                },
                children: p("updates.install")
              }
            ),
            n === "downloading" && /* @__PURE__ */ l.jsx(
              re,
              {
                type: "button",
                variant: "subtle",
                id: "update-cancel",
                onClick: En.cancel,
                children: p("common.cancel")
              }
            )
          ] }),
          /* @__PURE__ */ l.jsxs(je, { gap: "xs", "aria-live": "polite", hidden: !a && !o && !r, children: [
            a && /* @__PURE__ */ l.jsx(Rh, { size: "xs" }),
            /* @__PURE__ */ l.jsx(X, { id: "update-note", size: "sm", role: o ? "alert" : "status", c: o ? "red" : void 0, children: a ? p(`updates.phase.${n}`) : o ? p(o) : r ? p(r) : "" })
          ] }),
          /* @__PURE__ */ l.jsx(
            jn,
            {
              id: "setting-update-check",
              disabled: a,
              label: p("updates.dailyCheckSetting"),
              description: p("updates.schedule")
            }
          )
        ] }) })
      ] })
    ] })
  ] }) }) });
}
function _C() {
  const e = zC("settings-dialog-mount"), t = { current: null };
  return qe("settings", e, /* @__PURE__ */ l.jsx(FC, { controller: t })), {
    open: (n, o) => t.current?.open(n, o),
    close: () => t.current?.close(),
    isOpen: () => t.current?.isOpen() ?? !1
  };
}
const jr = ["margins", "bleed"], ki = [
  "width",
  "height",
  ...jr.flatMap((e) => hn.map((t) => `${e}.${t}`))
], zc = () => ({ texts: {} }), pv = (e, t) => JSON.stringify(e) === JSON.stringify(t);
function _r(e, t) {
  if (t === "width" || t === "height") return String(e[t]);
  const [n, o] = t.split(".");
  return Wb(e[n])[o];
}
function Br(e, t, n) {
  return e.texts[n]?.text ?? _r(t, n);
}
function hv(e, t) {
  if (e.bad) return !1;
  const n = e.text.trim();
  return n === t || n !== "" && t !== "" && Number(n) === Number(t);
}
function ep(e, t, n, o, r) {
  const s = _r(t, n), a = { text: o, base: e.texts[n]?.base ?? s, ...r ? { bad: r } : {} };
  hv(a, s) ? delete e.texts[n] : e.texts[n] = a;
}
function Fc(e, t, n, o) {
  const r = t.background ?? null;
  pv(o ? null : n, r) ? delete e.background : e.background = { color: n, transparent: o, base: e.background ? e.background.base : r };
}
function mv(e, t) {
  for (const n of ki) {
    const o = e.texts[n];
    o && hv(o, _r(t, n)) && delete e.texts[n];
  }
  e.background && Fc(e, t, e.background.color, e.background.transparent);
}
function lc(e) {
  return !e.background && e.badColor === void 0 && Object.keys(e.texts).length === 0;
}
function Ci(e) {
  return !!(e.texts.width || e.texts.height);
}
function BC(e, t, n) {
  const o = hn.map((r) => `${n}.${r}`);
  return {
    changed: o.some((r) => e.texts[r]),
    allEmpty: o.every((r) => !e.texts[r]?.bad && Br(e, t, r).trim() === "")
  };
}
function VC(e, t, n) {
  const o = e.texts[n];
  if (n !== "width" && n !== "height" && !o?.bad && Br(e, t, n).trim() === "") {
    const a = BC(e, t, n.split(".")[0]);
    return a.changed && !a.allEmpty ? "side" : null;
  }
  if (!o) return null;
  const r = o.text.trim(), s = Number(r);
  return n === "width" || n === "height" ? o.bad || r === "" || !Number.isFinite(s) || s <= 0 ? "dimension" : null : o.bad || !Number.isFinite(s) || s < 0 ? "inset" : null;
}
function HC(e, t) {
  const n = ki.filter((o) => {
    const r = e.texts[o];
    return r && r.base !== _r(t, o);
  });
  return e.background && !pv(e.background.base, t.background ?? null) && n.push("background"), n;
}
function $a(e, t, n) {
  const o = hn.filter((r) => !e.texts[`${n}.${r}`]?.bad).map((r) => Br(e, t, `${n}.${r}`).trim());
  return o.every((r) => r === o[0]);
}
function gv(e, t) {
  const n = (s) => {
    if (!hn.some((c) => e.texts[`${s}.${c}`])) return {};
    const a = Object.fromEntries(hn.map((c) => [c, Br(e, t, `${s}.${c}`)])), i = Kb(a);
    return { [s]: i && { ...t[s], ...i } };
  }, { width: o, height: r } = e.texts;
  return {
    op: "updateCanvas",
    ...o ? { width: Number(o.text) } : {},
    ...r ? { height: Number(r.text) } : {},
    ...Ci(e) ? { anchor: e.anchor ?? "top-left" } : {},
    ...e.background ? { background: e.background.transparent ? null : e.background.color } : {},
    ...n("margins"),
    ...n("bleed")
  };
}
function qC(e, t) {
  const n = gv(e, t);
  if (!("margins" in n) && !Ci(e)) return null;
  const o = "margins" in n ? n.margins : t.margins;
  if (!o) return null;
  const r = n.width ?? t.width, s = n.height ?? t.height, a = (o.left ?? 0) + (o.right ?? 0), i = (o.top ?? 0) + (o.bottom ?? 0);
  return a >= r ? { axis: "width", total: a, size: r } : i >= s ? { axis: "height", total: i, size: s } : null;
}
function UC(e, t) {
  return structuredClone({ ...e, ...t, texts: { ...e.texts, ...t?.texts } });
}
function WC(e, t) {
  const n = e ? structuredClone(e) : zc();
  return mv(n, t), n;
}
function tp(e) {
  const t = e && typeof e == "object" ? e.texts : null;
  return typeof t == "object" && t !== null;
}
const _s = "assemblash-restart-v1";
function KC(e) {
  const t = JSON.stringify(e);
  if (sessionStorage.setItem(_s, t), sessionStorage.getItem(_s) !== t) throw new Error("could not save the view");
}
function GC() {
  const e = `${_s}.probe`;
  try {
    sessionStorage.setItem(e, "1");
    const t = sessionStorage.getItem(e) === "1";
    return sessionStorage.removeItem(e), t;
  } catch {
    return !1;
  }
}
function vv() {
  try {
    sessionStorage.removeItem(_s);
  } catch {
  }
}
async function YC() {
  try {
    const e = sessionStorage.getItem(_s);
    if (!e) return null;
    const t = JSON.parse(e);
    if (!t.identity || !Array.isArray(t.tabs) || !Array.isArray(t.runs)) return null;
    const [n, o] = await Promise.all([rh(), di()]);
    if (!fv(t.identity, n, o)) return null;
    for (const s of t.tabs)
      if (!Array.isArray(s.selection) || !s.selection.every((a) => typeof a == "string") || typeof s.layerQuery != "string" || !["history", "properties", "activity", "layers"].includes(s.activeDock) || s.pageCanvases !== void 0 && !(Array.isArray(s.pageCanvases) && s.pageCanvases.every(Array.isArray)) || s.pan && (!Number.isFinite(s.pan.x) || !Number.isFinite(s.pan.y)) || s.zoom !== null && !Number.isFinite(s.zoom) || s.template && (!Array.isArray(s.template.batch) || !Array.isArray(s.template.values) || !s.template.values.every((a) => Array.isArray(a) && a.every((i) => typeof i == "string")))) return null;
    let r = !1;
    for (const s of t.tabs) {
      s.canvas && !tp(s.canvas) && (delete s.canvas, r = !0);
      const a = s.pageCanvases?.filter(([, i]) => tp(i));
      a && a.length !== s.pageCanvases.length && (s.pageCanvases = a, r = !0);
    }
    return { view: t, rolledBack: n.studio?.restart?.rolledBack ?? !1, canvasDropped: r };
  } catch {
    return null;
  }
}
function XC(e, t) {
  const n = new Set(t), o = e.filter((a) => !n.has(a)), r = e.findIndex((a) => n.has(a)), s = r < 0 ? o.length : e.slice(0, r).filter((a) => !n.has(a)).length;
  return [...o.slice(0, s), ...t, ...o.slice(s)];
}
const Vr = 64;
class JC {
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
    if (this.entries.length >= Vr) throw new RangeError(`at most ${Vr} tabs`);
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
function pu(e) {
  const t = { projects: [], active: null };
  if (!e || typeof e != "object" || Array.isArray(e)) return t;
  const n = e.projects;
  if (!Array.isArray(n)) return t;
  const o = [];
  for (const s of n)
    if (!(typeof s != "string" || s.length === 0 || o.includes(s)) && (o.push(s), o.length === Vr))
      break;
  const r = e.active;
  return {
    projects: o,
    active: typeof r == "string" && o.includes(r) ? r : o[0] ?? null
  };
}
function ZC(e, t) {
  const n = t.trim().toLocaleLowerCase();
  return e.filter((o) => !n || o.toLocaleLowerCase().includes(n));
}
function QC(e, t, n = Vr) {
  if (e.length === 0) return { kind: "empty" };
  const o = e.filter((r) => !t.includes(r));
  return t.length + o.length > n ? { kind: "tooMany", count: e.length, max: n } : { kind: "open", pages: [...e], toOpen: o, order: XC(t, e) };
}
const cc = {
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
function eE({ host: e, controller: t, boundary: n }) {
  const [o, r] = v.useState({
    projects: [],
    query: "",
    currentProject: null,
    unreadable: []
  }), [s, a] = v.useState(""), i = v.useRef(""), [c, d] = v.useState(p("projects.searchPlaceholder")), [u, f] = v.useState(!1), [h, m] = v.useState(-1), [g, y] = v.useState(t.pageSets), x = Ae(), w = v.useRef(null), C = v.useRef(!1), j = v.useRef(void 0), k = v.useRef(o);
  k.current = o, v.useEffect(() => (t.setProjects = (E) => {
    if (k.current = E, r(E), m(-1), !E.query) {
      const I = E.currentProject ? E.projects.find((P) => P.id === E.currentProject) : void 0;
      d(I?.name ?? I?.id ?? (E.projects.length ? p("projects.searchPlaceholder") : p("projects.none")));
    }
  }, t.setCurrentProject = (E) => {
    const I = k.current, P = { ...I, currentProject: E };
    k.current = P, r(P);
    const F = E ? I.projects.find((H) => H.id === E) : void 0;
    d(F?.name ?? F?.id ?? (I.projects.length ? p("projects.searchPlaceholder") : p("projects.none")));
  }, t.setPageSets = (E) => y(E), y(t.pageSets), t.focus = () => w.current?.focus(), t.setOpen = (E) => {
    f((I) => {
      const P = E ?? !I;
      return P && !I && (C.current = !0), P;
    }), E === !1 && m(-1);
  }, () => {
    window.clearTimeout(j.current), t.setProjects = () => {
    }, t.setCurrentProject = () => {
    }, t.setPageSets = () => {
    }, t.focus = () => {
    }, t.setOpen = () => {
    };
  }), [t]), v.useEffect(() => {
    e.openChanged?.(u), u && C.current && w.current?.focus(), C.current = !1;
  }, [u]), v.useEffect(() => {
    if (s) return;
    const E = o.currentProject ? o.projects.find((I) => I.id === o.currentProject) : void 0;
    d(E?.name ?? E?.id ?? (o.projects.length ? p("projects.searchPlaceholder") : p("projects.none")));
  }, [x]), v.useEffect(() => {
    const E = (I) => {
      (!(I.target instanceof Node) || !n.contains(I.target)) && (f(!1), m(-1));
    };
    return document.addEventListener("pointerdown", E), () => document.removeEventListener("pointerdown", E);
  }, [n]);
  function N(E) {
    f(E), E || m(-1);
  }
  function L(E) {
    const I = { ...k.current, currentProject: E.id };
    k.current = I, r(I), d(E.name ?? E.id), i.current = "", a(""), w.current && (w.current.value = ""), w.current?.blur(), N(!1), e.openProject(E.id);
  }
  function O(E) {
    i.current = E, a(E), window.clearTimeout(j.current), j.current = window.setTimeout(() => e.search(E.trim()), 150);
  }
  function T(E) {
    i.current = "", a(""), w.current && (w.current.value = ""), w.current?.blur(), N(!1), e.openPageSet(E);
  }
  const D = ZC(g, s), M = o.projects.length + D.length, B = (E) => E < o.projects.length ? `project-option-${E}` : `page-set-option-${E - o.projects.length}`;
  function z(E) {
    if (u || N(!0), M === 0) return;
    const I = E > 0 ? 0 : M - 1, P = h < 0 ? I : Math.max(0, Math.min(M - 1, h + E));
    m(P), window.requestAnimationFrame(() => {
      document.getElementById(B(P))?.scrollIntoView({ block: "nearest" });
    });
  }
  const _ = s.trim().toLocaleLowerCase(), $ = o.unreadable.filter((E) => !_ || E.id.toLocaleLowerCase().includes(_)), V = o.projects.length === 0 && D.length === 0 && $.length === 0 ? o.query ? p("projects.noMatching") : p("projects.none") : "", R = u && h >= 0 && h < M ? B(h) : void 0;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("i", { className: "ph ph-magnifying-glass", "aria-hidden": "true" }),
    /* @__PURE__ */ l.jsx(
      Qe,
      {
        id: "project-search",
        "data-current-project": o.currentProject ?? "",
        ref: w,
        type: "search",
        autoComplete: "off",
        defaultValue: "",
        placeholder: c,
        "aria-label": p("projects.searchPlaceholder"),
        "aria-controls": "project-options",
        "aria-expanded": u,
        "aria-autocomplete": "list",
        "aria-activedescendant": R,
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
          const I = w.current?.value ?? i.current;
          I !== i.current && (i.current = I, a(I));
          const P = h >= o.projects.length ? D[h - o.projects.length] : void 0;
          if (P) {
            E.preventDefault(), T(P);
            return;
          }
          const F = o.projects[h], H = I.trim().toLocaleLowerCase(), q = o.projects.find(
            (J) => J.id.toLocaleLowerCase() === H || (J.name ?? J.id).toLocaleLowerCase() === H
          ) ?? F;
          q && (E.preventDefault(), L(q));
        }
      }
    ),
    /* @__PURE__ */ l.jsx(
      re,
      {
        id: "project-picker-toggle",
        className: "project-picker-toggle",
        type: "button",
        variant: "subtle",
        "aria-label": p("projects.showButton"),
        "aria-controls": "project-options",
        "aria-expanded": u,
        onClick: () => {
          const E = !u;
          E && (C.current = !0), N(E);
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
        "aria-label": p("projects.optionsLabel"),
        hidden: !u,
        children: [
          u && o.projects.map((E, I) => /* @__PURE__ */ l.jsxs(
            re,
            {
              id: `project-option-${I}`,
              className: `project-option${I === h ? " active" : ""}`,
              styles: cc,
              type: "button",
              variant: "subtle",
              title: E.name ?? E.id,
              "data-project-id": E.id,
              role: "option",
              "aria-selected": E.id === o.currentProject,
              onClick: () => L(E),
              children: [
                /* @__PURE__ */ l.jsx("strong", { children: E.name ?? E.id }),
                /* @__PURE__ */ l.jsx(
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
          u && $.map((E) => /* @__PURE__ */ l.jsxs(
            re,
            {
              className: "project-option project-option-unreadable",
              styles: cc,
              type: "button",
              variant: "subtle",
              disabled: !0,
              title: E.reason,
              "data-unreadable-project": E.id,
              role: "option",
              "aria-disabled": "true",
              "aria-selected": !1,
              children: [
                /* @__PURE__ */ l.jsx("strong", { children: E.id }),
                /* @__PURE__ */ l.jsx("span", { className: "project-option-count", children: p("projects.unreadable") })
              ]
            },
            `unreadable:${E.id}`
          )),
          u && D.length > 0 ? /* @__PURE__ */ l.jsx("p", { className: "project-options-heading", role: "presentation", children: p("pageSets.heading") }) : null,
          u && D.map((E, I) => /* @__PURE__ */ l.jsxs(
            re,
            {
              id: `page-set-option-${I}`,
              className: `project-option page-set-option${o.projects.length + I === h ? " active" : ""}`,
              styles: cc,
              type: "button",
              variant: "subtle",
              title: p("pageSets.openLabel", { set: E }),
              "data-page-set": E,
              role: "option",
              "aria-selected": !1,
              onClick: () => T(E),
              children: [
                /* @__PURE__ */ l.jsxs("strong", { children: [
                  /* @__PURE__ */ l.jsx("i", { className: "ph ph-files", "aria-hidden": "true" }),
                  " ",
                  E
                ] }),
                /* @__PURE__ */ l.jsx("span", { className: "project-option-count", children: p("pageSets.option") })
              ]
            },
            `set:${E}`
          )),
          u && V ? /* @__PURE__ */ l.jsx("p", { className: "project-options-empty", children: V }) : null
        ]
      }
    )
  ] });
}
function tE(e, t) {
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
    /* @__PURE__ */ l.jsx(
      eE,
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
function nE(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function np(e) {
  return e.kind ?? "text";
}
const oE = 384;
function rE({ host: e, projectController: t }) {
  const [n, o] = v.useState([]), [r, s] = v.useState(() => /* @__PURE__ */ new Map()), [a, i] = v.useState([]), [c, d] = v.useState(""), [u, f] = v.useState([]), [h, m] = v.useState(!1), [g, y] = v.useState(!1);
  Ae();
  const [x, w] = v.useState(null), C = v.useRef([]), j = v.useRef(h);
  j.current = h;
  const k = v.useRef(null), N = v.useRef(null);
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
  function T(R, E) {
    s((I) => new Map(I).set(R, E));
  }
  async function D(R, E) {
    L(), f([]);
    const I = E.previews;
    if (I && I.length === E.variants.length) {
      f(E.variants.map((F, H) => ({ variant: F, url: I[H] ?? "" })));
      return;
    }
    const P = await Promise.all(E.variants.map(async (F) => {
      const H = URL.createObjectURL(await fi(ui(R, F.name), F));
      return C.current.push(H), { variant: F, url: H };
    }));
    f(P);
  }
  async function M(R) {
    await e.guard(p("templates.downloadButton"), async (E) => {
      const I = URL.createObjectURL(await fi(ui(E, R.name), R)), P = document.createElement("a");
      P.href = I, P.download = `${R.name}.png`, P.click(), setTimeout(() => URL.revokeObjectURL(I), 1e3);
    });
  }
  async function B(R, E) {
    await e.guard(R, async (I) => {
      const P = await Yb(I, E, 1, oE);
      await D(I, P), e.say(Ke("templates.renderedCount", P.variants.length, {
        what: R,
        version: ge(P.templateVersion)
      }));
    });
  }
  async function z(R = null) {
    const E = e.project();
    if (s(/* @__PURE__ */ new Map()), i([]), d(""), L(), f([]), !E) {
      o([]), j.current = !1, m(!1);
      return;
    }
    const I = await Gb(E), P = I.isTemplate ? I.slots : [];
    o(P), j.current = P.length > 0, m(P.length > 0);
    const F = /* @__PURE__ */ new Map();
    for (const H of P)
      np(H) === "color" && F.set(H.name, "#000000");
    if (R) {
      for (const [H, A] of R.values)
        P.some((q) => q.name === H) && F.set(H, A);
      i([...R.batch]), d(R.variantName);
    }
    s(F);
  }
  v.useLayoutEffect(() => {
    t.current = {
      projectChanged: z,
      draft: () => ({ values: new Map(r), batch: [...a], variantName: c }),
      setOpen: y,
      isVisible: () => j.current
    };
  }), v.useEffect(() => () => {
    t.current = null, L();
  }, [t]);
  async function _(R) {
    const E = R.currentTarget.files?.[0];
    R.currentTarget.value = "", E && await e.guard(p("templates.loadValues"), async (I) => {
      if (E.name.toLowerCase().endsWith(".csv")) {
        const H = await Xb(I, await E.text());
        i(H), e.say(Ke("templates.loadedVariants", H.length, { file: E.name }));
        return;
      }
      const P = JSON.parse(await E.text());
      if (!Array.isArray(P)) throw new Error(p("templates.expectedArray"));
      const F = [];
      for (const H of P) {
        const A = H;
        if (typeof A.name != "string") throw new Error(p("templates.missingName"));
        const q = {};
        for (const [J, te] of Object.entries(A.values ?? {})) q[J] = String(te);
        F.push({ name: A.name, values: q });
      }
      i(F), e.say(Ke("templates.loadedVariants", F.length, { file: E.name }));
    });
  }
  async function $(R) {
    const E = R.currentTarget.files?.[0];
    R.currentTarget.value = "";
    const I = x;
    w(null), !(!E || !I) && await e.guard(p("templates.importImage"), async (P) => {
      const F = await vd(P, null, E);
      T(I, F.asset.id), await e.refresh(), s((H) => new Map(H)), e.say(p("templates.importedImage", { file: E.name, slot: I }));
    });
  }
  const V = e.document()?.assets ?? [];
  return /* @__PURE__ */ l.jsxs(pe, { component: "section", id: "templates", className: g ? "templates open" : "templates", hidden: !h, gap: "md", "aria-label": p("templates.drawerLabel"), children: [
    /* @__PURE__ */ l.jsxs(je, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: p("templates.workspace") }),
        /* @__PURE__ */ l.jsx(X, { component: "h2", fw: 700, children: p("templates.buildVariants") })
      ] }),
      /* @__PURE__ */ l.jsx(re, { id: "templates-close", type: "button", variant: "subtle", title: p("templates.close"), "aria-label": p("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 18rem), 1fr))", gap: "var(--mantine-spacing-md)" }, children: [
      /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
        /* @__PURE__ */ l.jsx(X, { component: "h3", fw: 600, children: p("templates.fillSlots") }),
        /* @__PURE__ */ l.jsx(pe, { id: "slot-form", gap: "sm", children: n.map((R) => {
          const E = np(R), I = r.get(R.name) ?? (E === "color" ? "#000000" : "");
          return /* @__PURE__ */ l.jsxs(pe, { gap: 4, "data-slot": R.name, children: [
            E === "image" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
              /* @__PURE__ */ l.jsx(Tr, { label: `${R.name}${R.required ? " *" : ""}`, title: R.description ?? void 0, "data-slot": R.name, value: r.get(R.name) ?? "", onChange: (P) => T(R.name, P ?? ""), data: [{ value: "", label: p(V.length ? "templates.leaveAsIs" : "templates.noImages") }, ...V.map((P) => ({ value: P.id, label: P.path }))] }),
              /* @__PURE__ */ l.jsx(re, { type: "button", size: "xs", variant: "default", onClick: () => {
                w(R.name), k.current?.click();
              }, children: p("templates.importButton") })
            ] }) : E === "color" ? /* @__PURE__ */ l.jsx(Qe, { type: "color", label: `${R.name}${R.required ? " *" : ""}`, title: R.description ?? void 0, "data-slot": R.name, value: I, onChange: (P) => T(R.name, P.currentTarget.value) }) : /* @__PURE__ */ l.jsx(Qe, { label: `${R.name}${R.required ? " *" : ""}`, title: R.description ?? void 0, "data-slot": R.name, value: I, onChange: (P) => T(R.name, P.currentTarget.value) }),
            R.description && /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: R.description })
          ] }, R.name);
        }) }),
        /* @__PURE__ */ l.jsx("input", { ref: k, id: "slot-image-file", type: "file", accept: "image/*,.svg", hidden: !0, onChange: (R) => {
          $(R);
        } }),
        /* @__PURE__ */ l.jsxs(je, { align: "end", wrap: "wrap", children: [
          /* @__PURE__ */ l.jsx(re, { id: "preview-variant", type: "button", onClick: () => {
            B(p("templates.preview"), [{ name: "preview", values: O() }]);
          }, children: p("templates.preview") }),
          /* @__PURE__ */ l.jsx(Qe, { id: "variant-name", label: p("templates.variantName"), value: c, onChange: (R) => d(R.currentTarget.value) }),
          /* @__PURE__ */ l.jsx(re, { id: "add-variant", type: "button", variant: "default", onClick: () => {
            const R = c.trim();
            if (!R) {
              e.say(p("templates.variantNameRequired"), "error");
              return;
            }
            i((E) => [...E, { name: R, values: O() }]), d(""), e.say(p("templates.addedToBatch", { name: R }));
          }, children: p("templates.addToBatch") })
        ] })
      ] }),
      /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
        /* @__PURE__ */ l.jsx(X, { component: "h3", fw: 600, children: p("templates.batch") }),
        /* @__PURE__ */ l.jsx(pe, { component: "ol", id: "variant-rows", gap: "xs", m: 0, p: 0, children: a.map((R, E) => /* @__PURE__ */ l.jsx(en, { component: "li", withBorder: !0, p: "xs", children: /* @__PURE__ */ l.jsxs(je, { justify: "space-between", align: "flex-start", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsxs(pe, { gap: 2, style: { minWidth: 0 }, children: [
            /* @__PURE__ */ l.jsx(X, { fw: 600, children: R.name }),
            /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: Object.entries(R.values).map(([I, P]) => `${I}=${P}`).join("  ") })
          ] }),
          /* @__PURE__ */ l.jsx(re, { type: "button", size: "xs", variant: "subtle", onClick: () => i((I) => I.filter((P, F) => F !== E)), children: p("templates.removeButton") })
        ] }) }, `${E}-${R.name}`)) }),
        /* @__PURE__ */ l.jsx("input", { ref: N, id: "values-file", type: "file", accept: "application/json,.json,text/csv,.csv", hidden: !0, onChange: (R) => {
          _(R);
        } }),
        /* @__PURE__ */ l.jsxs(je, { wrap: "wrap", children: [
          /* @__PURE__ */ l.jsx(re, { id: "load-values", type: "button", variant: "default", onClick: () => N.current?.click(), children: p("templates.loadJson") }),
          /* @__PURE__ */ l.jsx(re, { id: "render-batch", type: "button", disabled: !a.length, onClick: () => {
            B(p("templates.renderBatch"), a);
          }, children: a.length ? Ke("templates.renderVariants", a.length) : p("templates.renderBatch") }),
          /* @__PURE__ */ l.jsx(re, { id: "clear-batch", type: "button", variant: "default", disabled: !a.length, onClick: () => i([]), children: p("templates.clear") })
        ] })
      ] }),
      /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
        /* @__PURE__ */ l.jsx(X, { component: "h3", fw: 600, children: p("templates.renderedVariants") }),
        /* @__PURE__ */ l.jsx("div", { id: "gallery", style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(12rem, 1fr))", gap: "var(--mantine-spacing-sm)" }, children: u.map(({ variant: R, url: E }) => /* @__PURE__ */ l.jsxs(en, { component: "figure", withBorder: !0, p: "sm", m: 0, children: [
          /* @__PURE__ */ l.jsx("img", { src: E, alt: p("templates.variantAlt", { name: R.name }), decoding: "async", style: { display: "block", width: "100%", height: "auto" } }),
          /* @__PURE__ */ l.jsxs(pe, { component: "figcaption", gap: 4, mt: "sm", children: [
            /* @__PURE__ */ l.jsx(X, { component: "strong", children: R.name }),
            /* @__PURE__ */ l.jsx(X, { size: "xs", children: p("templates.bytesSize", { width: ge(R.width), height: ge(R.height), bytes: ge(R.bytes) }) }),
            /* @__PURE__ */ l.jsx(X, { component: "code", size: "xs", title: R.hash, children: R.hash.replace(/^sha256:/, "").slice(0, 12) }),
            /* @__PURE__ */ l.jsx(re, { type: "button", variant: "default", size: "xs", onClick: () => {
              M(R);
            }, children: p("templates.downloadButton") })
          ] })
        ] }, `${R.name}-${R.hash}`)) })
      ] })
    ] })
  ] });
}
function sE(e) {
  const t = nE("templates-mantine-mount"), n = { current: null };
  return qe("templates", t, /* @__PURE__ */ l.jsx(rE, { host: e, projectController: n })), {
    projectChanged: async (o) => {
      await n.current?.projectChanged(o);
    },
    draft: () => n.current?.draft() ?? { values: /* @__PURE__ */ new Map(), batch: [], variantName: "" },
    setOpen: (o) => n.current?.setOpen(o),
    isVisible: () => n.current?.isVisible() ?? !1
  };
}
function op(e, t) {
  return !!(e?.group && t?.group && e.group.set === t.group.set);
}
const dc = "application/x-assemblash-tab";
function aE({ images: e, id: t, revision: n }) {
  const o = v.useRef(null);
  return v.useEffect(() => {
    if (n !== null && o.current)
      return e.watch(o.current, t, `${Jb(t)}?view=tab`);
  }, [e, t, n]), /* @__PURE__ */ l.jsx("span", { className: "project-tab-thumb", "aria-hidden": "true", children: /* @__PURE__ */ l.jsx("img", { ref: o, alt: "", "data-tab-thumbnail": t, draggable: !1 }) });
}
function iE({ host: e, bind: t }) {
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
    const y = n[(g + n.length) % n.length];
    y && i.current?.querySelector(`[data-tab-id="${CSS.escape(y.id)}"]`)?.focus();
  }, f = (g, y, x) => {
    const w = g.key === "ArrowLeft" ? -1 : g.key === "ArrowRight" ? 1 : 0;
    if ((w !== 0 || ["Home", "End", "Delete"].includes(g.key)) && g.stopPropagation(), w !== 0 && g.altKey && g.shiftKey) {
      g.preventDefault(), a.current = x.id, e.move(x.id, y + w);
      return;
    }
    w !== 0 ? (g.preventDefault(), u(y + w)) : g.key === "Home" || g.key === "End" ? (g.preventDefault(), u(g.key === "Home" ? 0 : n.length - 1)) : g.key === "Delete" && (g.preventDefault(), e.close(x.id));
  }, h = (g, y) => {
    g.button === 1 && (g.preventDefault(), e.close(y));
  }, m = (g, y) => {
    const x = g.currentTarget.getBoundingClientRect();
    return g.clientX > x.left + x.width / 2 ? y + 1 : y;
  };
  return /* @__PURE__ */ l.jsx(
    "div",
    {
      ref: i,
      className: "project-tabs",
      role: "tablist",
      "aria-label": p("tabs.label"),
      title: p("tabs.reorderHint"),
      onDragLeave: (g) => {
        g.currentTarget.contains(g.relatedTarget) || s(null);
      },
      children: n.map((g, y) => {
        const x = g.group, w = !!x && !op(n[y - 1], g), C = !!x && !op(g, n[y + 1]), j = x ? p("tabs.page", { page: x.page, count: x.count, set: x.set }) : "", k = [g.name, j, g.changed ? p("tabs.changed") : ""].filter(Boolean).join(" — ");
        return /* @__PURE__ */ l.jsxs(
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
              N.dataTransfer.setData(dc, g.id), N.dataTransfer.effectAllowed = "move";
            },
            onDragOver: (N) => {
              N.dataTransfer.types.includes(dc) && (N.preventDefault(), N.dataTransfer.dropEffect = "move", s(m(N, y)));
            },
            onDrop: (N) => {
              const L = N.dataTransfer.getData(dc);
              if (s(null), !L) return;
              N.preventDefault();
              const O = n.findIndex((D) => D.id === L);
              let T = m(N, y);
              O >= 0 && O < T && (T -= 1), e.move(L, T);
            },
            onDragEnd: () => s(null),
            children: [
              w && x ? /* @__PURE__ */ l.jsxs("span", { className: "project-tab-group-label", "data-group-label": x.set, title: p("tabs.groupLabel", { set: x.set }), children: [
                /* @__PURE__ */ l.jsx("i", { className: "ph ph-files", "aria-hidden": "true" }),
                x.set
              ] }) : null,
              /* @__PURE__ */ l.jsxs(
                Pn,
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
                  onKeyDown: (N) => f(N, y, g),
                  children: [
                    x && /* @__PURE__ */ l.jsx("span", { className: "project-tab-page", "data-tab-page": x.page, "aria-hidden": "true", children: x.page }),
                    /* @__PURE__ */ l.jsx(aE, { id: g.id, revision: g.revision, images: e.images }),
                    /* @__PURE__ */ l.jsx("span", { className: "project-tab-name", children: g.name }),
                    j ? /* @__PURE__ */ l.jsx("span", { className: "sr-only", children: `, ${j}` }) : null,
                    g.changed ? /* @__PURE__ */ l.jsx("span", { className: "project-tab-marker", "data-tab-marker": g.id, role: "img", "aria-label": p("tabs.changed") }) : null
                  ]
                }
              ),
              /* @__PURE__ */ l.jsx(
                Ji,
                {
                  size: "sm",
                  className: "project-tab-close",
                  "data-tab-close": g.id,
                  tabIndex: -1,
                  "aria-label": p("tabs.close", { name: g.name }),
                  title: p("tabs.close", { name: g.name }),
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
function lE(e, t) {
  let n = [], o = null;
  const r = (s) => {
    o = s, s(n);
  };
  return qe("project-tabs", t, /* @__PURE__ */ l.jsx(iE, { host: e, bind: r })), {
    setTabs(s) {
      n = s, o?.(s);
    }
  };
}
const cE = 3;
class dE {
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
    if (!r.moved && Math.hypot(t - this.start.x, n - this.start.y) <= cE) return;
    const s = this.stage.page(r.axis);
    if (!s) return this.cancel();
    r.moved = !0, r.pointer = { x: t, y: n }, r.position = this.stage.overRuler(r.axis, t, n) ? null : Zb(r.axis === "vertical" ? t : n, s.from, s.scale, s.size), o && (this.saidRemoval = r.position === null, this.stage.draw(r));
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
let yv = null;
const _c = /* @__PURE__ */ new Set();
function rp(e) {
  yv = e;
  for (const t of _c) t();
}
function uE(e) {
  return _c.add(e), () => {
    _c.delete(e);
  };
}
function bv(e) {
  switch (e.fault) {
    case "duplicate":
      return p("guides.duplicate");
    case "outside":
      return p("guides.outside", { size: ge(e.size) });
    case "tooMany":
      return p("guides.tooMany", { limit: ge(Qb) });
    case "gone":
      return p("guides.gone");
    case "unreadable":
      return p("guides.unreadable");
  }
}
const uc = (e) => p(e === "vertical" ? "guides.vertical" : "guides.horizontal");
function fE({ guide: e, outside: t, name: n, edit: o, refused: r, after: s }) {
  const a = Cx(e.position), [i, c] = v.useState(a), [d, u] = v.useState(null), f = v.useRef(!1), h = (g, y) => {
    if (f.current) return;
    if (g === a) return u(null);
    const x = Ih(g);
    if (x === e.position)
      return c(a), u(null);
    const w = x === null ? p("guides.notANumber") : o({ kind: "move", guide: e, position: x });
    if (w || x === null) {
      if (y) return u(w);
      c(a), u(null), w && r(w);
      return;
    }
    f.current = !0, y && s({ ...e, position: x });
  }, m = p("guides.position", { axis: uc(e.axis) });
  return /* @__PURE__ */ l.jsxs(je, { gap: "xs", wrap: "nowrap", align: "flex-start", className: "guide-row", "data-guide": n, "data-axis": e.axis, children: [
    /* @__PURE__ */ l.jsx(X, { component: "span", size: "xs", className: "guide-axis", children: uc(e.axis) }),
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
        description: t ? p("guides.outsidePage") : void 0,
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
      yn,
      {
        type: "button",
        size: 30,
        variant: "subtle",
        color: "gray",
        className: "guide-remove",
        title: p("guides.remove"),
        "aria-label": p("guides.removeOne", { axis: uc(e.axis), position: ge(e.position) }),
        onClick: () => {
          f.current = !0;
          const g = o({ kind: "remove", guide: e });
          g ? (f.current = !1, u(g)) : s(null);
        },
        children: /* @__PURE__ */ l.jsx("i", { className: "ph ph-trash", "aria-hidden": "true" })
      }
    )
  ] });
}
function pE({ edit: e }) {
  const [t, n] = v.useState("vertical"), [o, r] = v.useState(""), [s, a] = v.useState(null);
  return /* @__PURE__ */ l.jsxs("form", { className: "guide-add", onSubmit: (i) => {
    i.preventDefault();
    const c = Ih(o), d = c === null ? p("guides.notANumber") : e({ kind: "add", axis: t, position: c });
    a(d), d || r("");
  }, children: [
    /* @__PURE__ */ l.jsx(
      Co,
      {
        id: "guide-axis",
        size: "xs",
        fullWidth: !0,
        value: t,
        "aria-label": p("guides.direction"),
        onChange: (i) => {
          n(i === "horizontal" ? "horizontal" : "vertical"), a(null);
        },
        data: [{ value: "vertical", label: p("guides.vertical") }, { value: "horizontal", label: p("guides.horizontal") }]
      }
    ),
    /* @__PURE__ */ l.jsx(
      Qe,
      {
        id: "guide-new-position",
        size: "xs",
        inputMode: "decimal",
        autoComplete: "off",
        "aria-label": p("guides.newPosition"),
        placeholder: p(t === "vertical" ? "guides.fromLeft" : "guides.fromTop"),
        "data-untouched": o === "" ? "" : void 0,
        value: o,
        error: s,
        onChange: (i) => {
          r(i.currentTarget.value), a(null);
        }
      }
    ),
    /* @__PURE__ */ l.jsx(re, { id: "guide-add", type: "submit", size: "xs", variant: "default", fullWidth: !0, children: p("guides.add") })
  ] });
}
function hE({ edit: e, refused: t }) {
  Ae();
  const n = v.useSyncExternalStore(uE, () => yv), { rulers: o } = v.useSyncExternalStore(sh, or), r = v.useRef(null), s = v.useRef(null);
  if (v.useEffect(() => {
    const f = s.current;
    if (!f || !r.current) return;
    s.current = null;
    const h = [...r.current.querySelectorAll(".guide-row")];
    (("row" in f ? h.find((y) => y.dataset.guide === f.row) : h[Math.min(f.index, h.length - 1)])?.querySelector("row" in f ? "input" : ".guide-remove") ?? r.current.querySelector("#guide-new-position"))?.focus();
  }), !n) return null;
  const { canvas: a } = n, i = yd(a), c = /* @__PURE__ */ new Map(), d = [...i].sort((f, h) => f.axis === h.axis ? f.position - h.position : f.axis === "vertical" ? -1 : 1).map((f) => {
    const h = `${f.axis}:${f.position}`, m = c.get(h) ?? 0;
    return c.set(h, m + 1), { guide: f, name: `${h}:${m}` };
  }), u = ew(a);
  return /* @__PURE__ */ l.jsxs(pe, { ref: r, gap: "xs", id: "guides-panel", children: [
    /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: p("guides.hint") }),
    !o && /* @__PURE__ */ l.jsx(
      re,
      {
        id: "guides-show-rulers",
        type: "button",
        size: "xs",
        variant: "subtle",
        leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-ruler", "aria-hidden": "true" }),
        onClick: () => Wi("rulers"),
        children: p("view.rulers")
      }
    ),
    u ? /* @__PURE__ */ l.jsx(X, { size: "xs", role: "status", children: p("guides.unreadable") }) : /* @__PURE__ */ l.jsx(pE, { edit: e }, xo()),
    d.length > 0 && /* @__PURE__ */ l.jsx("div", { role: "group", "aria-label": p("guides.section"), className: "guide-list", children: d.map(({ guide: f, name: h }, m) => /* @__PURE__ */ l.jsx(
      fE,
      {
        name: h,
        guide: f,
        outside: !bd(a, f),
        edit: e,
        refused: t,
        after: (g) => {
          s.current = g ? { row: `${g.axis}:${g.position}:0` } : { index: m };
        }
      },
      `${xo()}:${h}`
    )) }),
    (d.length > 0 || u) && /* @__PURE__ */ l.jsx(
      re,
      {
        id: "guides-clear",
        type: "button",
        size: "xs",
        variant: "subtle",
        onClick: () => {
          e({ kind: "clear", guides: i }), s.current = { index: 0 };
        },
        children: p("guides.clear")
      }
    )
  ] }, n.page);
}
function mE(e, t, n) {
  return qe("guide-panel", e, /* @__PURE__ */ l.jsx(hE, { edit: t, refused: n }));
}
const sp = 6, gE = 3, Tn = 1e-6, Ns = { guide: 0, margin: 1, page: 2, layer: 3 };
function wv(e, t, n, o, r) {
  for (const s of e) {
    if (s.visible === !1 || t.has(s.id)) continue;
    const { transform: a } = s, i = a.rotation ?? 0;
    r.push(uu({ x: a.x + n, y: a.y + o, width: a.width, height: a.height, rotation: i })), s.type === "group" && i === 0 && !a.flipHorizontal && !a.flipVertical && wv(s.children ?? [], t, n + a.x, o + a.y, r);
  }
  return r;
}
function ap(e) {
  const t = [];
  for (const n of e.filter(({ at: o }) => Number.isFinite(o)).sort((o, r) => o.at - r.at || o.rank - r.rank)) {
    const o = t[t.length - 1];
    !o || n.at - o.at > Tn ? t.push(n) : n.rank < o.rank && (t[t.length - 1] = n);
  }
  return t;
}
function ip(e, t) {
  const n = t.map(({ start: a }) => a), o = t.map(({ start: a, size: i }) => a + i), r = (a) => ({ at: a, rank: Ns.layer }), s = (a) => a.filter(Number.isFinite).sort((i, c) => i - c);
  return {
    edges: ap([...e, ...n.map(r), ...o.map(r)]),
    centres: ap([...e, ...t.map(({ start: a, size: i }) => r(a + i / 2))]),
    starts: s(n),
    ends: s(o)
  };
}
function xv({ canvas: e, layers: t, moving: n, guides: o, margins: r, view: s }) {
  const { width: a, height: i } = e, c = (w) => [0, w / 2, w].map((C) => ({ at: C, rank: Ns.page })), d = c(a), u = c(i);
  if (o)
    for (const w of yd(e))
      bd(e, w) && (w.axis === "vertical" ? d : u).push({ at: w.position, rank: Ns.guide });
  const f = r ? tw(e) : null;
  if (f) {
    for (const w of [f.left, a - f.right]) d.push({ at: w, rank: Ns.margin });
    for (const w of [f.top, i - f.bottom]) u.push({ at: w, rank: Ns.margin });
  }
  const h = Math.max(0, s?.x ?? 0), m = Math.min(a, s ? s.x + s.width : a), g = Math.max(0, s?.y ?? 0), y = Math.min(i, s ? s.y + s.height : i), x = wv(t, n, 0, 0, []).filter((w) => !s || w.x < m && w.x + w.width > h && w.y < y && w.y + w.height > g);
  return {
    x: ip(d, x.map((w) => ({ start: w.x, size: w.width }))),
    y: ip(u, x.map((w) => ({ start: w.y, size: w.height })))
  };
}
function Ei(e, t, n) {
  let o = 0, r = e.length;
  for (; o < r; ) {
    const s = o + r >> 1;
    n(e[s]) < t ? o = s + 1 : r = s;
  }
  return o;
}
const lp = (e) => e;
function jv(e, t) {
  let n = null;
  for (const [o, { value: r, lines: s }] of e.entries()) {
    const a = Ei(s, r, (i) => i.at);
    for (const i of [s[a - 1], s[a]]) {
      if (!i) continue;
      const c = Math.abs(i.at - r);
      c > t || (!n || c < n.distance - Tn || c <= n.distance + Tn && i.rank < n.rank) && (n = { edge: o, at: i.at, distance: c, rank: i.rank });
    }
  }
  return n;
}
function Bc(e, t) {
  const n = e[Ei(e, t - Tn, (o) => o.at)];
  return n && n.at <= t + Tn ? n.at : void 0;
}
function vE(e, { axis: t, at: n }) {
  const { edges: o, centres: r } = t === "vertical" ? e.x : e.y;
  return Bc(o, n) !== void 0 || Bc(r, n) !== void 0;
}
function cp(e, t, n, o, r) {
  const s = [0, t / 2, t], a = [o.edges, o.centres, o.edges], i = jv(s.map((f, h) => ({ value: e + f + n, lines: a[h] })), r);
  if (i) {
    const f = i.at - (e + s[i.edge]), h = s.flatMap((m, g) => Bc(a[g], e + m + f) ?? []);
    return { delta: f, at: [...new Set(h)] };
  }
  const c = e + n, d = o.ends[Ei(o.ends, c + r + Tn, lp) - 1], u = o.starts[Ei(o.starts, c + t - r - Tn, lp)];
  if (d !== void 0 && u !== void 0 && u - d >= t) {
    const f = d + (u - d - t) / 2;
    if (Math.abs(f - c) <= r) return { delta: f - e, at: [d, u] };
  }
  return { delta: Math.round(n) + 0, at: [] };
}
const Vc = (e, t) => [
  ...e.map((n) => ({ axis: "vertical", at: n })),
  ...t.map((n) => ({ axis: "horizontal", at: n }))
];
function yE(e, t, n, o, r) {
  if (!o) return { dx: Math.round(t) + 0, dy: Math.round(n) + 0, marks: [] };
  const s = cp(e.x, e.width, t, o.x, r), a = cp(e.y, e.height, n, o.y, r);
  return { dx: s.delta, dy: a.delta, marks: Vc(s.at, a.at) };
}
function bE(e, t, n, o, { ratio: r, centre: s }, a, i) {
  const c = (h, m, g, y, x) => {
    if (g === 0 || m <= 0) return null;
    const w = g > 0 ? h + m : h, C = g > 0 ? h : h + m, j = jv((s ? [w + y, C - y] : [w + y]).map((L) => ({ value: L, lines: x.edges })), i);
    if (!j) return null;
    const k = j.edge === 0 ? j.at - w : C - j.at, N = 1 + g * k * (s ? 2 : 1) / m;
    return N * m < Math.min(1, m) ? null : { delta: k, at: j.at, distance: j.distance, factor: N };
  }, d = { x: t.includes("e") ? 1 : t.includes("w") ? -1 : 0, y: t.includes("s") ? 1 : t.includes("n") ? -1 : 0 };
  if (r && d.x && d.y && e.width > 0 && e.height > 0) {
    const h = s ? 2 : 1, m = 1 + d.x * n * h / e.width, g = 1 + d.y * o * h / e.height, y = Math.abs(m - 1) >= Math.abs(g - 1) ? m : g, x = (k, N, L) => k * (L - 1) * N / h, w = c(e.x, e.width, d.x, x(d.x, e.width, y), a.x), C = c(e.y, e.height, d.y, x(d.y, e.height, y), a.y), j = w && (!C || w.distance <= C.distance + Tn) ? w : C;
    return j ? {
      dx: x(d.x, e.width, j.factor),
      dy: x(d.y, e.height, j.factor),
      marks: Vc(j === w ? [j.at] : [], j === w ? [] : [j.at])
    } : { dx: n, dy: o, marks: [] };
  }
  const u = c(e.x, e.width, d.x, n, a.x), f = c(e.y, e.height, d.y, o, a.y);
  return { dx: u?.delta ?? n, dy: f?.delta ?? o, marks: Vc(u ? [u.at] : [], f ? [f.at] : []) };
}
function wE(e, t) {
  return t.filter(({ axis: n, at: o }) => {
    const [r, s] = n === "vertical" ? [e.x, e.width] : [e.y, e.height];
    return Math.abs(r - o) <= Tn || Math.abs(r + s - o) <= Tn;
  });
}
const Hc = (e) => e.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase();
function xE(e) {
  return e.map((t) => ({
    item: t,
    text: Hc(t.label),
    extra: Hc(`${t.group} ${t.keywords ?? ""}`)
  }));
}
function dp(e, t) {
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
function jE(e, t, n = 60) {
  const o = Hc(t.trim()).split(/\s+/).filter(Boolean);
  if (!o.length) return e.slice(0, n).map((s) => s.item);
  const r = [];
  for (const { item: s, text: a, extra: i } of e) {
    let c = 0;
    for (const d of o)
      if (c += Math.min(dp(a, d), 4 + dp(i, d)), !Number.isFinite(c)) break;
    Number.isFinite(c) && r.push({ item: s, rank: c });
  }
  return r.sort((s, a) => s.rank - a.rank).slice(0, n).map((s) => s.item);
}
function SE(e) {
  return e === "canvas" ? p("shortcuts.canvasOnly") : e === "tabs" ? p("shortcuts.inTabs") : e === "tree" ? p("shortcuts.inTree") : e === "text" ? p("shortcuts.inText") : "";
}
function kE() {
  return /* @__PURE__ */ l.jsxs(pe, { gap: "sm", id: "shortcut-list", children: [
    ah.map(({ id: e, label: t, bindings: n }) => /* @__PURE__ */ l.jsxs(je, { gap: "xs", justify: "space-between", className: "shortcut-row", children: [
      /* @__PURE__ */ l.jsx(X, { size: "sm", children: p(t) }),
      /* @__PURE__ */ l.jsx(je, { gap: 4, children: n.map(({ keys: o, scope: r }) => /* @__PURE__ */ l.jsxs("span", { className: "shortcut-binding", children: [
        SE(r),
        " ",
        /* @__PURE__ */ l.jsx(Ms, { size: "sm", children: Xu(o) })
      ] }, o)) })
    ] }, e)),
    /* @__PURE__ */ l.jsx(X, { size: "sm", children: p("canvas.resizeHelp") }),
    /* @__PURE__ */ l.jsx(X, { size: "sm", children: p("properties.scrub") }),
    /* @__PURE__ */ l.jsxs(je, { justify: "space-between", children: [
      /* @__PURE__ */ l.jsx(X, { size: "sm", children: p("canvas.zoomLabel") }),
      /* @__PURE__ */ l.jsxs(Ms, { size: "sm", children: [
        Xu("Mod"),
        " + ",
        p("shortcuts.wheel")
      ] })
    ] })
  ] });
}
function CE({ commands: e, choose: t }) {
  const [n, o] = v.useState(""), [r, s] = v.useState(0), a = v.useRef(null), i = v.useMemo(() => xE(e), [e]), c = v.useMemo(() => jE(i, n), [i, n]);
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
        "aria-label": p("commands.title"),
        placeholder: p("commands.placeholder"),
        leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-magnifying-glass", "aria-hidden": "true" }),
        onChange: (d) => {
          o(d.currentTarget.value), s(0);
        },
        onKeyDown: (d) => {
          d.nativeEvent.isComposing || !c.length || (d.key === "ArrowUp" || d.key === "ArrowDown" ? (d.preventDefault(), s((r + (d.key === "ArrowUp" ? -1 : 1) + c.length) % c.length)) : d.key === "Enter" && c[r] && (d.preventDefault(), t(c[r])));
        }
      }
    ),
    /* @__PURE__ */ l.jsx("div", { id: "command-results", ref: a, role: "listbox", "aria-label": p("commands.title"), children: c.map((d, u) => /* @__PURE__ */ l.jsxs(
      Pn,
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
          /* @__PURE__ */ l.jsx(X, { component: "span", size: "sm", truncate: !0, title: d.label, children: d.label }),
          /* @__PURE__ */ l.jsx(X, { component: "span", size: "xs", c: "dimmed", truncate: !0, children: d.group }),
          d.hint && /* @__PURE__ */ l.jsx(Ms, { size: "xs", children: d.hint })
        ]
      },
      d.id
    )) }),
    !c.length && /* @__PURE__ */ l.jsx(X, { role: "status", size: "sm", c: "dimmed", children: p("commands.empty") }),
    /* @__PURE__ */ l.jsxs(je, { gap: "xs", justify: "flex-end", children: [
      /* @__PURE__ */ l.jsx(Ms, { children: "↵" }),
      /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: p("commands.choose") }),
      /* @__PURE__ */ l.jsx(Ms, { children: "Esc" }),
      /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: p("common.close") })
    ] })
  ] });
}
function EE(e) {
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
        title: p(r === "shortcuts" ? "shortcuts.title" : "commands.title"),
        closeButtonProps: { "aria-label": p("common.close") },
        children: r === "shortcuts" ? /* @__PURE__ */ l.jsx(kE, {}) : r && /* @__PURE__ */ l.jsx(CE, { commands: r, choose: (i) => {
          a(), requestAnimationFrame(() => i.run());
        } })
      }
    );
  }
  return qe("command-palette", e, /* @__PURE__ */ l.jsx(o, {})), {
    isOpen: () => t,
    open: (r) => n(r),
    shortcuts: () => n("shortcuts")
  };
}
const Bs = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" }), up = {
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
function Sv({ kind: e, operation: t }) {
  return e === "undone" ? p("activity.undone") : e === "redone" ? p("activity.redone") : e === "batchApplied" ? p("activity.batch") : t && Object.hasOwn(up, t) ? p(up[t]) : p("activity.changed");
}
function kv(e) {
  switch (e) {
    case "agent":
      return p("activity.agent");
    case "human":
      return p("activity.you");
    case "cli":
      return p("activity.cli");
    case "script":
      return p("activity.script");
    case "adapter":
      return p("activity.adapter");
    default:
      return p("activity.otherClient");
  }
}
function NE() {
  Ae();
  const e = ih("agents");
  return e.length === 0 ? null : /* @__PURE__ */ l.jsxs("section", { className: "activity-presence", children: [
    /* @__PURE__ */ l.jsx("strong", { children: Ke("agents.connected", e.length) }),
    /* @__PURE__ */ l.jsx("ul", { children: e.map(({ name: t, tool: n }, o) => /* @__PURE__ */ l.jsxs("li", { children: [
      Bs(n ? "pulse" : "robot"),
      /* @__PURE__ */ l.jsx("bdi", { title: t, children: t || p("activity.agent") }),
      n && /* @__PURE__ */ l.jsx("bdi", { className: "activity-tool", title: n, children: n })
    ] }, o)) })
  ] });
}
function Cv(e) {
  const t = e === "pseudo" ? "en" : e;
  return {
    short: new Intl.DateTimeFormat(t, { timeStyle: "medium" }),
    full: new Intl.DateTimeFormat(t, { dateStyle: "medium", timeStyle: "medium" })
  };
}
const PE = v.memo(function({ entry: t, workspace: n, dates: o, onAction: r }) {
  Ae();
  const s = v.useId(), a = t.source === "cli" ? "cli" : t.actor.kind, i = kv(a), c = a === "human" && t.actor.detail === "reference UI" ? null : t.actor.detail, d = t.recordedAt ? new Date(t.recordedAt) : null, u = t.layerName || t.layerId, f = t.actor.kind === "agent" && (t.kind === "applied" || t.kind === "batchApplied"), h = u && p("activity.focus", { layer: u });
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
          a === "cli" && t.actor.kind === "agent" && /* @__PURE__ */ l.jsx("span", { className: "activity-badge", children: p("activity.agent") }),
          c && c !== i && /* @__PURE__ */ l.jsx("bdi", { className: "activity-name", title: c, children: c }),
          d && Number.isFinite(d.valueOf()) && /* @__PURE__ */ l.jsx("time", { dateTime: d.toISOString(), title: o.full.format(d), children: o.short.format(d) })
        ] }),
        n && /* @__PURE__ */ l.jsx("bdi", { className: "activity-project", title: t.project, children: t.projectName || t.project }),
        /* @__PURE__ */ l.jsx("strong", { className: "activity-operation", children: Sv(t) }),
        t.layerId && h && /* @__PURE__ */ l.jsx(
          re,
          {
            className: "activity-focus",
            type: "button",
            size: "compact-xs",
            color: "gray",
            variant: "subtle",
            title: t.canFocus ? h : p("activity.layerMissing"),
            "aria-label": h,
            disabled: !t.canFocus,
            leftSection: Bs("crosshair"),
            onClick: () => {
              r?.(), Ju().focus(t);
            },
            children: /* @__PURE__ */ l.jsx("bdi", { children: u })
          }
        ),
        f && /* @__PURE__ */ l.jsxs("div", { className: "activity-revert", children: [
          /* @__PURE__ */ l.jsx(
            re,
            {
              className: "activity-undo",
              type: "button",
              size: "compact-xs",
              variant: "default",
              disabled: !t.canUndo,
              "aria-describedby": t.canUndo ? void 0 : s,
              leftSection: Bs("arrow-counter-clockwise"),
              onClick: () => {
                r?.(), Ju().undo(t);
              },
              children: p("activity.undo")
            }
          ),
          !t.canUndo && /* @__PURE__ */ l.jsx("small", { id: s, children: p(t.canUndo === void 0 ? "activity.unsupported" : "activity.laterChanges") })
        ] })
      ]
    }
  );
});
function Ev({ scope: e, onAction: t }) {
  Ae();
  const n = ih(e), o = xo(), r = v.useMemo(() => Cv(o), [o]);
  return /* @__PURE__ */ l.jsxs("div", { className: "activity-view", children: [
    /* @__PURE__ */ l.jsx(NE, {}),
    n.length === 0 ? /* @__PURE__ */ l.jsxs("p", { className: "activity-empty", children: [
      Bs("pulse"),
      p(e === "workspace" ? "activity.emptyWorkspace" : "activity.emptyProject")
    ] }) : /* @__PURE__ */ l.jsx("ol", { className: "activity-feed", "aria-label": p(e === "workspace" ? "activity.workspace" : "activity.tab"), children: n.map((s) => /* @__PURE__ */ l.jsx(
      PE,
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
function TE() {
  Ae();
  const [e, t] = v.useState(!1), n = v.useCallback(() => t(!1), []);
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx(
      re,
      {
        id: "home-activity-toggle",
        type: "button",
        variant: "default",
        leftSection: Bs("pulse"),
        "aria-haspopup": "dialog",
        "aria-expanded": e,
        onClick: () => t(!0),
        children: p("activity.tab")
      }
    ),
    /* @__PURE__ */ l.jsx(
      ft,
      {
        opened: e,
        onClose: n,
        title: p("activity.workspace"),
        closeButtonProps: { "aria-label": p("common.close") },
        size: "sm",
        centered: !0,
        children: e && /* @__PURE__ */ l.jsx("div", { id: "home-activity", children: /* @__PURE__ */ l.jsx(Ev, { scope: "workspace", onAction: n }) })
      }
    )
  ] });
}
const go = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" });
function Vs(e) {
  return e.name ?? (e.type === "text" ? e.text : e.type) ?? e.type;
}
function ME(e) {
  return e.type === "shape" ? { rect: "ph-square", ellipse: "ph-circle", line: "ph-line-segment", path: "ph-bezier-curve" }[wd(e) ?? ""] ?? "ph-shapes" : { text: "ph-text-t", image: "ph-image", svg: "ph-pen-nib", group: "ph-stack" }[e.type] ?? "ph-square";
}
function RE({ layer: e, offset: t, source: n }) {
  const o = v.useRef(null), r = v.useRef(n);
  r.current = n;
  const s = n && nw(e) ? ow(e, n, t) : null, [a, i] = v.useState(!1), [c, d] = v.useState(() => s ? Zu(s) : null);
  return v.useEffect(() => {
    if (!o.current || typeof IntersectionObserver > "u") return;
    const u = new IntersectionObserver((f) => i(f.some((h) => h.isIntersecting)));
    return u.observe(o.current), () => u.disconnect();
  }, []), v.useEffect(() => {
    if (!s) {
      d(null);
      return;
    }
    const u = Zu(s);
    if (u) {
      d(u);
      return;
    }
    if (!a) return;
    const f = n.project;
    return rw(f, s, () => {
      const h = r.current;
      return h && h.project === f ? sw(e, h, t) : null;
    }, d);
  }, [s, a]), /* @__PURE__ */ l.jsxs(ae, { ref: o, className: "layer-icon", "data-thumbnail": c ? "" : void 0, children: [
    go(ME(e)),
    c ? /* @__PURE__ */ l.jsx("img", { className: "layer-thumb", src: c, alt: "", draggable: !1 }) : null
  ] });
}
function Oa({ name: e, label: t }) {
  return /* @__PURE__ */ l.jsx("span", { className: "layer-mark", role: "img", title: p(t), "aria-label": p(t), children: go(e) });
}
function IE({ layer: e, finish: t }) {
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
      defaultValue: Vs(e),
      classNames: { input: "layer-rename" },
      "aria-label": p("layers.renameHint"),
      onClick: (s) => s.stopPropagation(),
      onBlur: () => r(!0),
      onKeyDown: (s) => {
        s.stopPropagation(), (s.key === "Enter" || s.key === "Escape") && (s.preventDefault(), r(s.key === "Enter"));
      }
    }
  );
}
function AE({ layer: e, depth: t, parent: n, offset: o, inheritedGuard: r, snapshot: s, commands: a, elementProps: i, renaming: c, startRename: d, finishRename: u, expanded: f, hasChildren: h, toggleExpanded: m }) {
  const [g, y] = v.useState(!1), [x, w] = v.useState(!1), C = v.useRef(null);
  v.useEffect(() => () => {
    C.current && clearTimeout(C.current.timer);
  }, []);
  const j = s.selectedIds.includes(e.id), k = !r && $s(e), N = r || !!pi(e), L = !r && !e.protected && !e.readOnly, O = (D, M) => {
    j || a.select(e.id, !1), a.contextMenu?.(e.id, D, M);
  }, T = () => {
    C.current && clearTimeout(C.current.timer);
  };
  return /* @__PURE__ */ l.jsx(
    ae,
    {
      ...i,
      className: `${i.className} layer${j ? " selected" : ""}${N ? " guarded" : ""}${e.visible === !1 ? " hidden-layer" : ""}${g ? " dragging" : ""}${x ? " drop-target" : ""}`,
      "data-id": e.id,
      "data-type": e.type,
      "data-parent": n ?? "",
      style: { ...i.style, "--layer-depth": t },
      draggable: k,
      onClick: (D) => {
        if (C.current?.fired) {
          C.current = null;
          return;
        }
        i.onClick(D), a.select(e.id, D.shiftKey || D.ctrlKey || D.metaKey);
      },
      onContextMenu: (D) => {
        D.preventDefault(), O(D.clientX, D.clientY);
      },
      onPointerDown: (D) => {
        if (D.pointerType !== "touch" || !a.contextMenu) return;
        T();
        const M = D.clientX, B = D.clientY;
        C.current = { x: M, y: B, fired: !1, timer: setTimeout(() => {
          C.current && (C.current.fired = !0), O(M, B);
        }, 450) };
      },
      onPointerMove: (D) => {
        C.current && Math.hypot(D.clientX - C.current.x, D.clientY - C.current.y) > 8 && T();
      },
      onPointerUp: T,
      onPointerCancel: T,
      onDragStart: (D) => {
        D.dataTransfer.setData("text/plain", e.id), y(!0);
      },
      onDragEnd: () => {
        y(!1), w(!1);
      },
      onDragOver: (D) => {
        D.preventDefault(), w(!0);
      },
      onDragLeave: () => w(!1),
      onDrop: (D) => {
        D.preventDefault(), w(!1);
        const M = D.dataTransfer.getData("text/plain");
        if (!M || M === e.id || !s.document) return;
        const B = $e(Me(s.document)), z = n ? B.find((V) => V.layer.id === n)?.layer : null, _ = z?.type === "group" ? z.children ?? [] : Me(s.document), $ = Math.max(0, _.findIndex((V) => V.id === e.id) + 1);
        a.reorder(M, e.id, e.type === "group" ? { at: "in", parent: e.id } : n ? { at: "in", parent: n, index: $ } : { at: "root", index: $ });
      },
      children: /* @__PURE__ */ l.jsxs(je, { gap: 6, wrap: "nowrap", children: [
        h ? /* @__PURE__ */ l.jsx(
          yn,
          {
            className: "layer-control layer-caret",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-layer-toggle": e.id,
            title: p(f ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-label": p(f ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-expanded": f,
            onClick: (D) => {
              D.stopPropagation(), m();
            },
            children: go(f ? "ph-caret-down" : "ph-caret-right")
          }
        ) : /* @__PURE__ */ l.jsx("span", { className: "layer-caret", "aria-hidden": "true" }),
        /* @__PURE__ */ l.jsx(RE, { layer: e, offset: o, source: s.thumbnails ?? null }),
        /* @__PURE__ */ l.jsx(ae, { style: { flex: 1, minWidth: 0 }, children: c ? /* @__PURE__ */ l.jsx(IE, { layer: e, finish: (D) => {
          u(), D !== null && D !== (e.name ?? "") && a.rename(e.id, D);
        } }) : /* @__PURE__ */ l.jsx(
          X,
          {
            component: "span",
            className: "name",
            size: "sm",
            truncate: !0,
            title: pi(e) ?? p("layers.renameHint"),
            onDoubleClick: (D) => {
              D.stopPropagation(), k && d();
            },
            children: Vs(e)
          }
        ) }),
        /* @__PURE__ */ l.jsx("span", { className: "layer-slot", children: L ? /* @__PURE__ */ l.jsx(
          yn,
          {
            className: "layer-control layer-lock",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-on": e.locked ? "" : void 0,
            title: p(e.locked ? "layers.unlock" : "layers.lock"),
            "aria-label": p(e.locked ? "layers.unlock" : "layers.lock"),
            "aria-pressed": !!e.locked,
            onClick: (D) => {
              D.stopPropagation(), a.toggleLocked(e.id);
            },
            children: go(e.locked ? "ph-lock" : "ph-lock-open")
          }
        ) : e.protected ? /* @__PURE__ */ l.jsx(Oa, { name: "ph-shield-check", label: "layers.protectedMark" }) : e.readOnly ? /* @__PURE__ */ l.jsx(Oa, { name: "ph-shield", label: "layers.readOnlyMark" }) : e.locked ? /* @__PURE__ */ l.jsx(Oa, { name: "ph-lock", label: "layers.lockedMark" }) : null }),
        /* @__PURE__ */ l.jsx("span", { className: "layer-slot", children: k ? /* @__PURE__ */ l.jsx(
          yn,
          {
            className: "layer-control layer-eye",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-on": e.visible === !1 ? "" : void 0,
            title: p(e.visible === !1 ? "layers.show" : "layers.hide"),
            "aria-label": p(e.visible === !1 ? "layers.show" : "layers.hide"),
            onClick: (D) => {
              D.stopPropagation(), a.toggleVisibility(e.id);
            },
            children: go(e.visible === !1 ? "ph-eye-slash" : "ph-eye")
          }
        ) : e.visible === !1 ? /* @__PURE__ */ l.jsx(Oa, { name: "ph-eye-slash", label: "layers.hiddenMark" }) : null })
      ] })
    }
  );
}
function LE({ snapshot: e, commands: t }) {
  Ae();
  const [n, o] = v.useState(null), [r, s] = v.useState({}), a = e.document ? Me(e.document) : [], i = v.useMemo(() => {
    const f = e.query.trim().toLowerCase(), h = (y) => Vs(y).toLowerCase().includes(f) || y.type === "group" && (y.children ?? []).some(h), m = (y, x) => {
      const w = y.transform;
      return x && !w.rotation && !w.flipHorizontal && !w.flipVertical ? { x: x.x + w.x, y: x.y + w.y } : null;
    }, g = (y, x, w, C) => [...y].reverse().filter((j) => !f || h(j)).map((j) => ({
      value: j.id,
      label: Vs(j),
      layer: j,
      parent: x,
      guarded: w,
      offset: C,
      ...j.type === "group" ? { children: g(j.children ?? [], j.id, w || !$s(j), m(j, C)) } : {}
    }));
    return g(e.document ? Me(e.document) : [], null, !1, { x: 0, y: 0 });
  }, [e.document, e.query]), c = v.useMemo(() => {
    const f = /* @__PURE__ */ new Map(), h = (m) => {
      for (const g of m)
        f.set(g.value, g), g.children && h(g.children);
    };
    return h(i), f;
  }, [i]), d = v.useMemo(() => Object.fromEntries([...c.keys()].map((f) => [f, r[f] ?? !0])), [c, r]), u = Og({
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
    Cl,
    {
      id: "layers",
      "aria-label": p("layers.tab"),
      data: i,
      tree: u,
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
        if (m && (f.key === "F2" && (f.preventDefault(), f.stopPropagation(), !m.guarded && $s(m.layer) && (t.renameStarts?.(m.value), o(m.value))), (f.key === "Enter" || f.key === " ") && (f.preventDefault(), f.stopPropagation(), t.select(m.value, f.shiftKey || f.ctrlKey || f.metaKey)), f.key === "F10" && f.shiftKey)) {
          f.preventDefault(), f.stopPropagation(), e.selectedIds.includes(m.value) || t.select(m.value, !1);
          const g = (h.classList.contains("layer") ? h : h.querySelector(".layer")).getBoundingClientRect();
          t.contextMenu?.(m.value, g.left + 24, g.top + 24);
        }
      },
      renderNode: ({ node: f, level: h, elementProps: m, expanded: g, hasChildren: y }) => {
        const { layer: x, parent: w, guarded: C, offset: j } = f;
        return /* @__PURE__ */ l.jsx(
          AE,
          {
            layer: x,
            depth: h - 1,
            parent: w,
            offset: j,
            inheritedGuard: C,
            snapshot: e,
            commands: t,
            elementProps: m,
            renaming: n === x.id,
            startRename: () => {
              t.renameStarts?.(x.id), o(x.id);
            },
            finishRename: () => o(null),
            expanded: g,
            hasChildren: y,
            toggleExpanded: () => u.toggleExpanded(x.id)
          }
        );
      }
    }
  ) : /* @__PURE__ */ l.jsx(ae, { component: "ul", id: "layers", role: "tree", "aria-label": p("layers.tab"), m: 0, p: 0, style: { listStyle: "none" }, children: /* @__PURE__ */ l.jsx(ae, { component: "li", className: `layers-empty${a.length ? " compact" : ""}`, p: "md", children: /* @__PURE__ */ l.jsxs(pe, { gap: "xs", align: "center", children: [
    /* @__PURE__ */ l.jsx(ae, { children: go(a.length ? "ph-magnifying-glass" : "ph-stack-simple") }),
    /* @__PURE__ */ l.jsx(X, { fw: 600, children: p(a.length ? "layers.noMatching" : "layers.none") }),
    /* @__PURE__ */ l.jsx(X, { size: "sm", c: "dimmed", children: p(a.length ? "layers.trySearch" : "layers.emptyHint") })
  ] }) }) });
}
function DE({ snapshot: e }) {
  Ae();
  const t = [...e.history?.entries ?? []].reverse(), n = e.history?.position ?? 0, o = t.find((i) => i.position === n), r = xo(), s = v.useMemo(() => Cv(r), [r]), a = new Map(e.document ? $e(Me(e.document)).map(({ layer: i }) => [i.id, Vs(i).slice(0, 100)]) : []);
  return /* @__PURE__ */ l.jsxs(ae, { component: "ol", id: "history", m: 0, children: [
    t.length === 0 ? /* @__PURE__ */ l.jsx(ae, { component: "li", className: "history-empty", children: /* @__PURE__ */ l.jsx(X, { size: "sm", c: "dimmed", children: p("history.empty") }) }) : null,
    t.map((i) => {
      const c = i.position > n, d = i === o, u = i.recordedAt ? new Date(i.recordedAt) : null, f = Sv({ kind: i.kind, operation: i.operation?.op }), h = i.outcome, m = [.../* @__PURE__ */ new Set([...h?.created ?? [], ...h?.changed ?? [], ...h?.removed ?? []])], g = m.length === 1 ? a.get(m[0]) : null, y = g ? `${f} · ${g}` : f, x = i.actor.detail === "reference UI" ? null : i.actor.detail, w = [kv(i.actor.kind), x].filter(Boolean).join(" · ");
      return /* @__PURE__ */ l.jsxs(
        ae,
        {
          component: "li",
          "aria-current": d ? "step" : void 0,
          className: `history-entry${c ? " undone" : ""}${d ? " current" : ""}`,
          children: [
            /* @__PURE__ */ l.jsx("span", { className: "history-position", children: i.position }),
            /* @__PURE__ */ l.jsxs("span", { className: "history-text", children: [
              /* @__PURE__ */ l.jsx(X, { component: "span", className: "history-kind", size: "sm", truncate: !0, title: y, children: f }),
              g && /* @__PURE__ */ l.jsx(X, { component: "span", size: "xs", truncate: !0, title: g, children: g }),
              /* @__PURE__ */ l.jsxs(X, { component: "span", className: "history-actor", size: "xs", truncate: !0, title: w, children: [
                w,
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
            d ? /* @__PURE__ */ l.jsx("span", { className: "history-now", children: p("history.current") }) : null
          ]
        },
        i.transaction
      );
    })
  ] });
}
function $E({ snapshot: e, commands: t }) {
  Ae();
  const [n, o] = v.useState(e.dock ?? "properties");
  v.useEffect(() => {
    e.dock && o(e.dock);
  }, [e.dock]);
  const r = e.document ? $e(Me(e.document)) : [], s = r.filter((f) => e.selectedIds.includes(f.layer.id)), a = s.length > 0 && s.every((f) => {
    if (!$s(f.layer)) return !1;
    let h = f.parent;
    for (; h; ) {
      const m = r.find((g) => g.layer.id === h);
      if (!m || !$s(m.layer)) return !1;
      h = m.parent;
    }
    return !0;
  }), i = v.useRef({ editable: !1, canGroup: !1 });
  e.pressed || (i.current = { editable: a, canGroup: a && s.length > 1 });
  const { editable: c, canGroup: d } = i.current, u = (f) => {
    (f === "properties" || f === "layers" || f === "history" || f === "activity") && (o(f), t.showDock(f));
  };
  return /* @__PURE__ */ l.jsxs(
    vt,
    {
      value: n,
      onChange: u,
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "structure-tabs",
      classNames: { root: "structure-tabs-root", list: "structure-tab-list", tab: "structure-tab", panel: "structure-tab-panel" },
      children: [
        /* @__PURE__ */ l.jsxs(vt.List, { "aria-label": p("structure.tabsLabel"), children: [
          /* @__PURE__ */ l.jsx(vt.Tab, { id: "properties-tab", value: "properties", children: p("properties.tab") }),
          /* @__PURE__ */ l.jsx(vt.Tab, { id: "layers-tab", value: "layers", children: p("layers.tab") }),
          /* @__PURE__ */ l.jsx(vt.Tab, { id: "history-tab", value: "history", children: p("history.tab") }),
          /* @__PURE__ */ l.jsx(vt.Tab, { id: "activity-tab", value: "activity", "aria-controls": "activity-view", children: p("activity.tab") })
        ] }),
        /* @__PURE__ */ l.jsx(vt.Panel, { value: "properties", id: "properties-panel", className: "dock-view", children: /* @__PURE__ */ l.jsx("div", { id: "advanced-inspector" }) }),
        /* @__PURE__ */ l.jsx(vt.Panel, { value: "layers", id: "layers-view", className: "dock-view", children: /* @__PURE__ */ l.jsxs(pe, { className: "layers-content", gap: "xs", children: [
          /* @__PURE__ */ l.jsx(
            Qe,
            {
              id: "layer-search",
              value: e.query,
              disabled: fp(e.document),
              placeholder: p(fp(e.document) ? "layers.noSearch" : "layers.searchPlaceholder"),
              "aria-label": p("layers.searchPlaceholder"),
              onChange: (f) => t.setQuery(f.currentTarget.value)
            }
          ),
          /* @__PURE__ */ l.jsx(LE, { snapshot: e, commands: t }),
          /* @__PURE__ */ l.jsxs(
            je,
            {
              className: "structure-actions",
              gap: "xs",
              wrap: "nowrap",
              hidden: !c,
              onPointerDown: (f) => t.presses.down(f.nativeEvent),
              onKeyDown: (f) => t.presses.down(f.nativeEvent),
              children: [
                /* @__PURE__ */ l.jsx(
                  re,
                  {
                    id: "group-layers",
                    variant: "default",
                    size: "xs",
                    hidden: !d,
                    disabled: !d,
                    leftSection: go("ph-stack"),
                    "data-selection-action": "context.group",
                    onClick: (f) => t.presses.click(f.nativeEvent),
                    children: p("layers.groupButton")
                  }
                ),
                /* @__PURE__ */ l.jsx(
                  re,
                  {
                    id: "delete-layer",
                    variant: "subtle",
                    color: "red",
                    size: "xs",
                    hidden: !c,
                    disabled: !c,
                    leftSection: go("ph-trash"),
                    "data-selection-action": "context.delete",
                    onClick: (f) => t.presses.click(f.nativeEvent),
                    children: p("layers.deleteButton")
                  }
                )
              ]
            }
          )
        ] }) }),
        /* @__PURE__ */ l.jsx(vt.Panel, { value: "history", id: "history-view", className: "dock-view", children: /* @__PURE__ */ l.jsx(DE, { snapshot: e }) }),
        /* @__PURE__ */ l.jsx(vt.Panel, { value: "activity", id: "activity-view", "aria-labelledby": "activity-tab", className: "dock-view", children: n === "activity" && /* @__PURE__ */ l.jsx(Ev, { scope: "project" }) })
      ]
    }
  );
}
function fp(e) {
  return !e || Me(e).length === 0;
}
function OE(e, t, n) {
  let o = (a) => {
  };
  function r() {
    const [a, i] = v.useState(t);
    return v.useEffect(() => (o = (c) => i({ ...c }), () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ l.jsx($E, { snapshot: a, commands: n });
  }
  const s = qe("structure", e, /* @__PURE__ */ l.jsx(r, {}));
  return { setSnapshot: (a) => o(a), destroy: s };
}
function Nv(e) {
  return typeof e != "string" || !/^#[\da-f]{6}([\da-f]{2})?$/i.test(e) ? null : e.toLowerCase().replace(/^(#[\da-f]{6})ff$/, "$1");
}
function zE(e) {
  const t = /* @__PURE__ */ new Set(), n = (r) => {
    const s = Nv(r);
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
function FE(e, t) {
  const n = Nv(t);
  return n ? [n, ...e.filter((o) => o !== n)].slice(0, 8) : e;
}
let qc = [], Ni = null, Pv = null;
function Tv(e) {
  Ni !== e && (Ni = e, Pv = null);
}
function _E({ choose: e }) {
  const t = Pv ??= Ni ? zE(Ni) : [];
  return /* @__PURE__ */ l.jsx(In.Autosize, { mah: 144, children: [["recent", qc], ["document", t]].map(([n, o]) => o.length > 0 && /* @__PURE__ */ l.jsxs(pe, { gap: 4, mb: 4, "data-swatches": n, children: [
    /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: p(n === "recent" ? "paint.recent" : "paint.document") }),
    /* @__PURE__ */ l.jsx(je, { gap: 4, role: "group", "aria-label": p(n === "recent" ? "paint.recent" : "paint.document"), children: o.map((r) => /* @__PURE__ */ l.jsx(
      ir,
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
const pp = /^#[\da-f]{6}(?:[\da-f]{2})?$/i;
function hp(e) {
  return typeof e == "string" ? e : JSON.stringify(e, null, 2);
}
function Pi(e) {
  return Array.isArray(e) ? `[${e.map(Pi).join(",")}]` : e && typeof e == "object" ? `{${Object.keys(e).sort().map(
    (t) => `${JSON.stringify(t)}:${Pi(e[t])}`
  ).join(",")}}` : JSON.stringify(e);
}
function mp(e, t) {
  if (typeof e == "string" && typeof t == "string") {
    const n = (o) => {
      const r = /^#([\da-f]{6})([\da-f]{2})?$/i.exec(o);
      return r ? `${r[1].toLowerCase()}${(r[2] ?? "ff").toLowerCase()}` : o;
    };
    return n(e) === n(t);
  }
  return Pi(e) === Pi(t);
}
function Mv({ id: e, label: t, value: n, className: o, compact: r = !1, disabled: s = !1, onCommit: a, badText: i, onBadText: c, clear: d }) {
  Ae();
  const u = typeof n == "string" ? n : "#000000", [f, h] = v.useState(typeof n == "string" || i !== void 0 ? "solid" : "json"), [m, g] = v.useState(i ?? u), [y, x] = v.useState(hp(n)), [w, C] = v.useState(i !== void 0), [j, k] = v.useState(""), [N, L] = v.useState(!1), [O, T] = v.useState(!1), D = v.useRef(n);
  v.useEffect(() => {
    c?.(f === "solid" && !pp.test(m.trim()) ? m : void 0);
  }, [f, m]);
  function M($) {
    let V = $.trim();
    if (!pp.test(V)) {
      C(!0);
      return;
    }
    C(!1), typeof D.current == "string" && /^#[\da-f]{6}$/i.test(D.current) && /^#([\da-f]{6})ff$/i.test(V) && (V = V.slice(0, 7)), k(""), !mp(D.current, V) && (qc = FE(qc, V), D.current = V, a(V));
  }
  function B() {
    let $;
    try {
      $ = JSON.parse(y);
    } catch {
      k(p("paint.jsonSyntaxError"));
      return;
    }
    if (!$ || typeof $ != "object" || Array.isArray($) || !("kind" in $)) {
      k(p("paint.jsonObjectError"));
      return;
    }
    k("");
    const V = $;
    C(!1), !mp(D.current, V) && (D.current = V, a(V));
  }
  const z = /* @__PURE__ */ l.jsxs(pe, { gap: "xs", className: "paint-input", "data-paint-editor": e, "data-unapplied-paint": w || void 0, children: [
    /* @__PURE__ */ l.jsx(
      Co,
      {
        "aria-label": t,
        value: f,
        onChange: ($) => h($),
        data: [
          { value: "solid", label: p("paint.solid") },
          { value: "json", label: p("paint.json") }
        ],
        disabled: s,
        size: "xs"
      }
    ),
    f === "solid" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsxs(je, { align: "end", wrap: "nowrap", gap: "xs", children: [
        /* @__PURE__ */ l.jsx(
          la,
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
              yn,
              {
                variant: "subtle",
                size: "sm",
                type: "button",
                disabled: s,
                "aria-expanded": O,
                "data-swatches-trigger": e,
                "aria-label": p("paint.swatches"),
                title: p("paint.swatches"),
                onClick: () => T(!O),
                children: /* @__PURE__ */ l.jsx("i", { className: "ph ph-swatches", "aria-hidden": "true" })
              }
            ),
            style: { flex: 1 }
          }
        ),
        d ? /* @__PURE__ */ l.jsx(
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
      O && !s && /* @__PURE__ */ l.jsx(_E, { choose: ($) => {
        g($), M($), T(!1);
      } })
    ] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsx(
        Go,
        {
          id: `${e}-json`,
          classNames: { input: o ? `${o} paint-json` : "paint-json" },
          label: t,
          value: y,
          onChange: ($) => {
            x($.currentTarget.value), C($.currentTarget.value !== hp(D.current));
          },
          minRows: 4,
          autosize: !0,
          disabled: s,
          error: j || void 0,
          "aria-label": t,
          "data-paint-json": e
        }
      ),
      /* @__PURE__ */ l.jsxs(je, { justify: "space-between", align: "center", children: [
        /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: p("paint.jsonHint") }),
        /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx(re, { id: `${e}-apply-json`, type: "button", size: "xs", variant: "light", disabled: s, onClick: B, children: p("paint.applyJson") }),
          d ? /* @__PURE__ */ l.jsx(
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
    j ? /* @__PURE__ */ l.jsx(X, { size: "xs", c: "red", role: "alert", children: j }) : null
  ] });
  if (!r) return z;
  const _ = typeof n == "string" ? { backgroundColor: n } : { background: "linear-gradient(135deg, var(--color-accent) 0 50%, var(--color-surface-subtle) 50% 100%)" };
  return /* @__PURE__ */ l.jsxs(
    Wt,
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
        /* @__PURE__ */ l.jsx(Wt.Target, { children: /* @__PURE__ */ l.jsx(
          yn,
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
            onClick: () => L(($) => !$),
            children: /* @__PURE__ */ l.jsx("span", { className: "paint-swatch", "aria-hidden": "true", style: _ })
          }
        ) }),
        /* @__PURE__ */ l.jsx(Wt.Dropdown, { className: "paint-popover", "data-paint-popover": e, children: z })
      ]
    }
  );
}
let BE = 0;
function Rv(e, t) {
  return qe(`paint-${++BE}`, e, /* @__PURE__ */ l.jsx(Mv, { ...t }));
}
let Iv = 0;
function Nl(e) {
  return JSON.stringify([e.project, e.document, e.layer]);
}
function Av(e) {
  const t = e.runs.every(Wc) && e.runs.map((n) => n.text).join("") === e.text;
  return { capture: structuredClone(e), rows: e.runs.map((n) => ({ key: ++Iv, raw: structuredClone(n), legacy: !t || !Wc(n) })), error: "", pending: !1 };
}
function Uc(e = "") {
  return { key: ++Iv, raw: { text: e } };
}
function ni(e) {
  return !e.legacy && !!e.raw && typeof e.raw == "object" && !Array.isArray(e.raw) && typeof e.raw.text == "string";
}
function Wc(e) {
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
  return !(n != null && !VE(n));
}
function VE(e) {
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
function HE(e, t, n) {
  const o = structuredClone(e);
  return n === void 0 ? delete o[t] : o[t] = structuredClone(n), o;
}
function Sr(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function fc(e, t) {
  return Object.fromEntries(Object.entries(structuredClone(e)).filter(([n]) => !t.includes(n)));
}
function gp(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  for (const o of e) {
    if (!Sr(o) || typeof o.offset != "number" || !Number.isFinite(o.offset)) continue;
    const r = o.offset;
    t.has(r) && n.add(r), t.set(r, o);
  }
  for (const o of n) t.delete(o);
  return t;
}
function qE(e, t) {
  if (!Sr(e) || !Sr(t) || e.kind !== t.kind || !["linear", "radial"].includes(String(t.kind))) return structuredClone(t);
  const n = t.kind === "radial", o = {
    ...fc(e, n ? ["kind", "center", "radius", "stops"] : ["kind", "angle", "stops"]),
    ...structuredClone(t)
  };
  if (Array.isArray(e.stops) && Array.isArray(t.stops)) {
    const r = gp(e.stops), s = gp(t.stops);
    o.stops = t.stops.map((a) => {
      if (!Sr(a) || typeof a.offset != "number" || !s.has(a.offset)) return structuredClone(a);
      const i = r.get(a.offset);
      return { ...i ? fc(i, ["offset", "color", "alpha"]) : {}, ...structuredClone(a) };
    });
  }
  if (n && Sr(e.center)) {
    const r = fc(e.center, ["x", "y"]);
    Sr(t.center) ? o.center = { ...r, ...structuredClone(t.center) } : !Object.hasOwn(t, "center") && Object.keys(r).length && (o.center = { ...r, x: 0.5, y: 0.5 });
  }
  return o;
}
function Kc(e) {
  return JSON.stringify(e.rows.map((t) => t.raw)) !== JSON.stringify(e.capture.runs);
}
function UE(e) {
  if (!Kc(e)) return null;
  const t = e.rows.map((o) => structuredClone(o.raw)), n = { op: "update", id: e.capture.layer, runs: t };
  if (t.length && e.rows.every(ni) && t.every(Wc)) {
    const o = t.map((r) => r.text).join("");
    o !== e.capture.text && Object.assign(n, { text: o });
  }
  return n;
}
function WE(e) {
  Ae();
  const [, t] = v.useState(0), n = v.useRef(null), o = Nl(e.capture), r = e.drafts.get(o), s = e.disabled || !!r?.pending || !!r?.reconcile, a = () => t((g) => g + 1), i = (g) => requestAnimationFrame(() => {
    (n.current ?? [...document.querySelectorAll("[data-runs-editor]")].find((x) => x.dataset.runsIdentity === o))?.querySelector(g)?.focus();
  }), c = (g) => {
    e.drafts.set(o, g), a();
  }, d = () => {
    c(Av(e.capture)), i("#runs-add");
  }, u = (g, y, x) => {
    if (!r || s) return;
    const w = r.rows[g];
    ni(w) && (w.raw = HE(w.raw, y, x), r.error = "", c(r));
  };
  async function f() {
    if (!r || s || !Kc(r)) return;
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
  function m(g, y, x, w, C) {
    const j = g[x], k = j != null, N = `run-${r.rows[y].key}-${x}`, L = `${p("runs.row", { number: y + 1 })}: ${p(w)}`;
    return /* @__PURE__ */ l.jsxs(pe, { gap: 4, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ l.jsx(
        Tr,
        {
          "aria-label": `${L}: ${p("runs.mode")}`,
          label: p(w),
          size: "xs",
          value: k ? "value" : "inherit",
          data: [{ value: "inherit", label: p("runs.inherit") }, { value: "value", label: p("runs.override") }],
          disabled: s,
          onChange: (O) => u(y, x, O === "inherit" ? void 0 : C)
        }
      ),
      x === "fontFamily" ? /* @__PURE__ */ l.jsx(yC, { host: e.fonts, label: L, value: String(k ? j : C), disabled: s || !k, onCommit: (O) => u(y, x, O) }) : x === "fontStyle" ? /* @__PURE__ */ l.jsx(
        Tr,
        {
          id: N,
          "aria-label": L,
          size: "xs",
          value: String(k ? j : C),
          disabled: s || !k,
          data: [{ value: "normal", label: p("runs.normal") }, { value: "italic", label: p("runs.italic") }],
          onChange: (O) => u(y, x, O)
        }
      ) : /* @__PURE__ */ l.jsx(
        Qe,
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
  return /* @__PURE__ */ l.jsx("div", { ref: n, className: "runs-editor", "data-runs-editor": !0, "data-runs-identity": o, onKeyDown: (g) => g.stopPropagation(), children: /* @__PURE__ */ l.jsxs(pe, { gap: "xs", children: [
    /* @__PURE__ */ l.jsx(X, { fw: 600, children: p("runs.title") }),
    /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: p("runs.help") }),
    r ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      r.capture.version !== e.capture.version && /* @__PURE__ */ l.jsx(X, { size: "xs", c: "orange", role: "status", children: p("runs.conflict") }),
      /* @__PURE__ */ l.jsx(yt, { "aria-label": p("runs.title"), style: { tableLayout: "fixed", width: "100%" }, children: /* @__PURE__ */ l.jsx(yt.Tbody, { children: r.rows.map((g, y) => /* @__PURE__ */ l.jsx(yt.Tr, { "data-run-row": g.key, children: /* @__PURE__ */ l.jsx(yt.Td, { style: { padding: "8px 0" }, children: /* @__PURE__ */ l.jsxs(pe, { gap: "xs", children: [
        /* @__PURE__ */ l.jsxs(je, { justify: "space-between", gap: 4, children: [
          /* @__PURE__ */ l.jsx(X, { size: "sm", fw: 600, children: p("runs.row", { number: y + 1 }) }),
          /* @__PURE__ */ l.jsxs(je, { gap: 4, wrap: "wrap", children: [
            [[-1, "runs.up"], [1, "runs.down"]].map(([x, w]) => /* @__PURE__ */ l.jsx(
              re,
              {
                size: "compact-xs",
                variant: "subtle",
                "aria-label": `${p(w)}: ${y + 1}`,
                "data-run-move": x,
                disabled: s || y + x < 0 || y + x >= r.rows.length,
                onClick: () => {
                  [r.rows[y], r.rows[y + x]] = [r.rows[y + x], r.rows[y]], c(r), i(`[data-run-row="${g.key}"] textarea`);
                },
                children: p(w)
              },
              x
            )),
            /* @__PURE__ */ l.jsx(
              re,
              {
                size: "compact-xs",
                variant: "subtle",
                color: "red",
                "aria-label": `${p("runs.delete")}: ${y + 1}`,
                "data-run-delete": !0,
                disabled: s,
                onClick: () => {
                  r.rows.splice(y, 1), c(r), i(r.rows.length ? `[data-run-row="${r.rows[Math.min(y, r.rows.length - 1)].key}"] textarea` : "#runs-add");
                },
                children: p("runs.delete")
              }
            )
          ] })
        ] }),
        ni(g) ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(
            Go,
            {
              "data-run-text": !0,
              "aria-label": `${p("runs.text")}: ${y + 1}`,
              label: p("runs.text"),
              value: g.raw.text,
              autosize: !0,
              minRows: 2,
              disabled: s,
              onChange: (x) => u(y, "text", x.currentTarget.value)
            }
          ),
          /* @__PURE__ */ l.jsxs(Hn, { cols: 2, spacing: "xs", children: [
            m(g.raw, y, "fontFamily", "editor.fontFamily", e.layer.fontFamily),
            m(g.raw, y, "fontSize", "properties.fontSize", e.layer.fontSize),
            m(g.raw, y, "fontWeight", "properties.weight", e.layer.fontWeight ?? 400),
            m(g.raw, y, "fontStyle", "properties.style", e.layer.fontStyle ?? "normal"),
            m(g.raw, y, "letterSpacing", "properties.letterSpacing", e.layer.letterSpacing ?? 0)
          ] }),
          /* @__PURE__ */ l.jsx(
            Tr,
            {
              size: "xs",
              label: p("properties.colour"),
              "aria-label": `${p("runs.fillMode")}: ${y + 1}`,
              "data-run-fill-mode": !0,
              value: Object.hasOwn(g.raw, "color") ? g.raw.color === null ? "none" : "value" : "inherit",
              disabled: s,
              data: [{ value: "inherit", label: p("runs.inherit") }, { value: "none", label: p("runs.noFill") }, { value: "value", label: p("runs.override") }],
              onChange: (x) => u(y, "color", x === "inherit" ? void 0 : x === "none" ? null : e.layer.color ?? "#000000")
            }
          ),
          Object.hasOwn(g.raw, "color") && g.raw.color !== null && /* @__PURE__ */ l.jsx(
            Mv,
            {
              id: `run-${g.key}-paint`,
              label: `${p("properties.colour")}: ${y + 1}`,
              value: g.raw.color,
              disabled: s,
              onCommit: (x) => u(y, "color", qE(r.rows[y].raw.color, x))
            },
            `${g.key}-${typeof g.raw.color}`
          )
        ] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(X, { size: "xs", c: "orange", children: p("runs.unsupported") }),
          /* @__PURE__ */ l.jsx(Go, { "aria-label": `${p("runs.raw")}: ${y + 1}`, value: JSON.stringify(g.raw, null, 2), readOnly: !0, autosize: !0, maxRows: 6 })
        ] })
      ] }) }) }, g.key)) }) }),
      /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
        /* @__PURE__ */ l.jsx(re, { id: "runs-add", size: "xs", variant: "light", disabled: s, onClick: () => {
          const g = Uc(r.rows.length === 0 && r.capture.runs.length === 0 ? r.capture.text : "");
          r.rows.push(g), c(r), i(`[data-run-row="${g.key}"] textarea`);
        }, children: p("runs.add") }),
        /* @__PURE__ */ l.jsx(re, { id: "runs-clear", size: "xs", variant: "light", disabled: s || !r.rows.length, onClick: () => {
          r.rows = [], c(r), i("#runs-add");
        }, children: p("runs.clear") }),
        r.rows.some((g) => !ni(g)) && /* @__PURE__ */ l.jsx(re, { id: "runs-replace", size: "xs", variant: "light", disabled: s, onClick: () => {
          const g = Uc(r.capture.text);
          r.rows = [g], c(r), i(`[data-run-row="${g.key}"] textarea`);
        }, children: p("runs.replace") })
      ] }),
      r.error && /* @__PURE__ */ l.jsx(X, { id: "runs-error", role: "alert", tabIndex: -1, size: "xs", c: "red", children: r.error }),
      (r.error || r.capture.version !== e.capture.version) && /* @__PURE__ */ l.jsx(re, { id: "runs-reload", size: "xs", variant: "light", disabled: r.pending, onClick: () => {
        h();
      }, children: p("runs.reload") }),
      /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
        /* @__PURE__ */ l.jsx(re, { id: "runs-apply", size: "xs", disabled: s || !Kc(r), loading: r.pending, onClick: () => {
          f();
        }, children: p("runs.apply") }),
        /* @__PURE__ */ l.jsx(re, { id: "runs-cancel", size: "xs", variant: "default", disabled: r.pending, onClick: () => {
          e.drafts.delete(o), a(), i("#runs-edit");
        }, children: p("runs.cancel") })
      ] })
    ] }) : /* @__PURE__ */ l.jsx(re, { id: "runs-edit", size: "xs", variant: "light", disabled: e.disabled, onClick: d, children: p("runs.edit") })
  ] }) });
}
let KE = 0;
function GE(e, t) {
  return qe(`text-runs-${++KE}`, e, /* @__PURE__ */ l.jsx(WE, { ...t }));
}
function YE({ assets: e, value: t, disabled: n = !1, onChange: o, onUpload: r }) {
  Ae();
  const [s, a] = v.useState(null), [i, c] = v.useState(t);
  v.useEffect(() => c(t), [t]);
  const d = e.filter((f) => f.mediaType.startsWith("image/")), u = [
    { value: "", label: p("canvas.backgroundImageNone") },
    ...d.map((f) => ({
      value: f.id,
      label: `${f.path.split("/").at(-1) ?? f.path} (${f.mediaType})`
    }))
  ];
  return /* @__PURE__ */ l.jsxs(pe, { gap: "xs", className: "canvas-image-input", children: [
    /* @__PURE__ */ l.jsx(
      So,
      {
        id: "canvas-background-image",
        label: p("canvas.backgroundImage"),
        value: i?.asset ?? "",
        data: u,
        disabled: n,
        onChange: (f) => {
          const h = f.currentTarget.value, m = h ? { asset: h, fit: i?.fit ?? "fill" } : null;
          c(m), o(m);
        }
      }
    ),
    /* @__PURE__ */ l.jsx(
      So,
      {
        id: "canvas-background-image-fit",
        label: p("canvas.backgroundImageFit"),
        value: i?.fit ?? "fill",
        disabled: n || !i,
        data: [
          { value: "fill", label: p("canvas.imageFitFill") },
          { value: "contain", label: p("canvas.imageFitContain") },
          { value: "cover", label: p("canvas.imageFitCover") }
        ],
        onChange: (f) => {
          if (!i) return;
          const h = { ...i, fit: f.currentTarget.value };
          c(h), o(h);
        }
      }
    ),
    /* @__PURE__ */ l.jsxs(je, { align: "end", gap: "xs", children: [
      /* @__PURE__ */ l.jsx(
        ul,
        {
          id: "canvas-background-upload",
          label: p("canvas.backgroundImageUpload"),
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
          children: p("canvas.removeBackgroundImage")
        }
      ) : null
    ] })
  ] });
}
let XE = 0;
function JE(e, t) {
  return qe(
    `canvas-image-${++XE}`,
    e,
    /* @__PURE__ */ l.jsx(YE, { ...t })
  );
}
const ZE = [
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
function QE({ value: e, disabled: t, onChange: n }) {
  return Ae(), /* @__PURE__ */ l.jsx(
    ko.Group,
    {
      id: "canvas-anchor-group",
      name: "canvas-anchor",
      value: e,
      onChange: (o) => n(o),
      children: /* @__PURE__ */ l.jsx(Hn, { cols: 3, className: "canvas-size-anchor-grid", children: ZE.map((o) => /* @__PURE__ */ l.jsx(
        ko,
        {
          value: o.value,
          label: /* @__PURE__ */ l.jsx("span", { title: p(o.key), children: o.glyph }),
          "aria-label": p(o.key),
          disabled: t,
          className: "canvas-anchor"
        },
        o.value
      )) })
    }
  );
}
function e1(e, t, n, o) {
  let r = (i, c) => {
  };
  function s() {
    const [i, c] = v.useState(t), [d, u] = v.useState(n);
    return v.useEffect(() => (r = (f, h) => {
      c(f), u(h);
    }, () => {
      r = () => {
      };
    }), []), /* @__PURE__ */ l.jsx(QE, { value: i, disabled: d, onChange: o });
  }
  const a = qe("canvas-anchor-picker", e, /* @__PURE__ */ l.jsx(s, {}));
  return { setState: (i, c) => r(i, c), destroy: a };
}
function t1(e, t, n, o) {
  const r = o.altKey ? 0.1 : o.shiftKey ? 10 : 1, s = e + Math.trunc(t / 3) * (n.step ?? 1) * r;
  return Math.max(n.min ?? -1 / 0, Math.min(n.max ?? 1 / 0, Number(s.toFixed(6))));
}
function n1(e, t, n, o, r) {
  const s = n.value, a = n.valueAsNumber;
  if (!Number.isFinite(a) || n.disabled || e.button !== 0 || !e.isPrimary) return () => {
  };
  e.preventDefault();
  const i = new AbortController(), c = { signal: i.signal }, d = (h) => {
    i.signal.aborted || (i.abort(), delete t.dataset.scrubbing, t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), !h || !n.isConnected || n.disabled || n.valueAsNumber === a ? n.value = s : r(n.value));
  }, u = () => d(!1), f = (h) => {
    if (h.pointerId !== e.pointerId) return;
    const m = h.clientX - e.clientX;
    n.value = Math.abs(m) < 3 ? s : String(t1(a, m, o, h));
  };
  return t.dataset.scrubbing = "", t.setPointerCapture(e.pointerId), t.addEventListener("pointermove", f, c), t.addEventListener("pointerup", (h) => {
    h.pointerId === e.pointerId && (f(h), d(!0));
  }, c), t.addEventListener("lostpointercapture", u, c), t.addEventListener("pointercancel", u, c), window.addEventListener("blur", u, c), window.addEventListener("keydown", (h) => {
    h.key === "Escape" && (h.preventDefault(), h.stopImmediatePropagation(), u());
  }, { ...c, capture: !0 }), u;
}
const Mr = (e) => typeof e == "function" ? e() : e;
function o1(e) {
  Ae();
  const t = Mr(e.label), n = e.title === void 0 ? void 0 : Mr(e.title), o = v.useRef(e.value), r = v.useRef(null), s = v.useRef(null);
  v.useEffect(() => () => s.current?.(), []);
  const a = (c) => {
    c !== o.current && (o.current = c, e.onCommit(c));
  };
  if (e.options)
    return /* @__PURE__ */ l.jsx(
      So,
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
        data: e.options.map((c) => ({ value: c.value, label: Mr(c.label) })),
        classNames: e.className ? { input: e.className } : void 0,
        onChange: (c) => a(c.currentTarget.value)
      }
    );
  if (e.type === "textarea")
    return /* @__PURE__ */ l.jsx(
      Go,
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
  const i = e.scrub && !e.disabled ? /* @__PURE__ */ l.jsx(
    "span",
    {
      className: "scrub-label",
      "data-scrub": e.id,
      title: p("properties.scrub"),
      onPointerDown: (c) => {
        !r.current || !e.scrub || (s.current?.(), s.current = n1(c.nativeEvent, c.currentTarget, r.current, e.scrub, a));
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
function r1(e) {
  Ae();
  const t = Mr(e.label), n = e.title === void 0 ? void 0 : Mr(e.title), o = /* @__PURE__ */ l.jsx(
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
      leftSection: e.icon ? /* @__PURE__ */ l.jsx("i", { className: `ph ${e.icon}`, "aria-hidden": "true" }) : void 0,
      onClick: e.onClick,
      children: /* @__PURE__ */ l.jsx("span", { className: e.iconOnly ? "sr-only" : "toolbar-label", children: t })
    }
  );
  return e.tooltip ? /* @__PURE__ */ l.jsx(lr, { label: t, openDelay: 350, position: "bottom", withArrow: !0, children: o }) : o;
}
let hu = 0;
function s1(e) {
  Ae();
  const [t, n] = v.useState(e.checked);
  return v.useEffect(() => {
    n(e.checked);
  }, [e.checked]), /* @__PURE__ */ l.jsx(
    jn,
    {
      id: e.id,
      label: Mr(e.label),
      checked: t,
      disabled: e.disabled,
      classNames: e.className ? { input: e.className } : void 0,
      onChange: (o) => {
        n(o.currentTarget.checked), e.onChange(o.currentTarget.checked);
      }
    }
  );
}
function Is(e, t) {
  return qe(`inspector-checkbox-${++hu}`, e, /* @__PURE__ */ l.jsx(s1, { ...t }));
}
function Mt(e, t) {
  return qe(`inspector-field-${++hu}`, e, /* @__PURE__ */ l.jsx(o1, { ...t }));
}
function ct(e, t) {
  return qe(`inspector-button-${++hu}`, e, /* @__PURE__ */ l.jsx(r1, { ...t }));
}
const vp = {
  brightness: "brightness(1.45)",
  contrast: "contrast(2)",
  saturation: "saturate(0.1)",
  blur: "blur(2px)",
  dropShadow: "drop-shadow(3px 4px 2px #172033aa)",
  hueRotate: "hue-rotate(135deg)",
  invert: "invert(1)",
  grain: "none"
};
function yp({ blend: e = "normal", effect: t }) {
  return /* @__PURE__ */ l.jsxs("div", { "aria-hidden": "true", style: {
    width: "100%",
    height: 38,
    position: "relative",
    isolation: "isolate",
    borderRadius: 4,
    background: "linear-gradient(115deg,#273760 0%,#488bc5 52%,#c9e6d7 100%)",
    filter: t && t !== "dropShadow" ? vp[t] : void 0
  }, children: [
    /* @__PURE__ */ l.jsx("div", { style: {
      position: "absolute",
      inset: "10% 18%",
      borderRadius: "100% 20% 85% 20%",
      background: "linear-gradient(135deg,#ffd25c,#dc3952)",
      mixBlendMode: e,
      filter: t === "dropShadow" ? vp.dropShadow : void 0
    } }),
    t === "grain" && /* @__PURE__ */ l.jsx("div", { style: {
      position: "absolute",
      inset: 0,
      background: "radial-gradient(#fff9 15%, transparent 36%) 0 0/3px 3px, radial-gradient(#0008 12%, transparent 35%) 0 0/5px 5px"
    } })
  ] });
}
function a1(e) {
  Ae();
  const [t, n] = v.useState(!1), o = p(e.kind === "blend" ? "blend.preview" : "effects.preview");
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
          re,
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
        /* @__PURE__ */ l.jsx(Wt.Dropdown, { "aria-label": o, children: /* @__PURE__ */ l.jsxs(In.Autosize, { mah: "min(25rem, 65dvh)", children: [
          e.kind === "effects" && /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", mb: "xs", children: p("effects.sampleHint") }),
          /* @__PURE__ */ l.jsx(Hn, { cols: 3, spacing: 4, children: (e.kind === "blend" ? lh : Rs).map((r) => {
            const s = e.kind === "blend" ? p(`blend.${r}`) : p(`effects.${r}`);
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
                  e.kind === "blend" ? /* @__PURE__ */ l.jsx(yp, { blend: r }) : /* @__PURE__ */ l.jsx(yp, { effect: r }),
                  /* @__PURE__ */ l.jsx(X, { component: "span", size: "xs", style: { overflowWrap: "anywhere" }, children: s })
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
let i1 = 0;
function Lv(e, t) {
  const n = document.createElement("div");
  return e.append(n), qe(`appearance-${++i1}`, n, /* @__PURE__ */ l.jsx(a1, { ...t }));
}
function l1({ state: e, onClose: t }) {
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
      children: /* @__PURE__ */ l.jsx(pe, { gap: 4, children: e.items.map((o, r) => o.kind === "separator" ? /* @__PURE__ */ l.jsx(dl, { role: "separator" }, `separator-${r}`) : /* @__PURE__ */ l.jsx(
        re,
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
          children: p(o.key)
        },
        `${o.key}-${r}`
      )) })
    }
  );
}
function c1(e) {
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
    }), []), /* @__PURE__ */ l.jsx(l1, { state: a, onClose: () => o({ ...n, open: !1 }) });
  }
  const s = qe("context-menu", e, /* @__PURE__ */ l.jsx(r, {}));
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
const lo = 200, Dv = "assemblash-home-v1";
function d1() {
  try {
    const e = JSON.parse(localStorage.getItem(Dv) ?? "null");
    return { sort: e?.sort === "name" ? "name" : "modified", templatesOnly: e?.templatesOnly === !0 };
  } catch {
    return { sort: "modified", templatesOnly: !1 };
  }
}
function mu(e) {
  return JSON.stringify([e.projects, e.unreadable]);
}
class u1 {
  state = {
    visible: !1,
    ...d1(),
    query: "",
    limit: lo,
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
    const n = t?.projects.some((o) => jc(o) === null);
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
    if (this.scrollTop = 0, this.update({ ...t, limit: lo }), t.sort !== void 0 || t.templatesOnly !== void 0) {
      const { sort: n, templatesOnly: o } = this.state;
      try {
        localStorage.setItem(Dv, JSON.stringify({ sort: n, templatesOnly: o }));
      } catch {
      }
    }
    this.refresh();
  }
  showMore() {
    this.update({ limit: this.state.limit + lo }), this.refresh();
  }
  /** Reuse the unfiltered workspace list for the default view. It has one
   * extra row so Show more does not require a separate count request. */
  async refresh(t, n = !1) {
    if (!this.state.visible || n && this.request) return;
    this.request?.abort();
    const o = new AbortController();
    this.request = o, n || this.update({ loading: !0, error: null });
    const { query: r, sort: s, templatesOnly: a, limit: i } = this.state, c = t && !r.trim() && s === "modified" && !a && (i === lo || t.projects.length < lo + 1);
    try {
      const d = c ? t : await Ki(r.trim(), i + 1, {
        sort: s,
        templatesOnly: a,
        signal: o.signal
      });
      if (o.signal.aborted) return;
      const u = mu(d), f = d.projects.length > i;
      if (u === this.key && f === this.state.more && this.state.list?.projects.length === Math.min(i, d.projects.length)) {
        (this.state.loading || this.state.error) && this.update({ loading: !1, error: null });
        return;
      }
      this.key = u;
      const h = d.projects.length > 0 ? d.projects.some((m) => jc(m) === null) : this.state.legacy;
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
class $v {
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
        const o = hi(t.source, n.signal).then((r) => {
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
function f1(e) {
  return e ? e.consent === null ? p("home.ask") : e.consent === "off" ? p("home.off") : e.latest ? e.newer ? p("home.newer", { version: e.latest }) : p("home.current") : p("home.unchecked") : p("home.unavailable");
}
function p1({ host: e, first: t }) {
  Ae();
  const { agents: n, update: o, fontCount: r, defaultPack: s } = aw(), a = (i) => i === null ? p("home.unavailable") : ge(i);
  return /* @__PURE__ */ l.jsxs("aside", { className: "home-workspace", "aria-labelledby": "home-workspace-title", children: [
    /* @__PURE__ */ l.jsx("h2", { id: "home-workspace-title", children: p("home.workspace") }),
    /* @__PURE__ */ l.jsxs("dl", { children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsxs("dt", { children: [
          nt("robot"),
          p("home.agents")
        ] }),
        /* @__PURE__ */ l.jsx("dd", { id: "home-agents", children: a(n) })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsxs("dt", { children: [
          nt("text-aa"),
          p("home.families")
        ] }),
        /* @__PURE__ */ l.jsx("dd", { id: "home-fonts", children: a(r) })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsxs("dt", { children: [
          nt("arrows-clockwise"),
          p("home.updates")
        ] }),
        /* @__PURE__ */ l.jsx("dd", { id: "home-updates", children: f1(o) })
      ] })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-connect", children: [
      t && /* @__PURE__ */ l.jsx("p", { children: p("home.mcpHelp") }),
      /* @__PURE__ */ l.jsx(re, { id: "home-copy", type: "button", variant: "default", leftSection: nt("copy"), onClick: e.copyConfig, children: p("home.copy") }),
      /* @__PURE__ */ l.jsx(re, { id: "home-connect", type: "button", variant: "subtle", color: "gray", onClick: e.agents, children: p("home.connect") })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-font-actions", children: [
      r === 0 && s && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
        /* @__PURE__ */ l.jsx("p", { children: p("fonts.noneInstalled") }),
        /* @__PURE__ */ l.jsx(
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
            children: s.installing ? p("fonts.installingDefault") : p("fonts.installDefaultPack")
          }
        ),
        /* @__PURE__ */ l.jsx("small", { className: s.error ? "home-error" : "", children: s.description })
      ] }),
      /* @__PURE__ */ l.jsx(re, { id: "home-manage-fonts", type: "button", color: "gray", variant: "subtle", onClick: e.fonts, children: p("home.manageFonts") })
    ] })
  ] });
}
function h1({ host: e }) {
  return /* @__PURE__ */ l.jsxs("section", { className: "home-start", "aria-labelledby": "home-start-title", children: [
    /* @__PURE__ */ l.jsx("h2", { id: "home-start-title", children: p("home.quickStart") }),
    /* @__PURE__ */ l.jsx("div", { className: "home-presets", children: NC.map(({ id: t, preset: n, label: o }) => /* @__PURE__ */ l.jsxs(
      Pn,
      {
        type: "button",
        className: "home-preset",
        "data-preset": t,
        onClick: () => e.create(n),
        children: [
          /* @__PURE__ */ l.jsx("span", { className: "home-format", "aria-hidden": "true", children: n ? /* @__PURE__ */ l.jsx("span", { style: { aspectRatio: `${n.width} / ${n.height}` } }) : nt("sliders-horizontal") }),
          /* @__PURE__ */ l.jsxs("span", { children: [
            /* @__PURE__ */ l.jsx("strong", { children: p(o) }),
            /* @__PURE__ */ l.jsx("small", { children: n ? `${n.width} × ${n.height} px` : p("home.dimensions") })
          ] })
        ]
      },
      t
    )) })
  ] });
}
const m1 = v.memo(function({ project: t, host: n, thumbnails: o, date: r, disambiguate: s }) {
  Ae();
  const { id: a, width: i, height: c, layers: d, modifiedMs: u, version: f, documentId: h } = t, m = t.name || a, g = u == null ? null : new Date(u), y = s && m !== a ? `${m} (${a})` : m, x = v.useRef(null), [w, C] = v.useState(!1), [j, k] = v.useState(!1);
  v.useEffect(() => {
    w && k(!0);
  }, [w]);
  const [N, L] = v.useState(!1), O = p("home.actions", { name: y }), T = jc(t);
  v.useLayoutEffect(() => {
    if (x.current && T) return o.watch(x.current, a, T);
  }, [o, T, a, h, f, u, i, c]);
  const D = () => n.duplicate(a, t.name ?? null), M = () => n.export(a), B = () => n.open(a), z = () => n.remove(a, t.name ?? null), _ = /* @__PURE__ */ l.jsx(
    yn,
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
      children: nt("dots-three")
    }
  );
  return /* @__PURE__ */ l.jsxs(
    "article",
    {
      className: "home-card",
      "data-home-project": a,
      onPointerEnter: ($) => L($.pointerType === "mouse"),
      onPointerLeave: () => L(!1),
      children: [
        /* @__PURE__ */ l.jsxs(Pn, { type: "button", className: "home-open", title: y, "aria-label": p("home.open", { name: y }), onClick: B, children: [
          /* @__PURE__ */ l.jsxs("span", { className: "home-preview", children: [
            nt("image-square"),
            /* @__PURE__ */ l.jsx("img", { ref: x, alt: "", decoding: "async" })
          ] }),
          /* @__PURE__ */ l.jsxs("span", { className: "home-caption", children: [
            /* @__PURE__ */ l.jsx("strong", { children: y }),
            /* @__PURE__ */ l.jsxs("span", { className: "home-meta", children: [
              i !== void 0 && c !== void 0 && /* @__PURE__ */ l.jsxs("span", { children: [
                ge(i),
                " × ",
                ge(c),
                " px"
              ] }),
              /* @__PURE__ */ l.jsx("span", { children: Ke("projects.layerCount", d) })
            ] }),
            g && Number.isFinite(g.valueOf()) && /* @__PURE__ */ l.jsx("time", { dateTime: g.toISOString(), children: r.format(g) })
          ] })
        ] }),
        N && /* @__PURE__ */ l.jsx("div", { className: "home-quick", children: /* @__PURE__ */ l.jsx(yn.Group, { "aria-label": O, children: [
          ["open", "folder-open", p("projects.openLabel"), B],
          ["duplicate", "copy", p("home.duplicate"), D],
          ["export", "export", p("export.openButton"), M],
          ["delete", "trash", p("common.delete"), z]
        ].map(([$, V, R, E]) => /* @__PURE__ */ l.jsx(
          yn,
          {
            "data-home-quick": $,
            type: "button",
            tabIndex: -1,
            title: R,
            "aria-label": R,
            variant: "default",
            size: 32,
            onClick: E,
            children: nt(V)
          },
          $
        )) }) }),
        t.isTemplate && /* @__PURE__ */ l.jsx(
          re,
          {
            className: "home-use-template",
            type: "button",
            size: "compact-xs",
            variant: "default",
            onClick: D,
            leftSection: nt("copy"),
            children: p("home.useTemplate")
          }
        ),
        /* @__PURE__ */ l.jsx("div", { className: "home-actions", children: w ? /* @__PURE__ */ l.jsxs($n, { position: "bottom-end", shadow: "md", opened: j, onChange: k, withinPortal: !0, returnFocus: !0, children: [
          /* @__PURE__ */ l.jsx($n.Target, { children: _ }),
          /* @__PURE__ */ l.jsxs($n.Dropdown, { children: [
            /* @__PURE__ */ l.jsx($n.Item, { "data-home-action": "open", leftSection: nt("folder-open"), onClick: B, children: p("projects.openLabel") }),
            /* @__PURE__ */ l.jsx($n.Item, { "data-home-action": "duplicate", leftSection: nt("copy"), onClick: D, children: p("home.duplicate") }),
            /* @__PURE__ */ l.jsx($n.Item, { "data-home-action": "rename", leftSection: nt("pencil-simple"), onClick: () => n.rename(a, t.name ?? null), children: p("projects.rename") }),
            /* @__PURE__ */ l.jsx($n.Item, { "data-home-action": "export", leftSection: nt("export"), onClick: M, children: p("export.openButton") }),
            /* @__PURE__ */ l.jsx($n.Divider, {}),
            /* @__PURE__ */ l.jsx($n.Item, { "data-home-action": "delete", leftSection: nt("trash"), color: "red", onClick: z, children: p("common.delete") })
          ] })
        ] }) : _ })
      ]
    }
  );
});
function g1({ model: e, host: t, thumbnails: n, root: o }) {
  Ae();
  const r = v.useSyncExternalStore(e.subscribe, e.snapshot), { visible: s, query: a, sort: i, templatesOnly: c, list: d, more: u, loading: f, error: h, legacy: m } = r, g = v.useRef(!0), y = xo(), x = v.useMemo(() => new Intl.DateTimeFormat(
    y === "pseudo" ? "en" : y,
    { dateStyle: "medium", timeStyle: "short" }
  ), [y]), w = v.useMemo(() => {
    const N = /* @__PURE__ */ new Set(), L = /* @__PURE__ */ new Set();
    for (const O of d?.projects ?? []) {
      const T = O.name || O.id;
      N.has(T) && L.add(T), N.add(T);
    }
    return L;
  }, [d]);
  if (v.useLayoutEffect(() => {
    if (!s) return;
    g.current || (o.scrollTop = e.scrollTop), g.current = !1;
    const N = () => {
      e.scrollTop = o.scrollTop;
    };
    return o.addEventListener("scroll", N), () => o.removeEventListener("scroll", N);
  }, [s, e, o, a, i, c]), !s) return null;
  const C = d !== null && !d.projects.length && !d.unreadable.length && !h && !f, j = C && !a.trim() && !c, k = !!a.trim() || c;
  return /* @__PURE__ */ l.jsxs("div", { className: "home-content", "data-first-use": j || void 0, children: [
    /* @__PURE__ */ l.jsxs("header", { className: "home-heading", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx("h1", { children: j ? p("home.welcome") : p("home.title") }),
        j && /* @__PURE__ */ l.jsx("p", { children: p("home.welcomeHelp") })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "home-heading-actions", children: [
        /* @__PURE__ */ l.jsx(TE, {}),
        /* @__PURE__ */ l.jsx(
          re,
          {
            id: "empty-create",
            type: "button",
            className: "button button-primary",
            variant: "filled",
            leftSection: nt("plus"),
            onClick: () => t.create(null),
            children: p("editor.createProject")
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ l.jsx(h1, { host: t }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-columns", children: [
      /* @__PURE__ */ l.jsxs("section", { className: "home-gallery", "aria-labelledby": "home-projects-title", "aria-busy": f, children: [
        /* @__PURE__ */ l.jsxs("div", { className: "home-toolbar", children: [
          /* @__PURE__ */ l.jsx("h2", { id: "home-projects-title", children: p("home.projects") }),
          /* @__PURE__ */ l.jsx(
            Qe,
            {
              id: "home-search",
              type: "search",
              autoComplete: "off",
              leftSection: nt("magnifying-glass"),
              placeholder: p("home.search"),
              "aria-label": p("home.search"),
              value: a,
              onChange: (N) => e.setQuery({ query: N.currentTarget.value })
            }
          ),
          !m && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
            /* @__PURE__ */ l.jsx(
              re,
              {
                id: "home-templates",
                type: "button",
                variant: c ? "light" : "default",
                "aria-pressed": c,
                leftSection: nt(c ? "check" : "squares-four"),
                onClick: () => e.setQuery({ templatesOnly: !c }),
                children: p("home.filter")
              }
            ),
            /* @__PURE__ */ l.jsx(
              So,
              {
                id: "home-sort",
                "aria-label": p("home.sort"),
                value: i,
                data: [{ value: "modified", label: p("home.modified") }, { value: "name", label: p("home.name") }],
                onChange: (N) => e.setQuery({ sort: N.currentTarget.value === "name" ? "name" : "modified" })
              }
            )
          ] })
        ] }),
        f && /* @__PURE__ */ l.jsx("p", { className: "home-loading", role: "status", children: p("home.loading") }),
        h && /* @__PURE__ */ l.jsxs("div", { role: "alert", className: "home-message home-error", children: [
          /* @__PURE__ */ l.jsx("p", { children: p("home.failed", { reason: h }) }),
          /* @__PURE__ */ l.jsx(re, { type: "button", variant: "default", onClick: () => {
            e.refresh();
          }, children: p("home.retry") })
        ] }),
        C && /* @__PURE__ */ l.jsxs("div", { className: "home-message", children: [
          nt(k ? "magnifying-glass" : "folder-open"),
          /* @__PURE__ */ l.jsx("p", { children: k ? p("home.noResults") : p("home.empty") }),
          k && /* @__PURE__ */ l.jsx(
            re,
            {
              id: "home-clear",
              type: "button",
              variant: "default",
              onClick: () => e.setQuery({ query: "", templatesOnly: !1 }),
              children: p("home.clear")
            }
          )
        ] }),
        /* @__PURE__ */ l.jsxs("div", { className: "home-grid", children: [
          d?.unreadable.map(({ id: N, reason: L }) => /* @__PURE__ */ l.jsxs("article", { className: "home-card home-unreadable", "data-home-unreadable": N, "aria-disabled": "true", children: [
            nt("warning-circle"),
            /* @__PURE__ */ l.jsx("strong", { children: N }),
            /* @__PURE__ */ l.jsx("span", { children: p("projects.unreadable") }),
            /* @__PURE__ */ l.jsx("small", { children: L })
          ] }, N)),
          d?.projects.map((N) => /* @__PURE__ */ l.jsx(
            m1,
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
        u && /* @__PURE__ */ l.jsx(
          re,
          {
            type: "button",
            id: "home-more",
            variant: "default",
            disabled: f,
            onClick: () => e.showMore(),
            children: p("home.more")
          }
        )
      ] }),
      /* @__PURE__ */ l.jsx(p1, { host: t, first: j })
    ] })
  ] });
}
function v1(e) {
  qe("studio-home", e.root, /* @__PURE__ */ l.jsx(g1, { ...e }));
}
function bp(e, t, n) {
  let o = -1, r = -1;
  for (const s of e) {
    if (s.y >= n) break;
    s.y + s.height <= t || (o < 0 && (o = s.index), r = s.index);
  }
  return o < 0 ? null : { first: o, last: r };
}
function y1(e, t) {
  if (!e.length) return null;
  const n = t.y, o = t.y + t.height, r = bp(e, n, o), s = (f) => {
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
  const i = e.length - 1, c = e.findIndex((f) => f.y >= o), d = r ? { first: Math.max(0, r.first - 1), last: Math.min(i, r.last + 1) } : c < 0 ? { first: i, last: i } : { first: Math.max(0, c - 1), last: c }, u = bp(e, n - t.height, o + t.height) ?? d;
  return {
    visible: a,
    near: d,
    mounted: { first: Math.min(d.first, u.first), last: Math.max(d.last, u.last) }
  };
}
function Ov(e, t, n) {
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
function b1(e) {
  const { view: t, window: n, density: o } = e, r = e.zoom * o, s = t.y + t.height / 2, a = ({ slot: u }) => Math.max(0, u.y - s, s - u.y - u.height), i = (u, f) => f !== null && u.index >= f.first && u.index <= f.last, c = [...e.pages].sort((u, f) => a(u) - a(f) || u.slot.index - f.slot.index), d = [[], [], [], []];
  for (const u of c) {
    const { slot: f, shown: h } = u, m = i(f, n.visible);
    if (!m && !i(f, n.near)) continue;
    const g = Jg(u, r), y = { pageId: u.pageId, scale: g, region: null, idle: !m && !e.moving }, x = h.current && h.scale !== null;
    if (e.moving) {
      h.scale === null && d[m ? 0 : 3].push(y);
      continue;
    }
    if (!m) {
      (!x || h.scale !== g) && d[3].push(y);
      continue;
    }
    if (x || d[0].push(y), e.regions && Zg(g, r)) {
      const w = Ov(u, f, t), C = w && ev(u, w, r, Math.round(e.margin * o));
      w && C && !h.sharp(C, w) && d[1].push({ pageId: u.pageId, scale: C.scale, region: C, idle: !1 });
    }
    x && h.scale !== g && d[h.scale < g ? 1 : 2].push(y);
  }
  return d.flat();
}
const w1 = 2;
class x1 {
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
      if (t.idle ? this.running.size > 0 || !this.quiet() : this.running.size >= w1) break;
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
const Hs = [500, 1e3, 2e3, 4e3, 8e3], j1 = 100;
class S1 {
  failures = /* @__PURE__ */ new Map();
  /** Records a failed request. Returns the time of the next try, or null for none. */
  failed(t, n, o, r) {
    const s = (this.failures.get(t)?.count ?? 0) + 1;
    this.failures.delete(t), this.failures.set(t, { page: n, count: s, at: o + (Hs[s - 1] ?? 0), final: r });
    for (const a of this.failures.keys()) {
      if (this.failures.size <= j1) break;
      this.failures.delete(a);
    }
    return this.next(t);
  }
  /** When a request can be sent: 0 for one that has not failed, null for never. */
  next(t) {
    const n = this.failures.get(t);
    return n ? n.final || n.count > Hs.length ? null : n.at : 0;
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
const k1 = 64 * 1024 * 1024;
class C1 {
  entries = /* @__PURE__ */ new Map();
  pages = /* @__PURE__ */ new Map();
  limit;
  createUrl;
  revokeUrl;
  total = 0;
  names = 0;
  constructor(t = {}) {
    this.limit = t.limit ?? k1, this.createUrl = t.createUrl ?? ((n) => URL.createObjectURL(n)), this.revokeUrl = t.revokeUrl ?? ((n) => URL.revokeObjectURL(n));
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
const E1 = 132, N1 = 96;
function za(e, t, n, o) {
  const r = document.createElement("button");
  r.type = "button", r.className = `page-stack-button ${e}`;
  const s = document.createElement("i");
  return s.className = `ph ${t}`, s.setAttribute("aria-hidden", "true"), r.append(s), o && r.append(o), r.addEventListener("click", (a) => {
    a.stopPropagation(), n();
  }), r;
}
function ws(e, t) {
  e.title !== t && (e.title = t, e.setAttribute("aria-label", t));
}
function Fa(e, t, n, o, r) {
  e.style.left = `${t}px`, e.style.top = `${n}px`, o !== void 0 && (e.style.width = `${o}px`), r !== void 0 && (e.style.height = `${r}px`);
}
class mn {
  constructor(t, n) {
    this.root = t, this.host = n, this.queue = new x1({
      quiet: () => !n.loading() && this.viewNow?.moving === !1,
      onIdle: () => this.drawState()
    }), this.add = za("page-add-below", "ph-plus", () => n.addAt(this.layoutNow?.stack.slots.length ?? 0), " ");
  }
  root;
  host;
  store = new C1();
  queue;
  mounted = /* @__PURE__ */ new Map();
  add;
  layoutNow = null;
  viewNow = null;
  retries = new S1();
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
    ws(this.add, this.host.text("addTitle", 0));
    const r = this.host.text("add", 0);
    this.add.lastChild.textContent !== r && (this.add.lastChild.textContent = r);
    const s = t.stack.slots[t.stack.slots.length - 1], a = Math.max(140, s?.width ?? t.width);
    Fa(this.add, (t.width - a) / 2, t.stack.addY, a);
  }
  /**
   * States the pages that a project has now. With `listed` they are its page
   * list: each other page of the project is gone and gives its pictures back.
   */
  note(t, n, o, r) {
    const s = /* @__PURE__ */ new Set();
    for (const i of n) {
      const c = mn.key(t, i.pageId);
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
    const r = y1(o, t.rect);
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
      d && !c.inView && this.retries.seen(mn.key(n.project, c.pageId)), c.inView = d;
    }
    (i || [...this.mounted.values()].some((c) => this.hasActions(c) && !c.actions.parentElement)) && this.order(), this.request(n, t, r);
  }
  /** The stored pixels of a page as it is now, or newer than its page list: the URL and the scale, or null. */
  held(t, n, o) {
    const r = mn.key(t, n), s = this.store.best(r, o), a = this.store.content(r);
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
    return t.name === null || t.slot.width >= E1;
  }
  mount(t, n) {
    const { pageId: o } = t, r = () => this.mounted.get(o)?.slot.index ?? t.index, s = n.stack.slots.length, a = o === n.active;
    let i = null;
    s > 1 && (i = document.createElement("div"), i.className = a ? "page-name active" : "page-name");
    const c = document.createElement("div");
    c.className = "page-actions";
    const d = za("page-duplicate", "ph-copy", () => this.host.duplicate(o)), u = za("page-add-after", "ph-plus", () => this.host.addAt(r() + 1));
    c.append(d, u);
    const f = t.index < s - 1 ? za("page-insert", "ph-plus", () => this.host.addAt(r() + 1)) : null;
    let h = null;
    a || (h = document.createElement("button"), h.type = "button", h.className = "page-ghost", h.dataset.pageId = o, h.addEventListener("click", (g) => {
      g.stopPropagation(), this.host.show(o);
    }));
    const m = { pageId: o, name: i, actions: c, duplicate: d, addAfter: u, insert: f, ghost: h, base: null, region: null, loading: null, slot: t, inView: !1 };
    this.mounted.set(o, m), this.position(m, t);
  }
  position(t, n) {
    const o = this.layoutNow, r = n.y - 34 - (n.pageId === o.active ? o.labelRise : 0);
    t.slot = n;
    const s = n.index + 1;
    if (t.name) {
      const a = this.host.text("name", s);
      t.name.textContent !== a && (t.name.textContent = a), Fa(t.name, n.x, r);
    }
    this.hasActions(t) || t.actions.remove(), ws(t.duplicate, this.host.text("duplicate", s)), ws(t.addAfter, this.host.text("addAfter", s)), t.actions.style.top = `${r}px`, t.actions.style.right = `${o.width - n.x - n.width}px`, t.insert && (ws(t.insert, this.host.text("insert", s)), Fa(t.insert, o.width / 2 - 12, n.y + n.height + 8)), t.ghost && (ws(t.ghost, this.host.text("show", s)), Fa(t.ghost, n.x, n.y, n.width, n.height));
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
      const f = a.get(u.pageId);
      if (!u.ghost || !f) continue;
      const h = mn.key(r, u.pageId);
      this.showStored(u, h, n);
      const m = this.store.content(h), g = (y) => y !== null && y.content === m;
      s.push({
        pageId: u.pageId,
        width: f.width,
        height: f.height,
        slot: u.slot,
        shown: {
          scale: u.base?.scale ?? null,
          current: g(u.base),
          sharp: (y, x) => g(u.region) && Math.abs(u.region.scale - y.scale) <= y.scale * 1e-9 && tv(u.region.region, x, f, 0.5 / y.scale)
        }
      }), u.region && !n.moving && !Ov(f, u.slot, n.rect) && this.dropRegion(u);
    }
    const i = b1({
      pages: s,
      window: o,
      view: n.rect,
      zoom: n.zoom,
      density: n.density,
      moving: n.moving,
      regions: this.host.regions(),
      margin: N1
    }), c = [], d = Date.now();
    for (const u of i) {
      const f = a.get(u.pageId), h = mn.key(r, u.pageId), m = this.store.content(h);
      if (m === null) continue;
      const { region: g, scale: y } = u, x = [h, m, y, ...g ? [g.x, g.y, g.w, g.h] : []].join(`
`), w = this.retries.next(x);
      if (w !== null) {
        if (w > d) {
          this.lookAgain(w);
          continue;
        }
        c.push({
          key: x,
          idle: u.idle,
          run: async (C) => {
            let j;
            try {
              j = await this.host.fetch(r, f, y, g, C);
            } catch (N) {
              if (C.aborted) return;
              const L = this.retries.failed(x, h, Date.now(), this.host.refused(N));
              L !== null && this.lookAgain(L);
              return;
            }
            if (C.aborted) return;
            const k = this.store.answered(h, m, j.revision);
            j.revision !== null && k !== null && k !== this.store.content(h) && this.host.outdated(r), k !== null && (g ? await this.showRegion(u.pageId, h, k, g, j.blob, C) : this.store.put(h, k, y, j.blob) !== null && this.arrived(u.pageId, h));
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
    o?.ghost && this.viewNow && this.layoutNow && n === mn.key(this.layoutNow.project, t) && this.showStored(o, n, this.viewNow);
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
    const d = { image: c, content: a.content, scale: a.scale }, u = () => {
      t.loading = null, t.base?.image.remove(), t.base = d, t.ghost.prepend(c), this.matchRegion(t);
    };
    if (!i || c.complete) {
      u();
      return;
    }
    c.decode().then(() => !0, () => !1).then((f) => {
      t.loading !== a.url || this.mounted.get(t.pageId) !== t || (f ? u() : t.loading = null);
    });
  }
  async showRegion(t, n, o, r, s, a) {
    const i = URL.createObjectURL(s), c = document.createElement("img");
    c.className = "page-region", c.alt = "", c.draggable = !1, c.src = i;
    const d = await c.decode().then(() => !0, () => !1), u = this.mounted.get(t), f = this.layoutNow?.pages.find((h) => h.pageId === t);
    if (!d || a.aborted || !u?.ghost || !f || !this.store.usable(n, o)) {
      URL.revokeObjectURL(i);
      return;
    }
    c.style.left = `${r.x / f.width * 100}%`, c.style.top = `${r.y / f.height * 100}%`, c.style.width = `${r.w / f.width * 100}%`, c.style.height = `${r.h / f.height * 100}%`, c.dataset.scale = String(r.scale), this.dropRegion(u), u.region = { image: c, content: o, scale: r.scale, region: r, url: i }, u.ghost.append(c), this.matchRegion(u);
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
const P1 = {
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
}, T1 = {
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
function M1({ title: e, initiallyOpen: t, bodyElement: n }) {
  Ae();
  const o = `section-${e}`, [r, s] = v.useState(() => {
    const c = ks(o);
    return c === "open" || c !== "closed" && t ? e : null;
  }), a = P1[e], i = a ? p(a) : e;
  return /* @__PURE__ */ l.jsx(
    De,
    {
      value: r,
      onChange: (c) => {
        s(c), os(o, c ? "open" : "closed");
      },
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "dock-accordion",
      classNames: { item: "dock-section", control: "dock-section-control", panel: "dock-section-panel", content: "dock-section-content" },
      children: /* @__PURE__ */ l.jsxs(De.Item, { value: e, children: [
        /* @__PURE__ */ l.jsx(De.Control, { children: /* @__PURE__ */ l.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsx("span", { className: "dock-section-icon", children: /* @__PURE__ */ l.jsx("i", { className: `ph ${T1[e] ?? "ph-sliders-horizontal"}`, "aria-hidden": "true" }) }),
          /* @__PURE__ */ l.jsx(X, { component: "span", className: "dock-section-heading", children: i })
        ] }) }),
        /* @__PURE__ */ l.jsx(De.Panel, { children: /* @__PURE__ */ l.jsx("div", { ref: (c) => {
          c && n.parentElement !== c && c.append(n);
        } }) })
      ] })
    }
  );
}
let R1 = 0;
function I1(e, t, n) {
  const o = document.createElement("div");
  o.className = "dock-section-host", e.append(o);
  const r = document.createElement("div");
  r.className = "dock-section-body";
  const s = `inspector-section-${++R1}`, a = qe(
    s,
    o,
    /* @__PURE__ */ l.jsx(M1, { title: t, initiallyOpen: n, bodyElement: r })
  );
  return {
    body: r,
    destroy() {
      a(), o.remove();
    }
  };
}
const A1 = Bi().catch((e) => ({ error: e })), L1 = ch().catch(() => null), D1 = iw();
function gu(e) {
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
let b = gu(null);
function vu(e) {
  return {
    state: gu(e),
    layerQuery: "",
    historySnapshot: null,
    activeDock: "layers",
    templateDraft: null,
    canvasDrafts: /* @__PURE__ */ new Map(),
    thumbnailRevision: 0
  };
}
const de = new JC(), Lt = new EC(), Hr = /* @__PURE__ */ new Map(), qn = [];
let Gc = 0;
Lt.onSettled = (e) => {
  !e.ok && !e.superseded && Gc++, qn.push({
    label: e.label,
    ok: e.ok,
    superseded: e.superseded,
    at: performance.now() - e.waitedMs,
    waitedMs: e.waitedMs,
    ranMs: e.ranMs,
    previewSettledAt: null
  }), qn.length > 50 && qn.shift(), Bv();
};
function Yc(e, t) {
  hw(e, t);
}
let Xc = !1, qs = !1, zv = 0, Fv = 0;
function _v() {
  qs = !0, Fv = zv;
}
let _a = null;
Lt.onActiveChange = (e, t) => {
  e && !Xc && (qs = !1, t || (_a = Qu() === "error" ? ef() : null)), Xc = e, !t && (e ? (qs || lw("info"), Yc("ph-circle-notch", "save.working")) : Qu() !== "error" && (_a !== null && ef() === _a && he(""), _a = null, Yc("ph-check-circle", "save.allChangesSaved")));
};
function $1() {
  for (let e = qn.length - 1; e >= 0; e--) {
    const t = qn[e];
    if (t && t.previewSettledAt === null) {
      t.previewSettledAt = performance.now();
      break;
    }
  }
  Bv();
}
const O1 = new URLSearchParams(window.location.search).has("perf");
window.__assemblashPerf = qn;
function Bv() {
  if (!O1) return;
  let e = document.getElementById("assemblash-perf");
  e || (e = document.createElement("div"), e.id = "assemblash-perf", e.setAttribute(
    "style",
    "position:fixed;bottom:8px;left:8px;z-index:9999;font:11px/1.5 ui-monospace,monospace;background:rgba(0,0,0,.82);color:#eee;padding:6px 9px;border-radius:6px;pointer-events:none;white-space:pre"
  ), document.body.append(e));
  const t = qn[qn.length - 1], n = t && t.previewSettledAt !== null ? `${Math.round(t.previewSettledAt - t.at)}ms` : "…";
  e.textContent = t ? `${t.label}: waited ${t.waitedMs}ms, ran ${t.ranMs ?? "–"}ms, settled ${n}
queue ${Lt.size}, records ${qn.length}` : "no interactions yet";
}
const yu = "#3366cc";
function z1(e) {
  return typeof e == "string" ? e : null;
}
const Vv = "#111111", Hv = 2, F1 = ["rect", "ellipse"];
function _1(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.shape;
    if (typeof n == "string") return n;
  }
  return null;
}
function wp(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
function B1(e) {
  if (e.type !== "image") return null;
  const t = e.crop;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t, o = n.x, r = n.y, s = n.width, a = n.height;
    if (typeof o == "number" && typeof r == "number" && typeof s == "number" && typeof a == "number")
      return { x: o, y: r, width: s, height: a };
  }
  return null;
}
function V1(e) {
  return e.type !== "image" && e.type !== "svg" ? null : (b.document?.assets ?? []).find((t) => t.id === e.asset) ?? null;
}
let Vt = null, bu = 0, bt = null, _o = [], bn = null, Us = null;
function Z(e) {
  const t = document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function xp(e) {
  const t = document.createElement("span");
  return t.dataset.i18n = e, t.textContent = p(e), t;
}
const dt = _C(), Bo = EE(Z("command-palette-root"));
let Ws = "", vn = null, qr = "layers";
const H1 = OE(Z("structure-panel"), {
  document: null,
  selectedIds: [],
  query: Ws,
  history: vn,
  dock: qr
}, {
  setQuery(e) {
    Ws = e, Pt();
  },
  select(e, t) {
    b.selection = t ? b.selection.includes(e) ? b.selection.filter((n) => n !== e) : [...b.selection, e] : [e], Pt(), it(), ut(), window.matchMedia("(max-width: 720px)").matches && xu()?.type !== "text" && An(!1);
  },
  toggleVisibility(e) {
    const t = b.document && $e(Me(b.document)).find((n) => n.layer.id === e)?.layer;
    t && ye(t.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: e, visible: t.visible === !1 });
  },
  toggleLocked(e) {
    const t = b.document && $e(Me(b.document)).find((n) => n.layer.id === e)?.layer;
    t && ye(t.locked ? "unlock layer" : "lock layer", { op: "setLocked", id: e, locked: !t.locked });
  },
  renameStarts(e) {
    To("rename", [e]);
  },
  rename(e, t) {
    Mo(It.get("rename") ?? null, () => {
      ye("rename layer", { op: "rename", id: e, name: t || void 0 });
    });
  },
  reorder(e, t, n) {
    const o = n.at === "root" ? { at: "root", index: n.index } : { at: "in", parent: n.parent, index: n.index };
    ye("reorder layer", { op: "reorder", id: e, to: o });
  },
  presses: {
    down: (e) => Ur.down(e),
    click: (e) => Ur.click(e)
  },
  undo() {
    S.undo.click();
  },
  redo() {
    S.redo.click();
  },
  showDock(e) {
    Ro(e);
  },
  contextMenu(e, t, n) {
    it(), ut(), Qs(t, n);
  }
});
function qv() {
  return S.canvas.dataset.view !== "moving" && S.canvas.dataset.view !== "loading" && !b.drag && !bt && !b.editingText && !S.overlay.querySelector(".selection-marquee");
}
_w(qv);
Bw(() => Lt.active);
const Rt = c1(Z("context-menu-root")), S = {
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
}, Ur = oC(
  (e) => e instanceof Element ? e.closest("[data-selection-action]") : null,
  jN,
  () => {
    Ey(), Pt();
  }
), Ti = nC(Z("selection-tools-root"), S.stageViewport, fs, Ur);
cw(
  S.statusChromeRoot,
  (e) => {
    Qv(e);
  },
  (e) => {
    dh(Jv, e), gh(null);
  }
);
dw(Z("agents-indicator-root"));
const Po = tE({
  openProject: (e) => Fi(e),
  search: () => {
    He("search", async () => {
      await _l(void 0, !0);
    }, "read");
  },
  openPageSet: (e) => {
    Yt(), He("open page set", () => HN(e), "read");
  },
  openChanged: (e) => {
    const t = S.projectMenu.parentElement, n = S.projectMenu.contains(document.activeElement);
    t.toggleAttribute("data-open", e), S.projectAdd.setAttribute("aria-expanded", String(e)), !e && n && S.projectAdd.focus();
  }
}, document.querySelector(".project-combobox"));
S.projectAdd.addEventListener("click", () => Po.setOpen());
S.projectMenu.addEventListener("keydown", (e) => {
  e.key !== "Escape" || !S.projectMenu.parentElement.hasAttribute("data-open") || (e.preventDefault(), e.stopPropagation(), Po.setOpen(!1), S.projectAdd.focus());
});
S.projectMenu.addEventListener("focusout", (e) => {
  if (!S.projectMenu.parentElement.hasAttribute("data-open")) return;
  const t = e.relatedTarget;
  !(t instanceof Node) || S.projectMenu.contains(t) || S.projectAdd.contains(t) || Po.setOpen(!1);
});
const q1 = RC(), Uv = LC();
function fa(e, t, n, o) {
  q1.request(e, t, n, o);
}
function he(e, t = "info") {
  uw(e, t);
}
const fo = { families: [], faces: [] };
let oi = null;
const ao = /* @__PURE__ */ new Map();
let jp = "";
async function He(e, t, n = "write") {
  await Lt.enqueue({
    label: e,
    coalesceKey: null,
    background: n === "background",
    reads: n !== "write",
    run: async () => {
      const o = jt();
      try {
        await t();
      } catch (r) {
        const s = r instanceof Gi;
        throw o && Ye(o) && (s || r instanceof Re && r.code === "versionConflict") && await St().then(() => {
          s && (r.pageRead = !0);
        }, () => {
        }), r;
      }
    },
    onError: (o) => Nt(e, o)
  });
}
function jt() {
  return b.project && b.document ? { project: b.project, document: b.document.id } : null;
}
function Ye(e) {
  return b.project === e.project && b.document?.id === e.document;
}
function tt(e) {
  const t = ot.get(e.project);
  return t ? Nw(t, e.document) : sr(e.project) === e.document ? e.document : null;
}
function Wv(e) {
  if (b.project !== e) throw new Re("editNotSent", "edit not sent", null);
}
function U1(e) {
  if (Wv(e.project), b.document && Ye(e)) return b.document;
  throw new Re("editNotSentPage", "edit not sent", null);
}
function Yo(e, t, n = jt(), o) {
  return n ? ba(e, Zr(n, []), t, { done: o }) : Promise.resolve(!1);
}
const W1 = {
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
function ls(e) {
  const t = Gg(e);
  if (t) return t;
  const n = W1[e.code];
  return n ? p(n) : `${e.message} (${e.code})`;
}
function Kv(e) {
  return p(e.pageRead ? "errors.connectionCut" : "errors.connectionCutUnknown");
}
function Nt(e, t) {
  _v(), Yc("ph-warning-circle", "save.needsAttention"), t instanceof Re ? he(ls(t), "error") : t instanceof Fu ? he(p("fonts.noneInstalled"), "error") : t instanceof mh ? he(bv(t), "error") : t instanceof Gi ? he(Kv(t), "error") : he(p("errors.unexpected", { message: String(t) }), "error");
}
Z("add-template-section").append(Z("templates-mantine-mount"));
const Xn = sE({
  project: () => b.project,
  document: () => b.document,
  say: he,
  guard: us,
  refresh: () => St()
}), wn = new u1(), As = new $v(S.canvasEmpty), Wr = CC({
  project: () => b.project,
  document: () => b.document,
  say: he,
  guard: He,
  refresh: () => St(),
  fontsChanged: (e) => {
    mw(e.families.length);
    const t = JSON.stringify(e);
    oi !== null && oi !== t && (As.invalidate(), qo.invalidate()), oi = t, fo.families = [...e.families], fo.faces = [...e.faces], ut();
  }
}, Z("fonts-mantine-mount")), K1 = Wr.reload().catch(() => {
  oi = "";
}), Gv = Yk({
  project: () => b.project,
  document: () => b.document,
  pageSet: () => {
    const e = de.active?.group;
    return e ? { set: e.set, count: e.count } : null;
  },
  say: he,
  // An export writes a file and does not change the project.
  guard: (e, t) => He(e, t, "read")
}), Yv = TC({
  create: async (e, t, n, o) => {
    let r = !1;
    return await He("create", async () => {
      Bu() && (await vw(e, t, n, o, e), r = !0, await cb(e) && he(p("projects.created", { id: e })));
    }), r;
  }
}), Jc = pk({ say: he });
v1({
  root: S.canvasEmpty,
  model: wn,
  thumbnails: As,
  host: {
    create: (e) => Yv.open(e),
    open: Fi,
    duplicate: Vu,
    rename: ub,
    remove: fb,
    export: (e) => {
      He("export project", async () => {
        await Ca(e), de.active?.id === e && b.project === e && b.document && Gv.open();
      }, "read");
    },
    fonts: () => {
      He("fonts", () => tr(), "read");
    },
    agents: () => {
      Jc.open();
    },
    copyConfig: () => {
      Jc.copyConfig();
    }
  }
});
S.agents.addEventListener("click", () => {
  dt.isOpen() && dt.close();
}, { capture: !0 });
const Xv = "assemblash-follow-v1";
function Ks() {
  return ph(Xv) !== "off";
}
function G1(e = "settings-agents") {
  S.settingFollow.checked = Ks();
  const t = xo(), n = t === "pseudo" ? "en" : t;
  S.settingLanguage.value = n, dt.open(e, { follow: Ks(), language: n });
}
S.settings.addEventListener("click", () => G1());
S.settingLanguage.value = xo();
S.settingLanguage.addEventListener("change", () => {
  Ex(S.settingLanguage.value);
});
Sx(() => {
  fr();
  for (const t of document.querySelectorAll("[data-effect-action]")) {
    const n = t.dataset.effectAction, o = p(n, { effect: t.dataset.effectType ?? "" });
    t.title = o;
    const r = t.querySelector(".sr-only");
    r && (r.textContent = o);
  }
  for (const t of document.querySelectorAll("[data-paint-label-key]")) {
    const n = p(t.dataset.paintLabelKey).toLowerCase();
    t.title = t instanceof HTMLInputElement ? p("canvas.noColor", { label: n }) : p("canvas.removeColor", { label: n });
  }
  for (const t of document.querySelectorAll("[data-resize-handle]"))
    t.setAttribute("aria-label", p("canvas.resizeHandle", { handle: t.dataset.resizeHandle ?? "" }));
  for (const t of document.querySelectorAll("[data-slot-name]"))
    t.title = p("slots.editHint", { name: t.dataset.slotName ?? "" });
  const e = S.canvasImage.dataset.previewName;
  e && (S.canvasImage.alt = p("canvas.previewAlt", { name: e })), b.document && (S.version.textContent = ge(Te(b.document)), Sd(
    `${ge(Math.round(b.document.canvas.width))} × ${ge(Math.round(b.document.canvas.height))}`
  ), es());
});
S.settingFollow.addEventListener("change", () => {
  dh(Xv, S.settingFollow.checked ? "on" : "off"), S.settingFollow.checked && Bn(!0);
});
S.settingsFontsOpen.addEventListener("click", () => {
  dt.close(), He("fonts", () => tr(!0), "read");
});
const Jv = "assemblash-update-banner-v1";
async function Zv() {
  let e;
  try {
    e = await rh();
  } catch {
    return;
  }
  wu(e);
}
function wu(e) {
  En.status(e), ww(e), S.settingUpdateCheck.checked = e.consent === "notify", xw(e.consent === null);
  const t = ph(Jv), n = e.newer && !!e.latest && t !== e.latest;
  gh(n && e.latest ? {
    version: e.latest,
    text: p("updates.versionAvailable", { latest: e.latest, current: e.current }),
    notesUrl: e.notesUrl ?? null
  } : null);
}
async function Qv(e) {
  try {
    const t = await gw(e);
    wu(t), he(t.consent === "notify" ? p("updates.checkOn") : p("updates.checkOff"));
  } catch (t) {
    Nt(p("updates.saveChoiceFailed"), t), Zv();
  }
}
S.settingUpdateCheck.addEventListener("change", () => {
  Qv(S.settingUpdateCheck.checked ? "notify" : "off");
});
S.settingsForm.addEventListener("submit", (e) => {
  e.submitter?.value === "cancel" && dt.close();
});
function xn() {
  return bo?.ids ?? b.selection;
}
function xu() {
  if (!b.document || xn().length !== 1) return null;
  const e = xn()[0];
  return $e(Me(b.document)).find(({ layer: t }) => t.id === e)?.layer ?? null;
}
function mt() {
  if (!b.document) return [];
  const e = new Set(xn());
  return $e(Me(b.document)).map(({ layer: t }) => t).filter((t) => e.has(t.id));
}
function Kr(e, t = !1) {
  const n = pi(e);
  if (n && (!t || e.protected || e.readOnly)) return n;
  if (!b.document) return null;
  const o = $e(Me(b.document));
  let r = o.find((s) => s.layer.id === e.id)?.parent;
  for (; r; ) {
    const s = o.find((i) => i.layer.id === r);
    if (!s) break;
    const a = pi(s.layer);
    if (a) return a;
    r = s.parent;
  }
  return null;
}
function ht(e) {
  return Kr(e) === null;
}
function Zc() {
  if (!b.document || b.selection.length === 0) return !1;
  const e = $e(Me(b.document)), t = new Set(b.selection);
  return b.selection.every((n) => {
    const o = e.find((s) => s.layer.id === n);
    if (!o || !ht(o.layer) || !Tu(e, o.parent) || o.layer.transform.width <= 0 || o.layer.transform.height <= 0) return !1;
    let r = o.parent;
    for (; r; ) {
      if (t.has(r)) return !1;
      r = e.find((s) => s.layer.id === r)?.parent ?? null;
    }
    return !0;
  });
}
function Y1(e, t) {
  let n = 0, o = { x: 0, y: 0 };
  const r = () => {
    window.clearTimeout(n), n = 0;
  };
  e.addEventListener("pointerdown", (s) => {
    s.pointerType !== "touch" && s.pointerType !== "pen" || (o = { x: s.clientX, y: s.clientY }, n = window.setTimeout(() => {
      Qs(o.x, o.y), navigator.vibrate?.(20);
    }, 550));
  }), e.addEventListener("pointermove", (s) => {
    Math.hypot(s.clientX - o.x, s.clientY - o.y) > 8 && r();
  }), e.addEventListener("pointerup", r), e.addEventListener("pointercancel", r);
}
let Sp = null, Qc;
const ey = "assemblash-pan-hint-v1";
function X1() {
  try {
    return window.sessionStorage.getItem(ey) !== null;
  } catch {
    return !1;
  }
}
function J1() {
  window.clearTimeout(Qc), S.canvasHints.hidden = !0;
  try {
    window.sessionStorage.setItem(ey, "panned");
  } catch {
  }
}
function Z1() {
  !b.project || Sp === b.project || X1() || (Sp = b.project, S.canvasHints.hidden = !1, window.clearTimeout(Qc), Qc = window.setTimeout(() => {
    S.canvasHints.hidden = !0;
  }, 5e3));
}
let ri = 0;
async function St(e = null, t = !1) {
  const n = b.project;
  if (!n) return;
  const o = ++ri, r = await Pl(n, e);
  if (o !== ri || b.project !== n) return;
  const s = await (t ? na : Nd)(n, r);
  o !== ri || b.project !== n || eN(n, s);
}
const ot = /* @__PURE__ */ new Map(), ty = new jw();
let Gs = !1;
function kp(e, t) {
  return JSON.stringify(e?.pages.map((n) => n.pageId === t ? [n.pageId] : [n.pageId, n.width, n.height, n.revision ?? n.version]) ?? null);
}
async function Pl(e, t = null) {
  const n = ty.start(e);
  let o;
  try {
    o = await th(e);
  } catch (d) {
    throw n(!1), d;
  }
  const r = e === b.project ? b.document?.id ?? null : null, s = kp(ot.get(e), r);
  n(!0) && (ot.set(e, o), xd(e, o?.root ?? null), o && r && Et.note(e, o.pages, r, !0));
  const a = ot.get(e) ?? null, i = t !== null && a?.pages.some((d) => d.pageId === t), c = Sw(a, i ? t : sr(e) ?? jd(e));
  return e === b.project && (r && oa(e, tt({ project: e, document: r })), Mi(), ny(), r && !S.canvas.hidden && !xt && kp(a, r) !== s && es()), c;
}
function cs(e, t = 0) {
  Pl(e).then((n) => {
    e !== b.project || !b.document || (n !== sr(e) ? He("follow pages", () => St(), "background") : Ea && Q1(e, b.document.id));
  }).catch((n) => {
    t === 0 && Nt("pages", n);
    const o = Ko(n) ? void 0 : Hs[t];
    o !== void 0 && window.setTimeout(() => {
      e === b.project && cs(e, t + 1);
    }, o);
  });
}
let Cp = null;
function Q1(e, t) {
  const n = ot.get(e)?.pages.find((r) => r.pageId === t)?.revision, o = `${e}
${t}
${n}`;
  n === void 0 || Cp === o || (Cp = o, Bn(!1, { project: e, documentId: t }));
}
function Ls() {
  Et.doubt(), b.project && ot.get(b.project) && cs(b.project);
}
function ju(e) {
  Et.forget(e), ot.delete(e), ty.release(e), xd(e, null), oa(e, null);
}
function eN(e, t) {
  b.document && b.document.id !== t.id && (nN(t.id), Ut?.keep(), b.drag && Zs(b.drag), b.drag = null, b.selection = [], Kt());
  const n = tt({ project: e, document: t.id });
  oa(e, n), jd(e) !== n && Yi(e, n), dr(t, !0), Mi();
}
function ny() {
  if (!b.project) return;
  const e = ot.get(b.project);
  e ? (S.undo.disabled = !e.canUndo, S.redo.disabled = !e.canRedo) : vn && (S.undo.disabled = vn.position === 0, S.redo.disabled = vn.position >= vn.head);
}
function tN(e, t) {
  const n = ot.get(e) ?? null;
  ot.set(t, n), xd(t, n?.root ?? null), oa(t, sr(e)), Yi(t, jd(e));
}
function vo() {
  const e = b.project ? ot.get(b.project) : null;
  return e ? e.pages.map((t) => t.pageId) : b.document ? [b.document.id] : [];
}
function Xo() {
  return b.project ? sr(b.project) ?? ot.get(b.project)?.root ?? b.document?.id ?? null : null;
}
function Mi() {
  const e = b.project ? ot.get(b.project) ?? null : null, t = b.project ? sr(b.project) : null;
  Tw({
    index: Mw(e, t),
    count: e ? Math.max(e.pages.length, 1) : 1,
    busy: Gs,
    open: !!(b.project && b.document)
  });
}
function Tl() {
  const e = b.project ? ot.get(b.project) : null, t = b.document;
  return e?.pages.some((n) => n.pageId === t?.id) ? e.pages : t ? [{ pageId: t.id, width: t.canvas.width, height: t.canvas.height, version: Te(t) }] : [];
}
function oy(e) {
  if (!b.document) return { left: 0, right: 0, top: 0, bottom: 0 };
  const t = window.devicePixelRatio || 1, { extents: n } = Ed(Tl(), b.document.id, e, e.scale, t), o = (r) => Math.ceil(r * t - 1e-6) / t;
  return { left: o(n.side), right: o(n.side), top: o(n.top), bottom: o(n.bottom) };
}
function ry(e, t) {
  return { left: e.left + t.left, right: e.right + t.right, top: e.top + t.top, bottom: e.bottom + t.bottom };
}
function nN(e) {
  const t = Xo();
  if (!b.document || !t || t === e || S.canvas.hidden) return;
  if (Mn(), xa(), b.zoom === null || !b.pan || !Vo) {
    b.pan = null;
    return;
  }
  const n = Ed(Tl(), t, Vo, Vo.scale, window.devicePixelRatio || 1).slots.find((o) => o.pageId === e);
  n && (b.pan = { x: b.pan.x + n.x, y: b.pan.y + n.y });
}
const Et = new mn(S.pageStack, {
  fetch: (e, t, n, o, r) => uh(
    Wo(e, t.version, n, { pageId: t.pageId, encode: "fast", ...o ? { region: o } : {} }),
    r
  ),
  outdated: (e) => cs(e),
  refused: Ko,
  text: (e, t) => {
    switch (e) {
      case "name":
        return p("pages.pageName", { index: t });
      case "duplicate":
        return p("pages.duplicateNumbered", { index: t });
      case "addAfter":
        return p("pages.addAfter", { index: t });
      case "insert":
        return p("pages.insertHere");
      case "show":
        return p("pages.showPage", { index: t });
      case "addTitle":
        return p("pages.addTitle");
      case "add":
        return p("pages.add");
    }
  },
  show: (e) => {
    us("show page", () => ku(e), !1);
  },
  duplicate: (e) => {
    Gs || py(e);
  },
  addAt: (e) => {
    Gs || fy(e > 0 ? vo()[e - 1] ?? null : null);
  },
  regions: () => Gr,
  loading: () => ha.pendingKey !== null || zn.pendingKey !== null
});
function sy(e) {
  const t = b.document;
  if (!b.project || !t) {
    Et.layout(null);
    return;
  }
  const n = Tl(), o = Ed(n, t.id, e, e.scale, window.devicePixelRatio || 1), r = n === ot.get(b.project)?.pages, s = or().bleed ? (zw(t.canvas)?.top ?? 0) * e.scale : 0, a = s >= 4 && s <= 36 ? s : 0;
  Et.layout({ project: b.project, pages: n, listed: r, active: t.id, stack: o, width: e.width, labelRise: a });
}
function ds(e = xt !== null || yo !== 0) {
  if (!b.document || S.canvas.hidden || !Fn) return;
  const t = xt, n = t ? t.zoom / t.from : 1, o = t ? {
    x: (t.view.left - t.left - t.x) / n,
    y: (t.view.top - t.top - t.y) / n,
    width: t.view.width / n,
    height: t.view.height / n
  } : { x: Fn.left - Jo.x, y: Fn.top - Jo.y, width: nd.width, height: nd.height };
  ay.draw(b.document.canvas, {
    x: -o.x * n,
    y: -o.y * n,
    scale: Ri * n,
    width: o.width * n,
    height: o.height * n
  }), Et.look({ rect: o, zoom: Ri * n, density: window.devicePixelRatio || 1, moving: e }), Jn.viewChanged(), b.drag?.moved && Qr(b.drag);
}
const ay = new fw(Z("rulers"), Z("page-marks"));
function iy() {
  S.workspace.classList.toggle("show-rulers", or().rulers);
}
iy();
sh(() => {
  iy(), Vo && sy(Vo), ds(), Ys();
});
let ed = null, Oo = null;
const po = document.createElement("div");
po.id = "guide-readout";
po.setAttribute("aria-hidden", "true");
po.hidden = !0;
document.body.append(po);
function Su(e) {
  return Oo && Ye(Oo.target) ? { ...e.canvas, guides: Oo.list } : e.canvas;
}
function ly(e, t) {
  return document.elementsFromPoint(e, t).find((n) => n instanceof HTMLElement && n.matches(".layer-hitbox, #overlay")) ?? null;
}
const Jn = new dE({
  target: jt,
  isShown: (e) => Ye(e) && !S.canvas.hidden,
  page(e) {
    const t = S.canvas.getBoundingClientRect();
    if (!b.document || t.width === 0) return null;
    const { width: n, height: o } = b.document.canvas;
    return e === "vertical" ? { from: t.left, scale: t.width / n, size: n } : { from: t.top, scale: t.height / o, size: o };
  },
  overRuler(e, t, n) {
    if (!or().rulers) return !1;
    const o = Z("rulers").getBoundingClientRect();
    return e === "vertical" ? t < o.left + nf : n < o.top + nf;
  },
  capture(e, t) {
    try {
      t ? S.canvas.setPointerCapture(e) : S.canvas.hasPointerCapture(e) && S.canvas.releasePointerCapture(e);
    } catch {
    }
  },
  draw(e) {
    ed = e, Ys();
  },
  commit(e, t) {
    const n = cy(e, t);
    n && Nt("edit guides", n);
  },
  click(e) {
    const t = ly(e.clientX, e.clientY);
    if (t?.matches(".layer-hitbox")) {
      const { clientX: n, clientY: o, shiftKey: r, ctrlKey: s, metaKey: a } = e;
      t.dispatchEvent(new PointerEvent("pointerdown", { bubbles: !0, cancelable: !0, clientX: n, clientY: o, shiftKey: r, ctrlKey: s, metaKey: a }));
    } else b.selection.length && !e.shiftKey && !e.ctrlKey && !e.metaKey && (b.selection = [], Pt(), ut(), it());
  }
});
function cy(e, t) {
  if (b.document && Ye(t))
    try {
      const o = Vw(e, Su(b.document));
      Oo = { target: t, list: o };
    } catch (o) {
      if (o instanceof mh) return o;
      throw o;
    }
  const n = Oo;
  return e.kind === "add" && !or().guides && Wi("guides"), Ys(), ye("edit guides", (o) => kw(e, o.canvas), void 0, t).finally(() => {
    Oo === n && (Oo = null, Ys());
  }), null;
}
function Ys() {
  S.overlay.querySelectorAll(".guide-grip").forEach((c) => c.remove());
  const e = b.document, t = jt();
  if (po.hidden = !ed, !e || !t) return rp(null);
  const n = Su(e), o = yd(n), r = ed, s = r?.guide ? o.filter((c) => JSON.stringify(c) !== JSON.stringify(r.guide)) : o;
  ay.drawGuides(n, s, r && r.position !== null ? { axis: r.axis, position: r.position } : null), r && (po.textContent = r.position !== null ? p("guides.readout", { position: ge(r.position) }) : p(r.guide ? "guides.releaseRemoves" : "guides.releaseCancels"), po.style.left = `${r.pointer.x + 14}px`, po.style.top = `${r.pointer.y + 14}px`);
  const { rulers: a, guides: i } = or();
  if (a && i) {
    const c = S.overlay.querySelector(".handle-box");
    for (const d of s.filter((u) => bd(n, u))) {
      const u = document.createElement("div");
      u.className = `guide-grip guide-grip-${d.axis}`, u.dataset.position = String(d.position), u.style.setProperty("--at", xh(n, d)), u.append(document.createElement("span")), u.addEventListener("pointerdown", (f) => Jn.begin(f, d.axis, d));
      for (const f of ["dblclick", "contextmenu"])
        u.addEventListener(f, (h) => {
          if (!(h instanceof MouseEvent)) return;
          h.preventDefault(), h.stopPropagation();
          const { clientX: m, clientY: g } = h;
          ly(m, g)?.dispatchEvent(new MouseEvent(f, { bubbles: !0, cancelable: !0, clientX: m, clientY: g }));
        });
      S.overlay.insertBefore(u, c);
    }
  }
  rp({ page: `${t.project}:${t.document}`, canvas: n });
}
Z("rulers").addEventListener("pointerdown", (e) => {
  const t = e.target instanceof Element ? e.target.closest(".ruler") : null;
  t && Jn.begin(e, t.classList.contains("ruler-top") ? "horizontal" : "vertical", null);
});
async function us(e, t, n = !0) {
  const o = b.project;
  o && await He(e, async () => {
    Wv(o), await t(o);
  }, n ? "write" : "read");
}
const Xs = /* @__PURE__ */ new Set();
function dy(e, t, n) {
  for (const o of Xs)
    o.project === e && o.pages.join() === t.join() && (o.pages = n);
}
function uy() {
  return b.project ? { project: b.project, pages: vo() } : null;
}
let _t = null;
function pa(e, t, n = uy()) {
  if (n) {
    if (Xs.add(n), n.project !== b.project) return Nt(e, new Re("editNotSent", "edit not sent", null));
    us(e, async (o) => {
      try {
        const r = t(n.pages, o);
        if (!r) return;
        Gs = !0, Mi();
        const s = n.pages, a = await Hw(o, await r.change, s);
        dy(o, s, a.pages), await St(r.show(a)), he(r.message(a));
      } finally {
        Xs.delete(n), Gs = !1, Mi();
      }
    });
  }
}
function fy(e) {
  pa("add page", (t) => ({
    change: { action: "insert", at: e === null ? 0 : t.indexOf(e) + 1 },
    show: (n) => n.pageIds[0] ?? null,
    message: (n) => p("pages.added", { index: hy(n, n.pageIds[0]) })
  }));
}
function py(e, t) {
  pa("duplicate page", () => ({
    change: { action: "duplicate", pageId: e },
    show: (n) => n.pageIds[0] ?? null,
    message: (n) => p("pages.duplicated", { index: hy(n, n.pageIds[0]) })
  }), t);
}
async function ku(e) {
  if (!b.project) return;
  await St(e, !0);
  const n = vo();
  he(p("pages.shown", { index: n.indexOf(Xo() ?? "") + 1, count: n.length }));
}
function hy(e, t) {
  return t ? e.pages.indexOf(t) + 1 : 0;
}
const Un = document.createElement("input");
Un.type = "file";
Un.multiple = !0;
Un.accept = "image/png,image/jpeg,image/webp,image/gif";
Un.hidden = !0;
document.body.append(Un);
Un.addEventListener("change", () => {
  const e = [...Un.files ?? []];
  if (Un.value = "", !e.length || !_t) return;
  const { page: t, basis: n } = _t;
  pa("add images as pages", (o, r) => ({
    change: (async () => {
      const s = [];
      for (const a of e) s.push((await vd(r, tt({ project: r, document: t }), a)).asset.id);
      return { action: "insertImages", assets: s, at: o.indexOf(t) + 1 };
    })(),
    show: (s) => s.pageIds[0] ?? null,
    message: (s) => Ke("pages.imagesAdded", s.pageIds.length)
  }), n);
});
qw({
  previous: () => Np(-1),
  next: () => Np(1),
  // These name the page that the person saw, also when the action waits.
  add: () => fy(Xo()),
  menuOpens: () => {
    _t && Xs.delete(_t.basis);
    const e = Xo(), t = uy();
    _t = e && t ? { page: e, basis: t } : null, t && Xs.add(t);
  },
  duplicate: () => {
    _t && py(_t.page, _t.basis);
  },
  addImages: () => Un.click(),
  moveUp: () => Ep(-1),
  moveDown: () => Ep(1),
  remove: () => {
    _t && oN(_t.page, _t.basis);
  }
});
function oN(e, t) {
  pa("remove page", (n, o) => {
    const r = n.indexOf(e), s = ot.get(o);
    if (!s || r < 0) throw new Re("pageListChanged", "the page is not in the list", null);
    if (!window.confirm(p("pages.removeConfirm", { index: r + 1 }))) return null;
    const a = e === Xo() ? dx(s, e) : null;
    return { change: { action: "remove", pageId: e }, show: () => a, message: () => p("pages.removed") };
  }, t);
}
function Ep(e) {
  if (!_t) return;
  const { page: t, basis: n } = _t;
  pa("move page", (o) => {
    const r = o.indexOf(t), s = r + e;
    return r < 0 || s < 0 || s >= o.length ? null : { change: { action: "move", pageId: t, to: s }, show: () => t, message: () => p("pages.moved", { index: s + 1 }) };
  }, n);
}
function Np(e) {
  us("show page", async () => {
    const t = vo()[vo().indexOf(Xo() ?? "") + e];
    t && await ku(t);
  }, !1);
}
function dr(e, t = !1) {
  b.document && e.id !== b.document.id && (Zo(), $i?.());
  const n = document.activeElement;
  b.selection.length && n instanceof HTMLElement && [S.inspector, S.advancedInspector, S.positionFields].some((d) => d.contains(n)) && n.blur(), Cr && Te(e) === Cr.version && (Cr.revision ?? At(e)) === At(e) && Cy(Cr.from, $t(e)), e !== Pp && (Pp = e, Nn += 1, Sh());
  const o = b.document;
  b.document = e, Mu(e), Jn.pageChanged(), Tv(e);
  const r = o !== e && (!o || Te(o) !== Te(e) || JSON.stringify(o) !== JSON.stringify(e));
  b.project && ot.get(b.project)?.pages.find((d) => d.pageId === e.id)?.revision === void 0 && Et.store.note(mn.key(b.project, e.id), { version: Te(e) }, r && o?.id === e.id), de.active && r && (de.active.record.thumbnailRevision++, cn()), vh(b.project, e);
  const s = new Set($e(Me(e)).map(({ layer: d }) => d.id));
  b.selection.every((d) => s.has(d)) || (b.selection = b.selection.filter((d) => s.has(d))), S.version.textContent = ge(Te(e)), S.canvasEmpty.hidden = !0, S.canvas.hidden = !1, S.canvasControlsRoot.hidden = !1, dd && (dd = !1, Eo(!0, !1)), Z1(), Sd(
    `${ge(Math.round(e.canvas.width))} × ${ge(Math.round(e.canvas.height))}`
  ), b.slots = e.slots ?? [];
  const { drag: a } = b;
  (bn !== null || a && r) && Te(e) !== bn && (Kt(), a && (a.previewActive = !1, a.adoptedDelta = void 0));
  const i = `${b.project ?? ""}
${e.canvas.width}
${e.canvas.height}`, c = i !== od;
  od = i, iN(e), es(), Eu(), c ? Zn() : Nu(), Pt(), it(), Dy(), Ut?.form.isConnected && !b.selection.length && Ut.target.project === b.project && Ut.target.document === e.id ? Ut.follow(e) : ut(), my(t);
}
function my(e = !1) {
  !e && b.project && ot.get(b.project) && cs(b.project), rN().catch((t) => Nt("presets", t)), wN().catch((t) => Nt("history", t));
}
let td = 0;
async function rN() {
  if (!b.project) return;
  const e = ++td, t = await Iw(b.project);
  e === td && (b.presets = t);
}
const sN = 110, gy = 96, aN = 96;
let xt = null, Wn = 0, yo = 0, Ri = 1, Jo = { x: 0, y: 0 }, Cu = null, nd = { width: 0, height: 0 }, Vo = null, Fn = null, od = null;
function gn() {
  S.canvas.dataset.view = xt !== null || yo !== 0 ? "moving" : ha.pendingKey !== null || zn.pendingKey !== null ? "loading" : "settled";
}
function vy() {
  gn(), Et.pump();
}
const ha = new Xg({ onIdle: vy }), zn = new Xg({ onIdle: vy });
let xs = 0, Ii = null, Nn = 0, Pp = null, Gr = !1, Tp = null, Ps = null, Kn = null, Ho = null, si = null;
async function yy() {
  await Promise.all([ha.idle(), zn.idle(), Et.idle()]);
}
function iN(e) {
  if (!b.project) return;
  const t = mn.key(b.project, e.id);
  if (si === t) return;
  const n = si !== null;
  if (si = t, !n) return;
  Yr(), Ai(null), Kn = null;
  const o = Et.held(b.project, e.id, ur());
  o && (Ai(o.url), Kn = { project: b.project, revision: Nn, scale: o.scale });
}
function Ai(e) {
  const t = S.canvasImage.src;
  e === null ? S.canvasImage.removeAttribute("src") : S.canvasImage.src = e, t.startsWith("blob:") && t !== e && !Et.store.owns(t) && URL.revokeObjectURL(t);
}
function Eu(e = 0) {
  if (!b.project || !b.document) return;
  const t = b.project, n = Te(b.document), o = Nn, r = ur(), s = Tl().length > 1 ? mn.key(t, b.document.id) : null, a = s === null ? null : Et.store.content(s);
  Ii = r, xs += 1;
  const i = xs;
  ha.request(`${t}
${n}
${r}
${xs}`, async (c) => {
    let d;
    try {
      d = await uh(Wo(t, n, r, { encode: "fast" }), c);
    } catch (g) {
      if (c.aborted || yh(g)) return;
      e === 0 && Nt("preview", g);
      const y = Ko(g) ? void 0 : Hs[e];
      if (y === void 0) {
        xs === i && !Ko(g) && (Ii = null);
        return;
      }
      window.setTimeout(() => {
        xs === i && b.project === t && Nn === o && Eu(e + 1);
      }, y);
      return;
    }
    const u = b.document;
    if (c.aborted || b.project !== t || !u || Nn !== o)
      return;
    const { blob: f, revision: h } = d, m = s !== null && a !== null ? Et.store.answered(s, a, h) : null;
    Ai((s !== null && m !== null ? Et.store.put(s, m, r, f) : null) ?? URL.createObjectURL(f)), Kn = { project: t, revision: o, scale: r }, !b.drag && (bn === null || n >= bn) && Kt(), S.canvasImage.dataset.previewName = u.name ?? t, S.canvasImage.alt = p("canvas.previewAlt", { name: u.name ?? t }), Ho && !wy() && Yr(), xy(), $1();
  }), gn();
}
function lN() {
  !b.document || ur() === Ii || Eu();
}
function fs() {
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
function ma(e = fs()) {
  if (!b.document) return 1;
  const t = Math.max(1, S.stageViewport.clientWidth - e.left - e.right), n = Math.max(1, S.stageViewport.clientHeight - e.top - e.bottom);
  return Math.min(
    t / b.document.canvas.width,
    n / b.document.canvas.height,
    1
  );
}
function ga() {
  return b.zoom ?? ma();
}
function ur() {
  if (!b.document) return 1;
  const e = Math.max(1, window.devicePixelRatio || 1);
  return Jg(b.document.canvas, ga() * e);
}
function by() {
  return Ri * (window.devicePixelRatio || 1);
}
function wy() {
  return !Gr || !b.document || S.canvas.hidden ? !1 : Zg(ur(), by());
}
function Yr() {
  const e = Ho;
  Ho = null, e && (e.image.remove(), URL.revokeObjectURL(e.url));
}
function xy() {
  const e = Ho;
  if (!e) return;
  const t = b.document !== null && e.project === b.project && e.revision === Nn, n = Kn !== null && Kn.project === e.project && Kn.revision === e.revision;
  e.image.hidden = !(t || n);
}
function Mp() {
  Gr && (Gr = !1, console.warn("the engine does not render preview regions; the editor shows the whole-canvas preview only"), Yr());
}
function Nu() {
  if (!b.project || !b.document || S.canvas.hidden || !wy()) {
    zn.cancel();
    const u = b.document ? ur() : 0;
    (!Gr || !b.document || S.canvas.hidden || Kn !== null && Kn.scale >= u) && Yr(), gn();
    return;
  }
  const e = b.project, t = { width: b.document.canvas.width, height: b.document.canvas.height }, n = Te(b.document), o = Nn, r = window.devicePixelRatio || 1, s = by(), a = Qg(t, Du(S.canvas), Qo()), i = a && ev(t, a, s, Math.round(aN * r));
  if (!a || !i) {
    zn.cancel(), Yr(), gn();
    return;
  }
  const c = Ho;
  if (c && c.project === e && c.revision === o && Math.abs(c.region.scale - i.scale) <= i.scale * 1e-9 && tv(c.region, a, t, 0.5 / i.scale)) {
    zn.cancel(), gn();
    return;
  }
  const d = [e, o, i.scale, i.x, i.y, i.w, i.h].join(`
`);
  if (d === Tp) {
    zn.cancel(), gn();
    return;
  }
  zn.request(d, async (u) => {
    let f;
    try {
      const w = await Ui(
        Wo(e, n, i.scale, { region: i, encode: "fast" }),
        u
      ), C = fC(new Uint8Array(await w.slice(0, 24).arrayBuffer()));
      if (C && !Gf(C, i.pixels)) {
        Mp();
        return;
      }
      f = URL.createObjectURL(w);
    } catch (w) {
      if (u.aborted || yh(w)) return;
      w instanceof Re && w.code === "previewTooLarge" ? Tp = d : Ko(w) ? Nt("preview", w) : cN(d, w);
      return;
    }
    const h = document.createElement("img");
    h.id = "canvas-region", h.alt = "", h.draggable = !1, h.src = f;
    const m = await h.decode().then(() => !0, () => !1), g = u.aborted || b.project !== e || !b.document || Nn !== o, y = m && Gf({ width: h.naturalWidth, height: h.naturalHeight }, i.pixels);
    if (m && !y && Mp(), g || !y) {
      URL.revokeObjectURL(f);
      return;
    }
    h.style.left = `${i.x / t.width * 100}%`, h.style.top = `${i.y / t.height * 100}%`, h.style.width = `${i.w / t.width * 100}%`, h.style.height = `${i.h / t.height * 100}%`, h.dataset.version = String(n), h.dataset.scale = String(i.scale), h.dataset.region = [i.x, i.y, i.w, i.h].join(",");
    const x = Ho;
    Ho = { project: e, revision: o, region: i, url: f, image: h }, Ps = null, xy(), S.canvasImage.after(h), x && (x.image.remove(), URL.revokeObjectURL(x.url));
  }), gn();
}
function cN(e, t) {
  const n = { key: e, count: Ps?.key === e ? Ps.count + 1 : 1 };
  n.count === 1 && Nt("preview", t);
  const o = Hs[n.count - 1];
  Ps = o === void 0 ? null : n, o !== void 0 && window.setTimeout(() => {
    Ps === n && yo === 0 && Nu();
  }, o);
}
function dN() {
  b.document && Qg(b.document.canvas, Du(S.canvas), Qo()) && lN(), Nu();
}
function Pt() {
  H1.setSnapshot({
    document: b.document,
    selectedIds: b.selection,
    pressed: Ur.held(),
    query: Ws,
    history: vn,
    dock: qr,
    thumbnails: uN()
  });
}
let Rp = null, Ip = null;
function uN() {
  return b.project !== Rp && (Rp = b.project, Uw(b.project)), !b.project || !b.document || (b.document !== Ip && (Ip = b.document, Sh()), $e(Me(b.document)).length > Ww) ? null : {
    project: b.project,
    version: Te(b.document),
    canvas: { width: b.document.canvas.width, height: b.document.canvas.height }
  };
}
function Pu(e, t) {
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
function Tu(e, t) {
  let n = t;
  for (; n; ) {
    const o = e.find((r) => r.layer.id === n);
    if (!o || o.layer.transform.flipHorizontal || o.layer.transform.flipVertical) return null;
    n = o.parent;
  }
  return Pu(e, t);
}
function it() {
  Ti.reposition();
  for (const c of [...S.overlay.children])
    (!b.editingText || !c.matches(".inline-text-editor, .inline-text-warning")) && c.remove();
  if (Ys(), !b.document) return;
  const { width: e, height: t } = b.document.canvas, n = $e(Me(b.document)), o = n.flatMap(({ layer: c, parent: d }) => {
    const u = Tu(n, d);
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
      u.shiftKey || u.ctrlKey || u.metaKey ? b.selection = b.selection.includes(c.layer.id) ? b.selection.filter((f) => f !== c.layer.id) : [...b.selection, c.layer.id] : b.selection.includes(c.layer.id) || (b.selection = [c.layer.id]), Pt(), ut(), it();
    }), d.addEventListener("dblclick", (u) => {
      u.stopPropagation(), er(c.layer.id);
    }), d.addEventListener("contextmenu", (u) => {
      u.preventDefault(), b.selection.includes(c.layer.id) || (b.selection = [c.layer.id]), Pt(), ut(), it(), Qs(u.clientX, u.clientY);
    }), Y1(d), S.overlay.append(d);
  }
  const r = o.filter(({ layer: c }) => b.selection.includes(c.id));
  if (r.length === 0) return;
  Iu(r.map(({ layer: c }) => c.id));
  const s = r.length === 1 ? {
    x: r[0].x,
    y: r[0].y,
    width: r[0].width,
    height: r[0].height
  } : El(r.map((c) => ({
    x: c.x,
    y: c.y,
    width: c.width,
    height: c.height,
    rotation: c.layer.transform.rotation ?? 0
  }))), a = document.createElement("div");
  if (a.className = "handle-box", a.style.left = `${s.x / e * 100}%`, a.style.top = `${s.y / t * 100}%`, a.style.width = `${s.width / e * 100}%`, a.style.height = `${s.height / t * 100}%`, a.style.transformOrigin = "center", r.length === 1 && (a.style.transform = `rotate(${r[0]?.layer.transform.rotation ?? 0}deg)`), a.dataset.ids = b.selection.join(","), a.addEventListener("contextmenu", (c) => {
    c.preventDefault(), c.stopPropagation(), Qs(c.clientX, c.clientY);
  }), r.every(({ layer: c }) => ht(c))) {
    a.addEventListener("pointerdown", (d) => gc(d, r, "move")), a.addEventListener("dblclick", (d) => {
      d.stopPropagation();
      const u = r.length === 1 && r[0]?.layer.type === "text" ? r[0].layer : null;
      u && er(u.id);
    }), Zc() || (a.title = p("canvas.resizeUnavailable"));
    for (const d of Zc() ? ["nw", "n", "ne", "e", "se", "s", "sw", "w"] : []) {
      const u = document.createElement("button");
      u.type = "button", u.className = `resize-handle handle-${d}`, u.dataset.handle = d, u.dataset.resizeHandle = d, u.setAttribute("aria-label", p("canvas.resizeHandle", { handle: d })), u.title = p("canvas.resizeHelp"), u.setAttribute("aria-description", u.title), u.dataset.i18nAttr = "title:canvas.resizeHelp;aria-description:canvas.resizeHelp", u.addEventListener("pointerdown", (f) => {
        f.stopPropagation(), gc(f, r, "resize", d);
      }), a.append(u);
    }
    const c = document.createElement("button");
    c.type = "button", c.className = "rotation-handle", c.setAttribute("aria-label", p("canvas.rotateSelection")), c.dataset.i18nAttr = "aria-label:canvas.rotateSelection", c.innerHTML = '<i class="ph ph-arrow-clockwise" aria-hidden="true"></i>', c.addEventListener("pointerdown", (d) => {
      d.stopPropagation(), gc(d, r, "rotate");
    }), a.append(c);
  } else
    a.classList.add("guarded"), a.title = r.map(({ layer: c }) => Kr(c)).filter(Boolean).join("; ");
  S.overlay.append(a);
}
S.canvas.addEventListener("dblclick", (e) => {
  if (e.target !== S.canvas) return;
  const { clientX: t, clientY: n } = e;
  document.elementsFromPoint(t, n).find((o) => o.matches(".handle-box, .layer-hitbox"))?.dispatchEvent(new MouseEvent("dblclick", { cancelable: !0, clientX: t, clientY: n }));
});
let Ut = null, Ba = null;
const fN = {
  dimension: "canvas.invalidDimension",
  inset: "canvas.invalidInset",
  side: "canvas.emptySide"
}, Va = {
  margins: { label: "canvas.margins", hint: "canvas.marginsHint", clear: "canvas.clearMargins" },
  bleed: { label: "canvas.bleed", hint: "canvas.bleedHint", clear: "canvas.clearBleed" }
};
function pN(e) {
  const t = jt();
  if (!b.document || !t) return;
  let n = b.document.canvas, o = b.document.assets ?? [];
  const r = de.active?.record.canvasDrafts;
  let s = WC(r?.get(t.document), n);
  const a = document.createElement("form");
  a.id = "canvas-settings", a.className = "canvas-settings", a.setAttribute("aria-label", p("canvas.settingsLabel")), a.innerHTML = [
    '<h2 data-i18n="common.canvas">Canvas</h2>',
    '<div class="property-grid"><div class="field" id="canvas-width-mount"></div><div class="field" id="canvas-height-mount"></div></div>',
    '<div class="canvas-background-field"><span data-i18n="common.background">Background</span><div id="canvas-background-paint"></div></div>',
    '<div id="canvas-background-image-mount"></div>',
    '<div class="canvas-transparent" id="canvas-transparent-mount"></div>',
    '<fieldset class="canvas-anchor-fieldset" aria-describedby="canvas-anchor-hint">',
    '<legend data-i18n="canvas.anchor">Anchor</legend><div class="canvas-size-anchor-grid" id="canvas-size-anchor-grid"></div>',
    '<p id="canvas-anchor-hint" class="hint" data-i18n="canvas.anchorHint">Keep this point fixed when resizing. Layers keep their size.</p></fieldset>',
    ...jr.map((P) => `<fieldset class="canvas-insets" id="canvas-${P}" aria-describedby="canvas-${P}-hint"><legend data-i18n="${Va[P].label}"></legend><p id="canvas-${P}-hint" class="hint" data-i18n="${Va[P].hint}"></p><div id="canvas-${P}-linked-mount"></div><div class="property-grid">${hn.map((F) => `<div class="field" id="canvas-${P}-${F}-mount"></div>`).join("")}</div><div id="canvas-${P}-clear-mount"></div></fieldset>`),
    '<p id="canvas-overtaken" class="hint" role="status" hidden></p>',
    '<p id="canvas-error" class="control-error" role="alert" hidden></p>',
    '<div class="canvas-actions"><div id="canvas-reset-mount"></div><div id="canvas-apply-mount"></div></div>'
  ].join("");
  for (const P of a.querySelectorAll(".canvas-insets [data-i18n]"))
    P.textContent = p(P.dataset.i18n);
  const i = (P) => a.querySelector(`#${P}`), c = (P) => {
    let F = P();
    return Ce.push(() => F()), () => yi(() => {
      F(), F = P();
    });
  }, d = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
  let f = null, h = null;
  const m = (P, F) => {
    P.disabled = !F, F ? P.removeAttribute("data-disabled") : P.setAttribute("data-disabled", "true");
  }, g = (P) => P === "width" ? p("canvas.widthPx") : P === "height" ? p("canvas.heightPx") : p(`canvas.side.${P.split(".")[1]}`);
  for (const P of ki) {
    const F = `canvas-${P.replace(".", "-")}`;
    Ce.push(Mt(i(`${F}-mount`), {
      id: F,
      label: () => g(P),
      value: Br(s, n, P),
      type: "number",
      step: "any",
      ...P.includes(".") ? {} : { min: 0 },
      onMount(H) {
        if (d.get(P) === H) return;
        const A = H;
        d.set(P, A), u.set(A, P), $();
      },
      onCommit: () => {
      }
    }));
  }
  const y = { margins: $a(s, n, "margins"), bleed: $a(s, n, "bleed") }, x = {}, w = Object.fromEntries(jr.map((P) => [P, c(() => Is(i(`canvas-${P}-linked-mount`), {
    id: `canvas-${P}-linked`,
    label: () => p("canvas.sidesLinked"),
    checked: y[P],
    onChange(F) {
      if (y[P] = F, !F || $a(s, n, P)) return;
      const H = hn.filter((J) => !s.texts[`${P}.${J}`]?.bad), A = [x[P], ...H].find((J) => J && H.includes(J));
      if (!A) return;
      const q = Br(s, n, `${P}.${A}`);
      for (const J of hn) C(`${P}.${J}`, q);
      V();
    }
  }))]));
  for (const P of jr)
    Ce.push(ct(i(`canvas-${P}-clear-mount`), {
      id: `canvas-${P}-clear`,
      label: () => p(Va[P].clear),
      variant: "subtle",
      onClick() {
        for (const F of hn) C(`${P}.${F}`, "");
        V();
      }
    }));
  function C(P, F) {
    const H = d.get(P);
    H && (H.value = F), ep(s, n, P, F, !1);
  }
  let j = "#ffffff", k = !1;
  const N = () => {
    j = s.background?.color ?? n.background ?? "#ffffff", k = s.background?.transparent ?? n.background == null;
  };
  N();
  const L = c(() => Rv(i("canvas-background-paint"), {
    id: "canvas-background",
    label: p("common.background"),
    value: j,
    disabled: !1,
    badText: s.badColor,
    onBadText(P) {
      P === void 0 ? delete s.badColor : s.badColor = P, $();
    },
    onCommit(P) {
      j = P, k && (k = !1, O()), Fc(s, n, j, k), $();
    }
  })), O = c(() => Is(i("canvas-transparent-mount"), {
    id: "canvas-transparent",
    label: () => p("canvas.transparentBackground"),
    checked: k,
    onChange(P) {
      k = P, P && s.badColor !== void 0 && (delete s.badColor, L()), Fc(s, n, j, k), $();
    }
  }));
  let T = n.backgroundImage ?? null;
  const D = c(() => JE(i("canvas-background-image-mount"), {
    assets: o,
    value: T,
    onChange(P) {
      T = P, ye(P ? "set canvas background image" : "clear canvas background image", P ? { op: "updateCanvas", backgroundImage: P } : { op: "updateCanvas", clearBackgroundImage: !0 }, void 0, t);
    },
    onUpload(P) {
      const F = T?.fit ?? "fill";
      Yo("upload canvas background image", async (H, A) => {
        const q = await nb(H, A, P);
        return rr(H.project, tt(H), { op: "updateCanvas", backgroundImage: { asset: q.id, fit: F } }, Te(A));
      }, t);
    }
  })), M = e1(i("canvas-size-anchor-grid"), s.anchor ?? "top-left", !0, (P) => {
    s.anchor = P, $();
  });
  Ce.push(M.destroy);
  const B = a.querySelector(".canvas-anchor-fieldset"), z = i("canvas-overtaken"), _ = i("canvas-error");
  Ba?.document === t.document && (_.textContent = Ba.message, _.hidden = !1), Ba = null, Ce.push(ct(i("canvas-reset-mount"), {
    id: "canvas-reset",
    type: "reset",
    label: () => p("canvas.reset"),
    title: () => p("canvas.resetHint"),
    disabled: !0,
    onMount: (P) => {
      h = P, $();
    },
    onClick: () => {
    }
  })), Ce.push(ct(i("canvas-apply-mount"), {
    id: "canvas-apply",
    type: "submit",
    label: () => p("canvas.applyChanges"),
    className: "primary",
    disabled: !0,
    onMount: (P) => {
      f = P, $();
    },
    onClick: () => {
    }
  }));
  function $() {
    if (!f || !h || d.size < ki.length) return;
    for (const [H, A] of d) {
      const q = VC(s, n, H);
      A.setCustomValidity(q ? p(fN[q]) : "");
    }
    a.querySelector("input[data-paint-solid]")?.setCustomValidity(s.badColor === void 0 ? "" : p("canvas.invalidColor")), B.disabled = !Ci(s), M.setState(s.anchor ?? "top-left", !Ci(s));
    const P = HC(s, n).map((H) => {
      if (H === "background") {
        const q = n.background ?? null, J = q === null ? p("canvas.transparentBackground") : typeof q == "string" ? q : p("paint.gradient");
        return `${p("common.background")}: ${J}`;
      }
      return `${H.includes(".") ? `${p(Va[H.split(".")[0]].label)} ` : ""}${g(H)}: ${_r(n, H) || "–"}`;
    }), F = P.length ? p("canvas.overtaken", { fields: P.join(", ") }) : "";
    z.textContent !== F && (z.textContent = F), z.hidden = !F, m(f, !lc(s)), m(h, !lc(s));
  }
  function V() {
    _.hidden = !0, _.textContent = "", $();
  }
  const R = (P) => {
    const F = P.target, H = F instanceof HTMLInputElement ? u.get(F) : void 0;
    if (H && F instanceof HTMLInputElement) {
      (P.type === "input" || !s.texts[H]?.bad) && ep(s, n, H, F.value, F.validity.badInput);
      const A = jr.find((q) => H.startsWith(`${q}.`));
      if (A && P.type === "input" && (x[A] = H.split(".")[1]), A && y[A] && P.type === "input" && !F.validity.badInput)
        for (const q of hn) `${A}.${q}` !== H && C(`${A}.${q}`, F.value);
    }
    V();
  };
  a.addEventListener("input", R), a.addEventListener("change", R), a.addEventListener("reset", (P) => {
    P.preventDefault();
    const F = s.badColor !== void 0;
    s = zc(), _.hidden = !0, F && L(), b.document?.id === t.document && I(b.document), d.get("width")?.focus();
  }), a.addEventListener("submit", (P) => {
    if (P.preventDefault(), $(), !f || f.disabled || !a.reportValidity()) return;
    const F = qC(s, n);
    if (F) {
      _.textContent = p(
        F.axis === "width" ? "canvas.noSafeWidth" : "canvas.noSafeHeight",
        { total: ge(F.total), size: ge(F.size) }
      ), _.hidden = !1;
      return;
    }
    const H = s, A = Object.keys(H.texts).length > 0;
    s = zc(), V(), E(), ye("update canvas", (q) => gv(H, q.canvas), (q) => {
      const te = Ye(t) && Ut?.target.document === t.document;
      te && Ut.keep(), r?.set(t.document, UC(H, r.get(t.document))), te && (A && q instanceof Re && Ko(q) && (Ba = { document: t.document, message: ls(q) }), Ut = null, ut());
    }, t);
  });
  function E() {
    lc(s) ? r?.delete(t.document) : r?.set(t.document, structuredClone(s));
  }
  function I(P) {
    const F = { color: j, transparent: k }, H = n;
    n = P.canvas, mv(s, n);
    for (const [q, J] of d) {
      const te = _r(n, q);
      !s.texts[q] && (J.value !== te || J.validity.badInput) && (J.value = te);
    }
    for (const q of jr) {
      const J = $a(s, n, q), te = hn.some((se) => s.texts[`${q}.${se}`]);
      J === y[q] || J && (te || JSON.stringify(H[q]) === JSON.stringify(n[q])) || (y[q] = J, w[q]());
    }
    N(), !hc(F.color, j) && !a.querySelector("[data-unapplied-paint]") && L(), F.transparent !== k && O();
    const A = n.backgroundImage ?? null;
    (!hc(A, T) || !hc(o, P.assets ?? [])) && (T = A, o = P.assets ?? [], D()), $();
  }
  Ut = { target: t, form: a, follow: I, keep: E }, $(), e.append(a);
}
function Rr(e, t) {
  const n = I1(
    e,
    t,
    !["Clip and mirror", "Appearance", "Effects", "Presets", "Slots"].includes(t)
  );
  return Sy.push(n.destroy), n.body;
}
const jy = [], Ce = [], Sy = [];
let ho = 0;
function pc(e, t, n, o, r, s, a, i, c = !1) {
  Ce.push(Rv(e, { id: t, label: n, value: o, disabled: r, onCommit: s, className: a, clear: i, compact: c }));
}
function hc(e, t) {
  return JSON.stringify(e) === JSON.stringify(t);
}
function Ap(e, t) {
  const n = jC({ store: () => fo }, (o) => {
    ye("change font", { op: "update", id: e.id, fontFamily: o });
  });
  return jy.push(n), n.setFamily(e.fontFamily), n.setDisabled(t), n;
}
let Lp = "";
function hN(e) {
  const t = e.map((n) => n.id).join(",");
  t !== Lp && e.length === 1 && e[0]?.type === "text" && (Ro("properties"), window.matchMedia("(max-width: 720px)").matches && !Ir() && An(!0)), Lp = t;
}
function ut() {
  yi(mN);
}
function mN() {
  Ut?.keep(), Ut = null;
  for (const M of jy.splice(0)) M.destroy();
  for (const M of Ce.splice(0)) M();
  for (const M of Sy.splice(0)) M();
  $c(S.inspector), $c(S.advancedInspector), S.inspector.replaceChildren(), S.advancedInspector.replaceChildren();
  let e = S.advancedInspector;
  const t = (M) => (e = Rr(S.advancedInspector, M), e), n = mt(), o = n.length === 1 ? n[0] ?? null : null;
  hN(n);
  const r = n.map((M) => M.id).join(",");
  if (r !== jp && (ao.clear(), jp = r), ja(n), S.inspector.hidden = n.length === 0, Ey(), n.length === 0) {
    const M = document.createElement("p");
    if (M.className = "empty-panel-copy", M.dataset.i18n = b.document ? "editor.setCanvasHint" : "editor.openProjectHint", M.textContent = p(b.document ? "editor.setCanvasHint" : "editor.openProjectHint"), e.append(M), b.document) {
      const B = Rr(S.advancedInspector, "Canvas");
      pN(B);
      const z = jt();
      z && Ce.push(mE(Rr(S.advancedInspector, "Guides"), (_) => {
        const $ = cy(_, z);
        return $ && bv($);
      }, (_) => he(_, "error")));
    }
    return;
  }
  const s = n.some((M) => !ht(M));
  let a = 0;
  const i = (M, B, z, _ = s, $ = "toolbar-action", V, R = !1) => {
    const E = document.createElement("span");
    return E.className = "inspector-button-host", E.style.display = "contents", Ce.push(ct(E, {
      id: `inspector-action-${++a}`,
      label: () => p(M),
      icon: B,
      className: $,
      iconOnly: R,
      tooltip: !0,
      disabled: _,
      onMount(I) {
        V?.(I);
      },
      onClick: z
    })), E;
  };
  if (o?.type === "text") {
    const M = document.createElement("label");
    M.className = "toolbar-field toolbar-font", M.append(xp("editor.fontFamily")), M.firstElementChild?.classList.add("sr-only");
    const B = Ap(o, s);
    M.append(B.root), S.inspector.append(M);
    const z = document.createElement("span");
    z.className = "toolbar-field toolbar-number", Ce.push(Mt(z, {
      id: "toolbar-font-size",
      label: () => p("editor.fontSize"),
      title: () => p("editor.fontSize"),
      value: String(o.fontSize),
      type: "number",
      size: "xs",
      min: 1,
      disabled: s,
      className: "toolbar-font-size",
      onCommit: (V) => {
        ye("change font size", {
          op: "update",
          id: o.id,
          fontSize: Number(V)
        });
      }
    })), S.inspector.append(z);
    const _ = document.createElement("div");
    _.className = "toolbar-paint", pc(
      _,
      "text-color",
      p("editor.textColour"),
      o.color ?? "#000000",
      s,
      (V) => {
        ye("change colour", { op: "update", id: o.id, color: V });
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
      }[V], I = i(E, R, () => {
        ye(`align text ${V}`, { op: "update", id: o.id, align: V });
      }, s, "icon-button toolbar-icon", (P) => {
        const F = (o.align ?? "left") === V;
        P.dataset.textAlign = V, P.classList.toggle("selected", F), P.setAttribute("aria-pressed", String(F));
      }, !0);
      S.inspector.append(I);
    }
    const $ = document.createElement("span");
    $.className = "toolbar-divider", S.inspector.append($);
  } else {
    const M = document.createElement("span");
    M.className = "selection-label", n.length === 1 ? M.textContent = o?.type ?? p("editor.layerGeneric") : (M.dataset.i18nCount = "editor.layerCount", M.dataset.count = String(n.length), M.textContent = Ke("editor.layerCount", n.length)), S.inspector.append(M);
  }
  const c = n.map((M) => M.id);
  if (S.inspector.append(
    i("editor.centreHorizontally", "ph-align-center-horizontal", () => {
      ye("centre horizontally", { op: "centerOnCanvas", ids: c, axis: "horizontal" });
    }, s, "toolbar-action toolbar-compact"),
    i("editor.centreVertically", "ph-align-center-vertical", () => {
      ye("centre vertically", { op: "centerOnCanvas", ids: c, axis: "vertical" });
    }, s, "toolbar-action toolbar-compact"),
    i("position.title", "ph-bounding-box", () => Qn(), !1, "toolbar-action position-button")
  ), c.length > 1 && S.inspector.append(i("layers.groupButton", "ph-stack", () => {
    ye("group", { op: "group", ids: c });
  })), S.inspector.append(i("editor.duplicate", "ph-copy", () => {
    rn("duplicate", c.map((M) => ({ op: "duplicate", id: M })));
  })), !o) {
    const M = document.createElement("p");
    M.className = "empty-panel-copy";
    const B = n.filter((_) => _.type === "text"), z = B.length > 1 && new Set(B.map((_) => _.fontFamily)).size > 1;
    M.dataset.i18n = z ? "properties.mixedFonts" : "editor.selectionCountHint", M.textContent = z ? p("properties.mixedFonts") : p("editor.selectionCountHint", { count: n.length }), e.append(M);
    return;
  }
  const d = Kr(o);
  if (d) {
    const M = document.createElement("p");
    M.className = "guarded-note", M.textContent = d, e.append(M);
  }
  const u = (M, B, z, _ = "number", $, V, R = !1) => {
    const E = document.createElement("div");
    E.className = "field", Ce.push(Mt(E, {
      id: V ?? `field-${M.replaceAll(".", "-")}`,
      label: () => p(M),
      value: B,
      type: _,
      className: V,
      disabled: d !== null || R,
      list: $,
      scrub: M === "properties.fontSize" ? { min: 1 } : M === "properties.cornerRadius" || M === "properties.clipRadius" ? { min: 0 } : void 0,
      onCommit(I) {
        if (I === B) return;
        const P = z(I);
        P && ye(`change ${p(M)}`, P);
      }
    })), e.append(E);
  }, f = (M, B, z, _, $, V = !1) => {
    const R = document.createElement("div");
    R.className = "field", Ce.push(Mt(R, {
      id: B,
      label: () => p(M),
      value: z,
      className: B,
      disabled: d !== null || V,
      options: _,
      onCommit: $
    })), e.append(R);
  }, h = (M, B, z, _, $) => {
    const V = document.createElement("div");
    V.className = "field paint-field", pc(
      V,
      B,
      p(M),
      z,
      d !== null,
      (R) => {
        ye(`change ${p(M)}`, _(R));
      },
      B,
      $ ? {
        label: p("canvas.none"),
        className: $.className,
        title: p("canvas.removeColor", { label: p(M).toLowerCase() }),
        disabled: $.disabled,
        onClear: $.onClear
      } : void 0
    ), e.append(V);
  };
  if (o.type === "text") {
    e = t("Typography");
    const M = document.createElement("span");
    M.style.display = "contents", Ce.push(ct(M, {
      id: "edit-layer-text",
      label: () => p("canvas.editText"),
      icon: "ph-pencil-simple",
      className: "wide-action edit-text-button",
      disabled: d !== null,
      onClick: () => er(o.id)
    })), e.append(M);
    const B = fo.families.includes(o.fontFamily), z = document.createElement("div");
    z.className = "current-font-summary";
    const _ = document.createElement("strong");
    _.className = "current-font-family", _.textContent = o.fontFamily;
    const $ = document.createElement("span");
    if ($.className = "current-font-face", $.textContent = `${o.fontWeight ?? 400} · ${o.fontStyle ?? "normal"} · ${o.fontSize} px`, z.append(_, $), B) {
      const A = document.createElement("span");
      A.className = "current-font-specimen";
      const q = fo.faces.find(
        (J) => J.family === o.fontFamily && J.weight === (o.fontWeight ?? 400) && J.style === (o.fontStyle ?? "normal")
      );
      if (q)
        ov(A, q);
      else {
        const J = document.createElement("span");
        J.className = "font-specimen-status", J.textContent = p("fonts.previewUnavailable"), A.append(J);
      }
      z.append(A);
    } else {
      const A = document.createElement("p");
      A.className = "current-font-status", A.dataset.i18n = "properties.fontMissing", A.textContent = p("properties.fontMissing");
      const q = document.createElement("span");
      q.style.display = "contents", Ce.push(ct(q, {
        id: "install-fonts",
        label: () => p("fonts.installFonts"),
        className: "small",
        onClick: () => {
          He("fonts", () => tr(!0), "read");
        }
      })), z.append(A, q);
    }
    e.append(z);
    const V = document.createElement("label");
    V.className = "field", V.append(xp("properties.font"));
    const R = Ap(o, d !== null);
    V.append(R.root), e.append(V), u("properties.fontSize", String(o.fontSize), (A) => ({ op: "update", id: o.id, fontSize: Number(A) })), u("properties.lineHeight", String(o.lineHeight ?? 1.2), (A) => ({ op: "update", id: o.id, lineHeight: Number(A) })), u("properties.paragraphSpacing", String(o.paragraphSpacing ?? 0), (A) => ({ op: "update", id: o.id, paragraphSpacing: Number(A) }));
    const E = rv(o.fontFamily, fo.faces);
    if (E.length) {
      const A = o.fontWeight ?? 400, q = o.fontStyle ?? "normal", J = [.../* @__PURE__ */ new Set([
        ...E.filter((te) => te.style === q).map((te) => te.weight),
        A
      ])].sort((te, se) => te - se);
      f(
        "properties.weight",
        "font-weight",
        String(A),
        J.map((te) => ({ value: String(te), label: String(te) })),
        (te) => {
          ye("change Weight", { op: "update", id: o.id, fontWeight: Number(te) });
        }
      );
    } else
      u("properties.weight", String(o.fontWeight ?? 400), (A) => ({ op: "update", id: o.id, fontWeight: Number(A) }));
    u("properties.letterSpacing", String(o.letterSpacing ?? 0), (A) => ({ op: "update", id: o.id, letterSpacing: Number(A) }));
    const I = o.fontStyle ?? "normal", P = o.fontWeight ?? 400, F = E.filter((A) => A.weight === P).map((A) => A.style === "oblique" ? "italic" : A.style), H = E.length ? [.../* @__PURE__ */ new Set([...F, I])] : [I];
    if (f(
      "properties.style",
      "font-style",
      o.fontStyle ?? "normal",
      H.map((A) => ({ value: A, label: A })),
      (A) => {
        ye("change font style", { op: "update", id: o.id, fontStyle: A });
      }
    ), f(
      "properties.verticalAlign",
      "vertical-align",
      o.verticalAlign ?? "top",
      ["top", "middle", "bottom"].map((A) => ({ value: A, label: A })),
      (A) => {
        ye("change vertical align", { op: "update", id: o.id, verticalAlign: A });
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
        ye("clear text stroke", { op: "update", id: o.id, stroke: null });
      } }
    ), u("properties.strokeWidth", String(o.stroke?.width ?? 1), (A) => ({ op: "update", id: o.id, stroke: { color: o.stroke?.color ?? "#000000", width: Number(A) } })), b.project && b.document) {
      const A = Op(b.project, b.document, o), q = document.createElement("div");
      e.append(q), Ce.push(GE(q, {
        capture: A,
        layer: o,
        drafts: Hr,
        disabled: d !== null,
        fonts: { store: () => fo },
        submit: NN,
        reload: async () => {
          const J = await Lt.outcome("reload runs", async () => {
            if (b.project !== A.project || b.document?.id !== A.document) throw new Error(p("runs.notSent"));
            const te = await na(A.project, tt(A));
            if (b.project !== A.project || b.document?.id !== A.document) throw new Error(p("runs.notSent"));
            const se = $e(Me(te)).find((ue) => ue.layer.id === A.layer)?.layer;
            if (!se || se.type !== "text") throw new Error(p("runs.notSent"));
            Hr.set(Nl(A), Av(Op(A.project, te, se))), dr(te);
          }, { reads: !0 });
          return J.status === "refused" ? String(J.error) : null;
        }
      }));
    }
  }
  t("Transform");
  const m = document.createElement("div");
  m.className = "property-grid";
  const g = (M, B, z) => {
    const _ = `transform-${M.split(".").at(-1)}`, $ = document.createElement("div");
    $.className = "field", Ce.push(Mt($, {
      id: _,
      label: () => p(M),
      value: B,
      type: "number",
      scrub: M === "properties.opacity" ? { min: 0, max: 1, step: 0.01 } : M === "properties.width" || M === "properties.height" ? { min: 1 } : {},
      className: _,
      disabled: d !== null,
      onCommit(V) {
        const R = z(V);
        R && ye(`change ${p(M)}`, R);
      }
    })), m.append($);
  }, y = o.transform;
  if (g("properties.x", String(y.x), (M) => Dp(o, Number(M), y.y)), g("properties.y", String(y.y), (M) => Dp(o, y.x, Number(M))), g("properties.width", String(y.width), (M) => $p(o, Number(M), y.height)), g("properties.height", String(y.height), (M) => $p(o, y.width, Number(M))), g("properties.rotation", String(y.rotation ?? 0), (M) => ({ op: "rotate", id: o.id, degrees: Number(M) })), g("properties.opacity", String(o.opacity ?? 1), (M) => ({ op: "update", id: o.id, opacity: Number(M) })), e.append(m), (o.type === "image" || o.type === "svg") && (e = t("Media"), f(
    "properties.fit",
    "layer-fit",
    o.fit ?? "fill",
    Kw.map((M) => ({ value: M, label: M })),
    (M) => {
      ye("change fit", { op: "update", id: o.id, fit: M });
    }
  ), o.type === "image")) {
    const M = B1(o), B = V1(o), z = B?.width ?? null, _ = B?.height ?? null, $ = typeof z == "number" && z > 0 && typeof _ == "number" && _ > 0, V = document.createElement("p");
    V.className = "hint";
    const R = $ ? "canvas.cropAvailableHint" : "canvas.cropUnavailableHint";
    V.dataset.i18n = R, V.textContent = p(R), e.append(V);
    const E = M ?? { x: 0, y: 0, width: z ?? 0, height: _ ?? 0 }, I = (A, q, J, te) => {
      u(A, String(J), (se) => te(Number(se)), "number", void 0, q, !$);
    }, P = (A) => !Number.isFinite(A.x) || !Number.isFinite(A.y) || !(A.width > 0) || !(A.height > 0) ? null : { op: "update", id: o.id, crop: A };
    I("canvas.cropX", "crop-x", E.x, (A) => P({ ...E, x: A })), I("canvas.cropY", "crop-y", E.y, (A) => P({ ...E, y: A })), I("canvas.cropWidth", "crop-width", E.width, (A) => P({ ...E, width: A })), I("canvas.cropHeight", "crop-height", E.height, (A) => P({ ...E, height: A }));
    const F = document.createElement("div");
    F.className = "field";
    const H = document.createElement("span");
    H.style.display = "contents", Ce.push(ct(H, {
      id: "clear-image-crop",
      label: () => p("canvas.clearCrop"),
      title: () => p("canvas.wholeImage"),
      className: "small crop-clear",
      disabled: d !== null || M === null,
      onClick: () => {
        ye("clear crop", { op: "update", id: o.id, crop: null });
      }
    })), F.append(H), e.append(F);
  }
  const x = Cw(o);
  if (x) {
    e = t("Generated");
    const M = document.createElement("p");
    if (M.className = "hint", M.dataset.i18n = "generated.inspectorHint", M.textContent = p("generated.inspectorHint"), e.append(M), x.kind === "chart") {
      const _ = typeof x.spec.type == "string" ? x.spec.type : "bar";
      f(
        "generated.chartType",
        "generated-layer-chart-type",
        _,
        oh.map(($) => ({ value: $, label: p(dv[$]) })),
        ($) => {
          $ !== _ && Yo(
            "change chart type",
            (V, R) => of(
              V.project,
              tt(V),
              o.id,
              { chartType: $ },
              Te(R)
            ),
            void 0,
            (V) => he(p("generated.regeneratedVersion", { version: V.version }))
          );
        }
      );
    }
    const B = document.createElement("div");
    B.className = "field";
    const z = document.createElement("span");
    z.style.display = "contents", Ce.push(ct(z, {
      id: "generated-layer-replace-spec",
      label: () => p("generated.replaceSpec"),
      title: () => p("generated.replaceSpecTitle"),
      className: "small",
      disabled: d !== null,
      onClick: () => {
        const _ = jt(), $ = To("dialog", [o.id]);
        !_ || !$ || Uv.replace(x.kind, x.spec, (V) => "spec" in V ? ob(
          "replace generated spec",
          _,
          $,
          (R, E) => of(
            R.project,
            tt(R),
            o.id,
            { spec: V.spec },
            Te(E)
          ),
          (R) => he(p("generated.regeneratedVersion", { version: R.version }))
        ) : Promise.resolve());
      }
    })), B.append(z), e.append(B);
  }
  if (o.type === "shape") {
    e = t("Shape");
    const M = wd(o), B = o.stroke?.color ?? Vv, z = o.stroke?.width ?? Hv, _ = (A, q, J, te, se, ue) => {
      const fe = document.createElement("div");
      fe.className = "field shape-field";
      const Ee = document.createElement("span");
      Ee.dataset.i18n = A, Ee.textContent = p(A);
      const ne = document.createElement("span");
      ne.className = "shape-paint", pc(
        ne,
        q,
        p(A),
        J,
        d !== null,
        (G) => {
          ye(`change ${p(A)}`, se(G));
        },
        q,
        {
          label: p("canvas.none"),
          className: `small ${q}-none`,
          title: p("canvas.removeColor", { label: p(A).toLowerCase() }),
          disabled: !te,
          onClear: () => {
            ye(`clear ${p(A)}`, ue());
          }
        }
      ), te || (ne.title = p("canvas.noColor", { label: p(A).toLowerCase() })), fe.append(Ee, ne), e.append(fe);
    };
    _(
      "properties.fill",
      "shape-fill",
      o.fill ?? yu,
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
    ), u(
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
    ), M === "rect" && u(
      "properties.cornerRadius",
      String(Ew(o)),
      (A) => ({ op: "update", id: o.id, cornerRadius: Number(A) }),
      "number",
      void 0,
      "shape-corner-radius"
    );
    const $ = (A, q) => {
      const J = ao.get(q);
      if (!J) return;
      const te = document.createElement("span");
      te.className = `control-error ${q}-note`, te.textContent = J, A.append(te);
    }, V = (A) => (q) => {
      ao.set(
        A,
        q instanceof Re ? ls(q) : String(q)
      ), ut();
    }, R = document.createElement("div");
    R.className = "field shape-field shape-path";
    const E = o.shape, I = M === "path" && typeof E.d == "string" ? E.d : "";
    Ce.push(Mt(R, {
      id: "shape-path-d",
      label: () => p("canvas.pathData"),
      type: "textarea",
      value: I,
      className: "shape-path-d",
      rows: 3,
      maxLength: 2048,
      disabled: d !== null,
      onCommit: (A) => {
        const q = A.trim();
        !q || q === I || (ao.delete("path-d"), ye("set path data", {
          op: "update",
          id: o.id,
          shape: { kind: "path", d: q }
        }, V("path-d")));
      }
    })), $(R, "path-d"), e.append(R);
    const P = document.createElement("div");
    P.className = "field shape-field shape-dash-row";
    const F = (o.stroke?.dashArray ?? []).join(", ");
    Ce.push(Mt(P, {
      id: "shape-dash",
      label: () => p("canvas.dashPattern"),
      type: "text",
      value: F,
      className: "shape-dash",
      placeholder: p("canvas.dashExample"),
      disabled: d !== null,
      onCommit: (A) => {
        const q = A.trim();
        ao.delete("dash");
        const J = q ? q.split(",").map((se) => Number(se.trim())) : [];
        if (J.some((se) => !Number.isFinite(se) || se <= 0)) {
          ao.set("dash", p("canvas.dashPositiveError")), ut();
          return;
        }
        if (J.length > rf) {
          ao.set("dash", p("canvas.dashMaxError", { count: rf })), ut();
          return;
        }
        const te = {
          ...o.stroke ?? { color: B, width: z },
          dashArray: J.length ? J : null
        };
        ye("change dash pattern", { op: "update", id: o.id, stroke: te }, V("dash"));
      }
    })), $(P, "dash"), e.append(P);
    const H = (A, q, J, te) => {
      const se = o.stroke?.[J], ue = typeof se == "string" ? se : null, fe = ue && !te.includes(ue) ? [...te, ue] : [...te];
      f(A, q, ue ?? te[0] ?? "", fe.map((Ee) => ({ value: Ee, label: Ee })), (Ee) => {
        const ne = {
          ...o.stroke ?? { color: B, width: z },
          [J]: Ee
        };
        ye(`change ${p(A).toLowerCase()}`, { op: "update", id: o.id, stroke: ne });
      });
    };
    if (H("properties.lineCap", "shape-stroke-cap", "lineCap", ["butt", "round", "square"]), H("properties.lineJoin", "shape-stroke-join", "lineJoin", ["miter", "round", "bevel"]), M === "line") {
      const A = (q, J, te) => {
        const se = E[te], ue = typeof se == "string" && se !== "none" && !["arrow", "circle"].includes(se) ? ["none", "arrow", "circle", se] : ["none", "arrow", "circle"];
        f(
          q,
          J,
          typeof se == "string" ? se : "none",
          ue.map((fe) => ({ value: fe, label: fe })),
          (fe) => {
            ye(`change ${p(q).toLowerCase()}`, {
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
  const w = _1(o), C = [...F1];
  w && !C.includes(w) && C.push(w), f("properties.clip", "clip-shape", w ?? "none", ["none", ...C].map((M) => ({ value: M, label: M })), (M) => {
    if (M === (w ?? "none")) return;
    const B = M === "none" ? null : M === "rect" ? { shape: "rect", cornerRadius: wp(o) } : { shape: M };
    ye("change clip", { op: "update", id: o.id, clip: B });
  }), w === "rect" && u(
    "properties.clipRadius",
    String(wp(o)),
    (M) => ({
      op: "update",
      id: o.id,
      clip: { shape: "rect", cornerRadius: Number(M) }
    }),
    "number",
    void 0,
    "clip-radius"
  );
  const j = document.createElement("div");
  j.className = "property-flags";
  const k = (M, B, z, _) => {
    const $ = document.createElement("div");
    $.className = "field checkbox", Ce.push(Is($, {
      id: B,
      label: () => p(M),
      checked: _,
      disabled: d !== null,
      className: B,
      onChange: (V) => {
        ye(p(M).toLowerCase(), { op: "update", id: o.id, [z]: V });
      }
    })), j.append($);
  };
  k("properties.flipHorizontal", "flip-horizontal", "flipHorizontal", o.transform.flipHorizontal ?? !1), k("properties.flipVertical", "flip-vertical", "flipVertical", o.transform.flipVertical ?? !1), e.append(j), e = t("Appearance");
  const N = o.blendMode ?? "normal", L = (M) => {
    ye("change blend mode", { op: "update", id: o.id, blendMode: M });
  };
  f(
    "properties.blendMode",
    "blend-mode",
    N,
    lh.map((M) => ({ value: M, label: () => p(`blend.${M}`) })),
    L
  ), Ce.push(Lv(e, {
    kind: "blend",
    current: N,
    disabled: d !== null,
    choose: L
  })), gN(S.advancedInspector, o, d !== null), vN(S.advancedInspector, o, d !== null), yN(S.advancedInspector, o);
  const O = document.createElement("div");
  O.className = "property-flags";
  const T = document.createElement("div");
  T.className = "field checkbox", Ce.push(Is(T, {
    id: "layer-visible",
    label: () => p("properties.visible"),
    checked: o.visible ?? !0,
    disabled: d !== null,
    onChange: (M) => {
      ye("show/hide", { op: "setVisible", id: o.id, visible: M });
    }
  }));
  const D = document.createElement("div");
  D.className = "field checkbox", Ce.push(Is(D, {
    id: "layer-locked",
    label: () => p("properties.locked"),
    checked: o.locked ?? !1,
    disabled: Kr(o, !0) !== null,
    onChange: (M) => {
      ye(M ? "lock layer" : "unlock layer", { op: "setLocked", id: o.id, locked: M });
    }
  })), O.append(T, D), e.append(O);
}
function mc(e) {
  const t = Rs.find((n) => n === e);
  return t ? p(`effects.${t}`) : e.replace(/([A-Z])/g, " $1").replace(/^./, (n) => n.toUpperCase());
}
function gN(e, t, n) {
  const o = t.effects ?? [], r = Rr(e, "Effects"), s = (f) => {
    ye("effects", { op: "update", id: t.id, effects: f });
  };
  for (const [f, h] of o.entries()) {
    const m = document.createElement("div");
    m.className = "effect-row", m.dataset.effect = h.type;
    const g = document.createElement("span");
    g.className = "effect-name", g.textContent = mc(h.type), Rs.some((j) => j === h.type) && (g.dataset.i18n = `effects.${h.type}`), m.append(g);
    const y = Rw(h);
    y.length > 1 && m.classList.add("multi");
    const x = (j) => {
      const k = document.createElement("span");
      k.className = "effect-input-host";
      const N = `effect-${t.id}-${f}-${j.name}`;
      return Ce.push(Mt(k, {
        id: N,
        label: () => `${mc(h.type)} ${j.name === "degrees" ? p("effects.degrees") : h.type === "invert" && j.name === "amount" ? p("effects.amount") : j.name}`,
        value: String(j.value),
        type: j.kind === "color" ? "text" : "number",
        step: j.kind === "number" ? j.name === "degrees" ? "1" : "0.05" : void 0,
        disabled: n,
        onMount: (L) => {
          L.dataset.field = j.name;
        },
        onCommit: (L) => {
          const O = j.kind === "color" ? L.trim() : Number(L);
          typeof O == "number" && !Number.isFinite(O) || O !== j.value && s(o.map((T, D) => D === f ? { ...T, [j.name]: O } : T));
        }
      })), k;
    };
    if (y.length === 1 && y[0])
      m.append(x(y[0]));
    else if (y.length > 1) {
      const j = document.createElement("span");
      j.className = "effect-fields";
      for (const k of y) {
        const N = document.createElement("label");
        N.className = "effect-field";
        const L = document.createElement("span");
        L.textContent = k.name, N.append(L, x(k)), j.append(N);
      }
      m.append(j);
    }
    const w = (j) => {
      const k = [...o], N = k[f], L = k[j];
      !N || !L || (k[f] = L, k[j] = N, s(k));
    }, C = (j, k, N, L, O) => {
      const T = document.createElement("span");
      return T.style.display = "contents", Ce.push(ct(T, {
        id: `effect-action-${t.id}-${f}-${j}`,
        className: j,
        label: k,
        title: k,
        icon: N,
        disabled: L,
        onClick: O
      })), T;
    };
    m.append(
      C("small effect-up", p("effects.moveUp", { effect: h.type }), "ph-arrow-up", n || f === 0, () => w(f - 1)),
      C("small effect-down", p("effects.moveDown", { effect: h.type }), "ph-arrow-down", n || f === o.length - 1, () => w(f + 1)),
      C("small effect-remove", p("effects.remove"), "ph-trash", n, () => s(o.filter((j, k) => k !== f)))
    ), r.append(m);
  }
  const a = document.createElement("div");
  a.className = "effect-add-row";
  const i = (f) => s([...o, Ow(f)]);
  let c = Rs[0] ?? "brightness";
  const d = document.createElement("span");
  Ce.push(Mt(d, {
    id: `effect-chooser-${t.id}`,
    label: () => p("effects.choose"),
    value: c,
    className: "effect-chooser",
    disabled: n,
    options: Rs.map((f) => ({ value: f, label: () => mc(f) })),
    onCommit: (f) => {
      c = f;
    }
  }));
  const u = document.createElement("span");
  u.style.display = "contents", Ce.push(ct(u, {
    id: `effect-add-${t.id}`,
    className: "effect-add",
    icon: "ph-plus",
    label: () => p("effects.add"),
    disabled: n,
    onClick: () => {
      const f = S.advancedInspector.querySelector(".effect-chooser");
      f && (c = f.value), i(c);
    }
  })), a.append(d, u), r.append(a), Ce.push(Lv(r, { kind: "effects", disabled: n, choose: i }));
}
function vN(e, t, n) {
  const o = Rr(e, "Presets");
  if (b.presets.length === 0) {
    const a = document.createElement("p");
    a.className = "hint", a.dataset.i18n = "presets.none", a.textContent = p("presets.none"), o.append(a);
  }
  for (const a of b.presets) {
    const i = document.createElement("div");
    i.className = "preset-row";
    const c = document.createElement("span");
    c.className = "effect-name", c.textContent = a.name, a.description && (c.title = a.description), i.append(c);
    const d = document.createElement("span");
    d.style.display = "contents", Ce.push(ct(d, {
      id: `preset-apply-${++ho}`,
      label: () => p("common.apply"),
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
    u.style.display = "contents", Ce.push(ct(u, {
      id: `preset-remove-${++ho}`,
      label: () => p("common.delete"),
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
  s.style.display = "contents", Ce.push(ct(s, {
    id: `preset-save-${++ho}`,
    label: () => p("presets.saveStyle"),
    onClick: () => {
      const a = To("dialog", [t.id]);
      fa("presets.saveTitle", "presets.name", "presets.saveButton", (i) => {
        Mo(a, () => {
          ye(`define ${i}`, {
            op: "definePreset",
            preset: { name: i, properties: ux(t) }
          });
        });
      });
    }
  })), r.append(s), o.append(r);
}
function yN(e, t) {
  const n = Rr(e, "Slots");
  for (const i of b.slots) {
    const c = document.createElement("div");
    c.className = "slot-row";
    const d = document.createElement("span");
    d.className = "effect-name", d.textContent = `${i.name}${i.required ? " *" : ""}`, d.title = i.description ?? `${i.kind ?? "text"} → ${i.layer}`, i.layer === t.id && d.classList.add("slot-on-this-layer"), c.append(d);
    const u = document.createElement("span");
    u.style.display = "contents", Ce.push(ct(u, {
      id: `slot-edit-${++ho}`,
      label: () => p("common.edit"),
      className: "small slot-edit",
      title: () => p("slots.editHint", { name: i.name }),
      onMount(h) {
        h.dataset.slot = i.name, h.dataset.slotName = i.name;
      },
      onClick: () => bN(c, i)
    })), c.append(u);
    const f = document.createElement("span");
    f.style.display = "contents", Ce.push(ct(f, {
      id: `slot-remove-${++ho}`,
      label: () => p("common.remove"),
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
  s.style.display = "contents", Ce.push(Mt(s, {
    id: `slot-kind-${++ho}`,
    label: () => p("slots.kind"),
    value: r,
    className: "slot-kind-select",
    options: ["text", "image", "color"].map((i) => ({ value: i, label: i })),
    onCommit: (i) => {
      r = i;
    }
  }));
  const a = document.createElement("span");
  a.style.display = "contents", Ce.push(ct(a, {
    id: `slot-offer-${++ho}`,
    label: () => p("slots.offer"),
    onClick: () => {
      const i = To("dialog", [t.id]), c = r;
      fa("slots.createTitle", "slots.name", "slots.createButton", (d) => {
        Mo(i, () => {
          ye(`offer ${d}`, {
            op: "defineSlot",
            slot: { name: d, layer: t.id, kind: c }
          });
        });
      });
    }
  })), o.append(s, a), n.append(o);
}
function bN(e, t) {
  e.replaceChildren();
  const n = document.createElement("span"), o = document.createElement("span"), r = document.createElement("span"), s = document.createElement("span"), a = document.createElement("span");
  for (const d of [n, o, r, s, a]) d.style.display = "contents";
  e.append(n, o, r, s, a);
  const i = ++ho;
  Ce.push(Mt(n, {
    id: `slot-edit-name-${i}`,
    label: () => p("slots.name"),
    value: t.name,
    className: "slot-edit-name",
    onCommit: () => {
    }
  })), Ce.push(Mt(o, {
    id: `slot-edit-kind-${i}`,
    label: () => p("slots.kind"),
    value: t.kind ?? "text",
    className: "slot-edit-kind",
    options: ["text", "image", "color"].map((d) => ({ value: d, label: d })),
    onCommit: () => {
    }
  })), Ce.push(Mt(r, {
    id: `slot-edit-layer-${i}`,
    label: () => p("slots.layerId"),
    title: () => p("slots.layerIdHint"),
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
  Ce.push(ct(s, {
    id: `slot-edit-save-${i}`,
    label: () => p("common.save"),
    className: "small slot-edit-save",
    onClick: () => c(!0)
  })), Ce.push(ct(a, {
    id: `slot-edit-cancel-${i}`,
    label: () => p("common.cancel"),
    className: "small",
    onClick: () => c(!1)
  })), e.addEventListener("keydown", (d) => {
    d.key === "Enter" && (d.preventDefault(), c(!0)), d.key === "Escape" && (d.preventDefault(), d.stopPropagation(), c(!1));
  }), e.querySelector(".slot-edit-name")?.focus();
}
let rd = 0;
async function wN() {
  if (!b.project) return;
  const e = ++rd, t = await Aw(b.project);
  e === rd && (vn = t, fr(), Pt(), ny());
}
function Dp(e, t, n) {
  const o = t - e.transform.x, r = n - e.transform.y;
  return o === 0 && r === 0 ? null : { op: "move", id: e.id, dx: o, dy: r };
}
function $p(e, t, n) {
  return t === e.transform.width && n === e.transform.height ? null : { op: "resize", id: e.id, width: t, height: n };
}
function xN(e) {
  if (!("id" in e) || e.op !== "update") return null;
  const t = e.id;
  if (typeof t != "string") return null;
  const n = Object.keys(e).filter((o) => o !== "op" && o !== "id" && o !== "expectedVersion").sort();
  return n.length > 0 ? `update:${t}:${n.join(",")}` : null;
}
const on = /* @__PURE__ */ new Set(), Xr = /* @__PURE__ */ new Set(), ai = /* @__PURE__ */ new WeakMap();
function $t(e) {
  let t = ai.get(e);
  return t || (t = structuredClone(e), hh(t, At(e)), ai.set(e, t), ai.set(t, t)), t;
}
window.addEventListener("beforeunload", (e) => {
  Lt.writing && e.preventDefault();
});
function Jr(e, { ids: t, content: n }) {
  if (!t) return /* @__PURE__ */ new Map([["page", At(e) ?? String(Te(e))]]);
  const o = new Map($e(Me(e)).map((a) => [a.layer.id, a])), r = /* @__PURE__ */ new Map(), s = (a) => (r.has(a) || r.set(a, [...o.values()].filter((i) => (i.parent ?? null) === a).map((i) => i.layer.id).join()), r.get(a));
  return new Map(t.map((a) => {
    const i = [], c = o.get(a);
    n && c && i.push(c.layer, s(c.parent ?? null), e.canvas.width, e.canvas.height);
    for (let d = c; d; d = o.get(d.parent ?? "")) {
      const { id: u, transform: f, visible: h, locked: m, protected: g, readOnly: y } = d.layer;
      i.push([u, f, h, m, g, y]);
    }
    return [a, i.length ? JSON.stringify(i) : ""];
  }));
}
function va(e, t = null, n = !1) {
  if (!e || !b.document || !Ye(e)) return null;
  const o = $t(b.document);
  return { target: e, ids: t, content: n, seen: Jr(o, { ids: t, content: n }), broken: !1, checked: o };
}
function ps(e, t) {
  if (e.broken) return !1;
  if (e.checked === t) return !0;
  const n = Jr(t, e);
  return [...e.seen].every(([o, r]) => r && n.get(o) === r) ? (e.checked = t, !0) : !1;
}
function ky() {
  return [...[...on].map(({ basis: e }) => e), ...Xr, ...Ur.commands().map(({ basis: e }) => e), b.drag?.basis, bt?.basis].filter((e) => e != null);
}
function Cy(e, t) {
  if (e.id === t.id)
    for (const n of ky()) {
      if (n.broken || n.target.project !== b.project || n.target.document !== t.id) continue;
      const o = Jr(e, n), r = Jr(t, n);
      for (const s of n.seen.keys()) n.seen.get(s) === o.get(s) && n.seen.set(s, r.get(s));
      n.checked = null;
    }
}
const It = /* @__PURE__ */ new Map();
let bo = null;
function To(e, t = b.selection) {
  const n = It.get(e);
  n && Xr.delete(n), It.delete(e);
  const o = va(jt(), [...t], !0);
  return o && (It.set(e, o), Xr.add(o)), o;
}
function Mo(e, t, n = "content") {
  if (!e) return !1;
  const o = b.document && Ye(e.target) ? $t(b.document) : null, r = o && Jr(o, e);
  if (!(o && r && (n === "page" || (n === "layers" ? [...r.values()].every(Boolean) : ps(e, o)))))
    return Li(e), Nt("command", new Re(o ? "versionConflict" : b.project === e.target.project ? "editNotSentPage" : "editNotSent", "not done", null)), !1;
  const a = bo;
  bo = e;
  try {
    t();
  } finally {
    bo = a;
  }
  return !0;
}
function Li(e) {
  if (e === It.get("dialog") || e === It.get("rename") || !b.document || !Ye(e.target)) return;
  Object.assign(e, { seen: Jr($t(b.document), e), broken: !1, checked: null });
  const t = It.get("tools");
  t && t !== e && t.ids?.join() === e.ids?.join() && Li(t);
}
function Ey() {
  const e = mt(), t = Ur.held();
  t || (S.deleteLayer.disabled = e.length === 0 || e.some((s) => !ht(s)), S.groupLayers.disabled = e.length < 2 || e.some((s) => !ht(s)));
  const n = It.get("tools");
  if (!e.length) {
    n && Xr.delete(n), It.delete("tools"), t || Ti.set([], !1);
    return;
  }
  const r = n && n.ids?.join() === b.selection.join() && Ye(n.target) ? n : To("tools");
  t || Ti.set(Dl(e, r), e.some((s) => !!s.protected));
}
function jN(e) {
  const t = It.get("tools");
  if (!t) return null;
  const n = { ...t, seen: new Map(t.seen) }, o = Dl(mt(), n).find((r) => r.kind === "item" && r.key === e.dataset.selectionAction);
  return o?.kind === "item" && !o.disabled ? { basis: n, run: o.run } : null;
}
let Cr = null;
async function sd(e, t, n) {
  Cr = e && { from: e, version: t.version, revision: t.revision ?? null };
  try {
    await n();
  } finally {
    Cr = null;
  }
}
function ya(e) {
  return e.operations.some(({ op: t }) => t === "move" || t === "resize" || t === "rotate");
}
function ad(e) {
  if (on.delete(e), e.dropped = !0, !ya(e) || !e.basis) return;
  const t = new Map(b.document && Ye(e.target) ? $e(Me(b.document)).map(({ layer: r, parent: s }) => [r.id, s]) : []), n = (r, s) => {
    for (let a = r; a; a = t.get(a)) if (a === s) return !0;
    return !1;
  }, o = [...on];
  for (const r of ky()) {
    if (r.broken || r.target.project !== e.target.project || r.target.document !== e.target.document) continue;
    const s = o.find((a) => a.basis === r);
    (s?.layers ?? r.ids ?? []).some((a) => e.layers.some((i) => n(a, i) || n(i, a))) && (r.broken = !0, s && ad(s));
  }
}
function Mu(e) {
  const t = [...on].filter((o) => o.target.project === b.project && o.target.document === e.id && ya(o));
  if (!t.length && !ai.has(e)) return !1;
  const n = new Map($e(Me(e)).map(({ layer: o }) => [o.id, o]));
  for (const { layer: o } of $e(Me($t(e)))) {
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
function Zr(e, t, n = va(e)) {
  const o = { target: e, operations: t, layers: SN(t), basis: n, dropped: !1, started: ++zv, selection: b.selection, opened: bo };
  return on.add(o), b.document && Ye(e) && ya(o) && Mu(b.document) && (it(), rs() && ja(mt())), o;
}
function SN(e) {
  return [...new Set(e.flatMap((t) => {
    const { id: n, ids: o } = t;
    return [n, ...Array.isArray(o) ? o : []].filter((r) => typeof r == "string");
  }))];
}
async function kN(e, t) {
  const n = on.has(e) && ya(e);
  if (ad(e), !b.document || !Ye(e.target) || (n && (Kt(), Mu(b.document), Pt(), it(), b.drag && (b.drag.previewActive = !1), Dy()), ut(), Ko(t) && !(t instanceof Re && ["versionConflict", "saveUncertain"].includes(t.code)))) return;
  let o;
  try {
    o = await Ny(e.target);
  } catch {
    return;
  }
  if (t instanceof Gi) {
    t.pageRead = !0;
    for (const r of [...on])
      r.target.project === e.target.project && r.target.document === e.target.document && r.basis && !ps(r.basis, o) && ad(r);
  }
}
async function Ny(e) {
  const t = await na(e.project, tt(e));
  return Ye(e) && dr(t), $t(t);
}
async function CN(e, t, n = () => !0) {
  if (e.dropped) throw new Re("editDropped", "an edit before this one was not saved", null);
  const { target: o, basis: r } = e, s = !!r?.ids;
  let a, i;
  try {
    i = $t(U1(o));
    const c = (d) => {
      if (!r) throw new Re("editNotSentPage", "edit not sent", null);
      if (!ps(r, d) || !n(d)) throw new Re(s ? "layersChanged" : "versionConflict", "edit not made", null);
    };
    c(i);
    for (let d = 2; ; d--)
      try {
        a = await t(o, i);
        break;
      } catch (u) {
        if (!s || d === 0 || !(u instanceof Re && u.code === "versionConflict")) throw u;
        i = await Ny(o), c(i);
      }
  } catch (c) {
    throw await kN(e, c), c;
  }
  if (on.delete(e), a.created?.length && Ye(o) && EN(e) && (b.selection = Py = a.created), !a.document) await sd(i, a, () => St());
  else if (Ye(o)) {
    const { document: c } = a;
    await sd(i, a, async () => dr(c));
  }
  return a;
}
let Py = null;
function EN(e) {
  if (Rt.isOpen() || rs() || Bo.isOpen() || b.editingText) return !1;
  if (b.selection === Py) return !0;
  const t = new Set($e(b.document ? Me(b.document) : []).map(({ layer: n }) => n.id));
  return b.selection.join() === e.selection.filter((n) => t.has(n)).join();
}
async function ba(e, t, n, { key: o = null, needs: r, done: s, onRefusal: a, silent: i = !1 } = {}) {
  let c = !1;
  return await Lt.enqueue({
    label: e,
    coalesceKey: o,
    run: async () => {
      const d = await CN(t, n, r);
      c = !0, (s || !qs || t.started > Fv) && (qs = !1, s ? s(d) : he(p("status.editDone", { version: d.version })));
    },
    onError: (d) => {
      !(t.dropped && d instanceof Re && d.code === "editDropped") && !i && Nt(e, d), t.opened && Li(t.opened);
      const f = It.get("tools");
      f && t.layers.some((h) => f.ids?.includes(h)) && Li(f), a?.(d);
    },
    onSuperseded: () => {
      on.delete(t);
    }
  }), c;
}
function Op(e, t, n) {
  return { project: e, document: t.id, layer: n.id, version: Te(t), revision: At($t(t)) ?? void 0, text: n.text, runs: n.runs ?? [] };
}
async function NN(e) {
  const t = UE(e);
  if (!t) return { status: "applied" };
  let n = !1;
  const o = await Lt.outcome("apply runs", async () => {
    const r = e.capture;
    if (b.project !== r.project || b.document?.id !== r.document) throw new Error(p("runs.notSent"));
    const s = $e(Me(b.document)).find((d) => d.layer.id === r.layer)?.layer;
    if (!s || Kr(s)) throw new Error(p("runs.notSent"));
    const a = $t(b.document), i = await rr(r.project, tt(r), t, r.version, !1, r.revision ?? null);
    n = !0;
    const c = i.document ?? await na(r.project, tt(r));
    if (b.project !== r.project || b.document?.id !== r.document) throw new Error(p("runs.notSent"));
    Hr.delete(Nl(r)), Cy(a, c), dr(c), he(p("status.editDone", { version: i.version }));
  });
  return o.status === "applied" ? { status: "applied" } : (Nt("apply runs", o.error), { status: n ? "committed" : o.error instanceof Re ? "refused" : "unknown", error: n ? p("runs.committed") : o.error instanceof Re ? ls(o.error) : `${p("runs.failed")} ${String(o.error)}` });
}
async function ye(e, t, n, o = jt(), r) {
  if (!o) return;
  const s = typeof t == "function";
  await ba(
    e,
    Zr(o, s ? [] : [t], r),
    async (a, i) => {
      const c = s ? t(i) : t;
      return c ? rr(a.project, tt(a), c, Te(i), !1, At(i)) : { version: Te(i), revision: At(i) ?? void 0 };
    },
    { key: s || r ? null : xN(t), onRefusal: n }
  );
}
async function PN(e, t) {
  await rn(e, t);
}
async function rn(e, t, n = jt(), o, r) {
  !n || t.length === 0 || await ba(
    e,
    Zr(n, t, o),
    (s, a) => kh(s.project, tt(s), e, t, Te(a), At(a)),
    { needs: r }
  );
}
function Ty(e) {
  const t = El(e.map(({ layer: o, x: r, y: s, width: a, height: i }) => ({ x: r, y: s, width: a, height: i, rotation: o.transform.rotation ?? 0 }))), n = e.length === 1 ? e[0] : null;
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
function gc(e, t, n, o) {
  if (e.button !== 0 || (e.preventDefault(), !b.document || S.canvas.getBoundingClientRect().width === 0) || b.drag && b.drag.pointerId !== e.pointerId || n === "resize" && !Zc()) return;
  Zo();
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
    basis: va(jt(), t.map(({ layer: a }) => a.id)),
    generation: ++bu,
    shift: e.shiftKey,
    alt: e.altKey,
    epoch: 0,
    moved: !1,
    pointer: { x: e.clientX, y: e.clientY },
    start: { left: s.left, top: s.top, scale: Au() },
    free: e.ctrlKey || e.metaKey,
    marks: [],
    turn: 0,
    ...Ty(t),
    preserveSelectionScale: n === "resize" && t.length === 1 && t[0]?.layer.type === "text"
  }, !TN(b.drag)) {
    bn !== null && Kt(), id(b.drag);
    const a = Vt;
    !b.drag.previewActive && a && a.pending.then(() => {
      b.drag && Vt === a && id(b.drag);
    });
  }
  try {
    r.setPointerCapture?.(e.pointerId);
  } catch {
    e.isTrusted && Yt();
  }
}
function TN(e) {
  return e.mode !== "move" || !b.document || Us === null || bn !== Te(b.document) ? !1 : (e.adoptedDelta = Us, e.previewActive = !0, Il(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0), !0);
}
function Ru(e) {
  return !b.project || !b.document ? null : `${b.project}:${Nn}:${[...e].sort().join(",")}`;
}
function My() {
  const e = Vt;
  if (Vt = null, !!e) {
    e.baseUrl && !_o.includes(e.baseUrl) && URL.revokeObjectURL(e.baseUrl), e.selectionUrl && !_o.includes(e.selectionUrl) && URL.revokeObjectURL(e.selectionUrl);
    for (const t of e.items ?? []) _o.includes(t.url) || URL.revokeObjectURL(t.url);
  }
}
async function Iu(e) {
  const t = Ru(e);
  if (!t || !b.project || !b.document) return;
  if (Vt?.key === t) return Vt.pending;
  My();
  const n = b.project, o = Te(b.document), r = ur(), s = {
    key: t,
    pending: Promise.resolve()
  };
  return Vt = s, s.pending = Promise.all([
    hi(Wo(n, o, r, { exclude: e, encode: "fast" })),
    hi(Wo(n, o, r, { only: e, encode: "fast" }))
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
function id(e) {
  if (e.mode === "resize") {
    Di(e);
    return;
  }
  const t = Vt;
  if (e.previewActive || t?.key !== Ru(e.ids) || !t.baseUrl || !t.selectionUrl) return;
  const n = document.createElement("img");
  n.id = "drag-preview-base", n.className = "drag-preview-image", n.alt = "", n.src = t.baseUrl;
  const o = document.createElement("img");
  o.id = "drag-preview-selection", o.className = "drag-preview-image drag-preview-selection", o.alt = "", o.src = t.selectionUrl, S.overlay.before(n, o), S.canvasImage.classList.add("drag-preview-hidden"), _o = [t.baseUrl, t.selectionUrl], e.previewActive = !0, Il(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
}
function Kt() {
  document.getElementById("drag-preview-base")?.remove(), document.getElementById("drag-preview-selection")?.remove(), document.querySelectorAll("[data-resize-preview-item]").forEach((e) => e.remove()), S.canvasImage.classList.remove("drag-preview-hidden");
  for (const e of _o) URL.revokeObjectURL(e);
  _o = [], bn = null, Us = null, My();
}
function Js(e) {
  return e.handle?.length === 2 && e.origins.length === 1 && e.origins[0]?.layer.type === "image" ? !e.shift : e.shift;
}
function Ml(e) {
  return !e.cancelled && e.generation === bu && Ye(e) && b.document !== null && e.basis !== null && ps(e.basis, $t(b.document));
}
function Zs(e) {
  e.capture.hasPointerCapture?.(e.pointerId) && e.capture.releasePointerCapture(e.pointerId);
}
function Zo() {
  const e = b.drag?.mode === "resize" ? b.drag : bt;
  e && (e.cancelled = !0, bu += 1, b.drag === e && (b.drag = null), bt = null, Zs(e), Kt(), delete S.canvas.dataset.resizePreview, it());
}
function Yt() {
  const e = b.drag;
  if (!e || e.mode === "resize") return Zo();
  e.cancelled = !0, b.drag = null, Zs(e), e.adoptedDelta ? Il(e, 0, 0) : Kt(), it();
}
function Ry(e, t, n) {
  const o = Jk(
    e.bounds,
    e.origins.length === 1 ? e.origins[0].rotation : 0,
    e.handle ?? "se",
    t,
    n,
    { ratio: Js(e), centre: e.alt },
    e.origins
  ), r = e.measurement;
  return o && r?.height !== void 0 && r.width === o.width && r.epoch === e.epoch && !Js(e) && (o.y += (o.height - r.height) / 2, o.height = r.height), o && Object.values(o).every(Number.isFinite) ? o : null;
}
function Iy(e, t) {
  return e.origins.map((n) => ({ origin: n, next: e.origins.length === 1 ? t : Yg(
    { x: n.absoluteX, y: n.absoluteY, width: n.width, height: n.height },
    e.bounds,
    t,
    !0
  ) }));
}
function MN(e, t) {
  const n = e.origins[0];
  if (e.origins.length !== 1 || n?.layer.type !== "text" || Js(e) || e.handle !== "e" && e.handle !== "w" || t.width === e.bounds.width || e.measurement?.width === t.width && e.measurement.epoch === e.epoch) return;
  const o = { width: t.width, epoch: e.epoch, pending: Promise.resolve(), height: void 0 };
  e.measurement = o, o.pending = jh(e.project, n.id, t.width).then((r) => {
    if (!Ml(e) || e.measurement !== o || e.epoch !== o.epoch || Js(e)) return;
    const s = Math.max(1, Math.ceil(r.height));
    Number.isFinite(s) && (o.height = s, b.drag === e && Rl(e));
  }).catch(() => {
  });
}
function Ts(e) {
  (e.previewActive || bn !== null || document.querySelector(".drag-preview-image")) && Kt(), e.previewActive = !1, S.canvas.dataset.resizePreview = "handles-only";
}
function Di(e) {
  if (!b.document || e.cancelled || !Ml(e)) return;
  const t = e.next, n = Zk(b.document, e.ids), o = t ? Iy(e, t) : [], r = o.some(({ origin: u, next: f }) => [
    { x: u.absoluteX, y: u.absoluteY, width: u.width, height: u.height },
    f
  ].some((h) => {
    const m = uu({ ...h, rotation: u.rotation });
    return m.x < 0 || m.y < 0 || m.x + m.width > b.document.canvas.width || m.y + m.height > b.document.canvas.height;
  })), s = S.canvasImage.getBoundingClientRect(), a = s.width === b.document.canvas.width && s.height === b.document.canvas.height, i = [...on].some((u) => Ye(u.target) && ya(u));
  if (!t || !n || r || !a || i) {
    Ts(e);
    return;
  }
  const c = Vt;
  if (!c || c.key !== Ru(e.ids) || !c.baseUrl) {
    Ts(e), Iu(e.ids).then(() => {
      b.drag === e && Di(e);
    });
    return;
  }
  if (!c.items) {
    Ts(e), c.itemsPending ??= (async () => {
      const u = [];
      try {
        for (const f of n) u.push({ id: f.id, url: await hi(Wo(e.project, e.version, ur(), { only: [f.id], encode: "fast" })) });
        if (Vt !== c) {
          for (const f of u) URL.revokeObjectURL(f.url);
          return;
        }
        c.items = u, b.drag === e && Di(e);
      } catch {
        for (const f of u) URL.revokeObjectURL(f.url);
      }
    })();
    return;
  }
  const d = c.items.map((u) => {
    const f = o.find(({ origin: h }) => h.id === u.id);
    return Qk(
      f.origin.layer,
      { x: f.origin.absoluteX, y: f.origin.absoluteY, width: f.origin.width, height: f.origin.height },
      f.next
    );
  });
  if (d.some((u) => !u)) {
    Ts(e);
    return;
  }
  if (!e.previewActive) {
    const u = document.createElement("img");
    u.id = "drag-preview-base", u.className = "drag-preview-image", u.alt = "", u.src = c.baseUrl, u.style.objectFit = "contain", S.overlay.before(u);
    for (const f of c.items) {
      const h = document.createElement("img");
      h.className = "drag-preview-image drag-preview-selection", h.dataset.resizePreviewItem = f.id, h.alt = "", h.src = f.url, h.style.objectFit = "contain", S.overlay.before(h);
    }
    S.canvasImage.classList.add("drag-preview-hidden"), _o = [c.baseUrl, ...c.items.map((f) => f.url)], e.previewActive = !0;
  }
  for (let u = 0; u < c.items.length; u += 1) {
    const f = document.querySelector(`[data-resize-preview-item="${CSS.escape(c.items[u].id)}"]`), h = d[u];
    f.style.transformOrigin = "0 0", f.style.transform = `matrix(${h[0]},${h[1]},${h[2]},${h[3]},${h[4] * s.width / b.document.canvas.width},${h[5] * s.height / b.document.canvas.height})`;
  }
  S.canvas.dataset.resizePreview = "items";
}
function Rl(e) {
  if (!Ml(e)) {
    Lu(e);
    return;
  }
  const t = Ry(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
  if (e.invalid = t === null, e.next = t ?? void 0, !t) {
    Ts(e);
    return;
  }
  MN(e, t);
  const n = S.overlay.querySelector(".handle-box");
  n && b.document && (n.style.left = `${t.x / b.document.canvas.width * 100}%`, n.style.top = `${t.y / b.document.canvas.height * 100}%`, n.style.width = `${t.width / b.document.canvas.width * 100}%`, n.style.height = `${t.height / b.document.canvas.height * 100}%`), Di(e);
}
function Il(e, t, n) {
  if (e.mode === "resize") {
    Rl(e);
    return;
  }
  if (!b.document || !e.previewActive) return;
  const o = document.getElementById("drag-preview-selection");
  if (!o) return;
  const r = b.document.canvas;
  o.style.transformOrigin = "0 0", e.mode === "move" ? o.style.transform = `translate(${((e.adoptedDelta?.x ?? 0) + t) / r.width * 100}%, ${((e.adoptedDelta?.y ?? 0) + n) / r.height * 100}%)` : (o.style.transformOrigin = `${(e.bounds.x + e.bounds.width / 2) / r.width * 100}% ${(e.bounds.y + e.bounds.height / 2) / r.height * 100}%`, o.style.transform = `rotate(${e.turn}deg)`);
}
function Au() {
  const e = S.canvas.getBoundingClientRect();
  return b.document && e.width !== 0 ? b.document.canvas.width / e.width : 1;
}
function Ay(e) {
  const t = b.drag;
  if (!t) return !1;
  const n = e.type === "keydown";
  if (e.key === "Escape")
    return n && (e.preventDefault(), Yt()), !0;
  if (e.key === "Control" || e.key === "Meta") {
    const o = n || e.ctrlKey || e.metaKey;
    return o !== t.free && (t.free = o, Qr(t)), !0;
  }
  return e.key !== "Shift" && e.key !== "Alt" ? !1 : (Ly(t, e.key === "Shift" ? n : e.shiftKey, e.key === "Alt" ? n : e.altKey), Qr(t), !0);
}
function Ly(e, t, n) {
  e.shift === t && e.alt === n || (e.shift = t, e.alt = n, e.epoch += 1, e.measurement = void 0);
}
function RN() {
  const e = Qo(), t = fs(), n = S.canvas.getBoundingClientRect(), o = Au(), r = Math.floor((e.left + t.left - n.left) * o), s = Math.floor((e.top + t.top - n.top) * o);
  return {
    x: r,
    y: s,
    width: Math.ceil((e.left + e.width - t.right - n.left) * o) - r,
    height: Math.ceil((e.top + e.height - t.bottom - n.top) * o) - s
  };
}
function zp(e) {
  const { snap: t, guides: n, margins: o } = or();
  if (!b.document || e.free || !t || e.mode === "resize" && e.origins.some(({ rotation: i }) => i % 360 !== 0)) return null;
  const r = Su(b.document), s = RN(), a = `${Nn}:${n}:${o}:${Object.values(s).join()}:${r === b.document.canvas ? "" : JSON.stringify(r.guides)}`;
  return e.snap?.key !== a && (e.snap = { key: a, lines: xv({ canvas: r, layers: Me(b.document), moving: new Set(e.ids), guides: n, margins: o, view: s }) }), e.snap.lines;
}
function Fp({ marks: e, ids: t }) {
  return (n) => {
    if (!e.length) return !0;
    const o = xv({ canvas: n.canvas, layers: Me(n), moving: new Set(t), guides: !0, margins: !0 });
    return e.every((r) => vE(o, r));
  };
}
function IN(e) {
  if (!b.document || !Ye(e)) return !1;
  const t = $e(Me(b.document)), n = e.ids.flatMap((o) => {
    const r = t.find(({ layer: u }) => u.id === o), s = r ? Tu(t, r.parent) : null;
    if (!r || !s || !ht(r.layer)) return [];
    const { x: a, y: i, width: c, height: d } = r.layer.transform;
    return [{ layer: r.layer, x: a + s.x, y: i + s.y, width: c, height: d }];
  });
  return n.length !== e.ids.length ? !1 : (Object.assign(e, Ty(n)), !0);
}
function Lu(e) {
  const t = e.cancelled || e.basis?.broken || !Ye(e);
  b.drag ? Yt() : Zo(), !t && (_v(), he(p("status.layersChanged"), "error"));
}
function Dy() {
  const e = b.drag ?? bt;
  if (!(!e || !b.document)) {
    if (!e.basis || !ps(e.basis, $t(b.document)) || !IN(e)) {
      Lu(e);
      return;
    }
    if (e.version = Te(b.document), e.snap = void 0, b.drag !== e) return Rl(e);
    !e.previewActive && e.mode !== "resize" && Iu(e.ids).then(() => {
      b.drag === e && id(e);
    }), e.moved && Qr(e);
  }
}
let js = { key: "", nodes: [] };
function $y(e) {
  if (!b.document) return;
  const { canvas: t } = b.document, n = e.map(({ axis: o, at: r }) => `${o}${r}`).join();
  if (!(n === js.key && js.nodes.every((o) => o.isConnected))) {
    for (const o of js.nodes) o.remove();
    js = { key: n, nodes: e.map(({ axis: o, at: r }) => {
      const s = document.createElement("div");
      return s.className = `smart-guide ${o}`, s.dataset.position = String(r), s.dataset.paper = Fw(t.background) ? "dark" : "light", s.style[o === "vertical" ? "left" : "top"] = xh(t, { axis: o, position: r }), s;
    }) }, S.overlay.append(...js.nodes);
  }
}
function Qr(e, t) {
  if (!b.document || (t && (e.pointer = { x: t.clientX, y: t.clientY }, e.free = t.ctrlKey || t.metaKey, e.mode === "resize" && Ly(e, t.shiftKey, t.altKey)), !e.moved && Math.hypot(e.pointer.x - e.startX, e.pointer.y - e.startY) <= gE)) return;
  const n = S.canvas.getBoundingClientRect();
  if (n.width === 0) return;
  e.moved = !0;
  const o = Au(), { start: r } = e, s = (d, u, f, h) => o === r.scale ? (d - u - (f - h)) * o : (d - f) * o - (u - h) * r.scale;
  let a = s(e.pointer.x, e.startX, n.left, r.left), i = s(e.pointer.y, e.startY, n.top, r.top);
  if (e.marks = [], e.mode === "move")
    ({ dx: a, dy: i, marks: e.marks } = yE(e.box, a, i, zp(e), sp * o));
  else if (e.mode === "resize") {
    const d = zp(e);
    d && ({ dx: a, dy: i, marks: e.marks } = bE(e.box, e.handle ?? "se", a, i, { ratio: Js(e), centre: e.alt }, d, sp * o));
  } else {
    const d = { x: e.bounds.x + e.bounds.width / 2, y: e.bounds.y + e.bounds.height / 2 }, u = { x: (e.startX - r.left) * r.scale - d.x, y: (e.startY - r.top) * r.scale - d.y };
    e.turn = (Math.atan2(u.y + i, u.x + a) - Math.atan2(u.y, u.x)) * 180 / Math.PI;
  }
  if (e.lastDelta = { x: a, y: i }, Il(e, a, i), e.mode === "resize") {
    if (b.drag !== e) return;
    e.marks = e.next ? wE(e.next, e.marks) : [];
  }
  $y(e.marks);
  const c = S.overlay.querySelector(".handle-box");
  c && (e.mode === "move" ? (c.style.left = `${(e.bounds.x + a) / b.document.canvas.width * 100}%`, c.style.top = `${(e.bounds.y + i) / b.document.canvas.height * 100}%`) : e.mode === "rotate" && (c.style.transform = `rotate(${(e.origins.length === 1 ? e.origins[0].rotation : 0) + e.turn}deg)`));
}
function Oy(e) {
  if (!b.document || e.length < 2) return [...e];
  const t = new Map($e(Me(b.document)).map(({ layer: n, parent: o }) => [n.id, o]));
  return e.filter((n) => {
    for (let o = t.get(n); o; o = t.get(o)) if (e.includes(o)) return !1;
    return !0;
  });
}
window.addEventListener("pointermove", (e) => {
  b.drag && e.pointerId === b.drag.pointerId && Qr(b.drag, e);
});
window.addEventListener("pointerup", async (e) => {
  const t = b.drag;
  if (!t || e.pointerId !== t.pointerId || (Qr(t, e), b.drag !== t)) return;
  if ($y([]), t.mode === "resize") {
    if (t.lastDelta ??= { x: 0, y: 0 }, Rl(t), b.drag = null, bt = t, Zs(t), await t.measurement?.pending, bt !== t) return;
    if (!Ml(t)) {
      Lu(t);
      return;
    }
    if (t.invalid) {
      Zo();
      return;
    }
    const s = Ry(t, t.lastDelta.x, t.lastDelta.y);
    if (!s) {
      Zo();
      return;
    }
    if (s.x === t.bounds.x && s.y === t.bounds.y && s.width === t.bounds.width && s.height === t.bounds.height) {
      bt = null, Kt(), it();
      return;
    }
    const a = [];
    for (const { origin: i, next: c } of Iy(t, s)) {
      const d = c.x - i.absoluteX, u = c.y - i.absoluteY;
      (d !== 0 || u !== 0) && a.push({ op: "move", id: i.id, dx: d, dy: u }), (c.width !== i.width || c.height !== i.height) && a.push({ op: "resize", id: i.id, width: c.width, height: c.height });
    }
    if (bt = null, !a.length) {
      Kt(), it();
      return;
    }
    bn = t.previewActive ? t.version + 1 : null, Us = null, await rn("resize selection", a, t, t.basis, Fp(t)), delete S.canvas.dataset.resizePreview;
    return;
  }
  b.drag = null, Zs(t);
  const { x: n, y: o } = t.lastDelta ?? { x: 0, y: 0 }, r = t.mode === "move" ? n === 0 && o === 0 ? [] : Oy(t.ids).map((s) => ({ op: "move", id: s, dx: n, dy: o })) : t.turn ? t.origins.map((s) => ({ op: "rotate", id: s.id, degrees: Math.round((s.rotation + t.turn) * 10) / 10 })) : [];
  if (!r.length) {
    bn === null && Kt();
    return;
  }
  bn = Te(b.document) + 1, Us = t.mode === "move" ? { x: (t.adoptedDelta?.x ?? 0) + n, y: (t.adoptedDelta?.y ?? 0) + o } : null, rn(t.mode === "move" ? "move selection" : "rotate selection", r, t, t.basis, Fp(t));
});
window.addEventListener("pointercancel", (e) => {
  b.drag?.pointerId === e.pointerId && Yt();
});
window.addEventListener("lostpointercapture", (e) => {
  b.drag?.pointerId === e.pointerId && Yt();
}, !0);
window.addEventListener("blur", Yt);
function wa() {
  if (!b.document) return [];
  const e = $e(Me(b.document));
  return e.flatMap(({ layer: t, parent: n }) => {
    if (!xn().includes(t.id)) return [];
    const o = Pu(e, n);
    return o ? [{
      layer: t,
      x: t.transform.x + o.x,
      y: t.transform.y + o.y,
      width: t.transform.width,
      height: t.transform.height
    }] : [];
  });
}
function AN(e = wa()) {
  if (e.length === 0) return null;
  if (e.length === 1) {
    const t = e[0];
    return { x: t.x, y: t.y, width: t.width, height: t.height };
  }
  return El(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function zy(e = wa()) {
  return e.length === 0 ? null : El(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function Du(e) {
  const t = e.getBoundingClientRect();
  return { left: t.left, top: t.top, width: t.width, height: t.height };
}
function Qo() {
  const e = S.stageViewport.getBoundingClientRect();
  return {
    left: e.left + S.stageViewport.clientLeft,
    top: e.top + S.stageViewport.clientTop,
    width: S.stageViewport.clientWidth,
    height: S.stageViewport.clientHeight
  };
}
function LN() {
  const e = Qo();
  return { x: e.left + e.width / 2, y: e.top + e.height / 2 };
}
function Fy() {
  if (!b.document) return;
  Ti.reposition(), S.stageViewport.classList.add("has-canvas"), S.stageViewport.classList.toggle("at-fit", b.zoom === null), S.stage.classList.add("has-canvas");
  const e = fs(), t = fu(b.document.canvas, b.zoom ?? ma(e)), n = Qo();
  nd = { width: n.width, height: n.height };
  const o = nv(n, e, gy, window.devicePixelRatio || 1), r = ry(o, oy(t));
  Cu = { insets: e, margins: r, pasteboard: o }, Ri = t.scale, Vo = t, Jo = { x: e.left + r.left, y: e.top + r.top }, S.canvas.style.width = `${t.width}px`, S.canvas.style.height = `${t.height}px`, S.canvas.style.margin = `${r.top}px ${r.right}px ${r.bottom}px ${r.left}px`, S.canvas.style.setProperty("--canvas-scale", String(t.scale)), S.stage.style.width = `${e.left + r.left + t.width + r.right + e.right}px`, S.stage.style.height = `${e.top + r.top + t.height + r.bottom + e.bottom}px`, sy(t);
}
function DN() {
  S.stageViewport.classList.remove("has-canvas", "at-fit"), S.stage.classList.remove("has-canvas"), S.stage.style.width = "", S.stage.style.height = "", S.canvas.style.margin = "";
}
let vc = null;
function $N() {
  const e = window.devicePixelRatio || 1;
  if (vc?.density !== e) {
    const t = document.createElement("div");
    t.className = "stage-scroll-probe", t.style.cssText = "position:absolute;top:0;left:0;width:100px;height:100px;overflow:scroll;visibility:hidden;contain:strict", document.body.append(t), vc = { density: e, x: t.offsetWidth - t.clientWidth, y: t.offsetHeight - t.clientHeight }, t.remove();
  }
  return vc;
}
function ON() {
  if (!b.document) return { x: 0, y: 0 };
  const e = fs(), t = fu(b.document.canvas, b.zoom ?? ma(e));
  return {
    x: e.left + (S.stageViewport.clientWidth - e.left - e.right - t.width) / 2,
    y: e.top + (S.stageViewport.clientHeight - e.top - e.bottom - t.height) / 2
  };
}
function $u(e) {
  const t = window.devicePixelRatio || 1, n = (o) => Math.round(o * t) / t;
  S.stageViewport.scrollLeft = n(Jo.x - e.x), S.stageViewport.scrollTop = n(Jo.y - e.y), Fn = { left: S.stageViewport.scrollLeft, top: S.stageViewport.scrollTop }, ds(!0);
}
function xa() {
  if (!b.document || !Fn) return !1;
  const e = S.stageViewport.scrollLeft, t = S.stageViewport.scrollTop;
  return Math.abs(e - Fn.left) < 0.75 && Math.abs(t - Fn.top) < 0.75 ? !1 : (Fn = { left: e, top: t }, b.pan = { x: Jo.x - e, y: Jo.y - t }, !0);
}
function Ou(e) {
  const t = e === null ? p("canvas.zoomFit") : `${ge(Math.round(e * 100))}%`;
  S.zoomValue.textContent !== t && (S.zoomValue.textContent = t);
}
function es() {
  b.document && (Mn(), xa(), Fy(), $u(b.pan ?? ON()), Ou(b.zoom), S.zoomValue.title = b.zoom === null ? p("canvas.zoomFitPercent", { percent: ge(Math.round(ma() * 100)) }) : p("canvas.zoomResetFit"), ds());
}
function Al() {
  !b.document || S.canvas.hidden || (b.zoom === null && (b.pan = null), es(), Zn());
}
function _y() {
  Wn !== 0 && window.cancelAnimationFrame(Wn), Wn = 0, xt = null, S.canvas.style.transform = "", S.canvas.classList.remove("camera-moving"), window.clearTimeout(yo), yo = 0, ha.clearWaiting(), zn.clearWaiting(), od = null, Fn = null, Cu = null, Vo = null, Et.layout(null), gn();
}
function Zn() {
  window.clearTimeout(yo), yo = window.setTimeout(() => {
    yo = 0, Mn(), dN(), ds(), gn();
  }, sN), gn();
}
function Ll() {
  if (!b.document || S.canvas.hidden) return null;
  const e = xt;
  if (e) {
    if (e.stale) {
      const o = S.canvas.getBoundingClientRect();
      e.left = o.left - e.painted.x, e.top = o.top - e.painted.y, e.view = Qo(), e.stale = !1;
    }
    return e;
  }
  const t = Du(S.canvas);
  if (t.width <= 0 || t.height <= 0) return null;
  const n = ga();
  return xt = {
    left: t.left,
    top: t.top,
    width: t.width,
    height: t.height,
    view: Qo(),
    from: n,
    zoom: n,
    x: 0,
    y: 0,
    painted: { x: 0, y: 0 },
    zoomed: !1,
    stale: !1
  }, S.canvas.classList.add("camera-moving"), xt;
}
function By(e) {
  const t = Cu;
  if (!t || !b.document) return;
  const n = e.zoomed ? fu(b.document.canvas, e.zoom) : { width: e.width, height: e.height };
  let o = e.view, r = t.margins;
  if (e.zoomed && b.zoom === null) {
    const i = $N();
    o = { ...o, width: Math.max(1, o.width - i.x), height: Math.max(1, o.height - i.y) }, r = nv(o, t.insets, gy, window.devicePixelRatio || 1);
  } else e.zoomed && (r = t.pasteboard);
  e.zoomed && "scale" in n && (r = ry(r, oy(n)));
  const s = dC(o, n, t.insets, r), a = (i, c) => Math.min(c.max, Math.max(c.min, i));
  e.x = a(e.left + e.x, s.left) - e.left, e.y = a(e.top + e.y, s.top) - e.top;
}
function Vy() {
  Wn === 0 && (Wn = window.requestAnimationFrame(() => {
    Wn = 0, zN();
  }));
}
function zN() {
  const e = xt;
  e && (S.canvas.style.transform = `translate3d(${e.x}px, ${e.y}px, 0) scale(${e.zoom / e.from})`, e.painted = { x: e.x, y: e.y }, e.zoomed && Ou(e.zoom), ds(!0));
}
function FN(e, t, n) {
  const o = Ll();
  o && (Hy(o, o.zoom * e, t, n), Vy(), Zn());
}
function Hy(e, t, n, o) {
  const r = Si(t), s = r / e.zoom;
  s !== 1 && (e.x = n - e.left - (n - e.left - e.x) * s, e.y = o - e.top - (o - e.top - e.y) * s, e.zoom = r, e.zoomed = !0), By(e);
}
function _N(e, t) {
  const n = Ll();
  if (!n) {
    S.stageViewport.scrollLeft -= e, S.stageViewport.scrollTop -= t;
    return;
  }
  (e !== 0 || t !== 0) && J1(), n.x += e, n.y += t, By(n), Vy(), Zn();
}
function Mn() {
  const e = xt;
  e && (e.stale && Ll(), xt = null, Wn !== 0 && window.cancelAnimationFrame(Wn), Wn = 0, S.canvas.style.transform = "", S.canvas.classList.remove("camera-moving"), b.document && (e.zoomed && (b.zoom = e.zoom), b.pan = {
    x: e.left + e.x - e.view.left,
    y: e.top + e.y - e.view.top
  }, Fy(), $u(b.pan), Ou(b.zoom), S.zoomValue.title = b.zoom === null ? p("canvas.zoomFitPercent", { percent: ge(Math.round(ma() * 100)) }) : p("canvas.zoomResetFit"), gn()));
}
function hs(e, t = LN()) {
  if (!b.document) return;
  if (Mn(), e === null) {
    b.zoom = null, b.pan = null, es(), Zn();
    return;
  }
  const n = Ll();
  n ? (Hy(n, e, t.x, t.y), n.zoomed = !0, n.zoom = Si(n.zoom), Mn()) : (b.zoom = Si(e), es()), Zn();
}
function er(e) {
  const t = jt();
  if (!b.document || !t) return;
  const n = $e(Me(b.document)), o = n.find(({ layer: y }) => y.id === e), r = o?.layer;
  if (r?.type !== "text" || !ht(r)) return;
  const s = Pu(n, o?.parent ?? null), a = va(t);
  if (!s || !a) return;
  S.overlay.querySelector(".inline-text-editor")?.remove();
  const i = BN(t, r.id), c = Ha.get(i), d = c !== void 0 && c.from !== r.text, u = document.createElement("textarea");
  u.className = "inline-text-editor", u.value = c?.text ?? r.text, u.setAttribute("aria-label", p("canvas.editText")), u.dataset.i18nAttr = "aria-label:canvas.editText", u.style.left = `${(r.transform.x + s.x) / b.document.canvas.width * 100}%`, u.style.top = `${(r.transform.y + s.y) / b.document.canvas.height * 100}%`, u.style.width = `${r.transform.width / b.document.canvas.width * 100}%`, u.style.height = `${r.transform.height / b.document.canvas.height * 100}%`, u.style.transformOrigin = "center", u.style.transform = `rotate(${r.transform.rotation ?? 0}deg)`, u.style.fontFamily = r.fontFamily, u.style.fontSize = `max(12px, calc(${r.fontSize}px * var(--canvas-scale, 1)))`, u.style.lineHeight = String(r.lineHeight ?? 1.2), u.style.textAlign = r.align ?? "left", u.style.color = z1(r.color) ?? "#000000", S.overlay.append(u);
  const f = document.createElement("p");
  d && (f.id = "text-draft-warning", f.className = "inline-text-warning", f.setAttribute("role", "alert"), f.dataset.i18n = "status.textDraftOld", f.textContent = p("status.textDraftOld"), f.style.left = u.style.left, f.style.top = u.style.top, u.setAttribute("aria-describedby", f.id), S.overlay.append(f));
  const h = b;
  h.editingText = { id: r.id, original: r.text }, Xr.add(a), u.focus(), u.select();
  let m = !1;
  const g = (y) => {
    if (m) return;
    m = !0;
    const x = u.value;
    if (u.remove(), f.remove(), h.editingText = null, $i = null, Xr.delete(a), y === "leave" && d && x !== r.text) {
      Ha.set(i, { text: x, from: c.from }), he(p("status.textKept"), "error"), it();
      return;
    }
    if (Ha.delete(i), y === "discard" || x === r.text) return it();
    ye("edit text", { op: "update", id: r.id, text: x }, (w) => {
      const C = b.document && Ye(t) ? b.document : null, j = C && $e(Me(C)).find((k) => k.layer.id === r.id)?.layer;
      if (!(j?.type === "text" && j.text === x)) {
        if (C && !j) {
          he(p("status.textLayerGone", { text: x }), "error");
          return;
        }
        Ha.set(i, { text: x, from: r.text }), j?.type === "text" && !b.drag && !bt && !b.editingText && !Lt.size && er(j.id), b.editingText?.id !== r.id ? he(p("status.textKept"), "error") : w instanceof Re && w.code === "versionConflict" && he(p("status.textKeptOpen"), "error");
      }
    }, t, a);
  };
  $i = () => g("leave"), u.addEventListener("keydown", (y) => {
    y.key === "Escape" ? (y.preventDefault(), g("discard")) : y.key === "Enter" && (y.ctrlKey || y.metaKey) && (y.preventDefault(), g("save"));
  }), u.addEventListener("blur", () => g("leave"));
}
let $i = null;
const Ha = /* @__PURE__ */ new Map(), BN = (e, t) => `${e.project}
${e.document}
${t}`;
function ja(e) {
  let t = rs() ? It.get("popover") : void 0;
  const n = b.document;
  if (t && !(n && Ye(t.target) && $e(Me(n)).some(({ layer: r }) => t.ids.includes(r.id))) && (Ch(!1), t = void 0), !t) return yi(() => _p(e, null));
  const o = bo;
  bo = t;
  try {
    yi(() => _p(mt(), t));
  } finally {
    bo = o;
  }
}
function _p(e, t) {
  for (const s of yc) s();
  yc = [];
  const n = wa(), o = AN(n);
  if (!o || e.length === 0) return;
  const r = [
    ["X", o.x, "x"],
    ["Y", o.y, "y"],
    ["W", o.width, "width"],
    ["H", o.height, "height"],
    ["°", e.length === 1 ? e[0]?.transform.rotation ?? 0 : 0, "rotation"]
  ];
  for (const [s, a, i] of r) {
    const c = Mt(S.positionFields, {
      id: `position-${i}`,
      label: s,
      type: "number",
      scrub: i === "width" || i === "height" ? { min: 1 } : {},
      value: String(Math.round(a * 10) / 10),
      className: "position-field-input",
      disabled: e.some((u) => !ht(u)) || i === "rotation" && e.length > 1,
      onCommit: (u) => {
        const f = Number(u);
        Number.isFinite(f) && !Mo(t, () => d(f)) && ja(mt());
      }
    }), d = (u) => {
      if (i === "x" || i === "y") {
        const f = i === "x" ? u - o.x : 0, h = i === "y" ? u - o.y : 0;
        rn("position selection", e.map((m) => ({ op: "move", id: m.id, dx: f, dy: h })));
      } else if (i === "rotation" && e[0])
        ye("rotate layer", { op: "rotate", id: e[0].id, degrees: u });
      else {
        if (i === "width" && e.length === 1 && e[0]?.type === "text") {
          const { id: m, transform: { height: g } } = e[0], y = Math.max(1, u);
          Yo("resize text box", async (x, w) => {
            const C = await jh(x.project, m, u).then((j) => Math.max(1, Math.ceil(j.height)), () => g);
            return kh(
              x.project,
              tt(x),
              "resize text box",
              [{ op: "resize", id: m, width: y, height: C }],
              Te(w),
              At(w)
            );
          });
          return;
        }
        const f = {
          ...o,
          width: i === "width" ? Math.max(1, u) : o.width,
          height: i === "height" ? Math.max(1, u) : o.height
        }, h = [];
        for (const m of n) {
          const g = n.length === 1 ? {
            x: m.x,
            y: m.y,
            width: i === "width" ? f.width : m.width,
            height: i === "height" ? f.height : m.height
          } : Yg(m, o, f), y = g.x - m.x, x = g.y - m.y;
          (y || x) && h.push({ op: "move", id: m.layer.id, dx: y, dy: x }), h.push({
            op: "resize",
            id: m.layer.id,
            width: g.width,
            height: g.height
          });
        }
        rn("resize selection", h);
      }
    };
    yc.push(c);
  }
}
let yc = [];
function Qn(e) {
  const t = e ?? !rs();
  if (Ch(t), !t) return;
  To("popover"), ja(mt());
  const o = S.inspector.querySelector(".position-button")?.getBoundingClientRect(), r = S.inspector.getBoundingClientRect().left + 8, s = S.structure.getBoundingClientRect().left, a = (o?.right ?? r + 320) - 320;
  S.positionPopover.style.left = `${Math.max(r, Math.min(s - 332, a))}px`, S.positionPopover.style.top = `${Math.min(window.innerHeight - 520, (o?.bottom ?? 100) + 8)}px`, S.positionPopover.querySelector("[data-canvas-anchor]")?.focus();
}
const qy = "assemblash-layer-clipboard-v1";
function Oi() {
  if (!b.project || !b.document || xn().length === 0) return !1;
  const e = $e(Me(b.document)), t = new Set(xn()), n = e.filter(({ layer: o, parent: r }) => t.has(o.id) && (!r || !t.has(r))).map(({ layer: o }) => structuredClone(o));
  return sessionStorage.setItem(qy, JSON.stringify({ project: b.project, layers: n })), he(Ke("editor.copiedLayers", n.length)), n.length > 0;
}
function Uy() {
  if (!b.project) return null;
  try {
    const e = JSON.parse(sessionStorage.getItem(qy) ?? "null");
    return e?.project === b.project && Array.isArray(e.layers) ? e.layers : null;
  } catch {
    return null;
  }
}
function Wy() {
  const e = Uy();
  if (!e || !b.project) {
    he(p("editor.nothingToPaste"), "error");
    return;
  }
  rn("paste layers", [{
    op: "insertLayerTree",
    sourceProject: b.project,
    layers: e,
    position: { at: "root" },
    offsetX: 20,
    offsetY: 20
  }]);
}
function zi(e = "delete selection") {
  const t = mt();
  t.length === 0 || t.some((n) => !ht(n)) || rn(e, t.map((n) => ({ op: "delete", id: n.id })));
}
function qa(e) {
  const t = xn()[0];
  if (!b.document || !t || xn().length !== 1) return;
  const n = (o) => {
    const r = $e(Me(o)), s = r.find(({ layer: f }) => f.id === t);
    if (!s || !ht(s.layer)) return null;
    const a = s.parent ? r.find(({ layer: f }) => f.id === s.parent)?.layer : null, i = a?.type === "group" ? a.children ?? [] : Me(o), c = i.findIndex((f) => f.id === t), d = i.length - 1, u = { front: d, forward: Math.min(d, c + 1), backward: Math.max(0, c - 1), back: 0 }[e];
    return u === c ? null : { op: "reorder", id: t, to: s.parent ? { at: "in", parent: s.parent, index: u } : { at: "root", index: u } };
  };
  !on.size && !n(b.document) || ye(`send ${e}`, n);
}
function Qs(e, t) {
  Rt.open(Dl(mt(), To("menu")), e, t);
}
function Dl(e, t) {
  const n = e.length > 0 && e.every(ht), o = e.length === 1 ? e[0] : null, r = [], s = (c, d, u, f = !1, h) => {
    r.push({ kind: "item", key: c, icon: d, disabled: f, run: () => {
      Mo(t, u, h);
    } });
  }, a = () => {
    r.push({ kind: "separator" });
  };
  o?.type === "text" && (s("context.editText", "ph-pencil-simple", () => er(o.id), !n, "layers"), a()), s("context.cut", "ph-scissors", () => {
    Oi() && zi("cut layers");
  }, !n), s("context.copy", "ph-copy", () => {
    Oi();
  }, e.length === 0, "layers"), s("context.paste", "ph-clipboard-text", Wy, !Uy(), "page"), s("context.duplicate", "ph-copy-simple", () => {
    rn("duplicate", e.map((c) => ({ op: "duplicate", id: c.id })));
  }, !n), s("context.delete", "ph-trash", () => zi(), !n), a(), s("context.bringFront", "ph-arrow-line-up", () => qa("front"), !o || !n), s("context.bringForward", "ph-arrow-up", () => qa("forward"), !o || !n), s("context.sendBackward", "ph-arrow-down", () => qa("backward"), !o || !n), s("context.sendBack", "ph-arrow-line-down", () => qa("back"), !o || !n), a(), s("context.group", "ph-stack", () => {
    ye("group", { op: "group", ids: e.map((c) => c.id) });
  }, e.length < 2 || !n), s("context.ungroup", "ph-stack-minus", () => {
    o && ye("ungroup", { op: "ungroup", id: o.id });
  }, o?.type !== "group" || !n);
  const i = e.length > 0 && e.every((c) => c.locked);
  return s(i ? "context.unlock" : "context.lock", i ? "ph-lock-open" : "ph-lock", () => {
    const c = e.filter((d) => !!d.locked === i).map((d) => ({ op: "setLocked", id: d.id, locked: !i }));
    o && c[0] ? ye(i ? "unlock layer" : "lock layer", c[0]) : c.length && rn(i ? "unlock layers" : "lock layers", c);
  }, !e.length || e.some((c) => Kr(c, !0) !== null)), s(o?.visible === !1 ? "context.show" : "context.hide", o?.visible === !1 ? "ph-eye" : "ph-eye-slash", () => {
    o && ye(o.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: o.id, visible: o.visible === !1 });
  }, !o || !n), s("context.rename", "ph-pencil-simple", () => {
    if (!o) return;
    Ro("layers");
    const c = S.layers.querySelector(`[data-id="${CSS.escape(o.id)}"]`);
    c && (c.focus(), c.dispatchEvent(new KeyboardEvent("keydown", { key: "F2", bubbles: !0 })));
  }, !o || !n, "layers"), a(), s("context.alignLeft", "ph-align-left-simple", () => wr("left"), !n), s("context.alignHorizontalCenters", "ph-align-center-horizontal", () => wr("centerHorizontal"), !n), s("context.alignRight", "ph-align-right-simple", () => wr("right"), !n), s("context.alignTop", "ph-align-top-simple", () => wr("top"), !n), s("context.alignVerticalMiddles", "ph-align-center-vertical", () => wr("centerVertical"), !n), s("context.alignBottom", "ph-align-bottom-simple", () => wr("bottom"), !n), s("context.distributeHorizontally", "ph-columns", () => {
    ye("distribute horizontally", { op: "distribute", ids: e.map((c) => c.id), axis: "horizontal" });
  }, !n || e.length < 3), s("context.distributeVertically", "ph-rows", () => {
    ye("distribute vertically", { op: "distribute", ids: e.map((c) => c.id), axis: "vertical" });
  }, !n || e.length < 3), r;
}
function wr(e) {
  if (!b.document) return;
  const t = mt(), n = t.map((a) => a.id);
  if (t.length !== 1) {
    ye("align selection", { op: "align", ids: n, edge: e });
    return;
  }
  const o = zy(wa());
  if (!o) return;
  let r = 0, s = 0;
  e === "left" && (r = -o.x), e === "centerHorizontal" && (r = b.document.canvas.width / 2 - (o.x + o.width / 2)), e === "right" && (r = b.document.canvas.width - (o.x + o.width)), e === "top" && (s = -o.y), e === "centerVertical" && (s = b.document.canvas.height / 2 - (o.y + o.height / 2)), e === "bottom" && (s = b.document.canvas.height - (o.y + o.height)), (r !== 0 || s !== 0) && ye("align layer to canvas", { op: "move", id: t[0].id, dx: r, dy: s });
}
function Fi(e) {
  Yt(), He("open", () => Ca(e), "read");
}
const Sa = /* @__PURE__ */ new Map();
let Ky = [];
function $l(e) {
  return e.record.state.document?.name ?? Sa.get(e.id) ?? e.id;
}
const Gy = Z("project-tabs-root"), qo = new $v(Gy, () => !Lt.active && qv()), VN = lE({
  images: qo,
  activate: (e) => {
    de.active?.id !== e && (Yt(), He("switch tab", () => Ca(e), "read"));
  },
  close: (e) => {
    Yt(), He("close tab", () => qN(e));
  },
  move: (e, t) => {
    de.move(e, t) && (cn(), Gn());
  }
}, Gy);
function cn() {
  VN.setTabs(de.all.map((e) => ({
    id: e.id,
    name: $l(e),
    active: e === de.active,
    changed: e.changed,
    group: e.group,
    revision: e.record.state.document ? e.record.thumbnailRevision : null
  }))), S.home.setAttribute("aria-pressed", String(de.active === null));
}
async function HN(e) {
  const n = (await Gw(e)).pages.map((s) => s.project), o = QC(n, de.all.map((s) => s.id));
  if (o.kind === "empty") {
    he(p("pageSets.empty", { set: e }), "error");
    return;
  }
  if (o.kind === "tooMany") {
    he(p("pageSets.tooMany", { set: e, count: o.count, max: o.max }), "error");
    return;
  }
  const r = [];
  try {
    for (const s of o.toOpen) r.push([s, await Nd(s, sr(s))]);
  } catch (s) {
    for (const [a] of r) await wh(a).catch(() => !1);
    throw s;
  }
  ka();
  for (const [s, a] of r) {
    const { entry: i } = de.open(s, () => vu(s));
    i.record.state.document = a, i.record.thumbnailRevision++;
  }
  de.arrange(o.order), de.setGroup(e, o.pages), await ts(de.find(o.pages[0])), Gn(), he(p("pageSets.opened", { set: e, count: o.pages.length }));
}
let ld = Promise.resolve();
function Yy(e) {
  e.layerQuery = Ws, e.historySnapshot = vn, e.activeDock = qr, e.addSection = S.addPanel.classList.contains("collapsed") ? null : ta, e.templateDraft = Xn.draft(), e.templateOpen = e.addSection === "add-template-section" && S.openTemplates.hidden, Ut?.keep();
}
En.configure({
  status: wu,
  discard: vv,
  canSave: GC,
  failedWrites: () => Gc,
  async save(e, t) {
    const n = await Lt.outcome("save tabs", async () => {
      if (Gc !== t || b.drag || bt || b.editingText || document.querySelector("[data-scrubbing], [data-unapplied-paint]") || [...Hr.values()].some((s) => s.pending))
        throw new Error("unfinished edit");
      Mn(), xa(), de.active && Yy(de.active.record);
      const o = Xy();
      await ld, await bh(o);
      const r = pu(await ch());
      if (r.active !== o.active || JSON.stringify(r.projects) !== JSON.stringify(o.projects))
        throw new Error("the workspace did not confirm the open tabs");
      KC({
        identity: e,
        active: o.active,
        home: !de.active,
        runs: [...Hr.values()],
        tabs: de.all.map(({ id: s, changed: a, group: i, record: c }) => {
          if (!c.state.document) throw new Error("tab still loading");
          const { selection: d, zoom: u, pan: f } = c.state, h = c.templateDraft, m = c.state.document.id;
          return {
            id: s,
            document: m,
            changed: a,
            group: i,
            selection: d,
            zoom: u,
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
function Xy() {
  const e = de.serialize();
  return e.active === null && Gt !== null && de.has(Gt) && (e.active = Gt), e;
}
function Gn() {
  const e = Xy();
  ld = ld.then(() => bh(e)).catch((t) => {
    console.error("could not save the open tabs", t);
  });
}
function ka() {
  sP(), $i?.();
  const e = de.active;
  if (!e) return;
  const t = e.record;
  Yt(), Jn.cancel(), Mn(), xa(), _y(), Yy(t), b.drag = null, Rt.close(), Qn(!1), Kt(), Jy(), ri++, td++, rd++, ao.clear();
}
function Jy() {
  Ai(null), si = null, delete S.canvasImage.dataset.previewName, Ii = null, Kn = null, Yr();
}
function Uo(e) {
  de.activate(e?.id ?? null), e && (kd(e.id), wn.snapshot().visible && (wn.hide(), ta === "add-fonts-section" && Rn()), S.canvasEmpty.hidden = !0), Gt = null;
  const t = e?.record;
  if (b = t?.state ?? gu(null), Tv(b.document), vh(b.project, b.document), Ws = t?.layerQuery ?? "", vn = t?.historySnapshot ?? null, qr = t?.activeDock ?? "layers", t && !Bp) {
    Bp = !0;
    const n = ks("view");
    if ((n === "history" || n === "activity" || n === "properties") && (qr = n), !sn()) {
      const o = ks("drawer");
      o === "closed" ? t.addSection = null : o && ea.some(([r]) => r === o) && (t.addSection = o);
    }
    S.structure.classList.toggle("dock-closed", ks("dock") === "closed"), S.dockToggle.setAttribute("aria-expanded", String(zl())), dd = ks("panels") === "hidden";
  }
  if (fr(), Po.setCurrentProject(e?.id ?? null), t && t.addSection !== void 0) {
    if (t.addSection === null) Rn();
    else if (t.addSection !== ta || S.addPanel.classList.contains("collapsed")) {
      const n = ea.find(([o]) => o === t.addSection);
      n && ms(n[0], n[2]);
    }
  }
  cn();
}
async function Ca(e) {
  const t = de.active, n = Gt;
  if (e && !de.has(e) && !Bu()) return;
  if (t && t.id === e) {
    b.selection = [], Kt(), await cd();
    return;
  }
  if (ka(), e === null) {
    Uo(null), Lr(), Gn();
    return;
  }
  const o = de.find(e);
  if (o) {
    await ts(o), Gn();
    return;
  }
  const { entry: r } = de.open(e, () => vu(e));
  try {
    Uo(r), await cd();
  } catch (s) {
    throw de.close(r.id), Uo(null), Gt = n, t && de.has(t.id) ? await ts(t).catch(() => Lr()) : Lr(), s;
  }
  cn(), Gn();
}
async function ts(e) {
  Uo(e);
  const t = e.record;
  if (!b.document) {
    await cd(t.templateDraft);
    return;
  }
  try {
    await St();
  } catch (n) {
    throw dr(b.document), n;
  }
  await Xn.projectChanged(t.templateDraft), t.addSection === "add-template-section" && Fl(t.templateOpen), Ol(), cn(), he(p("projects.opened", { name: $l(e) }));
}
async function qN(e) {
  const t = de.find(e);
  if (!t) return;
  const n = $l(t), o = de.active === t;
  o && ka();
  const { next: r } = de.close(e);
  Gt === e && (Gt = de.all[0]?.id ?? null), qo.forget(e), cn();
  const s = Cd(e);
  o && await yy(), await s, ju(e), await wh(e), o && (r ? await ts(r) : (Uo(null), Lr())), Gn(), he(p("tabs.closed", { name: n }));
}
async function UN(e) {
  const t = de.find(e);
  if (!t) return;
  const n = de.active === t;
  n && ka();
  const { next: o } = de.close(e);
  Gt === e && (Gt = de.all[0]?.id ?? null), qo.forget(e), Cd(e), ju(e), Yi(e, null), n && (o ? await ts(o) : (Uo(null), Lr())), cn(), Gn();
}
async function WN(e, t, n) {
  const o = n ? { projects: n.tabs.map((s) => s.id), active: n.active } : pu(t);
  for (const s of o.projects)
    if (!(de.has(s) || e && e.size <= lo && !e.has(s)))
      try {
        const a = await Nd(s, await Pl(s));
        oa(s, tt({ project: s, document: a.id }));
        const { entry: i } = de.open(s, () => vu(s));
        i.record.state.document = a;
        const c = n?.tabs.find((d) => d.id === s && d.document === a.id);
        if (c && n) {
          i.changed = c.changed, i.group = c.group, i.record.state.selection = c.selection, i.record.state.pan = c.pan, i.record.state.zoom = c.zoom === null ? null : Si(c.zoom), i.record.layerQuery = c.layerQuery, i.record.activeDock = c.activeDock, i.record.addSection = c.addSection, i.record.templateOpen = c.templateOpen, i.record.canvasDrafts = new Map(c.pageCanvases ?? []), c.canvas && i.record.canvasDrafts.set(a.id, c.canvas), c.template && (i.record.templateDraft = { ...c.template, values: new Map(c.template.values) });
          for (const d of n.runs)
            d.capture?.project !== s || d.capture.document !== a.id || !Array.isArray(d.rows) || (d.rows = d.rows.map((u) => ({ ...u, key: Uc().key })), Hr.set(Nl(d.capture), d));
        }
      } catch (a) {
        console.error(`could not restore the tab of ${s}`, a);
      }
  if (de.size === 0) return;
  const r = de.find(o.active) ?? de.all[0];
  try {
    await ts(r);
  } catch (s) {
    Nt("open", s);
  }
  cn(), Gn();
}
function Ol() {
  S.renameProject.disabled = !b.project, S.duplicateProject.disabled = !b.project, S.deleteProject.disabled = !b.project, S.reload.disabled = !b.project;
}
async function cd(e = null) {
  try {
    await St();
  } catch (t) {
    const n = t instanceof Re ? t.details : null, o = n && typeof n.pid == "number" ? n.pid : null;
    if (!(t instanceof Re) || t.code !== "projectLocked" || o === null || !b.project)
      throw t;
    const r = Sa.get(b.project) ?? b.project;
    if (!window.confirm(p("projects.recoverLockConfirm", { pid: o, tab: r }))) throw t;
    await Lw(b.project, o), await St(), he(p("projects.recovered"));
  }
  if (await Xn.projectChanged(e), Ol(), cn(), he(p("projects.opened", { name: b.document?.name ?? b.project ?? "" })), b.project)
    try {
      const t = await Dw(b.project);
      if (t.reclaimedLock) {
        const { pid: n, host: o } = t.reclaimedLock;
        he(
          p("projects.reclaimedLock", { pid: n, host: o })
        );
      }
    } catch (t) {
      console.error("could not check for an automatically reclaimed lock", t);
    }
}
S.reload.addEventListener("click", () => {
  He("reload", async () => {
    await St(), he(p("projects.refreshed"));
  }, "read");
});
S.newProject.addEventListener("click", () => {
  Po.setOpen(!1), Yv.open();
});
let Gt = null;
async function Zy() {
  const e = de.active;
  e && (ka(), Uo(null), Gt = e.id, Lr());
}
function zu() {
  if (!de.active) {
    S.canvasEmpty.scrollTop = 0;
    return;
  }
  Yt(), He("home", Zy, "read");
}
S.home.addEventListener("click", zu);
Z("home-logo").addEventListener("click", zu);
S.agents.addEventListener("click", () => {
  Jc.open();
});
const ea = [
  ["add-text-section", "toolbar.textButton", S.addText],
  ["add-shape-section", "toolbar.elementsButton", S.addShape],
  ["add-upload-section", "toolbar.uploadsButton", S.addImage],
  ["add-template-section", "toolbar.templatesButton", S.templatesToggle],
  ["add-fonts-section", "toolbar.fontsButton", S.addFonts]
];
function Qy(e) {
  for (const t of [S.selectTool, S.addText, S.addShape, S.addImage, S.templatesToggle, S.addFonts]) {
    const n = t === e;
    t.classList.toggle("active", n), t.setAttribute("aria-pressed", String(n));
  }
}
let ta = "add-text-section", Bp = !1, dd = !1;
function sn() {
  return window.matchMedia("(max-width: 900px)").matches;
}
function zl() {
  return sn() ? S.structure.classList.contains("mobile-open") : !S.structure.classList.contains("dock-closed");
}
function An(e) {
  e && Eo(!1, !1), sn() ? S.structure.classList.toggle("mobile-open", e) : (S.structure.classList.toggle("dock-closed", !e), b.project && os("dock", e ? "open" : "closed")), S.dockToggle.setAttribute("aria-expanded", String(zl()));
}
function Ir() {
  return S.workspace.classList.contains("panels-hidden");
}
function Eo(e, t = !0) {
  if (e === Ir() || e && S.canvas.hidden) return;
  const n = document.activeElement, o = S.templatesPanel, r = n instanceof HTMLElement && [S.addPanel, S.structure, S.inspector, document.getElementById("selection-tools-root"), S.selectTool.closest(".toolrail"), S.positionPopover, o].some((s) => s?.contains(n));
  S.workspace.classList.toggle("panels-hidden", e), b.project && os("panels", e ? "hidden" : "shown"), yw(e), e && (Qn(!1), o.classList.contains("open") && (Xn.setOpen(!1), S.openTemplates.hidden = !1), r && (S.canvas.hidden ? S.panelsToggle.getClientRects().length > 0 ? S.panelsToggle : S.home : S.canvas).focus()), t && he(e ? p("panels.hiddenStatus", { keys: fh("panels.toggle") }) : p("panels.shownStatus"));
}
let Ds = null;
function ms(e = "add-text-section", t = S.addText) {
  Eo(!1, !1), ta = e, b.project && !sn() && os("drawer", e), Wr.setVisible(e === "add-fonts-section");
  const n = document.activeElement;
  n instanceof HTMLButtonElement && !S.addPanel.contains(n) ? Ds = n : (S.addPanel.classList.contains("collapsed") || !Ds) && (Ds = t), S.addPanel.classList.remove("collapsed"), sn() && An(!1);
  const o = ea.find(([r]) => r === e)?.[1] ?? "toolbar.textButton";
  S.addPanelTitle.dataset.i18n = o, S.addPanelTitle.textContent = p(o);
  for (const [r] of ea) {
    const s = document.getElementById(r);
    s && (s.hidden = r !== e);
  }
  Fl(e === "add-template-section"), S.addPanel.scrollTop = 0, Qy(t);
}
function Fl(e = !0) {
  const t = e && Xn.isVisible();
  Xn.setOpen(t), S.openTemplates.hidden = t;
}
function Rn() {
  b.project && !sn() && os("drawer", "closed"), Wr.setVisible(!1), S.addPanel.classList.add("collapsed"), Qy(S.selectTool);
}
function KN() {
  const e = Ds;
  Rn(), Ds = null, e && e.isConnected && e.getClientRects().length > 0 ? e.focus() : S.canvas.hidden || S.canvas.focus();
}
S.addPanelClose.addEventListener("click", Rn);
S.addText.addEventListener("click", () => ms("add-text-section", S.addText));
S.addShape.addEventListener("click", () => ms("add-shape-section", S.addShape));
S.addImage.addEventListener("click", () => ms("add-upload-section", S.addImage));
S.templatesToggle.addEventListener("click", () => ms("add-template-section", S.templatesToggle));
S.addFonts.addEventListener("click", () => {
  He("fonts", () => tr(), "read");
});
async function tr(e = !1) {
  ms("add-fonts-section", S.addFonts), await Wr.reload(), e && Wr.focusInstall();
}
async function GN(e) {
  try {
    return ((await nh()).packs.mono ?? []).find((n) => e.includes(n));
  } catch {
    return;
  }
}
class Fu extends Error {
}
async function YN(e) {
  const t = jt();
  t && await ba(`add ${e}`, Zr(t, []), (n, o) => XN(e, n, o), {
    done: ({ created: n }) => {
      const o = { plain: "text.plain", heading: "text.heading", subheading: "text.subheading", body: "text.body", caption: "text.caption" }[e];
      he(p("editor.addedText", { preset: p(o) }));
      const [r] = n ?? [];
      r && b.selection.join() === r && er(r);
    },
    // Text needs a font, and this is a browser: sending somebody to a command
    // line for the one thing the page just refused to do is the defect, not
    // the fix. The panel that installs fonts opens instead, on the button,
    // where the full explanation of the install is written.
    onRefusal: (n) => {
      n instanceof Fu && tr(!0).catch((o) => Nt("fonts", o));
    }
  });
}
async function XN(e, t, n) {
  const o = await Yw(), r = (e === "caption" ? await GN(o) : void 0) ?? o[0];
  if (!r) throw new Fu();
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
  return rr(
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
    Te(n),
    !1,
    At(n)
  );
}
async function JN(e, t, n) {
  const o = {
    rect: { width: 320, height: 240 },
    ellipse: { width: 320, height: 240 },
    line: { width: 400, height: 24 }
  }[e], r = {
    x: Math.round((n.canvas.width - o.width) / 2),
    y: Math.round((n.canvas.height - o.height) / 2),
    width: o.width,
    height: o.height
  }, s = e === "line" ? { stroke: { color: Vv, width: Hv } } : { fill: yu }, a = e === "rect" ? { kind: "rect", cornerRadius: 0 } : { kind: e };
  return rr(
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
    Te(n),
    !1,
    At(n)
  );
}
async function ZN(e, t, n) {
  const s = {
    x: Math.round((n.canvas.width - 320) / 2),
    y: Math.round((n.canvas.height - 240) / 2),
    width: 320,
    height: 240
  };
  return rr(
    t.project,
    tt(t),
    {
      op: "create",
      position: { at: "root" },
      transform: s,
      type: "shape",
      shape: { kind: "path", d: e },
      fill: yu
    },
    Te(n),
    !1,
    At(n)
  );
}
S.addPanel.addEventListener("click", (e) => {
  const t = e.target, o = t.closest("[data-text-preset]")?.dataset.textPreset, r = jt();
  o && YN(o);
  const s = t.closest("[data-shape]")?.dataset.shape;
  if (s === "rect" || s === "ellipse" || s === "line") {
    const a = { rect: "shapes.rectangle", ellipse: "shapes.ellipse", line: "shapes.line" }[s];
    Yo(
      `add ${s}`,
      (i, c) => JN(s, i, c),
      r,
      () => he(p("editor.addedShape", { kind: p(a) }))
    );
  }
  s === "path" && r && fa("editor.addPathTitle", "editor.pathDataLabel", "editor.addPathButton", (a) => {
    Yo("add path", (i, c) => ZN(a, i, c), r, () => he(p("editor.addedPath")));
  });
});
S.undo.addEventListener("click", () => {
  const e = [...on].at(-1);
  us("undo", async (t) => {
    e?.dropped || await eb(t, "undo", Eh);
  });
});
S.redo.addEventListener("click", () => {
  us("redo", (e) => eb(e, "redo", fx));
});
async function eb(e, t, n) {
  const o = vo(), r = Xo(), s = b.document && $t(b.document), a = await n(e);
  if (await Pl(e), b.project !== e) return;
  const i = ot.get(e)?.root, c = i && r ? Xw(i, o, vo(), r, a.pageId ?? null) : null;
  if (c?.list) {
    dy(e, o, vo()), await St(c.page), he(p(t === "undo" ? "status.undoPagesDone" : "status.redoPagesDone"));
    return;
  }
  if (he(p(t === "undo" ? "status.undoDone" : "status.redoDone", { version: a.version })), c && c.page !== r) await ku(c.page);
  else {
    const d = s && a.version === Te(s) + (t === "undo" ? -1 : 1);
    await sd(d ? s : null, a, () => St());
  }
}
S.exportButton.addEventListener("click", () => Gv.open());
Jw((e) => ud(
  e,
  e.type === "image/svg+xml" || e.name.toLowerCase().endsWith(".svg") ? "svg" : "image"
));
Zw(QN);
function QN(e) {
  Yo(
    "add asset",
    (t, n) => tb(t, n, e, At(n)),
    void 0,
    (t) => he(p("uploads.addedVersion", { name: px(e), version: t.version }))
  );
}
function tb(e, t, n, o, r = n.mediaType === "image/svg+xml", s) {
  const { width: a, height: i } = Xk(n, t.canvas), c = {
    x: Math.round(s?.x ?? (t.canvas.width - a) / 2),
    y: Math.round(s?.y ?? (t.canvas.height - i) / 2),
    width: a,
    height: i
  };
  return rr(e.project, tt(e), {
    op: "create",
    position: { at: "root" },
    transform: c,
    asset: n.id,
    ...r ? { type: "svg" } : { type: "image", fit: "contain" }
  }, Te(t), !1, o);
}
async function nb(e, t, n) {
  const { asset: o, version: r } = await vd(e.project, tt(e), n);
  if (r !== Te(t)) throw new Re("versionConflict", "edit not made", null);
  return o;
}
function ob(e, t, n, o, r) {
  return new Promise((s, a) => {
    const i = () => !!(n && b.document && Ye(t) && !ps(n, $t(b.document)));
    let c = n ? null : Zr(t, []);
    if (n && !Mo(n, () => {
      c = Zr(t, []);
    })) return a(new Error(p(i() ? "status.dialogOld" : b.project === t.project ? "status.editNotSentPage" : "status.editNotSent")));
    ba(e, c, o, {
      done: r,
      silent: !0,
      onRefusal: (d) => a(new Error(i() ? p("status.dialogOld") : d instanceof Re ? d.code === "malformedRequest" ? d.message : ls(d) : d instanceof Gi ? Kv(d) : String(d)))
    }).then((d) => {
      d && s();
    });
  });
}
Z("open-generated").addEventListener("click", () => {
  const e = jt();
  if (!e) {
    he(p("generated.needsProject"), "error");
    return;
  }
  Uv.insert((t) => ob("insert generated layer", e, null, async (n, o) => {
    const r = await Qw(n.project, tt(n), t, Te(o));
    return { version: r.version, created: [r.layer] };
  }, (n) => he(p("generated.addedVersion", { version: n.version }))));
});
function ud(e, t, n) {
  e && Yo(t === "svg" ? "add vector" : "add image", async (o, r) => {
    S.uploadFeedback.textContent = p("uploads.uploading", { name: e.name });
    const s = await nb(o, r, e);
    return tb(o, r, s, null, s.mediaType === "image/svg+xml" || t === "svg", n);
  }, void 0, (o) => {
    he(p("uploads.addedVersion", { name: e.name, version: o.version }));
  }).then((o) => {
    S.uploadFeedback.textContent = p(o ? "uploads.added" : "uploads.failed", { name: e.name });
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
    ud(t, t.type === "image/svg+xml" ? "svg" : "image");
    return;
  }
  const o = {
    x: (e.clientX - n.left) / n.width * b.document.canvas.width - 150,
    y: (e.clientY - n.top) / n.height * b.document.canvas.height - 100
  };
  ud(t, t.type === "image/svg+xml" ? "svg" : "image", o);
});
function Ro(e) {
  qr = e, b.project && os("view", e), Pt();
}
S.historyShortcut.addEventListener("click", () => Ro("history"));
S.dockToggle.addEventListener("click", () => {
  const e = !zl();
  An(e), e && (sn() && Rn(), S.layersTab.focus());
});
S.selectTool.addEventListener("click", () => {
  b.document && (Rn(), Xn.setOpen(!1), sn() && An(!1), S.canvas.focus());
});
S.positionClose.addEventListener("click", () => Qn(!1));
S.positionPopover.addEventListener("click", (e) => {
  const t = It.get("popover");
  !t || !e.target.closest("[data-canvas-anchor], [data-layout]") || Mo(t, () => eP(e)) || ja(mt());
});
function eP(e) {
  const t = e.target.closest(
    "[data-canvas-anchor], [data-layout]"
  ), n = t?.dataset.canvasAnchor;
  if (n && !t.disabled && xn().length > 0 && b.document) {
    const a = wa(), i = zy(a);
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
    const u = [], f = d.horizontal === "left" ? 0 : d.horizontal === "right" ? b.document.canvas.width - i.width : (b.document.canvas.width - i.width) / 2, h = d.vertical === "top" ? 0 : d.vertical === "bottom" ? b.document.canvas.height - i.height : (b.document.canvas.height - i.height) / 2;
    for (const m of mt())
      u.push({ op: "move", id: m.id, dx: f - i.x, dy: h - i.y });
    Qn(!1), PN(`place layer ${t.title.toLowerCase()}`, u);
    return;
  }
  const o = t?.dataset.layout;
  if (!o || t.disabled || xn().length === 0) return;
  const r = [...xn()];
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
  s && (Qn(!1), ye("arrange layers", s));
}
document.addEventListener("pointerdown", (e) => {
  const t = e.target;
  rs() && !S.positionPopover.contains(t) && !S.inspector.contains(t) && Qn(!1), Rt.isOpen() && !S.contextMenu.contains(t) && Rt.close();
});
S.openTemplates.addEventListener("click", () => {
  if (!Xn.isVisible()) {
    he(p("editor.noSlotsHint")), Rn(), Ro("properties"), An(!0);
    return;
  }
  Fl(!0), S.templatesPanel.scrollIntoView({ block: "nearest" });
});
S.templatesClose.addEventListener("click", () => Fl(!1));
S.zoomOut.addEventListener("click", () => hs(ga() / 1.2));
S.zoomIn.addEventListener("click", () => hs(ga() * 1.2));
S.zoomValue.addEventListener("click", () => hs(null));
S.zoom100.addEventListener("click", () => hs(1));
S.zoomFit.addEventListener("click", () => hs(null));
S.panelsToggle.addEventListener("click", () => Eo(!Ir()));
S.editCanvas.addEventListener("click", () => {
  Rt.close(), b.selection = [], Pt(), it(), ut(), Ro("properties"), Eo(!1, !1), An(!0);
});
function rb(e) {
  if (!(e.ctrlKey || e.metaKey) || (e.preventDefault(), b.drag || Jn.active || S.overlay.querySelector(".selection-marquee"))) return;
  const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? e.deltaY * 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? e.deltaY * S.stageViewport.clientHeight : e.deltaY, n = Math.exp(-t * Math.log(1.1) / 100);
  FN(n, e.clientX, e.clientY);
}
S.stageViewport.addEventListener("wheel", rb, { passive: !1 });
Z("rulers").addEventListener("wheel", (e) => {
  if (e.ctrlKey || e.metaKey) rb(e);
  else {
    const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? S.stageViewport.clientHeight : 1, [n, o] = e.shiftKey && e.deltaX === 0 ? [e.deltaY, 0] : [e.deltaX, e.deltaY];
    S.stageViewport.scrollBy(n * t, o * t);
  }
}, { passive: !1 });
S.stageViewport.addEventListener("scroll", () => {
  !b.document || S.canvas.hidden || !xa() || (xt && (xt.stale = !0), Zn(), xt || ds(!0));
}, { passive: !0 });
function sb() {
  S.structure.classList.remove("mobile-open"), sn() && (Wr.setVisible(!1), S.addPanel.classList.add("collapsed")), S.dockToggle.setAttribute("aria-expanded", String(zl()));
}
const tP = new MutationObserver(Al);
for (const e of [S.workspace, S.addPanel, S.structure])
  tP.observe(e, { attributes: !0, attributeFilter: ["class"] });
const bc = S.statusChromeRoot.querySelector(".notice-stack");
bc && new ResizeObserver(() => {
  const e = bc.offsetHeight;
  S.workspace.style.setProperty("--notice-height", `${e}px`), S.workspace.toggleAttribute("data-notice", e > 0), Al();
}).observe(bc);
window.addEventListener("resize", () => {
  Al(), sb();
});
const nP = new ResizeObserver(Al);
nP.observe(S.stageViewport);
sb();
let ns = !1, Er = null, _u = !1, ab = !1, Ar = null;
window.addEventListener("keydown", (e) => {
  ["Shift", "Control", "Alt", "Meta"].includes(e.key) || (_u = !0);
}, { capture: !0 });
window.addEventListener("pointerdown", () => {
  _u = !1;
}, { capture: !0 });
window.addEventListener("focusin", () => {
  ab = _u;
}, { capture: !0 });
S.stageViewport.addEventListener("pointermove", (e) => {
  e.pointerType !== "touch" && (Ar = { x: e.clientX, y: e.clientY });
}, { passive: !0 });
S.stageViewport.addEventListener("pointerleave", () => {
  Ar = null;
});
S.canvas.addEventListener("blur", () => {
  delete S.canvas.dataset.pointerFocus;
});
function oP() {
  if (!Ar) return !1;
  const e = document.elementFromPoint(Ar.x, Ar.y);
  return e !== null && S.stageViewport.contains(e);
}
function rP(e) {
  e.pointerType !== "touch" && (Ar = { x: e.clientX, y: e.clientY }), !(!b.document || S.canvas.hidden) && (_i(e.target) || (S.canvas.dataset.pointerFocus = "", document.activeElement !== S.canvas && S.canvas.focus({ preventScroll: !0 })));
}
window.addEventListener("keyup", (e) => {
  Ay(e) || e.code === "Space" && (ns && e.preventDefault(), ns = !1, S.stageViewport.classList.remove("pan-ready"));
});
window.addEventListener("blur", () => {
  ns = !1, S.stageViewport.classList.remove("pan-ready"), Er?.();
});
S.stageViewport.addEventListener("pointerdown", (e) => {
  if (rP(e), e.button !== 1 && !(ns && e.button === 0)) {
    Mn();
    return;
  }
  e.preventDefault(), e.stopPropagation(), Er?.();
  let t = { x: e.clientX, y: e.clientY };
  S.stageViewport.classList.add("panning");
  const n = (s) => {
    s.pointerId === e.pointerId && (_N(s.clientX - t.x, s.clientY - t.y), t = { x: s.clientX, y: s.clientY });
  }, o = () => {
    window.removeEventListener("pointermove", n), window.removeEventListener("pointerup", r), window.removeEventListener("pointercancel", r), window.removeEventListener("blur", o), S.stageViewport.classList.remove("panning"), Er === o && (Er = null), xt && (Mn(), Zn());
  }, r = (s) => {
    if (s.pointerId !== e.pointerId || (o(), e.button !== 0 || s.type !== "pointerup")) return;
    const a = (i) => {
      i.preventDefault(), i.stopPropagation();
    };
    window.addEventListener("click", a, { capture: !0, once: !0 }), window.setTimeout(() => window.removeEventListener("click", a, { capture: !0 }), 0);
  };
  Er = o, window.addEventListener("pointermove", n), window.addEventListener("pointerup", r), window.addEventListener("pointercancel", r), window.addEventListener("blur", o, { once: !0 });
}, { capture: !0 });
const sP = eC(
  S.stage,
  S.overlay,
  () => !!(b.document && !b.drag && !bt && !Jn.active && !b.editingText && !ns && !Er && !Rt.isOpen() && !rs()),
  (e, t) => {
    !e.length && !b.selection.length || (b.selection = t ? [.../* @__PURE__ */ new Set([...b.selection, ...e])] : e, Pt(), ut(), it());
  }
), aP = 'button, a[href], summary, [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="tab"], [role="treeitem"]', ib = 'dialog, [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]';
function iP(e) {
  if (!b.document || S.canvas.hidden || b.editingText || dt.isOpen() || Rt.isOpen()) return !1;
  const t = e instanceof Element ? e : null;
  return !t || t === document.body || t === document.documentElement ? !0 : _i(t) || t.closest(ib) ? !1 : t === S.canvas || !ab && oP() ? !0 : S.stageViewport.contains(t) && !t.closest(aP);
}
function _i(e) {
  const t = e;
  return t ? t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable : !1;
}
function lb() {
  if (b.drag || bt || b.editingText || dt.isOpen() || Bo.isOpen()) return;
  const e = [], t = (a, i, c, d = "commands.actions", u) => {
    const f = ah.find((h) => h.label === a);
    e.push({
      id: a,
      label: p(a),
      group: p(d),
      icon: i,
      run: c,
      keywords: u,
      hint: f ? fh(f.id) : void 0
    });
  };
  t("projects.newButton", "ph-plus", () => S.newProject.click()), t("settings.openButton", "ph-gear-six", () => S.settings.click()), t("shortcuts.title", "ph-keyboard", Bo.shortcuts), t("agents.dialogTitle", "ph-plugs-connected", () => S.agents.click()), t("fonts.openTools", "ph-text-aa", () => {
    He("fonts", () => tr(), "read");
  });
  const n = b.document;
  if (n) {
    t("home.button", "ph-house", zu), t("export.openButton", "ph-export", () => S.exportButton.click()), t("projects.reloadButton", "ph-arrows-clockwise", () => S.reload.click()), S.undo.disabled || t("history.undo", "ph-arrow-counter-clockwise", () => S.undo.click()), S.redo.disabled || t("history.redo", "ph-arrow-clockwise", () => S.redo.click()), t("shortcuts.panelsToggle", "ph-sidebar", () => S.panelsToggle.click());
    const a = `guide ${p("guides.section")}`;
    t("editor.canvasSizeBackground", "ph-frame-corners", () => S.editCanvas.click(), void 0, a), t("guides.add", "ph-line-segments", () => {
      S.editCanvas.click();
      const i = document.querySelector("#guide-new-position");
      i?.focus(), i?.scrollIntoView({ block: "center" });
    }, void 0, a);
    for (const { name: i, label: c, icon: d } of ex)
      t(c, d, () => Wi(i), "view.menu", i === "guides" ? a : void 0);
    for (const [i, c] of [
      ["properties", "properties.tab"],
      ["layers", "layers.tab"],
      ["history", "history.tab"],
      ["activity", "activity.tab"]
    ])
      t(c, "ph-sidebar-simple", () => {
        sn() && Rn(), An(!0), Ro(i);
      });
    for (const [, i, c] of ea)
      c !== S.addFonts && t(i, "ph-plus", () => c.click());
    for (const i of Dl(mt(), To("palette")))
      i.kind === "item" && !i.disabled && t(i.key, i.icon, i.run, "editor.selectionTools");
    t("canvas.zoomFitButton", "ph-corners-out", () => S.zoomFit.click(), "canvas.zoomLabel");
    for (const i of [25, 50, 100, 200, 400, 800])
      e.push({
        id: `zoom-${i}`,
        group: p("canvas.zoomLabel"),
        label: `${i}%`,
        icon: "ph-magnifying-glass",
        run: () => hs(i / 100)
      });
  }
  for (const a of de.all)
    e.push({
      id: `tab-${a.id}`,
      group: p("commands.open"),
      label: $l(a),
      icon: "ph-tabs",
      keywords: a.id,
      run: () => {
        a !== de.active && Fi(a.id);
      }
    });
  for (const a of Ky) {
    const i = a.name || a.id;
    de.has(a.id) || e.push({
      id: `project-${a.id}`,
      group: p("projects.recentLabel"),
      label: i,
      keywords: a.id,
      icon: "ph-folder-open",
      run: () => Fi(a.id)
    }), a.isTemplate && e.push({
      id: `template-${a.id}`,
      group: p("home.useTemplate"),
      label: i,
      keywords: a.id,
      icon: "ph-copy",
      run: () => Vu(a.id, i)
    });
  }
  if (n)
    for (const [a, { layer: i }] of $e(Me(n)).entries())
      e.push({
        id: `layer-${i.id}`,
        group: p("layers.tab"),
        icon: "ph-stack",
        label: hb(i, a),
        keywords: i.type === "text" ? i.text.slice(0, 160) : i.type,
        run: () => {
          b.document?.id === n.id && mb(i.id);
        }
      });
  const o = xu(), r = o?.type === "text" && ht(o), s = It.get("palette") ?? null;
  for (const a of fo.families)
    e.push({
      id: `font-${a}`,
      group: p(r ? "commands.font" : "commands.browseFont"),
      label: a,
      icon: "ph-text-aa",
      run: () => {
        r ? o.fontFamily !== a && Mo(s, () => {
          ye("change font", { op: "update", id: o.id, fontFamily: a });
        }) : He("fonts", async () => {
          await tr();
          const i = document.querySelector(`#font-list [data-family="${CSS.escape(a)}"]`);
          i && (i.tabIndex = -1, i.focus());
        }, "read");
      }
    });
  Rt.close(), Qn(!1), Bo.open(e);
}
Z("command-palette").addEventListener("click", lb);
window.addEventListener("keydown", (e) => {
  if (Bo.isOpen() || En.busy() || e.isComposing || e.defaultPrevented) return;
  if (Jn.active) {
    e.preventDefault(), e.key === "Escape" && Jn.cancel();
    return;
  }
  if (b.drag) {
    Ay(e) || e.preventDefault();
    return;
  }
  const t = (u) => tf(u, e).length > 0, n = e.target instanceof Element && e.target.closest(ib);
  if (!n && !dt.isOpen() && !b.editingText && !b.drag && !bt && (t("commands") || t("shortcuts") && !_i(e.target))) {
    e.preventDefault(), t("commands") ? lb() : Bo.shortcuts();
    return;
  }
  if (!b.project && e.key !== "Escape" || n && !dt.isOpen() && !Rt.isOpen()) return;
  if (e.key === "Escape" && bt) {
    e.preventDefault(), Zo();
    return;
  }
  const o = tf("panels.toggle", e);
  if (o.includes("global")) {
    e.preventDefault(), Eo(!Ir());
    return;
  }
  const r = (t("undo") || t("redo")) && e.target instanceof Element && e.target.matches("[data-untouched]");
  if (_i(e.target) && !r) return;
  if (o.includes("canvas") && e.target === S.canvas && !S.canvas.hidden && !b.editingText && !dt.isOpen() && !Rt.isOpen() && !S.templatesPanel.classList.contains("open") && !(document.activeElement instanceof Element && document.activeElement.closest("[data-resize-handle], .rotation-handle"))) {
    e.preventDefault(), Eo(!Ir());
    return;
  }
  if (e.target instanceof Element && e.target.closest("button[data-text-align]") && (e.key === "Enter" || e.code === "Space")) return;
  if (e.code === "Space") {
    if (!iP(e.target)) return;
    ns = !0, S.stageViewport.classList.add("pan-ready"), e.preventDefault();
    return;
  }
  if (t("rulers")) {
    if (S.canvas.hidden) return;
    e.preventDefault(), Wi("rulers");
    return;
  }
  if (t("undo") || t("redo")) {
    e.preventDefault(), (e.shiftKey ? S.redo : S.undo).click();
    return;
  }
  if (t("copy")) {
    e.preventDefault(), Oi();
    return;
  }
  if (t("cut")) {
    e.preventDefault(), mt().every(ht) && Oi() && zi("cut layers");
    return;
  }
  if (t("paste")) {
    e.preventDefault(), Wy();
    return;
  }
  if (t("duplicate")) {
    e.preventDefault();
    const u = mt();
    u.length && u.every(ht) && rn("duplicate", u.map((f) => ({ op: "duplicate", id: f.id })));
    return;
  }
  if (t("group") || t("ungroup")) {
    e.preventDefault();
    const u = mt();
    if (e.shiftKey) {
      const f = u.length === 1 && u[0]?.type === "group" ? u[0] : null;
      f && ye("ungroup", { op: "ungroup", id: f.id });
    } else u.length > 1 && u.every(ht) && ye("group", { op: "group", ids: u.map((f) => f.id) });
    return;
  }
  if (t("context")) {
    e.preventDefault();
    const u = S.canvas.getBoundingClientRect();
    Qs(u.left + u.width / 2, u.top + u.height / 2);
    return;
  }
  if (e.key === "Escape") {
    if (Rt.isOpen()) {
      Rt.close(), S.canvas.focus();
      return;
    }
    if (dt.isOpen()) {
      dt.close();
      return;
    }
    if (!S.addPanel.classList.contains("collapsed") && !Ir()) {
      e.preventDefault(), KN();
      return;
    }
    b.selection = [], Rt.close(), Qn(!1), Pt(), it(), ut();
    return;
  }
  const s = xu(), a = mt();
  if (t("edit") && s?.type === "text" && ht(s)) {
    e.preventDefault(), er(s.id);
    return;
  }
  if (a.length === 0 || a.some((u) => !ht(u))) return;
  if (t("delete")) {
    e.preventDefault(), zi();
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
    const u = Oy(a.map((h) => h.id)), f = jt();
    rn("nudge selection", u.map((h) => ({ op: "move", id: h, dx: d[0], dy: d[1] })), f, va(f, u));
  }
});
function Lr() {
  Yt(), Eo(!1, !1), Sd(null), S.canvas.hidden = !0, S.canvasControlsRoot.hidden = !0, S.canvasHints.hidden = !0, _y(), DN(), Jy(), ta === "add-fonts-section" && Rn(), Xn.setOpen(!1), S.canvasEmpty.hidden = !1, wn.show(), Ol(), S.undo.disabled = !0, S.redo.disabled = !0, S.version.textContent = "–", Pt(), it(), ut();
}
function Bu() {
  return de.size < Vr ? !0 : (he(p("home.tabLimit", { max: Vr }), "error"), !1);
}
async function cb(e) {
  try {
    return await _l(e), !0;
  } catch (t) {
    const n = t instanceof Re ? ls(t) : String(t);
    return he(p("home.createdClosed", { id: e, error: n }), "error"), wn.refresh(), !1;
  }
}
async function db(e, t) {
  try {
    await Promise.all([As.pause(e), qo.pause(e), Cd(e), yy()]);
    const n = await t();
    return As.forget(e), qo.forget(e), wn.forget(e), Sa.delete(e), n;
  } catch (n) {
    throw kd(e), As.resume(e), qo.resume(e), n;
  }
}
function ub(e, t) {
  fa("projects.renameTitle", "common.name", "projects.rename", (n) => {
    He("rename project", async () => {
      const o = await db(e, () => tx(e, n));
      he(p("projects.renamed", { oldName: t ?? e, newName: n }));
      const r = de.find(e);
      r && de.rename(e, o.project) && (r.record.state.project = o.project, tN(e, o.project), ju(e), Yi(e, null), Gt === e && (Gt = o.project), kd(o.project), Gn()), await _l(), r && de.active === r && (Po.setCurrentProject(o.project), await St()), cn();
    });
  });
}
function Vu(e, t) {
  fa("projects.duplicateTitle", "common.name", "projects.duplicate", (n) => {
    He("copy project", async () => {
      if (!Bu()) return;
      const o = await nx(e, n);
      await cb(o.id) && he(p("projects.duplicated", { name: t ?? e, newName: o.id }));
    });
  });
}
function fb(e, t) {
  const n = t && t !== e ? `${t} (${e})` : e, o = p("projects.deleteConfirm", { name: n });
  window.confirm(o) && He("delete project", async () => {
    await db(e, () => ox(e)), await UN(e), he(p("projects.deleted", { name: n })), await _l();
  });
}
S.renameProject.addEventListener("click", () => {
  const e = b.project;
  e && (dt.isOpen() && dt.close(), ub(e, b.document?.name ?? null));
});
S.duplicateProject.addEventListener("click", () => {
  const e = b.project;
  e && (dt.isOpen() && dt.close(), Vu(e, b.document?.name ?? null));
});
S.deleteProject.addEventListener("click", () => {
  const e = b.project;
  e && (dt.isOpen() && dt.close(), fb(e, b.document?.name ?? null));
});
function Bi(e = lo + 1) {
  return Ki("", e, { sort: "modified" });
}
async function pb() {
  try {
    Po.setPageSets(await $w());
  } catch (e) {
    console.error("could not read the page sets", e);
  }
}
async function _l(e, t = !1) {
  e && (S.search.value = "");
  const n = S.search.value.trim(), o = await (n ? Ki(n) : Bi());
  Hu(o.projects, n, o.unreadable), t || (pb(), e ? await Ca(e) : await wn.refresh(n ? void 0 : o));
}
function Hu(e, t, n = []) {
  gb = mu({ projects: [...e], unreadable: [...n] }), t || (Ky = e);
  for (const o of e) o.name && Sa.set(o.id, o.name);
  Po.setProjects(e, t, b.project, n);
}
let Vi = [], _n = [], Ea = !1, ii = 0, li = !1;
function hb(e, t) {
  if (e.name) return e.name;
  const n = wd(e), o = n === "rect" ? "shapes.rectangle" : n === "ellipse" ? "shapes.ellipse" : n === "path" ? "shapes.path" : n === "line" ? "shapes.line" : e.type === "text" ? "toolbar.textButton" : "editor.layerGeneric";
  return `${p(o)} ${ge(t + 1)}`;
}
function Vp(e) {
  const t = /* @__PURE__ */ new Map();
  for (const [n, { layer: o }] of $e(Me(e)).entries())
    t.set(o.id, hb(o, n));
  return t;
}
function fr() {
  const e = b.document, t = /* @__PURE__ */ new Map();
  function n(o) {
    const r = de.find(o.project)?.record.state.document;
    if (!(!r || r.id !== o.documentId))
      return t.has(r) || t.set(r, Vp(r)), t.get(r);
  }
  Pw({
    agents: Vi,
    polling: Ea,
    workspace: ck(_n, Sa, e ? void 0 : n),
    project: e && b.project ? dk(_n, b.project, e.id, vn, Vp(e)) : []
  });
}
function fd(e) {
  Vi = e, Sc(e.length);
}
async function Hp(e) {
  return b.project !== e.project && await Ca(e.project), b.project !== e.project ? !1 : !b.document || b.document.id !== e.documentId ? (he(p("activity.layerMissing"), "error"), !1) : !0;
}
function mb(e) {
  const t = b.document && rx(b.document, e);
  if (!t) {
    he(p("activity.layerMissing"), "error");
    return;
  }
  b.selection = [e], it(), ut(), Pt(), sn() && An(!1), Mn();
  const n = ga(), o = fs();
  b.pan = {
    x: (S.stageViewport.clientWidth + o.left - o.right) / 2 - (t.x + t.width / 2) * n,
    y: (S.stageViewport.clientHeight + o.top - o.bottom) / 2 - (t.y + t.height / 2) * n
  }, $u(b.pan), Zn(), S.canvas.focus({ preventScroll: !0 });
}
pw({
  open() {
    if (!b.project) {
      sx();
      return;
    }
    sn() && Rn(), An(!0), Ro("activity"), document.getElementById("activity-tab")?.focus();
  },
  focus(e) {
    He("focus layer", async () => {
      !e.canFocus || !e.layerId || !await Hp(e) || mb(e.layerId);
    }, "read");
  },
  undo(e) {
    He("undo agent step", async () => {
      if (!(!e.canUndo || !await Hp(e))) {
        try {
          const t = await Eh(e.project, {
            agentTransaction: e.transaction,
            expectedVersion: e.version
          });
          he(p("status.undoDone", { version: t.version }));
        } catch (t) {
          if (t instanceof Re && (t.code === "agentStepChanged" || t.code === "versionConflict")) {
            await St(), qu(), he(p("activity.agentStepChanged"), "error");
            return;
          }
          throw t;
        }
        await St();
      }
    });
  }
});
async function qu() {
  const e = ++ii, t = _n, n = Vi;
  try {
    const o = await ax();
    if (e !== ii || o.type !== "snapshot") return;
    n === Vi && fd(o.agents);
    const r = _n;
    _n = lk(o.activity, t, r);
    for (const { id: s, record: a } of de.all) {
      const i = _n.find((c) => c.project === s && c.documentId === a.state.document?.id);
      i && !r.some((c) => c.transaction === i.transaction && c.project === s) && Bn(!1, { project: s, documentId: i.documentId, edit: i });
    }
    fr();
  } catch {
    e === ii && Ea && vb();
  }
}
function lP(e) {
  switch (e.type) {
    case "agents":
      fd(e.agents), cx(e.agents);
      return;
    case "snapshot":
      ii++, fd(e.agents), _n = e.activity.slice().reverse(), Bn(li), li && Ls(), li = !0;
      break;
    case "project": {
      const t = e.activity;
      _n = ik(_n, t);
      const n = b.project === t.project && wo();
      if (Bn(!1, { project: t.project, documentId: t.documentId, edit: t }), t.project === b.project && b.document && t.documentId !== b.document.id && Ls(), n) return;
      break;
    }
    case "assets":
      Bn(!1, e);
      break;
    case "workspace":
      Ls(), qu(), Bn(!0);
      return;
  }
  fr();
}
let gb = "", qp = !0;
async function vb() {
  if (qp)
    try {
      const { count: e } = await ix();
      (!li || Ea) && Sc(e);
    } catch (e) {
      e instanceof Re && e.code.startsWith("http4") && (qp = !1, Sc(null));
    }
}
let Bt = null;
function cP(e) {
  return e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || e instanceof HTMLElement && e.isContentEditable;
}
document.addEventListener("input", (e) => {
  e.target === S.search || e.target instanceof Node && S.canvasEmpty.contains(e.target) || cP(e.target) && (Bt = e.target);
}, !0);
document.addEventListener("change", (e) => {
  e.target === Bt && (Bt = null);
}, !0);
document.addEventListener("focusout", (e) => {
  e.target === Bt && (Bt = null);
}, !0);
function dP() {
  return Bt !== document.activeElement && (Bt = null), Bt instanceof HTMLInputElement && Bt.type === "number" && Ut?.form.contains(Bt) || Bt instanceof Element && Bt.closest("#guides-panel") ? !1 : Bt !== null;
}
function yb() {
  return document.visibilityState === "visible" && !En.busy() && !Bo.isOpen() && !document.querySelector("[data-scrubbing]") && !b.drag && !bt && !xt && !b.editingText && !dP() && Ks() && !document.body.classList.contains("stopped");
}
function wo() {
  return !Xc && yb();
}
const Ht = /* @__PURE__ */ new Map();
let Na = !1, pd = 0, hd, md = !1, Ss = 0;
function Bn(e, t) {
  if (Ks()) {
    if (e)
      for (const { id: n, record: o } of de.all) {
        const r = o.state.document;
        r && !Ht.has(n) && Ht.set(n, { project: n, documentId: r.id });
      }
    t && de.has(t.project) && Ht.set(t.project, t), (!t || t.project !== b.project) && (Na = !0, pd++), Bl();
  }
}
function Bl(e = 0) {
  md || document.visibilityState !== "visible" || !Ks() || !Na && !Ht.size || (window.clearTimeout(hd), !e && wo() ? pP() : hd = window.setTimeout(() => Bl(), e || 100));
}
document.addEventListener("visibilitychange", () => {
  !b.project && document.visibilityState === "visible" ? Bn(!1) : Bl(), b.project && document.visibilityState === "visible" && Ls();
});
async function uP(e) {
  const { project: t, documentId: n, edit: o } = e, r = de.find(t), s = r?.record.state.document;
  if (!r || !s || n !== s.id) return;
  const a = r === de.active, i = a ? vn : r.record.historySnapshot;
  if (o && o.transaction === i?.entries.at(-1)?.transaction && o.version === Te(s)) return;
  const c = await Lt.outcome(a ? "follow" : "follow tab", async () => {
    const d = await na(t, tt({ project: t, document: n }));
    if (de.find(t) !== r || d.id !== n) return;
    if (!yb() || Lt.size) {
      Ht.get(t) === e && Ht.set(t, { ...e });
      return;
    }
    const u = Te(s) === Te(d) && JSON.stringify(s) === JSON.stringify(d);
    if (u) for (const f of [s, $t(s)]) hh(f, At(d));
    if (r === de.active)
      u ? my() : dr(d), o?.actor.kind === "agent" && o.version === Te(d) && bw([...o.created, ...o.changed], o.actor.detail ?? null, u ? s : d);
    else {
      if (u) return;
      const f = r.record;
      f.state.document = d, f.thumbnailRevision++;
      const h = new Set($e(Me(d)).map(({ layer: m }) => m.id));
      f.state.selection = f.state.selection.filter((m) => h.has(m)), f.historySnapshot = null, de.markChanged(t), b.project || fr(), cn();
    }
  }, { background: !0 });
  if (c.status === "refused") {
    const d = c.error;
    if (d instanceof Re && d.code === "noSuchProject") {
      Na = !0;
      return;
    }
    if (d instanceof Re && d.code === "noSuchPage") {
      r === de.active && cs(t);
      return;
    }
    throw d;
  }
}
async function fP() {
  const e = pd, t = S.search.value.trim(), n = await Bi();
  if (!wo()) return;
  if (wn.refresh(n, !0), !S.projectMenu.parentElement.hasAttribute("data-open")) {
    const s = t ? await Ki(t) : n;
    if (!wo() || t !== S.search.value.trim()) return;
    mu(s) !== gb && Hu(s.projects, t, s.unreadable);
  }
  let o = n.projects, r = lo + 1;
  for (; o.length === r && de.all.some((s) => !o.some((a) => a.id === s.id)); )
    if (r *= 2, o = (await Bi(r)).projects, !wo()) return;
  for (const { id: s, record: a } of de.all) {
    const i = a.state.document, c = o.find((d) => d.id === s);
    i && c && c.documentId === i.id && c.version !== Te(i) && !Ht.has(s) && Ht.set(s, { project: s, documentId: i.id });
  }
  e === pd && (Na = !1);
}
async function pP() {
  md = !0;
  try {
    const e = b.project && Ht.get(b.project), t = [...Ht.values()];
    e && t.sort((n, o) => +(o === e) - +(n === e));
    for (const n of t) {
      if (!wo()) break;
      Ht.get(n.project) === n && (await uP(n), Ht.get(n.project) === n && wo() && Ht.delete(n.project));
    }
    Na && wo() && await fP(), Ss = 0;
  } catch {
    Ss = Math.min(5e3, Ss ? Ss * 2 : 300);
  } finally {
    md = !1, Bl(Ss);
  }
}
const hP = uk({
  receive: lP,
  polling(e) {
    Ea = e, fr(), Ls();
  },
  poll() {
    document.visibilityState === "visible" && (qu(), Bn(!1), b.project && ot.get(b.project) && cs(b.project));
  }
});
S.shutdown.addEventListener("click", () => {
  window.confirm(p("projects.stopConfirm")) && He("stop", async () => {
    await lx(), hP(), window.clearTimeout(hd), S.shutdown.disabled = !0, document.body.classList.add("stopped"), he(p("app.stopped"));
  });
});
He("start", async () => {
  const [e, t] = await Promise.all([D1, L1]), n = pu(t).projects.length === 0 ? requestAnimationFrame(() => wn.showLoading()) : null, o = await A1;
  n !== null && cancelAnimationFrame(n), S.shutdown.hidden = !e.canShutdown, Gr = uC(e.version), Z("setting-version").textContent = e.version, Z("setting-executable").textContent = e.executable ?? "—";
  const r = pb();
  vb(), Zv();
  const s = "error" in o ? null : o;
  s && Hu(s.projects, "", s.unreadable);
  const a = await YC();
  if (await WN(s ? new Set(s.projects.map((i) => i.id)) : null, t, a?.view), a?.view.home && de.active && await Zy(), de.active || (cn(), Ol(), "error" in o ? wn.showError(o.error) : wn.show(o)), await Promise.all([r, K1]), a) {
    const i = a.canvasDropped ? ` ${p("updates.canvasDropped")}` : "";
    a.view.tabs.some((c) => de.find(c.id)?.record.state.document?.id !== c.document) ? he(`${p("updates.partial")}${i}`, "error") : (vv(), he(
      `${p(a.rolledBack ? "updates.restored" : "updates.completed", { version: e.version })}${i}`,
      a.rolledBack ? "error" : "info"
    ));
  } else he(p("status.ready", { version: e.version }));
}, "read");
