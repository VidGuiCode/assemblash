import { m as Nu, n as Wi, c as kn, u as He, a as Ss, b as Pu, d as hg, O as es, g as go, F as mg, e as gg, f as Tu, A as Mu, P as Nt, i as vg, h as Cs, j as Rc, C as Ru, k as Iu, l as Au, R as Du, o as Lu, s as Ou, p as bg, q as yg, r as xg, t as wg, v as jg, w as Sg, x as Cg, y as kg, z as Eg, B as Ng, D as Xl, E as Pg, G as xi, H as Tg, I as Mg, J as Rg, K as Jl, L as Zl, M as Ig, N as ts, Q as Ue, S as Ag, T as Pe, U as Ui, V as Dg, W as na, X as Ki, Y as Lg, Z as $u, _ as Og, $ as Ql, a0 as $g, a1 as zg, a2 as Fg, a3 as zu, a4 as $a, a5 as Fu, a6 as _g, a7 as ks, a8 as Bg, a9 as Vg, aa as Yo, ab as Hg, ac as _u, ad as ed, ae as td, af as Bu, ag as Oe, ah as Re, ai as Lr, aj as ns, ak as qg, al as Wg, am as nd, an as Ug, ao as Ic, ap as Kg, aq as Vu, ar as Mr, as as Gi, at as Es, au as dn, av as Gg, aw as Er, ax as ur, ay as Hu, az as Yg, aA as Xg, aB as Jg, aC as Zg, aD as Qg, aE as qu, aF as Ns, aG as od, aH as ev, aI as tv, aJ as nv, aK as ov, aL as rv, aM as av, aN as sv, aO as Wu, aP as Uu, aQ as pr, aR as iv, aS as cv, aT as lv, aU as Ku, aV as dv, aW as uv, aX as pv, aY as Gu, aZ as Ac, a_ as fv, a$ as Dc, b0 as hv, b1 as mv, b2 as gv, b3 as vv, b4 as Xo, b5 as Yu, b6 as bv, b7 as yv, b8 as Xu, b9 as xv, ba as Ju, bb as wv, bc as Lc, bd as Zu, be as Oc, bf as $c, bg as jv, bh as Qu, bi as Sv, bj as Cv, bk as kv, bl as Ev, bm as Nv, bn as Pv, bo as Tv, bp as Mv, bq as Rv, br as Iv, bs as Av, bt as ep, bu as Dv, bv as Lv, bw as Ov, bx as rd, by as ad, bz as Gn, bA as $v, bB as zv, bC as Fv, bD as tp, bE as _v, bF as Bv, bG as Vv, bH as Hv, bI as qv, bJ as Wv, bK as Uv, bL as Kv, bM as Yi, bN as Gv, bO as Yv, bP as Xv, bQ as Jv, bR as Zv, bS as Qv, bT as eb } from "./chunk-main.js";
import { K as os, r as f, M as tb, z as Ps, p as Jo, t as mn, N as nb, O as ob, f as me, u as re, C as np, F as vo, Q as zc, j as s, B as oe, a as Ie, c as Le, x as Be, b as _t, S as Et, E as rb, i as wn, V as Ts, D as rs, P as Dt, v as op, W as rp, X as ab, Y as sb, Z as ib, _ as Fc, $ as _c, U as on, a0 as Yn, d as dt, w as xt, g as tt, k as _e, I as zt, a1 as as, l as cb, H as Ms, a2 as fr, h as ap, a3 as lb, e as Rs, A as nn, R as Lo, a4 as sd, a5 as za, L as sp, m as ze, n as Te, T as X, o as te, G as we, a6 as db, J as Bc } from "./chunk-mantine-root.js";
import { u as ub, I as It, T as id, S as fe } from "./chunk-Title.js";
import { t as u, formatNumber as xe, formatCount as it, getLocale as hr, setLocale as pb } from "./i18n.js";
function ss(e, t) {
  return (n) => {
    if (typeof n != "string" || n.trim().length === 0) throw new Error(t);
    return `${e}-${n}`;
  };
}
function fb(e, t) {
  return e in t ? os(t[e]) : os(e);
}
function hb(e, t) {
  const n = e.map((o) => ({
    value: o,
    px: fb(o, t)
  }));
  return n.sort((o, r) => o.px - r.px), n;
}
function _o(e) {
  return typeof e == "object" && e !== null ? "base" in e ? e.base : void 0 : e;
}
function _n(e, t, n) {
  return t === void 0 && n === void 0 ? e : t !== void 0 && n === void 0 ? Math.max(e, t) : Math.min(t === void 0 && n !== void 0 ? e : Math.max(e, t), n);
}
function mb(e, t) {
  if (e === t || Number.isNaN(e) && Number.isNaN(t)) return !0;
  if (!(e instanceof Object) || !(t instanceof Object)) return !1;
  const n = Object.keys(e), { length: o } = n;
  if (o !== Object.keys(t).length) return !1;
  for (let r = 0; r < o; r += 1) {
    const a = n[r];
    if (!(a in t) || e[a] !== t[a] && !(Number.isNaN(e[a]) && Number.isNaN(t[a]))) return !1;
  }
  return !0;
}
function $o(e) {
  const t = f.useRef(e);
  return f.useEffect(() => {
    t.current = e;
  }), f.useMemo(() => ((...n) => t.current?.(...n)), []);
}
function Is(e, t) {
  const { delay: n, flushOnUnmount: o, leading: r, maxWait: a } = typeof t == "number" ? {
    delay: t,
    flushOnUnmount: !1,
    leading: !1,
    maxWait: void 0
  } : t, i = $o(e), c = f.useRef(0), l = f.useRef(0), d = f.useRef(null), p = f.useMemo(() => {
    const h = Object.assign((...m) => {
      window.clearTimeout(c.current), d.current = m;
      const g = h._isFirstCall;
      h._isFirstCall = !1;
      function v() {
        window.clearTimeout(c.current), window.clearTimeout(l.current), c.current = 0, l.current = 0, h._isFirstCall = !0, h._hasPendingCallback = !1;
      }
      function y() {
        a !== void 0 && l.current === 0 && (l.current = window.setTimeout(() => {
          if (c.current !== 0) {
            const E = d.current;
            v(), i(...E);
          }
        }, a));
      }
      if (r && g) {
        i(...m);
        const E = () => {
          v();
        }, j = () => {
          c.current !== 0 && (v(), i(...m));
        }, C = () => {
          v();
        };
        h.flush = j, h.cancel = C, c.current = window.setTimeout(E, n), y();
        return;
      }
      if (r && !g) {
        h._hasPendingCallback = !0;
        const E = () => {
          c.current !== 0 && (v(), i(...m));
        }, j = () => {
          v();
        };
        h.flush = E, h.cancel = j;
        const C = () => {
          v();
        };
        c.current = window.setTimeout(C, n), y();
        return;
      }
      h._hasPendingCallback = !0;
      const x = () => {
        c.current !== 0 && (v(), i(...m));
      }, w = () => {
        v();
      };
      h.flush = x, h.cancel = w, c.current = window.setTimeout(x, n), y();
    }, {
      flush: () => {
      },
      cancel: () => {
      },
      isPending: () => h._hasPendingCallback,
      _isFirstCall: !0,
      _hasPendingCallback: !1
    });
    return h;
  }, [
    i,
    n,
    r,
    a
  ]);
  return f.useEffect(() => () => {
    o ? p.flush() : p.cancel();
  }, [p, o]), p;
}
function gb(e, t) {
  return tb("(prefers-color-scheme: dark)", e === "dark", t) ? "dark" : "light";
}
const vb = (e) => (e + 1) % 1e6;
function bb() {
  const [, e] = f.useReducer(vb, 0);
  return e;
}
function yb(e, t, n) {
  const o = f.useEffectEvent(t);
  f.useEffect(() => (window.addEventListener(e, o, n), () => window.removeEventListener(e, o, n)), [e]);
}
function ip(e) {
  return {
    x: _n(e.x, 0, 1),
    y: _n(e.y, 0, 1)
  };
}
function cp(e, t, n = "ltr") {
  const o = f.useRef(!1), r = f.useRef(!1), a = f.useRef(0), i = f.useRef(null), [c, l] = f.useState(!1);
  return f.useEffect(() => (o.current = !0, () => {
    i.current?.();
  }), []), {
    ref: f.useCallback((d) => {
      const p = ({ x: j, y: C }) => {
        cancelAnimationFrame(a.current), a.current = requestAnimationFrame(() => {
          if (o.current && d) {
            d.style.userSelect = "none";
            const T = d.getBoundingClientRect();
            if (T.width && T.height) {
              const D = _n((j - T.left) / T.width, 0, 1);
              e({
                x: n === "ltr" ? D : 1 - D,
                y: _n((C - T.top) / T.height, 0, 1)
              });
            }
          }
        });
      }, h = () => {
        document.addEventListener("mousemove", x), document.addEventListener("mouseup", v), document.addEventListener("touchmove", E, { passive: !1 }), document.addEventListener("touchend", v);
      }, m = () => {
        document.removeEventListener("mousemove", x), document.removeEventListener("mouseup", v), document.removeEventListener("touchmove", E), document.removeEventListener("touchend", v);
      }, g = () => {
        !r.current && o.current && (r.current = !0, typeof t?.onScrubStart == "function" && t.onScrubStart(), l(!0), h());
      }, v = () => {
        r.current && o.current && (r.current = !1, l(!1), m(), setTimeout(() => {
          typeof t?.onScrubEnd == "function" && t.onScrubEnd();
        }, 0));
      }, y = (j) => {
        g(), j.preventDefault(), x(j);
      }, x = (j) => p({
        x: j.clientX,
        y: j.clientY
      }), w = (j) => {
        j.cancelable && j.preventDefault(), g(), E(j);
      }, E = (j) => {
        j.cancelable && j.preventDefault(), p({
          x: j.changedTouches[0].clientX,
          y: j.changedTouches[0].clientY
        });
      };
      return d?.addEventListener("mousedown", y), d?.addEventListener("touchstart", w, { passive: !1 }), i.current = () => {
        m(), cancelAnimationFrame(a.current);
      }, () => {
        d && (d.removeEventListener("mousedown", y), d.removeEventListener("touchstart", w));
      };
    }, [n, e]),
    active: c
  };
}
function xb(e, t) {
  if (!e || !t) return !1;
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n += 1) if (!mb(e[n], t[n])) return !1;
  return !0;
}
function wb(e) {
  const t = f.useRef([]), n = f.useRef(0);
  return xb(t.current, e) || (t.current = e, n.current += 1), [n.current];
}
function cd(e, t) {
  f.useEffect(e, wb(t));
}
function jb(e, t, n = { autoInvoke: !1 }) {
  const o = f.useRef(null), r = $o(e), a = f.useCallback((...c) => {
    o.current || (o.current = window.setTimeout(() => {
      r(...c), o.current = null;
    }, t));
  }, [t]), i = f.useCallback(() => {
    o.current && (window.clearTimeout(o.current), o.current = null);
  }, []);
  return f.useEffect(() => (n.autoInvoke && a(), i), [i, a]), {
    start: a,
    clear: i
  };
}
function Sb(e) {
  const t = f.useRef(void 0);
  return f.useEffect(() => {
    t.current = e;
  }, [e]), t.current;
}
function Cb() {
  const [e, t] = f.useState(!1);
  return Ps(() => {
    t(typeof window < "u" && !kb() && "EyeDropper" in window);
  }, []), {
    supported: e,
    open: f.useCallback((n = {}) => e ? new window.EyeDropper().open(n) : Promise.resolve(void 0), [e])
  };
}
function kb() {
  return navigator.userAgent.includes("OPR");
}
function Eb(e, t, n) {
  const o = f.useRef(null);
  f.useEffect(() => {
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
function Nb() {
  const [e, t] = f.useState(!1);
  return f.useEffect(() => t(!0), []), e;
}
function Pb(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function wi(e) {
  return e.current ? e.current.scrollHeight : "auto";
}
function is(e) {
  return typeof e == "number" && e > 0;
}
function Tb({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: a }) {
  const i = {
    height: 0,
    overflow: "hidden",
    ...a ? {} : { display: "none" }
  }, c = f.useEffectEvent(() => o?.()), l = f.useEffectEvent(() => n?.()), d = f.useRef(null), [p, h] = f.useState(r ? {} : i), [m, g] = f.useState(r ? "entered" : "exited"), v = (j) => {
    mn.flushSync(() => h(j));
  }, y = (j) => {
    v((C) => ({
      ...C,
      ...j
    }));
  }, x = (j) => {
    const C = e ?? Pb(j);
    return { transition: `height ${C}ms ${t}, opacity ${C}ms ${t}` };
  }, w = f.useRef(0);
  Jo(() => {
    w.current += 1;
    const j = w.current, C = () => w.current === j;
    e !== 0 && c(), r ? window.requestAnimationFrame(() => {
      !C() || !d.current || (mn.flushSync(() => g("entering")), y({
        willChange: "height",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!C() || !d.current) return;
        const T = wi(d);
        if (!is(T)) {
          v({}), g("entered"), l();
          return;
        }
        y({
          ...x(T),
          height: T
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!C() || !d.current) return;
      mn.flushSync(() => g("exiting"));
      const T = wi(d);
      if (!is(T)) {
        v(i), g("exited"), l();
        return;
      }
      y({
        ...x(T),
        willChange: "height",
        height: T
      }), window.requestAnimationFrame(() => {
        !C() || !d.current || y({
          height: 0,
          overflow: "hidden"
        });
      });
    });
  }, [r]);
  const E = (j) => {
    if (!(j.target !== d.current || j.propertyName !== "height"))
      if (r) {
        const C = wi(d);
        C === p.height ? v({}) : y({ height: C }), g("entered"), l();
      } else p.height === 0 && (v(i), g("exited"), l());
  };
  return {
    state: m,
    getCollapseProps: (j) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: Nu(d, j?.ref),
      onTransitionEnd: E,
      style: {
        boxSizing: "border-box",
        ...j?.style,
        ...p
      }
    })
  };
}
function Mb(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function ji(e) {
  return e.current ? e.current.scrollWidth : "auto";
}
function Rb({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: a }) {
  const i = {
    width: 0,
    overflow: "hidden",
    ...a ? {} : { display: "none" }
  }, c = f.useEffectEvent(() => o?.()), l = f.useEffectEvent(() => n?.()), d = f.useRef(null), [p, h] = f.useState(r ? {} : i), [m, g] = f.useState(r ? "entered" : "exited"), v = (j) => {
    mn.flushSync(() => h(j));
  }, y = (j) => {
    v((C) => ({
      ...C,
      ...j
    }));
  }, x = (j) => {
    const C = e ?? Mb(j);
    return { transition: `width ${C}ms ${t}, opacity ${C}ms ${t}` };
  }, w = f.useRef(0);
  Jo(() => {
    w.current += 1;
    const j = w.current, C = () => w.current === j;
    e !== 0 && c(), r ? window.requestAnimationFrame(() => {
      !C() || !d.current || (mn.flushSync(() => g("entering")), y({
        willChange: "width",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!C() || !d.current) return;
        const T = ji(d);
        if (!is(T)) {
          v({}), g("entered"), l();
          return;
        }
        y({
          ...x(T),
          width: T
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!C() || !d.current) return;
      mn.flushSync(() => g("exiting"));
      const T = ji(d);
      if (!is(T)) {
        v(i), g("exited"), l();
        return;
      }
      y({
        ...x(T),
        willChange: "width",
        width: T
      }), window.requestAnimationFrame(() => {
        !C() || !d.current || y({
          width: 0,
          overflow: "hidden"
        });
      });
    });
  }, [r]);
  const E = (j) => {
    if (!(j.target !== d.current || j.propertyName !== "width"))
      if (r) {
        const C = ji(d);
        C === p.width ? v({}) : y({ width: C }), g("entered"), l();
      } else p.width === 0 && (v(i), g("exited"), l());
  };
  return {
    state: m,
    getCollapseProps: (j) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: Nu(d, j?.ref),
      onTransitionEnd: E,
      style: {
        boxSizing: "border-box",
        ...j?.style,
        ...p
      }
    })
  };
}
function lp() {
  return typeof process < "u" && process.env, "development";
}
function dp(e) {
  const t = /* @__PURE__ */ new Map();
  return (...n) => {
    const o = JSON.stringify(n);
    if (t.has(o)) return t.get(o);
    const r = e(...n);
    return t.set(o, r), r;
  };
}
function Ib(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
function Fa(e, t = document) {
  const n = t.querySelector(e);
  if (n) return n;
  const o = t.querySelectorAll("*");
  for (let r = 0; r < o.length; r += 1) {
    const a = o[r];
    if (a.shadowRoot) {
      const i = Fa(e, a.shadowRoot);
      if (i) return i;
    }
  }
  return null;
}
function un(e, t = document) {
  const n = [], o = t.querySelectorAll(e);
  n.push(...Array.from(o));
  const r = t.querySelectorAll("*");
  for (let a = 0; a < r.length; a += 1) {
    const i = r[a];
    if (i.shadowRoot) {
      const c = un(e, i.shadowRoot);
      n.push(...c);
    }
  }
  return n;
}
function Qt(e) {
  if (!e) return document;
  const t = e.getRootNode();
  return t instanceof ShadowRoot || t instanceof Document ? t : document;
}
function oa(e, t) {
  return typeof e == "boolean" ? e : t.autoContrast;
}
function ld(e) {
  const t = document.createElement("style");
  return t.setAttribute("data-mantine-styles", "inline"), t.innerHTML = "*, *::before, *::after {transition: none !important;}", t.setAttribute("data-mantine-disable-transition", "true"), e && t.setAttribute("nonce", e), document.head.appendChild(t), () => document.querySelectorAll("[data-mantine-disable-transition]").forEach((o) => o.remove());
}
function Ab({ keepTransitions: e } = {}) {
  const t = f.useRef(Wi), n = f.useRef(-1), o = f.use(nb), r = ob(), a = f.useRef(r?.());
  if (!o) throw new Error("[@mantine/core] MantineProvider was not found in tree");
  const i = (h) => {
    o.setColorScheme(h), t.current = e ? () => {
    } : ld(a.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, c = () => {
    o.clearColorScheme(), t.current = e ? () => {
    } : ld(a.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, l = gb("light", { getInitialValueInEffect: !1 }), d = o.colorScheme === "auto" ? l : o.colorScheme, p = f.useCallback(() => i(d === "light" ? "dark" : "light"), [i, d]);
  return f.useEffect(() => () => {
    t.current?.(), window.clearTimeout(n.current);
  }, []), {
    colorScheme: o.colorScheme,
    setColorScheme: i,
    clearColorScheme: c,
    toggleColorScheme: p
  };
}
function cs(e, t) {
  return Array.isArray(e) ? [...e].reduce((n, o) => ({
    ...n,
    ...cs(o, t)
  }), {}) : typeof e == "function" ? e(t) : e ?? {};
}
const Db = {
  transitionDuration: 200,
  transitionTimingFunction: "ease",
  animateOpacity: !0,
  orientation: "vertical",
  keepMounted: !0,
  keepMountedMode: "activity"
}, up = me((e) => {
  const { children: t, expanded: n, transitionDuration: o, transitionTimingFunction: r, style: a, onTransitionEnd: i, onTransitionStart: c, animateOpacity: l, keepMounted: d, keepMountedMode: p, ref: h, orientation: m, ...g } = re("Collapse", Db, e), v = np(), y = vo(), x = zc(), w = y.respectReducedMotion && x ? 0 : o, E = (m === "horizontal" ? Rb : Tb)({
    expanded: n,
    transitionDuration: w,
    transitionTimingFunction: r,
    onTransitionEnd: i,
    onTransitionStart: c,
    keepMounted: !1
  });
  if (w === 0)
    return d === !0 && (p === "display-none" || v !== "test") ? p === "display-none" ? /* @__PURE__ */ s.jsx(oe, {
      ...g,
      style: {
        ...cs(a, y),
        ...n ? {} : { display: "none" }
      },
      ref: h,
      children: t
    }) : /* @__PURE__ */ s.jsx(f.Activity, {
      mode: n ? "visible" : "hidden",
      children: /* @__PURE__ */ s.jsx(oe, {
        ...g,
        style: a,
        ref: h,
        children: t
      })
    }) : n ? /* @__PURE__ */ s.jsx(oe, {
      ...g,
      style: a,
      ref: h,
      children: t
    }) : null;
  const j = E.state === "exited";
  let C;
  return d === !1 ? C = j ? null : t : d === !0 ? C = p === "display-none" ? t : /* @__PURE__ */ s.jsx(f.Activity, {
    mode: j ? "hidden" : "visible",
    children: t
  }) : C = t, /* @__PURE__ */ s.jsx(oe, {
    ...g,
    ...E.getCollapseProps({
      style: {
        opacity: n || !l ? 1 : 0,
        transition: l ? `opacity ${w}ms ${r}` : "none",
        ...cs(a, y),
        ...d && p === "display-none" && j ? { display: "none" } : {}
      },
      ref: h
    }),
    children: C
  });
});
up.displayName = "@mantine/core/Collapse";
const [Lb, Bt] = kn("ScrollArea.Root component was not found in tree");
function qn(e, t) {
  const n = f.useEffectEvent(t);
  Ps(() => {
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
function Ob(e) {
  const { style: t, ...n } = e, o = Bt(), [r, a] = f.useState(0), [i, c] = f.useState(0), l = !!(r && i);
  return qn(o.scrollbarX, () => {
    const d = o.scrollbarX?.offsetHeight || 0;
    o.onCornerHeightChange(d), c(d);
  }), qn(o.scrollbarY, () => {
    const d = o.scrollbarY?.offsetWidth || 0;
    o.onCornerWidthChange(d), a(d);
  }), l ? /* @__PURE__ */ s.jsx("div", {
    ...n,
    style: {
      ...t,
      width: r,
      height: i
    }
  }) : null;
}
function $b(e) {
  const t = Bt(), n = !!(t.scrollbarX && t.scrollbarY);
  return t.type !== "scroll" && n ? /* @__PURE__ */ s.jsx(Ob, { ...e }) : null;
}
const zb = {
  scrollHideDelay: 1e3,
  type: "hover"
};
function pp(e) {
  const { type: t, scrollHideDelay: n, scrollbars: o, getStyles: r, ref: a, ...i } = re("ScrollAreaRoot", zb, e), [c, l] = f.useState(null), [d, p] = f.useState(null), [h, m] = f.useState(null), [g, v] = f.useState(null), [y, x] = f.useState(null), [w, E] = f.useState(0), [j, C] = f.useState(0), [T, D] = f.useState(!1), [A, k] = f.useState(!1), I = He(a, l);
  return /* @__PURE__ */ s.jsx(Lb, {
    value: {
      type: t,
      scrollHideDelay: n,
      scrollArea: c,
      viewport: d,
      onViewportChange: p,
      content: h,
      onContentChange: m,
      scrollbarX: g,
      onScrollbarXChange: v,
      scrollbarXEnabled: T,
      onScrollbarXEnabledChange: D,
      scrollbarY: y,
      onScrollbarYChange: x,
      scrollbarYEnabled: A,
      onScrollbarYEnabledChange: k,
      onCornerWidthChange: E,
      onCornerHeightChange: C,
      getStyles: r
    },
    children: /* @__PURE__ */ s.jsx(oe, {
      ...i,
      ref: I,
      __vars: {
        "--sa-corner-width": o !== "xy" ? "0px" : `${w}px`,
        "--sa-corner-height": o !== "xy" ? "0px" : `${j}px`
      }
    })
  });
}
pp.displayName = "@mantine/core/ScrollAreaRoot";
function fp(e, t) {
  const n = e / t;
  return Number.isNaN(n) ? 0 : n;
}
function As(e) {
  const t = fp(e.viewport, e.content), n = e.scrollbar.paddingStart + e.scrollbar.paddingEnd, o = (e.scrollbar.size - n) * t;
  return Math.max(o, 18);
}
function hp(e, t) {
  return (n) => {
    if (e[0] === e[1] || t[0] === t[1]) return t[0];
    const o = (t[1] - t[0]) / (e[1] - e[0]);
    return t[0] + o * (n - e[0]);
  };
}
function Fb(e, [t, n]) {
  return Math.min(n, Math.max(t, e));
}
function dd(e, t, n = "ltr") {
  const o = As(t), r = t.scrollbar.paddingStart + t.scrollbar.paddingEnd, a = t.scrollbar.size - r, i = t.content - t.viewport, c = a - o, l = Fb(e, n === "ltr" ? [0, i] : [i * -1, 0]);
  return hp([0, i], [0, c])(l);
}
function _b(e, t, n, o = "ltr") {
  const r = As(n), a = r / 2, i = t || a, c = r - i, l = n.scrollbar.paddingStart + i, d = n.scrollbar.size - n.scrollbar.paddingEnd - c, p = n.content - n.viewport, h = o === "ltr" ? [0, p] : [p * -1, 0];
  return hp([l, d], h)(e);
}
function mp(e, t) {
  return e > 0 && e < t;
}
function Ln(e) {
  return e ? parseInt(e, 10) : 0;
}
function ro(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return (o) => {
    e?.(o), (n === !1 || !o.defaultPrevented) && t?.(o);
  };
}
const [Bb, gp] = kn("ScrollAreaScrollbar was not found in tree");
function vp(e) {
  const { sizes: t, hasThumb: n, onThumbChange: o, onThumbPointerUp: r, onThumbPointerDown: a, onThumbPositionChange: i, onDragScroll: c, onWheelScroll: l, onResize: d, ref: p, ...h } = e, m = Bt(), [g, v] = f.useState(null), y = He(p, v), x = f.useRef(null), w = f.useRef(""), { viewport: E } = m, j = t.content - t.viewport, C = f.useEffectEvent(l), T = $o(i), D = Is(d, 10), A = (k) => {
    if (x.current) {
      const I = k.clientX - x.current.left, P = k.clientY - x.current.top;
      c({
        x: I,
        y: P
      });
    }
  };
  return f.useEffect(() => {
    const k = (I) => {
      const P = I.target;
      g?.contains(P) && C(I, j);
    };
    return document.addEventListener("wheel", k, { passive: !1 }), () => document.removeEventListener("wheel", k, { passive: !1 });
  }, [
    E,
    g,
    j
  ]), f.useEffect(T, [t, T]), qn(g, D), qn(m.content, D), /* @__PURE__ */ s.jsx(Bb, {
    value: {
      scrollbar: g,
      hasThumb: n,
      onThumbChange: $o(o),
      onThumbPointerUp: $o(r),
      onThumbPositionChange: T,
      onThumbPointerDown: $o(a)
    },
    children: /* @__PURE__ */ s.jsx("div", {
      ...h,
      ref: y,
      "data-mantine-scrollbar": !0,
      style: {
        position: "absolute",
        ...h.style
      },
      onPointerDown: ro(e.onPointerDown, (k) => {
        k.preventDefault(), k.button === 0 && (k.target.setPointerCapture(k.pointerId), x.current = g.getBoundingClientRect(), w.current = document.body.style.webkitUserSelect, document.body.style.webkitUserSelect = "none", A(k));
      }),
      onPointerMove: ro(e.onPointerMove, A),
      onPointerUp: ro(e.onPointerUp, (k) => {
        const I = k.target;
        I.hasPointerCapture(k.pointerId) && (k.preventDefault(), I.releasePointerCapture(k.pointerId));
      }),
      onLostPointerCapture: () => {
        document.body.style.webkitUserSelect = w.current, x.current = null;
      }
    })
  });
}
const bp = (e) => {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...a } = e, i = Bt(), [c, l] = f.useState(), d = f.useRef(null), p = He(r, d, i.onScrollbarXChange);
  return f.useEffect(() => {
    d.current && l(getComputedStyle(d.current));
  }, [d]), /* @__PURE__ */ s.jsx(vp, {
    "data-orientation": "horizontal",
    ...a,
    ref: p,
    sizes: t,
    style: {
      ...o,
      "--sa-thumb-width": `${As(t)}px`
    },
    onThumbPointerDown: (h) => e.onThumbPointerDown(h.x),
    onDragScroll: (h) => e.onDragScroll(h.x),
    onWheelScroll: (h, m) => {
      if (i.viewport) {
        const g = i.viewport.scrollLeft + h.deltaX;
        e.onWheelScroll(g), mp(g, m) && h.preventDefault();
      }
    },
    onResize: () => {
      d.current && i.viewport && c && n({
        content: i.viewport.scrollWidth,
        viewport: i.viewport.offsetWidth,
        scrollbar: {
          size: d.current.clientWidth,
          paddingStart: Ln(c.paddingLeft),
          paddingEnd: Ln(c.paddingRight)
        }
      });
    }
  });
};
bp.displayName = "@mantine/core/ScrollAreaScrollbarX";
function yp(e) {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...a } = e, i = Bt(), [c, l] = f.useState(), d = f.useRef(null), p = He(r, d, i.onScrollbarYChange);
  return f.useEffect(() => {
    d.current && l(window.getComputedStyle(d.current));
  }, []), /* @__PURE__ */ s.jsx(vp, {
    ...a,
    "data-orientation": "vertical",
    ref: p,
    sizes: t,
    style: {
      "--sa-thumb-height": `${As(t)}px`,
      ...o
    },
    onThumbPointerDown: (h) => e.onThumbPointerDown(h.y),
    onDragScroll: (h) => e.onDragScroll(h.y),
    onWheelScroll: (h, m) => {
      if (i.viewport) {
        const g = i.viewport.scrollTop + h.deltaY;
        e.onWheelScroll(g), mp(g, m) && h.preventDefault();
      }
    },
    onResize: () => {
      d.current && i.viewport && c && n({
        content: i.viewport.scrollHeight,
        viewport: i.viewport.offsetHeight,
        scrollbar: {
          size: d.current.clientHeight,
          paddingStart: Ln(c.paddingTop),
          paddingEnd: Ln(c.paddingBottom)
        }
      });
    }
  });
}
yp.displayName = "@mantine/core/ScrollAreaScrollbarY";
function Ds(e) {
  const { orientation: t = "vertical", ...n } = e, { dir: o } = Ss(), r = Bt(), a = f.useRef(null), i = f.useRef(0), [c, l] = f.useState({
    content: 0,
    viewport: 0,
    scrollbar: {
      size: 0,
      paddingStart: 0,
      paddingEnd: 0
    }
  }), d = fp(c.viewport, c.content), p = {
    ...n,
    sizes: c,
    onSizesChange: l,
    hasThumb: d > 0 && d < 1,
    onThumbChange: (m) => {
      a.current = m;
    },
    onThumbPointerUp: () => {
      i.current = 0;
    },
    onThumbPointerDown: (m) => {
      i.current = m;
    }
  }, h = (m, g) => _b(m, i.current, c, g);
  return t === "horizontal" ? /* @__PURE__ */ s.jsx(bp, {
    ...p,
    onThumbPositionChange: () => {
      if (r.viewport && a.current) {
        const m = r.viewport.scrollLeft, g = dd(m, c, o);
        a.current.style.transform = `translate3d(${g}px, 0, 0)`;
      }
    },
    onWheelScroll: (m) => {
      r.viewport && (r.viewport.scrollLeft = m);
    },
    onDragScroll: (m) => {
      r.viewport && (r.viewport.scrollLeft = h(m, o));
    }
  }) : t === "vertical" ? /* @__PURE__ */ s.jsx(yp, {
    ...p,
    onThumbPositionChange: () => {
      if (r.viewport && a.current) {
        const m = r.viewport.scrollTop, g = dd(m, c);
        c.scrollbar.size === 0 ? a.current.style.setProperty("--thumb-opacity", "0") : a.current.style.setProperty("--thumb-opacity", "1"), a.current.style.transform = `translate3d(0, ${g}px, 0)`;
      }
    },
    onWheelScroll: (m) => {
      r.viewport && (r.viewport.scrollTop = m);
    },
    onDragScroll: (m) => {
      r.viewport && (r.viewport.scrollTop = h(m));
    }
  }) : null;
}
Ds.displayName = "@mantine/core/ScrollAreaScrollbarVisible";
function Vc(e) {
  const t = Bt(), { forceMount: n, ...o } = e, [r, a] = f.useState(!1), i = e.orientation === "horizontal", c = Is(() => {
    if (t.viewport) {
      const l = t.viewport.offsetWidth < t.viewport.scrollWidth, d = t.viewport.offsetHeight < t.viewport.scrollHeight;
      a(i ? l : d);
    }
  }, 10);
  return qn(t.viewport, c), qn(t.content, c), n || r ? /* @__PURE__ */ s.jsx(Ds, {
    "data-state": r ? "visible" : "hidden",
    ...o
  }) : null;
}
Vc.displayName = "@mantine/core/ScrollAreaScrollbarAuto";
function xp(e) {
  const { forceMount: t, ...n } = e, o = Bt(), [r, a] = f.useState(!1);
  return f.useEffect(() => {
    const { scrollArea: i } = o;
    let c = 0;
    if (i) {
      const l = () => {
        window.clearTimeout(c), a(!0);
      }, d = () => {
        c = window.setTimeout(() => a(!1), o.scrollHideDelay);
      };
      return i.addEventListener("pointerenter", l), i.addEventListener("pointerleave", d), () => {
        window.clearTimeout(c), i.removeEventListener("pointerenter", l), i.removeEventListener("pointerleave", d);
      };
    }
  }, [o.scrollArea, o.scrollHideDelay]), t || r ? /* @__PURE__ */ s.jsx(Vc, {
    "data-state": r ? "visible" : "hidden",
    ...n
  }) : null;
}
xp.displayName = "@mantine/core/ScrollAreaScrollbarHover";
function Vb(e) {
  const { forceMount: t, ...n } = e, o = Bt(), r = e.orientation === "horizontal", [a, i] = f.useState("hidden"), c = Is(() => i("idle"), 100);
  return f.useEffect(() => {
    if (a === "idle") {
      const l = window.setTimeout(() => i("hidden"), o.scrollHideDelay);
      return () => window.clearTimeout(l);
    }
  }, [a, o.scrollHideDelay]), f.useEffect(() => {
    const { viewport: l } = o, d = r ? "scrollLeft" : "scrollTop";
    if (l) {
      let p = l[d];
      const h = () => {
        const m = l[d];
        p !== m && (i("scrolling"), c()), p = m;
      };
      return l.addEventListener("scroll", h), () => l.removeEventListener("scroll", h);
    }
  }, [
    o.viewport,
    r,
    c
  ]), t || a !== "hidden" ? /* @__PURE__ */ s.jsx(Ds, {
    "data-state": a === "hidden" ? "hidden" : "visible",
    ...n,
    onPointerEnter: ro(e.onPointerEnter, () => i("interacting")),
    onPointerLeave: ro(e.onPointerLeave, () => i("idle"))
  }) : null;
}
function Xi(e) {
  const { forceMount: t, ...n } = e, o = Bt(), { onScrollbarXEnabledChange: r, onScrollbarYEnabledChange: a } = o, i = e.orientation === "horizontal";
  return f.useEffect(() => (i ? r(!0) : a(!0), () => {
    i ? r(!1) : a(!1);
  }), [
    i,
    r,
    a
  ]), o.type === "hover" ? /* @__PURE__ */ s.jsx(xp, {
    ...n,
    forceMount: t
  }) : o.type === "scroll" ? /* @__PURE__ */ s.jsx(Vb, {
    ...n,
    forceMount: t
  }) : o.type === "auto" ? /* @__PURE__ */ s.jsx(Vc, {
    ...n,
    forceMount: t
  }) : o.type === "always" ? /* @__PURE__ */ s.jsx(Ds, { ...n }) : null;
}
Xi.displayName = "@mantine/core/ScrollAreaScrollbar";
function Hb(e, t = () => {
}) {
  let n = {
    left: e.scrollLeft,
    top: e.scrollTop
  }, o = 0;
  return (function r() {
    const a = {
      left: e.scrollLeft,
      top: e.scrollTop
    }, i = n.left !== a.left, c = n.top !== a.top;
    (i || c) && t(), n = a, o = window.requestAnimationFrame(r);
  })(), () => window.cancelAnimationFrame(o);
}
function wp(e) {
  const { style: t, ref: n, ...o } = e, r = Bt(), a = gp(), { onThumbPositionChange: i } = a, c = He(n, a.onThumbChange), l = f.useRef(void 0), d = Is(() => {
    l.current && (l.current(), l.current = void 0);
  }, 100);
  return f.useEffect(() => {
    const { viewport: p } = r;
    if (p) {
      const h = () => {
        if (d(), !l.current) {
          const m = Hb(p, i);
          l.current = m, i();
        }
      };
      return i(), p.addEventListener("scroll", h), () => p.removeEventListener("scroll", h);
    }
  }, [
    r.viewport,
    d,
    i
  ]), /* @__PURE__ */ s.jsx("div", {
    "data-state": a.hasThumb ? "visible" : "hidden",
    ...o,
    ref: c,
    style: {
      width: "var(--sa-thumb-width)",
      height: "var(--sa-thumb-height)",
      ...t
    },
    onPointerDownCapture: ro(e.onPointerDownCapture, (p) => {
      const h = p.target.getBoundingClientRect(), m = p.clientX - h.left, g = p.clientY - h.top;
      a.onThumbPointerDown({
        x: m,
        y: g
      });
    }),
    onPointerUp: ro(e.onPointerUp, a.onThumbPointerUp)
  });
}
wp.displayName = "@mantine/core/ScrollAreaThumb";
function Ji(e) {
  const { forceMount: t, ...n } = e, o = gp();
  return t || o.hasThumb ? /* @__PURE__ */ s.jsx(wp, { ...n }) : null;
}
Ji.displayName = "@mantine/core/ScrollAreaThumb";
function jp({ children: e, style: t, ref: n, onWheel: o, ...r }) {
  const a = Bt(), i = He(n, a.onViewportChange), c = (l) => {
    if (o?.(l), a.scrollbarXEnabled && a.viewport && l.shiftKey) {
      const { scrollTop: d, scrollHeight: p, clientHeight: h, scrollWidth: m, clientWidth: g } = a.viewport, v = d < 1, y = d >= p - h - 1;
      m > g && (v || y) && l.stopPropagation();
    }
  };
  return /* @__PURE__ */ s.jsx(oe, {
    ...r,
    ref: i,
    onWheel: c,
    "data-scrollarea-viewport": !0,
    style: {
      overflowX: a.scrollbarXEnabled ? "scroll" : "hidden",
      overflowY: a.scrollbarYEnabled ? "scroll" : "hidden",
      ...t
    },
    children: /* @__PURE__ */ s.jsx("div", {
      ...a.getStyles("content"),
      ref: a.onContentChange,
      children: e
    })
  });
}
jp.displayName = "@mantine/core/ScrollAreaViewport";
var Hc = {
  root: "m_d57069b5",
  content: "m_b1336c6",
  viewport: "m_c0783ff9",
  viewportInner: "m_f8f631dd",
  scrollbar: "m_c44ba933",
  thumb: "m_d8b5e363",
  corner: "m_21657268"
};
const Sp = {
  scrollHideDelay: 1e3,
  type: "hover",
  scrollbars: "xy"
}, Cp = Le((e, { scrollbarSize: t, overscrollBehavior: n, scrollbars: o }) => {
  let r = n;
  return n && o && (o === "x" ? r = `${n} auto` : o === "y" && (r = `auto ${n}`)), { root: {
    "--scrollarea-scrollbar-size": Be(t),
    "--scrollarea-over-scroll-behavior": r
  } };
}), cn = me((e) => {
  const t = re("ScrollArea", Sp, e), { classNames: n, className: o, style: r, styles: a, unstyled: i, scrollbarSize: c, vars: l, type: d, scrollHideDelay: p, viewportProps: h, viewportRef: m, onScrollPositionChange: g, children: v, offsetScrollbars: y, scrollbars: x, onBottomReached: w, onTopReached: E, onLeftReached: j, onRightReached: C, overscrollBehavior: T, startScrollPosition: D, verticalScrollbarPosition: A, attributes: k, ...I } = t, [P, z] = f.useState(!1), [L, F] = f.useState(!1), [_, V] = f.useState(!1), M = f.useRef(!0), N = f.useRef(!1), R = f.useRef(!0), $ = f.useRef(!1), H = Ie({
    name: "ScrollArea",
    props: t,
    classes: Hc,
    className: o,
    style: r,
    classNames: n,
    styles: a,
    unstyled: i,
    attributes: k,
    vars: l,
    varsResolver: Cp
  }), K = f.useRef(null), [O, Y] = f.useState(null), Q = f.useCallback((se) => {
    Y((ce) => ce === se ? ce : se);
  }, []), ae = Pu([
    m,
    K,
    Q
  ]);
  return qn(y === "present" ? O : null, () => {
    const se = K.current;
    se && (F(se.scrollHeight > se.clientHeight), V(se.scrollWidth > se.clientWidth));
  }), Ps(() => {
    D && K.current && K.current.scrollTo({
      left: D.x ?? 0,
      top: D.y ?? 0
    });
  }, []), /* @__PURE__ */ s.jsxs(pp, {
    getStyles: H,
    type: d === "never" ? "always" : d,
    scrollHideDelay: p,
    scrollbars: x,
    ...H("root"),
    ...I,
    children: [
      /* @__PURE__ */ s.jsx(jp, {
        ...h,
        ...H("viewport", { style: h?.style }),
        ref: ae,
        "data-offset-scrollbars": y === !0 ? "xy" : y || void 0,
        "data-scrollbars": x || void 0,
        "data-vertical-scrollbar-position": A || void 0,
        "data-horizontal-hidden": y === "present" && !_ ? "true" : void 0,
        "data-vertical-hidden": y === "present" && !L ? "true" : void 0,
        onScroll: (se) => {
          h?.onScroll?.(se), g?.({
            x: se.currentTarget.scrollLeft,
            y: se.currentTarget.scrollTop
          });
          const { scrollTop: ce, scrollHeight: B, clientHeight: pe, scrollLeft: Z, scrollWidth: W, clientWidth: le } = se.currentTarget, ue = ce - (B - pe) >= -0.8, Se = ce === 0;
          ue && !N.current && w?.(), Se && !M.current && E?.(), N.current = ue, M.current = Se;
          const ee = Z - (W - le) >= -0.8, U = Z === 0;
          ee && !$.current && C?.(), U && !R.current && j?.(), $.current = ee, R.current = U;
        },
        children: v
      }),
      (x === "xy" || x === "x") && /* @__PURE__ */ s.jsx(Xi, {
        ...H("scrollbar"),
        orientation: "horizontal",
        "data-vertical-scrollbar-position": A || void 0,
        "data-hidden": d === "never" || y === "present" && !_ ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => z(!0),
        onMouseLeave: () => z(!1),
        children: /* @__PURE__ */ s.jsx(Ji, { ...H("thumb") })
      }),
      (x === "xy" || x === "y") && /* @__PURE__ */ s.jsx(Xi, {
        ...H("scrollbar"),
        orientation: "vertical",
        "data-vertical-scrollbar-position": A || void 0,
        "data-hidden": d === "never" || y === "present" && !L ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => z(!0),
        onMouseLeave: () => z(!1),
        children: /* @__PURE__ */ s.jsx(Ji, { ...H("thumb") })
      }),
      /* @__PURE__ */ s.jsx($b, {
        ...H("corner"),
        "data-vertical-scrollbar-position": A || void 0,
        "data-hovered": P || void 0,
        "data-hidden": d === "never" || void 0
      })
    ]
  });
});
cn.displayName = "@mantine/core/ScrollArea";
const qc = me((e) => {
  const { children: t, classNames: n, styles: o, scrollbarSize: r, scrollHideDelay: a, type: i, dir: c, offsetScrollbars: l, overscrollBehavior: d, viewportRef: p, onScrollPositionChange: h, unstyled: m, variant: g, viewportProps: v, scrollbars: y, style: x, vars: w, onBottomReached: E, onTopReached: j, startScrollPosition: C, verticalScrollbarPosition: T, onOverflowChange: D, ...A } = re("ScrollAreaAutosize", Sp, e), k = f.useRef(null), [I, P] = f.useState(null), z = f.useCallback((M) => {
    P((N) => N === M ? N : M);
  }, []), L = Pu([
    p,
    k,
    z
  ]), F = f.useRef(!1), _ = f.useRef(!1), V = f.useEffectEvent(() => {
    const M = k.current;
    if (!M || !D) return;
    const N = M.scrollHeight > M.clientHeight;
    N !== F.current && (_.current ? D(N) : (_.current = !0, N && D(!0)), F.current = N);
  });
  return qn(D ? I : null, V), /* @__PURE__ */ s.jsx(oe, {
    ...A,
    variant: g,
    style: [{
      display: "flex",
      overflow: "hidden"
    }, x],
    children: /* @__PURE__ */ s.jsx(oe, {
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
      children: /* @__PURE__ */ s.jsx(cn, {
        classNames: n,
        styles: o,
        scrollHideDelay: a,
        scrollbarSize: r,
        type: i,
        dir: c,
        offsetScrollbars: l,
        overscrollBehavior: d,
        viewportRef: L,
        onScrollPositionChange: h,
        unstyled: m,
        variant: g,
        viewportProps: v,
        vars: w,
        scrollbars: y,
        onBottomReached: E,
        onTopReached: j,
        startScrollPosition: C,
        verticalScrollbarPosition: T,
        "data-autosize": "true",
        children: t
      })
    })
  });
});
cn.classes = Hc;
cn.varsResolver = Cp;
qc.displayName = "@mantine/core/ScrollAreaAutosize";
qc.classes = Hc;
cn.Autosize = qc;
const qb = {
  duration: 100,
  transition: "fade"
};
function ud(e, t) {
  return {
    ...qb,
    ...t,
    ...e
  };
}
const [Wb, En] = kn("ModalBase component was not found in tree");
function Ub({ opened: e, transitionDuration: t }) {
  const [n, o] = f.useState(e), r = f.useRef(-1), a = zc() ? 0 : t;
  return f.useEffect(() => (e ? (o(!0), window.clearTimeout(r.current)) : a === 0 ? o(!1) : r.current = window.setTimeout(() => o(!1), a), () => window.clearTimeout(r.current)), [e, a]), n;
}
function Kb({ id: e, transitionProps: t, opened: n, trapFocus: o, closeOnEscape: r, onClose: a, returnFocus: i, handledEscapeEvents: c }) {
  const l = _t(e), [d, p] = f.useState(!1), [h, m] = f.useState(!1), g = typeof t?.duration == "number" ? t?.duration : 200, v = Ub({
    opened: n,
    transitionDuration: g
  });
  return yb("keydown", (y) => {
    y.key === "Escape" && r && !y.isComposing && n && !c?.has(y) && y.target?.getAttribute("data-mantine-stop-propagation") !== "true" && (c?.add(y), a());
  }, { capture: !0 }), hg({
    opened: n,
    shouldReturnFocus: o && i
  }), {
    _id: l,
    titleMounted: d,
    bodyMounted: h,
    shouldLockScroll: v,
    setTitleMounted: p,
    setBodyMounted: m
  };
}
var en = function() {
  return en = Object.assign || function(t) {
    for (var n, o = 1, r = arguments.length; o < r; o++) {
      n = arguments[o];
      for (var a in n) Object.prototype.hasOwnProperty.call(n, a) && (t[a] = n[a]);
    }
    return t;
  }, en.apply(this, arguments);
};
function kp(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
function Gb(e, t, n) {
  if (n || arguments.length === 2) for (var o = 0, r = t.length, a; o < r; o++)
    (a || !(o in t)) && (a || (a = Array.prototype.slice.call(t, 0, o)), a[o] = t[o]);
  return e.concat(a || Array.prototype.slice.call(t));
}
var _a = "right-scroll-bar-position", Ba = "width-before-scroll-bar", Yb = "with-scroll-bars-hidden", Xb = "--removed-body-scroll-bar-size";
function Si(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function Jb(e, t) {
  var n = f.useState(function() {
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
var Zb = typeof window < "u" ? f.useLayoutEffect : f.useEffect, pd = /* @__PURE__ */ new WeakMap();
function Qb(e, t) {
  var n = Jb(null, function(o) {
    return e.forEach(function(r) {
      return Si(r, o);
    });
  });
  return Zb(function() {
    var o = pd.get(n);
    if (o) {
      var r = new Set(o), a = new Set(e), i = n.current;
      r.forEach(function(c) {
        a.has(c) || Si(c, null);
      }), a.forEach(function(c) {
        r.has(c) || Si(c, i);
      });
    }
    pd.set(n, e);
  }, [e]), n;
}
function ey(e) {
  return e;
}
function ty(e, t) {
  t === void 0 && (t = ey);
  var n = [], o = !1, r = {
    read: function() {
      if (o)
        throw new Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
      return n.length ? n[n.length - 1] : e;
    },
    useMedium: function(a) {
      var i = t(a, o);
      return n.push(i), function() {
        n = n.filter(function(c) {
          return c !== i;
        });
      };
    },
    assignSyncMedium: function(a) {
      for (o = !0; n.length; ) {
        var i = n;
        n = [], i.forEach(a);
      }
      n = {
        push: function(c) {
          return a(c);
        },
        filter: function() {
          return n;
        }
      };
    },
    assignMedium: function(a) {
      o = !0;
      var i = [];
      if (n.length) {
        var c = n;
        n = [], c.forEach(a), i = n;
      }
      var l = function() {
        var p = i;
        i = [], p.forEach(a);
      }, d = function() {
        return Promise.resolve().then(l);
      };
      d(), n = {
        push: function(p) {
          i.push(p), d();
        },
        filter: function(p) {
          return i = i.filter(p), n;
        }
      };
    }
  };
  return r;
}
function ny(e) {
  e === void 0 && (e = {});
  var t = ty(null);
  return t.options = en({ async: !0, ssr: !1 }, e), t;
}
var Ep = function(e) {
  var t = e.sideCar, n = kp(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var o = t.read();
  if (!o)
    throw new Error("Sidecar medium not found");
  return f.createElement(o, en({}, n));
};
Ep.isSideCarExport = !0;
function oy(e, t) {
  return e.useMedium(t), Ep;
}
var Np = ny(), Ci = function() {
}, Ls = f.forwardRef(function(e, t) {
  var n = f.useRef(null), o = f.useState({
    onScrollCapture: Ci,
    onWheelCapture: Ci,
    onTouchMoveCapture: Ci
  }), r = o[0], a = o[1], i = e.forwardProps, c = e.children, l = e.className, d = e.removeScrollBar, p = e.enabled, h = e.shards, m = e.sideCar, g = e.noRelative, v = e.noIsolation, y = e.inert, x = e.allowPinchZoom, w = e.as, E = w === void 0 ? "div" : w, j = e.gapMode, C = kp(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), T = m, D = Qb([n, t]), A = en(en({}, C), r);
  return f.createElement(
    f.Fragment,
    null,
    p && f.createElement(T, { sideCar: Np, removeScrollBar: d, shards: h, noRelative: g, noIsolation: v, inert: y, setCallbacks: a, allowPinchZoom: !!x, lockRef: n, gapMode: j }),
    i ? f.cloneElement(f.Children.only(c), en(en({}, A), { ref: D })) : f.createElement(E, en({}, A, { className: l, ref: D }), c)
  );
});
Ls.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
Ls.classNames = {
  fullWidth: Ba,
  zeroRight: _a
};
var ry = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function ay() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = ry();
  return t && e.setAttribute("nonce", t), e;
}
function sy(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function iy(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var cy = function() {
  var e = 0, t = null;
  return {
    add: function(n) {
      e == 0 && (t = ay()) && (sy(t, n), iy(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, ly = function() {
  var e = cy();
  return function(t, n) {
    f.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && n]);
  };
}, Pp = function() {
  var e = ly(), t = function(n) {
    var o = n.styles, r = n.dynamic;
    return e(o, r), null;
  };
  return t;
}, dy = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, ki = function(e) {
  return parseInt(e || "", 10) || 0;
}, uy = function(e) {
  var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], o = t[e === "padding" ? "paddingTop" : "marginTop"], r = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [ki(n), ki(o), ki(r)];
}, py = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return dy;
  var t = uy(e), n = document.documentElement.clientWidth, o = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, o - n + t[2] - t[0])
  };
}, fy = Pp(), Bo = "data-scroll-locked", hy = function(e, t, n, o) {
  var r = e.left, a = e.top, i = e.right, c = e.gap;
  return n === void 0 && (n = "margin"), `
  .`.concat(Yb, ` {
   overflow: hidden `).concat(o, `;
   padding-right: `).concat(c, "px ").concat(o, `;
  }
  body[`).concat(Bo, `] {
    overflow: hidden `).concat(o, `;
    overscroll-behavior: contain;
    `).concat([
    t && "position: relative ".concat(o, ";"),
    n === "margin" && `
    padding-left: `.concat(r, `px;
    padding-top: `).concat(a, `px;
    padding-right: `).concat(i, `px;
    margin-left:0;
    margin-top:0;
    margin-right: `).concat(c, "px ").concat(o, `;
    `),
    n === "padding" && "padding-right: ".concat(c, "px ").concat(o, ";")
  ].filter(Boolean).join(""), `
  }
  
  .`).concat(_a, ` {
    right: `).concat(c, "px ").concat(o, `;
  }
  
  .`).concat(Ba, ` {
    margin-right: `).concat(c, "px ").concat(o, `;
  }
  
  .`).concat(_a, " .").concat(_a, ` {
    right: 0 `).concat(o, `;
  }
  
  .`).concat(Ba, " .").concat(Ba, ` {
    margin-right: 0 `).concat(o, `;
  }
  
  body[`).concat(Bo, `] {
    `).concat(Xb, ": ").concat(c, `px;
  }
`);
}, fd = function() {
  var e = parseInt(document.body.getAttribute(Bo) || "0", 10);
  return isFinite(e) ? e : 0;
}, my = function() {
  f.useEffect(function() {
    return document.body.setAttribute(Bo, (fd() + 1).toString()), function() {
      var e = fd() - 1;
      e <= 0 ? document.body.removeAttribute(Bo) : document.body.setAttribute(Bo, e.toString());
    };
  }, []);
}, gy = function(e) {
  var t = e.noRelative, n = e.noImportant, o = e.gapMode, r = o === void 0 ? "margin" : o;
  my();
  var a = f.useMemo(function() {
    return py(r);
  }, [r]);
  return f.createElement(fy, { styles: hy(a, !t, r, n ? "" : "!important") });
}, Zi = !1;
if (typeof window < "u")
  try {
    var Na = Object.defineProperty({}, "passive", {
      get: function() {
        return Zi = !0, !0;
      }
    });
    window.addEventListener("test", Na, Na), window.removeEventListener("test", Na, Na);
  } catch {
    Zi = !1;
  }
var To = Zi ? { passive: !1 } : !1, vy = function(e) {
  return e.tagName === "TEXTAREA";
}, Tp = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var n = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    n[t] !== "hidden" && // contains scroll inside self
    !(n.overflowY === n.overflowX && !vy(e) && n[t] === "visible")
  );
}, by = function(e) {
  return Tp(e, "overflowY");
}, yy = function(e) {
  return Tp(e, "overflowX");
}, hd = function(e, t) {
  var n = t.ownerDocument, o = t;
  do {
    typeof ShadowRoot < "u" && o instanceof ShadowRoot && (o = o.host);
    var r = Mp(e, o);
    if (r) {
      var a = Rp(e, o), i = a[1], c = a[2];
      if (i > c)
        return !0;
    }
    o = o.parentNode;
  } while (o && o !== n.body);
  return !1;
}, xy = function(e) {
  var t = e.scrollTop, n = e.scrollHeight, o = e.clientHeight;
  return [
    t,
    n,
    o
  ];
}, wy = function(e) {
  var t = e.scrollLeft, n = e.scrollWidth, o = e.clientWidth;
  return [
    t,
    n,
    o
  ];
}, Mp = function(e, t) {
  return e === "v" ? by(t) : yy(t);
}, Rp = function(e, t) {
  return e === "v" ? xy(t) : wy(t);
}, jy = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, Sy = function(e, t, n, o, r) {
  var a = jy(e, window.getComputedStyle(t).direction), i = a * o, c = n.target, l = t.contains(c), d = !1, p = i > 0, h = 0, m = 0;
  do {
    if (!c)
      break;
    var g = Rp(e, c), v = g[0], y = g[1], x = g[2], w = y - x - a * v;
    (v || w) && Mp(e, c) && (h += w, m += v);
    var E = c.parentNode;
    c = E && E.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? E.host : E;
  } while (
    // portaled content
    !l && c !== document.body || // self content
    l && (t.contains(c) || t === c)
  );
  return (p && Math.abs(h) < 1 || !p && Math.abs(m) < 1) && (d = !0), d;
}, Pa = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, md = function(e) {
  return [e.deltaX, e.deltaY];
}, gd = function(e) {
  return e && "current" in e ? e.current : e;
}, Cy = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, ky = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, Ey = 0, Mo = [];
function Ny(e) {
  var t = f.useRef([]), n = f.useRef([0, 0]), o = f.useRef(), r = f.useState(Ey++)[0], a = f.useState(Pp)[0], i = f.useRef(e);
  f.useEffect(function() {
    i.current = e;
  }, [e]), f.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(r));
      var y = Gb([e.lockRef.current], (e.shards || []).map(gd), !0).filter(Boolean);
      return y.forEach(function(x) {
        return x.classList.add("allow-interactivity-".concat(r));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(r)), y.forEach(function(x) {
          return x.classList.remove("allow-interactivity-".concat(r));
        });
      };
    }
  }, [e.inert, e.lockRef.current, e.shards]);
  var c = f.useCallback(function(y, x) {
    if ("touches" in y && y.touches.length === 2 || y.type === "wheel" && y.ctrlKey)
      return !i.current.allowPinchZoom;
    var w = Pa(y), E = n.current, j = "deltaX" in y ? y.deltaX : E[0] - w[0], C = "deltaY" in y ? y.deltaY : E[1] - w[1], T, D = y.target, A = Math.abs(j) > Math.abs(C) ? "h" : "v";
    if ("touches" in y && A === "h" && D.type === "range")
      return !1;
    var k = window.getSelection(), I = k && k.anchorNode, P = I ? I === D || I.contains(D) : !1;
    if (P)
      return !1;
    var z = hd(A, D);
    if (!z)
      return !0;
    if (z ? T = A : (T = A === "v" ? "h" : "v", z = hd(A, D)), !z)
      return !1;
    if (!o.current && "changedTouches" in y && (j || C) && (o.current = T), !T)
      return !0;
    var L = o.current || T;
    return Sy(L, x, y, L === "h" ? j : C);
  }, []), l = f.useCallback(function(y) {
    var x = y;
    if (!(!Mo.length || Mo[Mo.length - 1] !== a)) {
      var w = "deltaY" in x ? md(x) : Pa(x), E = t.current.filter(function(T) {
        return T.name === x.type && (T.target === x.target || x.target === T.shadowParent) && Cy(T.delta, w);
      })[0];
      if (E && E.should) {
        x.cancelable && x.preventDefault();
        return;
      }
      if (!E) {
        var j = (i.current.shards || []).map(gd).filter(Boolean).filter(function(T) {
          return T.contains(x.target);
        }), C = j.length > 0 ? c(x, j[0]) : !i.current.noIsolation;
        C && x.cancelable && x.preventDefault();
      }
    }
  }, []), d = f.useCallback(function(y, x, w, E) {
    var j = { name: y, delta: x, target: w, should: E, shadowParent: Py(w) };
    t.current.push(j), setTimeout(function() {
      t.current = t.current.filter(function(C) {
        return C !== j;
      });
    }, 1);
  }, []), p = f.useCallback(function(y) {
    n.current = Pa(y), o.current = void 0;
  }, []), h = f.useCallback(function(y) {
    d(y.type, md(y), y.target, c(y, e.lockRef.current));
  }, []), m = f.useCallback(function(y) {
    d(y.type, Pa(y), y.target, c(y, e.lockRef.current));
  }, []);
  f.useEffect(function() {
    return Mo.push(a), e.setCallbacks({
      onScrollCapture: h,
      onWheelCapture: h,
      onTouchMoveCapture: m
    }), document.addEventListener("wheel", l, To), document.addEventListener("touchmove", l, To), document.addEventListener("touchstart", p, To), function() {
      Mo = Mo.filter(function(y) {
        return y !== a;
      }), document.removeEventListener("wheel", l, To), document.removeEventListener("touchmove", l, To), document.removeEventListener("touchstart", p, To);
    };
  }, []);
  var g = e.removeScrollBar, v = e.inert;
  return f.createElement(
    f.Fragment,
    null,
    v ? f.createElement(a, { styles: ky(r) }) : null,
    g ? f.createElement(gy, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function Py(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const Ty = oy(Np, Ny);
var Ip = f.forwardRef(function(e, t) {
  return f.createElement(Ls, en({}, e, { ref: t, sideCar: Ty }));
});
Ip.classNames = Ls.classNames;
function Ap({ keepMounted: e, keepMountedMode: t = "activity", opened: n, onClose: o, id: r, transitionProps: a, onExitTransitionEnd: i, onEnterTransitionEnd: c, trapFocus: l, closeOnEscape: d, returnFocus: p, closeOnClickOutside: h, withinPortal: m, portalProps: g, lockScroll: v, children: y, zIndex: x, shadow: w, padding: E, __vars: j, unstyled: C, removeScrollProps: T, __handledEscapeEvents: D, ...A }) {
  const { _id: k, titleMounted: I, bodyMounted: P, shouldLockScroll: z, setTitleMounted: L, setBodyMounted: F } = Kb({
    id: r,
    transitionProps: a,
    opened: n,
    trapFocus: l,
    closeOnEscape: d,
    onClose: o,
    returnFocus: p,
    handledEscapeEvents: D
  }), { key: _, ...V } = T || {};
  return /* @__PURE__ */ s.jsx(es, {
    ...g,
    withinPortal: m,
    children: /* @__PURE__ */ s.jsx(Wb, {
      value: {
        opened: n,
        onClose: o,
        closeOnClickOutside: h,
        onExitTransitionEnd: i,
        onEnterTransitionEnd: c,
        transitionProps: {
          ...a,
          keepMounted: e,
          keepMountedMode: t
        },
        getTitleId: () => `${k}-title`,
        getBodyId: () => `${k}-body`,
        titleMounted: I,
        bodyMounted: P,
        setTitleMounted: L,
        setBodyMounted: F,
        trapFocus: l,
        closeOnEscape: d,
        zIndex: x,
        unstyled: C
      },
      children: /* @__PURE__ */ s.jsx(Ip, {
        enabled: z && v,
        ...V,
        children: /* @__PURE__ */ s.jsx(oe, {
          ...A,
          id: k,
          __vars: {
            ...j,
            "--mb-z-index": (x || go("modal")).toString(),
            "--mb-shadow": rb(w),
            "--mb-padding": Et(E)
          },
          children: y
        })
      }, _)
    })
  });
}
Ap.displayName = "@mantine/core/ModalBase";
function My() {
  const e = En();
  return f.useEffect(() => (e.setBodyMounted(!0), () => e.setBodyMounted(!1)), []), e.getBodyId();
}
var Zo = {
  title: "m_615af6c9",
  header: "m_b5489c3c",
  inner: "m_60c222c7",
  content: "m_fd1ab0aa",
  close: "m_606cb269",
  body: "m_5df29311"
};
function Dp({ className: e, ...t }) {
  const n = My(), o = En();
  return /* @__PURE__ */ s.jsx(oe, {
    id: n,
    className: wn({ [Zo.body]: !o.unstyled }, e),
    ...t
  });
}
Dp.displayName = "@mantine/core/ModalBaseBody";
function Lp({ className: e, onClick: t, ...n }) {
  const o = En();
  return /* @__PURE__ */ s.jsx(Ts, {
    ...n,
    onClick: (r) => {
      o.onClose(), t?.(r);
    },
    className: wn({ [Zo.close]: !o.unstyled }, e),
    unstyled: o.unstyled
  });
}
Lp.displayName = "@mantine/core/ModalBaseCloseButton";
function Op({ transitionProps: e, className: t, innerProps: n, onKeyDown: o, style: r, ref: a, ...i }) {
  const c = En();
  return /* @__PURE__ */ s.jsx(rs, {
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
    children: (l) => /* @__PURE__ */ s.jsx("div", {
      ...n,
      className: wn({ [Zo.inner]: !c.unstyled }, n.className),
      children: /* @__PURE__ */ s.jsx(mg, {
        active: c.opened && c.trapFocus,
        innerRef: a,
        children: /* @__PURE__ */ s.jsx(Dt, {
          ...i,
          component: "section",
          role: "dialog",
          tabIndex: -1,
          "aria-modal": !0,
          "aria-describedby": c.bodyMounted ? c.getBodyId() : void 0,
          "aria-labelledby": c.titleMounted ? c.getTitleId() : void 0,
          style: [r, l],
          className: wn({ [Zo.content]: !c.unstyled }, t),
          unstyled: c.unstyled,
          children: i.children
        })
      })
    })
  });
}
Op.displayName = "@mantine/core/ModalBaseContent";
function $p({ className: e, ...t }) {
  const n = En();
  return /* @__PURE__ */ s.jsx(oe, {
    component: "header",
    className: wn({ [Zo.header]: !n.unstyled }, e),
    ...t
  });
}
$p.displayName = "@mantine/core/ModalBaseHeader";
const Ry = {
  duration: 200,
  timingFunction: "ease",
  transition: "fade"
};
function Iy(e) {
  const t = En();
  return {
    ...Ry,
    ...t.transitionProps,
    ...e
  };
}
function zp({ onClick: e, transitionProps: t, style: n, visible: o, ...r }) {
  const a = En(), i = Iy(t);
  return /* @__PURE__ */ s.jsx(rs, {
    mounted: o !== void 0 ? o : a.opened,
    ...i,
    transition: "fade",
    children: (c) => /* @__PURE__ */ s.jsx(gg, {
      fixed: !0,
      style: [n, c],
      zIndex: a.zIndex,
      unstyled: a.unstyled,
      onClick: (l) => {
        e?.(l), a.closeOnClickOutside && a.onClose();
      },
      ...r
    })
  });
}
zp.displayName = "@mantine/core/ModalBaseOverlay";
function Ay() {
  const e = En();
  return f.useEffect(() => (e.setTitleMounted(!0), () => e.setTitleMounted(!1)), []), e.getTitleId();
}
function Fp({ className: e, ...t }) {
  const n = Ay(), o = En();
  return /* @__PURE__ */ s.jsx(oe, {
    component: "h2",
    className: wn({ [Zo.title]: !o.unstyled }, e),
    id: n,
    ...t
  });
}
Fp.displayName = "@mantine/core/ModalBaseTitle";
function Dy({ children: e }) {
  return /* @__PURE__ */ s.jsx(s.Fragment, { children: e });
}
const Ly = {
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
var _p = { root: "m_8bffd616" };
const ao = op((e) => {
  const t = re("Flex", null, e), { classNames: n, className: o, style: r, styles: a, unstyled: i, vars: c, gap: l, rowGap: d, columnGap: p, align: h, justify: m, wrap: g, direction: v, attributes: y, ...x } = t, w = Ie({
    name: "Flex",
    classes: _p,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: a,
    unstyled: i,
    attributes: y,
    vars: c
  }), E = vo(), j = rp(), C = ab({
    styleProps: {
      gap: l,
      rowGap: d,
      columnGap: p,
      align: h,
      justify: m,
      wrap: g,
      direction: v
    },
    theme: E,
    data: Ly
  }), T = sb(), D = T && C.hasResponsiveStyles ? ib(C.styles, C.media) : j;
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [C.hasResponsiveStyles && /* @__PURE__ */ s.jsx(Fc, {
    selector: `.${D}`,
    styles: C.styles,
    media: C.media,
    deduplicate: T
  }), /* @__PURE__ */ s.jsx(oe, {
    ...w("root", {
      className: D,
      style: _c(C.inlineStyles)
    }),
    ...x
  })] });
});
ao.classes = _p;
ao.displayName = "@mantine/core/Flex";
function Oy(e, t) {
  if (!t || !e) return !1;
  let n = t.parentNode;
  for (; n != null; ) {
    if (n === e) return !0;
    n = n.parentNode;
  }
  return !1;
}
function $y({ target: e, parent: t, ref: n, displayAfterTransitionEnd: o, onTransitionStart: r, onTransitionEnd: a }) {
  const i = f.useRef(-1), c = f.useRef(e), [l, d] = f.useState(!1), [p, h] = f.useState(typeof o == "boolean" ? o : !1), m = () => {
    if (!e || !t || !n.current) return;
    const x = e.getBoundingClientRect(), w = t.getBoundingClientRect(), E = t.offsetWidth === 0 ? 1 : w.width / t.offsetWidth, j = t.offsetHeight === 0 ? 1 : w.height / t.offsetHeight, C = window.getComputedStyle(e), T = window.getComputedStyle(t), D = Ln(C.borderTopWidth) + Ln(T.borderTopWidth), A = Ln(C.borderLeftWidth) + Ln(T.borderLeftWidth), k = {
      top: (x.top - w.top) / j - D,
      left: (x.left - w.left) / E - A,
      width: x.width / E,
      height: x.height / j
    };
    n.current.style.transform = `translateY(${k.top}px) translateX(${k.left}px)`, n.current.style.width = `${k.width}px`, n.current.style.height = `${k.height}px`;
  }, g = () => {
    window.clearTimeout(i.current), n.current && (n.current.style.transitionDuration = "0ms"), m(), i.current = window.setTimeout(() => {
      n.current && (n.current.style.transitionDuration = "");
    }, 30);
  }, v = f.useRef(null), y = f.useRef(null);
  return f.useEffect(() => {
    if (l && c.current !== e && r && r(), c.current = e, m(), e)
      return v.current = new ResizeObserver(g), v.current.observe(e), t && (y.current = new ResizeObserver(g), y.current.observe(t)), () => {
        v.current?.disconnect(), y.current?.disconnect();
      };
  }, [t, e]), f.useEffect(() => {
    if (t) {
      const x = (w) => {
        Oy(w.target, t) && (g(), h(!1));
      };
      return t.addEventListener("transitionend", x), () => {
        t.removeEventListener("transitionend", x);
      };
    }
  }, [t]), f.useEffect(() => {
    if (n.current && a) {
      const x = (w) => {
        w.propertyName === "transform" && a();
      };
      return n.current.addEventListener("transitionend", x), () => {
        n.current?.removeEventListener("transitionend", x);
      };
    }
  }, [a]), jb(() => {
    lp() !== "test" && d(!0);
  }, 20, { autoInvoke: !0 }), Eb((x) => {
    x.forEach((w) => {
      w.type === "attributes" && w.attributeName === "dir" && g();
    });
  }, {
    attributes: !0,
    attributeFilter: ["dir"]
  }, () => document.documentElement), {
    initialized: l,
    hidden: p
  };
}
var Bp = { root: "m_96b553a6" };
const Vp = Le((e, { transitionDuration: t }, { shouldReduceMotion: n }) => ({ root: { "--transition-duration": e.respectReducedMotion && n ? "0ms" : typeof t == "number" ? `${t}ms` : t || "150ms" } })), Os = me((e) => {
  const t = re("FloatingIndicator", null, e), { classNames: n, className: o, style: r, styles: a, unstyled: i, vars: c, target: l, parent: d, transitionDuration: p, mod: h, displayAfterTransitionEnd: m, onTransitionStart: g, onTransitionEnd: v, attributes: y, ref: x, ...w } = t, E = zc(), j = Ie({
    name: "FloatingIndicator",
    classes: Bp,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: a,
    unstyled: i,
    attributes: y,
    vars: c,
    varsResolver: Vp,
    stylesCtx: { shouldReduceMotion: E }
  }), C = f.useRef(null), { initialized: T, hidden: D } = $y({
    target: l,
    parent: d,
    ref: C,
    displayAfterTransitionEnd: m,
    onTransitionStart: g,
    onTransitionEnd: v
  }), A = He(x, C);
  return !l || !d ? null : /* @__PURE__ */ s.jsx(oe, {
    ref: A,
    mod: [{
      initialized: T,
      hidden: D
    }, h],
    ...j("root"),
    ...w
  });
});
Os.displayName = "@mantine/core/FloatingIndicator";
Os.classes = Bp;
Os.varsResolver = Vp;
const [zy, Wc] = kn("Accordion component was not found in the tree"), [Fy, Hp] = kn("Accordion.Item component was not found in the tree");
var ra = {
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
const Uc = me((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: a, chevron: i, icon: c, onClick: l, onKeyDown: d, children: p, disabled: h, mod: m, ...g } = re("AccordionControl", null, e), { value: v } = Hp(), y = Wc(), x = y.isItemActive(v), w = typeof y.order == "number", E = `h${y.order}`, j = /* @__PURE__ */ s.jsxs(on, {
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
        disabled: h
      },
      m
    ],
    onClick: (C) => {
      l?.(C), y.onChange(v);
    },
    type: "button",
    disabled: h,
    "aria-expanded": x,
    "aria-controls": y.getRegionId(v),
    id: y.getControlId(v),
    onKeyDown: Tu({
      siblingSelector: "[data-accordion-control]",
      parentSelector: "[data-accordion]",
      activateOnFocus: !1,
      loop: y.loop,
      orientation: "vertical",
      onKeyDown: d
    }),
    ...g,
    children: [
      /* @__PURE__ */ s.jsx(oe, {
        component: "span",
        mod: {
          rotate: !y.disableChevronRotation && x,
          position: y.chevronPosition
        },
        ...y.getStyles("chevron", {
          classNames: t,
          styles: r
        }),
        children: i || y.chevron
      }),
      /* @__PURE__ */ s.jsx("span", {
        ...y.getStyles("label", {
          classNames: t,
          styles: r
        }),
        children: p
      }),
      c && /* @__PURE__ */ s.jsx(oe, {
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
  return w ? /* @__PURE__ */ s.jsx(E, {
    ...y.getStyles("itemTitle", {
      classNames: t,
      styles: r
    }),
    children: j
  }) : j;
});
Uc.displayName = "@mantine/core/AccordionControl";
Uc.classes = ra;
const Kc = me((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: a, value: i, mod: c, ...l } = re("AccordionItem", null, e), d = Wc();
  return /* @__PURE__ */ s.jsx(Fy, {
    value: { value: i },
    children: /* @__PURE__ */ s.jsx(oe, {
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
Kc.displayName = "@mantine/core/AccordionItem";
Kc.classes = ra;
const Gc = me((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: a, children: i, keepMounted: c, keepMountedMode: l, ...d } = re("AccordionPanel", null, e), { value: p } = Hp(), h = Wc();
  return /* @__PURE__ */ s.jsx(up, {
    ...h.getStyles("panel", {
      className: n,
      classNames: t,
      style: o,
      styles: r
    }),
    expanded: h.isItemActive(p),
    transitionDuration: h.transitionDuration ?? 200,
    role: "region",
    id: h.getRegionId(p),
    "aria-labelledby": h.getControlId(p),
    keepMounted: c ?? h.keepMounted,
    keepMountedMode: l ?? h.keepMountedMode,
    ...d,
    children: /* @__PURE__ */ s.jsx("div", {
      ...h.getStyles("content", {
        classNames: t,
        styles: r
      }),
      children: i
    })
  });
});
Gc.displayName = "@mantine/core/AccordionPanel";
Gc.classes = ra;
const _y = {
  multiple: !1,
  loop: !0,
  disableChevronRotation: !1,
  disableCollapse: !1,
  chevronPosition: "right",
  variant: "default",
  chevronSize: "auto",
  chevronIconSize: 16,
  keepMountedMode: "activity"
}, qp = Le((e, { transitionDuration: t, chevronSize: n, radius: o }) => ({ root: {
  "--accordion-transition-duration": t === void 0 ? void 0 : `${t}ms`,
  "--accordion-chevron-size": n === void 0 ? void 0 : Be(n),
  "--accordion-radius": o === void 0 ? void 0 : xt(o)
} })), Me = Yn((e) => {
  const t = re("Accordion", _y, e), { classNames: n, className: o, style: r, styles: a, unstyled: i, vars: c, children: l, multiple: d, value: p, defaultValue: h, onChange: m, id: g, loop: v, transitionDuration: y, disableChevronRotation: x, disableCollapse: w, chevronPosition: E, chevronSize: j, order: C, chevron: T, variant: D, radius: A, chevronIconSize: k, attributes: I, keepMounted: P, keepMountedMode: z, ...L } = t, F = _t(g), [_, V] = dt({
    value: p,
    defaultValue: h,
    finalValue: d ? [] : null,
    onChange: m
  }), M = ($) => Array.isArray(_) ? _.includes($) : $ === _, N = ($) => {
    if (!Array.isArray(_) && w && $ === _) return;
    const H = Array.isArray(_) ? _.includes($) ? _.filter((K) => K !== $) : [..._, $] : $ === _ ? null : $;
    V(H);
  }, R = Ie({
    name: "Accordion",
    classes: ra,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: a,
    unstyled: i,
    attributes: I,
    vars: c,
    varsResolver: qp
  });
  return /* @__PURE__ */ s.jsx(zy, {
    value: {
      isItemActive: M,
      onChange: N,
      getControlId: ss(`${F}-control`, "Accordion.Item component was rendered with invalid value or without value"),
      getRegionId: ss(`${F}-panel`, "Accordion.Item component was rendered with invalid value or without value"),
      chevron: T === null ? null : T || /* @__PURE__ */ s.jsx(Mu, { size: k }),
      transitionDuration: y,
      disableChevronRotation: x,
      chevronPosition: E,
      order: C,
      loop: v,
      getStyles: R,
      variant: D,
      unstyled: i,
      keepMounted: P,
      keepMountedMode: z
    },
    children: /* @__PURE__ */ s.jsx(oe, {
      ...R("root"),
      id: F,
      ...L,
      variant: D,
      "data-accordion": !0,
      children: l
    })
  });
});
Me.classes = ra;
Me.varsResolver = qp;
Me.displayName = "@mantine/core/Accordion";
Me.Item = Kc;
Me.Panel = Gc;
Me.Control = Uc;
Me.Chevron = Mu;
var Wp = {
  root: "m_66836ed3",
  wrapper: "m_a5d60502",
  body: "m_667c2793",
  title: "m_6a03f287",
  label: "m_698f4f23",
  icon: "m_667f2a6a",
  message: "m_7fa78076",
  closeButton: "m_87f54839"
};
const Up = Le((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
  const a = e.variantColorResolver({
    color: n || e.primaryColor,
    theme: e,
    variant: o || "light",
    autoContrast: r
  });
  return { root: {
    "--alert-radius": t === void 0 ? void 0 : xt(t),
    "--alert-bg": n || o ? a.background : void 0,
    "--alert-color": a.color,
    "--alert-bd": n || o ? a.border : void 0
  } };
}), $s = me((e) => {
  const t = re("Alert", null, e), { classNames: n, className: o, style: r, styles: a, unstyled: i, vars: c, radius: l, color: d, title: p, children: h, id: m, icon: g, withCloseButton: v, onClose: y, closeButtonLabel: x, variant: w, autoContrast: E, role: j, attributes: C, ...T } = t, D = Ie({
    name: "Alert",
    classes: Wp,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: a,
    unstyled: i,
    attributes: C,
    vars: c,
    varsResolver: Up
  }), A = _t(m), k = p && `${A}-title` || void 0, I = `${A}-body`;
  return /* @__PURE__ */ s.jsx(oe, {
    id: A,
    ...D("root", { variant: w }),
    variant: w,
    ...T,
    role: j || "alert",
    "aria-describedby": h ? I : void 0,
    "aria-labelledby": p ? k : void 0,
    children: /* @__PURE__ */ s.jsxs("div", {
      ...D("wrapper"),
      children: [
        g && /* @__PURE__ */ s.jsx("div", {
          ...D("icon"),
          children: g
        }),
        /* @__PURE__ */ s.jsxs("div", {
          ...D("body"),
          children: [p && /* @__PURE__ */ s.jsx("div", {
            ...D("title"),
            "data-with-close-button": v || void 0,
            children: /* @__PURE__ */ s.jsx("span", {
              id: k,
              ...D("label"),
              children: p
            })
          }), h && /* @__PURE__ */ s.jsx("div", {
            id: I,
            ...D("message"),
            "data-variant": w,
            children: h
          })]
        }),
        v && /* @__PURE__ */ s.jsx(Ts, {
          ...D("closeButton"),
          onClick: y,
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
$s.classes = Wp;
$s.varsResolver = Up;
$s.displayName = "@mantine/core/Alert";
function Kp(e) {
  return typeof e == "string" ? {
    value: e,
    label: e
  } : typeof e == "object" && "value" in e && !("label" in e) ? {
    value: e.value,
    label: `${e.value}`,
    disabled: e.disabled
  } : typeof e == "object" && "group" in e ? {
    group: e.group,
    items: e.items.map((t) => Kp(t))
  } : typeof e == "number" || typeof e == "bigint" || typeof e == "boolean" ? {
    value: e,
    label: `${e}`
  } : e;
}
function Gp(e) {
  return e ? e.map((t) => Kp(t)) : [];
}
function Yp(e) {
  return e.reduce((t, n) => "group" in n ? {
    ...t,
    ...Yp(n.items)
  } : (t[`${n.value}`] = n, t), {});
}
var mt = {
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
const By = { error: null }, Xp = Le((e, { size: t, color: n }) => ({ chevron: {
  "--combobox-chevron-size": _e(t, "combobox-chevron-size"),
  "--combobox-chevron-color": n ? tt(n, e) : void 0
} })), aa = me((e) => {
  const t = re("ComboboxChevron", By, e), { size: n, error: o, style: r, className: a, classNames: i, styles: c, unstyled: l, vars: d, attributes: p, mod: h, ...m } = t, g = Ie({
    name: "ComboboxChevron",
    classes: mt,
    props: t,
    style: r,
    className: a,
    classNames: i,
    styles: c,
    unstyled: l,
    vars: d,
    varsResolver: Xp,
    attributes: p,
    rootSelector: "chevron"
  });
  return /* @__PURE__ */ s.jsx(oe, {
    component: "svg",
    ...m,
    ...g("chevron"),
    size: n,
    viewBox: "0 0 15 15",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    mod: [
      "combobox-chevron",
      { error: o },
      h
    ],
    children: /* @__PURE__ */ s.jsx("path", {
      d: "M4.93179 5.43179C4.75605 5.60753 4.75605 5.89245 4.93179 6.06819C5.10753 6.24392 5.39245 6.24392 5.56819 6.06819L7.49999 4.13638L9.43179 6.06819C9.60753 6.24392 9.89245 6.24392 10.0682 6.06819C10.2439 5.89245 10.2439 5.60753 10.0682 5.43179L7.81819 3.18179C7.73379 3.0974 7.61933 3.04999 7.49999 3.04999C7.38064 3.04999 7.26618 3.0974 7.18179 3.18179L4.93179 5.43179ZM10.0682 9.56819C10.2439 9.39245 10.2439 9.10753 10.0682 8.93179C9.89245 8.75606 9.60753 8.75606 9.43179 8.93179L7.49999 10.8636L5.56819 8.93179C5.39245 8.75606 5.10753 8.75606 4.93179 8.93179C4.75605 9.10753 4.75605 9.39245 4.93179 9.56819L7.18179 11.8182C7.35753 11.9939 7.64245 11.9939 7.81819 11.8182L10.0682 9.56819Z",
      fill: "currentColor",
      fillRule: "evenodd",
      clipRule: "evenodd"
    })
  });
});
aa.classes = mt;
aa.varsResolver = Xp;
aa.displayName = "@mantine/core/ComboboxChevron";
const [Vy, At] = kn("Combobox component was not found in tree");
function Jp({ onMouseDown: e, onClick: t, onClear: n, ...o }) {
  return /* @__PURE__ */ s.jsx(zt.ClearButton, {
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
Jp.displayName = "@mantine/core/ComboboxClearButton";
const Yc = me((e) => {
  const { classNames: t, styles: n, className: o, style: r, hidden: a, ...i } = re("ComboboxDropdown", null, e), c = At();
  return /* @__PURE__ */ s.jsx(Nt.Dropdown, {
    ...i,
    role: "presentation",
    "data-hidden": a || void 0,
    "data-floating-height": c.floatingHeight || void 0,
    ...c.getStyles("dropdown", {
      className: o,
      style: r,
      classNames: t,
      styles: n
    })
  });
});
Yc.classes = mt;
Yc.displayName = "@mantine/core/ComboboxDropdown";
const Hy = { refProp: "ref" }, Zp = me((e) => {
  const { children: t, refProp: n, ref: o } = re("ComboboxDropdownTarget", Hy, e);
  if (At(), !vg(t)) throw new Error("Combobox.DropdownTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return /* @__PURE__ */ s.jsx(Nt.Target, {
    ref: o,
    refProp: n,
    children: t
  });
});
Zp.displayName = "@mantine/core/ComboboxDropdownTarget";
const Xc = me((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: a, ...i } = re("ComboboxEmpty", null, e), c = At();
  return /* @__PURE__ */ s.jsx(oe, {
    ...c.getStyles("empty", {
      className: n,
      classNames: t,
      styles: r,
      style: o
    }),
    ...i
  });
});
Xc.classes = mt;
Xc.displayName = "@mantine/core/ComboboxEmpty";
function Jc({ onKeyDown: e, onClick: t, withKeyboardNavigation: n, withAriaAttributes: o, withExpandedAttribute: r, targetType: a, autoComplete: i }) {
  const c = At(), [l, d] = f.useState(null), p = (g) => {
    if (e?.(g), !c.readOnly && n) {
      if (g.nativeEvent.isComposing) return;
      if (g.nativeEvent.code === "ArrowDown" && (g.preventDefault(), c.store.dropdownOpened ? d(c.store.selectNextOption()) : (c.store.openDropdown("keyboard"), d(c.store.selectActiveOption()), c.store.updateSelectedOptionIndex("selected", { scrollIntoView: !0 }))), g.nativeEvent.code === "ArrowUp" && (g.preventDefault(), c.store.dropdownOpened ? d(c.store.selectPreviousOption()) : (c.store.openDropdown("keyboard"), d(c.store.selectActiveOption()), c.store.updateSelectedOptionIndex("selected", { scrollIntoView: !0 }))), g.nativeEvent.code === "Enter" || g.nativeEvent.code === "NumpadEnter") {
        if (g.nativeEvent.keyCode === 229) return;
        const v = c.store.getSelectedOptionIndex();
        c.store.dropdownOpened && v !== -1 ? (g.preventDefault(), c.store.clickSelectedOption()) : a === "button" && (g.preventDefault(), c.store.openDropdown("keyboard"));
      }
      g.key === "Escape" && c.store.closeDropdown("keyboard"), g.nativeEvent.code === "Space" && a === "button" && (g.preventDefault(), c.store.toggleDropdown("keyboard"));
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
    onKeyDown: p,
    onClick: (g) => {
      a === "button" && g.currentTarget.focus(), t?.(g);
    }
  };
}
const qy = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, Qp = me((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: a, targetType: i, autoComplete: c, ref: l, ...d } = re("ComboboxEventsTarget", qy, e), p = Cs(t);
  if (!p) throw new Error("Combobox.EventsTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const h = At(), m = Jc({
    targetType: i,
    withAriaAttributes: r,
    withKeyboardNavigation: o,
    withExpandedAttribute: a,
    onKeyDown: p.props.onKeyDown,
    onClick: p.props.onClick,
    autoComplete: c
  });
  return f.cloneElement(p, {
    ...m,
    ...d,
    [n]: He(l, h.store.targetRef, Rc(p))
  });
});
Qp.displayName = "@mantine/core/ComboboxEventsTarget";
const Zc = me((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: a, ...i } = re("ComboboxFooter", null, e), c = At();
  return /* @__PURE__ */ s.jsx(oe, {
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
Zc.classes = mt;
Zc.displayName = "@mantine/core/ComboboxFooter";
const Qc = me((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: a, children: i, label: c, id: l, ...d } = re("ComboboxGroup", null, e), p = At(), h = _t(l), m = c != null && c !== !1 && c !== "";
  return /* @__PURE__ */ s.jsxs(oe, {
    role: "group",
    "aria-labelledby": m ? h : void 0,
    ...p.getStyles("group", {
      className: n,
      classNames: t,
      style: o,
      styles: r
    }),
    ...d,
    children: [m && /* @__PURE__ */ s.jsx("div", {
      id: h,
      ...p.getStyles("groupLabel", {
        classNames: t,
        styles: r
      }),
      children: c
    }), i]
  });
});
Qc.classes = mt;
Qc.displayName = "@mantine/core/ComboboxGroup";
const el = me((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: a, ...i } = re("ComboboxHeader", null, e), c = At();
  return /* @__PURE__ */ s.jsx(oe, {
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
el.classes = mt;
el.displayName = "@mantine/core/ComboboxHeader";
function ef({ value: e, valuesDivider: t = ",", ...n }) {
  return /* @__PURE__ */ s.jsx("input", {
    type: "hidden",
    value: Array.isArray(e) ? e.join(t) : e ? `${e}` : "",
    ...n
  });
}
ef.displayName = "@mantine/core/ComboboxHiddenInput";
const tl = me((e) => {
  const t = re("ComboboxOption", null, e), { classNames: n, className: o, style: r, styles: a, vars: i, onClick: c, id: l, active: d, onMouseDown: p, onMouseOver: h, disabled: m, selected: g, mod: v, ...y } = t, x = At(), w = f.useId(), E = l || w;
  return /* @__PURE__ */ s.jsx(oe, {
    ...x.getStyles("option", {
      className: o,
      classNames: n,
      styles: a,
      style: r
    }),
    ...y,
    id: E,
    mod: [
      "combobox-option",
      {
        "combobox-active": d,
        "combobox-disabled": m,
        "combobox-selected": g
      },
      v
    ],
    role: "option",
    onClick: (j) => {
      m ? j.preventDefault() : (x.onOptionSubmit?.(t.value, t), c?.(j));
    },
    onMouseDown: (j) => {
      j.preventDefault(), p?.(j);
    },
    onMouseOver: (j) => {
      x.resetSelectionOnOptionHover && x.store.resetSelectedOption(), h?.(j);
    }
  });
});
tl.classes = mt;
tl.displayName = "@mantine/core/ComboboxOption";
const nl = me((e) => {
  const { classNames: t, className: n, style: o, styles: r, id: a, onMouseDown: i, labelledBy: c, ...l } = re("ComboboxOptions", null, e), d = At(), p = _t(a);
  return f.useEffect(() => {
    d.store.setListId(p);
  }, [p]), /* @__PURE__ */ s.jsx(oe, {
    ...d.getStyles("options", {
      className: n,
      style: o,
      classNames: t,
      styles: r
    }),
    ...l,
    id: p,
    role: "listbox",
    "aria-labelledby": c,
    onMouseDown: (h) => {
      h.preventDefault(), i?.(h);
    }
  });
});
nl.classes = mt;
nl.displayName = "@mantine/core/ComboboxOptions";
const Wy = {
  withAriaAttributes: !0,
  withKeyboardNavigation: !0
}, ol = me((e) => {
  const { classNames: t, styles: n, unstyled: o, vars: r, withAriaAttributes: a, onKeyDown: i, onClick: c, withKeyboardNavigation: l, size: d, ref: p, ...h } = re("ComboboxSearch", Wy, e), m = At(), g = m.getStyles("search"), v = Jc({
    targetType: "input",
    withAriaAttributes: a,
    withKeyboardNavigation: l,
    withExpandedAttribute: !1,
    onKeyDown: i,
    onClick: c,
    autoComplete: "off"
  });
  return /* @__PURE__ */ s.jsx(zt, {
    ref: He(p, m.store.searchRef),
    classNames: [{ input: g.className }, t],
    styles: [{ input: g.style }, n],
    size: d || m.size,
    ...v,
    ...h,
    __staticSelector: "Combobox"
  });
});
ol.classes = mt;
ol.displayName = "@mantine/core/ComboboxSearch";
const Uy = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, tf = me((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: a, targetType: i, autoComplete: c, ref: l, ...d } = re("ComboboxTarget", Uy, e), p = Cs(t);
  if (!p) throw new Error("Combobox.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const h = At(), m = Jc({
    targetType: i,
    withAriaAttributes: r,
    withKeyboardNavigation: o,
    withExpandedAttribute: a,
    onKeyDown: p.props.onKeyDown,
    onClick: p.props.onClick,
    autoComplete: c
  }), g = f.cloneElement(p, {
    ...m,
    ...d
  });
  return /* @__PURE__ */ s.jsx(Nt.Target, {
    refProp: n,
    ref: He(l, h.store.targetRef),
    children: g
  });
});
tf.displayName = "@mantine/core/ComboboxTarget";
function Ky(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function Gy(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function Yy(e) {
  for (let t = 0; t < e.length; t += 1) if (!e[t].hasAttribute("data-combobox-disabled")) return t;
  return -1;
}
function rl({ defaultOpened: e, opened: t, onOpenedChange: n, onDropdownClose: o, onDropdownOpen: r, loop: a = !0, scrollBehavior: i = "instant" } = {}) {
  const [c, l] = dt({
    value: t,
    defaultValue: e,
    finalValue: !1,
    onChange: n
  }), d = f.useRef(null), p = f.useRef(-1), h = f.useRef(null), m = f.useRef(null), g = f.useRef(-1), v = f.useRef(-1), y = f.useRef(-1), x = f.useCallback((M = "unknown") => {
    c || (l(!0), r?.(M));
  }, [
    l,
    r,
    c
  ]), w = f.useCallback((M = "unknown") => {
    c && (l(!1), o?.(M));
  }, [
    l,
    o,
    c
  ]), E = f.useCallback((M = "unknown") => {
    c ? w(M) : x(M);
  }, [
    w,
    x,
    c
  ]), j = f.useCallback(() => {
    const M = Qt(m.current);
    Fa(`#${d.current} [data-combobox-selected]`, M)?.removeAttribute("data-combobox-selected");
  }, []), C = f.useCallback((M) => {
    const N = Qt(m.current), R = Fa(`#${d.current}`, N), $ = R ? un("[data-combobox-option]", R) : null;
    if (!$) return null;
    const H = M >= $.length ? 0 : M < 0 ? $.length - 1 : M;
    return p.current = H, $?.[H] && !$[H].hasAttribute("data-combobox-disabled") ? (j(), $[H].setAttribute("data-combobox-selected", "true"), $[H].scrollIntoView({
      block: "nearest",
      behavior: i
    }), $[H].id) : null;
  }, [i, j]), T = f.useCallback(() => {
    const M = Qt(m.current), N = Fa(`#${d.current} [data-combobox-active]`, M);
    if (N) {
      const R = un(`#${d.current} [data-combobox-option]`, M).findIndex(($) => $ === N);
      return C(R);
    }
    return C(0);
  }, [C]), D = f.useCallback(() => {
    const M = Qt(m.current), N = un(`#${d.current} [data-combobox-option]`, M);
    return C(Gy(p.current, N, a));
  }, [C, a]), A = f.useCallback(() => {
    const M = Qt(m.current), N = un(`#${d.current} [data-combobox-option]`, M);
    return C(Ky(p.current, N, a));
  }, [C, a]), k = f.useCallback(() => {
    const M = Qt(m.current), N = un(`#${d.current} [data-combobox-option]`, M);
    return C(Yy(N));
  }, [C]), I = f.useCallback((M = "selected", N) => {
    if (typeof M == "number") {
      p.current = M;
      const R = Qt(m.current), $ = un(`#${d.current} [data-combobox-option]`, R);
      N?.scrollIntoView && $[M]?.scrollIntoView({
        block: "nearest",
        behavior: i
      });
      return;
    }
    y.current = window.setTimeout(() => {
      const R = Qt(m.current), $ = un(`#${d.current} [data-combobox-option]`, R), H = $.findIndex((K) => K.hasAttribute(`data-combobox-${M}`));
      p.current = H, N?.scrollIntoView && $[H]?.scrollIntoView({
        block: "nearest",
        behavior: i
      });
    }, 0);
  }, []), P = f.useCallback(() => {
    p.current = -1, j();
  }, [j]), z = f.useCallback(() => {
    const M = Qt(m.current);
    un(`#${d.current} [data-combobox-option]`, M)?.[p.current]?.click();
  }, []), L = f.useCallback((M) => {
    d.current = M;
  }, []), F = f.useCallback(() => {
    g.current = window.setTimeout(() => h.current?.focus(), 0);
  }, []), _ = f.useCallback(() => {
    v.current = window.setTimeout(() => m.current?.focus(), 0);
  }, []), V = f.useCallback(() => p.current, []);
  return f.useEffect(() => () => {
    window.clearTimeout(g.current), window.clearTimeout(v.current), window.clearTimeout(y.current);
  }, []), {
    dropdownOpened: c,
    openDropdown: x,
    closeDropdown: w,
    toggleDropdown: E,
    selectedOptionIndex: p.current,
    getSelectedOptionIndex: V,
    selectOption: C,
    selectFirstOption: k,
    selectActiveOption: T,
    selectNextOption: D,
    selectPreviousOption: A,
    resetSelectedOption: P,
    updateSelectedOptionIndex: I,
    listId: d.current,
    setListId: L,
    clickSelectedOption: z,
    searchRef: h,
    focusSearchInput: F,
    targetRef: m,
    focusTarget: _
  };
}
const Xy = {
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
}, nf = Le((e, { size: t, dropdownPadding: n }) => ({
  options: {
    "--combobox-option-fz": as(t),
    "--combobox-option-padding": _e(t, "combobox-option-padding")
  },
  dropdown: {
    "--combobox-padding": n === void 0 ? void 0 : Be(n),
    "--combobox-option-fz": as(t),
    "--combobox-option-padding": _e(t, "combobox-option-padding")
  }
})), Ne = (e) => {
  const t = re("Combobox", Xy, e), { classNames: n, styles: o, unstyled: r, children: a, store: i, vars: c, onOptionSubmit: l, onClose: d, size: p, dropdownPadding: h, resetSelectionOnOptionHover: m, __staticSelector: g, readOnly: v, attributes: y, floatingHeight: x, middlewares: w, ...E } = t, j = x === "viewport" ? {
    ...w,
    flip: !1,
    size: {
      ...typeof w?.size == "object" ? w.size : {},
      padding: typeof w?.size == "object" && w.size.padding !== void 0 ? w.size.padding : 10,
      apply: ({ availableHeight: k, availableWidth: I, elements: P, ...z }) => {
        P.floating.style.setProperty("--combobox-floating-max-height", `${k}px`);
        const L = w?.size;
        typeof L == "object" && L.apply ? L.apply({
          availableHeight: k,
          availableWidth: I,
          elements: P,
          ...z
        }) : L && Object.assign(P.floating.style, {
          maxWidth: `${I}px`,
          maxHeight: `${k}px`
        });
      }
    }
  } : w, C = rl(), T = i || C, D = Ie({
    name: g || "Combobox",
    classes: mt,
    props: t,
    classNames: n,
    styles: o,
    unstyled: r,
    attributes: y,
    vars: c,
    varsResolver: nf
  }), A = () => {
    d?.(), T.closeDropdown();
  };
  return /* @__PURE__ */ s.jsx(Vy, {
    value: {
      getStyles: D,
      store: T,
      onOptionSubmit: l,
      size: p,
      resetSelectionOnOptionHover: m,
      readOnly: v,
      floatingHeight: x
    },
    children: /* @__PURE__ */ s.jsx(Nt, {
      opened: T.dropdownOpened,
      ...E,
      middlewares: j,
      onChange: (k) => !k && A(),
      withRoles: !1,
      unstyled: r,
      children: a
    })
  });
}, Jy = (e) => e;
Ne.extend = Jy;
Ne.classes = mt;
Ne.varsResolver = nf;
Ne.displayName = "@mantine/core/Combobox";
Ne.Target = tf;
Ne.Dropdown = Yc;
Ne.Options = nl;
Ne.Option = tl;
Ne.Search = ol;
Ne.Empty = Xc;
Ne.Chevron = aa;
Ne.Footer = Zc;
Ne.Header = el;
Ne.EventsTarget = Qp;
Ne.DropdownTarget = Zp;
Ne.Group = Qc;
Ne.ClearButton = Jp;
Ne.HiddenInput = ef;
function of({ children: e, role: t }) {
  const n = f.use(cb);
  return n ? /* @__PURE__ */ s.jsx("div", {
    role: t,
    "aria-labelledby": n.labelId,
    "aria-describedby": n.describedBy,
    children: e
  }) : /* @__PURE__ */ s.jsx(s.Fragment, { children: e });
}
const al = f.createContext(null), Zy = { hiddenInputValuesSeparator: "," }, sl = Yn(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: a, children: i, readOnly: c, name: l, hiddenInputValuesSeparator: d, hiddenInputProps: p, maxSelectedValues: h, disabled: m, ...g } = re("CheckboxGroup", Zy, e), [v, y] = dt({
    value: t,
    defaultValue: n,
    finalValue: [],
    onChange: o
  }), x = (j) => {
    const C = typeof j == "string" ? j : j.currentTarget.value;
    if (c) return;
    const T = v.includes(C);
    !T && h && v.length >= h || y(T ? v.filter((D) => D !== C) : [...v, C]);
  }, w = (j) => {
    if (m) return !0;
    if (!h) return !1;
    const C = v.includes(j), T = v.length >= h;
    return !C && T;
  }, E = v.join(d);
  return /* @__PURE__ */ s.jsx(al, {
    value: {
      value: v,
      onChange: x,
      size: r,
      isDisabled: w
    },
    children: /* @__PURE__ */ s.jsxs(zt.Wrapper, {
      size: r,
      ...a,
      ...g,
      labelElement: "div",
      __staticSelector: "CheckboxGroup",
      children: [/* @__PURE__ */ s.jsx(of, {
        role: "group",
        children: i
      }), /* @__PURE__ */ s.jsx("input", {
        type: "hidden",
        name: l,
        value: E,
        ...p
      })]
    })
  });
}));
sl.classes = zt.Wrapper.classes;
sl.displayName = "@mantine/core/CheckboxGroup";
var rf = { card: "m_26775b0a" };
const af = f.createContext(null), Qy = { withBorder: !0 }, sf = Le((e, { radius: t }) => ({ card: { "--card-radius": xt(t) } })), zs = me((e) => {
  const t = re("CheckboxCard", Qy, e), { classNames: n, className: o, style: r, styles: a, unstyled: i, vars: c, checked: l, mod: d, withBorder: p, value: h, onClick: m, defaultChecked: g, onChange: v, indeterminate: y, attributes: x, ...w } = t, E = Ie({
    name: "CheckboxCard",
    classes: rf,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: a,
    unstyled: i,
    attributes: x,
    vars: c,
    varsResolver: sf,
    rootSelector: "card"
  }), j = f.use(al), C = typeof l == "boolean" ? l : j ? j.value.includes(h || "") : void 0, [T, D] = dt({
    value: C,
    defaultValue: g,
    finalValue: !1,
    onChange: v
  });
  return /* @__PURE__ */ s.jsx(af, {
    value: {
      checked: T,
      indeterminate: y
    },
    children: /* @__PURE__ */ s.jsx(on, {
      mod: [{
        "with-border": p,
        checked: T,
        indeterminate: y
      }, d],
      ...E("card"),
      ...w,
      role: "checkbox",
      "aria-checked": y ? "mixed" : T,
      onClick: (A) => {
        m?.(A), j?.onChange(h || ""), D(!T);
      }
    })
  });
});
zs.displayName = "@mantine/core/CheckboxCard";
zs.classes = rf;
zs.varsResolver = sf;
var cf = {
  indicator: "m_5e5256ee",
  icon: "m_1b1c543a",
  "indicator--outline": "m_76e20374"
};
const ex = {
  icon: Ru,
  variant: "filled",
  radius: "sm"
}, lf = Le((e, { radius: t, color: n, size: o, iconColor: r, variant: a, autoContrast: i }) => {
  const c = Ms({
    color: n || e.primaryColor,
    theme: e
  }), l = c.isThemeColor && c.shade === void 0 ? `var(--mantine-color-${c.color}-outline)` : c.color;
  return { indicator: {
    "--checkbox-size": _e(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : xt(t),
    "--checkbox-color": a === "outline" ? l : tt(n, e),
    "--checkbox-icon-color": r ? tt(r, e) : oa(i, e) ? fr({
      color: n,
      theme: e,
      autoContrast: i
    }) : void 0
  } };
}), Fs = me((e) => {
  const t = re("CheckboxIndicator", ex, e), { classNames: n, className: o, style: r, styles: a, unstyled: i, vars: c, icon: l, indeterminate: d, radius: p, color: h, iconColor: m, autoContrast: g, checked: v, mod: y, variant: x, disabled: w, attributes: E, ...j } = t, C = Ie({
    name: "CheckboxIndicator",
    classes: cf,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: a,
    unstyled: i,
    attributes: E,
    vars: c,
    varsResolver: lf,
    rootSelector: "indicator"
  }), T = f.use(af), D = typeof d == "boolean" ? d : T?.indeterminate, A = typeof v == "boolean" || typeof d == "boolean" ? v || d : T?.checked || T?.indeterminate || !1;
  return /* @__PURE__ */ s.jsx(oe, {
    ...C("indicator", { variant: x }),
    variant: x,
    mod: [{
      checked: A,
      disabled: w
    }, y],
    ...j,
    children: /* @__PURE__ */ s.jsx(l, {
      indeterminate: D,
      ...C("icon")
    })
  });
});
Fs.displayName = "@mantine/core/CheckboxIndicator";
Fs.classes = cf;
Fs.varsResolver = lf;
var df = {
  root: "m_5f75b09e",
  body: "m_5f6e695e",
  labelWrapper: "m_d3ea56bb",
  label: "m_8ee546b8",
  description: "m_328f68c0",
  error: "m_8e8a99cc"
};
const tx = df;
function il({ __staticSelector: e, __stylesApiProps: t, className: n, classNames: o, styles: r, unstyled: a, children: i, label: c, description: l, id: d, disabled: p, error: h, size: m, labelPosition: g = "left", bodyElement: v = "div", labelElement: y = "label", variant: x, style: w, vars: E, mod: j, attributes: C, ...T }) {
  const D = Ie({
    name: e,
    props: t,
    className: n,
    style: w,
    classes: df,
    classNames: o,
    styles: r,
    unstyled: a,
    attributes: C
  }), A = l ? `${d}-description` : void 0, k = h && typeof h != "boolean" ? `${d}-error` : void 0;
  return /* @__PURE__ */ s.jsx(oe, {
    ...D("root"),
    __vars: {
      "--label-fz": as(m),
      "--label-lh": _e(m, "label-lh")
    },
    mod: [{ "label-position": g }, j],
    variant: x,
    size: m,
    ...T,
    children: /* @__PURE__ */ s.jsxs(oe, {
      component: v,
      htmlFor: v === "label" ? d : void 0,
      ...D("body"),
      children: [i, /* @__PURE__ */ s.jsxs("div", {
        ...D("labelWrapper"),
        "data-disabled": p || void 0,
        children: [
          c && /* @__PURE__ */ s.jsx(oe, {
            component: y,
            htmlFor: y === "label" ? d : void 0,
            ...D("label"),
            "data-disabled": p || void 0,
            children: c
          }),
          l && /* @__PURE__ */ s.jsx(zt.Description, {
            id: A,
            size: m,
            __inheritStyles: !1,
            ...D("description"),
            children: l
          }),
          h && typeof h != "boolean" && /* @__PURE__ */ s.jsx(zt.Error, {
            id: k,
            size: m,
            __inheritStyles: !1,
            ...D("error"),
            children: h
          })
        ]
      })]
    })
  });
}
il.displayName = "@mantine/core/InlineInput";
var uf = {
  root: "m_bf2d988c",
  inner: "m_26062bec",
  input: "m_26063560",
  icon: "m_bf295423",
  "input--outline": "m_215c4542"
};
const nx = {
  labelPosition: "right",
  icon: Ru,
  withErrorStyles: !0,
  variant: "filled",
  radius: "sm"
}, pf = Le((e, { radius: t, color: n, size: o, iconColor: r, variant: a, autoContrast: i }) => {
  const c = Ms({
    color: n || e.primaryColor,
    theme: e
  }), l = c.isThemeColor && c.shade === void 0 ? `var(--mantine-color-${c.color}-outline)` : c.color;
  return { root: {
    "--checkbox-size": _e(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : xt(t),
    "--checkbox-color": a === "outline" ? l : tt(n, e),
    "--checkbox-icon-color": r ? tt(r, e) : oa(i, e) ? fr({
      color: n,
      theme: e,
      autoContrast: i
    }) : void 0
  } };
}), rn = me((e) => {
  const t = re("Checkbox", nx, e), { classNames: n, className: o, style: r, styles: a, unstyled: i, vars: c, color: l, label: d, id: p, size: h, radius: m, wrapperProps: g, checked: v, labelPosition: y, description: x, error: w, disabled: E, variant: j, indeterminate: C, icon: T, rootRef: D, iconColor: A, onChange: k, autoContrast: I, mod: P, attributes: z, readOnly: L, onClick: F, withErrorStyles: _, ref: V, ...M } = t, N = f.useRef(null), R = f.use(al), $ = h || R?.size, H = Ie({
    name: "Checkbox",
    props: t,
    classes: uf,
    className: o,
    style: r,
    classNames: n,
    styles: a,
    unstyled: i,
    attributes: z,
    vars: c,
    varsResolver: pf
  }), { styleProps: K, rest: O } = ap(M), Y = _t(p), Q = [
    x ? `${Y}-description` : void 0,
    w && typeof w != "boolean" ? `${Y}-error` : void 0,
    O["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, ae = {
    checked: R?.value.includes(O.value) ?? v,
    onChange: (B) => {
      L || (R?.onChange(B), k?.(B));
    }
  }, se = R?.isDisabled?.(O.value) ?? !1, ce = E || se;
  return f.useEffect(() => {
    N.current && (N.current.indeterminate = C || !1, C ? N.current.setAttribute("data-indeterminate", "true") : N.current.removeAttribute("data-indeterminate"));
  }, [C]), /* @__PURE__ */ s.jsx(il, {
    ...H("root"),
    __staticSelector: "Checkbox",
    __stylesApiProps: t,
    id: Y,
    size: $,
    labelPosition: y,
    label: d,
    description: x,
    error: w,
    disabled: ce,
    classNames: n,
    styles: a,
    unstyled: i,
    "data-checked": ae.checked || v || void 0,
    variant: j,
    ref: D,
    mod: P,
    attributes: z,
    inert: O.inert,
    ...K,
    ...g,
    children: /* @__PURE__ */ s.jsxs(oe, {
      ...H("inner"),
      mod: { labelPosition: y },
      children: [/* @__PURE__ */ s.jsx(oe, {
        component: "input",
        id: Y,
        ref: He(N, V),
        mod: {
          error: !!w,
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
          L && ae.checked === void 0 && B.preventDefault(), F?.(B);
        }
      }), /* @__PURE__ */ s.jsx(T, {
        indeterminate: C,
        ...H("icon")
      })]
    })
  });
});
rn.classes = {
  ...uf,
  ...tx
};
rn.varsResolver = pf;
rn.displayName = "@mantine/core/Checkbox";
rn.Group = sl;
rn.Indicator = Fs;
rn.Card = zs;
function Or(e) {
  return "group" in e;
}
function ff({ options: e, search: t, limit: n }) {
  const o = t.trim().toLowerCase(), r = [];
  for (let a = 0; a < e.length; a += 1) {
    const i = e[a];
    if (r.length === n) return r;
    Or(i) && r.push({
      group: i.group,
      items: ff({
        options: i.items,
        search: t,
        limit: n - r.length
      })
    }), Or(i) || i.label.toLowerCase().includes(o) && r.push(i);
  }
  return r;
}
function ox(e) {
  if (e.length === 0) return !0;
  for (const t of e)
    if (!("group" in t) || t.items.length > 0) return !1;
  return !0;
}
function hf(e, t = /* @__PURE__ */ new Set()) {
  if (Array.isArray(e))
    for (const n of e) if (Or(n)) hf(n.items, t);
    else {
      if (typeof n.value > "u") throw new Error("[@mantine/core] Each option must have value property");
      if (t.has(n.value)) throw new Error(`[@mantine/core] Duplicate options are not supported. Option with value "${n.value}" was provided more than once`);
      t.add(n.value);
    }
}
function rx(e, t) {
  return Array.isArray(e) ? e.includes(t) : e === t;
}
function mf({ data: e, withCheckIcon: t, withAlignedLabels: n, value: o, checkIconPosition: r, unstyled: a, renderOption: i }) {
  if (!Or(e)) {
    const l = rx(o, e.value), d = t && (l ? /* @__PURE__ */ s.jsx(Iu, { className: mt.optionsDropdownCheckIcon }) : n ? /* @__PURE__ */ s.jsx("div", { className: mt.optionsDropdownCheckPlaceholder }) : null), p = /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      r === "left" && d,
      /* @__PURE__ */ s.jsx("span", { children: e.label }),
      r === "right" && d
    ] });
    return /* @__PURE__ */ s.jsx(Ne.Option, {
      value: e.value,
      disabled: e.disabled,
      className: wn({ [mt.optionsDropdownOption]: !a }),
      "data-reverse": r === "right" || void 0,
      "data-checked": l || void 0,
      "aria-selected": l,
      active: l,
      children: typeof i == "function" ? i({
        option: e,
        checked: l
      }) : p
    });
  }
  const c = e.items.map((l) => /* @__PURE__ */ s.jsx(mf, {
    data: l,
    value: o,
    unstyled: a,
    withCheckIcon: t,
    withAlignedLabels: n,
    checkIconPosition: r,
    renderOption: i
  }, `${l.value}`));
  return /* @__PURE__ */ s.jsx(Ne.Group, {
    label: e.group,
    children: c
  });
}
function ax({ data: e, hidden: t, hiddenWhenEmpty: n, filter: o, search: r, limit: a, maxDropdownHeight: i, floatingHeight: c, withScrollArea: l = !0, filterOptions: d = !0, withCheckIcon: p = !1, withAlignedLabels: h = !1, value: m, checkIconPosition: g, nothingFoundMessage: v, unstyled: y, labelId: x, renderOption: w, scrollAreaProps: E, "aria-label": j }) {
  const C = At();
  hf(e);
  const T = typeof r == "string" ? (o || ff)({
    options: e,
    search: d ? r : "",
    limit: a ?? 1 / 0
  }) : e, D = ox(T), A = T.map((k, I) => /* @__PURE__ */ s.jsx(mf, {
    data: k,
    withCheckIcon: p,
    withAlignedLabels: h,
    value: m,
    checkIconPosition: g,
    unstyled: y,
    renderOption: w
  }, Or(k) ? `group-${typeof k.group == "string" ? k.group : I}` : `${k.value}`));
  return /* @__PURE__ */ s.jsx(Ne.Dropdown, {
    hidden: t || n && D,
    "data-composed": !0,
    children: /* @__PURE__ */ s.jsxs(Ne.Options, {
      labelledBy: x,
      "aria-label": j,
      children: [l ? /* @__PURE__ */ s.jsx(cn.Autosize, {
        mah: (c ?? C.floatingHeight) === "viewport" ? "var(--combobox-floating-options-max-height)" : i ?? 220,
        type: "scroll",
        scrollbarSize: "var(--combobox-padding)",
        offsetScrollbars: "y",
        ...E,
        children: A
      }) : A, D && v && /* @__PURE__ */ s.jsx(Ne.Empty, { children: v })]
    })
  });
}
function sx(e) {
  const t = e.currentTarget;
  return Qt(t).activeElement !== t;
}
var gf = {
  root: "m_de3d2490",
  colorOverlay: "m_862f3d1b",
  shadowOverlay: "m_98ae7f22",
  alphaOverlay: "m_95709ac0",
  childrenOverlay: "m_93e74e3"
};
const vd = { withShadow: !0 }, vf = Le((e, { radius: t, size: n }) => ({ root: {
  "--cs-radius": t === void 0 ? void 0 : xt(t),
  "--cs-size": Be(n)
} })), bo = op((e) => {
  const t = re("ColorSwatch", vd, e), { classNames: n, className: o, style: r, styles: a, unstyled: i, vars: c, color: l, radius: d, withShadow: p, children: h, attributes: m, ...g } = re("ColorSwatch", vd, t), v = Ie({
    name: "ColorSwatch",
    props: t,
    classes: gf,
    className: o,
    style: r,
    classNames: n,
    styles: a,
    unstyled: i,
    attributes: m,
    vars: c,
    varsResolver: vf
  });
  return /* @__PURE__ */ s.jsxs(oe, {
    ...v("root", { focusable: !0 }),
    ...g,
    children: [
      /* @__PURE__ */ s.jsx("span", { ...v("alphaOverlay") }),
      p && /* @__PURE__ */ s.jsx("span", { ...v("shadowOverlay") }),
      /* @__PURE__ */ s.jsx("span", { ...v("colorOverlay", { style: { backgroundColor: l } }) }),
      /* @__PURE__ */ s.jsx("span", {
        ...v("childrenOverlay"),
        children: h
      })
    ]
  });
});
bo.classes = gf;
bo.varsResolver = vf;
bo.displayName = "@mantine/core/ColorSwatch";
function Ot(e, t = 0, n = 10 ** t) {
  return Math.round(n * e) / n;
}
function ix({ h: e, s: t, l: n, a: o }) {
  const r = t * ((n < 50 ? n : 100 - n) / 100);
  return {
    h: e,
    s: r > 0 ? 2 * r / (n + r) * 100 : 0,
    v: n + r,
    a: o
  };
}
const cx = {
  grad: 360 / 400,
  turn: 360,
  rad: 360 / (Math.PI * 2)
};
function lx(e, t = "deg") {
  return Number(e) * (cx[t] || 1);
}
const dx = /hsla?\(?\s*(-?\d*\.?\d+)(deg|rad|grad|turn)?[,\s]+(-?\d*\.?\d+)%?[,\s]+(-?\d*\.?\d+)%?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function bd(e) {
  const t = dx.exec(e);
  return t ? ix({
    h: lx(t[1], t[2]),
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
function Qi({ r: e, g: t, b: n, a: o }) {
  const r = Math.max(e, t, n), a = r - Math.min(e, t, n), i = a ? r === e ? (t - n) / a : r === t ? 2 + (n - e) / a : 4 + (e - t) / a : 0;
  return {
    h: Ot(60 * (i < 0 ? i + 6 : i), 3),
    s: Ot(r ? a / r * 100 : 0, 3),
    v: Ot(r / 255 * 100, 3),
    a: o
  };
}
function ec(e) {
  const t = e[0] === "#" ? e.slice(1) : e;
  return t.length === 3 ? Qi({
    r: parseInt(t[0] + t[0], 16),
    g: parseInt(t[1] + t[1], 16),
    b: parseInt(t[2] + t[2], 16),
    a: 1
  }) : Qi({
    r: parseInt(t.slice(0, 2), 16),
    g: parseInt(t.slice(2, 4), 16),
    b: parseInt(t.slice(4, 6), 16),
    a: 1
  });
}
function ux(e) {
  const t = e[0] === "#" ? e.slice(1) : e, n = (a) => Ot(parseInt(a, 16) / 255, 3);
  if (t.length === 4) {
    const a = t.slice(0, 3), i = n(t[3] + t[3]);
    return {
      ...ec(a),
      a: i
    };
  }
  const o = t.slice(0, 6), r = n(t.slice(6, 8));
  return {
    ...ec(o),
    a: r
  };
}
const px = /rgba?\(?\s*(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function yd(e) {
  const t = px.exec(e);
  return t ? Qi({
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
const bf = {
  hex: /^#?([0-9A-F]{3}){1,2}$/i,
  hexa: /^#?([0-9A-F]{4}){1,2}$/i,
  rgb: /^rgb\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  rgba: /^rgba\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  hsl: /hsl\(\s*(\d+)\s*,\s*(\d+(?:\.\d+)?%)\s*,\s*(\d+(?:\.\d+)?%)\)/i,
  hsla: /^hsla\((\d+),\s*([\d.]+)%,\s*([\d.]+)%,\s*(\d*(?:\.\d+)?)\)$/i
}, fx = {
  hex: ec,
  hexa: ux,
  rgb: yd,
  rgba: yd,
  hsl: bd,
  hsla: bd
};
function Nr(e) {
  for (const [, t] of Object.entries(bf)) if (t.test(e)) return !0;
  return !1;
}
function oo(e) {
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
  for (const [n, o] of Object.entries(bf)) if (o.test(t)) return fx[n](t);
  return {
    h: 0,
    s: 0,
    v: 0,
    a: 1
  };
}
const _s = f.createContext(null);
function cl({ position: e, ...t }) {
  return /* @__PURE__ */ s.jsx(oe, {
    __vars: {
      "--thumb-y-offset": `${e.y * 100}%`,
      "--thumb-x-offset": `${e.x * 100}%`
    },
    ...t
  });
}
cl.displayName = "@mantine/core/ColorPickerThumb";
var Bs = {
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
const mr = me((e) => {
  const t = re("ColorSlider", null, e), { classNames: n, className: o, style: r, styles: a, unstyled: i, vars: c, onChange: l, onChangeEnd: d, maxValue: p, round: h, size: m = "md", focusable: g = !0, value: v, overlays: y, thumbColor: x = "transparent", onScrubStart: w, onScrubEnd: E, __staticSelector: j = "ColorPicker", attributes: C, ref: T, ...D } = t, A = Ie({
    name: j,
    classes: Bs,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: a,
    unstyled: i,
    attributes: C,
    rootSelector: "slider"
  }), k = f.use(_s)?.getStyles || A, I = vo(), [P, z] = f.useState({
    y: 0,
    x: v / p
  }), L = f.useRef(P), F = (R) => h ? Math.round(R * p) : R * p, { ref: _ } = cp(({ x: R, y: $ }) => {
    L.current = {
      x: R,
      y: $
    }, l?.(F(R));
  }, {
    onScrubEnd: () => {
      const { x: R } = L.current;
      d?.(F(R)), E?.();
    },
    onScrubStart: w
  });
  Jo(() => {
    z({
      y: 0,
      x: v / p
    });
  }, [v]);
  const V = (R, $) => {
    R.preventDefault();
    const H = ip($);
    l?.(F(H.x)), d?.(F(H.x));
  }, M = (R) => {
    switch (R.key) {
      case "ArrowRight":
        V(R, {
          x: P.x + 0.05,
          y: P.y
        });
        break;
      case "ArrowLeft":
        V(R, {
          x: P.x - 0.05,
          y: P.y
        });
    }
  }, N = y.map((R, $) => /* @__PURE__ */ f.createElement("div", {
    ...k("sliderOverlay"),
    style: R,
    key: $
  }));
  return /* @__PURE__ */ s.jsxs(oe, {
    ...D,
    ref: He(_, T),
    ...k("slider"),
    size: m,
    role: "slider",
    "aria-valuenow": v,
    "aria-valuemax": p,
    "aria-valuemin": 0,
    tabIndex: g ? 0 : -1,
    onKeyDown: M,
    "data-focus-ring": I.focusRing,
    __vars: { "--cp-thumb-size": `var(--cp-thumb-size-${m})` },
    children: [N, /* @__PURE__ */ s.jsx(cl, {
      position: P,
      ...k("thumb", { style: {
        top: Be(1),
        background: x
      } })
    })]
  });
});
mr.displayName = "@mantine/core/ColorSlider";
mr.classes = Bs;
const hx = { __staticSelector: "AlphaSlider" }, ll = me((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...a } = re("AlphaSlider", hx, e);
  return /* @__PURE__ */ s.jsx(mr, {
    ...a,
    value: t,
    onChange: (i) => n?.(Ot(i, 2)),
    onChangeEnd: (i) => o?.(Ot(i, 2)),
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
ll.displayName = "@mantine/core/AlphaSlider";
ll.classes = mr.classes;
function yf({ h: e, s: t, v: n, a: o }) {
  const r = e / 360 * 6, a = t / 100, i = n / 100, c = Math.floor(r), l = i * (1 - a), d = i * (1 - (r - c) * a), p = i * (1 - (1 - r + c) * a), h = c % 6;
  return {
    r: Ot([
      i,
      d,
      l,
      l,
      p,
      i
    ][h] * 255),
    g: Ot([
      p,
      i,
      i,
      d,
      l,
      l
    ][h] * 255),
    b: Ot([
      l,
      l,
      p,
      i,
      i,
      d
    ][h] * 255),
    a: Ot(o, 2)
  };
}
function xd(e, t) {
  const { r: n, g: o, b: r, a } = yf(e);
  return t ? `rgba(${n}, ${o}, ${r}, ${Ot(a, 2)})` : `rgb(${n}, ${o}, ${r})`;
}
function wd({ h: e, s: t, v: n, a: o }, r) {
  const a = (200 - t) * n / 100, i = {
    h: Math.round(e),
    s: Math.round(a > 0 && a < 200 ? t * n / 100 / (a <= 100 ? a : 200 - a) * 100 : 0),
    l: Math.round(a / 2)
  };
  return r ? `hsla(${i.h}, ${i.s}%, ${i.l}%, ${Ot(o, 2)})` : `hsl(${i.h}, ${i.s}%, ${i.l}%)`;
}
function Va(e) {
  const t = e.toString(16);
  return t.length < 2 ? `0${t}` : t;
}
function xf(e) {
  const { r: t, g: n, b: o } = yf(e);
  return `#${Va(t)}${Va(n)}${Va(o)}`;
}
function mx(e) {
  const t = Math.round(e.a * 255);
  return `${xf(e)}${Va(t)}`;
}
const Ei = {
  hex: xf,
  hexa: (e) => mx(e),
  rgb: (e) => xd(e, !1),
  rgba: (e) => xd(e, !0),
  hsl: (e) => wd(e, !1),
  hsla: (e) => wd(e, !0)
};
function Ut(e, t) {
  return t ? e in Ei ? Ei[e](t) : Ei.hex(t) : "#000000";
}
const gx = { __staticSelector: "HueSlider" }, dl = me((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...a } = re("HueSlider", gx, e);
  return /* @__PURE__ */ s.jsx(mr, {
    ...a,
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
dl.displayName = "@mantine/core/HueSlider";
dl.classes = mr.classes;
function wf({ className: e, onChange: t, onChangeEnd: n, value: o, saturationLabel: r, focusable: a = !0, size: i, color: c, onScrubStart: l, onScrubEnd: d, ...p }) {
  const { getStyles: h } = f.use(_s), [m, g] = f.useState({
    x: o.s / 100,
    y: 1 - o.v / 100
  }), v = f.useRef(m), { ref: y } = cp(({ x: E, y: j }) => {
    v.current = {
      x: E,
      y: j
    }, t({
      s: Math.round(E * 100),
      v: Math.round((1 - j) * 100)
    });
  }, {
    onScrubEnd: () => {
      const { x: E, y: j } = v.current;
      n({
        s: Math.round(E * 100),
        v: Math.round((1 - j) * 100)
      }), d?.();
    },
    onScrubStart: l
  });
  f.useEffect(() => {
    g({
      x: o.s / 100,
      y: 1 - o.v / 100
    });
  }, [o.s, o.v]);
  const x = (E, j) => {
    E.preventDefault();
    const C = ip(j);
    t({
      s: Math.round(C.x * 100),
      v: Math.round((1 - C.y) * 100)
    }), n({
      s: Math.round(C.x * 100),
      v: Math.round((1 - C.y) * 100)
    });
  }, w = (E) => {
    switch (E.key) {
      case "ArrowUp":
        x(E, {
          y: m.y - 0.05,
          x: m.x
        });
        break;
      case "ArrowDown":
        x(E, {
          y: m.y + 0.05,
          x: m.x
        });
        break;
      case "ArrowRight":
        x(E, {
          x: m.x + 0.05,
          y: m.y
        });
        break;
      case "ArrowLeft":
        x(E, {
          x: m.x - 0.05,
          y: m.y
        });
    }
  };
  return /* @__PURE__ */ s.jsxs(oe, {
    ...h("saturation"),
    ref: y,
    ...p,
    role: "slider",
    "aria-label": r,
    "aria-valuenow": m.x,
    "aria-valuetext": Ut("rgba", o),
    tabIndex: a ? 0 : -1,
    onKeyDown: w,
    children: [
      /* @__PURE__ */ s.jsx("div", { ...h("saturationOverlay", { style: { backgroundColor: `hsl(${o.h}, 100%, 50%)` } }) }),
      /* @__PURE__ */ s.jsx("div", { ...h("saturationOverlay", { style: { backgroundImage: "linear-gradient(90deg, #fff, transparent)" } }) }),
      /* @__PURE__ */ s.jsx("div", { ...h("saturationOverlay", { style: { backgroundImage: "linear-gradient(0deg, #000, transparent)" } }) }),
      /* @__PURE__ */ s.jsx(cl, {
        position: m,
        ...h("thumb", { style: { backgroundColor: c } })
      })
    ]
  });
}
wf.displayName = "@mantine/core/Saturation";
function jf({ className: e, datatype: t, setValue: n, onChangeEnd: o, size: r, focusable: a, data: i, swatchesPerRow: c, value: l, ...d }) {
  const p = f.use(_s), h = i.map((m, g) => /* @__PURE__ */ f.createElement(bo, {
    ...p.getStyles("swatch"),
    unstyled: p.unstyled,
    component: "button",
    type: "button",
    color: m,
    key: g,
    radius: "sm",
    onClick: () => {
      n(m), o?.(m);
    },
    "aria-label": m,
    tabIndex: a ? 0 : -1,
    "data-swatch": !0
  }, l === m && /* @__PURE__ */ s.jsx(Iu, {
    size: "35%",
    color: lb(m) < 0.5 ? "white" : "black"
  })));
  return /* @__PURE__ */ s.jsx(oe, {
    ...p.getStyles("swatches"),
    ...d,
    children: h
  });
}
jf.displayName = "@mantine/core/Swatches";
const vx = {
  swatchesPerRow: 7,
  withPicker: !0,
  focusable: !0,
  size: "md",
  __staticSelector: "ColorPicker"
}, Sf = Le((e, { size: t, swatchesPerRow: n }) => ({ wrapper: {
  "--cp-preview-size": _e(t, "cp-preview-size"),
  "--cp-width": _e(t, "cp-width"),
  "--cp-body-spacing": Et(t),
  "--cp-swatch-size": `${100 / n}%`,
  "--cp-thumb-size": _e(t, "cp-thumb-size"),
  "--cp-saturation-height": _e(t, "cp-saturation-height")
} })), Vs = me((e) => {
  const t = re("ColorPicker", vx, e), { classNames: n, className: o, style: r, styles: a, unstyled: i, vars: c, format: l = "hex", value: d, defaultValue: p, onChange: h, onChangeEnd: m, withPicker: g, size: v, saturationLabel: y, hueLabel: x, alphaLabel: w, focusable: E, swatches: j, swatchesPerRow: C, fullWidth: T, onColorSwatchClick: D, __staticSelector: A, mod: k, attributes: I, name: P, hiddenInputProps: z, ...L } = t, F = Ie({
    name: A,
    props: t,
    classes: Bs,
    className: o,
    style: r,
    classNames: n,
    styles: a,
    unstyled: i,
    attributes: I,
    rootSelector: "wrapper",
    vars: c,
    varsResolver: Sf
  }), _ = f.useRef(l || "hex"), V = f.useRef(""), M = f.useRef(-1), N = f.useRef(!1), R = l === "hexa" || l === "rgba" || l === "hsla", [$, H, K] = dt({
    value: d,
    defaultValue: p,
    finalValue: "#FFFFFF",
    onChange: h
  }), [O, Y] = f.useState(oo($)), Q = () => {
    window.clearTimeout(M.current), N.current = !0;
  }, ae = () => {
    window.clearTimeout(M.current), M.current = window.setTimeout(() => {
      N.current = !1;
    }, 200);
  }, se = (ce) => {
    Y((B) => {
      const pe = {
        ...B,
        ...ce
      };
      return V.current = Ut(_.current, pe), pe;
    }), H(V.current);
  };
  return Jo(() => {
    typeof d == "string" && Nr(d) && !N.current && Y(oo(d));
  }, [d]), Jo(() => {
    _.current = l || "hex", H(Ut(_.current, O));
  }, [l]), /* @__PURE__ */ s.jsx(_s, {
    value: {
      getStyles: F,
      unstyled: i
    },
    children: /* @__PURE__ */ s.jsxs(oe, {
      ...F("wrapper"),
      size: v,
      mod: [{ "full-width": T }, k],
      ...L,
      children: [
        P && /* @__PURE__ */ s.jsx("input", {
          type: "hidden",
          name: P,
          value: $,
          ...z
        }),
        g && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [/* @__PURE__ */ s.jsx(wf, {
          value: O,
          onChange: se,
          onChangeEnd: ({ s: ce, v: B }) => m?.(Ut(_.current, {
            ...O,
            s: ce,
            v: B
          })),
          color: $,
          size: v,
          focusable: E,
          saturationLabel: y,
          onScrubStart: Q,
          onScrubEnd: ae
        }), /* @__PURE__ */ s.jsxs("div", {
          ...F("body"),
          children: [/* @__PURE__ */ s.jsxs("div", {
            ...F("sliders"),
            children: [/* @__PURE__ */ s.jsx(dl, {
              value: O.h,
              onChange: (ce) => se({ h: ce }),
              onChangeEnd: (ce) => m?.(Ut(_.current, {
                ...O,
                h: ce
              })),
              size: v,
              focusable: E,
              "aria-label": x,
              onScrubStart: Q,
              onScrubEnd: ae
            }), R && /* @__PURE__ */ s.jsx(ll, {
              value: O.a,
              onChange: (ce) => se({ a: ce }),
              onChangeEnd: (ce) => {
                m?.(Ut(_.current, {
                  ...O,
                  a: ce
                }));
              },
              size: v,
              color: Ut("hex", O),
              focusable: E,
              "aria-label": w,
              onScrubStart: Q,
              onScrubEnd: ae
            })]
          }), R && /* @__PURE__ */ s.jsx(bo, {
            color: $,
            radius: "sm",
            size: "var(--cp-preview-size)",
            ...F("preview")
          })]
        })] }),
        Array.isArray(j) && /* @__PURE__ */ s.jsx(jf, {
          data: j,
          swatchesPerRow: C,
          focusable: E,
          setValue: H,
          value: $,
          onChangeEnd: (ce) => {
            const B = Ut(l, oo(ce));
            D?.(B), m?.(B), K || Y(oo(ce));
          }
        })
      ]
    })
  });
});
Vs.classes = Bs;
Vs.varsResolver = Sf;
Vs.displayName = "@mantine/core/ColorPicker";
function bx({ style: e, ...t }) {
  return /* @__PURE__ */ s.jsxs("svg", {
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
      /* @__PURE__ */ s.jsx("path", {
        stroke: "none",
        d: "M0 0h24v24H0z",
        fill: "none"
      }),
      /* @__PURE__ */ s.jsx("path", { d: "M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" }),
      /* @__PURE__ */ s.jsx("path", { d: "M12 3l0 4" }),
      /* @__PURE__ */ s.jsx("path", { d: "M12 21l0 -3" }),
      /* @__PURE__ */ s.jsx("path", { d: "M3 12l4 0" }),
      /* @__PURE__ */ s.jsx("path", { d: "M21 12l-3 0" }),
      /* @__PURE__ */ s.jsx("path", { d: "M12 12l0 .01" })
    ]
  });
}
var jd = {
  eyeDropperIcon: "m_b077c2bc",
  eyeDropperButton: "m_66a028b5",
  colorPreview: "m_c5ccdcab",
  dropdown: "m_5ece2cd7"
};
const Sd = {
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
}, Cf = Le((e, { size: t }) => ({
  eyeDropperIcon: { "--ci-eye-dropper-icon-size": _e(t, "ci-eye-dropper-icon-size") },
  eyeDropperButton: { "--ci-button-size": _e(t, "ci-button-size") },
  colorPreview: { "--ci-preview-size": _e(t, "ci-preview-size") }
})), sa = me((e) => {
  const t = re([
    "Input",
    "InputWrapper",
    "ColorInput"
  ], Sd, e), { classNames: n, styles: o, unstyled: r, disallowInput: a, fixOnBlur: i, popoverProps: c, withPreview: l, withEyeDropper: d, eyeDropperIcon: p, closeOnColorSwatchClick: h, eyeDropperButtonProps: m, value: g, defaultValue: v, onChange: y, onChangeEnd: x, onClick: w, onFocus: E, onBlur: j, inputProps: C, format: T = "hex", wrapperProps: D, readOnly: A, withPicker: k, swatches: I, disabled: P, leftSection: z, rightSection: L, swatchesPerRow: F, fullWidth: _, ...V } = ub("ColorInput", Sd, e), M = Ie({
    name: "ColorInput",
    props: t,
    classes: jd,
    classNames: n,
    styles: o,
    unstyled: r,
    rootSelector: "wrapper",
    vars: t.vars,
    varsResolver: Cf
  }), { resolvedClassNames: N, resolvedStyles: R } = Rs({
    classNames: n,
    styles: o,
    props: t
  }), [$, H] = f.useState(!1), [K, O] = f.useState(""), [Y, Q] = dt({
    value: g,
    defaultValue: v,
    finalValue: "",
    onChange: y
  }), { supported: ae, open: se } = Cb(), ce = /* @__PURE__ */ s.jsx(nn, {
    ...m,
    ...M("eyeDropperButton", {
      className: m?.className,
      style: m?.style
    }),
    variant: "subtle",
    color: "gray",
    unstyled: r,
    onClick: () => se().then((W) => {
      if (W?.sRGBHex) {
        const le = Ut(T, oo(W.sRGBHex));
        Q(le), x?.(le);
      }
    }).catch(() => {
    }),
    children: p || /* @__PURE__ */ s.jsx(bx, { ...M("eyeDropperIcon") })
  }), B = (W) => {
    E?.(W), H(!0);
  }, pe = (W) => {
    i && Q(K), j?.(W), H(!1);
  }, Z = (W) => {
    w?.(W), H(!0);
  };
  return f.useEffect(() => {
    (Nr(Y) || Y.trim() === "") && O(Y);
  }, [Y]), Jo(() => {
    Nr(Y) && Q(Ut(T, oo(Y)));
  }, [T]), /* @__PURE__ */ s.jsx(zt.Wrapper, {
    ...D,
    classNames: N,
    styles: R,
    __staticSelector: "ColorInput",
    children: /* @__PURE__ */ s.jsxs(Nt, {
      __staticSelector: "ColorInput",
      position: "bottom-start",
      offset: 5,
      opened: $,
      width: _ ? "target" : void 0,
      ...c,
      classNames: N,
      styles: R,
      unstyled: r,
      withRoles: !1,
      disabled: A || k === !1 && (!Array.isArray(I) || I.length === 0),
      children: [/* @__PURE__ */ s.jsx(Nt.Target, { children: /* @__PURE__ */ s.jsx(zt, {
        autoComplete: "off",
        ...V,
        ...C,
        classNames: N,
        styles: R,
        disabled: P,
        __staticSelector: "ColorInput",
        onFocus: B,
        onBlur: pe,
        onClick: Z,
        spellCheck: !1,
        value: Y,
        onChange: (W) => {
          const le = W.currentTarget.value;
          Q(le), Nr(le) && x?.(Ut(T, oo(le)));
        },
        leftSection: z || (l ? /* @__PURE__ */ s.jsx(bo, {
          color: Nr(Y) ? Y : "#fff",
          size: "var(--ci-preview-size)",
          ...M("colorPreview")
        }) : null),
        readOnly: a || A,
        pointer: a,
        unstyled: r,
        rightSection: L || (d && !P && !A && ae ? ce : null)
      }) }), /* @__PURE__ */ s.jsx(Nt.Dropdown, {
        onMouseDown: (W) => W.preventDefault(),
        className: jd.dropdown,
        children: /* @__PURE__ */ s.jsx(Vs, {
          __staticSelector: "ColorInput",
          value: Y,
          onChange: Q,
          onChangeEnd: x,
          format: T,
          swatches: I,
          swatchesPerRow: F,
          withPicker: k,
          size: C.size,
          focusable: !1,
          unstyled: r,
          styles: R,
          classNames: N,
          onColorSwatchClick: () => h && H(!1),
          attributes: D.attributes,
          fullWidth: _
        })
      })]
    })
  });
});
sa.classes = It.classes;
sa.varsResolver = Cf;
sa.displayName = "@mantine/core/ColorInput";
var kf = {
  root: "m_3eebeb36",
  label: "m_9e365f20"
};
const yx = { orientation: "horizontal" }, Ef = Le((e, { color: t, variant: n, size: o }) => ({ root: {
  "--divider-color": t ? tt(t, e) : void 0,
  "--divider-border-style": n,
  "--divider-size": _e(o, "divider-size")
} })), Hs = me((e) => {
  const t = re("Divider", yx, e), { classNames: n, className: o, style: r, styles: a, unstyled: i, vars: c, color: l, orientation: d, label: p, labelPosition: h, mod: m, attributes: g, ...v } = t, y = Ie({
    name: "Divider",
    classes: kf,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: a,
    unstyled: i,
    attributes: g,
    vars: c,
    varsResolver: Ef
  });
  return /* @__PURE__ */ s.jsx(oe, {
    mod: [{
      orientation: d,
      withLabel: !!p
    }, m],
    role: "separator",
    ...y("root"),
    ...v,
    children: p && /* @__PURE__ */ s.jsx(oe, {
      component: "span",
      mod: { position: h },
      ...y("label"),
      children: p
    })
  });
});
Hs.classes = kf;
Hs.varsResolver = Ef;
Hs.displayName = "@mantine/core/Divider";
const Nf = Yn((e) => {
  const { onChange: t, children: n, multiple: o, accept: r, name: a, form: i, resetRef: c, disabled: l, capture: d, inputProps: p, ref: h, ...m } = re("FileButton", null, e), g = f.useRef(null), v = () => {
    !l && g.current?.click();
  }, y = (w) => {
    if (w.currentTarget.files === null) return t(o ? [] : null);
    t(o ? Array.from(w.currentTarget.files) : w.currentTarget.files[0] || null);
  };
  return Au(c, () => {
    g.current && (g.current.value = "");
  }), /* @__PURE__ */ s.jsxs(s.Fragment, { children: [/* @__PURE__ */ s.jsx("input", {
    style: { display: "none" },
    type: "file",
    accept: r,
    multiple: o,
    onChange: y,
    ref: He(h, g),
    name: a,
    form: i,
    capture: d,
    ...p
  }), n({
    onClick: v,
    ...m
  })] });
});
Nf.displayName = "@mantine/core/FileButton";
const xx = ({ value: e }) => /* @__PURE__ */ s.jsx("div", {
  style: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },
  children: Array.isArray(e) ? e.map((t) => t.name).join(", ") : e?.name
}), wx = {
  valueComponent: xx,
  size: "sm"
}, qs = Yn((e) => {
  const t = re([
    "Input",
    "InputWrapper",
    "FileInput"
  ], wx, e), { unstyled: n, vars: o, onChange: r, value: a, defaultValue: i, multiple: c, accept: l, name: d, form: p, valueComponent: h, clearable: m, clearSectionMode: g, clearButtonProps: v, readOnly: y, capture: x, fileInputProps: w, rightSection: E, size: j, placeholder: C, component: T, resetRef: D, classNames: A, styles: k, attributes: I, ...P } = t, z = f.useRef(null), { resolvedClassNames: L, resolvedStyles: F } = Rs({
    classNames: A,
    styles: k,
    props: t
  }), [_, V] = dt({
    value: a,
    defaultValue: i,
    onChange: r,
    finalValue: c ? [] : null
  }), M = Array.isArray(_) ? _.length !== 0 : _ !== null, N = /* @__PURE__ */ s.jsx(Ts, {
    ...v,
    variant: "subtle",
    onClick: () => V(c ? [] : null),
    size: j,
    unstyled: n
  }), R = m && M && !y;
  return f.useEffect(() => {
    (Array.isArray(_) && _.length === 0 || _ === null) && z.current?.();
  }, [_]), /* @__PURE__ */ s.jsx(Nf, {
    onChange: V,
    multiple: c,
    accept: l,
    name: d,
    form: p,
    resetRef: He(z, D),
    disabled: y,
    capture: x,
    inputProps: w,
    children: ($) => /* @__PURE__ */ s.jsx(It, {
      component: T || "button",
      rightSection: E,
      __clearSection: N,
      __clearable: R,
      __clearSectionMode: g,
      ...$,
      ...P,
      __staticSelector: "FileInput",
      multiline: !0,
      type: "button",
      pointer: !0,
      __stylesApiProps: t,
      unstyled: n,
      size: j,
      classNames: A,
      styles: k,
      attributes: I,
      children: M ? /* @__PURE__ */ s.jsx(h, { value: _ }) : /* @__PURE__ */ s.jsx(zt.Placeholder, {
        __staticSelector: "FileInput",
        classNames: L,
        styles: F,
        attributes: I,
        children: C
      })
    })
  });
});
qs.classes = It.classes;
qs.displayName = "@mantine/core/FileInput";
const jx = [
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
], Cd = {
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
function kd(e) {
  Object.keys(Cd).forEach((t) => {
    e.style.setProperty(t, Cd[t], "important");
  });
}
function Sx(e) {
  const t = window.getComputedStyle(e);
  if (t === null) return null;
  const n = {};
  for (const o of jx) n[o] = t[o];
  return n.boxSizing === "" ? null : {
    sizingStyle: n,
    paddingSize: parseFloat(n.paddingBottom) + parseFloat(n.paddingTop),
    borderSize: parseFloat(n.borderBottomWidth) + parseFloat(n.borderTopWidth)
  };
}
let Xe = null;
function Cx(e, t, n = 1, o = 1 / 0) {
  Xe || (Xe = document.createElement("textarea"), Xe.setAttribute("tabindex", "-1"), Xe.setAttribute("aria-hidden", "true"), Xe.setAttribute("aria-label", "autosize measurement"), kd(Xe)), Xe.parentNode === null && document.body.appendChild(Xe);
  const { paddingSize: r, borderSize: a, sizingStyle: i } = e, { boxSizing: c } = i;
  Object.keys(i).forEach((m) => {
    Xe.style[m] = i[m];
  }), kd(Xe), Xe.value = t;
  let l = c === "border-box" ? Xe.scrollHeight + a : Xe.scrollHeight - r;
  Xe.value = t, l = c === "border-box" ? Xe.scrollHeight + a : Xe.scrollHeight - r, Xe.value = "x";
  const d = Xe.scrollHeight - r;
  let p = d * n;
  c === "border-box" && (p = p + r + a), l = Math.max(p, l);
  let h = d * o;
  return c === "border-box" && (h = h + r + a), l = Math.min(h, l), [l, d];
}
function kx({ maxRows: e, minRows: t, onChange: n, ref: o, ...r }) {
  const a = r.value !== void 0, i = f.useRef(null), c = He(i, o), l = f.useRef(0), d = f.useRef(0), p = () => {
    const g = i.current;
    if (!g) return;
    const v = Sx(g);
    if (!v) return;
    const [y] = Cx(v, g.value || g.placeholder || "x", t, e);
    l.current !== y && (l.current = y, g.style.setProperty("height", `${y}px`, "important"));
  }, h = f.useEffectEvent(p), m = (g) => {
    a || p(), n?.(g);
  };
  return f.useLayoutEffect(p), f.useEffect(() => {
    const g = () => p();
    return window.addEventListener("resize", g), () => window.removeEventListener("resize", g);
  }, []), f.useEffect(() => {
    const g = i.current;
    if (!g || typeof ResizeObserver > "u") return;
    d.current = g.offsetWidth;
    let v = 0;
    const y = new ResizeObserver(() => {
      i.current && i.current.offsetWidth !== d.current && (d.current = i.current.offsetWidth, cancelAnimationFrame(v), v = requestAnimationFrame(h));
    });
    return y.observe(g), () => {
      cancelAnimationFrame(v), y.disconnect();
    };
  }, []), f.useEffect(() => {
    const g = () => p();
    return document.fonts.addEventListener("loadingdone", g), () => document.fonts.removeEventListener("loadingdone", g);
  }, []), f.useEffect(() => {
    const g = (v) => {
      if (i.current?.form === v.target && !a) {
        const y = i.current.value;
        requestAnimationFrame(() => {
          i.current && y !== i.current.value && p();
        });
      }
    };
    return document.body.addEventListener("reset", g), () => document.body.removeEventListener("reset", g);
  }, [a]), /* @__PURE__ */ s.jsx("textarea", {
    rows: t,
    ...r,
    onChange: m,
    ref: c
  });
}
const po = me((e) => {
  const { autosize: t, maxRows: n, minRows: o, __staticSelector: r, resize: a, bottomSection: i, bottomSectionProps: c, ...l } = re([
    "Input",
    "InputWrapper",
    "Textarea"
  ], null, e), d = t && lp() !== "test", p = d ? {
    maxRows: n,
    minRows: o
  } : {};
  return /* @__PURE__ */ s.jsx(It, {
    component: d ? kx : "textarea",
    ...l,
    __staticSelector: r || "Textarea",
    __bottomSection: i,
    __bottomSectionProps: c,
    multiline: !0,
    "data-no-overflow": t && n === void 0 || void 0,
    __vars: { "--input-resize": a },
    ...p
  });
});
po.classes = It.classes;
po.displayName = "@mantine/core/Textarea";
var Pf = { root: "m_dc6f14e2" };
const Tf = Le((e, { size: t }) => ({ root: { "--kbd-fz": _e(t, "kbd-fz") } })), Bn = me((e) => {
  const t = re("Kbd", null, e), { classNames: n, className: o, style: r, styles: a, unstyled: i, vars: c, attributes: l, ...d } = t, p = Ie({
    name: "Kbd",
    classes: Pf,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: a,
    unstyled: i,
    attributes: l,
    vars: c,
    varsResolver: Tf
  });
  return /* @__PURE__ */ s.jsx(oe, {
    component: "kbd",
    ...p("root"),
    ...d
  });
});
Bn.classes = Pf;
Bn.varsResolver = Tf;
Bn.displayName = "@mantine/core/Kbd";
const [Ex, gr] = kn("Modal component was not found in tree");
var Nn = {
  root: "m_9df02822",
  content: "m_54c44539",
  inner: "m_1f958f16",
  header: "m_d0e2b9cd"
};
const Ws = me((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: a, ...i } = re("ModalBody", null, e), c = gr();
  return /* @__PURE__ */ s.jsx(Dp, {
    ...c.getStyles("body", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...i
  });
});
Ws.classes = Nn;
Ws.displayName = "@mantine/core/ModalBody";
const Us = me((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: a, ...i } = re("ModalCloseButton", null, e), c = gr();
  return /* @__PURE__ */ s.jsx(Lp, {
    ...c.getStyles("close", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...i
  });
});
Us.classes = Nn;
Us.displayName = "@mantine/core/ModalCloseButton";
const Ks = me((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: a, children: i, __hidden: c, ...l } = re("ModalContent", null, e), d = gr(), p = d.scrollAreaComponent || Dy;
  return /* @__PURE__ */ s.jsx(Op, {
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
    children: /* @__PURE__ */ s.jsx(p, {
      style: { maxHeight: d.fullScreen ? "100dvh" : `calc(100dvh - (${Be(d.yOffset)} * 2))` },
      children: i
    })
  });
});
Ks.classes = Nn;
Ks.displayName = "@mantine/core/ModalContent";
const Gs = me((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: a, ...i } = re("ModalHeader", null, e), c = gr();
  return /* @__PURE__ */ s.jsx($p, {
    ...c.getStyles("header", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...i
  });
});
Gs.classes = Nn;
Gs.displayName = "@mantine/core/ModalHeader";
const Ys = me((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: a, ...i } = re("ModalOverlay", null, e), c = gr();
  return /* @__PURE__ */ s.jsx(zp, {
    ...c.getStyles("overlay", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...i
  });
});
Ys.classes = Nn;
Ys.displayName = "@mantine/core/ModalOverlay";
const Nx = {
  __staticSelector: "Modal",
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: go("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  yOffset: "5dvh"
}, Mf = Le((e, { radius: t, size: n, yOffset: o, xOffset: r }) => ({ root: {
  "--modal-radius": t === void 0 ? void 0 : xt(t),
  "--modal-size": _e(n, "modal-size"),
  "--modal-y-offset": Be(o),
  "--modal-x-offset": Be(r)
} })), ia = me((e) => {
  const t = re("ModalRoot", Nx, e), { classNames: n, className: o, style: r, styles: a, unstyled: i, vars: c, yOffset: l, scrollAreaComponent: d, radius: p, fullScreen: h, centered: m, xOffset: g, __staticSelector: v, attributes: y, ...x } = t, w = Ie({
    name: v,
    classes: Nn,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: a,
    unstyled: i,
    attributes: y,
    vars: c,
    varsResolver: Mf
  });
  return /* @__PURE__ */ s.jsx(Ex, {
    value: {
      yOffset: l,
      scrollAreaComponent: d,
      getStyles: w,
      fullScreen: h
    },
    children: /* @__PURE__ */ s.jsx(Ap, {
      ...w("root"),
      "data-full-screen": h || void 0,
      "data-centered": m || void 0,
      "data-offset-scrollbars": d === cn.Autosize || void 0,
      unstyled: i,
      ...x
    })
  });
});
ia.classes = Nn;
ia.varsResolver = Mf;
ia.displayName = "@mantine/core/ModalRoot";
const Rf = f.createContext(null);
function If({ children: e }) {
  const [t, n] = f.useState([]), [o, r] = f.useState(go("modal")), [a] = f.useState(() => /* @__PURE__ */ new WeakSet());
  return /* @__PURE__ */ s.jsx(Rf, {
    value: {
      stack: t,
      addModal: (i, c) => {
        n((l) => [.../* @__PURE__ */ new Set([...l, i])]), r((l) => typeof c == "number" && typeof l == "number" ? Math.max(l, c) : l);
      },
      removeModal: (i) => n((c) => c.filter((l) => l !== i)),
      getZIndex: (i) => `calc(${o} + ${t.indexOf(i)} + 1)`,
      currentId: t[t.length - 1],
      maxZIndex: o,
      handledEscapeEvents: a
    },
    children: e
  });
}
If.displayName = "@mantine/core/ModalStack";
const Xs = me((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: a, ...i } = re("ModalTitle", null, e), c = gr();
  return /* @__PURE__ */ s.jsx(Fp, {
    ...c.getStyles("title", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...i
  });
});
Xs.classes = Nn;
Xs.displayName = "@mantine/core/ModalTitle";
const Px = {
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: go("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  withOverlay: !0,
  withCloseButton: !0
}, Qe = me((e) => {
  const { title: t, withOverlay: n, overlayProps: o, withCloseButton: r, closeButtonProps: a, children: i, radius: c, opened: l, stackId: d, zIndex: p, ...h } = re("Modal", Px, e), m = f.use(Rf), g = !!t || r, v = m && d ? {
    closeOnEscape: m.currentId === d,
    trapFocus: m.currentId === d,
    zIndex: m.getZIndex(d),
    __handledEscapeEvents: m.handledEscapeEvents
  } : {}, y = n === !1 ? !1 : d && m ? m.currentId === d : l;
  return f.useEffect(() => {
    m && d && (l ? m.addModal(d, p || go("modal")) : m.removeModal(d));
  }, [
    l,
    d,
    p
  ]), /* @__PURE__ */ s.jsxs(ia, {
    radius: c,
    opened: l,
    zIndex: m && d ? m.getZIndex(d) : p,
    ...h,
    ...v,
    children: [n && /* @__PURE__ */ s.jsx(Ys, {
      visible: y,
      transitionProps: m && d ? { duration: 0 } : void 0,
      ...o
    }), /* @__PURE__ */ s.jsxs(Ks, {
      radius: c,
      __hidden: m && d && l ? d !== m.currentId : !1,
      children: [g && /* @__PURE__ */ s.jsxs(Gs, { children: [t && /* @__PURE__ */ s.jsx(Xs, { children: t }), r && /* @__PURE__ */ s.jsx(Us, { ...a })] }), /* @__PURE__ */ s.jsx(Ws, { children: i })]
    })]
  });
});
Qe.classes = Nn;
Qe.displayName = "@mantine/core/Modal";
Qe.Root = ia;
Qe.Overlay = Ys;
Qe.Content = Ks;
Qe.Body = Ws;
Qe.Header = Gs;
Qe.Title = Xs;
Qe.CloseButton = Us;
Qe.Stack = If;
function Tx(e, t) {
  const n = t.trim().toLowerCase();
  if (n === "") return;
  const o = Object.values(e).filter((r) => !r.disabled && r.label.trim().toLowerCase() === n);
  return o.length === 1 ? o[0] : void 0;
}
function Mx(e) {
  return "group" in e;
}
function ul({ data: e }) {
  if (Mx(e)) {
    const r = e.items.map((a) => /* @__PURE__ */ s.jsx(ul, { data: a }, a.value));
    return /* @__PURE__ */ s.jsx("optgroup", {
      label: e.group,
      children: r
    });
  }
  const { value: t, label: n, ...o } = e;
  return /* @__PURE__ */ s.jsx("option", {
    value: e.value,
    ...o,
    children: e.label
  });
}
ul.displayName = "@mantine/core/NativeSelectOption";
const Rx = {
  size: "sm",
  rightSectionPointerEvents: "none"
}, Wn = me((e) => {
  const { data: t, children: n, size: o, error: r, rightSection: a, unstyled: i, ...c } = re([
    "Input",
    "InputWrapper",
    "NativeSelect"
  ], Rx, e), l = Gp(t).map((d, p) => /* @__PURE__ */ s.jsx(ul, { data: d }, p));
  return /* @__PURE__ */ s.jsx(It, {
    component: "select",
    ...c,
    __staticSelector: "NativeSelect",
    size: o,
    pointer: !0,
    error: r,
    unstyled: i,
    rightSection: a || /* @__PURE__ */ s.jsx(aa, {
      size: o,
      error: r,
      unstyled: i
    }),
    children: n || l
  });
});
Wn.classes = It.classes;
Wn.displayName = "@mantine/core/NativeSelect";
function Af(e, t) {
  var n = {};
  for (var o in e)
    Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
var Qo;
(function(e) {
  e.event = "event", e.props = "prop";
})(Qo || (Qo = {}));
function In() {
}
function Ix(e) {
  var t, n = void 0;
  return function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t && o.length === t.length && o.every(function(a, i) {
      return a === t[i];
    }) || (t = o, n = e.apply(void 0, o)), n;
  };
}
function $r(e) {
  return !!(e || "").match(/\d/);
}
function On(e) {
  return e == null;
}
function Ax(e) {
  return typeof e == "number" && isNaN(e);
}
function Df(e) {
  return On(e) || Ax(e) || typeof e == "number" && !isFinite(e);
}
function Lf(e) {
  return e.replace(/[-[\]/{}()*+?.\\^$|]/g, "\\$&");
}
function Dx(e) {
  switch (e) {
    case "lakh":
      return /(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g;
    case "wan":
      return /(\d)(?=(\d{4})+(?!\d))/g;
    default:
      return /(\d)(?=(\d{3})+(?!\d))/g;
  }
}
function Lx(e, t, n) {
  var o = Dx(n), r = e.search(/[1-9]/);
  return r = r === -1 ? e.length : r, e.substring(0, r) + e.substring(r, e.length).replace(o, "$1" + t);
}
function Ed(e) {
  var t = f.useRef(e);
  t.current = e;
  var n = f.useRef(function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t.current.apply(t, o);
  });
  return n.current;
}
function pl(e, t) {
  t === void 0 && (t = !0);
  var n = e[0] === "-", o = n && t;
  e = e.replace("-", "");
  var r = e.split("."), a = r[0], i = r[1] || "";
  return {
    beforeDecimal: a,
    afterDecimal: i,
    hasNegation: n,
    addNegation: o
  };
}
function Ox(e) {
  if (!e)
    return e;
  var t = e[0] === "-";
  t && (e = e.substring(1, e.length));
  var n = e.split("."), o = n[0].replace(/^0+/, "") || "0", r = n[1] || "";
  return (t ? "-" : "") + o + (r ? "." + r : "");
}
function Of(e, t, n) {
  for (var o = "", r = n ? "0" : "", a = 0; a <= t - 1; a++)
    o += e[a] || r;
  return o;
}
function Nd(e, t) {
  return Array(t + 1).join(e);
}
function $f(e) {
  var t = e + "", n = t[0] === "-" ? "-" : "";
  n && (t = t.substring(1));
  var o = t.split(/[eE]/g), r = o[0], a = o[1];
  if (a = Number(a), !a)
    return n + r;
  r = r.replace(".", "");
  var i = 1 + a, c = r.length;
  return i < 0 ? r = "0." + Nd("0", Math.abs(i)) + r : i >= c ? r = r + Nd("0", i - c) : r = (r.substring(0, i) || "0") + "." + r.substring(i), n + r;
}
function Pd(e, t, n) {
  if (["", "-"].indexOf(e) !== -1)
    return e;
  var o = (e.indexOf(".") !== -1 || n) && t, r = pl(e), a = r.beforeDecimal, i = r.afterDecimal, c = r.hasNegation, l = parseFloat("0." + (i || "0")), d = i.length <= t ? "0." + i : l.toFixed(t), p = d.split("."), h = a;
  a && Number(p[0]) && (h = a.split("").reverse().reduce(function(y, x, w) {
    return y.length > w ? (Number(y[0]) + Number(x)).toString() + y.substring(1, y.length) : x + y;
  }, p[0]));
  var m = Of(p[1] || "", t, n), g = c ? "-" : "", v = o ? "." : "";
  return "" + g + h + v + m;
}
function to(e, t) {
  if (e.value = e.value, e !== null) {
    if (e.createTextRange) {
      var n = e.createTextRange();
      return n.move("character", t), n.select(), !0;
    }
    return e.selectionStart || e.selectionStart === 0 ? (e.focus(), e.setSelectionRange(t, t), !0) : (e.focus(), !1);
  }
}
var zf = Ix(function(e, t) {
  for (var n = 0, o = 0, r = e.length, a = t.length; e[n] === t[n] && n < r; )
    n++;
  for (; e[r - 1 - o] === t[a - 1 - o] && a - o > n && r - o > n; )
    o++;
  return {
    from: { start: n, end: r - o },
    to: { start: n, end: a - o }
  };
}), $x = function(e, t) {
  var n = Math.min(e.selectionStart, t);
  return {
    from: { start: n, end: e.selectionEnd },
    to: { start: n, end: t }
  };
};
function zx(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function Ni(e) {
  return Math.max(e.selectionStart, e.selectionEnd);
}
function Fx() {
  return typeof navigator < "u" && !(navigator.platform && /iPhone|iPod/.test(navigator.platform));
}
function _x(e) {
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
function Bx(e) {
  var t = e.currentValue, n = e.formattedValue, o = e.currentValueIndex, r = e.formattedValueIndex;
  return t[o] === n[r];
}
function Vx(e, t, n, o, r, a, i) {
  i === void 0 && (i = Bx);
  var c = r.findIndex(function(C) {
    return C;
  }), l = e.slice(0, c);
  !t && !n.startsWith(l) && (t = l, n = l + n, o = o + l.length);
  for (var d = n.length, p = e.length, h = {}, m = new Array(d), g = 0; g < d; g++) {
    m[g] = -1;
    for (var v = 0, y = p; v < y; v++) {
      var x = i({
        currentValue: n,
        lastValue: t,
        formattedValue: e,
        currentValueIndex: g,
        formattedValueIndex: v
      });
      if (x && h[v] !== !0) {
        m[g] = v, h[v] = !0;
        break;
      }
    }
  }
  for (var w = o; w < d && (m[w] === -1 || !a(n[w])); )
    w++;
  var E = w === d || m[w] === -1 ? p : m[w];
  for (w = o - 1; w > 0 && m[w] === -1; )
    w--;
  var j = w === -1 || m[w] === -1 ? 0 : m[w] + 1;
  return j > E ? E : o - j < E - o ? j : E;
}
function Td(e, t, n, o) {
  var r = e.length;
  if (t = zx(t, 0, r), o === "left") {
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
function Hx(e) {
  for (var t = Array.from({ length: e.length + 1 }).map(function() {
    return !0;
  }), n = 0, o = t.length; n < o; n++)
    t[n] = !!($r(e[n]) || $r(e[n - 1]));
  return t;
}
function Ff(e, t, n, o, r, a) {
  a === void 0 && (a = In);
  var i = Ed(function(v, y) {
    var x, w;
    return Df(v) ? (w = "", x = "") : typeof v == "number" || y ? (w = typeof v == "number" ? $f(v) : v, x = o(w)) : (w = r(v, void 0), x = o(w)), { formattedValue: x, numAsString: w };
  }), c = f.useState(function() {
    return i(On(e) ? t : e, n);
  }), l = c[0], d = c[1], p = Ed(function(v, y) {
    v.formattedValue !== l.formattedValue && d({
      formattedValue: v.formattedValue,
      numAsString: v.value
    }), a(v, y);
  }), h = e, m = n;
  On(e) && (h = l.numAsString, m = !0);
  var g = i(h, m);
  return f.useMemo(function() {
    d(g);
  }, [g.formattedValue]), f.useEffect(function() {
    if (!On(t) && On(e) && l.formattedValue !== "") {
      var v = parseFloat(l.numAsString);
      p({
        formattedValue: l.formattedValue,
        value: l.numAsString,
        floatValue: isNaN(v) ? void 0 : v
      }, { event: void 0, source: Qo.props });
    }
  }, []), [l, p];
}
function qx(e) {
  return e.replace(/[^0-9]/g, "");
}
function Wx(e) {
  return e;
}
function Ux(e) {
  var t = e.type;
  t === void 0 && (t = "text");
  var n = e.displayType;
  n === void 0 && (n = "input");
  var o = e.customInput, r = e.renderText, a = e.getInputRef, i = e.format;
  i === void 0 && (i = Wx);
  var c = e.removeFormatting;
  c === void 0 && (c = qx);
  var l = e.defaultValue, d = e.valueIsNumericString, p = e.onValueChange, h = e.isAllowed, m = e.onChange;
  m === void 0 && (m = In);
  var g = e.onKeyDown;
  g === void 0 && (g = In);
  var v = e.onMouseUp;
  v === void 0 && (v = In);
  var y = e.onFocus;
  y === void 0 && (y = In);
  var x = e.onBlur;
  x === void 0 && (x = In);
  var w = e.value, E = e.getCaretBoundary;
  E === void 0 && (E = Hx);
  var j = e.isValidInputCharacter;
  j === void 0 && (j = $r);
  var C = e.isCharacterSame, T = Af(e, ["type", "displayType", "customInput", "renderText", "getInputRef", "format", "removeFormatting", "defaultValue", "valueIsNumericString", "onValueChange", "isAllowed", "onChange", "onKeyDown", "onMouseUp", "onFocus", "onBlur", "value", "getCaretBoundary", "isValidInputCharacter", "isCharacterSame"]), D = Ff(w, l, !!d, i, c, p), A = D[0], k = A.formattedValue, I = A.numAsString, P = D[1], z = f.useRef(), L = f.useRef({ formattedValue: k, numAsString: I }), F = function(q, G) {
    L.current = { formattedValue: q.formattedValue, numAsString: q.value }, P(q, G);
  }, _ = f.useState(!1), V = _[0], M = _[1], N = f.useRef(null), R = f.useRef({
    setCaretTimeout: null,
    focusTimeout: null
  });
  f.useEffect(function() {
    return M(!0), function() {
      clearTimeout(R.current.setCaretTimeout), clearTimeout(R.current.focusTimeout);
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
    q.selectionStart === 0 && q.selectionEnd === q.value.length || (to(q, G), R.current.setCaretTimeout = setTimeout(function() {
      q.value === de && q.selectionStart !== G && to(q, G);
    }, 0));
  }, O = function(q, G, de) {
    return Td(q, G, E(q), de);
  }, Y = function(q, G, de) {
    var Ee = E(G), Ae = Vx(G, k, q, de, Ee, j, C);
    return Ae = Td(G, Ae, Ee), Ae;
  }, Q = function(q) {
    var G = q.formattedValue;
    G === void 0 && (G = "");
    var de = q.input, Ee = q.source, Ae = q.event, ye = q.numAsString, ke;
    if (de) {
      var nt = q.inputValue || de.value, Fe = Ni(de);
      de.value = G, ke = Y(nt, G, Fe), ke !== void 0 && K(de, ke, G);
    }
    G !== k && F(H(G, ye), { event: Ae, source: Ee });
  };
  f.useEffect(function() {
    var q = L.current, G = q.formattedValue, de = q.numAsString;
    (k !== G || I !== de) && F(H(k, I), {
      event: void 0,
      source: Qo.props
    });
  }, [k, I]);
  var ae = N.current ? Ni(N.current) : void 0, se = typeof window < "u" ? f.useLayoutEffect : f.useEffect;
  se(function() {
    var q = N.current;
    if (k !== L.current.formattedValue && q) {
      var G = Y(L.current.formattedValue, k, ae);
      q.value = k, K(q, G, k);
    }
  }, [k]);
  var ce = function(q, G, de) {
    var Ee = G.target, Ae = z.current ? $x(z.current, Ee.selectionEnd) : zf(k, q), ye = Object.assign(Object.assign({}, Ae), { lastValue: k }), ke = c(q, ye), nt = $(ke);
    if (ke = c(nt, void 0), h && !h(H(nt, ke))) {
      var Fe = G.target, je = Ni(Fe), Ht = Y(q, k, je);
      return Fe.value = k, K(Fe, Ht, k), !1;
    }
    return Q({
      formattedValue: nt,
      numAsString: ke,
      inputValue: q,
      event: G,
      source: de,
      input: G.target
    }), !0;
  }, B = function(q, G) {
    G === void 0 && (G = 0);
    var de = q.selectionStart, Ee = q.selectionEnd;
    z.current = { selectionStart: de, selectionEnd: Ee + G };
  }, pe = function(q) {
    var G = q.target, de = G.value, Ee = ce(de, q, Qo.event);
    Ee && m(q), z.current = void 0;
  }, Z = function(q) {
    var G = q.target, de = q.key, Ee = G.selectionStart, Ae = G.selectionEnd, ye = G.value;
    ye === void 0 && (ye = "");
    var ke;
    de === "ArrowLeft" || de === "Backspace" ? ke = Math.max(Ee - 1, 0) : de === "ArrowRight" ? ke = Math.min(Ee + 1, ye.length) : de === "Delete" && (ke = Ee);
    var nt = 0;
    de === "Delete" && Ee === Ae && (nt = 1);
    var Fe = de === "ArrowLeft" || de === "ArrowRight";
    if (ke === void 0 || Ee !== Ae && !Fe) {
      g(q), B(G, nt);
      return;
    }
    var je = ke;
    if (Fe) {
      var Ht = de === "ArrowLeft" ? "left" : "right";
      je = O(ye, ke, Ht), je !== ke && q.preventDefault();
    } else de === "Delete" && !j(ye[ke]) ? je = O(ye, ke, "right") : de === "Backspace" && !j(ye[ke]) && (je = O(ye, ke, "left"));
    je !== ke && K(G, je, ye), g(q), B(G, nt);
  }, W = function(q) {
    var G = q.target, de = function() {
      var Ee = G.selectionStart, Ae = G.selectionEnd, ye = G.value;
      if (ye === void 0 && (ye = ""), Ee === Ae) {
        var ke = O(ye, Ee);
        ke !== Ee && K(G, ke, ye);
      }
    };
    de(), requestAnimationFrame(function() {
      de();
    }), v(q), B(G);
  }, le = function(q) {
    q.persist && q.persist();
    var G = q.target, de = q.currentTarget;
    N.current = G, R.current.focusTimeout = setTimeout(function() {
      var Ee = G.selectionStart, Ae = G.selectionEnd, ye = G.value;
      ye === void 0 && (ye = "");
      var ke = O(ye, Ee);
      ke !== Ee && !(Ee === 0 && Ae === ye.length) && K(G, ke, ye), y(Object.assign(Object.assign({}, q), { currentTarget: de }));
    }, 0);
  }, ue = function(q) {
    N.current = null, clearTimeout(R.current.focusTimeout), clearTimeout(R.current.setCaretTimeout), x(q);
  }, Se = V && Fx() ? "numeric" : void 0, ee = Object.assign({ inputMode: Se }, T, {
    type: t,
    value: k,
    onChange: pe,
    onKeyDown: Z,
    onMouseUp: W,
    onFocus: le,
    onBlur: ue
  });
  if (n === "text")
    return r ? Lo.createElement(Lo.Fragment, null, r(k, T) || null) : Lo.createElement("span", Object.assign({}, T, { ref: a }), k);
  if (o) {
    var U = o;
    return Lo.createElement(U, Object.assign({}, ee, { ref: a }));
  }
  return Lo.createElement("input", Object.assign({}, ee, { ref: a }));
}
function Md(e, t) {
  var n = t.decimalScale, o = t.fixedDecimalScale, r = t.prefix;
  r === void 0 && (r = "");
  var a = t.suffix;
  a === void 0 && (a = "");
  var i = t.allowNegative, c = t.thousandsGroupStyle;
  if (c === void 0 && (c = "thousand"), e === "" || e === "-")
    return e;
  var l = Js(t), d = l.thousandSeparator, p = l.decimalSeparator, h = n !== 0 && e.indexOf(".") !== -1 || n && o, m = pl(e, i), g = m.beforeDecimal, v = m.afterDecimal, y = m.addNegation;
  return n !== void 0 && (v = Of(v, n, !!o)), d && (g = Lx(g, d, c)), r && (g = r + g), a && (v = v + a), y && (g = "-" + g), e = g + (h && p || "") + v, e;
}
function Js(e) {
  var t = e.decimalSeparator;
  t === void 0 && (t = ".");
  var n = e.thousandSeparator, o = e.allowedDecimalSeparators;
  return n === !0 && (n = ","), o || (o = [t, "."]), {
    decimalSeparator: t,
    thousandSeparator: n,
    allowedDecimalSeparators: o
  };
}
function Kx(e, t) {
  e === void 0 && (e = "");
  var n = new RegExp("(-)"), o = new RegExp("(-)(.)*(-)"), r = n.test(e), a = o.test(e);
  return e = e.replace(/-/g, ""), r && !a && t && (e = "-" + e), e;
}
function Gx(e, t) {
  return new RegExp("(^-)|[0-9]|" + Lf(e), "g");
}
function Yx(e, t, n) {
  return e === "" ? !0 : !t?.match(/\d/) && !n?.match(/\d/) && typeof e == "string" && !isNaN(Number(e));
}
function Xx(e, t, n) {
  var o;
  t === void 0 && (t = _x(e));
  var r = n.allowNegative, a = n.prefix;
  a === void 0 && (a = "");
  var i = n.suffix;
  i === void 0 && (i = "");
  var c = n.decimalScale, l = t.from, d = t.to, p = d.start, h = d.end, m = Js(n), g = m.allowedDecimalSeparators, v = m.decimalSeparator, y = e[h] === v;
  if ($r(e) && (e === a || e === i) && t.lastValue === "")
    return e;
  if (h - p === 1 && g.indexOf(e[p]) !== -1) {
    var x = c === 0 ? "" : v;
    e = e.substring(0, p) + x + e.substring(p + 1, e.length);
  }
  var w = function(N, R, $) {
    var H = !1, K = !1;
    a.startsWith("-") ? H = !1 : N.startsWith("--") ? (H = !1, K = !0) : i.startsWith("-") && N.length === i.length ? H = !1 : N[0] === "-" && (H = !0);
    var O = H ? 1 : 0;
    return K && (O = 2), O && (N = N.substring(O), R -= O, $ -= O), { value: N, start: R, end: $, hasNegation: H };
  }, E = w(e, p, h), j = E.hasNegation;
  o = E, e = o.value, p = o.start, h = o.end;
  var C = w(t.lastValue, l.start, l.end), T = C.start, D = C.end, A = C.value, k = e.substring(p, h);
  e.length && A.length && (T > A.length - i.length || D < a.length) && !(k && i.startsWith(k)) && (e = A);
  var I = 0;
  e.startsWith(a) ? I += a.length : p < a.length && (I = p), e = e.substring(I), h -= I;
  var P = e.length, z = e.length - i.length;
  e.endsWith(i) ? P = z : (h > z || h > e.length - i.length) && (P = h), e = e.substring(0, P), e = Kx(j ? "-" + e : e, r), e = (e.match(Gx(v)) || []).join("");
  var L = e.indexOf(v);
  e = e.replace(new RegExp(Lf(v), "g"), function(N, R) {
    return R === L ? "." : "";
  });
  var F = pl(e, r), _ = F.beforeDecimal, V = F.afterDecimal, M = F.addNegation;
  return d.end - d.start < l.end - l.start && _ === "" && y && !parseFloat(V) && (e = M ? "-" : ""), e;
}
function Jx(e, t) {
  var n = t.prefix;
  n === void 0 && (n = "");
  var o = t.suffix;
  o === void 0 && (o = "");
  var r = Array.from({ length: e.length + 1 }).map(function() {
    return !0;
  }), a = e[0] === "-";
  r.fill(!1, 0, Math.min(n.length + (a ? 1 : 0), e.length));
  var i = e.length;
  return r.fill(!1, i - o.length + 1, i + 1), r;
}
function Zx(e) {
  var t = Js(e), n = t.thousandSeparator, o = t.decimalSeparator, r = e.prefix;
  r === void 0 && (r = "");
  var a = e.allowNegative;
  if (a === void 0 && (a = !0), n === o)
    throw new Error(`
        Decimal separator can't be same as thousand separator.
        thousandSeparator: ` + n + ` (thousandSeparator = {true} is same as thousandSeparator = ",")
        decimalSeparator: ` + o + ` (default value for decimalSeparator is .)
     `);
  return r.startsWith("-") && a && (console.error(`
      Prefix can't start with '-' when allowNegative is true.
      prefix: ` + r + `
      allowNegative: ` + a + `
    `), a = !1), Object.assign(Object.assign({}, e), { allowNegative: a });
}
function Qx(e) {
  e = Zx(e), e.decimalSeparator, e.allowedDecimalSeparators, e.thousandsGroupStyle;
  var t = e.suffix, n = e.allowNegative, o = e.allowLeadingZeros, r = e.onKeyDown;
  r === void 0 && (r = In);
  var a = e.onBlur;
  a === void 0 && (a = In);
  var i = e.thousandSeparator, c = e.decimalScale, l = e.fixedDecimalScale, d = e.prefix;
  d === void 0 && (d = "");
  var p = e.defaultValue, h = e.value, m = e.valueIsNumericString, g = e.onValueChange, v = Af(e, ["decimalSeparator", "allowedDecimalSeparators", "thousandsGroupStyle", "suffix", "allowNegative", "allowLeadingZeros", "onKeyDown", "onBlur", "thousandSeparator", "decimalScale", "fixedDecimalScale", "prefix", "defaultValue", "value", "valueIsNumericString", "onValueChange"]), y = Js(e), x = y.decimalSeparator, w = y.allowedDecimalSeparators, E = function(M) {
    return Md(M, e);
  }, j = function(M, N) {
    return Xx(M, N, e);
  }, C = On(h) ? p : h, T = m ?? Yx(C, d, t);
  On(h) ? On(p) || (T = T || typeof p == "number") : T = T || typeof h == "number";
  var D = function(M) {
    return Df(M) ? M : (typeof M == "number" && (M = $f(M)), T && typeof c == "number" ? Pd(M, c, !!l) : M);
  }, A = Ff(D(h), D(p), !!T, E, j, g), k = A[0], I = k.numAsString, P = k.formattedValue, z = A[1], L = function(M) {
    var N = M.target, R = M.key, $ = N.selectionStart, H = N.selectionEnd, K = N.value;
    if (K === void 0 && (K = ""), (R === "Backspace" || R === "Delete") && H < d.length && K !== "-") {
      M.preventDefault();
      return;
    }
    if ($ !== H) {
      r(M);
      return;
    }
    R === "Backspace" && K[0] === "-" && $ === d.length + 1 && n && to(N, 1), c && l && (R === "Backspace" && K[$ - 1] === x ? (to(N, $ - 1), M.preventDefault()) : R === "Delete" && K[$] === x && M.preventDefault()), w?.includes(R) && K[$] === x && to(N, $ + 1);
    var O = i === !0 ? "," : i;
    R === "Backspace" && K[$ - 1] === O && to(N, $ - 1), R === "Delete" && K[$] === O && to(N, $ + 1), r(M);
  }, F = function(M) {
    var N = I;
    if (N.match(/\d/g) || (N = ""), o || (N = Ox(N)), l && c && (N = Pd(N, c, l)), N !== I) {
      var R = Md(N, e);
      z({
        formattedValue: R,
        value: N,
        floatValue: parseFloat(N)
      }, {
        event: M,
        source: Qo.event
      });
    }
    a(M);
  }, _ = function(M) {
    return M === x ? !0 : $r(M);
  }, V = function(M) {
    var N = M.currentValue, R = M.lastValue, $ = M.formattedValue, H = M.currentValueIndex, K = M.formattedValueIndex, O = N[H], Y = $[K], Q = zf(R, N), ae = Q.to, se = function(ce) {
      return j(ce).indexOf(".") + d.length;
    };
    return h === 0 && l && c && N[ae.start] === x && se(N) < H && se($) > K ? !1 : H >= ae.start && H < ae.end && w && w.includes(O) && Y === x ? !0 : O === Y;
  };
  return Object.assign(Object.assign({}, v), {
    value: P,
    valueIsNumericString: !1,
    isValidInputCharacter: _,
    isCharacterSame: V,
    onValueChange: z,
    format: E,
    removeFormatting: j,
    getCaretBoundary: function(M) {
      return Jx(M, e);
    },
    onKeyDown: L,
    onBlur: F
  });
}
function ew(e) {
  var t = Qx(e);
  return Lo.createElement(Ux, Object.assign({}, t));
}
function Rd(e, t) {
  return /\d/.test(e) || e === t;
}
function tw(e, t, n, o) {
  let r = 0;
  for (let a = 0; a < t && a < e.length; a += 1) Rd(e[a], o) && (r += 1);
  if (r === 0) return Math.min(t, n.length);
  for (let a = 0; a < n.length; a += 1) if (Rd(n[a], o) && (r -= 1, r === 0))
    return a + 1;
  return n.length;
}
function nw(e, t) {
  let n = 0;
  for (; t + n < e.length && /\d/.test(e[t + n]); ) n += 1;
  return n;
}
function ow(e, { decimalSeparator: t, thousandSeparator: n, allowedDecimalSeparators: o, thousandsGroupStyle: r }) {
  const a = new Set([...o, t].filter((g) => g.length === 1)), i = e.split(""), c = i.reduce((g, v, y) => (a.has(v) && g.push(y), g), []);
  if (c.length === 0) return e;
  const l = c[c.length - 1], d = i[l], p = c.filter((g) => i[g] === d).length, h = r === "wan" ? 4 : 3;
  let m = -1;
  return p === 1 && (d === t ? m = l : d === n ? m = nw(e, l + 1) === h ? -1 : l : m = l), i.map((g, v) => v === m ? t : a.has(g) && g !== n ? "" : g).join("");
}
function Id({ direction: e, style: t, ...n }) {
  return /* @__PURE__ */ s.jsx("svg", {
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
    children: /* @__PURE__ */ s.jsx("path", {
      d: "M3.13523 6.15803C3.3241 5.95657 3.64052 5.94637 3.84197 6.13523L7.5 9.56464L11.158 6.13523C11.3595 5.94637 11.6759 5.95657 11.8648 6.15803C12.0536 6.35949 12.0434 6.67591 11.842 6.86477L7.84197 10.6148C7.64964 10.7951 7.35036 10.7951 7.15803 10.6148L3.15803 6.86477C2.95657 6.67591 2.94637 6.35949 3.13523 6.15803Z",
      fill: "currentColor",
      fillRule: "evenodd",
      clipRule: "evenodd"
    })
  });
}
var tc = {
  root: "m_e2f5cd4e",
  controls: "m_95e17d22",
  control: "m_80b4b171"
};
const rw = /^(0\.0*|-0(\.0*)?)$/, Ad = /^-?0\d+(\.\d+)?\.?$/, aw = /\.\d*0$/, _f = /^-?\d+\.$/;
function nc(e) {
  return typeof e == "string" && e !== "" && !Number.isNaN(Number(e));
}
function Pi(e) {
  return typeof e == "bigint";
}
function Ti(e) {
  return typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : e === "" || nc(e) && Number(e) < Number.MAX_SAFE_INTEGER;
}
function Bf(e, t) {
  return e === "" || e === "-" || !t && e.startsWith("-") ? !1 : /^-?\d+$/.test(e);
}
function Mi(e, t) {
  return typeof e == "bigint" ? !0 : e === "" || Bf(e, t);
}
function Pr(e) {
  if (!/^-?\d+$/.test(e)) return null;
  try {
    return BigInt(e);
  } catch {
    return null;
  }
}
function Ta(e) {
  if (typeof e == "bigint") return e;
  if (typeof e == "number" && Number.isFinite(e) && Number.isInteger(e)) return BigInt(e);
}
function Ha(e, t, n) {
  return t !== void 0 && e < t ? t : n !== void 0 && e > n ? n : e;
}
function sw(e) {
  return e.toString().replace(".", "").length;
}
function iw(e, t) {
  return (typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : !Number.isNaN(Number(e))) && !Number.isNaN(e) && sw(t) < 14 && t !== "";
}
function cw(e, t, n) {
  return e === void 0 ? !0 : (t === void 0 || e >= t) && (n === void 0 || e <= n);
}
const Ri = {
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
}, Vf = Le((e, { size: t }) => ({ controls: { "--ni-chevron-size": _e(t, "ni-chevron-size") } }));
function Dd(e, t) {
  return t ? `${e}.` : e;
}
function lw(e, t) {
  const n = _f.test(e), o = t.trim ? e.replace(/^0+(?=\d)/, "") : e, r = parseFloat(o);
  if (Number.isNaN(r)) return o;
  if (!t.clamp) return t.trim ? Dd(r, n) : e;
  const a = r > Number.MAX_SAFE_INTEGER && t.max !== void 0 ? t.max : _n(r, t.min, t.max);
  return !t.trim && a === r ? e : Dd(a, n);
}
function dw(e, t) {
  if (e === "" || e === "-") return e;
  const n = Pr(e);
  return n === null ? e : t.clampBehavior === "blur" ? Ha(n, t.min, t.max) : n;
}
const er = Yn((e) => {
  const t = re([
    "Input",
    "InputWrapper",
    "NumberInput"
  ], Ri, e), { className: n, classNames: o, styles: r, unstyled: a, vars: i, onChange: c, onValueChange: l, value: d, defaultValue: p, max: h, min: m, step: g, hideControls: v, rightSection: y, isAllowed: x, clampBehavior: w, onBlur: E, allowDecimal: j, decimalScale: C, onKeyDown: T, onKeyDownCapture: D, handlersRef: A, startValue: k, disabled: I, rightSectionPointerEvents: P, allowNegative: z, readOnly: L, size: F, rightSectionWidth: _, stepHoldInterval: V, stepHoldDelay: M, allowLeadingZeros: N, withKeyboardEvents: R, trimLeadingZeroesOnBlur: $, allowedDecimalSeparators: H, selectAllOnFocus: K, onMinReached: O, onMaxReached: Y, onFocus: Q, attributes: ae, ref: se, ...ce } = t, B = z ?? !0, pe = N ?? !0, Z = Ie({
    name: "NumberInput",
    classes: tc,
    props: t,
    classNames: o,
    styles: r,
    unstyled: a,
    attributes: ae,
    vars: i,
    varsResolver: Vf
  }), { resolvedClassNames: W, resolvedStyles: le } = Rs({
    classNames: o,
    styles: r,
    props: t
  }), ue = f.useRef(Pi(d) || Pi(p) ? "bigint" : "number");
  Pi(d) ? ue.current = "bigint" : typeof d == "number" && (ue.current = "number");
  const Se = ue.current === "bigint", [ee, U] = dt({
    value: d,
    defaultValue: p,
    finalValue: "",
    onChange: c
  }), q = M !== void 0 && V !== void 0, G = f.useRef(null), de = f.useRef(null), Ee = f.useRef(0), Ae = typeof m == "number" ? m : void 0, ye = typeof h == "number" ? h : void 0, ke = typeof g == "number" ? g : Ri.step, nt = typeof k == "number" ? k : Ri.startValue, Fe = Ta(m), je = Ta(h), Ht = Ta(g) ?? BigInt(1), De = Ta(k) ?? BigInt(0), xr = (ne) => !Bf(ne, B) || pe && Ad.test(ne) ? ne : Pr(ne) ?? ne, So = (ne) => {
    const ve = Number(ne);
    return Number.isSafeInteger(ve) ? ve : void 0;
  }, qt = (ne, ve) => {
    ve.source === "event" && U(Se ? xr(ne.value) : iw(ne.floatValue, ne.value) && !rw.test(ne.value) && !(pe && Ad.test(ne.value)) && !aw.test(ne.value) && !_f.test(ne.value) ? ne.floatValue : ne.value), l?.(ne, ve);
  }, Pn = (ne) => {
    const ve = String(ne).match(/(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/);
    return ve ? Math.max(0, (ve[1] ? ve[1].length : 0) - (ve[2] ? +ve[2] : 0)) : 0;
  }, Wt = (ne) => {
    G.current && typeof ne < "u" && G.current.setSelectionRange(ne, ne);
  }, Co = f.useRef(Wi);
  Co.current = () => {
    if (Se) {
      if (!Mi(ee, B)) return;
      let Ge;
      const Ye = ee;
      if (typeof Ye == "bigint") {
        const ft = Ye + Ht;
        je !== void 0 && ft > je && Y?.(), Ge = je !== void 0 && ft > je ? je : ft;
      } else if (typeof Ye == "string" && Ye !== "") {
        const ft = Pr(Ye);
        if (ft === null) return;
        const Mn = ft + Ht;
        je !== void 0 && Mn > je && Y?.(), Ge = je !== void 0 && Mn > je ? je : Mn;
      } else Ge = Ha(De, Fe, je);
      const et = Ge.toString();
      U(Ge), l?.({
        floatValue: So(Ge),
        formattedValue: et,
        value: et
      }, { source: "increment" }), setTimeout(() => Wt(G.current?.value.length), 0);
      return;
    }
    if (!Ti(ee)) return;
    let ne;
    const ve = Pn(ee), Eo = Pn(ke), No = Math.max(ve, Eo), wt = 10 ** No;
    if (!nc(ee) && (typeof ee != "number" || Number.isNaN(ee))) ne = _n(nt, Ae, ye);
    else if (ye !== void 0) {
      const Ge = (Math.round(Number(ee) * wt) + Math.round(ke * wt)) / wt;
      Ge > ye && Y?.(), ne = Ge <= ye ? Ge : ye;
    } else ne = (Math.round(Number(ee) * wt) + Math.round(ke * wt)) / wt;
    const at = ne.toFixed(No);
    U(parseFloat(at)), l?.({
      floatValue: parseFloat(at),
      formattedValue: at,
      value: at
    }, { source: "increment" }), setTimeout(() => Wt(G.current?.value.length), 0);
  };
  const ko = f.useRef(Wi);
  ko.current = () => {
    if (Se) {
      if (!Mi(ee, B)) return;
      let Ye;
      const et = Fe !== void 0 ? Fe : B ? void 0 : BigInt(0), ft = ee;
      if (typeof ft == "bigint") {
        const Po = ft - Ht;
        et !== void 0 && Po < et && O?.(), Ye = et !== void 0 && Po < et ? et : Po;
      } else if (typeof ft == "string" && ft !== "") {
        const Po = Pr(ft);
        if (Po === null) return;
        const yi = Po - Ht;
        et !== void 0 && yi < et && O?.(), Ye = et !== void 0 && yi < et ? et : yi;
      } else Ye = Ha(De, et, je);
      const Mn = Ye.toString();
      U(Ye), l?.({
        floatValue: So(Ye),
        formattedValue: Mn,
        value: Mn
      }, { source: "decrement" }), setTimeout(() => Wt(G.current?.value.length), 0);
      return;
    }
    if (!Ti(ee)) return;
    let ne;
    const ve = Ae !== void 0 ? Ae : B ? Number.MIN_SAFE_INTEGER : 0, Eo = Pn(ee), No = Pn(ke), wt = Math.max(Eo, No), at = 10 ** wt;
    if (!nc(ee) && typeof ee != "number" || Number.isNaN(ee)) ne = _n(nt, ve, ye);
    else {
      const Ye = (Math.round(Number(ee) * at) - Math.round(ke * at)) / at;
      ve !== void 0 && Ye < ve && O?.(), ne = ve !== void 0 && Ye < ve ? ve : Ye;
    }
    const Ge = ne.toFixed(wt);
    U(parseFloat(Ge)), l?.({
      floatValue: parseFloat(Ge),
      formattedValue: Ge,
      value: Ge
    }, { source: "decrement" }), setTimeout(() => Wt(G.current?.value.length), 0);
  };
  const ot = (ne) => {
    const ve = ne.clipboardData.getData("text"), Eo = ce.decimalSeparator || ".", No = ce.thousandSeparator === !0 ? "," : ce.thousandSeparator === !1 ? void 0 : ce.thousandSeparator, wt = ow(ve, {
      decimalSeparator: Eo,
      thousandSeparator: No,
      allowedDecimalSeparators: H || [".", ","],
      thousandsGroupStyle: ce.thousandsGroupStyle
    });
    if (wt !== ve) {
      ne.preventDefault();
      const at = G.current;
      if (at) {
        const Ge = at.selectionStart ?? 0, Ye = at.selectionEnd ?? 0, et = at.value, ft = et.substring(0, Ge) + wt + et.substring(Ye);
        Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set?.call(at, ft), at.dispatchEvent(new Event("change", { bubbles: !0 }));
        const Mn = Ge + wt.length;
        setTimeout(() => Wt(tw(ft, Mn, at.value, Eo)), 0);
      }
    }
    ce.onPaste?.(ne);
  }, Zt = (ne) => {
    T?.(ne), !(L || !R) && (ne.key === "ArrowUp" && (ne.preventDefault(), Co.current?.()), ne.key === "ArrowDown" && (ne.preventDefault(), ko.current?.()));
  }, Ca = (ne) => {
    if (D?.(ne), ne.key === "Backspace") {
      const ve = G.current;
      ve && ve.selectionStart === 0 && ve.selectionStart === ve.selectionEnd && (ne.preventDefault(), window.setTimeout(() => Wt(0), 0));
    }
  }, ka = (ne) => {
    K && window.setTimeout(() => G.current?.select(), 0), Q?.(ne);
  }, bi = (ne) => {
    let ve = ee;
    Se ? (w === "blur" && typeof ve == "bigint" && (ve = Ha(ve, Fe, je)), $ && typeof ve == "string" && (ve = dw(ve, {
      min: Fe,
      max: je,
      clampBehavior: w
    }))) : typeof ve == "number" ? w === "blur" && (ve = _n(ve, Ae, ye)) : typeof ve == "string" && (ve = lw(ve, {
      min: Ae,
      max: ye,
      trim: !!$ && Pn(ve) < 15,
      clamp: w === "blur"
    })), ee !== ve && U(ve), E?.(ne);
  };
  Au(A, {
    increment: Co.current,
    decrement: ko.current
  });
  const Ea = (ne) => {
    ne ? Co.current?.() : ko.current?.(), Ee.current += 1;
  }, qe = (ne) => {
    if (Ea(ne), q) {
      const ve = typeof V == "number" ? V : V(Ee.current);
      de.current = window.setTimeout(() => qe(ne), ve);
    }
  }, rt = (ne, ve) => {
    ne.preventDefault(), G.current?.focus(), Ea(ve), q && (de.current = window.setTimeout(() => qe(ve), M));
  }, Tn = () => {
    de.current && window.clearTimeout(de.current), de.current = null, Ee.current = 0;
  }, fg = /* @__PURE__ */ s.jsxs("div", {
    ...Z("controls"),
    children: [/* @__PURE__ */ s.jsx(on, {
      ...Z("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: I || typeof ee == "number" && ye !== void 0 && ee >= ye || typeof ee == "bigint" && je !== void 0 && ee >= je,
      mod: { direction: "up" },
      onMouseDown: (ne) => ne.preventDefault(),
      onPointerDown: (ne) => {
        rt(ne, !0);
      },
      onPointerUp: Tn,
      onPointerLeave: Tn,
      children: /* @__PURE__ */ s.jsx(Id, { direction: "up" })
    }), /* @__PURE__ */ s.jsx(on, {
      ...Z("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: I || typeof ee == "number" && Ae !== void 0 && ee <= Ae || typeof ee == "bigint" && Fe !== void 0 && ee <= Fe,
      mod: { direction: "down" },
      onMouseDown: (ne) => ne.preventDefault(),
      onPointerDown: (ne) => {
        rt(ne, !1);
      },
      onPointerUp: Tn,
      onPointerLeave: Tn,
      children: /* @__PURE__ */ s.jsx(Id, { direction: "down" })
    })]
  });
  return /* @__PURE__ */ s.jsx(It, {
    component: ew,
    allowNegative: z,
    className: wn(tc.root, n),
    size: F,
    ...ce,
    inputMode: Se ? "numeric" : "decimal",
    readOnly: L,
    disabled: I,
    value: typeof ee == "bigint" ? ee.toString() : ee,
    getInputRef: He(se, G),
    onValueChange: qt,
    rightSection: v || L || !(Se ? Mi(ee, B) : Ti(ee)) ? y : y || fg,
    classNames: W,
    styles: le,
    unstyled: a,
    __staticSelector: "NumberInput",
    decimalScale: Se ? 0 : j ? C : 0,
    onPaste: ot,
    onFocus: ka,
    onKeyDown: Zt,
    onKeyDownCapture: Ca,
    rightSectionPointerEvents: P ?? (I ? "none" : void 0),
    rightSectionWidth: _ ?? `var(--ni-right-section-width-${F || "sm"})`,
    allowLeadingZeros: N,
    allowedDecimalSeparators: H,
    onBlur: bi,
    attributes: ae,
    isAllowed: (ne) => {
      if (!(!x || x(ne))) return !1;
      if (w !== "strict") return !0;
      if (!Se) return cw(ne.floatValue, Ae, ye);
      if (ne.value === "" || ne.value === "-") return !0;
      const ve = Pr(ne.value);
      return ve === null ? !0 : (Fe === void 0 || ve >= Fe) && (je === void 0 || ve <= je);
    }
  });
});
er.classes = {
  ...It.classes,
  ...tc
};
er.varsResolver = Vf;
er.displayName = "@mantine/core/NumberInput";
const fl = f.createContext(null), hl = Yn(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: a, children: i, name: c, readOnly: l, disabled: d, ...p } = re("RadioGroup", null, e), h = _t(c), [m, g] = dt({
    value: t,
    defaultValue: n,
    finalValue: "",
    onChange: o
  }), v = (y) => !l && g(typeof y == "string" ? y : y.currentTarget.value);
  return /* @__PURE__ */ s.jsx(fl, {
    value: {
      value: m,
      onChange: v,
      size: r,
      name: h,
      disabled: d
    },
    children: /* @__PURE__ */ s.jsx(zt.Wrapper, {
      size: r,
      ...a,
      ...p,
      labelElement: "div",
      __staticSelector: "RadioGroup",
      children: /* @__PURE__ */ s.jsx(of, {
        role: "radiogroup",
        children: i
      })
    })
  });
}));
hl.classes = zt.Wrapper.classes;
hl.displayName = "@mantine/core/RadioGroup";
var Hf = { card: "m_9dc8ae12" };
const qf = f.createContext(null), uw = { withBorder: !0 }, Wf = Le((e, { radius: t }) => ({ card: { "--card-radius": xt(t) } })), Zs = me((e) => {
  const t = re("RadioCard", uw, e), { classNames: n, className: o, style: r, styles: a, unstyled: i, vars: c, checked: l, mod: d, withBorder: p, value: h, onClick: m, name: g, onKeyDown: v, attributes: y, ...x } = t, w = Ie({
    name: "RadioCard",
    classes: Hf,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: a,
    unstyled: i,
    attributes: y,
    vars: c,
    varsResolver: Wf,
    rootSelector: "card"
  }), { dir: E } = Ss(), j = f.use(fl), C = typeof l == "boolean" ? l : j?.value === h || !1, T = g || j?.name, D = (A) => {
    if (v?.(A), !!T && [
      "ArrowDown",
      "ArrowUp",
      "ArrowLeft",
      "ArrowRight"
    ].includes(A.nativeEvent.code)) {
      A.preventDefault();
      const k = Array.from(document.querySelectorAll(`[role="radio"][name="${T}"]`)), I = k.findIndex((L) => L === A.target), P = I + 1 >= k.length ? 0 : I + 1, z = I - 1 < 0 ? k.length - 1 : I - 1;
      A.nativeEvent.code === "ArrowDown" && (k[P].focus(), k[P].click()), A.nativeEvent.code === "ArrowUp" && (k[z].focus(), k[z].click()), A.nativeEvent.code === "ArrowLeft" && (k[E === "ltr" ? z : P].focus(), k[E === "ltr" ? z : P].click()), A.nativeEvent.code === "ArrowRight" && (k[E === "ltr" ? P : z].focus(), k[E === "ltr" ? P : z].click());
    }
  };
  return /* @__PURE__ */ s.jsx(qf, {
    value: { checked: C },
    children: /* @__PURE__ */ s.jsx(on, {
      mod: [{
        "with-border": p,
        checked: C
      }, d],
      ...w("card"),
      ...x,
      role: "radio",
      "aria-checked": C,
      name: T,
      onClick: (A) => {
        m?.(A), j?.onChange(h || "");
      },
      onKeyDown: D
    })
  });
});
Zs.displayName = "@mantine/core/RadioCard";
Zs.classes = Hf;
Zs.varsResolver = Wf;
var Uf = {
  indicator: "m_717d7ff6",
  icon: "m_3e4da632",
  "indicator--outline": "m_2980836c"
};
const pw = { icon: Du }, Kf = Le((e, { radius: t, color: n, size: o, iconColor: r, variant: a, autoContrast: i }) => {
  const c = Ms({
    color: n || e.primaryColor,
    theme: e
  }), l = c.isThemeColor && c.shade === void 0 ? `var(--mantine-color-${c.color}-outline)` : c.color;
  return { indicator: {
    "--radio-size": _e(o, "radio-size"),
    "--radio-radius": t === void 0 ? void 0 : xt(t),
    "--radio-color": a === "outline" ? l : tt(n, e),
    "--radio-icon-size": typeof o == "number" ? `calc(${_e(o, "radio-size")} * 0.4)` : _e(o, "radio-icon-size"),
    "--radio-icon-color": r ? tt(r, e) : oa(i, e) ? fr({
      color: n,
      theme: e,
      autoContrast: i
    }) : void 0
  } };
}), Qs = me((e) => {
  const t = re("RadioIndicator", pw, e), { classNames: n, className: o, style: r, styles: a, unstyled: i, vars: c, icon: l, radius: d, color: p, iconColor: h, autoContrast: m, checked: g, mod: v, variant: y, disabled: x, attributes: w, ...E } = t, j = Ie({
    name: "RadioIndicator",
    classes: Uf,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: a,
    unstyled: i,
    attributes: w,
    vars: c,
    varsResolver: Kf,
    rootSelector: "indicator"
  }), C = f.use(qf), T = typeof g == "boolean" ? g : C?.checked || !1;
  return /* @__PURE__ */ s.jsx(oe, {
    ...j("indicator", { variant: y }),
    variant: y,
    mod: [{
      checked: T,
      disabled: x
    }, v],
    ...E,
    children: /* @__PURE__ */ s.jsx(l, { ...j("icon") })
  });
});
Qs.displayName = "@mantine/core/RadioIndicator";
Qs.classes = Uf;
Qs.varsResolver = Kf;
var Gf = {
  root: "m_f3f1af94",
  inner: "m_89c4f5e4",
  icon: "m_f3ed6b2b",
  radio: "m_8a3dbb89",
  "radio--outline": "m_1bfe9d39"
};
const fw = {
  labelPosition: "right",
  withErrorStyles: !0
}, Yf = Le((e, { size: t, radius: n, color: o, iconColor: r, variant: a, autoContrast: i }) => {
  const c = Ms({
    color: o || e.primaryColor,
    theme: e
  }), l = c.isThemeColor && c.shade === void 0 ? `var(--mantine-color-${c.color}-outline)` : c.color;
  return { root: {
    "--radio-size": _e(t, "radio-size"),
    "--radio-radius": n === void 0 ? void 0 : xt(n),
    "--radio-color": a === "outline" ? l : tt(o, e),
    "--radio-icon-color": r ? tt(r, e) : oa(i, e) ? fr({
      color: o,
      theme: e,
      autoContrast: i
    }) : void 0,
    "--radio-icon-size": _e(t, "radio-icon-size")
  } };
}), Un = me((e) => {
  const t = re("Radio", fw, e), { classNames: n, className: o, style: r, styles: a, unstyled: i, vars: c, id: l, size: d, label: p, labelPosition: h, description: m, error: g, radius: v, color: y, variant: x, disabled: w, wrapperProps: E, icon: j = Du, rootRef: C, iconColor: T, onChange: D, mod: A, attributes: k, withErrorStyles: I, checked: P, ...z } = t, L = Ie({
    name: "Radio",
    classes: Gf,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: a,
    unstyled: i,
    attributes: k,
    vars: c,
    varsResolver: Yf
  }), F = f.use(fl), _ = F?.size ?? d, V = t.size ? d : _, { styleProps: M, rest: N } = ap(z), R = _t(l), $ = [
    m ? `${R}-description` : void 0,
    g && typeof g != "boolean" ? `${R}-error` : void 0,
    N["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, H = F ? F.value === N.value : void 0, K = {
    checked: H ?? P,
    name: N.name ?? F?.name,
    onChange: (O) => {
      F?.onChange(O), D?.(O);
    },
    disabled: F?.disabled ?? w
  };
  return /* @__PURE__ */ s.jsx(il, {
    ...L("root"),
    __staticSelector: "Radio",
    __stylesApiProps: t,
    id: R,
    size: V,
    labelPosition: h,
    label: p,
    description: m,
    error: g,
    disabled: K.disabled,
    classNames: n,
    styles: a,
    unstyled: i,
    "data-checked": (H ?? P) || void 0,
    variant: x,
    ref: C,
    mod: A,
    attributes: k,
    ...M,
    ...E,
    children: /* @__PURE__ */ s.jsxs(oe, {
      ...L("inner"),
      mod: { "label-position": h },
      children: [/* @__PURE__ */ s.jsx(oe, {
        ...L("radio", {
          focusable: !0,
          variant: x
        }),
        ...N,
        ...K,
        component: "input",
        mod: {
          error: !!g,
          "with-error-styles": I
        },
        id: R,
        type: "radio",
        "aria-describedby": $
      }), /* @__PURE__ */ s.jsx(j, {
        ...L("icon"),
        "aria-hidden": !0
      })]
    })
  });
});
Un.classes = Gf;
Un.varsResolver = Yf;
Un.displayName = "@mantine/core/Radio";
Un.Group = hl;
Un.Card = Zs;
Un.Indicator = Qs;
function hw({ offset: e, position: t, defaultOpened: n }) {
  const [o, r] = f.useState(n), a = f.useRef(null), { x: i, y: c, elements: l, refs: d, update: p, placement: h } = Lu({
    placement: t,
    middleware: [Ou({
      crossAxis: !0,
      padding: 5,
      rootBoundary: "document"
    })]
  }), m = h.includes("right") ? e : t.includes("left") ? e * -1 : 0, g = h.includes("bottom") ? e : t.includes("top") ? e * -1 : 0, v = f.useCallback(({ clientX: y, clientY: x }) => {
    !Number.isFinite(y) || !Number.isFinite(x) || d.setPositionReference({ getBoundingClientRect() {
      return {
        width: 0,
        height: 0,
        x: y,
        y: x,
        left: y + m,
        top: x + g,
        right: y,
        bottom: x
      };
    } });
  }, [l.reference]);
  return f.useEffect(() => {
    if (d.floating.current) {
      const y = a.current;
      y.addEventListener("mousemove", v);
      const x = bg(d.floating.current);
      return x.forEach((w) => {
        w.addEventListener("scroll", p);
      }), () => {
        y.removeEventListener("mousemove", v), x.forEach((w) => {
          w.removeEventListener("scroll", p);
        });
      };
    }
  }, [
    l.reference,
    d.floating.current,
    p,
    v,
    o
  ]), {
    handleMouseMove: v,
    x: i,
    y: c,
    opened: o,
    setOpened: r,
    boundaryRef: a,
    floating: d.setFloating
  };
}
var ei = {
  tooltip: "m_1b3c8819",
  arrow: "m_f898399f"
};
const mw = {
  refProp: "ref",
  withinPortal: !0,
  offset: 10,
  position: "right",
  zIndex: go("popover")
}, Xf = Le((e, { radius: t, color: n }) => ({ tooltip: {
  "--tooltip-radius": t === void 0 ? void 0 : xt(t),
  "--tooltip-bg": n ? tt(n, e) : void 0,
  "--tooltip-color": n ? "var(--mantine-color-white)" : void 0
} })), ti = me((e) => {
  const t = re("TooltipFloating", mw, e), { children: n, refProp: o, withinPortal: r, style: a, className: i, classNames: c, styles: l, unstyled: d, radius: p, color: h, label: m, offset: g, position: v, multiline: y, zIndex: x, disabled: w, defaultOpened: E, variant: j, vars: C, portalProps: T, attributes: D, ref: A, ...k } = t, I = vo(), P = Ie({
    name: "TooltipFloating",
    props: t,
    classes: ei,
    className: i,
    style: a,
    classNames: c,
    styles: l,
    unstyled: d,
    attributes: D,
    rootSelector: "tooltip",
    vars: C,
    varsResolver: Xf
  }), { handleMouseMove: z, x: L, y: F, opened: _, boundaryRef: V, floating: M, setOpened: N } = hw({
    offset: g,
    position: v,
    defaultOpened: E
  }), R = Cs(n);
  if (!R) throw new Error("[@mantine/core] Tooltip.Floating component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const $ = He(V, Rc(R), A), H = R.props, K = (Y) => {
    H.onMouseEnter?.(Y), z(Y), N(!0);
  }, O = (Y) => {
    H.onMouseLeave?.(Y), N(!1);
  };
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [/* @__PURE__ */ s.jsx(es, {
    ...T,
    withinPortal: r,
    children: /* @__PURE__ */ s.jsx(oe, {
      ...k,
      ...P("tooltip", { style: {
        ...cs(a, I),
        zIndex: x,
        display: !w && _ ? "block" : "none",
        top: Number.isFinite(F) ? Math.round(F) : "",
        left: Number.isFinite(L) ? Math.round(L) : ""
      } }),
      variant: j,
      ref: M,
      mod: { multiline: y },
      children: m
    })
  }), f.cloneElement(R, {
    ...H,
    [o]: $,
    onMouseEnter: K,
    onMouseLeave: O
  })] });
});
ti.classes = ei;
ti.varsResolver = Xf;
ti.displayName = "@mantine/core/TooltipFloating";
const Jf = f.createContext({ withinGroup: !1 }), gw = {
  openDelay: 0,
  closeDelay: 0
};
function ml(e) {
  const { openDelay: t, closeDelay: n, children: o } = re("TooltipGroup", gw, e);
  return /* @__PURE__ */ s.jsx(Jf, {
    value: { withinGroup: !0 },
    children: /* @__PURE__ */ s.jsx(yg, {
      delay: {
        open: t,
        close: n
      },
      children: o
    })
  });
}
ml.displayName = "@mantine/core/TooltipGroup";
ml.extend = (e) => e;
function vw(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function bw(e) {
  const t = vw(e.middlewares), n = [Ng(e.offset)];
  return t.shift && n.push(Ou(typeof t.shift == "boolean" ? { padding: 8 } : {
    padding: 8,
    ...t.shift
  })), t.flip && n.push(typeof t.flip == "boolean" ? Xl() : Xl(t.flip)), n.push(Pg({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), t.inline ? n.push(typeof t.inline == "boolean" ? xi() : xi(t.inline)) : e.inline && n.push(xi()), n;
}
function yw(e) {
  const [t, n] = f.useState(e.defaultOpened), o = typeof e.opened == "boolean" ? e.opened : t, r = f.use(Jf).withinGroup, a = _t(), i = f.useCallback((T) => {
    n(T), T && x(a);
  }, [a]), { x: c, y: l, context: d, refs: p, placement: h, middlewareData: { arrow: { x: m, y: g } = {} } } = Lu({
    strategy: e.strategy,
    placement: e.position,
    open: o,
    onOpenChange: i,
    middleware: bw(e),
    whileElementsMounted: Tg
  }), { delay: v, currentId: y, setCurrentId: x } = xg(d, { id: a }), { getReferenceProps: w, getFloatingProps: E } = wg([
    jg(d, {
      enabled: e.events?.hover,
      delay: r ? v : {
        open: e.openDelay,
        close: e.closeDelay
      },
      mouseOnly: !e.events?.touch,
      handleClose: e.interactive ? Sg() : null
    }),
    Cg(d, {
      enabled: e.events?.focus,
      visibleOnly: !0
    }),
    kg(d, { role: "tooltip" }),
    Eg(d, { enabled: typeof e.opened > "u" })
  ]), j = f.useRef(h);
  Ps(() => {
    j.current !== h && (j.current = h, e.onPositionChange?.(h));
  }, [h]);
  const C = o && y && y !== a;
  return {
    x: c,
    y: l,
    arrowX: m,
    arrowY: g,
    reference: p.setReference,
    floating: p.setFloating,
    getFloatingProps: E,
    getReferenceProps: w,
    isGroupPhase: C,
    opened: o,
    placement: h
  };
}
const xw = {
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
  zIndex: go("popover"),
  middlewares: {
    flip: !0,
    shift: !0,
    inline: !1
  }
}, Zf = Le((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
  const a = e.variantColorResolver({
    theme: e,
    color: n || e.primaryColor,
    autoContrast: r,
    variant: o || "filled"
  });
  return { tooltip: {
    "--tooltip-radius": t === void 0 ? void 0 : xt(t),
    "--tooltip-bg": n ? a.background : void 0,
    "--tooltip-color": n ? a.color : void 0
  } };
}), yo = me((e) => {
  const t = re("Tooltip", xw, e), { children: n, position: o, refProp: r, label: a, openDelay: i, closeDelay: c, onPositionChange: l, opened: d, defaultOpened: p, withinPortal: h, radius: m, color: g, classNames: v, styles: y, unstyled: x, style: w, className: E, withArrow: j, arrowSize: C, arrowOffset: T, arrowRadius: D, arrowPosition: A, offset: k, transitionProps: I, multiline: P, events: z, interactive: L, zIndex: F, disabled: _, onClick: V, onMouseEnter: M, onMouseLeave: N, inline: R, variant: $, keepMounted: H, vars: K, portalProps: O, mod: Y, floatingStrategy: Q, middlewares: ae, autoContrast: se, attributes: ce, target: B, ref: pe, ...Z } = t, { dir: W } = Ss(), le = f.useRef(null), ue = yw({
    position: Mg(W, o),
    closeDelay: c,
    openDelay: i,
    onPositionChange: l,
    opened: d,
    defaultOpened: p,
    events: z,
    interactive: L,
    arrowRef: le,
    arrowOffset: T,
    offset: typeof k == "number" ? k + (j ? C / 2 : 0) : k,
    inline: R,
    strategy: Q,
    middlewares: ae
  });
  f.useEffect(() => {
    const ye = B instanceof HTMLElement ? B : typeof B == "string" ? document.querySelector(B) : B?.current || null;
    ye && ue.reference(ye);
  }, [B, ue]);
  const Se = Ie({
    name: "Tooltip",
    props: t,
    classes: ei,
    className: E,
    style: w,
    classNames: v,
    styles: y,
    unstyled: x,
    attributes: ce,
    rootSelector: "tooltip",
    vars: K,
    varsResolver: Zf
  }), ee = Cs(n);
  if (!B && !ee) throw new Error("[@mantine/core] Tooltip component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const U = Se("tooltip"), q = L && !_ && !!ue.opened, G = A === "merge" && j ? Rg({
    position: ue.placement,
    dir: W
  }) : void 0;
  if (B) {
    const ye = ud(I, {
      duration: 100,
      transition: "fade"
    });
    return /* @__PURE__ */ s.jsx(s.Fragment, { children: /* @__PURE__ */ s.jsx(es, {
      ...O,
      withinPortal: h,
      children: /* @__PURE__ */ s.jsx(rs, {
        ...ye,
        keepMounted: H,
        mounted: !_ && !!ue.opened,
        duration: ue.isGroupPhase ? 10 : ye.duration,
        children: (ke) => /* @__PURE__ */ s.jsxs(oe, {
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
              ...ke,
              ...G,
              zIndex: F,
              top: ue.y ?? 0,
              left: ue.x ?? 0
            }
          }),
          children: [a, /* @__PURE__ */ s.jsx(Jl, {
            ref: le,
            arrowX: ue.arrowX,
            arrowY: ue.arrowY,
            visible: j,
            position: ue.placement,
            arrowSize: C,
            arrowOffset: T,
            arrowRadius: D,
            arrowPosition: A,
            ...Se("arrow")
          })]
        })
      })
    }) });
  }
  const de = ee.props, Ee = He(ue.reference, Rc(ee), pe), Ae = ud(I, {
    duration: 100,
    transition: "fade"
  });
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [/* @__PURE__ */ s.jsx(es, {
    ...O,
    withinPortal: h,
    children: /* @__PURE__ */ s.jsx(rs, {
      ...Ae,
      keepMounted: H,
      mounted: !_ && !!ue.opened,
      duration: ue.isGroupPhase ? 10 : Ae.duration,
      children: (ye) => /* @__PURE__ */ s.jsxs(oe, {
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
        children: [a, /* @__PURE__ */ s.jsx(Jl, {
          ref: le,
          arrowX: ue.arrowX,
          arrowY: ue.arrowY,
          visible: j,
          position: ue.placement,
          arrowSize: C,
          arrowOffset: T,
          arrowRadius: D,
          arrowPosition: A,
          ...Se("arrow")
        })]
      })
    })
  }), f.cloneElement(ee, ue.getReferenceProps({
    onClick: V,
    onMouseEnter: M,
    onMouseLeave: N,
    onMouseMove: t.onMouseMove,
    onPointerDown: t.onPointerDown,
    onPointerEnter: t.onPointerEnter,
    ...de,
    className: wn(E, de.className),
    [r]: Ee
  }))] });
});
yo.classes = ei;
yo.varsResolver = Zf;
yo.displayName = "@mantine/core/Tooltip";
yo.Floating = ti;
yo.Group = ml;
var Qf = {
  root: "m_cf365364",
  indicator: "m_9e182ccd",
  label: "m_1738fcb2",
  input: "m_1714d588",
  control: "m_69686b9b",
  innerLabel: "m_78882f40"
};
const ww = { withItemsBorders: !0 }, eh = Le((e, { radius: t, color: n, transitionDuration: o, size: r, transitionTimingFunction: a }) => ({ root: {
  "--sc-radius": t === void 0 ? void 0 : xt(t),
  "--sc-color": n ? tt(n, e) : void 0,
  "--sc-shadow": n ? void 0 : "var(--mantine-shadow-xs)",
  "--sc-transition-duration": o === void 0 ? void 0 : `${o}ms`,
  "--sc-transition-timing-function": a,
  "--sc-padding": _e(r, "sc-padding"),
  "--sc-font-size": as(r)
} })), fo = Yn((e) => {
  const t = re("SegmentedControl", ww, e), { classNames: n, className: o, style: r, styles: a, unstyled: i, vars: c, data: l, value: d, defaultValue: p, onChange: h, size: m, name: g, disabled: v, readOnly: y, fullWidth: x, orientation: w, radius: E, color: j, transitionDuration: C, transitionTimingFunction: T, variant: D, autoContrast: A, withItemsBorders: k, mod: I, attributes: P, ref: z, ...L } = t, F = Ie({
    name: "SegmentedControl",
    props: t,
    classes: Qf,
    className: o,
    style: r,
    classNames: n,
    styles: a,
    unstyled: i,
    attributes: P,
    vars: c,
    varsResolver: eh
  }), _ = vo(), V = l.map((Z) => Ib(Z) ? {
    label: `${Z}`,
    value: Z
  } : Z), M = Nb(), [N, R] = f.useState(sd()), [$, H] = f.useState(null), [K, O] = f.useState({}), Y = (Z, W) => {
    Z === null || K[W] === Z || (K[W] = Z, O({ ...K }));
  }, [Q, ae] = dt({
    value: d,
    defaultValue: p,
    finalValue: Array.isArray(l) ? V.find((Z) => !Z.disabled)?.value ?? l[0]?.value ?? null : null,
    onChange: h
  }), se = _t(g), ce = V.map((Z) => `${Z.value}`), B = V.map((Z) => /* @__PURE__ */ f.createElement(oe, {
    ...F("control"),
    mod: {
      active: Q === Z.value,
      orientation: w
    },
    key: `${Z.value}`
  }, /* @__PURE__ */ f.createElement("input", {
    ...F("input"),
    disabled: v || Z.disabled,
    type: "radio",
    name: se,
    value: `${Z.value}`,
    id: `${se}-${Z.value}`,
    checked: Q === Z.value,
    onChange: () => !y && ae(Z.value),
    "data-focus-ring": _.focusRing,
    key: `${Z.value}-input`
  }), /* @__PURE__ */ f.createElement(oe, {
    component: "label",
    ...F("label"),
    mod: {
      active: Q === Z.value && !(v || Z.disabled),
      disabled: v || Z.disabled,
      "read-only": y
    },
    htmlFor: `${se}-${Z.value}`,
    ref: (W) => Y(W, `${Z.value}`),
    __vars: { "--sc-label-color": j !== void 0 ? fr({
      color: j,
      theme: _,
      autoContrast: A
    }) : void 0 },
    key: `${Z.value}-label`
  }, /* @__PURE__ */ s.jsx("span", {
    ...F("innerLabel"),
    children: Z.label
  })))), pe = He(z, H);
  return cd(() => {
    R(sd());
  }, [l.length]), cd(() => {
    O((Z) => {
      const W = {};
      return ce.forEach((le) => {
        le in Z && (W[le] = Z[le]);
      }), Object.keys(W).length === Object.keys(Z).length ? Z : W;
    });
  }, [ce]), l.length === 0 ? null : /* @__PURE__ */ s.jsxs(oe, {
    ...F("root"),
    variant: D,
    size: m,
    ref: pe,
    mod: [{
      "full-width": x,
      orientation: w,
      initialized: M,
      "with-items-borders": k
    }, I],
    ...L,
    role: "radiogroup",
    "data-disabled": v,
    children: [typeof Q < "u" && /* @__PURE__ */ s.jsx(Os, {
      target: K[`${Q}`],
      parent: $,
      component: "span",
      transitionDuration: "var(--sc-transition-duration)",
      ...F("indicator")
    }, N), B]
  });
});
fo.classes = Qf;
fo.varsResolver = eh;
fo.displayName = "@mantine/core/SegmentedControl";
const jw = {
  size: "sm",
  withCheckIcon: !0,
  allowDeselect: !0,
  checkIconPosition: "left",
  openOnFocus: !0
}, Vo = Yn((e) => {
  const t = re([
    "Input",
    "InputWrapper",
    "Select"
  ], jw, e), { classNames: n, styles: o, unstyled: r, vars: a, dropdownOpened: i, defaultDropdownOpened: c, onDropdownClose: l, onDropdownOpen: d, onFocus: p, onBlur: h, onClick: m, onChange: g, data: v, value: y, defaultValue: x, selectFirstOptionOnChange: w, selectFirstOptionOnDropdownOpen: E, onOptionSubmit: j, comboboxProps: C, readOnly: T, disabled: D, filter: A, limit: k, withScrollArea: I, maxDropdownHeight: P, floatingHeight: z, size: L, searchable: F, rightSection: _, checkIconPosition: V, withCheckIcon: M, withAlignedLabels: N, nothingFoundMessage: R, name: $, form: H, searchValue: K, defaultSearchValue: O, onSearchChange: Y, allowDeselect: Q, error: ae, rightSectionPointerEvents: se, id: ce, clearable: B, clearSectionMode: pe, clearButtonProps: Z, hiddenInputProps: W, renderOption: le, onClear: ue, autoComplete: Se, scrollAreaProps: ee, __defaultRightSection: U, __clearSection: q, __clearable: G, chevronColor: de, autoSelectOnBlur: Ee, openOnFocus: Ae, attributes: ye, ...ke } = t, nt = f.useMemo(() => Gp(v), [v]), Fe = f.useRef({}), je = f.useMemo(() => Yp(nt), [nt]), Ht = _t(ce), [De, xr, So] = dt({
    value: y,
    defaultValue: x,
    finalValue: null,
    onChange: g
  }), qt = De != null ? `${De}` in je ? je[`${De}`] : Fe.current[`${De}`] : void 0, Pn = Sb(qt), [Wt, Co, ko] = dt({
    value: K,
    defaultValue: O,
    finalValue: qt ? qt.label : "",
    onChange: Y
  }), ot = rl({
    opened: i,
    defaultOpened: c,
    onDropdownOpen: () => {
      d?.(), E ? ot.selectFirstOption() : ot.updateSelectedOptionIndex("active", { scrollIntoView: !0 });
    },
    onDropdownClose: () => {
      l?.(), setTimeout(ot.resetSelectedOption, 0);
    }
  }), Zt = (qe) => {
    Co(qe), ot.resetSelectedOption();
  }, { resolvedClassNames: Ca, resolvedStyles: ka } = Rs({
    props: t,
    styles: o,
    classNames: n
  });
  f.useEffect(() => {
    w && ot.selectFirstOption();
  }, [w, Wt]), f.useEffect(() => {
    y === null && Zt(""), y != null && qt && (Pn?.value !== qt.value || Pn?.label !== qt.label) && Zt(qt.label);
  }, [y, qt]), f.useEffect(() => {
    !So && !ko && Zt(De != null ? `${De}` in je ? je[`${De}`]?.label : Fe.current[`${De}`]?.label || "" : "");
  }, [je, De]), f.useEffect(() => {
    De && `${De}` in je && (Fe.current[`${De}`] = je[`${De}`]);
  }, [je, De]);
  const bi = /* @__PURE__ */ s.jsx(Ne.ClearButton, {
    ...Z,
    onClear: () => {
      xr(null, null), Zt(""), ue?.();
    }
  }), Ea = B && De != null && !D && !T;
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [/* @__PURE__ */ s.jsxs(Ne, {
    store: ot,
    __staticSelector: "Select",
    classNames: Ca,
    styles: ka,
    unstyled: r,
    readOnly: T,
    size: L,
    attributes: ye,
    floatingHeight: z,
    keepMounted: Ee,
    onOptionSubmit: (qe) => {
      j?.(qe);
      const rt = Q && `${je[qe].value}` == `${De}` ? null : je[qe], Tn = rt ? rt.value : null;
      Tn !== De && xr(Tn, rt), !So && Zt(Tn != null && rt?.label || ""), ot.closeDropdown();
    },
    ...C,
    children: [/* @__PURE__ */ s.jsx(Ne.Target, {
      targetType: F ? "input" : "button",
      autoComplete: Se,
      withExpandedAttribute: !0,
      children: /* @__PURE__ */ s.jsx(It, {
        id: Ht,
        __defaultRightSection: /* @__PURE__ */ s.jsx(Ne.Chevron, {
          size: L,
          error: ae,
          unstyled: r,
          color: de
        }),
        __clearSection: bi,
        __clearable: Ea,
        __clearSectionMode: pe,
        rightSection: _,
        rightSectionPointerEvents: se || "none",
        ...ke,
        size: L,
        __staticSelector: "Select",
        disabled: D,
        readOnly: T || !F,
        value: Wt,
        onChange: (qe) => {
          if (sx(qe)) {
            if (!T) {
              const rt = Tx(je, qe.currentTarget.value);
              rt && `${rt.value}` != `${De}` && (xr(rt.value, rt), !So && Zt(rt.label));
            }
            return;
          }
          Zt(qe.currentTarget.value), ot.openDropdown(), w && ot.selectFirstOption();
        },
        onFocus: (qe) => {
          Ae && F && ot.openDropdown(), p?.(qe);
        },
        onBlur: (qe) => {
          Ee && ot.clickSelectedOption(), ot.closeDropdown();
          const rt = De != null && (`${De}` in je ? je[`${De}`] : Fe.current[`${De}`]);
          Zt(rt && rt.label || ""), h?.(qe);
        },
        onClick: (qe) => {
          F ? ot.openDropdown() : ot.toggleDropdown(), m?.(qe);
        },
        classNames: Ca,
        styles: ka,
        unstyled: r,
        pointer: !F,
        error: ae,
        attributes: ye
      })
    }), /* @__PURE__ */ s.jsx(ax, {
      data: nt,
      hidden: T || D,
      filter: A,
      search: Wt,
      limit: k,
      hiddenWhenEmpty: !R,
      withScrollArea: I,
      maxDropdownHeight: P,
      filterOptions: !!F && qt?.label !== Wt,
      value: De,
      checkIconPosition: V,
      withCheckIcon: M,
      withAlignedLabels: N,
      nothingFoundMessage: R,
      unstyled: r,
      labelId: ke.label ? `${Ht}-label` : void 0,
      "aria-label": ke.label ? void 0 : ke["aria-label"],
      renderOption: le,
      scrollAreaProps: ee
    })]
  }), /* @__PURE__ */ s.jsx(Ne.HiddenInput, {
    value: De,
    name: $,
    form: H,
    disabled: D,
    ...W
  })] });
});
Vo.classes = {
  ...It.classes,
  ...Ne.classes
};
Vo.displayName = "@mantine/core/Select";
function th(e) {
  if (e !== void 0)
    return typeof e == "number" ? Be(e) : e;
}
function Sw({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: a }) {
  const i = vo(), c = t === void 0 ? e : t, l = o !== void 0, d = _c({
    "--sg-spacing-x": Et(_o(e)),
    "--sg-spacing-y": Et(_o(c)),
    "--sg-auto-rows": r,
    ...l ? { "--sg-min-col-width": th(o) } : { "--sg-cols": _o(n)?.toString() }
  }), p = za(i.breakpoints).reduce((m, g) => (m[g] || (m[g] = {}), typeof e == "object" && e[g] !== void 0 && (m[g]["--sg-spacing-x"] = Et(e[g])), typeof c == "object" && c[g] !== void 0 && (m[g]["--sg-spacing-y"] = Et(c[g])), !l && typeof n == "object" && n[g] !== void 0 && (m[g]["--sg-cols"] = n[g]), m), {}), h = hb(za(p), i.breakpoints).filter((m) => za(p[m.value]).length > 0).map((m) => ({
    query: `(min-width: ${i.breakpoints[m.value]})`,
    styles: p[m.value]
  }));
  return /* @__PURE__ */ s.jsx(Fc, {
    styles: d,
    media: h,
    selector: a
  });
}
function Ii(e) {
  return typeof e == "object" && e !== null ? za(e) : [];
}
function Cw(e) {
  return e.sort((t, n) => os(t) - os(n));
}
function kw({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o }) {
  return Cw(Array.from(/* @__PURE__ */ new Set([
    ...Ii(e),
    ...Ii(t),
    ...o !== void 0 ? [] : Ii(n)
  ])));
}
function Ew({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: a }) {
  const i = t === void 0 ? e : t, c = o !== void 0, l = _c({
    "--sg-spacing-x": Et(_o(e)),
    "--sg-spacing-y": Et(_o(i)),
    "--sg-auto-rows": r,
    ...c ? { "--sg-min-col-width": th(o) } : { "--sg-cols": _o(n)?.toString() }
  }), d = kw({
    spacing: e,
    verticalSpacing: t,
    cols: n,
    minColWidth: o
  }), p = d.reduce((m, g) => (m[g] || (m[g] = {}), typeof e == "object" && e[g] !== void 0 && (m[g]["--sg-spacing-x"] = Et(e[g])), typeof i == "object" && i[g] !== void 0 && (m[g]["--sg-spacing-y"] = Et(i[g])), !c && typeof n == "object" && n[g] !== void 0 && (m[g]["--sg-cols"] = n[g]), m), {}), h = d.map((m) => ({
    query: `simple-grid (min-width: ${m})`,
    styles: p[m]
  }));
  return /* @__PURE__ */ s.jsx(Fc, {
    styles: l,
    container: h,
    selector: a
  });
}
var nh = {
  container: "m_925c2d2c",
  root: "m_2415a157"
};
const Nw = {
  cols: 1,
  spacing: "md",
  type: "media"
}, gn = me((e) => {
  const t = re("SimpleGrid", Nw, e), { classNames: n, className: o, style: r, styles: a, unstyled: i, vars: c, cols: l, verticalSpacing: d, spacing: p, type: h, minColWidth: m, autoFlow: g, autoRows: v, attributes: y, ...x } = t, w = Ie({
    name: "SimpleGrid",
    classes: nh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: a,
    unstyled: i,
    attributes: y,
    vars: c
  }), E = rp(), j = m !== void 0 ? g || "auto-fill" : void 0;
  return h === "container" ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [/* @__PURE__ */ s.jsx(Ew, {
    ...t,
    selector: `.${E}`
  }), /* @__PURE__ */ s.jsx("div", {
    ...w("container"),
    children: /* @__PURE__ */ s.jsx(oe, {
      ...w("root", { className: E }),
      ...x,
      "data-auto-cols": j
    })
  })] }) : /* @__PURE__ */ s.jsxs(s.Fragment, { children: [/* @__PURE__ */ s.jsx(Sw, {
    ...t,
    selector: `.${E}`
  }), /* @__PURE__ */ s.jsx(oe, {
    ...w("root", { className: E }),
    ...x,
    "data-auto-cols": j
  })] });
});
gn.classes = nh;
gn.displayName = "@mantine/core/SimpleGrid";
const [Pw, Tw] = kn("Table component was not found in the tree");
var ca = {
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
function Mw(e, t) {
  if (!t) return;
  const n = {};
  return t.columnBorder && e.withColumnBorders && (n["data-with-column-border"] = !0), t.rowBorder && e.withRowBorders && (n["data-with-row-border"] = !0), t.striped && e.striped && (n["data-striped"] = e.striped), t.highlightOnHover && e.highlightOnHover && (n["data-hover"] = !0), t.captionSide && e.captionSide && (n["data-side"] = e.captionSide), t.stickyHeader && e.stickyHeader && (n["data-sticky"] = !0), n;
}
function xo(e, t) {
  const n = `Table${e.charAt(0).toUpperCase()}${e.slice(1)}`, o = me((r) => {
    const a = re(n, {}, r), { classNames: i, className: c, style: l, styles: d, ...p } = a, h = Tw();
    return /* @__PURE__ */ s.jsx(oe, {
      component: e,
      ...Mw(h, t),
      ...h.getStyles(e, {
        className: c,
        classNames: i,
        style: l,
        styles: d,
        props: a
      }),
      ...p
    });
  });
  return o.displayName = `@mantine/core/${n}`, o.classes = ca, o;
}
const oc = xo("th", { columnBorder: !0 }), oh = xo("td", { columnBorder: !0 }), qa = xo("tr", {
  rowBorder: !0,
  striped: !0,
  highlightOnHover: !0
}), rh = xo("thead", { stickyHeader: !0 }), ah = xo("tbody"), sh = xo("tfoot"), ih = xo("caption", { captionSide: !0 }), Rw = { type: "scrollarea" }, ch = Le((e, { minWidth: t, maxHeight: n, type: o }) => ({ scrollContainer: {
  "--table-min-width": Be(t),
  "--table-max-height": Be(n),
  "--table-overflow": o === "native" ? "auto" : void 0
} })), ni = me((e) => {
  const t = re("TableScrollContainer", Rw, e), { classNames: n, className: o, style: r, styles: a, unstyled: i, vars: c, children: l, minWidth: d, maxHeight: p, type: h, scrollAreaProps: m, attributes: g, ...v } = t, y = Ie({
    name: "TableScrollContainer",
    classes: ca,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: a,
    unstyled: i,
    attributes: g,
    vars: c,
    varsResolver: ch,
    rootSelector: "scrollContainer"
  });
  return /* @__PURE__ */ s.jsx(oe, {
    component: h === "scrollarea" ? cn : "div",
    ...h === "scrollarea" ? p ? {
      offsetScrollbars: "xy",
      ...m
    } : {
      offsetScrollbars: "x",
      ...m
    } : {},
    ...y("scrollContainer"),
    ...v,
    children: /* @__PURE__ */ s.jsx("div", {
      ...y("scrollContainerInner"),
      children: l
    })
  });
});
ni.classes = ca;
ni.varsResolver = ch;
ni.displayName = "@mantine/core/TableScrollContainer";
function gl({ data: e }) {
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    e.caption && /* @__PURE__ */ s.jsx(ih, { children: e.caption }),
    e.head && /* @__PURE__ */ s.jsx(rh, { children: /* @__PURE__ */ s.jsx(qa, { children: e.head.map((t, n) => /* @__PURE__ */ s.jsx(oc, { children: t }, n)) }) }),
    e.body && /* @__PURE__ */ s.jsx(ah, { children: e.body.map((t, n) => /* @__PURE__ */ s.jsx(qa, { children: t.map((o, r) => /* @__PURE__ */ s.jsx(oh, { children: o }, r)) }, n)) }),
    e.foot && /* @__PURE__ */ s.jsx(sh, { children: /* @__PURE__ */ s.jsx(qa, { children: e.foot.map((t, n) => /* @__PURE__ */ s.jsx(oc, { children: t }, n)) }) })
  ] });
}
gl.displayName = "@mantine/core/TableDataRenderer";
const Iw = {
  withRowBorders: !0,
  verticalSpacing: 7
}, lh = Le((e, { layout: t, captionSide: n, horizontalSpacing: o, verticalSpacing: r, borderColor: a, stripedColor: i, highlightOnHoverColor: c, striped: l, highlightOnHover: d, stickyHeaderOffset: p, stickyHeader: h }) => ({ table: {
  "--table-layout": t,
  "--table-caption-side": n,
  "--table-horizontal-spacing": Et(o),
  "--table-vertical-spacing": Et(r),
  "--table-border-color": a ? tt(a, e) : void 0,
  "--table-striped-color": l && i ? tt(i, e) : void 0,
  "--table-highlight-on-hover-color": d && c ? tt(c, e) : void 0,
  "--table-sticky-header-offset": h ? Be(p) : void 0
} })), lt = me((e) => {
  const t = re("Table", Iw, e), { classNames: n, className: o, style: r, styles: a, unstyled: i, vars: c, horizontalSpacing: l, verticalSpacing: d, captionSide: p, stripedColor: h, highlightOnHoverColor: m, striped: g, highlightOnHover: v, withColumnBorders: y, withRowBorders: x, withTableBorder: w, borderColor: E, layout: j, data: C, children: T, stickyHeader: D, stickyHeaderOffset: A, mod: k, tabularNums: I, attributes: P, ...z } = t, L = Ie({
    name: "Table",
    props: t,
    className: o,
    style: r,
    classes: ca,
    classNames: n,
    styles: a,
    unstyled: i,
    attributes: P,
    rootSelector: "table",
    vars: c,
    varsResolver: lh,
    stable: !0
  }), F = g === !0 ? "odd" : g || void 0, _ = p || "bottom", V = f.useMemo(() => ({
    getStyles: L,
    stickyHeader: D,
    striped: F,
    highlightOnHover: v,
    withColumnBorders: y,
    withRowBorders: x,
    captionSide: _
  }), [
    L,
    D,
    F,
    v,
    y,
    x,
    _
  ]);
  return /* @__PURE__ */ s.jsx(Pw, {
    value: V,
    children: /* @__PURE__ */ s.jsx(oe, {
      component: "table",
      mod: [{
        withTableBorder: w,
        tabularNums: I
      }, k],
      ...L("table"),
      ...z,
      children: T || !!C && /* @__PURE__ */ s.jsx(gl, { data: C })
    })
  });
});
lt.classes = ca;
lt.varsResolver = lh;
lt.displayName = "@mantine/core/Table";
lt.Td = oh;
lt.Th = oc;
lt.Tr = qa;
lt.Thead = rh;
lt.Tbody = ah;
lt.Tfoot = sh;
lt.Caption = ih;
lt.ScrollContainer = ni;
lt.DataRenderer = gl;
const [Aw, vl] = kn("Tabs component was not found in the tree");
var la = {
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
const bl = me((e) => {
  const t = re("TabsList", null, e), { children: n, className: o, grow: r, justify: a, classNames: i, styles: c, style: l, mod: d, ...p } = t, h = vl();
  return /* @__PURE__ */ s.jsx(oe, {
    ...h.getStyles("list", {
      className: o,
      style: l,
      classNames: i,
      styles: c,
      props: t,
      variant: h.variant
    }),
    role: "tablist",
    variant: h.variant,
    mod: [{
      grow: r,
      orientation: h.orientation,
      placement: h.orientation === "vertical" && h.placement,
      inverted: h.inverted
    }, d],
    "aria-orientation": h.orientation,
    __vars: { "--tabs-justify": a },
    ...p,
    children: n
  });
});
bl.classes = la;
bl.displayName = "@mantine/core/TabsList";
const yl = me((e) => {
  const t = re("TabsPanel", null, e), { children: n, className: o, value: r, classNames: a, styles: i, style: c, mod: l, keepMounted: d, ...p } = t, h = np(), m = vl();
  f.useEffect(() => (m.setMountedPanel(r, !0), () => {
    m.setMountedPanel(r, !1);
  }), [r]);
  const g = m.value === r, v = m.keepMounted || d, y = m.keepMountedMode !== "display-none", x = v && y && h !== "test" ? /* @__PURE__ */ s.jsx(f.Activity, {
    mode: g ? "visible" : "hidden",
    children: n
  }) : v || g ? n : null;
  return /* @__PURE__ */ s.jsx(oe, {
    ...m.getStyles("panel", {
      className: o,
      classNames: a,
      styles: i,
      style: [c, g ? void 0 : { display: "none" }],
      props: t
    }),
    mod: [{ orientation: m.orientation }, l],
    role: "tabpanel",
    id: m.getPanelId(r),
    "aria-labelledby": m.getTabId(r),
    ...p,
    children: x
  });
});
yl.classes = la;
yl.displayName = "@mantine/core/TabsPanel";
const xl = me((e) => {
  const t = re("TabsTab", null, e), { className: n, children: o, rightSection: r, leftSection: a, value: i, onClick: c, onKeyDown: l, disabled: d, color: p, style: h, classNames: m, styles: g, vars: v, mod: y, tabIndex: x, ...w } = t, E = vo(), { dir: j } = Ss(), C = vl(), T = i === C.value, D = (k) => {
    C.onChange(C.allowTabDeactivation && i === C.value ? null : i), c?.(k);
  }, A = {
    classNames: m,
    styles: g,
    props: t
  };
  return /* @__PURE__ */ s.jsxs(on, {
    ...C.getStyles("tab", {
      className: n,
      style: h,
      variant: C.variant,
      ...A
    }),
    disabled: d,
    unstyled: C.unstyled,
    variant: C.variant,
    mod: [{
      active: T,
      disabled: d,
      orientation: C.orientation,
      inverted: C.inverted,
      placement: C.orientation === "vertical" && C.placement
    }, y],
    role: "tab",
    id: C.getTabId(i),
    "aria-selected": T,
    tabIndex: x !== void 0 ? x : T || C.value === null ? 0 : -1,
    "aria-controls": C.mountedPanels.current.has(i) ? C.getPanelId(i) : void 0,
    onClick: D,
    __vars: { "--tabs-color": p ? tt(p, E) : void 0 },
    onKeyDown: Tu({
      siblingSelector: '[role="tab"]',
      parentSelector: '[role="tablist"]',
      activateOnFocus: C.activateTabWithKeyboard,
      loop: C.loop,
      orientation: C.orientation || "horizontal",
      dir: j,
      onKeyDown: l
    }),
    ...w,
    children: [
      a && /* @__PURE__ */ s.jsx("span", {
        ...C.getStyles("tabSection", A),
        "data-position": "left",
        children: a
      }),
      o && /* @__PURE__ */ s.jsx("span", {
        ...C.getStyles("tabLabel", A),
        children: o
      }),
      r && /* @__PURE__ */ s.jsx("span", {
        ...C.getStyles("tabSection", A),
        "data-position": "right",
        children: r
      })
    ]
  });
});
xl.classes = la;
xl.displayName = "@mantine/core/TabsTab";
const Ld = "Tabs.Tab or Tabs.Panel component was rendered with invalid value or without value", Dw = {
  keepMounted: !0,
  keepMountedMode: "activity",
  orientation: "horizontal",
  loop: !0,
  activateTabWithKeyboard: !0,
  variant: "default",
  placement: "left"
}, dh = Le((e, { radius: t, color: n, autoContrast: o }) => ({ root: {
  "--tabs-radius": xt(t),
  "--tabs-color": tt(n, e),
  "--tabs-text-color": oa(o, e) ? fr({
    color: n,
    theme: e,
    autoContrast: o
  }) : void 0
} })), st = me((e) => {
  const t = re("Tabs", Dw, e), { defaultValue: n, value: o, onChange: r, orientation: a, children: i, loop: c, id: l, activateTabWithKeyboard: d, allowTabDeactivation: p, variant: h, color: m, radius: g, inverted: v, placement: y, keepMounted: x, keepMountedMode: w, classNames: E, styles: j, unstyled: C, className: T, style: D, vars: A, autoContrast: k, mod: I, attributes: P, ...z } = t, L = _t(l), F = f.useRef(/* @__PURE__ */ new Set()), _ = bb(), V = f.useCallback(($, H) => {
    const K = F.current;
    H && !K.has($) ? (K.add($), _()) : !H && K.has($) && (K.delete($), _());
  }, []), [M, N] = dt({
    value: o,
    defaultValue: n,
    finalValue: null,
    onChange: r
  }), R = Ie({
    name: "Tabs",
    props: t,
    classes: la,
    className: T,
    style: D,
    classNames: E,
    styles: j,
    unstyled: C,
    attributes: P,
    vars: A,
    varsResolver: dh
  });
  return /* @__PURE__ */ s.jsx(Aw, {
    value: {
      placement: y,
      value: M,
      orientation: a,
      id: L,
      loop: c,
      activateTabWithKeyboard: d,
      getTabId: ss(`${L}-tab`, Ld),
      getPanelId: ss(`${L}-panel`, Ld),
      onChange: N,
      allowTabDeactivation: p,
      variant: h,
      color: m,
      radius: g,
      inverted: v,
      keepMounted: x,
      keepMountedMode: w,
      unstyled: C,
      getStyles: R,
      mountedPanels: F,
      setMountedPanel: V
    },
    children: /* @__PURE__ */ s.jsx(oe, {
      id: L,
      variant: h,
      mod: [{
        orientation: a,
        inverted: a === "horizontal" && v,
        placement: a === "vertical" && y
      }, I],
      ...R("root"),
      ...z,
      children: i
    })
  });
});
st.classes = la;
st.varsResolver = dh;
st.displayName = "@mantine/core/Tabs";
st.Tab = xl;
st.Panel = yl;
st.List = bl;
const We = me((e) => {
  const t = re([
    "Input",
    "InputWrapper",
    "TextInput"
  ], null, e);
  return /* @__PURE__ */ s.jsx(It, {
    component: "input",
    ...t,
    __staticSelector: "TextInput"
  });
});
We.classes = It.classes;
We.displayName = "@mantine/core/TextInput";
function zr(e, t) {
  for (const n of t) {
    if (n.value === e) return n;
    if (Array.isArray(n.children)) {
      const o = zr(e, n.children);
      if (o) return o;
    }
  }
  return null;
}
function ls(e, t, n = []) {
  const o = zr(e, t);
  return o ? !Array.isArray(o.children) || o.children.length === 0 ? [o.value] : (o.children.forEach((r) => {
    Array.isArray(r.children) && r.children.length > 0 ? ls(r.value, t, n) : n.push(r.value);
  }), n) : n;
}
function uh(e) {
  return e.reduce((t, n) => (Array.isArray(n.children) && n.children.length > 0 ? t.push(...uh(n.children)) : t.push(n.value), t), []);
}
function oi(e, t, n = []) {
  const o = [];
  for (const r of e) if (Array.isArray(r.children) && r.children.length > 0) {
    const a = oi(r.children, t, n);
    if (a.currentTreeChecked.length === r.children.length) {
      const i = a.currentTreeChecked.every((l) => l.checked), c = {
        checked: i,
        indeterminate: !i,
        value: r.value,
        hasChildren: !0
      };
      o.push(c), n.push(c);
    } else if (a.currentTreeChecked.length > 0) {
      const i = {
        checked: !1,
        indeterminate: !0,
        value: r.value,
        hasChildren: !0
      };
      o.push(i), n.push(i);
    }
  } else if (t.includes(r.value)) {
    const a = {
      checked: !0,
      indeterminate: !1,
      value: r.value,
      hasChildren: !1
    };
    o.push(a), n.push(a);
  }
  return {
    result: n,
    currentTreeChecked: o
  };
}
function Lw(e, t, n) {
  return n.length === 0 ? !1 : n.includes(e) ? !0 : oi(t, n).result.some((o) => o.value === e && o.checked);
}
const Ow = dp(Lw);
function $w(e, t, n) {
  return n.length === 0 ? !1 : oi(t, n).result.some((o) => o.value === e && o.indeterminate);
}
const zw = dp($w);
function ph(e, t, n, o = {}) {
  return t.forEach((r) => {
    o[r.value] = r.value in e ? e[r.value] : r.value === n, Array.isArray(r.children) && ph(e, r.children, n, o);
  }), o;
}
function Fw(e, t, n) {
  if (n) return e;
  const o = [];
  return e.forEach((r) => o.push(...ls(r, t))), Array.from(new Set(o));
}
function fh(e) {
  const t = [];
  for (const n of e)
    t.push(n.value), Array.isArray(n.children) && n.children.length > 0 && t.push(...fh(n.children));
  return t;
}
function hh({ initialSelectedState: e = [], expandedState: t, initialCheckedState: n = [], checkedState: o, initialExpandedState: r = {}, selectedState: a, multiple: i = !1, onNodeCollapse: c, onNodeExpand: l, onCheckedStateChange: d, onSelectedStateChange: p, onExpandedStateChange: h, onLoadChildren: m, checkStrictly: g = !1 } = {}) {
  const [v, y] = f.useState([]), [x, w] = dt({
    value: t,
    defaultValue: r,
    finalValue: {},
    onChange: h
  }), [E, j] = dt({
    value: a,
    defaultValue: e,
    finalValue: [],
    onChange: p
  }), [C, T] = dt({
    value: o,
    defaultValue: n,
    finalValue: [],
    onChange: d
  }), [D, A] = f.useState(null), k = f.useRef(/* @__PURE__ */ new Set()), I = f.useRef(/* @__PURE__ */ new Set()), [P, z] = f.useState([]), [L, F] = f.useState({}), _ = f.useCallback((U) => {
    w(ph(x, U, E)), T(Fw(C, U, g)), y(U);
  }, [
    E,
    C,
    x,
    g
  ]), V = f.useCallback(async (U) => {
    if (m && !(k.current.has(U) || I.current.has(U))) {
      k.current.add(U), z(Array.from(k.current)), F((q) => {
        if (!(U in q)) return q;
        const G = { ...q };
        return delete G[U], G;
      });
      try {
        await m(U), I.current.add(U);
      } catch (q) {
        const G = q instanceof Error ? q : new Error(String(q));
        F((de) => ({
          ...de,
          [U]: G
        }));
      } finally {
        k.current.delete(U), z(Array.from(k.current));
      }
    }
  }, [m]), M = f.useCallback((U) => {
    if (!m) return;
    const q = zr(U, v);
    q && q.hasChildren && !Array.isArray(q.children) && V(U);
  }, [
    m,
    v,
    V
  ]), N = f.useCallback((U) => {
    const q = {
      ...x,
      [U]: !x[U]
    };
    q[U] ? l?.(U) : c?.(U), q[U] && M(U), w(q);
  }, [
    c,
    l,
    x,
    M
  ]), R = f.useCallback((U) => {
    x[U] !== !1 && c?.(U), w({
      ...x,
      [U]: !1
    });
  }, [c, x]), $ = f.useCallback((U) => {
    x[U] !== !0 && l?.(U), M(U), w({
      ...x,
      [U]: !0
    });
  }, [
    l,
    x,
    M
  ]), H = f.useCallback(() => {
    const U = { ...x };
    Object.keys(U).forEach((q) => {
      U[q] = !0, M(q);
    }), w(U);
  }, [x, M]), K = f.useCallback(() => {
    const U = { ...x };
    Object.keys(U).forEach((q) => {
      U[q] = !1;
    }), w(U);
  }, [x]), O = f.useCallback((U) => {
    if (!i)
      return E.includes(U) ? (A(null), []) : (A(U), [U]);
    if (E.includes(U))
      return A(null), E.filter((q) => q !== U);
    A(U), j([...E, U]);
  }, [E]), Y = f.useCallback((U) => {
    A(U), j(i ? E.includes(U) ? E : [...E, U] : [U]);
  }, [E]), Q = f.useCallback((U) => {
    D === U && A(null), j(E.filter((q) => q !== U));
  }, [E]), ae = f.useCallback(() => {
    j([]), A(null);
  }, []), se = f.useCallback((U) => {
    if (g)
      C.includes(U) || T([...C, U]);
    else {
      const q = ls(U, v);
      T(Array.from(/* @__PURE__ */ new Set([...C, ...q])));
    }
  }, [
    v,
    C,
    g
  ]), ce = f.useCallback((U) => {
    if (g) T(C.filter((q) => q !== U));
    else {
      const q = ls(U, v);
      T(C.filter((G) => !q.includes(G)));
    }
  }, [
    v,
    C,
    g
  ]), B = f.useCallback(() => {
    T(g ? fh(v) : uh(v));
  }, [v, g]), pe = f.useCallback(() => {
    T([]);
  }, []), Z = f.useCallback(() => g ? C.map((U) => {
    const q = zr(U, v);
    return {
      checked: !0,
      indeterminate: !1,
      value: U,
      hasChildren: q ? Array.isArray(q.children) && q.children.length > 0 || !!q.hasChildren : !1
    };
  }) : oi(v, C).result, [
    g,
    C,
    v
  ]), W = f.useCallback((U) => g ? C.includes(U) : Ow(U, v, C), [
    g,
    C,
    v
  ]), le = f.useCallback((U) => g ? !1 : zw(U, v, C), [
    g,
    C,
    v
  ]), ue = f.useCallback((U) => P.includes(U), [P]), Se = f.useCallback((U) => L[U] || null, [L]), ee = f.useCallback((U) => {
    I.current.delete(U), F((q) => {
      if (!(U in q)) return q;
      const G = { ...q };
      return delete G[U], G;
    });
  }, []);
  return f.useMemo(() => ({
    checkStrictly: g,
    multiple: i,
    expandedState: x,
    selectedState: E,
    checkedState: C,
    anchorNode: D,
    initialize: _,
    toggleExpanded: N,
    collapse: R,
    expand: $,
    expandAllNodes: H,
    collapseAllNodes: K,
    setExpandedState: w,
    checkNode: se,
    uncheckNode: ce,
    checkAllNodes: B,
    uncheckAllNodes: pe,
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
    g,
    i,
    x,
    E,
    C,
    D,
    _,
    N,
    R,
    $,
    H,
    K,
    w,
    se,
    ce,
    B,
    pe,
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
function _w(e, t, n) {
  const o = zr(t, e);
  if (!o || !o.children) return !1;
  function r(a) {
    for (const i of a)
      if (i.value === n || i.children && r(i.children)) return !0;
    return !1;
  }
  return r(o.children);
}
function Bw(e, t, n, o) {
  const r = t.getBoundingClientRect(), a = e.clientY - r.top, i = r.height;
  return n ? o ? a < i * 0.5 ? "before" : "inside" : a < i * 0.25 ? "before" : a > i * 0.75 ? "after" : "inside" : a < i * 0.5 ? "before" : "after";
}
const Vw = {
  elementProps: {},
  dragHandleProps: void 0
};
function Hw({ nodeValue: e, hasChildren: t, isExpanded: n, data: o, onDragDrop: r, dragStateRef: a, allowDrop: i, withDragHandle: c }) {
  const [l, d] = f.useState(!1);
  return f.useEffect(() => {
    if (!c || !l) return;
    const y = () => d(!1);
    return window.addEventListener("mouseup", y), () => window.removeEventListener("mouseup", y);
  }, [c, l]), r ? {
    elementProps: {
      draggable: c ? l : !0,
      onDragStart: (y) => {
        if (c && !l) return;
        y.stopPropagation(), y.dataTransfer.effectAllowed = "move", y.dataTransfer.setData("text/plain", e), a.current.draggedValue = e;
        const x = y.currentTarget, w = x.closest("[role=treeitem]");
        w && w.setAttribute("data-dragging", "true"), requestAnimationFrame(() => {
          x.setAttribute("data-dragging", "true");
        });
      },
      onDragOver: (y) => {
        const x = a.current.draggedValue;
        if (!x || x === e || _w(o, x, e)) return;
        const w = y.currentTarget, E = Bw(y, w, t, n);
        if (i && !i({
          draggedNode: x,
          targetNode: e,
          position: E
        })) {
          const C = a.current.currentDropTarget;
          C && C !== w && C.removeAttribute("data-drag-over"), w.removeAttribute("data-drag-over"), a.current.currentDropTarget = null;
          return;
        }
        y.preventDefault(), y.stopPropagation(), y.dataTransfer.dropEffect = "move";
        const j = a.current.currentDropTarget;
        j && j !== w && j.removeAttribute("data-drag-over"), w.setAttribute("data-drag-over", E), a.current.currentDropTarget = w;
      },
      onDragLeave: (y) => {
        const x = y.currentTarget, w = y.relatedTarget;
        w && x.contains(w) || (x.removeAttribute("data-drag-over"), a.current.currentDropTarget === x && (a.current.currentDropTarget = null));
      },
      onDrop: (y) => {
        y.preventDefault(), y.stopPropagation();
        const x = y.currentTarget, w = x.getAttribute("data-drag-over");
        x.removeAttribute("data-drag-over");
        const E = a.current.draggedValue;
        if (E && w && E !== e) {
          const j = {
            draggedNode: E,
            targetNode: e,
            position: w
          };
          (!i || i(j)) && r(j);
        }
        a.current.draggedValue = null, a.current.currentDropTarget = null;
      },
      onDragEnd: (y) => {
        const x = y.currentTarget;
        x.removeAttribute("data-dragging");
        const w = x.closest("[role=treeitem]");
        w && w.removeAttribute("data-dragging");
        const E = a.current.currentDropTarget;
        E && E.removeAttribute("data-drag-over"), a.current.draggedValue = null, a.current.currentDropTarget = null, c && d(!1);
      }
    },
    dragHandleProps: c ? { onMouseDown: () => d(!0) } : void 0
  } : Vw;
}
function Od(e, t, n) {
  if (!e || !t) return [];
  const o = n.indexOf(e), r = n.indexOf(t), a = Math.min(o, r), i = Math.max(o, r);
  return n.slice(a, i + 1);
}
function qw(e, t) {
  for (let n = e; n && n !== t; ) {
    if (n.style.display === "none") return !1;
    n = n.parentElement;
  }
  return !0;
}
function wl({ node: e, getStyles: t, rootIndex: n, controller: o, expandOnClick: r, selectOnClick: a, isSubtree: i, level: c = 1, renderNode: l, flatValues: d, allowRangeSelection: p, expandOnSpace: h, checkOnSpace: m, keepMounted: g, onDragDrop: v, allowDrop: y, withDragHandle: x, dragStateRef: w, data: E }) {
  const j = f.useRef(null), C = Array.isArray(e.children) && e.children.length > 0, T = !!e.hasChildren && !C, D = C || T, A = o.isNodeLoading(e.value), k = o.getNodeLoadError(e.value), I = o.expandedState[e.value] || !1, P = (e.children || []).map((R) => /* @__PURE__ */ s.jsx(wl, {
    node: R,
    flatValues: d,
    getStyles: t,
    rootIndex: void 0,
    level: c + 1,
    controller: o,
    expandOnClick: r,
    isSubtree: !0,
    renderNode: l,
    selectOnClick: a,
    allowRangeSelection: p,
    expandOnSpace: h,
    checkOnSpace: m,
    keepMounted: g,
    onDragDrop: v,
    allowDrop: y,
    withDragHandle: x,
    dragStateRef: w,
    data: E
  }, R.value)), { elementProps: z, dragHandleProps: L } = Hw({
    nodeValue: e.value,
    hasChildren: D,
    isExpanded: I,
    data: E,
    onDragDrop: v,
    dragStateRef: w,
    allowDrop: y,
    withDragHandle: x
  }), F = (R) => {
    if (R.nativeEvent.code === "ArrowRight")
      if (R.stopPropagation(), R.preventDefault(), I) {
        const $ = R.currentTarget.querySelector("[role=treeitem]");
        $?.setAttribute("data-focus-ring", "true"), $?.focus();
      } else o.expand(e.value);
    if (R.nativeEvent.code === "ArrowLeft") {
      if (R.stopPropagation(), R.preventDefault(), I && D) o.collapse(e.value);
      else if (i) {
        const $ = Zl(R.currentTarget, "[role=treeitem]");
        $?.setAttribute("data-focus-ring", "true"), $?.focus();
      }
    }
    if (R.nativeEvent.code === "ArrowDown" || R.nativeEvent.code === "ArrowUp") {
      const $ = Zl(R.currentTarget, "[data-tree-root]");
      if (!$) return;
      R.stopPropagation(), R.preventDefault();
      const H = Array.from($.querySelectorAll("[role=treeitem]")).filter((Q) => qw(Q, $)), K = H.indexOf(R.currentTarget);
      if (K === -1) return;
      const O = R.nativeEvent.code === "ArrowDown" ? K + 1 : K - 1, Y = H[O];
      if (Y?.setAttribute("data-focus-ring", "true"), Y?.focus(), R.shiftKey) {
        const Q = H[O];
        Q && o.setSelectedState(Od(o.anchorNode, Q.dataset.value, d));
      }
    }
    R.nativeEvent.code === "Space" && (h && (R.stopPropagation(), R.preventDefault(), o.toggleExpanded(e.value)), m && (R.stopPropagation(), R.preventDefault(), o.isNodeChecked(e.value) ? o.uncheckNode(e.value) : o.checkNode(e.value)));
  }, _ = (R) => {
    R.stopPropagation(), p && R.shiftKey && o.anchorNode ? (o.setSelectedState(Od(o.anchorNode, e.value, d)), j.current?.focus()) : (r && o.toggleExpanded(e.value), a && o.select(e.value), j.current?.focus());
  }, V = o.selectedState.includes(e.value), M = {
    ...t("label"),
    onClick: _,
    "data-selected": V || void 0,
    "data-value": e.value,
    ...z
  }, N = I && A && P.length === 0;
  return /* @__PURE__ */ s.jsxs("li", {
    ...t("node", { style: { "--label-offset": `calc(var(--level-offset) * ${c - 1})` } }),
    role: "treeitem",
    "aria-selected": V,
    "data-value": e.value,
    "data-selected": V || void 0,
    "data-level": c,
    tabIndex: n === 0 ? 0 : -1,
    onKeyDown: F,
    onBlur: (R) => {
      R.currentTarget.contains(R.relatedTarget) || R.currentTarget.removeAttribute("data-focus-ring");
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
        hasChildren: D,
        isLoading: A,
        loadError: k,
        elementProps: M,
        dragHandleProps: L
      }) : /* @__PURE__ */ s.jsx("div", {
        ...M,
        children: e.label
      }),
      N && /* @__PURE__ */ s.jsx(oe, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": c,
        children: /* @__PURE__ */ s.jsx("li", {
          ...t("node", { style: { "--label-offset": `calc(var(--level-offset) * ${c})` } }),
          children: /* @__PURE__ */ s.jsx("div", {
            ...t("label"),
            children: /* @__PURE__ */ s.jsx(sp, {
              size: 16,
              style: { marginInlineStart: 4 }
            })
          })
        })
      }),
      g && P.length > 0 ? /* @__PURE__ */ s.jsx(f.Activity, {
        mode: I ? "visible" : "hidden",
        children: /* @__PURE__ */ s.jsx(oe, {
          component: "ul",
          role: "group",
          ...t("subtree"),
          "data-level": c,
          children: P
        })
      }) : I && P.length > 0 && /* @__PURE__ */ s.jsx(oe, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": c,
        children: P
      })
    ]
  });
}
wl.displayName = "@mantine/core/TreeNode";
var mh = {
  root: "m_f698e191",
  subtree: "m_75f3ecf",
  node: "m_f6970eb1",
  label: "m_dc283425",
  flatLine: "m_c03b303c",
  flatLineClosing: "m_bf7448d9"
};
function gh(e) {
  return e.reduce((t, n) => (t.push(n.value), n.children && t.push(...gh(n.children)), t), []);
}
const Ww = {
  expandOnClick: !0,
  allowRangeSelection: !0,
  expandOnSpace: !0
}, vh = Le((e, { levelOffset: t }) => ({ root: { "--level-offset": Et(t) } })), ri = me((e) => {
  const t = re("Tree", Ww, e), { classNames: n, className: o, style: r, styles: a, unstyled: i, vars: c, data: l, expandOnClick: d, tree: p, renderNode: h, selectOnClick: m, clearSelectionOnOutsideClick: g, allowRangeSelection: v, expandOnSpace: y, levelOffset: x, checkOnSpace: w, keepMounted: E, onDragDrop: j, allowDrop: C, withDragHandle: T, withLines: D, attributes: A, ref: k, ...I } = t, P = hh(), z = p || P, L = f.useRef({
    draggedValue: null,
    currentDropTarget: null
  }), F = Ie({
    name: "Tree",
    classes: mh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: a,
    unstyled: i,
    attributes: A,
    vars: c,
    varsResolver: vh
  }), _ = Ig(() => g && z.clearSelected()), V = He(k, _), M = f.useMemo(() => gh(l), [l]);
  f.useEffect(() => {
    z.initialize(l);
  }, [l]);
  const N = l.map((R, $) => /* @__PURE__ */ s.jsx(wl, {
    node: R,
    getStyles: F,
    rootIndex: $,
    expandOnClick: d,
    selectOnClick: m,
    controller: z,
    renderNode: h,
    flatValues: M,
    allowRangeSelection: v,
    expandOnSpace: y,
    checkOnSpace: w,
    keepMounted: E,
    onDragDrop: j,
    allowDrop: C,
    withDragHandle: T,
    dragStateRef: L,
    data: l
  }, R.value));
  return /* @__PURE__ */ s.jsx(oe, {
    component: "ul",
    ref: V,
    ...F("root"),
    ...I,
    role: "tree",
    "aria-multiselectable": z.multiple,
    "data-tree-root": !0,
    "data-with-lines": D || void 0,
    children: N
  });
});
ri.displayName = "@mantine/core/Tree";
ri.classes = mh;
ri.varsResolver = vh;
function Uw(e) {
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
function bh(e, t) {
  const { created: n = [], changed: o = [], removed: r = [] } = e ?? {}, a = (l) => t ? t.has(l) : !r.includes(l), i = n.find(a) ?? o.find(a), c = i ?? r[0] ?? n[0] ?? o[0];
  return { layerId: c, layerName: c && t?.get(c), canFocus: !!i };
}
function yh(e, t, n) {
  const { project: o, documentId: r, transaction: a, version: i, actor: c, source: l, recordedAt: d, operation: p } = e, h = Uw(p);
  return {
    project: o,
    documentId: r,
    transaction: a,
    version: i,
    actor: c,
    source: l,
    recordedAt: d,
    operation: p,
    kind: h,
    ...bh(e, n),
    canUndo: t && c.kind === "agent" && (h === "applied" || h === "batchApplied")
  };
}
function Kw(e, t) {
  return [t, ...e.filter(
    (n) => n.transaction !== t.transaction || n.documentId !== t.documentId || n.project !== t.project
  ).slice(0, 49)];
}
function Gw(e, t, n) {
  const o = e.slice().reverse();
  if (t === n) return o;
  const r = [];
  for (const a of n) {
    if (t.includes(a) || o.some((i) => i.project === a.project && i.documentId === a.documentId && i.transaction === a.transaction)) break;
    r.push(a);
  }
  return r.concat(o).slice(0, 50);
}
function Yw(e, t, n) {
  const o = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set();
  return e.map((i) => {
    const c = yh(i, !o.has(i.project), n?.(i));
    c.projectName = t.get(i.project), o.add(i.project);
    const l = r.get(i.project) ?? /* @__PURE__ */ new Set();
    if (c.layerId && l.has(c.layerId) && (c.canFocus = !1), (i.operation === "undo" || i.operation === "redo") && a.add(i.project), !a.has(i.project)) for (const d of i.removed) l.add(d);
    return r.set(i.project, l), c;
  });
}
function Xw(e, t, n, o, r) {
  const a = e.filter((d) => d.project === t && d.documentId === n), i = new Map(a.map((d) => [d.transaction, d])), c = o?.sequence ?? 0, l = a.filter((d) => d.sequence > c).map((d, p) => yh(d, p === 0, r));
  if (o)
    for (let d = o.entries.length - 1; d >= 0 && l.length < 50; d--) {
      const p = o.entries[d], { transaction: h, position: m, actor: g, kind: v, recordedAt: y, operation: x, outcome: w } = p, E = i.get(h), j = l.length === 0;
      l.push({
        project: t,
        documentId: n,
        transaction: h,
        version: m,
        actor: g,
        kind: v,
        recordedAt: y,
        operation: E?.operation ?? x?.op,
        source: E?.source,
        ...bh(w ?? E, r),
        canUndo: j && o.sequence === void 0 ? void 0 : j && g.kind === "agent" && (v === "applied" || v === "batchApplied")
      });
    }
  return l;
}
function Jw(e) {
  let t = null, n, o, r, a = 0, i = !1;
  function c() {
    window.clearTimeout(r), a = 0, o !== void 0 && (window.clearInterval(o), o = void 0, e.polling(!1));
  }
  function l() {
    window.clearTimeout(r), a++, a >= 3 && o === void 0 && (e.polling(!0), o = window.setInterval(e.poll, 1500), e.poll()), (!t || t.readyState === EventSource.CLOSED) && (window.clearTimeout(n), n = window.setTimeout(d, o === void 0 ? 1e3 : 5e3));
  }
  function d() {
    if (i) return;
    try {
      t = new EventSource("/api/events");
    } catch {
      l();
      return;
    }
    const p = t;
    p.onopen = () => {
      p === t && (window.clearTimeout(r), r = window.setTimeout(c, 3e3));
    }, p.onerror = () => {
      p === t && l();
    }, p.onmessage = ({ data: h }) => {
      if (p !== t) return;
      let m;
      try {
        m = JSON.parse(h);
      } catch {
        return;
      }
      switch (m?.type) {
        case "snapshot":
        case "agents":
        case "project":
        case "workspace":
        case "assets":
          c(), e.receive(m);
      }
    };
  }
  return d(), () => {
    i = !0, window.clearTimeout(n), window.clearTimeout(r), window.clearInterval(o), t?.close(), t = null;
  };
}
function $d(e) {
  return !e.includes("'") && !/[\r\n]/.test(e) ? `'${e}'` : JSON.stringify(e);
}
function xh(e) {
  const t = ["mcp", "--workspace", e.workspace], n = JSON.stringify(
    { mcpServers: { assemblash: { command: e.executable, args: t } } },
    null,
    2
  ), o = [
    "[mcp_servers.assemblash]",
    `command = ${$d(e.executable)}`,
    `args = [${t.map($d).join(", ")}]`
  ].join(`
`);
  return [
    { id: "json", title: u("agents.jsonTitle"), hint: u("agents.jsonHint"), text: n },
    { id: "codex", title: u("agents.codexTitle"), hint: u("agents.codexHint"), text: o },
    { id: "url", title: u("agents.urlTitle"), hint: u("agents.urlHint"), text: e.mcpUrl }
  ];
}
async function wh(e) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(e);
    return;
  }
  const t = document.createElement("textarea");
  t.value = e, t.setAttribute("readonly", ""), t.style.position = "fixed", t.style.opacity = "0", document.body.append(t), t.select();
  const n = document.execCommand("copy");
  if (t.remove(), !n) throw new Error(u("agents.copyRefused"));
}
function Zw({
  host: e,
  controller: t
}) {
  Te();
  const [n, o] = f.useState(null), [r, a] = f.useState(!1), i = f.useRef(e);
  i.current = e, f.useEffect(() => (t.current = (l) => {
    o(l), a(!0);
  }, () => {
    t.current = null;
  }), [t]);
  const c = n === null ? [] : xh(n);
  return /* @__PURE__ */ s.jsxs(
    Qe,
    {
      id: "agents-dialog",
      "data-state": r ? "open" : "closed",
      opened: r,
      onClose: () => a(!1),
      title: u("agents.dialogTitle"),
      centered: !0,
      size: "min(720px, calc(100vw - 2rem))",
      padding: "lg",
      trapFocus: !0,
      closeOnEscape: !0,
      returnFocus: !0,
      children: [
        /* @__PURE__ */ s.jsx(ao, { align: "center", justify: "between", gap: "3", mb: "md", children: /* @__PURE__ */ s.jsxs("div", { children: [
          /* @__PURE__ */ s.jsx(X, { component: "p", size: "xs", fw: 600, mb: 4, style: { letterSpacing: "0.08em" }, children: u("agents.protocol") }),
          /* @__PURE__ */ s.jsx(id, { order: 2, size: "h2", m: 0, children: u("agents.dialogTitle") })
        ] }) }),
        /* @__PURE__ */ s.jsx(X, { component: "p", size: "sm", c: "dimmed", mb: "sm", children: u("agents.introLocal") }),
        /* @__PURE__ */ s.jsx(X, { component: "p", size: "sm", c: "dimmed", mb: "md", children: u("agents.introConfig") }),
        /* @__PURE__ */ s.jsxs("p", { id: "agents-token", hidden: n?.tokenRequired !== !0, children: [
          u("agents.tokenBeforeCommand"),
          " ",
          /* @__PURE__ */ s.jsx("code", { children: "assemblash token show" }),
          " ",
          u("agents.tokenBetweenCommands"),
          " ",
          /* @__PURE__ */ s.jsx("code", { children: "Authorization: Bearer <token>" }),
          u("agents.tokenAfterCommand")
        ] }),
        /* @__PURE__ */ s.jsx(fe, { id: "agents-blocks", gap: "md", children: c.map((l) => /* @__PURE__ */ s.jsxs(fe, { component: "section", className: "agent-block", "data-block": l.id, gap: "xs", children: [
          /* @__PURE__ */ s.jsxs(ao, { align: "center", justify: "between", gap: "md", my: "sm", children: [
            /* @__PURE__ */ s.jsx(id, { order: 3, size: "h4", m: 0, children: l.title }),
            /* @__PURE__ */ s.jsxs(
              te,
              {
                size: "xs",
                variant: "light",
                className: "agent-copy",
                onClick: () => {
                  wh(l.text).then(
                    () => i.current.say(u("agents.copied", { title: l.title })),
                    (d) => i.current.say(
                      u("agents.copyError", { error: String(d) }),
                      "error"
                    )
                  );
                },
                children: [
                  /* @__PURE__ */ s.jsx("i", { className: "ph ph-copy", "aria-hidden": "true" }),
                  " ",
                  u("agents.copyButton")
                ]
              }
            )
          ] }),
          /* @__PURE__ */ s.jsx(X, { component: "p", size: "xs", c: "dimmed", mb: "xs", children: l.hint }),
          /* @__PURE__ */ s.jsx("pre", { className: "agents-config", children: /* @__PURE__ */ s.jsx("code", { children: l.text }) })
        ] }, l.id)) }),
        /* @__PURE__ */ s.jsx(ao, { justify: "flex-end", gap: "md", mt: "lg", children: /* @__PURE__ */ s.jsx(te, { id: "agents-done", onClick: () => a(!1), children: u("common.done") }) })
      ]
    }
  );
}
function Qw(e) {
  const t = document.createElement("div");
  t.dataset.island = "agents", document.body.append(t);
  const n = { current: null };
  ze("agents", t, /* @__PURE__ */ s.jsx(Zw, { host: e, controller: n }));
  async function o() {
    try {
      const a = await ts();
      n.current?.(a);
    } catch (a) {
      const i = a instanceof Ue ? a.message : String(a);
      e.say(u("agents.openError", { error: i }), "error");
      return;
    }
  }
  async function r() {
    try {
      const i = xh(await ts()).find((c) => c.id === "json");
      await wh(i.text), e.say(u("agents.copied", { title: u("home.mcpConfig") }));
    } catch (a) {
      e.say(u("agents.copyError", { error: String(a) }), "error");
    }
  }
  return { open: o, copyConfig: r };
}
const jh = [
  { id: "png", label: "PNG", detail: "export.pngDetail", icon: "ph-image" },
  { id: "svg", label: "SVG", detail: "export.svgDetail", icon: "ph-file-svg" },
  { id: "pdf", label: "PDF", detail: "export.pdfDetail", icon: "ph-file-pdf" },
  { id: "jpeg", label: "JPEG", detail: "export.jpegDetail", icon: "ph-file-jpg" },
  { id: "webp", label: "WebP", detail: "export.webpDetail", icon: "ph-file-image" }
];
function e0(e) {
  return e === "jpeg" ? "jpg" : e;
}
const Ma = 90, Wa = "raster", Ua = "canvas", zd = 25.4 / 72, Ra = 0.1, t0 = [
  { id: "raster", label: "export.pdfModeRaster", detail: "export.pdfModeRasterDetail", icon: "ph-image" },
  { id: "vector", label: "export.pdfModeVector", detail: "export.pdfModeVectorDetail", icon: "ph-bezier-curve" }
], n0 = [
  { id: "canvas", label: "export.pageSizeCanvas", icon: "ph-frame-corners" },
  { id: "a4", label: "export.pageSizeA4", icon: "ph-file" },
  { id: "a3", label: "export.pageSizeA3", icon: "ph-files" },
  { id: "letter", label: "export.pageSizeLetter", icon: "ph-file-text" }
], o0 = {
  a4: [210, 297],
  a3: [297, 420],
  letter: [215.9, 279.4]
};
function Ai(e, t) {
  const n = e.canvas.width, o = e.canvas.height, r = n > o;
  if (t === "canvas") {
    const y = n * zd, x = o * zd;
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
  const [a, i] = o0[t], c = r ? i : a, l = r ? a : i;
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
  const d = Math.min(c / n, l / o), p = n * d, h = o * d, m = Math.max(0, (c - p) / 2), g = Math.max(0, (l - h) / 2), v = m >= Ra || g >= Ra;
  return {
    pageSize: t,
    pageWidthMm: c,
    pageHeightMm: l,
    artworkWidthMm: p,
    artworkHeightMm: h,
    padXMm: v && m >= Ra ? m : 0,
    padYMm: v && g >= Ra ? g : 0,
    hasPadding: v,
    landscape: r
  };
}
function r0(e) {
  return Math.round(e * 10) / 10;
}
const a0 = /^page\s+(\d+)(?:,\s*layer\s+([^:]+))?:\s*rasterized effect\s*\((.+)\)$/;
function s0(e) {
  if (!e || e.length === 0) return [];
  const t = [];
  for (const n of e) {
    if (n.code !== "pdfVectorFallback") continue;
    const o = a0.exec(n.message.trim()), r = o ? Number(o[1]) : null, a = o?.[2]?.trim() || null, i = n.layerId ?? a, c = o?.[3]?.trim() || null, l = n.project ?? null;
    t.push({ page: r, layerId: i, project: l, reason: c, message: n.message });
  }
  return t;
}
function Sh(e) {
  const t = e.canvas.bleed;
  return t ? [t.top, t.right, t.bottom, t.left].some((n) => typeof n == "number" && n > 0) : !1;
}
function i0(e, t) {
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
        pdfMode: e.pdfMode ?? Wa,
        pageSize: e.pageSize ?? Ua
      };
      return e.pageSet && (n.pages = e.pageSet), e.print && Sh(t) && (n.print = !0), n;
    }
  }
}
function c0(e, t, n, o) {
  if (e === "svg")
    return {
      url: Ag(t, Pe(n)),
      filename: `${o}.svg`
    };
  const r = e0(e);
  return { url: Ui(t, o, r), filename: `${o}.${r}` };
}
const Di = [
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
function wr(e, t) {
  const n = e.canvas.width, o = e.canvas.height, r = t.longEdge === null ? 1 : t.longEdge / Math.max(n, o);
  return {
    width: Math.max(1, Math.round(n * r)),
    height: Math.max(1, Math.round(o * r)),
    scale: r
  };
}
const l0 = {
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
function Fd(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function eo(e, t = "?") {
  return typeof e == "string" && e.length > 0 ? e : t;
}
function Ch(e) {
  const t = l0[e.code];
  if (t) return u(t);
  const n = Fd(e.details);
  switch (e.code) {
    case "pageSetNotFound":
      return u("refusals.pageSetNotFound", { set: eo(n.name) });
    case "pageSetMalformed":
      return u("refusals.pageSetMalformed", { set: eo(n.set) });
    case "pageSetMemberMissing": {
      const r = (Array.isArray(n.missing) ? n.missing : []).map((a) => eo(Fd(a).name)).join(", ");
      return u("refusals.pageSetMemberMissing", { set: eo(n.set), names: r || "?" });
    }
    case "pageSetLoop": {
      const o = Array.isArray(n.chain) ? n.chain.map((r) => eo(r)) : [];
      return u("refusals.pageSetLoop", { set: o[0] ?? "?", chain: o.join(" → ") || "?" });
    }
    case "pageSetDuplicatePage": {
      const o = (r) => typeof r == "number" ? String(r + 1) : "?";
      return u("refusals.pageSetDuplicatePage", {
        set: eo(n.set),
        project: eo(n.project),
        first: o(n.first),
        second: o(n.second)
      });
    }
    default:
      return null;
  }
}
const d0 = 0.5;
function jr(e, t = !1) {
  return {
    textAlign: "left",
    cursor: t ? "not-allowed" : "pointer",
    // A disabled choice must look disabled, not only act disabled (1.17.0).
    // The same factor applies in both themes: it dims the label and the box.
    opacity: t ? d0 : 1,
    ...e ? {
      backgroundColor: "var(--color-accent-soft)",
      color: "var(--color-ink)",
      borderColor: "var(--color-accent)",
      boxShadow: "inset 3px 0 var(--color-accent)"
    } : {}
  };
}
function u0(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function _d(e) {
  return e.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "assemblash-export";
}
function Bd(e) {
  return e < 1024 ? u("export.bytes", { count: xe(e) }) : e < 1024 * 1024 ? `${xe(Math.round(e / 102.4) / 10)} KB` : `${xe(Math.round(e / (1024 * 1024) * 10) / 10)} MB`;
}
function Ia(e) {
  return jh.find((t) => t.id === e)?.label ?? e.toUpperCase();
}
function p0(e) {
  return e instanceof Ue ? Ch(e) ?? `${e.message} (${e.code})` : u("errors.unexpected", { message: String(e) });
}
function gt(e) {
  return xe(r0(e));
}
function f0(e) {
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
function Sr(e) {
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
function h0({ layout: e, document: t }) {
  const i = e.pageWidthMm > 0 && e.pageHeightMm > 0 ? Math.min(44 / e.pageWidthMm, 36 / e.pageHeightMm) : 1, c = Math.max(4, e.pageWidthMm * i), l = Math.max(4, e.pageHeightMm * i), d = (52 - c) / 2, p = (44 - l) / 2, h = Math.max(2, e.artworkWidthMm * i), m = Math.max(2, e.artworkHeightMm * i), g = (52 - h) / 2, v = (44 - m) / 2, y = e.pageSize === "canvas" ? u("export.pagePreviewCanvasSize", {
    width: gt(e.pageWidthMm),
    height: gt(e.pageHeightMm),
    ptWidth: xe(t.canvas.width),
    ptHeight: xe(t.canvas.height)
  }) : u("export.pagePreviewSize", {
    width: gt(e.pageWidthMm),
    height: gt(e.pageHeightMm)
  }), x = e.hasPadding ? e.padYMm > 0 ? u("export.pagePreviewPadVertical", {
    width: gt(e.artworkWidthMm),
    height: gt(e.artworkHeightMm),
    pad: gt(e.padYMm)
  }) : u("export.pagePreviewPadHorizontal", {
    width: gt(e.artworkWidthMm),
    height: gt(e.artworkHeightMm),
    pad: gt(e.padXMm)
  }) : u("export.pagePreviewExact");
  return /* @__PURE__ */ s.jsx(Dt, { id: "export-page-preview", "data-has-padding": e.hasPadding ? "true" : "false", withBorder: !0, p: "xs", style: {
    backgroundColor: "var(--color-surface-subtle)",
    color: "var(--color-ink)",
    borderColor: "var(--color-line)"
  }, children: /* @__PURE__ */ s.jsxs(we, { gap: "sm", align: "center", wrap: "nowrap", children: [
    /* @__PURE__ */ s.jsxs("svg", { width: 52, height: 44, viewBox: "0 0 52 44", role: "img", "aria-label": u("export.pagePreviewAlt"), style: { flexShrink: 0 }, children: [
      /* @__PURE__ */ s.jsx("rect", { x: d, y: p, width: c, height: l, fill: "#ffffff", stroke: "var(--color-line-strong)", strokeWidth: 1, rx: 1 }),
      /* @__PURE__ */ s.jsx("rect", { x: g, y: v, width: h, height: m, fill: "var(--color-accent-soft)", stroke: "var(--color-accent)", strokeWidth: 1 })
    ] }),
    /* @__PURE__ */ s.jsxs(fe, { gap: 2, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ s.jsx(X, { id: "export-page-size-mm", size: "sm", fw: 600, children: y }),
      /* @__PURE__ */ s.jsx(X, { id: "export-page-padding", size: "xs", children: x })
    ] })
  ] }) });
}
function m0({ host: e, controller: t }) {
  const [n, o] = f.useState("png"), [r, a] = f.useState("8k"), [i, c] = f.useState(Ma), [l, d] = f.useState(!1), [p, h] = f.useState(!1), [m, g] = f.useState(Wa), [v, y] = f.useState(Ua), [x, w] = f.useState("assemblash-export"), [E, j] = f.useState(null), [C, T] = f.useState([]), [D, A] = f.useState(null), [k, I] = f.useState(!1), [P, z] = f.useState(!1), [L, F] = f.useState(null);
  Te();
  const _ = f.useRef(null), V = e.document(), M = e.pageSet(), N = n === "svg" || n === "pdf" && m === "vector", R = V ? Sh(V) : !1, $ = n === "pdf" && p && M !== null, H = Di.find((B) => B.id === r) ?? Di[0], K = n === "pdf" && V ? Ai(V, v) : null;
  function O() {
    _.current && URL.revokeObjectURL(_.current), _.current = null, F(null), A(null), j(null), T([]);
  }
  function Y() {
    const B = e.document();
    if (!B) return u("export.noProject");
    if ($ && M)
      return m === "vector" ? u("export.pageSetVectorSummary", { count: xe(M.count), set: M.set }) : u("export.pageSetSummary", { count: xe(M.count), set: M.set });
    const pe = N ? { width: B.canvas.width, height: B.canvas.height } : wr(B, H), Z = `${xe(pe.width)} × ${xe(pe.height)}`;
    if (n === "svg") return `${Z} ${u("export.svgSummary")}`;
    if (n === "png") return `${Z} ${u("export.pngSummary")}`;
    if (n === "pdf") {
      const W = Ai(B, v), le = gt(W.pageWidthMm), ue = gt(W.pageHeightMm);
      return m === "vector" ? u("export.vectorPdfSummary", { width: le, height: ue }) : u("export.rasterPdfSummary", { pixels: Z, width: le, height: ue });
    }
    return `${Z} ${u("export.rasterSummary", { format: Ia(n) })}`;
  }
  f.useEffect(() => {
    const B = () => {
      const pe = e.document(), Z = e.project();
      if (!pe || !Z) {
        e.say(u("export.projectRequired"), "error");
        return;
      }
      O(), w(_d(pe.name ?? Z)), o("png"), a("8k"), c(Ma), d(!1), h(!1), g(Wa), y(Ua), z(!0);
    };
    return t.current = B, window.addEventListener("assemblash:export-open", B), () => {
      window.removeEventListener("assemblash:export-open", B), t.current = null, _.current && URL.revokeObjectURL(_.current);
    };
  }, [t, e]);
  function Q(B) {
    B !== n && (O(), o(B), B === "pdf" && a("original"));
  }
  async function ae(B) {
    if (B.preventDefault(), !B.currentTarget.reportValidity()) return;
    const pe = e.project(), Z = e.document();
    if (!pe || !Z) return;
    const W = n, ue = W === "svg" || W === "pdf" && m === "vector" ? { width: Z.canvas.width, height: Z.canvas.height, scale: 1 } : wr(Z, H), Se = _d(x);
    w(Se);
    const ee = c0(W, pe, Z, Se), U = i0({
      format: W,
      quality: i,
      print: l,
      pageSet: $ && M ? M.set : null,
      pdfMode: m,
      pageSize: v
    }, Z), q = Ia(W);
    await e.guard(u("export.openButton"), async () => {
      O(), I(!0);
      try {
        const G = W === "svg" ? { width: ue.width, height: ue.height, bytes: 0, pages: void 0, warnings: void 0 } : await Dg(pe, Se, ue.scale, U), de = await na(ee.url);
        _.current = URL.createObjectURL(de), F({ url: _.current, filename: ee.filename }), T(s0(G.warnings));
        const Ee = W === "svg" ? de.size : G.bytes;
        G.pages !== void 0 ? (A(u("export.readyPages", { format: q, pages: xe(G.pages), size: Bd(Ee) })), e.say(u("export.exportedPages", { pages: xe(G.pages), format: q }))) : (A(`${xe(G.width)} × ${xe(G.height)} ${u("export.ready", { format: q, size: Bd(Ee) })}`), e.say(u("export.exported", { width: xe(G.width), height: xe(G.height), format: q })));
      } catch (G) {
        throw j({ code: G instanceof Ue ? G.code : "unexpected", text: p0(G) }), G;
      } finally {
        I(!1);
      }
    });
  }
  const se = k ? $ && M ? m === "vector" ? u("export.pageSetVectorSummary", { count: xe(M.count), set: M.set }) : u("export.pageSetSummary", { count: xe(M.count), set: M.set }) : u("export.renderingSize", {
    width: xe(N || !V ? V?.canvas.width ?? 0 : wr(V, H).width),
    height: xe(N || !V ? V?.canvas.height ?? 0 : wr(V, H).height)
  }) : D ?? (E ? "" : Y()), ce = () => {
    z(!1), O();
  };
  return /* @__PURE__ */ s.jsx(Qe, { id: "export-dialog", "data-state": P ? "open" : "closed", opened: P, onClose: ce, title: null, withCloseButton: !1, centered: !0, size: "lg", withinPortal: !1, keepMounted: !0, children: /* @__PURE__ */ s.jsx("div", { className: "export-mantine-root", children: /* @__PURE__ */ s.jsx("form", { id: "export-form", onSubmit: (B) => {
    ae(B);
  }, children: /* @__PURE__ */ s.jsxs(fe, { gap: "md", children: [
    /* @__PURE__ */ s.jsxs(we, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ s.jsxs("div", { children: [
        /* @__PURE__ */ s.jsx(X, { size: "xs", c: "dimmed", children: u("export.eyebrow") }),
        /* @__PURE__ */ s.jsx(X, { component: "h2", fw: 700, size: "lg", children: u("export.title") })
      ] }),
      /* @__PURE__ */ s.jsx(te, { type: "button", variant: "subtle", "aria-label": u("common.close"), onClick: ce, children: "×" })
    ] }),
    /* @__PURE__ */ s.jsxs(fe, { gap: "xs", children: [
      /* @__PURE__ */ s.jsxs(we, { gap: "xs", role: "group", "aria-label": u("export.presets"), id: "export-presets", children: [
        /* @__PURE__ */ s.jsx(X, { size: "xs", c: "dimmed", children: u("export.presets") }),
        [
          ["png", "original", u("export.original")],
          ["jpeg", "2k", "2K"],
          ["png", "4k", "4K"],
          ["pdf", "original", u("export.original")]
        ].map(([B, pe, Z]) => /* @__PURE__ */ s.jsxs(
          te,
          {
            "data-preset": B + "-" + pe,
            type: "button",
            size: "compact-xs",
            disabled: k,
            variant: "light",
            onClick: () => {
              Q(B), a(pe), c(Ma), d(!1), h(!1), g(Wa), y(Ua), O();
            },
            children: [
              Ia(B),
              " · ",
              Z
            ]
          },
          B + pe
        ))
      ] }),
      /* @__PURE__ */ s.jsx(X, { fw: 600, children: u("export.format") }),
      /* @__PURE__ */ s.jsx(gn, { id: "export-formats", role: "radiogroup", "aria-label": u("export.format"), cols: { base: 2, xs: 3 }, spacing: "xs", onKeyDown: Sr, children: jh.map((B) => /* @__PURE__ */ s.jsx(Dt, { component: "button", type: "button", "data-format": B.id, role: "radio", "aria-checked": n === B.id, withBorder: !0, p: "sm", style: jr(n === B.id), onClick: () => Q(B.id), children: /* @__PURE__ */ s.jsxs(fe, { gap: 4, children: [
        /* @__PURE__ */ s.jsxs(we, { gap: "xs", children: [
          /* @__PURE__ */ s.jsx("i", { className: `ph ${B.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ s.jsx("b", { children: B.label })
        ] }),
        /* @__PURE__ */ s.jsx(X, { size: "sm", children: u(B.detail) })
      ] }) }, B.id)) })
    ] }),
    n === "pdf" ? /* @__PURE__ */ s.jsxs(fe, { gap: "xs", children: [
      /* @__PURE__ */ s.jsx(X, { fw: 600, children: u("export.pdfMode") }),
      /* @__PURE__ */ s.jsx(gn, { id: "export-pdf-mode", role: "radiogroup", "aria-label": u("export.pdfMode"), cols: 2, spacing: "xs", onKeyDown: Sr, children: t0.map((B) => /* @__PURE__ */ s.jsx(Dt, { component: "button", type: "button", "data-pdf-mode": B.id, role: "radio", "aria-checked": m === B.id, withBorder: !0, p: "sm", style: jr(m === B.id), onClick: () => {
        O(), g(B.id);
      }, children: /* @__PURE__ */ s.jsxs(fe, { gap: 4, children: [
        /* @__PURE__ */ s.jsxs(we, { gap: "xs", children: [
          /* @__PURE__ */ s.jsx("i", { className: `ph ${B.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ s.jsx("b", { children: u(B.label) })
        ] }),
        /* @__PURE__ */ s.jsx(X, { size: "sm", children: u(B.detail) })
      ] }) }, B.id)) })
    ] }) : null,
    n === "pdf" ? /* @__PURE__ */ s.jsxs(fe, { gap: "xs", children: [
      /* @__PURE__ */ s.jsx(X, { fw: 600, children: u("export.pageSize") }),
      /* @__PURE__ */ s.jsx(gn, { id: "export-page-size", role: "radiogroup", "aria-label": u("export.pageSize"), cols: { base: 2, xs: 4 }, spacing: "xs", onKeyDown: Sr, children: n0.map((B) => {
        const pe = V ? Ai(V, B.id) : null;
        return /* @__PURE__ */ s.jsx(Dt, { component: "button", type: "button", "data-page-size": B.id, role: "radio", "aria-checked": v === B.id, withBorder: !0, p: "sm", style: jr(v === B.id), onClick: () => {
          O(), y(B.id);
        }, children: /* @__PURE__ */ s.jsxs(fe, { gap: 4, children: [
          /* @__PURE__ */ s.jsxs(we, { gap: "xs", wrap: "nowrap", children: [
            /* @__PURE__ */ s.jsx("i", { className: `ph ${B.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ s.jsx("b", { children: u(B.label) })
          ] }),
          /* @__PURE__ */ s.jsx(X, { size: "xs", children: pe ? u("export.pageSizeMm", { width: gt(pe.pageWidthMm), height: gt(pe.pageHeightMm) }) : "" })
        ] }) }, B.id);
      }) }),
      K && V ? /* @__PURE__ */ s.jsx(h0, { layout: K, document: V }) : null
    ] }) : null,
    n === "pdf" && M ? /* @__PURE__ */ s.jsxs(fe, { gap: "xs", children: [
      /* @__PURE__ */ s.jsx(X, { fw: 600, children: u("export.pages") }),
      /* @__PURE__ */ s.jsx(we, { id: "export-pages", role: "radiogroup", "aria-label": u("export.pages"), grow: !0, onKeyDown: Sr, children: [["this", u("export.pagesThis")], ["set", u("export.pagesSet", { count: xe(M.count), set: M.set })]].map(([B, pe]) => {
        const Z = B === "set" === p;
        return /* @__PURE__ */ s.jsx(Dt, { component: "button", type: "button", "data-pages": B, role: "radio", "aria-checked": Z, withBorder: !0, p: "sm", style: jr(Z), onClick: () => {
          O(), h(B === "set");
        }, children: /* @__PURE__ */ s.jsxs(we, { gap: "xs", children: [
          /* @__PURE__ */ s.jsx("i", { className: `ph ${B === "set" ? "ph-files" : "ph-file"}`, "aria-hidden": "true" }),
          /* @__PURE__ */ s.jsx("b", { children: pe })
        ] }) }, B);
      }) })
    ] }) : null,
    /* @__PURE__ */ s.jsxs(fe, { id: "export-resolution-row", "aria-disabled": N, gap: "xs", children: [
      /* @__PURE__ */ s.jsx(X, { fw: 600, children: u("export.resolution") }),
      /* @__PURE__ */ s.jsx(we, { id: "export-options", role: "radiogroup", "aria-label": u("export.resolution"), "aria-disabled": N, grow: !0, onKeyDown: Sr, children: Di.map((B) => {
        const pe = V ? wr(V, B) : null;
        return /* @__PURE__ */ s.jsx(Dt, { component: "button", type: "button", "data-resolution": B.id, disabled: N, role: "radio", "aria-checked": r === B.id && !N, withBorder: !0, p: "sm", style: jr(r === B.id && !N, N), onClick: () => {
          a(B.id), O();
        }, children: /* @__PURE__ */ s.jsxs(fe, { gap: 4, children: [
          /* @__PURE__ */ s.jsxs(we, { gap: "xs", children: [
            /* @__PURE__ */ s.jsx("i", { className: `ph ${B.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ s.jsx("b", { children: B.id === "original" ? u("export.original") : B.id === "8k" ? u("export.resolution8k") : B.label })
          ] }),
          /* @__PURE__ */ s.jsx(X, { size: "sm", children: pe ? `${xe(pe.width)} × ${xe(pe.height)}` : u(B.id === "original" ? "export.documentSize" : `export.longEdge${B.id}`) })
        ] }) }, B.id);
      }) })
    ] }),
    n === "jpeg" ? /* @__PURE__ */ s.jsx(er, { id: "export-quality", label: u("export.quality"), description: u("export.qualityHint"), value: i, min: 1, max: 100, step: 1, clampBehavior: "strict", allowDecimal: !1, required: !0, onChange: (B) => {
      O(), c(typeof B == "number" ? B : Number(B) || Ma);
    } }) : null,
    n === "pdf" && R ? /* @__PURE__ */ s.jsx(rn, { id: "export-print", label: u("export.print"), description: u("export.printHint"), checked: l, onChange: (B) => {
      O(), d(B.currentTarget.checked);
    } }) : null,
    /* @__PURE__ */ s.jsx(We, { id: "export-name", label: u("export.fileName"), value: x, onChange: (B) => w(B.currentTarget.value), pattern: "[A-Za-z0-9_-]+", maxLength: 60, required: !0 }),
    /* @__PURE__ */ s.jsx(X, { id: "export-summary", "aria-live": "polite", fw: 500, children: se }),
    C.length > 0 ? /* @__PURE__ */ s.jsx(Dt, { id: "export-warnings", role: "status", "aria-label": u("export.warningsLabel"), withBorder: !0, p: "sm", style: {
      backgroundColor: "var(--color-surface-subtle)",
      color: "var(--color-ink)",
      borderColor: "var(--color-line)",
      borderLeft: "3px solid var(--color-accent)"
    }, children: /* @__PURE__ */ s.jsxs(fe, { gap: 6, children: [
      /* @__PURE__ */ s.jsxs(we, { gap: "xs", wrap: "nowrap", children: [
        /* @__PURE__ */ s.jsx("i", { className: "ph ph-warning", "aria-hidden": "true", style: { color: "var(--color-accent)" } }),
        /* @__PURE__ */ s.jsx(X, { size: "sm", fw: 600, children: it("export.vectorFallbackHeading", C.length) })
      ] }),
      /* @__PURE__ */ s.jsx("ul", { style: { margin: 0, paddingLeft: "1.25rem", fontSize: "var(--text-sm)" }, children: C.map((B, pe) => /* @__PURE__ */ s.jsx(
        "li",
        {
          "data-warning-code": "pdfVectorFallback",
          "data-warning-page": B.page ?? "",
          "data-warning-layer": B.layerId ?? "",
          "data-warning-project": B.project ?? "",
          children: f0(B)
        },
        `${B.page ?? ""}-${B.project ?? ""}-${B.layerId ?? ""}-${pe}`
      )) })
    ] }) }) : null,
    E ? /* @__PURE__ */ s.jsx(X, { id: "export-error", role: "alert", c: "red", fw: 500, "data-error-code": E.code, children: E.text }) : null,
    /* @__PURE__ */ s.jsxs(we, { justify: "flex-end", children: [
      /* @__PURE__ */ s.jsxs(te, { id: "export-download", component: "a", href: L?.url ?? "#", download: L?.filename, hidden: !L, variant: "default", children: [
        /* @__PURE__ */ s.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
        " ",
        u("common.download")
      ] }),
      /* @__PURE__ */ s.jsx(te, { id: "export-cancel", type: "button", variant: "default", onClick: ce, children: u("common.cancel") }),
      /* @__PURE__ */ s.jsxs(te, { id: "export-confirm", type: "submit", loading: k, value: "default", children: [
        /* @__PURE__ */ s.jsx("i", { className: `ph ${k ? "ph-circle-notch" : "ph-export"}`, "aria-hidden": "true" }),
        " ",
        k ? u("export.rendering") : u("export.confirm", { format: Ia(n) })
      ] })
    ] })
  ] }) }) }) });
}
function g0(e) {
  const t = u0("export-dialog-mount"), n = { current: null };
  return ze("export", t, /* @__PURE__ */ s.jsx(m0, { host: e, controller: n })), { open: () => {
    n.current ? n.current() : queueMicrotask(() => n.current?.());
  } };
}
function Vd(e, t, n) {
  const o = n * Math.PI / 180, r = Math.sin(o), a = Math.cos(o);
  return { x: e * a - t * r, y: e * r + t * a };
}
function ds(e) {
  const t = e.rotation * Math.PI / 180, n = Math.abs(Math.sin(t)), o = Math.abs(Math.cos(t)), r = e.width * o + e.height * n, a = e.width * n + e.height * o, i = e.x + e.width / 2, c = e.y + e.height / 2;
  return {
    x: i - r / 2,
    y: c - a / 2,
    width: r,
    height: a
  };
}
function jl(e) {
  if (e.length === 0) return { x: 0, y: 0, width: 0, height: 0 };
  const t = e.map(ds), n = Math.min(...t.map((i) => i.x)), o = Math.min(...t.map((i) => i.y)), r = Math.max(...t.map((i) => i.x + i.width)), a = Math.max(...t.map((i) => i.y + i.height));
  return { x: n, y: o, width: r - n, height: a - o };
}
function kh(e, t) {
  const n = e.width ?? 0, o = e.height ?? 0;
  if (!(n > 0) || !(o > 0)) return { width: 300, height: 200 };
  const r = Math.min(t.width / n, t.height / o, 1);
  return {
    width: Math.max(1, Math.round(n * r)),
    height: Math.max(1, Math.round(o * r))
  };
}
function Eh(e, t, n, o = !1) {
  const r = n.width / (o ? t.width : Math.max(1, t.width)), a = n.height / (o ? t.height : Math.max(1, t.height)), i = n.x + (e.x + e.width / 2 - t.x) * r, c = n.y + (e.y + e.height / 2 - t.y) * a, l = o ? e.width * r : Math.max(1, e.width * r), d = o ? e.height * a : Math.max(1, e.height * a);
  return {
    x: i - l / 2,
    y: c - d / 2,
    width: l,
    height: d
  };
}
function Li(e) {
  const t = new DataView(new ArrayBuffer(8));
  return t.setFloat64(0, e), t.setBigUint64(0, t.getBigUint64(0) + 1n), t.getFloat64(0);
}
function v0(e, t, n, o, r, a, i = [e]) {
  if (![e.x, e.y, e.width, e.height, t, o, r].every(Number.isFinite)) return null;
  const c = n.includes("e") ? 1 : n.includes("w") ? -1 : 0, l = n.includes("s") ? 1 : n.includes("n") ? -1 : 0, d = Vd(o, r, -t), p = c * d.x * (a.centre ? 2 : 1), h = l * d.y * (a.centre ? 2 : 1);
  if (p === 0 && h === 0) return { ...e };
  if (!(e.width > 0 && e.height > 0) || i.length === 0 || i.some((k) => !Number.isFinite(k.width) || !Number.isFinite(k.height) || k.width <= 0 || k.height <= 0)) return null;
  const m = 1 + p / e.width, g = 1 + h / e.height;
  if (![m, g].every(Number.isFinite)) return null;
  const v = Math.max(...i.map((k) => Math.min(1, k.width) / k.width)), y = Math.max(...i.map((k) => Math.min(1, k.height) / k.height));
  let x, w;
  if (a.ratio) {
    const k = c && l ? Math.abs(m - 1) >= Math.abs(g - 1) ? m : g : c ? m : g;
    x = w = Math.max(k, v, y);
  } else
    x = c ? Math.max(m, v) : 1, w = l ? Math.max(g, y) : 1;
  for (let k = 0; k < 4; k += 1) {
    const I = i.some((z) => z.width * x < Math.min(1, z.width)), P = i.some((z) => z.height * w < Math.min(1, z.height));
    if (!I && !P) break;
    a.ratio ? x = w = Li(x) : (I && (x = Li(x)), P && (w = Li(w)));
  }
  if (x === 1 && w === 1) return { ...e };
  const E = e.width * x, j = e.height * w, C = Vd(
    a.centre ? 0 : c * (E - e.width) / 2,
    a.centre ? 0 : l * (j - e.height) / 2,
    t
  ), T = {
    x: e.x + e.width / 2 + C.x - E / 2,
    y: e.y + e.height / 2 + C.y - j / 2,
    width: E,
    height: j
  };
  if (t === 0 && (T.x = a.centre || c === 0 ? e.x + (e.width - E) / 2 : c > 0 ? e.x : e.x + e.width - E, T.y = a.centre || l === 0 ? e.y + (e.height - j) / 2 : l > 0 ? e.y : e.y + e.height - j), !Object.values(T).every(Number.isFinite) || E <= 0 || j <= 0) return null;
  const D = T.width / e.width, A = T.height / e.height;
  return i.some((k) => {
    const I = k.width * D, P = k.height * A;
    return !Number.isFinite(I) || !Number.isFinite(P) || I < Math.min(1, k.width) || P < Math.min(1, k.height);
  }) ? null : T;
}
function b0(e, t) {
  const n = new Set(t), o = (e.layers ?? []).filter((i) => i.visible !== !1), r = o.findIndex((i) => n.has(i.id));
  if (r < 0 || o.slice(r).some((i) => !n.has(i.id))) return null;
  const a = o.slice(r);
  if (a.length !== n.size || a.some((i) => i.clip || (i.effects?.length ?? 0) > 0 || i.blendMode !== void 0 && i.blendMode !== "normal")) return null;
  for (const i of a) {
    if (i.type === "text")
      return null;
    if (i.type === "image") {
      if (i.fit !== "fill") return null;
    } else if (i.type === "shape") {
      const c = i.shape;
      if (i.stroke || typeof i.fill != "string" || typeof c != "object" || c === null || !("kind" in c) || c.kind !== "rect" || "cornerRadius" in c && c.cornerRadius !== 0) return null;
    } else return null;
  }
  return a;
}
function y0(e, t, n) {
  const o = (e.transform.rotation ?? 0) * Math.PI / 180, r = Math.cos(o), a = Math.sin(o), i = e.transform.flipHorizontal ? -1 : 1, c = e.transform.flipVertical ? -1 : 1, l = (n.width - t.width) / 2, d = (n.height - t.height) / 2, p = n.x - t.x, h = n.y - t.y;
  if (e.type === "text" || e.type === "group") {
    const C = r * i * l - a * c * d, T = a * i * l + r * c * d, D = e.type === "group" && (i < 0 || c < 0), A = [1, 0, 0, 1, p + (D ? 0 : l) - C, h + (D ? 0 : d) - T];
    return A.every(Number.isFinite) ? A : null;
  }
  const m = n.width / t.width, g = n.height / t.height, v = r * r * m + a * a * g, y = r * a * (m - g), x = a * a * m + r * r * g, w = t.x + t.width / 2, E = t.y + t.height / 2, j = [v, y, y, x, n.x + n.width / 2 - v * w - y * E, n.y + n.height / 2 - y * w - x * E];
  return j.every(Number.isFinite) ? j : null;
}
class Nh {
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
        const a = this.waiting;
        this.waiting = null, a && this.start(a.key, a.run);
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
    let a;
    try {
      a = n(o.signal);
    } catch (i) {
      a = Promise.reject(i);
    }
    r.done = a.then(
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
function x0(e, t, n, o) {
  let r = null;
  const a = (i) => i === e || i === t;
  return e.addEventListener("pointerdown", (i) => {
    if (r) {
      r();
      return;
    }
    if (!a(i.target) || i.button !== 0 || !i.isPrimary || !n()) return;
    i.preventDefault();
    const c = i.target === t, l = t.getBoundingClientRect(), d = { x: i.clientX, y: i.clientY }, p = new AbortController(), h = { signal: p.signal };
    let m;
    const g = () => {
      p.abort(), m?.remove(), r = null;
    };
    r = g;
    const v = (x) => Math.hypot(x.clientX - d.x, x.clientY - d.y) > 3, y = (x) => {
      const w = Math.min(l.right, Math.max(l.left, x.clientX)), E = Math.min(l.bottom, Math.max(l.top, x.clientY));
      return {
        left: Math.min(d.x, w),
        top: Math.min(d.y, E),
        right: Math.max(d.x, w),
        bottom: Math.max(d.y, E)
      };
    };
    window.addEventListener("pointermove", (x) => {
      if (x.pointerId !== i.pointerId || !m && !v(x)) return;
      if (!c || !n()) return g();
      m || (m = document.createElement("div"), m.className = "selection-marquee", t.append(m));
      const w = y(x);
      m.style.left = `${100 * (w.left - l.left) / l.width}%`, m.style.top = `${100 * (w.top - l.top) / l.height}%`, m.style.width = `${100 * (w.right - w.left) / l.width}%`, m.style.height = `${100 * (w.bottom - w.top) / l.height}%`;
    }, h), window.addEventListener("pointerup", (x) => {
      if (x.pointerId !== i.pointerId || (g(), x.button !== 0 || !n())) return;
      if (!m && !v(x)) {
        a(document.elementFromPoint(x.clientX, x.clientY)) && o([], !1);
        return;
      }
      if (!c) return;
      const w = y(x), E = [...t.querySelectorAll(".layer-hitbox")].filter((j) => {
        const C = j.getBoundingClientRect();
        return C.right >= w.left && C.left <= w.right && C.bottom >= w.top && C.top <= w.bottom;
      }).map((j) => j.dataset.id).filter((j) => !!j);
      o(E, i.shiftKey);
    }, h), window.addEventListener("pointercancel", g, h), window.addEventListener("blur", g, h), window.addEventListener("wheel", g, { ...h, capture: !0, passive: !0 }), window.addEventListener("pointerdown", g, { ...h, capture: !0 });
  }), () => r?.();
}
const Oi = ["context.duplicate", "context.lock", "context.unlock", "context.bringForward", "context.sendBackward", "context.delete"];
function w0({ commands: e, protectedLayer: t }) {
  return Te(), /* @__PURE__ */ s.jsx("div", { role: "group", "aria-label": u("editor.selectionTools"), className: "selection-tools float-surface", children: e.map((n) => {
    const o = t && (n.key === "context.lock" || n.key === "context.unlock"), r = u(o ? "layers.protectedMark" : n.key);
    return /* @__PURE__ */ s.jsx(yo, { label: r, openDelay: 350, withArrow: !0, children: /* @__PURE__ */ s.jsx(
      nn,
      {
        size: 30,
        variant: "subtle",
        color: n.key === "context.delete" ? "red" : "gray",
        "aria-label": r,
        "data-selection-action": n.key,
        disabled: n.disabled,
        onClick: () => n.run(),
        children: /* @__PURE__ */ s.jsx("i", { className: `ph ${o ? "ph-shield-check" : n.icon}`, "aria-hidden": "true" })
      }
    ) }, n.key);
  }) });
}
function j0(e, t, n) {
  let o = 0;
  const r = () => {
    o = 0;
    const c = t.querySelector(".handle-box")?.getBoundingClientRect(), l = e.firstElementChild;
    if (!c || !l) {
      e.hidden = !0;
      return;
    }
    e.hidden = !1;
    const d = t.getBoundingClientRect(), p = n(), h = d.left + p.left, m = d.left + t.clientWidth - p.right, g = d.top + p.top, v = d.top + t.clientHeight - p.bottom, { width: y, height: x } = l.getBoundingClientRect(), w = c.top - x - 46, E = c.bottom + 14, j = w >= g ? w : E;
    if (c.right <= h || c.left >= m || c.bottom <= g || c.top >= v || y > m - h || j + x > v) {
      e.hidden = !0;
      return;
    }
    const C = Math.max(h, Math.min(m - y, (c.left + c.right - y) / 2));
    e.style.left = `${Math.round(C - d.left)}px`, e.style.top = `${Math.round(j - d.top)}px`;
  }, a = () => {
    !o && e.firstElementChild && (o = requestAnimationFrame(r));
  };
  t.addEventListener("scroll", a, { passive: !0 }), window.addEventListener("resize", a);
  let i;
  return {
    reposition: a,
    set(c, l) {
      if (!c.length) {
        e.hidden = !0, i?.(), i = void 0;
        return;
      }
      const d = c.filter((p) => p.kind === "item" && Oi.includes(p.key));
      d.sort((p, h) => Oi.indexOf(p.key) - Oi.indexOf(h.key)), i = ze("selection-tools", e, /* @__PURE__ */ s.jsx(w0, { commands: d, protectedLayer: l })), o || (o = requestAnimationFrame(r));
    }
  };
}
const S0 = 0.1, C0 = 8, k0 = [0.125, 0.1768, 0.25, 0.3536, 0.5, 0.7071, 1], E0 = 2048, N0 = 4096, P0 = 32;
function us(e) {
  return Number.isFinite(e) ? Math.min(C0, Math.max(S0, e)) : 1;
}
function T0(e, t, n = E0) {
  const o = Math.max(e.width, e.height), r = k0, a = Number.isFinite(t) && t > 0 ? Math.min(1, t) : 1;
  let i = r.find((c) => c >= a - 1e-9) ?? 1;
  if (Number.isFinite(o) && o > 0 && o * i > n) {
    const c = r.filter((l) => o * l <= n);
    i = c.length > 0 ? c[c.length - 1] : Math.max(1e-4, Math.floor(n / o * 1e4) / 1e4);
  }
  return i;
}
function M0(e, t) {
  return Number.isFinite(t) && t > e * 1.001;
}
function R0(e, t, n) {
  if (t.width <= 0 || t.height <= 0) return null;
  const o = Math.max(t.left, n.left), r = Math.max(t.top, n.top), a = Math.min(t.left + t.width, n.left + n.width), i = Math.min(t.top + t.height, n.top + n.height);
  if (a <= o || i <= r) return null;
  const c = e.width / t.width, l = e.height / t.height;
  return {
    x: (o - t.left) * c,
    y: (r - t.top) * l,
    width: (a - o) * c,
    height: (i - r) * l
  };
}
function I0(e, t, n, o = 0, r = N0) {
  if (![e.width, e.height, t.x, t.y, t.width, t.height, n].every(Number.isFinite) || e.width <= 0 || e.height <= 0 || t.width <= 0 || t.height <= 0 || n <= 0) return null;
  let a = Math.fround(Math.min(n, P0));
  const i = Math.min(e.width, t.x + t.width) - Math.max(0, t.x), c = Math.min(e.height, t.y + t.height) - Math.max(0, t.y);
  if (i <= 0 || c <= 0) return null;
  const l = Math.max(i, c) * a;
  if (l > r - 2 && (a = Math.fround(a * ((r - 2) / l))), !(a > 0)) return null;
  const d = (y, x, w) => {
    const E = Math.floor(w * a + 1e-9);
    if (E < 1) return null;
    const j = Math.min(E, Math.max(0, Math.floor(y * a + 1e-9))), C = Math.min(E, Math.max(0, Math.ceil((y + x) * a - 1e-9)));
    if (C <= j) return null;
    const T = Math.max(0, Math.floor((r - (C - j)) / 2)), D = Math.max(0, Math.min(Math.round(o), T));
    return { from: Math.max(0, j - D), to: Math.min(E, C + D) };
  }, p = d(t.x, t.width, e.width), h = d(t.y, t.height, e.height);
  if (!p || !h) return null;
  const m = (y, x, w) => {
    const E = y / a;
    let j = (x - y) / a;
    for (let C = 0; C < 8 && E + j > w; C += 1) j *= 1 - 2 ** -52;
    return E + j > w && (j = Math.max(0, w - E) * (1 - 2 ** -40)), { start: E, length: j };
  }, g = m(p.from, p.to, e.width), v = m(h.from, h.to, e.height);
  return g.length <= 0 || v.length <= 0 ? null : {
    x: g.start,
    y: v.start,
    w: g.length,
    h: v.length,
    scale: a,
    pixels: {
      x: p.from,
      y: h.from,
      width: p.to - p.from,
      height: h.to - h.from
    }
  };
}
function A0(e, t, n, o = 0) {
  const r = Math.max(0, t.x), a = Math.max(0, t.y), i = Math.min(n.width, t.x + t.width), c = Math.min(n.height, t.y + t.height);
  return e.x <= r + o && e.y <= a + o && e.x + e.w >= i - o && e.y + e.h >= c - o;
}
function Sl(e, t) {
  const n = e.width >= e.height, o = n ? e.width : e.height, r = Math.max(1, Math.round(o * t)), a = r / o;
  return {
    width: n ? r : e.width * a,
    height: n ? e.height * a : r,
    scale: a
  };
}
function Ph(e, t, n, o) {
  const r = Number.isFinite(o) && o > 0 ? o : 1, a = (d) => Math.floor(d * r + 1e-6) / r, i = (d, p, h, m) => {
    const g = Math.max(0, p - h - m), v = Math.max(0, g - Math.max(0, Math.min(n, g / 2))), y = d + h;
    return { before: Math.max(0, a(y + v) - y), after: a(v) };
  }, c = i(e.left, e.width, t.left, t.right), l = i(e.top, e.height, t.top, t.bottom);
  return { left: c.before, right: c.after, top: l.before, bottom: l.after };
}
function D0(e, t, n, o) {
  const r = (a, i, c, l, d) => {
    const p = a + l;
    return { min: Math.min(p, a + i - d - c), max: p };
  };
  return {
    left: r(e.left, e.width, t.width, n.left + o.left, n.right + o.right),
    top: r(e.top, e.height, t.height, n.top + o.top, n.bottom + o.bottom)
  };
}
function L0(e) {
  if (typeof e != "string") return !1;
  const t = /^v?(\d+)\.(\d+)\.(\d+)(?![\d.])/.exec(e.trim());
  if (!t) return !1;
  const [n, o, r] = [Number(t[1]), Number(t[2]), Number(t[3])];
  return n !== 1 ? n > 1 : o !== 16 ? o > 16 : r >= 1;
}
function O0(e) {
  const t = [137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82];
  if (e.length < 24 || t.some((o, r) => e[r] !== o)) return null;
  const n = (o) => (e[o] << 24 | e[o + 1] << 16 | e[o + 2] << 8 | e[o + 3]) >>> 0;
  return { width: n(16), height: n(20) };
}
function Hd(e, t) {
  return Math.abs(e.width - t.width) <= 1 && Math.abs(e.height - t.height) <= 1;
}
const $0 = "Aa Bb 0123", Ro = /* @__PURE__ */ new Map(), rc = /* @__PURE__ */ new WeakMap(), ac = /* @__PURE__ */ new WeakSet();
function z0(e) {
  let t = Ro.get(e);
  if (!t && (t = na(e).catch((n) => {
    throw Ro.delete(e), n;
  }), Ro.set(e, t), Ro.size > 64)) {
    const n = Ro.keys().next().value;
    n && Ro.delete(n);
  }
  return t;
}
function sc(e) {
  for (const t of e.querySelectorAll("img[data-font-specimen]")) {
    const n = rc.get(t);
    n && URL.revokeObjectURL(n), rc.delete(t), ac.add(t), t.removeAttribute("src");
  }
}
function F0(e, t, n) {
  const o = window.document.createElement("span");
  o.className = "font-specimen";
  const r = window.document.createElement("img");
  r.className = "font-specimen-image", r.dataset.fontSpecimen = "", r.alt = "", r.setAttribute("aria-hidden", "true");
  const a = window.document.createElement("span");
  a.className = "font-specimen-status", a.hidden = !0, o.append(r, a), e.append(o), z0(t).then((i) => {
    if (!r.isConnected || ac.has(r)) return;
    const c = URL.createObjectURL(i);
    rc.set(r, c), r.src = c, a.hidden = !0;
  }).catch(() => {
    !r.isConnected || ac.has(r) || (a.textContent = u(n), a.hidden = !1);
  });
}
function _0(e) {
  return e.find((t) => t.weight === 400 && t.style === "normal") ?? e.find((t) => t.style === "normal") ?? e[0] ?? null;
}
function Th(e, t, n = $0) {
  F0(e, Ki(t, n), "fonts.previewUnavailable");
}
function Mh(e, t) {
  return t.filter((n) => n.family === e).sort((n, o) => n.weight - o.weight);
}
let B0 = 0;
function V0({ host: e, value: t, disabled: n, label: o, onCommit: r }) {
  const a = f.useMemo(() => ({ initialFamily: t, initialDisabled: n }), []);
  return f.useEffect(() => {
    a.setFamily?.(t), a.setDisabled?.(n);
  }, [a, t, n]), a.label = o, /* @__PURE__ */ s.jsx("span", { className: "font-selector", children: /* @__PURE__ */ s.jsx(Rh, { host: e, actions: a, onCommit: r }) });
}
let H0 = 0;
function q0(e, t) {
  const n = e.trim().toLowerCase();
  return n ? t.families.find((o) => o.toLowerCase() === n) ?? null : null;
}
function W0({
  family: e,
  face: t,
  active: n,
  selected: o,
  id: r,
  onMouseDown: a
}) {
  const i = f.useRef(null);
  return f.useLayoutEffect(() => {
    const c = i.current;
    if (c)
      return t && Th(c, t), () => sc(c);
  }, [t]), /* @__PURE__ */ s.jsx("li", { ref: i, id: r, "data-family": e, className: n ? "active" : void 0, "aria-selected": o, onMouseDown: a, children: /* @__PURE__ */ s.jsxs(Ne.Option, { value: e, active: n, selected: o, children: [
    /* @__PURE__ */ s.jsx("span", { className: "font-selector-family", children: e }),
    /* @__PURE__ */ s.jsx(X, { component: "span", size: "xs", c: "dimmed", className: "font-selector-faces", children: t ? `${t.style === "italic" ? u("fonts.styleItalic") : u("fonts.styleNormal")} ${xe(t.weight)}` : u("fonts.facesUnknown") }),
    !t && /* @__PURE__ */ s.jsx("span", { className: "font-specimen-status", children: u("fonts.previewUnavailable") })
  ] }) });
}
function Rh({
  host: e,
  onCommit: t,
  actions: n
}) {
  Te();
  const [o, r] = f.useState(n.initialFamily), [a, i] = f.useState(!1), [c, l] = f.useState(n.initialDisabled), [d, p] = f.useState(-1), h = f.useRef(null), m = f.useRef(""), g = f.useMemo(() => `font-selector-options-${++H0}`, []), v = rl({
    loop: !0,
    onDropdownClose: () => p(-1)
  }), y = e.store(), x = o.trim().toLowerCase(), w = x ? y.families.filter((k) => k.toLowerCase().includes(x)) : y.families, E = f.useCallback(() => {
    v.closeDropdown(), p(-1);
  }, [v]), j = f.useCallback((k) => {
    m.current = k, r(k), i(!1), E(), h.current?.blur(), t(k);
  }, [E, t]), C = f.useCallback(() => {
    E();
    const k = h.current?.value.trim() ?? "";
    if (!k || k.toLowerCase() === m.current.toLowerCase()) return;
    const I = q0(k, e.store());
    if (!I) {
      i(!0);
      return;
    }
    m.current = I, r(I), i(!1), t(I);
  }, [E, e, t]), T = f.useCallback(() => {
    r(h.current?.value ?? ""), i(!1), p(-1), v.openDropdown();
  }, [v]), D = f.useCallback((k) => {
    h.current = k, k && (k.onfocus = () => mn.flushSync(() => T()), k.onblur = C, k.oninput = () => {
      mn.flushSync(() => {
        r(k.value), i(!1), p(-1), v.openDropdown();
      });
    }, k.onkeydown = (I) => mn.flushSync(() => A(I)));
  }, [n, C, T, A]);
  n.setFamily = (k) => {
    m.current = k, r(k), i(!1);
  }, n.setDisabled = (k) => {
    l(k), k && E();
  };
  function A(k) {
    if (k.key === "ArrowDown" || k.key === "ArrowUp") {
      k.preventDefault(), v.dropdownOpened || v.openDropdown(), w.length && p((I) => {
        const P = k.key === "ArrowDown" ? 1 : -1;
        return (I + P + w.length) % w.length;
      });
      return;
    }
    if (k.key === "Enter" && v.dropdownOpened && d >= 0) {
      const I = w[d];
      I && (k.preventDefault(), j(I));
      return;
    }
    k.key === "Escape" && v.dropdownOpened && (k.preventDefault(), k.stopPropagation(), E());
  }
  return f.useLayoutEffect(() => {
    d < 0 || document.getElementById(`${g}-${d}`)?.scrollIntoView({ block: "nearest" });
  }, [d, g]), /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsxs(
      Ne,
      {
        store: v,
        onOptionSubmit: j,
        position: "bottom-start",
        offset: 4,
        withinPortal: !1,
        floatingStrategy: "fixed",
        shadow: "md",
        onDismiss: () => E(),
        children: [
          /* @__PURE__ */ s.jsx(Ne.Target, { withKeyboardNavigation: !1, withAriaAttributes: !1, children: /* @__PURE__ */ s.jsx(
            We,
            {
              ref: D,
              value: o,
              autoComplete: "off",
              disabled: c,
              role: "combobox",
              "aria-autocomplete": "list",
              "aria-label": n.label ?? u("editor.fontFamily"),
              "aria-expanded": v.dropdownOpened,
              "aria-controls": g,
              "aria-activedescendant": d >= 0 ? `${g}-${d}` : void 0,
              onChange: (k) => {
                r(k.currentTarget.value), i(!1), p(-1), v.openDropdown();
              }
            }
          ) }),
          /* @__PURE__ */ s.jsxs(
            Ne.Dropdown,
            {
              className: "font-selector-list",
              hidden: !v.dropdownOpened,
              "aria-labelledby": `${g}-heading`,
              children: [
                /* @__PURE__ */ s.jsx(X, { component: "p", size: "xs", fw: 700, c: "dimmed", id: `${g}-heading`, className: "font-selector-heading", "data-i18n": "fonts.selectorHeading", children: u("fonts.selectorHeading") }),
                /* @__PURE__ */ s.jsxs(Ne.Options, { id: g, role: "listbox", children: [
                  w.map((k, I) => {
                    const P = Mh(k, y.faces);
                    return /* @__PURE__ */ s.jsx(
                      W0,
                      {
                        id: `${g}-${I}`,
                        family: k,
                        face: _0(P),
                        active: I === d,
                        selected: I === d,
                        onMouseDown: (z) => {
                          z.preventDefault(), j(k);
                        }
                      },
                      k
                    );
                  }),
                  w.length === 0 && /* @__PURE__ */ s.jsx(Ne.Empty, { className: "font-selector-none", children: /* @__PURE__ */ s.jsx(X, { component: "span", size: "xs", c: "dimmed", "data-i18n": "fonts.noFamilyMatches", children: u("fonts.noFamilyMatches") }) })
                ] })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ s.jsx(X, { component: "p", size: "xs", c: "dimmed", className: "font-selector-message", "data-i18n": "fonts.notInstalled", hidden: !a, children: u("fonts.notInstalled") })
  ] });
}
function U0(e, t) {
  const n = window.document.createElement("span");
  n.className = "font-selector";
  const o = {
    initialFamily: "",
    initialDisabled: !1
  }, r = ze(
    `font-selector-${++B0}`,
    n,
    /* @__PURE__ */ s.jsx(Rh, { host: e, onCommit: t, actions: o })
  );
  return {
    root: n,
    setFamily: (a) => {
      o.initialFamily = a, o.setFamily?.(a);
    },
    setDisabled: (a) => {
      o.initialDisabled = a, o.setDisabled?.(a);
    },
    destroy: r
  };
}
const qd = "Aa Bb 0123";
function Cr(e) {
  if (e.length <= 1) return e[0] ?? "";
  const t = hr();
  return new Intl.ListFormat(t === "pseudo" ? "en" : t, {
    style: "long",
    type: "conjunction"
  }).format(e);
}
function Wd(e) {
  const t = e / 1048576;
  return t >= 10 ? `${xe(Math.round(t))} MB` : `${xe(Math.max(0.1, Math.round(t * 10) / 10))} MB`;
}
const Io = /* @__PURE__ */ new Map();
function K0(e) {
  let t = Io.get(e);
  if (!t && (t = na(e).catch((n) => {
    throw Io.delete(e), n;
  }), Io.set(e, t), Io.size > 64)) {
    const n = Io.keys().next().value;
    n && Io.delete(n);
  }
  return t;
}
function Ud({
  url: e,
  unavailable: t,
  generation: n
}) {
  const [o, r] = f.useState(""), [a, i] = f.useState(!1);
  return f.useEffect(() => {
    let c = !0, l = "";
    return r(""), i(!1), K0(e).then((d) => {
      c && (l = URL.createObjectURL(d), r(l));
    }).catch(() => {
      c && i(!0);
    }), () => {
      c = !1, l && URL.revokeObjectURL(l);
    };
  }, [e, n]), /* @__PURE__ */ s.jsxs("span", { className: "font-specimen", children: [
    /* @__PURE__ */ s.jsx(
      "img",
      {
        className: "font-specimen-image",
        "data-font-specimen": "",
        src: o || void 0,
        alt: "",
        "aria-hidden": "true"
      }
    ),
    /* @__PURE__ */ s.jsx("span", { className: "font-specimen-status", hidden: !a, children: u(t) })
  ] });
}
function G0({ host: e, controller: t }) {
  const [n, o] = f.useState([]), [r, a] = f.useState([]), [i, c] = f.useState(qd), [l, d] = f.useState(qd), [p, h] = f.useState([]), [m, g] = f.useState(null), [v, y] = f.useState(null), [x, w] = f.useState(!1), [E, j] = f.useState(""), [C, T] = f.useState(!1), [D, A] = f.useState(0), [k, I] = f.useState(null), P = Te(), [z, L] = f.useState(!1), F = f.useRef(n), _ = f.useRef(null), V = f.useRef(null), M = f.useRef(void 0);
  F.current = n;
  const N = f.useCallback((W, le) => {
    F.current = W, o(W), a(le), e.fontsChanged({ families: W, faces: le });
  }, [e]), R = f.useCallback(async () => {
    const W = await Lg();
    N([...W.families], [...W.faces]);
  }, [N]);
  f.useLayoutEffect(() => (t.reload = R, t.focusInstall = () => _.current?.focus(), t.hasFamilies = () => F.current.length > 0, t.setVisible = L, () => {
    window.clearTimeout(M.current), t.reload = async () => {
    }, t.focusInstall = () => {
    }, t.hasFamilies = () => !1, t.setVisible = () => {
    };
  }), [t, R]);
  const $ = f.useRef(null), H = f.useCallback(() => ($.current ??= $u().then((W) => (g(W), W)).catch((W) => {
    throw $.current = null, W;
  }), $.current), []);
  f.useEffect(() => {
    H().catch(() => g(null));
  }, [H]);
  const K = f.useCallback(async () => {
    try {
      const W = await H(), le = W.packs.default ?? [], ue = W.families.filter((Se) => le.includes(Se.family)).reduce((Se, ee) => Se + ee.bytes, 0);
      j(le.length ? u("fonts.defaultPackDescription", { names: Cr(le), bytes: Wd(ue) }) : u("fonts.noDefaultPack")), T(!1);
    } catch (W) {
      j(W instanceof Ue ? u("fonts.packDescribeErrorCode", { error: W.message, code: W.code }) : u("fonts.packDescribeError")), T(!0);
    }
  }, [H]);
  f.useEffect(() => {
    n.length || K();
  }, [n.length, K, P]), f.useEffect(() => {
    if (!z || v) return;
    let W = !0;
    return Og().then((le) => {
      W && y(le);
    }).catch(() => {
      W && y({});
    }), () => {
      W = !1;
    };
  }, [z, v]);
  const O = f.useCallback(async () => {
    e.project() && await e.refresh();
  }, [e]), Y = f.useCallback(async () => {
    await e.guard(u("fonts.installFonts"), async () => {
      w(!0), e.say(u("fonts.downloadingDefault"));
      try {
        const W = await Ql("default");
        await R(), await O(), e.say(u("fonts.installedFamilies", { names: Cr(W.families) }));
      } finally {
        w(!1);
      }
    });
  }, [e, O, R]), Q = x || m !== null && (m.packs.default ?? []).length === 0;
  if (f.useEffect(() => {
    $g({
      description: E,
      error: C,
      disabled: Q,
      installing: x,
      install: Y
    });
  }, [E, C, Q, x, Y]), !z) return null;
  const ae = (W) => {
    e.guard(u("fonts.installNamedPack", { pack: W }), async () => {
      try {
        await Ql(W), await R(), await O(), e.say(u("fonts.installedNamedPack", { pack: W }));
      } finally {
        A((le) => le + 1);
      }
    });
  }, se = (W) => {
    const le = [...W ?? []];
    V.current && (V.current.value = ""), le.length && e.guard(u("fonts.importFont"), async () => {
      h([]);
      let ue = 0;
      const Se = [];
      for (const U of le)
        try {
          const q = await Fg(U);
          ue += 1;
          const G = [...new Set(q.imported.map((de) => de.family))];
          Se.push(G.length ? `${U.name} → ${Cr(G)}` : u("fonts.importedFile", { file: U.name }));
        } catch (q) {
          Se.push(q instanceof Ue ? `${U.name}: ${q.message} (${q.code})` : `${U.name}: ${String(q)}`);
        }
      h(Se), await R(), ue && await O();
      const ee = le.length - ue;
      ue ? e.say(it("fonts.importResult", ue, {
        refused: ee ? it("fonts.refusedCount", ee) : ""
      })) : e.say(u("fonts.noneImported", { refused: it("fonts.refusedCount", ee) }), "error");
    });
  }, ce = (W) => {
    window.confirm(u("fonts.confirmRemove", { family: W })) && e.guard(u("fonts.removeAction", { family: W }), async () => {
      h([]);
      const le = await zg(W);
      h([it("fonts.removedFiles", le.removed, { family: W })]), await R(), await O(), e.say(u("fonts.removedFromStore", { family: W }));
    });
  }, B = (W) => {
    d(W), window.clearTimeout(M.current), M.current = window.setTimeout(() => {
      const le = W.trim();
      !le || [...le].some((ue) => /[\u0000-\u001f\u007f]/u.test(ue)) || c(le);
    }, 180);
  }, pe = m ? ["text", "display", "mono", ...Object.keys(m.packs).filter((W) => !["default", "text", "display", "mono"].includes(W)).sort()] : [], Z = n.length === 0;
  return /* @__PURE__ */ s.jsxs(fe, { gap: "md", "data-testid": "font-manager", children: [
    /* @__PURE__ */ s.jsx(oe, { id: "font-empty", "data-testid": "font-empty", hidden: !Z, children: /* @__PURE__ */ s.jsxs(fe, { gap: "sm", children: [
      /* @__PURE__ */ s.jsx(X, { component: "p", size: "sm", children: u("fonts.noneInstalled") }),
      /* @__PURE__ */ s.jsx(X, { component: "p", className: "font-install-copy", size: "sm", c: "dimmed", children: u("fonts.defaultPackCopy") }),
      /* @__PURE__ */ s.jsx(
        te,
        {
          id: "install-default",
          "data-testid": "install-default",
          ref: _,
          disabled: Q,
          onClick: () => {
            Y();
          },
          children: /* @__PURE__ */ s.jsxs(fe, { gap: 2, children: [
            /* @__PURE__ */ s.jsx("span", { id: "install-default-label", children: x ? u("fonts.installingDefault") : u("fonts.installDefaultPack") }),
            /* @__PURE__ */ s.jsx(X, { id: "install-default-detail", component: "span", size: "xs", c: C ? "red" : void 0, children: E })
          ] })
        }
      )
    ] }) }),
    /* @__PURE__ */ s.jsx(
      We,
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
    /* @__PURE__ */ s.jsx("ul", { id: "font-list", "data-testid": "font-list", className: "font-list", hidden: Z, children: n.map((W) => {
      const le = r.filter((ee) => ee.family === W), ue = le.map(
        (ee) => `${ee.style === "italic" ? u("fonts.styleItalic") : u("fonts.styleNormal")} ${xe(ee.weight)}`
      ).join(", "), Se = le.find((ee) => ee.weight === 400 && ee.style === "normal") ?? le.find((ee) => ee.style === "normal") ?? le[0];
      return /* @__PURE__ */ s.jsxs("li", { className: "font-family", "data-family": W, children: [
        /* @__PURE__ */ s.jsxs(we, { className: "font-family-head", justify: "space-between", align: "flex-start", gap: "sm", wrap: "nowrap", children: [
          /* @__PURE__ */ s.jsxs("div", { className: "font-family-text", children: [
            /* @__PURE__ */ s.jsx("strong", { children: W }),
            /* @__PURE__ */ s.jsx("span", { className: "font-faces", children: it("fonts.faceCount", le.length, { described: ue }) })
          ] }),
          /* @__PURE__ */ s.jsx(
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
        Se ? /* @__PURE__ */ s.jsx(
          Ud,
          {
            url: Ki(Se, i),
            unavailable: "fonts.previewUnavailable",
            generation: D + P
          }
        ) : /* @__PURE__ */ s.jsx("span", { className: "font-specimen-status", children: u("fonts.previewUnavailable") })
      ] }, W);
    }) }),
    /* @__PURE__ */ s.jsx(
      Me,
      {
        id: "font-pack-section",
        "data-testid": "font-pack-section",
        className: "font-pack-section",
        hidden: pe.length === 0,
        value: k,
        onChange: I,
        keepMounted: !0,
        keepMountedMode: "display-none",
        children: /* @__PURE__ */ s.jsxs(Me.Item, { value: "packs", children: [
          /* @__PURE__ */ s.jsx(Me.Control, { children: u("fonts.morePacks") }),
          /* @__PURE__ */ s.jsx(Me.Panel, { children: /* @__PURE__ */ s.jsx(fe, { id: "font-pack-options", "data-testid": "font-pack-options", className: "font-pack-options", gap: "sm", children: pe.map((W) => {
            const le = m?.packs[W] ?? [], ue = le.filter((ee) => !n.includes(ee)), Se = m?.families.filter((ee) => ue.includes(ee.family)).reduce((ee, U) => ee + U.bytes, 0) ?? 0;
            return /* @__PURE__ */ s.jsx(
              te,
              {
                "data-pack": W,
                "data-testid": `font-pack-${W}`,
                className: "font-pack-button",
                variant: "default",
                disabled: ue.length === 0,
                onClick: () => ae(W),
                children: /* @__PURE__ */ s.jsxs(fe, { gap: "xs", align: "stretch", children: [
                  /* @__PURE__ */ s.jsx("strong", { children: u("fonts.namedPackTitle", { pack: W }) }),
                  /* @__PURE__ */ s.jsx(X, { component: "span", size: "xs", c: "dimmed", children: ue.length ? u("fonts.namedPackDownload", { names: Cr(le), bytes: Wd(Se) }) : u("fonts.namedPackInstalled", { names: Cr(le) }) }),
                  /* @__PURE__ */ s.jsx(we, { gap: "xs", wrap: "wrap", className: "font-pack-samples", children: le.map((ee) => {
                    const U = r.filter((de) => de.family === ee).find((de) => de.weight === 400 && de.style === "normal") ?? r.find((de) => de.family === ee), q = v?.[ee], G = U ? Ki(U) : q ? `/catalogue-specimens/${q.src.replace(/^\.\//u, "")}` : null;
                    return /* @__PURE__ */ s.jsxs("span", { className: "font-pack-family", children: [
                      /* @__PURE__ */ s.jsx(X, { component: "span", size: "xs", fw: 700, className: "font-pack-family-name", children: ee }),
                      G ? /* @__PURE__ */ s.jsx(
                        Ud,
                        {
                          url: G,
                          unavailable: U ? "fonts.previewUnavailable" : "fonts.cataloguePreviewUnavailable",
                          generation: D + P
                        }
                      ) : v ? /* @__PURE__ */ s.jsx("span", { className: "font-specimen-status", children: u("fonts.cataloguePreviewUnavailable") }) : null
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
    /* @__PURE__ */ s.jsx(
      te,
      {
        id: "import-font",
        "data-testid": "import-font",
        variant: "default",
        leftSection: /* @__PURE__ */ s.jsx("i", { className: "ph ph-upload-simple", "aria-hidden": "true" }),
        onClick: () => V.current?.click(),
        children: u("fonts.importFile")
      }
    ),
    /* @__PURE__ */ s.jsx(
      "input",
      {
        id: "font-file",
        ref: V,
        type: "file",
        accept: ".ttf,.otf,.ttc,.otc,.woff,.woff2",
        multiple: !0,
        hidden: !0,
        onChange: (W) => se(W.currentTarget.files)
      }
    ),
    /* @__PURE__ */ s.jsx("div", { id: "font-feedback", "data-testid": "font-feedback", className: "font-feedback", "aria-live": "polite", children: p.map((W, le) => /* @__PURE__ */ s.jsx("p", { children: W }, `${le}-${W}`)) })
  ] });
}
function Y0(e, t) {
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
  return ze("font-manager", t, /* @__PURE__ */ s.jsx(G0, { host: e, controller: n })), n;
}
class X0 {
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
      onError: (a) => {
        r = { status: "refused", error: a };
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
        const r = this.pending.length - 1, a = this.pending[r];
        if (a && a.action.coalesceKey === t.coalesceKey) {
          this.pending.splice(r, 1);
          try {
            a.action.onSuperseded?.();
          } catch {
          }
          a.settled.resolve(), this.emitSettled(a.action.label, !1, !0, a.queuedAt, null);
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
  emitSettled(t, n, o, r, a) {
    try {
      this.onSettled?.({
        label: t,
        ok: n,
        superseded: o,
        waitedMs: Math.round(performance.now() - r),
        ranMs: a === null ? null : Math.round(performance.now() - a)
      });
    } catch {
    }
  }
}
const Ih = { size: "1080x1080", width: 1080, height: 1080, label: "common.square" }, Ah = { size: "1920x1080", width: 1920, height: 1080, label: "common.landscape" }, Dh = { size: "2480x3508", width: 2480, height: 3508, label: "home.a4" }, Lh = { size: "1200x1800", width: 1200, height: 1800, label: "home.poster" }, J0 = [
  { id: "square", label: "home.instagram", preset: Ih },
  { id: "slide", label: "home.slide", preset: Ah },
  { id: "a4", label: "home.a4", preset: Dh },
  { id: "poster", label: "home.poster", preset: Lh },
  { id: "custom", label: "home.custom", preset: null }
], Kd = [
  Ih,
  Ah,
  { size: "1080x1350", width: 1080, height: 1350, label: "common.portrait" },
  { size: "1080x1920", width: 1080, height: 1920, label: "common.story" },
  Dh,
  Lh
];
function Z0({
  host: e,
  controller: t
}) {
  const [n, o] = f.useState(!1), [r, a] = f.useState(""), [i, c] = f.useState(1080), [l, d] = f.useState(1080), [p, h] = f.useState("#ffffff"), [m, g] = f.useState("1080x1080"), [v, y] = f.useState(!1);
  Te(), f.useEffect(() => (t.current = (w = Kd[0]) => {
    a(""), c(w?.width ?? 1080), d(w?.height ?? 1080), h("#ffffff"), g(w?.size ?? ""), o(!0);
  }, () => {
    t.current = null;
  }), [t]);
  async function x(w) {
    w.preventDefault();
    const E = r.trim(), j = Number(i), C = Number(l);
    if (!(!E || !Number.isFinite(j) || !Number.isFinite(C)) && !(j <= 0 || C <= 0 || v)) {
      y(!0);
      try {
        await e.create(E, j, C, p) && o(!1);
      } finally {
        y(!1);
      }
    }
  }
  return /* @__PURE__ */ s.jsx(
    Qe,
    {
      id: "new-project-dialog",
      "data-state": n ? "open" : "closed",
      opened: n,
      onClose: () => o(!1),
      title: u("dialogs.newProjectTitle"),
      centered: !0,
      size: "lg",
      children: /* @__PURE__ */ s.jsx("form", { id: "new-project-form", onSubmit: (w) => {
        x(w);
      }, children: /* @__PURE__ */ s.jsxs(fe, { gap: "md", children: [
        /* @__PURE__ */ s.jsx(
          We,
          {
            id: "new-project-name",
            label: u("common.name"),
            placeholder: u("dialogs.projectNamePlaceholder"),
            value: r,
            onChange: (w) => a(w.currentTarget.value),
            autoComplete: "off",
            required: !0,
            "data-autofocus": !0
          }
        ),
        /* @__PURE__ */ s.jsxs(fe, { gap: "xs", children: [
          /* @__PURE__ */ s.jsx(X, { fw: 600, children: u("canvas.label") }),
          /* @__PURE__ */ s.jsx(gn, { id: "canvas-presets", cols: { base: 2, sm: 3 }, children: Kd.map((w) => /* @__PURE__ */ s.jsx(
            te,
            {
              type: "button",
              "data-size": w.size,
              variant: m === w.size ? "light" : "default",
              onClick: () => {
                c(w.width), d(w.height), g(w.size);
              },
              children: u(w.label)
            },
            w.size
          )) })
        ] }),
        /* @__PURE__ */ s.jsxs(we, { grow: !0, align: "start", children: [
          /* @__PURE__ */ s.jsx(
            er,
            {
              id: "new-project-width",
              label: u("common.width"),
              value: i,
              onChange: (w) => {
                c(w), g("");
              },
              min: 1,
              allowDecimal: !1,
              required: !0
            }
          ),
          /* @__PURE__ */ s.jsx(
            er,
            {
              id: "new-project-height",
              label: u("common.height"),
              value: l,
              onChange: (w) => {
                d(w), g("");
              },
              min: 1,
              allowDecimal: !1,
              required: !0
            }
          ),
          /* @__PURE__ */ s.jsx(
            sa,
            {
              id: "new-project-background",
              label: u("common.background"),
              value: p,
              onChange: h,
              format: "hex",
              required: !0
            }
          )
        ] }),
        /* @__PURE__ */ s.jsxs(we, { justify: "flex-end", children: [
          /* @__PURE__ */ s.jsx(te, { id: "new-project-cancel", type: "button", variant: "default", onClick: () => o(!1), children: u("common.cancel") }),
          /* @__PURE__ */ s.jsx(te, { id: "create-project-confirm", type: "submit", loading: v, children: u("dialogs.createProject") })
        ] })
      ] }) })
    }
  );
}
function Q0(e) {
  const t = document.getElementById("new-project-dialog-mount");
  if (!t) throw new Error("missing element #new-project-dialog-mount");
  const n = { current: null };
  return ze("project-create", t, /* @__PURE__ */ s.jsx(Z0, { host: e, controller: n })), { open: (o) => n.current?.(o) };
}
function ej({ controller: e }) {
  const [t, n] = f.useState(null), [o, r] = f.useState(!1);
  Te();
  const [a, i] = f.useState(""), c = f.useRef(null), l = f.useRef(null), d = f.useRef(null), p = f.useCallback(() => {
    r(!1), n(null), i("");
  }, []), h = f.useCallback((g) => {
    g.preventDefault();
    const v = c.current;
    if (!v?.reportValidity()) return;
    const y = v.value.trim();
    if (!y) return;
    const x = t?.submit;
    p(), x?.(y);
  }, [p, t]), m = f.useCallback((g) => {
    n(g), i(""), r(!0);
  }, []);
  return e.open = m, /* @__PURE__ */ s.jsxs(
    Qe,
    {
      id: "name-dialog",
      "data-state": o ? "open" : "closed",
      opened: o,
      onClose: p,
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
      ref: (g) => {
        g && Object.defineProperty(g, "open", {
          configurable: !0,
          get: () => o
        });
      },
      children: [
        /* @__PURE__ */ s.jsx(X, { component: "p", size: "xs", fw: 600, mb: "xs", style: { letterSpacing: "0.08em" }, children: u("dialogs.documentSetup") }),
        /* @__PURE__ */ s.jsxs(
          "form",
          {
            ref: l,
            onSubmit: h,
            onKeyDown: (g) => {
              g.key === "Enter" && (g.preventDefault(), l.current && d.current && l.current.requestSubmit(d.current));
            },
            children: [
              /* @__PURE__ */ s.jsx(
                We,
                {
                  id: "name-dialog-input",
                  ref: c,
                  label: /* @__PURE__ */ s.jsx("span", { id: "name-dialog-label", children: t ? u(t.labelKey) : u("common.name") }),
                  value: a,
                  onChange: (g) => i(g.currentTarget.value),
                  autoComplete: "off",
                  maxLength: 80,
                  required: !0,
                  autoFocus: !0
                }
              ),
              /* @__PURE__ */ s.jsxs(ao, { justify: "flex-end", gap: "sm", mt: "lg", children: [
                /* @__PURE__ */ s.jsx(te, { type: "button", variant: "default", onClick: p, children: u("common.cancel") }),
                /* @__PURE__ */ s.jsx(te, { id: "name-dialog-confirm", ref: d, type: "submit", children: t ? u(t.confirmKey) : u("common.save") })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function tj() {
  const e = window.document.createElement("div");
  e.dataset.island = "name-prompt", window.document.body.append(e);
  const t = {};
  ze("name-prompt", e, /* @__PURE__ */ s.jsx(ej, { controller: t }));
  const n = t.open;
  if (!n) throw new Error("Mantine name prompt failed to mount");
  return {
    request(o, r, a, i) {
      n({ titleKey: o, labelKey: r, confirmKey: a, submit: i });
    }
  };
}
const nj = {
  chart: "generated.kindChart",
  table: "generated.kindTable",
  qr: "generated.kindQr"
}, Oh = {
  bar: "generated.typeBar",
  column: "generated.typeColumn",
  line: "generated.typeLine",
  area: "generated.typeArea",
  pie: "generated.typePie",
  donut: "generated.typeDonut",
  scatter: "generated.typeScatter"
};
function Gd(e) {
  return e === "qr" ? "data" : "csv";
}
function oj({ controller: e }) {
  Te();
  const [t, n] = f.useState(null), [o, r] = f.useState(!1), [a, i] = f.useState("chart"), [c, l] = f.useState("csv"), [d, p] = f.useState("bar"), [h, m] = f.useState(""), [g, v] = f.useState(null), [y, x] = f.useState(""), [w, E] = f.useState(""), [j, C] = f.useState(null), [T, D] = f.useState(!1), A = f.useCallback(() => {
    r(!1), n(null), C(null), D(!1);
  }, []);
  e.open = (L) => {
    n(L), i(L.kind), l(L.mode === "replace" ? "json" : Gd(L.kind)), p("bar"), m(""), v(null), x(L.spec), E(""), C(null), D(!1), r(!0);
  };
  const k = async () => {
    if (c === "json") {
      let F;
      try {
        F = JSON.parse(y);
      } catch {
        throw new Error(u("generated.invalidJson"));
      }
      if (!F || typeof F != "object" || Array.isArray(F))
        throw new Error(u("generated.invalidJson"));
      return { spec: { ...F, kind: a } };
    }
    if (c === "data") {
      if (!w) throw new Error(u("generated.dataRequired"));
      return { spec: { kind: "qr", data: w } };
    }
    if (!g) throw new Error(u("generated.fileRequired"));
    const L = await g.text();
    return a === "chart" ? { csv: { kind: "chart", chartType: d, text: L, ...h.trim() ? { title: h.trim() } : {} } } : { csv: { kind: "table", text: L } };
  }, I = async (L) => {
    if (L.preventDefault(), !t || T) return;
    C(null);
    let F;
    try {
      F = await k();
    } catch (_) {
      C(_ instanceof Error ? _.message : String(_));
      return;
    }
    D(!0);
    try {
      await t.submit(F), A();
    } catch (_) {
      D(!1), C(_ instanceof Error ? _.message : String(_));
    }
  }, P = t?.mode === "replace", z = a === "qr" ? [{ value: "data", label: u("generated.sourceData") }, { value: "json", label: u("generated.sourceJson") }] : [{ value: "csv", label: u("generated.sourceCsv") }, { value: "json", label: u("generated.sourceJson") }];
  return /* @__PURE__ */ s.jsx(
    Qe,
    {
      id: "generated-dialog",
      "data-state": o ? "open" : "closed",
      opened: o,
      onClose: A,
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
      children: /* @__PURE__ */ s.jsx("form", { onSubmit: (L) => {
        I(L);
      }, children: /* @__PURE__ */ s.jsxs(fe, { gap: "sm", children: [
        P ? null : /* @__PURE__ */ s.jsx(
          fo,
          {
            id: "generated-kind",
            fullWidth: !0,
            value: a,
            onChange: (L) => {
              const F = L;
              i(F), l(Gd(F)), C(null);
            },
            data: ["chart", "table", "qr"].map((L) => ({ value: L, label: u(nj[L]) }))
          }
        ),
        P ? null : /* @__PURE__ */ s.jsx(
          fo,
          {
            id: "generated-source",
            fullWidth: !0,
            size: "xs",
            value: c,
            onChange: (L) => {
              l(L), C(null);
            },
            data: z
          }
        ),
        c === "csv" ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
          /* @__PURE__ */ s.jsx(
            qs,
            {
              id: "generated-csv",
              label: u("generated.csvFile"),
              description: u(a === "chart" ? "generated.csvChartHint" : "generated.csvTableHint"),
              accept: ".csv,text/csv",
              value: g,
              onChange: v,
              clearable: !0
            }
          ),
          a === "chart" ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
            /* @__PURE__ */ s.jsx(
              Wn,
              {
                id: "generated-chart-type",
                label: u("generated.chartType"),
                value: d,
                onChange: (L) => p(L.currentTarget.value),
                data: zu.map((L) => ({ value: L, label: u(Oh[L]) }))
              }
            ),
            /* @__PURE__ */ s.jsx(
              We,
              {
                id: "generated-title",
                label: u("generated.chartTitle"),
                value: h,
                onChange: (L) => m(L.currentTarget.value),
                maxLength: 200
              }
            )
          ] }) : null
        ] }) : null,
        c === "data" ? /* @__PURE__ */ s.jsx(
          We,
          {
            id: "generated-qr-data",
            label: u("generated.qrData"),
            description: u("generated.qrDataHint"),
            value: w,
            onChange: (L) => E(L.currentTarget.value),
            autoComplete: "off"
          }
        ) : null,
        c === "json" ? /* @__PURE__ */ s.jsx(
          po,
          {
            id: "generated-spec",
            label: u("generated.specJson"),
            description: u("generated.specJsonHint"),
            value: y,
            onChange: (L) => x(L.currentTarget.value),
            autosize: !0,
            minRows: 8,
            maxRows: 18,
            styles: { input: { fontFamily: "var(--mantine-font-family-monospace)", fontSize: "0.8rem" } }
          }
        ) : null,
        j ? /* @__PURE__ */ s.jsx($s, { id: "generated-error", color: "red", variant: "light", children: j }) : null,
        /* @__PURE__ */ s.jsxs(ao, { justify: "flex-end", gap: "sm", mt: "sm", children: [
          /* @__PURE__ */ s.jsx(te, { type: "button", variant: "default", onClick: A, children: u("common.cancel") }),
          /* @__PURE__ */ s.jsx(te, { id: "generated-confirm", type: "submit", loading: T, children: u(P ? "generated.replaceConfirm" : "generated.insertConfirm") })
        ] })
      ] }) })
    }
  );
}
function rj() {
  const e = window.document.createElement("div");
  e.dataset.island = "generated-dialog", window.document.body.append(e);
  const t = {};
  ze("generated-dialog", e, /* @__PURE__ */ s.jsx(oj, { controller: t }));
  const n = (o) => {
    if (!t.open) throw new Error("Mantine generated-layer dialog failed to mount");
    t.open(o);
  };
  return {
    insert(o) {
      n({ mode: "insert", kind: "chart", spec: "", submit: o });
    },
    replace(o, r, a) {
      n({ mode: "replace", kind: o, spec: JSON.stringify(r, null, 2), submit: a });
    }
  };
}
let no, tr = { phase: "idle" };
const ic = /* @__PURE__ */ new Set();
let Ka = null;
const tn = {
  configure(e) {
    no = e;
  },
  subscribe(e) {
    return ic.add(e), () => {
      ic.delete(e);
    };
  },
  snapshot: () => tr,
  busy: () => tr.phase !== "idle",
  status(e) {
    Kt({ status: e });
  },
  cancel() {
    Ka?.abort();
  }
};
function Kt(e) {
  tr = { ...tr, ...e };
  for (const t of ic) t();
}
function $h(e) {
  switch (e instanceof Ue ? e.code : "") {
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
async function aj() {
  if (!tn.busy()) {
    Kt({ phase: "checking", error: void 0, note: void 0 });
    try {
      const e = await $a("check");
      no.status(e), Kt({ phase: "idle", note: e.newer ? void 0 : "updates.current" });
    } catch (e) {
      Kt({ phase: "idle", error: $h(e) });
    }
  }
}
function zh(e, t, n) {
  const o = t.studio?.restart;
  return !!o && e.requestId === o.requestId && t.current === (o.rolledBack ? e.current : e.target) && e.workspace === n.workspace && e.executable === n.executable && !n.tokenRequired;
}
async function sj(e) {
  const t = Date.now() + 75e3;
  for (; Date.now() < t; ) {
    await new Promise((n) => window.setTimeout(n, 400));
    try {
      const n = async (a) => {
        const i = await fetch(a, { redirect: "error", cache: "no-store", signal: AbortSignal.timeout(2500) });
        if (!i.ok) throw new Error();
        return i.json();
      }, o = await n("/api/update-status");
      if (o.studio?.restart?.requestId !== e.requestId) continue;
      const r = await n("/api/agent-access");
      if (zh(e, o, r)) return !0;
    } catch {
    }
  }
  return !1;
}
async function ij() {
  const e = tr.status;
  if (tn.busy() || !e?.studio?.canInstall || !e.newer || !e.latest) return;
  if (no.canSave && !no.canSave()) {
    Kt({ phase: "idle", error: "updates.saveFailed", note: void 0 });
    return;
  }
  const t = [...crypto.getRandomValues(new Uint8Array(16))].map((r) => r.toString(16).padStart(2, "0")).join(""), n = new AbortController(), o = no.failedWrites();
  Ka = n, Kt({ phase: "downloading", error: void 0, note: void 0 });
  try {
    const r = await ts(), a = { requestId: t, current: e.current, target: e.latest, workspace: r.workspace, executable: r.executable };
    if ((await $a("install", t, e.latest, n.signal)).phase !== "ready") throw new Error();
    n.signal.throwIfAborted(), Ka = null, Kt({ phase: "saving" }), await no.save(a, o), Kt({ phase: "restarting" });
    try {
      await $a("restart", t);
    } catch (c) {
      if (c instanceof Ue) throw c;
    }
    if (Kt({ phase: "reconnecting" }), await sj(a)) {
      window.location.reload();
      return;
    }
    Kt({ phase: "idle", error: "updates.reconnectFailed" });
  } catch (r) {
    await $a("cancel", t).catch(() => {
    }), no.discard();
    const a = n.signal.aborted;
    Kt({
      phase: "idle",
      error: a ? void 0 : tr.phase === "saving" ? "updates.saveFailed" : $h(r),
      note: a ? "updates.cancelled" : void 0
    });
  } finally {
    Ka = null;
  }
}
function cj(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function lj({ controller: e }) {
  const { status: t, phase: n, error: o, note: r } = f.useSyncExternalStore(tn.subscribe, tn.snapshot), a = t?.studio, i = n !== "idle", { colorScheme: c, setColorScheme: l } = Ab(), [d, p] = f.useState(!1), [h, m] = f.useState("settings-agents");
  Te();
  const g = f.useRef(null), v = f.useRef(null), y = f.useRef(null);
  function x(j = "settings-agents", C) {
    m(j), C && (g.current && (g.current.checked = C.follow), v.current && (v.current.value = C.language)), p(!0);
  }
  function w() {
    tn.busy() || p(!1);
  }
  f.useLayoutEffect(() => {
    e.current = { open: x, close: w, isOpen: () => d };
  }), f.useLayoutEffect(() => {
    const j = y.current;
    if (j)
      return Object.defineProperty(j, "open", {
        configurable: !0,
        get: () => d
      }), Object.defineProperty(j, "close", {
        configurable: !0,
        value: (C) => w()
      }), () => {
        delete j.open, delete j.close;
      };
  }, [d]), f.useEffect(() => () => {
    e.current = null;
  }, [e]);
  function E(j) {
    j.preventDefault(), j.nativeEvent.submitter?.value === "cancel" && w();
  }
  return /* @__PURE__ */ s.jsx(Qe, { ref: y, id: "settings-dialog", "data-state": d ? "open" : "closed", opened: d, onClose: w, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, keepMountedMode: "display-none", children: /* @__PURE__ */ s.jsx("form", { id: "settings-form", onSubmit: E, children: /* @__PURE__ */ s.jsxs(fe, { gap: "md", children: [
    /* @__PURE__ */ s.jsxs(we, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ s.jsxs("div", { children: [
        /* @__PURE__ */ s.jsx(X, { size: "xs", c: "dimmed", children: u("settings.preferences") }),
        /* @__PURE__ */ s.jsx(X, { component: "h2", fw: 700, children: u("settings.openButton") })
      ] }),
      /* @__PURE__ */ s.jsx(te, { id: "settings-close", type: "submit", value: "cancel", variant: "subtle", disabled: i, title: u("common.close"), "aria-label": u("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ s.jsxs(Me, { value: h, onChange: (j) => {
      i || m(j);
    }, variant: "separated", keepMounted: !0, keepMountedMode: "display-none", children: [
      /* @__PURE__ */ s.jsxs(Me.Item, { id: "settings-agents", className: "settings-section", value: "settings-agents", children: [
        /* @__PURE__ */ s.jsx(Me.Control, { children: /* @__PURE__ */ s.jsxs(we, { gap: "sm", children: [
          /* @__PURE__ */ s.jsx("i", { className: "ph ph-robot", "aria-hidden": "true" }),
          /* @__PURE__ */ s.jsxs(fe, { gap: 0, children: [
            /* @__PURE__ */ s.jsx(X, { size: "xs", c: "dimmed", children: u("settings.collaboration") }),
            /* @__PURE__ */ s.jsx(X, { id: "settings-agents-heading", fw: 600, children: u("settings.aiAgents") })
          ] })
        ] }) }),
        /* @__PURE__ */ s.jsx(Me.Panel, { children: /* @__PURE__ */ s.jsxs(fe, { gap: "sm", children: [
          /* @__PURE__ */ s.jsx(te, { id: "agents", type: "button", leftSection: /* @__PURE__ */ s.jsx("i", { className: "ph ph-plugs-connected", "aria-hidden": "true" }), children: u("agents.dialogTitle") }),
          /* @__PURE__ */ s.jsx(rn, { id: "setting-follow", ref: g, defaultChecked: !0, label: u("agents.followChanges") }),
          /* @__PURE__ */ s.jsx(X, { size: "sm", c: "dimmed", children: u("agents.followHint") })
        ] }) })
      ] }),
      /* @__PURE__ */ s.jsxs(Me.Item, { id: "settings-document", className: "settings-section", value: "settings-document", children: [
        /* @__PURE__ */ s.jsx(Me.Control, { children: /* @__PURE__ */ s.jsxs(we, { gap: "sm", children: [
          /* @__PURE__ */ s.jsx("i", { className: "ph ph-file", "aria-hidden": "true" }),
          /* @__PURE__ */ s.jsxs(fe, { gap: 0, children: [
            /* @__PURE__ */ s.jsx(X, { size: "xs", c: "dimmed", children: u("settings.project") }),
            /* @__PURE__ */ s.jsx(X, { id: "settings-document-heading", fw: 600, children: u("settings.projectActions") })
          ] })
        ] }) }),
        /* @__PURE__ */ s.jsx(Me.Panel, { children: /* @__PURE__ */ s.jsxs(fe, { gap: "sm", children: [
          /* @__PURE__ */ s.jsx(te, { id: "rename-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ s.jsx("i", { className: "ph ph-pencil-simple", "aria-hidden": "true" }), children: u("projects.renameButton") }),
          /* @__PURE__ */ s.jsx(te, { id: "duplicate-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ s.jsx("i", { className: "ph ph-copy", "aria-hidden": "true" }), children: u("projects.duplicateButton") }),
          /* @__PURE__ */ s.jsx(te, { id: "reload", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ s.jsx("i", { className: "ph ph-arrows-clockwise", "aria-hidden": "true" }), children: u("projects.reloadButton") }),
          /* @__PURE__ */ s.jsx(te, { id: "delete-project", type: "button", color: "red", variant: "light", disabled: !0, leftSection: /* @__PURE__ */ s.jsx("i", { className: "ph ph-trash", "aria-hidden": "true" }), children: u("projects.deleteButton") })
        ] }) })
      ] }),
      /* @__PURE__ */ s.jsxs(Me.Item, { id: "settings-fonts", className: "settings-section", value: "settings-fonts", children: [
        /* @__PURE__ */ s.jsx(Me.Control, { children: /* @__PURE__ */ s.jsxs(we, { gap: "sm", children: [
          /* @__PURE__ */ s.jsx("i", { className: "ph ph-text-aa", "aria-hidden": "true" }),
          /* @__PURE__ */ s.jsxs(fe, { gap: 0, children: [
            /* @__PURE__ */ s.jsx(X, { size: "xs", c: "dimmed", children: u("settings.workspace") }),
            /* @__PURE__ */ s.jsx(X, { id: "settings-fonts-heading", fw: 600, children: u("toolbar.fontsButton") })
          ] })
        ] }) }),
        /* @__PURE__ */ s.jsx(Me.Panel, { children: /* @__PURE__ */ s.jsxs(fe, { gap: "sm", children: [
          /* @__PURE__ */ s.jsx(X, { className: "hint", size: "sm", c: "dimmed", children: u("fonts.settingsHint") }),
          /* @__PURE__ */ s.jsx(te, { id: "settings-fonts-open", type: "button", variant: "default", leftSection: /* @__PURE__ */ s.jsx("i", { className: "ph ph-arrow-square-out", "aria-hidden": "true" }), children: u("fonts.openTools") })
        ] }) })
      ] }),
      /* @__PURE__ */ s.jsxs(Me.Item, { id: "settings-application", className: "settings-section", value: "settings-application", children: [
        /* @__PURE__ */ s.jsx(Me.Control, { children: /* @__PURE__ */ s.jsxs(we, { gap: "sm", children: [
          /* @__PURE__ */ s.jsx("i", { className: "ph ph-gear-six", "aria-hidden": "true" }),
          /* @__PURE__ */ s.jsxs(fe, { gap: 0, children: [
            /* @__PURE__ */ s.jsx(X, { size: "xs", c: "dimmed", children: u("settings.application") }),
            /* @__PURE__ */ s.jsx(X, { id: "settings-application-heading", fw: 600, children: u("settings.updatesControl") })
          ] })
        ] }) }),
        /* @__PURE__ */ s.jsx(Me.Panel, { children: /* @__PURE__ */ s.jsxs(fe, { gap: "sm", children: [
          /* @__PURE__ */ s.jsx(Wn, { id: "setting-language", ref: v, label: /* @__PURE__ */ s.jsx("span", { "data-i18n": "settings.languageLabel", children: u("settings.languageLabel") }), defaultValue: "en", data: [
            { value: "en", label: u("settings.languageEnglish") },
            { value: "fr", label: u("settings.languageFrench") },
            { value: "de", label: u("settings.languageGerman") }
          ] }),
          /* @__PURE__ */ s.jsx(
            zt.Wrapper,
            {
              id: "setting-appearance-wrapper",
              label: u("settings.appearance"),
              labelElement: "div",
              labelProps: { id: "setting-appearance-label" },
              children: /* @__PURE__ */ s.jsx(
                fo,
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
          /* @__PURE__ */ s.jsxs(fe, { id: "setting-program", gap: 2, children: [
            /* @__PURE__ */ s.jsxs(X, { size: "sm", children: [
              /* @__PURE__ */ s.jsx("span", { "data-i18n": "settings.version", children: u("settings.version") }),
              " ",
              /* @__PURE__ */ s.jsx("code", { id: "setting-version" })
            ] }),
            /* @__PURE__ */ s.jsxs(X, { size: "sm", children: [
              /* @__PURE__ */ s.jsx("span", { "data-i18n": "settings.executable", children: u("settings.executable") }),
              " ",
              /* @__PURE__ */ s.jsx("code", { id: "setting-executable", style: { wordBreak: "break-all" } })
            ] })
          ] }),
          /* @__PURE__ */ s.jsx(te, { id: "shutdown", type: "button", color: "red", variant: "light", hidden: !0, leftSection: /* @__PURE__ */ s.jsx("i", { className: "ph ph-power", "aria-hidden": "true" }), children: u("app.stop") })
        ] }) })
      ] }),
      /* @__PURE__ */ s.jsxs(Me.Item, { id: "settings-updates", className: "settings-section", value: "settings-updates", children: [
        /* @__PURE__ */ s.jsx(Me.Control, { children: /* @__PURE__ */ s.jsxs(we, { gap: "sm", children: [
          /* @__PURE__ */ s.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
          /* @__PURE__ */ s.jsx(X, { fw: 600, children: u("updates.title") })
        ] }) }),
        /* @__PURE__ */ s.jsx(Me.Panel, { children: /* @__PURE__ */ s.jsxs(fe, { gap: "sm", "aria-busy": i, children: [
          /* @__PURE__ */ s.jsxs(we, { gap: "lg", children: [
            /* @__PURE__ */ s.jsxs(fe, { gap: 0, children: [
              /* @__PURE__ */ s.jsx(X, { size: "xs", c: "dimmed", children: u("updates.installed") }),
              /* @__PURE__ */ s.jsx(X, { fw: 600, id: "update-installed", children: t?.current ?? "—" })
            ] }),
            /* @__PURE__ */ s.jsxs(fe, { gap: 0, children: [
              /* @__PURE__ */ s.jsx(X, { size: "xs", c: "dimmed", children: u("updates.available") }),
              /* @__PURE__ */ s.jsx(X, { fw: 600, id: "update-available", children: t?.latest ?? u("updates.unknown") })
            ] }),
            /* @__PURE__ */ s.jsxs(fe, { gap: 0, children: [
              /* @__PURE__ */ s.jsx(X, { size: "xs", c: "dimmed", children: u("updates.installation") }),
              /* @__PURE__ */ s.jsx(X, { fw: 600, id: "update-owner", children: a ? u(`updates.owner.${a.owner}`) : u("updates.owner.hosted") })
            ] })
          ] }),
          a?.owner === "managed" && /* @__PURE__ */ s.jsx(X, { size: "sm", children: u("updates.managed", { manager: a.manager ?? "" }) }),
          a?.owner === "repair" && /* @__PURE__ */ s.jsx(X, { size: "sm", children: u("updates.repair") }),
          !a && /* @__PURE__ */ s.jsx(X, { size: "sm", children: u("updates.unavailable") }),
          a?.canInstall && t?.newer && /* @__PURE__ */ s.jsx(X, { size: "sm", children: u("updates.explain") }),
          /* @__PURE__ */ s.jsxs(we, { gap: "xs", children: [
            /* @__PURE__ */ s.jsx(
              te,
              {
                id: "update-check-now",
                type: "button",
                variant: "default",
                disabled: !a || i,
                onClick: () => {
                  aj();
                },
                children: u("updates.checkNow")
              }
            ),
            a?.canInstall && t?.newer && /* @__PURE__ */ s.jsx(
              te,
              {
                id: "update-restart",
                type: "button",
                disabled: i,
                onClick: () => {
                  ij();
                },
                children: u("updates.install")
              }
            ),
            n === "downloading" && /* @__PURE__ */ s.jsx(
              te,
              {
                type: "button",
                variant: "subtle",
                id: "update-cancel",
                onClick: tn.cancel,
                children: u("common.cancel")
              }
            )
          ] }),
          /* @__PURE__ */ s.jsxs(we, { gap: "xs", "aria-live": "polite", hidden: !i && !o && !r, children: [
            i && /* @__PURE__ */ s.jsx(sp, { size: "xs" }),
            /* @__PURE__ */ s.jsx(X, { id: "update-note", size: "sm", role: o ? "alert" : "status", c: o ? "red" : void 0, children: i ? u(`updates.phase.${n}`) : o ? u(o) : r ? u(r) : "" })
          ] }),
          /* @__PURE__ */ s.jsx(
            rn,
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
function dj() {
  const e = cj("settings-dialog-mount"), t = { current: null };
  return ze("settings", e, /* @__PURE__ */ s.jsx(lj, { controller: t })), {
    open: (n, o) => t.current?.open(n, o),
    close: () => t.current?.close(),
    isOpen: () => t.current?.isOpen() ?? !1
  };
}
const Fr = "assemblash-restart-v1";
function uj(e) {
  const t = JSON.stringify(e);
  if (sessionStorage.setItem(Fr, t), sessionStorage.getItem(Fr) !== t) throw new Error("could not save the view");
}
function pj() {
  const e = `${Fr}.probe`;
  try {
    sessionStorage.setItem(e, "1");
    const t = sessionStorage.getItem(e) === "1";
    return sessionStorage.removeItem(e), t;
  } catch {
    return !1;
  }
}
function Fh() {
  try {
    sessionStorage.removeItem(Fr);
  } catch {
  }
}
async function fj() {
  try {
    const e = sessionStorage.getItem(Fr);
    if (!e) return null;
    const t = JSON.parse(e);
    if (!t.identity || !Array.isArray(t.tabs) || !Array.isArray(t.runs)) return null;
    const [n, o] = await Promise.all([Fu(), ts()]);
    if (!zh(t.identity, n, o)) return null;
    for (const r of t.tabs)
      if (!Array.isArray(r.selection) || !r.selection.every((a) => typeof a == "string") || typeof r.layerQuery != "string" || !["history", "properties", "activity", "layers"].includes(r.activeDock) || r.pan && (!Number.isFinite(r.pan.x) || !Number.isFinite(r.pan.y)) || r.zoom !== null && !Number.isFinite(r.zoom) || r.template && (!Array.isArray(r.template.batch) || !Array.isArray(r.template.values) || !r.template.values.every((a) => Array.isArray(a) && a.every((i) => typeof i == "string")))) return null;
    return { view: t, rolledBack: n.studio?.restart?.rolledBack ?? !1 };
  } catch {
    return null;
  }
}
function hj(e, t) {
  const n = new Set(t), o = e.filter((i) => !n.has(i)), r = e.findIndex((i) => n.has(i)), a = r < 0 ? o.length : e.slice(0, r).filter((i) => !n.has(i)).length;
  return [...o.slice(0, a), ...t, ...o.slice(a)];
}
const nr = 64;
class mj {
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
    if (this.entries.length >= nr) throw new RangeError(`at most ${nr} tabs`);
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
    const n = this.entries.findIndex((a) => a.id === t);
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
    const [a] = this.entries.splice(o, 1);
    return this.entries.splice(r, 0, a), !0;
  }
  /**
   * Puts the tabs in this order. Ids that are not open are ignored. Open tabs
   * that the order leaves out stay after the others, in their old order.
   */
  arrange(t) {
    const n = t.map((r) => this.find(r)).filter((r, a, i) => r !== null && i.indexOf(r) === a), o = this.entries.filter((r) => !n.includes(r));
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
      const a = this.find(o);
      a && (a.group = { set: t, page: r + 1, count: n.length });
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
function Cl(e) {
  const t = { projects: [], active: null };
  if (!e || typeof e != "object" || Array.isArray(e)) return t;
  const n = e.projects;
  if (!Array.isArray(n)) return t;
  const o = [];
  for (const a of n)
    if (!(typeof a != "string" || a.length === 0 || o.includes(a)) && (o.push(a), o.length === nr))
      break;
  const r = e.active;
  return {
    projects: o,
    active: typeof r == "string" && o.includes(r) ? r : o[0] ?? null
  };
}
function gj(e, t) {
  const n = t.trim().toLocaleLowerCase();
  return e.filter((o) => !n || o.toLocaleLowerCase().includes(n));
}
function vj(e, t, n = nr) {
  if (e.length === 0) return { kind: "empty" };
  const o = e.filter((r) => !t.includes(r));
  return t.length + o.length > n ? { kind: "tooMany", count: e.length, max: n } : { kind: "open", pages: [...e], toOpen: o, order: hj(t, e) };
}
const $i = {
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
function bj({ host: e, controller: t, boundary: n }) {
  const [o, r] = f.useState({
    projects: [],
    query: "",
    currentProject: null,
    unreadable: []
  }), [a, i] = f.useState(""), c = f.useRef(""), [l, d] = f.useState(u("projects.searchPlaceholder")), [p, h] = f.useState(!1), [m, g] = f.useState(-1), [v, y] = f.useState(t.pageSets), x = Te(), w = f.useRef(null), E = f.useRef(!1), j = f.useRef(void 0), C = f.useRef(o);
  C.current = o, f.useEffect(() => (t.setProjects = (N) => {
    if (C.current = N, r(N), g(-1), !N.query) {
      const R = N.currentProject ? N.projects.find(($) => $.id === N.currentProject) : void 0;
      d(R?.name ?? R?.id ?? (N.projects.length ? u("projects.searchPlaceholder") : u("projects.none")));
    }
  }, t.setCurrentProject = (N) => {
    const R = C.current, $ = { ...R, currentProject: N };
    C.current = $, r($);
    const H = N ? R.projects.find((K) => K.id === N) : void 0;
    d(H?.name ?? H?.id ?? (R.projects.length ? u("projects.searchPlaceholder") : u("projects.none")));
  }, t.setPageSets = (N) => y(N), y(t.pageSets), t.focus = () => w.current?.focus(), t.setOpen = (N) => {
    h((R) => {
      const $ = N ?? !R;
      return $ && !R && (E.current = !0), $;
    }), N === !1 && g(-1);
  }, () => {
    window.clearTimeout(j.current), t.setProjects = () => {
    }, t.setCurrentProject = () => {
    }, t.setPageSets = () => {
    }, t.focus = () => {
    }, t.setOpen = () => {
    };
  }), [t]), f.useEffect(() => {
    e.openChanged?.(p), p && E.current && w.current?.focus(), E.current = !1;
  }, [p]), f.useEffect(() => {
    if (a) return;
    const N = o.currentProject ? o.projects.find((R) => R.id === o.currentProject) : void 0;
    d(N?.name ?? N?.id ?? (o.projects.length ? u("projects.searchPlaceholder") : u("projects.none")));
  }, [x]), f.useEffect(() => {
    const N = (R) => {
      (!(R.target instanceof Node) || !n.contains(R.target)) && (h(!1), g(-1));
    };
    return document.addEventListener("pointerdown", N), () => document.removeEventListener("pointerdown", N);
  }, [n]);
  function T(N) {
    h(N), N || g(-1);
  }
  function D(N) {
    const R = { ...C.current, currentProject: N.id };
    C.current = R, r(R), d(N.name ?? N.id), c.current = "", i(""), w.current && (w.current.value = ""), w.current?.blur(), T(!1), e.openProject(N.id);
  }
  function A(N) {
    c.current = N, i(N), window.clearTimeout(j.current), j.current = window.setTimeout(() => e.search(N.trim()), 150);
  }
  function k(N) {
    c.current = "", i(""), w.current && (w.current.value = ""), w.current?.blur(), T(!1), e.openPageSet(N);
  }
  const I = gj(v, a), P = o.projects.length + I.length, z = (N) => N < o.projects.length ? `project-option-${N}` : `page-set-option-${N - o.projects.length}`;
  function L(N) {
    if (p || T(!0), P === 0) return;
    const R = N > 0 ? 0 : P - 1, $ = m < 0 ? R : Math.max(0, Math.min(P - 1, m + N));
    g($), window.requestAnimationFrame(() => {
      document.getElementById(z($))?.scrollIntoView({ block: "nearest" });
    });
  }
  const F = a.trim().toLocaleLowerCase(), _ = o.unreadable.filter((N) => !F || N.id.toLocaleLowerCase().includes(F)), V = o.projects.length === 0 && I.length === 0 && _.length === 0 ? o.query ? u("projects.noMatching") : u("projects.none") : "", M = p && m >= 0 && m < P ? z(m) : void 0;
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx("i", { className: "ph ph-magnifying-glass", "aria-hidden": "true" }),
    /* @__PURE__ */ s.jsx(
      We,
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
        "aria-expanded": p,
        "aria-autocomplete": "list",
        "aria-activedescendant": M,
        role: "combobox",
        onChange: (N) => A(N.currentTarget.value),
        onFocus: () => T(!0),
        onKeyDown: (N) => {
          if (N.key === "ArrowDown" || N.key === "ArrowUp") {
            N.preventDefault(), L(N.key === "ArrowDown" ? 1 : -1);
            return;
          }
          if (N.key === "Escape") {
            T(!1);
            return;
          }
          if (N.key !== "Enter") return;
          const R = w.current?.value ?? c.current;
          R !== c.current && (c.current = R, i(R));
          const $ = m >= o.projects.length ? I[m - o.projects.length] : void 0;
          if ($) {
            N.preventDefault(), k($);
            return;
          }
          const H = o.projects[m], K = R.trim().toLocaleLowerCase(), Y = o.projects.find(
            (Q) => Q.id.toLocaleLowerCase() === K || (Q.name ?? Q.id).toLocaleLowerCase() === K
          ) ?? H;
          Y && (N.preventDefault(), D(Y));
        }
      }
    ),
    /* @__PURE__ */ s.jsx(
      te,
      {
        id: "project-picker-toggle",
        className: "project-picker-toggle",
        type: "button",
        variant: "subtle",
        "aria-label": u("projects.showButton"),
        "aria-controls": "project-options",
        "aria-expanded": p,
        onClick: () => {
          const N = !p;
          N && (E.current = !0), T(N);
        },
        children: /* @__PURE__ */ s.jsx("i", { className: "ph ph-caret-down", "aria-hidden": "true" })
      }
    ),
    /* @__PURE__ */ s.jsxs(
      "div",
      {
        id: "project-options",
        className: "project-options",
        role: "listbox",
        "aria-label": u("projects.optionsLabel"),
        hidden: !p,
        children: [
          p && o.projects.map((N, R) => /* @__PURE__ */ s.jsxs(
            te,
            {
              id: `project-option-${R}`,
              className: `project-option${R === m ? " active" : ""}`,
              styles: $i,
              type: "button",
              variant: "subtle",
              title: N.name ?? N.id,
              "data-project-id": N.id,
              role: "option",
              "aria-selected": N.id === o.currentProject,
              onClick: () => D(N),
              children: [
                /* @__PURE__ */ s.jsx("strong", { children: N.name ?? N.id }),
                /* @__PURE__ */ s.jsx(
                  "span",
                  {
                    className: "project-option-count",
                    "data-i18n-count": "projects.layerCount",
                    "data-count": String(N.layers),
                    children: it("projects.layerCount", N.layers)
                  }
                )
              ]
            },
            N.id
          )),
          p && _.map((N) => /* @__PURE__ */ s.jsxs(
            te,
            {
              className: "project-option project-option-unreadable",
              styles: $i,
              type: "button",
              variant: "subtle",
              disabled: !0,
              title: N.reason,
              "data-unreadable-project": N.id,
              role: "option",
              "aria-disabled": "true",
              "aria-selected": !1,
              children: [
                /* @__PURE__ */ s.jsx("strong", { children: N.id }),
                /* @__PURE__ */ s.jsx("span", { className: "project-option-count", children: u("projects.unreadable") })
              ]
            },
            `unreadable:${N.id}`
          )),
          p && I.length > 0 ? /* @__PURE__ */ s.jsx("p", { className: "project-options-heading", role: "presentation", children: u("pageSets.heading") }) : null,
          p && I.map((N, R) => /* @__PURE__ */ s.jsxs(
            te,
            {
              id: `page-set-option-${R}`,
              className: `project-option page-set-option${o.projects.length + R === m ? " active" : ""}`,
              styles: $i,
              type: "button",
              variant: "subtle",
              title: u("pageSets.openLabel", { set: N }),
              "data-page-set": N,
              role: "option",
              "aria-selected": !1,
              onClick: () => k(N),
              children: [
                /* @__PURE__ */ s.jsxs("strong", { children: [
                  /* @__PURE__ */ s.jsx("i", { className: "ph ph-files", "aria-hidden": "true" }),
                  " ",
                  N
                ] }),
                /* @__PURE__ */ s.jsx("span", { className: "project-option-count", children: u("pageSets.option") })
              ]
            },
            `set:${N}`
          )),
          p && V ? /* @__PURE__ */ s.jsx("p", { className: "project-options-empty", children: V }) : null
        ]
      }
    )
  ] });
}
function yj(e, t) {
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
    /* @__PURE__ */ s.jsx(
      bj,
      {
        host: e,
        controller: n,
        boundary: t.closest(".project-control") ?? t
      }
    )
  );
  function r(a, i, c, l = []) {
    n.setProjects({ projects: a, query: i, currentProject: c, unreadable: l });
  }
  return {
    setProjects: r,
    setCurrentProject(a) {
      n.setCurrentProject(a);
    },
    setPageSets(a) {
      n.pageSets = a, n.setPageSets(a);
    },
    focus: () => n.focus(),
    setOpen: (a) => n.setOpen(a),
    destroy: o
  };
}
function xj(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Yd(e) {
  return e.kind ?? "text";
}
const wj = 384;
function jj({ host: e, projectController: t }) {
  const [n, o] = f.useState([]), [r, a] = f.useState(() => /* @__PURE__ */ new Map()), [i, c] = f.useState([]), [l, d] = f.useState(""), [p, h] = f.useState([]), [m, g] = f.useState(!1), [v, y] = f.useState(!1);
  Te();
  const [x, w] = f.useState(null), E = f.useRef([]), j = f.useRef(m);
  j.current = m;
  const C = f.useRef(null), T = f.useRef(null);
  function D() {
    for (const M of E.current) URL.revokeObjectURL(M);
    E.current = [];
  }
  function A() {
    const M = {};
    for (const N of n) {
      const R = r.get(N.name);
      R && (M[N.name] = R);
    }
    return M;
  }
  function k(M, N) {
    a((R) => new Map(R).set(M, N));
  }
  async function I(M, N) {
    D(), h([]);
    const R = N.previews;
    if (R && R.length === N.variants.length) {
      h(N.variants.map((H, K) => ({ variant: H, url: R[K] ?? "" })));
      return;
    }
    const $ = await Promise.all(N.variants.map(async (H) => {
      const K = await Yo(Ui(M, H.name));
      return E.current.push(K), { variant: H, url: K };
    }));
    h($);
  }
  async function P(M) {
    await e.guard(u("templates.downloadButton"), async () => {
      const N = e.project();
      if (!N) return;
      const R = URL.createObjectURL(await na(Ui(N, M))), $ = document.createElement("a");
      $.href = R, $.download = `${M}.png`, $.click(), setTimeout(() => URL.revokeObjectURL(R), 1e3);
    });
  }
  async function z(M, N) {
    await e.guard(M, async () => {
      const R = e.project();
      if (!R) return;
      const $ = await Bg(R, N, 1, wj);
      await I(R, $), e.say(it("templates.renderedCount", $.variants.length, {
        what: M,
        version: xe($.templateVersion)
      }));
    });
  }
  async function L(M = null) {
    const N = e.project();
    if (a(/* @__PURE__ */ new Map()), c([]), d(""), D(), h([]), !N) {
      o([]), j.current = !1, g(!1);
      return;
    }
    const R = await _g(N), $ = R.isTemplate ? R.slots : [];
    o($), j.current = $.length > 0, g($.length > 0);
    const H = /* @__PURE__ */ new Map();
    for (const K of $)
      Yd(K) === "color" && H.set(K.name, "#000000");
    if (M) {
      for (const [K, O] of M.values)
        $.some((Y) => Y.name === K) && H.set(K, O);
      c([...M.batch]), d(M.variantName);
    }
    a(H);
  }
  f.useLayoutEffect(() => {
    t.current = {
      projectChanged: L,
      draft: () => ({ values: new Map(r), batch: [...i], variantName: l }),
      setOpen: y,
      isVisible: () => j.current
    };
  }), f.useEffect(() => () => {
    t.current = null, D();
  }, [t]);
  async function F(M) {
    const N = M.currentTarget.files?.[0];
    M.currentTarget.value = "", N && await e.guard(u("templates.loadValues"), async () => {
      if (N.name.toLowerCase().endsWith(".csv")) {
        const H = e.project();
        if (!H) return;
        const K = await Vg(H, await N.text());
        c(K), e.say(it("templates.loadedVariants", K.length, { file: N.name }));
        return;
      }
      const R = JSON.parse(await N.text());
      if (!Array.isArray(R)) throw new Error(u("templates.expectedArray"));
      const $ = [];
      for (const H of R) {
        const K = H;
        if (typeof K.name != "string") throw new Error(u("templates.missingName"));
        const O = {};
        for (const [Y, Q] of Object.entries(K.values ?? {})) O[Y] = String(Q);
        $.push({ name: K.name, values: O });
      }
      c($), e.say(it("templates.loadedVariants", $.length, { file: N.name }));
    });
  }
  async function _(M) {
    const N = M.currentTarget.files?.[0];
    M.currentTarget.value = "";
    const R = x;
    w(null), !(!N || !R) && await e.guard(u("templates.importImage"), async () => {
      const $ = e.project();
      if (!$) return;
      const H = await ks($, N);
      k(R, H.asset.id), await e.refresh(), a((K) => new Map(K)), e.say(u("templates.importedImage", { file: N.name, slot: R }));
    });
  }
  const V = e.document()?.assets ?? [];
  return /* @__PURE__ */ s.jsxs(fe, { component: "section", id: "templates", className: v ? "templates open" : "templates", hidden: !m, gap: "md", "aria-label": u("templates.drawerLabel"), children: [
    /* @__PURE__ */ s.jsxs(we, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ s.jsxs("div", { children: [
        /* @__PURE__ */ s.jsx(X, { size: "xs", c: "dimmed", children: u("templates.workspace") }),
        /* @__PURE__ */ s.jsx(X, { component: "h2", fw: 700, children: u("templates.buildVariants") })
      ] }),
      /* @__PURE__ */ s.jsx(te, { id: "templates-close", type: "button", variant: "subtle", title: u("templates.close"), "aria-label": u("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 18rem), 1fr))", gap: "var(--mantine-spacing-md)" }, children: [
      /* @__PURE__ */ s.jsxs(fe, { gap: "sm", children: [
        /* @__PURE__ */ s.jsx(X, { component: "h3", fw: 600, children: u("templates.fillSlots") }),
        /* @__PURE__ */ s.jsx(fe, { id: "slot-form", gap: "sm", children: n.map((M) => {
          const N = Yd(M), R = r.get(M.name) ?? (N === "color" ? "#000000" : "");
          return /* @__PURE__ */ s.jsxs(fe, { gap: 4, "data-slot": M.name, children: [
            N === "image" ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
              /* @__PURE__ */ s.jsx(Vo, { label: `${M.name}${M.required ? " *" : ""}`, title: M.description ?? void 0, "data-slot": M.name, value: r.get(M.name) ?? "", onChange: ($) => k(M.name, $ ?? ""), data: [{ value: "", label: u(V.length ? "templates.leaveAsIs" : "templates.noImages") }, ...V.map(($) => ({ value: $.id, label: $.path }))] }),
              /* @__PURE__ */ s.jsx(te, { type: "button", size: "xs", variant: "default", onClick: () => {
                w(M.name), C.current?.click();
              }, children: u("templates.importButton") })
            ] }) : N === "color" ? /* @__PURE__ */ s.jsx(We, { type: "color", label: `${M.name}${M.required ? " *" : ""}`, title: M.description ?? void 0, "data-slot": M.name, value: R, onChange: ($) => k(M.name, $.currentTarget.value) }) : /* @__PURE__ */ s.jsx(We, { label: `${M.name}${M.required ? " *" : ""}`, title: M.description ?? void 0, "data-slot": M.name, value: R, onChange: ($) => k(M.name, $.currentTarget.value) }),
            M.description && /* @__PURE__ */ s.jsx(X, { size: "xs", c: "dimmed", children: M.description })
          ] }, M.name);
        }) }),
        /* @__PURE__ */ s.jsx("input", { ref: C, id: "slot-image-file", type: "file", accept: "image/*,.svg", hidden: !0, onChange: (M) => {
          _(M);
        } }),
        /* @__PURE__ */ s.jsxs(we, { align: "end", wrap: "wrap", children: [
          /* @__PURE__ */ s.jsx(te, { id: "preview-variant", type: "button", onClick: () => {
            z(u("templates.preview"), [{ name: "preview", values: A() }]);
          }, children: u("templates.preview") }),
          /* @__PURE__ */ s.jsx(We, { id: "variant-name", label: u("templates.variantName"), value: l, onChange: (M) => d(M.currentTarget.value) }),
          /* @__PURE__ */ s.jsx(te, { id: "add-variant", type: "button", variant: "default", onClick: () => {
            const M = l.trim();
            if (!M) {
              e.say(u("templates.variantNameRequired"), "error");
              return;
            }
            c((N) => [...N, { name: M, values: A() }]), d(""), e.say(u("templates.addedToBatch", { name: M }));
          }, children: u("templates.addToBatch") })
        ] })
      ] }),
      /* @__PURE__ */ s.jsxs(fe, { gap: "sm", children: [
        /* @__PURE__ */ s.jsx(X, { component: "h3", fw: 600, children: u("templates.batch") }),
        /* @__PURE__ */ s.jsx(fe, { component: "ol", id: "variant-rows", gap: "xs", m: 0, p: 0, children: i.map((M, N) => /* @__PURE__ */ s.jsx(Dt, { component: "li", withBorder: !0, p: "xs", children: /* @__PURE__ */ s.jsxs(we, { justify: "space-between", align: "flex-start", wrap: "nowrap", children: [
          /* @__PURE__ */ s.jsxs(fe, { gap: 2, style: { minWidth: 0 }, children: [
            /* @__PURE__ */ s.jsx(X, { fw: 600, children: M.name }),
            /* @__PURE__ */ s.jsx(X, { size: "xs", c: "dimmed", children: Object.entries(M.values).map(([R, $]) => `${R}=${$}`).join("  ") })
          ] }),
          /* @__PURE__ */ s.jsx(te, { type: "button", size: "xs", variant: "subtle", onClick: () => c((R) => R.filter(($, H) => H !== N)), children: u("templates.removeButton") })
        ] }) }, `${N}-${M.name}`)) }),
        /* @__PURE__ */ s.jsx("input", { ref: T, id: "values-file", type: "file", accept: "application/json,.json,text/csv,.csv", hidden: !0, onChange: (M) => {
          F(M);
        } }),
        /* @__PURE__ */ s.jsxs(we, { wrap: "wrap", children: [
          /* @__PURE__ */ s.jsx(te, { id: "load-values", type: "button", variant: "default", onClick: () => T.current?.click(), children: u("templates.loadJson") }),
          /* @__PURE__ */ s.jsx(te, { id: "render-batch", type: "button", disabled: !i.length, onClick: () => {
            z(u("templates.renderBatch"), i);
          }, children: i.length ? it("templates.renderVariants", i.length) : u("templates.renderBatch") }),
          /* @__PURE__ */ s.jsx(te, { id: "clear-batch", type: "button", variant: "default", disabled: !i.length, onClick: () => c([]), children: u("templates.clear") })
        ] })
      ] }),
      /* @__PURE__ */ s.jsxs(fe, { gap: "sm", children: [
        /* @__PURE__ */ s.jsx(X, { component: "h3", fw: 600, children: u("templates.renderedVariants") }),
        /* @__PURE__ */ s.jsx("div", { id: "gallery", style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(12rem, 1fr))", gap: "var(--mantine-spacing-sm)" }, children: p.map(({ variant: M, url: N }) => /* @__PURE__ */ s.jsxs(Dt, { component: "figure", withBorder: !0, p: "sm", m: 0, children: [
          /* @__PURE__ */ s.jsx("img", { src: N, alt: u("templates.variantAlt", { name: M.name }), decoding: "async", style: { display: "block", width: "100%", height: "auto" } }),
          /* @__PURE__ */ s.jsxs(fe, { component: "figcaption", gap: 4, mt: "sm", children: [
            /* @__PURE__ */ s.jsx(X, { component: "strong", children: M.name }),
            /* @__PURE__ */ s.jsx(X, { size: "xs", children: u("templates.bytesSize", { width: xe(M.width), height: xe(M.height), bytes: xe(M.bytes) }) }),
            /* @__PURE__ */ s.jsx(X, { component: "code", size: "xs", title: M.hash, children: M.hash.replace(/^sha256:/, "").slice(0, 12) }),
            /* @__PURE__ */ s.jsx(te, { type: "button", variant: "default", size: "xs", onClick: () => {
              P(M.name);
            }, children: u("templates.downloadButton") })
          ] })
        ] }, `${M.name}-${M.hash}`)) })
      ] })
    ] })
  ] });
}
function Sj(e) {
  const t = xj("templates-mantine-mount"), n = { current: null };
  return ze("templates", t, /* @__PURE__ */ s.jsx(jj, { host: e, projectController: n })), {
    projectChanged: async (o) => {
      await n.current?.projectChanged(o);
    },
    draft: () => n.current?.draft() ?? { values: /* @__PURE__ */ new Map(), batch: [], variantName: "" },
    setOpen: (o) => n.current?.setOpen(o),
    isVisible: () => n.current?.isVisible() ?? !1
  };
}
function Xd(e, t) {
  return !!(e?.group && t?.group && e.group.set === t.group.set);
}
const zi = "application/x-assemblash-tab";
function Cj({ images: e, id: t, revision: n }) {
  const o = f.useRef(null);
  return f.useEffect(() => {
    if (n !== null && o.current)
      return e.watch(o.current, t, `${Hg(t)}?view=tab`);
  }, [e, t, n]), /* @__PURE__ */ s.jsx("span", { className: "project-tab-thumb", "aria-hidden": "true", children: /* @__PURE__ */ s.jsx("img", { ref: o, alt: "", "data-tab-thumbnail": t, draggable: !1 }) });
}
function kj({ host: e, bind: t }) {
  Te();
  const [n, o] = f.useState([]), [r, a] = f.useState(null), i = f.useRef(null), c = f.useRef(null);
  f.useEffect(() => {
    t(o);
  }, [t]), f.useEffect(() => {
    const v = i.current;
    v && (i.current = null, c.current?.querySelector(`[data-tab-id="${CSS.escape(v)}"]`)?.focus());
  }, [n]);
  const l = n.find((v) => v.active)?.id ?? null;
  if (f.useEffect(() => {
    l !== null && c.current?.querySelector(`[data-tab-id="${CSS.escape(l)}"]`)?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [l, n.length]), n.length === 0) return null;
  const d = n.some((v) => v.active), p = (v) => {
    const y = n[(v + n.length) % n.length];
    y && c.current?.querySelector(`[data-tab-id="${CSS.escape(y.id)}"]`)?.focus();
  }, h = (v, y, x) => {
    const w = v.key === "ArrowLeft" ? -1 : v.key === "ArrowRight" ? 1 : 0;
    if ((w !== 0 || ["Home", "End", "Delete"].includes(v.key)) && v.stopPropagation(), w !== 0 && v.altKey && v.shiftKey) {
      v.preventDefault(), i.current = x.id, e.move(x.id, y + w);
      return;
    }
    w !== 0 ? (v.preventDefault(), p(y + w)) : v.key === "Home" || v.key === "End" ? (v.preventDefault(), p(v.key === "Home" ? 0 : n.length - 1)) : v.key === "Delete" && (v.preventDefault(), e.close(x.id));
  }, m = (v, y) => {
    v.button === 1 && (v.preventDefault(), e.close(y));
  }, g = (v, y) => {
    const x = v.currentTarget.getBoundingClientRect();
    return v.clientX > x.left + x.width / 2 ? y + 1 : y;
  };
  return /* @__PURE__ */ s.jsx(
    "div",
    {
      ref: c,
      className: "project-tabs",
      role: "tablist",
      "aria-label": u("tabs.label"),
      title: u("tabs.reorderHint"),
      onDragLeave: (v) => {
        v.currentTarget.contains(v.relatedTarget) || a(null);
      },
      children: n.map((v, y) => {
        const x = v.group, w = !!x && !Xd(n[y - 1], v), E = !!x && !Xd(v, n[y + 1]), j = x ? u("tabs.page", { page: x.page, count: x.count, set: x.set }) : "", C = [v.name, j, v.changed ? u("tabs.changed") : ""].filter(Boolean).join(" — ");
        return /* @__PURE__ */ s.jsxs(
          "div",
          {
            className: "project-tab",
            "data-active": v.active || void 0,
            "data-changed": v.changed || void 0,
            "data-page-set": x?.set,
            "data-page-number": x?.page,
            "data-group-start": w || void 0,
            "data-group-end": E || void 0,
            "data-drop": r === y ? "before" : r === y + 1 && y === n.length - 1 ? "after" : void 0,
            draggable: !0,
            onDragStart: (T) => {
              T.dataTransfer.setData(zi, v.id), T.dataTransfer.effectAllowed = "move";
            },
            onDragOver: (T) => {
              T.dataTransfer.types.includes(zi) && (T.preventDefault(), T.dataTransfer.dropEffect = "move", a(g(T, y)));
            },
            onDrop: (T) => {
              const D = T.dataTransfer.getData(zi);
              if (a(null), !D) return;
              T.preventDefault();
              const A = n.findIndex((I) => I.id === D);
              let k = g(T, y);
              A >= 0 && A < k && (k -= 1), e.move(D, k);
            },
            onDragEnd: () => a(null),
            children: [
              w && x ? /* @__PURE__ */ s.jsxs("span", { className: "project-tab-group-label", "data-group-label": x.set, title: u("tabs.groupLabel", { set: x.set }), children: [
                /* @__PURE__ */ s.jsx("i", { className: "ph ph-files", "aria-hidden": "true" }),
                x.set
              ] }) : null,
              /* @__PURE__ */ s.jsxs(
                on,
                {
                  className: "project-tab-button",
                  role: "tab",
                  id: `project-tab-${v.id}`,
                  "data-tab-id": v.id,
                  "aria-selected": v.active,
                  tabIndex: v.active || !d && y === 0 ? 0 : -1,
                  title: C,
                  onClick: () => e.activate(v.id),
                  onAuxClick: (T) => m(T, v.id),
                  onMouseDown: (T) => {
                    T.button === 1 && T.preventDefault();
                  },
                  onKeyDown: (T) => h(T, y, v),
                  children: [
                    x && /* @__PURE__ */ s.jsx("span", { className: "project-tab-page", "data-tab-page": x.page, "aria-hidden": "true", children: x.page }),
                    /* @__PURE__ */ s.jsx(Cj, { id: v.id, revision: v.revision, images: e.images }),
                    /* @__PURE__ */ s.jsx("span", { className: "project-tab-name", children: v.name }),
                    j ? /* @__PURE__ */ s.jsx("span", { className: "sr-only", children: `, ${j}` }) : null,
                    v.changed ? /* @__PURE__ */ s.jsx("span", { className: "project-tab-marker", "data-tab-marker": v.id, role: "img", "aria-label": u("tabs.changed") }) : null
                  ]
                }
              ),
              /* @__PURE__ */ s.jsx(
                Ts,
                {
                  size: "sm",
                  className: "project-tab-close",
                  "data-tab-close": v.id,
                  tabIndex: -1,
                  "aria-label": u("tabs.close", { name: v.name }),
                  title: u("tabs.close", { name: v.name }),
                  onClick: () => e.close(v.id)
                }
              )
            ]
          },
          v.id
        );
      })
    }
  );
}
function Ej(e, t) {
  let n = [], o = null;
  const r = (a) => {
    o = a, a(n);
  };
  return ze("project-tabs", t, /* @__PURE__ */ s.jsx(kj, { host: e, bind: r })), {
    setTabs(a) {
      n = a, o?.(a);
    }
  };
}
const cc = (e) => e.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase();
function Nj(e) {
  return e.map((t) => ({
    item: t,
    text: cc(t.label),
    extra: cc(`${t.group} ${t.keywords ?? ""}`)
  }));
}
function Jd(e, t) {
  const n = e.indexOf(t);
  if (n === 0) return e.length === t.length ? 0 : 1;
  if (n > 0) return (e[n - 1] === " " ? 2 : 3) + n / (e.length + 1);
  let o = -1, r = -1;
  for (const a of t) {
    if (r = e.indexOf(a, r + 1), r < 0) return 1 / 0;
    o < 0 && (o = r);
  }
  return 5 + (r - o + 1 - t.length) * 0.1 + o * 0.01;
}
function Pj(e, t, n = 60) {
  const o = cc(t.trim()).split(/\s+/).filter(Boolean);
  if (!o.length) return e.slice(0, n).map((a) => a.item);
  const r = [];
  for (const { item: a, text: i, extra: c } of e) {
    let l = 0;
    for (const d of o)
      if (l += Math.min(Jd(i, d), 4 + Jd(c, d)), !Number.isFinite(l)) break;
    Number.isFinite(l) && r.push({ item: a, rank: l });
  }
  return r.sort((a, i) => a.rank - i.rank).slice(0, n).map((a) => a.item);
}
function Tj(e) {
  return e === "canvas" ? u("shortcuts.canvasOnly") : e === "tabs" ? u("shortcuts.inTabs") : e === "tree" ? u("shortcuts.inTree") : e === "text" ? u("shortcuts.inText") : "";
}
function Mj() {
  return /* @__PURE__ */ s.jsxs(fe, { gap: "sm", id: "shortcut-list", children: [
    _u.map(({ id: e, label: t, bindings: n }) => /* @__PURE__ */ s.jsxs(we, { gap: "xs", justify: "space-between", className: "shortcut-row", children: [
      /* @__PURE__ */ s.jsx(X, { size: "sm", children: u(t) }),
      /* @__PURE__ */ s.jsx(we, { gap: 4, children: n.map(({ keys: o, scope: r }) => /* @__PURE__ */ s.jsxs("span", { className: "shortcut-binding", children: [
        Tj(r),
        " ",
        /* @__PURE__ */ s.jsx(Bn, { size: "sm", children: ed(o) })
      ] }, o)) })
    ] }, e)),
    /* @__PURE__ */ s.jsx(X, { size: "sm", children: u("canvas.resizeHelp") }),
    /* @__PURE__ */ s.jsx(X, { size: "sm", children: u("properties.scrub") }),
    /* @__PURE__ */ s.jsxs(we, { justify: "space-between", children: [
      /* @__PURE__ */ s.jsx(X, { size: "sm", children: u("canvas.zoomLabel") }),
      /* @__PURE__ */ s.jsxs(Bn, { size: "sm", children: [
        ed("Mod"),
        " + ",
        u("shortcuts.wheel")
      ] })
    ] })
  ] });
}
function Rj({ commands: e, choose: t }) {
  const [n, o] = f.useState(""), [r, a] = f.useState(0), i = f.useRef(null), c = f.useMemo(() => Nj(e), [e]), l = f.useMemo(() => Pj(c, n), [c, n]);
  return f.useLayoutEffect(() => {
    i.current?.children[r]?.scrollIntoView({ block: "nearest" });
  }, [r, l]), /* @__PURE__ */ s.jsxs(fe, { gap: "sm", children: [
    /* @__PURE__ */ s.jsx(
      We,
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
        leftSection: /* @__PURE__ */ s.jsx("i", { className: "ph ph-magnifying-glass", "aria-hidden": "true" }),
        onChange: (d) => {
          o(d.currentTarget.value), a(0);
        },
        onKeyDown: (d) => {
          d.nativeEvent.isComposing || !l.length || (d.key === "ArrowUp" || d.key === "ArrowDown" ? (d.preventDefault(), a((r + (d.key === "ArrowUp" ? -1 : 1) + l.length) % l.length)) : d.key === "Enter" && l[r] && (d.preventDefault(), t(l[r])));
        }
      }
    ),
    /* @__PURE__ */ s.jsx("div", { id: "command-results", ref: i, role: "listbox", "aria-label": u("commands.title"), children: l.map((d, p) => /* @__PURE__ */ s.jsxs(
      on,
      {
        type: "button",
        className: "command-option",
        role: "option",
        "aria-selected": r === p,
        id: `command-option-${p}`,
        tabIndex: -1,
        "data-command-id": d.id,
        onMouseMove: () => a(p),
        onClick: () => t(d),
        children: [
          /* @__PURE__ */ s.jsx("i", { className: `ph ${d.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ s.jsx(X, { component: "span", size: "sm", truncate: !0, title: d.label, children: d.label }),
          /* @__PURE__ */ s.jsx(X, { component: "span", size: "xs", c: "dimmed", truncate: !0, children: d.group }),
          d.hint && /* @__PURE__ */ s.jsx(Bn, { size: "xs", children: d.hint })
        ]
      },
      d.id
    )) }),
    !l.length && /* @__PURE__ */ s.jsx(X, { role: "status", size: "sm", c: "dimmed", children: u("commands.empty") }),
    /* @__PURE__ */ s.jsxs(we, { gap: "xs", justify: "flex-end", children: [
      /* @__PURE__ */ s.jsx(Bn, { children: "↵" }),
      /* @__PURE__ */ s.jsx(X, { size: "xs", c: "dimmed", children: u("commands.choose") }),
      /* @__PURE__ */ s.jsx(Bn, { children: "Esc" }),
      /* @__PURE__ */ s.jsx(X, { size: "xs", c: "dimmed", children: u("common.close") })
    ] })
  ] });
}
function Ij(e) {
  let t = !1, n = () => {
  };
  function o() {
    Te();
    const [r, a] = f.useState(null);
    f.useLayoutEffect(() => {
      n = (c) => {
        t = c !== null, a(c);
      };
    }, []);
    const i = () => n(null);
    return /* @__PURE__ */ s.jsx(
      Qe,
      {
        opened: r !== null,
        onClose: i,
        size: "lg",
        id: "command-dialog",
        transitionProps: { duration: 0 },
        title: u(r === "shortcuts" ? "shortcuts.title" : "commands.title"),
        closeButtonProps: { "aria-label": u("common.close") },
        children: r === "shortcuts" ? /* @__PURE__ */ s.jsx(Mj, {}) : r && /* @__PURE__ */ s.jsx(Rj, { commands: r, choose: (c) => {
          i(), requestAnimationFrame(() => c.run());
        } })
      }
    );
  }
  return ze("command-palette", e, /* @__PURE__ */ s.jsx(o, {})), {
    isOpen: () => t,
    open: (r) => n(r),
    shortcuts: () => n("shortcuts")
  };
}
const _r = (e) => /* @__PURE__ */ s.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" }), Zd = {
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
function _h({ kind: e, operation: t }) {
  return e === "undone" ? u("activity.undone") : e === "redone" ? u("activity.redone") : e === "batchApplied" ? u("activity.batch") : t && Object.hasOwn(Zd, t) ? u(Zd[t]) : u("activity.changed");
}
function Bh(e) {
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
function Aj() {
  Te();
  const e = Bu("agents");
  return e.length === 0 ? null : /* @__PURE__ */ s.jsxs("section", { className: "activity-presence", children: [
    /* @__PURE__ */ s.jsx("strong", { children: it("agents.connected", e.length) }),
    /* @__PURE__ */ s.jsx("ul", { children: e.map(({ name: t, tool: n }, o) => /* @__PURE__ */ s.jsxs("li", { children: [
      _r(n ? "pulse" : "robot"),
      /* @__PURE__ */ s.jsx("bdi", { title: t, children: t || u("activity.agent") }),
      n && /* @__PURE__ */ s.jsx("bdi", { className: "activity-tool", title: n, children: n })
    ] }, o)) })
  ] });
}
function Vh(e) {
  const t = e === "pseudo" ? "en" : e;
  return {
    short: new Intl.DateTimeFormat(t, { timeStyle: "medium" }),
    full: new Intl.DateTimeFormat(t, { dateStyle: "medium", timeStyle: "medium" })
  };
}
const Dj = f.memo(function({ entry: t, workspace: n, dates: o, onAction: r }) {
  Te();
  const a = f.useId(), i = t.source === "cli" ? "cli" : t.actor.kind, c = Bh(i), l = i === "human" && t.actor.detail === "reference UI" ? null : t.actor.detail, d = t.recordedAt ? new Date(t.recordedAt) : null, p = t.layerName || t.layerId, h = t.actor.kind === "agent" && (t.kind === "applied" || t.kind === "batchApplied"), m = p && u("activity.focus", { layer: p });
  return /* @__PURE__ */ s.jsxs(
    "li",
    {
      className: "activity-row",
      "data-actor": i,
      "data-project": t.project,
      "data-transaction": t.transaction,
      children: [
        /* @__PURE__ */ s.jsxs("div", { className: "activity-byline", children: [
          /* @__PURE__ */ s.jsx("span", { className: "activity-badge", children: c }),
          i === "cli" && t.actor.kind === "agent" && /* @__PURE__ */ s.jsx("span", { className: "activity-badge", children: u("activity.agent") }),
          l && l !== c && /* @__PURE__ */ s.jsx("bdi", { className: "activity-name", title: l, children: l }),
          d && Number.isFinite(d.valueOf()) && /* @__PURE__ */ s.jsx("time", { dateTime: d.toISOString(), title: o.full.format(d), children: o.short.format(d) })
        ] }),
        n && /* @__PURE__ */ s.jsx("bdi", { className: "activity-project", title: t.project, children: t.projectName || t.project }),
        /* @__PURE__ */ s.jsx("strong", { className: "activity-operation", children: _h(t) }),
        t.layerId && m && /* @__PURE__ */ s.jsx(
          te,
          {
            className: "activity-focus",
            type: "button",
            size: "compact-xs",
            color: "gray",
            variant: "subtle",
            title: t.canFocus ? m : u("activity.layerMissing"),
            "aria-label": m,
            disabled: !t.canFocus,
            leftSection: _r("crosshair"),
            onClick: () => {
              r?.(), td().focus(t);
            },
            children: /* @__PURE__ */ s.jsx("bdi", { children: p })
          }
        ),
        h && /* @__PURE__ */ s.jsxs("div", { className: "activity-revert", children: [
          /* @__PURE__ */ s.jsx(
            te,
            {
              className: "activity-undo",
              type: "button",
              size: "compact-xs",
              variant: "default",
              disabled: !t.canUndo,
              "aria-describedby": t.canUndo ? void 0 : a,
              leftSection: _r("arrow-counter-clockwise"),
              onClick: () => {
                r?.(), td().undo(t);
              },
              children: u("activity.undo")
            }
          ),
          !t.canUndo && /* @__PURE__ */ s.jsx("small", { id: a, children: u(t.canUndo === void 0 ? "activity.unsupported" : "activity.laterChanges") })
        ] })
      ]
    }
  );
});
function Hh({ scope: e, onAction: t }) {
  Te();
  const n = Bu(e), o = hr(), r = f.useMemo(() => Vh(o), [o]);
  return /* @__PURE__ */ s.jsxs("div", { className: "activity-view", children: [
    /* @__PURE__ */ s.jsx(Aj, {}),
    n.length === 0 ? /* @__PURE__ */ s.jsxs("p", { className: "activity-empty", children: [
      _r("pulse"),
      u(e === "workspace" ? "activity.emptyWorkspace" : "activity.emptyProject")
    ] }) : /* @__PURE__ */ s.jsx("ol", { className: "activity-feed", "aria-label": u(e === "workspace" ? "activity.workspace" : "activity.tab"), children: n.map((a) => /* @__PURE__ */ s.jsx(
      Dj,
      {
        entry: a,
        workspace: e === "workspace",
        dates: r,
        onAction: t
      },
      `${a.project}/${a.transaction}`
    )) })
  ] });
}
function Lj() {
  Te();
  const [e, t] = f.useState(!1), n = f.useCallback(() => t(!1), []);
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx(
      te,
      {
        id: "home-activity-toggle",
        type: "button",
        variant: "default",
        leftSection: _r("pulse"),
        "aria-haspopup": "dialog",
        "aria-expanded": e,
        onClick: () => t(!0),
        children: u("activity.tab")
      }
    ),
    /* @__PURE__ */ s.jsx(
      Qe,
      {
        opened: e,
        onClose: n,
        title: u("activity.workspace"),
        closeButtonProps: { "aria-label": u("common.close") },
        size: "sm",
        centered: !0,
        children: e && /* @__PURE__ */ s.jsx("div", { id: "home-activity", children: /* @__PURE__ */ s.jsx(Hh, { scope: "workspace", onAction: n }) })
      }
    )
  ] });
}
const Vn = (e) => /* @__PURE__ */ s.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" });
function Br(e) {
  return e.name ?? (e.type === "text" ? e.text : e.type) ?? e.type;
}
function Oj(e) {
  return e.type === "shape" ? { rect: "ph-square", ellipse: "ph-circle", line: "ph-line-segment", path: "ph-bezier-curve" }[Ic(e) ?? ""] ?? "ph-shapes" : { text: "ph-text-t", image: "ph-image", svg: "ph-pen-nib", group: "ph-stack" }[e.type] ?? "ph-square";
}
function $j({ layer: e, offset: t, source: n }) {
  const o = f.useRef(null), r = f.useRef(n);
  r.current = n;
  const a = n && qg(e) ? Wg(e, n, t) : null, [i, c] = f.useState(!1), [l, d] = f.useState(() => a ? nd(a) : null);
  return f.useEffect(() => {
    if (!o.current || typeof IntersectionObserver > "u") return;
    const p = new IntersectionObserver((h) => c(h.some((m) => m.isIntersecting)));
    return p.observe(o.current), () => p.disconnect();
  }, []), f.useEffect(() => {
    if (!a) {
      d(null);
      return;
    }
    const p = nd(a);
    if (p) {
      d(p);
      return;
    }
    if (!i) return;
    const h = n.project;
    return Ug(h, a, () => {
      const m = r.current;
      return m && m.project === h ? Kg(e, m, t) : null;
    }, d);
  }, [a, i]), /* @__PURE__ */ s.jsxs(oe, { ref: o, className: "layer-icon", "data-thumbnail": l ? "" : void 0, children: [
    Vn(Oj(e)),
    l ? /* @__PURE__ */ s.jsx("img", { className: "layer-thumb", src: l, alt: "", draggable: !1 }) : null
  ] });
}
function Aa({ name: e, label: t }) {
  return /* @__PURE__ */ s.jsx("span", { className: "layer-mark", role: "img", title: u(t), "aria-label": u(t), children: Vn(e) });
}
function zj({ layer: e, finish: t }) {
  const n = f.useRef(null), o = f.useRef(!1);
  f.useEffect(() => {
    n.current?.focus(), n.current?.select();
  }, []);
  const r = (a) => {
    o.current || (o.current = !0, t(a ? n.current?.value.trim() ?? "" : null));
  };
  return /* @__PURE__ */ s.jsx(
    We,
    {
      ref: n,
      size: "xs",
      autoFocus: !0,
      defaultValue: Br(e),
      classNames: { input: "layer-rename" },
      "aria-label": u("layers.renameHint"),
      onClick: (a) => a.stopPropagation(),
      onBlur: () => r(!0),
      onKeyDown: (a) => {
        a.stopPropagation(), (a.key === "Enter" || a.key === "Escape") && (a.preventDefault(), r(a.key === "Enter"));
      }
    }
  );
}
function Fj({ layer: e, depth: t, parent: n, offset: o, inheritedGuard: r, snapshot: a, commands: i, elementProps: c, renaming: l, startRename: d, finishRename: p, expanded: h, hasChildren: m, toggleExpanded: g }) {
  const [v, y] = f.useState(!1), [x, w] = f.useState(!1), E = f.useRef(null);
  f.useEffect(() => () => {
    E.current && clearTimeout(E.current.timer);
  }, []);
  const j = a.selectedIds.includes(e.id), C = !r && Lr(e), T = r || !!ns(e), D = !r && !e.protected && !e.readOnly, A = (I, P) => {
    j || i.select(e.id, !1), i.contextMenu?.(e.id, I, P);
  }, k = () => {
    E.current && clearTimeout(E.current.timer);
  };
  return /* @__PURE__ */ s.jsx(
    oe,
    {
      ...c,
      className: `${c.className} layer${j ? " selected" : ""}${T ? " guarded" : ""}${e.visible === !1 ? " hidden-layer" : ""}${v ? " dragging" : ""}${x ? " drop-target" : ""}`,
      "data-id": e.id,
      "data-type": e.type,
      "data-parent": n ?? "",
      style: { ...c.style, "--layer-depth": t },
      draggable: C,
      onClick: (I) => {
        if (E.current?.fired) {
          E.current = null;
          return;
        }
        c.onClick(I), i.select(e.id, I.shiftKey || I.ctrlKey || I.metaKey);
      },
      onContextMenu: (I) => {
        I.preventDefault(), A(I.clientX, I.clientY);
      },
      onPointerDown: (I) => {
        if (I.pointerType !== "touch" || !i.contextMenu) return;
        k();
        const P = I.clientX, z = I.clientY;
        E.current = { x: P, y: z, fired: !1, timer: setTimeout(() => {
          E.current && (E.current.fired = !0), A(P, z);
        }, 450) };
      },
      onPointerMove: (I) => {
        E.current && Math.hypot(I.clientX - E.current.x, I.clientY - E.current.y) > 8 && k();
      },
      onPointerUp: k,
      onPointerCancel: k,
      onDragStart: (I) => {
        I.dataTransfer.setData("text/plain", e.id), y(!0);
      },
      onDragEnd: () => {
        y(!1), w(!1);
      },
      onDragOver: (I) => {
        I.preventDefault(), w(!0);
      },
      onDragLeave: () => w(!1),
      onDrop: (I) => {
        I.preventDefault(), w(!1);
        const P = I.dataTransfer.getData("text/plain");
        if (!P || P === e.id || !a.document) return;
        const z = Oe(Re(a.document)), L = n ? z.find((V) => V.layer.id === n)?.layer : null, F = L?.type === "group" ? L.children ?? [] : Re(a.document), _ = Math.max(0, F.findIndex((V) => V.id === e.id) + 1);
        i.reorder(P, e.id, e.type === "group" ? { at: "in", parent: e.id } : n ? { at: "in", parent: n, index: _ } : { at: "root", index: _ });
      },
      children: /* @__PURE__ */ s.jsxs(we, { gap: 6, wrap: "nowrap", children: [
        m ? /* @__PURE__ */ s.jsx(
          nn,
          {
            className: "layer-control layer-caret",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-layer-toggle": e.id,
            title: u(h ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-label": u(h ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-expanded": h,
            onClick: (I) => {
              I.stopPropagation(), g();
            },
            children: Vn(h ? "ph-caret-down" : "ph-caret-right")
          }
        ) : /* @__PURE__ */ s.jsx("span", { className: "layer-caret", "aria-hidden": "true" }),
        /* @__PURE__ */ s.jsx($j, { layer: e, offset: o, source: a.thumbnails ?? null }),
        /* @__PURE__ */ s.jsx(oe, { style: { flex: 1, minWidth: 0 }, children: l ? /* @__PURE__ */ s.jsx(zj, { layer: e, finish: (I) => {
          p(), I !== null && I !== (e.name ?? "") && i.rename(e.id, I);
        } }) : /* @__PURE__ */ s.jsx(
          X,
          {
            component: "span",
            className: "name",
            size: "sm",
            truncate: !0,
            title: ns(e) ?? u("layers.renameHint"),
            onDoubleClick: (I) => {
              I.stopPropagation(), C && d();
            },
            children: Br(e)
          }
        ) }),
        /* @__PURE__ */ s.jsx("span", { className: "layer-slot", children: D ? /* @__PURE__ */ s.jsx(
          nn,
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
            children: Vn(e.locked ? "ph-lock" : "ph-lock-open")
          }
        ) : e.protected ? /* @__PURE__ */ s.jsx(Aa, { name: "ph-shield-check", label: "layers.protectedMark" }) : e.readOnly ? /* @__PURE__ */ s.jsx(Aa, { name: "ph-shield", label: "layers.readOnlyMark" }) : e.locked ? /* @__PURE__ */ s.jsx(Aa, { name: "ph-lock", label: "layers.lockedMark" }) : null }),
        /* @__PURE__ */ s.jsx("span", { className: "layer-slot", children: C ? /* @__PURE__ */ s.jsx(
          nn,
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
            children: Vn(e.visible === !1 ? "ph-eye-slash" : "ph-eye")
          }
        ) : e.visible === !1 ? /* @__PURE__ */ s.jsx(Aa, { name: "ph-eye-slash", label: "layers.hiddenMark" }) : null })
      ] })
    }
  );
}
function _j({ snapshot: e, commands: t }) {
  Te();
  const [n, o] = f.useState(null), [r, a] = f.useState({}), i = e.document ? Re(e.document) : [], c = f.useMemo(() => {
    const h = e.query.trim().toLowerCase(), m = (y) => Br(y).toLowerCase().includes(h) || y.type === "group" && (y.children ?? []).some(m), g = (y, x) => {
      const w = y.transform;
      return x && !w.rotation && !w.flipHorizontal && !w.flipVertical ? { x: x.x + w.x, y: x.y + w.y } : null;
    }, v = (y, x, w, E) => [...y].reverse().filter((j) => !h || m(j)).map((j) => ({
      value: j.id,
      label: Br(j),
      layer: j,
      parent: x,
      guarded: w,
      offset: E,
      ...j.type === "group" ? { children: v(j.children ?? [], j.id, w || !Lr(j), g(j, E)) } : {}
    }));
    return v(e.document ? Re(e.document) : [], null, !1, { x: 0, y: 0 });
  }, [e.document, e.query]), l = f.useMemo(() => {
    const h = /* @__PURE__ */ new Map(), m = (g) => {
      for (const v of g)
        h.set(v.value, v), v.children && m(v.children);
    };
    return m(c), h;
  }, [c]), d = f.useMemo(() => Object.fromEntries([...l.keys()].map((h) => [h, r[h] ?? !0])), [l, r]), p = hh({
    multiple: !0,
    selectedState: [...e.selectedIds],
    expandedState: d,
    onExpandedStateChange: a,
    onSelectedStateChange(h) {
      if (h.length) {
        t.select(h[0], !1);
        for (const m of h.slice(1)) t.select(m, !0);
      }
    }
  });
  return c.length ? /* @__PURE__ */ s.jsx(
    ri,
    {
      id: "layers",
      "aria-label": u("layers.tab"),
      data: c,
      tree: p,
      m: 0,
      p: 0,
      expandOnClick: !1,
      expandOnSpace: !1,
      selectOnClick: !1,
      allowRangeSelection: !1,
      onKeyDown: (h) => {
        const m = h.target;
        if (m.getAttribute("role") !== "treeitem" && !m.classList.contains("layer")) return;
        const g = l.get(m.dataset.value ?? "");
        if (g && (h.key === "F2" && (h.preventDefault(), h.stopPropagation(), !g.guarded && Lr(g.layer) && o(g.value)), (h.key === "Enter" || h.key === " ") && (h.preventDefault(), h.stopPropagation(), t.select(g.value, h.shiftKey || h.ctrlKey || h.metaKey)), h.key === "F10" && h.shiftKey)) {
          h.preventDefault(), h.stopPropagation(), e.selectedIds.includes(g.value) || t.select(g.value, !1);
          const v = (m.classList.contains("layer") ? m : m.querySelector(".layer")).getBoundingClientRect();
          t.contextMenu?.(g.value, v.left + 24, v.top + 24);
        }
      },
      renderNode: ({ node: h, level: m, elementProps: g, expanded: v, hasChildren: y }) => {
        const { layer: x, parent: w, guarded: E, offset: j } = h;
        return /* @__PURE__ */ s.jsx(
          Fj,
          {
            layer: x,
            depth: m - 1,
            parent: w,
            offset: j,
            inheritedGuard: E,
            snapshot: e,
            commands: t,
            elementProps: g,
            renaming: n === x.id,
            startRename: () => o(x.id),
            finishRename: () => o(null),
            expanded: v,
            hasChildren: y,
            toggleExpanded: () => p.toggleExpanded(x.id)
          }
        );
      }
    }
  ) : /* @__PURE__ */ s.jsx(oe, { component: "ul", id: "layers", role: "tree", "aria-label": u("layers.tab"), m: 0, p: 0, style: { listStyle: "none" }, children: /* @__PURE__ */ s.jsx(oe, { component: "li", className: `layers-empty${i.length ? " compact" : ""}`, p: "md", children: /* @__PURE__ */ s.jsxs(fe, { gap: "xs", align: "center", children: [
    /* @__PURE__ */ s.jsx(oe, { children: Vn(i.length ? "ph-magnifying-glass" : "ph-stack-simple") }),
    /* @__PURE__ */ s.jsx(X, { fw: 600, children: u(i.length ? "layers.noMatching" : "layers.none") }),
    /* @__PURE__ */ s.jsx(X, { size: "sm", c: "dimmed", children: u(i.length ? "layers.trySearch" : "layers.emptyHint") })
  ] }) }) });
}
function Bj({ snapshot: e }) {
  Te();
  const t = [...e.history?.entries ?? []].reverse(), n = e.history?.position ?? 0, o = t.find((c) => c.position === n), r = hr(), a = f.useMemo(() => Vh(r), [r]), i = new Map(e.document ? Oe(Re(e.document)).map(({ layer: c }) => [c.id, Br(c).slice(0, 100)]) : []);
  return /* @__PURE__ */ s.jsxs(oe, { component: "ol", id: "history", m: 0, children: [
    t.length === 0 ? /* @__PURE__ */ s.jsx(oe, { component: "li", className: "history-empty", children: /* @__PURE__ */ s.jsx(X, { size: "sm", c: "dimmed", children: u("history.empty") }) }) : null,
    t.map((c) => {
      const l = c.position > n, d = c === o, p = c.recordedAt ? new Date(c.recordedAt) : null, h = _h({ kind: c.kind, operation: c.operation?.op }), m = c.outcome, g = [.../* @__PURE__ */ new Set([...m?.created ?? [], ...m?.changed ?? [], ...m?.removed ?? []])], v = g.length === 1 ? i.get(g[0]) : null, y = v ? `${h} · ${v}` : h, x = c.actor.detail === "reference UI" ? null : c.actor.detail, w = [Bh(c.actor.kind), x].filter(Boolean).join(" · ");
      return /* @__PURE__ */ s.jsxs(
        oe,
        {
          component: "li",
          "aria-current": d ? "step" : void 0,
          className: `history-entry${l ? " undone" : ""}${d ? " current" : ""}`,
          children: [
            /* @__PURE__ */ s.jsx("span", { className: "history-position", children: c.position }),
            /* @__PURE__ */ s.jsxs("span", { className: "history-text", children: [
              /* @__PURE__ */ s.jsx(X, { component: "span", className: "history-kind", size: "sm", truncate: !0, title: y, children: h }),
              v && /* @__PURE__ */ s.jsx(X, { component: "span", size: "xs", truncate: !0, title: v, children: v }),
              /* @__PURE__ */ s.jsxs(X, { component: "span", className: "history-actor", size: "xs", truncate: !0, title: w, children: [
                w,
                p && Number.isFinite(p.getTime()) ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
                  " · ",
                  /* @__PURE__ */ s.jsx(
                    "time",
                    {
                      title: a.full.format(p),
                      dateTime: p.toISOString(),
                      children: a.short.format(p)
                    }
                  )
                ] }) : null
              ] })
            ] }),
            d ? /* @__PURE__ */ s.jsx("span", { className: "history-now", children: u("history.current") }) : null
          ]
        },
        c.transaction
      );
    })
  ] });
}
function Vj({ snapshot: e, commands: t }) {
  Te();
  const [n, o] = f.useState(e.dock ?? "properties");
  f.useEffect(() => {
    e.dock && o(e.dock);
  }, [e.dock]);
  const r = e.document ? Oe(Re(e.document)) : [], a = r.filter((d) => e.selectedIds.includes(d.layer.id)), i = a.length > 0 && a.every((d) => {
    if (!Lr(d.layer)) return !1;
    let p = d.parent;
    for (; p; ) {
      const h = r.find((m) => m.layer.id === p);
      if (!h || !Lr(h.layer)) return !1;
      p = h.parent;
    }
    return !0;
  }), c = i && a.length > 1, l = (d) => {
    (d === "properties" || d === "layers" || d === "history" || d === "activity") && (o(d), t.showDock(d));
  };
  return /* @__PURE__ */ s.jsxs(
    st,
    {
      value: n,
      onChange: l,
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "structure-tabs",
      classNames: { root: "structure-tabs-root", list: "structure-tab-list", tab: "structure-tab", panel: "structure-tab-panel" },
      children: [
        /* @__PURE__ */ s.jsxs(st.List, { "aria-label": u("structure.tabsLabel"), children: [
          /* @__PURE__ */ s.jsx(st.Tab, { id: "properties-tab", value: "properties", children: u("properties.tab") }),
          /* @__PURE__ */ s.jsx(st.Tab, { id: "layers-tab", value: "layers", children: u("layers.tab") }),
          /* @__PURE__ */ s.jsx(st.Tab, { id: "history-tab", value: "history", children: u("history.tab") }),
          /* @__PURE__ */ s.jsx(st.Tab, { id: "activity-tab", value: "activity", "aria-controls": "activity-view", children: u("activity.tab") })
        ] }),
        /* @__PURE__ */ s.jsx(st.Panel, { value: "properties", id: "properties-panel", className: "dock-view", children: /* @__PURE__ */ s.jsx("div", { id: "advanced-inspector" }) }),
        /* @__PURE__ */ s.jsx(st.Panel, { value: "layers", id: "layers-view", className: "dock-view", children: /* @__PURE__ */ s.jsxs(fe, { className: "layers-content", gap: "xs", children: [
          /* @__PURE__ */ s.jsx(
            We,
            {
              id: "layer-search",
              value: e.query,
              disabled: Qd(e.document),
              placeholder: u(Qd(e.document) ? "layers.noSearch" : "layers.searchPlaceholder"),
              "aria-label": u("layers.searchPlaceholder"),
              onChange: (d) => t.setQuery(d.currentTarget.value)
            }
          ),
          /* @__PURE__ */ s.jsx(_j, { snapshot: e, commands: t }),
          /* @__PURE__ */ s.jsxs(we, { className: "structure-actions", gap: "xs", wrap: "nowrap", hidden: !i, children: [
            /* @__PURE__ */ s.jsx(
              te,
              {
                id: "group-layers",
                variant: "default",
                size: "xs",
                hidden: !c,
                disabled: !c,
                leftSection: Vn("ph-stack"),
                onClick: t.groupSelection,
                children: u("layers.groupButton")
              }
            ),
            /* @__PURE__ */ s.jsx(
              te,
              {
                id: "delete-layer",
                variant: "subtle",
                color: "red",
                size: "xs",
                hidden: !i,
                disabled: !i,
                leftSection: Vn("ph-trash"),
                onClick: t.deleteSelection,
                children: u("layers.deleteButton")
              }
            )
          ] })
        ] }) }),
        /* @__PURE__ */ s.jsx(st.Panel, { value: "history", id: "history-view", className: "dock-view", children: /* @__PURE__ */ s.jsx(Bj, { snapshot: e }) }),
        /* @__PURE__ */ s.jsx(st.Panel, { value: "activity", id: "activity-view", "aria-labelledby": "activity-tab", className: "dock-view", children: n === "activity" && /* @__PURE__ */ s.jsx(Hh, { scope: "project" }) })
      ]
    }
  );
}
function Qd(e) {
  return !e || Re(e).length === 0;
}
function Hj(e, t, n) {
  let o = (i) => {
  };
  function r() {
    const [i, c] = f.useState(t);
    return f.useEffect(() => (o = (l) => c({ ...l }), () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ s.jsx(Vj, { snapshot: i, commands: n });
  }
  const a = ze("structure", e, /* @__PURE__ */ s.jsx(r, {}));
  return { setSnapshot: (i) => o(i), destroy: a };
}
function qh(e) {
  return typeof e != "string" || !/^#[\da-f]{6}([\da-f]{2})?$/i.test(e) ? null : e.toLowerCase().replace(/^(#[\da-f]{6})ff$/, "$1");
}
function qj(e) {
  const t = /* @__PURE__ */ new Set(), n = (r) => {
    const a = qh(r);
    a && t.add(a);
  }, o = (r) => {
    if (typeof r == "string" && n(r), r && typeof r == "object" && "stops" in r && Array.isArray(r.stops))
      for (const a of r.stops) n(a?.color);
  };
  o(e.canvas.background);
  for (const { layer: r } of Oe(Re(e))) {
    if (r.type === "shape" && o(r.fill), r.type === "text") {
      o(r.color);
      for (const a of r.runs ?? [])
        a && typeof a == "object" && "color" in a && o(a.color);
    }
    (r.type === "text" || r.type === "shape") && o(r.stroke?.color);
    for (const a of r.effects ?? [])
      a && typeof a == "object" && "color" in a && o(a.color);
  }
  for (const { properties: r } of e.presets ?? [])
    o(r.color), o(r.fill), o(r.stroke?.color);
  return [...t];
}
function Wj(e, t) {
  const n = qh(t);
  return n ? [n, ...e.filter((o) => o !== n)].slice(0, 8) : e;
}
let lc = [], ps = null, Wh = null;
function Uh(e) {
  ps !== e && (ps = e, Wh = null);
}
function Uj({ choose: e }) {
  const t = Wh ??= ps ? qj(ps) : [];
  return /* @__PURE__ */ s.jsx(cn.Autosize, { mah: 144, children: [["recent", lc], ["document", t]].map(([n, o]) => o.length > 0 && /* @__PURE__ */ s.jsxs(fe, { gap: 4, mb: 4, "data-swatches": n, children: [
    /* @__PURE__ */ s.jsx(X, { size: "xs", c: "dimmed", children: u(n === "recent" ? "paint.recent" : "paint.document") }),
    /* @__PURE__ */ s.jsx(we, { gap: 4, role: "group", "aria-label": u(n === "recent" ? "paint.recent" : "paint.document"), children: o.map((r) => /* @__PURE__ */ s.jsx(
      bo,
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
function eu(e) {
  return typeof e == "string" ? e : JSON.stringify(e, null, 2);
}
function fs(e) {
  return Array.isArray(e) ? `[${e.map(fs).join(",")}]` : e && typeof e == "object" ? `{${Object.keys(e).sort().map(
    (t) => `${JSON.stringify(t)}:${fs(e[t])}`
  ).join(",")}}` : JSON.stringify(e);
}
function tu(e, t) {
  if (typeof e == "string" && typeof t == "string") {
    const n = (o) => {
      const r = /^#([\da-f]{6})([\da-f]{2})?$/i.exec(o);
      return r ? `${r[1].toLowerCase()}${(r[2] ?? "ff").toLowerCase()}` : o;
    };
    return n(e) === n(t);
  }
  return fs(e) === fs(t);
}
function Kh({ id: e, label: t, value: n, className: o, compact: r = !1, disabled: a = !1, onCommit: i, clear: c }) {
  Te();
  const l = typeof n == "string" ? n : "#000000", [d, p] = f.useState(typeof n == "string" ? "solid" : "json"), [h, m] = f.useState(l), [g, v] = f.useState(eu(n)), [y, x] = f.useState(!1), [w, E] = f.useState(""), [j, C] = f.useState(!1), [T, D] = f.useState(!1), A = f.useRef(n);
  function k(L) {
    let F = L.trim();
    if (!/^#[\da-f]{6}(?:[\da-f]{2})?$/i.test(F)) {
      x(!0);
      return;
    }
    x(!1), typeof A.current == "string" && /^#[\da-f]{6}$/i.test(A.current) && /^#([\da-f]{6})ff$/i.test(F) && (F = F.slice(0, 7)), E(""), !tu(A.current, F) && (lc = Wj(lc, F), A.current = F, i(F));
  }
  function I() {
    let L;
    try {
      L = JSON.parse(g);
    } catch {
      E(u("paint.jsonSyntaxError"));
      return;
    }
    if (!L || typeof L != "object" || Array.isArray(L) || !("kind" in L)) {
      E(u("paint.jsonObjectError"));
      return;
    }
    E("");
    const F = L;
    x(!1), !tu(A.current, F) && (A.current = F, i(F));
  }
  const P = /* @__PURE__ */ s.jsxs(fe, { gap: "xs", className: "paint-input", "data-paint-editor": e, "data-unapplied-paint": y || void 0, children: [
    /* @__PURE__ */ s.jsx(
      fo,
      {
        "aria-label": t,
        value: d,
        onChange: (L) => p(L),
        data: [
          { value: "solid", label: u("paint.solid") },
          { value: "json", label: u("paint.json") }
        ],
        disabled: a,
        size: "xs"
      }
    ),
    d === "solid" ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsxs(we, { align: "end", wrap: "nowrap", gap: "xs", children: [
        /* @__PURE__ */ s.jsx(
          sa,
          {
            id: `${e}-solid`,
            classNames: o ? { input: o } : void 0,
            label: t,
            value: h,
            format: "hexa",
            fixOnBlur: !1,
            disabled: a,
            onChange: (L) => m(L),
            onChangeEnd: k,
            onBlur: (L) => k(L.currentTarget.value),
            "aria-label": t,
            "data-paint-solid": e,
            rightSection: /* @__PURE__ */ s.jsx(
              nn,
              {
                variant: "subtle",
                size: "sm",
                type: "button",
                disabled: a,
                "aria-expanded": T,
                "data-swatches-trigger": e,
                "aria-label": u("paint.swatches"),
                title: u("paint.swatches"),
                onClick: () => D(!T),
                children: /* @__PURE__ */ s.jsx("i", { className: "ph ph-swatches", "aria-hidden": "true" })
              }
            ),
            style: { flex: 1 }
          }
        ),
        c ? /* @__PURE__ */ s.jsx(
          te,
          {
            type: "button",
            size: "sm",
            variant: "light",
            className: c.className,
            title: c.title,
            disabled: a || c.disabled,
            onClick: c.onClear,
            children: c.label
          }
        ) : null
      ] }),
      T && !a && /* @__PURE__ */ s.jsx(Uj, { choose: (L) => {
        m(L), k(L), D(!1);
      } })
    ] }) : /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsx(
        po,
        {
          id: `${e}-json`,
          classNames: { input: o ? `${o} paint-json` : "paint-json" },
          label: t,
          value: g,
          onChange: (L) => {
            v(L.currentTarget.value), x(L.currentTarget.value !== eu(A.current));
          },
          minRows: 4,
          autosize: !0,
          disabled: a,
          error: w || void 0,
          "aria-label": t,
          "data-paint-json": e
        }
      ),
      /* @__PURE__ */ s.jsxs(we, { justify: "space-between", align: "center", children: [
        /* @__PURE__ */ s.jsx(X, { size: "xs", c: "dimmed", children: u("paint.jsonHint") }),
        /* @__PURE__ */ s.jsxs(we, { gap: "xs", children: [
          /* @__PURE__ */ s.jsx(te, { id: `${e}-apply-json`, type: "button", size: "xs", variant: "light", disabled: a, onClick: I, children: u("paint.applyJson") }),
          c ? /* @__PURE__ */ s.jsx(
            te,
            {
              type: "button",
              size: "xs",
              variant: "light",
              className: c.className,
              title: c.title,
              disabled: a || c.disabled,
              onClick: c.onClear,
              children: c.label
            }
          ) : null
        ] })
      ] })
    ] }),
    w ? /* @__PURE__ */ s.jsx(X, { size: "xs", c: "red", role: "alert", children: w }) : null
  ] });
  if (!r) return P;
  const z = typeof n == "string" ? { backgroundColor: n } : { background: "linear-gradient(135deg, var(--color-accent) 0 50%, var(--color-surface-subtle) 50% 100%)" };
  return /* @__PURE__ */ s.jsxs(
    Nt,
    {
      id: e,
      opened: j,
      onChange: C,
      position: "bottom-start",
      offset: 6,
      width: "min(20rem, calc(100vw - 1rem))",
      withinPortal: !0,
      trapFocus: !0,
      returnFocus: !0,
      zIndex: 400,
      shadow: "md",
      children: [
        /* @__PURE__ */ s.jsx(Nt.Target, { children: /* @__PURE__ */ s.jsx(
          nn,
          {
            className: "paint-swatch-trigger",
            type: "button",
            variant: "default",
            "aria-label": t,
            title: t,
            "aria-haspopup": "dialog",
            "aria-expanded": j,
            "data-paint-trigger": e,
            disabled: a,
            "data-unapplied-paint": y || void 0,
            onClick: () => C((L) => !L),
            children: /* @__PURE__ */ s.jsx("span", { className: "paint-swatch", "aria-hidden": "true", style: z })
          }
        ) }),
        /* @__PURE__ */ s.jsx(Nt.Dropdown, { className: "paint-popover", "data-paint-popover": e, children: P })
      ]
    }
  );
}
let Kj = 0;
function Gj(e, t) {
  return ze(`paint-${++Kj}`, e, /* @__PURE__ */ s.jsx(Kh, { ...t }));
}
let Gh = 0;
function ai(e) {
  return JSON.stringify([e.project, e.document, e.layer]);
}
function Yh(e) {
  const t = e.runs.every(uc) && e.runs.map((n) => n.text).join("") === e.text;
  return { capture: structuredClone(e), rows: e.runs.map((n) => ({ key: ++Gh, raw: structuredClone(n), legacy: !t || !uc(n) })), error: "", pending: !1 };
}
function dc(e = "") {
  return { key: ++Gh, raw: { text: e } };
}
function Ga(e) {
  return !e.legacy && !!e.raw && typeof e.raw == "object" && !Array.isArray(e.raw) && typeof e.raw.text == "string";
}
function uc(e) {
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
  return !(n != null && !Yj(n));
}
function Yj(e) {
  if (typeof e == "string") return /^#[\da-f]{6}(?:[\da-f]{2})?$/i.test(e);
  if (!e || typeof e != "object" || Array.isArray(e)) return !1;
  const t = e, n = (a) => typeof a == "number" && Number.isFinite(a);
  if (t.kind === "linear") {
    if (Object.hasOwn(t, "angle") && !n(t.angle)) return !1;
  } else if (t.kind === "radial") {
    if (Object.hasOwn(t, "radius") && (!n(t.radius) || t.radius <= 0)) return !1;
    if (Object.hasOwn(t, "center")) {
      const a = t.center;
      if (!a || typeof a != "object" || Array.isArray(a) || !n(a.x) || !n(a.y)) return !1;
    }
  } else return !1;
  const o = t.stops;
  if (!Array.isArray(o) || o.length === 0 || o.length > 16) return !1;
  let r = -1;
  return o.every((a) => !a || typeof a != "object" || Array.isArray(a) || !n(a.offset) || a.offset < 0 || a.offset > 1 || a.offset <= r || typeof a.color != "string" || !/^#[\da-f]{6}(?:[\da-f]{2})?$/i.test(a.color) || Object.hasOwn(a, "alpha") && (!n(a.alpha) || a.alpha < 0 || a.alpha > 1) ? !1 : (r = a.offset, !0));
}
function Xj(e, t, n) {
  const o = structuredClone(e);
  return n === void 0 ? delete o[t] : o[t] = structuredClone(n), o;
}
function Oo(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Fi(e, t) {
  return Object.fromEntries(Object.entries(structuredClone(e)).filter(([n]) => !t.includes(n)));
}
function nu(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  for (const o of e) {
    if (!Oo(o) || typeof o.offset != "number" || !Number.isFinite(o.offset)) continue;
    const r = o.offset;
    t.has(r) && n.add(r), t.set(r, o);
  }
  for (const o of n) t.delete(o);
  return t;
}
function Jj(e, t) {
  if (!Oo(e) || !Oo(t) || e.kind !== t.kind || !["linear", "radial"].includes(String(t.kind))) return structuredClone(t);
  const n = t.kind === "radial", o = {
    ...Fi(e, n ? ["kind", "center", "radius", "stops"] : ["kind", "angle", "stops"]),
    ...structuredClone(t)
  };
  if (Array.isArray(e.stops) && Array.isArray(t.stops)) {
    const r = nu(e.stops), a = nu(t.stops);
    o.stops = t.stops.map((i) => {
      if (!Oo(i) || typeof i.offset != "number" || !a.has(i.offset)) return structuredClone(i);
      const c = r.get(i.offset);
      return { ...c ? Fi(c, ["offset", "color", "alpha"]) : {}, ...structuredClone(i) };
    });
  }
  if (n && Oo(e.center)) {
    const r = Fi(e.center, ["x", "y"]);
    Oo(t.center) ? o.center = { ...r, ...structuredClone(t.center) } : !Object.hasOwn(t, "center") && Object.keys(r).length && (o.center = { ...r, x: 0.5, y: 0.5 });
  }
  return o;
}
function pc(e) {
  return JSON.stringify(e.rows.map((t) => t.raw)) !== JSON.stringify(e.capture.runs);
}
function Zj(e) {
  if (!pc(e)) return null;
  const t = e.rows.map((o) => structuredClone(o.raw)), n = { op: "update", id: e.capture.layer, runs: t };
  if (t.length && e.rows.every(Ga) && t.every(uc)) {
    const o = t.map((r) => r.text).join("");
    o !== e.capture.text && Object.assign(n, { text: o });
  }
  return n;
}
function Qj(e) {
  Te();
  const [, t] = f.useState(0), n = f.useRef(null), o = ai(e.capture), r = e.drafts.get(o), a = e.disabled || !!r?.pending || !!r?.reconcile, i = () => t((v) => v + 1), c = (v) => requestAnimationFrame(() => {
    (n.current ?? [...document.querySelectorAll("[data-runs-editor]")].find((x) => x.dataset.runsIdentity === o))?.querySelector(v)?.focus();
  }), l = (v) => {
    e.drafts.set(o, v), i();
  }, d = () => {
    l(Yh(e.capture)), c("#runs-add");
  }, p = (v, y, x) => {
    if (!r || a) return;
    const w = r.rows[v];
    Ga(w) && (w.raw = Xj(w.raw, y, x), r.error = "", l(r));
  };
  async function h() {
    if (!r || a || !pc(r)) return;
    r.pending = !0, r.error = "", l(r);
    const v = await e.submit(r);
    r.pending = !1, v.status === "applied" ? e.drafts.delete(o) : (r.error = v.error, r.reconcile = v.status === "committed" || v.status === "unknown"), i(), c(v.status === "applied" ? "#runs-edit" : "#runs-error");
  }
  async function m() {
    if (!r || r.pending) return;
    r.pending = !0, l(r);
    const v = await e.reload();
    v ? (r.pending = !1, r.error = v, l(r), c("#runs-error")) : c("textarea[data-run-text], #runs-add");
  }
  function g(v, y, x, w, E) {
    const j = v[x], C = j != null, T = `run-${r.rows[y].key}-${x}`, D = `${u("runs.row", { number: y + 1 })}: ${u(w)}`;
    return /* @__PURE__ */ s.jsxs(fe, { gap: 4, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ s.jsx(
        Vo,
        {
          "aria-label": `${D}: ${u("runs.mode")}`,
          label: u(w),
          size: "xs",
          value: C ? "value" : "inherit",
          data: [{ value: "inherit", label: u("runs.inherit") }, { value: "value", label: u("runs.override") }],
          disabled: a,
          onChange: (A) => p(y, x, A === "inherit" ? void 0 : E)
        }
      ),
      x === "fontFamily" ? /* @__PURE__ */ s.jsx(V0, { host: e.fonts, label: D, value: String(C ? j : E), disabled: a || !C, onCommit: (A) => p(y, x, A) }) : x === "fontStyle" ? /* @__PURE__ */ s.jsx(
        Vo,
        {
          id: T,
          "aria-label": D,
          size: "xs",
          value: String(C ? j : E),
          disabled: a || !C,
          data: [{ value: "normal", label: u("runs.normal") }, { value: "italic", label: u("runs.italic") }],
          onChange: (A) => p(y, x, A)
        }
      ) : /* @__PURE__ */ s.jsx(
        We,
        {
          id: T,
          "aria-label": D,
          size: "xs",
          type: "number",
          value: String(C ? j : E),
          disabled: a || !C,
          onChange: (A) => {
            const k = A.currentTarget.value;
            p(y, x, k === "" ? "" : Number(k));
          }
        }
      )
    ] }, x);
  }
  return /* @__PURE__ */ s.jsx("div", { ref: n, className: "runs-editor", "data-runs-editor": !0, "data-runs-identity": o, onKeyDown: (v) => v.stopPropagation(), children: /* @__PURE__ */ s.jsxs(fe, { gap: "xs", children: [
    /* @__PURE__ */ s.jsx(X, { fw: 600, children: u("runs.title") }),
    /* @__PURE__ */ s.jsx(X, { size: "xs", c: "dimmed", children: u("runs.help") }),
    r ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      r.capture.version !== e.capture.version && /* @__PURE__ */ s.jsx(X, { size: "xs", c: "orange", role: "status", children: u("runs.conflict") }),
      /* @__PURE__ */ s.jsx(lt, { "aria-label": u("runs.title"), style: { tableLayout: "fixed", width: "100%" }, children: /* @__PURE__ */ s.jsx(lt.Tbody, { children: r.rows.map((v, y) => /* @__PURE__ */ s.jsx(lt.Tr, { "data-run-row": v.key, children: /* @__PURE__ */ s.jsx(lt.Td, { style: { padding: "8px 0" }, children: /* @__PURE__ */ s.jsxs(fe, { gap: "xs", children: [
        /* @__PURE__ */ s.jsxs(we, { justify: "space-between", gap: 4, children: [
          /* @__PURE__ */ s.jsx(X, { size: "sm", fw: 600, children: u("runs.row", { number: y + 1 }) }),
          /* @__PURE__ */ s.jsxs(we, { gap: 4, wrap: "wrap", children: [
            [[-1, "runs.up"], [1, "runs.down"]].map(([x, w]) => /* @__PURE__ */ s.jsx(
              te,
              {
                size: "compact-xs",
                variant: "subtle",
                "aria-label": `${u(w)}: ${y + 1}`,
                "data-run-move": x,
                disabled: a || y + x < 0 || y + x >= r.rows.length,
                onClick: () => {
                  [r.rows[y], r.rows[y + x]] = [r.rows[y + x], r.rows[y]], l(r), c(`[data-run-row="${v.key}"] textarea`);
                },
                children: u(w)
              },
              x
            )),
            /* @__PURE__ */ s.jsx(
              te,
              {
                size: "compact-xs",
                variant: "subtle",
                color: "red",
                "aria-label": `${u("runs.delete")}: ${y + 1}`,
                "data-run-delete": !0,
                disabled: a,
                onClick: () => {
                  r.rows.splice(y, 1), l(r), c(r.rows.length ? `[data-run-row="${r.rows[Math.min(y, r.rows.length - 1)].key}"] textarea` : "#runs-add");
                },
                children: u("runs.delete")
              }
            )
          ] })
        ] }),
        Ga(v) ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
          /* @__PURE__ */ s.jsx(
            po,
            {
              "data-run-text": !0,
              "aria-label": `${u("runs.text")}: ${y + 1}`,
              label: u("runs.text"),
              value: v.raw.text,
              autosize: !0,
              minRows: 2,
              disabled: a,
              onChange: (x) => p(y, "text", x.currentTarget.value)
            }
          ),
          /* @__PURE__ */ s.jsxs(gn, { cols: 2, spacing: "xs", children: [
            g(v.raw, y, "fontFamily", "editor.fontFamily", e.layer.fontFamily),
            g(v.raw, y, "fontSize", "properties.fontSize", e.layer.fontSize),
            g(v.raw, y, "fontWeight", "properties.weight", e.layer.fontWeight ?? 400),
            g(v.raw, y, "fontStyle", "properties.style", e.layer.fontStyle ?? "normal"),
            g(v.raw, y, "letterSpacing", "properties.letterSpacing", e.layer.letterSpacing ?? 0)
          ] }),
          /* @__PURE__ */ s.jsx(
            Vo,
            {
              size: "xs",
              label: u("properties.colour"),
              "aria-label": `${u("runs.fillMode")}: ${y + 1}`,
              "data-run-fill-mode": !0,
              value: Object.hasOwn(v.raw, "color") ? v.raw.color === null ? "none" : "value" : "inherit",
              disabled: a,
              data: [{ value: "inherit", label: u("runs.inherit") }, { value: "none", label: u("runs.noFill") }, { value: "value", label: u("runs.override") }],
              onChange: (x) => p(y, "color", x === "inherit" ? void 0 : x === "none" ? null : e.layer.color ?? "#000000")
            }
          ),
          Object.hasOwn(v.raw, "color") && v.raw.color !== null && /* @__PURE__ */ s.jsx(
            Kh,
            {
              id: `run-${v.key}-paint`,
              label: `${u("properties.colour")}: ${y + 1}`,
              value: v.raw.color,
              disabled: a,
              onCommit: (x) => p(y, "color", Jj(r.rows[y].raw.color, x))
            },
            `${v.key}-${typeof v.raw.color}`
          )
        ] }) : /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
          /* @__PURE__ */ s.jsx(X, { size: "xs", c: "orange", children: u("runs.unsupported") }),
          /* @__PURE__ */ s.jsx(po, { "aria-label": `${u("runs.raw")}: ${y + 1}`, value: JSON.stringify(v.raw, null, 2), readOnly: !0, autosize: !0, maxRows: 6 })
        ] })
      ] }) }) }, v.key)) }) }),
      /* @__PURE__ */ s.jsxs(we, { gap: "xs", children: [
        /* @__PURE__ */ s.jsx(te, { id: "runs-add", size: "xs", variant: "light", disabled: a, onClick: () => {
          const v = dc(r.rows.length === 0 && r.capture.runs.length === 0 ? r.capture.text : "");
          r.rows.push(v), l(r), c(`[data-run-row="${v.key}"] textarea`);
        }, children: u("runs.add") }),
        /* @__PURE__ */ s.jsx(te, { id: "runs-clear", size: "xs", variant: "light", disabled: a || !r.rows.length, onClick: () => {
          r.rows = [], l(r), c("#runs-add");
        }, children: u("runs.clear") }),
        r.rows.some((v) => !Ga(v)) && /* @__PURE__ */ s.jsx(te, { id: "runs-replace", size: "xs", variant: "light", disabled: a, onClick: () => {
          const v = dc(r.capture.text);
          r.rows = [v], l(r), c(`[data-run-row="${v.key}"] textarea`);
        }, children: u("runs.replace") })
      ] }),
      r.error && /* @__PURE__ */ s.jsx(X, { id: "runs-error", role: "alert", tabIndex: -1, size: "xs", c: "red", children: r.error }),
      (r.error || r.capture.version !== e.capture.version) && /* @__PURE__ */ s.jsx(te, { id: "runs-reload", size: "xs", variant: "light", disabled: r.pending, onClick: () => {
        m();
      }, children: u("runs.reload") }),
      /* @__PURE__ */ s.jsxs(we, { gap: "xs", children: [
        /* @__PURE__ */ s.jsx(te, { id: "runs-apply", size: "xs", disabled: a || !pc(r), loading: r.pending, onClick: () => {
          h();
        }, children: u("runs.apply") }),
        /* @__PURE__ */ s.jsx(te, { id: "runs-cancel", size: "xs", variant: "default", disabled: r.pending, onClick: () => {
          e.drafts.delete(o), i(), c("#runs-edit");
        }, children: u("runs.cancel") })
      ] })
    ] }) : /* @__PURE__ */ s.jsx(te, { id: "runs-edit", size: "xs", variant: "light", disabled: e.disabled, onClick: d, children: u("runs.edit") })
  ] }) });
}
let eS = 0;
function tS(e, t) {
  return ze(`text-runs-${++eS}`, e, /* @__PURE__ */ s.jsx(Qj, { ...t }));
}
function nS({ assets: e, value: t, disabled: n = !1, onChange: o, onUpload: r }) {
  Te();
  const [a, i] = f.useState(null), [c, l] = f.useState(t);
  f.useEffect(() => l(t), [t]);
  const d = e.filter((h) => h.mediaType.startsWith("image/")), p = [
    { value: "", label: u("canvas.backgroundImageNone") },
    ...d.map((h) => ({
      value: h.id,
      label: `${h.path.split("/").at(-1) ?? h.path} (${h.mediaType})`
    }))
  ];
  return /* @__PURE__ */ s.jsxs(fe, { gap: "xs", className: "canvas-image-input", children: [
    /* @__PURE__ */ s.jsx(
      Wn,
      {
        id: "canvas-background-image",
        label: u("canvas.backgroundImage"),
        value: c?.asset ?? "",
        data: p,
        disabled: n,
        onChange: (h) => {
          const m = h.currentTarget.value, g = m ? { asset: m, fit: c?.fit ?? "fill" } : null;
          l(g), o(g);
        }
      }
    ),
    /* @__PURE__ */ s.jsx(
      Wn,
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
        onChange: (h) => {
          if (!c) return;
          const m = { ...c, fit: h.currentTarget.value };
          l(m), o(m);
        }
      }
    ),
    /* @__PURE__ */ s.jsxs(we, { align: "end", gap: "xs", children: [
      /* @__PURE__ */ s.jsx(
        qs,
        {
          id: "canvas-background-upload",
          label: u("canvas.backgroundImageUpload"),
          accept: "image/png,image/jpeg,image/webp,image/gif,image/svg+xml,.svg",
          fileInputProps: { id: "canvas-background-upload-input" },
          value: a,
          onChange: (h) => {
            i(h), h && r(h);
          },
          disabled: n,
          clearable: !0,
          style: { flex: 1 }
        }
      ),
      c ? /* @__PURE__ */ s.jsx(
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
let oS = 0;
function rS(e, t) {
  return ze(
    `canvas-image-${++oS}`,
    e,
    /* @__PURE__ */ s.jsx(nS, { ...t })
  );
}
const aS = [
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
function sS({ value: e, disabled: t, onChange: n }) {
  return Te(), /* @__PURE__ */ s.jsx(
    Un.Group,
    {
      id: "canvas-anchor-group",
      name: "canvas-anchor",
      value: e,
      onChange: (o) => n(o),
      children: /* @__PURE__ */ s.jsx(gn, { cols: 3, className: "canvas-size-anchor-grid", children: aS.map((o) => /* @__PURE__ */ s.jsx(
        Un,
        {
          value: o.value,
          label: /* @__PURE__ */ s.jsx("span", { title: u(o.key), children: o.glyph }),
          "aria-label": u(o.key),
          disabled: t,
          className: "canvas-anchor"
        },
        o.value
      )) })
    }
  );
}
function iS(e, t, n, o) {
  let r = (c, l) => {
  };
  function a() {
    const [c, l] = f.useState(t), [d, p] = f.useState(n);
    return f.useEffect(() => (r = (h, m) => {
      l(h), p(m);
    }, () => {
      r = () => {
      };
    }), []), /* @__PURE__ */ s.jsx(sS, { value: c, disabled: d, onChange: o });
  }
  const i = ze("canvas-anchor-picker", e, /* @__PURE__ */ s.jsx(a, {}));
  return { setState: (c, l) => r(c, l), destroy: i };
}
function cS(e, t, n, o) {
  const r = o.altKey ? 0.1 : o.shiftKey ? 10 : 1, a = e + Math.trunc(t / 3) * (n.step ?? 1) * r;
  return Math.max(n.min ?? -1 / 0, Math.min(n.max ?? 1 / 0, Number(a.toFixed(6))));
}
function lS(e, t, n, o, r) {
  const a = n.value, i = n.valueAsNumber;
  if (!Number.isFinite(i) || n.disabled || e.button !== 0 || !e.isPrimary) return () => {
  };
  e.preventDefault();
  const c = new AbortController(), l = { signal: c.signal }, d = (m) => {
    c.signal.aborted || (c.abort(), delete t.dataset.scrubbing, t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), !m || !n.isConnected || n.disabled || n.valueAsNumber === i ? n.value = a : r(n.value));
  }, p = () => d(!1), h = (m) => {
    if (m.pointerId !== e.pointerId) return;
    const g = m.clientX - e.clientX;
    n.value = Math.abs(g) < 3 ? a : String(cS(i, g, o, m));
  };
  return t.dataset.scrubbing = "", t.setPointerCapture(e.pointerId), t.addEventListener("pointermove", h, l), t.addEventListener("pointerup", (m) => {
    m.pointerId === e.pointerId && (h(m), d(!0));
  }, l), t.addEventListener("lostpointercapture", p, l), t.addEventListener("pointercancel", p, l), window.addEventListener("blur", p, l), window.addEventListener("keydown", (m) => {
    m.key === "Escape" && (m.preventDefault(), m.stopImmediatePropagation(), p());
  }, { ...l, capture: !0 }), p;
}
const Ho = (e) => typeof e == "function" ? e() : e;
function dS(e) {
  Te();
  const t = Ho(e.label), n = e.title === void 0 ? void 0 : Ho(e.title), o = f.useRef(e.value), r = f.useRef(null), a = f.useRef(null);
  f.useEffect(() => () => a.current?.(), []);
  const i = (l) => {
    l !== o.current && (o.current = l, e.onCommit(l));
  };
  if (e.options)
    return /* @__PURE__ */ s.jsx(
      Wn,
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
        data: e.options.map((l) => ({ value: l.value, label: Ho(l.label) })),
        classNames: e.className ? { input: e.className } : void 0,
        onChange: (l) => i(l.currentTarget.value)
      }
    );
  if (e.type === "textarea")
    return /* @__PURE__ */ s.jsx(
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
  const c = e.scrub && !e.disabled ? /* @__PURE__ */ s.jsx(
    "span",
    {
      className: "scrub-label",
      "data-scrub": e.id,
      title: u("properties.scrub"),
      onPointerDown: (l) => {
        !r.current || !e.scrub || (a.current?.(), a.current = lS(l.nativeEvent, l.currentTarget, r.current, e.scrub, i));
      },
      children: t
    }
  ) : t;
  return /* @__PURE__ */ s.jsx(
    We,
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
function uS(e) {
  Te();
  const t = Ho(e.label), n = e.title === void 0 ? void 0 : Ho(e.title), o = /* @__PURE__ */ s.jsx(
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
      leftSection: e.icon ? /* @__PURE__ */ s.jsx("i", { className: `ph ${e.icon}`, "aria-hidden": "true" }) : void 0,
      onClick: e.onClick,
      children: /* @__PURE__ */ s.jsx("span", { className: e.iconOnly ? "sr-only" : "toolbar-label", children: t })
    }
  );
  return e.tooltip ? /* @__PURE__ */ s.jsx(yo, { label: t, openDelay: 350, position: "bottom", withArrow: !0, children: o }) : o;
}
let kl = 0;
function pS(e) {
  Te();
  const [t, n] = f.useState(e.checked);
  return f.useEffect(() => {
    n(e.checked);
  }, [e.checked]), /* @__PURE__ */ s.jsx(
    rn,
    {
      id: e.id,
      label: Ho(e.label),
      checked: t,
      disabled: e.disabled,
      classNames: e.className ? { input: e.className } : void 0,
      onChange: (o) => {
        n(o.currentTarget.checked), e.onChange(o.currentTarget.checked);
      }
    }
  );
}
function Rr(e, t) {
  return ze(`inspector-checkbox-${++kl}`, e, /* @__PURE__ */ s.jsx(pS, { ...t }));
}
function ht(e, t) {
  return ze(`inspector-field-${++kl}`, e, /* @__PURE__ */ s.jsx(dS, { ...t }));
}
function ct(e, t) {
  return ze(`inspector-button-${++kl}`, e, /* @__PURE__ */ s.jsx(uS, { ...t }));
}
const ou = {
  brightness: "brightness(1.45)",
  contrast: "contrast(2)",
  saturation: "saturate(0.1)",
  blur: "blur(2px)",
  dropShadow: "drop-shadow(3px 4px 2px #172033aa)",
  hueRotate: "hue-rotate(135deg)",
  invert: "invert(1)",
  grain: "none"
};
function ru({ blend: e = "normal", effect: t }) {
  return /* @__PURE__ */ s.jsxs("div", { "aria-hidden": "true", style: {
    width: "100%",
    height: 38,
    position: "relative",
    isolation: "isolate",
    borderRadius: 4,
    background: "linear-gradient(115deg,#273760 0%,#488bc5 52%,#c9e6d7 100%)",
    filter: t && t !== "dropShadow" ? ou[t] : void 0
  }, children: [
    /* @__PURE__ */ s.jsx("div", { style: {
      position: "absolute",
      inset: "10% 18%",
      borderRadius: "100% 20% 85% 20%",
      background: "linear-gradient(135deg,#ffd25c,#dc3952)",
      mixBlendMode: e,
      filter: t === "dropShadow" ? ou.dropShadow : void 0
    } }),
    t === "grain" && /* @__PURE__ */ s.jsx("div", { style: {
      position: "absolute",
      inset: 0,
      background: "radial-gradient(#fff9 15%, transparent 36%) 0 0/3px 3px, radial-gradient(#0008 12%, transparent 35%) 0 0/5px 5px"
    } })
  ] });
}
function fS(e) {
  Te();
  const [t, n] = f.useState(!1), o = u(e.kind === "blend" ? "blend.preview" : "effects.preview");
  return /* @__PURE__ */ s.jsxs(
    Nt,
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
        /* @__PURE__ */ s.jsx(Nt.Target, { children: /* @__PURE__ */ s.jsx(
          te,
          {
            type: "button",
            size: "compact-xs",
            variant: "subtle",
            disabled: e.disabled,
            "data-picker": e.kind,
            leftSection: /* @__PURE__ */ s.jsx("i", { className: "ph ph-squares-four", "aria-hidden": "true" }),
            onClick: () => n(!t),
            children: o
          }
        ) }),
        /* @__PURE__ */ s.jsx(Nt.Dropdown, { "aria-label": o, children: /* @__PURE__ */ s.jsxs(cn.Autosize, { mah: "min(25rem, 65dvh)", children: [
          e.kind === "effects" && /* @__PURE__ */ s.jsx(X, { size: "xs", c: "dimmed", mb: "xs", children: u("effects.sampleHint") }),
          /* @__PURE__ */ s.jsx(gn, { cols: 3, spacing: 4, children: (e.kind === "blend" ? Vu : Mr).map((r) => {
            const a = e.kind === "blend" ? u(`blend.${r}`) : u(`effects.${r}`);
            return /* @__PURE__ */ s.jsx(
              Dt,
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
                children: /* @__PURE__ */ s.jsxs(fe, { gap: 4, children: [
                  e.kind === "blend" ? /* @__PURE__ */ s.jsx(ru, { blend: r }) : /* @__PURE__ */ s.jsx(ru, { effect: r }),
                  /* @__PURE__ */ s.jsx(X, { component: "span", size: "xs", style: { overflowWrap: "anywhere" }, children: a })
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
let hS = 0;
function Xh(e, t) {
  const n = document.createElement("div");
  return e.append(n), ze(`appearance-${++hS}`, n, /* @__PURE__ */ s.jsx(fS, { ...t }));
}
function mS({ state: e, onClose: t }) {
  return Te(), f.useEffect(() => {
    e.open && document.querySelector("#context-menu button[role=menuitem]:not(:disabled)")?.focus();
  }, [e.open, e.items]), /* @__PURE__ */ s.jsx(
    Dt,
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
        let a = r;
        if (n.key === "ArrowDown") a = (r + 1 + o.length) % o.length;
        else if (n.key === "ArrowUp") a = (r - 1 + o.length) % o.length;
        else if (n.key === "Home") a = 0;
        else if (n.key === "End") a = o.length - 1;
        else if (n.key === "Escape") {
          n.preventDefault(), n.stopPropagation(), t();
          return;
        } else return;
        n.preventDefault(), o[a]?.focus();
      },
      children: /* @__PURE__ */ s.jsx(fe, { gap: 4, children: e.items.map((n, o) => n.kind === "separator" ? /* @__PURE__ */ s.jsx(Hs, { role: "separator" }, `separator-${o}`) : /* @__PURE__ */ s.jsx(
        te,
        {
          type: "button",
          role: "menuitem",
          className: "context-menu-item",
          variant: "subtle",
          disabled: n.disabled,
          leftSection: /* @__PURE__ */ s.jsx("i", { className: `ph ${n.icon}`, "aria-hidden": "true" }),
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
function gS(e) {
  const t = { open: !1, items: [], x: 8, y: 8 };
  let n = t, o = (i) => {
  };
  function r() {
    const [i, c] = f.useState(t);
    return f.useEffect(() => (o = (l) => {
      n = l, c(l);
    }, () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ s.jsx(mS, { state: i, onClose: () => o({ ...n, open: !1 }) });
  }
  const a = ze("context-menu", e, /* @__PURE__ */ s.jsx(r, {}));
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
    destroy: a
  };
}
const An = 200, Jh = "assemblash-home-v1";
function vS() {
  try {
    const e = JSON.parse(localStorage.getItem(Jh) ?? "null");
    return { sort: e?.sort === "name" ? "name" : "modified", templatesOnly: e?.templatesOnly === !0 };
  } catch {
    return { sort: "modified", templatesOnly: !1 };
  }
}
function El(e) {
  return JSON.stringify([e.projects, e.unreadable]);
}
class bS {
  state = {
    visible: !1,
    ...vS(),
    query: "",
    limit: An,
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
    const n = t?.projects.some((o) => Gi(o) === null);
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
    if (this.scrollTop = 0, this.update({ ...t, limit: An }), t.sort !== void 0 || t.templatesOnly !== void 0) {
      const { sort: n, templatesOnly: o } = this.state;
      try {
        localStorage.setItem(Jh, JSON.stringify({ sort: n, templatesOnly: o }));
      } catch {
      }
    }
    this.refresh();
  }
  showMore() {
    this.update({ limit: this.state.limit + An }), this.refresh();
  }
  /** Reuse the unfiltered workspace list for the default view. It has one
   * extra row so Show more does not require a separate count request. */
  async refresh(t, n = !1) {
    if (!this.state.visible || n && this.request) return;
    this.request?.abort();
    const o = new AbortController();
    this.request = o, n || this.update({ loading: !0, error: null });
    const { query: r, sort: a, templatesOnly: i, limit: c } = this.state, l = t && !r.trim() && a === "modified" && !i && (c === An || t.projects.length < An + 1);
    try {
      const d = l ? t : await Es(r.trim(), c + 1, {
        sort: a,
        templatesOnly: i,
        signal: o.signal
      });
      if (o.signal.aborted) return;
      const p = El(d), h = d.projects.length > c;
      if (p === this.key && h === this.state.more && this.state.list?.projects.length === Math.min(c, d.projects.length)) {
        (this.state.loading || this.state.error) && this.update({ loading: !1, error: null });
        return;
      }
      this.key = p;
      const m = d.projects.length > 0 ? d.projects.some((g) => Gi(g) === null) : this.state.legacy;
      this.update({
        list: { projects: d.projects.slice(0, c), unreadable: d.unreadable },
        more: h,
        legacy: m,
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
class Zh {
  constructor(t, n) {
    this.ready = n, this.observer = new IntersectionObserver((o) => {
      for (const r of o) {
        const a = this.cards.get(r.target);
        a && (a.visible = r.isIntersecting && r.intersectionRatio > 0, !a.visible && !(this.ready && a.url) && this.release(a));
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
        const o = Yo(t.source, n.signal).then((r) => {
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
const Ve = (e) => /* @__PURE__ */ s.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" });
function yS(e) {
  return e ? e.consent === null ? u("home.ask") : e.consent === "off" ? u("home.off") : e.latest ? e.newer ? u("home.newer", { version: e.latest }) : u("home.current") : u("home.unchecked") : u("home.unavailable");
}
function xS({ host: e, first: t }) {
  Te();
  const { agents: n, update: o, fontCount: r, defaultPack: a } = Gg(), i = (c) => c === null ? u("home.unavailable") : xe(c);
  return /* @__PURE__ */ s.jsxs("aside", { className: "home-workspace", "aria-labelledby": "home-workspace-title", children: [
    /* @__PURE__ */ s.jsx("h2", { id: "home-workspace-title", children: u("home.workspace") }),
    /* @__PURE__ */ s.jsxs("dl", { children: [
      /* @__PURE__ */ s.jsxs("div", { children: [
        /* @__PURE__ */ s.jsxs("dt", { children: [
          Ve("robot"),
          u("home.agents")
        ] }),
        /* @__PURE__ */ s.jsx("dd", { id: "home-agents", children: i(n) })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { children: [
        /* @__PURE__ */ s.jsxs("dt", { children: [
          Ve("text-aa"),
          u("home.families")
        ] }),
        /* @__PURE__ */ s.jsx("dd", { id: "home-fonts", children: i(r) })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { children: [
        /* @__PURE__ */ s.jsxs("dt", { children: [
          Ve("arrows-clockwise"),
          u("home.updates")
        ] }),
        /* @__PURE__ */ s.jsx("dd", { id: "home-updates", children: yS(o) })
      ] })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "home-connect", children: [
      t && /* @__PURE__ */ s.jsx("p", { children: u("home.mcpHelp") }),
      /* @__PURE__ */ s.jsx(te, { id: "home-copy", type: "button", variant: "default", leftSection: Ve("copy"), onClick: e.copyConfig, children: u("home.copy") }),
      /* @__PURE__ */ s.jsx(te, { id: "home-connect", type: "button", variant: "subtle", color: "gray", onClick: e.agents, children: u("home.connect") })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "home-font-actions", children: [
      r === 0 && a && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        /* @__PURE__ */ s.jsx("p", { children: u("fonts.noneInstalled") }),
        /* @__PURE__ */ s.jsx(
          te,
          {
            id: "home-install-default",
            type: "button",
            variant: "default",
            disabled: a.disabled,
            leftSection: Ve("download-simple"),
            onClick: () => {
              a.install();
            },
            children: a.installing ? u("fonts.installingDefault") : u("fonts.installDefaultPack")
          }
        ),
        /* @__PURE__ */ s.jsx("small", { className: a.error ? "home-error" : "", children: a.description })
      ] }),
      /* @__PURE__ */ s.jsx(te, { id: "home-manage-fonts", type: "button", color: "gray", variant: "subtle", onClick: e.fonts, children: u("home.manageFonts") })
    ] })
  ] });
}
function wS({ host: e }) {
  return /* @__PURE__ */ s.jsxs("section", { className: "home-start", "aria-labelledby": "home-start-title", children: [
    /* @__PURE__ */ s.jsx("h2", { id: "home-start-title", children: u("home.quickStart") }),
    /* @__PURE__ */ s.jsx("div", { className: "home-presets", children: J0.map(({ id: t, preset: n, label: o }) => /* @__PURE__ */ s.jsxs(
      on,
      {
        type: "button",
        className: "home-preset",
        "data-preset": t,
        onClick: () => e.create(n),
        children: [
          /* @__PURE__ */ s.jsx("span", { className: "home-format", "aria-hidden": "true", children: n ? /* @__PURE__ */ s.jsx("span", { style: { aspectRatio: `${n.width} / ${n.height}` } }) : Ve("sliders-horizontal") }),
          /* @__PURE__ */ s.jsxs("span", { children: [
            /* @__PURE__ */ s.jsx("strong", { children: u(o) }),
            /* @__PURE__ */ s.jsx("small", { children: n ? `${n.width} × ${n.height} px` : u("home.dimensions") })
          ] })
        ]
      },
      t
    )) })
  ] });
}
const jS = f.memo(function({ project: t, host: n, thumbnails: o, date: r, disambiguate: a }) {
  Te();
  const { id: i, width: c, height: l, layers: d, modifiedMs: p, version: h, documentId: m } = t, g = t.name || i, v = p == null ? null : new Date(p), y = a && g !== i ? `${g} (${i})` : g, x = f.useRef(null), [w, E] = f.useState(!1), [j, C] = f.useState(!1);
  f.useEffect(() => {
    w && C(!0);
  }, [w]);
  const [T, D] = f.useState(!1), A = u("home.actions", { name: y }), k = Gi(t);
  f.useLayoutEffect(() => {
    if (x.current && k) return o.watch(x.current, i, k);
  }, [o, k, i, m, h, p, c, l]);
  const I = () => n.duplicate(i, t.name ?? null), P = () => n.export(i), z = () => n.open(i), L = () => n.remove(i, t.name ?? null), F = /* @__PURE__ */ s.jsx(
    nn,
    {
      type: "button",
      className: "home-menu",
      variant: "default",
      size: 30,
      title: A,
      "aria-label": A,
      "aria-haspopup": "menu",
      autoFocus: w,
      "aria-expanded": w ? void 0 : !1,
      onClick: w ? void 0 : () => E(!0),
      onKeyDown: (_) => {
        _.key === "ArrowDown" && !j && (_.preventDefault(), _.currentTarget.click());
      },
      children: Ve("dots-three")
    }
  );
  return /* @__PURE__ */ s.jsxs(
    "article",
    {
      className: "home-card",
      "data-home-project": i,
      onPointerEnter: (_) => D(_.pointerType === "mouse"),
      onPointerLeave: () => D(!1),
      children: [
        /* @__PURE__ */ s.jsxs(on, { type: "button", className: "home-open", title: y, "aria-label": u("home.open", { name: y }), onClick: z, children: [
          /* @__PURE__ */ s.jsxs("span", { className: "home-preview", children: [
            Ve("image-square"),
            /* @__PURE__ */ s.jsx("img", { ref: x, alt: "", decoding: "async" })
          ] }),
          /* @__PURE__ */ s.jsxs("span", { className: "home-caption", children: [
            /* @__PURE__ */ s.jsx("strong", { children: y }),
            /* @__PURE__ */ s.jsxs("span", { className: "home-meta", children: [
              c !== void 0 && l !== void 0 && /* @__PURE__ */ s.jsxs("span", { children: [
                xe(c),
                " × ",
                xe(l),
                " px"
              ] }),
              /* @__PURE__ */ s.jsx("span", { children: it("projects.layerCount", d) })
            ] }),
            v && Number.isFinite(v.valueOf()) && /* @__PURE__ */ s.jsx("time", { dateTime: v.toISOString(), children: r.format(v) })
          ] })
        ] }),
        T && /* @__PURE__ */ s.jsx("div", { className: "home-quick", children: /* @__PURE__ */ s.jsx(nn.Group, { "aria-label": A, children: [
          ["open", "folder-open", u("projects.openLabel"), z],
          ["duplicate", "copy", u("home.duplicate"), I],
          ["export", "export", u("export.openButton"), P],
          ["delete", "trash", u("common.delete"), L]
        ].map(([_, V, M, N]) => /* @__PURE__ */ s.jsx(
          nn,
          {
            "data-home-quick": _,
            type: "button",
            tabIndex: -1,
            title: M,
            "aria-label": M,
            variant: "default",
            size: 32,
            onClick: N,
            children: Ve(V)
          },
          _
        )) }) }),
        t.isTemplate && /* @__PURE__ */ s.jsx(
          te,
          {
            className: "home-use-template",
            type: "button",
            size: "compact-xs",
            variant: "default",
            onClick: I,
            leftSection: Ve("copy"),
            children: u("home.useTemplate")
          }
        ),
        /* @__PURE__ */ s.jsx("div", { className: "home-actions", children: w ? /* @__PURE__ */ s.jsxs(dn, { position: "bottom-end", shadow: "md", opened: j, onChange: C, withinPortal: !0, returnFocus: !0, children: [
          /* @__PURE__ */ s.jsx(dn.Target, { children: F }),
          /* @__PURE__ */ s.jsxs(dn.Dropdown, { children: [
            /* @__PURE__ */ s.jsx(dn.Item, { "data-home-action": "open", leftSection: Ve("folder-open"), onClick: z, children: u("projects.openLabel") }),
            /* @__PURE__ */ s.jsx(dn.Item, { "data-home-action": "duplicate", leftSection: Ve("copy"), onClick: I, children: u("home.duplicate") }),
            /* @__PURE__ */ s.jsx(dn.Item, { "data-home-action": "rename", leftSection: Ve("pencil-simple"), onClick: () => n.rename(i, t.name ?? null), children: u("projects.rename") }),
            /* @__PURE__ */ s.jsx(dn.Item, { "data-home-action": "export", leftSection: Ve("export"), onClick: P, children: u("export.openButton") }),
            /* @__PURE__ */ s.jsx(dn.Divider, {}),
            /* @__PURE__ */ s.jsx(dn.Item, { "data-home-action": "delete", leftSection: Ve("trash"), color: "red", onClick: L, children: u("common.delete") })
          ] })
        ] }) : F })
      ]
    }
  );
});
function SS({ model: e, host: t, thumbnails: n, root: o }) {
  Te();
  const r = f.useSyncExternalStore(e.subscribe, e.snapshot), { visible: a, query: i, sort: c, templatesOnly: l, list: d, more: p, loading: h, error: m, legacy: g } = r, v = f.useRef(!0), y = hr(), x = f.useMemo(() => new Intl.DateTimeFormat(
    y === "pseudo" ? "en" : y,
    { dateStyle: "medium", timeStyle: "short" }
  ), [y]), w = f.useMemo(() => {
    const T = /* @__PURE__ */ new Set(), D = /* @__PURE__ */ new Set();
    for (const A of d?.projects ?? []) {
      const k = A.name || A.id;
      T.has(k) && D.add(k), T.add(k);
    }
    return D;
  }, [d]);
  if (f.useLayoutEffect(() => {
    if (!a) return;
    v.current || (o.scrollTop = e.scrollTop), v.current = !1;
    const T = () => {
      e.scrollTop = o.scrollTop;
    };
    return o.addEventListener("scroll", T), () => o.removeEventListener("scroll", T);
  }, [a, e, o, i, c, l]), !a) return null;
  const E = d !== null && !d.projects.length && !d.unreadable.length && !m && !h, j = E && !i.trim() && !l, C = !!i.trim() || l;
  return /* @__PURE__ */ s.jsxs("div", { className: "home-content", "data-first-use": j || void 0, children: [
    /* @__PURE__ */ s.jsxs("header", { className: "home-heading", children: [
      /* @__PURE__ */ s.jsxs("div", { children: [
        /* @__PURE__ */ s.jsx("h1", { children: j ? u("home.welcome") : u("home.title") }),
        j && /* @__PURE__ */ s.jsx("p", { children: u("home.welcomeHelp") })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: "home-heading-actions", children: [
        /* @__PURE__ */ s.jsx(Lj, {}),
        /* @__PURE__ */ s.jsx(
          te,
          {
            id: "empty-create",
            type: "button",
            className: "button button-primary",
            variant: "filled",
            leftSection: Ve("plus"),
            onClick: () => t.create(null),
            children: u("editor.createProject")
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ s.jsx(wS, { host: t }),
    /* @__PURE__ */ s.jsxs("div", { className: "home-columns", children: [
      /* @__PURE__ */ s.jsxs("section", { className: "home-gallery", "aria-labelledby": "home-projects-title", "aria-busy": h, children: [
        /* @__PURE__ */ s.jsxs("div", { className: "home-toolbar", children: [
          /* @__PURE__ */ s.jsx("h2", { id: "home-projects-title", children: u("home.projects") }),
          /* @__PURE__ */ s.jsx(
            We,
            {
              id: "home-search",
              type: "search",
              autoComplete: "off",
              leftSection: Ve("magnifying-glass"),
              placeholder: u("home.search"),
              "aria-label": u("home.search"),
              value: i,
              onChange: (T) => e.setQuery({ query: T.currentTarget.value })
            }
          ),
          !g && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
            /* @__PURE__ */ s.jsx(
              te,
              {
                id: "home-templates",
                type: "button",
                variant: l ? "light" : "default",
                "aria-pressed": l,
                leftSection: Ve(l ? "check" : "squares-four"),
                onClick: () => e.setQuery({ templatesOnly: !l }),
                children: u("home.filter")
              }
            ),
            /* @__PURE__ */ s.jsx(
              Wn,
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
        h && /* @__PURE__ */ s.jsx("p", { className: "home-loading", role: "status", children: u("home.loading") }),
        m && /* @__PURE__ */ s.jsxs("div", { role: "alert", className: "home-message home-error", children: [
          /* @__PURE__ */ s.jsx("p", { children: u("home.failed", { reason: m }) }),
          /* @__PURE__ */ s.jsx(te, { type: "button", variant: "default", onClick: () => {
            e.refresh();
          }, children: u("home.retry") })
        ] }),
        E && /* @__PURE__ */ s.jsxs("div", { className: "home-message", children: [
          Ve(C ? "magnifying-glass" : "folder-open"),
          /* @__PURE__ */ s.jsx("p", { children: C ? u("home.noResults") : u("home.empty") }),
          C && /* @__PURE__ */ s.jsx(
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
        /* @__PURE__ */ s.jsxs("div", { className: "home-grid", children: [
          d?.unreadable.map(({ id: T, reason: D }) => /* @__PURE__ */ s.jsxs("article", { className: "home-card home-unreadable", "data-home-unreadable": T, "aria-disabled": "true", children: [
            Ve("warning-circle"),
            /* @__PURE__ */ s.jsx("strong", { children: T }),
            /* @__PURE__ */ s.jsx("span", { children: u("projects.unreadable") }),
            /* @__PURE__ */ s.jsx("small", { children: D })
          ] }, T)),
          d?.projects.map((T) => /* @__PURE__ */ s.jsx(
            jS,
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
        p && /* @__PURE__ */ s.jsx(
          te,
          {
            type: "button",
            id: "home-more",
            variant: "default",
            disabled: h,
            onClick: () => e.showMore(),
            children: u("home.more")
          }
        )
      ] }),
      /* @__PURE__ */ s.jsx(xS, { host: t, first: j })
    ] })
  ] });
}
function CS(e) {
  ze("studio-home", e.root, /* @__PURE__ */ s.jsx(SS, { ...e }));
}
const kS = {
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
}, ES = {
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
function NS({ title: e, initiallyOpen: t, bodyElement: n }) {
  Te();
  const o = `section-${e}`, [r, a] = f.useState(() => {
    const l = Er(o);
    return l === "open" || l !== "closed" && t ? e : null;
  }), i = kS[e], c = i ? u(i) : e;
  return /* @__PURE__ */ s.jsx(
    Me,
    {
      value: r,
      onChange: (l) => {
        a(l), ur(o, l ? "open" : "closed");
      },
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "dock-accordion",
      classNames: { item: "dock-section", control: "dock-section-control", panel: "dock-section-panel", content: "dock-section-content" },
      children: /* @__PURE__ */ s.jsxs(Me.Item, { value: e, children: [
        /* @__PURE__ */ s.jsx(Me.Control, { children: /* @__PURE__ */ s.jsxs(we, { gap: "xs", wrap: "nowrap", children: [
          /* @__PURE__ */ s.jsx("span", { className: "dock-section-icon", children: /* @__PURE__ */ s.jsx("i", { className: `ph ${ES[e] ?? "ph-sliders-horizontal"}`, "aria-hidden": "true" }) }),
          /* @__PURE__ */ s.jsx(X, { component: "span", className: "dock-section-heading", children: c })
        ] }) }),
        /* @__PURE__ */ s.jsx(Me.Panel, { children: /* @__PURE__ */ s.jsx("div", { ref: (l) => {
          l && n.parentElement !== l && l.append(n);
        } }) })
      ] })
    }
  );
}
let PS = 0;
function TS(e, t, n) {
  const o = document.createElement("div");
  o.className = "dock-section-host", e.append(o);
  const r = document.createElement("div");
  r.className = "dock-section-body";
  const a = `inspector-section-${++PS}`, i = ze(
    a,
    o,
    /* @__PURE__ */ s.jsx(NS, { title: t, initiallyOpen: n, bodyElement: r })
  );
  return {
    body: r,
    destroy() {
      i(), o.remove();
    }
  };
}
const MS = ws().catch((e) => ({ error: e })), RS = Hu().catch(() => null), IS = Yg();
function Nl(e) {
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
let b = Nl(null);
function Pl(e) {
  return {
    state: Nl(e),
    layerQuery: "",
    historySnapshot: null,
    activeDock: "layers",
    templateDraft: null,
    thumbnailRevision: 0
  };
}
const ie = new mj(), yt = new X0(), or = /* @__PURE__ */ new Map(), vn = [];
let fc = 0;
yt.onSettled = (e) => {
  !e.ok && !e.superseded && fc++, vn.push({
    label: e.label,
    ok: e.ok,
    superseded: e.superseded,
    at: performance.now() - e.waitedMs,
    waitedMs: e.waitedMs,
    ranMs: e.ranMs,
    previewSettledAt: null
  }), vn.length > 50 && vn.shift(), em();
};
function hc(e, t) {
  tv(e, t);
}
let Qh = !1;
yt.onActiveChange = (e, t) => {
  Qh = e, !t && (e ? (Xg("info"), hc("ph-circle-notch", "save.working")) : Jg() !== "error" && hc("ph-check-circle", "save.allChangesSaved"));
};
function AS() {
  for (let e = vn.length - 1; e >= 0; e--) {
    const t = vn[e];
    if (t && t.previewSettledAt === null) {
      t.previewSettledAt = performance.now();
      break;
    }
  }
  em();
}
const DS = new URLSearchParams(window.location.search).has("perf");
window.__assemblashPerf = vn;
function em() {
  if (!DS) return;
  let e = document.getElementById("assemblash-perf");
  e || (e = document.createElement("div"), e.id = "assemblash-perf", e.setAttribute(
    "style",
    "position:fixed;bottom:8px;left:8px;z-index:9999;font:11px/1.5 ui-monospace,monospace;background:rgba(0,0,0,.82);color:#eee;padding:6px 9px;border-radius:6px;pointer-events:none;white-space:pre"
  ), document.body.append(e));
  const t = vn[vn.length - 1], n = t && t.previewSettledAt !== null ? `${Math.round(t.previewSettledAt - t.at)}ms` : "…";
  e.textContent = t ? `${t.label}: waited ${t.waitedMs}ms, ran ${t.ranMs ?? "–"}ms, settled ${n}
queue ${yt.size}, records ${vn.length}` : "no interactions yet";
}
const Tl = "#3366cc";
function LS(e) {
  return typeof e == "string" ? e : null;
}
const tm = "#111111", nm = 2, OS = ["rect", "ellipse"];
function $S(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.shape;
    if (typeof n == "string") return n;
  }
  return null;
}
function au(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
function zS(e) {
  if (e.type !== "image") return null;
  const t = e.crop;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t, o = n.x, r = n.y, a = n.width, i = n.height;
    if (typeof o == "number" && typeof r == "number" && typeof a == "number" && typeof i == "number")
      return { x: o, y: r, width: a, height: i };
  }
  return null;
}
function FS(e) {
  return e.type !== "image" && e.type !== "svg" ? null : (b.document?.assets ?? []).find((t) => t.id === e.asset) ?? null;
}
let jt = null, Ml = 0, vt = null, so = [], Yt = null, Vr = null;
function J(e) {
  const t = document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function su(e) {
  const t = document.createElement("span");
  return t.dataset.i18n = e, t.textContent = u(e), t;
}
const Je = dj(), qo = Ij(J("command-palette-root"));
let Hr = "", wo = null, rr = "layers";
const _S = Hj(J("structure-panel"), {
  document: null,
  selectedIds: [],
  query: Hr,
  history: wo,
  dock: rr
}, {
  setQuery(e) {
    Hr = e, Rt();
  },
  select(e, t) {
    b.selection = t ? b.selection.includes(e) ? b.selection.filter((n) => n !== e) : [...b.selection, e] : [e], Rt(), pt(), ut(), window.matchMedia("(max-width: 720px)").matches && Wr()?.type !== "text" && ln(!1);
  },
  toggleVisibility(e) {
    const t = b.document && Oe(Re(b.document)).find((n) => n.layer.id === e)?.layer;
    t && he(t.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: e, visible: t.visible === !1 });
  },
  toggleLocked(e) {
    const t = b.document && Oe(Re(b.document)).find((n) => n.layer.id === e)?.layer;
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
    Zr();
  },
  undo() {
    S.undo.click();
  },
  redo() {
    S.redo.click();
  },
  showDock(e) {
    Qn(e);
  },
  contextMenu(e, t, n) {
    pt(), ut(), Qr(t, n);
  }
});
function om() {
  return S.canvas.dataset.view !== "moving" && S.canvas.dataset.view !== "loading" && !b.drag && !vt && !b.editingText && !S.overlay.querySelector(".selection-marquee");
}
Rv(om);
Iv(() => yt.active);
const St = gS(J("context-menu-root")), S = {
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
}, Rl = j0(J("selection-tools-root"), S.stageViewport, ha);
Zg(
  S.statusChromeRoot,
  (e) => {
    dm(e);
  },
  (e) => {
    qu(cm, e), Ku(null);
  }
);
Qg(J("agents-indicator-root"));
const Xn = yj({
  openProject: (e) => ys(e),
  search: () => {
    be("search", async () => {
      await mi(void 0, !0);
    });
  },
  openPageSet: (e) => {
    Ke(), be("open page set", () => PC(e));
  },
  openChanged: (e) => {
    const t = S.projectMenu.parentElement, n = S.projectMenu.contains(document.activeElement);
    t.toggleAttribute("data-open", e), S.projectAdd.setAttribute("aria-expanded", String(e)), !e && n && S.projectAdd.focus();
  }
}, document.querySelector(".project-combobox"));
S.projectAdd.addEventListener("click", () => Xn.setOpen());
S.projectMenu.addEventListener("keydown", (e) => {
  e.key !== "Escape" || !S.projectMenu.parentElement.hasAttribute("data-open") || (e.preventDefault(), e.stopPropagation(), Xn.setOpen(!1), S.projectAdd.focus());
});
S.projectMenu.addEventListener("focusout", (e) => {
  if (!S.projectMenu.parentElement.hasAttribute("data-open")) return;
  const t = e.relatedTarget;
  !(t instanceof Node) || S.projectMenu.contains(t) || S.projectAdd.contains(t) || Xn.setOpen(!1);
});
const BS = tj(), rm = rj();
function da(e, t, n, o) {
  BS.request(e, t, n, o);
}
function ge(e, t = "info") {
  av(e, t);
}
const $n = { families: [], faces: [] };
let Ya = null;
const Rn = /* @__PURE__ */ new Map();
let iu = "";
async function be(e, t) {
  await yt.enqueue({ label: e, coalesceKey: null, run: t, onError: (n) => Jt(e, n) });
}
const VS = {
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
function ua(e) {
  const t = Ch(e);
  if (t) return t;
  const n = VS[e.code];
  return n ? u(n) : `${e.message} (${e.code})`;
}
function Jt(e, t) {
  hc("ph-warning-circle", "save.needsAttention"), t instanceof Ue ? ge(ua(t), "error") : ge(u("errors.unexpected", { message: String(t) }), "error");
}
J("add-template-section").append(J("templates-mantine-mount"));
const jn = Sj({
  project: () => b.project,
  document: () => b.document,
  say: ge,
  guard: be,
  refresh: () => $e()
}), Xt = new bS(), Ir = new Zh(S.canvasEmpty), ar = Y0({
  project: () => b.project,
  document: () => b.document,
  say: ge,
  guard: be,
  refresh: () => $e(),
  fontsChanged: (e) => {
    nv(e.families.length);
    const t = JSON.stringify(e);
    Ya !== null && Ya !== t && (Ir.invalidate(), lo.invalidate()), Ya = t, $n.families = [...e.families], $n.faces = [...e.faces], ut();
  }
}, J("fonts-mantine-mount")), HS = ar.reload().catch(() => {
  Ya = "";
}), am = g0({
  project: () => b.project,
  document: () => b.document,
  pageSet: () => {
    const e = ie.active?.group;
    return e ? { set: e.set, count: e.count } : null;
  },
  say: ge,
  guard: be
}), sm = Q0({
  create: async (e, t, n, o) => {
    let r = !1;
    return await be("create", async () => {
      Ul() && (await rv(e, t, n, o, e), r = !0, await og(e) && ge(u("projects.created", { id: e })));
    }), r;
  }
}), mc = Qw({ say: ge });
CS({
  root: S.canvasEmpty,
  model: Xt,
  thumbnails: Ir,
  host: {
    create: (e) => sm.open(e),
    open: ys,
    duplicate: Kl,
    rename: ag,
    remove: sg,
    export: (e) => {
      be("export project", async () => {
        await ja(e), ie.active?.id === e && b.project === e && b.document && am.open();
      });
    },
    fonts: () => {
      be("fonts", () => mo());
    },
    agents: () => {
      mc.open();
    },
    copyConfig: () => {
      mc.copyConfig();
    }
  }
});
S.agents.addEventListener("click", () => {
  Je.isOpen() && Je.close();
}, { capture: !0 });
const im = "assemblash-follow-v1";
function qr() {
  return Uu(im) !== "off";
}
function qS(e = "settings-agents") {
  S.settingFollow.checked = qr();
  const t = hr(), n = t === "pseudo" ? "en" : t;
  S.settingLanguage.value = n, Je.open(e, { follow: qr(), language: n });
}
S.settings.addEventListener("click", () => qS());
S.settingLanguage.value = hr();
S.settingLanguage.addEventListener("change", () => {
  pb(S.settingLanguage.value);
});
db(() => {
  jo();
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
  e && (S.canvasImage.alt = u("canvas.previewAlt", { name: e })), b.document && (S.version.textContent = xe(Pe(b.document)), Ac(
    `${xe(Math.round(b.document.canvas.width))} × ${xe(Math.round(b.document.canvas.height))}`
  ), ir());
});
S.settingFollow.addEventListener("change", () => {
  qu(im, S.settingFollow.checked ? "on" : "off"), S.settingFollow.checked && Fn(!0);
});
S.settingsFontsOpen.addEventListener("click", () => {
  Je.close(), be("fonts", () => mo(!0));
});
const cm = "assemblash-update-banner-v1";
async function lm() {
  let e;
  try {
    e = await Fu();
  } catch {
    return;
  }
  Il(e);
}
function Il(e) {
  tn.status(e), cv(e), S.settingUpdateCheck.checked = e.consent === "notify", lv(e.consent === null);
  const t = Uu(cm), n = e.newer && !!e.latest && t !== e.latest;
  Ku(n && e.latest ? {
    version: e.latest,
    text: u("updates.versionAvailable", { latest: e.latest, current: e.current }),
    notesUrl: e.notesUrl ?? null
  } : null);
}
async function dm(e) {
  try {
    const t = await ov(e);
    Il(t), ge(t.consent === "notify" ? u("updates.checkOn") : u("updates.checkOff"));
  } catch (t) {
    Jt(u("updates.saveChoiceFailed"), t), lm();
  }
}
S.settingUpdateCheck.addEventListener("change", () => {
  dm(S.settingUpdateCheck.checked ? "notify" : "off");
});
S.settingsForm.addEventListener("submit", (e) => {
  e.submitter?.value === "cancel" && Je.close();
});
function Wr() {
  if (!b.document || b.selection.length !== 1) return null;
  const e = b.selection[0];
  return Oe(Re(b.document)).find(({ layer: t }) => t.id === e)?.layer ?? null;
}
function $t() {
  if (!b.document) return [];
  const e = new Set(b.selection);
  return Oe(Re(b.document)).map(({ layer: t }) => t).filter((t) => e.has(t.id));
}
function sr(e, t = !1) {
  const n = ns(e);
  if (n && (!t || e.protected || e.readOnly)) return n;
  if (!b.document) return null;
  const o = Oe(Re(b.document));
  let r = o.find((a) => a.layer.id === e.id)?.parent;
  for (; r; ) {
    const a = o.find((c) => c.layer.id === r);
    if (!a) break;
    const i = ns(a.layer);
    if (i) return i;
    r = a.parent;
  }
  return null;
}
function Ze(e) {
  return sr(e) === null;
}
function gc() {
  if (!b.document || b.selection.length === 0) return !1;
  const e = Oe(Re(b.document)), t = new Set(b.selection);
  return b.selection.every((n) => {
    const o = e.find((a) => a.layer.id === n);
    if (!o || !Ze(o.layer) || !Ol(e, o.parent) || o.layer.transform.width <= 0 || o.layer.transform.height <= 0) return !1;
    let r = o.parent;
    for (; r; ) {
      if (t.has(r)) return !1;
      r = e.find((a) => a.layer.id === r)?.parent ?? null;
    }
    return !0;
  });
}
function WS(e, t) {
  let n = 0, o = { x: 0, y: 0 };
  const r = () => {
    window.clearTimeout(n), n = 0;
  };
  e.addEventListener("pointerdown", (a) => {
    a.pointerType !== "touch" && a.pointerType !== "pen" || (o = { x: a.clientX, y: a.clientY }, n = window.setTimeout(() => {
      Qr(o.x, o.y), navigator.vibrate?.(20);
    }, 550));
  }), e.addEventListener("pointermove", (a) => {
    Math.hypot(a.clientX - o.x, a.clientY - o.y) > 8 && r();
  }), e.addEventListener("pointerup", r), e.addEventListener("pointercancel", r);
}
let cu = null, vc;
const um = "assemblash-pan-hint-v1";
function US() {
  try {
    return window.sessionStorage.getItem(um) !== null;
  } catch {
    return !1;
  }
}
function KS() {
  window.clearTimeout(vc), S.canvasHints.hidden = !0;
  try {
    window.sessionStorage.setItem(um, "panned");
  } catch {
  }
}
function GS() {
  !b.project || cu === b.project || US() || (cu = b.project, S.canvasHints.hidden = !1, window.clearTimeout(vc), vc = window.setTimeout(() => {
    S.canvasHints.hidden = !0;
  }, 5e3));
}
let Xa = 0;
async function $e() {
  if (Ke(), !b.project) return;
  const e = ++Xa;
  if (await pa(b.project), e !== Xa || !b.project) return;
  const t = await pr(b.project);
  e !== Xa || !b.project || (Zn(t), ms());
}
const Jn = /* @__PURE__ */ new Map();
let hs = !1;
async function pa(e) {
  const t = await Nv(e);
  Jn.set(e, t), Pv(e, t?.root ?? null);
  const n = $c(e), o = Tv(t, n ?? Mv(e));
  return Qu(e, o), e === b.project && (ms(), b.document && !S.canvas.hidden && !Pt && b.document.id === Ct() && ir()), o !== n;
}
function Gt() {
  const e = b.project ? Jn.get(b.project) : null;
  return e ? e.pages.map((t) => t.pageId) : b.document ? [b.document.id] : [];
}
function Ct() {
  return b.project ? $c(b.project) ?? Jn.get(b.project)?.root ?? b.document?.id ?? null : null;
}
function ms() {
  const e = b.project ? Jn.get(b.project) ?? null : null, t = b.project ? $c(b.project) : null;
  kv({
    index: Ev(e, t),
    count: e ? Math.max(e.pages.length, 1) : 1,
    busy: hs,
    open: !!(b.project && b.document)
  });
}
function Al() {
  const e = b.project ? Jn.get(b.project) : null;
  if (e?.pages.length) return e.pages;
  const t = b.document;
  return t ? [{ pageId: t.id, width: t.canvas.width, height: t.canvas.height, version: Pe(t) }] : [];
}
function pm(e) {
  const t = Ct();
  if (!t) return { left: 0, right: 0, top: 0, bottom: 0 };
  const { extents: n } = Oc(Al(), t, e, e.scale), o = window.devicePixelRatio || 1, r = (a) => Math.ceil(a * o - 1e-6) / o;
  return { left: r(n.side), right: r(n.side), top: r(n.top), bottom: r(n.bottom) };
}
function fm(e, t) {
  return { left: e.left + t.left, right: e.right + t.right, top: e.top + t.top, bottom: e.bottom + t.bottom };
}
function YS(e) {
  const t = Ct();
  if (!b.document || !t || t === e || S.canvas.hidden) return;
  if (an(), ya(), b.zoom === null || !b.pan || !Ar) {
    b.pan = null;
    return;
  }
  const n = Oc(Al(), t, Ar, Ar.scale).slots.find((o) => o.pageId === e);
  n && (b.pan = { x: b.pan.x + n.x, y: b.pan.y + n.y });
}
const Da = /* @__PURE__ */ new Map();
let XS = 0;
function La(e, t, n, o, r) {
  const a = document.createElement("button");
  a.type = "button", a.className = `page-stack-button ${e}`, a.title = n, a.setAttribute("aria-label", n);
  const i = document.createElement("i");
  return i.className = `ph ${t}`, i.setAttribute("aria-hidden", "true"), a.append(i), r && a.append(r), a.addEventListener("click", (c) => {
    c.stopPropagation(), hs || o();
  }), a;
}
function JS(e) {
  const t = b.project, n = Ct();
  if (!t || !n || !b.document) {
    S.pageStack.replaceChildren();
    return;
  }
  const o = Al(), r = Oc(o, n, e, e.scale), a = window.devicePixelRatio || 1, i = r.slots.length > 1, c = [], l = /* @__PURE__ */ new Set(), d = (g, v, y, x, w) => {
    g.style.left = `${v}px`, g.style.top = `${y}px`, x !== void 0 && (g.style.width = `${x}px`), w !== void 0 && (g.style.height = `${w}px`);
  };
  for (const g of r.slots) {
    const v = g.index + 1, y = g.pageId === n;
    if (i) {
      const k = document.createElement("div");
      k.className = y ? "page-name active" : "page-name", k.textContent = u("pages.pageName", { index: v }), d(k, g.x, g.y - 34), c.push(k);
    }
    const x = document.createElement("div");
    if (x.className = "page-actions", x.append(
      La(
        "page-duplicate",
        "ph-copy",
        u("pages.duplicateNumbered", { index: v }),
        () => {
          be("duplicate page", () => hm(g.pageId));
        }
      ),
      La(
        "page-add-after",
        "ph-plus",
        u("pages.addAfter", { index: v }),
        () => {
          be("add page", () => Ja(g.index + 1));
        }
      )
    ), x.style.top = `${g.y - 34}px`, x.style.right = `${e.width - g.x - g.width}px`, c.push(x), g.index < r.slots.length - 1) {
      const k = La(
        "page-insert",
        "ph-plus",
        u("pages.insertHere"),
        () => {
          be("add page", () => Ja(g.index + 1));
        }
      );
      d(k, e.width / 2 - 12, g.y + g.height + 8), c.push(k);
    }
    if (y) continue;
    const w = `${t}
${g.pageId}`;
    l.add(w);
    const E = o[g.index];
    let j = Da.get(w);
    if (!j) {
      const k = document.createElement("button");
      k.type = "button", k.className = "page-ghost";
      const I = document.createElement("img");
      I.alt = "", I.loading = "lazy", I.decoding = "async", I.draggable = !1, k.append(I), k.addEventListener("click", (P) => {
        P.stopPropagation();
        const z = k.dataset.pageId;
        z && be("show page", () => Ur(z));
      }), j = { button: k, image: I, version: -1, revision: 0 }, Da.set(w, j);
    }
    j.version !== E.version && (j.version = E.version, j.revision = ++XS), j.button.dataset.pageId = g.pageId;
    const C = u("pages.showPage", { index: v });
    j.button.title = C, j.button.setAttribute("aria-label", C), d(j.button, g.x, g.y, g.width, g.height);
    const T = g.width * a / Math.max(1, E.width), D = Math.min(1, Math.max(1 / 16, 2 ** Math.ceil(Math.log2(Math.max(T, 1e-6))))), A = `${Xo(t, E.version, D, { pageId: g.pageId })}&r=${j.revision}`;
    j.image.getAttribute("src") !== A && (j.image.src = A), c.push(j.button);
  }
  const p = r.slots[r.slots.length - 1], h = La(
    "page-add-below",
    "ph-plus",
    u("pages.addTitle"),
    () => {
      be("add page", () => Ja(r.slots.length));
    },
    u("pages.add")
  ), m = Math.max(140, p?.width ?? e.width);
  d(h, (e.width - m) / 2, r.addY, m), c.push(h), S.pageStack.replaceChildren(...c);
  for (const g of Da.keys()) !l.has(g) && g.startsWith(`${t}
`) && Da.delete(g);
}
async function Ja(e) {
  await fa(
    { action: "insert", at: e },
    (t) => t.pageIds[0] ?? null,
    (t) => u("pages.added", { index: mm(t, t.pageIds[0]) })
  );
}
async function hm(e) {
  await fa(
    { action: "duplicate", pageId: e },
    (t) => t.pageIds[0] ?? null,
    (t) => u("pages.duplicated", { index: mm(t, t.pageIds[0]) })
  );
}
async function Ur(e) {
  const t = b.project;
  if (!t) return;
  const n = Jn.get(t) ?? null;
  YS(e);
  const o = jv(n);
  Qu(t, o ? e : null), Sv(t, o ? e : null), b.document?.id !== e && (b.selection = [], Tt()), await $e();
  const r = Gt();
  ge(u("pages.shown", { index: r.indexOf(Ct() ?? "") + 1, count: r.length }));
}
async function fa(e, t, n) {
  const o = b.project;
  if (o) {
    hs = !0, ms();
    try {
      const r = await Cv(o, e, Gt());
      await pa(o);
      const a = t(r);
      a ? await Ur(a) : await $e(), ge(n(r));
    } finally {
      hs = !1, ms();
    }
  }
}
function mm(e, t) {
  return t ? e.pages.indexOf(t) + 1 : 0;
}
const bn = document.createElement("input");
bn.type = "file";
bn.multiple = !0;
bn.accept = "image/png,image/jpeg,image/webp,image/gif";
bn.hidden = !0;
document.body.append(bn);
bn.addEventListener("change", () => {
  const e = [...bn.files ?? []];
  bn.value = "", e.length && be("add images as pages", async () => {
    const t = b.project;
    if (!t) return;
    const n = [];
    for (const r of e) n.push((await ks(t, r)).asset.id);
    const o = Gt().indexOf(Ct() ?? "") + 1;
    await fa(
      { action: "insertImages", assets: n, at: o },
      (r) => r.pageIds[0] ?? null,
      (r) => it("pages.imagesAdded", r.pageIds.length)
    );
  });
});
Av({
  previous: () => {
    const e = Gt(), t = e[e.indexOf(Ct() ?? "") - 1];
    t && be("show page", () => Ur(t));
  },
  next: () => {
    const e = Gt(), t = e[e.indexOf(Ct() ?? "") + 1];
    t && be("show page", () => Ur(t));
  },
  add: () => {
    be("add page", () => Ja(Gt().indexOf(Ct() ?? "") + 1));
  },
  duplicate: () => {
    be("duplicate page", async () => {
      const e = Ct();
      e && await hm(e);
    });
  },
  addImages: () => bn.click(),
  moveUp: () => {
    be("move page", () => lu(-1));
  },
  moveDown: () => {
    be("move page", () => lu(1));
  },
  remove: () => {
    be("remove page", async () => {
      const e = Ct(), t = b.project ? Jn.get(b.project) : null;
      if (!e || !t) return;
      const n = Gt().indexOf(e);
      if (!window.confirm(u("pages.removeConfirm", { index: n + 1 }))) return;
      const o = Zv(t, e);
      await fa(
        { action: "remove", pageId: e },
        () => o,
        () => u("pages.removed")
      );
    });
  }
});
async function lu(e) {
  const t = Ct();
  if (!t) return;
  const n = Gt().indexOf(t) + e;
  n < 0 || n >= Gt().length || await fa(
    { action: "move", pageId: t, to: n },
    () => t,
    () => u("pages.moved", { index: n + 1 })
  );
}
function Zn(e, t = !1) {
  const n = t && !b.selection.length && b.document?.id === e.id && JSON.stringify(b.document.canvas) === JSON.stringify(e.canvas) && JSON.stringify(b.document.assets) === JSON.stringify(e.assets), o = b.drag?.mode === "resize" ? b.drag : vt;
  o && (e.id !== b.document?.id || Pe(e) !== o.version) && Ke(), e !== uu && (uu = e, ho += 1, ep());
  const r = b.document;
  b.document = e, Uh(e), ie.active && r !== e && (!r || Pe(r) !== Pe(e) || JSON.stringify(r) !== JSON.stringify(e)) && (ie.active.record.thumbnailRevision++, Vt()), Gu(b.project, e), b.selection = b.selection.filter(
    (c) => Oe(Re(e)).some(({ layer: l }) => l.id === c)
  ), S.version.textContent = xe(Pe(e)), S.canvasEmpty.hidden = !0, S.canvas.hidden = !1, S.canvasControlsRoot.hidden = !1, Cc && (Cc = !1, Kn(!0, !1)), GS(), Ac(
    `${xe(Math.round(e.canvas.width))} × ${xe(Math.round(e.canvas.height))}`
  ), b.slots = e.slots ?? [], Yt !== null && Pe(e) !== Yt && Tt();
  const a = `${b.project ?? ""}
${e.canvas.width}
${e.canvas.height}`, i = a !== yc;
  yc = a, ir(), xm(), i ? Sn() : Cm(), Rt(), pt(), n || ut(), gm();
}
function gm() {
  ZS().catch((e) => Jt("presets", e)), uC().catch((e) => Jt("history", e));
}
let bc = 0;
async function ZS() {
  if (!b.project) return;
  const e = ++bc, t = await gv(b.project);
  e === bc && (b.presets = t);
}
const QS = 110, vm = 96, eC = 96;
let Pt = null, yn = 0, Wo = 0, bm = 1, Kr = { x: 0, y: 0 }, Dl = null, Ar = null, zo = null, yc = null;
function Lt() {
  S.canvas.dataset.view = Pt !== null || Wo !== 0 ? "moving" : si.pendingKey !== null || Dn.pendingKey !== null ? "loading" : "settled";
}
const si = new Nh({ onIdle: Lt }), Dn = new Nh({ onIdle: Lt });
let du = 0, Ll = null, ho = 0, uu = null, Gr = !1, pu = null, io = null, co = null;
async function ym() {
  await Promise.all([si.idle(), Dn.idle()]);
}
function xm() {
  if (!b.project || !b.document) return;
  const e = b.project, t = Pe(b.document), n = ho, o = vr();
  Ll = o, du += 1, si.request(`${e}
${t}
${o}
${du}`, async (r) => {
    let a;
    try {
      a = await Yo(Xo(e, t, o, { encode: "fast" }), r);
    } catch (l) {
      !r.aborted && !Yu(l) && Jt("preview", l);
      return;
    }
    const i = b.document;
    if (r.aborted || b.project !== e || !i || ho !== n) {
      URL.revokeObjectURL(a);
      return;
    }
    const c = S.canvasImage.src;
    S.canvasImage.src = a, c.startsWith("blob:") && URL.revokeObjectURL(c), io = { project: e, revision: n, scale: o }, !b.drag && (Yt === null || t >= Yt) && Tt(), S.canvasImage.dataset.previewName = i.name ?? e, S.canvasImage.alt = u("canvas.previewAlt", { name: i.name ?? e }), co && !jm() && ii(), Sm(), AS();
  }), Lt();
}
function tC() {
  !b.document || vr() === Ll || xm();
}
function ha() {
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
function ma(e = ha()) {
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
function vr() {
  if (!b.document) return 1;
  const e = Math.max(1, window.devicePixelRatio || 1);
  return T0(b.document.canvas, ga() * e);
}
function wm() {
  return bm * (window.devicePixelRatio || 1);
}
function jm() {
  return !Gr || !b.document || S.canvas.hidden ? !1 : M0(vr(), wm());
}
function ii() {
  const e = co;
  co = null, e && (e.image.remove(), URL.revokeObjectURL(e.url));
}
function Sm() {
  const e = co;
  if (!e) return;
  const t = b.document !== null && e.project === b.project && e.revision === ho, n = io !== null && io.project === e.project && io.revision === e.revision;
  e.image.hidden = !(t || n);
}
function fu() {
  Gr && (Gr = !1, console.warn("the engine does not render preview regions; the editor shows the whole-canvas preview only"), ii());
}
function Cm() {
  if (!b.project || !b.document || S.canvas.hidden || !jm()) {
    Dn.cancel();
    const p = b.document ? vr() : 0;
    (!Gr || !b.document || S.canvas.hidden || io !== null && io.scale >= p) && ii(), Lt();
    return;
  }
  const e = b.project, t = { width: b.document.canvas.width, height: b.document.canvas.height }, n = Pe(b.document), o = ho, r = window.devicePixelRatio || 1, a = wm(), i = R0(t, Lm(S.canvas), Jr()), c = i && I0(t, i, a, Math.round(eC * r));
  if (!i || !c) {
    Dn.cancel(), Lt();
    return;
  }
  const l = co;
  if (l && l.project === e && l.revision === o && Math.abs(l.region.scale - c.scale) <= c.scale * 1e-9 && A0(l.region, i, t, 0.5 / c.scale)) {
    Dn.cancel(), Lt();
    return;
  }
  const d = [e, o, c.scale, c.x, c.y, c.w, c.h].join(`
`);
  if (d === pu) {
    Dn.cancel(), Lt();
    return;
  }
  Dn.request(d, async (p) => {
    let h;
    try {
      const w = await na(
        Xo(e, n, c.scale, { region: c, encode: "fast" }),
        p
      ), E = O0(new Uint8Array(await w.slice(0, 24).arrayBuffer()));
      if (E && !Hd(E, c.pixels)) {
        fu();
        return;
      }
      h = URL.createObjectURL(w);
    } catch (w) {
      if (p.aborted || Yu(w)) return;
      w instanceof Ue && w.code === "previewTooLarge" ? pu = d : Jt("preview", w);
      return;
    }
    const m = document.createElement("img");
    m.id = "canvas-region", m.alt = "", m.draggable = !1, m.src = h;
    const g = await m.decode().then(() => !0, () => !1), v = p.aborted || b.project !== e || !b.document || ho !== o, y = g && Hd({ width: m.naturalWidth, height: m.naturalHeight }, c.pixels);
    if (g && !y && fu(), v || !y) {
      URL.revokeObjectURL(h);
      return;
    }
    m.style.left = `${c.x / t.width * 100}%`, m.style.top = `${c.y / t.height * 100}%`, m.style.width = `${c.w / t.width * 100}%`, m.style.height = `${c.h / t.height * 100}%`, m.dataset.version = String(n), m.dataset.scale = String(c.scale), m.dataset.region = [c.x, c.y, c.w, c.h].join(",");
    const x = co;
    co = { project: e, revision: o, region: c, url: h, image: m }, Sm(), S.canvasImage.after(m), x && (x.image.remove(), URL.revokeObjectURL(x.url));
  }), Lt();
}
function nC() {
  tC(), Cm();
}
function Rt() {
  _S.setSnapshot({
    document: b.document,
    selectedIds: b.selection,
    query: Hr,
    history: wo,
    dock: rr,
    thumbnails: oC()
  });
}
let hu = null, mu = null;
function oC() {
  return b.project !== hu && (hu = b.project, Dv(b.project)), !b.project || !b.document || (b.document !== mu && (mu = b.document, ep()), Oe(Re(b.document)).length > Lv) ? null : {
    project: b.project,
    version: Pe(b.document),
    canvas: { width: b.document.canvas.width, height: b.document.canvas.height }
  };
}
function Yr(e, t) {
  let n = { x: 0, y: 0 }, o = t;
  for (; o !== null; ) {
    const r = e.find(({ layer: a }) => a.id === o);
    if (!r || (r.layer.transform.rotation ?? 0) !== 0) return null;
    n = {
      x: n.x + r.layer.transform.x,
      y: n.y + r.layer.transform.y
    }, o = r.parent;
  }
  return n;
}
function Ol(e, t) {
  let n = t;
  for (; n; ) {
    const o = e.find((r) => r.layer.id === n);
    if (!o || o.layer.transform.flipHorizontal || o.layer.transform.flipVertical) return null;
    n = o.parent;
  }
  return Yr(e, t);
}
function pt() {
  if (Rl.reposition(), S.overlay.replaceChildren(), !b.document) return;
  const { width: e, height: t } = b.document.canvas, n = Oe(Re(b.document)), o = n.flatMap(({ layer: l, parent: d }) => {
    const p = Ol(n, d);
    return p ? [{
      layer: l,
      x: l.transform.x + p.x,
      y: l.transform.y + p.y,
      width: l.transform.width,
      height: l.transform.height
    }] : [];
  });
  for (const l of o) {
    const d = document.createElement("div");
    d.className = "layer-hitbox", d.dataset.id = l.layer.id, d.style.left = `${l.x / e * 100}%`, d.style.top = `${l.y / t * 100}%`, d.style.width = `${l.width / e * 100}%`, d.style.height = `${l.height / t * 100}%`, d.style.transformOrigin = "center", d.style.transform = `rotate(${l.layer.transform.rotation ?? 0}deg)`, d.addEventListener("pointerdown", (p) => {
      p.shiftKey || p.ctrlKey || p.metaKey ? b.selection = b.selection.includes(l.layer.id) ? b.selection.filter((h) => h !== l.layer.id) : [...b.selection, l.layer.id] : b.selection.includes(l.layer.id) || (b.selection = [l.layer.id]), Rt(), ut(), pt();
    }), d.addEventListener("dblclick", (p) => {
      p.stopPropagation(), l.layer.type === "text" && cr(l.layer);
    }), d.addEventListener("contextmenu", (p) => {
      p.preventDefault(), b.selection.includes(l.layer.id) || (b.selection = [l.layer.id]), Rt(), ut(), pt(), Qr(p.clientX, p.clientY);
    }), WS(d), S.overlay.append(d);
  }
  const r = o.filter(({ layer: l }) => b.selection.includes(l.id));
  if (r.length === 0) return;
  Mm(r.map(({ layer: l }) => l.id));
  const a = r.length === 1 ? {
    x: r[0].x,
    y: r[0].y,
    width: r[0].width,
    height: r[0].height
  } : jl(r.map((l) => ({
    x: l.x,
    y: l.y,
    width: l.width,
    height: l.height,
    rotation: l.layer.transform.rotation ?? 0
  }))), i = document.createElement("div");
  if (i.className = "handle-box", i.style.left = `${a.x / e * 100}%`, i.style.top = `${a.y / t * 100}%`, i.style.width = `${a.width / e * 100}%`, i.style.height = `${a.height / t * 100}%`, i.style.transformOrigin = "center", r.length === 1 && (i.style.transform = `rotate(${r[0]?.layer.transform.rotation ?? 0}deg)`), i.dataset.ids = b.selection.join(","), i.addEventListener("contextmenu", (l) => {
    l.preventDefault(), l.stopPropagation(), Qr(l.clientX, l.clientY);
  }), r.every(({ layer: l }) => Ze(l))) {
    i.addEventListener("pointerdown", (d) => Bi(d, r, a, "move")), i.addEventListener("dblclick", (d) => {
      d.stopPropagation();
      const p = r.length === 1 && r[0]?.layer.type === "text" ? r[0].layer : null;
      p && cr(p);
    }), gc() || (i.title = u("canvas.resizeUnavailable"));
    for (const d of gc() ? ["nw", "n", "ne", "e", "se", "s", "sw", "w"] : []) {
      const p = document.createElement("button");
      p.type = "button", p.className = `resize-handle handle-${d}`, p.dataset.handle = d, p.dataset.resizeHandle = d, p.setAttribute("aria-label", u("canvas.resizeHandle", { handle: d })), p.title = u("canvas.resizeHelp"), p.setAttribute("aria-description", p.title), p.dataset.i18nAttr = "title:canvas.resizeHelp;aria-description:canvas.resizeHelp", p.addEventListener("pointerdown", (h) => {
        h.stopPropagation(), Bi(h, r, a, "resize", d);
      }), i.append(p);
    }
    const l = document.createElement("button");
    l.type = "button", l.className = "rotation-handle", l.setAttribute("aria-label", u("canvas.rotateSelection")), l.dataset.i18nAttr = "aria-label:canvas.rotateSelection", l.innerHTML = '<i class="ph ph-arrow-clockwise" aria-hidden="true"></i>', l.addEventListener("pointerdown", (d) => {
      d.stopPropagation(), Bi(d, r, a, "rotate");
    }), i.append(l);
  } else
    i.classList.add("guarded"), i.title = r.map(({ layer: l }) => sr(l)).filter(Boolean).join("; ");
  S.overlay.append(i);
}
let $l = null;
function rC(e) {
  if (!b.document) return;
  const t = b.document.canvas, n = ie.active?.record.canvasDraft, o = document.createElement("form");
  o.id = "canvas-settings", o.className = "canvas-settings", o.setAttribute("aria-label", u("canvas.settingsLabel")), o.innerHTML = [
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
  const r = o.querySelector("#canvas-width-mount"), a = o.querySelector("#canvas-height-mount");
  let i = null, c = null, l = null;
  Ce.push(ht(r, {
    id: "canvas-width",
    label: () => u("canvas.widthPx"),
    value: n?.width ?? String(t.width),
    type: "number",
    min: 0,
    step: "any",
    onMount: (A) => {
      i = A, D();
    },
    onCommit: () => {
    }
  })), Ce.push(ht(a, {
    id: "canvas-height",
    label: () => u("canvas.heightPx"),
    value: n?.height ?? String(t.height),
    type: "number",
    min: 0,
    step: "any",
    onMount: (A) => {
      c = A, D();
    },
    onCommit: () => {
    }
  }));
  const d = o.querySelector("#canvas-transparent-mount"), p = o.querySelector("#canvas-size-anchor-grid"), h = o.querySelector(".canvas-anchor-fieldset"), m = o.querySelector("#canvas-apply-mount");
  let g = n?.background ?? t.background ?? "#ffffff", v = t.backgroundImage ?? null, y = n?.transparent ?? t.background == null, x = n?.anchor ?? "top-left";
  $l = () => i && c && l && !l.disabled ? { width: i.value, height: c.value, background: g, transparent: y, anchor: x } : void 0, Za(
    o.querySelector("#canvas-background-paint"),
    "canvas-background",
    u("common.background"),
    g,
    !1,
    (A) => {
      g = A, y = !1, j(), D();
    }
  );
  const w = () => ({
    id: "canvas-transparent",
    label: () => u("canvas.transparentBackground"),
    checked: y,
    onChange(A) {
      y = A, D();
    }
  });
  let E = Rr(d, w());
  Ce.push(() => E());
  function j() {
    Bc(() => {
      E(), E = Rr(d, w());
    });
  }
  const C = iS(p, x, !0, (A) => {
    x = A, D();
  });
  Ce.push(C.destroy), Ce.push(rS(o.querySelector("#canvas-background-image-mount"), {
    assets: b.document.assets ?? [],
    value: v,
    onChange(A) {
      v = A, he(A ? "set canvas background image" : "clear canvas background image", A ? { op: "updateCanvas", backgroundImage: A } : { op: "updateCanvas", clearBackgroundImage: !0 });
    },
    onUpload(A) {
      const k = b.project;
      k && be("upload canvas background image", async () => {
        const I = await ks(k, A), P = {
          op: "updateCanvas",
          backgroundImage: { asset: I.asset.id, fit: v?.fit ?? "fill" }
        }, z = await Gn(k, P, I.version);
        ge(u("status.editDone", { version: z.version })), z.document ? Zn(z.document) : await $e();
      });
    }
  })), Ce.push(ct(m, {
    id: "canvas-apply",
    type: "submit",
    label: () => u("canvas.applyChanges"),
    className: "primary",
    disabled: !0,
    onMount: (A) => {
      l = A, D();
    },
    onClick: () => {
    }
  }));
  const T = () => !!(i && c && (Number(i.value) !== t.width || Number(c.value) !== t.height));
  function D() {
    if (!(!i || !c || !l)) {
      for (const A of [i, c])
        A.setCustomValidity(Number.isFinite(A.valueAsNumber) && A.valueAsNumber > 0 ? "" : u("canvas.invalidDimension"));
      h.disabled = !T(), C.setState(x, !T()), l.disabled = !T() && gu(y ? null : g, t.background ?? null);
    }
  }
  o.addEventListener("input", D), o.addEventListener("change", D), o.addEventListener("submit", (A) => {
    if (A.preventDefault(), D(), !l || l.disabled || !o.reportValidity() || !i || !c) return;
    const k = y ? null : g, I = {
      op: "updateCanvas",
      ...T() ? { width: Number(i.value), height: Number(c.value), anchor: x } : {},
      ...gu(k, t.background ?? null) ? {} : { background: k }
    };
    l.disabled = !0, ie.active && (ie.active.record.canvasDraft = void 0), he("update canvas", I);
  }), D(), e.append(o);
}
function Xr(e, t) {
  const n = TS(
    e,
    t,
    !["Clip and mirror", "Appearance", "Effects", "Presets", "Slots"].includes(t)
  );
  return Em.push(n.destroy), n.body;
}
const km = [], Ce = [], Em = [];
let zn = 0;
function Za(e, t, n, o, r, a, i, c, l = !1) {
  Ce.push(Gj(e, { id: t, label: n, value: o, disabled: r, onCommit: a, className: i, clear: c, compact: l }));
}
function gu(e, t) {
  return JSON.stringify(e) === JSON.stringify(t);
}
function vu(e, t) {
  const n = U0({ store: () => $n }, (o) => {
    he("change font", { op: "update", id: e.id, fontFamily: o });
  });
  return km.push(n), n.setFamily(e.fontFamily), n.setDisabled(t), n;
}
let bu = "";
function aC(e) {
  const t = e.map((n) => n.id).join(",");
  t !== bu && e.length === 1 && e[0]?.type === "text" && (Qn("properties"), window.matchMedia("(max-width: 720px)").matches && !Uo() && ln(!0)), bu = t;
}
function ut() {
  Bc(sC);
}
function sC() {
  $l = null;
  for (const P of km.splice(0)) P.destroy();
  for (const P of Ce.splice(0)) P();
  for (const P of Em.splice(0)) P();
  sc(S.inspector), sc(S.advancedInspector), S.inspector.replaceChildren(), S.advancedInspector.replaceChildren();
  let e = S.advancedInspector;
  const t = (P) => (e = Xr(S.advancedInspector, P), e), n = $t(), o = n.length === 1 ? n[0] ?? null : null;
  aC(n);
  const r = n.map((P) => P.id).join(",");
  if (r !== iu && (Rn.clear(), iu = r), S.deleteLayer.disabled = n.length === 0 || n.some((P) => !Ze(P)), S.groupLayers.disabled = n.length < 2 || n.some((P) => !Ze(P)), Vl(n), S.inspector.hidden = n.length === 0, Rl.set(n.length ? Hl(n) : [], n.some((P) => !!P.protected)), n.length === 0) {
    const P = document.createElement("p");
    if (P.className = "empty-panel-copy", P.dataset.i18n = b.document ? "editor.setCanvasHint" : "editor.openProjectHint", P.textContent = u(b.document ? "editor.setCanvasHint" : "editor.openProjectHint"), e.append(P), b.document) {
      const z = Xr(S.advancedInspector, "Canvas");
      rC(z);
    }
    return;
  }
  const a = n.some((P) => !Ze(P));
  let i = 0;
  const c = (P, z, L, F = a, _ = "toolbar-action", V, M = !1) => {
    const N = document.createElement("span");
    return N.className = "inspector-button-host", N.style.display = "contents", Ce.push(ct(N, {
      id: `inspector-action-${++i}`,
      label: () => u(P),
      icon: z,
      className: _,
      iconOnly: M,
      tooltip: !0,
      disabled: F,
      onMount(R) {
        V?.(R);
      },
      onClick: L
    })), N;
  };
  if (o?.type === "text") {
    const P = document.createElement("label");
    P.className = "toolbar-field toolbar-font", P.append(su("editor.fontFamily")), P.firstElementChild?.classList.add("sr-only");
    const z = vu(o, a);
    P.append(z.root), S.inspector.append(P);
    const L = document.createElement("span");
    L.className = "toolbar-field toolbar-number", Ce.push(ht(L, {
      id: "toolbar-font-size",
      label: () => u("editor.fontSize"),
      title: () => u("editor.fontSize"),
      value: String(o.fontSize),
      type: "number",
      size: "xs",
      min: 1,
      disabled: a,
      className: "toolbar-font-size",
      onCommit: (V) => {
        he("change font size", {
          op: "update",
          id: o.id,
          fontSize: Number(V)
        });
      }
    })), S.inspector.append(L);
    const F = document.createElement("div");
    F.className = "toolbar-paint", Za(
      F,
      "text-color",
      u("editor.textColour"),
      o.color ?? "#000000",
      a,
      (V) => {
        he("change colour", { op: "update", id: o.id, color: V });
      },
      "toolbar-colour",
      void 0,
      !0
    ), S.inspector.append(F);
    for (const [V, M] of [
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
      }[V], R = c(N, M, () => {
        he(`align text ${V}`, { op: "update", id: o.id, align: V });
      }, a, "icon-button toolbar-icon", ($) => {
        const H = (o.align ?? "left") === V;
        $.dataset.textAlign = V, $.classList.toggle("selected", H), $.setAttribute("aria-pressed", String(H));
      }, !0);
      S.inspector.append(R);
    }
    const _ = document.createElement("span");
    _.className = "toolbar-divider", S.inspector.append(_);
  } else {
    const P = document.createElement("span");
    P.className = "selection-label", n.length === 1 ? P.textContent = o?.type ?? u("editor.layerGeneric") : (P.dataset.i18nCount = "editor.layerCount", P.dataset.count = String(n.length), P.textContent = it("editor.layerCount", n.length)), S.inspector.append(P);
  }
  const l = n.map((P) => P.id);
  if (S.inspector.append(
    c("editor.centreHorizontally", "ph-align-center-horizontal", () => {
      he("centre horizontally", { op: "centerOnCanvas", ids: l, axis: "horizontal" });
    }, a, "toolbar-action toolbar-compact"),
    c("editor.centreVertically", "ph-align-center-vertical", () => {
      he("centre vertically", { op: "centerOnCanvas", ids: l, axis: "vertical" });
    }, a, "toolbar-action toolbar-compact"),
    c("position.title", "ph-bounding-box", () => Cn(), !1, "toolbar-action position-button")
  ), l.length > 1 && S.inspector.append(c("layers.groupButton", "ph-stack", () => {
    he("group", { op: "group", ids: l });
  })), S.inspector.append(c("editor.duplicate", "ph-copy", () => {
    bt("duplicate", l.map((P) => ({ op: "duplicate", id: P })));
  })), !o) {
    const P = document.createElement("p");
    P.className = "empty-panel-copy";
    const z = n.filter((F) => F.type === "text"), L = z.length > 1 && new Set(z.map((F) => F.fontFamily)).size > 1;
    P.dataset.i18n = L ? "properties.mixedFonts" : "editor.selectionCountHint", P.textContent = L ? u("properties.mixedFonts") : u("editor.selectionCountHint", { count: n.length }), e.append(P);
    return;
  }
  const d = sr(o);
  if (d) {
    const P = document.createElement("p");
    P.className = "guarded-note", P.textContent = d, e.append(P);
  }
  const p = (P, z, L, F = "number", _, V, M = !1) => {
    const N = document.createElement("div");
    N.className = "field", Ce.push(ht(N, {
      id: V ?? `field-${P.replaceAll(".", "-")}`,
      label: () => u(P),
      value: z,
      type: F,
      className: V,
      disabled: d !== null || M,
      list: _,
      scrub: P === "properties.fontSize" ? { min: 1 } : P === "properties.cornerRadius" || P === "properties.clipRadius" ? { min: 0 } : void 0,
      onCommit(R) {
        if (R === z) return;
        const $ = L(R);
        $ && he(`change ${u(P)}`, $);
      }
    })), e.append(N);
  }, h = (P, z, L, F, _, V = !1) => {
    const M = document.createElement("div");
    M.className = "field", Ce.push(ht(M, {
      id: z,
      label: () => u(P),
      value: L,
      className: z,
      disabled: d !== null || V,
      options: F,
      onCommit: _
    })), e.append(M);
  }, m = (P, z, L, F, _) => {
    const V = document.createElement("div");
    V.className = "field paint-field", Za(
      V,
      z,
      u(P),
      L,
      d !== null,
      (M) => {
        he(`change ${u(P)}`, F(M));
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
    P.style.display = "contents", Ce.push(ct(P, {
      id: "edit-layer-text",
      label: () => u("canvas.editText"),
      icon: "ph-pencil-simple",
      className: "wide-action edit-text-button",
      disabled: d !== null,
      onClick: () => cr(o)
    })), e.append(P);
    const z = $n.families.includes(o.fontFamily), L = document.createElement("div");
    L.className = "current-font-summary";
    const F = document.createElement("strong");
    F.className = "current-font-family", F.textContent = o.fontFamily;
    const _ = document.createElement("span");
    if (_.className = "current-font-face", _.textContent = `${o.fontWeight ?? 400} · ${o.fontStyle ?? "normal"} · ${o.fontSize} px`, L.append(F, _), z) {
      const O = document.createElement("span");
      O.className = "current-font-specimen";
      const Y = $n.faces.find(
        (Q) => Q.family === o.fontFamily && Q.weight === (o.fontWeight ?? 400) && Q.style === (o.fontStyle ?? "normal")
      );
      if (Y)
        Th(O, Y);
      else {
        const Q = document.createElement("span");
        Q.className = "font-specimen-status", Q.textContent = u("fonts.previewUnavailable"), O.append(Q);
      }
      L.append(O);
    } else {
      const O = document.createElement("p");
      O.className = "current-font-status", O.dataset.i18n = "properties.fontMissing", O.textContent = u("properties.fontMissing");
      const Y = document.createElement("span");
      Y.style.display = "contents", Ce.push(ct(Y, {
        id: "install-fonts",
        label: () => u("fonts.installFonts"),
        className: "small",
        onClick: () => {
          be("fonts", () => mo(!0));
        }
      })), L.append(O, Y);
    }
    e.append(L);
    const V = document.createElement("label");
    V.className = "field", V.append(su("properties.font"));
    const M = vu(o, d !== null);
    V.append(M.root), e.append(V), p("properties.fontSize", String(o.fontSize), (O) => ({ op: "update", id: o.id, fontSize: Number(O) })), p("properties.lineHeight", String(o.lineHeight ?? 1.2), (O) => ({ op: "update", id: o.id, lineHeight: Number(O) })), p("properties.paragraphSpacing", String(o.paragraphSpacing ?? 0), (O) => ({ op: "update", id: o.id, paragraphSpacing: Number(O) }));
    const N = Mh(o.fontFamily, $n.faces);
    if (N.length) {
      const O = o.fontWeight ?? 400, Y = o.fontStyle ?? "normal", Q = [.../* @__PURE__ */ new Set([
        ...N.filter((ae) => ae.style === Y).map((ae) => ae.weight),
        O
      ])].sort((ae, se) => ae - se);
      h(
        "properties.weight",
        "font-weight",
        String(O),
        Q.map((ae) => ({ value: String(ae), label: String(ae) })),
        (ae) => {
          he("change Weight", { op: "update", id: o.id, fontWeight: Number(ae) });
        }
      );
    } else
      p("properties.weight", String(o.fontWeight ?? 400), (O) => ({ op: "update", id: o.id, fontWeight: Number(O) }));
    p("properties.letterSpacing", String(o.letterSpacing ?? 0), (O) => ({ op: "update", id: o.id, letterSpacing: Number(O) }));
    const R = o.fontStyle ?? "normal", $ = o.fontWeight ?? 400, H = N.filter((O) => O.weight === $).map((O) => O.style === "oblique" ? "italic" : O.style), K = N.length ? [.../* @__PURE__ */ new Set([...H, R])] : [R];
    if (h(
      "properties.style",
      "font-style",
      o.fontStyle ?? "normal",
      K.map((O) => ({ value: O, label: O })),
      (O) => {
        he("change font style", { op: "update", id: o.id, fontStyle: O });
      }
    ), h(
      "properties.verticalAlign",
      "vertical-align",
      o.verticalAlign ?? "top",
      ["top", "middle", "bottom"].map((O) => ({ value: O, label: O })),
      (O) => {
        he("change vertical align", { op: "update", id: o.id, verticalAlign: O });
      }
    ), m(
      "properties.colour",
      "text-fill",
      o.color ?? "#000000",
      (O) => ({ op: "update", id: o.id, color: O })
    ), m(
      "properties.strokeColour",
      "text-stroke",
      o.stroke?.color ?? "#000000",
      (O) => ({ op: "update", id: o.id, stroke: { color: O, width: o.stroke?.width ?? 1 } }),
      { className: "text-stroke-none", disabled: !o.stroke, onClear: () => {
        he("clear text stroke", { op: "update", id: o.id, stroke: null });
      } }
    ), p("properties.strokeWidth", String(o.stroke?.width ?? 1), (O) => ({ op: "update", id: o.id, stroke: { color: o.stroke?.color ?? "#000000", width: Number(O) } })), b.project && b.document) {
      const O = wu(b.project, b.document, o), Y = document.createElement("div");
      e.append(Y), Ce.push(tS(Y, {
        capture: O,
        layer: o,
        drafts: or,
        disabled: d !== null,
        fonts: { store: () => $n },
        submit: fC,
        reload: async () => {
          const Q = await yt.outcome("reload runs", async () => {
            if (b.project !== O.project || b.document?.id !== O.document) throw new Error(u("runs.notSent"));
            const ae = await pr(O.project);
            if (b.project !== O.project || b.document?.id !== O.document) throw new Error(u("runs.notSent"));
            const se = Oe(Re(ae)).find((ce) => ce.layer.id === O.layer)?.layer;
            if (!se || se.type !== "text") throw new Error(u("runs.notSent"));
            or.set(ai(O), Yh(wu(O.project, ae, se))), Zn(ae);
          });
          return Q.status === "refused" ? String(Q.error) : null;
        }
      }));
    }
  }
  t("Transform");
  const g = document.createElement("div");
  g.className = "property-grid";
  const v = (P, z, L) => {
    const F = `transform-${P.split(".").at(-1)}`, _ = document.createElement("div");
    _.className = "field", Ce.push(ht(_, {
      id: F,
      label: () => u(P),
      value: z,
      type: "number",
      scrub: P === "properties.opacity" ? { min: 0, max: 1, step: 0.01 } : P === "properties.width" || P === "properties.height" ? { min: 1 } : {},
      className: F,
      disabled: d !== null,
      onCommit(V) {
        const M = L(V);
        M && he(`change ${u(P)}`, M);
      }
    })), g.append(_);
  }, y = o.transform;
  if (v("properties.x", String(y.x), (P) => yu(o, Number(P), y.y)), v("properties.y", String(y.y), (P) => yu(o, y.x, Number(P))), v("properties.width", String(y.width), (P) => xu(o, Number(P), y.height)), v("properties.height", String(y.height), (P) => xu(o, y.width, Number(P))), v("properties.rotation", String(y.rotation ?? 0), (P) => ({ op: "rotate", id: o.id, degrees: Number(P) })), v("properties.opacity", String(o.opacity ?? 1), (P) => ({ op: "update", id: o.id, opacity: Number(P) })), e.append(g), (o.type === "image" || o.type === "svg") && (e = t("Media"), h(
    "properties.fit",
    "layer-fit",
    o.fit ?? "fill",
    Ov.map((P) => ({ value: P, label: P })),
    (P) => {
      he("change fit", { op: "update", id: o.id, fit: P });
    }
  ), o.type === "image")) {
    const P = zS(o), z = FS(o), L = z?.width ?? null, F = z?.height ?? null, _ = typeof L == "number" && L > 0 && typeof F == "number" && F > 0, V = document.createElement("p");
    V.className = "hint";
    const M = _ ? "canvas.cropAvailableHint" : "canvas.cropUnavailableHint";
    V.dataset.i18n = M, V.textContent = u(M), e.append(V);
    const N = P ?? { x: 0, y: 0, width: L ?? 0, height: F ?? 0 }, R = (O, Y, Q, ae) => {
      p(O, String(Q), (se) => ae(Number(se)), "number", void 0, Y, !_);
    }, $ = (O) => !Number.isFinite(O.x) || !Number.isFinite(O.y) || !(O.width > 0) || !(O.height > 0) ? null : { op: "update", id: o.id, crop: O };
    R("canvas.cropX", "crop-x", N.x, (O) => $({ ...N, x: O })), R("canvas.cropY", "crop-y", N.y, (O) => $({ ...N, y: O })), R("canvas.cropWidth", "crop-width", N.width, (O) => $({ ...N, width: O })), R("canvas.cropHeight", "crop-height", N.height, (O) => $({ ...N, height: O }));
    const H = document.createElement("div");
    H.className = "field";
    const K = document.createElement("span");
    K.style.display = "contents", Ce.push(ct(K, {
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
  const x = dv(o);
  if (x) {
    e = t("Generated");
    const P = document.createElement("p");
    if (P.className = "hint", P.dataset.i18n = "generated.inspectorHint", P.textContent = u("generated.inspectorHint"), e.append(P), x.kind === "chart") {
      const F = typeof x.spec.type == "string" ? x.spec.type : "bar";
      h(
        "generated.chartType",
        "generated-layer-chart-type",
        F,
        zu.map((_) => ({ value: _, label: u(Oh[_]) })),
        (_) => {
          _ !== F && be("change chart type", async () => {
            if (!b.project || !b.document) return;
            const V = await rd(
              b.project,
              o.id,
              { chartType: _ },
              Pe(b.document)
            );
            ge(u("generated.regeneratedVersion", { version: V.version })), await $e();
          });
        }
      );
    }
    const z = document.createElement("div");
    z.className = "field";
    const L = document.createElement("span");
    L.style.display = "contents", Ce.push(ct(L, {
      id: "generated-layer-replace-spec",
      label: () => u("generated.replaceSpec"),
      title: () => u("generated.replaceSpecTitle"),
      className: "small",
      disabled: d !== null,
      onClick: () => rm.replace(x.kind, x.spec, (F) => Zm("replace generated spec", async () => {
        if (!b.project || !b.document || !("spec" in F)) return;
        const _ = await rd(
          b.project,
          o.id,
          { spec: F.spec },
          Pe(b.document)
        );
        ge(u("generated.regeneratedVersion", { version: _.version })), await $e();
      }))
    })), z.append(L), e.append(z);
  }
  if (o.type === "shape") {
    e = t("Shape");
    const P = Ic(o), z = o.stroke?.color ?? tm, L = o.stroke?.width ?? nm, F = (O, Y, Q, ae, se, ce) => {
      const B = document.createElement("div");
      B.className = "field shape-field";
      const pe = document.createElement("span");
      pe.dataset.i18n = O, pe.textContent = u(O);
      const Z = document.createElement("span");
      Z.className = "shape-paint", Za(
        Z,
        Y,
        u(O),
        Q,
        d !== null,
        (W) => {
          he(`change ${u(O)}`, se(W));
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
      ), ae || (Z.title = u("canvas.noColor", { label: u(O).toLowerCase() })), B.append(pe, Z), e.append(B);
    };
    F(
      "properties.fill",
      "shape-fill",
      o.fill ?? Tl,
      !!o.fill,
      (O) => ({ op: "update", id: o.id, fill: O }),
      () => ({ op: "update", id: o.id, fill: null })
    ), F(
      "properties.stroke",
      "shape-stroke",
      z,
      !!o.stroke,
      (O) => ({ op: "update", id: o.id, stroke: { color: O, width: L } }),
      () => ({ op: "update", id: o.id, stroke: null })
    ), p(
      "properties.strokeWidth",
      String(L),
      (O) => ({
        op: "update",
        id: o.id,
        stroke: { color: z, width: Number(O) }
      }),
      "number",
      void 0,
      "shape-stroke-width"
    ), P === "rect" && p(
      "properties.cornerRadius",
      String(uv(o)),
      (O) => ({ op: "update", id: o.id, cornerRadius: Number(O) }),
      "number",
      void 0,
      "shape-corner-radius"
    );
    const _ = (O, Y) => {
      const Q = Rn.get(Y);
      if (!Q) return;
      const ae = document.createElement("span");
      ae.className = `control-error ${Y}-note`, ae.textContent = Q, O.append(ae);
    }, V = (O) => (Y) => {
      Rn.set(
        O,
        Y instanceof Ue ? ua(Y) : String(Y)
      ), ut();
    }, M = document.createElement("div");
    M.className = "field shape-field shape-path";
    const N = o.shape, R = P === "path" && typeof N.d == "string" ? N.d : "";
    Ce.push(ht(M, {
      id: "shape-path-d",
      label: () => u("canvas.pathData"),
      type: "textarea",
      value: R,
      className: "shape-path-d",
      rows: 3,
      maxLength: 2048,
      disabled: d !== null,
      onCommit: (O) => {
        const Y = O.trim();
        !Y || Y === R || (Rn.delete("path-d"), he("set path data", {
          op: "update",
          id: o.id,
          shape: { kind: "path", d: Y }
        }, V("path-d")));
      }
    })), _(M, "path-d"), e.append(M);
    const $ = document.createElement("div");
    $.className = "field shape-field shape-dash-row";
    const H = (o.stroke?.dashArray ?? []).join(", ");
    Ce.push(ht($, {
      id: "shape-dash",
      label: () => u("canvas.dashPattern"),
      type: "text",
      value: H,
      className: "shape-dash",
      placeholder: u("canvas.dashExample"),
      disabled: d !== null,
      onCommit: (O) => {
        const Y = O.trim();
        Rn.delete("dash");
        const Q = Y ? Y.split(",").map((se) => Number(se.trim())) : [];
        if (Q.some((se) => !Number.isFinite(se) || se <= 0)) {
          Rn.set("dash", u("canvas.dashPositiveError")), ut();
          return;
        }
        if (Q.length > ad) {
          Rn.set("dash", u("canvas.dashMaxError", { count: ad })), ut();
          return;
        }
        const ae = {
          ...o.stroke ?? { color: z, width: L },
          dashArray: Q.length ? Q : null
        };
        he("change dash pattern", { op: "update", id: o.id, stroke: ae }, V("dash"));
      }
    })), _($, "dash"), e.append($);
    const K = (O, Y, Q, ae) => {
      const se = o.stroke?.[Q], ce = typeof se == "string" ? se : null, B = ce && !ae.includes(ce) ? [...ae, ce] : [...ae];
      h(O, Y, ce ?? ae[0] ?? "", B.map((pe) => ({ value: pe, label: pe })), (pe) => {
        const Z = {
          ...o.stroke ?? { color: z, width: L },
          [Q]: pe
        };
        he(`change ${u(O).toLowerCase()}`, { op: "update", id: o.id, stroke: Z });
      });
    };
    if (K("properties.lineCap", "shape-stroke-cap", "lineCap", ["butt", "round", "square"]), K("properties.lineJoin", "shape-stroke-join", "lineJoin", ["miter", "round", "bevel"]), P === "line") {
      const O = (Y, Q, ae) => {
        const se = N[ae], ce = typeof se == "string" && se !== "none" && !["arrow", "circle"].includes(se) ? ["none", "arrow", "circle", se] : ["none", "arrow", "circle"];
        h(
          Y,
          Q,
          typeof se == "string" ? se : "none",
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
  const w = $S(o), E = [...OS];
  w && !E.includes(w) && E.push(w), h("properties.clip", "clip-shape", w ?? "none", ["none", ...E].map((P) => ({ value: P, label: P })), (P) => {
    if (P === (w ?? "none")) return;
    const z = P === "none" ? null : P === "rect" ? { shape: "rect", cornerRadius: au(o) } : { shape: P };
    he("change clip", { op: "update", id: o.id, clip: z });
  }), w === "rect" && p(
    "properties.clipRadius",
    String(au(o)),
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
  const C = (P, z, L, F) => {
    const _ = document.createElement("div");
    _.className = "field checkbox", Ce.push(Rr(_, {
      id: z,
      label: () => u(P),
      checked: F,
      disabled: d !== null,
      className: z,
      onChange: (V) => {
        he(u(P).toLowerCase(), { op: "update", id: o.id, [L]: V });
      }
    })), j.append(_);
  };
  C("properties.flipHorizontal", "flip-horizontal", "flipHorizontal", o.transform.flipHorizontal ?? !1), C("properties.flipVertical", "flip-vertical", "flipVertical", o.transform.flipVertical ?? !1), e.append(j), e = t("Appearance");
  const T = o.blendMode ?? "normal", D = (P) => {
    he("change blend mode", { op: "update", id: o.id, blendMode: P });
  };
  h(
    "properties.blendMode",
    "blend-mode",
    T,
    Vu.map((P) => ({ value: P, label: () => u(`blend.${P}`) })),
    D
  ), Ce.push(Xh(e, {
    kind: "blend",
    current: T,
    disabled: d !== null,
    choose: D
  })), iC(S.advancedInspector, o, d !== null), cC(S.advancedInspector, o, d !== null), lC(S.advancedInspector, o);
  const A = document.createElement("div");
  A.className = "property-flags";
  const k = document.createElement("div");
  k.className = "field checkbox", Ce.push(Rr(k, {
    id: "layer-visible",
    label: () => u("properties.visible"),
    checked: o.visible ?? !0,
    disabled: d !== null,
    onChange: (P) => {
      he("show/hide", { op: "setVisible", id: o.id, visible: P });
    }
  }));
  const I = document.createElement("div");
  I.className = "field checkbox", Ce.push(Rr(I, {
    id: "layer-locked",
    label: () => u("properties.locked"),
    checked: o.locked ?? !1,
    disabled: sr(o, !0) !== null,
    onChange: (P) => {
      he(P ? "lock layer" : "unlock layer", { op: "setLocked", id: o.id, locked: P });
    }
  })), A.append(k, I), e.append(A);
}
function _i(e) {
  const t = Mr.find((n) => n === e);
  return t ? u(`effects.${t}`) : e.replace(/([A-Z])/g, " $1").replace(/^./, (n) => n.toUpperCase());
}
function iC(e, t, n) {
  const o = t.effects ?? [], r = Xr(e, "Effects"), a = (h) => {
    he("effects", { op: "update", id: t.id, effects: h });
  };
  for (const [h, m] of o.entries()) {
    const g = document.createElement("div");
    g.className = "effect-row", g.dataset.effect = m.type;
    const v = document.createElement("span");
    v.className = "effect-name", v.textContent = _i(m.type), Mr.some((j) => j === m.type) && (v.dataset.i18n = `effects.${m.type}`), g.append(v);
    const y = hv(m);
    y.length > 1 && g.classList.add("multi");
    const x = (j) => {
      const C = document.createElement("span");
      C.className = "effect-input-host";
      const T = `effect-${t.id}-${h}-${j.name}`;
      return Ce.push(ht(C, {
        id: T,
        label: () => `${_i(m.type)} ${j.name === "degrees" ? u("effects.degrees") : m.type === "invert" && j.name === "amount" ? u("effects.amount") : j.name}`,
        value: String(j.value),
        type: j.kind === "color" ? "text" : "number",
        step: j.kind === "number" ? j.name === "degrees" ? "1" : "0.05" : void 0,
        disabled: n,
        onMount: (D) => {
          D.dataset.field = j.name;
        },
        onCommit: (D) => {
          const A = j.kind === "color" ? D.trim() : Number(D);
          typeof A == "number" && !Number.isFinite(A) || A !== j.value && a(o.map((k, I) => I === h ? { ...k, [j.name]: A } : k));
        }
      })), C;
    };
    if (y.length === 1 && y[0])
      g.append(x(y[0]));
    else if (y.length > 1) {
      const j = document.createElement("span");
      j.className = "effect-fields";
      for (const C of y) {
        const T = document.createElement("label");
        T.className = "effect-field";
        const D = document.createElement("span");
        D.textContent = C.name, T.append(D, x(C)), j.append(T);
      }
      g.append(j);
    }
    const w = (j) => {
      const C = [...o], T = C[h], D = C[j];
      !T || !D || (C[h] = D, C[j] = T, a(C));
    }, E = (j, C, T, D, A) => {
      const k = document.createElement("span");
      return k.style.display = "contents", Ce.push(ct(k, {
        id: `effect-action-${t.id}-${h}-${j}`,
        className: j,
        label: C,
        title: C,
        icon: T,
        disabled: D,
        onClick: A
      })), k;
    };
    g.append(
      E("small effect-up", u("effects.moveUp", { effect: m.type }), "ph-arrow-up", n || h === 0, () => w(h - 1)),
      E("small effect-down", u("effects.moveDown", { effect: m.type }), "ph-arrow-down", n || h === o.length - 1, () => w(h + 1)),
      E("small effect-remove", u("effects.remove"), "ph-trash", n, () => a(o.filter((j, C) => C !== h)))
    ), r.append(g);
  }
  const i = document.createElement("div");
  i.className = "effect-add-row";
  const c = (h) => a([...o, wv(h)]);
  let l = Mr[0] ?? "brightness";
  const d = document.createElement("span");
  Ce.push(ht(d, {
    id: `effect-chooser-${t.id}`,
    label: () => u("effects.choose"),
    value: l,
    className: "effect-chooser",
    disabled: n,
    options: Mr.map((h) => ({ value: h, label: () => _i(h) })),
    onCommit: (h) => {
      l = h;
    }
  }));
  const p = document.createElement("span");
  p.style.display = "contents", Ce.push(ct(p, {
    id: `effect-add-${t.id}`,
    className: "effect-add",
    icon: "ph-plus",
    label: () => u("effects.add"),
    disabled: n,
    onClick: () => {
      const h = S.advancedInspector.querySelector(".effect-chooser");
      h && (l = h.value), c(l);
    }
  })), i.append(d, p), r.append(i), Ce.push(Xh(r, { kind: "effects", disabled: n, choose: c }));
}
function cC(e, t, n) {
  const o = Xr(e, "Presets");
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
    d.style.display = "contents", Ce.push(ct(d, {
      id: `preset-apply-${++zn}`,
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
    const p = document.createElement("span");
    p.style.display = "contents", Ce.push(ct(p, {
      id: `preset-remove-${++zn}`,
      label: () => u("common.delete"),
      className: "small",
      onClick: () => {
        he(`delete ${i.name}`, {
          op: "deletePreset",
          name: i.name
        });
      }
    })), c.append(p), o.append(c);
  }
  const r = document.createElement("div");
  r.className = "inspector-add-row";
  const a = document.createElement("span");
  a.style.display = "contents", Ce.push(ct(a, {
    id: `preset-save-${++zn}`,
    label: () => u("presets.saveStyle"),
    onClick: () => {
      da("presets.saveTitle", "presets.name", "presets.saveButton", (i) => {
        he(`define ${i}`, {
          op: "definePreset",
          preset: { name: i, properties: mv(t) }
        });
      });
    }
  })), r.append(a), o.append(r);
}
function lC(e, t) {
  const n = Xr(e, "Slots");
  for (const c of b.slots) {
    const l = document.createElement("div");
    l.className = "slot-row";
    const d = document.createElement("span");
    d.className = "effect-name", d.textContent = `${c.name}${c.required ? " *" : ""}`, d.title = c.description ?? `${c.kind ?? "text"} → ${c.layer}`, c.layer === t.id && d.classList.add("slot-on-this-layer"), l.append(d);
    const p = document.createElement("span");
    p.style.display = "contents", Ce.push(ct(p, {
      id: `slot-edit-${++zn}`,
      label: () => u("common.edit"),
      className: "small slot-edit",
      title: () => u("slots.editHint", { name: c.name }),
      onMount(m) {
        m.dataset.slot = c.name, m.dataset.slotName = c.name;
      },
      onClick: () => dC(l, c)
    })), l.append(p);
    const h = document.createElement("span");
    h.style.display = "contents", Ce.push(ct(h, {
      id: `slot-remove-${++zn}`,
      label: () => u("common.remove"),
      className: "small",
      onClick: () => {
        he(`remove slot ${c.name}`, {
          op: "removeSlot",
          name: c.name
        });
      }
    })), l.append(h), n.append(l);
  }
  const o = document.createElement("div");
  o.className = "inspector-add-row";
  let r = t.type === "image" ? "image" : "text";
  const a = document.createElement("span");
  a.style.display = "contents", Ce.push(ht(a, {
    id: `slot-kind-${++zn}`,
    label: () => u("slots.kind"),
    value: r,
    className: "slot-kind-select",
    options: ["text", "image", "color"].map((c) => ({ value: c, label: c })),
    onCommit: (c) => {
      r = c;
    }
  }));
  const i = document.createElement("span");
  i.style.display = "contents", Ce.push(ct(i, {
    id: `slot-offer-${++zn}`,
    label: () => u("slots.offer"),
    onClick: () => {
      da("slots.createTitle", "slots.name", "slots.createButton", (c) => {
        he(`offer ${c}`, {
          op: "defineSlot",
          slot: { name: c, layer: t.id, kind: r }
        });
      });
    }
  })), o.append(a, i), n.append(o);
}
function dC(e, t) {
  e.replaceChildren();
  const n = document.createElement("span"), o = document.createElement("span"), r = document.createElement("span"), a = document.createElement("span"), i = document.createElement("span");
  for (const d of [n, o, r, a, i]) d.style.display = "contents";
  e.append(n, o, r, a, i);
  const c = ++zn;
  Ce.push(ht(n, {
    id: `slot-edit-name-${c}`,
    label: () => u("slots.name"),
    value: t.name,
    className: "slot-edit-name",
    onCommit: () => {
    }
  })), Ce.push(ht(o, {
    id: `slot-edit-kind-${c}`,
    label: () => u("slots.kind"),
    value: t.kind ?? "text",
    className: "slot-edit-kind",
    options: ["text", "image", "color"].map((d) => ({ value: d, label: d })),
    onCommit: () => {
    }
  })), Ce.push(ht(r, {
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
      ut();
      return;
    }
    const p = e.querySelector(".slot-edit-name")?.value.trim() ?? "";
    p && he(`update slot ${t.name}`, {
      op: "updateSlot",
      name: t.name,
      slot: {
        name: p,
        layer: e.querySelector(".slot-edit-layer")?.value.trim() || t.layer,
        kind: e.querySelector(".slot-edit-kind")?.value ?? t.kind ?? "text",
        description: t.description,
        required: t.required ?? !1
      }
    });
  };
  Ce.push(ct(a, {
    id: `slot-edit-save-${c}`,
    label: () => u("common.save"),
    className: "small slot-edit-save",
    onClick: () => l(!0)
  })), Ce.push(ct(i, {
    id: `slot-edit-cancel-${c}`,
    label: () => u("common.cancel"),
    className: "small",
    onClick: () => l(!1)
  })), e.addEventListener("keydown", (d) => {
    d.key === "Enter" && (d.preventDefault(), l(!0)), d.key === "Escape" && (d.preventDefault(), d.stopPropagation(), l(!1));
  }), e.querySelector(".slot-edit-name")?.focus();
}
let xc = 0;
async function uC() {
  if (!b.project) return;
  const e = ++xc, t = await vv(b.project);
  e === xc && (wo = t, jo(), Rt(), S.undo.disabled = t.position === 0, S.redo.disabled = t.position >= t.head);
}
function yu(e, t, n) {
  const o = t - e.transform.x, r = n - e.transform.y;
  return o === 0 && r === 0 ? null : { op: "move", id: e.id, dx: o, dy: r };
}
function xu(e, t, n) {
  return t === e.transform.width && n === e.transform.height ? null : { op: "resize", id: e.id, width: t, height: n };
}
function pC(e) {
  if (!("id" in e) || e.op !== "update") return null;
  const t = e.id;
  if (typeof t != "string") return null;
  const n = Object.keys(e).filter((o) => o !== "op" && o !== "id" && o !== "expectedVersion").sort();
  return n.length > 0 ? `update:${t}:${n.join(",")}` : null;
}
function Nm(e) {
  if (!b.document) return !1;
  let t = !1;
  for (const n of e)
    if (n.op === "move" || n.op === "resize" || n.op === "rotate") {
      const o = Oe(Re(b.document)).find(({ layer: r }) => r.id === n.id)?.layer;
      if (!o) continue;
      n.op === "move" ? (o.transform.x += n.dx, o.transform.y += n.dy) : n.op === "resize" ? (o.transform.width = n.width, o.transform.height = n.height) : o.transform.rotation = n.degrees, t = !0;
    }
  return t && (pt(), Ns() && Vl($t())), t;
}
function Pm() {
  const e = b.project, t = b.document ? structuredClone(b.document) : null;
  return () => {
    if (!t || b.project !== e) return;
    const n = b.document;
    if (n && Pe(n) === Pe(t)) {
      Tt(), b.document = t, Rt(), pt(), ut();
      return;
    }
    be("reload", $e);
  };
}
function wu(e, t, n) {
  return { project: e, document: t.id, layer: n.id, version: Pe(t), text: n.text, runs: n.runs ?? [] };
}
async function fC(e) {
  const t = Zj(e);
  if (!t) return { status: "applied" };
  let n = !1;
  const o = await yt.outcome("apply runs", async () => {
    const r = e.capture;
    if (b.project !== r.project || b.document?.id !== r.document || b.selection.length !== 1 || b.selection[0] !== r.layer) throw new Error(u("runs.notSent"));
    const a = Oe(Re(b.document)).find((l) => l.layer.id === r.layer)?.layer;
    if (!a || sr(a)) throw new Error(u("runs.notSent"));
    const i = await Gn(r.project, t, r.version);
    n = !0;
    const c = i.document ?? await pr(r.project);
    if (b.project !== r.project || b.document?.id !== r.document) throw new Error(u("runs.notSent"));
    or.delete(ai(r)), Zn(c), ge(u("status.editDone", { version: i.version }));
  });
  return o.status === "applied" ? { status: "applied" } : (Jt("apply runs", o.error), { status: n ? "committed" : o.error instanceof Ue ? "refused" : "unknown", error: n ? u("runs.committed") : o.error instanceof Ue ? ua(o.error) : `${u("runs.failed")} ${String(o.error)}` });
}
async function he(e, t, n) {
  if (!b.project || !b.document) return;
  const o = b.project, r = Pm();
  let a = !1;
  Nm([t]), await yt.enqueue({
    label: e,
    coalesceKey: pC(t),
    run: async () => {
      if (b.project !== o || !b.document) {
        ge(u("status.editNotSent"), "error");
        return;
      }
      const i = await Gn(
        o,
        t,
        Pe(b.document)
      );
      a = !0, ge(u("status.editDone", { version: i.version })), i.created?.length && (b.selection = i.created), i.document ? Zn(i.document) : await $e();
    },
    onError: (i) => {
      a || r(), n && n(i), Jt(e, i);
    },
    onSuperseded: r
  });
}
async function hC(e, t) {
  await bt(e, t);
}
async function bt(e, t, n) {
  if (!b.project || !b.document || t.length === 0) return;
  const o = b.project, r = Pm();
  let a = !1;
  Nm(t), await yt.enqueue({
    label: e,
    coalesceKey: null,
    run: async () => {
      if (b.project !== o || !b.document || n && !va(n)) {
        r(), Tt(), ge(u("status.editNotSent"), "error");
        return;
      }
      const i = await $v(
        o,
        e,
        t,
        n?.version ?? Pe(b.document)
      );
      a = !0, i.created?.length && (b.selection = i.created), ge(u("status.editDone", { version: i.version })), i.document ? Zn(i.document) : await $e();
    },
    onError: (i) => {
      a || r(), Jt(e, i);
    }
  });
}
function Bi(e, t, n, o, r) {
  if (e.preventDefault(), !b.document || S.canvas.getBoundingClientRect().width === 0 || b.drag && b.drag.pointerId !== e.pointerId || o === "resize" && !gc()) return;
  Ke();
  const a = S.canvas;
  if (b.drag = {
    ids: t.map(({ layer: i }) => i.id),
    mode: o,
    handle: r,
    startX: e.clientX,
    startY: e.clientY,
    pointerId: e.pointerId,
    capture: a,
    project: b.project,
    version: Pe(b.document),
    generation: ++Ml,
    shift: e.shiftKey,
    alt: e.altKey,
    epoch: 0,
    bounds: n,
    origins: t.map(({ layer: i, x: c, y: l, width: d, height: p }) => ({
      id: i.id,
      x: i.transform.x,
      y: i.transform.y,
      absoluteX: c,
      absoluteY: l,
      width: d,
      height: p,
      rotation: i.transform.rotation ?? 0,
      layer: structuredClone(i)
    })),
    preserveSelectionScale: o === "resize" && t.length === 1 && t[0]?.layer.type === "text"
  }, !mC(b.drag)) {
    Yt !== null && Tt(), ju(b.drag);
    const i = jt;
    !b.drag.previewActive && i && i.pending.then(() => {
      b.drag && jt === i && ju(b.drag);
    });
  }
  try {
    a.setPointerCapture?.(e.pointerId);
  } catch {
    e.isTrusted && Ke();
  }
}
function mC(e) {
  return e.mode !== "move" || !b.document || Vr === null || Yt !== Pe(b.document) ? !1 : (e.adoptedDelta = Vr, e.previewActive = !0, Fl(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0), !0);
}
function zl(e) {
  return !b.project || !b.document ? null : `${b.project}:${ho}:${[...e].sort().join(",")}`;
}
function Tm() {
  const e = jt;
  if (jt = null, !!e) {
    e.baseUrl && !so.includes(e.baseUrl) && URL.revokeObjectURL(e.baseUrl), e.selectionUrl && !so.includes(e.selectionUrl) && URL.revokeObjectURL(e.selectionUrl);
    for (const t of e.items ?? []) so.includes(t.url) || URL.revokeObjectURL(t.url);
  }
}
async function Mm(e) {
  const t = zl(e);
  if (!t || !b.project || !b.document) return;
  if (jt?.key === t) return jt.pending;
  Tm();
  const n = b.project, o = Pe(b.document), r = vr(), a = {
    key: t,
    pending: Promise.resolve()
  };
  return jt = a, a.pending = Promise.all([
    Yo(Xo(n, o, r, { exclude: e, encode: "fast" })),
    Yo(Xo(n, o, r, { only: e, encode: "fast" }))
  ]).then(([i, c]) => {
    if (jt !== a) {
      URL.revokeObjectURL(i), URL.revokeObjectURL(c);
      return;
    }
    a.baseUrl = i, a.selectionUrl = c;
  }).catch(() => {
    jt === a && (jt = null);
  }), a.pending;
}
function ju(e) {
  if (e.mode === "resize") {
    vs(e);
    return;
  }
  const t = jt;
  if (e.previewActive || t?.key !== zl(e.ids) || !t.baseUrl || !t.selectionUrl) return;
  const n = document.createElement("img");
  n.id = "drag-preview-base", n.className = "drag-preview-image", n.alt = "", n.src = t.baseUrl;
  const o = document.createElement("img");
  o.id = "drag-preview-selection", o.className = "drag-preview-image drag-preview-selection", o.alt = "", o.src = t.selectionUrl, S.overlay.before(n, o), S.canvasImage.classList.add("drag-preview-hidden"), so = [t.baseUrl, t.selectionUrl], e.previewActive = !0, Fl(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
}
function Tt() {
  document.getElementById("drag-preview-base")?.remove(), document.getElementById("drag-preview-selection")?.remove(), document.querySelectorAll("[data-resize-preview-item]").forEach((e) => e.remove()), S.canvasImage.classList.remove("drag-preview-hidden");
  for (const e of so) URL.revokeObjectURL(e);
  so = [], Yt = null, Vr = null, Tm();
}
function gs(e) {
  return e.handle?.length === 2 && e.origins.length === 1 && e.origins[0]?.layer.type === "image" ? !e.shift : e.shift;
}
function va(e) {
  if (e.cancelled || e.generation !== Ml || b.project !== e.project || !b.document || Pe(b.document) !== e.version) return !1;
  const t = Oe(Re(b.document));
  return e.ids.every((n) => {
    const o = t.find((r) => r.layer.id === n);
    return o && Ze(o.layer) && Ol(t, o.parent) !== null;
  });
}
function wc(e) {
  e.capture.hasPointerCapture?.(e.pointerId) && e.capture.releasePointerCapture(e.pointerId);
}
function Ke() {
  const e = b.drag?.mode === "resize" ? b.drag : vt;
  e && (e.cancelled = !0, Ml += 1, b.drag === e && (b.drag = null), vt = null, wc(e), Tt(), delete S.canvas.dataset.resizePreview, pt());
}
function Rm(e, t, n) {
  const o = v0(
    e.bounds,
    e.origins.length === 1 ? e.origins[0].rotation : 0,
    e.handle ?? "se",
    t,
    n,
    { ratio: gs(e), centre: e.alt },
    e.origins
  ), r = e.measurement;
  return o && r?.height !== void 0 && r.width === o.width && r.epoch === e.epoch && !gs(e) && (o.y += (o.height - r.height) / 2, o.height = r.height), o && Object.values(o).every(Number.isFinite) ? o : null;
}
function Im(e, t) {
  return e.origins.map((n) => ({ origin: n, next: e.origins.length === 1 ? t : Eh(
    { x: n.absoluteX, y: n.absoluteY, width: n.width, height: n.height },
    e.bounds,
    t,
    !0
  ) }));
}
function gC(e, t) {
  const n = e.origins[0];
  if (e.origins.length !== 1 || n?.layer.type !== "text" || gs(e) || e.handle !== "e" && e.handle !== "w" || t.width === e.bounds.width || e.measurement?.width === t.width && e.measurement.epoch === e.epoch) return;
  const o = { width: t.width, epoch: e.epoch, pending: Promise.resolve(), height: void 0 };
  e.measurement = o, o.pending = Ju(e.project, n.id, t.width).then((r) => {
    if (!va(e) || e.measurement !== o || e.epoch !== o.epoch || gs(e)) return;
    const a = Math.max(1, Math.ceil(r.height));
    Number.isFinite(a) && (o.height = a, b.drag === e && ci(e));
  }).catch(() => {
  });
}
function Tr(e) {
  (e.previewActive || Yt !== null || document.querySelector(".drag-preview-image")) && Tt(), e.previewActive = !1, S.canvas.dataset.resizePreview = "handles-only";
}
function vs(e) {
  if (!b.document || e.cancelled || !va(e)) return;
  const t = e.next, n = b0(b.document, e.ids), o = t ? Im(e, t) : [], r = o.some(({ origin: d, next: p }) => [
    { x: d.absoluteX, y: d.absoluteY, width: d.width, height: d.height },
    p
  ].some((h) => {
    const m = ds({ ...h, rotation: d.rotation });
    return m.x < 0 || m.y < 0 || m.x + m.width > b.document.canvas.width || m.y + m.height > b.document.canvas.height;
  })), a = S.canvasImage.getBoundingClientRect(), i = a.width === b.document.canvas.width && a.height === b.document.canvas.height;
  if (!t || !n || r || !i) {
    Tr(e);
    return;
  }
  const c = jt;
  if (!c || c.key !== zl(e.ids) || !c.baseUrl) {
    Tr(e), Mm(e.ids).then(() => {
      b.drag === e && vs(e);
    });
    return;
  }
  if (!c.items) {
    Tr(e), c.itemsPending ??= (async () => {
      const d = [];
      try {
        for (const p of n) d.push({ id: p.id, url: await Yo(Xo(e.project, e.version, vr(), { only: [p.id], encode: "fast" })) });
        if (jt !== c) {
          for (const p of d) URL.revokeObjectURL(p.url);
          return;
        }
        c.items = d, b.drag === e && vs(e);
      } catch {
        for (const p of d) URL.revokeObjectURL(p.url);
      }
    })();
    return;
  }
  const l = c.items.map((d) => {
    const p = o.find(({ origin: h }) => h.id === d.id);
    return y0(
      p.origin.layer,
      { x: p.origin.absoluteX, y: p.origin.absoluteY, width: p.origin.width, height: p.origin.height },
      p.next
    );
  });
  if (l.some((d) => !d)) {
    Tr(e);
    return;
  }
  if (!e.previewActive) {
    const d = document.createElement("img");
    d.id = "drag-preview-base", d.className = "drag-preview-image", d.alt = "", d.src = c.baseUrl, d.style.objectFit = "contain", S.overlay.before(d);
    for (const p of c.items) {
      const h = document.createElement("img");
      h.className = "drag-preview-image drag-preview-selection", h.dataset.resizePreviewItem = p.id, h.alt = "", h.src = p.url, h.style.objectFit = "contain", S.overlay.before(h);
    }
    S.canvasImage.classList.add("drag-preview-hidden"), so = [c.baseUrl, ...c.items.map((p) => p.url)], e.previewActive = !0;
  }
  for (let d = 0; d < c.items.length; d += 1) {
    const p = document.querySelector(`[data-resize-preview-item="${CSS.escape(c.items[d].id)}"]`), h = l[d];
    p.style.transformOrigin = "0 0", p.style.transform = `matrix(${h[0]},${h[1]},${h[2]},${h[3]},${h[4] * a.width / b.document.canvas.width},${h[5] * a.height / b.document.canvas.height})`;
  }
  S.canvas.dataset.resizePreview = "items";
}
function ci(e) {
  if (!va(e)) {
    Ke();
    return;
  }
  const t = Rm(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
  if (e.invalid = t === null, e.next = t ?? void 0, !t) {
    Tr(e);
    return;
  }
  gC(e, t);
  const n = S.overlay.querySelector(".handle-box");
  n && b.document && (n.style.left = `${t.x / b.document.canvas.width * 100}%`, n.style.top = `${t.y / b.document.canvas.height * 100}%`, n.style.width = `${t.width / b.document.canvas.width * 100}%`, n.style.height = `${t.height / b.document.canvas.height * 100}%`), vs(e);
}
function Fl(e, t, n) {
  if (e.mode === "resize") {
    ci(e);
    return;
  }
  if (!b.document || !e.previewActive) return;
  const o = document.getElementById("drag-preview-selection");
  if (!o) return;
  const r = b.document.canvas;
  if (o.style.transformOrigin = "0 0", e.mode === "move")
    o.style.transform = `translate(${((e.adoptedDelta?.x ?? 0) + t) / r.width * 100}%, ${((e.adoptedDelta?.y ?? 0) + n) / r.height * 100}%)`;
  else {
    const a = S.canvas.getBoundingClientRect(), i = a.left + (e.bounds.x + e.bounds.width / 2) / r.width * a.width, c = a.top + (e.bounds.y + e.bounds.height / 2) / r.height * a.height, l = Math.atan2(e.startY - c, e.startX - i), d = Math.atan2(e.startY + n / pn() - c, e.startX + t / pn() - i);
    o.style.transformOrigin = `${(e.bounds.x + e.bounds.width / 2) / r.width * 100}% ${(e.bounds.y + e.bounds.height / 2) / r.height * 100}%`, o.style.transform = `rotate(${(d - l) * 180 / Math.PI}deg)`;
  }
}
function pn() {
  const e = S.canvas.getBoundingClientRect();
  return b.document && e.width !== 0 ? b.document.canvas.width / e.width : 1;
}
function Am(e) {
  const t = b.drag;
  if (t?.mode !== "resize") return !1;
  if (e.key === "Escape")
    return e.preventDefault(), Ke(), !0;
  if (e.key !== "Shift" && e.key !== "Alt") return !1;
  const n = e.key === "Shift" ? e.type === "keydown" : e.shiftKey, o = e.key === "Alt" ? e.type === "keydown" : e.altKey;
  return (n !== t.shift || o !== t.alt) && (t.shift = n, t.alt = o, t.epoch += 1, t.measurement = void 0, ci(t)), !0;
}
window.addEventListener("pointermove", (e) => {
  const t = b.drag;
  if (!t || !b.document || e.pointerId !== t.pointerId) return;
  let n = (e.clientX - t.startX) * pn(), o = (e.clientY - t.startY) * pn();
  S.overlay.querySelectorAll(".smart-guide").forEach((a) => a.remove()), t.mode === "move" && ({ dx: n, dy: o } = vC(n, o, t.bounds, t.ids, pn())), t.mode === "resize" && (t.shift !== e.shiftKey || t.alt !== e.altKey) && (t.shift = e.shiftKey, t.alt = e.altKey, t.epoch += 1, t.measurement = void 0), t.lastDelta = { x: n, y: o }, Fl(t, n, o);
  const r = S.overlay.querySelector(".handle-box");
  if (r) {
    if (t.mode === "move")
      r.style.left = `${(t.bounds.x + n) / b.document.canvas.width * 100}%`, r.style.top = `${(t.bounds.y + o) / b.document.canvas.height * 100}%`;
    else if (t.mode === "rotate") {
      const a = S.canvas.getBoundingClientRect(), i = a.left + (t.bounds.x + t.bounds.width / 2) / b.document.canvas.width * a.width, c = a.top + (t.bounds.y + t.bounds.height / 2) / b.document.canvas.height * a.height, l = (Math.atan2(e.clientY - c, e.clientX - i) - Math.atan2(t.startY - c, t.startX - i)) * 180 / Math.PI;
      r.style.transform = `rotate(${(t.origins.length === 1 ? t.origins[0].rotation : 0) + l}deg)`;
    }
  }
});
window.addEventListener("pointerup", async (e) => {
  const t = b.drag;
  if (!t || e.pointerId !== t.pointerId) return;
  if (t.mode === "resize") {
    if ((t.shift !== e.shiftKey || t.alt !== e.altKey) && (t.shift = e.shiftKey, t.alt = e.altKey, t.epoch += 1, t.measurement = void 0), t.lastDelta = { x: (e.clientX - t.startX) * pn(), y: (e.clientY - t.startY) * pn() }, ci(t), b.drag = null, vt = t, wc(t), await t.measurement?.pending, !va(t) || t.invalid) {
      vt === t && Ke();
      return;
    }
    const r = Rm(t, t.lastDelta.x, t.lastDelta.y);
    if (!r) {
      Ke();
      return;
    }
    if (r.x === t.bounds.x && r.y === t.bounds.y && r.width === t.bounds.width && r.height === t.bounds.height) {
      vt = null, Tt(), pt();
      return;
    }
    const a = [];
    for (const { origin: i, next: c } of Im(t, r)) {
      const l = c.x - i.absoluteX, d = c.y - i.absoluteY;
      (l !== 0 || d !== 0) && a.push({ op: "move", id: i.id, dx: l, dy: d }), (c.width !== i.width || c.height !== i.height) && a.push({ op: "resize", id: i.id, width: c.width, height: c.height });
    }
    if (vt = null, !a.length) {
      Tt(), pt();
      return;
    }
    Yt = t.previewActive ? t.version + 1 : null, Vr = null, await bt("resize selection", a, t), delete S.canvas.dataset.resizePreview;
    return;
  }
  b.drag = null, wc(t);
  const n = Math.round(t.lastDelta?.x ?? (e.clientX - t.startX) * pn()), o = Math.round(t.lastDelta?.y ?? (e.clientY - t.startY) * pn());
  if (n === 0 && o === 0) {
    Yt === null && Tt();
    return;
  }
  if (Yt = Pe(b.document) + 1, Vr = t.mode === "move" ? { x: (t.adoptedDelta?.x ?? 0) + n, y: (t.adoptedDelta?.y ?? 0) + o } : null, t.mode === "move")
    bt("move selection", t.ids.map((r) => ({ op: "move", id: r, dx: n, dy: o })));
  else {
    const r = S.canvas.getBoundingClientRect(), a = r.left + (t.bounds.x + t.bounds.width / 2) / b.document.canvas.width * r.width, i = r.top + (t.bounds.y + t.bounds.height / 2) / b.document.canvas.height * r.height, c = (Math.atan2(e.clientY - i, e.clientX - a) - Math.atan2(t.startY - i, t.startX - a)) * 180 / Math.PI;
    bt("rotate selection", t.origins.map((l) => ({ op: "rotate", id: l.id, degrees: Math.round((l.rotation + c) * 10) / 10 })));
  }
});
window.addEventListener("pointercancel", (e) => {
  b.drag?.pointerId === e.pointerId && Ke();
});
window.addEventListener("lostpointercapture", (e) => {
  b.drag?.pointerId === e.pointerId && Ke();
}, !0);
window.addEventListener("blur", Ke);
function vC(e, t, n, o, r) {
  if (!b.document) return { dx: e, dy: t };
  const a = 6 * r, i = Oe(Re(b.document));
  let c = n;
  if (o.length === 1) {
    const k = i.find(({ layer: P }) => P.id === o[0]), I = k ? Yr(i, k.parent) : null;
    k && I && (c = ds({
      x: k.layer.transform.x + I.x,
      y: k.layer.transform.y + I.y,
      width: k.layer.transform.width,
      height: k.layer.transform.height,
      rotation: k.layer.transform.rotation ?? 0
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
  ], p = [0, b.document.canvas.width / 2, b.document.canvas.width], h = [0, b.document.canvas.height / 2, b.document.canvas.height], m = [];
  for (const { layer: k, parent: I } of i) {
    if (o.includes(k.id)) continue;
    const P = Yr(i, I);
    if (!P) continue;
    const z = ds({
      x: k.transform.x + P.x,
      y: k.transform.y + P.y,
      width: k.transform.width,
      height: k.transform.height,
      rotation: k.transform.rotation ?? 0
    });
    m.push({
      left: z.x,
      right: z.x + z.width,
      top: z.y,
      bottom: z.y + z.height
    }), p.push(z.x, z.x + z.width / 2, z.x + z.width), h.push(z.y, z.y + z.height / 2, z.y + z.height);
  }
  const g = (k, I) => {
    let P = null;
    for (const z of k) for (const L of I) {
      const F = L - z;
      Math.abs(F) <= a && (!P || Math.abs(F) < Math.abs(P.delta)) && (P = { delta: F, target: L });
    }
    return P;
  }, v = g(l, p), y = g(d, h);
  v && (e += v.delta, Ao("vertical", v.target)), y && (t += y.delta, Ao("horizontal", y.target));
  const x = c.x + e, w = x + c.width, E = m.filter((k) => k.right <= x + a).sort((k, I) => I.right - k.right)[0], j = m.filter((k) => k.left >= w - a).sort((k, I) => k.left - I.left)[0];
  if (E && j) {
    const I = E.right + (j.left - E.right - c.width) / 2 - x;
    Math.abs(I) <= a && (e += I, Ao("vertical", E.right), Ao("vertical", j.left));
  }
  const C = c.y + t, T = C + c.height, D = m.filter((k) => k.bottom <= C + a).sort((k, I) => I.bottom - k.bottom)[0], A = m.filter((k) => k.top >= T - a).sort((k, I) => k.top - I.top)[0];
  if (D && A) {
    const I = D.bottom + (A.top - D.bottom - c.height) / 2 - C;
    Math.abs(I) <= a && (t += I, Ao("horizontal", D.bottom), Ao("horizontal", A.top));
  }
  return { dx: e, dy: t };
}
function Ao(e, t) {
  if (!b.document) return;
  const n = document.createElement("div");
  n.className = `smart-guide ${e}`, e === "vertical" ? n.style.left = `${t / b.document.canvas.width * 100}%` : n.style.top = `${t / b.document.canvas.height * 100}%`, S.overlay.append(n);
}
function ba() {
  if (!b.document) return [];
  const e = Oe(Re(b.document));
  return e.flatMap(({ layer: t, parent: n }) => {
    if (!b.selection.includes(t.id)) return [];
    const o = Yr(e, n);
    return o ? [{
      layer: t,
      x: t.transform.x + o.x,
      y: t.transform.y + o.y,
      width: t.transform.width,
      height: t.transform.height
    }] : [];
  });
}
function bC(e = ba()) {
  if (e.length === 0) return null;
  if (e.length === 1) {
    const t = e[0];
    return { x: t.x, y: t.y, width: t.width, height: t.height };
  }
  return jl(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function Dm(e = ba()) {
  return e.length === 0 ? null : jl(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function Lm(e) {
  const t = e.getBoundingClientRect();
  return { left: t.left, top: t.top, width: t.width, height: t.height };
}
function Jr() {
  const e = S.stageViewport.getBoundingClientRect();
  return {
    left: e.left + S.stageViewport.clientLeft,
    top: e.top + S.stageViewport.clientTop,
    width: S.stageViewport.clientWidth,
    height: S.stageViewport.clientHeight
  };
}
function yC() {
  const e = Jr();
  return { x: e.left + e.width / 2, y: e.top + e.height / 2 };
}
function Om() {
  if (!b.document) return;
  Rl.reposition(), S.stageViewport.classList.add("has-canvas"), S.stageViewport.classList.toggle("at-fit", b.zoom === null), S.stage.classList.add("has-canvas");
  const e = ha(), t = Sl(b.document.canvas, b.zoom ?? ma(e)), n = Ph(Jr(), e, vm, window.devicePixelRatio || 1), o = fm(n, pm(t));
  Dl = { insets: e, margins: o, pasteboard: n }, bm = t.scale, Ar = t, Kr = { x: e.left + o.left, y: e.top + o.top }, S.canvas.style.width = `${t.width}px`, S.canvas.style.height = `${t.height}px`, S.canvas.style.margin = `${o.top}px ${o.right}px ${o.bottom}px ${o.left}px`, S.canvas.style.setProperty("--canvas-scale", String(t.scale)), S.stage.style.width = `${e.left + o.left + t.width + o.right + e.right}px`, S.stage.style.height = `${e.top + o.top + t.height + o.bottom + e.bottom}px`, JS(t);
}
function xC() {
  S.stageViewport.classList.remove("has-canvas", "at-fit"), S.stage.classList.remove("has-canvas"), S.stage.style.width = "", S.stage.style.height = "", S.canvas.style.margin = "";
}
let Vi = null;
function wC() {
  const e = window.devicePixelRatio || 1;
  if (Vi?.density !== e) {
    const t = document.createElement("div");
    t.className = "stage-scroll-probe", t.style.cssText = "position:absolute;top:0;left:0;width:100px;height:100px;overflow:scroll;visibility:hidden;contain:strict", document.body.append(t), Vi = { density: e, x: t.offsetWidth - t.clientWidth, y: t.offsetHeight - t.clientHeight }, t.remove();
  }
  return Vi;
}
function jC() {
  if (!b.document) return { x: 0, y: 0 };
  const e = ha(), t = Sl(b.document.canvas, b.zoom ?? ma(e));
  return {
    x: e.left + (S.stageViewport.clientWidth - e.left - e.right - t.width) / 2,
    y: e.top + (S.stageViewport.clientHeight - e.top - e.bottom - t.height) / 2
  };
}
function _l(e) {
  const t = window.devicePixelRatio || 1, n = (o) => Math.round(o * t) / t;
  S.stageViewport.scrollLeft = n(Kr.x - e.x), S.stageViewport.scrollTop = n(Kr.y - e.y), zo = { left: S.stageViewport.scrollLeft, top: S.stageViewport.scrollTop };
}
function ya() {
  if (!b.document || !zo) return !1;
  const e = S.stageViewport.scrollLeft, t = S.stageViewport.scrollTop;
  return Math.abs(e - zo.left) < 0.75 && Math.abs(t - zo.top) < 0.75 ? !1 : (zo = { left: e, top: t }, b.pan = { x: Kr.x - e, y: Kr.y - t }, !0);
}
function Bl(e) {
  const t = e === null ? u("canvas.zoomFit") : `${xe(Math.round(e * 100))}%`;
  S.zoomValue.textContent !== t && (S.zoomValue.textContent = t);
}
function ir() {
  b.document && (an(), ya(), Om(), _l(b.pan ?? jC()), Bl(b.zoom), S.zoomValue.title = b.zoom === null ? u("canvas.zoomFitPercent", { percent: xe(Math.round(ma() * 100)) }) : u("canvas.zoomResetFit"));
}
function li() {
  !b.document || S.canvas.hidden || (b.zoom === null && (b.pan = null), ir(), Sn());
}
function $m() {
  yn !== 0 && window.cancelAnimationFrame(yn), yn = 0, Pt = null, S.canvas.style.transform = "", S.canvas.classList.remove("camera-moving"), window.clearTimeout(Wo), Wo = 0, si.clearWaiting(), Dn.clearWaiting(), yc = null, zo = null, Dl = null, Ar = null, Lt();
}
function Sn() {
  window.clearTimeout(Wo), Wo = window.setTimeout(() => {
    Wo = 0, an(), nC(), Lt();
  }, QS), Lt();
}
function di() {
  if (!b.document || S.canvas.hidden) return null;
  const e = Pt;
  if (e) {
    if (e.stale) {
      const o = S.canvas.getBoundingClientRect();
      e.left = o.left - e.painted.x, e.top = o.top - e.painted.y, e.view = Jr(), e.stale = !1;
    }
    return e;
  }
  const t = Lm(S.canvas);
  if (t.width <= 0 || t.height <= 0) return null;
  const n = ga();
  return Pt = {
    left: t.left,
    top: t.top,
    width: t.width,
    height: t.height,
    view: Jr(),
    from: n,
    zoom: n,
    x: 0,
    y: 0,
    painted: { x: 0, y: 0 },
    zoomed: !1,
    stale: !1
  }, S.canvas.classList.add("camera-moving"), Pt;
}
function zm(e) {
  const t = Dl;
  if (!t || !b.document) return;
  const n = e.zoomed ? Sl(b.document.canvas, e.zoom) : { width: e.width, height: e.height };
  let o = e.view, r = t.margins;
  if (e.zoomed && b.zoom === null) {
    const c = wC();
    o = { ...o, width: Math.max(1, o.width - c.x), height: Math.max(1, o.height - c.y) }, r = Ph(o, t.insets, vm, window.devicePixelRatio || 1);
  } else e.zoomed && (r = t.pasteboard);
  e.zoomed && "scale" in n && (r = fm(r, pm(n)));
  const a = D0(o, n, t.insets, r), i = (c, l) => Math.min(l.max, Math.max(l.min, c));
  e.x = i(e.left + e.x, a.left) - e.left, e.y = i(e.top + e.y, a.top) - e.top;
}
function Fm() {
  yn === 0 && (yn = window.requestAnimationFrame(() => {
    yn = 0, SC();
  }));
}
function SC() {
  const e = Pt;
  e && (S.canvas.style.transform = `translate3d(${e.x}px, ${e.y}px, 0) scale(${e.zoom / e.from})`, e.painted = { x: e.x, y: e.y }, e.zoomed && Bl(e.zoom));
}
function CC(e, t, n) {
  const o = di();
  o && (_m(o, o.zoom * e, t, n), Fm(), Sn());
}
function _m(e, t, n, o) {
  const r = us(t), a = r / e.zoom;
  a !== 1 && (e.x = n - e.left - (n - e.left - e.x) * a, e.y = o - e.top - (o - e.top - e.y) * a, e.zoom = r, e.zoomed = !0), zm(e);
}
function kC(e, t) {
  const n = di();
  if (!n) {
    S.stageViewport.scrollLeft -= e, S.stageViewport.scrollTop -= t;
    return;
  }
  (e !== 0 || t !== 0) && KS(), n.x += e, n.y += t, zm(n), Fm(), Sn();
}
function an() {
  const e = Pt;
  e && (e.stale && di(), Pt = null, yn !== 0 && window.cancelAnimationFrame(yn), yn = 0, S.canvas.style.transform = "", S.canvas.classList.remove("camera-moving"), b.document && (e.zoomed && (b.zoom = e.zoom), b.pan = {
    x: e.left + e.x - e.view.left,
    y: e.top + e.y - e.view.top
  }, Om(), _l(b.pan), Bl(b.zoom), S.zoomValue.title = b.zoom === null ? u("canvas.zoomFitPercent", { percent: xe(Math.round(ma() * 100)) }) : u("canvas.zoomResetFit"), Lt()));
}
function br(e, t = yC()) {
  if (!b.document) return;
  if (an(), e === null) {
    b.zoom = null, b.pan = null, ir(), Sn();
    return;
  }
  const n = di();
  n ? (_m(n, e, t.x, t.y), n.zoomed = !0, n.zoom = us(n.zoom), an()) : (b.zoom = us(e), ir()), Sn();
}
function cr(e) {
  if (!b.document || !Ze(e)) return;
  S.overlay.querySelector(".inline-text-editor")?.remove();
  const t = Oe(Re(b.document)), n = t.find(({ layer: c }) => c.id === e.id), o = Yr(t, n?.parent ?? null);
  if (!o) return;
  const r = document.createElement("textarea");
  r.className = "inline-text-editor", r.value = e.text, r.setAttribute("aria-label", u("canvas.editText")), r.dataset.i18nAttr = "aria-label:canvas.editText", r.style.left = `${(e.transform.x + o.x) / b.document.canvas.width * 100}%`, r.style.top = `${(e.transform.y + o.y) / b.document.canvas.height * 100}%`, r.style.width = `${e.transform.width / b.document.canvas.width * 100}%`, r.style.height = `${e.transform.height / b.document.canvas.height * 100}%`, r.style.transformOrigin = "center", r.style.transform = `rotate(${e.transform.rotation ?? 0}deg)`, r.style.fontFamily = e.fontFamily, r.style.fontSize = `max(12px, calc(${e.fontSize}px * var(--canvas-scale, 1)))`, r.style.lineHeight = String(e.lineHeight ?? 1.2), r.style.textAlign = e.align ?? "left", r.style.color = LS(e.color) ?? "#000000", S.overlay.append(r), b.editingText = { id: e.id, original: e.text }, r.focus(), r.select();
  let a = !1;
  const i = (c) => {
    if (a) return;
    a = !0;
    const l = r.value;
    r.remove(), b.editingText = null, c && l !== e.text ? he("edit text", { op: "update", id: e.id, text: l }) : pt();
  };
  r.addEventListener("keydown", (c) => {
    c.key === "Escape" ? (c.preventDefault(), i(!1)) : c.key === "Enter" && (c.ctrlKey || c.metaKey) && (c.preventDefault(), i(!0));
  }), r.addEventListener("blur", () => i(!0));
}
function Vl(e) {
  Bc(() => EC(e));
}
function EC(e) {
  for (const r of Hi) r();
  Hi = [];
  const t = ba(), n = bC(t);
  if (!n || e.length === 0) return;
  const o = [
    ["X", n.x, "x"],
    ["Y", n.y, "y"],
    ["W", n.width, "width"],
    ["H", n.height, "height"],
    ["°", e.length === 1 ? e[0]?.transform.rotation ?? 0 : 0, "rotation"]
  ];
  for (const [r, a, i] of o) {
    const c = ht(S.positionFields, {
      id: `position-${i}`,
      label: r,
      type: "number",
      scrub: i === "width" || i === "height" ? { min: 1 } : {},
      value: String(Math.round(a * 10) / 10),
      className: "position-field-input",
      disabled: e.some((l) => !Ze(l)) || i === "rotation" && e.length > 1,
      onCommit: async (l) => {
        const d = Number(l);
        if (Number.isFinite(d))
          if (i === "x" || i === "y") {
            const p = i === "x" ? d - n.x : 0, h = i === "y" ? d - n.y : 0;
            bt("position selection", e.map((m) => ({ op: "move", id: m.id, dx: p, dy: h })));
          } else if (i === "rotation" && e[0])
            he("rotate layer", { op: "rotate", id: e[0].id, degrees: d });
          else {
            if (i === "width" && e.length === 1 && e[0]?.type === "text" && b.project)
              try {
                const m = await Ju(b.project, e[0].id, d);
                bt("resize text box", [{
                  op: "resize",
                  id: e[0].id,
                  width: Math.max(1, d),
                  height: Math.max(1, Math.ceil(m.height))
                }]);
                return;
              } catch {
              }
            const p = {
              ...n,
              width: i === "width" ? Math.max(1, d) : n.width,
              height: i === "height" ? Math.max(1, d) : n.height
            }, h = [];
            for (const m of t) {
              const g = t.length === 1 ? {
                x: m.x,
                y: m.y,
                width: i === "width" ? p.width : m.width,
                height: i === "height" ? p.height : m.height
              } : Eh(m, n, p), v = g.x - m.x, y = g.y - m.y;
              (v || y) && h.push({ op: "move", id: m.layer.id, dx: v, dy: y }), h.push({
                op: "resize",
                id: m.layer.id,
                width: g.width,
                height: g.height
              });
            }
            bt("resize selection", h);
          }
      }
    });
    Hi.push(c);
  }
}
let Hi = [];
function Cn(e) {
  const t = e ?? !Ns();
  if (zv(t), !t) return;
  Vl($t());
  const o = S.inspector.querySelector(".position-button")?.getBoundingClientRect(), r = S.inspector.getBoundingClientRect().left + 8, a = S.structure.getBoundingClientRect().left, i = (o?.right ?? r + 320) - 320;
  S.positionPopover.style.left = `${Math.max(r, Math.min(a - 332, i))}px`, S.positionPopover.style.top = `${Math.min(window.innerHeight - 520, (o?.bottom ?? 100) + 8)}px`, S.positionPopover.querySelector("[data-canvas-anchor]")?.focus();
}
const Bm = "assemblash-layer-clipboard-v1";
function bs() {
  if (!b.project || !b.document || b.selection.length === 0) return !1;
  const e = Oe(Re(b.document)), t = new Set(b.selection), n = e.filter(({ layer: o, parent: r }) => t.has(o.id) && (!r || !t.has(r))).map(({ layer: o }) => structuredClone(o));
  return sessionStorage.setItem(Bm, JSON.stringify({ project: b.project, layers: n })), ge(it("editor.copiedLayers", n.length)), n.length > 0;
}
function Vm() {
  if (!b.project) return null;
  try {
    const e = JSON.parse(sessionStorage.getItem(Bm) ?? "null");
    return e?.project === b.project && Array.isArray(e.layers) ? e.layers : null;
  } catch {
    return null;
  }
}
function Hm() {
  const e = Vm();
  if (!e || !b.project) {
    ge(u("editor.nothingToPaste"), "error");
    return;
  }
  bt("paste layers", [{
    op: "insertLayerTree",
    sourceProject: b.project,
    layers: e,
    position: { at: "root" },
    offsetX: 20,
    offsetY: 20
  }]);
}
function Zr(e = "delete selection") {
  const t = $t();
  t.length === 0 || t.some((n) => !Ze(n)) || bt(e, t.map((n) => ({ op: "delete", id: n.id })));
}
function Oa(e) {
  if (!b.document || b.selection.length !== 1) return;
  const t = b.selection[0], n = Oe(Re(b.document)), o = n.find(({ layer: d }) => d.id === t);
  if (!o || !Ze(o.layer)) return;
  const r = o.parent ? n.find(({ layer: d }) => d.id === o.parent)?.layer : null, a = r?.type === "group" ? r.children ?? [] : Re(b.document), i = a.findIndex((d) => d.id === t);
  let c = i;
  if (e === "front" && (c = a.length - 1), e === "forward" && (c = Math.min(a.length - 1, i + 1)), e === "backward" && (c = Math.max(0, i - 1)), e === "back" && (c = 0), c === i) return;
  const l = o.parent ? { at: "in", parent: o.parent, index: c } : { at: "root", index: c };
  he(`send ${e}`, { op: "reorder", id: t, to: l });
}
function Qr(e, t) {
  St.open(Hl($t()), e, t);
}
function Hl(e) {
  const t = e.length > 0 && e.every(Ze), n = e.length === 1 ? e[0] : null, o = [], r = (c, l, d, p = !1) => {
    o.push({ kind: "item", key: c, icon: l, disabled: p, run: d });
  }, a = () => {
    o.push({ kind: "separator" });
  };
  n?.type === "text" && (r("context.editText", "ph-pencil-simple", () => cr(n), !t), a()), r("context.cut", "ph-scissors", () => {
    bs() && Zr("cut layers");
  }, !t), r("context.copy", "ph-copy", () => {
    bs();
  }, e.length === 0), r("context.paste", "ph-clipboard-text", Hm, !Vm()), r("context.duplicate", "ph-copy-simple", () => {
    bt("duplicate", e.map((c) => ({ op: "duplicate", id: c.id })));
  }, !t), r("context.delete", "ph-trash", () => Zr(), !t), a(), r("context.bringFront", "ph-arrow-line-up", () => Oa("front"), !n || !t), r("context.bringForward", "ph-arrow-up", () => Oa("forward"), !n || !t), r("context.sendBackward", "ph-arrow-down", () => Oa("backward"), !n || !t), r("context.sendBack", "ph-arrow-line-down", () => Oa("back"), !n || !t), a(), r("context.group", "ph-stack", () => {
    he("group", { op: "group", ids: e.map((c) => c.id) });
  }, e.length < 2 || !t), r("context.ungroup", "ph-stack-minus", () => {
    n && he("ungroup", { op: "ungroup", id: n.id });
  }, n?.type !== "group" || !t);
  const i = e.length > 0 && e.every((c) => c.locked);
  return r(i ? "context.unlock" : "context.lock", i ? "ph-lock-open" : "ph-lock", () => {
    const c = e.filter((l) => !!l.locked === i).map((l) => ({ op: "setLocked", id: l.id, locked: !i }));
    n && c[0] ? he(i ? "unlock layer" : "lock layer", c[0]) : c.length && bt(i ? "unlock layers" : "lock layers", c);
  }, !e.length || e.some((c) => sr(c, !0) !== null)), r(n?.visible === !1 ? "context.show" : "context.hide", n?.visible === !1 ? "ph-eye" : "ph-eye-slash", () => {
    n && he(n.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: n.id, visible: n.visible === !1 });
  }, !n || !t), r("context.rename", "ph-pencil-simple", () => {
    if (!n) return;
    Qn("layers");
    const c = S.layers.querySelector(`[data-id="${CSS.escape(n.id)}"]`);
    c && (c.focus(), c.dispatchEvent(new KeyboardEvent("keydown", { key: "F2", bubbles: !0 })));
  }, !n || !t), a(), r("context.alignLeft", "ph-align-left-simple", () => Do("left"), !t), r("context.alignHorizontalCenters", "ph-align-center-horizontal", () => Do("centerHorizontal"), !t), r("context.alignRight", "ph-align-right-simple", () => Do("right"), !t), r("context.alignTop", "ph-align-top-simple", () => Do("top"), !t), r("context.alignVerticalMiddles", "ph-align-center-vertical", () => Do("centerVertical"), !t), r("context.alignBottom", "ph-align-bottom-simple", () => Do("bottom"), !t), r("context.distributeHorizontally", "ph-columns", () => {
    he("distribute horizontally", { op: "distribute", ids: e.map((c) => c.id), axis: "horizontal" });
  }, !t || e.length < 3), r("context.distributeVertically", "ph-rows", () => {
    he("distribute vertically", { op: "distribute", ids: e.map((c) => c.id), axis: "vertical" });
  }, !t || e.length < 3), o;
}
function Do(e) {
  if (!b.document) return;
  const t = $t(), n = t.map((i) => i.id);
  if (t.length !== 1) {
    he("align selection", { op: "align", ids: n, edge: e });
    return;
  }
  const o = Dm(ba());
  if (!o) return;
  let r = 0, a = 0;
  e === "left" && (r = -o.x), e === "centerHorizontal" && (r = b.document.canvas.width / 2 - (o.x + o.width / 2)), e === "right" && (r = b.document.canvas.width - (o.x + o.width)), e === "top" && (a = -o.y), e === "centerVertical" && (a = b.document.canvas.height / 2 - (o.y + o.height / 2)), e === "bottom" && (a = b.document.canvas.height - (o.y + o.height)), (r !== 0 || a !== 0) && he("align layer to canvas", { op: "move", id: t[0].id, dx: r, dy: a });
}
function ys(e) {
  Ke(), be("open", () => ja(e));
}
const xa = /* @__PURE__ */ new Map();
let qm = [];
function ui(e) {
  return e.record.state.document?.name ?? xa.get(e.id) ?? e.id;
}
const Wm = J("project-tabs-root"), lo = new Zh(Wm, () => !yt.active && om()), NC = Ej({
  images: lo,
  activate: (e) => {
    ie.active?.id !== e && (Ke(), be("switch tab", () => ja(e)));
  },
  close: (e) => {
    Ke(), be("close tab", () => TC(e));
  },
  move: (e, t) => {
    ie.move(e, t) && (Vt(), xn());
  }
}, Wm);
function Vt() {
  NC.setTabs(ie.all.map((e) => ({
    id: e.id,
    name: ui(e),
    active: e === ie.active,
    changed: e.changed,
    group: e.group,
    revision: e.record.state.document ? e.record.thumbnailRevision : null
  }))), S.home.setAttribute("aria-pressed", String(ie.active === null));
}
async function PC(e) {
  const n = (await Fv(e)).pages.map((a) => a.project), o = vj(n, ie.all.map((a) => a.id));
  if (o.kind === "empty") {
    ge(u("pageSets.empty", { set: e }), "error");
    return;
  }
  if (o.kind === "tooMany") {
    ge(u("pageSets.tooMany", { set: e, count: o.count, max: o.max }), "error");
    return;
  }
  const r = [];
  try {
    for (const a of o.toOpen) r.push([a, await pr(a)]);
  } catch (a) {
    for (const [i] of r) await Zu(i).catch(() => !1);
    throw a;
  }
  wa();
  for (const [a, i] of r) {
    const { entry: c } = ie.open(a, () => Pl(a));
    c.record.state.document = i, c.record.thumbnailRevision++;
  }
  ie.arrange(o.order), ie.setGroup(e, o.pages), await lr(ie.find(o.pages[0])), xn(), ge(u("pageSets.opened", { set: e, count: o.pages.length }));
}
let jc = Promise.resolve();
function Um(e) {
  e.layerQuery = Hr, e.historySnapshot = wo, e.activeDock = rr, e.addSection = S.addPanel.classList.contains("collapsed") ? null : ta, e.templateDraft = jn.draft(), e.templateOpen = e.addSection === "add-template-section" && S.openTemplates.hidden, e.canvasDraft = $l?.();
}
tn.configure({
  status: Il,
  discard: Fh,
  canSave: pj,
  failedWrites: () => fc,
  async save(e, t) {
    const n = await yt.outcome("save tabs", async () => {
      if (fc !== t || b.drag || vt || b.editingText || document.querySelector("[data-scrubbing], [data-unapplied-paint]") || [...or.values()].some((a) => a.pending))
        throw new Error("unfinished edit");
      an(), ya(), ie.active && Um(ie.active.record);
      const o = Km();
      await jc, await Xu(o);
      const r = Cl(await Hu());
      if (r.active !== o.active || JSON.stringify(r.projects) !== JSON.stringify(o.projects))
        throw new Error("the workspace did not confirm the open tabs");
      uj({
        identity: e,
        active: o.active,
        home: !ie.active,
        runs: [...or.values()],
        tabs: ie.all.map(({ id: a, changed: i, group: c, record: l }) => {
          if (!l.state.document) throw new Error("tab still loading");
          const { selection: d, zoom: p, pan: h } = l.state, m = l.templateDraft;
          return {
            id: a,
            document: l.state.document.id,
            changed: i,
            group: c,
            selection: d,
            zoom: p,
            pan: h,
            layerQuery: l.layerQuery,
            activeDock: l.activeDock,
            addSection: l.addSection,
            templateOpen: l.templateOpen,
            canvas: l.canvasDraft,
            template: m ? { ...m, values: [...m.values] } : void 0
          };
        })
      });
    }, { background: !0 });
    if (n.status !== "applied") throw n.error;
  }
});
function Km() {
  const e = ie.serialize();
  return e.active === null && Mt !== null && ie.has(Mt) && (e.active = Mt), e;
}
function xn() {
  const e = Km();
  jc = jc.then(() => Xu(e)).catch((t) => {
    console.error("could not save the open tabs", t);
  });
}
function wa() {
  VC();
  const e = ie.active;
  if (!e) return;
  const t = e.record;
  Ke(), an(), ya(), $m(), Um(t), b.drag = null, St.close(), Cn(!1), Tt(), Gm(), Xa++, bc++, xc++, Rn.clear();
}
function Gm() {
  const e = S.canvasImage.src;
  S.canvasImage.removeAttribute("src"), delete S.canvasImage.dataset.previewName, e.startsWith("blob:") && URL.revokeObjectURL(e), Ll = null, io = null, ii();
}
function uo(e) {
  ie.activate(e?.id ?? null), e && (Dc(e.id), Xt.snapshot().visible && (Xt.hide(), ta === "add-fonts-section" && sn()), S.canvasEmpty.hidden = !0), Mt = null;
  const t = e?.record;
  if (b = t?.state ?? Nl(null), Uh(b.document), Gu(b.project, b.document), Hr = t?.layerQuery ?? "", wo = t?.historySnapshot ?? null, rr = t?.activeDock ?? "layers", t && !Su) {
    Su = !0;
    const n = Er("view");
    if ((n === "history" || n === "activity" || n === "properties") && (rr = n), !Ft()) {
      const o = Er("drawer");
      o === "closed" ? t.addSection = null : o && ea.some(([r]) => r === o) && (t.addSection = o);
    }
    S.structure.classList.toggle("dock-closed", Er("dock") === "closed"), S.dockToggle.setAttribute("aria-expanded", String(fi())), Cc = Er("panels") === "hidden";
  }
  if (jo(), Xn.setCurrentProject(e?.id ?? null), t && t.addSection !== void 0) {
    if (t.addSection === null) sn();
    else if (t.addSection !== ta || S.addPanel.classList.contains("collapsed")) {
      const n = ea.find(([o]) => o === t.addSection);
      n && yr(n[0], n[2]);
    }
  }
  Vt();
}
async function ja(e) {
  const t = ie.active, n = Mt;
  if (e && !ie.has(e) && !Ul()) return;
  if (t && t.id === e) {
    b.selection = [], Tt(), await Sc();
    return;
  }
  if (wa(), e === null) {
    uo(null), Go(), xn();
    return;
  }
  const o = ie.find(e);
  if (o) {
    await lr(o), xn();
    return;
  }
  const { entry: r } = ie.open(e, () => Pl(e));
  try {
    uo(r), await Sc();
  } catch (a) {
    throw ie.close(r.id), uo(null), Mt = n, t && ie.has(t.id) ? await lr(t).catch(() => Go()) : Go(), a;
  }
  Vt(), xn();
}
async function lr(e) {
  uo(e);
  const t = e.record;
  if (!b.document) {
    await Sc(t.templateDraft);
    return;
  }
  try {
    await $e();
  } catch (n) {
    throw Zn(b.document), n;
  }
  await jn.projectChanged(t.templateDraft), t.addSection === "add-template-section" && hi(t.templateOpen), pi(), Vt(), ge(u("projects.opened", { name: ui(e) }));
}
async function TC(e) {
  const t = ie.find(e);
  if (!t) return;
  const n = ui(t), o = ie.active === t;
  o && wa();
  const { next: r } = ie.close(e);
  Mt === e && (Mt = ie.all[0]?.id ?? null), lo.forget(e), Vt();
  const a = Lc(e);
  o && await ym(), await a, await Zu(e), o && (r ? await lr(r) : (uo(null), Go())), xn(), ge(u("tabs.closed", { name: n }));
}
async function MC(e) {
  const t = ie.find(e);
  if (!t) return;
  const n = ie.active === t;
  n && wa();
  const { next: o } = ie.close(e);
  Mt === e && (Mt = ie.all[0]?.id ?? null), lo.forget(e), Lc(e), n && (o ? await lr(o) : (uo(null), Go())), Vt(), xn();
}
async function RC(e, t, n) {
  const o = n ? { projects: n.tabs.map((a) => a.id), active: n.active } : Cl(t);
  for (const a of o.projects)
    if (!(ie.has(a) || e && e.size <= An && !e.has(a)))
      try {
        await pa(a);
        const i = await pr(a), { entry: c } = ie.open(a, () => Pl(a));
        c.record.state.document = i;
        const l = n?.tabs.find((d) => d.id === a && d.document === i.id);
        if (l && n) {
          c.changed = l.changed, c.group = l.group, c.record.state.selection = l.selection, c.record.state.pan = l.pan, c.record.state.zoom = l.zoom === null ? null : us(l.zoom), c.record.layerQuery = l.layerQuery, c.record.activeDock = l.activeDock, c.record.addSection = l.addSection, c.record.templateOpen = l.templateOpen, c.record.canvasDraft = l.canvas, l.template && (c.record.templateDraft = { ...l.template, values: new Map(l.template.values) });
          for (const d of n.runs)
            d.capture?.project !== a || d.capture.document !== i.id || !Array.isArray(d.rows) || (d.rows = d.rows.map((p) => ({ ...p, key: dc().key })), or.set(ai(d.capture), d));
        }
      } catch (i) {
        console.error(`could not restore the tab of ${a}`, i);
      }
  if (ie.size === 0) return;
  const r = ie.find(o.active) ?? ie.all[0];
  try {
    await lr(r);
  } catch (a) {
    Jt("open", a);
  }
  Vt(), xn();
}
function pi() {
  S.renameProject.disabled = !b.project, S.duplicateProject.disabled = !b.project, S.deleteProject.disabled = !b.project, S.reload.disabled = !b.project;
}
async function Sc(e = null) {
  try {
    await $e();
  } catch (t) {
    const n = t instanceof Ue ? t.details : null, o = n && typeof n.pid == "number" ? n.pid : null;
    if (!(t instanceof Ue) || t.code !== "projectLocked" || o === null || !b.project)
      throw t;
    const r = xa.get(b.project) ?? b.project;
    if (!window.confirm(u("projects.recoverLockConfirm", { pid: o, tab: r }))) throw t;
    await bv(b.project, o), await $e(), ge(u("projects.recovered"));
  }
  if (await jn.projectChanged(e), pi(), Vt(), ge(u("projects.opened", { name: b.document?.name ?? b.project ?? "" })), b.project)
    try {
      const t = await yv(b.project);
      if (t.reclaimedLock) {
        const { pid: n, host: o } = t.reclaimedLock;
        ge(
          u("projects.reclaimedLock", { pid: n, host: o })
        );
      }
    } catch (t) {
      console.error("could not check for an automatically reclaimed lock", t);
    }
}
S.reload.addEventListener("click", () => {
  be("reload", async () => {
    await $e(), ge(u("projects.refreshed"));
  });
});
S.newProject.addEventListener("click", () => {
  Xn.setOpen(!1), sm.open();
});
let Mt = null;
async function Ym() {
  const e = ie.active;
  e && (wa(), uo(null), Mt = e.id, Go());
}
function ql() {
  if (!ie.active) {
    S.canvasEmpty.scrollTop = 0;
    return;
  }
  Ke(), be("home", Ym);
}
S.home.addEventListener("click", ql);
J("home-logo").addEventListener("click", ql);
S.agents.addEventListener("click", () => {
  mc.open();
});
const ea = [
  ["add-text-section", "toolbar.textButton", S.addText],
  ["add-shape-section", "toolbar.elementsButton", S.addShape],
  ["add-upload-section", "toolbar.uploadsButton", S.addImage],
  ["add-template-section", "toolbar.templatesButton", S.templatesToggle],
  ["add-fonts-section", "toolbar.fontsButton", S.addFonts]
];
function Xm(e) {
  for (const t of [S.selectTool, S.addText, S.addShape, S.addImage, S.templatesToggle, S.addFonts]) {
    const n = t === e;
    t.classList.toggle("active", n), t.setAttribute("aria-pressed", String(n));
  }
}
let ta = "add-text-section", Su = !1, Cc = !1;
function Ft() {
  return window.matchMedia("(max-width: 900px)").matches;
}
function fi() {
  return Ft() ? S.structure.classList.contains("mobile-open") : !S.structure.classList.contains("dock-closed");
}
function ln(e) {
  e && Kn(!1, !1), Ft() ? S.structure.classList.toggle("mobile-open", e) : (S.structure.classList.toggle("dock-closed", !e), b.project && ur("dock", e ? "open" : "closed")), S.dockToggle.setAttribute("aria-expanded", String(fi()));
}
function Uo() {
  return S.workspace.classList.contains("panels-hidden");
}
function Kn(e, t = !0) {
  if (e === Uo() || e && S.canvas.hidden) return;
  const n = document.activeElement, o = S.templatesPanel, r = n instanceof HTMLElement && [S.addPanel, S.structure, S.inspector, document.getElementById("selection-tools-root"), S.selectTool.closest(".toolrail"), S.positionPopover, o].some((a) => a?.contains(n));
  S.workspace.classList.toggle("panels-hidden", e), b.project && ur("panels", e ? "hidden" : "shown"), sv(e), e && (Cn(!1), o.classList.contains("open") && (jn.setOpen(!1), S.openTemplates.hidden = !1), r && (S.canvas.hidden ? S.panelsToggle.getClientRects().length > 0 ? S.panelsToggle : S.home : S.canvas).focus()), t && ge(e ? u("panels.hiddenStatus", { keys: Wu("panels.toggle") }) : u("panels.shownStatus"));
}
let Dr = null;
function yr(e = "add-text-section", t = S.addText) {
  Kn(!1, !1), ta = e, b.project && !Ft() && ur("drawer", e), ar.setVisible(e === "add-fonts-section");
  const n = document.activeElement;
  n instanceof HTMLButtonElement && !S.addPanel.contains(n) ? Dr = n : (S.addPanel.classList.contains("collapsed") || !Dr) && (Dr = t), S.addPanel.classList.remove("collapsed"), Ft() && ln(!1);
  const o = ea.find(([r]) => r === e)?.[1] ?? "toolbar.textButton";
  S.addPanelTitle.dataset.i18n = o, S.addPanelTitle.textContent = u(o);
  for (const [r] of ea) {
    const a = document.getElementById(r);
    a && (a.hidden = r !== e);
  }
  hi(e === "add-template-section"), S.addPanel.scrollTop = 0, Xm(t);
}
function hi(e = !0) {
  const t = e && jn.isVisible();
  jn.setOpen(t), S.openTemplates.hidden = t;
}
function sn() {
  b.project && !Ft() && ur("drawer", "closed"), ar.setVisible(!1), S.addPanel.classList.add("collapsed"), Xm(S.selectTool);
}
function IC() {
  const e = Dr;
  sn(), Dr = null, e && e.isConnected && e.getClientRects().length > 0 ? e.focus() : S.canvas.hidden || S.canvas.focus();
}
S.addPanelClose.addEventListener("click", sn);
S.addText.addEventListener("click", () => yr("add-text-section", S.addText));
S.addShape.addEventListener("click", () => yr("add-shape-section", S.addShape));
S.addImage.addEventListener("click", () => yr("add-upload-section", S.addImage));
S.templatesToggle.addEventListener("click", () => yr("add-template-section", S.templatesToggle));
S.addFonts.addEventListener("click", () => {
  be("fonts", () => mo());
});
async function mo(e = !1) {
  yr("add-fonts-section", S.addFonts), await ar.reload(), e && ar.focusInstall();
}
async function AC(e) {
  try {
    return ((await $u()).packs.mono ?? []).find((n) => e.includes(n));
  } catch {
    return;
  }
}
async function DC(e) {
  const t = await Yv(), n = (e === "caption" ? await AC(t) : void 0) ?? t[0];
  if (!n) {
    ge(u("fonts.noneInstalled"), "error"), await mo(!0);
    return;
  }
  if (!b.project || !b.document) return;
  const o = {
    plain: { text: "Add text", fontSize: 24, width: 460, height: 80 },
    heading: { text: "Add a heading", fontSize: 64, width: 600, height: 100 },
    subheading: { text: "Add a subheading", fontSize: 36, width: 520, height: 64 },
    body: { text: "Add body text", fontSize: 22, width: 460, height: 120 },
    caption: { text: "Add a caption", fontSize: 16, width: 360, height: 40 }
  }[e], r = {
    x: Math.round((b.document.canvas.width - o.width) / 2),
    y: Math.round((b.document.canvas.height - o.height) / 2),
    width: o.width,
    height: o.height
  }, i = (await Gn(
    b.project,
    {
      op: "create",
      position: { at: "root" },
      transform: r,
      type: "text",
      text: o.text,
      fontFamily: n,
      fontSize: o.fontSize,
      lineHeight: 1.15,
      color: "#101820"
    },
    Pe(b.document)
  )).created?.[0];
  i && (b.selection = [i]);
  const c = { plain: "text.plain", heading: "text.heading", subheading: "text.subheading", body: "text.body", caption: "text.caption" }[e];
  ge(u("editor.addedText", { preset: u(c) })), await $e();
  const l = Wr();
  l?.type === "text" && cr(l);
}
async function LC(e) {
  if (!b.project || !b.document) return;
  const t = {
    rect: { width: 320, height: 240 },
    ellipse: { width: 320, height: 240 },
    line: { width: 400, height: 24 }
  }[e], n = {
    x: Math.round((b.document.canvas.width - t.width) / 2),
    y: Math.round((b.document.canvas.height - t.height) / 2),
    width: t.width,
    height: t.height
  }, o = e === "line" ? { stroke: { color: tm, width: nm } } : { fill: Tl }, r = e === "rect" ? { kind: "rect", cornerRadius: 0 } : { kind: e }, i = (await Gn(
    b.project,
    {
      op: "create",
      position: { at: "root" },
      transform: n,
      type: "shape",
      shape: r,
      ...o
    },
    Pe(b.document)
  )).created?.[0];
  i && (b.selection = [i]);
  const c = { rect: "shapes.rectangle", ellipse: "shapes.ellipse", line: "shapes.line" }[e];
  ge(u("editor.addedShape", { kind: u(c) })), await $e();
}
async function OC(e) {
  if (!b.project || !b.document) return;
  const t = 320, n = 240, o = {
    x: Math.round((b.document.canvas.width - t) / 2),
    y: Math.round((b.document.canvas.height - n) / 2),
    width: t,
    height: n
  }, a = (await Gn(
    b.project,
    {
      op: "create",
      position: { at: "root" },
      transform: o,
      type: "shape",
      shape: { kind: "path", d: e },
      fill: Tl
    },
    Pe(b.document)
  )).created?.[0];
  a && (b.selection = [a]), ge(u("editor.addedPath")), await $e();
}
S.addPanel.addEventListener("click", (e) => {
  const t = e.target, o = t.closest("[data-text-preset]")?.dataset.textPreset;
  o && be(`add ${o}`, () => DC(o));
  const r = t.closest("[data-shape]")?.dataset.shape;
  (r === "rect" || r === "ellipse" || r === "line") && be(`add ${r}`, () => LC(r)), r === "path" && da("editor.addPathTitle", "editor.pathDataLabel", "editor.addPathButton", (a) => {
    be("add path", () => OC(a));
  });
});
S.undo.addEventListener("click", () => {
  be("undo", async () => {
    if (!b.project) return;
    const e = await tp(b.project);
    ge(u("status.undoDone", { version: e.version })), await Jm(e);
  });
});
S.redo.addEventListener("click", () => {
  be("redo", async () => {
    if (!b.project) return;
    const e = await _v(b.project);
    ge(u("status.redoDone", { version: e.version })), await Jm(e);
  });
});
async function Jm(e) {
  const t = b.project;
  if (!t) return;
  const n = Gt().join(`
`);
  await pa(t);
  const o = Gt().join(`
`) !== n, r = Jn.get(t) ?? null, a = e.pageId, i = a && r?.pages.some((c) => c.pageId === a);
  !o && i && a !== Ct() ? await Ur(a) : await $e();
}
S.exportButton.addEventListener("click", () => am.open());
Bv((e) => kc(
  e,
  e.type === "image/svg+xml" || e.name.toLowerCase().endsWith(".svg") ? "svg" : "image"
));
Vv($C);
function $C(e) {
  be("add asset", async () => {
    if (!b.project || !b.document) return;
    const { width: t, height: n } = kh(e, b.document.canvas), o = {
      x: Math.round((b.document.canvas.width - t) / 2),
      y: Math.round((b.document.canvas.height - n) / 2),
      width: t,
      height: n
    }, r = e.mediaType === "image/svg+xml" ? { op: "create", position: { at: "root" }, transform: o, type: "svg", asset: e.id } : { op: "create", position: { at: "root" }, transform: o, type: "image", asset: e.id, fit: "contain" }, a = await Gn(b.project, r, Pe(b.document));
    a.created?.length && (b.selection = a.created), ge(u("uploads.addedVersion", { name: Qv(e), version: a.version })), await $e();
  });
}
function Zm(e, t) {
  return new Promise((n, o) => {
    yt.enqueue({
      label: e,
      coalesceKey: null,
      run: async () => {
        try {
          await t(), n();
        } catch (r) {
          const a = r instanceof Ue ? r.code === "malformedRequest" ? r.message : ua(r) : String(r);
          o(new Error(a));
        }
      },
      onError: (r) => o(r instanceof Error ? r : new Error(String(r)))
    });
  });
}
J("open-generated").addEventListener("click", () => {
  if (!b.project) {
    ge(u("generated.needsProject"), "error");
    return;
  }
  rm.insert((e) => Zm("insert generated layer", async () => {
    if (!b.project || !b.document) return;
    const t = await Hv(b.project, e, Pe(b.document));
    b.selection = [t.layer], ge(u("generated.addedVersion", { version: t.version })), await $e();
  }));
});
function kc(e, t, n) {
  e && be(t === "svg" ? "add vector" : "add image", async () => {
    if (!(!b.project || !b.document)) {
      S.uploadFeedback.textContent = u("uploads.uploading", { name: e.name });
      try {
        const o = await ks(b.project, e), r = o.asset.mediaType === "image/svg+xml" || t === "svg", { width: a, height: i } = kh(
          o.asset,
          b.document.canvas
        ), c = Math.round(n?.x ?? (b.document.canvas.width - a) / 2), l = Math.round(n?.y ?? (b.document.canvas.height - i) / 2), d = r ? {
          op: "create",
          position: { at: "root" },
          transform: { x: c, y: l, width: a, height: i },
          type: "svg",
          asset: o.asset.id
        } : {
          op: "create",
          position: { at: "root" },
          transform: { x: c, y: l, width: a, height: i },
          type: "image",
          asset: o.asset.id,
          fit: "contain"
        }, p = await Gn(
          b.project,
          d,
          o.version
        );
        p.created?.length && (b.selection = p.created), ge(u("uploads.addedVersion", { name: e.name, version: p.version })), S.uploadFeedback.textContent = u("uploads.added", { name: e.name }), await $e();
      } catch (o) {
        throw S.uploadFeedback.textContent = u("uploads.failed", { name: e.name }), o;
      }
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
    kc(t, t.type === "image/svg+xml" ? "svg" : "image");
    return;
  }
  const o = {
    x: (e.clientX - n.left) / n.width * b.document.canvas.width - 150,
    y: (e.clientY - n.top) / n.height * b.document.canvas.height - 100
  };
  kc(t, t.type === "image/svg+xml" ? "svg" : "image", o);
});
function Qn(e) {
  rr = e, b.project && ur("view", e), Rt();
}
S.historyShortcut.addEventListener("click", () => Qn("history"));
S.dockToggle.addEventListener("click", () => {
  const e = !fi();
  ln(e), e && (Ft() && sn(), S.layersTab.focus());
});
S.selectTool.addEventListener("click", () => {
  b.document && (sn(), jn.setOpen(!1), Ft() && ln(!1), S.canvas.focus());
});
S.positionClose.addEventListener("click", () => Cn(!1));
S.positionPopover.addEventListener("click", (e) => {
  const t = e.target.closest(
    "[data-canvas-anchor], [data-layout]"
  ), n = t?.dataset.canvasAnchor;
  if (n && !t.disabled && b.selection.length > 0 && b.document) {
    const i = ba(), c = Dm(i);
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
    const p = [], h = d.horizontal === "left" ? 0 : d.horizontal === "right" ? b.document.canvas.width - c.width : (b.document.canvas.width - c.width) / 2, m = d.vertical === "top" ? 0 : d.vertical === "bottom" ? b.document.canvas.height - c.height : (b.document.canvas.height - c.height) / 2;
    for (const g of $t())
      p.push({ op: "move", id: g.id, dx: h - c.x, dy: m - c.y });
    Cn(!1), hC(`place layer ${t.title.toLowerCase()}`, p);
    return;
  }
  const o = t?.dataset.layout;
  if (!o || t.disabled || b.selection.length === 0) return;
  const r = [...b.selection];
  let a = null;
  switch (o) {
    case "center-horizontal":
      a = { op: "centerOnCanvas", ids: r, axis: "horizontal" };
      break;
    case "center-vertical":
      a = { op: "centerOnCanvas", ids: r, axis: "vertical" };
      break;
    case "align-left":
      a = { op: "align", ids: r, edge: "left" };
      break;
    case "align-center-horizontal":
      a = { op: "align", ids: r, edge: "centerHorizontal" };
      break;
    case "align-right":
      a = { op: "align", ids: r, edge: "right" };
      break;
    case "align-top":
      a = { op: "align", ids: r, edge: "top" };
      break;
    case "align-center-vertical":
      a = { op: "align", ids: r, edge: "centerVertical" };
      break;
    case "align-bottom":
      a = { op: "align", ids: r, edge: "bottom" };
      break;
    case "distribute-horizontal":
      a = { op: "distribute", ids: r, axis: "horizontal" };
      break;
    case "distribute-vertical":
      a = { op: "distribute", ids: r, axis: "vertical" };
      break;
  }
  a && (Cn(!1), he("arrange layers", a));
});
document.addEventListener("pointerdown", (e) => {
  const t = e.target;
  Ns() && !S.positionPopover.contains(t) && !S.inspector.contains(t) && Cn(!1), St.isOpen() && !S.contextMenu.contains(t) && St.close();
});
S.openTemplates.addEventListener("click", () => {
  if (!jn.isVisible()) {
    ge(u("editor.noSlotsHint")), sn(), Qn("properties"), ln(!0);
    return;
  }
  hi(!0), S.templatesPanel.scrollIntoView({ block: "nearest" });
});
S.templatesClose.addEventListener("click", () => hi(!1));
S.zoomOut.addEventListener("click", () => br(ga() / 1.2));
S.zoomIn.addEventListener("click", () => br(ga() * 1.2));
S.zoomValue.addEventListener("click", () => br(null));
S.zoom100.addEventListener("click", () => br(1));
S.zoomFit.addEventListener("click", () => br(null));
S.panelsToggle.addEventListener("click", () => Kn(!Uo()));
S.editCanvas.addEventListener("click", () => {
  St.close(), b.selection = [], Rt(), pt(), ut(), Qn("properties"), Kn(!1, !1), ln(!0);
});
S.stageViewport.addEventListener("wheel", (e) => {
  if (!(e.ctrlKey || e.metaKey) || (e.preventDefault(), b.drag || S.overlay.querySelector(".selection-marquee"))) return;
  const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? e.deltaY * 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? e.deltaY * S.stageViewport.clientHeight : e.deltaY, n = Math.exp(-t * Math.log(1.1) / 100);
  CC(n, e.clientX, e.clientY);
}, { passive: !1 });
S.stageViewport.addEventListener("scroll", () => {
  !b.document || S.canvas.hidden || !ya() || (Pt && (Pt.stale = !0), Sn());
}, { passive: !0 });
function Qm() {
  S.structure.classList.remove("mobile-open"), Ft() && (ar.setVisible(!1), S.addPanel.classList.add("collapsed")), S.dockToggle.setAttribute("aria-expanded", String(fi()));
}
const zC = new MutationObserver(li);
for (const e of [S.workspace, S.addPanel, S.structure])
  zC.observe(e, { attributes: !0, attributeFilter: ["class"] });
const qi = S.statusChromeRoot.querySelector(".notice-stack");
qi && new ResizeObserver(() => {
  const e = qi.offsetHeight;
  S.workspace.style.setProperty("--notice-height", `${e}px`), S.workspace.toggleAttribute("data-notice", e > 0), li();
}).observe(qi);
window.addEventListener("resize", () => {
  li(), Qm();
});
const FC = new ResizeObserver(li);
FC.observe(S.stageViewport);
Qm();
let dr = !1, Fo = null, Wl = !1, eg = !1, Ko = null;
window.addEventListener("keydown", (e) => {
  ["Shift", "Control", "Alt", "Meta"].includes(e.key) || (Wl = !0);
}, { capture: !0 });
window.addEventListener("pointerdown", () => {
  Wl = !1;
}, { capture: !0 });
window.addEventListener("focusin", () => {
  eg = Wl;
}, { capture: !0 });
S.stageViewport.addEventListener("pointermove", (e) => {
  e.pointerType !== "touch" && (Ko = { x: e.clientX, y: e.clientY });
}, { passive: !0 });
S.stageViewport.addEventListener("pointerleave", () => {
  Ko = null;
});
S.canvas.addEventListener("blur", () => {
  delete S.canvas.dataset.pointerFocus;
});
function _C() {
  if (!Ko) return !1;
  const e = document.elementFromPoint(Ko.x, Ko.y);
  return e !== null && S.stageViewport.contains(e);
}
function BC(e) {
  e.pointerType !== "touch" && (Ko = { x: e.clientX, y: e.clientY }), !(!b.document || S.canvas.hidden) && (xs(e.target) || (S.canvas.dataset.pointerFocus = "", document.activeElement !== S.canvas && S.canvas.focus({ preventScroll: !0 })));
}
window.addEventListener("keyup", (e) => {
  Am(e) || e.code === "Space" && (dr && e.preventDefault(), dr = !1, S.stageViewport.classList.remove("pan-ready"));
});
window.addEventListener("blur", () => {
  dr = !1, S.stageViewport.classList.remove("pan-ready"), Fo?.();
});
S.stageViewport.addEventListener("pointerdown", (e) => {
  if (BC(e), e.button !== 1 && !(dr && e.button === 0)) {
    an();
    return;
  }
  e.preventDefault(), e.stopPropagation(), Fo?.();
  let t = { x: e.clientX, y: e.clientY };
  S.stageViewport.classList.add("panning");
  const n = (a) => {
    a.pointerId === e.pointerId && (kC(a.clientX - t.x, a.clientY - t.y), t = { x: a.clientX, y: a.clientY });
  }, o = () => {
    window.removeEventListener("pointermove", n), window.removeEventListener("pointerup", r), window.removeEventListener("pointercancel", r), window.removeEventListener("blur", o), S.stageViewport.classList.remove("panning"), Fo === o && (Fo = null), Pt && (an(), Sn());
  }, r = (a) => {
    a.pointerId === e.pointerId && o();
  };
  Fo = o, window.addEventListener("pointermove", n), window.addEventListener("pointerup", r), window.addEventListener("pointercancel", r), window.addEventListener("blur", o, { once: !0 });
}, { capture: !0 });
const VC = x0(
  S.stage,
  S.overlay,
  () => !!(b.document && !b.drag && !vt && !b.editingText && !dr && !Fo && !St.isOpen() && !Ns()),
  (e, t) => {
    !e.length && !b.selection.length || (b.selection = t ? [.../* @__PURE__ */ new Set([...b.selection, ...e])] : e, Rt(), ut(), pt());
  }
), HC = 'button, a[href], summary, [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="tab"], [role="treeitem"]', tg = 'dialog, [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]';
function qC(e) {
  if (!b.document || S.canvas.hidden || b.editingText || Je.isOpen() || St.isOpen()) return !1;
  const t = e instanceof Element ? e : null;
  return !t || t === document.body || t === document.documentElement ? !0 : xs(t) || t.closest(tg) ? !1 : t === S.canvas || !eg && _C() ? !0 : S.stageViewport.contains(t) && !t.closest(HC);
}
function xs(e) {
  const t = e;
  return t ? t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable : !1;
}
function ng() {
  if (b.drag || vt || b.editingText || Je.isOpen() || qo.isOpen()) return;
  const e = [], t = (a, i, c, l = "commands.actions") => {
    const d = _u.find((p) => p.label === a);
    e.push({
      id: a,
      label: u(a),
      group: u(l),
      icon: i,
      run: c,
      hint: d ? Wu(d.id) : void 0
    });
  };
  t("projects.newButton", "ph-plus", () => S.newProject.click()), t("settings.openButton", "ph-gear-six", () => S.settings.click()), t("shortcuts.title", "ph-keyboard", qo.shortcuts), t("agents.dialogTitle", "ph-plugs-connected", () => S.agents.click()), t("fonts.openTools", "ph-text-aa", () => {
    be("fonts", () => mo());
  });
  const n = b.document;
  if (n) {
    t("home.button", "ph-house", ql), t("export.openButton", "ph-export", () => S.exportButton.click()), t("projects.reloadButton", "ph-arrows-clockwise", () => S.reload.click()), S.undo.disabled || t("history.undo", "ph-arrow-counter-clockwise", () => S.undo.click()), S.redo.disabled || t("history.redo", "ph-arrow-clockwise", () => S.redo.click()), t("shortcuts.panelsToggle", "ph-sidebar", () => S.panelsToggle.click()), t("editor.canvasSizeBackground", "ph-frame-corners", () => S.editCanvas.click());
    for (const [a, i] of [
      ["properties", "properties.tab"],
      ["layers", "layers.tab"],
      ["history", "history.tab"],
      ["activity", "activity.tab"]
    ])
      t(i, "ph-sidebar-simple", () => {
        Ft() && sn(), ln(!0), Qn(a);
      });
    for (const [, a, i] of ea)
      i !== S.addFonts && t(a, "ph-plus", () => i.click());
    for (const a of Hl($t()))
      a.kind === "item" && !a.disabled && t(a.key, a.icon, a.run, "editor.selectionTools");
    t("canvas.zoomFitButton", "ph-corners-out", () => S.zoomFit.click(), "canvas.zoomLabel");
    for (const a of [25, 50, 100, 200, 400, 800])
      e.push({
        id: `zoom-${a}`,
        group: u("canvas.zoomLabel"),
        label: `${a}%`,
        icon: "ph-magnifying-glass",
        run: () => br(a / 100)
      });
  }
  for (const a of ie.all)
    e.push({
      id: `tab-${a.id}`,
      group: u("commands.open"),
      label: ui(a),
      icon: "ph-tabs",
      keywords: a.id,
      run: () => {
        a !== ie.active && ys(a.id);
      }
    });
  for (const a of qm) {
    const i = a.name || a.id;
    ie.has(a.id) || e.push({
      id: `project-${a.id}`,
      group: u("projects.recentLabel"),
      label: i,
      keywords: a.id,
      icon: "ph-folder-open",
      run: () => ys(a.id)
    }), a.isTemplate && e.push({
      id: `template-${a.id}`,
      group: u("home.useTemplate"),
      label: i,
      keywords: a.id,
      icon: "ph-copy",
      run: () => Kl(a.id, i)
    });
  }
  if (n)
    for (const [a, { layer: i }] of Oe(Re(n)).entries())
      e.push({
        id: `layer-${i.id}`,
        group: u("layers.tab"),
        icon: "ph-stack",
        label: cg(i, a),
        keywords: i.type === "text" ? i.text.slice(0, 160) : i.type,
        run: () => {
          b.document?.id === n.id && lg(i.id);
        }
      });
  const o = Wr(), r = o?.type === "text" && Ze(o);
  for (const a of $n.families)
    e.push({
      id: `font-${a}`,
      group: u(r ? "commands.font" : "commands.browseFont"),
      label: a,
      icon: "ph-text-aa",
      run: () => {
        r && o === Wr() && Ze(o) ? o.fontFamily !== a && he("change font", { op: "update", id: o.id, fontFamily: a }) : be("fonts", async () => {
          await mo();
          const i = document.querySelector(`#font-list [data-family="${CSS.escape(a)}"]`);
          i && (i.tabIndex = -1, i.focus());
        });
      }
    });
  St.close(), Cn(!1), qo.open(e);
}
J("command-palette").addEventListener("click", ng);
window.addEventListener("keydown", (e) => {
  if (qo.isOpen() || tn.busy() || e.isComposing || e.defaultPrevented) return;
  const t = (d) => od(d, e).length > 0, n = e.target instanceof Element && e.target.closest(tg);
  if (!n && !Je.isOpen() && !b.editingText && !b.drag && !vt && (t("commands") || t("shortcuts") && !xs(e.target))) {
    e.preventDefault(), t("commands") ? ng() : qo.shortcuts();
    return;
  }
  if (!b.project && e.key !== "Escape" || n && !Je.isOpen() && !St.isOpen() || Am(e)) return;
  if (e.key === "Escape" && vt) {
    e.preventDefault(), Ke();
    return;
  }
  const o = od("panels.toggle", e);
  if (o.includes("global")) {
    e.preventDefault(), Kn(!Uo());
    return;
  }
  if (xs(e.target)) return;
  if (o.includes("canvas") && e.target === S.canvas && !S.canvas.hidden && !b.editingText && !Je.isOpen() && !St.isOpen() && !S.templatesPanel.classList.contains("open") && !(document.activeElement instanceof Element && document.activeElement.closest("[data-resize-handle], .rotation-handle"))) {
    e.preventDefault(), Kn(!Uo());
    return;
  }
  if (e.target instanceof Element && e.target.closest("button[data-text-align]") && (e.key === "Enter" || e.code === "Space")) return;
  if (e.code === "Space") {
    if (!qC(e.target)) return;
    dr = !0, S.stageViewport.classList.add("pan-ready"), e.preventDefault();
    return;
  }
  if (t("undo") || t("redo")) {
    e.preventDefault(), (e.shiftKey ? S.redo : S.undo).click();
    return;
  }
  if (t("copy")) {
    e.preventDefault(), bs();
    return;
  }
  if (t("cut")) {
    e.preventDefault(), $t().every(Ze) && bs() && Zr("cut layers");
    return;
  }
  if (t("paste")) {
    e.preventDefault(), Hm();
    return;
  }
  if (t("duplicate")) {
    e.preventDefault();
    const d = $t();
    d.length && d.every(Ze) && bt("duplicate", d.map((p) => ({ op: "duplicate", id: p.id })));
    return;
  }
  if (t("group") || t("ungroup")) {
    e.preventDefault();
    const d = $t();
    if (e.shiftKey) {
      const p = d.length === 1 && d[0]?.type === "group" ? d[0] : null;
      p && he("ungroup", { op: "ungroup", id: p.id });
    } else d.length > 1 && d.every(Ze) && he("group", { op: "group", ids: d.map((p) => p.id) });
    return;
  }
  if (t("context")) {
    e.preventDefault();
    const d = S.canvas.getBoundingClientRect();
    Qr(d.left + d.width / 2, d.top + d.height / 2);
    return;
  }
  if (e.key === "Escape") {
    if (St.isOpen()) {
      St.close(), S.canvas.focus();
      return;
    }
    if (Je.isOpen()) {
      Je.close();
      return;
    }
    if (!S.addPanel.classList.contains("collapsed") && !Uo()) {
      e.preventDefault(), IC();
      return;
    }
    b.selection = [], St.close(), Cn(!1), Rt(), pt(), ut();
    return;
  }
  const r = Wr(), a = $t();
  if (t("edit") && r?.type === "text" && Ze(r)) {
    e.preventDefault(), cr(r);
    return;
  }
  if (a.length === 0 || a.some((d) => !Ze(d))) return;
  if (t("delete")) {
    e.preventDefault(), Zr();
    return;
  }
  const i = e.shiftKey ? 10 : 1, l = {
    ArrowLeft: [-i, 0],
    ArrowRight: [i, 0],
    ArrowUp: [0, -i],
    ArrowDown: [0, i]
  }[e.key];
  l && (t("nudge") || t("nudgeLarge")) && (e.preventDefault(), bt("nudge selection", a.map((d) => ({
    op: "move",
    id: d.id,
    dx: l[0],
    dy: l[1]
  }))));
});
function Go() {
  Ke(), Kn(!1, !1), Ac(null), S.canvas.hidden = !0, S.canvasControlsRoot.hidden = !0, S.canvasHints.hidden = !0, $m(), xC(), Gm(), ta === "add-fonts-section" && sn(), jn.setOpen(!1), S.canvasEmpty.hidden = !1, Xt.show(), pi(), S.undo.disabled = !0, S.redo.disabled = !0, S.version.textContent = "–", Rt(), pt(), ut();
}
function Ul() {
  return ie.size < nr ? !0 : (ge(u("home.tabLimit", { max: nr }), "error"), !1);
}
async function og(e) {
  try {
    return await mi(e), !0;
  } catch (t) {
    const n = t instanceof Ue ? ua(t) : String(t);
    return ge(u("home.createdClosed", { id: e, error: n }), "error"), Xt.refresh(), !1;
  }
}
async function rg(e, t) {
  try {
    await Promise.all([Ir.pause(e), lo.pause(e), Lc(e), ym()]);
    const n = await t();
    return Ir.forget(e), lo.forget(e), Xt.forget(e), xa.delete(e), n;
  } catch (n) {
    throw Dc(e), Ir.resume(e), lo.resume(e), n;
  }
}
function ag(e, t) {
  da("projects.renameTitle", "common.name", "projects.rename", (n) => {
    be("rename project", async () => {
      const o = await rg(e, () => Xv(e, n));
      ge(u("projects.renamed", { oldName: t ?? e, newName: n }));
      const r = ie.find(e);
      r && ie.rename(e, o.project) && (r.record.state.project = o.project, Mt === e && (Mt = o.project), Dc(o.project), xn()), await mi(), r && ie.active === r && (Xn.setCurrentProject(o.project), await $e()), Vt();
    });
  });
}
function Kl(e, t) {
  da("projects.duplicateTitle", "common.name", "projects.duplicate", (n) => {
    be("copy project", async () => {
      if (!Ul()) return;
      const o = await pv(e, n);
      await og(o.id) && ge(u("projects.duplicated", { name: t ?? e, newName: o.id }));
    });
  });
}
function sg(e, t) {
  const n = t && t !== e ? `${t} (${e})` : e, o = u("projects.deleteConfirm", { name: n });
  window.confirm(o) && be("delete project", async () => {
    await rg(e, () => eb(e)), await MC(e), ge(u("projects.deleted", { name: n })), await mi();
  });
}
S.renameProject.addEventListener("click", () => {
  const e = b.project;
  e && (Je.isOpen() && Je.close(), ag(e, b.document?.name ?? null));
});
S.duplicateProject.addEventListener("click", () => {
  const e = b.project;
  e && (Je.isOpen() && Je.close(), Kl(e, b.document?.name ?? null));
});
S.deleteProject.addEventListener("click", () => {
  const e = b.project;
  e && (Je.isOpen() && Je.close(), sg(e, b.document?.name ?? null));
});
function ws(e = An + 1) {
  return Es("", e, { sort: "modified" });
}
async function ig() {
  try {
    Xn.setPageSets(await xv());
  } catch (e) {
    console.error("could not read the page sets", e);
  }
}
async function mi(e, t = !1) {
  e && (S.search.value = "");
  const n = S.search.value.trim(), o = await (n ? Es(n) : ws());
  Gl(o.projects, n, o.unreadable), t || (ig(), e ? await ja(e) : await Xt.refresh(n ? void 0 : o));
}
function Gl(e, t, n = []) {
  dg = El({ projects: [...e], unreadable: [...n] }), t || (qm = e);
  for (const o of e) o.name && xa.set(o.id, o.name);
  Xn.setProjects(e, t, b.project, n);
}
let js = [], fn = [], gi = !1, Qa = 0, Ec = !1;
function cg(e, t) {
  if (e.name) return e.name;
  const n = Ic(e), o = n === "rect" ? "shapes.rectangle" : n === "ellipse" ? "shapes.ellipse" : n === "path" ? "shapes.path" : n === "line" ? "shapes.line" : e.type === "text" ? "toolbar.textButton" : "editor.layerGeneric";
  return `${u(o)} ${xe(t + 1)}`;
}
function Cu(e) {
  const t = /* @__PURE__ */ new Map();
  for (const [n, { layer: o }] of Oe(Re(e)).entries())
    t.set(o.id, cg(o, n));
  return t;
}
function jo() {
  const e = b.document, t = /* @__PURE__ */ new Map();
  function n(o) {
    const r = ie.find(o.project)?.record.state.document;
    if (!(!r || r.id !== o.documentId))
      return t.has(r) || t.set(r, Cu(r)), t.get(r);
  }
  fv({
    agents: js,
    polling: gi,
    workspace: Yw(fn, xa, e ? void 0 : n),
    project: e && b.project ? Xw(fn, b.project, e.id, wo, Cu(e)) : []
  });
}
function Nc(e) {
  js = e, Yi(e.length);
}
async function ku(e) {
  return b.project !== e.project && await ja(e.project), b.project !== e.project ? !1 : !b.document || b.document.id !== e.documentId ? (ge(u("activity.layerMissing"), "error"), !1) : !0;
}
function lg(e) {
  const t = b.document && qv(b.document, e);
  if (!t) {
    ge(u("activity.layerMissing"), "error");
    return;
  }
  b.selection = [e], pt(), ut(), Rt(), Ft() && ln(!1), an();
  const n = ga(), o = ha();
  b.pan = {
    x: (S.stageViewport.clientWidth + o.left - o.right) / 2 - (t.x + t.width / 2) * n,
    y: (S.stageViewport.clientHeight + o.top - o.bottom) / 2 - (t.y + t.height / 2) * n
  }, _l(b.pan), Sn(), S.canvas.focus({ preventScroll: !0 });
}
ev({
  open() {
    if (!b.project) {
      Wv();
      return;
    }
    Ft() && sn(), ln(!0), Qn("activity"), document.getElementById("activity-tab")?.focus();
  },
  focus(e) {
    be("focus layer", async () => {
      !e.canFocus || !e.layerId || !await ku(e) || lg(e.layerId);
    });
  },
  undo(e) {
    be("undo agent step", async () => {
      if (!(!e.canUndo || !await ku(e))) {
        try {
          const t = await tp(e.project, {
            agentTransaction: e.transaction,
            expectedVersion: e.version
          });
          ge(u("status.undoDone", { version: t.version }));
        } catch (t) {
          if (t instanceof Ue && (t.code === "agentStepChanged" || t.code === "versionConflict")) {
            await $e(), Yl(), ge(u("activity.agentStepChanged"), "error");
            return;
          }
          throw t;
        }
        await $e();
      }
    });
  }
});
async function Yl() {
  const e = ++Qa, t = fn, n = js;
  try {
    const o = await Uv();
    if (e !== Qa || o.type !== "snapshot") return;
    n === js && Nc(o.agents);
    const r = fn;
    fn = Gw(o.activity, t, r);
    for (const { id: a, record: i } of ie.all) {
      const c = fn.find((l) => l.project === a && l.documentId === i.state.document?.id);
      c && !r.some((l) => l.transaction === c.transaction && l.project === a) && Fn(!1, { project: a, documentId: c.documentId, edit: c });
    }
    jo();
  } catch {
    e === Qa && gi && ug();
  }
}
function WC(e) {
  switch (e.type) {
    case "agents":
      Nc(e.agents), Jv(e.agents);
      return;
    case "snapshot":
      Qa++, Nc(e.agents), fn = e.activity.slice().reverse(), Fn(Ec), Ec = !0;
      break;
    case "project": {
      const t = e.activity;
      fn = Kw(fn, t);
      const n = b.project === t.project && Hn();
      if (Fn(!1, { project: t.project, documentId: t.documentId, edit: t }), n) return;
      break;
    }
    case "assets":
      Fn(!1, e);
      break;
    case "workspace":
      if (b.project) {
        const t = b.project;
        pa(t).then((n) => {
          n && t === b.project && be("follow pages", $e);
        }).catch((n) => Jt("pages", n));
      }
      Yl(), Fn(!0);
      return;
  }
  jo();
}
let dg = "", Eu = !0;
async function ug() {
  if (Eu)
    try {
      const { count: e } = await Kv();
      (!Ec || gi) && Yi(e);
    } catch (e) {
      e instanceof Ue && e.code.startsWith("http4") && (Eu = !1, Yi(null));
    }
}
let hn = null;
function UC(e) {
  return e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || e instanceof HTMLElement && e.isContentEditable;
}
document.addEventListener("input", (e) => {
  e.target === S.search || e.target instanceof Node && S.canvasEmpty.contains(e.target) || UC(e.target) && (hn = e.target);
}, !0);
document.addEventListener("change", (e) => {
  e.target === hn && (hn = null);
}, !0);
document.addEventListener("focusout", (e) => {
  e.target === hn && (hn = null);
}, !0);
function KC() {
  return hn instanceof Node && !hn.isConnected && (hn = null), hn !== null;
}
function pg() {
  return document.visibilityState === "visible" && !tn.busy() && !qo.isOpen() && !document.querySelector("[data-scrubbing]") && !b.drag && !vt && !Pt && !b.editingText && !KC() && qr() && !document.body.classList.contains("stopped");
}
function Hn() {
  return !Qh && pg();
}
const kt = /* @__PURE__ */ new Map();
let Sa = !1, Pc = 0, Tc, Mc = !1, kr = 0;
function Fn(e, t) {
  if (qr()) {
    if (e)
      for (const { id: n, record: o } of ie.all) {
        const r = o.state.document;
        r && !kt.has(n) && kt.set(n, { project: n, documentId: r.id });
      }
    t && ie.has(t.project) && kt.set(t.project, t), (!t || t.project !== b.project) && (Sa = !0, Pc++), vi();
  }
}
function vi(e = 0) {
  Mc || document.visibilityState !== "visible" || !qr() || !Sa && !kt.size || (window.clearTimeout(Tc), !e && Hn() ? XC() : Tc = window.setTimeout(() => vi(), e || 100));
}
document.addEventListener("visibilitychange", () => {
  !b.project && document.visibilityState === "visible" ? Fn(!1) : vi();
});
async function GC(e) {
  const { project: t, documentId: n, edit: o } = e, r = ie.find(t), a = r?.record.state.document;
  if (!r || !a || n !== a.id) return;
  const i = r === ie.active, c = i ? wo : r.record.historySnapshot;
  if (o && o.transaction === c?.entries.at(-1)?.transaction && o.version === Pe(a)) return;
  const l = await yt.outcome(i ? "follow" : "follow tab", async () => {
    const d = await pr(t);
    if (ie.find(t) !== r || d.id !== n) return;
    if (!pg() || yt.size) {
      kt.get(t) === e && kt.set(t, { ...e });
      return;
    }
    const p = Pe(a) === Pe(d) && JSON.stringify(a) === JSON.stringify(d);
    if (r === ie.active)
      p ? gm() : Zn(d, !0), o?.actor.kind === "agent" && o.version === Pe(d) && iv([...o.created, ...o.changed], o.actor.detail ?? null, p ? a : d);
    else {
      if (p) return;
      const h = r.record;
      h.state.document = d, h.thumbnailRevision++;
      const m = new Set(Oe(Re(d)).map(({ layer: g }) => g.id));
      h.state.selection = h.state.selection.filter((g) => m.has(g)), h.historySnapshot = null, ie.markChanged(t), b.project || jo(), Vt();
    }
  }, { background: !0 });
  if (l.status === "refused") {
    const d = l.error;
    if (d instanceof Ue && d.code === "noSuchProject") {
      Sa = !0;
      return;
    }
    throw d;
  }
}
async function YC() {
  const e = Pc, t = S.search.value.trim(), n = await ws();
  if (!Hn()) return;
  if (Xt.refresh(n, !0), !S.projectMenu.parentElement.hasAttribute("data-open")) {
    const a = t ? await Es(t) : n;
    if (!Hn() || t !== S.search.value.trim()) return;
    El(a) !== dg && Gl(a.projects, t, a.unreadable);
  }
  let o = n.projects, r = An + 1;
  for (; o.length === r && ie.all.some((a) => !o.some((i) => i.id === a.id)); )
    if (r *= 2, o = (await ws(r)).projects, !Hn()) return;
  for (const { id: a, record: i } of ie.all) {
    const c = i.state.document, l = o.find((d) => d.id === a);
    c && l && l.documentId === c.id && l.version !== Pe(c) && !kt.has(a) && kt.set(a, { project: a, documentId: c.id });
  }
  e === Pc && (Sa = !1);
}
async function XC() {
  Mc = !0;
  try {
    const e = b.project && kt.get(b.project), t = [...kt.values()];
    e && t.sort((n, o) => +(o === e) - +(n === e));
    for (const n of t) {
      if (!Hn()) break;
      kt.get(n.project) === n && (await GC(n), kt.get(n.project) === n && Hn() && kt.delete(n.project));
    }
    Sa && Hn() && await YC(), kr = 0;
  } catch {
    kr = Math.min(5e3, kr ? kr * 2 : 300);
  } finally {
    Mc = !1, vi(kr);
  }
}
const JC = Jw({
  receive: WC,
  polling(e) {
    gi = e, jo();
  },
  poll() {
    document.visibilityState === "visible" && (Yl(), Fn(!1));
  }
});
S.shutdown.addEventListener("click", () => {
  window.confirm(u("projects.stopConfirm")) && be("stop", async () => {
    await Gv(), JC(), window.clearTimeout(Tc), S.shutdown.disabled = !0, document.body.classList.add("stopped"), ge(u("app.stopped"));
  });
});
be("start", async () => {
  const [e, t] = await Promise.all([IS, RS]), n = Cl(t).projects.length === 0 ? requestAnimationFrame(() => Xt.showLoading()) : null, o = await MS;
  n !== null && cancelAnimationFrame(n), S.shutdown.hidden = !e.canShutdown, Gr = L0(e.version), J("setting-version").textContent = e.version, J("setting-executable").textContent = e.executable ?? "—";
  const r = ig();
  ug(), lm();
  const a = "error" in o ? null : o;
  a && Gl(a.projects, "", a.unreadable);
  const i = await fj();
  await RC(a ? new Set(a.projects.map((c) => c.id)) : null, t, i?.view), i?.view.home && ie.active && await Ym(), ie.active || (Vt(), pi(), "error" in o ? Xt.showError(o.error) : Xt.show(o)), await Promise.all([r, HS]), i ? i.view.tabs.some((c) => ie.find(c.id)?.record.state.document?.id !== c.document) ? ge(u("updates.partial"), "error") : (Fh(), ge(
    u(i.rolledBack ? "updates.restored" : "updates.completed", { version: e.version }),
    i.rolledBack ? "error" : "info"
  )) : ge(u("status.ready", { version: e.version }));
});
