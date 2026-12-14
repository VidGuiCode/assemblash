import { m as bf, i as Bl, c as Qt, u as Ie, O as or, a as wf, g as oo, b as xf, d as Nu, A as vt, s as rv, v as Le, e as Qi, f as sv, h as ss, j as el, k as av, l as Sf, n as iv, o as Pu, p as lv, r as cv, q as uv, C as Cf, t as dv, w as Vl, x as fv, y as pv, z as So, B as Ge, D as $e, E as Vr, F as Ys, G as mv, H as hv, I as Tu, J as gv, K as vv, L as jf, M as tl, N as ha, P as yv, Q as bv, R as wv, S as xv, T as Sv, U as Cv, V as jv, W as kv, X as Hl, Y as Ev, Z as Rv, _ as Nv, $ as Pv, a0 as Tv, a1 as Mv, a2 as Av, a3 as Iv, a4 as Dv, a5 as Lv, a6 as Ov, a7 as kf, a8 as $v, a9 as _v, aa as Mu, ab as vr, ac as ql, ad as Ef, ae as Wl, af as Fv, ag as zv, ah as Bv, ai as Vv, aj as Hv, ak as Hr, al as Rf, am as Nf, an as Ul, ao as Pf, ap as qv, aq as Wv, ar as Uv, as as Kv, at as Gv, au as Yv, av as Xv, aw as Jv, ax as Zv, ay as ro, az as Qv, aA as ey, aB as ty, aC as ny, aD as oy, aE as ry, aF as sy, aG as ay, aH as Au, aI as iy, aJ as ly, aK as Tf, aL as cy, aM as uy, aN as dy, aO as Iu, aP as Du, aQ as fy, aR as py, aS as my } from "./chunk-main.js";
import { y as Xs, r as p, z as hy, C as Gn, q as rr, t as cn, R as On, M as gy, D as vy, f as ce, u as X, v as Kl, w as gn, E as Gl, j as l, B as oe, F as Mf, a as Ne, c as _e, n as Ae, x as sr, d as dn, b as yr, H as Af, l as bt, I as Pt, P as ho, p as ga, J as If, K as yy, N as by, O as wy, Q as Yl, S as Xl, U as Ft, V as so, g as ot, h as qe, W as Js, X as No, Y as br, e as Df, Z as xy, A as Hn, _ as Os, L as Sy, m as Ke, i as Fe, T as ie, k as le, G as Pe, $ as Cy, a0 as Jl } from "./chunk-mantine-root.js";
import { a as We, u as St, C as va, I as At, b as jy, d as ky, c as It, r as Lu, T as Ou, S as xe } from "./chunk-Title.js";
import { t as y, formatNumber as Ce, formatCount as Nt, getLocale as ya, setLocale as Ey } from "./i18n.js";
function Zs(e, t) {
  return (n) => {
    if (typeof n != "string" || n.trim().length === 0) throw new Error(t);
    return `${e}-${n}`;
  };
}
function ar(e, t) {
  let n = e;
  for (; (n = n.parentElement) && !n.matches(t); ) ;
  return n;
}
function $u(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].disabled) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].disabled) return o;
  }
  return e;
}
function _u(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].disabled) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].disabled) return o;
  }
  return e;
}
function Ry(e, t, n) {
  return ar(e, n) === ar(t, n);
}
function as({ parentSelector: e, siblingSelector: t, onKeyDown: n, loop: o = !0, activateOnFocus: r = !1, dir: s = "rtl", orientation: a }) {
  return (i) => {
    n?.(i);
    const c = Array.from(ar(i.currentTarget, e)?.querySelectorAll(t) || []).filter((g) => Ry(i.currentTarget, g, e)), u = c.findIndex((g) => i.currentTarget === g), f = _u(u, c, o), m = $u(u, c, o), d = s === "rtl" ? m : f, h = s === "rtl" ? f : m;
    switch (i.key) {
      case "ArrowRight":
        a === "horizontal" && (i.stopPropagation(), i.preventDefault(), c[d].focus(), r && c[d].click());
        break;
      case "ArrowLeft":
        a === "horizontal" && (i.stopPropagation(), i.preventDefault(), c[h].focus(), r && c[h].click());
        break;
      case "ArrowUp":
        a === "vertical" && (i.stopPropagation(), i.preventDefault(), c[m].focus(), r && c[m].click());
        break;
      case "ArrowDown":
        a === "vertical" && (i.stopPropagation(), i.preventDefault(), c[f].focus(), r && c[f].click());
        break;
      case "Home":
        i.stopPropagation(), i.preventDefault(), c[_u(-1, c, !1)]?.focus();
        break;
      case "End":
        i.stopPropagation(), i.preventDefault(), c[$u(c.length, c, !1)]?.focus();
    }
  };
}
const Qs = () => {
};
function Ny(e, t = { active: !0 }) {
  return typeof e != "function" || !t.active ? t.onKeyDown || Qs : (n) => {
    n.key === "Escape" && (e(n), t.onTrigger?.());
  };
}
function Ve(e, t) {
  return (n) => {
    e?.(n), t?.(n);
  };
}
function Py(e, t) {
  return e in t ? Xs(t[e]) : Xs(e);
}
function Ty(e, t) {
  const n = e.map((o) => ({
    value: o,
    px: Py(o, t)
  }));
  return n.sort((o, r) => o.px - r.px), n;
}
function Go(e) {
  return typeof e == "object" && e !== null ? "base" in e ? e.base : void 0 : e;
}
function My(e, t, n) {
  return n ? Array.from(ar(n, t)?.querySelectorAll(e) || []).findIndex((o) => o === n) : null;
}
function qn(e, t, n) {
  return t === void 0 && n === void 0 ? e : t !== void 0 && n === void 0 ? Math.max(e, t) : Math.min(t === void 0 && n !== void 0 ? e : Math.max(e, t), n);
}
function Ay(e, t) {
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
function Uo(e) {
  const t = p.useRef(e);
  return p.useEffect(() => {
    t.current = e;
  }), p.useMemo(() => ((...n) => t.current?.(...n)), []);
}
function ba(e, t) {
  const { delay: n, flushOnUnmount: o, leading: r, maxWait: s } = typeof t == "number" ? {
    delay: t,
    flushOnUnmount: !1,
    leading: !1,
    maxWait: void 0
  } : t, a = Uo(e), i = p.useRef(0), c = p.useRef(0), u = p.useRef(null), f = p.useMemo(() => {
    const m = Object.assign((...d) => {
      window.clearTimeout(i.current), u.current = d;
      const h = m._isFirstCall;
      m._isFirstCall = !1;
      function g() {
        window.clearTimeout(i.current), window.clearTimeout(c.current), i.current = 0, c.current = 0, m._isFirstCall = !0, m._hasPendingCallback = !1;
      }
      function v() {
        s !== void 0 && c.current === 0 && (c.current = window.setTimeout(() => {
          if (i.current !== 0) {
            const j = u.current;
            g(), a(...j);
          }
        }, s));
      }
      if (r && h) {
        a(...d);
        const j = () => {
          g();
        }, S = () => {
          i.current !== 0 && (g(), a(...d));
        }, C = () => {
          g();
        };
        m.flush = S, m.cancel = C, i.current = window.setTimeout(j, n), v();
        return;
      }
      if (r && !h) {
        m._hasPendingCallback = !0;
        const j = () => {
          i.current !== 0 && (g(), a(...d));
        }, S = () => {
          g();
        };
        m.flush = j, m.cancel = S;
        const C = () => {
          g();
        };
        i.current = window.setTimeout(C, n), v();
        return;
      }
      m._hasPendingCallback = !0;
      const b = () => {
        i.current !== 0 && (g(), a(...d));
      }, w = () => {
        g();
      };
      m.flush = b, m.cancel = w, i.current = window.setTimeout(b, n), v();
    }, {
      flush: () => {
      },
      cancel: () => {
      },
      isPending: () => m._hasPendingCallback,
      _isFirstCall: !0,
      _hasPendingCallback: !1
    });
    return m;
  }, [
    a,
    n,
    r,
    s
  ]);
  return p.useEffect(() => () => {
    o ? f.flush() : f.cancel();
  }, [f, o]), f;
}
const Iy = ["mousedown", "touchstart"];
function Lf(e, t, n, o = !0, r = !1) {
  const s = p.useRef(null), a = t || Iy, i = p.useEffectEvent((u) => {
    const { target: f } = u ?? {};
    if (!document.body.contains(f) && f?.tagName !== "HTML") return;
    const m = u.composedPath();
    Array.isArray(n) ? n.every((d) => !!d && !m.includes(d)) && e(u) : s.current && !m.includes(s.current) && e(u);
  }), c = a.join(",");
  return p.useEffect(() => {
    if (!o) return;
    const u = c.split(",");
    return u.forEach((f) => document.addEventListener(f, i, r)), () => {
      u.forEach((f) => document.removeEventListener(f, i, r));
    };
  }, [
    c,
    o,
    r
  ]), s;
}
function Dy(e, t) {
  return hy("(prefers-color-scheme: dark)", e === "dark", t) ? "dark" : "light";
}
function Of({ opened: e, shouldReturnFocus: t = !0 }) {
  const n = p.useRef(null), o = () => {
    n.current && "focus" in n.current && typeof n.current.focus == "function" && n.current?.focus({ preventScroll: !0 });
  };
  return Gn(() => {
    let r = -1;
    const s = (a) => {
      a.key === "Tab" && window.clearTimeout(r);
    };
    if (document.addEventListener("keydown", s), e) n.current = document.activeElement;
    else if (t) {
      const a = document.activeElement;
      r = window.setTimeout(() => {
        const i = document.activeElement;
        (i === null || i === document.body || i === a) && o();
      }, 10);
    }
    return () => {
      window.clearTimeout(r), document.removeEventListener("keydown", s);
    };
  }, [e, t]), o;
}
const Ly = /input|select|textarea|button|object/, $f = "a, input, select, textarea, button, object, [tabindex]";
function Oy(e) {
  return e.style.display === "none";
}
function $y(e) {
  if (e.getAttribute("aria-hidden") || e.getAttribute("hidden") || e.getAttribute("type") === "hidden") return !1;
  let t = e;
  for (; t && !(t === document.body || t.nodeType === 11); ) {
    if (Oy(t)) return !1;
    t = t.parentNode;
  }
  return !0;
}
function _f(e) {
  let t = e.getAttribute("tabindex");
  return t === null && (t = void 0), parseInt(t, 10);
}
function nl(e) {
  const t = e.nodeName.toLowerCase(), n = !Number.isNaN(_f(e));
  return (Ly.test(t) && !e.disabled || e instanceof HTMLAnchorElement && e.href || n) && $y(e);
}
function Ff(e) {
  const t = _f(e);
  return (Number.isNaN(t) || t >= 0) && nl(e);
}
function _y(e) {
  return Array.from(e.querySelectorAll($f)).filter(Ff);
}
function Fy(e, t) {
  const n = _y(e);
  if (!n.length) {
    t.preventDefault();
    return;
  }
  const o = n[t.shiftKey ? 0 : n.length - 1], r = e.getRootNode();
  let s = o === r.activeElement || e === r.activeElement;
  const a = r.activeElement;
  if (a.tagName === "INPUT" && a.getAttribute("type") === "radio" && (s = n.filter((c) => c.getAttribute("type") === "radio" && c.getAttribute("name") === a.getAttribute("name")).includes(o)), !s) return;
  t.preventDefault();
  const i = n[t.shiftKey ? n.length - 1 : 0];
  i && i.focus();
}
function zy(e = !0) {
  const t = p.useRef(null), n = (r) => {
    let s = r.querySelector("[data-autofocus]");
    if (!s) {
      const a = Array.from(r.querySelectorAll($f));
      s = a.find(Ff) || a.find(nl) || null, !s && nl(r) && (s = r);
    }
    s ? s.focus({ preventScroll: !0 }) : console.warn("[@mantine/hooks/use-focus-trap] Failed to find focusable element within provided node", r);
  }, o = p.useCallback((r) => {
    if (e) {
      if (r === null) {
        t.current = null;
        return;
      }
      t.current !== r && (setTimeout(() => {
        r.getRootNode() ? n(r) : console.warn("[@mantine/hooks/use-focus-trap] Ref node is not part of the dom", r);
      }), t.current = r);
    }
  }, [e]);
  return p.useEffect(() => {
    if (!e) return;
    t.current && setTimeout(() => {
      t.current && n(t.current);
    });
    const r = (s) => {
      s.key === "Tab" && t.current && Fy(t.current, s);
    };
    return document.addEventListener("keydown", r), () => document.removeEventListener("keydown", r);
  }, [e]), o;
}
const By = (e) => (e + 1) % 1e6;
function Vy() {
  const [, e] = p.useReducer(By, 0);
  return e;
}
function Hy(e, t, n) {
  const o = p.useEffectEvent(t);
  p.useEffect(() => (window.addEventListener(e, o, n), () => window.removeEventListener(e, o, n)), [e]);
}
function zf(e) {
  return {
    x: qn(e.x, 0, 1),
    y: qn(e.y, 0, 1)
  };
}
function Bf(e, t, n = "ltr") {
  const o = p.useRef(!1), r = p.useRef(!1), s = p.useRef(0), a = p.useRef(null), [i, c] = p.useState(!1);
  return p.useEffect(() => (o.current = !0, () => {
    a.current?.();
  }), []), {
    ref: p.useCallback((u) => {
      const f = ({ x: S, y: C }) => {
        cancelAnimationFrame(s.current), s.current = requestAnimationFrame(() => {
          if (o.current && u) {
            u.style.userSelect = "none";
            const E = u.getBoundingClientRect();
            if (E.width && E.height) {
              const T = qn((S - E.left) / E.width, 0, 1);
              e({
                x: n === "ltr" ? T : 1 - T,
                y: qn((C - E.top) / E.height, 0, 1)
              });
            }
          }
        });
      }, m = () => {
        document.addEventListener("mousemove", b), document.addEventListener("mouseup", g), document.addEventListener("touchmove", j, { passive: !1 }), document.addEventListener("touchend", g);
      }, d = () => {
        document.removeEventListener("mousemove", b), document.removeEventListener("mouseup", g), document.removeEventListener("touchmove", j), document.removeEventListener("touchend", g);
      }, h = () => {
        !r.current && o.current && (r.current = !0, typeof t?.onScrubStart == "function" && t.onScrubStart(), c(!0), m());
      }, g = () => {
        r.current && o.current && (r.current = !1, c(!1), d(), setTimeout(() => {
          typeof t?.onScrubEnd == "function" && t.onScrubEnd();
        }, 0));
      }, v = (S) => {
        h(), S.preventDefault(), b(S);
      }, b = (S) => f({
        x: S.clientX,
        y: S.clientY
      }), w = (S) => {
        S.cancelable && S.preventDefault(), h(), j(S);
      }, j = (S) => {
        S.cancelable && S.preventDefault(), f({
          x: S.changedTouches[0].clientX,
          y: S.changedTouches[0].clientY
        });
      };
      return u?.addEventListener("mousedown", v), u?.addEventListener("touchstart", w, { passive: !1 }), a.current = () => {
        d(), cancelAnimationFrame(s.current);
      }, () => {
        u && (u.removeEventListener("mousedown", v), u.removeEventListener("touchstart", w));
      };
    }, [n, e]),
    active: i
  };
}
function qy(e, t) {
  if (!e || !t) return !1;
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n += 1) if (!Ay(e[n], t[n])) return !1;
  return !0;
}
function Wy(e) {
  const t = p.useRef([]), n = p.useRef(0);
  return qy(t.current, e) || (t.current = e, n.current += 1), [n.current];
}
function Fu(e, t) {
  p.useEffect(e, Wy(t));
}
function Uy(e, t, n = { autoInvoke: !1 }) {
  const o = p.useRef(null), r = Uo(e), s = p.useCallback((...i) => {
    o.current || (o.current = window.setTimeout(() => {
      r(...i), o.current = null;
    }, t));
  }, [t]), a = p.useCallback(() => {
    o.current && (window.clearTimeout(o.current), o.current = null);
  }, []);
  return p.useEffect(() => (n.autoInvoke && s(), a), [a, s]), {
    start: s,
    clear: a
  };
}
function Ky(e) {
  const t = p.useRef(void 0);
  return p.useEffect(() => {
    t.current = e;
  }, [e]), t.current;
}
function Gy() {
  const [e, t] = p.useState(!1);
  return rr(() => {
    t(typeof window < "u" && !Yy() && "EyeDropper" in window);
  }, []), {
    supported: e,
    open: p.useCallback((n = {}) => e ? new window.EyeDropper().open(n) : Promise.resolve(void 0), [e])
  };
}
function Yy() {
  return navigator.userAgent.includes("OPR");
}
function Xy(e, t, n) {
  const o = p.useRef(null);
  p.useEffect(() => {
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
function Jy() {
  const [e, t] = p.useState(!1);
  return p.useEffect(() => t(!0), []), e;
}
const Zy = ["mouse", "touch"], Qy = 10;
function eb(e, t = {}) {
  const { threshold: n = 400, events: o = Zy, cancelOnMove: r = !1, onStart: s, onFinish: a, onCancel: i } = t, c = p.useRef(!1), u = p.useRef(!1), f = p.useRef(-1), m = p.useRef(null);
  p.useEffect(() => () => window.clearTimeout(f.current), []);
  const d = o.join(",");
  return p.useMemo(() => {
    if (typeof e != "function") return {};
    const h = r !== !1, g = r === !0 ? Qy : r === !1 ? 0 : r, v = (S) => {
      !Bu(S) && !ol(S) || (s && s(S), m.current = zu(S), u.current = !0, f.current = window.setTimeout(() => {
        e(S), c.current = !0;
      }, n));
    }, b = (S) => {
      !Bu(S) && !ol(S) || (c.current ? a && a(S) : u.current && i && i(S), c.current = !1, u.current = !1, m.current = null, f.current !== -1 && (window.clearTimeout(f.current), f.current = -1));
    }, w = (S) => {
      if (!h || !u.current || c.current) return;
      const C = zu(S);
      if (!C || !m.current) return;
      const E = C.x - m.current.x, T = C.y - m.current.y;
      Math.sqrt(E * E + T * T) > g && b(S);
    }, j = {};
    return o.includes("mouse") && (j.onMouseDown = v, j.onMouseUp = b, j.onMouseLeave = b, h && (j.onMouseMove = w)), o.includes("touch") && (j.onTouchStart = v, j.onTouchEnd = b, j.onTouchCancel = b, h && (j.onTouchMove = w)), j;
  }, [
    e,
    n,
    i,
    a,
    s,
    r,
    d
  ]);
}
function zu(e) {
  if (ol(e)) {
    const t = e.touches[0] ?? e.changedTouches[0];
    return t ? {
      x: t.clientX,
      y: t.clientY
    } : null;
  }
  return {
    x: e.clientX,
    y: e.clientY
  };
}
function ol(e) {
  return window.TouchEvent ? e.nativeEvent instanceof TouchEvent : "touches" in e.nativeEvent;
}
function Bu(e) {
  return e.nativeEvent instanceof MouseEvent;
}
function tb(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function vi(e) {
  return e.current ? e.current.scrollHeight : "auto";
}
function ea(e) {
  return typeof e == "number" && e > 0;
}
function nb({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    height: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = p.useEffectEvent(() => o?.()), c = p.useEffectEvent(() => n?.()), u = p.useRef(null), [f, m] = p.useState(r ? {} : a), [d, h] = p.useState(r ? "entered" : "exited"), g = (S) => {
    cn.flushSync(() => m(S));
  }, v = (S) => {
    g((C) => ({
      ...C,
      ...S
    }));
  }, b = (S) => {
    const C = e ?? tb(S);
    return { transition: `height ${C}ms ${t}, opacity ${C}ms ${t}` };
  }, w = p.useRef(0);
  Gn(() => {
    w.current += 1;
    const S = w.current, C = () => w.current === S;
    e !== 0 && i(), r ? window.requestAnimationFrame(() => {
      !C() || !u.current || (cn.flushSync(() => h("entering")), v({
        willChange: "height",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!C() || !u.current) return;
        const E = vi(u);
        if (!ea(E)) {
          g({}), h("entered"), c();
          return;
        }
        v({
          ...b(E),
          height: E
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!C() || !u.current) return;
      cn.flushSync(() => h("exiting"));
      const E = vi(u);
      if (!ea(E)) {
        g(a), h("exited"), c();
        return;
      }
      v({
        ...b(E),
        willChange: "height",
        height: E
      }), window.requestAnimationFrame(() => {
        !C() || !u.current || v({
          height: 0,
          overflow: "hidden"
        });
      });
    });
  }, [r]);
  const j = (S) => {
    if (!(S.target !== u.current || S.propertyName !== "height"))
      if (r) {
        const C = vi(u);
        C === f.height ? g({}) : v({ height: C }), h("entered"), c();
      } else f.height === 0 && (g(a), h("exited"), c());
  };
  return {
    state: d,
    getCollapseProps: (S) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: bf(u, S?.ref),
      onTransitionEnd: j,
      style: {
        boxSizing: "border-box",
        ...S?.style,
        ...f
      }
    })
  };
}
function ob(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function yi(e) {
  return e.current ? e.current.scrollWidth : "auto";
}
function rb({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    width: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = p.useEffectEvent(() => o?.()), c = p.useEffectEvent(() => n?.()), u = p.useRef(null), [f, m] = p.useState(r ? {} : a), [d, h] = p.useState(r ? "entered" : "exited"), g = (S) => {
    cn.flushSync(() => m(S));
  }, v = (S) => {
    g((C) => ({
      ...C,
      ...S
    }));
  }, b = (S) => {
    const C = e ?? ob(S);
    return { transition: `width ${C}ms ${t}, opacity ${C}ms ${t}` };
  }, w = p.useRef(0);
  Gn(() => {
    w.current += 1;
    const S = w.current, C = () => w.current === S;
    e !== 0 && i(), r ? window.requestAnimationFrame(() => {
      !C() || !u.current || (cn.flushSync(() => h("entering")), v({
        willChange: "width",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!C() || !u.current) return;
        const E = yi(u);
        if (!ea(E)) {
          g({}), h("entered"), c();
          return;
        }
        v({
          ...b(E),
          width: E
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!C() || !u.current) return;
      cn.flushSync(() => h("exiting"));
      const E = yi(u);
      if (!ea(E)) {
        g(a), h("exited"), c();
        return;
      }
      v({
        ...b(E),
        willChange: "width",
        width: E
      }), window.requestAnimationFrame(() => {
        !C() || !u.current || v({
          width: 0,
          overflow: "hidden"
        });
      });
    });
  }, [r]);
  const j = (S) => {
    if (!(S.target !== u.current || S.propertyName !== "width"))
      if (r) {
        const C = yi(u);
        C === f.width ? g({}) : v({ width: C }), h("entered"), c();
      } else f.width === 0 && (g(a), h("exited"), c());
  };
  return {
    state: d,
    getCollapseProps: (S) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: bf(u, S?.ref),
      onTransitionEnd: j,
      style: {
        boxSizing: "border-box",
        ...S?.style,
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
function wa(e) {
  const t = On.version;
  return typeof On.version != "string" || t.startsWith("18.") ? e?.ref : e?.props?.ref;
}
function sb(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
function $s(e, t = document) {
  const n = t.querySelector(e);
  if (n) return n;
  const o = t.querySelectorAll("*");
  for (let r = 0; r < o.length; r += 1) {
    const s = o[r];
    if (s.shadowRoot) {
      const a = $s(e, s.shadowRoot);
      if (a) return a;
    }
  }
  return null;
}
function yn(e, t = document) {
  const n = [], o = t.querySelectorAll(e);
  n.push(...Array.from(o));
  const r = t.querySelectorAll("*");
  for (let s = 0; s < r.length; s += 1) {
    const a = r[s];
    if (a.shadowRoot) {
      const i = yn(e, a.shadowRoot);
      n.push(...i);
    }
  }
  return n;
}
function rn(e) {
  if (!e) return document;
  const t = e.getRootNode();
  return t instanceof ShadowRoot || t instanceof Document ? t : document;
}
function Nn(e) {
  const t = p.Children.toArray(e);
  return t.length !== 1 || !Bl(t[0]) ? null : t[0];
}
function is(e, t) {
  return typeof e == "boolean" ? e : t.autoContrast;
}
function Vu(e) {
  const t = document.createElement("style");
  return t.setAttribute("data-mantine-styles", "inline"), t.innerHTML = "*, *::before, *::after {transition: none !important;}", t.setAttribute("data-mantine-disable-transition", "true"), e && t.setAttribute("nonce", e), document.head.appendChild(t), () => document.querySelectorAll("[data-mantine-disable-transition]").forEach((o) => o.remove());
}
function ab({ keepTransitions: e } = {}) {
  const t = p.useRef(Qs), n = p.useRef(-1), o = p.use(gy), r = vy(), s = p.useRef(r?.());
  if (!o) throw new Error("[@mantine/core] MantineProvider was not found in tree");
  const a = (m) => {
    o.setColorScheme(m), t.current = e ? () => {
    } : Vu(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, i = () => {
    o.clearColorScheme(), t.current = e ? () => {
    } : Vu(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, c = Dy("light", { getInitialValueInEffect: !1 }), u = o.colorScheme === "auto" ? c : o.colorScheme, f = p.useCallback(() => a(u === "light" ? "dark" : "light"), [a, u]);
  return p.useEffect(() => () => {
    t.current?.(), window.clearTimeout(n.current);
  }, []), {
    colorScheme: o.colorScheme,
    setColorScheme: a,
    clearColorScheme: i,
    toggleColorScheme: f
  };
}
function ta(e, t) {
  return Array.isArray(e) ? [...e].reduce((n, o) => ({
    ...n,
    ...ta(o, t)
  }), {}) : typeof e == "function" ? e(t) : e ?? {};
}
const ib = p.createContext({
  dir: "ltr",
  toggleDirection: () => {
  },
  setDirection: () => {
  }
});
function en() {
  return p.use(ib);
}
const lb = {
  transitionDuration: 200,
  transitionTimingFunction: "ease",
  animateOpacity: !0,
  orientation: "vertical",
  keepMounted: !0,
  keepMountedMode: "activity"
}, qf = ce((e) => {
  const { children: t, expanded: n, transitionDuration: o, transitionTimingFunction: r, style: s, onTransitionEnd: a, onTransitionStart: i, animateOpacity: c, keepMounted: u, keepMountedMode: f, ref: m, orientation: d, ...h } = X("Collapse", lb, e), g = Kl(), v = gn(), b = Gl(), w = v.respectReducedMotion && b ? 0 : o, j = (d === "horizontal" ? rb : nb)({
    expanded: n,
    transitionDuration: w,
    transitionTimingFunction: r,
    onTransitionEnd: a,
    onTransitionStart: i,
    keepMounted: !1
  });
  if (w === 0)
    return u === !0 && (f === "display-none" || g !== "test") ? f === "display-none" ? /* @__PURE__ */ l.jsx(oe, {
      ...h,
      style: {
        ...ta(s, v),
        ...n ? {} : { display: "none" }
      },
      ref: m,
      children: t
    }) : /* @__PURE__ */ l.jsx(p.Activity, {
      mode: n ? "visible" : "hidden",
      children: /* @__PURE__ */ l.jsx(oe, {
        ...h,
        style: s,
        ref: m,
        children: t
      })
    }) : n ? /* @__PURE__ */ l.jsx(oe, {
      ...h,
      style: s,
      ref: m,
      children: t
    }) : null;
  const S = j.state === "exited";
  let C;
  return u === !1 ? C = S ? null : t : u === !0 ? C = f === "display-none" ? t : /* @__PURE__ */ l.jsx(p.Activity, {
    mode: S ? "hidden" : "visible",
    children: t
  }) : C = t, /* @__PURE__ */ l.jsx(oe, {
    ...h,
    ...j.getCollapseProps({
      style: {
        opacity: n || !c ? 1 : 0,
        transition: c ? `opacity ${w}ms ${r}` : "none",
        ...ta(s, v),
        ...u && f === "display-none" && S ? { display: "none" } : {}
      },
      ref: m
    }),
    children: C
  });
});
qf.displayName = "@mantine/core/Collapse";
const [cb, Bt] = Qt("ScrollArea.Root component was not found in tree");
function Yn(e, t) {
  const n = p.useEffectEvent(t);
  rr(() => {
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
function ub(e) {
  const { style: t, ...n } = e, o = Bt(), [r, s] = p.useState(0), [a, i] = p.useState(0), c = !!(r && a);
  return Yn(o.scrollbarX, () => {
    const u = o.scrollbarX?.offsetHeight || 0;
    o.onCornerHeightChange(u), i(u);
  }), Yn(o.scrollbarY, () => {
    const u = o.scrollbarY?.offsetWidth || 0;
    o.onCornerWidthChange(u), s(u);
  }), c ? /* @__PURE__ */ l.jsx("div", {
    ...n,
    style: {
      ...t,
      width: r,
      height: a
    }
  }) : null;
}
function db(e) {
  const t = Bt(), n = !!(t.scrollbarX && t.scrollbarY);
  return t.type !== "scroll" && n ? /* @__PURE__ */ l.jsx(ub, { ...e }) : null;
}
const fb = {
  scrollHideDelay: 1e3,
  type: "hover"
};
function Wf(e) {
  const { type: t, scrollHideDelay: n, scrollbars: o, getStyles: r, ref: s, ...a } = X("ScrollAreaRoot", fb, e), [i, c] = p.useState(null), [u, f] = p.useState(null), [m, d] = p.useState(null), [h, g] = p.useState(null), [v, b] = p.useState(null), [w, j] = p.useState(0), [S, C] = p.useState(0), [E, T] = p.useState(!1), [D, x] = p.useState(!1), M = Ie(s, c);
  return /* @__PURE__ */ l.jsx(cb, {
    value: {
      type: t,
      scrollHideDelay: n,
      scrollArea: i,
      viewport: u,
      onViewportChange: f,
      content: m,
      onContentChange: d,
      scrollbarX: h,
      onScrollbarXChange: g,
      scrollbarXEnabled: E,
      onScrollbarXEnabledChange: T,
      scrollbarY: v,
      onScrollbarYChange: b,
      scrollbarYEnabled: D,
      onScrollbarYEnabledChange: x,
      onCornerWidthChange: j,
      onCornerHeightChange: C,
      getStyles: r
    },
    children: /* @__PURE__ */ l.jsx(oe, {
      ...a,
      ref: M,
      __vars: {
        "--sa-corner-width": o !== "xy" ? "0px" : `${w}px`,
        "--sa-corner-height": o !== "xy" ? "0px" : `${S}px`
      }
    })
  });
}
Wf.displayName = "@mantine/core/ScrollAreaRoot";
function Uf(e, t) {
  const n = e / t;
  return Number.isNaN(n) ? 0 : n;
}
function xa(e) {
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
function pb(e, [t, n]) {
  return Math.min(n, Math.max(t, e));
}
function Hu(e, t, n = "ltr") {
  const o = xa(t), r = t.scrollbar.paddingStart + t.scrollbar.paddingEnd, s = t.scrollbar.size - r, a = t.content - t.viewport, i = s - o, c = pb(e, n === "ltr" ? [0, a] : [a * -1, 0]);
  return Kf([0, a], [0, i])(c);
}
function mb(e, t, n, o = "ltr") {
  const r = xa(n), s = r / 2, a = t || s, i = r - a, c = n.scrollbar.paddingStart + a, u = n.scrollbar.size - n.scrollbar.paddingEnd - i, f = n.content - n.viewport, m = o === "ltr" ? [0, f] : [f * -1, 0];
  return Kf([c, u], m)(e);
}
function Gf(e, t) {
  return e > 0 && e < t;
}
function zn(e) {
  return e ? parseInt(e, 10) : 0;
}
function go(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return (o) => {
    e?.(o), (n === !1 || !o.defaultPrevented) && t?.(o);
  };
}
const [hb, Yf] = Qt("ScrollAreaScrollbar was not found in tree");
function Xf(e) {
  const { sizes: t, hasThumb: n, onThumbChange: o, onThumbPointerUp: r, onThumbPointerDown: s, onThumbPositionChange: a, onDragScroll: i, onWheelScroll: c, onResize: u, ref: f, ...m } = e, d = Bt(), [h, g] = p.useState(null), v = Ie(f, g), b = p.useRef(null), w = p.useRef(""), { viewport: j } = d, S = t.content - t.viewport, C = p.useEffectEvent(c), E = Uo(a), T = ba(u, 10), D = (x) => {
    if (b.current) {
      const M = x.clientX - b.current.left, O = x.clientY - b.current.top;
      i({
        x: M,
        y: O
      });
    }
  };
  return p.useEffect(() => {
    const x = (M) => {
      const O = M.target;
      h?.contains(O) && C(M, S);
    };
    return document.addEventListener("wheel", x, { passive: !1 }), () => document.removeEventListener("wheel", x, { passive: !1 });
  }, [
    j,
    h,
    S
  ]), p.useEffect(E, [t, E]), Yn(h, T), Yn(d.content, T), /* @__PURE__ */ l.jsx(hb, {
    value: {
      scrollbar: h,
      hasThumb: n,
      onThumbChange: Uo(o),
      onThumbPointerUp: Uo(r),
      onThumbPositionChange: E,
      onThumbPointerDown: Uo(s)
    },
    children: /* @__PURE__ */ l.jsx("div", {
      ...m,
      ref: v,
      "data-mantine-scrollbar": !0,
      style: {
        position: "absolute",
        ...m.style
      },
      onPointerDown: go(e.onPointerDown, (x) => {
        x.preventDefault(), x.button === 0 && (x.target.setPointerCapture(x.pointerId), b.current = h.getBoundingClientRect(), w.current = document.body.style.webkitUserSelect, document.body.style.webkitUserSelect = "none", D(x));
      }),
      onPointerMove: go(e.onPointerMove, D),
      onPointerUp: go(e.onPointerUp, (x) => {
        const M = x.target;
        M.hasPointerCapture(x.pointerId) && (x.preventDefault(), M.releasePointerCapture(x.pointerId));
      }),
      onLostPointerCapture: () => {
        document.body.style.webkitUserSelect = w.current, b.current = null;
      }
    })
  });
}
const Jf = (e) => {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = Bt(), [i, c] = p.useState(), u = p.useRef(null), f = Ie(r, u, a.onScrollbarXChange);
  return p.useEffect(() => {
    u.current && c(getComputedStyle(u.current));
  }, [u]), /* @__PURE__ */ l.jsx(Xf, {
    "data-orientation": "horizontal",
    ...s,
    ref: f,
    sizes: t,
    style: {
      ...o,
      "--sa-thumb-width": `${xa(t)}px`
    },
    onThumbPointerDown: (m) => e.onThumbPointerDown(m.x),
    onDragScroll: (m) => e.onDragScroll(m.x),
    onWheelScroll: (m, d) => {
      if (a.viewport) {
        const h = a.viewport.scrollLeft + m.deltaX;
        e.onWheelScroll(h), Gf(h, d) && m.preventDefault();
      }
    },
    onResize: () => {
      u.current && a.viewport && i && n({
        content: a.viewport.scrollWidth,
        viewport: a.viewport.offsetWidth,
        scrollbar: {
          size: u.current.clientWidth,
          paddingStart: zn(i.paddingLeft),
          paddingEnd: zn(i.paddingRight)
        }
      });
    }
  });
};
Jf.displayName = "@mantine/core/ScrollAreaScrollbarX";
function Zf(e) {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = Bt(), [i, c] = p.useState(), u = p.useRef(null), f = Ie(r, u, a.onScrollbarYChange);
  return p.useEffect(() => {
    u.current && c(window.getComputedStyle(u.current));
  }, []), /* @__PURE__ */ l.jsx(Xf, {
    ...s,
    "data-orientation": "vertical",
    ref: f,
    sizes: t,
    style: {
      "--sa-thumb-height": `${xa(t)}px`,
      ...o
    },
    onThumbPointerDown: (m) => e.onThumbPointerDown(m.y),
    onDragScroll: (m) => e.onDragScroll(m.y),
    onWheelScroll: (m, d) => {
      if (a.viewport) {
        const h = a.viewport.scrollTop + m.deltaY;
        e.onWheelScroll(h), Gf(h, d) && m.preventDefault();
      }
    },
    onResize: () => {
      u.current && a.viewport && i && n({
        content: a.viewport.scrollHeight,
        viewport: a.viewport.offsetHeight,
        scrollbar: {
          size: u.current.clientHeight,
          paddingStart: zn(i.paddingTop),
          paddingEnd: zn(i.paddingBottom)
        }
      });
    }
  });
}
Zf.displayName = "@mantine/core/ScrollAreaScrollbarY";
function Sa(e) {
  const { orientation: t = "vertical", ...n } = e, { dir: o } = en(), r = Bt(), s = p.useRef(null), a = p.useRef(0), [i, c] = p.useState({
    content: 0,
    viewport: 0,
    scrollbar: {
      size: 0,
      paddingStart: 0,
      paddingEnd: 0
    }
  }), u = Uf(i.viewport, i.content), f = {
    ...n,
    sizes: i,
    onSizesChange: c,
    hasThumb: u > 0 && u < 1,
    onThumbChange: (d) => {
      s.current = d;
    },
    onThumbPointerUp: () => {
      a.current = 0;
    },
    onThumbPointerDown: (d) => {
      a.current = d;
    }
  }, m = (d, h) => mb(d, a.current, i, h);
  return t === "horizontal" ? /* @__PURE__ */ l.jsx(Jf, {
    ...f,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const d = r.viewport.scrollLeft, h = Hu(d, i, o);
        s.current.style.transform = `translate3d(${h}px, 0, 0)`;
      }
    },
    onWheelScroll: (d) => {
      r.viewport && (r.viewport.scrollLeft = d);
    },
    onDragScroll: (d) => {
      r.viewport && (r.viewport.scrollLeft = m(d, o));
    }
  }) : t === "vertical" ? /* @__PURE__ */ l.jsx(Zf, {
    ...f,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const d = r.viewport.scrollTop, h = Hu(d, i);
        i.scrollbar.size === 0 ? s.current.style.setProperty("--thumb-opacity", "0") : s.current.style.setProperty("--thumb-opacity", "1"), s.current.style.transform = `translate3d(0, ${h}px, 0)`;
      }
    },
    onWheelScroll: (d) => {
      r.viewport && (r.viewport.scrollTop = d);
    },
    onDragScroll: (d) => {
      r.viewport && (r.viewport.scrollTop = m(d));
    }
  }) : null;
}
Sa.displayName = "@mantine/core/ScrollAreaScrollbarVisible";
function Zl(e) {
  const t = Bt(), { forceMount: n, ...o } = e, [r, s] = p.useState(!1), a = e.orientation === "horizontal", i = ba(() => {
    if (t.viewport) {
      const c = t.viewport.offsetWidth < t.viewport.scrollWidth, u = t.viewport.offsetHeight < t.viewport.scrollHeight;
      s(a ? c : u);
    }
  }, 10);
  return Yn(t.viewport, i), Yn(t.content, i), n || r ? /* @__PURE__ */ l.jsx(Sa, {
    "data-state": r ? "visible" : "hidden",
    ...o
  }) : null;
}
Zl.displayName = "@mantine/core/ScrollAreaScrollbarAuto";
function Qf(e) {
  const { forceMount: t, ...n } = e, o = Bt(), [r, s] = p.useState(!1);
  return p.useEffect(() => {
    const { scrollArea: a } = o;
    let i = 0;
    if (a) {
      const c = () => {
        window.clearTimeout(i), s(!0);
      }, u = () => {
        i = window.setTimeout(() => s(!1), o.scrollHideDelay);
      };
      return a.addEventListener("pointerenter", c), a.addEventListener("pointerleave", u), () => {
        window.clearTimeout(i), a.removeEventListener("pointerenter", c), a.removeEventListener("pointerleave", u);
      };
    }
  }, [o.scrollArea, o.scrollHideDelay]), t || r ? /* @__PURE__ */ l.jsx(Zl, {
    "data-state": r ? "visible" : "hidden",
    ...n
  }) : null;
}
Qf.displayName = "@mantine/core/ScrollAreaScrollbarHover";
function gb(e) {
  const { forceMount: t, ...n } = e, o = Bt(), r = e.orientation === "horizontal", [s, a] = p.useState("hidden"), i = ba(() => a("idle"), 100);
  return p.useEffect(() => {
    if (s === "idle") {
      const c = window.setTimeout(() => a("hidden"), o.scrollHideDelay);
      return () => window.clearTimeout(c);
    }
  }, [s, o.scrollHideDelay]), p.useEffect(() => {
    const { viewport: c } = o, u = r ? "scrollLeft" : "scrollTop";
    if (c) {
      let f = c[u];
      const m = () => {
        const d = c[u];
        f !== d && (a("scrolling"), i()), f = d;
      };
      return c.addEventListener("scroll", m), () => c.removeEventListener("scroll", m);
    }
  }, [
    o.viewport,
    r,
    i
  ]), t || s !== "hidden" ? /* @__PURE__ */ l.jsx(Sa, {
    "data-state": s === "hidden" ? "hidden" : "visible",
    ...n,
    onPointerEnter: go(e.onPointerEnter, () => a("interacting")),
    onPointerLeave: go(e.onPointerLeave, () => a("idle"))
  }) : null;
}
function rl(e) {
  const { forceMount: t, ...n } = e, o = Bt(), { onScrollbarXEnabledChange: r, onScrollbarYEnabledChange: s } = o, a = e.orientation === "horizontal";
  return p.useEffect(() => (a ? r(!0) : s(!0), () => {
    a ? r(!1) : s(!1);
  }), [
    a,
    r,
    s
  ]), o.type === "hover" ? /* @__PURE__ */ l.jsx(Qf, {
    ...n,
    forceMount: t
  }) : o.type === "scroll" ? /* @__PURE__ */ l.jsx(gb, {
    ...n,
    forceMount: t
  }) : o.type === "auto" ? /* @__PURE__ */ l.jsx(Zl, {
    ...n,
    forceMount: t
  }) : o.type === "always" ? /* @__PURE__ */ l.jsx(Sa, { ...n }) : null;
}
rl.displayName = "@mantine/core/ScrollAreaScrollbar";
function vb(e, t = () => {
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
function ep(e) {
  const { style: t, ref: n, ...o } = e, r = Bt(), s = Yf(), { onThumbPositionChange: a } = s, i = Ie(n, s.onThumbChange), c = p.useRef(void 0), u = ba(() => {
    c.current && (c.current(), c.current = void 0);
  }, 100);
  return p.useEffect(() => {
    const { viewport: f } = r;
    if (f) {
      const m = () => {
        if (u(), !c.current) {
          const d = vb(f, a);
          c.current = d, a();
        }
      };
      return a(), f.addEventListener("scroll", m), () => f.removeEventListener("scroll", m);
    }
  }, [
    r.viewport,
    u,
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
    onPointerDownCapture: go(e.onPointerDownCapture, (f) => {
      const m = f.target.getBoundingClientRect(), d = f.clientX - m.left, h = f.clientY - m.top;
      s.onThumbPointerDown({
        x: d,
        y: h
      });
    }),
    onPointerUp: go(e.onPointerUp, s.onThumbPointerUp)
  });
}
ep.displayName = "@mantine/core/ScrollAreaThumb";
function sl(e) {
  const { forceMount: t, ...n } = e, o = Yf();
  return t || o.hasThumb ? /* @__PURE__ */ l.jsx(ep, { ...n }) : null;
}
sl.displayName = "@mantine/core/ScrollAreaThumb";
function tp({ children: e, style: t, ref: n, onWheel: o, ...r }) {
  const s = Bt(), a = Ie(n, s.onViewportChange), i = (c) => {
    if (o?.(c), s.scrollbarXEnabled && s.viewport && c.shiftKey) {
      const { scrollTop: u, scrollHeight: f, clientHeight: m, scrollWidth: d, clientWidth: h } = s.viewport, g = u < 1, v = u >= f - m - 1;
      d > h && (g || v) && c.stopPropagation();
    }
  };
  return /* @__PURE__ */ l.jsx(oe, {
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
tp.displayName = "@mantine/core/ScrollAreaViewport";
var Ql = {
  root: "m_d57069b5",
  content: "m_b1336c6",
  viewport: "m_c0783ff9",
  viewportInner: "m_f8f631dd",
  scrollbar: "m_c44ba933",
  thumb: "m_d8b5e363",
  corner: "m_21657268"
};
function Ca() {
  return typeof window < "u";
}
function wr(e) {
  return np(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function pt(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function Pn(e) {
  var t;
  return (t = (np(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function np(e) {
  return Ca() ? e instanceof Node || e instanceof pt(e).Node : !1;
}
function Be(e) {
  return Ca() ? e instanceof Element || e instanceof pt(e).Element : !1;
}
function tn(e) {
  return Ca() ? e instanceof HTMLElement || e instanceof pt(e).HTMLElement : !1;
}
function na(e) {
  return !Ca() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof pt(e).ShadowRoot;
}
function ja(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: o,
    display: r
  } = Jt(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + o + n) && r !== "inline" && r !== "contents";
}
function yb(e) {
  return /^(table|td|th)$/.test(wr(e));
}
function ka(e) {
  try {
    if (e.matches(":popover-open"))
      return !0;
  } catch {
  }
  try {
    return e.matches(":modal");
  } catch {
    return !1;
  }
}
const bb = /transform|translate|scale|rotate|perspective|filter/, wb = /paint|layout|strict|content/, lo = (e) => !!e && e !== "none";
let bi;
function ec(e) {
  const t = Be(e) ? Jt(e) : e;
  return lo(t.transform) || lo(t.translate) || lo(t.scale) || lo(t.rotate) || lo(t.perspective) || !Ea() && (lo(t.backdropFilter) || lo(t.filter)) || bb.test(t.willChange || "") || wb.test(t.contain || "");
}
function xb(e) {
  let t = Xn(e);
  for (; tn(t) && !Wn(t); ) {
    if (ec(t))
      return t;
    if (ka(t))
      return null;
    t = Xn(t);
  }
  return null;
}
function Ea() {
  return bi == null && (bi = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), bi;
}
function Wn(e) {
  return /^(html|body|#document)$/.test(wr(e));
}
function Jt(e) {
  return pt(e).getComputedStyle(e);
}
function Ra(e) {
  return Be(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function Xn(e) {
  if (wr(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    na(e) && e.host || // Fallback.
    Pn(e)
  );
  return na(t) ? t.host : t;
}
function op(e) {
  const t = Xn(e);
  return Wn(t) ? (e.ownerDocument || e).body : tn(t) && ja(t) ? t : op(t);
}
function Sn(e, t, n) {
  var o;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const r = op(e), s = r === ((o = e.ownerDocument) == null ? void 0 : o.body), a = pt(r);
  if (s) {
    const i = al(a);
    return t.concat(a, a.visualViewport || [], ja(r) ? r : [], i && n ? Sn(i) : []);
  } else
    return t.concat(r, Sn(r, [], n));
}
function al(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
const Sb = ["top", "right", "bottom", "left"], Zt = Math.min, $t = Math.max, oa = Math.round, Rs = Math.floor, Cn = (e) => ({
  x: e,
  y: e
}), Cb = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function rp(e, t, n) {
  return $t(e, Zt(t, n));
}
function fn(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function pn(e) {
  return e.split("-")[0];
}
function xr(e) {
  return e.split("-")[1];
}
function tc(e) {
  return e === "x" ? "y" : "x";
}
function nc(e) {
  return e === "y" ? "height" : "width";
}
function Ut(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function oc(e) {
  return tc(Ut(e));
}
function jb(e, t, n) {
  n === void 0 && (n = !1);
  const o = xr(e), r = oc(e), s = nc(r);
  let a = r === "x" ? o === (n ? "end" : "start") ? "right" : "left" : o === "start" ? "bottom" : "top";
  return t.reference[s] > t.floating[s] && (a = ra(a)), [a, ra(a)];
}
function kb(e) {
  const t = ra(e);
  return [il(e), t, il(t)];
}
function il(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
const qu = ["left", "right"], Wu = ["right", "left"], Eb = ["top", "bottom"], Rb = ["bottom", "top"];
function Nb(e, t, n) {
  switch (e) {
    case "top":
    case "bottom":
      return n ? t ? Wu : qu : t ? qu : Wu;
    case "left":
    case "right":
      return t ? Eb : Rb;
    default:
      return [];
  }
}
function Pb(e, t, n, o) {
  const r = xr(e);
  let s = Nb(pn(e), n === "start", o);
  return r && (s = s.map((a) => a + "-" + r), t && (s = s.concat(s.map(il)))), s;
}
function ra(e) {
  const t = pn(e);
  return Cb[t] + e.slice(t.length);
}
function Tb(e) {
  var t, n, o, r;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (n = e.right) != null ? n : 0,
    bottom: (o = e.bottom) != null ? o : 0,
    left: (r = e.left) != null ? r : 0
  };
}
function rc(e) {
  return typeof e != "number" ? Tb(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function Un(e) {
  const {
    x: t,
    y: n,
    width: o,
    height: r
  } = e;
  return {
    width: o,
    height: r,
    top: n,
    left: t,
    right: t + o,
    bottom: n + r,
    x: t,
    y: n
  };
}
function Mb() {
  const e = navigator.userAgentData;
  return e != null && e.platform ? e.platform : navigator.platform;
}
function Ab() {
  const e = navigator.userAgentData;
  return e && Array.isArray(e.brands) ? e.brands.map((t) => {
    let {
      brand: n,
      version: o
    } = t;
    return n + "/" + o;
  }).join(" ") : navigator.userAgent;
}
function Ib() {
  return /apple/i.test(navigator.vendor);
}
function Db() {
  return Mb().toLowerCase().startsWith("mac") && !navigator.maxTouchPoints;
}
function Lb() {
  return Ab().includes("jsdom/");
}
const Uu = "data-floating-ui-focusable", Ob = "input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])";
function Ku(e) {
  let t = e.activeElement;
  for (; ((n = t) == null || (n = n.shadowRoot) == null ? void 0 : n.activeElement) != null; ) {
    var n;
    t = t.shadowRoot.activeElement;
  }
  return t;
}
function qr(e, t) {
  if (!e || !t)
    return !1;
  const n = t.getRootNode == null ? void 0 : t.getRootNode();
  if (e.contains(t))
    return !0;
  if (n && na(n)) {
    let o = t;
    for (; o; ) {
      if (e === o)
        return !0;
      o = o.parentNode || o.host;
    }
  }
  return !1;
}
function qo(e) {
  return "composedPath" in e ? e.composedPath()[0] : e.target;
}
function wi(e, t) {
  if (t == null)
    return !1;
  if ("composedPath" in e)
    return e.composedPath().includes(t);
  const n = e;
  return n.target != null && t.contains(n.target);
}
function $b(e) {
  return e.matches("html,body");
}
function fo(e) {
  return e?.ownerDocument || document;
}
function _b(e) {
  return tn(e) && e.matches(Ob);
}
function Fb(e) {
  if (!e || Lb()) return !0;
  try {
    return e.matches(":focus-visible");
  } catch {
    return !0;
  }
}
function zb(e) {
  return e ? e.hasAttribute(Uu) ? e : e.querySelector("[" + Uu + "]") || e : null;
}
function _s(e, t, n) {
  return n === void 0 && (n = !0), e.filter((r) => {
    var s;
    return r.parentId === t && (!n || ((s = r.context) == null ? void 0 : s.open));
  }).flatMap((r) => [r, ..._s(e, r.id, n)]);
}
function Bb(e) {
  return "nativeEvent" in e;
}
function ll(e, t) {
  const n = ["mouse", "pen"];
  return n.push("", void 0), n.includes(e);
}
var Vb = typeof document < "u", Hb = function() {
}, un = Vb ? p.useLayoutEffect : Hb;
const qb = {
  ...Mf
};
function Ns(e) {
  const t = p.useRef(e);
  return un(() => {
    t.current = e;
  }), t;
}
const Wb = qb.useInsertionEffect, Ub = Wb || ((e) => e());
function sn(e) {
  const t = p.useRef(() => {
  });
  return Ub(() => {
    t.current = e;
  }), p.useCallback(function() {
    for (var n = arguments.length, o = new Array(n), r = 0; r < n; r++)
      o[r] = arguments[r];
    return t.current == null ? void 0 : t.current(...o);
  }, []);
}
function Gu(e, t, n) {
  let {
    reference: o,
    floating: r
  } = e;
  const s = Ut(t), a = oc(t), i = nc(a), c = pn(t), u = s === "y", f = o.x + o.width / 2 - r.width / 2, m = o.y + o.height / 2 - r.height / 2, d = o[i] / 2 - r[i] / 2;
  let h;
  switch (c) {
    case "top":
      h = {
        x: f,
        y: o.y - r.height
      };
      break;
    case "bottom":
      h = {
        x: f,
        y: o.y + o.height
      };
      break;
    case "right":
      h = {
        x: o.x + o.width,
        y: m
      };
      break;
    case "left":
      h = {
        x: o.x - r.width,
        y: m
      };
      break;
    default:
      h = {
        x: o.x,
        y: o.y
      };
  }
  const g = xr(t);
  return g && (h[a] += d * (g === "end" ? 1 : -1) * (n && u ? -1 : 1)), h;
}
async function Kb(e, t) {
  var n;
  t === void 0 && (t = {});
  const {
    x: o,
    y: r,
    platform: s,
    rects: a,
    elements: i,
    strategy: c
  } = e, {
    boundary: u = "clippingAncestors",
    rootBoundary: f = "viewport",
    elementContext: m = "floating",
    altBoundary: d = !1,
    padding: h = 0
  } = fn(t, e), g = rc(h), b = i[d ? m === "floating" ? "reference" : "floating" : m], w = Un(await s.getClippingRect({
    element: (n = await (s.isElement == null ? void 0 : s.isElement(b))) == null || n ? b : b.contextElement || await (s.getDocumentElement == null ? void 0 : s.getDocumentElement(i.floating)),
    boundary: u,
    rootBoundary: f,
    strategy: c
  })), j = m === "floating" ? {
    x: o,
    y: r,
    width: a.floating.width,
    height: a.floating.height
  } : a.reference, S = await (s.getOffsetParent == null ? void 0 : s.getOffsetParent(i.floating)), C = await (s.isElement == null ? void 0 : s.isElement(S)) && await (s.getScale == null ? void 0 : s.getScale(S)) || {
    x: 1,
    y: 1
  }, E = Un(s.convertOffsetParentRelativeRectToViewportRelativeRect ? await s.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: i,
    rect: j,
    offsetParent: S,
    strategy: c
  }) : j);
  return {
    top: (w.top - E.top + g.top) / C.y,
    bottom: (E.bottom - w.bottom + g.bottom) / C.y,
    left: (w.left - E.left + g.left) / C.x,
    right: (E.right - w.right + g.right) / C.x
  };
}
const Gb = 50, Yb = async (e, t, n) => {
  const {
    placement: o = "bottom",
    strategy: r = "absolute",
    middleware: s = [],
    platform: a
  } = n, i = a.detectOverflow ? a : {
    ...a,
    detectOverflow: Kb
  }, c = await (a.isRTL == null ? void 0 : a.isRTL(t));
  let u = await a.getElementRects({
    reference: e,
    floating: t,
    strategy: r
  }), {
    x: f,
    y: m
  } = Gu(u, o, c), d = o, h = 0;
  const g = {};
  for (let v = 0; v < s.length; v++) {
    const b = s[v];
    if (!b)
      continue;
    const {
      name: w,
      fn: j
    } = b, {
      x: S,
      y: C,
      data: E,
      reset: T
    } = await j({
      x: f,
      y: m,
      initialPlacement: o,
      placement: d,
      strategy: r,
      middlewareData: g,
      rects: u,
      platform: i,
      elements: {
        reference: e,
        floating: t
      }
    });
    f = S ?? f, m = C ?? m, g[w] = {
      ...g[w],
      ...E
    }, T && h < Gb && (h++, typeof T == "object" && (T.placement && (d = T.placement), T.rects && (u = T.rects === !0 ? await a.getElementRects({
      reference: e,
      floating: t,
      strategy: r
    }) : T.rects), {
      x: f,
      y: m
    } = Gu(u, d, c)), v = -1);
  }
  return {
    x: f,
    y: m,
    placement: d,
    strategy: r,
    middlewareData: g
  };
}, Xb = (e) => ({
  name: "arrow",
  options: e,
  async fn(t) {
    const {
      x: n,
      y: o,
      placement: r,
      rects: s,
      platform: a,
      elements: i,
      middlewareData: c
    } = t, {
      element: u,
      padding: f = 0
    } = fn(e, t) || {};
    if (u == null)
      return {};
    const m = rc(f), d = {
      x: n,
      y: o
    }, h = oc(r), g = nc(h), v = await a.getDimensions(u), b = h === "y", w = b ? "top" : "left", j = b ? "bottom" : "right", S = b ? "clientHeight" : "clientWidth", C = s.reference[g] + s.reference[h] - d[h] - s.floating[g], E = d[h] - s.reference[h], T = await (a.getOffsetParent == null ? void 0 : a.getOffsetParent(u));
    let D = T ? T[S] : 0;
    (!D || !await (a.isElement == null ? void 0 : a.isElement(T))) && (D = i.floating[S] || s.floating[g]);
    const x = C / 2 - E / 2, M = D / 2 - v[g] / 2 - 1, O = Zt(m[w], M), _ = Zt(m[j], M), B = D - v[g] - _, F = D / 2 - v[g] / 2 + x, L = rp(O, F, B), V = !c.arrow && xr(r) != null && F !== L && s.reference[g] / 2 - (F < O ? O : _) - v[g] / 2 < 0, A = V ? F < O ? F - O : F - B : 0;
    return {
      [h]: d[h] + A,
      data: {
        [h]: L,
        centerOffset: F - L - A,
        ...V && {
          alignmentOffset: A
        }
      },
      reset: V
    };
  }
}), Jb = function(e) {
  return e === void 0 && (e = {}), {
    name: "flip",
    options: e,
    async fn(t) {
      var n, o;
      const {
        placement: r,
        middlewareData: s,
        rects: a,
        initialPlacement: i,
        platform: c,
        elements: u
      } = t, {
        mainAxis: f = !0,
        crossAxis: m = !0,
        fallbackPlacements: d,
        fallbackStrategy: h = "bestFit",
        fallbackAxisSideDirection: g = "none",
        flipAlignment: v = !0,
        ...b
      } = fn(e, t);
      if ((n = s.arrow) != null && n.alignmentOffset)
        return {};
      const w = pn(r), j = Ut(i), S = pn(i) === i, C = await (c.isRTL == null ? void 0 : c.isRTL(u.floating)), E = d || (S || !v ? [ra(i)] : kb(i)), T = g !== "none";
      !d && T && E.push(...Pb(i, v, g, C));
      const D = [i, ...E], x = await c.detectOverflow(t, b), M = [];
      let O = ((o = s.flip) == null ? void 0 : o.overflows) || [];
      if (f && M.push(x[w]), m) {
        const L = jb(r, a, C);
        M.push(x[L[0]], x[L[1]]);
      }
      if (O = [...O, {
        placement: r,
        overflows: M
      }], !M.every((L) => L <= 0)) {
        var _, B;
        const L = (((_ = s.flip) == null ? void 0 : _.index) || 0) + 1, V = D[L];
        if (V && (!(m === "alignment" ? j !== Ut(V) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        O.every((P) => Ut(P.placement) === j ? P.overflows[0] > 0 : !0)))
          return {
            data: {
              index: L,
              overflows: O
            },
            reset: {
              placement: V
            }
          };
        let A = (B = O.filter((R) => R.overflows[0] <= 0).sort((R, P) => R.overflows[1] - P.overflows[1])[0]) == null ? void 0 : B.placement;
        if (!A)
          switch (h) {
            case "bestFit": {
              var F;
              const R = (F = O.filter((P) => {
                if (T) {
                  const $ = Ut(P.placement);
                  return $ === j || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  $ === "y";
                }
                return !0;
              }).map((P) => [P.placement, P.overflows.filter(($) => $ > 0).reduce(($, I) => $ + I, 0)]).sort((P, $) => P[1] - $[1])[0]) == null ? void 0 : F[0];
              R && (A = R);
              break;
            }
            case "initialPlacement":
              A = i;
              break;
          }
        if (r !== A)
          return {
            reset: {
              placement: A
            }
          };
      }
      return {};
    }
  };
};
function Yu(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function Xu(e) {
  return Sb.some((t) => e[t] >= 0);
}
const Zb = function(e) {
  return e === void 0 && (e = {}), {
    name: "hide",
    options: e,
    async fn(t) {
      const {
        rects: n,
        platform: o
      } = t, {
        strategy: r = "referenceHidden",
        ...s
      } = fn(e, t);
      switch (r) {
        case "referenceHidden": {
          const a = await o.detectOverflow(t, {
            ...s,
            elementContext: "reference"
          }), i = Yu(a, n.reference);
          return {
            data: {
              referenceHiddenOffsets: i,
              referenceHidden: Xu(i)
            }
          };
        }
        case "escaped": {
          const a = await o.detectOverflow(t, {
            ...s,
            altBoundary: !0
          }), i = Yu(a, n.floating);
          return {
            data: {
              escapedOffsets: i,
              escaped: Xu(i)
            }
          };
        }
        default:
          return {};
      }
    }
  };
};
function sp(e) {
  const t = Zt(...e.map((s) => s.left)), n = Zt(...e.map((s) => s.top)), o = $t(...e.map((s) => s.right)), r = $t(...e.map((s) => s.bottom));
  return {
    x: t,
    y: n,
    width: o - t,
    height: r - n
  };
}
function Qb(e) {
  const t = e.slice().sort((r, s) => r.y - s.y), n = [];
  let o = null;
  for (let r = 0; r < t.length; r++) {
    const s = t[r];
    !o || s.y - o.y > o.height / 2 ? n.push([s]) : n[n.length - 1].push(s), o = s;
  }
  return n.map((r) => Un(sp(r)));
}
const ew = function(e) {
  return e === void 0 && (e = {}), {
    name: "inline",
    options: e,
    async fn(t) {
      const {
        placement: n,
        elements: o,
        rects: r,
        platform: s,
        strategy: a
      } = t, {
        padding: i = 2,
        x: c,
        y: u
      } = fn(e, t), f = Array.from(await (s.getClientRects == null ? void 0 : s.getClientRects(o.reference)) || []);
      if (!f.length)
        return {};
      const m = Qb(f), d = Un(sp(f)), h = rc(i);
      function g() {
        if (m.length === 2 && (m[0].left > m[1].right || m[1].left > m[0].right) && c != null && u != null)
          return m.find((b) => c > b.left - h.left && c < b.right + h.right && u > b.top - h.top && u < b.bottom + h.bottom) || d;
        if (m.length >= 2) {
          if (Ut(n) === "y") {
            const T = m[0], D = m[m.length - 1], x = pn(n) === "top", M = T.top, O = D.bottom, _ = x ? T.left : D.left, B = x ? T.right : D.right;
            return Un({
              x: _,
              y: M,
              width: B - _,
              height: O - M
            });
          }
          const b = pn(n) === "left", w = $t(...m.map((T) => T.right)), j = Zt(...m.map((T) => T.left)), S = m.filter((T) => b ? T.left === j : T.right === w), C = S[0].top, E = S[S.length - 1].bottom;
          return Un({
            x: j,
            y: C,
            width: w - j,
            height: E - C
          });
        }
        return d;
      }
      const v = await s.getElementRects({
        reference: {
          getBoundingClientRect: g
        },
        floating: o.floating,
        strategy: a
      });
      return r.reference.x !== v.reference.x || r.reference.y !== v.reference.y || r.reference.width !== v.reference.width || r.reference.height !== v.reference.height ? {
        reset: {
          rects: v
        }
      } : {};
    }
  };
}, ap = /* @__PURE__ */ new Set(["left", "top"]);
async function tw(e, t) {
  const {
    placement: n,
    platform: o,
    elements: r
  } = e, s = await (o.isRTL == null ? void 0 : o.isRTL(r.floating)), a = pn(n), i = xr(n), c = Ut(n) === "y", u = ap.has(a) ? -1 : 1, f = s && c ? -1 : 1, m = fn(t, e);
  let {
    mainAxis: d,
    crossAxis: h,
    alignmentAxis: g
  } = typeof m == "number" ? {
    mainAxis: m,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: m.mainAxis || 0,
    crossAxis: m.crossAxis || 0,
    alignmentAxis: m.alignmentAxis
  };
  return i && typeof g == "number" && (h = i === "end" ? g * -1 : g), c ? {
    x: h * f,
    y: d * u
  } : {
    x: d * u,
    y: h * f
  };
}
const nw = function(e) {
  return e === void 0 && (e = 0), {
    name: "offset",
    options: e,
    async fn(t) {
      var n, o;
      const {
        x: r,
        y: s,
        placement: a,
        middlewareData: i
      } = t, c = await tw(t, e);
      return a === ((n = i.offset) == null ? void 0 : n.placement) && (o = i.arrow) != null && o.alignmentOffset ? {} : {
        x: r + c.x,
        y: s + c.y,
        data: {
          ...c,
          placement: a
        }
      };
    }
  };
}, ow = function(e) {
  return e === void 0 && (e = {}), {
    name: "shift",
    options: e,
    async fn(t) {
      const {
        x: n,
        y: o,
        placement: r,
        platform: s
      } = t, {
        mainAxis: a = !0,
        crossAxis: i = !1,
        limiter: c = {
          fn: (j) => {
            let {
              x: S,
              y: C
            } = j;
            return {
              x: S,
              y: C
            };
          }
        },
        ...u
      } = fn(e, t), f = {
        x: n,
        y: o
      }, m = await s.detectOverflow(t, u), d = Ut(r), h = tc(d);
      let g = f[h], v = f[d];
      const b = (j, S) => rp(S + m[j === "y" ? "top" : "left"], S, S - m[j === "y" ? "bottom" : "right"]);
      a && (g = b(h, g)), i && (v = b(d, v));
      const w = c.fn({
        ...t,
        [h]: g,
        [d]: v
      });
      return {
        ...w,
        data: {
          x: w.x - n,
          y: w.y - o,
          enabled: {
            [h]: a,
            [d]: i
          }
        }
      };
    }
  };
}, rw = function(e) {
  return e === void 0 && (e = {}), {
    options: e,
    fn(t) {
      var n, o;
      const {
        x: r,
        y: s,
        placement: a,
        rects: i,
        middlewareData: c
      } = t, {
        offset: u = 0,
        mainAxis: f = !0,
        crossAxis: m = !0
      } = fn(e, t), d = {
        x: r,
        y: s
      }, h = Ut(a), g = tc(h);
      let v = d[g], b = d[h];
      const w = fn(u, t), j = typeof w == "number" ? {
        mainAxis: w,
        crossAxis: 0
      } : {
        mainAxis: (n = w.mainAxis) != null ? n : 0,
        crossAxis: (o = w.crossAxis) != null ? o : 0
      };
      if (f) {
        const E = g === "y" ? "height" : "width", T = i.reference[g] - i.floating[E] + j.mainAxis, D = i.reference[g] + i.reference[E] - j.mainAxis;
        v < T ? v = T : v > D && (v = D);
      }
      if (m) {
        var S, C;
        const E = g === "y" ? "width" : "height", T = ap.has(pn(a)), D = i.reference[h] - i.floating[E] + (T && ((S = c.offset) == null ? void 0 : S[h]) || 0) + (T ? 0 : j.crossAxis), x = i.reference[h] + i.reference[E] + (T ? 0 : ((C = c.offset) == null ? void 0 : C[h]) || 0) - (T ? j.crossAxis : 0);
        b < D ? b = D : b > x && (b = x);
      }
      return {
        [g]: v,
        [h]: b
      };
    }
  };
}, sw = function(e) {
  return e === void 0 && (e = {}), {
    name: "size",
    options: e,
    async fn(t) {
      const {
        placement: n,
        rects: o,
        platform: r,
        elements: s
      } = t, {
        apply: a = () => {
        },
        ...i
      } = fn(e, t), c = await r.detectOverflow(t, i), u = pn(n), f = xr(n), m = Ut(n) === "y", {
        width: d,
        height: h
      } = o.floating;
      let g, v;
      u === "top" || u === "bottom" ? (g = u, v = f === (await (r.isRTL == null ? void 0 : r.isRTL(s.floating)) ? "start" : "end") ? "left" : "right") : (v = u, g = f === "end" ? "top" : "bottom");
      const b = h - c.top - c.bottom, w = d - c.left - c.right, j = Zt(h - c[g], b), S = Zt(d - c[v], w), C = t.middlewareData.shift, E = !C;
      let T = j, D = S;
      C != null && C.enabled.x && (D = w), C != null && C.enabled.y && (T = b), E && !f && (m ? D = d - 2 * $t(c.left, c.right) : T = h - 2 * $t(c.top, c.bottom)), await a({
        ...t,
        availableWidth: D,
        availableHeight: T
      });
      const x = await r.getDimensions(s.floating);
      return d !== x.width || h !== x.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function ip(e) {
  const t = Jt(e);
  let n = parseFloat(t.width) || 0, o = parseFloat(t.height) || 0;
  const r = tn(e), s = r ? e.offsetWidth : n, a = r ? e.offsetHeight : o, i = oa(n) !== s || oa(o) !== a;
  return i && (n = s, o = a), {
    width: n,
    height: o,
    $: i
  };
}
function sc(e) {
  return Be(e) ? e : e.contextElement;
}
function Yo(e) {
  const t = sc(e);
  if (!tn(t))
    return Cn(1);
  const n = t.getBoundingClientRect(), {
    width: o,
    height: r,
    $: s
  } = ip(t);
  let a = (s ? oa(n.width) : n.width) / o, i = (s ? oa(n.height) : n.height) / r;
  return (!a || !Number.isFinite(a)) && (a = 1), (!i || !Number.isFinite(i)) && (i = 1), {
    x: a,
    y: i
  };
}
const aw = /* @__PURE__ */ Cn(0);
function lp(e) {
  const t = pt(e);
  return !Ea() || !t.visualViewport ? aw : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function iw(e, t, n) {
  return t === void 0 && (t = !1), !!n && t && n === pt(e);
}
function Co(e, t, n, o) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const r = e.getBoundingClientRect(), s = sc(e);
  let a = Cn(1);
  t && (o ? Be(o) && (a = Yo(o)) : a = Yo(e));
  const i = iw(s, n, o) ? lp(s) : Cn(0);
  let c = (r.left + i.x) / a.x, u = (r.top + i.y) / a.y, f = r.width / a.x, m = r.height / a.y;
  if (s && o) {
    const d = pt(s), h = Be(o) ? pt(o) : o;
    let g = d, v = al(g);
    for (; v && h !== g; ) {
      const b = Yo(v), w = v.getBoundingClientRect(), j = Jt(v), S = w.left + (v.clientLeft + parseFloat(j.paddingLeft)) * b.x, C = w.top + (v.clientTop + parseFloat(j.paddingTop)) * b.y;
      c *= b.x, u *= b.y, f *= b.x, m *= b.y, c += S, u += C, g = pt(v), v = al(g);
    }
  }
  return Un({
    width: f,
    height: m,
    x: c,
    y: u
  });
}
function Na(e, t) {
  const n = Ra(e).scrollLeft;
  return t ? t.left + n : Co(Pn(e)).left + n;
}
function cp(e, t) {
  const n = e.getBoundingClientRect(), o = n.left + t.scrollLeft - Na(e, n), r = n.top + t.scrollTop;
  return {
    x: o,
    y: r
  };
}
function lw(e) {
  let {
    elements: t,
    rect: n,
    offsetParent: o,
    strategy: r
  } = e;
  const s = r === "fixed", a = Pn(o), i = t ? ka(t.floating) : !1;
  if (o === a || i && s)
    return n;
  let c = {
    scrollLeft: 0,
    scrollTop: 0
  }, u = Cn(1);
  const f = Cn(0), m = tn(o);
  if ((m || !s) && ((wr(o) !== "body" || ja(a)) && (c = Ra(o)), m)) {
    const h = Co(o);
    u = Yo(o), f.x = h.x + o.clientLeft, f.y = h.y + o.clientTop;
  }
  const d = a && !m && !s ? cp(a, c) : Cn(0);
  return {
    width: n.width * u.x,
    height: n.height * u.y,
    x: n.x * u.x - c.scrollLeft * u.x + f.x + d.x,
    y: n.y * u.y - c.scrollTop * u.y + f.y + d.y
  };
}
function cw(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function uw(e) {
  const t = Ra(e), n = e.ownerDocument.body, o = $t(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), r = $t(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let s = -t.scrollLeft + Na(e);
  const a = -t.scrollTop;
  return Jt(n).direction === "rtl" && (s += $t(e.clientWidth, n.clientWidth) - o), {
    width: o,
    height: r,
    x: s,
    y: a
  };
}
const dw = 25;
function fw(e, t, n) {
  n === void 0 && (n = "viewport");
  const o = n === "layoutViewport", r = pt(e), s = Pn(e), a = r.visualViewport;
  let i = s.clientWidth, c = s.clientHeight, u = 0, f = 0;
  if (a) {
    const d = !Ea() || t === "fixed";
    o ? d || (u = -a.offsetLeft, f = -a.offsetTop) : (i = a.width, c = a.height, d && (u = a.offsetLeft, f = a.offsetTop));
  }
  if (Na(s) <= 0) {
    const d = s.ownerDocument, h = d.body, g = getComputedStyle(h), v = d.compatMode === "CSS1Compat" && parseFloat(g.marginLeft) + parseFloat(g.marginRight) || 0, b = Math.abs(s.clientWidth - h.clientWidth - v), w = getComputedStyle(s).scrollbarGutter === "stable both-edges" ? b / 2 : b;
    w <= dw && (i -= w);
  }
  return {
    width: i,
    height: c,
    x: u,
    y: f
  };
}
function pw(e, t) {
  const n = Co(e, !0, t === "fixed"), o = n.top + e.clientTop, r = n.left + e.clientLeft, s = Yo(e), a = e.clientWidth * s.x, i = e.clientHeight * s.y, c = r * s.x, u = o * s.y;
  return {
    width: a,
    height: i,
    x: c,
    y: u
  };
}
function Ju(e, t, n) {
  let o;
  if (t === "viewport" || t === "layoutViewport")
    o = fw(e, n, t);
  else if (t === "document")
    o = uw(Pn(e));
  else if (Be(t))
    o = pw(t, n);
  else {
    const r = lp(e);
    o = {
      x: t.x - r.x,
      y: t.y - r.y,
      width: t.width,
      height: t.height
    };
  }
  return Un(o);
}
function mw(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let o = Sn(e, [], !1).filter((i) => Be(i) && wr(i) !== "body"), r = null;
  const s = Jt(e).position === "fixed";
  let a = s ? Xn(e) : e;
  for (; Be(a) && !Wn(a); ) {
    const i = Jt(a), c = ec(a), u = r ? r.position : s ? "fixed" : "";
    !c && (u === "fixed" || u === "absolute" && i.position === "static") ? o = o.filter((m) => m !== a) : r = i, a = Xn(a);
  }
  return t.set(e, o), o;
}
function hw(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: o,
    strategy: r
  } = e;
  const a = [...n === "clippingAncestors" ? ka(t) ? [] : mw(t, this._c) : [].concat(n), o], i = Ju(t, a[0], r);
  let c = i.top, u = i.right, f = i.bottom, m = i.left;
  for (let d = 1; d < a.length; d++) {
    const h = Ju(t, a[d], r);
    c = $t(h.top, c), u = Zt(h.right, u), f = Zt(h.bottom, f), m = $t(h.left, m);
  }
  return {
    width: u - m,
    height: f - c,
    x: m,
    y: c
  };
}
function gw(e) {
  const {
    width: t,
    height: n
  } = ip(e);
  return {
    width: t,
    height: n
  };
}
function vw(e, t, n) {
  const o = tn(t), r = Pn(t), s = n === "fixed", a = Co(e, !0, s, t);
  let i = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const c = Cn(0);
  if ((o || !s) && ((wr(t) !== "body" || ja(r)) && (i = Ra(t)), o)) {
    const d = Co(t, !0, s, t);
    c.x = d.x + t.clientLeft, c.y = d.y + t.clientTop;
  }
  !o && r && (c.x = Na(r));
  const u = r && !o && !s ? cp(r, i) : Cn(0), f = a.left + i.scrollLeft - c.x - u.x, m = a.top + i.scrollTop - c.y - u.y;
  return {
    x: f,
    y: m,
    width: a.width,
    height: a.height
  };
}
function xi(e) {
  return Jt(e).position === "static";
}
function Zu(e, t) {
  if (!tn(e) || Jt(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return Pn(e) === n && (n = n.ownerDocument.body), n;
}
function up(e, t) {
  const n = pt(e);
  if (ka(e))
    return n;
  if (!tn(e)) {
    let r = Xn(e);
    for (; r && !Wn(r); ) {
      if (Be(r) && !xi(r))
        return r;
      r = Xn(r);
    }
    return n;
  }
  let o = Zu(e, t);
  for (; o && yb(o) && xi(o); )
    o = Zu(o, t);
  return o && Wn(o) && xi(o) && !ec(o) ? n : o || xb(e) || n;
}
const yw = async function(e) {
  const t = this.getOffsetParent || up, n = this.getDimensions, o = await n(e.floating);
  return {
    reference: vw(e.reference, await t(e.floating), e.strategy),
    floating: {
      x: 0,
      y: 0,
      width: o.width,
      height: o.height
    }
  };
};
function bw(e) {
  return Jt(e).direction === "rtl";
}
const ww = {
  convertOffsetParentRelativeRectToViewportRelativeRect: lw,
  getDocumentElement: Pn,
  getClippingRect: hw,
  getOffsetParent: up,
  getElementRects: yw,
  getClientRects: cw,
  getDimensions: gw,
  getScale: Yo,
  isElement: Be,
  isRTL: bw
};
function dp(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function xw(e, t, n) {
  let o = null, r;
  const s = Pn(e);
  function a() {
    var f;
    clearTimeout(r), (f = o) == null || f.disconnect(), o = null;
  }
  function i(f, m) {
    f === void 0 && (f = !1), m === void 0 && (m = 1), a();
    const d = e.getBoundingClientRect(), {
      left: h,
      top: g,
      width: v,
      height: b
    } = d;
    if (f || t(), !v || !b)
      return;
    const w = Rs(g), j = Rs(s.clientWidth - (h + v)), S = Rs(s.clientHeight - (g + b)), C = Rs(h), T = {
      rootMargin: -w + "px " + -j + "px " + -S + "px " + -C + "px",
      threshold: $t(0, Zt(1, m)) || 1
    };
    let D = !0;
    function x(M) {
      const O = M[0].intersectionRatio;
      if (!dp(d, e.getBoundingClientRect()))
        return i();
      if (O !== m) {
        if (!D)
          return i();
        O ? i(!1, O) : r = setTimeout(() => {
          i(!1, 1e-7);
        }, 1e3);
      }
      D = !1;
    }
    try {
      o = new IntersectionObserver(x, {
        ...T,
        // Handle <iframe>s
        root: s.ownerDocument
      });
    } catch {
      o = new IntersectionObserver(x, T);
    }
    o.observe(e);
  }
  const c = pt(e), u = () => i(n);
  return c.addEventListener("resize", u), i(!0), () => {
    c.removeEventListener("resize", u), a();
  };
}
function cl(e, t, n, o) {
  o === void 0 && (o = {});
  const {
    ancestorScroll: r = !0,
    ancestorResize: s = !0,
    elementResize: a = typeof ResizeObserver == "function",
    layoutShift: i = typeof IntersectionObserver == "function",
    animationFrame: c = !1
  } = o, u = sc(e), f = r || s ? [...u ? Sn(u) : [], ...t ? Sn(t) : []] : [];
  f.forEach((w) => {
    r && w.addEventListener("scroll", n), s && w.addEventListener("resize", n);
  });
  const m = u && i ? xw(u, n, s) : null;
  let d = -1, h = null;
  a && (h = new ResizeObserver((w) => {
    let [j] = w;
    j && j.target === u && h && t && (h.unobserve(t), cancelAnimationFrame(d), d = requestAnimationFrame(() => {
      var S;
      (S = h) == null || S.observe(t);
    })), n();
  }), u && !c && h.observe(u), t && h.observe(t));
  let g, v = c ? Co(e) : null;
  c && b();
  function b() {
    const w = Co(e);
    v && !dp(v, w) && n(), v = w, g = requestAnimationFrame(b);
  }
  return n(), () => {
    var w;
    f.forEach((j) => {
      r && j.removeEventListener("scroll", n), s && j.removeEventListener("resize", n);
    }), m?.(), (w = h) == null || w.disconnect(), h = null, c && cancelAnimationFrame(g);
  };
}
const Sw = nw, Cw = ow, jw = Jb, kw = sw, Ew = Zb, Qu = Xb, Rw = ew, Nw = rw, Pw = (e, t, n) => {
  const o = /* @__PURE__ */ new Map(), r = n ?? {}, s = {
    ...ww,
    ...r.platform,
    _c: o
  };
  return Yb(e, t, {
    ...r,
    platform: s
  });
};
var Tw = typeof document < "u", Mw = function() {
}, Fs = Tw ? p.useLayoutEffect : Mw;
function sa(e, t) {
  if (e === t)
    return !0;
  if (typeof e != typeof t)
    return !1;
  if (typeof e == "function" && e.toString() === t.toString())
    return !0;
  let n, o, r;
  if (e && t && typeof e == "object") {
    if (Array.isArray(e)) {
      if (n = e.length, n !== t.length) return !1;
      for (o = n; o-- !== 0; )
        if (!sa(e[o], t[o]))
          return !1;
      return !0;
    }
    if (r = Object.keys(e), n = r.length, n !== Object.keys(t).length)
      return !1;
    for (o = n; o-- !== 0; )
      if (!{}.hasOwnProperty.call(t, r[o]))
        return !1;
    for (o = n; o-- !== 0; ) {
      const s = r[o];
      if (!(s === "_owner" && e.$$typeof) && !sa(e[s], t[s]))
        return !1;
    }
    return !0;
  }
  return e !== e && t !== t;
}
function fp(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function ed(e, t) {
  const n = fp(e);
  return Math.round(t * n) / n;
}
function Si(e) {
  const t = p.useRef(e);
  return Fs(() => {
    t.current = e;
  }), t;
}
function Aw(e) {
  e === void 0 && (e = {});
  const {
    placement: t = "bottom",
    strategy: n = "absolute",
    middleware: o = [],
    platform: r,
    elements: {
      reference: s,
      floating: a
    } = {},
    transform: i = !0,
    whileElementsMounted: c,
    open: u
  } = e, [f, m] = p.useState({
    x: 0,
    y: 0,
    strategy: n,
    placement: t,
    middlewareData: {},
    isPositioned: !1
  }), [d, h] = p.useState(o);
  sa(d, o) || h(o);
  const [g, v] = p.useState(null), [b, w] = p.useState(null), j = p.useCallback((P) => {
    P !== T.current && (T.current = P, v(P));
  }, []), S = p.useCallback((P) => {
    P !== D.current && (D.current = P, w(P));
  }, []), C = s || g, E = a || b, T = p.useRef(null), D = p.useRef(null), x = p.useRef(f), M = c != null, O = Si(c), _ = Si(r), B = Si(u), F = p.useCallback(() => {
    if (!T.current || !D.current)
      return;
    const P = {
      placement: t,
      strategy: n,
      middleware: d
    };
    _.current && (P.platform = _.current), Pw(T.current, D.current, P).then(($) => {
      const I = {
        ...$,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: B.current !== !1
      };
      L.current && !sa(x.current, I) && (x.current = I, cn.flushSync(() => {
        m(I);
      }));
    });
  }, [d, t, n, _, B]);
  Fs(() => {
    u === !1 && x.current.isPositioned && (x.current.isPositioned = !1, m((P) => ({
      ...P,
      isPositioned: !1
    })));
  }, [u]);
  const L = p.useRef(!1);
  Fs(() => (L.current = !0, () => {
    L.current = !1;
  }), []), Fs(() => {
    if (C && (T.current = C), E && (D.current = E), C && E) {
      if (O.current)
        return O.current(C, E, F);
      F();
    }
  }, [C, E, F, O, M]);
  const V = p.useMemo(() => ({
    reference: T,
    floating: D,
    setReference: j,
    setFloating: S
  }), [j, S]), A = p.useMemo(() => ({
    reference: C,
    floating: E
  }), [C, E]), R = p.useMemo(() => {
    const P = {
      position: n,
      left: 0,
      top: 0
    };
    if (!A.floating)
      return P;
    const $ = ed(A.floating, f.x), I = ed(A.floating, f.y);
    return i ? {
      ...P,
      transform: "translate(" + $ + "px, " + I + "px)",
      ...fp(A.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: n,
      left: $,
      top: I
    };
  }, [n, i, A.floating, f.x, f.y]);
  return p.useMemo(() => ({
    ...f,
    update: F,
    refs: V,
    elements: A,
    floatingStyles: R
  }), [f, F, V, A, R]);
}
const Iw = (e) => {
  function t(n) {
    return {}.hasOwnProperty.call(n, "current");
  }
  return {
    name: "arrow",
    options: e,
    fn(n) {
      const {
        element: o,
        padding: r
      } = typeof e == "function" ? e(n) : e;
      return o && t(o) ? o.current != null ? Qu({
        element: o.current,
        padding: r
      }).fn(n) : {} : o ? Qu({
        element: o,
        padding: r
      }).fn(n) : {};
    }
  };
}, pp = (e, t) => {
  const n = Sw(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, ac = (e, t) => {
  const n = Cw(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Dw = (e, t) => ({
  fn: Nw(e).fn,
  options: [e, t]
}), ul = (e, t) => {
  const n = jw(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Lw = (e, t) => {
  const n = kw(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Ow = (e, t) => {
  const n = Ew(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, _r = (e, t) => {
  const n = Rw(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, mp = (e, t) => {
  const n = Iw(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
};
function hp(e) {
  const t = p.useRef(void 0), n = p.useCallback((o) => {
    const r = e.map((s) => {
      if (s != null) {
        if (typeof s == "function") {
          const a = s, i = a(o);
          return typeof i == "function" ? i : () => {
            a(null);
          };
        }
        return s.current = o, () => {
          s.current = null;
        };
      }
    });
    return () => {
      r.forEach((s) => s?.());
    };
  }, e);
  return p.useMemo(() => e.every((o) => o == null) ? null : (o) => {
    t.current && (t.current(), t.current = void 0), o != null && (t.current = n(o));
  }, e);
}
const $w = "data-floating-ui-focusable", td = "active", nd = "selected", _w = {
  ...Mf
};
let od = !1, Fw = 0;
const rd = () => (
  // Ensure the id is unique with multiple independent versions of Floating UI
  // on <React 18
  "floating-ui-" + Math.random().toString(36).slice(2, 6) + Fw++
);
function zw() {
  const [e, t] = p.useState(() => od ? rd() : void 0);
  return un(() => {
    e == null && t(rd());
  }, []), p.useEffect(() => {
    od = !0;
  }, []), e;
}
const Bw = _w.useId, gp = Bw || zw;
function Vw() {
  const e = /* @__PURE__ */ new Map();
  return {
    emit(t, n) {
      var o;
      (o = e.get(t)) == null || o.forEach((r) => r(n));
    },
    on(t, n) {
      e.has(t) || e.set(t, /* @__PURE__ */ new Set()), e.get(t).add(n);
    },
    off(t, n) {
      var o;
      (o = e.get(t)) == null || o.delete(n);
    }
  };
}
const Hw = /* @__PURE__ */ p.createContext(null), qw = /* @__PURE__ */ p.createContext(null), ic = () => {
  var e;
  return ((e = p.useContext(Hw)) == null ? void 0 : e.id) || null;
}, lc = () => p.useContext(qw);
function cc(e) {
  return "data-floating-ui-" + e;
}
function wt(e) {
  e.current !== -1 && (clearTimeout(e.current), e.current = -1);
}
const sd = /* @__PURE__ */ cc("safe-polygon");
function zs(e, t, n) {
  if (n && !ll(n))
    return 0;
  if (typeof e == "number")
    return e;
  if (typeof e == "function") {
    const o = e();
    return typeof o == "number" ? o : o?.[t];
  }
  return e?.[t];
}
function Ci(e) {
  return typeof e == "function" ? e() : e;
}
function vp(e, t) {
  t === void 0 && (t = {});
  const {
    open: n,
    onOpenChange: o,
    dataRef: r,
    events: s,
    elements: a
  } = e, {
    enabled: i = !0,
    delay: c = 0,
    handleClose: u = null,
    mouseOnly: f = !1,
    restMs: m = 0,
    move: d = !0
  } = t, h = lc(), g = ic(), v = Ns(u), b = Ns(c), w = Ns(n), j = Ns(m), S = p.useRef(), C = p.useRef(-1), E = p.useRef(), T = p.useRef(-1), D = p.useRef(!0), x = p.useRef(!1), M = p.useRef(() => {
  }), O = p.useRef(!1), _ = sn(() => {
    var R;
    const P = (R = r.current.openEvent) == null ? void 0 : R.type;
    return P?.includes("mouse") && P !== "mousedown";
  });
  p.useEffect(() => {
    if (!i) return;
    function R(P) {
      let {
        open: $
      } = P;
      $ || (wt(C), wt(T), D.current = !0, O.current = !1);
    }
    return s.on("openchange", R), () => {
      s.off("openchange", R);
    };
  }, [i, s]), p.useEffect(() => {
    if (!i || !v.current || !n) return;
    function R($) {
      _() && o(!1, $, "hover");
    }
    const P = fo(a.floating).documentElement;
    return P.addEventListener("mouseleave", R), () => {
      P.removeEventListener("mouseleave", R);
    };
  }, [a.floating, n, o, i, v, _]);
  const B = p.useCallback(function(R, P, $) {
    P === void 0 && (P = !0), $ === void 0 && ($ = "hover");
    const I = zs(b.current, "close", S.current);
    I && !E.current ? (wt(C), C.current = window.setTimeout(() => o(!1, R, $), I)) : P && (wt(C), o(!1, R, $));
  }, [b, o]), F = sn(() => {
    M.current(), E.current = void 0;
  }), L = sn(() => {
    if (x.current) {
      const R = fo(a.floating).body;
      R.style.pointerEvents = "", R.removeAttribute(sd), x.current = !1;
    }
  }), V = sn(() => r.current.openEvent ? ["click", "mousedown"].includes(r.current.openEvent.type) : !1);
  p.useEffect(() => {
    if (!i) return;
    function R(H) {
      if (wt(C), D.current = !1, f && !ll(S.current) || Ci(j.current) > 0 && !zs(b.current, "open"))
        return;
      const q = zs(b.current, "open", S.current);
      q ? C.current = window.setTimeout(() => {
        w.current || o(!0, H, "hover");
      }, q) : n || o(!0, H, "hover");
    }
    function P(H) {
      if (V()) {
        L();
        return;
      }
      M.current();
      const q = fo(a.floating);
      if (wt(T), O.current = !1, v.current && r.current.floatingContext) {
        n || wt(C), E.current = v.current({
          ...r.current.floatingContext,
          tree: h,
          x: H.clientX,
          y: H.clientY,
          onClose() {
            L(), F(), V() || B(H, !0, "safe-polygon");
          }
        });
        const re = E.current;
        q.addEventListener("mousemove", re), M.current = () => {
          q.removeEventListener("mousemove", re);
        };
        return;
      }
      (S.current !== "touch" || !qr(a.floating, H.relatedTarget)) && B(H);
    }
    function $(H) {
      V() || r.current.floatingContext && (v.current == null || v.current({
        ...r.current.floatingContext,
        tree: h,
        x: H.clientX,
        y: H.clientY,
        onClose() {
          L(), F(), V() || B(H);
        }
      })(H));
    }
    function I() {
      wt(C);
    }
    function z(H) {
      V() || B(H, !1);
    }
    if (Be(a.domReference)) {
      const H = a.domReference, q = a.floating;
      return n && H.addEventListener("mouseleave", $), d && H.addEventListener("mousemove", R, {
        once: !0
      }), H.addEventListener("mouseenter", R), H.addEventListener("mouseleave", P), q && (q.addEventListener("mouseleave", $), q.addEventListener("mouseenter", I), q.addEventListener("mouseleave", z)), () => {
        n && H.removeEventListener("mouseleave", $), d && H.removeEventListener("mousemove", R), H.removeEventListener("mouseenter", R), H.removeEventListener("mouseleave", P), q && (q.removeEventListener("mouseleave", $), q.removeEventListener("mouseenter", I), q.removeEventListener("mouseleave", z));
      };
    }
  }, [a, i, e, f, d, B, F, L, o, n, w, h, b, v, r, V, j]), un(() => {
    var R;
    if (i && n && (R = v.current) != null && (R = R.__options) != null && R.blockPointerEvents && _()) {
      x.current = !0;
      const $ = a.floating;
      if (Be(a.domReference) && $) {
        var P;
        const I = fo(a.floating).body;
        I.setAttribute(sd, "");
        const z = a.domReference, H = h == null || (P = h.nodesRef.current.find((q) => q.id === g)) == null || (P = P.context) == null ? void 0 : P.elements.floating;
        return H && (H.style.pointerEvents = ""), I.style.pointerEvents = "none", z.style.pointerEvents = "auto", $.style.pointerEvents = "auto", () => {
          I.style.pointerEvents = "", z.style.pointerEvents = "", $.style.pointerEvents = "";
        };
      }
    }
  }, [i, n, g, a, h, v, _]), un(() => {
    n || (S.current = void 0, O.current = !1, F(), L());
  }, [n, F, L]), p.useEffect(() => () => {
    F(), wt(C), wt(T), L();
  }, [i, a.domReference, F, L]);
  const A = p.useMemo(() => {
    function R(P) {
      S.current = P.pointerType;
    }
    return {
      onPointerDown: R,
      onPointerEnter: R,
      onMouseMove(P) {
        const {
          nativeEvent: $
        } = P;
        function I() {
          !D.current && !w.current && o(!0, $, "hover");
        }
        f && !ll(S.current) || n || Ci(j.current) === 0 || O.current && P.movementX ** 2 + P.movementY ** 2 < 2 || (wt(T), S.current === "touch" ? I() : (O.current = !0, T.current = window.setTimeout(I, Ci(j.current))));
      }
    };
  }, [f, o, n, w, j]);
  return p.useMemo(() => i ? {
    reference: A
  } : {}, [i, A]);
}
const dl = () => {
}, yp = /* @__PURE__ */ p.createContext({
  delay: 0,
  initialDelay: 0,
  timeoutMs: 0,
  currentId: null,
  setCurrentId: dl,
  setState: dl,
  isInstantPhase: !1
}), Ww = () => p.useContext(yp);
function Uw(e) {
  const {
    children: t,
    delay: n,
    timeoutMs: o = 0
  } = e, [r, s] = p.useReducer((c, u) => ({
    ...c,
    ...u
  }), {
    delay: n,
    timeoutMs: o,
    initialDelay: n,
    currentId: null,
    isInstantPhase: !1
  }), a = p.useRef(null), i = p.useCallback((c) => {
    s({
      currentId: c
    });
  }, []);
  return un(() => {
    r.currentId ? a.current === null ? a.current = r.currentId : r.isInstantPhase || s({
      isInstantPhase: !0
    }) : (r.isInstantPhase && s({
      isInstantPhase: !1
    }), a.current = null);
  }, [r.currentId, r.isInstantPhase]), /* @__PURE__ */ l.jsx(yp.Provider, {
    value: p.useMemo(() => ({
      ...r,
      setState: s,
      setCurrentId: i
    }), [r, i]),
    children: t
  });
}
function Kw(e, t) {
  t === void 0 && (t = {});
  const {
    open: n,
    onOpenChange: o,
    floatingId: r
  } = e, {
    id: s,
    enabled: a = !0
  } = t, i = s ?? r, c = Ww(), {
    currentId: u,
    setCurrentId: f,
    initialDelay: m,
    setState: d,
    timeoutMs: h
  } = c;
  return un(() => {
    a && u && (d({
      delay: {
        open: 1,
        close: zs(m, "close")
      }
    }), u !== i && o(!1));
  }, [a, i, o, d, u, m]), un(() => {
    function g() {
      o(!1), d({
        delay: m,
        currentId: null
      });
    }
    if (a && u && !n && u === i) {
      if (h) {
        const v = window.setTimeout(g, h);
        return () => {
          clearTimeout(v);
        };
      }
      g();
    }
  }, [a, n, d, u, i, o, m, h]), un(() => {
    a && (f === dl || !n || f(i));
  }, [a, n, f, i]), c;
}
function ji(e, t) {
  if (!e || !t)
    return !1;
  const n = t.getRootNode == null ? void 0 : t.getRootNode();
  if (e.contains(t))
    return !0;
  if (n && na(n)) {
    let o = t;
    for (; o; ) {
      if (e === o)
        return !0;
      o = o.parentNode || o.host;
    }
  }
  return !1;
}
function Gw(e) {
  return "composedPath" in e ? e.composedPath()[0] : e.target;
}
const Yw = {
  pointerdown: "onPointerDown",
  mousedown: "onMouseDown",
  click: "onClick"
}, Xw = {
  pointerdown: "onPointerDownCapture",
  mousedown: "onMouseDownCapture",
  click: "onClickCapture"
}, ad = (e) => {
  var t, n;
  return {
    escapeKey: typeof e == "boolean" ? e : (t = e?.escapeKey) != null ? t : !1,
    outsidePress: typeof e == "boolean" ? e : (n = e?.outsidePress) != null ? n : !0
  };
};
function Jw(e, t) {
  t === void 0 && (t = {});
  const {
    open: n,
    onOpenChange: o,
    elements: r,
    dataRef: s
  } = e, {
    enabled: a = !0,
    escapeKey: i = !0,
    outsidePress: c = !0,
    outsidePressEvent: u = "pointerdown",
    referencePress: f = !1,
    referencePressEvent: m = "pointerdown",
    ancestorScroll: d = !1,
    bubbles: h,
    capture: g
  } = t, v = lc(), b = sn(typeof c == "function" ? c : () => !1), w = typeof c == "function" ? b : c, j = p.useRef(!1), {
    escapeKey: S,
    outsidePress: C
  } = ad(h), {
    escapeKey: E,
    outsidePress: T
  } = ad(g), D = p.useRef(!1), x = sn((L) => {
    var V;
    if (!n || !a || !i || L.key !== "Escape" || D.current)
      return;
    const A = (V = s.current.floatingContext) == null ? void 0 : V.nodeId, R = v ? _s(v.nodesRef.current, A) : [];
    if (!S && (L.stopPropagation(), R.length > 0)) {
      let P = !0;
      if (R.forEach(($) => {
        var I;
        if ((I = $.context) != null && I.open && !$.context.dataRef.current.__escapeKeyBubbles) {
          P = !1;
          return;
        }
      }), !P)
        return;
    }
    o(!1, Bb(L) ? L.nativeEvent : L, "escape-key");
  }), M = sn((L) => {
    var V;
    const A = () => {
      var R;
      x(L), (R = qo(L)) == null || R.removeEventListener("keydown", A);
    };
    (V = qo(L)) == null || V.addEventListener("keydown", A);
  }), O = sn((L) => {
    var V;
    const A = s.current.insideReactTree;
    s.current.insideReactTree = !1;
    const R = j.current;
    if (j.current = !1, u === "click" && R || A || typeof w == "function" && !w(L))
      return;
    const P = qo(L), $ = "[" + cc("inert") + "]", I = fo(r.floating).querySelectorAll($);
    let z = Be(P) ? P : null;
    for (; z && !Wn(z); ) {
      const re = Xn(z);
      if (Wn(re) || !Be(re))
        break;
      z = re;
    }
    if (I.length && Be(P) && !$b(P) && // Clicked on a direct ancestor (e.g. FloatingOverlay).
    !qr(P, r.floating) && // If the target root element contains none of the markers, then the
    // element was injected after the floating element rendered.
    Array.from(I).every((re) => !qr(z, re)))
      return;
    if (tn(P) && F) {
      const re = Wn(P), se = Jt(P), te = /auto|scroll/, Q = re || te.test(se.overflowX), fe = re || te.test(se.overflowY), J = Q && P.clientWidth > 0 && P.scrollWidth > P.clientWidth, W = fe && P.clientHeight > 0 && P.scrollHeight > P.clientHeight, ne = se.direction === "rtl", ue = W && (ne ? L.offsetX <= P.offsetWidth - P.clientWidth : L.offsetX > P.clientWidth), ve = J && L.offsetY > P.clientHeight;
      if (ue || ve)
        return;
    }
    const H = (V = s.current.floatingContext) == null ? void 0 : V.nodeId, q = v && _s(v.nodesRef.current, H).some((re) => {
      var se;
      return wi(L, (se = re.context) == null ? void 0 : se.elements.floating);
    });
    if (wi(L, r.floating) || wi(L, r.domReference) || q)
      return;
    const G = v ? _s(v.nodesRef.current, H) : [];
    if (G.length > 0) {
      let re = !0;
      if (G.forEach((se) => {
        var te;
        if ((te = se.context) != null && te.open && !se.context.dataRef.current.__outsidePressBubbles) {
          re = !1;
          return;
        }
      }), !re)
        return;
    }
    o(!1, L, "outside-press");
  }), _ = sn((L) => {
    var V;
    const A = () => {
      var R;
      O(L), (R = qo(L)) == null || R.removeEventListener(u, A);
    };
    (V = qo(L)) == null || V.addEventListener(u, A);
  });
  p.useEffect(() => {
    if (!n || !a)
      return;
    s.current.__escapeKeyBubbles = S, s.current.__outsidePressBubbles = C;
    let L = -1;
    function V(I) {
      o(!1, I, "ancestor-scroll");
    }
    function A() {
      window.clearTimeout(L), D.current = !0;
    }
    function R() {
      L = window.setTimeout(
        () => {
          D.current = !1;
        },
        // 0ms or 1ms don't work in Safari. 5ms appears to consistently work.
        // Only apply to WebKit for the test to remain 0ms.
        Ea() ? 5 : 0
      );
    }
    const P = fo(r.floating);
    i && (P.addEventListener("keydown", E ? M : x, E), P.addEventListener("compositionstart", A), P.addEventListener("compositionend", R)), w && P.addEventListener(u, T ? _ : O, T);
    let $ = [];
    return d && (Be(r.domReference) && ($ = Sn(r.domReference)), Be(r.floating) && ($ = $.concat(Sn(r.floating))), !Be(r.reference) && r.reference && r.reference.contextElement && ($ = $.concat(Sn(r.reference.contextElement)))), $ = $.filter((I) => {
      var z;
      return I !== ((z = P.defaultView) == null ? void 0 : z.visualViewport);
    }), $.forEach((I) => {
      I.addEventListener("scroll", V);
    }), () => {
      i && (P.removeEventListener("keydown", E ? M : x, E), P.removeEventListener("compositionstart", A), P.removeEventListener("compositionend", R)), w && P.removeEventListener(u, T ? _ : O, T), $.forEach((I) => {
        I.removeEventListener("scroll", V);
      }), window.clearTimeout(L);
    };
  }, [s, r, i, w, u, n, o, d, a, S, C, x, E, M, O, T, _]), p.useEffect(() => {
    s.current.insideReactTree = !1;
  }, [s, w, u]);
  const B = p.useMemo(() => ({
    onKeyDown: x,
    ...f && {
      [Yw[m]]: (L) => {
        o(!1, L.nativeEvent, "reference-press");
      },
      ...m !== "click" && {
        onClick(L) {
          o(!1, L.nativeEvent, "reference-press");
        }
      }
    }
  }), [x, o, f, m]), F = p.useMemo(() => {
    function L(V) {
      V.button === 0 && (j.current = !0);
    }
    return {
      onKeyDown: x,
      onMouseDown: L,
      onMouseUp: L,
      [Xw[u]]: () => {
        s.current.insideReactTree = !0;
      }
    };
  }, [x, u, s]);
  return p.useMemo(() => a ? {
    reference: B,
    floating: F
  } : {}, [a, B, F]);
}
function Zw(e) {
  const {
    open: t = !1,
    onOpenChange: n,
    elements: o
  } = e, r = gp(), s = p.useRef({}), [a] = p.useState(() => Vw()), i = ic() != null, [c, u] = p.useState(o.reference), f = sn((h, g, v) => {
    s.current.openEvent = h ? g : void 0, a.emit("openchange", {
      open: h,
      event: g,
      reason: v,
      nested: i
    }), n?.(h, g, v);
  }), m = p.useMemo(() => ({
    setPositionReference: u
  }), []), d = p.useMemo(() => ({
    reference: c || o.reference || null,
    floating: o.floating || null,
    domReference: o.reference
  }), [c, o.reference, o.floating]);
  return p.useMemo(() => ({
    dataRef: s,
    open: t,
    onOpenChange: f,
    elements: d,
    events: a,
    floatingId: r,
    refs: m
  }), [t, f, d, a, r, m]);
}
function Pa(e) {
  var t, n;
  let {
    elements: o,
    ...r
  } = e === void 0 ? {} : e;
  const {
    nodeId: s
  } = r, a = Zw({
    ...r,
    elements: {
      reference: (t = o?.reference) != null ? t : null,
      floating: (n = o?.floating) != null ? n : null
    }
  }), i = r.rootContext || a, c = i.elements, [u, f] = p.useState(null), [m, d] = p.useState(null), g = c?.domReference || u, v = p.useRef(null), b = lc();
  un(() => {
    g && (v.current = g);
  }, [g]);
  const w = Aw({
    ...r,
    elements: {
      ...c,
      ...m && {
        reference: m
      }
    }
  }), j = p.useCallback((D) => {
    const x = Be(D) ? {
      getBoundingClientRect: () => D.getBoundingClientRect(),
      getClientRects: () => D.getClientRects(),
      contextElement: D
    } : D;
    d(x), w.refs.setReference(x);
  }, [w.refs]), S = p.useCallback((D) => {
    (Be(D) || D === null) && (v.current = D, f(D)), (Be(w.refs.reference.current) || w.refs.reference.current === null || // Don't allow setting virtual elements using the old technique back to
    // `null` to support `positionReference` + an unstable `reference`
    // callback ref.
    D !== null && !Be(D)) && w.refs.setReference(D);
  }, [w.refs]), C = p.useMemo(() => ({
    ...w.refs,
    setReference: S,
    setPositionReference: j,
    domReference: v
  }), [w.refs, S, j]), E = p.useMemo(() => ({
    ...w.elements,
    domReference: g
  }), [w.elements, g]), T = p.useMemo(() => ({
    ...w,
    ...i,
    refs: C,
    elements: E,
    nodeId: s
  }), [w, C, E, s, i]);
  return un(() => {
    i.dataRef.current.floatingContext = T;
    const D = b?.nodesRef.current.find((x) => x.id === s);
    D && (D.context = T);
  }), p.useMemo(() => ({
    ...w,
    context: T,
    refs: C,
    elements: E
  }), [w, C, E, T]);
}
function ki() {
  return Db() && Ib();
}
function Qw(e, t) {
  t === void 0 && (t = {});
  const {
    open: n,
    onOpenChange: o,
    events: r,
    dataRef: s,
    elements: a
  } = e, {
    enabled: i = !0,
    visibleOnly: c = !0
  } = t, u = p.useRef(!1), f = p.useRef(-1), m = p.useRef(!0);
  p.useEffect(() => {
    if (!i) return;
    const h = pt(a.domReference);
    function g() {
      !n && tn(a.domReference) && a.domReference === Ku(fo(a.domReference)) && (u.current = !0);
    }
    function v() {
      m.current = !0;
    }
    function b() {
      m.current = !1;
    }
    return h.addEventListener("blur", g), ki() && (h.addEventListener("keydown", v, !0), h.addEventListener("pointerdown", b, !0)), () => {
      h.removeEventListener("blur", g), ki() && (h.removeEventListener("keydown", v, !0), h.removeEventListener("pointerdown", b, !0));
    };
  }, [a.domReference, n, i]), p.useEffect(() => {
    if (!i) return;
    function h(g) {
      let {
        reason: v
      } = g;
      (v === "reference-press" || v === "escape-key") && (u.current = !0);
    }
    return r.on("openchange", h), () => {
      r.off("openchange", h);
    };
  }, [r, i]), p.useEffect(() => () => {
    wt(f);
  }, []);
  const d = p.useMemo(() => ({
    onMouseLeave() {
      u.current = !1;
    },
    onFocus(h) {
      if (u.current) return;
      const g = qo(h.nativeEvent);
      if (c && Be(g)) {
        if (ki() && !h.relatedTarget) {
          if (!m.current && !_b(g))
            return;
        } else if (!Fb(g))
          return;
      }
      o(!0, h.nativeEvent, "focus");
    },
    onBlur(h) {
      u.current = !1;
      const g = h.relatedTarget, v = h.nativeEvent, b = Be(g) && g.hasAttribute(cc("focus-guard")) && g.getAttribute("data-type") === "outside";
      f.current = window.setTimeout(() => {
        var w;
        const j = Ku(a.domReference ? a.domReference.ownerDocument : document);
        !g && j === a.domReference || qr((w = s.current.floatingContext) == null ? void 0 : w.refs.floating.current, j) || qr(a.domReference, j) || b || o(!1, v, "focus");
      });
    }
  }), [s, a.domReference, o, c]);
  return p.useMemo(() => i ? {
    reference: d
  } : {}, [i, d]);
}
function Ei(e, t, n) {
  const o = /* @__PURE__ */ new Map(), r = n === "item";
  let s = e;
  if (r && e) {
    const {
      [td]: a,
      [nd]: i,
      ...c
    } = e;
    s = c;
  }
  return {
    ...n === "floating" && {
      tabIndex: -1,
      [$w]: ""
    },
    ...s,
    ...t.map((a) => {
      const i = a ? a[n] : null;
      return typeof i == "function" ? e ? i(e) : null : i;
    }).concat(e).reduce((a, i) => (i && Object.entries(i).forEach((c) => {
      let [u, f] = c;
      if (!(r && [td, nd].includes(u)))
        if (u.indexOf("on") === 0) {
          if (o.has(u) || o.set(u, []), typeof f == "function") {
            var m;
            (m = o.get(u)) == null || m.push(f), a[u] = function() {
              for (var d, h = arguments.length, g = new Array(h), v = 0; v < h; v++)
                g[v] = arguments[v];
              return (d = o.get(u)) == null ? void 0 : d.map((b) => b(...g)).find((b) => b !== void 0);
            };
          }
        } else
          a[u] = f;
    }), a), {})
  };
}
function bp(e) {
  e === void 0 && (e = []);
  const t = e.map((i) => i?.reference), n = e.map((i) => i?.floating), o = e.map((i) => i?.item), r = p.useCallback(
    (i) => Ei(i, e, "reference"),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    t
  ), s = p.useCallback(
    (i) => Ei(i, e, "floating"),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    n
  ), a = p.useCallback(
    (i) => Ei(i, e, "item"),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    o
  );
  return p.useMemo(() => ({
    getReferenceProps: r,
    getFloatingProps: s,
    getItemProps: a
  }), [r, s, a]);
}
const ex = /* @__PURE__ */ new Map([["select", "listbox"], ["combobox", "listbox"], ["label", !1]]);
function tx(e, t) {
  var n, o;
  t === void 0 && (t = {});
  const {
    open: r,
    elements: s,
    floatingId: a
  } = e, {
    enabled: i = !0,
    role: c = "dialog"
  } = t, u = gp(), f = ((n = s.domReference) == null ? void 0 : n.id) || u, m = p.useMemo(() => {
    var j;
    return ((j = zb(s.floating)) == null ? void 0 : j.id) || a;
  }, [s.floating, a]), d = (o = ex.get(c)) != null ? o : c, g = ic() != null, v = p.useMemo(() => d === "tooltip" || c === "label" ? {
    ["aria-" + (c === "label" ? "labelledby" : "describedby")]: r ? m : void 0
  } : {
    "aria-expanded": r ? "true" : "false",
    "aria-haspopup": d === "alertdialog" ? "dialog" : d,
    "aria-controls": r ? m : void 0,
    ...d === "listbox" && {
      role: "combobox"
    },
    ...d === "menu" && {
      id: f
    },
    ...d === "menu" && g && {
      role: "menuitem"
    },
    ...c === "select" && {
      "aria-autocomplete": "none"
    },
    ...c === "combobox" && {
      "aria-autocomplete": "list"
    }
  }, [d, m, g, r, f, c]), b = p.useMemo(() => {
    const j = {
      id: m,
      ...d && {
        role: d
      }
    };
    return d === "tooltip" || c === "label" ? j : {
      ...j,
      ...d === "menu" && {
        "aria-labelledby": f
      }
    };
  }, [d, m, f, c]), w = p.useCallback((j) => {
    let {
      active: S,
      selected: C
    } = j;
    const E = {
      role: "option",
      ...S && {
        id: m + "-fui-option"
      }
    };
    switch (c) {
      case "select":
      case "combobox":
        return {
          ...E,
          "aria-selected": C
        };
    }
    return {};
  }, [m, c]);
  return p.useMemo(() => i ? {
    reference: v,
    floating: b,
    item: w
  } : {}, [i, v, b, w]);
}
function wp(e, t, n) {
  return n === void 0 && (n = !0), e.filter((r) => {
    var s;
    return r.parentId === t && (!n || ((s = r.context) == null ? void 0 : s.open));
  }).flatMap((r) => [r, ...wp(e, r.id, n)]);
}
function id(e, t) {
  const [n, o] = e;
  let r = !1;
  const s = t.length;
  for (let a = 0, i = s - 1; a < s; i = a++) {
    const [c, u] = t[a] || [0, 0], [f, m] = t[i] || [0, 0];
    u >= o != m >= o && n <= (f - c) * (o - u) / (m - u) + c && (r = !r);
  }
  return r;
}
function nx(e, t) {
  return e[0] >= t.x && e[0] <= t.x + t.width && e[1] >= t.y && e[1] <= t.y + t.height;
}
function xp(e) {
  e === void 0 && (e = {});
  const {
    buffer: t = 0.5,
    blockPointerEvents: n = !1,
    requireIntent: o = !0
  } = e, r = {
    current: -1
  };
  let s = !1, a = null, i = null, c = typeof performance < "u" ? performance.now() : 0;
  function u(m, d) {
    const h = performance.now(), g = h - c;
    if (a === null || i === null || g === 0)
      return a = m, i = d, c = h, null;
    const v = m - a, b = d - i, j = Math.sqrt(v * v + b * b) / g;
    return a = m, i = d, c = h, j;
  }
  const f = (m) => {
    let {
      x: d,
      y: h,
      placement: g,
      elements: v,
      onClose: b,
      nodeId: w,
      tree: j
    } = m;
    return function(C) {
      function E() {
        wt(r), b();
      }
      if (wt(r), !v.domReference || !v.floating || g == null || d == null || h == null)
        return;
      const {
        clientX: T,
        clientY: D
      } = C, x = [T, D], M = Gw(C), O = C.type === "mouseleave", _ = ji(v.floating, M), B = ji(v.domReference, M), F = v.domReference.getBoundingClientRect(), L = v.floating.getBoundingClientRect(), V = g.split("-")[0], A = d > L.right - L.width / 2, R = h > L.bottom - L.height / 2, P = nx(x, F), $ = L.width > F.width, I = L.height > F.height, z = ($ ? F : L).left, H = ($ ? F : L).right, q = (I ? F : L).top, G = (I ? F : L).bottom;
      if (_ && (s = !0, !O))
        return;
      if (B && (s = !1), B && !O) {
        s = !0;
        return;
      }
      if (O && Be(C.relatedTarget) && ji(v.floating, C.relatedTarget) || j && wp(j.nodesRef.current, w).length)
        return;
      if (V === "top" && h >= F.bottom - 1 || V === "bottom" && h <= F.top + 1 || V === "left" && d >= F.right - 1 || V === "right" && d <= F.left + 1)
        return E();
      let re = [];
      switch (V) {
        case "top":
          re = [[z, F.top + 1], [z, L.bottom - 1], [H, L.bottom - 1], [H, F.top + 1]];
          break;
        case "bottom":
          re = [[z, L.top + 1], [z, F.bottom - 1], [H, F.bottom - 1], [H, L.top + 1]];
          break;
        case "left":
          re = [[L.right - 1, G], [L.right - 1, q], [F.left + 1, q], [F.left + 1, G]];
          break;
        case "right":
          re = [[F.right - 1, G], [F.right - 1, q], [L.left + 1, q], [L.left + 1, G]];
          break;
      }
      function se(te) {
        let [Q, fe] = te;
        switch (V) {
          case "top": {
            const J = [$ ? Q + t / 2 : A ? Q + t * 4 : Q - t * 4, fe + t + 1], W = [$ ? Q - t / 2 : A ? Q + t * 4 : Q - t * 4, fe + t + 1], ne = [[L.left, A || $ ? L.bottom - t : L.top], [L.right, A ? $ ? L.bottom - t : L.top : L.bottom - t]];
            return [J, W, ...ne];
          }
          case "bottom": {
            const J = [$ ? Q + t / 2 : A ? Q + t * 4 : Q - t * 4, fe - t], W = [$ ? Q - t / 2 : A ? Q + t * 4 : Q - t * 4, fe - t], ne = [[L.left, A || $ ? L.top + t : L.bottom], [L.right, A ? $ ? L.top + t : L.bottom : L.top + t]];
            return [J, W, ...ne];
          }
          case "left": {
            const J = [Q + t + 1, I ? fe + t / 2 : R ? fe + t * 4 : fe - t * 4], W = [Q + t + 1, I ? fe - t / 2 : R ? fe + t * 4 : fe - t * 4];
            return [...[[R || I ? L.right - t : L.left, L.top], [R ? I ? L.right - t : L.left : L.right - t, L.bottom]], J, W];
          }
          case "right": {
            const J = [Q - t, I ? fe + t / 2 : R ? fe + t * 4 : fe - t * 4], W = [Q - t, I ? fe - t / 2 : R ? fe + t * 4 : fe - t * 4], ne = [[R || I ? L.left + t : L.right, L.top], [R ? I ? L.left + t : L.right : L.left + t, L.bottom]];
            return [J, W, ...ne];
          }
        }
      }
      if (!id([T, D], re)) {
        if (s && !P)
          return E();
        if (!O && o) {
          const te = u(C.clientX, C.clientY);
          if (te !== null && te < 0.1)
            return E();
        }
        id([T, D], se([d, h])) ? !s && o && (r.current = window.setTimeout(E, 40)) : E();
      }
    };
  };
  return f.__options = {
    blockPointerEvents: n
  }, f;
}
const Sp = {
  scrollHideDelay: 1e3,
  type: "hover",
  scrollbars: "xy"
}, Cp = _e((e, { scrollbarSize: t, overscrollBehavior: n, scrollbars: o }) => {
  let r = n;
  return n && o && (o === "x" ? r = `${n} auto` : o === "y" && (r = `auto ${n}`)), { root: {
    "--scrollarea-scrollbar-size": Ae(t),
    "--scrollarea-over-scroll-behavior": r
  } };
}), ao = ce((e) => {
  const t = X("ScrollArea", Sp, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, scrollbarSize: i, vars: c, type: u, scrollHideDelay: f, viewportProps: m, viewportRef: d, onScrollPositionChange: h, children: g, offsetScrollbars: v, scrollbars: b, onBottomReached: w, onTopReached: j, onLeftReached: S, onRightReached: C, overscrollBehavior: E, startScrollPosition: T, verticalScrollbarPosition: D, attributes: x, ...M } = t, [O, _] = p.useState(!1), [B, F] = p.useState(!1), [L, V] = p.useState(!1), A = p.useRef(!0), R = p.useRef(!1), P = p.useRef(!0), $ = p.useRef(!1), I = Ne({
    name: "ScrollArea",
    props: t,
    classes: Ql,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: x,
    vars: c,
    varsResolver: Cp
  }), z = p.useRef(null), [H, q] = p.useState(null), G = p.useCallback((se) => {
    q((te) => te === se ? te : se);
  }, []), re = hp([
    d,
    z,
    G
  ]);
  return Yn(v === "present" ? H : null, () => {
    const se = z.current;
    se && (F(se.scrollHeight > se.clientHeight), V(se.scrollWidth > se.clientWidth));
  }), rr(() => {
    T && z.current && z.current.scrollTo({
      left: T.x ?? 0,
      top: T.y ?? 0
    });
  }, []), /* @__PURE__ */ l.jsxs(Wf, {
    getStyles: I,
    type: u === "never" ? "always" : u,
    scrollHideDelay: f,
    scrollbars: b,
    ...I("root"),
    ...M,
    children: [
      /* @__PURE__ */ l.jsx(tp, {
        ...m,
        ...I("viewport", { style: m?.style }),
        ref: re,
        "data-offset-scrollbars": v === !0 ? "xy" : v || void 0,
        "data-scrollbars": b || void 0,
        "data-vertical-scrollbar-position": D || void 0,
        "data-horizontal-hidden": v === "present" && !L ? "true" : void 0,
        "data-vertical-hidden": v === "present" && !B ? "true" : void 0,
        onScroll: (se) => {
          m?.onScroll?.(se), h?.({
            x: se.currentTarget.scrollLeft,
            y: se.currentTarget.scrollTop
          });
          const { scrollTop: te, scrollHeight: Q, clientHeight: fe, scrollLeft: J, scrollWidth: W, clientWidth: ne } = se.currentTarget, ue = te - (Q - fe) >= -0.8, ve = te === 0;
          ue && !R.current && w?.(), ve && !A.current && j?.(), R.current = ue, A.current = ve;
          const ee = J - (W - ne) >= -0.8, K = J === 0;
          ee && !$.current && C?.(), K && !P.current && S?.(), $.current = ee, P.current = K;
        },
        children: g
      }),
      (b === "xy" || b === "x") && /* @__PURE__ */ l.jsx(rl, {
        ...I("scrollbar"),
        orientation: "horizontal",
        "data-vertical-scrollbar-position": D || void 0,
        "data-hidden": u === "never" || v === "present" && !L ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => _(!0),
        onMouseLeave: () => _(!1),
        children: /* @__PURE__ */ l.jsx(sl, { ...I("thumb") })
      }),
      (b === "xy" || b === "y") && /* @__PURE__ */ l.jsx(rl, {
        ...I("scrollbar"),
        orientation: "vertical",
        "data-vertical-scrollbar-position": D || void 0,
        "data-hidden": u === "never" || v === "present" && !B ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => _(!0),
        onMouseLeave: () => _(!1),
        children: /* @__PURE__ */ l.jsx(sl, { ...I("thumb") })
      }),
      /* @__PURE__ */ l.jsx(db, {
        ...I("corner"),
        "data-vertical-scrollbar-position": D || void 0,
        "data-hovered": O || void 0,
        "data-hidden": u === "never" || void 0
      })
    ]
  });
});
ao.displayName = "@mantine/core/ScrollArea";
const uc = ce((e) => {
  const { children: t, classNames: n, styles: o, scrollbarSize: r, scrollHideDelay: s, type: a, dir: i, offsetScrollbars: c, overscrollBehavior: u, viewportRef: f, onScrollPositionChange: m, unstyled: d, variant: h, viewportProps: g, scrollbars: v, style: b, vars: w, onBottomReached: j, onTopReached: S, startScrollPosition: C, verticalScrollbarPosition: E, onOverflowChange: T, ...D } = X("ScrollAreaAutosize", Sp, e), x = p.useRef(null), [M, O] = p.useState(null), _ = p.useCallback((A) => {
    O((R) => R === A ? R : A);
  }, []), B = hp([
    f,
    x,
    _
  ]), F = p.useRef(!1), L = p.useRef(!1), V = p.useEffectEvent(() => {
    const A = x.current;
    if (!A || !T) return;
    const R = A.scrollHeight > A.clientHeight;
    R !== F.current && (L.current ? T(R) : (L.current = !0, R && T(!0)), F.current = R);
  });
  return Yn(T ? M : null, V), /* @__PURE__ */ l.jsx(oe, {
    ...D,
    variant: h,
    style: [{
      display: "flex",
      overflow: "hidden"
    }, b],
    children: /* @__PURE__ */ l.jsx(oe, {
      style: {
        display: "flex",
        flexDirection: "column",
        flex: 1,
        overflow: "hidden",
        ...v === "y" && { minWidth: 0 },
        ...v === "x" && { minHeight: 0 },
        ...v === "xy" && {
          minWidth: 0,
          minHeight: 0
        },
        ...v === !1 && {
          minWidth: 0,
          minHeight: 0
        }
      },
      children: /* @__PURE__ */ l.jsx(ao, {
        classNames: n,
        styles: o,
        scrollHideDelay: s,
        scrollbarSize: r,
        type: a,
        dir: i,
        offsetScrollbars: c,
        overscrollBehavior: u,
        viewportRef: B,
        onScrollPositionChange: m,
        unstyled: d,
        variant: h,
        viewportProps: g,
        vars: w,
        scrollbars: v,
        onBottomReached: j,
        onTopReached: S,
        startScrollPosition: C,
        verticalScrollbarPosition: E,
        "data-autosize": "true",
        children: t
      })
    })
  });
});
ao.classes = Ql;
ao.varsResolver = Cp;
uc.displayName = "@mantine/core/ScrollAreaAutosize";
uc.classes = Ql;
ao.Autosize = uc;
var jp = { root: "m_515a97f8" };
const dc = ce((e) => {
  const t = X("VisuallyHidden", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, attributes: c, ...u } = t, f = Ne({
    name: "VisuallyHidden",
    classes: jp,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: c
  });
  return /* @__PURE__ */ l.jsx(oe, {
    component: "span",
    ...f("root"),
    ...u
  });
});
dc.classes = jp;
dc.displayName = "@mantine/core/VisuallyHidden";
function ld(e, t, n, o) {
  return e === "center" || o === "center" ? { top: t } : e === "end" ? { bottom: n } : e === "start" ? { top: n } : {};
}
function cd(e, t, n, o, r) {
  return e === "center" || o === "center" ? { left: t } : e === "end" ? { [r === "ltr" ? "right" : "left"]: n } : e === "start" ? { [r === "ltr" ? "left" : "right"]: n } : {};
}
const ox = {
  bottom: "borderTopLeftRadius",
  left: "borderTopRightRadius",
  right: "borderBottomLeftRadius",
  top: "borderBottomRightRadius"
};
function rx({ position: e, arrowSize: t, dir: n }) {
  const [o, r] = e.split("-");
  if (!r) return;
  const s = {
    width: t,
    height: t,
    position: "absolute"
  };
  if (o === "bottom") {
    const a = r === "start", i = a ? n === "ltr" ? "left" : "right" : n === "ltr" ? "right" : "left";
    return {
      ...s,
      top: -t,
      [i]: 0,
      clipPath: a !== (n === "rtl") ? "polygon(0% 0%, 0% 100%, 100% 100%)" : "polygon(100% 0%, 0% 100%, 100% 100%)"
    };
  }
  if (o === "top") {
    const a = r === "start", i = a ? n === "ltr" ? "left" : "right" : n === "ltr" ? "right" : "left";
    return {
      ...s,
      bottom: -t,
      [i]: 0,
      clipPath: a !== (n === "rtl") ? "polygon(0% 0%, 100% 0%, 0% 100%)" : "polygon(0% 0%, 100% 0%, 100% 100%)"
    };
  }
  if (o === "left") return {
    ...s,
    right: -t,
    [r === "start" ? "top" : "bottom"]: 0,
    clipPath: r === "start" ? "polygon(0% 0%, 100% 0%, 0% 100%)" : "polygon(0% 0%, 0% 100%, 100% 100%)"
  };
  if (o === "right") return {
    ...s,
    left: -t,
    [r === "start" ? "top" : "bottom"]: 0,
    clipPath: r === "start" ? "polygon(0% 0%, 100% 0%, 100% 100%)" : "polygon(100% 0%, 0% 100%, 100% 100%)"
  };
}
function sx({ position: e, arrowSize: t, arrowOffset: n, arrowRadius: o, arrowPosition: r, arrowX: s, arrowY: a, dir: i }) {
  if (r === "merge") {
    const d = rx({
      position: e,
      arrowSize: t,
      dir: i
    });
    if (d) return d;
  }
  const [c, u = "center"] = e.split("-"), f = {
    width: t,
    height: t,
    transform: "rotate(45deg)",
    position: "absolute",
    [ox[c]]: o
  }, m = -t / 2;
  return c === "left" ? {
    ...f,
    ...ld(u, a, n, r),
    right: m,
    borderLeftColor: "transparent",
    borderBottomColor: "transparent",
    clipPath: "polygon(100% 0, 0 0, 100% 100%)"
  } : c === "right" ? {
    ...f,
    ...ld(u, a, n, r),
    left: m,
    borderRightColor: "transparent",
    borderTopColor: "transparent",
    clipPath: "polygon(0 100%, 0 0, 100% 100%)"
  } : c === "top" ? {
    ...f,
    ...cd(u, s, n, r, i),
    bottom: m,
    borderTopColor: "transparent",
    borderLeftColor: "transparent",
    clipPath: "polygon(0 100%, 100% 100%, 100% 0)"
  } : c === "bottom" ? {
    ...f,
    ...cd(u, s, n, r, i),
    top: m,
    borderBottomColor: "transparent",
    borderRightColor: "transparent",
    clipPath: "polygon(0 100%, 0 0, 100% 0)"
  } : {};
}
function kp({ position: e, dir: t }) {
  const [n, o] = e.split("-");
  if (!o) return;
  const r = o === "start" && t === "ltr" || o === "end" && t === "rtl";
  if (n === "bottom") return r ? { borderTopLeftRadius: 0 } : { borderTopRightRadius: 0 };
  if (n === "top") return r ? { borderBottomLeftRadius: 0 } : { borderBottomRightRadius: 0 };
  if (n === "left") return o === "start" ? { borderTopRightRadius: 0 } : { borderBottomRightRadius: 0 };
  if (n === "right") return o === "start" ? { borderTopLeftRadius: 0 } : { borderBottomLeftRadius: 0 };
}
function aa({ position: e, arrowSize: t, arrowOffset: n, arrowRadius: o, arrowPosition: r, visible: s, arrowX: a, arrowY: i, style: c, ...u }) {
  const { dir: f } = en();
  return s ? /* @__PURE__ */ l.jsx("div", {
    role: "presentation",
    ...u,
    style: {
      ...c,
      ...sx({
        position: e,
        arrowSize: t,
        arrowOffset: n,
        arrowRadius: o,
        arrowPosition: r,
        dir: f,
        arrowX: a,
        arrowY: i
      })
    }
  }) : null;
}
aa.displayName = "@mantine/core/FloatingArrow";
function fc(e, t) {
  if (e === "rtl" && (t.includes("right") || t.includes("left"))) {
    const [n, o] = t.split("-"), r = n === "right" ? "left" : "right";
    return o === void 0 ? r : `${r}-${o}`;
  }
  return t;
}
function ax({ open: e, close: t, openDelay: n, closeDelay: o }) {
  const r = p.useRef(-1), s = p.useRef(-1), a = () => {
    window.clearTimeout(r.current), window.clearTimeout(s.current);
  }, i = () => {
    a(), n === 0 || n === void 0 ? e() : r.current = window.setTimeout(e, n);
  }, c = () => {
    a(), o === 0 || o === void 0 ? t() : s.current = window.setTimeout(t, o);
  };
  return p.useEffect(() => a, []), {
    openDropdown: i,
    closeDropdown: c
  };
}
const ix = {
  duration: 100,
  transition: "fade"
};
function ud(e, t) {
  return {
    ...ix,
    ...t,
    ...e
  };
}
const [lx, Ta] = Qt("Popover component was not found in the tree");
function Ep({ childProps: e, disabled: t, opened: n, longPressDelay: o = 500, setReference: r, open: s }) {
  const a = p.useRef(!1), i = p.useRef(!1), c = p.useRef(null), u = p.useRef(t);
  u.current = t;
  const f = (g, v, b) => {
    r({
      getBoundingClientRect: () => ({
        x: g,
        y: v,
        width: 0,
        height: 0,
        top: v,
        left: g,
        right: g,
        bottom: v,
        toJSON: () => {
        }
      }),
      contextElement: b
    }), s();
  }, m = Ve(e.onMouseDown, (g) => {
    t || g.button === 2 && g.stopPropagation();
  }), d = Ve(e.onContextMenu, (g) => {
    t || g.defaultPrevented || (g.preventDefault(), !i.current && (f(g.clientX, g.clientY, g.currentTarget), a.current && (i.current = !0)));
  }), h = eb((g) => {
    if (u.current || i.current) return;
    const v = g, b = v.touches[0] ?? v.changedTouches[0];
    b && (f(b.clientX, b.clientY, c.current), i.current = !0);
  }, {
    threshold: o,
    events: ["touch"],
    cancelOnMove: !0,
    onStart: (g) => {
      a.current = !0, i.current = !1, c.current = g.currentTarget;
    },
    onFinish: (g) => {
      a.current = !1, i.current = !1, u.current || g.preventDefault();
    },
    onCancel: () => {
      a.current = !1, i.current = !1;
    }
  });
  return {
    onContextMenu: d,
    onMouseDown: m,
    onTouchStart: Ve(e.onTouchStart, h.onTouchStart),
    onTouchEnd: Ve(e.onTouchEnd, h.onTouchEnd),
    onTouchCancel: Ve(e.onTouchCancel, h.onTouchCancel),
    onTouchMove: Ve(e.onTouchMove, h.onTouchMove),
    style: t ? e.style : {
      ...e.style,
      WebkitTouchCallout: "none",
      WebkitUserSelect: "none",
      userSelect: "none"
    },
    "data-expanded": n ? !0 : void 0
  };
}
function Rp(e) {
  const { children: t, disabled: n, longPressDelay: o } = X("PopoverContextMenu", null, e), r = Nn(t);
  if (!r) throw new Error("Popover.ContextMenu component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const s = Ta(), a = Ep({
    childProps: r.props,
    disabled: n || s.disabled,
    opened: s.opened,
    longPressDelay: o,
    setReference: s.reference,
    open: () => {
      s.opened || s.onToggle();
    }
  });
  return p.cloneElement(r, a);
}
Rp.displayName = "@mantine/core/PopoverContextMenu";
function Ma({ children: e, active: t = !0, refProp: n = "ref", innerRef: o }) {
  const r = zy(t), s = Ie(r, o), a = Nn(e);
  return a ? p.cloneElement(a, { [n]: s }) : e;
}
function Np(e) {
  return /* @__PURE__ */ l.jsx(dc, {
    tabIndex: -1,
    "data-autofocus": !0,
    ...e
  });
}
Ma.displayName = "@mantine/core/FocusTrap";
Np.displayName = "@mantine/core/FocusTrapInitialFocus";
Ma.InitialFocus = Np;
var Pp = {
  dropdown: "m_38a85659",
  arrow: "m_a31dc6c1",
  overlay: "m_3d7bc908"
};
const pc = ce((e) => {
  const t = X("PopoverDropdown", null, e), { className: n, style: o, vars: r, children: s, onKeyDownCapture: a, variant: i, classNames: c, styles: u, ref: f, ...m } = t, d = Ta(), { dir: h } = en(), g = d.arrowPosition === "merge" && d.withArrow ? kp({
    position: d.placement,
    dir: h
  }) : void 0, v = Of({
    opened: d.opened,
    shouldReturnFocus: d.returnFocus
  }), b = d.withRoles ? {
    "aria-labelledby": d.getTargetId(),
    id: d.getDropdownId(),
    role: "dialog",
    tabIndex: -1
  } : {}, w = Ie(f, d.floating);
  return d.disabled ? null : /* @__PURE__ */ l.jsx(or, {
    ...d.portalProps,
    withinPortal: d.withinPortal,
    children: /* @__PURE__ */ l.jsx(sr, {
      mounted: d.opened,
      ...d.transitionProps,
      transition: d.transitionProps?.transition || "fade",
      duration: d.transitionProps?.duration ?? 150,
      keepMounted: d.keepMounted,
      keepMountedMode: d.keepMountedMode,
      exitDuration: typeof d.transitionProps?.exitDuration == "number" ? d.transitionProps.exitDuration : d.transitionProps?.duration,
      children: (j) => /* @__PURE__ */ l.jsx(Ma, {
        active: d.trapFocus && d.opened,
        innerRef: w,
        children: /* @__PURE__ */ l.jsxs(oe, {
          ...b,
          ...m,
          variant: i,
          onKeyDownCapture: Ny(() => {
            d.onClose?.(), d.onDismiss?.();
          }, {
            active: d.closeOnEscape,
            onTrigger: v,
            onKeyDown: a
          }),
          "data-position": d.placement,
          "data-fixed": d.floatingStrategy === "fixed" || void 0,
          ...d.getStyles("dropdown", {
            className: n,
            props: t,
            classNames: c,
            styles: u,
            style: [
              {
                ...j,
                ...g,
                zIndex: d.zIndex,
                top: d.y ?? 0,
                left: d.x ?? 0,
                width: d.width === "target" ? void 0 : Ae(d.width),
                ...d.referenceHidden ? { display: "none" } : null
              },
              d.resolvedStyles?.dropdown,
              u?.dropdown,
              o
            ]
          }),
          children: [s, /* @__PURE__ */ l.jsx(aa, {
            ref: d.arrowRef,
            arrowX: d.arrowX,
            arrowY: d.arrowY,
            visible: d.withArrow,
            position: d.placement,
            arrowSize: d.arrowSize,
            arrowRadius: d.arrowRadius,
            arrowOffset: d.arrowOffset,
            arrowPosition: d.arrowPosition,
            ...d.getStyles("arrow", {
              props: t,
              classNames: c,
              styles: u
            })
          })]
        })
      })
    })
  });
});
pc.classes = Pp;
pc.displayName = "@mantine/core/PopoverDropdown";
const cx = {
  refProp: "ref",
  popupType: "dialog"
}, Tp = ce((e) => {
  const { children: t, refProp: n, popupType: o, ref: r, ...s } = X("PopoverTarget", cx, e), a = Nn(t);
  if (!a) throw new Error("Popover.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const i = s, c = Ta(), u = Ie(c.reference, wa(a), r), f = c.withRoles ? {
    "aria-haspopup": o,
    "aria-expanded": c.opened,
    "aria-controls": c.opened ? c.getDropdownId() : void 0,
    id: c.getTargetId()
  } : {}, m = a.props;
  return p.cloneElement(a, {
    ...i,
    ...f,
    ...c.targetProps,
    className: dn(c.targetProps.className, i.className, m.className),
    [n]: u,
    ...c.controlled ? null : { onClick: (d) => {
      c.onToggle(), m.onClick?.(d);
    } }
  });
});
Tp.displayName = "@mantine/core/PopoverTarget";
function ux(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function dx(e, t, n, o) {
  const r = ux(e.middlewares), s = [pp(e.offset), Ow()];
  if (r.flip && !n) {
    const a = typeof r.flip == "boolean" ? {} : r.flip, i = o ? {
      fallbackStrategy: "initialPlacement",
      ...a
    } : a;
    s.push(ul(i));
  }
  if (r.shift) {
    const a = typeof r.shift == "boolean" ? {} : r.shift;
    s.push(ac((i) => {
      const c = i.placement.startsWith("top") || i.placement.startsWith("bottom");
      return {
        limiter: Dw(),
        padding: 5,
        ...e.width === "target" && c ? { mainAxis: !1 } : null,
        ...a
      };
    }));
  }
  return r.inline && s.push(typeof r.inline == "boolean" ? _r() : _r(r.inline)), s.push(mp({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), (r.size || e.width === "target") && s.push(Lw({
    ...typeof r.size == "boolean" ? {} : r.size,
    apply({ rects: a, availableWidth: i, availableHeight: c, ...u }) {
      const f = t().refs.floating.current?.style ?? {};
      r.size && (typeof r.size == "object" && r.size.apply ? r.size.apply({
        rects: a,
        availableWidth: i,
        availableHeight: c,
        ...u
      }) : Object.assign(f, {
        maxWidth: `${i}px`,
        maxHeight: `${c}px`
      })), e.width === "target" && Object.assign(f, { width: `${a.reference.width}px` });
    }
  })), s;
}
function fx(e) {
  const [t, n] = We({
    value: e.opened,
    defaultValue: e.defaultOpened,
    finalValue: !1,
    onChange: e.onChange
  }), o = p.useRef(t), r = p.useRef(!1), [s, a] = p.useState(null), i = e.preventPositionChangeWhenVisible !== !1, c = p.useRef(t);
  t !== c.current && (c.current = t, t && s !== null && a(null));
  const u = p.useRef(e.position);
  e.position !== u.current && (u.current = e.position, r.current = !1, s !== null && a(null));
  const f = p.useCallback(() => a(null), []), m = () => {
    t && !e.disabled && n(!1);
  }, d = () => {
    e.disabled || n(!t);
  }, h = Pa({
    open: t,
    strategy: e.strategy,
    placement: i ? s ?? e.position : e.position,
    middleware: dx(e, () => h, i && s !== null, i),
    whileElementsMounted: e.keepMounted ? void 0 : cl
  });
  p.useEffect(() => {
    if (!e.keepMounted) return;
    const v = h.refs.reference.current, b = h.refs.floating.current;
    if (t && v && b) return cl(v, b, h.update);
  }, [
    e.keepMounted,
    t,
    h.update,
    h.elements.reference,
    h.elements.floating
  ]), rr(() => {
    if (!t) {
      r.current = !1;
      return;
    }
    if (!i || s !== null) return;
    const v = h.refs.floating.current;
    if (!(!v || v.offsetHeight === 0 || v.offsetWidth === 0)) {
      if (!r.current) {
        r.current = !0, h.update();
        return;
      }
      h.isPositioned && a(h.placement);
    }
  }, [
    i,
    t,
    h.isPositioned,
    h.placement,
    s,
    h.update
  ]);
  const g = p.useRef(h.placement);
  return rr(() => {
    g.current !== h.placement && (g.current = h.placement, e.onPositionChange?.(h.placement));
  }, [h.placement]), Gn(() => {
    t !== o.current && (t ? e.onOpen?.() : e.onClose?.()), o.current = t;
  }, [
    t,
    e.onClose,
    e.onOpen
  ]), {
    floating: h,
    controlled: typeof e.opened == "boolean",
    opened: t,
    onClose: m,
    onToggle: d,
    resetLockedPlacement: f
  };
}
const px = {
  position: "bottom",
  offset: 8,
  transitionProps: {
    transition: "fade",
    duration: 150
  },
  middlewares: {
    flip: !0,
    shift: !0,
    inline: !1
  },
  arrowSize: 7,
  arrowOffset: 5,
  arrowRadius: 0,
  arrowPosition: "side",
  closeOnClickOutside: !0,
  withinPortal: !0,
  closeOnEscape: !0,
  trapFocus: !1,
  withRoles: !0,
  returnFocus: !1,
  withOverlay: !1,
  hideDetached: !0,
  preventPositionChangeWhenVisible: !0,
  clickOutsideEvents: ["mousedown", "touchstart"],
  zIndex: oo("popover"),
  __staticSelector: "Popover",
  width: "max-content"
}, Mp = _e((e, { radius: t, shadow: n }) => ({ dropdown: {
  "--popover-radius": t === void 0 ? void 0 : bt(t),
  "--popover-shadow": Af(n)
} }));
function Oe(e) {
  const t = X("Popover", px, e), { children: n, position: o, offset: r, onPositionChange: s, opened: a, transitionProps: i, onExitTransitionEnd: c, onEnterTransitionEnd: u, width: f, middlewares: m, withArrow: d, arrowSize: h, arrowOffset: g, arrowRadius: v, arrowPosition: b, unstyled: w, classNames: j, styles: S, closeOnClickOutside: C, withinPortal: E, portalProps: T, closeOnEscape: D, clickOutsideEvents: x, trapFocus: M, onClose: O, onDismiss: _, onOpen: B, onChange: F, zIndex: L, radius: V, shadow: A, id: R, defaultOpened: P, __staticSelector: $, withRoles: I, disabled: z, returnFocus: H, variant: q, keepMounted: G, keepMountedMode: re, vars: se, floatingStrategy: te, withOverlay: Q, overlayProps: fe, hideDetached: J, attributes: W, preventPositionChangeWhenVisible: ne, ...ue } = t, ve = Ne({
    name: $,
    props: t,
    classes: Pp,
    classNames: j,
    styles: S,
    unstyled: w,
    attributes: W,
    rootSelector: "dropdown",
    vars: se,
    varsResolver: Mp
  }), { resolvedStyles: ee } = yr({
    classNames: j,
    styles: S,
    props: t
  }), K = p.useRef(null), [U, Y] = p.useState(null), [de, je] = p.useState(null), { dir: Te } = en(), ge = Kl(), we = St(R), ke = fx({
    middlewares: m,
    width: f,
    position: fc(Te, o),
    offset: typeof r == "number" ? r + (d ? h / 2 : 0) : r,
    arrowRef: K,
    arrowOffset: g,
    onPositionChange: s,
    opened: a,
    defaultOpened: P,
    onChange: F,
    onOpen: B,
    onClose: O,
    onDismiss: _,
    strategy: te,
    disabled: z,
    preventPositionChangeWhenVisible: ne,
    keepMounted: G
  });
  Lf(() => {
    C && (ke.onClose(), _?.());
  }, x, [U, de]);
  const ze = p.useCallback((kt) => {
    Y(kt), ke.floating.refs.setReference(kt);
  }, [ke.floating.refs.setReference]), be = p.useCallback((kt) => {
    je(kt), ke.floating.refs.setFloating(kt);
  }, [ke.floating.refs.setFloating]), jt = p.useCallback(() => {
    i?.onExited?.(), c?.(), ke.resetLockedPlacement();
  }, [
    i?.onExited,
    c,
    ke.resetLockedPlacement
  ]), Me = p.useCallback(() => {
    i?.onEntered?.(), u?.();
  }, [i?.onEntered, u]);
  return /* @__PURE__ */ l.jsxs(lx, {
    value: {
      returnFocus: H,
      disabled: z,
      controlled: ke.controlled,
      reference: ze,
      floating: be,
      x: ke.floating.x,
      y: ke.floating.y,
      arrowX: ke.floating?.middlewareData?.arrow?.x,
      arrowY: ke.floating?.middlewareData?.arrow?.y,
      opened: ke.opened,
      arrowRef: K,
      transitionProps: {
        ...i,
        onExited: jt,
        onEntered: Me
      },
      width: f,
      withArrow: d,
      arrowSize: h,
      arrowOffset: g,
      arrowRadius: v,
      arrowPosition: b,
      placement: ke.floating.placement,
      trapFocus: M,
      withinPortal: E,
      portalProps: T,
      zIndex: L,
      radius: V,
      shadow: A,
      closeOnEscape: D,
      onDismiss: _,
      onClose: ke.onClose,
      onToggle: ke.onToggle,
      getTargetId: () => we,
      getDropdownId: () => `${we}-dropdown`,
      withRoles: I,
      targetProps: ue,
      __staticSelector: $,
      classNames: j,
      styles: S,
      unstyled: w,
      variant: q,
      keepMounted: G,
      keepMountedMode: re,
      getStyles: ve,
      resolvedStyles: ee,
      floatingStrategy: te,
      referenceHidden: J && ge !== "test" ? ke.floating.middlewareData.hide?.referenceHidden : !1
    },
    children: [n, Q && /* @__PURE__ */ l.jsx(sr, {
      transition: "fade",
      mounted: ke.opened,
      duration: i?.duration || 250,
      exitDuration: i?.exitDuration || 250,
      children: (kt) => /* @__PURE__ */ l.jsx(or, {
        withinPortal: E,
        children: /* @__PURE__ */ l.jsx(wf, {
          ...fe,
          ...ve("overlay", {
            className: fe?.className,
            style: [kt, fe?.style]
          })
        })
      })
    })]
  });
}
Oe.Target = Tp;
Oe.Dropdown = pc;
Oe.ContextMenu = Rp;
Oe.varsResolver = Mp;
Oe.displayName = "@mantine/core/Popover";
Oe.extend = (e) => e;
Oe.withProps = (e) => {
  const t = (n) => /* @__PURE__ */ l.jsx(Oe, {
    ...e,
    ...n
  });
  return t.extend = Oe.extend, t.displayName = `WithProps(${Oe.displayName})`, t;
};
const [mx, Tn] = Qt("ModalBase component was not found in tree");
function hx({ opened: e, transitionDuration: t }) {
  const [n, o] = p.useState(e), r = p.useRef(-1), s = Gl() ? 0 : t;
  return p.useEffect(() => (e ? (o(!0), window.clearTimeout(r.current)) : s === 0 ? o(!1) : r.current = window.setTimeout(() => o(!1), s), () => window.clearTimeout(r.current)), [e, s]), n;
}
function gx({ id: e, transitionProps: t, opened: n, trapFocus: o, closeOnEscape: r, onClose: s, returnFocus: a, handledEscapeEvents: i }) {
  const c = St(e), [u, f] = p.useState(!1), [m, d] = p.useState(!1), h = typeof t?.duration == "number" ? t?.duration : 200, g = hx({
    opened: n,
    transitionDuration: h
  });
  return Hy("keydown", (v) => {
    v.key === "Escape" && r && !v.isComposing && n && !i?.has(v) && v.target?.getAttribute("data-mantine-stop-propagation") !== "true" && (i?.add(v), s());
  }, { capture: !0 }), Of({
    opened: n,
    shouldReturnFocus: o && a
  }), {
    _id: c,
    titleMounted: u,
    bodyMounted: m,
    shouldLockScroll: g,
    setTitleMounted: f,
    setBodyMounted: d
  };
}
var an = function() {
  return an = Object.assign || function(t) {
    for (var n, o = 1, r = arguments.length; o < r; o++) {
      n = arguments[o];
      for (var s in n) Object.prototype.hasOwnProperty.call(n, s) && (t[s] = n[s]);
    }
    return t;
  }, an.apply(this, arguments);
};
function Ap(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
function vx(e, t, n) {
  if (n || arguments.length === 2) for (var o = 0, r = t.length, s; o < r; o++)
    (s || !(o in t)) && (s || (s = Array.prototype.slice.call(t, 0, o)), s[o] = t[o]);
  return e.concat(s || Array.prototype.slice.call(t));
}
var Bs = "right-scroll-bar-position", Vs = "width-before-scroll-bar", yx = "with-scroll-bars-hidden", bx = "--removed-body-scroll-bar-size";
function Ri(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function wx(e, t) {
  var n = p.useState(function() {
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
var xx = typeof window < "u" ? p.useLayoutEffect : p.useEffect, dd = /* @__PURE__ */ new WeakMap();
function Sx(e, t) {
  var n = wx(null, function(o) {
    return e.forEach(function(r) {
      return Ri(r, o);
    });
  });
  return xx(function() {
    var o = dd.get(n);
    if (o) {
      var r = new Set(o), s = new Set(e), a = n.current;
      r.forEach(function(i) {
        s.has(i) || Ri(i, null);
      }), s.forEach(function(i) {
        r.has(i) || Ri(i, a);
      });
    }
    dd.set(n, e);
  }, [e]), n;
}
function Cx(e) {
  return e;
}
function jx(e, t) {
  t === void 0 && (t = Cx);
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
        var f = a;
        a = [], f.forEach(s);
      }, u = function() {
        return Promise.resolve().then(c);
      };
      u(), n = {
        push: function(f) {
          a.push(f), u();
        },
        filter: function(f) {
          return a = a.filter(f), n;
        }
      };
    }
  };
  return r;
}
function kx(e) {
  e === void 0 && (e = {});
  var t = jx(null);
  return t.options = an({ async: !0, ssr: !1 }, e), t;
}
var Ip = function(e) {
  var t = e.sideCar, n = Ap(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var o = t.read();
  if (!o)
    throw new Error("Sidecar medium not found");
  return p.createElement(o, an({}, n));
};
Ip.isSideCarExport = !0;
function Ex(e, t) {
  return e.useMedium(t), Ip;
}
var Dp = kx(), Ni = function() {
}, Aa = p.forwardRef(function(e, t) {
  var n = p.useRef(null), o = p.useState({
    onScrollCapture: Ni,
    onWheelCapture: Ni,
    onTouchMoveCapture: Ni
  }), r = o[0], s = o[1], a = e.forwardProps, i = e.children, c = e.className, u = e.removeScrollBar, f = e.enabled, m = e.shards, d = e.sideCar, h = e.noRelative, g = e.noIsolation, v = e.inert, b = e.allowPinchZoom, w = e.as, j = w === void 0 ? "div" : w, S = e.gapMode, C = Ap(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), E = d, T = Sx([n, t]), D = an(an({}, C), r);
  return p.createElement(
    p.Fragment,
    null,
    f && p.createElement(E, { sideCar: Dp, removeScrollBar: u, shards: m, noRelative: h, noIsolation: g, inert: v, setCallbacks: s, allowPinchZoom: !!b, lockRef: n, gapMode: S }),
    a ? p.cloneElement(p.Children.only(i), an(an({}, D), { ref: T })) : p.createElement(j, an({}, D, { className: c, ref: T }), i)
  );
});
Aa.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
Aa.classNames = {
  fullWidth: Vs,
  zeroRight: Bs
};
var Rx = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function Nx() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = Rx();
  return t && e.setAttribute("nonce", t), e;
}
function Px(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function Tx(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var Mx = function() {
  var e = 0, t = null;
  return {
    add: function(n) {
      e == 0 && (t = Nx()) && (Px(t, n), Tx(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, Ax = function() {
  var e = Mx();
  return function(t, n) {
    p.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && n]);
  };
}, Lp = function() {
  var e = Ax(), t = function(n) {
    var o = n.styles, r = n.dynamic;
    return e(o, r), null;
  };
  return t;
}, Ix = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, Pi = function(e) {
  return parseInt(e || "", 10) || 0;
}, Dx = function(e) {
  var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], o = t[e === "padding" ? "paddingTop" : "marginTop"], r = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [Pi(n), Pi(o), Pi(r)];
}, Lx = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return Ix;
  var t = Dx(e), n = document.documentElement.clientWidth, o = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, o - n + t[2] - t[0])
  };
}, Ox = Lp(), Xo = "data-scroll-locked", $x = function(e, t, n, o) {
  var r = e.left, s = e.top, a = e.right, i = e.gap;
  return n === void 0 && (n = "margin"), `
  .`.concat(yx, ` {
   overflow: hidden `).concat(o, `;
   padding-right: `).concat(i, "px ").concat(o, `;
  }
  body[`).concat(Xo, `] {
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
  
  .`).concat(Bs, ` {
    right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(Vs, ` {
    margin-right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(Bs, " .").concat(Bs, ` {
    right: 0 `).concat(o, `;
  }
  
  .`).concat(Vs, " .").concat(Vs, ` {
    margin-right: 0 `).concat(o, `;
  }
  
  body[`).concat(Xo, `] {
    `).concat(bx, ": ").concat(i, `px;
  }
`);
}, fd = function() {
  var e = parseInt(document.body.getAttribute(Xo) || "0", 10);
  return isFinite(e) ? e : 0;
}, _x = function() {
  p.useEffect(function() {
    return document.body.setAttribute(Xo, (fd() + 1).toString()), function() {
      var e = fd() - 1;
      e <= 0 ? document.body.removeAttribute(Xo) : document.body.setAttribute(Xo, e.toString());
    };
  }, []);
}, Fx = function(e) {
  var t = e.noRelative, n = e.noImportant, o = e.gapMode, r = o === void 0 ? "margin" : o;
  _x();
  var s = p.useMemo(function() {
    return Lx(r);
  }, [r]);
  return p.createElement(Ox, { styles: $x(s, !t, r, n ? "" : "!important") });
}, fl = !1;
if (typeof window < "u")
  try {
    var Ps = Object.defineProperty({}, "passive", {
      get: function() {
        return fl = !0, !0;
      }
    });
    window.addEventListener("test", Ps, Ps), window.removeEventListener("test", Ps, Ps);
  } catch {
    fl = !1;
  }
var _o = fl ? { passive: !1 } : !1, zx = function(e) {
  return e.tagName === "TEXTAREA";
}, Op = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var n = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    n[t] !== "hidden" && // contains scroll inside self
    !(n.overflowY === n.overflowX && !zx(e) && n[t] === "visible")
  );
}, Bx = function(e) {
  return Op(e, "overflowY");
}, Vx = function(e) {
  return Op(e, "overflowX");
}, pd = function(e, t) {
  var n = t.ownerDocument, o = t;
  do {
    typeof ShadowRoot < "u" && o instanceof ShadowRoot && (o = o.host);
    var r = $p(e, o);
    if (r) {
      var s = _p(e, o), a = s[1], i = s[2];
      if (a > i)
        return !0;
    }
    o = o.parentNode;
  } while (o && o !== n.body);
  return !1;
}, Hx = function(e) {
  var t = e.scrollTop, n = e.scrollHeight, o = e.clientHeight;
  return [
    t,
    n,
    o
  ];
}, qx = function(e) {
  var t = e.scrollLeft, n = e.scrollWidth, o = e.clientWidth;
  return [
    t,
    n,
    o
  ];
}, $p = function(e, t) {
  return e === "v" ? Bx(t) : Vx(t);
}, _p = function(e, t) {
  return e === "v" ? Hx(t) : qx(t);
}, Wx = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, Ux = function(e, t, n, o, r) {
  var s = Wx(e, window.getComputedStyle(t).direction), a = s * o, i = n.target, c = t.contains(i), u = !1, f = a > 0, m = 0, d = 0;
  do {
    if (!i)
      break;
    var h = _p(e, i), g = h[0], v = h[1], b = h[2], w = v - b - s * g;
    (g || w) && $p(e, i) && (m += w, d += g);
    var j = i.parentNode;
    i = j && j.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? j.host : j;
  } while (
    // portaled content
    !c && i !== document.body || // self content
    c && (t.contains(i) || t === i)
  );
  return (f && Math.abs(m) < 1 || !f && Math.abs(d) < 1) && (u = !0), u;
}, Ts = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, md = function(e) {
  return [e.deltaX, e.deltaY];
}, hd = function(e) {
  return e && "current" in e ? e.current : e;
}, Kx = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, Gx = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, Yx = 0, Fo = [];
function Xx(e) {
  var t = p.useRef([]), n = p.useRef([0, 0]), o = p.useRef(), r = p.useState(Yx++)[0], s = p.useState(Lp)[0], a = p.useRef(e);
  p.useEffect(function() {
    a.current = e;
  }, [e]), p.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(r));
      var v = vx([e.lockRef.current], (e.shards || []).map(hd), !0).filter(Boolean);
      return v.forEach(function(b) {
        return b.classList.add("allow-interactivity-".concat(r));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(r)), v.forEach(function(b) {
          return b.classList.remove("allow-interactivity-".concat(r));
        });
      };
    }
  }, [e.inert, e.lockRef.current, e.shards]);
  var i = p.useCallback(function(v, b) {
    if ("touches" in v && v.touches.length === 2 || v.type === "wheel" && v.ctrlKey)
      return !a.current.allowPinchZoom;
    var w = Ts(v), j = n.current, S = "deltaX" in v ? v.deltaX : j[0] - w[0], C = "deltaY" in v ? v.deltaY : j[1] - w[1], E, T = v.target, D = Math.abs(S) > Math.abs(C) ? "h" : "v";
    if ("touches" in v && D === "h" && T.type === "range")
      return !1;
    var x = window.getSelection(), M = x && x.anchorNode, O = M ? M === T || M.contains(T) : !1;
    if (O)
      return !1;
    var _ = pd(D, T);
    if (!_)
      return !0;
    if (_ ? E = D : (E = D === "v" ? "h" : "v", _ = pd(D, T)), !_)
      return !1;
    if (!o.current && "changedTouches" in v && (S || C) && (o.current = E), !E)
      return !0;
    var B = o.current || E;
    return Ux(B, b, v, B === "h" ? S : C);
  }, []), c = p.useCallback(function(v) {
    var b = v;
    if (!(!Fo.length || Fo[Fo.length - 1] !== s)) {
      var w = "deltaY" in b ? md(b) : Ts(b), j = t.current.filter(function(E) {
        return E.name === b.type && (E.target === b.target || b.target === E.shadowParent) && Kx(E.delta, w);
      })[0];
      if (j && j.should) {
        b.cancelable && b.preventDefault();
        return;
      }
      if (!j) {
        var S = (a.current.shards || []).map(hd).filter(Boolean).filter(function(E) {
          return E.contains(b.target);
        }), C = S.length > 0 ? i(b, S[0]) : !a.current.noIsolation;
        C && b.cancelable && b.preventDefault();
      }
    }
  }, []), u = p.useCallback(function(v, b, w, j) {
    var S = { name: v, delta: b, target: w, should: j, shadowParent: Jx(w) };
    t.current.push(S), setTimeout(function() {
      t.current = t.current.filter(function(C) {
        return C !== S;
      });
    }, 1);
  }, []), f = p.useCallback(function(v) {
    n.current = Ts(v), o.current = void 0;
  }, []), m = p.useCallback(function(v) {
    u(v.type, md(v), v.target, i(v, e.lockRef.current));
  }, []), d = p.useCallback(function(v) {
    u(v.type, Ts(v), v.target, i(v, e.lockRef.current));
  }, []);
  p.useEffect(function() {
    return Fo.push(s), e.setCallbacks({
      onScrollCapture: m,
      onWheelCapture: m,
      onTouchMoveCapture: d
    }), document.addEventListener("wheel", c, _o), document.addEventListener("touchmove", c, _o), document.addEventListener("touchstart", f, _o), function() {
      Fo = Fo.filter(function(v) {
        return v !== s;
      }), document.removeEventListener("wheel", c, _o), document.removeEventListener("touchmove", c, _o), document.removeEventListener("touchstart", f, _o);
    };
  }, []);
  var h = e.removeScrollBar, g = e.inert;
  return p.createElement(
    p.Fragment,
    null,
    g ? p.createElement(s, { styles: Gx(r) }) : null,
    h ? p.createElement(Fx, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function Jx(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const Zx = Ex(Dp, Xx);
var Fp = p.forwardRef(function(e, t) {
  return p.createElement(Aa, an({}, e, { ref: t, sideCar: Zx }));
});
Fp.classNames = Aa.classNames;
function zp({ keepMounted: e, keepMountedMode: t = "activity", opened: n, onClose: o, id: r, transitionProps: s, onExitTransitionEnd: a, onEnterTransitionEnd: i, trapFocus: c, closeOnEscape: u, returnFocus: f, closeOnClickOutside: m, withinPortal: d, portalProps: h, lockScroll: g, children: v, zIndex: b, shadow: w, padding: j, __vars: S, unstyled: C, removeScrollProps: E, __handledEscapeEvents: T, ...D }) {
  const { _id: x, titleMounted: M, bodyMounted: O, shouldLockScroll: _, setTitleMounted: B, setBodyMounted: F } = gx({
    id: r,
    transitionProps: s,
    opened: n,
    trapFocus: c,
    closeOnEscape: u,
    onClose: o,
    returnFocus: f,
    handledEscapeEvents: T
  }), { key: L, ...V } = E || {};
  return /* @__PURE__ */ l.jsx(or, {
    ...h,
    withinPortal: d,
    children: /* @__PURE__ */ l.jsx(mx, {
      value: {
        opened: n,
        onClose: o,
        closeOnClickOutside: m,
        onExitTransitionEnd: a,
        onEnterTransitionEnd: i,
        transitionProps: {
          ...s,
          keepMounted: e,
          keepMountedMode: t
        },
        getTitleId: () => `${x}-title`,
        getBodyId: () => `${x}-body`,
        titleMounted: M,
        bodyMounted: O,
        setTitleMounted: B,
        setBodyMounted: F,
        trapFocus: c,
        closeOnEscape: u,
        zIndex: b,
        unstyled: C
      },
      children: /* @__PURE__ */ l.jsx(Fp, {
        enabled: _ && g,
        ...V,
        children: /* @__PURE__ */ l.jsx(oe, {
          ...D,
          id: x,
          __vars: {
            ...S,
            "--mb-z-index": (b || oo("modal")).toString(),
            "--mb-shadow": Af(w),
            "--mb-padding": Pt(j)
          },
          children: v
        })
      }, L)
    })
  });
}
zp.displayName = "@mantine/core/ModalBase";
function Qx() {
  const e = Tn();
  return p.useEffect(() => (e.setBodyMounted(!0), () => e.setBodyMounted(!1)), []), e.getBodyId();
}
var ir = {
  title: "m_615af6c9",
  header: "m_b5489c3c",
  inner: "m_60c222c7",
  content: "m_fd1ab0aa",
  close: "m_606cb269",
  body: "m_5df29311"
};
function Bp({ className: e, ...t }) {
  const n = Qx(), o = Tn();
  return /* @__PURE__ */ l.jsx(oe, {
    id: n,
    className: dn({ [ir.body]: !o.unstyled }, e),
    ...t
  });
}
Bp.displayName = "@mantine/core/ModalBaseBody";
function Vp({ className: e, onClick: t, ...n }) {
  const o = Tn();
  return /* @__PURE__ */ l.jsx(va, {
    ...n,
    onClick: (r) => {
      o.onClose(), t?.(r);
    },
    className: dn({ [ir.close]: !o.unstyled }, e),
    unstyled: o.unstyled
  });
}
Vp.displayName = "@mantine/core/ModalBaseCloseButton";
function Hp({ transitionProps: e, className: t, innerProps: n, onKeyDown: o, style: r, ref: s, ...a }) {
  const i = Tn();
  return /* @__PURE__ */ l.jsx(sr, {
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
      className: dn({ [ir.inner]: !i.unstyled }, n.className),
      children: /* @__PURE__ */ l.jsx(Ma, {
        active: i.opened && i.trapFocus,
        innerRef: s,
        children: /* @__PURE__ */ l.jsx(ho, {
          ...a,
          component: "section",
          role: "dialog",
          tabIndex: -1,
          "aria-modal": !0,
          "aria-describedby": i.bodyMounted ? i.getBodyId() : void 0,
          "aria-labelledby": i.titleMounted ? i.getTitleId() : void 0,
          style: [r, c],
          className: dn({ [ir.content]: !i.unstyled }, t),
          unstyled: i.unstyled,
          children: a.children
        })
      })
    })
  });
}
Hp.displayName = "@mantine/core/ModalBaseContent";
function qp({ className: e, ...t }) {
  const n = Tn();
  return /* @__PURE__ */ l.jsx(oe, {
    component: "header",
    className: dn({ [ir.header]: !n.unstyled }, e),
    ...t
  });
}
qp.displayName = "@mantine/core/ModalBaseHeader";
const e0 = {
  duration: 200,
  timingFunction: "ease",
  transition: "fade"
};
function t0(e) {
  const t = Tn();
  return {
    ...e0,
    ...t.transitionProps,
    ...e
  };
}
function Wp({ onClick: e, transitionProps: t, style: n, visible: o, ...r }) {
  const s = Tn(), a = t0(t);
  return /* @__PURE__ */ l.jsx(sr, {
    mounted: o !== void 0 ? o : s.opened,
    ...a,
    transition: "fade",
    children: (i) => /* @__PURE__ */ l.jsx(wf, {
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
Wp.displayName = "@mantine/core/ModalBaseOverlay";
function n0() {
  const e = Tn();
  return p.useEffect(() => (e.setTitleMounted(!0), () => e.setTitleMounted(!1)), []), e.getTitleId();
}
function Up({ className: e, ...t }) {
  const n = n0(), o = Tn();
  return /* @__PURE__ */ l.jsx(oe, {
    component: "h2",
    className: dn({ [ir.title]: !o.unstyled }, e),
    id: n,
    ...t
  });
}
Up.displayName = "@mantine/core/ModalBaseTitle";
function o0({ children: e }) {
  return /* @__PURE__ */ l.jsx(l.Fragment, { children: e });
}
const r0 = {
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
var Kp = { root: "m_8bffd616" };
const vo = ga((e) => {
  const t = X("Flex", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, gap: c, rowGap: u, columnGap: f, align: m, justify: d, wrap: h, direction: g, attributes: v, ...b } = t, w = Ne({
    name: "Flex",
    classes: Kp,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: v,
    vars: i
  }), j = gn(), S = If(), C = yy({
    styleProps: {
      gap: c,
      rowGap: u,
      columnGap: f,
      align: m,
      justify: d,
      wrap: h,
      direction: g
    },
    theme: j,
    data: r0
  }), E = by(), T = E && C.hasResponsiveStyles ? wy(C.styles, C.media) : S;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [C.hasResponsiveStyles && /* @__PURE__ */ l.jsx(Yl, {
    selector: `.${T}`,
    styles: C.styles,
    media: C.media,
    deduplicate: E
  }), /* @__PURE__ */ l.jsx(oe, {
    ...w("root", {
      className: T,
      style: Xl(C.inlineStyles)
    }),
    ...b
  })] });
});
vo.classes = Kp;
vo.displayName = "@mantine/core/Flex";
function s0(e, t) {
  if (!t || !e) return !1;
  let n = t.parentNode;
  for (; n != null; ) {
    if (n === e) return !0;
    n = n.parentNode;
  }
  return !1;
}
function a0({ target: e, parent: t, ref: n, displayAfterTransitionEnd: o, onTransitionStart: r, onTransitionEnd: s }) {
  const a = p.useRef(-1), i = p.useRef(e), [c, u] = p.useState(!1), [f, m] = p.useState(typeof o == "boolean" ? o : !1), d = () => {
    if (!e || !t || !n.current) return;
    const b = e.getBoundingClientRect(), w = t.getBoundingClientRect(), j = t.offsetWidth === 0 ? 1 : w.width / t.offsetWidth, S = t.offsetHeight === 0 ? 1 : w.height / t.offsetHeight, C = window.getComputedStyle(e), E = window.getComputedStyle(t), T = zn(C.borderTopWidth) + zn(E.borderTopWidth), D = zn(C.borderLeftWidth) + zn(E.borderLeftWidth), x = {
      top: (b.top - w.top) / S - T,
      left: (b.left - w.left) / j - D,
      width: b.width / j,
      height: b.height / S
    };
    n.current.style.transform = `translateY(${x.top}px) translateX(${x.left}px)`, n.current.style.width = `${x.width}px`, n.current.style.height = `${x.height}px`;
  }, h = () => {
    window.clearTimeout(a.current), n.current && (n.current.style.transitionDuration = "0ms"), d(), a.current = window.setTimeout(() => {
      n.current && (n.current.style.transitionDuration = "");
    }, 30);
  }, g = p.useRef(null), v = p.useRef(null);
  return p.useEffect(() => {
    if (c && i.current !== e && r && r(), i.current = e, d(), e)
      return g.current = new ResizeObserver(h), g.current.observe(e), t && (v.current = new ResizeObserver(h), v.current.observe(t)), () => {
        g.current?.disconnect(), v.current?.disconnect();
      };
  }, [t, e]), p.useEffect(() => {
    if (t) {
      const b = (w) => {
        s0(w.target, t) && (h(), m(!1));
      };
      return t.addEventListener("transitionend", b), () => {
        t.removeEventListener("transitionend", b);
      };
    }
  }, [t]), p.useEffect(() => {
    if (n.current && s) {
      const b = (w) => {
        w.propertyName === "transform" && s();
      };
      return n.current.addEventListener("transitionend", b), () => {
        n.current?.removeEventListener("transitionend", b);
      };
    }
  }, [s]), Uy(() => {
    Vf() !== "test" && u(!0);
  }, 20, { autoInvoke: !0 }), Xy((b) => {
    b.forEach((w) => {
      w.type === "attributes" && w.attributeName === "dir" && h();
    });
  }, {
    attributes: !0,
    attributeFilter: ["dir"]
  }, () => document.documentElement), {
    initialized: c,
    hidden: f
  };
}
var Gp = { root: "m_96b553a6" };
const Yp = _e((e, { transitionDuration: t }, { shouldReduceMotion: n }) => ({ root: { "--transition-duration": e.respectReducedMotion && n ? "0ms" : typeof t == "number" ? `${t}ms` : t || "150ms" } })), Ia = ce((e) => {
  const t = X("FloatingIndicator", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, target: c, parent: u, transitionDuration: f, mod: m, displayAfterTransitionEnd: d, onTransitionStart: h, onTransitionEnd: g, attributes: v, ref: b, ...w } = t, j = Gl(), S = Ne({
    name: "FloatingIndicator",
    classes: Gp,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: v,
    vars: i,
    varsResolver: Yp,
    stylesCtx: { shouldReduceMotion: j }
  }), C = p.useRef(null), { initialized: E, hidden: T } = a0({
    target: c,
    parent: u,
    ref: C,
    displayAfterTransitionEnd: d,
    onTransitionStart: h,
    onTransitionEnd: g
  }), D = Ie(b, C);
  return !c || !u ? null : /* @__PURE__ */ l.jsx(oe, {
    ref: D,
    mod: [{
      initialized: E,
      hidden: T
    }, m],
    ...S("root"),
    ...w
  });
});
Ia.displayName = "@mantine/core/FloatingIndicator";
Ia.classes = Gp;
Ia.varsResolver = Yp;
const [i0, mc] = Qt("Accordion component was not found in the tree");
function Da({ style: e, size: t = 16, ...n }) {
  return /* @__PURE__ */ l.jsx("svg", {
    viewBox: "0 0 15 15",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    style: {
      ...e,
      width: Ae(t),
      height: Ae(t),
      display: "block"
    },
    ...n,
    children: /* @__PURE__ */ l.jsx("path", {
      d: "M3.13523 6.15803C3.3241 5.95657 3.64052 5.94637 3.84197 6.13523L7.5 9.56464L11.158 6.13523C11.3595 5.94637 11.6759 5.95657 11.8648 6.15803C12.0536 6.35949 12.0434 6.67591 11.842 6.86477L7.84197 10.6148C7.64964 10.7951 7.35036 10.7951 7.15803 10.6148L3.15803 6.86477C2.95657 6.67591 2.94637 6.35949 3.13523 6.15803Z",
      fill: "currentColor",
      fillRule: "evenodd",
      clipRule: "evenodd"
    })
  });
}
Da.displayName = "@mantine/core/AccordionChevron";
const [l0, Xp] = Qt("Accordion.Item component was not found in the tree");
var ls = {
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
const hc = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, chevron: a, icon: i, onClick: c, onKeyDown: u, children: f, disabled: m, mod: d, ...h } = X("AccordionControl", null, e), { value: g } = Xp(), v = mc(), b = v.isItemActive(g), w = typeof v.order == "number", j = `h${v.order}`, S = /* @__PURE__ */ l.jsxs(Ft, {
    ...v.getStyles("control", {
      className: n,
      classNames: t,
      style: o,
      styles: r,
      variant: v.variant
    }),
    unstyled: v.unstyled,
    mod: [
      "accordion-control",
      {
        active: b,
        "chevron-position": v.chevronPosition,
        disabled: m
      },
      d
    ],
    onClick: (C) => {
      c?.(C), v.onChange(g);
    },
    type: "button",
    disabled: m,
    "aria-expanded": b,
    "aria-controls": v.getRegionId(g),
    id: v.getControlId(g),
    onKeyDown: as({
      siblingSelector: "[data-accordion-control]",
      parentSelector: "[data-accordion]",
      activateOnFocus: !1,
      loop: v.loop,
      orientation: "vertical",
      onKeyDown: u
    }),
    ...h,
    children: [
      /* @__PURE__ */ l.jsx(oe, {
        component: "span",
        mod: {
          rotate: !v.disableChevronRotation && b,
          position: v.chevronPosition
        },
        ...v.getStyles("chevron", {
          classNames: t,
          styles: r
        }),
        children: a || v.chevron
      }),
      /* @__PURE__ */ l.jsx("span", {
        ...v.getStyles("label", {
          classNames: t,
          styles: r
        }),
        children: f
      }),
      i && /* @__PURE__ */ l.jsx(oe, {
        component: "span",
        mod: { "chevron-position": v.chevronPosition },
        ...v.getStyles("icon", {
          classNames: t,
          styles: r
        }),
        children: i
      })
    ]
  });
  return w ? /* @__PURE__ */ l.jsx(j, {
    ...v.getStyles("itemTitle", {
      classNames: t,
      styles: r
    }),
    children: S
  }) : S;
});
hc.displayName = "@mantine/core/AccordionControl";
hc.classes = ls;
const gc = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, value: a, mod: i, ...c } = X("AccordionItem", null, e), u = mc();
  return /* @__PURE__ */ l.jsx(l0, {
    value: { value: a },
    children: /* @__PURE__ */ l.jsx(oe, {
      mod: [{ active: u.isItemActive(a) }, i],
      ...u.getStyles("item", {
        className: n,
        classNames: t,
        styles: r,
        style: o,
        variant: u.variant
      }),
      ...c
    })
  });
});
gc.displayName = "@mantine/core/AccordionItem";
gc.classes = ls;
const vc = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, keepMounted: i, keepMountedMode: c, ...u } = X("AccordionPanel", null, e), { value: f } = Xp(), m = mc();
  return /* @__PURE__ */ l.jsx(qf, {
    ...m.getStyles("panel", {
      className: n,
      classNames: t,
      style: o,
      styles: r
    }),
    expanded: m.isItemActive(f),
    transitionDuration: m.transitionDuration ?? 200,
    role: "region",
    id: m.getRegionId(f),
    "aria-labelledby": m.getControlId(f),
    keepMounted: i ?? m.keepMounted,
    keepMountedMode: c ?? m.keepMountedMode,
    ...u,
    children: /* @__PURE__ */ l.jsx("div", {
      ...m.getStyles("content", {
        classNames: t,
        styles: r
      }),
      children: a
    })
  });
});
vc.displayName = "@mantine/core/AccordionPanel";
vc.classes = ls;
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
}, Jp = _e((e, { transitionDuration: t, chevronSize: n, radius: o }) => ({ root: {
  "--accordion-transition-duration": t === void 0 ? void 0 : `${t}ms`,
  "--accordion-chevron-size": n === void 0 ? void 0 : Ae(n),
  "--accordion-radius": o === void 0 ? void 0 : bt(o)
} })), De = so((e) => {
  const t = X("Accordion", c0, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: c, multiple: u, value: f, defaultValue: m, onChange: d, id: h, loop: g, transitionDuration: v, disableChevronRotation: b, disableCollapse: w, chevronPosition: j, chevronSize: S, order: C, chevron: E, variant: T, radius: D, chevronIconSize: x, attributes: M, keepMounted: O, keepMountedMode: _, ...B } = t, F = St(h), [L, V] = We({
    value: f,
    defaultValue: m,
    finalValue: u ? [] : null,
    onChange: d
  }), A = ($) => Array.isArray(L) ? L.includes($) : $ === L, R = ($) => {
    if (!Array.isArray(L) && w && $ === L) return;
    const I = Array.isArray(L) ? L.includes($) ? L.filter((z) => z !== $) : [...L, $] : $ === L ? null : $;
    V(I);
  }, P = Ne({
    name: "Accordion",
    classes: ls,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: M,
    vars: i,
    varsResolver: Jp
  });
  return /* @__PURE__ */ l.jsx(i0, {
    value: {
      isItemActive: A,
      onChange: R,
      getControlId: Zs(`${F}-control`, "Accordion.Item component was rendered with invalid value or without value"),
      getRegionId: Zs(`${F}-panel`, "Accordion.Item component was rendered with invalid value or without value"),
      chevron: E === null ? null : E || /* @__PURE__ */ l.jsx(Da, { size: x }),
      transitionDuration: v,
      disableChevronRotation: b,
      chevronPosition: j,
      order: C,
      loop: g,
      getStyles: P,
      variant: T,
      unstyled: a,
      keepMounted: O,
      keepMountedMode: _
    },
    children: /* @__PURE__ */ l.jsx(oe, {
      ...P("root"),
      id: F,
      ...B,
      variant: T,
      "data-accordion": !0,
      children: c
    })
  });
});
De.classes = ls;
De.varsResolver = Jp;
De.displayName = "@mantine/core/Accordion";
De.Item = gc;
De.Panel = vc;
De.Control = hc;
De.Chevron = Da;
var Zp = {
  root: "m_66836ed3",
  wrapper: "m_a5d60502",
  body: "m_667c2793",
  title: "m_6a03f287",
  label: "m_698f4f23",
  icon: "m_667f2a6a",
  message: "m_7fa78076",
  closeButton: "m_87f54839"
};
const Qp = _e((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
  const s = e.variantColorResolver({
    color: n || e.primaryColor,
    theme: e,
    variant: o || "light",
    autoContrast: r
  });
  return { root: {
    "--alert-radius": t === void 0 ? void 0 : bt(t),
    "--alert-bg": n || o ? s.background : void 0,
    "--alert-color": s.color,
    "--alert-bd": n || o ? s.border : void 0
  } };
}), La = ce((e) => {
  const t = X("Alert", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, radius: c, color: u, title: f, children: m, id: d, icon: h, withCloseButton: g, onClose: v, closeButtonLabel: b, variant: w, autoContrast: j, role: S, attributes: C, ...E } = t, T = Ne({
    name: "Alert",
    classes: Zp,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: C,
    vars: i,
    varsResolver: Qp
  }), D = St(d), x = f && `${D}-title` || void 0, M = `${D}-body`;
  return /* @__PURE__ */ l.jsx(oe, {
    id: D,
    ...T("root", { variant: w }),
    variant: w,
    ...E,
    role: S || "alert",
    "aria-describedby": m ? M : void 0,
    "aria-labelledby": f ? x : void 0,
    children: /* @__PURE__ */ l.jsxs("div", {
      ...T("wrapper"),
      children: [
        h && /* @__PURE__ */ l.jsx("div", {
          ...T("icon"),
          children: h
        }),
        /* @__PURE__ */ l.jsxs("div", {
          ...T("body"),
          children: [f && /* @__PURE__ */ l.jsx("div", {
            ...T("title"),
            "data-with-close-button": g || void 0,
            children: /* @__PURE__ */ l.jsx("span", {
              id: x,
              ...T("label"),
              children: f
            })
          }), m && /* @__PURE__ */ l.jsx("div", {
            id: M,
            ...T("message"),
            "data-variant": w,
            children: m
          })]
        }),
        g && /* @__PURE__ */ l.jsx(va, {
          ...T("closeButton"),
          onClick: v,
          variant: "transparent",
          size: 16,
          iconSize: 16,
          "aria-label": b,
          unstyled: a
        })
      ]
    })
  });
});
La.classes = Zp;
La.varsResolver = Qp;
La.displayName = "@mantine/core/Alert";
function em(e) {
  return typeof e == "string" ? {
    value: e,
    label: e
  } : typeof e == "object" && "value" in e && !("label" in e) ? {
    value: e.value,
    label: `${e.value}`,
    disabled: e.disabled
  } : typeof e == "object" && "group" in e ? {
    group: e.group,
    items: e.items.map((t) => em(t))
  } : typeof e == "number" || typeof e == "bigint" || typeof e == "boolean" ? {
    value: e,
    label: `${e}`
  } : e;
}
function tm(e) {
  return e ? e.map((t) => em(t)) : [];
}
function nm(e) {
  return e.reduce((t, n) => "group" in n ? {
    ...t,
    ...nm(n.items)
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
const u0 = { error: null }, om = _e((e, { size: t, color: n }) => ({ chevron: {
  "--combobox-chevron-size": qe(t, "combobox-chevron-size"),
  "--combobox-chevron-color": n ? ot(n, e) : void 0
} })), cs = ce((e) => {
  const t = X("ComboboxChevron", u0, e), { size: n, error: o, style: r, className: s, classNames: a, styles: i, unstyled: c, vars: u, attributes: f, mod: m, ...d } = t, h = Ne({
    name: "ComboboxChevron",
    classes: mt,
    props: t,
    style: r,
    className: s,
    classNames: a,
    styles: i,
    unstyled: c,
    vars: u,
    varsResolver: om,
    attributes: f,
    rootSelector: "chevron"
  });
  return /* @__PURE__ */ l.jsx(oe, {
    component: "svg",
    ...d,
    ...h("chevron"),
    size: n,
    viewBox: "0 0 15 15",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    mod: [
      "combobox-chevron",
      { error: o },
      m
    ],
    children: /* @__PURE__ */ l.jsx("path", {
      d: "M4.93179 5.43179C4.75605 5.60753 4.75605 5.89245 4.93179 6.06819C5.10753 6.24392 5.39245 6.24392 5.56819 6.06819L7.49999 4.13638L9.43179 6.06819C9.60753 6.24392 9.89245 6.24392 10.0682 6.06819C10.2439 5.89245 10.2439 5.60753 10.0682 5.43179L7.81819 3.18179C7.73379 3.0974 7.61933 3.04999 7.49999 3.04999C7.38064 3.04999 7.26618 3.0974 7.18179 3.18179L4.93179 5.43179ZM10.0682 9.56819C10.2439 9.39245 10.2439 9.10753 10.0682 8.93179C9.89245 8.75606 9.60753 8.75606 9.43179 8.93179L7.49999 10.8636L5.56819 8.93179C5.39245 8.75606 5.10753 8.75606 4.93179 8.93179C4.75605 9.10753 4.75605 9.39245 4.93179 9.56819L7.18179 11.8182C7.35753 11.9939 7.64245 11.9939 7.81819 11.8182L10.0682 9.56819Z",
      fill: "currentColor",
      fillRule: "evenodd",
      clipRule: "evenodd"
    })
  });
});
cs.classes = mt;
cs.varsResolver = om;
cs.displayName = "@mantine/core/ComboboxChevron";
const [d0, Dt] = Qt("Combobox component was not found in tree");
function rm({ onMouseDown: e, onClick: t, onClear: n, ...o }) {
  return /* @__PURE__ */ l.jsx(At.ClearButton, {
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
rm.displayName = "@mantine/core/ComboboxClearButton";
const yc = ce((e) => {
  const { classNames: t, styles: n, className: o, style: r, hidden: s, ...a } = X("ComboboxDropdown", null, e), i = Dt();
  return /* @__PURE__ */ l.jsx(Oe.Dropdown, {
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
yc.classes = mt;
yc.displayName = "@mantine/core/ComboboxDropdown";
const f0 = { refProp: "ref" }, sm = ce((e) => {
  const { children: t, refProp: n, ref: o } = X("ComboboxDropdownTarget", f0, e);
  if (Dt(), !Bl(t)) throw new Error("Combobox.DropdownTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return /* @__PURE__ */ l.jsx(Oe.Target, {
    ref: o,
    refProp: n,
    children: t
  });
});
sm.displayName = "@mantine/core/ComboboxDropdownTarget";
const bc = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = X("ComboboxEmpty", null, e), i = Dt();
  return /* @__PURE__ */ l.jsx(oe, {
    ...i.getStyles("empty", {
      className: n,
      classNames: t,
      styles: r,
      style: o
    }),
    ...a
  });
});
bc.classes = mt;
bc.displayName = "@mantine/core/ComboboxEmpty";
function wc({ onKeyDown: e, onClick: t, withKeyboardNavigation: n, withAriaAttributes: o, withExpandedAttribute: r, targetType: s, autoComplete: a }) {
  const i = Dt(), [c, u] = p.useState(null), f = (h) => {
    if (e?.(h), !i.readOnly && n) {
      if (h.nativeEvent.isComposing) return;
      if (h.nativeEvent.code === "ArrowDown" && (h.preventDefault(), i.store.dropdownOpened ? u(i.store.selectNextOption()) : (i.store.openDropdown("keyboard"), u(i.store.selectActiveOption()), i.store.updateSelectedOptionIndex("selected", { scrollIntoView: !0 }))), h.nativeEvent.code === "ArrowUp" && (h.preventDefault(), i.store.dropdownOpened ? u(i.store.selectPreviousOption()) : (i.store.openDropdown("keyboard"), u(i.store.selectActiveOption()), i.store.updateSelectedOptionIndex("selected", { scrollIntoView: !0 }))), h.nativeEvent.code === "Enter" || h.nativeEvent.code === "NumpadEnter") {
        if (h.nativeEvent.keyCode === 229) return;
        const g = i.store.getSelectedOptionIndex();
        i.store.dropdownOpened && g !== -1 ? (h.preventDefault(), i.store.clickSelectedOption()) : s === "button" && (h.preventDefault(), i.store.openDropdown("keyboard"));
      }
      h.key === "Escape" && i.store.closeDropdown("keyboard"), h.nativeEvent.code === "Space" && s === "button" && (h.preventDefault(), i.store.toggleDropdown("keyboard"));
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
    onKeyDown: f,
    onClick: (h) => {
      s === "button" && h.currentTarget.focus(), t?.(h);
    }
  };
}
const p0 = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, am = ce((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: c, ...u } = X("ComboboxEventsTarget", p0, e), f = Nn(t);
  if (!f) throw new Error("Combobox.EventsTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const m = Dt(), d = wc({
    targetType: a,
    withAriaAttributes: r,
    withKeyboardNavigation: o,
    withExpandedAttribute: s,
    onKeyDown: f.props.onKeyDown,
    onClick: f.props.onClick,
    autoComplete: i
  });
  return p.cloneElement(f, {
    ...d,
    ...u,
    [n]: Ie(c, m.store.targetRef, wa(f))
  });
});
am.displayName = "@mantine/core/ComboboxEventsTarget";
const xc = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = X("ComboboxFooter", null, e), i = Dt();
  return /* @__PURE__ */ l.jsx(oe, {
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
xc.classes = mt;
xc.displayName = "@mantine/core/ComboboxFooter";
const Sc = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, label: i, id: c, ...u } = X("ComboboxGroup", null, e), f = Dt(), m = St(c), d = i != null && i !== !1 && i !== "";
  return /* @__PURE__ */ l.jsxs(oe, {
    role: "group",
    "aria-labelledby": d ? m : void 0,
    ...f.getStyles("group", {
      className: n,
      classNames: t,
      style: o,
      styles: r
    }),
    ...u,
    children: [d && /* @__PURE__ */ l.jsx("div", {
      id: m,
      ...f.getStyles("groupLabel", {
        classNames: t,
        styles: r
      }),
      children: i
    }), a]
  });
});
Sc.classes = mt;
Sc.displayName = "@mantine/core/ComboboxGroup";
const Cc = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = X("ComboboxHeader", null, e), i = Dt();
  return /* @__PURE__ */ l.jsx(oe, {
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
Cc.classes = mt;
Cc.displayName = "@mantine/core/ComboboxHeader";
function im({ value: e, valuesDivider: t = ",", ...n }) {
  return /* @__PURE__ */ l.jsx("input", {
    type: "hidden",
    value: Array.isArray(e) ? e.join(t) : e ? `${e}` : "",
    ...n
  });
}
im.displayName = "@mantine/core/ComboboxHiddenInput";
const jc = ce((e) => {
  const t = X("ComboboxOption", null, e), { classNames: n, className: o, style: r, styles: s, vars: a, onClick: i, id: c, active: u, onMouseDown: f, onMouseOver: m, disabled: d, selected: h, mod: g, ...v } = t, b = Dt(), w = p.useId(), j = c || w;
  return /* @__PURE__ */ l.jsx(oe, {
    ...b.getStyles("option", {
      className: o,
      classNames: n,
      styles: s,
      style: r
    }),
    ...v,
    id: j,
    mod: [
      "combobox-option",
      {
        "combobox-active": u,
        "combobox-disabled": d,
        "combobox-selected": h
      },
      g
    ],
    role: "option",
    onClick: (S) => {
      d ? S.preventDefault() : (b.onOptionSubmit?.(t.value, t), i?.(S));
    },
    onMouseDown: (S) => {
      S.preventDefault(), f?.(S);
    },
    onMouseOver: (S) => {
      b.resetSelectionOnOptionHover && b.store.resetSelectedOption(), m?.(S);
    }
  });
});
jc.classes = mt;
jc.displayName = "@mantine/core/ComboboxOption";
const kc = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, id: s, onMouseDown: a, labelledBy: i, ...c } = X("ComboboxOptions", null, e), u = Dt(), f = St(s);
  return p.useEffect(() => {
    u.store.setListId(f);
  }, [f]), /* @__PURE__ */ l.jsx(oe, {
    ...u.getStyles("options", {
      className: n,
      style: o,
      classNames: t,
      styles: r
    }),
    ...c,
    id: f,
    role: "listbox",
    "aria-labelledby": i,
    onMouseDown: (m) => {
      m.preventDefault(), a?.(m);
    }
  });
});
kc.classes = mt;
kc.displayName = "@mantine/core/ComboboxOptions";
const m0 = {
  withAriaAttributes: !0,
  withKeyboardNavigation: !0
}, Ec = ce((e) => {
  const { classNames: t, styles: n, unstyled: o, vars: r, withAriaAttributes: s, onKeyDown: a, onClick: i, withKeyboardNavigation: c, size: u, ref: f, ...m } = X("ComboboxSearch", m0, e), d = Dt(), h = d.getStyles("search"), g = wc({
    targetType: "input",
    withAriaAttributes: s,
    withKeyboardNavigation: c,
    withExpandedAttribute: !1,
    onKeyDown: a,
    onClick: i,
    autoComplete: "off"
  });
  return /* @__PURE__ */ l.jsx(At, {
    ref: Ie(f, d.store.searchRef),
    classNames: [{ input: h.className }, t],
    styles: [{ input: h.style }, n],
    size: u || d.size,
    ...g,
    ...m,
    __staticSelector: "Combobox"
  });
});
Ec.classes = mt;
Ec.displayName = "@mantine/core/ComboboxSearch";
const h0 = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, lm = ce((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: c, ...u } = X("ComboboxTarget", h0, e), f = Nn(t);
  if (!f) throw new Error("Combobox.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const m = Dt(), d = wc({
    targetType: a,
    withAriaAttributes: r,
    withKeyboardNavigation: o,
    withExpandedAttribute: s,
    onKeyDown: f.props.onKeyDown,
    onClick: f.props.onClick,
    autoComplete: i
  }), h = p.cloneElement(f, {
    ...d,
    ...u
  });
  return /* @__PURE__ */ l.jsx(Oe.Target, {
    refProp: n,
    ref: Ie(c, m.store.targetRef),
    children: h
  });
});
lm.displayName = "@mantine/core/ComboboxTarget";
function g0(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function v0(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function y0(e) {
  for (let t = 0; t < e.length; t += 1) if (!e[t].hasAttribute("data-combobox-disabled")) return t;
  return -1;
}
function Rc({ defaultOpened: e, opened: t, onOpenedChange: n, onDropdownClose: o, onDropdownOpen: r, loop: s = !0, scrollBehavior: a = "instant" } = {}) {
  const [i, c] = We({
    value: t,
    defaultValue: e,
    finalValue: !1,
    onChange: n
  }), u = p.useRef(null), f = p.useRef(-1), m = p.useRef(null), d = p.useRef(null), h = p.useRef(-1), g = p.useRef(-1), v = p.useRef(-1), b = p.useCallback((A = "unknown") => {
    i || (c(!0), r?.(A));
  }, [
    c,
    r,
    i
  ]), w = p.useCallback((A = "unknown") => {
    i && (c(!1), o?.(A));
  }, [
    c,
    o,
    i
  ]), j = p.useCallback((A = "unknown") => {
    i ? w(A) : b(A);
  }, [
    w,
    b,
    i
  ]), S = p.useCallback(() => {
    const A = rn(d.current);
    $s(`#${u.current} [data-combobox-selected]`, A)?.removeAttribute("data-combobox-selected");
  }, []), C = p.useCallback((A) => {
    const R = rn(d.current), P = $s(`#${u.current}`, R), $ = P ? yn("[data-combobox-option]", P) : null;
    if (!$) return null;
    const I = A >= $.length ? 0 : A < 0 ? $.length - 1 : A;
    return f.current = I, $?.[I] && !$[I].hasAttribute("data-combobox-disabled") ? (S(), $[I].setAttribute("data-combobox-selected", "true"), $[I].scrollIntoView({
      block: "nearest",
      behavior: a
    }), $[I].id) : null;
  }, [a, S]), E = p.useCallback(() => {
    const A = rn(d.current), R = $s(`#${u.current} [data-combobox-active]`, A);
    if (R) {
      const P = yn(`#${u.current} [data-combobox-option]`, A).findIndex(($) => $ === R);
      return C(P);
    }
    return C(0);
  }, [C]), T = p.useCallback(() => {
    const A = rn(d.current), R = yn(`#${u.current} [data-combobox-option]`, A);
    return C(v0(f.current, R, s));
  }, [C, s]), D = p.useCallback(() => {
    const A = rn(d.current), R = yn(`#${u.current} [data-combobox-option]`, A);
    return C(g0(f.current, R, s));
  }, [C, s]), x = p.useCallback(() => {
    const A = rn(d.current), R = yn(`#${u.current} [data-combobox-option]`, A);
    return C(y0(R));
  }, [C]), M = p.useCallback((A = "selected", R) => {
    if (typeof A == "number") {
      f.current = A;
      const P = rn(d.current), $ = yn(`#${u.current} [data-combobox-option]`, P);
      R?.scrollIntoView && $[A]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
      return;
    }
    v.current = window.setTimeout(() => {
      const P = rn(d.current), $ = yn(`#${u.current} [data-combobox-option]`, P), I = $.findIndex((z) => z.hasAttribute(`data-combobox-${A}`));
      f.current = I, R?.scrollIntoView && $[I]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
    }, 0);
  }, []), O = p.useCallback(() => {
    f.current = -1, S();
  }, [S]), _ = p.useCallback(() => {
    const A = rn(d.current);
    yn(`#${u.current} [data-combobox-option]`, A)?.[f.current]?.click();
  }, []), B = p.useCallback((A) => {
    u.current = A;
  }, []), F = p.useCallback(() => {
    h.current = window.setTimeout(() => m.current?.focus(), 0);
  }, []), L = p.useCallback(() => {
    g.current = window.setTimeout(() => d.current?.focus(), 0);
  }, []), V = p.useCallback(() => f.current, []);
  return p.useEffect(() => () => {
    window.clearTimeout(h.current), window.clearTimeout(g.current), window.clearTimeout(v.current);
  }, []), {
    dropdownOpened: i,
    openDropdown: b,
    closeDropdown: w,
    toggleDropdown: j,
    selectedOptionIndex: f.current,
    getSelectedOptionIndex: V,
    selectOption: C,
    selectFirstOption: x,
    selectActiveOption: E,
    selectNextOption: T,
    selectPreviousOption: D,
    resetSelectedOption: O,
    updateSelectedOptionIndex: M,
    listId: u.current,
    setListId: B,
    clickSelectedOption: _,
    searchRef: m,
    focusSearchInput: F,
    targetRef: d,
    focusTarget: L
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
}, cm = _e((e, { size: t, dropdownPadding: n }) => ({
  options: {
    "--combobox-option-fz": Js(t),
    "--combobox-option-padding": qe(t, "combobox-option-padding")
  },
  dropdown: {
    "--combobox-padding": n === void 0 ? void 0 : Ae(n),
    "--combobox-option-fz": Js(t),
    "--combobox-option-padding": qe(t, "combobox-option-padding")
  }
})), Ee = (e) => {
  const t = X("Combobox", b0, e), { classNames: n, styles: o, unstyled: r, children: s, store: a, vars: i, onOptionSubmit: c, onClose: u, size: f, dropdownPadding: m, resetSelectionOnOptionHover: d, __staticSelector: h, readOnly: g, attributes: v, floatingHeight: b, middlewares: w, ...j } = t, S = b === "viewport" ? {
    ...w,
    flip: !1,
    size: {
      ...typeof w?.size == "object" ? w.size : {},
      padding: typeof w?.size == "object" && w.size.padding !== void 0 ? w.size.padding : 10,
      apply: ({ availableHeight: x, availableWidth: M, elements: O, ..._ }) => {
        O.floating.style.setProperty("--combobox-floating-max-height", `${x}px`);
        const B = w?.size;
        typeof B == "object" && B.apply ? B.apply({
          availableHeight: x,
          availableWidth: M,
          elements: O,
          ..._
        }) : B && Object.assign(O.floating.style, {
          maxWidth: `${M}px`,
          maxHeight: `${x}px`
        });
      }
    }
  } : w, C = Rc(), E = a || C, T = Ne({
    name: h || "Combobox",
    classes: mt,
    props: t,
    classNames: n,
    styles: o,
    unstyled: r,
    attributes: v,
    vars: i,
    varsResolver: cm
  }), D = () => {
    u?.(), E.closeDropdown();
  };
  return /* @__PURE__ */ l.jsx(d0, {
    value: {
      getStyles: T,
      store: E,
      onOptionSubmit: c,
      size: f,
      resetSelectionOnOptionHover: d,
      readOnly: g,
      floatingHeight: b
    },
    children: /* @__PURE__ */ l.jsx(Oe, {
      opened: E.dropdownOpened,
      ...j,
      middlewares: S,
      onChange: (x) => !x && D(),
      withRoles: !1,
      unstyled: r,
      children: s
    })
  });
}, w0 = (e) => e;
Ee.extend = w0;
Ee.classes = mt;
Ee.varsResolver = cm;
Ee.displayName = "@mantine/core/Combobox";
Ee.Target = lm;
Ee.Dropdown = yc;
Ee.Options = kc;
Ee.Option = jc;
Ee.Search = Ec;
Ee.Empty = bc;
Ee.Chevron = cs;
Ee.Footer = xc;
Ee.Header = Cc;
Ee.EventsTarget = am;
Ee.DropdownTarget = sm;
Ee.Group = Sc;
Ee.ClearButton = rm;
Ee.HiddenInput = im;
function um({ children: e, role: t }) {
  const n = p.use(jy);
  return n ? /* @__PURE__ */ l.jsx("div", {
    role: t,
    "aria-labelledby": n.labelId,
    "aria-describedby": n.describedBy,
    children: e
  }) : /* @__PURE__ */ l.jsx(l.Fragment, { children: e });
}
const Nc = p.createContext(null), x0 = { hiddenInputValuesSeparator: "," }, Pc = so(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, readOnly: i, name: c, hiddenInputValuesSeparator: u, hiddenInputProps: f, maxSelectedValues: m, disabled: d, ...h } = X("CheckboxGroup", x0, e), [g, v] = We({
    value: t,
    defaultValue: n,
    finalValue: [],
    onChange: o
  }), b = (S) => {
    const C = typeof S == "string" ? S : S.currentTarget.value;
    if (i) return;
    const E = g.includes(C);
    !E && m && g.length >= m || v(E ? g.filter((T) => T !== C) : [...g, C]);
  }, w = (S) => {
    if (d) return !0;
    if (!m) return !1;
    const C = g.includes(S), E = g.length >= m;
    return !C && E;
  }, j = g.join(u);
  return /* @__PURE__ */ l.jsx(Nc, {
    value: {
      value: g,
      onChange: b,
      size: r,
      isDisabled: w
    },
    children: /* @__PURE__ */ l.jsxs(At.Wrapper, {
      size: r,
      ...s,
      ...h,
      labelElement: "div",
      __staticSelector: "CheckboxGroup",
      children: [/* @__PURE__ */ l.jsx(um, {
        role: "group",
        children: a
      }), /* @__PURE__ */ l.jsx("input", {
        type: "hidden",
        name: c,
        value: j,
        ...f
      })]
    })
  });
}));
Pc.classes = At.Wrapper.classes;
Pc.displayName = "@mantine/core/CheckboxGroup";
var dm = { card: "m_26775b0a" };
const fm = p.createContext(null), S0 = { withBorder: !0 }, pm = _e((e, { radius: t }) => ({ card: { "--card-radius": bt(t) } })), Oa = ce((e) => {
  const t = X("CheckboxCard", S0, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: c, mod: u, withBorder: f, value: m, onClick: d, defaultChecked: h, onChange: g, indeterminate: v, attributes: b, ...w } = t, j = Ne({
    name: "CheckboxCard",
    classes: dm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: i,
    varsResolver: pm,
    rootSelector: "card"
  }), S = p.use(Nc), C = typeof c == "boolean" ? c : S ? S.value.includes(m || "") : void 0, [E, T] = We({
    value: C,
    defaultValue: h,
    finalValue: !1,
    onChange: g
  });
  return /* @__PURE__ */ l.jsx(fm, {
    value: {
      checked: E,
      indeterminate: v
    },
    children: /* @__PURE__ */ l.jsx(Ft, {
      mod: [{
        "with-border": f,
        checked: E,
        indeterminate: v
      }, u],
      ...j("card"),
      ...w,
      role: "checkbox",
      "aria-checked": v ? "mixed" : E,
      onClick: (D) => {
        d?.(D), S?.onChange(m || ""), T(!E);
      }
    })
  });
});
Oa.displayName = "@mantine/core/CheckboxCard";
Oa.classes = dm;
Oa.varsResolver = pm;
function $a({ size: e, style: t, ...n }) {
  const o = e !== void 0 ? {
    width: Ae(e),
    height: Ae(e),
    ...t
  } : t;
  return /* @__PURE__ */ l.jsx("svg", {
    viewBox: "0 0 10 7",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    style: o,
    "aria-hidden": !0,
    ...n,
    children: /* @__PURE__ */ l.jsx("path", {
      d: "M4 4.586L1.707 2.293A1 1 0 1 0 .293 3.707l3 3a.997.997 0 0 0 1.414 0l5-5A1 1 0 1 0 8.293.293L4 4.586z",
      fill: "currentColor",
      fillRule: "evenodd",
      clipRule: "evenodd"
    })
  });
}
function mm({ indeterminate: e, ...t }) {
  return e ? /* @__PURE__ */ l.jsx("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 32 6",
    "aria-hidden": !0,
    ...t,
    children: /* @__PURE__ */ l.jsx("rect", {
      width: "32",
      height: "6",
      fill: "currentColor",
      rx: "3"
    })
  }) : /* @__PURE__ */ l.jsx($a, { ...t });
}
var hm = {
  indicator: "m_5e5256ee",
  icon: "m_1b1c543a",
  "indicator--outline": "m_76e20374"
};
const C0 = {
  icon: mm,
  variant: "filled",
  radius: "sm"
}, gm = _e((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = No({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--checkbox-size": qe(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : bt(t),
    "--checkbox-color": s === "outline" ? c : ot(n, e),
    "--checkbox-icon-color": r ? ot(r, e) : is(a, e) ? br({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), _a = ce((e) => {
  const t = X("CheckboxIndicator", C0, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: c, indeterminate: u, radius: f, color: m, iconColor: d, autoContrast: h, checked: g, mod: v, variant: b, disabled: w, attributes: j, ...S } = t, C = Ne({
    name: "CheckboxIndicator",
    classes: hm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: j,
    vars: i,
    varsResolver: gm,
    rootSelector: "indicator"
  }), E = p.use(fm), T = typeof u == "boolean" ? u : E?.indeterminate, D = typeof g == "boolean" || typeof u == "boolean" ? g || u : E?.checked || E?.indeterminate || !1;
  return /* @__PURE__ */ l.jsx(oe, {
    ...C("indicator", { variant: b }),
    variant: b,
    mod: [{
      checked: D,
      disabled: w
    }, v],
    ...S,
    children: /* @__PURE__ */ l.jsx(c, {
      indeterminate: T,
      ...C("icon")
    })
  });
});
_a.displayName = "@mantine/core/CheckboxIndicator";
_a.classes = hm;
_a.varsResolver = gm;
var vm = {
  root: "m_5f75b09e",
  body: "m_5f6e695e",
  labelWrapper: "m_d3ea56bb",
  label: "m_8ee546b8",
  description: "m_328f68c0",
  error: "m_8e8a99cc"
};
const j0 = vm;
function Tc({ __staticSelector: e, __stylesApiProps: t, className: n, classNames: o, styles: r, unstyled: s, children: a, label: i, description: c, id: u, disabled: f, error: m, size: d, labelPosition: h = "left", bodyElement: g = "div", labelElement: v = "label", variant: b, style: w, vars: j, mod: S, attributes: C, ...E }) {
  const T = Ne({
    name: e,
    props: t,
    className: n,
    style: w,
    classes: vm,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: C
  }), D = c ? `${u}-description` : void 0, x = m && typeof m != "boolean" ? `${u}-error` : void 0;
  return /* @__PURE__ */ l.jsx(oe, {
    ...T("root"),
    __vars: {
      "--label-fz": Js(d),
      "--label-lh": qe(d, "label-lh")
    },
    mod: [{ "label-position": h }, S],
    variant: b,
    size: d,
    ...E,
    children: /* @__PURE__ */ l.jsxs(oe, {
      component: g,
      htmlFor: g === "label" ? u : void 0,
      ...T("body"),
      children: [a, /* @__PURE__ */ l.jsxs("div", {
        ...T("labelWrapper"),
        "data-disabled": f || void 0,
        children: [
          i && /* @__PURE__ */ l.jsx(oe, {
            component: v,
            htmlFor: v === "label" ? u : void 0,
            ...T("label"),
            "data-disabled": f || void 0,
            children: i
          }),
          c && /* @__PURE__ */ l.jsx(At.Description, {
            id: D,
            size: d,
            __inheritStyles: !1,
            ...T("description"),
            children: c
          }),
          m && typeof m != "boolean" && /* @__PURE__ */ l.jsx(At.Error, {
            id: x,
            size: d,
            __inheritStyles: !1,
            ...T("error"),
            children: m
          })
        ]
      })]
    })
  });
}
Tc.displayName = "@mantine/core/InlineInput";
var ym = {
  root: "m_bf2d988c",
  inner: "m_26062bec",
  input: "m_26063560",
  icon: "m_bf295423",
  "input--outline": "m_215c4542"
};
const k0 = {
  labelPosition: "right",
  icon: mm,
  withErrorStyles: !0,
  variant: "filled",
  radius: "sm"
}, bm = _e((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = No({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--checkbox-size": qe(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : bt(t),
    "--checkbox-color": s === "outline" ? c : ot(n, e),
    "--checkbox-icon-color": r ? ot(r, e) : is(a, e) ? br({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), mn = ce((e) => {
  const t = X("Checkbox", k0, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, label: u, id: f, size: m, radius: d, wrapperProps: h, checked: g, labelPosition: v, description: b, error: w, disabled: j, variant: S, indeterminate: C, icon: E, rootRef: T, iconColor: D, onChange: x, autoContrast: M, mod: O, attributes: _, readOnly: B, onClick: F, withErrorStyles: L, ref: V, ...A } = t, R = p.useRef(null), P = p.use(Nc), $ = m || P?.size, I = Ne({
    name: "Checkbox",
    props: t,
    classes: ym,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: _,
    vars: i,
    varsResolver: bm
  }), { styleProps: z, rest: H } = Df(A), q = St(f), G = [
    b ? `${q}-description` : void 0,
    w && typeof w != "boolean" ? `${q}-error` : void 0,
    H["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, re = {
    checked: P?.value.includes(H.value) ?? g,
    onChange: (Q) => {
      B || (P?.onChange(Q), x?.(Q));
    }
  }, se = P?.isDisabled?.(H.value) ?? !1, te = j || se;
  return p.useEffect(() => {
    R.current && (R.current.indeterminate = C || !1, C ? R.current.setAttribute("data-indeterminate", "true") : R.current.removeAttribute("data-indeterminate"));
  }, [C]), /* @__PURE__ */ l.jsx(Tc, {
    ...I("root"),
    __staticSelector: "Checkbox",
    __stylesApiProps: t,
    id: q,
    size: $,
    labelPosition: v,
    label: u,
    description: b,
    error: w,
    disabled: te,
    classNames: n,
    styles: s,
    unstyled: a,
    "data-checked": re.checked || g || void 0,
    variant: S,
    ref: T,
    mod: O,
    attributes: _,
    inert: H.inert,
    ...z,
    ...h,
    children: /* @__PURE__ */ l.jsxs(oe, {
      ...I("inner"),
      mod: { labelPosition: v },
      children: [/* @__PURE__ */ l.jsx(oe, {
        component: "input",
        id: q,
        ref: Ie(R, V),
        mod: {
          error: !!w,
          "with-error-styles": L
        },
        ...I("input", {
          focusable: !0,
          variant: S
        }),
        ...H,
        ...re,
        "aria-describedby": G,
        disabled: te,
        inert: H.inert,
        type: "checkbox",
        onClick: (Q) => {
          B && re.checked === void 0 && Q.preventDefault(), F?.(Q);
        }
      }), /* @__PURE__ */ l.jsx(E, {
        indeterminate: C,
        ...I("icon")
      })]
    })
  });
});
mn.classes = {
  ...ym,
  ...j0
};
mn.varsResolver = bm;
mn.displayName = "@mantine/core/Checkbox";
mn.Group = Pc;
mn.Indicator = _a;
mn.Card = Oa;
function Wr(e) {
  return "group" in e;
}
function wm({ options: e, search: t, limit: n }) {
  const o = t.trim().toLowerCase(), r = [];
  for (let s = 0; s < e.length; s += 1) {
    const a = e[s];
    if (r.length === n) return r;
    Wr(a) && r.push({
      group: a.group,
      items: wm({
        options: a.items,
        search: t,
        limit: n - r.length
      })
    }), Wr(a) || a.label.toLowerCase().includes(o) && r.push(a);
  }
  return r;
}
function E0(e) {
  if (e.length === 0) return !0;
  for (const t of e)
    if (!("group" in t) || t.items.length > 0) return !1;
  return !0;
}
function xm(e, t = /* @__PURE__ */ new Set()) {
  if (Array.isArray(e))
    for (const n of e) if (Wr(n)) xm(n.items, t);
    else {
      if (typeof n.value > "u") throw new Error("[@mantine/core] Each option must have value property");
      if (t.has(n.value)) throw new Error(`[@mantine/core] Duplicate options are not supported. Option with value "${n.value}" was provided more than once`);
      t.add(n.value);
    }
}
function R0(e, t) {
  return Array.isArray(e) ? e.includes(t) : e === t;
}
function Sm({ data: e, withCheckIcon: t, withAlignedLabels: n, value: o, checkIconPosition: r, unstyled: s, renderOption: a }) {
  if (!Wr(e)) {
    const c = R0(o, e.value), u = t && (c ? /* @__PURE__ */ l.jsx($a, { className: mt.optionsDropdownCheckIcon }) : n ? /* @__PURE__ */ l.jsx("div", { className: mt.optionsDropdownCheckPlaceholder }) : null), f = /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      r === "left" && u,
      /* @__PURE__ */ l.jsx("span", { children: e.label }),
      r === "right" && u
    ] });
    return /* @__PURE__ */ l.jsx(Ee.Option, {
      value: e.value,
      disabled: e.disabled,
      className: dn({ [mt.optionsDropdownOption]: !s }),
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
  const i = e.items.map((c) => /* @__PURE__ */ l.jsx(Sm, {
    data: c,
    value: o,
    unstyled: s,
    withCheckIcon: t,
    withAlignedLabels: n,
    checkIconPosition: r,
    renderOption: a
  }, `${c.value}`));
  return /* @__PURE__ */ l.jsx(Ee.Group, {
    label: e.group,
    children: i
  });
}
function N0({ data: e, hidden: t, hiddenWhenEmpty: n, filter: o, search: r, limit: s, maxDropdownHeight: a, floatingHeight: i, withScrollArea: c = !0, filterOptions: u = !0, withCheckIcon: f = !1, withAlignedLabels: m = !1, value: d, checkIconPosition: h, nothingFoundMessage: g, unstyled: v, labelId: b, renderOption: w, scrollAreaProps: j, "aria-label": S }) {
  const C = Dt();
  xm(e);
  const E = typeof r == "string" ? (o || wm)({
    options: e,
    search: u ? r : "",
    limit: s ?? 1 / 0
  }) : e, T = E0(E), D = E.map((x, M) => /* @__PURE__ */ l.jsx(Sm, {
    data: x,
    withCheckIcon: f,
    withAlignedLabels: m,
    value: d,
    checkIconPosition: h,
    unstyled: v,
    renderOption: w
  }, Wr(x) ? `group-${typeof x.group == "string" ? x.group : M}` : `${x.value}`));
  return /* @__PURE__ */ l.jsx(Ee.Dropdown, {
    hidden: t || n && T,
    "data-composed": !0,
    children: /* @__PURE__ */ l.jsxs(Ee.Options, {
      labelledBy: b,
      "aria-label": S,
      children: [c ? /* @__PURE__ */ l.jsx(ao.Autosize, {
        mah: (i ?? C.floatingHeight) === "viewport" ? "var(--combobox-floating-options-max-height)" : a ?? 220,
        type: "scroll",
        scrollbarSize: "var(--combobox-padding)",
        offsetScrollbars: "y",
        ...j,
        children: D
      }) : D, T && g && /* @__PURE__ */ l.jsx(Ee.Empty, { children: g })]
    })
  });
}
function P0(e) {
  const t = e.currentTarget;
  return rn(t).activeElement !== t;
}
var Cm = {
  root: "m_de3d2490",
  colorOverlay: "m_862f3d1b",
  shadowOverlay: "m_98ae7f22",
  alphaOverlay: "m_95709ac0",
  childrenOverlay: "m_93e74e3"
};
const gd = { withShadow: !0 }, jm = _e((e, { radius: t, size: n }) => ({ root: {
  "--cs-radius": t === void 0 ? void 0 : bt(t),
  "--cs-size": Ae(n)
} })), Sr = ga((e) => {
  const t = X("ColorSwatch", gd, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, radius: u, withShadow: f, children: m, attributes: d, ...h } = X("ColorSwatch", gd, t), g = Ne({
    name: "ColorSwatch",
    props: t,
    classes: Cm,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: d,
    vars: i,
    varsResolver: jm
  });
  return /* @__PURE__ */ l.jsxs(oe, {
    ...g("root", { focusable: !0 }),
    ...h,
    children: [
      /* @__PURE__ */ l.jsx("span", { ...g("alphaOverlay") }),
      f && /* @__PURE__ */ l.jsx("span", { ...g("shadowOverlay") }),
      /* @__PURE__ */ l.jsx("span", { ...g("colorOverlay", { style: { backgroundColor: c } }) }),
      /* @__PURE__ */ l.jsx("span", {
        ...g("childrenOverlay"),
        children: m
      })
    ]
  });
});
Sr.classes = Cm;
Sr.varsResolver = jm;
Sr.displayName = "@mantine/core/ColorSwatch";
function Ot(e, t = 0, n = 10 ** t) {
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
const M0 = {
  grad: 360 / 400,
  turn: 360,
  rad: 360 / (Math.PI * 2)
};
function A0(e, t = "deg") {
  return Number(e) * (M0[t] || 1);
}
const I0 = /hsla?\(?\s*(-?\d*\.?\d+)(deg|rad|grad|turn)?[,\s]+(-?\d*\.?\d+)%?[,\s]+(-?\d*\.?\d+)%?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function vd(e) {
  const t = I0.exec(e);
  return t ? T0({
    h: A0(t[1], t[2]),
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
function pl({ r: e, g: t, b: n, a: o }) {
  const r = Math.max(e, t, n), s = r - Math.min(e, t, n), a = s ? r === e ? (t - n) / s : r === t ? 2 + (n - e) / s : 4 + (e - t) / s : 0;
  return {
    h: Ot(60 * (a < 0 ? a + 6 : a), 3),
    s: Ot(r ? s / r * 100 : 0, 3),
    v: Ot(r / 255 * 100, 3),
    a: o
  };
}
function ml(e) {
  const t = e[0] === "#" ? e.slice(1) : e;
  return t.length === 3 ? pl({
    r: parseInt(t[0] + t[0], 16),
    g: parseInt(t[1] + t[1], 16),
    b: parseInt(t[2] + t[2], 16),
    a: 1
  }) : pl({
    r: parseInt(t.slice(0, 2), 16),
    g: parseInt(t.slice(2, 4), 16),
    b: parseInt(t.slice(4, 6), 16),
    a: 1
  });
}
function D0(e) {
  const t = e[0] === "#" ? e.slice(1) : e, n = (s) => Ot(parseInt(s, 16) / 255, 3);
  if (t.length === 4) {
    const s = t.slice(0, 3), a = n(t[3] + t[3]);
    return {
      ...ml(s),
      a
    };
  }
  const o = t.slice(0, 6), r = n(t.slice(6, 8));
  return {
    ...ml(o),
    a: r
  };
}
const L0 = /rgba?\(?\s*(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function yd(e) {
  const t = L0.exec(e);
  return t ? pl({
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
const km = {
  hex: /^#?([0-9A-F]{3}){1,2}$/i,
  hexa: /^#?([0-9A-F]{4}){1,2}$/i,
  rgb: /^rgb\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  rgba: /^rgba\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  hsl: /hsl\(\s*(\d+)\s*,\s*(\d+(?:\.\d+)?%)\s*,\s*(\d+(?:\.\d+)?%)\)/i,
  hsla: /^hsla\((\d+),\s*([\d.]+)%,\s*([\d.]+)%,\s*(\d*(?:\.\d+)?)\)$/i
}, O0 = {
  hex: ml,
  hexa: D0,
  rgb: yd,
  rgba: yd,
  hsl: vd,
  hsla: vd
};
function Dr(e) {
  for (const [, t] of Object.entries(km)) if (t.test(e)) return !0;
  return !1;
}
function po(e) {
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
  for (const [n, o] of Object.entries(km)) if (o.test(t)) return O0[n](t);
  return {
    h: 0,
    s: 0,
    v: 0,
    a: 1
  };
}
const Fa = p.createContext(null);
function Mc({ position: e, ...t }) {
  return /* @__PURE__ */ l.jsx(oe, {
    __vars: {
      "--thumb-y-offset": `${e.y * 100}%`,
      "--thumb-x-offset": `${e.x * 100}%`
    },
    ...t
  });
}
Mc.displayName = "@mantine/core/ColorPickerThumb";
var za = {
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
const Cr = ce((e) => {
  const t = X("ColorSlider", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, onChange: c, onChangeEnd: u, maxValue: f, round: m, size: d = "md", focusable: h = !0, value: g, overlays: v, thumbColor: b = "transparent", onScrubStart: w, onScrubEnd: j, __staticSelector: S = "ColorPicker", attributes: C, ref: E, ...T } = t, D = Ne({
    name: S,
    classes: za,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: C,
    rootSelector: "slider"
  }), x = p.use(Fa)?.getStyles || D, M = gn(), [O, _] = p.useState({
    y: 0,
    x: g / f
  }), B = p.useRef(O), F = (P) => m ? Math.round(P * f) : P * f, { ref: L } = Bf(({ x: P, y: $ }) => {
    B.current = {
      x: P,
      y: $
    }, c?.(F(P));
  }, {
    onScrubEnd: () => {
      const { x: P } = B.current;
      u?.(F(P)), j?.();
    },
    onScrubStart: w
  });
  Gn(() => {
    _({
      y: 0,
      x: g / f
    });
  }, [g]);
  const V = (P, $) => {
    P.preventDefault();
    const I = zf($);
    c?.(F(I.x)), u?.(F(I.x));
  }, A = (P) => {
    switch (P.key) {
      case "ArrowRight":
        V(P, {
          x: O.x + 0.05,
          y: O.y
        });
        break;
      case "ArrowLeft":
        V(P, {
          x: O.x - 0.05,
          y: O.y
        });
    }
  }, R = v.map((P, $) => /* @__PURE__ */ p.createElement("div", {
    ...x("sliderOverlay"),
    style: P,
    key: $
  }));
  return /* @__PURE__ */ l.jsxs(oe, {
    ...T,
    ref: Ie(L, E),
    ...x("slider"),
    size: d,
    role: "slider",
    "aria-valuenow": g,
    "aria-valuemax": f,
    "aria-valuemin": 0,
    tabIndex: h ? 0 : -1,
    onKeyDown: A,
    "data-focus-ring": M.focusRing,
    __vars: { "--cp-thumb-size": `var(--cp-thumb-size-${d})` },
    children: [R, /* @__PURE__ */ l.jsx(Mc, {
      position: O,
      ...x("thumb", { style: {
        top: Ae(1),
        background: b
      } })
    })]
  });
});
Cr.displayName = "@mantine/core/ColorSlider";
Cr.classes = za;
const $0 = { __staticSelector: "AlphaSlider" }, Ac = ce((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = X("AlphaSlider", $0, e);
  return /* @__PURE__ */ l.jsx(Cr, {
    ...s,
    value: t,
    onChange: (a) => n?.(Ot(a, 2)),
    onChangeEnd: (a) => o?.(Ot(a, 2)),
    maxValue: 1,
    round: !1,
    "data-alpha": !0,
    overlays: [
      {
        backgroundImage: "linear-gradient(45deg, var(--slider-checkers) 25%, transparent 25%), linear-gradient(-45deg, var(--slider-checkers) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, var(--slider-checkers) 75%), linear-gradient(-45deg, var(--mantine-color-body) 75%, var(--slider-checkers) 75%)",
        backgroundSize: `${Ae(8)} ${Ae(8)}`,
        backgroundPosition: `0 0, 0 ${Ae(4)}, ${Ae(4)} ${Ae(-4)}, ${Ae(-4)} 0`
      },
      { backgroundImage: `linear-gradient(90deg, transparent, ${r})` },
      { boxShadow: `rgba(0, 0, 0, .1) 0 0 0 ${Ae(1)} inset, rgb(0, 0, 0, .15) 0 0 ${Ae(4)} inset` }
    ]
  });
});
Ac.displayName = "@mantine/core/AlphaSlider";
Ac.classes = Cr.classes;
function Em({ h: e, s: t, v: n, a: o }) {
  const r = e / 360 * 6, s = t / 100, a = n / 100, i = Math.floor(r), c = a * (1 - s), u = a * (1 - (r - i) * s), f = a * (1 - (1 - r + i) * s), m = i % 6;
  return {
    r: Ot([
      a,
      u,
      c,
      c,
      f,
      a
    ][m] * 255),
    g: Ot([
      f,
      a,
      a,
      u,
      c,
      c
    ][m] * 255),
    b: Ot([
      c,
      c,
      f,
      a,
      a,
      u
    ][m] * 255),
    a: Ot(o, 2)
  };
}
function bd(e, t) {
  const { r: n, g: o, b: r, a: s } = Em(e);
  return t ? `rgba(${n}, ${o}, ${r}, ${Ot(s, 2)})` : `rgb(${n}, ${o}, ${r})`;
}
function wd({ h: e, s: t, v: n, a: o }, r) {
  const s = (200 - t) * n / 100, a = {
    h: Math.round(e),
    s: Math.round(s > 0 && s < 200 ? t * n / 100 / (s <= 100 ? s : 200 - s) * 100 : 0),
    l: Math.round(s / 2)
  };
  return r ? `hsla(${a.h}, ${a.s}%, ${a.l}%, ${Ot(o, 2)})` : `hsl(${a.h}, ${a.s}%, ${a.l}%)`;
}
function Hs(e) {
  const t = e.toString(16);
  return t.length < 2 ? `0${t}` : t;
}
function Rm(e) {
  const { r: t, g: n, b: o } = Em(e);
  return `#${Hs(t)}${Hs(n)}${Hs(o)}`;
}
function _0(e) {
  const t = Math.round(e.a * 255);
  return `${Rm(e)}${Hs(t)}`;
}
const Ti = {
  hex: Rm,
  hexa: (e) => _0(e),
  rgb: (e) => bd(e, !1),
  rgba: (e) => bd(e, !0),
  hsl: (e) => wd(e, !1),
  hsla: (e) => wd(e, !0)
};
function Wt(e, t) {
  return t ? e in Ti ? Ti[e](t) : Ti.hex(t) : "#000000";
}
const F0 = { __staticSelector: "HueSlider" }, Ic = ce((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = X("HueSlider", F0, e);
  return /* @__PURE__ */ l.jsx(Cr, {
    ...s,
    value: t,
    onChange: n,
    onChangeEnd: o,
    maxValue: 360,
    thumbColor: `hsl(${t}, 100%, 50%)`,
    round: !0,
    "data-hue": !0,
    overlays: [{ backgroundImage: "linear-gradient(to right,hsl(0,100%,50%),hsl(60,100%,50%),hsl(120,100%,50%),hsl(170,100%,50%),hsl(240,100%,50%),hsl(300,100%,50%),hsl(360,100%,50%))" }, { boxShadow: `rgba(0, 0, 0, .1) 0 0 0 ${Ae(1)} inset, rgb(0, 0, 0, .15) 0 0 ${Ae(4)} inset` }]
  });
});
Ic.displayName = "@mantine/core/HueSlider";
Ic.classes = Cr.classes;
function Nm({ className: e, onChange: t, onChangeEnd: n, value: o, saturationLabel: r, focusable: s = !0, size: a, color: i, onScrubStart: c, onScrubEnd: u, ...f }) {
  const { getStyles: m } = p.use(Fa), [d, h] = p.useState({
    x: o.s / 100,
    y: 1 - o.v / 100
  }), g = p.useRef(d), { ref: v } = Bf(({ x: j, y: S }) => {
    g.current = {
      x: j,
      y: S
    }, t({
      s: Math.round(j * 100),
      v: Math.round((1 - S) * 100)
    });
  }, {
    onScrubEnd: () => {
      const { x: j, y: S } = g.current;
      n({
        s: Math.round(j * 100),
        v: Math.round((1 - S) * 100)
      }), u?.();
    },
    onScrubStart: c
  });
  p.useEffect(() => {
    h({
      x: o.s / 100,
      y: 1 - o.v / 100
    });
  }, [o.s, o.v]);
  const b = (j, S) => {
    j.preventDefault();
    const C = zf(S);
    t({
      s: Math.round(C.x * 100),
      v: Math.round((1 - C.y) * 100)
    }), n({
      s: Math.round(C.x * 100),
      v: Math.round((1 - C.y) * 100)
    });
  }, w = (j) => {
    switch (j.key) {
      case "ArrowUp":
        b(j, {
          y: d.y - 0.05,
          x: d.x
        });
        break;
      case "ArrowDown":
        b(j, {
          y: d.y + 0.05,
          x: d.x
        });
        break;
      case "ArrowRight":
        b(j, {
          x: d.x + 0.05,
          y: d.y
        });
        break;
      case "ArrowLeft":
        b(j, {
          x: d.x - 0.05,
          y: d.y
        });
    }
  };
  return /* @__PURE__ */ l.jsxs(oe, {
    ...m("saturation"),
    ref: v,
    ...f,
    role: "slider",
    "aria-label": r,
    "aria-valuenow": d.x,
    "aria-valuetext": Wt("rgba", o),
    tabIndex: s ? 0 : -1,
    onKeyDown: w,
    children: [
      /* @__PURE__ */ l.jsx("div", { ...m("saturationOverlay", { style: { backgroundColor: `hsl(${o.h}, 100%, 50%)` } }) }),
      /* @__PURE__ */ l.jsx("div", { ...m("saturationOverlay", { style: { backgroundImage: "linear-gradient(90deg, #fff, transparent)" } }) }),
      /* @__PURE__ */ l.jsx("div", { ...m("saturationOverlay", { style: { backgroundImage: "linear-gradient(0deg, #000, transparent)" } }) }),
      /* @__PURE__ */ l.jsx(Mc, {
        position: d,
        ...m("thumb", { style: { backgroundColor: i } })
      })
    ]
  });
}
Nm.displayName = "@mantine/core/Saturation";
function Pm({ className: e, datatype: t, setValue: n, onChangeEnd: o, size: r, focusable: s, data: a, swatchesPerRow: i, value: c, ...u }) {
  const f = p.use(Fa), m = a.map((d, h) => /* @__PURE__ */ p.createElement(Sr, {
    ...f.getStyles("swatch"),
    unstyled: f.unstyled,
    component: "button",
    type: "button",
    color: d,
    key: h,
    radius: "sm",
    onClick: () => {
      n(d), o?.(d);
    },
    "aria-label": d,
    tabIndex: s ? 0 : -1,
    "data-swatch": !0
  }, c === d && /* @__PURE__ */ l.jsx($a, {
    size: "35%",
    color: xy(d) < 0.5 ? "white" : "black"
  })));
  return /* @__PURE__ */ l.jsx(oe, {
    ...f.getStyles("swatches"),
    ...u,
    children: m
  });
}
Pm.displayName = "@mantine/core/Swatches";
const z0 = {
  swatchesPerRow: 7,
  withPicker: !0,
  focusable: !0,
  size: "md",
  __staticSelector: "ColorPicker"
}, Tm = _e((e, { size: t, swatchesPerRow: n }) => ({ wrapper: {
  "--cp-preview-size": qe(t, "cp-preview-size"),
  "--cp-width": qe(t, "cp-width"),
  "--cp-body-spacing": Pt(t),
  "--cp-swatch-size": `${100 / n}%`,
  "--cp-thumb-size": qe(t, "cp-thumb-size"),
  "--cp-saturation-height": qe(t, "cp-saturation-height")
} })), Ba = ce((e) => {
  const t = X("ColorPicker", z0, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, format: c = "hex", value: u, defaultValue: f, onChange: m, onChangeEnd: d, withPicker: h, size: g, saturationLabel: v, hueLabel: b, alphaLabel: w, focusable: j, swatches: S, swatchesPerRow: C, fullWidth: E, onColorSwatchClick: T, __staticSelector: D, mod: x, attributes: M, name: O, hiddenInputProps: _, ...B } = t, F = Ne({
    name: D,
    props: t,
    classes: za,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: M,
    rootSelector: "wrapper",
    vars: i,
    varsResolver: Tm
  }), L = p.useRef(c || "hex"), V = p.useRef(""), A = p.useRef(-1), R = p.useRef(!1), P = c === "hexa" || c === "rgba" || c === "hsla", [$, I, z] = We({
    value: u,
    defaultValue: f,
    finalValue: "#FFFFFF",
    onChange: m
  }), [H, q] = p.useState(po($)), G = () => {
    window.clearTimeout(A.current), R.current = !0;
  }, re = () => {
    window.clearTimeout(A.current), A.current = window.setTimeout(() => {
      R.current = !1;
    }, 200);
  }, se = (te) => {
    q((Q) => {
      const fe = {
        ...Q,
        ...te
      };
      return V.current = Wt(L.current, fe), fe;
    }), I(V.current);
  };
  return Gn(() => {
    typeof u == "string" && Dr(u) && !R.current && q(po(u));
  }, [u]), Gn(() => {
    L.current = c || "hex", I(Wt(L.current, H));
  }, [c]), /* @__PURE__ */ l.jsx(Fa, {
    value: {
      getStyles: F,
      unstyled: a
    },
    children: /* @__PURE__ */ l.jsxs(oe, {
      ...F("wrapper"),
      size: g,
      mod: [{ "full-width": E }, x],
      ...B,
      children: [
        O && /* @__PURE__ */ l.jsx("input", {
          type: "hidden",
          name: O,
          value: $,
          ..._
        }),
        h && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(Nm, {
          value: H,
          onChange: se,
          onChangeEnd: ({ s: te, v: Q }) => d?.(Wt(L.current, {
            ...H,
            s: te,
            v: Q
          })),
          color: $,
          size: g,
          focusable: j,
          saturationLabel: v,
          onScrubStart: G,
          onScrubEnd: re
        }), /* @__PURE__ */ l.jsxs("div", {
          ...F("body"),
          children: [/* @__PURE__ */ l.jsxs("div", {
            ...F("sliders"),
            children: [/* @__PURE__ */ l.jsx(Ic, {
              value: H.h,
              onChange: (te) => se({ h: te }),
              onChangeEnd: (te) => d?.(Wt(L.current, {
                ...H,
                h: te
              })),
              size: g,
              focusable: j,
              "aria-label": b,
              onScrubStart: G,
              onScrubEnd: re
            }), P && /* @__PURE__ */ l.jsx(Ac, {
              value: H.a,
              onChange: (te) => se({ a: te }),
              onChangeEnd: (te) => {
                d?.(Wt(L.current, {
                  ...H,
                  a: te
                }));
              },
              size: g,
              color: Wt("hex", H),
              focusable: j,
              "aria-label": w,
              onScrubStart: G,
              onScrubEnd: re
            })]
          }), P && /* @__PURE__ */ l.jsx(Sr, {
            color: $,
            radius: "sm",
            size: "var(--cp-preview-size)",
            ...F("preview")
          })]
        })] }),
        Array.isArray(S) && /* @__PURE__ */ l.jsx(Pm, {
          data: S,
          swatchesPerRow: C,
          focusable: j,
          setValue: I,
          value: $,
          onChangeEnd: (te) => {
            const Q = Wt(c, po(te));
            T?.(Q), d?.(Q), z || q(po(te));
          }
        })
      ]
    })
  });
});
Ba.classes = za;
Ba.varsResolver = Tm;
Ba.displayName = "@mantine/core/ColorPicker";
function B0({ style: e, ...t }) {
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
var xd = {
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
}, Mm = _e((e, { size: t }) => ({
  eyeDropperIcon: { "--ci-eye-dropper-icon-size": qe(t, "ci-eye-dropper-icon-size") },
  eyeDropperButton: { "--ci-button-size": qe(t, "ci-button-size") },
  colorPreview: { "--ci-preview-size": qe(t, "ci-preview-size") }
})), us = ce((e) => {
  const t = X([
    "Input",
    "InputWrapper",
    "ColorInput"
  ], Sd, e), { classNames: n, styles: o, unstyled: r, disallowInput: s, fixOnBlur: a, popoverProps: i, withPreview: c, withEyeDropper: u, eyeDropperIcon: f, closeOnColorSwatchClick: m, eyeDropperButtonProps: d, value: h, defaultValue: g, onChange: v, onChangeEnd: b, onClick: w, onFocus: j, onBlur: S, inputProps: C, format: E = "hex", wrapperProps: T, readOnly: D, withPicker: x, swatches: M, disabled: O, leftSection: _, rightSection: B, swatchesPerRow: F, fullWidth: L, ...V } = ky("ColorInput", Sd, e), A = Ne({
    name: "ColorInput",
    props: t,
    classes: xd,
    classNames: n,
    styles: o,
    unstyled: r,
    rootSelector: "wrapper",
    vars: t.vars,
    varsResolver: Mm
  }), { resolvedClassNames: R, resolvedStyles: P } = yr({
    classNames: n,
    styles: o,
    props: t
  }), [$, I] = p.useState(!1), [z, H] = p.useState(""), [q, G] = We({
    value: h,
    defaultValue: g,
    finalValue: "",
    onChange: v
  }), { supported: re, open: se } = Gy(), te = /* @__PURE__ */ l.jsx(Hn, {
    ...d,
    ...A("eyeDropperButton", {
      className: d?.className,
      style: d?.style
    }),
    variant: "subtle",
    color: "gray",
    unstyled: r,
    onClick: () => se().then((W) => {
      if (W?.sRGBHex) {
        const ne = Wt(E, po(W.sRGBHex));
        G(ne), b?.(ne);
      }
    }).catch(() => {
    }),
    children: f || /* @__PURE__ */ l.jsx(B0, { ...A("eyeDropperIcon") })
  }), Q = (W) => {
    j?.(W), I(!0);
  }, fe = (W) => {
    a && G(z), S?.(W), I(!1);
  }, J = (W) => {
    w?.(W), I(!0);
  };
  return p.useEffect(() => {
    (Dr(q) || q.trim() === "") && H(q);
  }, [q]), Gn(() => {
    Dr(q) && G(Wt(E, po(q)));
  }, [E]), /* @__PURE__ */ l.jsx(At.Wrapper, {
    ...T,
    classNames: R,
    styles: P,
    __staticSelector: "ColorInput",
    children: /* @__PURE__ */ l.jsxs(Oe, {
      __staticSelector: "ColorInput",
      position: "bottom-start",
      offset: 5,
      opened: $,
      width: L ? "target" : void 0,
      ...i,
      classNames: R,
      styles: P,
      unstyled: r,
      withRoles: !1,
      disabled: D || x === !1 && (!Array.isArray(M) || M.length === 0),
      children: [/* @__PURE__ */ l.jsx(Oe.Target, { children: /* @__PURE__ */ l.jsx(At, {
        autoComplete: "off",
        ...V,
        ...C,
        classNames: R,
        styles: P,
        disabled: O,
        __staticSelector: "ColorInput",
        onFocus: Q,
        onBlur: fe,
        onClick: J,
        spellCheck: !1,
        value: q,
        onChange: (W) => {
          const ne = W.currentTarget.value;
          G(ne), Dr(ne) && b?.(Wt(E, po(ne)));
        },
        leftSection: _ || (c ? /* @__PURE__ */ l.jsx(Sr, {
          color: Dr(q) ? q : "#fff",
          size: "var(--ci-preview-size)",
          ...A("colorPreview")
        }) : null),
        readOnly: s || D,
        pointer: s,
        unstyled: r,
        rightSection: B || (u && !O && !D && re ? te : null)
      }) }), /* @__PURE__ */ l.jsx(Oe.Dropdown, {
        onMouseDown: (W) => W.preventDefault(),
        className: xd.dropdown,
        children: /* @__PURE__ */ l.jsx(Ba, {
          __staticSelector: "ColorInput",
          value: q,
          onChange: G,
          onChangeEnd: b,
          format: E,
          swatches: M,
          swatchesPerRow: F,
          withPicker: x,
          size: C.size,
          focusable: !1,
          unstyled: r,
          styles: P,
          classNames: R,
          onColorSwatchClick: () => m && I(!1),
          attributes: T.attributes,
          fullWidth: L
        })
      })]
    })
  });
});
us.classes = It.classes;
us.varsResolver = Mm;
us.displayName = "@mantine/core/ColorInput";
var Am = {
  root: "m_3eebeb36",
  label: "m_9e365f20"
};
const V0 = { orientation: "horizontal" }, Im = _e((e, { color: t, variant: n, size: o }) => ({ root: {
  "--divider-color": t ? ot(t, e) : void 0,
  "--divider-border-style": n,
  "--divider-size": qe(o, "divider-size")
} })), Va = ce((e) => {
  const t = X("Divider", V0, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, orientation: u, label: f, labelPosition: m, mod: d, attributes: h, ...g } = t, v = Ne({
    name: "Divider",
    classes: Am,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: h,
    vars: i,
    varsResolver: Im
  });
  return /* @__PURE__ */ l.jsx(oe, {
    mod: [{
      orientation: u,
      withLabel: !!f
    }, d],
    role: "separator",
    ...v("root"),
    ...g,
    children: f && /* @__PURE__ */ l.jsx(oe, {
      component: "span",
      mod: { position: m },
      ...v("label"),
      children: f
    })
  });
});
Va.classes = Am;
Va.varsResolver = Im;
Va.displayName = "@mantine/core/Divider";
const Dm = so((e) => {
  const { onChange: t, children: n, multiple: o, accept: r, name: s, form: a, resetRef: i, disabled: c, capture: u, inputProps: f, ref: m, ...d } = X("FileButton", null, e), h = p.useRef(null), g = () => {
    !c && h.current?.click();
  }, v = (w) => {
    if (w.currentTarget.files === null) return t(o ? [] : null);
    t(o ? Array.from(w.currentTarget.files) : w.currentTarget.files[0] || null);
  };
  return xf(i, () => {
    h.current && (h.current.value = "");
  }), /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx("input", {
    style: { display: "none" },
    type: "file",
    accept: r,
    multiple: o,
    onChange: v,
    ref: Ie(m, h),
    name: s,
    form: a,
    capture: u,
    ...f
  }), n({
    onClick: g,
    ...d
  })] });
});
Dm.displayName = "@mantine/core/FileButton";
const H0 = ({ value: e }) => /* @__PURE__ */ l.jsx("div", {
  style: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },
  children: Array.isArray(e) ? e.map((t) => t.name).join(", ") : e?.name
}), q0 = {
  valueComponent: H0,
  size: "sm"
}, Ha = so((e) => {
  const t = X([
    "Input",
    "InputWrapper",
    "FileInput"
  ], q0, e), { unstyled: n, vars: o, onChange: r, value: s, defaultValue: a, multiple: i, accept: c, name: u, form: f, valueComponent: m, clearable: d, clearSectionMode: h, clearButtonProps: g, readOnly: v, capture: b, fileInputProps: w, rightSection: j, size: S, placeholder: C, component: E, resetRef: T, classNames: D, styles: x, attributes: M, ...O } = t, _ = p.useRef(null), { resolvedClassNames: B, resolvedStyles: F } = yr({
    classNames: D,
    styles: x,
    props: t
  }), [L, V] = We({
    value: s,
    defaultValue: a,
    onChange: r,
    finalValue: i ? [] : null
  }), A = Array.isArray(L) ? L.length !== 0 : L !== null, R = /* @__PURE__ */ l.jsx(va, {
    ...g,
    variant: "subtle",
    onClick: () => V(i ? [] : null),
    size: S,
    unstyled: n
  }), P = d && A && !v;
  return p.useEffect(() => {
    (Array.isArray(L) && L.length === 0 || L === null) && _.current?.();
  }, [L]), /* @__PURE__ */ l.jsx(Dm, {
    onChange: V,
    multiple: i,
    accept: c,
    name: u,
    form: f,
    resetRef: Ie(_, T),
    disabled: v,
    capture: b,
    inputProps: w,
    children: ($) => /* @__PURE__ */ l.jsx(It, {
      component: E || "button",
      rightSection: j,
      __clearSection: R,
      __clearable: P,
      __clearSectionMode: h,
      ...$,
      ...O,
      __staticSelector: "FileInput",
      multiline: !0,
      type: "button",
      pointer: !0,
      __stylesApiProps: t,
      unstyled: n,
      size: S,
      classNames: D,
      styles: x,
      attributes: M,
      children: A ? /* @__PURE__ */ l.jsx(m, { value: L }) : /* @__PURE__ */ l.jsx(At.Placeholder, {
        __staticSelector: "FileInput",
        classNames: B,
        styles: F,
        attributes: M,
        children: C
      })
    })
  });
});
Ha.classes = It.classes;
Ha.displayName = "@mantine/core/FileInput";
const W0 = [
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
function jd(e) {
  Object.keys(Cd).forEach((t) => {
    e.style.setProperty(t, Cd[t], "important");
  });
}
function U0(e) {
  const t = window.getComputedStyle(e);
  if (t === null) return null;
  const n = {};
  for (const o of W0) n[o] = t[o];
  return n.boxSizing === "" ? null : {
    sizingStyle: n,
    paddingSize: parseFloat(n.paddingBottom) + parseFloat(n.paddingTop),
    borderSize: parseFloat(n.borderBottomWidth) + parseFloat(n.borderTopWidth)
  };
}
let et = null;
function K0(e, t, n = 1, o = 1 / 0) {
  et || (et = document.createElement("textarea"), et.setAttribute("tabindex", "-1"), et.setAttribute("aria-hidden", "true"), et.setAttribute("aria-label", "autosize measurement"), jd(et)), et.parentNode === null && document.body.appendChild(et);
  const { paddingSize: r, borderSize: s, sizingStyle: a } = e, { boxSizing: i } = a;
  Object.keys(a).forEach((d) => {
    et.style[d] = a[d];
  }), jd(et), et.value = t;
  let c = i === "border-box" ? et.scrollHeight + s : et.scrollHeight - r;
  et.value = t, c = i === "border-box" ? et.scrollHeight + s : et.scrollHeight - r, et.value = "x";
  const u = et.scrollHeight - r;
  let f = u * n;
  i === "border-box" && (f = f + r + s), c = Math.max(f, c);
  let m = u * o;
  return i === "border-box" && (m = m + r + s), c = Math.min(m, c), [c, u];
}
function G0({ maxRows: e, minRows: t, onChange: n, ref: o, ...r }) {
  const s = r.value !== void 0, a = p.useRef(null), i = Ie(a, o), c = p.useRef(0), u = p.useRef(0), f = () => {
    const h = a.current;
    if (!h) return;
    const g = U0(h);
    if (!g) return;
    const [v] = K0(g, h.value || h.placeholder || "x", t, e);
    c.current !== v && (c.current = v, h.style.setProperty("height", `${v}px`, "important"));
  }, m = p.useEffectEvent(f), d = (h) => {
    s || f(), n?.(h);
  };
  return p.useLayoutEffect(f), p.useEffect(() => {
    const h = () => f();
    return window.addEventListener("resize", h), () => window.removeEventListener("resize", h);
  }, []), p.useEffect(() => {
    const h = a.current;
    if (!h || typeof ResizeObserver > "u") return;
    u.current = h.offsetWidth;
    let g = 0;
    const v = new ResizeObserver(() => {
      a.current && a.current.offsetWidth !== u.current && (u.current = a.current.offsetWidth, cancelAnimationFrame(g), g = requestAnimationFrame(m));
    });
    return v.observe(h), () => {
      cancelAnimationFrame(g), v.disconnect();
    };
  }, []), p.useEffect(() => {
    const h = () => f();
    return document.fonts.addEventListener("loadingdone", h), () => document.fonts.removeEventListener("loadingdone", h);
  }, []), p.useEffect(() => {
    const h = (g) => {
      if (a.current?.form === g.target && !s) {
        const v = a.current.value;
        requestAnimationFrame(() => {
          a.current && v !== a.current.value && f();
        });
      }
    };
    return document.body.addEventListener("reset", h), () => document.body.removeEventListener("reset", h);
  }, [s]), /* @__PURE__ */ l.jsx("textarea", {
    rows: t,
    ...r,
    onChange: d,
    ref: i
  });
}
const jo = ce((e) => {
  const { autosize: t, maxRows: n, minRows: o, __staticSelector: r, resize: s, bottomSection: a, bottomSectionProps: i, ...c } = X([
    "Input",
    "InputWrapper",
    "Textarea"
  ], null, e), u = t && Vf() !== "test", f = u ? {
    maxRows: n,
    minRows: o
  } : {};
  return /* @__PURE__ */ l.jsx(It, {
    component: u ? G0 : "textarea",
    ...c,
    __staticSelector: r || "Textarea",
    __bottomSection: a,
    __bottomSectionProps: i,
    multiline: !0,
    "data-no-overflow": t && n === void 0 || void 0,
    __vars: { "--input-resize": s },
    ...f
  });
});
jo.classes = It.classes;
jo.displayName = "@mantine/core/Textarea";
const [Y0, Ct] = Qt("Menu component was not found in the tree"), Lm = p.createContext(null);
function Om(e) {
  const { value: t, defaultValue: n, onChange: o, children: r } = X("MenuCheckboxGroup", null, e), [s, a] = We({
    value: t,
    defaultValue: n,
    finalValue: [],
    onChange: o
  }), i = p.useCallback((c) => {
    a(s.includes(c) ? s.filter((u) => u !== c) : [...s, c]);
  }, [s, a]);
  return /* @__PURE__ */ l.jsx(Lm, {
    value: {
      values: s,
      onChange: i
    },
    children: r
  });
}
Om.displayName = "@mantine/core/MenuCheckboxGroup";
const lr = p.createContext(null);
function $m({ role: e, checked: t, indicator: n, onSelect: o, color: r, closeMenuOnClick: s, rightSection: a, children: i, disabled: c, dataDisabled: u, className: f, style: m, styles: d, classNames: h, buttonRef: g, others: v }) {
  const b = Ct(), w = p.use(lr), j = gn(), { dir: S } = en(), C = p.useRef(null), E = Ve(v.onClick, () => {
    u || (o(), s && b.closeDropdownImmediately());
  }), T = Ve(v.onMouseMove, () => {
    if (!b.hasSearch) return;
    const _ = C.current?.closest("[data-menu-dropdown]");
    _ && _.querySelectorAll("[data-menu-active]").forEach((B) => {
      B !== C.current && B.closest("[data-menu-dropdown]") === _ && B.removeAttribute("data-menu-active");
    });
  }), D = Ve(v.onKeyDown, (_) => {
    _.key === "ArrowLeft" && w && (w.close(), w.focusParentItem());
  }), x = r ? j.variantColorResolver({
    color: r,
    theme: j,
    variant: "light"
  }) : void 0, M = r ? No({
    color: r,
    theme: j
  }) : null, O = b.alignItemsLabels !== "none" || t;
  return /* @__PURE__ */ l.jsxs(Ft, {
    onMouseDown: (_) => _.preventDefault(),
    ...v,
    unstyled: b.unstyled,
    tabIndex: b.menuItemTabIndex,
    ...b.getStyles("item", {
      className: f,
      style: m,
      styles: d,
      classNames: h
    }),
    ref: Ie(C, g),
    role: e,
    "aria-checked": t,
    disabled: c,
    "data-menu-item": !0,
    "data-checked": t || void 0,
    "data-disabled": c || u || void 0,
    "data-mantine-stop-propagation": !0,
    onClick: E,
    onMouseMove: T,
    onKeyDown: as({
      siblingSelector: "[data-menu-item]:not([data-disabled])",
      parentSelector: "[data-menu-dropdown]",
      activateOnFocus: !1,
      loop: b.loop,
      dir: S,
      orientation: "vertical",
      onKeyDown: D
    }),
    __vars: {
      "--menu-item-color": M?.isThemeColor && M?.shade === void 0 ? `var(--mantine-color-${M.color}-6)` : x?.color,
      "--menu-item-hover": x?.hover
    },
    children: [
      O && /* @__PURE__ */ l.jsx("div", {
        ...b.getStyles("itemIndicator", {
          styles: d,
          classNames: h
        }),
        "data-checked": t || void 0,
        children: t ? n : null
      }),
      i && /* @__PURE__ */ l.jsx("div", {
        ...b.getStyles("itemLabel", {
          styles: d,
          classNames: h
        }),
        "data-menu-item-label": !0,
        children: i
      }),
      a && /* @__PURE__ */ l.jsx("div", {
        ...b.getStyles("itemSection", {
          styles: d,
          classNames: h
        }),
        "data-position": "right",
        children: a
      })
    ]
  });
}
var nn = {
  dropdown: "m_dc9b7c9f",
  label: "m_9bfac126",
  divider: "m_efdf90cb",
  item: "m_99ac2aa1",
  search: "m_ef8769b6",
  itemLabel: "m_5476e0d3",
  itemIndicator: "m_8395186e",
  itemSection: "m_8b75e504",
  chevron: "m_b85b0bed"
};
const Dc = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, color: a, closeMenuOnClick: i, rightSection: c, children: u, disabled: f, "data-disabled": m, value: d, checked: h, defaultChecked: g, onChange: v, checkIcon: b, ref: w, ...j } = X("MenuCheckboxItem", null, e), S = Ct(), C = p.use(Lm), E = C && d !== void 0 ? C.values.includes(d) : void 0, [T, D] = We({
    value: h ?? E,
    defaultValue: g,
    finalValue: !1,
    onChange: v
  }), x = b ?? S.checkIcon ?? /* @__PURE__ */ l.jsx($a, { size: 10 });
  return /* @__PURE__ */ l.jsx($m, {
    role: "menuitemcheckbox",
    checked: T,
    indicator: x,
    onSelect: () => {
      v ? D(!T) : C && d !== void 0 ? C.onChange(d) : D(!T);
    },
    color: a,
    closeMenuOnClick: i,
    rightSection: c,
    disabled: f,
    dataDisabled: m,
    className: n,
    style: o,
    styles: r,
    classNames: t,
    buttonRef: w,
    others: j,
    children: u
  });
});
Dc.classes = nn;
Dc.displayName = "@mantine/core/MenuCheckboxItem";
function _m(e) {
  const { children: t, disabled: n, longPressDelay: o } = X("MenuContextMenu", null, e), r = Nn(t);
  if (!r) throw new Error("Menu.ContextMenu component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const s = Ct(), a = Ta(), i = Ep({
    childProps: r.props,
    disabled: n || a.disabled,
    opened: s.opened,
    longPressDelay: o,
    setReference: a.reference,
    open: () => s.openDropdown()
  });
  return p.cloneElement(r, i);
}
_m.displayName = "@mantine/core/MenuContextMenu";
const Lc = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = X("MenuDivider", null, e), i = Ct();
  return /* @__PURE__ */ l.jsx(oe, {
    ...i.getStyles("divider", {
      className: n,
      style: o,
      styles: r,
      classNames: t
    }),
    ...a
  });
});
Lc.classes = nn;
Lc.displayName = "@mantine/core/MenuDivider";
const X0 = 500;
function kd(e) {
  return ((e.querySelector("[data-menu-item-label]") ?? e).textContent ?? "").trim().toLowerCase();
}
function J0(e) {
  return e.length > 1 && e.split("").every((t) => t === e[0]);
}
function Fm({ enabled: e, opened: t, getDropdown: n }) {
  const o = p.useRef({
    buffer: "",
    timeoutId: null
  });
  return p.useEffect(() => {
    if (t && e) return;
    const r = o.current;
    r.timeoutId !== null && (window.clearTimeout(r.timeoutId), r.timeoutId = null), r.buffer = "";
  }, [t, e]), p.useEffect(() => () => {
    const { timeoutId: r } = o.current;
    r !== null && window.clearTimeout(r);
  }, []), (r) => {
    if (!e || r.defaultPrevented || r.ctrlKey || r.metaKey || r.altKey || r.key.length !== 1 || r.key === " ") return;
    const s = r.target;
    if (s && (s.tagName === "INPUT" || s.tagName === "TEXTAREA" || s.tagName === "SELECT" || s.isContentEditable)) return;
    const a = n();
    if (!a) return;
    const i = Array.from(a.querySelectorAll("[data-menu-item]:not([data-disabled])")).filter((d) => d.closest("[data-menu-dropdown]") === a);
    if (i.length === 0) return;
    const c = o.current;
    c.buffer = (c.buffer + r.key).toLowerCase(), c.timeoutId !== null && window.clearTimeout(c.timeoutId), c.timeoutId = window.setTimeout(() => {
      c.buffer = "", c.timeoutId = null;
    }, X0);
    const u = document.activeElement, f = u ? i.indexOf(u) : -1;
    let m = null;
    if (c.buffer.length === 1 || J0(c.buffer)) {
      const d = c.buffer[0], h = f + 1;
      for (let g = 0; g < i.length; g += 1) {
        const v = (h + g) % i.length;
        if (kd(i[v]).startsWith(d)) {
          m = i[v];
          break;
        }
      }
    } else for (let d = 0; d < i.length; d += 1) if (kd(i[d]).startsWith(c.buffer)) {
      m = i[d];
      break;
    }
    m && (r.preventDefault(), m.focus());
  };
}
const Oc = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, onMouseEnter: a, onMouseLeave: i, onKeyDown: c, children: u, ref: f, ...m } = X("MenuDropdown", null, e), d = p.useRef(null), h = Ct(), g = Fm({
    enabled: !h.hasSearch,
    opened: h.opened,
    getDropdown: () => d.current
  }), v = Ve(c, (j) => {
    g(j), !(j.defaultPrevented || h.hasSearch) && (j.key === "ArrowUp" || j.key === "ArrowDown") && (j.preventDefault(), d.current?.querySelectorAll("[data-menu-item]:not(:disabled)")[0]?.focus());
  }), b = Ve(a, () => (h.trigger === "hover" || h.trigger === "click-hover") && h.openDropdown()), w = Ve(i, () => (h.trigger === "hover" || h.trigger === "click-hover") && h.closeDropdown());
  return /* @__PURE__ */ l.jsxs(Oe.Dropdown, {
    ...m,
    onMouseEnter: b,
    onMouseLeave: w,
    role: "menu",
    "aria-orientation": "vertical",
    ref: Ie(f, d),
    ...h.getStyles("dropdown", {
      className: n,
      style: o,
      styles: r,
      classNames: t,
      withStaticClass: !1
    }),
    tabIndex: -1,
    "data-menu-dropdown": !0,
    onKeyDown: v,
    children: [h.withInitialFocusPlaceholder && !h.hasSearch && /* @__PURE__ */ l.jsx("div", {
      role: "presentation",
      tabIndex: -1,
      "data-autofocus": !0,
      "data-mantine-stop-propagation": !0,
      style: { outline: 0 }
    }), u]
  });
});
Oc.classes = nn;
Oc.displayName = "@mantine/core/MenuDropdown";
const $c = ga((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, color: a, closeMenuOnClick: i, leftSection: c, rightSection: u, children: f, disabled: m, "data-disabled": d, ref: h, ...g } = X("MenuItem", null, e), v = Ct(), b = p.use(lr), w = gn(), { dir: j } = en(), S = p.useRef(null), C = g, E = Ve(C.onClick, () => {
    d || (typeof i == "boolean" ? i && v.closeDropdownImmediately() : v.closeOnItemClick && v.closeDropdownImmediately());
  }), T = Ve(C.onMouseMove, () => {
    if (!v.hasSearch) return;
    const O = S.current?.closest("[data-menu-dropdown]");
    O && O.querySelectorAll("[data-menu-active]").forEach((_) => {
      _ !== S.current && _.closest("[data-menu-dropdown]") === O && _.removeAttribute("data-menu-active");
    });
  }), D = a ? w.variantColorResolver({
    color: a,
    theme: w,
    variant: "light"
  }) : void 0, x = a ? No({
    color: a,
    theme: w
  }) : null, M = Ve(C.onKeyDown, (O) => {
    O.key === "ArrowLeft" && b && (b.close(), b.focusParentItem());
  });
  return /* @__PURE__ */ l.jsxs(Ft, {
    onMouseDown: (O) => O.preventDefault(),
    ...g,
    unstyled: v.unstyled,
    tabIndex: v.menuItemTabIndex,
    ...v.getStyles("item", {
      className: n,
      style: o,
      styles: r,
      classNames: t
    }),
    ref: Ie(S, h),
    role: "menuitem",
    disabled: m,
    "data-menu-item": !0,
    "data-disabled": m || d || void 0,
    "data-mantine-stop-propagation": !0,
    onClick: E,
    onMouseMove: T,
    onKeyDown: as({
      siblingSelector: "[data-menu-item]:not([data-disabled])",
      parentSelector: "[data-menu-dropdown]",
      activateOnFocus: !1,
      loop: v.loop,
      dir: j,
      orientation: "vertical",
      onKeyDown: M
    }),
    __vars: {
      "--menu-item-color": x?.isThemeColor && x?.shade === void 0 ? `var(--mantine-color-${x.color}-6)` : D?.color,
      "--menu-item-hover": D?.hover
    },
    children: [
      v.alignItemsLabels === "all" && /* @__PURE__ */ l.jsx("div", {
        ...v.getStyles("itemIndicator", {
          styles: r,
          classNames: t
        }),
        "data-placeholder": !0
      }),
      c && /* @__PURE__ */ l.jsx("div", {
        ...v.getStyles("itemSection", {
          styles: r,
          classNames: t
        }),
        "data-position": "left",
        children: c
      }),
      f && /* @__PURE__ */ l.jsx("div", {
        ...v.getStyles("itemLabel", {
          styles: r,
          classNames: t
        }),
        "data-menu-item-label": !0,
        children: f
      }),
      u && /* @__PURE__ */ l.jsx("div", {
        ...v.getStyles("itemSection", {
          styles: r,
          classNames: t
        }),
        "data-position": "right",
        children: u
      })
    ]
  });
});
$c.classes = nn;
$c.displayName = "@mantine/core/MenuItem";
const _c = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = X("MenuLabel", null, e), i = Ct();
  return /* @__PURE__ */ l.jsx(oe, {
    ...i.getStyles("label", {
      className: n,
      style: o,
      styles: r,
      classNames: t
    }),
    ...a
  });
});
_c.classes = nn;
_c.displayName = "@mantine/core/MenuLabel";
const zm = p.createContext(null);
function Bm(e) {
  const { value: t, defaultValue: n, onChange: o, children: r } = X("MenuRadioGroup", null, e), [s, a] = We({
    value: t,
    defaultValue: n,
    finalValue: null,
    onChange: o
  });
  return /* @__PURE__ */ l.jsx(zm, {
    value: {
      value: s,
      onChange: (i) => a(i)
    },
    children: r
  });
}
Bm.displayName = "@mantine/core/MenuRadioGroup";
function Fc({ size: e, style: t, ...n }) {
  return /* @__PURE__ */ l.jsx("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 5 5",
    style: {
      width: Ae(e),
      height: Ae(e),
      ...t
    },
    "aria-hidden": !0,
    ...n,
    children: /* @__PURE__ */ l.jsx("circle", {
      cx: "2.5",
      cy: "2.5",
      r: "2.5",
      fill: "currentColor"
    })
  });
}
const zc = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, color: a, closeMenuOnClick: i, rightSection: c, children: u, disabled: f, "data-disabled": m, value: d, checked: h, onChange: g, checkIcon: v, ref: b, ...w } = X("MenuRadioItem", null, e), j = Ct(), S = p.use(zm), C = h ?? (S ? S.value === d : !1), E = v ?? j.checkIcon ?? /* @__PURE__ */ l.jsx(Fc, { size: 5 });
  return /* @__PURE__ */ l.jsx($m, {
    role: "menuitemradio",
    checked: C,
    indicator: E,
    onSelect: () => {
      C || (g ? g(d) : S && S.onChange(d));
    },
    color: a,
    closeMenuOnClick: i,
    rightSection: c,
    disabled: f,
    dataDisabled: m,
    className: n,
    style: o,
    styles: r,
    classNames: t,
    buttonRef: b,
    others: w,
    children: u
  });
});
zc.classes = nn;
zc.displayName = "@mantine/core/MenuRadioItem";
const Z0 = "[data-menu-item]:not([data-disabled])", Q0 = "[data-menu-active]";
function Mi(e) {
  return e?.closest("[data-menu-dropdown]");
}
function eS(e) {
  return e ? Array.from(e.querySelectorAll(Z0)).filter((t) => t.closest("[data-menu-dropdown]") === e) : [];
}
function hl(e) {
  e && e.querySelectorAll(Q0).forEach((t) => {
    t.closest("[data-menu-dropdown]") === e && t.removeAttribute("data-menu-active");
  });
}
function Ms(e, t) {
  hl(t), e && (e.setAttribute("data-menu-active", "true"), e.scrollIntoView({ block: "nearest" }));
}
function Ai(e) {
  return e.findIndex((t) => t.hasAttribute("data-menu-active"));
}
const tS = { clearSearchOnClose: !0 }, Bc = ce((e) => {
  const { classNames: t, styles: n, onKeyDown: o, onChange: r, size: s, clearSearchOnClose: a, ref: i, ...c } = X("MenuSearch", tS, e), u = Ct(), f = p.useRef(null), m = Ie(i, f), d = p.useRef(r);
  d.current = r, p.useEffect(() => u.registerSearch(), [u.registerSearch]), p.useEffect(() => {
    a ? u.searchExitClearRef.current = () => {
      d.current?.({ currentTarget: { value: "" } });
    } : u.searchExitClearRef.current = null;
  }, [a, u.searchExitClearRef]), p.useEffect(() => {
    u.opened || hl(Mi(f.current));
  }, [u.opened]);
  const h = Ve(r, (b) => {
    hl(Mi(b.currentTarget));
  }), g = Ve(o, (b) => {
    if (b.defaultPrevented) return;
    const w = Mi(b.currentTarget), j = eS(w);
    if (b.key === "ArrowDown") {
      if (b.preventDefault(), j.length === 0) return;
      const S = Ai(j);
      Ms(j[S >= j.length - 1 ? u.loop ? 0 : S : S + 1] ?? null, w);
    } else if (b.key === "ArrowUp") {
      if (b.preventDefault(), j.length === 0) return;
      const S = Ai(j);
      Ms(j[S <= 0 ? S === -1 || u.loop ? j.length - 1 : 0 : S - 1] ?? null, w);
    } else if (b.key === "Home")
      b.preventDefault(), j.length > 0 && Ms(j[0], w);
    else if (b.key === "End")
      b.preventDefault(), j.length > 0 && Ms(j[j.length - 1], w);
    else if (b.key === "Enter") {
      if (b.nativeEvent.isComposing || b.nativeEvent.keyCode === 229) return;
      const S = j[Ai(j)];
      S && (b.preventDefault(), S.hasAttribute("data-sub-menu-item") ? (S.focus(), S.dispatchEvent(new KeyboardEvent("keydown", {
        key: "ArrowRight",
        bubbles: !0
      }))) : S.click());
    }
  }), v = u.getStyles("search");
  return /* @__PURE__ */ l.jsx(At, {
    "data-autofocus": !0,
    "data-mantine-stop-propagation": !0,
    type: "search",
    size: s,
    ...c,
    ref: m,
    classNames: [{ input: v.className }, t],
    styles: [{ input: v.style }, n],
    onKeyDown: g,
    onChange: h,
    __staticSelector: "Menu"
  });
});
Bc.classes = nn;
Bc.displayName = "@mantine/core/MenuSearch";
const Vc = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, onMouseEnter: a, onMouseLeave: i, onPointerEnter: c, onPointerLeave: u, onKeyDown: f, children: m, ref: d, ...h } = X("MenuSubDropdown", null, e), g = p.useRef(null), v = Ct(), b = p.use(lr), w = Fm({
    enabled: !v.hasSearch,
    opened: b?.opened ?? !1,
    getDropdown: () => g.current
  }), j = Ve(f, (C) => {
    w(C), !C.ctrlKey && !C.metaKey && !C.altKey && C.key.length === 1 && C.key !== " " && C.stopPropagation();
  }), S = b?.getFloatingProps({
    onMouseEnter: a,
    onMouseLeave: i,
    onPointerEnter: c,
    onPointerLeave: u
  });
  return /* @__PURE__ */ l.jsx(Oe.Dropdown, {
    ...h,
    ...S,
    role: "menu",
    "aria-orientation": "vertical",
    ref: Ie(d, g, b?.setFloating),
    ...v.getStyles("dropdown", {
      className: n,
      style: o,
      styles: r,
      classNames: t,
      withStaticClass: !1
    }),
    tabIndex: -1,
    "data-menu-dropdown": !0,
    onKeyDown: j,
    children: m
  });
});
Vc.classes = nn;
Vc.displayName = "@mantine/core/MenuSubDropdown";
const Hc = ga((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, color: a, leftSection: i, rightSection: c, children: u, disabled: f, "data-disabled": m, closeMenuOnClick: d, ref: h, ...g } = X("MenuSubItem", null, e), v = Ct(), b = p.use(lr), w = gn(), { dir: j } = en(), S = p.useRef(null), C = g, E = a ? w.variantColorResolver({
    color: a,
    theme: w,
    variant: "light"
  }) : void 0, T = a ? No({
    color: a,
    theme: w
  }) : null, D = Ve(C.onKeyDown, (_) => {
    _.key === "ArrowRight" && (b?.open(), b?.focusFirstItem()), _.key === "ArrowLeft" && b?.parentContext && (b.parentContext.close(), b.parentContext.focusParentItem());
  }), x = Ve(C.onClick, () => {
    !m && d && v.closeDropdownImmediately();
  }), M = Ve(C.onMouseMove, () => {
    if (!v.hasSearch) return;
    const _ = S.current?.closest("[data-menu-dropdown]");
    _ && _.querySelectorAll("[data-menu-active]").forEach((B) => {
      B !== S.current && B.closest("[data-menu-dropdown]") === _ && B.removeAttribute("data-menu-active");
    });
  }), O = b?.getReferenceProps({
    onMouseEnter: C.onMouseEnter,
    onMouseLeave: C.onMouseLeave,
    onPointerEnter: C.onPointerEnter,
    onPointerLeave: C.onPointerLeave
  });
  return /* @__PURE__ */ l.jsxs(Ft, {
    onMouseDown: (_) => _.preventDefault(),
    ...g,
    ...O,
    unstyled: v.unstyled,
    tabIndex: v.menuItemTabIndex,
    ...v.getStyles("item", {
      className: n,
      style: o,
      styles: r,
      classNames: t
    }),
    ref: Ie(S, h, b?.setReference),
    role: "menuitem",
    disabled: f,
    "data-menu-item": !0,
    "data-sub-menu-item": !0,
    "data-disabled": f || m || void 0,
    "data-mantine-stop-propagation": !0,
    onClick: x,
    onMouseMove: M,
    onKeyDown: as({
      siblingSelector: "[data-menu-item]:not([data-disabled])",
      parentSelector: "[data-menu-dropdown]",
      activateOnFocus: !1,
      loop: v.loop,
      dir: j,
      orientation: "vertical",
      onKeyDown: D
    }),
    __vars: {
      "--menu-item-color": T?.isThemeColor && T?.shade === void 0 ? `var(--mantine-color-${T.color}-6)` : E?.color,
      "--menu-item-hover": E?.hover
    },
    children: [
      v.alignItemsLabels === "all" && /* @__PURE__ */ l.jsx("div", {
        ...v.getStyles("itemIndicator", {
          styles: r,
          classNames: t
        }),
        "data-placeholder": !0
      }),
      i && /* @__PURE__ */ l.jsx("div", {
        ...v.getStyles("itemSection", {
          styles: r,
          classNames: t
        }),
        "data-position": "left",
        children: i
      }),
      u && /* @__PURE__ */ l.jsx("div", {
        ...v.getStyles("itemLabel", {
          styles: r,
          classNames: t
        }),
        "data-menu-item-label": !0,
        children: u
      }),
      /* @__PURE__ */ l.jsx("div", {
        ...v.getStyles("itemSection", {
          styles: r,
          classNames: t
        }),
        "data-position": "right",
        children: c || /* @__PURE__ */ l.jsx(Da, {
          ...v.getStyles("chevron"),
          size: 14
        })
      })
    ]
  });
});
Hc.classes = nn;
Hc.displayName = "@mantine/core/MenuSubItem";
function Vm({ children: e, refProp: t }) {
  if (!Bl(e)) throw new Error("Menu.Sub.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return Ct(), /* @__PURE__ */ l.jsx(Oe.Target, {
    refProp: t,
    popupType: "menu",
    children: e
  });
}
Vm.displayName = "@mantine/core/MenuSubTarget";
const nS = {
  offset: 0,
  position: "right-start",
  safeAreaPolygon: !0,
  transitionProps: { duration: 0 },
  openDelay: 0,
  middlewares: { shift: { crossAxis: !0 } }
};
function jr(e) {
  const { children: t, closeDelay: n, openDelay: o, position: r, safeAreaPolygon: s, opened: a, onChange: i, ...c } = X("MenuSub", nS, e), u = St(), [f, m] = We({
    value: a,
    finalValue: !1,
    onChange: i
  }), d = p.use(lr), h = Ct(), { dir: g } = en(), v = fc(g, r), b = d?.registerOpenSub ?? h.registerOpenSub, w = p.useRef(null), j = p.useCallback((B) => {
    const F = w.current;
    return F && F !== B && F(), w.current = B, () => {
      w.current === B && (w.current = null);
    };
  }, []), S = p.useRef(m);
  S.current = m;
  const C = p.useCallback(() => S.current(!0), []), E = p.useCallback(() => S.current(!1), []);
  p.useEffect(() => {
    if (f)
      return b(E);
  }, [
    f,
    b,
    E
  ]);
  const { context: T, refs: D } = Pa({
    placement: v,
    open: f,
    onOpenChange: (B) => {
      B ? C() : E();
    }
  }), { getReferenceProps: x, getFloatingProps: M } = bp([vp(T, {
    handleClose: s ? xp(typeof s == "object" ? s : void 0) : void 0,
    delay: {
      open: o,
      close: n
    }
  })]), O = () => window.setTimeout(() => {
    document.getElementById(`${u}-dropdown`)?.querySelectorAll("[data-menu-item]:not([data-disabled])")[0]?.focus();
  }, 16), _ = () => window.setTimeout(() => {
    document.getElementById(`${u}-target`)?.focus();
  }, 16);
  return /* @__PURE__ */ l.jsx(lr, {
    value: {
      opened: f,
      close: E,
      open: C,
      focusFirstItem: O,
      focusParentItem: _,
      parentContext: d,
      setReference: D.setReference,
      setFloating: D.setFloating,
      getReferenceProps: x,
      getFloatingProps: M,
      registerOpenSub: j
    },
    children: /* @__PURE__ */ l.jsx(Oe, {
      opened: f,
      onChange: (B) => B ? C() : E(),
      withArrow: !1,
      id: u,
      position: r,
      ...c,
      withinPortal: !1,
      children: t
    })
  });
}
jr.extend = (e) => e;
jr.displayName = "@mantine/core/MenuSub";
jr.Target = Vm;
jr.Dropdown = Vc;
jr.Item = Hc;
const oS = { refProp: "ref" };
function Hm(e) {
  const { children: t, refProp: n, ...o } = X("MenuTarget", oS, e), r = Nn(t);
  if (!r) throw new Error("Menu.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const s = Ct(), a = r.props, i = Ve(a.onClick, () => {
    s.trigger === "click" ? s.toggleDropdown() : s.trigger === "click-hover" && (s.setOpenedViaClick(!0), s.opened || s.openDropdown());
  }), c = Ve(a.onMouseEnter, () => (s.trigger === "hover" || s.trigger === "click-hover") && s.openDropdown()), u = Ve(a.onMouseLeave, () => {
    (s.trigger === "hover" || s.trigger === "click-hover" && !s.openedViaClick) && s.closeDropdown();
  });
  return /* @__PURE__ */ l.jsx(Oe.Target, {
    refProp: n,
    popupType: "menu",
    ...o,
    children: p.cloneElement(r, {
      onClick: i,
      onMouseEnter: c,
      onMouseLeave: u,
      "data-expanded": s.opened ? !0 : void 0
    })
  });
}
Hm.displayName = "@mantine/core/MenuTarget";
const rS = {
  trapFocus: !0,
  closeOnItemClick: !0,
  withInitialFocusPlaceholder: !0,
  clickOutsideEvents: [
    "mousedown",
    "touchstart",
    "keydown"
  ],
  loop: !0,
  trigger: "click",
  openDelay: 0,
  closeDelay: 100,
  menuItemTabIndex: -1,
  alignItemsLabels: "with-indicators"
}, He = ce((e) => {
  const t = X("Menu", rS, e), { children: n, onOpen: o, onClose: r, opened: s, defaultOpened: a, trapFocus: i, onChange: c, closeOnItemClick: u, loop: f, closeOnEscape: m, trigger: d, openDelay: h, closeDelay: g, classNames: v, styles: b, unstyled: w, variant: j, vars: S, menuItemTabIndex: C, keepMounted: E, withInitialFocusPlaceholder: T, attributes: D, onExitTransitionEnd: x, alignItemsLabels: M, checkIcon: O, ..._ } = t, B = Ne({
    name: "Menu",
    classes: nn,
    props: t,
    classNames: v,
    styles: b,
    unstyled: w,
    attributes: D
  }), [F, L] = We({
    value: s,
    defaultValue: a,
    finalValue: !1,
    onChange: c
  }), [V, A] = p.useState(!1), R = () => {
    L(!1), A(!1), F && r?.();
  }, P = () => {
    L(!0), !F && o?.();
  }, $ = () => {
    F ? R() : P();
  }, { openDropdown: I, closeDropdown: z } = ax({
    open: P,
    close: R,
    closeDelay: g,
    openDelay: h
  }), H = p.useRef(null), q = p.useCallback((ue) => {
    const ve = H.current;
    return ve && ve !== ue && ve(), H.current = ue, () => {
      H.current === ue && (H.current = null);
    };
  }, []), G = p.useRef(0), [re, se] = p.useState(!1), te = p.useCallback(() => (G.current += 1, G.current === 1 && se(!0), () => {
    G.current -= 1, G.current === 0 && se(!1);
  }), []), Q = p.useRef(null), fe = () => {
    Q.current?.(), x?.();
  }, J = (ue) => My("[data-menu-item]", "[data-menu-dropdown]", ue), { resolvedClassNames: W, resolvedStyles: ne } = yr({
    classNames: v,
    styles: b,
    props: t
  });
  return /* @__PURE__ */ l.jsx(Y0, {
    value: {
      getStyles: B,
      opened: F,
      toggleDropdown: $,
      getItemIndex: J,
      openedViaClick: V,
      setOpenedViaClick: A,
      closeOnItemClick: u,
      closeDropdown: d === "click" ? R : z,
      openDropdown: d === "click" ? P : I,
      closeDropdownImmediately: R,
      loop: f,
      trigger: d,
      unstyled: w,
      menuItemTabIndex: C,
      withInitialFocusPlaceholder: T,
      registerOpenSub: q,
      hasSearch: re,
      registerSearch: te,
      searchExitClearRef: Q,
      alignItemsLabels: M,
      checkIcon: O
    },
    children: /* @__PURE__ */ l.jsx(Oe, {
      returnFocus: !0,
      ..._,
      opened: F,
      onChange: $,
      defaultOpened: a,
      trapFocus: E ? !1 : i,
      closeOnEscape: m,
      __staticSelector: "Menu",
      classNames: W,
      styles: ne,
      unstyled: w,
      variant: j,
      keepMounted: E,
      onExitTransitionEnd: fe,
      children: n
    })
  });
});
He.displayName = "@mantine/core/Menu";
He.classes = nn;
He.Item = $c;
He.Label = _c;
He.Dropdown = Oc;
He.Target = Hm;
He.Divider = Lc;
He.Search = Bc;
He.Sub = jr;
He.CheckboxItem = Dc;
He.CheckboxGroup = Om;
He.RadioItem = zc;
He.RadioGroup = Bm;
He.ContextMenu = _m;
const [sS, kr] = Qt("Modal component was not found in tree");
var Mn = {
  root: "m_9df02822",
  content: "m_54c44539",
  inner: "m_1f958f16",
  header: "m_d0e2b9cd"
};
const qa = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = X("ModalBody", null, e), i = kr();
  return /* @__PURE__ */ l.jsx(Bp, {
    ...i.getStyles("body", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
qa.classes = Mn;
qa.displayName = "@mantine/core/ModalBody";
const Wa = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = X("ModalCloseButton", null, e), i = kr();
  return /* @__PURE__ */ l.jsx(Vp, {
    ...i.getStyles("close", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Wa.classes = Mn;
Wa.displayName = "@mantine/core/ModalCloseButton";
const Ua = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, __hidden: i, ...c } = X("ModalContent", null, e), u = kr(), f = u.scrollAreaComponent || o0;
  return /* @__PURE__ */ l.jsx(Hp, {
    ...u.getStyles("content", {
      className: n,
      style: o,
      styles: r,
      classNames: t
    }),
    innerProps: u.getStyles("inner", {
      className: n,
      style: o,
      styles: r,
      classNames: t
    }),
    "data-full-screen": u.fullScreen || void 0,
    "data-modal-content": !0,
    "data-hidden": i || void 0,
    ...c,
    children: /* @__PURE__ */ l.jsx(f, {
      style: { maxHeight: u.fullScreen ? "100dvh" : `calc(100dvh - (${Ae(u.yOffset)} * 2))` },
      children: a
    })
  });
});
Ua.classes = Mn;
Ua.displayName = "@mantine/core/ModalContent";
const Ka = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = X("ModalHeader", null, e), i = kr();
  return /* @__PURE__ */ l.jsx(qp, {
    ...i.getStyles("header", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Ka.classes = Mn;
Ka.displayName = "@mantine/core/ModalHeader";
const Ga = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = X("ModalOverlay", null, e), i = kr();
  return /* @__PURE__ */ l.jsx(Wp, {
    ...i.getStyles("overlay", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Ga.classes = Mn;
Ga.displayName = "@mantine/core/ModalOverlay";
const aS = {
  __staticSelector: "Modal",
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: oo("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  yOffset: "5dvh"
}, qm = _e((e, { radius: t, size: n, yOffset: o, xOffset: r }) => ({ root: {
  "--modal-radius": t === void 0 ? void 0 : bt(t),
  "--modal-size": qe(n, "modal-size"),
  "--modal-y-offset": Ae(o),
  "--modal-x-offset": Ae(r)
} })), ds = ce((e) => {
  const t = X("ModalRoot", aS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, yOffset: c, scrollAreaComponent: u, radius: f, fullScreen: m, centered: d, xOffset: h, __staticSelector: g, attributes: v, ...b } = t, w = Ne({
    name: g,
    classes: Mn,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: v,
    vars: i,
    varsResolver: qm
  });
  return /* @__PURE__ */ l.jsx(sS, {
    value: {
      yOffset: c,
      scrollAreaComponent: u,
      getStyles: w,
      fullScreen: m
    },
    children: /* @__PURE__ */ l.jsx(zp, {
      ...w("root"),
      "data-full-screen": m || void 0,
      "data-centered": d || void 0,
      "data-offset-scrollbars": u === ao.Autosize || void 0,
      unstyled: a,
      ...b
    })
  });
});
ds.classes = Mn;
ds.varsResolver = qm;
ds.displayName = "@mantine/core/ModalRoot";
const Wm = p.createContext(null);
function Um({ children: e }) {
  const [t, n] = p.useState([]), [o, r] = p.useState(oo("modal")), [s] = p.useState(() => /* @__PURE__ */ new WeakSet());
  return /* @__PURE__ */ l.jsx(Wm, {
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
Um.displayName = "@mantine/core/ModalStack";
const Ya = ce((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = X("ModalTitle", null, e), i = kr();
  return /* @__PURE__ */ l.jsx(Up, {
    ...i.getStyles("title", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Ya.classes = Mn;
Ya.displayName = "@mantine/core/ModalTitle";
const iS = {
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: oo("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  withOverlay: !0,
  withCloseButton: !0
}, ut = ce((e) => {
  const { title: t, withOverlay: n, overlayProps: o, withCloseButton: r, closeButtonProps: s, children: a, radius: i, opened: c, stackId: u, zIndex: f, ...m } = X("Modal", iS, e), d = p.use(Wm), h = !!t || r, g = d && u ? {
    closeOnEscape: d.currentId === u,
    trapFocus: d.currentId === u,
    zIndex: d.getZIndex(u),
    __handledEscapeEvents: d.handledEscapeEvents
  } : {}, v = n === !1 ? !1 : u && d ? d.currentId === u : c;
  return p.useEffect(() => {
    d && u && (c ? d.addModal(u, f || oo("modal")) : d.removeModal(u));
  }, [
    c,
    u,
    f
  ]), /* @__PURE__ */ l.jsxs(ds, {
    radius: i,
    opened: c,
    zIndex: d && u ? d.getZIndex(u) : f,
    ...m,
    ...g,
    children: [n && /* @__PURE__ */ l.jsx(Ga, {
      visible: v,
      transitionProps: d && u ? { duration: 0 } : void 0,
      ...o
    }), /* @__PURE__ */ l.jsxs(Ua, {
      radius: i,
      __hidden: d && u && c ? u !== d.currentId : !1,
      children: [h && /* @__PURE__ */ l.jsxs(Ka, { children: [t && /* @__PURE__ */ l.jsx(Ya, { children: t }), r && /* @__PURE__ */ l.jsx(Wa, { ...s })] }), /* @__PURE__ */ l.jsx(qa, { children: a })]
    })]
  });
});
ut.classes = Mn;
ut.displayName = "@mantine/core/Modal";
ut.Root = ds;
ut.Overlay = Ga;
ut.Content = Ua;
ut.Body = qa;
ut.Header = Ka;
ut.Title = Ya;
ut.CloseButton = Wa;
ut.Stack = Um;
function lS(e, t) {
  const n = t.trim().toLowerCase();
  if (n === "") return;
  const o = Object.values(e).filter((r) => !r.disabled && r.label.trim().toLowerCase() === n);
  return o.length === 1 ? o[0] : void 0;
}
function cS(e) {
  return "group" in e;
}
function qc({ data: e }) {
  if (cS(e)) {
    const r = e.items.map((s) => /* @__PURE__ */ l.jsx(qc, { data: s }, s.value));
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
qc.displayName = "@mantine/core/NativeSelectOption";
const uS = {
  size: "sm",
  rightSectionPointerEvents: "none"
}, Jn = ce((e) => {
  const { data: t, children: n, size: o, error: r, rightSection: s, unstyled: a, ...i } = X([
    "Input",
    "InputWrapper",
    "NativeSelect"
  ], uS, e), c = tm(t).map((u, f) => /* @__PURE__ */ l.jsx(qc, { data: u }, f));
  return /* @__PURE__ */ l.jsx(It, {
    component: "select",
    ...i,
    __staticSelector: "NativeSelect",
    size: o,
    pointer: !0,
    error: r,
    unstyled: a,
    rightSection: s || /* @__PURE__ */ l.jsx(cs, {
      size: o,
      error: r,
      unstyled: a
    }),
    children: n || c
  });
});
Jn.classes = It.classes;
Jn.displayName = "@mantine/core/NativeSelect";
function Km(e, t) {
  var n = {};
  for (var o in e)
    Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
var cr;
(function(e) {
  e.event = "event", e.props = "prop";
})(cr || (cr = {}));
function $n() {
}
function dS(e) {
  var t, n = void 0;
  return function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t && o.length === t.length && o.every(function(s, a) {
      return s === t[a];
    }) || (t = o, n = e.apply(void 0, o)), n;
  };
}
function Ur(e) {
  return !!(e || "").match(/\d/);
}
function Bn(e) {
  return e == null;
}
function fS(e) {
  return typeof e == "number" && isNaN(e);
}
function Gm(e) {
  return Bn(e) || fS(e) || typeof e == "number" && !isFinite(e);
}
function Ym(e) {
  return e.replace(/[-[\]/{}()*+?.\\^$|]/g, "\\$&");
}
function pS(e) {
  switch (e) {
    case "lakh":
      return /(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g;
    case "wan":
      return /(\d)(?=(\d{4})+(?!\d))/g;
    default:
      return /(\d)(?=(\d{3})+(?!\d))/g;
  }
}
function mS(e, t, n) {
  var o = pS(n), r = e.search(/[1-9]/);
  return r = r === -1 ? e.length : r, e.substring(0, r) + e.substring(r, e.length).replace(o, "$1" + t);
}
function Ed(e) {
  var t = p.useRef(e);
  t.current = e;
  var n = p.useRef(function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t.current.apply(t, o);
  });
  return n.current;
}
function Wc(e, t) {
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
function hS(e) {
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
function Rd(e, t) {
  return Array(t + 1).join(e);
}
function Jm(e) {
  var t = e + "", n = t[0] === "-" ? "-" : "";
  n && (t = t.substring(1));
  var o = t.split(/[eE]/g), r = o[0], s = o[1];
  if (s = Number(s), !s)
    return n + r;
  r = r.replace(".", "");
  var a = 1 + s, i = r.length;
  return a < 0 ? r = "0." + Rd("0", Math.abs(a)) + r : a >= i ? r = r + Rd("0", a - i) : r = (r.substring(0, a) || "0") + "." + r.substring(a), n + r;
}
function Nd(e, t, n) {
  if (["", "-"].indexOf(e) !== -1)
    return e;
  var o = (e.indexOf(".") !== -1 || n) && t, r = Wc(e), s = r.beforeDecimal, a = r.afterDecimal, i = r.hasNegation, c = parseFloat("0." + (a || "0")), u = a.length <= t ? "0." + a : c.toFixed(t), f = u.split("."), m = s;
  s && Number(f[0]) && (m = s.split("").reverse().reduce(function(v, b, w) {
    return v.length > w ? (Number(v[0]) + Number(b)).toString() + v.substring(1, v.length) : b + v;
  }, f[0]));
  var d = Xm(f[1] || "", t, n), h = i ? "-" : "", g = o ? "." : "";
  return "" + h + m + g + d;
}
function uo(e, t) {
  if (e.value = e.value, e !== null) {
    if (e.createTextRange) {
      var n = e.createTextRange();
      return n.move("character", t), n.select(), !0;
    }
    return e.selectionStart || e.selectionStart === 0 ? (e.focus(), e.setSelectionRange(t, t), !0) : (e.focus(), !1);
  }
}
var Zm = dS(function(e, t) {
  for (var n = 0, o = 0, r = e.length, s = t.length; e[n] === t[n] && n < r; )
    n++;
  for (; e[r - 1 - o] === t[s - 1 - o] && s - o > n && r - o > n; )
    o++;
  return {
    from: { start: n, end: r - o },
    to: { start: n, end: s - o }
  };
}), gS = function(e, t) {
  var n = Math.min(e.selectionStart, t);
  return {
    from: { start: n, end: e.selectionEnd },
    to: { start: n, end: t }
  };
};
function vS(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function Ii(e) {
  return Math.max(e.selectionStart, e.selectionEnd);
}
function yS() {
  return typeof navigator < "u" && !(navigator.platform && /iPhone|iPod/.test(navigator.platform));
}
function bS(e) {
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
function wS(e) {
  var t = e.currentValue, n = e.formattedValue, o = e.currentValueIndex, r = e.formattedValueIndex;
  return t[o] === n[r];
}
function xS(e, t, n, o, r, s, a) {
  a === void 0 && (a = wS);
  var i = r.findIndex(function(C) {
    return C;
  }), c = e.slice(0, i);
  !t && !n.startsWith(c) && (t = c, n = c + n, o = o + c.length);
  for (var u = n.length, f = e.length, m = {}, d = new Array(u), h = 0; h < u; h++) {
    d[h] = -1;
    for (var g = 0, v = f; g < v; g++) {
      var b = a({
        currentValue: n,
        lastValue: t,
        formattedValue: e,
        currentValueIndex: h,
        formattedValueIndex: g
      });
      if (b && m[g] !== !0) {
        d[h] = g, m[g] = !0;
        break;
      }
    }
  }
  for (var w = o; w < u && (d[w] === -1 || !s(n[w])); )
    w++;
  var j = w === u || d[w] === -1 ? f : d[w];
  for (w = o - 1; w > 0 && d[w] === -1; )
    w--;
  var S = w === -1 || d[w] === -1 ? 0 : d[w] + 1;
  return S > j ? j : o - S < j - o ? S : j;
}
function Pd(e, t, n, o) {
  var r = e.length;
  if (t = vS(t, 0, r), o === "left") {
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
function SS(e) {
  for (var t = Array.from({ length: e.length + 1 }).map(function() {
    return !0;
  }), n = 0, o = t.length; n < o; n++)
    t[n] = !!(Ur(e[n]) || Ur(e[n - 1]));
  return t;
}
function Qm(e, t, n, o, r, s) {
  s === void 0 && (s = $n);
  var a = Ed(function(g, v) {
    var b, w;
    return Gm(g) ? (w = "", b = "") : typeof g == "number" || v ? (w = typeof g == "number" ? Jm(g) : g, b = o(w)) : (w = r(g, void 0), b = o(w)), { formattedValue: b, numAsString: w };
  }), i = p.useState(function() {
    return a(Bn(e) ? t : e, n);
  }), c = i[0], u = i[1], f = Ed(function(g, v) {
    g.formattedValue !== c.formattedValue && u({
      formattedValue: g.formattedValue,
      numAsString: g.value
    }), s(g, v);
  }), m = e, d = n;
  Bn(e) && (m = c.numAsString, d = !0);
  var h = a(m, d);
  return p.useMemo(function() {
    u(h);
  }, [h.formattedValue]), p.useEffect(function() {
    if (!Bn(t) && Bn(e) && c.formattedValue !== "") {
      var g = parseFloat(c.numAsString);
      f({
        formattedValue: c.formattedValue,
        value: c.numAsString,
        floatValue: isNaN(g) ? void 0 : g
      }, { event: void 0, source: cr.props });
    }
  }, []), [c, f];
}
function CS(e) {
  return e.replace(/[^0-9]/g, "");
}
function jS(e) {
  return e;
}
function kS(e) {
  var t = e.type;
  t === void 0 && (t = "text");
  var n = e.displayType;
  n === void 0 && (n = "input");
  var o = e.customInput, r = e.renderText, s = e.getInputRef, a = e.format;
  a === void 0 && (a = jS);
  var i = e.removeFormatting;
  i === void 0 && (i = CS);
  var c = e.defaultValue, u = e.valueIsNumericString, f = e.onValueChange, m = e.isAllowed, d = e.onChange;
  d === void 0 && (d = $n);
  var h = e.onKeyDown;
  h === void 0 && (h = $n);
  var g = e.onMouseUp;
  g === void 0 && (g = $n);
  var v = e.onFocus;
  v === void 0 && (v = $n);
  var b = e.onBlur;
  b === void 0 && (b = $n);
  var w = e.value, j = e.getCaretBoundary;
  j === void 0 && (j = SS);
  var S = e.isValidInputCharacter;
  S === void 0 && (S = Ur);
  var C = e.isCharacterSame, E = Km(e, ["type", "displayType", "customInput", "renderText", "getInputRef", "format", "removeFormatting", "defaultValue", "valueIsNumericString", "onValueChange", "isAllowed", "onChange", "onKeyDown", "onMouseUp", "onFocus", "onBlur", "value", "getCaretBoundary", "isValidInputCharacter", "isCharacterSame"]), T = Qm(w, c, !!u, a, i, f), D = T[0], x = D.formattedValue, M = D.numAsString, O = T[1], _ = p.useRef(), B = p.useRef({ formattedValue: x, numAsString: M }), F = function(U, Y) {
    B.current = { formattedValue: U.formattedValue, numAsString: U.value }, O(U, Y);
  }, L = p.useState(!1), V = L[0], A = L[1], R = p.useRef(null), P = p.useRef({
    setCaretTimeout: null,
    focusTimeout: null
  });
  p.useEffect(function() {
    return A(!0), function() {
      clearTimeout(P.current.setCaretTimeout), clearTimeout(P.current.focusTimeout);
    };
  }, []);
  var $ = a, I = function(U, Y) {
    var de = parseFloat(Y);
    return {
      formattedValue: U,
      value: Y,
      floatValue: isNaN(de) ? void 0 : de
    };
  }, z = function(U, Y, de) {
    U.selectionStart === 0 && U.selectionEnd === U.value.length || (uo(U, Y), P.current.setCaretTimeout = setTimeout(function() {
      U.value === de && U.selectionStart !== Y && uo(U, Y);
    }, 0));
  }, H = function(U, Y, de) {
    return Pd(U, Y, j(U), de);
  }, q = function(U, Y, de) {
    var je = j(Y), Te = xS(Y, x, U, de, je, S, C);
    return Te = Pd(Y, Te, je), Te;
  }, G = function(U) {
    var Y = U.formattedValue;
    Y === void 0 && (Y = "");
    var de = U.input, je = U.source, Te = U.event, ge = U.numAsString, we;
    if (de) {
      var ke = U.inputValue || de.value, ze = Ii(de);
      de.value = Y, we = q(ke, Y, ze), we !== void 0 && z(de, we, Y);
    }
    Y !== x && F(I(Y, ge), { event: Te, source: je });
  };
  p.useEffect(function() {
    var U = B.current, Y = U.formattedValue, de = U.numAsString;
    (x !== Y || M !== de) && F(I(x, M), {
      event: void 0,
      source: cr.props
    });
  }, [x, M]);
  var re = R.current ? Ii(R.current) : void 0, se = typeof window < "u" ? p.useLayoutEffect : p.useEffect;
  se(function() {
    var U = R.current;
    if (x !== B.current.formattedValue && U) {
      var Y = q(B.current.formattedValue, x, re);
      U.value = x, z(U, Y, x);
    }
  }, [x]);
  var te = function(U, Y, de) {
    var je = Y.target, Te = _.current ? gS(_.current, je.selectionEnd) : Zm(x, U), ge = Object.assign(Object.assign({}, Te), { lastValue: x }), we = i(U, ge), ke = $(we);
    if (we = i(ke, void 0), m && !m(I(ke, we))) {
      var ze = Y.target, be = Ii(ze), jt = q(U, x, be);
      return ze.value = x, z(ze, jt, x), !1;
    }
    return G({
      formattedValue: ke,
      numAsString: we,
      inputValue: U,
      event: Y,
      source: de,
      input: Y.target
    }), !0;
  }, Q = function(U, Y) {
    Y === void 0 && (Y = 0);
    var de = U.selectionStart, je = U.selectionEnd;
    _.current = { selectionStart: de, selectionEnd: je + Y };
  }, fe = function(U) {
    var Y = U.target, de = Y.value, je = te(de, U, cr.event);
    je && d(U), _.current = void 0;
  }, J = function(U) {
    var Y = U.target, de = U.key, je = Y.selectionStart, Te = Y.selectionEnd, ge = Y.value;
    ge === void 0 && (ge = "");
    var we;
    de === "ArrowLeft" || de === "Backspace" ? we = Math.max(je - 1, 0) : de === "ArrowRight" ? we = Math.min(je + 1, ge.length) : de === "Delete" && (we = je);
    var ke = 0;
    de === "Delete" && je === Te && (ke = 1);
    var ze = de === "ArrowLeft" || de === "ArrowRight";
    if (we === void 0 || je !== Te && !ze) {
      h(U), Q(Y, ke);
      return;
    }
    var be = we;
    if (ze) {
      var jt = de === "ArrowLeft" ? "left" : "right";
      be = H(ge, we, jt), be !== we && U.preventDefault();
    } else de === "Delete" && !S(ge[we]) ? be = H(ge, we, "right") : de === "Backspace" && !S(ge[we]) && (be = H(ge, we, "left"));
    be !== we && z(Y, be, ge), h(U), Q(Y, ke);
  }, W = function(U) {
    var Y = U.target, de = function() {
      var je = Y.selectionStart, Te = Y.selectionEnd, ge = Y.value;
      if (ge === void 0 && (ge = ""), je === Te) {
        var we = H(ge, je);
        we !== je && z(Y, we, ge);
      }
    };
    de(), requestAnimationFrame(function() {
      de();
    }), g(U), Q(Y);
  }, ne = function(U) {
    U.persist && U.persist();
    var Y = U.target, de = U.currentTarget;
    R.current = Y, P.current.focusTimeout = setTimeout(function() {
      var je = Y.selectionStart, Te = Y.selectionEnd, ge = Y.value;
      ge === void 0 && (ge = "");
      var we = H(ge, je);
      we !== je && !(je === 0 && Te === ge.length) && z(Y, we, ge), v(Object.assign(Object.assign({}, U), { currentTarget: de }));
    }, 0);
  }, ue = function(U) {
    R.current = null, clearTimeout(P.current.focusTimeout), clearTimeout(P.current.setCaretTimeout), b(U);
  }, ve = V && yS() ? "numeric" : void 0, ee = Object.assign({ inputMode: ve }, E, {
    type: t,
    value: x,
    onChange: fe,
    onKeyDown: J,
    onMouseUp: W,
    onFocus: ne,
    onBlur: ue
  });
  if (n === "text")
    return r ? On.createElement(On.Fragment, null, r(x, E) || null) : On.createElement("span", Object.assign({}, E, { ref: s }), x);
  if (o) {
    var K = o;
    return On.createElement(K, Object.assign({}, ee, { ref: s }));
  }
  return On.createElement("input", Object.assign({}, ee, { ref: s }));
}
function Td(e, t) {
  var n = t.decimalScale, o = t.fixedDecimalScale, r = t.prefix;
  r === void 0 && (r = "");
  var s = t.suffix;
  s === void 0 && (s = "");
  var a = t.allowNegative, i = t.thousandsGroupStyle;
  if (i === void 0 && (i = "thousand"), e === "" || e === "-")
    return e;
  var c = Xa(t), u = c.thousandSeparator, f = c.decimalSeparator, m = n !== 0 && e.indexOf(".") !== -1 || n && o, d = Wc(e, a), h = d.beforeDecimal, g = d.afterDecimal, v = d.addNegation;
  return n !== void 0 && (g = Xm(g, n, !!o)), u && (h = mS(h, u, i)), r && (h = r + h), s && (g = g + s), v && (h = "-" + h), e = h + (m && f || "") + g, e;
}
function Xa(e) {
  var t = e.decimalSeparator;
  t === void 0 && (t = ".");
  var n = e.thousandSeparator, o = e.allowedDecimalSeparators;
  return n === !0 && (n = ","), o || (o = [t, "."]), {
    decimalSeparator: t,
    thousandSeparator: n,
    allowedDecimalSeparators: o
  };
}
function ES(e, t) {
  e === void 0 && (e = "");
  var n = new RegExp("(-)"), o = new RegExp("(-)(.)*(-)"), r = n.test(e), s = o.test(e);
  return e = e.replace(/-/g, ""), r && !s && t && (e = "-" + e), e;
}
function RS(e, t) {
  return new RegExp("(^-)|[0-9]|" + Ym(e), "g");
}
function NS(e, t, n) {
  return e === "" ? !0 : !t?.match(/\d/) && !n?.match(/\d/) && typeof e == "string" && !isNaN(Number(e));
}
function PS(e, t, n) {
  var o;
  t === void 0 && (t = bS(e));
  var r = n.allowNegative, s = n.prefix;
  s === void 0 && (s = "");
  var a = n.suffix;
  a === void 0 && (a = "");
  var i = n.decimalScale, c = t.from, u = t.to, f = u.start, m = u.end, d = Xa(n), h = d.allowedDecimalSeparators, g = d.decimalSeparator, v = e[m] === g;
  if (Ur(e) && (e === s || e === a) && t.lastValue === "")
    return e;
  if (m - f === 1 && h.indexOf(e[f]) !== -1) {
    var b = i === 0 ? "" : g;
    e = e.substring(0, f) + b + e.substring(f + 1, e.length);
  }
  var w = function(R, P, $) {
    var I = !1, z = !1;
    s.startsWith("-") ? I = !1 : R.startsWith("--") ? (I = !1, z = !0) : a.startsWith("-") && R.length === a.length ? I = !1 : R[0] === "-" && (I = !0);
    var H = I ? 1 : 0;
    return z && (H = 2), H && (R = R.substring(H), P -= H, $ -= H), { value: R, start: P, end: $, hasNegation: I };
  }, j = w(e, f, m), S = j.hasNegation;
  o = j, e = o.value, f = o.start, m = o.end;
  var C = w(t.lastValue, c.start, c.end), E = C.start, T = C.end, D = C.value, x = e.substring(f, m);
  e.length && D.length && (E > D.length - a.length || T < s.length) && !(x && a.startsWith(x)) && (e = D);
  var M = 0;
  e.startsWith(s) ? M += s.length : f < s.length && (M = f), e = e.substring(M), m -= M;
  var O = e.length, _ = e.length - a.length;
  e.endsWith(a) ? O = _ : (m > _ || m > e.length - a.length) && (O = m), e = e.substring(0, O), e = ES(S ? "-" + e : e, r), e = (e.match(RS(g)) || []).join("");
  var B = e.indexOf(g);
  e = e.replace(new RegExp(Ym(g), "g"), function(R, P) {
    return P === B ? "." : "";
  });
  var F = Wc(e, r), L = F.beforeDecimal, V = F.afterDecimal, A = F.addNegation;
  return u.end - u.start < c.end - c.start && L === "" && v && !parseFloat(V) && (e = A ? "-" : ""), e;
}
function TS(e, t) {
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
function MS(e) {
  var t = Xa(e), n = t.thousandSeparator, o = t.decimalSeparator, r = e.prefix;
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
function AS(e) {
  e = MS(e), e.decimalSeparator, e.allowedDecimalSeparators, e.thousandsGroupStyle;
  var t = e.suffix, n = e.allowNegative, o = e.allowLeadingZeros, r = e.onKeyDown;
  r === void 0 && (r = $n);
  var s = e.onBlur;
  s === void 0 && (s = $n);
  var a = e.thousandSeparator, i = e.decimalScale, c = e.fixedDecimalScale, u = e.prefix;
  u === void 0 && (u = "");
  var f = e.defaultValue, m = e.value, d = e.valueIsNumericString, h = e.onValueChange, g = Km(e, ["decimalSeparator", "allowedDecimalSeparators", "thousandsGroupStyle", "suffix", "allowNegative", "allowLeadingZeros", "onKeyDown", "onBlur", "thousandSeparator", "decimalScale", "fixedDecimalScale", "prefix", "defaultValue", "value", "valueIsNumericString", "onValueChange"]), v = Xa(e), b = v.decimalSeparator, w = v.allowedDecimalSeparators, j = function(A) {
    return Td(A, e);
  }, S = function(A, R) {
    return PS(A, R, e);
  }, C = Bn(m) ? f : m, E = d ?? NS(C, u, t);
  Bn(m) ? Bn(f) || (E = E || typeof f == "number") : E = E || typeof m == "number";
  var T = function(A) {
    return Gm(A) ? A : (typeof A == "number" && (A = Jm(A)), E && typeof i == "number" ? Nd(A, i, !!c) : A);
  }, D = Qm(T(m), T(f), !!E, j, S, h), x = D[0], M = x.numAsString, O = x.formattedValue, _ = D[1], B = function(A) {
    var R = A.target, P = A.key, $ = R.selectionStart, I = R.selectionEnd, z = R.value;
    if (z === void 0 && (z = ""), (P === "Backspace" || P === "Delete") && I < u.length && z !== "-") {
      A.preventDefault();
      return;
    }
    if ($ !== I) {
      r(A);
      return;
    }
    P === "Backspace" && z[0] === "-" && $ === u.length + 1 && n && uo(R, 1), i && c && (P === "Backspace" && z[$ - 1] === b ? (uo(R, $ - 1), A.preventDefault()) : P === "Delete" && z[$] === b && A.preventDefault()), w?.includes(P) && z[$] === b && uo(R, $ + 1);
    var H = a === !0 ? "," : a;
    P === "Backspace" && z[$ - 1] === H && uo(R, $ - 1), P === "Delete" && z[$] === H && uo(R, $ + 1), r(A);
  }, F = function(A) {
    var R = M;
    if (R.match(/\d/g) || (R = ""), o || (R = hS(R)), c && i && (R = Nd(R, i, c)), R !== M) {
      var P = Td(R, e);
      _({
        formattedValue: P,
        value: R,
        floatValue: parseFloat(R)
      }, {
        event: A,
        source: cr.event
      });
    }
    s(A);
  }, L = function(A) {
    return A === b ? !0 : Ur(A);
  }, V = function(A) {
    var R = A.currentValue, P = A.lastValue, $ = A.formattedValue, I = A.currentValueIndex, z = A.formattedValueIndex, H = R[I], q = $[z], G = Zm(P, R), re = G.to, se = function(te) {
      return S(te).indexOf(".") + u.length;
    };
    return m === 0 && c && i && R[re.start] === b && se(R) < I && se($) > z ? !1 : I >= re.start && I < re.end && w && w.includes(H) && q === b ? !0 : H === q;
  };
  return Object.assign(Object.assign({}, g), {
    value: O,
    valueIsNumericString: !1,
    isValidInputCharacter: L,
    isCharacterSame: V,
    onValueChange: _,
    format: j,
    removeFormatting: S,
    getCaretBoundary: function(A) {
      return TS(A, e);
    },
    onKeyDown: B,
    onBlur: F
  });
}
function IS(e) {
  var t = AS(e);
  return On.createElement(kS, Object.assign({}, t));
}
function Md(e, t) {
  return /\d/.test(e) || e === t;
}
function DS(e, t, n, o) {
  let r = 0;
  for (let s = 0; s < t && s < e.length; s += 1) Md(e[s], o) && (r += 1);
  if (r === 0) return Math.min(t, n.length);
  for (let s = 0; s < n.length; s += 1) if (Md(n[s], o) && (r -= 1, r === 0))
    return s + 1;
  return n.length;
}
function LS(e, t) {
  let n = 0;
  for (; t + n < e.length && /\d/.test(e[t + n]); ) n += 1;
  return n;
}
function OS(e, { decimalSeparator: t, thousandSeparator: n, allowedDecimalSeparators: o, thousandsGroupStyle: r }) {
  const s = new Set([...o, t].filter((h) => h.length === 1)), a = e.split(""), i = a.reduce((h, g, v) => (s.has(g) && h.push(v), h), []);
  if (i.length === 0) return e;
  const c = i[i.length - 1], u = a[c], f = i.filter((h) => a[h] === u).length, m = r === "wan" ? 4 : 3;
  let d = -1;
  return f === 1 && (u === t ? d = c : u === n ? d = LS(e, c + 1) === m ? -1 : c : d = c), a.map((h, g) => g === d ? t : s.has(h) && h !== n ? "" : h).join("");
}
function Ad({ direction: e, style: t, ...n }) {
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
var gl = {
  root: "m_e2f5cd4e",
  controls: "m_95e17d22",
  control: "m_80b4b171"
};
const $S = /^(0\.0*|-0(\.0*)?)$/, Id = /^-?0\d+(\.\d+)?\.?$/, _S = /\.\d*0$/, eh = /^-?\d+\.$/;
function vl(e) {
  return typeof e == "string" && e !== "" && !Number.isNaN(Number(e));
}
function Di(e) {
  return typeof e == "bigint";
}
function Li(e) {
  return typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : e === "" || vl(e) && Number(e) < Number.MAX_SAFE_INTEGER;
}
function th(e, t) {
  return e === "" || e === "-" || !t && e.startsWith("-") ? !1 : /^-?\d+$/.test(e);
}
function Oi(e, t) {
  return typeof e == "bigint" ? !0 : e === "" || th(e, t);
}
function Lr(e) {
  if (!/^-?\d+$/.test(e)) return null;
  try {
    return BigInt(e);
  } catch {
    return null;
  }
}
function As(e) {
  if (typeof e == "bigint") return e;
  if (typeof e == "number" && Number.isFinite(e) && Number.isInteger(e)) return BigInt(e);
}
function qs(e, t, n) {
  return t !== void 0 && e < t ? t : n !== void 0 && e > n ? n : e;
}
function FS(e) {
  return e.toString().replace(".", "").length;
}
function zS(e, t) {
  return (typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : !Number.isNaN(Number(e))) && !Number.isNaN(e) && FS(t) < 14 && t !== "";
}
function BS(e, t, n) {
  return e === void 0 ? !0 : (t === void 0 || e >= t) && (n === void 0 || e <= n);
}
const $i = {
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
}, nh = _e((e, { size: t }) => ({ controls: { "--ni-chevron-size": qe(t, "ni-chevron-size") } }));
function Dd(e, t) {
  return t ? `${e}.` : e;
}
function VS(e, t) {
  const n = eh.test(e), o = t.trim ? e.replace(/^0+(?=\d)/, "") : e, r = parseFloat(o);
  if (Number.isNaN(r)) return o;
  if (!t.clamp) return t.trim ? Dd(r, n) : e;
  const s = r > Number.MAX_SAFE_INTEGER && t.max !== void 0 ? t.max : qn(r, t.min, t.max);
  return !t.trim && s === r ? e : Dd(s, n);
}
function HS(e, t) {
  if (e === "" || e === "-") return e;
  const n = Lr(e);
  return n === null ? e : t.clampBehavior === "blur" ? qs(n, t.min, t.max) : n;
}
const ur = so((e) => {
  const t = X([
    "Input",
    "InputWrapper",
    "NumberInput"
  ], $i, e), { className: n, classNames: o, styles: r, unstyled: s, vars: a, onChange: i, onValueChange: c, value: u, defaultValue: f, max: m, min: d, step: h, hideControls: g, rightSection: v, isAllowed: b, clampBehavior: w, onBlur: j, allowDecimal: S, decimalScale: C, onKeyDown: E, onKeyDownCapture: T, handlersRef: D, startValue: x, disabled: M, rightSectionPointerEvents: O, allowNegative: _, readOnly: B, size: F, rightSectionWidth: L, stepHoldInterval: V, stepHoldDelay: A, allowLeadingZeros: R, withKeyboardEvents: P, trimLeadingZeroesOnBlur: $, allowedDecimalSeparators: I, selectAllOnFocus: z, onMinReached: H, onMaxReached: q, onFocus: G, attributes: re, ref: se, ...te } = t, Q = _ ?? !0, fe = R ?? !0, J = Ne({
    name: "NumberInput",
    classes: gl,
    props: t,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: re,
    vars: a,
    varsResolver: nh
  }), { resolvedClassNames: W, resolvedStyles: ne } = yr({
    classNames: o,
    styles: r,
    props: t
  }), ue = p.useRef(Di(u) || Di(f) ? "bigint" : "number");
  Di(u) ? ue.current = "bigint" : typeof u == "number" && (ue.current = "number");
  const ve = ue.current === "bigint", [ee, K] = We({
    value: u,
    defaultValue: f,
    finalValue: "",
    onChange: i
  }), U = A !== void 0 && V !== void 0, Y = p.useRef(null), de = p.useRef(null), je = p.useRef(0), Te = typeof d == "number" ? d : void 0, ge = typeof m == "number" ? m : void 0, we = typeof h == "number" ? h : $i.step, ke = typeof x == "number" ? x : $i.startValue, ze = As(d), be = As(m), jt = As(h) ?? BigInt(1), Me = As(x) ?? BigInt(0), kt = (ae) => !th(ae, Q) || fe && Id.test(ae) ? ae : Lr(ae) ?? ae, Ao = (ae) => {
    const me = Number(ae);
    return Number.isSafeInteger(me) ? me : void 0;
  }, Ht = (ae, me) => {
    me.source === "event" && K(ve ? kt(ae.value) : zS(ae.floatValue, ae.value) && !$S.test(ae.value) && !(fe && Id.test(ae.value)) && !_S.test(ae.value) && !eh.test(ae.value) ? ae.floatValue : ae.value), c?.(ae, me);
  }, An = (ae) => {
    const me = String(ae).match(/(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/);
    return me ? Math.max(0, (me[1] ? me[1].length : 0) - (me[2] ? +me[2] : 0)) : 0;
  }, qt = (ae) => {
    Y.current && typeof ae < "u" && Y.current.setSelectionRange(ae, ae);
  }, Io = p.useRef(Qs);
  Io.current = () => {
    if (ve) {
      if (!Oi(ee, Q)) return;
      let Ze;
      const Qe = ee;
      if (typeof Qe == "bigint") {
        const dt = Qe + jt;
        be !== void 0 && dt > be && q?.(), Ze = be !== void 0 && dt > be ? be : dt;
      } else if (typeof Qe == "string" && Qe !== "") {
        const dt = Lr(Qe);
        if (dt === null) return;
        const Dn = dt + jt;
        be !== void 0 && Dn > be && q?.(), Ze = be !== void 0 && Dn > be ? be : Dn;
      } else Ze = qs(Me, ze, be);
      const nt = Ze.toString();
      K(Ze), c?.({
        floatValue: Ao(Ze),
        formattedValue: nt,
        value: nt
      }, { source: "increment" }), setTimeout(() => qt(Y.current?.value.length), 0);
      return;
    }
    if (!Li(ee)) return;
    let ae;
    const me = An(ee), Lo = An(we), Oo = Math.max(me, Lo), Et = 10 ** Oo;
    if (!vl(ee) && (typeof ee != "number" || Number.isNaN(ee))) ae = qn(ke, Te, ge);
    else if (ge !== void 0) {
      const Ze = (Math.round(Number(ee) * Et) + Math.round(we * Et)) / Et;
      Ze > ge && q?.(), ae = Ze <= ge ? Ze : ge;
    } else ae = (Math.round(Number(ee) * Et) + Math.round(we * Et)) / Et;
    const at = ae.toFixed(Oo);
    K(parseFloat(at)), c?.({
      floatValue: parseFloat(at),
      formattedValue: at,
      value: at
    }, { source: "increment" }), setTimeout(() => qt(Y.current?.value.length), 0);
  };
  const Do = p.useRef(Qs);
  Do.current = () => {
    if (ve) {
      if (!Oi(ee, Q)) return;
      let Qe;
      const nt = ze !== void 0 ? ze : Q ? void 0 : BigInt(0), dt = ee;
      if (typeof dt == "bigint") {
        const $o = dt - jt;
        nt !== void 0 && $o < nt && H?.(), Qe = nt !== void 0 && $o < nt ? nt : $o;
      } else if (typeof dt == "string" && dt !== "") {
        const $o = Lr(dt);
        if ($o === null) return;
        const gi = $o - jt;
        nt !== void 0 && gi < nt && H?.(), Qe = nt !== void 0 && gi < nt ? nt : gi;
      } else Qe = qs(Me, nt, be);
      const Dn = Qe.toString();
      K(Qe), c?.({
        floatValue: Ao(Qe),
        formattedValue: Dn,
        value: Dn
      }, { source: "decrement" }), setTimeout(() => qt(Y.current?.value.length), 0);
      return;
    }
    if (!Li(ee)) return;
    let ae;
    const me = Te !== void 0 ? Te : Q ? Number.MIN_SAFE_INTEGER : 0, Lo = An(ee), Oo = An(we), Et = Math.max(Lo, Oo), at = 10 ** Et;
    if (!vl(ee) && typeof ee != "number" || Number.isNaN(ee)) ae = qn(ke, me, ge);
    else {
      const Qe = (Math.round(Number(ee) * at) - Math.round(we * at)) / at;
      me !== void 0 && Qe < me && H?.(), ae = me !== void 0 && Qe < me ? me : Qe;
    }
    const Ze = ae.toFixed(Et);
    K(parseFloat(Ze)), c?.({
      floatValue: parseFloat(Ze),
      formattedValue: Ze,
      value: Ze
    }, { source: "decrement" }), setTimeout(() => qt(Y.current?.value.length), 0);
  };
  const rt = (ae) => {
    const me = ae.clipboardData.getData("text"), Lo = te.decimalSeparator || ".", Oo = te.thousandSeparator === !0 ? "," : te.thousandSeparator === !1 ? void 0 : te.thousandSeparator, Et = OS(me, {
      decimalSeparator: Lo,
      thousandSeparator: Oo,
      allowedDecimalSeparators: I || [".", ","],
      thousandsGroupStyle: te.thousandsGroupStyle
    });
    if (Et !== me) {
      ae.preventDefault();
      const at = Y.current;
      if (at) {
        const Ze = at.selectionStart ?? 0, Qe = at.selectionEnd ?? 0, nt = at.value, dt = nt.substring(0, Ze) + Et + nt.substring(Qe);
        Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set?.call(at, dt), at.dispatchEvent(new Event("change", { bubbles: !0 }));
        const Dn = Ze + Et.length;
        setTimeout(() => qt(DS(dt, Dn, at.value, Lo)), 0);
      }
    }
    te.onPaste?.(ae);
  }, on = (ae) => {
    E?.(ae), !(B || !P) && (ae.key === "ArrowUp" && (ae.preventDefault(), Io.current?.()), ae.key === "ArrowDown" && (ae.preventDefault(), Do.current?.()));
  }, js = (ae) => {
    if (T?.(ae), ae.key === "Backspace") {
      const me = Y.current;
      me && me.selectionStart === 0 && me.selectionStart === me.selectionEnd && (ae.preventDefault(), window.setTimeout(() => qt(0), 0));
    }
  }, ks = (ae) => {
    z && window.setTimeout(() => Y.current?.select(), 0), G?.(ae);
  }, hi = (ae) => {
    let me = ee;
    ve ? (w === "blur" && typeof me == "bigint" && (me = qs(me, ze, be)), $ && typeof me == "string" && (me = HS(me, {
      min: ze,
      max: be,
      clampBehavior: w
    }))) : typeof me == "number" ? w === "blur" && (me = qn(me, Te, ge)) : typeof me == "string" && (me = VS(me, {
      min: Te,
      max: ge,
      trim: !!$ && An(me) < 15,
      clamp: w === "blur"
    })), ee !== me && K(me), j?.(ae);
  };
  xf(D, {
    increment: Io.current,
    decrement: Do.current
  });
  const Es = (ae) => {
    ae ? Io.current?.() : Do.current?.(), je.current += 1;
  }, Xe = (ae) => {
    if (Es(ae), U) {
      const me = typeof V == "number" ? V : V(je.current);
      de.current = window.setTimeout(() => Xe(ae), me);
    }
  }, st = (ae, me) => {
    ae.preventDefault(), Y.current?.focus(), Es(me), U && (de.current = window.setTimeout(() => Xe(me), A));
  }, In = () => {
    de.current && window.clearTimeout(de.current), de.current = null, je.current = 0;
  }, ov = /* @__PURE__ */ l.jsxs("div", {
    ...J("controls"),
    children: [/* @__PURE__ */ l.jsx(Ft, {
      ...J("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: M || typeof ee == "number" && ge !== void 0 && ee >= ge || typeof ee == "bigint" && be !== void 0 && ee >= be,
      mod: { direction: "up" },
      onMouseDown: (ae) => ae.preventDefault(),
      onPointerDown: (ae) => {
        st(ae, !0);
      },
      onPointerUp: In,
      onPointerLeave: In,
      children: /* @__PURE__ */ l.jsx(Ad, { direction: "up" })
    }), /* @__PURE__ */ l.jsx(Ft, {
      ...J("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: M || typeof ee == "number" && Te !== void 0 && ee <= Te || typeof ee == "bigint" && ze !== void 0 && ee <= ze,
      mod: { direction: "down" },
      onMouseDown: (ae) => ae.preventDefault(),
      onPointerDown: (ae) => {
        st(ae, !1);
      },
      onPointerUp: In,
      onPointerLeave: In,
      children: /* @__PURE__ */ l.jsx(Ad, { direction: "down" })
    })]
  });
  return /* @__PURE__ */ l.jsx(It, {
    component: IS,
    allowNegative: _,
    className: dn(gl.root, n),
    size: F,
    ...te,
    inputMode: ve ? "numeric" : "decimal",
    readOnly: B,
    disabled: M,
    value: typeof ee == "bigint" ? ee.toString() : ee,
    getInputRef: Ie(se, Y),
    onValueChange: Ht,
    rightSection: g || B || !(ve ? Oi(ee, Q) : Li(ee)) ? v : v || ov,
    classNames: W,
    styles: ne,
    unstyled: s,
    __staticSelector: "NumberInput",
    decimalScale: ve ? 0 : S ? C : 0,
    onPaste: rt,
    onFocus: ks,
    onKeyDown: on,
    onKeyDownCapture: js,
    rightSectionPointerEvents: O ?? (M ? "none" : void 0),
    rightSectionWidth: L ?? `var(--ni-right-section-width-${F || "sm"})`,
    allowLeadingZeros: R,
    allowedDecimalSeparators: I,
    onBlur: hi,
    attributes: re,
    isAllowed: (ae) => {
      if (!(!b || b(ae))) return !1;
      if (w !== "strict") return !0;
      if (!ve) return BS(ae.floatValue, Te, ge);
      if (ae.value === "" || ae.value === "-") return !0;
      const me = Lr(ae.value);
      return me === null ? !0 : (ze === void 0 || me >= ze) && (be === void 0 || me <= be);
    }
  });
});
ur.classes = {
  ...It.classes,
  ...gl
};
ur.varsResolver = nh;
ur.displayName = "@mantine/core/NumberInput";
const Uc = p.createContext(null), Kc = so(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, name: i, readOnly: c, disabled: u, ...f } = X("RadioGroup", null, e), m = St(i), [d, h] = We({
    value: t,
    defaultValue: n,
    finalValue: "",
    onChange: o
  }), g = (v) => !c && h(typeof v == "string" ? v : v.currentTarget.value);
  return /* @__PURE__ */ l.jsx(Uc, {
    value: {
      value: d,
      onChange: g,
      size: r,
      name: m,
      disabled: u
    },
    children: /* @__PURE__ */ l.jsx(At.Wrapper, {
      size: r,
      ...s,
      ...f,
      labelElement: "div",
      __staticSelector: "RadioGroup",
      children: /* @__PURE__ */ l.jsx(um, {
        role: "radiogroup",
        children: a
      })
    })
  });
}));
Kc.classes = At.Wrapper.classes;
Kc.displayName = "@mantine/core/RadioGroup";
var oh = { card: "m_9dc8ae12" };
const rh = p.createContext(null), qS = { withBorder: !0 }, sh = _e((e, { radius: t }) => ({ card: { "--card-radius": bt(t) } })), Ja = ce((e) => {
  const t = X("RadioCard", qS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: c, mod: u, withBorder: f, value: m, onClick: d, name: h, onKeyDown: g, attributes: v, ...b } = t, w = Ne({
    name: "RadioCard",
    classes: oh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: v,
    vars: i,
    varsResolver: sh,
    rootSelector: "card"
  }), { dir: j } = en(), S = p.use(Uc), C = typeof c == "boolean" ? c : S?.value === m || !1, E = h || S?.name, T = (D) => {
    if (g?.(D), !!E && [
      "ArrowDown",
      "ArrowUp",
      "ArrowLeft",
      "ArrowRight"
    ].includes(D.nativeEvent.code)) {
      D.preventDefault();
      const x = Array.from(document.querySelectorAll(`[role="radio"][name="${E}"]`)), M = x.findIndex((B) => B === D.target), O = M + 1 >= x.length ? 0 : M + 1, _ = M - 1 < 0 ? x.length - 1 : M - 1;
      D.nativeEvent.code === "ArrowDown" && (x[O].focus(), x[O].click()), D.nativeEvent.code === "ArrowUp" && (x[_].focus(), x[_].click()), D.nativeEvent.code === "ArrowLeft" && (x[j === "ltr" ? _ : O].focus(), x[j === "ltr" ? _ : O].click()), D.nativeEvent.code === "ArrowRight" && (x[j === "ltr" ? O : _].focus(), x[j === "ltr" ? O : _].click());
    }
  };
  return /* @__PURE__ */ l.jsx(rh, {
    value: { checked: C },
    children: /* @__PURE__ */ l.jsx(Ft, {
      mod: [{
        "with-border": f,
        checked: C
      }, u],
      ...w("card"),
      ...b,
      role: "radio",
      "aria-checked": C,
      name: E,
      onClick: (D) => {
        d?.(D), S?.onChange(m || "");
      },
      onKeyDown: T
    })
  });
});
Ja.displayName = "@mantine/core/RadioCard";
Ja.classes = oh;
Ja.varsResolver = sh;
var ah = {
  indicator: "m_717d7ff6",
  icon: "m_3e4da632",
  "indicator--outline": "m_2980836c"
};
const WS = { icon: Fc }, ih = _e((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = No({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--radio-size": qe(o, "radio-size"),
    "--radio-radius": t === void 0 ? void 0 : bt(t),
    "--radio-color": s === "outline" ? c : ot(n, e),
    "--radio-icon-size": typeof o == "number" ? `calc(${qe(o, "radio-size")} * 0.4)` : qe(o, "radio-icon-size"),
    "--radio-icon-color": r ? ot(r, e) : is(a, e) ? br({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), Za = ce((e) => {
  const t = X("RadioIndicator", WS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: c, radius: u, color: f, iconColor: m, autoContrast: d, checked: h, mod: g, variant: v, disabled: b, attributes: w, ...j } = t, S = Ne({
    name: "RadioIndicator",
    classes: ah,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: w,
    vars: i,
    varsResolver: ih,
    rootSelector: "indicator"
  }), C = p.use(rh), E = typeof h == "boolean" ? h : C?.checked || !1;
  return /* @__PURE__ */ l.jsx(oe, {
    ...S("indicator", { variant: v }),
    variant: v,
    mod: [{
      checked: E,
      disabled: b
    }, g],
    ...j,
    children: /* @__PURE__ */ l.jsx(c, { ...S("icon") })
  });
});
Za.displayName = "@mantine/core/RadioIndicator";
Za.classes = ah;
Za.varsResolver = ih;
var lh = {
  root: "m_f3f1af94",
  inner: "m_89c4f5e4",
  icon: "m_f3ed6b2b",
  radio: "m_8a3dbb89",
  "radio--outline": "m_1bfe9d39"
};
const US = {
  labelPosition: "right",
  withErrorStyles: !0
}, ch = _e((e, { size: t, radius: n, color: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = No({
    color: o || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--radio-size": qe(t, "radio-size"),
    "--radio-radius": n === void 0 ? void 0 : bt(n),
    "--radio-color": s === "outline" ? c : ot(o, e),
    "--radio-icon-color": r ? ot(r, e) : is(a, e) ? br({
      color: o,
      theme: e,
      autoContrast: a
    }) : void 0,
    "--radio-icon-size": qe(t, "radio-icon-size")
  } };
}), Zn = ce((e) => {
  const t = X("Radio", US, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, id: c, size: u, label: f, labelPosition: m, description: d, error: h, radius: g, color: v, variant: b, disabled: w, wrapperProps: j, icon: S = Fc, rootRef: C, iconColor: E, onChange: T, mod: D, attributes: x, withErrorStyles: M, checked: O, ..._ } = t, B = Ne({
    name: "Radio",
    classes: lh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: x,
    vars: i,
    varsResolver: ch
  }), F = p.use(Uc), L = F?.size ?? u, V = t.size ? u : L, { styleProps: A, rest: R } = Df(_), P = St(c), $ = [
    d ? `${P}-description` : void 0,
    h && typeof h != "boolean" ? `${P}-error` : void 0,
    R["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, I = F ? F.value === R.value : void 0, z = {
    checked: I ?? O,
    name: R.name ?? F?.name,
    onChange: (H) => {
      F?.onChange(H), T?.(H);
    },
    disabled: F?.disabled ?? w
  };
  return /* @__PURE__ */ l.jsx(Tc, {
    ...B("root"),
    __staticSelector: "Radio",
    __stylesApiProps: t,
    id: P,
    size: V,
    labelPosition: m,
    label: f,
    description: d,
    error: h,
    disabled: z.disabled,
    classNames: n,
    styles: s,
    unstyled: a,
    "data-checked": (I ?? O) || void 0,
    variant: b,
    ref: C,
    mod: D,
    attributes: x,
    ...A,
    ...j,
    children: /* @__PURE__ */ l.jsxs(oe, {
      ...B("inner"),
      mod: { "label-position": m },
      children: [/* @__PURE__ */ l.jsx(oe, {
        ...B("radio", {
          focusable: !0,
          variant: b
        }),
        ...R,
        ...z,
        component: "input",
        mod: {
          error: !!h,
          "with-error-styles": M
        },
        id: P,
        type: "radio",
        "aria-describedby": $
      }), /* @__PURE__ */ l.jsx(S, {
        ...B("icon"),
        "aria-hidden": !0
      })]
    })
  });
});
Zn.classes = lh;
Zn.varsResolver = ch;
Zn.displayName = "@mantine/core/Radio";
Zn.Group = Kc;
Zn.Card = Ja;
Zn.Indicator = Za;
function KS({ offset: e, position: t, defaultOpened: n }) {
  const [o, r] = p.useState(n), s = p.useRef(null), { x: a, y: i, elements: c, refs: u, update: f, placement: m } = Pa({
    placement: t,
    middleware: [ac({
      crossAxis: !0,
      padding: 5,
      rootBoundary: "document"
    })]
  }), d = m.includes("right") ? e : t.includes("left") ? e * -1 : 0, h = m.includes("bottom") ? e : t.includes("top") ? e * -1 : 0, g = p.useCallback(({ clientX: v, clientY: b }) => {
    !Number.isFinite(v) || !Number.isFinite(b) || u.setPositionReference({ getBoundingClientRect() {
      return {
        width: 0,
        height: 0,
        x: v,
        y: b,
        left: v + d,
        top: b + h,
        right: v,
        bottom: b
      };
    } });
  }, [c.reference]);
  return p.useEffect(() => {
    if (u.floating.current) {
      const v = s.current;
      v.addEventListener("mousemove", g);
      const b = Sn(u.floating.current);
      return b.forEach((w) => {
        w.addEventListener("scroll", f);
      }), () => {
        v.removeEventListener("mousemove", g), b.forEach((w) => {
          w.removeEventListener("scroll", f);
        });
      };
    }
  }, [
    c.reference,
    u.floating.current,
    f,
    g,
    o
  ]), {
    handleMouseMove: g,
    x: a,
    y: i,
    opened: o,
    setOpened: r,
    boundaryRef: s,
    floating: u.setFloating
  };
}
var Qa = {
  tooltip: "m_1b3c8819",
  arrow: "m_f898399f"
};
const GS = {
  refProp: "ref",
  withinPortal: !0,
  offset: 10,
  position: "right",
  zIndex: oo("popover")
}, uh = _e((e, { radius: t, color: n }) => ({ tooltip: {
  "--tooltip-radius": t === void 0 ? void 0 : bt(t),
  "--tooltip-bg": n ? ot(n, e) : void 0,
  "--tooltip-color": n ? "var(--mantine-color-white)" : void 0
} })), ei = ce((e) => {
  const t = X("TooltipFloating", GS, e), { children: n, refProp: o, withinPortal: r, style: s, className: a, classNames: i, styles: c, unstyled: u, radius: f, color: m, label: d, offset: h, position: g, multiline: v, zIndex: b, disabled: w, defaultOpened: j, variant: S, vars: C, portalProps: E, attributes: T, ref: D, ...x } = t, M = gn(), O = Ne({
    name: "TooltipFloating",
    props: t,
    classes: Qa,
    className: a,
    style: s,
    classNames: i,
    styles: c,
    unstyled: u,
    attributes: T,
    rootSelector: "tooltip",
    vars: C,
    varsResolver: uh
  }), { handleMouseMove: _, x: B, y: F, opened: L, boundaryRef: V, floating: A, setOpened: R } = KS({
    offset: h,
    position: g,
    defaultOpened: j
  }), P = Nn(n);
  if (!P) throw new Error("[@mantine/core] Tooltip.Floating component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const $ = Ie(V, wa(P), D), I = P.props, z = (q) => {
    I.onMouseEnter?.(q), _(q), R(!0);
  }, H = (q) => {
    I.onMouseLeave?.(q), R(!1);
  };
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(or, {
    ...E,
    withinPortal: r,
    children: /* @__PURE__ */ l.jsx(oe, {
      ...x,
      ...O("tooltip", { style: {
        ...ta(s, M),
        zIndex: b,
        display: !w && L ? "block" : "none",
        top: Number.isFinite(F) ? Math.round(F) : "",
        left: Number.isFinite(B) ? Math.round(B) : ""
      } }),
      variant: S,
      ref: A,
      mod: { multiline: v },
      children: d
    })
  }), p.cloneElement(P, {
    ...I,
    [o]: $,
    onMouseEnter: z,
    onMouseLeave: H
  })] });
});
ei.classes = Qa;
ei.varsResolver = uh;
ei.displayName = "@mantine/core/TooltipFloating";
const dh = p.createContext({ withinGroup: !1 }), YS = {
  openDelay: 0,
  closeDelay: 0
};
function Gc(e) {
  const { openDelay: t, closeDelay: n, children: o } = X("TooltipGroup", YS, e);
  return /* @__PURE__ */ l.jsx(dh, {
    value: { withinGroup: !0 },
    children: /* @__PURE__ */ l.jsx(Uw, {
      delay: {
        open: t,
        close: n
      },
      children: o
    })
  });
}
Gc.displayName = "@mantine/core/TooltipGroup";
Gc.extend = (e) => e;
function XS(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function JS(e) {
  const t = XS(e.middlewares), n = [pp(e.offset)];
  return t.shift && n.push(ac(typeof t.shift == "boolean" ? { padding: 8 } : {
    padding: 8,
    ...t.shift
  })), t.flip && n.push(typeof t.flip == "boolean" ? ul() : ul(t.flip)), n.push(mp({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), t.inline ? n.push(typeof t.inline == "boolean" ? _r() : _r(t.inline)) : e.inline && n.push(_r()), n;
}
function ZS(e) {
  const [t, n] = p.useState(e.defaultOpened), o = typeof e.opened == "boolean" ? e.opened : t, r = p.use(dh).withinGroup, s = St(), a = p.useCallback((E) => {
    n(E), E && b(s);
  }, [s]), { x: i, y: c, context: u, refs: f, placement: m, middlewareData: { arrow: { x: d, y: h } = {} } } = Pa({
    strategy: e.strategy,
    placement: e.position,
    open: o,
    onOpenChange: a,
    middleware: JS(e),
    whileElementsMounted: cl
  }), { delay: g, currentId: v, setCurrentId: b } = Kw(u, { id: s }), { getReferenceProps: w, getFloatingProps: j } = bp([
    vp(u, {
      enabled: e.events?.hover,
      delay: r ? g : {
        open: e.openDelay,
        close: e.closeDelay
      },
      mouseOnly: !e.events?.touch,
      handleClose: e.interactive ? xp() : null
    }),
    Qw(u, {
      enabled: e.events?.focus,
      visibleOnly: !0
    }),
    tx(u, { role: "tooltip" }),
    Jw(u, { enabled: typeof e.opened > "u" })
  ]), S = p.useRef(m);
  rr(() => {
    S.current !== m && (S.current = m, e.onPositionChange?.(m));
  }, [m]);
  const C = o && v && v !== s;
  return {
    x: i,
    y: c,
    arrowX: d,
    arrowY: h,
    reference: f.setReference,
    floating: f.setFloating,
    getFloatingProps: j,
    getReferenceProps: w,
    isGroupPhase: C,
    opened: o,
    placement: m
  };
}
const QS = {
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
  zIndex: oo("popover"),
  middlewares: {
    flip: !0,
    shift: !0,
    inline: !1
  }
}, fh = _e((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
  const s = e.variantColorResolver({
    theme: e,
    color: n || e.primaryColor,
    autoContrast: r,
    variant: o || "filled"
  });
  return { tooltip: {
    "--tooltip-radius": t === void 0 ? void 0 : bt(t),
    "--tooltip-bg": n ? s.background : void 0,
    "--tooltip-color": n ? s.color : void 0
  } };
}), Er = ce((e) => {
  const t = X("Tooltip", QS, e), { children: n, position: o, refProp: r, label: s, openDelay: a, closeDelay: i, onPositionChange: c, opened: u, defaultOpened: f, withinPortal: m, radius: d, color: h, classNames: g, styles: v, unstyled: b, style: w, className: j, withArrow: S, arrowSize: C, arrowOffset: E, arrowRadius: T, arrowPosition: D, offset: x, transitionProps: M, multiline: O, events: _, interactive: B, zIndex: F, disabled: L, onClick: V, onMouseEnter: A, onMouseLeave: R, inline: P, variant: $, keepMounted: I, vars: z, portalProps: H, mod: q, floatingStrategy: G, middlewares: re, autoContrast: se, attributes: te, target: Q, ref: fe, ...J } = t, { dir: W } = en(), ne = p.useRef(null), ue = ZS({
    position: fc(W, o),
    closeDelay: i,
    openDelay: a,
    onPositionChange: c,
    opened: u,
    defaultOpened: f,
    events: _,
    interactive: B,
    arrowRef: ne,
    arrowOffset: E,
    offset: typeof x == "number" ? x + (S ? C / 2 : 0) : x,
    inline: P,
    strategy: G,
    middlewares: re
  });
  p.useEffect(() => {
    const ge = Q instanceof HTMLElement ? Q : typeof Q == "string" ? document.querySelector(Q) : Q?.current || null;
    ge && ue.reference(ge);
  }, [Q, ue]);
  const ve = Ne({
    name: "Tooltip",
    props: t,
    classes: Qa,
    className: j,
    style: w,
    classNames: g,
    styles: v,
    unstyled: b,
    attributes: te,
    rootSelector: "tooltip",
    vars: z,
    varsResolver: fh
  }), ee = Nn(n);
  if (!Q && !ee) throw new Error("[@mantine/core] Tooltip component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const K = ve("tooltip"), U = B && !L && !!ue.opened, Y = D === "merge" && S ? kp({
    position: ue.placement,
    dir: W
  }) : void 0;
  if (Q) {
    const ge = ud(M, {
      duration: 100,
      transition: "fade"
    });
    return /* @__PURE__ */ l.jsx(l.Fragment, { children: /* @__PURE__ */ l.jsx(or, {
      ...H,
      withinPortal: m,
      children: /* @__PURE__ */ l.jsx(sr, {
        ...ge,
        keepMounted: I,
        mounted: !L && !!ue.opened,
        duration: ue.isGroupPhase ? 10 : ge.duration,
        children: (we) => /* @__PURE__ */ l.jsxs(oe, {
          ...J,
          "data-fixed": G === "fixed" || void 0,
          variant: $,
          mod: [{
            multiline: O,
            interactive: U
          }, q],
          ...K,
          ...ue.getFloatingProps({
            ref: ue.floating,
            className: K.className,
            style: {
              ...K.style,
              ...we,
              ...Y,
              zIndex: F,
              top: ue.y ?? 0,
              left: ue.x ?? 0
            }
          }),
          children: [s, /* @__PURE__ */ l.jsx(aa, {
            ref: ne,
            arrowX: ue.arrowX,
            arrowY: ue.arrowY,
            visible: S,
            position: ue.placement,
            arrowSize: C,
            arrowOffset: E,
            arrowRadius: T,
            arrowPosition: D,
            ...ve("arrow")
          })]
        })
      })
    }) });
  }
  const de = ee.props, je = Ie(ue.reference, wa(ee), fe), Te = ud(M, {
    duration: 100,
    transition: "fade"
  });
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(or, {
    ...H,
    withinPortal: m,
    children: /* @__PURE__ */ l.jsx(sr, {
      ...Te,
      keepMounted: I,
      mounted: !L && !!ue.opened,
      duration: ue.isGroupPhase ? 10 : Te.duration,
      children: (ge) => /* @__PURE__ */ l.jsxs(oe, {
        ...J,
        "data-fixed": G === "fixed" || void 0,
        variant: $,
        mod: [{
          multiline: O,
          interactive: U
        }, q],
        ...ue.getFloatingProps({
          ref: ue.floating,
          className: ve("tooltip").className,
          style: {
            ...ve("tooltip").style,
            ...ge,
            ...Y,
            zIndex: F,
            top: ue.y ?? 0,
            left: ue.x ?? 0
          }
        }),
        children: [s, /* @__PURE__ */ l.jsx(aa, {
          ref: ne,
          arrowX: ue.arrowX,
          arrowY: ue.arrowY,
          visible: S,
          position: ue.placement,
          arrowSize: C,
          arrowOffset: E,
          arrowRadius: T,
          arrowPosition: D,
          ...ve("arrow")
        })]
      })
    })
  }), p.cloneElement(ee, ue.getReferenceProps({
    onClick: V,
    onMouseEnter: A,
    onMouseLeave: R,
    onMouseMove: t.onMouseMove,
    onPointerDown: t.onPointerDown,
    onPointerEnter: t.onPointerEnter,
    ...de,
    className: dn(j, de.className),
    [r]: je
  }))] });
});
Er.classes = Qa;
Er.varsResolver = fh;
Er.displayName = "@mantine/core/Tooltip";
Er.Floating = ei;
Er.Group = Gc;
var ph = {
  root: "m_cf365364",
  indicator: "m_9e182ccd",
  label: "m_1738fcb2",
  input: "m_1714d588",
  control: "m_69686b9b",
  innerLabel: "m_78882f40"
};
const eC = { withItemsBorders: !0 }, mh = _e((e, { radius: t, color: n, transitionDuration: o, size: r, transitionTimingFunction: s }) => ({ root: {
  "--sc-radius": t === void 0 ? void 0 : bt(t),
  "--sc-color": n ? ot(n, e) : void 0,
  "--sc-shadow": n ? void 0 : "var(--mantine-shadow-xs)",
  "--sc-transition-duration": o === void 0 ? void 0 : `${o}ms`,
  "--sc-transition-timing-function": s,
  "--sc-padding": qe(r, "sc-padding"),
  "--sc-font-size": Js(r)
} })), ko = so((e) => {
  const t = X("SegmentedControl", eC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: c, value: u, defaultValue: f, onChange: m, size: d, name: h, disabled: g, readOnly: v, fullWidth: b, orientation: w, radius: j, color: S, transitionDuration: C, transitionTimingFunction: E, variant: T, autoContrast: D, withItemsBorders: x, mod: M, attributes: O, ref: _, ...B } = t, F = Ne({
    name: "SegmentedControl",
    props: t,
    classes: ph,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: O,
    vars: i,
    varsResolver: mh
  }), L = gn(), V = c.map((J) => sb(J) ? {
    label: `${J}`,
    value: J
  } : J), A = Jy(), [R, P] = p.useState(Lu()), [$, I] = p.useState(null), [z, H] = p.useState({}), q = (J, W) => {
    J === null || z[W] === J || (z[W] = J, H({ ...z }));
  }, [G, re] = We({
    value: u,
    defaultValue: f,
    finalValue: Array.isArray(c) ? V.find((J) => !J.disabled)?.value ?? c[0]?.value ?? null : null,
    onChange: m
  }), se = St(h), te = V.map((J) => `${J.value}`), Q = V.map((J) => /* @__PURE__ */ p.createElement(oe, {
    ...F("control"),
    mod: {
      active: G === J.value,
      orientation: w
    },
    key: `${J.value}`
  }, /* @__PURE__ */ p.createElement("input", {
    ...F("input"),
    disabled: g || J.disabled,
    type: "radio",
    name: se,
    value: `${J.value}`,
    id: `${se}-${J.value}`,
    checked: G === J.value,
    onChange: () => !v && re(J.value),
    "data-focus-ring": L.focusRing,
    key: `${J.value}-input`
  }), /* @__PURE__ */ p.createElement(oe, {
    component: "label",
    ...F("label"),
    mod: {
      active: G === J.value && !(g || J.disabled),
      disabled: g || J.disabled,
      "read-only": v
    },
    htmlFor: `${se}-${J.value}`,
    ref: (W) => q(W, `${J.value}`),
    __vars: { "--sc-label-color": S !== void 0 ? br({
      color: S,
      theme: L,
      autoContrast: D
    }) : void 0 },
    key: `${J.value}-label`
  }, /* @__PURE__ */ l.jsx("span", {
    ...F("innerLabel"),
    children: J.label
  })))), fe = Ie(_, I);
  return Fu(() => {
    P(Lu());
  }, [c.length]), Fu(() => {
    H((J) => {
      const W = {};
      return te.forEach((ne) => {
        ne in J && (W[ne] = J[ne]);
      }), Object.keys(W).length === Object.keys(J).length ? J : W;
    });
  }, [te]), c.length === 0 ? null : /* @__PURE__ */ l.jsxs(oe, {
    ...F("root"),
    variant: T,
    size: d,
    ref: fe,
    mod: [{
      "full-width": b,
      orientation: w,
      initialized: A,
      "with-items-borders": x
    }, M],
    ...B,
    role: "radiogroup",
    "data-disabled": g,
    children: [typeof G < "u" && /* @__PURE__ */ l.jsx(Ia, {
      target: z[`${G}`],
      parent: $,
      component: "span",
      transitionDuration: "var(--sc-transition-duration)",
      ...F("indicator")
    }, R), Q]
  });
});
ko.classes = ph;
ko.varsResolver = mh;
ko.displayName = "@mantine/core/SegmentedControl";
const tC = {
  size: "sm",
  withCheckIcon: !0,
  allowDeselect: !0,
  checkIconPosition: "left",
  openOnFocus: !0
}, Jo = so((e) => {
  const t = X([
    "Input",
    "InputWrapper",
    "Select"
  ], tC, e), { classNames: n, styles: o, unstyled: r, vars: s, dropdownOpened: a, defaultDropdownOpened: i, onDropdownClose: c, onDropdownOpen: u, onFocus: f, onBlur: m, onClick: d, onChange: h, data: g, value: v, defaultValue: b, selectFirstOptionOnChange: w, selectFirstOptionOnDropdownOpen: j, onOptionSubmit: S, comboboxProps: C, readOnly: E, disabled: T, filter: D, limit: x, withScrollArea: M, maxDropdownHeight: O, floatingHeight: _, size: B, searchable: F, rightSection: L, checkIconPosition: V, withCheckIcon: A, withAlignedLabels: R, nothingFoundMessage: P, name: $, form: I, searchValue: z, defaultSearchValue: H, onSearchChange: q, allowDeselect: G, error: re, rightSectionPointerEvents: se, id: te, clearable: Q, clearSectionMode: fe, clearButtonProps: J, hiddenInputProps: W, renderOption: ne, onClear: ue, autoComplete: ve, scrollAreaProps: ee, __defaultRightSection: K, __clearSection: U, __clearable: Y, chevronColor: de, autoSelectOnBlur: je, openOnFocus: Te, attributes: ge, ...we } = t, ke = p.useMemo(() => tm(g), [g]), ze = p.useRef({}), be = p.useMemo(() => nm(ke), [ke]), jt = St(te), [Me, kt, Ao] = We({
    value: v,
    defaultValue: b,
    finalValue: null,
    onChange: h
  }), Ht = Me != null ? `${Me}` in be ? be[`${Me}`] : ze.current[`${Me}`] : void 0, An = Ky(Ht), [qt, Io, Do] = We({
    value: z,
    defaultValue: H,
    finalValue: Ht ? Ht.label : "",
    onChange: q
  }), rt = Rc({
    opened: a,
    defaultOpened: i,
    onDropdownOpen: () => {
      u?.(), j ? rt.selectFirstOption() : rt.updateSelectedOptionIndex("active", { scrollIntoView: !0 });
    },
    onDropdownClose: () => {
      c?.(), setTimeout(rt.resetSelectedOption, 0);
    }
  }), on = (Xe) => {
    Io(Xe), rt.resetSelectedOption();
  }, { resolvedClassNames: js, resolvedStyles: ks } = yr({
    props: t,
    styles: o,
    classNames: n
  });
  p.useEffect(() => {
    w && rt.selectFirstOption();
  }, [w, qt]), p.useEffect(() => {
    v === null && on(""), v != null && Ht && (An?.value !== Ht.value || An?.label !== Ht.label) && on(Ht.label);
  }, [v, Ht]), p.useEffect(() => {
    !Ao && !Do && on(Me != null ? `${Me}` in be ? be[`${Me}`]?.label : ze.current[`${Me}`]?.label || "" : "");
  }, [be, Me]), p.useEffect(() => {
    Me && `${Me}` in be && (ze.current[`${Me}`] = be[`${Me}`]);
  }, [be, Me]);
  const hi = /* @__PURE__ */ l.jsx(Ee.ClearButton, {
    ...J,
    onClear: () => {
      kt(null, null), on(""), ue?.();
    }
  }), Es = Q && Me != null && !T && !E;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsxs(Ee, {
    store: rt,
    __staticSelector: "Select",
    classNames: js,
    styles: ks,
    unstyled: r,
    readOnly: E,
    size: B,
    attributes: ge,
    floatingHeight: _,
    keepMounted: je,
    onOptionSubmit: (Xe) => {
      S?.(Xe);
      const st = G && `${be[Xe].value}` == `${Me}` ? null : be[Xe], In = st ? st.value : null;
      In !== Me && kt(In, st), !Ao && on(In != null && st?.label || ""), rt.closeDropdown();
    },
    ...C,
    children: [/* @__PURE__ */ l.jsx(Ee.Target, {
      targetType: F ? "input" : "button",
      autoComplete: ve,
      withExpandedAttribute: !0,
      children: /* @__PURE__ */ l.jsx(It, {
        id: jt,
        __defaultRightSection: /* @__PURE__ */ l.jsx(Ee.Chevron, {
          size: B,
          error: re,
          unstyled: r,
          color: de
        }),
        __clearSection: hi,
        __clearable: Es,
        __clearSectionMode: fe,
        rightSection: L,
        rightSectionPointerEvents: se || "none",
        ...we,
        size: B,
        __staticSelector: "Select",
        disabled: T,
        readOnly: E || !F,
        value: qt,
        onChange: (Xe) => {
          if (P0(Xe)) {
            if (!E) {
              const st = lS(be, Xe.currentTarget.value);
              st && `${st.value}` != `${Me}` && (kt(st.value, st), !Ao && on(st.label));
            }
            return;
          }
          on(Xe.currentTarget.value), rt.openDropdown(), w && rt.selectFirstOption();
        },
        onFocus: (Xe) => {
          Te && F && rt.openDropdown(), f?.(Xe);
        },
        onBlur: (Xe) => {
          je && rt.clickSelectedOption(), rt.closeDropdown();
          const st = Me != null && (`${Me}` in be ? be[`${Me}`] : ze.current[`${Me}`]);
          on(st && st.label || ""), m?.(Xe);
        },
        onClick: (Xe) => {
          F ? rt.openDropdown() : rt.toggleDropdown(), d?.(Xe);
        },
        classNames: js,
        styles: ks,
        unstyled: r,
        pointer: !F,
        error: re,
        attributes: ge
      })
    }), /* @__PURE__ */ l.jsx(N0, {
      data: ke,
      hidden: E || T,
      filter: D,
      search: qt,
      limit: x,
      hiddenWhenEmpty: !P,
      withScrollArea: M,
      maxDropdownHeight: O,
      filterOptions: !!F && Ht?.label !== qt,
      value: Me,
      checkIconPosition: V,
      withCheckIcon: A,
      withAlignedLabels: R,
      nothingFoundMessage: P,
      unstyled: r,
      labelId: we.label ? `${jt}-label` : void 0,
      "aria-label": we.label ? void 0 : we["aria-label"],
      renderOption: ne,
      scrollAreaProps: ee
    })]
  }), /* @__PURE__ */ l.jsx(Ee.HiddenInput, {
    value: Me,
    name: $,
    form: I,
    disabled: T,
    ...W
  })] });
});
Jo.classes = {
  ...It.classes,
  ...Ee.classes
};
Jo.displayName = "@mantine/core/Select";
function hh(e) {
  if (e !== void 0)
    return typeof e == "number" ? Ae(e) : e;
}
function nC({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = gn(), i = t === void 0 ? e : t, c = o !== void 0, u = Xl({
    "--sg-spacing-x": Pt(Go(e)),
    "--sg-spacing-y": Pt(Go(i)),
    "--sg-auto-rows": r,
    ...c ? { "--sg-min-col-width": hh(o) } : { "--sg-cols": Go(n)?.toString() }
  }), f = Os(a.breakpoints).reduce((d, h) => (d[h] || (d[h] = {}), typeof e == "object" && e[h] !== void 0 && (d[h]["--sg-spacing-x"] = Pt(e[h])), typeof i == "object" && i[h] !== void 0 && (d[h]["--sg-spacing-y"] = Pt(i[h])), !c && typeof n == "object" && n[h] !== void 0 && (d[h]["--sg-cols"] = n[h]), d), {}), m = Ty(Os(f), a.breakpoints).filter((d) => Os(f[d.value]).length > 0).map((d) => ({
    query: `(min-width: ${a.breakpoints[d.value]})`,
    styles: f[d.value]
  }));
  return /* @__PURE__ */ l.jsx(Yl, {
    styles: u,
    media: m,
    selector: s
  });
}
function _i(e) {
  return typeof e == "object" && e !== null ? Os(e) : [];
}
function oC(e) {
  return e.sort((t, n) => Xs(t) - Xs(n));
}
function rC({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o }) {
  return oC(Array.from(/* @__PURE__ */ new Set([
    ..._i(e),
    ..._i(t),
    ...o !== void 0 ? [] : _i(n)
  ])));
}
function sC({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = t === void 0 ? e : t, i = o !== void 0, c = Xl({
    "--sg-spacing-x": Pt(Go(e)),
    "--sg-spacing-y": Pt(Go(a)),
    "--sg-auto-rows": r,
    ...i ? { "--sg-min-col-width": hh(o) } : { "--sg-cols": Go(n)?.toString() }
  }), u = rC({
    spacing: e,
    verticalSpacing: t,
    cols: n,
    minColWidth: o
  }), f = u.reduce((d, h) => (d[h] || (d[h] = {}), typeof e == "object" && e[h] !== void 0 && (d[h]["--sg-spacing-x"] = Pt(e[h])), typeof a == "object" && a[h] !== void 0 && (d[h]["--sg-spacing-y"] = Pt(a[h])), !i && typeof n == "object" && n[h] !== void 0 && (d[h]["--sg-cols"] = n[h]), d), {}), m = u.map((d) => ({
    query: `simple-grid (min-width: ${d})`,
    styles: f[d]
  }));
  return /* @__PURE__ */ l.jsx(Yl, {
    styles: c,
    container: m,
    selector: s
  });
}
var gh = {
  container: "m_925c2d2c",
  root: "m_2415a157"
};
const aC = {
  cols: 1,
  spacing: "md",
  type: "media"
}, Rr = ce((e) => {
  const t = X("SimpleGrid", aC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, cols: c, verticalSpacing: u, spacing: f, type: m, minColWidth: d, autoFlow: h, autoRows: g, attributes: v, ...b } = t, w = Ne({
    name: "SimpleGrid",
    classes: gh,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: v,
    vars: i
  }), j = If(), S = d !== void 0 ? h || "auto-fill" : void 0;
  return m === "container" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(sC, {
    ...t,
    selector: `.${j}`
  }), /* @__PURE__ */ l.jsx("div", {
    ...w("container"),
    children: /* @__PURE__ */ l.jsx(oe, {
      ...w("root", { className: j }),
      ...b,
      "data-auto-cols": S
    })
  })] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(nC, {
    ...t,
    selector: `.${j}`
  }), /* @__PURE__ */ l.jsx(oe, {
    ...w("root", { className: j }),
    ...b,
    "data-auto-cols": S
  })] });
});
Rr.classes = gh;
Rr.displayName = "@mantine/core/SimpleGrid";
const [iC, lC] = Qt("Table component was not found in the tree");
var fs = {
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
function cC(e, t) {
  if (!t) return;
  const n = {};
  return t.columnBorder && e.withColumnBorders && (n["data-with-column-border"] = !0), t.rowBorder && e.withRowBorders && (n["data-with-row-border"] = !0), t.striped && e.striped && (n["data-striped"] = e.striped), t.highlightOnHover && e.highlightOnHover && (n["data-hover"] = !0), t.captionSide && e.captionSide && (n["data-side"] = e.captionSide), t.stickyHeader && e.stickyHeader && (n["data-sticky"] = !0), n;
}
function Po(e, t) {
  const n = `Table${e.charAt(0).toUpperCase()}${e.slice(1)}`, o = ce((r) => {
    const s = X(n, {}, r), { classNames: a, className: i, style: c, styles: u, ...f } = s, m = lC();
    return /* @__PURE__ */ l.jsx(oe, {
      component: e,
      ...cC(m, t),
      ...m.getStyles(e, {
        className: i,
        classNames: a,
        style: c,
        styles: u,
        props: s
      }),
      ...f
    });
  });
  return o.displayName = `@mantine/core/${n}`, o.classes = fs, o;
}
const yl = Po("th", { columnBorder: !0 }), vh = Po("td", { columnBorder: !0 }), Ws = Po("tr", {
  rowBorder: !0,
  striped: !0,
  highlightOnHover: !0
}), yh = Po("thead", { stickyHeader: !0 }), bh = Po("tbody"), wh = Po("tfoot"), xh = Po("caption", { captionSide: !0 }), uC = { type: "scrollarea" }, Sh = _e((e, { minWidth: t, maxHeight: n, type: o }) => ({ scrollContainer: {
  "--table-min-width": Ae(t),
  "--table-max-height": Ae(n),
  "--table-overflow": o === "native" ? "auto" : void 0
} })), ti = ce((e) => {
  const t = X("TableScrollContainer", uC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: c, minWidth: u, maxHeight: f, type: m, scrollAreaProps: d, attributes: h, ...g } = t, v = Ne({
    name: "TableScrollContainer",
    classes: fs,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: h,
    vars: i,
    varsResolver: Sh,
    rootSelector: "scrollContainer"
  });
  return /* @__PURE__ */ l.jsx(oe, {
    component: m === "scrollarea" ? ao : "div",
    ...m === "scrollarea" ? f ? {
      offsetScrollbars: "xy",
      ...d
    } : {
      offsetScrollbars: "x",
      ...d
    } : {},
    ...v("scrollContainer"),
    ...g,
    children: /* @__PURE__ */ l.jsx("div", {
      ...v("scrollContainerInner"),
      children: c
    })
  });
});
ti.classes = fs;
ti.varsResolver = Sh;
ti.displayName = "@mantine/core/TableScrollContainer";
function Yc({ data: e }) {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    e.caption && /* @__PURE__ */ l.jsx(xh, { children: e.caption }),
    e.head && /* @__PURE__ */ l.jsx(yh, { children: /* @__PURE__ */ l.jsx(Ws, { children: e.head.map((t, n) => /* @__PURE__ */ l.jsx(yl, { children: t }, n)) }) }),
    e.body && /* @__PURE__ */ l.jsx(bh, { children: e.body.map((t, n) => /* @__PURE__ */ l.jsx(Ws, { children: t.map((o, r) => /* @__PURE__ */ l.jsx(vh, { children: o }, r)) }, n)) }),
    e.foot && /* @__PURE__ */ l.jsx(wh, { children: /* @__PURE__ */ l.jsx(Ws, { children: e.foot.map((t, n) => /* @__PURE__ */ l.jsx(yl, { children: t }, n)) }) })
  ] });
}
Yc.displayName = "@mantine/core/TableDataRenderer";
const dC = {
  withRowBorders: !0,
  verticalSpacing: 7
}, Ch = _e((e, { layout: t, captionSide: n, horizontalSpacing: o, verticalSpacing: r, borderColor: s, stripedColor: a, highlightOnHoverColor: i, striped: c, highlightOnHover: u, stickyHeaderOffset: f, stickyHeader: m }) => ({ table: {
  "--table-layout": t,
  "--table-caption-side": n,
  "--table-horizontal-spacing": Pt(o),
  "--table-vertical-spacing": Pt(r),
  "--table-border-color": s ? ot(s, e) : void 0,
  "--table-striped-color": c && a ? ot(a, e) : void 0,
  "--table-highlight-on-hover-color": u && i ? ot(i, e) : void 0,
  "--table-sticky-header-offset": m ? Ae(f) : void 0
} })), ct = ce((e) => {
  const t = X("Table", dC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, horizontalSpacing: c, verticalSpacing: u, captionSide: f, stripedColor: m, highlightOnHoverColor: d, striped: h, highlightOnHover: g, withColumnBorders: v, withRowBorders: b, withTableBorder: w, borderColor: j, layout: S, data: C, children: E, stickyHeader: T, stickyHeaderOffset: D, mod: x, tabularNums: M, attributes: O, ..._ } = t, B = Ne({
    name: "Table",
    props: t,
    className: o,
    style: r,
    classes: fs,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: O,
    rootSelector: "table",
    vars: i,
    varsResolver: Ch,
    stable: !0
  }), F = h === !0 ? "odd" : h || void 0, L = f || "bottom", V = p.useMemo(() => ({
    getStyles: B,
    stickyHeader: T,
    striped: F,
    highlightOnHover: g,
    withColumnBorders: v,
    withRowBorders: b,
    captionSide: L
  }), [
    B,
    T,
    F,
    g,
    v,
    b,
    L
  ]);
  return /* @__PURE__ */ l.jsx(iC, {
    value: V,
    children: /* @__PURE__ */ l.jsx(oe, {
      component: "table",
      mod: [{
        withTableBorder: w,
        tabularNums: M
      }, x],
      ...B("table"),
      ..._,
      children: E || !!C && /* @__PURE__ */ l.jsx(Yc, { data: C })
    })
  });
});
ct.classes = fs;
ct.varsResolver = Ch;
ct.displayName = "@mantine/core/Table";
ct.Td = vh;
ct.Th = yl;
ct.Tr = Ws;
ct.Thead = yh;
ct.Tbody = bh;
ct.Tfoot = wh;
ct.Caption = xh;
ct.ScrollContainer = ti;
ct.DataRenderer = Yc;
const [fC, Xc] = Qt("Tabs component was not found in the tree");
var ps = {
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
const Jc = ce((e) => {
  const t = X("TabsList", null, e), { children: n, className: o, grow: r, justify: s, classNames: a, styles: i, style: c, mod: u, ...f } = t, m = Xc();
  return /* @__PURE__ */ l.jsx(oe, {
    ...m.getStyles("list", {
      className: o,
      style: c,
      classNames: a,
      styles: i,
      props: t,
      variant: m.variant
    }),
    role: "tablist",
    variant: m.variant,
    mod: [{
      grow: r,
      orientation: m.orientation,
      placement: m.orientation === "vertical" && m.placement,
      inverted: m.inverted
    }, u],
    "aria-orientation": m.orientation,
    __vars: { "--tabs-justify": s },
    ...f,
    children: n
  });
});
Jc.classes = ps;
Jc.displayName = "@mantine/core/TabsList";
const Zc = ce((e) => {
  const t = X("TabsPanel", null, e), { children: n, className: o, value: r, classNames: s, styles: a, style: i, mod: c, keepMounted: u, ...f } = t, m = Kl(), d = Xc();
  p.useEffect(() => (d.setMountedPanel(r, !0), () => {
    d.setMountedPanel(r, !1);
  }), [r]);
  const h = d.value === r, g = d.keepMounted || u, v = d.keepMountedMode !== "display-none", b = g && v && m !== "test" ? /* @__PURE__ */ l.jsx(p.Activity, {
    mode: h ? "visible" : "hidden",
    children: n
  }) : g || h ? n : null;
  return /* @__PURE__ */ l.jsx(oe, {
    ...d.getStyles("panel", {
      className: o,
      classNames: s,
      styles: a,
      style: [i, h ? void 0 : { display: "none" }],
      props: t
    }),
    mod: [{ orientation: d.orientation }, c],
    role: "tabpanel",
    id: d.getPanelId(r),
    "aria-labelledby": d.getTabId(r),
    ...f,
    children: b
  });
});
Zc.classes = ps;
Zc.displayName = "@mantine/core/TabsPanel";
const Qc = ce((e) => {
  const t = X("TabsTab", null, e), { className: n, children: o, rightSection: r, leftSection: s, value: a, onClick: i, onKeyDown: c, disabled: u, color: f, style: m, classNames: d, styles: h, vars: g, mod: v, tabIndex: b, ...w } = t, j = gn(), { dir: S } = en(), C = Xc(), E = a === C.value, T = (x) => {
    C.onChange(C.allowTabDeactivation && a === C.value ? null : a), i?.(x);
  }, D = {
    classNames: d,
    styles: h,
    props: t
  };
  return /* @__PURE__ */ l.jsxs(Ft, {
    ...C.getStyles("tab", {
      className: n,
      style: m,
      variant: C.variant,
      ...D
    }),
    disabled: u,
    unstyled: C.unstyled,
    variant: C.variant,
    mod: [{
      active: E,
      disabled: u,
      orientation: C.orientation,
      inverted: C.inverted,
      placement: C.orientation === "vertical" && C.placement
    }, v],
    role: "tab",
    id: C.getTabId(a),
    "aria-selected": E,
    tabIndex: b !== void 0 ? b : E || C.value === null ? 0 : -1,
    "aria-controls": C.mountedPanels.current.has(a) ? C.getPanelId(a) : void 0,
    onClick: T,
    __vars: { "--tabs-color": f ? ot(f, j) : void 0 },
    onKeyDown: as({
      siblingSelector: '[role="tab"]',
      parentSelector: '[role="tablist"]',
      activateOnFocus: C.activateTabWithKeyboard,
      loop: C.loop,
      orientation: C.orientation || "horizontal",
      dir: S,
      onKeyDown: c
    }),
    ...w,
    children: [
      s && /* @__PURE__ */ l.jsx("span", {
        ...C.getStyles("tabSection", D),
        "data-position": "left",
        children: s
      }),
      o && /* @__PURE__ */ l.jsx("span", {
        ...C.getStyles("tabLabel", D),
        children: o
      }),
      r && /* @__PURE__ */ l.jsx("span", {
        ...C.getStyles("tabSection", D),
        "data-position": "right",
        children: r
      })
    ]
  });
});
Qc.classes = ps;
Qc.displayName = "@mantine/core/TabsTab";
const Ld = "Tabs.Tab or Tabs.Panel component was rendered with invalid value or without value", pC = {
  keepMounted: !0,
  keepMountedMode: "activity",
  orientation: "horizontal",
  loop: !0,
  activateTabWithKeyboard: !0,
  variant: "default",
  placement: "left"
}, jh = _e((e, { radius: t, color: n, autoContrast: o }) => ({ root: {
  "--tabs-radius": bt(t),
  "--tabs-color": ot(n, e),
  "--tabs-text-color": is(o, e) ? br({
    color: n,
    theme: e,
    autoContrast: o
  }) : void 0
} })), xt = ce((e) => {
  const t = X("Tabs", pC, e), { defaultValue: n, value: o, onChange: r, orientation: s, children: a, loop: i, id: c, activateTabWithKeyboard: u, allowTabDeactivation: f, variant: m, color: d, radius: h, inverted: g, placement: v, keepMounted: b, keepMountedMode: w, classNames: j, styles: S, unstyled: C, className: E, style: T, vars: D, autoContrast: x, mod: M, attributes: O, ..._ } = t, B = St(c), F = p.useRef(/* @__PURE__ */ new Set()), L = Vy(), V = p.useCallback(($, I) => {
    const z = F.current;
    I && !z.has($) ? (z.add($), L()) : !I && z.has($) && (z.delete($), L());
  }, []), [A, R] = We({
    value: o,
    defaultValue: n,
    finalValue: null,
    onChange: r
  }), P = Ne({
    name: "Tabs",
    props: t,
    classes: ps,
    className: E,
    style: T,
    classNames: j,
    styles: S,
    unstyled: C,
    attributes: O,
    vars: D,
    varsResolver: jh
  });
  return /* @__PURE__ */ l.jsx(fC, {
    value: {
      placement: v,
      value: A,
      orientation: s,
      id: B,
      loop: i,
      activateTabWithKeyboard: u,
      getTabId: Zs(`${B}-tab`, Ld),
      getPanelId: Zs(`${B}-panel`, Ld),
      onChange: R,
      allowTabDeactivation: f,
      variant: m,
      color: d,
      radius: h,
      inverted: g,
      keepMounted: b,
      keepMountedMode: w,
      unstyled: C,
      getStyles: P,
      mountedPanels: F,
      setMountedPanel: V
    },
    children: /* @__PURE__ */ l.jsx(oe, {
      id: B,
      variant: m,
      mod: [{
        orientation: s,
        inverted: s === "horizontal" && g,
        placement: s === "vertical" && v
      }, M],
      ...P("root"),
      ..._,
      children: a
    })
  });
});
xt.classes = ps;
xt.varsResolver = jh;
xt.displayName = "@mantine/core/Tabs";
xt.Tab = Qc;
xt.Panel = Zc;
xt.List = Jc;
const tt = ce((e) => {
  const t = X([
    "Input",
    "InputWrapper",
    "TextInput"
  ], null, e);
  return /* @__PURE__ */ l.jsx(It, {
    component: "input",
    ...t,
    __staticSelector: "TextInput"
  });
});
tt.classes = It.classes;
tt.displayName = "@mantine/core/TextInput";
function Kr(e, t) {
  for (const n of t) {
    if (n.value === e) return n;
    if (Array.isArray(n.children)) {
      const o = Kr(e, n.children);
      if (o) return o;
    }
  }
  return null;
}
function ia(e, t, n = []) {
  const o = Kr(e, t);
  return o ? !Array.isArray(o.children) || o.children.length === 0 ? [o.value] : (o.children.forEach((r) => {
    Array.isArray(r.children) && r.children.length > 0 ? ia(r.value, t, n) : n.push(r.value);
  }), n) : n;
}
function kh(e) {
  return e.reduce((t, n) => (Array.isArray(n.children) && n.children.length > 0 ? t.push(...kh(n.children)) : t.push(n.value), t), []);
}
function ni(e, t, n = []) {
  const o = [];
  for (const r of e) if (Array.isArray(r.children) && r.children.length > 0) {
    const s = ni(r.children, t, n);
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
function mC(e, t, n) {
  return n.length === 0 ? !1 : n.includes(e) ? !0 : ni(t, n).result.some((o) => o.value === e && o.checked);
}
const hC = Hf(mC);
function gC(e, t, n) {
  return n.length === 0 ? !1 : ni(t, n).result.some((o) => o.value === e && o.indeterminate);
}
const vC = Hf(gC);
function Eh(e, t, n, o = {}) {
  return t.forEach((r) => {
    o[r.value] = r.value in e ? e[r.value] : r.value === n, Array.isArray(r.children) && Eh(e, r.children, n, o);
  }), o;
}
function yC(e, t, n) {
  if (n) return e;
  const o = [];
  return e.forEach((r) => o.push(...ia(r, t))), Array.from(new Set(o));
}
function Rh(e) {
  const t = [];
  for (const n of e)
    t.push(n.value), Array.isArray(n.children) && n.children.length > 0 && t.push(...Rh(n.children));
  return t;
}
function Nh({ initialSelectedState: e = [], expandedState: t, initialCheckedState: n = [], checkedState: o, initialExpandedState: r = {}, selectedState: s, multiple: a = !1, onNodeCollapse: i, onNodeExpand: c, onCheckedStateChange: u, onSelectedStateChange: f, onExpandedStateChange: m, onLoadChildren: d, checkStrictly: h = !1 } = {}) {
  const [g, v] = p.useState([]), [b, w] = We({
    value: t,
    defaultValue: r,
    finalValue: {},
    onChange: m
  }), [j, S] = We({
    value: s,
    defaultValue: e,
    finalValue: [],
    onChange: f
  }), [C, E] = We({
    value: o,
    defaultValue: n,
    finalValue: [],
    onChange: u
  }), [T, D] = p.useState(null), x = p.useRef(/* @__PURE__ */ new Set()), M = p.useRef(/* @__PURE__ */ new Set()), [O, _] = p.useState([]), [B, F] = p.useState({}), L = p.useCallback((K) => {
    w(Eh(b, K, j)), E(yC(C, K, h)), v(K);
  }, [
    j,
    C,
    b,
    h
  ]), V = p.useCallback(async (K) => {
    if (d && !(x.current.has(K) || M.current.has(K))) {
      x.current.add(K), _(Array.from(x.current)), F((U) => {
        if (!(K in U)) return U;
        const Y = { ...U };
        return delete Y[K], Y;
      });
      try {
        await d(K), M.current.add(K);
      } catch (U) {
        const Y = U instanceof Error ? U : new Error(String(U));
        F((de) => ({
          ...de,
          [K]: Y
        }));
      } finally {
        x.current.delete(K), _(Array.from(x.current));
      }
    }
  }, [d]), A = p.useCallback((K) => {
    if (!d) return;
    const U = Kr(K, g);
    U && U.hasChildren && !Array.isArray(U.children) && V(K);
  }, [
    d,
    g,
    V
  ]), R = p.useCallback((K) => {
    const U = {
      ...b,
      [K]: !b[K]
    };
    U[K] ? c?.(K) : i?.(K), U[K] && A(K), w(U);
  }, [
    i,
    c,
    b,
    A
  ]), P = p.useCallback((K) => {
    b[K] !== !1 && i?.(K), w({
      ...b,
      [K]: !1
    });
  }, [i, b]), $ = p.useCallback((K) => {
    b[K] !== !0 && c?.(K), A(K), w({
      ...b,
      [K]: !0
    });
  }, [
    c,
    b,
    A
  ]), I = p.useCallback(() => {
    const K = { ...b };
    Object.keys(K).forEach((U) => {
      K[U] = !0, A(U);
    }), w(K);
  }, [b, A]), z = p.useCallback(() => {
    const K = { ...b };
    Object.keys(K).forEach((U) => {
      K[U] = !1;
    }), w(K);
  }, [b]), H = p.useCallback((K) => {
    if (!a)
      return j.includes(K) ? (D(null), []) : (D(K), [K]);
    if (j.includes(K))
      return D(null), j.filter((U) => U !== K);
    D(K), S([...j, K]);
  }, [j]), q = p.useCallback((K) => {
    D(K), S(a ? j.includes(K) ? j : [...j, K] : [K]);
  }, [j]), G = p.useCallback((K) => {
    T === K && D(null), S(j.filter((U) => U !== K));
  }, [j]), re = p.useCallback(() => {
    S([]), D(null);
  }, []), se = p.useCallback((K) => {
    if (h)
      C.includes(K) || E([...C, K]);
    else {
      const U = ia(K, g);
      E(Array.from(/* @__PURE__ */ new Set([...C, ...U])));
    }
  }, [
    g,
    C,
    h
  ]), te = p.useCallback((K) => {
    if (h) E(C.filter((U) => U !== K));
    else {
      const U = ia(K, g);
      E(C.filter((Y) => !U.includes(Y)));
    }
  }, [
    g,
    C,
    h
  ]), Q = p.useCallback(() => {
    E(h ? Rh(g) : kh(g));
  }, [g, h]), fe = p.useCallback(() => {
    E([]);
  }, []), J = p.useCallback(() => h ? C.map((K) => {
    const U = Kr(K, g);
    return {
      checked: !0,
      indeterminate: !1,
      value: K,
      hasChildren: U ? Array.isArray(U.children) && U.children.length > 0 || !!U.hasChildren : !1
    };
  }) : ni(g, C).result, [
    h,
    C,
    g
  ]), W = p.useCallback((K) => h ? C.includes(K) : hC(K, g, C), [
    h,
    C,
    g
  ]), ne = p.useCallback((K) => h ? !1 : vC(K, g, C), [
    h,
    C,
    g
  ]), ue = p.useCallback((K) => O.includes(K), [O]), ve = p.useCallback((K) => B[K] || null, [B]), ee = p.useCallback((K) => {
    M.current.delete(K), F((U) => {
      if (!(K in U)) return U;
      const Y = { ...U };
      return delete Y[K], Y;
    });
  }, []);
  return p.useMemo(() => ({
    checkStrictly: h,
    multiple: a,
    expandedState: b,
    selectedState: j,
    checkedState: C,
    anchorNode: T,
    initialize: L,
    toggleExpanded: R,
    collapse: P,
    expand: $,
    expandAllNodes: I,
    collapseAllNodes: z,
    setExpandedState: w,
    checkNode: se,
    uncheckNode: te,
    checkAllNodes: Q,
    uncheckAllNodes: fe,
    setCheckedState: E,
    toggleSelected: H,
    select: q,
    deselect: G,
    clearSelected: re,
    setSelectedState: S,
    getCheckedNodes: J,
    isNodeChecked: W,
    isNodeIndeterminate: ne,
    isNodeLoading: ue,
    getNodeLoadError: ve,
    loadNode: V,
    invalidateNode: ee
  }), [
    h,
    a,
    b,
    j,
    C,
    T,
    L,
    R,
    P,
    $,
    I,
    z,
    w,
    se,
    te,
    Q,
    fe,
    E,
    H,
    q,
    G,
    re,
    S,
    J,
    W,
    ne,
    ue,
    ve,
    V,
    ee
  ]);
}
function bC(e, t, n) {
  const o = Kr(t, e);
  if (!o || !o.children) return !1;
  function r(s) {
    for (const a of s)
      if (a.value === n || a.children && r(a.children)) return !0;
    return !1;
  }
  return r(o.children);
}
function wC(e, t, n, o) {
  const r = t.getBoundingClientRect(), s = e.clientY - r.top, a = r.height;
  return n ? o ? s < a * 0.5 ? "before" : "inside" : s < a * 0.25 ? "before" : s > a * 0.75 ? "after" : "inside" : s < a * 0.5 ? "before" : "after";
}
const xC = {
  elementProps: {},
  dragHandleProps: void 0
};
function SC({ nodeValue: e, hasChildren: t, isExpanded: n, data: o, onDragDrop: r, dragStateRef: s, allowDrop: a, withDragHandle: i }) {
  const [c, u] = p.useState(!1);
  return p.useEffect(() => {
    if (!i || !c) return;
    const v = () => u(!1);
    return window.addEventListener("mouseup", v), () => window.removeEventListener("mouseup", v);
  }, [i, c]), r ? {
    elementProps: {
      draggable: i ? c : !0,
      onDragStart: (v) => {
        if (i && !c) return;
        v.stopPropagation(), v.dataTransfer.effectAllowed = "move", v.dataTransfer.setData("text/plain", e), s.current.draggedValue = e;
        const b = v.currentTarget, w = b.closest("[role=treeitem]");
        w && w.setAttribute("data-dragging", "true"), requestAnimationFrame(() => {
          b.setAttribute("data-dragging", "true");
        });
      },
      onDragOver: (v) => {
        const b = s.current.draggedValue;
        if (!b || b === e || bC(o, b, e)) return;
        const w = v.currentTarget, j = wC(v, w, t, n);
        if (a && !a({
          draggedNode: b,
          targetNode: e,
          position: j
        })) {
          const C = s.current.currentDropTarget;
          C && C !== w && C.removeAttribute("data-drag-over"), w.removeAttribute("data-drag-over"), s.current.currentDropTarget = null;
          return;
        }
        v.preventDefault(), v.stopPropagation(), v.dataTransfer.dropEffect = "move";
        const S = s.current.currentDropTarget;
        S && S !== w && S.removeAttribute("data-drag-over"), w.setAttribute("data-drag-over", j), s.current.currentDropTarget = w;
      },
      onDragLeave: (v) => {
        const b = v.currentTarget, w = v.relatedTarget;
        w && b.contains(w) || (b.removeAttribute("data-drag-over"), s.current.currentDropTarget === b && (s.current.currentDropTarget = null));
      },
      onDrop: (v) => {
        v.preventDefault(), v.stopPropagation();
        const b = v.currentTarget, w = b.getAttribute("data-drag-over");
        b.removeAttribute("data-drag-over");
        const j = s.current.draggedValue;
        if (j && w && j !== e) {
          const S = {
            draggedNode: j,
            targetNode: e,
            position: w
          };
          (!a || a(S)) && r(S);
        }
        s.current.draggedValue = null, s.current.currentDropTarget = null;
      },
      onDragEnd: (v) => {
        const b = v.currentTarget;
        b.removeAttribute("data-dragging");
        const w = b.closest("[role=treeitem]");
        w && w.removeAttribute("data-dragging");
        const j = s.current.currentDropTarget;
        j && j.removeAttribute("data-drag-over"), s.current.draggedValue = null, s.current.currentDropTarget = null, i && u(!1);
      }
    },
    dragHandleProps: i ? { onMouseDown: () => u(!0) } : void 0
  } : xC;
}
function Od(e, t, n) {
  if (!e || !t) return [];
  const o = n.indexOf(e), r = n.indexOf(t), s = Math.min(o, r), a = Math.max(o, r);
  return n.slice(s, a + 1);
}
function CC(e, t) {
  for (let n = e; n && n !== t; ) {
    if (n.style.display === "none") return !1;
    n = n.parentElement;
  }
  return !0;
}
function eu({ node: e, getStyles: t, rootIndex: n, controller: o, expandOnClick: r, selectOnClick: s, isSubtree: a, level: i = 1, renderNode: c, flatValues: u, allowRangeSelection: f, expandOnSpace: m, checkOnSpace: d, keepMounted: h, onDragDrop: g, allowDrop: v, withDragHandle: b, dragStateRef: w, data: j }) {
  const S = p.useRef(null), C = Array.isArray(e.children) && e.children.length > 0, E = !!e.hasChildren && !C, T = C || E, D = o.isNodeLoading(e.value), x = o.getNodeLoadError(e.value), M = o.expandedState[e.value] || !1, O = (e.children || []).map((P) => /* @__PURE__ */ l.jsx(eu, {
    node: P,
    flatValues: u,
    getStyles: t,
    rootIndex: void 0,
    level: i + 1,
    controller: o,
    expandOnClick: r,
    isSubtree: !0,
    renderNode: c,
    selectOnClick: s,
    allowRangeSelection: f,
    expandOnSpace: m,
    checkOnSpace: d,
    keepMounted: h,
    onDragDrop: g,
    allowDrop: v,
    withDragHandle: b,
    dragStateRef: w,
    data: j
  }, P.value)), { elementProps: _, dragHandleProps: B } = SC({
    nodeValue: e.value,
    hasChildren: T,
    isExpanded: M,
    data: j,
    onDragDrop: g,
    dragStateRef: w,
    allowDrop: v,
    withDragHandle: b
  }), F = (P) => {
    if (P.nativeEvent.code === "ArrowRight")
      if (P.stopPropagation(), P.preventDefault(), M) {
        const $ = P.currentTarget.querySelector("[role=treeitem]");
        $?.setAttribute("data-focus-ring", "true"), $?.focus();
      } else o.expand(e.value);
    if (P.nativeEvent.code === "ArrowLeft") {
      if (P.stopPropagation(), P.preventDefault(), M && T) o.collapse(e.value);
      else if (a) {
        const $ = ar(P.currentTarget, "[role=treeitem]");
        $?.setAttribute("data-focus-ring", "true"), $?.focus();
      }
    }
    if (P.nativeEvent.code === "ArrowDown" || P.nativeEvent.code === "ArrowUp") {
      const $ = ar(P.currentTarget, "[data-tree-root]");
      if (!$) return;
      P.stopPropagation(), P.preventDefault();
      const I = Array.from($.querySelectorAll("[role=treeitem]")).filter((G) => CC(G, $)), z = I.indexOf(P.currentTarget);
      if (z === -1) return;
      const H = P.nativeEvent.code === "ArrowDown" ? z + 1 : z - 1, q = I[H];
      if (q?.setAttribute("data-focus-ring", "true"), q?.focus(), P.shiftKey) {
        const G = I[H];
        G && o.setSelectedState(Od(o.anchorNode, G.dataset.value, u));
      }
    }
    P.nativeEvent.code === "Space" && (m && (P.stopPropagation(), P.preventDefault(), o.toggleExpanded(e.value)), d && (P.stopPropagation(), P.preventDefault(), o.isNodeChecked(e.value) ? o.uncheckNode(e.value) : o.checkNode(e.value)));
  }, L = (P) => {
    P.stopPropagation(), f && P.shiftKey && o.anchorNode ? (o.setSelectedState(Od(o.anchorNode, e.value, u)), S.current?.focus()) : (r && o.toggleExpanded(e.value), s && o.select(e.value), S.current?.focus());
  }, V = o.selectedState.includes(e.value), A = {
    ...t("label"),
    onClick: L,
    "data-selected": V || void 0,
    "data-value": e.value,
    ..._
  }, R = M && D && O.length === 0;
  return /* @__PURE__ */ l.jsxs("li", {
    ...t("node", { style: { "--label-offset": `calc(var(--level-offset) * ${i - 1})` } }),
    role: "treeitem",
    "aria-selected": V,
    "data-value": e.value,
    "data-selected": V || void 0,
    "data-level": i,
    tabIndex: n === 0 ? 0 : -1,
    onKeyDown: F,
    onBlur: (P) => {
      P.currentTarget.contains(P.relatedTarget) || P.currentTarget.removeAttribute("data-focus-ring");
    },
    ref: S,
    children: [
      typeof c == "function" ? c({
        node: e,
        level: i,
        selected: V,
        isRoot: i === 1,
        tree: o,
        expanded: M,
        hasChildren: T,
        isLoading: D,
        loadError: x,
        elementProps: A,
        dragHandleProps: B
      }) : /* @__PURE__ */ l.jsx("div", {
        ...A,
        children: e.label
      }),
      R && /* @__PURE__ */ l.jsx(oe, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": i,
        children: /* @__PURE__ */ l.jsx("li", {
          ...t("node", { style: { "--label-offset": `calc(var(--level-offset) * ${i})` } }),
          children: /* @__PURE__ */ l.jsx("div", {
            ...t("label"),
            children: /* @__PURE__ */ l.jsx(Sy, {
              size: 16,
              style: { marginInlineStart: 4 }
            })
          })
        })
      }),
      h && O.length > 0 ? /* @__PURE__ */ l.jsx(p.Activity, {
        mode: M ? "visible" : "hidden",
        children: /* @__PURE__ */ l.jsx(oe, {
          component: "ul",
          role: "group",
          ...t("subtree"),
          "data-level": i,
          children: O
        })
      }) : M && O.length > 0 && /* @__PURE__ */ l.jsx(oe, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": i,
        children: O
      })
    ]
  });
}
eu.displayName = "@mantine/core/TreeNode";
var Ph = {
  root: "m_f698e191",
  subtree: "m_75f3ecf",
  node: "m_f6970eb1",
  label: "m_dc283425",
  flatLine: "m_c03b303c",
  flatLineClosing: "m_bf7448d9"
};
function Th(e) {
  return e.reduce((t, n) => (t.push(n.value), n.children && t.push(...Th(n.children)), t), []);
}
const jC = {
  expandOnClick: !0,
  allowRangeSelection: !0,
  expandOnSpace: !0
}, Mh = _e((e, { levelOffset: t }) => ({ root: { "--level-offset": Pt(t) } })), oi = ce((e) => {
  const t = X("Tree", jC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: c, expandOnClick: u, tree: f, renderNode: m, selectOnClick: d, clearSelectionOnOutsideClick: h, allowRangeSelection: g, expandOnSpace: v, levelOffset: b, checkOnSpace: w, keepMounted: j, onDragDrop: S, allowDrop: C, withDragHandle: E, withLines: T, attributes: D, ref: x, ...M } = t, O = Nh(), _ = f || O, B = p.useRef({
    draggedValue: null,
    currentDropTarget: null
  }), F = Ne({
    name: "Tree",
    classes: Ph,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: D,
    vars: i,
    varsResolver: Mh
  }), L = Lf(() => h && _.clearSelected()), V = Ie(x, L), A = p.useMemo(() => Th(c), [c]);
  p.useEffect(() => {
    _.initialize(c);
  }, [c]);
  const R = c.map((P, $) => /* @__PURE__ */ l.jsx(eu, {
    node: P,
    getStyles: F,
    rootIndex: $,
    expandOnClick: u,
    selectOnClick: d,
    controller: _,
    renderNode: m,
    flatValues: A,
    allowRangeSelection: g,
    expandOnSpace: v,
    checkOnSpace: w,
    keepMounted: j,
    onDragDrop: S,
    allowDrop: C,
    withDragHandle: E,
    dragStateRef: B,
    data: c
  }, P.value));
  return /* @__PURE__ */ l.jsx(oe, {
    component: "ul",
    ref: V,
    ...F("root"),
    ...M,
    role: "tree",
    "aria-multiselectable": _.multiple,
    "data-tree-root": !0,
    "data-with-lines": T || void 0,
    children: R
  });
});
oi.displayName = "@mantine/core/Tree";
oi.classes = Ph;
oi.varsResolver = Mh;
function $d(e) {
  return !e.includes("'") && !/[\r\n]/.test(e) ? `'${e}'` : JSON.stringify(e);
}
function Ah(e) {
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
    { id: "json", title: y("agents.jsonTitle"), hint: y("agents.jsonHint"), text: n },
    { id: "codex", title: y("agents.codexTitle"), hint: y("agents.codexHint"), text: o },
    { id: "url", title: y("agents.urlTitle"), hint: y("agents.urlHint"), text: e.mcpUrl }
  ];
}
async function Ih(e) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(e);
    return;
  }
  const t = document.createElement("textarea");
  t.value = e, t.setAttribute("readonly", ""), t.style.position = "fixed", t.style.opacity = "0", document.body.append(t), t.select();
  const n = document.execCommand("copy");
  if (t.remove(), !n) throw new Error(y("agents.copyRefused"));
}
function kC({
  host: e,
  controller: t
}) {
  Fe();
  const [n, o] = p.useState(null), [r, s] = p.useState(!1), a = p.useRef(e);
  a.current = e, p.useEffect(() => (t.current = (c) => {
    o(c), s(!0);
  }, () => {
    t.current = null;
  }), [t]);
  const i = n === null ? [] : Ah(n);
  return /* @__PURE__ */ l.jsxs(
    ut,
    {
      id: "agents-dialog",
      "data-state": r ? "open" : "closed",
      opened: r,
      onClose: () => s(!1),
      title: y("agents.dialogTitle"),
      centered: !0,
      size: "min(720px, calc(100vw - 2rem))",
      padding: "lg",
      trapFocus: !0,
      closeOnEscape: !0,
      returnFocus: !0,
      children: [
        /* @__PURE__ */ l.jsx(vo, { align: "center", justify: "between", gap: "3", mb: "md", children: /* @__PURE__ */ l.jsxs("div", { children: [
          /* @__PURE__ */ l.jsx(ie, { component: "p", size: "xs", fw: 600, mb: 4, style: { letterSpacing: "0.08em" }, children: y("agents.protocol") }),
          /* @__PURE__ */ l.jsx(Ou, { order: 2, size: "h2", m: 0, children: y("agents.dialogTitle") })
        ] }) }),
        /* @__PURE__ */ l.jsx(ie, { component: "p", size: "sm", c: "dimmed", mb: "sm", children: y("agents.introLocal") }),
        /* @__PURE__ */ l.jsx(ie, { component: "p", size: "sm", c: "dimmed", mb: "md", children: y("agents.introConfig") }),
        /* @__PURE__ */ l.jsxs("p", { id: "agents-token", hidden: n?.tokenRequired !== !0, children: [
          y("agents.tokenBeforeCommand"),
          " ",
          /* @__PURE__ */ l.jsx("code", { children: "assemblash token show" }),
          " ",
          y("agents.tokenBetweenCommands"),
          " ",
          /* @__PURE__ */ l.jsx("code", { children: "Authorization: Bearer <token>" }),
          y("agents.tokenAfterCommand")
        ] }),
        /* @__PURE__ */ l.jsx(xe, { id: "agents-blocks", gap: "md", children: i.map((c) => /* @__PURE__ */ l.jsxs(xe, { component: "section", className: "agent-block", "data-block": c.id, gap: "xs", children: [
          /* @__PURE__ */ l.jsxs(vo, { align: "center", justify: "between", gap: "md", my: "sm", children: [
            /* @__PURE__ */ l.jsx(Ou, { order: 3, size: "h4", m: 0, children: c.title }),
            /* @__PURE__ */ l.jsxs(
              le,
              {
                size: "xs",
                variant: "light",
                className: "agent-copy",
                onClick: () => {
                  Ih(c.text).then(
                    () => a.current.say(y("agents.copied", { title: c.title })),
                    (u) => a.current.say(
                      y("agents.copyError", { error: String(u) }),
                      "error"
                    )
                  );
                },
                children: [
                  /* @__PURE__ */ l.jsx("i", { className: "ph ph-copy", "aria-hidden": "true" }),
                  " ",
                  y("agents.copyButton")
                ]
              }
            )
          ] }),
          /* @__PURE__ */ l.jsx(ie, { component: "p", size: "xs", c: "dimmed", mb: "xs", children: c.hint }),
          /* @__PURE__ */ l.jsx("pre", { className: "agents-config", children: /* @__PURE__ */ l.jsx("code", { children: c.text }) })
        ] }, c.id)) }),
        /* @__PURE__ */ l.jsx(vo, { justify: "flex-end", gap: "md", mt: "lg", children: /* @__PURE__ */ l.jsx(le, { id: "agents-done", onClick: () => s(!1), children: y("common.done") }) })
      ]
    }
  );
}
function EC(e) {
  const t = document.createElement("div");
  t.dataset.island = "agents", document.body.append(t);
  const n = { current: null };
  Ke("agents", t, /* @__PURE__ */ l.jsx(kC, { host: e, controller: n }));
  async function o() {
    try {
      const s = await Nu();
      n.current?.(s);
    } catch (s) {
      const a = s instanceof vt ? s.message : String(s);
      e.say(y("agents.openError", { error: a }), "error");
      return;
    }
  }
  async function r() {
    try {
      const a = Ah(await Nu()).find((i) => i.id === "json");
      await Ih(a.text), e.say(y("agents.copied", { title: y("home.mcpConfig") }));
    } catch (s) {
      e.say(y("agents.copyError", { error: String(s) }), "error");
    }
  }
  return { open: o, copyConfig: r };
}
const Dh = [
  { id: "png", label: "PNG", detail: "export.pngDetail", icon: "ph-image" },
  { id: "svg", label: "SVG", detail: "export.svgDetail", icon: "ph-file-svg" },
  { id: "pdf", label: "PDF", detail: "export.pdfDetail", icon: "ph-file-pdf" },
  { id: "jpeg", label: "JPEG", detail: "export.jpegDetail", icon: "ph-file-jpg" },
  { id: "webp", label: "WebP", detail: "export.webpDetail", icon: "ph-file-image" }
];
function RC(e) {
  return e === "jpeg" ? "jpg" : e;
}
const Fi = 90;
function Lh(e) {
  const t = e.canvas.bleed;
  return t ? [t.top, t.right, t.bottom, t.left].some((n) => typeof n == "number" && n > 0) : !1;
}
function NC(e, t) {
  switch (e.format) {
    case "png":
    case "svg":
      return {};
    case "jpeg":
      return { format: "jpeg", quality: Math.round(e.quality) };
    case "webp":
      return { format: "webp" };
    case "pdf": {
      const n = { format: "pdf" };
      return e.pageSet && (n.pages = e.pageSet), e.print && Lh(t) && (n.print = !0), n;
    }
  }
}
function PC(e, t, n, o) {
  if (e === "svg")
    return {
      url: rv(t, Le(n)),
      filename: `${o}.svg`
    };
  const r = RC(e);
  return { url: Qi(t, o, r), filename: `${o}.${r}` };
}
const zi = [
  {
    id: "original",
    label: y("export.original"),
    detail: y("export.documentSize"),
    longEdge: null,
    icon: "ph-frame-corners"
  },
  { id: "2k", label: "2K", detail: y("export.longEdge2k"), longEdge: 2048, icon: "ph-image" },
  { id: "4k", label: "4K", detail: y("export.longEdge4k"), longEdge: 3840, icon: "ph-image-square" },
  { id: "8k", label: y("export.resolution8k"), detail: y("export.longEdge8k"), longEdge: 7680, icon: "ph-sparkle" }
];
function Ar(e, t) {
  const n = e.canvas.width, o = e.canvas.height, r = t.longEdge === null ? 1 : t.longEdge / Math.max(n, o);
  return {
    width: Math.max(1, Math.round(n * r)),
    height: Math.max(1, Math.round(o * r)),
    scale: r
  };
}
const TC = {
  exportFormatNotSupported: "refusals.exportFormatNotSupported",
  exportQualityOutOfRange: "refusals.exportQualityOutOfRange",
  lossyWebpNotSupported: "refusals.lossyWebpNotSupported",
  exportQualityNotApplicable: "refusals.exportQualityNotApplicable",
  printNeedsPdf: "refusals.printNeedsPdf",
  pagesNeedPdf: "refusals.pagesNeedPdf",
  invalidPageSelection: "refusals.invalidPageSelection",
  colorSpaceNotSupported: "refusals.colorSpaceNotSupported",
  exportEncodingFailed: "refusals.exportEncodingFailed",
  invalidPageSetName: "refusals.invalidPageSetName",
  pageSetUnreadable: "refusals.pageSetUnreadable"
};
function _d(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function co(e, t = "?") {
  return typeof e == "string" && e.length > 0 ? e : t;
}
function Oh(e) {
  const t = TC[e.code];
  if (t) return y(t);
  const n = _d(e.details);
  switch (e.code) {
    case "pageSetNotFound":
      return y("refusals.pageSetNotFound", { set: co(n.name) });
    case "pageSetMalformed":
      return y("refusals.pageSetMalformed", { set: co(n.set) });
    case "pageSetMemberMissing": {
      const r = (Array.isArray(n.missing) ? n.missing : []).map((s) => co(_d(s).name)).join(", ");
      return y("refusals.pageSetMemberMissing", { set: co(n.set), names: r || "?" });
    }
    case "pageSetLoop": {
      const o = Array.isArray(n.chain) ? n.chain.map((r) => co(r)) : [];
      return y("refusals.pageSetLoop", { set: o[0] ?? "?", chain: o.join(" → ") || "?" });
    }
    case "pageSetDuplicatePage": {
      const o = (r) => typeof r == "number" ? String(r + 1) : "?";
      return y("refusals.pageSetDuplicatePage", {
        set: co(n.set),
        project: co(n.project),
        first: o(n.first),
        second: o(n.second)
      });
    }
    default:
      return null;
  }
}
function Bi(e, t = !1) {
  return {
    textAlign: "left",
    cursor: t ? "not-allowed" : "pointer",
    ...e ? {
      backgroundColor: "var(--color-accent-soft)",
      color: "var(--color-ink)",
      borderColor: "var(--color-accent)",
      boxShadow: "inset 3px 0 var(--color-accent)"
    } : {}
  };
}
function MC(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Fd(e) {
  return e.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "assemblash-export";
}
function zd(e) {
  return e < 1024 ? y("export.bytes", { count: Ce(e) }) : e < 1024 * 1024 ? `${Ce(Math.round(e / 102.4) / 10)} KB` : `${Ce(Math.round(e / (1024 * 1024) * 10) / 10)} MB`;
}
function Vi(e) {
  return Dh.find((t) => t.id === e)?.label ?? e.toUpperCase();
}
function AC(e) {
  return e instanceof vt ? Oh(e) ?? `${e.message} (${e.code})` : y("errors.unexpected", { message: String(e) });
}
function IC({ host: e, controller: t }) {
  const [n, o] = p.useState("png"), [r, s] = p.useState("8k"), [a, i] = p.useState(Fi), [c, u] = p.useState(!1), [f, m] = p.useState(!1), [d, h] = p.useState("assemblash-export"), [g, v] = p.useState(null), [b, w] = p.useState(null), [j, S] = p.useState(!1), [C, E] = p.useState(!1), [T, D] = p.useState(null);
  Fe();
  const x = p.useRef(null), M = e.document(), O = e.pageSet(), _ = n === "svg", B = M ? Lh(M) : !1, F = n === "pdf" && f && O !== null, L = zi.find((z) => z.id === r) ?? zi[0];
  function V() {
    x.current && URL.revokeObjectURL(x.current), x.current = null, D(null), w(null), v(null);
  }
  function A() {
    const z = e.document();
    if (!z) return y("export.noProject");
    if (F && O) return y("export.pageSetSummary", { count: Ce(O.count), set: O.set });
    const H = _ ? { width: z.canvas.width, height: z.canvas.height } : Ar(z, L), q = `${Ce(H.width)} × ${Ce(H.height)}`;
    return n === "svg" ? `${q} ${y("export.svgSummary")}` : n === "png" ? `${q} ${y("export.pngSummary")}` : `${q} ${y("export.rasterSummary", { format: Vi(n) })}`;
  }
  p.useEffect(() => {
    const z = () => {
      const H = e.document(), q = e.project();
      if (!H || !q) {
        e.say(y("export.projectRequired"), "error");
        return;
      }
      V(), h(Fd(H.name ?? q)), o("png"), s("8k"), i(Fi), u(!1), m(!1), E(!0);
    };
    return t.current = z, window.addEventListener("assemblash:export-open", z), () => {
      window.removeEventListener("assemblash:export-open", z), t.current = null, x.current && URL.revokeObjectURL(x.current);
    };
  }, [t, e]);
  function R(z) {
    z !== n && (V(), o(z), z === "pdf" && s("original"));
  }
  async function P(z) {
    if (z.preventDefault(), !z.currentTarget.reportValidity()) return;
    const H = e.project(), q = e.document();
    if (!H || !q) return;
    const G = n, re = G === "svg" ? { width: q.canvas.width, height: q.canvas.height, scale: 1 } : Ar(q, L), se = Fd(d);
    h(se);
    const te = PC(G, H, q, se), Q = NC({
      format: G,
      quality: a,
      print: c,
      pageSet: F && O ? O.set : null
    }, q), fe = Vi(G);
    await e.guard(y("export.openButton"), async () => {
      V(), S(!0);
      try {
        const J = G === "svg" ? { width: re.width, height: re.height, bytes: 0, pages: void 0 } : await sv(H, se, re.scale, Q), W = await ss(te.url);
        x.current = URL.createObjectURL(W), D({ url: x.current, filename: te.filename });
        const ne = G === "svg" ? W.size : J.bytes;
        J.pages !== void 0 ? (w(y("export.readyPages", { format: fe, pages: Ce(J.pages), size: zd(ne) })), e.say(y("export.exportedPages", { pages: Ce(J.pages), format: fe }))) : (w(`${Ce(J.width)} × ${Ce(J.height)} ${y("export.ready", { format: fe, size: zd(ne) })}`), e.say(y("export.exported", { width: Ce(J.width), height: Ce(J.height), format: fe })));
      } catch (J) {
        throw v({ code: J instanceof vt ? J.code : "unexpected", text: AC(J) }), J;
      } finally {
        S(!1);
      }
    });
  }
  const $ = j ? F && O ? y("export.pageSetSummary", { count: Ce(O.count), set: O.set }) : y("export.renderingSize", {
    width: Ce(_ || !M ? M?.canvas.width ?? 0 : Ar(M, L).width),
    height: Ce(_ || !M ? M?.canvas.height ?? 0 : Ar(M, L).height)
  }) : b ?? (g ? "" : A()), I = () => {
    E(!1), V();
  };
  return /* @__PURE__ */ l.jsx(ut, { id: "export-dialog", "data-state": C ? "open" : "closed", opened: C, onClose: I, title: null, withCloseButton: !1, centered: !0, size: "lg", withinPortal: !1, keepMounted: !0, children: /* @__PURE__ */ l.jsx("div", { className: "export-mantine-root", children: /* @__PURE__ */ l.jsx("form", { id: "export-form", onSubmit: (z) => {
    P(z);
  }, children: /* @__PURE__ */ l.jsxs(xe, { gap: "md", children: [
    /* @__PURE__ */ l.jsxs(Pe, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx(ie, { size: "xs", c: "dimmed", children: y("export.eyebrow") }),
        /* @__PURE__ */ l.jsx(ie, { component: "h2", fw: 700, size: "lg", children: y("export.title") })
      ] }),
      /* @__PURE__ */ l.jsx(le, { type: "button", variant: "subtle", "aria-label": y("common.close"), onClick: I, children: "×" })
    ] }),
    /* @__PURE__ */ l.jsxs(xe, { gap: "xs", children: [
      /* @__PURE__ */ l.jsx(ie, { fw: 600, children: y("export.format") }),
      /* @__PURE__ */ l.jsx(Rr, { id: "export-formats", role: "radiogroup", "aria-label": y("export.format"), cols: { base: 2, xs: 3 }, spacing: "xs", children: Dh.map((z) => /* @__PURE__ */ l.jsx(ho, { component: "button", type: "button", "data-format": z.id, role: "radio", "aria-checked": n === z.id, withBorder: !0, p: "sm", style: Bi(n === z.id), onClick: () => R(z.id), children: /* @__PURE__ */ l.jsxs(xe, { gap: 4, children: [
        /* @__PURE__ */ l.jsxs(Pe, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${z.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx("b", { children: z.label })
        ] }),
        /* @__PURE__ */ l.jsx(ie, { size: "sm", children: y(z.detail) })
      ] }) }, z.id)) })
    ] }),
    n === "pdf" && O ? /* @__PURE__ */ l.jsxs(xe, { gap: "xs", children: [
      /* @__PURE__ */ l.jsx(ie, { fw: 600, children: y("export.pages") }),
      /* @__PURE__ */ l.jsx(Pe, { id: "export-pages", role: "radiogroup", "aria-label": y("export.pages"), grow: !0, children: [["this", y("export.pagesThis")], ["set", y("export.pagesSet", { count: Ce(O.count), set: O.set })]].map(([z, H]) => {
        const q = z === "set" === f;
        return /* @__PURE__ */ l.jsx(ho, { component: "button", type: "button", "data-pages": z, role: "radio", "aria-checked": q, withBorder: !0, p: "sm", style: Bi(q), onClick: () => {
          V(), m(z === "set");
        }, children: /* @__PURE__ */ l.jsxs(Pe, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${z === "set" ? "ph-files" : "ph-file"}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx("b", { children: H })
        ] }) }, z);
      }) })
    ] }) : null,
    /* @__PURE__ */ l.jsxs(xe, { id: "export-resolution-row", "aria-disabled": _, gap: "xs", children: [
      /* @__PURE__ */ l.jsx(ie, { fw: 600, children: y("export.resolution") }),
      /* @__PURE__ */ l.jsx(Pe, { id: "export-options", role: "radiogroup", "aria-label": y("export.resolution"), "aria-disabled": _, grow: !0, children: zi.map((z) => {
        const H = M ? Ar(M, z) : null;
        return /* @__PURE__ */ l.jsx(ho, { component: "button", type: "button", "data-resolution": z.id, disabled: _, role: "radio", "aria-checked": r === z.id && !_, withBorder: !0, p: "sm", style: Bi(r === z.id && !_, _), onClick: () => {
          s(z.id), V();
        }, children: /* @__PURE__ */ l.jsxs(xe, { gap: 4, children: [
          /* @__PURE__ */ l.jsxs(Pe, { gap: "xs", children: [
            /* @__PURE__ */ l.jsx("i", { className: `ph ${z.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ l.jsx("b", { children: z.id === "original" ? y("export.original") : z.id === "8k" ? y("export.resolution8k") : z.label })
          ] }),
          /* @__PURE__ */ l.jsx(ie, { size: "sm", children: H ? `${Ce(H.width)} × ${Ce(H.height)}` : y(z.id === "original" ? "export.documentSize" : `export.longEdge${z.id}`) })
        ] }) }, z.id);
      }) })
    ] }),
    n === "jpeg" ? /* @__PURE__ */ l.jsx(ur, { id: "export-quality", label: y("export.quality"), description: y("export.qualityHint"), value: a, min: 1, max: 100, step: 1, clampBehavior: "strict", allowDecimal: !1, required: !0, onChange: (z) => {
      V(), i(typeof z == "number" ? z : Number(z) || Fi);
    } }) : null,
    n === "pdf" && B ? /* @__PURE__ */ l.jsx(mn, { id: "export-print", label: y("export.print"), description: y("export.printHint"), checked: c, onChange: (z) => {
      V(), u(z.currentTarget.checked);
    } }) : null,
    /* @__PURE__ */ l.jsx(tt, { id: "export-name", label: y("export.fileName"), value: d, onChange: (z) => h(z.currentTarget.value), pattern: "[A-Za-z0-9_-]+", maxLength: 60, required: !0 }),
    /* @__PURE__ */ l.jsx(ie, { id: "export-summary", "aria-live": "polite", fw: 500, children: $ }),
    g ? /* @__PURE__ */ l.jsx(ie, { id: "export-error", role: "alert", c: "red", fw: 500, "data-error-code": g.code, children: g.text }) : null,
    /* @__PURE__ */ l.jsxs(Pe, { justify: "flex-end", children: [
      /* @__PURE__ */ l.jsxs(le, { id: "export-download", component: "a", href: T?.url ?? "#", download: T?.filename, hidden: !T, variant: "default", children: [
        /* @__PURE__ */ l.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
        " ",
        y("common.download")
      ] }),
      /* @__PURE__ */ l.jsx(le, { id: "export-cancel", type: "button", variant: "default", onClick: I, children: y("common.cancel") }),
      /* @__PURE__ */ l.jsxs(le, { id: "export-confirm", type: "submit", loading: j, value: "default", children: [
        /* @__PURE__ */ l.jsx("i", { className: `ph ${j ? "ph-circle-notch" : "ph-export"}`, "aria-hidden": "true" }),
        " ",
        j ? y("export.rendering") : y("export.confirm", { format: Vi(n) })
      ] })
    ] })
  ] }) }) }) });
}
function DC(e) {
  const t = MC("export-dialog-mount"), n = { current: null };
  return Ke("export", t, /* @__PURE__ */ l.jsx(IC, { host: e, controller: n })), { open: () => {
    n.current ? n.current() : queueMicrotask(() => n.current?.());
  } };
}
function Bd(e, t, n) {
  const o = n * Math.PI / 180, r = Math.sin(o), s = Math.cos(o);
  return { x: e * s - t * r, y: e * r + t * s };
}
function la(e) {
  const t = e.rotation * Math.PI / 180, n = Math.abs(Math.sin(t)), o = Math.abs(Math.cos(t)), r = e.width * o + e.height * n, s = e.width * n + e.height * o, a = e.x + e.width / 2, i = e.y + e.height / 2;
  return {
    x: a - r / 2,
    y: i - s / 2,
    width: r,
    height: s
  };
}
function tu(e) {
  if (e.length === 0) return { x: 0, y: 0, width: 0, height: 0 };
  const t = e.map(la), n = Math.min(...t.map((a) => a.x)), o = Math.min(...t.map((a) => a.y)), r = Math.max(...t.map((a) => a.x + a.width)), s = Math.max(...t.map((a) => a.y + a.height));
  return { x: n, y: o, width: r - n, height: s - o };
}
function $h(e, t) {
  const n = e.width ?? 0, o = e.height ?? 0;
  if (!(n > 0) || !(o > 0)) return { width: 300, height: 200 };
  const r = Math.min(t.width / n, t.height / o, 1);
  return {
    width: Math.max(1, Math.round(n * r)),
    height: Math.max(1, Math.round(o * r))
  };
}
function _h(e, t, n, o = !1) {
  const r = n.width / (o ? t.width : Math.max(1, t.width)), s = n.height / (o ? t.height : Math.max(1, t.height)), a = n.x + (e.x + e.width / 2 - t.x) * r, i = n.y + (e.y + e.height / 2 - t.y) * s, c = o ? e.width * r : Math.max(1, e.width * r), u = o ? e.height * s : Math.max(1, e.height * s);
  return {
    x: a - c / 2,
    y: i - u / 2,
    width: c,
    height: u
  };
}
function Hi(e) {
  const t = new DataView(new ArrayBuffer(8));
  return t.setFloat64(0, e), t.setBigUint64(0, t.getBigUint64(0) + 1n), t.getFloat64(0);
}
function LC(e, t, n, o, r, s, a = [e]) {
  if (![e.x, e.y, e.width, e.height, t, o, r].every(Number.isFinite)) return null;
  const i = n.includes("e") ? 1 : n.includes("w") ? -1 : 0, c = n.includes("s") ? 1 : n.includes("n") ? -1 : 0, u = Bd(o, r, -t), f = i * u.x * (s.centre ? 2 : 1), m = c * u.y * (s.centre ? 2 : 1);
  if (f === 0 && m === 0) return { ...e };
  if (!(e.width > 0 && e.height > 0) || a.length === 0 || a.some((x) => !Number.isFinite(x.width) || !Number.isFinite(x.height) || x.width <= 0 || x.height <= 0)) return null;
  const d = 1 + f / e.width, h = 1 + m / e.height;
  if (![d, h].every(Number.isFinite)) return null;
  const g = Math.max(...a.map((x) => Math.min(1, x.width) / x.width)), v = Math.max(...a.map((x) => Math.min(1, x.height) / x.height));
  let b, w;
  if (s.ratio) {
    const x = i && c ? Math.abs(d - 1) >= Math.abs(h - 1) ? d : h : i ? d : h;
    b = w = Math.max(x, g, v);
  } else
    b = i ? Math.max(d, g) : 1, w = c ? Math.max(h, v) : 1;
  for (let x = 0; x < 4; x += 1) {
    const M = a.some((_) => _.width * b < Math.min(1, _.width)), O = a.some((_) => _.height * w < Math.min(1, _.height));
    if (!M && !O) break;
    s.ratio ? b = w = Hi(b) : (M && (b = Hi(b)), O && (w = Hi(w)));
  }
  if (b === 1 && w === 1) return { ...e };
  const j = e.width * b, S = e.height * w, C = Bd(
    s.centre ? 0 : i * (j - e.width) / 2,
    s.centre ? 0 : c * (S - e.height) / 2,
    t
  ), E = {
    x: e.x + e.width / 2 + C.x - j / 2,
    y: e.y + e.height / 2 + C.y - S / 2,
    width: j,
    height: S
  };
  if (t === 0 && (E.x = s.centre || i === 0 ? e.x + (e.width - j) / 2 : i > 0 ? e.x : e.x + e.width - j, E.y = s.centre || c === 0 ? e.y + (e.height - S) / 2 : c > 0 ? e.y : e.y + e.height - S), !Object.values(E).every(Number.isFinite) || j <= 0 || S <= 0) return null;
  const T = E.width / e.width, D = E.height / e.height;
  return a.some((x) => {
    const M = x.width * T, O = x.height * D;
    return !Number.isFinite(M) || !Number.isFinite(O) || M < Math.min(1, x.width) || O < Math.min(1, x.height);
  }) ? null : E;
}
function OC(e, t) {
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
function $C(e, t, n) {
  const o = (e.transform.rotation ?? 0) * Math.PI / 180, r = Math.cos(o), s = Math.sin(o), a = e.transform.flipHorizontal ? -1 : 1, i = e.transform.flipVertical ? -1 : 1, c = (n.width - t.width) / 2, u = (n.height - t.height) / 2, f = n.x - t.x, m = n.y - t.y;
  if (e.type === "text" || e.type === "group") {
    const C = r * a * c - s * i * u, E = s * a * c + r * i * u, T = e.type === "group" && (a < 0 || i < 0), D = [1, 0, 0, 1, f + (T ? 0 : c) - C, m + (T ? 0 : u) - E];
    return D.every(Number.isFinite) ? D : null;
  }
  const d = n.width / t.width, h = n.height / t.height, g = r * r * d + s * s * h, v = r * s * (d - h), b = s * s * d + r * r * h, w = t.x + t.width / 2, j = t.y + t.height / 2, S = [g, v, v, b, n.x + n.width / 2 - g * w - v * j, n.y + n.height / 2 - v * w - b * j];
  return S.every(Number.isFinite) ? S : null;
}
class Fh {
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
const _C = 0.1, FC = 8, zC = [0.125, 0.1768, 0.25, 0.3536, 0.5, 0.7071, 1], BC = 2048, VC = 4096, HC = 32;
function bl(e) {
  return Number.isFinite(e) ? Math.min(FC, Math.max(_C, e)) : 1;
}
function qC(e, t, n = BC) {
  const o = Math.max(e.width, e.height), r = zC, s = Number.isFinite(t) && t > 0 ? Math.min(1, t) : 1;
  let a = r.find((i) => i >= s - 1e-9) ?? 1;
  if (Number.isFinite(o) && o > 0 && o * a > n) {
    const i = r.filter((c) => o * c <= n);
    a = i.length > 0 ? i[i.length - 1] : Math.max(1e-4, Math.floor(n / o * 1e4) / 1e4);
  }
  return a;
}
function WC(e, t) {
  return Number.isFinite(t) && t > e * 1.001;
}
function UC(e, t, n) {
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
function KC(e, t, n, o = 0, r = VC) {
  if (![e.width, e.height, t.x, t.y, t.width, t.height, n].every(Number.isFinite) || e.width <= 0 || e.height <= 0 || t.width <= 0 || t.height <= 0 || n <= 0) return null;
  let s = Math.fround(Math.min(n, HC));
  const a = Math.min(e.width, t.x + t.width) - Math.max(0, t.x), i = Math.min(e.height, t.y + t.height) - Math.max(0, t.y);
  if (a <= 0 || i <= 0) return null;
  const c = Math.max(a, i) * s;
  if (c > r - 2 && (s = Math.fround(s * ((r - 2) / c))), !(s > 0)) return null;
  const u = (v, b, w) => {
    const j = Math.floor(w * s + 1e-9);
    if (j < 1) return null;
    const S = Math.min(j, Math.max(0, Math.floor(v * s + 1e-9))), C = Math.min(j, Math.max(0, Math.ceil((v + b) * s - 1e-9)));
    if (C <= S) return null;
    const E = Math.max(0, Math.floor((r - (C - S)) / 2)), T = Math.max(0, Math.min(Math.round(o), E));
    return { from: Math.max(0, S - T), to: Math.min(j, C + T) };
  }, f = u(t.x, t.width, e.width), m = u(t.y, t.height, e.height);
  if (!f || !m) return null;
  const d = (v, b, w) => {
    const j = v / s;
    let S = (b - v) / s;
    for (let C = 0; C < 8 && j + S > w; C += 1) S *= 1 - 2 ** -52;
    return j + S > w && (S = Math.max(0, w - j) * (1 - 2 ** -40)), { start: j, length: S };
  }, h = d(f.from, f.to, e.width), g = d(m.from, m.to, e.height);
  return h.length <= 0 || g.length <= 0 ? null : {
    x: h.start,
    y: g.start,
    w: h.length,
    h: g.length,
    scale: s,
    pixels: {
      x: f.from,
      y: m.from,
      width: f.to - f.from,
      height: m.to - m.from
    }
  };
}
function GC(e, t, n, o = 0) {
  const r = Math.max(0, t.x), s = Math.max(0, t.y), a = Math.min(n.width, t.x + t.width), i = Math.min(n.height, t.y + t.height);
  return e.x <= r + o && e.y <= s + o && e.x + e.w >= a - o && e.y + e.h >= i - o;
}
function nu(e, t) {
  const n = e.width >= e.height, o = n ? e.width : e.height, r = Math.max(1, Math.round(o * t)), s = r / o;
  return {
    width: n ? r : e.width * s,
    height: n ? e.height * s : r,
    scale: s
  };
}
function zh(e, t, n, o) {
  const r = Number.isFinite(o) && o > 0 ? o : 1, s = (u) => Math.floor(u * r + 1e-6) / r, a = (u, f, m, d) => {
    const h = Math.max(0, f - m - d), g = Math.max(0, h - Math.max(0, Math.min(n, h / 2))), v = u + m;
    return { before: Math.max(0, s(v + g) - v), after: s(g) };
  }, i = a(e.left, e.width, t.left, t.right), c = a(e.top, e.height, t.top, t.bottom);
  return { left: i.before, right: i.after, top: c.before, bottom: c.after };
}
function YC(e, t, n, o) {
  const r = (s, a, i, c, u) => {
    const f = s + c;
    return { min: Math.min(f, s + a - u - i), max: f };
  };
  return {
    left: r(e.left, e.width, t.width, n.left + o.left, n.right + o.right),
    top: r(e.top, e.height, t.height, n.top + o.top, n.bottom + o.bottom)
  };
}
function XC(e) {
  if (typeof e != "string") return !1;
  const t = /^v?(\d+)\.(\d+)\.(\d+)(?![\d.])/.exec(e.trim());
  if (!t) return !1;
  const [n, o, r] = [Number(t[1]), Number(t[2]), Number(t[3])];
  return n !== 1 ? n > 1 : o !== 16 ? o > 16 : r >= 1;
}
function JC(e) {
  const t = [137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82];
  if (e.length < 24 || t.some((o, r) => e[r] !== o)) return null;
  const n = (o) => (e[o] << 24 | e[o + 1] << 16 | e[o + 2] << 8 | e[o + 3]) >>> 0;
  return { width: n(16), height: n(20) };
}
function Vd(e, t) {
  return Math.abs(e.width - t.width) <= 1 && Math.abs(e.height - t.height) <= 1;
}
const ZC = "Aa Bb 0123", zo = /* @__PURE__ */ new Map(), wl = /* @__PURE__ */ new WeakMap(), xl = /* @__PURE__ */ new WeakSet();
function QC(e) {
  let t = zo.get(e);
  if (!t && (t = ss(e).catch((n) => {
    throw zo.delete(e), n;
  }), zo.set(e, t), zo.size > 64)) {
    const n = zo.keys().next().value;
    n && zo.delete(n);
  }
  return t;
}
function Sl(e) {
  for (const t of e.querySelectorAll("img[data-font-specimen]")) {
    const n = wl.get(t);
    n && URL.revokeObjectURL(n), wl.delete(t), xl.add(t), t.removeAttribute("src");
  }
}
function ej(e, t, n) {
  const o = window.document.createElement("span");
  o.className = "font-specimen";
  const r = window.document.createElement("img");
  r.className = "font-specimen-image", r.dataset.fontSpecimen = "", r.alt = "", r.setAttribute("aria-hidden", "true");
  const s = window.document.createElement("span");
  s.className = "font-specimen-status", s.hidden = !0, o.append(r, s), e.append(o), QC(t).then((a) => {
    if (!r.isConnected || xl.has(r)) return;
    const i = URL.createObjectURL(a);
    wl.set(r, i), r.src = i, s.hidden = !0;
  }).catch(() => {
    !r.isConnected || xl.has(r) || (s.textContent = y(n), s.hidden = !1);
  });
}
function tj(e) {
  return e.find((t) => t.weight === 400 && t.style === "normal") ?? e.find((t) => t.style === "normal") ?? e[0] ?? null;
}
function Bh(e, t, n = ZC) {
  ej(e, el(t, n), "fonts.previewUnavailable");
}
function Vh(e, t) {
  return t.filter((n) => n.family === e).sort((n, o) => n.weight - o.weight);
}
let nj = 0;
function oj({ host: e, value: t, disabled: n, label: o, onCommit: r }) {
  const s = p.useMemo(() => ({ initialFamily: t, initialDisabled: n }), []);
  return p.useEffect(() => {
    s.setFamily?.(t), s.setDisabled?.(n);
  }, [s, t, n]), s.label = o, /* @__PURE__ */ l.jsx("span", { className: "font-selector", children: /* @__PURE__ */ l.jsx(Hh, { host: e, actions: s, onCommit: r }) });
}
let rj = 0;
function sj(e, t) {
  const n = e.trim().toLowerCase();
  return n ? t.families.find((o) => o.toLowerCase() === n) ?? null : null;
}
function aj({
  family: e,
  face: t,
  active: n,
  selected: o,
  id: r,
  onMouseDown: s
}) {
  const a = p.useRef(null);
  return p.useLayoutEffect(() => {
    const i = a.current;
    if (i)
      return t && Bh(i, t), () => Sl(i);
  }, [t]), /* @__PURE__ */ l.jsx("li", { ref: a, id: r, "data-family": e, className: n ? "active" : void 0, "aria-selected": o, onMouseDown: s, children: /* @__PURE__ */ l.jsxs(Ee.Option, { value: e, active: n, selected: o, children: [
    /* @__PURE__ */ l.jsx("span", { className: "font-selector-family", children: e }),
    /* @__PURE__ */ l.jsx(ie, { component: "span", size: "xs", c: "dimmed", className: "font-selector-faces", children: t ? `${t.style === "italic" ? y("fonts.styleItalic") : y("fonts.styleNormal")} ${Ce(t.weight)}` : y("fonts.facesUnknown") }),
    !t && /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", children: y("fonts.previewUnavailable") })
  ] }) });
}
function Hh({
  host: e,
  onCommit: t,
  actions: n
}) {
  Fe();
  const [o, r] = p.useState(n.initialFamily), [s, a] = p.useState(!1), [i, c] = p.useState(n.initialDisabled), [u, f] = p.useState(-1), m = p.useRef(null), d = p.useRef(""), h = p.useMemo(() => `font-selector-options-${++rj}`, []), g = Rc({
    loop: !0,
    onDropdownClose: () => f(-1)
  }), v = e.store(), b = o.trim().toLowerCase(), w = b ? v.families.filter((x) => x.toLowerCase().includes(b)) : v.families, j = p.useCallback(() => {
    g.closeDropdown(), f(-1);
  }, [g]), S = p.useCallback((x) => {
    d.current = x, r(x), a(!1), j(), m.current?.blur(), t(x);
  }, [j, t]), C = p.useCallback(() => {
    j();
    const x = m.current?.value.trim() ?? "";
    if (!x || x.toLowerCase() === d.current.toLowerCase()) return;
    const M = sj(x, e.store());
    if (!M) {
      a(!0);
      return;
    }
    d.current = M, r(M), a(!1), t(M);
  }, [j, e, t]), E = p.useCallback(() => {
    r(m.current?.value ?? ""), a(!1), f(-1), g.openDropdown();
  }, [g]), T = p.useCallback((x) => {
    m.current = x, x && (x.onfocus = () => cn.flushSync(() => E()), x.onblur = C, x.oninput = () => {
      cn.flushSync(() => {
        r(x.value), a(!1), f(-1), g.openDropdown();
      });
    }, x.onkeydown = (M) => cn.flushSync(() => D(M)));
  }, [n, C, E, D]);
  n.setFamily = (x) => {
    d.current = x, r(x), a(!1);
  }, n.setDisabled = (x) => {
    c(x), x && j();
  };
  function D(x) {
    if (x.key === "ArrowDown" || x.key === "ArrowUp") {
      x.preventDefault(), g.dropdownOpened || g.openDropdown(), w.length && f((M) => {
        const O = x.key === "ArrowDown" ? 1 : -1;
        return (M + O + w.length) % w.length;
      });
      return;
    }
    if (x.key === "Enter" && g.dropdownOpened && u >= 0) {
      const M = w[u];
      M && (x.preventDefault(), S(M));
      return;
    }
    x.key === "Escape" && g.dropdownOpened && (x.preventDefault(), x.stopPropagation(), j());
  }
  return p.useLayoutEffect(() => {
    u < 0 || document.getElementById(`${h}-${u}`)?.scrollIntoView({ block: "nearest" });
  }, [u, h]), /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs(
      Ee,
      {
        store: g,
        onOptionSubmit: S,
        position: "bottom-start",
        offset: 4,
        withinPortal: !1,
        floatingStrategy: "fixed",
        shadow: "md",
        onDismiss: () => j(),
        children: [
          /* @__PURE__ */ l.jsx(Ee.Target, { withKeyboardNavigation: !1, withAriaAttributes: !1, children: /* @__PURE__ */ l.jsx(
            tt,
            {
              ref: T,
              value: o,
              autoComplete: "off",
              disabled: i,
              role: "combobox",
              "aria-autocomplete": "list",
              "aria-label": n.label ?? y("editor.fontFamily"),
              "aria-expanded": g.dropdownOpened,
              "aria-controls": h,
              "aria-activedescendant": u >= 0 ? `${h}-${u}` : void 0,
              onChange: (x) => {
                r(x.currentTarget.value), a(!1), f(-1), g.openDropdown();
              }
            }
          ) }),
          /* @__PURE__ */ l.jsxs(
            Ee.Dropdown,
            {
              className: "font-selector-list",
              hidden: !g.dropdownOpened,
              "aria-labelledby": `${h}-heading`,
              children: [
                /* @__PURE__ */ l.jsx(ie, { component: "p", size: "xs", fw: 700, c: "dimmed", id: `${h}-heading`, className: "font-selector-heading", "data-i18n": "fonts.selectorHeading", children: y("fonts.selectorHeading") }),
                /* @__PURE__ */ l.jsxs(Ee.Options, { id: h, role: "listbox", children: [
                  w.map((x, M) => {
                    const O = Vh(x, v.faces);
                    return /* @__PURE__ */ l.jsx(
                      aj,
                      {
                        id: `${h}-${M}`,
                        family: x,
                        face: tj(O),
                        active: M === u,
                        selected: M === u,
                        onMouseDown: (_) => {
                          _.preventDefault(), S(x);
                        }
                      },
                      x
                    );
                  }),
                  w.length === 0 && /* @__PURE__ */ l.jsx(Ee.Empty, { className: "font-selector-none", children: /* @__PURE__ */ l.jsx(ie, { component: "span", size: "xs", c: "dimmed", "data-i18n": "fonts.noFamilyMatches", children: y("fonts.noFamilyMatches") }) })
                ] })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ l.jsx(ie, { component: "p", size: "xs", c: "dimmed", className: "font-selector-message", "data-i18n": "fonts.notInstalled", hidden: !s, children: y("fonts.notInstalled") })
  ] });
}
function ij(e, t) {
  const n = window.document.createElement("span");
  n.className = "font-selector";
  const o = {
    initialFamily: "",
    initialDisabled: !1
  }, r = Ke(
    `font-selector-${++nj}`,
    n,
    /* @__PURE__ */ l.jsx(Hh, { host: e, onCommit: t, actions: o })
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
const Hd = "Aa Bb 0123";
function Ir(e) {
  if (e.length <= 1) return e[0] ?? "";
  const t = ya();
  return new Intl.ListFormat(t === "pseudo" ? "en" : t, {
    style: "long",
    type: "conjunction"
  }).format(e);
}
function qd(e) {
  const t = e / 1048576;
  return t >= 10 ? `${Ce(Math.round(t))} MB` : `${Ce(Math.max(0.1, Math.round(t * 10) / 10))} MB`;
}
const Bo = /* @__PURE__ */ new Map();
function lj(e) {
  let t = Bo.get(e);
  if (!t && (t = ss(e).catch((n) => {
    throw Bo.delete(e), n;
  }), Bo.set(e, t), Bo.size > 64)) {
    const n = Bo.keys().next().value;
    n && Bo.delete(n);
  }
  return t;
}
function Wd({
  url: e,
  unavailable: t,
  generation: n
}) {
  const [o, r] = p.useState(""), [s, a] = p.useState(!1);
  return p.useEffect(() => {
    let i = !0, c = "";
    return r(""), a(!1), lj(e).then((u) => {
      i && (c = URL.createObjectURL(u), r(c));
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
    /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", hidden: !s, children: y(t) })
  ] });
}
function cj({ host: e, controller: t }) {
  const [n, o] = p.useState([]), [r, s] = p.useState([]), [a, i] = p.useState(Hd), [c, u] = p.useState(Hd), [f, m] = p.useState([]), [d, h] = p.useState(null), [g, v] = p.useState({}), [b, w] = p.useState(!1), [j, S] = p.useState(""), [C, E] = p.useState(!1), [T, D] = p.useState(0), [x, M] = p.useState(null), O = Fe(), [_, B] = p.useState(!0), F = p.useRef(n), L = p.useRef(null), V = p.useRef(null), A = p.useRef(void 0);
  F.current = n;
  const R = p.useCallback((W, ne) => {
    F.current = W, o(W), s(ne), e.fontsChanged({ families: W, faces: ne });
  }, [e]), P = p.useCallback(async () => {
    B(!0);
    const W = await av();
    R([...W.families], [...W.faces]);
  }, [R]);
  p.useLayoutEffect(() => (t.reload = P, t.focusInstall = () => L.current?.focus(), t.hasFamilies = () => F.current.length > 0, t.releaseSamples = () => {
    B(!1), D((W) => W + 1);
  }, () => {
    window.clearTimeout(A.current), t.reload = async () => {
    }, t.focusInstall = () => {
    }, t.hasFamilies = () => !1, t.releaseSamples = () => {
    };
  }), [t, P]);
  const $ = p.useRef(null), I = p.useCallback(() => ($.current ??= Sf().then((W) => (h(W), W)).catch((W) => {
    throw $.current = null, W;
  }), $.current), []);
  p.useEffect(() => {
    I().catch(() => h(null));
  }, [I]);
  const z = p.useCallback(async () => {
    try {
      const W = await I(), ne = W.packs.default ?? [], ue = W.families.filter((ve) => ne.includes(ve.family)).reduce((ve, ee) => ve + ee.bytes, 0);
      S(ne.length ? y("fonts.defaultPackDescription", { names: Ir(ne), bytes: qd(ue) }) : y("fonts.noDefaultPack")), E(!1);
    } catch (W) {
      S(W instanceof vt ? y("fonts.packDescribeErrorCode", { error: W.message, code: W.code }) : y("fonts.packDescribeError")), E(!0);
    }
  }, [I]);
  p.useEffect(() => {
    n.length || z();
  }, [n.length, z, O]), p.useEffect(() => {
    let W = !0;
    return iv().then((ne) => {
      W && v(ne);
    }).catch(() => {
      W && v({});
    }), () => {
      W = !1;
    };
  }, []);
  const H = p.useCallback(async () => {
    e.project() && await e.refresh();
  }, [e]), q = p.useCallback(async () => {
    await e.guard(y("fonts.installFonts"), async () => {
      w(!0), e.say(y("fonts.downloadingDefault"));
      try {
        const W = await Pu("default");
        await P(), await H(), e.say(y("fonts.installedFamilies", { names: Ir(W.families) }));
      } finally {
        w(!1);
      }
    });
  }, [e, H, P]), G = b || d !== null && (d.packs.default ?? []).length === 0;
  p.useEffect(() => {
    lv({
      description: j,
      error: C,
      disabled: G,
      installing: b,
      install: q
    });
  }, [j, C, G, b, q]);
  const re = (W) => {
    e.guard(y("fonts.installNamedPack", { pack: W }), async () => {
      try {
        await Pu(W), await P(), await H(), e.say(y("fonts.installedNamedPack", { pack: W }));
      } finally {
        D((ne) => ne + 1);
      }
    });
  }, se = (W) => {
    const ne = [...W ?? []];
    V.current && (V.current.value = ""), ne.length && e.guard(y("fonts.importFont"), async () => {
      m([]);
      let ue = 0;
      const ve = [];
      for (const K of ne)
        try {
          const U = await uv(K);
          ue += 1;
          const Y = [...new Set(U.imported.map((de) => de.family))];
          ve.push(Y.length ? `${K.name} → ${Ir(Y)}` : y("fonts.importedFile", { file: K.name }));
        } catch (U) {
          ve.push(U instanceof vt ? `${K.name}: ${U.message} (${U.code})` : `${K.name}: ${String(U)}`);
        }
      m(ve), await P(), ue && await H();
      const ee = ne.length - ue;
      ue ? e.say(Nt("fonts.importResult", ue, {
        refused: ee ? Nt("fonts.refusedCount", ee) : ""
      })) : e.say(y("fonts.noneImported", { refused: Nt("fonts.refusedCount", ee) }), "error");
    });
  }, te = (W) => {
    window.confirm(y("fonts.confirmRemove", { family: W })) && e.guard(y("fonts.removeAction", { family: W }), async () => {
      m([]);
      const ne = await cv(W);
      m([Nt("fonts.removedFiles", ne.removed, { family: W })]), await P(), await H(), e.say(y("fonts.removedFromStore", { family: W }));
    });
  }, Q = (W) => {
    u(W), window.clearTimeout(A.current), A.current = window.setTimeout(() => {
      const ne = W.trim();
      !ne || [...ne].some((ue) => /[\u0000-\u001f\u007f]/u.test(ue)) || i(ne);
    }, 180);
  }, fe = d ? ["text", "display", "mono", ...Object.keys(d.packs).filter((W) => !["default", "text", "display", "mono"].includes(W)).sort()] : [], J = n.length === 0;
  return /* @__PURE__ */ l.jsxs(xe, { gap: "md", "data-testid": "font-manager", children: [
    /* @__PURE__ */ l.jsx(oe, { id: "font-empty", "data-testid": "font-empty", hidden: !J, children: /* @__PURE__ */ l.jsxs(xe, { gap: "sm", children: [
      /* @__PURE__ */ l.jsx(ie, { component: "p", size: "sm", children: y("fonts.noneInstalled") }),
      /* @__PURE__ */ l.jsx(ie, { component: "p", className: "font-install-copy", size: "sm", c: "dimmed", children: y("fonts.defaultPackCopy") }),
      /* @__PURE__ */ l.jsx(
        le,
        {
          id: "install-default",
          "data-testid": "install-default",
          ref: L,
          disabled: G,
          onClick: () => {
            q();
          },
          children: /* @__PURE__ */ l.jsxs(xe, { gap: 2, children: [
            /* @__PURE__ */ l.jsx("span", { id: "install-default-label", children: b ? y("fonts.installingDefault") : y("fonts.installDefaultPack") }),
            /* @__PURE__ */ l.jsx(ie, { id: "install-default-detail", component: "span", size: "xs", c: C ? "red" : void 0, children: j })
          ] })
        }
      )
    ] }) }),
    /* @__PURE__ */ l.jsx(
      tt,
      {
        className: "font-sample-field",
        ref: (W) => {
          W && (W.oninput = () => Q(W.value));
        },
        "data-testid": "font-sample",
        label: y("fonts.customSample"),
        "aria-label": y("fonts.customSample"),
        value: c,
        maxLength: 64,
        hidden: J,
        onChange: (W) => Q(W.currentTarget.value)
      }
    ),
    /* @__PURE__ */ l.jsx("ul", { id: "font-list", "data-testid": "font-list", className: "font-list", hidden: J, children: n.map((W) => {
      const ne = r.filter((ee) => ee.family === W), ue = ne.map(
        (ee) => `${ee.style === "italic" ? y("fonts.styleItalic") : y("fonts.styleNormal")} ${Ce(ee.weight)}`
      ).join(", "), ve = ne.find((ee) => ee.weight === 400 && ee.style === "normal") ?? ne.find((ee) => ee.style === "normal") ?? ne[0];
      return /* @__PURE__ */ l.jsxs("li", { className: "font-family", "data-family": W, children: [
        /* @__PURE__ */ l.jsxs(Pe, { className: "font-family-head", justify: "space-between", align: "flex-start", gap: "sm", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsxs("div", { className: "font-family-text", children: [
            /* @__PURE__ */ l.jsx("strong", { children: W }),
            /* @__PURE__ */ l.jsx("span", { className: "font-faces", children: Nt("fonts.faceCount", ne.length, { described: ue }) })
          ] }),
          /* @__PURE__ */ l.jsx(
            le,
            {
              size: "xs",
              color: "red",
              variant: "subtle",
              className: "small danger-action",
              "data-remove-family": W,
              "data-testid": `remove-font-${W}`,
              "aria-label": y("fonts.removeFamily", { family: W }),
              onClick: () => te(W),
              children: y("fonts.removeButton")
            }
          )
        ] }),
        _ && ve ? /* @__PURE__ */ l.jsx(
          Wd,
          {
            url: el(ve, a),
            unavailable: "fonts.previewUnavailable",
            generation: T + O
          }
        ) : _ ? /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", children: y("fonts.previewUnavailable") }) : null
      ] }, W);
    }) }),
    /* @__PURE__ */ l.jsx(
      De,
      {
        id: "font-pack-section",
        "data-testid": "font-pack-section",
        className: "font-pack-section",
        hidden: fe.length === 0,
        value: x,
        onChange: M,
        keepMounted: !0,
        keepMountedMode: "display-none",
        children: /* @__PURE__ */ l.jsxs(De.Item, { value: "packs", children: [
          /* @__PURE__ */ l.jsx(De.Control, { children: y("fonts.morePacks") }),
          /* @__PURE__ */ l.jsx(De.Panel, { children: /* @__PURE__ */ l.jsx(xe, { id: "font-pack-options", "data-testid": "font-pack-options", className: "font-pack-options", gap: "sm", children: fe.map((W) => {
            const ne = d?.packs[W] ?? [], ue = ne.filter((ee) => !n.includes(ee)), ve = d?.families.filter((ee) => ue.includes(ee.family)).reduce((ee, K) => ee + K.bytes, 0) ?? 0;
            return /* @__PURE__ */ l.jsx(
              le,
              {
                "data-pack": W,
                "data-testid": `font-pack-${W}`,
                className: "font-pack-button",
                variant: "default",
                disabled: ue.length === 0,
                onClick: () => re(W),
                children: /* @__PURE__ */ l.jsxs(xe, { gap: "xs", align: "stretch", children: [
                  /* @__PURE__ */ l.jsx("strong", { children: y("fonts.namedPackTitle", { pack: W }) }),
                  /* @__PURE__ */ l.jsx(ie, { component: "span", size: "xs", c: "dimmed", children: ue.length ? y("fonts.namedPackDownload", { names: Ir(ne), bytes: qd(ve) }) : y("fonts.namedPackInstalled", { names: Ir(ne) }) }),
                  /* @__PURE__ */ l.jsx(Pe, { gap: "xs", wrap: "wrap", className: "font-pack-samples", children: ne.map((ee) => {
                    const K = r.filter((de) => de.family === ee).find((de) => de.weight === 400 && de.style === "normal") ?? r.find((de) => de.family === ee), U = g[ee], Y = K ? el(K) : U ? `/catalogue-specimens/${U.src.replace(/^\.\//u, "")}` : null;
                    return /* @__PURE__ */ l.jsxs("span", { className: "font-pack-family", children: [
                      /* @__PURE__ */ l.jsx(ie, { component: "span", size: "xs", fw: 700, className: "font-pack-family-name", children: ee }),
                      _ && Y ? /* @__PURE__ */ l.jsx(
                        Wd,
                        {
                          url: Y,
                          unavailable: K ? "fonts.previewUnavailable" : "fonts.cataloguePreviewUnavailable",
                          generation: T + O
                        }
                      ) : Y ? null : /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", children: y("fonts.cataloguePreviewUnavailable") })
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
    /* @__PURE__ */ l.jsx(
      le,
      {
        id: "import-font",
        "data-testid": "import-font",
        variant: "default",
        leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-upload-simple", "aria-hidden": "true" }),
        onClick: () => V.current?.click(),
        children: y("fonts.importFile")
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
        onChange: (W) => se(W.currentTarget.files)
      }
    ),
    /* @__PURE__ */ l.jsx("div", { id: "font-feedback", "data-testid": "font-feedback", className: "font-feedback", "aria-live": "polite", children: f.map((W, ne) => /* @__PURE__ */ l.jsx("p", { children: W }, `${ne}-${W}`)) })
  ] });
}
function uj(e, t) {
  t.replaceChildren();
  const n = {
    reload: async () => {
    },
    focusInstall: () => {
    },
    hasFamilies: () => !1,
    releaseSamples: () => {
    }
  };
  return Ke("font-manager", t, /* @__PURE__ */ l.jsx(cj, { host: e, controller: n })), {
    reload: () => n.reload(),
    focusInstall: () => n.focusInstall(),
    hasFamilies: () => n.hasFamilies(),
    releaseSamples: () => n.releaseSamples()
  };
}
class dj {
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
  async outcome(t, n) {
    let o;
    return await this.enqueue({
      label: t,
      coalesceKey: null,
      run: async () => {
        o = { status: "applied", value: await n() };
      },
      onError: (r) => {
        o = { status: "refused", error: r };
      }
    }), o;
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
      this.onActiveChange?.(this.active);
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
const qh = { size: "1080x1080", width: 1080, height: 1080, label: "common.square" }, Wh = { size: "1920x1080", width: 1920, height: 1080, label: "common.landscape" }, Uh = { size: "2480x3508", width: 2480, height: 3508, label: "home.a4" }, Kh = { size: "1200x1800", width: 1200, height: 1800, label: "home.poster" }, fj = [
  { id: "square", label: "home.instagram", preset: qh },
  { id: "slide", label: "home.slide", preset: Wh },
  { id: "a4", label: "home.a4", preset: Uh },
  { id: "poster", label: "home.poster", preset: Kh },
  { id: "custom", label: "home.custom", preset: null }
], Ud = [
  qh,
  Wh,
  { size: "1080x1350", width: 1080, height: 1350, label: "common.portrait" },
  { size: "1080x1920", width: 1080, height: 1920, label: "common.story" },
  Uh,
  Kh
];
function pj({
  host: e,
  controller: t
}) {
  const [n, o] = p.useState(!1), [r, s] = p.useState(""), [a, i] = p.useState(1080), [c, u] = p.useState(1080), [f, m] = p.useState("#ffffff"), [d, h] = p.useState("1080x1080"), [g, v] = p.useState(!1);
  Fe(), p.useEffect(() => (t.current = (w = Ud[0]) => {
    s(""), i(w?.width ?? 1080), u(w?.height ?? 1080), m("#ffffff"), h(w?.size ?? ""), o(!0);
  }, () => {
    t.current = null;
  }), [t]);
  async function b(w) {
    w.preventDefault();
    const j = r.trim(), S = Number(a), C = Number(c);
    if (!(!j || !Number.isFinite(S) || !Number.isFinite(C)) && !(S <= 0 || C <= 0 || g)) {
      v(!0);
      try {
        await e.create(j, S, C, f) && o(!1);
      } finally {
        v(!1);
      }
    }
  }
  return /* @__PURE__ */ l.jsx(
    ut,
    {
      id: "new-project-dialog",
      "data-state": n ? "open" : "closed",
      opened: n,
      onClose: () => o(!1),
      title: y("dialogs.newProjectTitle"),
      centered: !0,
      size: "lg",
      children: /* @__PURE__ */ l.jsx("form", { id: "new-project-form", onSubmit: (w) => {
        b(w);
      }, children: /* @__PURE__ */ l.jsxs(xe, { gap: "md", children: [
        /* @__PURE__ */ l.jsx(
          tt,
          {
            id: "new-project-name",
            label: y("common.name"),
            placeholder: y("dialogs.projectNamePlaceholder"),
            value: r,
            onChange: (w) => s(w.currentTarget.value),
            autoComplete: "off",
            required: !0,
            "data-autofocus": !0
          }
        ),
        /* @__PURE__ */ l.jsxs(xe, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx(ie, { fw: 600, children: y("canvas.label") }),
          /* @__PURE__ */ l.jsx(Rr, { id: "canvas-presets", cols: { base: 2, sm: 3 }, children: Ud.map((w) => /* @__PURE__ */ l.jsx(
            le,
            {
              type: "button",
              "data-size": w.size,
              variant: d === w.size ? "light" : "default",
              onClick: () => {
                i(w.width), u(w.height), h(w.size);
              },
              children: y(w.label)
            },
            w.size
          )) })
        ] }),
        /* @__PURE__ */ l.jsxs(Pe, { grow: !0, align: "start", children: [
          /* @__PURE__ */ l.jsx(
            ur,
            {
              id: "new-project-width",
              label: y("common.width"),
              value: a,
              onChange: (w) => {
                i(w), h("");
              },
              min: 1,
              allowDecimal: !1,
              required: !0
            }
          ),
          /* @__PURE__ */ l.jsx(
            ur,
            {
              id: "new-project-height",
              label: y("common.height"),
              value: c,
              onChange: (w) => {
                u(w), h("");
              },
              min: 1,
              allowDecimal: !1,
              required: !0
            }
          ),
          /* @__PURE__ */ l.jsx(
            us,
            {
              id: "new-project-background",
              label: y("common.background"),
              value: f,
              onChange: m,
              format: "hex",
              required: !0
            }
          )
        ] }),
        /* @__PURE__ */ l.jsxs(Pe, { justify: "flex-end", children: [
          /* @__PURE__ */ l.jsx(le, { id: "new-project-cancel", type: "button", variant: "default", onClick: () => o(!1), children: y("common.cancel") }),
          /* @__PURE__ */ l.jsx(le, { id: "create-project-confirm", type: "submit", loading: g, children: y("dialogs.createProject") })
        ] })
      ] }) })
    }
  );
}
function mj(e) {
  const t = document.getElementById("new-project-dialog-mount");
  if (!t) throw new Error("missing element #new-project-dialog-mount");
  const n = { current: null };
  return Ke("project-create", t, /* @__PURE__ */ l.jsx(pj, { host: e, controller: n })), { open: (o) => n.current?.(o) };
}
function hj({ controller: e }) {
  const [t, n] = p.useState(null), [o, r] = p.useState(!1);
  Fe();
  const [s, a] = p.useState(""), i = p.useRef(null), c = p.useRef(null), u = p.useRef(null), f = p.useCallback(() => {
    r(!1), n(null), a("");
  }, []), m = p.useCallback((h) => {
    h.preventDefault();
    const g = i.current;
    if (!g?.reportValidity()) return;
    const v = g.value.trim();
    if (!v) return;
    const b = t?.submit;
    f(), b?.(v);
  }, [f, t]), d = p.useCallback((h) => {
    n(h), a(""), r(!0);
  }, []);
  return e.open = d, /* @__PURE__ */ l.jsxs(
    ut,
    {
      id: "name-dialog",
      "data-state": o ? "open" : "closed",
      opened: o,
      onClose: f,
      title: t ? y(t.titleKey) : y("dialogs.nameItem"),
      centered: !0,
      size: "min(32rem, calc(100vw - 2rem))",
      padding: "lg",
      trapFocus: !0,
      closeOnEscape: !0,
      closeOnClickOutside: !1,
      returnFocus: !0,
      keepMounted: !0,
      keepMountedMode: "display-none",
      closeButtonProps: { "aria-label": y("common.close") },
      onEnterTransitionEnd: () => i.current?.focus(),
      ref: (h) => {
        h && Object.defineProperty(h, "open", {
          configurable: !0,
          get: () => o
        });
      },
      children: [
        /* @__PURE__ */ l.jsx(ie, { component: "p", size: "xs", fw: 600, mb: "xs", style: { letterSpacing: "0.08em" }, children: y("dialogs.documentSetup") }),
        /* @__PURE__ */ l.jsxs(
          "form",
          {
            ref: c,
            onSubmit: m,
            onKeyDown: (h) => {
              h.key === "Enter" && (h.preventDefault(), c.current && u.current && c.current.requestSubmit(u.current));
            },
            children: [
              /* @__PURE__ */ l.jsx(
                tt,
                {
                  id: "name-dialog-input",
                  ref: i,
                  label: /* @__PURE__ */ l.jsx("span", { id: "name-dialog-label", children: t ? y(t.labelKey) : y("common.name") }),
                  value: s,
                  onChange: (h) => a(h.currentTarget.value),
                  autoComplete: "off",
                  maxLength: 80,
                  required: !0,
                  autoFocus: !0
                }
              ),
              /* @__PURE__ */ l.jsxs(vo, { justify: "flex-end", gap: "sm", mt: "lg", children: [
                /* @__PURE__ */ l.jsx(le, { type: "button", variant: "default", onClick: f, children: y("common.cancel") }),
                /* @__PURE__ */ l.jsx(le, { id: "name-dialog-confirm", ref: u, type: "submit", children: t ? y(t.confirmKey) : y("common.save") })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function gj() {
  const e = window.document.createElement("div");
  e.dataset.island = "name-prompt", window.document.body.append(e);
  const t = {};
  Ke("name-prompt", e, /* @__PURE__ */ l.jsx(hj, { controller: t }));
  const n = t.open;
  if (!n) throw new Error("Mantine name prompt failed to mount");
  return {
    request(o, r, s, a) {
      n({ titleKey: o, labelKey: r, confirmKey: s, submit: a });
    }
  };
}
const vj = {
  chart: "generated.kindChart",
  table: "generated.kindTable",
  qr: "generated.kindQr"
}, Gh = {
  bar: "generated.typeBar",
  column: "generated.typeColumn",
  line: "generated.typeLine",
  area: "generated.typeArea",
  pie: "generated.typePie",
  donut: "generated.typeDonut",
  scatter: "generated.typeScatter"
};
function Kd(e) {
  return e === "qr" ? "data" : "csv";
}
function yj({ controller: e }) {
  Fe();
  const [t, n] = p.useState(null), [o, r] = p.useState(!1), [s, a] = p.useState("chart"), [i, c] = p.useState("csv"), [u, f] = p.useState("bar"), [m, d] = p.useState(""), [h, g] = p.useState(null), [v, b] = p.useState(""), [w, j] = p.useState(""), [S, C] = p.useState(null), [E, T] = p.useState(!1), D = p.useCallback(() => {
    r(!1), n(null), C(null), T(!1);
  }, []);
  e.open = (B) => {
    n(B), a(B.kind), c(B.mode === "replace" ? "json" : Kd(B.kind)), f("bar"), d(""), g(null), b(B.spec), j(""), C(null), T(!1), r(!0);
  };
  const x = async () => {
    if (i === "json") {
      let F;
      try {
        F = JSON.parse(v);
      } catch {
        throw new Error(y("generated.invalidJson"));
      }
      if (!F || typeof F != "object" || Array.isArray(F))
        throw new Error(y("generated.invalidJson"));
      return { spec: { ...F, kind: s } };
    }
    if (i === "data") {
      if (!w) throw new Error(y("generated.dataRequired"));
      return { spec: { kind: "qr", data: w } };
    }
    if (!h) throw new Error(y("generated.fileRequired"));
    const B = await h.text();
    return s === "chart" ? { csv: { kind: "chart", chartType: u, text: B, ...m.trim() ? { title: m.trim() } : {} } } : { csv: { kind: "table", text: B } };
  }, M = async (B) => {
    if (B.preventDefault(), !t || E) return;
    C(null);
    let F;
    try {
      F = await x();
    } catch (L) {
      C(L instanceof Error ? L.message : String(L));
      return;
    }
    T(!0);
    try {
      await t.submit(F), D();
    } catch (L) {
      T(!1), C(L instanceof Error ? L.message : String(L));
    }
  }, O = t?.mode === "replace", _ = s === "qr" ? [{ value: "data", label: y("generated.sourceData") }, { value: "json", label: y("generated.sourceJson") }] : [{ value: "csv", label: y("generated.sourceCsv") }, { value: "json", label: y("generated.sourceJson") }];
  return /* @__PURE__ */ l.jsx(
    ut,
    {
      id: "generated-dialog",
      "data-state": o ? "open" : "closed",
      opened: o,
      onClose: D,
      title: y(O ? "generated.replaceTitle" : "generated.insertTitle"),
      centered: !0,
      size: "min(36rem, calc(100vw - 2rem))",
      padding: "lg",
      trapFocus: !0,
      closeOnEscape: !0,
      closeOnClickOutside: !1,
      returnFocus: !0,
      keepMounted: !0,
      keepMountedMode: "display-none",
      closeButtonProps: { "aria-label": y("common.close") },
      children: /* @__PURE__ */ l.jsx("form", { onSubmit: (B) => {
        M(B);
      }, children: /* @__PURE__ */ l.jsxs(xe, { gap: "sm", children: [
        O ? null : /* @__PURE__ */ l.jsx(
          ko,
          {
            id: "generated-kind",
            fullWidth: !0,
            value: s,
            onChange: (B) => {
              const F = B;
              a(F), c(Kd(F)), C(null);
            },
            data: ["chart", "table", "qr"].map((B) => ({ value: B, label: y(vj[B]) }))
          }
        ),
        O ? null : /* @__PURE__ */ l.jsx(
          ko,
          {
            id: "generated-source",
            fullWidth: !0,
            size: "xs",
            value: i,
            onChange: (B) => {
              c(B), C(null);
            },
            data: _
          }
        ),
        i === "csv" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(
            Ha,
            {
              id: "generated-csv",
              label: y("generated.csvFile"),
              description: y(s === "chart" ? "generated.csvChartHint" : "generated.csvTableHint"),
              accept: ".csv,text/csv",
              value: h,
              onChange: g,
              clearable: !0
            }
          ),
          s === "chart" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
            /* @__PURE__ */ l.jsx(
              Jn,
              {
                id: "generated-chart-type",
                label: y("generated.chartType"),
                value: u,
                onChange: (B) => f(B.currentTarget.value),
                data: Cf.map((B) => ({ value: B, label: y(Gh[B]) }))
              }
            ),
            /* @__PURE__ */ l.jsx(
              tt,
              {
                id: "generated-title",
                label: y("generated.chartTitle"),
                value: m,
                onChange: (B) => d(B.currentTarget.value),
                maxLength: 200
              }
            )
          ] }) : null
        ] }) : null,
        i === "data" ? /* @__PURE__ */ l.jsx(
          tt,
          {
            id: "generated-qr-data",
            label: y("generated.qrData"),
            description: y("generated.qrDataHint"),
            value: w,
            onChange: (B) => j(B.currentTarget.value),
            autoComplete: "off"
          }
        ) : null,
        i === "json" ? /* @__PURE__ */ l.jsx(
          jo,
          {
            id: "generated-spec",
            label: y("generated.specJson"),
            description: y("generated.specJsonHint"),
            value: v,
            onChange: (B) => b(B.currentTarget.value),
            autosize: !0,
            minRows: 8,
            maxRows: 18,
            styles: { input: { fontFamily: "var(--mantine-font-family-monospace)", fontSize: "0.8rem" } }
          }
        ) : null,
        S ? /* @__PURE__ */ l.jsx(La, { id: "generated-error", color: "red", variant: "light", children: S }) : null,
        /* @__PURE__ */ l.jsxs(vo, { justify: "flex-end", gap: "sm", mt: "sm", children: [
          /* @__PURE__ */ l.jsx(le, { type: "button", variant: "default", onClick: D, children: y("common.cancel") }),
          /* @__PURE__ */ l.jsx(le, { id: "generated-confirm", type: "submit", loading: E, children: y(O ? "generated.replaceConfirm" : "generated.insertConfirm") })
        ] })
      ] }) })
    }
  );
}
function bj() {
  const e = window.document.createElement("div");
  e.dataset.island = "generated-dialog", window.document.body.append(e);
  const t = {};
  Ke("generated-dialog", e, /* @__PURE__ */ l.jsx(yj, { controller: t }));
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
function wj(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function xj({ controller: e }) {
  const { colorScheme: t, setColorScheme: n } = ab(), [o, r] = p.useState(!1), [s, a] = p.useState("settings-agents");
  Fe();
  const i = p.useRef(null), c = p.useRef(null), u = p.useRef(null);
  function f(h = "settings-agents", g) {
    a(h), g && (i.current && (i.current.checked = g.follow), c.current && (c.current.value = g.language)), r(!0);
  }
  function m() {
    r(!1);
  }
  p.useLayoutEffect(() => {
    e.current = { open: f, close: m, isOpen: () => o };
  }), p.useLayoutEffect(() => {
    const h = u.current;
    if (h)
      return Object.defineProperty(h, "open", {
        configurable: !0,
        get: () => o
      }), Object.defineProperty(h, "close", {
        configurable: !0,
        value: (g) => m()
      }), () => {
        delete h.open, delete h.close;
      };
  }, [o]), p.useEffect(() => () => {
    e.current = null;
  }, [e]);
  function d(h) {
    h.preventDefault(), h.nativeEvent.submitter?.value === "cancel" && m();
  }
  return /* @__PURE__ */ l.jsx(ut, { ref: u, id: "settings-dialog", "data-state": o ? "open" : "closed", opened: o, onClose: m, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, keepMountedMode: "display-none", children: /* @__PURE__ */ l.jsx("form", { id: "settings-form", onSubmit: d, children: /* @__PURE__ */ l.jsxs(xe, { gap: "md", children: [
    /* @__PURE__ */ l.jsxs(Pe, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx(ie, { size: "xs", c: "dimmed", children: y("settings.preferences") }),
        /* @__PURE__ */ l.jsx(ie, { component: "h2", fw: 700, children: y("settings.openButton") })
      ] }),
      /* @__PURE__ */ l.jsx(le, { id: "settings-close", type: "submit", value: "cancel", variant: "subtle", title: y("common.close"), "aria-label": y("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ l.jsxs(De, { value: s, onChange: (h) => a(h), variant: "separated", keepMounted: !0, keepMountedMode: "display-none", children: [
      /* @__PURE__ */ l.jsxs(De.Item, { id: "settings-agents", className: "settings-section", value: "settings-agents", children: [
        /* @__PURE__ */ l.jsx(De.Control, { children: /* @__PURE__ */ l.jsxs(Pe, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-robot", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(xe, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(ie, { size: "xs", c: "dimmed", children: y("settings.collaboration") }),
            /* @__PURE__ */ l.jsx(ie, { id: "settings-agents-heading", fw: 600, children: y("settings.aiAgents") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(De.Panel, { children: /* @__PURE__ */ l.jsxs(xe, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(le, { id: "agents", type: "button", leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-plugs-connected", "aria-hidden": "true" }), children: y("agents.dialogTitle") }),
          /* @__PURE__ */ l.jsx(mn, { id: "setting-follow", ref: i, defaultChecked: !0, label: y("agents.followChanges") }),
          /* @__PURE__ */ l.jsx(ie, { size: "sm", c: "dimmed", children: y("agents.followHint") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs(De.Item, { id: "settings-document", className: "settings-section", value: "settings-document", children: [
        /* @__PURE__ */ l.jsx(De.Control, { children: /* @__PURE__ */ l.jsxs(Pe, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-file", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(xe, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(ie, { size: "xs", c: "dimmed", children: y("settings.project") }),
            /* @__PURE__ */ l.jsx(ie, { id: "settings-document-heading", fw: 600, children: y("settings.projectActions") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(De.Panel, { children: /* @__PURE__ */ l.jsxs(xe, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(le, { id: "rename-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-pencil-simple", "aria-hidden": "true" }), children: y("projects.renameButton") }),
          /* @__PURE__ */ l.jsx(le, { id: "duplicate-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-copy", "aria-hidden": "true" }), children: y("projects.duplicateButton") }),
          /* @__PURE__ */ l.jsx(le, { id: "reload", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-arrows-clockwise", "aria-hidden": "true" }), children: y("projects.reloadButton") }),
          /* @__PURE__ */ l.jsx(le, { id: "delete-project", type: "button", color: "red", variant: "light", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-trash", "aria-hidden": "true" }), children: y("projects.deleteButton") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs(De.Item, { id: "settings-fonts", className: "settings-section", value: "settings-fonts", children: [
        /* @__PURE__ */ l.jsx(De.Control, { children: /* @__PURE__ */ l.jsxs(Pe, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-text-aa", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(xe, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(ie, { size: "xs", c: "dimmed", children: y("settings.workspace") }),
            /* @__PURE__ */ l.jsx(ie, { id: "settings-fonts-heading", fw: 600, children: y("toolbar.fontsButton") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(De.Panel, { children: /* @__PURE__ */ l.jsxs(xe, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(ie, { className: "hint", size: "sm", c: "dimmed", children: y("fonts.settingsHint") }),
          /* @__PURE__ */ l.jsx(le, { id: "settings-fonts-open", type: "button", variant: "default", leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-arrow-square-out", "aria-hidden": "true" }), children: y("fonts.openTools") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs(De.Item, { id: "settings-application", className: "settings-section", value: "settings-application", children: [
        /* @__PURE__ */ l.jsx(De.Control, { children: /* @__PURE__ */ l.jsxs(Pe, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-gear-six", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(xe, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(ie, { size: "xs", c: "dimmed", children: y("settings.application") }),
            /* @__PURE__ */ l.jsx(ie, { id: "settings-application-heading", fw: 600, children: y("settings.updatesControl") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(De.Panel, { children: /* @__PURE__ */ l.jsxs(xe, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(Jn, { id: "setting-language", ref: c, label: /* @__PURE__ */ l.jsx("span", { "data-i18n": "settings.languageLabel", children: y("settings.languageLabel") }), defaultValue: "en", data: [
            { value: "en", label: y("settings.languageEnglish") },
            { value: "fr", label: y("settings.languageFrench") },
            { value: "de", label: y("settings.languageGerman") }
          ] }),
          /* @__PURE__ */ l.jsx(
            At.Wrapper,
            {
              id: "setting-appearance-wrapper",
              label: y("settings.appearance"),
              labelElement: "div",
              labelProps: { id: "setting-appearance-label" },
              children: /* @__PURE__ */ l.jsx(
                ko,
                {
                  id: "setting-appearance",
                  name: "setting-appearance",
                  "aria-labelledby": "setting-appearance-label",
                  fullWidth: !0,
                  value: t === "auto" ? "system" : t,
                  onChange: (h) => {
                    h === "system" ? n("auto") : (h === "light" || h === "dark") && n(h);
                  },
                  data: [
                    { value: "system", label: y("settings.appearanceSystem") },
                    { value: "light", label: y("settings.appearanceLight") },
                    { value: "dark", label: y("settings.appearanceDark") }
                  ]
                }
              )
            }
          ),
          /* @__PURE__ */ l.jsx(mn, { id: "setting-update-check", label: y("updates.dailyCheckSetting") }),
          /* @__PURE__ */ l.jsxs(ie, { size: "sm", c: "dimmed", children: [
            y("updates.dailyCheckBeforeCommand"),
            " ",
            /* @__PURE__ */ l.jsx("code", { children: "assemblash upgrade" }),
            y("updates.dailyCheckAfterCommand")
          ] }),
          /* @__PURE__ */ l.jsx(ie, { id: "update-note", component: "p", size: "sm", c: "dimmed", hidden: !0, "aria-live": "polite" }),
          /* @__PURE__ */ l.jsxs(xe, { id: "setting-program", gap: 2, children: [
            /* @__PURE__ */ l.jsxs(ie, { size: "sm", children: [
              /* @__PURE__ */ l.jsx("span", { "data-i18n": "settings.version", children: y("settings.version") }),
              " ",
              /* @__PURE__ */ l.jsx("code", { id: "setting-version" })
            ] }),
            /* @__PURE__ */ l.jsxs(ie, { size: "sm", children: [
              /* @__PURE__ */ l.jsx("span", { "data-i18n": "settings.executable", children: y("settings.executable") }),
              " ",
              /* @__PURE__ */ l.jsx("code", { id: "setting-executable", style: { wordBreak: "break-all" } })
            ] })
          ] }),
          /* @__PURE__ */ l.jsx(le, { id: "shutdown", type: "button", color: "red", variant: "light", hidden: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-power", "aria-hidden": "true" }), children: y("app.stop") })
        ] }) })
      ] })
    ] })
  ] }) }) });
}
function Sj() {
  const e = wj("settings-dialog-mount"), t = { current: null };
  return Ke("settings", e, /* @__PURE__ */ l.jsx(xj, { controller: t })), {
    open: (n, o) => t.current?.open(n, o),
    close: () => t.current?.close(),
    isOpen: () => t.current?.isOpen() ?? !1
  };
}
function Cj(e, t) {
  const n = new Set(t), o = e.filter((a) => !n.has(a)), r = e.findIndex((a) => n.has(a)), s = r < 0 ? o.length : e.slice(0, r).filter((a) => !n.has(a)).length;
  return [...o.slice(0, s), ...t, ...o.slice(s)];
}
const dr = 64;
class jj {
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
function Yh(e) {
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
function kj(e, t) {
  const n = t.trim().toLocaleLowerCase();
  return e.filter((o) => !n || o.toLocaleLowerCase().includes(n));
}
function Ej(e, t, n = dr) {
  if (e.length === 0) return { kind: "empty" };
  const o = e.filter((r) => !t.includes(r));
  return t.length + o.length > n ? { kind: "tooMany", count: e.length, max: n } : { kind: "open", pages: [...e], toOpen: o, order: Cj(t, e) };
}
const qi = {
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
function Rj({ host: e, controller: t, boundary: n }) {
  const [o, r] = p.useState({
    projects: [],
    query: "",
    currentProject: null,
    unreadable: []
  }), [s, a] = p.useState(""), i = p.useRef(""), [c, u] = p.useState(y("projects.searchPlaceholder")), [f, m] = p.useState(!1), [d, h] = p.useState(-1), [g, v] = p.useState(t.pageSets), b = Fe(), w = p.useRef(null), j = p.useRef(!1), S = p.useRef(void 0), C = p.useRef(o);
  C.current = o, p.useEffect(() => (t.setProjects = (R) => {
    if (C.current = R, r(R), h(-1), !R.query) {
      const P = R.currentProject ? R.projects.find(($) => $.id === R.currentProject) : void 0;
      u(P?.name ?? P?.id ?? (R.projects.length ? y("projects.searchPlaceholder") : y("projects.none")));
    }
  }, t.setCurrentProject = (R) => {
    const P = C.current, $ = { ...P, currentProject: R };
    C.current = $, r($);
    const I = R ? P.projects.find((z) => z.id === R) : void 0;
    u(I?.name ?? I?.id ?? (P.projects.length ? y("projects.searchPlaceholder") : y("projects.none")));
  }, t.setPageSets = (R) => v(R), v(t.pageSets), t.focus = () => w.current?.focus(), t.setOpen = (R) => {
    m((P) => {
      const $ = R ?? !P;
      return $ && !P && (j.current = !0), $;
    }), R === !1 && h(-1);
  }, () => {
    window.clearTimeout(S.current), t.setProjects = () => {
    }, t.setCurrentProject = () => {
    }, t.setPageSets = () => {
    }, t.focus = () => {
    }, t.setOpen = () => {
    };
  }), [t]), p.useEffect(() => {
    e.openChanged?.(f), f && j.current && w.current?.focus(), j.current = !1;
  }, [f]), p.useEffect(() => {
    if (s) return;
    const R = o.currentProject ? o.projects.find((P) => P.id === o.currentProject) : void 0;
    u(R?.name ?? R?.id ?? (o.projects.length ? y("projects.searchPlaceholder") : y("projects.none")));
  }, [b]), p.useEffect(() => {
    const R = (P) => {
      (!(P.target instanceof Node) || !n.contains(P.target)) && (m(!1), h(-1));
    };
    return document.addEventListener("pointerdown", R), () => document.removeEventListener("pointerdown", R);
  }, [n]);
  function E(R) {
    m(R), R || h(-1);
  }
  function T(R) {
    const P = { ...C.current, currentProject: R.id };
    C.current = P, r(P), u(R.name ?? R.id), i.current = "", a(""), w.current && (w.current.value = ""), w.current?.blur(), E(!1), e.openProject(R.id);
  }
  function D(R) {
    i.current = R, a(R), window.clearTimeout(S.current), S.current = window.setTimeout(() => e.search(R.trim()), 150);
  }
  function x(R) {
    i.current = "", a(""), w.current && (w.current.value = ""), w.current?.blur(), E(!1), e.openPageSet(R);
  }
  const M = kj(g, s), O = o.projects.length + M.length, _ = (R) => R < o.projects.length ? `project-option-${R}` : `page-set-option-${R - o.projects.length}`;
  function B(R) {
    if (f || E(!0), O === 0) return;
    const P = R > 0 ? 0 : O - 1, $ = d < 0 ? P : Math.max(0, Math.min(O - 1, d + R));
    h($), window.requestAnimationFrame(() => {
      document.getElementById(_($))?.scrollIntoView({ block: "nearest" });
    });
  }
  const F = s.trim().toLocaleLowerCase(), L = o.unreadable.filter((R) => !F || R.id.toLocaleLowerCase().includes(F)), V = o.projects.length === 0 && M.length === 0 && L.length === 0 ? o.query ? y("projects.noMatching") : y("projects.none") : "", A = f && d >= 0 && d < O ? _(d) : void 0;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("i", { className: "ph ph-magnifying-glass", "aria-hidden": "true" }),
    /* @__PURE__ */ l.jsx(
      tt,
      {
        id: "project-search",
        "data-current-project": o.currentProject ?? "",
        ref: w,
        type: "search",
        autoComplete: "off",
        defaultValue: "",
        placeholder: c,
        "aria-label": y("projects.searchPlaceholder"),
        "aria-controls": "project-options",
        "aria-expanded": f,
        "aria-autocomplete": "list",
        "aria-activedescendant": A,
        role: "combobox",
        onChange: (R) => D(R.currentTarget.value),
        onFocus: () => E(!0),
        onKeyDown: (R) => {
          if (R.key === "ArrowDown" || R.key === "ArrowUp") {
            R.preventDefault(), B(R.key === "ArrowDown" ? 1 : -1);
            return;
          }
          if (R.key === "Escape") {
            E(!1);
            return;
          }
          if (R.key !== "Enter") return;
          const P = w.current?.value ?? i.current;
          P !== i.current && (i.current = P, a(P));
          const $ = d >= o.projects.length ? M[d - o.projects.length] : void 0;
          if ($) {
            R.preventDefault(), x($);
            return;
          }
          const I = o.projects[d], z = P.trim().toLocaleLowerCase(), q = o.projects.find(
            (G) => G.id.toLocaleLowerCase() === z || (G.name ?? G.id).toLocaleLowerCase() === z
          ) ?? I;
          q && (R.preventDefault(), T(q));
        }
      }
    ),
    /* @__PURE__ */ l.jsx(
      le,
      {
        id: "project-picker-toggle",
        className: "project-picker-toggle",
        type: "button",
        variant: "subtle",
        "aria-label": y("projects.showButton"),
        "aria-controls": "project-options",
        "aria-expanded": f,
        onClick: () => {
          const R = !f;
          R && (j.current = !0), E(R);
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
        "aria-label": y("projects.optionsLabel"),
        hidden: !f,
        children: [
          f && o.projects.map((R, P) => /* @__PURE__ */ l.jsxs(
            le,
            {
              id: `project-option-${P}`,
              className: `project-option${P === d ? " active" : ""}`,
              styles: qi,
              type: "button",
              variant: "subtle",
              title: R.name ?? R.id,
              "data-project-id": R.id,
              role: "option",
              "aria-selected": R.id === o.currentProject,
              onClick: () => T(R),
              children: [
                /* @__PURE__ */ l.jsx("strong", { children: R.name ?? R.id }),
                /* @__PURE__ */ l.jsx(
                  "span",
                  {
                    className: "project-option-count",
                    "data-i18n-count": "projects.layerCount",
                    "data-count": String(R.layers),
                    children: Nt("projects.layerCount", R.layers)
                  }
                )
              ]
            },
            R.id
          )),
          f && L.map((R) => /* @__PURE__ */ l.jsxs(
            le,
            {
              className: "project-option project-option-unreadable",
              styles: qi,
              type: "button",
              variant: "subtle",
              disabled: !0,
              title: R.reason,
              "data-unreadable-project": R.id,
              role: "option",
              "aria-disabled": "true",
              "aria-selected": !1,
              children: [
                /* @__PURE__ */ l.jsx("strong", { children: R.id }),
                /* @__PURE__ */ l.jsx("span", { className: "project-option-count", children: y("projects.unreadable") })
              ]
            },
            `unreadable:${R.id}`
          )),
          f && M.length > 0 ? /* @__PURE__ */ l.jsx("p", { className: "project-options-heading", role: "presentation", children: y("pageSets.heading") }) : null,
          f && M.map((R, P) => /* @__PURE__ */ l.jsxs(
            le,
            {
              id: `page-set-option-${P}`,
              className: `project-option page-set-option${o.projects.length + P === d ? " active" : ""}`,
              styles: qi,
              type: "button",
              variant: "subtle",
              title: y("pageSets.openLabel", { set: R }),
              "data-page-set": R,
              role: "option",
              "aria-selected": !1,
              onClick: () => x(R),
              children: [
                /* @__PURE__ */ l.jsxs("strong", { children: [
                  /* @__PURE__ */ l.jsx("i", { className: "ph ph-files", "aria-hidden": "true" }),
                  " ",
                  R
                ] }),
                /* @__PURE__ */ l.jsx("span", { className: "project-option-count", children: y("pageSets.option") })
              ]
            },
            `set:${R}`
          )),
          f && V ? /* @__PURE__ */ l.jsx("p", { className: "project-options-empty", children: V }) : null
        ]
      }
    )
  ] });
}
function Nj(e, t) {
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
  }, o = Ke(
    "project-picker",
    t,
    /* @__PURE__ */ l.jsx(
      Rj,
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
function Pj(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Gd(e) {
  return e.kind ?? "text";
}
const Tj = 384;
function Mj({ host: e, projectController: t }) {
  const [n, o] = p.useState([]), [r, s] = p.useState(() => /* @__PURE__ */ new Map()), [a, i] = p.useState([]), [c, u] = p.useState(""), [f, m] = p.useState([]), [d, h] = p.useState(!1), [g, v] = p.useState(!1);
  Fe();
  const [b, w] = p.useState(null), j = p.useRef([]), S = p.useRef(d);
  S.current = d;
  const C = p.useRef(null), E = p.useRef(null);
  function T() {
    for (const A of j.current) URL.revokeObjectURL(A);
    j.current = [];
  }
  function D() {
    const A = {};
    for (const R of n) {
      const P = r.get(R.name);
      P && (A[R.name] = P);
    }
    return A;
  }
  function x(A, R) {
    s((P) => new Map(P).set(A, R));
  }
  async function M(A, R) {
    T(), m([]);
    const P = R.previews;
    if (P && P.length === R.variants.length) {
      m(R.variants.map((I, z) => ({ variant: I, url: P[z] ?? "" })));
      return;
    }
    const $ = await Promise.all(R.variants.map(async (I) => {
      const z = await So(Qi(A, I.name));
      return j.current.push(z), { variant: I, url: z };
    }));
    m($);
  }
  async function O(A) {
    await e.guard(y("templates.downloadButton"), async () => {
      const R = e.project();
      if (!R) return;
      const P = URL.createObjectURL(await ss(Qi(R, A))), $ = document.createElement("a");
      $.href = P, $.download = `${A}.png`, $.click(), setTimeout(() => URL.revokeObjectURL(P), 1e3);
    });
  }
  async function _(A, R) {
    await e.guard(A, async () => {
      const P = e.project();
      if (!P) return;
      const $ = await fv(P, R, 1, Tj);
      await M(P, $), e.say(Nt("templates.renderedCount", $.variants.length, {
        what: A,
        version: Ce($.templateVersion)
      }));
    });
  }
  async function B(A = null) {
    const R = e.project();
    if (s(/* @__PURE__ */ new Map()), i([]), u(""), T(), m([]), !R) {
      o([]), S.current = !1, h(!1);
      return;
    }
    const P = await dv(R), $ = P.isTemplate ? P.slots : [];
    o($), S.current = $.length > 0, h($.length > 0);
    const I = /* @__PURE__ */ new Map();
    for (const z of $)
      Gd(z) === "color" && I.set(z.name, "#000000");
    if (A) {
      for (const [z, H] of A.values)
        $.some((q) => q.name === z) && I.set(z, H);
      i([...A.batch]), u(A.variantName);
    }
    s(I);
  }
  p.useLayoutEffect(() => {
    t.current = {
      projectChanged: B,
      draft: () => ({ values: new Map(r), batch: [...a], variantName: c }),
      setOpen: v,
      isVisible: () => S.current
    };
  }), p.useEffect(() => () => {
    t.current = null, T();
  }, [t]);
  async function F(A) {
    const R = A.currentTarget.files?.[0];
    A.currentTarget.value = "", R && await e.guard(y("templates.loadValues"), async () => {
      if (R.name.toLowerCase().endsWith(".csv")) {
        const I = e.project();
        if (!I) return;
        const z = await pv(I, await R.text());
        i(z), e.say(Nt("templates.loadedVariants", z.length, { file: R.name }));
        return;
      }
      const P = JSON.parse(await R.text());
      if (!Array.isArray(P)) throw new Error(y("templates.expectedArray"));
      const $ = [];
      for (const I of P) {
        const z = I;
        if (typeof z.name != "string") throw new Error(y("templates.missingName"));
        const H = {};
        for (const [q, G] of Object.entries(z.values ?? {})) H[q] = String(G);
        $.push({ name: z.name, values: H });
      }
      i($), e.say(Nt("templates.loadedVariants", $.length, { file: R.name }));
    });
  }
  async function L(A) {
    const R = A.currentTarget.files?.[0];
    A.currentTarget.value = "";
    const P = b;
    w(null), !(!R || !P) && await e.guard(y("templates.importImage"), async () => {
      const $ = e.project();
      if (!$) return;
      const I = await Vl($, R);
      x(P, I.asset.id), await e.refresh(), s((z) => new Map(z)), e.say(y("templates.importedImage", { file: R.name, slot: P }));
    });
  }
  const V = e.document()?.assets ?? [];
  return /* @__PURE__ */ l.jsxs(xe, { component: "section", id: "templates", className: g ? "templates open" : "templates", hidden: !d, gap: "md", "aria-label": y("templates.drawerLabel"), children: [
    /* @__PURE__ */ l.jsxs(Pe, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx(ie, { size: "xs", c: "dimmed", children: y("templates.workspace") }),
        /* @__PURE__ */ l.jsx(ie, { component: "h2", fw: 700, children: y("templates.buildVariants") })
      ] }),
      /* @__PURE__ */ l.jsx(le, { id: "templates-close", type: "button", variant: "subtle", title: y("templates.close"), "aria-label": y("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 18rem), 1fr))", gap: "var(--mantine-spacing-md)" }, children: [
      /* @__PURE__ */ l.jsxs(xe, { gap: "sm", children: [
        /* @__PURE__ */ l.jsx(ie, { component: "h3", fw: 600, children: y("templates.fillSlots") }),
        /* @__PURE__ */ l.jsx(xe, { id: "slot-form", gap: "sm", children: n.map((A) => {
          const R = Gd(A), P = r.get(A.name) ?? (R === "color" ? "#000000" : "");
          return /* @__PURE__ */ l.jsxs(xe, { gap: 4, "data-slot": A.name, children: [
            R === "image" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
              /* @__PURE__ */ l.jsx(Jo, { label: `${A.name}${A.required ? " *" : ""}`, title: A.description ?? void 0, "data-slot": A.name, value: r.get(A.name) ?? "", onChange: ($) => x(A.name, $ ?? ""), data: [{ value: "", label: y(V.length ? "templates.leaveAsIs" : "templates.noImages") }, ...V.map(($) => ({ value: $.id, label: $.path }))] }),
              /* @__PURE__ */ l.jsx(le, { type: "button", size: "xs", variant: "default", onClick: () => {
                w(A.name), C.current?.click();
              }, children: y("templates.importButton") })
            ] }) : R === "color" ? /* @__PURE__ */ l.jsx(tt, { type: "color", label: `${A.name}${A.required ? " *" : ""}`, title: A.description ?? void 0, "data-slot": A.name, value: P, onChange: ($) => x(A.name, $.currentTarget.value) }) : /* @__PURE__ */ l.jsx(tt, { label: `${A.name}${A.required ? " *" : ""}`, title: A.description ?? void 0, "data-slot": A.name, value: P, onChange: ($) => x(A.name, $.currentTarget.value) }),
            A.description && /* @__PURE__ */ l.jsx(ie, { size: "xs", c: "dimmed", children: A.description })
          ] }, A.name);
        }) }),
        /* @__PURE__ */ l.jsx("input", { ref: C, id: "slot-image-file", type: "file", accept: "image/*,.svg", hidden: !0, onChange: (A) => {
          L(A);
        } }),
        /* @__PURE__ */ l.jsxs(Pe, { align: "end", wrap: "wrap", children: [
          /* @__PURE__ */ l.jsx(le, { id: "preview-variant", type: "button", onClick: () => {
            _(y("templates.preview"), [{ name: "preview", values: D() }]);
          }, children: y("templates.preview") }),
          /* @__PURE__ */ l.jsx(tt, { id: "variant-name", label: y("templates.variantName"), value: c, onChange: (A) => u(A.currentTarget.value) }),
          /* @__PURE__ */ l.jsx(le, { id: "add-variant", type: "button", variant: "default", onClick: () => {
            const A = c.trim();
            if (!A) {
              e.say(y("templates.variantNameRequired"), "error");
              return;
            }
            i((R) => [...R, { name: A, values: D() }]), u(""), e.say(y("templates.addedToBatch", { name: A }));
          }, children: y("templates.addToBatch") })
        ] })
      ] }),
      /* @__PURE__ */ l.jsxs(xe, { gap: "sm", children: [
        /* @__PURE__ */ l.jsx(ie, { component: "h3", fw: 600, children: y("templates.batch") }),
        /* @__PURE__ */ l.jsx(xe, { component: "ol", id: "variant-rows", gap: "xs", m: 0, p: 0, children: a.map((A, R) => /* @__PURE__ */ l.jsx(ho, { component: "li", withBorder: !0, p: "xs", children: /* @__PURE__ */ l.jsxs(Pe, { justify: "space-between", align: "flex-start", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsxs(xe, { gap: 2, style: { minWidth: 0 }, children: [
            /* @__PURE__ */ l.jsx(ie, { fw: 600, children: A.name }),
            /* @__PURE__ */ l.jsx(ie, { size: "xs", c: "dimmed", children: Object.entries(A.values).map(([P, $]) => `${P}=${$}`).join("  ") })
          ] }),
          /* @__PURE__ */ l.jsx(le, { type: "button", size: "xs", variant: "subtle", onClick: () => i((P) => P.filter(($, I) => I !== R)), children: y("templates.removeButton") })
        ] }) }, `${R}-${A.name}`)) }),
        /* @__PURE__ */ l.jsx("input", { ref: E, id: "values-file", type: "file", accept: "application/json,.json,text/csv,.csv", hidden: !0, onChange: (A) => {
          F(A);
        } }),
        /* @__PURE__ */ l.jsxs(Pe, { wrap: "wrap", children: [
          /* @__PURE__ */ l.jsx(le, { id: "load-values", type: "button", variant: "default", onClick: () => E.current?.click(), children: y("templates.loadJson") }),
          /* @__PURE__ */ l.jsx(le, { id: "render-batch", type: "button", disabled: !a.length, onClick: () => {
            _(y("templates.renderBatch"), a);
          }, children: a.length ? Nt("templates.renderVariants", a.length) : y("templates.renderBatch") }),
          /* @__PURE__ */ l.jsx(le, { id: "clear-batch", type: "button", variant: "default", disabled: !a.length, onClick: () => i([]), children: y("templates.clear") })
        ] })
      ] }),
      /* @__PURE__ */ l.jsxs(xe, { gap: "sm", children: [
        /* @__PURE__ */ l.jsx(ie, { component: "h3", fw: 600, children: y("templates.renderedVariants") }),
        /* @__PURE__ */ l.jsx("div", { id: "gallery", style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(12rem, 1fr))", gap: "var(--mantine-spacing-sm)" }, children: f.map(({ variant: A, url: R }) => /* @__PURE__ */ l.jsxs(ho, { component: "figure", withBorder: !0, p: "sm", m: 0, children: [
          /* @__PURE__ */ l.jsx("img", { src: R, alt: y("templates.variantAlt", { name: A.name }), decoding: "async", style: { display: "block", width: "100%", height: "auto" } }),
          /* @__PURE__ */ l.jsxs(xe, { component: "figcaption", gap: 4, mt: "sm", children: [
            /* @__PURE__ */ l.jsx(ie, { component: "strong", children: A.name }),
            /* @__PURE__ */ l.jsx(ie, { size: "xs", children: y("templates.bytesSize", { width: Ce(A.width), height: Ce(A.height), bytes: Ce(A.bytes) }) }),
            /* @__PURE__ */ l.jsx(ie, { component: "code", size: "xs", title: A.hash, children: A.hash.replace(/^sha256:/, "").slice(0, 12) }),
            /* @__PURE__ */ l.jsx(le, { type: "button", variant: "default", size: "xs", onClick: () => {
              O(A.name);
            }, children: y("templates.downloadButton") })
          ] })
        ] }, `${A.name}-${A.hash}`)) })
      ] })
    ] })
  ] });
}
function Aj(e) {
  const t = Pj("templates-mantine-mount"), n = { current: null };
  return Ke("templates", t, /* @__PURE__ */ l.jsx(Mj, { host: e, projectController: n })), {
    projectChanged: async (o) => {
      await n.current?.projectChanged(o);
    },
    draft: () => n.current?.draft() ?? { values: /* @__PURE__ */ new Map(), batch: [], variantName: "" },
    setOpen: (o) => n.current?.setOpen(o),
    isVisible: () => n.current?.isVisible() ?? !1
  };
}
function Yd(e, t) {
  return !!(e?.group && t?.group && e.group.set === t.group.set);
}
const Wi = "application/x-assemblash-tab";
function Ij({ host: e, bind: t }) {
  Fe();
  const [n, o] = p.useState([]), [r, s] = p.useState(null), a = p.useRef(null), i = p.useRef(null);
  p.useEffect(() => {
    t(o);
  }, [t]), p.useEffect(() => {
    const g = a.current;
    g && (a.current = null, i.current?.querySelector(`[data-tab-id="${CSS.escape(g)}"]`)?.focus());
  }, [n]);
  const c = n.find((g) => g.active)?.id ?? null;
  if (p.useEffect(() => {
    c !== null && i.current?.querySelector(`[data-tab-id="${CSS.escape(c)}"]`)?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [c, n.length]), n.length === 0) return null;
  const u = n.some((g) => g.active), f = (g) => {
    const v = n[(g + n.length) % n.length];
    v && i.current?.querySelector(`[data-tab-id="${CSS.escape(v.id)}"]`)?.focus();
  }, m = (g, v, b) => {
    const w = g.key === "ArrowLeft" ? -1 : g.key === "ArrowRight" ? 1 : 0;
    if ((w !== 0 || ["Home", "End", "Delete"].includes(g.key)) && g.stopPropagation(), w !== 0 && g.altKey && g.shiftKey) {
      g.preventDefault(), a.current = b.id, e.move(b.id, v + w);
      return;
    }
    w !== 0 ? (g.preventDefault(), f(v + w)) : g.key === "Home" || g.key === "End" ? (g.preventDefault(), f(g.key === "Home" ? 0 : n.length - 1)) : g.key === "Delete" && (g.preventDefault(), e.close(b.id));
  }, d = (g, v) => {
    g.button === 1 && (g.preventDefault(), e.close(v));
  }, h = (g, v) => {
    const b = g.currentTarget.getBoundingClientRect();
    return g.clientX > b.left + b.width / 2 ? v + 1 : v;
  };
  return /* @__PURE__ */ l.jsx(
    "div",
    {
      ref: i,
      className: "project-tabs",
      role: "tablist",
      "aria-label": y("tabs.label"),
      title: y("tabs.reorderHint"),
      onDragLeave: (g) => {
        g.currentTarget.contains(g.relatedTarget) || s(null);
      },
      children: n.map((g, v) => {
        const b = g.group, w = !!b && !Yd(n[v - 1], g), j = !!b && !Yd(g, n[v + 1]), S = b ? y("tabs.page", { page: b.page, count: b.count, set: b.set }) : "", C = [g.name, S, g.changed ? y("tabs.changed") : ""].filter(Boolean).join(" — ");
        return /* @__PURE__ */ l.jsxs(
          "div",
          {
            className: "project-tab",
            "data-active": g.active || void 0,
            "data-changed": g.changed || void 0,
            "data-page-set": b?.set,
            "data-page-number": b?.page,
            "data-group-start": w || void 0,
            "data-group-end": j || void 0,
            "data-drop": r === v ? "before" : r === v + 1 && v === n.length - 1 ? "after" : void 0,
            draggable: !0,
            onDragStart: (E) => {
              E.dataTransfer.setData(Wi, g.id), E.dataTransfer.effectAllowed = "move";
            },
            onDragOver: (E) => {
              E.dataTransfer.types.includes(Wi) && (E.preventDefault(), E.dataTransfer.dropEffect = "move", s(h(E, v)));
            },
            onDrop: (E) => {
              const T = E.dataTransfer.getData(Wi);
              if (s(null), !T) return;
              E.preventDefault();
              const D = n.findIndex((M) => M.id === T);
              let x = h(E, v);
              D >= 0 && D < x && (x -= 1), e.move(T, x);
            },
            onDragEnd: () => s(null),
            children: [
              w && b ? /* @__PURE__ */ l.jsxs("span", { className: "project-tab-group-label", "data-group-label": b.set, title: y("tabs.groupLabel", { set: b.set }), children: [
                /* @__PURE__ */ l.jsx("i", { className: "ph ph-files", "aria-hidden": "true" }),
                b.set
              ] }) : null,
              /* @__PURE__ */ l.jsxs(
                Ft,
                {
                  className: "project-tab-button",
                  role: "tab",
                  id: `project-tab-${g.id}`,
                  "data-tab-id": g.id,
                  "aria-selected": g.active,
                  tabIndex: g.active || !u && v === 0 ? 0 : -1,
                  title: C,
                  onClick: () => e.activate(g.id),
                  onAuxClick: (E) => d(E, g.id),
                  onMouseDown: (E) => {
                    E.button === 1 && E.preventDefault();
                  },
                  onKeyDown: (E) => m(E, v, g),
                  children: [
                    b ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
                      /* @__PURE__ */ l.jsx("span", { className: "project-tab-page", "data-tab-page": b.page, "aria-hidden": "true", children: b.page }),
                      /* @__PURE__ */ l.jsx("span", { className: "project-tab-thumb", "aria-hidden": "true", children: g.thumbnail ? /* @__PURE__ */ l.jsx("img", { src: g.thumbnail, alt: "", "data-tab-thumbnail": g.id, draggable: !1 }) : null })
                    ] }) : null,
                    /* @__PURE__ */ l.jsx("span", { className: "project-tab-name", children: g.name }),
                    S ? /* @__PURE__ */ l.jsx("span", { className: "sr-only", children: `, ${S}` }) : null,
                    g.changed ? /* @__PURE__ */ l.jsx("span", { className: "project-tab-marker", "data-tab-marker": g.id, role: "img", "aria-label": y("tabs.changed") }) : null
                  ]
                }
              ),
              /* @__PURE__ */ l.jsx(
                va,
                {
                  size: "sm",
                  className: "project-tab-close",
                  "data-tab-close": g.id,
                  tabIndex: -1,
                  "aria-label": y("tabs.close", { name: g.name }),
                  title: y("tabs.close", { name: g.name }),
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
function Dj(e, t) {
  let n = [], o = null;
  const r = (s) => {
    o = s, s(n);
  };
  return Ke("project-tabs", t, /* @__PURE__ */ l.jsx(Ij, { host: e, bind: r })), {
    setTabs(s) {
      n = s, o?.(s);
    }
  };
}
const Kn = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" });
function ca(e) {
  return e.name ?? (e.type === "text" ? e.text : e.type) ?? e.type;
}
function Lj(e) {
  return e.type === "shape" ? { rect: "ph-square", ellipse: "ph-circle", line: "ph-line-segment", path: "ph-bezier-curve" }[jf(e) ?? ""] ?? "ph-shapes" : { text: "ph-text-t", image: "ph-image", svg: "ph-pen-nib", group: "ph-stack" }[e.type] ?? "ph-square";
}
function Oj({ layer: e, offset: t, source: n }) {
  const o = p.useRef(null), r = p.useRef(n);
  r.current = n;
  const s = n && mv(e) ? hv(e, n, t) : null, [a, i] = p.useState(!1), [c, u] = p.useState(() => s ? Tu(s) : null);
  return p.useEffect(() => {
    if (!o.current || typeof IntersectionObserver > "u") return;
    const f = new IntersectionObserver((m) => i(m.some((d) => d.isIntersecting)));
    return f.observe(o.current), () => f.disconnect();
  }, []), p.useEffect(() => {
    if (!s) {
      u(null);
      return;
    }
    const f = Tu(s);
    if (f) {
      u(f);
      return;
    }
    if (!a) return;
    const m = n.project;
    return gv(m, s, () => {
      const d = r.current;
      return d && d.project === m ? vv(e, d, t) : null;
    }, u);
  }, [s, a]), /* @__PURE__ */ l.jsxs(oe, { ref: o, className: "layer-icon", "data-thumbnail": c ? "" : void 0, children: [
    Kn(Lj(e)),
    c ? /* @__PURE__ */ l.jsx("img", { className: "layer-thumb", src: c, alt: "", draggable: !1 }) : null
  ] });
}
function Is({ name: e, label: t }) {
  return /* @__PURE__ */ l.jsx("span", { className: "layer-mark", role: "img", title: y(t), "aria-label": y(t), children: Kn(e) });
}
function $j({ layer: e, finish: t }) {
  const n = p.useRef(null), o = p.useRef(!1);
  p.useEffect(() => {
    n.current?.focus(), n.current?.select();
  }, []);
  const r = (s) => {
    o.current || (o.current = !0, t(s ? n.current?.value.trim() ?? "" : null));
  };
  return /* @__PURE__ */ l.jsx(
    tt,
    {
      ref: n,
      size: "xs",
      autoFocus: !0,
      defaultValue: ca(e),
      classNames: { input: "layer-rename" },
      "aria-label": y("layers.renameHint"),
      onClick: (s) => s.stopPropagation(),
      onBlur: () => r(!0),
      onKeyDown: (s) => {
        s.stopPropagation(), (s.key === "Enter" || s.key === "Escape") && (s.preventDefault(), r(s.key === "Enter"));
      }
    }
  );
}
function _j({ layer: e, depth: t, parent: n, offset: o, inheritedGuard: r, snapshot: s, commands: a, elementProps: i, renaming: c, startRename: u, finishRename: f, expanded: m, hasChildren: d, toggleExpanded: h }) {
  const [g, v] = p.useState(!1), [b, w] = p.useState(!1), j = p.useRef(null);
  p.useEffect(() => () => {
    j.current && clearTimeout(j.current.timer);
  }, []);
  const S = s.selectedIds.includes(e.id), C = !r && Vr(e), E = r || !!Ys(e), T = !r && !e.protected && !e.readOnly, D = (M, O) => {
    S || a.select(e.id, !1), a.contextMenu?.(e.id, M, O);
  }, x = () => {
    j.current && clearTimeout(j.current.timer);
  };
  return /* @__PURE__ */ l.jsx(
    oe,
    {
      ...i,
      className: `${i.className} layer${S ? " selected" : ""}${E ? " guarded" : ""}${e.visible === !1 ? " hidden-layer" : ""}${g ? " dragging" : ""}${b ? " drop-target" : ""}`,
      "data-id": e.id,
      "data-type": e.type,
      "data-parent": n ?? "",
      style: { ...i.style, "--layer-depth": t },
      draggable: C,
      onClick: (M) => {
        if (j.current?.fired) {
          j.current = null;
          return;
        }
        i.onClick(M), a.select(e.id, M.shiftKey || M.ctrlKey || M.metaKey);
      },
      onContextMenu: (M) => {
        M.preventDefault(), D(M.clientX, M.clientY);
      },
      onPointerDown: (M) => {
        if (M.pointerType !== "touch" || !a.contextMenu) return;
        x();
        const O = M.clientX, _ = M.clientY;
        j.current = { x: O, y: _, fired: !1, timer: setTimeout(() => {
          j.current && (j.current.fired = !0), D(O, _);
        }, 450) };
      },
      onPointerMove: (M) => {
        j.current && Math.hypot(M.clientX - j.current.x, M.clientY - j.current.y) > 8 && x();
      },
      onPointerUp: x,
      onPointerCancel: x,
      onDragStart: (M) => {
        M.dataTransfer.setData("text/plain", e.id), v(!0);
      },
      onDragEnd: () => {
        v(!1), w(!1);
      },
      onDragOver: (M) => {
        M.preventDefault(), w(!0);
      },
      onDragLeave: () => w(!1),
      onDrop: (M) => {
        M.preventDefault(), w(!1);
        const O = M.dataTransfer.getData("text/plain");
        if (!O || O === e.id || !s.document) return;
        const _ = Ge($e(s.document)), B = n ? _.find((V) => V.layer.id === n)?.layer : null, F = B?.type === "group" ? B.children ?? [] : $e(s.document), L = Math.max(0, F.findIndex((V) => V.id === e.id) + 1);
        a.reorder(O, e.id, e.type === "group" ? { at: "in", parent: e.id } : n ? { at: "in", parent: n, index: L } : { at: "root", index: L });
      },
      children: /* @__PURE__ */ l.jsxs(Pe, { gap: 6, wrap: "nowrap", children: [
        d ? /* @__PURE__ */ l.jsx(
          Hn,
          {
            className: "layer-control layer-caret",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-layer-toggle": e.id,
            title: y(m ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-label": y(m ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-expanded": m,
            onClick: (M) => {
              M.stopPropagation(), h();
            },
            children: Kn(m ? "ph-caret-down" : "ph-caret-right")
          }
        ) : /* @__PURE__ */ l.jsx("span", { className: "layer-caret", "aria-hidden": "true" }),
        /* @__PURE__ */ l.jsx(Oj, { layer: e, offset: o, source: s.thumbnails ?? null }),
        /* @__PURE__ */ l.jsx(oe, { style: { flex: 1, minWidth: 0 }, children: c ? /* @__PURE__ */ l.jsx($j, { layer: e, finish: (M) => {
          f(), M !== null && M !== (e.name ?? "") && a.rename(e.id, M);
        } }) : /* @__PURE__ */ l.jsx(
          ie,
          {
            component: "span",
            className: "name",
            size: "sm",
            truncate: !0,
            title: Ys(e) ?? y("layers.renameHint"),
            onDoubleClick: (M) => {
              M.stopPropagation(), C && u();
            },
            children: ca(e)
          }
        ) }),
        /* @__PURE__ */ l.jsx("span", { className: "layer-slot", children: T ? /* @__PURE__ */ l.jsx(
          Hn,
          {
            className: "layer-control layer-lock",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-on": e.locked ? "" : void 0,
            title: y(e.locked ? "layers.unlock" : "layers.lock"),
            "aria-label": y(e.locked ? "layers.unlock" : "layers.lock"),
            "aria-pressed": !!e.locked,
            onClick: (M) => {
              M.stopPropagation(), a.toggleLocked(e.id);
            },
            children: Kn(e.locked ? "ph-lock" : "ph-lock-open")
          }
        ) : e.protected ? /* @__PURE__ */ l.jsx(Is, { name: "ph-shield-check", label: "layers.protectedMark" }) : e.readOnly ? /* @__PURE__ */ l.jsx(Is, { name: "ph-shield", label: "layers.readOnlyMark" }) : e.locked ? /* @__PURE__ */ l.jsx(Is, { name: "ph-lock", label: "layers.lockedMark" }) : null }),
        /* @__PURE__ */ l.jsx("span", { className: "layer-slot", children: C ? /* @__PURE__ */ l.jsx(
          Hn,
          {
            className: "layer-control layer-eye",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-on": e.visible === !1 ? "" : void 0,
            title: y(e.visible === !1 ? "layers.show" : "layers.hide"),
            "aria-label": y(e.visible === !1 ? "layers.show" : "layers.hide"),
            onClick: (M) => {
              M.stopPropagation(), a.toggleVisibility(e.id);
            },
            children: Kn(e.visible === !1 ? "ph-eye-slash" : "ph-eye")
          }
        ) : e.visible === !1 ? /* @__PURE__ */ l.jsx(Is, { name: "ph-eye-slash", label: "layers.hiddenMark" }) : null })
      ] })
    }
  );
}
function Fj({ snapshot: e, commands: t }) {
  Fe();
  const [n, o] = p.useState(null), [r, s] = p.useState({}), a = e.document ? $e(e.document) : [], i = p.useMemo(() => {
    const m = e.query.trim().toLowerCase(), d = (v) => ca(v).toLowerCase().includes(m) || v.type === "group" && (v.children ?? []).some(d), h = (v, b) => {
      const w = v.transform;
      return b && !w.rotation && !w.flipHorizontal && !w.flipVertical ? { x: b.x + w.x, y: b.y + w.y } : null;
    }, g = (v, b, w, j) => [...v].reverse().filter((S) => !m || d(S)).map((S) => ({
      value: S.id,
      label: ca(S),
      layer: S,
      parent: b,
      guarded: w,
      offset: j,
      ...S.type === "group" ? { children: g(S.children ?? [], S.id, w || !Vr(S), h(S, j)) } : {}
    }));
    return g(e.document ? $e(e.document) : [], null, !1, { x: 0, y: 0 });
  }, [e.document, e.query]), c = p.useMemo(() => {
    const m = /* @__PURE__ */ new Map(), d = (h) => {
      for (const g of h)
        m.set(g.value, g), g.children && d(g.children);
    };
    return d(i), m;
  }, [i]), u = p.useMemo(() => Object.fromEntries([...c.keys()].map((m) => [m, r[m] ?? !0])), [c, r]), f = Nh({
    multiple: !0,
    selectedState: [...e.selectedIds],
    expandedState: u,
    onExpandedStateChange: s,
    onSelectedStateChange(m) {
      if (m.length) {
        t.select(m[0], !1);
        for (const d of m.slice(1)) t.select(d, !0);
      }
    }
  });
  return i.length ? /* @__PURE__ */ l.jsx(
    oi,
    {
      id: "layers",
      "aria-label": y("layers.tab"),
      data: i,
      tree: f,
      m: 0,
      p: 0,
      expandOnClick: !1,
      expandOnSpace: !1,
      selectOnClick: !1,
      allowRangeSelection: !1,
      onKeyDown: (m) => {
        const d = m.target;
        if (d.getAttribute("role") !== "treeitem" && !d.classList.contains("layer")) return;
        const h = c.get(d.dataset.value ?? "");
        if (h && (m.key === "F2" && (m.preventDefault(), m.stopPropagation(), !h.guarded && Vr(h.layer) && o(h.value)), (m.key === "Enter" || m.key === " ") && (m.preventDefault(), m.stopPropagation(), t.select(h.value, m.shiftKey || m.ctrlKey || m.metaKey)), m.key === "F10" && m.shiftKey)) {
          m.preventDefault(), m.stopPropagation(), e.selectedIds.includes(h.value) || t.select(h.value, !1);
          const g = (d.classList.contains("layer") ? d : d.querySelector(".layer")).getBoundingClientRect();
          t.contextMenu?.(h.value, g.left + 24, g.top + 24);
        }
      },
      renderNode: ({ node: m, level: d, elementProps: h, expanded: g, hasChildren: v }) => {
        const { layer: b, parent: w, guarded: j, offset: S } = m;
        return /* @__PURE__ */ l.jsx(
          _j,
          {
            layer: b,
            depth: d - 1,
            parent: w,
            offset: S,
            inheritedGuard: j,
            snapshot: e,
            commands: t,
            elementProps: h,
            renaming: n === b.id,
            startRename: () => o(b.id),
            finishRename: () => o(null),
            expanded: g,
            hasChildren: v,
            toggleExpanded: () => f.toggleExpanded(b.id)
          }
        );
      }
    }
  ) : /* @__PURE__ */ l.jsx(oe, { component: "ul", id: "layers", role: "tree", "aria-label": y("layers.tab"), m: 0, p: 0, style: { listStyle: "none" }, children: /* @__PURE__ */ l.jsx(oe, { component: "li", className: `layers-empty${a.length ? " compact" : ""}`, p: "md", children: /* @__PURE__ */ l.jsxs(xe, { gap: "xs", align: "center", children: [
    /* @__PURE__ */ l.jsx(oe, { children: Kn(a.length ? "ph-magnifying-glass" : "ph-stack-simple") }),
    /* @__PURE__ */ l.jsx(ie, { fw: 600, children: y(a.length ? "layers.noMatching" : "layers.none") }),
    /* @__PURE__ */ l.jsx(ie, { size: "sm", c: "dimmed", children: y(a.length ? "layers.trySearch" : "layers.emptyHint") })
  ] }) }) });
}
function zj({ snapshot: e }) {
  Fe();
  const t = [...e.history?.entries ?? []].reverse(), n = e.history?.position ?? 0;
  return /* @__PURE__ */ l.jsxs(oe, { component: "ol", id: "history", m: 0, children: [
    t.length === 0 ? /* @__PURE__ */ l.jsx(oe, { component: "li", className: "history-empty", children: /* @__PURE__ */ l.jsx(ie, { size: "sm", c: "dimmed", children: y("history.empty") }) }) : null,
    t.map((o) => {
      const r = o.position > n, s = o === t.find((a) => a.position === n);
      return /* @__PURE__ */ l.jsxs(
        oe,
        {
          component: "li",
          "aria-current": s ? "step" : void 0,
          className: `history-entry${r ? " undone" : ""}${s ? " current" : ""}`,
          children: [
            /* @__PURE__ */ l.jsx("span", { className: "history-position", children: o.position }),
            /* @__PURE__ */ l.jsxs("span", { className: "history-text", children: [
              /* @__PURE__ */ l.jsx(ie, { component: "span", className: "history-kind", size: "sm", truncate: !0, children: o.kind }),
              /* @__PURE__ */ l.jsx(ie, { component: "span", className: "history-actor", size: "xs", truncate: !0, children: `${o.actor.kind}${o.actor.detail ? ` (${o.actor.detail})` : ""}` })
            ] }),
            s ? /* @__PURE__ */ l.jsx("span", { className: "history-now", children: y("history.current") }) : null
          ]
        },
        o.transaction
      );
    })
  ] });
}
function Bj({ snapshot: e, commands: t }) {
  Fe();
  const [n, o] = p.useState(e.dock ?? "properties");
  p.useEffect(() => {
    e.dock && o(e.dock);
  }, [e.dock]);
  const r = e.document ? Ge($e(e.document)) : [], s = r.filter((u) => e.selectedIds.includes(u.layer.id)), a = s.length > 0 && s.every((u) => {
    if (!Vr(u.layer)) return !1;
    let f = u.parent;
    for (; f; ) {
      const m = r.find((d) => d.layer.id === f);
      if (!m || !Vr(m.layer)) return !1;
      f = m.parent;
    }
    return !0;
  }), i = a && s.length > 1, c = (u) => {
    (u === "properties" || u === "layers" || u === "history") && (o(u), t.showDock(u));
  };
  return /* @__PURE__ */ l.jsxs(
    xt,
    {
      value: n,
      onChange: c,
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "structure-tabs",
      classNames: { root: "structure-tabs-root", list: "structure-tab-list", tab: "structure-tab", panel: "structure-tab-panel" },
      children: [
        /* @__PURE__ */ l.jsxs(xt.List, { children: [
          /* @__PURE__ */ l.jsx(xt.Tab, { id: "properties-tab", value: "properties", children: y("properties.tab") }),
          /* @__PURE__ */ l.jsx(xt.Tab, { id: "layers-tab", value: "layers", children: y("layers.tab") }),
          /* @__PURE__ */ l.jsx(xt.Tab, { id: "history-tab", value: "history", children: y("history.tab") })
        ] }),
        /* @__PURE__ */ l.jsx(xt.Panel, { value: "properties", id: "properties-panel", className: "dock-view", children: /* @__PURE__ */ l.jsx("div", { id: "advanced-inspector" }) }),
        /* @__PURE__ */ l.jsx(xt.Panel, { value: "layers", id: "layers-view", className: "dock-view", children: /* @__PURE__ */ l.jsxs(xe, { className: "layers-content", gap: "xs", children: [
          /* @__PURE__ */ l.jsx(
            tt,
            {
              id: "layer-search",
              value: e.query,
              disabled: Xd(e.document),
              placeholder: y(Xd(e.document) ? "layers.noSearch" : "layers.searchPlaceholder"),
              "aria-label": y("layers.searchPlaceholder"),
              onChange: (u) => t.setQuery(u.currentTarget.value)
            }
          ),
          /* @__PURE__ */ l.jsx(Fj, { snapshot: e, commands: t }),
          /* @__PURE__ */ l.jsxs(Pe, { className: "structure-actions", gap: "xs", wrap: "nowrap", hidden: !a, children: [
            /* @__PURE__ */ l.jsx(
              le,
              {
                id: "group-layers",
                variant: "default",
                size: "xs",
                hidden: !i,
                disabled: !i,
                leftSection: Kn("ph-stack"),
                onClick: t.groupSelection,
                children: y("layers.groupButton")
              }
            ),
            /* @__PURE__ */ l.jsx(
              le,
              {
                id: "delete-layer",
                variant: "subtle",
                color: "red",
                size: "xs",
                hidden: !a,
                disabled: !a,
                leftSection: Kn("ph-trash"),
                onClick: t.deleteSelection,
                children: y("layers.deleteButton")
              }
            )
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(xt.Panel, { value: "history", id: "history-view", className: "dock-view", children: /* @__PURE__ */ l.jsx(zj, { snapshot: e }) })
      ]
    }
  );
}
function Xd(e) {
  return !e || $e(e).length === 0;
}
function Vj(e, t, n) {
  let o = (a) => {
  };
  function r() {
    const [a, i] = p.useState(t);
    return p.useEffect(() => (o = (c) => i({ ...c }), () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ l.jsx(Bj, { snapshot: a, commands: n });
  }
  const s = Ke("structure", e, /* @__PURE__ */ l.jsx(r, {}));
  return { setSnapshot: (a) => o(a), destroy: s };
}
function Hj(e) {
  return typeof e == "string" ? e : JSON.stringify(e, null, 2);
}
function ua(e) {
  return Array.isArray(e) ? `[${e.map(ua).join(",")}]` : e && typeof e == "object" ? `{${Object.keys(e).sort().map(
    (t) => `${JSON.stringify(t)}:${ua(e[t])}`
  ).join(",")}}` : JSON.stringify(e);
}
function Jd(e, t) {
  if (typeof e == "string" && typeof t == "string") {
    const n = (o) => {
      const r = /^#([\da-f]{6})([\da-f]{2})?$/i.exec(o);
      return r ? `${r[1].toLowerCase()}${(r[2] ?? "ff").toLowerCase()}` : o;
    };
    return n(e) === n(t);
  }
  return ua(e) === ua(t);
}
function Xh({ id: e, label: t, value: n, className: o, compact: r = !1, disabled: s = !1, onCommit: a, clear: i }) {
  Fe();
  const c = typeof n == "string" ? n : "#000000", [u, f] = p.useState(typeof n == "string" ? "solid" : "json"), [m, d] = p.useState(c), [h, g] = p.useState(Hj(n)), [v, b] = p.useState(""), [w, j] = p.useState(!1), S = p.useRef(n);
  function C(x) {
    let M = x.trim();
    /^#[\da-f]{6}(?:[\da-f]{2})?$/i.test(M) && (typeof S.current == "string" && /^#[\da-f]{6}$/i.test(S.current) && /^#([\da-f]{6})ff$/i.test(M) && (M = M.slice(0, 7)), b(""), !Jd(S.current, M) && (S.current = M, a(M)));
  }
  function E() {
    let x;
    try {
      x = JSON.parse(h);
    } catch {
      b(y("paint.jsonSyntaxError"));
      return;
    }
    if (!x || typeof x != "object" || Array.isArray(x) || !("kind" in x)) {
      b(y("paint.jsonObjectError"));
      return;
    }
    b("");
    const M = x;
    Jd(S.current, M) || (S.current = M, a(M));
  }
  const T = /* @__PURE__ */ l.jsxs(xe, { gap: "xs", className: "paint-input", "data-paint-editor": e, children: [
    /* @__PURE__ */ l.jsx(
      ko,
      {
        "aria-label": t,
        value: u,
        onChange: (x) => f(x),
        data: [
          { value: "solid", label: y("paint.solid") },
          { value: "json", label: y("paint.json") }
        ],
        disabled: s,
        size: "xs"
      }
    ),
    u === "solid" ? /* @__PURE__ */ l.jsxs(Pe, { align: "end", wrap: "nowrap", gap: "xs", children: [
      /* @__PURE__ */ l.jsx(
        us,
        {
          id: `${e}-solid`,
          classNames: o ? { input: o } : void 0,
          label: t,
          value: m,
          format: "hexa",
          fixOnBlur: !1,
          disabled: s,
          onChange: (x) => d(x),
          onChangeEnd: C,
          onBlur: (x) => C(x.currentTarget.value),
          "aria-label": t,
          "data-paint-solid": e,
          style: { flex: 1 }
        }
      ),
      i ? /* @__PURE__ */ l.jsx(
        le,
        {
          type: "button",
          size: "sm",
          variant: "light",
          className: i.className,
          title: i.title,
          disabled: s || i.disabled,
          onClick: i.onClear,
          children: i.label
        }
      ) : null
    ] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsx(
        jo,
        {
          id: `${e}-json`,
          classNames: { input: o ? `${o} paint-json` : "paint-json" },
          label: t,
          value: h,
          onChange: (x) => g(x.currentTarget.value),
          minRows: 4,
          autosize: !0,
          disabled: s,
          error: v || void 0,
          "aria-label": t,
          "data-paint-json": e
        }
      ),
      /* @__PURE__ */ l.jsxs(Pe, { justify: "space-between", align: "center", children: [
        /* @__PURE__ */ l.jsx(ie, { size: "xs", c: "dimmed", children: y("paint.jsonHint") }),
        /* @__PURE__ */ l.jsxs(Pe, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx(le, { id: `${e}-apply-json`, type: "button", size: "xs", variant: "light", disabled: s, onClick: E, children: y("paint.applyJson") }),
          i ? /* @__PURE__ */ l.jsx(
            le,
            {
              type: "button",
              size: "xs",
              variant: "light",
              className: i.className,
              title: i.title,
              disabled: s || i.disabled,
              onClick: i.onClear,
              children: i.label
            }
          ) : null
        ] })
      ] })
    ] }),
    v ? /* @__PURE__ */ l.jsx(ie, { size: "xs", c: "red", role: "alert", children: v }) : null
  ] });
  if (!r) return T;
  const D = typeof n == "string" ? { backgroundColor: n } : { background: "linear-gradient(135deg, var(--color-accent) 0 50%, var(--color-surface-subtle) 50% 100%)" };
  return /* @__PURE__ */ l.jsxs(
    Oe,
    {
      id: e,
      opened: w,
      onChange: j,
      position: "bottom-start",
      offset: 6,
      width: "min(20rem, calc(100vw - 1rem))",
      withinPortal: !0,
      trapFocus: !0,
      returnFocus: !0,
      zIndex: 400,
      shadow: "md",
      children: [
        /* @__PURE__ */ l.jsx(Oe.Target, { children: /* @__PURE__ */ l.jsx(
          Hn,
          {
            className: "paint-swatch-trigger",
            type: "button",
            variant: "default",
            "aria-label": t,
            title: t,
            "aria-haspopup": "dialog",
            "aria-expanded": w,
            "data-paint-trigger": e,
            disabled: s,
            onClick: () => j((x) => !x),
            children: /* @__PURE__ */ l.jsx("span", { className: "paint-swatch", "aria-hidden": "true", style: D })
          }
        ) }),
        /* @__PURE__ */ l.jsx(Oe.Dropdown, { className: "paint-popover", "data-paint-popover": e, children: T })
      ]
    }
  );
}
let qj = 0;
function Wj(e, t) {
  return Ke(`paint-${++qj}`, e, /* @__PURE__ */ l.jsx(Xh, { ...t }));
}
let Jh = 0;
function ou(e) {
  return JSON.stringify([e.project, e.document, e.layer]);
}
function Zh(e) {
  const t = e.runs.every(Cl) && e.runs.map((n) => n.text).join("") === e.text;
  return { capture: structuredClone(e), rows: e.runs.map((n) => ({ key: ++Jh, raw: structuredClone(n), legacy: !t || !Cl(n) })), error: "", pending: !1 };
}
function Zd(e = "") {
  return { key: ++Jh, raw: { text: e } };
}
function Us(e) {
  return !e.legacy && !!e.raw && typeof e.raw == "object" && !Array.isArray(e.raw) && typeof e.raw.text == "string";
}
function Cl(e) {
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
  return !(n != null && !Uj(n));
}
function Uj(e) {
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
function Kj(e, t, n) {
  const o = structuredClone(e);
  return n === void 0 ? delete o[t] : o[t] = structuredClone(n), o;
}
function Wo(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Ui(e, t) {
  return Object.fromEntries(Object.entries(structuredClone(e)).filter(([n]) => !t.includes(n)));
}
function Qd(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  for (const o of e) {
    if (!Wo(o) || typeof o.offset != "number" || !Number.isFinite(o.offset)) continue;
    const r = o.offset;
    t.has(r) && n.add(r), t.set(r, o);
  }
  for (const o of n) t.delete(o);
  return t;
}
function Gj(e, t) {
  if (!Wo(e) || !Wo(t) || e.kind !== t.kind || !["linear", "radial"].includes(String(t.kind))) return structuredClone(t);
  const n = t.kind === "radial", o = {
    ...Ui(e, n ? ["kind", "center", "radius", "stops"] : ["kind", "angle", "stops"]),
    ...structuredClone(t)
  };
  if (Array.isArray(e.stops) && Array.isArray(t.stops)) {
    const r = Qd(e.stops), s = Qd(t.stops);
    o.stops = t.stops.map((a) => {
      if (!Wo(a) || typeof a.offset != "number" || !s.has(a.offset)) return structuredClone(a);
      const i = r.get(a.offset);
      return { ...i ? Ui(i, ["offset", "color", "alpha"]) : {}, ...structuredClone(a) };
    });
  }
  if (n && Wo(e.center)) {
    const r = Ui(e.center, ["x", "y"]);
    Wo(t.center) ? o.center = { ...r, ...structuredClone(t.center) } : !Object.hasOwn(t, "center") && Object.keys(r).length && (o.center = { ...r, x: 0.5, y: 0.5 });
  }
  return o;
}
function jl(e) {
  return JSON.stringify(e.rows.map((t) => t.raw)) !== JSON.stringify(e.capture.runs);
}
function Yj(e) {
  if (!jl(e)) return null;
  const t = e.rows.map((o) => structuredClone(o.raw)), n = { op: "update", id: e.capture.layer, runs: t };
  if (t.length && e.rows.every(Us) && t.every(Cl)) {
    const o = t.map((r) => r.text).join("");
    o !== e.capture.text && Object.assign(n, { text: o });
  }
  return n;
}
function Xj(e) {
  Fe();
  const [, t] = p.useState(0), n = p.useRef(null), o = ou(e.capture), r = e.drafts.get(o), s = e.disabled || !!r?.pending || !!r?.reconcile, a = () => t((g) => g + 1), i = (g) => requestAnimationFrame(() => {
    (n.current ?? [...document.querySelectorAll("[data-runs-editor]")].find((b) => b.dataset.runsIdentity === o))?.querySelector(g)?.focus();
  }), c = (g) => {
    e.drafts.set(o, g), a();
  }, u = () => {
    c(Zh(e.capture)), i("#runs-add");
  }, f = (g, v, b) => {
    if (!r || s) return;
    const w = r.rows[g];
    Us(w) && (w.raw = Kj(w.raw, v, b), r.error = "", c(r));
  };
  async function m() {
    if (!r || s || !jl(r)) return;
    r.pending = !0, r.error = "", c(r);
    const g = await e.submit(r);
    r.pending = !1, g.status === "applied" ? e.drafts.delete(o) : (r.error = g.error, r.reconcile = g.status === "committed" || g.status === "unknown"), a(), i(g.status === "applied" ? "#runs-edit" : "#runs-error");
  }
  async function d() {
    if (!r || r.pending) return;
    r.pending = !0, c(r);
    const g = await e.reload();
    g ? (r.pending = !1, r.error = g, c(r), i("#runs-error")) : i("textarea[data-run-text], #runs-add");
  }
  function h(g, v, b, w, j) {
    const S = g[b], C = S != null, E = `run-${r.rows[v].key}-${b}`, T = `${y("runs.row", { number: v + 1 })}: ${y(w)}`;
    return /* @__PURE__ */ l.jsxs(xe, { gap: 4, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ l.jsx(
        Jo,
        {
          "aria-label": `${T}: ${y("runs.mode")}`,
          label: y(w),
          size: "xs",
          value: C ? "value" : "inherit",
          data: [{ value: "inherit", label: y("runs.inherit") }, { value: "value", label: y("runs.override") }],
          disabled: s,
          onChange: (D) => f(v, b, D === "inherit" ? void 0 : j)
        }
      ),
      b === "fontFamily" ? /* @__PURE__ */ l.jsx(oj, { host: e.fonts, label: T, value: String(C ? S : j), disabled: s || !C, onCommit: (D) => f(v, b, D) }) : b === "fontStyle" ? /* @__PURE__ */ l.jsx(
        Jo,
        {
          id: E,
          "aria-label": T,
          size: "xs",
          value: String(C ? S : j),
          disabled: s || !C,
          data: [{ value: "normal", label: y("runs.normal") }, { value: "italic", label: y("runs.italic") }],
          onChange: (D) => f(v, b, D)
        }
      ) : /* @__PURE__ */ l.jsx(
        tt,
        {
          id: E,
          "aria-label": T,
          size: "xs",
          type: "number",
          value: String(C ? S : j),
          disabled: s || !C,
          onChange: (D) => {
            const x = D.currentTarget.value;
            f(v, b, x === "" ? "" : Number(x));
          }
        }
      )
    ] }, b);
  }
  return /* @__PURE__ */ l.jsx("div", { ref: n, className: "runs-editor", "data-runs-editor": !0, "data-runs-identity": o, onKeyDown: (g) => g.stopPropagation(), children: /* @__PURE__ */ l.jsxs(xe, { gap: "xs", children: [
    /* @__PURE__ */ l.jsx(ie, { fw: 600, children: y("runs.title") }),
    /* @__PURE__ */ l.jsx(ie, { size: "xs", c: "dimmed", children: y("runs.help") }),
    r ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      r.capture.version !== e.capture.version && /* @__PURE__ */ l.jsx(ie, { size: "xs", c: "orange", role: "status", children: y("runs.conflict") }),
      /* @__PURE__ */ l.jsx(ct, { "aria-label": y("runs.title"), style: { tableLayout: "fixed", width: "100%" }, children: /* @__PURE__ */ l.jsx(ct.Tbody, { children: r.rows.map((g, v) => /* @__PURE__ */ l.jsx(ct.Tr, { "data-run-row": g.key, children: /* @__PURE__ */ l.jsx(ct.Td, { style: { padding: "8px 0" }, children: /* @__PURE__ */ l.jsxs(xe, { gap: "xs", children: [
        /* @__PURE__ */ l.jsxs(Pe, { justify: "space-between", gap: 4, children: [
          /* @__PURE__ */ l.jsx(ie, { size: "sm", fw: 600, children: y("runs.row", { number: v + 1 }) }),
          /* @__PURE__ */ l.jsxs(Pe, { gap: 4, wrap: "wrap", children: [
            [[-1, "runs.up"], [1, "runs.down"]].map(([b, w]) => /* @__PURE__ */ l.jsx(
              le,
              {
                size: "compact-xs",
                variant: "subtle",
                "aria-label": `${y(w)}: ${v + 1}`,
                "data-run-move": b,
                disabled: s || v + b < 0 || v + b >= r.rows.length,
                onClick: () => {
                  [r.rows[v], r.rows[v + b]] = [r.rows[v + b], r.rows[v]], c(r), i(`[data-run-row="${g.key}"] textarea`);
                },
                children: y(w)
              },
              b
            )),
            /* @__PURE__ */ l.jsx(
              le,
              {
                size: "compact-xs",
                variant: "subtle",
                color: "red",
                "aria-label": `${y("runs.delete")}: ${v + 1}`,
                "data-run-delete": !0,
                disabled: s,
                onClick: () => {
                  r.rows.splice(v, 1), c(r), i(r.rows.length ? `[data-run-row="${r.rows[Math.min(v, r.rows.length - 1)].key}"] textarea` : "#runs-add");
                },
                children: y("runs.delete")
              }
            )
          ] })
        ] }),
        Us(g) ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(
            jo,
            {
              "data-run-text": !0,
              "aria-label": `${y("runs.text")}: ${v + 1}`,
              label: y("runs.text"),
              value: g.raw.text,
              autosize: !0,
              minRows: 2,
              disabled: s,
              onChange: (b) => f(v, "text", b.currentTarget.value)
            }
          ),
          /* @__PURE__ */ l.jsxs(Rr, { cols: 2, spacing: "xs", children: [
            h(g.raw, v, "fontFamily", "editor.fontFamily", e.layer.fontFamily),
            h(g.raw, v, "fontSize", "properties.fontSize", e.layer.fontSize),
            h(g.raw, v, "fontWeight", "properties.weight", e.layer.fontWeight ?? 400),
            h(g.raw, v, "fontStyle", "properties.style", e.layer.fontStyle ?? "normal"),
            h(g.raw, v, "letterSpacing", "properties.letterSpacing", e.layer.letterSpacing ?? 0)
          ] }),
          /* @__PURE__ */ l.jsx(
            Jo,
            {
              size: "xs",
              label: y("properties.colour"),
              "aria-label": `${y("runs.fillMode")}: ${v + 1}`,
              "data-run-fill-mode": !0,
              value: Object.hasOwn(g.raw, "color") ? g.raw.color === null ? "none" : "value" : "inherit",
              disabled: s,
              data: [{ value: "inherit", label: y("runs.inherit") }, { value: "none", label: y("runs.noFill") }, { value: "value", label: y("runs.override") }],
              onChange: (b) => f(v, "color", b === "inherit" ? void 0 : b === "none" ? null : e.layer.color ?? "#000000")
            }
          ),
          Object.hasOwn(g.raw, "color") && g.raw.color !== null && /* @__PURE__ */ l.jsx(
            Xh,
            {
              id: `run-${g.key}-paint`,
              label: `${y("properties.colour")}: ${v + 1}`,
              value: g.raw.color,
              disabled: s,
              onCommit: (b) => f(v, "color", Gj(r.rows[v].raw.color, b))
            },
            `${g.key}-${typeof g.raw.color}`
          )
        ] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(ie, { size: "xs", c: "orange", children: y("runs.unsupported") }),
          /* @__PURE__ */ l.jsx(jo, { "aria-label": `${y("runs.raw")}: ${v + 1}`, value: JSON.stringify(g.raw, null, 2), readOnly: !0, autosize: !0, maxRows: 6 })
        ] })
      ] }) }) }, g.key)) }) }),
      /* @__PURE__ */ l.jsxs(Pe, { gap: "xs", children: [
        /* @__PURE__ */ l.jsx(le, { id: "runs-add", size: "xs", variant: "light", disabled: s, onClick: () => {
          const g = Zd(r.rows.length === 0 && r.capture.runs.length === 0 ? r.capture.text : "");
          r.rows.push(g), c(r), i(`[data-run-row="${g.key}"] textarea`);
        }, children: y("runs.add") }),
        /* @__PURE__ */ l.jsx(le, { id: "runs-clear", size: "xs", variant: "light", disabled: s || !r.rows.length, onClick: () => {
          r.rows = [], c(r), i("#runs-add");
        }, children: y("runs.clear") }),
        r.rows.some((g) => !Us(g)) && /* @__PURE__ */ l.jsx(le, { id: "runs-replace", size: "xs", variant: "light", disabled: s, onClick: () => {
          const g = Zd(r.capture.text);
          r.rows = [g], c(r), i(`[data-run-row="${g.key}"] textarea`);
        }, children: y("runs.replace") })
      ] }),
      r.error && /* @__PURE__ */ l.jsx(ie, { id: "runs-error", role: "alert", tabIndex: -1, size: "xs", c: "red", children: r.error }),
      (r.error || r.capture.version !== e.capture.version) && /* @__PURE__ */ l.jsx(le, { id: "runs-reload", size: "xs", variant: "light", disabled: r.pending, onClick: () => {
        d();
      }, children: y("runs.reload") }),
      /* @__PURE__ */ l.jsxs(Pe, { gap: "xs", children: [
        /* @__PURE__ */ l.jsx(le, { id: "runs-apply", size: "xs", disabled: s || !jl(r), loading: r.pending, onClick: () => {
          m();
        }, children: y("runs.apply") }),
        /* @__PURE__ */ l.jsx(le, { id: "runs-cancel", size: "xs", variant: "default", disabled: r.pending, onClick: () => {
          e.drafts.delete(o), a(), i("#runs-edit");
        }, children: y("runs.cancel") })
      ] })
    ] }) : /* @__PURE__ */ l.jsx(le, { id: "runs-edit", size: "xs", variant: "light", disabled: e.disabled, onClick: u, children: y("runs.edit") })
  ] }) });
}
let Jj = 0;
function Zj(e, t) {
  return Ke(`text-runs-${++Jj}`, e, /* @__PURE__ */ l.jsx(Xj, { ...t }));
}
function Qj({ assets: e, value: t, disabled: n = !1, onChange: o, onUpload: r }) {
  Fe();
  const [s, a] = p.useState(null), [i, c] = p.useState(t);
  p.useEffect(() => c(t), [t]);
  const u = e.filter((m) => m.mediaType.startsWith("image/")), f = [
    { value: "", label: y("canvas.backgroundImageNone") },
    ...u.map((m) => ({
      value: m.id,
      label: `${m.path.split("/").at(-1) ?? m.path} (${m.mediaType})`
    }))
  ];
  return /* @__PURE__ */ l.jsxs(xe, { gap: "xs", className: "canvas-image-input", children: [
    /* @__PURE__ */ l.jsx(
      Jn,
      {
        id: "canvas-background-image",
        label: y("canvas.backgroundImage"),
        value: i?.asset ?? "",
        data: f,
        disabled: n,
        onChange: (m) => {
          const d = m.currentTarget.value, h = d ? { asset: d, fit: i?.fit ?? "fill" } : null;
          c(h), o(h);
        }
      }
    ),
    /* @__PURE__ */ l.jsx(
      Jn,
      {
        id: "canvas-background-image-fit",
        label: y("canvas.backgroundImageFit"),
        value: i?.fit ?? "fill",
        disabled: n || !i,
        data: [
          { value: "fill", label: y("canvas.imageFitFill") },
          { value: "contain", label: y("canvas.imageFitContain") },
          { value: "cover", label: y("canvas.imageFitCover") }
        ],
        onChange: (m) => {
          if (!i) return;
          const d = { ...i, fit: m.currentTarget.value };
          c(d), o(d);
        }
      }
    ),
    /* @__PURE__ */ l.jsxs(Pe, { align: "end", gap: "xs", children: [
      /* @__PURE__ */ l.jsx(
        Ha,
        {
          id: "canvas-background-upload",
          label: y("canvas.backgroundImageUpload"),
          accept: "image/png,image/jpeg,image/webp,image/gif,image/svg+xml,.svg",
          fileInputProps: { id: "canvas-background-upload-input" },
          value: s,
          onChange: (m) => {
            a(m), m && r(m);
          },
          disabled: n,
          clearable: !0,
          style: { flex: 1 }
        }
      ),
      i ? /* @__PURE__ */ l.jsx(
        le,
        {
          id: "canvas-background-image-clear",
          type: "button",
          variant: "light",
          color: "red",
          disabled: n,
          onClick: () => {
            c(null), o(null);
          },
          children: y("canvas.removeBackgroundImage")
        }
      ) : null
    ] })
  ] });
}
let ek = 0;
function tk(e, t) {
  return Ke(
    `canvas-image-${++ek}`,
    e,
    /* @__PURE__ */ l.jsx(Qj, { ...t })
  );
}
const nk = [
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
function ok({ value: e, disabled: t, onChange: n }) {
  return Fe(), /* @__PURE__ */ l.jsx(
    Zn.Group,
    {
      id: "canvas-anchor-group",
      name: "canvas-anchor",
      value: e,
      onChange: (o) => n(o),
      children: /* @__PURE__ */ l.jsx(Rr, { cols: 3, className: "canvas-size-anchor-grid", children: nk.map((o) => /* @__PURE__ */ l.jsx(
        Zn,
        {
          value: o.value,
          label: /* @__PURE__ */ l.jsx("span", { title: y(o.key), children: o.glyph }),
          "aria-label": y(o.key),
          disabled: t,
          className: "canvas-anchor"
        },
        o.value
      )) })
    }
  );
}
function rk(e, t, n, o) {
  let r = (i, c) => {
  };
  function s() {
    const [i, c] = p.useState(t), [u, f] = p.useState(n);
    return p.useEffect(() => (r = (m, d) => {
      c(m), f(d);
    }, () => {
      r = () => {
      };
    }), []), /* @__PURE__ */ l.jsx(ok, { value: i, disabled: u, onChange: o });
  }
  const a = Ke("canvas-anchor-picker", e, /* @__PURE__ */ l.jsx(s, {}));
  return { setState: (i, c) => r(i, c), destroy: a };
}
const Zo = (e) => typeof e == "function" ? e() : e;
function sk(e) {
  Fe();
  const t = Zo(e.label), n = e.title === void 0 ? void 0 : Zo(e.title), o = p.useRef(e.value), r = (s) => {
    s !== o.current && (o.current = s, e.onCommit(s));
  };
  return e.options ? /* @__PURE__ */ l.jsx(
    Jn,
    {
      ref: (s) => {
        s && e.onMount?.(s);
      },
      id: e.id,
      label: t,
      "aria-label": t,
      title: n,
      size: e.size,
      defaultValue: e.value,
      disabled: e.disabled,
      data: e.options.map((s) => ({ value: s.value, label: Zo(s.label) })),
      classNames: e.className ? { input: e.className } : void 0,
      onChange: (s) => r(s.currentTarget.value)
    }
  ) : e.type === "textarea" ? /* @__PURE__ */ l.jsx(
    jo,
    {
      ref: (s) => {
        s && e.onMount?.(s);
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
      onChange: (s) => {
        s.nativeEvent.type === "change" && r(s.currentTarget.value);
      },
      onBlur: (s) => r(s.currentTarget.value),
      onKeyDown: (s) => {
        s.key !== "Enter" || !(s.ctrlKey || s.metaKey) || (s.preventDefault(), r(s.currentTarget.value));
      }
    }
  ) : /* @__PURE__ */ l.jsx(
    tt,
    {
      ref: (s) => {
        s && e.onMount?.(s);
      },
      id: e.id,
      label: t,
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
      onChange: (s) => {
        s.nativeEvent.type === "change" && r(s.currentTarget.value);
      },
      onBlur: (s) => r(s.currentTarget.value),
      onKeyDown: (s) => {
        s.key === "Enter" && (s.preventDefault(), r(s.currentTarget.value));
      }
    }
  );
}
function ak(e) {
  Fe();
  const t = Zo(e.label), n = e.title === void 0 ? void 0 : Zo(e.title), o = /* @__PURE__ */ l.jsx(
    le,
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
  return e.tooltip ? /* @__PURE__ */ l.jsx(Er, { label: t, openDelay: 350, position: "bottom", withArrow: !0, children: o }) : o;
}
let ru = 0;
function ik(e) {
  Fe();
  const [t, n] = p.useState(e.checked);
  return p.useEffect(() => {
    n(e.checked);
  }, [e.checked]), /* @__PURE__ */ l.jsx(
    mn,
    {
      id: e.id,
      label: Zo(e.label),
      checked: t,
      disabled: e.disabled,
      classNames: e.className ? { input: e.className } : void 0,
      onChange: (o) => {
        n(o.currentTarget.checked), e.onChange(o.currentTarget.checked);
      }
    }
  );
}
function Fr(e, t) {
  return Ke(`inspector-checkbox-${++ru}`, e, /* @__PURE__ */ l.jsx(ik, { ...t }));
}
function ft(e, t) {
  return Ke(`inspector-field-${++ru}`, e, /* @__PURE__ */ l.jsx(sk, { ...t }));
}
function it(e, t) {
  return Ke(`inspector-button-${++ru}`, e, /* @__PURE__ */ l.jsx(ak, { ...t }));
}
function lk({ state: e, onClose: t }) {
  return Fe(), p.useEffect(() => {
    e.open && document.querySelector("#context-menu button[role=menuitem]:not(:disabled)")?.focus();
  }, [e.open, e.items]), /* @__PURE__ */ l.jsx(
    ho,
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
      children: /* @__PURE__ */ l.jsx(xe, { gap: 4, children: e.items.map((n, o) => n.kind === "separator" ? /* @__PURE__ */ l.jsx(Va, { role: "separator" }, `separator-${o}`) : /* @__PURE__ */ l.jsx(
        le,
        {
          type: "button",
          role: "menuitem",
          className: "context-menu-item",
          variant: "subtle",
          disabled: n.disabled,
          leftSection: /* @__PURE__ */ l.jsx("i", { className: `ph ${n.icon}`, "aria-hidden": "true" }),
          onClick: () => {
            t(), n.run();
          },
          children: y(n.key)
        },
        `${n.key}-${o}`
      )) })
    }
  );
}
function ck(e) {
  const t = { open: !1, items: [], x: 8, y: 8 };
  let n = t, o = (a) => {
  };
  function r() {
    const [a, i] = p.useState(t);
    return p.useEffect(() => (o = (c) => {
      n = c, i(c);
    }, () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ l.jsx(lk, { state: a, onClose: () => o({ ...n, open: !1 }) });
  }
  const s = Ke("context-menu", e, /* @__PURE__ */ l.jsx(r, {}));
  return {
    open(a, i, c) {
      const u = { open: !0, items: a, x: Math.min(window.innerWidth - 240, Math.max(8, i)), y: Math.min(window.innerHeight - 400, Math.max(8, c)) };
      n = u, o(u);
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
const _n = 200, Qh = "assemblash-home-v1";
function uk() {
  try {
    const e = JSON.parse(localStorage.getItem(Qh) ?? "null");
    return { sort: e?.sort === "name" ? "name" : "modified", templatesOnly: e?.templatesOnly === !0 };
  } catch {
    return { sort: "modified", templatesOnly: !1 };
  }
}
function su(e) {
  return JSON.stringify([e.projects, e.unreadable]);
}
class dk {
  state = {
    visible: !1,
    ...uk(),
    query: "",
    limit: _n,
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
    const n = t?.projects.some((o) => tl(o) === null);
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
    if (this.scrollTop = 0, this.update({ ...t, limit: _n }), t.sort !== void 0 || t.templatesOnly !== void 0) {
      const { sort: n, templatesOnly: o } = this.state;
      try {
        localStorage.setItem(Qh, JSON.stringify({ sort: n, templatesOnly: o }));
      } catch {
      }
    }
    this.refresh();
  }
  showMore() {
    this.update({ limit: this.state.limit + _n }), this.refresh();
  }
  /** Reuse the unfiltered workspace list for the default view. It has one
   * extra row so Show more does not require a separate count request. */
  async refresh(t, n = !1) {
    if (!this.state.visible || n && this.request) return;
    this.request?.abort();
    const o = new AbortController();
    this.request = o, n || this.update({ loading: !0, error: null });
    const { query: r, sort: s, templatesOnly: a, limit: i } = this.state, c = t && !r.trim() && s === "modified" && !a && (i === _n || t.projects.length < _n + 1);
    try {
      const u = c ? t : await ha(r.trim(), i + 1, {
        sort: s,
        templatesOnly: a,
        signal: o.signal
      });
      if (o.signal.aborted) return;
      const f = su(u), m = u.projects.length > i;
      if (f === this.key && m === this.state.more && this.state.list?.projects.length === Math.min(i, u.projects.length)) {
        (this.state.loading || this.state.error) && this.update({ loading: !1, error: null });
        return;
      }
      this.key = f;
      const d = u.projects.length > 0 ? u.projects.some((h) => tl(h) === null) : this.state.legacy;
      this.update({
        list: { projects: u.projects.slice(0, i), unreadable: u.unreadable },
        more: m,
        legacy: d,
        loading: !1,
        error: null
      });
    } catch (u) {
      o.signal.aborted || this.update({ loading: !1, error: u instanceof Error ? u.message : String(u) });
    } finally {
      this.request === o && (this.request = null);
    }
  }
}
class fk {
  observer;
  cards = /* @__PURE__ */ new Map();
  pending = /* @__PURE__ */ new Map();
  paused = /* @__PURE__ */ new Set();
  constructor(t) {
    this.observer = new IntersectionObserver((n) => {
      for (const o of n) {
        const r = this.cards.get(o.target);
        r && (r.visible = o.isIntersecting && o.intersectionRatio > 0, r.visible || this.release(r));
      }
      this.pump();
    }, { root: t, threshold: [0, 1e-5] });
  }
  watch(t, n, o) {
    const r = { id: n, image: t, source: o, visible: !1 };
    return this.cards.set(t, r), this.observer.observe(t), () => this.unwatch(r);
  }
  unwatch(t) {
    this.cards.get(t.image) === t && (this.cards.delete(t.image), this.observer.unobserve(t.image), this.release(t), this.cards.size || this.observer.disconnect());
  }
  release(t) {
    t.request?.abort(), t.request = void 0, t.image.removeAttribute("src"), t.url && URL.revokeObjectURL(t.url), t.url = void 0, t.failed = !1;
  }
  pump() {
    if (!(this.pending.size >= 2))
      for (const t of this.cards.values()) {
        if (!t.visible || t.url || t.failed || this.pending.has(t) || this.paused.has(t.id)) continue;
        const n = new AbortController();
        t.request = n;
        const o = So(t.source, n.signal).then((r) => {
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
const Ye = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" });
function pk(e) {
  return e ? e.consent === null ? y("home.ask") : e.consent === "off" ? y("home.off") : e.latest ? e.newer ? y("home.newer", { version: e.latest }) : y("home.current") : y("home.unchecked") : y("home.unavailable");
}
function mk({ host: e, first: t }) {
  Fe();
  const { agents: n, update: o, fontCount: r, defaultPack: s } = yv(), a = (i) => i === null ? y("home.unavailable") : Ce(i);
  return /* @__PURE__ */ l.jsxs("aside", { className: "home-workspace", "aria-labelledby": "home-workspace-title", children: [
    /* @__PURE__ */ l.jsx("h2", { id: "home-workspace-title", children: y("home.workspace") }),
    /* @__PURE__ */ l.jsxs("dl", { children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsxs("dt", { children: [
          Ye("robot"),
          y("home.agents")
        ] }),
        /* @__PURE__ */ l.jsx("dd", { id: "home-agents", children: a(n) })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsxs("dt", { children: [
          Ye("text-aa"),
          y("home.families")
        ] }),
        /* @__PURE__ */ l.jsx("dd", { id: "home-fonts", children: a(r) })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsxs("dt", { children: [
          Ye("arrows-clockwise"),
          y("home.updates")
        ] }),
        /* @__PURE__ */ l.jsx("dd", { id: "home-updates", children: pk(o) })
      ] })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-connect", children: [
      t && /* @__PURE__ */ l.jsx("p", { children: y("home.mcpHelp") }),
      /* @__PURE__ */ l.jsx(le, { id: "home-copy", type: "button", variant: "default", leftSection: Ye("copy"), onClick: e.copyConfig, children: y("home.copy") }),
      /* @__PURE__ */ l.jsx(le, { id: "home-connect", type: "button", variant: "subtle", color: "gray", onClick: e.agents, children: y("home.connect") })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-font-actions", children: [
      r === 0 && s && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
        /* @__PURE__ */ l.jsx("p", { children: y("fonts.noneInstalled") }),
        /* @__PURE__ */ l.jsx(
          le,
          {
            id: "home-install-default",
            type: "button",
            variant: "default",
            disabled: s.disabled,
            leftSection: Ye("download-simple"),
            onClick: () => {
              s.install();
            },
            children: s.installing ? y("fonts.installingDefault") : y("fonts.installDefaultPack")
          }
        ),
        /* @__PURE__ */ l.jsx("small", { className: s.error ? "home-error" : "", children: s.description })
      ] }),
      /* @__PURE__ */ l.jsx(le, { id: "home-manage-fonts", type: "button", color: "gray", variant: "subtle", onClick: e.fonts, children: y("home.manageFonts") })
    ] })
  ] });
}
function hk({ host: e }) {
  return /* @__PURE__ */ l.jsxs("section", { className: "home-start", "aria-labelledby": "home-start-title", children: [
    /* @__PURE__ */ l.jsx("h2", { id: "home-start-title", children: y("home.quickStart") }),
    /* @__PURE__ */ l.jsx("div", { className: "home-presets", children: fj.map(({ id: t, preset: n, label: o }) => /* @__PURE__ */ l.jsxs(
      Ft,
      {
        type: "button",
        className: "home-preset",
        "data-preset": t,
        onClick: () => e.create(n),
        children: [
          /* @__PURE__ */ l.jsx("span", { className: "home-format", "aria-hidden": "true", children: n ? /* @__PURE__ */ l.jsx("span", { style: { aspectRatio: `${n.width} / ${n.height}` } }) : Ye("sliders-horizontal") }),
          /* @__PURE__ */ l.jsxs("span", { children: [
            /* @__PURE__ */ l.jsx("strong", { children: y(o) }),
            /* @__PURE__ */ l.jsx("small", { children: n ? `${n.width} × ${n.height} px` : y("home.dimensions") })
          ] })
        ]
      },
      t
    )) })
  ] });
}
const gk = p.memo(function({ project: t, host: n, thumbnails: o, date: r, disambiguate: s }) {
  Fe();
  const { id: a, width: i, height: c, layers: u, modifiedMs: f, version: m, documentId: d } = t, h = t.name || a, g = f == null ? null : new Date(f), v = s && h !== a ? `${h} (${a})` : h, b = p.useRef(null), [w, j] = p.useState(!1), [S, C] = p.useState(!1);
  p.useEffect(() => {
    w && C(!0);
  }, [w]);
  const [E, T] = p.useState(!1), D = y("home.actions", { name: v }), x = tl(t);
  p.useLayoutEffect(() => {
    if (b.current && x) return o.watch(b.current, a, x);
  }, [o, x, a, d, m, f, i, c]);
  const M = () => n.duplicate(a, t.name ?? null), O = () => n.export(a), _ = () => n.open(a), B = () => n.remove(a, t.name ?? null), F = /* @__PURE__ */ l.jsx(
    Hn,
    {
      type: "button",
      className: "home-menu",
      variant: "default",
      size: 30,
      title: D,
      "aria-label": D,
      "aria-haspopup": "menu",
      autoFocus: w,
      "aria-expanded": w ? void 0 : !1,
      onClick: w ? void 0 : () => j(!0),
      onKeyDown: (L) => {
        L.key === "ArrowDown" && !S && (L.preventDefault(), L.currentTarget.click());
      },
      children: Ye("dots-three")
    }
  );
  return /* @__PURE__ */ l.jsxs(
    "article",
    {
      className: "home-card",
      "data-home-project": a,
      onPointerEnter: (L) => T(L.pointerType === "mouse"),
      onPointerLeave: () => T(!1),
      children: [
        /* @__PURE__ */ l.jsxs(Ft, { type: "button", className: "home-open", title: v, "aria-label": y("home.open", { name: v }), onClick: _, children: [
          /* @__PURE__ */ l.jsxs("span", { className: "home-preview", children: [
            Ye("image-square"),
            /* @__PURE__ */ l.jsx("img", { ref: b, alt: "", decoding: "async" })
          ] }),
          /* @__PURE__ */ l.jsxs("span", { className: "home-caption", children: [
            /* @__PURE__ */ l.jsx("strong", { children: v }),
            /* @__PURE__ */ l.jsxs("span", { className: "home-meta", children: [
              i !== void 0 && c !== void 0 && /* @__PURE__ */ l.jsxs("span", { children: [
                Ce(i),
                " × ",
                Ce(c),
                " px"
              ] }),
              /* @__PURE__ */ l.jsx("span", { children: Nt("projects.layerCount", u) })
            ] }),
            g && Number.isFinite(g.valueOf()) && /* @__PURE__ */ l.jsx("time", { dateTime: g.toISOString(), children: r.format(g) })
          ] })
        ] }),
        E && /* @__PURE__ */ l.jsx("div", { className: "home-quick", children: /* @__PURE__ */ l.jsx(Hn.Group, { "aria-label": D, children: [
          ["open", "folder-open", y("projects.openLabel"), _],
          ["duplicate", "copy", y("home.duplicate"), M],
          ["export", "export", y("export.openButton"), O],
          ["delete", "trash", y("common.delete"), B]
        ].map(([L, V, A, R]) => /* @__PURE__ */ l.jsx(
          Hn,
          {
            "data-home-quick": L,
            type: "button",
            tabIndex: -1,
            title: A,
            "aria-label": A,
            variant: "default",
            size: 32,
            onClick: R,
            children: Ye(V)
          },
          L
        )) }) }),
        t.isTemplate && /* @__PURE__ */ l.jsx(
          le,
          {
            className: "home-use-template",
            type: "button",
            size: "compact-xs",
            variant: "default",
            onClick: M,
            leftSection: Ye("copy"),
            children: y("home.useTemplate")
          }
        ),
        /* @__PURE__ */ l.jsx("div", { className: "home-actions", children: w ? /* @__PURE__ */ l.jsxs(He, { position: "bottom-end", shadow: "md", opened: S, onChange: C, withinPortal: !0, returnFocus: !0, children: [
          /* @__PURE__ */ l.jsx(He.Target, { children: F }),
          /* @__PURE__ */ l.jsxs(He.Dropdown, { children: [
            /* @__PURE__ */ l.jsx(He.Item, { "data-home-action": "open", leftSection: Ye("folder-open"), onClick: _, children: y("projects.openLabel") }),
            /* @__PURE__ */ l.jsx(He.Item, { "data-home-action": "duplicate", leftSection: Ye("copy"), onClick: M, children: y("home.duplicate") }),
            /* @__PURE__ */ l.jsx(He.Item, { "data-home-action": "rename", leftSection: Ye("pencil-simple"), onClick: () => n.rename(a, t.name ?? null), children: y("projects.rename") }),
            /* @__PURE__ */ l.jsx(He.Item, { "data-home-action": "export", leftSection: Ye("export"), onClick: O, children: y("export.openButton") }),
            /* @__PURE__ */ l.jsx(He.Divider, {}),
            /* @__PURE__ */ l.jsx(He.Item, { "data-home-action": "delete", leftSection: Ye("trash"), color: "red", onClick: B, children: y("common.delete") })
          ] })
        ] }) : F })
      ]
    }
  );
});
function vk({ model: e, host: t, thumbnails: n, root: o }) {
  Fe();
  const r = p.useSyncExternalStore(e.subscribe, e.snapshot), { visible: s, query: a, sort: i, templatesOnly: c, list: u, more: f, loading: m, error: d, legacy: h } = r, g = ya(), v = p.useMemo(() => new Intl.DateTimeFormat(
    g === "pseudo" ? "en" : g,
    { dateStyle: "medium", timeStyle: "short" }
  ), [g]), b = p.useMemo(() => {
    const C = /* @__PURE__ */ new Set(), E = /* @__PURE__ */ new Set();
    for (const T of u?.projects ?? []) {
      const D = T.name || T.id;
      C.has(D) && E.add(D), C.add(D);
    }
    return E;
  }, [u]);
  if (p.useLayoutEffect(() => {
    if (!s) return;
    o.scrollTop = e.scrollTop;
    const C = () => {
      e.scrollTop = o.scrollTop;
    };
    return o.addEventListener("scroll", C), () => o.removeEventListener("scroll", C);
  }, [s, e, o, a, i, c]), !s) return null;
  const w = u !== null && !u.projects.length && !u.unreadable.length && !d && !m, j = w && !a.trim() && !c, S = !!a.trim() || c;
  return /* @__PURE__ */ l.jsxs("div", { className: "home-content", "data-first-use": j || void 0, children: [
    /* @__PURE__ */ l.jsxs("header", { className: "home-heading", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx("h1", { children: j ? y("home.welcome") : y("home.title") }),
        j && /* @__PURE__ */ l.jsx("p", { children: y("home.welcomeHelp") })
      ] }),
      /* @__PURE__ */ l.jsx(
        le,
        {
          id: "empty-create",
          type: "button",
          className: "button button-primary",
          variant: "filled",
          leftSection: Ye("plus"),
          onClick: () => t.create(null),
          children: y("editor.createProject")
        }
      )
    ] }),
    /* @__PURE__ */ l.jsx(hk, { host: t }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-columns", children: [
      /* @__PURE__ */ l.jsxs("section", { className: "home-gallery", "aria-labelledby": "home-projects-title", "aria-busy": m, children: [
        /* @__PURE__ */ l.jsxs("div", { className: "home-toolbar", children: [
          /* @__PURE__ */ l.jsx("h2", { id: "home-projects-title", children: y("home.projects") }),
          /* @__PURE__ */ l.jsx(
            tt,
            {
              id: "home-search",
              type: "search",
              autoComplete: "off",
              leftSection: Ye("magnifying-glass"),
              placeholder: y("home.search"),
              "aria-label": y("home.search"),
              value: a,
              onChange: (C) => e.setQuery({ query: C.currentTarget.value })
            }
          ),
          !h && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
            /* @__PURE__ */ l.jsx(
              le,
              {
                id: "home-templates",
                type: "button",
                variant: c ? "light" : "default",
                "aria-pressed": c,
                leftSection: Ye(c ? "check" : "squares-four"),
                onClick: () => e.setQuery({ templatesOnly: !c }),
                children: y("home.filter")
              }
            ),
            /* @__PURE__ */ l.jsx(
              Jn,
              {
                id: "home-sort",
                "aria-label": y("home.sort"),
                value: i,
                data: [{ value: "modified", label: y("home.modified") }, { value: "name", label: y("home.name") }],
                onChange: (C) => e.setQuery({ sort: C.currentTarget.value === "name" ? "name" : "modified" })
              }
            )
          ] })
        ] }),
        m && /* @__PURE__ */ l.jsx("p", { className: "home-loading", role: "status", children: y("home.loading") }),
        d && /* @__PURE__ */ l.jsxs("div", { role: "alert", className: "home-message home-error", children: [
          /* @__PURE__ */ l.jsx("p", { children: y("home.failed", { reason: d }) }),
          /* @__PURE__ */ l.jsx(le, { type: "button", variant: "default", onClick: () => {
            e.refresh();
          }, children: y("home.retry") })
        ] }),
        w && /* @__PURE__ */ l.jsxs("div", { className: "home-message", children: [
          Ye(S ? "magnifying-glass" : "folder-open"),
          /* @__PURE__ */ l.jsx("p", { children: S ? y("home.noResults") : y("home.empty") }),
          S && /* @__PURE__ */ l.jsx(
            le,
            {
              id: "home-clear",
              type: "button",
              variant: "default",
              onClick: () => e.setQuery({ query: "", templatesOnly: !1 }),
              children: y("home.clear")
            }
          )
        ] }),
        /* @__PURE__ */ l.jsxs("div", { className: "home-grid", children: [
          u?.unreadable.map(({ id: C, reason: E }) => /* @__PURE__ */ l.jsxs("article", { className: "home-card home-unreadable", "data-home-unreadable": C, "aria-disabled": "true", children: [
            Ye("warning-circle"),
            /* @__PURE__ */ l.jsx("strong", { children: C }),
            /* @__PURE__ */ l.jsx("span", { children: y("projects.unreadable") }),
            /* @__PURE__ */ l.jsx("small", { children: E })
          ] }, C)),
          u?.projects.map((C) => /* @__PURE__ */ l.jsx(
            gk,
            {
              project: C,
              disambiguate: b.has(C.name || C.id),
              host: t,
              thumbnails: n,
              date: v
            },
            C.id
          ))
        ] }),
        f && /* @__PURE__ */ l.jsx(
          le,
          {
            type: "button",
            id: "home-more",
            variant: "default",
            disabled: m,
            onClick: () => e.showMore(),
            children: y("home.more")
          }
        )
      ] }),
      /* @__PURE__ */ l.jsx(mk, { host: t, first: j })
    ] })
  ] });
}
function yk(e) {
  Ke("studio-home", e.root, /* @__PURE__ */ l.jsx(vk, { ...e }));
}
const bk = {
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
}, wk = {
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
function xk({ title: e, initiallyOpen: t, bodyElement: n }) {
  Fe();
  const [o, r] = p.useState(t ? e : null), s = bk[e], a = s ? y(s) : e;
  return /* @__PURE__ */ l.jsx(
    De,
    {
      value: o,
      onChange: r,
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "dock-accordion",
      classNames: { item: "dock-section", control: "dock-section-control", panel: "dock-section-panel", content: "dock-section-content" },
      children: /* @__PURE__ */ l.jsxs(De.Item, { value: e, children: [
        /* @__PURE__ */ l.jsx(De.Control, { children: /* @__PURE__ */ l.jsxs(Pe, { gap: "xs", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsx("span", { className: "dock-section-icon", children: /* @__PURE__ */ l.jsx("i", { className: `ph ${wk[e] ?? "ph-sliders-horizontal"}`, "aria-hidden": "true" }) }),
          /* @__PURE__ */ l.jsx(ie, { component: "span", className: "dock-section-heading", children: a })
        ] }) }),
        /* @__PURE__ */ l.jsx(De.Panel, { children: /* @__PURE__ */ l.jsx("div", { ref: (i) => {
          i && n.parentElement !== i && i.append(n);
        } }) })
      ] })
    }
  );
}
let Sk = 0;
function Ck(e, t, n) {
  const o = document.createElement("div");
  o.className = "dock-section-host", e.append(o);
  const r = document.createElement("div");
  r.className = "dock-section-body";
  const s = `inspector-section-${++Sk}`, a = Ke(
    s,
    o,
    /* @__PURE__ */ l.jsx(xk, { title: t, initiallyOpen: n, bodyElement: r })
  );
  return {
    body: r,
    destroy() {
      a(), o.remove();
    }
  };
}
const jk = ma().catch((e) => ({ error: e })), kk = bv().catch(() => null), Ek = wv();
function au(e) {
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
let k = au(null);
function iu(e) {
  return {
    state: au(e),
    layerQuery: "",
    historySnapshot: null,
    activeDock: "layers",
    templateDraft: null,
    thumbnail: null
  };
}
const he = new jj(), vn = new dj(), kl = /* @__PURE__ */ new Map(), jn = [];
vn.onSettled = (e) => {
  jn.push({
    label: e.label,
    ok: e.ok,
    superseded: e.superseded,
    at: performance.now() - e.waitedMs,
    waitedMs: e.waitedMs,
    ranMs: e.ranMs,
    previewSettledAt: null
  }), jn.length > 50 && jn.shift(), tg();
};
function El(e, t) {
  Rv(e, t);
}
let eg = !1;
vn.onActiveChange = (e) => {
  eg = e, e ? (xv("info"), El("ph-circle-notch", "save.working")) : Sv() !== "error" && El("ph-check-circle", "save.allChangesSaved");
};
function Rk() {
  for (let e = jn.length - 1; e >= 0; e--) {
    const t = jn[e];
    if (t && t.previewSettledAt === null) {
      t.previewSettledAt = performance.now();
      break;
    }
  }
  tg();
}
const Nk = new URLSearchParams(window.location.search).has("perf");
window.__assemblashPerf = jn;
function tg() {
  if (!Nk) return;
  let e = document.getElementById("assemblash-perf");
  e || (e = document.createElement("div"), e.id = "assemblash-perf", e.setAttribute(
    "style",
    "position:fixed;bottom:8px;left:8px;z-index:9999;font:11px/1.5 ui-monospace,monospace;background:rgba(0,0,0,.82);color:#eee;padding:6px 9px;border-radius:6px;pointer-events:none;white-space:pre"
  ), document.body.append(e));
  const t = jn[jn.length - 1], n = t && t.previewSettledAt !== null ? `${Math.round(t.previewSettledAt - t.at)}ms` : "…";
  e.textContent = t ? `${t.label}: waited ${t.waitedMs}ms, ran ${t.ranMs ?? "–"}ms, settled ${n}
queue ${vn.size}, records ${jn.length}` : "no interactions yet";
}
const lu = "#3366cc";
function Pk(e) {
  return typeof e == "string" ? e : null;
}
const ng = "#111111", og = 2, Tk = ["rect", "ellipse"];
function Mk(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.shape;
    if (typeof n == "string") return n;
  }
  return null;
}
function ef(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
function Ak(e) {
  if (e.type !== "image") return null;
  const t = e.crop;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t, o = n.x, r = n.y, s = n.width, a = n.height;
    if (typeof o == "number" && typeof r == "number" && typeof s == "number" && typeof a == "number")
      return { x: o, y: r, width: s, height: a };
  }
  return null;
}
function Ik(e) {
  return e.type !== "image" && e.type !== "svg" ? null : (k.document?.assets ?? []).find((t) => t.id === e.asset) ?? null;
}
let Rt = null, cu = 0, bn = null, yo = [], Gt = null, Gr = null;
function Z(e) {
  const t = document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function tf(e) {
  const t = document.createElement("span");
  return t.dataset.i18n = e, t.textContent = y(e), t;
}
const ht = Sj();
let Yr = "", ms = null, hs = "layers";
const Dk = Vj(Z("structure-panel"), {
  document: null,
  selectedIds: [],
  query: Yr,
  history: ms,
  dock: hs
}, {
  setQuery(e) {
    Yr = e, zt();
  },
  select(e, t) {
    k.selection = t ? k.selection.includes(e) ? k.selection.filter((n) => n !== e) : [...k.selection, e] : [e], zt(), yt(), gt(), window.matchMedia("(max-width: 720px)").matches && uu()?.type !== "text" && Mo(!1);
  },
  toggleVisibility(e) {
    const t = k.document && Ge($e(k.document)).find((n) => n.layer.id === e)?.layer;
    t && pe(t.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: e, visible: t.visible === !1 });
  },
  toggleLocked(e) {
    const t = k.document && Ge($e(k.document)).find((n) => n.layer.id === e)?.layer;
    t && pe(t.locked ? "unlock layer" : "lock layer", { op: "setLocked", id: e, locked: !t.locked });
  },
  rename(e, t) {
    pe("rename layer", { op: "rename", id: e, name: t || void 0 });
  },
  reorder(e, t, n) {
    const o = n.at === "root" ? { at: "root", index: n.index } : { at: "in", parent: n.parent, index: n.index };
    pe("reorder layer", { op: "reorder", id: e, to: o });
  },
  groupSelection() {
    k.selection.length < 2 || pe("group", { op: "group", ids: [...k.selection] });
  },
  deleteSelection() {
    ns();
  },
  undo() {
    N.undo.click();
  },
  redo() {
    N.redo.click();
  },
  showDock(e) {
    Mr(e);
  },
  contextMenu(e, t, n) {
    yt(), gt(), os(t, n);
  }
});
Uv(() => N.canvas.dataset.view !== "moving" && N.canvas.dataset.view !== "loading" && !k.drag && !bn && !k.editingText && !N.overlay.querySelector(".selection-marquee"));
Kv(() => vn.active);
const ln = ck(Z("context-menu-root")), N = {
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
};
Cv(
  N.statusChromeRoot,
  (e) => {
    pg(e);
  },
  (e) => {
    lg(ug, e), kf(null);
  }
);
jv(Z("agents-indicator-root"));
const io = Nj({
  openProject: (e) => Hg(e),
  search: () => {
    Re("search", async () => {
      await mi(void 0, !0);
    });
  },
  openPageSet: (e) => {
    Je(), Re("open page set", () => bE(e));
  },
  openChanged: (e) => {
    const t = N.projectMenu.parentElement, n = N.projectMenu.contains(document.activeElement);
    t.toggleAttribute("data-open", e), N.projectAdd.setAttribute("aria-expanded", String(e)), !e && n && N.projectAdd.focus();
  }
}, document.querySelector(".project-combobox"));
N.projectAdd.addEventListener("click", () => io.setOpen());
N.projectMenu.addEventListener("keydown", (e) => {
  e.key !== "Escape" || !N.projectMenu.parentElement.hasAttribute("data-open") || (e.preventDefault(), e.stopPropagation(), io.setOpen(!1), N.projectAdd.focus());
});
N.projectMenu.addEventListener("focusout", (e) => {
  if (!N.projectMenu.parentElement.hasAttribute("data-open")) return;
  const t = e.relatedTarget;
  !(t instanceof Node) || N.projectMenu.contains(t) || N.projectAdd.contains(t) || io.setOpen(!1);
});
const Lk = gj(), rg = bj();
function gs(e, t, n, o) {
  Lk.request(e, t, n, o);
}
function ye(e, t = "info") {
  Mv(e, t);
}
const mo = { families: [], faces: [] };
let Ks = null;
const Ln = /* @__PURE__ */ new Map();
let nf = "";
async function Re(e, t) {
  await vn.enqueue({ label: e, coalesceKey: null, run: t, onError: (n) => hn(e, n) });
}
const Ok = {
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
  invalidExportName: "errors.invalidExportName"
};
function vs(e) {
  const t = Oh(e);
  if (t) return t;
  const n = Ok[e.code];
  return n ? y(n) : `${e.message} (${e.code})`;
}
function hn(e, t) {
  El("ph-warning-circle", "save.needsAttention"), t instanceof vt ? ye(vs(t), "error") : ye(y("errors.unexpected", { message: String(t) }), "error");
}
Z("add-template-section").append(Z("templates-mantine-mount"));
const Rn = Aj({
  project: () => k.project,
  document: () => k.document,
  say: ye,
  guard: Re,
  refresh: () => Ue()
}), Yt = new dk(), zr = new fk(N.canvasEmpty), fr = uj({
  project: () => k.project,
  document: () => k.document,
  say: ye,
  guard: Re,
  refresh: () => Ue(),
  fontsChanged: (e) => {
    Nv(e.families.length);
    const t = JSON.stringify(e);
    Ks !== null && Ks !== t && zr.invalidate(), Ks = t, mo.families = [...e.families], mo.faces = [...e.faces], gt();
  }
}, Z("fonts-mantine-mount")), $k = fr.reload().catch(() => {
  Ks = "";
}), sg = DC({
  project: () => k.project,
  document: () => k.document,
  pageSet: () => {
    const e = he.active?.group;
    return e ? { set: e.set, count: e.count } : null;
  },
  say: ye,
  guard: Re
}), ag = mj({
  create: async (e, t, n, o) => {
    let r = !1;
    return await Re("create", async () => {
      Eu() && (await Tv(e, t, n, o, e), r = !0, await Xg(e) && ye(y("projects.created", { id: e })));
    }), r;
  }
}), Rl = EC({ say: ye });
yk({
  root: N.canvasEmpty,
  model: Yt,
  thumbnails: zr,
  host: {
    create: (e) => ag.open(e),
    open: Hg,
    duplicate: Qg,
    rename: Zg,
    remove: ev,
    export: (e) => {
      Re("export project", async () => {
        await di(e), he.active?.id === e && k.project === e && k.document && sg.open();
      });
    },
    fonts: () => {
      Re("fonts", () => Cs());
    },
    agents: () => {
      Rl.open();
    },
    copyConfig: () => {
      Rl.copyConfig();
    }
  }
});
N.agents.addEventListener("click", () => {
  ht.isOpen() && ht.close();
}, { capture: !0 });
const Nl = /* @__PURE__ */ new Map();
function ig(e) {
  const t = Nl.get(e);
  if (t !== void 0) return t;
  try {
    return window.localStorage.getItem(e);
  } catch {
    return null;
  }
}
function lg(e, t) {
  try {
    window.localStorage.setItem(e, t), Nl.delete(e);
  } catch {
    Nl.set(e, t);
  }
}
const cg = "assemblash-follow-v1";
function Pl() {
  return ig(cg) !== "off";
}
function _k(e = "settings-agents") {
  N.settingFollow.checked = Pl();
  const t = ya(), n = t === "pseudo" ? "en" : t;
  N.settingLanguage.value = n, ht.open(e, { follow: Pl(), language: n });
}
N.settings.addEventListener("click", () => _k());
N.settingLanguage.value = ya();
N.settingLanguage.addEventListener("change", () => {
  Ey(N.settingLanguage.value);
});
Cy(() => {
  for (const t of document.querySelectorAll("[data-effect-action]")) {
    const n = t.dataset.effectAction, o = y(n, { effect: t.dataset.effectType ?? "" });
    t.title = o;
    const r = t.querySelector(".sr-only");
    r && (r.textContent = o);
  }
  for (const t of document.querySelectorAll("[data-paint-label-key]")) {
    const n = y(t.dataset.paintLabelKey).toLowerCase();
    t.title = t instanceof HTMLInputElement ? y("canvas.noColor", { label: n }) : y("canvas.removeColor", { label: n });
  }
  for (const t of document.querySelectorAll("[data-resize-handle]"))
    t.setAttribute("aria-label", y("canvas.resizeHandle", { handle: t.dataset.resizeHandle ?? "" }));
  for (const t of document.querySelectorAll("[data-slot-name]"))
    t.title = y("slots.editHint", { name: t.dataset.slotName ?? "" });
  const e = N.canvasImage.dataset.previewName;
  e && (N.canvasImage.alt = y("canvas.previewAlt", { name: e })), k.document && (N.version.textContent = Ce(Le(k.document)), Wl(
    `${Ce(Math.round(k.document.canvas.width))} × ${Ce(Math.round(k.document.canvas.height))}`
  ), ts());
});
N.settingFollow.addEventListener("change", () => {
  lg(cg, N.settingFollow.checked ? "on" : "off");
});
N.settingsFontsOpen.addEventListener("click", () => {
  ht.close(), Re("fonts", () => Cs(!0));
});
const ug = "assemblash-update-banner-v1";
async function dg() {
  let e;
  try {
    e = await $v();
  } catch {
    return;
  }
  fg(e);
}
function fg(e) {
  Lv(e), N.settingUpdateCheck.checked = e.consent === "notify", Ov(e.consent === null);
  const t = ig(ug), n = e.newer && !!e.latest && t !== e.latest;
  kf(n && e.latest ? {
    version: e.latest,
    text: y("updates.versionAvailable", { latest: e.latest, current: e.current }),
    notesUrl: e.notesUrl ?? null
  } : null);
}
async function pg(e) {
  try {
    const t = await Pv(e);
    fg(t), ye(t.consent === "notify" ? y("updates.checkOn") : y("updates.checkOff"));
  } catch (t) {
    hn(y("updates.saveChoiceFailed"), t), dg();
  }
}
N.settingUpdateCheck.addEventListener("change", () => {
  pg(N.settingUpdateCheck.checked ? "notify" : "off");
});
N.settingsForm.addEventListener("submit", (e) => {
  e.submitter?.value === "cancel" && ht.close();
});
function uu() {
  if (!k.document || k.selection.length !== 1) return null;
  const e = k.selection[0];
  return Ge($e(k.document)).find(({ layer: t }) => t.id === e)?.layer ?? null;
}
function Kt() {
  if (!k.document) return [];
  const e = new Set(k.selection);
  return Ge($e(k.document)).map(({ layer: t }) => t).filter((t) => e.has(t.id));
}
function pr(e, t = !1) {
  const n = Ys(e);
  if (n && (!t || e.protected || e.readOnly)) return n;
  if (!k.document) return null;
  const o = Ge($e(k.document));
  let r = o.find((s) => s.layer.id === e.id)?.parent;
  for (; r; ) {
    const s = o.find((i) => i.layer.id === r);
    if (!s) break;
    const a = Ys(s.layer);
    if (a) return a;
    r = s.parent;
  }
  return null;
}
function lt(e) {
  return pr(e) === null;
}
function Tl() {
  if (!k.document || k.selection.length === 0) return !1;
  const e = Ge($e(k.document)), t = new Set(k.selection);
  return k.selection.every((n) => {
    const o = e.find((s) => s.layer.id === n);
    if (!o || !lt(o.layer) || !mu(e, o.parent) || o.layer.transform.width <= 0 || o.layer.transform.height <= 0) return !1;
    let r = o.parent;
    for (; r; ) {
      if (t.has(r)) return !1;
      r = e.find((s) => s.layer.id === r)?.parent ?? null;
    }
    return !0;
  });
}
function Fk(e, t) {
  let n = 0, o = { x: 0, y: 0 };
  const r = () => {
    window.clearTimeout(n), n = 0;
  };
  e.addEventListener("pointerdown", (s) => {
    s.pointerType !== "touch" && s.pointerType !== "pen" || (o = { x: s.clientX, y: s.clientY }, n = window.setTimeout(() => {
      os(o.x, o.y), navigator.vibrate?.(20);
    }, 550));
  }), e.addEventListener("pointermove", (s) => {
    Math.hypot(s.clientX - o.x, s.clientY - o.y) > 8 && r();
  }), e.addEventListener("pointerup", r), e.addEventListener("pointercancel", r);
}
let of = null, Ml;
const mg = "assemblash-pan-hint-v1";
function zk() {
  try {
    return window.sessionStorage.getItem(mg) !== null;
  } catch {
    return !1;
  }
}
function Bk() {
  window.clearTimeout(Ml), N.canvasHints.hidden = !0;
  try {
    window.sessionStorage.setItem(mg, "panned");
  } catch {
  }
}
function Vk() {
  !k.project || of === k.project || zk() || (of = k.project, N.canvasHints.hidden = !1, window.clearTimeout(Ml), Ml = window.setTimeout(() => {
    N.canvasHints.hidden = !0;
  }, 5e3));
}
let Al = 0;
async function Ue() {
  if (Je(), !k.project) return;
  const e = ++Al, t = await vr(k.project);
  e !== Al || !k.project || To(t);
}
function To(e) {
  const t = k.drag?.mode === "resize" ? k.drag : bn;
  t && (e.id !== k.document?.id || Le(e) !== t.version) && Je(), e !== sf && (sf = e, Eo += 1, Nf()), k.document = e, Ef(k.project, e), k.selection = k.selection.filter(
    (r) => Ge($e(e)).some(({ layer: s }) => s.id === r)
  ), N.version.textContent = Ce(Le(e)), N.canvasEmpty.hidden = !0, N.canvas.hidden = !1, N.canvasControlsRoot.hidden = !1, Vk(), Wl(
    `${Ce(Math.round(e.canvas.width))} × ${Ce(Math.round(e.canvas.height))}`
  ), k.slots = e.slots ?? [], Gt !== null && Le(e) !== Gt && _t();
  const n = `${k.project ?? ""}
${e.canvas.width}
${e.canvas.height}`, o = n !== Dl;
  Dl = n, ts(), yg(), o ? Qn() : Sg(), zt(), yt(), gt(), Hk().catch((r) => hn("presets", r)), nE().catch((r) => hn("history", r));
}
let Il = 0;
async function Hk() {
  if (!k.project) return;
  const e = ++Il, t = await qv(k.project);
  e === Il && (k.presets = t);
}
const qk = 110, hg = 96, Wk = 96;
let Xt = null, kn = 0, Qo = 0, gg = 1, Xr = { x: 0, y: 0 }, du = null, Ko = null, Dl = null;
function Lt() {
  N.canvas.dataset.view = Xt !== null || Qo !== 0 ? "moving" : ri.pendingKey !== null || Fn.pendingKey !== null ? "loading" : "settled";
}
const ri = new Fh({ onIdle: Lt }), Fn = new Fh({ onIdle: Lt });
let rf = 0, fu = null, Eo = 0, sf = null, Jr = !1, af = null, bo = null, wo = null;
async function vg() {
  await Promise.all([ri.idle(), Fn.idle()]);
}
function yg() {
  if (!k.project || !k.document) return;
  const e = k.project, t = Le(k.document), n = Eo, o = Nr();
  fu = o, rf += 1, ri.request(`${e}
${t}
${o}
${rf}`, async (r) => {
    let s;
    try {
      s = await So(Hr(e, t, o, { encode: "fast" }), r);
    } catch (c) {
      !r.aborted && !Rf(c) && hn("preview", c);
      return;
    }
    const a = k.document;
    if (r.aborted || k.project !== e || !a || Eo !== n) {
      URL.revokeObjectURL(s);
      return;
    }
    const i = N.canvasImage.src;
    N.canvasImage.src = s, i.startsWith("blob:") && URL.revokeObjectURL(i), bo = { project: e, revision: n, scale: o }, !k.drag && (Gt === null || t >= Gt) && _t(), N.canvasImage.dataset.previewName = a.name ?? e, N.canvasImage.alt = y("canvas.previewAlt", { name: a.name ?? e }), wo && !wg() && ai(), xg(), Rk();
  }), Lt();
}
function Uk() {
  !k.document || Nr() === fu || yg();
}
function pu() {
  const e = window.getComputedStyle(N.stage), t = (n) => {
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
function ys(e = pu()) {
  if (!k.document) return 1;
  const t = Math.max(1, N.stageViewport.clientWidth - e.left - e.right), n = Math.max(1, N.stageViewport.clientHeight - e.top - e.bottom);
  return Math.min(
    t / k.document.canvas.width,
    n / k.document.canvas.height,
    1
  );
}
function si() {
  return k.zoom ?? ys();
}
function Nr() {
  if (!k.document) return 1;
  const e = Math.max(1, window.devicePixelRatio || 1);
  return qC(k.document.canvas, si() * e);
}
function bg() {
  return gg * (window.devicePixelRatio || 1);
}
function wg() {
  return !Jr || !k.document || N.canvas.hidden ? !1 : WC(Nr(), bg());
}
function ai() {
  const e = wo;
  wo = null, e && (e.image.remove(), URL.revokeObjectURL(e.url));
}
function xg() {
  const e = wo;
  if (!e) return;
  const t = k.document !== null && e.project === k.project && e.revision === Eo, n = bo !== null && bo.project === e.project && bo.revision === e.revision;
  e.image.hidden = !(t || n);
}
function lf() {
  Jr && (Jr = !1, console.warn("the engine does not render preview regions; the editor shows the whole-canvas preview only"), ai());
}
function Sg() {
  if (!k.project || !k.document || N.canvas.hidden || !wg()) {
    Fn.cancel();
    const f = k.document ? Nr() : 0;
    (!Jr || !k.document || N.canvas.hidden || bo !== null && bo.scale >= f) && ai(), Lt();
    return;
  }
  const e = k.project, t = { width: k.document.canvas.width, height: k.document.canvas.height }, n = Le(k.document), o = Eo, r = window.devicePixelRatio || 1, s = bg(), a = UC(t, Ig(N.canvas), es()), i = a && KC(t, a, s, Math.round(Wk * r));
  if (!a || !i) {
    Fn.cancel(), Lt();
    return;
  }
  const c = wo;
  if (c && c.project === e && c.revision === o && Math.abs(c.region.scale - i.scale) <= i.scale * 1e-9 && GC(c.region, a, t, 0.5 / i.scale)) {
    Fn.cancel(), Lt();
    return;
  }
  const u = [e, o, i.scale, i.x, i.y, i.w, i.h].join(`
`);
  if (u === af) {
    Fn.cancel(), Lt();
    return;
  }
  Fn.request(u, async (f) => {
    let m;
    try {
      const w = await ss(
        Hr(e, n, i.scale, { region: i, encode: "fast" }),
        f
      ), j = JC(new Uint8Array(await w.slice(0, 24).arrayBuffer()));
      if (j && !Vd(j, i.pixels)) {
        lf();
        return;
      }
      m = URL.createObjectURL(w);
    } catch (w) {
      if (f.aborted || Rf(w)) return;
      w instanceof vt && w.code === "previewTooLarge" ? af = u : hn("preview", w);
      return;
    }
    const d = document.createElement("img");
    d.id = "canvas-region", d.alt = "", d.draggable = !1, d.src = m;
    const h = await d.decode().then(() => !0, () => !1), g = f.aborted || k.project !== e || !k.document || Eo !== o, v = h && Vd({ width: d.naturalWidth, height: d.naturalHeight }, i.pixels);
    if (h && !v && lf(), g || !v) {
      URL.revokeObjectURL(m);
      return;
    }
    d.style.left = `${i.x / t.width * 100}%`, d.style.top = `${i.y / t.height * 100}%`, d.style.width = `${i.w / t.width * 100}%`, d.style.height = `${i.h / t.height * 100}%`, d.dataset.version = String(n), d.dataset.scale = String(i.scale), d.dataset.region = [i.x, i.y, i.w, i.h].join(",");
    const b = wo;
    wo = { project: e, revision: o, region: i, url: m, image: d }, xg(), N.canvasImage.after(d), b && (b.image.remove(), URL.revokeObjectURL(b.url));
  }), Lt();
}
function Kk() {
  Uk(), Sg();
}
function zt() {
  Dk.setSnapshot({
    document: k.document,
    selectedIds: k.selection,
    query: Yr,
    history: ms,
    dock: hs,
    thumbnails: Gk()
  });
}
let cf = null, uf = null;
function Gk() {
  return k.project !== cf && (cf = k.project, Gv(k.project)), !k.project || !k.document || (k.document !== uf && (uf = k.document, Nf()), Ge($e(k.document)).length > Yv) ? null : {
    project: k.project,
    version: Le(k.document),
    canvas: { width: k.document.canvas.width, height: k.document.canvas.height }
  };
}
function Zr(e, t) {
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
function mu(e, t) {
  let n = t;
  for (; n; ) {
    const o = e.find((r) => r.layer.id === n);
    if (!o || o.layer.transform.flipHorizontal || o.layer.transform.flipVertical) return null;
    n = o.parent;
  }
  return Zr(e, t);
}
function yt() {
  if (N.overlay.replaceChildren(), !k.document) return;
  const { width: e, height: t } = k.document.canvas, n = Ge($e(k.document)), o = n.flatMap(({ layer: c, parent: u }) => {
    const f = mu(n, u);
    return f ? [{
      layer: c,
      x: c.transform.x + f.x,
      y: c.transform.y + f.y,
      width: c.transform.width,
      height: c.transform.height
    }] : [];
  });
  for (const c of o) {
    const u = document.createElement("div");
    u.className = "layer-hitbox", u.dataset.id = c.layer.id, u.style.left = `${c.x / e * 100}%`, u.style.top = `${c.y / t * 100}%`, u.style.width = `${c.width / e * 100}%`, u.style.height = `${c.height / t * 100}%`, u.style.transformOrigin = "center", u.style.transform = `rotate(${c.layer.transform.rotation ?? 0}deg)`, u.addEventListener("pointerdown", (f) => {
      f.shiftKey || f.ctrlKey || f.metaKey ? k.selection = k.selection.includes(c.layer.id) ? k.selection.filter((m) => m !== c.layer.id) : [...k.selection, c.layer.id] : k.selection.includes(c.layer.id) || (k.selection = [c.layer.id]), zt(), gt(), yt();
    }), u.addEventListener("dblclick", (f) => {
      f.stopPropagation(), c.layer.type === "text" && mr(c.layer);
    }), u.addEventListener("contextmenu", (f) => {
      f.preventDefault(), k.selection.includes(c.layer.id) || (k.selection = [c.layer.id]), zt(), gt(), yt(), os(f.clientX, f.clientY);
    }), Fk(u), N.overlay.append(u);
  }
  const r = o.filter(({ layer: c }) => k.selection.includes(c.id));
  if (r.length === 0) return;
  Ng(r.map(({ layer: c }) => c.id));
  const s = r.length === 1 ? {
    x: r[0].x,
    y: r[0].y,
    width: r[0].width,
    height: r[0].height
  } : tu(r.map((c) => ({
    x: c.x,
    y: c.y,
    width: c.width,
    height: c.height,
    rotation: c.layer.transform.rotation ?? 0
  }))), a = document.createElement("div");
  if (a.className = "handle-box", a.style.left = `${s.x / e * 100}%`, a.style.top = `${s.y / t * 100}%`, a.style.width = `${s.width / e * 100}%`, a.style.height = `${s.height / t * 100}%`, a.style.transformOrigin = "center", r.length === 1 && (a.style.transform = `rotate(${r[0]?.layer.transform.rotation ?? 0}deg)`), a.dataset.ids = k.selection.join(","), a.addEventListener("contextmenu", (c) => {
    c.preventDefault(), c.stopPropagation(), os(c.clientX, c.clientY);
  }), r.every(({ layer: c }) => lt(c))) {
    a.addEventListener("pointerdown", (u) => Gi(u, r, s, "move")), a.addEventListener("dblclick", (u) => {
      u.stopPropagation();
      const f = r.length === 1 && r[0]?.layer.type === "text" ? r[0].layer : null;
      f && mr(f);
    }), Tl() || (a.title = y("canvas.resizeUnavailable"));
    for (const u of Tl() ? ["nw", "n", "ne", "e", "se", "s", "sw", "w"] : []) {
      const f = document.createElement("button");
      f.type = "button", f.className = `resize-handle handle-${u}`, f.dataset.handle = u, f.dataset.resizeHandle = u, f.setAttribute("aria-label", y("canvas.resizeHandle", { handle: u })), f.title = y("canvas.resizeHelp"), f.setAttribute("aria-description", f.title), f.dataset.i18nAttr = "title:canvas.resizeHelp;aria-description:canvas.resizeHelp", f.addEventListener("pointerdown", (m) => {
        m.stopPropagation(), Gi(m, r, s, "resize", u);
      }), a.append(f);
    }
    const c = document.createElement("button");
    c.type = "button", c.className = "rotation-handle", c.setAttribute("aria-label", y("canvas.rotateSelection")), c.dataset.i18nAttr = "aria-label:canvas.rotateSelection", c.innerHTML = '<i class="ph ph-arrow-clockwise" aria-hidden="true"></i>', c.addEventListener("pointerdown", (u) => {
      u.stopPropagation(), Gi(u, r, s, "rotate");
    }), a.append(c);
  } else
    a.classList.add("guarded"), a.title = r.map(({ layer: c }) => pr(c)).filter(Boolean).join("; ");
  N.overlay.append(a);
}
function Yk(e) {
  if (!k.document) return;
  const t = k.document.canvas, n = document.createElement("form");
  n.id = "canvas-settings", n.className = "canvas-settings", n.setAttribute("aria-label", y("canvas.settingsLabel")), n.innerHTML = [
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
  const o = n.querySelector("#canvas-width-mount"), r = n.querySelector("#canvas-height-mount");
  let s = null, a = null, i = null;
  Se.push(ft(o, {
    id: "canvas-width",
    label: () => y("canvas.widthPx"),
    value: String(t.width),
    type: "number",
    min: 0,
    step: "any",
    onMount: (T) => {
      s = T, E();
    },
    onCommit: () => {
    }
  })), Se.push(ft(r, {
    id: "canvas-height",
    label: () => y("canvas.heightPx"),
    value: String(t.height),
    type: "number",
    min: 0,
    step: "any",
    onMount: (T) => {
      a = T, E();
    },
    onCommit: () => {
    }
  }));
  const c = n.querySelector("#canvas-transparent-mount"), u = n.querySelector("#canvas-size-anchor-grid"), f = n.querySelector(".canvas-anchor-fieldset"), m = n.querySelector("#canvas-apply-mount");
  let d = t.background ?? "#ffffff", h = t.backgroundImage ?? null, g = t.background == null, v = "top-left";
  Gs(
    n.querySelector("#canvas-background-paint"),
    "canvas-background",
    y("common.background"),
    d,
    !1,
    (T) => {
      d = T, g = !1, j(), E();
    }
  );
  const b = () => ({
    id: "canvas-transparent",
    label: () => y("canvas.transparentBackground"),
    checked: g,
    onChange(T) {
      g = T, E();
    }
  });
  let w = Fr(c, b());
  Se.push(() => w());
  function j() {
    Jl(() => {
      w(), w = Fr(c, b());
    });
  }
  const S = rk(u, v, !0, (T) => {
    v = T, E();
  });
  Se.push(S.destroy), Se.push(tk(n.querySelector("#canvas-background-image-mount"), {
    assets: k.document.assets ?? [],
    value: h,
    onChange(T) {
      h = T, pe(T ? "set canvas background image" : "clear canvas background image", T ? { op: "updateCanvas", backgroundImage: T } : { op: "updateCanvas", clearBackgroundImage: !0 });
    },
    onUpload(T) {
      const D = k.project;
      D && Re("upload canvas background image", async () => {
        const x = await Vl(D, T), M = {
          op: "updateCanvas",
          backgroundImage: { asset: x.asset.id, fit: h?.fit ?? "fill" }
        }, O = await ro(D, M, x.version);
        ye(y("status.editDone", { version: O.version })), O.document ? To(O.document) : await Ue();
      });
    }
  })), Se.push(it(m, {
    id: "canvas-apply",
    type: "submit",
    label: () => y("canvas.applyChanges"),
    className: "primary",
    disabled: !0,
    onMount: (T) => {
      i = T, E();
    },
    onClick: () => {
    }
  }));
  const C = () => !!(s && a && (Number(s.value) !== t.width || Number(a.value) !== t.height));
  function E() {
    if (!(!s || !a || !i)) {
      for (const T of [s, a])
        T.setCustomValidity(Number.isFinite(T.valueAsNumber) && T.valueAsNumber > 0 ? "" : y("canvas.invalidDimension"));
      f.disabled = !C(), S.setState(v, !C()), i.disabled = !C() && df(g ? null : d, t.background ?? null);
    }
  }
  n.addEventListener("input", E), n.addEventListener("change", E), n.addEventListener("submit", (T) => {
    if (T.preventDefault(), E(), !i || i.disabled || !n.reportValidity() || !s || !a) return;
    const D = g ? null : d, x = {
      op: "updateCanvas",
      ...C() ? { width: Number(s.value), height: Number(a.value), anchor: v } : {},
      ...df(D, t.background ?? null) ? {} : { background: D }
    };
    i.disabled = !0, pe("update canvas", x);
  }), E(), e.append(n);
}
function Qr(e, t) {
  const n = Ck(
    e,
    t,
    !["Clip and mirror", "Appearance", "Effects", "Presets", "Slots"].includes(t)
  );
  return jg.push(n.destroy), n.body;
}
const Cg = [], Se = [], jg = [];
let Vn = 0;
function Gs(e, t, n, o, r, s, a, i, c = !1) {
  Se.push(Wj(e, { id: t, label: n, value: o, disabled: r, onCommit: s, className: a, clear: i, compact: c }));
}
function df(e, t) {
  return JSON.stringify(e) === JSON.stringify(t);
}
function ff(e, t) {
  const n = ij({ store: () => mo }, (o) => {
    pe("change font", { op: "update", id: e.id, fontFamily: o });
  });
  return Cg.push(n), n.setFamily(e.fontFamily), n.setDisabled(t), n;
}
let pf = "";
function Xk(e) {
  const t = e.map((n) => n.id).join(",");
  t !== pf && e.length === 1 && e[0]?.type === "text" && (Mr("properties"), window.matchMedia("(max-width: 720px)").matches && !er() && Mo(!0)), pf = t;
}
function gt() {
  Jl(Jk);
}
function Jk() {
  for (const x of Cg.splice(0)) x.destroy();
  for (const x of Se.splice(0)) x();
  for (const x of jg.splice(0)) x();
  Sl(N.inspector), Sl(N.advancedInspector), N.inspector.replaceChildren(), N.advancedInspector.replaceChildren();
  let e = N.advancedInspector;
  const t = (x) => (e = Qr(N.advancedInspector, x), e), n = Kt(), o = n.length === 1 ? n[0] ?? null : null;
  Xk(n);
  const r = n.map((x) => x.id).join(",");
  if (r !== nf && (Ln.clear(), nf = r), N.deleteLayer.disabled = n.length === 0 || n.some((x) => !lt(x)), N.groupLayers.disabled = n.length < 2 || n.some((x) => !lt(x)), bu(n), N.inspector.hidden = n.length === 0, n.length === 0) {
    const x = document.createElement("p");
    if (x.className = "empty-panel-copy", x.dataset.i18n = k.document ? "editor.setCanvasHint" : "editor.openProjectHint", x.textContent = y(k.document ? "editor.setCanvasHint" : "editor.openProjectHint"), e.append(x), k.document) {
      const M = Qr(N.advancedInspector, "Canvas");
      Yk(M);
    }
    return;
  }
  const s = n.some((x) => !lt(x));
  let a = 0;
  const i = (x, M, O, _ = s, B = "toolbar-action", F, L = !1) => {
    const V = document.createElement("span");
    return V.className = "inspector-button-host", V.style.display = "contents", Se.push(it(V, {
      id: `inspector-action-${++a}`,
      label: () => y(x),
      icon: M,
      className: B,
      iconOnly: L,
      tooltip: !0,
      disabled: _,
      onMount(A) {
        F?.(A);
      },
      onClick: O
    })), V;
  };
  if (o?.type === "text") {
    const x = document.createElement("label");
    x.className = "toolbar-field toolbar-font", x.append(tf("editor.fontFamily")), x.firstElementChild?.classList.add("sr-only");
    const M = ff(o, s);
    x.append(M.root), N.inspector.append(x);
    const O = document.createElement("span");
    O.className = "toolbar-field toolbar-number", Se.push(ft(O, {
      id: "toolbar-font-size",
      label: () => y("editor.fontSize"),
      title: () => y("editor.fontSize"),
      value: String(o.fontSize),
      type: "number",
      size: "xs",
      min: 1,
      disabled: s,
      className: "toolbar-font-size",
      onCommit: (F) => {
        pe("change font size", {
          op: "update",
          id: o.id,
          fontSize: Number(F)
        });
      }
    })), N.inspector.append(O);
    const _ = document.createElement("div");
    _.className = "toolbar-paint", Gs(
      _,
      "text-color",
      y("editor.textColour"),
      o.color ?? "#000000",
      s,
      (F) => {
        pe("change colour", { op: "update", id: o.id, color: F });
      },
      "toolbar-colour",
      void 0,
      !0
    ), N.inspector.append(_);
    for (const [F, L] of [
      ["left", "ph-text-align-left"],
      ["center", "ph-text-align-center"],
      ["right", "ph-text-align-right"],
      ["justify", "ph-text-align-justify"]
    ]) {
      const V = {
        left: "editor.alignLeft",
        center: "editor.alignCenter",
        right: "editor.alignRight",
        justify: "editor.alignJustify"
      }[F], A = i(V, L, () => {
        pe(`align text ${F}`, { op: "update", id: o.id, align: F });
      }, s, "icon-button toolbar-icon", (R) => {
        const P = (o.align ?? "left") === F;
        R.dataset.textAlign = F, R.classList.toggle("selected", P), R.setAttribute("aria-pressed", String(P));
      }, !0);
      N.inspector.append(A);
    }
    const B = document.createElement("span");
    B.className = "toolbar-divider", N.inspector.append(B);
  } else {
    const x = document.createElement("span");
    x.className = "selection-label", n.length === 1 ? x.textContent = o?.type ?? y("editor.layerGeneric") : (x.dataset.i18nCount = "editor.layerCount", x.dataset.count = String(n.length), x.textContent = Nt("editor.layerCount", n.length)), N.inspector.append(x);
  }
  const c = n.map((x) => x.id);
  if (N.inspector.append(
    i("editor.centreHorizontally", "ph-align-center-horizontal", () => {
      pe("centre horizontally", { op: "centerOnCanvas", ids: c, axis: "horizontal" });
    }, s, "toolbar-action toolbar-compact"),
    i("editor.centreVertically", "ph-align-center-vertical", () => {
      pe("centre vertically", { op: "centerOnCanvas", ids: c, axis: "vertical" });
    }, s, "toolbar-action toolbar-compact"),
    i("position.title", "ph-bounding-box", () => eo(), !1, "toolbar-action position-button")
  ), c.length > 1 && N.inspector.append(i("layers.groupButton", "ph-stack", () => {
    pe("group", { op: "group", ids: c });
  })), N.inspector.append(i("editor.duplicate", "ph-copy", () => {
    Tt("duplicate", c.map((x) => ({ op: "duplicate", id: x })));
  })), !o) {
    const x = document.createElement("p");
    x.className = "empty-panel-copy";
    const M = n.filter((_) => _.type === "text"), O = M.length > 1 && new Set(M.map((_) => _.fontFamily)).size > 1;
    x.dataset.i18n = O ? "properties.mixedFonts" : "editor.selectionCountHint", x.textContent = O ? y("properties.mixedFonts") : y("editor.selectionCountHint", { count: n.length }), e.append(x);
    return;
  }
  const u = pr(o);
  if (u) {
    const x = document.createElement("p");
    x.className = "guarded-note", x.textContent = u, e.append(x);
  }
  const f = (x, M, O, _ = "number", B, F, L = !1) => {
    const V = document.createElement("div");
    V.className = "field", Se.push(ft(V, {
      id: F ?? `field-${x.replaceAll(".", "-")}`,
      label: () => y(x),
      value: M,
      type: _,
      className: F,
      disabled: u !== null || L,
      list: B,
      onCommit(A) {
        if (A === M) return;
        const R = O(A);
        R && pe(`change ${y(x)}`, R);
      }
    })), e.append(V);
  }, m = (x, M, O, _, B, F = !1) => {
    const L = document.createElement("div");
    L.className = "field", Se.push(ft(L, {
      id: M,
      label: () => y(x),
      value: O,
      className: M,
      disabled: u !== null || F,
      options: _,
      onCommit: B
    })), e.append(L);
  }, d = (x, M, O, _, B) => {
    const F = document.createElement("div");
    F.className = "field paint-field", Gs(
      F,
      M,
      y(x),
      O,
      u !== null,
      (L) => {
        pe(`change ${y(x)}`, _(L));
      },
      M,
      B ? {
        label: y("canvas.none"),
        className: B.className,
        title: y("canvas.removeColor", { label: y(x).toLowerCase() }),
        disabled: B.disabled,
        onClear: B.onClear
      } : void 0
    ), e.append(F);
  };
  if (o.type === "text") {
    e = t("Typography");
    const x = document.createElement("span");
    x.style.display = "contents", Se.push(it(x, {
      id: "edit-layer-text",
      label: () => y("canvas.editText"),
      icon: "ph-pencil-simple",
      className: "wide-action edit-text-button",
      disabled: u !== null,
      onClick: () => mr(o)
    })), e.append(x);
    const M = mo.families.includes(o.fontFamily), O = document.createElement("div");
    O.className = "current-font-summary";
    const _ = document.createElement("strong");
    _.className = "current-font-family", _.textContent = o.fontFamily;
    const B = document.createElement("span");
    if (B.className = "current-font-face", B.textContent = `${o.fontWeight ?? 400} · ${o.fontStyle ?? "normal"} · ${o.fontSize} px`, O.append(_, B), M) {
      const I = document.createElement("span");
      I.className = "current-font-specimen";
      const z = mo.faces.find(
        (H) => H.family === o.fontFamily && H.weight === (o.fontWeight ?? 400) && H.style === (o.fontStyle ?? "normal")
      );
      if (z)
        Bh(I, z);
      else {
        const H = document.createElement("span");
        H.className = "font-specimen-status", H.textContent = y("fonts.previewUnavailable"), I.append(H);
      }
      O.append(I);
    } else {
      const I = document.createElement("p");
      I.className = "current-font-status", I.dataset.i18n = "properties.fontMissing", I.textContent = y("properties.fontMissing");
      const z = document.createElement("span");
      z.style.display = "contents", Se.push(it(z, {
        id: "install-fonts",
        label: () => y("fonts.installFonts"),
        className: "small",
        onClick: () => {
          Re("fonts", () => Cs(!0));
        }
      })), O.append(I, z);
    }
    e.append(O);
    const F = document.createElement("label");
    F.className = "field", F.append(tf("properties.font"));
    const L = ff(o, u !== null);
    F.append(L.root), e.append(F), f("properties.fontSize", String(o.fontSize), (I) => ({ op: "update", id: o.id, fontSize: Number(I) })), f("properties.lineHeight", String(o.lineHeight ?? 1.2), (I) => ({ op: "update", id: o.id, lineHeight: Number(I) })), f("properties.paragraphSpacing", String(o.paragraphSpacing ?? 0), (I) => ({ op: "update", id: o.id, paragraphSpacing: Number(I) }));
    const V = Vh(o.fontFamily, mo.faces);
    if (V.length) {
      const I = o.fontWeight ?? 400, z = o.fontStyle ?? "normal", H = [.../* @__PURE__ */ new Set([
        ...V.filter((q) => q.style === z).map((q) => q.weight),
        I
      ])].sort((q, G) => q - G);
      m(
        "properties.weight",
        "font-weight",
        String(I),
        H.map((q) => ({ value: String(q), label: String(q) })),
        (q) => {
          pe("change Weight", { op: "update", id: o.id, fontWeight: Number(q) });
        }
      );
    } else
      f("properties.weight", String(o.fontWeight ?? 400), (I) => ({ op: "update", id: o.id, fontWeight: Number(I) }));
    f("properties.letterSpacing", String(o.letterSpacing ?? 0), (I) => ({ op: "update", id: o.id, letterSpacing: Number(I) }));
    const A = o.fontStyle ?? "normal", R = o.fontWeight ?? 400, P = V.filter((I) => I.weight === R).map((I) => I.style === "oblique" ? "italic" : I.style), $ = V.length ? [.../* @__PURE__ */ new Set([...P, A])] : [A];
    if (m(
      "properties.style",
      "font-style",
      o.fontStyle ?? "normal",
      $.map((I) => ({ value: I, label: I })),
      (I) => {
        pe("change font style", { op: "update", id: o.id, fontStyle: I });
      }
    ), m(
      "properties.verticalAlign",
      "vertical-align",
      o.verticalAlign ?? "top",
      ["top", "middle", "bottom"].map((I) => ({ value: I, label: I })),
      (I) => {
        pe("change vertical align", { op: "update", id: o.id, verticalAlign: I });
      }
    ), d(
      "properties.colour",
      "text-fill",
      o.color ?? "#000000",
      (I) => ({ op: "update", id: o.id, color: I })
    ), d(
      "properties.strokeColour",
      "text-stroke",
      o.stroke?.color ?? "#000000",
      (I) => ({ op: "update", id: o.id, stroke: { color: I, width: o.stroke?.width ?? 1 } }),
      { className: "text-stroke-none", disabled: !o.stroke, onClear: () => {
        pe("clear text stroke", { op: "update", id: o.id, stroke: null });
      } }
    ), f("properties.strokeWidth", String(o.stroke?.width ?? 1), (I) => ({ op: "update", id: o.id, stroke: { color: o.stroke?.color ?? "#000000", width: Number(I) } })), k.project && k.document) {
      const I = gf(k.project, k.document, o), z = document.createElement("div");
      e.append(z), Se.push(Zj(z, {
        capture: I,
        layer: o,
        drafts: kl,
        disabled: u !== null,
        fonts: { store: () => mo },
        submit: rE,
        reload: async () => {
          const H = await vn.outcome("reload runs", async () => {
            if (k.project !== I.project || k.document?.id !== I.document) throw new Error(y("runs.notSent"));
            const q = await vr(I.project);
            if (k.project !== I.project || k.document?.id !== I.document) throw new Error(y("runs.notSent"));
            const G = Ge($e(q)).find((re) => re.layer.id === I.layer)?.layer;
            if (!G || G.type !== "text") throw new Error(y("runs.notSent"));
            kl.set(ou(I), Zh(gf(I.project, q, G))), To(q);
          });
          return H.status === "refused" ? String(H.error) : null;
        }
      }));
    }
  }
  t("Transform");
  const h = document.createElement("div");
  h.className = "property-grid";
  const g = (x, M, O) => {
    const _ = `transform-${x.split(".").at(-1)}`, B = document.createElement("div");
    B.className = "field", Se.push(ft(B, {
      id: _,
      label: () => y(x),
      value: M,
      type: "number",
      className: _,
      disabled: u !== null,
      onCommit(F) {
        const L = O(F);
        L && pe(`change ${y(x)}`, L);
      }
    })), h.append(B);
  }, v = o.transform;
  if (g("properties.x", String(v.x), (x) => mf(o, Number(x), v.y)), g("properties.y", String(v.y), (x) => mf(o, v.x, Number(x))), g("properties.width", String(v.width), (x) => hf(o, Number(x), v.height)), g("properties.height", String(v.height), (x) => hf(o, v.width, Number(x))), g("properties.rotation", String(v.rotation ?? 0), (x) => ({ op: "rotate", id: o.id, degrees: Number(x) })), g("properties.opacity", String(o.opacity ?? 1), (x) => ({ op: "update", id: o.id, opacity: Number(x) })), e.append(h), (o.type === "image" || o.type === "svg") && (e = t("Media"), m(
    "properties.fit",
    "layer-fit",
    o.fit ?? "fill",
    dy.map((x) => ({ value: x, label: x })),
    (x) => {
      pe("change fit", { op: "update", id: o.id, fit: x });
    }
  ), o.type === "image")) {
    const x = Ak(o), M = Ik(o), O = M?.width ?? null, _ = M?.height ?? null, B = typeof O == "number" && O > 0 && typeof _ == "number" && _ > 0, F = document.createElement("p");
    F.className = "hint";
    const L = B ? "canvas.cropAvailableHint" : "canvas.cropUnavailableHint";
    F.dataset.i18n = L, F.textContent = y(L), e.append(F);
    const V = x ?? { x: 0, y: 0, width: O ?? 0, height: _ ?? 0 }, A = (I, z, H, q) => {
      f(I, String(H), (G) => q(Number(G)), "number", void 0, z, !B);
    }, R = (I) => !Number.isFinite(I.x) || !Number.isFinite(I.y) || !(I.width > 0) || !(I.height > 0) ? null : { op: "update", id: o.id, crop: I };
    A("canvas.cropX", "crop-x", V.x, (I) => R({ ...V, x: I })), A("canvas.cropY", "crop-y", V.y, (I) => R({ ...V, y: I })), A("canvas.cropWidth", "crop-width", V.width, (I) => R({ ...V, width: I })), A("canvas.cropHeight", "crop-height", V.height, (I) => R({ ...V, height: I }));
    const P = document.createElement("div");
    P.className = "field";
    const $ = document.createElement("span");
    $.style.display = "contents", Se.push(it($, {
      id: "clear-image-crop",
      label: () => y("canvas.clearCrop"),
      title: () => y("canvas.wholeImage"),
      className: "small crop-clear",
      disabled: u !== null || x === null,
      onClick: () => {
        pe("clear crop", { op: "update", id: o.id, crop: null });
      }
    })), P.append($), e.append(P);
  }
  const b = Xv(o);
  if (b) {
    e = t("Generated");
    const x = document.createElement("p");
    if (x.className = "hint", x.dataset.i18n = "generated.inspectorHint", x.textContent = y("generated.inspectorHint"), e.append(x), b.kind === "chart") {
      const _ = typeof b.spec.type == "string" ? b.spec.type : "bar";
      m(
        "generated.chartType",
        "generated-layer-chart-type",
        _,
        Cf.map((B) => ({ value: B, label: y(Gh[B]) })),
        (B) => {
          B !== _ && Re("change chart type", async () => {
            if (!k.project || !k.document) return;
            const F = await Iu(
              k.project,
              o.id,
              { chartType: B },
              Le(k.document)
            );
            ye(y("generated.regeneratedVersion", { version: F.version })), await Ue();
          });
        }
      );
    }
    const M = document.createElement("div");
    M.className = "field";
    const O = document.createElement("span");
    O.style.display = "contents", Se.push(it(O, {
      id: "generated-layer-replace-spec",
      label: () => y("generated.replaceSpec"),
      title: () => y("generated.replaceSpecTitle"),
      className: "small",
      disabled: u !== null,
      onClick: () => rg.replace(b.kind, b.spec, (_) => Kg("replace generated spec", async () => {
        if (!k.project || !k.document || !("spec" in _)) return;
        const B = await Iu(
          k.project,
          o.id,
          { spec: _.spec },
          Le(k.document)
        );
        ye(y("generated.regeneratedVersion", { version: B.version })), await Ue();
      }))
    })), M.append(O), e.append(M);
  }
  if (o.type === "shape") {
    e = t("Shape");
    const x = jf(o), M = o.stroke?.color ?? ng, O = o.stroke?.width ?? og, _ = (I, z, H, q, G, re) => {
      const se = document.createElement("div");
      se.className = "field shape-field";
      const te = document.createElement("span");
      te.dataset.i18n = I, te.textContent = y(I);
      const Q = document.createElement("span");
      Q.className = "shape-paint", Gs(
        Q,
        z,
        y(I),
        H,
        u !== null,
        (fe) => {
          pe(`change ${y(I)}`, G(fe));
        },
        z,
        {
          label: y("canvas.none"),
          className: `small ${z}-none`,
          title: y("canvas.removeColor", { label: y(I).toLowerCase() }),
          disabled: !q,
          onClear: () => {
            pe(`clear ${y(I)}`, re());
          }
        }
      ), q || (Q.title = y("canvas.noColor", { label: y(I).toLowerCase() })), se.append(te, Q), e.append(se);
    };
    _(
      "properties.fill",
      "shape-fill",
      o.fill ?? lu,
      !!o.fill,
      (I) => ({ op: "update", id: o.id, fill: I }),
      () => ({ op: "update", id: o.id, fill: null })
    ), _(
      "properties.stroke",
      "shape-stroke",
      M,
      !!o.stroke,
      (I) => ({ op: "update", id: o.id, stroke: { color: I, width: O } }),
      () => ({ op: "update", id: o.id, stroke: null })
    ), f(
      "properties.strokeWidth",
      String(O),
      (I) => ({
        op: "update",
        id: o.id,
        stroke: { color: M, width: Number(I) }
      }),
      "number",
      void 0,
      "shape-stroke-width"
    ), x === "rect" && f(
      "properties.cornerRadius",
      String(Jv(o)),
      (I) => ({ op: "update", id: o.id, cornerRadius: Number(I) }),
      "number",
      void 0,
      "shape-corner-radius"
    );
    const B = (I, z) => {
      const H = Ln.get(z);
      if (!H) return;
      const q = document.createElement("span");
      q.className = `control-error ${z}-note`, q.textContent = H, I.append(q);
    }, F = (I) => (z) => {
      Ln.set(
        I,
        z instanceof vt ? vs(z) : String(z)
      ), gt();
    }, L = document.createElement("div");
    L.className = "field shape-field shape-path";
    const V = o.shape, A = x === "path" && typeof V.d == "string" ? V.d : "";
    Se.push(ft(L, {
      id: "shape-path-d",
      label: () => y("canvas.pathData"),
      type: "textarea",
      value: A,
      className: "shape-path-d",
      rows: 3,
      maxLength: 2048,
      disabled: u !== null,
      onCommit: (I) => {
        const z = I.trim();
        !z || z === A || (Ln.delete("path-d"), pe("set path data", {
          op: "update",
          id: o.id,
          shape: { kind: "path", d: z }
        }, F("path-d")));
      }
    })), B(L, "path-d"), e.append(L);
    const R = document.createElement("div");
    R.className = "field shape-field shape-dash-row";
    const P = (o.stroke?.dashArray ?? []).join(", ");
    Se.push(ft(R, {
      id: "shape-dash",
      label: () => y("canvas.dashPattern"),
      type: "text",
      value: P,
      className: "shape-dash",
      placeholder: y("canvas.dashExample"),
      disabled: u !== null,
      onCommit: (I) => {
        const z = I.trim();
        Ln.delete("dash");
        const H = z ? z.split(",").map((G) => Number(G.trim())) : [];
        if (H.some((G) => !Number.isFinite(G) || G <= 0)) {
          Ln.set("dash", y("canvas.dashPositiveError")), gt();
          return;
        }
        if (H.length > Du) {
          Ln.set("dash", y("canvas.dashMaxError", { count: Du })), gt();
          return;
        }
        const q = {
          ...o.stroke ?? { color: M, width: O },
          dashArray: H.length ? H : null
        };
        pe("change dash pattern", { op: "update", id: o.id, stroke: q }, F("dash"));
      }
    })), B(R, "dash"), e.append(R);
    const $ = (I, z, H, q) => {
      const G = o.stroke?.[H], re = typeof G == "string" ? G : null, se = re && !q.includes(re) ? [...q, re] : [...q];
      m(I, z, re ?? q[0] ?? "", se.map((te) => ({ value: te, label: te })), (te) => {
        const Q = {
          ...o.stroke ?? { color: M, width: O },
          [H]: te
        };
        pe(`change ${y(I).toLowerCase()}`, { op: "update", id: o.id, stroke: Q });
      });
    };
    if ($("properties.lineCap", "shape-stroke-cap", "lineCap", ["butt", "round", "square"]), $("properties.lineJoin", "shape-stroke-join", "lineJoin", ["miter", "round", "bevel"]), x === "line") {
      const I = (z, H, q) => {
        const G = V[q], re = typeof G == "string" && G !== "none" && !["arrow", "circle"].includes(G) ? ["none", "arrow", "circle", G] : ["none", "arrow", "circle"];
        m(
          z,
          H,
          typeof G == "string" ? G : "none",
          re.map((se) => ({ value: se, label: se })),
          (se) => {
            pe(`change ${y(z).toLowerCase()}`, {
              op: "update",
              id: o.id,
              [q]: se
            });
          }
        );
      };
      I("properties.markerStart", "shape-marker-start", "markerStart"), I("properties.markerEnd", "shape-marker-end", "markerEnd");
    }
  }
  e = t("Clip and mirror");
  const w = Mk(o), j = [...Tk];
  w && !j.includes(w) && j.push(w), m("properties.clip", "clip-shape", w ?? "none", ["none", ...j].map((x) => ({ value: x, label: x })), (x) => {
    if (x === (w ?? "none")) return;
    const M = x === "none" ? null : x === "rect" ? { shape: "rect", cornerRadius: ef(o) } : { shape: x };
    pe("change clip", { op: "update", id: o.id, clip: M });
  }), w === "rect" && f(
    "properties.clipRadius",
    String(ef(o)),
    (x) => ({
      op: "update",
      id: o.id,
      clip: { shape: "rect", cornerRadius: Number(x) }
    }),
    "number",
    void 0,
    "clip-radius"
  );
  const S = document.createElement("div");
  S.className = "property-flags";
  const C = (x, M, O, _) => {
    const B = document.createElement("div");
    B.className = "field checkbox", Se.push(Fr(B, {
      id: M,
      label: () => y(x),
      checked: _,
      disabled: u !== null,
      className: M,
      onChange: (F) => {
        pe(y(x).toLowerCase(), { op: "update", id: o.id, [O]: F });
      }
    })), S.append(B);
  };
  C("properties.flipHorizontal", "flip-horizontal", "flipHorizontal", o.transform.flipHorizontal ?? !1), C("properties.flipVertical", "flip-vertical", "flipVertical", o.transform.flipVertical ?? !1), e.append(S), e = t("Appearance"), m(
    "properties.blendMode",
    "blend-mode",
    o.blendMode ?? "normal",
    fy.map((x) => ({ value: x, label: x })),
    (x) => {
      pe("change blend mode", { op: "update", id: o.id, blendMode: x });
    }
  ), Zk(N.advancedInspector, o, u !== null), Qk(N.advancedInspector, o, u !== null), eE(N.advancedInspector, o);
  const E = document.createElement("div");
  E.className = "property-flags";
  const T = document.createElement("div");
  T.className = "field checkbox", Se.push(Fr(T, {
    id: "layer-visible",
    label: () => y("properties.visible"),
    checked: o.visible ?? !0,
    disabled: u !== null,
    onChange: (x) => {
      pe("show/hide", { op: "setVisible", id: o.id, visible: x });
    }
  }));
  const D = document.createElement("div");
  D.className = "field checkbox", Se.push(Fr(D, {
    id: "layer-locked",
    label: () => y("properties.locked"),
    checked: o.locked ?? !1,
    disabled: pr(o, !0) !== null,
    onChange: (x) => {
      pe(x ? "lock layer" : "unlock layer", { op: "setLocked", id: o.id, locked: x });
    }
  })), E.append(T, D), e.append(E);
}
function Ki(e) {
  return e === "hueRotate" ? y("effects.hueRotate") : e === "invert" ? y("effects.invert") : e.replace(/([A-Z])/g, " $1").replace(/^./, (t) => t.toUpperCase());
}
function Zk(e, t, n) {
  const o = t.effects ?? [], r = Qr(e, "Effects"), s = (f) => {
    pe("effects", { op: "update", id: t.id, effects: f });
  };
  for (const [f, m] of o.entries()) {
    const d = document.createElement("div");
    d.className = "effect-row", d.dataset.effect = m.type;
    const h = document.createElement("span");
    h.className = "effect-name", h.textContent = Ki(m.type), (m.type === "hueRotate" || m.type === "invert") && (h.dataset.i18n = `effects.${m.type}`), d.append(h);
    const g = Zv(m);
    g.length > 1 && d.classList.add("multi");
    const v = (j) => {
      const S = document.createElement("span");
      S.className = "effect-input-host";
      const C = `effect-${t.id}-${f}-${j.name}`;
      return Se.push(ft(S, {
        id: C,
        label: () => `${Ki(m.type)} ${j.name === "degrees" ? y("effects.degrees") : m.type === "invert" && j.name === "amount" ? y("effects.amount") : j.name}`,
        value: String(j.value),
        type: j.kind === "color" ? "text" : "number",
        step: j.kind === "number" ? j.name === "degrees" ? "1" : "0.05" : void 0,
        disabled: n,
        onMount: (E) => {
          E.dataset.field = j.name;
        },
        onCommit: (E) => {
          const T = j.kind === "color" ? E.trim() : Number(E);
          typeof T == "number" && !Number.isFinite(T) || T !== j.value && s(o.map((D, x) => x === f ? { ...D, [j.name]: T } : D));
        }
      })), S;
    };
    if (g.length === 1 && g[0])
      d.append(v(g[0]));
    else if (g.length > 1) {
      const j = document.createElement("span");
      j.className = "effect-fields";
      for (const S of g) {
        const C = document.createElement("label");
        C.className = "effect-field";
        const E = document.createElement("span");
        E.textContent = S.name, C.append(E, v(S)), j.append(C);
      }
      d.append(j);
    }
    const b = (j) => {
      const S = [...o], C = S[f], E = S[j];
      !C || !E || (S[f] = E, S[j] = C, s(S));
    }, w = (j, S, C, E, T) => {
      const D = document.createElement("span");
      return D.style.display = "contents", Se.push(it(D, {
        id: `effect-action-${t.id}-${f}-${j}`,
        className: j,
        label: S,
        title: S,
        icon: C,
        disabled: E,
        onClick: T
      })), D;
    };
    d.append(
      w("small effect-up", y("effects.moveUp", { effect: m.type }), "ph-arrow-up", n || f === 0, () => b(f - 1)),
      w("small effect-down", y("effects.moveDown", { effect: m.type }), "ph-arrow-down", n || f === o.length - 1, () => b(f + 1)),
      w("small effect-remove", y("effects.remove"), "ph-trash", n, () => s(o.filter((j, S) => S !== f)))
    ), r.append(d);
  }
  const a = document.createElement("div");
  a.className = "effect-add-row";
  let i = Au[0] ?? "brightness";
  const c = document.createElement("span");
  Se.push(ft(c, {
    id: `effect-chooser-${t.id}`,
    label: () => y("effects.choose"),
    value: i,
    className: "effect-chooser",
    disabled: n,
    options: Au.map((f) => ({ value: f, label: () => Ki(f) })),
    onCommit: (f) => {
      i = f;
    }
  }));
  const u = document.createElement("span");
  u.style.display = "contents", Se.push(it(u, {
    id: `effect-add-${t.id}`,
    className: "effect-add",
    icon: "ph-plus",
    label: () => y("effects.add"),
    disabled: n,
    onClick: () => {
      const f = N.advancedInspector.querySelector(".effect-chooser");
      f && (i = f.value), s([...o, iy(i)]);
    }
  })), a.append(c, u), r.append(a);
}
function Qk(e, t, n) {
  const o = Qr(e, "Presets");
  if (k.presets.length === 0) {
    const a = document.createElement("p");
    a.className = "hint", a.dataset.i18n = "presets.none", a.textContent = y("presets.none"), o.append(a);
  }
  for (const a of k.presets) {
    const i = document.createElement("div");
    i.className = "preset-row";
    const c = document.createElement("span");
    c.className = "effect-name", c.textContent = a.name, a.description && (c.title = a.description), i.append(c);
    const u = document.createElement("span");
    u.style.display = "contents", Se.push(it(u, {
      id: `preset-apply-${++Vn}`,
      label: () => y("common.apply"),
      className: "small",
      disabled: n,
      onClick: () => {
        pe(`apply ${a.name}`, {
          op: "applyPreset",
          id: t.id,
          preset: a.name
        });
      }
    })), i.append(u);
    const f = document.createElement("span");
    f.style.display = "contents", Se.push(it(f, {
      id: `preset-remove-${++Vn}`,
      label: () => y("common.delete"),
      className: "small",
      onClick: () => {
        pe(`delete ${a.name}`, {
          op: "deletePreset",
          name: a.name
        });
      }
    })), i.append(f), o.append(i);
  }
  const r = document.createElement("div");
  r.className = "inspector-add-row";
  const s = document.createElement("span");
  s.style.display = "contents", Se.push(it(s, {
    id: `preset-save-${++Vn}`,
    label: () => y("presets.saveStyle"),
    onClick: () => {
      gs("presets.saveTitle", "presets.name", "presets.saveButton", (a) => {
        pe(`define ${a}`, {
          op: "definePreset",
          preset: { name: a, properties: ly(t) }
        });
      });
    }
  })), r.append(s), o.append(r);
}
function eE(e, t) {
  const n = Qr(e, "Slots");
  for (const i of k.slots) {
    const c = document.createElement("div");
    c.className = "slot-row";
    const u = document.createElement("span");
    u.className = "effect-name", u.textContent = `${i.name}${i.required ? " *" : ""}`, u.title = i.description ?? `${i.kind ?? "text"} → ${i.layer}`, i.layer === t.id && u.classList.add("slot-on-this-layer"), c.append(u);
    const f = document.createElement("span");
    f.style.display = "contents", Se.push(it(f, {
      id: `slot-edit-${++Vn}`,
      label: () => y("common.edit"),
      className: "small slot-edit",
      title: () => y("slots.editHint", { name: i.name }),
      onMount(d) {
        d.dataset.slot = i.name, d.dataset.slotName = i.name;
      },
      onClick: () => tE(c, i)
    })), c.append(f);
    const m = document.createElement("span");
    m.style.display = "contents", Se.push(it(m, {
      id: `slot-remove-${++Vn}`,
      label: () => y("common.remove"),
      className: "small",
      onClick: () => {
        pe(`remove slot ${i.name}`, {
          op: "removeSlot",
          name: i.name
        });
      }
    })), c.append(m), n.append(c);
  }
  const o = document.createElement("div");
  o.className = "inspector-add-row";
  let r = t.type === "image" ? "image" : "text";
  const s = document.createElement("span");
  s.style.display = "contents", Se.push(ft(s, {
    id: `slot-kind-${++Vn}`,
    label: () => y("slots.kind"),
    value: r,
    className: "slot-kind-select",
    options: ["text", "image", "color"].map((i) => ({ value: i, label: i })),
    onCommit: (i) => {
      r = i;
    }
  }));
  const a = document.createElement("span");
  a.style.display = "contents", Se.push(it(a, {
    id: `slot-offer-${++Vn}`,
    label: () => y("slots.offer"),
    onClick: () => {
      gs("slots.createTitle", "slots.name", "slots.createButton", (i) => {
        pe(`offer ${i}`, {
          op: "defineSlot",
          slot: { name: i, layer: t.id, kind: r }
        });
      });
    }
  })), o.append(s, a), n.append(o);
}
function tE(e, t) {
  e.replaceChildren();
  const n = document.createElement("span"), o = document.createElement("span"), r = document.createElement("span"), s = document.createElement("span"), a = document.createElement("span");
  for (const u of [n, o, r, s, a]) u.style.display = "contents";
  e.append(n, o, r, s, a);
  const i = ++Vn;
  Se.push(ft(n, {
    id: `slot-edit-name-${i}`,
    label: () => y("slots.name"),
    value: t.name,
    className: "slot-edit-name",
    onCommit: () => {
    }
  })), Se.push(ft(o, {
    id: `slot-edit-kind-${i}`,
    label: () => y("slots.kind"),
    value: t.kind ?? "text",
    className: "slot-edit-kind",
    options: ["text", "image", "color"].map((u) => ({ value: u, label: u })),
    onCommit: () => {
    }
  })), Se.push(ft(r, {
    id: `slot-edit-layer-${i}`,
    label: () => y("slots.layerId"),
    title: () => y("slots.layerIdHint"),
    value: t.layer,
    className: "slot-edit-layer",
    onCommit: () => {
    }
  }));
  const c = (u) => {
    if (!u) {
      gt();
      return;
    }
    const f = e.querySelector(".slot-edit-name")?.value.trim() ?? "";
    f && pe(`update slot ${t.name}`, {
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
  Se.push(it(s, {
    id: `slot-edit-save-${i}`,
    label: () => y("common.save"),
    className: "small slot-edit-save",
    onClick: () => c(!0)
  })), Se.push(it(a, {
    id: `slot-edit-cancel-${i}`,
    label: () => y("common.cancel"),
    className: "small",
    onClick: () => c(!1)
  })), e.addEventListener("keydown", (u) => {
    u.key === "Enter" && (u.preventDefault(), c(!0)), u.key === "Escape" && (u.preventDefault(), u.stopPropagation(), c(!1));
  }), e.querySelector(".slot-edit-name")?.focus();
}
let Ll = 0;
async function nE() {
  if (!k.project) return;
  const e = ++Ll, t = await Wv(k.project);
  e === Ll && (ms = { entries: t.entries, position: t.position, head: t.head }, zt(), N.undo.disabled = t.position === 0, N.redo.disabled = t.position >= t.head);
}
function mf(e, t, n) {
  const o = t - e.transform.x, r = n - e.transform.y;
  return o === 0 && r === 0 ? null : { op: "move", id: e.id, dx: o, dy: r };
}
function hf(e, t, n) {
  return t === e.transform.width && n === e.transform.height ? null : { op: "resize", id: e.id, width: t, height: n };
}
function oE(e) {
  if (!("id" in e) || e.op !== "update") return null;
  const t = e.id;
  if (typeof t != "string") return null;
  const n = Object.keys(e).filter((o) => o !== "op" && o !== "id" && o !== "expectedVersion").sort();
  return n.length > 0 ? `update:${t}:${n.join(",")}` : null;
}
function kg(e) {
  if (!k.document) return !1;
  let t = !1;
  for (const n of e)
    if (n.op === "move" || n.op === "resize" || n.op === "rotate") {
      const o = Ge($e(k.document)).find(({ layer: r }) => r.id === n.id)?.layer;
      if (!o) continue;
      n.op === "move" ? (o.transform.x += n.dx, o.transform.y += n.dy) : n.op === "resize" ? (o.transform.width = n.width, o.transform.height = n.height) : o.transform.rotation = n.degrees, t = !0;
    }
  return t && (yt(), Hl() && bu(Kt())), t;
}
function Eg() {
  const e = k.project, t = k.document ? structuredClone(k.document) : null;
  return () => {
    if (!t || k.project !== e) return;
    const n = k.document;
    if (n && Le(n) === Le(t)) {
      _t(), k.document = t, zt(), yt(), gt();
      return;
    }
    Re("reload", Ue);
  };
}
function gf(e, t, n) {
  return { project: e, document: t.id, layer: n.id, version: Le(t), text: n.text, runs: n.runs ?? [] };
}
async function rE(e) {
  const t = Yj(e);
  if (!t) return { status: "applied" };
  let n = !1;
  const o = await vn.outcome("apply runs", async () => {
    const r = e.capture;
    if (k.project !== r.project || k.document?.id !== r.document || k.selection.length !== 1 || k.selection[0] !== r.layer) throw new Error(y("runs.notSent"));
    const s = Ge($e(k.document)).find((c) => c.layer.id === r.layer)?.layer;
    if (!s || pr(s)) throw new Error(y("runs.notSent"));
    const a = await ro(r.project, t, r.version);
    n = !0;
    const i = a.document ?? await vr(r.project);
    if (k.project !== r.project || k.document?.id !== r.document) throw new Error(y("runs.notSent"));
    kl.delete(ou(r)), To(i), ye(y("status.editDone", { version: a.version }));
  });
  return o.status === "applied" ? { status: "applied" } : (hn("apply runs", o.error), { status: n ? "committed" : o.error instanceof vt ? "refused" : "unknown", error: n ? y("runs.committed") : o.error instanceof vt ? vs(o.error) : `${y("runs.failed")} ${String(o.error)}` });
}
async function pe(e, t, n) {
  if (!k.project || !k.document) return;
  const o = k.project, r = Eg();
  let s = !1;
  kg([t]), await vn.enqueue({
    label: e,
    coalesceKey: oE(t),
    run: async () => {
      if (k.project !== o || !k.document) {
        ye(y("status.editNotSent"), "error");
        return;
      }
      const a = await ro(
        o,
        t,
        Le(k.document)
      );
      s = !0, ye(y("status.editDone", { version: a.version })), a.created?.length && (k.selection = a.created), a.document ? To(a.document) : await Ue();
    },
    onError: (a) => {
      s || r(), n && n(a), hn(e, a);
    },
    onSuperseded: r
  });
}
async function sE(e, t) {
  await Tt(e, t);
}
async function Tt(e, t, n) {
  if (!k.project || !k.document || t.length === 0) return;
  const o = k.project, r = Eg();
  let s = !1;
  kg(t), await vn.enqueue({
    label: e,
    coalesceKey: null,
    run: async () => {
      if (k.project !== o || !k.document || n && !bs(n)) {
        r(), _t(), ye(y("status.editNotSent"), "error");
        return;
      }
      const a = await Qv(
        o,
        e,
        t,
        n?.version ?? Le(k.document)
      );
      s = !0, a.created?.length && (k.selection = a.created), ye(y("status.editDone", { version: a.version })), a.document ? To(a.document) : await Ue();
    },
    onError: (a) => {
      s || r(), hn(e, a);
    }
  });
}
function Gi(e, t, n, o, r) {
  if (e.preventDefault(), !k.document || N.canvas.getBoundingClientRect().width === 0 || k.drag && k.drag.pointerId !== e.pointerId || o === "resize" && !Tl()) return;
  Je();
  const s = N.canvas;
  if (k.drag = {
    ids: t.map(({ layer: a }) => a.id),
    mode: o,
    handle: r,
    startX: e.clientX,
    startY: e.clientY,
    pointerId: e.pointerId,
    capture: s,
    project: k.project,
    version: Le(k.document),
    generation: ++cu,
    shift: e.shiftKey,
    alt: e.altKey,
    epoch: 0,
    bounds: n,
    origins: t.map(({ layer: a, x: i, y: c, width: u, height: f }) => ({
      id: a.id,
      x: a.transform.x,
      y: a.transform.y,
      absoluteX: i,
      absoluteY: c,
      width: u,
      height: f,
      rotation: a.transform.rotation ?? 0,
      layer: structuredClone(a)
    })),
    preserveSelectionScale: o === "resize" && t.length === 1 && t[0]?.layer.type === "text"
  }, !aE(k.drag)) {
    Gt !== null && _t(), vf(k.drag);
    const a = Rt;
    !k.drag.previewActive && a && a.pending.then(() => {
      k.drag && Rt === a && vf(k.drag);
    });
  }
  try {
    s.setPointerCapture?.(e.pointerId);
  } catch {
    e.isTrusted && Je();
  }
}
function aE(e) {
  return e.mode !== "move" || !k.document || Gr === null || Gt !== Le(k.document) ? !1 : (e.adoptedDelta = Gr, e.previewActive = !0, gu(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0), !0);
}
function hu(e) {
  return !k.project || !k.document ? null : `${k.project}:${Eo}:${[...e].sort().join(",")}`;
}
function Rg() {
  const e = Rt;
  if (Rt = null, !!e) {
    e.baseUrl && !yo.includes(e.baseUrl) && URL.revokeObjectURL(e.baseUrl), e.selectionUrl && !yo.includes(e.selectionUrl) && URL.revokeObjectURL(e.selectionUrl);
    for (const t of e.items ?? []) yo.includes(t.url) || URL.revokeObjectURL(t.url);
  }
}
async function Ng(e) {
  const t = hu(e);
  if (!t || !k.project || !k.document) return;
  if (Rt?.key === t) return Rt.pending;
  Rg();
  const n = k.project, o = Le(k.document), r = Nr(), s = {
    key: t,
    pending: Promise.resolve()
  };
  return Rt = s, s.pending = Promise.all([
    So(Hr(n, o, r, { exclude: e, encode: "fast" })),
    So(Hr(n, o, r, { only: e, encode: "fast" }))
  ]).then(([a, i]) => {
    if (Rt !== s) {
      URL.revokeObjectURL(a), URL.revokeObjectURL(i);
      return;
    }
    s.baseUrl = a, s.selectionUrl = i;
  }).catch(() => {
    Rt === s && (Rt = null);
  }), s.pending;
}
function vf(e) {
  if (e.mode === "resize") {
    fa(e);
    return;
  }
  const t = Rt;
  if (e.previewActive || t?.key !== hu(e.ids) || !t.baseUrl || !t.selectionUrl) return;
  const n = document.createElement("img");
  n.id = "drag-preview-base", n.className = "drag-preview-image", n.alt = "", n.src = t.baseUrl;
  const o = document.createElement("img");
  o.id = "drag-preview-selection", o.className = "drag-preview-image drag-preview-selection", o.alt = "", o.src = t.selectionUrl, N.overlay.before(n, o), N.canvasImage.classList.add("drag-preview-hidden"), yo = [t.baseUrl, t.selectionUrl], e.previewActive = !0, gu(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
}
function _t() {
  document.getElementById("drag-preview-base")?.remove(), document.getElementById("drag-preview-selection")?.remove(), document.querySelectorAll("[data-resize-preview-item]").forEach((e) => e.remove()), N.canvasImage.classList.remove("drag-preview-hidden");
  for (const e of yo) URL.revokeObjectURL(e);
  yo = [], Gt = null, Gr = null, Rg();
}
function da(e) {
  return e.handle?.length === 2 && e.origins.length === 1 && e.origins[0]?.layer.type === "image" ? !e.shift : e.shift;
}
function bs(e) {
  if (e.cancelled || e.generation !== cu || k.project !== e.project || !k.document || Le(k.document) !== e.version) return !1;
  const t = Ge($e(k.document));
  return e.ids.every((n) => {
    const o = t.find((r) => r.layer.id === n);
    return o && lt(o.layer) && mu(t, o.parent) !== null;
  });
}
function Ol(e) {
  e.capture.hasPointerCapture?.(e.pointerId) && e.capture.releasePointerCapture(e.pointerId);
}
function Je() {
  const e = k.drag?.mode === "resize" ? k.drag : bn;
  e && (e.cancelled = !0, cu += 1, k.drag === e && (k.drag = null), bn = null, Ol(e), _t(), delete N.canvas.dataset.resizePreview, yt());
}
function Pg(e, t, n) {
  const o = LC(
    e.bounds,
    e.origins.length === 1 ? e.origins[0].rotation : 0,
    e.handle ?? "se",
    t,
    n,
    { ratio: da(e), centre: e.alt },
    e.origins
  ), r = e.measurement;
  return o && r?.height !== void 0 && r.width === o.width && r.epoch === e.epoch && !da(e) && (o.y += (o.height - r.height) / 2, o.height = r.height), o && Object.values(o).every(Number.isFinite) ? o : null;
}
function Tg(e, t) {
  return e.origins.map((n) => ({ origin: n, next: e.origins.length === 1 ? t : _h(
    { x: n.absoluteX, y: n.absoluteY, width: n.width, height: n.height },
    e.bounds,
    t,
    !0
  ) }));
}
function iE(e, t) {
  const n = e.origins[0];
  if (e.origins.length !== 1 || n?.layer.type !== "text" || da(e) || e.handle !== "e" && e.handle !== "w" || t.width === e.bounds.width || e.measurement?.width === t.width && e.measurement.epoch === e.epoch) return;
  const o = { width: t.width, epoch: e.epoch, pending: Promise.resolve(), height: void 0 };
  e.measurement = o, o.pending = Tf(e.project, n.id, t.width).then((r) => {
    if (!bs(e) || e.measurement !== o || e.epoch !== o.epoch || da(e)) return;
    const s = Math.max(1, Math.ceil(r.height));
    Number.isFinite(s) && (o.height = s, k.drag === e && ii(e));
  }).catch(() => {
  });
}
function Or(e) {
  (e.previewActive || Gt !== null || document.querySelector(".drag-preview-image")) && _t(), e.previewActive = !1, N.canvas.dataset.resizePreview = "handles-only";
}
function fa(e) {
  if (!k.document || e.cancelled || !bs(e)) return;
  const t = e.next, n = OC(k.document, e.ids), o = t ? Tg(e, t) : [], r = o.some(({ origin: u, next: f }) => [
    { x: u.absoluteX, y: u.absoluteY, width: u.width, height: u.height },
    f
  ].some((m) => {
    const d = la({ ...m, rotation: u.rotation });
    return d.x < 0 || d.y < 0 || d.x + d.width > k.document.canvas.width || d.y + d.height > k.document.canvas.height;
  })), s = N.canvasImage.getBoundingClientRect(), a = s.width === k.document.canvas.width && s.height === k.document.canvas.height;
  if (!t || !n || r || !a) {
    Or(e);
    return;
  }
  const i = Rt;
  if (!i || i.key !== hu(e.ids) || !i.baseUrl) {
    Or(e), Ng(e.ids).then(() => {
      k.drag === e && fa(e);
    });
    return;
  }
  if (!i.items) {
    Or(e), i.itemsPending ??= (async () => {
      const u = [];
      try {
        for (const f of n) u.push({ id: f.id, url: await So(Hr(e.project, e.version, Nr(), { only: [f.id], encode: "fast" })) });
        if (Rt !== i) {
          for (const f of u) URL.revokeObjectURL(f.url);
          return;
        }
        i.items = u, k.drag === e && fa(e);
      } catch {
        for (const f of u) URL.revokeObjectURL(f.url);
      }
    })();
    return;
  }
  const c = i.items.map((u) => {
    const f = o.find(({ origin: m }) => m.id === u.id);
    return $C(
      f.origin.layer,
      { x: f.origin.absoluteX, y: f.origin.absoluteY, width: f.origin.width, height: f.origin.height },
      f.next
    );
  });
  if (c.some((u) => !u)) {
    Or(e);
    return;
  }
  if (!e.previewActive) {
    const u = document.createElement("img");
    u.id = "drag-preview-base", u.className = "drag-preview-image", u.alt = "", u.src = i.baseUrl, u.style.objectFit = "contain", N.overlay.before(u);
    for (const f of i.items) {
      const m = document.createElement("img");
      m.className = "drag-preview-image drag-preview-selection", m.dataset.resizePreviewItem = f.id, m.alt = "", m.src = f.url, m.style.objectFit = "contain", N.overlay.before(m);
    }
    N.canvasImage.classList.add("drag-preview-hidden"), yo = [i.baseUrl, ...i.items.map((f) => f.url)], e.previewActive = !0;
  }
  for (let u = 0; u < i.items.length; u += 1) {
    const f = document.querySelector(`[data-resize-preview-item="${CSS.escape(i.items[u].id)}"]`), m = c[u];
    f.style.transformOrigin = "0 0", f.style.transform = `matrix(${m[0]},${m[1]},${m[2]},${m[3]},${m[4] * s.width / k.document.canvas.width},${m[5] * s.height / k.document.canvas.height})`;
  }
  N.canvas.dataset.resizePreview = "items";
}
function ii(e) {
  if (!bs(e)) {
    Je();
    return;
  }
  const t = Pg(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
  if (e.invalid = t === null, e.next = t ?? void 0, !t) {
    Or(e);
    return;
  }
  iE(e, t);
  const n = N.overlay.querySelector(".handle-box");
  n && k.document && (n.style.left = `${t.x / k.document.canvas.width * 100}%`, n.style.top = `${t.y / k.document.canvas.height * 100}%`, n.style.width = `${t.width / k.document.canvas.width * 100}%`, n.style.height = `${t.height / k.document.canvas.height * 100}%`), fa(e);
}
function gu(e, t, n) {
  if (e.mode === "resize") {
    ii(e);
    return;
  }
  if (!k.document || !e.previewActive) return;
  const o = document.getElementById("drag-preview-selection");
  if (!o) return;
  const r = k.document.canvas;
  if (o.style.transformOrigin = "0 0", e.mode === "move")
    o.style.transform = `translate(${((e.adoptedDelta?.x ?? 0) + t) / r.width * 100}%, ${((e.adoptedDelta?.y ?? 0) + n) / r.height * 100}%)`;
  else {
    const s = N.canvas.getBoundingClientRect(), a = s.left + (e.bounds.x + e.bounds.width / 2) / r.width * s.width, i = s.top + (e.bounds.y + e.bounds.height / 2) / r.height * s.height, c = Math.atan2(e.startY - i, e.startX - a), u = Math.atan2(e.startY + n / wn() - i, e.startX + t / wn() - a);
    o.style.transformOrigin = `${(e.bounds.x + e.bounds.width / 2) / r.width * 100}% ${(e.bounds.y + e.bounds.height / 2) / r.height * 100}%`, o.style.transform = `rotate(${(u - c) * 180 / Math.PI}deg)`;
  }
}
function wn() {
  const e = N.canvas.getBoundingClientRect();
  return k.document && e.width !== 0 ? k.document.canvas.width / e.width : 1;
}
function Mg(e) {
  const t = k.drag;
  if (t?.mode !== "resize") return !1;
  if (e.key === "Escape")
    return e.preventDefault(), Je(), !0;
  if (e.key !== "Shift" && e.key !== "Alt") return !1;
  const n = e.key === "Shift" ? e.type === "keydown" : e.shiftKey, o = e.key === "Alt" ? e.type === "keydown" : e.altKey;
  return (n !== t.shift || o !== t.alt) && (t.shift = n, t.alt = o, t.epoch += 1, t.measurement = void 0, ii(t)), !0;
}
window.addEventListener("pointermove", (e) => {
  const t = k.drag;
  if (!t || !k.document || e.pointerId !== t.pointerId) return;
  let n = (e.clientX - t.startX) * wn(), o = (e.clientY - t.startY) * wn();
  N.overlay.querySelectorAll(".smart-guide").forEach((s) => s.remove()), t.mode === "move" && ({ dx: n, dy: o } = lE(n, o, t.bounds, t.ids, wn())), t.mode === "resize" && (t.shift !== e.shiftKey || t.alt !== e.altKey) && (t.shift = e.shiftKey, t.alt = e.altKey, t.epoch += 1, t.measurement = void 0), t.lastDelta = { x: n, y: o }, gu(t, n, o);
  const r = N.overlay.querySelector(".handle-box");
  if (r) {
    if (t.mode === "move")
      r.style.left = `${(t.bounds.x + n) / k.document.canvas.width * 100}%`, r.style.top = `${(t.bounds.y + o) / k.document.canvas.height * 100}%`;
    else if (t.mode === "rotate") {
      const s = N.canvas.getBoundingClientRect(), a = s.left + (t.bounds.x + t.bounds.width / 2) / k.document.canvas.width * s.width, i = s.top + (t.bounds.y + t.bounds.height / 2) / k.document.canvas.height * s.height, c = (Math.atan2(e.clientY - i, e.clientX - a) - Math.atan2(t.startY - i, t.startX - a)) * 180 / Math.PI;
      r.style.transform = `rotate(${(t.origins.length === 1 ? t.origins[0].rotation : 0) + c}deg)`;
    }
  }
});
window.addEventListener("pointerup", async (e) => {
  const t = k.drag;
  if (!t || e.pointerId !== t.pointerId) return;
  if (t.mode === "resize") {
    if ((t.shift !== e.shiftKey || t.alt !== e.altKey) && (t.shift = e.shiftKey, t.alt = e.altKey, t.epoch += 1, t.measurement = void 0), t.lastDelta = { x: (e.clientX - t.startX) * wn(), y: (e.clientY - t.startY) * wn() }, ii(t), k.drag = null, bn = t, Ol(t), await t.measurement?.pending, !bs(t) || t.invalid) {
      bn === t && Je();
      return;
    }
    const r = Pg(t, t.lastDelta.x, t.lastDelta.y);
    if (!r) {
      Je();
      return;
    }
    if (r.x === t.bounds.x && r.y === t.bounds.y && r.width === t.bounds.width && r.height === t.bounds.height) {
      bn = null, _t(), yt();
      return;
    }
    const s = [];
    for (const { origin: a, next: i } of Tg(t, r)) {
      const c = i.x - a.absoluteX, u = i.y - a.absoluteY;
      (c !== 0 || u !== 0) && s.push({ op: "move", id: a.id, dx: c, dy: u }), (i.width !== a.width || i.height !== a.height) && s.push({ op: "resize", id: a.id, width: i.width, height: i.height });
    }
    if (bn = null, !s.length) {
      _t(), yt();
      return;
    }
    Gt = t.previewActive ? t.version + 1 : null, Gr = null, await Tt("resize selection", s, t), delete N.canvas.dataset.resizePreview;
    return;
  }
  k.drag = null, Ol(t);
  const n = Math.round(t.lastDelta?.x ?? (e.clientX - t.startX) * wn()), o = Math.round(t.lastDelta?.y ?? (e.clientY - t.startY) * wn());
  if (n === 0 && o === 0) {
    Gt === null && _t();
    return;
  }
  if (Gt = Le(k.document) + 1, Gr = t.mode === "move" ? { x: (t.adoptedDelta?.x ?? 0) + n, y: (t.adoptedDelta?.y ?? 0) + o } : null, t.mode === "move")
    Tt("move selection", t.ids.map((r) => ({ op: "move", id: r, dx: n, dy: o })));
  else {
    const r = N.canvas.getBoundingClientRect(), s = r.left + (t.bounds.x + t.bounds.width / 2) / k.document.canvas.width * r.width, a = r.top + (t.bounds.y + t.bounds.height / 2) / k.document.canvas.height * r.height, i = (Math.atan2(e.clientY - a, e.clientX - s) - Math.atan2(t.startY - a, t.startX - s)) * 180 / Math.PI;
    Tt("rotate selection", t.origins.map((c) => ({ op: "rotate", id: c.id, degrees: Math.round((c.rotation + i) * 10) / 10 })));
  }
});
window.addEventListener("pointercancel", (e) => {
  k.drag?.pointerId === e.pointerId && Je();
});
window.addEventListener("lostpointercapture", (e) => {
  k.drag?.pointerId === e.pointerId && Je();
}, !0);
window.addEventListener("blur", Je);
function lE(e, t, n, o, r) {
  if (!k.document) return { dx: e, dy: t };
  const s = 6 * r, a = Ge($e(k.document));
  let i = n;
  if (o.length === 1) {
    const x = a.find(({ layer: O }) => O.id === o[0]), M = x ? Zr(a, x.parent) : null;
    x && M && (i = la({
      x: x.layer.transform.x + M.x,
      y: x.layer.transform.y + M.y,
      width: x.layer.transform.width,
      height: x.layer.transform.height,
      rotation: x.layer.transform.rotation ?? 0
    }));
  }
  const c = [
    i.x + e,
    i.x + i.width / 2 + e,
    i.x + i.width + e
  ], u = [
    i.y + t,
    i.y + i.height / 2 + t,
    i.y + i.height + t
  ], f = [0, k.document.canvas.width / 2, k.document.canvas.width], m = [0, k.document.canvas.height / 2, k.document.canvas.height], d = [];
  for (const { layer: x, parent: M } of a) {
    if (o.includes(x.id)) continue;
    const O = Zr(a, M);
    if (!O) continue;
    const _ = la({
      x: x.transform.x + O.x,
      y: x.transform.y + O.y,
      width: x.transform.width,
      height: x.transform.height,
      rotation: x.transform.rotation ?? 0
    });
    d.push({
      left: _.x,
      right: _.x + _.width,
      top: _.y,
      bottom: _.y + _.height
    }), f.push(_.x, _.x + _.width / 2, _.x + _.width), m.push(_.y, _.y + _.height / 2, _.y + _.height);
  }
  const h = (x, M) => {
    let O = null;
    for (const _ of x) for (const B of M) {
      const F = B - _;
      Math.abs(F) <= s && (!O || Math.abs(F) < Math.abs(O.delta)) && (O = { delta: F, target: B });
    }
    return O;
  }, g = h(c, f), v = h(u, m);
  g && (e += g.delta, Vo("vertical", g.target)), v && (t += v.delta, Vo("horizontal", v.target));
  const b = i.x + e, w = b + i.width, j = d.filter((x) => x.right <= b + s).sort((x, M) => M.right - x.right)[0], S = d.filter((x) => x.left >= w - s).sort((x, M) => x.left - M.left)[0];
  if (j && S) {
    const M = j.right + (S.left - j.right - i.width) / 2 - b;
    Math.abs(M) <= s && (e += M, Vo("vertical", j.right), Vo("vertical", S.left));
  }
  const C = i.y + t, E = C + i.height, T = d.filter((x) => x.bottom <= C + s).sort((x, M) => M.bottom - x.bottom)[0], D = d.filter((x) => x.top >= E - s).sort((x, M) => x.top - M.top)[0];
  if (T && D) {
    const M = T.bottom + (D.top - T.bottom - i.height) / 2 - C;
    Math.abs(M) <= s && (t += M, Vo("horizontal", T.bottom), Vo("horizontal", D.top));
  }
  return { dx: e, dy: t };
}
function Vo(e, t) {
  if (!k.document) return;
  const n = document.createElement("div");
  n.className = `smart-guide ${e}`, e === "vertical" ? n.style.left = `${t / k.document.canvas.width * 100}%` : n.style.top = `${t / k.document.canvas.height * 100}%`, N.overlay.append(n);
}
function ws() {
  if (!k.document) return [];
  const e = Ge($e(k.document));
  return e.flatMap(({ layer: t, parent: n }) => {
    if (!k.selection.includes(t.id)) return [];
    const o = Zr(e, n);
    return o ? [{
      layer: t,
      x: t.transform.x + o.x,
      y: t.transform.y + o.y,
      width: t.transform.width,
      height: t.transform.height
    }] : [];
  });
}
function cE(e = ws()) {
  if (e.length === 0) return null;
  if (e.length === 1) {
    const t = e[0];
    return { x: t.x, y: t.y, width: t.width, height: t.height };
  }
  return tu(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function Ag(e = ws()) {
  return e.length === 0 ? null : tu(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function Ig(e) {
  const t = e.getBoundingClientRect();
  return { left: t.left, top: t.top, width: t.width, height: t.height };
}
function es() {
  const e = N.stageViewport.getBoundingClientRect();
  return {
    left: e.left + N.stageViewport.clientLeft,
    top: e.top + N.stageViewport.clientTop,
    width: N.stageViewport.clientWidth,
    height: N.stageViewport.clientHeight
  };
}
function uE() {
  const e = es();
  return { x: e.left + e.width / 2, y: e.top + e.height / 2 };
}
function Dg() {
  if (!k.document) return;
  N.stageViewport.classList.add("has-canvas"), N.stageViewport.classList.toggle("at-fit", k.zoom === null), N.stage.classList.add("has-canvas");
  const e = pu(), t = nu(k.document.canvas, k.zoom ?? ys(e)), n = zh(es(), e, hg, window.devicePixelRatio || 1);
  du = { insets: e, margins: n }, gg = t.scale, Xr = { x: e.left + n.left, y: e.top + n.top }, N.canvas.style.width = `${t.width}px`, N.canvas.style.height = `${t.height}px`, N.canvas.style.margin = `${n.top}px ${n.right}px ${n.bottom}px ${n.left}px`, N.canvas.style.setProperty("--canvas-scale", String(t.scale)), N.stage.style.width = `${e.left + n.left + t.width + n.right + e.right}px`, N.stage.style.height = `${e.top + n.top + t.height + n.bottom + e.bottom}px`;
}
function dE() {
  N.stageViewport.classList.remove("has-canvas", "at-fit"), N.stage.classList.remove("has-canvas"), N.stage.style.width = "", N.stage.style.height = "", N.canvas.style.margin = "";
}
let Yi = null;
function fE() {
  const e = window.devicePixelRatio || 1;
  if (Yi?.density !== e) {
    const t = document.createElement("div");
    t.className = "stage-scroll-probe", t.style.cssText = "position:absolute;top:0;left:0;width:100px;height:100px;overflow:scroll;visibility:hidden;contain:strict", document.body.append(t), Yi = { density: e, x: t.offsetWidth - t.clientWidth, y: t.offsetHeight - t.clientHeight }, t.remove();
  }
  return Yi;
}
function pE() {
  if (!k.document) return { x: 0, y: 0 };
  const e = pu(), t = nu(k.document.canvas, k.zoom ?? ys(e));
  return {
    x: e.left + (N.stageViewport.clientWidth - e.left - e.right - t.width) / 2,
    y: e.top + (N.stageViewport.clientHeight - e.top - e.bottom - t.height) / 2
  };
}
function Lg(e) {
  const t = window.devicePixelRatio || 1, n = (o) => Math.round(o * t) / t;
  N.stageViewport.scrollLeft = n(Xr.x - e.x), N.stageViewport.scrollTop = n(Xr.y - e.y), Ko = { left: N.stageViewport.scrollLeft, top: N.stageViewport.scrollTop };
}
function vu() {
  if (!k.document || !Ko) return !1;
  const e = N.stageViewport.scrollLeft, t = N.stageViewport.scrollTop;
  return Math.abs(e - Ko.left) < 0.75 && Math.abs(t - Ko.top) < 0.75 ? !1 : (Ko = { left: e, top: t }, k.pan = { x: Xr.x - e, y: Xr.y - t }, !0);
}
function yu(e) {
  const t = e === null ? y("canvas.zoomFit") : `${Ce(Math.round(e * 100))}%`;
  N.zoomValue.textContent !== t && (N.zoomValue.textContent = t);
}
function ts() {
  k.document && (Ro(), vu(), Dg(), Lg(k.pan ?? pE()), yu(k.zoom), N.zoomValue.title = k.zoom === null ? y("canvas.zoomFitPercent", { percent: Ce(Math.round(ys() * 100)) }) : y("canvas.zoomResetFit"));
}
function li() {
  !k.document || N.canvas.hidden || (k.zoom === null && (k.pan = null), ts(), Qn());
}
function Og() {
  kn !== 0 && window.cancelAnimationFrame(kn), kn = 0, Xt = null, N.canvas.style.transform = "", N.canvas.classList.remove("camera-moving"), window.clearTimeout(Qo), Qo = 0, ri.clearWaiting(), Fn.clearWaiting(), Dl = null, Ko = null, du = null, Lt();
}
function Qn() {
  window.clearTimeout(Qo), Qo = window.setTimeout(() => {
    Qo = 0, Ro(), Kk(), Lt();
  }, qk), Lt();
}
function ci() {
  if (!k.document || N.canvas.hidden) return null;
  const e = Xt;
  if (e) {
    if (e.stale) {
      const o = N.canvas.getBoundingClientRect();
      e.left = o.left - e.painted.x, e.top = o.top - e.painted.y, e.view = es(), e.stale = !1;
    }
    return e;
  }
  const t = Ig(N.canvas);
  if (t.width <= 0 || t.height <= 0) return null;
  const n = si();
  return Xt = {
    left: t.left,
    top: t.top,
    width: t.width,
    height: t.height,
    view: es(),
    from: n,
    zoom: n,
    x: 0,
    y: 0,
    painted: { x: 0, y: 0 },
    zoomed: !1,
    stale: !1
  }, N.canvas.classList.add("camera-moving"), Xt;
}
function $g(e) {
  const t = du;
  if (!t || !k.document) return;
  const n = e.zoomed ? nu(k.document.canvas, e.zoom) : { width: e.width, height: e.height };
  let o = e.view, r = t.margins;
  if (e.zoomed && k.zoom === null) {
    const i = fE();
    o = { ...o, width: Math.max(1, o.width - i.x), height: Math.max(1, o.height - i.y) }, r = zh(o, t.insets, hg, window.devicePixelRatio || 1);
  }
  const s = YC(o, n, t.insets, r), a = (i, c) => Math.min(c.max, Math.max(c.min, i));
  e.x = a(e.left + e.x, s.left) - e.left, e.y = a(e.top + e.y, s.top) - e.top;
}
function _g() {
  kn === 0 && (kn = window.requestAnimationFrame(() => {
    kn = 0, mE();
  }));
}
function mE() {
  const e = Xt;
  e && (N.canvas.style.transform = `translate3d(${e.x}px, ${e.y}px, 0) scale(${e.zoom / e.from})`, e.painted = { x: e.x, y: e.y }, e.zoomed && yu(e.zoom));
}
function hE(e, t, n) {
  const o = ci();
  o && (Fg(o, o.zoom * e, t, n), _g(), Qn());
}
function Fg(e, t, n, o) {
  const r = bl(t), s = r / e.zoom;
  s !== 1 && (e.x = n - e.left - (n - e.left - e.x) * s, e.y = o - e.top - (o - e.top - e.y) * s, e.zoom = r, e.zoomed = !0), $g(e);
}
function gE(e, t) {
  const n = ci();
  if (!n) {
    N.stageViewport.scrollLeft -= e, N.stageViewport.scrollTop -= t;
    return;
  }
  (e !== 0 || t !== 0) && Bk(), n.x += e, n.y += t, $g(n), _g(), Qn();
}
function Ro() {
  const e = Xt;
  e && (e.stale && ci(), Xt = null, kn !== 0 && window.cancelAnimationFrame(kn), kn = 0, N.canvas.style.transform = "", N.canvas.classList.remove("camera-moving"), k.document && (e.zoomed && (k.zoom = e.zoom), k.pan = {
    x: e.left + e.x - e.view.left,
    y: e.top + e.y - e.view.top
  }, Dg(), Lg(k.pan), yu(k.zoom), N.zoomValue.title = k.zoom === null ? y("canvas.zoomFitPercent", { percent: Ce(Math.round(ys() * 100)) }) : y("canvas.zoomResetFit"), Lt()));
}
function xs(e, t = uE()) {
  if (!k.document) return;
  if (Ro(), e === null) {
    k.zoom = null, k.pan = null, ts(), Qn();
    return;
  }
  const n = ci();
  n ? (Fg(n, e, t.x, t.y), n.zoomed = !0, n.zoom = bl(n.zoom), Ro()) : (k.zoom = bl(e), ts()), Qn();
}
function mr(e) {
  if (!k.document || !lt(e)) return;
  N.overlay.querySelector(".inline-text-editor")?.remove();
  const t = Ge($e(k.document)), n = t.find(({ layer: i }) => i.id === e.id), o = Zr(t, n?.parent ?? null);
  if (!o) return;
  const r = document.createElement("textarea");
  r.className = "inline-text-editor", r.value = e.text, r.setAttribute("aria-label", y("canvas.editText")), r.dataset.i18nAttr = "aria-label:canvas.editText", r.style.left = `${(e.transform.x + o.x) / k.document.canvas.width * 100}%`, r.style.top = `${(e.transform.y + o.y) / k.document.canvas.height * 100}%`, r.style.width = `${e.transform.width / k.document.canvas.width * 100}%`, r.style.height = `${e.transform.height / k.document.canvas.height * 100}%`, r.style.transformOrigin = "center", r.style.transform = `rotate(${e.transform.rotation ?? 0}deg)`, r.style.fontFamily = e.fontFamily, r.style.fontSize = `max(12px, calc(${e.fontSize}px * var(--canvas-scale, 1)))`, r.style.lineHeight = String(e.lineHeight ?? 1.2), r.style.textAlign = e.align ?? "left", r.style.color = Pk(e.color) ?? "#000000", N.overlay.append(r), k.editingText = { id: e.id, original: e.text }, r.focus(), r.select();
  let s = !1;
  const a = (i) => {
    if (s) return;
    s = !0;
    const c = r.value;
    r.remove(), k.editingText = null, i && c !== e.text ? pe("edit text", { op: "update", id: e.id, text: c }) : yt();
  };
  r.addEventListener("keydown", (i) => {
    i.key === "Escape" ? (i.preventDefault(), a(!1)) : i.key === "Enter" && (i.ctrlKey || i.metaKey) && (i.preventDefault(), a(!0));
  }), r.addEventListener("blur", () => a(!0));
}
function bu(e) {
  Jl(() => vE(e));
}
function vE(e) {
  for (const r of Xi) r();
  Xi = [];
  const t = ws(), n = cE(t);
  if (!n || e.length === 0) return;
  const o = [
    ["X", n.x, "x"],
    ["Y", n.y, "y"],
    ["W", n.width, "width"],
    ["H", n.height, "height"],
    ["°", e.length === 1 ? e[0]?.transform.rotation ?? 0 : 0, "rotation"]
  ];
  for (const [r, s, a] of o) {
    const i = ft(N.positionFields, {
      id: `position-${a}`,
      label: r,
      type: "number",
      value: String(Math.round(s * 10) / 10),
      className: "position-field-input",
      disabled: e.some((c) => !lt(c)) || a === "rotation" && e.length > 1,
      onCommit: async (c) => {
        const u = Number(c);
        if (Number.isFinite(u))
          if (a === "x" || a === "y") {
            const f = a === "x" ? u - n.x : 0, m = a === "y" ? u - n.y : 0;
            Tt("position selection", e.map((d) => ({ op: "move", id: d.id, dx: f, dy: m })));
          } else if (a === "rotation" && e[0])
            pe("rotate layer", { op: "rotate", id: e[0].id, degrees: u });
          else {
            if (a === "width" && e.length === 1 && e[0]?.type === "text" && k.project)
              try {
                const d = await Tf(k.project, e[0].id, u);
                Tt("resize text box", [{
                  op: "resize",
                  id: e[0].id,
                  width: Math.max(1, u),
                  height: Math.max(1, Math.ceil(d.height))
                }]);
                return;
              } catch {
              }
            const f = {
              ...n,
              width: a === "width" ? Math.max(1, u) : n.width,
              height: a === "height" ? Math.max(1, u) : n.height
            }, m = [];
            for (const d of t) {
              const h = t.length === 1 ? {
                x: d.x,
                y: d.y,
                width: a === "width" ? f.width : d.width,
                height: a === "height" ? f.height : d.height
              } : _h(d, n, f), g = h.x - d.x, v = h.y - d.y;
              (g || v) && m.push({ op: "move", id: d.layer.id, dx: g, dy: v }), m.push({
                op: "resize",
                id: d.layer.id,
                width: h.width,
                height: h.height
              });
            }
            Tt("resize selection", m);
          }
      }
    });
    Xi.push(i);
  }
}
let Xi = [];
function eo(e) {
  const t = e ?? !Hl();
  if (Av(t), !t) return;
  bu(Kt());
  const o = N.inspector.querySelector(".position-button")?.getBoundingClientRect(), r = N.inspector.getBoundingClientRect().left + 8, s = N.structure.getBoundingClientRect().left, a = (o?.right ?? r + 320) - 320;
  N.positionPopover.style.left = `${Math.max(r, Math.min(s - 332, a))}px`, N.positionPopover.style.top = `${Math.min(window.innerHeight - 520, (o?.bottom ?? 100) + 8)}px`, N.positionPopover.querySelector("[data-canvas-anchor]")?.focus();
}
const zg = "assemblash-layer-clipboard-v1";
function pa() {
  if (!k.project || !k.document || k.selection.length === 0) return !1;
  const e = Ge($e(k.document)), t = new Set(k.selection), n = e.filter(({ layer: o, parent: r }) => t.has(o.id) && (!r || !t.has(r))).map(({ layer: o }) => structuredClone(o));
  return sessionStorage.setItem(zg, JSON.stringify({ project: k.project, layers: n })), ye(Nt("editor.copiedLayers", n.length)), n.length > 0;
}
function Bg() {
  if (!k.project) return null;
  try {
    const e = JSON.parse(sessionStorage.getItem(zg) ?? "null");
    return e?.project === k.project && Array.isArray(e.layers) ? e.layers : null;
  } catch {
    return null;
  }
}
function Vg() {
  const e = Bg();
  if (!e || !k.project) {
    ye(y("editor.nothingToPaste"), "error");
    return;
  }
  Tt("paste layers", [{
    op: "insertLayerTree",
    sourceProject: k.project,
    layers: e,
    position: { at: "root" },
    offsetX: 20,
    offsetY: 20
  }]);
}
function ns(e = "delete selection") {
  const t = Kt();
  t.length === 0 || t.some((n) => !lt(n)) || Tt(e, t.map((n) => ({ op: "delete", id: n.id })));
}
function Ds(e) {
  if (!k.document || k.selection.length !== 1) return;
  const t = k.selection[0], n = Ge($e(k.document)), o = n.find(({ layer: u }) => u.id === t);
  if (!o || !lt(o.layer)) return;
  const r = o.parent ? n.find(({ layer: u }) => u.id === o.parent)?.layer : null, s = r?.type === "group" ? r.children ?? [] : $e(k.document), a = s.findIndex((u) => u.id === t);
  let i = a;
  if (e === "front" && (i = s.length - 1), e === "forward" && (i = Math.min(s.length - 1, a + 1)), e === "backward" && (i = Math.max(0, a - 1)), e === "back" && (i = 0), i === a) return;
  const c = o.parent ? { at: "in", parent: o.parent, index: i } : { at: "root", index: i };
  pe(`send ${e}`, { op: "reorder", id: t, to: c });
}
function os(e, t) {
  const n = Kt(), o = n.length > 0 && n.every(lt), r = n.length === 1 ? n[0] : null, s = [], a = (c, u, f, m = !1) => {
    s.push({ kind: "item", key: c, icon: u, disabled: m, run: f });
  }, i = () => {
    s.push({ kind: "separator" });
  };
  r?.type === "text" && (a("context.editText", "ph-pencil-simple", () => mr(r), !o), i()), a("context.cut", "ph-scissors", () => {
    pa() && ns("cut layers");
  }, !o), a("context.copy", "ph-copy", () => {
    pa();
  }, n.length === 0), a("context.paste", "ph-clipboard-text", Vg, !Bg()), a("context.duplicate", "ph-copy-simple", () => {
    Tt("duplicate", n.map((c) => ({ op: "duplicate", id: c.id })));
  }, !o), a("context.delete", "ph-trash", ns, !o), i(), a("context.bringFront", "ph-arrow-line-up", () => Ds("front"), !r || !o), a("context.bringForward", "ph-arrow-up", () => Ds("forward"), !r || !o), a("context.sendBackward", "ph-arrow-down", () => Ds("backward"), !r || !o), a("context.sendBack", "ph-arrow-line-down", () => Ds("back"), !r || !o), i(), a("context.group", "ph-stack", () => {
    pe("group", { op: "group", ids: n.map((c) => c.id) });
  }, n.length < 2 || !o), a("context.ungroup", "ph-stack-minus", () => {
    r && pe("ungroup", { op: "ungroup", id: r.id });
  }, r?.type !== "group" || !o), a(r?.locked ? "context.unlock" : "context.lock", r?.locked ? "ph-lock-open" : "ph-lock", () => {
    r && pe(r.locked ? "unlock layer" : "lock layer", { op: "setLocked", id: r.id, locked: !r.locked });
  }, !r || pr(r, !0) !== null), a(r?.visible === !1 ? "context.show" : "context.hide", r?.visible === !1 ? "ph-eye" : "ph-eye-slash", () => {
    r && pe(r.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: r.id, visible: r.visible === !1 });
  }, !r || !o), a("context.rename", "ph-pencil-simple", () => {
    if (!r) return;
    Mr("layers");
    const c = N.layers.querySelector(`[data-id="${CSS.escape(r.id)}"]`);
    c && (c.focus(), c.dispatchEvent(new KeyboardEvent("keydown", { key: "F2", bubbles: !0 })));
  }, !r || !o), i(), a("context.alignLeft", "ph-align-left-simple", () => Ho("left"), !o), a("context.alignHorizontalCenters", "ph-align-center-horizontal", () => Ho("centerHorizontal"), !o), a("context.alignRight", "ph-align-right-simple", () => Ho("right"), !o), a("context.alignTop", "ph-align-top-simple", () => Ho("top"), !o), a("context.alignVerticalMiddles", "ph-align-center-vertical", () => Ho("centerVertical"), !o), a("context.alignBottom", "ph-align-bottom-simple", () => Ho("bottom"), !o), a("context.distributeHorizontally", "ph-columns", () => {
    pe("distribute horizontally", { op: "distribute", ids: n.map((c) => c.id), axis: "horizontal" });
  }, !o || n.length < 3), a("context.distributeVertically", "ph-rows", () => {
    pe("distribute vertically", { op: "distribute", ids: n.map((c) => c.id), axis: "vertical" });
  }, !o || n.length < 3), ln.open(s, e, t);
}
function Ho(e) {
  if (!k.document) return;
  const t = Kt(), n = t.map((a) => a.id);
  if (t.length !== 1) {
    pe("align selection", { op: "align", ids: n, edge: e });
    return;
  }
  const o = Ag(ws());
  if (!o) return;
  let r = 0, s = 0;
  e === "left" && (r = -o.x), e === "centerHorizontal" && (r = k.document.canvas.width / 2 - (o.x + o.width / 2)), e === "right" && (r = k.document.canvas.width - (o.x + o.width)), e === "top" && (s = -o.y), e === "centerVertical" && (s = k.document.canvas.height / 2 - (o.y + o.height / 2)), e === "bottom" && (s = k.document.canvas.height - (o.y + o.height)), (r !== 0 || s !== 0) && pe("align layer to canvas", { op: "move", id: t[0].id, dx: r, dy: s });
}
function Hg(e) {
  Je(), Re("open", () => di(e));
}
const ui = /* @__PURE__ */ new Map();
function wu(e) {
  return e.record.state.document?.name ?? ui.get(e.id) ?? e.id;
}
const yE = Dj({
  activate: (e) => {
    he.active?.id !== e && (Je(), Re("switch tab", () => di(e)));
  },
  close: (e) => {
    Je(), Re("close tab", () => wE(e));
  },
  move: (e, t) => {
    he.move(e, t) && (Vt(), En());
  }
}, Z("project-tabs-root"));
function Vt() {
  yE.setTabs(he.all.map((e) => ({
    id: e.id,
    name: wu(e),
    active: e === he.active,
    changed: e.changed,
    group: e.group,
    thumbnail: e.group ? e.record.thumbnail : null
  }))), N.home.setAttribute("aria-pressed", String(he.active === null));
}
function xu(e) {
  e.record.thumbnail && URL.revokeObjectURL(e.record.thumbnail), e.record.thumbnail = null;
}
function Su(e) {
  e.group && Re("tab thumbnail", async () => {
    if (!(!e.group || !he.all.includes(e)))
      try {
        const t = await So(Fv(e.id));
        if (!e.group || !he.all.includes(e)) {
          URL.revokeObjectURL(t);
          return;
        }
        xu(e), e.record.thumbnail = t, Vt();
      } catch (t) {
        console.error(`could not read the thumbnail of ${e.id}`, t);
      }
  });
}
async function bE(e) {
  const n = (await ey(e)).pages.map((s) => s.project), o = Ej(n, he.all.map((s) => s.id));
  if (o.kind === "empty") {
    ye(y("pageSets.empty", { set: e }), "error");
    return;
  }
  if (o.kind === "tooMany") {
    ye(y("pageSets.tooMany", { set: e, count: o.count, max: o.max }), "error");
    return;
  }
  const r = [];
  try {
    for (const s of o.toOpen) r.push([s, await vr(s)]);
  } catch (s) {
    for (const [a] of r) await Pf(a).catch(() => !1);
    throw s;
  }
  Ss();
  for (const [s, a] of r) {
    const { entry: i } = he.open(s, () => iu(s));
    i.record.state.document = a;
  }
  he.arrange(o.order), he.setGroup(e, o.pages), await hr(he.find(o.pages[0])), En();
  for (const s of o.pages) {
    const a = he.find(s);
    a && Su(a);
  }
  ye(y("pageSets.opened", { set: e, count: o.pages.length }));
}
function En() {
  const e = he.serialize();
  e.active === null && Mt !== null && he.has(Mt) && (e.active = Mt), Vv(e).catch((t) => {
    console.error("could not save the open tabs", t);
  });
}
function Ss() {
  const e = he.active;
  if (!e) return;
  const t = e.record;
  Je(), Ro(), vu(), Og(), t.layerQuery = Yr, t.historySnapshot = ms, t.activeDock = hs, t.addSection = N.addPanel.classList.contains("collapsed") ? null : rs, t.templateDraft = Rn.draft(), t.templateOpen = t.addSection === "add-template-section" && N.openTemplates.hidden, k.drag = null, ln.close(), eo(!1), _t(), qg(), Al++, Il++, Ll++, Ln.clear(), e.group && Su(e);
}
function qg() {
  const e = N.canvasImage.src;
  N.canvasImage.removeAttribute("src"), delete N.canvasImage.dataset.previewName, e.startsWith("blob:") && URL.revokeObjectURL(e), fu = null, bo = null, ai();
}
function xo(e) {
  he.activate(e?.id ?? null), e && (ql(e.id), Yt.snapshot().visible && (Yt.hide(), rs === "add-fonts-section" && no()), N.canvasEmpty.hidden = !0), Mt = null;
  const t = e?.record;
  if (k = t?.state ?? au(null), Ef(k.project, k.document), Yr = t?.layerQuery ?? "", ms = t?.historySnapshot ?? null, hs = t?.activeDock ?? "layers", io.setCurrentProject(e?.id ?? null), t && t.addSection !== void 0) {
    if (t.addSection === null) no();
    else if (t.addSection !== rs || N.addPanel.classList.contains("collapsed")) {
      const n = _l.find(([o]) => o === t.addSection);
      n && Tr(n[0], n[2]);
    }
  }
  Vt();
}
async function di(e) {
  const t = he.active, n = Mt;
  if (e && !he.has(e) && !Eu()) return;
  if (t && t.id === e) {
    k.selection = [], _t(), await $l();
    return;
  }
  if (Ss(), e === null) {
    xo(null), nr(), En();
    return;
  }
  const o = he.find(e);
  if (o) {
    await hr(o), En();
    return;
  }
  const { entry: r } = he.open(e, () => iu(e));
  try {
    xo(r), await $l();
  } catch (s) {
    throw he.close(r.id), xo(null), Mt = n, t && he.has(t.id) ? await hr(t).catch(() => nr()) : nr(), s;
  }
  Vt(), En();
}
async function hr(e) {
  xo(e);
  const t = e.record;
  if (!k.document) {
    await $l(t.templateDraft);
    return;
  }
  try {
    await Ue();
  } catch (n) {
    throw To(k.document), n;
  }
  await Rn.projectChanged(t.templateDraft), t.addSection === "add-template-section" && pi(t.templateOpen), fi(), Vt(), ye(y("projects.opened", { name: wu(e) }));
}
async function wE(e) {
  const t = he.find(e);
  if (!t) return;
  const n = wu(t), o = he.active === t;
  o && Ss();
  const { next: r } = he.close(e);
  Mt === e && (Mt = he.all[0]?.id ?? null), xu(t), Vt();
  const s = Ul(e);
  o && await vg(), await s, await Pf(e), o && (r ? await hr(r) : (xo(null), nr())), En(), ye(y("tabs.closed", { name: n }));
}
async function xE(e) {
  const t = he.find(e);
  if (!t) return;
  const n = he.active === t;
  n && Ss();
  const { next: o } = he.close(e);
  Mt === e && (Mt = he.all[0]?.id ?? null), xu(t), Ul(e), n && (o ? await hr(o) : (xo(null), nr())), Vt(), En();
}
async function SE(e, t) {
  const n = Yh(t);
  for (const r of n.projects)
    if (!(he.has(r) || e && e.size <= _n && !e.has(r)))
      try {
        const s = await vr(r), { entry: a } = he.open(r, () => iu(r));
        a.record.state.document = s;
      } catch (s) {
        console.error(`could not restore the tab of ${r}`, s);
      }
  if (he.size === 0) return;
  const o = he.find(n.active) ?? he.all[0];
  try {
    await hr(o);
  } catch (r) {
    hn("open", r);
  }
  Vt(), En();
}
function fi() {
  N.renameProject.disabled = !k.project, N.duplicateProject.disabled = !k.project, N.deleteProject.disabled = !k.project, N.reload.disabled = !k.project;
}
async function $l(e = null) {
  to(!1, !1);
  try {
    await Ue();
  } catch (t) {
    const n = t instanceof vt ? t.details : null, o = n && typeof n.pid == "number" ? n.pid : null;
    if (!(t instanceof vt) || t.code !== "projectLocked" || o === null || !k.project)
      throw t;
    const r = ui.get(k.project) ?? k.project;
    if (!window.confirm(y("projects.recoverLockConfirm", { pid: o, tab: r }))) throw t;
    await zv(k.project, o), await Ue(), ye(y("projects.recovered"));
  }
  if (await Rn.projectChanged(e), fi(), Vt(), ye(y("projects.opened", { name: k.document?.name ?? k.project ?? "" })), k.project)
    try {
      const t = await Bv(k.project);
      if (t.reclaimedLock) {
        const { pid: n, host: o } = t.reclaimedLock;
        ye(
          y("projects.reclaimedLock", { pid: n, host: o })
        );
      }
    } catch (t) {
      console.error("could not check for an automatically reclaimed lock", t);
    }
}
N.reload.addEventListener("click", () => {
  Re("reload", async () => {
    await Ue(), ye(y("projects.refreshed"));
  });
});
N.newProject.addEventListener("click", () => {
  io.setOpen(!1), ag.open();
});
let Mt = null;
async function CE() {
  const e = he.active;
  e && (Ss(), xo(null), Mt = e.id, nr());
}
function Wg() {
  if (!he.active) {
    N.canvasEmpty.scrollTop = 0;
    return;
  }
  Je(), Re("home", CE);
}
N.home.addEventListener("click", Wg);
Z("home-logo").addEventListener("click", Wg);
N.agents.addEventListener("click", () => {
  Rl.open();
});
const _l = [
  ["add-text-section", "toolbar.textButton", N.addText],
  ["add-shape-section", "toolbar.elementsButton", N.addShape],
  ["add-upload-section", "toolbar.uploadsButton", N.addImage],
  ["add-template-section", "toolbar.templatesButton", N.templatesToggle],
  ["add-fonts-section", "toolbar.fontsButton", N.addFonts]
];
function Ug(e) {
  for (const t of [N.selectTool, N.addText, N.addShape, N.addImage, N.templatesToggle, N.addFonts]) {
    const n = t === e;
    t.classList.toggle("active", n), t.setAttribute("aria-pressed", String(n));
  }
}
let rs = "add-text-section";
function Pr() {
  return window.matchMedia("(max-width: 900px)").matches;
}
function Cu() {
  return Pr() ? N.structure.classList.contains("mobile-open") : !N.structure.classList.contains("dock-closed");
}
function Mo(e) {
  e && to(!1, !1), Pr() ? N.structure.classList.toggle("mobile-open", e) : N.structure.classList.toggle("dock-closed", !e), N.dockToggle.setAttribute("aria-expanded", String(Cu()));
}
function er() {
  return N.workspace.classList.contains("panels-hidden");
}
function to(e, t = !0) {
  if (e === er() || e && N.canvas.hidden) return;
  const n = document.activeElement, o = N.templatesPanel, r = n instanceof HTMLElement && [N.addPanel, N.structure, N.inspector, N.selectTool.closest(".toolrail"), N.positionPopover, o].some((s) => s?.contains(n));
  N.workspace.classList.toggle("panels-hidden", e), Iv(e), e && (eo(!1), o.classList.contains("open") && (Rn.setOpen(!1), N.openTemplates.hidden = !1), r && (N.canvas.hidden ? N.panelsToggle.getClientRects().length > 0 ? N.panelsToggle : N.home : N.canvas).focus()), t && ye(e ? y("panels.hiddenStatus", { keys: Dv("panels.toggle") }) : y("panels.shownStatus"));
}
let Br = null;
function Tr(e = "add-text-section", t = N.addText) {
  to(!1, !1), rs = e, e !== "add-fonts-section" && fr.releaseSamples();
  const n = document.activeElement;
  n instanceof HTMLButtonElement && !N.addPanel.contains(n) ? Br = n : (N.addPanel.classList.contains("collapsed") || !Br) && (Br = t), N.addPanel.classList.remove("collapsed"), Pr() && Mo(!1);
  const o = _l.find(([r]) => r === e)?.[1] ?? "toolbar.textButton";
  N.addPanelTitle.dataset.i18n = o, N.addPanelTitle.textContent = y(o);
  for (const [r] of _l) {
    const s = document.getElementById(r);
    s && (s.hidden = r !== e);
  }
  pi(e === "add-template-section"), N.addPanel.scrollTop = 0, Ug(t);
}
function pi(e = !0) {
  const t = e && Rn.isVisible();
  Rn.setOpen(t), N.openTemplates.hidden = t;
}
function no() {
  fr.releaseSamples(), N.addPanel.classList.add("collapsed"), Ug(N.selectTool);
}
function jE() {
  const e = Br;
  no(), Br = null, e && e.isConnected && e.getClientRects().length > 0 ? e.focus() : N.canvas.hidden || N.canvas.focus();
}
N.addPanelClose.addEventListener("click", no);
N.addText.addEventListener("click", () => Tr("add-text-section", N.addText));
N.addShape.addEventListener("click", () => Tr("add-shape-section", N.addShape));
N.addImage.addEventListener("click", () => Tr("add-upload-section", N.addImage));
N.templatesToggle.addEventListener("click", () => Tr("add-template-section", N.templatesToggle));
N.addFonts.addEventListener("click", () => {
  Re("fonts", () => Cs());
});
async function Cs(e = !1) {
  Tr("add-fonts-section", N.addFonts), await fr.reload(), e && fr.focusInstall();
}
async function kE(e) {
  try {
    return ((await Sf()).packs.mono ?? []).find((n) => e.includes(n));
  } catch {
    return;
  }
}
async function EE(e) {
  const t = await cy(), n = (e === "caption" ? await kE(t) : void 0) ?? t[0];
  if (!n) {
    ye(y("fonts.noneInstalled"), "error"), await Cs(!0);
    return;
  }
  if (!k.project || !k.document) return;
  const o = {
    plain: { text: "Add text", fontSize: 24, width: 460, height: 80 },
    heading: { text: "Add a heading", fontSize: 64, width: 600, height: 100 },
    subheading: { text: "Add a subheading", fontSize: 36, width: 520, height: 64 },
    body: { text: "Add body text", fontSize: 22, width: 460, height: 120 },
    caption: { text: "Add a caption", fontSize: 16, width: 360, height: 40 }
  }[e], r = {
    x: Math.round((k.document.canvas.width - o.width) / 2),
    y: Math.round((k.document.canvas.height - o.height) / 2),
    width: o.width,
    height: o.height
  }, a = (await ro(
    k.project,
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
    Le(k.document)
  )).created?.[0];
  a && (k.selection = [a]);
  const i = { plain: "text.plain", heading: "text.heading", subheading: "text.subheading", body: "text.body", caption: "text.caption" }[e];
  ye(y("editor.addedText", { preset: y(i) })), await Ue();
  const c = uu();
  c?.type === "text" && mr(c);
}
async function RE(e) {
  if (!k.project || !k.document) return;
  const t = {
    rect: { width: 320, height: 240 },
    ellipse: { width: 320, height: 240 },
    line: { width: 400, height: 24 }
  }[e], n = {
    x: Math.round((k.document.canvas.width - t.width) / 2),
    y: Math.round((k.document.canvas.height - t.height) / 2),
    width: t.width,
    height: t.height
  }, o = e === "line" ? { stroke: { color: ng, width: og } } : { fill: lu }, r = e === "rect" ? { kind: "rect", cornerRadius: 0 } : { kind: e }, a = (await ro(
    k.project,
    {
      op: "create",
      position: { at: "root" },
      transform: n,
      type: "shape",
      shape: r,
      ...o
    },
    Le(k.document)
  )).created?.[0];
  a && (k.selection = [a]);
  const i = { rect: "shapes.rectangle", ellipse: "shapes.ellipse", line: "shapes.line" }[e];
  ye(y("editor.addedShape", { kind: y(i) })), await Ue();
}
async function NE(e) {
  if (!k.project || !k.document) return;
  const t = 320, n = 240, o = {
    x: Math.round((k.document.canvas.width - t) / 2),
    y: Math.round((k.document.canvas.height - n) / 2),
    width: t,
    height: n
  }, s = (await ro(
    k.project,
    {
      op: "create",
      position: { at: "root" },
      transform: o,
      type: "shape",
      shape: { kind: "path", d: e },
      fill: lu
    },
    Le(k.document)
  )).created?.[0];
  s && (k.selection = [s]), ye(y("editor.addedPath")), await Ue();
}
N.addPanel.addEventListener("click", (e) => {
  const t = e.target, o = t.closest("[data-text-preset]")?.dataset.textPreset;
  o && Re(`add ${o}`, () => EE(o));
  const r = t.closest("[data-shape]")?.dataset.shape;
  (r === "rect" || r === "ellipse" || r === "line") && Re(`add ${r}`, () => RE(r)), r === "path" && gs("editor.addPathTitle", "editor.pathDataLabel", "editor.addPathButton", (s) => {
    Re("add path", () => NE(s));
  });
});
N.undo.addEventListener("click", () => {
  Re("undo", async () => {
    if (!k.project) return;
    const e = await ty(k.project);
    ye(y("status.undoDone", { version: e.version })), await Ue();
  });
});
N.redo.addEventListener("click", () => {
  Re("redo", async () => {
    if (!k.project) return;
    const e = await ny(k.project);
    ye(y("status.redoDone", { version: e.version })), await Ue();
  });
});
N.exportButton.addEventListener("click", () => sg.open());
oy((e) => Fl(
  e,
  e.type === "image/svg+xml" || e.name.toLowerCase().endsWith(".svg") ? "svg" : "image"
));
kv(PE);
function PE(e) {
  Re("add asset", async () => {
    if (!k.project || !k.document) return;
    const { width: t, height: n } = $h(e, k.document.canvas), o = {
      x: Math.round((k.document.canvas.width - t) / 2),
      y: Math.round((k.document.canvas.height - n) / 2),
      width: t,
      height: n
    }, r = e.mediaType === "image/svg+xml" ? { op: "create", position: { at: "root" }, transform: o, type: "svg", asset: e.id } : { op: "create", position: { at: "root" }, transform: o, type: "image", asset: e.id, fit: "contain" }, s = await ro(k.project, r, Le(k.document));
    s.created?.length && (k.selection = s.created), ye(y("uploads.addedVersion", { name: ry(e), version: s.version })), await Ue();
  });
}
function Kg(e, t) {
  return new Promise((n, o) => {
    vn.enqueue({
      label: e,
      coalesceKey: null,
      run: async () => {
        try {
          await t(), n();
        } catch (r) {
          const s = r instanceof vt ? r.code === "malformedRequest" ? r.message : vs(r) : String(r);
          o(new Error(s));
        }
      },
      onError: (r) => o(r instanceof Error ? r : new Error(String(r)))
    });
  });
}
Z("open-generated").addEventListener("click", () => {
  if (!k.project) {
    ye(y("generated.needsProject"), "error");
    return;
  }
  rg.insert((e) => Kg("insert generated layer", async () => {
    if (!k.project || !k.document) return;
    const t = await py(k.project, e, Le(k.document));
    k.selection = [t.layer], ye(y("generated.addedVersion", { version: t.version })), await Ue();
  }));
});
function Fl(e, t, n) {
  e && Re(t === "svg" ? "add vector" : "add image", async () => {
    if (!(!k.project || !k.document)) {
      N.uploadFeedback.textContent = y("uploads.uploading", { name: e.name });
      try {
        const o = await Vl(k.project, e), r = o.asset.mediaType === "image/svg+xml" || t === "svg", { width: s, height: a } = $h(
          o.asset,
          k.document.canvas
        ), i = Math.round(n?.x ?? (k.document.canvas.width - s) / 2), c = Math.round(n?.y ?? (k.document.canvas.height - a) / 2), u = r ? {
          op: "create",
          position: { at: "root" },
          transform: { x: i, y: c, width: s, height: a },
          type: "svg",
          asset: o.asset.id
        } : {
          op: "create",
          position: { at: "root" },
          transform: { x: i, y: c, width: s, height: a },
          type: "image",
          asset: o.asset.id,
          fit: "contain"
        }, f = await ro(
          k.project,
          u,
          o.version
        );
        f.created?.length && (k.selection = f.created), ye(y("uploads.addedVersion", { name: e.name, version: f.version })), N.uploadFeedback.textContent = y("uploads.added", { name: e.name }), await Ue();
      } catch (o) {
        throw N.uploadFeedback.textContent = y("uploads.failed", { name: e.name }), o;
      }
    }
  });
}
for (const e of ["dragenter", "dragover"])
  N.stageViewport.addEventListener(e, (t) => t.preventDefault());
N.stageViewport.addEventListener("drop", (e) => {
  e.preventDefault();
  const t = e.dataTransfer?.files[0];
  if (!t || !k.document) return;
  const n = N.canvas.getBoundingClientRect();
  if (e.clientX < n.left || e.clientX > n.right || e.clientY < n.top || e.clientY > n.bottom) {
    Fl(t, t.type === "image/svg+xml" ? "svg" : "image");
    return;
  }
  const o = {
    x: (e.clientX - n.left) / n.width * k.document.canvas.width - 150,
    y: (e.clientY - n.top) / n.height * k.document.canvas.height - 100
  };
  Fl(t, t.type === "image/svg+xml" ? "svg" : "image", o);
});
function Mr(e) {
  hs = e, zt();
}
N.historyShortcut.addEventListener("click", () => Mr("history"));
N.dockToggle.addEventListener("click", () => {
  const e = !Cu();
  Mo(e), e && (Pr() && no(), N.layersTab.focus());
});
N.selectTool.addEventListener("click", () => {
  k.document && (no(), Rn.setOpen(!1), Pr() && Mo(!1), N.canvas.focus());
});
N.positionClose.addEventListener("click", () => eo(!1));
N.positionPopover.addEventListener("click", (e) => {
  const t = e.target.closest(
    "[data-canvas-anchor], [data-layout]"
  ), n = t?.dataset.canvasAnchor;
  if (n && !t.disabled && k.selection.length > 0 && k.document) {
    const a = ws(), i = Ag(a);
    if (!i) return;
    const u = {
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
    if (!u) return;
    const f = [], m = u.horizontal === "left" ? 0 : u.horizontal === "right" ? k.document.canvas.width - i.width : (k.document.canvas.width - i.width) / 2, d = u.vertical === "top" ? 0 : u.vertical === "bottom" ? k.document.canvas.height - i.height : (k.document.canvas.height - i.height) / 2;
    for (const h of Kt())
      f.push({ op: "move", id: h.id, dx: m - i.x, dy: d - i.y });
    eo(!1), sE(`place layer ${t.title.toLowerCase()}`, f);
    return;
  }
  const o = t?.dataset.layout;
  if (!o || t.disabled || k.selection.length === 0) return;
  const r = [...k.selection];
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
  s && (eo(!1), pe("arrange layers", s));
});
document.addEventListener("pointerdown", (e) => {
  const t = e.target;
  Hl() && !N.positionPopover.contains(t) && !N.inspector.contains(t) && eo(!1), ln.isOpen() && !N.contextMenu.contains(t) && ln.close();
});
N.openTemplates.addEventListener("click", () => {
  if (!Rn.isVisible()) {
    ye(y("editor.noSlotsHint")), no(), Mr("properties"), Mo(!0);
    return;
  }
  pi(!0), N.templatesPanel.scrollIntoView({ block: "nearest" });
});
N.templatesClose.addEventListener("click", () => pi(!1));
N.zoomOut.addEventListener("click", () => xs(si() / 1.2));
N.zoomIn.addEventListener("click", () => xs(si() * 1.2));
N.zoomValue.addEventListener("click", () => xs(null));
N.zoom100.addEventListener("click", () => xs(1));
N.zoomFit.addEventListener("click", () => xs(null));
N.panelsToggle.addEventListener("click", () => to(!er()));
N.editCanvas.addEventListener("click", () => {
  ln.close(), k.selection = [], zt(), yt(), gt(), Mr("properties"), to(!1, !1), Mo(!0);
});
N.stageViewport.addEventListener("wheel", (e) => {
  if (!(e.ctrlKey || e.metaKey) || (e.preventDefault(), k.drag || N.overlay.querySelector(".selection-marquee"))) return;
  const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? e.deltaY * 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? e.deltaY * N.stageViewport.clientHeight : e.deltaY, n = Math.exp(-t * Math.log(1.1) / 100);
  hE(n, e.clientX, e.clientY);
}, { passive: !1 });
N.stageViewport.addEventListener("scroll", () => {
  !k.document || N.canvas.hidden || !vu() || (Xt && (Xt.stale = !0), Qn());
}, { passive: !0 });
function Gg() {
  N.structure.classList.remove("mobile-open"), Pr() && (fr.releaseSamples(), N.addPanel.classList.add("collapsed")), N.dockToggle.setAttribute("aria-expanded", String(Cu()));
}
const TE = new MutationObserver(li);
for (const e of [N.workspace, N.addPanel, N.structure])
  TE.observe(e, { attributes: !0, attributeFilter: ["class"] });
const Ji = N.statusChromeRoot.querySelector(".notice-stack");
Ji && new ResizeObserver(() => {
  const e = Ji.offsetHeight;
  N.workspace.style.setProperty("--notice-height", `${e}px`), N.workspace.toggleAttribute("data-notice", e > 0), li();
}).observe(Ji);
window.addEventListener("resize", () => {
  li(), Gg();
});
const ME = new ResizeObserver(li);
ME.observe(N.stageViewport);
Gg();
let gr = !1, $r = null, ju = !1, Yg = !1, tr = null;
window.addEventListener("keydown", (e) => {
  ["Shift", "Control", "Alt", "Meta"].includes(e.key) || (ju = !0);
}, { capture: !0 });
window.addEventListener("pointerdown", () => {
  ju = !1;
}, { capture: !0 });
window.addEventListener("focusin", () => {
  Yg = ju;
}, { capture: !0 });
N.stageViewport.addEventListener("pointermove", (e) => {
  e.pointerType !== "touch" && (tr = { x: e.clientX, y: e.clientY });
}, { passive: !0 });
N.stageViewport.addEventListener("pointerleave", () => {
  tr = null;
});
N.canvas.addEventListener("blur", () => {
  delete N.canvas.dataset.pointerFocus;
});
function AE() {
  if (!tr) return !1;
  const e = document.elementFromPoint(tr.x, tr.y);
  return e !== null && N.stageViewport.contains(e);
}
function IE(e) {
  e.pointerType !== "touch" && (tr = { x: e.clientX, y: e.clientY }), !(!k.document || N.canvas.hidden) && (ku(e.target) || (N.canvas.dataset.pointerFocus = "", document.activeElement !== N.canvas && N.canvas.focus({ preventScroll: !0 })));
}
window.addEventListener("keyup", (e) => {
  Mg(e) || e.code === "Space" && (gr && e.preventDefault(), gr = !1, N.stageViewport.classList.remove("pan-ready"));
});
window.addEventListener("blur", () => {
  gr = !1, N.stageViewport.classList.remove("pan-ready"), $r?.();
});
N.stageViewport.addEventListener("pointerdown", (e) => {
  if (IE(e), e.button !== 1 && !(gr && e.button === 0)) {
    Ro();
    return;
  }
  e.preventDefault(), e.stopPropagation(), $r?.();
  let t = { x: e.clientX, y: e.clientY };
  N.stageViewport.classList.add("panning");
  const n = (s) => {
    s.pointerId === e.pointerId && (gE(s.clientX - t.x, s.clientY - t.y), t = { x: s.clientX, y: s.clientY });
  }, o = () => {
    window.removeEventListener("pointermove", n), window.removeEventListener("pointerup", r), window.removeEventListener("pointercancel", r), window.removeEventListener("blur", o), N.stageViewport.classList.remove("panning"), $r === o && ($r = null), Xt && (Ro(), Qn());
  }, r = (s) => {
    s.pointerId === e.pointerId && o();
  };
  $r = o, window.addEventListener("pointermove", n), window.addEventListener("pointerup", r), window.addEventListener("pointercancel", r), window.addEventListener("blur", o, { once: !0 });
}, { capture: !0 });
N.overlay.addEventListener("pointerdown", (e) => {
  if (gr || e.target !== N.overlay || e.button !== 0 || !k.document) return;
  e.preventDefault();
  const t = N.canvas.getBoundingClientRect(), n = (c) => Math.min(t.right, Math.max(t.left, c)), o = (c) => Math.min(t.bottom, Math.max(t.top, c)), r = { x: n(e.clientX), y: o(e.clientY) }, s = document.createElement("div");
  s.className = "selection-marquee", N.overlay.append(s);
  const a = (c) => {
    const u = n(c.clientX), f = o(c.clientY), m = Math.min(r.x, u), d = Math.min(r.y, f), h = Math.max(r.x, u), g = Math.max(r.y, f);
    s.style.left = `${(m - t.left) / t.width * 100}%`, s.style.top = `${(d - t.top) / t.height * 100}%`, s.style.width = `${(h - m) / t.width * 100}%`, s.style.height = `${(g - d) / t.height * 100}%`;
  }, i = (c) => {
    window.removeEventListener("pointermove", a), window.removeEventListener("pointerup", i);
    const u = n(c.clientX), f = o(c.clientY), m = {
      left: Math.min(r.x, u),
      top: Math.min(r.y, f),
      right: Math.max(r.x, u),
      bottom: Math.max(r.y, f)
    }, d = [...N.overlay.querySelectorAll(".layer-hitbox")].filter((h) => {
      const g = h.getBoundingClientRect();
      return g.right >= m.left && g.left <= m.right && g.bottom >= m.top && g.top <= m.bottom;
    }).map((h) => h.dataset.id).filter((h) => !!h);
    k.selection = e.shiftKey ? [.../* @__PURE__ */ new Set([...k.selection, ...d])] : d, zt(), gt(), yt();
  };
  window.addEventListener("pointermove", a), window.addEventListener("pointerup", i);
});
const DE = 'button, a[href], summary, [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="tab"], [role="treeitem"]', LE = 'dialog, [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]';
function OE(e) {
  if (!k.document || N.canvas.hidden || k.editingText || ht.isOpen() || ln.isOpen()) return !1;
  const t = e instanceof Element ? e : null;
  return !t || t === document.body || t === document.documentElement ? !0 : ku(t) || t.closest(LE) ? !1 : t === N.canvas || !Yg && AE() ? !0 : N.stageViewport.contains(t) && !t.closest(DE);
}
function ku(e) {
  const t = e;
  return t ? t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable : !1;
}
window.addEventListener("keydown", (e) => {
  if (!k.project && e.key !== "Escape" || Mg(e)) return;
  if (e.key === "Escape" && bn) {
    e.preventDefault(), Je();
    return;
  }
  const t = Ev("panels.toggle", e);
  if (t.includes("global")) {
    e.preventDefault(), to(!er());
    return;
  }
  if (ku(e.target)) return;
  if (t.includes("canvas") && e.target === N.canvas && !N.canvas.hidden && !k.editingText && !ht.isOpen() && !ln.isOpen() && !N.templatesPanel.classList.contains("open") && !(document.activeElement instanceof Element && document.activeElement.closest("[data-resize-handle], .rotation-handle"))) {
    e.preventDefault(), to(!er());
    return;
  }
  if (e.target instanceof Element && e.target.closest("button[data-text-align]") && (e.key === "Enter" || e.code === "Space")) return;
  const n = e.ctrlKey || e.metaKey;
  if (e.code === "Space") {
    if (!OE(e.target)) return;
    gr = !0, N.stageViewport.classList.add("pan-ready"), e.preventDefault();
    return;
  }
  if (n && e.key.toLowerCase() === "z") {
    e.preventDefault(), (e.shiftKey ? N.redo : N.undo).click();
    return;
  }
  const o = e.key.toLowerCase();
  if (n && o === "c") {
    e.preventDefault(), pa();
    return;
  }
  if (n && o === "x") {
    e.preventDefault(), Kt().every(lt) && pa() && ns("cut layers");
    return;
  }
  if (n && o === "v") {
    e.preventDefault(), Vg();
    return;
  }
  if (n && o === "d") {
    e.preventDefault();
    const u = Kt();
    u.length && u.every(lt) && Tt("duplicate", u.map((f) => ({ op: "duplicate", id: f.id })));
    return;
  }
  if (n && o === "g") {
    e.preventDefault();
    const u = Kt();
    if (e.shiftKey) {
      const f = u.length === 1 && u[0]?.type === "group" ? u[0] : null;
      f && pe("ungroup", { op: "ungroup", id: f.id });
    } else u.length > 1 && u.every(lt) && pe("group", { op: "group", ids: u.map((f) => f.id) });
    return;
  }
  if (e.key === "F10" && e.shiftKey) {
    e.preventDefault();
    const u = N.canvas.getBoundingClientRect();
    os(u.left + u.width / 2, u.top + u.height / 2);
    return;
  }
  if (e.key === "Escape") {
    if (ln.isOpen()) {
      ln.close(), N.canvas.focus();
      return;
    }
    if (ht.isOpen()) {
      ht.close();
      return;
    }
    if (!N.addPanel.classList.contains("collapsed") && !er()) {
      e.preventDefault(), jE();
      return;
    }
    k.selection = [], ln.close(), eo(!1), zt(), yt(), gt();
    return;
  }
  const r = uu(), s = Kt();
  if ((e.key === "Enter" || e.key === "F2") && r?.type === "text" && lt(r)) {
    e.preventDefault(), mr(r);
    return;
  }
  if (s.length === 0 || s.some((u) => !lt(u))) return;
  if (e.key === "Delete" || e.key === "Backspace") {
    e.preventDefault(), ns();
    return;
  }
  const a = e.shiftKey ? 10 : 1, c = {
    ArrowLeft: [-a, 0],
    ArrowRight: [a, 0],
    ArrowUp: [0, -a],
    ArrowDown: [0, a]
  }[e.key];
  c && (e.preventDefault(), Tt("nudge selection", s.map((u) => ({
    op: "move",
    id: u.id,
    dx: c[0],
    dy: c[1]
  }))));
});
function nr() {
  Je(), to(!1, !1), Wl(null), N.canvas.hidden = !0, N.canvasControlsRoot.hidden = !0, N.canvasHints.hidden = !0, Og(), dE(), qg(), rs === "add-fonts-section" && no(), Rn.setOpen(!1), N.canvasEmpty.hidden = !1, Yt.show(), fi(), N.undo.disabled = !0, N.redo.disabled = !0, N.version.textContent = "–", zt(), yt(), gt();
}
function Eu() {
  return he.size < dr ? !0 : (ye(y("home.tabLimit", { max: dr }), "error"), !1);
}
async function Xg(e) {
  try {
    return await mi(e), !0;
  } catch (t) {
    const n = t instanceof vt ? vs(t) : String(t);
    return ye(y("home.createdClosed", { id: e, error: n }), "error"), Yt.refresh(), !1;
  }
}
async function Jg(e, t) {
  try {
    await Promise.all([zr.pause(e), Ul(e), vg()]);
    const n = await t();
    return zr.forget(e), Yt.forget(e), ui.delete(e), n;
  } catch (n) {
    throw ql(e), zr.resume(e), n;
  }
}
function Zg(e, t) {
  gs("projects.renameTitle", "common.name", "projects.rename", (n) => {
    Re("rename project", async () => {
      const o = await Jg(e, () => uy(e, n));
      ye(y("projects.renamed", { oldName: t ?? e, newName: n }));
      const r = he.find(e);
      r && he.rename(e, o.project) && (r.record.state.project = o.project, Mt === e && (Mt = o.project), ql(o.project), En()), await mi(), r && he.active === r && (io.setCurrentProject(o.project), await Ue()), Vt();
    });
  });
}
function Qg(e, t) {
  gs("projects.duplicateTitle", "common.name", "projects.duplicate", (n) => {
    Re("copy project", async () => {
      if (!Eu()) return;
      const o = await sy(e, n);
      await Xg(o.id) && ye(y("projects.duplicated", { name: t ?? e, newName: o.id }));
    });
  });
}
function ev(e, t) {
  const n = t && t !== e ? `${t} (${e})` : e, o = y("projects.deleteConfirm", { name: n });
  window.confirm(o) && Re("delete project", async () => {
    await Jg(e, () => my(e)), await xE(e), ye(y("projects.deleted", { name: n })), await mi();
  });
}
N.renameProject.addEventListener("click", () => {
  const e = k.project;
  e && (ht.isOpen() && ht.close(), Zg(e, k.document?.name ?? null));
});
N.duplicateProject.addEventListener("click", () => {
  const e = k.project;
  e && (ht.isOpen() && ht.close(), Qg(e, k.document?.name ?? null));
});
N.deleteProject.addEventListener("click", () => {
  const e = k.project;
  e && (ht.isOpen() && ht.close(), ev(e, k.document?.name ?? null));
});
function ma(e = _n + 1) {
  return ha("", e, { sort: "modified" });
}
async function tv() {
  try {
    io.setPageSets(await Hv());
  } catch (e) {
    console.error("could not read the page sets", e);
  }
}
async function mi(e, t = !1) {
  e && (N.search.value = "");
  const n = N.search.value.trim(), o = await (n ? ha(n) : ma());
  Ru(o.projects, n, o.unreadable), t || (tv(), e ? await di(e) : await Yt.refresh(n ? void 0 : o));
}
function Ru(e, t, n = []) {
  nv = su({ projects: [...e], unreadable: [...n] });
  for (const o of e) o.name && ui.set(o.id, o.name);
  io.setProjects(e, t, k.project, n);
}
const $E = 1500;
let nv = "", yf = !0;
async function zl() {
  if (yf)
    try {
      const { count: e } = await _v();
      Mu(e);
    } catch (e) {
      e instanceof vt && e.code.startsWith("http4") && (yf = !1, Mu(null));
    }
}
let xn = null;
function _E(e) {
  return e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || e instanceof HTMLElement && e.isContentEditable;
}
document.addEventListener("input", (e) => {
  e.target === N.search || e.target instanceof Node && N.canvasEmpty.contains(e.target) || _E(e.target) && (xn = e.target);
}, !0);
document.addEventListener("change", (e) => {
  e.target === xn && (xn = null);
}, !0);
document.addEventListener("focusout", (e) => {
  e.target === xn && (xn = null);
}, !0);
function FE() {
  return xn instanceof Node && !xn.isConnected && (xn = null), xn !== null;
}
function Ls() {
  return document.visibilityState === "visible" && !eg && !k.drag && !k.editingText && !FE() && !document.body.classList.contains("stopped");
}
let Zi = !1;
async function zE() {
  if (!(Zi || !Ls())) {
    if (!Pl()) {
      zl();
      return;
    }
    Zi = !0;
    try {
      const e = N.search.value.trim(), t = await ma();
      if (!Ls()) return;
      if (zl(), Yt.refresh(t, !0), !N.projectMenu.parentElement.hasAttribute("data-open")) {
        const i = e ? await ha(e) : t;
        if (!Ls() || e !== N.search.value.trim()) return;
        su(i) !== nv && Ru(i.projects, e, i.unreadable);
      }
      let n = t.projects, o = _n + 1;
      for (; n.length === o && he.all.some((i) => !n.some((c) => c.id === i.id)); )
        if (o *= 2, n = (await ma(o)).projects, !Ls()) return;
      BE(n);
      const r = k.project, s = n.find((i) => i.id === r), a = k.document;
      if (!r || !s || !a || s.documentId !== a.id || s.version === Le(a)) return;
      Re("follow", async () => {
        k.project !== r || k.drag || k.editingText || await Ue();
      });
    } catch {
    } finally {
      Zi = !1;
    }
  }
}
function BE(e) {
  for (const t of he.all) {
    if (t === he.active) continue;
    const n = t.record.state.document, o = e.find((r) => r.id === t.id);
    !n || !o || o.documentId !== n.id || o.version === Le(n) || Re("follow tab", async () => {
      if (he.active === t || !he.all.includes(t)) return;
      const r = await vr(t.id);
      if (he.active === t || !he.all.includes(t)) return;
      const s = t.record;
      s.state.document = r, s.state.selection = s.state.selection.filter(
        (a) => Ge($e(r)).some(({ layer: i }) => i.id === a)
      ), s.historySnapshot = null, he.markChanged(t.id), Vt(), Su(t);
    });
  }
}
window.setInterval(() => {
  zE();
}, $E);
N.shutdown.addEventListener("click", () => {
  window.confirm(y("projects.stopConfirm")) && Re("stop", async () => {
    await ay(), N.shutdown.disabled = !0, document.body.classList.add("stopped"), ye(y("app.stopped"));
  });
});
Re("start", async () => {
  const [e, t] = await Promise.all([Ek, kk]);
  Yh(t).projects.length === 0 && Yt.showLoading();
  const n = await jk;
  N.shutdown.hidden = !e.canShutdown, Jr = XC(e.version), Z("setting-version").textContent = e.version, Z("setting-executable").textContent = e.executable ?? "—";
  const o = tv();
  zl(), dg();
  const r = "error" in n ? null : n;
  r && Ru(r.projects, "", r.unreadable), await SE(r ? new Set(r.projects.map((s) => s.id)) : null, t), he.active || (Vt(), fi(), "error" in n ? Yt.showError(n.error) : Yt.show(n)), await Promise.all([o, $k]), ye(y("status.ready", { version: e.version }));
});
