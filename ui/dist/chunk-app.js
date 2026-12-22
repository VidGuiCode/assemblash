import { m as Up, n as vc, c as eo, u as rt, a as Bi, b as qp, d as yb, O as di, g as or, F as bb, e as xb, f as Wp, A as Kp, P as qt, i as wb, h as Vi, j as hd, C as Gp, k as Yp, l as Xp, R as Jp, o as Zp, s as Qp, p as jb, q as Sb, r as kb, t as Cb, v as Eb, w as Nb, x as Pb, y as Tb, z as Rb, B as Mb, D as qu, E as Ib, G as Bl, H as Ab, I as Lb, J as $b, K as Wu, L as Ku, M as Db, N as ui, Q as Me, S as Ob, T as Te, U as fi, V as zb, W as Ko, X as eh, Y as Fb, Z as pi, _ as Hi, $ as yc, a0 as _b, a1 as th, a2 as Bb, a3 as Gu, a4 as Vb, a5 as Hb, a6 as Ub, a7 as nh, a8 as Wa, a9 as hn, aa as qb, ab as Wb, ac as oh, ad as Kb, ae as md, af as Gb, ag as Yb, ah as Xb, ai as Jb, aj as Zb, ak as rh, al as rr, am as gd, an as Qb, ao as Ui, ap as vd, aq as ex, ar as sh, as as Rs, at as Yu, au as Xu, av as ah, aw as De, ax as Re, ay as Ds, az as hi, aA as tx, aB as nx, aC as Ju, aD as ox, aE as yd, aF as rx, aG as ih, aH as Ms, aI as bc, aJ as qi, aK as mi, aL as Dn, aM as sx, aN as ks, aO as os, aP as lh, aQ as ax, aR as ix, aS as Zu, aT as Qu, aU as lx, aV as cx, aW as dx, aX as ch, aY as Go, aZ as dh, a_ as ux, a$ as ef, b0 as fx, b1 as px, b2 as hx, b3 as mx, b4 as tf, b5 as gx, b6 as rs, b7 as vx, b8 as uh, b9 as Mt, ba as sr, bb as fh, bc as oa, bd as ph, be as yx, bf as hh, bg as Wi, bh as bx, bi as xx, bj as mh, bk as wx, bl as bd, bm as jx, bn as ar, bo as xd, bp as Sx, bq as kx, br as Cx, bs as Ex, bt as gh, bu as wd, bv as Nx, bw as Px, bx as Tx, by as jd, bz as Rx, bA as Mx, bB as Ix, bC as vh, bD as Ax, bE as Lx, bF as yh, bG as $x, bH as Dx, bI as Sd, bJ as bh, bK as kd, bL as Ox, bM as ra, bN as zx, bO as xh, bP as wh, bQ as Fx, bR as _x, bS as Cd, bT as Ki, bU as Bx, bV as Vx, bW as Hx, bX as jh, bY as Ux, bZ as qx, b_ as Wx, b$ as nf, c0 as of, c1 as Sh, c2 as kh, c3 as Kx, c4 as Gx, c5 as Yx, c6 as Xx, c7 as Jx, c8 as Zx, c9 as Qx, ca as ew, cb as tw, cc as nw, cd as ow, ce as Ch, cf as rw, cg as sw, ch as aw, ci as xc, cj as iw, ck as lw, cl as cw, cm as dw, cn as uw, co as fw } from "./chunk-main.js";
import { K as gi, r as m, M as pw, z as Gi, p as Dr, t as Vn, N as hw, O as mw, f as be, u as ie, C as Eh, F as ir, Q as Ed, j as l, B as ae, a as _e, c as We, x as Je, b as an, S as Ht, E as gw, i as Yn, V as Yi, D as vi, P as Qt, v as Nh, W as Ph, X as vw, Y as yw, Z as bw, _ as Nd, $ as Pd, U as Pn, a0 as No, d as xt, w as Lt, g as mt, k as Ze, I as nn, a1 as yi, l as xw, H as Xi, a2 as ss, h as Th, a3 as ww, e as Ji, A as yn, R as jr, a4 as rf, a5 as Ka, L as Rh, m as Ue, n as Ae, T as X, o as re, G as je, a6 as jw, J as bi } from "./chunk-mantine-root.js";
import { u as Sw, I as Yt, T as sf, S as pe } from "./chunk-Title.js";
import { t as f, formatCount as Ke, formatNumber as ve, getLocale as wo, readNumber as Mh, numberText as kw, setLocale as Cw } from "./i18n.js";
function xi(e, t) {
  return (n) => {
    if (typeof n != "string" || n.trim().length === 0) throw new Error(t);
    return `${e}-${n}`;
  };
}
function Ew(e, t) {
  return e in t ? gi(t[e]) : gi(e);
}
function Nw(e, t) {
  const n = e.map((o) => ({
    value: o,
    px: Ew(o, t)
  }));
  return n.sort((o, r) => o.px - r.px), n;
}
function Pr(e) {
  return typeof e == "object" && e !== null ? "base" in e ? e.base : void 0 : e;
}
function mo(e, t, n) {
  return t === void 0 && n === void 0 ? e : t !== void 0 && n === void 0 ? Math.max(e, t) : Math.min(t === void 0 && n !== void 0 ? e : Math.max(e, t), n);
}
function Pw(e, t) {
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
function Cr(e) {
  const t = m.useRef(e);
  return m.useEffect(() => {
    t.current = e;
  }), m.useMemo(() => ((...n) => t.current?.(...n)), []);
}
function Zi(e, t) {
  const { delay: n, flushOnUnmount: o, leading: r, maxWait: s } = typeof t == "number" ? {
    delay: t,
    flushOnUnmount: !1,
    leading: !1,
    maxWait: void 0
  } : t, a = Cr(e), i = m.useRef(0), c = m.useRef(0), d = m.useRef(null), u = m.useMemo(() => {
    const p = Object.assign((...h) => {
      window.clearTimeout(i.current), d.current = h;
      const v = p._isFirstCall;
      p._isFirstCall = !1;
      function g() {
        window.clearTimeout(i.current), window.clearTimeout(c.current), i.current = 0, c.current = 0, p._isFirstCall = !0, p._hasPendingCallback = !1;
      }
      function y() {
        s !== void 0 && c.current === 0 && (c.current = window.setTimeout(() => {
          if (i.current !== 0) {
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
          i.current !== 0 && (g(), a(...h));
        }, k = () => {
          g();
        };
        p.flush = j, p.cancel = k, i.current = window.setTimeout(C, n), y();
        return;
      }
      if (r && !v) {
        p._hasPendingCallback = !0;
        const C = () => {
          i.current !== 0 && (g(), a(...h));
        }, j = () => {
          g();
        };
        p.flush = C, p.cancel = j;
        const k = () => {
          g();
        };
        i.current = window.setTimeout(k, n), y();
        return;
      }
      p._hasPendingCallback = !0;
      const w = () => {
        i.current !== 0 && (g(), a(...h));
      }, x = () => {
        g();
      };
      p.flush = w, p.cancel = x, i.current = window.setTimeout(w, n), y();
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
function Tw(e, t) {
  return pw("(prefers-color-scheme: dark)", e === "dark", t) ? "dark" : "light";
}
const Rw = (e) => (e + 1) % 1e6;
function Mw() {
  const [, e] = m.useReducer(Rw, 0);
  return e;
}
function Iw(e, t, n) {
  const o = m.useEffectEvent(t);
  m.useEffect(() => (window.addEventListener(e, o, n), () => window.removeEventListener(e, o, n)), [e]);
}
function Ih(e) {
  return {
    x: mo(e.x, 0, 1),
    y: mo(e.y, 0, 1)
  };
}
function Ah(e, t, n = "ltr") {
  const o = m.useRef(!1), r = m.useRef(!1), s = m.useRef(0), a = m.useRef(null), [i, c] = m.useState(!1);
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
              const L = mo((j - N.left) / N.width, 0, 1);
              e({
                x: n === "ltr" ? L : 1 - L,
                y: mo((k - N.top) / N.height, 0, 1)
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
    active: i
  };
}
function Aw(e, t) {
  if (!e || !t) return !1;
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n += 1) if (!Pw(e[n], t[n])) return !1;
  return !0;
}
function Lw(e) {
  const t = m.useRef([]), n = m.useRef(0);
  return Aw(t.current, e) || (t.current = e, n.current += 1), [n.current];
}
function af(e, t) {
  m.useEffect(e, Lw(t));
}
function $w(e, t, n = { autoInvoke: !1 }) {
  const o = m.useRef(null), r = Cr(e), s = m.useCallback((...i) => {
    o.current || (o.current = window.setTimeout(() => {
      r(...i), o.current = null;
    }, t));
  }, [t]), a = m.useCallback(() => {
    o.current && (window.clearTimeout(o.current), o.current = null);
  }, []);
  return m.useEffect(() => (n.autoInvoke && s(), a), [a, s]), {
    start: s,
    clear: a
  };
}
function Dw(e) {
  const t = m.useRef(void 0);
  return m.useEffect(() => {
    t.current = e;
  }, [e]), t.current;
}
function Ow() {
  const [e, t] = m.useState(!1);
  return Gi(() => {
    t(typeof window < "u" && !zw() && "EyeDropper" in window);
  }, []), {
    supported: e,
    open: m.useCallback((n = {}) => e ? new window.EyeDropper().open(n) : Promise.resolve(void 0), [e])
  };
}
function zw() {
  return navigator.userAgent.includes("OPR");
}
function Fw(e, t, n) {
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
function _w() {
  const [e, t] = m.useState(!1);
  return m.useEffect(() => t(!0), []), e;
}
function Bw(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function Vl(e) {
  return e.current ? e.current.scrollHeight : "auto";
}
function wi(e) {
  return typeof e == "number" && e > 0;
}
function Vw({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    height: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = m.useEffectEvent(() => o?.()), c = m.useEffectEvent(() => n?.()), d = m.useRef(null), [u, p] = m.useState(r ? {} : a), [h, v] = m.useState(r ? "entered" : "exited"), g = (j) => {
    Vn.flushSync(() => p(j));
  }, y = (j) => {
    g((k) => ({
      ...k,
      ...j
    }));
  }, w = (j) => {
    const k = e ?? Bw(j);
    return { transition: `height ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, x = m.useRef(0);
  Dr(() => {
    x.current += 1;
    const j = x.current, k = () => x.current === j;
    e !== 0 && i(), r ? window.requestAnimationFrame(() => {
      !k() || !d.current || (Vn.flushSync(() => v("entering")), y({
        willChange: "height",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !d.current) return;
        const N = Vl(d);
        if (!wi(N)) {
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
      Vn.flushSync(() => v("exiting"));
      const N = Vl(d);
      if (!wi(N)) {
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
        const k = Vl(d);
        k === u.height ? g({}) : y({ height: k }), v("entered"), c();
      } else u.height === 0 && (g(a), v("exited"), c());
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
function Hw(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function Hl(e) {
  return e.current ? e.current.scrollWidth : "auto";
}
function Uw({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    width: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = m.useEffectEvent(() => o?.()), c = m.useEffectEvent(() => n?.()), d = m.useRef(null), [u, p] = m.useState(r ? {} : a), [h, v] = m.useState(r ? "entered" : "exited"), g = (j) => {
    Vn.flushSync(() => p(j));
  }, y = (j) => {
    g((k) => ({
      ...k,
      ...j
    }));
  }, w = (j) => {
    const k = e ?? Hw(j);
    return { transition: `width ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, x = m.useRef(0);
  Dr(() => {
    x.current += 1;
    const j = x.current, k = () => x.current === j;
    e !== 0 && i(), r ? window.requestAnimationFrame(() => {
      !k() || !d.current || (Vn.flushSync(() => v("entering")), y({
        willChange: "width",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !d.current) return;
        const N = Hl(d);
        if (!wi(N)) {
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
      Vn.flushSync(() => v("exiting"));
      const N = Hl(d);
      if (!wi(N)) {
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
        const k = Hl(d);
        k === u.width ? g({}) : y({ width: k }), v("entered"), c();
      } else u.width === 0 && (g(a), v("exited"), c());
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
function Lh() {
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
function qw(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
function Ga(e, t = document) {
  const n = t.querySelector(e);
  if (n) return n;
  const o = t.querySelectorAll("*");
  for (let r = 0; r < o.length; r += 1) {
    const s = o[r];
    if (s.shadowRoot) {
      const a = Ga(e, s.shadowRoot);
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
function sa(e, t) {
  return typeof e == "boolean" ? e : t.autoContrast;
}
function lf(e) {
  const t = document.createElement("style");
  return t.setAttribute("data-mantine-styles", "inline"), t.innerHTML = "*, *::before, *::after {transition: none !important;}", t.setAttribute("data-mantine-disable-transition", "true"), e && t.setAttribute("nonce", e), document.head.appendChild(t), () => document.querySelectorAll("[data-mantine-disable-transition]").forEach((o) => o.remove());
}
function Ww({ keepTransitions: e } = {}) {
  const t = m.useRef(vc), n = m.useRef(-1), o = m.use(hw), r = mw(), s = m.useRef(r?.());
  if (!o) throw new Error("[@mantine/core] MantineProvider was not found in tree");
  const a = (p) => {
    o.setColorScheme(p), t.current = e ? () => {
    } : lf(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, i = () => {
    o.clearColorScheme(), t.current = e ? () => {
    } : lf(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, c = Tw("light", { getInitialValueInEffect: !1 }), d = o.colorScheme === "auto" ? c : o.colorScheme, u = m.useCallback(() => a(d === "light" ? "dark" : "light"), [a, d]);
  return m.useEffect(() => () => {
    t.current?.(), window.clearTimeout(n.current);
  }, []), {
    colorScheme: o.colorScheme,
    setColorScheme: a,
    clearColorScheme: i,
    toggleColorScheme: u
  };
}
function ji(e, t) {
  return Array.isArray(e) ? [...e].reduce((n, o) => ({
    ...n,
    ...ji(o, t)
  }), {}) : typeof e == "function" ? e(t) : e ?? {};
}
const Kw = {
  transitionDuration: 200,
  transitionTimingFunction: "ease",
  animateOpacity: !0,
  orientation: "vertical",
  keepMounted: !0,
  keepMountedMode: "activity"
}, Dh = be((e) => {
  const { children: t, expanded: n, transitionDuration: o, transitionTimingFunction: r, style: s, onTransitionEnd: a, onTransitionStart: i, animateOpacity: c, keepMounted: d, keepMountedMode: u, ref: p, orientation: h, ...v } = ie("Collapse", Kw, e), g = Eh(), y = ir(), w = Ed(), x = y.respectReducedMotion && w ? 0 : o, C = (h === "horizontal" ? Uw : Vw)({
    expanded: n,
    transitionDuration: x,
    transitionTimingFunction: r,
    onTransitionEnd: a,
    onTransitionStart: i,
    keepMounted: !1
  });
  if (x === 0)
    return d === !0 && (u === "display-none" || g !== "test") ? u === "display-none" ? /* @__PURE__ */ l.jsx(ae, {
      ...v,
      style: {
        ...ji(s, y),
        ...n ? {} : { display: "none" }
      },
      ref: p,
      children: t
    }) : /* @__PURE__ */ l.jsx(m.Activity, {
      mode: n ? "visible" : "hidden",
      children: /* @__PURE__ */ l.jsx(ae, {
        ...v,
        style: s,
        ref: p,
        children: t
      })
    }) : n ? /* @__PURE__ */ l.jsx(ae, {
      ...v,
      style: s,
      ref: p,
      children: t
    }) : null;
  const j = C.state === "exited";
  let k;
  return d === !1 ? k = j ? null : t : d === !0 ? k = u === "display-none" ? t : /* @__PURE__ */ l.jsx(m.Activity, {
    mode: j ? "hidden" : "visible",
    children: t
  }) : k = t, /* @__PURE__ */ l.jsx(ae, {
    ...v,
    ...C.getCollapseProps({
      style: {
        opacity: n || !c ? 1 : 0,
        transition: c ? `opacity ${x}ms ${r}` : "none",
        ...ji(s, y),
        ...d && u === "display-none" && j ? { display: "none" } : {}
      },
      ref: p
    }),
    children: k
  });
});
Dh.displayName = "@mantine/core/Collapse";
const [Gw, ln] = eo("ScrollArea.Root component was not found in tree");
function jo(e, t) {
  const n = m.useEffectEvent(t);
  Gi(() => {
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
function Yw(e) {
  const { style: t, ...n } = e, o = ln(), [r, s] = m.useState(0), [a, i] = m.useState(0), c = !!(r && a);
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
function Xw(e) {
  const t = ln(), n = !!(t.scrollbarX && t.scrollbarY);
  return t.type !== "scroll" && n ? /* @__PURE__ */ l.jsx(Yw, { ...e }) : null;
}
const Jw = {
  scrollHideDelay: 1e3,
  type: "hover"
};
function Oh(e) {
  const { type: t, scrollHideDelay: n, scrollbars: o, getStyles: r, ref: s, ...a } = ie("ScrollAreaRoot", Jw, e), [i, c] = m.useState(null), [d, u] = m.useState(null), [p, h] = m.useState(null), [v, g] = m.useState(null), [y, w] = m.useState(null), [x, C] = m.useState(0), [j, k] = m.useState(0), [N, L] = m.useState(!1), [O, T] = m.useState(!1), $ = rt(s, c);
  return /* @__PURE__ */ l.jsx(Gw, {
    value: {
      type: t,
      scrollHideDelay: n,
      scrollArea: i,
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
      onScrollbarYEnabledChange: T,
      onCornerWidthChange: C,
      onCornerHeightChange: k,
      getStyles: r
    },
    children: /* @__PURE__ */ l.jsx(ae, {
      ...a,
      ref: $,
      __vars: {
        "--sa-corner-width": o !== "xy" ? "0px" : `${x}px`,
        "--sa-corner-height": o !== "xy" ? "0px" : `${j}px`
      }
    })
  });
}
Oh.displayName = "@mantine/core/ScrollAreaRoot";
function zh(e, t) {
  const n = e / t;
  return Number.isNaN(n) ? 0 : n;
}
function Qi(e) {
  const t = zh(e.viewport, e.content), n = e.scrollbar.paddingStart + e.scrollbar.paddingEnd, o = (e.scrollbar.size - n) * t;
  return Math.max(o, 18);
}
function Fh(e, t) {
  return (n) => {
    if (e[0] === e[1] || t[0] === t[1]) return t[0];
    const o = (t[1] - t[0]) / (e[1] - e[0]);
    return t[0] + o * (n - e[0]);
  };
}
function Zw(e, [t, n]) {
  return Math.min(n, Math.max(t, e));
}
function cf(e, t, n = "ltr") {
  const o = Qi(t), r = t.scrollbar.paddingStart + t.scrollbar.paddingEnd, s = t.scrollbar.size - r, a = t.content - t.viewport, i = s - o, c = Zw(e, n === "ltr" ? [0, a] : [a * -1, 0]);
  return Fh([0, a], [0, i])(c);
}
function Qw(e, t, n, o = "ltr") {
  const r = Qi(n), s = r / 2, a = t || s, i = r - a, c = n.scrollbar.paddingStart + a, d = n.scrollbar.size - n.scrollbar.paddingEnd - i, u = n.content - n.viewport, p = o === "ltr" ? [0, u] : [u * -1, 0];
  return Fh([c, d], p)(e);
}
function _h(e, t) {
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
const [e0, Bh] = eo("ScrollAreaScrollbar was not found in tree");
function Vh(e) {
  const { sizes: t, hasThumb: n, onThumbChange: o, onThumbPointerUp: r, onThumbPointerDown: s, onThumbPositionChange: a, onDragScroll: i, onWheelScroll: c, onResize: d, ref: u, ...p } = e, h = ln(), [v, g] = m.useState(null), y = rt(u, g), w = m.useRef(null), x = m.useRef(""), { viewport: C } = h, j = t.content - t.viewport, k = m.useEffectEvent(c), N = Cr(a), L = Zi(d, 10), O = (T) => {
    if (w.current) {
      const $ = T.clientX - w.current.left, R = T.clientY - w.current.top;
      i({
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
  ]), m.useEffect(N, [t, N]), jo(v, L), jo(h.content, L), /* @__PURE__ */ l.jsx(e0, {
    value: {
      scrollbar: v,
      hasThumb: n,
      onThumbChange: Cr(o),
      onThumbPointerUp: Cr(r),
      onThumbPositionChange: N,
      onThumbPointerDown: Cr(s)
    },
    children: /* @__PURE__ */ l.jsx("div", {
      ...p,
      ref: y,
      "data-mantine-scrollbar": !0,
      style: {
        position: "absolute",
        ...p.style
      },
      onPointerDown: zo(e.onPointerDown, (T) => {
        T.preventDefault(), T.button === 0 && (T.target.setPointerCapture(T.pointerId), w.current = v.getBoundingClientRect(), x.current = document.body.style.webkitUserSelect, document.body.style.webkitUserSelect = "none", O(T));
      }),
      onPointerMove: zo(e.onPointerMove, O),
      onPointerUp: zo(e.onPointerUp, (T) => {
        const $ = T.target;
        $.hasPointerCapture(T.pointerId) && (T.preventDefault(), $.releasePointerCapture(T.pointerId));
      }),
      onLostPointerCapture: () => {
        document.body.style.webkitUserSelect = x.current, w.current = null;
      }
    })
  });
}
const Hh = (e) => {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = ln(), [i, c] = m.useState(), d = m.useRef(null), u = rt(r, d, a.onScrollbarXChange);
  return m.useEffect(() => {
    d.current && c(getComputedStyle(d.current));
  }, [d]), /* @__PURE__ */ l.jsx(Vh, {
    "data-orientation": "horizontal",
    ...s,
    ref: u,
    sizes: t,
    style: {
      ...o,
      "--sa-thumb-width": `${Qi(t)}px`
    },
    onThumbPointerDown: (p) => e.onThumbPointerDown(p.x),
    onDragScroll: (p) => e.onDragScroll(p.x),
    onWheelScroll: (p, h) => {
      if (a.viewport) {
        const v = a.viewport.scrollLeft + p.deltaX;
        e.onWheelScroll(v), _h(v, h) && p.preventDefault();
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
Hh.displayName = "@mantine/core/ScrollAreaScrollbarX";
function Uh(e) {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = ln(), [i, c] = m.useState(), d = m.useRef(null), u = rt(r, d, a.onScrollbarYChange);
  return m.useEffect(() => {
    d.current && c(window.getComputedStyle(d.current));
  }, []), /* @__PURE__ */ l.jsx(Vh, {
    ...s,
    "data-orientation": "vertical",
    ref: u,
    sizes: t,
    style: {
      "--sa-thumb-height": `${Qi(t)}px`,
      ...o
    },
    onThumbPointerDown: (p) => e.onThumbPointerDown(p.y),
    onDragScroll: (p) => e.onDragScroll(p.y),
    onWheelScroll: (p, h) => {
      if (a.viewport) {
        const v = a.viewport.scrollTop + p.deltaY;
        e.onWheelScroll(v), _h(v, h) && p.preventDefault();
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
function el(e) {
  const { orientation: t = "vertical", ...n } = e, { dir: o } = Bi(), r = ln(), s = m.useRef(null), a = m.useRef(0), [i, c] = m.useState({
    content: 0,
    viewport: 0,
    scrollbar: {
      size: 0,
      paddingStart: 0,
      paddingEnd: 0
    }
  }), d = zh(i.viewport, i.content), u = {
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
  }, p = (h, v) => Qw(h, a.current, i, v);
  return t === "horizontal" ? /* @__PURE__ */ l.jsx(Hh, {
    ...u,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const h = r.viewport.scrollLeft, v = cf(h, i, o);
        s.current.style.transform = `translate3d(${v}px, 0, 0)`;
      }
    },
    onWheelScroll: (h) => {
      r.viewport && (r.viewport.scrollLeft = h);
    },
    onDragScroll: (h) => {
      r.viewport && (r.viewport.scrollLeft = p(h, o));
    }
  }) : t === "vertical" ? /* @__PURE__ */ l.jsx(Uh, {
    ...u,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const h = r.viewport.scrollTop, v = cf(h, i);
        i.scrollbar.size === 0 ? s.current.style.setProperty("--thumb-opacity", "0") : s.current.style.setProperty("--thumb-opacity", "1"), s.current.style.transform = `translate3d(0, ${v}px, 0)`;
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
el.displayName = "@mantine/core/ScrollAreaScrollbarVisible";
function Td(e) {
  const t = ln(), { forceMount: n, ...o } = e, [r, s] = m.useState(!1), a = e.orientation === "horizontal", i = Zi(() => {
    if (t.viewport) {
      const c = t.viewport.offsetWidth < t.viewport.scrollWidth, d = t.viewport.offsetHeight < t.viewport.scrollHeight;
      s(a ? c : d);
    }
  }, 10);
  return jo(t.viewport, i), jo(t.content, i), n || r ? /* @__PURE__ */ l.jsx(el, {
    "data-state": r ? "visible" : "hidden",
    ...o
  }) : null;
}
Td.displayName = "@mantine/core/ScrollAreaScrollbarAuto";
function qh(e) {
  const { forceMount: t, ...n } = e, o = ln(), [r, s] = m.useState(!1);
  return m.useEffect(() => {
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
  }, [o.scrollArea, o.scrollHideDelay]), t || r ? /* @__PURE__ */ l.jsx(Td, {
    "data-state": r ? "visible" : "hidden",
    ...n
  }) : null;
}
qh.displayName = "@mantine/core/ScrollAreaScrollbarHover";
function t0(e) {
  const { forceMount: t, ...n } = e, o = ln(), r = e.orientation === "horizontal", [s, a] = m.useState("hidden"), i = Zi(() => a("idle"), 100);
  return m.useEffect(() => {
    if (s === "idle") {
      const c = window.setTimeout(() => a("hidden"), o.scrollHideDelay);
      return () => window.clearTimeout(c);
    }
  }, [s, o.scrollHideDelay]), m.useEffect(() => {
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
  ]), t || s !== "hidden" ? /* @__PURE__ */ l.jsx(el, {
    "data-state": s === "hidden" ? "hidden" : "visible",
    ...n,
    onPointerEnter: zo(e.onPointerEnter, () => a("interacting")),
    onPointerLeave: zo(e.onPointerLeave, () => a("idle"))
  }) : null;
}
function wc(e) {
  const { forceMount: t, ...n } = e, o = ln(), { onScrollbarXEnabledChange: r, onScrollbarYEnabledChange: s } = o, a = e.orientation === "horizontal";
  return m.useEffect(() => (a ? r(!0) : s(!0), () => {
    a ? r(!1) : s(!1);
  }), [
    a,
    r,
    s
  ]), o.type === "hover" ? /* @__PURE__ */ l.jsx(qh, {
    ...n,
    forceMount: t
  }) : o.type === "scroll" ? /* @__PURE__ */ l.jsx(t0, {
    ...n,
    forceMount: t
  }) : o.type === "auto" ? /* @__PURE__ */ l.jsx(Td, {
    ...n,
    forceMount: t
  }) : o.type === "always" ? /* @__PURE__ */ l.jsx(el, { ...n }) : null;
}
wc.displayName = "@mantine/core/ScrollAreaScrollbar";
function n0(e, t = () => {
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
function Wh(e) {
  const { style: t, ref: n, ...o } = e, r = ln(), s = Bh(), { onThumbPositionChange: a } = s, i = rt(n, s.onThumbChange), c = m.useRef(void 0), d = Zi(() => {
    c.current && (c.current(), c.current = void 0);
  }, 100);
  return m.useEffect(() => {
    const { viewport: u } = r;
    if (u) {
      const p = () => {
        if (d(), !c.current) {
          const h = n0(u, a);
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
    onPointerDownCapture: zo(e.onPointerDownCapture, (u) => {
      const p = u.target.getBoundingClientRect(), h = u.clientX - p.left, v = u.clientY - p.top;
      s.onThumbPointerDown({
        x: h,
        y: v
      });
    }),
    onPointerUp: zo(e.onPointerUp, s.onThumbPointerUp)
  });
}
Wh.displayName = "@mantine/core/ScrollAreaThumb";
function jc(e) {
  const { forceMount: t, ...n } = e, o = Bh();
  return t || o.hasThumb ? /* @__PURE__ */ l.jsx(Wh, { ...n }) : null;
}
jc.displayName = "@mantine/core/ScrollAreaThumb";
function Kh({ children: e, style: t, ref: n, onWheel: o, ...r }) {
  const s = ln(), a = rt(n, s.onViewportChange), i = (c) => {
    if (o?.(c), s.scrollbarXEnabled && s.viewport && c.shiftKey) {
      const { scrollTop: d, scrollHeight: u, clientHeight: p, scrollWidth: h, clientWidth: v } = s.viewport, g = d < 1, y = d >= u - p - 1;
      h > v && (g || y) && c.stopPropagation();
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
Kh.displayName = "@mantine/core/ScrollAreaViewport";
var Rd = {
  root: "m_d57069b5",
  content: "m_b1336c6",
  viewport: "m_c0783ff9",
  viewportInner: "m_f8f631dd",
  scrollbar: "m_c44ba933",
  thumb: "m_d8b5e363",
  corner: "m_21657268"
};
const Gh = {
  scrollHideDelay: 1e3,
  type: "hover",
  scrollbars: "xy"
}, Yh = We((e, { scrollbarSize: t, overscrollBehavior: n, scrollbars: o }) => {
  let r = n;
  return n && o && (o === "x" ? r = `${n} auto` : o === "y" && (r = `auto ${n}`)), { root: {
    "--scrollarea-scrollbar-size": Je(t),
    "--scrollarea-over-scroll-behavior": r
  } };
}), In = be((e) => {
  const t = ie("ScrollArea", Gh, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, scrollbarSize: i, vars: c, type: d, scrollHideDelay: u, viewportProps: p, viewportRef: h, onScrollPositionChange: v, children: g, offsetScrollbars: y, scrollbars: w, onBottomReached: x, onTopReached: C, onLeftReached: j, onRightReached: k, overscrollBehavior: N, startScrollPosition: L, verticalScrollbarPosition: O, attributes: T, ...$ } = t, [R, B] = m.useState(!1), [z, _] = m.useState(!1), [D, V] = m.useState(!1), M = m.useRef(!0), E = m.useRef(!1), I = m.useRef(!0), P = m.useRef(!1), F = _e({
    name: "ScrollArea",
    props: t,
    classes: Rd,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: T,
    vars: c,
    varsResolver: Yh
  }), H = m.useRef(null), [A, U] = m.useState(null), J = m.useCallback((se) => {
    U((ue) => ue === se ? ue : se);
  }, []), te = qp([
    h,
    H,
    J
  ]);
  return jo(y === "present" ? A : null, () => {
    const se = H.current;
    se && (_(se.scrollHeight > se.clientHeight), V(se.scrollWidth > se.clientWidth));
  }), Gi(() => {
    L && H.current && H.current.scrollTo({
      left: L.x ?? 0,
      top: L.y ?? 0
    });
  }, []), /* @__PURE__ */ l.jsxs(Oh, {
    getStyles: F,
    type: d === "never" ? "always" : d,
    scrollHideDelay: u,
    scrollbars: w,
    ...F("root"),
    ...$,
    children: [
      /* @__PURE__ */ l.jsx(Kh, {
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
          const { scrollTop: ue, scrollHeight: fe, clientHeight: Ee, scrollLeft: ne, scrollWidth: G, clientWidth: le } = se.currentTarget, me = ue - (fe - Ee) >= -0.8, ye = ue === 0;
          me && !E.current && x?.(), ye && !M.current && C?.(), E.current = me, M.current = ye;
          const ee = ne - (G - le) >= -0.8, K = ne === 0;
          ee && !P.current && k?.(), K && !I.current && j?.(), P.current = ee, I.current = K;
        },
        children: g
      }),
      (w === "xy" || w === "x") && /* @__PURE__ */ l.jsx(wc, {
        ...F("scrollbar"),
        orientation: "horizontal",
        "data-vertical-scrollbar-position": O || void 0,
        "data-hidden": d === "never" || y === "present" && !D ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => B(!0),
        onMouseLeave: () => B(!1),
        children: /* @__PURE__ */ l.jsx(jc, { ...F("thumb") })
      }),
      (w === "xy" || w === "y") && /* @__PURE__ */ l.jsx(wc, {
        ...F("scrollbar"),
        orientation: "vertical",
        "data-vertical-scrollbar-position": O || void 0,
        "data-hidden": d === "never" || y === "present" && !z ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => B(!0),
        onMouseLeave: () => B(!1),
        children: /* @__PURE__ */ l.jsx(jc, { ...F("thumb") })
      }),
      /* @__PURE__ */ l.jsx(Xw, {
        ...F("corner"),
        "data-vertical-scrollbar-position": O || void 0,
        "data-hovered": R || void 0,
        "data-hidden": d === "never" || void 0
      })
    ]
  });
});
In.displayName = "@mantine/core/ScrollArea";
const Md = be((e) => {
  const { children: t, classNames: n, styles: o, scrollbarSize: r, scrollHideDelay: s, type: a, dir: i, offsetScrollbars: c, overscrollBehavior: d, viewportRef: u, onScrollPositionChange: p, unstyled: h, variant: v, viewportProps: g, scrollbars: y, style: w, vars: x, onBottomReached: C, onTopReached: j, startScrollPosition: k, verticalScrollbarPosition: N, onOverflowChange: L, ...O } = ie("ScrollAreaAutosize", Gh, e), T = m.useRef(null), [$, R] = m.useState(null), B = m.useCallback((M) => {
    R((E) => E === M ? E : M);
  }, []), z = qp([
    u,
    T,
    B
  ]), _ = m.useRef(!1), D = m.useRef(!1), V = m.useEffectEvent(() => {
    const M = T.current;
    if (!M || !L) return;
    const E = M.scrollHeight > M.clientHeight;
    E !== _.current && (D.current ? L(E) : (D.current = !0, E && L(!0)), _.current = E);
  });
  return jo(L ? $ : null, V), /* @__PURE__ */ l.jsx(ae, {
    ...O,
    variant: v,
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
In.classes = Rd;
In.varsResolver = Yh;
Md.displayName = "@mantine/core/ScrollAreaAutosize";
Md.classes = Rd;
In.Autosize = Md;
const o0 = {
  duration: 100,
  transition: "fade"
};
function df(e, t) {
  return {
    ...o0,
    ...t,
    ...e
  };
}
const [r0, to] = eo("ModalBase component was not found in tree");
function s0({ opened: e, transitionDuration: t }) {
  const [n, o] = m.useState(e), r = m.useRef(-1), s = Ed() ? 0 : t;
  return m.useEffect(() => (e ? (o(!0), window.clearTimeout(r.current)) : s === 0 ? o(!1) : r.current = window.setTimeout(() => o(!1), s), () => window.clearTimeout(r.current)), [e, s]), n;
}
function a0({ id: e, transitionProps: t, opened: n, trapFocus: o, closeOnEscape: r, onClose: s, returnFocus: a, handledEscapeEvents: i }) {
  const c = an(e), [d, u] = m.useState(!1), [p, h] = m.useState(!1), v = typeof t?.duration == "number" ? t?.duration : 200, g = s0({
    opened: n,
    transitionDuration: v
  });
  return Iw("keydown", (y) => {
    y.key === "Escape" && r && !y.isComposing && n && !i?.has(y) && y.target?.getAttribute("data-mantine-stop-propagation") !== "true" && (i?.add(y), s());
  }, { capture: !0 }), yb({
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
var Cn = function() {
  return Cn = Object.assign || function(t) {
    for (var n, o = 1, r = arguments.length; o < r; o++) {
      n = arguments[o];
      for (var s in n) Object.prototype.hasOwnProperty.call(n, s) && (t[s] = n[s]);
    }
    return t;
  }, Cn.apply(this, arguments);
};
function Xh(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
function i0(e, t, n) {
  if (n || arguments.length === 2) for (var o = 0, r = t.length, s; o < r; o++)
    (s || !(o in t)) && (s || (s = Array.prototype.slice.call(t, 0, o)), s[o] = t[o]);
  return e.concat(s || Array.prototype.slice.call(t));
}
var Ya = "right-scroll-bar-position", Xa = "width-before-scroll-bar", l0 = "with-scroll-bars-hidden", c0 = "--removed-body-scroll-bar-size";
function Ul(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function d0(e, t) {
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
var u0 = typeof window < "u" ? m.useLayoutEffect : m.useEffect, uf = /* @__PURE__ */ new WeakMap();
function f0(e, t) {
  var n = d0(null, function(o) {
    return e.forEach(function(r) {
      return Ul(r, o);
    });
  });
  return u0(function() {
    var o = uf.get(n);
    if (o) {
      var r = new Set(o), s = new Set(e), a = n.current;
      r.forEach(function(i) {
        s.has(i) || Ul(i, null);
      }), s.forEach(function(i) {
        r.has(i) || Ul(i, a);
      });
    }
    uf.set(n, e);
  }, [e]), n;
}
function p0(e) {
  return e;
}
function h0(e, t) {
  t === void 0 && (t = p0);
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
function m0(e) {
  e === void 0 && (e = {});
  var t = h0(null);
  return t.options = Cn({ async: !0, ssr: !1 }, e), t;
}
var Jh = function(e) {
  var t = e.sideCar, n = Xh(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var o = t.read();
  if (!o)
    throw new Error("Sidecar medium not found");
  return m.createElement(o, Cn({}, n));
};
Jh.isSideCarExport = !0;
function g0(e, t) {
  return e.useMedium(t), Jh;
}
var Zh = m0(), ql = function() {
}, tl = m.forwardRef(function(e, t) {
  var n = m.useRef(null), o = m.useState({
    onScrollCapture: ql,
    onWheelCapture: ql,
    onTouchMoveCapture: ql
  }), r = o[0], s = o[1], a = e.forwardProps, i = e.children, c = e.className, d = e.removeScrollBar, u = e.enabled, p = e.shards, h = e.sideCar, v = e.noRelative, g = e.noIsolation, y = e.inert, w = e.allowPinchZoom, x = e.as, C = x === void 0 ? "div" : x, j = e.gapMode, k = Xh(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), N = h, L = f0([n, t]), O = Cn(Cn({}, k), r);
  return m.createElement(
    m.Fragment,
    null,
    u && m.createElement(N, { sideCar: Zh, removeScrollBar: d, shards: p, noRelative: v, noIsolation: g, inert: y, setCallbacks: s, allowPinchZoom: !!w, lockRef: n, gapMode: j }),
    a ? m.cloneElement(m.Children.only(i), Cn(Cn({}, O), { ref: L })) : m.createElement(C, Cn({}, O, { className: c, ref: L }), i)
  );
});
tl.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
tl.classNames = {
  fullWidth: Xa,
  zeroRight: Ya
};
var v0 = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function y0() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = v0();
  return t && e.setAttribute("nonce", t), e;
}
function b0(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function x0(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var w0 = function() {
  var e = 0, t = null;
  return {
    add: function(n) {
      e == 0 && (t = y0()) && (b0(t, n), x0(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, j0 = function() {
  var e = w0();
  return function(t, n) {
    m.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && n]);
  };
}, Qh = function() {
  var e = j0(), t = function(n) {
    var o = n.styles, r = n.dynamic;
    return e(o, r), null;
  };
  return t;
}, S0 = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, Wl = function(e) {
  return parseInt(e || "", 10) || 0;
}, k0 = function(e) {
  var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], o = t[e === "padding" ? "paddingTop" : "marginTop"], r = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [Wl(n), Wl(o), Wl(r)];
}, C0 = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return S0;
  var t = k0(e), n = document.documentElement.clientWidth, o = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, o - n + t[2] - t[0])
  };
}, E0 = Qh(), Tr = "data-scroll-locked", N0 = function(e, t, n, o) {
  var r = e.left, s = e.top, a = e.right, i = e.gap;
  return n === void 0 && (n = "margin"), `
  .`.concat(l0, ` {
   overflow: hidden `).concat(o, `;
   padding-right: `).concat(i, "px ").concat(o, `;
  }
  body[`).concat(Tr, `] {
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
  
  .`).concat(Ya, ` {
    right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(Xa, ` {
    margin-right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(Ya, " .").concat(Ya, ` {
    right: 0 `).concat(o, `;
  }
  
  .`).concat(Xa, " .").concat(Xa, ` {
    margin-right: 0 `).concat(o, `;
  }
  
  body[`).concat(Tr, `] {
    `).concat(c0, ": ").concat(i, `px;
  }
`);
}, ff = function() {
  var e = parseInt(document.body.getAttribute(Tr) || "0", 10);
  return isFinite(e) ? e : 0;
}, P0 = function() {
  m.useEffect(function() {
    return document.body.setAttribute(Tr, (ff() + 1).toString()), function() {
      var e = ff() - 1;
      e <= 0 ? document.body.removeAttribute(Tr) : document.body.setAttribute(Tr, e.toString());
    };
  }, []);
}, T0 = function(e) {
  var t = e.noRelative, n = e.noImportant, o = e.gapMode, r = o === void 0 ? "margin" : o;
  P0();
  var s = m.useMemo(function() {
    return C0(r);
  }, [r]);
  return m.createElement(E0, { styles: N0(s, !t, r, n ? "" : "!important") });
}, Sc = !1;
if (typeof window < "u")
  try {
    var Ra = Object.defineProperty({}, "passive", {
      get: function() {
        return Sc = !0, !0;
      }
    });
    window.addEventListener("test", Ra, Ra), window.removeEventListener("test", Ra, Ra);
  } catch {
    Sc = !1;
  }
var vr = Sc ? { passive: !1 } : !1, R0 = function(e) {
  return e.tagName === "TEXTAREA";
}, em = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var n = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    n[t] !== "hidden" && // contains scroll inside self
    !(n.overflowY === n.overflowX && !R0(e) && n[t] === "visible")
  );
}, M0 = function(e) {
  return em(e, "overflowY");
}, I0 = function(e) {
  return em(e, "overflowX");
}, pf = function(e, t) {
  var n = t.ownerDocument, o = t;
  do {
    typeof ShadowRoot < "u" && o instanceof ShadowRoot && (o = o.host);
    var r = tm(e, o);
    if (r) {
      var s = nm(e, o), a = s[1], i = s[2];
      if (a > i)
        return !0;
    }
    o = o.parentNode;
  } while (o && o !== n.body);
  return !1;
}, A0 = function(e) {
  var t = e.scrollTop, n = e.scrollHeight, o = e.clientHeight;
  return [
    t,
    n,
    o
  ];
}, L0 = function(e) {
  var t = e.scrollLeft, n = e.scrollWidth, o = e.clientWidth;
  return [
    t,
    n,
    o
  ];
}, tm = function(e, t) {
  return e === "v" ? M0(t) : I0(t);
}, nm = function(e, t) {
  return e === "v" ? A0(t) : L0(t);
}, $0 = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, D0 = function(e, t, n, o, r) {
  var s = $0(e, window.getComputedStyle(t).direction), a = s * o, i = n.target, c = t.contains(i), d = !1, u = a > 0, p = 0, h = 0;
  do {
    if (!i)
      break;
    var v = nm(e, i), g = v[0], y = v[1], w = v[2], x = y - w - s * g;
    (g || x) && tm(e, i) && (p += x, h += g);
    var C = i.parentNode;
    i = C && C.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? C.host : C;
  } while (
    // portaled content
    !c && i !== document.body || // self content
    c && (t.contains(i) || t === i)
  );
  return (u && Math.abs(p) < 1 || !u && Math.abs(h) < 1) && (d = !0), d;
}, Ma = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, hf = function(e) {
  return [e.deltaX, e.deltaY];
}, mf = function(e) {
  return e && "current" in e ? e.current : e;
}, O0 = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, z0 = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, F0 = 0, yr = [];
function _0(e) {
  var t = m.useRef([]), n = m.useRef([0, 0]), o = m.useRef(), r = m.useState(F0++)[0], s = m.useState(Qh)[0], a = m.useRef(e);
  m.useEffect(function() {
    a.current = e;
  }, [e]), m.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(r));
      var y = i0([e.lockRef.current], (e.shards || []).map(mf), !0).filter(Boolean);
      return y.forEach(function(w) {
        return w.classList.add("allow-interactivity-".concat(r));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(r)), y.forEach(function(w) {
          return w.classList.remove("allow-interactivity-".concat(r));
        });
      };
    }
  }, [e.inert, e.lockRef.current, e.shards]);
  var i = m.useCallback(function(y, w) {
    if ("touches" in y && y.touches.length === 2 || y.type === "wheel" && y.ctrlKey)
      return !a.current.allowPinchZoom;
    var x = Ma(y), C = n.current, j = "deltaX" in y ? y.deltaX : C[0] - x[0], k = "deltaY" in y ? y.deltaY : C[1] - x[1], N, L = y.target, O = Math.abs(j) > Math.abs(k) ? "h" : "v";
    if ("touches" in y && O === "h" && L.type === "range")
      return !1;
    var T = window.getSelection(), $ = T && T.anchorNode, R = $ ? $ === L || $.contains(L) : !1;
    if (R)
      return !1;
    var B = pf(O, L);
    if (!B)
      return !0;
    if (B ? N = O : (N = O === "v" ? "h" : "v", B = pf(O, L)), !B)
      return !1;
    if (!o.current && "changedTouches" in y && (j || k) && (o.current = N), !N)
      return !0;
    var z = o.current || N;
    return D0(z, w, y, z === "h" ? j : k);
  }, []), c = m.useCallback(function(y) {
    var w = y;
    if (!(!yr.length || yr[yr.length - 1] !== s)) {
      var x = "deltaY" in w ? hf(w) : Ma(w), C = t.current.filter(function(N) {
        return N.name === w.type && (N.target === w.target || w.target === N.shadowParent) && O0(N.delta, x);
      })[0];
      if (C && C.should) {
        w.cancelable && w.preventDefault();
        return;
      }
      if (!C) {
        var j = (a.current.shards || []).map(mf).filter(Boolean).filter(function(N) {
          return N.contains(w.target);
        }), k = j.length > 0 ? i(w, j[0]) : !a.current.noIsolation;
        k && w.cancelable && w.preventDefault();
      }
    }
  }, []), d = m.useCallback(function(y, w, x, C) {
    var j = { name: y, delta: w, target: x, should: C, shadowParent: B0(x) };
    t.current.push(j), setTimeout(function() {
      t.current = t.current.filter(function(k) {
        return k !== j;
      });
    }, 1);
  }, []), u = m.useCallback(function(y) {
    n.current = Ma(y), o.current = void 0;
  }, []), p = m.useCallback(function(y) {
    d(y.type, hf(y), y.target, i(y, e.lockRef.current));
  }, []), h = m.useCallback(function(y) {
    d(y.type, Ma(y), y.target, i(y, e.lockRef.current));
  }, []);
  m.useEffect(function() {
    return yr.push(s), e.setCallbacks({
      onScrollCapture: p,
      onWheelCapture: p,
      onTouchMoveCapture: h
    }), document.addEventListener("wheel", c, vr), document.addEventListener("touchmove", c, vr), document.addEventListener("touchstart", u, vr), function() {
      yr = yr.filter(function(y) {
        return y !== s;
      }), document.removeEventListener("wheel", c, vr), document.removeEventListener("touchmove", c, vr), document.removeEventListener("touchstart", u, vr);
    };
  }, []);
  var v = e.removeScrollBar, g = e.inert;
  return m.createElement(
    m.Fragment,
    null,
    g ? m.createElement(s, { styles: z0(r) }) : null,
    v ? m.createElement(T0, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function B0(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const V0 = g0(Zh, _0);
var om = m.forwardRef(function(e, t) {
  return m.createElement(tl, Cn({}, e, { ref: t, sideCar: V0 }));
});
om.classNames = tl.classNames;
function rm({ keepMounted: e, keepMountedMode: t = "activity", opened: n, onClose: o, id: r, transitionProps: s, onExitTransitionEnd: a, onEnterTransitionEnd: i, trapFocus: c, closeOnEscape: d, returnFocus: u, closeOnClickOutside: p, withinPortal: h, portalProps: v, lockScroll: g, children: y, zIndex: w, shadow: x, padding: C, __vars: j, unstyled: k, removeScrollProps: N, __handledEscapeEvents: L, ...O }) {
  const { _id: T, titleMounted: $, bodyMounted: R, shouldLockScroll: B, setTitleMounted: z, setBodyMounted: _ } = a0({
    id: r,
    transitionProps: s,
    opened: n,
    trapFocus: c,
    closeOnEscape: d,
    onClose: o,
    returnFocus: u,
    handledEscapeEvents: L
  }), { key: D, ...V } = N || {};
  return /* @__PURE__ */ l.jsx(di, {
    ...v,
    withinPortal: h,
    children: /* @__PURE__ */ l.jsx(r0, {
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
        titleMounted: $,
        bodyMounted: R,
        setTitleMounted: z,
        setBodyMounted: _,
        trapFocus: c,
        closeOnEscape: d,
        zIndex: w,
        unstyled: k
      },
      children: /* @__PURE__ */ l.jsx(om, {
        enabled: B && g,
        ...V,
        children: /* @__PURE__ */ l.jsx(ae, {
          ...O,
          id: T,
          __vars: {
            ...j,
            "--mb-z-index": (w || or("modal")).toString(),
            "--mb-shadow": gw(x),
            "--mb-padding": Ht(C)
          },
          children: y
        })
      }, D)
    })
  });
}
rm.displayName = "@mantine/core/ModalBase";
function H0() {
  const e = to();
  return m.useEffect(() => (e.setBodyMounted(!0), () => e.setBodyMounted(!1)), []), e.getBodyId();
}
var Or = {
  title: "m_615af6c9",
  header: "m_b5489c3c",
  inner: "m_60c222c7",
  content: "m_fd1ab0aa",
  close: "m_606cb269",
  body: "m_5df29311"
};
function sm({ className: e, ...t }) {
  const n = H0(), o = to();
  return /* @__PURE__ */ l.jsx(ae, {
    id: n,
    className: Yn({ [Or.body]: !o.unstyled }, e),
    ...t
  });
}
sm.displayName = "@mantine/core/ModalBaseBody";
function am({ className: e, onClick: t, ...n }) {
  const o = to();
  return /* @__PURE__ */ l.jsx(Yi, {
    ...n,
    onClick: (r) => {
      o.onClose(), t?.(r);
    },
    className: Yn({ [Or.close]: !o.unstyled }, e),
    unstyled: o.unstyled
  });
}
am.displayName = "@mantine/core/ModalBaseCloseButton";
function im({ transitionProps: e, className: t, innerProps: n, onKeyDown: o, style: r, ref: s, ...a }) {
  const i = to();
  return /* @__PURE__ */ l.jsx(vi, {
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
      className: Yn({ [Or.inner]: !i.unstyled }, n.className),
      children: /* @__PURE__ */ l.jsx(bb, {
        active: i.opened && i.trapFocus,
        innerRef: s,
        children: /* @__PURE__ */ l.jsx(Qt, {
          ...a,
          component: "section",
          role: "dialog",
          tabIndex: -1,
          "aria-modal": !0,
          "aria-describedby": i.bodyMounted ? i.getBodyId() : void 0,
          "aria-labelledby": i.titleMounted ? i.getTitleId() : void 0,
          style: [r, c],
          className: Yn({ [Or.content]: !i.unstyled }, t),
          unstyled: i.unstyled,
          children: a.children
        })
      })
    })
  });
}
im.displayName = "@mantine/core/ModalBaseContent";
function lm({ className: e, ...t }) {
  const n = to();
  return /* @__PURE__ */ l.jsx(ae, {
    component: "header",
    className: Yn({ [Or.header]: !n.unstyled }, e),
    ...t
  });
}
lm.displayName = "@mantine/core/ModalBaseHeader";
const U0 = {
  duration: 200,
  timingFunction: "ease",
  transition: "fade"
};
function q0(e) {
  const t = to();
  return {
    ...U0,
    ...t.transitionProps,
    ...e
  };
}
function cm({ onClick: e, transitionProps: t, style: n, visible: o, ...r }) {
  const s = to(), a = q0(t);
  return /* @__PURE__ */ l.jsx(vi, {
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
cm.displayName = "@mantine/core/ModalBaseOverlay";
function W0() {
  const e = to();
  return m.useEffect(() => (e.setTitleMounted(!0), () => e.setTitleMounted(!1)), []), e.getTitleId();
}
function dm({ className: e, ...t }) {
  const n = W0(), o = to();
  return /* @__PURE__ */ l.jsx(ae, {
    component: "h2",
    className: Yn({ [Or.title]: !o.unstyled }, e),
    id: n,
    ...t
  });
}
dm.displayName = "@mantine/core/ModalBaseTitle";
function K0({ children: e }) {
  return /* @__PURE__ */ l.jsx(l.Fragment, { children: e });
}
const G0 = {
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
var um = { root: "m_8bffd616" };
const Fo = Nh((e) => {
  const t = ie("Flex", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, gap: c, rowGap: d, columnGap: u, align: p, justify: h, wrap: v, direction: g, attributes: y, ...w } = t, x = _e({
    name: "Flex",
    classes: um,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i
  }), C = ir(), j = Ph(), k = vw({
    styleProps: {
      gap: c,
      rowGap: d,
      columnGap: u,
      align: p,
      justify: h,
      wrap: v,
      direction: g
    },
    theme: C,
    data: G0
  }), N = yw(), L = N && k.hasResponsiveStyles ? bw(k.styles, k.media) : j;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [k.hasResponsiveStyles && /* @__PURE__ */ l.jsx(Nd, {
    selector: `.${L}`,
    styles: k.styles,
    media: k.media,
    deduplicate: N
  }), /* @__PURE__ */ l.jsx(ae, {
    ...x("root", {
      className: L,
      style: Pd(k.inlineStyles)
    }),
    ...w
  })] });
});
Fo.classes = um;
Fo.displayName = "@mantine/core/Flex";
function Y0(e, t) {
  if (!t || !e) return !1;
  let n = t.parentNode;
  for (; n != null; ) {
    if (n === e) return !0;
    n = n.parentNode;
  }
  return !1;
}
function X0({ target: e, parent: t, ref: n, displayAfterTransitionEnd: o, onTransitionStart: r, onTransitionEnd: s }) {
  const a = m.useRef(-1), i = m.useRef(e), [c, d] = m.useState(!1), [u, p] = m.useState(typeof o == "boolean" ? o : !1), h = () => {
    if (!e || !t || !n.current) return;
    const w = e.getBoundingClientRect(), x = t.getBoundingClientRect(), C = t.offsetWidth === 0 ? 1 : x.width / t.offsetWidth, j = t.offsetHeight === 0 ? 1 : x.height / t.offsetHeight, k = window.getComputedStyle(e), N = window.getComputedStyle(t), L = co(k.borderTopWidth) + co(N.borderTopWidth), O = co(k.borderLeftWidth) + co(N.borderLeftWidth), T = {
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
    if (c && i.current !== e && r && r(), i.current = e, h(), e)
      return g.current = new ResizeObserver(v), g.current.observe(e), t && (y.current = new ResizeObserver(v), y.current.observe(t)), () => {
        g.current?.disconnect(), y.current?.disconnect();
      };
  }, [t, e]), m.useEffect(() => {
    if (t) {
      const w = (x) => {
        Y0(x.target, t) && (v(), p(!1));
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
  }, [s]), $w(() => {
    Lh() !== "test" && d(!0);
  }, 20, { autoInvoke: !0 }), Fw((w) => {
    w.forEach((x) => {
      x.type === "attributes" && x.attributeName === "dir" && v();
    });
  }, {
    attributes: !0,
    attributeFilter: ["dir"]
  }, () => document.documentElement), {
    initialized: c,
    hidden: u
  };
}
var fm = { root: "m_96b553a6" };
const pm = We((e, { transitionDuration: t }, { shouldReduceMotion: n }) => ({ root: { "--transition-duration": e.respectReducedMotion && n ? "0ms" : typeof t == "number" ? `${t}ms` : t || "150ms" } })), nl = be((e) => {
  const t = ie("FloatingIndicator", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, target: c, parent: d, transitionDuration: u, mod: p, displayAfterTransitionEnd: h, onTransitionStart: v, onTransitionEnd: g, attributes: y, ref: w, ...x } = t, C = Ed(), j = _e({
    name: "FloatingIndicator",
    classes: fm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i,
    varsResolver: pm,
    stylesCtx: { shouldReduceMotion: C }
  }), k = m.useRef(null), { initialized: N, hidden: L } = X0({
    target: c,
    parent: d,
    ref: k,
    displayAfterTransitionEnd: h,
    onTransitionStart: v,
    onTransitionEnd: g
  }), O = rt(w, k);
  return !c || !d ? null : /* @__PURE__ */ l.jsx(ae, {
    ref: O,
    mod: [{
      initialized: N,
      hidden: L
    }, p],
    ...j("root"),
    ...x
  });
});
nl.displayName = "@mantine/core/FloatingIndicator";
nl.classes = fm;
nl.varsResolver = pm;
const [J0, Id] = eo("Accordion component was not found in the tree"), [Z0, hm] = eo("Accordion.Item component was not found in the tree");
var aa = {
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
const Ad = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, chevron: a, icon: i, onClick: c, onKeyDown: d, children: u, disabled: p, mod: h, ...v } = ie("AccordionControl", null, e), { value: g } = hm(), y = Id(), w = y.isItemActive(g), x = typeof y.order == "number", C = `h${y.order}`, j = /* @__PURE__ */ l.jsxs(Pn, {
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
    onKeyDown: Wp({
      siblingSelector: "[data-accordion-control]",
      parentSelector: "[data-accordion]",
      activateOnFocus: !1,
      loop: y.loop,
      orientation: "vertical",
      onKeyDown: d
    }),
    ...v,
    children: [
      /* @__PURE__ */ l.jsx(ae, {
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
  return x ? /* @__PURE__ */ l.jsx(C, {
    ...y.getStyles("itemTitle", {
      classNames: t,
      styles: r
    }),
    children: j
  }) : j;
});
Ad.displayName = "@mantine/core/AccordionControl";
Ad.classes = aa;
const Ld = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, value: a, mod: i, ...c } = ie("AccordionItem", null, e), d = Id();
  return /* @__PURE__ */ l.jsx(Z0, {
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
Ld.displayName = "@mantine/core/AccordionItem";
Ld.classes = aa;
const $d = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, keepMounted: i, keepMountedMode: c, ...d } = ie("AccordionPanel", null, e), { value: u } = hm(), p = Id();
  return /* @__PURE__ */ l.jsx(Dh, {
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
$d.displayName = "@mantine/core/AccordionPanel";
$d.classes = aa;
const Q0 = {
  multiple: !1,
  loop: !0,
  disableChevronRotation: !1,
  disableCollapse: !1,
  chevronPosition: "right",
  variant: "default",
  chevronSize: "auto",
  chevronIconSize: 16,
  keepMountedMode: "activity"
}, mm = We((e, { transitionDuration: t, chevronSize: n, radius: o }) => ({ root: {
  "--accordion-transition-duration": t === void 0 ? void 0 : `${t}ms`,
  "--accordion-chevron-size": n === void 0 ? void 0 : Je(n),
  "--accordion-radius": o === void 0 ? void 0 : Lt(o)
} })), $e = No((e) => {
  const t = ie("Accordion", Q0, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: c, multiple: d, value: u, defaultValue: p, onChange: h, id: v, loop: g, transitionDuration: y, disableChevronRotation: w, disableCollapse: x, chevronPosition: C, chevronSize: j, order: k, chevron: N, variant: L, radius: O, chevronIconSize: T, attributes: $, keepMounted: R, keepMountedMode: B, ...z } = t, _ = an(v), [D, V] = xt({
    value: u,
    defaultValue: p,
    finalValue: d ? [] : null,
    onChange: h
  }), M = (P) => Array.isArray(D) ? D.includes(P) : P === D, E = (P) => {
    if (!Array.isArray(D) && x && P === D) return;
    const F = Array.isArray(D) ? D.includes(P) ? D.filter((H) => H !== P) : [...D, P] : P === D ? null : P;
    V(F);
  }, I = _e({
    name: "Accordion",
    classes: aa,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: $,
    vars: i,
    varsResolver: mm
  });
  return /* @__PURE__ */ l.jsx(J0, {
    value: {
      isItemActive: M,
      onChange: E,
      getControlId: xi(`${_}-control`, "Accordion.Item component was rendered with invalid value or without value"),
      getRegionId: xi(`${_}-panel`, "Accordion.Item component was rendered with invalid value or without value"),
      chevron: N === null ? null : N || /* @__PURE__ */ l.jsx(Kp, { size: T }),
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
$e.classes = aa;
$e.varsResolver = mm;
$e.displayName = "@mantine/core/Accordion";
$e.Item = Ld;
$e.Panel = $d;
$e.Control = Ad;
$e.Chevron = Kp;
var gm = {
  root: "m_66836ed3",
  wrapper: "m_a5d60502",
  body: "m_667c2793",
  title: "m_6a03f287",
  label: "m_698f4f23",
  icon: "m_667f2a6a",
  message: "m_7fa78076",
  closeButton: "m_87f54839"
};
const vm = We((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
  const s = e.variantColorResolver({
    color: n || e.primaryColor,
    theme: e,
    variant: o || "light",
    autoContrast: r
  });
  return { root: {
    "--alert-radius": t === void 0 ? void 0 : Lt(t),
    "--alert-bg": n || o ? s.background : void 0,
    "--alert-color": s.color,
    "--alert-bd": n || o ? s.border : void 0
  } };
}), ia = be((e) => {
  const t = ie("Alert", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, radius: c, color: d, title: u, children: p, id: h, icon: v, withCloseButton: g, onClose: y, closeButtonLabel: w, variant: x, autoContrast: C, role: j, attributes: k, ...N } = t, L = _e({
    name: "Alert",
    classes: gm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    vars: i,
    varsResolver: vm
  }), O = an(h), T = u && `${O}-title` || void 0, $ = `${O}-body`;
  return /* @__PURE__ */ l.jsx(ae, {
    id: O,
    ...L("root", { variant: x }),
    variant: x,
    ...N,
    role: j || "alert",
    "aria-describedby": p ? $ : void 0,
    "aria-labelledby": u ? T : void 0,
    children: /* @__PURE__ */ l.jsxs("div", {
      ...L("wrapper"),
      children: [
        v && /* @__PURE__ */ l.jsx("div", {
          ...L("icon"),
          children: v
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
          }), p && /* @__PURE__ */ l.jsx("div", {
            id: $,
            ...L("message"),
            "data-variant": x,
            children: p
          })]
        }),
        g && /* @__PURE__ */ l.jsx(Yi, {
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
ia.classes = gm;
ia.varsResolver = vm;
ia.displayName = "@mantine/core/Alert";
function ym(e) {
  return typeof e == "string" ? {
    value: e,
    label: e
  } : typeof e == "object" && "value" in e && !("label" in e) ? {
    value: e.value,
    label: `${e.value}`,
    disabled: e.disabled
  } : typeof e == "object" && "group" in e ? {
    group: e.group,
    items: e.items.map((t) => ym(t))
  } : typeof e == "number" || typeof e == "bigint" || typeof e == "boolean" ? {
    value: e,
    label: `${e}`
  } : e;
}
function bm(e) {
  return e ? e.map((t) => ym(t)) : [];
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
const ej = { error: null }, wm = We((e, { size: t, color: n }) => ({ chevron: {
  "--combobox-chevron-size": Ze(t, "combobox-chevron-size"),
  "--combobox-chevron-color": n ? mt(n, e) : void 0
} })), la = be((e) => {
  const t = ie("ComboboxChevron", ej, e), { size: n, error: o, style: r, className: s, classNames: a, styles: i, unstyled: c, vars: d, attributes: u, mod: p, ...h } = t, v = _e({
    name: "ComboboxChevron",
    classes: Ct,
    props: t,
    style: r,
    className: s,
    classNames: a,
    styles: i,
    unstyled: c,
    vars: d,
    varsResolver: wm,
    attributes: u,
    rootSelector: "chevron"
  });
  return /* @__PURE__ */ l.jsx(ae, {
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
    children: /* @__PURE__ */ l.jsx("path", {
      d: "M4.93179 5.43179C4.75605 5.60753 4.75605 5.89245 4.93179 6.06819C5.10753 6.24392 5.39245 6.24392 5.56819 6.06819L7.49999 4.13638L9.43179 6.06819C9.60753 6.24392 9.89245 6.24392 10.0682 6.06819C10.2439 5.89245 10.2439 5.60753 10.0682 5.43179L7.81819 3.18179C7.73379 3.0974 7.61933 3.04999 7.49999 3.04999C7.38064 3.04999 7.26618 3.0974 7.18179 3.18179L4.93179 5.43179ZM10.0682 9.56819C10.2439 9.39245 10.2439 9.10753 10.0682 8.93179C9.89245 8.75606 9.60753 8.75606 9.43179 8.93179L7.49999 10.8636L5.56819 8.93179C5.39245 8.75606 5.10753 8.75606 4.93179 8.93179C4.75605 9.10753 4.75605 9.39245 4.93179 9.56819L7.18179 11.8182C7.35753 11.9939 7.64245 11.9939 7.81819 11.8182L10.0682 9.56819Z",
      fill: "currentColor",
      fillRule: "evenodd",
      clipRule: "evenodd"
    })
  });
});
la.classes = Ct;
la.varsResolver = wm;
la.displayName = "@mantine/core/ComboboxChevron";
const [tj, Xt] = eo("Combobox component was not found in tree");
function jm({ onMouseDown: e, onClick: t, onClear: n, ...o }) {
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
jm.displayName = "@mantine/core/ComboboxClearButton";
const Dd = be((e) => {
  const { classNames: t, styles: n, className: o, style: r, hidden: s, ...a } = ie("ComboboxDropdown", null, e), i = Xt();
  return /* @__PURE__ */ l.jsx(qt.Dropdown, {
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
Dd.classes = Ct;
Dd.displayName = "@mantine/core/ComboboxDropdown";
const nj = { refProp: "ref" }, Sm = be((e) => {
  const { children: t, refProp: n, ref: o } = ie("ComboboxDropdownTarget", nj, e);
  if (Xt(), !wb(t)) throw new Error("Combobox.DropdownTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return /* @__PURE__ */ l.jsx(qt.Target, {
    ref: o,
    refProp: n,
    children: t
  });
});
Sm.displayName = "@mantine/core/ComboboxDropdownTarget";
const Od = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ComboboxEmpty", null, e), i = Xt();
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
Od.classes = Ct;
Od.displayName = "@mantine/core/ComboboxEmpty";
function zd({ onKeyDown: e, onClick: t, withKeyboardNavigation: n, withAriaAttributes: o, withExpandedAttribute: r, targetType: s, autoComplete: a }) {
  const i = Xt(), [c, d] = m.useState(null), u = (v) => {
    if (e?.(v), !i.readOnly && n) {
      if (v.nativeEvent.isComposing) return;
      if (v.nativeEvent.code === "ArrowDown" && (v.preventDefault(), i.store.dropdownOpened ? d(i.store.selectNextOption()) : (i.store.openDropdown("keyboard"), d(i.store.selectActiveOption()), i.store.updateSelectedOptionIndex("selected", { scrollIntoView: !0 }))), v.nativeEvent.code === "ArrowUp" && (v.preventDefault(), i.store.dropdownOpened ? d(i.store.selectPreviousOption()) : (i.store.openDropdown("keyboard"), d(i.store.selectActiveOption()), i.store.updateSelectedOptionIndex("selected", { scrollIntoView: !0 }))), v.nativeEvent.code === "Enter" || v.nativeEvent.code === "NumpadEnter") {
        if (v.nativeEvent.keyCode === 229) return;
        const g = i.store.getSelectedOptionIndex();
        i.store.dropdownOpened && g !== -1 ? (v.preventDefault(), i.store.clickSelectedOption()) : s === "button" && (v.preventDefault(), i.store.openDropdown("keyboard"));
      }
      v.key === "Escape" && i.store.closeDropdown("keyboard"), v.nativeEvent.code === "Space" && s === "button" && (v.preventDefault(), i.store.toggleDropdown("keyboard"));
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
    onClick: (v) => {
      s === "button" && v.currentTarget.focus(), t?.(v);
    }
  };
}
const oj = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, km = be((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: c, ...d } = ie("ComboboxEventsTarget", oj, e), u = Vi(t);
  if (!u) throw new Error("Combobox.EventsTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const p = Xt(), h = zd({
    targetType: a,
    withAriaAttributes: r,
    withKeyboardNavigation: o,
    withExpandedAttribute: s,
    onKeyDown: u.props.onKeyDown,
    onClick: u.props.onClick,
    autoComplete: i
  });
  return m.cloneElement(u, {
    ...h,
    ...d,
    [n]: rt(c, p.store.targetRef, hd(u))
  });
});
km.displayName = "@mantine/core/ComboboxEventsTarget";
const Fd = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ComboboxFooter", null, e), i = Xt();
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
Fd.classes = Ct;
Fd.displayName = "@mantine/core/ComboboxFooter";
const _d = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, label: i, id: c, ...d } = ie("ComboboxGroup", null, e), u = Xt(), p = an(c), h = i != null && i !== !1 && i !== "";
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
_d.classes = Ct;
_d.displayName = "@mantine/core/ComboboxGroup";
const Bd = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ComboboxHeader", null, e), i = Xt();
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
Bd.classes = Ct;
Bd.displayName = "@mantine/core/ComboboxHeader";
function Cm({ value: e, valuesDivider: t = ",", ...n }) {
  return /* @__PURE__ */ l.jsx("input", {
    type: "hidden",
    value: Array.isArray(e) ? e.join(t) : e ? `${e}` : "",
    ...n
  });
}
Cm.displayName = "@mantine/core/ComboboxHiddenInput";
const Vd = be((e) => {
  const t = ie("ComboboxOption", null, e), { classNames: n, className: o, style: r, styles: s, vars: a, onClick: i, id: c, active: d, onMouseDown: u, onMouseOver: p, disabled: h, selected: v, mod: g, ...y } = t, w = Xt(), x = m.useId(), C = c || x;
  return /* @__PURE__ */ l.jsx(ae, {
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
      h ? j.preventDefault() : (w.onOptionSubmit?.(t.value, t), i?.(j));
    },
    onMouseDown: (j) => {
      j.preventDefault(), u?.(j);
    },
    onMouseOver: (j) => {
      w.resetSelectionOnOptionHover && w.store.resetSelectedOption(), p?.(j);
    }
  });
});
Vd.classes = Ct;
Vd.displayName = "@mantine/core/ComboboxOption";
const Hd = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, id: s, onMouseDown: a, labelledBy: i, ...c } = ie("ComboboxOptions", null, e), d = Xt(), u = an(s);
  return m.useEffect(() => {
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
Hd.classes = Ct;
Hd.displayName = "@mantine/core/ComboboxOptions";
const rj = {
  withAriaAttributes: !0,
  withKeyboardNavigation: !0
}, Ud = be((e) => {
  const { classNames: t, styles: n, unstyled: o, vars: r, withAriaAttributes: s, onKeyDown: a, onClick: i, withKeyboardNavigation: c, size: d, ref: u, ...p } = ie("ComboboxSearch", rj, e), h = Xt(), v = h.getStyles("search"), g = zd({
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
    classNames: [{ input: v.className }, t],
    styles: [{ input: v.style }, n],
    size: d || h.size,
    ...g,
    ...p,
    __staticSelector: "Combobox"
  });
});
Ud.classes = Ct;
Ud.displayName = "@mantine/core/ComboboxSearch";
const sj = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, Em = be((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: c, ...d } = ie("ComboboxTarget", sj, e), u = Vi(t);
  if (!u) throw new Error("Combobox.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const p = Xt(), h = zd({
    targetType: a,
    withAriaAttributes: r,
    withKeyboardNavigation: o,
    withExpandedAttribute: s,
    onKeyDown: u.props.onKeyDown,
    onClick: u.props.onClick,
    autoComplete: i
  }), v = m.cloneElement(u, {
    ...h,
    ...d
  });
  return /* @__PURE__ */ l.jsx(qt.Target, {
    refProp: n,
    ref: rt(c, p.store.targetRef),
    children: v
  });
});
Em.displayName = "@mantine/core/ComboboxTarget";
function aj(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function ij(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function lj(e) {
  for (let t = 0; t < e.length; t += 1) if (!e[t].hasAttribute("data-combobox-disabled")) return t;
  return -1;
}
function qd({ defaultOpened: e, opened: t, onOpenedChange: n, onDropdownClose: o, onDropdownOpen: r, loop: s = !0, scrollBehavior: a = "instant" } = {}) {
  const [i, c] = xt({
    value: t,
    defaultValue: e,
    finalValue: !1,
    onChange: n
  }), d = m.useRef(null), u = m.useRef(-1), p = m.useRef(null), h = m.useRef(null), v = m.useRef(-1), g = m.useRef(-1), y = m.useRef(-1), w = m.useCallback((M = "unknown") => {
    i || (c(!0), r?.(M));
  }, [
    c,
    r,
    i
  ]), x = m.useCallback((M = "unknown") => {
    i && (c(!1), o?.(M));
  }, [
    c,
    o,
    i
  ]), C = m.useCallback((M = "unknown") => {
    i ? x(M) : w(M);
  }, [
    x,
    w,
    i
  ]), j = m.useCallback(() => {
    const M = kn(h.current);
    Ga(`#${d.current} [data-combobox-selected]`, M)?.removeAttribute("data-combobox-selected");
  }, []), k = m.useCallback((M) => {
    const E = kn(h.current), I = Ga(`#${d.current}`, E), P = I ? On("[data-combobox-option]", I) : null;
    if (!P) return null;
    const F = M >= P.length ? 0 : M < 0 ? P.length - 1 : M;
    return u.current = F, P?.[F] && !P[F].hasAttribute("data-combobox-disabled") ? (j(), P[F].setAttribute("data-combobox-selected", "true"), P[F].scrollIntoView({
      block: "nearest",
      behavior: a
    }), P[F].id) : null;
  }, [a, j]), N = m.useCallback(() => {
    const M = kn(h.current), E = Ga(`#${d.current} [data-combobox-active]`, M);
    if (E) {
      const I = On(`#${d.current} [data-combobox-option]`, M).findIndex((P) => P === E);
      return k(I);
    }
    return k(0);
  }, [k]), L = m.useCallback(() => {
    const M = kn(h.current), E = On(`#${d.current} [data-combobox-option]`, M);
    return k(ij(u.current, E, s));
  }, [k, s]), O = m.useCallback(() => {
    const M = kn(h.current), E = On(`#${d.current} [data-combobox-option]`, M);
    return k(aj(u.current, E, s));
  }, [k, s]), T = m.useCallback(() => {
    const M = kn(h.current), E = On(`#${d.current} [data-combobox-option]`, M);
    return k(lj(E));
  }, [k]), $ = m.useCallback((M = "selected", E) => {
    if (typeof M == "number") {
      u.current = M;
      const I = kn(h.current), P = On(`#${d.current} [data-combobox-option]`, I);
      E?.scrollIntoView && P[M]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
      return;
    }
    y.current = window.setTimeout(() => {
      const I = kn(h.current), P = On(`#${d.current} [data-combobox-option]`, I), F = P.findIndex((H) => H.hasAttribute(`data-combobox-${M}`));
      u.current = F, E?.scrollIntoView && P[F]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
    }, 0);
  }, []), R = m.useCallback(() => {
    u.current = -1, j();
  }, [j]), B = m.useCallback(() => {
    const M = kn(h.current);
    On(`#${d.current} [data-combobox-option]`, M)?.[u.current]?.click();
  }, []), z = m.useCallback((M) => {
    d.current = M;
  }, []), _ = m.useCallback(() => {
    v.current = window.setTimeout(() => p.current?.focus(), 0);
  }, []), D = m.useCallback(() => {
    g.current = window.setTimeout(() => h.current?.focus(), 0);
  }, []), V = m.useCallback(() => u.current, []);
  return m.useEffect(() => () => {
    window.clearTimeout(v.current), window.clearTimeout(g.current), window.clearTimeout(y.current);
  }, []), {
    dropdownOpened: i,
    openDropdown: w,
    closeDropdown: x,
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
    setListId: z,
    clickSelectedOption: B,
    searchRef: p,
    focusSearchInput: _,
    targetRef: h,
    focusTarget: D
  };
}
const cj = {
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
}, Nm = We((e, { size: t, dropdownPadding: n }) => ({
  options: {
    "--combobox-option-fz": yi(t),
    "--combobox-option-padding": Ze(t, "combobox-option-padding")
  },
  dropdown: {
    "--combobox-padding": n === void 0 ? void 0 : Je(n),
    "--combobox-option-fz": yi(t),
    "--combobox-option-padding": Ze(t, "combobox-option-padding")
  }
})), Ie = (e) => {
  const t = ie("Combobox", cj, e), { classNames: n, styles: o, unstyled: r, children: s, store: a, vars: i, onOptionSubmit: c, onClose: d, size: u, dropdownPadding: p, resetSelectionOnOptionHover: h, __staticSelector: v, readOnly: g, attributes: y, floatingHeight: w, middlewares: x, ...C } = t, j = w === "viewport" ? {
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
  } : x, k = qd(), N = a || k, L = _e({
    name: v || "Combobox",
    classes: Ct,
    props: t,
    classNames: n,
    styles: o,
    unstyled: r,
    attributes: y,
    vars: i,
    varsResolver: Nm
  }), O = () => {
    d?.(), N.closeDropdown();
  };
  return /* @__PURE__ */ l.jsx(tj, {
    value: {
      getStyles: L,
      store: N,
      onOptionSubmit: c,
      size: u,
      resetSelectionOnOptionHover: h,
      readOnly: g,
      floatingHeight: w
    },
    children: /* @__PURE__ */ l.jsx(qt, {
      opened: N.dropdownOpened,
      ...C,
      middlewares: j,
      onChange: (T) => !T && O(),
      withRoles: !1,
      unstyled: r,
      children: s
    })
  });
}, dj = (e) => e;
Ie.extend = dj;
Ie.classes = Ct;
Ie.varsResolver = Nm;
Ie.displayName = "@mantine/core/Combobox";
Ie.Target = Em;
Ie.Dropdown = Dd;
Ie.Options = Hd;
Ie.Option = Vd;
Ie.Search = Ud;
Ie.Empty = Od;
Ie.Chevron = la;
Ie.Footer = Fd;
Ie.Header = Bd;
Ie.EventsTarget = km;
Ie.DropdownTarget = Sm;
Ie.Group = _d;
Ie.ClearButton = jm;
Ie.HiddenInput = Cm;
function Pm({ children: e, role: t }) {
  const n = m.use(xw);
  return n ? /* @__PURE__ */ l.jsx("div", {
    role: t,
    "aria-labelledby": n.labelId,
    "aria-describedby": n.describedBy,
    children: e
  }) : /* @__PURE__ */ l.jsx(l.Fragment, { children: e });
}
const Wd = m.createContext(null), uj = { hiddenInputValuesSeparator: "," }, Kd = No(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, readOnly: i, name: c, hiddenInputValuesSeparator: d, hiddenInputProps: u, maxSelectedValues: p, disabled: h, ...v } = ie("CheckboxGroup", uj, e), [g, y] = xt({
    value: t,
    defaultValue: n,
    finalValue: [],
    onChange: o
  }), w = (j) => {
    const k = typeof j == "string" ? j : j.currentTarget.value;
    if (i) return;
    const N = g.includes(k);
    !N && p && g.length >= p || y(N ? g.filter((L) => L !== k) : [...g, k]);
  }, x = (j) => {
    if (h) return !0;
    if (!p) return !1;
    const k = g.includes(j), N = g.length >= p;
    return !k && N;
  }, C = g.join(d);
  return /* @__PURE__ */ l.jsx(Wd, {
    value: {
      value: g,
      onChange: w,
      size: r,
      isDisabled: x
    },
    children: /* @__PURE__ */ l.jsxs(nn.Wrapper, {
      size: r,
      ...s,
      ...v,
      labelElement: "div",
      __staticSelector: "CheckboxGroup",
      children: [/* @__PURE__ */ l.jsx(Pm, {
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
Kd.classes = nn.Wrapper.classes;
Kd.displayName = "@mantine/core/CheckboxGroup";
var Tm = { card: "m_26775b0a" };
const Rm = m.createContext(null), fj = { withBorder: !0 }, Mm = We((e, { radius: t }) => ({ card: { "--card-radius": Lt(t) } })), ol = be((e) => {
  const t = ie("CheckboxCard", fj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: c, mod: d, withBorder: u, value: p, onClick: h, defaultChecked: v, onChange: g, indeterminate: y, attributes: w, ...x } = t, C = _e({
    name: "CheckboxCard",
    classes: Tm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: w,
    vars: i,
    varsResolver: Mm,
    rootSelector: "card"
  }), j = m.use(Wd), k = typeof c == "boolean" ? c : j ? j.value.includes(p || "") : void 0, [N, L] = xt({
    value: k,
    defaultValue: v,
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
      ...x,
      role: "checkbox",
      "aria-checked": y ? "mixed" : N,
      onClick: (O) => {
        h?.(O), j?.onChange(p || ""), L(!N);
      }
    })
  });
});
ol.displayName = "@mantine/core/CheckboxCard";
ol.classes = Tm;
ol.varsResolver = Mm;
var Im = {
  indicator: "m_5e5256ee",
  icon: "m_1b1c543a",
  "indicator--outline": "m_76e20374"
};
const pj = {
  icon: Gp,
  variant: "filled",
  radius: "sm"
}, Am = We((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = Xi({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--checkbox-size": Ze(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : Lt(t),
    "--checkbox-color": s === "outline" ? c : mt(n, e),
    "--checkbox-icon-color": r ? mt(r, e) : sa(a, e) ? ss({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), rl = be((e) => {
  const t = ie("CheckboxIndicator", pj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: c, indeterminate: d, radius: u, color: p, iconColor: h, autoContrast: v, checked: g, mod: y, variant: w, disabled: x, attributes: C, ...j } = t, k = _e({
    name: "CheckboxIndicator",
    classes: Im,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: C,
    vars: i,
    varsResolver: Am,
    rootSelector: "indicator"
  }), N = m.use(Rm), L = typeof d == "boolean" ? d : N?.indeterminate, O = typeof g == "boolean" || typeof d == "boolean" ? g || d : N?.checked || N?.indeterminate || !1;
  return /* @__PURE__ */ l.jsx(ae, {
    ...k("indicator", { variant: w }),
    variant: w,
    mod: [{
      checked: O,
      disabled: x
    }, y],
    ...j,
    children: /* @__PURE__ */ l.jsx(c, {
      indeterminate: L,
      ...k("icon")
    })
  });
});
rl.displayName = "@mantine/core/CheckboxIndicator";
rl.classes = Im;
rl.varsResolver = Am;
var Lm = {
  root: "m_5f75b09e",
  body: "m_5f6e695e",
  labelWrapper: "m_d3ea56bb",
  label: "m_8ee546b8",
  description: "m_328f68c0",
  error: "m_8e8a99cc"
};
const hj = Lm;
function Gd({ __staticSelector: e, __stylesApiProps: t, className: n, classNames: o, styles: r, unstyled: s, children: a, label: i, description: c, id: d, disabled: u, error: p, size: h, labelPosition: v = "left", bodyElement: g = "div", labelElement: y = "label", variant: w, style: x, vars: C, mod: j, attributes: k, ...N }) {
  const L = _e({
    name: e,
    props: t,
    className: n,
    style: x,
    classes: Lm,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: k
  }), O = c ? `${d}-description` : void 0, T = p && typeof p != "boolean" ? `${d}-error` : void 0;
  return /* @__PURE__ */ l.jsx(ae, {
    ...L("root"),
    __vars: {
      "--label-fz": yi(h),
      "--label-lh": Ze(h, "label-lh")
    },
    mod: [{ "label-position": v }, j],
    variant: w,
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
          p && typeof p != "boolean" && /* @__PURE__ */ l.jsx(nn.Error, {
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
Gd.displayName = "@mantine/core/InlineInput";
var $m = {
  root: "m_bf2d988c",
  inner: "m_26062bec",
  input: "m_26063560",
  icon: "m_bf295423",
  "input--outline": "m_215c4542"
};
const mj = {
  labelPosition: "right",
  icon: Gp,
  withErrorStyles: !0,
  variant: "filled",
  radius: "sm"
}, Dm = We((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = Xi({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--checkbox-size": Ze(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : Lt(t),
    "--checkbox-color": s === "outline" ? c : mt(n, e),
    "--checkbox-icon-color": r ? mt(r, e) : sa(a, e) ? ss({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), jn = be((e) => {
  const t = ie("Checkbox", mj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, label: d, id: u, size: p, radius: h, wrapperProps: v, checked: g, labelPosition: y, description: w, error: x, disabled: C, variant: j, indeterminate: k, icon: N, rootRef: L, iconColor: O, onChange: T, autoContrast: $, mod: R, attributes: B, readOnly: z, onClick: _, withErrorStyles: D, ref: V, ...M } = t, E = m.useRef(null), I = m.use(Wd), P = p || I?.size, F = _e({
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
    varsResolver: Dm
  }), { styleProps: H, rest: A } = Th(M), U = an(u), J = [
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
  }, [k]), /* @__PURE__ */ l.jsx(Gd, {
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
    children: /* @__PURE__ */ l.jsxs(ae, {
      ...F("inner"),
      mod: { labelPosition: y },
      children: [/* @__PURE__ */ l.jsx(ae, {
        component: "input",
        id: U,
        ref: rt(E, V),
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
      }), /* @__PURE__ */ l.jsx(N, {
        indeterminate: k,
        ...F("icon")
      })]
    })
  });
});
jn.classes = {
  ...$m,
  ...hj
};
jn.varsResolver = Dm;
jn.displayName = "@mantine/core/Checkbox";
jn.Group = Kd;
jn.Indicator = rl;
jn.Card = ol;
function Os(e) {
  return "group" in e;
}
function Om({ options: e, search: t, limit: n }) {
  const o = t.trim().toLowerCase(), r = [];
  for (let s = 0; s < e.length; s += 1) {
    const a = e[s];
    if (r.length === n) return r;
    Os(a) && r.push({
      group: a.group,
      items: Om({
        options: a.items,
        search: t,
        limit: n - r.length
      })
    }), Os(a) || a.label.toLowerCase().includes(o) && r.push(a);
  }
  return r;
}
function gj(e) {
  if (e.length === 0) return !0;
  for (const t of e)
    if (!("group" in t) || t.items.length > 0) return !1;
  return !0;
}
function zm(e, t = /* @__PURE__ */ new Set()) {
  if (Array.isArray(e))
    for (const n of e) if (Os(n)) zm(n.items, t);
    else {
      if (typeof n.value > "u") throw new Error("[@mantine/core] Each option must have value property");
      if (t.has(n.value)) throw new Error(`[@mantine/core] Duplicate options are not supported. Option with value "${n.value}" was provided more than once`);
      t.add(n.value);
    }
}
function vj(e, t) {
  return Array.isArray(e) ? e.includes(t) : e === t;
}
function Fm({ data: e, withCheckIcon: t, withAlignedLabels: n, value: o, checkIconPosition: r, unstyled: s, renderOption: a }) {
  if (!Os(e)) {
    const c = vj(o, e.value), d = t && (c ? /* @__PURE__ */ l.jsx(Yp, { className: Ct.optionsDropdownCheckIcon }) : n ? /* @__PURE__ */ l.jsx("div", { className: Ct.optionsDropdownCheckPlaceholder }) : null), u = /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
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
  const i = e.items.map((c) => /* @__PURE__ */ l.jsx(Fm, {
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
function yj({ data: e, hidden: t, hiddenWhenEmpty: n, filter: o, search: r, limit: s, maxDropdownHeight: a, floatingHeight: i, withScrollArea: c = !0, filterOptions: d = !0, withCheckIcon: u = !1, withAlignedLabels: p = !1, value: h, checkIconPosition: v, nothingFoundMessage: g, unstyled: y, labelId: w, renderOption: x, scrollAreaProps: C, "aria-label": j }) {
  const k = Xt();
  zm(e);
  const N = typeof r == "string" ? (o || Om)({
    options: e,
    search: d ? r : "",
    limit: s ?? 1 / 0
  }) : e, L = gj(N), O = N.map((T, $) => /* @__PURE__ */ l.jsx(Fm, {
    data: T,
    withCheckIcon: u,
    withAlignedLabels: p,
    value: h,
    checkIconPosition: v,
    unstyled: y,
    renderOption: x
  }, Os(T) ? `group-${typeof T.group == "string" ? T.group : $}` : `${T.value}`));
  return /* @__PURE__ */ l.jsx(Ie.Dropdown, {
    hidden: t || n && L,
    "data-composed": !0,
    children: /* @__PURE__ */ l.jsxs(Ie.Options, {
      labelledBy: w,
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
function bj(e) {
  const t = e.currentTarget;
  return kn(t).activeElement !== t;
}
var _m = {
  root: "m_de3d2490",
  colorOverlay: "m_862f3d1b",
  shadowOverlay: "m_98ae7f22",
  alphaOverlay: "m_95709ac0",
  childrenOverlay: "m_93e74e3"
};
const gf = { withShadow: !0 }, Bm = We((e, { radius: t, size: n }) => ({ root: {
  "--cs-radius": t === void 0 ? void 0 : Lt(t),
  "--cs-size": Je(n)
} })), lr = Nh((e) => {
  const t = ie("ColorSwatch", gf, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, radius: d, withShadow: u, children: p, attributes: h, ...v } = ie("ColorSwatch", gf, t), g = _e({
    name: "ColorSwatch",
    props: t,
    classes: _m,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: h,
    vars: i,
    varsResolver: Bm
  });
  return /* @__PURE__ */ l.jsxs(ae, {
    ...g("root", { focusable: !0 }),
    ...v,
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
lr.classes = _m;
lr.varsResolver = Bm;
lr.displayName = "@mantine/core/ColorSwatch";
function en(e, t = 0, n = 10 ** t) {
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
const wj = {
  grad: 360 / 400,
  turn: 360,
  rad: 360 / (Math.PI * 2)
};
function jj(e, t = "deg") {
  return Number(e) * (wj[t] || 1);
}
const Sj = /hsla?\(?\s*(-?\d*\.?\d+)(deg|rad|grad|turn)?[,\s]+(-?\d*\.?\d+)%?[,\s]+(-?\d*\.?\d+)%?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function vf(e) {
  const t = Sj.exec(e);
  return t ? xj({
    h: jj(t[1], t[2]),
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
function kc({ r: e, g: t, b: n, a: o }) {
  const r = Math.max(e, t, n), s = r - Math.min(e, t, n), a = s ? r === e ? (t - n) / s : r === t ? 2 + (n - e) / s : 4 + (e - t) / s : 0;
  return {
    h: en(60 * (a < 0 ? a + 6 : a), 3),
    s: en(r ? s / r * 100 : 0, 3),
    v: en(r / 255 * 100, 3),
    a: o
  };
}
function Cc(e) {
  const t = e[0] === "#" ? e.slice(1) : e;
  return t.length === 3 ? kc({
    r: parseInt(t[0] + t[0], 16),
    g: parseInt(t[1] + t[1], 16),
    b: parseInt(t[2] + t[2], 16),
    a: 1
  }) : kc({
    r: parseInt(t.slice(0, 2), 16),
    g: parseInt(t.slice(2, 4), 16),
    b: parseInt(t.slice(4, 6), 16),
    a: 1
  });
}
function kj(e) {
  const t = e[0] === "#" ? e.slice(1) : e, n = (s) => en(parseInt(s, 16) / 255, 3);
  if (t.length === 4) {
    const s = t.slice(0, 3), a = n(t[3] + t[3]);
    return {
      ...Cc(s),
      a
    };
  }
  const o = t.slice(0, 6), r = n(t.slice(6, 8));
  return {
    ...Cc(o),
    a: r
  };
}
const Cj = /rgba?\(?\s*(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function yf(e) {
  const t = Cj.exec(e);
  return t ? kc({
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
const Vm = {
  hex: /^#?([0-9A-F]{3}){1,2}$/i,
  hexa: /^#?([0-9A-F]{4}){1,2}$/i,
  rgb: /^rgb\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  rgba: /^rgba\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  hsl: /hsl\(\s*(\d+)\s*,\s*(\d+(?:\.\d+)?%)\s*,\s*(\d+(?:\.\d+)?%)\)/i,
  hsla: /^hsla\((\d+),\s*([\d.]+)%,\s*([\d.]+)%,\s*(\d*(?:\.\d+)?)\)$/i
}, Ej = {
  hex: Cc,
  hexa: kj,
  rgb: yf,
  rgba: yf,
  hsl: vf,
  hsla: vf
};
function Cs(e) {
  for (const [, t] of Object.entries(Vm)) if (t.test(e)) return !0;
  return !1;
}
function Do(e) {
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
  for (const [n, o] of Object.entries(Vm)) if (o.test(t)) return Ej[n](t);
  return {
    h: 0,
    s: 0,
    v: 0,
    a: 1
  };
}
const sl = m.createContext(null);
function Yd({ position: e, ...t }) {
  return /* @__PURE__ */ l.jsx(ae, {
    __vars: {
      "--thumb-y-offset": `${e.y * 100}%`,
      "--thumb-x-offset": `${e.x * 100}%`
    },
    ...t
  });
}
Yd.displayName = "@mantine/core/ColorPickerThumb";
var al = {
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
  const t = ie("ColorSlider", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, onChange: c, onChangeEnd: d, maxValue: u, round: p, size: h = "md", focusable: v = !0, value: g, overlays: y, thumbColor: w = "transparent", onScrubStart: x, onScrubEnd: C, __staticSelector: j = "ColorPicker", attributes: k, ref: N, ...L } = t, O = _e({
    name: j,
    classes: al,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    rootSelector: "slider"
  }), T = m.use(sl)?.getStyles || O, $ = ir(), [R, B] = m.useState({
    y: 0,
    x: g / u
  }), z = m.useRef(R), _ = (I) => p ? Math.round(I * u) : I * u, { ref: D } = Ah(({ x: I, y: P }) => {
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
  Dr(() => {
    B({
      y: 0,
      x: g / u
    });
  }, [g]);
  const V = (I, P) => {
    I.preventDefault();
    const F = Ih(P);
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
  return /* @__PURE__ */ l.jsxs(ae, {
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
    children: [E, /* @__PURE__ */ l.jsx(Yd, {
      position: R,
      ...T("thumb", { style: {
        top: Je(1),
        background: w
      } })
    })]
  });
});
as.displayName = "@mantine/core/ColorSlider";
as.classes = al;
const Nj = { __staticSelector: "AlphaSlider" }, Xd = be((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = ie("AlphaSlider", Nj, e);
  return /* @__PURE__ */ l.jsx(as, {
    ...s,
    value: t,
    onChange: (a) => n?.(en(a, 2)),
    onChangeEnd: (a) => o?.(en(a, 2)),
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
Xd.displayName = "@mantine/core/AlphaSlider";
Xd.classes = as.classes;
function Hm({ h: e, s: t, v: n, a: o }) {
  const r = e / 360 * 6, s = t / 100, a = n / 100, i = Math.floor(r), c = a * (1 - s), d = a * (1 - (r - i) * s), u = a * (1 - (1 - r + i) * s), p = i % 6;
  return {
    r: en([
      a,
      d,
      c,
      c,
      u,
      a
    ][p] * 255),
    g: en([
      u,
      a,
      a,
      d,
      c,
      c
    ][p] * 255),
    b: en([
      c,
      c,
      u,
      a,
      a,
      d
    ][p] * 255),
    a: en(o, 2)
  };
}
function bf(e, t) {
  const { r: n, g: o, b: r, a: s } = Hm(e);
  return t ? `rgba(${n}, ${o}, ${r}, ${en(s, 2)})` : `rgb(${n}, ${o}, ${r})`;
}
function xf({ h: e, s: t, v: n, a: o }, r) {
  const s = (200 - t) * n / 100, a = {
    h: Math.round(e),
    s: Math.round(s > 0 && s < 200 ? t * n / 100 / (s <= 100 ? s : 200 - s) * 100 : 0),
    l: Math.round(s / 2)
  };
  return r ? `hsla(${a.h}, ${a.s}%, ${a.l}%, ${en(o, 2)})` : `hsl(${a.h}, ${a.s}%, ${a.l}%)`;
}
function Ja(e) {
  const t = e.toString(16);
  return t.length < 2 ? `0${t}` : t;
}
function Um(e) {
  const { r: t, g: n, b: o } = Hm(e);
  return `#${Ja(t)}${Ja(n)}${Ja(o)}`;
}
function Pj(e) {
  const t = Math.round(e.a * 255);
  return `${Um(e)}${Ja(t)}`;
}
const Kl = {
  hex: Um,
  hexa: (e) => Pj(e),
  rgb: (e) => bf(e, !1),
  rgba: (e) => bf(e, !0),
  hsl: (e) => xf(e, !1),
  hsla: (e) => xf(e, !0)
};
function fn(e, t) {
  return t ? e in Kl ? Kl[e](t) : Kl.hex(t) : "#000000";
}
const Tj = { __staticSelector: "HueSlider" }, Jd = be((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = ie("HueSlider", Tj, e);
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
Jd.displayName = "@mantine/core/HueSlider";
Jd.classes = as.classes;
function qm({ className: e, onChange: t, onChangeEnd: n, value: o, saturationLabel: r, focusable: s = !0, size: a, color: i, onScrubStart: c, onScrubEnd: d, ...u }) {
  const { getStyles: p } = m.use(sl), [h, v] = m.useState({
    x: o.s / 100,
    y: 1 - o.v / 100
  }), g = m.useRef(h), { ref: y } = Ah(({ x: C, y: j }) => {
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
    const k = Ih(j);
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
    ref: y,
    ...u,
    role: "slider",
    "aria-label": r,
    "aria-valuenow": h.x,
    "aria-valuetext": fn("rgba", o),
    tabIndex: s ? 0 : -1,
    onKeyDown: x,
    children: [
      /* @__PURE__ */ l.jsx("div", { ...p("saturationOverlay", { style: { backgroundColor: `hsl(${o.h}, 100%, 50%)` } }) }),
      /* @__PURE__ */ l.jsx("div", { ...p("saturationOverlay", { style: { backgroundImage: "linear-gradient(90deg, #fff, transparent)" } }) }),
      /* @__PURE__ */ l.jsx("div", { ...p("saturationOverlay", { style: { backgroundImage: "linear-gradient(0deg, #000, transparent)" } }) }),
      /* @__PURE__ */ l.jsx(Yd, {
        position: h,
        ...p("thumb", { style: { backgroundColor: i } })
      })
    ]
  });
}
qm.displayName = "@mantine/core/Saturation";
function Wm({ className: e, datatype: t, setValue: n, onChangeEnd: o, size: r, focusable: s, data: a, swatchesPerRow: i, value: c, ...d }) {
  const u = m.use(sl), p = a.map((h, v) => /* @__PURE__ */ m.createElement(lr, {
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
  }, c === h && /* @__PURE__ */ l.jsx(Yp, {
    size: "35%",
    color: ww(h) < 0.5 ? "white" : "black"
  })));
  return /* @__PURE__ */ l.jsx(ae, {
    ...u.getStyles("swatches"),
    ...d,
    children: p
  });
}
Wm.displayName = "@mantine/core/Swatches";
const Rj = {
  swatchesPerRow: 7,
  withPicker: !0,
  focusable: !0,
  size: "md",
  __staticSelector: "ColorPicker"
}, Km = We((e, { size: t, swatchesPerRow: n }) => ({ wrapper: {
  "--cp-preview-size": Ze(t, "cp-preview-size"),
  "--cp-width": Ze(t, "cp-width"),
  "--cp-body-spacing": Ht(t),
  "--cp-swatch-size": `${100 / n}%`,
  "--cp-thumb-size": Ze(t, "cp-thumb-size"),
  "--cp-saturation-height": Ze(t, "cp-saturation-height")
} })), il = be((e) => {
  const t = ie("ColorPicker", Rj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, format: c = "hex", value: d, defaultValue: u, onChange: p, onChangeEnd: h, withPicker: v, size: g, saturationLabel: y, hueLabel: w, alphaLabel: x, focusable: C, swatches: j, swatchesPerRow: k, fullWidth: N, onColorSwatchClick: L, __staticSelector: O, mod: T, attributes: $, name: R, hiddenInputProps: B, ...z } = t, _ = _e({
    name: O,
    props: t,
    classes: al,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: $,
    rootSelector: "wrapper",
    vars: i,
    varsResolver: Km
  }), D = m.useRef(c || "hex"), V = m.useRef(""), M = m.useRef(-1), E = m.useRef(!1), I = c === "hexa" || c === "rgba" || c === "hsla", [P, F, H] = xt({
    value: d,
    defaultValue: u,
    finalValue: "#FFFFFF",
    onChange: p
  }), [A, U] = m.useState(Do(P)), J = () => {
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
      return V.current = fn(D.current, Ee), Ee;
    }), F(V.current);
  };
  return Dr(() => {
    typeof d == "string" && Cs(d) && !E.current && U(Do(d));
  }, [d]), Dr(() => {
    D.current = c || "hex", F(fn(D.current, A));
  }, [c]), /* @__PURE__ */ l.jsx(sl, {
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
        R && /* @__PURE__ */ l.jsx("input", {
          type: "hidden",
          name: R,
          value: P,
          ...B
        }),
        v && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(qm, {
          value: A,
          onChange: se,
          onChangeEnd: ({ s: ue, v: fe }) => h?.(fn(D.current, {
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
            children: [/* @__PURE__ */ l.jsx(Jd, {
              value: A.h,
              onChange: (ue) => se({ h: ue }),
              onChangeEnd: (ue) => h?.(fn(D.current, {
                ...A,
                h: ue
              })),
              size: g,
              focusable: C,
              "aria-label": w,
              onScrubStart: J,
              onScrubEnd: te
            }), I && /* @__PURE__ */ l.jsx(Xd, {
              value: A.a,
              onChange: (ue) => se({ a: ue }),
              onChangeEnd: (ue) => {
                h?.(fn(D.current, {
                  ...A,
                  a: ue
                }));
              },
              size: g,
              color: fn("hex", A),
              focusable: C,
              "aria-label": x,
              onScrubStart: J,
              onScrubEnd: te
            })]
          }), I && /* @__PURE__ */ l.jsx(lr, {
            color: P,
            radius: "sm",
            size: "var(--cp-preview-size)",
            ..._("preview")
          })]
        })] }),
        Array.isArray(j) && /* @__PURE__ */ l.jsx(Wm, {
          data: j,
          swatchesPerRow: k,
          focusable: C,
          setValue: F,
          value: P,
          onChangeEnd: (ue) => {
            const fe = fn(c, Do(ue));
            L?.(fe), h?.(fe), H || U(Do(ue));
          }
        })
      ]
    })
  });
});
il.classes = al;
il.varsResolver = Km;
il.displayName = "@mantine/core/ColorPicker";
function Mj({ style: e, ...t }) {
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
var wf = {
  eyeDropperIcon: "m_b077c2bc",
  eyeDropperButton: "m_66a028b5",
  colorPreview: "m_c5ccdcab",
  dropdown: "m_5ece2cd7"
};
const jf = {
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
}, Gm = We((e, { size: t }) => ({
  eyeDropperIcon: { "--ci-eye-dropper-icon-size": Ze(t, "ci-eye-dropper-icon-size") },
  eyeDropperButton: { "--ci-button-size": Ze(t, "ci-button-size") },
  colorPreview: { "--ci-preview-size": Ze(t, "ci-preview-size") }
})), ca = be((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "ColorInput"
  ], jf, e), { classNames: n, styles: o, unstyled: r, disallowInput: s, fixOnBlur: a, popoverProps: i, withPreview: c, withEyeDropper: d, eyeDropperIcon: u, closeOnColorSwatchClick: p, eyeDropperButtonProps: h, value: v, defaultValue: g, onChange: y, onChangeEnd: w, onClick: x, onFocus: C, onBlur: j, inputProps: k, format: N = "hex", wrapperProps: L, readOnly: O, withPicker: T, swatches: $, disabled: R, leftSection: B, rightSection: z, swatchesPerRow: _, fullWidth: D, ...V } = Sw("ColorInput", jf, e), M = _e({
    name: "ColorInput",
    props: t,
    classes: wf,
    classNames: n,
    styles: o,
    unstyled: r,
    rootSelector: "wrapper",
    vars: t.vars,
    varsResolver: Gm
  }), { resolvedClassNames: E, resolvedStyles: I } = Ji({
    classNames: n,
    styles: o,
    props: t
  }), [P, F] = m.useState(!1), [H, A] = m.useState(""), [U, J] = xt({
    value: v,
    defaultValue: g,
    finalValue: "",
    onChange: y
  }), { supported: te, open: se } = Ow(), ue = /* @__PURE__ */ l.jsx(yn, {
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
        const le = fn(N, Do(G.sRGBHex));
        J(le), w?.(le);
      }
    }).catch(() => {
    }),
    children: u || /* @__PURE__ */ l.jsx(Mj, { ...M("eyeDropperIcon") })
  }), fe = (G) => {
    C?.(G), F(!0);
  }, Ee = (G) => {
    a && J(H), j?.(G), F(!1);
  }, ne = (G) => {
    x?.(G), F(!0);
  };
  return m.useEffect(() => {
    (Cs(U) || U.trim() === "") && A(U);
  }, [U]), Dr(() => {
    Cs(U) && J(fn(N, Do(U)));
  }, [N]), /* @__PURE__ */ l.jsx(nn.Wrapper, {
    ...L,
    classNames: E,
    styles: I,
    __staticSelector: "ColorInput",
    children: /* @__PURE__ */ l.jsxs(qt, {
      __staticSelector: "ColorInput",
      position: "bottom-start",
      offset: 5,
      opened: P,
      width: D ? "target" : void 0,
      ...i,
      classNames: E,
      styles: I,
      unstyled: r,
      withRoles: !1,
      disabled: O || T === !1 && (!Array.isArray($) || $.length === 0),
      children: [/* @__PURE__ */ l.jsx(qt.Target, { children: /* @__PURE__ */ l.jsx(nn, {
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
          J(le), Cs(le) && w?.(fn(N, Do(le)));
        },
        leftSection: B || (c ? /* @__PURE__ */ l.jsx(lr, {
          color: Cs(U) ? U : "#fff",
          size: "var(--ci-preview-size)",
          ...M("colorPreview")
        }) : null),
        readOnly: s || O,
        pointer: s,
        unstyled: r,
        rightSection: z || (d && !R && !O && te ? ue : null)
      }) }), /* @__PURE__ */ l.jsx(qt.Dropdown, {
        onMouseDown: (G) => G.preventDefault(),
        className: wf.dropdown,
        children: /* @__PURE__ */ l.jsx(il, {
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
ca.classes = Yt.classes;
ca.varsResolver = Gm;
ca.displayName = "@mantine/core/ColorInput";
var Ym = {
  root: "m_3eebeb36",
  label: "m_9e365f20"
};
const Ij = { orientation: "horizontal" }, Xm = We((e, { color: t, variant: n, size: o }) => ({ root: {
  "--divider-color": t ? mt(t, e) : void 0,
  "--divider-border-style": n,
  "--divider-size": Ze(o, "divider-size")
} })), ll = be((e) => {
  const t = ie("Divider", Ij, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, orientation: d, label: u, labelPosition: p, mod: h, attributes: v, ...g } = t, y = _e({
    name: "Divider",
    classes: Ym,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: v,
    vars: i,
    varsResolver: Xm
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
      mod: { position: p },
      ...y("label"),
      children: u
    })
  });
});
ll.classes = Ym;
ll.varsResolver = Xm;
ll.displayName = "@mantine/core/Divider";
const Jm = No((e) => {
  const { onChange: t, children: n, multiple: o, accept: r, name: s, form: a, resetRef: i, disabled: c, capture: d, inputProps: u, ref: p, ...h } = ie("FileButton", null, e), v = m.useRef(null), g = () => {
    !c && v.current?.click();
  }, y = (x) => {
    if (x.currentTarget.files === null) return t(o ? [] : null);
    t(o ? Array.from(x.currentTarget.files) : x.currentTarget.files[0] || null);
  };
  return Xp(i, () => {
    v.current && (v.current.value = "");
  }), /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx("input", {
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
Jm.displayName = "@mantine/core/FileButton";
const Aj = ({ value: e }) => /* @__PURE__ */ l.jsx("div", {
  style: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },
  children: Array.isArray(e) ? e.map((t) => t.name).join(", ") : e?.name
}), Lj = {
  valueComponent: Aj,
  size: "sm"
}, cl = No((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "FileInput"
  ], Lj, e), { unstyled: n, vars: o, onChange: r, value: s, defaultValue: a, multiple: i, accept: c, name: d, form: u, valueComponent: p, clearable: h, clearSectionMode: v, clearButtonProps: g, readOnly: y, capture: w, fileInputProps: x, rightSection: C, size: j, placeholder: k, component: N, resetRef: L, classNames: O, styles: T, attributes: $, ...R } = t, B = m.useRef(null), { resolvedClassNames: z, resolvedStyles: _ } = Ji({
    classNames: O,
    styles: T,
    props: t
  }), [D, V] = xt({
    value: s,
    defaultValue: a,
    onChange: r,
    finalValue: i ? [] : null
  }), M = Array.isArray(D) ? D.length !== 0 : D !== null, E = /* @__PURE__ */ l.jsx(Yi, {
    ...g,
    variant: "subtle",
    onClick: () => V(i ? [] : null),
    size: j,
    unstyled: n
  }), I = h && M && !y;
  return m.useEffect(() => {
    (Array.isArray(D) && D.length === 0 || D === null) && B.current?.();
  }, [D]), /* @__PURE__ */ l.jsx(Jm, {
    onChange: V,
    multiple: i,
    accept: c,
    name: d,
    form: u,
    resetRef: rt(B, L),
    disabled: y,
    capture: w,
    inputProps: x,
    children: (P) => /* @__PURE__ */ l.jsx(Yt, {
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
      children: M ? /* @__PURE__ */ l.jsx(p, { value: D }) : /* @__PURE__ */ l.jsx(nn.Placeholder, {
        __staticSelector: "FileInput",
        classNames: z,
        styles: _,
        attributes: $,
        children: k
      })
    })
  });
});
cl.classes = Yt.classes;
cl.displayName = "@mantine/core/FileInput";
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
], Sf = {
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
function kf(e) {
  Object.keys(Sf).forEach((t) => {
    e.style.setProperty(t, Sf[t], "important");
  });
}
function Dj(e) {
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
function Oj(e, t, n = 1, o = 1 / 0) {
  lt || (lt = document.createElement("textarea"), lt.setAttribute("tabindex", "-1"), lt.setAttribute("aria-hidden", "true"), lt.setAttribute("aria-label", "autosize measurement"), kf(lt)), lt.parentNode === null && document.body.appendChild(lt);
  const { paddingSize: r, borderSize: s, sizingStyle: a } = e, { boxSizing: i } = a;
  Object.keys(a).forEach((h) => {
    lt.style[h] = a[h];
  }), kf(lt), lt.value = t;
  let c = i === "border-box" ? lt.scrollHeight + s : lt.scrollHeight - r;
  lt.value = t, c = i === "border-box" ? lt.scrollHeight + s : lt.scrollHeight - r, lt.value = "x";
  const d = lt.scrollHeight - r;
  let u = d * n;
  i === "border-box" && (u = u + r + s), c = Math.max(u, c);
  let p = d * o;
  return i === "border-box" && (p = p + r + s), c = Math.min(p, c), [c, d];
}
function zj({ maxRows: e, minRows: t, onChange: n, ref: o, ...r }) {
  const s = r.value !== void 0, a = m.useRef(null), i = rt(a, o), c = m.useRef(0), d = m.useRef(0), u = () => {
    const v = a.current;
    if (!v) return;
    const g = Dj(v);
    if (!g) return;
    const [y] = Oj(g, v.value || v.placeholder || "x", t, e);
    c.current !== y && (c.current = y, v.style.setProperty("height", `${y}px`, "important"));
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
  }, [s]), /* @__PURE__ */ l.jsx("textarea", {
    rows: t,
    ...r,
    onChange: h,
    ref: i
  });
}
const Yo = be((e) => {
  const { autosize: t, maxRows: n, minRows: o, __staticSelector: r, resize: s, bottomSection: a, bottomSectionProps: i, ...c } = ie([
    "Input",
    "InputWrapper",
    "Textarea"
  ], null, e), d = t && Lh() !== "test", u = d ? {
    maxRows: n,
    minRows: o
  } : {};
  return /* @__PURE__ */ l.jsx(Yt, {
    component: d ? zj : "textarea",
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
Yo.classes = Yt.classes;
Yo.displayName = "@mantine/core/Textarea";
const [Fj, is] = eo("Modal component was not found in tree");
var no = {
  root: "m_9df02822",
  content: "m_54c44539",
  inner: "m_1f958f16",
  header: "m_d0e2b9cd"
};
const dl = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalBody", null, e), i = is();
  return /* @__PURE__ */ l.jsx(sm, {
    ...i.getStyles("body", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
dl.classes = no;
dl.displayName = "@mantine/core/ModalBody";
const ul = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalCloseButton", null, e), i = is();
  return /* @__PURE__ */ l.jsx(am, {
    ...i.getStyles("close", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
ul.classes = no;
ul.displayName = "@mantine/core/ModalCloseButton";
const fl = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, __hidden: i, ...c } = ie("ModalContent", null, e), d = is(), u = d.scrollAreaComponent || K0;
  return /* @__PURE__ */ l.jsx(im, {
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
fl.classes = no;
fl.displayName = "@mantine/core/ModalContent";
const pl = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalHeader", null, e), i = is();
  return /* @__PURE__ */ l.jsx(lm, {
    ...i.getStyles("header", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
pl.classes = no;
pl.displayName = "@mantine/core/ModalHeader";
const hl = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalOverlay", null, e), i = is();
  return /* @__PURE__ */ l.jsx(cm, {
    ...i.getStyles("overlay", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
hl.classes = no;
hl.displayName = "@mantine/core/ModalOverlay";
const _j = {
  __staticSelector: "Modal",
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: or("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  yOffset: "5dvh"
}, Zm = We((e, { radius: t, size: n, yOffset: o, xOffset: r }) => ({ root: {
  "--modal-radius": t === void 0 ? void 0 : Lt(t),
  "--modal-size": Ze(n, "modal-size"),
  "--modal-y-offset": Je(o),
  "--modal-x-offset": Je(r)
} })), da = be((e) => {
  const t = ie("ModalRoot", _j, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, yOffset: c, scrollAreaComponent: d, radius: u, fullScreen: p, centered: h, xOffset: v, __staticSelector: g, attributes: y, ...w } = t, x = _e({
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
    varsResolver: Zm
  });
  return /* @__PURE__ */ l.jsx(Fj, {
    value: {
      yOffset: c,
      scrollAreaComponent: d,
      getStyles: x,
      fullScreen: p
    },
    children: /* @__PURE__ */ l.jsx(rm, {
      ...x("root"),
      "data-full-screen": p || void 0,
      "data-centered": h || void 0,
      "data-offset-scrollbars": d === In.Autosize || void 0,
      unstyled: a,
      ...w
    })
  });
});
da.classes = no;
da.varsResolver = Zm;
da.displayName = "@mantine/core/ModalRoot";
const Qm = m.createContext(null);
function eg({ children: e }) {
  const [t, n] = m.useState([]), [o, r] = m.useState(or("modal")), [s] = m.useState(() => /* @__PURE__ */ new WeakSet());
  return /* @__PURE__ */ l.jsx(Qm, {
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
eg.displayName = "@mantine/core/ModalStack";
const ml = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalTitle", null, e), i = is();
  return /* @__PURE__ */ l.jsx(dm, {
    ...i.getStyles("title", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
ml.classes = no;
ml.displayName = "@mantine/core/ModalTitle";
const Bj = {
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: or("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  withOverlay: !0,
  withCloseButton: !0
}, ft = be((e) => {
  const { title: t, withOverlay: n, overlayProps: o, withCloseButton: r, closeButtonProps: s, children: a, radius: i, opened: c, stackId: d, zIndex: u, ...p } = ie("Modal", Bj, e), h = m.use(Qm), v = !!t || r, g = h && d ? {
    closeOnEscape: h.currentId === d,
    trapFocus: h.currentId === d,
    zIndex: h.getZIndex(d),
    __handledEscapeEvents: h.handledEscapeEvents
  } : {}, y = n === !1 ? !1 : d && h ? h.currentId === d : c;
  return m.useEffect(() => {
    h && d && (c ? h.addModal(d, u || or("modal")) : h.removeModal(d));
  }, [
    c,
    d,
    u
  ]), /* @__PURE__ */ l.jsxs(da, {
    radius: i,
    opened: c,
    zIndex: h && d ? h.getZIndex(d) : u,
    ...p,
    ...g,
    children: [n && /* @__PURE__ */ l.jsx(hl, {
      visible: y,
      transitionProps: h && d ? { duration: 0 } : void 0,
      ...o
    }), /* @__PURE__ */ l.jsxs(fl, {
      radius: i,
      __hidden: h && d && c ? d !== h.currentId : !1,
      children: [v && /* @__PURE__ */ l.jsxs(pl, { children: [t && /* @__PURE__ */ l.jsx(ml, { children: t }), r && /* @__PURE__ */ l.jsx(ul, { ...s })] }), /* @__PURE__ */ l.jsx(dl, { children: a })]
    })]
  });
});
ft.classes = no;
ft.displayName = "@mantine/core/Modal";
ft.Root = da;
ft.Overlay = hl;
ft.Content = fl;
ft.Body = dl;
ft.Header = pl;
ft.Title = ml;
ft.CloseButton = ul;
ft.Stack = eg;
function Vj(e, t) {
  const n = t.trim().toLowerCase();
  if (n === "") return;
  const o = Object.values(e).filter((r) => !r.disabled && r.label.trim().toLowerCase() === n);
  return o.length === 1 ? o[0] : void 0;
}
function Hj(e) {
  return "group" in e;
}
function Zd({ data: e }) {
  if (Hj(e)) {
    const r = e.items.map((s) => /* @__PURE__ */ l.jsx(Zd, { data: s }, s.value));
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
Zd.displayName = "@mantine/core/NativeSelectOption";
const Uj = {
  size: "sm",
  rightSectionPointerEvents: "none"
}, So = be((e) => {
  const { data: t, children: n, size: o, error: r, rightSection: s, unstyled: a, ...i } = ie([
    "Input",
    "InputWrapper",
    "NativeSelect"
  ], Uj, e), c = bm(t).map((d, u) => /* @__PURE__ */ l.jsx(Zd, { data: d }, u));
  return /* @__PURE__ */ l.jsx(Yt, {
    component: "select",
    ...i,
    __staticSelector: "NativeSelect",
    size: o,
    pointer: !0,
    error: r,
    unstyled: a,
    rightSection: s || /* @__PURE__ */ l.jsx(la, {
      size: o,
      error: r,
      unstyled: a
    }),
    children: n || c
  });
});
So.classes = Yt.classes;
So.displayName = "@mantine/core/NativeSelect";
function tg(e, t) {
  var n = {};
  for (var o in e)
    Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
var zr;
(function(e) {
  e.event = "event", e.props = "prop";
})(zr || (zr = {}));
function io() {
}
function qj(e) {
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
function Wj(e) {
  return typeof e == "number" && isNaN(e);
}
function ng(e) {
  return uo(e) || Wj(e) || typeof e == "number" && !isFinite(e);
}
function og(e) {
  return e.replace(/[-[\]/{}()*+?.\\^$|]/g, "\\$&");
}
function Kj(e) {
  switch (e) {
    case "lakh":
      return /(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g;
    case "wan":
      return /(\d)(?=(\d{4})+(?!\d))/g;
    default:
      return /(\d)(?=(\d{3})+(?!\d))/g;
  }
}
function Gj(e, t, n) {
  var o = Kj(n), r = e.search(/[1-9]/);
  return r = r === -1 ? e.length : r, e.substring(0, r) + e.substring(r, e.length).replace(o, "$1" + t);
}
function Cf(e) {
  var t = m.useRef(e);
  t.current = e;
  var n = m.useRef(function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t.current.apply(t, o);
  });
  return n.current;
}
function Qd(e, t) {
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
function Yj(e) {
  if (!e)
    return e;
  var t = e[0] === "-";
  t && (e = e.substring(1, e.length));
  var n = e.split("."), o = n[0].replace(/^0+/, "") || "0", r = n[1] || "";
  return (t ? "-" : "") + o + (r ? "." + r : "");
}
function rg(e, t, n) {
  for (var o = "", r = n ? "0" : "", s = 0; s <= t - 1; s++)
    o += e[s] || r;
  return o;
}
function Ef(e, t) {
  return Array(t + 1).join(e);
}
function sg(e) {
  var t = e + "", n = t[0] === "-" ? "-" : "";
  n && (t = t.substring(1));
  var o = t.split(/[eE]/g), r = o[0], s = o[1];
  if (s = Number(s), !s)
    return n + r;
  r = r.replace(".", "");
  var a = 1 + s, i = r.length;
  return a < 0 ? r = "0." + Ef("0", Math.abs(a)) + r : a >= i ? r = r + Ef("0", a - i) : r = (r.substring(0, a) || "0") + "." + r.substring(a), n + r;
}
function Nf(e, t, n) {
  if (["", "-"].indexOf(e) !== -1)
    return e;
  var o = (e.indexOf(".") !== -1 || n) && t, r = Qd(e), s = r.beforeDecimal, a = r.afterDecimal, i = r.hasNegation, c = parseFloat("0." + (a || "0")), d = a.length <= t ? "0." + a : c.toFixed(t), u = d.split("."), p = s;
  s && Number(u[0]) && (p = s.split("").reverse().reduce(function(y, w, x) {
    return y.length > x ? (Number(y[0]) + Number(w)).toString() + y.substring(1, y.length) : w + y;
  }, u[0]));
  var h = rg(u[1] || "", t, n), v = i ? "-" : "", g = o ? "." : "";
  return "" + v + p + g + h;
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
var ag = qj(function(e, t) {
  for (var n = 0, o = 0, r = e.length, s = t.length; e[n] === t[n] && n < r; )
    n++;
  for (; e[r - 1 - o] === t[s - 1 - o] && s - o > n && r - o > n; )
    o++;
  return {
    from: { start: n, end: r - o },
    to: { start: n, end: s - o }
  };
}), Xj = function(e, t) {
  var n = Math.min(e.selectionStart, t);
  return {
    from: { start: n, end: e.selectionEnd },
    to: { start: n, end: t }
  };
};
function Jj(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function Gl(e) {
  return Math.max(e.selectionStart, e.selectionEnd);
}
function Zj() {
  return typeof navigator < "u" && !(navigator.platform && /iPhone|iPod/.test(navigator.platform));
}
function Qj(e) {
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
function eS(e) {
  var t = e.currentValue, n = e.formattedValue, o = e.currentValueIndex, r = e.formattedValueIndex;
  return t[o] === n[r];
}
function tS(e, t, n, o, r, s, a) {
  a === void 0 && (a = eS);
  var i = r.findIndex(function(k) {
    return k;
  }), c = e.slice(0, i);
  !t && !n.startsWith(c) && (t = c, n = c + n, o = o + c.length);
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
function Pf(e, t, n, o) {
  var r = e.length;
  if (t = Jj(t, 0, r), o === "left") {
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
function nS(e) {
  for (var t = Array.from({ length: e.length + 1 }).map(function() {
    return !0;
  }), n = 0, o = t.length; n < o; n++)
    t[n] = !!(zs(e[n]) || zs(e[n - 1]));
  return t;
}
function ig(e, t, n, o, r, s) {
  s === void 0 && (s = io);
  var a = Cf(function(g, y) {
    var w, x;
    return ng(g) ? (x = "", w = "") : typeof g == "number" || y ? (x = typeof g == "number" ? sg(g) : g, w = o(x)) : (x = r(g, void 0), w = o(x)), { formattedValue: w, numAsString: x };
  }), i = m.useState(function() {
    return a(uo(e) ? t : e, n);
  }), c = i[0], d = i[1], u = Cf(function(g, y) {
    g.formattedValue !== c.formattedValue && d({
      formattedValue: g.formattedValue,
      numAsString: g.value
    }), s(g, y);
  }), p = e, h = n;
  uo(e) && (p = c.numAsString, h = !0);
  var v = a(p, h);
  return m.useMemo(function() {
    d(v);
  }, [v.formattedValue]), m.useEffect(function() {
    if (!uo(t) && uo(e) && c.formattedValue !== "") {
      var g = parseFloat(c.numAsString);
      u({
        formattedValue: c.formattedValue,
        value: c.numAsString,
        floatValue: isNaN(g) ? void 0 : g
      }, { event: void 0, source: zr.props });
    }
  }, []), [c, u];
}
function oS(e) {
  return e.replace(/[^0-9]/g, "");
}
function rS(e) {
  return e;
}
function sS(e) {
  var t = e.type;
  t === void 0 && (t = "text");
  var n = e.displayType;
  n === void 0 && (n = "input");
  var o = e.customInput, r = e.renderText, s = e.getInputRef, a = e.format;
  a === void 0 && (a = rS);
  var i = e.removeFormatting;
  i === void 0 && (i = oS);
  var c = e.defaultValue, d = e.valueIsNumericString, u = e.onValueChange, p = e.isAllowed, h = e.onChange;
  h === void 0 && (h = io);
  var v = e.onKeyDown;
  v === void 0 && (v = io);
  var g = e.onMouseUp;
  g === void 0 && (g = io);
  var y = e.onFocus;
  y === void 0 && (y = io);
  var w = e.onBlur;
  w === void 0 && (w = io);
  var x = e.value, C = e.getCaretBoundary;
  C === void 0 && (C = nS);
  var j = e.isValidInputCharacter;
  j === void 0 && (j = zs);
  var k = e.isCharacterSame, N = tg(e, ["type", "displayType", "customInput", "renderText", "getInputRef", "format", "removeFormatting", "defaultValue", "valueIsNumericString", "onValueChange", "isAllowed", "onChange", "onKeyDown", "onMouseUp", "onFocus", "onBlur", "value", "getCaretBoundary", "isValidInputCharacter", "isCharacterSame"]), L = ig(x, c, !!d, a, i, u), O = L[0], T = O.formattedValue, $ = O.numAsString, R = L[1], B = m.useRef(), z = m.useRef({ formattedValue: T, numAsString: $ }), _ = function(q, Y) {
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
    q.selectionStart === 0 && q.selectionEnd === q.value.length || (Lo(q, Y), I.current.setCaretTimeout = setTimeout(function() {
      q.value === oe && q.selectionStart !== Y && Lo(q, Y);
    }, 0));
  }, A = function(q, Y, oe) {
    return Pf(q, Y, C(q), oe);
  }, U = function(q, Y, oe) {
    var Ne = C(Y), Oe = tS(Y, T, q, oe, Ne, j, k);
    return Oe = Pf(Y, Oe, Ne), Oe;
  }, J = function(q) {
    var Y = q.formattedValue;
    Y === void 0 && (Y = "");
    var oe = q.input, Ne = q.source, Oe = q.event, we = q.numAsString, ke;
    if (oe) {
      var st = q.inputValue || oe.value, Be = Gl(oe);
      oe.value = Y, ke = U(st, Y, Be), ke !== void 0 && H(oe, ke, Y);
    }
    Y !== T && _(F(Y, we), { event: Oe, source: Ne });
  };
  m.useEffect(function() {
    var q = z.current, Y = q.formattedValue, oe = q.numAsString;
    (T !== Y || $ !== oe) && _(F(T, $), {
      event: void 0,
      source: zr.props
    });
  }, [T, $]);
  var te = E.current ? Gl(E.current) : void 0, se = typeof window < "u" ? m.useLayoutEffect : m.useEffect;
  se(function() {
    var q = E.current;
    if (T !== z.current.formattedValue && q) {
      var Y = U(z.current.formattedValue, T, te);
      q.value = T, H(q, Y, T);
    }
  }, [T]);
  var ue = function(q, Y, oe) {
    var Ne = Y.target, Oe = B.current ? Xj(B.current, Ne.selectionEnd) : ag(T, q), we = Object.assign(Object.assign({}, Oe), { lastValue: T }), ke = i(q, we), st = P(ke);
    if (ke = i(st, void 0), p && !p(F(st, ke))) {
      var Be = Y.target, Se = Gl(Be), kt = U(q, T, Se);
      return Be.value = T, H(Be, kt, T), !1;
    }
    return J({
      formattedValue: st,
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
    var Y = q.target, oe = Y.value, Ne = ue(oe, q, zr.event);
    Ne && h(q), B.current = void 0;
  }, ne = function(q) {
    var Y = q.target, oe = q.key, Ne = Y.selectionStart, Oe = Y.selectionEnd, we = Y.value;
    we === void 0 && (we = "");
    var ke;
    oe === "ArrowLeft" || oe === "Backspace" ? ke = Math.max(Ne - 1, 0) : oe === "ArrowRight" ? ke = Math.min(Ne + 1, we.length) : oe === "Delete" && (ke = Ne);
    var st = 0;
    oe === "Delete" && Ne === Oe && (st = 1);
    var Be = oe === "ArrowLeft" || oe === "ArrowRight";
    if (ke === void 0 || Ne !== Oe && !Be) {
      v(q), fe(Y, st);
      return;
    }
    var Se = ke;
    if (Be) {
      var kt = oe === "ArrowLeft" ? "left" : "right";
      Se = A(we, ke, kt), Se !== ke && q.preventDefault();
    } else oe === "Delete" && !j(we[ke]) ? Se = A(we, ke, "right") : oe === "Backspace" && !j(we[ke]) && (Se = A(we, ke, "left"));
    Se !== ke && H(Y, Se, we), v(q), fe(Y, st);
  }, G = function(q) {
    var Y = q.target, oe = function() {
      var Ne = Y.selectionStart, Oe = Y.selectionEnd, we = Y.value;
      if (we === void 0 && (we = ""), Ne === Oe) {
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
      var Ne = Y.selectionStart, Oe = Y.selectionEnd, we = Y.value;
      we === void 0 && (we = "");
      var ke = A(we, Ne);
      ke !== Ne && !(Ne === 0 && Oe === we.length) && H(Y, ke, we), y(Object.assign(Object.assign({}, q), { currentTarget: oe }));
    }, 0);
  }, me = function(q) {
    E.current = null, clearTimeout(I.current.focusTimeout), clearTimeout(I.current.setCaretTimeout), w(q);
  }, ye = V && Zj() ? "numeric" : void 0, ee = Object.assign({ inputMode: ye }, N, {
    type: t,
    value: T,
    onChange: Ee,
    onKeyDown: ne,
    onMouseUp: G,
    onFocus: le,
    onBlur: me
  });
  if (n === "text")
    return r ? jr.createElement(jr.Fragment, null, r(T, N) || null) : jr.createElement("span", Object.assign({}, N, { ref: s }), T);
  if (o) {
    var K = o;
    return jr.createElement(K, Object.assign({}, ee, { ref: s }));
  }
  return jr.createElement("input", Object.assign({}, ee, { ref: s }));
}
function Tf(e, t) {
  var n = t.decimalScale, o = t.fixedDecimalScale, r = t.prefix;
  r === void 0 && (r = "");
  var s = t.suffix;
  s === void 0 && (s = "");
  var a = t.allowNegative, i = t.thousandsGroupStyle;
  if (i === void 0 && (i = "thousand"), e === "" || e === "-")
    return e;
  var c = gl(t), d = c.thousandSeparator, u = c.decimalSeparator, p = n !== 0 && e.indexOf(".") !== -1 || n && o, h = Qd(e, a), v = h.beforeDecimal, g = h.afterDecimal, y = h.addNegation;
  return n !== void 0 && (g = rg(g, n, !!o)), d && (v = Gj(v, d, i)), r && (v = r + v), s && (g = g + s), y && (v = "-" + v), e = v + (p && u || "") + g, e;
}
function gl(e) {
  var t = e.decimalSeparator;
  t === void 0 && (t = ".");
  var n = e.thousandSeparator, o = e.allowedDecimalSeparators;
  return n === !0 && (n = ","), o || (o = [t, "."]), {
    decimalSeparator: t,
    thousandSeparator: n,
    allowedDecimalSeparators: o
  };
}
function aS(e, t) {
  e === void 0 && (e = "");
  var n = new RegExp("(-)"), o = new RegExp("(-)(.)*(-)"), r = n.test(e), s = o.test(e);
  return e = e.replace(/-/g, ""), r && !s && t && (e = "-" + e), e;
}
function iS(e, t) {
  return new RegExp("(^-)|[0-9]|" + og(e), "g");
}
function lS(e, t, n) {
  return e === "" ? !0 : !t?.match(/\d/) && !n?.match(/\d/) && typeof e == "string" && !isNaN(Number(e));
}
function cS(e, t, n) {
  var o;
  t === void 0 && (t = Qj(e));
  var r = n.allowNegative, s = n.prefix;
  s === void 0 && (s = "");
  var a = n.suffix;
  a === void 0 && (a = "");
  var i = n.decimalScale, c = t.from, d = t.to, u = d.start, p = d.end, h = gl(n), v = h.allowedDecimalSeparators, g = h.decimalSeparator, y = e[p] === g;
  if (zs(e) && (e === s || e === a) && t.lastValue === "")
    return e;
  if (p - u === 1 && v.indexOf(e[u]) !== -1) {
    var w = i === 0 ? "" : g;
    e = e.substring(0, u) + w + e.substring(u + 1, e.length);
  }
  var x = function(E, I, P) {
    var F = !1, H = !1;
    s.startsWith("-") ? F = !1 : E.startsWith("--") ? (F = !1, H = !0) : a.startsWith("-") && E.length === a.length ? F = !1 : E[0] === "-" && (F = !0);
    var A = F ? 1 : 0;
    return H && (A = 2), A && (E = E.substring(A), I -= A, P -= A), { value: E, start: I, end: P, hasNegation: F };
  }, C = x(e, u, p), j = C.hasNegation;
  o = C, e = o.value, u = o.start, p = o.end;
  var k = x(t.lastValue, c.start, c.end), N = k.start, L = k.end, O = k.value, T = e.substring(u, p);
  e.length && O.length && (N > O.length - a.length || L < s.length) && !(T && a.startsWith(T)) && (e = O);
  var $ = 0;
  e.startsWith(s) ? $ += s.length : u < s.length && ($ = u), e = e.substring($), p -= $;
  var R = e.length, B = e.length - a.length;
  e.endsWith(a) ? R = B : (p > B || p > e.length - a.length) && (R = p), e = e.substring(0, R), e = aS(j ? "-" + e : e, r), e = (e.match(iS(g)) || []).join("");
  var z = e.indexOf(g);
  e = e.replace(new RegExp(og(g), "g"), function(E, I) {
    return I === z ? "." : "";
  });
  var _ = Qd(e, r), D = _.beforeDecimal, V = _.afterDecimal, M = _.addNegation;
  return d.end - d.start < c.end - c.start && D === "" && y && !parseFloat(V) && (e = M ? "-" : ""), e;
}
function dS(e, t) {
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
function uS(e) {
  var t = gl(e), n = t.thousandSeparator, o = t.decimalSeparator, r = e.prefix;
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
function fS(e) {
  e = uS(e), e.decimalSeparator, e.allowedDecimalSeparators, e.thousandsGroupStyle;
  var t = e.suffix, n = e.allowNegative, o = e.allowLeadingZeros, r = e.onKeyDown;
  r === void 0 && (r = io);
  var s = e.onBlur;
  s === void 0 && (s = io);
  var a = e.thousandSeparator, i = e.decimalScale, c = e.fixedDecimalScale, d = e.prefix;
  d === void 0 && (d = "");
  var u = e.defaultValue, p = e.value, h = e.valueIsNumericString, v = e.onValueChange, g = tg(e, ["decimalSeparator", "allowedDecimalSeparators", "thousandsGroupStyle", "suffix", "allowNegative", "allowLeadingZeros", "onKeyDown", "onBlur", "thousandSeparator", "decimalScale", "fixedDecimalScale", "prefix", "defaultValue", "value", "valueIsNumericString", "onValueChange"]), y = gl(e), w = y.decimalSeparator, x = y.allowedDecimalSeparators, C = function(M) {
    return Tf(M, e);
  }, j = function(M, E) {
    return cS(M, E, e);
  }, k = uo(p) ? u : p, N = h ?? lS(k, d, t);
  uo(p) ? uo(u) || (N = N || typeof u == "number") : N = N || typeof p == "number";
  var L = function(M) {
    return ng(M) ? M : (typeof M == "number" && (M = sg(M)), N && typeof i == "number" ? Nf(M, i, !!c) : M);
  }, O = ig(L(p), L(u), !!N, C, j, v), T = O[0], $ = T.numAsString, R = T.formattedValue, B = O[1], z = function(M) {
    var E = M.target, I = M.key, P = E.selectionStart, F = E.selectionEnd, H = E.value;
    if (H === void 0 && (H = ""), (I === "Backspace" || I === "Delete") && F < d.length && H !== "-") {
      M.preventDefault();
      return;
    }
    if (P !== F) {
      r(M);
      return;
    }
    I === "Backspace" && H[0] === "-" && P === d.length + 1 && n && Lo(E, 1), i && c && (I === "Backspace" && H[P - 1] === w ? (Lo(E, P - 1), M.preventDefault()) : I === "Delete" && H[P] === w && M.preventDefault()), x?.includes(I) && H[P] === w && Lo(E, P + 1);
    var A = a === !0 ? "," : a;
    I === "Backspace" && H[P - 1] === A && Lo(E, P - 1), I === "Delete" && H[P] === A && Lo(E, P + 1), r(M);
  }, _ = function(M) {
    var E = $;
    if (E.match(/\d/g) || (E = ""), o || (E = Yj(E)), c && i && (E = Nf(E, i, c)), E !== $) {
      var I = Tf(E, e);
      B({
        formattedValue: I,
        value: E,
        floatValue: parseFloat(E)
      }, {
        event: M,
        source: zr.event
      });
    }
    s(M);
  }, D = function(M) {
    return M === w ? !0 : zs(M);
  }, V = function(M) {
    var E = M.currentValue, I = M.lastValue, P = M.formattedValue, F = M.currentValueIndex, H = M.formattedValueIndex, A = E[F], U = P[H], J = ag(I, E), te = J.to, se = function(ue) {
      return j(ue).indexOf(".") + d.length;
    };
    return p === 0 && c && i && E[te.start] === w && se(E) < F && se(P) > H ? !1 : F >= te.start && F < te.end && x && x.includes(A) && U === w ? !0 : A === U;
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
      return dS(M, e);
    },
    onKeyDown: z,
    onBlur: _
  });
}
function pS(e) {
  var t = fS(e);
  return jr.createElement(sS, Object.assign({}, t));
}
function Rf(e, t) {
  return /\d/.test(e) || e === t;
}
function hS(e, t, n, o) {
  let r = 0;
  for (let s = 0; s < t && s < e.length; s += 1) Rf(e[s], o) && (r += 1);
  if (r === 0) return Math.min(t, n.length);
  for (let s = 0; s < n.length; s += 1) if (Rf(n[s], o) && (r -= 1, r === 0))
    return s + 1;
  return n.length;
}
function mS(e, t) {
  let n = 0;
  for (; t + n < e.length && /\d/.test(e[t + n]); ) n += 1;
  return n;
}
function gS(e, { decimalSeparator: t, thousandSeparator: n, allowedDecimalSeparators: o, thousandsGroupStyle: r }) {
  const s = new Set([...o, t].filter((v) => v.length === 1)), a = e.split(""), i = a.reduce((v, g, y) => (s.has(g) && v.push(y), v), []);
  if (i.length === 0) return e;
  const c = i[i.length - 1], d = a[c], u = i.filter((v) => a[v] === d).length, p = r === "wan" ? 4 : 3;
  let h = -1;
  return u === 1 && (d === t ? h = c : d === n ? h = mS(e, c + 1) === p ? -1 : c : h = c), a.map((v, g) => g === h ? t : s.has(v) && v !== n ? "" : v).join("");
}
function Mf({ direction: e, style: t, ...n }) {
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
var Ec = {
  root: "m_e2f5cd4e",
  controls: "m_95e17d22",
  control: "m_80b4b171"
};
const vS = /^(0\.0*|-0(\.0*)?)$/, If = /^-?0\d+(\.\d+)?\.?$/, yS = /\.\d*0$/, lg = /^-?\d+\.$/;
function Nc(e) {
  return typeof e == "string" && e !== "" && !Number.isNaN(Number(e));
}
function Yl(e) {
  return typeof e == "bigint";
}
function Xl(e) {
  return typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : e === "" || Nc(e) && Number(e) < Number.MAX_SAFE_INTEGER;
}
function cg(e, t) {
  return e === "" || e === "-" || !t && e.startsWith("-") ? !1 : /^-?\d+$/.test(e);
}
function Jl(e, t) {
  return typeof e == "bigint" ? !0 : e === "" || cg(e, t);
}
function Es(e) {
  if (!/^-?\d+$/.test(e)) return null;
  try {
    return BigInt(e);
  } catch {
    return null;
  }
}
function Ia(e) {
  if (typeof e == "bigint") return e;
  if (typeof e == "number" && Number.isFinite(e) && Number.isInteger(e)) return BigInt(e);
}
function Za(e, t, n) {
  return t !== void 0 && e < t ? t : n !== void 0 && e > n ? n : e;
}
function bS(e) {
  return e.toString().replace(".", "").length;
}
function xS(e, t) {
  return (typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : !Number.isNaN(Number(e))) && !Number.isNaN(e) && bS(t) < 14 && t !== "";
}
function wS(e, t, n) {
  return e === void 0 ? !0 : (t === void 0 || e >= t) && (n === void 0 || e <= n);
}
const Zl = {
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
}, dg = We((e, { size: t }) => ({ controls: { "--ni-chevron-size": Ze(t, "ni-chevron-size") } }));
function Af(e, t) {
  return t ? `${e}.` : e;
}
function jS(e, t) {
  const n = lg.test(e), o = t.trim ? e.replace(/^0+(?=\d)/, "") : e, r = parseFloat(o);
  if (Number.isNaN(r)) return o;
  if (!t.clamp) return t.trim ? Af(r, n) : e;
  const s = r > Number.MAX_SAFE_INTEGER && t.max !== void 0 ? t.max : mo(r, t.min, t.max);
  return !t.trim && s === r ? e : Af(s, n);
}
function SS(e, t) {
  if (e === "" || e === "-") return e;
  const n = Es(e);
  return n === null ? e : t.clampBehavior === "blur" ? Za(n, t.min, t.max) : n;
}
const Fr = No((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "NumberInput"
  ], Zl, e), { className: n, classNames: o, styles: r, unstyled: s, vars: a, onChange: i, onValueChange: c, value: d, defaultValue: u, max: p, min: h, step: v, hideControls: g, rightSection: y, isAllowed: w, clampBehavior: x, onBlur: C, allowDecimal: j, decimalScale: k, onKeyDown: N, onKeyDownCapture: L, handlersRef: O, startValue: T, disabled: $, rightSectionPointerEvents: R, allowNegative: B, readOnly: z, size: _, rightSectionWidth: D, stepHoldInterval: V, stepHoldDelay: M, allowLeadingZeros: E, withKeyboardEvents: I, trimLeadingZeroesOnBlur: P, allowedDecimalSeparators: F, selectAllOnFocus: H, onMinReached: A, onMaxReached: U, onFocus: J, attributes: te, ref: se, ...ue } = t, fe = B ?? !0, Ee = E ?? !0, ne = _e({
    name: "NumberInput",
    classes: Ec,
    props: t,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: te,
    vars: a,
    varsResolver: dg
  }), { resolvedClassNames: G, resolvedStyles: le } = Ji({
    classNames: o,
    styles: r,
    props: t
  }), me = m.useRef(Yl(d) || Yl(u) ? "bigint" : "number");
  Yl(d) ? me.current = "bigint" : typeof d == "number" && (me.current = "number");
  const ye = me.current === "bigint", [ee, K] = xt({
    value: d,
    defaultValue: u,
    finalValue: "",
    onChange: i
  }), q = M !== void 0 && V !== void 0, Y = m.useRef(null), oe = m.useRef(null), Ne = m.useRef(0), Oe = typeof h == "number" ? h : void 0, we = typeof p == "number" ? p : void 0, ke = typeof v == "number" ? v : Zl.step, st = typeof T == "number" ? T : Zl.startValue, Be = Ia(h), Se = Ia(p), kt = Ia(v) ?? BigInt(1), ze = Ia(T) ?? BigInt(0), et = (Q) => !cg(Q, fe) || Ee && If.test(Q) ? Q : Es(Q) ?? Q, Sn = (Q) => {
    const ce = Number(Q);
    return Number.isSafeInteger(ce) ? ce : void 0;
  }, Dt = (Q, ce) => {
    ce.source === "event" && K(ye ? et(Q.value) : xS(Q.floatValue, Q.value) && !vS.test(Q.value) && !(Ee && If.test(Q.value)) && !yS.test(Q.value) && !lg.test(Q.value) ? Q.floatValue : Q.value), c?.(Q, ce);
  }, dn = (Q) => {
    const ce = String(Q).match(/(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/);
    return ce ? Math.max(0, (ce[1] ? ce[1].length : 0) - (ce[2] ? +ce[2] : 0)) : 0;
  }, Ot = (Q) => {
    Y.current && typeof Q < "u" && Y.current.setSelectionRange(Q, Q);
  }, oo = m.useRef(vc);
  oo.current = () => {
    if (ye) {
      if (!Jl(ee, fe)) return;
      let Xe;
      const qe = ee;
      if (typeof qe == "bigint") {
        const Ge = qe + kt;
        Se !== void 0 && Ge > Se && U?.(), Xe = Se !== void 0 && Ge > Se ? Se : Ge;
      } else if (typeof qe == "string" && qe !== "") {
        const Ge = Es(qe);
        if (Ge === null) return;
        const zt = Ge + kt;
        Se !== void 0 && zt > Se && U?.(), Xe = Se !== void 0 && zt > Se ? Se : zt;
      } else Xe = Za(ze, Be, Se);
      const Pe = Xe.toString();
      K(Xe), c?.({
        floatValue: Sn(Xe),
        formattedValue: Pe,
        value: Pe
      }, { source: "increment" }), setTimeout(() => Ot(Y.current?.value.length), 0);
      return;
    }
    if (!Xl(ee)) return;
    let Q;
    const ce = dn(ee), pt = dn(ke), Zt = Math.max(ce, pt), Le = 10 ** Zt;
    if (!Nc(ee) && (typeof ee != "number" || Number.isNaN(ee))) Q = mo(st, Oe, we);
    else if (we !== void 0) {
      const Xe = (Math.round(Number(ee) * Le) + Math.round(ke * Le)) / Le;
      Xe > we && U?.(), Q = Xe <= we ? Xe : we;
    } else Q = (Math.round(Number(ee) * Le) + Math.round(ke * Le)) / Le;
    const Ve = Q.toFixed(Zt);
    K(parseFloat(Ve)), c?.({
      floatValue: parseFloat(Ve),
      formattedValue: Ve,
      value: Ve
    }, { source: "increment" }), setTimeout(() => Ot(Y.current?.value.length), 0);
  };
  const ro = m.useRef(vc);
  ro.current = () => {
    if (ye) {
      if (!Jl(ee, fe)) return;
      let qe;
      const Pe = Be !== void 0 ? Be : fe ? void 0 : BigInt(0), Ge = ee;
      if (typeof Ge == "bigint") {
        const un = Ge - kt;
        Pe !== void 0 && un < Pe && A?.(), qe = Pe !== void 0 && un < Pe ? Pe : un;
      } else if (typeof Ge == "string" && Ge !== "") {
        const un = Es(Ge);
        if (un === null) return;
        const mr = un - kt;
        Pe !== void 0 && mr < Pe && A?.(), qe = Pe !== void 0 && mr < Pe ? Pe : mr;
      } else qe = Za(ze, Pe, Se);
      const zt = qe.toString();
      K(qe), c?.({
        floatValue: Sn(qe),
        formattedValue: zt,
        value: zt
      }, { source: "decrement" }), setTimeout(() => Ot(Y.current?.value.length), 0);
      return;
    }
    if (!Xl(ee)) return;
    let Q;
    const ce = Oe !== void 0 ? Oe : fe ? Number.MIN_SAFE_INTEGER : 0, pt = dn(ee), Zt = dn(ke), Le = Math.max(pt, Zt), Ve = 10 ** Le;
    if (!Nc(ee) && typeof ee != "number" || Number.isNaN(ee)) Q = mo(st, ce, we);
    else {
      const qe = (Math.round(Number(ee) * Ve) - Math.round(ke * Ve)) / Ve;
      ce !== void 0 && qe < ce && A?.(), Q = ce !== void 0 && qe < ce ? ce : qe;
    }
    const Xe = Q.toFixed(Le);
    K(parseFloat(Xe)), c?.({
      floatValue: parseFloat(Xe),
      formattedValue: Xe,
      value: Xe
    }, { source: "decrement" }), setTimeout(() => Ot(Y.current?.value.length), 0);
  };
  const at = (Q) => {
    const ce = Q.clipboardData.getData("text"), pt = ue.decimalSeparator || ".", Zt = ue.thousandSeparator === !0 ? "," : ue.thousandSeparator === !1 ? void 0 : ue.thousandSeparator, Le = gS(ce, {
      decimalSeparator: pt,
      thousandSeparator: Zt,
      allowedDecimalSeparators: F || [".", ","],
      thousandsGroupStyle: ue.thousandsGroupStyle
    });
    if (Le !== ce) {
      Q.preventDefault();
      const Ve = Y.current;
      if (Ve) {
        const Xe = Ve.selectionStart ?? 0, qe = Ve.selectionEnd ?? 0, Pe = Ve.value, Ge = Pe.substring(0, Xe) + Le + Pe.substring(qe);
        Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set?.call(Ve, Ge), Ve.dispatchEvent(new Event("change", { bubbles: !0 }));
        const zt = Xe + Le.length;
        setTimeout(() => Ot(hS(Ge, zt, Ve.value, pt)), 0);
      }
    }
    ue.onPaste?.(Q);
  }, Jt = (Q) => {
    N?.(Q), !(z || !I) && (Q.key === "ArrowUp" && (Q.preventDefault(), oo.current?.()), Q.key === "ArrowDown" && (Q.preventDefault(), ro.current?.()));
  }, Io = (Q) => {
    if (L?.(Q), Q.key === "Backspace") {
      const ce = Y.current;
      ce && ce.selectionStart === 0 && ce.selectionStart === ce.selectionEnd && (Q.preventDefault(), window.setTimeout(() => Ot(0), 0));
    }
  }, hr = (Q) => {
    H && window.setTimeout(() => Y.current?.select(), 0), J?.(Q);
  }, Ao = (Q) => {
    let ce = ee;
    ye ? (x === "blur" && typeof ce == "bigint" && (ce = Za(ce, Be, Se)), P && typeof ce == "string" && (ce = SS(ce, {
      min: Be,
      max: Se,
      clampBehavior: x
    }))) : typeof ce == "number" ? x === "blur" && (ce = mo(ce, Oe, we)) : typeof ce == "string" && (ce = jS(ce, {
      min: Oe,
      max: we,
      trim: !!P && dn(ce) < 15,
      clamp: x === "blur"
    })), ee !== ce && K(ce), C?.(Q);
  };
  Xp(O, {
    increment: oo.current,
    decrement: ro.current
  });
  const Ln = (Q) => {
    Q ? oo.current?.() : ro.current?.(), Ne.current += 1;
  }, W = (Q) => {
    if (Ln(Q), q) {
      const ce = typeof V == "number" ? V : V(Ne.current);
      oe.current = window.setTimeout(() => W(Q), ce);
    }
  }, xe = (Q, ce) => {
    Q.preventDefault(), Y.current?.focus(), Ln(ce), q && (oe.current = window.setTimeout(() => W(ce), M));
  }, Fe = () => {
    oe.current && window.clearTimeout(oe.current), oe.current = null, Ne.current = 0;
  }, $n = /* @__PURE__ */ l.jsxs("div", {
    ...ne("controls"),
    children: [/* @__PURE__ */ l.jsx(Pn, {
      ...ne("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: $ || typeof ee == "number" && we !== void 0 && ee >= we || typeof ee == "bigint" && Se !== void 0 && ee >= Se,
      mod: { direction: "up" },
      onMouseDown: (Q) => Q.preventDefault(),
      onPointerDown: (Q) => {
        xe(Q, !0);
      },
      onPointerUp: Fe,
      onPointerLeave: Fe,
      children: /* @__PURE__ */ l.jsx(Mf, { direction: "up" })
    }), /* @__PURE__ */ l.jsx(Pn, {
      ...ne("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: $ || typeof ee == "number" && Oe !== void 0 && ee <= Oe || typeof ee == "bigint" && Be !== void 0 && ee <= Be,
      mod: { direction: "down" },
      onMouseDown: (Q) => Q.preventDefault(),
      onPointerDown: (Q) => {
        xe(Q, !1);
      },
      onPointerUp: Fe,
      onPointerLeave: Fe,
      children: /* @__PURE__ */ l.jsx(Mf, { direction: "down" })
    })]
  });
  return /* @__PURE__ */ l.jsx(Yt, {
    component: pS,
    allowNegative: B,
    className: Yn(Ec.root, n),
    size: _,
    ...ue,
    inputMode: ye ? "numeric" : "decimal",
    readOnly: z,
    disabled: $,
    value: typeof ee == "bigint" ? ee.toString() : ee,
    getInputRef: rt(se, Y),
    onValueChange: Dt,
    rightSection: g || z || !(ye ? Jl(ee, fe) : Xl(ee)) ? y : y || $n,
    classNames: G,
    styles: le,
    unstyled: s,
    __staticSelector: "NumberInput",
    decimalScale: ye ? 0 : j ? k : 0,
    onPaste: at,
    onFocus: hr,
    onKeyDown: Jt,
    onKeyDownCapture: Io,
    rightSectionPointerEvents: R ?? ($ ? "none" : void 0),
    rightSectionWidth: D ?? `var(--ni-right-section-width-${_ || "sm"})`,
    allowLeadingZeros: E,
    allowedDecimalSeparators: F,
    onBlur: Ao,
    attributes: te,
    isAllowed: (Q) => {
      if (!(!w || w(Q))) return !1;
      if (x !== "strict") return !0;
      if (!ye) return wS(Q.floatValue, Oe, we);
      if (Q.value === "" || Q.value === "-") return !0;
      const ce = Es(Q.value);
      return ce === null ? !0 : (Be === void 0 || ce >= Be) && (Se === void 0 || ce <= Se);
    }
  });
});
Fr.classes = {
  ...Yt.classes,
  ...Ec
};
Fr.varsResolver = dg;
Fr.displayName = "@mantine/core/NumberInput";
const eu = m.createContext(null), tu = No(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, name: i, readOnly: c, disabled: d, ...u } = ie("RadioGroup", null, e), p = an(i), [h, v] = xt({
    value: t,
    defaultValue: n,
    finalValue: "",
    onChange: o
  }), g = (y) => !c && v(typeof y == "string" ? y : y.currentTarget.value);
  return /* @__PURE__ */ l.jsx(eu, {
    value: {
      value: h,
      onChange: g,
      size: r,
      name: p,
      disabled: d
    },
    children: /* @__PURE__ */ l.jsx(nn.Wrapper, {
      size: r,
      ...s,
      ...u,
      labelElement: "div",
      __staticSelector: "RadioGroup",
      children: /* @__PURE__ */ l.jsx(Pm, {
        role: "radiogroup",
        children: a
      })
    })
  });
}));
tu.classes = nn.Wrapper.classes;
tu.displayName = "@mantine/core/RadioGroup";
var ug = { card: "m_9dc8ae12" };
const fg = m.createContext(null), kS = { withBorder: !0 }, pg = We((e, { radius: t }) => ({ card: { "--card-radius": Lt(t) } })), vl = be((e) => {
  const t = ie("RadioCard", kS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: c, mod: d, withBorder: u, value: p, onClick: h, name: v, onKeyDown: g, attributes: y, ...w } = t, x = _e({
    name: "RadioCard",
    classes: ug,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i,
    varsResolver: pg,
    rootSelector: "card"
  }), { dir: C } = Bi(), j = m.use(eu), k = typeof c == "boolean" ? c : j?.value === p || !1, N = v || j?.name, L = (O) => {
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
  return /* @__PURE__ */ l.jsx(fg, {
    value: { checked: k },
    children: /* @__PURE__ */ l.jsx(Pn, {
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
vl.displayName = "@mantine/core/RadioCard";
vl.classes = ug;
vl.varsResolver = pg;
var hg = {
  indicator: "m_717d7ff6",
  icon: "m_3e4da632",
  "indicator--outline": "m_2980836c"
};
const CS = { icon: Jp }, mg = We((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = Xi({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--radio-size": Ze(o, "radio-size"),
    "--radio-radius": t === void 0 ? void 0 : Lt(t),
    "--radio-color": s === "outline" ? c : mt(n, e),
    "--radio-icon-size": typeof o == "number" ? `calc(${Ze(o, "radio-size")} * 0.4)` : Ze(o, "radio-icon-size"),
    "--radio-icon-color": r ? mt(r, e) : sa(a, e) ? ss({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), yl = be((e) => {
  const t = ie("RadioIndicator", CS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: c, radius: d, color: u, iconColor: p, autoContrast: h, checked: v, mod: g, variant: y, disabled: w, attributes: x, ...C } = t, j = _e({
    name: "RadioIndicator",
    classes: hg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: x,
    vars: i,
    varsResolver: mg,
    rootSelector: "indicator"
  }), k = m.use(fg), N = typeof v == "boolean" ? v : k?.checked || !1;
  return /* @__PURE__ */ l.jsx(ae, {
    ...j("indicator", { variant: y }),
    variant: y,
    mod: [{
      checked: N,
      disabled: w
    }, g],
    ...C,
    children: /* @__PURE__ */ l.jsx(c, { ...j("icon") })
  });
});
yl.displayName = "@mantine/core/RadioIndicator";
yl.classes = hg;
yl.varsResolver = mg;
var gg = {
  root: "m_f3f1af94",
  inner: "m_89c4f5e4",
  icon: "m_f3ed6b2b",
  radio: "m_8a3dbb89",
  "radio--outline": "m_1bfe9d39"
};
const ES = {
  labelPosition: "right",
  withErrorStyles: !0
}, vg = We((e, { size: t, radius: n, color: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = Xi({
    color: o || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--radio-size": Ze(t, "radio-size"),
    "--radio-radius": n === void 0 ? void 0 : Lt(n),
    "--radio-color": s === "outline" ? c : mt(o, e),
    "--radio-icon-color": r ? mt(r, e) : sa(a, e) ? ss({
      color: o,
      theme: e,
      autoContrast: a
    }) : void 0,
    "--radio-icon-size": Ze(t, "radio-icon-size")
  } };
}), ko = be((e) => {
  const t = ie("Radio", ES, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, id: c, size: d, label: u, labelPosition: p, description: h, error: v, radius: g, color: y, variant: w, disabled: x, wrapperProps: C, icon: j = Jp, rootRef: k, iconColor: N, onChange: L, mod: O, attributes: T, withErrorStyles: $, checked: R, ...B } = t, z = _e({
    name: "Radio",
    classes: gg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: T,
    vars: i,
    varsResolver: vg
  }), _ = m.use(eu), D = _?.size ?? d, V = t.size ? d : D, { styleProps: M, rest: E } = Th(B), I = an(c), P = [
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
  return /* @__PURE__ */ l.jsx(Gd, {
    ...z("root"),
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
    "data-checked": (F ?? R) || void 0,
    variant: w,
    ref: k,
    mod: O,
    attributes: T,
    ...M,
    ...C,
    children: /* @__PURE__ */ l.jsxs(ae, {
      ...z("inner"),
      mod: { "label-position": p },
      children: [/* @__PURE__ */ l.jsx(ae, {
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
      }), /* @__PURE__ */ l.jsx(j, {
        ...z("icon"),
        "aria-hidden": !0
      })]
    })
  });
});
ko.classes = gg;
ko.varsResolver = vg;
ko.displayName = "@mantine/core/Radio";
ko.Group = tu;
ko.Card = vl;
ko.Indicator = yl;
function NS({ offset: e, position: t, defaultOpened: n }) {
  const [o, r] = m.useState(n), s = m.useRef(null), { x: a, y: i, elements: c, refs: d, update: u, placement: p } = Zp({
    placement: t,
    middleware: [Qp({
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
      const w = jb(d.floating.current);
      return w.forEach((x) => {
        x.addEventListener("scroll", u);
      }), () => {
        y.removeEventListener("mousemove", g), w.forEach((x) => {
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
var bl = {
  tooltip: "m_1b3c8819",
  arrow: "m_f898399f"
};
const PS = {
  refProp: "ref",
  withinPortal: !0,
  offset: 10,
  position: "right",
  zIndex: or("popover")
}, yg = We((e, { radius: t, color: n }) => ({ tooltip: {
  "--tooltip-radius": t === void 0 ? void 0 : Lt(t),
  "--tooltip-bg": n ? mt(n, e) : void 0,
  "--tooltip-color": n ? "var(--mantine-color-white)" : void 0
} })), xl = be((e) => {
  const t = ie("TooltipFloating", PS, e), { children: n, refProp: o, withinPortal: r, style: s, className: a, classNames: i, styles: c, unstyled: d, radius: u, color: p, label: h, offset: v, position: g, multiline: y, zIndex: w, disabled: x, defaultOpened: C, variant: j, vars: k, portalProps: N, attributes: L, ref: O, ...T } = t, $ = ir(), R = _e({
    name: "TooltipFloating",
    props: t,
    classes: bl,
    className: a,
    style: s,
    classNames: i,
    styles: c,
    unstyled: d,
    attributes: L,
    rootSelector: "tooltip",
    vars: k,
    varsResolver: yg
  }), { handleMouseMove: B, x: z, y: _, opened: D, boundaryRef: V, floating: M, setOpened: E } = NS({
    offset: v,
    position: g,
    defaultOpened: C
  }), I = Vi(n);
  if (!I) throw new Error("[@mantine/core] Tooltip.Floating component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const P = rt(V, hd(I), O), F = I.props, H = (U) => {
    F.onMouseEnter?.(U), B(U), E(!0);
  }, A = (U) => {
    F.onMouseLeave?.(U), E(!1);
  };
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(di, {
    ...N,
    withinPortal: r,
    children: /* @__PURE__ */ l.jsx(ae, {
      ...T,
      ...R("tooltip", { style: {
        ...ji(s, $),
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
xl.classes = bl;
xl.varsResolver = yg;
xl.displayName = "@mantine/core/TooltipFloating";
const bg = m.createContext({ withinGroup: !1 }), TS = {
  openDelay: 0,
  closeDelay: 0
};
function nu(e) {
  const { openDelay: t, closeDelay: n, children: o } = ie("TooltipGroup", TS, e);
  return /* @__PURE__ */ l.jsx(bg, {
    value: { withinGroup: !0 },
    children: /* @__PURE__ */ l.jsx(Sb, {
      delay: {
        open: t,
        close: n
      },
      children: o
    })
  });
}
nu.displayName = "@mantine/core/TooltipGroup";
nu.extend = (e) => e;
function RS(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function MS(e) {
  const t = RS(e.middlewares), n = [Mb(e.offset)];
  return t.shift && n.push(Qp(typeof t.shift == "boolean" ? { padding: 8 } : {
    padding: 8,
    ...t.shift
  })), t.flip && n.push(typeof t.flip == "boolean" ? qu() : qu(t.flip)), n.push(Ib({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), t.inline ? n.push(typeof t.inline == "boolean" ? Bl() : Bl(t.inline)) : e.inline && n.push(Bl()), n;
}
function IS(e) {
  const [t, n] = m.useState(e.defaultOpened), o = typeof e.opened == "boolean" ? e.opened : t, r = m.use(bg).withinGroup, s = an(), a = m.useCallback((N) => {
    n(N), N && w(s);
  }, [s]), { x: i, y: c, context: d, refs: u, placement: p, middlewareData: { arrow: { x: h, y: v } = {} } } = Zp({
    strategy: e.strategy,
    placement: e.position,
    open: o,
    onOpenChange: a,
    middleware: MS(e),
    whileElementsMounted: Ab
  }), { delay: g, currentId: y, setCurrentId: w } = kb(d, { id: s }), { getReferenceProps: x, getFloatingProps: C } = Cb([
    Eb(d, {
      enabled: e.events?.hover,
      delay: r ? g : {
        open: e.openDelay,
        close: e.closeDelay
      },
      mouseOnly: !e.events?.touch,
      handleClose: e.interactive ? Nb() : null
    }),
    Pb(d, {
      enabled: e.events?.focus,
      visibleOnly: !0
    }),
    Tb(d, { role: "tooltip" }),
    Rb(d, { enabled: typeof e.opened > "u" })
  ]), j = m.useRef(p);
  Gi(() => {
    j.current !== p && (j.current = p, e.onPositionChange?.(p));
  }, [p]);
  const k = o && y && y !== s;
  return {
    x: i,
    y: c,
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
const AS = {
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
  zIndex: or("popover"),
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
    "--tooltip-radius": t === void 0 ? void 0 : Lt(t),
    "--tooltip-bg": n ? s.background : void 0,
    "--tooltip-color": n ? s.color : void 0
  } };
}), cr = be((e) => {
  const t = ie("Tooltip", AS, e), { children: n, position: o, refProp: r, label: s, openDelay: a, closeDelay: i, onPositionChange: c, opened: d, defaultOpened: u, withinPortal: p, radius: h, color: v, classNames: g, styles: y, unstyled: w, style: x, className: C, withArrow: j, arrowSize: k, arrowOffset: N, arrowRadius: L, arrowPosition: O, offset: T, transitionProps: $, multiline: R, events: B, interactive: z, zIndex: _, disabled: D, onClick: V, onMouseEnter: M, onMouseLeave: E, inline: I, variant: P, keepMounted: F, vars: H, portalProps: A, mod: U, floatingStrategy: J, middlewares: te, autoContrast: se, attributes: ue, target: fe, ref: Ee, ...ne } = t, { dir: G } = Bi(), le = m.useRef(null), me = IS({
    position: Lb(G, o),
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
  m.useEffect(() => {
    const we = fe instanceof HTMLElement ? fe : typeof fe == "string" ? document.querySelector(fe) : fe?.current || null;
    we && me.reference(we);
  }, [fe, me]);
  const ye = _e({
    name: "Tooltip",
    props: t,
    classes: bl,
    className: C,
    style: x,
    classNames: g,
    styles: y,
    unstyled: w,
    attributes: ue,
    rootSelector: "tooltip",
    vars: H,
    varsResolver: xg
  }), ee = Vi(n);
  if (!fe && !ee) throw new Error("[@mantine/core] Tooltip component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const K = ye("tooltip"), q = z && !D && !!me.opened, Y = O === "merge" && j ? $b({
    position: me.placement,
    dir: G
  }) : void 0;
  if (fe) {
    const we = df($, {
      duration: 100,
      transition: "fade"
    });
    return /* @__PURE__ */ l.jsx(l.Fragment, { children: /* @__PURE__ */ l.jsx(di, {
      ...A,
      withinPortal: p,
      children: /* @__PURE__ */ l.jsx(vi, {
        ...we,
        keepMounted: F,
        mounted: !D && !!me.opened,
        duration: me.isGroupPhase ? 10 : we.duration,
        children: (ke) => /* @__PURE__ */ l.jsxs(ae, {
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
          children: [s, /* @__PURE__ */ l.jsx(Wu, {
            ref: le,
            arrowX: me.arrowX,
            arrowY: me.arrowY,
            visible: j,
            position: me.placement,
            arrowSize: k,
            arrowOffset: N,
            arrowRadius: L,
            arrowPosition: O,
            ...ye("arrow")
          })]
        })
      })
    }) });
  }
  const oe = ee.props, Ne = rt(me.reference, hd(ee), Ee), Oe = df($, {
    duration: 100,
    transition: "fade"
  });
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(di, {
    ...A,
    withinPortal: p,
    children: /* @__PURE__ */ l.jsx(vi, {
      ...Oe,
      keepMounted: F,
      mounted: !D && !!me.opened,
      duration: me.isGroupPhase ? 10 : Oe.duration,
      children: (we) => /* @__PURE__ */ l.jsxs(ae, {
        ...ne,
        "data-fixed": J === "fixed" || void 0,
        variant: P,
        mod: [{
          multiline: R,
          interactive: q
        }, U],
        ...me.getFloatingProps({
          ref: me.floating,
          className: ye("tooltip").className,
          style: {
            ...ye("tooltip").style,
            ...we,
            ...Y,
            zIndex: _,
            top: me.y ?? 0,
            left: me.x ?? 0
          }
        }),
        children: [s, /* @__PURE__ */ l.jsx(Wu, {
          ref: le,
          arrowX: me.arrowX,
          arrowY: me.arrowY,
          visible: j,
          position: me.placement,
          arrowSize: k,
          arrowOffset: N,
          arrowRadius: L,
          arrowPosition: O,
          ...ye("arrow")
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
    className: Yn(C, oe.className),
    [r]: Ne
  }))] });
});
cr.classes = bl;
cr.varsResolver = xg;
cr.displayName = "@mantine/core/Tooltip";
cr.Floating = xl;
cr.Group = nu;
var wg = {
  root: "m_cf365364",
  indicator: "m_9e182ccd",
  label: "m_1738fcb2",
  input: "m_1714d588",
  control: "m_69686b9b",
  innerLabel: "m_78882f40"
};
const LS = { withItemsBorders: !0 }, jg = We((e, { radius: t, color: n, transitionDuration: o, size: r, transitionTimingFunction: s }) => ({ root: {
  "--sc-radius": t === void 0 ? void 0 : Lt(t),
  "--sc-color": n ? mt(n, e) : void 0,
  "--sc-shadow": n ? void 0 : "var(--mantine-shadow-xs)",
  "--sc-transition-duration": o === void 0 ? void 0 : `${o}ms`,
  "--sc-transition-timing-function": s,
  "--sc-padding": Ze(r, "sc-padding"),
  "--sc-font-size": yi(r)
} })), Co = No((e) => {
  const t = ie("SegmentedControl", LS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: c, value: d, defaultValue: u, onChange: p, size: h, name: v, disabled: g, readOnly: y, fullWidth: w, orientation: x, radius: C, color: j, transitionDuration: k, transitionTimingFunction: N, variant: L, autoContrast: O, withItemsBorders: T, mod: $, attributes: R, ref: B, ...z } = t, _ = _e({
    name: "SegmentedControl",
    props: t,
    classes: wg,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: R,
    vars: i,
    varsResolver: jg
  }), D = ir(), V = c.map((ne) => qw(ne) ? {
    label: `${ne}`,
    value: ne
  } : ne), M = _w(), [E, I] = m.useState(rf()), [P, F] = m.useState(null), [H, A] = m.useState({}), U = (ne, G) => {
    ne === null || H[G] === ne || (H[G] = ne, A({ ...H }));
  }, [J, te] = xt({
    value: d,
    defaultValue: u,
    finalValue: Array.isArray(c) ? V.find((ne) => !ne.disabled)?.value ?? c[0]?.value ?? null : null,
    onChange: p
  }), se = an(v), ue = V.map((ne) => `${ne.value}`), fe = V.map((ne) => /* @__PURE__ */ m.createElement(ae, {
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
    __vars: { "--sc-label-color": j !== void 0 ? ss({
      color: j,
      theme: D,
      autoContrast: O
    }) : void 0 },
    key: `${ne.value}-label`
  }, /* @__PURE__ */ l.jsx("span", {
    ..._("innerLabel"),
    children: ne.label
  })))), Ee = rt(B, F);
  return af(() => {
    I(rf());
  }, [c.length]), af(() => {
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
      "full-width": w,
      orientation: x,
      initialized: M,
      "with-items-borders": T
    }, $],
    ...z,
    role: "radiogroup",
    "data-disabled": g,
    children: [typeof J < "u" && /* @__PURE__ */ l.jsx(nl, {
      target: H[`${J}`],
      parent: P,
      component: "span",
      transitionDuration: "var(--sc-transition-duration)",
      ..._("indicator")
    }, E), fe]
  });
});
Co.classes = wg;
Co.varsResolver = jg;
Co.displayName = "@mantine/core/SegmentedControl";
const $S = {
  size: "sm",
  withCheckIcon: !0,
  allowDeselect: !0,
  checkIconPosition: "left",
  openOnFocus: !0
}, Rr = No((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "Select"
  ], $S, e), { classNames: n, styles: o, unstyled: r, vars: s, dropdownOpened: a, defaultDropdownOpened: i, onDropdownClose: c, onDropdownOpen: d, onFocus: u, onBlur: p, onClick: h, onChange: v, data: g, value: y, defaultValue: w, selectFirstOptionOnChange: x, selectFirstOptionOnDropdownOpen: C, onOptionSubmit: j, comboboxProps: k, readOnly: N, disabled: L, filter: O, limit: T, withScrollArea: $, maxDropdownHeight: R, floatingHeight: B, size: z, searchable: _, rightSection: D, checkIconPosition: V, withCheckIcon: M, withAlignedLabels: E, nothingFoundMessage: I, name: P, form: F, searchValue: H, defaultSearchValue: A, onSearchChange: U, allowDeselect: J, error: te, rightSectionPointerEvents: se, id: ue, clearable: fe, clearSectionMode: Ee, clearButtonProps: ne, hiddenInputProps: G, renderOption: le, onClear: me, autoComplete: ye, scrollAreaProps: ee, __defaultRightSection: K, __clearSection: q, __clearable: Y, chevronColor: oe, autoSelectOnBlur: Ne, openOnFocus: Oe, attributes: we, ...ke } = t, st = m.useMemo(() => bm(g), [g]), Be = m.useRef({}), Se = m.useMemo(() => xm(st), [st]), kt = an(ue), [ze, et, Sn] = xt({
    value: y,
    defaultValue: w,
    finalValue: null,
    onChange: v
  }), Dt = ze != null ? `${ze}` in Se ? Se[`${ze}`] : Be.current[`${ze}`] : void 0, dn = Dw(Dt), [Ot, oo, ro] = xt({
    value: H,
    defaultValue: A,
    finalValue: Dt ? Dt.label : "",
    onChange: U
  }), at = qd({
    opened: a,
    defaultOpened: i,
    onDropdownOpen: () => {
      d?.(), C ? at.selectFirstOption() : at.updateSelectedOptionIndex("active", { scrollIntoView: !0 });
    },
    onDropdownClose: () => {
      c?.(), setTimeout(at.resetSelectedOption, 0);
    }
  }), Jt = (W) => {
    oo(W), at.resetSelectedOption();
  }, { resolvedClassNames: Io, resolvedStyles: hr } = Ji({
    props: t,
    styles: o,
    classNames: n
  });
  m.useEffect(() => {
    x && at.selectFirstOption();
  }, [x, Ot]), m.useEffect(() => {
    y === null && Jt(""), y != null && Dt && (dn?.value !== Dt.value || dn?.label !== Dt.label) && Jt(Dt.label);
  }, [y, Dt]), m.useEffect(() => {
    !Sn && !ro && Jt(ze != null ? `${ze}` in Se ? Se[`${ze}`]?.label : Be.current[`${ze}`]?.label || "" : "");
  }, [Se, ze]), m.useEffect(() => {
    ze && `${ze}` in Se && (Be.current[`${ze}`] = Se[`${ze}`]);
  }, [Se, ze]);
  const Ao = /* @__PURE__ */ l.jsx(Ie.ClearButton, {
    ...ne,
    onClear: () => {
      et(null, null), Jt(""), me?.();
    }
  }), Ln = fe && ze != null && !L && !N;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsxs(Ie, {
    store: at,
    __staticSelector: "Select",
    classNames: Io,
    styles: hr,
    unstyled: r,
    readOnly: N,
    size: z,
    attributes: we,
    floatingHeight: B,
    keepMounted: Ne,
    onOptionSubmit: (W) => {
      j?.(W);
      const xe = J && `${Se[W].value}` == `${ze}` ? null : Se[W], Fe = xe ? xe.value : null;
      Fe !== ze && et(Fe, xe), !Sn && Jt(Fe != null && xe?.label || ""), at.closeDropdown();
    },
    ...k,
    children: [/* @__PURE__ */ l.jsx(Ie.Target, {
      targetType: _ ? "input" : "button",
      autoComplete: ye,
      withExpandedAttribute: !0,
      children: /* @__PURE__ */ l.jsx(Yt, {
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
        rightSection: D,
        rightSectionPointerEvents: se || "none",
        ...ke,
        size: z,
        __staticSelector: "Select",
        disabled: L,
        readOnly: N || !_,
        value: Ot,
        onChange: (W) => {
          if (bj(W)) {
            if (!N) {
              const xe = Vj(Se, W.currentTarget.value);
              xe && `${xe.value}` != `${ze}` && (et(xe.value, xe), !Sn && Jt(xe.label));
            }
            return;
          }
          Jt(W.currentTarget.value), at.openDropdown(), x && at.selectFirstOption();
        },
        onFocus: (W) => {
          Oe && _ && at.openDropdown(), u?.(W);
        },
        onBlur: (W) => {
          Ne && at.clickSelectedOption(), at.closeDropdown();
          const xe = ze != null && (`${ze}` in Se ? Se[`${ze}`] : Be.current[`${ze}`]);
          Jt(xe && xe.label || ""), p?.(W);
        },
        onClick: (W) => {
          _ ? at.openDropdown() : at.toggleDropdown(), h?.(W);
        },
        classNames: Io,
        styles: hr,
        unstyled: r,
        pointer: !_,
        error: te,
        attributes: we
      })
    }), /* @__PURE__ */ l.jsx(yj, {
      data: st,
      hidden: N || L,
      filter: O,
      search: Ot,
      limit: T,
      hiddenWhenEmpty: !I,
      withScrollArea: $,
      maxDropdownHeight: R,
      filterOptions: !!_ && Dt?.label !== Ot,
      value: ze,
      checkIconPosition: V,
      withCheckIcon: M,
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
Rr.classes = {
  ...Yt.classes,
  ...Ie.classes
};
Rr.displayName = "@mantine/core/Select";
function Sg(e) {
  if (e !== void 0)
    return typeof e == "number" ? Je(e) : e;
}
function DS({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = ir(), i = t === void 0 ? e : t, c = o !== void 0, d = Pd({
    "--sg-spacing-x": Ht(Pr(e)),
    "--sg-spacing-y": Ht(Pr(i)),
    "--sg-auto-rows": r,
    ...c ? { "--sg-min-col-width": Sg(o) } : { "--sg-cols": Pr(n)?.toString() }
  }), u = Ka(a.breakpoints).reduce((h, v) => (h[v] || (h[v] = {}), typeof e == "object" && e[v] !== void 0 && (h[v]["--sg-spacing-x"] = Ht(e[v])), typeof i == "object" && i[v] !== void 0 && (h[v]["--sg-spacing-y"] = Ht(i[v])), !c && typeof n == "object" && n[v] !== void 0 && (h[v]["--sg-cols"] = n[v]), h), {}), p = Nw(Ka(u), a.breakpoints).filter((h) => Ka(u[h.value]).length > 0).map((h) => ({
    query: `(min-width: ${a.breakpoints[h.value]})`,
    styles: u[h.value]
  }));
  return /* @__PURE__ */ l.jsx(Nd, {
    styles: d,
    media: p,
    selector: s
  });
}
function Ql(e) {
  return typeof e == "object" && e !== null ? Ka(e) : [];
}
function OS(e) {
  return e.sort((t, n) => gi(t) - gi(n));
}
function zS({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o }) {
  return OS(Array.from(/* @__PURE__ */ new Set([
    ...Ql(e),
    ...Ql(t),
    ...o !== void 0 ? [] : Ql(n)
  ])));
}
function FS({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = t === void 0 ? e : t, i = o !== void 0, c = Pd({
    "--sg-spacing-x": Ht(Pr(e)),
    "--sg-spacing-y": Ht(Pr(a)),
    "--sg-auto-rows": r,
    ...i ? { "--sg-min-col-width": Sg(o) } : { "--sg-cols": Pr(n)?.toString() }
  }), d = zS({
    spacing: e,
    verticalSpacing: t,
    cols: n,
    minColWidth: o
  }), u = d.reduce((h, v) => (h[v] || (h[v] = {}), typeof e == "object" && e[v] !== void 0 && (h[v]["--sg-spacing-x"] = Ht(e[v])), typeof a == "object" && a[v] !== void 0 && (h[v]["--sg-spacing-y"] = Ht(a[v])), !i && typeof n == "object" && n[v] !== void 0 && (h[v]["--sg-cols"] = n[v]), h), {}), p = d.map((h) => ({
    query: `simple-grid (min-width: ${h})`,
    styles: u[h]
  }));
  return /* @__PURE__ */ l.jsx(Nd, {
    styles: c,
    container: p,
    selector: s
  });
}
var kg = {
  container: "m_925c2d2c",
  root: "m_2415a157"
};
const _S = {
  cols: 1,
  spacing: "md",
  type: "media"
}, Hn = be((e) => {
  const t = ie("SimpleGrid", _S, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, cols: c, verticalSpacing: d, spacing: u, type: p, minColWidth: h, autoFlow: v, autoRows: g, attributes: y, ...w } = t, x = _e({
    name: "SimpleGrid",
    classes: kg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i
  }), C = Ph(), j = h !== void 0 ? v || "auto-fill" : void 0;
  return p === "container" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(FS, {
    ...t,
    selector: `.${C}`
  }), /* @__PURE__ */ l.jsx("div", {
    ...x("container"),
    children: /* @__PURE__ */ l.jsx(ae, {
      ...x("root", { className: C }),
      ...w,
      "data-auto-cols": j
    })
  })] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(DS, {
    ...t,
    selector: `.${C}`
  }), /* @__PURE__ */ l.jsx(ae, {
    ...x("root", { className: C }),
    ...w,
    "data-auto-cols": j
  })] });
});
Hn.classes = kg;
Hn.displayName = "@mantine/core/SimpleGrid";
const [BS, VS] = eo("Table component was not found in the tree");
var ua = {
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
function HS(e, t) {
  if (!t) return;
  const n = {};
  return t.columnBorder && e.withColumnBorders && (n["data-with-column-border"] = !0), t.rowBorder && e.withRowBorders && (n["data-with-row-border"] = !0), t.striped && e.striped && (n["data-striped"] = e.striped), t.highlightOnHover && e.highlightOnHover && (n["data-hover"] = !0), t.captionSide && e.captionSide && (n["data-side"] = e.captionSide), t.stickyHeader && e.stickyHeader && (n["data-sticky"] = !0), n;
}
function dr(e, t) {
  const n = `Table${e.charAt(0).toUpperCase()}${e.slice(1)}`, o = be((r) => {
    const s = ie(n, {}, r), { classNames: a, className: i, style: c, styles: d, ...u } = s, p = VS();
    return /* @__PURE__ */ l.jsx(ae, {
      component: e,
      ...HS(p, t),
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
  return o.displayName = `@mantine/core/${n}`, o.classes = ua, o;
}
const Pc = dr("th", { columnBorder: !0 }), Cg = dr("td", { columnBorder: !0 }), Qa = dr("tr", {
  rowBorder: !0,
  striped: !0,
  highlightOnHover: !0
}), Eg = dr("thead", { stickyHeader: !0 }), Ng = dr("tbody"), Pg = dr("tfoot"), Tg = dr("caption", { captionSide: !0 }), US = { type: "scrollarea" }, Rg = We((e, { minWidth: t, maxHeight: n, type: o }) => ({ scrollContainer: {
  "--table-min-width": Je(t),
  "--table-max-height": Je(n),
  "--table-overflow": o === "native" ? "auto" : void 0
} })), wl = be((e) => {
  const t = ie("TableScrollContainer", US, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: c, minWidth: d, maxHeight: u, type: p, scrollAreaProps: h, attributes: v, ...g } = t, y = _e({
    name: "TableScrollContainer",
    classes: ua,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: v,
    vars: i,
    varsResolver: Rg,
    rootSelector: "scrollContainer"
  });
  return /* @__PURE__ */ l.jsx(ae, {
    component: p === "scrollarea" ? In : "div",
    ...p === "scrollarea" ? u ? {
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
wl.classes = ua;
wl.varsResolver = Rg;
wl.displayName = "@mantine/core/TableScrollContainer";
function ou({ data: e }) {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    e.caption && /* @__PURE__ */ l.jsx(Tg, { children: e.caption }),
    e.head && /* @__PURE__ */ l.jsx(Eg, { children: /* @__PURE__ */ l.jsx(Qa, { children: e.head.map((t, n) => /* @__PURE__ */ l.jsx(Pc, { children: t }, n)) }) }),
    e.body && /* @__PURE__ */ l.jsx(Ng, { children: e.body.map((t, n) => /* @__PURE__ */ l.jsx(Qa, { children: t.map((o, r) => /* @__PURE__ */ l.jsx(Cg, { children: o }, r)) }, n)) }),
    e.foot && /* @__PURE__ */ l.jsx(Pg, { children: /* @__PURE__ */ l.jsx(Qa, { children: e.foot.map((t, n) => /* @__PURE__ */ l.jsx(Pc, { children: t }, n)) }) })
  ] });
}
ou.displayName = "@mantine/core/TableDataRenderer";
const qS = {
  withRowBorders: !0,
  verticalSpacing: 7
}, Mg = We((e, { layout: t, captionSide: n, horizontalSpacing: o, verticalSpacing: r, borderColor: s, stripedColor: a, highlightOnHoverColor: i, striped: c, highlightOnHover: d, stickyHeaderOffset: u, stickyHeader: p }) => ({ table: {
  "--table-layout": t,
  "--table-caption-side": n,
  "--table-horizontal-spacing": Ht(o),
  "--table-vertical-spacing": Ht(r),
  "--table-border-color": s ? mt(s, e) : void 0,
  "--table-striped-color": c && a ? mt(a, e) : void 0,
  "--table-highlight-on-hover-color": d && i ? mt(i, e) : void 0,
  "--table-sticky-header-offset": p ? Je(u) : void 0
} })), vt = be((e) => {
  const t = ie("Table", qS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, horizontalSpacing: c, verticalSpacing: d, captionSide: u, stripedColor: p, highlightOnHoverColor: h, striped: v, highlightOnHover: g, withColumnBorders: y, withRowBorders: w, withTableBorder: x, borderColor: C, layout: j, data: k, children: N, stickyHeader: L, stickyHeaderOffset: O, mod: T, tabularNums: $, attributes: R, ...B } = t, z = _e({
    name: "Table",
    props: t,
    className: o,
    style: r,
    classes: ua,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: R,
    rootSelector: "table",
    vars: i,
    varsResolver: Mg,
    stable: !0
  }), _ = v === !0 ? "odd" : v || void 0, D = u || "bottom", V = m.useMemo(() => ({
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
  return /* @__PURE__ */ l.jsx(BS, {
    value: V,
    children: /* @__PURE__ */ l.jsx(ae, {
      component: "table",
      mod: [{
        withTableBorder: x,
        tabularNums: $
      }, T],
      ...z("table"),
      ...B,
      children: N || !!k && /* @__PURE__ */ l.jsx(ou, { data: k })
    })
  });
});
vt.classes = ua;
vt.varsResolver = Mg;
vt.displayName = "@mantine/core/Table";
vt.Td = Cg;
vt.Th = Pc;
vt.Tr = Qa;
vt.Thead = Eg;
vt.Tbody = Ng;
vt.Tfoot = Pg;
vt.Caption = Tg;
vt.ScrollContainer = wl;
vt.DataRenderer = ou;
const [WS, ru] = eo("Tabs component was not found in the tree");
var fa = {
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
const su = be((e) => {
  const t = ie("TabsList", null, e), { children: n, className: o, grow: r, justify: s, classNames: a, styles: i, style: c, mod: d, ...u } = t, p = ru();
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
su.classes = fa;
su.displayName = "@mantine/core/TabsList";
const au = be((e) => {
  const t = ie("TabsPanel", null, e), { children: n, className: o, value: r, classNames: s, styles: a, style: i, mod: c, keepMounted: d, ...u } = t, p = Eh(), h = ru();
  m.useEffect(() => (h.setMountedPanel(r, !0), () => {
    h.setMountedPanel(r, !1);
  }), [r]);
  const v = h.value === r, g = h.keepMounted || d, y = h.keepMountedMode !== "display-none", w = g && y && p !== "test" ? /* @__PURE__ */ l.jsx(m.Activity, {
    mode: v ? "visible" : "hidden",
    children: n
  }) : g || v ? n : null;
  return /* @__PURE__ */ l.jsx(ae, {
    ...h.getStyles("panel", {
      className: o,
      classNames: s,
      styles: a,
      style: [i, v ? void 0 : { display: "none" }],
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
au.classes = fa;
au.displayName = "@mantine/core/TabsPanel";
const iu = be((e) => {
  const t = ie("TabsTab", null, e), { className: n, children: o, rightSection: r, leftSection: s, value: a, onClick: i, onKeyDown: c, disabled: d, color: u, style: p, classNames: h, styles: v, vars: g, mod: y, tabIndex: w, ...x } = t, C = ir(), { dir: j } = Bi(), k = ru(), N = a === k.value, L = (T) => {
    k.onChange(k.allowTabDeactivation && a === k.value ? null : a), i?.(T);
  }, O = {
    classNames: h,
    styles: v,
    props: t
  };
  return /* @__PURE__ */ l.jsxs(Pn, {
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
    onKeyDown: Wp({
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
iu.classes = fa;
iu.displayName = "@mantine/core/TabsTab";
const Lf = "Tabs.Tab or Tabs.Panel component was rendered with invalid value or without value", KS = {
  keepMounted: !0,
  keepMountedMode: "activity",
  orientation: "horizontal",
  loop: !0,
  activateTabWithKeyboard: !0,
  variant: "default",
  placement: "left"
}, Ig = We((e, { radius: t, color: n, autoContrast: o }) => ({ root: {
  "--tabs-radius": Lt(t),
  "--tabs-color": mt(n, e),
  "--tabs-text-color": sa(o, e) ? ss({
    color: n,
    theme: e,
    autoContrast: o
  }) : void 0
} })), gt = be((e) => {
  const t = ie("Tabs", KS, e), { defaultValue: n, value: o, onChange: r, orientation: s, children: a, loop: i, id: c, activateTabWithKeyboard: d, allowTabDeactivation: u, variant: p, color: h, radius: v, inverted: g, placement: y, keepMounted: w, keepMountedMode: x, classNames: C, styles: j, unstyled: k, className: N, style: L, vars: O, autoContrast: T, mod: $, attributes: R, ...B } = t, z = an(c), _ = m.useRef(/* @__PURE__ */ new Set()), D = Mw(), V = m.useCallback((P, F) => {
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
    classes: fa,
    className: N,
    style: L,
    classNames: C,
    styles: j,
    unstyled: k,
    attributes: R,
    vars: O,
    varsResolver: Ig
  });
  return /* @__PURE__ */ l.jsx(WS, {
    value: {
      placement: y,
      value: M,
      orientation: s,
      id: z,
      loop: i,
      activateTabWithKeyboard: d,
      getTabId: xi(`${z}-tab`, Lf),
      getPanelId: xi(`${z}-panel`, Lf),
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
    children: /* @__PURE__ */ l.jsx(ae, {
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
gt.classes = fa;
gt.varsResolver = Ig;
gt.displayName = "@mantine/core/Tabs";
gt.Tab = iu;
gt.Panel = au;
gt.List = su;
const Qe = be((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "TextInput"
  ], null, e);
  return /* @__PURE__ */ l.jsx(Yt, {
    component: "input",
    ...t,
    __staticSelector: "TextInput"
  });
});
Qe.classes = Yt.classes;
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
function Si(e, t, n = []) {
  const o = Fs(e, t);
  return o ? !Array.isArray(o.children) || o.children.length === 0 ? [o.value] : (o.children.forEach((r) => {
    Array.isArray(r.children) && r.children.length > 0 ? Si(r.value, t, n) : n.push(r.value);
  }), n) : n;
}
function Ag(e) {
  return e.reduce((t, n) => (Array.isArray(n.children) && n.children.length > 0 ? t.push(...Ag(n.children)) : t.push(n.value), t), []);
}
function jl(e, t, n = []) {
  const o = [];
  for (const r of e) if (Array.isArray(r.children) && r.children.length > 0) {
    const s = jl(r.children, t, n);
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
function GS(e, t, n) {
  return n.length === 0 ? !1 : n.includes(e) ? !0 : jl(t, n).result.some((o) => o.value === e && o.checked);
}
const YS = $h(GS);
function XS(e, t, n) {
  return n.length === 0 ? !1 : jl(t, n).result.some((o) => o.value === e && o.indeterminate);
}
const JS = $h(XS);
function Lg(e, t, n, o = {}) {
  return t.forEach((r) => {
    o[r.value] = r.value in e ? e[r.value] : r.value === n, Array.isArray(r.children) && Lg(e, r.children, n, o);
  }), o;
}
function ZS(e, t, n) {
  if (n) return e;
  const o = [];
  return e.forEach((r) => o.push(...Si(r, t))), Array.from(new Set(o));
}
function $g(e) {
  const t = [];
  for (const n of e)
    t.push(n.value), Array.isArray(n.children) && n.children.length > 0 && t.push(...$g(n.children));
  return t;
}
function Dg({ initialSelectedState: e = [], expandedState: t, initialCheckedState: n = [], checkedState: o, initialExpandedState: r = {}, selectedState: s, multiple: a = !1, onNodeCollapse: i, onNodeExpand: c, onCheckedStateChange: d, onSelectedStateChange: u, onExpandedStateChange: p, onLoadChildren: h, checkStrictly: v = !1 } = {}) {
  const [g, y] = m.useState([]), [w, x] = xt({
    value: t,
    defaultValue: r,
    finalValue: {},
    onChange: p
  }), [C, j] = xt({
    value: s,
    defaultValue: e,
    finalValue: [],
    onChange: u
  }), [k, N] = xt({
    value: o,
    defaultValue: n,
    finalValue: [],
    onChange: d
  }), [L, O] = m.useState(null), T = m.useRef(/* @__PURE__ */ new Set()), $ = m.useRef(/* @__PURE__ */ new Set()), [R, B] = m.useState([]), [z, _] = m.useState({}), D = m.useCallback((K) => {
    x(Lg(w, K, C)), N(ZS(k, K, v)), y(K);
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
    const q = Fs(K, g);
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
    q[K] ? c?.(K) : i?.(K), q[K] && M(K), x(q);
  }, [
    i,
    c,
    w,
    M
  ]), I = m.useCallback((K) => {
    w[K] !== !1 && i?.(K), x({
      ...w,
      [K]: !1
    });
  }, [i, w]), P = m.useCallback((K) => {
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
      const q = Si(K, g);
      N(Array.from(/* @__PURE__ */ new Set([...k, ...q])));
    }
  }, [
    g,
    k,
    v
  ]), ue = m.useCallback((K) => {
    if (v) N(k.filter((q) => q !== K));
    else {
      const q = Si(K, g);
      N(k.filter((Y) => !q.includes(Y)));
    }
  }, [
    g,
    k,
    v
  ]), fe = m.useCallback(() => {
    N(v ? $g(g) : Ag(g));
  }, [g, v]), Ee = m.useCallback(() => {
    N([]);
  }, []), ne = m.useCallback(() => v ? k.map((K) => {
    const q = Fs(K, g);
    return {
      checked: !0,
      indeterminate: !1,
      value: K,
      hasChildren: q ? Array.isArray(q.children) && q.children.length > 0 || !!q.hasChildren : !1
    };
  }) : jl(g, k).result, [
    v,
    k,
    g
  ]), G = m.useCallback((K) => v ? k.includes(K) : YS(K, g, k), [
    v,
    k,
    g
  ]), le = m.useCallback((K) => v ? !1 : JS(K, g, k), [
    v,
    k,
    g
  ]), me = m.useCallback((K) => R.includes(K), [R]), ye = m.useCallback((K) => z[K] || null, [z]), ee = m.useCallback((K) => {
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
    getNodeLoadError: ye,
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
    ye,
    V,
    ee
  ]);
}
function QS(e, t, n) {
  const o = Fs(t, e);
  if (!o || !o.children) return !1;
  function r(s) {
    for (const a of s)
      if (a.value === n || a.children && r(a.children)) return !0;
    return !1;
  }
  return r(o.children);
}
function ek(e, t, n, o) {
  const r = t.getBoundingClientRect(), s = e.clientY - r.top, a = r.height;
  return n ? o ? s < a * 0.5 ? "before" : "inside" : s < a * 0.25 ? "before" : s > a * 0.75 ? "after" : "inside" : s < a * 0.5 ? "before" : "after";
}
const tk = {
  elementProps: {},
  dragHandleProps: void 0
};
function nk({ nodeValue: e, hasChildren: t, isExpanded: n, data: o, onDragDrop: r, dragStateRef: s, allowDrop: a, withDragHandle: i }) {
  const [c, d] = m.useState(!1);
  return m.useEffect(() => {
    if (!i || !c) return;
    const y = () => d(!1);
    return window.addEventListener("mouseup", y), () => window.removeEventListener("mouseup", y);
  }, [i, c]), r ? {
    elementProps: {
      draggable: i ? c : !0,
      onDragStart: (y) => {
        if (i && !c) return;
        y.stopPropagation(), y.dataTransfer.effectAllowed = "move", y.dataTransfer.setData("text/plain", e), s.current.draggedValue = e;
        const w = y.currentTarget, x = w.closest("[role=treeitem]");
        x && x.setAttribute("data-dragging", "true"), requestAnimationFrame(() => {
          w.setAttribute("data-dragging", "true");
        });
      },
      onDragOver: (y) => {
        const w = s.current.draggedValue;
        if (!w || w === e || QS(o, w, e)) return;
        const x = y.currentTarget, C = ek(y, x, t, n);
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
        C && C.removeAttribute("data-drag-over"), s.current.draggedValue = null, s.current.currentDropTarget = null, i && d(!1);
      }
    },
    dragHandleProps: i ? { onMouseDown: () => d(!0) } : void 0
  } : tk;
}
function $f(e, t, n) {
  if (!e || !t) return [];
  const o = n.indexOf(e), r = n.indexOf(t), s = Math.min(o, r), a = Math.max(o, r);
  return n.slice(s, a + 1);
}
function ok(e, t) {
  for (let n = e; n && n !== t; ) {
    if (n.style.display === "none") return !1;
    n = n.parentElement;
  }
  return !0;
}
function lu({ node: e, getStyles: t, rootIndex: n, controller: o, expandOnClick: r, selectOnClick: s, isSubtree: a, level: i = 1, renderNode: c, flatValues: d, allowRangeSelection: u, expandOnSpace: p, checkOnSpace: h, keepMounted: v, onDragDrop: g, allowDrop: y, withDragHandle: w, dragStateRef: x, data: C }) {
  const j = m.useRef(null), k = Array.isArray(e.children) && e.children.length > 0, N = !!e.hasChildren && !k, L = k || N, O = o.isNodeLoading(e.value), T = o.getNodeLoadError(e.value), $ = o.expandedState[e.value] || !1, R = (e.children || []).map((I) => /* @__PURE__ */ l.jsx(lu, {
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
    expandOnSpace: p,
    checkOnSpace: h,
    keepMounted: v,
    onDragDrop: g,
    allowDrop: y,
    withDragHandle: w,
    dragStateRef: x,
    data: C
  }, I.value)), { elementProps: B, dragHandleProps: z } = nk({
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
        const P = Ku(I.currentTarget, "[role=treeitem]");
        P?.setAttribute("data-focus-ring", "true"), P?.focus();
      }
    }
    if (I.nativeEvent.code === "ArrowDown" || I.nativeEvent.code === "ArrowUp") {
      const P = Ku(I.currentTarget, "[data-tree-root]");
      if (!P) return;
      I.stopPropagation(), I.preventDefault();
      const F = Array.from(P.querySelectorAll("[role=treeitem]")).filter((J) => ok(J, P)), H = F.indexOf(I.currentTarget);
      if (H === -1) return;
      const A = I.nativeEvent.code === "ArrowDown" ? H + 1 : H - 1, U = F[A];
      if (U?.setAttribute("data-focus-ring", "true"), U?.focus(), I.shiftKey) {
        const J = F[A];
        J && o.setSelectedState($f(o.anchorNode, J.dataset.value, d));
      }
    }
    I.nativeEvent.code === "Space" && (p && (I.stopPropagation(), I.preventDefault(), o.toggleExpanded(e.value)), h && (I.stopPropagation(), I.preventDefault(), o.isNodeChecked(e.value) ? o.uncheckNode(e.value) : o.checkNode(e.value)));
  }, D = (I) => {
    I.stopPropagation(), u && I.shiftKey && o.anchorNode ? (o.setSelectedState($f(o.anchorNode, e.value, d)), j.current?.focus()) : (r && o.toggleExpanded(e.value), s && o.select(e.value), j.current?.focus());
  }, V = o.selectedState.includes(e.value), M = {
    ...t("label"),
    onClick: D,
    "data-selected": V || void 0,
    "data-value": e.value,
    ...B
  }, E = $ && O && R.length === 0;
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
        expanded: $,
        hasChildren: L,
        isLoading: O,
        loadError: T,
        elementProps: M,
        dragHandleProps: z
      }) : /* @__PURE__ */ l.jsx("div", {
        ...M,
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
      v && R.length > 0 ? /* @__PURE__ */ l.jsx(m.Activity, {
        mode: $ ? "visible" : "hidden",
        children: /* @__PURE__ */ l.jsx(ae, {
          component: "ul",
          role: "group",
          ...t("subtree"),
          "data-level": i,
          children: R
        })
      }) : $ && R.length > 0 && /* @__PURE__ */ l.jsx(ae, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": i,
        children: R
      })
    ]
  });
}
lu.displayName = "@mantine/core/TreeNode";
var Og = {
  root: "m_f698e191",
  subtree: "m_75f3ecf",
  node: "m_f6970eb1",
  label: "m_dc283425",
  flatLine: "m_c03b303c",
  flatLineClosing: "m_bf7448d9"
};
function zg(e) {
  return e.reduce((t, n) => (t.push(n.value), n.children && t.push(...zg(n.children)), t), []);
}
const rk = {
  expandOnClick: !0,
  allowRangeSelection: !0,
  expandOnSpace: !0
}, Fg = We((e, { levelOffset: t }) => ({ root: { "--level-offset": Ht(t) } })), Sl = be((e) => {
  const t = ie("Tree", rk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: c, expandOnClick: d, tree: u, renderNode: p, selectOnClick: h, clearSelectionOnOutsideClick: v, allowRangeSelection: g, expandOnSpace: y, levelOffset: w, checkOnSpace: x, keepMounted: C, onDragDrop: j, allowDrop: k, withDragHandle: N, withLines: L, attributes: O, ref: T, ...$ } = t, R = Dg(), B = u || R, z = m.useRef({
    draggedValue: null,
    currentDropTarget: null
  }), _ = _e({
    name: "Tree",
    classes: Og,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: O,
    vars: i,
    varsResolver: Fg
  }), D = Db(() => v && B.clearSelected()), V = rt(T, D), M = m.useMemo(() => zg(c), [c]);
  m.useEffect(() => {
    B.initialize(c);
  }, [c]);
  const E = c.map((I, P) => /* @__PURE__ */ l.jsx(lu, {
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
  return /* @__PURE__ */ l.jsx(ae, {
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
Sl.displayName = "@mantine/core/Tree";
Sl.classes = Og;
Sl.varsResolver = Fg;
function sk(e) {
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
function _g(e, t) {
  const { created: n = [], changed: o = [], removed: r = [] } = e ?? {}, s = (c) => t ? t.has(c) : !r.includes(c), a = n.find(s) ?? o.find(s), i = a ?? r[0] ?? n[0] ?? o[0];
  return { layerId: i, layerName: i && t?.get(i), canFocus: !!a };
}
function Bg(e, t, n) {
  const { project: o, documentId: r, transaction: s, version: a, actor: i, source: c, recordedAt: d, operation: u } = e, p = sk(u);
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
    ..._g(e, n),
    canUndo: t && i.kind === "agent" && (p === "applied" || p === "batchApplied")
  };
}
function ak(e, t) {
  return [t, ...e.filter(
    (n) => n.transaction !== t.transaction || n.documentId !== t.documentId || n.project !== t.project
  ).slice(0, 49)];
}
function ik(e, t, n) {
  const o = e.slice().reverse();
  if (t === n) return o;
  const r = [];
  for (const s of n) {
    if (t.includes(s) || o.some((a) => a.project === s.project && a.documentId === s.documentId && a.transaction === s.transaction)) break;
    r.push(s);
  }
  return r.concat(o).slice(0, 50);
}
function lk(e, t, n) {
  const o = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
  return e.map((a) => {
    const i = Bg(a, !o.has(a.project), n?.(a));
    i.projectName = t.get(a.project), o.add(a.project);
    const c = r.get(a.project) ?? /* @__PURE__ */ new Set();
    if (i.layerId && c.has(i.layerId) && (i.canFocus = !1), (a.operation === "undo" || a.operation === "redo") && s.add(a.project), !s.has(a.project)) for (const d of a.removed) c.add(d);
    return r.set(a.project, c), i;
  });
}
function ck(e, t, n, o, r) {
  const s = e.filter((d) => d.project === t && d.documentId === n), a = new Map(s.map((d) => [d.transaction, d])), i = o?.sequence ?? 0, c = s.filter((d) => d.sequence > i).map((d, u) => Bg(d, u === 0, r));
  if (o)
    for (let d = o.entries.length - 1; d >= 0 && c.length < 50; d--) {
      const u = o.entries[d], { transaction: p, position: h, actor: v, kind: g, recordedAt: y, operation: w, outcome: x } = u, C = a.get(p), j = c.length === 0;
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
        ..._g(x ?? C, r),
        canUndo: j && o.sequence === void 0 ? void 0 : j && v.kind === "agent" && (g === "applied" || g === "batchApplied")
      });
    }
  return c;
}
function dk(e) {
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
function Df(e) {
  return !e.includes("'") && !/[\r\n]/.test(e) ? `'${e}'` : JSON.stringify(e);
}
function Vg(e) {
  const t = ["mcp", "--workspace", e.workspace], n = JSON.stringify(
    { mcpServers: { assemblash: { command: e.executable, args: t } } },
    null,
    2
  ), o = [
    "[mcp_servers.assemblash]",
    `command = ${Df(e.executable)}`,
    `args = [${t.map(Df).join(", ")}]`
  ].join(`
`);
  return [
    { id: "json", title: f("agents.jsonTitle"), hint: f("agents.jsonHint"), text: n },
    { id: "codex", title: f("agents.codexTitle"), hint: f("agents.codexHint"), text: o },
    { id: "url", title: f("agents.urlTitle"), hint: f("agents.urlHint"), text: e.mcpUrl }
  ];
}
async function Hg(e) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(e);
    return;
  }
  const t = document.createElement("textarea");
  t.value = e, t.setAttribute("readonly", ""), t.style.position = "fixed", t.style.opacity = "0", document.body.append(t), t.select();
  const n = document.execCommand("copy");
  if (t.remove(), !n) throw new Error(f("agents.copyRefused"));
}
function uk({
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
  const i = n === null ? [] : Vg(n);
  return /* @__PURE__ */ l.jsxs(
    ft,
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
        /* @__PURE__ */ l.jsx(Fo, { align: "center", justify: "between", gap: "3", mb: "md", children: /* @__PURE__ */ l.jsxs("div", { children: [
          /* @__PURE__ */ l.jsx(X, { component: "p", size: "xs", fw: 600, mb: 4, style: { letterSpacing: "0.08em" }, children: f("agents.protocol") }),
          /* @__PURE__ */ l.jsx(sf, { order: 2, size: "h2", m: 0, children: f("agents.dialogTitle") })
        ] }) }),
        /* @__PURE__ */ l.jsx(X, { component: "p", size: "sm", c: "dimmed", mb: "sm", children: f("agents.introLocal") }),
        /* @__PURE__ */ l.jsx(X, { component: "p", size: "sm", c: "dimmed", mb: "md", children: f("agents.introConfig") }),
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
          /* @__PURE__ */ l.jsxs(Fo, { align: "center", justify: "between", gap: "md", my: "sm", children: [
            /* @__PURE__ */ l.jsx(sf, { order: 3, size: "h4", m: 0, children: c.title }),
            /* @__PURE__ */ l.jsxs(
              re,
              {
                size: "xs",
                variant: "light",
                className: "agent-copy",
                onClick: () => {
                  Hg(c.text).then(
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
          /* @__PURE__ */ l.jsx(X, { component: "p", size: "xs", c: "dimmed", mb: "xs", children: c.hint }),
          /* @__PURE__ */ l.jsx("pre", { className: "agents-config", children: /* @__PURE__ */ l.jsx("code", { children: c.text }) })
        ] }, c.id)) }),
        /* @__PURE__ */ l.jsx(Fo, { justify: "flex-end", gap: "md", mt: "lg", children: /* @__PURE__ */ l.jsx(re, { id: "agents-done", onClick: () => s(!1), children: f("common.done") }) })
      ]
    }
  );
}
function fk(e) {
  const t = document.createElement("div");
  t.dataset.island = "agents", document.body.append(t);
  const n = { current: null };
  Ue("agents", t, /* @__PURE__ */ l.jsx(uk, { host: e, controller: n }));
  async function o() {
    try {
      const s = await ui();
      n.current?.(s);
    } catch (s) {
      const a = s instanceof Me ? s.message : String(s);
      e.say(f("agents.openError", { error: a }), "error");
      return;
    }
  }
  async function r() {
    try {
      const a = Vg(await ui()).find((i) => i.id === "json");
      await Hg(a.text), e.say(f("agents.copied", { title: f("home.mcpConfig") }));
    } catch (s) {
      e.say(f("agents.copyError", { error: String(s) }), "error");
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
function qg(e) {
  return e === "jpeg" ? "jpg" : e;
}
const Of = "original", Aa = 90, ei = "raster", ti = "canvas", zf = 25.4 / 72, La = 0.1, pk = [
  { id: "raster", label: "export.pdfModeRaster", detail: "export.pdfModeRasterDetail", icon: "ph-image" },
  { id: "vector", label: "export.pdfModeVector", detail: "export.pdfModeVectorDetail", icon: "ph-bezier-curve" }
], hk = [
  { id: "canvas", label: "export.pageSizeCanvas", icon: "ph-frame-corners" },
  { id: "a4", label: "export.pageSizeA4", icon: "ph-file" },
  { id: "a3", label: "export.pageSizeA3", icon: "ph-files" },
  { id: "letter", label: "export.pageSizeLetter", icon: "ph-file-text" }
], mk = {
  a4: [210, 297],
  a3: [297, 420],
  letter: [215.9, 279.4]
};
function ec(e, t) {
  const n = e.canvas.width, o = e.canvas.height, r = n > o;
  if (t === "canvas") {
    const y = n * zf, w = o * zf;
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
  const [s, a] = mk[t], i = r ? a : s, c = r ? s : a;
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
  const d = Math.min(i / n, c / o), u = n * d, p = o * d, h = Math.max(0, (i - u) / 2), v = Math.max(0, (c - p) / 2), g = h >= La || v >= La;
  return {
    pageSize: t,
    pageWidthMm: i,
    pageHeightMm: c,
    artworkWidthMm: u,
    artworkHeightMm: p,
    padXMm: g && h >= La ? h : 0,
    padYMm: g && v >= La ? v : 0,
    hasPadding: g,
    landscape: r
  };
}
function gk(e) {
  return Math.round(e * 10) / 10;
}
const vk = /^page\s+(\d+)(?:,\s*layer\s+([^:]+))?:\s*rasterized effect\s*\((.+)\)$/;
function yk(e) {
  if (!e || e.length === 0) return [];
  const t = [];
  for (const n of e) {
    if (n.code !== "pdfVectorFallback") continue;
    const o = vk.exec(n.message.trim()), r = o ? Number(o[1]) : null, s = o?.[2]?.trim() || null, a = n.layerId ?? s, i = o?.[3]?.trim() || null, c = n.project ?? null;
    t.push({ page: r, layerId: a, project: c, reason: i, message: n.message });
  }
  return t;
}
function Ff(e) {
  const t = e.canvas.bleed;
  return t ? [t.top, t.right, t.bottom, t.left].some((n) => typeof n == "number" && n > 0) : !1;
}
function bk(e, t) {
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
        pdfMode: e.pdfMode ?? ei,
        pageSize: e.pageSize ?? ti
      };
      return e.pageSet && (n.pages = e.pageSet), n;
    }
  }
}
function xk(e, t, n, o, r = !1) {
  if (e === "svg" && !r)
    return {
      url: Ob(t, Te(n)),
      filename: `${o}.svg`
    };
  const s = qg(e);
  return { url: fi(t, o, s), filename: `${o}.${s}` };
}
const tc = [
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
], wk = 60;
function jk(e) {
  return !e || e.pages.length === 0 ? null : {
    named: zb(e),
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
function Sk(e, t) {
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
function $a(e) {
  const t = [...new Set(e)].sort((o, r) => o - r), n = [];
  for (let o = 0; o < t.length; o += 1) {
    const r = t[o];
    for (; t[o + 1] === t[o] + 1; ) o += 1;
    const s = t[o];
    n.push(r === s ? `${r}` : `${r}-${s}`);
  }
  return n.join(",");
}
function _f(e, t) {
  return e.filter((n) => t.has(n.id)).map((n) => n.number);
}
function kk(e, t, n) {
  return e === "auto" ? t ? "all" : "this" : e === "set" ? t && n ? "set" : t ? "all" : "this" : e;
}
function Ck(e, t, n, o) {
  return t === "all" ? [...e] : t === "selected" ? e.filter((r) => o.has(r.id)) : e.filter((r) => r.id === n);
}
function Ek(e, t) {
  return new Set(e.filter((n) => t.has(n.id)).map((n) => n.id));
}
function Bf(e, t) {
  return t === null || e.length === 0 ? 1 : t / Math.max(...e.map((n) => Math.max(n.width, n.height)));
}
function Da(e, t) {
  return {
    width: Math.max(1, Math.round(e.width * t)),
    height: Math.max(1, Math.round(e.height * t))
  };
}
function Nk(e) {
  return e.some((t) => t.width !== e[0].width || t.height !== e[0].height);
}
function Wg(e, t) {
  const n = String(t.at(-1)?.number ?? 0).length;
  return e.slice(0, wk - 1 - n);
}
function Pk(e, t, n) {
  const o = String(t.at(-1)?.number ?? 0).length, r = Wg(e, t);
  return t.map((s) => `${r}-${String(s.number).padStart(o, "0")}.${n}`);
}
function Tk(e, t, n) {
  const o = e.pages.map((r) => r.id);
  return e.named ? {
    pageIds: t.map((r) => r.id),
    expectedPages: o,
    ...!n && t.length > 1 ? { separateFiles: !0 } : {}
  } : { expectedPages: o };
}
const Rk = 144;
function Mk(e, t) {
  switch (e.kind) {
    case "empty":
      return f("export.rangeEmpty");
    case "notANumber":
      return f("export.rangeNotANumber", { value: e.value || "?" });
    case "reversed":
      return f("export.rangeReversed", { value: e.value });
    case "outOfRange":
      return f("export.rangeOutOfRange", { value: e.value, count: ve(t) });
  }
}
function Ik({ text: e, retry: t }) {
  return /* @__PURE__ */ l.jsx(ia, { id: "export-pages-error", color: "red", role: "alert", children: /* @__PURE__ */ l.jsxs(je, { justify: "space-between", gap: "sm", children: [
    /* @__PURE__ */ l.jsx(X, { size: "sm", children: e }),
    /* @__PURE__ */ l.jsx(re, { type: "button", size: "compact-sm", variant: "default", onClick: t, children: f("export.pagesRetry") })
  ] }) });
}
function Ak(e) {
  const { pages: t, scope: n, selected: o } = e;
  return /* @__PURE__ */ l.jsxs(pe, { gap: "xs", children: [
    /* @__PURE__ */ l.jsx(X, { fw: 600, children: f("export.pages") }),
    /* @__PURE__ */ l.jsx(je, { id: "export-pages", role: "radiogroup", "aria-label": f("export.pages"), grow: !0, gap: "xs", onKeyDown: e.onKeyDown, children: e.options.map((r) => /* @__PURE__ */ l.jsx(
      Qt,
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
            label: f("export.range"),
            placeholder: `1-${t.length}`,
            value: e.range,
            error: e.problem ? Mk(e.problem, t.length) : null,
            autoComplete: "off",
            onChange: (r) => e.onRange(r.currentTarget.value),
            style: { flex: "1 1 14rem" }
          }
        ),
        /* @__PURE__ */ l.jsx(X, { id: "export-selected-count", size: "sm", "aria-live": "polite", "data-count": o.size, children: Ke("export.selectedCount", o.size, { total: ve(t.length) }) })
      ] }),
      /* @__PURE__ */ l.jsx("div", { id: "export-page-list", role: "group", "aria-label": f("export.pagesSelected"), className: "export-page-list", children: t.map((r) => {
        const s = f("pages.pageName", { index: ve(r.number) }), a = Math.min(1, Rk / Math.max(r.width, r.height));
        return /* @__PURE__ */ l.jsxs("label", { className: "export-page", "data-page-id": r.id, "data-checked": o.has(r.id), children: [
          /* @__PURE__ */ l.jsx("span", { className: "export-page-image", children: /* @__PURE__ */ l.jsx("img", { loading: "lazy", decoding: "async", alt: "", src: Ko(e.project, r.version, a, { pageId: r.id, encode: "fast" }) }) }),
          /* @__PURE__ */ l.jsx(
            jn,
            {
              size: "xs",
              checked: o.has(r.id),
              label: ve(r.number),
              "aria-label": s,
              onChange: (i) => e.onToggle(r.id, i.currentTarget.checked)
            }
          )
        ] }, r.id);
      }) })
    ] }) : null
  ] });
}
const Lk = {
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
function Vf(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function so(e, t = "?") {
  return typeof e == "string" && e.length > 0 ? e : t;
}
function Hf(e) {
  return typeof e == "number" ? ve(e) : "?";
}
function Kg(e) {
  const t = Lk[e.code];
  if (t) return f(t);
  const n = Vf(e.details);
  switch (e.code) {
    case "pageSetNotFound":
      return f("refusals.pageSetNotFound", { set: so(n.name) });
    case "pageSetMalformed":
      return f("refusals.pageSetMalformed", { set: so(n.set) });
    case "pageSetMemberMissing": {
      const r = (Array.isArray(n.missing) ? n.missing : []).map((s) => so(Vf(s).name)).join(", ");
      return f("refusals.pageSetMemberMissing", { set: so(n.set), names: r || "?" });
    }
    case "pageSetLoop": {
      const o = Array.isArray(n.chain) ? n.chain.map((r) => so(r)) : [];
      return f("refusals.pageSetLoop", { set: o[0] ?? "?", chain: o.join(" → ") || "?" });
    }
    case "pageSetDuplicatePage": {
      const o = (r) => typeof r == "number" ? String(r + 1) : "?";
      return f("refusals.pageSetDuplicatePage", {
        set: so(n.set),
        project: so(n.project),
        first: o(n.first),
        second: o(n.second)
      });
    }
    case "projectNameNotFree":
      return f(
        n.reason === "unfinishedCopy" ? "refusals.projectNameUnfinishedCopy" : n.reason === "claimed" ? "refusals.projectNameClaimed" : "refusals.projectNameLeftovers",
        { project: so(n.id) }
      );
    case "exportPageLimitExceeded":
    case "pdfPageLimitExceeded":
      return f("refusals.exportPageLimit", { count: Hf(n.pages), limit: Hf(n.limit) });
    case "exportPixelLimitExceeded":
    case "pdfPixelLimitExceeded":
      return f("refusals.exportPixelLimit");
    default:
      return null;
  }
}
const $k = 4294967295, Dk = 65535, Ok = 33, Tc = 30, Rc = 46, zk = Uint32Array.from({ length: 256 }, (e, t) => {
  let n = t;
  for (let o = 0; o < 8; o += 1) n = n & 1 ? n >>> 1 ^ 3988292384 : n >>> 1;
  return n >>> 0;
});
function Fk(e) {
  let t = 4294967295;
  for (let n = 0; n < e.length; n += 1)
    t = zk[(t ^ e[n]) & 255] ^ t >>> 8;
  return (t ^ 4294967295) >>> 0;
}
function _k(e) {
  return e.reduce(
    (t, n) => t + Tc + Rc + 2 * n.name.length + n.data.size,
    22
  );
}
async function Bk(e) {
  if (_k(e) > $k || e.length > Dk)
    throw new RangeError("the files are too large for one ZIP");
  const t = [], n = [];
  let o = 0, r = 0;
  for (const a of e) {
    const i = new TextEncoder().encode(a.name), c = Fk(new Uint8Array(await a.data.arrayBuffer())), d = (h, v) => {
      h.setUint16(v, 20, !0), h.setUint16(v + 8, Ok, !0), h.setUint32(v + 10, c, !0), h.setUint32(v + 14, a.data.size, !0), h.setUint32(v + 18, a.data.size, !0), h.setUint16(v + 22, i.length, !0);
    }, u = new DataView(new ArrayBuffer(Tc));
    u.setUint32(0, 67324752, !0), d(u, 4), t.push(u.buffer, i, a.data);
    const p = new DataView(new ArrayBuffer(Rc));
    p.setUint32(0, 33639248, !0), p.setUint16(4, 20, !0), d(p, 6), p.setUint32(42, o, !0), n.push(p.buffer, i), o += Tc + i.length + a.data.size, r += Rc + i.length;
  }
  const s = new DataView(new ArrayBuffer(22));
  return s.setUint32(0, 101010256, !0), s.setUint16(8, e.length, !0), s.setUint16(10, e.length, !0), s.setUint32(12, r, !0), s.setUint32(16, o, !0), new Blob([...t, ...n, s.buffer], { type: "application/zip" });
}
const Vk = 0.5;
function gs(e, t = !1) {
  return {
    textAlign: "left",
    cursor: t ? "not-allowed" : "pointer",
    // A disabled choice must look disabled, not only act disabled (1.17.0).
    // The same factor applies in both themes: it dims the label and the box.
    opacity: t ? Vk : 1,
    ...e ? {
      backgroundColor: "var(--color-accent-soft)",
      color: "var(--color-ink)",
      borderColor: "var(--color-accent)",
      boxShadow: "inset 3px 0 var(--color-accent)"
    } : {}
  };
}
function Hk(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function nc(e) {
  return e.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "assemblash-export";
}
function Uk(e) {
  return e < 1024 ? f("export.bytes", { count: ve(e) }) : e < 1024 * 1024 ? `${ve(Math.round(e / 102.4) / 10)} KB` : `${ve(Math.round(e / (1024 * 1024) * 10) / 10)} MB`;
}
function vs(e) {
  return Ug.find((t) => t.id === e)?.label ?? e.toUpperCase();
}
function Uf(e) {
  return e instanceof Me ? Kg(e) ?? `${e.message} (${e.code})` : f("errors.unexpected", { message: String(e) });
}
function Pt(e) {
  return ve(gk(e));
}
function qk(e) {
  if (e.page !== null && e.reason !== null) {
    const t = ve(e.page);
    return e.project && e.layerId ? f("export.vectorFallbackPageProjectLayer", {
      page: t,
      project: e.project,
      layer: e.layerId,
      reason: e.reason
    }) : e.layerId ? f("export.vectorFallbackPageLayer", { page: t, layer: e.layerId, reason: e.reason }) : e.project ? f("export.vectorFallbackPageProject", { page: t, project: e.project, reason: e.reason }) : f("export.vectorFallbackPage", { page: t, reason: e.reason });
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
const qf = 3;
function Wk({ layout: e, page: t, note: n }) {
  const i = e.pageWidthMm > 0 && e.pageHeightMm > 0 ? Math.min(44 / e.pageWidthMm, 36 / e.pageHeightMm) : 1, c = Math.max(4, e.pageWidthMm * i), d = Math.max(4, e.pageHeightMm * i), u = (52 - c) / 2, p = (44 - d) / 2, h = Math.max(2, e.artworkWidthMm * i), v = Math.max(2, e.artworkHeightMm * i), g = (52 - h) / 2, y = (44 - v) / 2, w = e.pageSize === "canvas" ? f("export.pagePreviewCanvasSize", {
    width: Pt(e.pageWidthMm),
    height: Pt(e.pageHeightMm),
    ptWidth: ve(t.width),
    ptHeight: ve(t.height)
  }) : f("export.pagePreviewSize", {
    width: Pt(e.pageWidthMm),
    height: Pt(e.pageHeightMm)
  }), x = e.hasPadding ? e.padYMm > 0 ? f("export.pagePreviewPadVertical", {
    width: Pt(e.artworkWidthMm),
    height: Pt(e.artworkHeightMm),
    pad: Pt(e.padYMm)
  }) : f("export.pagePreviewPadHorizontal", {
    width: Pt(e.artworkWidthMm),
    height: Pt(e.artworkHeightMm),
    pad: Pt(e.padXMm)
  }) : f("export.pagePreviewExact");
  return /* @__PURE__ */ l.jsx(Qt, { id: "export-page-preview", "data-has-padding": e.hasPadding ? "true" : "false", withBorder: !0, p: "xs", style: {
    backgroundColor: "var(--color-surface-subtle)",
    color: "var(--color-ink)",
    borderColor: "var(--color-line)"
  }, children: /* @__PURE__ */ l.jsxs(je, { gap: "sm", align: "center", wrap: "nowrap", children: [
    /* @__PURE__ */ l.jsxs("svg", { width: 52, height: 44, viewBox: "0 0 52 44", role: "img", "aria-label": f("export.pagePreviewAlt"), style: { flexShrink: 0 }, children: [
      /* @__PURE__ */ l.jsx("rect", { x: u, y: p, width: c, height: d, fill: "#ffffff", stroke: "var(--color-line-strong)", strokeWidth: 1, rx: 1 }),
      /* @__PURE__ */ l.jsx("rect", { x: g, y, width: h, height: v, fill: "var(--color-accent-soft)", stroke: "var(--color-accent)", strokeWidth: 1 })
    ] }),
    /* @__PURE__ */ l.jsxs(pe, { gap: 2, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ l.jsx(X, { id: "export-page-size-mm", size: "sm", fw: 600, children: w }),
      /* @__PURE__ */ l.jsx(X, { id: "export-page-padding", size: "xs", children: x }),
      n ? /* @__PURE__ */ l.jsx(X, { id: "export-page-mixed", size: "xs", children: n }) : null
    ] })
  ] }) });
}
function Kk({ host: e, controller: t }) {
  const [n, o] = m.useState("png"), [r, s] = m.useState(Of), [a, i] = m.useState(Aa), [c, d] = m.useState(!1), [u, p] = m.useState("auto"), [h, v] = m.useState({ status: "loading" }), [g, y] = m.useState(null), [w, x] = m.useState(/* @__PURE__ */ new Set()), [C, j] = m.useState(""), [k, N] = m.useState(null), [L, O] = m.useState(ei), [T, $] = m.useState(ti), [R, B] = m.useState("assemblash-export"), [z, _] = m.useState(null), [D, V] = m.useState([]), [M, E] = m.useState(null), [I, P] = m.useState(!1), [F, H] = m.useState(!1), [A, U] = m.useState(null), [J, te] = m.useState(null);
  Ae();
  const se = m.useRef(null), ue = m.useRef(0), fe = m.useRef(0), Ee = e.document(), ne = e.pageSet(), G = n === "pdf", le = n === "svg" || G && L === "vector", me = tc.find((W) => W.id === r) ?? tc[0], ye = h.status === "ready" ? h.list : null, ee = ye !== null && ye.pages.length > 1, K = kk(u, G, ne !== null), q = K === "set" && ne !== null, Y = q || !ye ? null : ee ? Ck(ye.pages, K === "set" ? "all" : K, g, w) : [...ye.pages], oe = Y?.[0] ?? (Ee ? { width: Ee.canvas.width, height: Ee.canvas.height } : null), Ne = oe ? { canvas: { width: oe.width, height: oe.height } } : null, Oe = Y !== null && Nk(Y), we = Y ? Y.some((W) => W.bleed) || !ee && Ee !== null && Ff(Ee) : Ee !== null && Ff(Ee), ke = !G && Y !== null && Y.length > 1, st = G && Ne ? ec(Ne, T) : null, Be = ee && K === "selected" ? k ?? (w.size === 0 ? { kind: "empty", value: "" } : null) : null, Se = h.status !== "ready" || Be !== null || Y !== null && Y.length === 0;
  function kt(W) {
    const xe = Y?.length ? Y : oe ? [oe] : [];
    return le ? 1 : Bf(xe, W);
  }
  function ze() {
    se.current && URL.revokeObjectURL(se.current), se.current = null, te(null), E(null), _(null), V([]);
  }
  function et() {
    ue.current += 1, P(!1), ze();
  }
  async function Sn(W, xe, Fe) {
    fe.current += 1;
    const $n = fe.current;
    v({ status: "loading" });
    try {
      const Q = jk(await eh(W));
      if ($n !== fe.current) return;
      const ce = Q?.pages ?? [], pt = e.document()?.id, Zt = ce.find((Ve) => Ve.id === xe) ?? ce.find((Ve) => Ve.id === pt) ?? ce[0] ?? null, Le = Ek(ce, Fe);
      y(Zt?.id ?? null), x(Le), j($a(_f(ce, Le))), N(null), v({ status: "ready", list: Q });
    } catch (Q) {
      $n === fe.current && v({ status: "failed", text: Uf(Q) });
    }
  }
  function Dt(W) {
    W !== K && (et(), p(W), W === "selected" && ye && w.size === 0 && g && dn(/* @__PURE__ */ new Set([g])));
  }
  function dn(W) {
    x(W), j(ye ? $a(_f(ye.pages, W)) : ""), N(null);
  }
  function Ot(W, xe) {
    et();
    const Fe = new Set(w);
    xe ? Fe.add(W) : Fe.delete(W), dn(Fe);
  }
  function oo(W) {
    if (et(), j(W), !ye) return;
    const xe = Sk(W, ye.pages.length);
    N(xe.ok ? null : xe.problem), xe.ok ? x(new Set(xe.numbers.map((Fe) => ye.pages[Fe - 1].id))) : xe.problem.kind === "empty" && x(/* @__PURE__ */ new Set());
  }
  function ro() {
    if (!oe || !Ne) return f("export.noProject");
    if (h.status === "loading") return f("export.pagesLoading");
    if (h.status === "failed") return "";
    if (q && ne)
      return L === "vector" ? f("export.pageSetVectorSummary", { count: ve(ne.count), set: ne.set }) : f("export.pageSetSummary", { count: ve(ne.count), set: ne.set });
    if (Be || Y && Y.length === 0) return f("export.noPages");
    if (ke && Y) {
      const Le = Pk(nc(R), Y, qg(n)), Ve = Le.length > qf ? `${Le.slice(0, qf - 1).join(", ")} … ${Le.at(-1)}` : Le.join(", ");
      return `${Ke("export.batchSummary", Le.length, { format: vs(n), pages: $a(Y.map((Xe) => Xe.number)) })} ${Ve}`;
    }
    const W = Da(oe, kt(me.longEdge)), xe = `${ve(W.width)} × ${ve(W.height)}`;
    if (n === "svg") return `${xe} · ${f("export.svgSummary")}`;
    if (!G) return `${xe} · ${f("export.imageSummary", { format: vs(n) })}`;
    const Fe = ec(Ne, T), $n = Pt(Fe.pageWidthMm), Q = Pt(Fe.pageHeightMm), ce = L === "vector" ? f("export.vectorPdfSummary", { width: $n, height: Q }) : f("export.rasterPdfSummary", { pixels: xe, width: $n, height: Q }), pt = Y ?? null;
    return pt ? `${ee ? Ke("export.pdfPagesNumbered", pt.length, { pages: $a(pt.map((Le) => Le.number)) }) : Ke("export.pdfPages", pt.length)} · ${ce}` : ce;
  }
  m.useEffect(() => {
    const W = () => {
      const xe = e.document(), Fe = e.project();
      if (!xe || !Fe) {
        e.say(f("export.projectRequired"), "error");
        return;
      }
      et(), B(nc(xe.name ?? Fe)), o("png"), s(Of), i(Aa), d(!1), p("auto"), O(ei), $(ti), U(Fe), H(!0), Sn(Fe, xe.id, /* @__PURE__ */ new Set());
    };
    return t.current = W, window.addEventListener("assemblash:export-open", W), () => {
      window.removeEventListener("assemblash:export-open", W), t.current = null, se.current && URL.revokeObjectURL(se.current);
    };
  }, [t, e]);
  function at(W) {
    W !== n && (et(), o(W), W === "pdf" && s("original"));
  }
  async function Jt(W) {
    if (W.preventDefault(), I || Se || !W.currentTarget.reportValidity()) return;
    const xe = e.document();
    if (!A || !xe || !oe) return;
    if (e.project() !== A) {
      Ln();
      return;
    }
    const Fe = kt(me.longEdge), $n = Da(oe, Fe), Q = vs(n), ce = nc(R);
    B(ce);
    const pt = ke && Y ? Wg(ce, Y) : ce, Zt = {
      ...bk({
        format: n,
        quality: a,
        pageSet: q && ne ? ne.set : null,
        pdfMode: L,
        pageSize: T
      }),
      ...G && c && we ? { print: !0 } : {},
      ...ye && Y ? Tk(ye, Y, G) : {}
    }, Le = n === "svg" && !ye?.named;
    n === "svg" && (Zt.format = "svg");
    const Ve = xk(n, A, xe, pt, !Le);
    et();
    const Xe = ue.current, qe = () => Xe !== ue.current;
    P(!0), await e.guard(f("export.openButton"), async () => {
      if (!qe())
        try {
          const Pe = Le ? { path: "", ...$n, bytes: 0 } : await Fb(A, pt, Fe, Zt), Ge = Pe.files && Pe.files.length > 1 ? Pe.files : null, zt = Ge ? Ge.length : G && Pe.pages !== void 0 ? Pe.pages : null;
          if (zt !== null ? e.say(Ke("export.exportedCount", zt, { format: Q })) : Le || e.say(f("export.exported", { width: ve(Pe.width), height: ve(Pe.height), format: Q })), qe()) return;
          let un, mr = Ve.filename;
          if (Ge) {
            const gr = [];
            for (const _l of Ge) {
              const Ta = _l.path.slice(_l.path.lastIndexOf("/") + 1), Uu = Ta.lastIndexOf(".");
              if (gr.push({ name: Ta, data: await pi(fi(A, Ta.slice(0, Uu), Ta.slice(Uu + 1)), _l) }), qe()) return;
            }
            un = await Bk(gr), mr = `${pt}.zip`;
          } else
            un = Le ? await Hi(Ve.url) : await pi(Ve.url, Pe);
          if (qe()) return;
          se.current = URL.createObjectURL(un), te({ url: se.current, filename: mr }), V(yk(Pe.warnings).map((gr) => (
            // Only a page set has pages of more than one project.
            q || gr.project !== A ? gr : { ...gr, project: null }
          )));
          const Fl = Uk(Le || Ge ? un.size : Pe.bytes);
          E(Ge ? Ke("export.readyFiles", Ge.length, { format: Q, size: Fl }) : zt !== null ? Ke("export.readyCount", zt, { format: Q, size: Fl }) : `${ve(Pe.width)} × ${ve(Pe.height)} ${f("export.ready", { format: Q, size: Fl })}`), Le && e.say(f("export.exported", { width: ve(Pe.width), height: ve(Pe.height), format: Q }));
        } catch (Pe) {
          throw qe() || (_({ code: Pe instanceof Me ? Pe.code : "unexpected", text: Uf(Pe) }), Pe instanceof Me && (Pe.code === "pageListChanged" || Pe.code === "noSuchPage") && await Sn(A, g, w)), Pe;
        }
    }), qe() || P(!1);
  }
  const Io = q && ne ? ne.count : Y?.length ?? 1, hr = I ? Io > 1 ? f("export.renderingPages", { count: ve(Io) }) : f("export.renderingSize", (() => {
    const W = oe ? Da(oe, kt(me.longEdge)) : { width: 0, height: 0 };
    return { width: ve(W.width), height: ve(W.height) };
  })()) : M ?? ro(), Ao = ee && ye ? [
    { id: "this", icon: "ph-file", label: f("export.pagesCurrent", { page: ve(ye.pages.find((W) => W.id === g)?.number ?? 1) }) },
    { id: "selected", icon: "ph-check-square", label: f("export.pagesSelected") },
    { id: "all", icon: "ph-files", label: Ke("export.pagesAll", ye.pages.length) }
  ] : [{ id: "this", icon: "ph-file", label: f("export.pagesThis") }];
  G && ne && Ao.push({ id: "set", icon: "ph-stack", label: f("export.pagesSet", { count: ve(ne.count), set: ne.set }) });
  const Ln = () => {
    fe.current += 1, H(!1), et();
  };
  return /* @__PURE__ */ l.jsx(ft, { id: "export-dialog", "data-state": F ? "open" : "closed", opened: F, onClose: Ln, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, children: /* @__PURE__ */ l.jsx("div", { className: "export-mantine-root", children: /* @__PURE__ */ l.jsx("form", { id: "export-form", onSubmit: (W) => {
    Jt(W);
  }, children: /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
    /* @__PURE__ */ l.jsxs(je, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: f("export.eyebrow") }),
        /* @__PURE__ */ l.jsx(X, { component: "h2", fw: 700, size: "lg", children: f("export.title") })
      ] }),
      /* @__PURE__ */ l.jsx(re, { type: "button", variant: "subtle", "aria-label": f("common.close"), onClick: Ln, children: "×" })
    ] }),
    /* @__PURE__ */ l.jsxs(pe, { gap: "xs", children: [
      /* @__PURE__ */ l.jsxs(je, { gap: "xs", role: "group", "aria-label": f("export.presets"), id: "export-presets", children: [
        /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: f("export.presets") }),
        [
          ["png", "original", f("export.original")],
          ["jpeg", "2k", "2K"],
          ["png", "4k", "4K"],
          ["pdf", "original", f("export.original")]
        ].map(([W, xe, Fe]) => /* @__PURE__ */ l.jsxs(
          re,
          {
            "data-preset": W + "-" + xe,
            type: "button",
            size: "compact-xs",
            disabled: I,
            variant: "light",
            onClick: () => {
              at(W), s(xe), i(Aa), d(!1), u === "set" && p("auto"), O(ei), $(ti), et();
            },
            children: [
              vs(W),
              " · ",
              Fe
            ]
          },
          W + xe
        ))
      ] }),
      /* @__PURE__ */ l.jsx(X, { fw: 600, children: f("export.format") }),
      /* @__PURE__ */ l.jsx(Hn, { id: "export-formats", role: "radiogroup", "aria-label": f("export.format"), cols: { base: 2, xs: 3, md: 5 }, spacing: "xs", onKeyDown: ys, children: Ug.map((W) => /* @__PURE__ */ l.jsx(Qt, { component: "button", type: "button", "data-format": W.id, role: "radio", "aria-checked": n === W.id, withBorder: !0, p: "xs", style: gs(n === W.id), onClick: () => at(W.id), children: /* @__PURE__ */ l.jsxs(pe, { gap: 4, children: [
        /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx("b", { children: W.label })
        ] }),
        /* @__PURE__ */ l.jsx(X, { size: "xs", children: f(W.detail) })
      ] }) }, W.id)) })
    ] }),
    F && h.status === "failed" && A ? /* @__PURE__ */ l.jsx(Ik, { text: h.text, retry: () => {
      et(), Sn(A, g ?? Ee?.id ?? null, w);
    } }) : null,
    F && A && Ao.length > 1 ? /* @__PURE__ */ l.jsx(
      Ak,
      {
        project: A,
        pages: ye?.pages ?? [],
        options: Ao,
        scope: ee || K === "set" ? K : "this",
        selected: w,
        range: C,
        problem: Be,
        choiceStyle: gs,
        onKeyDown: ys,
        onScope: Dt,
        onToggle: Ot,
        onRange: oo
      }
    ) : null,
    n === "pdf" ? /* @__PURE__ */ l.jsxs(pe, { gap: "xs", children: [
      /* @__PURE__ */ l.jsx(X, { fw: 600, children: f("export.pdfMode") }),
      /* @__PURE__ */ l.jsx(Hn, { id: "export-pdf-mode", role: "radiogroup", "aria-label": f("export.pdfMode"), cols: 2, spacing: "xs", onKeyDown: ys, children: pk.map((W) => /* @__PURE__ */ l.jsx(Qt, { component: "button", type: "button", "data-pdf-mode": W.id, role: "radio", "aria-checked": L === W.id, withBorder: !0, p: "xs", style: gs(L === W.id), onClick: () => {
        et(), O(W.id);
      }, children: /* @__PURE__ */ l.jsxs(pe, { gap: 4, children: [
        /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx("b", { children: f(W.label) })
        ] }),
        /* @__PURE__ */ l.jsx(X, { size: "xs", children: f(W.detail) })
      ] }) }, W.id)) })
    ] }) : null,
    n === "pdf" ? /* @__PURE__ */ l.jsxs(pe, { gap: "xs", children: [
      /* @__PURE__ */ l.jsx(X, { fw: 600, children: f("export.pageSize") }),
      /* @__PURE__ */ l.jsx(Hn, { id: "export-page-size", role: "radiogroup", "aria-label": f("export.pageSize"), cols: { base: 2, xs: 4 }, spacing: "xs", onKeyDown: ys, children: hk.map((W) => {
        const xe = Ne ? ec(Ne, W.id) : null;
        return /* @__PURE__ */ l.jsx(Qt, { component: "button", type: "button", "data-page-size": W.id, role: "radio", "aria-checked": T === W.id, withBorder: !0, p: "xs", style: gs(T === W.id), onClick: () => {
          et(), $(W.id);
        }, children: /* @__PURE__ */ l.jsxs(pe, { gap: 4, children: [
          /* @__PURE__ */ l.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
            /* @__PURE__ */ l.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ l.jsx("b", { children: f(W.label) })
          ] }),
          /* @__PURE__ */ l.jsx(X, { size: "xs", children: xe ? f("export.pageSizeMm", { width: Pt(xe.pageWidthMm), height: Pt(xe.pageHeightMm) }) : "" })
        ] }) }, W.id);
      }) }),
      st && oe ? /* @__PURE__ */ l.jsx(
        Wk,
        {
          layout: st,
          page: oe,
          note: Oe && Y ? f("export.pagesMixed", { page: ve(Y[0].number) }) : null
        }
      ) : null
    ] }) : null,
    /* @__PURE__ */ l.jsxs(pe, { id: "export-resolution-row", "aria-disabled": le, gap: "xs", children: [
      /* @__PURE__ */ l.jsx(X, { fw: 600, children: f("export.resolution") }),
      /* @__PURE__ */ l.jsx(je, { id: "export-options", role: "radiogroup", "aria-label": f("export.resolution"), "aria-disabled": le, grow: !0, onKeyDown: ys, children: tc.map((W) => {
        const xe = oe ? Da(oe, Bf(Y?.length ? Y : [oe], W.longEdge)) : null;
        return /* @__PURE__ */ l.jsx(Qt, { component: "button", type: "button", "data-resolution": W.id, disabled: le, role: "radio", "aria-checked": r === W.id && !le, withBorder: !0, p: "xs", style: gs(r === W.id && !le, le), onClick: () => {
          s(W.id), et();
        }, children: /* @__PURE__ */ l.jsxs(pe, { gap: 4, children: [
          /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
            /* @__PURE__ */ l.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ l.jsx("b", { children: W.id === "original" ? f("export.original") : W.id === "8k" ? f("export.resolution8k") : W.label })
          ] }),
          /* @__PURE__ */ l.jsx(X, { size: "sm", children: xe ? `${ve(xe.width)} × ${ve(xe.height)}` : f(W.id === "original" ? "export.documentSize" : `export.longEdge${W.id}`) })
        ] }) }, W.id);
      }) })
    ] }),
    n === "jpeg" ? /* @__PURE__ */ l.jsx(Fr, { id: "export-quality", label: f("export.quality"), description: f("export.qualityHint"), value: a, min: 1, max: 100, step: 1, clampBehavior: "strict", allowDecimal: !1, required: !0, onChange: (W) => {
      et(), i(typeof W == "number" ? W : Number(W) || Aa);
    } }) : null,
    n === "pdf" && we ? /* @__PURE__ */ l.jsx(jn, { id: "export-print", label: f("export.print"), description: f("export.printHint"), checked: c, onChange: (W) => {
      et(), d(W.currentTarget.checked);
    } }) : null,
    /* @__PURE__ */ l.jsx(Qe, { id: "export-name", label: f("export.fileName"), value: R, onChange: (W) => {
      et(), B(W.currentTarget.value);
    }, pattern: "[A-Za-z0-9_-]+", maxLength: 60, required: !0 }),
    D.length > 0 ? /* @__PURE__ */ l.jsx(Qt, { id: "export-warnings", role: "status", "aria-label": f("export.warningsLabel"), withBorder: !0, p: "sm", style: {
      backgroundColor: "var(--color-surface-subtle)",
      color: "var(--color-ink)",
      borderColor: "var(--color-line)",
      borderLeft: "3px solid var(--color-accent)"
    }, children: /* @__PURE__ */ l.jsxs(pe, { gap: 6, children: [
      /* @__PURE__ */ l.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
        /* @__PURE__ */ l.jsx("i", { className: "ph ph-warning", "aria-hidden": "true", style: { color: "var(--color-accent)" } }),
        /* @__PURE__ */ l.jsx(X, { size: "sm", fw: 600, children: Ke("export.vectorFallbackHeading", D.length) })
      ] }),
      /* @__PURE__ */ l.jsx("ul", { style: { margin: 0, paddingLeft: "1.25rem", fontSize: "var(--text-sm)" }, children: D.map((W, xe) => /* @__PURE__ */ l.jsx(
        "li",
        {
          "data-warning-code": "pdfVectorFallback",
          "data-warning-page": W.page ?? "",
          "data-warning-layer": W.layerId ?? "",
          "data-warning-project": W.project ?? "",
          children: qk(W)
        },
        `${W.page ?? ""}-${W.project ?? ""}-${W.layerId ?? ""}-${xe}`
      )) })
    ] }) }) : null,
    z ? /* @__PURE__ */ l.jsx(X, { id: "export-error", role: "alert", c: "red", fw: 500, "data-error-code": z.code, children: z.text }) : null,
    /* @__PURE__ */ l.jsxs("div", { className: "export-footer", children: [
      /* @__PURE__ */ l.jsx(X, { id: "export-summary", "aria-live": "polite", size: "sm", fw: 500, children: hr }),
      /* @__PURE__ */ l.jsxs(je, { justify: "flex-end", gap: "xs", children: [
        /* @__PURE__ */ l.jsxs(re, { id: "export-download", component: "a", href: J?.url ?? "#", download: J?.filename, hidden: !J, variant: "default", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
          " ",
          f("common.download")
        ] }),
        /* @__PURE__ */ l.jsx(re, { id: "export-cancel", type: "button", variant: "default", onClick: Ln, children: f("common.cancel") }),
        /* @__PURE__ */ l.jsxs(re, { id: "export-confirm", type: "submit", loading: I, disabled: Se, value: "default", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${I ? "ph-circle-notch" : "ph-export"}`, "aria-hidden": "true" }),
          " ",
          I ? f("export.rendering") : f("export.confirm", { format: vs(n) })
        ] })
      ] })
    ] })
  ] }) }) }) });
}
function Gk(e) {
  const t = Hk("export-dialog-mount"), n = { current: null };
  return Ue("export", t, /* @__PURE__ */ l.jsx(Kk, { host: e, controller: n })), { open: () => {
    n.current ? n.current() : queueMicrotask(() => n.current?.());
  } };
}
function Wf(e, t, n) {
  const o = n * Math.PI / 180, r = Math.sin(o), s = Math.cos(o);
  return { x: e * s - t * r, y: e * r + t * s };
}
function cu(e) {
  const t = e.rotation * Math.PI / 180, n = Math.abs(Math.sin(t)), o = Math.abs(Math.cos(t)), r = e.width * o + e.height * n, s = e.width * n + e.height * o, a = e.x + e.width / 2, i = e.y + e.height / 2;
  return {
    x: a - r / 2,
    y: i - s / 2,
    width: r,
    height: s
  };
}
function kl(e) {
  if (e.length === 0) return { x: 0, y: 0, width: 0, height: 0 };
  const t = e.map(cu), n = Math.min(...t.map((a) => a.x)), o = Math.min(...t.map((a) => a.y)), r = Math.max(...t.map((a) => a.x + a.width)), s = Math.max(...t.map((a) => a.y + a.height));
  return { x: n, y: o, width: r - n, height: s - o };
}
function Yk(e, t) {
  const n = e.width ?? 0, o = e.height ?? 0;
  if (!(n > 0) || !(o > 0)) return { width: 300, height: 200 };
  const r = Math.min(t.width / n, t.height / o, 1);
  return {
    width: Math.max(1, Math.round(n * r)),
    height: Math.max(1, Math.round(o * r))
  };
}
function Gg(e, t, n, o = !1) {
  const r = n.width / (o ? t.width : Math.max(1, t.width)), s = n.height / (o ? t.height : Math.max(1, t.height)), a = n.x + (e.x + e.width / 2 - t.x) * r, i = n.y + (e.y + e.height / 2 - t.y) * s, c = o ? e.width * r : Math.max(1, e.width * r), d = o ? e.height * s : Math.max(1, e.height * s);
  return {
    x: a - c / 2,
    y: i - d / 2,
    width: c,
    height: d
  };
}
function oc(e) {
  const t = new DataView(new ArrayBuffer(8));
  return t.setFloat64(0, e), t.setBigUint64(0, t.getBigUint64(0) + 1n), t.getFloat64(0);
}
function Xk(e, t, n, o, r, s, a = [e]) {
  if (![e.x, e.y, e.width, e.height, t, o, r].every(Number.isFinite)) return null;
  const i = n.includes("e") ? 1 : n.includes("w") ? -1 : 0, c = n.includes("s") ? 1 : n.includes("n") ? -1 : 0, d = Wf(o, r, -t), u = i * d.x * (s.centre ? 2 : 1), p = c * d.y * (s.centre ? 2 : 1);
  if (u === 0 && p === 0) return { ...e };
  if (!(e.width > 0 && e.height > 0) || a.length === 0 || a.some((T) => !Number.isFinite(T.width) || !Number.isFinite(T.height) || T.width <= 0 || T.height <= 0)) return null;
  const h = 1 + u / e.width, v = 1 + p / e.height;
  if (![h, v].every(Number.isFinite)) return null;
  const g = Math.max(...a.map((T) => Math.min(1, T.width) / T.width)), y = Math.max(...a.map((T) => Math.min(1, T.height) / T.height));
  let w, x;
  if (s.ratio) {
    const T = i && c ? Math.abs(h - 1) >= Math.abs(v - 1) ? h : v : i ? h : v;
    w = x = Math.max(T, g, y);
  } else
    w = i ? Math.max(h, g) : 1, x = c ? Math.max(v, y) : 1;
  for (let T = 0; T < 4; T += 1) {
    const $ = a.some((B) => B.width * w < Math.min(1, B.width)), R = a.some((B) => B.height * x < Math.min(1, B.height));
    if (!$ && !R) break;
    s.ratio ? w = x = oc(w) : ($ && (w = oc(w)), R && (x = oc(x)));
  }
  if (w === 1 && x === 1) return { ...e };
  const C = e.width * w, j = e.height * x, k = Wf(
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
    const $ = T.width * L, R = T.height * O;
    return !Number.isFinite($) || !Number.isFinite(R) || $ < Math.min(1, T.width) || R < Math.min(1, T.height);
  }) ? null : N;
}
function Jk(e, t) {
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
function Zk(e, t, n) {
  const o = (e.transform.rotation ?? 0) * Math.PI / 180, r = Math.cos(o), s = Math.sin(o), a = e.transform.flipHorizontal ? -1 : 1, i = e.transform.flipVertical ? -1 : 1, c = (n.width - t.width) / 2, d = (n.height - t.height) / 2, u = n.x - t.x, p = n.y - t.y;
  if (e.type === "text" || e.type === "group") {
    const k = r * a * c - s * i * d, N = s * a * c + r * i * d, L = e.type === "group" && (a < 0 || i < 0), O = [1, 0, 0, 1, u + (L ? 0 : c) - k, p + (L ? 0 : d) - N];
    return O.every(Number.isFinite) ? O : null;
  }
  const h = n.width / t.width, v = n.height / t.height, g = r * r * h + s * s * v, y = r * s * (h - v), w = s * s * h + r * r * v, x = t.x + t.width / 2, C = t.y + t.height / 2, j = [g, y, y, w, n.x + n.width / 2 - g * x - y * C, n.y + n.height / 2 - y * x - w * C];
  return j.every(Number.isFinite) ? j : null;
}
class Yg {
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
function Qk(e, t, n, o) {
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
    const v = () => {
      u.abort(), h?.remove(), r = null;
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
      if (!i || !n()) return v();
      h || (h = document.createElement("div"), h.className = "selection-marquee", t.append(h));
      const x = y(w);
      h.style.left = `${100 * (x.left - c.left) / c.width}%`, h.style.top = `${100 * (x.top - c.top) / c.height}%`, h.style.width = `${100 * (x.right - x.left) / c.width}%`, h.style.height = `${100 * (x.bottom - x.top) / c.height}%`;
    }, p), window.addEventListener("pointerup", (w) => {
      if (w.pointerId !== a.pointerId || (v(), w.button !== 0 || !n())) return;
      if (!h && !g(w)) {
        s(document.elementFromPoint(w.clientX, w.clientY)) && o([], !1);
        return;
      }
      if (!i) return;
      const x = y(w), C = [...t.querySelectorAll(".layer-hitbox")].filter((j) => {
        const k = j.getBoundingClientRect();
        return k.right >= x.left && k.left <= x.right && k.bottom >= x.top && k.top <= x.bottom;
      }).map((j) => j.dataset.id).filter((j) => !!j);
      o(C, a.shiftKey);
    }, p), window.addEventListener("pointercancel", v, p), window.addEventListener("blur", v, p), window.addEventListener("wheel", v, { ...p, capture: !0, passive: !0 }), window.addEventListener("pointerdown", v, { ...p, capture: !0 });
  }), () => r?.();
}
const rc = ["context.duplicate", "context.lock", "context.unlock", "context.bringForward", "context.sendBackward", "context.delete"];
function eC({ commands: e, protectedLayer: t, press: n, release: o }) {
  return Ae(), /* @__PURE__ */ l.jsx(
    "div",
    {
      role: "group",
      "aria-label": f("editor.selectionTools"),
      className: "selection-tools float-surface",
      onPointerDown: (r) => {
        r.button === 0 && n();
      },
      onKeyDown: (r) => {
        r.key === " " && n();
      },
      children: e.map((r) => {
        const s = t && (r.key === "context.lock" || r.key === "context.unlock"), a = f(s ? "layers.protectedMark" : r.key);
        return /* @__PURE__ */ l.jsx(cr, { label: a, openDelay: 350, withArrow: !0, children: /* @__PURE__ */ l.jsx(
          yn,
          {
            size: 30,
            variant: "subtle",
            color: r.key === "context.delete" ? "red" : "gray",
            "aria-label": a,
            "data-selection-action": r.key,
            disabled: r.disabled,
            onClick: () => {
              r.run(), o();
            },
            children: /* @__PURE__ */ l.jsx("i", { className: `ph ${s ? "ph-shield-check" : r.icon}`, "aria-hidden": "true" })
          }
        ) }, r.key);
      })
    }
  );
}
function tC(e, t, n, o) {
  let r = 0, s = !1, a = 0;
  const i = () => {
    window.clearTimeout(a), s && (s = !1, o(), p());
  }, c = () => {
    window.clearTimeout(a), s = !0;
  }, d = (v) => {
    s && (window.clearTimeout(a), a = window.setTimeout(i, v instanceof PointerEvent && v.pointerType !== "mouse" ? 350 : 0));
  };
  for (const v of ["pointerup", "pointercancel", "keyup"]) window.addEventListener(v, d, !0);
  window.addEventListener("blur", d);
  const u = () => {
    r = 0, e.style.pointerEvents = "";
    const v = t.querySelector(".handle-box")?.getBoundingClientRect(), g = e.firstElementChild;
    if (!v || !g) {
      e.hidden = !0;
      return;
    }
    e.hidden = !1;
    const y = t.getBoundingClientRect(), w = n(), x = y.left + w.left, C = y.left + t.clientWidth - w.right, j = y.top + w.top, k = y.top + t.clientHeight - w.bottom, { width: N, height: L } = g.getBoundingClientRect(), O = v.top - L - 46, T = v.bottom + 14, $ = O >= j ? O : T;
    if (v.right <= x || v.left >= C || v.bottom <= j || v.top >= k || N > C - x || $ + L > k) {
      e.hidden = !0;
      return;
    }
    const R = Math.max(x, Math.min(C - N, (v.left + v.right - N) / 2));
    e.style.left = `${Math.round(R - y.left)}px`, e.style.top = `${Math.round($ - y.top)}px`;
  }, p = () => {
    s || r || !e.firstElementChild || (e.style.pointerEvents = "none", r = requestAnimationFrame(u));
  };
  t.addEventListener("scroll", p, { passive: !0 }), window.addEventListener("resize", p);
  let h;
  return {
    reposition: p,
    pressed: () => s,
    set(v, g) {
      if (!v.length) {
        e.hidden = !0, h?.(), h = void 0;
        return;
      }
      const y = v.filter((w) => w.kind === "item" && rc.includes(w.key));
      y.sort((w, x) => rc.indexOf(w.key) - rc.indexOf(x.key)), h = Ue("selection-tools", e, /* @__PURE__ */ l.jsx(eC, { commands: y, protectedLayer: g, press: c, release: i })), p();
    }
  };
}
const nC = 0.1, oC = 8, rC = [0.125, 0.1768, 0.25, 0.3536, 0.5, 0.7071, 1], sC = 2048, aC = 4096, iC = 32;
function ki(e) {
  return Number.isFinite(e) ? Math.min(oC, Math.max(nC, e)) : 1;
}
function Xg(e, t, n = sC) {
  const o = Math.max(e.width, e.height), r = rC, s = Number.isFinite(t) && t > 0 ? Math.min(1, t) : 1;
  let a = r.find((i) => i >= s - 1e-9) ?? 1;
  if (Number.isFinite(o) && o > 0 && o * a > n) {
    const i = r.filter((c) => o * c <= n);
    a = i.length > 0 ? i[i.length - 1] : Math.max(1e-4, Math.floor(n / o * 1e4) / 1e4);
  }
  return a;
}
function Jg(e, t) {
  return Number.isFinite(t) && t > e * 1.001;
}
function Zg(e, t, n) {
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
function Qg(e, t, n, o = 0, r = aC) {
  if (![e.width, e.height, t.x, t.y, t.width, t.height, n].every(Number.isFinite) || e.width <= 0 || e.height <= 0 || t.width <= 0 || t.height <= 0 || n <= 0) return null;
  let s = Math.fround(Math.min(n, iC));
  const a = Math.min(e.width, t.x + t.width) - Math.max(0, t.x), i = Math.min(e.height, t.y + t.height) - Math.max(0, t.y);
  if (a <= 0 || i <= 0) return null;
  const c = Math.max(a, i) * s;
  if (c > r - 2 && (s = Math.fround(s * ((r - 2) / c))), !(s > 0)) return null;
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
function ev(e, t, n, o = 0) {
  const r = Math.max(0, t.x), s = Math.max(0, t.y), a = Math.min(n.width, t.x + t.width), i = Math.min(n.height, t.y + t.height);
  return e.x <= r + o && e.y <= s + o && e.x + e.w >= a - o && e.y + e.h >= i - o;
}
function du(e, t) {
  const n = e.width >= e.height, o = n ? e.width : e.height, r = Math.max(1, Math.round(o * t)), s = r / o;
  return {
    width: n ? r : e.width * s,
    height: n ? e.height * s : r,
    scale: s
  };
}
function tv(e, t, n, o) {
  const r = Number.isFinite(o) && o > 0 ? o : 1, s = (d) => Math.floor(d * r + 1e-6) / r, a = (d, u, p, h) => {
    const v = Math.max(0, u - p - h), g = Math.max(0, v - Math.max(0, Math.min(n, v / 2))), y = d + p;
    return { before: Math.max(0, s(y + g) - y), after: s(g) };
  }, i = a(e.left, e.width, t.left, t.right), c = a(e.top, e.height, t.top, t.bottom);
  return { left: i.before, right: i.after, top: c.before, bottom: c.after };
}
function lC(e, t, n, o) {
  const r = (s, a, i, c, d) => {
    const u = s + c;
    return { min: Math.min(u, s + a - d - i), max: u };
  };
  return {
    left: r(e.left, e.width, t.width, n.left + o.left, n.right + o.right),
    top: r(e.top, e.height, t.height, n.top + o.top, n.bottom + o.bottom)
  };
}
function cC(e) {
  if (typeof e != "string") return !1;
  const t = /^v?(\d+)\.(\d+)\.(\d+)(?![\d.])/.exec(e.trim());
  if (!t) return !1;
  const [n, o, r] = [Number(t[1]), Number(t[2]), Number(t[3])];
  return n !== 1 ? n > 1 : o !== 16 ? o > 16 : r >= 1;
}
function dC(e) {
  const t = [137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82];
  if (e.length < 24 || t.some((o, r) => e[r] !== o)) return null;
  const n = (o) => (e[o] << 24 | e[o + 1] << 16 | e[o + 2] << 8 | e[o + 3]) >>> 0;
  return { width: n(16), height: n(20) };
}
function Kf(e, t) {
  return Math.abs(e.width - t.width) <= 1 && Math.abs(e.height - t.height) <= 1;
}
const uC = "Aa Bb 0123", br = /* @__PURE__ */ new Map(), Mc = /* @__PURE__ */ new WeakMap(), Ic = /* @__PURE__ */ new WeakSet();
function fC(e) {
  let t = br.get(e);
  if (!t && (t = Hi(e).catch((n) => {
    throw br.delete(e), n;
  }), br.set(e, t), br.size > 64)) {
    const n = br.keys().next().value;
    n && br.delete(n);
  }
  return t;
}
function Ac(e) {
  for (const t of e.querySelectorAll("img[data-font-specimen]")) {
    const n = Mc.get(t);
    n && URL.revokeObjectURL(n), Mc.delete(t), Ic.add(t), t.removeAttribute("src");
  }
}
function pC(e, t, n) {
  const o = window.document.createElement("span");
  o.className = "font-specimen";
  const r = window.document.createElement("img");
  r.className = "font-specimen-image", r.dataset.fontSpecimen = "", r.alt = "", r.setAttribute("aria-hidden", "true");
  const s = window.document.createElement("span");
  s.className = "font-specimen-status", s.hidden = !0, o.append(r, s), e.append(o), fC(t).then((a) => {
    if (!r.isConnected || Ic.has(r)) return;
    const i = URL.createObjectURL(a);
    Mc.set(r, i), r.src = i, s.hidden = !0;
  }).catch(() => {
    !r.isConnected || Ic.has(r) || (s.textContent = f(n), s.hidden = !1);
  });
}
function hC(e) {
  return e.find((t) => t.weight === 400 && t.style === "normal") ?? e.find((t) => t.style === "normal") ?? e[0] ?? null;
}
function nv(e, t, n = uC) {
  pC(e, yc(t, n), "fonts.previewUnavailable");
}
function ov(e, t) {
  return t.filter((n) => n.family === e).sort((n, o) => n.weight - o.weight);
}
let mC = 0;
function gC({ host: e, value: t, disabled: n, label: o, onCommit: r }) {
  const s = m.useMemo(() => ({ initialFamily: t, initialDisabled: n }), []);
  return m.useEffect(() => {
    s.setFamily?.(t), s.setDisabled?.(n);
  }, [s, t, n]), s.label = o, /* @__PURE__ */ l.jsx("span", { className: "font-selector", children: /* @__PURE__ */ l.jsx(rv, { host: e, actions: s, onCommit: r }) });
}
let vC = 0;
function yC(e, t) {
  const n = e.trim().toLowerCase();
  return n ? t.families.find((o) => o.toLowerCase() === n) ?? null : null;
}
function bC({
  family: e,
  face: t,
  active: n,
  selected: o,
  id: r,
  onMouseDown: s
}) {
  const a = m.useRef(null);
  return m.useLayoutEffect(() => {
    const i = a.current;
    if (i)
      return t && nv(i, t), () => Ac(i);
  }, [t]), /* @__PURE__ */ l.jsx("li", { ref: a, id: r, "data-family": e, className: n ? "active" : void 0, "aria-selected": o, onMouseDown: s, children: /* @__PURE__ */ l.jsxs(Ie.Option, { value: e, active: n, selected: o, children: [
    /* @__PURE__ */ l.jsx("span", { className: "font-selector-family", children: e }),
    /* @__PURE__ */ l.jsx(X, { component: "span", size: "xs", c: "dimmed", className: "font-selector-faces", children: t ? `${t.style === "italic" ? f("fonts.styleItalic") : f("fonts.styleNormal")} ${ve(t.weight)}` : f("fonts.facesUnknown") }),
    !t && /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", children: f("fonts.previewUnavailable") })
  ] }) });
}
function rv({
  host: e,
  onCommit: t,
  actions: n
}) {
  Ae();
  const [o, r] = m.useState(n.initialFamily), [s, a] = m.useState(!1), [i, c] = m.useState(n.initialDisabled), [d, u] = m.useState(-1), p = m.useRef(null), h = m.useRef(""), v = m.useMemo(() => `font-selector-options-${++vC}`, []), g = qd({
    loop: !0,
    onDropdownClose: () => u(-1)
  }), y = e.store(), w = o.trim().toLowerCase(), x = w ? y.families.filter((T) => T.toLowerCase().includes(w)) : y.families, C = m.useCallback(() => {
    g.closeDropdown(), u(-1);
  }, [g]), j = m.useCallback((T) => {
    h.current = T, r(T), a(!1), C(), p.current?.blur(), t(T);
  }, [C, t]), k = m.useCallback(() => {
    C();
    const T = p.current?.value.trim() ?? "";
    if (!T || T.toLowerCase() === h.current.toLowerCase()) return;
    const $ = yC(T, e.store());
    if (!$) {
      a(!0);
      return;
    }
    h.current = $, r($), a(!1), t($);
  }, [C, e, t]), N = m.useCallback(() => {
    r(p.current?.value ?? ""), a(!1), u(-1), g.openDropdown();
  }, [g]), L = m.useCallback((T) => {
    p.current = T, T && (T.onfocus = () => Vn.flushSync(() => N()), T.onblur = k, T.oninput = () => {
      Vn.flushSync(() => {
        r(T.value), a(!1), u(-1), g.openDropdown();
      });
    }, T.onkeydown = ($) => Vn.flushSync(() => O($)));
  }, [n, k, N, O]);
  n.setFamily = (T) => {
    h.current = T, r(T), a(!1);
  }, n.setDisabled = (T) => {
    c(T), T && C();
  };
  function O(T) {
    if (T.key === "ArrowDown" || T.key === "ArrowUp") {
      T.preventDefault(), g.dropdownOpened || g.openDropdown(), x.length && u(($) => {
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
  }, [d, v]), /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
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
              "aria-label": n.label ?? f("editor.fontFamily"),
              "aria-expanded": g.dropdownOpened,
              "aria-controls": v,
              "aria-activedescendant": d >= 0 ? `${v}-${d}` : void 0,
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
              "aria-labelledby": `${v}-heading`,
              children: [
                /* @__PURE__ */ l.jsx(X, { component: "p", size: "xs", fw: 700, c: "dimmed", id: `${v}-heading`, className: "font-selector-heading", "data-i18n": "fonts.selectorHeading", children: f("fonts.selectorHeading") }),
                /* @__PURE__ */ l.jsxs(Ie.Options, { id: v, role: "listbox", children: [
                  x.map((T, $) => {
                    const R = ov(T, y.faces);
                    return /* @__PURE__ */ l.jsx(
                      bC,
                      {
                        id: `${v}-${$}`,
                        family: T,
                        face: hC(R),
                        active: $ === d,
                        selected: $ === d,
                        onMouseDown: (B) => {
                          B.preventDefault(), j(T);
                        }
                      },
                      T
                    );
                  }),
                  x.length === 0 && /* @__PURE__ */ l.jsx(Ie.Empty, { className: "font-selector-none", children: /* @__PURE__ */ l.jsx(X, { component: "span", size: "xs", c: "dimmed", "data-i18n": "fonts.noFamilyMatches", children: f("fonts.noFamilyMatches") }) })
                ] })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ l.jsx(X, { component: "p", size: "xs", c: "dimmed", className: "font-selector-message", "data-i18n": "fonts.notInstalled", hidden: !s, children: f("fonts.notInstalled") })
  ] });
}
function xC(e, t) {
  const n = window.document.createElement("span");
  n.className = "font-selector";
  const o = {
    initialFamily: "",
    initialDisabled: !1
  }, r = Ue(
    `font-selector-${++mC}`,
    n,
    /* @__PURE__ */ l.jsx(rv, { host: e, onCommit: t, actions: o })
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
const Gf = "Aa Bb 0123";
function bs(e) {
  if (e.length <= 1) return e[0] ?? "";
  const t = wo();
  return new Intl.ListFormat(t === "pseudo" ? "en" : t, {
    style: "long",
    type: "conjunction"
  }).format(e);
}
function Yf(e) {
  const t = e / 1048576;
  return t >= 10 ? `${ve(Math.round(t))} MB` : `${ve(Math.max(0.1, Math.round(t * 10) / 10))} MB`;
}
const xr = /* @__PURE__ */ new Map();
function wC(e) {
  let t = xr.get(e);
  if (!t && (t = Hi(e).catch((n) => {
    throw xr.delete(e), n;
  }), xr.set(e, t), xr.size > 64)) {
    const n = xr.keys().next().value;
    n && xr.delete(n);
  }
  return t;
}
function Xf({
  url: e,
  unavailable: t,
  generation: n
}) {
  const [o, r] = m.useState(""), [s, a] = m.useState(!1);
  return m.useEffect(() => {
    let i = !0, c = "";
    return r(""), a(!1), wC(e).then((d) => {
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
function jC({ host: e, controller: t }) {
  const [n, o] = m.useState([]), [r, s] = m.useState([]), [a, i] = m.useState(Gf), [c, d] = m.useState(Gf), [u, p] = m.useState([]), [h, v] = m.useState(null), [g, y] = m.useState(null), [w, x] = m.useState(!1), [C, j] = m.useState(""), [k, N] = m.useState(!1), [L, O] = m.useState(0), [T, $] = m.useState(null), R = Ae(), [B, z] = m.useState(!1), _ = m.useRef(n), D = m.useRef(null), V = m.useRef(null), M = m.useRef(void 0);
  _.current = n;
  const E = m.useCallback((G, le) => {
    _.current = G, o(G), s(le), e.fontsChanged({ families: G, faces: le });
  }, [e]), I = m.useCallback(async () => {
    const G = await _b();
    E([...G.families], [...G.faces]);
  }, [E]);
  m.useLayoutEffect(() => (t.reload = I, t.focusInstall = () => D.current?.focus(), t.hasFamilies = () => _.current.length > 0, t.setVisible = z, () => {
    window.clearTimeout(M.current), t.reload = async () => {
    }, t.focusInstall = () => {
    }, t.hasFamilies = () => !1, t.setVisible = () => {
    };
  }), [t, I]);
  const P = m.useRef(null), F = m.useCallback(() => (P.current ??= th().then((G) => (v(G), G)).catch((G) => {
    throw P.current = null, G;
  }), P.current), []);
  m.useEffect(() => {
    F().catch(() => v(null));
  }, [F]);
  const H = m.useCallback(async () => {
    try {
      const G = await F(), le = G.packs.default ?? [], me = G.families.filter((ye) => le.includes(ye.family)).reduce((ye, ee) => ye + ee.bytes, 0);
      j(le.length ? f("fonts.defaultPackDescription", { names: bs(le), bytes: Yf(me) }) : f("fonts.noDefaultPack")), N(!1);
    } catch (G) {
      j(G instanceof Me ? f("fonts.packDescribeErrorCode", { error: G.message, code: G.code }) : f("fonts.packDescribeError")), N(!0);
    }
  }, [F]);
  m.useEffect(() => {
    n.length || H();
  }, [n.length, H, R]), m.useEffect(() => {
    if (!B || g) return;
    let G = !0;
    return Bb().then((le) => {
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
    await e.guard(f("fonts.installFonts"), async () => {
      x(!0), e.say(f("fonts.downloadingDefault"));
      try {
        const G = await Gu("default");
        await I(), await A(), e.say(f("fonts.installedFamilies", { names: bs(G.families) }));
      } finally {
        x(!1);
      }
    });
  }, [e, A, I]), J = w || h !== null && (h.packs.default ?? []).length === 0;
  if (m.useEffect(() => {
    Vb({
      description: C,
      error: k,
      disabled: J,
      installing: w,
      install: U
    });
  }, [C, k, J, w, U]), !B) return null;
  const te = (G) => {
    e.guard(f("fonts.installNamedPack", { pack: G }), async () => {
      try {
        await Gu(G), await I(), await A(), e.say(f("fonts.installedNamedPack", { pack: G }));
      } finally {
        O((le) => le + 1);
      }
    });
  }, se = (G) => {
    const le = [...G ?? []];
    V.current && (V.current.value = ""), le.length && e.guard(f("fonts.importFont"), async () => {
      p([]);
      let me = 0;
      const ye = [];
      for (const K of le)
        try {
          const q = await Ub(K);
          me += 1;
          const Y = [...new Set(q.imported.map((oe) => oe.family))];
          ye.push(Y.length ? `${K.name} → ${bs(Y)}` : f("fonts.importedFile", { file: K.name }));
        } catch (q) {
          ye.push(q instanceof Me ? `${K.name}: ${q.message} (${q.code})` : `${K.name}: ${String(q)}`);
        }
      p(ye), await I(), me && await A();
      const ee = le.length - me;
      me ? e.say(Ke("fonts.importResult", me, {
        refused: ee ? Ke("fonts.refusedCount", ee) : ""
      })) : e.say(f("fonts.noneImported", { refused: Ke("fonts.refusedCount", ee) }), "error");
    });
  }, ue = (G) => {
    window.confirm(f("fonts.confirmRemove", { family: G })) && e.guard(f("fonts.removeAction", { family: G }), async () => {
      p([]);
      const le = await Hb(G);
      p([Ke("fonts.removedFiles", le.removed, { family: G })]), await I(), await A(), e.say(f("fonts.removedFromStore", { family: G }));
    });
  }, fe = (G) => {
    d(G), window.clearTimeout(M.current), M.current = window.setTimeout(() => {
      const le = G.trim();
      !le || [...le].some((me) => /[\u0000-\u001f\u007f]/u.test(me)) || i(le);
    }, 180);
  }, Ee = h ? ["text", "display", "mono", ...Object.keys(h.packs).filter((G) => !["default", "text", "display", "mono"].includes(G)).sort()] : [], ne = n.length === 0;
  return /* @__PURE__ */ l.jsxs(pe, { gap: "md", "data-testid": "font-manager", children: [
    /* @__PURE__ */ l.jsx(ae, { id: "font-empty", "data-testid": "font-empty", hidden: !ne, children: /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
      /* @__PURE__ */ l.jsx(X, { component: "p", size: "sm", children: f("fonts.noneInstalled") }),
      /* @__PURE__ */ l.jsx(X, { component: "p", className: "font-install-copy", size: "sm", c: "dimmed", children: f("fonts.defaultPackCopy") }),
      /* @__PURE__ */ l.jsx(
        re,
        {
          id: "install-default",
          "data-testid": "install-default",
          ref: D,
          disabled: J,
          onClick: () => {
            U();
          },
          children: /* @__PURE__ */ l.jsxs(pe, { gap: 2, children: [
            /* @__PURE__ */ l.jsx("span", { id: "install-default-label", children: w ? f("fonts.installingDefault") : f("fonts.installDefaultPack") }),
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
        label: f("fonts.customSample"),
        "aria-label": f("fonts.customSample"),
        value: c,
        maxLength: 64,
        hidden: ne,
        onChange: (G) => fe(G.currentTarget.value)
      }
    ),
    /* @__PURE__ */ l.jsx("ul", { id: "font-list", "data-testid": "font-list", className: "font-list", hidden: ne, children: n.map((G) => {
      const le = r.filter((ee) => ee.family === G), me = le.map(
        (ee) => `${ee.style === "italic" ? f("fonts.styleItalic") : f("fonts.styleNormal")} ${ve(ee.weight)}`
      ).join(", "), ye = le.find((ee) => ee.weight === 400 && ee.style === "normal") ?? le.find((ee) => ee.style === "normal") ?? le[0];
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
              "aria-label": f("fonts.removeFamily", { family: G }),
              onClick: () => ue(G),
              children: f("fonts.removeButton")
            }
          )
        ] }),
        ye ? /* @__PURE__ */ l.jsx(
          Xf,
          {
            url: yc(ye, a),
            unavailable: "fonts.previewUnavailable",
            generation: L + R
          }
        ) : /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", children: f("fonts.previewUnavailable") })
      ] }, G);
    }) }),
    /* @__PURE__ */ l.jsx(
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
        children: /* @__PURE__ */ l.jsxs($e.Item, { value: "packs", children: [
          /* @__PURE__ */ l.jsx($e.Control, { children: f("fonts.morePacks") }),
          /* @__PURE__ */ l.jsx($e.Panel, { children: /* @__PURE__ */ l.jsx(pe, { id: "font-pack-options", "data-testid": "font-pack-options", className: "font-pack-options", gap: "sm", children: Ee.map((G) => {
            const le = h?.packs[G] ?? [], me = le.filter((ee) => !n.includes(ee)), ye = h?.families.filter((ee) => me.includes(ee.family)).reduce((ee, K) => ee + K.bytes, 0) ?? 0;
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
                  /* @__PURE__ */ l.jsx("strong", { children: f("fonts.namedPackTitle", { pack: G }) }),
                  /* @__PURE__ */ l.jsx(X, { component: "span", size: "xs", c: "dimmed", children: me.length ? f("fonts.namedPackDownload", { names: bs(le), bytes: Yf(ye) }) : f("fonts.namedPackInstalled", { names: bs(le) }) }),
                  /* @__PURE__ */ l.jsx(je, { gap: "xs", wrap: "wrap", className: "font-pack-samples", children: le.map((ee) => {
                    const K = r.filter((oe) => oe.family === ee).find((oe) => oe.weight === 400 && oe.style === "normal") ?? r.find((oe) => oe.family === ee), q = g?.[ee], Y = K ? yc(K) : q ? `/catalogue-specimens/${q.src.replace(/^\.\//u, "")}` : null;
                    return /* @__PURE__ */ l.jsxs("span", { className: "font-pack-family", children: [
                      /* @__PURE__ */ l.jsx(X, { component: "span", size: "xs", fw: 700, className: "font-pack-family-name", children: ee }),
                      Y ? /* @__PURE__ */ l.jsx(
                        Xf,
                        {
                          url: Y,
                          unavailable: K ? "fonts.previewUnavailable" : "fonts.cataloguePreviewUnavailable",
                          generation: L + R
                        }
                      ) : g ? /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", children: f("fonts.cataloguePreviewUnavailable") }) : null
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
        children: f("fonts.importFile")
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
function SC(e, t) {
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
  return Ue("font-manager", t, /* @__PURE__ */ l.jsx(jC, { host: e, controller: n })), n;
}
class kC {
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
const sv = { size: "1080x1080", width: 1080, height: 1080, label: "common.square" }, av = { size: "1920x1080", width: 1920, height: 1080, label: "common.landscape" }, iv = { size: "2480x3508", width: 2480, height: 3508, label: "home.a4" }, lv = { size: "1200x1800", width: 1200, height: 1800, label: "home.poster" }, CC = [
  { id: "square", label: "home.instagram", preset: sv },
  { id: "slide", label: "home.slide", preset: av },
  { id: "a4", label: "home.a4", preset: iv },
  { id: "poster", label: "home.poster", preset: lv },
  { id: "custom", label: "home.custom", preset: null }
], Jf = [
  sv,
  av,
  { size: "1080x1350", width: 1080, height: 1350, label: "common.portrait" },
  { size: "1080x1920", width: 1080, height: 1920, label: "common.story" },
  iv,
  lv
];
function EC({
  host: e,
  controller: t
}) {
  const [n, o] = m.useState(!1), [r, s] = m.useState(""), [a, i] = m.useState(1080), [c, d] = m.useState(1080), [u, p] = m.useState("#ffffff"), [h, v] = m.useState("1080x1080"), [g, y] = m.useState(!1);
  Ae(), m.useEffect(() => (t.current = (x = Jf[0]) => {
    s(""), i(x?.width ?? 1080), d(x?.height ?? 1080), p("#ffffff"), v(x?.size ?? ""), o(!0);
  }, () => {
    t.current = null;
  }), [t]);
  async function w(x) {
    x.preventDefault();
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
          /* @__PURE__ */ l.jsx(X, { fw: 600, children: f("canvas.label") }),
          /* @__PURE__ */ l.jsx(Hn, { id: "canvas-presets", cols: { base: 2, sm: 3 }, children: Jf.map((x) => /* @__PURE__ */ l.jsx(
            re,
            {
              type: "button",
              "data-size": x.size,
              variant: h === x.size ? "light" : "default",
              onClick: () => {
                i(x.width), d(x.height), v(x.size);
              },
              children: f(x.label)
            },
            x.size
          )) })
        ] }),
        /* @__PURE__ */ l.jsxs(je, { grow: !0, align: "start", children: [
          /* @__PURE__ */ l.jsx(
            Fr,
            {
              id: "new-project-width",
              label: f("common.width"),
              value: a,
              onChange: (x) => {
                i(x), v("");
              },
              min: 1,
              allowDecimal: !1,
              required: !0
            }
          ),
          /* @__PURE__ */ l.jsx(
            Fr,
            {
              id: "new-project-height",
              label: f("common.height"),
              value: c,
              onChange: (x) => {
                d(x), v("");
              },
              min: 1,
              allowDecimal: !1,
              required: !0
            }
          ),
          /* @__PURE__ */ l.jsx(
            ca,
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
        /* @__PURE__ */ l.jsxs(je, { justify: "flex-end", children: [
          /* @__PURE__ */ l.jsx(re, { id: "new-project-cancel", type: "button", variant: "default", onClick: () => o(!1), children: f("common.cancel") }),
          /* @__PURE__ */ l.jsx(re, { id: "create-project-confirm", type: "submit", loading: g, children: f("dialogs.createProject") })
        ] })
      ] }) })
    }
  );
}
function NC(e) {
  const t = document.getElementById("new-project-dialog-mount");
  if (!t) throw new Error("missing element #new-project-dialog-mount");
  const n = { current: null };
  return Ue("project-create", t, /* @__PURE__ */ l.jsx(EC, { host: e, controller: n })), { open: (o) => n.current?.(o) };
}
function PC({ controller: e }) {
  const [t, n] = m.useState(null), [o, r] = m.useState(!1);
  Ae();
  const [s, a] = m.useState(""), i = m.useRef(null), c = m.useRef(null), d = m.useRef(null), u = m.useCallback(() => {
    r(!1), n(null), a("");
  }, []), p = m.useCallback((v) => {
    v.preventDefault();
    const g = i.current;
    if (!g?.reportValidity()) return;
    const y = g.value.trim();
    if (!y) return;
    const w = t?.submit;
    u(), w?.(y);
  }, [u, t]), h = m.useCallback((v) => {
    n(v), a(""), r(!0);
  }, []);
  return e.open = h, /* @__PURE__ */ l.jsxs(
    ft,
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
      ref: (v) => {
        v && Object.defineProperty(v, "open", {
          configurable: !0,
          get: () => o
        });
      },
      children: [
        /* @__PURE__ */ l.jsx(X, { component: "p", size: "xs", fw: 600, mb: "xs", style: { letterSpacing: "0.08em" }, children: f("dialogs.documentSetup") }),
        /* @__PURE__ */ l.jsxs(
          "form",
          {
            ref: c,
            onSubmit: p,
            onKeyDown: (v) => {
              v.key === "Enter" && (v.preventDefault(), c.current && d.current && c.current.requestSubmit(d.current));
            },
            children: [
              /* @__PURE__ */ l.jsx(
                Qe,
                {
                  id: "name-dialog-input",
                  ref: i,
                  label: /* @__PURE__ */ l.jsx("span", { id: "name-dialog-label", children: t ? f(t.labelKey) : f("common.name") }),
                  value: s,
                  onChange: (v) => a(v.currentTarget.value),
                  autoComplete: "off",
                  maxLength: 80,
                  required: !0,
                  autoFocus: !0
                }
              ),
              /* @__PURE__ */ l.jsxs(Fo, { justify: "flex-end", gap: "sm", mt: "lg", children: [
                /* @__PURE__ */ l.jsx(re, { type: "button", variant: "default", onClick: u, children: f("common.cancel") }),
                /* @__PURE__ */ l.jsx(re, { id: "name-dialog-confirm", ref: d, type: "submit", children: t ? f(t.confirmKey) : f("common.save") })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function TC() {
  const e = window.document.createElement("div");
  e.dataset.island = "name-prompt", window.document.body.append(e);
  const t = {};
  Ue("name-prompt", e, /* @__PURE__ */ l.jsx(PC, { controller: t }));
  const n = t.open;
  if (!n) throw new Error("Mantine name prompt failed to mount");
  return {
    request(o, r, s, a) {
      n({ titleKey: o, labelKey: r, confirmKey: s, submit: a });
    }
  };
}
const RC = {
  chart: "generated.kindChart",
  table: "generated.kindTable",
  qr: "generated.kindQr"
}, cv = {
  bar: "generated.typeBar",
  column: "generated.typeColumn",
  line: "generated.typeLine",
  area: "generated.typeArea",
  pie: "generated.typePie",
  donut: "generated.typeDonut",
  scatter: "generated.typeScatter"
};
function Zf(e) {
  return e === "qr" ? "data" : "csv";
}
function MC({ controller: e }) {
  Ae();
  const [t, n] = m.useState(null), [o, r] = m.useState(!1), [s, a] = m.useState("chart"), [i, c] = m.useState("csv"), [d, u] = m.useState("bar"), [p, h] = m.useState(""), [v, g] = m.useState(null), [y, w] = m.useState(""), [x, C] = m.useState(""), [j, k] = m.useState(null), [N, L] = m.useState(!1), O = m.useCallback(() => {
    r(!1), n(null), k(null), L(!1);
  }, []);
  e.open = (z) => {
    n(z), a(z.kind), c(z.mode === "replace" ? "json" : Zf(z.kind)), u("bar"), h(""), g(null), w(z.spec), C(""), k(null), L(!1), r(!0);
  };
  const T = async () => {
    if (i === "json") {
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
    if (i === "data") {
      if (!x) throw new Error(f("generated.dataRequired"));
      return { spec: { kind: "qr", data: x } };
    }
    if (!v) throw new Error(f("generated.fileRequired"));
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
  }, R = t?.mode === "replace", B = s === "qr" ? [{ value: "data", label: f("generated.sourceData") }, { value: "json", label: f("generated.sourceJson") }] : [{ value: "csv", label: f("generated.sourceCsv") }, { value: "json", label: f("generated.sourceJson") }];
  return /* @__PURE__ */ l.jsx(
    ft,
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
      children: /* @__PURE__ */ l.jsx("form", { onSubmit: (z) => {
        $(z);
      }, children: /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
        R ? null : /* @__PURE__ */ l.jsx(
          Co,
          {
            id: "generated-kind",
            fullWidth: !0,
            value: s,
            onChange: (z) => {
              const _ = z;
              a(_), c(Zf(_)), k(null);
            },
            data: ["chart", "table", "qr"].map((z) => ({ value: z, label: f(RC[z]) }))
          }
        ),
        R ? null : /* @__PURE__ */ l.jsx(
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
            cl,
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
          s === "chart" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
            /* @__PURE__ */ l.jsx(
              So,
              {
                id: "generated-chart-type",
                label: f("generated.chartType"),
                value: d,
                onChange: (z) => u(z.currentTarget.value),
                data: nh.map((z) => ({ value: z, label: f(cv[z]) }))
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
          Yo,
          {
            id: "generated-spec",
            label: f("generated.specJson"),
            description: f("generated.specJsonHint"),
            value: y,
            onChange: (z) => w(z.currentTarget.value),
            autosize: !0,
            minRows: 8,
            maxRows: 18,
            styles: { input: { fontFamily: "var(--mantine-font-family-monospace)", fontSize: "0.8rem" } }
          }
        ) : null,
        j ? /* @__PURE__ */ l.jsx(ia, { id: "generated-error", color: "red", variant: "light", children: j }) : null,
        /* @__PURE__ */ l.jsxs(Fo, { justify: "flex-end", gap: "sm", mt: "sm", children: [
          /* @__PURE__ */ l.jsx(re, { type: "button", variant: "default", onClick: O, children: f("common.cancel") }),
          /* @__PURE__ */ l.jsx(re, { id: "generated-confirm", type: "submit", loading: N, children: f(R ? "generated.replaceConfirm" : "generated.insertConfirm") })
        ] })
      ] }) })
    }
  );
}
function IC() {
  const e = window.document.createElement("div");
  e.dataset.island = "generated-dialog", window.document.body.append(e);
  const t = {};
  Ue("generated-dialog", e, /* @__PURE__ */ l.jsx(MC, { controller: t }));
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
let $o, _r = { phase: "idle" };
const Lc = /* @__PURE__ */ new Set();
let ni = null;
const En = {
  configure(e) {
    $o = e;
  },
  subscribe(e) {
    return Lc.add(e), () => {
      Lc.delete(e);
    };
  },
  snapshot: () => _r,
  busy: () => _r.phase !== "idle",
  status(e) {
    pn({ status: e });
  },
  cancel() {
    ni?.abort();
  }
};
function pn(e) {
  _r = { ..._r, ...e };
  for (const t of Lc) t();
}
function dv(e) {
  switch (e instanceof Me ? e.code : "") {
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
async function AC() {
  if (!En.busy()) {
    pn({ phase: "checking", error: void 0, note: void 0 });
    try {
      const e = await Wa("check");
      $o.status(e), pn({ phase: "idle", note: e.newer ? void 0 : "updates.current" });
    } catch (e) {
      pn({ phase: "idle", error: dv(e) });
    }
  }
}
function uv(e, t, n) {
  const o = t.studio?.restart;
  return !!o && e.requestId === o.requestId && t.current === (o.rolledBack ? e.current : e.target) && e.workspace === n.workspace && e.executable === n.executable && !n.tokenRequired;
}
async function LC(e) {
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
      if (uv(e, o, r)) return !0;
    } catch {
    }
  }
  return !1;
}
async function $C() {
  const e = _r.status;
  if (En.busy() || !e?.studio?.canInstall || !e.newer || !e.latest) return;
  if ($o.canSave && !$o.canSave()) {
    pn({ phase: "idle", error: "updates.saveFailed", note: void 0 });
    return;
  }
  const t = [...crypto.getRandomValues(new Uint8Array(16))].map((r) => r.toString(16).padStart(2, "0")).join(""), n = new AbortController(), o = $o.failedWrites();
  ni = n, pn({ phase: "downloading", error: void 0, note: void 0 });
  try {
    const r = await ui(), s = { requestId: t, current: e.current, target: e.latest, workspace: r.workspace, executable: r.executable };
    if ((await Wa("install", t, e.latest, n.signal)).phase !== "ready") throw new Error();
    n.signal.throwIfAborted(), ni = null, pn({ phase: "saving" }), await $o.save(s, o), pn({ phase: "restarting" });
    try {
      await Wa("restart", t);
    } catch (i) {
      if (i instanceof Me) throw i;
    }
    if (pn({ phase: "reconnecting" }), await LC(s)) {
      window.location.reload();
      return;
    }
    pn({ phase: "idle", error: "updates.reconnectFailed" });
  } catch (r) {
    await Wa("cancel", t).catch(() => {
    }), $o.discard();
    const s = n.signal.aborted;
    pn({
      phase: "idle",
      error: s ? void 0 : _r.phase === "saving" ? "updates.saveFailed" : dv(r),
      note: s ? "updates.cancelled" : void 0
    });
  } finally {
    ni = null;
  }
}
function DC(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function OC({ controller: e }) {
  const { status: t, phase: n, error: o, note: r } = m.useSyncExternalStore(En.subscribe, En.snapshot), s = t?.studio, a = n !== "idle", { colorScheme: i, setColorScheme: c } = Ww(), [d, u] = m.useState(!1), [p, h] = m.useState("settings-agents");
  Ae();
  const v = m.useRef(null), g = m.useRef(null), y = m.useRef(null);
  function w(j = "settings-agents", k) {
    h(j), k && (v.current && (v.current.checked = k.follow), g.current && (g.current.value = k.language)), u(!0);
  }
  function x() {
    En.busy() || u(!1);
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
  return /* @__PURE__ */ l.jsx(ft, { ref: y, id: "settings-dialog", "data-state": d ? "open" : "closed", opened: d, onClose: x, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, keepMountedMode: "display-none", children: /* @__PURE__ */ l.jsx("form", { id: "settings-form", onSubmit: C, children: /* @__PURE__ */ l.jsxs(pe, { gap: "md", children: [
    /* @__PURE__ */ l.jsxs(je, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: f("settings.preferences") }),
        /* @__PURE__ */ l.jsx(X, { component: "h2", fw: 700, children: f("settings.openButton") })
      ] }),
      /* @__PURE__ */ l.jsx(re, { id: "settings-close", type: "submit", value: "cancel", variant: "subtle", disabled: a, title: f("common.close"), "aria-label": f("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ l.jsxs($e, { value: p, onChange: (j) => {
      a || h(j);
    }, variant: "separated", keepMounted: !0, keepMountedMode: "display-none", children: [
      /* @__PURE__ */ l.jsxs($e.Item, { id: "settings-agents", className: "settings-section", value: "settings-agents", children: [
        /* @__PURE__ */ l.jsx($e.Control, { children: /* @__PURE__ */ l.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-robot", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(pe, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: f("settings.collaboration") }),
            /* @__PURE__ */ l.jsx(X, { id: "settings-agents-heading", fw: 600, children: f("settings.aiAgents") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx($e.Panel, { children: /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(re, { id: "agents", type: "button", leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-plugs-connected", "aria-hidden": "true" }), children: f("agents.dialogTitle") }),
          /* @__PURE__ */ l.jsx(jn, { id: "setting-follow", ref: v, defaultChecked: !0, label: f("agents.followChanges") }),
          /* @__PURE__ */ l.jsx(X, { size: "sm", c: "dimmed", children: f("agents.followHint") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs($e.Item, { id: "settings-document", className: "settings-section", value: "settings-document", children: [
        /* @__PURE__ */ l.jsx($e.Control, { children: /* @__PURE__ */ l.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-file", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(pe, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: f("settings.project") }),
            /* @__PURE__ */ l.jsx(X, { id: "settings-document-heading", fw: 600, children: f("settings.projectActions") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx($e.Panel, { children: /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(re, { id: "rename-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-pencil-simple", "aria-hidden": "true" }), children: f("projects.renameButton") }),
          /* @__PURE__ */ l.jsx(re, { id: "duplicate-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-copy", "aria-hidden": "true" }), children: f("projects.duplicateButton") }),
          /* @__PURE__ */ l.jsx(re, { id: "reload", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-arrows-clockwise", "aria-hidden": "true" }), children: f("projects.reloadButton") }),
          /* @__PURE__ */ l.jsx(re, { id: "delete-project", type: "button", color: "red", variant: "light", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-trash", "aria-hidden": "true" }), children: f("projects.deleteButton") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs($e.Item, { id: "settings-fonts", className: "settings-section", value: "settings-fonts", children: [
        /* @__PURE__ */ l.jsx($e.Control, { children: /* @__PURE__ */ l.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-text-aa", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(pe, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: f("settings.workspace") }),
            /* @__PURE__ */ l.jsx(X, { id: "settings-fonts-heading", fw: 600, children: f("toolbar.fontsButton") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx($e.Panel, { children: /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(X, { className: "hint", size: "sm", c: "dimmed", children: f("fonts.settingsHint") }),
          /* @__PURE__ */ l.jsx(re, { id: "settings-fonts-open", type: "button", variant: "default", leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-arrow-square-out", "aria-hidden": "true" }), children: f("fonts.openTools") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs($e.Item, { id: "settings-application", className: "settings-section", value: "settings-application", children: [
        /* @__PURE__ */ l.jsx($e.Control, { children: /* @__PURE__ */ l.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-gear-six", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(pe, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: f("settings.application") }),
            /* @__PURE__ */ l.jsx(X, { id: "settings-application-heading", fw: 600, children: f("settings.updatesControl") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx($e.Panel, { children: /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(So, { id: "setting-language", ref: g, label: /* @__PURE__ */ l.jsx("span", { "data-i18n": "settings.languageLabel", children: f("settings.languageLabel") }), defaultValue: "en", data: [
            { value: "en", label: f("settings.languageEnglish") },
            { value: "fr", label: f("settings.languageFrench") },
            { value: "de", label: f("settings.languageGerman") }
          ] }),
          /* @__PURE__ */ l.jsx(
            nn.Wrapper,
            {
              id: "setting-appearance-wrapper",
              label: f("settings.appearance"),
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
                    { value: "system", label: f("settings.appearanceSystem") },
                    { value: "light", label: f("settings.appearanceLight") },
                    { value: "dark", label: f("settings.appearanceDark") }
                  ]
                }
              )
            }
          ),
          /* @__PURE__ */ l.jsxs(pe, { id: "setting-program", gap: 2, children: [
            /* @__PURE__ */ l.jsxs(X, { size: "sm", children: [
              /* @__PURE__ */ l.jsx("span", { "data-i18n": "settings.version", children: f("settings.version") }),
              " ",
              /* @__PURE__ */ l.jsx("code", { id: "setting-version" })
            ] }),
            /* @__PURE__ */ l.jsxs(X, { size: "sm", children: [
              /* @__PURE__ */ l.jsx("span", { "data-i18n": "settings.executable", children: f("settings.executable") }),
              " ",
              /* @__PURE__ */ l.jsx("code", { id: "setting-executable", style: { wordBreak: "break-all" } })
            ] })
          ] }),
          /* @__PURE__ */ l.jsx(re, { id: "shutdown", type: "button", color: "red", variant: "light", hidden: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-power", "aria-hidden": "true" }), children: f("app.stop") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs($e.Item, { id: "settings-updates", className: "settings-section", value: "settings-updates", children: [
        /* @__PURE__ */ l.jsx($e.Control, { children: /* @__PURE__ */ l.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx(X, { fw: 600, children: f("updates.title") })
        ] }) }),
        /* @__PURE__ */ l.jsx($e.Panel, { children: /* @__PURE__ */ l.jsxs(pe, { gap: "sm", "aria-busy": a, children: [
          /* @__PURE__ */ l.jsxs(je, { gap: "lg", children: [
            /* @__PURE__ */ l.jsxs(pe, { gap: 0, children: [
              /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: f("updates.installed") }),
              /* @__PURE__ */ l.jsx(X, { fw: 600, id: "update-installed", children: t?.current ?? "—" })
            ] }),
            /* @__PURE__ */ l.jsxs(pe, { gap: 0, children: [
              /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: f("updates.available") }),
              /* @__PURE__ */ l.jsx(X, { fw: 600, id: "update-available", children: t?.latest ?? f("updates.unknown") })
            ] }),
            /* @__PURE__ */ l.jsxs(pe, { gap: 0, children: [
              /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: f("updates.installation") }),
              /* @__PURE__ */ l.jsx(X, { fw: 600, id: "update-owner", children: s ? f(`updates.owner.${s.owner}`) : f("updates.owner.hosted") })
            ] })
          ] }),
          s?.owner === "managed" && /* @__PURE__ */ l.jsx(X, { size: "sm", children: f("updates.managed", { manager: s.manager ?? "" }) }),
          s?.owner === "repair" && /* @__PURE__ */ l.jsx(X, { size: "sm", children: f("updates.repair") }),
          !s && /* @__PURE__ */ l.jsx(X, { size: "sm", children: f("updates.unavailable") }),
          s?.canInstall && t?.newer && /* @__PURE__ */ l.jsx(X, { size: "sm", children: f("updates.explain") }),
          /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
            /* @__PURE__ */ l.jsx(
              re,
              {
                id: "update-check-now",
                type: "button",
                variant: "default",
                disabled: !s || a,
                onClick: () => {
                  AC();
                },
                children: f("updates.checkNow")
              }
            ),
            s?.canInstall && t?.newer && /* @__PURE__ */ l.jsx(
              re,
              {
                id: "update-restart",
                type: "button",
                disabled: a,
                onClick: () => {
                  $C();
                },
                children: f("updates.install")
              }
            ),
            n === "downloading" && /* @__PURE__ */ l.jsx(
              re,
              {
                type: "button",
                variant: "subtle",
                id: "update-cancel",
                onClick: En.cancel,
                children: f("common.cancel")
              }
            )
          ] }),
          /* @__PURE__ */ l.jsxs(je, { gap: "xs", "aria-live": "polite", hidden: !a && !o && !r, children: [
            a && /* @__PURE__ */ l.jsx(Rh, { size: "xs" }),
            /* @__PURE__ */ l.jsx(X, { id: "update-note", size: "sm", role: o ? "alert" : "status", c: o ? "red" : void 0, children: a ? f(`updates.phase.${n}`) : o ? f(o) : r ? f(r) : "" })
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
function zC() {
  const e = DC("settings-dialog-mount"), t = { current: null };
  return Ue("settings", e, /* @__PURE__ */ l.jsx(OC, { controller: t })), {
    open: (n, o) => t.current?.open(n, o),
    close: () => t.current?.close(),
    isOpen: () => t.current?.isOpen() ?? !1
  };
}
const Sr = ["margins", "bleed"], Ci = [
  "width",
  "height",
  ...Sr.flatMap((e) => hn.map((t) => `${e}.${t}`))
], $c = () => ({ texts: {} }), fv = (e, t) => JSON.stringify(e) === JSON.stringify(t);
function Br(e, t) {
  if (t === "width" || t === "height") return String(e[t]);
  const [n, o] = t.split(".");
  return qb(e[n])[o];
}
function Vr(e, t, n) {
  return e.texts[n]?.text ?? Br(t, n);
}
function pv(e, t) {
  if (e.bad) return !1;
  const n = e.text.trim();
  return n === t || n !== "" && t !== "" && Number(n) === Number(t);
}
function Qf(e, t, n, o, r) {
  const s = Br(t, n), a = { text: o, base: e.texts[n]?.base ?? s, ...r ? { bad: r } : {} };
  pv(a, s) ? delete e.texts[n] : e.texts[n] = a;
}
function Dc(e, t, n, o) {
  const r = t.background ?? null;
  fv(o ? null : n, r) ? delete e.background : e.background = { color: n, transparent: o, base: e.background ? e.background.base : r };
}
function hv(e, t) {
  for (const n of Ci) {
    const o = e.texts[n];
    o && pv(o, Br(t, n)) && delete e.texts[n];
  }
  e.background && Dc(e, t, e.background.color, e.background.transparent);
}
function sc(e) {
  return !e.background && e.badColor === void 0 && Object.keys(e.texts).length === 0;
}
function Ei(e) {
  return !!(e.texts.width || e.texts.height);
}
function FC(e, t, n) {
  const o = hn.map((r) => `${n}.${r}`);
  return {
    changed: o.some((r) => e.texts[r]),
    allEmpty: o.every((r) => !e.texts[r]?.bad && Vr(e, t, r).trim() === "")
  };
}
function _C(e, t, n) {
  const o = e.texts[n];
  if (n !== "width" && n !== "height" && !o?.bad && Vr(e, t, n).trim() === "") {
    const a = FC(e, t, n.split(".")[0]);
    return a.changed && !a.allEmpty ? "side" : null;
  }
  if (!o) return null;
  const r = o.text.trim(), s = Number(r);
  return n === "width" || n === "height" ? o.bad || r === "" || !Number.isFinite(s) || s <= 0 ? "dimension" : null : o.bad || !Number.isFinite(s) || s < 0 ? "inset" : null;
}
function BC(e, t) {
  const n = Ci.filter((o) => {
    const r = e.texts[o];
    return r && r.base !== Br(t, o);
  });
  return e.background && !fv(e.background.base, t.background ?? null) && n.push("background"), n;
}
function Oa(e, t, n) {
  const o = hn.filter((r) => !e.texts[`${n}.${r}`]?.bad).map((r) => Vr(e, t, `${n}.${r}`).trim());
  return o.every((r) => r === o[0]);
}
function mv(e, t) {
  const n = (s) => {
    if (!hn.some((c) => e.texts[`${s}.${c}`])) return {};
    const a = Object.fromEntries(hn.map((c) => [c, Vr(e, t, `${s}.${c}`)])), i = Wb(a);
    return { [s]: i && { ...t[s], ...i } };
  }, { width: o, height: r } = e.texts;
  return {
    op: "updateCanvas",
    ...o ? { width: Number(o.text) } : {},
    ...r ? { height: Number(r.text) } : {},
    ...Ei(e) ? { anchor: e.anchor ?? "top-left" } : {},
    ...e.background ? { background: e.background.transparent ? null : e.background.color } : {},
    ...n("margins"),
    ...n("bleed")
  };
}
function VC(e, t) {
  const n = mv(e, t);
  if (!("margins" in n) && !Ei(e)) return null;
  const o = "margins" in n ? n.margins : t.margins;
  if (!o) return null;
  const r = n.width ?? t.width, s = n.height ?? t.height, a = (o.left ?? 0) + (o.right ?? 0), i = (o.top ?? 0) + (o.bottom ?? 0);
  return a >= r ? { axis: "width", total: a, size: r } : i >= s ? { axis: "height", total: i, size: s } : null;
}
function HC(e, t) {
  return structuredClone({ ...e, ...t, texts: { ...e.texts, ...t?.texts } });
}
function UC(e, t) {
  const n = e ? structuredClone(e) : $c();
  return hv(n, t), n;
}
function ep(e) {
  const t = e && typeof e == "object" ? e.texts : null;
  return typeof t == "object" && t !== null;
}
const _s = "assemblash-restart-v1";
function qC(e) {
  const t = JSON.stringify(e);
  if (sessionStorage.setItem(_s, t), sessionStorage.getItem(_s) !== t) throw new Error("could not save the view");
}
function WC() {
  const e = `${_s}.probe`;
  try {
    sessionStorage.setItem(e, "1");
    const t = sessionStorage.getItem(e) === "1";
    return sessionStorage.removeItem(e), t;
  } catch {
    return !1;
  }
}
function gv() {
  try {
    sessionStorage.removeItem(_s);
  } catch {
  }
}
async function KC() {
  try {
    const e = sessionStorage.getItem(_s);
    if (!e) return null;
    const t = JSON.parse(e);
    if (!t.identity || !Array.isArray(t.tabs) || !Array.isArray(t.runs)) return null;
    const [n, o] = await Promise.all([oh(), ui()]);
    if (!uv(t.identity, n, o)) return null;
    for (const s of t.tabs)
      if (!Array.isArray(s.selection) || !s.selection.every((a) => typeof a == "string") || typeof s.layerQuery != "string" || !["history", "properties", "activity", "layers"].includes(s.activeDock) || s.pageCanvases !== void 0 && !(Array.isArray(s.pageCanvases) && s.pageCanvases.every(Array.isArray)) || s.pan && (!Number.isFinite(s.pan.x) || !Number.isFinite(s.pan.y)) || s.zoom !== null && !Number.isFinite(s.zoom) || s.template && (!Array.isArray(s.template.batch) || !Array.isArray(s.template.values) || !s.template.values.every((a) => Array.isArray(a) && a.every((i) => typeof i == "string")))) return null;
    let r = !1;
    for (const s of t.tabs) {
      s.canvas && !ep(s.canvas) && (delete s.canvas, r = !0);
      const a = s.pageCanvases?.filter(([, i]) => ep(i));
      a && a.length !== s.pageCanvases.length && (s.pageCanvases = a, r = !0);
    }
    return { view: t, rolledBack: n.studio?.restart?.rolledBack ?? !1, canvasDropped: r };
  } catch {
    return null;
  }
}
function GC(e, t) {
  const n = new Set(t), o = e.filter((a) => !n.has(a)), r = e.findIndex((a) => n.has(a)), s = r < 0 ? o.length : e.slice(0, r).filter((a) => !n.has(a)).length;
  return [...o.slice(0, s), ...t, ...o.slice(s)];
}
const Hr = 64;
class YC {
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
    if (this.entries.length >= Hr) throw new RangeError(`at most ${Hr} tabs`);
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
function uu(e) {
  const t = { projects: [], active: null };
  if (!e || typeof e != "object" || Array.isArray(e)) return t;
  const n = e.projects;
  if (!Array.isArray(n)) return t;
  const o = [];
  for (const s of n)
    if (!(typeof s != "string" || s.length === 0 || o.includes(s)) && (o.push(s), o.length === Hr))
      break;
  const r = e.active;
  return {
    projects: o,
    active: typeof r == "string" && o.includes(r) ? r : o[0] ?? null
  };
}
function XC(e, t) {
  const n = t.trim().toLocaleLowerCase();
  return e.filter((o) => !n || o.toLocaleLowerCase().includes(n));
}
function JC(e, t, n = Hr) {
  if (e.length === 0) return { kind: "empty" };
  const o = e.filter((r) => !t.includes(r));
  return t.length + o.length > n ? { kind: "tooMany", count: e.length, max: n } : { kind: "open", pages: [...e], toOpen: o, order: GC(t, e) };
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
function ZC({ host: e, controller: t, boundary: n }) {
  const [o, r] = m.useState({
    projects: [],
    query: "",
    currentProject: null,
    unreadable: []
  }), [s, a] = m.useState(""), i = m.useRef(""), [c, d] = m.useState(f("projects.searchPlaceholder")), [u, p] = m.useState(!1), [h, v] = m.useState(-1), [g, y] = m.useState(t.pageSets), w = Ae(), x = m.useRef(null), C = m.useRef(!1), j = m.useRef(void 0), k = m.useRef(o);
  k.current = o, m.useEffect(() => (t.setProjects = (E) => {
    if (k.current = E, r(E), v(-1), !E.query) {
      const I = E.currentProject ? E.projects.find((P) => P.id === E.currentProject) : void 0;
      d(I?.name ?? I?.id ?? (E.projects.length ? f("projects.searchPlaceholder") : f("projects.none")));
    }
  }, t.setCurrentProject = (E) => {
    const I = k.current, P = { ...I, currentProject: E };
    k.current = P, r(P);
    const F = E ? I.projects.find((H) => H.id === E) : void 0;
    d(F?.name ?? F?.id ?? (I.projects.length ? f("projects.searchPlaceholder") : f("projects.none")));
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
    k.current = I, r(I), d(E.name ?? E.id), i.current = "", a(""), x.current && (x.current.value = ""), x.current?.blur(), N(!1), e.openProject(E.id);
  }
  function O(E) {
    i.current = E, a(E), window.clearTimeout(j.current), j.current = window.setTimeout(() => e.search(E.trim()), 150);
  }
  function T(E) {
    i.current = "", a(""), x.current && (x.current.value = ""), x.current?.blur(), N(!1), e.openPageSet(E);
  }
  const $ = XC(g, s), R = o.projects.length + $.length, B = (E) => E < o.projects.length ? `project-option-${E}` : `page-set-option-${E - o.projects.length}`;
  function z(E) {
    if (u || N(!0), R === 0) return;
    const I = E > 0 ? 0 : R - 1, P = h < 0 ? I : Math.max(0, Math.min(R - 1, h + E));
    v(P), window.requestAnimationFrame(() => {
      document.getElementById(B(P))?.scrollIntoView({ block: "nearest" });
    });
  }
  const _ = s.trim().toLocaleLowerCase(), D = o.unreadable.filter((E) => !_ || E.id.toLocaleLowerCase().includes(_)), V = o.projects.length === 0 && $.length === 0 && D.length === 0 ? o.query ? f("projects.noMatching") : f("projects.none") : "", M = u && h >= 0 && h < R ? B(h) : void 0;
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
          const I = x.current?.value ?? i.current;
          I !== i.current && (i.current = I, a(I));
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
    /* @__PURE__ */ l.jsx(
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
          u && o.projects.map((E, I) => /* @__PURE__ */ l.jsxs(
            re,
            {
              id: `project-option-${I}`,
              className: `project-option${I === h ? " active" : ""}`,
              styles: ac,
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
          u && D.map((E) => /* @__PURE__ */ l.jsxs(
            re,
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
                /* @__PURE__ */ l.jsx("strong", { children: E.id }),
                /* @__PURE__ */ l.jsx("span", { className: "project-option-count", children: f("projects.unreadable") })
              ]
            },
            `unreadable:${E.id}`
          )),
          u && $.length > 0 ? /* @__PURE__ */ l.jsx("p", { className: "project-options-heading", role: "presentation", children: f("pageSets.heading") }) : null,
          u && $.map((E, I) => /* @__PURE__ */ l.jsxs(
            re,
            {
              id: `page-set-option-${I}`,
              className: `project-option page-set-option${o.projects.length + I === h ? " active" : ""}`,
              styles: ac,
              type: "button",
              variant: "subtle",
              title: f("pageSets.openLabel", { set: E }),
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
                /* @__PURE__ */ l.jsx("span", { className: "project-option-count", children: f("pageSets.option") })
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
function QC(e, t) {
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
    /* @__PURE__ */ l.jsx(
      ZC,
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
function eE(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function tp(e) {
  return e.kind ?? "text";
}
const tE = 384;
function nE({ host: e, projectController: t }) {
  const [n, o] = m.useState([]), [r, s] = m.useState(() => /* @__PURE__ */ new Map()), [a, i] = m.useState([]), [c, d] = m.useState(""), [u, p] = m.useState([]), [h, v] = m.useState(!1), [g, y] = m.useState(!1);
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
      const H = URL.createObjectURL(await pi(fi(M, F.name), F));
      return C.current.push(H), { variant: F, url: H };
    }));
    p(P);
  }
  async function R(M) {
    await e.guard(f("templates.downloadButton"), async (E) => {
      const I = URL.createObjectURL(await pi(fi(E, M.name), M)), P = document.createElement("a");
      P.href = I, P.download = `${M.name}.png`, P.click(), setTimeout(() => URL.revokeObjectURL(I), 1e3);
    });
  }
  async function B(M, E) {
    await e.guard(M, async (I) => {
      const P = await Gb(I, E, 1, tE);
      await $(I, P), e.say(Ke("templates.renderedCount", P.variants.length, {
        what: M,
        version: ve(P.templateVersion)
      }));
    });
  }
  async function z(M = null) {
    const E = e.project();
    if (s(/* @__PURE__ */ new Map()), i([]), d(""), L(), p([]), !E) {
      o([]), j.current = !1, v(!1);
      return;
    }
    const I = await Kb(E), P = I.isTemplate ? I.slots : [];
    o(P), j.current = P.length > 0, v(P.length > 0);
    const F = /* @__PURE__ */ new Map();
    for (const H of P)
      tp(H) === "color" && F.set(H.name, "#000000");
    if (M) {
      for (const [H, A] of M.values)
        P.some((U) => U.name === H) && F.set(H, A);
      i([...M.batch]), d(M.variantName);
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
    M.currentTarget.value = "", E && await e.guard(f("templates.loadValues"), async (I) => {
      if (E.name.toLowerCase().endsWith(".csv")) {
        const H = await Yb(I, await E.text());
        i(H), e.say(Ke("templates.loadedVariants", H.length, { file: E.name }));
        return;
      }
      const P = JSON.parse(await E.text());
      if (!Array.isArray(P)) throw new Error(f("templates.expectedArray"));
      const F = [];
      for (const H of P) {
        const A = H;
        if (typeof A.name != "string") throw new Error(f("templates.missingName"));
        const U = {};
        for (const [J, te] of Object.entries(A.values ?? {})) U[J] = String(te);
        F.push({ name: A.name, values: U });
      }
      i(F), e.say(Ke("templates.loadedVariants", F.length, { file: E.name }));
    });
  }
  async function D(M) {
    const E = M.currentTarget.files?.[0];
    M.currentTarget.value = "";
    const I = w;
    x(null), !(!E || !I) && await e.guard(f("templates.importImage"), async (P) => {
      const F = await md(P, null, E);
      T(I, F.asset.id), await e.refresh(), s((H) => new Map(H)), e.say(f("templates.importedImage", { file: E.name, slot: I }));
    });
  }
  const V = e.document()?.assets ?? [];
  return /* @__PURE__ */ l.jsxs(pe, { component: "section", id: "templates", className: g ? "templates open" : "templates", hidden: !h, gap: "md", "aria-label": f("templates.drawerLabel"), children: [
    /* @__PURE__ */ l.jsxs(je, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: f("templates.workspace") }),
        /* @__PURE__ */ l.jsx(X, { component: "h2", fw: 700, children: f("templates.buildVariants") })
      ] }),
      /* @__PURE__ */ l.jsx(re, { id: "templates-close", type: "button", variant: "subtle", title: f("templates.close"), "aria-label": f("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 18rem), 1fr))", gap: "var(--mantine-spacing-md)" }, children: [
      /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
        /* @__PURE__ */ l.jsx(X, { component: "h3", fw: 600, children: f("templates.fillSlots") }),
        /* @__PURE__ */ l.jsx(pe, { id: "slot-form", gap: "sm", children: n.map((M) => {
          const E = tp(M), I = r.get(M.name) ?? (E === "color" ? "#000000" : "");
          return /* @__PURE__ */ l.jsxs(pe, { gap: 4, "data-slot": M.name, children: [
            E === "image" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
              /* @__PURE__ */ l.jsx(Rr, { label: `${M.name}${M.required ? " *" : ""}`, title: M.description ?? void 0, "data-slot": M.name, value: r.get(M.name) ?? "", onChange: (P) => T(M.name, P ?? ""), data: [{ value: "", label: f(V.length ? "templates.leaveAsIs" : "templates.noImages") }, ...V.map((P) => ({ value: P.id, label: P.path }))] }),
              /* @__PURE__ */ l.jsx(re, { type: "button", size: "xs", variant: "default", onClick: () => {
                x(M.name), k.current?.click();
              }, children: f("templates.importButton") })
            ] }) : E === "color" ? /* @__PURE__ */ l.jsx(Qe, { type: "color", label: `${M.name}${M.required ? " *" : ""}`, title: M.description ?? void 0, "data-slot": M.name, value: I, onChange: (P) => T(M.name, P.currentTarget.value) }) : /* @__PURE__ */ l.jsx(Qe, { label: `${M.name}${M.required ? " *" : ""}`, title: M.description ?? void 0, "data-slot": M.name, value: I, onChange: (P) => T(M.name, P.currentTarget.value) }),
            M.description && /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: M.description })
          ] }, M.name);
        }) }),
        /* @__PURE__ */ l.jsx("input", { ref: k, id: "slot-image-file", type: "file", accept: "image/*,.svg", hidden: !0, onChange: (M) => {
          D(M);
        } }),
        /* @__PURE__ */ l.jsxs(je, { align: "end", wrap: "wrap", children: [
          /* @__PURE__ */ l.jsx(re, { id: "preview-variant", type: "button", onClick: () => {
            B(f("templates.preview"), [{ name: "preview", values: O() }]);
          }, children: f("templates.preview") }),
          /* @__PURE__ */ l.jsx(Qe, { id: "variant-name", label: f("templates.variantName"), value: c, onChange: (M) => d(M.currentTarget.value) }),
          /* @__PURE__ */ l.jsx(re, { id: "add-variant", type: "button", variant: "default", onClick: () => {
            const M = c.trim();
            if (!M) {
              e.say(f("templates.variantNameRequired"), "error");
              return;
            }
            i((E) => [...E, { name: M, values: O() }]), d(""), e.say(f("templates.addedToBatch", { name: M }));
          }, children: f("templates.addToBatch") })
        ] })
      ] }),
      /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
        /* @__PURE__ */ l.jsx(X, { component: "h3", fw: 600, children: f("templates.batch") }),
        /* @__PURE__ */ l.jsx(pe, { component: "ol", id: "variant-rows", gap: "xs", m: 0, p: 0, children: a.map((M, E) => /* @__PURE__ */ l.jsx(Qt, { component: "li", withBorder: !0, p: "xs", children: /* @__PURE__ */ l.jsxs(je, { justify: "space-between", align: "flex-start", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsxs(pe, { gap: 2, style: { minWidth: 0 }, children: [
            /* @__PURE__ */ l.jsx(X, { fw: 600, children: M.name }),
            /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: Object.entries(M.values).map(([I, P]) => `${I}=${P}`).join("  ") })
          ] }),
          /* @__PURE__ */ l.jsx(re, { type: "button", size: "xs", variant: "subtle", onClick: () => i((I) => I.filter((P, F) => F !== E)), children: f("templates.removeButton") })
        ] }) }, `${E}-${M.name}`)) }),
        /* @__PURE__ */ l.jsx("input", { ref: N, id: "values-file", type: "file", accept: "application/json,.json,text/csv,.csv", hidden: !0, onChange: (M) => {
          _(M);
        } }),
        /* @__PURE__ */ l.jsxs(je, { wrap: "wrap", children: [
          /* @__PURE__ */ l.jsx(re, { id: "load-values", type: "button", variant: "default", onClick: () => N.current?.click(), children: f("templates.loadJson") }),
          /* @__PURE__ */ l.jsx(re, { id: "render-batch", type: "button", disabled: !a.length, onClick: () => {
            B(f("templates.renderBatch"), a);
          }, children: a.length ? Ke("templates.renderVariants", a.length) : f("templates.renderBatch") }),
          /* @__PURE__ */ l.jsx(re, { id: "clear-batch", type: "button", variant: "default", disabled: !a.length, onClick: () => i([]), children: f("templates.clear") })
        ] })
      ] }),
      /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
        /* @__PURE__ */ l.jsx(X, { component: "h3", fw: 600, children: f("templates.renderedVariants") }),
        /* @__PURE__ */ l.jsx("div", { id: "gallery", style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(12rem, 1fr))", gap: "var(--mantine-spacing-sm)" }, children: u.map(({ variant: M, url: E }) => /* @__PURE__ */ l.jsxs(Qt, { component: "figure", withBorder: !0, p: "sm", m: 0, children: [
          /* @__PURE__ */ l.jsx("img", { src: E, alt: f("templates.variantAlt", { name: M.name }), decoding: "async", style: { display: "block", width: "100%", height: "auto" } }),
          /* @__PURE__ */ l.jsxs(pe, { component: "figcaption", gap: 4, mt: "sm", children: [
            /* @__PURE__ */ l.jsx(X, { component: "strong", children: M.name }),
            /* @__PURE__ */ l.jsx(X, { size: "xs", children: f("templates.bytesSize", { width: ve(M.width), height: ve(M.height), bytes: ve(M.bytes) }) }),
            /* @__PURE__ */ l.jsx(X, { component: "code", size: "xs", title: M.hash, children: M.hash.replace(/^sha256:/, "").slice(0, 12) }),
            /* @__PURE__ */ l.jsx(re, { type: "button", variant: "default", size: "xs", onClick: () => {
              R(M);
            }, children: f("templates.downloadButton") })
          ] })
        ] }, `${M.name}-${M.hash}`)) })
      ] })
    ] })
  ] });
}
function oE(e) {
  const t = eE("templates-mantine-mount"), n = { current: null };
  return Ue("templates", t, /* @__PURE__ */ l.jsx(nE, { host: e, projectController: n })), {
    projectChanged: async (o) => {
      await n.current?.projectChanged(o);
    },
    draft: () => n.current?.draft() ?? { values: /* @__PURE__ */ new Map(), batch: [], variantName: "" },
    setOpen: (o) => n.current?.setOpen(o),
    isVisible: () => n.current?.isVisible() ?? !1
  };
}
function np(e, t) {
  return !!(e?.group && t?.group && e.group.set === t.group.set);
}
const ic = "application/x-assemblash-tab";
function rE({ images: e, id: t, revision: n }) {
  const o = m.useRef(null);
  return m.useEffect(() => {
    if (n !== null && o.current)
      return e.watch(o.current, t, `${Xb(t)}?view=tab`);
  }, [e, t, n]), /* @__PURE__ */ l.jsx("span", { className: "project-tab-thumb", "aria-hidden": "true", children: /* @__PURE__ */ l.jsx("img", { ref: o, alt: "", "data-tab-thumbnail": t, draggable: !1 }) });
}
function sE({ host: e, bind: t }) {
  Ae();
  const [n, o] = m.useState([]), [r, s] = m.useState(null), a = m.useRef(null), i = m.useRef(null);
  m.useEffect(() => {
    t(o);
  }, [t]), m.useEffect(() => {
    const g = a.current;
    g && (a.current = null, i.current?.querySelector(`[data-tab-id="${CSS.escape(g)}"]`)?.focus());
  }, [n]);
  const c = n.find((g) => g.active)?.id ?? null;
  if (m.useEffect(() => {
    c !== null && i.current?.querySelector(`[data-tab-id="${CSS.escape(c)}"]`)?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [c, n.length]), n.length === 0) return null;
  const d = n.some((g) => g.active), u = (g) => {
    const y = n[(g + n.length) % n.length];
    y && i.current?.querySelector(`[data-tab-id="${CSS.escape(y.id)}"]`)?.focus();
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
      children: n.map((g, y) => {
        const w = g.group, x = !!w && !np(n[y - 1], g), C = !!w && !np(g, n[y + 1]), j = w ? f("tabs.page", { page: w.page, count: w.count, set: w.set }) : "", k = [g.name, j, g.changed ? f("tabs.changed") : ""].filter(Boolean).join(" — ");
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
            "data-drop": r === y ? "before" : r === y + 1 && y === n.length - 1 ? "after" : void 0,
            draggable: !0,
            onDragStart: (N) => {
              N.dataTransfer.setData(ic, g.id), N.dataTransfer.effectAllowed = "move";
            },
            onDragOver: (N) => {
              N.dataTransfer.types.includes(ic) && (N.preventDefault(), N.dataTransfer.dropEffect = "move", s(v(N, y)));
            },
            onDrop: (N) => {
              const L = N.dataTransfer.getData(ic);
              if (s(null), !L) return;
              N.preventDefault();
              const O = n.findIndex(($) => $.id === L);
              let T = v(N, y);
              O >= 0 && O < T && (T -= 1), e.move(L, T);
            },
            onDragEnd: () => s(null),
            children: [
              x && w ? /* @__PURE__ */ l.jsxs("span", { className: "project-tab-group-label", "data-group-label": w.set, title: f("tabs.groupLabel", { set: w.set }), children: [
                /* @__PURE__ */ l.jsx("i", { className: "ph ph-files", "aria-hidden": "true" }),
                w.set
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
                  onKeyDown: (N) => p(N, y, g),
                  children: [
                    w && /* @__PURE__ */ l.jsx("span", { className: "project-tab-page", "data-tab-page": w.page, "aria-hidden": "true", children: w.page }),
                    /* @__PURE__ */ l.jsx(rE, { id: g.id, revision: g.revision, images: e.images }),
                    /* @__PURE__ */ l.jsx("span", { className: "project-tab-name", children: g.name }),
                    j ? /* @__PURE__ */ l.jsx("span", { className: "sr-only", children: `, ${j}` }) : null,
                    g.changed ? /* @__PURE__ */ l.jsx("span", { className: "project-tab-marker", "data-tab-marker": g.id, role: "img", "aria-label": f("tabs.changed") }) : null
                  ]
                }
              ),
              /* @__PURE__ */ l.jsx(
                Yi,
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
function aE(e, t) {
  let n = [], o = null;
  const r = (s) => {
    o = s, s(n);
  };
  return Ue("project-tabs", t, /* @__PURE__ */ l.jsx(sE, { host: e, bind: r })), {
    setTabs(s) {
      n = s, o?.(s);
    }
  };
}
const iE = 3;
class lE {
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
    if (!r.moved && Math.hypot(t - this.start.x, n - this.start.y) <= iE) return;
    const s = this.stage.page(r.axis);
    if (!s) return this.cancel();
    r.moved = !0, r.pointer = { x: t, y: n }, r.position = this.stage.overRuler(r.axis, t, n) ? null : Jb(r.axis === "vertical" ? t : n, s.from, s.scale, s.size), o && (this.saidRemoval = r.position === null, this.stage.draw(r));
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
let vv = null;
const Oc = /* @__PURE__ */ new Set();
function op(e) {
  vv = e;
  for (const t of Oc) t();
}
function cE(e) {
  return Oc.add(e), () => {
    Oc.delete(e);
  };
}
function yv(e) {
  switch (e.fault) {
    case "duplicate":
      return f("guides.duplicate");
    case "outside":
      return f("guides.outside", { size: ve(e.size) });
    case "tooMany":
      return f("guides.tooMany", { limit: ve(Zb) });
    case "gone":
      return f("guides.gone");
    case "unreadable":
      return f("guides.unreadable");
  }
}
const lc = (e) => f(e === "vertical" ? "guides.vertical" : "guides.horizontal");
function dE({ guide: e, outside: t, name: n, edit: o, refused: r, after: s }) {
  const a = kw(e.position), [i, c] = m.useState(a), [d, u] = m.useState(null), p = m.useRef(!1), h = (g, y) => {
    if (p.current) return;
    if (g === a) return u(null);
    const w = Mh(g);
    if (w === e.position)
      return c(a), u(null);
    const x = w === null ? f("guides.notANumber") : o({ kind: "move", guide: e, position: w });
    if (x || w === null) {
      if (y) return u(x);
      c(a), u(null), x && r(x);
      return;
    }
    p.current = !0, y && s({ ...e, position: w });
  }, v = f("guides.position", { axis: lc(e.axis) });
  return /* @__PURE__ */ l.jsxs(je, { gap: "xs", wrap: "nowrap", align: "flex-start", className: "guide-row", "data-guide": n, "data-axis": e.axis, children: [
    /* @__PURE__ */ l.jsx(X, { component: "span", size: "xs", className: "guide-axis", children: lc(e.axis) }),
    /* @__PURE__ */ l.jsx(
      Qe,
      {
        size: "xs",
        className: "guide-position",
        inputMode: "decimal",
        autoComplete: "off",
        value: i,
        "data-untouched": i === a ? "" : void 0,
        "aria-label": v,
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
      yn,
      {
        type: "button",
        size: 30,
        variant: "subtle",
        color: "gray",
        className: "guide-remove",
        title: f("guides.remove"),
        "aria-label": f("guides.removeOne", { axis: lc(e.axis), position: ve(e.position) }),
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
function uE({ edit: e }) {
  const [t, n] = m.useState("vertical"), [o, r] = m.useState(""), [s, a] = m.useState(null);
  return /* @__PURE__ */ l.jsxs("form", { className: "guide-add", onSubmit: (i) => {
    i.preventDefault();
    const c = Mh(o), d = c === null ? f("guides.notANumber") : e({ kind: "add", axis: t, position: c });
    a(d), d || r("");
  }, children: [
    /* @__PURE__ */ l.jsx(
      Co,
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
    /* @__PURE__ */ l.jsx(re, { id: "guide-add", type: "submit", size: "xs", variant: "default", fullWidth: !0, children: f("guides.add") })
  ] });
}
function fE({ edit: e, refused: t }) {
  Ae();
  const n = m.useSyncExternalStore(cE, () => vv), { rulers: o } = m.useSyncExternalStore(rh, rr), r = m.useRef(null), s = m.useRef(null);
  if (m.useEffect(() => {
    const p = s.current;
    if (!p || !r.current) return;
    s.current = null;
    const h = [...r.current.querySelectorAll(".guide-row")];
    (("row" in p ? h.find((y) => y.dataset.guide === p.row) : h[Math.min(p.index, h.length - 1)])?.querySelector("row" in p ? "input" : ".guide-remove") ?? r.current.querySelector("#guide-new-position"))?.focus();
  }), !n) return null;
  const { canvas: a } = n, i = gd(a), c = /* @__PURE__ */ new Map(), d = [...i].sort((p, h) => p.axis === h.axis ? p.position - h.position : p.axis === "vertical" ? -1 : 1).map((p) => {
    const h = `${p.axis}:${p.position}`, v = c.get(h) ?? 0;
    return c.set(h, v + 1), { guide: p, name: `${h}:${v}` };
  }), u = Qb(a);
  return /* @__PURE__ */ l.jsxs(pe, { ref: r, gap: "xs", id: "guides-panel", children: [
    /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: f("guides.hint") }),
    !o && /* @__PURE__ */ l.jsx(
      re,
      {
        id: "guides-show-rulers",
        type: "button",
        size: "xs",
        variant: "subtle",
        leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-ruler", "aria-hidden": "true" }),
        onClick: () => Ui("rulers"),
        children: f("view.rulers")
      }
    ),
    u ? /* @__PURE__ */ l.jsx(X, { size: "xs", role: "status", children: f("guides.unreadable") }) : /* @__PURE__ */ l.jsx(uE, { edit: e }, wo()),
    d.length > 0 && /* @__PURE__ */ l.jsx("div", { role: "group", "aria-label": f("guides.section"), className: "guide-list", children: d.map(({ guide: p, name: h }, v) => /* @__PURE__ */ l.jsx(
      dE,
      {
        name: h,
        guide: p,
        outside: !vd(a, p),
        edit: e,
        refused: t,
        after: (g) => {
          s.current = g ? { row: `${g.axis}:${g.position}:0` } : { index: v };
        }
      },
      `${wo()}:${h}`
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
        children: f("guides.clear")
      }
    )
  ] }, n.page);
}
function pE(e, t, n) {
  return Ue("guide-panel", e, /* @__PURE__ */ l.jsx(fE, { edit: t, refused: n }));
}
const rp = 6, hE = 3, Tn = 1e-6, Ns = { guide: 0, margin: 1, page: 2, layer: 3 };
function bv(e, t, n, o, r) {
  for (const s of e) {
    if (s.visible === !1 || t.has(s.id)) continue;
    const { transform: a } = s, i = a.rotation ?? 0;
    r.push(cu({ x: a.x + n, y: a.y + o, width: a.width, height: a.height, rotation: i })), s.type === "group" && i === 0 && !a.flipHorizontal && !a.flipVertical && bv(s.children ?? [], t, n + a.x, o + a.y, r);
  }
  return r;
}
function sp(e) {
  const t = [];
  for (const n of e.filter(({ at: o }) => Number.isFinite(o)).sort((o, r) => o.at - r.at || o.rank - r.rank)) {
    const o = t[t.length - 1];
    !o || n.at - o.at > Tn ? t.push(n) : n.rank < o.rank && (t[t.length - 1] = n);
  }
  return t;
}
function ap(e, t) {
  const n = t.map(({ start: a }) => a), o = t.map(({ start: a, size: i }) => a + i), r = (a) => ({ at: a, rank: Ns.layer }), s = (a) => a.filter(Number.isFinite).sort((i, c) => i - c);
  return {
    edges: sp([...e, ...n.map(r), ...o.map(r)]),
    centres: sp([...e, ...t.map(({ start: a, size: i }) => r(a + i / 2))]),
    starts: s(n),
    ends: s(o)
  };
}
function xv({ canvas: e, layers: t, moving: n, guides: o, margins: r, view: s }) {
  const { width: a, height: i } = e, c = (x) => [0, x / 2, x].map((C) => ({ at: C, rank: Ns.page })), d = c(a), u = c(i);
  if (o)
    for (const x of gd(e))
      vd(e, x) && (x.axis === "vertical" ? d : u).push({ at: x.position, rank: Ns.guide });
  const p = r ? ex(e) : null;
  if (p) {
    for (const x of [p.left, a - p.right]) d.push({ at: x, rank: Ns.margin });
    for (const x of [p.top, i - p.bottom]) u.push({ at: x, rank: Ns.margin });
  }
  const h = Math.max(0, s?.x ?? 0), v = Math.min(a, s ? s.x + s.width : a), g = Math.max(0, s?.y ?? 0), y = Math.min(i, s ? s.y + s.height : i), w = bv(t, n, 0, 0, []).filter((x) => !s || x.x < v && x.x + x.width > h && x.y < y && x.y + x.height > g);
  return {
    x: ap(d, w.map((x) => ({ start: x.x, size: x.width }))),
    y: ap(u, w.map((x) => ({ start: x.y, size: x.height })))
  };
}
function Ni(e, t, n) {
  let o = 0, r = e.length;
  for (; o < r; ) {
    const s = o + r >> 1;
    n(e[s]) < t ? o = s + 1 : r = s;
  }
  return o;
}
const ip = (e) => e;
function wv(e, t) {
  let n = null;
  for (const [o, { value: r, lines: s }] of e.entries()) {
    const a = Ni(s, r, (i) => i.at);
    for (const i of [s[a - 1], s[a]]) {
      if (!i) continue;
      const c = Math.abs(i.at - r);
      c > t || (!n || c < n.distance - Tn || c <= n.distance + Tn && i.rank < n.rank) && (n = { edge: o, at: i.at, distance: c, rank: i.rank });
    }
  }
  return n;
}
function zc(e, t) {
  const n = e[Ni(e, t - Tn, (o) => o.at)];
  return n && n.at <= t + Tn ? n.at : void 0;
}
function mE(e, { axis: t, at: n }) {
  const { edges: o, centres: r } = t === "vertical" ? e.x : e.y;
  return zc(o, n) !== void 0 || zc(r, n) !== void 0;
}
function lp(e, t, n, o, r) {
  const s = [0, t / 2, t], a = [o.edges, o.centres, o.edges], i = wv(s.map((p, h) => ({ value: e + p + n, lines: a[h] })), r);
  if (i) {
    const p = i.at - (e + s[i.edge]), h = s.flatMap((v, g) => zc(a[g], e + v + p) ?? []);
    return { delta: p, at: [...new Set(h)] };
  }
  const c = e + n, d = o.ends[Ni(o.ends, c + r + Tn, ip) - 1], u = o.starts[Ni(o.starts, c + t - r - Tn, ip)];
  if (d !== void 0 && u !== void 0 && u - d >= t) {
    const p = d + (u - d - t) / 2;
    if (Math.abs(p - c) <= r) return { delta: p - e, at: [d, u] };
  }
  return { delta: Math.round(n) + 0, at: [] };
}
const Fc = (e, t) => [
  ...e.map((n) => ({ axis: "vertical", at: n })),
  ...t.map((n) => ({ axis: "horizontal", at: n }))
];
function gE(e, t, n, o, r) {
  if (!o) return { dx: Math.round(t) + 0, dy: Math.round(n) + 0, marks: [] };
  const s = lp(e.x, e.width, t, o.x, r), a = lp(e.y, e.height, n, o.y, r);
  return { dx: s.delta, dy: a.delta, marks: Fc(s.at, a.at) };
}
function vE(e, t, n, o, { ratio: r, centre: s }, a, i) {
  const c = (h, v, g, y, w) => {
    if (g === 0 || v <= 0) return null;
    const x = g > 0 ? h + v : h, C = g > 0 ? h : h + v, j = wv((s ? [x + y, C - y] : [x + y]).map((L) => ({ value: L, lines: w.edges })), i);
    if (!j) return null;
    const k = j.edge === 0 ? j.at - x : C - j.at, N = 1 + g * k * (s ? 2 : 1) / v;
    return N * v < Math.min(1, v) ? null : { delta: k, at: j.at, distance: j.distance, factor: N };
  }, d = { x: t.includes("e") ? 1 : t.includes("w") ? -1 : 0, y: t.includes("s") ? 1 : t.includes("n") ? -1 : 0 };
  if (r && d.x && d.y && e.width > 0 && e.height > 0) {
    const h = s ? 2 : 1, v = 1 + d.x * n * h / e.width, g = 1 + d.y * o * h / e.height, y = Math.abs(v - 1) >= Math.abs(g - 1) ? v : g, w = (k, N, L) => k * (L - 1) * N / h, x = c(e.x, e.width, d.x, w(d.x, e.width, y), a.x), C = c(e.y, e.height, d.y, w(d.y, e.height, y), a.y), j = x && (!C || x.distance <= C.distance + Tn) ? x : C;
    return j ? {
      dx: w(d.x, e.width, j.factor),
      dy: w(d.y, e.height, j.factor),
      marks: Fc(j === x ? [j.at] : [], j === x ? [] : [j.at])
    } : { dx: n, dy: o, marks: [] };
  }
  const u = c(e.x, e.width, d.x, n, a.x), p = c(e.y, e.height, d.y, o, a.y);
  return { dx: u?.delta ?? n, dy: p?.delta ?? o, marks: Fc(u ? [u.at] : [], p ? [p.at] : []) };
}
function yE(e, t) {
  return t.filter(({ axis: n, at: o }) => {
    const [r, s] = n === "vertical" ? [e.x, e.width] : [e.y, e.height];
    return Math.abs(r - o) <= Tn || Math.abs(r + s - o) <= Tn;
  });
}
const _c = (e) => e.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase();
function bE(e) {
  return e.map((t) => ({
    item: t,
    text: _c(t.label),
    extra: _c(`${t.group} ${t.keywords ?? ""}`)
  }));
}
function cp(e, t) {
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
function xE(e, t, n = 60) {
  const o = _c(t.trim()).split(/\s+/).filter(Boolean);
  if (!o.length) return e.slice(0, n).map((s) => s.item);
  const r = [];
  for (const { item: s, text: a, extra: i } of e) {
    let c = 0;
    for (const d of o)
      if (c += Math.min(cp(a, d), 4 + cp(i, d)), !Number.isFinite(c)) break;
    Number.isFinite(c) && r.push({ item: s, rank: c });
  }
  return r.sort((s, a) => s.rank - a.rank).slice(0, n).map((s) => s.item);
}
function wE(e) {
  return e === "canvas" ? f("shortcuts.canvasOnly") : e === "tabs" ? f("shortcuts.inTabs") : e === "tree" ? f("shortcuts.inTree") : e === "text" ? f("shortcuts.inText") : "";
}
function jE() {
  return /* @__PURE__ */ l.jsxs(pe, { gap: "sm", id: "shortcut-list", children: [
    sh.map(({ id: e, label: t, bindings: n }) => /* @__PURE__ */ l.jsxs(je, { gap: "xs", justify: "space-between", className: "shortcut-row", children: [
      /* @__PURE__ */ l.jsx(X, { size: "sm", children: f(t) }),
      /* @__PURE__ */ l.jsx(je, { gap: 4, children: n.map(({ keys: o, scope: r }) => /* @__PURE__ */ l.jsxs("span", { className: "shortcut-binding", children: [
        wE(r),
        " ",
        /* @__PURE__ */ l.jsx(Rs, { size: "sm", children: Yu(o) })
      ] }, o)) })
    ] }, e)),
    /* @__PURE__ */ l.jsx(X, { size: "sm", children: f("canvas.resizeHelp") }),
    /* @__PURE__ */ l.jsx(X, { size: "sm", children: f("properties.scrub") }),
    /* @__PURE__ */ l.jsxs(je, { justify: "space-between", children: [
      /* @__PURE__ */ l.jsx(X, { size: "sm", children: f("canvas.zoomLabel") }),
      /* @__PURE__ */ l.jsxs(Rs, { size: "sm", children: [
        Yu("Mod"),
        " + ",
        f("shortcuts.wheel")
      ] })
    ] })
  ] });
}
function SE({ commands: e, choose: t }) {
  const [n, o] = m.useState(""), [r, s] = m.useState(0), a = m.useRef(null), i = m.useMemo(() => bE(e), [e]), c = m.useMemo(() => xE(i, n), [i, n]);
  return m.useLayoutEffect(() => {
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
          d.hint && /* @__PURE__ */ l.jsx(Rs, { size: "xs", children: d.hint })
        ]
      },
      d.id
    )) }),
    !c.length && /* @__PURE__ */ l.jsx(X, { role: "status", size: "sm", c: "dimmed", children: f("commands.empty") }),
    /* @__PURE__ */ l.jsxs(je, { gap: "xs", justify: "flex-end", children: [
      /* @__PURE__ */ l.jsx(Rs, { children: "↵" }),
      /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: f("commands.choose") }),
      /* @__PURE__ */ l.jsx(Rs, { children: "Esc" }),
      /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: f("common.close") })
    ] })
  ] });
}
function kE(e) {
  let t = !1, n = () => {
  };
  function o() {
    Ae();
    const [r, s] = m.useState(null);
    m.useLayoutEffect(() => {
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
        title: f(r === "shortcuts" ? "shortcuts.title" : "commands.title"),
        closeButtonProps: { "aria-label": f("common.close") },
        children: r === "shortcuts" ? /* @__PURE__ */ l.jsx(jE, {}) : r && /* @__PURE__ */ l.jsx(SE, { commands: r, choose: (i) => {
          a(), requestAnimationFrame(() => i.run());
        } })
      }
    );
  }
  return Ue("command-palette", e, /* @__PURE__ */ l.jsx(o, {})), {
    isOpen: () => t,
    open: (r) => n(r),
    shortcuts: () => n("shortcuts")
  };
}
const Bs = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" }), dp = {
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
function jv({ kind: e, operation: t }) {
  return e === "undone" ? f("activity.undone") : e === "redone" ? f("activity.redone") : e === "batchApplied" ? f("activity.batch") : t && Object.hasOwn(dp, t) ? f(dp[t]) : f("activity.changed");
}
function Sv(e) {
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
function CE() {
  Ae();
  const e = ah("agents");
  return e.length === 0 ? null : /* @__PURE__ */ l.jsxs("section", { className: "activity-presence", children: [
    /* @__PURE__ */ l.jsx("strong", { children: Ke("agents.connected", e.length) }),
    /* @__PURE__ */ l.jsx("ul", { children: e.map(({ name: t, tool: n }, o) => /* @__PURE__ */ l.jsxs("li", { children: [
      Bs(n ? "pulse" : "robot"),
      /* @__PURE__ */ l.jsx("bdi", { title: t, children: t || f("activity.agent") }),
      n && /* @__PURE__ */ l.jsx("bdi", { className: "activity-tool", title: n, children: n })
    ] }, o)) })
  ] });
}
function kv(e) {
  const t = e === "pseudo" ? "en" : e;
  return {
    short: new Intl.DateTimeFormat(t, { timeStyle: "medium" }),
    full: new Intl.DateTimeFormat(t, { dateStyle: "medium", timeStyle: "medium" })
  };
}
const EE = m.memo(function({ entry: t, workspace: n, dates: o, onAction: r }) {
  Ae();
  const s = m.useId(), a = t.source === "cli" ? "cli" : t.actor.kind, i = Sv(a), c = a === "human" && t.actor.detail === "reference UI" ? null : t.actor.detail, d = t.recordedAt ? new Date(t.recordedAt) : null, u = t.layerName || t.layerId, p = t.actor.kind === "agent" && (t.kind === "applied" || t.kind === "batchApplied"), h = u && f("activity.focus", { layer: u });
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
        /* @__PURE__ */ l.jsx("strong", { className: "activity-operation", children: jv(t) }),
        t.layerId && h && /* @__PURE__ */ l.jsx(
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
            leftSection: Bs("crosshair"),
            onClick: () => {
              r?.(), Xu().focus(t);
            },
            children: /* @__PURE__ */ l.jsx("bdi", { children: u })
          }
        ),
        p && /* @__PURE__ */ l.jsxs("div", { className: "activity-revert", children: [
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
                r?.(), Xu().undo(t);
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
function Cv({ scope: e, onAction: t }) {
  Ae();
  const n = ah(e), o = wo(), r = m.useMemo(() => kv(o), [o]);
  return /* @__PURE__ */ l.jsxs("div", { className: "activity-view", children: [
    /* @__PURE__ */ l.jsx(CE, {}),
    n.length === 0 ? /* @__PURE__ */ l.jsxs("p", { className: "activity-empty", children: [
      Bs("pulse"),
      f(e === "workspace" ? "activity.emptyWorkspace" : "activity.emptyProject")
    ] }) : /* @__PURE__ */ l.jsx("ol", { className: "activity-feed", "aria-label": f(e === "workspace" ? "activity.workspace" : "activity.tab"), children: n.map((s) => /* @__PURE__ */ l.jsx(
      EE,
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
function NE() {
  Ae();
  const [e, t] = m.useState(!1), n = m.useCallback(() => t(!1), []);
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
        children: f("activity.tab")
      }
    ),
    /* @__PURE__ */ l.jsx(
      ft,
      {
        opened: e,
        onClose: n,
        title: f("activity.workspace"),
        closeButtonProps: { "aria-label": f("common.close") },
        size: "sm",
        centered: !0,
        children: e && /* @__PURE__ */ l.jsx("div", { id: "home-activity", children: /* @__PURE__ */ l.jsx(Cv, { scope: "workspace", onAction: n }) })
      }
    )
  ] });
}
const go = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" });
function Vs(e) {
  return e.name ?? (e.type === "text" ? e.text : e.type) ?? e.type;
}
function PE(e) {
  return e.type === "shape" ? { rect: "ph-square", ellipse: "ph-circle", line: "ph-line-segment", path: "ph-bezier-curve" }[yd(e) ?? ""] ?? "ph-shapes" : { text: "ph-text-t", image: "ph-image", svg: "ph-pen-nib", group: "ph-stack" }[e.type] ?? "ph-square";
}
function TE({ layer: e, offset: t, source: n }) {
  const o = m.useRef(null), r = m.useRef(n);
  r.current = n;
  const s = n && tx(e) ? nx(e, n, t) : null, [a, i] = m.useState(!1), [c, d] = m.useState(() => s ? Ju(s) : null);
  return m.useEffect(() => {
    if (!o.current || typeof IntersectionObserver > "u") return;
    const u = new IntersectionObserver((p) => i(p.some((h) => h.isIntersecting)));
    return u.observe(o.current), () => u.disconnect();
  }, []), m.useEffect(() => {
    if (!s) {
      d(null);
      return;
    }
    const u = Ju(s);
    if (u) {
      d(u);
      return;
    }
    if (!a) return;
    const p = n.project;
    return ox(p, s, () => {
      const h = r.current;
      return h && h.project === p ? rx(e, h, t) : null;
    }, d);
  }, [s, a]), /* @__PURE__ */ l.jsxs(ae, { ref: o, className: "layer-icon", "data-thumbnail": c ? "" : void 0, children: [
    go(PE(e)),
    c ? /* @__PURE__ */ l.jsx("img", { className: "layer-thumb", src: c, alt: "", draggable: !1 }) : null
  ] });
}
function za({ name: e, label: t }) {
  return /* @__PURE__ */ l.jsx("span", { className: "layer-mark", role: "img", title: f(t), "aria-label": f(t), children: go(e) });
}
function RE({ layer: e, finish: t }) {
  const n = m.useRef(null), o = m.useRef(!1);
  m.useEffect(() => {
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
      "aria-label": f("layers.renameHint"),
      onClick: (s) => s.stopPropagation(),
      onBlur: () => r(!0),
      onKeyDown: (s) => {
        s.stopPropagation(), (s.key === "Enter" || s.key === "Escape") && (s.preventDefault(), r(s.key === "Enter"));
      }
    }
  );
}
function ME({ layer: e, depth: t, parent: n, offset: o, inheritedGuard: r, snapshot: s, commands: a, elementProps: i, renaming: c, startRename: d, finishRename: u, expanded: p, hasChildren: h, toggleExpanded: v }) {
  const [g, y] = m.useState(!1), [w, x] = m.useState(!1), C = m.useRef(null);
  m.useEffect(() => () => {
    C.current && clearTimeout(C.current.timer);
  }, []);
  const j = s.selectedIds.includes(e.id), k = !r && Ds(e), N = r || !!hi(e), L = !r && !e.protected && !e.readOnly, O = ($, R) => {
    j || a.select(e.id, !1), a.contextMenu?.(e.id, $, R);
  }, T = () => {
    C.current && clearTimeout(C.current.timer);
  };
  return /* @__PURE__ */ l.jsx(
    ae,
    {
      ...i,
      className: `${i.className} layer${j ? " selected" : ""}${N ? " guarded" : ""}${e.visible === !1 ? " hidden-layer" : ""}${g ? " dragging" : ""}${w ? " drop-target" : ""}`,
      "data-id": e.id,
      "data-type": e.type,
      "data-parent": n ?? "",
      style: { ...i.style, "--layer-depth": t },
      draggable: k,
      onClick: ($) => {
        if (C.current?.fired) {
          C.current = null;
          return;
        }
        i.onClick($), a.select(e.id, $.shiftKey || $.ctrlKey || $.metaKey);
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
        const B = De(Re(s.document)), z = n ? B.find((V) => V.layer.id === n)?.layer : null, _ = z?.type === "group" ? z.children ?? [] : Re(s.document), D = Math.max(0, _.findIndex((V) => V.id === e.id) + 1);
        a.reorder(R, e.id, e.type === "group" ? { at: "in", parent: e.id } : n ? { at: "in", parent: n, index: D } : { at: "root", index: D });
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
            title: f(p ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-label": f(p ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-expanded": p,
            onClick: ($) => {
              $.stopPropagation(), v();
            },
            children: go(p ? "ph-caret-down" : "ph-caret-right")
          }
        ) : /* @__PURE__ */ l.jsx("span", { className: "layer-caret", "aria-hidden": "true" }),
        /* @__PURE__ */ l.jsx(TE, { layer: e, offset: o, source: s.thumbnails ?? null }),
        /* @__PURE__ */ l.jsx(ae, { style: { flex: 1, minWidth: 0 }, children: c ? /* @__PURE__ */ l.jsx(RE, { layer: e, finish: ($) => {
          u(), $ !== null && $ !== (e.name ?? "") && a.rename(e.id, $);
        } }) : /* @__PURE__ */ l.jsx(
          X,
          {
            component: "span",
            className: "name",
            size: "sm",
            truncate: !0,
            title: hi(e) ?? f("layers.renameHint"),
            onDoubleClick: ($) => {
              $.stopPropagation(), k && d();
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
            title: f(e.locked ? "layers.unlock" : "layers.lock"),
            "aria-label": f(e.locked ? "layers.unlock" : "layers.lock"),
            "aria-pressed": !!e.locked,
            onClick: ($) => {
              $.stopPropagation(), a.toggleLocked(e.id);
            },
            children: go(e.locked ? "ph-lock" : "ph-lock-open")
          }
        ) : e.protected ? /* @__PURE__ */ l.jsx(za, { name: "ph-shield-check", label: "layers.protectedMark" }) : e.readOnly ? /* @__PURE__ */ l.jsx(za, { name: "ph-shield", label: "layers.readOnlyMark" }) : e.locked ? /* @__PURE__ */ l.jsx(za, { name: "ph-lock", label: "layers.lockedMark" }) : null }),
        /* @__PURE__ */ l.jsx("span", { className: "layer-slot", children: k ? /* @__PURE__ */ l.jsx(
          yn,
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
            children: go(e.visible === !1 ? "ph-eye-slash" : "ph-eye")
          }
        ) : e.visible === !1 ? /* @__PURE__ */ l.jsx(za, { name: "ph-eye-slash", label: "layers.hiddenMark" }) : null })
      ] })
    }
  );
}
function IE({ snapshot: e, commands: t }) {
  Ae();
  const [n, o] = m.useState(null), [r, s] = m.useState({}), a = e.document ? Re(e.document) : [], i = m.useMemo(() => {
    const p = e.query.trim().toLowerCase(), h = (y) => Vs(y).toLowerCase().includes(p) || y.type === "group" && (y.children ?? []).some(h), v = (y, w) => {
      const x = y.transform;
      return w && !x.rotation && !x.flipHorizontal && !x.flipVertical ? { x: w.x + x.x, y: w.y + x.y } : null;
    }, g = (y, w, x, C) => [...y].reverse().filter((j) => !p || h(j)).map((j) => ({
      value: j.id,
      label: Vs(j),
      layer: j,
      parent: w,
      guarded: x,
      offset: C,
      ...j.type === "group" ? { children: g(j.children ?? [], j.id, x || !Ds(j), v(j, C)) } : {}
    }));
    return g(e.document ? Re(e.document) : [], null, !1, { x: 0, y: 0 });
  }, [e.document, e.query]), c = m.useMemo(() => {
    const p = /* @__PURE__ */ new Map(), h = (v) => {
      for (const g of v)
        p.set(g.value, g), g.children && h(g.children);
    };
    return h(i), p;
  }, [i]), d = m.useMemo(() => Object.fromEntries([...c.keys()].map((p) => [p, r[p] ?? !0])), [c, r]), u = Dg({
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
    Sl,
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
        const v = c.get(h.dataset.value ?? "");
        if (v && (p.key === "F2" && (p.preventDefault(), p.stopPropagation(), !v.guarded && Ds(v.layer) && (t.renameStarts?.(v.value), o(v.value))), (p.key === "Enter" || p.key === " ") && (p.preventDefault(), p.stopPropagation(), t.select(v.value, p.shiftKey || p.ctrlKey || p.metaKey)), p.key === "F10" && p.shiftKey)) {
          p.preventDefault(), p.stopPropagation(), e.selectedIds.includes(v.value) || t.select(v.value, !1);
          const g = (h.classList.contains("layer") ? h : h.querySelector(".layer")).getBoundingClientRect();
          t.contextMenu?.(v.value, g.left + 24, g.top + 24);
        }
      },
      renderNode: ({ node: p, level: h, elementProps: v, expanded: g, hasChildren: y }) => {
        const { layer: w, parent: x, guarded: C, offset: j } = p;
        return /* @__PURE__ */ l.jsx(
          ME,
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
            startRename: () => {
              t.renameStarts?.(w.id), o(w.id);
            },
            finishRename: () => o(null),
            expanded: g,
            hasChildren: y,
            toggleExpanded: () => u.toggleExpanded(w.id)
          }
        );
      }
    }
  ) : /* @__PURE__ */ l.jsx(ae, { component: "ul", id: "layers", role: "tree", "aria-label": f("layers.tab"), m: 0, p: 0, style: { listStyle: "none" }, children: /* @__PURE__ */ l.jsx(ae, { component: "li", className: `layers-empty${a.length ? " compact" : ""}`, p: "md", children: /* @__PURE__ */ l.jsxs(pe, { gap: "xs", align: "center", children: [
    /* @__PURE__ */ l.jsx(ae, { children: go(a.length ? "ph-magnifying-glass" : "ph-stack-simple") }),
    /* @__PURE__ */ l.jsx(X, { fw: 600, children: f(a.length ? "layers.noMatching" : "layers.none") }),
    /* @__PURE__ */ l.jsx(X, { size: "sm", c: "dimmed", children: f(a.length ? "layers.trySearch" : "layers.emptyHint") })
  ] }) }) });
}
function AE({ snapshot: e }) {
  Ae();
  const t = [...e.history?.entries ?? []].reverse(), n = e.history?.position ?? 0, o = t.find((i) => i.position === n), r = wo(), s = m.useMemo(() => kv(r), [r]), a = new Map(e.document ? De(Re(e.document)).map(({ layer: i }) => [i.id, Vs(i).slice(0, 100)]) : []);
  return /* @__PURE__ */ l.jsxs(ae, { component: "ol", id: "history", m: 0, children: [
    t.length === 0 ? /* @__PURE__ */ l.jsx(ae, { component: "li", className: "history-empty", children: /* @__PURE__ */ l.jsx(X, { size: "sm", c: "dimmed", children: f("history.empty") }) }) : null,
    t.map((i) => {
      const c = i.position > n, d = i === o, u = i.recordedAt ? new Date(i.recordedAt) : null, p = jv({ kind: i.kind, operation: i.operation?.op }), h = i.outcome, v = [.../* @__PURE__ */ new Set([...h?.created ?? [], ...h?.changed ?? [], ...h?.removed ?? []])], g = v.length === 1 ? a.get(v[0]) : null, y = g ? `${p} · ${g}` : p, w = i.actor.detail === "reference UI" ? null : i.actor.detail, x = [Sv(i.actor.kind), w].filter(Boolean).join(" · ");
      return /* @__PURE__ */ l.jsxs(
        ae,
        {
          component: "li",
          "aria-current": d ? "step" : void 0,
          className: `history-entry${c ? " undone" : ""}${d ? " current" : ""}`,
          children: [
            /* @__PURE__ */ l.jsx("span", { className: "history-position", children: i.position }),
            /* @__PURE__ */ l.jsxs("span", { className: "history-text", children: [
              /* @__PURE__ */ l.jsx(X, { component: "span", className: "history-kind", size: "sm", truncate: !0, title: y, children: p }),
              g && /* @__PURE__ */ l.jsx(X, { component: "span", size: "xs", truncate: !0, title: g, children: g }),
              /* @__PURE__ */ l.jsxs(X, { component: "span", className: "history-actor", size: "xs", truncate: !0, title: x, children: [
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
function LE({ snapshot: e, commands: t }) {
  Ae();
  const [n, o] = m.useState(e.dock ?? "properties");
  m.useEffect(() => {
    e.dock && o(e.dock);
  }, [e.dock]);
  const r = e.document ? De(Re(e.document)) : [], s = r.filter((d) => e.selectedIds.includes(d.layer.id)), a = s.length > 0 && s.every((d) => {
    if (!Ds(d.layer)) return !1;
    let u = d.parent;
    for (; u; ) {
      const p = r.find((h) => h.layer.id === u);
      if (!p || !Ds(p.layer)) return !1;
      u = p.parent;
    }
    return !0;
  }), i = a && s.length > 1, c = (d) => {
    (d === "properties" || d === "layers" || d === "history" || d === "activity") && (o(d), t.showDock(d));
  };
  return /* @__PURE__ */ l.jsxs(
    gt,
    {
      value: n,
      onChange: c,
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "structure-tabs",
      classNames: { root: "structure-tabs-root", list: "structure-tab-list", tab: "structure-tab", panel: "structure-tab-panel" },
      children: [
        /* @__PURE__ */ l.jsxs(gt.List, { "aria-label": f("structure.tabsLabel"), children: [
          /* @__PURE__ */ l.jsx(gt.Tab, { id: "properties-tab", value: "properties", children: f("properties.tab") }),
          /* @__PURE__ */ l.jsx(gt.Tab, { id: "layers-tab", value: "layers", children: f("layers.tab") }),
          /* @__PURE__ */ l.jsx(gt.Tab, { id: "history-tab", value: "history", children: f("history.tab") }),
          /* @__PURE__ */ l.jsx(gt.Tab, { id: "activity-tab", value: "activity", "aria-controls": "activity-view", children: f("activity.tab") })
        ] }),
        /* @__PURE__ */ l.jsx(gt.Panel, { value: "properties", id: "properties-panel", className: "dock-view", children: /* @__PURE__ */ l.jsx("div", { id: "advanced-inspector" }) }),
        /* @__PURE__ */ l.jsx(gt.Panel, { value: "layers", id: "layers-view", className: "dock-view", children: /* @__PURE__ */ l.jsxs(pe, { className: "layers-content", gap: "xs", children: [
          /* @__PURE__ */ l.jsx(
            Qe,
            {
              id: "layer-search",
              value: e.query,
              disabled: up(e.document),
              placeholder: f(up(e.document) ? "layers.noSearch" : "layers.searchPlaceholder"),
              "aria-label": f("layers.searchPlaceholder"),
              onChange: (d) => t.setQuery(d.currentTarget.value)
            }
          ),
          /* @__PURE__ */ l.jsx(IE, { snapshot: e, commands: t }),
          /* @__PURE__ */ l.jsxs(je, { className: "structure-actions", gap: "xs", wrap: "nowrap", hidden: !a, children: [
            /* @__PURE__ */ l.jsx(
              re,
              {
                id: "group-layers",
                variant: "default",
                size: "xs",
                hidden: !i,
                disabled: !i,
                leftSection: go("ph-stack"),
                onClick: t.groupSelection,
                children: f("layers.groupButton")
              }
            ),
            /* @__PURE__ */ l.jsx(
              re,
              {
                id: "delete-layer",
                variant: "subtle",
                color: "red",
                size: "xs",
                hidden: !a,
                disabled: !a,
                leftSection: go("ph-trash"),
                onClick: t.deleteSelection,
                children: f("layers.deleteButton")
              }
            )
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(gt.Panel, { value: "history", id: "history-view", className: "dock-view", children: /* @__PURE__ */ l.jsx(AE, { snapshot: e }) }),
        /* @__PURE__ */ l.jsx(gt.Panel, { value: "activity", id: "activity-view", "aria-labelledby": "activity-tab", className: "dock-view", children: n === "activity" && /* @__PURE__ */ l.jsx(Cv, { scope: "project" }) })
      ]
    }
  );
}
function up(e) {
  return !e || Re(e).length === 0;
}
function $E(e, t, n) {
  let o = (a) => {
  };
  function r() {
    const [a, i] = m.useState(t);
    return m.useEffect(() => (o = (c) => i({ ...c }), () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ l.jsx(LE, { snapshot: a, commands: n });
  }
  const s = Ue("structure", e, /* @__PURE__ */ l.jsx(r, {}));
  return { setSnapshot: (a) => o(a), destroy: s };
}
function Ev(e) {
  return typeof e != "string" || !/^#[\da-f]{6}([\da-f]{2})?$/i.test(e) ? null : e.toLowerCase().replace(/^(#[\da-f]{6})ff$/, "$1");
}
function DE(e) {
  const t = /* @__PURE__ */ new Set(), n = (r) => {
    const s = Ev(r);
    s && t.add(s);
  }, o = (r) => {
    if (typeof r == "string" && n(r), r && typeof r == "object" && "stops" in r && Array.isArray(r.stops))
      for (const s of r.stops) n(s?.color);
  };
  o(e.canvas.background);
  for (const { layer: r } of De(Re(e))) {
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
function OE(e, t) {
  const n = Ev(t);
  return n ? [n, ...e.filter((o) => o !== n)].slice(0, 8) : e;
}
let Bc = [], Pi = null, Nv = null;
function Pv(e) {
  Pi !== e && (Pi = e, Nv = null);
}
function zE({ choose: e }) {
  const t = Nv ??= Pi ? DE(Pi) : [];
  return /* @__PURE__ */ l.jsx(In.Autosize, { mah: 144, children: [["recent", Bc], ["document", t]].map(([n, o]) => o.length > 0 && /* @__PURE__ */ l.jsxs(pe, { gap: 4, mb: 4, "data-swatches": n, children: [
    /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: f(n === "recent" ? "paint.recent" : "paint.document") }),
    /* @__PURE__ */ l.jsx(je, { gap: 4, role: "group", "aria-label": f(n === "recent" ? "paint.recent" : "paint.document"), children: o.map((r) => /* @__PURE__ */ l.jsx(
      lr,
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
const fp = /^#[\da-f]{6}(?:[\da-f]{2})?$/i;
function pp(e) {
  return typeof e == "string" ? e : JSON.stringify(e, null, 2);
}
function Ti(e) {
  return Array.isArray(e) ? `[${e.map(Ti).join(",")}]` : e && typeof e == "object" ? `{${Object.keys(e).sort().map(
    (t) => `${JSON.stringify(t)}:${Ti(e[t])}`
  ).join(",")}}` : JSON.stringify(e);
}
function hp(e, t) {
  if (typeof e == "string" && typeof t == "string") {
    const n = (o) => {
      const r = /^#([\da-f]{6})([\da-f]{2})?$/i.exec(o);
      return r ? `${r[1].toLowerCase()}${(r[2] ?? "ff").toLowerCase()}` : o;
    };
    return n(e) === n(t);
  }
  return Ti(e) === Ti(t);
}
function Tv({ id: e, label: t, value: n, className: o, compact: r = !1, disabled: s = !1, onCommit: a, badText: i, onBadText: c, clear: d }) {
  Ae();
  const u = typeof n == "string" ? n : "#000000", [p, h] = m.useState(typeof n == "string" || i !== void 0 ? "solid" : "json"), [v, g] = m.useState(i ?? u), [y, w] = m.useState(pp(n)), [x, C] = m.useState(i !== void 0), [j, k] = m.useState(""), [N, L] = m.useState(!1), [O, T] = m.useState(!1), $ = m.useRef(n);
  m.useEffect(() => {
    c?.(p === "solid" && !fp.test(v.trim()) ? v : void 0);
  }, [p, v]);
  function R(D) {
    let V = D.trim();
    if (!fp.test(V)) {
      C(!0);
      return;
    }
    C(!1), typeof $.current == "string" && /^#[\da-f]{6}$/i.test($.current) && /^#([\da-f]{6})ff$/i.test(V) && (V = V.slice(0, 7)), k(""), !hp($.current, V) && (Bc = OE(Bc, V), $.current = V, a(V));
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
    C(!1), !hp($.current, V) && ($.current = V, a(V));
  }
  const z = /* @__PURE__ */ l.jsxs(pe, { gap: "xs", className: "paint-input", "data-paint-editor": e, "data-unapplied-paint": x || void 0, children: [
    /* @__PURE__ */ l.jsx(
      Co,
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
    p === "solid" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsxs(je, { align: "end", wrap: "nowrap", gap: "xs", children: [
        /* @__PURE__ */ l.jsx(
          ca,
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
            rightSection: /* @__PURE__ */ l.jsx(
              yn,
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
      O && !s && /* @__PURE__ */ l.jsx(zE, { choose: (D) => {
        g(D), R(D), T(!1);
      } })
    ] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsx(
        Yo,
        {
          id: `${e}-json`,
          classNames: { input: o ? `${o} paint-json` : "paint-json" },
          label: t,
          value: y,
          onChange: (D) => {
            w(D.currentTarget.value), C(D.currentTarget.value !== pp($.current));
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
        /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: f("paint.jsonHint") }),
        /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx(re, { id: `${e}-apply-json`, type: "button", size: "xs", variant: "light", disabled: s, onClick: B, children: f("paint.applyJson") }),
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
    qt,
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
        /* @__PURE__ */ l.jsx(qt.Target, { children: /* @__PURE__ */ l.jsx(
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
            "data-unapplied-paint": x || void 0,
            onClick: () => L((D) => !D),
            children: /* @__PURE__ */ l.jsx("span", { className: "paint-swatch", "aria-hidden": "true", style: _ })
          }
        ) }),
        /* @__PURE__ */ l.jsx(qt.Dropdown, { className: "paint-popover", "data-paint-popover": e, children: z })
      ]
    }
  );
}
let FE = 0;
function Rv(e, t) {
  return Ue(`paint-${++FE}`, e, /* @__PURE__ */ l.jsx(Tv, { ...t }));
}
let Mv = 0;
function Cl(e) {
  return JSON.stringify([e.project, e.document, e.layer]);
}
function Iv(e) {
  const t = e.runs.every(Hc) && e.runs.map((n) => n.text).join("") === e.text;
  return { capture: structuredClone(e), rows: e.runs.map((n) => ({ key: ++Mv, raw: structuredClone(n), legacy: !t || !Hc(n) })), error: "", pending: !1 };
}
function Vc(e = "") {
  return { key: ++Mv, raw: { text: e } };
}
function oi(e) {
  return !e.legacy && !!e.raw && typeof e.raw == "object" && !Array.isArray(e.raw) && typeof e.raw.text == "string";
}
function Hc(e) {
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
  return !(n != null && !_E(n));
}
function _E(e) {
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
function BE(e, t, n) {
  const o = structuredClone(e);
  return n === void 0 ? delete o[t] : o[t] = structuredClone(n), o;
}
function kr(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function cc(e, t) {
  return Object.fromEntries(Object.entries(structuredClone(e)).filter(([n]) => !t.includes(n)));
}
function mp(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  for (const o of e) {
    if (!kr(o) || typeof o.offset != "number" || !Number.isFinite(o.offset)) continue;
    const r = o.offset;
    t.has(r) && n.add(r), t.set(r, o);
  }
  for (const o of n) t.delete(o);
  return t;
}
function VE(e, t) {
  if (!kr(e) || !kr(t) || e.kind !== t.kind || !["linear", "radial"].includes(String(t.kind))) return structuredClone(t);
  const n = t.kind === "radial", o = {
    ...cc(e, n ? ["kind", "center", "radius", "stops"] : ["kind", "angle", "stops"]),
    ...structuredClone(t)
  };
  if (Array.isArray(e.stops) && Array.isArray(t.stops)) {
    const r = mp(e.stops), s = mp(t.stops);
    o.stops = t.stops.map((a) => {
      if (!kr(a) || typeof a.offset != "number" || !s.has(a.offset)) return structuredClone(a);
      const i = r.get(a.offset);
      return { ...i ? cc(i, ["offset", "color", "alpha"]) : {}, ...structuredClone(a) };
    });
  }
  if (n && kr(e.center)) {
    const r = cc(e.center, ["x", "y"]);
    kr(t.center) ? o.center = { ...r, ...structuredClone(t.center) } : !Object.hasOwn(t, "center") && Object.keys(r).length && (o.center = { ...r, x: 0.5, y: 0.5 });
  }
  return o;
}
function Uc(e) {
  return JSON.stringify(e.rows.map((t) => t.raw)) !== JSON.stringify(e.capture.runs);
}
function HE(e) {
  if (!Uc(e)) return null;
  const t = e.rows.map((o) => structuredClone(o.raw)), n = { op: "update", id: e.capture.layer, runs: t };
  if (t.length && e.rows.every(oi) && t.every(Hc)) {
    const o = t.map((r) => r.text).join("");
    o !== e.capture.text && Object.assign(n, { text: o });
  }
  return n;
}
function UE(e) {
  Ae();
  const [, t] = m.useState(0), n = m.useRef(null), o = Cl(e.capture), r = e.drafts.get(o), s = e.disabled || !!r?.pending || !!r?.reconcile, a = () => t((g) => g + 1), i = (g) => requestAnimationFrame(() => {
    (n.current ?? [...document.querySelectorAll("[data-runs-editor]")].find((w) => w.dataset.runsIdentity === o))?.querySelector(g)?.focus();
  }), c = (g) => {
    e.drafts.set(o, g), a();
  }, d = () => {
    c(Iv(e.capture)), i("#runs-add");
  }, u = (g, y, w) => {
    if (!r || s) return;
    const x = r.rows[g];
    oi(x) && (x.raw = BE(x.raw, y, w), r.error = "", c(r));
  };
  async function p() {
    if (!r || s || !Uc(r)) return;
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
  function v(g, y, w, x, C) {
    const j = g[w], k = j != null, N = `run-${r.rows[y].key}-${w}`, L = `${f("runs.row", { number: y + 1 })}: ${f(x)}`;
    return /* @__PURE__ */ l.jsxs(pe, { gap: 4, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ l.jsx(
        Rr,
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
      w === "fontFamily" ? /* @__PURE__ */ l.jsx(gC, { host: e.fonts, label: L, value: String(k ? j : C), disabled: s || !k, onCommit: (O) => u(y, w, O) }) : w === "fontStyle" ? /* @__PURE__ */ l.jsx(
        Rr,
        {
          id: N,
          "aria-label": L,
          size: "xs",
          value: String(k ? j : C),
          disabled: s || !k,
          data: [{ value: "normal", label: f("runs.normal") }, { value: "italic", label: f("runs.italic") }],
          onChange: (O) => u(y, w, O)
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
            u(y, w, T === "" ? "" : Number(T));
          }
        }
      )
    ] }, w);
  }
  return /* @__PURE__ */ l.jsx("div", { ref: n, className: "runs-editor", "data-runs-editor": !0, "data-runs-identity": o, onKeyDown: (g) => g.stopPropagation(), children: /* @__PURE__ */ l.jsxs(pe, { gap: "xs", children: [
    /* @__PURE__ */ l.jsx(X, { fw: 600, children: f("runs.title") }),
    /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: f("runs.help") }),
    r ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      r.capture.version !== e.capture.version && /* @__PURE__ */ l.jsx(X, { size: "xs", c: "orange", role: "status", children: f("runs.conflict") }),
      /* @__PURE__ */ l.jsx(vt, { "aria-label": f("runs.title"), style: { tableLayout: "fixed", width: "100%" }, children: /* @__PURE__ */ l.jsx(vt.Tbody, { children: r.rows.map((g, y) => /* @__PURE__ */ l.jsx(vt.Tr, { "data-run-row": g.key, children: /* @__PURE__ */ l.jsx(vt.Td, { style: { padding: "8px 0" }, children: /* @__PURE__ */ l.jsxs(pe, { gap: "xs", children: [
        /* @__PURE__ */ l.jsxs(je, { justify: "space-between", gap: 4, children: [
          /* @__PURE__ */ l.jsx(X, { size: "sm", fw: 600, children: f("runs.row", { number: y + 1 }) }),
          /* @__PURE__ */ l.jsxs(je, { gap: 4, wrap: "wrap", children: [
            [[-1, "runs.up"], [1, "runs.down"]].map(([w, x]) => /* @__PURE__ */ l.jsx(
              re,
              {
                size: "compact-xs",
                variant: "subtle",
                "aria-label": `${f(x)}: ${y + 1}`,
                "data-run-move": w,
                disabled: s || y + w < 0 || y + w >= r.rows.length,
                onClick: () => {
                  [r.rows[y], r.rows[y + w]] = [r.rows[y + w], r.rows[y]], c(r), i(`[data-run-row="${g.key}"] textarea`);
                },
                children: f(x)
              },
              w
            )),
            /* @__PURE__ */ l.jsx(
              re,
              {
                size: "compact-xs",
                variant: "subtle",
                color: "red",
                "aria-label": `${f("runs.delete")}: ${y + 1}`,
                "data-run-delete": !0,
                disabled: s,
                onClick: () => {
                  r.rows.splice(y, 1), c(r), i(r.rows.length ? `[data-run-row="${r.rows[Math.min(y, r.rows.length - 1)].key}"] textarea` : "#runs-add");
                },
                children: f("runs.delete")
              }
            )
          ] })
        ] }),
        oi(g) ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(
            Yo,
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
          /* @__PURE__ */ l.jsxs(Hn, { cols: 2, spacing: "xs", children: [
            v(g.raw, y, "fontFamily", "editor.fontFamily", e.layer.fontFamily),
            v(g.raw, y, "fontSize", "properties.fontSize", e.layer.fontSize),
            v(g.raw, y, "fontWeight", "properties.weight", e.layer.fontWeight ?? 400),
            v(g.raw, y, "fontStyle", "properties.style", e.layer.fontStyle ?? "normal"),
            v(g.raw, y, "letterSpacing", "properties.letterSpacing", e.layer.letterSpacing ?? 0)
          ] }),
          /* @__PURE__ */ l.jsx(
            Rr,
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
          Object.hasOwn(g.raw, "color") && g.raw.color !== null && /* @__PURE__ */ l.jsx(
            Tv,
            {
              id: `run-${g.key}-paint`,
              label: `${f("properties.colour")}: ${y + 1}`,
              value: g.raw.color,
              disabled: s,
              onCommit: (w) => u(y, "color", VE(r.rows[y].raw.color, w))
            },
            `${g.key}-${typeof g.raw.color}`
          )
        ] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(X, { size: "xs", c: "orange", children: f("runs.unsupported") }),
          /* @__PURE__ */ l.jsx(Yo, { "aria-label": `${f("runs.raw")}: ${y + 1}`, value: JSON.stringify(g.raw, null, 2), readOnly: !0, autosize: !0, maxRows: 6 })
        ] })
      ] }) }) }, g.key)) }) }),
      /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
        /* @__PURE__ */ l.jsx(re, { id: "runs-add", size: "xs", variant: "light", disabled: s, onClick: () => {
          const g = Vc(r.rows.length === 0 && r.capture.runs.length === 0 ? r.capture.text : "");
          r.rows.push(g), c(r), i(`[data-run-row="${g.key}"] textarea`);
        }, children: f("runs.add") }),
        /* @__PURE__ */ l.jsx(re, { id: "runs-clear", size: "xs", variant: "light", disabled: s || !r.rows.length, onClick: () => {
          r.rows = [], c(r), i("#runs-add");
        }, children: f("runs.clear") }),
        r.rows.some((g) => !oi(g)) && /* @__PURE__ */ l.jsx(re, { id: "runs-replace", size: "xs", variant: "light", disabled: s, onClick: () => {
          const g = Vc(r.capture.text);
          r.rows = [g], c(r), i(`[data-run-row="${g.key}"] textarea`);
        }, children: f("runs.replace") })
      ] }),
      r.error && /* @__PURE__ */ l.jsx(X, { id: "runs-error", role: "alert", tabIndex: -1, size: "xs", c: "red", children: r.error }),
      (r.error || r.capture.version !== e.capture.version) && /* @__PURE__ */ l.jsx(re, { id: "runs-reload", size: "xs", variant: "light", disabled: r.pending, onClick: () => {
        h();
      }, children: f("runs.reload") }),
      /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
        /* @__PURE__ */ l.jsx(re, { id: "runs-apply", size: "xs", disabled: s || !Uc(r), loading: r.pending, onClick: () => {
          p();
        }, children: f("runs.apply") }),
        /* @__PURE__ */ l.jsx(re, { id: "runs-cancel", size: "xs", variant: "default", disabled: r.pending, onClick: () => {
          e.drafts.delete(o), a(), i("#runs-edit");
        }, children: f("runs.cancel") })
      ] })
    ] }) : /* @__PURE__ */ l.jsx(re, { id: "runs-edit", size: "xs", variant: "light", disabled: e.disabled, onClick: d, children: f("runs.edit") })
  ] }) });
}
let qE = 0;
function WE(e, t) {
  return Ue(`text-runs-${++qE}`, e, /* @__PURE__ */ l.jsx(UE, { ...t }));
}
function KE({ assets: e, value: t, disabled: n = !1, onChange: o, onUpload: r }) {
  Ae();
  const [s, a] = m.useState(null), [i, c] = m.useState(t);
  m.useEffect(() => c(t), [t]);
  const d = e.filter((p) => p.mediaType.startsWith("image/")), u = [
    { value: "", label: f("canvas.backgroundImageNone") },
    ...d.map((p) => ({
      value: p.id,
      label: `${p.path.split("/").at(-1) ?? p.path} (${p.mediaType})`
    }))
  ];
  return /* @__PURE__ */ l.jsxs(pe, { gap: "xs", className: "canvas-image-input", children: [
    /* @__PURE__ */ l.jsx(
      So,
      {
        id: "canvas-background-image",
        label: f("canvas.backgroundImage"),
        value: i?.asset ?? "",
        data: u,
        disabled: n,
        onChange: (p) => {
          const h = p.currentTarget.value, v = h ? { asset: h, fit: i?.fit ?? "fill" } : null;
          c(v), o(v);
        }
      }
    ),
    /* @__PURE__ */ l.jsx(
      So,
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
    /* @__PURE__ */ l.jsxs(je, { align: "end", gap: "xs", children: [
      /* @__PURE__ */ l.jsx(
        cl,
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
          children: f("canvas.removeBackgroundImage")
        }
      ) : null
    ] })
  ] });
}
let GE = 0;
function YE(e, t) {
  return Ue(
    `canvas-image-${++GE}`,
    e,
    /* @__PURE__ */ l.jsx(KE, { ...t })
  );
}
const XE = [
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
function JE({ value: e, disabled: t, onChange: n }) {
  return Ae(), /* @__PURE__ */ l.jsx(
    ko.Group,
    {
      id: "canvas-anchor-group",
      name: "canvas-anchor",
      value: e,
      onChange: (o) => n(o),
      children: /* @__PURE__ */ l.jsx(Hn, { cols: 3, className: "canvas-size-anchor-grid", children: XE.map((o) => /* @__PURE__ */ l.jsx(
        ko,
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
function ZE(e, t, n, o) {
  let r = (i, c) => {
  };
  function s() {
    const [i, c] = m.useState(t), [d, u] = m.useState(n);
    return m.useEffect(() => (r = (p, h) => {
      c(p), u(h);
    }, () => {
      r = () => {
      };
    }), []), /* @__PURE__ */ l.jsx(JE, { value: i, disabled: d, onChange: o });
  }
  const a = Ue("canvas-anchor-picker", e, /* @__PURE__ */ l.jsx(s, {}));
  return { setState: (i, c) => r(i, c), destroy: a };
}
function QE(e, t, n, o) {
  const r = o.altKey ? 0.1 : o.shiftKey ? 10 : 1, s = e + Math.trunc(t / 3) * (n.step ?? 1) * r;
  return Math.max(n.min ?? -1 / 0, Math.min(n.max ?? 1 / 0, Number(s.toFixed(6))));
}
function e1(e, t, n, o, r) {
  const s = n.value, a = n.valueAsNumber;
  if (!Number.isFinite(a) || n.disabled || e.button !== 0 || !e.isPrimary) return () => {
  };
  e.preventDefault();
  const i = new AbortController(), c = { signal: i.signal }, d = (h) => {
    i.signal.aborted || (i.abort(), delete t.dataset.scrubbing, t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), !h || !n.isConnected || n.disabled || n.valueAsNumber === a ? n.value = s : r(n.value));
  }, u = () => d(!1), p = (h) => {
    if (h.pointerId !== e.pointerId) return;
    const v = h.clientX - e.clientX;
    n.value = Math.abs(v) < 3 ? s : String(QE(a, v, o, h));
  };
  return t.dataset.scrubbing = "", t.setPointerCapture(e.pointerId), t.addEventListener("pointermove", p, c), t.addEventListener("pointerup", (h) => {
    h.pointerId === e.pointerId && (p(h), d(!0));
  }, c), t.addEventListener("lostpointercapture", u, c), t.addEventListener("pointercancel", u, c), window.addEventListener("blur", u, c), window.addEventListener("keydown", (h) => {
    h.key === "Escape" && (h.preventDefault(), h.stopImmediatePropagation(), u());
  }, { ...c, capture: !0 }), u;
}
const Mr = (e) => typeof e == "function" ? e() : e;
function t1(e) {
  Ae();
  const t = Mr(e.label), n = e.title === void 0 ? void 0 : Mr(e.title), o = m.useRef(e.value), r = m.useRef(null), s = m.useRef(null);
  m.useEffect(() => () => s.current?.(), []);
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
      Yo,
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
      title: f("properties.scrub"),
      onPointerDown: (c) => {
        !r.current || !e.scrub || (s.current?.(), s.current = e1(c.nativeEvent, c.currentTarget, r.current, e.scrub, a));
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
function n1(e) {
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
  return e.tooltip ? /* @__PURE__ */ l.jsx(cr, { label: t, openDelay: 350, position: "bottom", withArrow: !0, children: o }) : o;
}
let fu = 0;
function o1(e) {
  Ae();
  const [t, n] = m.useState(e.checked);
  return m.useEffect(() => {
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
  return Ue(`inspector-checkbox-${++fu}`, e, /* @__PURE__ */ l.jsx(o1, { ...t }));
}
function Tt(e, t) {
  return Ue(`inspector-field-${++fu}`, e, /* @__PURE__ */ l.jsx(t1, { ...t }));
}
function ct(e, t) {
  return Ue(`inspector-button-${++fu}`, e, /* @__PURE__ */ l.jsx(n1, { ...t }));
}
const gp = {
  brightness: "brightness(1.45)",
  contrast: "contrast(2)",
  saturation: "saturate(0.1)",
  blur: "blur(2px)",
  dropShadow: "drop-shadow(3px 4px 2px #172033aa)",
  hueRotate: "hue-rotate(135deg)",
  invert: "invert(1)",
  grain: "none"
};
function vp({ blend: e = "normal", effect: t }) {
  return /* @__PURE__ */ l.jsxs("div", { "aria-hidden": "true", style: {
    width: "100%",
    height: 38,
    position: "relative",
    isolation: "isolate",
    borderRadius: 4,
    background: "linear-gradient(115deg,#273760 0%,#488bc5 52%,#c9e6d7 100%)",
    filter: t && t !== "dropShadow" ? gp[t] : void 0
  }, children: [
    /* @__PURE__ */ l.jsx("div", { style: {
      position: "absolute",
      inset: "10% 18%",
      borderRadius: "100% 20% 85% 20%",
      background: "linear-gradient(135deg,#ffd25c,#dc3952)",
      mixBlendMode: e,
      filter: t === "dropShadow" ? gp.dropShadow : void 0
    } }),
    t === "grain" && /* @__PURE__ */ l.jsx("div", { style: {
      position: "absolute",
      inset: 0,
      background: "radial-gradient(#fff9 15%, transparent 36%) 0 0/3px 3px, radial-gradient(#0008 12%, transparent 35%) 0 0/5px 5px"
    } })
  ] });
}
function r1(e) {
  Ae();
  const [t, n] = m.useState(!1), o = f(e.kind === "blend" ? "blend.preview" : "effects.preview");
  return /* @__PURE__ */ l.jsxs(
    qt,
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
        /* @__PURE__ */ l.jsx(qt.Target, { children: /* @__PURE__ */ l.jsx(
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
        /* @__PURE__ */ l.jsx(qt.Dropdown, { "aria-label": o, children: /* @__PURE__ */ l.jsxs(In.Autosize, { mah: "min(25rem, 65dvh)", children: [
          e.kind === "effects" && /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", mb: "xs", children: f("effects.sampleHint") }),
          /* @__PURE__ */ l.jsx(Hn, { cols: 3, spacing: 4, children: (e.kind === "blend" ? ih : Ms).map((r) => {
            const s = e.kind === "blend" ? f(`blend.${r}`) : f(`effects.${r}`);
            return /* @__PURE__ */ l.jsx(
              Qt,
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
                  e.kind === "blend" ? /* @__PURE__ */ l.jsx(vp, { blend: r }) : /* @__PURE__ */ l.jsx(vp, { effect: r }),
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
let s1 = 0;
function Av(e, t) {
  const n = document.createElement("div");
  return e.append(n), Ue(`appearance-${++s1}`, n, /* @__PURE__ */ l.jsx(r1, { ...t }));
}
function a1({ state: e, onClose: t }) {
  Ae(), m.useEffect(() => {
    e.open && document.querySelector("#context-menu button[role=menuitem]:not(:disabled)")?.focus();
  }, [e.open, e.items]);
  const n = m.useRef(null);
  return m.useLayoutEffect(() => {
    const o = n.current;
    o && (o.style.top = `${Math.max(8, Math.min(e.y, window.innerHeight - o.offsetHeight - 8))}px`, o.style.left = `${Math.max(8, Math.min(e.x, window.innerWidth - o.offsetWidth - 8))}px`);
  }, [e]), /* @__PURE__ */ l.jsx(
    Qt,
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
      children: /* @__PURE__ */ l.jsx(pe, { gap: 4, children: e.items.map((o, r) => o.kind === "separator" ? /* @__PURE__ */ l.jsx(ll, { role: "separator" }, `separator-${r}`) : /* @__PURE__ */ l.jsx(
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
          children: f(o.key)
        },
        `${o.key}-${r}`
      )) })
    }
  );
}
function i1(e) {
  const t = { open: !1, items: [], x: 8, y: 8 };
  let n = t, o = (a) => {
  };
  function r() {
    const [a, i] = m.useState(t);
    return m.useEffect(() => (o = (c) => {
      n = c, i(c);
    }, () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ l.jsx(a1, { state: a, onClose: () => o({ ...n, open: !1 }) });
  }
  const s = Ue("context-menu", e, /* @__PURE__ */ l.jsx(r, {}));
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
const lo = 200, Lv = "assemblash-home-v1";
function l1() {
  try {
    const e = JSON.parse(localStorage.getItem(Lv) ?? "null");
    return { sort: e?.sort === "name" ? "name" : "modified", templatesOnly: e?.templatesOnly === !0 };
  } catch {
    return { sort: "modified", templatesOnly: !1 };
  }
}
function pu(e) {
  return JSON.stringify([e.projects, e.unreadable]);
}
class c1 {
  state = {
    visible: !1,
    ...l1(),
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
    const n = t?.projects.some((o) => bc(o) === null);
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
        localStorage.setItem(Lv, JSON.stringify({ sort: n, templatesOnly: o }));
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
      const d = c ? t : await qi(r.trim(), i + 1, {
        sort: s,
        templatesOnly: a,
        signal: o.signal
      });
      if (o.signal.aborted) return;
      const u = pu(d), p = d.projects.length > i;
      if (u === this.key && p === this.state.more && this.state.list?.projects.length === Math.min(i, d.projects.length)) {
        (this.state.loading || this.state.error) && this.update({ loading: !1, error: null });
        return;
      }
      this.key = u;
      const h = d.projects.length > 0 ? d.projects.some((v) => bc(v) === null) : this.state.legacy;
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
        const o = mi(t.source, n.signal).then((r) => {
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
function d1(e) {
  return e ? e.consent === null ? f("home.ask") : e.consent === "off" ? f("home.off") : e.latest ? e.newer ? f("home.newer", { version: e.latest }) : f("home.current") : f("home.unchecked") : f("home.unavailable");
}
function u1({ host: e, first: t }) {
  Ae();
  const { agents: n, update: o, fontCount: r, defaultPack: s } = sx(), a = (i) => i === null ? f("home.unavailable") : ve(i);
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
        /* @__PURE__ */ l.jsx("dd", { id: "home-updates", children: d1(o) })
      ] })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-connect", children: [
      t && /* @__PURE__ */ l.jsx("p", { children: f("home.mcpHelp") }),
      /* @__PURE__ */ l.jsx(re, { id: "home-copy", type: "button", variant: "default", leftSection: nt("copy"), onClick: e.copyConfig, children: f("home.copy") }),
      /* @__PURE__ */ l.jsx(re, { id: "home-connect", type: "button", variant: "subtle", color: "gray", onClick: e.agents, children: f("home.connect") })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-font-actions", children: [
      r === 0 && s && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
        /* @__PURE__ */ l.jsx("p", { children: f("fonts.noneInstalled") }),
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
            children: s.installing ? f("fonts.installingDefault") : f("fonts.installDefaultPack")
          }
        ),
        /* @__PURE__ */ l.jsx("small", { className: s.error ? "home-error" : "", children: s.description })
      ] }),
      /* @__PURE__ */ l.jsx(re, { id: "home-manage-fonts", type: "button", color: "gray", variant: "subtle", onClick: e.fonts, children: f("home.manageFonts") })
    ] })
  ] });
}
function f1({ host: e }) {
  return /* @__PURE__ */ l.jsxs("section", { className: "home-start", "aria-labelledby": "home-start-title", children: [
    /* @__PURE__ */ l.jsx("h2", { id: "home-start-title", children: f("home.quickStart") }),
    /* @__PURE__ */ l.jsx("div", { className: "home-presets", children: CC.map(({ id: t, preset: n, label: o }) => /* @__PURE__ */ l.jsxs(
      Pn,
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
const p1 = m.memo(function({ project: t, host: n, thumbnails: o, date: r, disambiguate: s }) {
  Ae();
  const { id: a, width: i, height: c, layers: d, modifiedMs: u, version: p, documentId: h } = t, v = t.name || a, g = u == null ? null : new Date(u), y = s && v !== a ? `${v} (${a})` : v, w = m.useRef(null), [x, C] = m.useState(!1), [j, k] = m.useState(!1);
  m.useEffect(() => {
    x && k(!0);
  }, [x]);
  const [N, L] = m.useState(!1), O = f("home.actions", { name: y }), T = bc(t);
  m.useLayoutEffect(() => {
    if (w.current && T) return o.watch(w.current, a, T);
  }, [o, T, a, h, p, u, i, c]);
  const $ = () => n.duplicate(a, t.name ?? null), R = () => n.export(a), B = () => n.open(a), z = () => n.remove(a, t.name ?? null), _ = /* @__PURE__ */ l.jsx(
    yn,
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
  return /* @__PURE__ */ l.jsxs(
    "article",
    {
      className: "home-card",
      "data-home-project": a,
      onPointerEnter: (D) => L(D.pointerType === "mouse"),
      onPointerLeave: () => L(!1),
      children: [
        /* @__PURE__ */ l.jsxs(Pn, { type: "button", className: "home-open", title: y, "aria-label": f("home.open", { name: y }), onClick: B, children: [
          /* @__PURE__ */ l.jsxs("span", { className: "home-preview", children: [
            nt("image-square"),
            /* @__PURE__ */ l.jsx("img", { ref: w, alt: "", decoding: "async" })
          ] }),
          /* @__PURE__ */ l.jsxs("span", { className: "home-caption", children: [
            /* @__PURE__ */ l.jsx("strong", { children: y }),
            /* @__PURE__ */ l.jsxs("span", { className: "home-meta", children: [
              i !== void 0 && c !== void 0 && /* @__PURE__ */ l.jsxs("span", { children: [
                ve(i),
                " × ",
                ve(c),
                " px"
              ] }),
              /* @__PURE__ */ l.jsx("span", { children: Ke("projects.layerCount", d) })
            ] }),
            g && Number.isFinite(g.valueOf()) && /* @__PURE__ */ l.jsx("time", { dateTime: g.toISOString(), children: r.format(g) })
          ] })
        ] }),
        N && /* @__PURE__ */ l.jsx("div", { className: "home-quick", children: /* @__PURE__ */ l.jsx(yn.Group, { "aria-label": O, children: [
          ["open", "folder-open", f("projects.openLabel"), B],
          ["duplicate", "copy", f("home.duplicate"), $],
          ["export", "export", f("export.openButton"), R],
          ["delete", "trash", f("common.delete"), z]
        ].map(([D, V, M, E]) => /* @__PURE__ */ l.jsx(
          yn,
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
        t.isTemplate && /* @__PURE__ */ l.jsx(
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
        /* @__PURE__ */ l.jsx("div", { className: "home-actions", children: x ? /* @__PURE__ */ l.jsxs(Dn, { position: "bottom-end", shadow: "md", opened: j, onChange: k, withinPortal: !0, returnFocus: !0, children: [
          /* @__PURE__ */ l.jsx(Dn.Target, { children: _ }),
          /* @__PURE__ */ l.jsxs(Dn.Dropdown, { children: [
            /* @__PURE__ */ l.jsx(Dn.Item, { "data-home-action": "open", leftSection: nt("folder-open"), onClick: B, children: f("projects.openLabel") }),
            /* @__PURE__ */ l.jsx(Dn.Item, { "data-home-action": "duplicate", leftSection: nt("copy"), onClick: $, children: f("home.duplicate") }),
            /* @__PURE__ */ l.jsx(Dn.Item, { "data-home-action": "rename", leftSection: nt("pencil-simple"), onClick: () => n.rename(a, t.name ?? null), children: f("projects.rename") }),
            /* @__PURE__ */ l.jsx(Dn.Item, { "data-home-action": "export", leftSection: nt("export"), onClick: R, children: f("export.openButton") }),
            /* @__PURE__ */ l.jsx(Dn.Divider, {}),
            /* @__PURE__ */ l.jsx(Dn.Item, { "data-home-action": "delete", leftSection: nt("trash"), color: "red", onClick: z, children: f("common.delete") })
          ] })
        ] }) : _ })
      ]
    }
  );
});
function h1({ model: e, host: t, thumbnails: n, root: o }) {
  Ae();
  const r = m.useSyncExternalStore(e.subscribe, e.snapshot), { visible: s, query: a, sort: i, templatesOnly: c, list: d, more: u, loading: p, error: h, legacy: v } = r, g = m.useRef(!0), y = wo(), w = m.useMemo(() => new Intl.DateTimeFormat(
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
  }, [s, e, o, a, i, c]), !s) return null;
  const C = d !== null && !d.projects.length && !d.unreadable.length && !h && !p, j = C && !a.trim() && !c, k = !!a.trim() || c;
  return /* @__PURE__ */ l.jsxs("div", { className: "home-content", "data-first-use": j || void 0, children: [
    /* @__PURE__ */ l.jsxs("header", { className: "home-heading", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx("h1", { children: j ? f("home.welcome") : f("home.title") }),
        j && /* @__PURE__ */ l.jsx("p", { children: f("home.welcomeHelp") })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "home-heading-actions", children: [
        /* @__PURE__ */ l.jsx(NE, {}),
        /* @__PURE__ */ l.jsx(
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
    /* @__PURE__ */ l.jsx(f1, { host: t }),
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
              onChange: (N) => e.setQuery({ query: N.currentTarget.value })
            }
          ),
          !v && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
            /* @__PURE__ */ l.jsx(
              re,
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
              So,
              {
                id: "home-sort",
                "aria-label": f("home.sort"),
                value: i,
                data: [{ value: "modified", label: f("home.modified") }, { value: "name", label: f("home.name") }],
                onChange: (N) => e.setQuery({ sort: N.currentTarget.value === "name" ? "name" : "modified" })
              }
            )
          ] })
        ] }),
        p && /* @__PURE__ */ l.jsx("p", { className: "home-loading", role: "status", children: f("home.loading") }),
        h && /* @__PURE__ */ l.jsxs("div", { role: "alert", className: "home-message home-error", children: [
          /* @__PURE__ */ l.jsx("p", { children: f("home.failed", { reason: h }) }),
          /* @__PURE__ */ l.jsx(re, { type: "button", variant: "default", onClick: () => {
            e.refresh();
          }, children: f("home.retry") })
        ] }),
        C && /* @__PURE__ */ l.jsxs("div", { className: "home-message", children: [
          nt(k ? "magnifying-glass" : "folder-open"),
          /* @__PURE__ */ l.jsx("p", { children: k ? f("home.noResults") : f("home.empty") }),
          k && /* @__PURE__ */ l.jsx(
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
        /* @__PURE__ */ l.jsxs("div", { className: "home-grid", children: [
          d?.unreadable.map(({ id: N, reason: L }) => /* @__PURE__ */ l.jsxs("article", { className: "home-card home-unreadable", "data-home-unreadable": N, "aria-disabled": "true", children: [
            nt("warning-circle"),
            /* @__PURE__ */ l.jsx("strong", { children: N }),
            /* @__PURE__ */ l.jsx("span", { children: f("projects.unreadable") }),
            /* @__PURE__ */ l.jsx("small", { children: L })
          ] }, N)),
          d?.projects.map((N) => /* @__PURE__ */ l.jsx(
            p1,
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
        u && /* @__PURE__ */ l.jsx(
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
      /* @__PURE__ */ l.jsx(u1, { host: t, first: j })
    ] })
  ] });
}
function m1(e) {
  Ue("studio-home", e.root, /* @__PURE__ */ l.jsx(h1, { ...e }));
}
function yp(e, t, n) {
  let o = -1, r = -1;
  for (const s of e) {
    if (s.y >= n) break;
    s.y + s.height <= t || (o < 0 && (o = s.index), r = s.index);
  }
  return o < 0 ? null : { first: o, last: r };
}
function g1(e, t) {
  if (!e.length) return null;
  const n = t.y, o = t.y + t.height, r = yp(e, n, o), s = (p) => {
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
  const i = e.length - 1, c = e.findIndex((p) => p.y >= o), d = r ? { first: Math.max(0, r.first - 1), last: Math.min(i, r.last + 1) } : c < 0 ? { first: i, last: i } : { first: Math.max(0, c - 1), last: c }, u = yp(e, n - t.height, o + t.height) ?? d;
  return {
    visible: a,
    near: d,
    mounted: { first: Math.min(d.first, u.first), last: Math.max(d.last, u.last) }
  };
}
function Dv(e, t, n) {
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
function v1(e) {
  const { view: t, window: n, density: o } = e, r = e.zoom * o, s = t.y + t.height / 2, a = ({ slot: u }) => Math.max(0, u.y - s, s - u.y - u.height), i = (u, p) => p !== null && u.index >= p.first && u.index <= p.last, c = [...e.pages].sort((u, p) => a(u) - a(p) || u.slot.index - p.slot.index), d = [[], [], [], []];
  for (const u of c) {
    const { slot: p, shown: h } = u, v = i(p, n.visible);
    if (!v && !i(p, n.near)) continue;
    const g = Xg(u, r), y = { pageId: u.pageId, scale: g, region: null, idle: !v && !e.moving }, w = h.current && h.scale !== null;
    if (e.moving) {
      h.scale === null && d[v ? 0 : 3].push(y);
      continue;
    }
    if (!v) {
      (!w || h.scale !== g) && d[3].push(y);
      continue;
    }
    if (w || d[0].push(y), e.regions && Jg(g, r)) {
      const x = Dv(u, p, t), C = x && Qg(u, x, r, Math.round(e.margin * o));
      x && C && !h.sharp(C, x) && d[1].push({ pageId: u.pageId, scale: C.scale, region: C, idle: !1 });
    }
    w && h.scale !== g && d[h.scale < g ? 1 : 2].push(y);
  }
  return d.flat();
}
const y1 = 2;
class b1 {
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
      if (t.idle ? this.running.size > 0 || !this.quiet() : this.running.size >= y1) break;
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
const Hs = [500, 1e3, 2e3, 4e3, 8e3], x1 = 100;
class w1 {
  failures = /* @__PURE__ */ new Map();
  /** Records a failed request. Returns the time of the next try, or null for none. */
  failed(t, n, o, r) {
    const s = (this.failures.get(t)?.count ?? 0) + 1;
    this.failures.delete(t), this.failures.set(t, { page: n, count: s, at: o + (Hs[s - 1] ?? 0), final: r });
    for (const a of this.failures.keys()) {
      if (this.failures.size <= x1) break;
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
const j1 = 64 * 1024 * 1024;
class S1 {
  entries = /* @__PURE__ */ new Map();
  pages = /* @__PURE__ */ new Map();
  limit;
  createUrl;
  revokeUrl;
  total = 0;
  names = 0;
  constructor(t = {}) {
    this.limit = t.limit ?? j1, this.createUrl = t.createUrl ?? ((n) => URL.createObjectURL(n)), this.revokeUrl = t.revokeUrl ?? ((n) => URL.revokeObjectURL(n));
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
const k1 = 132, C1 = 96;
function Fa(e, t, n, o) {
  const r = document.createElement("button");
  r.type = "button", r.className = `page-stack-button ${e}`;
  const s = document.createElement("i");
  return s.className = `ph ${t}`, s.setAttribute("aria-hidden", "true"), r.append(s), o && r.append(o), r.addEventListener("click", (a) => {
    a.stopPropagation(), n();
  }), r;
}
function xs(e, t) {
  e.title !== t && (e.title = t, e.setAttribute("aria-label", t));
}
function _a(e, t, n, o, r) {
  e.style.left = `${t}px`, e.style.top = `${n}px`, o !== void 0 && (e.style.width = `${o}px`), r !== void 0 && (e.style.height = `${r}px`);
}
class mn {
  constructor(t, n) {
    this.root = t, this.host = n, this.queue = new b1({
      quiet: () => !n.loading() && this.viewNow?.moving === !1,
      onIdle: () => this.drawState()
    }), this.add = Fa("page-add-below", "ph-plus", () => n.addAt(this.layoutNow?.stack.slots.length ?? 0), " ");
  }
  root;
  host;
  store = new S1();
  queue;
  mounted = /* @__PURE__ */ new Map();
  add;
  layoutNow = null;
  viewNow = null;
  retries = new w1();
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
    xs(this.add, this.host.text("addTitle", 0));
    const r = this.host.text("add", 0);
    this.add.lastChild.textContent !== r && (this.add.lastChild.textContent = r);
    const s = t.stack.slots[t.stack.slots.length - 1], a = Math.max(140, s?.width ?? t.width);
    _a(this.add, (t.width - a) / 2, t.stack.addY, a);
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
    const r = g1(o, t.rect);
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
    return t.name === null || t.slot.width >= k1;
  }
  mount(t, n) {
    const { pageId: o } = t, r = () => this.mounted.get(o)?.slot.index ?? t.index, s = n.stack.slots.length, a = o === n.active;
    let i = null;
    s > 1 && (i = document.createElement("div"), i.className = a ? "page-name active" : "page-name");
    const c = document.createElement("div");
    c.className = "page-actions";
    const d = Fa("page-duplicate", "ph-copy", () => this.host.duplicate(o)), u = Fa("page-add-after", "ph-plus", () => this.host.addAt(r() + 1));
    c.append(d, u);
    const p = t.index < s - 1 ? Fa("page-insert", "ph-plus", () => this.host.addAt(r() + 1)) : null;
    let h = null;
    a || (h = document.createElement("button"), h.type = "button", h.className = "page-ghost", h.dataset.pageId = o, h.addEventListener("click", (g) => {
      g.stopPropagation(), this.host.show(o);
    }));
    const v = { pageId: o, name: i, actions: c, duplicate: d, addAfter: u, insert: p, ghost: h, base: null, region: null, loading: null, slot: t, inView: !1 };
    this.mounted.set(o, v), this.position(v, t);
  }
  position(t, n) {
    const o = this.layoutNow, r = n.y - 34 - (n.pageId === o.active ? o.labelRise : 0);
    t.slot = n;
    const s = n.index + 1;
    if (t.name) {
      const a = this.host.text("name", s);
      t.name.textContent !== a && (t.name.textContent = a), _a(t.name, n.x, r);
    }
    this.hasActions(t) || t.actions.remove(), xs(t.duplicate, this.host.text("duplicate", s)), xs(t.addAfter, this.host.text("addAfter", s)), t.actions.style.top = `${r}px`, t.actions.style.right = `${o.width - n.x - n.width}px`, t.insert && (xs(t.insert, this.host.text("insert", s)), _a(t.insert, o.width / 2 - 12, n.y + n.height + 8)), t.ghost && (xs(t.ghost, this.host.text("show", s)), _a(t.ghost, n.x, n.y, n.width, n.height));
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
      const h = mn.key(r, u.pageId);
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
          sharp: (y, w) => g(u.region) && Math.abs(u.region.scale - y.scale) <= y.scale * 1e-9 && ev(u.region.region, w, p, 0.5 / y.scale)
        }
      }), u.region && !n.moving && !Dv(p, u.slot, n.rect) && this.dropRegion(u);
    }
    const i = v1({
      pages: s,
      window: o,
      view: n.rect,
      zoom: n.zoom,
      density: n.density,
      moving: n.moving,
      regions: this.host.regions(),
      margin: C1
    }), c = [], d = Date.now();
    for (const u of i) {
      const p = a.get(u.pageId), h = mn.key(r, u.pageId), v = this.store.content(h);
      if (v === null) continue;
      const { region: g, scale: y } = u, w = [h, v, y, ...g ? [g.x, g.y, g.w, g.h] : []].join(`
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
const E1 = {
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
}, N1 = {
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
function P1({ title: e, initiallyOpen: t, bodyElement: n }) {
  Ae();
  const o = `section-${e}`, [r, s] = m.useState(() => {
    const c = ks(o);
    return c === "open" || c !== "closed" && t ? e : null;
  }), a = E1[e], i = a ? f(a) : e;
  return /* @__PURE__ */ l.jsx(
    $e,
    {
      value: r,
      onChange: (c) => {
        s(c), os(o, c ? "open" : "closed");
      },
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "dock-accordion",
      classNames: { item: "dock-section", control: "dock-section-control", panel: "dock-section-panel", content: "dock-section-content" },
      children: /* @__PURE__ */ l.jsxs($e.Item, { value: e, children: [
        /* @__PURE__ */ l.jsx($e.Control, { children: /* @__PURE__ */ l.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsx("span", { className: "dock-section-icon", children: /* @__PURE__ */ l.jsx("i", { className: `ph ${N1[e] ?? "ph-sliders-horizontal"}`, "aria-hidden": "true" }) }),
          /* @__PURE__ */ l.jsx(X, { component: "span", className: "dock-section-heading", children: i })
        ] }) }),
        /* @__PURE__ */ l.jsx($e.Panel, { children: /* @__PURE__ */ l.jsx("div", { ref: (c) => {
          c && n.parentElement !== c && c.append(n);
        } }) })
      ] })
    }
  );
}
let T1 = 0;
function R1(e, t, n) {
  const o = document.createElement("div");
  o.className = "dock-section-host", e.append(o);
  const r = document.createElement("div");
  r.className = "dock-section-body";
  const s = `inspector-section-${++T1}`, a = Ue(
    s,
    o,
    /* @__PURE__ */ l.jsx(P1, { title: t, initiallyOpen: n, bodyElement: r })
  );
  return {
    body: r,
    destroy() {
      a(), o.remove();
    }
  };
}
const M1 = Fi().catch((e) => ({ error: e })), I1 = lh().catch(() => null), A1 = ax();
function hu(e) {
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
let b = hu(null);
function mu(e) {
  return {
    state: hu(e),
    layerQuery: "",
    historySnapshot: null,
    activeDock: "layers",
    templateDraft: null,
    canvasDrafts: /* @__PURE__ */ new Map(),
    thumbnailRevision: 0
  };
}
const de = new YC(), It = new kC(), Ur = /* @__PURE__ */ new Map(), Un = [];
let qc = 0;
It.onSettled = (e) => {
  !e.ok && !e.superseded && qc++, Un.push({
    label: e.label,
    ok: e.ok,
    superseded: e.superseded,
    at: performance.now() - e.waitedMs,
    waitedMs: e.waitedMs,
    ranMs: e.ranMs,
    previewSettledAt: null
  }), Un.length > 50 && Un.shift(), _v();
};
function Wc(e, t) {
  px(e, t);
}
let Kc = !1, Us = !1, Ov = 0, zv = 0;
function Fv() {
  Us = !0, zv = Ov;
}
let Ba = null;
It.onActiveChange = (e, t) => {
  e && !Kc && (Us = !1, t || (Ba = Zu() === "error" ? Qu() : null)), Kc = e, !t && (e ? (Us || ix("info"), Wc("ph-circle-notch", "save.working")) : Zu() !== "error" && (Ba !== null && Qu() === Ba && he(""), Ba = null, Wc("ph-check-circle", "save.allChangesSaved")));
};
function L1() {
  for (let e = Un.length - 1; e >= 0; e--) {
    const t = Un[e];
    if (t && t.previewSettledAt === null) {
      t.previewSettledAt = performance.now();
      break;
    }
  }
  _v();
}
const $1 = new URLSearchParams(window.location.search).has("perf");
window.__assemblashPerf = Un;
function _v() {
  if (!$1) return;
  let e = document.getElementById("assemblash-perf");
  e || (e = document.createElement("div"), e.id = "assemblash-perf", e.setAttribute(
    "style",
    "position:fixed;bottom:8px;left:8px;z-index:9999;font:11px/1.5 ui-monospace,monospace;background:rgba(0,0,0,.82);color:#eee;padding:6px 9px;border-radius:6px;pointer-events:none;white-space:pre"
  ), document.body.append(e));
  const t = Un[Un.length - 1], n = t && t.previewSettledAt !== null ? `${Math.round(t.previewSettledAt - t.at)}ms` : "…";
  e.textContent = t ? `${t.label}: waited ${t.waitedMs}ms, ran ${t.ranMs ?? "–"}ms, settled ${n}
queue ${It.size}, records ${Un.length}` : "no interactions yet";
}
const gu = "#3366cc";
function D1(e) {
  return typeof e == "string" ? e : null;
}
const Bv = "#111111", Vv = 2, O1 = ["rect", "ellipse"];
function z1(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.shape;
    if (typeof n == "string") return n;
  }
  return null;
}
function bp(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
function F1(e) {
  if (e.type !== "image") return null;
  const t = e.crop;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t, o = n.x, r = n.y, s = n.width, a = n.height;
    if (typeof o == "number" && typeof r == "number" && typeof s == "number" && typeof a == "number")
      return { x: o, y: r, width: s, height: a };
  }
  return null;
}
function _1(e) {
  return e.type !== "image" && e.type !== "svg" ? null : (b.document?.assets ?? []).find((t) => t.id === e.asset) ?? null;
}
let Bt = null, vu = 0, yt = null, _o = [], bn = null, qs = null;
function Z(e) {
  const t = document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function xp(e) {
  const t = document.createElement("span");
  return t.dataset.i18n = e, t.textContent = f(e), t;
}
const dt = zC(), Bo = kE(Z("command-palette-root"));
let Ws = "", vn = null, qr = "layers";
const B1 = $E(Z("structure-panel"), {
  document: null,
  selectedIds: [],
  query: Ws,
  history: vn,
  dock: qr
}, {
  setQuery(e) {
    Ws = e, At();
  },
  select(e, t) {
    b.selection = t ? b.selection.includes(e) ? b.selection.filter((n) => n !== e) : [...b.selection, e] : [e], At(), it(), ut(), window.matchMedia("(max-width: 720px)").matches && bu()?.type !== "text" && An(!1);
  },
  toggleVisibility(e) {
    const t = b.document && De(Re(b.document)).find((n) => n.layer.id === e)?.layer;
    t && ge(t.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: e, visible: t.visible === !1 });
  },
  toggleLocked(e) {
    const t = b.document && De(Re(b.document)).find((n) => n.layer.id === e)?.layer;
    t && ge(t.locked ? "unlock layer" : "lock layer", { op: "setLocked", id: e, locked: !t.locked });
  },
  renameStarts(e) {
    To("rename", [e]);
  },
  rename(e, t) {
    Ro(tn.get("rename") ?? null, () => {
      ge("rename layer", { op: "rename", id: e, name: t || void 0 });
    });
  },
  reorder(e, t, n) {
    const o = n.at === "root" ? { at: "root", index: n.index } : { at: "in", parent: n.parent, index: n.index };
    ge("reorder layer", { op: "reorder", id: e, to: o });
  },
  groupSelection() {
    b.selection.length < 2 || ge("group", { op: "group", ids: [...b.selection] });
  },
  deleteSelection() {
    Qs();
  },
  undo() {
    S.undo.click();
  },
  redo() {
    S.redo.click();
  },
  showDock(e) {
    Mo(e);
  },
  contextMenu(e, t, n) {
    it(), ut(), ea(t, n);
  }
});
function Hv() {
  return S.canvas.dataset.view !== "moving" && S.canvas.dataset.view !== "loading" && !b.drag && !yt && !b.editingText && !S.overlay.querySelector(".selection-marquee");
}
Fx(Hv);
_x(() => It.active);
const Rt = i1(Z("context-menu-root")), S = {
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
}, Vo = tC(Z("selection-tools-root"), S.stageViewport, fs, () => Cy());
lx(
  S.statusChromeRoot,
  (e) => {
    Zv(e);
  },
  (e) => {
    ch(Xv, e), mh(null);
  }
);
cx(Z("agents-indicator-root"));
const Po = QC({
  openProject: (e) => Oi(e),
  search: () => {
    He("search", async () => {
      await Ol(void 0, !0);
    }, "read");
  },
  openPageSet: (e) => {
    Gt(), He("open page set", () => _N(e), "read");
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
const V1 = TC(), Uv = IC();
function pa(e, t, n, o) {
  V1.request(e, t, n, o);
}
function he(e, t = "info") {
  dx(e, t);
}
const fo = { families: [], faces: [] };
let ri = null;
const ao = /* @__PURE__ */ new Map();
let wp = "";
async function He(e, t, n = "write") {
  await It.enqueue({
    label: e,
    coalesceKey: null,
    background: n === "background",
    reads: n !== "write",
    run: async () => {
      const o = jt();
      try {
        await t();
      } catch (r) {
        const s = r instanceof Wi;
        throw o && Ye(o) && (s || r instanceof Me && r.code === "versionConflict") && await St().then(() => {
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
  return t ? Ex(t, e.document) : ar(e.project) === e.document ? e.document : null;
}
function qv(e) {
  if (b.project !== e) throw new Me("editNotSent", "edit not sent", null);
}
function H1(e) {
  if (qv(e.project), b.document && Ye(e)) return b.document;
  throw new Me("editNotSentPage", "edit not sent", null);
}
function Xo(e, t, n = jt(), o) {
  return n ? xa(e, Zr(n, []), t, { done: o }) : Promise.resolve(!1);
}
const U1 = {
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
  const t = Kg(e);
  if (t) return t;
  const n = U1[e.code];
  return n ? f(n) : `${e.message} (${e.code})`;
}
function Wv(e) {
  return f(e.pageRead ? "errors.connectionCut" : "errors.connectionCutUnknown");
}
function Nt(e, t) {
  Fv(), Wc("ph-warning-circle", "save.needsAttention"), t instanceof Me ? he(ls(t), "error") : t instanceof zu ? he(f("fonts.noneInstalled"), "error") : t instanceof hh ? he(yv(t), "error") : t instanceof Wi ? he(Wv(t), "error") : he(f("errors.unexpected", { message: String(t) }), "error");
}
Z("add-template-section").append(Z("templates-mantine-mount"));
const Xn = oE({
  project: () => b.project,
  document: () => b.document,
  say: he,
  guard: us,
  refresh: () => St()
}), xn = new c1(), As = new $v(S.canvasEmpty), Wr = SC({
  project: () => b.project,
  document: () => b.document,
  say: he,
  guard: He,
  refresh: () => St(),
  fontsChanged: (e) => {
    hx(e.families.length);
    const t = JSON.stringify(e);
    ri !== null && ri !== t && (As.invalidate(), qo.invalidate()), ri = t, fo.families = [...e.families], fo.faces = [...e.faces], ut();
  }
}, Z("fonts-mantine-mount")), q1 = Wr.reload().catch(() => {
  ri = "";
}), Kv = Gk({
  project: () => b.project,
  document: () => b.document,
  pageSet: () => {
    const e = de.active?.group;
    return e ? { set: e.set, count: e.count } : null;
  },
  say: he,
  // An export writes a file and does not change the project.
  guard: (e, t) => He(e, t, "read")
}), Gv = NC({
  create: async (e, t, n, o) => {
    let r = !1;
    return await He("create", async () => {
      _u() && (await gx(e, t, n, o, e), r = !0, await lb(e) && he(f("projects.created", { id: e })));
    }), r;
  }
}), Gc = fk({ say: he });
m1({
  root: S.canvasEmpty,
  model: xn,
  thumbnails: As,
  host: {
    create: (e) => Gv.open(e),
    open: Oi,
    duplicate: Bu,
    rename: db,
    remove: ub,
    export: (e) => {
      He("export project", async () => {
        await Ea(e), de.active?.id === e && b.project === e && b.document && Kv.open();
      }, "read");
    },
    fonts: () => {
      He("fonts", () => nr(), "read");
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
  dt.isOpen() && dt.close();
}, { capture: !0 });
const Yv = "assemblash-follow-v1";
function Ks() {
  return fh(Yv) !== "off";
}
function W1(e = "settings-agents") {
  S.settingFollow.checked = Ks();
  const t = wo(), n = t === "pseudo" ? "en" : t;
  S.settingLanguage.value = n, dt.open(e, { follow: Ks(), language: n });
}
S.settings.addEventListener("click", () => W1());
S.settingLanguage.value = wo();
S.settingLanguage.addEventListener("change", () => {
  Cw(S.settingLanguage.value);
});
jw(() => {
  pr();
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
  e && (S.canvasImage.alt = f("canvas.previewAlt", { name: e })), b.document && (S.version.textContent = ve(Te(b.document)), wd(
    `${ve(Math.round(b.document.canvas.width))} × ${ve(Math.round(b.document.canvas.height))}`
  ), es());
});
S.settingFollow.addEventListener("change", () => {
  ch(Yv, S.settingFollow.checked ? "on" : "off"), S.settingFollow.checked && Bn(!0);
});
S.settingsFontsOpen.addEventListener("click", () => {
  dt.close(), He("fonts", () => nr(!0), "read");
});
const Xv = "assemblash-update-banner-v1";
async function Jv() {
  let e;
  try {
    e = await oh();
  } catch {
    return;
  }
  yu(e);
}
function yu(e) {
  En.status(e), bx(e), S.settingUpdateCheck.checked = e.consent === "notify", xx(e.consent === null);
  const t = fh(Xv), n = e.newer && !!e.latest && t !== e.latest;
  mh(n && e.latest ? {
    version: e.latest,
    text: f("updates.versionAvailable", { latest: e.latest, current: e.current }),
    notesUrl: e.notesUrl ?? null
  } : null);
}
async function Zv(e) {
  try {
    const t = await mx(e);
    yu(t), he(t.consent === "notify" ? f("updates.checkOn") : f("updates.checkOff"));
  } catch (t) {
    Nt(f("updates.saveChoiceFailed"), t), Jv();
  }
}
S.settingUpdateCheck.addEventListener("change", () => {
  Zv(S.settingUpdateCheck.checked ? "notify" : "off");
});
S.settingsForm.addEventListener("submit", (e) => {
  e.submitter?.value === "cancel" && dt.close();
});
function wn() {
  return bo?.ids ?? b.selection;
}
function bu() {
  if (!b.document || wn().length !== 1) return null;
  const e = wn()[0];
  return De(Re(b.document)).find(({ layer: t }) => t.id === e)?.layer ?? null;
}
function bt() {
  if (!b.document) return [];
  const e = new Set(wn());
  return De(Re(b.document)).map(({ layer: t }) => t).filter((t) => e.has(t.id));
}
function Kr(e, t = !1) {
  const n = hi(e);
  if (n && (!t || e.protected || e.readOnly)) return n;
  if (!b.document) return null;
  const o = De(Re(b.document));
  let r = o.find((s) => s.layer.id === e.id)?.parent;
  for (; r; ) {
    const s = o.find((i) => i.layer.id === r);
    if (!s) break;
    const a = hi(s.layer);
    if (a) return a;
    r = s.parent;
  }
  return null;
}
function ht(e) {
  return Kr(e) === null;
}
function Yc() {
  if (!b.document || b.selection.length === 0) return !1;
  const e = De(Re(b.document)), t = new Set(b.selection);
  return b.selection.every((n) => {
    const o = e.find((s) => s.layer.id === n);
    if (!o || !ht(o.layer) || !Nu(e, o.parent) || o.layer.transform.width <= 0 || o.layer.transform.height <= 0) return !1;
    let r = o.parent;
    for (; r; ) {
      if (t.has(r)) return !1;
      r = e.find((s) => s.layer.id === r)?.parent ?? null;
    }
    return !0;
  });
}
function K1(e, t) {
  let n = 0, o = { x: 0, y: 0 };
  const r = () => {
    window.clearTimeout(n), n = 0;
  };
  e.addEventListener("pointerdown", (s) => {
    s.pointerType !== "touch" && s.pointerType !== "pen" || (o = { x: s.clientX, y: s.clientY }, n = window.setTimeout(() => {
      ea(o.x, o.y), navigator.vibrate?.(20);
    }, 550));
  }), e.addEventListener("pointermove", (s) => {
    Math.hypot(s.clientX - o.x, s.clientY - o.y) > 8 && r();
  }), e.addEventListener("pointerup", r), e.addEventListener("pointercancel", r);
}
let jp = null, Xc;
const Qv = "assemblash-pan-hint-v1";
function G1() {
  try {
    return window.sessionStorage.getItem(Qv) !== null;
  } catch {
    return !1;
  }
}
function Y1() {
  window.clearTimeout(Xc), S.canvasHints.hidden = !0;
  try {
    window.sessionStorage.setItem(Qv, "panned");
  } catch {
  }
}
function X1() {
  !b.project || jp === b.project || G1() || (jp = b.project, S.canvasHints.hidden = !1, window.clearTimeout(Xc), Xc = window.setTimeout(() => {
    S.canvasHints.hidden = !0;
  }, 5e3));
}
let si = 0;
async function St(e = null, t = !1) {
  const n = b.project;
  if (!n) return;
  const o = ++si, r = await El(n, e);
  if (o !== si || b.project !== n) return;
  const s = await (t ? oa : Cd)(n, r);
  o !== si || b.project !== n || Z1(n, s);
}
const ot = /* @__PURE__ */ new Map(), ey = new wx();
let Gs = !1;
function Sp(e, t) {
  return JSON.stringify(e?.pages.map((n) => n.pageId === t ? [n.pageId] : [n.pageId, n.width, n.height, n.revision ?? n.version]) ?? null);
}
async function El(e, t = null) {
  const n = ey.start(e);
  let o;
  try {
    o = await eh(e);
  } catch (d) {
    throw n(!1), d;
  }
  const r = e === b.project ? b.document?.id ?? null : null, s = Sp(ot.get(e), r);
  n(!0) && (ot.set(e, o), bd(e, o?.root ?? null), o && r && Et.note(e, o.pages, r, !0));
  const a = ot.get(e) ?? null, i = t !== null && a?.pages.some((d) => d.pageId === t), c = jx(a, i ? t : ar(e) ?? xd(e));
  return e === b.project && (r && ra(e, tt({ project: e, document: r })), Ri(), ty(), r && !S.canvas.hidden && !wt && Sp(a, r) !== s && es()), c;
}
function cs(e, t = 0) {
  El(e).then((n) => {
    e !== b.project || !b.document || (n !== ar(e) ? He("follow pages", () => St(), "background") : Na && J1(e, b.document.id));
  }).catch((n) => {
    t === 0 && Nt("pages", n);
    const o = Go(n) ? void 0 : Hs[t];
    o !== void 0 && window.setTimeout(() => {
      e === b.project && cs(e, t + 1);
    }, o);
  });
}
let kp = null;
function J1(e, t) {
  const n = ot.get(e)?.pages.find((r) => r.pageId === t)?.revision, o = `${e}
${t}
${n}`;
  n === void 0 || kp === o || (kp = o, Bn(!1, { project: e, documentId: t }));
}
function Ls() {
  Et.doubt(), b.project && ot.get(b.project) && cs(b.project);
}
function xu(e) {
  Et.forget(e), ot.delete(e), ey.release(e), bd(e, null), ra(e, null);
}
function Z1(e, t) {
  b.document && b.document.id !== t.id && (eN(t.id), Ut?.keep(), b.drag && Zs(b.drag), b.drag = null, b.selection = [], Wt());
  const n = tt({ project: e, document: t.id });
  ra(e, n), xd(e) !== n && Ki(e, n), ur(t, !0), Ri();
}
function ty() {
  if (!b.project) return;
  const e = ot.get(b.project);
  e ? (S.undo.disabled = !e.canUndo, S.redo.disabled = !e.canRedo) : vn && (S.undo.disabled = vn.position === 0, S.redo.disabled = vn.position >= vn.head);
}
function Q1(e, t) {
  const n = ot.get(e) ?? null;
  ot.set(t, n), bd(t, n?.root ?? null), ra(t, ar(e)), Ki(t, xd(e));
}
function vo() {
  const e = b.project ? ot.get(b.project) : null;
  return e ? e.pages.map((t) => t.pageId) : b.document ? [b.document.id] : [];
}
function Jo() {
  return b.project ? ar(b.project) ?? ot.get(b.project)?.root ?? b.document?.id ?? null : null;
}
function Ri() {
  const e = b.project ? ot.get(b.project) ?? null : null, t = b.project ? ar(b.project) : null;
  Px({
    index: Tx(e, t),
    count: e ? Math.max(e.pages.length, 1) : 1,
    busy: Gs,
    open: !!(b.project && b.document)
  });
}
function Nl() {
  const e = b.project ? ot.get(b.project) : null, t = b.document;
  return e?.pages.some((n) => n.pageId === t?.id) ? e.pages : t ? [{ pageId: t.id, width: t.canvas.width, height: t.canvas.height, version: Te(t) }] : [];
}
function ny(e) {
  if (!b.document) return { left: 0, right: 0, top: 0, bottom: 0 };
  const t = window.devicePixelRatio || 1, { extents: n } = kd(Nl(), b.document.id, e, e.scale, t), o = (r) => Math.ceil(r * t - 1e-6) / t;
  return { left: o(n.side), right: o(n.side), top: o(n.top), bottom: o(n.bottom) };
}
function oy(e, t) {
  return { left: e.left + t.left, right: e.right + t.right, top: e.top + t.top, bottom: e.bottom + t.bottom };
}
function eN(e) {
  const t = Jo();
  if (!b.document || !t || t === e || S.canvas.hidden) return;
  if (Rn(), ja(), b.zoom === null || !b.pan || !Ho) {
    b.pan = null;
    return;
  }
  const n = kd(Nl(), t, Ho, Ho.scale, window.devicePixelRatio || 1).slots.find((o) => o.pageId === e);
  n && (b.pan = { x: b.pan.x + n.x, y: b.pan.y + n.y });
}
const Et = new mn(S.pageStack, {
  fetch: (e, t, n, o, r) => dh(
    Ko(e, t.version, n, { pageId: t.pageId, encode: "fast", ...o ? { region: o } : {} }),
    r
  ),
  outdated: (e) => cs(e),
  refused: Go,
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
    us("show page", () => ju(e), !1);
  },
  duplicate: (e) => {
    Gs || fy(e);
  },
  addAt: (e) => {
    Gs || uy(e > 0 ? vo()[e - 1] ?? null : null);
  },
  regions: () => Gr,
  loading: () => ma.pendingKey !== null || zn.pendingKey !== null
});
function ry(e) {
  const t = b.document;
  if (!b.project || !t) {
    Et.layout(null);
    return;
  }
  const n = Nl(), o = kd(n, t.id, e, e.scale, window.devicePixelRatio || 1), r = n === ot.get(b.project)?.pages, s = rr().bleed ? (Ox(t.canvas)?.top ?? 0) * e.scale : 0, a = s >= 4 && s <= 36 ? s : 0;
  Et.layout({ project: b.project, pages: n, listed: r, active: t.id, stack: o, width: e.width, labelRise: a });
}
function ds(e = wt !== null || yo !== 0) {
  if (!b.document || S.canvas.hidden || !Fn) return;
  const t = wt, n = t ? t.zoom / t.from : 1, o = t ? {
    x: (t.view.left - t.left - t.x) / n,
    y: (t.view.top - t.top - t.y) / n,
    width: t.view.width / n,
    height: t.view.height / n
  } : { x: Fn.left - Zo.x, y: Fn.top - Zo.y, width: Qc.width, height: Qc.height };
  sy.draw(b.document.canvas, {
    x: -o.x * n,
    y: -o.y * n,
    scale: Mi * n,
    width: o.width * n,
    height: o.height * n
  }), Et.look({ rect: o, zoom: Mi * n, density: window.devicePixelRatio || 1, moving: e }), Jn.viewChanged(), b.drag?.moved && Qr(b.drag);
}
const sy = new ux(Z("rulers"), Z("page-marks"));
function ay() {
  S.workspace.classList.toggle("show-rulers", rr().rulers);
}
ay();
rh(() => {
  ay(), Ho && ry(Ho), ds(), Ys();
});
let Jc = null, Oo = null;
const po = document.createElement("div");
po.id = "guide-readout";
po.setAttribute("aria-hidden", "true");
po.hidden = !0;
document.body.append(po);
function wu(e) {
  return Oo && Ye(Oo.target) ? { ...e.canvas, guides: Oo.list } : e.canvas;
}
function iy(e, t) {
  return document.elementsFromPoint(e, t).find((n) => n instanceof HTMLElement && n.matches(".layer-hitbox, #overlay")) ?? null;
}
const Jn = new lE({
  target: jt,
  isShown: (e) => Ye(e) && !S.canvas.hidden,
  page(e) {
    const t = S.canvas.getBoundingClientRect();
    if (!b.document || t.width === 0) return null;
    const { width: n, height: o } = b.document.canvas;
    return e === "vertical" ? { from: t.left, scale: t.width / n, size: n } : { from: t.top, scale: t.height / o, size: o };
  },
  overRuler(e, t, n) {
    if (!rr().rulers) return !1;
    const o = Z("rulers").getBoundingClientRect();
    return e === "vertical" ? t < o.left + tf : n < o.top + tf;
  },
  capture(e, t) {
    try {
      t ? S.canvas.setPointerCapture(e) : S.canvas.hasPointerCapture(e) && S.canvas.releasePointerCapture(e);
    } catch {
    }
  },
  draw(e) {
    Jc = e, Ys();
  },
  commit(e, t) {
    const n = ly(e, t);
    n && Nt("edit guides", n);
  },
  click(e) {
    const t = iy(e.clientX, e.clientY);
    if (t?.matches(".layer-hitbox")) {
      const { clientX: n, clientY: o, shiftKey: r, ctrlKey: s, metaKey: a } = e;
      t.dispatchEvent(new PointerEvent("pointerdown", { bubbles: !0, cancelable: !0, clientX: n, clientY: o, shiftKey: r, ctrlKey: s, metaKey: a }));
    } else b.selection.length && !e.shiftKey && !e.ctrlKey && !e.metaKey && (b.selection = [], At(), ut(), it());
  }
});
function ly(e, t) {
  if (b.document && Ye(t))
    try {
      const o = Bx(e, wu(b.document));
      Oo = { target: t, list: o };
    } catch (o) {
      if (o instanceof hh) return o;
      throw o;
    }
  const n = Oo;
  return e.kind === "add" && !rr().guides && Ui("guides"), Ys(), ge("edit guides", (o) => Sx(e, o.canvas), void 0, t).finally(() => {
    Oo === n && (Oo = null, Ys());
  }), null;
}
function Ys() {
  S.overlay.querySelectorAll(".guide-grip").forEach((c) => c.remove());
  const e = b.document, t = jt();
  if (po.hidden = !Jc, !e || !t) return op(null);
  const n = wu(e), o = gd(n), r = Jc, s = r?.guide ? o.filter((c) => JSON.stringify(c) !== JSON.stringify(r.guide)) : o;
  sy.drawGuides(n, s, r && r.position !== null ? { axis: r.axis, position: r.position } : null), r && (po.textContent = r.position !== null ? f("guides.readout", { position: ve(r.position) }) : f(r.guide ? "guides.releaseRemoves" : "guides.releaseCancels"), po.style.left = `${r.pointer.x + 14}px`, po.style.top = `${r.pointer.y + 14}px`);
  const { rulers: a, guides: i } = rr();
  if (a && i) {
    const c = S.overlay.querySelector(".handle-box");
    for (const d of s.filter((u) => vd(n, u))) {
      const u = document.createElement("div");
      u.className = `guide-grip guide-grip-${d.axis}`, u.dataset.position = String(d.position), u.style.setProperty("--at", xh(n, d)), u.append(document.createElement("span")), u.addEventListener("pointerdown", (p) => Jn.begin(p, d.axis, d));
      for (const p of ["dblclick", "contextmenu"])
        u.addEventListener(p, (h) => {
          if (!(h instanceof MouseEvent)) return;
          h.preventDefault(), h.stopPropagation();
          const { clientX: v, clientY: g } = h;
          iy(v, g)?.dispatchEvent(new MouseEvent(p, { bubbles: !0, cancelable: !0, clientX: v, clientY: g }));
        });
      S.overlay.insertBefore(u, c);
    }
  }
  op({ page: `${t.project}:${t.document}`, canvas: n });
}
Z("rulers").addEventListener("pointerdown", (e) => {
  const t = e.target instanceof Element ? e.target.closest(".ruler") : null;
  t && Jn.begin(e, t.classList.contains("ruler-top") ? "horizontal" : "vertical", null);
});
async function us(e, t, n = !0) {
  const o = b.project;
  o && await He(e, async () => {
    qv(o), await t(o);
  }, n ? "write" : "read");
}
const Xs = /* @__PURE__ */ new Set();
function cy(e, t, n) {
  for (const o of Xs)
    o.project === e && o.pages.join() === t.join() && (o.pages = n);
}
function dy() {
  return b.project ? { project: b.project, pages: vo() } : null;
}
let Ft = null;
function ha(e, t, n = dy()) {
  if (n) {
    if (Xs.add(n), n.project !== b.project) return Nt(e, new Me("editNotSent", "edit not sent", null));
    us(e, async (o) => {
      try {
        const r = t(n.pages, o);
        if (!r) return;
        Gs = !0, Ri();
        const s = n.pages, a = await Vx(o, await r.change, s);
        cy(o, s, a.pages), await St(r.show(a)), he(r.message(a));
      } finally {
        Xs.delete(n), Gs = !1, Ri();
      }
    });
  }
}
function uy(e) {
  ha("add page", (t) => ({
    change: { action: "insert", at: e === null ? 0 : t.indexOf(e) + 1 },
    show: (n) => n.pageIds[0] ?? null,
    message: (n) => f("pages.added", { index: py(n, n.pageIds[0]) })
  }));
}
function fy(e, t) {
  ha("duplicate page", () => ({
    change: { action: "duplicate", pageId: e },
    show: (n) => n.pageIds[0] ?? null,
    message: (n) => f("pages.duplicated", { index: py(n, n.pageIds[0]) })
  }), t);
}
async function ju(e) {
  if (!b.project) return;
  await St(e, !0);
  const n = vo();
  he(f("pages.shown", { index: n.indexOf(Jo() ?? "") + 1, count: n.length }));
}
function py(e, t) {
  return t ? e.pages.indexOf(t) + 1 : 0;
}
const qn = document.createElement("input");
qn.type = "file";
qn.multiple = !0;
qn.accept = "image/png,image/jpeg,image/webp,image/gif";
qn.hidden = !0;
document.body.append(qn);
qn.addEventListener("change", () => {
  const e = [...qn.files ?? []];
  if (qn.value = "", !e.length || !Ft) return;
  const { page: t, basis: n } = Ft;
  ha("add images as pages", (o, r) => ({
    change: (async () => {
      const s = [];
      for (const a of e) s.push((await md(r, tt({ project: r, document: t }), a)).asset.id);
      return { action: "insertImages", assets: s, at: o.indexOf(t) + 1 };
    })(),
    show: (s) => s.pageIds[0] ?? null,
    message: (s) => Ke("pages.imagesAdded", s.pageIds.length)
  }), n);
});
Hx({
  previous: () => Ep(-1),
  next: () => Ep(1),
  // These name the page that the person saw, also when the action waits.
  add: () => uy(Jo()),
  menuOpens: () => {
    Ft && Xs.delete(Ft.basis);
    const e = Jo(), t = dy();
    Ft = e && t ? { page: e, basis: t } : null, t && Xs.add(t);
  },
  duplicate: () => {
    Ft && fy(Ft.page, Ft.basis);
  },
  addImages: () => qn.click(),
  moveUp: () => Cp(-1),
  moveDown: () => Cp(1),
  remove: () => {
    Ft && tN(Ft.page, Ft.basis);
  }
});
function tN(e, t) {
  ha("remove page", (n, o) => {
    const r = n.indexOf(e), s = ot.get(o);
    if (!s || r < 0) throw new Me("pageListChanged", "the page is not in the list", null);
    if (!window.confirm(f("pages.removeConfirm", { index: r + 1 }))) return null;
    const a = e === Jo() ? cw(s, e) : null;
    return { change: { action: "remove", pageId: e }, show: () => a, message: () => f("pages.removed") };
  }, t);
}
function Cp(e) {
  if (!Ft) return;
  const { page: t, basis: n } = Ft;
  ha("move page", (o) => {
    const r = o.indexOf(t), s = r + e;
    return r < 0 || s < 0 || s >= o.length ? null : { change: { action: "move", pageId: t, to: s }, show: () => t, message: () => f("pages.moved", { index: s + 1 }) };
  }, n);
}
function Ep(e) {
  us("show page", async () => {
    const t = vo()[vo().indexOf(Jo() ?? "") + e];
    t && await ju(t);
  }, !1);
}
function ur(e, t = !1) {
  b.document && e.id !== b.document.id && (Qo(), $i?.());
  const n = document.activeElement;
  b.selection.length && n instanceof HTMLElement && [S.inspector, S.advancedInspector, S.positionFields].some((d) => d.contains(n)) && n.blur(), Er && Te(e) === Er.version && (Er.revision ?? Mt(e)) === Mt(e) && ky(Er.from, $t(e)), e !== Np && (Np = e, Nn += 1, jh());
  const o = b.document;
  b.document = e, Pu(e), Jn.pageChanged(), Pv(e);
  const r = o !== e && (!o || Te(o) !== Te(e) || JSON.stringify(o) !== JSON.stringify(e));
  b.project && ot.get(b.project)?.pages.find((d) => d.pageId === e.id)?.revision === void 0 && Et.store.note(mn.key(b.project, e.id), { version: Te(e) }, r && o?.id === e.id), de.active && r && (de.active.record.thumbnailRevision++, cn()), gh(b.project, e);
  const s = new Set(De(Re(e)).map(({ layer: d }) => d.id));
  b.selection.every((d) => s.has(d)) || (b.selection = b.selection.filter((d) => s.has(d))), S.version.textContent = ve(Te(e)), S.canvasEmpty.hidden = !0, S.canvas.hidden = !1, S.canvasControlsRoot.hidden = !1, ld && (ld = !1, Eo(!0, !1)), X1(), wd(
    `${ve(Math.round(e.canvas.width))} × ${ve(Math.round(e.canvas.height))}`
  ), b.slots = e.slots ?? [];
  const { drag: a } = b;
  (bn !== null || a && r) && Te(e) !== bn && (Wt(), a && (a.previewActive = !1, a.adoptedDelta = void 0));
  const i = `${b.project ?? ""}
${e.canvas.width}
${e.canvas.height}`, c = i !== ed;
  ed = i, sN(e), es(), ku(), c ? Zn() : Cu(), At(), it(), Ly(), Ut?.form.isConnected && !b.selection.length && Ut.target.project === b.project && Ut.target.document === e.id ? Ut.follow(e) : ut(), hy(t);
}
function hy(e = !1) {
  !e && b.project && ot.get(b.project) && cs(b.project), nN().catch((t) => Nt("presets", t)), yN().catch((t) => Nt("history", t));
}
let Zc = 0;
async function nN() {
  if (!b.project) return;
  const e = ++Zc, t = await Mx(b.project);
  e === Zc && (b.presets = t);
}
const oN = 110, my = 96, rN = 96;
let wt = null, Wn = 0, yo = 0, Mi = 1, Zo = { x: 0, y: 0 }, Su = null, Qc = { width: 0, height: 0 }, Ho = null, Fn = null, ed = null;
function gn() {
  S.canvas.dataset.view = wt !== null || yo !== 0 ? "moving" : ma.pendingKey !== null || zn.pendingKey !== null ? "loading" : "settled";
}
function gy() {
  gn(), Et.pump();
}
const ma = new Yg({ onIdle: gy }), zn = new Yg({ onIdle: gy });
let ws = 0, Ii = null, Nn = 0, Np = null, Gr = !1, Pp = null, Ps = null, Kn = null, Uo = null, ai = null;
async function vy() {
  await Promise.all([ma.idle(), zn.idle(), Et.idle()]);
}
function sN(e) {
  if (!b.project) return;
  const t = mn.key(b.project, e.id);
  if (ai === t) return;
  const n = ai !== null;
  if (ai = t, !n) return;
  Yr(), Ai(null), Kn = null;
  const o = Et.held(b.project, e.id, fr());
  o && (Ai(o.url), Kn = { project: b.project, revision: Nn, scale: o.scale });
}
function Ai(e) {
  const t = S.canvasImage.src;
  e === null ? S.canvasImage.removeAttribute("src") : S.canvasImage.src = e, t.startsWith("blob:") && t !== e && !Et.store.owns(t) && URL.revokeObjectURL(t);
}
function ku(e = 0) {
  if (!b.project || !b.document) return;
  const t = b.project, n = Te(b.document), o = Nn, r = fr(), s = Nl().length > 1 ? mn.key(t, b.document.id) : null, a = s === null ? null : Et.store.content(s);
  Ii = r, ws += 1;
  const i = ws;
  ma.request(`${t}
${n}
${r}
${ws}`, async (c) => {
    let d;
    try {
      d = await dh(Ko(t, n, r, { encode: "fast" }), c);
    } catch (g) {
      if (c.aborted || vh(g)) return;
      e === 0 && Nt("preview", g);
      const y = Go(g) ? void 0 : Hs[e];
      if (y === void 0) {
        ws === i && !Go(g) && (Ii = null);
        return;
      }
      window.setTimeout(() => {
        ws === i && b.project === t && Nn === o && ku(e + 1);
      }, y);
      return;
    }
    const u = b.document;
    if (c.aborted || b.project !== t || !u || Nn !== o)
      return;
    const { blob: p, revision: h } = d, v = s !== null && a !== null ? Et.store.answered(s, a, h) : null;
    Ai((s !== null && v !== null ? Et.store.put(s, v, r, p) : null) ?? URL.createObjectURL(p)), Kn = { project: t, revision: o, scale: r }, !b.drag && (bn === null || n >= bn) && Wt(), S.canvasImage.dataset.previewName = u.name ?? t, S.canvasImage.alt = f("canvas.previewAlt", { name: u.name ?? t }), Uo && !by() && Yr(), xy(), L1();
  }), gn();
}
function aN() {
  !b.document || fr() === Ii || ku();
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
function ga(e = fs()) {
  if (!b.document) return 1;
  const t = Math.max(1, S.stageViewport.clientWidth - e.left - e.right), n = Math.max(1, S.stageViewport.clientHeight - e.top - e.bottom);
  return Math.min(
    t / b.document.canvas.width,
    n / b.document.canvas.height,
    1
  );
}
function va() {
  return b.zoom ?? ga();
}
function fr() {
  if (!b.document) return 1;
  const e = Math.max(1, window.devicePixelRatio || 1);
  return Xg(b.document.canvas, va() * e);
}
function yy() {
  return Mi * (window.devicePixelRatio || 1);
}
function by() {
  return !Gr || !b.document || S.canvas.hidden ? !1 : Jg(fr(), yy());
}
function Yr() {
  const e = Uo;
  Uo = null, e && (e.image.remove(), URL.revokeObjectURL(e.url));
}
function xy() {
  const e = Uo;
  if (!e) return;
  const t = b.document !== null && e.project === b.project && e.revision === Nn, n = Kn !== null && Kn.project === e.project && Kn.revision === e.revision;
  e.image.hidden = !(t || n);
}
function Tp() {
  Gr && (Gr = !1, console.warn("the engine does not render preview regions; the editor shows the whole-canvas preview only"), Yr());
}
function Cu() {
  if (!b.project || !b.document || S.canvas.hidden || !by()) {
    zn.cancel();
    const u = b.document ? fr() : 0;
    (!Gr || !b.document || S.canvas.hidden || Kn !== null && Kn.scale >= u) && Yr(), gn();
    return;
  }
  const e = b.project, t = { width: b.document.canvas.width, height: b.document.canvas.height }, n = Te(b.document), o = Nn, r = window.devicePixelRatio || 1, s = yy(), a = Zg(t, Au(S.canvas), er()), i = a && Qg(t, a, s, Math.round(rN * r));
  if (!a || !i) {
    zn.cancel(), Yr(), gn();
    return;
  }
  const c = Uo;
  if (c && c.project === e && c.revision === o && Math.abs(c.region.scale - i.scale) <= i.scale * 1e-9 && ev(c.region, a, t, 0.5 / i.scale)) {
    zn.cancel(), gn();
    return;
  }
  const d = [e, o, i.scale, i.x, i.y, i.w, i.h].join(`
`);
  if (d === Pp) {
    zn.cancel(), gn();
    return;
  }
  zn.request(d, async (u) => {
    let p;
    try {
      const x = await Hi(
        Ko(e, n, i.scale, { region: i, encode: "fast" }),
        u
      ), C = dC(new Uint8Array(await x.slice(0, 24).arrayBuffer()));
      if (C && !Kf(C, i.pixels)) {
        Tp();
        return;
      }
      p = URL.createObjectURL(x);
    } catch (x) {
      if (u.aborted || vh(x)) return;
      x instanceof Me && x.code === "previewTooLarge" ? Pp = d : Go(x) ? Nt("preview", x) : iN(d, x);
      return;
    }
    const h = document.createElement("img");
    h.id = "canvas-region", h.alt = "", h.draggable = !1, h.src = p;
    const v = await h.decode().then(() => !0, () => !1), g = u.aborted || b.project !== e || !b.document || Nn !== o, y = v && Kf({ width: h.naturalWidth, height: h.naturalHeight }, i.pixels);
    if (v && !y && Tp(), g || !y) {
      URL.revokeObjectURL(p);
      return;
    }
    h.style.left = `${i.x / t.width * 100}%`, h.style.top = `${i.y / t.height * 100}%`, h.style.width = `${i.w / t.width * 100}%`, h.style.height = `${i.h / t.height * 100}%`, h.dataset.version = String(n), h.dataset.scale = String(i.scale), h.dataset.region = [i.x, i.y, i.w, i.h].join(",");
    const w = Uo;
    Uo = { project: e, revision: o, region: i, url: p, image: h }, Ps = null, xy(), S.canvasImage.after(h), w && (w.image.remove(), URL.revokeObjectURL(w.url));
  }), gn();
}
function iN(e, t) {
  const n = { key: e, count: Ps?.key === e ? Ps.count + 1 : 1 };
  n.count === 1 && Nt("preview", t);
  const o = Hs[n.count - 1];
  Ps = o === void 0 ? null : n, o !== void 0 && window.setTimeout(() => {
    Ps === n && yo === 0 && Cu();
  }, o);
}
function lN() {
  b.document && Zg(b.document.canvas, Au(S.canvas), er()) && aN(), Cu();
}
function At() {
  B1.setSnapshot({
    document: b.document,
    selectedIds: b.selection,
    query: Ws,
    history: vn,
    dock: qr,
    thumbnails: cN()
  });
}
let Rp = null, Mp = null;
function cN() {
  return b.project !== Rp && (Rp = b.project, Ux(b.project)), !b.project || !b.document || (b.document !== Mp && (Mp = b.document, jh()), De(Re(b.document)).length > qx) ? null : {
    project: b.project,
    version: Te(b.document),
    canvas: { width: b.document.canvas.width, height: b.document.canvas.height }
  };
}
function Eu(e, t) {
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
function Nu(e, t) {
  let n = t;
  for (; n; ) {
    const o = e.find((r) => r.layer.id === n);
    if (!o || o.layer.transform.flipHorizontal || o.layer.transform.flipVertical) return null;
    n = o.parent;
  }
  return Eu(e, t);
}
function it() {
  Vo.reposition();
  for (const c of [...S.overlay.children])
    (!b.editingText || !c.matches(".inline-text-editor, .inline-text-warning")) && c.remove();
  if (Ys(), !b.document) return;
  const { width: e, height: t } = b.document.canvas, n = De(Re(b.document)), o = n.flatMap(({ layer: c, parent: d }) => {
    const u = Nu(n, d);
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
      u.shiftKey || u.ctrlKey || u.metaKey ? b.selection = b.selection.includes(c.layer.id) ? b.selection.filter((p) => p !== c.layer.id) : [...b.selection, c.layer.id] : b.selection.includes(c.layer.id) || (b.selection = [c.layer.id]), At(), ut(), it();
    }), d.addEventListener("dblclick", (u) => {
      u.stopPropagation(), tr(c.layer.id);
    }), d.addEventListener("contextmenu", (u) => {
      u.preventDefault(), b.selection.includes(c.layer.id) || (b.selection = [c.layer.id]), At(), ut(), it(), ea(u.clientX, u.clientY);
    }), K1(d), S.overlay.append(d);
  }
  const r = o.filter(({ layer: c }) => b.selection.includes(c.id));
  if (r.length === 0) return;
  Ru(r.map(({ layer: c }) => c.id));
  const s = r.length === 1 ? {
    x: r[0].x,
    y: r[0].y,
    width: r[0].width,
    height: r[0].height
  } : kl(r.map((c) => ({
    x: c.x,
    y: c.y,
    width: c.width,
    height: c.height,
    rotation: c.layer.transform.rotation ?? 0
  }))), a = document.createElement("div");
  if (a.className = "handle-box", a.style.left = `${s.x / e * 100}%`, a.style.top = `${s.y / t * 100}%`, a.style.width = `${s.width / e * 100}%`, a.style.height = `${s.height / t * 100}%`, a.style.transformOrigin = "center", r.length === 1 && (a.style.transform = `rotate(${r[0]?.layer.transform.rotation ?? 0}deg)`), a.dataset.ids = b.selection.join(","), a.addEventListener("contextmenu", (c) => {
    c.preventDefault(), c.stopPropagation(), ea(c.clientX, c.clientY);
  }), r.every(({ layer: c }) => ht(c))) {
    a.addEventListener("pointerdown", (d) => pc(d, r, "move")), a.addEventListener("dblclick", (d) => {
      d.stopPropagation();
      const u = r.length === 1 && r[0]?.layer.type === "text" ? r[0].layer : null;
      u && tr(u.id);
    }), Yc() || (a.title = f("canvas.resizeUnavailable"));
    for (const d of Yc() ? ["nw", "n", "ne", "e", "se", "s", "sw", "w"] : []) {
      const u = document.createElement("button");
      u.type = "button", u.className = `resize-handle handle-${d}`, u.dataset.handle = d, u.dataset.resizeHandle = d, u.setAttribute("aria-label", f("canvas.resizeHandle", { handle: d })), u.title = f("canvas.resizeHelp"), u.setAttribute("aria-description", u.title), u.dataset.i18nAttr = "title:canvas.resizeHelp;aria-description:canvas.resizeHelp", u.addEventListener("pointerdown", (p) => {
        p.stopPropagation(), pc(p, r, "resize", d);
      }), a.append(u);
    }
    const c = document.createElement("button");
    c.type = "button", c.className = "rotation-handle", c.setAttribute("aria-label", f("canvas.rotateSelection")), c.dataset.i18nAttr = "aria-label:canvas.rotateSelection", c.innerHTML = '<i class="ph ph-arrow-clockwise" aria-hidden="true"></i>', c.addEventListener("pointerdown", (d) => {
      d.stopPropagation(), pc(d, r, "rotate");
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
let Ut = null, Va = null;
const dN = {
  dimension: "canvas.invalidDimension",
  inset: "canvas.invalidInset",
  side: "canvas.emptySide"
}, Ha = {
  margins: { label: "canvas.margins", hint: "canvas.marginsHint", clear: "canvas.clearMargins" },
  bleed: { label: "canvas.bleed", hint: "canvas.bleedHint", clear: "canvas.clearBleed" }
};
function uN(e) {
  const t = jt();
  if (!b.document || !t) return;
  let n = b.document.canvas, o = b.document.assets ?? [];
  const r = de.active?.record.canvasDrafts;
  let s = UC(r?.get(t.document), n);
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
    ...Sr.map((P) => `<fieldset class="canvas-insets" id="canvas-${P}" aria-describedby="canvas-${P}-hint"><legend data-i18n="${Ha[P].label}"></legend><p id="canvas-${P}-hint" class="hint" data-i18n="${Ha[P].hint}"></p><div id="canvas-${P}-linked-mount"></div><div class="property-grid">${hn.map((F) => `<div class="field" id="canvas-${P}-${F}-mount"></div>`).join("")}</div><div id="canvas-${P}-clear-mount"></div></fieldset>`),
    '<p id="canvas-overtaken" class="hint" role="status" hidden></p>',
    '<p id="canvas-error" class="control-error" role="alert" hidden></p>',
    '<div class="canvas-actions"><div id="canvas-reset-mount"></div><div id="canvas-apply-mount"></div></div>'
  ].join("");
  for (const P of a.querySelectorAll(".canvas-insets [data-i18n]"))
    P.textContent = f(P.dataset.i18n);
  const i = (P) => a.querySelector(`#${P}`), c = (P) => {
    let F = P();
    return Ce.push(() => F()), () => bi(() => {
      F(), F = P();
    });
  }, d = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
  let p = null, h = null;
  const v = (P, F) => {
    P.disabled = !F, F ? P.removeAttribute("data-disabled") : P.setAttribute("data-disabled", "true");
  }, g = (P) => P === "width" ? f("canvas.widthPx") : P === "height" ? f("canvas.heightPx") : f(`canvas.side.${P.split(".")[1]}`);
  for (const P of Ci) {
    const F = `canvas-${P.replace(".", "-")}`;
    Ce.push(Tt(i(`${F}-mount`), {
      id: F,
      label: () => g(P),
      value: Vr(s, n, P),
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
  const y = { margins: Oa(s, n, "margins"), bleed: Oa(s, n, "bleed") }, w = {}, x = Object.fromEntries(Sr.map((P) => [P, c(() => Is(i(`canvas-${P}-linked-mount`), {
    id: `canvas-${P}-linked`,
    label: () => f("canvas.sidesLinked"),
    checked: y[P],
    onChange(F) {
      if (y[P] = F, !F || Oa(s, n, P)) return;
      const H = hn.filter((J) => !s.texts[`${P}.${J}`]?.bad), A = [w[P], ...H].find((J) => J && H.includes(J));
      if (!A) return;
      const U = Vr(s, n, `${P}.${A}`);
      for (const J of hn) C(`${P}.${J}`, U);
      V();
    }
  }))]));
  for (const P of Sr)
    Ce.push(ct(i(`canvas-${P}-clear-mount`), {
      id: `canvas-${P}-clear`,
      label: () => f(Ha[P].clear),
      variant: "subtle",
      onClick() {
        for (const F of hn) C(`${P}.${F}`, "");
        V();
      }
    }));
  function C(P, F) {
    const H = d.get(P);
    H && (H.value = F), Qf(s, n, P, F, !1);
  }
  let j = "#ffffff", k = !1;
  const N = () => {
    j = s.background?.color ?? n.background ?? "#ffffff", k = s.background?.transparent ?? n.background == null;
  };
  N();
  const L = c(() => Rv(i("canvas-background-paint"), {
    id: "canvas-background",
    label: f("common.background"),
    value: j,
    disabled: !1,
    badText: s.badColor,
    onBadText(P) {
      P === void 0 ? delete s.badColor : s.badColor = P, D();
    },
    onCommit(P) {
      j = P, k && (k = !1, O()), Dc(s, n, j, k), D();
    }
  })), O = c(() => Is(i("canvas-transparent-mount"), {
    id: "canvas-transparent",
    label: () => f("canvas.transparentBackground"),
    checked: k,
    onChange(P) {
      k = P, P && s.badColor !== void 0 && (delete s.badColor, L()), Dc(s, n, j, k), D();
    }
  }));
  let T = n.backgroundImage ?? null;
  const $ = c(() => YE(i("canvas-background-image-mount"), {
    assets: o,
    value: T,
    onChange(P) {
      T = P, ge(P ? "set canvas background image" : "clear canvas background image", P ? { op: "updateCanvas", backgroundImage: P } : { op: "updateCanvas", clearBackgroundImage: !0 }, void 0, t);
    },
    onUpload(P) {
      const F = T?.fit ?? "fill";
      Xo("upload canvas background image", async (H, A) => {
        const U = await tb(H, A, P);
        return sr(H.project, tt(H), { op: "updateCanvas", backgroundImage: { asset: U.id, fit: F } }, Te(A));
      }, t);
    }
  })), R = ZE(i("canvas-size-anchor-grid"), s.anchor ?? "top-left", !0, (P) => {
    s.anchor = P, D();
  });
  Ce.push(R.destroy);
  const B = a.querySelector(".canvas-anchor-fieldset"), z = i("canvas-overtaken"), _ = i("canvas-error");
  Va?.document === t.document && (_.textContent = Va.message, _.hidden = !1), Va = null, Ce.push(ct(i("canvas-reset-mount"), {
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
  })), Ce.push(ct(i("canvas-apply-mount"), {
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
    if (!p || !h || d.size < Ci.length) return;
    for (const [H, A] of d) {
      const U = _C(s, n, H);
      A.setCustomValidity(U ? f(dN[U]) : "");
    }
    a.querySelector("input[data-paint-solid]")?.setCustomValidity(s.badColor === void 0 ? "" : f("canvas.invalidColor")), B.disabled = !Ei(s), R.setState(s.anchor ?? "top-left", !Ei(s));
    const P = BC(s, n).map((H) => {
      if (H === "background") {
        const U = n.background ?? null, J = U === null ? f("canvas.transparentBackground") : typeof U == "string" ? U : f("paint.gradient");
        return `${f("common.background")}: ${J}`;
      }
      return `${H.includes(".") ? `${f(Ha[H.split(".")[0]].label)} ` : ""}${g(H)}: ${Br(n, H) || "–"}`;
    }), F = P.length ? f("canvas.overtaken", { fields: P.join(", ") }) : "";
    z.textContent !== F && (z.textContent = F), z.hidden = !F, v(p, !sc(s)), v(h, !sc(s));
  }
  function V() {
    _.hidden = !0, _.textContent = "", D();
  }
  const M = (P) => {
    const F = P.target, H = F instanceof HTMLInputElement ? u.get(F) : void 0;
    if (H && F instanceof HTMLInputElement) {
      (P.type === "input" || !s.texts[H]?.bad) && Qf(s, n, H, F.value, F.validity.badInput);
      const A = Sr.find((U) => H.startsWith(`${U}.`));
      if (A && P.type === "input" && (w[A] = H.split(".")[1]), A && y[A] && P.type === "input" && !F.validity.badInput)
        for (const U of hn) `${A}.${U}` !== H && C(`${A}.${U}`, F.value);
    }
    V();
  };
  a.addEventListener("input", M), a.addEventListener("change", M), a.addEventListener("reset", (P) => {
    P.preventDefault();
    const F = s.badColor !== void 0;
    s = $c(), _.hidden = !0, F && L(), b.document?.id === t.document && I(b.document), d.get("width")?.focus();
  }), a.addEventListener("submit", (P) => {
    if (P.preventDefault(), D(), !p || p.disabled || !a.reportValidity()) return;
    const F = VC(s, n);
    if (F) {
      _.textContent = f(
        F.axis === "width" ? "canvas.noSafeWidth" : "canvas.noSafeHeight",
        { total: ve(F.total), size: ve(F.size) }
      ), _.hidden = !1;
      return;
    }
    const H = s, A = Object.keys(H.texts).length > 0;
    s = $c(), V(), E(), ge("update canvas", (U) => mv(H, U.canvas), (U) => {
      const te = Ye(t) && Ut?.target.document === t.document;
      te && Ut.keep(), r?.set(t.document, HC(H, r.get(t.document))), te && (A && U instanceof Me && Go(U) && (Va = { document: t.document, message: ls(U) }), Ut = null, ut());
    }, t);
  });
  function E() {
    sc(s) ? r?.delete(t.document) : r?.set(t.document, structuredClone(s));
  }
  function I(P) {
    const F = { color: j, transparent: k }, H = n;
    n = P.canvas, hv(s, n);
    for (const [U, J] of d) {
      const te = Br(n, U);
      !s.texts[U] && (J.value !== te || J.validity.badInput) && (J.value = te);
    }
    for (const U of Sr) {
      const J = Oa(s, n, U), te = hn.some((se) => s.texts[`${U}.${se}`]);
      J === y[U] || J && (te || JSON.stringify(H[U]) === JSON.stringify(n[U])) || (y[U] = J, x[U]());
    }
    N(), !uc(F.color, j) && !a.querySelector("[data-unapplied-paint]") && L(), F.transparent !== k && O();
    const A = n.backgroundImage ?? null;
    (!uc(A, T) || !uc(o, P.assets ?? [])) && (T = A, o = P.assets ?? [], $()), D();
  }
  Ut = { target: t, form: a, follow: I, keep: E }, D(), e.append(a);
}
function Ir(e, t) {
  const n = R1(
    e,
    t,
    !["Clip and mirror", "Appearance", "Effects", "Presets", "Slots"].includes(t)
  );
  return jy.push(n.destroy), n.body;
}
const wy = [], Ce = [], jy = [];
let ho = 0;
function dc(e, t, n, o, r, s, a, i, c = !1) {
  Ce.push(Rv(e, { id: t, label: n, value: o, disabled: r, onCommit: s, className: a, clear: i, compact: c }));
}
function uc(e, t) {
  return JSON.stringify(e) === JSON.stringify(t);
}
function Ip(e, t) {
  const n = xC({ store: () => fo }, (o) => {
    ge("change font", { op: "update", id: e.id, fontFamily: o });
  });
  return wy.push(n), n.setFamily(e.fontFamily), n.setDisabled(t), n;
}
let Ap = "";
function fN(e) {
  const t = e.map((n) => n.id).join(",");
  t !== Ap && e.length === 1 && e[0]?.type === "text" && (Mo("properties"), window.matchMedia("(max-width: 720px)").matches && !Ar() && An(!0)), Ap = t;
}
function ut() {
  bi(pN);
}
function pN() {
  Ut?.keep(), Ut = null;
  for (const R of wy.splice(0)) R.destroy();
  for (const R of Ce.splice(0)) R();
  for (const R of jy.splice(0)) R();
  Ac(S.inspector), Ac(S.advancedInspector), S.inspector.replaceChildren(), S.advancedInspector.replaceChildren();
  let e = S.advancedInspector;
  const t = (R) => (e = Ir(S.advancedInspector, R), e), n = bt(), o = n.length === 1 ? n[0] ?? null : null;
  fN(n);
  const r = n.map((R) => R.id).join(",");
  if (r !== wp && (ao.clear(), wp = r), S.deleteLayer.disabled = n.length === 0 || n.some((R) => !ht(R)), S.groupLayers.disabled = n.length < 2 || n.some((R) => !ht(R)), Sa(n), S.inspector.hidden = n.length === 0, Cy(), n.length === 0) {
    const R = document.createElement("p");
    if (R.className = "empty-panel-copy", R.dataset.i18n = b.document ? "editor.setCanvasHint" : "editor.openProjectHint", R.textContent = f(b.document ? "editor.setCanvasHint" : "editor.openProjectHint"), e.append(R), b.document) {
      const B = Ir(S.advancedInspector, "Canvas");
      uN(B);
      const z = jt();
      z && Ce.push(pE(Ir(S.advancedInspector, "Guides"), (_) => {
        const D = ly(_, z);
        return D && yv(D);
      }, (_) => he(_, "error")));
    }
    return;
  }
  const s = n.some((R) => !ht(R));
  let a = 0;
  const i = (R, B, z, _ = s, D = "toolbar-action", V, M = !1) => {
    const E = document.createElement("span");
    return E.className = "inspector-button-host", E.style.display = "contents", Ce.push(ct(E, {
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
      onClick: z
    })), E;
  };
  if (o?.type === "text") {
    const R = document.createElement("label");
    R.className = "toolbar-field toolbar-font", R.append(xp("editor.fontFamily")), R.firstElementChild?.classList.add("sr-only");
    const B = Ip(o, s);
    R.append(B.root), S.inspector.append(R);
    const z = document.createElement("span");
    z.className = "toolbar-field toolbar-number", Ce.push(Tt(z, {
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
        ge("change font size", {
          op: "update",
          id: o.id,
          fontSize: Number(V)
        });
      }
    })), S.inspector.append(z);
    const _ = document.createElement("div");
    _.className = "toolbar-paint", dc(
      _,
      "text-color",
      f("editor.textColour"),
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
      }[V], I = i(E, M, () => {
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
    R.className = "selection-label", n.length === 1 ? R.textContent = o?.type ?? f("editor.layerGeneric") : (R.dataset.i18nCount = "editor.layerCount", R.dataset.count = String(n.length), R.textContent = Ke("editor.layerCount", n.length)), S.inspector.append(R);
  }
  const c = n.map((R) => R.id);
  if (S.inspector.append(
    i("editor.centreHorizontally", "ph-align-center-horizontal", () => {
      ge("centre horizontally", { op: "centerOnCanvas", ids: c, axis: "horizontal" });
    }, s, "toolbar-action toolbar-compact"),
    i("editor.centreVertically", "ph-align-center-vertical", () => {
      ge("centre vertically", { op: "centerOnCanvas", ids: c, axis: "vertical" });
    }, s, "toolbar-action toolbar-compact"),
    i("position.title", "ph-bounding-box", () => Qn(), !1, "toolbar-action position-button")
  ), c.length > 1 && S.inspector.append(i("layers.groupButton", "ph-stack", () => {
    ge("group", { op: "group", ids: c });
  })), S.inspector.append(i("editor.duplicate", "ph-copy", () => {
    rn("duplicate", c.map((R) => ({ op: "duplicate", id: R })));
  })), !o) {
    const R = document.createElement("p");
    R.className = "empty-panel-copy";
    const B = n.filter((_) => _.type === "text"), z = B.length > 1 && new Set(B.map((_) => _.fontFamily)).size > 1;
    R.dataset.i18n = z ? "properties.mixedFonts" : "editor.selectionCountHint", R.textContent = z ? f("properties.mixedFonts") : f("editor.selectionCountHint", { count: n.length }), e.append(R);
    return;
  }
  const d = Kr(o);
  if (d) {
    const R = document.createElement("p");
    R.className = "guarded-note", R.textContent = d, e.append(R);
  }
  const u = (R, B, z, _ = "number", D, V, M = !1) => {
    const E = document.createElement("div");
    E.className = "field", Ce.push(Tt(E, {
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
        const P = z(I);
        P && ge(`change ${f(R)}`, P);
      }
    })), e.append(E);
  }, p = (R, B, z, _, D, V = !1) => {
    const M = document.createElement("div");
    M.className = "field", Ce.push(Tt(M, {
      id: B,
      label: () => f(R),
      value: z,
      className: B,
      disabled: d !== null || V,
      options: _,
      onCommit: D
    })), e.append(M);
  }, h = (R, B, z, _, D) => {
    const V = document.createElement("div");
    V.className = "field paint-field", dc(
      V,
      B,
      f(R),
      z,
      d !== null,
      (M) => {
        ge(`change ${f(R)}`, _(M));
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
    R.style.display = "contents", Ce.push(ct(R, {
      id: "edit-layer-text",
      label: () => f("canvas.editText"),
      icon: "ph-pencil-simple",
      className: "wide-action edit-text-button",
      disabled: d !== null,
      onClick: () => tr(o.id)
    })), e.append(R);
    const B = fo.families.includes(o.fontFamily), z = document.createElement("div");
    z.className = "current-font-summary";
    const _ = document.createElement("strong");
    _.className = "current-font-family", _.textContent = o.fontFamily;
    const D = document.createElement("span");
    if (D.className = "current-font-face", D.textContent = `${o.fontWeight ?? 400} · ${o.fontStyle ?? "normal"} · ${o.fontSize} px`, z.append(_, D), B) {
      const A = document.createElement("span");
      A.className = "current-font-specimen";
      const U = fo.faces.find(
        (J) => J.family === o.fontFamily && J.weight === (o.fontWeight ?? 400) && J.style === (o.fontStyle ?? "normal")
      );
      if (U)
        nv(A, U);
      else {
        const J = document.createElement("span");
        J.className = "font-specimen-status", J.textContent = f("fonts.previewUnavailable"), A.append(J);
      }
      z.append(A);
    } else {
      const A = document.createElement("p");
      A.className = "current-font-status", A.dataset.i18n = "properties.fontMissing", A.textContent = f("properties.fontMissing");
      const U = document.createElement("span");
      U.style.display = "contents", Ce.push(ct(U, {
        id: "install-fonts",
        label: () => f("fonts.installFonts"),
        className: "small",
        onClick: () => {
          He("fonts", () => nr(!0), "read");
        }
      })), z.append(A, U);
    }
    e.append(z);
    const V = document.createElement("label");
    V.className = "field", V.append(xp("properties.font"));
    const M = Ip(o, d !== null);
    V.append(M.root), e.append(V), u("properties.fontSize", String(o.fontSize), (A) => ({ op: "update", id: o.id, fontSize: Number(A) })), u("properties.lineHeight", String(o.lineHeight ?? 1.2), (A) => ({ op: "update", id: o.id, lineHeight: Number(A) })), u("properties.paragraphSpacing", String(o.paragraphSpacing ?? 0), (A) => ({ op: "update", id: o.id, paragraphSpacing: Number(A) }));
    const E = ov(o.fontFamily, fo.faces);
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
      u("properties.weight", String(o.fontWeight ?? 400), (A) => ({ op: "update", id: o.id, fontWeight: Number(A) }));
    u("properties.letterSpacing", String(o.letterSpacing ?? 0), (A) => ({ op: "update", id: o.id, letterSpacing: Number(A) }));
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
    ), u("properties.strokeWidth", String(o.stroke?.width ?? 1), (A) => ({ op: "update", id: o.id, stroke: { color: o.stroke?.color ?? "#000000", width: Number(A) } })), b.project && b.document) {
      const A = Dp(b.project, b.document, o), U = document.createElement("div");
      e.append(U), Ce.push(WE(U, {
        capture: A,
        layer: o,
        drafts: Ur,
        disabled: d !== null,
        fonts: { store: () => fo },
        submit: kN,
        reload: async () => {
          const J = await It.outcome("reload runs", async () => {
            if (b.project !== A.project || b.document?.id !== A.document) throw new Error(f("runs.notSent"));
            const te = await oa(A.project, tt(A));
            if (b.project !== A.project || b.document?.id !== A.document) throw new Error(f("runs.notSent"));
            const se = De(Re(te)).find((ue) => ue.layer.id === A.layer)?.layer;
            if (!se || se.type !== "text") throw new Error(f("runs.notSent"));
            Ur.set(Cl(A), Iv(Dp(A.project, te, se))), ur(te);
          }, { reads: !0 });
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
    D.className = "field", Ce.push(Tt(D, {
      id: _,
      label: () => f(R),
      value: B,
      type: "number",
      scrub: R === "properties.opacity" ? { min: 0, max: 1, step: 0.01 } : R === "properties.width" || R === "properties.height" ? { min: 1 } : {},
      className: _,
      disabled: d !== null,
      onCommit(V) {
        const M = z(V);
        M && ge(`change ${f(R)}`, M);
      }
    })), v.append(D);
  }, y = o.transform;
  if (g("properties.x", String(y.x), (R) => Lp(o, Number(R), y.y)), g("properties.y", String(y.y), (R) => Lp(o, y.x, Number(R))), g("properties.width", String(y.width), (R) => $p(o, Number(R), y.height)), g("properties.height", String(y.height), (R) => $p(o, y.width, Number(R))), g("properties.rotation", String(y.rotation ?? 0), (R) => ({ op: "rotate", id: o.id, degrees: Number(R) })), g("properties.opacity", String(o.opacity ?? 1), (R) => ({ op: "update", id: o.id, opacity: Number(R) })), e.append(v), (o.type === "image" || o.type === "svg") && (e = t("Media"), p(
    "properties.fit",
    "layer-fit",
    o.fit ?? "fill",
    Wx.map((R) => ({ value: R, label: R })),
    (R) => {
      ge("change fit", { op: "update", id: o.id, fit: R });
    }
  ), o.type === "image")) {
    const R = F1(o), B = _1(o), z = B?.width ?? null, _ = B?.height ?? null, D = typeof z == "number" && z > 0 && typeof _ == "number" && _ > 0, V = document.createElement("p");
    V.className = "hint";
    const M = D ? "canvas.cropAvailableHint" : "canvas.cropUnavailableHint";
    V.dataset.i18n = M, V.textContent = f(M), e.append(V);
    const E = R ?? { x: 0, y: 0, width: z ?? 0, height: _ ?? 0 }, I = (A, U, J, te) => {
      u(A, String(J), (se) => te(Number(se)), "number", void 0, U, !D);
    }, P = (A) => !Number.isFinite(A.x) || !Number.isFinite(A.y) || !(A.width > 0) || !(A.height > 0) ? null : { op: "update", id: o.id, crop: A };
    I("canvas.cropX", "crop-x", E.x, (A) => P({ ...E, x: A })), I("canvas.cropY", "crop-y", E.y, (A) => P({ ...E, y: A })), I("canvas.cropWidth", "crop-width", E.width, (A) => P({ ...E, width: A })), I("canvas.cropHeight", "crop-height", E.height, (A) => P({ ...E, height: A }));
    const F = document.createElement("div");
    F.className = "field";
    const H = document.createElement("span");
    H.style.display = "contents", Ce.push(ct(H, {
      id: "clear-image-crop",
      label: () => f("canvas.clearCrop"),
      title: () => f("canvas.wholeImage"),
      className: "small crop-clear",
      disabled: d !== null || R === null,
      onClick: () => {
        ge("clear crop", { op: "update", id: o.id, crop: null });
      }
    })), F.append(H), e.append(F);
  }
  const w = kx(o);
  if (w) {
    e = t("Generated");
    const R = document.createElement("p");
    if (R.className = "hint", R.dataset.i18n = "generated.inspectorHint", R.textContent = f("generated.inspectorHint"), e.append(R), w.kind === "chart") {
      const _ = typeof w.spec.type == "string" ? w.spec.type : "bar";
      p(
        "generated.chartType",
        "generated-layer-chart-type",
        _,
        nh.map((D) => ({ value: D, label: f(cv[D]) })),
        (D) => {
          D !== _ && Xo(
            "change chart type",
            (V, M) => nf(
              V.project,
              tt(V),
              o.id,
              { chartType: D },
              Te(M)
            ),
            void 0,
            (V) => he(f("generated.regeneratedVersion", { version: V.version }))
          );
        }
      );
    }
    const B = document.createElement("div");
    B.className = "field";
    const z = document.createElement("span");
    z.style.display = "contents", Ce.push(ct(z, {
      id: "generated-layer-replace-spec",
      label: () => f("generated.replaceSpec"),
      title: () => f("generated.replaceSpecTitle"),
      className: "small",
      disabled: d !== null,
      onClick: () => {
        const _ = jt(), D = To("dialog", [o.id]);
        !_ || !D || Uv.replace(w.kind, w.spec, (V) => "spec" in V ? nb(
          "replace generated spec",
          _,
          D,
          (M, E) => nf(
            M.project,
            tt(M),
            o.id,
            { spec: V.spec },
            Te(E)
          ),
          (M) => he(f("generated.regeneratedVersion", { version: M.version }))
        ) : Promise.resolve());
      }
    })), B.append(z), e.append(B);
  }
  if (o.type === "shape") {
    e = t("Shape");
    const R = yd(o), B = o.stroke?.color ?? Bv, z = o.stroke?.width ?? Vv, _ = (A, U, J, te, se, ue) => {
      const fe = document.createElement("div");
      fe.className = "field shape-field";
      const Ee = document.createElement("span");
      Ee.dataset.i18n = A, Ee.textContent = f(A);
      const ne = document.createElement("span");
      ne.className = "shape-paint", dc(
        ne,
        U,
        f(A),
        J,
        d !== null,
        (G) => {
          ge(`change ${f(A)}`, se(G));
        },
        U,
        {
          label: f("canvas.none"),
          className: `small ${U}-none`,
          title: f("canvas.removeColor", { label: f(A).toLowerCase() }),
          disabled: !te,
          onClear: () => {
            ge(`clear ${f(A)}`, ue());
          }
        }
      ), te || (ne.title = f("canvas.noColor", { label: f(A).toLowerCase() })), fe.append(Ee, ne), e.append(fe);
    };
    _(
      "properties.fill",
      "shape-fill",
      o.fill ?? gu,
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
    ), R === "rect" && u(
      "properties.cornerRadius",
      String(Cx(o)),
      (A) => ({ op: "update", id: o.id, cornerRadius: Number(A) }),
      "number",
      void 0,
      "shape-corner-radius"
    );
    const D = (A, U) => {
      const J = ao.get(U);
      if (!J) return;
      const te = document.createElement("span");
      te.className = `control-error ${U}-note`, te.textContent = J, A.append(te);
    }, V = (A) => (U) => {
      ao.set(
        A,
        U instanceof Me ? ls(U) : String(U)
      ), ut();
    }, M = document.createElement("div");
    M.className = "field shape-field shape-path";
    const E = o.shape, I = R === "path" && typeof E.d == "string" ? E.d : "";
    Ce.push(Tt(M, {
      id: "shape-path-d",
      label: () => f("canvas.pathData"),
      type: "textarea",
      value: I,
      className: "shape-path-d",
      rows: 3,
      maxLength: 2048,
      disabled: d !== null,
      onCommit: (A) => {
        const U = A.trim();
        !U || U === I || (ao.delete("path-d"), ge("set path data", {
          op: "update",
          id: o.id,
          shape: { kind: "path", d: U }
        }, V("path-d")));
      }
    })), D(M, "path-d"), e.append(M);
    const P = document.createElement("div");
    P.className = "field shape-field shape-dash-row";
    const F = (o.stroke?.dashArray ?? []).join(", ");
    Ce.push(Tt(P, {
      id: "shape-dash",
      label: () => f("canvas.dashPattern"),
      type: "text",
      value: F,
      className: "shape-dash",
      placeholder: f("canvas.dashExample"),
      disabled: d !== null,
      onCommit: (A) => {
        const U = A.trim();
        ao.delete("dash");
        const J = U ? U.split(",").map((se) => Number(se.trim())) : [];
        if (J.some((se) => !Number.isFinite(se) || se <= 0)) {
          ao.set("dash", f("canvas.dashPositiveError")), ut();
          return;
        }
        if (J.length > of) {
          ao.set("dash", f("canvas.dashMaxError", { count: of })), ut();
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
        ge(`change ${f(A).toLowerCase()}`, { op: "update", id: o.id, stroke: ne });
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
            ge(`change ${f(U).toLowerCase()}`, {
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
  const x = z1(o), C = [...O1];
  x && !C.includes(x) && C.push(x), p("properties.clip", "clip-shape", x ?? "none", ["none", ...C].map((R) => ({ value: R, label: R })), (R) => {
    if (R === (x ?? "none")) return;
    const B = R === "none" ? null : R === "rect" ? { shape: "rect", cornerRadius: bp(o) } : { shape: R };
    ge("change clip", { op: "update", id: o.id, clip: B });
  }), x === "rect" && u(
    "properties.clipRadius",
    String(bp(o)),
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
    D.className = "field checkbox", Ce.push(Is(D, {
      id: B,
      label: () => f(R),
      checked: _,
      disabled: d !== null,
      className: B,
      onChange: (V) => {
        ge(f(R).toLowerCase(), { op: "update", id: o.id, [z]: V });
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
    ih.map((R) => ({ value: R, label: () => f(`blend.${R}`) })),
    L
  ), Ce.push(Av(e, {
    kind: "blend",
    current: N,
    disabled: d !== null,
    choose: L
  })), hN(S.advancedInspector, o, d !== null), mN(S.advancedInspector, o, d !== null), gN(S.advancedInspector, o);
  const O = document.createElement("div");
  O.className = "property-flags";
  const T = document.createElement("div");
  T.className = "field checkbox", Ce.push(Is(T, {
    id: "layer-visible",
    label: () => f("properties.visible"),
    checked: o.visible ?? !0,
    disabled: d !== null,
    onChange: (R) => {
      ge("show/hide", { op: "setVisible", id: o.id, visible: R });
    }
  }));
  const $ = document.createElement("div");
  $.className = "field checkbox", Ce.push(Is($, {
    id: "layer-locked",
    label: () => f("properties.locked"),
    checked: o.locked ?? !1,
    disabled: Kr(o, !0) !== null,
    onChange: (R) => {
      ge(R ? "lock layer" : "unlock layer", { op: "setLocked", id: o.id, locked: R });
    }
  })), O.append(T, $), e.append(O);
}
function fc(e) {
  const t = Ms.find((n) => n === e);
  return t ? f(`effects.${t}`) : e.replace(/([A-Z])/g, " $1").replace(/^./, (n) => n.toUpperCase());
}
function hN(e, t, n) {
  const o = t.effects ?? [], r = Ir(e, "Effects"), s = (p) => {
    ge("effects", { op: "update", id: t.id, effects: p });
  };
  for (const [p, h] of o.entries()) {
    const v = document.createElement("div");
    v.className = "effect-row", v.dataset.effect = h.type;
    const g = document.createElement("span");
    g.className = "effect-name", g.textContent = fc(h.type), Ms.some((j) => j === h.type) && (g.dataset.i18n = `effects.${h.type}`), v.append(g);
    const y = Rx(h);
    y.length > 1 && v.classList.add("multi");
    const w = (j) => {
      const k = document.createElement("span");
      k.className = "effect-input-host";
      const N = `effect-${t.id}-${p}-${j.name}`;
      return Ce.push(Tt(k, {
        id: N,
        label: () => `${fc(h.type)} ${j.name === "degrees" ? f("effects.degrees") : h.type === "invert" && j.name === "amount" ? f("effects.amount") : j.name}`,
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
      return T.style.display = "contents", Ce.push(ct(T, {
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
      C("small effect-up", f("effects.moveUp", { effect: h.type }), "ph-arrow-up", n || p === 0, () => x(p - 1)),
      C("small effect-down", f("effects.moveDown", { effect: h.type }), "ph-arrow-down", n || p === o.length - 1, () => x(p + 1)),
      C("small effect-remove", f("effects.remove"), "ph-trash", n, () => s(o.filter((j, k) => k !== p)))
    ), r.append(v);
  }
  const a = document.createElement("div");
  a.className = "effect-add-row";
  const i = (p) => s([...o, Dx(p)]);
  let c = Ms[0] ?? "brightness";
  const d = document.createElement("span");
  Ce.push(Tt(d, {
    id: `effect-chooser-${t.id}`,
    label: () => f("effects.choose"),
    value: c,
    className: "effect-chooser",
    disabled: n,
    options: Ms.map((p) => ({ value: p, label: () => fc(p) })),
    onCommit: (p) => {
      c = p;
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
      p && (c = p.value), i(c);
    }
  })), a.append(d, u), r.append(a), Ce.push(Av(r, { kind: "effects", disabled: n, choose: i }));
}
function mN(e, t, n) {
  const o = Ir(e, "Presets");
  if (b.presets.length === 0) {
    const a = document.createElement("p");
    a.className = "hint", a.dataset.i18n = "presets.none", a.textContent = f("presets.none"), o.append(a);
  }
  for (const a of b.presets) {
    const i = document.createElement("div");
    i.className = "preset-row";
    const c = document.createElement("span");
    c.className = "effect-name", c.textContent = a.name, a.description && (c.title = a.description), i.append(c);
    const d = document.createElement("span");
    d.style.display = "contents", Ce.push(ct(d, {
      id: `preset-apply-${++ho}`,
      label: () => f("common.apply"),
      className: "small",
      disabled: n,
      onClick: () => {
        ge(`apply ${a.name}`, {
          op: "applyPreset",
          id: t.id,
          preset: a.name
        });
      }
    })), i.append(d);
    const u = document.createElement("span");
    u.style.display = "contents", Ce.push(ct(u, {
      id: `preset-remove-${++ho}`,
      label: () => f("common.delete"),
      className: "small",
      onClick: () => {
        ge(`delete ${a.name}`, {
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
    label: () => f("presets.saveStyle"),
    onClick: () => {
      const a = To("dialog", [t.id]);
      pa("presets.saveTitle", "presets.name", "presets.saveButton", (i) => {
        Ro(a, () => {
          ge(`define ${i}`, {
            op: "definePreset",
            preset: { name: i, properties: dw(t) }
          });
        });
      });
    }
  })), r.append(s), o.append(r);
}
function gN(e, t) {
  const n = Ir(e, "Slots");
  for (const i of b.slots) {
    const c = document.createElement("div");
    c.className = "slot-row";
    const d = document.createElement("span");
    d.className = "effect-name", d.textContent = `${i.name}${i.required ? " *" : ""}`, d.title = i.description ?? `${i.kind ?? "text"} → ${i.layer}`, i.layer === t.id && d.classList.add("slot-on-this-layer"), c.append(d);
    const u = document.createElement("span");
    u.style.display = "contents", Ce.push(ct(u, {
      id: `slot-edit-${++ho}`,
      label: () => f("common.edit"),
      className: "small slot-edit",
      title: () => f("slots.editHint", { name: i.name }),
      onMount(h) {
        h.dataset.slot = i.name, h.dataset.slotName = i.name;
      },
      onClick: () => vN(c, i)
    })), c.append(u);
    const p = document.createElement("span");
    p.style.display = "contents", Ce.push(ct(p, {
      id: `slot-remove-${++ho}`,
      label: () => f("common.remove"),
      className: "small",
      onClick: () => {
        ge(`remove slot ${i.name}`, {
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
  s.style.display = "contents", Ce.push(Tt(s, {
    id: `slot-kind-${++ho}`,
    label: () => f("slots.kind"),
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
    label: () => f("slots.offer"),
    onClick: () => {
      const i = To("dialog", [t.id]), c = r;
      pa("slots.createTitle", "slots.name", "slots.createButton", (d) => {
        Ro(i, () => {
          ge(`offer ${d}`, {
            op: "defineSlot",
            slot: { name: d, layer: t.id, kind: c }
          });
        });
      });
    }
  })), o.append(s, a), n.append(o);
}
function vN(e, t) {
  e.replaceChildren();
  const n = document.createElement("span"), o = document.createElement("span"), r = document.createElement("span"), s = document.createElement("span"), a = document.createElement("span");
  for (const d of [n, o, r, s, a]) d.style.display = "contents";
  e.append(n, o, r, s, a);
  const i = ++ho;
  Ce.push(Tt(n, {
    id: `slot-edit-name-${i}`,
    label: () => f("slots.name"),
    value: t.name,
    className: "slot-edit-name",
    onCommit: () => {
    }
  })), Ce.push(Tt(o, {
    id: `slot-edit-kind-${i}`,
    label: () => f("slots.kind"),
    value: t.kind ?? "text",
    className: "slot-edit-kind",
    options: ["text", "image", "color"].map((d) => ({ value: d, label: d })),
    onCommit: () => {
    }
  })), Ce.push(Tt(r, {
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
      ut();
      return;
    }
    const u = e.querySelector(".slot-edit-name")?.value.trim() ?? "";
    u && ge(`update slot ${t.name}`, {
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
    label: () => f("common.save"),
    className: "small slot-edit-save",
    onClick: () => c(!0)
  })), Ce.push(ct(a, {
    id: `slot-edit-cancel-${i}`,
    label: () => f("common.cancel"),
    className: "small",
    onClick: () => c(!1)
  })), e.addEventListener("keydown", (d) => {
    d.key === "Enter" && (d.preventDefault(), c(!0)), d.key === "Escape" && (d.preventDefault(), d.stopPropagation(), c(!1));
  }), e.querySelector(".slot-edit-name")?.focus();
}
let td = 0;
async function yN() {
  if (!b.project) return;
  const e = ++td, t = await Ix(b.project);
  e === td && (vn = t, pr(), At(), ty());
}
function Lp(e, t, n) {
  const o = t - e.transform.x, r = n - e.transform.y;
  return o === 0 && r === 0 ? null : { op: "move", id: e.id, dx: o, dy: r };
}
function $p(e, t, n) {
  return t === e.transform.width && n === e.transform.height ? null : { op: "resize", id: e.id, width: t, height: n };
}
function bN(e) {
  if (!("id" in e) || e.op !== "update") return null;
  const t = e.id;
  if (typeof t != "string") return null;
  const n = Object.keys(e).filter((o) => o !== "op" && o !== "id" && o !== "expectedVersion").sort();
  return n.length > 0 ? `update:${t}:${n.join(",")}` : null;
}
const on = /* @__PURE__ */ new Set(), Xr = /* @__PURE__ */ new Set(), ii = /* @__PURE__ */ new WeakMap();
function $t(e) {
  let t = ii.get(e);
  return t || (t = structuredClone(e), ph(t, Mt(e)), ii.set(e, t), ii.set(t, t)), t;
}
window.addEventListener("beforeunload", (e) => {
  It.writing && e.preventDefault();
});
function Jr(e, { ids: t, content: n }) {
  if (!t) return /* @__PURE__ */ new Map([["page", Mt(e) ?? String(Te(e))]]);
  const o = new Map(De(Re(e)).map((a) => [a.layer.id, a])), r = /* @__PURE__ */ new Map(), s = (a) => (r.has(a) || r.set(a, [...o.values()].filter((i) => (i.parent ?? null) === a).map((i) => i.layer.id).join()), r.get(a));
  return new Map(t.map((a) => {
    const i = [], c = o.get(a);
    n && c && i.push(c.layer, s(c.parent ?? null), e.canvas.width, e.canvas.height);
    for (let d = c; d; d = o.get(d.parent ?? "")) {
      const { id: u, transform: p, visible: h, locked: v, protected: g, readOnly: y } = d.layer;
      i.push([u, p, h, v, g, y]);
    }
    return [a, i.length ? JSON.stringify(i) : ""];
  }));
}
function ya(e, t = null, n = !1) {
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
function Sy() {
  return [...[...on].map(({ basis: e }) => e), ...Xr, b.drag?.basis, yt?.basis].filter((e) => e != null);
}
function ky(e, t) {
  if (e.id === t.id)
    for (const n of Sy()) {
      if (n.broken || n.target.project !== b.project || n.target.document !== t.id) continue;
      const o = Jr(e, n), r = Jr(t, n);
      for (const s of n.seen.keys()) n.seen.get(s) === o.get(s) && n.seen.set(s, r.get(s));
      n.checked = null;
    }
}
const tn = /* @__PURE__ */ new Map();
let bo = null;
function To(e, t = b.selection) {
  const n = tn.get(e);
  n && Xr.delete(n), tn.delete(e);
  const o = ya(jt(), [...t], !0);
  return o && (tn.set(e, o), Xr.add(o)), o;
}
function Ro(e, t, n = "content") {
  if (!e) return !1;
  const o = b.document && Ye(e.target) ? $t(b.document) : null, r = o && Jr(o, e);
  if (!(o && r && (n === "page" || (n === "layers" ? [...r.values()].every(Boolean) : ps(e, o)))))
    return nd(e), Nt("command", new Me(o ? "versionConflict" : b.project === e.target.project ? "editNotSentPage" : "editNotSent", "not done", null)), !1;
  const a = bo;
  bo = e;
  try {
    t();
  } finally {
    bo = a;
  }
  return !0;
}
function nd(e) {
  e === tn.get("dialog") || e === tn.get("rename") || !b.document || !Ye(e.target) || Object.assign(e, { seen: Jr($t(b.document), e), broken: !1, checked: null });
}
function Cy() {
  if (Vo.pressed()) return;
  const e = bt(), t = tn.get("tools");
  if (!e.length) {
    t && Xr.delete(t), tn.delete("tools"), Vo.set([], !1);
    return;
  }
  const n = t && t.ids?.join() === b.selection.join() && Ye(t.target);
  Vo.set(Du(e, n ? t : To("tools")), e.some((o) => !!o.protected));
}
let Er = null;
async function od(e, t, n) {
  Er = e && { from: e, version: t.version, revision: t.revision ?? null };
  try {
    await n();
  } finally {
    Er = null;
  }
}
function ba(e) {
  return e.operations.some(({ op: t }) => t === "move" || t === "resize" || t === "rotate");
}
function rd(e) {
  if (on.delete(e), e.dropped = !0, !ba(e) || !e.basis) return;
  const t = new Map(b.document && Ye(e.target) ? De(Re(b.document)).map(({ layer: r, parent: s }) => [r.id, s]) : []), n = (r, s) => {
    for (let a = r; a; a = t.get(a)) if (a === s) return !0;
    return !1;
  }, o = [...on];
  for (const r of Sy()) {
    if (r.broken || r.target.project !== e.target.project || r.target.document !== e.target.document) continue;
    const s = o.find((a) => a.basis === r);
    (s?.layers ?? r.ids ?? []).some((a) => e.layers.some((i) => n(a, i) || n(i, a))) && (r.broken = !0, s && rd(s));
  }
}
function Pu(e) {
  const t = [...on].filter((o) => o.target.project === b.project && o.target.document === e.id && ba(o));
  if (!t.length && !ii.has(e)) return !1;
  const n = new Map(De(Re(e)).map(({ layer: o }) => [o.id, o]));
  for (const { layer: o } of De(Re($t(e)))) {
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
function Zr(e, t, n = ya(e)) {
  const o = { target: e, operations: t, layers: xN(t), basis: n, dropped: !1, started: ++Ov, selection: b.selection, opened: bo };
  return on.add(o), b.document && Ye(e) && ba(o) && Pu(b.document) && (it(), rs() && Sa(bt())), o;
}
function xN(e) {
  return [...new Set(e.flatMap((t) => {
    const { id: n, ids: o } = t;
    return [n, ...Array.isArray(o) ? o : []].filter((r) => typeof r == "string");
  }))];
}
async function wN(e, t) {
  const n = on.has(e) && ba(e);
  if (rd(e), !b.document || !Ye(e.target) || (n && (Wt(), Pu(b.document), At(), it(), b.drag && (b.drag.previewActive = !1), Ly()), ut(), Go(t) && !(t instanceof Me && ["versionConflict", "saveUncertain"].includes(t.code)))) return;
  let o;
  try {
    o = await Ey(e.target);
  } catch {
    return;
  }
  if (t instanceof Wi) {
    t.pageRead = !0;
    for (const r of [...on])
      r.target.project === e.target.project && r.target.document === e.target.document && r.basis && !ps(r.basis, o) && rd(r);
  }
}
async function Ey(e) {
  const t = await oa(e.project, tt(e));
  return Ye(e) && ur(t), $t(t);
}
async function jN(e, t, n = () => !0) {
  if (e.dropped) throw new Me("editDropped", "an edit before this one was not saved", null);
  const { target: o, basis: r } = e, s = !!r?.ids;
  let a, i;
  try {
    i = $t(H1(o));
    const c = (d) => {
      if (!r) throw new Me("editNotSentPage", "edit not sent", null);
      if (!ps(r, d) || !n(d)) throw new Me(s ? "layersChanged" : "versionConflict", "edit not made", null);
    };
    c(i);
    for (let d = 2; ; d--)
      try {
        a = await t(o, i);
        break;
      } catch (u) {
        if (!s || d === 0 || !(u instanceof Me && u.code === "versionConflict")) throw u;
        i = await Ey(o), c(i);
      }
  } catch (c) {
    throw await wN(e, c), c;
  }
  if (on.delete(e), a.created?.length && Ye(o) && SN(e) && (b.selection = Ny = a.created), !a.document) await od(i, a, () => St());
  else if (Ye(o)) {
    const { document: c } = a;
    await od(i, a, async () => ur(c));
  }
  return a;
}
let Ny = null;
function SN(e) {
  if (Vo.pressed() || Rt.isOpen() || rs() || Bo.isOpen() || b.editingText) return !1;
  if (b.selection === Ny) return !0;
  const t = new Set(De(b.document ? Re(b.document) : []).map(({ layer: n }) => n.id));
  return b.selection.join() === e.selection.filter((n) => t.has(n)).join();
}
async function xa(e, t, n, { key: o = null, needs: r, done: s, onRefusal: a, silent: i = !1 } = {}) {
  let c = !1;
  return await It.enqueue({
    label: e,
    coalesceKey: o,
    run: async () => {
      const d = await jN(t, n, r);
      c = !0, (s || !Us || t.started > zv) && (Us = !1, s ? s(d) : he(f("status.editDone", { version: d.version })));
    },
    onError: (d) => {
      !(t.dropped && d instanceof Me && d.code === "editDropped") && !i && Nt(e, d), t.opened && nd(t.opened);
      const p = tn.get("tools");
      p && !Vo.pressed() && t.layers.some((h) => p.ids?.includes(h)) && nd(p), a?.(d);
    },
    onSuperseded: () => {
      on.delete(t);
    }
  }), c;
}
function Dp(e, t, n) {
  return { project: e, document: t.id, layer: n.id, version: Te(t), revision: Mt($t(t)) ?? void 0, text: n.text, runs: n.runs ?? [] };
}
async function kN(e) {
  const t = HE(e);
  if (!t) return { status: "applied" };
  let n = !1;
  const o = await It.outcome("apply runs", async () => {
    const r = e.capture;
    if (b.project !== r.project || b.document?.id !== r.document) throw new Error(f("runs.notSent"));
    const s = De(Re(b.document)).find((d) => d.layer.id === r.layer)?.layer;
    if (!s || Kr(s)) throw new Error(f("runs.notSent"));
    const a = $t(b.document), i = await sr(r.project, tt(r), t, r.version, !1, r.revision ?? null);
    n = !0;
    const c = i.document ?? await oa(r.project, tt(r));
    if (b.project !== r.project || b.document?.id !== r.document) throw new Error(f("runs.notSent"));
    Ur.delete(Cl(r)), ky(a, c), ur(c), he(f("status.editDone", { version: i.version }));
  });
  return o.status === "applied" ? { status: "applied" } : (Nt("apply runs", o.error), { status: n ? "committed" : o.error instanceof Me ? "refused" : "unknown", error: n ? f("runs.committed") : o.error instanceof Me ? ls(o.error) : `${f("runs.failed")} ${String(o.error)}` });
}
async function ge(e, t, n, o = jt(), r) {
  if (!o) return;
  const s = typeof t == "function";
  await xa(
    e,
    Zr(o, s ? [] : [t], r),
    async (a, i) => {
      const c = s ? t(i) : t;
      return c ? sr(a.project, tt(a), c, Te(i), !1, Mt(i)) : { version: Te(i), revision: Mt(i) ?? void 0 };
    },
    { key: s || r ? null : bN(t), onRefusal: n }
  );
}
async function CN(e, t) {
  await rn(e, t);
}
async function rn(e, t, n = jt(), o, r) {
  !n || t.length === 0 || await xa(
    e,
    Zr(n, t, o),
    (s, a) => Sh(s.project, tt(s), e, t, Te(a), Mt(a)),
    { needs: r }
  );
}
function Py(e) {
  const t = kl(e.map(({ layer: o, x: r, y: s, width: a, height: i }) => ({ x: r, y: s, width: a, height: i, rotation: o.transform.rotation ?? 0 }))), n = e.length === 1 ? e[0] : null;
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
function pc(e, t, n, o) {
  if (e.button !== 0 || (e.preventDefault(), !b.document || S.canvas.getBoundingClientRect().width === 0) || b.drag && b.drag.pointerId !== e.pointerId || n === "resize" && !Yc()) return;
  Qo();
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
    basis: ya(jt(), t.map(({ layer: a }) => a.id)),
    generation: ++vu,
    shift: e.shiftKey,
    alt: e.altKey,
    epoch: 0,
    moved: !1,
    pointer: { x: e.clientX, y: e.clientY },
    start: { left: s.left, top: s.top, scale: Mu() },
    free: e.ctrlKey || e.metaKey,
    marks: [],
    turn: 0,
    ...Py(t),
    preserveSelectionScale: n === "resize" && t.length === 1 && t[0]?.layer.type === "text"
  }, !EN(b.drag)) {
    bn !== null && Wt(), sd(b.drag);
    const a = Bt;
    !b.drag.previewActive && a && a.pending.then(() => {
      b.drag && Bt === a && sd(b.drag);
    });
  }
  try {
    r.setPointerCapture?.(e.pointerId);
  } catch {
    e.isTrusted && Gt();
  }
}
function EN(e) {
  return e.mode !== "move" || !b.document || qs === null || bn !== Te(b.document) ? !1 : (e.adoptedDelta = qs, e.previewActive = !0, Rl(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0), !0);
}
function Tu(e) {
  return !b.project || !b.document ? null : `${b.project}:${Nn}:${[...e].sort().join(",")}`;
}
function Ty() {
  const e = Bt;
  if (Bt = null, !!e) {
    e.baseUrl && !_o.includes(e.baseUrl) && URL.revokeObjectURL(e.baseUrl), e.selectionUrl && !_o.includes(e.selectionUrl) && URL.revokeObjectURL(e.selectionUrl);
    for (const t of e.items ?? []) _o.includes(t.url) || URL.revokeObjectURL(t.url);
  }
}
async function Ru(e) {
  const t = Tu(e);
  if (!t || !b.project || !b.document) return;
  if (Bt?.key === t) return Bt.pending;
  Ty();
  const n = b.project, o = Te(b.document), r = fr(), s = {
    key: t,
    pending: Promise.resolve()
  };
  return Bt = s, s.pending = Promise.all([
    mi(Ko(n, o, r, { exclude: e, encode: "fast" })),
    mi(Ko(n, o, r, { only: e, encode: "fast" }))
  ]).then(([a, i]) => {
    if (Bt !== s) {
      URL.revokeObjectURL(a), URL.revokeObjectURL(i);
      return;
    }
    s.baseUrl = a, s.selectionUrl = i;
  }).catch(() => {
    Bt === s && (Bt = null);
  }), s.pending;
}
function sd(e) {
  if (e.mode === "resize") {
    Li(e);
    return;
  }
  const t = Bt;
  if (e.previewActive || t?.key !== Tu(e.ids) || !t.baseUrl || !t.selectionUrl) return;
  const n = document.createElement("img");
  n.id = "drag-preview-base", n.className = "drag-preview-image", n.alt = "", n.src = t.baseUrl;
  const o = document.createElement("img");
  o.id = "drag-preview-selection", o.className = "drag-preview-image drag-preview-selection", o.alt = "", o.src = t.selectionUrl, S.overlay.before(n, o), S.canvasImage.classList.add("drag-preview-hidden"), _o = [t.baseUrl, t.selectionUrl], e.previewActive = !0, Rl(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
}
function Wt() {
  document.getElementById("drag-preview-base")?.remove(), document.getElementById("drag-preview-selection")?.remove(), document.querySelectorAll("[data-resize-preview-item]").forEach((e) => e.remove()), S.canvasImage.classList.remove("drag-preview-hidden");
  for (const e of _o) URL.revokeObjectURL(e);
  _o = [], bn = null, qs = null, Ty();
}
function Js(e) {
  return e.handle?.length === 2 && e.origins.length === 1 && e.origins[0]?.layer.type === "image" ? !e.shift : e.shift;
}
function Pl(e) {
  return !e.cancelled && e.generation === vu && Ye(e) && b.document !== null && e.basis !== null && ps(e.basis, $t(b.document));
}
function Zs(e) {
  e.capture.hasPointerCapture?.(e.pointerId) && e.capture.releasePointerCapture(e.pointerId);
}
function Qo() {
  const e = b.drag?.mode === "resize" ? b.drag : yt;
  e && (e.cancelled = !0, vu += 1, b.drag === e && (b.drag = null), yt = null, Zs(e), Wt(), delete S.canvas.dataset.resizePreview, it());
}
function Gt() {
  const e = b.drag;
  if (!e || e.mode === "resize") return Qo();
  e.cancelled = !0, b.drag = null, Zs(e), e.adoptedDelta ? Rl(e, 0, 0) : Wt(), it();
}
function Ry(e, t, n) {
  const o = Xk(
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
function My(e, t) {
  return e.origins.map((n) => ({ origin: n, next: e.origins.length === 1 ? t : Gg(
    { x: n.absoluteX, y: n.absoluteY, width: n.width, height: n.height },
    e.bounds,
    t,
    !0
  ) }));
}
function NN(e, t) {
  const n = e.origins[0];
  if (e.origins.length !== 1 || n?.layer.type !== "text" || Js(e) || e.handle !== "e" && e.handle !== "w" || t.width === e.bounds.width || e.measurement?.width === t.width && e.measurement.epoch === e.epoch) return;
  const o = { width: t.width, epoch: e.epoch, pending: Promise.resolve(), height: void 0 };
  e.measurement = o, o.pending = wh(e.project, n.id, t.width).then((r) => {
    if (!Pl(e) || e.measurement !== o || e.epoch !== o.epoch || Js(e)) return;
    const s = Math.max(1, Math.ceil(r.height));
    Number.isFinite(s) && (o.height = s, b.drag === e && Tl(e));
  }).catch(() => {
  });
}
function Ts(e) {
  (e.previewActive || bn !== null || document.querySelector(".drag-preview-image")) && Wt(), e.previewActive = !1, S.canvas.dataset.resizePreview = "handles-only";
}
function Li(e) {
  if (!b.document || e.cancelled || !Pl(e)) return;
  const t = e.next, n = Jk(b.document, e.ids), o = t ? My(e, t) : [], r = o.some(({ origin: u, next: p }) => [
    { x: u.absoluteX, y: u.absoluteY, width: u.width, height: u.height },
    p
  ].some((h) => {
    const v = cu({ ...h, rotation: u.rotation });
    return v.x < 0 || v.y < 0 || v.x + v.width > b.document.canvas.width || v.y + v.height > b.document.canvas.height;
  })), s = S.canvasImage.getBoundingClientRect(), a = s.width === b.document.canvas.width && s.height === b.document.canvas.height, i = [...on].some((u) => Ye(u.target) && ba(u));
  if (!t || !n || r || !a || i) {
    Ts(e);
    return;
  }
  const c = Bt;
  if (!c || c.key !== Tu(e.ids) || !c.baseUrl) {
    Ts(e), Ru(e.ids).then(() => {
      b.drag === e && Li(e);
    });
    return;
  }
  if (!c.items) {
    Ts(e), c.itemsPending ??= (async () => {
      const u = [];
      try {
        for (const p of n) u.push({ id: p.id, url: await mi(Ko(e.project, e.version, fr(), { only: [p.id], encode: "fast" })) });
        if (Bt !== c) {
          for (const p of u) URL.revokeObjectURL(p.url);
          return;
        }
        c.items = u, b.drag === e && Li(e);
      } catch {
        for (const p of u) URL.revokeObjectURL(p.url);
      }
    })();
    return;
  }
  const d = c.items.map((u) => {
    const p = o.find(({ origin: h }) => h.id === u.id);
    return Zk(
      p.origin.layer,
      { x: p.origin.absoluteX, y: p.origin.absoluteY, width: p.origin.width, height: p.origin.height },
      p.next
    );
  });
  if (d.some((u) => !u)) {
    Ts(e);
    return;
  }
  if (!e.previewActive) {
    const u = document.createElement("img");
    u.id = "drag-preview-base", u.className = "drag-preview-image", u.alt = "", u.src = c.baseUrl, u.style.objectFit = "contain", S.overlay.before(u);
    for (const p of c.items) {
      const h = document.createElement("img");
      h.className = "drag-preview-image drag-preview-selection", h.dataset.resizePreviewItem = p.id, h.alt = "", h.src = p.url, h.style.objectFit = "contain", S.overlay.before(h);
    }
    S.canvasImage.classList.add("drag-preview-hidden"), _o = [c.baseUrl, ...c.items.map((p) => p.url)], e.previewActive = !0;
  }
  for (let u = 0; u < c.items.length; u += 1) {
    const p = document.querySelector(`[data-resize-preview-item="${CSS.escape(c.items[u].id)}"]`), h = d[u];
    p.style.transformOrigin = "0 0", p.style.transform = `matrix(${h[0]},${h[1]},${h[2]},${h[3]},${h[4] * s.width / b.document.canvas.width},${h[5] * s.height / b.document.canvas.height})`;
  }
  S.canvas.dataset.resizePreview = "items";
}
function Tl(e) {
  if (!Pl(e)) {
    Iu(e);
    return;
  }
  const t = Ry(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
  if (e.invalid = t === null, e.next = t ?? void 0, !t) {
    Ts(e);
    return;
  }
  NN(e, t);
  const n = S.overlay.querySelector(".handle-box");
  n && b.document && (n.style.left = `${t.x / b.document.canvas.width * 100}%`, n.style.top = `${t.y / b.document.canvas.height * 100}%`, n.style.width = `${t.width / b.document.canvas.width * 100}%`, n.style.height = `${t.height / b.document.canvas.height * 100}%`), Li(e);
}
function Rl(e, t, n) {
  if (e.mode === "resize") {
    Tl(e);
    return;
  }
  if (!b.document || !e.previewActive) return;
  const o = document.getElementById("drag-preview-selection");
  if (!o) return;
  const r = b.document.canvas;
  o.style.transformOrigin = "0 0", e.mode === "move" ? o.style.transform = `translate(${((e.adoptedDelta?.x ?? 0) + t) / r.width * 100}%, ${((e.adoptedDelta?.y ?? 0) + n) / r.height * 100}%)` : (o.style.transformOrigin = `${(e.bounds.x + e.bounds.width / 2) / r.width * 100}% ${(e.bounds.y + e.bounds.height / 2) / r.height * 100}%`, o.style.transform = `rotate(${e.turn}deg)`);
}
function Mu() {
  const e = S.canvas.getBoundingClientRect();
  return b.document && e.width !== 0 ? b.document.canvas.width / e.width : 1;
}
function Iy(e) {
  const t = b.drag;
  if (!t) return !1;
  const n = e.type === "keydown";
  if (e.key === "Escape")
    return n && (e.preventDefault(), Gt()), !0;
  if (e.key === "Control" || e.key === "Meta") {
    const o = n || e.ctrlKey || e.metaKey;
    return o !== t.free && (t.free = o, Qr(t)), !0;
  }
  return e.key !== "Shift" && e.key !== "Alt" ? !1 : (Ay(t, e.key === "Shift" ? n : e.shiftKey, e.key === "Alt" ? n : e.altKey), Qr(t), !0);
}
function Ay(e, t, n) {
  e.shift === t && e.alt === n || (e.shift = t, e.alt = n, e.epoch += 1, e.measurement = void 0);
}
function PN() {
  const e = er(), t = fs(), n = S.canvas.getBoundingClientRect(), o = Mu(), r = Math.floor((e.left + t.left - n.left) * o), s = Math.floor((e.top + t.top - n.top) * o);
  return {
    x: r,
    y: s,
    width: Math.ceil((e.left + e.width - t.right - n.left) * o) - r,
    height: Math.ceil((e.top + e.height - t.bottom - n.top) * o) - s
  };
}
function Op(e) {
  const { snap: t, guides: n, margins: o } = rr();
  if (!b.document || e.free || !t || e.mode === "resize" && e.origins.some(({ rotation: i }) => i % 360 !== 0)) return null;
  const r = wu(b.document), s = PN(), a = `${Nn}:${n}:${o}:${Object.values(s).join()}:${r === b.document.canvas ? "" : JSON.stringify(r.guides)}`;
  return e.snap?.key !== a && (e.snap = { key: a, lines: xv({ canvas: r, layers: Re(b.document), moving: new Set(e.ids), guides: n, margins: o, view: s }) }), e.snap.lines;
}
function zp({ marks: e, ids: t }) {
  return (n) => {
    if (!e.length) return !0;
    const o = xv({ canvas: n.canvas, layers: Re(n), moving: new Set(t), guides: !0, margins: !0 });
    return e.every((r) => mE(o, r));
  };
}
function TN(e) {
  if (!b.document || !Ye(e)) return !1;
  const t = De(Re(b.document)), n = e.ids.flatMap((o) => {
    const r = t.find(({ layer: u }) => u.id === o), s = r ? Nu(t, r.parent) : null;
    if (!r || !s || !ht(r.layer)) return [];
    const { x: a, y: i, width: c, height: d } = r.layer.transform;
    return [{ layer: r.layer, x: a + s.x, y: i + s.y, width: c, height: d }];
  });
  return n.length !== e.ids.length ? !1 : (Object.assign(e, Py(n)), !0);
}
function Iu(e) {
  const t = e.cancelled || e.basis?.broken || !Ye(e);
  b.drag ? Gt() : Qo(), !t && (Fv(), he(f("status.layersChanged"), "error"));
}
function Ly() {
  const e = b.drag ?? yt;
  if (!(!e || !b.document)) {
    if (!e.basis || !ps(e.basis, $t(b.document)) || !TN(e)) {
      Iu(e);
      return;
    }
    if (e.version = Te(b.document), e.snap = void 0, b.drag !== e) return Tl(e);
    !e.previewActive && e.mode !== "resize" && Ru(e.ids).then(() => {
      b.drag === e && sd(e);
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
      return s.className = `smart-guide ${o}`, s.dataset.position = String(r), s.dataset.paper = zx(t.background) ? "dark" : "light", s.style[o === "vertical" ? "left" : "top"] = xh(t, { axis: o, position: r }), s;
    }) }, S.overlay.append(...js.nodes);
  }
}
function Qr(e, t) {
  if (!b.document || (t && (e.pointer = { x: t.clientX, y: t.clientY }, e.free = t.ctrlKey || t.metaKey, e.mode === "resize" && Ay(e, t.shiftKey, t.altKey)), !e.moved && Math.hypot(e.pointer.x - e.startX, e.pointer.y - e.startY) <= hE)) return;
  const n = S.canvas.getBoundingClientRect();
  if (n.width === 0) return;
  e.moved = !0;
  const o = Mu(), { start: r } = e, s = (d, u, p, h) => o === r.scale ? (d - u - (p - h)) * o : (d - p) * o - (u - h) * r.scale;
  let a = s(e.pointer.x, e.startX, n.left, r.left), i = s(e.pointer.y, e.startY, n.top, r.top);
  if (e.marks = [], e.mode === "move")
    ({ dx: a, dy: i, marks: e.marks } = gE(e.box, a, i, Op(e), rp * o));
  else if (e.mode === "resize") {
    const d = Op(e);
    d && ({ dx: a, dy: i, marks: e.marks } = vE(e.box, e.handle ?? "se", a, i, { ratio: Js(e), centre: e.alt }, d, rp * o));
  } else {
    const d = { x: e.bounds.x + e.bounds.width / 2, y: e.bounds.y + e.bounds.height / 2 }, u = { x: (e.startX - r.left) * r.scale - d.x, y: (e.startY - r.top) * r.scale - d.y };
    e.turn = (Math.atan2(u.y + i, u.x + a) - Math.atan2(u.y, u.x)) * 180 / Math.PI;
  }
  if (e.lastDelta = { x: a, y: i }, Rl(e, a, i), e.mode === "resize") {
    if (b.drag !== e) return;
    e.marks = e.next ? yE(e.next, e.marks) : [];
  }
  $y(e.marks);
  const c = S.overlay.querySelector(".handle-box");
  c && (e.mode === "move" ? (c.style.left = `${(e.bounds.x + a) / b.document.canvas.width * 100}%`, c.style.top = `${(e.bounds.y + i) / b.document.canvas.height * 100}%`) : e.mode === "rotate" && (c.style.transform = `rotate(${(e.origins.length === 1 ? e.origins[0].rotation : 0) + e.turn}deg)`));
}
function Dy(e) {
  if (!b.document || e.length < 2) return [...e];
  const t = new Map(De(Re(b.document)).map(({ layer: n, parent: o }) => [n.id, o]));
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
    if (t.lastDelta ??= { x: 0, y: 0 }, Tl(t), b.drag = null, yt = t, Zs(t), await t.measurement?.pending, yt !== t) return;
    if (!Pl(t)) {
      Iu(t);
      return;
    }
    if (t.invalid) {
      Qo();
      return;
    }
    const s = Ry(t, t.lastDelta.x, t.lastDelta.y);
    if (!s) {
      Qo();
      return;
    }
    if (s.x === t.bounds.x && s.y === t.bounds.y && s.width === t.bounds.width && s.height === t.bounds.height) {
      yt = null, Wt(), it();
      return;
    }
    const a = [];
    for (const { origin: i, next: c } of My(t, s)) {
      const d = c.x - i.absoluteX, u = c.y - i.absoluteY;
      (d !== 0 || u !== 0) && a.push({ op: "move", id: i.id, dx: d, dy: u }), (c.width !== i.width || c.height !== i.height) && a.push({ op: "resize", id: i.id, width: c.width, height: c.height });
    }
    if (yt = null, !a.length) {
      Wt(), it();
      return;
    }
    bn = t.previewActive ? t.version + 1 : null, qs = null, await rn("resize selection", a, t, t.basis, zp(t)), delete S.canvas.dataset.resizePreview;
    return;
  }
  b.drag = null, Zs(t);
  const { x: n, y: o } = t.lastDelta ?? { x: 0, y: 0 }, r = t.mode === "move" ? n === 0 && o === 0 ? [] : Dy(t.ids).map((s) => ({ op: "move", id: s, dx: n, dy: o })) : t.turn ? t.origins.map((s) => ({ op: "rotate", id: s.id, degrees: Math.round((s.rotation + t.turn) * 10) / 10 })) : [];
  if (!r.length) {
    bn === null && Wt();
    return;
  }
  bn = Te(b.document) + 1, qs = t.mode === "move" ? { x: (t.adoptedDelta?.x ?? 0) + n, y: (t.adoptedDelta?.y ?? 0) + o } : null, rn(t.mode === "move" ? "move selection" : "rotate selection", r, t, t.basis, zp(t));
});
window.addEventListener("pointercancel", (e) => {
  b.drag?.pointerId === e.pointerId && Gt();
});
window.addEventListener("lostpointercapture", (e) => {
  b.drag?.pointerId === e.pointerId && Gt();
}, !0);
window.addEventListener("blur", Gt);
function wa() {
  if (!b.document) return [];
  const e = De(Re(b.document));
  return e.flatMap(({ layer: t, parent: n }) => {
    if (!wn().includes(t.id)) return [];
    const o = Eu(e, n);
    return o ? [{
      layer: t,
      x: t.transform.x + o.x,
      y: t.transform.y + o.y,
      width: t.transform.width,
      height: t.transform.height
    }] : [];
  });
}
function RN(e = wa()) {
  if (e.length === 0) return null;
  if (e.length === 1) {
    const t = e[0];
    return { x: t.x, y: t.y, width: t.width, height: t.height };
  }
  return kl(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function Oy(e = wa()) {
  return e.length === 0 ? null : kl(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function Au(e) {
  const t = e.getBoundingClientRect();
  return { left: t.left, top: t.top, width: t.width, height: t.height };
}
function er() {
  const e = S.stageViewport.getBoundingClientRect();
  return {
    left: e.left + S.stageViewport.clientLeft,
    top: e.top + S.stageViewport.clientTop,
    width: S.stageViewport.clientWidth,
    height: S.stageViewport.clientHeight
  };
}
function MN() {
  const e = er();
  return { x: e.left + e.width / 2, y: e.top + e.height / 2 };
}
function zy() {
  if (!b.document) return;
  Vo.reposition(), S.stageViewport.classList.add("has-canvas"), S.stageViewport.classList.toggle("at-fit", b.zoom === null), S.stage.classList.add("has-canvas");
  const e = fs(), t = du(b.document.canvas, b.zoom ?? ga(e)), n = er();
  Qc = { width: n.width, height: n.height };
  const o = tv(n, e, my, window.devicePixelRatio || 1), r = oy(o, ny(t));
  Su = { insets: e, margins: r, pasteboard: o }, Mi = t.scale, Ho = t, Zo = { x: e.left + r.left, y: e.top + r.top }, S.canvas.style.width = `${t.width}px`, S.canvas.style.height = `${t.height}px`, S.canvas.style.margin = `${r.top}px ${r.right}px ${r.bottom}px ${r.left}px`, S.canvas.style.setProperty("--canvas-scale", String(t.scale)), S.stage.style.width = `${e.left + r.left + t.width + r.right + e.right}px`, S.stage.style.height = `${e.top + r.top + t.height + r.bottom + e.bottom}px`, ry(t);
}
function IN() {
  S.stageViewport.classList.remove("has-canvas", "at-fit"), S.stage.classList.remove("has-canvas"), S.stage.style.width = "", S.stage.style.height = "", S.canvas.style.margin = "";
}
let hc = null;
function AN() {
  const e = window.devicePixelRatio || 1;
  if (hc?.density !== e) {
    const t = document.createElement("div");
    t.className = "stage-scroll-probe", t.style.cssText = "position:absolute;top:0;left:0;width:100px;height:100px;overflow:scroll;visibility:hidden;contain:strict", document.body.append(t), hc = { density: e, x: t.offsetWidth - t.clientWidth, y: t.offsetHeight - t.clientHeight }, t.remove();
  }
  return hc;
}
function LN() {
  if (!b.document) return { x: 0, y: 0 };
  const e = fs(), t = du(b.document.canvas, b.zoom ?? ga(e));
  return {
    x: e.left + (S.stageViewport.clientWidth - e.left - e.right - t.width) / 2,
    y: e.top + (S.stageViewport.clientHeight - e.top - e.bottom - t.height) / 2
  };
}
function Lu(e) {
  const t = window.devicePixelRatio || 1, n = (o) => Math.round(o * t) / t;
  S.stageViewport.scrollLeft = n(Zo.x - e.x), S.stageViewport.scrollTop = n(Zo.y - e.y), Fn = { left: S.stageViewport.scrollLeft, top: S.stageViewport.scrollTop }, ds(!0);
}
function ja() {
  if (!b.document || !Fn) return !1;
  const e = S.stageViewport.scrollLeft, t = S.stageViewport.scrollTop;
  return Math.abs(e - Fn.left) < 0.75 && Math.abs(t - Fn.top) < 0.75 ? !1 : (Fn = { left: e, top: t }, b.pan = { x: Zo.x - e, y: Zo.y - t }, !0);
}
function $u(e) {
  const t = e === null ? f("canvas.zoomFit") : `${ve(Math.round(e * 100))}%`;
  S.zoomValue.textContent !== t && (S.zoomValue.textContent = t);
}
function es() {
  b.document && (Rn(), ja(), zy(), Lu(b.pan ?? LN()), $u(b.zoom), S.zoomValue.title = b.zoom === null ? f("canvas.zoomFitPercent", { percent: ve(Math.round(ga() * 100)) }) : f("canvas.zoomResetFit"), ds());
}
function Ml() {
  !b.document || S.canvas.hidden || (b.zoom === null && (b.pan = null), es(), Zn());
}
function Fy() {
  Wn !== 0 && window.cancelAnimationFrame(Wn), Wn = 0, wt = null, S.canvas.style.transform = "", S.canvas.classList.remove("camera-moving"), window.clearTimeout(yo), yo = 0, ma.clearWaiting(), zn.clearWaiting(), ed = null, Fn = null, Su = null, Ho = null, Et.layout(null), gn();
}
function Zn() {
  window.clearTimeout(yo), yo = window.setTimeout(() => {
    yo = 0, Rn(), lN(), ds(), gn();
  }, oN), gn();
}
function Il() {
  if (!b.document || S.canvas.hidden) return null;
  const e = wt;
  if (e) {
    if (e.stale) {
      const o = S.canvas.getBoundingClientRect();
      e.left = o.left - e.painted.x, e.top = o.top - e.painted.y, e.view = er(), e.stale = !1;
    }
    return e;
  }
  const t = Au(S.canvas);
  if (t.width <= 0 || t.height <= 0) return null;
  const n = va();
  return wt = {
    left: t.left,
    top: t.top,
    width: t.width,
    height: t.height,
    view: er(),
    from: n,
    zoom: n,
    x: 0,
    y: 0,
    painted: { x: 0, y: 0 },
    zoomed: !1,
    stale: !1
  }, S.canvas.classList.add("camera-moving"), wt;
}
function _y(e) {
  const t = Su;
  if (!t || !b.document) return;
  const n = e.zoomed ? du(b.document.canvas, e.zoom) : { width: e.width, height: e.height };
  let o = e.view, r = t.margins;
  if (e.zoomed && b.zoom === null) {
    const i = AN();
    o = { ...o, width: Math.max(1, o.width - i.x), height: Math.max(1, o.height - i.y) }, r = tv(o, t.insets, my, window.devicePixelRatio || 1);
  } else e.zoomed && (r = t.pasteboard);
  e.zoomed && "scale" in n && (r = oy(r, ny(n)));
  const s = lC(o, n, t.insets, r), a = (i, c) => Math.min(c.max, Math.max(c.min, i));
  e.x = a(e.left + e.x, s.left) - e.left, e.y = a(e.top + e.y, s.top) - e.top;
}
function By() {
  Wn === 0 && (Wn = window.requestAnimationFrame(() => {
    Wn = 0, $N();
  }));
}
function $N() {
  const e = wt;
  e && (S.canvas.style.transform = `translate3d(${e.x}px, ${e.y}px, 0) scale(${e.zoom / e.from})`, e.painted = { x: e.x, y: e.y }, e.zoomed && $u(e.zoom), ds(!0));
}
function DN(e, t, n) {
  const o = Il();
  o && (Vy(o, o.zoom * e, t, n), By(), Zn());
}
function Vy(e, t, n, o) {
  const r = ki(t), s = r / e.zoom;
  s !== 1 && (e.x = n - e.left - (n - e.left - e.x) * s, e.y = o - e.top - (o - e.top - e.y) * s, e.zoom = r, e.zoomed = !0), _y(e);
}
function ON(e, t) {
  const n = Il();
  if (!n) {
    S.stageViewport.scrollLeft -= e, S.stageViewport.scrollTop -= t;
    return;
  }
  (e !== 0 || t !== 0) && Y1(), n.x += e, n.y += t, _y(n), By(), Zn();
}
function Rn() {
  const e = wt;
  e && (e.stale && Il(), wt = null, Wn !== 0 && window.cancelAnimationFrame(Wn), Wn = 0, S.canvas.style.transform = "", S.canvas.classList.remove("camera-moving"), b.document && (e.zoomed && (b.zoom = e.zoom), b.pan = {
    x: e.left + e.x - e.view.left,
    y: e.top + e.y - e.view.top
  }, zy(), Lu(b.pan), $u(b.zoom), S.zoomValue.title = b.zoom === null ? f("canvas.zoomFitPercent", { percent: ve(Math.round(ga() * 100)) }) : f("canvas.zoomResetFit"), gn()));
}
function hs(e, t = MN()) {
  if (!b.document) return;
  if (Rn(), e === null) {
    b.zoom = null, b.pan = null, es(), Zn();
    return;
  }
  const n = Il();
  n ? (Vy(n, e, t.x, t.y), n.zoomed = !0, n.zoom = ki(n.zoom), Rn()) : (b.zoom = ki(e), es()), Zn();
}
function tr(e) {
  const t = jt();
  if (!b.document || !t) return;
  const n = De(Re(b.document)), o = n.find(({ layer: y }) => y.id === e), r = o?.layer;
  if (r?.type !== "text" || !ht(r)) return;
  const s = Eu(n, o?.parent ?? null), a = ya(t);
  if (!s || !a) return;
  S.overlay.querySelector(".inline-text-editor")?.remove();
  const i = zN(t, r.id), c = Ua.get(i), d = c !== void 0 && c.from !== r.text, u = document.createElement("textarea");
  u.className = "inline-text-editor", u.value = c?.text ?? r.text, u.setAttribute("aria-label", f("canvas.editText")), u.dataset.i18nAttr = "aria-label:canvas.editText", u.style.left = `${(r.transform.x + s.x) / b.document.canvas.width * 100}%`, u.style.top = `${(r.transform.y + s.y) / b.document.canvas.height * 100}%`, u.style.width = `${r.transform.width / b.document.canvas.width * 100}%`, u.style.height = `${r.transform.height / b.document.canvas.height * 100}%`, u.style.transformOrigin = "center", u.style.transform = `rotate(${r.transform.rotation ?? 0}deg)`, u.style.fontFamily = r.fontFamily, u.style.fontSize = `max(12px, calc(${r.fontSize}px * var(--canvas-scale, 1)))`, u.style.lineHeight = String(r.lineHeight ?? 1.2), u.style.textAlign = r.align ?? "left", u.style.color = D1(r.color) ?? "#000000", S.overlay.append(u);
  const p = document.createElement("p");
  d && (p.id = "text-draft-warning", p.className = "inline-text-warning", p.setAttribute("role", "alert"), p.dataset.i18n = "status.textDraftOld", p.textContent = f("status.textDraftOld"), p.style.left = u.style.left, p.style.top = u.style.top, u.setAttribute("aria-describedby", p.id), S.overlay.append(p));
  const h = b;
  h.editingText = { id: r.id, original: r.text }, Xr.add(a), u.focus(), u.select();
  let v = !1;
  const g = (y) => {
    if (v) return;
    v = !0;
    const w = u.value;
    if (u.remove(), p.remove(), h.editingText = null, $i = null, Xr.delete(a), y === "leave" && d && w !== r.text) {
      Ua.set(i, { text: w, from: c.from }), he(f("status.textKept"), "error"), it();
      return;
    }
    if (Ua.delete(i), y === "discard" || w === r.text) return it();
    ge("edit text", { op: "update", id: r.id, text: w }, (x) => {
      const C = b.document && Ye(t) ? b.document : null, j = C && De(Re(C)).find((k) => k.layer.id === r.id)?.layer;
      if (!(j?.type === "text" && j.text === w)) {
        if (C && !j) {
          he(f("status.textLayerGone", { text: w }), "error");
          return;
        }
        Ua.set(i, { text: w, from: r.text }), j?.type === "text" && !b.drag && !yt && !b.editingText && !It.size && tr(j.id), b.editingText?.id !== r.id ? he(f("status.textKept"), "error") : x instanceof Me && x.code === "versionConflict" && he(f("status.textKeptOpen"), "error");
      }
    }, t, a);
  };
  $i = () => g("leave"), u.addEventListener("keydown", (y) => {
    y.key === "Escape" ? (y.preventDefault(), g("discard")) : y.key === "Enter" && (y.ctrlKey || y.metaKey) && (y.preventDefault(), g("save"));
  }), u.addEventListener("blur", () => g("leave"));
}
let $i = null;
const Ua = /* @__PURE__ */ new Map(), zN = (e, t) => `${e.project}
${e.document}
${t}`;
function Sa(e) {
  let t = rs() ? tn.get("popover") : void 0;
  const n = b.document;
  if (t && !(n && Ye(t.target) && De(Re(n)).some(({ layer: r }) => t.ids.includes(r.id))) && (kh(!1), t = void 0), !t) return bi(() => Fp(e, null));
  const o = bo;
  bo = t;
  try {
    bi(() => Fp(bt(), t));
  } finally {
    bo = o;
  }
}
function Fp(e, t) {
  for (const s of mc) s();
  mc = [];
  const n = wa(), o = RN(n);
  if (!o || e.length === 0) return;
  const r = [
    ["X", o.x, "x"],
    ["Y", o.y, "y"],
    ["W", o.width, "width"],
    ["H", o.height, "height"],
    ["°", e.length === 1 ? e[0]?.transform.rotation ?? 0 : 0, "rotation"]
  ];
  for (const [s, a, i] of r) {
    const c = Tt(S.positionFields, {
      id: `position-${i}`,
      label: s,
      type: "number",
      scrub: i === "width" || i === "height" ? { min: 1 } : {},
      value: String(Math.round(a * 10) / 10),
      className: "position-field-input",
      disabled: e.some((u) => !ht(u)) || i === "rotation" && e.length > 1,
      onCommit: (u) => {
        const p = Number(u);
        Number.isFinite(p) && !Ro(t, () => d(p)) && Sa(bt());
      }
    }), d = (u) => {
      if (i === "x" || i === "y") {
        const p = i === "x" ? u - o.x : 0, h = i === "y" ? u - o.y : 0;
        rn("position selection", e.map((v) => ({ op: "move", id: v.id, dx: p, dy: h })));
      } else if (i === "rotation" && e[0])
        ge("rotate layer", { op: "rotate", id: e[0].id, degrees: u });
      else {
        if (i === "width" && e.length === 1 && e[0]?.type === "text") {
          const { id: v, transform: { height: g } } = e[0], y = Math.max(1, u);
          Xo("resize text box", async (w, x) => {
            const C = await wh(w.project, v, u).then((j) => Math.max(1, Math.ceil(j.height)), () => g);
            return Sh(
              w.project,
              tt(w),
              "resize text box",
              [{ op: "resize", id: v, width: y, height: C }],
              Te(x),
              Mt(x)
            );
          });
          return;
        }
        const p = {
          ...o,
          width: i === "width" ? Math.max(1, u) : o.width,
          height: i === "height" ? Math.max(1, u) : o.height
        }, h = [];
        for (const v of n) {
          const g = n.length === 1 ? {
            x: v.x,
            y: v.y,
            width: i === "width" ? p.width : v.width,
            height: i === "height" ? p.height : v.height
          } : Gg(v, o, p), y = g.x - v.x, w = g.y - v.y;
          (y || w) && h.push({ op: "move", id: v.layer.id, dx: y, dy: w }), h.push({
            op: "resize",
            id: v.layer.id,
            width: g.width,
            height: g.height
          });
        }
        rn("resize selection", h);
      }
    };
    mc.push(c);
  }
}
let mc = [];
function Qn(e) {
  const t = e ?? !rs();
  if (kh(t), !t) return;
  To("popover"), Sa(bt());
  const o = S.inspector.querySelector(".position-button")?.getBoundingClientRect(), r = S.inspector.getBoundingClientRect().left + 8, s = S.structure.getBoundingClientRect().left, a = (o?.right ?? r + 320) - 320;
  S.positionPopover.style.left = `${Math.max(r, Math.min(s - 332, a))}px`, S.positionPopover.style.top = `${Math.min(window.innerHeight - 520, (o?.bottom ?? 100) + 8)}px`, S.positionPopover.querySelector("[data-canvas-anchor]")?.focus();
}
const Hy = "assemblash-layer-clipboard-v1";
function Di() {
  if (!b.project || !b.document || wn().length === 0) return !1;
  const e = De(Re(b.document)), t = new Set(wn()), n = e.filter(({ layer: o, parent: r }) => t.has(o.id) && (!r || !t.has(r))).map(({ layer: o }) => structuredClone(o));
  return sessionStorage.setItem(Hy, JSON.stringify({ project: b.project, layers: n })), he(Ke("editor.copiedLayers", n.length)), n.length > 0;
}
function Uy() {
  if (!b.project) return null;
  try {
    const e = JSON.parse(sessionStorage.getItem(Hy) ?? "null");
    return e?.project === b.project && Array.isArray(e.layers) ? e.layers : null;
  } catch {
    return null;
  }
}
function qy() {
  const e = Uy();
  if (!e || !b.project) {
    he(f("editor.nothingToPaste"), "error");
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
function Qs(e = "delete selection") {
  const t = bt();
  t.length === 0 || t.some((n) => !ht(n)) || rn(e, t.map((n) => ({ op: "delete", id: n.id })));
}
function qa(e) {
  const t = wn()[0];
  if (!b.document || !t || wn().length !== 1) return;
  const n = (o) => {
    const r = De(Re(o)), s = r.find(({ layer: p }) => p.id === t);
    if (!s || !ht(s.layer)) return null;
    const a = s.parent ? r.find(({ layer: p }) => p.id === s.parent)?.layer : null, i = a?.type === "group" ? a.children ?? [] : Re(o), c = i.findIndex((p) => p.id === t), d = i.length - 1, u = { front: d, forward: Math.min(d, c + 1), backward: Math.max(0, c - 1), back: 0 }[e];
    return u === c ? null : { op: "reorder", id: t, to: s.parent ? { at: "in", parent: s.parent, index: u } : { at: "root", index: u } };
  };
  !on.size && !n(b.document) || ge(`send ${e}`, n);
}
function ea(e, t) {
  Rt.open(Du(bt(), To("menu")), e, t);
}
function Du(e, t) {
  const n = e.length > 0 && e.every(ht), o = e.length === 1 ? e[0] : null, r = [], s = (c, d, u, p = !1, h) => {
    r.push({ kind: "item", key: c, icon: d, disabled: p, run: () => {
      Ro(t, u, h);
    } });
  }, a = () => {
    r.push({ kind: "separator" });
  };
  o?.type === "text" && (s("context.editText", "ph-pencil-simple", () => tr(o.id), !n, "layers"), a()), s("context.cut", "ph-scissors", () => {
    Di() && Qs("cut layers");
  }, !n), s("context.copy", "ph-copy", () => {
    Di();
  }, e.length === 0, "layers"), s("context.paste", "ph-clipboard-text", qy, !Uy(), "page"), s("context.duplicate", "ph-copy-simple", () => {
    rn("duplicate", e.map((c) => ({ op: "duplicate", id: c.id })));
  }, !n), s("context.delete", "ph-trash", () => Qs(), !n), a(), s("context.bringFront", "ph-arrow-line-up", () => qa("front"), !o || !n), s("context.bringForward", "ph-arrow-up", () => qa("forward"), !o || !n), s("context.sendBackward", "ph-arrow-down", () => qa("backward"), !o || !n), s("context.sendBack", "ph-arrow-line-down", () => qa("back"), !o || !n), a(), s("context.group", "ph-stack", () => {
    ge("group", { op: "group", ids: e.map((c) => c.id) });
  }, e.length < 2 || !n), s("context.ungroup", "ph-stack-minus", () => {
    o && ge("ungroup", { op: "ungroup", id: o.id });
  }, o?.type !== "group" || !n);
  const i = e.length > 0 && e.every((c) => c.locked);
  return s(i ? "context.unlock" : "context.lock", i ? "ph-lock-open" : "ph-lock", () => {
    const c = e.filter((d) => !!d.locked === i).map((d) => ({ op: "setLocked", id: d.id, locked: !i }));
    o && c[0] ? ge(i ? "unlock layer" : "lock layer", c[0]) : c.length && rn(i ? "unlock layers" : "lock layers", c);
  }, !e.length || e.some((c) => Kr(c, !0) !== null)), s(o?.visible === !1 ? "context.show" : "context.hide", o?.visible === !1 ? "ph-eye" : "ph-eye-slash", () => {
    o && ge(o.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: o.id, visible: o.visible === !1 });
  }, !o || !n), s("context.rename", "ph-pencil-simple", () => {
    if (!o) return;
    Mo("layers");
    const c = S.layers.querySelector(`[data-id="${CSS.escape(o.id)}"]`);
    c && (c.focus(), c.dispatchEvent(new KeyboardEvent("keydown", { key: "F2", bubbles: !0 })));
  }, !o || !n, "layers"), a(), s("context.alignLeft", "ph-align-left-simple", () => wr("left"), !n), s("context.alignHorizontalCenters", "ph-align-center-horizontal", () => wr("centerHorizontal"), !n), s("context.alignRight", "ph-align-right-simple", () => wr("right"), !n), s("context.alignTop", "ph-align-top-simple", () => wr("top"), !n), s("context.alignVerticalMiddles", "ph-align-center-vertical", () => wr("centerVertical"), !n), s("context.alignBottom", "ph-align-bottom-simple", () => wr("bottom"), !n), s("context.distributeHorizontally", "ph-columns", () => {
    ge("distribute horizontally", { op: "distribute", ids: e.map((c) => c.id), axis: "horizontal" });
  }, !n || e.length < 3), s("context.distributeVertically", "ph-rows", () => {
    ge("distribute vertically", { op: "distribute", ids: e.map((c) => c.id), axis: "vertical" });
  }, !n || e.length < 3), r;
}
function wr(e) {
  if (!b.document) return;
  const t = bt(), n = t.map((a) => a.id);
  if (t.length !== 1) {
    ge("align selection", { op: "align", ids: n, edge: e });
    return;
  }
  const o = Oy(wa());
  if (!o) return;
  let r = 0, s = 0;
  e === "left" && (r = -o.x), e === "centerHorizontal" && (r = b.document.canvas.width / 2 - (o.x + o.width / 2)), e === "right" && (r = b.document.canvas.width - (o.x + o.width)), e === "top" && (s = -o.y), e === "centerVertical" && (s = b.document.canvas.height / 2 - (o.y + o.height / 2)), e === "bottom" && (s = b.document.canvas.height - (o.y + o.height)), (r !== 0 || s !== 0) && ge("align layer to canvas", { op: "move", id: t[0].id, dx: r, dy: s });
}
function Oi(e) {
  Gt(), He("open", () => Ea(e), "read");
}
const ka = /* @__PURE__ */ new Map();
let Wy = [];
function Al(e) {
  return e.record.state.document?.name ?? ka.get(e.id) ?? e.id;
}
const Ky = Z("project-tabs-root"), qo = new $v(Ky, () => !It.active && Hv()), FN = aE({
  images: qo,
  activate: (e) => {
    de.active?.id !== e && (Gt(), He("switch tab", () => Ea(e), "read"));
  },
  close: (e) => {
    Gt(), He("close tab", () => BN(e));
  },
  move: (e, t) => {
    de.move(e, t) && (cn(), Gn());
  }
}, Ky);
function cn() {
  FN.setTabs(de.all.map((e) => ({
    id: e.id,
    name: Al(e),
    active: e === de.active,
    changed: e.changed,
    group: e.group,
    revision: e.record.state.document ? e.record.thumbnailRevision : null
  }))), S.home.setAttribute("aria-pressed", String(de.active === null));
}
async function _N(e) {
  const n = (await Kx(e)).pages.map((s) => s.project), o = JC(n, de.all.map((s) => s.id));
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
    for (const s of o.toOpen) r.push([s, await Cd(s, ar(s))]);
  } catch (s) {
    for (const [a] of r) await bh(a).catch(() => !1);
    throw s;
  }
  Ca();
  for (const [s, a] of r) {
    const { entry: i } = de.open(s, () => mu(s));
    i.record.state.document = a, i.record.thumbnailRevision++;
  }
  de.arrange(o.order), de.setGroup(e, o.pages), await ts(de.find(o.pages[0])), Gn(), he(f("pageSets.opened", { set: e, count: o.pages.length }));
}
let ad = Promise.resolve();
function Gy(e) {
  e.layerQuery = Ws, e.historySnapshot = vn, e.activeDock = qr, e.addSection = S.addPanel.classList.contains("collapsed") ? null : na, e.templateDraft = Xn.draft(), e.templateOpen = e.addSection === "add-template-section" && S.openTemplates.hidden, Ut?.keep();
}
En.configure({
  status: yu,
  discard: gv,
  canSave: WC,
  failedWrites: () => qc,
  async save(e, t) {
    const n = await It.outcome("save tabs", async () => {
      if (qc !== t || b.drag || yt || b.editingText || document.querySelector("[data-scrubbing], [data-unapplied-paint]") || [...Ur.values()].some((s) => s.pending))
        throw new Error("unfinished edit");
      Rn(), ja(), de.active && Gy(de.active.record);
      const o = Yy();
      await ad, await yh(o);
      const r = uu(await lh());
      if (r.active !== o.active || JSON.stringify(r.projects) !== JSON.stringify(o.projects))
        throw new Error("the workspace did not confirm the open tabs");
      qC({
        identity: e,
        active: o.active,
        home: !de.active,
        runs: [...Ur.values()],
        tabs: de.all.map(({ id: s, changed: a, group: i, record: c }) => {
          if (!c.state.document) throw new Error("tab still loading");
          const { selection: d, zoom: u, pan: p } = c.state, h = c.templateDraft, v = c.state.document.id;
          return {
            id: s,
            document: v,
            changed: a,
            group: i,
            selection: d,
            zoom: u,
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
function Yy() {
  const e = de.serialize();
  return e.active === null && Kt !== null && de.has(Kt) && (e.active = Kt), e;
}
function Gn() {
  const e = Yy();
  ad = ad.then(() => yh(e)).catch((t) => {
    console.error("could not save the open tabs", t);
  });
}
function Ca() {
  nP(), $i?.();
  const e = de.active;
  if (!e) return;
  const t = e.record;
  Gt(), Jn.cancel(), Rn(), ja(), Fy(), Gy(t), b.drag = null, Rt.close(), Qn(!1), Wt(), Xy(), si++, Zc++, td++, ao.clear();
}
function Xy() {
  Ai(null), ai = null, delete S.canvasImage.dataset.previewName, Ii = null, Kn = null, Yr();
}
function Wo(e) {
  de.activate(e?.id ?? null), e && (jd(e.id), xn.snapshot().visible && (xn.hide(), na === "add-fonts-section" && Mn()), S.canvasEmpty.hidden = !0), Kt = null;
  const t = e?.record;
  if (b = t?.state ?? hu(null), Pv(b.document), gh(b.project, b.document), Ws = t?.layerQuery ?? "", vn = t?.historySnapshot ?? null, qr = t?.activeDock ?? "layers", t && !_p) {
    _p = !0;
    const n = ks("view");
    if ((n === "history" || n === "activity" || n === "properties") && (qr = n), !sn()) {
      const o = ks("drawer");
      o === "closed" ? t.addSection = null : o && ta.some(([r]) => r === o) && (t.addSection = o);
    }
    S.structure.classList.toggle("dock-closed", ks("dock") === "closed"), S.dockToggle.setAttribute("aria-expanded", String($l())), ld = ks("panels") === "hidden";
  }
  if (pr(), Po.setCurrentProject(e?.id ?? null), t && t.addSection !== void 0) {
    if (t.addSection === null) Mn();
    else if (t.addSection !== na || S.addPanel.classList.contains("collapsed")) {
      const n = ta.find(([o]) => o === t.addSection);
      n && ms(n[0], n[2]);
    }
  }
  cn();
}
async function Ea(e) {
  const t = de.active, n = Kt;
  if (e && !de.has(e) && !_u()) return;
  if (t && t.id === e) {
    b.selection = [], Wt(), await id();
    return;
  }
  if (Ca(), e === null) {
    Wo(null), $r(), Gn();
    return;
  }
  const o = de.find(e);
  if (o) {
    await ts(o), Gn();
    return;
  }
  const { entry: r } = de.open(e, () => mu(e));
  try {
    Wo(r), await id();
  } catch (s) {
    throw de.close(r.id), Wo(null), Kt = n, t && de.has(t.id) ? await ts(t).catch(() => $r()) : $r(), s;
  }
  cn(), Gn();
}
async function ts(e) {
  Wo(e);
  const t = e.record;
  if (!b.document) {
    await id(t.templateDraft);
    return;
  }
  try {
    await St();
  } catch (n) {
    throw ur(b.document), n;
  }
  await Xn.projectChanged(t.templateDraft), t.addSection === "add-template-section" && Dl(t.templateOpen), Ll(), cn(), he(f("projects.opened", { name: Al(e) }));
}
async function BN(e) {
  const t = de.find(e);
  if (!t) return;
  const n = Al(t), o = de.active === t;
  o && Ca();
  const { next: r } = de.close(e);
  Kt === e && (Kt = de.all[0]?.id ?? null), qo.forget(e), cn();
  const s = Sd(e);
  o && await vy(), await s, xu(e), await bh(e), o && (r ? await ts(r) : (Wo(null), $r())), Gn(), he(f("tabs.closed", { name: n }));
}
async function VN(e) {
  const t = de.find(e);
  if (!t) return;
  const n = de.active === t;
  n && Ca();
  const { next: o } = de.close(e);
  Kt === e && (Kt = de.all[0]?.id ?? null), qo.forget(e), Sd(e), xu(e), Ki(e, null), n && (o ? await ts(o) : (Wo(null), $r())), cn(), Gn();
}
async function HN(e, t, n) {
  const o = n ? { projects: n.tabs.map((s) => s.id), active: n.active } : uu(t);
  for (const s of o.projects)
    if (!(de.has(s) || e && e.size <= lo && !e.has(s)))
      try {
        const a = await Cd(s, await El(s));
        ra(s, tt({ project: s, document: a.id }));
        const { entry: i } = de.open(s, () => mu(s));
        i.record.state.document = a;
        const c = n?.tabs.find((d) => d.id === s && d.document === a.id);
        if (c && n) {
          i.changed = c.changed, i.group = c.group, i.record.state.selection = c.selection, i.record.state.pan = c.pan, i.record.state.zoom = c.zoom === null ? null : ki(c.zoom), i.record.layerQuery = c.layerQuery, i.record.activeDock = c.activeDock, i.record.addSection = c.addSection, i.record.templateOpen = c.templateOpen, i.record.canvasDrafts = new Map(c.pageCanvases ?? []), c.canvas && i.record.canvasDrafts.set(a.id, c.canvas), c.template && (i.record.templateDraft = { ...c.template, values: new Map(c.template.values) });
          for (const d of n.runs)
            d.capture?.project !== s || d.capture.document !== a.id || !Array.isArray(d.rows) || (d.rows = d.rows.map((u) => ({ ...u, key: Vc().key })), Ur.set(Cl(d.capture), d));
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
function Ll() {
  S.renameProject.disabled = !b.project, S.duplicateProject.disabled = !b.project, S.deleteProject.disabled = !b.project, S.reload.disabled = !b.project;
}
async function id(e = null) {
  try {
    await St();
  } catch (t) {
    const n = t instanceof Me ? t.details : null, o = n && typeof n.pid == "number" ? n.pid : null;
    if (!(t instanceof Me) || t.code !== "projectLocked" || o === null || !b.project)
      throw t;
    const r = ka.get(b.project) ?? b.project;
    if (!window.confirm(f("projects.recoverLockConfirm", { pid: o, tab: r }))) throw t;
    await Ax(b.project, o), await St(), he(f("projects.recovered"));
  }
  if (await Xn.projectChanged(e), Ll(), cn(), he(f("projects.opened", { name: b.document?.name ?? b.project ?? "" })), b.project)
    try {
      const t = await Lx(b.project);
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
S.reload.addEventListener("click", () => {
  He("reload", async () => {
    await St(), he(f("projects.refreshed"));
  }, "read");
});
S.newProject.addEventListener("click", () => {
  Po.setOpen(!1), Gv.open();
});
let Kt = null;
async function Jy() {
  const e = de.active;
  e && (Ca(), Wo(null), Kt = e.id, $r());
}
function Ou() {
  if (!de.active) {
    S.canvasEmpty.scrollTop = 0;
    return;
  }
  Gt(), He("home", Jy, "read");
}
S.home.addEventListener("click", Ou);
Z("home-logo").addEventListener("click", Ou);
S.agents.addEventListener("click", () => {
  Gc.open();
});
const ta = [
  ["add-text-section", "toolbar.textButton", S.addText],
  ["add-shape-section", "toolbar.elementsButton", S.addShape],
  ["add-upload-section", "toolbar.uploadsButton", S.addImage],
  ["add-template-section", "toolbar.templatesButton", S.templatesToggle],
  ["add-fonts-section", "toolbar.fontsButton", S.addFonts]
];
function Zy(e) {
  for (const t of [S.selectTool, S.addText, S.addShape, S.addImage, S.templatesToggle, S.addFonts]) {
    const n = t === e;
    t.classList.toggle("active", n), t.setAttribute("aria-pressed", String(n));
  }
}
let na = "add-text-section", _p = !1, ld = !1;
function sn() {
  return window.matchMedia("(max-width: 900px)").matches;
}
function $l() {
  return sn() ? S.structure.classList.contains("mobile-open") : !S.structure.classList.contains("dock-closed");
}
function An(e) {
  e && Eo(!1, !1), sn() ? S.structure.classList.toggle("mobile-open", e) : (S.structure.classList.toggle("dock-closed", !e), b.project && os("dock", e ? "open" : "closed")), S.dockToggle.setAttribute("aria-expanded", String($l()));
}
function Ar() {
  return S.workspace.classList.contains("panels-hidden");
}
function Eo(e, t = !0) {
  if (e === Ar() || e && S.canvas.hidden) return;
  const n = document.activeElement, o = S.templatesPanel, r = n instanceof HTMLElement && [S.addPanel, S.structure, S.inspector, document.getElementById("selection-tools-root"), S.selectTool.closest(".toolrail"), S.positionPopover, o].some((s) => s?.contains(n));
  S.workspace.classList.toggle("panels-hidden", e), b.project && os("panels", e ? "hidden" : "shown"), vx(e), e && (Qn(!1), o.classList.contains("open") && (Xn.setOpen(!1), S.openTemplates.hidden = !1), r && (S.canvas.hidden ? S.panelsToggle.getClientRects().length > 0 ? S.panelsToggle : S.home : S.canvas).focus()), t && he(e ? f("panels.hiddenStatus", { keys: uh("panels.toggle") }) : f("panels.shownStatus"));
}
let $s = null;
function ms(e = "add-text-section", t = S.addText) {
  Eo(!1, !1), na = e, b.project && !sn() && os("drawer", e), Wr.setVisible(e === "add-fonts-section");
  const n = document.activeElement;
  n instanceof HTMLButtonElement && !S.addPanel.contains(n) ? $s = n : (S.addPanel.classList.contains("collapsed") || !$s) && ($s = t), S.addPanel.classList.remove("collapsed"), sn() && An(!1);
  const o = ta.find(([r]) => r === e)?.[1] ?? "toolbar.textButton";
  S.addPanelTitle.dataset.i18n = o, S.addPanelTitle.textContent = f(o);
  for (const [r] of ta) {
    const s = document.getElementById(r);
    s && (s.hidden = r !== e);
  }
  Dl(e === "add-template-section"), S.addPanel.scrollTop = 0, Zy(t);
}
function Dl(e = !0) {
  const t = e && Xn.isVisible();
  Xn.setOpen(t), S.openTemplates.hidden = t;
}
function Mn() {
  b.project && !sn() && os("drawer", "closed"), Wr.setVisible(!1), S.addPanel.classList.add("collapsed"), Zy(S.selectTool);
}
function UN() {
  const e = $s;
  Mn(), $s = null, e && e.isConnected && e.getClientRects().length > 0 ? e.focus() : S.canvas.hidden || S.canvas.focus();
}
S.addPanelClose.addEventListener("click", Mn);
S.addText.addEventListener("click", () => ms("add-text-section", S.addText));
S.addShape.addEventListener("click", () => ms("add-shape-section", S.addShape));
S.addImage.addEventListener("click", () => ms("add-upload-section", S.addImage));
S.templatesToggle.addEventListener("click", () => ms("add-template-section", S.templatesToggle));
S.addFonts.addEventListener("click", () => {
  He("fonts", () => nr(), "read");
});
async function nr(e = !1) {
  ms("add-fonts-section", S.addFonts), await Wr.reload(), e && Wr.focusInstall();
}
async function qN(e) {
  try {
    return ((await th()).packs.mono ?? []).find((n) => e.includes(n));
  } catch {
    return;
  }
}
class zu extends Error {
}
async function WN(e) {
  const t = jt();
  t && await xa(`add ${e}`, Zr(t, []), (n, o) => KN(e, n, o), {
    done: ({ created: n }) => {
      const o = { plain: "text.plain", heading: "text.heading", subheading: "text.subheading", body: "text.body", caption: "text.caption" }[e];
      he(f("editor.addedText", { preset: f(o) }));
      const [r] = n ?? [];
      r && b.selection.join() === r && tr(r);
    },
    // Text needs a font, and this is a browser: sending somebody to a command
    // line for the one thing the page just refused to do is the defect, not
    // the fix. The panel that installs fonts opens instead, on the button,
    // where the full explanation of the install is written.
    onRefusal: (n) => {
      n instanceof zu && nr(!0).catch((o) => Nt("fonts", o));
    }
  });
}
async function KN(e, t, n) {
  const o = await Gx(), r = (e === "caption" ? await qN(o) : void 0) ?? o[0];
  if (!r) throw new zu();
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
  return sr(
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
    Mt(n)
  );
}
async function GN(e, t, n) {
  const o = {
    rect: { width: 320, height: 240 },
    ellipse: { width: 320, height: 240 },
    line: { width: 400, height: 24 }
  }[e], r = {
    x: Math.round((n.canvas.width - o.width) / 2),
    y: Math.round((n.canvas.height - o.height) / 2),
    width: o.width,
    height: o.height
  }, s = e === "line" ? { stroke: { color: Bv, width: Vv } } : { fill: gu }, a = e === "rect" ? { kind: "rect", cornerRadius: 0 } : { kind: e };
  return sr(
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
    Mt(n)
  );
}
async function YN(e, t, n) {
  const s = {
    x: Math.round((n.canvas.width - 320) / 2),
    y: Math.round((n.canvas.height - 240) / 2),
    width: 320,
    height: 240
  };
  return sr(
    t.project,
    tt(t),
    {
      op: "create",
      position: { at: "root" },
      transform: s,
      type: "shape",
      shape: { kind: "path", d: e },
      fill: gu
    },
    Te(n),
    !1,
    Mt(n)
  );
}
S.addPanel.addEventListener("click", (e) => {
  const t = e.target, o = t.closest("[data-text-preset]")?.dataset.textPreset, r = jt();
  o && WN(o);
  const s = t.closest("[data-shape]")?.dataset.shape;
  if (s === "rect" || s === "ellipse" || s === "line") {
    const a = { rect: "shapes.rectangle", ellipse: "shapes.ellipse", line: "shapes.line" }[s];
    Xo(
      `add ${s}`,
      (i, c) => GN(s, i, c),
      r,
      () => he(f("editor.addedShape", { kind: f(a) }))
    );
  }
  s === "path" && r && pa("editor.addPathTitle", "editor.pathDataLabel", "editor.addPathButton", (a) => {
    Xo("add path", (i, c) => YN(a, i, c), r, () => he(f("editor.addedPath")));
  });
});
S.undo.addEventListener("click", () => {
  const e = [...on].at(-1);
  us("undo", async (t) => {
    e?.dropped || await Qy(t, "undo", Ch);
  });
});
S.redo.addEventListener("click", () => {
  us("redo", (e) => Qy(e, "redo", uw));
});
async function Qy(e, t, n) {
  const o = vo(), r = Jo(), s = b.document && $t(b.document), a = await n(e);
  if (await El(e), b.project !== e) return;
  const i = ot.get(e)?.root, c = i && r ? Yx(i, o, vo(), r, a.pageId ?? null) : null;
  if (c?.list) {
    cy(e, o, vo()), await St(c.page), he(f(t === "undo" ? "status.undoPagesDone" : "status.redoPagesDone"));
    return;
  }
  if (he(f(t === "undo" ? "status.undoDone" : "status.redoDone", { version: a.version })), c && c.page !== r) await ju(c.page);
  else {
    const d = s && a.version === Te(s) + (t === "undo" ? -1 : 1);
    await od(d ? s : null, a, () => St());
  }
}
S.exportButton.addEventListener("click", () => Kv.open());
Xx((e) => cd(
  e,
  e.type === "image/svg+xml" || e.name.toLowerCase().endsWith(".svg") ? "svg" : "image"
));
Jx(XN);
function XN(e) {
  Xo(
    "add asset",
    (t, n) => eb(t, n, e, Mt(n)),
    void 0,
    (t) => he(f("uploads.addedVersion", { name: fw(e), version: t.version }))
  );
}
function eb(e, t, n, o, r = n.mediaType === "image/svg+xml", s) {
  const { width: a, height: i } = Yk(n, t.canvas), c = {
    x: Math.round(s?.x ?? (t.canvas.width - a) / 2),
    y: Math.round(s?.y ?? (t.canvas.height - i) / 2),
    width: a,
    height: i
  };
  return sr(e.project, tt(e), {
    op: "create",
    position: { at: "root" },
    transform: c,
    asset: n.id,
    ...r ? { type: "svg" } : { type: "image", fit: "contain" }
  }, Te(t), !1, o);
}
async function tb(e, t, n) {
  const { asset: o, version: r } = await md(e.project, tt(e), n);
  if (r !== Te(t)) throw new Me("versionConflict", "edit not made", null);
  return o;
}
function nb(e, t, n, o, r) {
  return new Promise((s, a) => {
    const i = () => !!(n && b.document && Ye(t) && !ps(n, $t(b.document)));
    let c = n ? null : Zr(t, []);
    if (n && !Ro(n, () => {
      c = Zr(t, []);
    })) return a(new Error(f(i() ? "status.dialogOld" : "status.editNotSentPage")));
    xa(e, c, o, {
      done: r,
      silent: !0,
      onRefusal: (d) => a(new Error(i() ? f("status.dialogOld") : d instanceof Me ? d.code === "malformedRequest" ? d.message : ls(d) : d instanceof Wi ? Wv(d) : String(d)))
    }).then((d) => {
      d && s();
    });
  });
}
Z("open-generated").addEventListener("click", () => {
  const e = jt();
  if (!e) {
    he(f("generated.needsProject"), "error");
    return;
  }
  Uv.insert((t) => nb("insert generated layer", e, null, async (n, o) => {
    const r = await Zx(n.project, tt(n), t, Te(o));
    return { version: r.version, created: [r.layer] };
  }, (n) => he(f("generated.addedVersion", { version: n.version }))));
});
function cd(e, t, n) {
  e && Xo(t === "svg" ? "add vector" : "add image", async (o, r) => {
    S.uploadFeedback.textContent = f("uploads.uploading", { name: e.name });
    const s = await tb(o, r, e);
    return eb(o, r, s, null, s.mediaType === "image/svg+xml" || t === "svg", n);
  }, void 0, (o) => {
    he(f("uploads.addedVersion", { name: e.name, version: o.version }));
  }).then((o) => {
    S.uploadFeedback.textContent = f(o ? "uploads.added" : "uploads.failed", { name: e.name });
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
    cd(t, t.type === "image/svg+xml" ? "svg" : "image");
    return;
  }
  const o = {
    x: (e.clientX - n.left) / n.width * b.document.canvas.width - 150,
    y: (e.clientY - n.top) / n.height * b.document.canvas.height - 100
  };
  cd(t, t.type === "image/svg+xml" ? "svg" : "image", o);
});
function Mo(e) {
  qr = e, b.project && os("view", e), At();
}
S.historyShortcut.addEventListener("click", () => Mo("history"));
S.dockToggle.addEventListener("click", () => {
  const e = !$l();
  An(e), e && (sn() && Mn(), S.layersTab.focus());
});
S.selectTool.addEventListener("click", () => {
  b.document && (Mn(), Xn.setOpen(!1), sn() && An(!1), S.canvas.focus());
});
S.positionClose.addEventListener("click", () => Qn(!1));
S.positionPopover.addEventListener("click", (e) => {
  const t = tn.get("popover");
  !t || !e.target.closest("[data-canvas-anchor], [data-layout]") || Ro(t, () => JN(e)) || Sa(bt());
});
function JN(e) {
  const t = e.target.closest(
    "[data-canvas-anchor], [data-layout]"
  ), n = t?.dataset.canvasAnchor;
  if (n && !t.disabled && wn().length > 0 && b.document) {
    const a = wa(), i = Oy(a);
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
    const u = [], p = d.horizontal === "left" ? 0 : d.horizontal === "right" ? b.document.canvas.width - i.width : (b.document.canvas.width - i.width) / 2, h = d.vertical === "top" ? 0 : d.vertical === "bottom" ? b.document.canvas.height - i.height : (b.document.canvas.height - i.height) / 2;
    for (const v of bt())
      u.push({ op: "move", id: v.id, dx: p - i.x, dy: h - i.y });
    Qn(!1), CN(`place layer ${t.title.toLowerCase()}`, u);
    return;
  }
  const o = t?.dataset.layout;
  if (!o || t.disabled || wn().length === 0) return;
  const r = [...wn()];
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
  s && (Qn(!1), ge("arrange layers", s));
}
document.addEventListener("pointerdown", (e) => {
  const t = e.target;
  rs() && !S.positionPopover.contains(t) && !S.inspector.contains(t) && Qn(!1), Rt.isOpen() && !S.contextMenu.contains(t) && Rt.close();
});
S.openTemplates.addEventListener("click", () => {
  if (!Xn.isVisible()) {
    he(f("editor.noSlotsHint")), Mn(), Mo("properties"), An(!0);
    return;
  }
  Dl(!0), S.templatesPanel.scrollIntoView({ block: "nearest" });
});
S.templatesClose.addEventListener("click", () => Dl(!1));
S.zoomOut.addEventListener("click", () => hs(va() / 1.2));
S.zoomIn.addEventListener("click", () => hs(va() * 1.2));
S.zoomValue.addEventListener("click", () => hs(null));
S.zoom100.addEventListener("click", () => hs(1));
S.zoomFit.addEventListener("click", () => hs(null));
S.panelsToggle.addEventListener("click", () => Eo(!Ar()));
S.editCanvas.addEventListener("click", () => {
  Rt.close(), b.selection = [], At(), it(), ut(), Mo("properties"), Eo(!1, !1), An(!0);
});
function ob(e) {
  if (!(e.ctrlKey || e.metaKey) || (e.preventDefault(), b.drag || Jn.active || S.overlay.querySelector(".selection-marquee"))) return;
  const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? e.deltaY * 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? e.deltaY * S.stageViewport.clientHeight : e.deltaY, n = Math.exp(-t * Math.log(1.1) / 100);
  DN(n, e.clientX, e.clientY);
}
S.stageViewport.addEventListener("wheel", ob, { passive: !1 });
Z("rulers").addEventListener("wheel", (e) => {
  if (e.ctrlKey || e.metaKey) ob(e);
  else {
    const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? S.stageViewport.clientHeight : 1, [n, o] = e.shiftKey && e.deltaX === 0 ? [e.deltaY, 0] : [e.deltaX, e.deltaY];
    S.stageViewport.scrollBy(n * t, o * t);
  }
}, { passive: !1 });
S.stageViewport.addEventListener("scroll", () => {
  !b.document || S.canvas.hidden || !ja() || (wt && (wt.stale = !0), Zn(), wt || ds(!0));
}, { passive: !0 });
function rb() {
  S.structure.classList.remove("mobile-open"), sn() && (Wr.setVisible(!1), S.addPanel.classList.add("collapsed")), S.dockToggle.setAttribute("aria-expanded", String($l()));
}
const ZN = new MutationObserver(Ml);
for (const e of [S.workspace, S.addPanel, S.structure])
  ZN.observe(e, { attributes: !0, attributeFilter: ["class"] });
const gc = S.statusChromeRoot.querySelector(".notice-stack");
gc && new ResizeObserver(() => {
  const e = gc.offsetHeight;
  S.workspace.style.setProperty("--notice-height", `${e}px`), S.workspace.toggleAttribute("data-notice", e > 0), Ml();
}).observe(gc);
window.addEventListener("resize", () => {
  Ml(), rb();
});
const QN = new ResizeObserver(Ml);
QN.observe(S.stageViewport);
rb();
let ns = !1, Nr = null, Fu = !1, sb = !1, Lr = null;
window.addEventListener("keydown", (e) => {
  ["Shift", "Control", "Alt", "Meta"].includes(e.key) || (Fu = !0);
}, { capture: !0 });
window.addEventListener("pointerdown", () => {
  Fu = !1;
}, { capture: !0 });
window.addEventListener("focusin", () => {
  sb = Fu;
}, { capture: !0 });
S.stageViewport.addEventListener("pointermove", (e) => {
  e.pointerType !== "touch" && (Lr = { x: e.clientX, y: e.clientY });
}, { passive: !0 });
S.stageViewport.addEventListener("pointerleave", () => {
  Lr = null;
});
S.canvas.addEventListener("blur", () => {
  delete S.canvas.dataset.pointerFocus;
});
function eP() {
  if (!Lr) return !1;
  const e = document.elementFromPoint(Lr.x, Lr.y);
  return e !== null && S.stageViewport.contains(e);
}
function tP(e) {
  e.pointerType !== "touch" && (Lr = { x: e.clientX, y: e.clientY }), !(!b.document || S.canvas.hidden) && (zi(e.target) || (S.canvas.dataset.pointerFocus = "", document.activeElement !== S.canvas && S.canvas.focus({ preventScroll: !0 })));
}
window.addEventListener("keyup", (e) => {
  Iy(e) || e.code === "Space" && (ns && e.preventDefault(), ns = !1, S.stageViewport.classList.remove("pan-ready"));
});
window.addEventListener("blur", () => {
  ns = !1, S.stageViewport.classList.remove("pan-ready"), Nr?.();
});
S.stageViewport.addEventListener("pointerdown", (e) => {
  if (tP(e), e.button !== 1 && !(ns && e.button === 0)) {
    Rn();
    return;
  }
  e.preventDefault(), e.stopPropagation(), Nr?.();
  let t = { x: e.clientX, y: e.clientY };
  S.stageViewport.classList.add("panning");
  const n = (s) => {
    s.pointerId === e.pointerId && (ON(s.clientX - t.x, s.clientY - t.y), t = { x: s.clientX, y: s.clientY });
  }, o = () => {
    window.removeEventListener("pointermove", n), window.removeEventListener("pointerup", r), window.removeEventListener("pointercancel", r), window.removeEventListener("blur", o), S.stageViewport.classList.remove("panning"), Nr === o && (Nr = null), wt && (Rn(), Zn());
  }, r = (s) => {
    if (s.pointerId !== e.pointerId || (o(), e.button !== 0 || s.type !== "pointerup")) return;
    const a = (i) => {
      i.preventDefault(), i.stopPropagation();
    };
    window.addEventListener("click", a, { capture: !0, once: !0 }), window.setTimeout(() => window.removeEventListener("click", a, { capture: !0 }), 0);
  };
  Nr = o, window.addEventListener("pointermove", n), window.addEventListener("pointerup", r), window.addEventListener("pointercancel", r), window.addEventListener("blur", o, { once: !0 });
}, { capture: !0 });
const nP = Qk(
  S.stage,
  S.overlay,
  () => !!(b.document && !b.drag && !yt && !Jn.active && !b.editingText && !ns && !Nr && !Rt.isOpen() && !rs()),
  (e, t) => {
    !e.length && !b.selection.length || (b.selection = t ? [.../* @__PURE__ */ new Set([...b.selection, ...e])] : e, At(), ut(), it());
  }
), oP = 'button, a[href], summary, [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="tab"], [role="treeitem"]', ab = 'dialog, [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]';
function rP(e) {
  if (!b.document || S.canvas.hidden || b.editingText || dt.isOpen() || Rt.isOpen()) return !1;
  const t = e instanceof Element ? e : null;
  return !t || t === document.body || t === document.documentElement ? !0 : zi(t) || t.closest(ab) ? !1 : t === S.canvas || !sb && eP() ? !0 : S.stageViewport.contains(t) && !t.closest(oP);
}
function zi(e) {
  const t = e;
  return t ? t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable : !1;
}
function ib() {
  if (b.drag || yt || b.editingText || dt.isOpen() || Bo.isOpen()) return;
  const e = [], t = (a, i, c, d = "commands.actions", u) => {
    const p = sh.find((h) => h.label === a);
    e.push({
      id: a,
      label: f(a),
      group: f(d),
      icon: i,
      run: c,
      keywords: u,
      hint: p ? uh(p.id) : void 0
    });
  };
  t("projects.newButton", "ph-plus", () => S.newProject.click()), t("settings.openButton", "ph-gear-six", () => S.settings.click()), t("shortcuts.title", "ph-keyboard", Bo.shortcuts), t("agents.dialogTitle", "ph-plugs-connected", () => S.agents.click()), t("fonts.openTools", "ph-text-aa", () => {
    He("fonts", () => nr(), "read");
  });
  const n = b.document;
  if (n) {
    t("home.button", "ph-house", Ou), t("export.openButton", "ph-export", () => S.exportButton.click()), t("projects.reloadButton", "ph-arrows-clockwise", () => S.reload.click()), S.undo.disabled || t("history.undo", "ph-arrow-counter-clockwise", () => S.undo.click()), S.redo.disabled || t("history.redo", "ph-arrow-clockwise", () => S.redo.click()), t("shortcuts.panelsToggle", "ph-sidebar", () => S.panelsToggle.click());
    const a = `guide ${f("guides.section")}`;
    t("editor.canvasSizeBackground", "ph-frame-corners", () => S.editCanvas.click(), void 0, a), t("guides.add", "ph-line-segments", () => {
      S.editCanvas.click();
      const i = document.querySelector("#guide-new-position");
      i?.focus(), i?.scrollIntoView({ block: "center" });
    }, void 0, a);
    for (const { name: i, label: c, icon: d } of Qx)
      t(c, d, () => Ui(i), "view.menu", i === "guides" ? a : void 0);
    for (const [i, c] of [
      ["properties", "properties.tab"],
      ["layers", "layers.tab"],
      ["history", "history.tab"],
      ["activity", "activity.tab"]
    ])
      t(c, "ph-sidebar-simple", () => {
        sn() && Mn(), An(!0), Mo(i);
      });
    for (const [, i, c] of ta)
      c !== S.addFonts && t(i, "ph-plus", () => c.click());
    for (const i of Du(bt(), To("palette")))
      i.kind === "item" && !i.disabled && t(i.key, i.icon, i.run, "editor.selectionTools");
    t("canvas.zoomFitButton", "ph-corners-out", () => S.zoomFit.click(), "canvas.zoomLabel");
    for (const i of [25, 50, 100, 200, 400, 800])
      e.push({
        id: `zoom-${i}`,
        group: f("canvas.zoomLabel"),
        label: `${i}%`,
        icon: "ph-magnifying-glass",
        run: () => hs(i / 100)
      });
  }
  for (const a of de.all)
    e.push({
      id: `tab-${a.id}`,
      group: f("commands.open"),
      label: Al(a),
      icon: "ph-tabs",
      keywords: a.id,
      run: () => {
        a !== de.active && Oi(a.id);
      }
    });
  for (const a of Wy) {
    const i = a.name || a.id;
    de.has(a.id) || e.push({
      id: `project-${a.id}`,
      group: f("projects.recentLabel"),
      label: i,
      keywords: a.id,
      icon: "ph-folder-open",
      run: () => Oi(a.id)
    }), a.isTemplate && e.push({
      id: `template-${a.id}`,
      group: f("home.useTemplate"),
      label: i,
      keywords: a.id,
      icon: "ph-copy",
      run: () => Bu(a.id, i)
    });
  }
  if (n)
    for (const [a, { layer: i }] of De(Re(n)).entries())
      e.push({
        id: `layer-${i.id}`,
        group: f("layers.tab"),
        icon: "ph-stack",
        label: pb(i, a),
        keywords: i.type === "text" ? i.text.slice(0, 160) : i.type,
        run: () => {
          b.document?.id === n.id && hb(i.id);
        }
      });
  const o = bu(), r = o?.type === "text" && ht(o), s = tn.get("palette") ?? null;
  for (const a of fo.families)
    e.push({
      id: `font-${a}`,
      group: f(r ? "commands.font" : "commands.browseFont"),
      label: a,
      icon: "ph-text-aa",
      run: () => {
        r ? o.fontFamily !== a && Ro(s, () => {
          ge("change font", { op: "update", id: o.id, fontFamily: a });
        }) : He("fonts", async () => {
          await nr();
          const i = document.querySelector(`#font-list [data-family="${CSS.escape(a)}"]`);
          i && (i.tabIndex = -1, i.focus());
        }, "read");
      }
    });
  Rt.close(), Qn(!1), Bo.open(e);
}
Z("command-palette").addEventListener("click", ib);
window.addEventListener("keydown", (e) => {
  if (Bo.isOpen() || En.busy() || e.isComposing || e.defaultPrevented) return;
  if (Jn.active) {
    e.preventDefault(), e.key === "Escape" && Jn.cancel();
    return;
  }
  if (b.drag) {
    Iy(e) || e.preventDefault();
    return;
  }
  const t = (u) => ef(u, e).length > 0, n = e.target instanceof Element && e.target.closest(ab);
  if (!n && !dt.isOpen() && !b.editingText && !b.drag && !yt && (t("commands") || t("shortcuts") && !zi(e.target))) {
    e.preventDefault(), t("commands") ? ib() : Bo.shortcuts();
    return;
  }
  if (!b.project && e.key !== "Escape" || n && !dt.isOpen() && !Rt.isOpen()) return;
  if (e.key === "Escape" && yt) {
    e.preventDefault(), Qo();
    return;
  }
  const o = ef("panels.toggle", e);
  if (o.includes("global")) {
    e.preventDefault(), Eo(!Ar());
    return;
  }
  const r = (t("undo") || t("redo")) && e.target instanceof Element && e.target.matches("[data-untouched]");
  if (zi(e.target) && !r) return;
  if (o.includes("canvas") && e.target === S.canvas && !S.canvas.hidden && !b.editingText && !dt.isOpen() && !Rt.isOpen() && !S.templatesPanel.classList.contains("open") && !(document.activeElement instanceof Element && document.activeElement.closest("[data-resize-handle], .rotation-handle"))) {
    e.preventDefault(), Eo(!Ar());
    return;
  }
  if (e.target instanceof Element && e.target.closest("button[data-text-align]") && (e.key === "Enter" || e.code === "Space")) return;
  if (e.code === "Space") {
    if (!rP(e.target)) return;
    ns = !0, S.stageViewport.classList.add("pan-ready"), e.preventDefault();
    return;
  }
  if (t("rulers")) {
    if (S.canvas.hidden) return;
    e.preventDefault(), Ui("rulers");
    return;
  }
  if (t("undo") || t("redo")) {
    e.preventDefault(), (e.shiftKey ? S.redo : S.undo).click();
    return;
  }
  if (t("copy")) {
    e.preventDefault(), Di();
    return;
  }
  if (t("cut")) {
    e.preventDefault(), bt().every(ht) && Di() && Qs("cut layers");
    return;
  }
  if (t("paste")) {
    e.preventDefault(), qy();
    return;
  }
  if (t("duplicate")) {
    e.preventDefault();
    const u = bt();
    u.length && u.every(ht) && rn("duplicate", u.map((p) => ({ op: "duplicate", id: p.id })));
    return;
  }
  if (t("group") || t("ungroup")) {
    e.preventDefault();
    const u = bt();
    if (e.shiftKey) {
      const p = u.length === 1 && u[0]?.type === "group" ? u[0] : null;
      p && ge("ungroup", { op: "ungroup", id: p.id });
    } else u.length > 1 && u.every(ht) && ge("group", { op: "group", ids: u.map((p) => p.id) });
    return;
  }
  if (t("context")) {
    e.preventDefault();
    const u = S.canvas.getBoundingClientRect();
    ea(u.left + u.width / 2, u.top + u.height / 2);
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
    if (!S.addPanel.classList.contains("collapsed") && !Ar()) {
      e.preventDefault(), UN();
      return;
    }
    b.selection = [], Rt.close(), Qn(!1), At(), it(), ut();
    return;
  }
  const s = bu(), a = bt();
  if (t("edit") && s?.type === "text" && ht(s)) {
    e.preventDefault(), tr(s.id);
    return;
  }
  if (a.length === 0 || a.some((u) => !ht(u))) return;
  if (t("delete")) {
    e.preventDefault(), Qs();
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
    const u = Dy(a.map((h) => h.id)), p = jt();
    rn("nudge selection", u.map((h) => ({ op: "move", id: h, dx: d[0], dy: d[1] })), p, ya(p, u));
  }
});
function $r() {
  Gt(), Eo(!1, !1), wd(null), S.canvas.hidden = !0, S.canvasControlsRoot.hidden = !0, S.canvasHints.hidden = !0, Fy(), IN(), Xy(), na === "add-fonts-section" && Mn(), Xn.setOpen(!1), S.canvasEmpty.hidden = !1, xn.show(), Ll(), S.undo.disabled = !0, S.redo.disabled = !0, S.version.textContent = "–", At(), it(), ut();
}
function _u() {
  return de.size < Hr ? !0 : (he(f("home.tabLimit", { max: Hr }), "error"), !1);
}
async function lb(e) {
  try {
    return await Ol(e), !0;
  } catch (t) {
    const n = t instanceof Me ? ls(t) : String(t);
    return he(f("home.createdClosed", { id: e, error: n }), "error"), xn.refresh(), !1;
  }
}
async function cb(e, t) {
  try {
    await Promise.all([As.pause(e), qo.pause(e), Sd(e), vy()]);
    const n = await t();
    return As.forget(e), qo.forget(e), xn.forget(e), ka.delete(e), n;
  } catch (n) {
    throw jd(e), As.resume(e), qo.resume(e), n;
  }
}
function db(e, t) {
  pa("projects.renameTitle", "common.name", "projects.rename", (n) => {
    He("rename project", async () => {
      const o = await cb(e, () => ew(e, n));
      he(f("projects.renamed", { oldName: t ?? e, newName: n }));
      const r = de.find(e);
      r && de.rename(e, o.project) && (r.record.state.project = o.project, Q1(e, o.project), xu(e), Ki(e, null), Kt === e && (Kt = o.project), jd(o.project), Gn()), await Ol(), r && de.active === r && (Po.setCurrentProject(o.project), await St()), cn();
    });
  });
}
function Bu(e, t) {
  pa("projects.duplicateTitle", "common.name", "projects.duplicate", (n) => {
    He("copy project", async () => {
      if (!_u()) return;
      const o = await tw(e, n);
      await lb(o.id) && he(f("projects.duplicated", { name: t ?? e, newName: o.id }));
    });
  });
}
function ub(e, t) {
  const n = t && t !== e ? `${t} (${e})` : e, o = f("projects.deleteConfirm", { name: n });
  window.confirm(o) && He("delete project", async () => {
    await cb(e, () => nw(e)), await VN(e), he(f("projects.deleted", { name: n })), await Ol();
  });
}
S.renameProject.addEventListener("click", () => {
  const e = b.project;
  e && (dt.isOpen() && dt.close(), db(e, b.document?.name ?? null));
});
S.duplicateProject.addEventListener("click", () => {
  const e = b.project;
  e && (dt.isOpen() && dt.close(), Bu(e, b.document?.name ?? null));
});
S.deleteProject.addEventListener("click", () => {
  const e = b.project;
  e && (dt.isOpen() && dt.close(), ub(e, b.document?.name ?? null));
});
function Fi(e = lo + 1) {
  return qi("", e, { sort: "modified" });
}
async function fb() {
  try {
    Po.setPageSets(await $x());
  } catch (e) {
    console.error("could not read the page sets", e);
  }
}
async function Ol(e, t = !1) {
  e && (S.search.value = "");
  const n = S.search.value.trim(), o = await (n ? qi(n) : Fi());
  Vu(o.projects, n, o.unreadable), t || (fb(), e ? await Ea(e) : await xn.refresh(n ? void 0 : o));
}
function Vu(e, t, n = []) {
  mb = pu({ projects: [...e], unreadable: [...n] }), t || (Wy = e);
  for (const o of e) o.name && ka.set(o.id, o.name);
  Po.setProjects(e, t, b.project, n);
}
let _i = [], _n = [], Na = !1, li = 0, ci = !1;
function pb(e, t) {
  if (e.name) return e.name;
  const n = yd(e), o = n === "rect" ? "shapes.rectangle" : n === "ellipse" ? "shapes.ellipse" : n === "path" ? "shapes.path" : n === "line" ? "shapes.line" : e.type === "text" ? "toolbar.textButton" : "editor.layerGeneric";
  return `${f(o)} ${ve(t + 1)}`;
}
function Bp(e) {
  const t = /* @__PURE__ */ new Map();
  for (const [n, { layer: o }] of De(Re(e)).entries())
    t.set(o.id, pb(o, n));
  return t;
}
function pr() {
  const e = b.document, t = /* @__PURE__ */ new Map();
  function n(o) {
    const r = de.find(o.project)?.record.state.document;
    if (!(!r || r.id !== o.documentId))
      return t.has(r) || t.set(r, Bp(r)), t.get(r);
  }
  Nx({
    agents: _i,
    polling: Na,
    workspace: lk(_n, ka, e ? void 0 : n),
    project: e && b.project ? ck(_n, b.project, e.id, vn, Bp(e)) : []
  });
}
function dd(e) {
  _i = e, xc(e.length);
}
async function Vp(e) {
  return b.project !== e.project && await Ea(e.project), b.project !== e.project ? !1 : !b.document || b.document.id !== e.documentId ? (he(f("activity.layerMissing"), "error"), !1) : !0;
}
function hb(e) {
  const t = b.document && ow(b.document, e);
  if (!t) {
    he(f("activity.layerMissing"), "error");
    return;
  }
  b.selection = [e], it(), ut(), At(), sn() && An(!1), Rn();
  const n = va(), o = fs();
  b.pan = {
    x: (S.stageViewport.clientWidth + o.left - o.right) / 2 - (t.x + t.width / 2) * n,
    y: (S.stageViewport.clientHeight + o.top - o.bottom) / 2 - (t.y + t.height / 2) * n
  }, Lu(b.pan), Zn(), S.canvas.focus({ preventScroll: !0 });
}
fx({
  open() {
    if (!b.project) {
      rw();
      return;
    }
    sn() && Mn(), An(!0), Mo("activity"), document.getElementById("activity-tab")?.focus();
  },
  focus(e) {
    He("focus layer", async () => {
      !e.canFocus || !e.layerId || !await Vp(e) || hb(e.layerId);
    }, "read");
  },
  undo(e) {
    He("undo agent step", async () => {
      if (!(!e.canUndo || !await Vp(e))) {
        try {
          const t = await Ch(e.project, {
            agentTransaction: e.transaction,
            expectedVersion: e.version
          });
          he(f("status.undoDone", { version: t.version }));
        } catch (t) {
          if (t instanceof Me && (t.code === "agentStepChanged" || t.code === "versionConflict")) {
            await St(), Hu(), he(f("activity.agentStepChanged"), "error");
            return;
          }
          throw t;
        }
        await St();
      }
    });
  }
});
async function Hu() {
  const e = ++li, t = _n, n = _i;
  try {
    const o = await sw();
    if (e !== li || o.type !== "snapshot") return;
    n === _i && dd(o.agents);
    const r = _n;
    _n = ik(o.activity, t, r);
    for (const { id: s, record: a } of de.all) {
      const i = _n.find((c) => c.project === s && c.documentId === a.state.document?.id);
      i && !r.some((c) => c.transaction === i.transaction && c.project === s) && Bn(!1, { project: s, documentId: i.documentId, edit: i });
    }
    pr();
  } catch {
    e === li && Na && gb();
  }
}
function sP(e) {
  switch (e.type) {
    case "agents":
      dd(e.agents), lw(e.agents);
      return;
    case "snapshot":
      li++, dd(e.agents), _n = e.activity.slice().reverse(), Bn(ci), ci && Ls(), ci = !0;
      break;
    case "project": {
      const t = e.activity;
      _n = ak(_n, t);
      const n = b.project === t.project && xo();
      if (Bn(!1, { project: t.project, documentId: t.documentId, edit: t }), t.project === b.project && b.document && t.documentId !== b.document.id && Ls(), n) return;
      break;
    }
    case "assets":
      Bn(!1, e);
      break;
    case "workspace":
      Ls(), Hu(), Bn(!0);
      return;
  }
  pr();
}
let mb = "", Hp = !0;
async function gb() {
  if (Hp)
    try {
      const { count: e } = await aw();
      (!ci || Na) && xc(e);
    } catch (e) {
      e instanceof Me && e.code.startsWith("http4") && (Hp = !1, xc(null));
    }
}
let _t = null;
function aP(e) {
  return e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || e instanceof HTMLElement && e.isContentEditable;
}
document.addEventListener("input", (e) => {
  e.target === S.search || e.target instanceof Node && S.canvasEmpty.contains(e.target) || aP(e.target) && (_t = e.target);
}, !0);
document.addEventListener("change", (e) => {
  e.target === _t && (_t = null);
}, !0);
document.addEventListener("focusout", (e) => {
  e.target === _t && (_t = null);
}, !0);
function iP() {
  return _t !== document.activeElement && (_t = null), _t instanceof HTMLInputElement && _t.type === "number" && Ut?.form.contains(_t) || _t instanceof Element && _t.closest("#guides-panel") ? !1 : _t !== null;
}
function vb() {
  return document.visibilityState === "visible" && !En.busy() && !Bo.isOpen() && !document.querySelector("[data-scrubbing]") && !b.drag && !yt && !wt && !b.editingText && !iP() && Ks() && !document.body.classList.contains("stopped");
}
function xo() {
  return !Kc && vb();
}
const Vt = /* @__PURE__ */ new Map();
let Pa = !1, ud = 0, fd, pd = !1, Ss = 0;
function Bn(e, t) {
  if (Ks()) {
    if (e)
      for (const { id: n, record: o } of de.all) {
        const r = o.state.document;
        r && !Vt.has(n) && Vt.set(n, { project: n, documentId: r.id });
      }
    t && de.has(t.project) && Vt.set(t.project, t), (!t || t.project !== b.project) && (Pa = !0, ud++), zl();
  }
}
function zl(e = 0) {
  pd || document.visibilityState !== "visible" || !Ks() || !Pa && !Vt.size || (window.clearTimeout(fd), !e && xo() ? dP() : fd = window.setTimeout(() => zl(), e || 100));
}
document.addEventListener("visibilitychange", () => {
  !b.project && document.visibilityState === "visible" ? Bn(!1) : zl(), b.project && document.visibilityState === "visible" && Ls();
});
async function lP(e) {
  const { project: t, documentId: n, edit: o } = e, r = de.find(t), s = r?.record.state.document;
  if (!r || !s || n !== s.id) return;
  const a = r === de.active, i = a ? vn : r.record.historySnapshot;
  if (o && o.transaction === i?.entries.at(-1)?.transaction && o.version === Te(s)) return;
  const c = await It.outcome(a ? "follow" : "follow tab", async () => {
    const d = await oa(t, tt({ project: t, document: n }));
    if (de.find(t) !== r || d.id !== n) return;
    if (!vb() || It.size) {
      Vt.get(t) === e && Vt.set(t, { ...e });
      return;
    }
    const u = Te(s) === Te(d) && JSON.stringify(s) === JSON.stringify(d);
    if (u) for (const p of [s, $t(s)]) ph(p, Mt(d));
    if (r === de.active)
      u ? hy() : ur(d), o?.actor.kind === "agent" && o.version === Te(d) && yx([...o.created, ...o.changed], o.actor.detail ?? null, u ? s : d);
    else {
      if (u) return;
      const p = r.record;
      p.state.document = d, p.thumbnailRevision++;
      const h = new Set(De(Re(d)).map(({ layer: v }) => v.id));
      p.state.selection = p.state.selection.filter((v) => h.has(v)), p.historySnapshot = null, de.markChanged(t), b.project || pr(), cn();
    }
  }, { background: !0 });
  if (c.status === "refused") {
    const d = c.error;
    if (d instanceof Me && d.code === "noSuchProject") {
      Pa = !0;
      return;
    }
    if (d instanceof Me && d.code === "noSuchPage") {
      r === de.active && cs(t);
      return;
    }
    throw d;
  }
}
async function cP() {
  const e = ud, t = S.search.value.trim(), n = await Fi();
  if (!xo()) return;
  if (xn.refresh(n, !0), !S.projectMenu.parentElement.hasAttribute("data-open")) {
    const s = t ? await qi(t) : n;
    if (!xo() || t !== S.search.value.trim()) return;
    pu(s) !== mb && Vu(s.projects, t, s.unreadable);
  }
  let o = n.projects, r = lo + 1;
  for (; o.length === r && de.all.some((s) => !o.some((a) => a.id === s.id)); )
    if (r *= 2, o = (await Fi(r)).projects, !xo()) return;
  for (const { id: s, record: a } of de.all) {
    const i = a.state.document, c = o.find((d) => d.id === s);
    i && c && c.documentId === i.id && c.version !== Te(i) && !Vt.has(s) && Vt.set(s, { project: s, documentId: i.id });
  }
  e === ud && (Pa = !1);
}
async function dP() {
  pd = !0;
  try {
    const e = b.project && Vt.get(b.project), t = [...Vt.values()];
    e && t.sort((n, o) => +(o === e) - +(n === e));
    for (const n of t) {
      if (!xo()) break;
      Vt.get(n.project) === n && (await lP(n), Vt.get(n.project) === n && xo() && Vt.delete(n.project));
    }
    Pa && xo() && await cP(), Ss = 0;
  } catch {
    Ss = Math.min(5e3, Ss ? Ss * 2 : 300);
  } finally {
    pd = !1, zl(Ss);
  }
}
const uP = dk({
  receive: sP,
  polling(e) {
    Na = e, pr(), Ls();
  },
  poll() {
    document.visibilityState === "visible" && (Hu(), Bn(!1), b.project && ot.get(b.project) && cs(b.project));
  }
});
S.shutdown.addEventListener("click", () => {
  window.confirm(f("projects.stopConfirm")) && He("stop", async () => {
    await iw(), uP(), window.clearTimeout(fd), S.shutdown.disabled = !0, document.body.classList.add("stopped"), he(f("app.stopped"));
  });
});
He("start", async () => {
  const [e, t] = await Promise.all([A1, I1]), n = uu(t).projects.length === 0 ? requestAnimationFrame(() => xn.showLoading()) : null, o = await M1;
  n !== null && cancelAnimationFrame(n), S.shutdown.hidden = !e.canShutdown, Gr = cC(e.version), Z("setting-version").textContent = e.version, Z("setting-executable").textContent = e.executable ?? "—";
  const r = fb();
  gb(), Jv();
  const s = "error" in o ? null : o;
  s && Vu(s.projects, "", s.unreadable);
  const a = await KC();
  if (await HN(s ? new Set(s.projects.map((i) => i.id)) : null, t, a?.view), a?.view.home && de.active && await Jy(), de.active || (cn(), Ll(), "error" in o ? xn.showError(o.error) : xn.show(o)), await Promise.all([r, q1]), a) {
    const i = a.canvasDropped ? ` ${f("updates.canvasDropped")}` : "";
    a.view.tabs.some((c) => de.find(c.id)?.record.state.document?.id !== c.document) ? he(`${f("updates.partial")}${i}`, "error") : (gv(), he(
      `${f(a.rolledBack ? "updates.restored" : "updates.completed", { version: e.version })}${i}`,
      a.rolledBack ? "error" : "info"
    ));
  } else he(f("status.ready", { version: e.version }));
}, "read");
